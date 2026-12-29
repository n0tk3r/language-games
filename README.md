# language-games

Small browser games for practicing languages. Each game is a folder of static files, and `index.html` at the root links to them all.

| Game | Folder | What it practices |
| --- | --- | --- |
| Case Detective | [`case-detective/`](case-detective/) | Latin noun cases and their jobs, and the verbs' endings, with Inspector Cāsus as the guide: case files for Wheelock's chapters 1 to 8 (6th grade), 9 to 17 (7th grade), 18 to 27 (8th grade) and 28 to 40 (9th grade), "Say It in English" and "Say It in Latin" files in chapters 1 to 40 that translate a sentence either way with word tiles, a test of 30 points for every chapter, a semester final review of chapters 1 to 6 (the words, and two mock papers of 25 points), comic rogues to catch in chapters 2, 3, 18, 20 and 22, an "Every noun" file in every chapter from 2 to 40 and an "Every verb" file in chapters 1, 4 to 8 and 10 to 40, for 6th to 9th grade |
| Climb to Consul | [`climb-to-consul/`](climb-to-consul/) | Latin vocabulary by chapter: each word climbs the Roman offices (Quaestor, Aedile, Praetor, Consul), with Erase Away before a quiz and a printable word list (Latin IA chapters 1 to 8, Latin IB chapters 9 to 17, Latin II chapters 18 to 27 and Latin III chapters 28 to 40: the whole book, for any grade on those chapters) |
| Row the Endings | [`row-the-endings/`](row-the-endings/) | Latin charts in Wheelock's layout: noun declensions and verb conjugations, one oar stroke per box (same chapters) |

## License and credit

Language Games was created by Ilya Petushkov. You are free to use, copy, change and share the games, in a classroom, at home or in a project of your own, as long as you give credit.

- **Code** is under the [MIT License](LICENSE).
- **Content** made for the games (lessons, questions, drawings, characters and texts) is under [Creative Commons Attribution 4.0](LICENSE-CONTENT) (CC BY 4.0).
- **Material made by other people** (the fonts, the recorded notes, the editions of the music) keeps its own license, and the textbook the games follow is not ours to license. [NOTICE.md](NOTICE.md) lists all of it and says which file is which.

To give credit, show this line where you use the games or a part of them, and say so if you changed anything:

> Language Games by Ilya Petushkov (https://github.com/n0tk3r/language-games), code under the MIT License, content under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/).

For a paper or a list of references, GitHub's "Cite this repository" button gives a citation. To suggest a fix, see [CONTRIBUTING.md](CONTRIBUTING.md); to report a security problem, see [SECURITY.md](SECURITY.md).

## Curriculum

The Latin games follow *Wheelock's Latin* (7th edition), one game for one chapter, so that a class can play the game of the chapter it is on.

**Case Detective follows the chapter a class is on**: 6th grade (Latin IA, chapters 1 to 8), 7th grade (Latin IB, chapters 9 to 17), 8th grade (Latin II, chapters 18 to 27) and 9th grade (Latin III, chapters 28 to 40), and any chapter from 1 to 40 for a class that is on another one. Chapter 2, the first declension and the jobs of the cases, comes first:

- The chart is the book's own: the model noun *porta*, with the adjective *magna*, and the cases in the book's order (nominative, genitive, dative, accusative, ablative, vocative). Four more nouns of the chapter can be put into the same chart.
- Every sentence uses only words from the vocabularies of chapters 1 and 2. The Notebook in the game lists each of them with its full dictionary entry.
- The ablative comes in the way chapter 2 brings it in: as the "by, with, from" case, and after the preposition *sine*. Its named uses belong to later chapters and are not asked here.
- There are seven case files: the job each case does in a sentence, singular and plural endings, the three look-alike forms in *-ae* (told apart from the sentence), a mixed final round, a noun's gender and base (its dictionary entry, and the base every form is built on), and two files that translate with word tiles, "Say It in English" and "Say It in Latin". The first four are the leads of chapter 2's case.
- Chapters 1 and 3 to 40 have case files of their own, so every chapter of the book is in the game, and every chapter from 2 to 40 has an "Every noun" file on the forms of the nouns the class has met so far. On a grade's last chapter, once every file of the casebook is solved, the casebook offers to move up a grade, and every star stays. `case-detective/sources.html` tells parents which book and plan the game follows.
- The casebook opens on the class's chapter. Every other chapter is one line with its stars, and a tap opens it. A chapter's files stand under four headings (Case files, Say It, Drills, Tests) and are numbered in that order; on a phone the button for the next file comes first.
- Each of chapters 1 to 40 has two translation files like a class's quizzes: "Say It in English" puts a Latin sentence into English, and "Say It in Latin" builds a short English phrase or sentence in Latin, both by putting word tiles in order. Some tiles are traps made from the slips the chapter warns about, and the Inspector says why each one is wrong. Chapter 1 also has "Sounds and Letters", on how Latin is pronounced.
- Every chapter has a test of its own, the first file under Tests ("Chapter 5 Test"): 30 points for words, a chart, grammar and sentences both ways, drawn from what that chapter teaches (chapters 35 and 40, which have no chart of forms, ask more words and grammar instead). There are no clues, and nothing is marked until the test is handed in; then the paper shows the points of each part, the right answers, each with its reason, and the case files to go over. A new paper asks other questions first, and a test that is left goes on where it was.
- Chapter 6 ends with a semester final review of chapters 1 to 6, in the formats of a class's quizzes and tests: "Semester Final: The Words" (a noun with its gender, a verb's "I ___" against its "to ___", principal parts, look-alikes) and two practice finals, "Semester Final: Mock Paper A" and "Mock Paper B", each in five parts (sounds, words, charts and endings, the future and the imperfect, sentences both ways) with different questions, that show their score on the paper, out of 25 points.
- Each of chapters 2, 3, 18 and 20 is a case: a comic rogue who leaves a calling card (Lily Limelight in chapter 2, Freddie Fairweather in chapter 3, Ambrose Byfield in chapter 18, Lettice Snaffle in chapter 20), with the chapter's files as the leads. Each file solved with 2 stars or more lights a lamp on the street to the rogue's door and turns up a piece of evidence; when every lamp is lit, the Inspector knocks, and the rogue goes into the Rogues' Gallery in the Notebook. The stars, ribbons and ranks are those of the files, as before.

## Music

Case Detective plays real recordings in the background: 12 calm pieces, one after another (about an hour before the list begins again), by Haydn, Mozart, Beethoven, Schubert, Dvořák and Bach, played by the Musopen String Quartet (public domain), Kimiko Ishizaka (The Open Well-Tempered Clavier, CC0) and Paul Pitman (public domain). Climb to Consul and Row the Endings play the same background music. A second list, for the Inspector's own violin, holds 5 lively pieces where the violin leads (string quartets by Haydn, Mozart and Dvořák, and Beethoven's Violin Sonata No. 8 played by Paul Rosenthal and Edward Auer, CC BY-SA 2.0): after about 30 seconds without a tap or a key, the Inspector takes out his violin and plays, and the calm piece comes back where it stopped at the next input. Each recording is shared on Wikimedia Commons; the copies in the game were taken from the MusicNet collection on Zenodo (Thickstun, Harchaoui and Kakade, https://doi.org/10.5281/zenodo.5120004), trimmed, set to one loudness and saved as MP3 (`case-detective/music/rec/`, about 35 MB, fetched one at a time as they play). The game's credits page (`case-detective/music/credits.html`) lists every recording with its players and license, and plays each one. The music has its own switch, apart from the sound effects (in Case Detective both are in the menu of the top bar's sound button), and starts only after the first tap.

## Publishing

The site is static files (HTML, CSS, JavaScript, fonts and the music's MP3 files) with no build step and no outside requests. Serve it with GitHub Pages from the `main` branch at the root (`/`).

## Layout

- `LICENSE`, `LICENSE-CONTENT`, `NOTICE.md` and `CITATION.cff`: the licenses, the credits and how to cite the games. They go with every copy of the site.
- `index.html`: the landing page. It takes its fonts and the Inspector from `case-detective/`, so do not rename that folder.
- `case-detective/`: the game (`index.html`, `css/`, `js/`, `fonts/`, `music/`).
- `case-detective/js/data.js`: every text and question of the game, and nothing else. The Latin was checked line by line, so change wording there with care.
- `case-detective/js/units/`: the case files of chapters 1 and 3 to 40, chapter 2's fifth file (`ch02b.js`), chapter 7's fifth and sixth files and its mock test of chapters 5 to 7 (`ch07b.js`), chapter 1's "Sounds and Letters" (`ch01s.js`) and the translation files of chapters 1 to 40 (`ch01t.js` to `ch40t.js` for "Say It in English", `ch01l.js` to `ch40l.js` for "Say It in Latin"). `case-detective/js/nouns.js` and `js/noundrill.js`: every noun of the book's chapters and the "Every noun" files. `case-detective/js/courses.js` and `js/players.js`: the grades, the chapters and the school's plan, and the players' screens (`case-detective/SHARED.md` is the guide for other games).
- `case-detective/js/tests-data.js`, `js/tests-draw.js`, `js/tests.js` and `css/tests.css`: the chapters' tests: what each paper draws from, how it is drawn and marked, and its screens. The scripts are loaded when a test is opened.
- `case-detective/js/courses-cases.js`, `js/cases.js` and `js/villains/`: the cases (which files make each case, the casebook's lines), the rules that work a case out from the stars, and the rogues' records, one file a grade. `case-detective/js/rogues.js`, with `js/rogues-g6.js` and `js/rogues-g8.js` for each grade's rogues: their pictures and the lamplit street, drawn in SVG. `case-detective/js/finale.js` and `js/sfx-cases.js`: the arrest at the end of a case and its sounds, loaded only when a case may end.
- `case-detective/js/detective.js`: Inspector Cāsus, a self-contained animated guide that other games can reuse. `case-detective/detective-demo.html` shows his moods and sizes.
- `case-detective/js/scenes.js`: the small pictures that show who does what in a sentence. `case-detective/scenes-demo.html` shows them all.
- `case-detective/js/lines.js`: the lines after an answer, from the verb to its subject and its objects and from a noun to the words that describe it. It works them out from the words as the chapters write them.
- `case-detective/js/acts/`: the small stage on which a sentence acts itself out after the answer. `js/acts/plays.js` lists the sentences whose picture has been looked at; `case-detective/acts-demo.html` shows them, and `acts-demo.html?new&chapter=33` shows those of a chapter that could be added.
- `case-detective/js/music.js` and `case-detective/music/`: the background music, real recordings (`music/rec/`) named with a note on each piece in `music/list.js`. A page that loads only `music.js` (as Climb to Consul and Row the Endings do) gets the list too: `music.js` fetches `list.js` from its own folder. `case-detective/music/credits.html` says who played each recording and under which license.
- `case-detective/fonts/`: Alegreya and Nunito, self-hosted under the SIL Open Font License 1.1 (licence files are in the folder).

## The shared Latin parts

- **Players are picked once, on this front page** (`index.html`, the section "Who's playing?"), and every game opens as that player; a game with nobody chosen sends the child here (`index.html?play=<game folder>#players`) and opens again after the pick. The players live only in this browser (`localStorage` key `latinGames.v1`).
- `latin-common/`: what Climb to Consul and Row the Endings share: the look (`css/common.css`), the top bar, the Inspector's bubble and the settings (`js/shell.js`), the site's words for Case Detective's players screens (`js/players-words.js`) and a stand-in for those players should their file be missing (`js/players-fallback.js`, the same browser key `latinGames.v1` and the same API), the word list (`js/words.js`) and the charts (`js/charts.js`), and `sources.html`, the page for parents on where the words and charts come from.
- `js/words.js` and `js/charts.js` are built by `latin-common/tools/build_words.py` and `build_charts.py` from the curriculum files; change the scripts and build again rather than editing them. Each game has `tools/check.js` (run with node), which checks every question and chart against them.

## Adding a game

Put the game in a new folder with its own `index.html`, using relative paths only, then add a card for it to the root `index.html` and a row to the table above. File names are case-sensitive on GitHub Pages. Anything in it that someone else made (a font, a recording, a score, a picture) is listed in `NOTICE.md` with its author, source and license before it is published.
