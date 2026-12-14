<%*
const name = await tp.user.place_note(tp, "Characters/Magi", "Name of the magus");
const covenant = await tp.user.pick_note(tp, "covenant", "Covenant");
const house = await tp.user.pick_note(tp, "house", "House");
const parens = await tp.user.pick_note(tp, "magus", "Parens (optional)");
const now = tp.user.saga_now();
-%>
---
type: magus
cr_type: person
cr_id: <% globalThis.crypto.randomUUID() %>
name: <% JSON.stringify(name) %>
parens: <% parens ? `[${parens}]` : "[]" %>
pc: false
player: ""
covenant: <% covenant %>
house: <% house %>
born: 
age: 
warping: 0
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
arts:
  cr: 0
  in: 0
  mu: 0
  pe: 0
  re: 0
  an: 0
  aq: 0
  au: 0
  co: 0
  he: 0
  ig: 0
  im: 0
  me: 0
  te: 0
  vi: 0
puissant_arts: []
top_arts: []
abilities:
  "Dead Language: Latin": 4
  "Magic Theory": 3
  "Parma Magica": 1
specialties:
  "Dead Language: Latin": "Hermetic usage"
  "Magic Theory": "spells"
puissant_abilities: []
virtues:
  - "The Gift"
  - "Hermetic Magus"
flaws: []
personality: {}
reputations: {}
spells: []
tags:
  - ars/character
  - ars/magus
cssclasses:
  - armarius
  - am-character
  - am-magus
---

> [!infobox]
> # <% name %>
> ###### Magus of <% house.replace(/["\[\]]/g, '') || 'the Order' %>
> | | |
> | --- | --- |
> | **Covenant** | <% covenant.replace(/"/g, '') %> |
> | **House** | <% house.replace(/"/g, '') %> |
> | **Parens** | `= this.parens` |
> | **Sigil** |  |
> | **Born** |  |
> | **Warping** | 0 |
> | **Decrepitude** | 0 |

One or two sentences: who they are and what they want.

Player character: `INPUT[toggle:pc]`

## Characteristics

| Int | Per | Str | Sta | Pre | Com | Dex | Qik |
| :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

## Hermetic Arts

```dataviewjs
await dv.view("_armarius/views/arts")
```

## Abilities

```dataviewjs
await dv.view("_armarius/views/abilities")
```

## Virtues and Flaws

- **Virtues**: The Gift, Hermetic Magus
- **Flaws**: 

## Spells

| Spell | Arts | Level | R/D/T | Mastery |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

## Personality and Reputation

- **Personality**: 
- **Reputations**: 

## Laboratory & Connections

See [[Hermetic Relationships]] for the lineage chart.

## Notes

> [!secret]- Storyguide's notes & property reference
> - **Arts (`arts` + `puissant_arts`)**: two-letter keys (`cr..vi`); keys in `puissant_arts` display `+3`.
> - **Abilities (`abilities` + `specialties` + `puissant_abilities`)**: `"Name": score`; names in `puissant_abilities` display `+2`; icons match `_armarius/art/abilities.json`.
> - **Troupe & Codex**: toggle `pc` above (and fill `player`) to show on [[Home]]; `house` links into that House's member table; `top_arts` shows in [[Characters]].
