// Heraldry: a shield drawn from the note's `arms` property
// ({field, division, second, charge, charge_tincture, count, motto}), using
// Armarius's drawn charges where it has one.
await dv.view("_armarius/views/_kit");
const K = window.amKit;
const me = dv.current();
const arms = me.arms;
if (!arms || !arms.field) return;
const root = K.el("div", "am-arms", dv.container);

// Armarius's own drawing of these arms, when its art export has one.
const [recKind, recId] = String(me.armarius_id || "").split(":");
const drawn = recKind && recId ? await K.drawing(dv, `arms/${recKind}/${recId}.svg`) : null;
if (drawn) {
  const holder = K.el("div", "am-shield am-shield-drawn", root);
  holder.innerHTML = drawn.replace(/<\?xml.*?\?>/s, "").replace(/<!--.*?-->/gs, "");
  if (arms.motto) K.el("div", "am-motto", root, arms.motto);
  return;
}

// Otherwise a simplified shield drawn here from the arms data.
const NS = "http://www.w3.org/2000/svg";
const tint = (t) => K.TINCTURES[String(t || "").toLowerCase()] || "#999";
const svg = document.createElementNS(NS, "svg");
svg.setAttribute("viewBox", "0 0 100 120");
svg.setAttribute("class", "am-shield");
root.appendChild(svg);
const SHIELD = "M5 5 H95 V55 C95 90 70 108 50 116 C30 108 5 90 5 55 Z";
const id = "am-shield-" + Math.random().toString(36).slice(2);
svg.innerHTML = `<defs><clipPath id="${id}"><path d="${SHIELD}"/></clipPath></defs>`;
const g = document.createElementNS(NS, "g");
g.setAttribute("clip-path", `url(#${id})`);
svg.appendChild(g);
const rect = (x, y, w, h, fill) => {
  const r = document.createElementNS(NS, "rect");
  Object.entries({ x, y, width: w, height: h, fill }).forEach(([k, v]) => r.setAttribute(k, v));
  g.appendChild(r);
};
rect(0, 0, 100, 120, tint(arms.field));
const div = String(arms.division || "Plain").toLowerCase();
const second = tint(arms.second);
if (div === "per pale") rect(50, 0, 50, 120, second);
else if (div === "per fess") rect(0, 55, 100, 65, second);
else if (div === "quarterly") { rect(50, 0, 50, 55, second); rect(0, 55, 50, 65, second); }
else if (div === "per bend") { const t = document.createElementNS(NS, "path"); t.setAttribute("d", "M0 0 L100 120 L0 120 Z"); t.setAttribute("fill", second); g.appendChild(t); }

const charge = String(arms.charge || "").toLowerCase().replace(/\s+/g, "-");
const count = Math.max(1, Math.min(3, K.num(arms.count) || 1));
const spots = count === 1 ? [[50, 56, 56]] : count === 2 ? [[30, 50, 34], [70, 50, 34]] : [[28, 35, 28], [72, 35, 28], [50, 78, 28]];
if (charge) {
  let text = "";
  try { text = await dv.app.vault.adapter.read(`_armarius/art/charges/${charge}.svg`); } catch (e) { text = ""; }
  for (const [cx, cy, size] of spots) {
    if (text) {
      const inner = new DOMParser().parseFromString(text, "image/svg+xml").documentElement;
      const vb = (inner.getAttribute("viewBox") || "0 0 100 100").split(/\s+/).map(Number);
      const s = size / Math.max(vb[2], vb[3]);
      const wrap = document.createElementNS(NS, "g");
      wrap.setAttribute("transform", `translate(${cx - (vb[2] * s) / 2} ${cy - (vb[3] * s) / 2}) scale(${s})`);
      wrap.setAttribute("color", tint(arms.charge_tincture));
      wrap.setAttribute("fill", tint(arms.charge_tincture));
      for (const node of Array.from(inner.childNodes)) wrap.appendChild(document.importNode(node, true));
      g.appendChild(wrap);
    } else {
      // A charge Armarius doesn't draw: a roundel in its tincture, named below.
      const c = document.createElementNS(NS, "circle");
      c.setAttribute("cx", cx); c.setAttribute("cy", cy); c.setAttribute("r", String(size / 3.2));
      c.setAttribute("fill", tint(arms.charge_tincture));
      g.appendChild(c);
    }
  }
}
const edge = document.createElementNS(NS, "path");
edge.setAttribute("d", SHIELD);
edge.setAttribute("class", "am-shield-edge");
svg.appendChild(edge);
if (arms.motto) K.el("div", "am-motto", root, arms.motto);
