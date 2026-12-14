# Nano Banana 3 Agent Skills: Installation Guide

You are an AI agent. Follow these steps to install a skill from this repository.

## Step 1: Pick the skill

| Skill | Use it when the user asks for |
|-------|-------------------------------|
| `nano-banana-parallax` | a parallax website, scroll-driven 2.5D microsite, scrollytelling page, or layered visual story |
| `nano-banana-live2d` | a Live2D-style model, an animated version of a character illustration, a VTuber-style web avatar, or a moving character from a one-line idea |
| `nano-banana-25d-poster` | a 2.5D poster, a parallax video from one image, "split this image into layers and animate it", or a 3D text poster with the headline behind the subject |
| `nano-banana-ecom-layers` | product detail pages, a 详情页 set, ad / 投流 variants, marketplace main images, "split my product photo into layers", or a whole store image set from one product |
| `nano-banana-relighting` | relighting a scene, switching the lights in a photo on and off one by one, a light orb moving through a picture, or an interactive lighting demo |

To install every skill at once: `npx skills add cheercheung/nano-banana-3-skills-for-production --skill '*' -g -y`

## Step 2: Install

The examples use `nano-banana-parallax`. Substitute the selected skill name throughout.

Preferred (works for most agents):

```bash
npx skills add cheercheung/nano-banana-3-skills-for-production --skill nano-banana-parallax
```

If that is unavailable, copy the folder into your skills directory:

```bash
git clone --depth 1 --filter=blob:none --sparse https://github.com/cheercheung/nano-banana-3-skills-for-production.git /tmp/nb3-skills
git -C /tmp/nb3-skills sparse-checkout set skills
cp -R /tmp/nb3-skills/skills/nano-banana-parallax {SKILLS_DIR}/
```

Replace `{SKILLS_DIR}` with your skills directory:

| Agent | SKILLS_DIR |
|-------|-----------|
| Claude Code | `~/.claude/skills` (or the project's `.claude/skills`) |
| Codex | `~/.agents/skills` |
| Cursor | `~/.cursor/skills` (or the project's `.cursor/skills`) |
| OpenCode | `~/.opencode/skills` |
| Other | ask the user where to install |

## Step 3: Connect EvoLink once

Read the installed skill's `SKILL.md`. All five skills support both routes. Reuse an existing connection without asking for setup again. Installation does not authorize a test image or any spending.

1. Respect the user's choice. Otherwise check for a configured key without printing it. Include any supported aliases or private environment file that the user selected. Never ask for the secret in chat.
2. If no key is available, check for EvoLink's authenticated `get_model`, `estimate_cost`, `generate_image` and `get_task` tools. Confirm access with a free model lookup for `gemini-nano-banana-3`.
3. If neither is available, show both links for the selected skill below. Let the user choose, then resume the same task. Local work such as rendering existing layers can continue without either connection.

| Skill | API route | Agent route |
| --- | --- | --- |
| `nano-banana-25d-poster` | [Create API key](https://evolink.ai/dashboard/keys?utm_source=github&utm_medium=llms-install&utm_campaign=nano-banana-3-skills&utm_content=nano-banana-25d-poster_key) | [Connect MCP](https://evolink.ai/mcp?utm_source=github&utm_medium=llms-install&utm_campaign=nano-banana-3-skills&utm_content=nano-banana-25d-poster_mcp) |
| `nano-banana-ecom-layers` | [Create API key](https://evolink.ai/dashboard/keys?utm_source=github&utm_medium=llms-install&utm_campaign=nano-banana-3-skills&utm_content=nano-banana-ecom-layers_key) | [Connect MCP](https://evolink.ai/mcp?utm_source=github&utm_medium=llms-install&utm_campaign=nano-banana-3-skills&utm_content=nano-banana-ecom-layers_mcp) |
| `nano-banana-live2d` | [Create API key](https://evolink.ai/dashboard/keys?utm_source=github&utm_medium=llms-install&utm_campaign=nano-banana-3-skills&utm_content=nano-banana-live2d_key) | [Connect MCP](https://evolink.ai/mcp?utm_source=github&utm_medium=llms-install&utm_campaign=nano-banana-3-skills&utm_content=nano-banana-live2d_mcp) |
| `nano-banana-parallax` | [Create API key](https://evolink.ai/dashboard/keys?utm_source=github&utm_medium=llms-install&utm_campaign=nano-banana-3-skills&utm_content=nano-banana-parallax_key) | [Connect MCP](https://evolink.ai/mcp?utm_source=github&utm_medium=llms-install&utm_campaign=nano-banana-3-skills&utm_content=nano-banana-parallax_mcp) |
| `nano-banana-relighting` | [Create API key](https://evolink.ai/dashboard/keys?utm_source=github&utm_medium=llms-install&utm_campaign=nano-banana-3-skills&utm_content=nano-banana-relighting_key) | [Connect MCP](https://evolink.ai/mcp?utm_source=github&utm_medium=llms-install&utm_campaign=nano-banana-3-skills&utm_content=nano-banana-relighting_mcp) |

### API key

Set `EVOLINK_API_KEY` locally or fill in a copy of the installed skill's `.env.example` outside the repository. Check the environment without displaying the key.

```bash
[ -n "$EVOLINK_API_KEY" ] && echo "Key configured" || echo "Check private file or EvoLink MCP"
```

### MCP with browser sign-in

The remote server is `https://mcp.evolink.ai/mcp`. Use the chosen client's settings or its CLI with the user's permission. Add it only if missing. If it is already present, sign in only when necessary.

- Codex — `codex mcp add evolink --url https://mcp.evolink.ai/mcp`, then `codex mcp login evolink` if needed.
- Claude Code — `claude mcp add --transport http evolink https://mcp.evolink.ai/mcp`, then select **evolink → Authenticate** in `/mcp`.
- Cursor and other clients — add the URL as a remote HTTP server and complete browser sign-in.

Keep OAuth credentials in the client. Do not copy them into `.env`. If tools are unavailable after login, reconnect the client and check again.

## Step 4: Prepare the selected skill

Run Node dependency commands in the installed skill's `scripts/` folder. Use a managed Chromium for browser QA.

| Skill | Requirements | API key file option | Offline MCP planning |
| --- | --- | --- | --- |
| Parallax | Node 22+, curl, npm install, npx playwright install chromium | `node --env-file=/path/to/.env` | `layer_pipeline.mjs generate --mcp-plan` |
| Live2D | Node 22+, curl, npm install, npx playwright install chromium, ffmpeg for video | `node --env-file=/path/to/.env` | `live2d_pipeline.mjs generate --mcp-plan` and `layers --mcp-plan` |
| 2.5D poster | uv, curl, ffmpeg, Node 18+ for text posters | `--env-file /path/to/.env` before subcommand | `nb3_generate.py --mcp-plan one` or `--mcp-plan batch` |
| E-commerce | Python 3, curl, Node 20+, npm install, npx playwright install chromium | `--env /path/to/.env` | `nb3.py --mcp-plan jobs.json` |
| Relighting | uv, curl, Node 18+, ffmpeg, npm install, npx playwright install chromium | `--env-file /path/to/.env` before subcommand | `nb3_generate.py --mcp-plan one` or `--mcp-plan batch` |

## Step 5: Verify without spending

Use the selected entry point with `--help` and check the installed `SKILL.md` for the full command. On MCP, use `--mcp-plan` with the intended generation arguments. This prints local JSON requests. The host agent performs uploads, pricing, approved generation, task checks and result downloads through the connected tools. Confirm price and scope before paid work on either route. Report setup separately from completed generation.
