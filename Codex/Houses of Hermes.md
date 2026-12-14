---
type: hub
tags:
  - ars/hub
cssclasses:
  - armarius
  - am-hub
  - wide
---

# Houses of Hermes

```dataview
TABLE WITHOUT ID file.link AS "House", length(filter(file.inlinks, (l) => meta(l).path and contains(meta(l).path, "Characters/Magi"))) AS "Magi in the saga"
WHERE type = "house"
SORT file.name ASC
```
