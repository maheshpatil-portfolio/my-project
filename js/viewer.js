/* Click-to-enlarge image viewer for More Work grids and case-study images.
   Works on any <img> inside .cat-img or .fig-img. Arrows step through the same grid/section. */
(function () {
  const box = document.createElement("div");
  box.className = "viewer"; box.hidden = true;
  box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", "Image viewer");
  box.innerHTML = `<button class="viewer-close" aria-label="Close">✕</button>
    <button class="viewer-nav prev" aria-label="Previous image">‹</button>
    <figure class="viewer-fig"><img alt=""><figcaption></figcaption></figure>
    <button class="viewer-nav next" aria-label="Next image">›</button>`;
  document.body.appendChild(box);
  const img = box.querySelector("img"), cap = box.querySelector("figcaption");
  let list = [], idx = 0, lastFocus = null;

  const groupOf = (el) => el.closest(".cat-grid, .cs-section, .cs-cover, .cs-gallery") || document.body;
  const imgsIn = (g) => [...g.querySelectorAll(".cat-img img, .fig-img img")];
  const captionFor = (el) => {
    const fig = el.closest("figure");
    const fc = fig && fig.querySelector("figcaption");
    return (fc && fc.textContent.trim()) || el.alt || "";
  };
  function show(i) {
    idx = (i + list.length) % list.length;
    const el = list[idx];
    img.src = el.currentSrc || el.src; img.alt = el.alt || "";
    cap.textContent = captionFor(el);
    box.classList.toggle("single", list.length < 2);
  }
  function open(el) {
    list = imgsIn(groupOf(el)); if (!list.length) list = [el];
    lastFocus = document.activeElement;
    show(Math.max(0, list.indexOf(el)));
    box.hidden = false; document.body.classList.add("viewer-open");
    box.querySelector(".viewer-close").focus();
  }
  function close() { box.hidden = true; document.body.classList.remove("viewer-open"); img.src = ""; if (lastFocus) lastFocus.focus(); }

  document.addEventListener("click", (e) => {
    const el = e.target.closest(".cat-img img, .fig-img img");
    if (el && !box.contains(el)) { e.preventDefault(); open(el); }
  });
  // keyboard: make images focusable and openable with Enter
  const mark = () => imgsIn(document).forEach((el) => { if (!el.hasAttribute("tabindex")) { el.tabIndex = 0; el.setAttribute("role", "button"); el.setAttribute("aria-label", "Open larger: " + (el.alt || "image")); } });
  new MutationObserver(mark).observe(document.body, { childList: true, subtree: true }); mark();
  document.addEventListener("keydown", (e) => {
    if (box.hidden) { if (e.key === "Enter" && e.target.matches && e.target.matches(".cat-img img, .fig-img img")) open(e.target); return; }
    if (e.key === "Escape") close();
    else if (e.key === "ArrowRight") show(idx + 1);
    else if (e.key === "ArrowLeft") show(idx - 1);
  });
  box.addEventListener("click", (e) => {
    if (e.target.closest(".viewer-close")) close();
    else if (e.target.closest(".prev")) show(idx - 1);
    else if (e.target.closest(".next")) show(idx + 1);
    else if (!e.target.closest(".viewer-fig img")) close();
  });
  // swipe on phones
  let sx = null;
  box.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", (e) => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); sx = null; });
})();
