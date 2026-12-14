<%*
const name = await tp.user.place_note(tp, "Play/Stories", "Name of the story");
const KINDS = ["Tale", "Threat", "Opportunity"];
const kind = (await tp.system.suggester(["Tale: a story the troupe takes part in", "Threat: a story that grows if left alone", "Opportunity: a chance that closes if it is not taken"], KINDS, false, "Kind")) || "Tale";
const MOVES = ["Waits for the troupe", "By dates", "Along a track", "By an omen count"];
const movement = (await tp.system.suggester(MOVES, MOVES, false, "How do its stages come?")) || MOVES[0];
const LEAD = { Tale: "Who", Threat: "Antagonist", Opportunity: "Offered by" }[kind];
const lead = await tp.user.pick_note(tp, ["lord", "town", "church", "university", "faction", "creature", "magus", "companion", "grog"], `${LEAD} (optional)`);
const covenant = await tp.user.pick_note(tp, "covenant", "Covenant");
const where = await tp.user.pick_note(tp, ["place", "town", "covenant"], "Where");
const now = tp.user.saga_now();
const OUT = {
  Tale: ["happened", "otherwise"],
  Threat: ["ignored", "stopped", "turned"],
  Opportunity: ["missed", "taken"],
}[kind];
const stage = (n) => `\n  - title: "Stage ${n}"\n    clues: ""` +
  (movement === "By dates" ? `\n    when: ""` : "") +
  (movement === "Along a track" || movement === "By an omen count" ? `\n    at: ${n * 2}` : "") +
  OUT.map((k) => `\n    ${k}: ""`).join("") + `\n    outcome: ""`;
const stages = [1, 2, 3].map(stage).join("");
-%>
---
type: story
story_kind: <% kind %>
status: Waiting
movement: <% movement %>
lead: <% lead %>
covenant: <% covenant %>
where: <% where %>
raised: "<% now.season %> <% now.year %>"
involves: []
position: 0
delay: 0
stages:<% stages %>
tags:
  - ars/story
cssclasses:
  - armarius
  - am-story
---

> [!infobox]
> # <% name %>
> ```dataviewjs
> await dv.view("_armarius/views/story", { part: "facts" })
> ```

The hook, as the characters first meet it.

State: `INPUT[inlineSelect(option(Waiting), option(Moving), option(Dormant), option(Told)):status]` · Kind: `INPUT[inlineSelect(option(Tale), option(Threat), option(Opportunity)):story_kind]` · Position: `INPUT[number:position]`

## How It Stands

```dataviewjs
await dv.view("_armarius/views/story", { part: "stages" })
```

## Who and Where

- 

## Sessions

```dataview
LIST session_date
FROM [[]] AND "Play/Sessions"
SORT file.name ASC
```

## Resolution

## Notes

> [!secret]- Storyguide only: what is really going on, and how this sheet works
> What is really going on, and what happens if the characters do nothing.
>
> - **Kind** (`story_kind`): **Tale** (stages say what follows *if it happens* or *if resolved otherwise*), **Threat** (*if ignored*, *if stopped*, *if turned*) or **Opportunity** (*if missed*, *if taken*). The lead is called Who, Antagonist or Offered by.
> - **Movement**: *Waits for the troupe* (you mark each stage), *By dates* (each stage has a `when` like `Summer 1220`; `delay` pushes every stage still to come), *Along a track* or *By an omen count* (each stage has an `at`, reached when `position` gets there).
> - **Stages**: give each a `title` and `clues`, and fill in what follows under its kind's outcomes. When a stage comes, set its `outcome` to one of the kind's outcomes (Happened, Stopped, Turned, Missed, Taken, Resolved otherwise). Reached stages fill in the clock.
> - **State** (`status`): Waiting, Moving, Dormant or Told. Any state but Told keeps it on [[Home]] and [[Storyguide's Desk]]; Threats also show under **Threat Clocks**.
> - **`where`** puts it on its Region's page; **`lead`** and **`involves`** list it on those notes under *In the Saga*.
