// Dateline: the saga's present on the Home page. The season and year, the
// next Tribunal, this season's vis harvests, open stories and the last session.
await dv.view("_armarius/views/_kit");
const K = window.amKit;
const now = K.sagaNow(dv);
const root = K.el("div", "am-dateline", dv.container);
const head = K.el("div", "am-dateline-now", root);
// The season's dial, in the style chosen under Style Settings > Armarius.
if (now.season) {
  const style = getComputedStyle(document.body).getPropertyValue("--am-dial").trim().replace(/["']/g, "") || "illuminated";
  const dial = await K.drawing(dv, `season-dials/${style}/${String(now.season).toLowerCase()}.svg`);
  if (dial) K.el("span", "am-dateline-dial", head).innerHTML = dial.replace(/<!--.*?-->/gs, "");
}
K.el("span", "am-dateline-season", head, now.season || "");
K.el("span", "am-dateline-year", head, now.year ? `Anno Domini ${now.year}` : "");
K.el("div", "am-dateline-seasons", root).append(
  ...K.SEASONS.map((s) => { const e = K.el("span", s === now.season ? "is-now" : ""); e.textContent = s; return e; })
);
const cards = K.el("div", "am-dateline-cards", root);
const card = (title) => { const c = K.el("div", "am-card", cards); K.el("div", "am-card-title", c, title); return c; };

// The troupe: the player characters, first, since they are who play is about.
const pcs = dv.pages('-"_examples"').where((p) => p.pc === true).sort((p) => p.file.name).array();
if (pcs.length) {
  const c = card("The troupe");
  for (const pc of pcs) {
    const row = K.el("div", "am-card-row am-troupe", c);
    K.link(dv, pc.file.path, pc.file.name, K.el("span", "am-card-amount", row));
    const bits = [pc.type, pc.house && dv.page(pc.house.path)?.file.name.replace(/^House /, ""), pc.player && `played by ${pc.player}`].filter(Boolean);
    K.el("span", "am-card-note", row, " " + bits.join(" · "));
  }
}

const tribunal = dv.pages('-"_examples"').where((p) => p.type === "tribunal").first();
if (tribunal) {
  const c = card("Next Tribunal");
  K.link(dv, tribunal.file.path, tribunal.file.name, K.el("div", "am-card-big", c));
  const d = (K.seasonIndex(tribunal.next_year, tribunal.next_season) ?? NaN) - (K.seasonIndex(now.year, now.season) ?? NaN);
  const row = K.el("div", "am-countdown", c);
  if (d >= 0) await K.dial(dv, "first", now.season, d, row, "am-countdown-dial");
  K.el("span", "am-card-note", row, Number.isFinite(d) && d >= 0
    ? `${tribunal.next_meeting}, ${d === 0 ? "this season" : `in ${d} season${d === 1 ? "" : "s"}`}`
    : tribunal.next_meeting || "date not set");
}

const season = dv.pages('-"_examples"').where((p) => p.type === "season" && p.season === now.season && K.num(p.year) === K.num(now.year)).first();
if (season) {
  const c = card("This season");
  K.link(dv, season.file.path, season.file.name, K.el("div", "am-card-big", c));
  K.el("div", "am-card-note", c, "what falls due, who is doing what, and the threats");
}

const harvests = [];
for (const cov of dv.pages('-"_examples"').where((p) => p.type === "covenant" && p.vis_sources).array()) {
  for (const v of K.arr(cov.vis_sources)) if (v.season === now.season) harvests.push([cov, v]);
}
const h = card(`${now.season || "This season"}'s harvests`);
if (!harvests.length) K.el("div", "am-card-note", h, "None recorded");
for (const [cov, v] of harvests) {
  const row = K.el("div", "am-card-row", h);
  K.el("span", "am-card-amount", row, `${v.pawns} ${v.art}`);
  K.el("span", null, row, `${v.name}, `);
  K.link(dv, cov.file.path, cov.file.name.split(" (")[0], row);
}

const stories = dv.pages('"Play/Stories"').where((p) => p.type === "story" && p.status && p.status !== "Told" && p.status !== "resolved").array();
const st = card("Open stories");
K.el("div", "am-card-big", st, String(stories.length));
for (const s of stories.slice(0, 5)) K.link(dv, s.file.path, s.file.name, K.el("div", "am-card-row", st));

const sessions = dv.pages('"Play/Sessions"').where((p) => p.type === "session").sort((p) => p.session_number, "desc").array();
const se = card("Last session");
if (sessions.length) {
  K.link(dv, sessions[0].file.path, sessions[0].file.name, K.el("div", "am-card-big", se));
  K.el("div", "am-card-note", se, `played ${K.day(sessions[0].session_date)}`);
} else K.el("div", "am-card-note", se, "None yet. New Saga Entry > Session starts one.");
