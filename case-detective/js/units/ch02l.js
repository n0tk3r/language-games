/*!
 * Case Detective: “Say It in Latin” for Wheelock's chapter 2 (6th grade, Latin IA), add-on "2l".
 *
 * This file is DATA ONLY. It sets window.CD_MORE["2l"] and has no other effect. The game loads it with the
 * files of chapter 2 (CD_DATA, js/data.js; chapter 2's entry in js/courses.js names it in more, after
 * js/units/ch02b.js and js/units/ch02t.js) and adds its file after them, before the chapter's drills.
 *
 * Strings named say / why / usual may contain the inline tags <b>, <i> and <u> only. Everything else is plain
 * text: the title and blurb, recap items, the English (translation), the method, a word's g, en and f, and the
 * decoys' t and f.
 *
 * Shape:
 * CD_MORE["2l"] = {
 *   chapter: 2, grade: 6,
 *   method: [{ title, text }] x3,        // the method of the file below
 *   files: [
 *     c2-lat  Say It in Latin: an English phrase or short sentence, like the class's quizzes, and a tray of
 *             Latin word tiles. The child taps the tiles in order to build the Latin; some tiles are traps.
 *   ]
 * }
 *
 * A question is a 'sentence' question with kind "translate" and to "la":
 *   { id, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt,
 *     translation,                                  // the English the child puts into Latin
 *     case?,                                        // a phrase only: the case it asks (nominative unless the
 *                                                   // English says otherwise)
 *     words: [{ w, r, lemma, g, en, f, after?, of? }],   // the right Latin in its usual order: each word is
 *                                                   // a tile; en: its meaning here; f: its form; of: the noun
 *                                                   // a describing word or a genitive belongs to
 *     decoys: [{ t, w, f, k, say }],                // a wrong Latin tile: the form, the word it stands in for,
 *                                                   // its own form, the slip, what the Inspector says
 *     order?: { k, say },                           // what he says when the right words break the order rule
 *     usual?,                                       // why Romans would usually say it in the order of words
 *     clues: [{ say, eliminates? }] x2, why }
 *
 * Every order of the right words is right, except that a noun keeps its describing words and its genitive next
 * to it, sine and Ō stand right before their noun, nōn right before its verb, and et between the two it joins.
 * Slip tags (k): number (the subject and its verb one or more than one), person (I, you, he / she / it, we,
 * they), who-whom (the object in the subject's ending, or the reverse), noun-number (another noun one or more
 * than one), whose (“of ...” or “...’s” not in the genitive), to-whom (“to ...” not in the dative), asked (a
 * phrase in another case than it asks), describes (a describing word in another case than its noun), address
 * (the one called not in the vocative), preposition (sine with the wrong case, or the ablative's long ā left
 * out); order lines: not, preposition, address, order.
 *
 * Words: chapters 1 and 2 of the vocabulary file only. Nouns of the first declension in every case; the
 * describing words in their -a forms, with feminine nouns; the verbs of chapter 1 in the present. Every lemma
 * and every decoy is a form of that file, letter for letter.
 * (2.13.2) Sentence c2-lat-13 uses a word of the chapter that no question used before: fortūna.
 */
(function (root) {
  "use strict";

  var PROMPT = "Say it in Latin. Tap the words in order.";

  /** one word of the right Latin */
  function W(w, r, lemma, g, en, f, extra) {
    var o = { w: w, r: r, lemma: lemma, g: g, en: en, f: f };
    if (extra) { for (var k in extra) { o[k] = extra[k]; } }
    return o;
  }
  /** a question. cs: the case of a phrase (null for a sentence); D: the decoys [[t, w, f, k, say]];
      order: [k, say] or null; usual: a line or null */
  function Q(n, english, cs, words, D, order, usual, clues, why) {
    var q = { id: "c2-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: PROMPT,
      translation: english };
    if (cs) { q["case"] = cs; }
    q.words = words;
    q.decoys = D.map(function (x) { return { t: x[0], w: x[1], f: x[2], k: x[3], say: x[4] }; });
    if (order) { q.order = { k: order[0], say: order[1] }; }
    if (usual) { q.usual = usual; }
    q.clues = clues;
    q.why = why;
    return q;
  }

  var LAST = "Romans usually put the verb last: ";

  var QUESTIONS = [
    /* 1 to 3: short; the case a phrase asks */
    Q(1, "the great gate", "nom",
      [W("porta", "nom", "porta", "gate", "the gate", "nom. sg."),
        W("magna", "nom", "magnus", "large, great", "great", "nom. sg.", { of: 0 })],
      [["portam", 0, "acc. sg.", "asked", "With nothing to say otherwise, a phrase is nominative: <i>porta</i>, not <i>portam</i>."],
        ["magnam", 1, "acc. sg.", "asked", "The phrase is nominative, so its describing word is too: <i>magna</i>. <i>Magnam</i> has the object’s ending."],
        ["portae", 0, "nom. pl.", "noun-number", "<i>Portae</i> is more than one gate. “The gate” is one: <i>porta</i>."]],
      null,
      "<i>Magna</i> may stand before its noun or after it; Romans often put it after: <i>porta magna</i>.",
      [{ say: "No “of”, no “to”: which case is the phrase in?", eliminates: "asked" },
        { say: "One gate or more than one?" }],
      "Nothing says otherwise, so the phrase is nominative: <i>porta</i>, and its describing word matches: <i>magna</i>."),

    Q(2, "The sailors call the girl.", null,
      [W("Nautae", "nom", "nauta", "sailor", "the sailors", "nom. pl."),
        W("puellam", "acc", "puella", "girl", "the girl", "acc. sg."),
        W("vocant", "verb", "vocō", "call", "(they) call", "3rd pl. pres.", { after: "." })],
      [["nauta", 0, "nom. sg.", "number", "<i>Nauta</i> is one sailor. “The sailors” are more than one: <i>nautae</i>."],
        ["vocat", 2, "3rd sg. pres.", "number", "<i>Vocat</i> is one who calls. The sailors call: <b>-nt</b>, <i>vocant</i>."],
        ["puella", 1, "nom. sg.", "who-whom", "The girl gets called: she needs the object’s ending, <i>puellam</i>. <i>Puella</i> has a subject’s ending."]],
      null,
      LAST + "<i>puellam vocant</i>.",
      [{ say: "“The sailors” are more than one. Which ending does the verb take?", eliminates: "number" },
        { say: "The girl gets called. Which ending says that?" }],
      "“The sailors” are the subject: <i>Nautae</i>, with <i>vocant</i>. The girl is called: <i>puellam</i>."),

    Q(3, "of my country", "gen",
      [W("patriae", "gen", "patria", "country, fatherland", "of country", "gen. sg."),
        W("meae", "gen", "meus", "my", "my", "gen. sg.", { of: 0 })],
      [["patriam", 0, "acc. sg.", "whose", "“Of my country” is the genitive: <i>patriae</i>. <i>Patriam</i> would get the action."],
        ["meam", 1, "acc. sg.", "whose", "“Of” asks the genitive for <i>meus</i> too: <i>meae</i>. <i>Meam</i> has the object’s ending."],
        ["patriārum", 0, "gen. pl.", "noun-number", "<i>Patriārum</i> is “of the countries”, more than one. One country: <i>patriae</i>."]],
      null,
      "Romans usually put <i>meus</i> after its noun: <i>patriae meae</i>.",
      [{ say: "“Of my country”: which case says “of”?", eliminates: "whose" },
        { say: "One country or more than one?" }],
      "“Of” is the genitive: <i>patriae</i>, and <i>meae</i> matches it."),

    Q(4, "The girl does not love anger.", null,
      [W("Puella", "nom", "puella", "girl", "the girl", "nom. sg."),
        W("īram", "acc", "īra", "anger", "anger", "acc. sg."),
        W("nōn", null, "nōn", "not", "not", "adverb"),
        W("amat", "verb", "amō", "love", "loves", "3rd sg. pres.", { after: "." })],
      [["puellae", 0, "nom. pl.", "number", "<i>Puellae</i> is more than one girl. “The girl” is one: <i>puella</i>."],
        ["amant", 3, "3rd pl. pres.", "number", "<i>Amant</i> is “they love”. One girl loves: <i>amat</i>."],
        ["īra", 1, "nom. sg.", "who-whom", "<i>Īra</i> has a subject’s ending. Anger is what she does not love: it needs the object’s ending, <i>īram</i>."]],
      ["not", "<i>Nōn</i> goes right before the word it says “not” to: <i>nōn amat</i>."],
      LAST + "<i>īram nōn amat</i>.",
      [{ say: "“The girl” is one. Which ending does the verb take?", eliminates: "number" },
        { say: "Anger gets the action. Which ending says that? And where does <i>nōn</i> go?" }],
      "“The girl” is the subject: <i>Puella</i>, with <i>amat</i>. Anger is the object: <i>īram</i>, and <i>nōn</i> stands before <i>amat</i>."),

    /* whose: the genitive */
    Q(5, "the poet’s fame", "nom",
      [W("fāma", "nom", "fāma", "fame, reputation", "fame", "nom. sg."),
        W("poētae", "gen", "poēta", "poet", "the poet’s", "gen. sg.", { of: 0 })],
      [["fāmam", 0, "acc. sg.", "asked", "With nothing to say otherwise, a phrase is nominative: <i>fāma</i>, not <i>fāmam</i>."],
        ["poētam", 1, "acc. sg.", "whose", "“The poet’s” says whose: the genitive, <i>poētae</i>. <i>Poētam</i> would get the action."],
        ["poētārum", 1, "gen. pl.", "noun-number", "<i>Poētārum</i> is “the poets’”, more than one. One poet’s: <i>poētae</i>."]],
      null,
      "Romans usually put the owner after the thing owned: <i>fāma poētae</i>.",
      [{ say: "“The poet’s” says whose. Which case is that?", eliminates: "whose" },
        { say: "The whole phrase: no “of” or “to” in front. Which case is <i>fāma</i>?" }],
      "The phrase is nominative: <i>fāma</i>. “The poet’s” says whose: the genitive, <i>poētae</i>."),

    Q(6, "The sailor sees the poets’ anger.", null,
      [W("Nauta", "nom", "nauta", "sailor", "the sailor", "nom. sg."),
        W("īram", "acc", "īra", "anger", "anger", "acc. sg."),
        W("poētārum", "gen", "poēta", "poet", "the poets’", "gen. pl.", { of: 1 }),
        W("videt", "verb", "videō", "see", "sees", "3rd sg. pres.", { after: "." })],
      [["poētās", 2, "acc. pl.", "whose", "“The poets’” says whose anger: the genitive, <i>poētārum</i>. <i>Poētās</i> would get the action."],
        ["nautae", 0, "nom. pl.", "number", "<i>Nautae</i> is more than one sailor. “The sailor” is one: <i>nauta</i>."],
        ["vident", 3, "3rd pl. pres.", "number", "<i>Vident</i> is “they see”. One sailor sees: <i>videt</i>."]],
      ["order", "<i>Poētārum</i> says whose anger: keep it right next to <i>īram</i>."],
      "Romans usually put the owner after the thing owned, <i>īram poētārum</i>, and the verb last.",
      [{ say: "“The sailor” is one. Which ending does the verb take?", eliminates: "number" },
        { say: "“The poets’” says whose. Which case is that, for more than one?" }],
      "“The sailor” is the subject: <i>Nauta</i>, with <i>videt</i>. “The poets’” says whose: <i>poētārum</i>."),

    /* to whom: the dative */
    Q(7, "to the many girls", "dat",
      [W("puellīs", "dat", "puella", "girl", "to the girls", "dat. pl."),
        W("multīs", "dat", "multus", "much, many", "many", "dat. pl.", { of: 0 })],
      [["puellās", 0, "acc. pl.", "to-whom", "“To the girls” is the dative: <i>puellīs</i>. <i>Puellās</i> would get the action itself."],
        ["multās", 1, "acc. pl.", "to-whom", "“To” asks the dative for <i>multus</i> too: <i>multīs</i>. <i>Multās</i> has the object’s ending."],
        ["puellae", 0, "dat. sg.", "noun-number", "<i>Puellae</i> here is “to the girl”, just one. “To the girls” is <i>puellīs</i>."]],
      null,
      "<i>Multīs</i> may stand after its noun, as here, or before it: both are good Latin.",
      [{ say: "“To the girls”: which case says “to”?", eliminates: "to-whom" },
        { say: "Many girls: one or more than one?" }],
      "“To” is the dative: <i>puellīs</i>, for more than one, and <i>multīs</i> matches it."),

    Q(8, "We give the sailors’ money to the girls.", null,
      [W("Pecūniam", "acc", "pecūnia", "money", "money", "acc. sg."),
        W("nautārum", "gen", "nauta", "sailor", "the sailors’", "gen. pl.", { of: 0 }),
        W("puellīs", "dat", "puella", "girl", "to the girls", "dat. pl."),
        W("damus", "verb", "dō", "give", "we give", "1st pl. pres.", { after: "." })],
      [["nautās", 1, "acc. pl.", "whose", "“The sailors’” says whose money: the genitive, <i>nautārum</i>. <i>Nautās</i> would get the action."],
        ["puellās", 2, "acc. pl.", "to-whom", "“To the girls” is the dative: <i>puellīs</i>. <i>Puellās</i> would be given away."],
        ["dant", 3, "3rd pl. pres.", "person", "<i>Dant</i> is “they give”. “We” take <b>-mus</b>: <i>damus</i>."]],
      ["order", "<i>Nautārum</i> says whose money: keep it right next to <i>Pecūniam</i>."],
      LAST + "<i>puellīs damus</i>.",
      [{ say: "“We”: which ending does the verb take?", eliminates: "person" },
        { say: "“To the girls”: which case says “to”? And whose money?" }],
      "“We give”: <i>damus</i>. The money is the object, <i>Pecūniam</i>; whose: <i>nautārum</i>; to whom: <i>puellīs</i>."),

    /* sine and Ō */
    Q(9, "without great anger", "abl",
      [W("sine", null, "sine", "without", "without", "preposition"),
        W("magnā", "abl", "magnus", "large, great", "great", "abl. sg.", { of: 2 }),
        W("īrā", "abl", "īra", "anger", "anger", "abl. sg.")],
      [["īram", 2, "acc. sg.", "preposition", "<i>Sine</i> takes the ablative: <i>īrā</i>, not <i>īram</i>."],
        ["īra", 2, "nom. sg.", "preposition", "<i>Sine</i> takes the ablative: <i>īrā</i>, with a long <b>ā</b>. <i>Īra</i>, with a short a, is the nominative."],
        ["magnam", 1, "acc. sg.", "describes", "<i>Magnam</i> has the object’s ending. A describing word takes its noun’s case: <i>īrā</i> is ablative, so <i>magnā</i>."]],
      ["preposition", "<i>Sine</i> goes right before its noun and the words that go with it: <i>sine magnā īrā</i>."],
      "<i>Magnā</i> may stand before its noun, as here, or after it: both are good Latin.",
      [{ say: "<i>Sine</i>, “without”: which case comes after it?", eliminates: "preposition" },
        { say: "<i>Magnus</i> goes with <i>īra</i>. Which ending matches it?" }],
      "<i>Sine</i> takes the ablative: <i>īrā</i>, with a long <b>ā</b>. <i>Magnā</i> matches it."),

    Q(10, "O girls, you (pl.) often save the country.", null,
      [W("Ō", null, "Ō", "O!", "O", "interjection"),
        W("puellae", "voc", "puella", "girl", "girls", "voc. pl.", { after: "," }),
        W("patriam", "acc", "patria", "country, fatherland", "the country", "acc. sg."),
        W("saepe", null, "saepe", "often", "often", "adverb"),
        W("servātis", "verb", "servō", "save", "you (pl.) save", "2nd pl. pres.", { after: "." })],
      [["servant", 4, "3rd pl. pres.", "person", "<i>Servant</i> is “they save”. The girls are spoken to: “you (pl.)”, <i>servātis</i>."],
        ["patria", 2, "nom. sg.", "who-whom", "<i>Patria</i> has a subject’s ending. The country gets saved: it needs the object’s ending, <i>patriam</i>."],
        ["puellās", 1, "acc. pl.", "address", "You speak to the girls: the vocative, <i>puellae</i>, after <i>Ō</i>. <i>Puellās</i> would get the action."]],
      ["address", "<i>Ō</i> stands right before the ones called, and the call stays together: <i>Ō puellae</i>."],
      "Romans usually put the call first, <i>Ō puellae</i>, and the verb last.",
      [{ say: "The girls are spoken to: “you (pl.)”. Which ending does the verb take?", eliminates: "person" },
        { say: "The country gets saved. Which ending says that?" }],
      "<i>Ō puellae</i> calls to the girls. “You (pl.) save”: <i>servātis</i>. The country is the object: <i>patriam</i>."),

    /* the longest */
    Q(11, "The poet and the sailor praise the girls.", null,
      [W("Poēta", "nom", "poēta", "poet", "the poet", "nom. sg."),
        W("et", null, "et", "and", "and", "conjunction"),
        W("nauta", "nom", "nauta", "sailor", "the sailor", "nom. sg."),
        W("puellās", "acc", "puella", "girl", "the girls", "acc. pl."),
        W("laudant", "verb", "laudō", "praise", "(they) praise", "3rd pl. pres.", { after: "." })],
      [["laudat", 4, "3rd sg. pres.", "number", "<i>Laudat</i>, with <b>-t</b>, has one doer. The poet and the sailor are two: the verb takes <b>-nt</b>, <i>laudant</i>."],
        ["puellae", 3, "nom. pl.", "who-whom", "<i>Puellae</i> has a subject’s ending. The girls get the praise: they need the object’s ending, <i>puellās</i>."]],
      ["order", "<i>Et</i> stands between the two it joins: <i>Poēta et nauta</i>."],
      LAST + "<i>puellās laudant</i>.",
      [{ say: "Two people do it, joined by “and”. Which verb ending is that?", eliminates: "number" },
        { say: "The girls get the praise. Which ending says that, for more than one?" }],
      "<i>Poēta et nauta</i> are two, so the verb is <i>laudant</i>. The girls are the object: <i>puellās</i>."),

    Q(12, "Without money the poets are not strong.", null,
      [W("Poētae", "nom", "poēta", "poet", "the poets", "nom. pl."),
        W("sine", null, "sine", "without", "without", "preposition"),
        W("pecūniā", "abl", "pecūnia", "money", "money", "abl. sg."),
        W("nōn", null, "nōn", "not", "not", "adverb"),
        W("valent", "verb", "valeō", "be strong", "(they) are strong", "3rd pl. pres.", { after: "." })],
      [["pecūniam", 2, "acc. sg.", "preposition", "<i>Sine</i> takes the ablative: <i>pecūniā</i>, not <i>pecūniam</i>."],
        ["poēta", 0, "nom. sg.", "number", "<i>Poēta</i> is one poet. “The poets” are more than one: <i>poētae</i>."],
        ["valet", 4, "3rd sg. pres.", "number", "<i>Valet</i> is one who is strong. The poets: <b>-nt</b>, <i>valent</i>."]],
      ["preposition", "<i>Sine</i> goes right before its noun, <i>sine pecūniā</i>, and <i>nōn</i> right before its verb, <i>nōn valent</i>."],
      "Romans usually put the subject first and the verb last: <i>Poētae sine pecūniā nōn valent</i>.",
      [{ say: "“The poets” are more than one. Which ending does the verb take?", eliminates: "number" },
        { say: "<i>Sine</i>, “without”: which case comes after it? And where does <i>nōn</i> stand?" }],
      "“The poets” are the subject: <i>Poētae</i>, with <i>nōn valent</i>. <i>Sine</i> takes the ablative: <i>pecūniā</i>."),

    Q(13, "Fortune often saves the sailor’s life.", null,
      [W("Fortūna", "nom", "fortūna", "fortune, luck", "fortune", "nom. sg."),
        W("vītam", "acc", "vīta", "life", "life", "acc. sg."),
        W("nautae", "gen", "nauta", "sailor", "the sailor’s", "gen. sg.", { of: 1 }),
        W("saepe", null, "saepe", "often", "often", "adverb"),
        W("servat", "verb", "servō", "save", "saves", "3rd sg. pres.", { after: "." })],
      [["servant", 4, "3rd pl. pres.", "number", "<i>Servant</i> ends in <b>-nt</b>: “they save”. Fortune is one: <b>-t</b>, <i>servat</i>."],
        ["vīta", 1, "nom. sg.", "who-whom", "<i>Vīta</i> has a subject’s ending. The life gets saved: it needs the object’s ending, <i>vītam</i>."],
        ["nautam", 2, "acc. sg.", "whose", "<i>Nautam</i> has the object’s ending. “The sailor’s” says whose life: the genitive, <i>nautae</i>."],
        ["nautārum", 2, "gen. pl.", "noun-number", "<i>Nautārum</i> is “of the sailors”, more than one. “The sailor’s” is one: <i>nautae</i>."]],
      ["order", "<i>Nautae</i> stays right by <i>vītam</i>, the life it owns: <i>vītam nautae</i>."],
      "Romans usually put <i>saepe</i> right before the verb, and the verb last.",
      [{ say: "Fortune is one. Which ending does the verb take?", eliminates: "number" },
        { say: "“The sailor’s”: which case says whose? And the life gets saved: which ending?" }],
      "Find the doer: <i>Fortūna</i>, fortune, is one, so <i>servat</i>. The life gets saved: <i>vītam</i>. “The sailor’s” says whose: the genitive, <i>nautae</i>.")
  ];

  var FILES = [
    {
      id: "c2-lat", n: 7, title: "Say It in Latin",
      blurb: "Read the English, like your quiz, and build the Latin: who, whose, to whom.",
      briefing: [
        { mood: "wave",
          say: "Now the other way, as on your quizzes: English phrases and sentences, and Latin words to build them with. Some of the Latin words are traps." },
        { mood: "point", show: "recap",
          say: "My method: who does it, and how many? Then give each noun the ending of its job, and check that each describing word matches." },
        { mood: "think",
          say: "A phrase is nominative unless the English says otherwise: “of” is the genitive, “to” or “for” the dative. Your class’s “you all” is my “you (pl.)”." },
        { mood: "search", say: "Let’s write some Latin. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "Who does it, and how many? -t he / she / it, -nt they." },
          { k: "nom", text: "The subject is nominative: puella, puellae. The object: puellam, puellās." },
          { k: "gen", text: "“Of” is the genitive: puellae, puellārum. “To” is the dative: puellae, puellīs." },
          { k: "abl", text: "Sine takes the ablative: sine pecūniā, with a long ā." }
        ]
      },
      questions: QUESTIONS
    }
  ];

  (root.CD_MORE = root.CD_MORE || {})["2l"] = {
    chapter: 2,
    grade: 6,
    /* the three steps of this file's own method */
    method: [
      { title: "Find the doer", text: "The verb’s ending: -t for he / she / it, -nt for they. The subject matches it: puella with -t, puellae with -nt." },
      { title: "Give each its job", text: "Subject -a or -ae, object -am or -ās, “of” -ae or -ārum, “to” -ae or -īs. Sine takes -ā or -īs." },
      { title: "Match the endings", text: "A describing word takes its noun’s gender, number and case: patria mea. A phrase is nominative unless the English says otherwise." }
    ],
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
