---
type: hub
tags:
  - ars/hub
cssclasses:
  - armarius
  - am-hub
  - wide
---

# Places

*Every place, from regions down to a single spring. For each region's map, see the [[Atlas]]; a region is a place with no `within`.*

```base
filters:
  and:
    - type == "place"
properties:
  file.name:
    displayName: Place
views:
  - type: table
    name: All Places
    order:
      - file.name
      - realm
      - aura
      - within
      - status
      - known
    sort:
      - property: file.name
        direction: ASC
  - type: table
    name: By Region
    groupBy:
      property: within
      direction: ASC
    order:
      - file.name
      - realm
      - aura
      - status
    sort:
      - property: file.name
        direction: ASC
  - type: table
    name: By Realm
    groupBy:
      property: realm
      direction: ASC
    order:
      - file.name
      - aura
      - within
    sort:
      - property: file.name
        direction: ASC
  - type: table
    name: Regiones
    filters:
      and:
        - regio_levels != null
    order:
      - file.name
      - realm
      - aura
      - within
    sort:
      - property: file.name
        direction: ASC
```
