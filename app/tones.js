// Long and short vowels and the tricky sounds of Persian, for the Long and short page (Letters › Long and
// short), Listen › Long or short, and Listen › Tricky sounds.
//
// Persian has three long vowels, aa, ee and oo, and three short ones, a, e and o, and the difference is part
// of the word: بد bad is bad, باد baad is wind. The pages here draw a word syllable by syllable with its long
// vowels raised; a word with exactly one long vowel goes into the ear drill, which asks where it is.
//
//   check(word)        a word's syllables, which are long, and where the long vowel is (if only one)
//   CHART              words of two and three syllables, by where their one long vowel is
//   CONTRASTS          pairs that differ only in one vowel, for the page and the ear drill
//   CHANGES            sounds that are not said the way a beginner would guess, with examples
//   SOUNDS, KINDS      pairs of words one sound apart, for Listen › Tricky sounds
//
// Have a native speaker check every word here (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');

  const LIST = ['1', '2', '3', '4'];
  const ORD = { 1: 'first', 2: 'second', 3: 'third', 4: 'fourth', 5: 'fifth', 6: 'sixth' };
  const LABEL = { 1: 'Long vowel 1st', 2: 'Long vowel 2nd', 3: 'Long vowel 3rd', 4: 'Long vowel 4th' };
  const SHORT = { 1: '1st', 2: '2nd', 3: '3rd', 4: '4th' };
  const TONE_NAMES = { 1: 'long-first', 2: 'long-second', 3: 'long-third', 4: 'long-fourth' };
  const TONE_HOW = { 1: 'the first syllable is the long one', 2: 'the second syllable is the long one', 3: 'the third syllable is the long one', 4: 'the fourth syllable is the long one' };
  const peak = x => `M2 13 L${x - 3} 13 L${x - 3} 3 L${x + 3} 3 L${x + 3} 13 L22 13`;
  const CONTOUR = { 1: peak(6), 2: peak(10), 3: peak(15), 4: peak(19) };

  // A word, syllable by syllable. Null for anything that is not one word.
  function check(word) {
    const w = String(word || '').replace(LANG.notLetters, '');
    if (!w || w !== String(word).trim()) return null;
    const parts = LANG.syllables(w);
    const n = parts.length;
    const longs = parts.map((s, i) => (s.long ? i : -1)).filter(i => i >= 0);
    const k = longs.length === 1 ? longs[0] : -1;
    const syls = parts.map(s => ({ ch: s.ch, text: s.text, tone: s.long ? 'hi' : 'lo', stressed: s.long, drop: false }));
    // (a syllable with no letter of its own, the second half of a doubled one, can't be a button in the drill)
    const tone = k >= 0 && n > 1 && parts.every(p => p.ch) ? String(k + 1) : null;
    const a = { syls, tones: syls.map(s => s.tone), tone, pattern: tone, drop: k + 1, morae: n, stress: k };
    a.sound = LANG.word(w);
    const list = syls.map(s => s.text).join('·');
    a.why = n < 2
      ? `One syllable, ${parts[0].long ? 'with a long vowel' : 'with a short vowel'}: said ${a.sound}.`
      : longs.length === 0
        ? `${n} syllables (${list}), all short: said quickly, ${a.sound}.`
        : longs.length === 1
          ? `${n} syllables (${list}): the ${ORD[k + 1]}, ${syls[k].text}, is long; hold it a little. Said ${a.sound}.`
          : `${n} syllables (${list}): ${longs.map(i => syls[i].text).join(' and ')} are long. Said ${a.sound}.`;
    return a;
  }

  const W = (th, rom, en) => [th, rom || LANG.romanize(th), en];

  const CHART = {
    heads: ['2 syllables', '3 syllables'],
    cols: [
      { key: '1', label: '1st', sub: 'long first' },
      { key: '2', label: '2nd', sub: 'long second' },
      { key: '3', label: '3rd', sub: 'long third' },
    ],
    rows: {
      '2 syllables': { 1: [W('مادر', null, "mother"), W('خونه', null, "home")], 2: [W('سلام', null, "hello"), W('کتاب', null, "a book")], 3: [] },
      '3 syllables': { 1: [W('بیشتره', null, "it is more")], 2: [W('شماره', null, "a number"), W('ستاره', null, "a star")], 3: [W('دختران', null, "girls (written)"), W('پسران', null, "boys (written)")] },
    },
  };

  // Words that differ only in one vowel, short or long. The ear drill plays one and asks which.
  const CONTRASTS = [
    { key: 'bad', title: 'بد، باد', note: "bad, a short a as in cat; baad, a long aa as in father.",
      words: [W('بد', null, "bad"), W('باد', null, "wind")] },
    { key: 'kar', title: 'کر، کار', note: "kar, deaf; kaar, work. Open the mouth wide for aa.",
      words: [W('کر', null, "deaf"), W('کار', null, "work")] },
    { key: 'tab', title: 'تب، تاب', note: "tab, a fever; taab, a swing.",
      words: [W('تب', null, "a fever"), W('تاب', null, "a swing")] },
    { key: 'hal', title: 'حل، حال', note: "hal, solved; haal, how you are.",
      words: [W('حل', null, "solved"), W('حال', null, "a state, how one is")] },
    { key: 'ser', title: 'سِر، سیر', note: "ser, a secret: the e of bed. seer, full: the ee of see.",
      words: [W('سِر', null, "a secret"), W('سیر', null, "full; garlic")] },
    { key: 'pol', title: 'پُل، پول', note: "pol, a bridge: a short o. pool, money: the oo of food.",
      words: [W('پُل', null, "a bridge"), W('پول', null, "money")] },
    { key: 'gol', title: 'گُل، گول', note: "gol, a flower; gool, a trick: to eat gool is to be fooled.",
      words: [W('گُل', null, "a flower"), W('گول', null, "a trick")] },
  ];

  // Sounds a beginner would guess wrong. Shown on the Long and short page, one card each.
  const CHANGES = [
    { key: 'unwritten', title: "The short vowels are not written", note: "Books, signs and phones leave a, e and o out: شب is written sh-b and said shab, دختر is d-kh-t-r and said dokhtar. You learn the sound with the word. The guide and the recordings always show it.",
      words: [W('شب', null, "night"), W('دختر', null, "a girl"), W('شهر', null, "a city"), W('گرم', null, "hot")] },
    { key: 'ezafe', title: "The little e that joins words", note: "Put e at the end of a word and it means of, or joins it to the word that describes it: esme man, name of me; aabe sard, cold water. After a vowel it is ye. Books usually leave it out; this course writes it with a small stroke below.",
      words: [W('اسمِ', null, "name of"), W('آبِ', null, "water of"), W('شهرِ', null, "city of"), W('خونه‌ی', null, "home of")] },
    { key: 'spoken', title: "Speaking is not writing", note: "In books, bread is نان, naan, and home is خانه, khaane. In everyday speech aan and aam usually become oon and oom, so everyone says noon and khoone, and texts them that way too. This course teaches what people say.",
      words: [W('نون', null, "bread (said)"), W('نان', null, "bread (written)"), W('خونه', null, "home (said)"), W('خانه', null, "home (written)")] },
    { key: 'final-he', title: "ه at the end is e", note: "At the end of a word ه is usually not h: it is the vowel e. خونه is khoone, هفته is hafte. In نه, no, it is a: na.",
      words: [W('خونه', null, "home"), W('هفته', null, "a week"), W('قهوه', null, "coffee"), W('همه', null, "all, everyone")] },
    { key: 'vav', title: "One و, many sounds", note: "و is v at the start of a word (vaght, time), oo inside it (khoob, good), sometimes o (do, two), and ow (nowrooz). In خوا it is silent: خواهر is khaahar.",
      words: [W('وقت', null, "time"), W('خوب', null, "good"), W('دو', null, "two"), W('خواهر', null, "a sister")] },
    { key: 'back', title: "خ, and غ with ق", note: "خ is kh, the ch of Scottish loch. غ and ق are one sound in Tehran, gh: the same place as kh with the voice on, close to a French r.",
      words: [W('خیلی', null, "very"), W('باغ', null, "a garden"), W('قهوه', null, "coffee"), W('آقا', null, "sir, a gentleman")] },
    { key: 'same', title: "Many letters, one sound", note: "س ص ث are all s, ز ذ ض ظ are all z, ت ط are both t, and ه ح are both h. The extra ones came with Arabic words. You never need them to speak, only to spell.",
      words: [W('سه', null, "three"), W('صبح', null, "morning"), W('زود', null, "early, soon"), W('ظهر', null, "noon")] },
    { key: 'eyn', title: "ع is a tiny catch", note: "ع is a deep throat sound in Arabic. In Persian it is at most a small catch between two vowels, and often nothing: ساعت is saa-at, جمعه jom-e.",
      words: [W('ساعت', null, "an hour"), W('جمعه', null, "Friday"), W('بعد', null, "after, then"), W('عکس', null, "a photo")] },
    { key: 'glides', title: "ey and ow", note: "ey is the vowel of they: key, when; kheylee, very. ow is close to the o of go: nowrooz, the new year. Each is one smooth sound.",
      words: [W('کِی', null, "when"), W('خیلی', null, "very"), W('نوروز', null, "Nowruz"), W('نو', null, "new")] },
    { key: 'stress', title: "The weight is at the end", note: "Say most words with the weight on the last syllable: sa-LAAM, ke-TAAB, khoo-NE. But with me- or na- in front of a verb, the weight jumps to the front: MEE-ram, I go; NE-mee-ram, I don't.",
      words: [W('سلام', null, "hello"), W('کتاب', null, "a book"), W('می‌رم', null, "I go"), W('نمی‌رم', null, "I don't go")] },
  ];

  // Pairs one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'bad', kind: 'len', title: 'بد or باد', words: [W('بد', null, "bad"), W('باد', null, "wind")] },
    { key: 'pol', kind: 'len', title: 'پُل or پول', words: [W('پُل', null, "a bridge"), W('پول', null, "money")] },
    { key: 'hal', kind: 'len', title: 'حل or حال', words: [W('حل', null, "solved"), W('حال', null, "a state")] },
    { key: 'ser', kind: 'len', title: 'سِر or سیر', words: [W('سِر', null, "a secret"), W('سیر', null, "full; garlic")] },
    { key: 'gol', kind: 'short', title: 'گُل or گِل', words: [W('گُل', null, "a flower"), W('گِل', null, "mud")] },
    { key: 'mard', kind: 'short', title: 'مَرد or مُرد', words: [W('مَرد', null, "a man"), W('مُرد', null, "(he) died")] },
    { key: 'sar', kind: 'short', title: 'سَر or سِر', words: [W('سَر', null, "the head"), W('سِر', null, "a secret")] },
    { key: 'kerm', kind: 'short', title: 'کِرِم or کَرَم', words: [W('کِرِم', null, "a cream"), W('کَرَم', null, "kindness")] },
    { key: 'khaal', kind: 'back', title: 'خال or حال', words: [W('خال', null, "a mole, a spot"), W('حال', null, "a state")] },
    { key: 'khaar', kind: 'back', title: 'خار or کار', words: [W('خار', null, "a thorn"), W('کار', null, "work")] },
    { key: 'ghaaz', kind: 'back', title: 'غاز or گاز', words: [W('غاز', null, "a goose"), W('گاز', null, "gas; a bite")] },
    { key: 'key', kind: 'glide', title: 'کِی or کی', words: [W('کِی', null, "when"), W('کی', null, "who")] },
    { key: 'sheer', kind: 'hiss', title: 'شیر or سیر', words: [W('شیر', null, "milk; a lion"), W('سیر', null, "full; garlic")] },
    { key: 'choob', kind: 'hiss', title: 'چوب or جوب', words: [W('چوب', null, "wood"), W('جوب', null, "a street channel")] },
  ];
  const KINDS = { len: 'short or long', short: 'a, e or o', back: 'kh, h, k, gh', glide: 'ey or ee', hiss: 's or sh, j or ch' };

  // A word with no single long syllable: what to call it instead of a pattern.
  const tagFor = a => {
    const longs = a.syls.filter(x => x.stressed).length;
    if (a.syls.length < 2) return longs ? 'Long' : 'Short';
    return longs ? `${longs} long` : 'All short';
  };
  const api = { tagFor, check, CHART, CONTRASTS, CHANGES, SOUNDS, KINDS, LIST, LABEL, SHORT, CONTOUR, TONE_NAMES, TONE_HOW, TONE_SHORT: SHORT, BY_SYLLABLE: true, SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {} };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
