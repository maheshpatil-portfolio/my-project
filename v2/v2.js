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

  /* ---------- MP particles ---------- */
  const canvas = $("#mp"), ctx = canvas.getContext("2d"), hero = $(".hero");
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ACCENT = [232, 149, 47], GOLD = [246, 194, 124], LIGHT = [236, 236, 232];
  let W = 0, H = 0, parts = [], raf = 0, visible = true, started = 0;
  const mouse = { x: -9999, y: -9999 };

  function build() {
    const r = canvas.getBoundingClientRect();
    if (!r.width) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const off = document.createElement("canvas");
    off.width = Math.round(W); off.height = Math.round(H);
    const o = off.getContext("2d");
    let size = H * 0.72;
    o.font = `800 ${size}px Poppins, system-ui, sans-serif`;
    const tw = o.measureText("MP").width;
    if (tw > W * 0.9) { size *= (W * 0.9) / tw; o.font = `800 ${size}px Poppins, system-ui, sans-serif`; }
    o.textAlign = "center"; o.textBaseline = "middle"; o.fillStyle = "#fff";
    o.fillText("MP", off.width / 2, off.height * 0.53);
    const data = o.getImageData(0, 0, off.width, off.height).data;
    const step = Math.max(5, Math.round(size / 30));
    const old = parts; parts = [];
    for (let y = 0; y < off.height; y += step) for (let x = 0; x < off.width; x += step) {
      if (data[(y * off.width + x) * 4 + 3] > 140) {
        const prev = old[parts.length], k = Math.random();
        const c = k < 0.55 ? ACCENT : k < 0.8 ? GOLD : LIGHT;
        parts.push({ hx: x + (Math.random() - 0.5) * step * 0.5, hy: y + (Math.random() - 0.5) * step * 0.5,
          x: prev ? prev.x : W / 2 + (Math.random() - 0.5) * W * 1.4, y: prev ? prev.y : H / 2 + (Math.random() - 0.5) * H * 1.4,
          vx: 0, vy: 0, s: step * (0.3 + Math.random() * 0.18), c, a: c === LIGHT ? 0.7 : 0.95, ph: Math.random() * 6.28 });
      }
    }
    if (still) { parts.forEach((p) => { p.x = p.hx; p.y = p.hy; }); draw(); return; }
    started = performance.now();
    if (!raf) raf = requestAnimationFrame(tick);
  }
  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (const p of parts) {
      ctx.fillStyle = `rgba(${p.c[0]},${p.c[1]},${p.c[2]},${p.a})`;
      ctx.beginPath(); ctx.moveTo(p.x, p.y - p.s); ctx.lineTo(p.x + p.s, p.y); ctx.lineTo(p.x, p.y + p.s); ctx.lineTo(p.x - p.s, p.y); ctx.fill();
    }
  }
  function tick(t) {
    raf = 0;
    if (!visible) return;
    const R = Math.max(80, W * 0.16), R2 = R * R, pull = 0.012 + 0.05 * Math.min(1, (t - started) / 1800);
    for (const p of parts) {
      const tx = p.hx + Math.sin(t / 1400 + p.ph) * 1.4, ty = p.hy + Math.cos(t / 1700 + p.ph) * 1.4;
      p.vx += (tx - p.x) * pull; p.vy += (ty - p.y) * pull;
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
      if (d2 < R2) { const d = Math.sqrt(d2) || 1, f = (1 - d / R) * 4.5; p.vx += (dx / d) * f; p.vy += (dy / d) * f; }
      p.vx *= 0.84; p.vy *= 0.84; p.x += p.vx; p.y += p.vy;
    }
    draw();
    raf = requestAnimationFrame(tick);
  }
  if (!still) {
    hero.addEventListener("pointermove", (e) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    hero.addEventListener("pointerleave", () => { mouse.x = mouse.y = -9999; });
    new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (visible && !raf) raf = requestAnimationFrame(tick); }).observe(hero);
  }
  let timer = 0;
  window.addEventListener("resize", () => { clearTimeout(timer); timer = setTimeout(build, 150); });
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(build, 200));
})();
