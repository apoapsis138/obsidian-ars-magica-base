---
type: hub
tags:
  - ars/hub
cssclasses:
  - armarius
  - am-hub
  - wide
---

# Library

```base
filters:
  and:
    - type == "book"
properties:
  file.name:
    displayName: Book
  book_type:
    displayName: Kind
  owner:
    displayName: Held By
views:
  - type: table
    name: By Covenant
    groupBy:
      property: owner
      direction: ASC
    order:
      - file.name
      - book_type
      - subject
      - level
      - quality
    sort:
      - property: file.name
        direction: ASC
  - type: table
    name: By Kind
    groupBy:
      property: book_type
      direction: ASC
    order:
      - file.name
      - subject
      - level
      - quality
      - owner
    sort:
      - property: subject
        direction: ASC
  - type: table
    name: All Books
    order:
      - file.name
      - book_type
      - subject
      - level
      - quality
      - language
      - owner
    sort:
      - property: file.name
        direction: ASC
```
