<%*
const name = await tp.user.place_note(tp, "Characters/Grogs", "Name of the grog");
const covenant = await tp.user.pick_note(tp, "covenant", "Covenant");
const now = tp.user.saga_now();
-%>
---
type: grog
covenant: <% covenant %>
born: 
age: 
decrepitude: 0
confidence: 0
characteristics:
  int: 0
  per: 0
  str: 0
  sta: 0
  pre: 0
  com: 0
  dex: 0
  qik: 0
abilities:
  "Living Language: Local": 5
  "Awareness": 2
  "Single Weapon": 3
specialties:
  "Single Weapon": "spear and shield"
puissant_abilities: []
virtues: []
flaws: []
personality: {}
reputations: {}
tags:
  - ars/character
  - ars/grog
cssclasses:
  - armarius
  - am-character
  - am-grog
---

> [!infobox]
> # <% name %>
> ###### Grog
> | | |
> | --- | --- |
> | **Covenant** | <% covenant.replace(/"/g, '') %> |
> | **Born** |  |
> | **Confidence** | 0 |

One or two sentences: their duty at the covenant and memorable quirk.

## Characteristics

| Int | Per | Str | Sta | Pre | Com | Dex | Qik |
| :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

## Abilities

```dataviewjs
await dv.view("_armarius/views/abilities")
```

## Virtues and Flaws

- **Virtues**: 
- **Flaws**: 

## Notes

> [!secret]- Storyguide's notes & property reference
> - **Abilities**: edit `abilities` (`"Name": score`), `specialties`, and `puissant_abilities` (`+2`) in frontmatter.
