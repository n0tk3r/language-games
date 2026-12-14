/*!
 * Case Detective: “Say It in Latin” for Wheelock's chapter 1 (6th grade, Latin IA), add-on "1l".
 *
 * This file is DATA ONLY. It sets window.CD_MORE["1l"] and has no other effect. The game loads it with the
 * files of chapter 1 (js/units/ch01.js; chapter 1's entry in js/courses.js names it in more, after
 * js/units/ch01s.js and js/units/ch01t.js) and adds its file after them, before the chapter's drills.
 *
 * Strings named say / why / usual may contain the inline tags <b>, <i> and <u> only. Everything else is plain
 * text: the title and blurb, recap items, the English (translation), the method, a word's g, en and f, and the
 * decoys' t and f.
 *
 * Shape:
 * CD_MORE["1l"] = {
 *   chapter: 1, grade: 6,
 *   method: [{ title, text }] x3,        // the method of the file below
 *   files: [
 *     c1-lat  Say It in Latin: a short English sentence, like the class's quizzes, and a tray of Latin word
 *             tiles. The child taps the tiles in order to build the Latin; some tiles are traps.
 *   ]
 * }
 *
 * A question is a 'sentence' question with kind "translate" and to "la":
 *   { id, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt,
 *     translation,                                  // the English the child puts into Latin
 *     words: [{ w, r, lemma, g, en, f, after? }],   // the right Latin in its usual order: each word is a tile;
 *                                                   // en: its meaning here; f: its form (shown after the answer)
 *     decoys: [{ t, w, f, k, say }],                // a wrong Latin tile: the form, the word it stands in for,
 *                                                   // its own form, the slip, what the Inspector says
 *     order?: { k, say },                           // what he says when the right words break the order rule
 *     usual?,                                       // why Romans would usually say it in the order of words
 *     clues: [{ say, eliminates? }] x2, why }
 *
 * Every order of the right words is right, except that nōn stands right before its verb, sī starts its part,
 * which stays whole, and quid starts its question. Slip tags (k): number (one or more than one), person (I,
 * you, he / she / it, we, they), command (an order or a statement), infinitive (“to ...” not the -re form, or
 * the -re form for the main verb); order lines: not (nōn away from its verb), if (the sī part broken up),
 * order (quid not first).
 *
 * Words: chapter 1 of the vocabulary file only (its verbs in the present, the infinitive and the imperative;
 * mē, quid, nihil, nōn, saepe, sī). Every lemma and every decoy is a form of that file, letter for letter.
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
  /** a question. D: the decoys [[t, w, f, k, say]]; order: [k, say] or null; usual: a line or null */
  function Q(n, english, words, D, order, usual, clues, why) {
    var q = { id: "c1-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: PROMPT,
      translation: english, words: words };
    q.decoys = D.map(function (x) { return { t: x[0], w: x[1], f: x[2], k: x[3], say: x[4] }; });
    if (order) { q.order = { k: order[0], say: order[1] }; }
    if (usual) { q.usual = usual; }
    q.clues = clues;
    q.why = why;
    return q;
  }

  /* the little words of chapter 1 */
  function ME(cap, after) { return W(cap ? "Mē" : "mē", "acc", "mē", "me", "me", "acc. sg.", after ? { after: after } : null); }
  function NON(cap) { return W(cap ? "Nōn" : "nōn", null, "nōn", "not", "not", "adverb"); }
  function SAEPE(cap) { return W(cap ? "Saepe" : "saepe", null, "saepe", "often", "often", "adverb"); }
  function SI(cap) { return W(cap ? "Sī" : "sī", null, "sī", "if", "if", "conjunction"); }

  var LAST = "Romans usually put the verb last: ";

  var QUESTIONS = [
    /* 1 to 3: one verb; which ending? */
    Q(1, "You (sg.) praise me.",
      [ME(true), W("laudās", "verb", "laudō", "praise", "you (sg.) praise", "2nd sg. pres.", { after: "." })],
      [["laudātis", 1, "2nd pl. pres.", "number", "“You (sg.)” is one person: <b>-s</b>, <i>laudās</i>. <b>-tis</b> is “you (pl.)”."],
        ["laudat", 1, "3rd sg. pres.", "person", "<i>Laudat</i> is “he / she / it praises”. “You (sg.)” takes <b>-s</b>: <i>laudās</i>."]],
      null,
      LAST + "<i>mē laudās</i>.",
      [{ say: "“You (sg.)”: which ending says one person spoken to?", eliminates: "person" },
        { say: "One person or more than one? More than one would take <b>-tis</b>." }],
      "“You (sg.)” takes <b>-s</b>: <i>laudās</i>. “Me” is <i>mē</i>."),

    Q(2, "They do not warn me.",
      [ME(true), NON(), W("monent", "verb", "moneō", "warn", "they warn", "3rd pl. pres.", { after: "." })],
      [["monet", 2, "3rd sg. pres.", "number", "<i>Monet</i> is one person warning. “They” are more than one: <b>-nt</b>, <i>monent</i>."],
        ["monētis", 2, "2nd pl. pres.", "person", "<i>Monētis</i> is “you (pl.) warn”. “They” take <b>-nt</b>: <i>monent</i>."]],
      ["not", "<i>Nōn</i> goes right before the word it says “not” to: <i>nōn monent</i>."],
      LAST + "<i>mē nōn monent</i>.",
      [{ say: "“They”: which ending is that?", eliminates: "person" },
        { say: "Where does <i>nōn</i> go: right before which word?" }],
      "“They” take <b>-nt</b>: <i>monent</i>. <i>Nōn</i> stands right before it, and “me” is <i>mē</i>."),

    Q(3, "You (pl.) call me.",
      [ME(true), W("vocātis", "verb", "vocō", "call", "you (pl.) call", "2nd pl. pres.", { after: "." })],
      [["vocāte", 1, "imperative pl.", "command", "<i>Vocāte</i> is an order, “call (pl.)!”. “You (pl.) call” says what you do: <i>vocātis</i>."],
        ["vocās", 1, "2nd sg. pres.", "number", "<i>Vocās</i> is one person calling. “You (pl.)” are more than one: <b>-tis</b>, <i>vocātis</i>."]],
      null,
      LAST + "<i>mē vocātis</i>.",
      [{ say: "An order, or what you do? Which ending says “you (pl.)”?", eliminates: "command" },
        { say: "One person or more than one? One would take <b>-s</b>." }],
      "“You (pl.) call” says what you do: <b>-tis</b>, <i>vocātis</i>. “Me” is <i>mē</i>."),

    Q(4, "We often make mistakes.",
      [SAEPE(true), W("errāmus", "verb", "errō", "make a mistake", "we make mistakes", "1st pl. pres.", { after: "." })],
      [["errō", 1, "1st sg. pres.", "number", "<i>Errō</i> is “I make mistakes”, just one. “We” take <b>-mus</b>: <i>errāmus</i>."],
        ["errant", 1, "3rd pl. pres.", "person", "<i>Errant</i> is “they make mistakes”. “We” take <b>-mus</b>: <i>errāmus</i>."]],
      null,
      LAST + "<i>saepe errāmus</i>.",
      [{ say: "“We”: which ending is that?", eliminates: "person" },
        { say: "“We” is more than one. One would be “I”, with <b>-ō</b>." }],
      "“We” take <b>-mus</b>: <i>errāmus</i>. “Often” is <i>saepe</i>."),

    /* orders and statements */
    Q(5, "You (sg.) often see me.",
      [ME(true), SAEPE(), W("vidēs", "verb", "videō", "see", "you (sg.) see", "2nd sg. pres.", { after: "." })],
      [["vidē", 2, "imperative sg.", "command", "<i>Vidē</i> is an order, “see (sg.)!”. “You (sg.) see” says what you do: <i>vidēs</i>, with <b>-s</b>."],
        ["vidētis", 2, "2nd pl. pres.", "number", "<i>Vidētis</i> is “you (pl.) see”, more than one. “You (sg.)” takes <b>-s</b>: <i>vidēs</i>."]],
      null,
      LAST + "<i>mē saepe vidēs</i>.",
      [{ say: "An order, or what you do? Which ending says “you (sg.)”?", eliminates: "command" },
        { say: "One person or more than one? More than one would take <b>-tis</b>." }],
      "“You (sg.) see” takes <b>-s</b>: <i>vidēs</i>. “Me” is <i>mē</i>, “often” <i>saepe</i>."),

    /* the infinitive: “to ...” is -re */
    Q(6, "You (sg.) ought to praise me.",
      [ME(true), W("laudāre", "verb", "laudō", "praise", "to praise", "infinitive"),
        W("dēbēs", "verb", "dēbeō", "ought", "you (sg.) ought", "2nd sg. pres.", { after: "." })],
      [["laudās", 1, "2nd sg. pres.", "infinitive", "<i>Laudās</i> is “you (sg.) praise”. <i>Dēbēs</i> needs the infinitive, “to praise”: <i>laudāre</i>, with <b>-re</b>."],
        ["dēbētis", 2, "2nd pl. pres.", "number", "“You (sg.)” is one person: <i>dēbēs</i>, with <b>-s</b>. <b>-tis</b> is “you (pl.)”."]],
      null,
      LAST + "<i>mē laudāre dēbēs</i>.",
      [{ say: "“Ought” is the verb with the person ending. Which ending says “you (sg.)”?", eliminates: "number" },
        { say: "“To praise”: which ending says “to”?" }],
      "“You (sg.) ought” is <i>dēbēs</i>. “To praise” is the infinitive, <i>laudāre</i>."),

    Q(7, "You (pl.) ought not to warn me.",
      [ME(true), W("monēre", "verb", "moneō", "warn", "to warn", "infinitive"), NON(),
        W("dēbētis", "verb", "dēbeō", "ought", "you (pl.) ought", "2nd pl. pres.", { after: "." })],
      [["monētis", 1, "2nd pl. pres.", "infinitive", "<i>Monētis</i> is “you (pl.) warn”. <i>Dēbētis</i> needs the infinitive, “to warn”: <i>monēre</i>, with <b>-re</b>."],
        ["dēbēs", 3, "2nd sg. pres.", "number", "“You (pl.)” is more than one: <i>dēbētis</i>, with <b>-tis</b>. <b>-s</b> is “you (sg.)”."]],
      ["not", "<i>Nōn</i> goes right before the word it says “not” to: <i>nōn dēbētis</i>."],
      LAST + "<i>nōn dēbētis</i>.",
      [{ say: "“You (pl.)”: which ending goes on the verb <i>dēbeō</i>?", eliminates: "number" },
        { say: "“To warn”: which ending says “to”?" }],
      "“You (pl.) ought not” is <i>nōn dēbētis</i>. “To warn” is the infinitive, <i>monēre</i>."),

    /* quid and nihil */
    Q(8, "What do you (pl.) keep?",
      [W("Quid", "acc", "quid", "what", "what", "acc. sg."),
        W("servātis", "verb", "servō", "keep, save", "do you (pl.) keep", "2nd pl. pres.", { after: "?" })],
      [["servās", 1, "2nd sg. pres.", "number", "“You (pl.)” is more than one: <b>-tis</b>, <i>servātis</i>. <i>Servās</i> is one person."],
        ["servant", 1, "3rd pl. pres.", "person", "<i>Servant</i> is “they keep”. “You (pl.)” take <b>-tis</b>: <i>servātis</i>."],
        ["servāte", 1, "imperative pl.", "command", "<i>Servāte</i> is an order, “keep (pl.)!”. A question about what you do takes <b>-tis</b>: <i>servātis</i>."]],
      ["order", "<i>Quid</i> starts its question: <i>Quid servātis?</i>"],
      null,
      [{ say: "“You (pl.)”: which ending goes on the verb?", eliminates: "person" },
        { say: "A question about what you do, or an order? And which word starts the question?" }],
      "“You (pl.) keep” takes <b>-tis</b>: <i>servātis</i>. “What” is <i>Quid</i>, and it starts the question."),

    /* an order to one, with sī */
    Q(9, "If you (sg.) see nothing, think (sg.)!",
      [SI(true), W("nihil", "acc", "nihil", "nothing", "nothing", "acc. sg."),
        W("vidēs", "verb", "videō", "see", "you (sg.) see", "2nd sg. pres.", { after: "," }),
        W("cōgitā", "verb", "cōgitō", "think", "think (sg.)", "imperative sg.", { after: "!" })],
      [["cōgitās", 3, "2nd sg. pres.", "command", "<i>Cōgitās</i> says that you (sg.) think. “Think (sg.)!” is an order: <i>cōgitā</i>, with no ending."],
        ["cōgitāte", 3, "imperative pl.", "number", "<i>Cōgitāte</i> is an order to more than one. “(sg.)” is one person: <i>cōgitā</i>."],
        ["videt", 2, "3rd sg. pres.", "person", "<i>Videt</i> is “he / she / it sees”. “You (sg.)” takes <b>-s</b>: <i>vidēs</i>."]],
      ["if", "<i>Sī</i> starts its part, and the part stays together: <i>sī nihil vidēs</i>."],
      "Romans often put the <i>sī</i> part first, as the English does.",
      [{ say: "“Think (sg.)!” is an order to one person. Which ending does it take?", eliminates: "command" },
        { say: "“You (sg.) see”: which ending is that?" }],
      "An order to one: <i>cōgitā</i>, with no ending. “If you (sg.) see nothing”: <i>sī nihil vidēs</i>."),

    /* dēbeō without an infinitive: “owe” */
    Q(10, "I owe nothing.",
      [W("Nihil", "acc", "nihil", "nothing", "nothing", "acc. sg."),
        W("dēbeō", "verb", "dēbeō", "owe", "I owe", "1st sg. pres.", { after: "." })],
      [["dēbēre", 1, "infinitive", "infinitive", "<i>Dēbēre</i> is “to owe”. “I owe” takes the person ending <b>-ō</b>: <i>dēbeō</i>."],
        ["dēbēmus", 1, "1st pl. pres.", "number", "<i>Dēbēmus</i> is “we owe”, more than one. “I” takes <b>-ō</b>: <i>dēbeō</i>."],
        ["dēbet", 1, "3rd sg. pres.", "person", "<i>Dēbet</i> is “he / she / it owes”. “I” takes <b>-ō</b>: <i>dēbeō</i>."]],
      null,
      LAST + "<i>nihil dēbeō</i>.",
      [{ say: "“I”: which ending goes on the verb?", eliminates: "person" },
        { say: "“I owe” or “to owe”: which one has a person ending?" }],
      "“I owe” takes <b>-ō</b>: <i>dēbeō</i>. “Nothing” is <i>nihil</i>."),

    /* the longest: two verbs */
    Q(11, "If they call, warn (pl.) me!",
      [SI(true), W("vocant", "verb", "vocō", "call", "they call", "3rd pl. pres.", { after: "," }), ME(),
        W("monēte", "verb", "moneō", "warn", "warn (pl.)", "imperative pl.", { after: "!" })],
      [["monētis", 3, "2nd pl. pres.", "command", "<i>Monētis</i> says that you (pl.) warn. “Warn (pl.)!” is an order: <i>monēte</i>, with <b>-te</b>."],
        ["monē", 3, "imperative sg.", "number", "<i>Monē</i> is an order to one. “(pl.)” is more than one: <i>monēte</i>, with <b>-te</b>."],
        ["vocat", 1, "3rd sg. pres.", "number", "<i>Vocat</i> is one person calling. “They” are more than one: <b>-nt</b>, <i>vocant</i>."]],
      ["if", "<i>Sī</i> starts its part, and the part stays together: <i>sī vocant</i>."],
      "Romans often put the <i>sī</i> part first; an order may stand first or last in its part: <i>mē monēte</i>.",
      [{ say: "“Warn (pl.)!” is an order to more than one. Which ending is that?", eliminates: "command" },
        { say: "“They call”: which ending says “they”?" }],
      "An order to more than one: <i>monēte</i>, with <b>-te</b>. “If they call”: <i>sī vocant</i>, with <b>-nt</b>."),

    Q(12, "If they frighten me, I do not think.",
      [SI(true), ME(), W("terrent", "verb", "terreō", "frighten", "they frighten", "3rd pl. pres.", { after: "," }), NON(),
        W("cōgitō", "verb", "cōgitō", "think", "I think", "1st sg. pres.", { after: "." })],
      [["terret", 2, "3rd sg. pres.", "number", "<i>Terret</i> is one person frightening. “They” are more than one: <b>-nt</b>, <i>terrent</i>."],
        ["cōgitāmus", 4, "1st pl. pres.", "number", "<i>Cōgitāmus</i> is “we think”, more than one. “I” takes <b>-ō</b>: <i>cōgitō</i>."],
        ["cōgitās", 4, "2nd sg. pres.", "person", "<i>Cōgitās</i> is “you (sg.) think”. “I” takes <b>-ō</b>: <i>cōgitō</i>."]],
      ["not", "<i>Nōn</i> goes right before <i>cōgitō</i>, and <i>sī</i> starts its part: <i>sī mē terrent</i>."],
      "Romans often put the <i>sī</i> part first, and each verb last in its part: <i>nōn cōgitō</i>.",
      [{ say: "“They” and “I”: which ending goes on each verb?", eliminates: "person" },
        { say: "Which words make the “if” part? Where does <i>nōn</i> stand?" }],
      "“They frighten”: <i>terrent</i>, with <b>-nt</b>. “I do not think”: <i>nōn cōgitō</i>, with <b>-ō</b> for “I”.")
  ];

  var FILES = [
    {
      id: "c1-lat", n: 7, title: "Say It in Latin",
      blurb: "Read the English, like your quiz, and build the Latin: pick each ending.",
      briefing: [
        { mood: "wave",
          say: "Now the other way, as on your quizzes: an English sentence, and Latin words to build it with. Some of the Latin words are traps." },
        { mood: "point", show: "recap",
          say: "My method: who does it, and how many? That gives the verb’s ending. An order has its own form, and “to …” is <b>-re</b>. Your class’s “you all” is my “you (pl.)”." },
        { mood: "think",
          say: "Latin words may move, as long as the endings are right. But <i>nōn</i> stands right before its verb, and <i>sī</i> or <i>quid</i> starts its part." },
        { mood: "search", say: "Let’s write some Latin. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "Who does it? I -ō, you (sg.) -s, he / she / it -t." },
          { k: "verb", text: "More than one: we -mus, you (pl.) -tis, they -nt." },
          { k: "verb", text: "An order: laudā to one, laudāte to more. “To praise” is laudāre." },
          { k: "acc", text: "“Me” is mē. Nōn goes right before its verb." }
        ]
      },
      questions: QUESTIONS
    }
  ];

  (root.CD_MORE = root.CD_MORE || {})["1l"] = {
    chapter: 1,
    grade: 6,
    /* the three steps of this file's own method */
    method: [
      { title: "Who does it?", text: "Find who does it and how many: I -ō, you (sg.) -s, he / she / it -t, we -mus, you (pl.) -tis, they -nt." },
      { title: "Pick the form", text: "An order: no ending to one (laudā), -te to more (laudāte). “To …” is the infinitive, -re. “Me” is mē." },
      { title: "Check the order", text: "Words may move, but nōn stands right before its verb, and sī or quid starts its part." }
    ],
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
