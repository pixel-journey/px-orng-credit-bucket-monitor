# A refill replaces 50 with 10. A missed day is not paid twice.

`maybeRefill` sets `freeCredits` to `refillAmount`. It does not add that amount to what is already there, and it does not multiply by how many periods were skipped.

| Now | Free credits |
| --- | --- |
| `999`, one second early | `50` |
| `1000`, the refill instant | `10` |
| `87400`, a full extra day later | `10` |

`50` becomes `10`, not `60`. Arriving a day late still stores `10`, not `20`. The next refill time is `now + 86400` from the call that actually refills, which this check does not need in order to see the replacement.

This file does not call `orng.wax`.
