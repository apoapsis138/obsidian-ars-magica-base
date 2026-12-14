---
type: hub
tags:
  - ars/hub
cssclasses:
  - armarius
  - am-hub
  - wide
---

# Neighbours

*Everyone and everything in the saga's world beyond the covenants, under the Region's groups. For a region at a glance, see the [[Atlas]].*

```base
filters:
  and:
    - file.inFolder("Neighbours")
properties:
  file.name:
    displayName: Name
  answers_to:
    displayName: Answers To
  within:
    displayName: Lies In
views:
  - type: table
    name: Lords
    filters:
      and:
        - type == "lord"
    order:
      - file.name
      - title
      - ruler
      - wealth
      - seat
      - answers_to
      - within
      - summary
    sort:
      - property: file.name
        direction: ASC
  - type: table
    name: Towns
    filters:
      and:
        - type == "town"
    order:
      - file.name
      - charter
      - ruler
      - population
      - answers_to
      - within
      - summary
    sort:
      - property: file.name
        direction: ASC
  - type: table
    name: The Church
    filters:
      and:
        - type == "church"
    order:
      - file.name
      - church
      - order
      - ruler
      - answers_to
      - within
      - summary
    sort:
      - property: file.name
        direction: ASC
  - type: table
    name: Universities
    filters:
      and:
        - type == "university"
    order:
      - file.name
      - school
      - rector
      - fees
      - answers_to
      - within
    sort:
      - property: file.name
        direction: ASC
  - type: table
    name: Factions
    filters:
      and:
        - type == "faction"
    order:
      - file.name
      - faction
      - decides
      - members
      - wants
      - offers
      - within
    sort:
      - property: file.name
        direction: ASC
  - type: table
    name: Customs and Lore
    filters:
      and:
        - type == "custom"
    order:
      - file.name
      - rules
      - within
    sort:
      - property: file.name
        direction: ASC
  - type: table
    name: By Region and Place
    groupBy:
      property: within
      direction: ASC
    order:
      - file.name
      - type
      - ruler
      - summary
    sort:
      - property: file.name
        direction: ASC
  - type: table
    name: Who Answers to Whom
    groupBy:
      property: answers_to
      direction: ASC
    order:
      - file.name
      - type
      - ruler
    sort:
      - property: file.name
        direction: ASC
```
