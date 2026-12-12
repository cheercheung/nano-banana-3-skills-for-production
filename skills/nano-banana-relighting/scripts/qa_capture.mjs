#!/usr/bin/env node
// Browser QA and demo capture for dist/index.html.
//   node qa_capture.mjs shots --task-dir <task>            full-res state frames + UI screenshots into <task>/qa/
//   node qa_capture.mjs video --task-dir <task> [--fps 30] [--seconds 40] [--lang zh]
//                                                          deterministic demo timeline -> <task>/qa/demo.mp4
// The page exposes window.relight (frame(), setLight(), orb(), set(), preset(), view()).
import { chromium } from "playwright";
import { mkdirSync, writeFileSync, rmSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { spawnSync } from "node:child_process";

const args = process.argv.slice(2);
const cmd = args[0];
const opt = (k, d) => { const i = args.indexOf("--" + k); return i > 0 ? args[i + 1] : d; };
const task = resolve(opt("task-dir", "."));
const html = join(task, "dist", "index.html");
const qa = join(task, "qa");
mkdirSync(qa, { recursive: true });
if (!existsSync(html)) { console.error(`missing ${html}; run relight_build.py html first`); process.exit(2); }

const browser = await chromium.launch({ args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] });
const page = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
const errors = [];
page.on("pageerror", e => errors.push(String(e)));
page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
await page.goto(pathToFileURL(html).href + "?lang=" + opt("lang", "zh"));
await page.waitForFunction(() => window.relight && window.relight.ready, null, { timeout: 60000 });
const save = (name, dataUrl) => writeFileSync(join(qa, name), Buffer.from(dataUrl.split(",")[1], "base64"));

if (cmd === "shots") {
  await page.screenshot({ path: join(qa, "ui.png") });
  const ids = await page.evaluate(() => relight.scene.lights.map(l => l.id));
  const shot = async (name, fn, tt = 10) => { await page.evaluate(fn); save(name, await page.evaluate(t => relight.frame(t), tt)); };
  const reset = () => { relight.preset("photo"); relight.scene.lights.forEach(l => relight.setLight(l.id, true)); relight.set({ parallax: 0, rain: 0, fog: 0, ambient: 1, exposure: 1 }); relight.orb({ on: false, follow: false, wander: false }); relight.view(0); };
  await shot("s_all_on.png", reset);
  await shot("s_all_off.png", () => { relight.scene.lights.forEach(l => relight.setLight(l.id, false)); });
  for (const id of ids) await shot(`s_off_${id}.png`, new Function(`(${reset.toString()})(); relight.setLight(${JSON.stringify(id)}, false);`));
  await shot("s_orb_ref.png", () => { relight.scene.lights.forEach(l => relight.setLight(l.id, false)); relight.set({ ambient: 0.45 }); relight.orb({ on: false }); });
  await shot("s_orb_a.png", () => { relight.scene.lights.forEach(l => relight.setLight(l.id, false)); relight.set({ ambient: 0.45 }); relight.orb({ on: true, u: 0.3, v: 0.62, standoff: 0.3, power: 1.5, col: [1, 0.85, 0.62] }); });
  await shot("s_orb_b.png", () => { relight.orb({ on: true, u: 0.72, v: 0.55, standoff: 0.3, power: 1.5, col: [1, 0.35, 0.7] }); });
  await shot("s_rain.png", new Function(`(${reset.toString()})(); relight.set({ rain: 1, ambient: 0.8 });`), 12.3);
  await shot("s_fog.png", new Function(`(${reset.toString()})(); relight.set({ fog: 0.75, ambient: 0.75 });`));
  await shot("s_neon.png", () => { relight.preset("neon"); relight.set({ parallax: 0 }); relight.orb({ wander: false, u: 0.5, v: 0.7 }); }, 14);
  for (const [i, v] of [[1, "dark"], [3, "normal"], [4, "depth"], [6, "layers"]]) {
    await shot(`v_${v}.png`, new Function(`(${reset.toString()})(); relight.view(${i});`));
  }
  // real pointer interaction: click the first light's emitter, drag to place the orb, switch language
  await page.evaluate(() => { relight.fixedRes = false; relight.preset("photo"); relight.set({ parallax: 0 }); relight.orb({ on: false, follow: false, wander: false }); window.dispatchEvent(new Event("resize")); });
  await page.waitForTimeout(300);
  const box = await page.locator("#cv").boundingBox();
  const L0 = await page.evaluate(() => relight.scene.lights[0]);
  const inter = {};
  await page.mouse.click(box.x + L0.x * box.width, box.y + L0.y * box.height);
  await page.waitForTimeout(250);
  inter.click_toggles_light = await page.evaluate(() => relight.state.target[0] === 0);
  await page.mouse.click(box.x + L0.x * box.width, box.y + L0.y * box.height);
  await page.waitForTimeout(250);
  inter.click_again_restores = await page.evaluate(() => relight.state.target[0] === 1);
  await page.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.85);
  await page.mouse.down(); await page.mouse.move(box.x + box.width * 0.6, box.y + box.height * 0.8, { steps: 6 }); await page.mouse.up();
  inter.drag_places_orb = await page.evaluate(() => relight.state.orb.on && Math.abs(relight.state.orb.u - 0.6) < 0.03);
  await page.click(".lang button[data-l=en]");
  inter.language_switch = (await page.textContent("#play")).includes("Play");
  await page.click(".lang button[data-l=zh]");
  await page.keyboard.press("2");
  inter.key_toggles_light = await page.evaluate(() => relight.state.target[1] === 0);
  await page.keyboard.press("2");
  writeFileSync(join(qa, "interaction.json"), JSON.stringify(inter, null, 1));
  await page.evaluate(() => { relight.orb({ on: false }); relight.view(0); relight.preset(relight.scene.outdoor === false ? "mist" : "storm"); });
  await page.setViewportSize({ width: 1600, height: 900 });
  await page.waitForTimeout(800);
  await page.screenshot({ path: join(qa, "ui_storm.png") });
  writeFileSync(join(qa, "browser_errors.json"), JSON.stringify(errors, null, 1));
  console.log(`shots written to ${qa}; browser errors: ${errors.length}`);
} else if (cmd === "video") {
  const fps = +opt("fps", 30), secs = +opt("seconds", await page.evaluate(() => relight.demoLength));
  const fdir = join(qa, "frames"); rmSync(fdir, { recursive: true, force: true }); mkdirSync(fdir);
  await page.evaluate(() => { relight.preset("photo"); relight.set({ parallax: 0.0 }); });
  const n = Math.round(fps * secs);
  for (let f = 0; f < n; f++) {
    const tt = f / fps;
    save(join("frames", `f${String(f).padStart(5, "0")}.png`), await page.evaluate(t => relight.frame(1000 + t, t), tt));
    if (f % 150 === 0) console.log(`frame ${f}/${n}`);
  }
  const out = join(qa, "demo.mp4");
  const r = spawnSync("ffmpeg", ["-v", "error", "-y", "-framerate", String(fps), "-i", join(fdir, "f%05d.png"),
    "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18", "-preset", "medium", "-movflags", "+faststart", out], { stdio: "inherit" });
  if (r.status !== 0) { console.error("ffmpeg failed"); process.exit(1); }
  rmSync(fdir, { recursive: true, force: true });
  console.log(`wrote ${out}; browser errors: ${errors.length}`);
} else {
  console.error("usage: qa_capture.mjs shots|video --task-dir <task>");
  process.exit(2);
}
await browser.close();
