import type { Register } from 'claude-code'

type Level = 'low' | 'medium' | 'high'

const HIGH = /\b(architect|architecture|refactor|debug|race condition|deadlock|security|migrat|design|optimi[sz]e|plan|why (does|is)|pourquoi|concevoir|refactoris|débogu|sécurité|analyse)\b/i
const LOW = /^(ok|okay|merci|thanks|oui|non|yes|no|continue|go|vas-y|parfait|great)[\s!.]*$/i

export function levelFor(text: string): Level {
  const t = text.trim()
  const words = t.split(/\s+/).filter(Boolean).length
  if (LOW.test(t)) return 'low'
  if (HIGH.test(t) || words > 150) return 'high'
  if (words <= 15 && !/```/.test(t)) return 'low'
  return 'medium'
}

const RANK = { low: 0, medium: 1, high: 2, xhigh: 3, max: 4 } as const

export const register: Register = on => {
  let level: Level = 'medium'

  on('prompt.submit', ($, e, next) => {
    if (e.command === undefined && e.isMeta === undefined) {
      level = levelFor(e.text)
      $.ui.status(`effort : ${level}`)
    }
    return next(e)
  })

  on('turn.step', async function* ($, e, next) {
    // Only requests that already carry a named level: the model takes effort.
    if (typeof e.effort !== 'string') return yield* next(e)
    if (e.agentId === undefined) {
      return yield* next({ ...e, effort: level })
    }
    // Subagents: never above high.
    return yield* next(RANK[e.effort] > RANK.high ? { ...e, effort: 'high' } : e)
  })
}
