/*!
 * Case Detective: “Say It in English” for Wheelock's chapter 1 (6th grade, Latin IA), add-on "1t".
 *
 * This file is DATA ONLY. It sets window.CD_MORE["1t"] and has no other effect. The game loads it with the
 * files of chapter 1 (js/units/ch01.js; chapter 1's entry in js/courses.js names it in more, after
 * js/units/ch01s.js) and adds its file after them, before the chapter's drills.
 *
 * Strings named say / why may contain the inline tags <b>, <i> and <u> only. Everything else is plain text:
 * the title and blurb, recap items, the tiles' texts, translation, also, the method, and a word's g, en and f.
 *
 * Shape:
 * CD_MORE["1t"] = {
 *   chapter: 1, grade: 6,
 *   method: [{ title, text }] x3,        // the method of the file below
 *   files: [
 *     c1-say  Say It in English: a short Latin sentence, like the class's homework, and a tray of English word
 *             tiles. The child taps the tiles in order to build the English; some tiles are traps.
 *   ]
 * }
 *
 * A question is a 'sentence' question with kind "translate":
 *   { id, type: "sentence", kind: "translate", shuffle: true, prompt,
 *     words: [{ w, r, lemma, g, en, f, after? }],   // g: the dictionary meaning (a tap before the answer);
 *                                                   // en: its meaning in this sentence; f: its form
 *     tiles: [{ t, w }],                            // the right English as tiles, in order; w: the word(s) read
 *     translation,                                  // the tiles in order, with a capital, commas and the mark
 *     also?,                                        // the same tiles in another right order
 *     decoys: [{ t, w, k, say }],                   // a wrong tile: its text, the word it misreads, the slip,
 *                                                   // and what the Inspector says when it is on the line
 *     order: { k, say },                            // what he says when the right tiles are in a wrong order
 *     clues: [{ say, eliminates? }] x2, why }
 *
 * Slip tags (k): number (one or more than one), person (I, you, he / she / it, we, they), command (an order or a
 * statement, or a statement read as an order), infinitive (“to ...”, “ought” left out), not (nōn left out),
 * who-whom (who does it and who gets it swapped; mē read as “I”), if (the “if” put with the wrong half), order
 * (plain English order).
 *
 * Words: chapter 1 of the vocabulary file only (its verbs in the present, the infinitive and the imperative;
 * mē, quid, nihil, nōn, saepe, sī). Every lemma is a headword of that file letter for letter. An order’s English
 * shows how many it is said to, as “you” does: “save (sg.)”, “call (pl.)”.
 */
(function (root) {
  "use strict";

  var PROMPT = "What does it say? Tap the words in order.";

  /** one word of a sentence */
  function W(w, r, lemma, g, en, f, extra) {
    var o = { w: w, r: r, lemma: lemma, g: g, en: en, f: f };
    if (extra) { for (var k in extra) { o[k] = extra[k]; } }
    return o;
  }
  /** a question. T: the right tiles [[t, w]] in order; D: the decoys [[t, w, k, say]]; order: [k, say] */
  function Q(n, words, T, translation, also, D, order, clues, why) {
    var q = { id: "c1-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: PROMPT, words: words };
    q.tiles = T.map(function (x) { return { t: x[0], w: x[1] }; });
    q.translation = translation;
    if (also) { q.also = also; }
    q.decoys = D.map(function (x) { return { t: x[0], w: x[1], k: x[2], say: x[3] }; });
    q.order = { k: order[0], say: order[1] };
    q.clues = clues;
    q.why = why;
    return q;
  }

  /* the little words of chapter 1 */
  function ME(cap) { return W(cap ? "Mē" : "mē", "acc", "mē", "me", "me", "acc. sg."); }
  function NON(cap) { return W(cap ? "Nōn" : "nōn", null, "nōn", "not", "not", "adverb"); }
  function SAEPE(cap) { return W(cap ? "Saepe" : "saepe", null, "saepe", "often", "often", "adverb"); }
  function SI(cap) { return W(cap ? "Sī" : "sī", null, "sī", "if", "if", "conjunction"); }

  var QUESTIONS = [
    /* 1 to 3: one verb; who and how many */
    Q(1,
      [ME(true), SAEPE(), W("vident", "verb", "videō", "see", "they see", "3rd pl. pres.", { after: "." })],
      [["they see", 2], ["me", 0], ["often", 1]],
      "They see me often.",
      ["Often they see me."],
      [["you (pl.) see", 2, "person", "<i>Vident</i> ends in <b>-nt</b>: “they see”. “You (pl.)” would end in <b>-tis</b>: <i>vidētis</i>."],
        ["I", 0, "who-whom", "<i>Mē</i> is “me”, never “I”: it gets the seeing. The ones who see are in the ending <b>-nt</b>."],
        ["see them", 2, "who-whom", "The ending <b>-nt</b> of <i>vident</i> is the ones who see: “they see”. <i>Mē</i> is the one they see."]],
      ["order", "Start with the ones who see: <i>vident</i>, “they see”. Then <i>mē</i>, the one they see."],
      [{ say: "Look at the verb’s ending: <b>-nt</b>. Who is that?", eliminates: "person" },
        { say: "<i>Mē</i> means “me”. Does “me” do the seeing, or get seen?" }],
      "<i>Vident</i> ends in <b>-nt</b>: “they see”. <i>Mē</i> gets the action: “me”."),

    Q(2,
      [ME(true), NON(), W("terrētis", "verb", "terreō", "frighten", "you (pl.) frighten", "2nd pl. pres.", { after: "." })],
      [["you (pl.) do not frighten", [1, 2]], ["me", 0]],
      "You (pl.) do not frighten me.",
      null,
      [["you (sg.) do not frighten", [1, 2], "number", "<b>-tis</b> is more than one: “you (pl.)”. Just one person would be <i>terrēs</i>."],
        ["you (pl.) frighten", [1, 2], "not", "<i>Nōn</i> stands right before <i>terrētis</i>: “you (pl.) do not frighten”."]],
      ["order", "Start with who does it: <i>nōn terrētis</i>, “you (pl.) do not frighten”. Then <i>mē</i>, the one frightened."],
      [{ say: "Look at the verb’s ending: <b>-tis</b>. One person or more than one?", eliminates: "number" },
        { say: "Find the little word right before <i>terrētis</i>." }],
      "<i>Terrētis</i> ends in <b>-tis</b>: “you (pl.) frighten”. <i>Nōn</i> makes it “do not frighten”."),

    Q(3,
      [ME(true), SAEPE(), W("servās", "verb", "servō", "save", "you (sg.) save", "2nd sg. pres.", { after: "." })],
      [["you (sg.) save", 2], ["me", 0], ["often", 1]],
      "You (sg.) save me often.",
      ["Often you (sg.) save me."],
      [["you (pl.) save", 2, "number", "<i>Servās</i> ends in <b>-s</b>: just one person, “you (sg.)”. “You (pl.)” would be <i>servātis</i>."],
        ["I", 0, "who-whom", "<i>Mē</i> is “me”, never “I”: it gets saved. The one who saves is in the ending <b>-s</b>."],
        ["save you (sg.)", 2, "who-whom", "The ending <b>-s</b> of <i>servās</i> is the one who saves: “you (sg.) save”. <i>Mē</i> gets saved."]],
      ["order", "Start with the one who saves: <i>servās</i>, “you (sg.) save”. Then <i>mē</i>, the one saved."],
      [{ say: "Look at the verb, <i>servās</i>. It ends in <b>-s</b>: one person or more than one?", eliminates: "number" },
        { say: "<i>Mē</i> means “me”. Does “me” do the saving, or get saved?" }],
      "<i>Servās</i> ends in <b>-s</b>: one person, “you (sg.) save”. <i>Mē</i> gets saved: “me”."),

    /* quid and nihil; a statement or an order? */
    Q(4,
      [W("Quid", "acc", "quid", "what", "what", "acc. sg."), NON(),
        W("vidēmus", "verb", "videō", "see", "do we see", "1st pl. pres.", { after: "?" })],
      [["what", 0], ["do we not see", [1, 2]]],
      "What do we not see?",
      null,
      [["do I not see", [1, 2], "number", "<i>Vidēmus</i> ends in <b>-mus</b>: “we”, more than one. “I” would be <i>videō</i>, with <b>-ō</b>."],
        ["do they not see", [1, 2], "person", "<i>Vidēmus</i> ends in <b>-mus</b>: “we”. “They” would be <i>vident</i>, with <b>-nt</b>."],
        ["do we see", [1, 2], "not", "<i>Nōn</i> stands right before <i>vidēmus</i>: “do we not see”."]],
      ["order", "An English question starts with “what”: <i>Quid</i>. Then <i>nōn vidēmus</i>, “do we not see”."],
      [{ say: "Look at the verb’s ending: <b>-mus</b>. Who is that?", eliminates: "person" },
        { say: "Find the little word right before <i>vidēmus</i>." }],
      "<i>Vidēmus</i> ends in <b>-mus</b>: “we see”, and <i>nōn</i> says “not”. <i>Quid</i>, “what”, starts the question."),

    Q(5,
      [SAEPE(true), W("nihil", "acc", "nihil", "nothing", "nothing", "acc. sg."),
        W("laudātis", "verb", "laudō", "praise", "you (pl.) praise", "2nd pl. pres.", { after: "." })],
      [["often", 0], ["you (pl.) praise", 2], ["nothing", 1]],
      "Often you (pl.) praise nothing.",
      ["You (pl.) praise nothing often."],
      [["praise (pl.)", 2, "command", "<i>Laudātis</i> ends in <b>-tis</b>: it says what you (pl.) do. An order would end in <b>-te</b>: <i>laudāte</i>."],
        ["you (sg.) praise", 2, "number", "<b>-tis</b> is more than one: “you (pl.)”. Just one person would be <i>laudās</i>."],
        ["they praise", 2, "person", "<i>Laudātis</i> ends in <b>-tis</b>: “you (pl.)”. “They praise” would be <i>laudant</i>, with <b>-nt</b>."]],
      ["order", "Say who does it before what gets the praise: <i>laudātis</i>, “you (pl.) praise”, then <i>nihil</i>."],
      [{ say: "Look at the verb: <b>-tis</b> or <b>-te</b>? A statement, or an order?", eliminates: "command" },
        { say: "<b>-tis</b>: one person or more than one?" }],
      "<i>Laudātis</i> ends in <b>-tis</b>: “you (pl.) praise”, not an order. <i>Nihil</i> gets the praise: “nothing”."),

    /* the infinitive: -re is “to” */
    Q(6,
      [ME(true), W("vocāre", "verb", "vocō", "call", "to call", "infinitive"),
        W("dēbēs", "verb", "dēbeō", "ought, must", "you (sg.) ought", "2nd sg. pres.", { after: "." })],
      [["you (sg.) ought", 2], ["to call", 1], ["me", 0]],
      "You (sg.) ought to call me.",
      null,
      [["you (sg.) call", 1, "infinitive", "<i>Vocāre</i>, with <b>-re</b>, is “to call”. The verb with a person ending is <i>dēbēs</i>, “you (sg.) ought”."],
        ["you (pl.) ought", 2, "number", "<i>Dēbēs</i> ends in <b>-s</b>: one person, “you (sg.)”. “You (pl.)” would be <i>dēbētis</i>."]],
      ["order", "Start with <i>dēbēs</i>, “you (sg.) ought”, then <i>vocāre</i>, “to call”. <i>Mē</i> gets the call."],
      [{ say: "The verb with a person ending is <i>dēbēs</i>. What does it mean?", eliminates: "infinitive" },
        { say: "<i>Dēbēs</i> ends in <b>-s</b>. One person or more than one?" }],
      "<i>Dēbēs</i> ends in <b>-s</b>: “you (sg.) ought”. <i>Vocāre</i> ends in <b>-re</b>: “to call”."),

    Q(7,
      [W("Errāre", "verb", "errō", "make a mistake, go astray", "to make mistakes", "infinitive"), NON(),
        W("dēbēmus", "verb", "dēbeō", "ought, should", "we ought", "1st pl. pres.", { after: "." })],
      [["we ought not", [1, 2]], ["to make mistakes", 0]],
      "We ought not to make mistakes.",
      null,
      [["we make mistakes", 0, "infinitive", "<i>Errāre</i>, with <b>-re</b>, is “to make mistakes”. The verb with a person ending is <i>dēbēmus</i>."],
        ["I ought not", [1, 2], "number", "<b>-mus</b> means “we”, more than one. “I ought” would be <i>dēbeō</i>, with <b>-ō</b>."],
        ["we ought", [1, 2], "not", "<i>Nōn</i> stands right before <i>dēbēmus</i>: “we ought not”."]],
      ["order", "Start with <i>nōn dēbēmus</i>, “we ought not”. Then <i>Errāre</i>, “to make mistakes”."],
      [{ say: "Look at the verb’s ending: <b>-mus</b>. Who is that?", eliminates: "number" },
        { say: "<i>Errāre</i> ends in <b>-re</b>. What does <b>-re</b> mean?" }],
      "<i>Dēbēmus</i> ends in <b>-mus</b>: “we ought”. <i>Errāre</i> is “to make mistakes”, and <i>nōn</i> says “not”."),

    Q(8,
      [SAEPE(true), W("cōgitāre", "verb", "cōgitō", "think", "to think", "infinitive"),
        W("dēbent", "verb", "dēbeō", "ought, must", "they ought", "3rd pl. pres.", { after: "." })],
      [["they ought", 2], ["to think", 1], ["often", 0]],
      "They ought to think often.",
      ["They ought often to think.", "Often they ought to think."],
      [["they think", 1, "infinitive", "<i>Cōgitāre</i>, with <b>-re</b>, is “to think”. The verb with a person ending is <i>dēbent</i>, “they ought”."],
        ["you (pl.) ought", 2, "person", "<i>Dēbent</i> ends in <b>-nt</b>: “they ought”. “You (pl.)” would be <i>dēbētis</i>, with <b>-tis</b>."]],
      ["order", "Start with <i>dēbent</i>, “they ought”, then <i>cōgitāre</i>, “to think”."],
      [{ say: "Look at the verb <i>dēbent</i>: <b>-nt</b>. Who is that?", eliminates: "person" },
        { say: "<i>Cōgitāre</i> ends in <b>-re</b>. What does <b>-re</b> mean?" }],
      "<i>Dēbent</i> ends in <b>-nt</b>: “they ought”. <i>Cōgitāre</i>, with <b>-re</b>, is “to think”, and <i>saepe</i> “often”."),

    /* sī: which half is the “if” */
    Q(9,
      [SI(true), NON(), W("cōgitant", "verb", "cōgitō", "think", "they think", "3rd pl. pres.", { after: "," }), SAEPE(),
        W("errant", "verb", "errō", "go astray, make a mistake", "they go astray", "3rd pl. pres.", { after: "." })],
      [["if", 0], ["they do not think", [1, 2]], ["they go astray", 4], ["often", 3]],
      "If they do not think, they go astray often.",
      ["They go astray often if they do not think.", "Often they go astray if they do not think.",
        "If they do not think, often they go astray.", "Often, if they do not think, they go astray."],
      [["they think", [1, 2], "not", "<i>Nōn</i> stands right before <i>cōgitant</i>: “if they do not think”."],
        ["you (pl.) go astray", 4, "person", "<i>Errant</i> ends in <b>-nt</b>: “they go astray”. “You (pl.)” would be <i>errātis</i>, with <b>-tis</b>."]],
      ["if", "<i>Sī</i> goes with <i>nōn cōgitant</i>: “if they do not think”. Going astray is what follows."],
      [{ say: "Two verbs: <i>cōgitant</i> and <i>errant</i>. Both end in <b>-nt</b>: who is that?", eliminates: "person" },
        { say: "Which half starts with <i>Sī</i>, “if”? Which verb comes right after <i>nōn</i>?" }],
      "<i>Sī nōn cōgitant</i>: “if they do not think”. <i>Errant</i> ends in <b>-nt</b>: they often go astray."),

    /* the longest: two verbs */
    Q(10,
      [SI(true), ME(), NON(), W("vocant", "verb", "vocō", "call", "they call", "3rd pl. pres.", { after: "," }), SAEPE(),
        W("errō", "verb", "errō", "wander, go astray", "I wander", "1st sg. pres.", { after: "." })],
      [["if", 0], ["they do not call", [2, 3]], ["me", 1], ["I wander", 5], ["often", 4]],
      "If they do not call me, I wander often.",
      ["I wander often if they do not call me.", "Often I wander if they do not call me.",
        "If they do not call me, often I wander.", "Often, if they do not call me, I wander."],
      [["we wander", 5, "number", "<i>Errō</i> ends in <b>-ō</b>: just one, “I wander”. “We” would be <i>errāmus</i>, with <b>-mus</b>."],
        ["they call", [2, 3], "not", "<i>Nōn</i> stands right before <i>vocant</i>: “if they do not call me”."]],
      ["if", "<i>Sī</i> goes with <i>mē nōn vocant</i>: “if they do not call me”. Then what follows."],
      [{ say: "Look at the verb <i>errō</i>: <b>-ō</b>. One person or more than one?", eliminates: "number" },
        { say: "Find the little word right before <i>vocant</i>." }],
      "<i>Vocant</i> ends in <b>-nt</b>: “they call”, and <i>mē</i> gets the call. <i>Errō</i>, with <b>-ō</b>, is “I wander”."),

    /* an order to more than one */
    Q(11,
      [SI(true), NON(), W("valētis", "verb", "valeō", "be well", "you (pl.) are well", "2nd pl. pres.", { after: "," }),
        ME(), W("vocāte", "verb", "vocō", "call", "call (pl.)", "imperative pl.", { after: "!" })],
      [["if", 0], ["you (pl.) are not well", [1, 2]], ["call (pl.)", 4], ["me", 3]],
      "If you (pl.) are not well, call (pl.) me!",
      ["Call (pl.) me if you (pl.) are not well!"],
      [["you (pl.) call", 4, "command", "<i>Vocāte</i> ends in <b>-te</b>: an order, “call (pl.)”. “You (pl.) call” would be <i>vocātis</i>, with <b>-tis</b>."],
        ["you (sg.) are not well", [1, 2], "number", "<i>Valētis</i> ends in <b>-tis</b>: more than one, “you (pl.)”. Just one would be <i>valēs</i>."]],
      ["if", "“If” goes with <i>nōn valētis</i>: “if you (pl.) are not well”. <i>Mē vocāte</i> is the order."],
      [{ say: "Look at the verb <i>vocāte</i>: <b>-te</b>, not <b>-tis</b>. An order, or a statement?", eliminates: "command" },
        { say: "<i>Valētis</i> ends in <b>-tis</b>. One person or more than one?" }],
      "<i>Valētis</i> ends in <b>-tis</b>: “you (pl.) are well”. <i>Vocāte</i>, with <b>-te</b>, is an order to more than one.")

  ];

  var FILES = [
    {
      id: "c1-say", n: 6, title: "Say It in English",
      blurb: "Read the Latin and build the English: who does it, and how many.",
      briefing: [
        { mood: "wave",
          say: "A sentence in Latin, like your homework, and English words to build it with. Some of the words are traps." },
        { mood: "point", show: "recap",
          say: "My method: read the verb’s ending first. It tells who does it and how many. Then find what gets the action, and say it in plain English." },
        { mood: "think",
          say: "In chapter 1 the ending is the whole subject: <b>-s</b> is one person, “you (sg.)”; <b>-tis</b> is more than one, “you (pl.)”, your class’s “you all”. <i>Mē</i> never does the action." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "Its ending: who and how many? -ō I, -s you (sg.), -t he / she / it." },
          { k: "verb", text: "More than one: -mus we, -tis you (pl.), -nt they." },
          { k: "verb", text: "An order: vocā “call (sg.)” has no ending; vocāte “call (pl.)” has -te." },
          { k: "acc", text: "Mē gets the action: it is “me”, never “I”." }
        ]
      },
      questions: QUESTIONS
    }
  ];

  (root.CD_MORE = root.CD_MORE || {})["1t"] = {
    chapter: 1,
    grade: 6,
    /* the three steps of this file's own method */
    method: [
      { title: "Read the verb", text: "Its ending tells who and how many: -ō I, -s you (sg.), -t he / she / it, -mus we, -tis you (pl.), -nt they." },
      { title: "Find the subject", text: "No noun? The ending is the subject. Mē gets the action, nōn says “not”, -re is “to”." },
      { title: "Say it in English", text: "Who, does what, to whom, in plain English. Then check the ending again: one or more than one?" }
    ],
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
