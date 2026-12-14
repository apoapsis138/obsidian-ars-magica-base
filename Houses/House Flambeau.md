---
type: "house"
tags:
  - "ars/house"
cssclasses:
  - "armarius"
  - "am-house"
---

> [!infobox]
> # House Flambeau
> ###### A House of Hermes
> | | |
> | --- | --- |
> | **Benefit** | Puissant Perdo or Puissant Ignem. |

```dataviewjs
await dv.view("_armarius/views/symbol", {"kind": "houses", "name": "flambeau"})
```

Aggressive, martial magi specializing in fire (or destructive Perdo) magic, valued for their fearlessness in the Order's defense but prone to causing trouble; carries a strong tradition of honor and chivalry.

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
