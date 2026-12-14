---
type: hub
tags:
  - ars/hub
cssclasses:
  - armarius
  - am-hub
  - wide
---

# Sessions

```base
filters:
  and:
    - type == "session"
properties:
  file.name:
    displayName: Session
  session_date:
    displayName: Played
views:
  - type: table
    name: Sessions
    order:
      - file.name
      - session_date
      - season
      - year
      - covenant
    sort:
      - property: session_number
        direction: ASC
```
