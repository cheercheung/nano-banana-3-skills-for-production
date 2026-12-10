(() => {
  'use strict';

  const qs = new URLSearchParams(location.search);
  const SHOT = qs.get('screenshot') === '1';
  const FIXED_P = qs.has('p') ? Math.min(1, Math.max(0, parseFloat(qs.get('p')) || 0)) : null;
  const REDUCED = qs.get('reducedMotion') === '1' || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE_POINTER = matchMedia('(pointer: fine)').matches && !REDUCED;

  // Timeline: rest beats and one-way transitions, all as a pure function of p.
  const T12 = [0.14, 0.22]; // tilt down: ridge -> cedar path
  const T23 = [0.36, 0.41, 0.46]; // shoji doors close, swap, open
  const T34 = [0.60, 0.68]; // lateral pan: window -> matcha corner
  const T45 = [0.80, 0.88]; // tilt up: tea room -> dusk veranda
  // Visible window per scene (drift runs across it). Activation is strict: no padding.
  const LIVE = { s1: [0, T12[1]], s2: [T12[0], T23[1]], s3: [T23[1], T34[1]], s4: [T34[0], T45[1]], s5: [T45[0], 1] };

  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  const span = (p, a, b) => clamp01((p - a) / (b - a));
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  const $ = (s, r = document) => r.querySelector(s);
  const scenes = {};
  for (const id of Object.keys(LIVE)) {
    const el = document.getElementById(id);
    scenes[id] = {
      el,
      scene: $('[data-z="scene"]', el),
      mid: $('[data-z="mid"]', el),
      near: $('[data-z="near"]', el),
      copy: $('.copy', el),
    };
  }
  const cover = $('.cover');
  const corner = $('#corner');
  const doors = $('#doors');
  const doorL = $('.door-left');
  const doorR = $('.door-right');

  let pointer = { x: 0, y: 0 };
  let pointerTarget = { x: 0, y: 0 };

  const setT = (el, t) => { if (el) el.style.transform = t; };
  const show = (el, on) => {
    el.classList.toggle('is-on', on);
    if (!on) for (const img of el.querySelectorAll('.layer')) img.style.willChange = 'auto';
    else for (const img of el.querySelectorAll('.layer')) img.style.willChange = 'transform';
  };

  function apply(p) {
    const k = REDUCED ? 0 : 1; // within-scene drift amount
    const px = pointer.x, py = pointer.y;

    // Scene activation strictly inside each live window.
    const on = {
      s1: p < LIVE.s1[1],
      s2: p > LIVE.s2[0] && p < LIVE.s2[1],
      s3: p >= LIVE.s3[0] && p < LIVE.s3[1],
      s4: p > LIVE.s4[0] && p < LIVE.s4[1],
      s5: p > LIVE.s5[0],
    };
    for (const id in on) show(scenes[id].el, on[id]);

    // Within-scene drift: z-scene slow, z-mid 2x, z-near 3x, only outward for edge-anchored cutouts.
    const d = {};
    for (const id in LIVE) d[id] = span(p, LIVE[id][0], LIVE[id][1]) * k;

    // ---- S1 cover ----
    {
      const s = scenes.s1, u = ease(span(p, T12[0], T12[1]));
      s.el.style.transform = `translate3d(0, ${-u * 100}vh, 0)`;
      setT(s.scene, `translate3d(${px * 4}px, ${-d.s1 * 2.5}%, 0) scale(${1.03 + d.s1 * 0.03})`);
      setT(s.mid, `translate3d(${-px * 10}px, 0, 0) translate3d(${-d.s1 * 3 - u * 14}%, ${d.s1 * 6}%, 0)`);
      setT(s.near, `translate3d(${-px * 18}px, ${-py * 10}px, 0) translate3d(${-d.s1 * 8}%, ${-d.s1 * 10 - u * 30}%, 0) scale(${1 + d.s1 * 0.08})`);
      const t = span(p, 0.015, 0.08);
      cover.style.opacity = String(1 - t);
      cover.style.transform = `translate3d(${px * -6}px, ${-t * 8}%, 0)`;
    }
    // ---- S2 cedar path ----
    {
      const s = scenes.s2, u = ease(span(p, T12[0], T12[1]));
      s.el.style.transform = `translate3d(0, ${(1 - u) * 100}vh, 0)`;
      setT(s.scene, `translate3d(${px * 4}px, ${-d.s2 * 3}%, 0) scale(${1.04 + d.s2 * 0.04})`);
      setT(s.mid, `translate3d(${-px * 10}px, 0, 0) translate3d(${-d.s2 * 4}%, ${d.s2 * 7}%, 0)`);
      setT(s.near, `translate3d(${-px * 20}px, 0, 0) translate3d(${(1 - u) * 22 + d.s2 * 10}%, 0, 0)`);
      setT(s.copy, `translate3d(0, ${-d.s2 * 4}vh, 0)`);
    }
    // ---- Shoji doors (S2 -> S3) ----
    {
      const c = ease(span(p, T23[0], T23[1]));
      const o = ease(span(p, T23[1], T23[2]));
      const live = p > T23[0] && p < T23[2];
      show(doors, live);
      const shift = p < T23[1] ? (1 - c) * 52 : o * 52;
      setT(doorL, `translate3d(${-shift}%, 0, 0)`);
      setT(doorR, `translate3d(${shift}%, 0, 0)`);
      doors.style.transform = `scale(${1 + o * 0.14})`;
    }
    // ---- S3 window ----
    {
      const s = scenes.s3, o = ease(span(p, T23[1], T23[2])), u = ease(span(p, T34[0], T34[1]));
      s.el.style.transform = `translate3d(${-u * 100}vw, 0, 0)`;
      setT(s.scene, `translate3d(${px * 3}px, ${-d.s3 * 2}%, 0) scale(${1.1 - o * 0.06 + d.s3 * 0.03})`);
      setT(s.mid, `scale(${1.12 - o * 0.12 + d.s3 * 0.02})`);
      setT(s.near, `translate3d(${-px * 14}px, 0, 0) translate3d(0, ${(1 - o) * 12 + d.s3 * 5 + u * 25}%, 0)`);
    }
    // ---- S4 matcha ----
    {
      const s = scenes.s4, u = ease(span(p, T34[0], T34[1])), v = ease(span(p, T45[0], T45[1]));
      s.el.style.transform = `translate3d(${(1 - u) * 100}vw, ${v * 100}vh, 0)`;
      setT(s.scene, `translate3d(${px * 4}px, ${-d.s4 * 2}%, 0) scale(${1.04 + d.s4 * 0.03})`);
      // Bowl tucked outward (down/right) so its rim stays below the copy.
      setT(s.mid, `translate3d(${-px * 12}px, 0, 0) translate3d(${6 + (1 - u) * 20 + d.s4 * 3}%, ${17 + d.s4 * 4 + v * 25}%, 0)`);
      setT(s.copy, `translate3d(0, ${-d.s4 * 4}vh, 0)`);
    }
    // ---- S5 dusk ----
    {
      const s = scenes.s5, v = ease(span(p, T45[0], T45[1]));
      s.el.style.transform = `translate3d(0, ${-(1 - v) * 100}vh, 0)`;
      setT(s.scene, `translate3d(${px * 4}px, ${-d.s5 * 2}%, 0) scale(${1.04 + d.s5 * 0.02})`);
      setT(s.mid, `translate3d(${-px * 10}px, 0, 0) translate3d(0, ${(1 - v) * 22 + d.s5 * 3}%, 0)`);
      setT(s.near, `translate3d(${-px * 18}px, ${-py * 8}px, 0) translate3d(${d.s5 * 4}%, ${-(1 - v) * 30 - d.s5 * 4}%, 0)`);
    }

    // Corner header after scrolling starts.
    const headerOn = p > 0.02;
    corner.classList.toggle('is-on', headerOn);
    corner.toggleAttribute('inert', !headerOn);
  }

  // ---- Scroll plumbing ----
  const maxScroll = () => Math.max(1, document.documentElement.scrollHeight - innerHeight);
  let target = 0, current = 0;
  const readScroll = () => { target = clamp01(scrollY / maxScroll()); };

  function frame() {
    pointer.x += (pointerTarget.x - pointer.x) * 0.08;
    pointer.y += (pointerTarget.y - pointer.y) * 0.08;
    const smooth = SHOT || REDUCED ? 1 : 0.12;
    current += (target - current) * smooth;
    if (Math.abs(target - current) < 1e-5) current = target;
    apply(current);
    requestAnimationFrame(frame);
  }

  if (FINE_POINTER && !SHOT) {
    addEventListener('pointermove', (e) => {
      pointerTarget.x = (e.clientX / innerWidth - 0.5) * 2;
      pointerTarget.y = (e.clientY / innerHeight - 0.5) * 2;
    }, { passive: true });
  }

  // Buttons: real jumps and dialogs only.
  for (const btn of document.querySelectorAll('[data-open]')) {
    btn.addEventListener('click', () => document.getElementById(btn.dataset.open).showModal());
  }
  for (const a of document.querySelectorAll('[data-jump]')) {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      scrollTo({ top: parseFloat(a.dataset.jump) * maxScroll(), behavior: REDUCED ? 'auto' : 'smooth' });
    });
  }

  // ---- Boot: gate on Beat-0 images, then warm-decode the rest ----
  const loader = document.getElementById('stage-loader');
  if (SHOT) loader.style.display = 'none';

  function imgReady(img, timeout = 20000) {
    if (img.complete && img.naturalWidth > 0) return Promise.resolve();
    return new Promise((res) => {
      const done = () => res();
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', done, { once: true });
      setTimeout(done, timeout);
    });
  }

  async function boot() {
    if (FIXED_P !== null) {
      scrollTo(0, FIXED_P * maxScroll());
      target = current = FIXED_P;
    } else {
      readScroll();
      current = target;
    }
    apply(current);
    addEventListener('scroll', readScroll, { passive: true });
    addEventListener('resize', readScroll);
    requestAnimationFrame(frame);

    const visible = [...document.querySelectorAll('.scene.is-on .layer, #doors.is-on .layer')];
    await Promise.all(visible.map((img) => imgReady(img)));
    await document.fonts.ready;
    loader.classList.add('is-done');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (SHOT) document.body.id = 'screenshot-ready';
    }));
    for (const img of document.querySelectorAll('.layer')) {
      if (!(img.complete && img.naturalWidth > 0)) continue;
      img.decode?.().catch(() => {});
    }
  }
  boot();
})();
