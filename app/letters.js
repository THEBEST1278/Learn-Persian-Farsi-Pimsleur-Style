// The Persian alphabet, for the Letters tab. It is written right to left, and most letters join the next one,
// so a letter has up to four shapes: on its own, at the start of a word, in the middle, at the end
// (ب بـ ـبـ ـب). Seven (ا د ذ ر ز ژ و) never join the letter after them. It is the Arabic script with four
// letters added for sounds Arabic doesn't have: پ چ ژ گ. Only consonants and long vowels are written; the
// short vowels a, e, o are small marks that books and signs leave out.
//
// Each item is one letter, mark or sign.
//   th      – the letter, shown big on screen; its shapes are separated by a space
//   name    – what the Persian voice says for it (its name)
//   rom     – the name in the guide's letters (from app/lang.js)
//   kind    – 'letter', 'long' (a letter that is also a long vowel), 'throat' (from the back of the mouth),
//             'vowel' (a mark) or 'sign'
//   sound   – the sound, short: shown big on the Sounds card
//   say     – what the English narrator says about the sound
//   example – a word with it {th, en}
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, sound, say, example, more = {}) => ({ id: 'L:' + th.split(' ')[0], th, name, kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: 'letters1', title: 'Letters 1 · ا ب پ ت ث',
        items: [
          S('long', 'ا ـا', 'الف', 'aa', "Alef, a straight line, is the long vowel aa, as in father. It never joins the letter after it. At the start of a word it carries a short vowel: a, e or o", ex('نان', "bread (written)")),
          S('letter', 'ب بـ ـبـ ـب', 'ب', 'b', "Be, a dish with one dot below, is b", ex('بابا', "dad")),
          S('letter', 'پ پـ ـپـ ـپ', 'پ', 'p', "Pe has three dots below. It is p, one of the four letters Persian added", ex('پدر', "father")),
          S('letter', 'ت تـ ـتـ ـت', 'ت', 't', "Te has two dots above. It is the everyday t", ex('تو', "you (to a friend)")),
          S('letter', 'ث ثـ ـثـ ـث', 'ث', 's', "Se has three dots above. It is s, and rare: only in words from Arabic", ex('مثل', "like")),
        ],
      },
      {
        key: 'letters2', title: 'Letters 2 · ج چ ح خ د ذ',
        items: [
          S('letter', 'ج جـ ـجـ ـج', 'جیم', 'j', "Jeem, one dot in its belly, is j", ex('جمعه', "Friday")),
          S('letter', 'چ چـ ـچـ ـچ', 'چ', 'ch', "Che, three dots in its belly, is ch, as in chai. A Persian letter", ex('چای', "tea")),
          S('letter', 'ح حـ ـحـ ـح', 'ح', 'h', "This he, with no dot, is a plain h, found in words from Arabic", ex('حالا', "now")),
          S('throat', 'خ خـ ـخـ ـخ', 'خ', 'kh', "Khe, one dot above, is kh, the rasp of Scottish loch or German Bach", ex('خوب', "good")),
          S('letter', 'د ـد', 'دال', 'd', "Daal is d. It never joins the letter after it", ex('در', "a door")),
          S('letter', 'ذ ـذ', 'ذال', 'z', "Zaal, with a dot, is z. Persian has four letters for z, kept from Arabic spelling", ex('غذا', "food")),
        ],
      },
      {
        key: 'letters3', title: 'Letters 3 · ر ز ژ س ش',
        items: [
          S('letter', 'ر ـر', 'ر', 'r', "Re is a tapped r, as in Spanish pero. It never joins forward", ex('روز', "a day")),
          S('letter', 'ز ـز', 'ز', 'z', "Ze, with a dot, is the everyday z", ex('زبان', "a language; the tongue")),
          S('letter', 'ژ ـژ', 'ژ', 'zh', "Zhe, with three dots, is the s of measure. A Persian letter", ex('ژاله', "dew; a woman's name")),
          S('letter', 'س سـ ـسـ ـس', 'سین', 's', "Seen, three little teeth, is the everyday s", ex('سلام', "hello")),
          S('letter', 'ش شـ ـشـ ـش', 'شین', 'sh', "Sheen, the teeth with three dots, is sh", ex('شب', "night")),
        ],
      },
      {
        key: 'letters4', title: 'Letters 4 · ص ض ط ظ ع غ',
        items: [
          S('letter', 'ص صـ ـصـ ـص', 'صاد', 's', "Saad is one more s, in words from Arabic", ex('صبح', "morning")),
          S('letter', 'ض ضـ ـضـ ـض', 'ضاد', 'z', "Zaad, with a dot, is z in Persian", ex('حاضر', "ready")),
          S('letter', 'ط ـط', 'طا', 't', "Taa is one more t. It has the same shape everywhere", ex('قطار', "a train")),
          S('letter', 'ظ ـظ', 'ظا', 'z', "Zaa is the fourth z", ex('ظهر', "noon")),
          S('throat', 'ع عـ ـعـ ـع', 'عین', '(a catch)', "Eyn is a deep throat sound in Arabic. In Persian it is only a tiny catch, and often nothing at all: it carries the vowel next to it", ex('عید', "a feast")),
          S('throat', 'غ غـ ـغـ ـغ', 'غین', 'gh', "Gheyn is gh: the place of kh with the voice on, close to a French r", ex('باغ', "a garden")),
        ],
      },
      {
        key: 'letters5', title: 'Letters 5 · ف ق ک گ ل م ن',
        items: [
          S('letter', 'ف فـ ـفـ ـف', 'ف', 'f', "Fe, a small loop with one dot, is f", ex('فردا', "tomorrow")),
          S('throat', 'ق قـ ـقـ ـق', 'قاف', 'gh', "Ghaaf, a loop with two dots, is said just like gheyn in Tehran: gh", ex('قهوه', "coffee")),
          S('letter', 'ک کـ ـکـ ـک', 'کاف', 'k', "Kaaf is k", ex('کتاب', "a book")),
          S('letter', 'گ گـ ـگـ ـگ', 'گاف', 'g', "Gaaf, kaaf with a second stroke, is always the hard g of go. A Persian letter", ex('گرم', "hot")),
          S('letter', 'ل لـ ـلـ ـل', 'لام', 'l', "Laam is l. With alef after it, the two make a shape of their own: لا", ex('لباس', "clothes")),
          S('letter', 'م مـ ـمـ ـم', 'میم', 'm', "Meem is m", ex('مادر', "mother")),
          S('letter', 'ن نـ ـنـ ـن', 'نون', 'n', "Noon has one dot above. It is n", ex('نون', "bread")),
        ],
      },
      {
        key: 'letters6', title: 'Letters 6 · و ه ی',
        items: [
          S('long', 'و ـو', 'واو', 'v, oo, o, ow', "Vaav is v at the start of a word, and also a vowel: oo as in food, sometimes o, or ow as in snow. In خوا, khaa, it is silent", ex('خوب', "good")),
          S('long', 'ه هـ ـهـ ـه', 'ه', 'h, e', "This he is the everyday h. At the end of a word it is usually a vowel, e: خونه, khoone, home", ex('خونه', "home")),
          S('long', 'ی یـ ـیـ ـی', 'ی', 'y, ee', "Ye is y before a vowel, and the long vowel ee, as in see. Sometimes it is ey, as in they", ex('سیب', "an apple")),
        ],
      },
      {
        key: 'marks', title: 'Letters 7 · Marks and signs',
        items: [
          S('vowel', 'بَ', 'زبر', 'a', "Zebar, a small stroke above the letter, is a short a, as in cat. Books leave it out", ex('بَد', "bad"), { marks: ['\u064E'] }),
          S('vowel', 'بِ', 'زیر', 'e', "Zeer, the same stroke below, is a short e, as in bed. At the end of a word it is the little e that means of: اسمِ من, my name", ex('دِل', "the heart"), { marks: ['\u0650'] }),
          S('vowel', 'بُ', 'پیش', 'o', "Peesh, a tiny vaav above, is a short o, as in more", ex('گُل', "a flower"), { marks: ['\u064F'] }),
          S('sign', 'آ', 'الف با کلاه', 'aa', "Alef with a hat, a wave on top, is a long aa at the start of a word", ex('آب', "water")),
          S('sign', 'بّ', 'تشدید', '(twice)', "Tashdeed, a tiny w above, doubles the letter: bachche, a child", ex('بچّه', "a child"), { marks: ['\u0651'] }),
          S('sign', 'ـاً', 'تنوین', 'an', "Two small strokes over a final alef are said an: they end words like fe'lan, for now", ex('لطفاً', "please"), { marks: ['ا\u064B'] }),
        ],
      },
    ],
  };

  // The names and the examples in the guide's letters come from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
