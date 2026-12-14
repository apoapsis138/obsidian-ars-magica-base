<%*
const name = await tp.user.place_note(tp, "Neighbours/Lords", "Name of the lord or lordship");
const within = await tp.user.pick_note(tp, "place", "Lands in which place?");
const answers_to = await tp.user.pick_note(tp, ["lord", "church"], "Liege");
const covenant = await tp.user.pick_note(tp, "covenant", "Attitude toward which covenant?");
const pick = async (label, opts) => (await tp.system.suggester(opts, opts, false, label)) || "";
const title = await pick("Title", ["Landed noble", "Baron", "Count or earl", "Duke"]);
const wealth = await pick("Wealth", ["Poor", "Average", "Wealthy"]);
const attitudes = covenant ? `\n  - covenant: ${covenant}\n    start: 0\n    reasons: []` : " []";
-%>
---
type: lord
within: <% within %>
answers_to: <% answers_to %>
ruler: 
title: <% title %>
wealth: <% wealth %>
manors: 
seat: 
coin: 
summary: ""
detail: Sketch
hidden: false
attitudes:<% attitudes %>
favours: []
links: []
arms:
  field: Or
  division: Plain
  charge: Lion
  charge_tincture: Sable
  count: 1
  motto: ""
tags:
  - ars/lord
cssclasses:
  - armarius
  - am-lord
---

> [!infobox]
> # <% name %>
> ```dataviewjs
> await dv.view("_armarius/views/heraldry")
> ```
> ```dataviewjs
> await dv.view("_armarius/views/neighbour", { part: "facts" })
> ```

`INPUT[textArea(placeholder(What they are like at first meeting. A line or two for the Region and Codex lists)):summary]`

Title: `INPUT[inlineSelect(option(Landed noble), option(Baron), option(Count or earl), option(Duke)):title]` · Wealth: `INPUT[inlineSelect(option(Poor), option(Average), option(Wealthy)):wealth]`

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

## Household and People of Note

- 

## Manors and Holdings

| Manor | Held by | Worth | Notes |
| --- | --- | --- | --- |
|  |  |  |  |

## What They Want from the Covenant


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
