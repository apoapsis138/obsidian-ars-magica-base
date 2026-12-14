<%*
const name = await tp.user.place_note(tp, "Tribunal", "Name of the Tribunal");
const now = tp.user.saga_now();
const SEASONS = ["Spring", "Summer", "Autumn", "Winter"];
const next_season = (await tp.system.suggester(SEASONS, SEASONS, false, "Next Tribunal season")) || "Summer";
const next_year = (await tp.system.prompt("Next Tribunal year", String((Number(now.year) || 1220) + 1))) || String((Number(now.year) || 1220) + 1);
-%>
---
type: tribunal
next_year: <% next_year %>
next_season: <% next_season %>
next_meeting: "<% next_season %> <% next_year %>"
proxies:
  "Example Covenant": 4
tags:
  - ars/tribunal
cssclasses:
  - armarius
  - am-tribunal
---

> [!infobox]
> # <% name %>
> ###### Tribunal
> | | |
> | --- | --- |
> | **Next Meeting** | <% next_season %> <% next_year %> |

A brief overview of the Tribunal, its Peripheral Code, and its political fault lines.

## Proxy Votes

```dataviewjs
await dv.view("_armarius/views/proxies")
```

## Covenants

```dataview
TABLE WITHOUT ID file.link AS "Covenant", season AS "Season", founded AS "Founded"
FROM "Covenants"
WHERE tribunal = this.file.link
SORT file.name ASC
```

## Open Cases

```dataview
TABLE WITHOUT ID file.link AS "Case", case_kind AS "Kind", filed AS "Filed", status AS "Status"
FROM "Tribunal/Cases"
WHERE tribunal = this.file.link AND status != "resolved"
SORT filed ASC
```

## Notes

> [!secret]- Storyguide's notes & property reference
> - **Home countdown (`dateline.js`)**: subtracts the saga's date from `next_year` and `next_season` (`Spring`, `Summer`, `Autumn`, `Winter`) and displays `next_meeting`.
> - **Proxy Votes (`_armarius/views/proxies`)**: add `"Covenant Name": votes` entries under `proxies` in frontmatter.
