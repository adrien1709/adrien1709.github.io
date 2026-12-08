/* Small render functions: each takes data and returns an HTML string. */
window.UI = (() => {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const list = items => `<ul class="pts">${items.map(p => `<li>${esc(p)}</li>`).join("")}</ul>`;

  const fact = f => `<div class="fact"><b>${esc(f.value)}</b><span>${esc(f.label)}</span></div>`;

  // One row of a draw-sheet style timeline: the date hangs in the left column.
  const entry = ({ when, title, org, place, points }) => `
    <article class="entry">
      <div class="when">${esc(when)}</div>
      <div class="body">
        <h3>${esc(title)}</h3>
        <p class="org">${esc(org)} <span>${esc(place)}</span></p>
        ${list(points)}
      </div>
    </article>`;

  const job = j => entry({ when: j.when, title: j.role, org: j.org, place: j.place, points: j.points });
  const school = e => entry({ when: e.when, title: e.school, org: e.degree, place: e.place, points: e.points });

  const skill = s => `
    <div class="skill">
      <h3>${esc(s.group)}</h3>
      <ul class="chips">${s.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul>
    </div>`;

  // Bracket drawing: 8 empty slots narrowing to a single winner, no invented names.
  const bracket = () => {
    const W = 400, H = 240, cols = 4, colW = 88, gap = (W - colW * cols) / (cols - 1);
    let out = "";
    for (let c = 0; c < cols; c++) {
      const n = 8 >> c, step = H / n, x = c * (colW + gap);
      for (let i = 0; i < n; i++) {
        const y = step * i + step / 2;
        const win = c === cols - 1;
        out += `<rect x="${x}" y="${y - 9}" width="${colW}" height="18" rx="3" class="slot r${c}${win ? " win" : ""}"/>`;
        if (c < cols - 1 && i % 2 === 0) {
          const y2 = y + step, xm = x + colW + gap / 2, nx = x + colW + gap;
          out += `<path class="ln" d="M${x + colW} ${y}H${xm}V${y2}H${x + colW}M${xm} ${(y + y2) / 2}H${nx}"/>`;
        }
      }
    }
    return `<svg viewBox="-6 -6 ${W + 12} ${H + 12}" role="img" aria-label="Tournament bracket narrowing from eight players to one winner">${out}<circle class="ball" cx="${W - colW / 2}" cy="${H / 2}" r="6"/></svg>`;
  };

  // Adventure map: a winding path of tiles across a seeded field of trees.
  const map = () => {
    let s = 7, out = "";
    const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < 26; i++) {
      const x = rnd() * 400, y = rnd() * 240, r = 8 + rnd() * 10;
      if (Math.abs(y - (120 + 70 * Math.sin(x / 70))) < 34) continue;
      out += `<circle class="tree" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}"/>`;
    }
    let d = "";
    for (let x = 0; x <= 400; x += 10) d += `${x ? "L" : "M"}${x} ${(120 + 70 * Math.sin(x / 70)).toFixed(1)}`;
    return `<svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Winding path through a forest">${out}<path class="trail" d="${d}"/><path class="trail-dash" d="${d}"/><rect class="chest" x="368" y="${(120 + 70 * Math.sin(380 / 70) - 12).toFixed(1)}" width="24" height="18" rx="3"/></svg>`;
  };

  // Ski area: layered peaks, coloured runs, a lift line and the planned route.
  const ski = () => {
    const runs = [
      ["green", "M70 300 C 120 250, 150 230, 200 180"],
      ["blue", "M210 175 C 250 230, 290 260, 330 300"],
      ["red", "M300 120 C 330 180, 380 220, 420 300"],
      ["black", "M300 120 C 270 190, 240 240, 200 300"],
      ["blue", "M420 90 C 450 150, 500 210, 540 300"],
      ["red", "M430 95 C 400 170, 380 230, 360 300"]
    ];
    const route = "M120 300 L300 120 C 330 180, 380 220, 420 300 L430 95 C 400 170, 380 230, 360 300 C 290 312, 200 312, 120 300";
    return `<svg viewBox="0 0 600 320" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Ski area with coloured runs and a planned route">
      <path class="peak far" d="M0 320 L120 150 L200 200 L330 70 L430 150 L520 60 L600 130 V320Z"/>
      <path class="peak" d="M0 320 L90 230 L200 175 L300 115 L360 150 L430 90 L520 170 L600 210 V320Z"/>
      <path class="peak shade" d="M300 115 L360 150 L430 90 L400 320 H300Z"/>
      ${runs.map(([c, d]) => `<path class="run ${c}" d="${d}"/>`).join("")}
      <path class="lift" d="M120 300 L300 120 M420 300 L430 95"/>
      <path class="route" d="${route}"/>
      <circle class="base" cx="120" cy="300" r="8"/>
      <circle class="skier" cx="120" cy="300" r="9"/>
    </svg>`;
  };

  // A clinical note being drafted: a page of lines with the next line still being written.
  // Transcript bubbles on the left become a drafted note on the right, with one fact flagged.
  const note = () => {
    const bubbles = [[40, 50, 150, 1], [90, 98, 130, 0], [40, 146, 170, 1], [100, 194, 120, 0]]
      .map(([x, y, w, doc], i) => `<rect class="${doc ? "bub doc" : "bub"}" style="--i:${i}" x="${x}" y="${y}" width="${w}" height="34" rx="17"/>`).join("");
    const widths = [170, 140, 190, 120, 180, 150, 100];
    const lines = widths.map((w, i) => `<rect class="${i === 4 ? "nl flag" : "nl"}" style="--i:${i}" x="372" y="${92 + i * 22}" width="${w}" height="8" rx="4"/>`).join("");
    return `<svg viewBox="0 0 600 270" preserveAspectRatio="xMidYMid meet" role="img" aria-label="A visit transcript turned into a draft clinical note with one flagged fact">
      ${bubbles}
      <path class="arrow" d="M282 135H326M314 123l12 12-12 12"/>
      <rect class="page" x="350" y="30" width="230" height="230" rx="10"/>
      <rect class="nh" x="372" y="52" width="96" height="14" rx="4"/>
      <path class="cross" d="M548 50v18M539 59h18"/>
      ${lines}
      <circle class="flagdot" cx="562" cy="184" r="7"/>
    </svg>`;
  };

  const arts = { bracket, map, ski, note };

  const results = r => `
    <div class="res">
      <p class="res-t">${esc(r.title)}</p>
      ${r.rows.map(x => `<div class="bar"><span>${esc(x.label)}</span><i style="--w:${(x.value / r.max * 100).toFixed(1)}%"></i><b>${esc(x.value)} of ${esc(r.max)}</b></div>`).join("")}
      <p class="res-n">${esc(r.note)}</p>
    </div>`;

  const project = p => `
    <article class="proj${p.featured ? " feat" : ""}">
      <div class="art art-${esc(p.art)}">${arts[p.art]()}</div>
      <div class="pbody">
        <div class="pmain">
          <p class="ctx">${esc(p.context)}</p>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.text)}</p>
          <ul class="chips">${p.tags.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
          ${p.link ? `<a class="plink" href="${esc(p.link.href)}" target="_blank" rel="noopener">${esc(p.link.label)} <span aria-hidden="true">↗</span></a>` : ""}
        </div>
        ${p.points || p.results ? `<div class="pside">${p.points ? list(p.points) : ""}${p.results ? results(p.results) : ""}</div>` : ""}
      </div>
    </article>`;

  return { esc, fact, job, school, skill, project };
})();
