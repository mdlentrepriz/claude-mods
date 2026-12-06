# claude-mods

Seven Claude Code mods to spend fewer tokens.

| Mod | What it does |
|---|---|
| input-router | Sends trivial prompts ("ok", "merci", short questions) to a lighter model (`sonnet` by default), only when the prompt cache is cold |
| effort-optimizer | Sets reasoning effort per request: low / medium / high from the prompt; caps subagents at high |
| subagent-model-selector | Subagents without a model: haiku for Explore/web-fetch, sonnet for search and reading |
| cache-clock | Status line `cache: warm 3:42`, toast one minute before expiry |
| handoff | `/handoff` writes HANDOFF.md; then `/clear` and "Read @HANDOFF.md and continue" |
| efficient-browser-use | Text over screenshots in browser tools; at most 4 screenshots per turn (configurable) |
| savings | `/savings`: tokens, cache hit and savings for the session, today and all time (estimates) |

## Install

At the prompt of a terminal Claude Code session:

```
/plugin install effort-optimizer --marketplace mdlentrepriz/claude-mods
/plugin install subagent-model-selector --marketplace mdlentrepriz/claude-mods
/plugin install input-router --marketplace mdlentrepriz/claude-mods
/plugin install cache-clock --marketplace mdlentrepriz/claude-mods
/plugin install handoff --marketplace mdlentrepriz/claude-mods
/plugin install efficient-browser-use --marketplace mdlentrepriz/claude-mods
/plugin install savings --marketplace mdlentrepriz/claude-mods
```

Answer `y` to add the marketplace, then pick the user scope. From a shell: `claude plugin install <mod> --marketplace mdlentrepriz/claude-mods`.

In the desktop app: + next to the prompt box → Plugins → Add marketplace `mdlentrepriz/claude-mods` → Add plugin.

Options (light model, screenshots per turn) are in `/config`. Cost figures are client-side estimates, not your bill.
