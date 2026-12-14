// Bookshelf: a covenant's library as leather spines, one shelf for each kind
// of book (Summae, Tractatus, Laboratory texts, Other), the Arts in their
// canonical order and Abilities after them, A to Z. Each shelf wraps onto as
// many shelves as it needs. The covenant's `library_view` property (set by
// the Shelf / Table switch) chooses shelf or table; with none set, the default
// is Style Settings > Armarius embellishments > Library view.
await dv.view("_armarius/views/_kit");
const K = window.amKit;
const p = dv.current();
const fallback = getComputedStyle(document.body).getPropertyValue("--am-library-default").trim().replace(/["']/g, "") || "shelf";
const view = String(p.library_view || fallback).toLowerCase();
const books = dv.pages().where((b) => b.type === "book" && b.owner && b.owner.path === p.file.path).array();
if (!books.length) { K.el("div", "am-card-note", dv.container, "No books recorded in this library."); return; }

const ARTS = ["Creo", "Intellego", "Muto", "Perdo", "Rego", "Animal", "Aquam", "Auram", "Corpus",
              "Herbam", "Ignem", "Imaginem", "Mentem", "Terram", "Vim"];
const order = (b) => {
  const i = ARTS.indexOf(String(b.subject || ""));
  return (i >= 0 ? String(i).padStart(2, "0") : "z" + String(b.subject || "")) + b.file.name;
};
const kindOf = (b) => String(b.book_type || "");
const SHELVES = [
  ["Summae", (k) => k.includes("Summa"), "summa"],
  ["Tractatus", (k) => k === "Tractatus", "tract"],
  ["Laboratory texts", (k) => k === "Lab Text", "labtext"],
  ["Other books", (k) => !k.includes("Summa") && k !== "Tractatus" && k !== "Lab Text", "tract"],
];

if (view === "table") {
  const sorted = [...books].sort((a, b) => (kindOf(a) + order(a)).localeCompare(kindOf(b) + order(b)));
  dv.table(["Book", "Kind", "Subject", "Level", "Quality"],
    sorted.map((b) => [b.file.link, b.book_type, b.subject, b.level ?? "", b.quality ?? ""]));
  return;
}

const root = K.el("div", "am-case", dv.container);
let n = 0;
for (const [label, test, leather] of SHELVES) {
  const mine = books.filter((b) => test(kindOf(b))).sort((a, b) => order(a).localeCompare(order(b)));
  if (!mine.length) continue;
  const shelf = K.el("section", null, root);
  const head = K.el("div", "am-case-name", shelf, label);
  K.el("span", null, head, `${mine.length} ${mine.length === 1 ? "volume" : "volumes"}`);
  const rows = K.el("div", "am-shelfrows", shelf);
  for (const b of mine) {
    const slot = K.el("div", "am-slot", rows);
    const kind = kindOf(b);
    const a = K.link(dv, b.file.path, "", slot);
    a.className = "am-book " + leather;
    a.style.setProperty("--h", (176 + ((n++ * 37) % 48)) + "px");
    a.style.setProperty("--w", (kind.includes("Summa") ? 40 : kind === "Tractatus" ? 30 : 26) + "px");
    a.title = `${b.file.name} (${kind}${b.subject ? ", " + b.subject : ""}${b.level ? ", level " + b.level : ""}${b.quality ? ", Quality " + b.quality : ""})`;
    K.el("span", null, a, b.file.name.replace(/^Lab Text - /, ""));
  }
}
