{
  const cv = window.CV, ui = window.UI;
  const $ = id => document.getElementById(id);
  const fill = (id, html) => { $(id).innerHTML = html; };

  // Content
  fill("about-text", cv.about.map(p => `<p>${ui.esc(p)}</p>`).join(""));
  $("interests").textContent = cv.interests;
  fill("facts", cv.facts.map(ui.fact).join(""));
  fill("jobs", cv.experience.map(ui.job).join(""));
  fill("schools", cv.education.map(ui.school).join(""));
  fill("skill-list", cv.skills.map(ui.skill).join(""));
  const ordered = [...cv.projects.filter(p => p.featured), ...cv.projects.filter(p => !p.featured)];
  fill("proj-list", ordered.map(ui.project).join(""));

  // Contact
  const mailto = "mailto:" + cv.email;
  $("mail").textContent = cv.email;
  $("mail").href = mailto;
  $("mail-btn").href = mailto;
  $("github").href = cv.github;
  $("hero-gh").href = cv.github;
  $("github-text").textContent = cv.github.replace(/^https?:\/\//, "");
  $("where").textContent = "Based in " + cv.location;
  $("copyright").textContent = "© " + new Date().getFullYear() + " " + cv.name;

  const copy = $("copy");
  copy.addEventListener("click", async () => {
    let ok = false;
    try { await navigator.clipboard.writeText(cv.email); ok = true; } catch (e) { ok = false; }
    copy.textContent = ok ? "Copied" : "Copy failed, select the address above";
    setTimeout(() => { copy.textContent = "Copy address"; }, 2200);
  });

  // Hero court: the ball follows the pointer inside the white lines; a click hits a winner into the other half.
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const court = $("court"), ball = $("ball"), body = $("bbody"), shadow = $("bshadow"), marks = $("marks"), hero = $("home");
  const COURT = { w: 2377, h: 1097 }, NET = 1188.5, R = 30;   // court size in drawing units, net position, ball radius plus outline
  const SVG = "http://www.w3.org/2000/svg";
  const CALLS = ["0", "15", "30", "40"];
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const inCourt = p => ({ x: clamp(p.x, R, COURT.w - R), y: clamp(p.y, R, COURT.h - R) });
  let pos = { x: 1990, y: 330 }, target = { ...pos }, frame = 0, flying = false, hold = null;
  let side = pos.x > NET, shots = 0, points = 0, games = 0;

  const showScore = call => {
    $("sc-shots").textContent = shots;
    $("sc-points").textContent = call || `${CALLS[points]}–0`;
    $("sc-games").textContent = games;
  };

  // h is the ball's height above the clay: the ball rises and grows, its shadow stays on the ground and fades.
  const draw = (h = 0) => {
    ball.setAttribute("transform", `translate(${pos.x.toFixed(1)} ${pos.y.toFixed(1)})`);
    body.setAttribute("transform", h ? `translate(0 ${(-h).toFixed(1)}) scale(${(1 + h / 700).toFixed(3)})` : "");
    shadow.setAttribute("transform", h ? `scale(${Math.max(0.5, 1 - h / 900).toFixed(3)})` : "");
    shadow.style.opacity = h ? (0.2 * Math.max(0.4, 1 - h / 600)).toFixed(3) : "";
    const now = pos.x > NET;
    if (now !== side) { side = now; shots++; showScore(); }
  };

  const step = () => {
    if (flying) { frame = 0; return; }
    pos.x += (target.x - pos.x) * 0.16;
    pos.y += (target.y - pos.y) * 0.16;
    draw();
    frame = Math.hypot(target.x - pos.x, target.y - pos.y) > 0.5 ? requestAnimationFrame(step) : 0;
  };
  const toCourt = e => {
    const m = court.getScreenCTM();
    return m ? new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse()) : null;
  };
  const aim = e => {
    if (flying) return;
    if (hold) {                                   // after a hit, wait until the pointer moves away before following again
      if (Math.hypot(e.clientX - hold.x, e.clientY - hold.y) < 60) return;
      hold = null;
    }
    const p = toCourt(e);
    if (!p) return;
    target = inCourt(p);
    if (still) { pos = { ...target }; draw(); }
    else { cancelAnimationFrame(frame); frame = requestAnimationFrame(step); }
  };
  hero.addEventListener("pointermove", aim);

  // A fading mark in the clay where the ball bounces.
  const mark = (x, y) => {
    const m = document.createElementNS(SVG, "ellipse");
    m.setAttribute("class", "clay-mark");
    m.setAttribute("cx", x.toFixed(1)); m.setAttribute("cy", (y + 18).toFixed(1));
    m.setAttribute("rx", "34"); m.setAttribute("ry", "16");
    marks.appendChild(m);
    setTimeout(() => m.remove(), 4200);
  };

  // Move the ball from one point to another along an arc of the given height.
  const flight = (from, to, height, ms) => new Promise(done => {
    if (still) { pos = { ...to }; draw(); done(); return; }
    const t0 = performance.now();
    const tick = now => {
      const t = Math.min(1, (now - t0) / ms);
      pos = { x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t };
      draw(4 * height * t * (1 - t));
      if (t < 1) requestAnimationFrame(tick); else done();
    };
    requestAnimationFrame(tick);
  });

  court.addEventListener("click", async e => {
    if (flying) return;
    const p = toCourt(e);
    if (!p) return;
    const dir = pos.x < NET ? 1 : -1;                         // always hit into the other half
    const depth = 380 + Math.random() * 700;
    const land = inCourt({ x: NET + dir * depth, y: COURT.h - p.y + (Math.random() - 0.5) * 260 });
    const roll = inCourt({ x: land.x + dir * 150, y: land.y + (land.y - pos.y) * 0.12 });
    flying = true;
    cancelAnimationFrame(frame); frame = 0;
    hold = { x: e.clientX, y: e.clientY };
    await flight({ ...pos }, land, 420, 750);
    mark(land.x, land.y);
    await flight(land, roll, 90, 320);
    mark(roll.x, roll.y);
    flying = false;
    target = { ...pos };
    points++;
    if (points === 4) {
      points = 0; games++;
      showScore("Game");
      setTimeout(() => showScore(), 1400);
    } else showScore();
  });

  // Project drawings play when they first scroll into view, and again on hover.
  const ski = art => {
    const route = art.querySelector(".route"), skier = art.querySelector(".skier");
    if (!route || !skier) return;
    const len = route.getTotalLength(), DRAW = 1400, RUN = 5200, t0 = performance.now();
    route.style.strokeDasharray = len;
    cancelAnimationFrame(art.raf);
    const tick = now => {
      const t = now - t0;
      route.style.strokeDashoffset = Math.max(0, len * (1 - t / DRAW));
      const k = clamp((t - DRAW) / RUN, 0, 1);
      const p = route.getPointAtLength(len * k);
      skier.setAttribute("cx", p.x.toFixed(1));
      skier.setAttribute("cy", p.y.toFixed(1));
      if (k < 1) art.raf = requestAnimationFrame(tick);
    };
    art.raf = requestAnimationFrame(tick);
  };
  const play = art => {
    art.classList.remove("play");
    void art.getBoundingClientRect();             // restart the CSS animations
    art.classList.add("play");
    if (art.classList.contains("art-ski")) ski(art);
  };
  if (!still) {
    const arts = [...document.querySelectorAll(".art")];
    arts.forEach(a => a.addEventListener("mouseenter", () => play(a)));
    const reveal = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { play(e.target); reveal.unobserve(e.target); }
    }), { threshold: 0.5 });
    arts.forEach(a => reveal.observe(a));
  }

  // Highlight the section in view in the navigation.
  const links = [...document.querySelectorAll(".links a")];
  const byId = Object.fromEntries(links.map(a => [a.getAttribute("href").slice(1), a]));
  const spy = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      links.forEach(a => a.classList.remove("on"));
      const a = byId[e.target.id];
      if (!a) continue;
      a.classList.add("on");
      const bar = a.parentElement;
      if (bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: a.offsetLeft - bar.offsetLeft - 16, behavior: still ? "auto" : "smooth" });
    }
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach(s => spy.observe(s));
}
