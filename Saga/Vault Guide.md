---
type: guide
tags:
  - ars/guide
cssclasses:
  - armarius
  - am-hub
---

# Vault Guide

Welcome to the **Ars Magica Base** vault. Everything here is self-contained—theme, fonts, icons, templates, and Dataview widgets—so you can start a new saga right away.

## Sample Notes (Archive or Restore)

This vault ships with a complete set of **25 sample notes** (one for every note template, plus a second Library book and a second Story). Each one includes a collapsed **How this sheet & its widgets work** callout at the bottom explaining every YAML property it uses.

When you are ready to start your own saga, click **Archive Sample Notes** to tuck all `example: true` notes away in `_examples/` (out of every dashboard and query). You can bring them back anytime with **Restore Sample Notes**.

```meta-bind-button
label: Archive Sample Notes
style: primary
actions:
  - type: inlineJS
    code: |
      async function ensureFolder(path) {
        const parts = path.split("/");
        let cur = "";
        for (const p of parts) {
          cur = cur ? `${cur}/${p}` : p;
          if (!app.vault.getAbstractFileByPath(cur)) {
            await app.vault.createFolder(cur);
          }
        }
      }
      const files = app.vault.getMarkdownFiles().filter((f) => {
        if (f.path.startsWith("_examples/")) return false;
        return app.metadataCache.getFileCache(f)?.frontmatter?.example === true;
      });
      let moved = 0;
      for (const f of files) {
        const dest = `_examples/${f.path}`;
        await ensureFolder(dest.split("/").slice(0, -1).join("/"));
        await app.fileManager.renameFile(f, dest);
        moved++;
      }
      new Notice(moved ? `Archived ${moved} sample notes to _examples/.` : "Sample notes are already archived.");
      setTimeout(() => app.commands.executeCommandById("dataview:dataview-force-refresh-views"), 300);
```

```meta-bind-button
label: Restore Sample Notes
style: default
actions:
  - type: inlineJS
    code: |
      async function ensureFolder(path) {
        const parts = path.split("/");
        let cur = "";
        for (const p of parts) {
          cur = cur ? `${cur}/${p}` : p;
          if (!app.vault.getAbstractFileByPath(cur)) {
            await app.vault.createFolder(cur);
          }
        }
      }
      const files = app.vault.getMarkdownFiles().filter((f) => f.path.startsWith("_examples/"));
      let moved = 0;
      for (const f of files) {
        const dest = f.path.slice("_examples/".length);
        await ensureFolder(dest.split("/").slice(0, -1).join("/"));
        await app.fileManager.renameFile(f, dest);
        moved++;
      }
      new Notice(moved ? `Restored ${moved} sample notes.` : "No archived sample notes found in _examples/.");
      setTimeout(() => app.commands.executeCommandById("dataview:dataview-force-refresh-views"), 300);
```

---

## Starting Your Saga

1. **Set or advance the date**: Use the **◀ Previous Season** and **Next Season ▶** buttons right below the Dateline on [[Home]] or [[Storyguide's Desk]] to step seasons (automatically rolling the year at Winter → Spring), or edit `current_season` and `current_year` directly in [[My Saga]] (`Saga/My Saga.md`).
2. **Pick your House theme**: Open **Settings → Style Settings → Armarius** to choose between Scriptorum, any of the 13 Houses of Hermes (in Light or Dark mode), or Dark Grimoire. See [[Theme & Style Guide]] for a live showcase of all embellishments.
3. **Create new records**:
   - Click the **feather icon** (*New Saga Entry*) in the left ribbon to launch a guided picker for any record type, or
   - Create a new note inside any folder (`Characters/Magi`, `Covenants`, `Library/Books`, `Play/Sessions`, etc.) and Templater will apply that folder's template automatically.

## How the Dashboards & Widgets Work

- **[[Home]]**: Shows the current season dial, troupe PCs (`pc: true`), Next Tribunal countdown (`type: tribunal`), current season's vis harvests (`type: covenant` → `vis_sources`), open stories (`Play/Stories`), last session (`Play/Sessions`), and Codex links.
- **[[Storyguide's Desk]]**: Working view of stories in play, threat clocks, open Tribunal cases, rumoured places, and unticked session follow-up tasks.
- **[[Atlas]]**: Every region as a card with a small map. A **region** is a place that lies in no other; open one (try [[The Alder Valley]]) for its map, its neighbours under Armarius's groups, and who answers to whom.
- **[[Houses of Hermes]]**: All 12 canon Houses are pre-populated in `Houses/` with their symbols and a live table of magi in your saga whose `house` links to that House.
- **Widgets (`_armarius/views/`)**: Arts bars (`arts`), abilities (`abilities`), vis wheel (`vis-wheel`), library bookshelf (`bookshelf`), regio stack (`regio`), Tribunal votes (`proxies`), heraldry (`heraldry`), neighbour sheets (`neighbour`), stories (`story`), threat clocks (`threat-clock`), region maps and lists (`region`), the [[Atlas]] (`atlas`), and the Home dateline (`dateline`). Every widget reads purely from note YAML properties.

## The World: Regions, Neighbours and Stories

The vault organises the world the way Armarius does.

- **Where things lie**: every place, neighbour, covenant and creature has a `within` property naming the place it lies in. Places can lie in places. A place with no `within` is a **region**, and gets its own page in the [[Atlas]] with a map of everything inside it.
- **Neighbours** come in kinds: **Lord**, **Town**, **Church**, **University**, **Faction** and **Custom** (plus **Place**). One table, `_armarius/views/kinds.js`, says each kind's facts, so the infobox, the Region lists and the Codex all agree. Every neighbour can hold an **attitude** toward each covenant (a score from -3 to +3 with the reasons it moved), the **favours** owed either way, **links** to other records, an `answers_to` liege, and a `hidden` flag for what the troupe does not yet know.
- **Stories** come in three kinds: a **Tale** the troupe takes part in, a **Threat** that grows if left alone, and an **Opportunity** that closes if it is not taken. Each has **stages**, each stage saying what follows under its kind's outcomes (*if ignored, stopped or turned* for a Threat). A story either waits for the troupe, moves by dates, or moves along a track or an omen count. Threats being told show as clocks on the Desk and the season board.
- **To add a kind**: put an entry in `_armarius/views/kinds.js` (its name, group and facts) and copy a neighbour template. Every view picks it up.

## Secrets & Margin Glosses

- **Storyguide secrets** (styled with a rubric wax seal):
  ```markdown
  > [!secret]- Storyguide's notes
  > What the players must not see.
  ```
- **Margin glosses** (float into the left margin on wide screens in Reading View):
  ```markdown
  > [!gloss]
  > A scholarly aside or page reference.
  ```

## Included Community Plugins

- **Dataview** — powers the Codex tables, Home dateline, and all `_armarius/views/` widgets.
- **Templater** — powers *New Saga Entry* and automatic folder templates.
- **Style Settings** — switches between Scriptorum, the 13 House themes, and manuscript embellishments.
- **Homepage** — opens [[Home]] automatically in Reading View on startup.
- **Meta Bind** & **JS Engine** — power interactive buttons and inputs (the Season stepper on [[Home]] / [[Storyguide's Desk]], the Archive/Restore sample notes buttons above, and the quick pickers on neighbour, place and story notes).
- **Commander** — adds the left-ribbon shortcuts (New Saga Entry, New Session, New Book, Home, Refresh widgets).
- **Iconize** — applies Lucide icons to the saga folders.
- **Omnisearch** — fast full-text search across the vault.

## Theme Snippet

The world widgets (maps, attitudes, story stages) are styled by `.obsidian/snippets/armarius-world.css`, turned on under **Settings → Appearance → CSS snippets**. Keep it on.
