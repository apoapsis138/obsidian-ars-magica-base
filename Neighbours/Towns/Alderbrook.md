---
type: town
example: true
within: "[[The Alder Valley]]"
answers_to: "[[Baron Heinrich]]"
ruler: "Burgomaster Ulrich"
charter: Noble lord
council: 6
population: 650
market: "Thursdays; a wool fair at Michaelmas"
guilds:
  - "[[The River Barge Guild]]"
  - "Weavers"
summary: "A timber-framed market town at the ford, where the covenfolk buy salt, iron and parchment."
detail: Sketch
hidden: false
attitudes:
  - covenant: "[[Example Covenant]]"
    start: 1
    reasons: []
favours: []
links: []
tags:
  - ars/town
  - example
cssclasses:
  - armarius
  - am-town
---

> [!infobox]
> # Alderbrook
> ```dataviewjs
> await dv.view("_armarius/views/neighbour", { part: "facts" })
> ```

A timber-framed market town at the river ford half a day's ride below [[Example Covenant]], where covenfolk buy salt, iron, and parchment and hear news from the valley.

## Standing

```dataviewjs
await dv.view("_armarius/views/neighbour", { part: "standing" })
```

## Connections

```dataviewjs
await dv.view("_armarius/views/neighbour", { part: "connections" })
```

```dataviewjs
await dv.view("_armarius/views/appears-in")
```

## Council and People of Note

- **Burgomaster Ulrich**: a wool merchant who would rather not choose between the baron and the covenant.

## Market and Trade

Wool and timber go downriver; salt, iron and wine come up. The Michaelmas fair draws buyers from the lowlands.

## Notes

> [!secret]- How this sheet & its widgets work
> - The infobox is drawn from this note's properties by its kind (`_armarius/views/kinds`); blank properties are left out.
> - **`within`** puts it on the map and lists of [[The Alder Valley]]; **`answers_to`** builds *Who Answers to Whom* there and *Answering to them* here.
> - **Standing** reads `attitudes` (per covenant: `start` plus each reason's `by`, from -3 to +3) and `favours` (open ones first).
> - **Connections** reads `links` (`to`, `how`) from both sides.
