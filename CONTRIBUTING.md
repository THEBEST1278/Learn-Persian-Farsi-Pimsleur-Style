# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** English-speaking beginners. Keep explanations short and concrete.
- **Everyday spoken Persian:** what people say in Tehran today (*خونه*, *می‌خوام*, *چیکار*), not the written
  language (*خانه*, *می‌خواهم*, *چه کار*). Only the songs, the poems and Psalm 23 are in written Persian.
- **Spelling:** the way people text, with the Persian letters ی and ک (not the Arabic ي and ك) and the half-space
  inside words (*می‌خوام*, *بچه‌ها*). Write the joining e with its mark (*اسمِ من*), or with ی after a vowel
  (*خونه‌ی ما*). Words that would be read two ways keep a mark: *کِی* / *کی*, *نُه* / *نه*, *مَنو* (me) / *منو* (menu).
- **Polite or friendly:** a phrase for a friend (*تو*) says so in the prompt: "(to a friend)". Everything else is *شما*.
- **The two names:** `{man's name|woman's name}`: `اسمِ من {رضاست|مریمه}.` Nothing else changes for a man or a woman.
- **Pronunciation guide:** leave `rom` out. A new word goes in the `WORDS` table of `app/lang.js` with its
  guide, and in `app/lexicon.js` with its meaning.
- **Notes:** a note can have Persian in it, in [square brackets]; the Persian voice says that part. Only whole
  words: write an ending in English letters (-am, -et).
- **Check your work:** `node tools/check_course.js` catches duplicates, mismatched forms, and words with no
  guide or meaning.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
