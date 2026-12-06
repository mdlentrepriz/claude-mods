import type { Register, EngineInterface } from 'claude-code'

const PROMPT = `You have no tools. Answer straight away. Write a handoff note so a brand-new session, with none of this conversation, can continue the work. Markdown, at most 60 lines, with exactly these sections:
## Goal
## Done so far
## Current state (files touched, branch, what works, what is broken)
## Decisions and constraints
## Next steps (numbered, the very next one first)
## Open questions
Be concrete: paths, commands, names. No pleasantries. Write the note in French, keeping these section headings translated: Objectif, Fait jusqu’ici, État actuel, Décisions et contraintes, Prochaines étapes, Questions ouvertes.`

const NEXT = 'Ensuite : lance /clear (ou ouvre une nouvelle session) et tape : « Lis @HANDOFF.md et continue à partir des Prochaines étapes. »'

// Au-dessus de cette taille, une reprise à froid coûte plus cher qu'un handoff.
const BIG_CONTEXT = 50_000

let doneAt70 = false
let isBusy = false
let isWriting = false
// Un seul handoff automatique par absence : remis à zéro au prochain message.
let doneThisPause = false

async function writeHandoff($: EngineInterface, extra: string): Promise<{ path?: string; error?: string }> {
  isWriting = true
  try {
    const r = await $.model.fork({ prompt: extra ? `${PROMPT}\n\nAlso: ${extra}` : PROMPT })
    if (!r.isAnswered) return { error: r.reason }
    const path = `${await $.session.cwd()}/HANDOFF.md`
    await $.fs.write(path, `${r.text.trim()}\n`)
    return { path }
  } finally {
    isWriting = false
  }
}

// Le cache va expirer sur une grosse conversation : écrire le handoff tant qu'il est encore chaud.
async function beforeExpiry($: EngineInterface) {
  if (isBusy || isWriting || doneThisPause) return
  const usage = await $.session.usage()
  const cache = usage.promptCache
  if (cache === undefined || !cache.isWarm || cache.expiresAt === undefined) return
  const left = cache.expiresAt - (await $.clock.now())
  if (left <= 15_000 || left > 75_000) return
  if ((usage.context.tokens ?? 0) < BIG_CONTEXT) return
  doneThisPause = true
  const w = await writeHandoff($, '')
  if (w.path !== undefined) {
    $.ui.toast('Pause détectée : HANDOFF.md écrit avant l’expiration du cache. Au retour : /clear puis « Lis @HANDOFF.md et continue ».', { timeoutMs: 60_000 })
  }
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    doneAt70 = false
    doneThisPause = false
    await $.command.register({
      name: 'handoff',
      description: 'Écrit HANDOFF.md, le résumé de la session, pour continuer dans une nouvelle',
    })
    $.clock.every(15_000, () => void beforeExpiry($))
    return next(e)
  })

  on('command.run', { command: 'handoff' }, async ($, e) => {
    const w = await writeHandoff($, e.args.trim())
    if (w.path === undefined) return { text: `Le handoff a échoué (${w.error}).` }
    doneAt70 = true
    doneThisPause = true
    return { text: `${w.path} écrit.\n${NEXT}` }
  })

  on('turn.start', ($, e, next) => {
    if (e.agentId === undefined) {
      isBusy = true
      doneThisPause = false
    }
    return next(e)
  })

  // À 70 % de contexte, écrit HANDOFF.md tout seul, une fois par session.
  // Ne vide jamais la conversation : /clear reste ton choix.
  on('turn.complete', async ($, e, next) => {
    const r = await next(e)
    if (e.agentId !== undefined) return r
    isBusy = false
    if (doneAt70 || e.reason !== 'answer') return r
    const percent = (await $.session.usage()).context.percent ?? 0
    if (percent < 70) return r
    doneAt70 = true
    $.ui.status('handoff : écriture de HANDOFF.md…')
    const w = await writeHandoff($, '')
    $.ui.status(undefined)
    if (w.path === undefined) {
      $.ui.toast(`Contexte plein à ${Math.round(percent)} % : le handoff automatique a échoué, tape /handoff.`)
    } else {
      $.ui.toast(`Contexte plein à ${Math.round(percent)} % : HANDOFF.md est prêt. Tape /clear puis « Lis @HANDOFF.md et continue ».`, { timeoutMs: 30_000 })
    }
    return r
  })
}
