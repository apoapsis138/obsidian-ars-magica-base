// Neighbour: one neighbour's sheet, drawn from its properties by its kind
// (_armarius/views/kinds). Called with {part}:
//   "facts"       its kind's facts, for the infobox
//   "standing"    its attitude toward each covenant, and the favours owed
//   "connections" where it lies, whom it answers to, who answers to it,
//                 and what it is linked with
// Every part draws nothing when there is nothing to show.
await dv.view("_armarius/views/_kit");
await dv.view("_armarius/views/kinds");
const K = window.amKit;
const KINDS = window.amKinds;
const me = dv.current();
const part = (input && input.part) || "facts";
const kind = KINDS.neighbour(me.type);

// A property's value as text or links, into `parent`.
function value(v, how, parent) {
  const items = how === "list" ? K.arr(v) : [v];
  items.forEach((x, i) => {
    if (i) parent.append(", ");
    const pg = x && (x.path || /^\[\[/.test(String(x))) ? K.page(dv, x) : null;
    if (pg) K.link(dv, pg.file.path, pg.file.name, parent);
    else parent.append(x && x.path ? x.path.split("/").pop().replace(/\.md$/, "") : String(x));
  });
}
const blank = (v) => v == null || v === "" || (Array.isArray(v) && !v.length);

if (part === "facts") {
  if (!kind) return;
  const box = K.el("div", "am-facts", dv.container);
  const head = K.el("div", "am-facts-kind", box, kind.name);
  if (me.detail) K.el("span", "am-badge", head, me.detail);
  if (me.hidden === true) K.el("span", "am-badge is-secret", head, "Hidden from the troupe");
  const facts = [...kind.facts];
  // A church's aura follows from its kind unless one is written.
  const shown = { ...me };
  if (me.type === "church" && blank(me.aura) && KINDS.CHURCH_AURA[me.church]) shown.aura = `${KINDS.CHURCH_AURA[me.church]} (from its kind)`;
  const region = K.regionOf(dv, me);
  const lies = K.page(dv, me.within);
  if (region && region.file.path !== me.file.path && region.file.path !== lies?.file.path) facts.push(["__region", "Region", "link"]), shown.__region = `[[${region.file.name}]]`;
  for (const [key, label, how] of facts) {
    if (blank(shown[key])) continue;
    const row = K.el("div", "am-fact", box);
    K.el("span", "am-fact-label", row, label);
    value(shown[key], how, K.el("span", "am-fact-value", row));
  }
}

if (part === "standing") {
  const attitudes = K.arr(me.attitudes).filter((a) => a && a.covenant);
  const favours = K.arr(me.favours).filter((f) => f && f.what);
  if (!attitudes.length && !favours.length) {
    if (kind && kind.attitude) K.el("div", "am-card-note", dv.container, "No attitudes or favours written yet: add them under `attitudes` and `favours`.");
    return;
  }
  const root = K.el("div", "am-standing", dv.container);
  for (const a of attitudes) {
    const score = K.attitudeScore(a);
    const box = K.el("div", "am-attitude", root);
    const top = K.el("div", "am-attitude-head", box);
    value(a.covenant, "link", K.el("span", "am-attitude-who", top));
    const meter = K.el("span", "am-meter", top);
    meter.title = `${score > 0 ? "+" : ""}${score}`;
    for (let i = -3; i <= 3; i++) {
      const cell = K.el("span", "am-meter-cell" + (i === 0 ? " is-zero" : ""), meter);
      if (i === score) cell.classList.add("is-on", score < 0 ? "is-ill" : score > 0 ? "is-well" : "is-even");
    }
    K.el("span", "am-attitude-word", top, `${K.attitudeWord(score)} (${score > 0 ? "+" : ""}${score})`);
    const reasons = K.arr(a.reasons);
    if (reasons.length) {
      const list = K.el("ul", "am-reasons", box);
      if (K.num(a.start)) K.el("li", "am-card-note", list, `Began at ${a.start > 0 ? "+" : ""}${a.start}`);
      for (const r of reasons) {
        const li = K.el("li", null, list);
        const by = K.num(r.by) || 0;
        K.el("span", "am-reason-by " + (by < 0 ? "is-ill" : "is-well"), li, `${by > 0 ? "+" : ""}${by}`);
        if (r.when) K.el("span", "am-card-note", li, ` ${r.when}: `);
        li.append(r.why || "");
      }
    }
  }
  if (favours.length) {
    K.el("div", "am-ab-title", root, "Favours and Debts");
    const table = K.el("table", "am-favours", root);
    const hr = K.el("tr", null, K.el("thead", null, table));
    for (const h of ["Owed by", "Owed to", "Favour", "Since", "Repaid"]) K.el("th", null, hr, h);
    const body = K.el("tbody", null, table);
    for (const f of [...favours].sort((x, y) => (x.repaid ? 1 : 0) - (y.repaid ? 1 : 0))) {
      const tr = K.el("tr", f.repaid ? "is-repaid" : null, body);
      value(f.owed_by || "", "link", K.el("td", null, tr));
      value(f.owed_to || "", "link", K.el("td", null, tr));
      K.el("td", null, tr, f.what);
      K.el("td", null, tr, f.since || "");
      K.el("td", null, tr, f.repaid || "open");
    }
  }
}

if (part === "connections") {
  const path = me.file.path;
  const pointsHere = (v) => K.arr(v).some((l) => K.page(dv, l)?.file.path === path);
  const lies = K.liesIn(dv, me);
  const liege = [];
  for (let at = K.page(dv, me.answers_to), seen = new Set([path]); at && !seen.has(at.file.path); at = K.page(dv, at.answers_to)) {
    seen.add(at.file.path);
    liege.push(at);
  }
  const all = dv.pages('-"_examples" AND -"_templates"');
  const vassals = all.where((p) => pointsHere(p.answers_to)).sort((p) => p.file.name).array();
  const linked = K.arr(me.links).filter((l) => l && l.to);
  const linkedBack = all.where((p) => K.arr(p.links).some((l) => l && pointsHere(l.to))).array();
  if (!lies.length && !liege.length && !vassals.length && !linked.length && !linkedBack.length) return;

  const root = K.el("div", "am-connections", dv.container);
  const chain = (title, pages) => {
    if (!pages.length) return;
    const row = K.el("div", "am-chain", root);
    K.el("span", "am-fact-label", row, title);
    pages.forEach((p, i) => {
      if (i) K.el("span", "am-chain-sep", row, "›");
      K.link(dv, p.file.path, p.file.name, row);
    });
  };
  chain("Lies in", lies);
  chain("Answers to", liege);
  if (vassals.length) {
    const row = K.el("div", "am-chain", root);
    K.el("span", "am-fact-label", row, "Answering to them");
    vassals.forEach((p, i) => {
      if (i) row.append(", ");
      K.link(dv, p.file.path, p.file.name, row);
      const k = KINDS.neighbour(p.type);
      if (k) K.el("span", "am-card-note", row, ` (${k.name.toLowerCase()})`);
    });
  }
  if (linked.length || linkedBack.length) {
    const list = K.el("ul", "am-links", root);
    for (const l of linked) {
      const li = K.el("li", null, list);
      value(l.to, "link", li);
      if (l.how) K.el("span", "am-card-note", li, ` · ${l.how}`);
    }
    for (const p of linkedBack) {
      if (linked.some((l) => K.page(dv, l.to)?.file.path === p.file.path)) continue;
      const li = K.el("li", null, list);
      K.link(dv, p.file.path, p.file.name, li);
      const how = K.arr(p.links).find((l) => pointsHere(l.to))?.how;
      K.el("span", "am-card-note", li, ` · ${how ? how + ", " : ""}from their side`);
    }
  }
}
