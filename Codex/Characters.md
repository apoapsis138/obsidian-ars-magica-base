---
type: hub
tags:
  - ars/hub
cssclasses:
  - armarius
  - am-hub
  - wide
---

# Characters

[[Hermetic Relationships|Hermetic lineages]]

```base
filters:
  and:
    - file.inFolder("Characters")
properties:
  file.name:
    displayName: Name
  house:
    displayName: House
  covenant:
    displayName: Covenant
  age:
    displayName: Age
  top_arts:
    displayName: Best Arts
  warping:
    displayName: Warping
  record:
    displayName: Record
views:
  - type: table
    name: Player Characters
    filters:
      and:
        - pc == true
    order:
      - file.name
      - type
      - house
      - covenant
      - age
      - player
    sort:
      - property: file.name
        direction: ASC
  - type: table
    name: Magi
    filters:
      and:
        - type == "magus"
    order:
      - file.name
      - house
      - covenant
      - age
      - top_arts
      - warping
    sort:
      - property: file.name
        direction: ASC
  - type: table
    name: Magi by House
    filters:
      and:
        - type == "magus"
    groupBy:
      property: house
      direction: ASC
    order:
      - file.name
      - covenant
      - age
      - top_arts
    sort:
      - property: file.name
        direction: ASC
  - type: table
    name: Companions
    filters:
      and:
        - type == "companion"
    order:
      - file.name
      - covenant
      - age
    sort:
      - property: file.name
        direction: ASC
  - type: table
    name: Grogs
    filters:
      and:
        - type == "grog"
    order:
      - file.name
      - covenant
      - age
    sort:
      - property: file.name
        direction: ASC
  - type: table
    name: By Covenant
    groupBy:
      property: covenant
      direction: ASC
    order:
      - file.name
      - type
      - house
      - age
    sort:
      - property: file.name
        direction: ASC
```
