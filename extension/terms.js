// Edit these lists freely. All lowercase; spaces also match "-", "_" or nothing.
globalThis.SS_TERMS = {
  // Always blocked.
  strong: [
    "marvel", "marvel studios", "mcu", "avengers", "avenger", "avengers doomsday", "doomsday", "secret wars",
    "doctor doom", "dr doom", "dr. doom", "victor von doom", "latveria", "battleworld", "multiverse saga",
    "russo brothers", "kevin feige", "spider man", "brand new day", "x men", "fantastic four", "thunderbolts",
    "new avengers", "iron man", "captain america", "black panther", "doctor strange", "ant man", "shang chi",
    "deadpool", "wolverine", "scarlet witch", "black widow", "winter soldier", "professor x", "magneto",
    "reed richards", "sue storm", "invisible woman", "johnny storm", "human torch", "ben grimm", "franklin richards",
    "peggy carter", "steve rogers", "tony stark", "peter parker", "sam wilson", "bucky barnes", "bruce banner",
    "wakanda", "shuri", "namor", "talokan", "quantumania", "wandavision", "daredevil", "punisher", "galactus",
    "infinity stone", "infinity war", "endgame", "thanos", "wong", "mbaku", "m'baku"
  ],
  // Short or shared names: blocked in Maximum mode; Balanced mode wants supporting evidence.
  names: [
    "thor", "loki", "hulk", "wanda", "gambit", "cyclops", "mystique", "nightcrawler", "yelena",
    "bucky", "sentry", "mjolnir", "asgard", "tva", "nick fury", "ghost", "red guardian", "us agent"
  ],
  // Everyday words: only blocked next to other evidence, in both modes.
  common: ["doom", "storm", "rogue", "beast", "vision", "the thing", "cap", "falcon", "multiverse", "incursion"],
  // Cast and crew (toggle in settings).
  cast: [
    "robert downey", "rdj", "chris evans", "chris hemsworth", "vanessa kirby", "anthony mackie", "sebastian stan",
    "letitia wright", "paul rudd", "wyatt russell", "tenoch huerta", "ebon moss bachrach", "simu liu",
    "florence pugh", "kelsey grammer", "lewis pullman", "danny ramirez", "joseph quinn", "david harbour",
    "winston duke", "hannah john kamen", "tom hiddleston", "patrick stewart", "ian mckellen", "alan cumming",
    "rebecca romijn", "james marsden", "channing tatum", "pedro pascal", "hayley atwell", "tom holland",
    "ryan reynolds", "hugh jackman", "russo bros"
  ],
  // Words that turn a "names" or "common" hit into a block.
  context: ["spoiler", "spoilers", "post credit", "post credits", "end credit", "end credits", "mid credits",
    "cameo", "cameos", "leak", "leaks", "leaked", "trailer", "box office", "ending explained", "movie review"],
  // Blocked in Maximum mode even with no other match.
  maxOnly: ["post credit", "post credits", "post credit scene", "end credit scene", "mid credit scene"],
  // Matched inside hashtags, handles and URL slugs (e.g. #avengersdoomsdayspoilers).
  roots: ["marvel", "avengers", "doomsday", "spiderman", "doctordoom", "drdoom", "secretwars", "xmen",
    "deadpool", "wolverine", "fantasticfour", "ironman", "captainamerica", "thunderbolts", "newrockstars"]
};
