---
type: desk
tags:
  - ars/desk
cssclasses:
  - armarius
  - am-hub
---

# Storyguide's Desk

*The working dashboard of the saga.*

```dataviewjs
await dv.view("_armarius/views/dateline")
```

```meta-bind-button
label: ◀ Previous Season
id: am-desk-prev-season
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
id: am-desk-next-season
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

`BUTTON[am-desk-prev-season, am-desk-next-season]`

## Stories in Play

```dataview
TABLE WITHOUT ID file.link AS "Story", story_kind AS "Kind", status AS "State", lead AS "Lead", where AS "Where"
FROM "Play/Stories"
WHERE type = "story" AND status != "Told" AND status != "resolved"
SORT story_kind ASC, file.name ASC
```

## This Season

```dataview
LIST
FROM -"_examples"
WHERE type = "season"
SORT season_order DESC
LIMIT 3
```

## Threat Clocks

```dataviewjs
await dv.view("_armarius/views/threat-clock", { all: true })
```

## Open Tribunal Business

```dataview
TABLE WITHOUT ID file.link AS "Case", case_kind AS "Kind", filed AS "Filed"
FROM -"_examples"
WHERE type = "case" AND status = "open"
SORT filed ASC
```

## Rumoured Places

```dataview
TABLE WITHOUT ID file.link AS "Place", realm AS "Realm", within AS "Within", known AS "Known"
FROM -"_examples"
WHERE type = "place" AND status = "Rumoured"
SORT file.name ASC
```

## Session Follow-ups

Unticked items from session notes to handle before the next session.

```dataview
TASK
FROM "Play/Sessions"
WHERE !completed AND meta(section).subpath = "Follow-ups & Bookkeeping"
GROUP BY file.link
```

## Recently Edited

```dataview
TABLE WITHOUT ID file.link AS "Note", type AS "Kind", file.mtime AS "Changed"
FROM -"_examples"
WHERE type AND !contains(file.path, "_templates")
SORT file.mtime DESC
LIMIT 12
```
