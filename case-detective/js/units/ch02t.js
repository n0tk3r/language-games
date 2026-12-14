/*!
 * Case Detective: “Say It in English” for Wheelock's chapter 2 (6th grade, Latin IA), add-on "2t".
 *
 * This file is DATA ONLY. It sets window.CD_MORE["2t"] and has no other effect. The game loads it with the
 * files of chapter 2 (CD_DATA, js/data.js; chapter 2's entry in js/courses.js names it in more, after
 * js/units/ch02b.js) and adds its file after them: after jobs, endings, ae, final and 2b's Gender and Base.
 * The word list below is joined to chapter 2's list.
 *
 * Strings named say / why may contain the inline tags <b>, <i> and <u> only. Everything else is plain text:
 * the title and blurb, recap items, the tiles' texts, translation, also, the method, a word's g, en and f, and
 * the word list.
 *
 * Shape:
 * CD_MORE["2t"] = {
 *   chapter: 2, grade: 6,
 *   method: [{ title, text }] x3,                                     // the method of the file below
 *   wordList: { groups: [{ title, items: [{ la, note?, en }] }] },   // only the entries chapter 2's list lacks
 *   files: [
 *     c2-say  Say It in English: a short Latin sentence, like the class's homework, and a tray of English word
 *             tiles. The child taps the tiles in order to build the English; some tiles are traps.
 *   ]
 * }
 *
 * A question is a 'sentence' question with kind "translate":
 *   { id, type: "sentence", kind: "translate", shuffle: true, prompt,
 *     words: [{ w, r, lemma, g, en, f, after?, of? }],   // g: the dictionary meaning (a tap before the answer);
 *                                                        // en: its meaning in this sentence; f: its form;
 *                                                        // of: on a describing word, the index of its noun
 *     tiles: [{ t, w }],                                 // the right English as tiles, in order; w: the word(s) read
 *     translation,                                       // the tiles in order, with a capital, commas and the mark
 *     also?,                                             // the same tiles in another right order
 *     decoys: [{ t, w, k, say }],                        // a wrong tile: its text, the word it misreads, the slip,
 *                                                        // and what the Inspector says when it is on the line
 *     order: { k, say },                                 // what he says when the right tiles are in a wrong order
 *     clues: [{ say, eliminates? }] x2, why }
 *
 * Slip tags (k): number (the subject one or more than one, against the verb), noun-number (another noun one or
 * more than one), person (I, you, he / she / it, we, they), not (nōn left out), who-whom (who does it and who
 * gets it swapped), whose (the genitive read as another job), to-whom (the dative read as another job),
 * describes (a describing word put with the wrong noun), address (the one spoken to, after Ō, read as the
 * subject), preposition (sine misread), order (plain English order).
 *
 * Words: chapters 1 and 2 of the vocabulary file only. Nouns of the first declension in every case; the
 * describing words in their -a forms, with feminine nouns; the verbs of chapter 1 in the present. Every lemma
 * is a headword of that file letter for letter, and every word-list entry is its full dictionary entry.
 * (2.13.2) Sentence c2-say-13 uses words of the chapter that no question used before: fortūna, et... et.
 */
(function (root) {
  "use strict";

  var PROMPT = "What does it say? Tap the words in order.";
  var ENDING = "Look at the verb’s ending: <b>-t</b> or <b>-nt</b>? One doer or more than one?";

  /** one word of a sentence */
  function W(w, r, lemma, g, en, f, extra) {
    var o = { w: w, r: r, lemma: lemma, g: g, en: en, f: f };
    if (extra) { for (var k in extra) { o[k] = extra[k]; } }
    return o;
  }
  /** a question. T: the right tiles [[t, w]] in order; D: the decoys [[t, w, k, say]]; order: [k, say] */
  function Q(n, words, T, translation, also, D, order, clues, why) {
    var q = { id: "c2-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: PROMPT, words: words };
    q.tiles = T.map(function (x) { return { t: x[0], w: x[1] }; });
    q.translation = translation;
    if (also) { q.also = also; }
    q.decoys = D.map(function (x) { return { t: x[0], w: x[1], k: x[2], say: x[3] }; });
    q.order = { k: order[0], say: order[1] };
    q.clues = clues;
    q.why = why;
    return q;
  }

  /* the little words */
  var NON = function () { return W("nōn", null, "nōn", "not", "not", "adverb"); };
  var SAEPE = function () { return W("saepe", null, "saepe", "often", "often", "adverb"); };
  var O = function () { return W("Ō", null, "Ō", "O!", "O", "interjection"); };

  var QUESTIONS = [
    /* 1 to 3: one doer or more than one */
    Q(1,
      [W("Puella", "nom", "puella", "girl", "the girl", "nom. sg."),
        W("poētās", "acc", "poēta", "poet", "the poets", "acc. pl."),
        W("laudat", "verb", "laudō", "praise", "praises", "3rd sg. pres.", { after: "." })],
      [["the girl", 0], ["praises", 2], ["the poets", 1]],
      "The girl praises the poets.",
      null,
      [["the girls", 0, "number", "That is more than one girl. <i>Laudat</i> ends in <b>-t</b>: one doer, and <i>Puella</i> is one girl."],
        ["praise", 2, "number", "<i>Laudat</i> ends in <b>-t</b>: one doer, so “praises”. “Praise” would be <i>laudant</i>."],
        ["the poet", 1, "noun-number", "<i>Poētās</i> ends in <b>-ās</b>: more than one poet. One poet would be <i>poētam</i>."]],
      ["who-whom", "<i>Poētās</i> ends in <b>-ās</b>: the poets get the praise. The one who praises is <i>Puella</i>."],
      [{ say: ENDING, eliminates: "number" },
        { say: "<i>Poētās</i> ends in <b>-ās</b>: one poet or more?" }],
      "<i>Laudat</i> ends in <b>-t</b>: one doer, <i>Puella</i>, the girl. <i>Poētās</i> ends in <b>-ās</b>: more than one poet."),

    Q(2,
      [W("Poētae", "nom", "poēta", "poet", "the poets", "nom. pl."),
        W("pecūniam", "acc", "pecūnia", "money", "money", "acc. sg."), NON(),
        W("amant", "verb", "amō", "love, like", "(they) love", "3rd pl. pres.", { after: "." })],
      [["the poets", 0], ["do not love", [2, 3]], ["money", 1]],
      "The poets do not love money.",
      null,
      [["the poet", 0, "number", "That is one poet. <i>Amant</i> ends in <b>-nt</b>: more than one, so <i>Poētae</i> is “the poets”."],
        ["love", [2, 3], "not", "<i>Nōn</i> stands right before <i>amant</i>: “do not love”."]],
      ["order", "Start with the doers, <i>Poētae</i>, and their verb, <i>nōn amant</i>. Then what they do not love."],
      [{ say: ENDING, eliminates: "number" },
        { say: "Find the little word right before <i>amant</i>." }],
      "<i>Amant</i> ends in <b>-nt</b>: more than one, so <i>Poētae</i> is “the poets”. <i>Nōn</i> says “not”."),

    Q(3,
      [W("Nautam", "acc", "nauta", "sailor", "the sailor", "acc. sg."),
        W("poēta", "nom", "poēta", "poet", "the poet", "nom. sg."),
        W("videt", "verb", "videō", "see", "sees", "3rd sg. pres.", { after: "." })],
      [["the poet", 1], ["sees", 2], ["the sailor", 0]],
      "The poet sees the sailor.",
      null,
      [["the poets", 1, "number", "That is more than one poet. <i>Videt</i> ends in <b>-t</b>: one doer, and <i>poēta</i> is one poet."],
        ["see", 2, "number", "<i>Videt</i> ends in <b>-t</b>: one doer, so “sees”. “See” would be <i>vident</i>."],
        ["the sailors", 0, "noun-number", "<i>Nautam</i> ends in <b>-am</b>: one sailor. More than one would be <i>nautās</i>."]],
      ["who-whom", "<i>Nautam</i> ends in <b>-am</b>: the sailor is the one seen. The one who sees is <i>poēta</i>."],
      [{ say: ENDING, eliminates: "number" },
        { say: "<i>Nautam</i> comes first, but it ends in <b>-am</b>. Does the sailor see, or get seen?" }],
      "<i>Videt</i> ends in <b>-t</b>: one doer, <i>poēta</i>, the poet. <i>Nautam</i>, with <b>-am</b>, is seen."),

    /* Ō: the one spoken to */
    Q(4,
      [O(), W("nautae", "voc", "nauta", "sailor", "sailors", "voc. pl.", { after: "," }),
        W("portās", "acc", "porta", "gate", "gates", "acc. pl."),
        W("patriae", "gen", "patria", "country, fatherland", "the country’s", "gen. sg."),
        W("servātis", "verb", "servō", "guard, save", "you (pl.) guard", "2nd pl. pres.", { after: "." })],
      [["O sailors", [0, 1]], ["you (pl.) guard", 4], ["the country’s", 3], ["gates", 2]],
      "O sailors, you (pl.) guard the country’s gates.",
      ["You (pl.) guard the country’s gates, O sailors."],
      [["the sailors", 1, "address", "<i>Ō nautae</i> calls to the sailors: they are spoken to, not talked about. The verb says “you (pl.)”."],
        ["they guard", 4, "person", "<i>Servātis</i> ends in <b>-tis</b>: “you (pl.) guard”. “They guard” would be <i>servant</i>, with <b>-nt</b>."],
        ["gate", 2, "noun-number", "<i>Portās</i> ends in <b>-ās</b>: more than one gate. One gate would be <i>portam</i>."]],
      ["order", "Start with the call, <i>Ō nautae</i>. Then “you (pl.) guard”, then whose gates."],
      [{ say: "Look at the verb’s ending: <b>-tis</b>. Who is that?", eliminates: "person" },
        { say: "<i>Ō</i> calls out to someone. Who is spoken to?" }],
      "<i>Ō nautae</i> calls to the sailors, and <i>servātis</i> is “you (pl.) guard”. <i>Patriae</i> says whose gates."),

    /* whose: the genitive */
    Q(5,
      [W("Puella", "nom", "puella", "girl", "the girl", "nom. sg."),
        W("rosās", "acc", "rosa", "rose", "the roses", "acc. pl."),
        W("poētārum", "gen", "poēta", "poet", "of the poets", "gen. pl."),
        W("servat", "verb", "servō", "keep, save", "keeps", "3rd sg. pres.", { after: "." })],
      [["the girl", 0], ["keeps", 3], ["the roses", 1], ["of the poets", 2]],
      "The girl keeps the roses of the poets.",
      null,
      [["to the poets", 2, "whose", "<i>Poētārum</i> ends in <b>-ārum</b>: “of the poets”, whose roses. “To the poets” would be <i>poētīs</i>."],
        ["the girls", 0, "number", "That is more than one girl. <i>Servat</i> ends in <b>-t</b>: one doer, <i>Puella</i>."],
        ["keep", 3, "number", "<i>Servat</i> ends in <b>-t</b>: one doer, so “keeps”. “Keep” would be <i>servant</i>."]],
      ["order", "Start with the doer, <i>Puella</i>, and <i>servat</i>. Then the roses, then whose they are."],
      [{ say: ENDING, eliminates: "number" },
        { say: "<i>Poētārum</i> ends in <b>-ārum</b>. What does that ending say?" }],
      "<i>Servat</i> ends in <b>-t</b>: one girl, <i>Puella</i>. <i>Poētārum</i>, with <b>-ārum</b>, says whose roses: the poets’."),

    Q(6,
      [W("Nauta", "nom", "nauta", "sailor", "the sailor", "nom. sg."),
        W("sententiam", "acc", "sententia", "opinion, thought", "the opinion", "acc. sg."),
        W("puellae", "gen", "puella", "girl", "of the girl", "gen. sg."),
        W("laudat", "verb", "laudō", "praise", "praises", "3rd sg. pres.", { after: "." })],
      [["the sailor", 0], ["praises", 3], ["the opinion", 1], ["of the girl", 2]],
      "The sailor praises the opinion of the girl.",
      null,
      [["of the girls", 2, "noun-number", "“Of the girls” would be <i>puellārum</i>. Here <i>puellae</i> is “of the girl”, just one."],
        ["to the girl", 2, "whose", "<i>Puellae</i> can be “to the girl”, but here it stands by <i>sententiam</i> and says whose opinion: of the girl."]],
      ["order", "Start with the doer, <i>Nauta</i>, and <i>laudat</i>. Then the opinion, then whose it is."],
      [{ say: "Look at the verb’s ending: <b>-t</b>. Which word is its one doer?" },
        { say: "<i>Puellae</i> stands next to <i>sententiam</i>: whose opinion? One girl or more?", eliminates: "whose" }],
      "<i>Laudat</i> ends in <b>-t</b>: one doer, <i>Nauta</i>. <i>Puellae</i> is not the subject here: it says whose opinion."),

    /* to whom: the dative */
    Q(7,
      [W("Rosās", "acc", "rosa", "rose", "roses", "acc. pl."),
        W("puellīs", "dat", "puella", "girl", "to the girls", "dat. pl."),
        W("datis", "verb", "dō", "give", "you (pl.) give", "2nd pl. pres.", { after: "." })],
      [["you (pl.) give", 2], ["roses", 0], ["to the girls", 1]],
      "You (pl.) give roses to the girls.",
      null,
      [["of the girls", 1, "to-whom", "<i>Puellīs</i> ends in <b>-īs</b>: “to the girls”. “Of the girls” would be <i>puellārum</i>."],
        ["you (sg.) give", 2, "number", "<i>Datis</i> ends in <b>-tis</b>: more than one, “you (pl.)”. One person would be <i>dās</i>."],
        ["a rose", 0, "noun-number", "<i>Rosās</i> ends in <b>-ās</b>: more than one rose. One rose would be <i>rosam</i>."]],
      ["order", "Say who gives first: <i>datis</i>, “you (pl.) give”. Then what is given, <i>Rosās</i>, then to whom."],
      [{ say: "Look at the verb’s ending: <b>-tis</b>. One person or more than one?", eliminates: "number" },
        { say: "<i>Puellīs</i> ends in <b>-īs</b>. Does that say whose, or to whom?" }],
      "<i>Datis</i> ends in <b>-tis</b>: “you (pl.) give”. <i>Puellīs</i>, with <b>-īs</b>, gets the roses: to the girls."),

    Q(8,
      [W("Puella", "nom", "puella", "girl", "the girl", "nom. sg."),
        W("multam", "acc", "multus", "much, many", "much", "acc. sg.", { of: 2 }),
        W("pecūniam", "acc", "pecūnia", "money", "money", "acc. sg."),
        W("nautīs", "dat", "nauta", "sailor", "to the sailors", "dat. pl."),
        W("dat", "verb", "dō", "give", "gives", "3rd sg. pres.", { after: "." })],
      [["the girl", 0], ["gives", 4], ["much money", [1, 2]], ["to the sailors", 3]],
      "The girl gives much money to the sailors.",
      null,
      [["to many sailors", 3, "describes", "<i>Multam</i> ends in <b>-am</b>, like <i>pecūniam</i>: much money. Many sailors would be <i>multīs nautīs</i>."],
        ["money", 2, "describes", "<i>Multam</i> goes with <i>pecūniam</i>: both end in <b>-am</b>. So it is “much money”."],
        ["of the sailors", 3, "to-whom", "<i>Nautīs</i> ends in <b>-īs</b>: the sailors get the money. “Of the sailors” would be <i>nautārum</i>."]],
      ["order", "Start with the giver, <i>Puella</i>, and <i>dat</i>. Then what she gives, then to whom."],
      [{ say: "Look at the verb’s ending: <b>-t</b>. One giver: which word is it?" },
        { say: "<i>Multam</i> ends in <b>-am</b>. Which noun ends the same way?", eliminates: "describes" }],
      "<i>Dat</i> ends in <b>-t</b>: one giver, <i>Puella</i>. <i>Multam</i> goes with <i>pecūniam</i>, and <i>nautīs</i> gets it."),

    /* describing words: which noun? */
    Q(9,
      [W("Poēta", "nom", "poēta", "poet", "the poet", "nom. sg."),
        W("fōrmam", "acc", "fōrma", "beauty, shape", "the beauty", "acc. sg."),
        W("portārum", "gen", "porta", "gate", "of the gates", "gen. pl."),
        W("antīquārum", "gen", "antīquus", "ancient", "old", "gen. pl.", { of: 2 }),
        W("laudat", "verb", "laudō", "praise", "praises", "3rd sg. pres.", { after: "." })],
      [["the poet", 0], ["praises", 4], ["the beauty", 1], ["of the old gates", [2, 3]]],
      "The poet praises the beauty of the old gates.",
      null,
      [["the old beauty", 1, "describes", "<i>Antīquārum</i> matches <i>portārum</i>, not <i>fōrmam</i>. Old beauty would be <i>fōrmam antīquam</i>."],
        ["of the gates", 2, "describes", "<i>Antīquārum</i> ends in <b>-ārum</b>, like <i>portārum</i>: it is the gates that are old."],
        ["praise", 4, "number", "<i>Laudat</i> ends in <b>-t</b>: one doer, the poet, so “praises”. “Praise” would be <i>laudant</i>."]],
      ["order", "Start with the doer, <i>Poēta</i>, and <i>laudat</i>. Then the beauty, then whose beauty."],
      [{ say: "Look at the verb’s ending: <b>-t</b> or <b>-nt</b>? One doer or more than one?", eliminates: "number" },
        { say: "<i>Antīquārum</i> ends like which noun: <i>fōrmam</i> or <i>portārum</i>?" }],
      "<i>Laudat</i> ends in <b>-t</b>: the poet praises. <i>Antīquārum</i> ends like <i>portārum</i>: the old gates."),

    /* the longest: the whole method */
    Q(10,
      [W("Vītam", "acc", "vīta", "life", "life", "acc. sg."),
        W("puella", "nom", "puella", "girl", "the girl", "nom. sg."),
        W("sine", null, "sine", "without", "without", "preposition"),
        W("pecūniā", "abl", "pecūnia", "money", "money", "abl. sg."),
        W("amat", "verb", "amō", "love, like", "loves", "3rd sg. pres.", { after: "." })],
      [["the girl", 1], ["loves", 4], ["life", 0], ["without money", [2, 3]]],
      "The girl loves life without money.",
      ["Without money the girl loves life.", "The girl without money loves life."],
      [["with money", [2, 3], "preposition", "<i>Sine</i> means “without”: <i>sine pecūniā</i>, without money."],
        ["the girls", 1, "number", "That is more than one girl. <i>Amat</i> ends in <b>-t</b>: one doer, so <i>puella</i> is “the girl”."],
        ["love", 4, "number", "<i>Amat</i> ends in <b>-t</b>: one doer, so “loves”. “Love” would be <i>amant</i>."]],
      ["who-whom", "<i>Vītam</i> ends in <b>-am</b>: life is what is loved. The one who loves matches <b>-t</b>: <i>puella</i>."],
      [{ say: "Look at the verb’s ending: <b>-t</b>. Which word can be its subject?", eliminates: "number" },
        { say: "What does <i>sine</i> mean?" }],
      "<i>Amat</i> ends in <b>-t</b>: <i>puella</i>, the girl, does the loving. <i>Vītam</i> is what she loves, <i>sine pecūniā</i>."),

    Q(11,
      [W("Poētae", "nom", "poēta", "poet", "the poets", "nom. pl."),
        W("puellam", "acc", "puella", "girl", "the girl", "acc. sg."),
        W("sine", null, "sine", "without", "without", "preposition"),
        W("īrā", "abl", "īra", "anger", "anger", "abl. sg."),
        W("monent", "verb", "moneō", "warn", "(they) warn", "3rd pl. pres.", { after: "." })],
      [["the poets", 0], ["warn", 4], ["the girl", 1], ["without anger", [2, 3]]],
      "The poets warn the girl without anger.",
      ["Without anger the poets warn the girl."],
      [["the poet", 0, "number", "That is one poet. <i>Monent</i> ends in <b>-nt</b>: more than one, so <i>Poētae</i> is “the poets”."],
        ["warns", 4, "number", "<i>Monent</i> ends in <b>-nt</b>: more than one, so “warn”. “Warns” would be <i>monet</i>."],
        ["with anger", [2, 3], "preposition", "<i>Sine</i> means “without”: <i>sine īrā</i>, without anger."]],
      ["who-whom", "<i>Puellam</i> ends in <b>-am</b>: the girl gets the warning. The ones who warn are <i>Poētae</i>."],
      [{ say: ENDING, eliminates: "number" },
        { say: "<i>Puellam</i> ends in <b>-am</b>. Does the girl warn, or get warned?" }],
      "<i>Monent</i> ends in <b>-nt</b>: <i>Poētae</i>, the poets, warn. <i>Puellam</i> gets the warning, <i>sine īrā</i>."),

    /* the longest: someone spoken to, and a describing word */
    Q(12,
      [O(), W("puella", "voc", "puella", "girl", "girl", "voc. sg.", { after: "," }),
        W("poētae", "nom", "poēta", "poet", "the poets", "nom. pl."),
        W("fāmam", "acc", "fāma", "fame, reputation", "fame", "acc. sg."),
        W("tuam", "acc", "tuus", "your", "your", "acc. sg.", { of: 3 }),
        W("laudant", "verb", "laudō", "praise", "(they) praise", "3rd pl. pres.", { after: "." })],
      [["O girl", [0, 1]], ["the poets", 2], ["praise", 5], ["your fame", [3, 4]]],
      "O girl, the poets praise your fame.",
      ["The poets praise your fame, O girl."],
      [["the girl", 1, "address", "<i>Ō puella</i> calls to the girl: she is spoken to. The ones who praise are <i>poētae</i>, with <b>-nt</b>."],
        ["the poet", 2, "number", "That is one poet. <i>Laudant</i> ends in <b>-nt</b>: more than one, so <i>poētae</i> is “the poets”."],
        ["praises", 5, "number", "<i>Laudant</i> ends in <b>-nt</b>: more than one, so “praise”. “Praises” would be <i>laudat</i>."]],
      ["order", "Start with the call, <i>Ō puella</i>. Then the doers, <i>poētae</i>, and <i>laudant</i>, then your fame."],
      [{ say: ENDING, eliminates: "number" },
        { say: "<i>Ō</i> calls out to someone. Who is spoken to, and who does the praising?" }],
      "<i>Ō puella</i> calls to the girl. <i>Laudant</i> ends in <b>-nt</b>: <i>poētae</i>, the poets, praise. <i>Tuam</i> goes with <i>fāmam</i>."),

    /* et ... et: both ... and */
    Q(13,
      [W("Fortūna", "nom", "fortūna", "fortune, luck", "fortune", "nom. sg."),
        W("et", null, "et... et", "both... and", "both", "conjunction"),
        W("nautās", "acc", "nauta", "sailor", "sailors", "acc. pl."),
        W("et", null, "et... et", "both... and", "and", "conjunction"),
        W("poētās", "acc", "poēta", "poet", "poets", "acc. pl."),
        W("servat", "verb", "servō", "save, keep", "saves", "3rd sg. pres.", { after: "." })],
      [["fortune", 0], ["saves", 5], ["both", 1], ["sailors", 2], ["and", 3], ["poets", 4]],
      "Fortune saves both sailors and poets.",
      ["Fortune saves both poets and sailors."],
      [["save", 5, "number", "<i>Servat</i> ends in <b>-t</b>: one doer, so “saves”. “Save” would be <i>servant</i>, with <b>-nt</b>."],
        ["sailor", 2, "noun-number", "<i>Nautās</i> ends in <b>-ās</b>: more than one sailor. One sailor would be <i>nautam</i>."],
        ["poet", 4, "noun-number", "<i>Poētās</i> ends in <b>-ās</b>: more than one poet. One poet would be <i>poētam</i>."]],
      ["who-whom", "<i>Nautās</i> and <i>poētās</i> end in <b>-ās</b>: they get saved. The one who saves is <i>Fortūna</i>."],
      [{ say: ENDING, eliminates: "number" },
        { say: "<i>Et</i> stands twice: before <i>nautās</i> and before <i>poētās</i>. What do the two together say?" }],
      "<i>Servat</i> ends in <b>-t</b>: one doer, <i>Fortūna</i>, fortune. When <i>et</i> stands twice, <i>et … et</i> means “both … and”: <b>both sailors and poets</b>.")
  ];

  var FILES = [
    {
      id: "c2-say", n: 6, title: "Say It in English",
      blurb: "Read the Latin and build the English: who, how many, whose, to whom.",
      briefing: [
        { mood: "wave",
          say: "A sentence in Latin, like your homework, and English words to build it with. Some of the words are traps. Your class’s “you all” is my “you (pl.)”." },
        { mood: "point", show: "recap",
          say: "My method: the verb first, then the subject that matches it, then the rest: whose, to whom, and which noun each describing word goes with." },
        { mood: "think",
          say: "<i>Puella</i> is one girl. <i>Puellae</i> can be more than one. The verb settles it: <b>-t</b> or <b>-nt</b>." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "Its ending: who and how many? -t one, -nt more than one." },
          { k: "nom", text: "The subject matches the verb: puella with -t, puellae with -nt." },
          { k: "acc", text: "Then what gets the action, then whose and to whom." }
        ]
      },
      questions: QUESTIONS
    }
  ];

  (root.CD_MORE = root.CD_MORE || {})["2t"] = {
    chapter: 2,
    grade: 6,
    /* the three steps of this file's own method */
    method: [
      { title: "Read the verb", text: "Its ending tells who and how many: -t one (he / she / it), -nt more than one (they)." },
      { title: "Find the subject", text: "The subject is nominative and matches it: puella with -t, puellae with -nt. Then what gets the action." },
      { title: "Say it in English", text: "Then whose and to whom. Say it in plain English: who, does what, to whom." }
    ],
    /* the entries the word list of chapter 2 lacks; the game joins them to that list, group by group */
    wordList: {
      groups: [
        { title: "Nouns (first declension)", items: [
          { la: "fortūna, fortūnae", note: "f.", en: "fortune, luck" }
        ] },
        { title: "More verbs", items: [
          { la: "moneō, monēre, monuī, monitum", en: "to remind, to advise, to warn" },
          { la: "vocō, vocāre, vocāvī, vocātum", en: "to call, to summon" }
        ] },
        { title: "Other words", items: [
          { la: "antīquus, antīqua, antīquum", en: "ancient, old-time" },
          { la: "et", en: "and; even" },
          { la: "et... et", en: "both... and" },
          { la: "meus, mea, meum", en: "my" },
          { la: "multus, multa, multum", en: "much, many" },
          { la: "nōn", en: "not" },
          { la: "sed", en: "but" },
          { la: "tuus, tua, tuum", en: "your" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
