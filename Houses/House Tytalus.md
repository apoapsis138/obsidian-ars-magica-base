---
type: "house"
tags:
  - "ars/house"
cssclasses:
  - "armarius"
  - "am-house"
---

> [!infobox]
> # House Tytalus
> ###### A House of Hermes
> | | |
> | --- | --- |
> | **Benefit** | Self-Confident. |

```dataviewjs
await dv.view("_armarius/views/symbol", {"kind": "houses", "name": "tytalus"})
```

Magi who thrive on conflict and constant challenge, believing struggle against ever-stronger opposition is the path to mastery; still distrusted since its 10th-century leaders were executed for diabolism, and currently split between two rival claimants to Primus.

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
