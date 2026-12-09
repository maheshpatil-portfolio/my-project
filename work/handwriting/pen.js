/* Handwriting draw for the saffron script words.
   Each .script word gets an SVG copy on top: the letter outlines are traced
   one after another like a pen, then the fill flows in. The real text stays
   in the page (transparent) for layout, copy/paste and screen readers.
   Only runs when motion is allowed (html.anim, set by anim.js). */
(function () {
  const root = document.documentElement;
  if (!root.classList.contains("anim") || !window.IntersectionObserver) return;
  const NS = "http://www.w3.org/2000/svg";
  let baseline = 0.8; // baseline position inside a line-height:1 box, in em

  function measureBaseline(el) {
    const cs = getComputedStyle(el);
    const c = document.createElement("canvas").getContext("2d");
    c.font = `${cs.fontWeight} 100px ${cs.fontFamily}`;
    const m = c.measureText("Hg");
    const a = m.fontBoundingBoxAscent, d = m.fontBoundingBoxDescent;
    if (a && d) baseline = ((100 - (a + d)) / 2 + a) / 100;
  }

  function build(el) {
    const text = el.textContent;
    if (!text.trim() || el.querySelector(".pen")) return false;
    const center = getComputedStyle(el).textAlign === "center";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "pen");
    svg.setAttribute("aria-hidden", "true");
    const t = document.createElementNS(NS, "text");
    t.setAttribute("x", center ? "50%" : "0");
    t.setAttribute("y", `${baseline}em`);
    if (center) t.setAttribute("text-anchor", "middle");
    const chars = [...text];
    const step = Math.min(90, 900 / chars.length); // whole word ~0.9 s max
    chars.forEach((ch, i) => {
      const s = document.createElementNS(NS, "tspan");
      s.textContent = ch;
      s.style.setProperty("--pd", `${Math.round(i * step)}ms`);
      t.appendChild(s);
    });
    t.style.setProperty("--pf", `${Math.round(chars.length * step + 250)}ms`);
    svg.appendChild(t);
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    el.appendChild(svg);
    el.classList.add("pen-ready");
    return true;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("pen-go");
      io.unobserve(en.target);
    });
  }, { rootMargin: "0px 0px -10% 0px", threshold: 0.4 });

  function prep() {
    document.querySelectorAll(".script").forEach((el) => {
      if (build(el)) io.observe(el);
    });
  }

  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
    const first = document.querySelector(".script");
    if (first) measureBaseline(first);
    prep();
    // Cards and More Work titles are rendered (and re-rendered) by JS.
    new MutationObserver(prep).observe(document.body, { childList: true, subtree: true });
  });
})();
