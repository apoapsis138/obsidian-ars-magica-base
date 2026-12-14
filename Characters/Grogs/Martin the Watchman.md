---
type: grog
example: true
covenant: "[[Example Covenant]]"
born: 1196
age: 24
decrepitude: 0
confidence: 0
characteristics:
  int: -1
  per: 1
  str: 2
  sta: 2
  pre: 0
  com: 0
  dex: 1
  qik: 1
abilities:
  "Athletics": 2
  "Awareness": 3
  "Brawl": 2
  "Bows": 3
  "Single Weapon": 4
  "Hunt": 2
  "Living Language: Local": 5
specialties:
  "Single Weapon": "spear and shield"
  "Awareness": "night watch"
virtues:
  - "Tough"
  - "Warrior"
flaws:
  - "Superstitious"
personality:
  Stolid: 3
  Brave: 2
tags:
  - ars/character
  - ars/grog
  - example
cssclasses:
  - armarius
  - am-character
  - am-grog
---

> [!infobox]
> # Martin the Watchman
> ###### Grog
> | | |
> | --- | --- |
> | **Covenant** | [[Example Covenant]] |
> | **Age** | 24 *(born 1196)* |
> | **Confidence** | 0 |

Senior turb sentry at the gatehouse of [[Example Covenant]], steady with spear and bow and deeply wary of anything that glows after dusk.

## Characteristics

| Int | Per | Str | Sta | Pre | Com | Dex | Qik |
| :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| -1 | +1 | +2 | +2 | 0 | 0 | +1 | +1 |

## Abilities

```dataviewjs
await dv.view("_armarius/views/abilities")
```

## Virtues and Flaws

- **Virtues**: Tough, Warrior
- **Flaws**: Superstitious

## Notes

> [!secret]- How this sheet & its widget work
> - `type: grog` files this note under the **Grogs** tab in [[Characters]].
> - **Abilities (`_armarius/views/abilities`)**: reads `abilities`, `specialties`, and optional `puissant_abilities` from YAML frontmatter.
> - Link `covenant` to the grog's home covenant so it filters cleanly in [[Characters]].
