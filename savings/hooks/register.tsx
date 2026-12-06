import type { Register, TurnUsage } from 'claude-code'

type Totals = {
  input: number
  output: number
  cacheRead: number
  cacheWrite: number
  turns: number
  byModel: Record<string, number>
}

const empty = (): Totals => ({ input: 0, output: 0, cacheRead: 0, cacheWrite: 0, turns: 0, byModel: {} })

function asTotals(v: unknown): Totals {
  return v !== null && typeof v === 'object' && 'byModel' in v ? (v as Totals) : empty()
}

const k = (n: number) => (n >= 1e6 ? `${(n / 1e6).toFixed(2)}M` : n >= 1e3 ? `${(n / 1e3).toFixed(1)}k` : String(n))

function add(t: Totals, u: TurnUsage, isTurn: boolean): Totals {
  const all = u.input_tokens + u.output_tokens + u.cache_read_input_tokens + u.cache_creation_input_tokens
  return {
    input: t.input + u.input_tokens,
    output: t.output + u.output_tokens,
    cacheRead: t.cacheRead + u.cache_read_input_tokens,
    cacheWrite: t.cacheWrite + u.cache_creation_input_tokens,
    turns: t.turns + (isTurn ? 1 : 0),
    byModel: { ...t.byModel, [u.model]: (t.byModel[u.model] ?? 0) + all },
  }
}

function report(label: string, t: Totals): string {
  const allIn = t.input + t.cacheRead + t.cacheWrite
  const hit = allIn === 0 ? 0 : Math.round((t.cacheRead / allIn) * 100)
  // Cache reads are billed at about a tenth of fresh input.
  const saved = Math.round(t.cacheRead * 0.9)
  const models = Object.entries(t.byModel)
    .sort((a, b) => b[1] - a[1])
    .map(([m, n]) => `${m} ${k(n)}`)
    .join(', ')
  return [
    `${label} : ${t.turns} tours`,
    `  entrée ${k(t.input)} · sortie ${k(t.output)} · lu du cache ${k(t.cacheRead)} · écrit en cache ${k(t.cacheWrite)}`,
    `  cache utilisé ${hit} % → environ ${k(saved)} tokens d’entrée non payés plein tarif`,
    `  tokens par modèle : ${models || 'aucun pour l’instant'}`,
  ].join('\n')
}

export const register: Register = on => {
  let session = empty()

  on('session.start', async ($, e, next) => {
    await $.command.register({ name: 'savings', description: 'Affiche les tokens utilisés et les économies du cache' })
    return next(e)
  })

  on('turn.complete', async ($, e, next) => {
    const r = await next(e)
    const u = e.usage
    if (u === undefined) return r
    const isTurn = e.agentId === undefined
    session = add(session, u, isTurn)
    const day = new Date(await $.clock.now()).toISOString().slice(0, 10)
    await $.store.set(`day:${day}`, add(asTotals(await $.store.get(`day:${day}`)), u, isTurn))
    await $.store.set('all', add(asTotals(await $.store.get('all')), u, isTurn))
    return r
  })

  on('command.run', { command: 'savings' }, async $ => {
    const day = new Date(await $.clock.now()).toISOString().slice(0, 10)
    const cost = (await $.session.usage()).cost
    return {
      text: [
        report('Cette session', session),
        cost ? `  coût estimé : $${cost.usd.toFixed(2)} (estimation locale, pas ta facture)` : '',
        report(`Aujourd’hui (${day})`, asTotals(await $.store.get(`day:${day}`))),
        report('Depuis le début', asTotals(await $.store.get('all'))),
      ]
        .filter(Boolean)
        .join('\n\n'),
    }
  })
}
