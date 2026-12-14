---
type: hub
tags:
  - ars/hub
cssclasses:
  - armarius
  - am-hub
  - wide
---

# Atlas

*Every region of the saga: a place that lies in no other. Each card counts what lies in it and draws its map in small; open a region for its full page.*

```dataviewjs
await dv.view("_armarius/views/atlas")
```

> [!codex]- Making a region
> - **New Saga Entry > Region** starts one. Give it the Tribunal whose lands it is.
> - Then set `within` on anything that lies there (a place, a lord, a town, a covenant, a creature) to the region or to a place inside it. Places can lie inside places as deep as you like.
> - See [[The Alder Valley]] for an example.
