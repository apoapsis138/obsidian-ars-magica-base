---
type: story
example: true
story_kind: Tale
status: Moving
movement: By dates
lead: "[[The Millpond Nix]]"
covenant: "[[Example Covenant]]"
where: "[[The Alder Valley]]"
raised: "Spring 1220"
involves: []
position: 0
delay: 0
stages:
  - title: "Lights above the mill"
    clues: "The miller's boy swears the lights sing"
    when: "Spring 1220"
    happened: "The miller asks the covenant for help"
    otherwise: ""
    outcome: Happened
  - title: "The millwheel stops"
    clues: "The wheel stands still at midnight though the race runs full"
    when: "Summer 1220"
    happened: "The miller's daughter goes missing"
    otherwise: "The nix is bargained with, and the wheel turns again"
    outcome: ""
  - title: "The daughter at the bottom of the pond"
    clues: "Her voice in the race at dawn"
    when: "Autumn 1220"
    happened: "She is the nix's for seven years"
    otherwise: "She comes home, changed"
    outcome: ""
tags:
  - ars/story
  - example
cssclasses:
  - armarius
  - am-story
---

> [!infobox]
> # The Whispering Mill
> ```dataviewjs
> await dv.view("_armarius/views/story", { part: "facts" })
> ```

Strange lights have been seen above the old watermill downstream from [[Example Covenant]].

State: `INPUT[inlineSelect(option(Waiting), option(Moving), option(Dormant), option(Told)):status]`

## How It Stands

```dataviewjs
await dv.view("_armarius/views/story", { part: "stages" })
```

## Notes

> [!secret]- How this note works
> - A **Tale** is a story the troupe takes part in: each stage says what follows *if it happens* or *if resolved otherwise*.
> - It moves **by dates**: each stage comes in the season given by its `when` (pushed back by `delay` seasons). The clock says how far off the next one is from the saga's present.
> - Any state but `Told` keeps it under **Open stories** on [[Home]] and **Stories in Play** on [[Storyguide's Desk]].
