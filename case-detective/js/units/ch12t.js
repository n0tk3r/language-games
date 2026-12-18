/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 12 (7th grade, Latin IB), add-on "12t" (2.15).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["12t"] and has no other effect. The game loads it with the
 * files of chapter 12 (chapter 12's entry in js/courses.js names it in more) and adds its file after them: the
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
 *   translation  the tiles as one sentence (a capital, commas, the final mark); also: the same tiles in
 *                another right order
 *   decoys       wrong tiles { t, w, k, say }: each the reading a child gives one word when one point goes
 *                wrong; k is the slip (number, noun-number, whose, to-whom, meaning, preposition, tense),
 *                say is what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in a wrong order (who-whom
 *                or order)
 * Each word has its dictionary meaning g (shown on a tap before the answer, so it never tells a form), its
 * meaning in this sentence en and its form f (both shown after the answer). A describing word has of, the
 * index of its noun in words. The perfect is said "called" or "has called" (one of them on the tile, the other
 * never a trap), the pluperfect "had called", the future perfect "will have called".
 *
 * CD_MORE["12t"] = {
 *   chapter: 12, grade: 7,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c12-say  Say It in English: read the Latin as in the homework and build the English from word tiles;
 *              the perfect on a plain stem (vocāvistī, errāvit) and on a stem to learn (vīdērunt, vīxit,
 *              dūxit, mānsērunt, fuit), the pluperfect (servāverat), the future perfect (scrīpserō), the
 *              imperfect beside the perfect (errābat, errāvit; scrībēbat, dabat); pater, patris and māter,
 *              mātrī; Caesar, medicus and medica, adulēscēns; prō with the ablative; diū and nūper.
 *   ]
 * }
 *
 * Words: chapters 1 to 12 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter; medica is the feminine of medicus. Forms: the present, imperfect and future, and the perfect,
 * pluperfect and future perfect of the verbs met so far; the first, second and third declensions.
 */
(function (root) {
  "use strict";

  var TR_PROMPT = "What does it say? Tap the words in order.";

  /** a word: form, job (case key, "verb" or null), headword, dictionary meaning, meaning here, form */
  function w(form, job, lemma, g, en, f, extra) {
    var o = { w: form, r: job, lemma: lemma, g: g, en: en, f: f };
    if (extra) { for (var k in extra) { o[k] = extra[k]; } }
    return o;
  }
  /** a question: number, words, right tiles [[t, w]], the translation, its other orders, decoys [[t, w, k, say]],
      order [k, say], clues, why */
  function q(n, words, tiles, translation, also, decoys, order, clues, why) {
    var o = { id: "c12-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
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

  var QUESTIONS = [
    q(1, [
      w("Mātrem", "acc", "māter", "mother", "mother", "acc. sg."),
      w("tuam", "acc", "tuus", "your", "your", "acc. sg.", { of: 0 }),
      w("nūper", null, "nūper", "recently", "recently", "adverb"),
      w("vocāvistī", "verb", "vocō", "call", "you (sg.) called", "2nd sg. perf.", { after: "." })],
      [["you (sg.) called", 3], ["your mother", [0, 1]], ["recently", 2]],
      "You (sg.) called your mother recently.",
      ["Recently you (sg.) called your mother."],
      [["you (pl.) called", 3, "number", "<i>Vocāvistī</i> ends in <b>-istī</b>: one person. More than one would be <i>vocāvistis</i>."],
       ["for a long time", 2, "meaning", "<i>Nūper</i> is “recently”. “For a long time” would be <i>diū</i>."],
       ["your mothers", [0, 1], "noun-number", "<i>Mātrem</i> ends in <b>-em</b>: one mother. More than one would be <i>mātrēs</i>."]],
      ["order", "Start with the doer in the verb, <i>vocāvistī</i>: you (sg.) called. Then whom: your mother."],
      [{ say: "Look at the verb: <i>vocāvistī</i> ends in <b>-istī</b>. One person, or more?", eliminates: "number" },
       { say: "<i>Nūper</i>: recently, or for a long time?" }],
      "<i>Vocāvistī</i> is <i>vocāv-</i>, from <i>vocāvī</i>, with <b>-istī</b>: you (sg.) called. <i>Nūper</i> is “recently”."),

    q(2, [
      w("Puellae", "nom", "puella", "girl", "the girls", "nom. pl."),
      w("Caesarem", "acc", "Caesar", "Caesar", "Caesar", "acc. sg."),
      w("in", null, "in", "in, on", "in", "preposition"),
      w("Asiā", "abl", "Asia", "Asia", "Asia", "abl. sg."),
      w("vīdērunt", "verb", "videō", "see", "(they) saw", "3rd pl. perf.", { after: "." })],
      [["the girls", 0], ["saw", 4], ["Caesar", 1], ["in Asia", [2, 3]]],
      "The girls saw Caesar in Asia.",
      ["In Asia the girls saw Caesar."],
      [["the girl", 0, "number", "That is one girl. <i>Vīdērunt</i> ends in <b>-ērunt</b>: more than one, so <i>Puellae</i> is “the girls”."],
       ["see", 4, "tense", "The stem <b>vīd-</b>, with a long ī, is the perfect: saw. “See” would be <i>vident</i>."],
       ["into Asia", [2, 3], "preposition", "<i>In</i> with the ablative <i>Asiā</i> is “in”. “Into” would take the accusative, <i>Asiam</i>."]],
      ["order", "Start with the doer, <i>Puellae</i>, then the verb, <i>vīdērunt</i>. Then whom, then where."],
      [{ say: "Look at the verb: <i>vīdērunt</i> ends in <b>-ērunt</b>. One doer, or more?", eliminates: "number" },
       { say: "<i>In</i> stands with <i>Asiā</i>, an ablative: in, or into?" }],
      "<i>Vīdērunt</i> is <i>vīd-</i>, from <i>vīdī</i>, with <b>-ērunt</b>: they saw. <i>In Asiā</i>, with the ablative, is “in Asia”."),

    q(3, [
      w("Rēgīna", "nom", "rēgīna", "queen", "the queen", "nom. sg."),
      w("puellam", "acc", "puella", "girl", "the girl", "acc. sg."),
      w("servāverat", "verb", "servō", "save", "had saved", "3rd sg. plup.", { after: "." })],
      [["the queen", 0], ["had saved", 2], ["the girl", 1]],
      "The queen had saved the girl.",
      null,
      [["saved", 2, "tense", "<b>-erat</b> after the stem is “had”: had saved. “Saved” alone would be <i>servāvit</i>."],
       ["the queens", 0, "number", "<i>Rēgīna</i> and <i>servāverat</i> are one: the queen. More would be <i>rēgīnae servāverant</i>."],
       ["the girls", 1, "noun-number", "<i>Puellam</i> ends in <b>-am</b>: one girl. More than one would be <i>puellās</i>."]],
      ["who-whom", "<i>Rēgīna</i> does the saving; <i>puellam</i>, with <b>-am</b>, is the one saved."],
      [{ say: "Look at the verb: <i>servāverat</i> has <b>-erat</b> after the stem. When?", eliminates: "tense" },
       { say: "<i>Rēgīna</i>: one queen, or more?" }],
      "<i>Servāverat</i> is <i>servāv-</i> with <b>-erat</b>: had saved, the pluperfect. <i>Rēgīna</i> saves; <i>puellam</i> is saved."),

    q(4, [
      w("Crās", null, "crās", "tomorrow", "tomorrow", "adverb"),
      w("carmen", "acc", "carmen", "song, poem", "poem", "acc. sg."),
      w("novum", "acc", "novus", "new", "new", "acc. sg.", { of: 1 }),
      w("scrīpserō", "verb", "scrībō", "write", "I will have written", "1st sg. fut. perf.", { after: "." })],
      [["tomorrow", 0], ["I will have written", 3], ["a new poem", [1, 2]]],
      "Tomorrow I will have written a new poem.",
      ["I will have written a new poem tomorrow."],
      [["I will write", 3, "tense", "<b>-erō</b> on the stem <i>scrīps-</i> is “will have”. “I will write” would be <i>scrībam</i>."],
       ["I had written", 3, "tense", "<i>Scrīpserō</i> ends in <b>-erō</b>: will have. “I had written” would be <i>scrīpseram</i>."],
       ["we will have written", 3, "number", "<i>Scrīpserō</i> ends in <b>-erō</b>: I, one person. We would be <i>scrīpserimus</i>."]],
      ["order", "Say the time, <i>crās</i>, then the doer in the verb, <i>scrīpserō</i>, then what is written."],
      [{ say: "Look at the verb: <i>scrīpserō</i> has <b>-erō</b> after the stem. When?", eliminates: "tense" },
       { say: "<b>-erō</b>: I, or we?" }],
      "<i>Scrīpserō</i> is <i>scrīps-</i>, from <i>scrīpsī</i>, with <b>-erō</b>: I will have written, the future perfect."),

    q(5, [
      w("Medica", "nom", "medicus", "doctor", "doctor", "nom. sg."),
      w("nostra", "nom", "noster", "our", "our", "nom. sg.", { of: 0 }),
      w("ibi", null, "ibi", "there", "there", "adverb"),
      w("fuit", "verb", "sum", "be", "has been", "3rd sg. perf.", { after: "." })],
      [["our doctor", [0, 1]], ["has been", 3], ["there", 2]],
      "Our doctor has been there.",
      null,
      [["had been", 3, "tense", "<i>Fuit</i> is the perfect: has been. “Had been” would be <i>fuerat</i>, with <b>-erat</b>."],
       ["will be", 3, "tense", "<i>Fuit</i> has the stem <b>fu-</b>: done. “Will be” would be <i>erit</i>."],
       ["our doctors", [0, 1], "number", "<i>Medica</i> and <i>fuit</i> are one doctor. More would be <i>medicae nostrae fuērunt</i>."]],
      ["order", "Start with the subject, <i>medica nostra</i>, then <i>fuit</i>, then where."],
      [{ say: "Look at the verb: <i>fuit</i>, from <i>fuī</i>, the third part of <i>sum</i>. When?", eliminates: "tense" },
       { say: "<i>Medica</i>: one doctor, or more?" }],
      "<i>Fuit</i> is <i>fu-</i>, from <i>fuī</i>, with <b>-it</b>: has been. <i>Medica</i> is a woman doctor; <i>nostra</i> agrees."),

    q(6, [
      w("Adulēscēns", "nom", "adulēscēns", "young man or woman", "the young man", "nom. sg."),
      w("in", null, "in", "in, on", "in", "preposition"),
      w("viā", "abl", "via", "street", "the street", "abl. sg."),
      w("errāvit", "verb", "errō", "wander", "wandered", "3rd sg. perf.", { after: "." })],
      [["the young man", 0], ["wandered", 3], ["in the street", [1, 2]]],
      "The young man wandered in the street.",
      null,
      [["wanders", 3, "tense", "The stem <b>errāv-</b> says done: wandered. “Wanders” would be <i>errat</i>."],
       ["was wandering", 3, "tense", "<i>Errāvit</i> has <b>-āv-</b> and <b>-it</b>: done. “Was wandering” would be <i>errābat</i>."],
       ["the young men", 0, "number", "<i>Adulēscēns</i> and <i>errāvit</i> are one. More would be <i>adulēscentēs errāvērunt</i>."]],
      ["order", "Start with the subject, <i>adulēscēns</i>, then the verb, then where."],
      [{ say: "Look at the verb: <i>errāvit</i> has <b>-āv-</b> before <b>-it</b>. When?", eliminates: "tense" },
       { say: "<i>Adulēscēns</i>: one young man, or more?" }],
      "<i>Errāvit</i> is <i>errāv-</i>, from <i>errāvī</i>, with <b>-it</b>: wandered, done. <i>Errābat</i> would be was wandering."),

    q(7, [
      w("Adulēscēns", "nom", "adulēscēns", "young man or woman", "the young man", "nom. sg."),
      w("in", null, "in", "in, on", "in", "preposition"),
      w("viā", "abl", "via", "street", "the street", "abl. sg."),
      w("errābat", "verb", "errō", "wander", "was wandering", "3rd sg. impf.", { after: "." })],
      [["the young man", 0], ["was wandering", 3], ["in the street", [1, 2]]],
      "The young man was wandering in the street.",
      null,
      [["wandered", 3, "tense", "<b>-bā-</b> shows it going on: was wandering. “Wandered”, done, would be <i>errāvit</i>."],
       ["will wander", 3, "tense", "<b>-bā-</b> is “was ___ing”: was wandering. “Will wander” would be <i>errābit</i>."],
       ["the young men", 0, "number", "<i>Adulēscēns</i> and <i>errābat</i> are one. More would be <i>adulēscentēs errābant</i>."]],
      ["order", "Start with the subject, <i>adulēscēns</i>, then the verb, then where."],
      [{ say: "Look at the verb: <i>errābat</i> ends in <b>-bat</b>. Going on, or done?", eliminates: "tense" },
       { say: "<i>Adulēscēns</i>: one young man, or more?" }],
      "<i>Errābat</i>, with <b>-bat</b>, shows the act going on: was wandering. Done would be <i>errāvit</i>, wandered."),

    q(8, [
      w("Caesar", "nom", "Caesar", "Caesar", "Caesar", "nom. sg."),
      w("carmina", "acc", "carmen", "song, poem", "poems", "acc. pl."),
      w("scrībēbat", "verb", "scrībō", "write", "used to write", "3rd sg. impf.", { after: "." })],
      [["Caesar", 0], ["used to write", 2], ["poems", 1]],
      "Caesar used to write poems.",
      null,
      [["wrote", 2, "tense", "<b>-ēbā-</b> shows it again and again: used to write. “Wrote” would be <i>scrīpsit</i>."],
       ["will write", 2, "tense", "<i>Scrībēbat</i> ends in <b>-bat</b>: the past. “Will write” would be <i>scrībet</i>."],
       ["a poem", 1, "noun-number", "<i>Carmina</i> ends in <b>-a</b>, a neuter plural: poems. One would be <i>carmen</i>."]],
      ["who-whom", "<i>Caesar</i> is the writer; <i>carmina</i> are the poems he used to write."],
      [{ say: "Look at the verb: <i>scrībēbat</i> ends in <b>-bat</b>. Done once, or again and again?", eliminates: "tense" },
       { say: "<i>Carmina</i> ends in <b>-a</b>: one poem, or more?" }],
      "<i>Scrībēbat</i>, with <b>-bat</b>, is the imperfect: used to write. <i>Carmina</i>, a neuter plural, is poems."),

    q(9, [
      w("Medicus", "nom", "medicus", "doctor", "the doctor", "nom. sg."),
      w("mātrī", "dat", "māter", "mother", "to the mother", "dat. sg."),
      w("remedia", "acc", "remedium", "cure, remedy", "cures", "acc. pl."),
      w("dabat", "verb", "dō", "give", "used to give", "3rd sg. impf.", { after: "." })],
      [["the doctor", 0], ["used to give", 3], ["cures", 2], ["to the mother", 1]],
      "The doctor used to give cures to the mother.",
      null,
      [["of the mother", 1, "to-whom", "<i>Mātrī</i> ends in <b>-ī</b>: to the mother, the one who gets them. “Of the mother” would be <i>mātris</i>."],
       ["gave", 3, "tense", "<i>Dabat</i> ends in <b>-bat</b>: again and again, used to give. “Gave”, done, would be <i>dedit</i>."],
       ["the doctors", 0, "number", "<i>Medicus</i> and <i>dabat</i> are one. More would be <i>medicī dabant</i>."]],
      ["order", "Start with the giver, <i>medicus</i>, then the verb and what he gives. Then to whom: <i>mātrī</i>."],
      [{ say: "Look at the verb: <i>dabat</i> ends in <b>-bat</b>. Done once, or again and again?", eliminates: "tense" },
       { say: "<i>Mātrī</i> ends in <b>-ī</b>: of the mother, or to the mother?" }],
      "<i>Dabat</i>, with <b>-bat</b>, is used to give. <i>Mātrī</i> is the dative of <i>māter, mātris</i>: to the mother."),

    q(10, [
      w("Caesar", "nom", "Caesar", "Caesar", "Caesar", "nom. sg."),
      w("prō", null, "prō", "for", "for", "preposition"),
      w("patriā", "abl", "patria", "country", "the country", "abl. sg."),
      w("vīxit", "verb", "vīvō", "live", "lived", "3rd sg. perf.", { after: "." })],
      [["Caesar", 0], ["lived", 3], ["for the country", [1, 2]]],
      "Caesar lived for the country.",
      null,
      [["in the country", [1, 2], "preposition", "<i>Prō</i> with the ablative is “for”, on behalf of. “In the country” would be <i>in patriā</i>."],
       ["conquered", 3, "meaning", "<i>Vīxit</i> is from <i>vīvō</i>: lived. “Conquered” would be <i>vīcit</i>, from <i>vincō</i>."],
       ["lives", 3, "tense", "The stem <b>vīx-</b>, from <i>vīxī</i>, says done: lived. “Lives” would be <i>vīvit</i>."]],
      ["order", "Start with <i>Caesar</i> and the verb, then <i>prō patriā</i>: what he lived for."],
      [{ say: "Look at the verb: <i>vīxit</i>. Which verb has the third part <i>vīxī</i>?", eliminates: "meaning" },
       { say: "<i>Prō</i> takes the ablative. What does it mean?" }],
      "<i>Vīxit</i> is <i>vīx-</i>, from <i>vīxī</i>, the third part of <i>vīvō</i>: lived. <i>Prō patriā</i>: for the country."),

    q(11, [
      w("Māter", "nom", "māter", "mother", "the mother", "nom. sg."),
      w("puellam", "acc", "puella", "girl", "the girl", "acc. sg."),
      w("ad", null, "ad", "to", "to", "preposition"),
      w("medicum", "acc", "medicus", "doctor", "the doctor", "acc. sg."),
      w("dūxit", "verb", "dūcō", "lead", "led", "3rd sg. perf.", { after: "." })],
      [["the mother", 0], ["led", 4], ["the girl", 1], ["to the doctor", [2, 3]]],
      "The mother led the girl to the doctor.",
      null,
      [["said", 4, "meaning", "<i>Dūxit</i> is from <i>dūcō</i>: led. “Said” would be <i>dīxit</i>, from <i>dīcō</i>: one letter apart."],
       ["leads", 4, "tense", "The stem <b>dūx-</b>, from <i>dūxī</i>, says done: led. “Leads” would be <i>dūcit</i>."],
       ["the girls", 1, "noun-number", "<i>Puellam</i> ends in <b>-am</b>: one girl. More than one would be <i>puellās</i>."]],
      ["who-whom", "<i>Māter</i> does the leading; <i>puellam</i>, with <b>-am</b>, is the one led."],
      [{ say: "Look at the verb: <i>dūxit</i>, with <b>u</b> and <b>x</b>. Which verb is it from?", eliminates: "meaning" },
       { say: "<i>Puellam</i> ends in <b>-am</b>: one girl, or more?" }],
      "<i>Dūxit</i> is <i>dūx-</i>, from <i>dūxī</i>, the third part of <i>dūcō</i>: led. <i>Māter</i> leads; <i>puellam</i> is led."),

    q(12, [
      w("Amīcī", "nom", "amīcus", "friend", "friends", "nom. pl."),
      w("patris", "gen", "pater", "father", "father’s", "gen. sg."),
      w("meī", "gen", "meus", "my", "my", "gen. sg.", { of: 1 }),
      w("diū", null, "diū", "for a long time", "for a long time", "adverb"),
      w("mānsērunt", "verb", "maneō", "remain", "(they) remained", "3rd pl. perf.", { after: "." })],
      [["my father’s", [1, 2]], ["friends", 0], ["remained", 4], ["for a long time", 3]],
      "My father’s friends remained for a long time.",
      null,
      [["to my father", [1, 2], "whose", "<i>Patris</i> ends in <b>-is</b>: of father, whose friends. “To my father” would be <i>patrī meō</i>."],
       ["recently", 3, "meaning", "<i>Diū</i> is “for a long time”. “Recently” would be <i>nūper</i>."],
       ["friend", 0, "number", "<i>Amīcī</i> goes with <i>mānsērunt</i>, <b>-ērunt</b>: more than one. One friend would be <i>amīcus</i>."]],
      ["order", "Start with whose friends: <i>patris meī</i>. Then <i>amīcī</i>, the verb, and how long."],
      [{ say: "Look at the verb: <i>mānsērunt</i> ends in <b>-ērunt</b>. One friend, or more?", eliminates: "number" },
       { say: "<i>Patris</i> ends in <b>-is</b>: of father, or to father?" }],
      "<i>Patris</i>, from <i>pater, patris</i>, is “of father”. <i>Mānsērunt</i>, from <i>mānsī</i>: they remained.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["12t"] = {
    chapter: 12, grade: 7,
    method: [
      { title: "Read the verb", text: "The stem tells when: vēnit came, venit comes; dūxit led. On dūxit’s stem -erat had, -erit will have. -bā-: was ___ing. Ending: who." },
      { title: "Find the subject", text: "The subject matches the verb: dūxit one, dūxērunt more than one. pater, patris and māter, mātris lose their e." },
      { title: "Say it in English", text: "Who did what, in plain English: called or has called; had called; will have called. prō patriā, for the country." }
    ],
    files: [{
      id: "c12-say", n: 9, title: "Say It in English",
      blurb: "Read the Latin and build the English: came, had come, will have come.",
      briefing: [
        { mood: "wave", say: "A sentence in Latin, and English words to build it with. Some of the words are traps. Your class’s “you all” is my “you (pl.)”." },
        { mood: "point", show: "recap", say: "My method: the verb first, its stem and its ending, then the subject, then the rest." },
        { mood: "think", say: "Chapter 12 brings what is done. <i>Vēnit</i>, with a long ē, is “came” or “has come”; <i>venit</i> is “comes”. The third part’s stem tells: <i>dūxit</i>, led." },
        { mood: "think", say: "On the third part’s stem <b>-erat</b> is “had”: <i>servāverat</i>, had saved; <b>-erō</b>, <b>-erit</b> “will have”. <b>-bā-</b> is still “was ___ing” or “used to”." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "On the third part’s stem, vīd-, dūx-: -it done, -erat had, -erit will have." },
        { k: "verb", text: "-bā- was ___ing or used to. The perfect: called, or has called." },
        { k: "gen", text: "pater, patris; māter, mātris: no e in the stem. patris, of father." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
