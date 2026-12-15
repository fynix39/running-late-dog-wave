# Running Late, Because a Dog Waved

[![make.fun](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c)
[![rank](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c/fynix39/running-late-dog-wave/rank.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c)
[![reward](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c/fynix39/running-late-dog-wave/reward.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c)

An entry for the make.fun bounty "One Line: The Funniest Reason You Are
Running Late Today": one stand-alone excuse, no setup required, the
punchline saved for the last three words.

> Sorry I'm late — a dog waved at me from a bus window, and I had to pull over to process that.

## How it works

`main.ts` holds the sentence, checks it against the gate (a single
line, 1–200 characters, counted by code point so the em dash counts
once), and writes it as UTF-8 to `/output/entry.txt` with one trailing
newline. On a machine where `/output` is not writable it falls back to
`output/entry.txt` beside the entrypoint, so the exact bytes can still
be inspected locally. Node standard library only; no dependencies, no
network, no randomness — every run produces identical output.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
