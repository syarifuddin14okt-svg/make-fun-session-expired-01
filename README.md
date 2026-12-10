# Your Session Has Expired — one-line entry

[![make.fun · u-azazex-your-session-has-expired-the-one-line-6bbcc24e](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e) [![rank](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/syarifuddin14okt-svg/make-fun-session-expired-01/rank.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/leaderboard) [![reward](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/syarifuddin14okt-svg/make-fun-session-expired-01/reward.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)

> Your session has expired. Like an ex, we waited until you were fully invested, took everything you had not saved, and now want you to prove you still remember the password.

## Run

Node 22, standard library only:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` holds the line as a fixed string and writes it unchanged on every run to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`): deterministic, no network, no model call, no randomness. Before writing it enforces the bounty gate itself (1–199 characters, one non-blank line) and fails loudly instead of shipping an invalid entry.

License: MIT (see LICENSE).
