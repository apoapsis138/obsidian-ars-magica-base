const { Plugin } = require("obsidian");

const chartViewType = "canvas-roots-family-chart";
const covenantCanvas = /^Codex\/Covenant Relations(?: \d+)?\.canvas$/;

module.exports = class ArmariusChartThemes extends Plugin {
  onload() {
    this.charts = new Map();
    this.canvases = new Set();
    const sync = () => this.syncViews();
    this.registerEvent(this.app.workspace.on("layout-change", sync));
    this.registerEvent(this.app.workspace.on("file-open", sync));
    this.registerEvent(this.app.metadataCache.on("changed", sync));
    this.app.workspace.onLayoutReady(() => {
      if (this.charts) sync();
    });
  }

  syncViews() {
    const workspace = this.app.workspace;
    const views = new Set(workspace.getLeavesOfType(chartViewType).map(leaf => leaf.view));

    for (const [view, entry] of this.charts) {
      if (views.has(view)) continue;
      this.releaseChart(entry);
      this.charts.delete(view);
    }

    for (const view of views) {
      if (!this.charts.has(view)) {
        const element = view.contentEl;
        const Observer = element.ownerDocument.defaultView.MutationObserver;
        const entry = { element, house: null, observer: new Observer(() => this.syncChart(view)) };
        this.charts.set(view, entry);
        element.classList.add("armarius-lineage-chart");
        // Charted Roots can change the root and rebuild its chart without switching workspace leaves.
        entry.observer.observe(element, { childList: true, subtree: true });
      }
      this.syncChart(view);
    }

    const canvases = new Set(workspace.getLeavesOfType("canvas")
      .map(leaf => leaf.view)
      .filter(view => covenantCanvas.test(view.file?.path ?? ""))
      .map(view => view.contentEl));
    for (const element of this.canvases) {
      if (!canvases.has(element)) element.classList.remove("armarius-covenant-canvas");
    }
    for (const element of canvases) element.classList.add("armarius-covenant-canvas");
    this.canvases = canvases;
  }

  syncChart(view) {
    const entry = this.charts?.get(view);
    if (!entry) return;

    const rootId = view.getState().rootPersonId;
    const roots = this.app.plugins.getPlugin("charted-roots");
    const file = rootId && roots?.personIndex?.getFileByCrId(rootId);
    const frontmatter = file && this.app.metadataCache.getFileCache(file)?.frontmatter;
    const value = frontmatter?.cssclasses;
    const classes = Array.isArray(value) ? value : typeof value === "string" ? value.split(/\s+/) : [];
    const house = classes.find(name => typeof name === "string" && /^am-theme-[a-z]+(?:-[a-z]+)*$/.test(name)) ?? null;

    if (house === entry.house) return;
    if (entry.house) entry.element.classList.remove(entry.house);
    if (house) entry.element.classList.add(house);
    entry.house = house;
  }

  releaseChart({ element, house, observer }) {
    observer.disconnect();
    element.classList.remove("armarius-lineage-chart");
    if (house) element.classList.remove(house);
  }

  onunload() {
    for (const entry of this.charts.values()) this.releaseChart(entry);
    this.charts = null;
    for (const element of this.canvases) element.classList.remove("armarius-covenant-canvas");
  }
};
