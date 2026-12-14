---
type: place
example: true
within: "[[The Alder Valley]]"
tribunal: 
realm: Magic
aura: 3
status: Claimed
known: In the Tribunal
summary: "A clear spring under three silver birches, with a regio above it. The covenant stands beside it."
hidden: false
regio_levels:
  - name: "The Mist-Ringed Glade"
    realm: Magic
    aura: 5
  - name: "The Glass Cistern"
    realm: Magic
    aura: 7
links: []
tags:
  - ars/place
  - example
cssclasses:
  - armarius
  - am-place
---

> [!infobox]
> # The Silver Spring
> ```dataviewjs
> await dv.view("_armarius/views/neighbour", { part: "facts" })
> ```

A clear mountain spring tucked beneath three ancient silver birches just beyond the walls of [[Example Covenant]]. At dawn in Spring, dew gathers on the moss as Aquam vis, and those who step through the mist with Second Sight find deeper levels of the regio above.

## Regio Levels

```dataviewjs
await dv.view("_armarius/views/regio")
```

## What Lies Here

```dataviewjs
await dv.view("_armarius/views/region", { part: "map" })
```

```dataviewjs
await dv.view("_armarius/views/appears-in")
```

## Notes

> [!secret]- How this sheet & its widgets work
> - **Regio Stack (`_armarius/views/regio`)**: reads the place's ground-level `realm` and `aura`, plus the `regio_levels` list (each item having `name`, `realm`, and `aura`, listed from shallowest to deepest).
> - **What Lies Here** draws every note whose `within` is this place: the covenant and the nix.
> - `status` is Rumoured, Known, Visited or Claimed; Rumoured places are listed on [[Storyguide's Desk]]. `known` is how widely it is known.
