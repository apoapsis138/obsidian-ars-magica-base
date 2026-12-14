---
type: season
example: true
season: Spring
year: 1220
season_order: 4880
plans:
  - who: "[[Aurelia of Bonisagus]]"
    activity: "Study Vim from On the Nature of Vis"
    where: "[[Aurelia's Tower Sanctum]]"
  - who: "[[Konrad the Factor]]"
    activity: "Negotiate timber tolls in Alderbrook"
    where: "[[Alderbrook]]"
tags:
  - ars/season
  - example
cssclasses:
  - armarius
  - am-season
---

```dataviewjs
await dv.view("_armarius/views/season-board")
```

## What Happened

Spring rains swelled the valley stream and revealed strange lights near the old mill.

## Notes

> [!secret]- How this sheet & its widget work
> - **Season Board (`_armarius/views/season-board`)**: reads `season` and `year` (plus `season_order = year * 4 + seasonIndex` for sorting on [[Storyguide's Desk]]).
> - It automatically gathers:
>   - The matching **Season Dial** SVG and distance from the saga's present.
>   - **Tribunal** countdown relative to this season.
>   - **Harvests and events** matching `season` from covenants' `vis_sources`.
>   - **The season's work** from this note's `plans` list (`who`, `activity`, `where`).
>   - **Sessions** played in this `season`/`year`, **Open stories**, and **Threat Clocks**.
> - Because `season` and `year` match the saga's current date (`Spring 1220`), this note also appears in the **This season** card on [[Home]].
