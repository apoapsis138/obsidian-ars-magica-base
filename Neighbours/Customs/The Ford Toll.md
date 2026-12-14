---
type: custom
example: true
within: "[[The Alder Valley]]"
realm: 
rules: "Anyone crossing at Alderbrook pays a penny a cart, or a song if they have no penny"
wants: "Respect for the ford's spirit, which the old folk still leave bread for"
offers: "Safe crossing, even in spring flood"
summary: "A penny a cart at the ford, or a song: older than the baron's toll, and kept by the riverfolk."
detail: Line
hidden: false
links: []
tags:
  - ars/custom
  - example
cssclasses:
  - armarius
  - am-custom
---

> [!infobox]
> # The Ford Toll
> ```dataviewjs
> await dv.view("_armarius/views/neighbour", { part: "facts" })
> ```

A penny a cart at the ford, or a song if you have no penny. The custom is older than the baron's toll, and the riverfolk say the Alder remembers who did not pay.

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

## In Play

A character who refuses the toll risks the river's ill will: a botch die on any roll to cross or to fish the Alder until they make amends.

## Notes

> [!secret]- How this sheet & its widgets work
> - The infobox is drawn from this note's properties by its kind (`_armarius/views/kinds`); blank properties are left out.
> - **`within`** puts it on the map and lists of [[The Alder Valley]]; **`answers_to`** builds *Who Answers to Whom* there and *Answering to them* here.
> - **Standing** reads `attitudes` (per covenant: `start` plus each reason's `by`, from -3 to +3) and `favours` (open ones first).
> - **Connections** reads `links` (`to`, `how`) from both sides.
