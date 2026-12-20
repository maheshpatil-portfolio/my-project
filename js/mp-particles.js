/* Hero monogram: "MP" drawn with small saffron and white diamonds.
   Particles move away from the pointer and drift back. Desktop only (>= 1100px),
   still image for reduced motion, paused when the hero is off screen. */
(function () {
  const hero = document.querySelector(".hero");
  const wrap = hero && hero.querySelector(".wrap");
  const tagline = hero && hero.querySelector(".hero-tagline");
  const facts = hero && hero.querySelector(".hero-facts");
  if (!wrap || !tagline || !facts || !window.matchMedia) return;

  const wide = window.matchMedia("(min-width: 1100px)");
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canvas = document.createElement("canvas");
  canvas.className = "hero-mp";
  canvas.setAttribute("aria-hidden", "true");
  wrap.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  const ACCENT = [232, 149, 47], LIGHT = [236, 236, 232];
  let W = 0, H = 0, dpr = 1, parts = [], raf = 0, visible = true, started = 0;
  const mouse = { x: -9999, y: -9999 };

  function place() {
    const top = tagline.offsetTop - 18;
    const h = Math.max(120, facts.offsetTop - top - 28);
    canvas.style.top = top + "px";
    canvas.style.height = h + "px";
  }

  function build() {
    if (!wide.matches) { canvas.hidden = true; cancelAnimationFrame(raf); raf = 0; return; }
    canvas.hidden = false;
    place();
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Draw the letters off screen, then sample their pixels.
    const off = document.createElement("canvas");
    off.width = Math.round(W); off.height = Math.round(H);
    const o = off.getContext("2d");
    let size = H * 0.95;
    o.font = `800 ${size}px Poppins, system-ui, sans-serif`;
    const maxW = W * 0.92, tw = o.measureText("MP").width;
    if (tw > maxW) { size *= maxW / tw; o.font = `800 ${size}px Poppins, system-ui, sans-serif`; }
    o.textAlign = "right"; o.textBaseline = "middle";
    o.fillStyle = "#fff";
    o.fillText("MP", off.width - 4, off.height * 0.54);
    const data = o.getImageData(0, 0, off.width, off.height).data;
    const step = Math.max(5, Math.round(size / 24));
    const old = parts; parts = [];
    for (let y = 0; y < off.height; y += step) {
      for (let x = 0; x < off.width; x += step) {
        if (data[(y * off.width + x) * 4 + 3] > 140) {
          const prev = old[parts.length];
          const accent = Math.random() < 0.62;
          parts.push({
            hx: x + (Math.random() - 0.5) * step * 0.6, hy: y + (Math.random() - 0.5) * step * 0.6,
            x: prev ? prev.x : Math.random() * W, y: prev ? prev.y : Math.random() * H,
            vx: 0, vy: 0, s: step * (0.3 + Math.random() * 0.16),
            c: accent ? ACCENT : LIGHT, a: accent ? 0.95 : 0.55 + Math.random() * 0.3,
            ph: Math.random() * Math.PI * 2,
          });
        }
      }
    }
    if (still) { parts.forEach((p) => { p.x = p.hx; p.y = p.hy; }); draw(0); return; }
    started = performance.now();
    if (!raf) raf = requestAnimationFrame(tick);
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    for (const p of parts) {
      ctx.fillStyle = `rgba(${p.c[0]},${p.c[1]},${p.c[2]},${p.a})`;
      const s = p.s;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y - s); ctx.lineTo(p.x + s, p.y); ctx.lineTo(p.x, p.y + s); ctx.lineTo(p.x - s, p.y);
      ctx.fill();
    }
  }

  function tick(t) {
    raf = 0;
    if (!visible || canvas.hidden) return;
    const R = 90, R2 = R * R;
    const ease = Math.min(1, (t - started) / 1600);
    const pull = 0.012 + 0.05 * ease;
    for (const p of parts) {
      const tx = p.hx + Math.sin(t / 1400 + p.ph) * 1.2, ty = p.hy + Math.cos(t / 1700 + p.ph) * 1.2;
      p.vx += (tx - p.x) * pull; p.vy += (ty - p.y) * pull;
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
      if (d2 < R2) {
        const d = Math.sqrt(d2) || 1, f = (1 - d / R) * 4.2;
        p.vx += (dx / d) * f; p.vy += (dy / d) * f;
      }
      p.vx *= 0.84; p.vy *= 0.84;
      p.x += p.vx; p.y += p.vy;
    }
    draw(t);
    raf = requestAnimationFrame(tick);
  }

  if (!still) {
    hero.addEventListener("pointermove", (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    });
    hero.addEventListener("pointerleave", () => { mouse.x = mouse.y = -9999; });
    new IntersectionObserver((es) => {
      visible = es[0].isIntersecting;
      if (visible && !raf && !canvas.hidden) raf = requestAnimationFrame(tick);
    }).observe(hero);
  }

  let timer = 0;
  const rebuild = () => { clearTimeout(timer); timer = setTimeout(build, 150); };
  window.addEventListener("resize", rebuild);
  wide.addEventListener ? wide.addEventListener("change", rebuild) : wide.addListener(rebuild);
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(build, 400));
})();
