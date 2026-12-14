// Arts: the fifteen Hermetic Arts as gilt bars, each with its symbol.
// Reads `arts` (cr..vi: score) and, if present, `puissant_arts` (list of keys).
await dv.view("_armarius/views/_kit");
const K = window.amKit;
const p = dv.current();
const arts = p.arts || {};
const puissant = K.arr(p.puissant_arts).map(String);
const scores = [...K.TECHNIQUES, ...K.FORMS].map(([k]) => K.num(arts[k]) || 0);
const top = Math.max(15, ...scores);
const root = K.el("div", "am-arts", dv.container);

for (const [title, group] of [["Techniques", K.TECHNIQUES], ["Forms", K.FORMS]]) {
  const box = K.el("div", "am-arts-group", root);
  K.el("div", "am-arts-title", box, title);
  for (const [key, name, file] of group) {
    const score = K.num(arts[key]) || 0;
    const row = K.el("div", "am-art" + (score === 0 ? " is-zero" : ""), box);
    await K.symbol(dv, "arts", file, row, "am-art-symbol");
    K.el("span", "am-art-name", row, name);
    const track = K.el("span", "am-art-track", row);
    const bar = K.el("span", "am-art-bar", track);
    bar.style.width = `${Math.round((score / top) * 100)}%`;
    const val = K.el("span", "am-art-score", row, String(score));
    if (puissant.includes(key)) { val.textContent += "+3"; val.title = "Puissant: +3 in every total"; row.classList.add("is-puissant"); }
  }
}
