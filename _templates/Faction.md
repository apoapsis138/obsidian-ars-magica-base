<%*
const name = await tp.user.place_note(tp, "Neighbours/Factions", "Name of the faction");
const within = await tp.user.pick_note(tp, "place", "Based in which place?");
const answers_to = await tp.user.pick_note(tp, ["lord", "church", "faction"], "Answers to");
const covenant = await tp.user.pick_note(tp, "covenant", "Attitude toward which covenant?");
const pick = async (label, opts) => (await tp.system.suggester(opts, opts, false, label)) || "";
const faction = await pick("Kind of faction", ["Hedge coven", "Faerie court", "Gild", "Family", "Hermetic group", "People or tribe", "Spirits and beings", "Faith or sect", "Council or assembly", "Military order", "Brigands and mercenaries", "Religious community", "Estate or rank", "Other"]);
const decides = await pick("Decides by", ["Its leader", "A council", "A vote of all"]);
const attitudes = covenant ? `\n  - covenant: ${covenant}\n    start: 0\n    reasons: []` : " []";
-%>
---
type: faction
within: <% within %>
answers_to: <% answers_to %>
ruler: 
realm: 
faction: <% faction %>
decides: <% decides %>
tradition: 
members: 
rules: ""
wants: ""
offers: ""
summary: ""
detail: Sketch
hidden: false
attitudes:<% attitudes %>
favours: []
links: []
tags:
  - ars/faction
cssclasses:
  - armarius
  - am-faction
---

> [!infobox]
> # <% name %>
> ```dataviewjs
> await dv.view("_armarius/views/neighbour", { part: "facts" })
> ```

`INPUT[textArea(placeholder(What they are like at first meeting. A line or two for the Region and Codex lists)):summary]`

Kind: `INPUT[inlineSelect(option(Hedge coven), option(Faerie court), option(Gild), option(Family), option(Hermetic group), option(People or tribe), option(Spirits and beings), option(Faith or sect), option(Council or assembly), option(Military order), option(Brigands and mercenaries), option(Religious community), option(Estate or rank), option(Other)):faction]` · Decides by: `INPUT[inlineSelect(option(Its leader), option(A council), option(A vote of all)):decides]`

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

## Members of Note

- 

## How It Works

Its meetings, its secrets and what it does to those who cross it.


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
