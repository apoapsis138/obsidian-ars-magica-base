<%*
const name = await tp.user.place_note(tp, "Laboratories", "Name of the laboratory");
const covenant = await tp.user.pick_note(tp, "covenant", "Covenant");
const owner = await tp.user.pick_note(tp, "magus", "Owner");
const now = tp.user.saga_now();
-%>
---
type: laboratory
covenant: <% covenant %>
owner: <% owner %>
size: 0
refinement: 0
general_quality: 0
safety: 0
warping: 0
health: 0
aesthetics: 0
upkeep: 0
tags:
  - ars/laboratory
cssclasses:
  - armarius
  - am-laboratory
---

> [!infobox]
> # <% name %>
> ###### Laboratory
> | | |
> | --- | --- |
> | **Covenant** | <% covenant.replace(/"/g, '') %> |
> | **Owner** | <% owner.replace(/"/g, '') %> |
> | **Size** | 0 |
> | **Refinement** | 0 |
> | **General Quality** | 0 |
> | **Safety** | 0 |
> | **Warping** | 0 |
> | **Health** | 0 |
> | **Aesthetics** | 0 |
> | **Upkeep** | 0 |

## Location

## Rooms

-

## Features

-

## Virtues and Flaws

**Virtues**
-

**Flaws**
-

## Vis Stores

## Notes

> [!secret]- Storyguide's notes
> Private notes for the storyguide.
