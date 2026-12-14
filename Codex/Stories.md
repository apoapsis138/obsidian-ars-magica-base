---
type: hub
tags:
  - ars/hub
cssclasses:
  - armarius
  - am-hub
  - wide
---

# Stories

*Tales, Threats and Opportunities. Threats being told also show as clocks on the [[Storyguide's Desk]].*

```base
filters:
  and:
    - type == "story"
properties:
  file.name:
    displayName: Story
  story_kind:
    displayName: Kind
  status:
    displayName: State
views:
  - type: table
    name: By Kind
    groupBy:
      property: story_kind
      direction: ASC
    order:
      - file.name
      - status
      - lead
      - movement
      - where
      - raised
    sort:
      - property: file.name
        direction: ASC
  - type: table
    name: By State
    groupBy:
      property: status
      direction: ASC
    order:
      - file.name
      - story_kind
      - lead
      - covenant
      - raised
    sort:
      - property: file.name
        direction: ASC
  - type: table
    name: By Where
    groupBy:
      property: where
      direction: ASC
    order:
      - file.name
      - story_kind
      - status
      - lead
    sort:
      - property: file.name
        direction: ASC
```
