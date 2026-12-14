---
type: faction
example: true
within: "[[Alderbrook]]"
answers_to: "[[Alderbrook]]"
ruler: "Master Dietrich"
realm: 
faction: Gild
decides: A council
tradition: 
members: 30
rules: "No member carries for a stranger without the council's leave"
wants: "The baron's tolls lowered"
offers: "Freight to the lowland fairs, and news from them"
summary: "The barge masters and toll factors who carry the valley's freight."
detail: Sketch
hidden: false
attitudes:
  - covenant: "[[Example Covenant]]"
    start: 0
    reasons: []
favours:
  - what: "Carried last winter's salt on credit"
    owed_by: "[[Konrad the Factor]]"
    owed_to: "[[The River Barge Guild]]"
    since: "Winter 1219"
    repaid: ""
links:
  - to: "[[Baron Heinrich]]"
    how: "resents his tolls"
tags:
  - ars/faction
  - example
cssclasses:
  - armarius
  - am-faction
---

> [!infobox]
> # The River Barge Guild
> ```dataviewjs
> await dv.view("_armarius/views/neighbour", { part: "facts" })
> ```

An influential guild controlling river freight between [[Alderbrook]] and the lowland fairs. [[Konrad the Factor]] owes them a favour from last winter's salt shipment.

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

## Members of Note

- **Master Dietrich**: head of the council, owns four barges.

## Notes

> [!secret]- How this sheet & its widgets work
> - The infobox is drawn from this note's properties by its kind (`_armarius/views/kinds`); blank properties are left out.
> - **`within`** puts it on the map and lists of [[The Alder Valley]]; **`answers_to`** builds *Who Answers to Whom* there and *Answering to them* here.
> - **Standing** reads `attitudes` (per covenant: `start` plus each reason's `by`, from -3 to +3) and `favours` (open ones first).
> - **Connections** reads `links` (`to`, `how`) from both sides.
