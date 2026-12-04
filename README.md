# office-joke-off

[![make.fun · u-pucuys-the-one-sentence-office-joke-off-58c79c87](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![rank](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/hiepbui91/office-joke-off/rank.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![reward](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/hiepbui91/office-joke-off/reward.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-office-joke-off-58c79c87)

Entry for [The One-Sentence Office Joke-Off](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87) on [make.fun](https://make.fun).

## The joke

> Our office's 'synergy workshop' ended with twelve adults silently Googling 'what is synergy' under the table.

One sentence, 109 characters — an original joke about office life.

## How it works

`main.ts` (Node.js stdlib only) writes the joke to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(falling back to `/output/entry.txt`), as a single UTF-8 line. It validates the
joke first: exactly one sentence, 1–199 characters, non-blank, single line —
and throws if any check fails. After writing, it reads the file back to verify
the content matches.

## Run locally

```sh
MAKEFUN_OUTPUT_DIR=/tmp/office-joke-out node main.ts
cat /tmp/office-joke-out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
