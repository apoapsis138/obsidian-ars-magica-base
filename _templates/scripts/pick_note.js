// Templater user script, called as tp.user.pick_note(tp, types, label).
//
// Offers every note whose `type` property is one of `types` (a string or a
// list) and returns the chosen one as a quoted wikilink ready for a property,
// e.g. "[[Durenmar]]", or "" when you pick "none" or press Escape.
async function pick_note(tp, types, label = "Choose a note") {
  const want = Array.isArray(types) ? types : [types];
  const files = app.vault
    .getMarkdownFiles()
    .filter((f) => want.includes(app.metadataCache.getFileCache(f)?.frontmatter?.type))
    .sort((a, b) => a.basename.localeCompare(b.basename));
  const labels = ["(none)", ...files.map((f) => f.basename)];
  const values = ["", ...files.map((f) => `"[[${f.basename}]]"`)];
  const chosen = await tp.system.suggester(labels, values, false, label);
  return chosen ?? "";
}
module.exports = pick_note;
