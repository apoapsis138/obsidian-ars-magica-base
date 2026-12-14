---
type: "house"
tags:
  - "ars/house"
cssclasses:
  - "armarius"
  - "am-house"
---

> [!infobox]
> # House Tremere
> ###### A House of Hermes
> | | |
> | --- | --- |
> | **Benefit** | Minor Magical Focus (certamen). |

```dataviewjs
await dv.view("_armarius/views/symbol", {"kind": "houses", "name": "tremere"})
```

A tightly disciplined true lineage valuing hierarchy, strategy, and respect for superiors; apprentices' voting sigils are held by their parens until won in Certamen, concentrating the House's political power in few hands.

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
