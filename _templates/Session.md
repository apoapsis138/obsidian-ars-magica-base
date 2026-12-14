<%*
const now = tp.user.saga_now();
const done = app.vault.getMarkdownFiles().filter((f) => app.metadataCache.getFileCache(f)?.frontmatter?.type === "session").length;
const n = String(done + 1).padStart(3, "0");
const season = (await tp.system.suggester(["Spring", "Summer", "Autumn", "Winter"], ["Spring", "Summer", "Autumn", "Winter"], false, `In-game season (saga is at ${now.season} ${now.year})`)) || now.season;
const year = (await tp.system.prompt("In-game year", String(now.year))) || now.year;
const covenant = await tp.user.pick_note(tp, "covenant", "Covenant at the centre of play");
const name = `Session ${n} - ${season} ${year}`;
await tp.file.move(`Play/Sessions/${name}`);
-%>
---
type: session
session_number: <% done + 1 %>
session_date: <% tp.date.now("YYYY-MM-DD") %>
season: <% season %>
year: <% year %>
covenant: <% covenant %>
present:
  -
stories:
  -
tags:
  - ars/session
cssclasses:
  - armarius
  - am-session
---

> [!infobox]
> # Session <% done + 1 %>
> ###### <% season %> <% year %>
> | | |
> | --- | --- |
> | **Played** | <% tp.date.now("D MMMM YYYY") %> |
> | **Covenant** | <% covenant.replace(/"/g, '') %> |
> | **Troupe** |  |

## Recap

*A paragraph the players can read: what their characters saw and did.*

## Scenes

1.

## People and Places Met

-

## Threads

- [ ]

## Rewards

| Who | Experience | Vis | Other |
| --- | --- | --- | --- |
|  |  |  |  |

## Follow-ups & Bookkeeping

*What changed in play that still needs entering in Armarius before the next sync.*

- [ ] Experience and new scores
- [ ] Vis spent or gathered
- [ ] Wounds, Warping, Fatigue
- [ ] Attitudes and favours
- [ ] Season activities

## Notes

> [!secret]- Storyguide's notes
> What the players didn't see. Private notes for the storyguide.
