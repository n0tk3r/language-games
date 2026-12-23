/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 20 (8th grade, Latin II), add-on "20t" (2.23).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["20t"] and has no other effect. The game loads it with the
 * files of chapter 20 (chapter 20's entry in js/courses.js names it in more) and adds its file after them: the
 * file comes after the chapter's own files.
 *
 * Strings named say / why and the clue texts may contain the inline tags <b>, <i> and <u> only. Everything
 * else is plain text: the file title and blurb, recap items, the method, the tiles, the translation and its
 * other orders (also), a word's g, en and f.
 *
 * Shape: the file has the shape of the files of CD_DATA (see the header of js/data.js). Its questions are of
 * type "sentence" with kind "translate": a short Latin sentence (words) and a tray of English word tiles.
 *   tiles        the right English, tile by tile, in order: { t: text, w: the index (or indexes) in words
 *                of the Latin word it reads }
 *   translation  the tiles as one sentence (a capital, the final mark); also: the same tiles in another
 *                right order
 *   decoys       wrong tiles { t, w, k, say }: each the reading a child gives one word when one point goes
 *                wrong; k is the slip (number, noun-number, whose, to-whom, person, tense, preposition),
 *                say is what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in a wrong order
 * Each word has its dictionary meaning g (shown on a tap before the answer, so it never tells a form), its
 * meaning in this sentence en and its form f (both shown after the answer). A describing word has of, the
 * index of its noun in words; with a form of sum its job is "pred". ōdī has only its perfect forms, present in
 * meaning: ōdit, "he / she / it hates" (f "3rd sg. perf.").
 *
 * CD_MORE["20t"] = {
 *   chapter: 20, grade: 8,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c20-say  Say It in English: read the Latin as in the homework and build the English from word tiles;
 *              the fourth declension (frūctus, senātus, spīritus, manus, cornū), -ūs as the subject or
 *              object of more than one and as "of"; -ū as the ablative; place from which (ex, dē);
 *              separation (careō and līberō with the ablative alone, prohibeō with ā and a person); ōdī,
 *              present in meaning; coniūrātī, metus, mōns, commūnis, dexter, dēfendō, discēdō, prōnūntiō.
 *   ]
 * }
 *
 * Words: chapters 1 to 20 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter. Forms: the tenses met so far, active (no passive in this file).
 */
(function (root) {
  "use strict";

  var TR_PROMPT = "What does it say? Tap the words in order.";

  /** a word: form, job (case key, "pred", "verb" or null), headword, dictionary meaning, meaning here, form */
  function w(form, job, lemma, g, en, f, extra) {
    var o = { w: form, r: job, lemma: lemma, g: g, en: en, f: f };
    if (extra) { for (var k in extra) { o[k] = extra[k]; } }
    return o;
  }
  /** a question: number, words, right tiles [[t, w]], the translation, its other orders, decoys [[t, w, k, say]],
      order [k, say], clues, why */
  function q(n, words, tiles, translation, also, decoys, order, clues, why) {
    var o = { id: "c20-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
      words: words };
    o.tiles = tiles.map(function (x) { return { t: x[0], w: x[1] }; });
    o.translation = translation;
    if (also) { o.also = also; }
    o.decoys = decoys.map(function (x) { return { t: x[0], w: x[1], k: x[2], say: x[3] }; });
    o.order = { k: order[0], say: order[1] };
    o.clues = clues;
    o.why = why;
    return o;
  }
  var AB = function (form, en) { return w(form || "ā", null, "ā / ab", "from, away from; by", en || "from", "preposition"); };

  var QUESTIONS = [
    q(1, [
      w("Frūctūs", "nom", "frūctus", "fruit; profit, benefit", "fruits", "nom. pl."),
      w("dulcēs", "nom", "dulcis", "sweet; pleasant, agreeable", "sweet", "nom. pl.", { of: 0 }),
      w("senātum", "acc", "senātus", "senate", "the senate", "acc. sg."),
      w("dēlectant", "verb", "dēlectō", "delight, charm, please", "(they) please", "3rd pl. pres.", { after: "." })],
      [["sweet fruits", [0, 1]], ["please", 3], ["the senate", 2]],
      "Sweet fruits please the senate.",
      null,
      [["of the sweet fruit", [0, 1], "whose", "<i>Frūctūs</i> can say “of the fruit”, but here it goes with <i>dēlectant</i>: the subject."],
       ["pleases", 3, "number", "<i>Dēlectant</i> ends in <b>-nt</b>: more than one. “Pleases” would be <i>dēlectat</i>."],
       ["the senates", 2, "noun-number", "<i>Senātum</i> ends in <b>-um</b>: one senate, the object. More: <i>senātūs</i>."]],
      ["order", "Start with the subject, <i>frūctūs dulcēs</i>, then the verb. Then whom they please."],
      [{ say: "Look at the verb <i>dēlectant</i>: one, or more than one?", eliminates: "number" },
       { say: "<i>Frūctūs</i> beside <i>dēlectant</i>: the subject, or whose?" }],
      "<i>Frūctūs</i> has three jobs: of the fruit, or the subject or object form of more than one. With <i>dēlectant</i> it is the subject: the fruits."),

    q(2, [
      w("Nostra", "nom", "noster", "our, ours", "our", "nom. sg.", { of: 1 }),
      w("urbs", "nom", "urbs", "city", "city", "nom. sg."),
      w("metū", "abl", "metus", "fear, dread, anxiety", "fear", "abl. sg."),
      w("caret", "verb", "careō", "be without, lack; be free from", "is free from", "3rd sg. pres.", { after: "." })],
      [["our city", [0, 1]], ["is free from", 3], ["fear", 2]],
      "Our city is free from fear.",
      null,
      [["with fear", 2, "preposition", "Beside <i>caret</i>, <i>metū</i> says what the city lacks: free from fear. No “with” here."],
       ["our cities", [0, 1], "number", "<i>Urbs</i> and <i>caret</i> are one. More: <i>nostrae urbēs carent</i>."],
       ["was free from", 3, "tense", "<i>Caret</i> is now. “Was free from” would be <i>carēbat</i>."]],
      ["order", "Start with the subject, <i>nostra urbs</i>, then the verb. Then what it lacks."],
      [{ say: "Look at the verb <i>caret</i>: now, or in the past?", eliminates: "tense" },
       { say: "Beside <i>caret</i>: does <i>metū</i> say with what, or what is lacked?" }],
      "<i>Careō</i> takes the ablative with no preposition: <i>metū caret</i>, it is free from fear. This is separation."),

    q(3, [
      w("Rēx", "nom", "rēx", "king", "the king", "nom. sg."),
      w("cīvēs", "acc", "cīvis", "citizen", "the citizens", "acc. pl."),
      w("cūrā", "abl", "cūra", "care, attention, anxiety", "from care", "abl. sg."),
      w("līberat", "verb", "līberō", "free, liberate", "frees", "3rd sg. pres.", { after: "." })],
      [["the king", 0], ["frees", 3], ["the citizens", 1], ["from care", 2]],
      "The king frees the citizens from care.",
      null,
      [["with care", 2, "preposition", "Beside <i>līberat</i>, <i>cūrā</i> says what they are freed from: from care. No “with”."],
       ["the citizen", 1, "noun-number", "<i>Cīvēs</i> ends in <b>-ēs</b>: more than one citizen. One: <i>cīvem</i>."],
       ["freed", 3, "tense", "<i>Līberat</i> is now: frees. “Freed” would be <i>līberāvit</i>."]],
      ["order", "Start with the subject, <i>rēx</i>, then the verb. Then whom, then from what."],
      [{ say: "Look at the verb <i>līberat</i>: now, or in the past?", eliminates: "tense" },
       { say: "Beside a verb of freeing, does <i>cūrā</i> say with what, or from what?" }],
      "Beside <i>līberō</i> a thing in the ablative alone says what someone is freed from: <i>cūrā</i>, from care. This is separation."),

    q(4, [
      w("Sententiam", "acc", "sententia", "feeling, thought, opinion", "view", "acc. sg."),
      w("commūnem", "acc", "commūnis", "common, general", "common", "acc. sg.", { of: 0 }),
      w("dēfendēbant", "verb", "dēfendō", "ward off; defend, protect", "they used to defend", "3rd pl. impf.", { after: "." })],
      [["they used to defend", 2], ["the common view", [0, 1]]],
      "They used to defend the common view.",
      null,
      [["they defended", 2, "tense", "<i>Dēfendēbant</i> has <i>-ēbā-</i>: used to defend. “Defended”: <i>dēfendērunt</i>."],
       ["the common views", [0, 1], "noun-number", "<i>Sententiam commūnem</i> is one view. More: <i>sententiās commūnēs</i>."]],
      ["order", "Start with the verb, <i>dēfendēbant</i>: they used to defend. Then what."],
      [{ say: "Look at the verb <i>dēfendēbant</i>: once, or again and again?", eliminates: "tense" },
       { say: "<i>Sententiam commūnem</i>: one view, or more?" }],
      "<i>Dēfendēbant</i>, with <i>-ēbā-</i>, is the imperfect: they used to defend. <i>Commūnem</i> describes <i>sententiam</i>."),

    q(5, [
      w("Coniūrātī", "nom", "coniūrātī", "conspirators", "the conspirators", "nom. pl."),
      w("ex", null, "ex", "out of, from", "from", "preposition"),
      w("urbe", "abl", "urbs", "city", "the city", "abl. sg."),
      w("discēdunt", "verb", "discēdō", "go away, depart", "(they) go away", "3rd pl. pres.", { after: "." })],
      [["the conspirators", 0], ["go away", 3], ["from the city", [1, 2]]],
      "The conspirators go away from the city.",
      null,
      [["into the city", [1, 2], "preposition", "<i>Ex</i> says where from: out of the city. “Into the city” would be <i>in urbem</i>."],
       ["went away", 3, "tense", "<i>Discēdunt</i> is now. “Went away” would be <i>discessērunt</i>."],
       ["goes away", 3, "number", "<i>Discēdunt</i> ends in <b>-nt</b>: more than one. “Goes away”: <i>discēdit</i>."]],
      ["order", "Start with the subject, <i>coniūrātī</i>, then the verb. Then where from."],
      [{ say: "Look at the verb <i>discēdunt</i>: now, or in the past?", eliminates: "tense" },
       { say: "<i>Ex urbe</i>: into the city, or out of it?" }],
      "<i>Ex</i> with the ablative says the place someone moves away from: <i>ex urbe</i>, from the city. This is place from which."),

    q(6, [
      w("Nauta", "nom", "nauta", "sailor", "the sailor", "nom. sg."),
      w("dē", null, "dē", "down from, from", "down from", "preposition"),
      w("monte", "abl", "mōns", "mountain", "the mountain", "abl. sg."),
      w("cucurrit", "verb", "currō", "run, rush, move quickly", "ran", "3rd sg. perf.", { after: "." })],
      [["the sailor", 0], ["ran", 3], ["down from", 1], ["the mountain", 2]],
      "The sailor ran down from the mountain.",
      null,
      [["about", 1, "preposition", "Beside <i>cucurrit</i>, a verb of moving, <i>dē</i> says where from: down from. Not “about”."],
       ["runs", 3, "tense", "<i>Cucurrit</i> is the perfect: ran. “Runs” would be <i>currit</i>."],
       ["the sailors", 0, "number", "<i>Nauta</i> and <i>cucurrit</i> are one. More: <i>nautae cucurrērunt</i>."]],
      ["order", "Start with the subject, <i>nauta</i>, then the verb. Then where from."],
      [{ say: "Look at the verb <i>cucurrit</i>: now, or in the past?", eliminates: "tense" },
       { say: "<i>Dē</i> beside a verb of running: about, or down from?" }],
      "Beside a verb of moving, <i>dē</i> with the ablative says where from: <i>dē monte</i>, down from the mountain."),

    q(7, [
      w("Senātus", "nom", "senātus", "senate", "the senate", "nom. sg."),
      w("bellum", "acc", "bellum", "war", "war", "acc. sg."),
      w("ōdit", "verb", "ōdī", "hate", "hates", "3rd sg. perf.", { after: "." })],
      [["the senate", 0], ["hates", 2], ["war", 1]],
      "The senate hates war.",
      null,
      [["hated", 2, "tense", "<i>Ōdit</i> looks like a perfect, but it means now: hates. Never “hated”."],
       ["the senates", 0, "number", "<i>Senātus</i> goes with <i>ōdit</i>: one. More: <i>senātūs ōdērunt</i>."],
       ["wars", 1, "noun-number", "<i>Bellum</i> ends in <b>-um</b>: one war. More: <i>bella</i>."]],
      ["order", "Start with the subject, <i>senātus</i>, then the verb. Then what it hates."],
      [{ say: "Look at the verb <i>ōdit</i>: perfect in form. Now, or in the past?", eliminates: "tense" },
       { say: "<i>Senātus</i>: one senate, or more?" }],
      "<i>Ōdī</i> is perfect in form, but it speaks of now: <i>ōdit</i>, he / she / it hates."),

    q(8, [
      w("Cornū", "acc", "cornū", "horn", "the horn", "acc. sg."),
      w("dextrā", "abl", "dexter", "right, right-hand", "right", "abl. sg.", { of: 2 }),
      w("manū", "abl", "manus", "hand", "with our hand", "abl. sg."),
      w("tenēmus", "verb", "teneō", "hold, keep, possess", "(we) hold", "1st pl. pres.", { after: "." })],
      [["we hold", 3], ["the horn", 0], ["with our right hand", [1, 2]]],
      "We hold the horn with our right hand.",
      null,
      [["to our right hand", [1, 2], "to-whom", "<i>Manū</i> ends in <b>-ū</b>: the ablative, with the hand. “To the hand” is <i>manuī</i>."],
       ["the horns", 0, "noun-number", "<i>Cornū</i> is one horn. More: <i>cornua</i>."],
       ["they hold", 3, "person", "<i>Tenēmus</i> ends in <b>-mus</b>: we. “They hold” would be <i>tenent</i>."]],
      ["order", "Start with the verb, <i>tenēmus</i>: we hold. Then what, then with what."],
      [{ say: "Look at the verb <i>tenēmus</i>: <b>-mus</b>. Who holds?", eliminates: "person" },
       { say: "<i>Manū</i>: to the hand, or with it?" }],
      "<i>Manū</i>, with <b>-ū</b>, is the ablative: with the hand. <i>Dextrā</i> is feminine, as <i>manus</i> is."),

    q(9, [
      w("Rēgīna", "nom", "rēgīna", "queen", "the queen", "nom. sg."),
      w("nōmen", "acc", "nōmen", "name", "name", "acc. sg."),
      w("frātris", "gen", "frāter", "brother", "the brother’s", "gen. sg."),
      w("prōnūntiābat", "verb", "prōnūntiō", "proclaim, announce", "was announcing", "3rd sg. impf.", { after: "." })],
      [["the queen", 0], ["was announcing", 3], ["the brother’s", 2], ["name", 1]],
      "The queen was announcing the brother’s name.",
      null,
      [["announced", 3, "tense", "<i>Prōnūntiābat</i> has <i>-bā-</i>: was announcing. Never a plain “announced” here."],
       ["the brother", 2, "whose", "<i>Frātris</i> says whose: the brother’s name. “The brother” would be <i>frāter</i>."]],
      ["order", "Start with the subject, <i>rēgīna</i>, then the verb. Then whose name."],
      [{ say: "Look at the verb <i>prōnūntiābat</i>: once, or going on?", eliminates: "tense" },
       { say: "<i>Frātris</i>: the brother, or whose name?" }],
      "<i>Prōnūntiābat</i>, with <i>-bā-</i>, is the imperfect: was announcing. <i>Frātris</i>, the genitive, says whose name: the brother’s."),

    q(10, [
      w("Magnō", "abl", "magnus", "large, great", "great", "abl. sg.", { of: 1 }),
      w("spīritū", "abl", "spīritus", "breath; spirit", "with spirit", "abl. sg."),
      w("scrībēbātis", "verb", "scrībō", "write, compose", "you (pl.) used to write", "2nd pl. impf.", { after: "." })],
      [["you (pl.) used to write", 2], ["with great spirit", [0, 1]]],
      "You (pl.) used to write with great spirit.",
      null,
      [["with great spirits", [0, 1], "noun-number", "<i>Magnō spīritū</i> is one: the ablative singular. More: <i>magnīs spīritibus</i>."],
       ["you (pl.) wrote", 2, "tense", "<i>Scrībēbātis</i> has <i>-ēbā-</i>: used to write. “Wrote” would be <i>scrīpsistis</i>."]],
      ["order", "Start with the verb, <i>scrībēbātis</i>: you (pl.) used to write. Then how."],
      [{ say: "Look at the verb <i>scrībēbātis</i>: once, or again and again?", eliminates: "tense" },
       { say: "<i>Spīritū</i>: one spirit, or more?" }],
      "<i>Magnō spīritū</i>, the ablative with a describing word, says how: with great spirit. <i>Spīritū</i> ends in <b>-ū</b>."),

    q(11, [
      w("Nōmen", "nom", "nōmen", "name", "the name", "nom. sg."),
      w("frūctūs", "gen", "frūctus", "fruit; profit, benefit", "of the fruit", "gen. sg."),
      w("mē", "acc", "ego", "I", "me", "acc. sg."),
      w("dēlectat", "verb", "dēlectō", "delight, charm, please", "delights", "3rd sg. pres.", { after: "." })],
      [["the name", 0], ["of the fruit", 1], ["delights", 3], ["me", 2]],
      "The name of the fruit delights me.",
      null,
      [["the fruits", 1, "whose", "Beside <i>nōmen</i>, <i>frūctūs</i> says whose name: of the fruit. Not the fruits here."],
       ["of the fruits", 1, "noun-number", "<i>Frūctūs</i> here is one fruit’s. Of the fruits: <i>frūctuum</i>."],
       ["delight", 3, "number", "<i>Dēlectat</i> ends in <b>-t</b>: one, the name. “Delight” would go with <i>dēlectant</i>."]],
      ["order", "Start with the subject, <i>nōmen</i>, and whose. Then the verb and whom."],
      [{ say: "Look at the verb <i>dēlectat</i>: one, or more than one?", eliminates: "number" },
       { say: "<i>Frūctūs</i> beside <i>nōmen</i>: the fruits, or of the fruit?" }],
      "Beside <i>nōmen</i>, <i>frūctūs</i> is the genitive: the name of the fruit. With <i>dēlectat</i>, one, it cannot be the subject."),

    q(12, [
      w("Māter", "nom", "māter", "mother", "the mother", "nom. sg."),
      w("coniūrātōs", "acc", "coniūrātī", "conspirators", "the conspirators", "acc. pl."),
      AB(),
      w("puerīs", "abl", "puer", "boy; (pl.) boys, children", "the boys", "abl. pl."),
      w("prohibet", "verb", "prohibeō", "keep (back), prevent", "keeps", "3rd sg. pres.", { after: "." })],
      [["the mother", 0], ["keeps", 4], ["the conspirators", 1], ["from the boys", [2, 3]]],
      "The mother keeps the conspirators from the boys.",
      null,
      [["by the boys", [2, 3], "preposition", "<i>Prohibet</i> is active: the mother does the keeping. <i>Ā puerīs</i> is from the boys."],
       ["keep", 4, "number", "<i>Prohibet</i> ends in <b>-t</b>: one. “Keep” would go with <i>prohibent</i>."],
       ["kept", 4, "tense", "<i>Prohibet</i> is now: keeps. “Kept” would be <i>prohibuit</i>."]],
      ["order", "Start with the subject, <i>māter</i>, then the verb. Then whom, then from whom."],
      [{ say: "Look at the verb <i>prohibet</i>: one, or more than one?", eliminates: "number" },
       { say: "<i>Prohibet</i> is active. Does <i>ā puerīs</i> say by whom, or from whom?" }],
      "Beside <i>prohibeō</i>, a verb of keeping away, a person usually takes <i>ā</i> or <i>ab</i>: <i>ā puerīs</i>, from the boys.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["20t"] = {
    chapter: 20, grade: 8,
    method: [
      { title: "Read the verb", text: "Find the verb first. A verb of freeing or lacking takes a thing in the ablative: from." },
      { title: "Fourth declension", text: "-ūs: of one, or the subject or object form of more than one. -ū: with or by." },
      { title: "Say it in English", text: "Ex or ē: out of, from. Dē beside a verb of moving: down from. Ōdit: hates, now." }
    ],
    files: [{
      id: "c20-say", n: 9, title: "Say It in English",
      blurb: "Read the Latin and build the English: frūctūs, manū, and free from fear.",
      briefing: [
        { mood: "wave", say: "A sentence in Latin, and English words to build it with. Some of the words are traps. Your class’s “you all” is my “you (pl.)”." },
        { mood: "point", show: "recap", say: "My method: the verb first. A verb of freeing, keeping away or lacking says “from”." },
        { mood: "think", say: "Chapter 20 brings the fourth declension: <i>frūctūs</i>, of the fruit, or the fruits. <i>Manū</i>: with the hand." },
        { mood: "think", say: "And <i>ōdī</i>: perfect in form, but now in meaning. <i>Ōdit</i>: he / she / it hates." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "abl", text: "metū caret, is free from fear; cūrā līberat, frees from care." },
        { k: "gen", text: "frūctūs: of the fruit; or the fruits, subject or object." },
        { k: "abl", text: "ex urbe, from the city; dē monte, down from the mountain." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
