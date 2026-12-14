// Templater user script, called as await tp.user.place_note(tp, folder, prompt).
//
// Names the new note (asking when it is still "Untitled") and moves it into
// `folder`, so a template works the same from New Saga Entry, from the
// Templater menu, or from a new note made straight in the folder.
async function place_note(tp, folder, prompt = "Name") {
  let name = tp.file.title;
  if (!name || name.startsWith("Untitled")) {
    name = (await tp.system.prompt(prompt)) || name;
  }
  name = name.replace(/[\\/:*?"<>|#^\[\]]/g, "").trim() || "Untitled";
  const here = tp.file.folder(true);
  if (here !== folder || name !== tp.file.title) {
    await tp.file.move(`${folder}/${name}`);
  }
  return name;
}
module.exports = place_note;
