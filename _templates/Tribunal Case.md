<%*
const name = await tp.user.place_note(tp, "Tribunal/Cases", "Title of the case");
const tribunal = await tp.user.pick_note(tp, "tribunal", "Tribunal");
const KINDS = ["charge", "boundary", "petition", "appeal", "marches"];
const case_kind = (await tp.system.suggester(KINDS, KINDS, false, "Kind of case")) || "charge";
const now = tp.user.saga_now();
-%>
---
type: case
tribunal: <% tribunal %>
status: open
case_kind: <% case_kind %>
filed: <% now.year %>
tags:
  - ars/case
cssclasses:
  - armarius
  - am-case
---

> [!infobox]
> # <% name %>
> ###### Tribunal Case
> | | |
> | --- | --- |
> | **Tribunal** | <% tribunal.replace(/"/g, '') %> |
> | **Kind** | <% case_kind %> |
> | **Brought by** |  |
> | **Against** |  |
> | **Filed** | <% now.season %> <% now.year %> |

Summary of the dispute or petition.

Status: `INPUT[inlineSelect(option(open), option(resolved), option(dismissed)):status]`

## Arguments & Evidence

-

## Ruling

## Notes

> [!secret]- Storyguide's notes
> Private notes for the storyguide. *(Switching `status` away from `open` clears this case from [[Storyguide's Desk]].)*
