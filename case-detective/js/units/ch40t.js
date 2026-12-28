/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 40 (9th grade, Latin III), add-on "40t" (2.43).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["40t"] and has no other effect. The game loads it with the
 * files of chapter 40 (chapter 40's entry in js/courses.js names it in more) and adds its file after them.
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
 *                wrong; k is the slip (voice, tense, mood, not, person, number, noun-number, participle,
 *                infinitive, command, describes, preposition), say is what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in a wrong order
 * Each word has its dictionary meaning g (shown on a tap before the answer, so it never tells a form), its
 * meaning in this sentence en and its form f (both shown after the answer).
 *
 * A yes-or-no question opens with a word in -ne (ne: true), with "nōnne" or with "num". The first asks openly ("is the queen
 * just"). "Nōnne" expects "yes": a statement and a short question, "you (pl.) fear the tyrant", "don't you". "Num" expects "no":
 * a statement with a "not" that Latin leaves out, "your (sg.) wife is not sleeping", "is she". The tile of nōnne or num is the
 * short question; the comma before it stands in the translation only.
 *   num after a verb of asking   "whether": it opens an indirect question (cl: true), whose verb is a subjunctive
 *   nē, ut after timeō, metuō,   a clause of fear (cl: true): nē is "that", ut is "that ... not" (the "not" stands on the verb's
 *   vereor                       tile); the present subjunctive is "will", the imperfect subjunctive "would"
 *   a noun of description        a genitive ("of great mercy") or an ablative ("with a huge nose") with its adjective, one tile;
 *                                of is the index of the noun it describes
 *   tot ... quot                 "as many ... as": quot opens a half with a verb of its own (cl: true)
 *
 * CD_MORE["40t"] = {
 *   chapter: 40, grade: 9,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c40-say  Say It in English: read the Latin as in the homework and build the English from word tiles.
 *   ]
 * }
 *
 * Words: chapters 1 to 40 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter. Forms: the tenses met so far and the four tenses of the subjunctive (chapters 28 to 30).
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
    var o = { id: "c40-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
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
      w("Estne", "verb", "sum", "be", "is", "3rd sg. pres.", { ne: true }),
      w("rēgīna", "nom", "rēgīna", "queen", "the queen", "nom. sg."),
      w("iūsta", "nom", "iūstus", "just, right", "just", "nom. sg.", { of: 1, after: "?" })],
      [["is", 0], ["the queen", 1], ["just", 2]],
      "Is the queen just?",
      null,
      [["was", 0, "tense", "“Was” would be <i>eratne</i> or <i>fuitne</i>. <i>Estne</i> is now: is."],
       ["the queens", 1, "number", "“The queens” would be <i>rēgīnae</i>, with <i>suntne</i>. <i>Rēgīna</i> is one."],
       ["good", 2, "meaning", "“Good” would be <i>bona</i>. <i>Iūsta</i> is “just”: she is fair to everyone."]],
      ["order", "An English question starts with the verb: “is”. Then comes who, <i>rēgīna</i>, and last <i>iūsta</i>."],
      [{ say: "Take <i>-ne</i> off the verb <i>estne</i>. Is <i>est</i> now, or over?", eliminates: "tense" },
       { say: "The first word ends in <i>-ne</i>. What does that make of the sentence?" }],
      "<i>Estne</i> has <i>-ne</i>, which makes a yes-or-no question. It does not tell which answer the speaker expects."),

    q(2, [
      w("Nōnne", null, "nōnne", "expects “yes”", "…, don’t you?", "adverb"),
      w("tyrannum", "acc", "tyrannus", "absolute ruler, tyrant", "the tyrant", "acc. sg."),
      w("timētis", "verb", "timeō", "fear, be afraid (of)", "you (pl.) fear", "2nd pl. pres.", { after: "?" })],
      [["you (pl.) fear", 2], ["the tyrant", 1], ["don’t you", 0]],
      "You (pl.) fear the tyrant, don’t you?",
      null,
      [["do you", 0, "meaning", "“Do you?” at the end would be <i>num</i>, which expects “no”. <i>Nōnne</i> expects “yes”: don’t you?"],
       ["you (pl.) feared", 2, "tense", "“You (pl.) feared” would be <i>timuistis</i>. <i>Timētis</i> is now: you (pl.) fear."],
       ["the tyrants", 1, "noun-number", "“The tyrants” would be <i>tyrannōs</i>. <i>Tyrannum</i> is one."]],
      ["order", "First the statement: you (pl.) fear the tyrant. <i>Nōnne</i> comes last in English: “don’t you?”"],
      [{ say: "Look at the verb <i>timētis</i>: now, or in the past?", eliminates: "tense" },
       { say: "<i>Nōnne</i> opens the question. Which answer does it expect?" }],
      "<i>Nōnne</i> expects the answer “yes”. English makes a statement and adds a short question: “…, don’t you?”"),

    q(3, [
      w("Num", null, "num", "expects “no”; whether", "…, is she?", "adverb"),
      w("uxor", "nom", "uxor", "wife", "wife", "nom. sg."),
      w("tua", "nom", "tuus", "your", "your (sg.)", "nom. sg.", { of: 1 }),
      w("dormit", "verb", "dormiō", "sleep", "is sleeping", "3rd sg. pres.", { after: "?" })],
      [["your (sg.)", 2], ["wife", 1], ["is not sleeping", 3], ["is she", 0]],
      "Your (sg.) wife is not sleeping, is she?",
      null,
      [["isn’t she", 0, "meaning", "“Isn’t she?” at the end would be <i>nōnne</i>, which expects “yes”. <i>Num</i> expects “no”: is she?"],
       ["was not sleeping", 3, "tense", "After <i>num</i>, “was not sleeping” would be <i>dormiēbat</i>. <i>Dormit</i> is now."],
       ["my", 2, "describes", "“My” would be <i>mea</i>. <i>Tua</i> is “your (sg.)”."]],
      ["order", "First the statement with its “not”: your (sg.) wife is not sleeping. <i>Num</i> comes last: “is she?”"],
      [{ say: "Look at the verb <i>dormit</i>: now, or in the past?", eliminates: "tense" },
       { say: "<i>Num</i> opens the question. Which answer does it expect?" }],
      "<i>Num</i> expects the answer “no”. Latin has no <i>nōn</i> here, but English needs its “not”: “…, is she?”"),

    q(4, [
      w("Domina", "nom", "domina", "mistress, lady", "the mistress", "nom. sg."),
      w("quaerit", "verb", "quaerō", "seek, look for; ask, inquire", "asks", "3rd sg. pres."),
      w("num", null, "num", "expects “no”; whether", "whether", "adverb", { cl: true }),
      w("nāvem", "acc", "nāvis", "ship, boat", "the ship", "acc. sg.", { cl: true }),
      w("videam", "verb", "videō", "see", "I see", "1st sg. pres. subjunctive", { cl: true, after: "." })],
      [["the mistress", 0], ["asks", 1], ["whether", 2], ["I see", 4], ["the ship", 3]],
      "The mistress asks whether I see the ship.",
      null,
      [["I may see", 4, "mood", "“May” would tell an aim. In an indirect question <i>videam</i> is a plain fact: I see."],
       ["asked", 1, "tense", "“Asked” would be <i>quaesīvit</i>. <i>Quaerit</i> is now: asks."],
       ["why", 2, "meaning", "“Why” would be <i>cūr</i>. After a verb of asking <i>num</i> is “whether”."]],
      ["order", "First who asks, <i>domina quaerit</i>, then “whether”, then who sees, and last what: the ship."],
      [{ say: "Look at the verb <i>quaerit</i>: now, or in the past?", eliminates: "tense" },
       { say: "<i>Num</i> stands after a verb of asking here. What is it then?" }],
      "After a verb of asking <i>num</i> opens an indirect question: “whether”. Its verb is a subjunctive, <i>videam</i>."),

    q(5, [
      w("Timēbāmus", "verb", "timeō", "fear, be afraid (of)", "we used to fear", "1st pl. impf."),
      w("nē", null, "nē", "not", "that", "conjunction", { cl: true }),
      w("saxum", "nom", "saxum", "rock, stone", "the rock", "nom. sg.", { cl: true }),
      w("caderet", "verb", "cadō", "fall", "would fall", "3rd sg. impf. subjunctive", { cl: true, after: "." })],
      [["we used to fear", 0], ["that", 1], ["the rock", 2], ["would fall", 3]],
      "We used to fear that the rock would fall.",
      null,
      [["would not fall", 3, "not", "“That … not” would be <i>ut</i>. After a verb of fearing <i>nē</i> is “that”, with no “not”."],
       ["we will fear", 0, "tense", "“We will fear” would be <i>timēbimus</i>. <i>Timēbāmus</i> has <b>-bā-</b>: we used to fear."],
       ["the rocks", 2, "noun-number", "“The rocks” would be <i>saxa</i>, with <i>caderent</i>. <i>Saxum</i> is one."]],
      ["order", "First the fear, <i>timēbāmus</i>, then “that”, then the rock, and last what it would do."],
      [{ say: "The verb <i>timēbāmus</i> has the sign <b>-bā-</b>. When was that?", eliminates: "tense" },
       { say: "<i>Nē</i> comes after a verb of fearing. Is there a “not” in it here?" }],
      "After a verb of fearing <i>nē</i> is “that”. It began as a wish beside the fear: may the rock not fall!"),

    q(6, [
      w("Metuō", "verb", "metuō", "fear, dread; be afraid for", "I fear", "1st sg. pres."),
      w("ut", null, "ut", "as, just as, when", "that … not", "conjunction", { cl: true }),
      w("puer", "nom", "puer", "boy", "the boy", "nom. sg.", { cl: true }),
      w("dormiat", "verb", "dormiō", "sleep", "will sleep", "3rd sg. pres. subjunctive", { cl: true, after: "." })],
      [["I fear", 0], ["that", 1], ["the boy", 2], ["will not sleep", 3]],
      "I fear that the boy will not sleep.",
      null,
      [["will sleep", 3, "not", "“That he will sleep” would be <i>nē</i>. After a verb of fearing <i>ut</i> is “that … not”."],
       ["I feared", 0, "tense", "“I feared” would be <i>metuī</i>. <i>Metuō</i> is now: I fear."],
       ["so that", 1, "meaning", "“So that” tells an aim. After a verb of fearing <i>ut</i> tells what I fear: that … not."]],
      ["order", "First the fear, <i>metuō</i>, then “that”, then the boy, and last what he will not do."],
      [{ say: "Look at the verb <i>metuō</i>: now, or in the past?", eliminates: "tense" },
       { say: "What does a parent hope for at night? <i>Ut</i> after a verb of fearing says the opposite." }],
      "After a verb of fearing <i>ut</i> is “that … not”. I wish that he may sleep, and fear that he will not."),

    q(7, [
      w("Vereor", "verb", "vereor", "fear, be afraid of", "I am afraid", "1st sg. pres. deponent"),
      w("nē", null, "nē", "not", "that", "conjunction", { cl: true }),
      w("tyrannus", "nom", "tyrannus", "absolute ruler, tyrant", "the tyrant", "nom. sg.", { cl: true }),
      w("veniat", "verb", "veniō", "come", "will come", "3rd sg. pres. subjunctive", { cl: true, after: "." })],
      [["I am afraid", 0], ["that", 1], ["the tyrant", 2], ["will come", 3]],
      "I am afraid that the tyrant will come.",
      null,
      [["will not come", 3, "not", "“That … not” would be <i>ut</i>. After a verb of fearing <i>nē</i> is “that”, with no “not”."],
       ["I was afraid", 0, "tense", "“I was afraid” would be <i>verēbar</i>. <i>Vereor</i> is now: I am afraid."],
       ["the tyrants", 2, "noun-number", "“The tyrants” would be <i>tyrannī</i>, with <i>veniant</i>. <i>Tyrannus</i> is one."]],
      ["order", "First the fear, <i>vereor</i>, then “that”, then the tyrant, and last what he will do."],
      [{ say: "Look at the verb <i>vereor</i>: now, or in the past?", eliminates: "tense" },
       { say: "<i>Nē</i> comes after a verb of fearing. Is there a “not” in it here?" }],
      "<i>Vereor</i> is a deponent: “I am afraid”. The present subjunctive <i>veniat</i> after it is “will come” or “may come”."),

    q(8, [
      w("Rēgīna", "nom", "rēgīna", "queen", "the queen", "nom. sg."),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres."),
      w("fēmina", "nom", "fēmina", "woman", "a woman", "nom. sg."),
      w("magnae", "gen", "magnus", "large, great; important", "great", "gen. sg.", { of: 4 }),
      w("clēmentiae", "gen", "clēmentia", "mildness, gentleness, mercy", "of mercy", "gen. sg.", { of: 2, after: "." })],
      [["the queen", 0], ["is", 1], ["a woman", 2], ["of great mercy", [3, 4]]],
      "The queen is a woman of great mercy.",
      null,
      [["was", 1, "tense", "“Was” would be <i>erat</i> or <i>fuit</i>. <i>Est</i> is now: is."],
       ["to great mercy", [3, 4], "preposition", "<i>Magnae clēmentiae</i> can be a dative too. But here it tells what kind of woman she is: of great mercy."],
       ["women", 2, "noun-number", "“Women” would be <i>fēminae</i>. <i>Fēmina</i> is one."]],
      ["order", "First who, <i>rēgīna est</i>, then <i>fēmina</i>, and last what kind of woman: <i>magnae clēmentiae</i>."],
      [{ say: "Look at the verb <i>est</i>: now, or over?", eliminates: "tense" },
       { say: "<i>Magnae clēmentiae</i> tells what kind of woman she is. How does English say it?" }],
      "A genitive with its adjective describes a person: <i>magnae clēmentiae</i>, “of great mercy”. The adjective has to be there."),

    q(9, [
      w("Tyrannus", "nom", "tyrannus", "absolute ruler, tyrant", "the tyrant", "nom. sg."),
      w("erat", "verb", "sum", "be", "was", "3rd sg. impf."),
      w("vir", "nom", "vir", "man, hero", "a man", "nom. sg."),
      w("ingentī", "abl", "ingēns", "huge", "huge", "abl. sg.", { of: 4 }),
      w("nāsō", "abl", "nāsus", "nose", "with a nose", "abl. sg.", { of: 2, after: "." })],
      [["the tyrant", 0], ["was", 1], ["a man", 2], ["with a huge nose", [3, 4]]],
      "The tyrant was a man with a huge nose.",
      null,
      [["is", 1, "tense", "“Is” would be <i>est</i>. <i>Erat</i> is over: was."],
       ["with huge noses", [3, 4], "noun-number", "“With huge noses” would be <i>ingentibus nāsīs</i>. <i>Nāsō</i> is one nose."],
       ["from a huge nose", [3, 4], "preposition", "“From” would need <i>ab</i>. Here the ablative tells what he looks like: with a huge nose."]],
      ["order", "First who, <i>tyrannus erat</i>, then <i>vir</i>, and last what he looked like: <i>ingentī nāsō</i>."],
      [{ say: "Look at the verb <i>erat</i>: now, or over?", eliminates: "tense" },
       { say: "<i>Ingentī nāsō</i> is an ablative with no preposition. It tells what he looked like." }],
      "An ablative with its adjective describes a person: <i>ingentī nāsō</i>, “with a huge nose”. Latin needs no <i>cum</i>."),

    q(10, [
      w("Tot", "nom", "tot", "so many, as many", "so many", "nom. pl.", { of: 1 }),
      w("monumenta", "nom", "monumentum", "monument", "monuments", "nom. pl."),
      w("in", null, "in", "in, on", "in", "preposition"),
      w("urbe", "abl", "urbs", "city", "the city", "abl. sg."),
      w("sunt", "verb", "sum", "be", "(they) are", "3rd pl. pres.", { after: "!" })],
      [["there are", 4], ["so many", 0], ["monuments", 1], ["in the city", [2, 3]]],
      "There are so many monuments in the city!",
      ["In the city there are so many monuments!", "There are in the city so many monuments!", "So many monuments there are in the city!"],
      [["there were", 4, "tense", "“There were” would be <i>erant</i>. <i>Sunt</i> is now: there are."],
       ["into the city", [2, 3], "preposition", "“Into the city” would be <i>in urbem</i>. <i>In urbe</i> tells where they are."],
       ["how many", 0, "meaning", "“How many” would be <i>quot</i>. <i>Tot</i> is “so many”."]],
      ["order", "First “there are”, then how many of what, <i>tot monumenta</i>, and last where: <i>in urbe</i>."],
      [{ say: "Look at the verb <i>sunt</i>: now, or over?", eliminates: "tense" },
       { say: "<i>Tot</i> goes with <i>monumenta</i>. Does it ask how many, or wonder at so many?" }],
      "<i>Tot</i> never changes its ending: <i>tot monumenta</i>, <i>tot lacrimae</i>. The noun beside it is always plural."),

    q(11, [
      w("Tot", "acc", "tot", "so many, as many", "as many", "acc. pl.", { of: 1 }),
      w("dōna", "acc", "dōnum", "gift, present", "gifts", "acc. pl."),
      w("dedī", "verb", "dō", "give, offer", "I gave", "1st sg. perf."),
      w("quot", "acc", "quot", "how many, as many as", "as", "acc. pl.", { cl: true }),
      w("tū", "nom", "tū", "you", "you (sg.)", "nom. sg.", { cl: true }),
      w("dedistī", "verb", "dō", "give, offer", "you (sg.) gave", "2nd sg. perf.", { cl: true, after: "." })],
      [["I gave", 2], ["as many", 0], ["gifts", 1], ["as", 3], ["you (sg.) gave", [4, 5]]],
      "I gave as many gifts as you (sg.) gave.",
      null,
      [["I give", 2, "tense", "“I give” would be <i>dō</i>. <i>Dedī</i> is past: I gave."],
       ["so many", 0, "meaning", "<i>Tot</i> alone is “so many”. With <i>quot</i> after it, it is “as many … as”."],
       ["you (pl.) gave", [4, 5], "number", "“You (pl.) gave” would be <i>vōs dedistis</i>. <i>Tū dedistī</i> is one person."]],
      ["order", "First what I gave, <i>tot dōna</i>, then “as” for <i>quot</i>, and last what you (sg.) gave."],
      [{ say: "Look at the verb <i>dedī</i>: now, or in the past?", eliminates: "tense" },
       { say: "<i>Tot</i> has a partner in this sentence. What do the two say together?" }],
      "<i>Tot … quot</i> is a pair: “as many … as”. Each half has a verb of its own, <i>dedī</i> and <i>dedistī</i>."),

    q(12, [
      w("Omnēs", "nom", "omnis", "every, all", "all", "nom. pl."),
      w("praeter", null, "praeter", "besides, except, beyond, past", "except", "preposition"),
      w("dominum", "acc", "dominus", "master, lord", "the master", "acc. sg."),
      w("rīdēbant", "verb", "rīdeō", "laugh, laugh at", "(they) were laughing", "3rd pl. impf.", { after: "." })],
      [["all", 0], ["except the master", [1, 2]], ["were laughing", 3]],
      "All except the master were laughing.",
      ["All were laughing except the master.", "Except the master, all were laughing."],
      [["laugh", 3, "tense", "“Laugh” would be <i>rīdent</i>. <i>Rīdēbant</i> has <b>-ba-</b>: were laughing."],
       ["before the master", [1, 2], "preposition", "“Before the master” would be <i>ante dominum</i>. <i>Praeter</i> is “except”."],
       ["was laughing", 3, "number", "“Was laughing” would be <i>rīdēbat</i>. <i>Omnēs</i> is several people: were laughing."]],
      ["order", "First who, <i>omnēs</i>, and the one who is not among them, <i>praeter dominum</i>. Then the verb."],
      [{ say: "The verb <i>rīdēbant</i> has the sign <b>-ba-</b>. When was that?", eliminates: "tense" },
       { say: "<i>Praeter</i> leaves somebody out. Who did not laugh?" }],
      "<i>Praeter</i> has an accusative beside it: <i>praeter dominum</i>. It is “except” or “besides”, and with a place “past”."),

    q(13, [
      w("Sacerdōs", "nom", "sacerdōs", "priest", "the priest", "nom. sg."),
      w("nōbīs", "dat", "ego", "I", "to us", "dat. pl."),
      w("multa", "acc", "multus", "much, many", "many things", "acc. pl."),
      w("fātur", "verb", "for", "speak, foretell", "foretells", "3rd sg. pres. deponent", { after: "." })],
      [["the priest", 0], ["foretells", 3], ["many things", 2], ["to us", 1]],
      "The priest foretells many things to us.",
      ["The priest foretells to us many things.", "To us the priest foretells many things."],
      [["foretold", 3, "tense", "“Foretold” would be <i>fātus est</i>. <i>Fātur</i> is now: foretells."],
       ["is foretold", 3, "voice", "<i>Fātur</i> ends in <b>-tur</b>, but it is a deponent, so its meaning is active: foretells."],
       ["to me", 1, "number", "“To me” would be <i>mihi</i>. <i>Nōbīs</i> is “to us”."]],
      ["order", "First who speaks, <i>sacerdōs</i>, then the verb, then what, <i>multa</i>, and to whom, <i>nōbīs</i>."],
      [{ say: "Look at the verb <i>fātur</i>: now, or in the past?", eliminates: "tense" },
       { say: "<i>Fātur</i> comes from <i>for, fārī</i>, a deponent. Does the priest speak, or is he spoken of?" }],
      "<i>Fātur</i> is a form of <i>for, fārī</i>, a deponent. Romans used it of priests and poets who foretell things."),

    q(14, [
      w("Vīcīnus", "nom", "vīcīnus", "neighbor", "the neighbor", "nom. sg."),
      w("mihi", "dat", "ego", "I", "to me", "dat. sg."),
      w("omnia", "acc", "omnis", "every, all", "everything", "acc. pl."),
      w("explicābat", "verb", "explicō", "unfold, explain", "used to explain", "3rd sg. impf.", { after: "." })],
      [["the neighbor", 0], ["used to explain", 3], ["everything", 2], ["to me", 1]],
      "The neighbor used to explain everything to me.",
      ["The neighbor used to explain to me everything.", "To me the neighbor used to explain everything."],
      [["will explain", 3, "tense", "“Will explain” would be <i>explicābit</i>. <i>Explicābat</i> has <b>-ba-</b>: used to explain."],
       ["everyone", 2, "meaning", "“Everyone” would be <i>omnēs</i>. <i>Omnia</i> is neuter: everything."],
       ["to us", 1, "number", "“To us” would be <i>nōbīs</i>. <i>Mihi</i> is “to me”."]],
      ["order", "First who, <i>vīcīnus</i>, then the verb, then what, <i>omnia</i>, and to whom, <i>mihi</i>."],
      [{ say: "The verb <i>explicābat</i> has the sign <b>-ba-</b>. When was that?", eliminates: "tense" },
       { say: "<i>Omnia</i> is a neuter plural with no noun beside it. Is it people, or things?" }],
      "<i>Omnia</i>, a neuter plural with no noun, is “everything”. <i>Explicō</i> is “unfold”, and so “explain”."),

    q(15, [
      w("Uxor", "nom", "uxor", "wife", "wife", "nom. sg."),
      w("vīcīnī", "gen", "vīcīnus", "neighbor", "the neighbor’s", "gen. sg."),
      w("nihil", "acc", "nihil", "nothing", "nothing", "acc. sg."),
      w("omnīnō", null, "omnīnō", "wholly, entirely; at all", "at all", "adverb"),
      w("repperit", "verb", "reperiō", "find, discover", "found", "3rd sg. perf.", { after: "." })],
      [["the neighbor’s", 1], ["wife", 0], ["found", 4], ["nothing", 2], ["at all", 3]],
      "The neighbor’s wife found nothing at all.",
      null,
      [["finds", 4, "tense", "“Finds” would be <i>reperit</i>, with one <b>p</b>. <i>Repperit</i> has two: found."],
       ["to the neighbor", 1, "preposition", "“To the neighbor” would be <i>vīcīnō</i>. <i>Vīcīnī</i> is a genitive and tells whose wife she is."],
       ["everything", 2, "meaning", "“Everything” would be <i>omnia</i>. <i>Nihil</i> is “nothing”."]],
      ["order", "First whose wife, <i>uxor vīcīnī</i>, then the verb, and last <i>nihil</i> with <i>omnīnō</i>."],
      [{ say: "<i>Repperit</i> has two letters <b>p</b>, <i>reperit</i> has one. Which of them is past?", eliminates: "tense" },
       { say: "<i>Omnīnō</i> stands beside <i>nihil</i>. How does English make “nothing” stronger?" }],
      "<i>Omnīnō</i> is “wholly”, but beside a word such as <i>nihil</i> it is “at all”.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["40t"] = {
    chapter: 40, grade: 9,
    method: [
      { title: "First word first", text: "A word in -ne just asks. Nōnne expects “yes”: “…, don’t you?” Num expects “no”: “…, do you?”" },
      { title: "Look for a fear", text: "After timeō, metuō or vereor the clause turns around: nē is “that”, ut is “that … not”." },
      { title: "What is she like?", text: "Magnae clēmentiae is “of great mercy”, ingentī nāsō “with a huge nose”: what somebody is like." }
    ],
    files: [{
      id: "c40-say", n: 14, title: "Say It in English",
      blurb: "Read the Latin, build the English: “I fear that the boy will not sleep”.",
      briefing: [
        { mood: "wave", say: "Latin on my desk, and English words to build it with. Some of the words are traps." },
        { mood: "point", show: "recap", say: "My method: the first word first. In a question it tells me which answer the speaker expects." },
        { mood: "think", say: "<i>Nōnne</i> expects “yes” and <i>num</i> expects “no”. English adds a short question: “don’t you?” or “do you?”" },
        { mood: "think", say: "After a verb of fearing I read slowly. <i>Nē</i> is “that”, and <i>ut</i> is “that … not”." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "Nōnne timētis? You (pl.) fear, don’t you?" },
        { k: "verb", text: "Num audīs? You (sg.) do not hear, do you?" },
        { k: "verb", text: "timeō nē cadās: I fear that you (sg.) will fall." },
        { k: "gen", text: "magnae clēmentiae: of great mercy." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
