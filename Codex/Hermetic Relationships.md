---
type: hub
tags:
  - ars/hub
cssclasses:
  - armarius
  - am-hub
---

# Hermetic Relationships

## Magus lineages

Use **New Saga Entry → Magus** and select a **Parens** when prompted. To record the lineage later, add the trainer's note as a link in the student's `parens` list. Charted Roots follows those links in both directions.

Open a magus note and run **Charted Roots: Open Family Chart** from the command palette. For a saved diagram, right-click the note in the file explorer and choose **Charted Roots → Generate visual tree**. Try [[Aurelia of Bonisagus]] to see a sample lineage. Parens is the link from student to trainer. Filius / Filia is its inverse.

Through the Charted Roots interface, add the **Parens** relationship from the student's note. For direct YAML edits, add the link only to the student's `parens` list. If a reciprocal `filius_filia` value was previously saved by the plugin, use its relationship editor when changing that pair.

For older magus notes, use **Charted Roots → Add essential person properties** before adding them to a lineage. Both the trainer and the student need their own Charted Roots ID.

If the sample chart opens with only Aurelia, use **Restore Charted Roots settings** in Reading View when that button appears. Close the old chart tab and reopen the chart from Aurelia's note.

```dataviewjs
const plugin = app.plugins.getPlugin("charted-roots");
if (plugin?.settings && typeof plugin.saveSettings === "function") {
  const configured = plugin.settings.customRelationshipTypes.some(
    type => type.id === "parens" && type.includeOnFamilyTree && type.familyGraphMapping === "parent"
  ) && plugin.settings.customRelationshipTypes.some(type => type.id === "filius_filia")
    && plugin.settings.customOrganizationTypes.some(type => type.id === "covenant");
  if (!configured) {
    const button = dv.container.createEl("button", {text: "Restore Charted Roots settings"});
    const status = dv.container.createEl("p", {attr: {role: "status"}});
    button.addEventListener("click", async () => {
      button.disabled = true;
      try {
        (function restoreHermeticSettings(settings) {
  const types = [
    {
      id: "parens", name: "Parens", description: "The magus who trained this magus.",
      color: "#8b5cf6", lineStyle: "solid", category: "professional", builtIn: false,
      inverse: "filius_filia", symmetric: false, includeOnFamilyTree: true, familyGraphMapping: "parent",
    },
    {
      id: "filius_filia", name: "Filius / Filia", description: "A magus trained by this parens.",
      color: "#8b5cf6", lineStyle: "solid", category: "professional", builtIn: false,
      inverse: "parens", symmetric: false,
    },
  ];
  for (const type of types) {
    const index = settings.customRelationshipTypes.findIndex(existing => existing.id === type.id);
    if (index === -1) settings.customRelationshipTypes.push(type);
    else if (type.id === "parens") {
      Object.assign(settings.customRelationshipTypes[index], {
        inverse: type.inverse, includeOnFamilyTree: true, familyGraphMapping: "parent",
      });
    }
  }
  if (!settings.customOrganizationTypes.some(type => type.id === "covenant")) {
    settings.customOrganizationTypes.push({
      id: "covenant", name: "Covenant", description: "A Hermetic covenant.",
      icon: "castle", color: "#92724c", category: "governance", isBuiltIn: false,
    });
  }
  if (settings.folderFilterMode === "disabled") settings.folderFilterMode = "exclude";
  if (settings.folderFilterMode === "exclude" && !settings.excludedFolders.includes("_examples")) {
    settings.excludedFolders.push("_examples");
  }
  if (!settings.templateFolders.includes("_templates")) settings.templateFolders.push("_templates");
})(plugin.settings);
        await plugin.saveSettings();
        status.textContent = "Settings saved. Close the old chart tab and open the chart from Aurelia's note again.";
      } catch (error) {
        status.textContent = "Charted Roots could not save its settings. " + error.message;
        button.disabled = false;
      }
    });
  }
}
```

## Chart appearance

Armarius Chart Themes follows the House / Sub-theme in **Style Settings → Armarius → House & Surfaces**. A chart opened from a magus whose `cssclasses` contains a House class such as `am-theme-tremere` uses that House for the whole chart. The covenant map uses the vault's House theme and keeps the relationship colors.

See [[Theme & Style Guide#Per-Note House Override]] for the note property.

## Covenant diplomacy

Each covenant is a Charted Roots organization. To add an older covenant, add `cr_type: organization`, `org_type: covenant`, a unique `cr_id`, and its display `name`, while keeping `type: covenant`.

Add a covenant note link to one of these list properties on either end of a tie. For example, [[Example Covenant]] lists [[Watchtower Covenant]] under `covenant_allies`.

| Field | Tie on the map |
| --- | --- |
| `covenant_allies` | Alliance |
| `covenant_rivals` | Rivalry |
| `covenant_trade_partners` | Trade |

The table reflects your notes. The button saves a new editable Canvas snapshot, so you can move cards or annotate the map and generate a fresh copy as politics change.

```dataviewjs
await dv.view("_armarius/views/covenant-relations")
```
