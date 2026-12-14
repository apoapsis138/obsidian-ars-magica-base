---
type: book
example: true
owner: "[[Example Covenant]]"
book_type: Art Summa
subject: Vim
level: 10
quality: 12
language: Latin
tags:
  - ars/book
  - example
cssclasses:
  - armarius
  - am-book
---

> [!infobox]
> # On the Nature of Vis
> ###### Book
> | | |
> | --- | --- |
> | **Kind** | Art Summa |
> | **Subject** | Vim |
> | **Level** | 10 |
> | **Quality** | 12 |
> | **Language** | Latin |
> | **Held by** | [[Example Covenant]] |

A stout red-leather summa on the fundamentals of Vim, kept on the top shelf of [[Example Covenant]]. Because `owner` links to that covenant, it appears automatically in its **Library** bookshelf widget.

> [!secret]- How this note works
> - `type: book` + `owner: "[[Example Covenant]]"` places this book automatically on that covenant's **Bookshelf** widget (`_armarius/views/bookshelf`) and in [[Library]].
> - `book_type` picks the shelf and spine colour/width: `"Art Summa"` / `"Ability Summa"` (wide crimson leather), `"Tractatus"` (medium brown leather), or `"Lab Text"` (slim green leather).
> - `subject`, `level`, and `quality` control shelf sorting (canonical Arts order first, then Abilities A–Z), tooltips, and the table view.
