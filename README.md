# Nano Banana 3 Skills for Production

> [!IMPORTANT]
> **These skills now live in [Awesome Nano Banana 3](https://github.com/EvoLinkAI/Awesome-Nano-Banana-3-usecases-library#agent-skills)**, alongside the community gallery. Install from there:
>
> ```bash
> npx skills add EvoLinkAI/Awesome-Nano-Banana-3-usecases-library --skill nano-banana-parallax
> npx skills add EvoLinkAI/Awesome-Nano-Banana-3-usecases-library --skill nano-banana-live2d
> npx skills add EvoLinkAI/Awesome-Nano-Banana-3-usecases-library --skill nano-banana-25d-poster
> npx skills add EvoLinkAI/Awesome-Nano-Banana-3-usecases-library --skill nano-banana-ecom-layers
> npx skills add EvoLinkAI/Awesome-Nano-Banana-3-usecases-library --skill nano-banana-relighting
> ```
>
> All five support [EvoLink API keys](https://evolink.ai/dashboard/keys?utm_source=github&utm_medium=readme&utm_campaign=nano-banana-3-skills&utm_content=skills_key) or [EvoLink MCP](https://evolink.ai/mcp?utm_source=github&utm_medium=readme&utm_campaign=nano-banana-3-skills&utm_content=skills_mcp).
>
> All of them in one command: `npx skills add EvoLinkAI/Awesome-Nano-Banana-3-usecases-library --skill '*' -g -y`

<p align="center">
  <strong>Agent skills that turn Nano Banana 3 into finished, shippable work. Choose an EvoLink API key or sign in with EvoLink MCP.</strong>
</p>

<p align="center">
  <a href="https://evolink.ai/signup?utm_source=github&utm_medium=banner&utm_campaign=nano-banana-3-skills">
    <img src="assets/banner.jpg" alt="Nano Banana 3 Skills for Production: agent skills for 4K parallax websites and Live2D-style characters, using EvoLink API or MCP" width="100%" />
  </a>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache--2.0-blue.svg" alt="Apache 2.0 License"></a>
  <a href="https://github.com/cheercheung/nano-banana-3-skills-for-production"><img src="https://img.shields.io/github/stars/cheercheung/nano-banana-3-skills-for-production?style=flat" alt="GitHub stars"></a>
  <a href="https://github.com/cheercheung/nano-banana-3-skills-for-production/commits/main/"><img src="https://img.shields.io/github/last-commit/cheercheung/nano-banana-3-skills-for-production" alt="Last commit"></a>
</p>

<p align="center">
  <a href="#-menu">Menu</a> •
  <a href="#skills">Skills</a> •
  <a href="#-showcase">Showcase</a> •
  <a href="#installation">Install</a> •
  <a href="#getting-an-api-key">API Key</a> •
  <a href="https://evolink.ai/signup?utm_source=github&utm_medium=readme&utm_campaign=nano-banana-3-skills">EvoLink</a>
</p>

---

> **AI Agent?** Skip the README, go straight to [**llms-install.md**](llms-install.md) for step-by-step installation instructions designed for you.

---

## 📑 Menu

- [What is This?](#what-is-this)
- [Skills](#skills)
- [Showcase](#-showcase)
- [Installation](#installation)
- [Getting an API Key](#getting-an-api-key)
- [Quick Start](#quick-start)
- [Cost and Speed](#cost-and-speed)
- [File Structure](#file-structure)
- [Troubleshooting](#troubleshooting)
- [Compatibility](#compatibility)
- [License and Attribution](#license-and-attribution)

---

## What is This?

**Nano Banana 3 Skills for Production** is a growing set of agent skills for [Claude Code](https://github.com/anthropics/claude-code), Codex, Cursor, and other agents that read `SKILL.md`. Each skill takes one thing Nano Banana 3 is good at and carries it all the way to a deliverable: planned, generated, assembled, and checked.

Every skill calls Nano Banana 3 through [EvoLink](https://evolink.ai/signup?utm_source=github&utm_medium=readme&utm_campaign=nano-banana-3-skills), so you need one `EVOLINK_API_KEY` (or the EvoLink MCP server) and nothing else. Every skill in this repo was run end to end before it was published, and the run's outputs, prompts, and costs are in [`examples/`](examples/).

## Skills

| Skill | What you get | Nano Banana 3 features used | Status |
|-------|--------------|-----------------------------|--------|
| [**nano-banana-parallax**](skills/nano-banana-parallax/) | A self-contained 4K scroll-driven 2.5D parallax website: 5 to 6 scenes, 3 depth planes each, one-way camera transitions, automated contrast QA | `background: transparent`, `--ref` for matching light and perspective, 4K output | ✅ Tested ([example](examples/parallax-kumo-tea-house/)) |
| [**nano-banana-live2d**](skills/nano-banana-live2d/) | A Live2D-style interactive character from one image or one sentence: a single 0.3 to 0.8 MB HTML rig viewer with mouse follow, blinking, lip movement, per-part hair physics and wind, 8 expressions, 5 motions, live parameter sliders, a part-layer checklist, layer breakdown and mesh views, and a Chinese / English / Japanese UI | `background: transparent` part extraction with `--ref`, amodal completion of hidden areas, full-image edits for closed eyes and open mouth | ✅ Tested ([example](examples/live2d-characters/)) |
| [**nano-banana-25d-poster**](skills/nano-banana-25d-poster/) | A 2.5D motion poster from one image (product photo, portrait or illustration): 3 to 5 transparent layers bent by a depth map, an 8-second 60fps 9:16 parallax loop, and the layer assets. With a product or copy, also a 12-second 3D text poster with the headline behind the subject (Chinese, Japanese or English) | `background: transparent` layer extraction with `--ref`, hidden-area fill behind the subject, depth map, near-lens foreground | ✅ Tested (3 runs, about $0.30 each) |
| [**nano-banana-ecom-layers**](skills/nano-banana-ecom-layers/) | A full e-commerce image set from one product: hero photo split into editable layers, the product placed into new backgrounds with real shadows, variants edited on the same photo, lifestyle scenes, a white-studio main image, then 12 detail pages and 10 ad variants (3:4 / 1:1 / 9:16) with live copy and prices | per-layer splitting with hidden-area fill, `background: transparent`, multi-reference placement and in-photo edits | ✅ Tested ([example](skills/nano-banana-ecom-layers/examples/yuguang-candle-zh/)) |
| [**nano-banana-relighting**](skills/nano-banana-relighting/) | An interactive relighting page from one night scene (a photo or one sentence): click any lamp to switch it off and on, recolour it, drag a light orb through the scene with shadows and wet-floor reflections, add rain lit by the lamps and fog halos. One self-contained WebGL2 HTML file (Chinese / English / Japanese UI) plus a 1080p demo recording of the page and its control panel | full-image edits that switch off one light at a time while every other pixel stays aligned; albedo, normal, depth and roughness maps drawn from the same photo | ✅ Tested (2 scenes, about $0.60 each) |

More skills will be added here as they pass a full production run.

---

## 🖼️ Showcase

### E-commerce set: 隅光 YUGUANG winter candle (fictional)

**Promo film (30 s, Chinese):** one product photo, split into layers by Nano Banana 3, re-set in new backgrounds, then twenty-two store images.

<p align="center">
  <a href="assets/showcase/ecom-layers/promo-30s-720p.mp4"><img src="assets/showcase/ecom-layers/promo-poster.jpg" alt="Promo film for the Nano Banana 3 e-commerce layers skill: a smoked-glass candle on travertine with the title Nano Banana 3 电商拆层. Click to play the 30-second video" width="100%" /></a>
</p>

<p align="center"><a href="assets/showcase/ecom-layers/promo-30s-720p.mp4">▶ Watch the 30-second promo film (MP4)</a> · <a href="skills/nano-banana-ecom-layers/examples/yuguang-candle-zh/">Prompts, kit and costs</a></p>

<p align="center">
  <img src="skills/nano-banana-ecom-layers/examples/yuguang-candle-zh/overview.jpg" alt="Twelve detail pages and ten ad variants for a fictional candle brand, all built from Nano Banana 3 photos" width="100%" />
</p>

### Parallax website: Kumo Tea House (fictional)

**Promo film (34 s):** one image goes into Claude Code, the skill generates transparent layers with Nano Banana 3, and the finished site scrolls.

<p align="center">
  <a href="assets/showcase/parallax/promo-34s-720p.mp4"><img src="assets/showcase/parallax/promo-poster.jpg" alt="Promo film for the Nano Banana 3 Parallax Skill: title card over the Kumo Tea House cover. Click to play the 34-second video" width="100%" /></a>
</p>

<p align="center"><a href="assets/showcase/parallax/promo-34s-720p.mp4">▶ Watch the 34-second promo film (MP4)</a></p>

<p align="center">
  <img src="assets/showcase/parallax/demo.gif" alt="Scrolling through a 4K parallax website built with Nano Banana 3: a mountain tea house cover, a cedar path, shoji doors opening into a tea room" width="100%" />
</p>

<p align="center"><a href="assets/showcase/parallax/demo-29s-720p.mp4">Full 29-second scroll-through (MP4)</a> · <a href="examples/parallax-kumo-tea-house/">Site source, prompts and costs</a></p>

**How one scene is built:** an opaque 4K plate plus two transparent foreground layers, all generated by Nano Banana 3. The giant title sits between the layers.

<p align="center">
  <img src="assets/showcase/parallax/layers-breakdown.jpg" alt="One parallax scene split into an opaque 4K background plate, a transparent midground layer, a transparent near layer, and the finished page" width="100%" />
</p>

<table>
  <tr>
    <td><img src="assets/showcase/parallax/02-cedar-path.jpg" alt="Parallax scene: stone steps through a foggy cedar forest" /></td>
    <td><img src="assets/showcase/parallax/04-window.jpg" alt="Parallax scene: tea fields seen through a tea room window, with a tea bowl on the table" /></td>
  </tr>
  <tr>
    <td><img src="assets/showcase/parallax/05-matcha.jpg" alt="Parallax scene: a bowl of matcha in a dim tea room" /></td>
    <td><img src="assets/showcase/parallax/06-dusk.jpg" alt="Parallax finale: a veranda over a valley at blue hour with booking buttons" /></td>
  </tr>
</table>

### Live2D-style characters: one image or one sentence

**Promo film (33 s):** a café illustration goes into Claude Code, the skill splits it into 11 transparent layers with Nano Banana 3, and the character comes alive in the browser.

<p align="center">
  <a href="assets/showcase/live2d/promo-33s-720p.mp4"><img src="assets/showcase/live2d/promo-poster.jpg" alt="Promo film for the Nano Banana 3 Live2D Skill: the title 'One-click Live2D-style characters' next to Shiori in a mustard cardigan and beret. Click to play the 33-second video" width="100%" /></a>
</p>

<p align="center"><a href="assets/showcase/live2d/promo-33s-720p.mp4">▶ Watch the 33-second promo film (MP4)</a></p>

<p align="center">
  <img src="assets/showcase/live2d/demo.gif" alt="A twin-tailed anime schoolgirl generated with Nano Banana 3 follows the mouse, hops when clicked and switches expressions in the browser" width="49%" />
  <img src="assets/showcase/live2d/layer-breakdown.gif" alt="The same character pulled apart into its layers: back hair, hair tails, body, face base, eye whites, irises, closed eyes, brows, mouths and front hair, with mesh wireframes" width="49%" />
</p>

**The page is a rig viewer:** expressions and motions on the left, a toolbar on top, live parameter sliders and every part layer on the right. Drag a slider to pin that parameter; untick a part to hide it.

<p align="center">
  <img src="assets/showcase/live2d/rig-viewer.jpg" alt="The rig viewer page: Aoi in the centre, expressions and motions on the left, a toolbar with mouse follow, blink, breathing, physics, mesh, layer breakdown and background on top, and angle, eye, body and physics sliders with a part-layer checklist on the right" width="100%" />
</p>

<p align="center"><a href="assets/showcase/live2d/demo-30s-720p.mp4">Full 30-second demo (MP4)</a> · <a href="examples/live2d-characters/">All four characters, prompts and costs</a></p>

**From an uploaded image:** Nano Banana 3 redraws it as a front-facing reference, splits it into 11 registered transparent layers plus a silhouette, and the skill packs them into one HTML file.

<p align="center">
  <img src="assets/showcase/live2d/image-to-character.jpg" alt="A café illustration, the normalized front-facing reference, the 12 generated layers, and the live layer breakdown in the finished page" width="100%" />
</p>

<p align="center">
  <img src="assets/showcase/live2d/four-characters.jpg" alt="Four generated characters: from a Chinese idea, from a Japanese idea, from an uploaded image, and a lite seven-layer version" width="100%" />
</p>

<table>
  <tr>
    <td><img src="assets/showcase/live2d/turn-matrix.jpg" alt="The character turning its head in nine directions with 2.5D parallax between face, hair and back hair" /></td>
    <td><img src="assets/showcase/live2d/expressions.jpg" alt="Eight expressions: neutral, smile, pouty, shy, wink, surprised, sleepy, angry" /></td>
  </tr>
</table>

---

## Installation

### Claude Code (plugin)

```text
/plugin marketplace add cheercheung/nano-banana-3-skills-for-production
/plugin install nano-banana-3-skills@nano-banana-3-skills
```

### Any agent ([skills CLI](https://skills.sh))

One command installs every skill, globally and without prompts:

```bash
npx skills add cheercheung/nano-banana-3-skills-for-production --skill '*' -g -y
```

Or pick the ones you want:

```bash
npx skills add cheercheung/nano-banana-3-skills-for-production --skill nano-banana-parallax
npx skills add cheercheung/nano-banana-3-skills-for-production --skill nano-banana-live2d
npx skills add cheercheung/nano-banana-3-skills-for-production --skill nano-banana-25d-poster
npx skills add cheercheung/nano-banana-3-skills-for-production --skill nano-banana-ecom-layers
npx skills add cheercheung/nano-banana-3-skills-for-production --skill nano-banana-relighting
```

### Codex

```bash
codex plugin marketplace add https://github.com/cheercheung/nano-banana-3-skills-for-production
codex plugin add nano-banana-3-skills@nano-banana-3-skills
```

### Cursor

```text
/add-plugin cheercheung/nano-banana-3-skills-for-production
```

### Manual

```bash
git clone https://github.com/cheercheung/nano-banana-3-skills-for-production.git
cp -R nano-banana-3-skills-for-production/skills/nano-banana-parallax ~/.claude/skills/
cp -R nano-banana-3-skills-for-production/skills/nano-banana-live2d ~/.claude/skills/
cp -R nano-banana-3-skills-for-production/skills/nano-banana-25d-poster ~/.claude/skills/
cp -R nano-banana-3-skills-for-production/skills/nano-banana-ecom-layers ~/.claude/skills/
cp -R nano-banana-3-skills-for-production/skills/nano-banana-relighting ~/.claude/skills/
```

Use your agent's skills folder in place of `~/.claude/skills/` (for example `~/.agents/skills/` or a project's `.claude/skills/`).

### One-time setup for each skill

```bash
cd <skills-folder>/<skill-name>/scripts      # nano-banana-parallax or nano-banana-live2d
npm install
npx playwright install chromium
```

The Live2D skill also uses `ffmpeg` for its demo video (optional).

The 2.5D poster skill needs no `npm install`: its Python scripts run with [`uv`](https://docs.astral.sh/uv/) and fetch their own dependencies. It needs `ffmpeg`, and the text poster also needs Node 18+.

Your agent usually runs this itself the first time it uses the skill.

---

## Getting an API Key

All five skills use the same EvoLink account. Pick one way to connect.

- [Create an API key](https://evolink.ai/dashboard/keys?utm_source=github&utm_medium=readme&utm_campaign=nano-banana-3-skills&utm_content=skills_key). Set `EVOLINK_API_KEY` locally, or fill in a copy of the skill's `.env.example` outside your repository. Never paste the key into chat.
- [Connect EvoLink MCP](https://evolink.ai/mcp?utm_source=github&utm_medium=readme&utm_campaign=nano-banana-3-skills&utm_content=skills_mcp). Add `https://mcp.evolink.ai/mcp` to your agent and sign in through the browser. You can skip API key setup.

The agent reuses your connection. With MCP it runs `--mcp-plan` locally, then uses its EvoLink tools for the approved images. See the [setup guide](llms-install.md) for client commands and offline checks.

Nano Banana 3 API reference: [evolink.ai/docs](https://evolink.ai/docs/en/api-manual/image-series/nanobanana/nanobanana-3/nanobanana-3-image-generate?utm_source=github&utm_medium=readme&utm_campaign=nano-banana-3-skills)

---

## Quick Start

Ask your agent in plain language:

> Use nano-banana-parallax to build a scroll-driven parallax website for a seaside coffee bar. Five scenes, 35mm film look, with a menu dialog and a booking dialog. Draft the compositions at 1K first.

The agent then:

1. Plans every scene: focal subject, open space for copy, which layers go where, and how the camera moves to the next scene.
2. Generates each opaque 4K background plate and checks it before going further.
3. Generates the transparent midground and near layers, passing the plate as a reference so light and perspective match.
4. Writes `index.html`, `styles.css`, and `app.js`: a fixed 16:9 stage where every transform is a pure function of scroll position.
5. Captures 1440x900, 1366x768, mobile, reduced-motion, and transition frames with Playwright, checks text contrast pixel by pixel, and fixes until everything passes.
6. Hands you a clean static folder you can deploy anywhere.

For a Live2D-style character:

> Use nano-banana-live2d to turn this idea into an interactive character: "a sleepy boy with cat-ear headphones and an oversized lilac hoodie". Standard tier, headphones as a separate part.

or attach an illustration and say "make this character move". The agent generates a front-facing master (or normalizes your image), splits it into layers on Nano Banana 3, audits registration, builds `dist/index.html`, and checks it in a browser in all three languages.

For a 2.5D motion poster:

> Use nano-banana-25d-poster to turn this product photo into a 2.5D poster video. The product is a smoked-glass candle; headline "Winter Light".

The agent splits the image into 3 to 5 transparent layers with Nano Banana 3, makes a depth map, renders an 8-second 60fps parallax loop, packs the layers, and, because a product and headline were given, also renders the 3D text poster.

For an interactive relighting page:

> Use nano-banana-relighting on "a rainy Tokyo back street at night with a street lamp, vending machines, a shop sign, a lit window, a door lamp and distant street lamps".

The agent generates the scene, asks Nano Banana 3 to switch off each light in turn, turns every difference into a light layer, generates albedo, normal, depth and roughness maps, builds `dist/index.html`, checks it in a browser (every lamp toggles exactly its own light, the page reproduces the photo with all lamps on), and records a demo video of the page in use, control panel included.

Tips:

- **Draft at 1K, ship at 4K.** A 1K draft costs about $0.035 per image.
- **Look at each background plate before the layers are made.** Image models often paint the planned foreground prop straight into the plate (4 of 5 plates in our test). Catching it early saves a re-roll.
- **Give it your product photos** if the site is for a real brand, and say which images may appear on screen.

---

## Cost and Speed

Measured on the [Kumo Tea House example](examples/parallax-kumo-tea-house/) (EvoLink, December 2026):

| | Images | Billed | Average time per image |
|---|---|---|---|
| 1K smoke test | 2 | $0.073 | 21 s |
| 4K background plates (including 1 re-roll) | 6 | $0.664 | 33 s |
| 4K transparent layers and transition doors | 10 | $1.137 | 48 s |
| **Total** | **18** | **$1.874** | 12 minutes wall time, 2 in parallel |

Measured on the [Live2D characters example](examples/live2d-characters/) (2K images):

| | Calls | Billed | Time |
|---|---|---|---|
| Standard character (master, silhouette, 10 parts, 0 to 1 extras) | 12 to 13 | $0.74 to $0.78 | about 100 s of generation, 4 in parallel |
| Lite character (7 parts) | 9 | about $0.49 | about 55 s |
| Normalizing an uploaded image | +1 | +$0.06 | +35 s |

A 2.5D poster takes about 6 calls at 2K (extend, 3 layers, depth map, near foreground): about $0.30.

A 4K image bills at about $0.11: the 4K image price plus thinking tokens, plus about $0.002 for each reference image. Every call is logged to `evolink-tasks.jsonl` next to its output so you can audit the run. Prices change; check your EvoLink dashboard.

---

## File Structure

```text
nano-banana-3-skills-for-production/
├── README.md
├── llms-install.md                      # install guide for AI agents
├── LICENSE                              # Apache-2.0
├── NOTICE                               # attribution for adapted work
├── .claude-plugin/                      # Claude Code marketplace + plugin
├── .codex-plugin/  .cursor-plugin/      # Codex and Cursor plugin manifests
├── .agents/plugins/marketplace.json
├── skills/
│   ├── nano-banana-parallax/
│   │   ├── SKILL.md                     # the workflow the agent follows
│   │   ├── references/                  # prompt recipes, evaluation scenarios
│   │   └── scripts/                     # layer_pipeline.mjs, qa_capture.mjs
│   ├── nano-banana-live2d/
│   │   ├── SKILL.md
│   │   ├── references/                  # layer prompts, runtime, QA, evaluations
│   │   ├── scripts/                     # live2d_pipeline.mjs, qa_capture.mjs
│   │   └── assets/viewer/               # WebGL runtime, UI template, zh/en/ja strings
│   ├── nano-banana-25d-poster/
│   │   ├── SKILL.md
│   │   ├── references/                  # layering, text poster, evaluations
│   │   └── scripts/                     # nb3_generate.py, render_parallax.py, build_poster.py, layers_qa.py
│   ├── nano-banana-ecom-layers/
│   │   ├── SKILL.md
│   │   ├── references/                  # prompt templates, kit.json fields
│   │   ├── scripts/                     # nb3.py, build_set.py, render.mjs
│   │   └── examples/yuguang-candle-zh/  # jobs, kit, overview of the 22 images
│   └── nano-banana-relighting/
│       ├── SKILL.md
│       ├── references/                  # prompts, viewer, how it works, evaluations
│       ├── scripts/                     # nb3_generate.py, relight_build.py, qa_capture.mjs
│       └── assets/viewer.html           # WebGL2 relighting viewer template
├── examples/
│   ├── parallax-kumo-tea-house/         # finished site, prompts, cost ledger
│   └── live2d-characters/               # four characters, prompts, cost ledger
└── assets/                              # banner and showcase media
```

---

## Troubleshooting

| Symptom | Fix |
|---------|-----|
| `Missing EVOLINK_API_KEY` | Choose [API key or MCP](#getting-an-api-key) and follow the instructions for your skill. |
| `HTTP 401` or `HTTP 403` | The key is wrong, revoked, or has no access to `gemini-nano-banana-3`. Check it on EvoLink. |
| `HTTP 402 insufficient_quota` | Top up your EvoLink balance. |
| `Reference upload failed` | `curl` must be on your `PATH`; the upload goes to EvoLink file storage. |
| `Reference image not found` | The `--ref` path is wrong. Generate the background plate first and pass its raw PNG. |
| A transparent layer comes back as a full scene | Say "isolated on a completely transparent background" and name the edges it should touch; see `references/prompt-recipes.md`. |
| Playwright QA times out waiting for `#screenshot-ready` | Install Chromium (`npx playwright install chromium`) and make sure the page sets `document.body.id = "screenshot-ready"` in `?screenshot=1` mode. |
| Live2D: audit reports A3 FATAL on a face layer | Nano Banana 3 re-framed a small part. Make sure `profile.json` has `faceBox`, move the bad file to `layers/rejected/`, and regenerate only that layer with `layers --only <id> --force`. |
| Live2D: hair or clothing that is not in the image appears | `lock` clips every layer to the silhouette layer; check that `cutout` exists and that its prompt has no `Also remove`. |
| Contrast check fails on a busy background | Move the copy into calmer space first; use a soft, fully feathered veil only as a fallback. |

---

## Compatibility

| | |
|---|---|
| Agents | Claude Code, Codex, Cursor, and any agent that loads `SKILL.md` skills |
| Runtime | Node.js 22 or newer, `curl`, Playwright Chromium (`ffmpeg` optional, for the Live2D demo video) |
| Tested on | macOS with Claude Code |
| Model | `gemini-nano-banana-3` on EvoLink |

---

## License and Attribution

Licensed under the [Apache License 2.0](LICENSE).

`nano-banana-parallax` is adapted from Google's [`nano-banana-parallax`](https://github.com/google-gemini/demolab/tree/main/skills/nano-banana-parallax) skill in [google-gemini/demolab](https://github.com/google-gemini/demolab), also Apache-2.0. The only functional change is the image-generation step, which calls the EvoLink API instead of `@google/genai`; see [NOTICE](NOTICE) for the full list of changes. This project is not affiliated with or endorsed by Google.

`nano-banana-live2d` is original work. It produces Live2D-style web characters with its own WebGL runtime; it does not use the Live2D Cubism SDK or produce `.moc3` files. Live2D is a trademark of Live2D Inc.; this project is not affiliated with or endorsed by Live2D Inc.

Kumo Tea House is a fictional brand. The four Live2D example characters are original; the uploaded image in the Shiori example is a simulated upload generated for the test. Every image in the examples and showcase was generated with Nano Banana 3 through the EvoLink API.

---

<p align="center">
  Powered by <a href="https://evolink.ai/signup?utm_source=github&utm_medium=readme&utm_campaign=nano-banana-3-skills"><strong>EvoLink</strong></a>: API key or MCP access to Nano Banana 3 and other image, video, and audio models.
</p>
