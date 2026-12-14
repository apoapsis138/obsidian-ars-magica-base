---
type: companion
example: true
covenant: "[[Example Covenant]]"
born: 1191
age: 29
player: "Sample Player"
decrepitude: 0
confidence: 1
characteristics:
  int: 1
  per: 2
  str: 1
  sta: 1
  pre: 2
  com: 2
  dex: 1
  qik: 0
abilities:
  "Bargain": 4
  "Charm": 3
  "Folk Ken": 3
  "Guile": 2
  "Living Language: Local": 5
  "Dead Language: Latin": 2
  "Ride": 2
  "Single Weapon": 3
  "Awareness": 2
specialties:
  "Bargain": "river tolls"
  "Single Weapon": "short sword"
puissant_abilities:
  - "Bargain"
virtues:
  - "Wealthy"
  - "Puissant Bargain"
  - "Sharp Ears"
flaws:
  - "Meddler"
  - "Debt (to the river guild)"
personality:
  Shrewd: 3
  Loyal: 2
  Impatient: -1
reputations:
  "Fair dealer": 2
tags:
  - ars/character
  - ars/companion
  - example
cssclasses:
  - armarius
  - am-character
  - am-companion
---

> [!infobox]
> # Konrad the Factor
> ###### Companion
> | | |
> | --- | --- |
> | **Covenant** | [[Example Covenant]] |
> | **Age** | 29 *(born 1191)* |
> | **Confidence** | 1 (3) |
> | **Player** | Sample Player |

The worldly steward and river-trader who manages mundane supplies, tolls, and market dealings for [[Example Covenant]] in [[Alderbrook]].

## Characteristics

| Int | Per | Str | Sta | Pre | Com | Dex | Qik |
| :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| +1 | +2 | +1 | +1 | +2 | +2 | +1 | 0 |

## Abilities

```dataviewjs
await dv.view("_armarius/views/abilities")
```

## Virtues, Flaws & Reputations

- **Virtues**: Wealthy, Puissant Bargain, Sharp Ears
- **Flaws**: Meddler, Debt *(to the river guild)*
- **Reputations**: Fair dealer 2 *(local)*

## Notes

> [!secret]- How this sheet & its widget work
> - `type: companion` files this note under the **Companions** tab in [[Characters]].
> - **Abilities (`_armarius/views/abilities`)**: reads `abilities` (`"Name": score`), optional `specialties`, and `puissant_abilities` (adds `+2`), grouping them automatically under Armarius's category & ability icons.
> - Add `pc: true` if this companion is an active player character and you want them listed in **The troupe** card on [[Home]].
