---
type: place
example: true
region: true
within: 
tribunal: "[[Example Tribunal]]"
realm: Mundane
aura: 0
status: Known
known: In the region
summary: "A wooded river valley under the ridge: one baron, one market town, one abbey, and a covenant above them all."
regio_levels: []
links: []
tags:
  - ars/place
  - ars/region
  - example
cssclasses:
  - armarius
  - am-place
  - am-region
  - wide
---

> [!infobox]
> # The Alder Valley
> ```dataviewjs
> await dv.view("_armarius/views/neighbour", { part: "facts" })
> ```

A wooded river valley under the ridge: one baron, one market town, one abbey, and a covenant above them all. The river road carries salt and wool down to the lowland fairs, and the forest rights along the ridge have never been written down.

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

The Alder runs fast and cold from the ridge to the ford at [[Alderbrook]], then slow through water-meadows. Oak and beech on the slopes, alder and willow by the river; the valley road is passable from Easter to Michaelmas.

## Customs and Lore

- [[The Ford Toll]]

## Notes

> [!secret]- How this page works
> - A **region** is a place that lies in no other (its `within` is blank). It is listed in the [[Atlas]].
> - The **Map** draws every place inside it as a tile in its realm's colour, nested as they lie, with everything else as marks on the place it lies in: green or red when a covenant's attitude toward it is above or below 0, dashed when it is `hidden` from the troupe or only rumoured.
> - **Who and What Lies Here** groups them as Armarius's Region page does; **Who Answers to Whom** follows `answers_to`.
