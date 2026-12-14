// Abilities: each Ability with Armarius's mark, its score and specialty,
// grouped under the category's emblem. Reads `abilities` ({name: score}),
// `specialties` ({name: specialty}) and `puissant_abilities` (names);
// marks and categories come from _armarius/art/abilities.json, which the
// sync writes from Armarius's art export.
await dv.view("_armarius/views/_kit");
const K = window.amKit;
const p = dv.current();
const scores = p.abilities || {};
const names = Object.keys(scores);
if (!names.length) return;
const specs = p.specialties || {};
const puissant = K.arr(p.puissant_abilities).map((x) => String(x).toLowerCase());
const index = await K.abilityIndex(dv);
const ORDER = ["General", "Academic", "Arcane", "Martial", "Supernatural", "Hedge Art", "Other"];
const groups = new Map();
for (const name of names) {
  const hit = K.findAbility(index, name);
  const cat = (hit && hit.category) || "Other";
  if (!groups.has(cat)) groups.set(cat, []);
  groups.get(cat).push({ name, score: K.num(scores[name]) || 0, mark: hit && hit.mark, spec: specs[name] });
}
const root = K.el("div", "am-abilities", dv.container);
for (const cat of [...groups.keys()].sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b))) {
  const box = K.el("div", "am-ab-group", root);
  const head = K.el("div", "am-ab-title", box);
  const catFile = cat.toLowerCase().replace(/\s+/g, "-");
  await K.symbol(dv, "ability-categories", catFile, head, "am-ab-cat");
  K.el("span", null, head, cat);
  for (const a of groups.get(cat).sort((x, y) => y.score - x.score || x.name.localeCompare(y.name))) {
    const row = K.el("div", "am-ab" + (a.score === 0 ? " is-zero" : ""), box);
    if (a.mark) await K.symbol(dv, "abilities", a.mark, row, "am-ab-mark");
    else K.el("span", "am-symbol am-ab-mark is-blank", row);
    const label = K.el("span", "am-ab-name", row, a.name);
    if (a.spec) K.el("span", "am-ab-spec", label, ` (${a.spec})`);
    const val = K.el("span", "am-ab-score", row, String(a.score));
    if (puissant.includes(a.name.toLowerCase())) { val.textContent += "+2"; val.title = "Puissant: +2 whenever used"; }
  }
}
