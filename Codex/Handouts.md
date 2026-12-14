---
type: hub
tags:
  - ars/hub
cssclasses:
  - armarius
  - am-hub
  - wide
---

# Handouts

```base
filters:
  and:
    - type == "handout"
properties:
  file.name:
    displayName: Handout
views:
  - type: cards
    name: Handouts
    order:
      - file.name
      - given
    sort:
      - property: file.name
        direction: ASC
```
