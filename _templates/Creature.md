<%*
const name = await tp.user.place_note(tp, "Creatures", "Name of the creature");
const within = await tp.user.pick_note(tp, "place", "Found at");
const REALMS = ["Magic", "Faerie", "Divine", "Infernal", "Mundane"];
const realm = (await tp.system.suggester(REALMS, REALMS, false, "Realm")) || "Magic";
const now = tp.user.saga_now();
-%>
---
type: creature
within: <% within %>
realm: <% realm %>
might: 0
might_form: ""
size: 0
soak: 0
characteristics:
  int: 0
  per: 0
  str: 0
  sta: 0
  pre: 0
  com: 0
  dex: 0
  qik: 0
virtues: []
flaws: []
powers: []
tags:
  - ars/creature
cssclasses:
  - armarius
  - am-creature
---

> [!infobox]
> # <% name %>
> ###### <% realm %> Creature
> | | |
> | --- | --- |
> | **Realm** | <% realm %> |
> | **Might** | 0 |
> | **Size** | 0 |
> | **Soak** | 0 |
> | **Found at** | <% within.replace(/"/g, '') %> |

What it looks like and how it behaves.

## Characteristics

| Int | Per | Str | Sta | Pre | Com | Dex | Qik |
| :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

## Powers

-

## Notes

> [!secret]- Storyguide's notes
> Private notes for the storyguide.
