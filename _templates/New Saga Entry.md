<%*
const kinds = ["Magus", "Companion", "Grog", "Covenant", "Laboratory", "Region", "Place", "Lord", "Town", "Church", "University", "Faction", "Custom", "Creature", "Book", "Spell", "Enchanted Device", "Tribunal", "Tribunal Case", "Season", "Session", "Story", "Handout"];
const pick = await tp.system.suggester(kinds, kinds, false, "What are you adding to the saga?");
if (pick) {
  tR += await tp.file.include(`[[_templates/${pick}]]`);
}
-%>
