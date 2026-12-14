const relationshipTypes = [
  {field: "covenant_allies", label: "Alliance", color: "4"},
  {field: "covenant_rivals", label: "Rivalry", color: "1"},
  {field: "covenant_trade_partners", label: "Trade", color: "5"},
];
const covenants = dv.pages()
  .where(page => page.type === "covenant" && !/^_(examples|templates)\//.test(page.file.path))
  .sort(page => page.file.name)
  .array();
if (!covenants.length) {
  dv.paragraph("Create a covenant with the Covenant template to start the map.");
  return;
}

const width = 340;
const height = 220;
const radius = Math.max(width, covenants.length * 74);
const nodes = covenants.map(({file}, index) => {
  const angle = 2 * Math.PI * index / covenants.length;
  return {
    id: "covenant-" + index, type: "file", file: file.path,
    x: Math.round(radius * Math.cos(angle)), y: Math.round(radius * Math.sin(angle)),
    width, height,
  };
});
const indices = new Map(nodes.map((node, index) => [node.file, index]));
const ties = new Map();
const unresolved = [];
for (const [source, covenant] of covenants.entries()) {
  for (const type of relationshipTypes) {
    for (const link of dv.array(covenant[type.field] ?? [])) {
      const target = link?.path
        ? indices.get(app.metadataCache.getFirstLinkpathDest(link.path, covenant.file.path)?.path)
        : undefined;
      if (target === undefined || target === source) {
        unresolved.push(covenant.file.name + " · " + type.field + " · " + String(link));
        continue;
      }
      const a = Math.min(source, target);
      const b = Math.max(source, target);
      const key = a + "-" + b;
      if (!ties.has(key)) ties.set(key, {a, b, types: new Set()});
      ties.get(key).types.add(type);
    }
  }
}

const edges = [...ties].map(([key, {a, b, types}]) => {
  const from = nodes[a];
  const to = nodes[b];
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const [fromSide, toSide] = Math.abs(dx) / width >= Math.abs(dy) / height
    ? (dx > 0 ? ["right", "left"] : ["left", "right"])
    : (dy > 0 ? ["bottom", "top"] : ["top", "bottom"]);
  const labels = relationshipTypes.filter(type => types.has(type));
  return {
    id: "tie-" + key, fromNode: from.id, toNode: to.id, fromSide, toSide,
    fromEnd: "none", toEnd: "none", label: labels.map(type => type.label).join(" · "),
    color: labels.length === 1 ? labels[0].color : undefined,
  };
});

if (ties.size) {
  dv.table(["Covenant", "Relationship", "Covenant"], [...ties.values()].map(({a, b, types}) => [
    covenants[a].file.link, [...types].map(type => type.label).join(" · "), covenants[b].file.link,
  ]));
} else {
  dv.paragraph("Add a covenant link under Allies, Rivals, or Trade Partners to draw an edge.");
}
if (unresolved.length) {
  dv.paragraph("Check these links to active covenant notes:");
  dv.list(unresolved);
}

const button = dv.container.createEl("button", {text: "Create Covenant Relations Canvas"});
const status = dv.container.createEl("p", {attr: {role: "status"}});
button.addEventListener("click", async () => {
  button.disabled = true;
  try {
    const base = dv.current().file.folder + "/Covenant Relations";
    let path = base + ".canvas";
    for (let version = 2; app.vault.getAbstractFileByPath(path); version++) {
      path = base + " " + version + ".canvas";
    }
    const canvas = await app.vault.create(path, JSON.stringify({nodes, edges}, null, 2));
    status.textContent = "Created " + canvas.name;
    await app.workspace.getLeaf("tab").openFile(canvas);
  } catch (error) {
    status.textContent = String(error);
  } finally {
    button.disabled = false;
  }
});
