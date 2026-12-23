"""Persian text helpers for the tools: words and their keys (the same rules as app/lang.js)."""
import re
import unicodedata

_L = '\u0621-\u063A\u0641-\u0652\u0654\u0670\u067E\u0686\u0698\u06A9\u06AF\u06CC\u200C'
LETTERS = _L + '\\-'  # Persian letters, vowel marks, the half-space, and the hyphen (app/lang.js: notLetters)
WORD_RE = re.compile(f'[{_L}]+')
UNIT_RE = re.compile('[^\\s—–]+')


def norm(s):
    return unicodedata.normalize('NFC', s).replace('\u0640', '').replace('\u064A', '\u06CC').replace('\u0643', '\u06A9')


def word_ends(text):
    """Where each word ends in the text (character index after its last letter)."""
    return {m.end() for m in WORD_RE.finditer(text)}


def count_words(piece):
    """How many pronunciation-guide units a piece of text has (app/lang.js: romUnit)."""
    return max(1, len([u for u in UNIT_RE.findall(piece) if WORD_RE.search(u)]))


def word_key(text, start, end):
    """The key of a word's own recording and meaning, as app/lang.js: wordKey makes it."""
    return re.sub(f'[^{LETTERS}]', '', norm(text[start:end]))


def tts(text):
    """What the voices are given: the text as it is."""
    return text
