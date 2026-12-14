// Story: a tale, a threat or an opportunity (story_kinds.KINDS), drawn from
// its properties. Called with {part}:
//   "facts"   its kind, lead, movement and state, for the infobox
//   "stages"  where it stands, and each stage with what follows it
// A stage is {title, clues, when, at, outcome, <kind's outcome fields>};
// a stage with an `outcome` has been reached.
await dv.view("_armarius/views/_kit");
await dv.view("_armarius/views/kinds");
const K = window.amKit;
const KINDS = window.amKinds;
const me = dv.current();
const part = (input && input.part) || "stages";
const kindName = KINDS.STORIES[me.story_kind] ? me.story_kind : "Tale";
const kind = KINDS.story(kindName);
const movement = me.movement || KINDS.MOVEMENTS[0];
const stages = K.arr(me.stages).filter(Boolean);
const now = K.sagaNow(dv);

function put(v, parent) {
  const pg = v && (v.path || /^\[\[/.test(String(v))) ? K.page(dv, v) : null;
  if (pg) K.link(dv, pg.file.path, pg.file.name, parent);
  else parent.append(String(v));
}

if (part === "facts") {
  const box = K.el("div", "am-facts", dv.container);
  const head = K.el("div", "am-facts-kind", box, kindName);
  K.el("span", "am-badge is-" + kindName.toLowerCase(), head, kind.blurb);
  const region = K.page(dv, me.where) ? K.regionOf(dv, K.page(dv, me.where)) || K.page(dv, me.where) : null;
  const rows = [
    [kind.lead, me.lead], ["State", me.status], ["Moves", movement],
    ["Covenant", me.covenant], ["Where", me.where],
    ["Region", region && region.file.path !== K.page(dv, me.where)?.file.path ? `[[${region.file.name}]]` : null],
    ["Raised", me.raised],
  ];
  if (movement === "Along a track" || movement === "By an omen count") rows.push(["Position", me.position ?? 0]);
  if (movement === "By dates" && K.num(me.delay)) rows.push(["Delayed by", `${me.delay} season(s)`]);
  for (const [label, v] of rows) {
    if (v == null || v === "") continue;
    const row = K.el("div", "am-fact", box);
    K.el("span", "am-fact-label", row, label);
    put(v, K.el("span", "am-fact-value", row));
  }
}

if (part === "stages") {
  const root = K.el("div", "am-story", dv.container);
  if (!stages.length) {
    K.el("div", "am-card-note", root, "No stages yet: list them under `stages`, each with a `title`, its `clues` and what follows it.");
    return;
  }
  const reached = stages.filter((s) => s.outcome).length;
  const nextIdx = stages.findIndex((s) => !s.outcome);

  // Where it stands, by how it moves.
  const head = K.el("div", "am-clock", root);
  let dialN = reached, note = `Stage ${reached} of ${stages.length} reached`;
  if (movement === "Along a track" || movement === "By an omen count") {
    dialN = K.num(me.position) || 0;
    const next = stages[nextIdx];
    note = `${movement === "By an omen count" ? "Omens" : "Track"} at ${dialN}` +
      (next && K.num(next.at) != null ? `; the next stage comes at ${next.at}` : "");
  } else if (movement === "By dates") {
    const next = stages[nextIdx];
    const due = next ? K.seasonOf(next.when) : null;
    const today = K.seasonIndex(now.year, now.season);
    if (due != null && today != null) {
      const d = due + (K.num(me.delay) || 0) - today;
      note += d < 0 ? `; the next stage is overdue by ${-d} season(s)` : d === 0 ? "; the next stage comes this season" : `; the next stage comes in ${d} season(s)`;
    }
  }
  if (me.status === KINDS.DONE) note += "; the story is told";
  await K.dial(dv, "second", now.season, dialN, head, "am-clock-dial");
  const info = K.el("div", "am-clock-info", head);
  const marks = K.el("div", "am-clock-marks", info);
  stages.forEach((s) => K.el("span", "am-clock-mark" + (s.outcome ? " is-done" : ""), marks, s.outcome ? "◆" : "◇"));
  K.el("div", "am-clock-note", info, note);

  // Each stage, with what follows it under each of its kind's outcomes.
  const list = K.el("ol", "am-stages", root);
  stages.forEach((s, i) => {
    const li = K.el("li", "am-stage" + (s.outcome ? " is-reached" : "") + (i === nextIdx ? " is-next" : ""), list);
    const top = K.el("div", "am-stage-head", li);
    K.el("span", "am-stage-title", top, s.title || `Stage ${i + 1}`);
    const when = [s.when, K.num(s.at) != null ? `at ${s.at}` : null].filter(Boolean).join(" · ");
    if (when) K.el("span", "am-card-note", top, ` ${when}`);
    if (s.outcome) K.el("span", "am-badge", top, s.outcome);
    else if (i === nextIdx) K.el("span", "am-badge is-next", top, "next");
    if (s.clues) {
      const c = K.el("div", "am-stage-line", li);
      K.el("span", "am-fact-label", c, "Clues");
      c.append(s.clues);
    }
    for (const [outcome, key, label] of kind.outcomes) {
      if (!s[key]) continue;
      const c = K.el("div", "am-stage-line" + (s.outcome === outcome ? " is-chosen" : ""), li);
      K.el("span", "am-fact-label", c, label);
      c.append(s[key]);
    }
  });
}
