/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 25 (8th grade, Latin II), add-on "25t" (2.28).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["25t"] and has no other effect. The game loads it with the
 * files of chapter 25 (chapter 25's entry in js/courses.js names it in more) and adds its file after them.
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
 *                wrong; k is the slip (number, noun-number, tense, voice, infinitive, preposition, meaning,
 *                lookalike), say is what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in a wrong order
 * Each word has its dictionary meaning g (shown on a tap before the answer, so it never tells a form), its
 * meaning in this sentence en and its form f (both shown after the answer). A describing word has of, the
 * index of its noun in words.
 *
 * The indirect statement: after a head verb of saying, knowing, thinking or perceiving the statement's
 * subject is an accusative and its verb an infinitive. The two words name each other with stmt (the index of
 * the other). Latin has no word for "that": the subject's tile says it ("that the boy"), and the infinitive's
 * tile is a verb with that subject, its time counted from the head verb: after a present head "is coming",
 * "has come", "will come"; after a past head "was coming", "had come", "would come".
 *
 * The future infinitive and the perfect passive infinitive are one verb in two words, the participle and
 * esse: each carries pv, the index of the other, and both carry the form ("fut. infinitive", "perf. passive
 * infinitive") and the English of the pair; one tile reads both. The participle carries stmt and agrees with
 * the statement's subject.
 *
 * CD_MORE["25t"] = {
 *   chapter: 25, grade: 8,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c25-say  Say It in English: read the Latin as in the homework and build the English from word tiles;
 *              ten indirect statements: the present infinitive after a present head (venīre, vidēre, esse)
 *              and after a past one (labōrāre, laudārī), the perfect (vēnisse, fēcisse), the future
 *              (ventūrum esse, ventūrās esse) and the perfect passive (missum esse); the subject a noun, eōs,
 *              eum or sē; the heads dīcō, crēdō, putō, spērō, nūntiō, sciō, negō, nesciō, sentiō; then
 *              geminus, dehinc and suscipiō, ferōx and iaceō in two plain sentences.
 *   ]
 * }
 *
 * Words: chapters 1 to 25 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter. Forms: the tenses met so far, active and passive, and the five infinitives.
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
    var o = { id: "c25-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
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
  /** an infinitive of two words, the participle and esse (i: the participle's index in words; s: its subject's) */
  function ie(i, form, lemma, g, en, f, s) {
    return [w(form, "verb", lemma, g, en, f, { pv: i + 1, stmt: s }),
      w("esse", "verb", "sum", "be", en, f, { pv: i, of: i, after: "." })];
  }

  var QUESTIONS = [
    q(1, [
      w("Puella", "nom", "puella", "girl", "the girl", "nom. sg."),
      w("dīcit", "verb", "dīcō", "say, tell, speak", "says", "3rd sg. pres."),
      w("puerum", "acc", "puer", "boy", "that the boy", "acc. sg.", { stmt: 3 }),
      w("venīre", "verb", "veniō", "come", "is coming", "infinitive", { stmt: 2, after: "." })],
      [["the girl", 0], ["says", 1], ["that the boy", 2], ["is coming", 3]],
      "The girl says that the boy is coming.",
      null,
      [["to come", 3, "infinitive", "After <i>dīcit</i>, <i>venīre</i> is the boy’s verb, not “to come”: he is coming."],
       ["came", 3, "tense", "“Came” would be <i>vēnisse</i>. <i>Venīre</i>, in <b>-re</b>, is the same time as <i>dīcit</i>: is coming."],
       ["that the boys", 2, "noun-number", "<i>Puerum</i>, with <b>-um</b>, is one boy. More: <i>puerōs</i>."]],
      ["order", "Say who speaks, then <i>dīcit</i>, then what she says: that the boy is coming."],
      [{ say: "Look at the verb <i>dīcit</i>, a verb of saying. Is <i>venīre</i> “to come” here?", eliminates: "infinitive" },
       { say: "<i>Venīre</i> ends in <b>-re</b>: the same time as <i>dīcit</i>, or before it?" }],
      "After <i>dīcit</i> Latin has no word for “that”: the subject is an accusative, <i>puerum</i>, its verb an infinitive, <i>venīre</i>."),

    q(2, [
      w("Nauta", "nom", "nauta", "sailor", "the sailor", "nom. sg."),
      w("crēdit", "verb", "crēdō", "believe, trust", "believes", "3rd sg. pres."),
      w("sē", "acc", "suī", "himself, herself, themselves", "that he", "acc. sg.", { stmt: 4 }),
      w("īnsulam", "acc", "īnsula", "island", "the island", "acc. sg."),
      w("vidēre", "verb", "videō", "see", "sees", "infinitive", { stmt: 2, after: "." })],
      [["the sailor", 0], ["believes", 1], ["that he", 2], ["sees", 4], ["the island", 3]],
      "The sailor believes that he sees the island.",
      null,
      [["that they", 2, "number", "<i>Sē</i> is the subject of <i>crēdit</i> again, and <i>nauta</i> is one man: that he."],
       ["saw", 4, "tense", "“Saw” would be <i>vīdisse</i>. <i>Vidēre</i>, in <b>-re</b>, is the same time as <i>crēdit</i>: sees."],
       ["the islands", 3, "noun-number", "<i>Īnsulam</i>, with <b>-am</b>, is one island. More: <i>īnsulās</i>."]],
      ["order", "Say who believes, then <i>crēdit</i>, then the statement: that he sees, and what."],
      [{ say: "Look at the verb <i>crēdit</i>: <i>vidēre</i> is the same time as it. Now, or before?", eliminates: "tense" },
       { say: "<i>Sē</i> points back to the subject of <i>crēdit</i>. Who believes?" }],
      "<i>Sē</i> is the sailor himself: he believes that he sees it. Another man would be <i>eum</i>."),

    q(3, [
      w("Putō", "verb", "putō", "think, suppose", "I think", "1st sg. pres."),
      w("eōs", "acc", "is", "he, she, it", "that they", "acc. pl.", { stmt: 2 }),
      w("vēnisse", "verb", "veniō", "come", "have come", "perf. infinitive", { stmt: 1, after: "." })],
      [["I think", 0], ["that they", 1], ["have come", 2]],
      "I think that they have come.",
      null,
      [["are coming", 2, "tense", "“Are coming” would be <i>venīre</i>. <i>Vēnisse</i>, with <b>-isse</b>, is before <i>putō</i>: have come."],
       ["will come", 2, "tense", "“Will come” would be <i>ventūrōs esse</i>. <i>Vēnisse</i>, with <b>-isse</b>, is before: have come."],
       ["that he", 1, "noun-number", "<i>Eōs</i>, with <b>-ōs</b>, is several: that they. “That he” would be <i>eum</i>."]],
      ["order", "Start with <i>putō</i>, I think. Then the statement: that they have come."],
      [{ say: "Look at the verb <i>putō</i>, then at <i>vēnisse</i>: <b>-isse</b> on the perfect stem. Before, or after?", eliminates: "tense" },
       { say: "<i>Eōs</i> ends in <b>-ōs</b>: one person, or several?" }],
      "<b>-isse</b> on the perfect stem, <i>vēn-</i>, is the perfect infinitive: before the head verb. After <i>putō</i>: “have come” or “came”."),

    q(4, [
      w("Magister", "nom", "magister", "teacher", "the teacher", "nom. sg."),
      w("dīcēbat", "verb", "dīcō", "say, tell, speak", "used to say", "3rd sg. impf."),
      w("puerōs", "acc", "puer", "boy", "that the boys", "acc. pl.", { stmt: 3 }),
      w("labōrāre", "verb", "labōrō", "work, labor", "were working", "infinitive", { stmt: 2, after: "." })],
      [["the teacher", 0], ["used to say", 1], ["that the boys", 2], ["were working", 3]],
      "The teacher used to say that the boys were working.",
      null,
      [["had worked", 3, "tense", "“Had worked” would be <i>labōrāvisse</i>. <i>Labōrāre</i> is the same time: were working."],
       ["to work", 3, "infinitive", "After <i>dīcēbat</i>, <i>labōrāre</i> is the boys’ verb, not “to work”: they were working."]],
      ["order", "Say who spoke, then <i>dīcēbat</i>, then the statement: that the boys were working."],
      [{ say: "Look at the verb <i>dīcēbat</i>, past. <i>Labōrāre</i> is the same time: were, or had?", eliminates: "tense" },
       { say: "<i>Puerōs</i> is the subject of <i>labōrāre</i>: English gives it a verb with “were”, not “to”." }],
      "The present infinitive is the same time as its head verb. The head is past, <i>dīcēbat</i>, so English says “were working”."),

    q(5, [
      w("Māter", "nom", "māter", "mother", "the mother", "nom. sg."),
      w("spērat", "verb", "spērō", "hope for, hope (that)", "hopes", "3rd sg. pres."),
      w("fīlium", "acc", "fīlius", "son", "that the son", "acc. sg.", { stmt: 3 })].concat(
      ie(3, "ventūrum", "veniō", "come", "will come", "fut. infinitive", 2)),
      [["the mother", 0], ["hopes", 1], ["that the son", 2], ["will come", [3, 4]]],
      "The mother hopes that the son will come.",
      null,
      [["has come", [3, 4], "tense", "“Has come” would be <i>vēnisse</i>. <i>Ventūrum esse</i> is after <i>spērat</i>: will come."],
       ["hoped", 1, "tense", "<i>Spērat</i>, with <b>-at</b>, is now: hopes. “Hoped” would be <i>spērāvit</i>."],
       ["that the sons", 2, "noun-number", "<i>Fīlium</i>, with <b>-um</b>, is one son. More: <i>fīliōs</i>, and then <i>ventūrōs esse</i>."]],
      ["order", "Say who hopes, then <i>spērat</i>, then the statement: that the son will come."],
      [{ say: "Look at the verb <i>spērat</i>, now. <i>Ventūrum esse</i> has <b>-ūr-</b>: before, or later?", eliminates: "tense" },
       { say: "<i>Fīlium</i> ends in <b>-um</b>: one son, or several?" }],
      "<i>Ventūrum esse</i>, the future participle with <i>esse</i>, is the future infinitive: after the head verb. <b>-um</b> agrees with <i>fīlium</i>."),

    q(6, [
      w("Amīcus", "nom", "amīcus", "friend", "the friend", "nom. sg."),
      w("nūntiāvit", "verb", "nūntiō", "announce, report, relate", "announced", "3rd sg. perf."),
      w("nāvēs", "acc", "nāvis", "ship, boat", "that the ships", "acc. pl.", { stmt: 3 })].concat(
      ie(3, "ventūrās", "veniō", "come", "would come", "fut. infinitive", 2)),
      [["the friend", 0], ["announced", 1], ["that the ships", 2], ["would come", [3, 4]]],
      "The friend announced that the ships would come.",
      null,
      [["had come", [3, 4], "tense", "“Had come” would be <i>vēnisse</i>. <i>Ventūrās esse</i> is after <i>nūntiāvit</i>: would come."],
       ["that the ship", 2, "noun-number", "<i>Nāvēs</i> with <i>ventūrās</i> is several ships. One: <i>nāvem ventūram esse</i>."]],
      ["order", "Say who announced it, then <i>nūntiāvit</i>, then that the ships would come."],
      [{ say: "Look at the verb <i>nūntiāvit</i>, past. <i>Ventūrās esse</i> comes after it: had, or would?", eliminates: "tense" },
       { say: "<i>Ventūrās</i> ends in <b>-ās</b>, as feminine plurals do: one ship, or several?" }],
      "After a past head verb, <i>nūntiāvit</i>, the future infinitive is “would come”. <b>-ās</b> agrees with <i>nāvēs</i>, feminine plural."),

    q(7, [
      w("Sciō", "verb", "sciō", "know", "I know", "1st sg. pres."),
      w("dōnum", "acc", "dōnum", "gift, present", "that the gift", "acc. sg.", { stmt: 2 })].concat(
      ie(2, "missum", "mittō", "send, let go", "has been sent", "perf. passive infinitive", 1)),
      [["I know", 0], ["that the gift", 1], ["has been sent", [2, 3]]],
      "I know that the gift has been sent.",
      null,
      [["is being sent", [2, 3], "tense", "“Is being sent” would be <i>mittī</i>. <i>Missum esse</i> is before <i>sciō</i>: has been sent."],
       ["has sent", [2, 3], "voice", "<i>Missum esse</i> is passive: the gift was sent. “Has sent” would be <i>mīsisse</i>."],
       ["that the gifts", 1, "noun-number", "<i>Dōnum</i>, with <b>-um</b>, is one gift. More: <i>dōna</i>, and then <i>missa esse</i>."]],
      ["order", "Start with <i>sciō</i>, I know. Then the statement: that the gift has been sent."],
      [{ say: "Look at the verb <i>sciō</i>, then at <i>missum esse</i>: did the gift send, or was it sent?", eliminates: "voice" },
       { say: "<i>Missum</i> is the perfect participle: is the sending going on, or over?" }],
      "<i>Missum esse</i>, the perfect participle with <i>esse</i>, is the perfect passive infinitive: has been sent. <b>-um</b> agrees with <i>dōnum</i>."),

    q(8, [
      w("Puer", "nom", "puer", "boy", "the boy", "nom. sg."),
      w("negābat", "verb", "negō", "deny, say that... not", "used to deny", "3rd sg. impf."),
      w("sē", "acc", "suī", "himself, herself, themselves", "that he", "acc. sg.", { stmt: 4 }),
      w("hoc", "acc", "hic", "this", "this", "acc. sg."),
      w("fēcisse", "verb", "faciō", "make, do", "had done", "perf. infinitive", { stmt: 2, after: "." })],
      [["the boy", 0], ["used to deny", 1], ["that he", 2], ["had done", 4], ["this", 3]],
      "The boy used to deny that he had done this.",
      null,
      [["was doing", 4, "tense", "“Was doing” would be <i>facere</i>. <i>Fēcisse</i>, with <b>-isse</b>, is before <i>negābat</i>: had done."],
       ["denies", 1, "tense", "<i>Negābat</i>, with <b>-bā-</b>, is past: used to deny. “Denies”, now, would be <i>negat</i>."],
       ["that they", 2, "number", "<i>Sē</i> is the subject of <i>negābat</i> again, and <i>puer</i> is one boy: that he."]],
      ["order", "Say who denied it, then <i>negābat</i>, then the statement: that he had done this."],
      [{ say: "Look at the verb <i>negābat</i>, past. <i>Fēcisse</i> is before it: was, or had?", eliminates: "tense" },
       { say: "<i>Sē</i> points back to the subject of <i>negābat</i>. Who denied it?" }],
      "<i>Negābat</i>, “used to deny”, says that it was not so. <i>Fēcisse</i> is before a past head verb: had done."),

    q(9, [
      w("Nesciō", "verb", "nesciō", "not know, be ignorant", "I do not know", "1st sg. pres."),
      w("eum", "acc", "is", "he, she, it", "that he", "acc. sg.", { stmt: 3 }),
      w("hīc", null, "hīc", "here", "here", "adverb"),
      w("esse", "verb", "sum", "be", "is", "infinitive", { stmt: 1, after: "." })],
      [["I do not know", 0], ["that he", 1], ["is", 3], ["here", 2]],
      "I do not know that he is here.",
      null,
      [["was", 3, "tense", "“Was” would be <i>fuisse</i>. <i>Esse</i> is the same time as <i>nesciō</i>: is."],
       ["this", 2, "lookalike", "<i>Hīc</i>, with long <b>ī</b>, is the adverb “here”. “This” is <i>hic</i>, with short <b>i</b>."],
       ["that they", 1, "noun-number", "<i>Eum</i>, with <b>-um</b>, is one man: that he. “That they” would be <i>eōs</i>."]],
      ["order", "Start with <i>nesciō</i>, I do not know. Then the statement: that he is here."],
      [{ say: "Look at the verb <i>nesciō</i>, then at <i>esse</i>, the present infinitive: the same time, or before?", eliminates: "tense" },
       { say: "<i>Hīc</i> has a long <b>ī</b>. Is it the pronoun, or a word for a place?" }],
      "<i>Nesciō</i> is <i>sciō</i> with <i>ne-</i>: I do not know. <i>Eum</i> is another man: the speaker himself would be <i>mē</i>."),

    q(10, [
      w("Puerī", "nom", "puer", "boy", "the boys", "nom. pl."),
      w("sēnsērunt", "verb", "sentiō", "feel, perceive", "(they) felt", "3rd pl. perf."),
      w("sē", "acc", "suī", "himself, herself, themselves", "that they", "acc. pl.", { stmt: 3 }),
      w("laudārī", "verb", "laudō", "praise", "were being praised", "passive infinitive", { stmt: 2, after: "." })],
      [["the boys", 0], ["felt", 1], ["that they", 2], ["were being praised", 3]],
      "The boys felt that they were being praised.",
      null,
      [["were praising", 3, "voice", "<i>Laudārī</i>, in <b>-rī</b>, is passive: done to them. “Were praising” would be <i>laudāre</i>."],
       ["had been praised", 3, "tense", "“Had been praised” would be <i>laudātōs esse</i>. <i>Laudārī</i> is the same time."],
       ["that he", 2, "number", "<i>Sē</i> is the subject of <i>sēnsērunt</i> again, and <i>puerī</i> are several: that they."]],
      ["order", "Say who felt it, then <i>sēnsērunt</i>, then that they were being praised."],
      [{ say: "Look at the verb <i>sēnsērunt</i>. <i>Laudārī</i> ends in <b>-rī</b>: praising, or praised?", eliminates: "voice" },
       { say: "<i>Sē</i> points back to the subject of <i>sēnsērunt</i>: one boy, or several?" }],
      "<i>Laudārī</i>, in <b>-rī</b>, is the present passive infinitive: the same time as <i>sēnsērunt</i>, and done to them."),

    q(11, [
      w("Frātrēs", "nom", "frāter", "brother", "the brothers", "nom. pl."),
      w("geminī", "nom", "geminus", "twin", "twin", "nom. pl.", { of: 0 }),
      w("dehinc", null, "dehinc", "then, next", "then", "adverb"),
      w("labōrem", "acc", "labor", "labor, work, toil", "the work", "acc. sg."),
      w("suscēpērunt", "verb", "suscipiō", "undertake", "(they) undertook", "3rd pl. perf.", { after: "." })],
      [["the twin brothers", [1, 0]], ["then", 2], ["undertook", 4], ["the work", 3]],
      "The twin brothers then undertook the work.",
      ["Then the twin brothers undertook the work."],
      [["undertake", 4, "tense", "<i>Suscēpērunt</i>, with <b>-ērunt</b>, is done: undertook. “Undertake” is <i>suscipiunt</i>."],
       ["here", 2, "meaning", "<i>Dehinc</i> is “then”, “next”. “Here” is <i>hīc</i>."],
       ["the twin brother", [1, 0], "noun-number", "<i>Frātrēs</i> with <i>suscēpērunt</i> is several brothers. One: <i>frāter geminus</i>."]],
      ["order", "<i>Dehinc</i>, “then”, may come first or after the brothers. The work comes last."],
      [{ say: "Look at the verb <i>suscēpērunt</i>: what does <b>-ērunt</b> say about the time?", eliminates: "tense" },
       { say: "<i>Dehinc</i> tells what comes next in a story. Which English word does that?" }],
      "<i>Suscēpērunt</i> is from <i>suscipiō</i>, <i>capiō</i> with <i>sub</i>: take up, undertake. Its perfect: <i>suscēpī</i>, like <i>cēpī</i>."),

    q(12, [
      w("Equus", "nom", "equus", "horse", "the horse", "nom. sg."),
      w("ferōx", "nom", "ferōx", "fierce, savage", "fierce", "nom. sg.", { of: 0 }),
      w("in", null, "in", "in, on", "in", "preposition"),
      w("agrō", "abl", "ager", "field, farm", "the field", "abl. sg."),
      w("iacēbat", "verb", "iaceō", "lie", "was lying", "3rd sg. impf.", { after: "." })],
      [["the fierce horse", [1, 0]], ["was lying", 4], ["in the field", [2, 3]]],
      "The fierce horse was lying in the field.",
      null,
      [["lies", 4, "tense", "<i>Iacēbat</i>, with <b>-bā-</b>, went on in the past: was lying. “Lies”, now, would be <i>iacet</i>."],
       ["was throwing", 4, "lookalike", "<i>Iaceō</i>, <i>iacēre</i>, is “lie”. “Throw” is <i>iaciō</i>, <i>iacere</i>: it would be <i>iaciēbat</i>."],
       ["into the field", [2, 3], "preposition", "<i>Agrō</i> is the ablative: after <i>in</i>, where. “Into the field” would be <i>in agrum</i>."]],
      ["order", "Say the horse first, <i>equus ferōx</i>, then what it was doing, then where: <i>in agrō</i>."],
      [{ say: "Look at the verb <i>iacēbat</i>: what does <b>-bā-</b> say about the time?", eliminates: "tense" },
       { say: "<i>Iacēbat</i> has <b>ē</b>, the second conjugation: <i>iaceō</i>, not <i>iaciō</i>. Lie, or throw?" }],
      "<i>Iaceō</i>, “lie”, is of the second conjugation: <i>iacēbat</i>. <i>Iaciō</i>, “throw”, would be <i>iaciēbat</i>.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["25t"] = {
    chapter: 25, grade: 8,
    method: [
      { title: "Read the verb", text: "Find the verb with a person first: who acts, one or more, and when." },
      { title: "A statement?", text: "After a verb of saying or thinking: an accusative and an infinitive. Say “that”, then the accusative as subject." },
      { title: "Count the time", text: "From the head verb: -re the same time, -isse before, -ūrum esse after. After a past head: was, had, would." }
    ],
    files: [{
      id: "c25-say", n: 12, title: "Say It in English",
      blurb: "Read the Latin, build the English: “says that the boy is coming”.",
      briefing: [
        { mood: "wave", say: "A sentence in Latin, and English words to build it with. Some of the words are traps." },
        { mood: "point", show: "recap", say: "My method: the verb with a person first. Does it say, think, know or feel? Then look for an accusative and an infinitive." },
        { mood: "think", say: "Latin has no word for “that”. <i>Dīcit puerum venīre</i>: she says that the boy is coming. The accusative is the subject." },
        { mood: "think", say: "Count the time from the head verb. After <i>dīxit</i>: <i>venīre</i>, was coming; <i>vēnisse</i>, had come; <i>ventūrum esse</i>, would come." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "acc", text: "dīcit puerum venīre: says that the boy is coming." },
        { k: "verb", text: "-isse: before the head verb. -ūrum esse: after it." },
        { k: "verb", text: "After a past head verb: was, had, would." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
