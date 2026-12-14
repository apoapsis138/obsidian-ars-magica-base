<%*
const name = await tp.user.place_note(tp, "Library/Spells", "Name of the spell");
const TECHS = ["Creo", "Intellego", "Muto", "Perdo", "Rego"];
const FORMS = ["Animal", "Aquam", "Auram", "Corpus", "Herbam", "Ignem", "Imaginem", "Mentem", "Terram", "Vim"];
const technique = (await tp.system.suggester(TECHS, TECHS, false, "Technique")) || "";
const form = (await tp.system.suggester(FORMS, FORMS, false, "Form")) || "";
const now = tp.user.saga_now();
-%>
---
type: spell
technique: <% technique %>
form: <% form %>
level: 
range: 
duration: 
target: 
source: ""
tags:
  - ars/spell
cssclasses:
  - armarius
  - am-spell
---

> [!infobox]
> # <% name %>
> ###### Spell
> | | |
> | --- | --- |
> | **Arts** | <% technique %> <% form %> |
> | **Level** |  |
> | **Range** |  |
> | **Duration** |  |
> | **Target** |  |

Effect and casting details.

## Notes

> [!secret]- Storyguide's notes
> Private notes for the storyguide.
