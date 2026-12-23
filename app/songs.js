// Songs for the Song tab. Only words that are free to use: a vowel chant written for this app, a counting
// rhyme every child knows, Saadi's most famous lines (1258), a couplet of Hafez (14th century), and two verses
// of Psalm 23 in the old Persian Bible (1895). (A modern song needs its writer's permission; one without it
// can still be "words only", with sections: [], teaching its vocabulary while the lyrics are read at the
// source.)
//   sections: lines of th (Persian), en (meaning), gloss: [English, Persian] pairs in English order, so the
//             meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
window.SONGS = [
  {
    id: "vowels",
    title: "کوتاه، بلند",
    titleEn: "The long and short chant",
    artist: "A vowel chant · written for this app",
    source: '',
    video: '',
    about: "In Persian a short vowel and a long one make different words: bad is bad, baad is wind. Say each pair, clap once for the short word and hold your hands apart for the long one.",
    sections: [
      { name: "Chant", lines: [
        { th: "بد، باد", en: "bad, wind", gloss: [["bad", "بد"], ["wind", "باد"]] },
        { th: "تب، تاب", en: "a fever, a swing", gloss: [["a fever", "تب"], ["a swing", "تاب"]] },
        { th: "پُل، پول", en: "a bridge, money", gloss: [["a bridge", "پُل"], ["money", "پول"]] },
        { th: "گُل، گول", en: "a flower, a trick", gloss: [["a flower", "گُل"], ["a trick", "گول"]] },
        { th: "کوتاه، بلند، کوتاه، بلند!", en: "short, long, short, long!", gloss: [["short", "کوتاه"], ["long", "بلند"]] },
      ] },
    ],
    words: [
      { id: "song-short", en: "short", th: "کوتاه" },
      { id: "song-long", en: "long, tall; loud", th: "بلند" },
    ],
    more: [
      { id: "song-wind", en: "wind", th: "باد" },
      { id: "song-flower", en: "a flower", th: "گُل" },
    ],
  },
  {
    id: "atal",
    title: "اتل متل توتوله",
    titleEn: "Atal Matal",
    artist: "A counting rhyme · traditional",
    source: '',
    video: '',
    about: "Children sit in a row with their legs stretched out, and one of them taps a leg on each beat. The first line is pure nonsense, like eeny meeny. Then comes Hassan's poor cow.",
    sections: [
      { name: "Rhyme", lines: [
        { th: "اتل متل توتوله", en: "atal, matal, tootoole", gloss: [["atal", "اتل"], ["matal", "متل"], ["tootoole", "توتوله"]] },
        { th: "گاوِ حسن چه جوره؟", en: "how is Hassan's cow?", gloss: [["how is", "چه جوره"], ["Hassan's", "حسن"], ["cow", "گاوِ"]] },
        { th: "نه شیر داره، نه پستون", en: "she has no milk and no udder", gloss: [["has", "داره"], ["no milk", "نه شیر"], ["no udder", "نه پستون"]] },
        { th: "شیرشو بردن هندستون", en: "they took her milk to India", gloss: [["they took", "بردن"], ["her milk", "شیرشو"], ["India", "هندستون"]] },
      ] },
    ],
    words: [
      { id: "song-cow", en: "a cow", th: "گاو" },
      { id: "song-milk", en: "milk", th: "شیر" },
    ],
    more: [
      { id: "song-india", en: "India (in the rhyme)", th: "هندستون" },
    ],
  },
  {
    id: "saadi",
    title: "بنی آدم",
    titleEn: "The Children of Adam",
    artist: "Saadi of Shiraz · 1258",
    source: '',
    video: '',
    about: "The most famous lines in Persian, from the Rose Garden of Saadi. All people are parts of one body, he says: when one part hurts, the others cannot rest. A poem is read in the written language, so you will hear a few forms you do not say at the market.",
    sections: [
      { name: "The poem", lines: [
        { th: "بنی آدم اعضایِ یک پیکرند", en: "the children of Adam are limbs of one body", gloss: [["the children", "بنی"], ["of Adam", "آدم"], ["limbs", "اعضایِ"], ["of one", "یک"], ["body", "پیکرند"]] },
        { th: "که در آفرینش ز یک گوهرند", en: "for in creation they are of one jewel", gloss: [["for", "که"], ["in creation", "در آفرینش"], ["of", "ز"], ["one", "یک"], ["jewel", "گوهرند"]] },
        { th: "چو عضوی به درد آورد روزگار", en: "when the times bring one limb to pain", gloss: [["when", "چو"], ["the times", "روزگار"], ["bring", "آورد"], ["one limb", "عضوی"], ["to pain", "به درد"]] },
        { th: "دگر عضوها را نماند قرار", en: "no rest is left to the others", gloss: [["rest", "قرار"], ["is left", "نماند"], ["the others", "دگر عضوها"]] },
      ] },
    ],
    words: [
      { id: "song-adam", en: "a person; Adam", th: "آدم" },
      { id: "song-pain", en: "pain", th: "درد" },
    ],
    more: [
      { id: "song-jewel", en: "a jewel (poetic)", th: "گوهر" },
      { id: "song-creation", en: "creation", th: "آفرینش" },
    ],
  },
  {
    id: "hafez",
    title: "غم مخور",
    titleEn: "Do Not Grieve",
    artist: "Hafez of Shiraz · 14th century",
    source: '',
    video: '',
    about: "At Nowruz and on the longest night of the year, families open the book of Hafez at random and read their fortune. This is the page everyone hopes for. Joseph, lost to his father, will come home; do not grieve.",
    sections: [
      { name: "The couplet", lines: [
        { th: "یوسفِ گمگشته بازآید به کنعان، غم مخور", en: "lost Joseph will come back to Canaan, do not grieve", gloss: [["lost", "گمگشته"], ["Joseph", "یوسفِ"], ["will come back", "بازآید"], ["to Canaan", "به کنعان"], ["do not grieve", "غم مخور"]] },
        { th: "کلبه‌ی احزان شود روزی گلستان، غم مخور", en: "the house of sorrows will one day be a rose garden, do not grieve", gloss: [["the house", "کلبه‌ی"], ["of sorrows", "احزان"], ["will", "شود"], ["one day", "روزی"], ["a rose garden", "گلستان"], ["do not grieve", "غم مخور"]] },
      ] },
    ],
    words: [
      { id: "song-sorrow", en: "sorrow, grief", th: "غم" },
      { id: "song-garden", en: "a rose garden", th: "گلستان" },
    ],
    more: [
      { id: "song-grieve", en: "do not grieve (poetic)", th: "غم مخور" },
    ],
  },
  {
    id: "psalm",
    title: "مزمور ۲۳",
    titleEn: "Psalm 23",
    artist: "The Persian Bible · old version, 1895",
    source: '',
    video: '',
    about: "The Lord is my shepherd, in the old Persian Bible that Christians in Iran have read for generations. It is written Persian: slow, formal and beautiful. Read it slowly, one breath to a line.",
    sections: [
      { name: "Verses 1 and 2", lines: [
        { th: "خداوند شبانِ من است", en: "the Lord is my shepherd", gloss: [["the Lord", "خداوند"], ["is", "است"], ["my", "من"], ["shepherd", "شبانِ"]] },
        { th: "محتاج به هیچ چیز نخواهم بود", en: "I shall not want (I shall need nothing)", gloss: [["I shall not", "نخواهم بود"], ["want", "محتاج"]] },
        { th: "در مرتع‌های سبز مرا می‌خواباند", en: "he makes me lie down in green pastures", gloss: [["makes", "می‌خواباند"], ["me", "مرا"], ["in", "در"], ["green", "سبز"], ["pastures", "مرتع‌های"]] },
        { th: "نزدِ آب‌های راحت مرا رهبری می‌کند", en: "he leads me beside still waters", gloss: [["leads", "رهبری می‌کند"], ["me", "مرا"], ["beside", "نزدِ"], ["still", "راحت"], ["waters", "آب‌های"]] },
      ] },
    ],
    words: [
      { id: "song-the-lord", en: "the Lord", th: "خداوند" },
      { id: "song-shepherd", en: "a shepherd", th: "شبان" },
    ],
    more: [
      { id: "song-green", en: "green", th: "سبز" },
      { id: "song-pasture", en: "pastures", th: "مرتع‌ها" },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
