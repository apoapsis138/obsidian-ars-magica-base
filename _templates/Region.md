<%*
const name = await tp.user.place_note(tp, "Places", "Name of the region");
const tribunal = await tp.user.pick_note(tp, "tribunal", "Lands of which Tribunal?");
const REALMS = ["Mundane", "Magic", "Faerie", "Divine", "Infernal"];
const realm = (await tp.system.suggester(REALMS, REALMS, false, "Its prevailing aura")) || "Mundane";
-%>
---
type: place
region: true
within: 
tribunal: <% tribunal %>
realm: <% realm %>
aura: 0
status: Known
known: In the region
summary: ""
regio_levels: []
links: []
tags:
  - ars/place
  - ars/region
cssclasses:
  - armarius
  - am-place
  - am-region
  - wide
---

> [!infobox]
> # <% name %>
> ```dataviewjs
> await dv.view("_armarius/views/neighbour", { part: "facts" })
> ```

`INPUT[textArea(placeholder(The lie of the land in a line or two. It shows on the Atlas)):summary]`

## Map

```dataviewjs
await dv.view("_armarius/views/region", { part: "map" })
```

## Who and What Lies Here

```dataviewjs
await dv.view("_armarius/views/region", { part: "lists" })
```

## Who Answers to Whom

```dataviewjs
await dv.view("_armarius/views/region", { part: "answers" })
```

## The Land

Its rivers, roads, weather and the work of its people.

## Customs and Lore

What is different here. Give each custom its own note (New Saga Entry > Custom) to list it above.

## Notes

> [!secret]- Storyguide's notes & how this page works
> - A **region** is a place that lies in no other: leave `within` blank. It appears in the [[Atlas]].
> - Anything whose `within` is this region, or a place inside it at any depth, shows on the **Map** and in the **lists**: covenants, lords, towns, churches, universities, factions, places, customs and creatures. Stories show when their `where` lies here.
> - Marks on the map are green or red when any covenant's attitude toward that neighbour is above or below 0; dashed when it is `hidden` from the troupe.
> - **Who Answers to Whom** follows each neighbour's `answers_to`.
