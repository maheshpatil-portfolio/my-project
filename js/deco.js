/* Decorative motion graphics for every section (matches the hero and resume):
   dot grid, saffron rings, keyframe diamonds, crosshairs; dark bands also get a motion path with a moving dot.
   Purely visual (aria-hidden); animation stops for reduced motion (CSS). */
(function () {
  // Home page: every band except the hero (it has its own). Case pages: the top of <main>.
  let sections = [...document.querySelectorAll("main > section.band:not(.hero)")];
  if (!sections.length) { const m = document.querySelector("main"); if (m) { m.classList.add("deco-main"); sections = [m]; } }
  sections.forEach((sec, i) => {
    const dark = sec.classList.contains("dark");
    const side = i % 2 ? "l" : "r";
    const dot = dark ? "#fff" : "#000";
    const id = "dg" + i;
    sec.classList.add("has-deco");
    sec.insertAdjacentHTML("afterbegin", `
      <svg class="sec-deco sec-deco-${side}" viewBox="0 0 520 520" aria-hidden="true" focusable="false">
        <defs>
          <pattern id="${id}p" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="${dot}" fill-opacity="${dark ? ".10" : ".09"}"/></pattern>
          <radialGradient id="${id}g" cx="${side === "r" ? "85%" : "15%"}" cy="15%" r="70%"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
          <mask id="${id}m"><rect width="520" height="520" fill="url(#${id}g)"/></mask>
        </defs>
        <rect width="520" height="520" fill="url(#${id}p)" mask="url(#${id}m)"/>
        <g transform="translate(${side === "r" ? 430 : 90} 70)">
          <circle r="150" fill="none" stroke="#e8952f" stroke-opacity="${dark ? ".22" : ".30"}" stroke-width="1.2"/>
          <circle class="sd-spin" r="105" fill="none" stroke="#e8952f" stroke-opacity="${dark ? ".30" : ".40"}" stroke-width="1.2" stroke-dasharray="2 9"/>
        </g>
        ${side === "r" ? `<path class="sd-key" d="M250 200l8 8-8 8-8-8z" fill="#e8952f"/>
        <g class="sd-cross" stroke="${dark ? "#fff" : "#000"}" stroke-opacity=".28" stroke-width="1.2"><path d="M330 300h30M345 285v30"/></g>` : ""}
      </svg>
      ${dark ? `<svg class="sec-path" viewBox="0 0 1600 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
        <path id="${id}path" d="M-20 170 C 260 170, 380 80, 640 95 S 1060 175, 1300 120 S 1540 60, 1640 80" fill="none"/>
        <use href="#${id}path" class="sd-flow" stroke="#fff" stroke-opacity=".18" stroke-width="1.3" stroke-dasharray="5 7" fill="none"/>
        <circle r="5" fill="#e8952f"><animateMotion dur="11s" repeatCount="indefinite"><mpath href="#${id}path"/></animateMotion></circle>
        <circle r="14" fill="#e8952f" fill-opacity=".16"><animateMotion dur="11s" repeatCount="indefinite"><mpath href="#${id}path"/></animateMotion></circle>
      </svg>` : ""}`);
  });
})();
