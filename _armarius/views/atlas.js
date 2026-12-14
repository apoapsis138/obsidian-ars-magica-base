// Atlas: every region of the saga (a place that lies in no other) as a
// card with its Tribunal, a count of what lies in it by the Region's groups,
// and its map in small. Places that lie nowhere and hold nothing are left
// to the Places page.
await dv.view("_armarius/views/_kit");
await dv.view("_armarius/views/kinds");
await dv.view("_armarius/views/_map");
const K = window.amKit;
const KINDS = window.amKinds;
const regions = dv.pages('-"_examples" AND -"_templates"').where((p) => K.isRegion(p)).sort((p) => p.file.name).array();
const root = K.el("div", "am-atlas", dv.container);
if (!regions.length) {
  K.el("div", "am-card-note", root, "No regions yet. New Saga Entry > Region starts one; then give notes `within` it.");
  return;
}
for (const r of regions) {
  const here = K.within(dv, r);
  if (!here.length && !r.tribunal) continue;
  const card = K.el("div", "am-card am-atlas-card " + K.realmClass(r.realm), root);
  const head = K.el("div", "am-atlas-head", card);
  K.link(dv, r.file.path, r.file.name, K.el("span", "am-card-big", head));
  const t = K.page(dv, r.tribunal);
  if (t) {
    const n = K.el("span", "am-card-note", head, " · lands of ");
    K.link(dv, t.file.path, t.file.name, n);
  }
  if (r.summary) K.el("div", "am-card-note", card, r.summary);
  const counts = K.el("div", "am-atlas-counts", card);
  const count = (label, n) => { if (n) K.el("span", "am-badge", counts, `${n} ${label}`); };
  count("covenant" + (here.filter((p) => p.type === "covenant").length === 1 ? "" : "s"), here.filter((p) => p.type === "covenant").length);
  for (const g of KINDS.GROUPS) count(g.title.toLowerCase(), here.filter((p) => KINDS.neighbour(p.type)?.group === g.key).length);
  await window.amMap.draw(dv, r, card, { compact: true });
}
