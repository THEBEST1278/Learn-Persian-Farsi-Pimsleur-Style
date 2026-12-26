# Checking the Persian: a guide for native speakers

The course was written by a non-native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people in Tehran actually say it this way?** The course teaches everyday spoken Persian. If a
   phrase sounds bookish, change it.
2. **Polite or friendly.** The prompt says when a phrase is for a friend (*تو*); everything else is *شما*.
3. **The pronunciation guide** under each phrase (*سلام* → *salaam*). It comes from the table of words
   in [app/lang.js](../app/lang.js): if a word is wrong, change it there and it is right everywhere.
4. **The spelling**, the joining e (*اسمِ*), and the few marks that tell words apart (*کِی* and *کی*).
5. **The English meaning** and the short notes the narrator reads.
6. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id and the correction. After
changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The letters** in [app/letters.js](../app/letters.js): the names, the key words and how each sound is
  described for an English speaker.
- **The long-and-short page** in [app/tones.js](../app/tones.js): the chart, the pairs, the tricky sounds.
- **New sentences** in [app/drills.js](../app/drills.js): short sentences built from known words.
- **Word stories and families** in [app/etymology.js](../app/etymology.js): please flag any that are wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the things the author is least sure of:

| What | Question |
|---|---|
| the voices and و | The guide writes *o* for و, and (*noon o paneer*), as people say it. The voices are given اُ so that they say *o*, not the careful *va*: does it sound natural? |
| the voices and spoken forms | Farid and Dilara (fa-IR) learned mostly from written Persian. Where do they stumble over خونه‌مون, چندشنبه‌ست, جاتون? |
| the guide | *gh* for both غ and ق, *ee* for ی, *ey* in *kheylee*, *now'e* for نوئه, *sheesh* for شش, *hendestoon*: is that how you would teach them? |
| Unit 24, Faith | Written for Christians and Muslims in Iran, and for guests of both: خدا خیرت بده, ایمان دارم, کتابِ مقدس, عیسی مسیح, عیدِ پاک. Fair to everyone, and the words Iranian Christians use? |
| Unit 25, Good manners | دستتون درد نکنه, سرتون درد نکنه, قربونِ شما, چشم, جاتون خالی: is the English explanation right? |
| قابل نداره | The course tells learners to smile and ask for the price again. Good advice? |
| مبارک باشه | For new clothes, a house, a job: natural? |
| چای می‌خوری؟ | For offering tea to a friend: natural next to چایی می‌خوری؟ |
| می‌بینمتون | For a polite see you later: natural? |
| the prices | Hundreds of thousands of tomans date quickly. Still sensible? |
| the chant | The long and short pairs: بد باد, تب تاب, پُل پول, گُل گول. Are they good ones? |
| اتل متل توتوله | The first four lines, from memory: is this the version you know? |
| بنی آدم | Saadi's lines: the text here has یک پیکرند; many print یکدیگرند. Which would you teach? |
| یوسفِ گمگشته | Hafez's two lines: right to the letter? |
| خداوند شبانِ من است | Psalm 23 in the old Persian Bible, from memory: please check it against a printed copy. |

## Spellings for the voices

Every recording was compared with the guide. About 25 words came out wrong in both voices, mostly a short vowel guessed
wrong (*mano* for منو *menoo*, *sepele* for سه پله *se pole*, *midoon* for میدون *meydoon*). The voices get those words with
the vowel marked, or spelled as said; the screen keeps the normal spelling. The list is `SAY` in
[tools/fa.py](../tools/fa.py). Still not quite right: تند *tond* and روبه‌رو *rooberoo*, good ones for a native recording.
