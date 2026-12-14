<%*
const now = tp.user.saga_now();
const SEASONS = ["Spring", "Summer", "Autumn", "Winter"];
const season = (await tp.system.suggester(SEASONS, SEASONS, false, `Which season? (the saga is at ${now.season} ${now.year})`)) || now.season;
const year = (await tp.system.prompt("Which year?", String(now.year))) || now.year;
await tp.file.move(`Play/Seasons/${season} ${year}`);
-%>
---
type: season
season: <% season %>
year: <% year %>
season_order: <% Number(year) * 4 + SEASONS.indexOf(season) %>
plans:
  - who: ""
    activity: ""
    where: ""
tags:
  - ars/season
cssclasses:
  - armarius
  - am-season
---

```dataviewjs
await dv.view("_armarius/views/season-board")
```

## What Happened

## Notes

> [!secret]- Storyguide's notes & property reference
> - **Season Board**: reads `season`, `year`, and `plans` (`who`, `activity`, `where`), then pulls Tribunal countdown, vis harvests, sessions, open stories, and threat clocks automatically.
