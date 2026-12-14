// The map of a region: each place a tile in its realm's colour, holding the
// places that lie in it, with everything else that lies there (lords, towns,
// covenants, creatures…) as small marks on it. Shared by the Region view and
// the Atlas. Start a view with
//   await dv.view("_armarius/views/_map");
// then call window.amMap.draw(dv, place, parent, {compact}).
if (!window.amMap || window.amMap.version !== 1) {
  const GLYPH = {
    lord: "♛", town: "⌂", church: "✝", university: "✎", faction: "⚑", custom: "❦",
    covenant: "✦", laboratory: "⚗", creature: "❧", magus: "☉", companion: "☉", grog: "☉",
    tribunal: "⚖", story: "❖",
  };
  window.amMap = {
    version: 1,
    GLYPH,
    // The best and worst attitude any covenant holds of `p`, as a class.
    mood(K, p) {
      const scores = K.arr(p.attitudes).filter((a) => a && a.covenant).map((a) => K.attitudeScore(a));
      if (!scores.length) return "";
      const lo = Math.min(...scores), hi = Math.max(...scores);
      return lo < 0 ? " is-ill" : hi > 0 ? " is-well" : " is-even";
    },
    async draw(dv, place, parent, opts = {}) {
      const K = window.amKit;
      const KINDS = window.amKinds;
      const everything = dv.pages('-"_examples" AND -"_templates"').where((p) => p.type && p.within).array();
      // What lies in a place: every note whose nearest place is it, so a
      // gild inside a town inside this place shows here too.
      const nearest = new Map(everything.map((p) => [p.file.path, K.liesIn(dv, p).find((x) => x.type === "place")]));
      const kids = (pl) => everything
        .filter((p) => nearest.get(p.file.path)?.file.path === pl.file.path)
        .sort((a, b) => (a.type === "place" ? 0 : 1) - (b.type === "place" ? 0 : 1) || a.file.name.localeCompare(b.file.name));
      const seen = new Set();
      const tile = (pl, into, depth) => {
        if (seen.has(pl.file.path)) return;
        seen.add(pl.file.path);
        const box = K.el("div", `am-map-place ${K.realmClass(pl.realm)}` + (pl.status === "Rumoured" ? " is-rumoured" : "") + (pl.hidden === true ? " is-rumoured" : "") + (depth === 0 ? " is-region" : ""), into);
        const head = K.el("div", "am-map-head", box);
        K.link(dv, pl.file.path, pl.file.name, head);
        const bits = [];
        if (pl.realm && pl.realm !== "Mundane") bits.push(`${pl.realm}${K.num(pl.aura) ? " " + pl.aura : ""}`);
        const levels = K.arr(pl.regio_levels).length;
        if (levels) bits.push(`regio ×${levels}`);
        if (pl.status && pl.status !== "Known") bits.push(pl.status.toLowerCase());
        if (bits.length) K.el("span", "am-map-note", head, bits.join(" · "));
        const inside = kids(pl);
        const marks = inside.filter((p) => p.type !== "place");
        if (marks.length) {
          const row = K.el("div", "am-map-marks", box);
          for (const p of marks) {
            const chip = K.el("span", "am-map-mark" + window.amMap.mood(K, p) + (p.hidden === true ? " is-secret" : ""), row);
            K.el("span", "am-map-glyph", chip, GLYPH[p.type] || "•");
            if (!opts.compact) K.link(dv, p.file.path, p.file.name, chip);
            chip.title = `${p.file.name} (${(KINDS.neighbour(p.type)?.name || p.type)})`;
            if (opts.compact) chip.addEventListener("click", () => dv.app.workspace.openLinkText(p.file.path, dv.currentFilePath, false));
          }
        }
        const sub = inside.filter((p) => p.type === "place");
        if (sub.length) {
          const grid = K.el("div", "am-map-inner", box);
          for (const p of sub) tile(p, grid, depth + 1);
        }
      };
      const root = K.el("div", "am-map" + (opts.compact ? " is-compact" : ""), parent);
      tile(place, root, 0);
      return root;
    },
  };
}
