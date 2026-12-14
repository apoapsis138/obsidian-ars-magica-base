---
type: university
example: true
within: "[[The Alder Valley]]"
answers_to: "[[Abbey of St. Martin]]"
ruler: 
school: Monastic school
faculties:
  - "Grammar"
  - "Rhetoric"
fees: 1
rector: "Brother Walafrid"
summary: "The abbey's school, where the valley's sons learn their letters and a few go on to Paris."
detail: Line
hidden: false
attitudes: []
favours: []
links: []
tags:
  - ars/university
  - example
cssclasses:
  - armarius
  - am-university
---

> [!infobox]
> # St. Martin's School
> ```dataviewjs
> await dv.view("_armarius/views/neighbour", { part: "facts" })
> ```

The abbey's school, where the valley's sons learn their letters. Its master quietly copies more pagan texts than his abbot knows.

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

## Masters of Note

- **Brother Walafrid**: teaches grammar, keeps the books, and asks the covenant for the loan of more.

## Notes

> [!secret]- How this sheet & its widgets work
> - The infobox is drawn from this note's properties by its kind (`_armarius/views/kinds`); blank properties are left out.
> - **`within`** puts it on the map and lists of [[The Alder Valley]]; **`answers_to`** builds *Who Answers to Whom* there and *Answering to them* here.
> - **Standing** reads `attitudes` (per covenant: `start` plus each reason's `by`, from -3 to +3) and `favours` (open ones first).
> - **Connections** reads `links` (`to`, `how`) from both sides.
