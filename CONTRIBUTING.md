# Contributing

Thank you for helping. These games are made for children who learn Latin from *Wheelock's Latin*, so the most useful help is to tell us where something is wrong.

## Suggesting a fix

Open an issue at <https://github.com/n0tk3r/language-games/issues/new> and say:

- which game, and which chapter or file (for example "Case Detective, chapter 3, the second case file");
- what the game showed and what it should show. For Latin, give the form or meaning you expect and where the book has it (the chapter of the 7th edition helps);
- for something that looks or sounds wrong: the browser and the device, with a screenshot if you can.

Please keep children's names and other personal details out of issues and screenshots. A security problem goes through a private report instead: see [SECURITY.md](SECURITY.md).

## Sending a change

Small fixes (a typo, a wrong ending, a layout that breaks) are welcome as pull requests. For anything bigger, such as a new game, a new chapter or a new look, please open an issue first, so that we agree on it before you spend time.

What a change has to keep:

- The site is plain HTML, CSS and JavaScript, with no build step, no dependencies and no requests to other sites. Use relative paths; file names are case-sensitive.
- The three game pages carry a content security policy that lets only the site's own script files run. Put a script in a file under `js/`, never into the page itself, and attach handlers in the script, not with `onclick` in the markup.
- The Latin follows *Wheelock's Latin*, 7th edition, chapter by chapter. A question uses only words and forms the class has met by that chapter.
- Files that say "Do not edit by hand" at the top (for example `latin-common/js/words.js`, `latin-common/js/charts.js`, `case-detective/js/nouns.js` and `case-detective/js/verbs.js`) are written by scripts. Describe what should change rather than editing them.
- Run the checks before you send a change: `node case-detective/tools/check.js`, `node climb-to-consul/tools/check.js` and `node row-the-endings/tools/check.js` must all pass. The first takes a second; the other two take a few minutes each.
- Do not add text, pictures, music or code made by someone else unless its license allows it, and then list it in [NOTICE.md](NOTICE.md) with its author, source, license and what you changed.
- Do not copy exercises, sentences, readings or explanations from the textbook or its workbook. Only the chapter titles, the chapter word lists and the layout of the charts follow the book, as [NOTICE.md](NOTICE.md) explains, and those are not ours to license.

## Credit and licenses

- By sending a contribution you agree that what you wrote yourself is shared under the same licenses as the rest of the project, the MIT License for code and CC BY 4.0 for content (see [NOTICE.md](NOTICE.md)), and you confirm that you have the right to share it that way. You keep the copyright in what you wrote. Material made by someone else keeps its own license.
- The project stays credited to Ilya Petushkov as its original creator. The credit line in [NOTICE.md](NOTICE.md) and in `README.md`, and the credit on the pages of the site, stay as they are, whoever contributes.
- Contributors are credited by name in the commit history, and for larger pieces of work in [NOTICE.md](NOTICE.md).
