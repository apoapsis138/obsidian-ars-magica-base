---
type: covenant
cr_type: organization
cr_id: b7e25bc4-081e-4e4e-ae41-42e1d61176f7
name: Example Covenant
org_type: covenant
covenant_allies:
  - "[[Watchtower Covenant]]"
covenant_rivals: []
covenant_trade_partners: []
example: true
founded: 1185
season: Summer
aura: 5
realm: Magic
tribunal: "[[Example Tribunal]]"
within: "[[The Silver Spring]]"
library_view: shelf
arms:
  field: Azure
  division: Per pale
  second: Gules
  charge: Tree
  charge_tincture: Or
  count: 1
  motto: "Per Aspera ad Astra"
vis_sources:
  - name: "Dew of the Silver Spring"
    art: Aquam
    pawns: 3
    season: Spring
    contested: false
  - name: "Amber of the Hollow Oak"
    art: Herbam
    pawns: 4
    season: Autumn
    contested: true
  - name: "Frost-Glass of the Ridge"
    art: Ignem
    pawns: 2
    season: Winter
    contested: false
boons:
  - "Aura (Magic 5)"
  - "Manor House (stone keep and library tower)"
  - "Hidden Resources (the Silver Spring regio)"
hooks:
  - "Contested Resource (Amber of the Hollow Oak)"
  - "Regio (The Silver Spring)"
tags:
  - ars/covenant
  - example
cssclasses:
  - armarius
  - am-covenant
---

> [!infobox]
> # Example Covenant
> ```dataviewjs
> await dv.view("_armarius/views/heraldry")
> ```
> ###### Covenant
> | | |
> | --- | --- |
> | **Founded** | 1185 |
> | **Season** | Summer |
> | **Aura** | 5 Magic |
> | **Site** | [[The Silver Spring]] |
> | **Tribunal** | [[Example Tribunal]] |

An example covenant standing on a wooded ridge above a quiet valley. Open this note in **Reading View** to see the heraldic shield, illuminated initial, vis wheel, and leather-bound library bookshelf rendered from note properties. You can archive all sample notes anytime from [[Vault Guide]].

> [!gloss]
> Margin glosses float out to the left on screens 1200 px or wider.

## Boons and Hooks

- **Boons**: Aura *(Magic 5)*, Manor House *(stone keep and library tower)*, Hidden Resources *(the Silver Spring regio)*
- **Hooks**: Contested Resource *(Amber of the Hollow Oak)*, Regio *(The Silver Spring)*

## Vis Sources

```dataviewjs
await dv.view("_armarius/views/vis-wheel")
```

## Library

```dataviewjs
await dv.view("_armarius/views/bookshelf")
```

## Notes

> [!secret]- How this sheet & its widgets work
> Every widget on a covenant note reads directly from YAML frontmatter:
>
> - **Heraldry (`_armarius/views/heraldry`)**: reads `arms` (`field`, `division`, `second`, `charge`, `charge_tincture`, `count` 1–3, `motto`).
>   - Tinctures: `Or`, `Argent`, `Gules`, `Azure`, `Vert`, `Sable`, `Purpure`.
>   - Divisions: `Plain`, `Per pale`, `Per fess`, `Quarterly`, `Per bend`.
>   - Charges: any SVG filename in `_armarius/art/charges/` (e.g. `Tree`, `Eagle`, `Tower`, `Lion`, `Key`, `Star`).
> - **Vis Wheel (`_armarius/views/vis-wheel`)**: reads `vis_sources` (list of `{ name, art, pawns, season, contested }`). The current season highlights automatically, and any entry matching the saga's `current_season` also appears on the **Home** dateline's *Harvests* card.
> - **Bookshelf (`_armarius/views/bookshelf`)**: automatically finds every note with `type: book` whose `owner` links to `[[Example Covenant]]`. Set `library_view: shelf` or `table` to override **Style Settings → Armarius → M. Library view** for this covenant.
