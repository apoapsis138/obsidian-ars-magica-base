// Kinds: what each kind of neighbour, place and story is, in one table, the
// way Armarius keeps them (neighbours.KINDS, story_kinds.KINDS). Every view
// that draws a neighbour, a region or a story reads its kind here, so a new
// kind is one entry below, not a new view.
//
//   await dv.view("_armarius/views/kinds");
//   const KINDS = window.amKinds;
//
// A neighbour kind: `name`, `blurb`, the region `group` it is listed under,
// whether it holds an `attitude` toward the covenants, and its `facts`:
// [property, label, how] where how is "link", "list" or plain text.
if (!window.amKinds || window.amKinds.version !== 1) {
  const COMMON = [
    ["ruler", "Ruler"],
    ["answers_to", "Answers to", "link"],
    ["within", "Lies in", "link"],
    ["realm", "Realm"],
  ];

  window.amKinds = {
    version: 1,

    // The Region's lists, in the order shown (neighbours.GROUPS).
    GROUPS: [
      { key: "lords", title: "Lords and Towns" },
      { key: "church", title: "The Church" },
      { key: "universities", title: "Universities" },
      { key: "factions", title: "Factions" },
      { key: "places", title: "Places" },
      { key: "customs", title: "Customs and Lore" },
    ],

    NEIGHBOURS: {
      lord: {
        name: "Lord", blurb: "a noble and their household", group: "lords", attitude: true,
        facts: [["title", "Title"], ["wealth", "Wealth"], ["manors", "Manors"], ["seat", "Seat"],
                ["coin", "Coin in hand (£)"], ...COMMON],
      },
      town: {
        name: "Town", blurb: "a town, its council and its market", group: "lords", attitude: true,
        facts: [["charter", "Charter"], ["council", "Council (seats)"], ["population", "Population"],
                ["market", "Market"], ["guilds", "Guilds", "list"], ...COMMON],
      },
      church: {
        name: "Church", blurb: "a bishop, an abbey, a parish", group: "church", attitude: true,
        facts: [["church", "Church"], ["order", "Order"], ["saint", "Saint"], ["founded", "Worship since"],
                ["aura", "Dominion aura"], ...COMMON],
      },
      university: {
        name: "University", blurb: "a studium and its masters", group: "universities", attitude: true,
        facts: [["school", "School"], ["faculties", "Faculties", "list"], ["fees", "Fees (£ a year)"],
                ["rector", "Rector"], ...COMMON],
      },
      faction: {
        name: "Faction", blurb: "a gild, a hedge coven, a family", group: "factions", attitude: true,
        facts: [["faction", "Kind"], ["decides", "Decides by"], ["tradition", "Tradition"],
                ["members", "Members"], ["rules", "Its rules"], ["wants", "Wants"], ["offers", "Offers"],
                ...COMMON],
      },
      custom: {
        name: "Custom", blurb: "a land's way of life, its law or its lore", group: "customs", attitude: false,
        facts: [["rules", "Its rules"], ["wants", "Wants"], ["offers", "Offers"],
                ["within", "Lies in", "link"], ["realm", "Realm"]],
      },
      place: {
        name: "Place", blurb: "a forest, a ruin, a regio", group: "places", attitude: false,
        facts: [["status", "Status"], ["known", "Known"], ["realm", "Realm"], ["aura", "Aura"],
                ["within", "Lies in", "link"], ["tribunal", "Lands of", "link"]],
      },
    },

    // The options the templates offer (lords.TITLES, towns.CHARTERS, …).
    OPTIONS: {
      title: ["Landed noble", "Baron", "Count or earl", "Duke"],
      wealth: ["Poor", "Average", "Wealthy"],
      charter: ["Noble lord", "Church", "Commune", "Faerie", "Infernal"],
      church: ["Chapel", "Parish church", "Large urban church", "Monastery or nunnery",
               "Bishop's cathedral", "Archbishop's cathedral"],
      school: ["University", "Cathedral school", "Monastic school", "Urban school",
               "Urban parish school", "Rural parish school"],
      faction: ["Hedge coven", "Faerie court", "Gild", "Family", "Hermetic group", "People or tribe",
                "Spirits and beings", "Faith or sect", "Council or assembly", "Military order",
                "Brigands and mercenaries", "Religious community", "Estate or rank", "Other"],
      decides: ["Its leader", "A council", "A vote of all"],
      status: ["Rumoured", "Known", "Visited", "Claimed"],
      known: ["Locally", "In the region", "In the Tribunal", "In the Order"],
      detail: ["Line", "Sketch", "Full"],
    },

    // A church's aura by its kind (churches.CHURCH_KINDS).
    CHURCH_AURA: { "Chapel": 3, "Parish church": 4, "Large urban church": 5, "Monastery or nunnery": 5,
                   "Bishop's cathedral": 5, "Archbishop's cathedral": 5 },

    // Story kinds (story_kinds.KINDS): what the lead is called, and what can
    // become of each stage, each with the stage property saying what follows.
    // The first outcome is the stage coming of itself.
    STORIES: {
      Tale: {
        blurb: "a story the troupe takes part in", lead: "Who",
        outcomes: [["Happened", "happened", "If it happens"], ["Resolved otherwise", "otherwise", "If resolved otherwise"]],
      },
      Threat: {
        blurb: "a story that grows if left alone", lead: "Antagonist",
        outcomes: [["Happened", "ignored", "If ignored"], ["Stopped", "stopped", "If stopped"], ["Turned", "turned", "If turned"]],
      },
      Opportunity: {
        blurb: "a chance that closes if it is not taken", lead: "Offered by",
        outcomes: [["Missed", "missed", "If missed"], ["Taken", "taken", "If taken"]],
      },
    },
    // How a story's stages come, and where it stands (story_kinds).
    MOVEMENTS: ["Waits for the troupe", "By dates", "Along a track", "By an omen count"],
    STATES: ["Waiting", "Moving", "Dormant", "Told"],
    DONE: "Told",

    neighbour(type) { return this.NEIGHBOURS[type] || null; },
    story(kind) { return this.STORIES[kind] || this.STORIES.Tale; },
  };
}
