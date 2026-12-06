/* Site animations (trials). Subtle, GPU-only (transform/opacity), off for reduced motion. */
(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const root = document.documentElement;
  root.classList.add("anim");

  /* 1. Scroll progress bar */
  const bar = document.createElement("div");
  bar.className = "scroll-bar";
  document.body.appendChild(bar);
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* 2. Hero: name letters rise, script word writes in */
  const nameEl = document.querySelector(".hero-name [data-site='name']");
  if (nameEl && nameEl.textContent.trim()) {
    const text = nameEl.textContent;
    nameEl.closest("h1").setAttribute("aria-label", nameEl.closest("h1").textContent);
    nameEl.innerHTML = [...text].map((ch, i) =>
      `<span class="ch" aria-hidden="true" style="--i:${i}">${ch === " " ? "&nbsp;" : ch}</span>`).join("");
    document.querySelector(".hero")?.classList.add("hero-in");
  }

  /* 3. Reveal on scroll, staggered within each group */
  const SEL = [
    ".title-block", ".section-note", ".hero-tagline", ".hero-facts", ".stats > *",
    ".cs-card", ".cat-item", ".services > *", ".info-card", ".timeline > *",
    ".brands", ".about-text", ".about-side", ".contact-links", ".reel-frame",
    ".cs-cover", ".cs-meta", ".cs-text", ".cs-media > *", ".cs-outcome", ".cs-note"
  ].join(",");
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("in");
      io.unobserve(en.target);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

  const prep = () => {
    document.querySelectorAll(SEL).forEach((el) => {
      if (el.classList.contains("rv")) return;
      el.classList.add("rv");
      const sibs = [...el.parentElement.children].filter((s) => s.matches(SEL));
      el.style.setProperty("--d", `${Math.min(sibs.indexOf(el), 6) * 70}ms`);
      io.observe(el);
    });
  };
  prep();
  // Content is rendered by JS (and re-rendered by filters): pick up new nodes.
  new MutationObserver(prep).observe(document.body, { childList: true, subtree: true });
})();
