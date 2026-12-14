// Templater user script, called as tp.user.saga_now().
//
// The saga's current year and season, read from the saga page the Armarius
// sync writes (the note whose armarius_id is "page:saga").
function saga_now() {
  for (const f of app.vault.getMarkdownFiles()) {
    const fm = app.metadataCache.getFileCache(f)?.frontmatter;
    if ((fm?.type === "saga" || fm?.armarius_id === "page:saga")) {
      return { year: fm.current_year ?? "", season: fm.current_season ?? "" };
    }
  }
  return { year: "", season: "" };
}
module.exports = saga_now;
