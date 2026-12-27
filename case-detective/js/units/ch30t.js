/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 30 (9th grade, Latin III), add-on "30t" (2.33).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["30t"] and has no other effect. The game loads it with the
 * files of chapter 30 (chapter 30's entry in js/courses.js names it in more) and adds its file after them.
 *
 * Strings named say / why and the clue texts may contain the inline tags <b>, <i> and <u> only. Everything
 * else is plain text: the file title and blurb, recap items, the method, the translation, the tiles, a word's
 * g, en and f.
 *
 * Shape: the file has the shape of the files of CD_DATA (see the header of js/data.js). Its questions are of
 * type "sentence" with kind "translate": the child reads the Latin and builds the English from word tiles.
 *   tiles        the right English, tile by tile, in order: { t: text, w: the index (or indexes) in words
 *                of the Latin word it reads }
 *   translation  the tiles as one sentence (a capital, the commas, the final mark); also: the same tiles in
 *                another right order
 *   decoys       wrong tiles { t, w, k, say }: each the reading a child gives one word when one point goes
 *                wrong; k is the slip (tense, mood, not, voice, noun-number, meaning, number, person,
 *                who-whom), say is what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in a wrong order
 * Each word has its dictionary meaning g (shown on a tap before the answer, so it never tells a form), its
 * meaning in this sentence en and its form f (both shown after the answer).
 *
 * The indirect question: a question that hangs on a verb of asking, knowing or telling. Its first word is a
 * question word (quid, quis, cūr, ubi, quot, quantus) and its verb is a subjunctive. Every word of the question
 * carries cl: true. English says a plain fact in the tense of the subjunctive, never "may" or "might":
 *   after a present or a future main verb   faciat "is doing" (the same time), fēcerit "did" (an earlier time)
 *   after a past main verb                  faceret "was doing" (the same time), fēcisset "had done" (earlier)
 * A verb's form is "3rd sg. perf. subjunctive" or "1st pl. plup. subjunctive"; the passive is a pair, the
 * participle with sim or essem, and both words carry the pair's form: "3rd sg. plup. passive subjunctive".
 * With a noun as its subject the verb's tile has no pronoun (what, the boy, is doing). The question's "not" is
 * nōn, and one tile reads nōn and the verb: "we do not seek".
 *
 * The last sentence has no question word and no verb of asking: ut opens a clause of purpose there, as in
 * chapter 29, so the child tells the two clauses apart.
 *
 * CD_MORE["30t"] = {
 *   chapter: 30, grade: 9,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c30-say  Say It in English: read the Latin as in the homework and build the English from word tiles;
 *              the indirect question after a present verb with the present subjunctive (quid puer faciat, ubi
 *              fūr sit, cūr rīdeam, quid puer cōgitet, quantum perīculum sit, cūr honōrem nōn petāmus) and with
 *              the perfect (quis hoc fēcerit; after the future sciēs, quid invēnerim); after a past verb with the
 *              imperfect (quid puer biberet, ubi essēmus, cūr cēterī discēderent) and with the pluperfect (ubi
 *              fuissem, quot librōs lēgissem, cūr fūr captus esset); the imperfect as "used to" and "was
 *              ...ing" (rogābam, rogābant, quaerēbat); a purpose beside them (ut pecūniam cōnsūmeret).
 *   ]
 * }
 *
 * Words: chapters 1 to 30 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter (cognōscō stands for the headword (cog)nōscō). Forms: the tenses met so far and the four tenses of
 * the subjunctive (chapters 28 to 30).
 */
(function (root) {
  "use strict";

  var TR_PROMPT = "What does it say? Tap the words in order.";
  var UT_G = "so that, to; that; as, when";
  var QUIS_G = "who? what?";

  /** a word: form, job (case key, "pred", "verb" or null), headword, dictionary meaning, meaning here, form */
  function w(form, job, lemma, g, en, f, extra) {
    var o = { w: form, r: job, lemma: lemma, g: g, en: en, f: f };
    if (extra) { for (var k in extra) { o[k] = extra[k]; } }
    return o;
  }
  /** a question: number, words, right tiles [[t, w]], the translation, its other orders, decoys [[t, w, k, say]],
      order [k, say], clues, why */
  function q(n, words, tiles, translation, also, decoys, order, clues, why) {
    var o = { id: "c30-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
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
      w("Rogō", "verb", "rogō", "ask", "I ask", "1st sg. pres."),
      w("quid", "acc", "quis", QUIS_G, "what", "acc. sg.", { cl: true }),
      w("puer", "nom", "puer", "boy", "the boy", "nom. sg.", { cl: true }),
      w("faciat", "verb", "faciō", "make, do", "is doing", "3rd sg. pres. subjunctive", { cl: true, after: "." })],
      [["I ask", 0], ["what", 1], ["the boy", 2], ["is doing", 3]],
      "I ask what the boy is doing.",
      null,
      [["may do", 3, "mood", "After <i>rogō</i> the question tells a plain fact: is doing, not “may do”."],
       ["was doing", 3, "tense", "<i>Rogō</i> is a present, and <i>faciat</i> tells the same time: is doing."],
       ["the boys", 2, "noun-number", "<i>Puer</i> is one boy. “The boys” would be <i>puerī</i>."]],
      ["order", "First <i>rogō</i>, I ask. Then the question in English order: what the boy is doing."],
      [{ say: "The main verb is <i>rogō</i>, a present. So the question tells of now.", eliminates: "tense" },
       { say: "A question after <i>rogō</i> is a plain fact in English. No “may”." }],
      "After <i>rogō</i> the question has its verb in the subjunctive: <i>faciat</i>. English says a plain fact: is doing."),

    q(2, [
      w("Nesciō", "verb", "nesciō", "not know, be ignorant", "I do not know", "1st sg. pres."),
      w("ubi", null, "ubi", "where, when", "where", "adverb", { cl: true }),
      w("fūr", "nom", "fūr", "thief", "the thief", "nom. sg.", { cl: true }),
      w("sit", "verb", "sum", "be", "is", "3rd sg. pres. subjunctive", { cl: true, after: "." })],
      [["I do not know", 0], ["where", 1], ["the thief", 2], ["is", 3]],
      "I do not know where the thief is.",
      null,
      [["was", 3, "tense", "“Was” would be <i>esset</i>, after a past verb. <i>Sit</i> is the present subjunctive: is."],
       ["may be", 3, "mood", "<i>Sit</i> is a subjunctive because the question hangs on <i>nesciō</i>. Say a plain fact: is."],
       ["the thieves", 2, "noun-number", "<i>Fūr</i> is one thief. “The thieves” would be <i>fūrēs</i>."]],
      ["order", "First <i>nesciō</i>, I do not know. Then where, the thief, is."],
      [{ say: "<i>Sit</i> is the subjunctive of <i>est</i>. In such a question: a plain fact.", eliminates: "mood" },
       { say: "<i>Nesciō</i> is a present. So where the thief is now, or was?" }],
      "<i>Ubi fūr sit</i> is an indirect question: it hangs on <i>nesciō</i>, and its verb is the subjunctive <i>sit</i>."),

    q(3, [
      w("Amīcus", "nom", "amīcus", "friend", "the friend", "nom. sg."),
      w("rogat", "verb", "rogō", "ask", "asks", "3rd sg. pres."),
      w("cūr", null, "cūr", "why", "why", "adverb", { cl: true }),
      w("rīdeam", "verb", "rīdeō", "laugh, laugh at", "I am laughing", "1st sg. pres. subjunctive", { cl: true, after: "." })],
      [["the friend", 0], ["asks", 1], ["why", 2], ["I am laughing", 3]],
      "The friend asks why I am laughing.",
      null,
      [["I was laughing", 3, "tense", "<i>Rogat</i> is a present, so <i>rīdeam</i> tells of now: I am laughing."],
       ["I may laugh", 3, "mood", "After <i>cūr</i> the verb <i>rīdeam</i> tells a plain fact: I am laughing."],
       ["the friends", 0, "noun-number", "<i>Amīcus</i> is one friend. “The friends” would be <i>amīcī</i>."]],
      ["order", "First <i>amīcus</i> and <i>rogat</i>: the friend asks. Then why, and the question’s verb."],
      [{ say: "<i>Rīdeam</i> is the present subjunctive: the same time as <i>rogat</i>.", eliminates: "tense" },
       { say: "A question after <i>rogat</i> is a plain fact in English. No “may”." }],
      "<i>Rīdeam</i> is the present subjunctive of <i>rīdeō</i>. After a present verb it tells of the same time: I am laughing."),

    q(4, [
      w("Dīc", "verb", "dīcō", "say, tell, speak; name, call", "tell (sg.)", "imperative sg."),
      w("nōbīs", "dat", "ego", "I", "us", "dat. pl."),
      w("quid", "acc", "quis", QUIS_G, "what", "acc. sg.", { cl: true }),
      w("puer", "nom", "puer", "boy", "the boy", "nom. sg.", { cl: true }),
      w("cōgitet", "verb", "cōgitō", "think, ponder, consider, plan", "is thinking", "3rd sg. pres. subjunctive", { cl: true, after: "." })],
      [["tell (sg.)", 0], ["us", 1], ["what", 2], ["the boy", 3], ["is thinking", 4]],
      "Tell (sg.) us what the boy is thinking.",
      null,
      [["was thinking", 4, "tense", "“Was thinking” would be <i>cōgitāret</i>. <i>Cōgitet</i> is the present subjunctive."],
       ["should think", 4, "mood", "<i>Cōgitet</i> is no wish here. After <i>quid</i> it tells a plain fact: is thinking."],
       ["the boys", 3, "noun-number", "<i>Puer</i> is one boy. “The boys” would be <i>puerī</i>."]],
      ["order", "First the order <i>dīc</i>, then us. Then the question: what the boy is thinking."],
      [{ say: "<i>Dīc</i> is an order given now. So <i>cōgitet</i> tells of now too.", eliminates: "tense" },
       { say: "A question after <i>dīc</i> is a plain fact in English." }],
      "After the order <i>dīc</i> the question has the present subjunctive: <i>cōgitet</i>, with <b>-e-</b> in the first conjugation."),

    q(5, [
      w("Rēx", "nom", "rēx", "king", "the king", "nom. sg."),
      w("expōnit", "verb", "expōnō", "set forth, explain, expose", "explains", "3rd sg. pres."),
      w("quantum", "nom", "quantus", "how large, how great, how much", "how great", "nom. sg.", { cl: true }),
      w("perīculum", "nom", "perīculum", "danger, risk", "the danger", "nom. sg.", { cl: true }),
      w("sit", "verb", "sum", "be", "is", "3rd sg. pres. subjunctive", { cl: true, after: "." })],
      [["the king", 0], ["explains", 1], ["how great", 2], ["the danger", 3], ["is", 4]],
      "The king explains how great the danger is.",
      null,
      [["how many", 2, "meaning", "“How many” is <i>quot</i>. <i>Quantum</i> asks the size: how great."],
       ["was", 4, "tense", "“Was” would be <i>esset</i>. After the present <i>expōnit</i> stands <i>sit</i>: is."],
       ["may be", 4, "mood", "<i>Sit</i> is the subjunctive of an indirect question. English says a plain fact: is."],
       ["the dangers", 3, "noun-number", "<i>Perīculum</i> is one danger. Several would be <i>perīcula</i>."]],
      ["order", "First <i>rēx</i> and <i>expōnit</i>: the king explains. Then how great, the danger, is."],
      [{ say: "The verb <i>expōnit</i> is a present. So the danger is great now.", eliminates: "tense" },
       { say: "<i>Quantum</i> goes with <i>perīculum</i> and asks its size." }],
      "<i>Quantus</i> asks how great. Here it opens an indirect question, so the verb is the subjunctive <i>sit</i>."),

    q(6, [
      w("Rogant", "verb", "rogō", "ask", "they ask", "3rd pl. pres."),
      w("cūr", null, "cūr", "why", "why", "adverb", { cl: true }),
      w("honōrem", "acc", "honor", "honor, esteem; public office", "honor", "acc. sg.", { cl: true }),
      w("nōn", null, "nōn", "not", "not", "adverb", { cl: true }),
      w("petāmus", "verb", "petō", "seek, aim at, beg", "we seek", "1st pl. pres. subjunctive", { cl: true, after: "." })],
      [["they ask", 0], ["why", 1], ["we do not seek", [3, 4]], ["honor", 2]],
      "They ask why we do not seek honor.",
      null,
      [["we seek", [3, 4], "not", "<i>Nōn</i> stands before <i>petāmus</i>: we do <b>not</b> seek."],
       ["we did not seek", [3, 4], "tense", "<i>Rogant</i> is a present, so <i>petāmus</i> tells of now: we do not seek."],
       ["we may not seek", [3, 4], "mood", "After <i>cūr</i> the verb <i>petāmus</i> tells a plain fact: we do not seek."]],
      ["order", "First <i>rogant</i>, they ask. Then why, then <i>nōn petāmus</i> as one tile, then what."],
      [{ say: "The verb <i>rogant</i> is a present. So the question tells of now.", eliminates: "tense" },
       { say: "<i>Nōn</i> stands right before <i>petāmus</i>." }],
      "An indirect question says its “not” with <i>nōn</i>. <i>Petāmus</i> is the present subjunctive of <i>petō</i>."),

    q(7, [
      w("Sciō", "verb", "sciō", "know", "I know", "1st sg. pres."),
      w("quis", "nom", "quis", QUIS_G, "who", "nom. sg.", { cl: true }),
      w("hoc", "acc", "hic", "this; the latter", "this", "acc. sg.", { cl: true }),
      w("fēcerit", "verb", "faciō", "make, do", "did", "3rd sg. perf. subjunctive", { cl: true, after: "." })],
      [["I know", 0], ["who", 1], ["did", 3], ["this", 2]],
      "I know who did this.",
      null,
      [["is doing", 3, "tense", "“Is doing” would be <i>faciat</i>. <i>Fēcerit</i> is the perfect subjunctive: did."],
       ["had done", 3, "tense", "“Had done” is <i>fēcisset</i>, after a past verb. After <i>sciō</i>: <i>fēcerit</i>, did."],
       ["might do", 3, "mood", "After <i>quis</i> the verb <i>fēcerit</i> tells a plain fact: who did this."],
       ["whom", 1, "who-whom", "<i>Quis</i> is the nominative: who did it. “Whom” would be <i>quem</i>."]],
      ["order", "First <i>sciō</i>, I know. Then who, did, this."],
      [{ say: "<i>Fēcerit</i> is built on the perfect <i>fēc-</i>: before the time of <i>sciō</i>.", eliminates: "tense" },
       { say: "<i>Quis</i> is a nominative. Who, or whom?" }],
      "<i>Fēcerit</i> is the perfect subjunctive: <i>fēc-</i> and <b>-erit</b>. After a present verb it tells an earlier time: did."),

    q(8, [
      w("Mox", null, "mox", "soon", "soon", "adverb"),
      w("sciēs", "verb", "sciō", "know", "you (sg.) will know", "2nd sg. fut."),
      w("quid", "acc", "quis", QUIS_G, "what", "acc. sg.", { cl: true }),
      w("invēnerim", "verb", "inveniō", "come upon, find", "I found", "1st sg. perf. subjunctive", { cl: true, after: "." })],
      [["soon", 0], ["you (sg.) will know", 1], ["what", 2], ["I found", 3]],
      "Soon you (sg.) will know what I found.",
      null,
      [["I am finding", 3, "tense", "“I am finding” would be <i>inveniam</i>. <i>Invēnerim</i> is the perfect subjunctive: I found."],
       ["I may find", 3, "mood", "After <i>quid</i> the verb <i>invēnerim</i> tells a plain fact: what I found."],
       ["suddenly", 0, "meaning", "“Suddenly” is <i>repente</i>. <i>Mox</i> is “soon”."]],
      ["order", "First <i>mox</i>, soon, then <i>sciēs</i>. Then the question: what I found."],
      [{ say: "<i>Invēnerim</i> is built on the perfect <i>invēn-</i>: an earlier time.", eliminates: "tense" },
       { say: "<i>Mox</i> tells when you (sg.) will know." }],
      "A future main verb, <i>sciēs</i>, counts like a present. <i>Invēnerim</i>, the perfect subjunctive, tells an earlier time: I found."),

    q(9, [
      w("Māter", "nom", "māter", "mother", "the mother", "nom. sg."),
      w("rogāvit", "verb", "rogō", "ask", "asked", "3rd sg. perf."),
      w("quid", "acc", "quis", QUIS_G, "what", "acc. sg.", { cl: true }),
      w("puer", "nom", "puer", "boy", "the boy", "nom. sg.", { cl: true }),
      w("biberet", "verb", "bibō", "drink", "was drinking", "3rd sg. impf. subjunctive", { cl: true, after: "." })],
      [["the mother", 0], ["asked", 1], ["what", 2], ["the boy", 3], ["was drinking", 4]],
      "The mother asked what the boy was drinking.",
      null,
      [["had drunk", 4, "tense", "“Had drunk” would be <i>bibisset</i>. <i>Biberet</i> tells the same time: was drinking."],
       ["might drink", 4, "mood", "After <i>quid</i> the verb <i>biberet</i> tells a plain fact: was drinking."],
       ["the boys", 3, "noun-number", "<i>Puer</i> is one boy. “The boys” would be <i>puerī</i>."]],
      ["order", "First <i>māter</i> and <i>rogāvit</i>: the mother asked. Then what, the boy, and the verb."],
      [{ say: "<i>Biberet</i> is the infinitive <i>bibere</i> with <b>-t</b>: the same time as <i>rogāvit</i>.", eliminates: "tense" },
       { say: "A question after <i>rogāvit</i>: a plain fact in English." }],
      "After a past verb the question has the imperfect subjunctive for the same time: <i>biberet</i>, was drinking."),

    q(10, [
      w("Puer", "nom", "puer", "boy", "the boy", "nom. sg."),
      w("quaerēbat", "verb", "quaerō", "seek, look for; ask, inquire", "was asking", "3rd sg. impf."),
      w("ubi", null, "ubi", "where, when", "where", "adverb", { cl: true }),
      w("essēmus", "verb", "sum", "be", "we were", "1st pl. impf. subjunctive", { cl: true, after: "." })],
      [["the boy", 0], ["was asking", 1], ["where", 2], ["we were", 3]],
      "The boy was asking where we were.",
      null,
      [["we are", 3, "tense", "<i>Quaerēbat</i> is past, so <i>essēmus</i> tells that time: where we were."],
       ["we had been", 3, "tense", "“We had been” would be <i>fuissēmus</i>. <i>Essēmus</i> tells the same time: we were."],
       ["we might be", 3, "mood", "<i>Essēmus</i> is a subjunctive because the clause is a question. English: we were."]],
      ["order", "First <i>puer</i> and <i>quaerēbat</i>: the boy was asking. Then where, then <i>essēmus</i>."],
      [{ say: "<i>Quaerēbat</i>, with <b>-bā-</b>, is past. <i>Essēmus</i> tells the same time.", eliminates: "tense" },
       { say: "A question after <i>quaerēbat</i>: a plain fact in English." }],
      "<i>Essēmus</i> is the imperfect subjunctive of <i>sum</i>. After the past <i>quaerēbat</i> it tells the same time: we were."),

    q(11, [
      w("Rogābam", "verb", "rogō", "ask", "I used to ask", "1st sg. impf."),
      w("cūr", null, "cūr", "why", "why", "adverb", { cl: true }),
      w("cēterī", "nom", "cēterī", "the remaining, the rest", "the others", "nom. pl.", { cl: true }),
      w("discēderent", "verb", "discēdō", "go away, depart", "(they) were going away", "3rd pl. impf. subjunctive", { cl: true, after: "." })],
      [["I used to ask", 0], ["why", 1], ["the others", 2], ["were going away", 3]],
      "I used to ask why the others were going away.",
      null,
      [["had gone away", 3, "tense", "“Had gone away” would be <i>discessissent</i>. <i>Discēderent</i> tells the same time."],
       ["might go away", 3, "mood", "After <i>cūr</i> the verb <i>discēderent</i> tells a plain fact: were going away."],
       ["I ask", 0, "tense", "“I ask” is <i>rogō</i>. <i>Rogābam</i>, with <b>-bā-</b>, is the past: I used to ask."]],
      ["order", "First <i>rogābam</i>, I used to ask. Then why, the others, and the question’s verb."],
      [{ say: "<i>Rogābam</i> has <b>-bā-</b>: a past. And <i>discēderent</i> tells the same time.", eliminates: "tense" },
       { say: "The question after <i>rogābam</i> is a plain fact in English." }],
      "<i>Discēderent</i> is the imperfect subjunctive: the infinitive <i>discēdere</i> with <b>-nt</b>. The same time as <i>rogābam</i>."),

    q(12, [
      w("Pater", "nom", "pater", "father", "the father", "nom. sg."),
      w("rogāvit", "verb", "rogō", "ask", "asked", "3rd sg. perf."),
      w("ubi", null, "ubi", "where, when", "where", "adverb", { cl: true }),
      w("fuissem", "verb", "sum", "be", "I had been", "1st sg. plup. subjunctive", { cl: true, after: "." })],
      [["the father", 0], ["asked", 1], ["where", 2], ["I had been", 3]],
      "The father asked where I had been.",
      null,
      [["I was", 3, "tense", "“I was” would be <i>essem</i>. <i>Fuissem</i> tells a time before <i>rogāvit</i>: I had been."],
       ["I have been", 3, "tense", "“I have been” is <i>fuerim</i>, after a present verb. After <i>rogāvit</i>: <i>fuissem</i>."],
       ["I might be", 3, "mood", "After <i>ubi</i> the verb <i>fuissem</i> tells a plain fact: where I had been."]],
      ["order", "First <i>pater</i> and <i>rogāvit</i>: the father asked. Then where, then <i>fuissem</i>."],
      [{ say: "<i>Fuissem</i> is built on the perfect <i>fu-</i>: a time before <i>rogāvit</i>.", eliminates: "tense" },
       { say: "A question after <i>rogāvit</i>: a plain fact in English." }],
      "<i>Fuissem</i> is the pluperfect subjunctive of <i>sum</i>: <i>fu-</i> and <b>-issem</b>. After a past verb it tells an earlier time."),

    q(13, [
      w("Rogābant", "verb", "rogō", "ask", "they used to ask", "3rd pl. impf."),
      w("quot", "acc", "quot", "how many, as many as", "how many", "acc. pl.", { of: 2, cl: true }),
      w("librōs", "acc", "liber", "book", "books", "acc. pl.", { cl: true }),
      w("lēgissem", "verb", "legō", "pick out, choose; read", "I had read", "1st sg. plup. subjunctive", { cl: true, after: "." })],
      [["they used to ask", 0], ["how many", 1], ["books", 2], ["I had read", 3]],
      "They used to ask how many books I had read.",
      null,
      [["I was reading", 3, "tense", "“I was reading” would be <i>legerem</i>. <i>Lēgissem</i> tells an earlier time: I had read."],
       ["I might read", 3, "mood", "After <i>quot</i> the verb <i>lēgissem</i> tells a plain fact: I had read."],
       ["how great", 1, "meaning", "“How great” is <i>quantus</i>. <i>Quot</i> asks the number: how many."]],
      ["order", "First <i>rogābant</i>, they used to ask. Then how many books, then <i>lēgissem</i>."],
      [{ say: "<i>Lēgissem</i> is built on the perfect <i>lēg-</i>: before the time of <i>rogābant</i>.", eliminates: "tense" },
       { say: "<i>Quot</i> asks a number." }],
      "<i>Lēgissem</i> is the pluperfect subjunctive: <i>lēg-</i> and <b>-issem</b>. After a past verb: I had read."),

    q(14, [
      w("Audīvī", "verb", "audiō", "hear, listen to", "I heard", "1st sg. perf."),
      w("cūr", null, "cūr", "why", "why", "adverb", { cl: true }),
      w("fūr", "nom", "fūr", "thief", "the thief", "nom. sg.", { cl: true }),
      w("captus", "verb", "capiō", "take, capture, seize, get", "had been caught", "3rd sg. plup. passive subjunctive", { cl: true, pv: 4 }),
      w("esset", "verb", "sum", "be", "had been caught", "3rd sg. plup. passive subjunctive", { cl: true, pv: 3, of: 3, after: "." })],
      [["I heard", 0], ["why", 1], ["the thief", 2], ["had been caught", [3, 4]]],
      "I heard why the thief had been caught.",
      null,
      [["has been caught", [3, 4], "tense", "“Has been caught” is <i>captus sit</i>, after a present verb. After <i>audīvī</i>: <i>esset</i>."],
       ["had caught", [3, 4], "voice", "<i>Captus esset</i> is passive. The thief caught no one: the thief had been caught."],
       ["might be caught", [3, 4], "mood", "After <i>cūr</i> the verb tells a plain fact: had been caught, not “might be”."]],
      ["order", "First <i>audīvī</i>, I heard. Then why, the thief, and both words of the verb as one tile."],
      [{ say: "<i>Captus esset</i>: a participle with <i>esset</i>, a time before <i>audīvī</i>.", eliminates: "tense" },
       { say: "A participle with a form of <i>sum</i> is passive: the thief did not act." }],
      "The pluperfect passive subjunctive is the participle with <i>essem</i>: <i>captus esset</i>, had been caught."),

    q(15, [
      w("Fūr", "nom", "fūr", "thief", "the thief", "nom. sg."),
      w("discessit", "verb", "discēdō", "go away, depart", "went away", "3rd sg. perf."),
      w("ut", null, "ut", UT_G, "to", "conjunction", { cl: true }),
      w("pecūniam", "acc", "pecūnia", "money", "the money", "acc. sg.", { cl: true }),
      w("cōnsūmeret", "verb", "cōnsūmō", "consume, use up", "use up", "3rd sg. impf. subjunctive", { cl: true, after: "." })],
      [["the thief", 0], ["went away", 1], ["to use up", [2, 4]], ["the money", 3]],
      "The thief went away to use up the money.",
      null,
      [["used up", [2, 4], "mood", "<i>Ut cōnsūmeret</i> tells why the thief went away: a purpose, to use up."],
       ["to be used up", [2, 4], "voice", "<i>Cōnsūmeret</i> ends in <b>-t</b>: active. The thief uses up the money."],
       ["the thieves", 0, "noun-number", "<i>Fūr</i> is one thief. “The thieves” would be <i>fūrēs</i>."]],
      ["order", "First <i>fūr</i> and <i>discessit</i>: the thief went away. Then <i>ut</i> with its verb, then what."],
      [{ say: "The clause’s verb <i>cōnsūmeret</i> ends in <b>-t</b>. Who uses up the money?", eliminates: "voice" },
       { say: "No question word here: <i>ut</i> opens a purpose, not a question." }],
      "No question word and no verb of asking: <i>ut cōnsūmeret</i> is a purpose. The imperfect subjunctive again, in another clause.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["30t"] = {
    chapter: 30, grade: 9,
    method: [
      { title: "Read the verb", text: "Find the main verb first: who acts, one or more, and when." },
      { title: "Question word?", text: "After a verb of asking or knowing, quid, cūr or ubi opens a question. Its verb is a subjunctive." },
      { title: "Which time?", text: "faciat: is doing. fēcerit: did. After a past verb, faceret: was doing. fēcisset: had done." }
    ],
    files: [{
      id: "c30-say", n: 14, title: "Say It in English",
      blurb: "Read the Latin, build the English: “I know who did this”.",
      briefing: [
        { mood: "wave", say: "A sentence in Latin, and English words to build it with. Some of the words are traps." },
        { mood: "point", show: "recap", say: "My method: the verb first. After a verb of asking or knowing, look for a question word: <i>quid</i>, <i>cūr</i>, <i>ubi</i>." },
        { mood: "think", say: "The question’s verb is a subjunctive, but English says a plain fact: <i>quid puer faciat</i>, “what the boy is doing”." },
        { mood: "think", say: "Its tense tells the time. <i>Faciat</i> and <i>faceret</i>: the same time as the main verb. <i>Fēcerit</i> and <i>fēcisset</i>: before it." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "rogō quid faciās: what you (sg.) are doing." },
        { k: "verb", text: "sciō quis fēcerit: I know who did it." },
        { k: "verb", text: "quid puer faceret: what the boy was doing." },
        { k: "verb", text: "ubi fuissem: where I had been." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
