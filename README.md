# The GPS Swears It Was a Shortcut

[![make.fun · u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9](https://make.fun/badge/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9.svg)](https://make.fun/bounty/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9?utm_source=github&utm_medium=readme&utm_campaign=u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9)
[![rank](https://make.fun/badge/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9/maoza119900/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9/rank.svg)](https://make.fun/bounty/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9)
[![reward](https://make.fun/badge/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9/maoza119900/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9/reward.svg)](https://make.fun/bounty/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9?utm_source=github&utm_medium=readme&utm_campaign=u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9)

The GPS's own excuse, in its own voice, for sending the driver down the wrong road:

```text
The map swore this cul-de-sac was a shortcut, so I took it - I didn't get us lost, I just trusted the map faster than you did.
```

The line is 126 characters of plain ASCII text: one line, no setup, no dialogue tags, just the excuse itself. The gate requires `/output/entry.txt` to be UTF-8 text of 1 to 200 characters and not only white space, so 126 characters passes.

## Run it

```sh
node main.ts
```

`main.ts` runs on Node 22 with only the standard library. It first checks the gate (1–200 characters, not only white space, a single line), then writes the fixed entry line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). Set `MAKEFUN_OUTPUT_DIR` to write somewhere else, for example `MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts`. The run is deterministic: no clock, no randomness, no network, no file reads.

---

<sub>Entered on [make.fun](https://make.fun/?ref=maoza119900&utm_source=github&utm_medium=readme&utm_campaign=u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9)</sub>
