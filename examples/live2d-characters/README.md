# Example: four Live2D-style web characters

Four characters built end to end by Claude Code with the [`nano-banana-live2d`](../../skills/nano-banana-live2d/) skill. Every layer was generated with Nano Banana 3 through the EvoLink API. All characters are original; Shiori's "uploaded image" is a simulated upload that was itself generated for the test.

| Folder | Input | Tier and extras | Calls | Billed | HTML |
|--------|-------|-----------------|-------|--------|------|
| [`aoi/`](aoi/) | Idea in Chinese: "扎双马尾、红色发带、穿水手服的元气少女" (an energetic schoolgirl with twin tails, red ribbons and a sailor uniform) | standard + twin tails | 14 | $0.833 | 0.60 MB |
| [`yoru/`](yoru/) | Idea in Japanese: "猫耳ヘッドホンをつけた黒髪の男の子、眠そうな目、オーバーサイズのパーカー" (a sleepy black-haired boy with cat-ear headphones and an oversized hoodie) | standard + headphones | 21 | $1.245 | 0.34 MB |
| [`shiori/`](shiori/) | Image: landscape, three-quarter view, holding a latte, busy café background | normalize + standard + beret | 13 | $0.740 | 0.60 MB |
| [`rin/`](rin/) | The smoke-test master | lite (7 part layers, no talking) | 8 | $0.438 | 0.32 MB |

Each folder holds:

- `index.html`: the finished character, one self-contained file
- `master.jpg`: the reference image every layer was split from
- `layers-breakdown.jpg`: all generated layers
- `profile.json`: names in three languages, the head crop, and the extra parts

`generation-ledger.json` lists all 60 calls (including the 3-call smoke test and the simulated upload) with prompt, task ID, size, background mode, time and billed cost. Total: $3.47.

Promo film made from these characters: [promo-33s-720p.mp4](../../assets/showcase/live2d/promo-33s-720p.mp4) (33 s). It follows Shiori from the café image to the browser; the "$0.74 for the whole character" shot is her 13 calls above, not counting the $0.05 simulated upload. The four-character shot uses all four folders.

## View it

Open any `index.html` directly in a browser, or serve the folder:

```bash
python3 -m http.server 8125
# open http://localhost:8125/aoi/
```

Each page is a rig viewer: expressions and motions on the left, a toolbar on top (mouse follow, blink, breathing, physics, mesh, layer breakdown, background), live parameter sliders and the part-layer checklist on the right. Move the mouse, click the character, drag a slider to pin that parameter, untick a part to hide it, and switch languages (中文 / EN / 日本語). `?lang=ja` picks the language. The pages were rebuilt with the rig viewer on 2026-12-11 from the same layers; no new generation calls.

## What happened during the run

- **Smoke test first.** A master plus two transparent layers confirmed the key, the reference upload and the alpha channel for $0.166. The front-hair layer matched the master to 2.4/255 on average: pixel-level registration.
- **"Draw only the open mouth" redrew the whole character.** It happened for Aoi's open mouth and Yoru's closed eyes (2 of 3 attempts). Asking for an edit of the full image that changes only the mouth or eyes stayed aligned every time, so these two layers are now full-image edits; a script compares them with the master and cuts out the changed patch.
- **Back hair invented a mane.** Aoi has twin tails and no hair down her back, but the back-hair layer painted a full mane that showed between the tails and the body. The skill now generates a whole-character silhouette and clips every layer to it.
- **Small heads got re-framed.** Yoru's head is about 330 px wide in the master. Extracted on the full canvas, the bald face base came back enlarged and shifted twice; the audit flagged it (registration error 30, normal is 2 to 8). Generating the seven face layers on a 2x head crop and pasting them back fixed it (7.9).
- **Smaller fixes from browser screenshots:** blink ghosting, long hair rotating like a board when the head tilts, a jaw line copied into the open-mouth patch, phone framing, and the green-screen toolbar.
- **Final result:** all four characters pass the static audit and browser QA with 0 errors at 60 fps on desktop and in mobile emulation. $0.54 of the $3.47 went to discarded images.

## Cost

| | Calls | Billed |
|---|---|---|
| Smoke test | 3 | $0.166 |
| Aoi (including one discarded silhouette) | 14 | $0.833 |
| Yoru (including $0.489 of face layers first made on the full canvas) | 21 | $1.245 |
| Shiori (normalize + layers) | 13 | $0.740 |
| Shiori's simulated upload | 1 | $0.050 |
| Rin (lite) | 8 | $0.438 |
| **Total** | **60** | **$3.472** |

A standard character costs $0.74 to $0.78 without discarded images. 2K images bill at $0.05 to $0.076 each and take 23 to 56 seconds; 4 in parallel, a full set of layers takes about 100 seconds.
