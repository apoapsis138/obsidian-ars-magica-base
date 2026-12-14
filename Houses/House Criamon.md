---
type: "house"
tags:
  - "ars/house"
cssclasses:
  - "armarius"
  - "am-house"
---

> [!infobox]
> # House Criamon
> ###### A House of Hermes
> | | |
> | --- | --- |
> | **Benefit** | The Enigma, beginning score of 1 in Enigmatic Wisdom. |
> | **Ability** | Enigmatic Wisdom |

```dataviewjs
await dv.view("_armarius/views/symbol", {"kind": "houses", "name": "criamon"})
```

A secretive, enigmatic House whose members mark their bodies with arcane symbols and pursue the mystical 'Enigma', showing little interest in Order politics. A Mystery Cult built around this philosophy.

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
