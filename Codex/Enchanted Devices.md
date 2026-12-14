---
type: hub
tags:
  - ars/hub
cssclasses:
  - armarius
  - am-hub
  - wide
---

# Enchanted Devices

```base
filters:
  and:
    - type == "device"
properties:
  file.name:
    displayName: Device
  device_type:
    displayName: Kind
views:
  - type: table
    name: Devices
    order:
      - file.name
      - device_type
      - holder
      - maker
      - talisman
    sort:
      - property: file.name
        direction: ASC
```
