// Symbol: one Armarius symbol, large, for a House or an Art.
// Called as dv.view("_armarius/views/symbol", {kind: "houses", name: "bonisagus"}).
await dv.view("_armarius/views/_kit");
const K = window.amKit;
const { kind, name } = input || {};
if (kind && name) await K.symbol(dv, kind, name, K.el("div", "am-big-symbol", dv.container));
