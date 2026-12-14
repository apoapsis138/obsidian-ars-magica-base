---
type: magus
cr_type: person
cr_id: 831d922a-01be-4c52-88d8-17ee99a3c5b0
name: Aurelia of Bonisagus
parens:
  - "[[Severin of Bonisagus]]"
example: true
pc: true
player: Sample Player
house: "[[House Bonisagus]]"
covenant: "[[Example Covenant]]"
born: 1188
age: 32
warping: 1
decrepitude: 0
confidence: 1
record: Full
characteristics:
  int: 3
  per: 2
  str: 0
  sta: 1
  pre: 1
  com: 2
  dex: -1
  qik: 0
arts:
  cr: 7
  in: 12
  mu: 5
  pe: 3
  re: 8
  an: 0
  aq: 6
  au: 4
  co: 5
  he: 0
  ig: 7
  im: 9
  me: 10
  te: 4
  vi: 11
puissant_arts:
  - in
top_arts:
  - In 12+3
  - Vi 11
  - Me 10
abilities:
  Artes Liberales: 2
  "Dead Language: Latin": 5
  Philosophiae: 2
  Code of Hermes: 2
  Finesse: 2
  Magic Lore: 3
  Magic Theory: 5
  Parma Magica: 3
  Penetration: 3
  Awareness: 2
  Concentration: 3
  Intrigue: 2
  "Living Language: Local": 5
  Teaching: 2
specialties:
  "Dead Language: Latin": Hermetic usage
  Magic Theory: inventing spells
  Parma Magica: Mentem
  Concentration: spell concentration
puissant_abilities:
  - Magic Theory
virtues:
  - The Gift
  - Hermetic Magus
  - Puissant Intellego
  - Puissant Magic Theory
  - Book Learner
  - Affinity with Vim
flaws:
  - Driven (discover the origin of the Silver Spring)
  - Curious
  - Weak-Willed
personality:
  Curious: 3
  Patient: 2
  Cautious: -1
tags:
  - ars/character
  - ars/magus
  - example
cssclasses:
  - armarius
  - am-character
  - am-magus
  - am-theme-bonisagus
---

> [!infobox]
> # Aurelia of Bonisagus
> ###### Maga of House Bonisagus
> | | |
> | --- | --- |
> | **House** | [[House Bonisagus]] |
> | **Covenant** | [[Example Covenant]] |
> | **Parens** | `= this.parens` |
> | **Age** | 32 *(born 1188)* |
> | **Warping** | 1 |
> | **Confidence** | 1 (3) |
> | **Player** | Sample Player |

A sample player-character maga of [[House Bonisagus]], studying Hermetic theory and the nature of vis at [[Example Covenant]]. Because `pc: true` is set in her frontmatter, she appears automatically in **The troupe** card on [[Home]] and under **Members in the Saga** on [[House Bonisagus]].

## Characteristics

| Int | Per | Str | Sta | Pre | Com | Dex | Qik |
| :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| +3 | +2 | 0 | +1 | +1 | +2 | -1 | 0 |

## Hermetic Arts

```dataviewjs
await dv.view("_armarius/views/arts")
```

## Abilities

```dataviewjs
await dv.view("_armarius/views/abilities")
```

## Virtues and Flaws

- **Virtues**: The Gift, Hermetic Magus, Puissant Intellego, Puissant Magic Theory, Book Learner, Affinity with Vim
- **Flaws**: Driven *(discover the origin of the Silver Spring)*, Curious, Weak-Willed

## Personality Traits

- **Curious** +3 · **Patient** +2 · **Cautious** −1
## Lineage

## Notes

> [!secret]- How this sheet & its widgets work
> Everything visual on this sheet is driven by YAML frontmatter properties:
>
> - **Hermetic Arts (`_armarius/views/arts`)**: reads `arts` using two-letter keys (`cr, in, mu, pe, re, an, aq, au, co, he, ig, im, me, te, vi`). Any key listed in `puissant_arts` (e.g. `in`) displays `+3` in rubric red.
> - **Abilities (`_armarius/views/abilities`)**: reads `abilities` (`"Ability Name": score`), optional `specialties` (`"Ability Name": "specialty"`), and `puissant_abilities` (adds `+2`). Icons and categories (*General, Academic, Arcane, Martial, Supernatural*) are matched automatically from `_armarius/art/abilities.json`.
> - **Home page & Codex links**:
>   - `pc: true` (plus `player`) adds this character to **The troupe** card on [[Home]] and the **Player Characters** tab in [[Characters]].
>   - `house: "[[House Bonisagus]]"` adds this character to the **Members in the Saga** table on [[House Bonisagus]].
>   - `top_arts` and `warping` populate the columns in [[Characters]].
> - **Virtues, Flaws & Personality**: stored in `virtues`, `flaws`, and `personality` for search/filtering, and written out in Markdown sections above so they read cleanly on the sheet.
