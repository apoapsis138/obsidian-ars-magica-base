// Shared helpers for the Armarius widgets. Each view starts with
//   await dv.view("_armarius/views/_kit");
// and then uses window.amKit. Widgets only read note properties, so the same
// drawing can be rebuilt elsewhere (a published copy) from the same data.
if (!window.amKit || !window.amKit.liesIn) {
  const svgCache = new Map();
  const ART = "_armarius/art";

  const K = {
    TECHNIQUES: [["cr", "Creo", "creo"], ["in", "Intellego", "intellego"], ["mu", "Muto", "muto"],
                 ["pe", "Perdo", "perdo"], ["re", "Rego", "rego"]],
    FORMS: [["an", "Animal", "animal"], ["aq", "Aquam", "aquam"], ["au", "Auram", "auram"],
            ["co", "Corpus", "corpus"], ["he", "Herbam", "herbam"], ["ig", "Ignem", "ignem"],
            ["im", "Imaginem", "imaginem"], ["me", "Mentem", "mentem"], ["te", "Terram", "terram"],
            ["vi", "Vim", "vim"]],
    SEASONS: ["Spring", "Summer", "Autumn", "Winter"],
    TINCTURES: { or: "#d4af37", argent: "#f1ede4", gules: "#b3261e", azure: "#1e3f8a",
                 vert: "#2f7a55", sable: "#26211d", purpure: "#6e4a7e" },

    el(tag, cls, parent, text) {
      const e = document.createElement(tag);
      if (cls) e.className = cls;
      if (text !== undefined && text !== null) e.textContent = text;
      if (parent) parent.appendChild(e);
      return e;
    },
    num(v) { const n = Number(v); return Number.isFinite(n) ? n : null; },
    // A real-world date without its time: "Tuesday, 8 December 2026".
    day(v) {
      if (v == null || v === "") return "";
      const d = v.toFormat ? v : dv.luxon.DateTime.fromISO(String(v));
      return d.isValid ? d.toFormat("cccc, d LLLL yyyy") : String(v);
    },
    arr(v) { return v == null ? [] : Array.isArray(v) ? v : (v.array ? v.array() : [v]); },
    // An internal link that opens the note, as Obsidian's own links do.
    link(dv, target, text, parent) {
      const a = K.el("a", "internal-link", parent, text);
      const path = typeof target === "string" ? target : (target && target.path) || "";
      a.setAttribute("data-href", path);
      a.setAttribute("href", path);
      a.addEventListener("click", (ev) => { ev.preventDefault(); dv.app.workspace.openLinkText(path, dv.currentFilePath, false); });
      return a;
    },
    // An Armarius symbol (Art, House or heraldic charge) as inline SVG, so
    // it takes the colour of the text around it.
    async symbol(dv, kind, name, parent, cls) {
      const path = `${ART}/${kind}/${name}.svg`;
      let text = svgCache.get(path);
      if (text === undefined) {
        try { text = await dv.app.vault.adapter.read(path); } catch (e) { text = ""; }
        svgCache.set(path, text);
      }
      const span = K.el("span", "am-symbol " + (cls || ""), parent);
      if (text) span.innerHTML = K.ownIds(text.replace(/<!--.*?-->/gs, ""));
      return span;
    },
    // The saga's present: the note the sync writes as page:saga.
    sagaNow(dv) {
      const p = dv.pages('-"_examples"').where((p) => p.type === "saga" || p.armarius_id === "page:saga").first();
      return p ? { year: p.current_year, season: p.current_season, page: p } : { year: null, season: null };
    },
    // The note a link property points to (a link, "[[Name]]" or a name), or null.
    page(dv, v) {
      if (!v) return null;
      if (v.path) return dv.page(v.path) || null;
      const name = String(v).replace(/^\[\[|\]\]$/g, "").split("|")[0].trim();
      return name ? dv.page(name) || null : null;
    },
    // The places `p` lies in, nearest first, through each note's `within`
    // (places.lies_in). A loop in the links stops the walk.
    liesIn(dv, p) {
      const found = [], seen = new Set([p && p.file && p.file.path]);
      let at = K.page(dv, p && p.within);
      while (at && !seen.has(at.file.path)) {
        seen.add(at.file.path);
        found.push(at);
        at = K.page(dv, at.within);
      }
      return found;
    },
    // A region: a place that lies inside no other place (places.regions).
    isRegion(p) { return !!p && p.type === "place" && !p.within; },
    regionOf(dv, p) {
      const chain = K.liesIn(dv, p).filter((x) => x.type === "place");
      return chain.length ? chain[chain.length - 1] : (K.isRegion(p) ? p : null);
    },
    // Everything that lies in `place`, at any depth.
    within(dv, place) {
      const path = place.file.path;
      return dv.pages('-"_examples" AND -"_templates"')
        .where((p) => p.file.path !== path && K.liesIn(dv, p).some((x) => x.file.path === path))
        .array();
    },
    // An attitude's score: where it started and every reason since
    // (world.attitude_score), held between -3 and +3.
    attitudeScore(a) {
      const moved = K.arr(a && a.reasons).reduce((s, r) => s + (K.num(r.by) || 0), 0);
      return Math.max(-3, Math.min(3, (K.num(a && a.start) || 0) + moved));
    },
    attitudeWord(n) {
      return ["Hostile", "Unfriendly", "Wary", "Indifferent", "Well-disposed", "Friendly", "Devoted"][n + 3];
    },
    // A season as written ("Spring 1220") as a count of seasons, or null.
    seasonOf(text) {
      const m = /^(Spring|Summer|Autumn|Winter)\s+(\d+)$/.exec(String(text || "").trim());
      return m ? K.seasonIndex(m[2], m[1]) : null;
    },
    realmClass(realm) { return realm ? "am-realm-" + String(realm).toLowerCase() : ""; },
    // The Ability marks and categories, from the index the sync writes.
    async abilityIndex(dv) {
      if (K._abilities) return K._abilities;
      try { K._abilities = JSON.parse(await dv.app.vault.adapter.read(`${ART}/abilities.json`)); }
      catch (e) { K._abilities = {}; }
      return K._abilities;
    },
    // "Dead Language: Latin" has no mark of its own; Dead Language does.
    findAbility(index, name) {
      const n = String(name).toLowerCase().trim();
      return index[n] || index[n.split(":")[0].trim()] || index[n.replace(/\s*\(.*\)$/, "")] || null;
    },
    // A season as a count of seasons since year 0, so two dates subtract.
    seasonIndex(year, season) {
      const y = K.num(year), i = K.SEASONS.indexOf(String(season || ""));
      return y === null || i < 0 ? null : y * 4 + i;
    },
    // One of Armarius's numbered dials, in the colours of `season`: the gold
    // "first" side for what the troupe sees, the blue "second" side for the
    // storyguide's counts. Numbers above 10 show as 10.
    async dial(dv, side, season, n, parent, cls) {
      const s = String(season || "Spring").toLowerCase();
      const v = Math.max(0, Math.min(10, Math.round(K.num(n) || 0)));
      const svg = await K.drawing(dv, `number-dials/${side}/${s}-${v}.svg`);
      const span = K.el("span", "am-dial " + (cls || ""), parent);
      if (svg) span.innerHTML = svg.replace(/<!--.*?-->/gs, "");
      else span.textContent = String(n);
      span.title = String(n);
      return span;
    },
    // A whole Armarius drawing (a coat of arms, a season dial) as inline SVG,
    // or null when the export has no such file.
    async drawing(dv, path) {
      let text = svgCache.get(path);
      if (text === undefined) {
        try { text = await dv.app.vault.adapter.read(`${ART}/${path}`); } catch (e) { text = ""; }
        svgCache.set(path, text);
      }
      return text ? K.ownIds(text) : null;
    },
    // Give one copy of a drawing its own element ids. The same drawing on a
    // page twice (or in a hidden tab) would otherwise share gradient ids, and
    // the browser paints every copy from the first, which may not be shown.
    ownIds(svg) {
      const tag = "u" + (K._copies = (K._copies || 0) + 1);
      return svg
        .replace(/\bid="([^"]+)"/g, `id="$1-${tag}"`)
        .replace(/url\(#([^)]+)\)/g, `url(#$1-${tag})`)
        .replace(/href="#([^"]+)"/g, `href="#$1-${tag}"`);
    },
  };
  window.amKit = K;
}
