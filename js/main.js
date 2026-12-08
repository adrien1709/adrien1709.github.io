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

  // The ball crosses the court once on load, unless reduced motion is preferred.
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fly = $("fly");
  if (!still && fly && fly.beginElement) setTimeout(() => fly.beginElement(), 350);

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
