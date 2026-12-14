<%*
const name = await tp.user.place_note(tp, "Characters/Companions", "Name of the companion");
const covenant = await tp.user.pick_note(tp, "covenant", "Covenant");
const now = tp.user.saga_now();
-%>
---
type: companion
pc: false
player: ""
covenant: <% covenant %>
born: 
age: 
decrepitude: 0
confidence: 1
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
specialties:
  "Awareness": "alertness"
puissant_abilities: []
virtues: []
flaws: []
personality: {}
reputations: {}
tags:
  - ars/character
  - ars/companion
cssclasses:
  - armarius
  - am-character
  - am-companion
---

> [!infobox]
> # <% name %>
> ###### Companion
> | | |
> | --- | --- |
> | **Covenant** | <% covenant.replace(/"/g, '') %> |
> | **Born** |  |
> | **Confidence** | 1 (3) |

One or two sentences: who they are and their role at the covenant.

Player character: `INPUT[toggle:pc]`

## Characteristics

| Int | Per | Str | Sta | Pre | Com | Dex | Qik |
| :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

## Abilities

```dataviewjs
await dv.view("_armarius/views/abilities")
```

## Virtues, Flaws & Reputations

- **Virtues**: 
- **Flaws**: 
- **Reputations**: 

## Notes

> [!secret]- Storyguide's notes & property reference
> - **Abilities**: edit `abilities` (`"Name": score`), `specialties`, and `puissant_abilities` (`+2`) in frontmatter.
> - **Troupe**: toggle `pc` above (and fill `player`) to include in **The troupe** card on [[Home]].
