// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
// Persian is a distant cousin of English: mother, brother, daughter and new are the same words in both. It has
// borrowed thousands of words from Arabic, and in the last two centuries many from French. It loves to build
// long words out of short ones, so once you know the pieces, many of them come apart.
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Persian or source word, guide, meaning of the piece on its own]
//          (guide: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course.
// The stories are the ones teachers tell; for some, scholars know an older, more complicated history.
// Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  "سلام": { en: "hello; peace", parts: [["s-l-m", "s-l-m", "Arabic root: whole, safe, at peace"]], note: "سلامت, healthy, is from the same root. Hebrew shalom is its cousin." },
  "خداحافظ": { en: "goodbye", parts: [["خدا", null, "God"], ["حافظ", null, "Arabic: a keeper"]], note: "God be your keeper: just what English goodbye was once, God be with you." },
  "خدا": { en: "God", parts: [["خود", "khod", "self"], ["آ", "aa", "come"]], note: "The usual story: the one who came to be by himself." },
  "حافظ": { en: "a keeper; Hafez, the poet", parts: [["h-f-z", "h-f-z", "Arabic root: keeping, guarding"]], note: "The poet took the name because he kept the whole Quran in his memory." },
  "خوشوقتم": { en: "nice to meet you", parts: [["خوش", null, "pleasant"], ["وقت", null, "time"], ["م", "am", "I am"]], note: "I am of pleasant time: fortunate." },
  "خواهش": { en: "a request", parts: [["خواه", "khaah", "to want"], ["ش", "esh", "(makes a noun)"]], note: "می‌خوام, I want, comes from the same خواه, worn short." },
  "بخیر": { en: "in goodness", parts: [["ب", "be", "with, in"], ["خیر", "kheyr", "Arabic: goodness"]], note: "صبح بخیر, a morning in goodness; شب بخیر, a night in goodness." },
  "ممنون": { en: "thank you; grateful", parts: [["m-n-n", "m-n-n", "Arabic root: a favour"]], note: "Under a favour, obliged." },
  "مرسی": { en: "thanks", parts: [["merci", "mersee", "French"]], note: "French was the language of the educated in Tehran a hundred years ago. آسانسور, the lift, and کیلو came the same way." },
  "آسانسور": { en: "a lift, an elevator", parts: [["ascenseur", "aasaansor", "French"]], note: "English has the same root in ascend." },
  "تخفیف": { en: "a discount", parts: [["kh-f-f", "kh-f-f", "Arabic root: light, not heavy"]], note: "A discount makes the price lighter." },
  "خودپرداز": { en: "a cash machine", parts: [["خود", "khod", "self"], ["پرداز", "pardaaz", "paying"]], note: "The self-payer." },
  "دستشویی": { en: "a toilet", parts: [["دست", "dast", "a hand"], ["شویی", "shooyee", "washing"]], note: "A place to wash your hands. English lavatory says the same in Latin." },
  "خوشمزه": { en: "delicious", parts: [["خوش", null, "pleasant"], ["مزه", "maze", "taste"]], note: "Good of taste. بی‌مزه, without taste, is a joke that falls flat." },
  "صبحانه": { en: "breakfast", parts: [["صبح", null, "Arabic: morning"], ["انه", "aane", "of the"]], note: "What belongs to the morning." },
  "سیب‌زمینی": { en: "potatoes", parts: [["سیب", null, "an apple"], ["زمینی", "zameenee", "of the earth"]], note: "French pomme de terre, word for word." },
  "گیاهخوارم": { en: "I am a vegetarian", parts: [["گیاه", "giyaah", "a plant"], ["خوار", "khaar", "an eater"], ["م", "am", "I am"]], note: "A گوشتخوار is a meat eater, like a lion." },
  "داروخانه": { en: "a pharmacy", parts: [["دارو", null, "medicine"], ["خانه", null, "a house"]], note: "The medicine house." },
  "آشپزخونه": { en: "a kitchen", parts: [["آش", "aash", "thick soup"], ["پز", "paz", "a cook"], ["خونه", null, "a house"]], note: "The house of the soup cook. آشپز is a cook, آشپزی cooking." },
  "آشپزی": { en: "cooking", parts: [["آش", "aash", "thick soup"], ["پز", "paz", "cooking"], ["ی", "ee", "the act of"]], note: "Before there was rice for everyone, there was آش." },
  "بیمارستان": { en: "a hospital", parts: [["بیمار", null, "ill"], ["ستان", "estaan", "a place"]], note: "The place of the ill. In the Middle Ages the word was famous from Baghdad to Cairo." },
  "گلستان": { en: "a rose garden", parts: [["گل", "gol", "a flower"], ["ستان", "estaan", "a place"]], note: "Also the name of Saadi's book of stories, 1258." },
  "ایستگاه": { en: "a station, a stop", parts: [["ایست", "eest", "to stand"], ["گاه", "gaah", "a place, a time"]], note: "A standing-place, exactly like Latin statio, station." },
  "دانشجو": { en: "a student", parts: [["دانش", "daanesh", "knowledge"], ["جو", "joo", "a seeker"]], note: "دانشگاه, the place of knowledge, is a university. می‌دونم, I know, is from the same دان." },
  "مادربزرگ": { en: "a grandmother", parts: [["مادر", null, "mother"], ["بزرگ", null, "big"]], note: "Mother, father, brother, daughter: مادر, پدر, برادر, دختر. Persian and English are distant cousins." },
  "مادر": { en: "a mother", parts: [["maater", "maater", "Old Persian: mother"]], note: "The same word as English mother: both languages grew from one." },
  "برادر": { en: "a brother", parts: [["braatar", "braatar", "Old Persian: brother"]], note: "The same word as English brother." },
  "دختر": { en: "a girl, a daughter", parts: [["dukhtar", "dokhtar", "Middle Persian: daughter"]], note: "The same word as English daughter, whose gh was once a kh too." },
  "همسر": { en: "a husband or wife", parts: [["هم", null, "together, same"], ["سر", null, "the head"]], note: "Of one head: an equal." },
  "خواهر": { en: "a sister", parts: [["khvaahar", "khaahar", "Middle Persian: sister"]], note: "The silent و was once said: khvaahar." },
  "خانواده": { en: "a family", parts: [["خان", "khaan", "a house"], ["واده", "vaade", "born of"]], note: "Those of one house." },
  "یکشنبه": { en: "Sunday", parts: [["یک", null, "one"], ["شنبه", null, "Saturday"]], note: "One after Saturday. شنبه is the Hebrew shabbat, sabbath." },
  "دوشنبه": { en: "Monday", parts: [["دو", null, "two"], ["شنبه", null, "Saturday"]], note: "Two after Saturday." },
  "سه‌شنبه": { en: "Tuesday", parts: [["سه", null, "three"], ["شنبه", null, "Saturday"]], note: "Three after Saturday." },
  "چهارشنبه": { en: "Wednesday", parts: [["چهار", null, "four"], ["شنبه", null, "Saturday"]], note: "Four after Saturday." },
  "پنجشنبه": { en: "Thursday", parts: [["پنج", null, "five"], ["شنبه", null, "Saturday"]], note: "Five after Saturday." },
  "جمعه": { en: "Friday", parts: [["j-m-'", "j-m-'", "Arabic root: gathering"]], note: "The day people gather to pray." },
  "امروز": { en: "today", parts: [["ام", "em", "this"], ["روز", null, "a day"]], note: "امشب, tonight, is made the same way: this night." },
  "امشب": { en: "tonight", parts: [["ام", "em", "this"], ["شب", null, "a night"]], note: "امروز is today, امسال this year." },
  "هفته": { en: "a week", parts: [["هفت", null, "seven"]], note: "A set of seven." },
  "صفر": { en: "zero", parts: [["sefr", "sefr", "Arabic: empty"]], note: "Through Italian it gave English both zero and cipher." },
  "خوشحال": { en: "happy", parts: [["خوش", null, "pleasant"], ["حال", null, "Arabic: a state"]], note: "In a good state." },
  "امیدوارم": { en: "I hope", parts: [["امید", "omeed", "hope"], ["وار", "vaar", "having"], ["م", "am", "I am"]], note: "امید is also a man's name." },
  "تشنمه": { en: "I am thirsty", parts: [["تشنه", "teshne", "thirsty"], ["م", "am", "my"], ["ه", "e", "it is"]], note: "گرسنمه, I am hungry, is built the same way." },
  "خوش": { en: "pleasant, happy", parts: [["khvash", "khosh", "Middle Persian: sweet, pleasant"]], note: "It opens many words: خوشمزه, delicious, خوشحال, happy, خوش اومدین, welcome." },
  "نوروز": { en: "Nowruz, the new year", parts: [["نو", "now", "new"], ["روز", null, "a day"]], note: "The new day: the moment spring begins. نو is the same word as English new." },
  "نو": { en: "new", parts: [["nava", "nava", "Old Persian: new"]], note: "Latin novus and English new are its cousins." },
  "چرا": { en: "why", parts: [["چه", null, "what"], ["را", null, "for"]], note: "For what." },
  "کتاب": { en: "a book", parts: [["k-t-b", "k-t-b", "Arabic root: writing"]], note: "مکتب, an old word for a school, is from it." },
  "مسجد": { en: "a mosque", parts: [["s-j-d", "s-j-d", "Arabic root: bowing to the ground"]], note: "A place of bowing down. English mosque is the same word, much travelled." },
  "کلیسا": { en: "a church", parts: [["ekklesia", "ekleesaa", "Greek: an assembly"]], note: "The word came east with the first Christians. French église is the same." },
  "مسیح": { en: "Christ", parts: [["m-s-h", "m-s-h", "Arabic: anointed"]], note: "The same old word as Messiah." },
  "خداوند": { en: "the Lord", parts: [["خدا", null, "God"], ["وند", "vand", "having the nature of"]], note: "The word the Persian Bible uses for the Lord." },
  "بازار": { en: "a market", parts: [["waazaar", "vaazaar", "Middle Persian: a market"]], note: "A Persian word that went all over the world. English took it from here." },
  "مبارک": { en: "blessed; happy", parts: [["b-r-k", "b-r-k", "Arabic root: blessing"]], note: "برکت is a blessing. The name Barack is from the same root." },
  "تعارف": { en: "taarof, Persian politeness", parts: [["'-r-f", "'-r-f", "Arabic root: knowing"]], note: "It first meant getting to know each other." },
  "ایشالا": { en: "God willing", parts: [["این", "en", "Arabic: if"], ["شا", "shaa", "he wills"], ["الله", "allaah", "God"]], note: "Three words worn down to one. In writing: ان‌شاءالله." },
  "ماشالا": { en: "how lovely", parts: [["ما", "maa", "Arabic: what"], ["شا", "shaa", "he willed"], ["الله", "allaah", "God"]], note: "What God has willed." },
  "شیراز": { en: "Shiraz", parts: [["tirazish", "teeraazeesh", "an old name on clay tablets"]], note: "Tablets from Persepolis name the town 2,500 years ago. It is the city of Hafez and Saadi." },
  "ایران": { en: "Iran", parts: [["aryaan", "aaryaan", "Middle Persian: of the Aryans, as the old Iranians called themselves"]], note: "People outside said Persia, from the province of Fars. Iranians have always said Iran." },
  "فارسی": { en: "Persian (the language)", parts: [["پارس", "paars", "Fars, the south"], ["ی", "ee", "of"]], note: "Arabic has no p, so پارسی became فارسی." },
  "قهوه": { en: "coffee", parts: [["qahwa", "ghahve", "Arabic: coffee"]], note: "Turkish passed the word to Europe as kahve." },
  "چای": { en: "tea", parts: [["cha", "chaa", "Chinese: tea"]], note: "It came overland from China. Tea that came by sea was called te, and that is the English word." },
  "شکر": { en: "sugar", parts: [["sharkara", "sharkaraa", "Sanskrit: grit, sugar"]], note: "It travelled through Persia to the whole world: Arabic sukkar, French sucre, English sugar." },
  "پول": { en: "money", parts: [["obolos", "obolos", "Greek: a small coin"]], note: "Greek coins came with Alexander." },
  "شاید": { en: "maybe", parts: [["شایستن", "shaayestan", "to be fitting"]], note: "It may be fitting." },
  "دکتر": { en: "a doctor", parts: [["docteur", "doktor", "French"]], note: "Persian has its own word too, پزشک." },
  "رانندگی": { en: "driving", parts: [["ران", "raan", "to drive"], ["نده", "ande", "one who"], ["گی", "gee", "the act of"]], note: "راننده is a driver." },
  "زمستون": { en: "winter", parts: [["زم", "zam", "cold"], ["ستان", "estaan", "a time, a place"]], note: "تابستون, summer, is the time of تاب, heat." },
  "تابستون": { en: "summer", parts: [["تاب", "taab", "heat, glow"], ["ستان", "estaan", "a time, a place"]], note: "زمستون, winter, is the time of cold." },
  "مغازه": { en: "a shop", parts: [["magasin", "maghaaze", "French, from Arabic makhzan, a storehouse"]], note: "English magazine is the same word: a storehouse of things to read." },
  "ورزش": { en: "sport, exercise", parts: [["ورز", "varz", "to work, to knead"], ["ش", "esh", "(makes a noun)"]], note: "خواهش, a request, and دانش, knowledge, have the same ending." },
  "پیاده": { en: "on foot", parts: [["پی", "pey", "a foot"]], note: "پا, a foot, is its everyday brother; also a pawn in chess." },
  "روبه‌رو": { en: "opposite", parts: [["رو", "roo", "a face"], ["به", null, "to"], ["رو", "roo", "a face"]], note: "Face to face." },
  "همین": { en: "this very one", parts: [["هم", null, "the same"], ["این", null, "this"]], note: "The very same." },
  "هیچ": { en: "no, nothing", parts: [["هیچ", null, "any, none"]], note: "هیچی is nothing, هیچ‌کس no one." },
};

// Families: words that share a piece. They are shown in Words › Families, and when a word is tapped.
window.ROOTS = [
  { root: "خونه", en: "a house", words: [["خونه", null, "home"], ["آشپزخونه", null, "a kitchen: the cook's house"], ["داروخانه", null, "a pharmacy: the medicine house"], ["کتابخانه", null, "a library: the book house"], ["خانواده", null, "a family"]] },
  { root: "ستان", en: "a place, a time", words: [["بیمارستان", null, "a hospital: the place of the ill"], ["گلستان", null, "a rose garden"], ["تابستون", null, "summer: the time of heat"], ["زمستون", null, "winter: the time of cold"]] },
  { root: "خوش", en: "pleasant, good", words: [["خوش", null, "pleasant, happy"], ["خوشحال", null, "happy: in a good state"], ["خوشمزه", null, "delicious: good of taste"], ["خوشوقتم", null, "nice to meet you: I am of good time"]] },
  { root: "هم", en: "the same, together", note: "On its own هم means also.", words: [["هم", null, "also; each other"], ["همسر", null, "a husband or wife: of one head"], ["همین", null, "this very one"], ["همون", null, "that very one"], ["همکار", null, "a colleague: of the same work"]] },
  { root: "شنبه", en: "Saturday, and the days counted from it", words: [["شنبه", null, "Saturday"], ["یکشنبه", null, "Sunday"], ["دوشنبه", null, "Monday"], ["سه‌شنبه", null, "Tuesday"], ["چهارشنبه", null, "Wednesday"], ["پنجشنبه", null, "Thursday"]] },
  { root: "دان", en: "knowing", words: [["می‌دونم", null, "I know"], ["نمی‌دونم", null, "I don't know"], ["دانش", null, "knowledge"], ["دانشجو", null, "a student: a knowledge-seeker"], ["دانشگاه", null, "a university: a place of knowledge"]] },
  { root: "گاه", en: "a place, a time", words: [["ایستگاه", null, "a station: a standing-place"], ["دانشگاه", null, "a university"], ["فروشگاه", null, "a store: a selling-place"], ["نمایشگاه", null, "an exhibition"]] },
  { root: "خود", en: "self", words: [["خودتون", null, "yourself"], ["خودپرداز", null, "a cash machine: a self-payer"], ["خودکار", null, "a ballpoint pen: a self-worker"]] },
  { root: "ب ر ک", en: "blessing (an Arabic root)", note: "Arabic words grow from three consonants, and Persian took whole families of them.", words: [["برکت", null, "a blessing"], ["مبارک", null, "blessed; happy"], ["عید مبارک", null, "happy New Year"]] },
  { root: "ک ت ب", en: "writing (an Arabic root)", words: [["کتاب", null, "a book"], ["کتابخانه", null, "a library"], ["مکتب", null, "a school (old-fashioned)"]] },
  { root: "ی", en: "from a thing, or its quality", words: [["ایرانی", null, "Iranian, from ایران"], ["آبی", null, "blue: of water"], ["قدیمی", null, "old, from قدیم, long ago"], ["خوبی", null, "goodness, from خوب"], ["زندگی", null, "life, from زنده, alive"]] },
  { root: "تر", en: "more", words: [["بزرگ‌تر", null, "bigger"], ["ارزون‌تر", null, "cheaper"], ["بهتر", null, "better"], ["بیشتر", null, "more"], ["کمتر", null, "less"]] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
