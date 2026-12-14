/*!
 * Case Detective: one more case file of Wheelock's chapter 2 (6th grade, Latin IA), add-on "2b".
 *
 * This file is DATA ONLY. It sets window.CD_MORE["2b"] and has no other effect. The game loads it with the
 * files of chapter 2 (CD_DATA, js/data.js; chapter 2's entry in js/courses.js names it in more) and adds its
 * file after them: the file comes after jobs, endings, ae and final, and the word list below is joined to
 * chapter 2's list.
 *
 * Strings named say / why / prompt / translation, and the texts in whyNot, may contain the inline tags <b>,
 * <i> and <u> only. Everything else is plain text: file titles and blurbs, recap items, option labels and
 * subs, the method, a word's g and tag.
 *
 * Shape: the file has the shape of the files of CD_DATA (see the header of js/data.js). The add-on adds no
 * job and no chart: its file uses chapter 2's chart of porta with magna. It has a method of its own (the
 * three steps of its file: read the entry, find the base, add the ending), shown with its sentence question.
 *
 * CD_MORE["2b"] = {
 *   chapter: 2, grade: 6,
 *   method: [{ title, text }],                                         // the method of the file below
 *   wordList: { groups: [{ title, items: [{ la, note?, en }] }] },   // only the entries data.js lacks
 *   files: [
 *     c2-gender  Gender and Base: a noun's dictionary entry has three parts (nominative, genitive, gender);
 *                the gender is learned with the entry, because the -a does not tell it (nauta and poēta are
 *                masculine); the base is the genitive singular without its ending (puellae, puell-); base
 *                plus ending makes every form; a describing word takes its noun's gender (poēta magnus).
 *   ]
 * }
 *
 * Words: chapters 1 and 2 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter, and every word-list entry is its full dictionary entry. Verbs: the present tense of chapter 1.
 * (2.13.1) The alibis (whyNot) and case notes (why) teach the step and the rule, not the answer alone.
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* the meaning of each noun and describing word: shown when a word is tapped, so it never tells the case */
  var LEX = {
    "fōrma": "form, shape; beauty", "nauta": "sailor", "poēta": "poet", "puella": "girl", "rosa": "rose",
    "magnus": "big, great"
  };

  function ext(o, extra) { if (extra) { for (var k in extra) { o[k] = extra[k]; } } return o; }
  /** noun or describing word */
  function n(form, role, lemma, extra) { return ext({ w: form, r: role, lemma: lemma, g: LEX[lemma] }, extra); }
  /** verb, with the meaning of this exact form */
  function v(form, lemma, gloss, extra) { return ext({ w: form, r: "verb", lemma: lemma, g: gloss }, extra); }
  /** mark the highlighted target word */
  function T(word) { word.t = true; return word; }
  /** punctuation printed right after the word */
  function P(word, punct) { word.after = punct; return word; }

  /* ---------------------------------------------------------------- options */
  /* Latin cards: a form, a base or a whole dictionary entry, its key the card itself */
  function forms(list) { return list.map(function (f) { return { k: f, label: f, latin: true }; }); }
  /* Latin cards with their English as the second line */
  function glossed(list) { return list.map(function (p) { return { k: p[0], label: p[0], latin: true, sub: p[1] }; }); }

  /* ------------------------------------------------------------------ files */
  var FILES = [
    {
      id: "c2-gender", n: 5, title: "Gender and Base",
      blurb: "Every noun has a full entry: puella, puellae, f. Read all three parts.",
      briefing: [
        { mood: "wave",
          say: "Every suspect has a record card, detective. Every Latin noun has one too: its <b>dictionary entry</b>." },
        { mood: "point", show: "recap",
          say: "An entry has three parts: <i>puella, puellae, f.</i> First the <b>nominative</b>, <i>puella</i>. Then the <b>genitive</b>, <i>puellae</i>. Last the <b>gender</b>: f. is feminine, m. is masculine." },
        { mood: "think",
          say: "Most nouns like <i>puella</i> are feminine. But <i>nauta</i> and <i>poēta</i> are <b>masculine</b>: in Rome, sailors and poets were men. The -a cannot tell you. The entry can." },
        { mood: "point", show: "chart",
          say: "The genitive gives the <b>base</b>. Drop its ending, <b>-ae</b>: <i>puellae</i> leaves <i>puell-</i>. Then add an ending from the chart: <i>puell-</i> and <b>-am</b> make <i>puellam</i>." },
        { mood: "search", say: "Let’s read some entries. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "puella, f., but nauta, m.: the entry tells the gender, not the -a." },
          { k: "gen", text: "puellae without -ae: the base, puell-." },
          { k: "acc", text: "puell- and -am make puellam: base plus ending." }
        ]
      },
      questions: [
        /* the three parts of an entry */
        { id: "c2-gen-1", type: "choice", shuffle: true,
          prompt: "Which is the full dictionary entry of <i>porta</i>, “gate”?",
          options: forms(["porta, portae, f.", "porta, f.", "porta, portae", "porta, portārum, f."]), answer: "porta, portae, f.",
          whyNot: {
            "porta, f.": "This card has two parts only: the nominative and the gender. The genitive, <i>portae</i>, is missing. A full entry has <b>three</b>.",
            "porta, portae": "This card has the nominative and the genitive, but no gender. A full entry ends with it: f., <b>feminine</b>.",
            "porta, portārum, f.": "<i>Portārum</i> ends in <b>-ārum</b>: genitive <b>plural</b>, “of the gates”. An entry gives the genitive singular, <i>portae</i>."
          },
          clues: [
            { say: "A full entry has three parts: the nominative, the genitive and the gender.", eliminates: "porta, f." },
            { say: "The genitive in an entry is singular: “of the gate”, just one.", eliminates: "porta, portārum, f." }
          ],
          why: "Count the parts: an entry has three. The nominative, then the genitive singular, then the gender: <b>porta, portae, f.</b> Learn all three for every noun." },

        /* the gender: learned with the entry, not seen in the -a */
        { id: "c2-gen-2", type: "choice", shuffle: true,
          prompt: "All four end in -a. Which noun is <b>masculine</b>?",
          options: glossed([["nauta", "sailor"], ["patria", "country, fatherland"], ["fōrma", "form, shape; beauty"], ["vīta", "life"]]), answer: "nauta",
          whyNot: {
            "patria": "“Fatherland” sounds male, but a country is not a man. Its entry says f.: <i>patria, patriae, f.</i>",
            "fōrma": "A shape is not a man. <i>Fōrma</i> is feminine, like most nouns in -a: <i>fōrma, fōrmae, f.</i>",
            "vīta": "Life is not a man. <i>Vīta</i> is feminine, like most nouns in -a: <i>vīta, vītae, f.</i>"
          },
          clues: [
            { say: "Life is not a man. Most nouns in -a are feminine, and this one is too.", eliminates: "vīta" },
            { say: "Masculine nouns in -a are words for men’s jobs in Rome, like sailor or poet. A shape is not a job.", eliminates: "fōrma" }
          ],
          why: "The -a cannot tell you. Ask: does the noun name a man, like a sailor or poet in Rome? Then it is masculine: <b>nauta, nautae, m.</b>, like <i>poēta</i>." },
        { id: "c2-gen-3", type: "choice", shuffle: true,
          prompt: "Which is the full dictionary entry of <i>poēta</i>, “poet”?",
          options: forms(["poēta, poētae, m.", "poēta, poētae, f.", "poēta, poētam, m.", "poēta, poētārum, m."]), answer: "poēta, poētae, m.",
          whyNot: {
            "poēta, poētae, f.": "The first two parts are right, but not the gender. <i>Poēta</i> names a man, so the entry ends in <b>m.</b>",
            "poēta, poētam, m.": "<i>Poētam</i> ends in <b>-am</b>: the accusative. The second part of an entry is the <b>genitive</b>, <i>poētae</i>.",
            "poēta, poētārum, m.": "<i>Poētārum</i> ends in <b>-ārum</b>: “of the poets”, plural. An entry gives the genitive <b>singular</b>, <i>poētae</i>."
          },
          clues: [
            { say: "The second part of an entry is the genitive: “of the poet”.", eliminates: "poēta, poētam, m." },
            { say: "The genitive in an entry is singular: just one poet.", eliminates: "poēta, poētārum, m." }
          ],
          why: "An entry is nominative, genitive singular, gender. The -a hides the gender, but <i>poēta</i> names a man: <b>poēta, poētae, m.</b>, like <i>nauta</i>." },

        /* the base */
        { id: "c2-gen-4", type: "choice", shuffle: true,
          prompt: "Which form gives the <b>base</b> of every noun, like <i>puella</i>?",
          options: [
            { k: "gen", label: "Genitive singular" },
            { k: "nom", label: "Nominative singular" },
            { k: "acc", label: "Accusative singular" },
            { k: "dat", label: "Dative plural" }
          ], answer: "gen",
          whyNot: {
            nom: "The nominative is the entry’s first part. Dropping its -a works for <i>puella</i>, but not for every noun. Use the genitive.",
            acc: "The accusative, <i>puellam</i>, is not in the entry at all. The base comes from the entry’s second part, the genitive.",
            dat: "The dative plural, <i>puellīs</i>, is not in the entry. The entry’s second part is the genitive <b>singular</b>: use it."
          },
          clues: [
            { say: "The accusative is not part of the entry at all.", eliminates: "acc" },
            { say: "The entry gives singular forms only. Look at its second part.", eliminates: "dat" }
          ],
          why: "Read the entry’s second part, the genitive singular, and drop its ending: <i>puellae</i> without <b>-ae</b> leaves <i>puell-</i>. Every form is built on it." },
        { id: "c2-gen-5", type: "choice", shuffle: true,
          prompt: "What is the <b>base</b> of <i>patria, patriae, f.</i>?",
          options: forms(["patri-", "patria-", "patriae-", "patr-"]), answer: "patri-",
          whyNot: {
            "patria-": "This card keeps the -a of the nominative. The base comes from the genitive: drop <b>-ae</b> from <i>patriae</i>.",
            "patriae-": "This card is the whole genitive, ending and all. Take its ending, <b>-ae</b>, off: what is left is the base.",
            "patr-": "This card drops three letters, -iae. The i belongs to the base: take off only the two letters of <b>-ae</b>."
          },
          clues: [
            { say: "The base comes from the genitive, <i>patriae</i>. Drop its ending.", eliminates: "patriae-" },
            { say: "The ending is two letters, <b>-ae</b>. Drop only those.", eliminates: "patr-" }
          ],
          why: "Take the genitive, <i>patriae</i>, and drop its ending, <b>-ae</b>: the base is <b>patri-</b>. Then add any ending: <i>patriam</i>, <i>patriīs</i>." },

        /* base plus ending */
        { id: "c2-gen-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The poet praises the girl’s <u>beauty</u>.” Which form is “beauty”?",
          words: [n("Poēta", "nom", "poēta"), T(n("fōrmam", "acc", "fōrma")), n("puellae", "gen", "puella"), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The poet praises the girl’s <b>beauty</b>.",
          options: forms(["fōrmam", "fōrmās", "fōrmae", "fōrma"]), answer: "fōrmam",
          whyNot: {
            "fōrmās": "<i>Fōrmās</i> is <i>fōrm-</i> and <b>-ās</b>: accusative plural, “beauties”. The English says “beauty”, one thing: singular.",
            "fōrmae": "<i>Fōrmae</i> is <i>fōrm-</i> and <b>-ae</b>: “of beauty”, “to beauty” or a plural subject. Here beauty gets the praise.",
            "fōrma": "<i>Fōrma</i>, with a plain -a, is the subject form. But the poet, <i>Poēta</i>, does the praising. Beauty gets it."
          },
          clues: [
            { say: "The poet does the praising, so beauty is not the subject: not the plain <b>-a</b>.", eliminates: "fōrma" },
            { say: "“Beauty”, not “beauties”: singular. So not <b>-ās</b>.", eliminates: "fōrmās" }
          ],
          why: "Ask what gets the praise: beauty. What gets the action is the accusative, and one thing takes <b>-am</b>. Base plus ending: <i>fōrm-</i> and <b>-am</b>, <b>fōrmam</b>." },
        { id: "c2-gen-7", type: "sentence", shuffle: true,
          prompt: "The base is <i>naut-</i>. With <b>-īs</b>, which case is <i>nautīs</i>?",
          words: [n("Poēta", "nom", "poēta"), T(n("nautīs", "dat", "nauta")), n("rosās", "acc", "rosa"), P(v("dat", "dō", "gives"), ".")],
          translation: "The poet gives roses <b>to the sailors</b>.",
          options: [
            { k: "dat", label: "Dative plural", sub: "Who receives it? (more than one)" },
            { k: "gen", label: "Genitive plural", sub: "Whose is it?" },
            { k: "acc", label: "Accusative plural", sub: "What gets the action?" },
            { k: "nom", label: "Nominative plural", sub: "Who does it? (more than one)" }
          ], answer: "dat",
          whyNot: {
            gen: "The genitive plural takes <b>-ārum</b>: <i>nautārum</i>, “of the sailors”. This word has <b>-īs</b>.",
            acc: "The accusative plural takes <b>-ās</b>: <i>nautās</i>. And what gets given here is the roses, <i>rosās</i>.",
            nom: "The nominative plural takes <b>-ae</b>: <i>nautae</i>. And the one who gives here is the poet, <i>Poēta</i>."
          },
          clues: [
            { say: "The genitive plural has the long ending, <b>-ārum</b>.", eliminates: "gen" },
            { say: "The accusative plural ends in <b>-ās</b>.", eliminates: "acc" }
          ],
          why: "Find the ending in the chart: <b>-īs</b> is dative or ablative plural. With <i>dat</i>, “gives”, it is the receiver: <b>dative plural</b>, “to the sailors”." },
        { id: "c2-gen-8", type: "choice", shuffle: true,
          prompt: "<i>Sententia, sententiae, f.</i>: which form is the <b>accusative plural</b>?",
          options: forms(["sententiās", "sententiārum", "sententiae", "sententiam"]), answer: "sententiās",
          whyNot: {
            "sententiārum": "<i>Sententiārum</i> has <b>-ārum</b>: the genitive plural, “of the opinions”. The accusative plural takes <b>-ās</b>.",
            "sententiae": "<i>Sententiae</i> has <b>-ae</b>: genitive or dative singular, or a plural subject. In this chart, <b>-ae</b> is never accusative.",
            "sententiam": "<i>Sententiam</i> is the accusative, but <b>singular</b>: one opinion. The plural takes <b>-ās</b>."
          },
          clues: [
            { say: "<b>-am</b> is the accusative of just one. You need more than one.", eliminates: "sententiam" },
            { say: "The long ending, <b>-ārum</b>, means “of the …s”.", eliminates: "sententiārum" }
          ],
          why: "Find the base: <i>sententiae</i> without <b>-ae</b> is <i>sententi-</i>. Add the accusative plural ending, <b>-ās</b>: <b>sententiās</b>." },

        /* a describing word takes its noun's gender */
        { id: "c2-gen-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>great</u> poet praises the girl.” Which form is “great”?",
          words: [n("Poēta", "nom", "poēta"), T(n("magnus", "nom", "magnus", { tag: "describes poēta" })), n("puellam", "acc", "puella"), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The <b>great</b> poet praises the girl.",
          options: forms(["magnus", "magna", "magnam", "magnae"]), answer: "magnus",
          whyNot: {
            "magna": "<i>Magna</i> is feminine. <i>Poēta</i> ends in -a, but its entry says m.: masculine.",
            "magnam": "<i>Magnam</i> is feminine with <b>-am</b>: it would go with <i>puellam</i>, the girl who gets the praise. “Great” describes the poet.",
            "magnae": "<i>Magnae</i> is feminine: genitive, dative or a plural subject. But “great” describes one poet, and his entry says m."
          },
          clues: [
            { say: "<i>Poēta, poētae, m.</i>: the entry says masculine. So not the feminine <b>-a</b>.", eliminates: "magna" },
            { say: "The poet does the praising: one poet, the subject. So not <b>-am</b>.", eliminates: "magnam" }
          ],
          why: "Find the noun “great” describes: <i>poēta</i>, m. A describing word takes its noun’s gender, not its -a. One masculine subject: <b>magnus</b>." },

        /* the whole entry once more: find the forged one */
        { id: "c2-gen-10", type: "choice", shuffle: true,
          prompt: "A forger changed one entry. Which entry is <b>wrong</b>?",
          options: forms(["nauta, nautae, f.", "fōrma, fōrmae, f.", "poēta, poētae, m.", "vīta, vītae, f."]), answer: "nauta, nautae, f.",
          whyNot: {
            "fōrma, fōrmae, f.": "That one is right: a shape is not a man, and <i>fōrma</i> is feminine, like most nouns in -a.",
            "poēta, poētae, m.": "That one is right: in Rome, poets were men, so <i>poēta</i> is masculine, even with its -a.",
            "vīta, vītae, f.": "That one is right: life is not a man, and <i>vīta</i> is feminine, like most nouns in -a."
          },
          clues: [
            { say: "<i>Poēta</i> is a word for a man’s job in Rome, and its entry says m. That one is right.", eliminates: "poēta, poētae, m." },
            { say: "Life is not a man. <i>Vīta</i> is feminine, so its f. is right.", eliminates: "vīta, vītae, f." }
          ],
          why: "Check each gender: most nouns in -a are feminine, but a noun that names a man, like sailor or poet, is masculine. So <b>nauta, nautae, f.</b> is forged: it is m." }
      ]
    }
  ];

  /* ------------------------------------------------------------------ export */
  (root.CD_MORE = root.CD_MORE || {})["2b"] = {
    chapter: 2,
    grade: 6,
    /* the three steps of this file's own method */
    method: [
      { title: "Read the entry", text: "Nominative, genitive, gender: puella, puellae, f." },
      { title: "Find the base", text: "Drop the genitive’s ending: puellae leaves puell-." },
      { title: "Add the ending", text: "Base plus ending makes the form: puell- and -am, puellam." }
    ],
    /* the entries the word list of chapter 2 lacks; the game joins them to that list, group by group */
    wordList: {
      groups: [
        { title: "Nouns (first declension)", items: [
          { la: "fōrma, fōrmae", note: "f.", en: "form, shape; beauty" },
          { la: "sententia, sententiae", note: "f.", en: "feeling, thought, opinion, vote, sentence" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
