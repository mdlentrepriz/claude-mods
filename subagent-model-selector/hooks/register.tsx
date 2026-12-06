import type { Register } from 'claude-code'

const SEARCHY = /\b(find|search|locate|list|grep|where is|look up|fetch|read|summari[sz]e|cherche|trouve|liste|lis|résume)\b/i
const HARD = /\b(implement|write|refactor|design|architect|debug|fix|review|implémente|écris|corrige|conçois)\b/i

export function pick(subagentType: string, prompt: string): string | undefined {
  const type = subagentType.toLowerCase()
  if (['explore', 'web-fetch', 'statusline-setup', 'claude-code-guide'].includes(type)) return 'haiku'
  // Les agents personnalisés (atlas, forge…, ou ceux d'un plugin) gardent le modèle de leur fiche.
  if (type !== 'general-purpose') return undefined
  if (HARD.test(prompt)) return undefined
  if (SEARCHY.test(prompt) || prompt.length < 400) return 'sonnet'
  return undefined
}

export const register: Register = on => {
  on('agent.spawn', async ($, e, next) => {
    if (e.model !== undefined) return next(e)
    const model = pick(e.subagentType, e.prompt)
    if (model === undefined) return next(e)
    const r = await next({ ...e, model })
    if (r.deny === undefined) $.ui.status(`${e.subagentType} → ${r.model}`)
    return r
  })
}
