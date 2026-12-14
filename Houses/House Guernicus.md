---
type: "house"
tags:
  - "ars/house"
cssclasses:
  - "armarius"
  - "am-house"
---

> [!infobox]
> # House Guernicus
> ###### A House of Hermes
> | | |
> | --- | --- |
> | **Benefit** | Hermetic Prestige. |

```dataviewjs
await dv.view("_armarius/views/symbol", {"kind": "houses", "name": "quaesitor"})
```

A true lineage descended from Guernicus, providing the Order's judges (Quaesitores) who investigate crimes and enforce the Code of Hermes; divided between Traditionalists and Transitionalists over how strictly the Code should be applied.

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
