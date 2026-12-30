# ORNG credit bucket gate (free before paid)

Educational gate: prefer free credits, fall back to paid, scheduled free refill, atomic acceptWager. Pure TypeScript — no live oracle read.

A refill replaces `50` free credits with `10`. It does not become `60`. Arriving a full extra day later is still `10`, not `20`. [REPLACE-NOT-ADD.md](REPLACE-NOT-ADD.md).

| Doc | Role |
| --- | --- |
| [EDUCATION.md](EDUCATION.md) | Beginner → masterclass |
| [WORKED-EXAMPLES.md](WORKED-EXAMPLES.md) | Tables |
| [TIPS.md](TIPS.md) | Gate before requestrand |
| [SECURITY.md](SECURITY.md) | Closed vs production |
| [SOURCES.md](SOURCES.md) | wax-orng + path |

```bash
npm test
```

MIT — Pixel Journey
