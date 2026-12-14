<%*
const name = await tp.user.place_note(tp, "Enchanted Devices", "Name of the device");
const holder = await tp.user.pick_note(tp, ["magus", "companion", "grog", "covenant"], "Held by");
const maker = await tp.user.pick_note(tp, "magus", "Made by");
const now = tp.user.saga_now();
-%>
---
type: device
holder: <% holder %>
maker: <% maker %>
device_type: Invested Device
talisman: false
tags:
  - ars/device
cssclasses:
  - armarius
  - am-device
---

> [!infobox]
> # <% name %>
> ###### Enchanted Device
> | | |
> | --- | --- |
> | **Kind** | Invested Device |
> | **Held by** | <% holder.replace(/"/g, '') %> |
> | **Made by** | <% maker.replace(/"/g, '') %> |
> | **Vis opened** |  |

What it looks like and how it is triggered.

## Materials

-

## Effects

### Effect name

*Technique Form level · R/D/T · uses per day · Penetration · trigger*

What it does.

## Notes

> [!secret]- Storyguide's notes
> Private notes for the storyguide.
