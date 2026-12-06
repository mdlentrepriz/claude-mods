import type { Register } from 'claude-code'

type Route = 'light' | 'standard' | 'deep'

const DEEP = /\b(architect|architecture|refactor|debug|race condition|deadlock|security|migrat|design|optimi[sz]e|why (does|is)|pourquoi|concevoir|refactoris|débogu|sécurité)\b/i
const CODEY = /```|\b(function|class|import|error|stack|bug|test|fix|build|deploy|file|fichier|code|commit)\b|[{}();]|\/[\w.-]+\//i
const LIGHT = /^(ok|okay|merci|thanks|thank you|oui|non|yes|no|cool|super|parfait|great|hi|hello|bonjour|salut)[\s!.]*$/i

export function classify(text: string): Route {
  const words = text.trim().split(/\s+/).filter(Boolean).length
  if (LIGHT.test(text.trim())) return 'light'
  if (DEEP.test(text) || words > 120) return 'deep'
  if (words <= 12 && !CODEY.test(text)) return 'light'
  return 'standard'
}

export const register: Register = (on, options) => {
  const lightModel = String(options.lightModel ?? 'sonnet')
  let route: Route = 'standard'
  const turnModel = new Map<string, string | null>()

  on('prompt.submit', ($, e, next) => {
    if (e.command === undefined && e.isMeta === undefined) {
      route = classify(e.text)
      $.ui.status(`route : ${({light:'léger',standard:'standard',deep:'profond'} as const)[route]}`)
    }
    return next(e)
  })

  on('turn.step', async function* ($, e, next) {
    if (e.agentId !== undefined) return yield* next(e)
    let chosen = turnModel.get(e.turnId)
    if (chosen === undefined) {
      chosen = null
      if (route === 'light') {
        // Switching model throws away a warm cache, which costs more than it saves.
        const cache = (await $.session.usage()).promptCache
        if (cache === undefined || !cache.isWarm) chosen = lightModel
      }
      turnModel.set(e.turnId, chosen)
      if (turnModel.size > 50) turnModel.delete(turnModel.keys().next().value as string)
    }
    return yield* next(chosen === null ? e : { ...e, model: chosen })
  })
}
