<%*
const name = await tp.user.place_note(tp, "Library/Books", "Title of the book");
const owner = await tp.user.pick_note(tp, ["covenant", "magus", "companion"], "Held by");
const KINDS = ["Art Summa", "Ability Summa", "Tractatus", "Lab Text"];
const book_type = (await tp.system.suggester(KINDS, KINDS, false, "Kind of book")) || "Tractatus";
const now = tp.user.saga_now();
-%>
---
type: book
owner: <% owner %>
book_type: <% book_type %>
subject: ""
level: 
quality: 
language: Latin
tags:
  - ars/book
cssclasses:
  - armarius
  - am-book
---

> [!infobox]
> # <% name %>
> ###### Book
> | | |
> | --- | --- |
> | **Kind** | <% book_type %> |
> | **Subject** |  |
> | **Level** |  |
> | **Quality** |  |
> | **Language** | Latin |
> | **Author** |  |
> | **Held by** | <% owner.replace(/"/g, '') %> |

What it is, who wrote it, and what it looks like.

## Read or Referenced By

```dataview
LIST
FROM [[]] AND -"Covenants"
```

## Notes

> [!secret]- Storyguide's notes & property reference
> - `owner` links this book onto that covenant's **Bookshelf** widget.
> - `book_type` sets shelf & spine style (`Art Summa` / `Ability Summa` crimson, `Tractatus` brown, `Lab Text` green); `subject`, `level`, and `quality` control shelf order and tooltips.
