---
type: "house"
tags:
  - "ars/house"
cssclasses:
  - "armarius"
  - "am-house"
---

> [!infobox]
> # House Verditius
> ###### A House of Hermes
> | | |
> | --- | --- |
> | **Benefit** | Verditius Magic. |

```dataviewjs
await dv.view("_armarius/views/symbol", {"kind": "houses", "name": "verditius"})
```

Master craftsmen with unsurpassed skill at enchanting items, though almost all share their Founder's Flaw of needing casting tools to cast Formulaic spells. A Mystery Cult riddled with long-running personal vendettas between its members.

## Members in the Saga

```dataview
TABLE WITHOUT ID file.link AS "Magus", covenant AS "Covenant", age AS "Age"
FROM "Characters"
WHERE house = this.file.link
SORT file.name ASC
```

*House summary from Armarius's catalog: Ars Magica material ©1993–2024 Trident, Inc. d/b/a Atlas Games, CC-BY-SA 4.0.*

## Notes

> [!secret]- Storyguide's notes
> Private notes for the storyguide.
