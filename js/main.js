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

  // The ball follows the mouse (or finger) over the hero, kept inside the court's white lines.
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const court = $("court"), ball = $("ball"), hero = $("home");
  const COURT = { w: 2377, h: 1097 }, R = 30;              // court size in drawing units, ball radius plus its outline
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  let pos = { x: 1990, y: 330 }, target = { ...pos }, frame = 0;

  const draw = () => ball.setAttribute("transform", `translate(${pos.x.toFixed(1)} ${pos.y.toFixed(1)})`);
  const step = () => {
    pos.x += (target.x - pos.x) * 0.16;
    pos.y += (target.y - pos.y) * 0.16;
    draw();
    frame = Math.hypot(target.x - pos.x, target.y - pos.y) > 0.5 ? requestAnimationFrame(step) : 0;
  };
  const aim = e => {
    const m = court.getScreenCTM();
    if (!m) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    target = { x: clamp(p.x, R, COURT.w - R), y: clamp(p.y, R, COURT.h - R) };
    if (still) { pos = { ...target }; draw(); }
    else { cancelAnimationFrame(frame); frame = requestAnimationFrame(step); }
  };
  hero.addEventListener("pointermove", aim);
  hero.addEventListener("pointerdown", aim);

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
