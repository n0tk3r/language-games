/* Case Detective: the cases of the casebook (one rogue each) and what the Inspector says about them.
 *
 * Loaded by Case Detective’s index.html after js/courses.js. That file is shared with the site’s home page and
 * the other games and stays as it is: this one adds the fields below to window.CD_COURSES (cases, villains,
 * art, closer and lines.cases). The marks A, B and C keep three blocks as they would sit in js/courses.js (A after
 * the units list, B as the last entry of lines, C in its header comment).
 *
 * >>> C
 * cases[]    { id, grade, chapter, n, villain, files }  the cases (levels) of the casebook, in book order.
 *            id: the chapter and a letter ("2a"); never renamed or reused, for it names the player's flags
 *            (seen["case:2a"], "caught:2a", "finale:2a"). n: the number of the case in its chapter (1, 2).
 *            villain: the rogue's key in window.CD_VILLAINS, used by one case only. files: 3 to 6 file ids of
 *            the case's own chapter, in the order of play (CD_DATA for chapter 2, the chapter's unit, or its
 *            “Every noun” file c<chapter>-nouns); a file is in one case at most. A file in no case is an
 *            extra file of its chapter. js/cases.js (CaseLogic) works out the rest from the stars.
 * villains   { "<grade>": src }  the file with the rogues of a grade (it sets window.CD_VILLAINS.<key>),
 *            loaded with that grade's casebook.
 * art        { "<grade>": [src] }  the files with the pictures of a grade's rogues (js/rogues-g<grade>.js, and
 *            js/rogues-<case id>.js for a rogue drawn later), loaded with that grade's casebook beside the kit
 *            (js/rogues.js), in any order. A grade with no entry loads js/rogues-g<grade>.js.
 * closer     how a case shows that the player is getting closer: "street" (the lamplit street).
 * lines.cases  what the Inspector says, and the words of the screens, where the casebook has cases (a casebook
 *            with none keeps lines.home). In these words a “clue” is always the Inspector's help, as in
 *            data.js: what a solved file turns up under its lamp is evidence. Placeholders: {alias} the
 *            rogue's alias inside a sentence (“the Ending Swapper”), {Alias} the same at the start of one,
 *            {name} the rogue's real name, {hook} the rogue's hook, {lit} and {lamps} the lamps lit and all
 *            the lamps of the case, {Count} the number of files as a word (“Four”), {rank}, {Drawn} and
 *            {say} the picture and the words on a rogue's calling card, {n} a number (a case, a file, a
 *            lamp), {first} the number of the case's first file (2.13: files are numbered through their
 *            chapter, so a chapter's second case does not begin at File 1), {chapter}, {title} the case's
 *            title, {state} a state line, {what} the words for a picture of evidence, {caught} and {total}
 *            the rogues caught and all the rogues of the grade.
 *            home: his lines on the casebook, lists of bubbles (first: a new player; (2.8) firstOwn: a new
 *            player whose class's own chapter has no case, so that the main button opens that chapter's first file:
 *            {chapter}, {n} and {title} are that file's chapter, number and title; back: a case is open;
 *            fresh: a case not opened yet; due: every lamp lit, the knock not made; done: every rogue of
 *            the open chapters caught, while a lamp of their cases is below its brightest; doneBright: the
 *            same with every lamp at its brightest). opening: the last beat of every case's opening.
 *            confirm: the words of the question before Reset progress. wiped: the words of the question
 *            before a player who has caught a rogue is removed ({name}: the player's name). results: his
 *            line by stars for a file in a case. stamp: on a file in a case (found: 2 or 3 stars; warm: fewer,
 *            in slate, never red), and closed for the arrest. state: the state line of a case header and
 *            of a gallery frame. ui: buttons, flags and headings. a11y: what a screen reader hears for a
 *            case header, the street and a lamp. finale: what is the same in every arrest (constable: the
 *            name tag of both constables; see: the words for the pictures, frame by frame, said before
 *            the rogue's own see.open and see.step, and around see.away, which takes the place of wave;
 *            closed: his last line, with the violin; closedTold: his last line where the arrest is told in
 *            lines and no music plays).
 * <<< C
 */
(function (root) {
  "use strict";

  var FIELDS = {
/* >>> A */
  cases: [
    { id: "2a", grade: 6, chapter: 2, n: 1, villain: "lily", files: ["jobs", "endings", "ae", "final"] },
    { id: "3a", grade: 6, chapter: 3, n: 1, villain: "freddie", files: ["c3-endings", "c3-looks", "c3-calling", "c3-final"] },
    { id: "3b", grade: 6, chapter: 3, n: 2, villain: "lavinia", files: ["c3-agree", "c3-nouns", "c3-order", "c3-test"] },
    /* (2.21) chapter 18's new unit: its first four files in teaching order (the passive, its imperfect, its future, then
       the agent), one for each of the rogue's four pieces of evidence; the chapter's other four files follow the case */
    { id: "18a", grade: 8, chapter: 18, n: 1, villain: "ambrose", files: ["c18-pass", "c18-impf", "c18-fut", "c18-agent"] },
    /* (2.23) chapter 20's new unit: four of its eight files in teaching order (the fourth declension, manus, the
       ablative of separation, then the final), one for each of the rogue's four pieces of evidence; the chapter's
       other files, c20-nouns too, follow the case */
    { id: "20a", grade: 8, chapter: 20, n: 1, villain: "lettice", files: ["c20-fourth", "c20-manus", "c20-from", "c20-final"] },
    { id: "22a", grade: 8, chapter: 22, n: 1, villain: "nettie", files: ["c22-fifth", "c22-nouns", "c22-where", "c22-final"] }
  ],
  villains: { "6": "js/villains/g6.js", "8": "js/villains/g8.js" },
  art: { "6": ["js/rogues-g6.js", "js/rogues-3b.js"], "8": ["js/rogues-g8.js", "js/rogues-22a.js"] },
  closer: "street",
/* <<< A */
  };

  var LINES = {
/* >>> B */
    cases: {
      home: {
        first: [
          "Welcome, detective! I am <b>Inspector Cāsus</b>. My name is Latin for “case”, and cases are my specialty.",
          "A rogue is loose in London, and all the evidence is in Latin. Shall we take the case?"
        ],
        firstOwn: [
          "Welcome, detective! I am <b>Inspector Cāsus</b>. My name is Latin for “case”, and cases are my specialty.",
          "Your class is on chapter {chapter}, so let’s start there. File {n}, “{title}”, is waiting on my desk."
        ],
        back: ["Welcome back, detective. {Alias} is still out there. Lamps lit: {lit} of {lamps}."],
        fresh: ["A new case, detective. {hook}"],
        due: ["Every lamp is lit. {Alias} is cornered. Shall we knock?"],
        done: [
          "Every rogue in your chapters is in the gallery! You have earned the rank of <b>{rank}</b>.",
          "Replay any file to make its lamp burn brighter."
        ],
        doneBright: [
          "Every rogue in your chapters is in the gallery! You have earned the rank of <b>{rank}</b>.",
          "Every lamp is burning at its brightest. Splendid work, detective!"
        ]
      },
      sealed: "Catch {alias} to open this case.",
      opening: "{Count} files stand between us and {alias}. Each file we solve lights a lamp on this street. Shall we open File {first}?",
      results: {
        "0": "The trail is still warm. Read my notes below, then try again.",
        "1": "We found part of the trail. One more look will find the evidence.",
        "2": "Evidence found. Fine detective work!",
        "3": "A perfect file! Every answer right on the first try."
      },
      stamp: { found: "EVIDENCE FOUND", warm: "TRAIL STILL WARM", closed: "CASE CLOSED" },
      brighter: "Three stars! That lamp has never burned so bright.",
      ribbon: "No help needed! I’ll tie a ribbon on this lamppost.",
      stuck: "This lamp is a tricky one. Let’s practice the ones we missed, then try again. The lamp will wait for us.",
      replay: "Back on the beat. Let’s polish this file.",
      oldStars: "Your old case files light the way!",
      oldCornered: "Your past work has cornered {alias}. Let’s knock!",
      teaser: "A card has slid under the door. {Drawn} is drawn on it: “{say}” A new case, whenever you are ready.",
      teaserAhead: "This card is from a chapter your class hasn’t reached yet. That case will wait for you.",
      noNext: "More cases are on their way.",
      bonus: "{Alias} left one more trick behind. A bonus lamp, just for practice.",
      loading: "The constables are on their way.",
      confirm: "Every star, ribbon, rank and caught rogue will be wiped from this device. The case files stay.",
      wiped: "{name}’s stars, ribbons, rank and caught rogues will be wiped from this device. The other players stay.",
      state: {
        fresh: "New case!",
        lamps: "Lamps lit: {lit} of {lamps}",
        due: "Every lamp is lit. Knock on the door.",
        atLarge: "At large",
        caughtIn: "Caught in chapter {chapter}",
        covered: "Chapter {chapter}, case {n}"
      },
      ui: {
        caseN: "Case {n}",
        nextLead: "Next lead",
        gallery: "Rogues’ Gallery",
        galleryCount: "Rogues’ Gallery: {caught} of {total} caught",
        galleryN: "{caught} of {total}",
        galleryCaught: "caught",
        openFile: "Open File {n}",
        theCase: "The case",
        knock: "Knock on the door",
        whistle: "Blow the whistle",
        next: "Next",
        skip: "Skip",
        skipEnding: "Skip the ending",
        seeGallery: "See the gallery",
        nextCase: "Next case",
        toCasebook: "Back to the casebook",
        openingAgain: "Watch the opening again",
        arrestAgain: "Watch the arrest again"
      },
      a11y: {
        header: "Chapter {chapter}, case {n}: {title}. {Alias}. {state}",
        street: "The street to the door of {alias}. Lamps lit: {lit} of {lamps}.",
        lampLit: "Lamp {n} is lit. Evidence: {what}.",
        evidence: "Evidence: {what}"
      },
      finale: {
        constable: "Constable",
        whistle: "Constables, if you please!",
        pheep: "Pheep!",
        closed: "Case closed! A little music, I think. Well done, detective.",
        closedTold: "Case closed! Well done, detective.",
        see: {
          knock: "The street at night, with every lamp lit. A shadow waits at the window above the door.",
          open: "The door swings open, and warm light spills out.",
          named: "A brass nameplate: {name}.",
          clues: "{Count} pieces of evidence, in a row above the street.",
          whistle: "The whistle blows. Two constables come around the corner. The tall one carries a lantern.",
          step: "The police van pulls up, and a horse nods. A constable offers his arm at the step.",
          wave: "{name} waves from the van’s little window.",
          away: "The van rolls away. The constables touch their helmets.",
          closed: "The stamp lands: CASE CLOSED. The portrait of {name} hangs in the Rogues’ Gallery."
        }
      }
    }
/* <<< B */
  };

  var C = root.CD_COURSES = root.CD_COURSES || {};
  C.cases = FIELDS.cases;
  C.villains = FIELDS.villains;
  C.art = FIELDS.art;
  C.closer = FIELDS.closer;
  C.lines = C.lines || {};
  C.lines.cases = LINES.cases;
})(typeof window !== "undefined" ? window : this);
