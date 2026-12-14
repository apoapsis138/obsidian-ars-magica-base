# Ars Magica Base — Obsidian Starter Vault

A self-contained **Ars Magica 5th Edition** starter vault for [Obsidian](https://obsidian.md), built around the standalone **[Armarius Obsidian Theme](https://github.com/apoapsis138/obsidian-armarius-theme)** — originally designed for **[Armarius](https://github.com/apoapsis138/Armarius)**, the *Ars Magica 5th Edition* Saga Manager — featuring 14 House & Scriptorum sub-themes in Light and Dark mode (plus Dark Grimoire), illuminated manuscript embellishments, DataviewJS widgets, open-licensed Ars Magica symbols, and 21 ready-to-use Templater templates.

> Created by **Apoapsis**. Open Ars Magica material ©1993–2024 Trident, Inc. d/b/a Atlas Games®, licensed under **CC-BY-SA 4.0**. See [LICENSE.md](LICENSE.md) and `Saga/Sources and Licences.md` for full attributions.

---

## Screenshots

### Home Page (Scriptorum · Light)
![Home Page — Scriptorum Light](docs/screenshots/01-home-scriptorum-light.png)

### Covenant Sheet (House Bonisagus · Light) — Heraldry, Margin Gloss, Bookshelf & Wax Seal
![Example Covenant — House Bonisagus Light](docs/screenshots/02-covenant-bonisagus-light.png)

### Magus Sheet (House Tremere · Dark) — Hermetic Arts & Categorized Abilities
![Magus Sheet — House Tremere Dark](docs/screenshots/03-magus-tremere-dark.png)

### 14 House Sub-Themes (Light & Dark) + Dark Grimoire
![House Sub-Themes Gallery](docs/screenshots/04-house-themes-gallery.png)

---

## Features

- **Standalone Armarius Theme** (no `Minimal` or CSS snippets needed):
  - **14 sub-themes** — *Scriptorum* plus all **13 Houses of Hermes** (*Bonisagus, Guernicus, Mercere, Tremere, Bjornaer, Criamon, Merinita, Verditius, Ex Miscellanea, Flambeau, Jerbiton, Tytalus, Diedne*) — each following Obsidian's Light/Dark mode automatically, plus *Dark Grimoire*.
  - **Per-House paper textures, sigil watermarks, and family ornament systems** (Cinzel inscriptional headings & square rules for True Lineages, Uncial Antiqua & rings for Mystery Cults, Blackletter & chevrons for Societates, worn/scraped Scriptorum for Diedne).
  - **13 toggleable manuscript embellishments (A–M)**: illuminated opening initials, small-caps first lines, rubric pilcrows, family heading ornaments, corner frames, ruled margins, margin glosses (`> [!gloss]`), wax-sealed storyguide notes (`> [!secret]`), ledger tables, lozenge bullets, and closing *Explicit* colophons.
  - **Per-note House overrides** via YAML `cssclasses: [armarius, am-theme-tremere]`.
- **Interactive Saga Dashboards & Widgets** (`_armarius/views/`):
  - **Home Dateline & Season Dial** with one-click **◀ Previous Season / Next Season ▶** buttons.
  - **Storyguide's Desk** gathering open stories, threat clocks, open Tribunal cases, rumoured places, and unticked session follow-up tasks.
  - **Character Sheets**: Hermetic Arts bars (`arts`) & categorized Ability icons (`abilities`).
  - **Covenants**: Heraldic shield generator (`heraldry`), seasonal Vis Wheel (`vis-wheel`), and leather-bound Library Bookshelf (`bookshelf`) with a `shelf` / `table` switch.
  - **World & Play**: Regio level stack (`regio`), Threat Clocks (`threat-clock`), Tribunal proxy vote bars (`proxies`), and Season Board (`season-board`).
- **21 Templates + Guided Launcher**: Click the feather icon (*New Saga Entry*) in the left ribbon, or create a note in any folder to trigger its template automatically.
- **22 Archivable Sample Notes**: Explore every widget pre-populated, then click **Archive Sample Notes** in `Saga/Vault Guide.md` to tuck them away into `_examples/` (and restore them anytime).

---

## Quick Start

1. **Download** the latest release `.zip` (or **Code → Download ZIP**) and unzip it anywhere on your computer.
2. Open **Obsidian** → **Open folder as vault** → select the unzipped `Ars Magica Base` folder.
3. When prompted, click **Trust author and enable plugins** so the bundled Dataview, Templater, Style Settings, Homepage, Meta Bind, JS Engine, Commander, Iconize, and Omnisearch plugins load.
4. *(Recommended)* Go to **Settings → Community plugins → Check for updates** to ensure every plugin is up to date.
5. Open **Settings → Style Settings → Armarius** to pick your House sub-theme, then read `Saga/Vault Guide.md` to archive the sample notes and start your saga.

---

## Licences & Attribution

See [LICENSE.md](LICENSE.md) for full licence details:

- **Vault templates, Armarius theme, scripts & Armarius-drawn artwork**: **GPL-3.0-only**, © 2026 **Apoapsis**.
- **Open Ars Magica symbols & House summaries**: Based on the material for *Ars Magica*, ©1993–2024, licensed by Trident, Inc. d/b/a Atlas Games®, under **CC-BY-SA 4.0**.
- **Heraldic charges**: Public-domain / CC0 1.0 drawings adapted from Wikimedia Commons.
- **Ruined covenant icon**: **MIT**, after Phosphor Icons.
- **Embedded fonts**: *EB Garamond*, *Uncial Antiqua*, *Cinzel*, and *Manufacturing Consent* under the **SIL Open Font License 1.1**.
