// Region: everything that lies in a place, the way Armarius's Region page
// shows it. A region is a place that lies in no other; any place works.
// Called with {part}:
//   "map"      the region's places as nested tiles, with what lies in each
//   "lists"    covenants, then the neighbours under each of the Region's
//              groups (kinds.GROUPS), then the stories told here
//   "answers"  who answers to whom among the region's neighbours
await dv.view("_armarius/views/_kit");
await dv.view("_armarius/views/kinds");
await dv.view("_armarius/views/_map");
const K = window.amKit;
const KINDS = window.amKinds;
const me = dv.current();
const part = (input && input.part) || "map";
const here = K.within(dv, me);

if (part === "map") {
  await window.amMap.draw(dv, me, dv.container);
  const legend = K.el("div", "am-map-legend", dv.container);
  for (const [type, g] of Object.entries(window.amMap.GLYPH)) {
    if (!here.some((p) => p.type === type)) continue;
    K.el("span", null, legend, `${g} ${KINDS.neighbour(type)?.name || type[0].toUpperCase() + type.slice(1)}`);
  }
  if (here.some((p) => K.arr(p.attitudes).length)) {
    K.el("span", "am-map-mark is-well", legend, "well-disposed");
    K.el("span", "am-map-mark is-ill", legend, "ill-disposed");
  }
}

if (part === "lists") {
  const root = K.el("div", "am-region-lists", dv.container);
  const group = (title, pages, note) => {
    if (!pages.length) return;
    const box = K.el("div", "am-card", root);
    K.el("div", "am-card-title", box, `${title} (${pages.length})`);
    for (const p of pages.sort((a, b) => a.file.name.localeCompare(b.file.name))) {
      const row = K.el("div", "am-card-row" + window.amMap.mood(K, p), box);
      K.el("span", "am-map-glyph", row, (window.amMap.GLYPH[p.type] || "•") + " ");
      K.link(dv, p.file.path, p.file.name, row);
      const n = note(p);
      if (n) K.el("span", "am-card-note", row, ` · ${n}`);
    }
  };
  const lies = (p) => K.page(dv, p.within)?.file.name;
  group("Covenants", here.filter((p) => p.type === "covenant"), lies);
  for (const g of KINDS.GROUPS) {
    group(g.title, here.filter((p) => KINDS.neighbour(p.type)?.group === g.key), (p) => {
      const k = KINDS.neighbour(p.type);
      const what = p.title || p.charter || p.church || p.school || p.faction || p.status || "";
      return [g.key === "lords" ? k.name : "", what, lies(p) !== me.file.name ? `in ${lies(p)}` : ""].filter(Boolean).join(", ");
    });
  }
  group("Creatures", here.filter((p) => p.type === "creature"), lies);
  // Stories told here: their `where` lies in the region.
  const inRegion = new Set([me.file.path, ...here.map((p) => p.file.path)]);
  const stories = dv.pages('-"_examples" AND -"_templates"').where((s) => s.type === "story" && inRegion.has(K.page(dv, s.where)?.file.path)).array();
  group("Stories", stories, (s) => [s.story_kind, s.status].filter(Boolean).join(", "));
  if (!root.children.length) K.el("div", "am-card-note", root, "Nothing lies here yet. Give a note `within: \"[[" + me.file.name + "]]\"` to place it.");
}

if (part === "answers") {
  const people = here.filter((p) => KINDS.neighbour(p.type) && p.type !== "place" && p.type !== "custom");
  if (!people.length) return;
  const paths = new Set(people.map((p) => p.file.path));
  const liege = (p) => K.page(dv, p.answers_to);
  const roots = people.filter((p) => !liege(p) || !paths.has(liege(p).file.path));
  const root = K.el("ul", "am-answers", dv.container);
  const seen = new Set();
  const add = (p, into) => {
    if (seen.has(p.file.path)) return;
    seen.add(p.file.path);
    const li = K.el("li", window.amMap.mood(K, p).trim(), into);
    K.el("span", "am-map-glyph", li, (window.amMap.GLYPH[p.type] || "•") + " ");
    K.link(dv, p.file.path, p.file.name, li);
    const outside = liege(p) && !paths.has(liege(p).file.path) ? liege(p) : null;
    if (p.ruler) K.el("span", "am-card-note", li, ` · ${p.ruler}`);
    if (outside) K.el("span", "am-card-note", li, ` · answers to ${outside.file.name}, beyond the region`);
    const under = people.filter((q) => liege(q)?.file.path === p.file.path);
    if (under.length) {
      const ul = K.el("ul", null, li);
      for (const q of under) add(q, ul);
    }
  };
  for (const p of roots) add(p, root);
}
