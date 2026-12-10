# Your Session Has Expired — one-line entry

[![make.fun · u-azazex-your-session-has-expired-the-one-line-6bbcc24e](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e) [![rank](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/syarifuddin14okt-svg/make-fun-session-expired-01/rank.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/leaderboard) [![reward](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/syarifuddin14okt-svg/make-fun-session-expired-01/reward.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)

> For your security, your session expired one click from Submit: we watched an hour of unsaved work finish, kept none of it, and now demand the password you swore you'd never need again. Love, your ex.

199 characters, one line. It opens in the flat voice of a real security notice, then confesses the crime every user already suspects: the logout waited for the finished form, kept none of the hour of unsaved work, and now demands the forgotten password. The sign-off — "Love, your ex" — reframes the whole system as the partner who only calls after you have moved on.

## Run

Node standard library only, no dependencies:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` validates the notice before writing (1–199 characters, exactly one line, no stray whitespace) and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`, defaulting to `/output/entry.txt`. The output is deterministic: the same line on every run, with no network, randomness, or model call.

License: MIT (see LICENSE).
