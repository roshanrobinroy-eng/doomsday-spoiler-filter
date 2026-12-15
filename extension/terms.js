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
    "vengadores", "vingadores", "infinity stone", "infinity war", "endgame", "thanos", "wong", "mbaku", "m'baku"
  ],
  // Other scripts. Matched anywhere, because many of these languages do not put spaces between words.
  other: [
    // Chinese (traditional and simplified)
    "漫威", "復仇者", "复仇者", "末日崛起", "末日博士", "蜘蛛人", "蜘蛛俠", "蜘蛛侠", "鋼鐵人", "钢铁侠", "美國隊長", "美国队长",
    "雷神索爾", "雷神索尔", "X戰警", "X战警", "驚奇4超人", "神奇四侠", "神奇4侠", "秘密戰爭", "秘密战争", "小勞勃道尼", "小罗伯特·唐尼",
    // Japanese
    "マーベル", "アベンジャーズ", "ドゥームズデイ", "ドクター・ドゥーム", "スパイダーマン",
    // Korean
    "어벤져스", "둠스데이", "마블 스튜디오", "마블 영화", "닥터 둠", "스파이더맨",
    // Hindi and Marathi
    "मार्वल", "अवेंजर्स", "एवेंजर्स", "डूम्सडे", "डॉक्टर डूम", "स्पाइडर मैन",
    // Tamil, Telugu, Malayalam, Kannada, Bengali
    "மார்வெல்", "அவெஞ்சர்ஸ்", "டூம்ஸ்டே", "మార్వెల్", "అవెంజర్స్", "డూమ్స్‌డే",
    "മാർവൽ", "മാര്‍വല്‍", "അവഞ്ചേഴ്സ്", "അവെഞ്ചേഴ്സ്", "ഡൂംസ്ഡേ", "ಮಾರ್ವೆಲ್", "ಅವೆಂಜರ್ಸ್", "মার্ভেল", "অ্যাভেঞ্জার্স",
    // Russian, Arabic, Thai
    "марвел", "мстител", "доктор дум", "مارفل", "المنتقمون", "المنتقمين", "มาร์เวล", "อเวนเจอร์",
    // Ukrainian, Serbian, Bulgarian, Greek, Hebrew
    "месники", "осветници", "отмъстителите", "μάρβελ", "εκδικητές", "מארוול", "מארוול", "הנוקמים",
    // Persian, Urdu
    "مارول", "مارْوِل", "انتقام‌جویان", "ایونجرز", "اونجرز",
    // Punjabi, Gujarati, Odia, Sinhala
    "ਮਾਰਵਲ", "ਅਵੈਂਜਰਸ", "માર્વેલ", "એવેન્જર્સ", "ମାର୍ଭେଲ", "ආවෙන්ජර්ස්", "ඇවෙන්ජර්ස්",
    // Georgian, Armenian, Amharic
    "მარველ", "შურისმაძიებლები", "Մարվել", "ማርቭል",
    // Hungarian, Turkish, Vietnamese, Lithuanian, Latvian, Icelandic
    "bosszúállók", "yenilmezler", "biệt đội báo thù", "keršytojai", "atriebēji"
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
