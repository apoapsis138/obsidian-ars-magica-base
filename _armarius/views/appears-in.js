// Appears in: the stories and sessions a record takes part in. A story
// counts when the record is in its `involves` list, is its `lead` or `where`, or is
// linked from it; a session counts when it links to the record. Draws
// nothing at all until there is something to show.
await dv.view("_armarius/views/_kit");
const K = window.amKit;
const me = dv.current();
const path = me.file.path;
const linksHere = (p) => K.arr(p.file.outlinks).some((l) => l && l.path === path);
const hasLink = (v) => K.arr(v).some((l) => l && l.path === path);

const stories = dv.pages('"Play/Stories"')
  .where((s) => s.type === "story" && (hasLink(s.involves) || hasLink(s.lead) || hasLink(s.where) || linksHere(s)))
  .sort((s) => s.file.name).array();
const sessions = dv.pages('"Play/Sessions"')
  .where((s) => s.type === "session" && (linksHere(s) || hasLink(s.present)))
  .sort((s) => s.session_number ?? 0).array();
if (!stories.length && !sessions.length) return;

const root = K.el("div", "am-appears", dv.container);
K.el("h2", "am-appears-title", root, "In the Saga");
if (stories.length) {
  const box = K.el("div", "am-appears-group", root);
  K.el("div", "am-ab-title", box, "Stories");
  for (const s of stories) {
    const row = K.el("div", "am-card-row", box);
    K.link(dv, s.file.path, s.file.name, row);
    const bits = [s.story_kind, s.status].filter(Boolean);
    if (bits.length) K.el("span", "am-card-note", row, ` · ${bits.join(", ")}`);
  }
}
if (sessions.length) {
  const box = K.el("div", "am-appears-group", root);
  K.el("div", "am-ab-title", box, "Sessions");
  for (const s of sessions) {
    const row = K.el("div", "am-card-row", box);
    K.link(dv, s.file.path, s.file.name, row);
    if (s.session_date) K.el("span", "am-card-note", row, ` · played ${K.day(s.session_date)}`);
  }
}
