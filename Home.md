---
type: home
tags:
  - ars/home
cssclasses:
  - armarius
  - am-hub
---

# Ars Magica Saga

```dataviewjs
await dv.view("_armarius/views/dateline")
```

```meta-bind-button
label: ◀ Previous Season
id: am-prev-season
hidden: true
style: default
actions:
  - type: inlineJS
    code: |
      const SEASONS = ["Spring", "Summer", "Autumn", "Winter"];
      const saga = app.vault.getMarkdownFiles().find((f) => {
        const fm = app.metadataCache.getFileCache(f)?.frontmatter;
        return fm?.type === "saga" || fm?.armarius_id === "page:saga";
      });
      if (!saga) { new Notice("No note with type: saga found."); return; }
      let label = "";
      await app.fileManager.processFrontMatter(saga, (fm) => {
        let idx = SEASONS.indexOf(fm.current_season);
        if (idx < 0) idx = 0;
        let year = Number(fm.current_year) || 1220;
        idx -= 1;
        if (idx < 0) { idx = 3; year -= 1; }
        fm.current_season = SEASONS[idx];
        fm.current_year = year;
        label = `${fm.current_season} ${fm.current_year}`;
      });
      new Notice(`Saga date set to ${label}`);
      setTimeout(() => app.commands.executeCommandById("dataview:dataview-force-refresh-views"), 300);
```

```meta-bind-button
label: Next Season ▶
id: am-next-season
hidden: true
style: primary
actions:
  - type: inlineJS
    code: |
      const SEASONS = ["Spring", "Summer", "Autumn", "Winter"];
      const saga = app.vault.getMarkdownFiles().find((f) => {
        const fm = app.metadataCache.getFileCache(f)?.frontmatter;
        return fm?.type === "saga" || fm?.armarius_id === "page:saga";
      });
      if (!saga) { new Notice("No note with type: saga found."); return; }
      let label = "";
      await app.fileManager.processFrontMatter(saga, (fm) => {
        let idx = SEASONS.indexOf(fm.current_season);
        if (idx < 0) idx = 0;
        let year = Number(fm.current_year) || 1220;
        idx += 1;
        if (idx >= 4) { idx = 0; year += 1; }
        fm.current_season = SEASONS[idx];
        fm.current_year = year;
        label = `${fm.current_season} ${fm.current_year}`;
      });
      new Notice(`Saga date set to ${label}`);
      setTimeout(() => app.commands.executeCommandById("dataview:dataview-force-refresh-views"), 300);
```

`BUTTON[am-prev-season, am-next-season]`

> [!codex]+ The Codex
> - [[Characters]]: magi, companions, and grogs
> - [[Covenants]] and [[Houses of Hermes]]
> - [[Atlas]] of the regions, with [[Places]] and [[Neighbours]]: lords, towns, the Church, universities, factions, and customs
> - [[Bestiary]]
> - [[Library]], the [[Grimoire]] of spells, and [[Enchanted Devices]]
> - [[Chronicle]] and [[Seasonal Calendar]]

> [!codex]+ At the Table
> - [[Storyguide's Desk]]
> - [[Sessions]]
> - [[Stories]]
> - [[Handouts]]

> [!codex]- Getting Started & Theme
> - [[Vault Guide]]: how the vault, templates, and widgets work (including archiving the sample notes)
> - [[Theme & Style Guide]]: live showcase of the 14 House themes & manuscript embellishments
> - [[Sources and Licences]]

## Lately Written

```dataview
TABLE WITHOUT ID file.link AS "Note", type AS "Kind", file.mtime AS "Changed"
WHERE type AND type != "spell" AND !contains(file.path, "_templates") AND !contains(file.path, "_examples")
SORT file.mtime DESC
LIMIT 8
```
