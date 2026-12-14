---
type: church
example: true
within: "[[The Alder Valley]]"
answers_to: ""
ruler: "Abbot Anselm"
realm: Divine
church: Monastery or nunnery
order: Benedictine
saint: "St. Martin of Tours"
founded: 1094
aura: 
summary: "A quiet Benedictine abbey above the river road, with a good scriptorium and a careful welcome."
detail: Sketch
hidden: false
attitudes:
  - covenant: "[[Example Covenant]]"
    start: 0
    reasons:
      - why: "The covenant lent the scriptorium a copy of Boethius"
        by: 1
        when: "Winter 1219"
favours:
  - what: "Lent a copy of Boethius to copy"
    owed_by: "[[Abbey of St. Martin]]"
    owed_to: "[[Example Covenant]]"
    since: "Winter 1219"
    repaid: ""
links: []
tags:
  - ars/church
  - example
cssclasses:
  - armarius
  - am-church
---

> [!infobox]
> # Abbey of St. Martin
> ```dataviewjs
> await dv.view("_armarius/views/neighbour", { part: "facts" })
> ```

A quiet Benedictine abbey overlooking the river road near [[Alderbrook]], known for its scriptorium and its cautious hospitality toward travelling scholars.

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

## Clergy

- **Abbot Anselm**: learned, cautious, and curious about the magi.
- **Brother Walafrid**: the armarius, keeper of the books.

## Relics and Holy Places

A fragment of St. Martin's cloak, shown on his feast day (11 November).

## Notes

> [!secret]- How this sheet & its widgets work
> - The infobox is drawn from this note's properties by its kind (`_armarius/views/kinds`); blank properties are left out.
> - **`within`** puts it on the map and lists of [[The Alder Valley]]; **`answers_to`** builds *Who Answers to Whom* there and *Answering to them* here.
> - **Standing** reads `attitudes` (per covenant: `start` plus each reason's `by`, from -3 to +3) and `favours` (open ones first).
> - **Connections** reads `links` (`to`, `how`) from both sides.
> - A church's **Dominion aura** follows from its kind (here 5) unless `aura` is written.
