# Example: Kumo Tea House parallax website

A five-scene 4K parallax site built end to end by Claude Code with the [`nano-banana-parallax`](../../skills/nano-banana-parallax/) skill. Kumo Tea House is a fictional brand; every image was generated with Nano Banana 3 through the EvoLink API.

- `site/`: the finished static site (`index.html`, `styles.css`, `app.js`, 16 WebP layers, self-hosted fonts). 9.3 MB, no runtime API calls.
- `generation-ledger.json`: all 18 generation calls with prompt, task ID, size, background mode, time, and billed cost.

Promo film made from this example: [promo-34s-720p.mp4](../../assets/showcase/parallax/promo-34s-720p.mp4) (34 s). The "Under 10¢ a screen" shot in it is a separate 1K two-layer test screen ($0.073 billed), not one of the 4K Kumo scenes.

## View it locally

```bash
cd site
python3 -m http.server 8124
# open http://localhost:8124
```

QA hooks: `?p=0.53` jumps to a scroll position, `?screenshot=1` disables smoothing, `?reducedMotion=1` turns off pointer and drift motion.

## Scene plan

| Scene | Layers | Copy | Transition out |
|-------|--------|------|----------------|
| Cover: tea house on a ridge above a cloud valley | plate + pampas-grass outcrop (mid) + maple branch (near) | Giant "Kumo" title sandwiched between the plate and the maple branch | Camera tilts down |
| Cedar path: moss steps through fog | plate + fern bank (mid) + cedar trunk (near) | Left, over a soft fog-colored veil | Shoji doors slide shut, then open into the tea room |
| Tea room window: tea fields in the valley | plate (valley) + tea room shell with an open window (mid) + table with tea bowl and kettle (near) | Inside the window's sky | Lateral pan |
| Matcha: dim tea room corner | plate + matcha bowl (mid) | Right, on the dark wall | Camera tilts up |
| Dusk finale: valley at blue hour | plate + veranda railing with lantern (mid) + maple boughs (near) | Upper left, with Reserve and Plan-the-walk dialogs | End |

Style anchor used for every daytime prompt: *35mm documentary photograph in soft autumn dawn light, weathered cedar and moss, warm maple reds against cool blue-grey mist, gentle film grain.*

## What happened during the run

- **Smoke test first.** Two 1K calls (one opaque, one transparent with a reference) confirmed the key, the reference upload, and the alpha channel for $0.073.
- **Background plates drifted.** 4 of the 5 plates painted the planned foreground prop into the plate itself (maple branch, stone lantern, iron kettle, railing). The skill's Step B check caught it: three foreground layers were moved to empty corners and one plate was re-rolled with "no railings, no branches, no foreground objects of any kind".
- **Transparent layers worked first time.** All 11 `background: transparent` calls returned 4-channel PNGs anchored to the requested edges, with light and perspective matching the reference plate.
- **QA took four rounds.** The first Playwright pass passed 3 of 14 contrast audits. Fixes: a fog-colored feathered veil behind the forest copy, a darker veil behind the wordmark, 8px button corners instead of pills (pill corners exposed the busy photo), an earlier cover-title fade, and a feathered veil behind one small line on the dusk sky. Final pass: 44 captures, 14 of 14 audits, 0 runtime errors.

## Cost

| | Images | Billed |
|---|---|---|
| 1K smoke test | 2 | $0.073 |
| 4K plates (including 1 re-roll) | 6 | $0.664 |
| 4K transparent layers and transition doors | 10 | $1.137 |
| **Total** | **18** | **$1.874** |

Generation took 12 minutes wall time with 2 requests in parallel. Building the page and the QA rounds cost nothing extra.
