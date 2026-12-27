# Learn Persian by Ear

*فارسی رو با گوش یاد بگیر*

A free, audio-first course in **Persian** (Farsi, فارسی), as people speak it every day in Tehran, for English
speakers. It works like Pimsleur and Anki combined: **you learn by listening and speaking, with no reading
required at the start**. Persian is written from right to left and leaves its short vowels out, so **every
phrase comes with a pronunciation guide in English letters**: *سلام* is *salaam*, *خونه* *khoone*. Doubled
vowels are long (*aa*, *ee*, *oo*), single ones short (*a*, *e*, *o*), *kh* is the ch of Scottish loch, and *gh*
the same place with the voice on.

**Spoken, not written.** Books and the news use a formal Persian that nobody speaks at home. This course teaches
what people say, spelled the way they text it: *خونه* for *خانه*, *می‌خوام* for *می‌خواهم*.

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw, by way of
Learn Hebrew by Ear, Learn Arabic by Ear and Learn Urdu by Ear: the same method and engine, adapted for
Persian.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From the second week: Letters.** The Persian letters, a group at a time, a few minutes a day.
4. **A few minutes, when you can: Listen › Long or short and Tricky sounds.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## Pronunciation

- **The pronunciation guide** comes from a table of every word in the course, in
  [app/lang.js](app/lang.js): since the spelling leaves out the short vowels, no rule could make it.
  `tools/check_course.js` lists any word that is missing from the table.
- **The joining e (ezafe)** is written with its mark in this course, *اسمِ من* *esme man*, my name, though books
  leave it out. A few words spelled alike keep a mark too: *کِی* *key*, when, and *کی* *kee*, who; *گُل* *gol*, a
  flower, and *گِل* *gel*, mud.
- **Letters › Long and short** shows the long and short vowels, pairs that differ only by them (*بد* *bad*, bad;
  *باد* *baad*, wind), and the sounds a beginner would guess wrong.
- **Letters** ([app/letters.js](app/letters.js)): 38 cards in 7 groups: the letters, the marks and the signs.
  **Read** shows phrases you know by ear in Persian letters.
- **Listen › Tricky sounds:** 14 pairs one sound apart: short or long, *a*, *e* or *o*, *kh*, *gh*, *h* or *k*,
  *ey* or *ee*.

## The method

- **Words** is audio flashcards with spaced repetition. Every phrase has two cards: *What does this
  mean?* (Persian → English) and *How do you say…?* (English → Persian).
- **No masculine or feminine.** Persian has none, not even he and she (*اون* is both). The learner still picks a
  voice, Reza's or Maryam's; only the name changes.
- **Two words for you:** the polite *شما* and the friendly *تو*; the English prompt says which one.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation
  ([app/dialogues.js](app/dialogues.js)).
- **Families** (Words › Families): words that share a piece: *خونه*, a house, in *آشپزخونه*, a kitchen, and
  *داروخانه*, a pharmacy.
- **Songs:** a chant of long and short sounds, the counting rhyme *اتل متل توتوله*, Saadi's *بنی آدم* (1258), two
  lines of Hafez, and the start of Psalm 23 from the old Persian Bible (1895).

### The voices

Microsoft's Persian neural voices, Farid (called Reza here) and Dilara (Maryam), made with
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). Recordings by native speakers
replace them phrase by phrase: record on [record.html](record.html), steps in
[docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Status

- **A1, Units 1 to 31** and **A2, Units 32 to 37**: 538 phrases, 37 conversations, 148 new sentences for
  listening, 5 songs, 38 letter cards, 14 sound pairs, 76 word stories and 12 word families.
- Every phrase should be checked by a native speaker: [docs/REVIEW.md](docs/REVIEW.md) lists the ones
  we are least sure of.

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Persian the engine needs: voices, the pronunciation guide of every word
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          the Persian letters, for the Letters tab
app/tones.js            the long-and-short chart, pairs, tricky sounds and sound pairs
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/write.js             the letters to write by hand (Letters › Write); licences in docs/licenses
app/trace.js             the pad they are written on, and how it checks them (tools/check_write.js)
app/etymology.js        word stories and word families
app/songs.js            the songs
app/app.js              player, scheduling, speech, sessions (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native            native speaker recordings (tools/add_native.py)
tools/fa.py             the word rules the tools share with app/lang.js
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

```js
I('want-tea', 'I want a tea', 'یه چای می‌خوام.'),
```

A new word also needs its guide in `app/lang.js` and its meaning in `app/lexicon.js`. Then:

```sh
pip install edge-tts
node tools/check_course.js          # catch mistakes: duplicates, words without a guide or a meaning
python tools/generate_audio.py      # computer voices for every new phrase
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Help tab links to it. To build it
yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

Plain static files: nothing to build. **Settings › Pages**, branch `main`, folder `/ (root)`. Sync
between devices runs on a small Cloudflare Worker (`worker/`, `syncUrl` in `app/lang.js`); to redeploy:
`cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
