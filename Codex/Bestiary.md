---
type: hub
tags:
  - ars/hub
cssclasses:
  - armarius
  - am-hub
  - wide
---

# Bestiary

```base
filters:
  and:
    - type == "creature"
properties:
  file.name:
    displayName: Creature
  might_form:
    displayName: Might Form
  within:
    displayName: Found At
views:
  - type: table
    name: By Realm
    groupBy:
      property: realm
      direction: ASC
    order:
      - file.name
      - might
      - might_form
      - size
      - within
    sort:
      - property: file.name
        direction: ASC
  - type: table
    name: All Creatures
    order:
      - file.name
      - realm
      - might
      - might_form
      - within
      - source
    sort:
      - property: file.name
        direction: ASC
```
