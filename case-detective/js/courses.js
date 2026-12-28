/* Case Detective: the courses (window.CD_COURSES).
 *
 * Data only, read by game.js: the Latin course of each grade, the chapter of each month, the chapters of
 * Wheelock's Latin, which chapters have case files, the colors of the jobs that units add, the colors of the
 * players' badges, and what the Inspector says while a player is set up.
 *
 * grades[]   { grade, course, first, last, soon, months, start }
 *            first..last: the chapters of the grade's course, its own. A player of any grade may be on any chapter
 *            of the book, 1 to 40 (since 2.4), for a class still on an earlier chapter or one that is further on:
 *            the casebook then follows the course whose chapters hold it (LatinPlayers.courseOf; chapter 20:
 *            Latin II, also for a 6th grader). New players start on the grade's own chapter of the month; a player
 *            who moves up one grade starts on the new grade's first chapter.
 *            soon: shown on the grade step, not selectable yet (no grade since 2.4).
 *            months: the chapter of each month on Hillsdale's year plan, January first (June and July hold
 *            the grade's last chapter). With no months, start is the chapter a new player begins on.
 * chapters   { "N": { title, short } }  title: Wheelock's own chapter title, as in the vocabulary file
 *            (curriculum/wheelock-vocabulary-by-grade.json). short: the game's short name of the chapter
 *            (may hold <i> for Latin).
 * units[]    { chapter, grade, src, more }  the chapters that have case files, in book order. src: the unit's
 *            data file, which sets window.CD_UNITS["<chapter>"] (see js/units/). No src: built in (CD_DATA,
 *            chapter 2). more: the chapter's add-ons, more case files for it, each a file js/units/<name>.js that
 *            sets window.CD_MORE["<chapter><letter>"]; the game adds their files after the unit's own.
 *            A casebook holds the units of the course of the player's chapter (by their chapter), up to it.
 *            The “Every noun” file is not listed here: the game adds one to every chapter of that course, from
 *            its first chapter up to the player's chapter (js/noundrill.js with the nouns of js/nouns.js), as
 *            the last file of a chapter that has case files and as the only file of a chapter that has none yet.
 *            (2.6) The “Every verb” file is added the same way, after “Every noun”, in the chapters the verb drill
 *            has a file for (js/verbdrill.js with the verbs of js/verbs.js, its FILES: chapters 1, 4, 5, 6, 7, 8,
 *            10, 11, 12, 13, 14, 15, 16, 17, 18, 19 and 20; (2.9) 7 and 8 came with their “Every verb” files, and 6, there since 2.7, had not been named
 *            here; (2.13) 10 came with its “Every verb” file, on the fourth conjugation and the -iō verbs; (2.14) 11
 *            came with its “Every verb” file, with chapter 11's three new verbs intellegō, mittō and sentiō; (2.15)
 *            12 came with its “Every verb” file, on the perfect, the pluperfect and the future perfect of every verb
 *            so far, with chapter 12's three new verbs āmittō, cadō and creō; (2.16) 13 came with its “Every verb”
 *            file, with chapter 13's four new verbs alō, dīligō, iungō and stō; (2.17) 14 came with its “Every verb” file,
 *            with chapter 14's five new verbs appellō, currō, mūtō, teneō and vītō; (2.18) 15 came with its “Every verb” file,
 *            with chapter 15's five new verbs committō, ēiciō, exspectō, iaciō and timeō; (2.19) 16 came with its “Every verb”
 *            file, with chapter 16's one new verb regō; (2.20) 17 came with its “Every verb” file, with chapter 17's eight
 *            new verbs admittō, cupiō, dēsīderō, dēleō, incipiō, nāvigō, neglegō and recitō, coepī being taught in the
 *            case files only; (2.21) 18 came with its “Every verb” file, with chapter 18's four new verbs fluō,
 *            legō, misceō and moveō, videor being taught in the case files only; (2.22) 19 came with its “Every
 *            verb” file, with chapter 19's three new verbs dēlectō, līberō and parō and a new kind of question, the
 *            fourth part, the perfect passive being taught in the case files only; (2.23) 20 came with its “Every
 *            verb” file, with chapter 20's five new verbs careō, dēfendō, discēdō, prohibeō and prōnūntiō, ōdī being
 *            taught in the case files only);
 *            chapter 1, with no noun to drill, has it alone.
 * jobColors  { key: { color, ink, tint } }  the colors of the job keys that units add to the six cases and the
 *            verb. color: stripes, borders and chips; ink: text on parchment and on the tint; tint: pale fill
 *            behind a label. White text on color and on ink is 4.5:1 or better, and so is the ink on parchment
 *            and on the tint. A job key with no entry here takes jobFallback: the colors of the case its job
 *            belongs to ("of" in the unit), or, with no case, the sepia of jobFallback.none.
 * playerColors  the round badges of the players: clearly different from each other, no purple, a white
 *            letter on each 4.5:1 or better (tests/grades/colors-check.js checks these colors and jobColors).
 *            A new player gets the first color that no other player has.
 * ranksAbove [{ min, title }]  the ranks above the five of data.js (Rookie at 0 stars to Master Detective at
 *            12), ascending, each mark above the one before it. A rank counts every star the player has won in
 *            Case Detective, in any chapter or course, so a child never goes down a rank. The titles are police
 *            ranks of the 1890s, the Inspector's own among them. They show on home (the rank and "N more stars
 *            to ..."), in the gold box of a promotion (lines.rankUp) and in his line on a casebook with every
 *            file solved ("the rank of ...").
 * lines      what the Inspector says on the start screen and in the steps that set up a player
 *            ({name} is the player's name; 2.4: askChapterFirst, a new player's chapter step in a grade with no
 *            month plan, 9th grade, where no chapter is this month's). home: his lines on a player's home when the casebook holds more
 *            than the four files of chapter 2, as every casebook does with the noun drill ({count}, {files}:
 *            “case files are”, or “case file is” for one file, and for a casebook of “Every noun” files alone,
 *            from a course with no case files yet, “‘Every noun’ files are” or “‘Every noun’ file is”;
 *            {theFirst}: “the first”, or “it” for a casebook of one file; {stars}, {max}, {nextCh}, {nextN},
 *            {nextTitle}, {rank}); verbs (2.6): his line, once for each player who has played before, on the new
 *            “Every verb” file of the class's chapter or the last chapter before it that has one ({chapter});
 *            a casebook of the four files of chapter 2 alone
 *            (the game without the drill) keeps the lines of data.js. home.failed: when no file of the
 *            casebook could be opened ({chapters}). home.soon: his line on a casebook of “Every noun” files
 *            alone, before his last line ({course}: the course, whose case files are still to come).
 *            arrive: his first line on the casebook when the player comes back from the games' home page,
 *            where the players are chosen (added: a new player; met: a new player he has just met on the
 *            home page, where he introduced himself already; chapter: the chapter changed; picked: a player
 *            chosen; up: the player has just moved up a grade on the casebook; {name}, {chapter}, {grade}: “7th”).
 *            moveUp: the offer to move up a grade on the casebook, once the player is on the last chapter of the
 *            grade's course and every file of the casebook is solved: say, his line then ({course}, {name},
 *            {grade}: the next grade, “7th”); button, ask, no, yes: the offer and its question on the page;
 *            last: his line in the last grade (9th), where there is no grade to move up to. claim: the stars of a save of version 2.1, which has no player: ask,
 *            and his answer to yes and to no ({name}, {stars}: “6 stars”, “1 star”). rankUp: the promotion
 *            ({a}: “a” or “an”, {rank}), in place of the line of data.js, which has “a” only.
 */
window.CD_COURSES = {
  version: 1,

  grades: [
    { grade: 6, course: "Latin IA", first: 1, last: 8, soon: false, months: [4, 5, 6, 7, 8, 8, 8, 1, 1, 1, 2, 3] },
    { grade: 7, course: "Latin IB", first: 9, last: 17, soon: false, months: [12, 13, 14, 15, 17, 17, 17, 9, 9, 9, 10, 11] },
    { grade: 8, course: "Latin II", first: 18, last: 27, soon: false, months: [23, 24, 25, 26, 27, 27, 27, 18, 18, 20, 21, 22] },
    { grade: 9, course: "Latin III", first: 28, last: 40, soon: false, months: null, start: 28 }
  ],

  chapters: {
    "1": { title: "Verbs; First and Second Conjugations; Adverbs; Reading and Translating", short: "Verbs: first and second conjugations" },
    "2": { title: "First Declension Nouns and Adjectives; Prepositions, Conjunctions, Interjections", short: "First declension: <i>porta</i>" },
    "3": { title: "Second Declension Masculine Nouns and Adjectives; Apposition; Word Order", short: "Second declension: masculine" },
    "4": { title: "Second Declension Neuters; Adjectives; Present of Sum; Predicate Nominatives; Substantives", short: "Second declension neuters; <i>sum</i>" },
    "5": { title: "First and Second Conjugations: Future and Imperfect; Adjectives in -er", short: "Future and imperfect" },
    "6": { title: "Sum and Possum; Complementary Infinitive", short: "<i>Sum</i> and <i>possum</i>" },
    "7": { title: "Third Declension Nouns", short: "Third declension nouns" },
    "8": { title: "Third Conjugation: Present System", short: "Third conjugation" },
    "9": { title: "Demonstratives Hic, Ille, Iste; Special -īus Adjectives", short: "<i>Hic</i>, <i>ille</i>, <i>iste</i>" },
    "10": { title: "Fourth Conjugation and -iō Verbs of the Third", short: "Fourth conjugation" },
    "11": { title: "Personal Pronouns Ego, Tū, and Is; Demonstratives Is and Īdem", short: "Personal pronouns" },
    "12": { title: "The Perfect Active System; Synopsis", short: "The perfect active" },
    "13": { title: "Reflexive Pronouns and Possessives; Intensive Pronoun", short: "Reflexives; <i>ipse</i>" },
    "14": { title: "I-Stem Nouns of the Third Declension; Ablatives of Means, Accompaniment, and Manner", short: "I-stems; ablatives of means, manner, accompaniment" },
    "15": { title: "Numerals; Genitive of the Whole; Ablative with Numerals and Ablative of Time", short: "Numerals; ablative of time" },
    "16": { title: "Third Declension Adjectives", short: "Third declension adjectives" },
    "17": { title: "The Relative Pronoun", short: "The relative pronoun" },
    "18": { title: "First and Second Conjugations: Present System Passive; Ablative of Agent", short: "Present passive; ablative of agent" },
    "19": { title: "Perfect Passive System; Interrogative Pronouns and Adjectives", short: "Perfect passive; interrogatives" },
    "20": { title: "Fourth Declension; Ablatives of Place from Which and Separation", short: "Fourth declension; ablatives of place from which and separation" },
    "21": { title: "Third and Fourth Conjugations: Present System Passive", short: "Present passive: third and fourth conjugations" },
    "22": { title: "Fifth Declension; Ablative of Place Where and Summary of Ablative Uses", short: "Fifth declension; ablative of place where" },
    "23": { title: "Participles", short: "Participles" },
    "24": { title: "Ablative Absolute; Passive Periphrastic; Dative of Agent", short: "Ablative absolute" },
    "25": { title: "Infinitives; Indirect Statement", short: "Infinitives; indirect statement" },
    "26": { title: "Comparison of Adjectives; Ablative of Comparison", short: "Comparison of adjectives" },
    "27": { title: "Irregular Comparison of Adjectives", short: "Irregular comparison" },
    "28": { title: "Subjunctive Mood; Present Subjunctive; Jussive and Purpose Clauses", short: "Present subjunctive; purpose clauses" },
    "29": { title: "Imperfect Subjunctive; Present and Imperfect Subjunctive of Sum and Possum; Result Clauses", short: "Imperfect subjunctive; result clauses" },
    "30": { title: "Perfect and Pluperfect Subjunctive; Indirect Questions; Sequence of Tenses", short: "Perfect subjunctive; indirect questions" },
    "31": { title: "Cum Clauses; Ferō", short: "<i>Cum</i> clauses; <i>ferō</i>" },
    "32": { title: "Formation and Comparison of Adverbs; Volō, Mālō, Nōlō; Proviso Clauses", short: "Adverbs; <i>volō</i>, <i>mālō</i>, <i>nōlō</i>" },
    "33": { title: "Conditions", short: "Conditions" },
    "34": { title: "Deponent Verbs; Ablative with Special Deponents", short: "Deponent verbs" },
    "35": { title: "Dative with Adjectives, Special Verbs, and Compounds", short: "Dative with special verbs" },
    "36": { title: "Jussive Noun Clauses; Fīō", short: "Jussive noun clauses; <i>fīō</i>" },
    "37": { title: "Conjugation of Eō; Place and Time Constructions", short: "<i>Eō</i>; place and time" },
    "38": { title: "Relative Clauses of Characteristic; Dative of Reference; Supines", short: "Clauses of characteristic" },
    "39": { title: "Gerund and Gerundive", short: "Gerund and gerundive" },
    "40": { title: "-Ne, Num, and Nōnne in Direct Questions; Fear Clauses; Genitive and Ablative of Description", short: "Direct questions; fear clauses" }
  },

  units: [
    { chapter: 1, grade: 6, src: "js/units/ch01.js", more: ["js/units/ch01s.js", "js/units/ch01t.js", "js/units/ch01l.js"] },
    { chapter: 2, grade: 6, more: ["js/units/ch02b.js", "js/units/ch02t.js", "js/units/ch02l.js"] },
    { chapter: 3, grade: 6, src: "js/units/ch03.js", more: ["js/units/ch03b.js", "js/units/ch03t.js", "js/units/ch03l.js"] },
    { chapter: 4, grade: 6, src: "js/units/ch04.js", more: ["js/units/ch04t.js", "js/units/ch04l.js"] },
    { chapter: 5, grade: 6, src: "js/units/ch05.js", more: ["js/units/ch05t.js", "js/units/ch05l.js"] },
    { chapter: 6, grade: 6, src: "js/units/ch06.js", more: ["js/units/ch06t.js", "js/units/ch06l.js", "js/units/ch06f.js"] },
    { chapter: 7, grade: 6, src: "js/units/ch07.js", more: ["js/units/ch07b.js", "js/units/ch07t.js", "js/units/ch07l.js"] },
    { chapter: 8, grade: 6, src: "js/units/ch08.js", more: ["js/units/ch08t.js", "js/units/ch08l.js"] },
    { chapter: 9, grade: 7, src: "js/units/ch09.js", more: ["js/units/ch09t.js", "js/units/ch09l.js"] },
    { chapter: 10, grade: 7, src: "js/units/ch10.js", more: ["js/units/ch10t.js", "js/units/ch10l.js"] },
    { chapter: 11, grade: 7, src: "js/units/ch11.js", more: ["js/units/ch11t.js", "js/units/ch11l.js"] },
    { chapter: 12, grade: 7, src: "js/units/ch12.js", more: ["js/units/ch12t.js", "js/units/ch12l.js"] },
    { chapter: 13, grade: 7, src: "js/units/ch13.js", more: ["js/units/ch13t.js", "js/units/ch13l.js"] },
    { chapter: 14, grade: 7, src: "js/units/ch14.js", more: ["js/units/ch14t.js", "js/units/ch14l.js"] },
    { chapter: 15, grade: 7, src: "js/units/ch15.js", more: ["js/units/ch15t.js", "js/units/ch15l.js"] },
    { chapter: 16, grade: 7, src: "js/units/ch16.js", more: ["js/units/ch16t.js", "js/units/ch16l.js"] },
    { chapter: 17, grade: 7, src: "js/units/ch17.js", more: ["js/units/ch17t.js", "js/units/ch17l.js"] },
    { chapter: 18, grade: 8, src: "js/units/ch18.js", more: ["js/units/ch18t.js", "js/units/ch18l.js"] },
    { chapter: 19, grade: 8, src: "js/units/ch19.js", more: ["js/units/ch19t.js", "js/units/ch19l.js"] },
    { chapter: 20, grade: 8, src: "js/units/ch20.js", more: ["js/units/ch20t.js", "js/units/ch20l.js"] },
    { chapter: 21, grade: 8, src: "js/units/ch21.js", more: ["js/units/ch21t.js", "js/units/ch21l.js"] },
    { chapter: 22, grade: 8, src: "js/units/ch22.js", more: ["js/units/ch22t.js", "js/units/ch22l.js"] },
    { chapter: 23, grade: 8, src: "js/units/ch23.js", more: ["js/units/ch23t.js", "js/units/ch23l.js"] },
    { chapter: 24, grade: 8, src: "js/units/ch24.js", more: ["js/units/ch24t.js", "js/units/ch24l.js"] },
    { chapter: 25, grade: 8, src: "js/units/ch25.js", more: ["js/units/ch25t.js", "js/units/ch25l.js"] },
    { chapter: 26, grade: 8, src: "js/units/ch26.js", more: ["js/units/ch26t.js", "js/units/ch26l.js"] },
    { chapter: 27, grade: 8, src: "js/units/ch27.js", more: ["js/units/ch27t.js", "js/units/ch27l.js"] },
    { chapter: 28, grade: 9, src: "js/units/ch28.js", more: ["js/units/ch28t.js", "js/units/ch28l.js"] },
    { chapter: 29, grade: 9, src: "js/units/ch29.js", more: ["js/units/ch29t.js", "js/units/ch29l.js"] },
    { chapter: 30, grade: 9, src: "js/units/ch30.js", more: ["js/units/ch30t.js", "js/units/ch30l.js"] },
    { chapter: 31, grade: 9, src: "js/units/ch31.js", more: ["js/units/ch31t.js", "js/units/ch31l.js"] },
    { chapter: 32, grade: 9, src: "js/units/ch32.js", more: ["js/units/ch32t.js", "js/units/ch32l.js"] },
    { chapter: 33, grade: 9, src: "js/units/ch33.js", more: ["js/units/ch33t.js", "js/units/ch33l.js"] },
    { chapter: 34, grade: 9, src: "js/units/ch34.js", more: ["js/units/ch34t.js", "js/units/ch34l.js"] },
    { chapter: 35, grade: 9, src: "js/units/ch35.js", more: ["js/units/ch35t.js", "js/units/ch35l.js"] },
    { chapter: 36, grade: 9, src: "js/units/ch36.js", more: ["js/units/ch36t.js", "js/units/ch36l.js"] },
    { chapter: 37, grade: 9, src: "js/units/ch37.js", more: ["js/units/ch37t.js", "js/units/ch37l.js"] },
    { chapter: 38, grade: 9, src: "js/units/ch38.js", more: ["js/units/ch38t.js", "js/units/ch38l.js"] },
    { chapter: 39, grade: 9, src: "js/units/ch39.js", more: ["js/units/ch39t.js", "js/units/ch39l.js"] },
    { chapter: 40, grade: 9, src: "js/units/ch40.js", more: ["js/units/ch40t.js", "js/units/ch40l.js"] }
  ],

  jobColors: {
    app: { color: "#66700a", ink: "#525a08", tint: "#e0dbb6" },      /* olive */
    agent: { color: "#b5420f", ink: "#98370d", tint: "#eed3b7" },    /* rust */
    means: { color: "#2d7419", ink: "#266115", tint: "#d6dcb9" },    /* leaf green */
    manner: { color: "#6e5200", ink: "#6e5200", tint: "#e2d6b4" },   /* bronze */
    accomp: { color: "#485828", ink: "#485828", tint: "#dbd7bc" },   /* moss */
    time: { color: "#1e2f5c", ink: "#1e2f5c", tint: "#d3d0c5" },     /* midnight */
    from: { color: "#885040", ink: "#7d4a3b", tint: "#e6d6c0" },     /* clay */
    sep: { color: "#b04858", ink: "#8d3a46", tint: "#eed4c4" },      /* rose */
    where: { color: "#185a50", ink: "#185a50", tint: "#d5e0d2" },    /* spruce */
    pred: { color: "#1060a0", ink: "#0d5690", tint: "#d4dde3" },     /* steel blue */
    loc: { color: "#6e1414", ink: "#6e1414", tint: "#ebcdbd" }       /* oxblood */
  },
  jobFallback: { ofCase: true, none: { color: "#5c4636", ink: "#5c4636", tint: "#e9dfcc" } },

  playerColors: ["#b4441c", "#8f5d00", "#5f6b14", "#2f6f45", "#1f5f8b", "#7a4b2a"],

  ranksAbove: [
    { min: 15, title: "Inspector" },
    { min: 24, title: "Chief Inspector" },
    { min: 33, title: "Superintendent" },
    { min: 45, title: "Commissioner" }
  ],

  lines: {
    playersFirst: [
      "Hello! I am <b>Inspector Cāsus</b>. My name is Latin for “case”, and cases are my specialty.",
      "Before I open a single file, I need my detectives. Who is on the case?"
    ],
    playersBack: ["Welcome back to the office. Who is on the case today?"],
    playersManage: ["A parent’s desk: rename a player, change a grade, or remove a player."],
    askName: ["A new detective! What should I call you? A first name or a nickname will do."],
    askGrade: ["Pleased to meet you, <b>{name}</b>! Which class are you in?"],
    askChapter: ["Which chapter is your class on? I marked this month’s chapter from the school’s plan."],
    /* (2.4) the same step for a new player of a grade with no month plan (9th grade): the home page's words */
    askChapterFirst: ["Which chapter is your class on? I picked the first chapter of the course. Change it if your class is somewhere else."],
    changeChapter: ["Which chapter is your class on now? Your stars stay with you."],
    changeGrade: ["Which class is <b>{name}</b> in now? Stars already won are kept."],
    home: {
      first: [
        "Welcome, detective! I am <b>Inspector Cāsus</b>. My name is Latin for “case”, and cases are my specialty.",
        "Latin nouns hide their jobs behind their endings. {count} {files} waiting on my desk. Shall we open {theFirst}?"
      ],
      back: [
        "Welcome back, detective. You have {stars} of {max} stars so far.",
        "Chapter {nextCh}, file {nextN}, “{nextTitle}”, is waiting on my desk."
      ],
      done: [
        "Every file solved! You have earned the rank of <b>{rank}</b>.",
        "Replay any file to keep your skills sharp."
      ],
      failed: ["I cannot open these case files right now. Reload the page to try again."],
      soon: ["The case files of {course} are on their way. Until they come, every chapter has its “Every noun” file."],
      verbs: ["Something new on my desk: an <b>Every verb</b> file for chapter {chapter}."]
    },
    arrive: {
      added: ["Welcome to the office, <b>{name}</b>! I am <b>Inspector Cāsus</b>. My name is Latin for “case”, and cases are my specialty."],
      met: ["Welcome to the office, <b>{name}</b>! I am glad to have you on the case."],
      chapter: ["Chapter {chapter} it is, <b>{name}</b>. Your stars stay with you."],
      picked: ["Welcome back, <b>{name}</b>!"],
      up: ["Welcome to {grade} grade, <b>{name}</b>! Every star you won came along with you."]
    },
    moveUp: {
      say: ["Every file of {course} is solved, <b>{name}</b>! When your class moves up to {grade} grade, you can move up too."],
      button: "Move up to {grade} grade",
      ask: "Move {name} up to {grade} grade? Every star stays.",
      no: "Not yet",
      yes: "Yes, move up",
      last: ["Every file of {course} is solved, <b>{name}</b>, right up to the last chapter of the book. Splendid detective work!"]
    },
    rankUp: ["Promotion! You are now {a} <b>{rank}</b>."],
    claim: {
      ask: ["Before players had names, someone on this device won {stars} in Case Detective. Was it you, <b>{name}</b>?"],
      yes: ["Splendid! I moved {stars} into your case files."],
      no: ["All right. I will keep {stars} safe for the right detective."]
    }
  }
};
