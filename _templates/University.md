<%*
const name = await tp.user.place_note(tp, "Neighbours/Universities", "Name of the university or school");
const within = await tp.user.pick_note(tp, "place", "Lies in which place?");
const answers_to = await tp.user.pick_note(tp, ["church", "lord"], "Answers to (its chancellor, bishop or patron)");
const covenant = await tp.user.pick_note(tp, "covenant", "Attitude toward which covenant?");
const pick = async (label, opts) => (await tp.system.suggester(opts, opts, false, label)) || "";
const school = await pick("School", ["University", "Cathedral school", "Monastic school", "Urban school", "Urban parish school", "Rural parish school"]);
const attitudes = covenant ? `\n  - covenant: ${covenant}\n    start: 0\n    reasons: []` : " []";
-%>
---
type: university
within: <% within %>
answers_to: <% answers_to %>
ruler: 
school: <% school %>
faculties: []
fees: 
rector: 
summary: ""
detail: Sketch
hidden: false
attitudes:<% attitudes %>
favours: []
links: []
tags:
  - ars/university
cssclasses:
  - armarius
  - am-university
---

> [!infobox]
> # <% name %>
> ```dataviewjs
> await dv.view("_armarius/views/neighbour", { part: "facts" })
> ```

`INPUT[textArea(placeholder(What they are like at first meeting. A line or two for the Region and Codex lists)):summary]`

School: `INPUT[inlineSelect(option(University), option(Cathedral school), option(Monastic school), option(Urban school), option(Urban parish school), option(Rural parish school)):school]`

Detail: `INPUT[inlineSelect(option(Line), option(Sketch), option(Full)):detail]` · Hidden from the troupe: `INPUT[toggle:hidden]`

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

- 

## What It Teaches

Its faculties, its texts and its famous disputations.


## Notes

> [!secret]- Storyguide's notes & property reference
> Private notes for the storyguide go here.
>
> - **Facts** (infobox) come from this note's properties, by its kind (`_armarius/views/kinds`). Leave a property blank to hide it.
> - **`within`** is the place it lies in: that puts it on its Region's map and lists. **`answers_to`** is its liege, bishop or master.
> - **`attitudes`**: one entry per covenant, `{covenant, start, reasons}`; each reason is `{why, by, when}` with `by` like `+1` or `-1`. The score is the start plus every reason, from -3 (Hostile) to +3 (Devoted).
> - **`favours`**: `{what, owed_by, owed_to, since, repaid}`. Leave `repaid` blank while it is still owed.
> - **`links`**: `{to, how}` for a rival, an ally, kin. They show on both notes.
> - **`detail`** (Line, Sketch, Full) is how much of it is written down; **`hidden: true`** keeps it secret from the troupe (it shows dashed on maps).
