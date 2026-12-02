# Licenses and credits

Language Games was created by Ilya Petushkov. You may use, copy, change and share the games, in a classroom, at home or in a project of your own, also commercially, as long as you give credit as described here.

| What | License | Text |
| --- | --- | --- |
| The code written for the games | MIT License | [LICENSE](LICENSE) |
| The content made for the games: lessons, questions, drawings, characters and texts | Creative Commons Attribution 4.0 International (CC BY 4.0) | [LICENSE-CONTENT](LICENSE-CONTENT) |
| Material made by other people: the fonts, the recorded notes, the editions of the music | each keeps its own license | listed below |
| The textbook and the school plan the games follow | not licensed here | see below |

Copyright (c) 2026 Ilya Petushkov, for the code and the content made for the games.

This page is a guide to the licenses. Where it and a license text differ, the license text counts.

## How to give credit

Show this line where you use the games or a part of them (on the page itself, or on a credits or "about" page it links to):

> Language Games by Ilya Petushkov (https://github.com/n0tk3r/language-games), code under the MIT License, content under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/).

- If you changed anything, say so, for example "adapted from Language Games by Ilya Petushkov".
- Keep the copyright line and the license text of [LICENSE](LICENSE) with every copy of the code, or of a large part of it.
- The files do not each carry this credit. If you copy a single file out of the repository, for example the Inspector (`case-detective/js/detective.js`), put the credit line at its top and keep the text of the MIT License ([LICENSE](LICENSE)) with it.
- Do not suggest that Ilya Petushkov endorses your version or is responsible for it.
- Material made by other people keeps its own credits. Keep the files that hold them: `case-detective/music/credits.html`, the three `CREDITS.md` files, the comment at the top of each music file, and the license files of the fonts.

For a paper or a list of references, GitHub's "Cite this repository" button gives a citation ([CITATION.cff](CITATION.cff)). Where you use the games or a part of them, show the credit line above as well.

## What is ours, and which license it has

- **Code, under the MIT License.** The program in the `.js`, `.css`, `.html` and `.py` files: the rules of the games, the players' screens, the music player and the sampler, the sound effects, the style sheets and the tools.
- **Content, under CC BY 4.0.** What a player sees and reads that was made for these games: the drawings and their animation (Inspector Cāsus, the rogues, the lamplit street, the pictures of the sentences, the hill of offices, the ships and harbors), also where a drawing is written as SVG inside a script or a page; the characters and their names; the practice sentences, questions, clues and explanations; the Inspector's lines and the other game texts; the English "think of" hints; the notes about the pieces of music; and the pages and documents (`README.md`, `SHARED.md`, the `NOTES.md` files, the pages for parents, the music credits page).
- **A file that holds both.** Many files do: a script that draws a character, a page with its texts. Each license covers its part. If you are not sure which part you are taking, follow both: keep the copyright line and the text of the MIT License ([LICENSE](LICENSE)) with it, and give the credit line with its link to CC BY 4.0. That satisfies both licenses.

Some files are written by tools that are not in this repository: the ones that say so at the top, and `README.md` and `credits.html` in `case-detective/music/`. The files as they stand here are what is licensed.

## Material made by other people

None of this is covered by the MIT License or by CC BY 4.0 as our work. Each item keeps the license named here.

### Fonts

`case-detective/fonts/*.woff2`: **Alegreya** (version 2.009, Copyright 2011 The Alegreya Project Authors, https://github.com/huertatipografica/Alegreya) and **Nunito** (version 3.602, Copyright 2014 The Nunito Project Authors, https://github.com/googlefonts/nunito), under the **SIL Open Font License 1.1**. The license texts are `case-detective/fonts/LICENSE-alegreya.txt` and `LICENSE-nunito.txt`. The files here are parts of the fonts (the Latin and Latin Extended letters) in WOFF2 format, which makes them modified versions under that license. They stay under the Open Font License, the license files stay beside them, and they may not be sold by themselves.

### Recorded violin, viola and cello notes

`case-detective/music/violin/*.js`, `viola/*.js` and `cello/*.js` hold recordings from **TinySOL: an audio dataset of isolated musical notes** (version 6.0, 2020) by Carmine-Emanuele Cella, Daniele Ghisi, Vincent Lostanlen, Fabien Lévy, Joshua Fineberg and Yan Maresz, recorded at Ircam in Paris (Studio On Line), https://doi.org/10.5281/zenodo.3685367, under **CC BY 4.0** (https://creativecommons.org/licenses/by/4.0/).

Changes: 82 of its notes are used. Each was trimmed, looped, level-matched and re-encoded as MP3 for the games. `CREDITS.md` in each of the three folders lists the recordings and every change. These files stay under CC BY 4.0 with this credit.

### The notes of the music

All the compositions are in the public domain. The game plays them from note lists, the files `case-detective/music/*.js` other than `list.js`, and each note list was made from a typeset edition of the score. A note list is shared on the same terms as its edition, and so are the changes made for the games (which bars play, the tempo, which instrument plays each part, ornaments played as plain notes). The comment at the top of each file names its edition, and `case-detective/music/credits.html` lists them all for players.

**Under CC BY-SA 3.0** (https://creativecommons.org/licenses/by-sa/3.0/), made from editions typeset for the Mutopia Project:

| File | Piece | Edition |
| --- | --- | --- |
| `vivaldi-01.js` | Vivaldi, Autumn from The Four Seasons, the slow movement | typeset by Anonymous, [Mutopia-2010/02/08-350](https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=350) |
| `paganini-101.js` | Paganini, Caprice No. 1 | typeset by Andrew Buck, [Mutopia-2015/05/03-995](https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=995) |
| `paganini-102.js` | Paganini, Caprice No. 2 | typeset by Andrew Buck, [Mutopia-2015/05/03-996](https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=996) |
| `paganini-103.js` | Paganini, Caprice No. 3 | typeset by Andrew Buck, [Mutopia-2015/05/03-1459](https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=1459) |

**Under CC BY-SA 4.0** (https://creativecommons.org/licenses/by-sa/4.0/), made from editions typeset for the Mutopia Project:

| File | Piece | Edition |
| --- | --- | --- |
| `paganini-123.js` | Paganini, Caprice No. 23 | typeset by Samuel Rummel, [Mutopia-2015/03/25-1999](https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=1999) |
| `paganini-124.js` | Paganini, Caprice No. 24 | typeset by Samuel Rummel, [Mutopia-2015/03/25-2000](https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=2000) |

These six files are adaptations of those editions and carry the same license as their edition. If you share them, credit the typesetter and link the license. If you change them, also say what you changed, and share your version under the same license or a later version of it (for CC BY-SA 4.0, also a license that Creative Commons lists as compatible). They are separate files in the site, so this condition applies to them and to versions made from them, not to the rest of the games.

**In the public domain**, made from editions that the Mutopia Project marks as public domain: `vivaldi-08.js` and `vivaldi-10.js` (Vivaldi, L'estro armonico, Op. 3 Nos. 4 and 2, typeset by Felix Janda, [Mutopia-2016/06/27-2048](https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=2048)) and `morley-17.js` (O Mistress Mine in Frederick Bridge's setting of 1890, typeset by Ariel Barton, [Mutopia-2017/04/30-2179](https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=2179)).

**In the public domain (CC0 1.0)**, made from scores that their typesetters released on MuseScore under CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/):

- `vivaldi-04.js` (typeset by Bill Finan), `vivaldi-05.js` (Francesco Forti), `vivaldi-06.js` (Nerea Garcia Rodriguez), `vivaldi-07.js` and `vivaldi-09.js` (pental), `vivaldi-11.js` (Nungnum)
- `sarasate-13.js` (Sinesio Madrona Rodenas), `bach-14.js` (Jyel), `mendelssohn-15.js` (pental), `wagner-16.js` (OpenScore Lieder), `chopin-18.js` (Y.Murakami@TYO), `offenbach-19.js` (Myra Occupy Graham), `mendelssohn-20.js` (hmscomp), `bach-21.js` (Musemeister)
- `paganini-105.js`, `-109.js`, `-110.js`, `-111.js`, `-112.js`, `-113.js`, `-116.js`, `-118.js`, `-120.js` and `-122.js` (Musemeister)

These 24 scores were found and taken from **PDMX: A Large-Scale Public Domain MusicXML Dataset for Symbolic Music Processing** by Phillip Long, Zachary Novack, Julian McAuley and Taylor Berg-Kirkpatrick (2025), https://doi.org/10.5281/zenodo.14648209, which is shared under CC BY 4.0. Each score was turned from MusicXML into a note list. For `wagner-16.js`, PDMX lists the score as CC0 1.0 and notes that the rights line inside the score file is worded differently; that line reads "OpenScore (CC0)".

`case-detective/music/list.js`, `README.md` and `credits.html` in that folder, the comments at the top of the music files and the three `CREDITS.md` files are ours, like the rest of the games: their texts under CC BY 4.0 and the code in them under the MIT License. They describe the editions and recordings named above and give no rights in them.

### Two small routines

`latin-common/js/shell.js` uses two short, well-known routines that their authors gave to the public domain: the random number generator mulberry32 (Tommy Ettinger) and the FNV-1a hash (Glenn Fowler, Landon Curt Noll and Kiem-Phong Vo).

## What these licenses do not cover

**The textbook.** The games follow *Wheelock's Latin*, 7th edition, by Frederic M. Wheelock, revised by Richard A. LaFleur (HarperCollins), chapter by chapter. Taken from the book or made to match it, and not ours to license:

- the chapter titles (in `case-detective/js/courses.js`, `latin-common/js/words.js` and `case-detective/js/units/`);
- which words belong to which chapter, and the English meanings of the words, in `latin-common/js/words.js`, `case-detective/js/nouns.js`, `case-detective/js/verbs.js`, `latin-common/js/charts.js` and the Notebook word lists of `case-detective/js/data.js` and `case-detective/js/units/`. The word lists were taken from the University of Victoria's "Wheelock Latin Exercises" flashcards (https://hcmc.uvic.ca/project/latin/wheelock/) and cross-checked with the lists at https://www.warmenhoven.org/vocab/;
- the layout of the charts of endings and their model words, in `latin-common/js/charts.js`, its copy `case-detective/js/charts-cd.js` and the tables of `latin-common/tools/build_charts.py`.

The forms of Latin words are facts of the language and belong to nobody. Our licenses cover what was added for the games (the questions, the hints, the wrong answers, the notes) and give no rights in *Wheelock's Latin* or in those lists. If you reuse these parts, check for yourself what you may do with them.

**The school plan.** The split of the book into grades and months follows documents that Hillsdale College publishes for its K-12 schools (see `case-detective/sources.html` and `latin-common/sources.html`). Our licenses give no rights in those documents or in Hillsdale's names.

**No connection.** This is an independent family project. It is not affiliated with, sponsored by or endorsed by Hillsdale College, HarperCollins, the authors of *Wheelock's Latin* or the University of Victoria, and their names are used only to say which book and which plan the games follow. Inspector Cāsus and the rogues are original characters made for these games; the Sherlock Holmes stories by Arthur Conan Doyle come up only in the notes about the music.

**Quotations.** Short quotations from other authors (Plautus, Shakespeare, Arthur Conan Doyle, one typesetter's note about the Siciliano) are quoted, not licensed here.

## When something is added

New material from other people goes into this file before it is published: who made it, where it comes from, its license and what was changed. See [CONTRIBUTING.md](CONTRIBUTING.md).
