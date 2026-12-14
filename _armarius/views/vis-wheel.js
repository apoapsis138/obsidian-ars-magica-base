// Vis wheel: a covenant's vis sources around the year, one quarter per
// season, with the present season lit. Reads `vis_sources` (list of
// {name, art, pawns, season, contested}).
await dv.view("_armarius/views/_kit");
const K = window.amKit;
const p = dv.current();
const sources = K.arr(p.vis_sources);
if (!sources.length) return;
const now = K.sagaNow(dv);
const root = K.el("div", "am-vis", dv.container);
const total = sources.reduce((t, s) => t + (K.num(s.pawns) || 0), 0);

// The wheel: four quarter arcs, thicker for more pawns that season.
const NS = "http://www.w3.org/2000/svg";
const svg = document.createElementNS(NS, "svg");
svg.setAttribute("viewBox", "-110 -110 220 220");
svg.setAttribute("class", "am-vis-wheel");
root.appendChild(svg);
const perSeason = K.SEASONS.map((s) => sources.filter((v) => v.season === s));
const most = Math.max(1, ...perSeason.map((l) => l.reduce((t, v) => t + (K.num(v.pawns) || 0), 0)));
const arc = (r, a0, a1) => {
  const p0 = [r * Math.sin(a0), -r * Math.cos(a0)], p1 = [r * Math.sin(a1), -r * Math.cos(a1)];
  return `M ${p0[0]} ${p0[1]} A ${r} ${r} 0 0 1 ${p1[0]} ${p1[1]}`;
};
K.SEASONS.forEach((season, i) => {
  const pawns = perSeason[i].reduce((t, v) => t + (K.num(v.pawns) || 0), 0);
  const a0 = (i * Math.PI) / 2 + 0.06, a1 = ((i + 1) * Math.PI) / 2 - 0.06;
  const path = document.createElementNS(NS, "path");
  path.setAttribute("d", arc(80, a0, a1));
  path.setAttribute("class", "am-vis-arc" + (season === now.season ? " is-now" : "") + (pawns ? "" : " is-empty"));
  path.setAttribute("stroke-width", String(6 + (pawns / most) * 18));
  svg.appendChild(path);
  const mid = (a0 + a1) / 2;
  const t = document.createElementNS(NS, "text");
  t.setAttribute("x", String(Math.sin(mid) * 50));
  t.setAttribute("y", String(-Math.cos(mid) * 50 + 4));
  t.setAttribute("class", "am-vis-label" + (season === now.season ? " is-now" : ""));
  t.textContent = season;
  svg.appendChild(t);
  if (pawns) {
    const n = document.createElementNS(NS, "text");
    n.setAttribute("x", String(Math.sin(mid) * 50));
    n.setAttribute("y", String(-Math.cos(mid) * 50 + 18));
    n.setAttribute("class", "am-vis-pawns");
    n.textContent = `${pawns} pawn${pawns === 1 ? "" : "s"}`;
    svg.appendChild(n);
  }
});
const c = document.createElementNS(NS, "text");
c.setAttribute("x", "0"); c.setAttribute("y", "5");
c.setAttribute("class", "am-vis-total");
c.textContent = `${total} a year`;
svg.appendChild(c);

// Beside it, the sources season by season.
const list = K.el("div", "am-vis-list", root);
for (const [i, season] of K.SEASONS.entries()) {
  if (!perSeason[i].length) continue;
  const g = K.el("div", "am-vis-season" + (season === now.season ? " is-now" : ""), list);
  K.el("div", "am-vis-season-name", g, season + (season === now.season ? " · now" : ""));
  for (const v of perSeason[i]) {
    const row = K.el("div", "am-vis-source", g);
    const art = String(v.art || "").toLowerCase();
    if (art) await K.symbol(dv, "arts", art, row, "am-vis-symbol");
    K.el("span", "am-vis-amount", row, `${v.pawns ?? "?"} ${v.art || ""}`);
    K.el("span", "am-vis-name", row, v.name + (v.contested ? " (contested)" : ""));
  }
}
