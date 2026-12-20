# Third-party notices

| What | Where | Licence |
|---|---|---|
| Atkinson Hyperlegible font, © 2020 Braille Institute of America | `fonts/` | SIL Open Font License 1.1 (`fonts/OFL.txt`) |
| Word frequencies adapted from [FrequencyWords](https://github.com/hermitdave/FrequencyWords) by Hermit Dave, built from OpenSubtitles 2018 | `data/frequences-fr.js`, `data/frequences-en.js` | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). These two files are adaptations and are shared under the same licence. |

Used only by the build scripts in `tools/` (not distributed with the app):
- [wordfreq](https://github.com/rspeer/wordfreq) (code Apache-2.0, data CC BY-SA 4.0), to filter English words out of the French list.
- NLTK names corpus, to filter first names out of the English list.

Emoji are drawn by the device's own emoji font.
