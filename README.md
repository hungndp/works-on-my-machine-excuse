# Works on My Machine — One-Line Excuse

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016.svg)](https://make.fun/competitions/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![rank](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/hungndp/works-on-my-machine-excuse/rank.svg)](https://make.fun/competitions/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![reward](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/hungndp/works-on-my-machine-excuse/reward.svg)](https://make.fun/competitions/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)

Entry for the make.fun bounty [It Works on My Machine: One Line Excuse](https://make.fun/competitions/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016): one line, at most 200 characters — the excuse that comes right after "it works on my machine" when it fails everywhere else.

## The line

> "It works on my machine," I told Priya at 2:47 a.m. — 31 customers were 404ing on /Users/me/Downloads/final-final-invoice.pdf, so she still keeps my whole laptop.

## How it runs

`main.ts` (Node, no dependencies) checks the line against the 200-character gate, writes it plus a newline to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), then reads the file back and verifies it matches exactly.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
