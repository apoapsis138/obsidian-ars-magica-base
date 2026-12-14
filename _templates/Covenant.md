<%*
const name = await tp.user.place_note(tp, "Covenants", "Name of the covenant");
const tribunal = await tp.user.pick_note(tp, "tribunal", "Tribunal");
const within = await tp.user.pick_note(tp, "place", "Site (a place)");
const SEASONS = ["Spring", "Summer", "Autumn", "Winter"];
const season = (await tp.system.suggester(SEASONS, SEASONS, false, "Covenant season")) || "Spring";
const now = tp.user.saga_now();
-%>
---
type: covenant
cr_type: organization
cr_id: <% globalThis.crypto.randomUUID() %>
name: <% JSON.stringify(name) %>
org_type: covenant
covenant_allies: []
covenant_rivals: []
covenant_trade_partners: []
tribunal: <% tribunal %>
within: <% within %>
founded: 
season: <% season %>
aura: 3
realm: Magic
aegis: 
library_view: shelf
boons: []
hooks: []
vis_sources:
  - name: "Example source"
    art: Vim
    pawns: 1
    season: Spring
    contested: false
arms:
  field: Argent
  division: Plain
  second: ""
  charge: Cross
  charge_tincture: Gules
  count: 1
  motto: ""
tags:
  - ars/covenant
cssclasses:
  - armarius
  - am-covenant
---

> [!infobox]
> # <% name %>
> ```dataviewjs
> await dv.view("_armarius/views/heraldry")
> ```
> ###### Covenant
> | | |
> | --- | --- |
> | **Tribunal** | <% tribunal.replace(/"/g, '') %> |
> | **Founded** |  |
> | **Season** | <% season %> |
> | **Aura** | 3 Magic |
> | **Site** | <% within.replace(/"/g, '') %> |
> | **Aegis** |  |

What the covenant is and how the world sees it.

## What Matters Here

## Boons and Hooks

- **Boons**: 
- **Hooks**: 

## Covenant Relations

See [[Hermetic Relationships]] for the diplomacy map.

## Members

```dataview
TABLE WITHOUT ID file.link AS "Name", type AS "Role", house AS "House", age AS "Age"
FROM "Characters"
WHERE covenant = this.file.link
SORT type ASC, file.name ASC
```

## Vis Sources

```dataviewjs
await dv.view("_armarius/views/vis-wheel")
```

## Library

View: `INPUT[inlineSelect(option(shelf), option(table)):library_view]`

```dataviewjs
await dv.view("_armarius/views/bookshelf")
```

## Stories

```dataview
TABLE WITHOUT ID file.link AS "Story", status AS "Status", raised AS "Raised"
FROM "Play/Stories"
WHERE covenant = this.file.link
```

## Notes

> [!secret]- Storyguide's notes & property reference
> - **Heraldry (`arms`)**: `field`, `division` (`Plain`, `Per pale`, `Per fess`, `Quarterly`, `Per bend`), `second`, `charge` (any SVG in `_armarius/art/charges/`), `charge_tincture` (`Or`, `Argent`, `Gules`, `Azure`, `Vert`, `Sable`, `Purpure`), `count` (`1`–`3`), `motto`.
> - **Vis Wheel (`vis_sources`)**: list of `{ name, art, pawns, season, contested }`; sources matching the saga's current season also appear on [[Home]].
> - **Bookshelf**: automatically gathers `type: book` notes whose `owner` links here; switch `shelf` / `table` above.
