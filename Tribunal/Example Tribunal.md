---
type: tribunal
example: true
next_year: 1221
next_season: Summer
next_meeting: "Summer 1221"
proxies:
  "Example Covenant": 6
  "Northwatch": 4
  "Stonereach": 3
tags:
  - ars/tribunal
  - example
cssclasses:
  - armarius
  - am-tribunal
---

> [!infobox]
> # Example Tribunal
> ###### Tribunal
> | | |
> | --- | --- |
> | **Next Meeting** | Summer 1221 |

A sample Tribunal note demonstrating both the **Next Tribunal** countdown on [[Home]] and the **Proxy Votes** bar chart below.

## Proxy Votes

```dataviewjs
await dv.view("_armarius/views/proxies")
```

## Notes

> [!secret]- How this sheet & its widgets work
> - **Home Countdown (`dateline.js`)**: looks for the first note with `type: tribunal` and subtracts the saga's current date from `next_year` and `next_season` (`Spring`, `Summer`, `Autumn`, `Winter`) to draw the numbered countdown dial and display `next_meeting`.
> - **Proxy Votes (`_armarius/views/proxies`)**: reads `proxies` (`"Covenant Name": votes`). If a covenant note with that name exists in the vault, the bar automatically links to it.
