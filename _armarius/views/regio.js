// Regio: a place's levels drawn as a stack, from the mundane ground up,
// each with its realm and aura. Reads `realm`, `aura` and `regio_levels`
// (list of {name, realm, aura}).
await dv.view("_armarius/views/_kit");
const K = window.amKit;
const p = dv.current();
const levels = K.arr(p.regio_levels);
if (!levels.length) return;
const root = K.el("div", "am-regio", dv.container);
const all = [{ name: "The mundane site", realm: p.realm, aura: p.aura }, ...levels];
const most = Math.max(1, ...all.map((l) => K.num(l.aura) || 0));
[...all].reverse().forEach((l, i) => {
  const depth = all.length - 1 - i;
  const band = K.el("div", "am-regio-band " + K.realmClass(l.realm), root);
  band.style.setProperty("--am-strength", String((K.num(l.aura) || 0) / most));
  K.el("span", "am-regio-depth", band, depth === 0 ? "ground" : `level ${depth}`);
  K.el("span", "am-regio-name", band, l.name);
  K.el("span", "am-regio-aura", band, l.aura ? `${l.realm || ""} ${l.aura}`.trim() : "aura not known");
});
