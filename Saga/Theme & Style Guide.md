---
type: guide
cssclasses:
  - armarius
tags:
  - ars/guide
---

> [!infobox]
> # Theme & Style Guide
> ###### Live Reference & Showcase
> | | |
> |---|---|
> | **Theme** | Armarius (Standalone) |
> | **Houses** | Scriptorum + 13 Houses + Dark Grimoire |
> | **Controls** | Settings → Style Settings → Armarius |

Welcome to the live showcase for the **Armarius** Obsidian theme. Because this note carries `cssclasses: [armarius]` and opens with an infobox, viewing it in **Reading View** lets you switch Houses and toggle every embellishment in **Style Settings → Armarius** and watch the page transform live.

> [!gloss]
> On screens 1200 px or wider, `[!gloss]` callouts float into the left margin with a manicule (`☞`).

---

## House Themes & Family Forms

Open **Settings → Style Settings → Armarius → House & Surfaces → House / Sub-theme** to switch between **Scriptorum**, all **13 Houses of Hermes** (each adapting automatically to Obsidian's Light / Dark mode), and **Dark Grimoire** (always dark).

Each House brings its own colour palette, bespoke tileable paper texture, sidebar & empty-tab sigil watermark, and its **House family's** typography and ornaments:

| Family | Houses | Heading Font & Ornaments |
|---|---|---|
| Scriptorum | Scriptorum, Dark Grimoire | Uncial Antiqua · gilt flourishes & fleurons (`❦`) |
| True Lineages | Bonisagus, Guernicus, Mercere, Tremere | Cinzel · square-cut corners & square rules (`▪`) |
| Mystery Cults | Bjornaer, Criamon, Merinita, Verditius | Uncial Antiqua · rounded frame & corner rings (`◎`) |
| Societates | Ex Miscellanea, Flambeau, Jerbiton, Tytalus | Manufacturing Consent blackletter · chamfered lozenges, chevrons (`» … «`) & quartered initials |
| Renounced | Diedne | Uncial Antiqua · worn dashed frame, two corners scraped away, blind-pressed tail sign |

### Per-Note House Override

To style a single note in a different House's livery without changing the whole vault, add its class to `cssclasses`:

```yaml
---
cssclasses:
  - armarius
  - am-theme-tremere
---
```

---

## Manuscript Embellishments (A–M)

Unless noted, these apply in **Reading View** on notes with `cssclasses: [armarius]`.

- **A. Opening initial & Drop capitals** — styles the first letter of the paragraph right after a `> [!infobox]` callout (*House livery*, *Lapis*, *Vermilion*, or *Plain*).
- **B. Small-capital first line** — sets the first line of that opening paragraph in small capitals.
- **C. Rubric pilcrows** — prepends `¶` before every `###` heading.
- **D. Family ornaments** — centers `##` headings with flanking family ornaments and turns `---` into triple-ornament dividers.
- **E. Frame & corner ornaments** — draws the double-rule frame and four family-specific corner SVGs round Reading View pages.
- **F. Ruled margin** — adds a faint double rubric rule down the left side of the text column.
- **G. Vellum grain & edge vignette** — adds an edge vignette (when the frame is off) and a subtle vellum grain when bespoke paper textures are hidden.
- **H. Glosses in the margin** — floats `> [!gloss]` callouts into the left margin on wide screens.
- **I. Wax seal on storyguide notes** *(works on every note)* — replaces the icon on `> [!secret]` callouts with a scalloped rubric wax seal and appends `· sealed`.
- **J. Ledger tables** — restyles Markdown tables with double ink top/bottom rules and oldstyle tabular numerals.
- **K. Lozenge bullets** — replaces unordered list bullets with gilt lozenges (`◆`).
- **L. Explicit** — adds a centered closing colophon (`❧ Explicit ☙` or the family variant) at the foot of each record (suppressed on `am-hub` pages).

> [!secret]- Storyguide Note (Live Example)
> Only the storyguide sees the sealed note.

---

## Vault & Widgets Settings

- **Hide properties in reading view**: Hides Obsidian's top Properties panel in Reading View on `armarius` notes (stays visible while editing).
- **Season dial**: Sets `--am-dial` (`illuminated`, `stained_glass`, `enamel`, `wax_seal`, `book_of_hours`, `pen_and_wash`) for the Home dateline's season dial SVG.
- **M. Library view**: Sets `--am-library-default` (`shelf` or `table`) for covenant bookshelf widgets (`_armarius/views/bookshelf.js`) when a covenant note doesn't set `library_view` itself.
