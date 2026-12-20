/* v2 preview: renders content from js/data.js (SITE, CASE_STUDIES, V2) and runs the small interactions. */
(function () {
  document.documentElement.classList.add("js");
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const up = (p) => (/^(https?:|\/|data:)/.test(p) ? p : "../" + p);

  // Simple text fields
  document.querySelectorAll("[data-site]").forEach((el) => { el.textContent = SITE[el.dataset.site] || ""; });
  $("#year").textContent = new Date().getFullYear();

  // Hero
  const lines = V2.heroTitle;
  $("#hero-title").innerHTML = lines.map((t, i) => i === lines.length - 1 ? `<span><em>${esc(t)}</em></span>` : `<span>${esc(t)}</span>`).join("");
  $("#hero-points").innerHTML = V2.heroPoints.map((t) => `<li>${esc(t)}</li>`).join("");

  // Links
  const resume = up(SITE.resume);
  ["#resume-top", "#resume-btn"].forEach((s) => { $(s).href = resume; });
  $("#mail-btn").href = $("#mail-link").href = "mailto:" + SITE.email;
  $("#mail-link").textContent = SITE.email;
  $("#wa-btn").href = "https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent("Hi Mahesh, I saw your portfolio.");
  const li = (SITE.socials || []).find((s) => /linkedin/i.test(s.label));
  if (li) $("#li-link").href = li.url; else $("#li-link").hidden = true;

  // Logos
  const L = SITE.brandLogos || {};
  $("#logos").innerHTML = (SITE.brands || []).filter((b) => L[b]).map((b) => `<li><img src="${esc(up(L[b].src))}" alt="${esc(b)}" title="${esc(b)}" style="--h:${Number(L[b].h) || 26}px" loading="lazy"></li>`).join("");

  // Services
  const cases = CASE_STUDIES.filter((c) => !c.draft);
  const photo = cases.find((c) => c.slug === "kiro-one") || cases[0];
  $("#services-intro").textContent = V2.servicesIntro;
  $("#svc-grid").innerHTML =
    `<div class="svc-photo reveal"><img src="${esc(up(photo.thumb))}" alt="" loading="lazy"><div><h3>${esc(V2.photoCard.title)}</h3><p>${esc(V2.photoCard.text)}</p></div></div>` +
    (SITE.services || []).map((s) => `<div class="svc reveal"><span class="svc-ic" aria-hidden="true">${esc(s.icon)}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>`).join("");

  // Process tabs
  const steps = V2.process;
  $("#steps").innerHTML = steps.map((s, i) => `<button class="step-tab" role="tab" id="tab-${i}" aria-selected="${i === 0}" aria-controls="step-panel" tabindex="${i === 0 ? 0 : -1}"><b>0${i + 1}</b>${esc(s.title)}</button>`).join("");
  function showStep(i) {
    const s = steps[i];
    document.querySelectorAll(".step-tab").forEach((t, k) => { t.setAttribute("aria-selected", k === i); t.tabIndex = k === i ? 0 : -1; });
    $("#step-panel").setAttribute("aria-labelledby", "tab-" + i);
    $("#step-panel").innerHTML = `
      <div class="step-copy"><div class="step-num" aria-hidden="true">0${i + 1}</div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p>
        <div class="step-get"><i aria-hidden="true">✓</i><div><small>You get</small>${esc(s.get)}</div></div></div>
      <div class="step-board"><div class="tiles">${s.tiles.map((t, k) => `<div class="tile" style="--i:${k}">${esc(t)}</div>`).join("")}</div>
        <p class="board-note">Step ${i + 1} of ${steps.length}</p></div>`;
  }
  $("#steps").addEventListener("click", (e) => { const b = e.target.closest(".step-tab"); if (b) showStep([...b.parentNode.children].indexOf(b)); });
  $("#steps").addEventListener("keydown", (e) => {
    const tabs = [...document.querySelectorAll(".step-tab")], cur = tabs.indexOf(document.activeElement);
    if (cur < 0 || !["ArrowRight", "ArrowLeft"].includes(e.key)) return;
    const n = (cur + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    tabs[n].focus(); showStep(n);
  });
  showStep(0);

  // Work
  $("#work-grid").innerHTML = cases.map((c) => `
    <a class="work-card reveal" href="../project.html?p=${encodeURIComponent(c.slug)}">
      <div class="work-img"><img src="${esc(up(c.thumb))}" alt="${esc(c.title)}" loading="lazy"></div>
      <div class="work-body"><span class="work-tag">${esc(c.scriptLabel || "")}${c.concept ? " · Concept" : ""}</span><h3>${esc(c.title)}</h3><p>${esc(c.summary)}</p><span class="work-link">View project →</span></div>
    </a>`).join("");

  // About
  $("#about-text").innerHTML = (SITE.about || []).slice(0, 2).map((p) => `<p>${esc(p)}</p>`).join("");
  $("#stats").innerHTML = (SITE.stats || []).map((s) => `<div><dt>${esc(s.value)}</dt><dd>${esc(s.label)}</dd></div>`).join("");
  $("#xp").innerHTML = (SITE.experience || []).map((x) => `<li><b>${esc(x.role)}</b><span>${esc(x.company)} · ${esc(x.dates)}</span></li>`).join("");
  const icons = SITE.toolIcons || {};
  $("#tools").innerHTML = (SITE.toolGroups || []).flatMap((g) => g.items).map((t) => `<li>${icons[t] ? `<img src="${esc(up(icons[t]))}" alt="" loading="lazy">` : ""}${esc(t)}</li>`).join("");

  // FAQ
  $("#faq-list").innerHTML = V2.faq.map((f, i) => `<details${i === 0 ? " open" : ""}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("");

  // Mobile menu
  const mb = $("#menu-btn"), mn = $("#mobile-nav");
  mb.addEventListener("click", () => { const open = mn.hidden; mn.hidden = !open; mb.setAttribute("aria-expanded", open); mb.textContent = open ? "Close" : "Menu"; });
  mn.addEventListener("click", (e) => { if (e.target.tagName === "A") { mn.hidden = true; mb.setAttribute("aria-expanded", "false"); mb.textContent = "Menu"; } });

  // Reveal on scroll + active nav link
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  const links = [...document.querySelectorAll(".nav a")];
  const spy = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  ["work", "services", "process", "about", "contact"].forEach((id) => { const s = document.getElementById(id); if (s) spy.observe(s); });

  /* ---------- Scroll particles ----------
     One fixed layer of small diamonds that change shape as you scroll:
     hero = pen nib (design), What I do = turning globe, Selected work = play button (motion).
     The shape follows its section; particles move away from the pointer. */
  const canvas = $("#fx"), ctx = canvas.getContext("2d");
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const COLORS = [[232, 149, 47], [246, 194, 124], [236, 236, 232]];
  let W = 0, H = 0, N = 0, parts = [], shapes = {}, cur = "nib", raf = 0, lastT = 0, morphAt = 0;
  const mouse = { x: -9999, y: -9999 };

  // Draw a shape in a 400x400 box and pick N random points inside it (unit coords -1..1).
  function sample(drawFn) {
    const S = 400, c = document.createElement("canvas"); c.width = c.height = S;
    const g = c.getContext("2d"); g.translate(S / 2, S / 2); g.scale(S / 2.2, S / 2.2);
    g.fillStyle = g.strokeStyle = "#fff"; drawFn(g);
    const d = g.getImageData(0, 0, S, S).data, pts = [];
    for (let y = 0; y < S; y += 2) for (let x = 0; x < S; x += 2) if (d[(y * S + x) * 4 + 3] > 128) pts.push([(x / S) * 2.2 - 1.1, (y / S) * 2.2 - 1.1]);
    const out = [];
    for (let k = 0; k < N; k++) out.push(pts[(Math.random() * pts.length) | 0]);
    return out;
  }
  function makeShapes() {
    shapes.nib = sample((g) => {
      g.beginPath();
      g.moveTo(0, 1); g.lineTo(-0.56, 0.08); g.quadraticCurveTo(-0.66, -0.2, -0.46, -0.46); g.lineTo(-0.32, -0.98);
      g.lineTo(0.32, -0.98); g.lineTo(0.46, -0.46); g.quadraticCurveTo(0.66, -0.2, 0.56, 0.08); g.closePath(); g.fill();
      g.globalCompositeOperation = "destination-out";
      g.beginPath(); g.arc(0, -0.2, 0.13, 0, 6.29); g.fill();
      g.lineWidth = 0.06; g.beginPath(); g.moveTo(0, -0.1); g.lineTo(0, 0.96); g.stroke();
      g.fillRect(-0.4, -0.72, 0.8, 0.07);
    });
    shapes.play = sample((g) => {
      g.lineWidth = 0.13; g.beginPath(); g.arc(0, 0, 0.92, 0, 6.29); g.stroke();
      g.beginPath(); g.moveTo(-0.26, -0.44); g.lineTo(0.5, 0); g.lineTo(-0.26, 0.44); g.closePath(); g.fill();
    });
    // Globe: points on a sphere (rotated every frame).
    const ga = Math.PI * (3 - Math.sqrt(5));
    shapes.globe = [];
    for (let k = 0; k < N; k++) { const y = 1 - (k / (N - 1)) * 2, r = Math.sqrt(1 - y * y), t = ga * k; shapes.globe.push([Math.cos(t) * r, y, Math.sin(t) * r]); }
  }

  // Where each shape sits on screen (follows its section while scrolling).
  function anchor(name) {
    const mobile = W < 860;
    if (name === "nib") { const r = $(".hero-art").getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, s: Math.min(r.width, r.height) * 0.46 }; }
    if (name === "globe") { const r = $("#services .sec-head").getBoundingClientRect(); return mobile ? { x: W * 0.84, y: r.top + 12, s: 32 } : { x: r.left + r.width * 0.66, y: r.top + r.height * 0.4, s: Math.min(110, W * 0.08) }; }
    const r = $("#work .sec-head").getBoundingClientRect(); return mobile ? { x: W * 0.85, y: r.top + 22, s: 30 } : { x: r.left + r.width * 0.64, y: r.top + r.height * 0.45, s: Math.min(80, W * 0.06) };
  }
  function activeShape() {
    const mid = H * 0.55, top = (s) => document.querySelector(s).getBoundingClientRect().top;
    if (top("#about") < mid) return "off";
    if (top("#work") < mid) return "play";
    if (top("#services") < mid) return "globe";
    return "nib";
  }

  function build() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = W < 860 ? 700 : 1300;
    if (n !== N) {
      N = n; makeShapes();
      const a = anchor("nib");
      parts = shapes.nib.map((p, k) => ({ x: a.x + (Math.random() - 0.5) * W, y: a.y + (Math.random() - 0.5) * H, vx: 0, vy: 0,
        c: COLORS[k % 7 < 4 ? 0 : k % 7 < 6 ? 1 : 2], sz: 1.6 + Math.random() * 1.7, al: 0, ph: Math.random() * 6.28 }));
    }
    if (still) { stillDraw(); return; }
    if (!raf) raf = requestAnimationFrame(tick);
  }
  function diamond(x, y, s) { ctx.moveTo(x, y - s); ctx.lineTo(x + s, y); ctx.lineTo(x, y + s); ctx.lineTo(x - s, y); }
  function render() {
    ctx.clearRect(0, 0, W, H);
    for (const p of parts) {
      if (p.al < 0.02) continue;
      ctx.fillStyle = `rgba(${p.c[0]},${p.c[1]},${p.c[2]},${(p.c[2] > 200 ? 0.7 : 0.95) * p.al})`;
      ctx.beginPath(); diamond(p.x, p.y, p.sz); ctx.fill();
    }
  }
  function stillDraw() {
    const a = anchor("nib"); shapes.nib.forEach((t, k) => { const p = parts[k]; p.x = a.x + t[0] * a.s; p.y = a.y + t[1] * a.s; p.al = 1; });
    render();
  }
  function tick(t) {
    raf = 0;
    const name = activeShape();
    if (name !== cur) { cur = name; morphAt = t; }
    const off = name === "off", a = off ? null : anchor(name);
    const rot = t / 4000, cr = Math.cos(rot), sr = Math.sin(rot), tilt = 0.35, ct = Math.cos(tilt), st = Math.sin(tilt);
    const settle = Math.min(1, (t - morphAt) / 900), pull = 0.03 + 0.06 * settle;
    const R = 90, R2 = R * R;
    for (let k = 0; k < N; k++) {
      const p = parts[k];
      let tx, ty, depth = 1;
      if (off) { tx = p.x + p.vx; ty = p.y + p.vy; p.al += (0 - p.al) * 0.06; }
      else {
        if (name === "globe") {
          const g = shapes.globe[k]; const x1 = g[0] * cr + g[2] * sr, z1 = -g[0] * sr + g[2] * cr; const y1 = g[1] * ct - z1 * st, z2 = g[1] * st + z1 * ct;
          tx = a.x + x1 * a.s; ty = a.y + y1 * a.s; depth = 0.45 + 0.55 * (z2 + 1) / 2;
        } else {
          const s = shapes[name][k]; tx = a.x + s[0] * a.s + Math.sin(t / 1500 + p.ph) * 1.2; ty = a.y + s[1] * a.s + Math.cos(t / 1800 + p.ph) * 1.2;
        }
        p.vx += (tx - p.x) * pull; p.vy += (ty - p.y) * pull;
        p.al += (depth - p.al) * 0.08;
      }
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
      if (d2 < R2) { const d = Math.sqrt(d2) || 1, f = (1 - d / R) * 4; p.vx += (dx / d) * f; p.vy += (dy / d) * f; }
      p.vx *= 0.82; p.vy *= 0.82; p.x += p.vx; p.y += p.vy;
    }
    render();
    if (!document.hidden) raf = requestAnimationFrame(tick);
  }
  if (!still) {
    window.addEventListener("pointermove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
    document.addEventListener("pointerleave", () => { mouse.x = mouse.y = -9999; });
    document.addEventListener("visibilitychange", () => { if (!document.hidden && !raf) raf = requestAnimationFrame(tick); });
  } else {
    window.addEventListener("scroll", () => requestAnimationFrame(() => { stillDraw(); }), { passive: true });
  }
  let timer = 0;
  window.addEventListener("resize", () => { clearTimeout(timer); timer = setTimeout(build, 150); });
  setTimeout(build, 150);
})();
