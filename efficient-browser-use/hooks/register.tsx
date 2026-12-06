import type { Register } from 'claude-code'

const BROWSER = /browser|chrome|playwright|puppeteer|computer/i
const SCREENSHOT = /screenshot|capture|take_snapshot_image/i

const GUIDE = `Browser tools cost many tokens. When using them:
- Read pages as text (get_page_text, read_page, accessibility snapshot, find) before any screenshot; screenshot only to check layout or visuals.
- Never take a full-page screenshot when a viewport or element one will do.
- Reuse the open tab; do not reload or reopen a page you already read.
- Prefer WebFetch or curl for public pages that need no login or clicks.
- Batch your steps: plan the clicks, then act, then check once.`

export const register: Register = (on, options) => {
  const max = Number(options.maxScreenshots ?? 4)
  let shots = 0

  on('prompt.compose', async ($, e, next) => {
    const r = await next(e)
    if (!e.tools.some(t => BROWSER.test(t))) return r
    return { sections: [...r.sections, { id: 'efficient-browser-use', text: GUIDE, scope: 'session' as const }] }
  })

  on('turn.start', ($, e, next) => {
    if (e.agentId === undefined) shots = 0
    return next(e)
  })

  on('tool.call', ($, e, next) => {
    if (!BROWSER.test(e.tool) || !SCREENSHOT.test(e.tool)) return next(e)
    shots += 1
    if (shots > max) {
      return { deny: `efficient-browser-use : déjà ${max} captures d’écran ce tour-ci. Lis la page en texte, ou demande à la personne d’augmenter la limite.` }
    }
    return next(e)
  })
}
