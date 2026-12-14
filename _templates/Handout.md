<%*
const name = await tp.user.place_note(tp, "Play/Handouts", "Title of the handout");
const now = tp.user.saga_now();
-%>
---
type: handout
given: "<% now.season %> <% now.year %>"
tags:
  - ars/handout
cssclasses:
  - armarius
  - am-handout
---

# <% name %>

*Given to the troupe in <% now.season %> <% now.year %>.*

Write the handout here: a letter, a map, or a page from a book.
