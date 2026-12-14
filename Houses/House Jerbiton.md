---
type: "house"
tags:
  - "ars/house"
cssclasses:
  - "armarius"
  - "am-house"
---

> [!infobox]
> # House Jerbiton
> ###### A House of Hermes
> | | |
> | --- | --- |
> | **Benefit** | A Minor Virtue relating to scholarship, arts or mundane interaction. |

```dataviewjs
await dv.view("_armarius/views/symbol", {"kind": "houses", "name": "jerbiton"})
```

Magi drawn to art, culture, and the mundane world, often from noble or artisan backgrounds, working to keep the Order on good terms with Church and nobility; loosely organized into interest-based leagues rather than a single structure.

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
