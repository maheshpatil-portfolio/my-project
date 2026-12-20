(function () {
  const $ = (sel, root = document) => root.querySelector(sel);
  const CATEGORY_LABELS = { graphic: "Graphic Design", video: "Video Editing", motion: "Motion Graphics" };

  const escapeHtml = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));

  /* ---------- Fill simple text fields ---------- */
  document.querySelectorAll("[data-site]").forEach((el) => {
    const value = SITE[el.dataset.site];
    if (value) el.textContent = value;
  });
  document.title = `${SITE.name} — ${SITE.role}`;
  if (SITE.heroScript) $("#hero-script").textContent = SITE.heroScript;
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Media helpers ---------- */
  function videoEmbedUrl(url) {
    const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/);
    if (yt) return `https://www.youtube.com/embed/${yt[1]}?rel=0`;
    const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}`;
    if (/^https:\/\/www-ccv\.adobe\.io\/v1\/player\//.test(url)) return url; // Behance video embeds
    return null;
  }
  const isVideoFile = (url) => /\.(mp4|webm|mov)(\?|$)/i.test(url);
  const cats = (p) => [].concat(p.category || []);
  const hasVideo = (p) => !!(p.videos && p.videos.length) || cats(p).some((c) => c !== "graphic");

  function videoHtml(url) {
    const embed = videoEmbedUrl(url);
    if (embed) return `<div class="video-wrap"><iframe src="${escapeHtml(embed)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="lazy" title="Video player"></iframe></div>`;
    if (isVideoFile(url)) return `<div class="video-wrap"><video src="${escapeHtml(url)}" controls playsinline preload="metadata"></video></div>`;
    return "";
  }

  function mediaHtml({ videos = [], images = [], colors, title }) {
    const parts = [
      ...videos.map(videoHtml),
      ...images.map((src) => `<img src="${escapeHtml(src)}" alt="${escapeHtml(title || "")}" loading="lazy">`),
    ].filter(Boolean);
    if (parts.length) return `<div class="lb-stack">${parts.join("")}</div>`;
    const [a, b] = colors || ["#7b5cff", "#ff4fd8"];
    return `<div class="placeholder" style="background:linear-gradient(135deg,${a},${b})">Add images or a video link in js/data.js</div>`;
  }

  const tagsHtml = (p) => `<span class="tags">${cats(p).map((c) => CATEGORY_LABELS[c] || escapeHtml(c)).join(", ")}</span>`;

  /* ---------- Projects ---------- */
  const grid = $("#project-grid");

  // Hide filter buttons that would show nothing.
  document.querySelectorAll(".filter").forEach((btn) => {
    const f = btn.dataset.filter;
    if (f !== "all" && !PROJECTS.some((p) => cats(p).includes(f))) btn.hidden = true;
  });

  function renderProjects(filter = "all") {
    const list = PROJECTS.filter((p) => filter === "all" || cats(p).includes(filter));
    grid.innerHTML = list.map((p, i) => {
      const index = PROJECTS.indexOf(p);
      const [a, b] = p.colors || ["#7b5cff", "#ff4fd8"];
      const initials = p.title.split(/\s+/).filter((w) => /^[A-Za-z0-9]/.test(w)).slice(0, 2).map((w) => w[0]).join("");
      const thumb = p.thumb
        ? `<img src="${escapeHtml(p.thumb)}" alt="${escapeHtml(p.title)}" loading="lazy"${p.thumbPosition ? ` style="object-position:${escapeHtml(p.thumbPosition)}"` : ""}>`
        : `<div class="placeholder" style="background:linear-gradient(135deg,${a},${b})">${escapeHtml(initials)}</div>`;
      const play = hasVideo(p) ? `<span class="play" aria-hidden="true">▶</span>` : "";
      const count = p.gallery && p.gallery.length > 1 ? `<span class="count">${p.gallery.length} images</span>` : "";
      const sub = [p.client, p.year].filter(Boolean).join(" · ");
      return `
        <button class="card" data-index="${index}" style="animation-delay:${i * 60}ms">
          <div class="card-thumb">${thumb}${play}${count}</div>
          <div class="card-body">
            ${tagsHtml(p)}
            <h3>${escapeHtml(p.title)}</h3>
            ${sub ? `<p>${escapeHtml(sub)}</p>` : ""}
          </div>
        </button>`;
    }).join("");
  }

  document.querySelectorAll(".filter").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(btn.dataset.filter);
    });
  });

  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (card) openProject(PROJECTS[card.dataset.index]);
  });

  /* ---------- Lightbox ---------- */
  const lb = $("#lightbox");
  let lastFocus = null;

  function openLightbox({ html, tags, title, desc, meta, link }) {
    lastFocus = document.activeElement;
    $("#lb-media").innerHTML = html;
    const cat = $("#lb-cat");
    cat.innerHTML = tags || "";
    cat.hidden = !tags;
    $("#lb-title").textContent = title || "";
    $("#lb-desc").textContent = desc || "";
    $("#lb-meta").textContent = meta || "";
    const a = $("#lb-link");
    a.hidden = !link;
    if (link) a.href = link;
    lb.hidden = false;
    lb.querySelector(".lb-inner").scrollTop = 0;
    document.body.style.overflow = "hidden";
    $(".lb-close").focus();
  }

  function openProject(p) {
    const meta = [p.client, p.year, p.tools && p.tools.length && `Tools: ${p.tools.join(", ")}`]
      .filter(Boolean).join("  ·  ");
    const images = p.gallery && p.gallery.length ? p.gallery : (p.media && !videoEmbedUrl(p.media) && !isVideoFile(p.media) ? [p.media] : (p.thumb ? [p.thumb] : []));
    const videos = p.videos || (p.media && (videoEmbedUrl(p.media) || isVideoFile(p.media)) ? [p.media] : []);
    openLightbox({
      html: mediaHtml({ videos, images: videos.length ? [] : images, colors: p.colors, title: p.title }),
      tags: tagsHtml(p), title: p.title, desc: p.description, meta, link: p.link,
    });
  }

  function closeLightbox() {
    lb.hidden = true;
    $("#lb-media").innerHTML = ""; // stops video playback
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }

  $(".lb-close").addEventListener("click", closeLightbox);
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !lb.hidden) closeLightbox(); });

  /* ---------- Case studies ---------- */
  const preview = new URLSearchParams(location.search).has("preview");
  const studies = (typeof CASE_STUDIES === "undefined" ? [] : CASE_STUDIES).filter((c) => preview || !c.draft);
  if (studies.length) {
    $("#case-studies").hidden = false;
    $("#nav-cs").hidden = false;
    $("#work-title").textContent = "More work";
    $("#cs-grid").innerHTML = studies.map((c, i) => {
      const status = [c.concept && "Concept project", c.inProgress && "In progress", c.draft && "Draft"].filter(Boolean).join(" · ");
      const kinds = [].concat(c.categories || []).map((k) => CATEGORY_LABELS[k] || k).join(", ");
      const script = c.scriptLabel || "";
      return `
      <a class="cs-card" href="project.html?p=${encodeURIComponent(c.slug)}${preview ? "&preview" : ""}">
        <div class="cs-card-img">${c.thumb ? `<img src="${escapeHtml(c.thumb)}" alt="${escapeHtml(c.title)}" loading="lazy">`
          : `<div class="cs-placeholder"><span>${escapeHtml(c.title)}</span></div>`}
          ${c.preview ? `<video class="cs-preview" src="${escapeHtml(c.preview)}" muted loop playsinline preload="none" aria-hidden="true"></video>` : ""}
        </div>
        <div class="cs-card-body">
          <span class="cs-num" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
          <div class="cs-titles">
            <h3>${escapeHtml(c.title)}</h3>
            ${script ? `<span class="script cs-script">${escapeHtml(script)}</span>` : ""}
          </div>
          <p class="cs-summary-line">${escapeHtml(c.summary)}</p>
          <p class="cs-status">${escapeHtml([kinds, c.year].filter(Boolean).join(" · "))}${status ? ` · ${escapeHtml(status)}` : ""}</p>
          <span class="cs-more">View project →</span>
        </div>
      </a>`;
    }).join("");
    // Hover previews: play a short muted loop on hover (mouse devices only).
    if (window.matchMedia("(hover: hover)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll(".cs-card").forEach((card) => {
        const v = card.querySelector(".cs-preview");
        if (!v) return;
        card.addEventListener("mouseenter", () => { card.classList.add("playing"); v.play().catch(() => {}); });
        card.addEventListener("mouseleave", () => { card.classList.remove("playing"); v.pause(); v.currentTime = 0; });
      });
    }
  }

  /* ---------- Showreel ---------- */
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (SITE.showreel) {
    const openReel = () => openLightbox({ html: mediaHtml({ videos: [SITE.showreel] }), title: "Showreel", desc: SITE.role });
    const reelBtn = $("#showreel-btn");
    reelBtn.hidden = false;
    reelBtn.addEventListener("click", openReel);
    $("#showreel").hidden = false;
    $("#reel-play").addEventListener("click", openReel);
    if (SITE.showreelPoster) { const im = $("#reel-poster"); im.src = SITE.showreelPoster; im.hidden = false; }
    if (SITE.showreelLoop && !reduceMotion) {
      const v = $("#reel-loop");
      v.src = SITE.showreelLoop;
      if (SITE.showreelPoster) v.poster = SITE.showreelPoster;
      v.hidden = false;
      new IntersectionObserver(([en]) => { en.isIntersecting ? v.play().catch(() => {}) : v.pause(); }, { threshold: 0.25 }).observe(v);
    }
    const bd = SITE.showreelBreakdown || [];
    if (bd.length) {
      const ol = $("#reel-breakdown");
      ol.innerHTML = bd.map((x) => `<li><span class="reel-time">${escapeHtml(x.time)}</span><strong>${escapeHtml(x.project)}</strong><span>${escapeHtml(x.role || "")}</span></li>`).join("");
      ol.hidden = false;
    }
  }

  /* ---------- Brands ---------- */
  if ((SITE.brands || []).length) {
    const logos = SITE.brandLogos || {};
    const allLogos = SITE.brands.every((x) => logos[x]);
    $("#brands-list").classList.toggle("logos", allLogos);
    const brandLi = (x, dup) => logos[x]
      ? `<li${dup ? ' class="dup" aria-hidden="true"' : ""}><img src="${escapeHtml(logos[x].src)}" alt="${dup ? "" : escapeHtml(x)}" title="${escapeHtml(x)}" style="--h:${Number(logos[x].h) || 26}px" loading="lazy"></li>`
      : `<li>${escapeHtml(x)}</li>`;
    // Logos scroll in a slow loop: the list is drawn twice and moved by half its width (CSS).
    $("#brands-list").innerHTML = SITE.brands.map((x) => brandLi(x)).join("") + (allLogos ? SITE.brands.map((x) => brandLi(x, true)).join("") : "");
    if (allLogos && !$("#brands-list").parentElement.classList.contains("marquee")) {
      const view = document.createElement("div"); view.className = "marquee";
      $("#brands-list").before(view); view.appendChild($("#brands-list"));
    }
    $("#brands").hidden = false;
  }

  /* ---------- Résumé & PDF portfolio ---------- */
  [["#resume-btn", SITE.resume], ["#resume-btn-2", SITE.resume], ["#pdf-btn", SITE.portfolioPdf], ["#pdf-btn-2", SITE.portfolioPdf]]
    .forEach(([sel, href]) => { if (href) { const el = $(sel); el.href = href; el.hidden = false; } });

  if (SITE.whatsapp) {
    const wa = $("#wa-btn");
    wa.href = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Hi Mahesh, I saw your portfolio.")}`;
    wa.hidden = false;
  }

  /* ---------- Contact form (Web3Forms) ---------- */
  if (SITE.formKey) {
    const form = $("#cform"), status = $("#cform-status"), btn = form.querySelector("button");
    form.hidden = false;
    const say = (text, kind) => { status.textContent = text; status.dataset.kind = kind || ""; };
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(form));
      if (d.botcheck) return;
      if (!d.name.trim() || !d.message.trim() || !/^\S+@\S+\.\S+$/.test(d.email.trim())) { say("Please fill in your name, a valid email and a message.", "err"); return; }
      btn.disabled = true; say("Sending…");
      try {
        const r = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ access_key: SITE.formKey, subject: `Portfolio message from ${d.name.trim()}`, from_name: "maheshpatil.com", name: d.name.trim(), email: d.email.trim(), message: d.message.trim() }),
        });
        const j = await r.json().catch(() => ({}));
        if (!r.ok || !j.success) throw new Error("send failed");
        form.reset(); say("Thank you. Your message is sent. I'll reply soon.", "ok");
      } catch (err) {
        say(`Could not send. Please email ${SITE.email} instead.`, "err");
      } finally { btn.disabled = false; }
    });
  }

  /* ---------- Services, about, tools, contact ---------- */
  $("#services-list").innerHTML = SITE.services.map((s, i) => `
    <article class="service">
      <span class="service-num">${String(i + 1).padStart(2, "0")}</span>
      <h3>${escapeHtml(s.title)}</h3>
      <p>${escapeHtml(s.text)}</p>
    </article>`).join("");

  /* ---------- Experience & recognition ---------- */
  // Experience: logo tile, date pill, duration, location; numbered cards on a timeline.
  const MON = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
  const ym = (t) => { const m = /([a-z]{3})\w*\s+(\d{4})/i.exec(t || ""); return m ? Number(m[2]) * 12 + MON[m[1].toLowerCase()] : null; };
  const span = (dates) => {
    const [from, to] = String(dates).split(/–|-/).map((x) => x.trim());
    const now = new Date(), a = ym(from), b = /present/i.test(to || "") ? now.getFullYear() * 12 + now.getMonth() : ym(to);
    if (a == null || b == null) return "";
    const n = b - a + 1, y = Math.floor(n / 12), mo = n % 12;
    return [y ? `${y} yr${y > 1 ? "s" : ""}` : "", mo ? `${mo} mo${mo > 1 ? "s" : ""}` : ""].filter(Boolean).join(" ");
  };
  const logoFor = (company) => {
    const L = SITE.brandLogos || {};
    const key = Object.keys(L).find((k) => company.toLowerCase().includes(k.split(" ")[0].toLowerCase()));
    return key ? L[key] : null;
  };
  const JIC = {
    cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  };
  const jsvg = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${JIC[k]}</svg>`;
  $("#timeline").innerHTML = (SITE.experience || []).map((x, i) => {
    const lg = logoFor(x.company || ""), cur = /present/i.test(x.dates || ""), d = span(x.dates);
    return `
    <li class="job${cur ? " is-current" : ""}">
      <span class="job-num" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
      <div class="job-side">
        ${lg ? `<div class="job-logo"><img src="${escapeHtml(lg.src)}" alt="${escapeHtml(x.company)}" style="--h:${Math.round((Number(lg.h) || 26) * 1.05)}px" loading="lazy"></div>` : ""}
        <p class="job-pill">${jsvg("cal")}${escapeHtml(x.dates)}</p>
        <p class="job-sub">${d ? `<span>${jsvg("clock")}${escapeHtml(d)}</span>` : ""}${x.location ? `<span>${jsvg("pin")}${escapeHtml(x.location)}</span>` : ""}</p>
      </div>
      <div class="job-main">
        ${cur ? `<span class="job-now">Current role</span>` : ""}
        <h3>${escapeHtml(x.role)}</h3>
        <p class="job-company">${escapeHtml(x.company)}</p>
        <ul>${(x.points || []).map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}</ul>
      </div>
    </li>`;
  }).join("");
  const list = (id, items, fmt) => { const el = $(id); if (el) el.innerHTML = (items || []).map(fmt).join(""); };
  // Info cards: Lucide icons (ISC licence)
  const IC = {
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.5 12.9 17 22l-5-3-5 3 1.5-9.1"/>',
    cap: '<path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    badge: '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/>',
    lang: '<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>',
    star: '<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
  };
  const svg = (k, c = "") => `<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
  const head = (id, k) => { const h = $(id)?.closest(".info-card")?.querySelector("h3"); if (h && !h.querySelector("svg")) h.insertAdjacentHTML("afterbegin", `<span class="ic-tile">${svg(k)}</span>`); };
  head("#achievements", "award"); head("#education", "cap"); head("#certifications", "badge"); head("#languages", "lang");
  // "2 Bronze Awards at Genpact" -> bold award, muted place
  list("#achievements", SITE.achievements, (t) => {
    const m = t.match(/^(.*?)\s+at\s+(.*)$/);
    return `<li class="ic-li">${svg("star", "li-ic")}<span>${m ? `<strong>${escapeHtml(m[1])}</strong><em>${escapeHtml(m[2])}</em>` : escapeHtml(t)}</span></li>`;
  });
  list("#education", SITE.education, (e) => `<li class="edu-li"><strong>${escapeHtml(e.title)}</strong><span>${escapeHtml(e.place)}</span></li>`);
  list("#certifications", SITE.certifications, (t) => `<li class="cert-li">${svg("badge", "cert-ic")}<strong>${escapeHtml(t)}</strong></li>`);
  const LEVEL = { native: 5, proficient: 4, fluent: 4, intermediate: 3, basic: 2 };
  list("#languages", SITE.languages, (t) => {
    const m = t.match(/^(.*?)\s*\((.*)\)$/); const name = m ? m[1] : t, lvl = m ? m[2] : "";
    const n = LEVEL[lvl.toLowerCase()] || 0;
    return `<li class="lang-li"><span class="lang-top"><strong>${escapeHtml(name)}</strong><em>${escapeHtml(lvl)}</em></span>${n ? `<span class="lang-bar" aria-hidden="true">${"<i></i>".repeat(n)}${"<i class=off></i>".repeat(5 - n)}</span>` : ""}</li>`;
  });

  // About: lead paragraph with highlights, the rest as labelled cards.
  const AIC = ['<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/><circle cx="12" cy="12" r="3"/>',
    '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>'];
  const hl = (t) => (SITE.aboutHighlights || []).reduce((acc, w) => acc.split(escapeHtml(w)).join(`<mark>${escapeHtml(w)}</mark>`), escapeHtml(t));
  const [lead, ...rest] = SITE.about || [];
  $("#about-text").innerHTML = (lead ? `<p class="about-lead">${hl(lead)}</p>` : "") +
    (rest.length ? `<div class="about-cards">${rest.map((t, i) => `<div class="about-card"><h3><span class="ic-tile"><svg viewBox="0 0 24 24" aria-hidden="true">${AIC[i % AIC.length]}</svg></span>${escapeHtml((SITE.aboutLabels || [])[i] || "")}</h3><p>${escapeHtml(t)}</p></div>`).join("")}</div>` : "");
  $("#stats").hidden = !(SITE.stats && SITE.stats.length);
  $("#stats").innerHTML = (SITE.stats || []).map((s) => `<div class="stat"><strong>${escapeHtml(s.value)}</strong><span>${escapeHtml(s.label)}</span></div>`).join("");
  const ABBR = { "Google Flow": "Fl", "Google Vids": "Vi", "Higgsfield": "Hf" };
  const toolLi = (t) => `<li>${(SITE.toolIcons || {})[t] ? `<span class="tool-ab tool-logo" aria-hidden="true"><img src="${escapeHtml(SITE.toolIcons[t])}" alt="" loading="lazy"></span>` : `<span class="tool-ab" aria-hidden="true">${escapeHtml(ABBR[t] || t.slice(0, 2))}</span>`}${escapeHtml(t)}</li>`;
  const groups = SITE.toolGroups || (SITE.tools ? [{ label: "", items: SITE.tools }] : []);
  const toolsEl = $("#tools");
  toolsEl.outerHTML = groups.map((g) => `${g.label ? `<p class="tool-group">${escapeHtml(g.label)}</p>` : ""}<ul class="tools">${g.items.map(toolLi).join("")}</ul>`).join("");

  const email = $("#email-link");
  email.textContent = SITE.email;
  email.href = `mailto:${SITE.email}`;
  $("#socials").innerHTML = SITE.socials.map((s) =>
    `<li><a class="link" href="${escapeHtml(s.url)}" target="_blank" rel="noopener">${escapeHtml(s.label)}</a></li>`).join("");

  /* ---------- Nav ---------- */
  const nav = $(".nav");
  const toggle = $(".nav-toggle");
  const links = $(".nav-links");
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  links.addEventListener("click", (e) => { if (e.target.closest("a")) links.classList.remove("open"); });
  window.addEventListener("scroll", () => nav.classList.toggle("scrolled", window.scrollY > 20), { passive: true });

  /* ---------- More work, by category ---------- */
  // Instagram-style frame for the Social Media section (look + light interaction; no fake like counts)
  const IG_BRANDS = { "Kiro One": ["kiroone", "#FF8A00", "#0B0F14", "K"], "Kesar Lane": ["kesarlane", "#E8A33D", "#2A1430", "K"], "Suryana": ["suryana", "#F28C28", "#0F1F3D", "S"] };
  // Icons: Lucide (ISC licence) – heart, message-circle, send, bookmark, ellipsis
  const SVG = {
    heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
    comment: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>',
    share: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
    save: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>',
    more: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/></svg>',
  };
  const IG = (it) => { const [h, c1, c2, ini] = IG_BRANDS[it.brand] || [String(it.brand || "brand").toLowerCase().replace(/\s+/g, ""), "#e8952f", "#222", (it.brand || "B")[0]];
    return `<div class="ig-head"><span class="ig-ava" style="--c1:${c1};--c2:${c2}"><span>${escapeHtml(ini)}</span></span><span class="ig-user"><strong>${escapeHtml(h)}</strong><small>Concept brand</small></span><span class="ig-more" aria-hidden="true">${SVG.more}</span></div>`; };
  const IG_FOOT = (it) => `<div class="ig-foot"><button class="ig-btn ig-like" aria-label="Like" aria-pressed="false">${SVG.heart}</button><button class="ig-btn ig-comment" aria-label="Open large view">${SVG.comment}</button><button class="ig-btn ig-share" aria-label="Copy link">${SVG.share}</button><button class="ig-btn ig-save" aria-label="Save" aria-pressed="false">${SVG.save}</button></div>
    <p class="ig-cap"><strong>${escapeHtml((IG_BRANDS[it.brand] || [it.brand || ""])[0])}</strong> ${escapeHtml(it.title || "")}</p>`;
  const showPh = preview || SITE.showPlaceholders;
  const catList = (typeof CATEGORIES === "undefined" ? [] : CATEGORIES)
    .filter((c) => (c.items || []).length || (showPh && (c.placeholders || []).length));
  if (catList.length) {
    $("#more-work").hidden = false;
    $("#nav-more").hidden = false;
    $("#categories").innerHTML = catList.map((c, ci) => {
      const ig = c.frame === "instagram";
      const tile = (inner, it) => ig ? `<div class="ig-card">${IG(it || {})}<div class="ig-media">${inner}<span class="ig-burst" aria-hidden="true">${SVG.heart}</span></div>${IG_FOOT(it || {})}</div>` : inner;
      const items = (c.items || []).map((it) => {
        const aiTag = it.ai ? `<span class="ai-tag tr">${escapeHtml(it.tag || "Made with AI")}</span>` : "";
        const media = it.video && isVideoFile(it.video)
          ? `<div class="cat-img" style="aspect-ratio:${escapeHtml(c.ratio || "16 / 9")}"><video src="${escapeHtml(it.video)}"${it.poster ? ` poster="${escapeHtml(it.poster)}"` : ""} muted loop playsinline preload="metadata" ${matchMedia("(prefers-reduced-motion: reduce)").matches ? "controls" : "autoplay"} aria-label="${escapeHtml([it.brand, it.title].filter(Boolean).join(" — "))}"></video>${aiTag}</div>`
          : it.video ? videoHtml(it.video)
          : `<div class="cat-img" style="aspect-ratio:${escapeHtml(c.ratio || "4 / 3")}"><img src="${escapeHtml(it.src)}"${it.fit === "contain" ? ` class="fit-contain"${it.bg ? ` style="background:${escapeHtml(it.bg)}"` : ""}` : ""} alt="${escapeHtml([it.brand, it.title].filter(Boolean).join(" — "))}" loading="lazy">${it.ai ? `<span class="ai-tag tr">${escapeHtml(it.tag || "Made with AI")}</span>` : ""}</div>`;
        return `<figure class="cat-item${it.wide ? " cat-wide" : ""}">${tile(media, it)}<figcaption><strong>${escapeHtml(it.brand || "")}</strong>${it.brand && it.title ? " · " : ""}${escapeHtml(it.title || "")}</figcaption></figure>`;
      }).join("");
      const holders = showPh ? (c.placeholders || []).map((t) =>
        `<figure class="cat-item">${tile(`<div class="cat-ph" style="aspect-ratio:${escapeHtml(c.ratio || "4 / 3")}"><span>+ Add</span><p>${escapeHtml(t)}</p></div>`)}<figcaption>Placeholder</figcaption></figure>`).join("") : "";
      return `
        <div class="cat" id="cat-${escapeHtml(c.id)}">
          <div class="cat-head">
            <span class="cat-num" aria-hidden="true">${String(ci + 1).padStart(2, "0")}</span>
            <div class="title-block cat-title"><h3>${escapeHtml(c.title)}</h3><span class="script">${escapeHtml(c.script || "")}</span></div>
            <p class="cat-note">${escapeHtml(c.note || "")}</p>
          </div>
          <div class="cat-grid ${ig ? "is-ig" : ""} r-${escapeHtml(c.id)}">${items}${holders}</div>
        </div>`;
    }).join("");
  }

  if (!PROJECTS.length) {
    $("#work").hidden = true;
    document.querySelectorAll('a[href="#work"]').forEach((a) => {
      if (a.closest(".nav-links")) a.hidden = true;
      else if ($("#case-studies").hidden) a.hidden = true; // no work published yet
      else a.href = "#case-studies";
    });
  }
  renderProjects();
})();
