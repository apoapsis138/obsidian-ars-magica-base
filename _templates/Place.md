<%*
const name = await tp.user.place_note(tp, "Places", "Name of the place");
const within = await tp.user.pick_note(tp, "place", "Lies in which place? (none for a region)");
const REALMS = ["Magic", "Faerie", "Divine", "Infernal", "Mundane"];
const realm = (await tp.system.suggester(REALMS, REALMS, false, "Realm of its aura")) || "Mundane";
const STATUS = ["Rumoured", "Known", "Visited", "Claimed"];
const status = (await tp.system.suggester(STATUS, STATUS, false, "Status")) || "Known";
-%>
---
type: place
within: <% within %>
tribunal: 
realm: <% realm %>
aura: 0
status: <% status %>
known: Locally
summary: ""
hidden: false
regio_levels: []
links: []
tags:
  - ars/place
cssclasses:
  - armarius
  - am-place
---

> [!infobox]
> # <% name %>
> ```dataviewjs
> await dv.view("_armarius/views/neighbour", { part: "facts" })
> ```

`INPUT[textArea(placeholder(What travellers see and hear and are told about it. A line or two for the maps and lists)):summary]`

Status: `INPUT[inlineSelect(option(Rumoured), option(Known), option(Visited), option(Claimed)):status]` · Known: `INPUT[inlineSelect(option(Locally), option(In the region), option(In the Tribunal), option(In the Order)):known]` · Aura: `INPUT[number:aura]`

## Regio Levels

```dataviewjs
await dv.view("_armarius/views/regio")
```

## What Lies Here

```dataviewjs
await dv.view("_armarius/views/region", { part: "map" })
```

```dataviewjs
await dv.view("_armarius/views/neighbour", { part: "connections" })
```

```dataviewjs
await dv.view("_armarius/views/appears-in")
```

## History

- 

## Notes

> [!secret]- Storyguide's notes & property reference
> Private notes for the storyguide go here.
>
> - **`within`**: the place this one lies in. A place that lies in no other is a **Region**: it gets its own page in the [[Atlas]].
> - **`tribunal`**: whose lands these are, for a region (a `type: tribunal` note).
> - **`status`**: Rumoured, Known, Visited or Claimed. Rumoured places are listed on [[Storyguide's Desk]] and show dashed on maps. **`known`**: how widely it is known, from Locally to In the Order.
> - **Regio Stack (`regio_levels`)**: a list of `{ name, realm, aura }` from shallowest to deepest; leave `regio_levels: []` for a site with no regio.
> - **What Lies Here** draws every note whose `within` is this place, and the places inside them.
