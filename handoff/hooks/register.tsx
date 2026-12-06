import type { Register } from 'claude-code'

const PROMPT = `You have no tools. Answer straight away. Write a handoff note so a brand-new session, with none of this conversation, can continue the work. Markdown, at most 60 lines, with exactly these sections:
## Goal
## Done so far
## Current state (files touched, branch, what works, what is broken)
## Decisions and constraints
## Next steps (numbered, the very next one first)
## Open questions
Be concrete: paths, commands, names. No pleasantries.`

export const register: Register = on => {
  let suggested = false

  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'handoff',
      description: 'Write HANDOFF.md summarising this session, to continue in a fresh one',
    })
    return next(e)
  })

  on('command.run', { command: 'handoff' }, async ($, e) => {
    const extra = e.args.trim()
    const r = await $.model.fork({ prompt: extra ? `${PROMPT}\n\nAlso: ${extra}` : PROMPT })
    if (!r.isAnswered) return { text: `Handoff failed (${r.reason}).` }
    const path = `${await $.session.cwd()}/HANDOFF.md`
    await $.fs.write(path, `${r.text.trim()}\n`)
    return {
      text: `Wrote ${path}.\nNext: run /clear (or open a new session) and type: "Read @HANDOFF.md and continue from Next steps."`,
    }
  })

  on('turn.complete', async ($, e, next) => {
    const r = await next(e)
    if (e.agentId !== undefined || suggested) return r
    const percent = (await $.session.usage()).context.percent ?? 0
    if (percent >= 70) {
      suggested = true
      $.ui.toast(`Context ${Math.round(percent)}% full: /handoff then /clear keeps the next turns cheap.`)
    }
    return r
  })
}
