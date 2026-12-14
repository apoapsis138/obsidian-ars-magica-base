---
type: hub
tags:
  - ars/hub
cssclasses:
  - armarius
  - am-hub
  - wide
---

# Grimoire

Every spell known in the saga. A magus's own spell book is on their page.

```base
filters:
  and:
    - type == "spell"
properties:
  file.name:
    displayName: Spell
views:
  - type: table
    name: By Technique
    groupBy:
      property: technique
      direction: ASC
    order:
      - file.name
      - form
      - level
      - range
      - duration
      - target
    sort:
      - property: form
        direction: ASC
      - property: level
        direction: ASC
  - type: table
    name: By Form
    groupBy:
      property: form
      direction: ASC
    order:
      - file.name
      - technique
      - level
      - range
      - duration
      - target
    sort:
      - property: technique
        direction: ASC
      - property: level
        direction: ASC
  - type: table
    name: Rituals
    filters:
      and:
        - ritual == true
    order:
      - file.name
      - technique
      - form
      - level
    sort:
      - property: level
        direction: ASC
  - type: table
    name: All Spells
    order:
      - file.name
      - technique
      - form
      - level
      - range
      - duration
      - target
      - source
    sort:
      - property: file.name
        direction: ASC
```

## Spell Books by Covenant

```dataview
TABLE WITHOUT ID covenant AS "Covenant", length(unique(flat(rows.spells))) AS "Spells known", length(rows) AS "Magi"
FROM "Characters"
WHERE type = "magus" AND spells
GROUP BY covenant
SORT length(rows) DESC
```
