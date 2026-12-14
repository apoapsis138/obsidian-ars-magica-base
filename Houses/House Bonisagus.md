---
type: "house"
tags:
  - "ars/house"
cssclasses:
  - "armarius"
  - "am-house"
---

> [!infobox]
> # House Bonisagus
> ###### A House of Hermes
> | | |
> | --- | --- |
> | **Benefit** | Puissant Magic Theory (researchers) or Puissant Intrigue (politicians). |

```dataviewjs
await dv.view("_armarius/views/symbol", {"kind": "houses", "name": "bonisagus"})
```

A true lineage descended from Bonisagus, who invented the Hermetic theory of magic (his student Trianoma masterminded the Order's formation); split between Theoretical magi who push the boundaries of Hermetic magic and Political 'magi Trianomae' who work to keep the Order together.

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
