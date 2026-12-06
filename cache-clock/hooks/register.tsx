import type { Register, EngineInterface } from 'claude-code'

let warned = false

function fmt(ms: number): string {
  const s = Math.max(0, Math.round(ms / 1000))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

async function tick($: EngineInterface) {
  const cache = (await $.session.usage()).promptCache
  const now = await $.clock.now()
  if (cache === undefined) return $.ui.status(undefined)
  if (!cache.isWarm || cache.expiresAt === undefined || cache.expiresAt <= now) {
    warned = false
    return $.ui.status('cache : froid')
  }
  const left = cache.expiresAt - now
  $.ui.status(`cache : chaud ${fmt(left)} (${cache.ttl})`)
  if (left < 60_000 && !warned) {
    warned = true
    $.ui.toast('Le cache expire dans moins d’une minute : envoie ton prochain message maintenant pour le garder.')
  }
}

export const register: Register = on => {
  on('session.start', ($, e, next) => {
    $.clock.every(15_000, () => void tick($))
    return next(e)
  })

  on('turn.complete', async ($, e, next) => {
    const r = await next(e)
    if (e.agentId === undefined) {
      warned = false
      await tick($)
    }
    return r
  })
}
