// Proxies: each covenant's votes at Tribunal as bars, coloured by gild.
// Reads the Tribunal note's `proxies` ({covenant name: votes}) and every gild
// note's `members` (links to covenants).
await dv.view("_armarius/views/_kit");
const K = window.amKit;
const p = dv.current();
const proxies = p.proxies || {};
const names = Object.keys(proxies);
if (!names.length) return;
const gilds = dv.pages().where((g) => g.type === "gild" && g.tribunal && g.tribunal.path === p.file.path).array();
const gildOf = (cov) => cov ? gilds.filter((g) => K.arr(g.members).some((m) => m && m.path === cov.file.path)).map((g) => g.file.name.split(" (")[0]) : [];
const total = names.reduce((t, n) => t + (K.num(proxies[n]) || 0), 0);
const most = Math.max(1, ...names.map((n) => K.num(proxies[n]) || 0));
const root = K.el("div", "am-proxies", dv.container);
K.el("div", "am-proxies-total", root, `${total} votes held by covenants`);
for (const name of names.sort((a, b) => (proxies[b] || 0) - (proxies[a] || 0))) {
  const row = K.el("div", "am-proxy", root);
  const cov = dv.pages().where((c) => c.type === "covenant" && c.file.name.split(" (")[0] === name).first();
  if (cov) K.link(dv, cov.file.path, name, K.el("span", "am-proxy-name", row));
  else K.el("span", "am-proxy-name", row, name);
  const track = K.el("span", "am-proxy-track", row);
  K.el("span", "am-proxy-bar", track).style.width = `${(proxies[name] / most) * 100}%`;
  K.el("span", "am-proxy-votes", row, String(proxies[name]));
  const g = gildOf(cov);
  K.el("span", "am-proxy-gild", row, g.join(", "));
}
