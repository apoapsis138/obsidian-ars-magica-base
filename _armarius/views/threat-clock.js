// Threat clocks: every Threat story still being told (story_kind: Threat),
// most advanced first, for the Desk and season notes. Each shows one of
// Armarius's numbered dials (the storyguide's blue side, in the present
// season's colours) with a mark per stage, filled once its stage is reached.
// A story's own page draws its stages with _armarius/views/story instead.
await dv.view("_armarius/views/_kit");
await dv.view("_armarius/views/kinds");
const K = window.amKit;
const KINDS = window.amKinds;
const now = K.sagaNow(dv);
const opts = input || {};

const reached = (t) => K.arr(t.stages).filter((s) => s && s.outcome).length;
const threats = dv.pages('-"_examples" AND -"_templates"')
  .where((t) => t.type === "story" && t.story_kind === "Threat" && t.status !== KINDS.DONE)
  .array()
  .sort((a, b) => reached(b) / Math.max(1, K.arr(b.stages).length) - reached(a) / Math.max(1, K.arr(a.stages).length));

const root = K.el("div", "am-clocks", dv.container);
if (!threats.length) K.el("div", "am-card-note", root, "No threats being told.");
for (const t of threats.slice(0, opts.limit || threats.length)) {
  const stages = K.arr(t.stages).filter(Boolean);
  const n = reached(t);
  const row = K.el("div", "am-clock is-compact", root);
  await K.dial(dv, "second", now.season, n, row, "am-clock-dial");
  const info = K.el("div", "am-clock-info", row);
  K.link(dv, t.file.path, t.file.name, K.el("div", "am-clock-name", info));
  const marks = K.el("div", "am-clock-marks", info);
  stages.forEach((s) => K.el("span", "am-clock-mark" + (s.outcome ? " is-done" : ""), marks, s.outcome ? "◆" : "◇"));
  const next = stages.find((s) => !s.outcome);
  K.el("div", "am-clock-note", info, next ? `Next: ${next.title || "a stage"}` : "Every stage reached");
  const lead = K.page(dv, t.lead), where = K.page(dv, t.where);
  const who = [lead ? lead.file.name : t.lead, where ? where.file.name : null].filter(Boolean).join(" · ");
  if (who) K.el("div", "am-clock-note", info, who);
}
