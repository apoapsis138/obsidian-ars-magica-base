---
type: hub
tags:
  - ars/hub
cssclasses:
  - armarius
  - am-hub
  - wide
---

# Covenants

[[Hermetic Relationships|Covenant diplomacy map]]

```base
filters:
  and:
    - type == "covenant"
properties:
  file.name:
    displayName: Covenant
  open_stories:
    displayName: Open Stories
views:
  - type: table
    name: Covenants
    order:
      - file.name
      - tribunal
      - founded
      - season
      - aura
      - realm
      - magi
      - open_stories
    sort:
      - property: founded
        direction: ASC
  - type: cards
    name: Cards
    order:
      - file.name
      - season
      - aura
      - magi
    sort:
      - property: file.name
        direction: ASC
```

## Laboratories

```base
filters:
  and:
    - type == "laboratory"
views:
  - type: table
    name: Laboratories
    order:
      - file.name
      - covenant
      - owner
      - size
      - refinement
      - general_quality
      - safety
    sort:
      - property: file.name
        direction: ASC
```
