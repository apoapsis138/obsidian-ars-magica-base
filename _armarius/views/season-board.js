// Season board: everything that falls in one season of the saga, on that
// season's note. Reads the note's `season` and `year` (and `plans`, what each
// character spends the season on, which the sync writes from Armarius), then
// gathers vis harvests, calendar events, the Tribunal, threats, stories and
// the sessions played that season from the rest of the vault.
await dv.view("_armarius/views/_kit");
const K = window.amKit;
const p = dv.current();
const now = K.sagaNow(dv);
const here = K.seasonIndex(p.year, p.season);
const today = K.seasonIndex(now.year, now.season);
const root = K.el("div", "am-season", dv.container);

// The heading: the season's dial and where it stands against the present.
const head = K.el("div", "am-dateline-now", root);
const style = getComputedStyle(document.body).getPropertyValue("--am-dial").trim().replace(/["']/g, "") || "illuminated";
const dialSvg = await K.drawing(dv, `season-dials/${style}/${String(p.season || "").toLowerCase()}.svg`);
if (dialSvg) K.el("span", "am-dateline-dial", head).innerHTML = dialSvg.replace(/<!--.*?-->/gs, "");
K.el("span", "am-dateline-season", head, p.season || "");
K.el("span", "am-dateline-year", head, p.year ? `Anno Domini ${p.year}` : "");
if (here !== null && today !== null) {
  const d = here - today;
  K.el("span", "am-season-when", head, d === 0 ? "the present season" : d < 0 ? `${-d} season${d === -1 ? "" : "s"} past` : `${d} season${d === 1 ? "" : "s"} to come`);
}

const cards = K.el("div", "am-dateline-cards", root);
const card = (title) => { const c = K.el("div", "am-card", cards); K.el("div", "am-card-title", c, title); return c; };

// The Tribunal, if it meets this season, or how far off it is.
const tribunal = dv.pages('-"_examples"').where((t) => t.type === "tribunal").first();
if (tribunal) {
  const c = card("Tribunal");
  const when = K.seasonIndex(tribunal.next_year, tribunal.next_season);
  K.link(dv, tribunal.file.path, tribunal.file.name, K.el("div", "am-card-big", c));
  if (when !== null && here !== null) {
    const d = when - here;
    const row = K.el("div", "am-countdown", c);
    if (d >= 0) await K.dial(dv, "first", p.season, d, row, "am-countdown-dial");
    K.el("span", null, row, d === 0 ? "meets this season" : d > 0 ? `meets in ${d} season${d === 1 ? "" : "s"}, ${tribunal.next_season} ${tribunal.next_year}` : `last met ${tribunal.next_season} ${tribunal.next_year}`);
  }
}

// Vis harvests and calendar events that fall this season.
const h = card("Harvests and events");
let any = false;
for (const cov of dv.pages('-"_examples"').where((c) => c.type === "covenant" && c.vis_sources).array()) {
  for (const v of K.arr(cov.vis_sources)) {
    if (v.season !== p.season) continue;
    any = true;
    const row = K.el("div", "am-card-row", h);
    if (v.art) await K.symbol(dv, "arts", String(v.art).toLowerCase(), row, "am-vis-symbol");
    K.el("span", "am-card-amount", row, ` ${v.pawns} ${v.art}`);
    K.el("span", null, row, `${v.name}${v.contested ? " (contested)" : ""}, `);
    K.link(dv, cov.file.path, cov.file.name.split(" (")[0], row);
  }
}
const cal = dv.pages('-"_examples"').where((c) => c.type === "calendar" || c.armarius_id === "page:calendar").first();
for (const e of K.arr(cal && cal.events)) {
  if (e.season !== p.season) continue;
  if (!String(e.repeats || "").toLowerCase().includes("each") && K.num(e.year) !== K.num(p.year)) continue;
  any = true;
  K.el("div", "am-card-row", h, e.title + (e.note ? ` (${e.note})` : ""));
}
if (!any) K.el("div", "am-card-note", h, "Nothing falls due this season.");

// What each character spends the season on.
const plans = K.arr(p.plans);
const pl = card("The season's work");
if (!plans.length) K.el("div", "am-card-note", pl, "No season activities recorded yet.");
for (const x of plans) {
  const row = K.el("div", "am-card-row", pl);
  if (x.who && x.who.path) K.link(dv, x.who.path, dv.page(x.who.path)?.file.name || "", row);
  K.el("span", null, row, `: ${x.activity || ""}`);
  if (x.where && x.where.path) { K.el("span", null, row, ", "); K.link(dv, x.where.path, dv.page(x.where.path)?.file.name || "", row); }
}

// Sessions played in this season.
const sessions = dv.pages('"Play/Sessions"').where((s) => s.type === "session" && s.season === p.season && K.num(s.year) === K.num(p.year)).sort((s) => s.session_number).array();
const se = card("Sessions");
if (!sessions.length) K.el("div", "am-card-note", se, "None played in this season yet.");
for (const s of sessions) K.link(dv, s.file.path, s.file.name, K.el("div", "am-card-row", se));

// Stories still open.
const stories = dv.pages('"Play/Stories"').where((s) => s.type === "story" && s.status !== "Told" && s.status !== "resolved").array();
const st = card("Open stories");
if (!stories.length) K.el("div", "am-card-note", st, "None open.");
for (const s of stories) {
  const row = K.el("div", "am-card-row", st);
  K.link(dv, s.file.path, s.file.name, row);
  const bits = [s.story_kind, s.status].filter(Boolean);
  if (bits.length) K.el("span", "am-card-note", row, ` · ${bits.join(", ")}`);
}

// Threats, most advanced first: storyguide-only, so after the troupe's cards.
K.el("h3", "am-season-threats", root, "Threats");
await dv.view("_armarius/views/threat-clock", { all: true });
