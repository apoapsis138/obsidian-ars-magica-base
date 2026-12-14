---
type: lord
example: true
within: "[[The Alder Valley]]"
answers_to: ""
ruler: "Heinrich von Falkenberg"
title: Baron
wealth: Average
manors: 8
seat: "Falkenberg Keep"
coin: 40
summary: "The valley's lord: pragmatic, short of silver after a bad harvest, and newly curious about the ridge."
detail: Sketch
hidden: false
attitudes:
  - covenant: "[[Example Covenant]]"
    start: 0
    reasons:
      - why: "His reeve found the covenant's forestry dues unpaid"
        by: -1
        when: "Spring 1220"
favours: []
links:
  - to: "[[Abbey of St. Martin]]"
    how: "quarrels over the mill rights"
arms:
  field: Or
  division: Plain
  charge: Lion
  charge_tincture: Sable
  count: 1
  motto: "Fide et Ferro"
tags:
  - ars/lord
  - example
cssclasses:
  - armarius
  - am-lord
---

> [!infobox]
> # Baron Heinrich
> ```dataviewjs
> await dv.view("_armarius/views/heraldry")
> ```
> ```dataviewjs
> await dv.view("_armarius/views/neighbour", { part: "facts" })
> ```

The local secular lord holding the valley below [[Example Covenant]]. Pragmatic and strapped for silver after a bad harvest, he has sent his reeve to audit forestry rights along the ridge.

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

## Household and People of Note

- **The Reeve, Gottfried**: careful, literate, and ambitious; he drives [[The Baron's Tax Collectors]].
- **Lady Adelheid**: the baron's wife, who corresponds with the abbot.

## What They Want from the Covenant

Silver, or failing that a clear charter of forest rights he can tax.

## Notes

> [!secret]- How this sheet & its widgets work
> - The infobox is drawn from this note's properties by its kind (`_armarius/views/kinds`); blank properties are left out.
> - **`within`** puts it on the map and lists of [[The Alder Valley]]; **`answers_to`** builds *Who Answers to Whom* there and *Answering to them* here.
> - **Standing** reads `attitudes` (per covenant: `start` plus each reason's `by`, from -3 to +3) and `favours` (open ones first).
> - **Connections** reads `links` (`to`, `how`) from both sides.
> - **Heraldry (`_armarius/views/heraldry`)**: renders the shield from `arms` (`field`, `division`, `second`, `charge`, `charge_tincture`, `count`, `motto`).
