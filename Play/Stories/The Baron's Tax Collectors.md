---
type: story
example: true
story_kind: Threat
status: Moving
movement: Waits for the troupe
lead: "[[Baron Heinrich]]"
covenant: "[[Example Covenant]]"
where: "[[The Alder Valley]]"
raised: "Winter 1219"
involves:
  - "[[Alderbrook]]"
position: 0
delay: 0
stages:
  - title: "Rumours at the market"
    clues: "Covenfolk hear that the baron's reeve asks who cuts timber on the ridge"
    ignored: "The reeve writes to the baron that the covenant owes ten years' dues"
    stopped: ""
    turned: ""
    outcome: Happened
  - title: "A clerk inspects the valley road"
    clues: "A clerk counts carts of timber and wool coming down from the ridge"
    ignored: "The reeve draws up a writ"
    stopped: "Bribe or charm the clerk; the count is lost"
    turned: "Convince the clerk the timber is the abbey's"
    outcome: Happened
  - title: "The writ"
    clues: "The Reeve's Writ is nailed to the covenant gate"
    ignored: "The bailiff comes with armed men"
    stopped: "Pay the dues, or produce a charter"
    turned: "Show the baron the abbey cuts more than the covenant"
    outcome: ""
  - title: "Bailiff and armed men"
    clues: "Twenty men at the gate, asking for silver or hostages"
    ignored: "The baron petitions the bishop"
    stopped: "Turn them away without bloodshed"
    turned: "Win the bailiff over"
    outcome: ""
  - title: "The baron petitions the bishop"
    clues: "A letter to the see names the covenant's magi as sorcerers"
    ignored: "A Tribunal case over interference with the mundanes"
    stopped: ""
    turned: ""
    outcome: ""
tags:
  - ars/story
  - example
cssclasses:
  - armarius
  - am-story
---

> [!infobox]
> # The Baron's Tax Collectors
> ```dataviewjs
> await dv.view("_armarius/views/story", { part: "facts" })
> ```

The local baron's new reeve has noticed timber and wool moving down from the ridge and is asking awkward questions about charter rights and overdue forestry dues.

State: `INPUT[inlineSelect(option(Waiting), option(Moving), option(Dormant), option(Told)):status]` · Kind: `INPUT[inlineSelect(option(Tale), option(Threat), option(Opportunity)):story_kind]`

## How It Stands

```dataviewjs
await dv.view("_armarius/views/story", { part: "stages" })
```

## Notes

> [!secret]- How this sheet & its widgets work
> - A **Threat** is a story that grows if left alone: each stage says what follows *if ignored*, *if stopped* and *if turned*. Its lead is the **Antagonist** (`lead`).
> - It **waits for the troupe**: set a stage's `outcome` (Happened, Stopped, Turned) when it comes. Reached stages fill the clock here, under **Threat Clocks** on [[Storyguide's Desk]], and on the season board.
> - `where` lists it on [[The Alder Valley]]; `lead` and `involves` list it under *In the Saga* on [[Baron Heinrich]] and [[Alderbrook]].
