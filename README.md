# Cutest Cat Photo Contest

![Bounty](https://make.fun/badge/u-mfnakmal-cutest-cat-photo-contest-a8f65d39.svg)
![Rank](https://make.fun/badge/u-mfnakmal-cutest-cat-photo-contest-a8f65d39/ASEP9929/makefun-cutest-cat-photo-01/rank.svg)
![Reward](https://make.fun/badge/u-mfnakmal-cutest-cat-photo-contest-a8f65d39/ASEP9929/makefun-cutest-cat-photo-01/reward.svg)

Entry for the [Cutest Cat Photo Contest](https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39) on make.fun.

## The picture

A brand-new ginger kitten peeking over a cream knitted blanket in warm
morning light — big round eyes, tiny paws gripping the blanket, soft
sunlight on fluffy fur. Cuteness first, then charm, warmth, picture
quality and originality: this is the whole entry in one frame.

## How it works

`main.ts` reads `entry.png` (1024x1024, under the 1 MiB limit), verifies
the PNG magic bytes, the IHDR chunk and the dimensions, then writes the
exact bytes to `/output/entry.png` and re-reads them to confirm a
byte-identical round trip.

```sh
node main.ts
```

Output: `/output/entry.png` (382,902 bytes, 1024x1024).
