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

let done = false

async function writeHandoff($: EngineInterface, extra: string): Promise<{ path?: string; error?: string }> {
  const r = await $.model.fork({ prompt: extra ? `${PROMPT}\n\nAlso: ${extra}` : PROMPT })
  if (!r.isAnswered) return { error: r.reason }
  const path = `${await $.session.cwd()}/HANDOFF.md`
  await $.fs.write(path, `${r.text.trim()}\n`)
  return { path }
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    done = false
    await $.command.register({
      name: 'handoff',
      description: 'Écrit HANDOFF.md, le résumé de la session, pour continuer dans une nouvelle',
    })
    return next(e)
  })

  on('command.run', { command: 'handoff' }, async ($, e) => {
    const w = await writeHandoff($, e.args.trim())
    if (w.path === undefined) return { text: `Le handoff a échoué (${w.error}).` }
    done = true
    return { text: `${w.path} écrit.\n${NEXT}` }
  })

  // À 70 % de contexte, écrit HANDOFF.md tout seul, une fois par session.
  // Ne vide jamais la conversation : /clear reste ton choix.
  on('turn.complete', async ($, e, next) => {
    const r = await next(e)
    if (e.agentId !== undefined || done || e.reason !== 'answer') return r
    const percent = (await $.session.usage()).context.percent ?? 0
    if (percent < 70) return r
    done = true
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
