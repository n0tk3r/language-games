/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 34 (9th grade, Latin III), add-on "34t" (2.37).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["34t"] and has no other effect. The game loads it with the
 * files of chapter 34 (chapter 34's entry in js/courses.js names it in more) and adds its file after them.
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
 * Deponent verbs: their forms look passive and their meaning is active, so f says "deponent" where another verb's
 * says "passive" ("3rd sg. pres. deponent"), and en is an active English ("follows"). The slip k "voice" is the
 * passive English of the form ("is followed").
 *   present, imperfect, future   sequitur, loquēbantur, proficīscēris
 *   order and infinitive         loquere (it looks like an infinitive), loquī
 *   perfect system               two words, the participle and a form of sum, each with pv, the index of the other
 *                                (passī sumus: we endured); so audeō and gaudeō from here on (ausus est: dared)
 *   perfect infinitive           profectōs esse (have set out), with pv and stmt
 *   perfect participle           secūta, "having followed": active in meaning, so it takes an object
 *   subjunctive                  nē sequāmur, ut hortārētur
 * Ūtor takes its object in the ablative (istīs verbīs ūteris): the English has no "with".
 *
 * CD_MORE["34t"] = {
 *   chapter: 34, grade: 9,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c34-say  Say It in English: read the Latin as in the homework and build the English from word tiles.
 *   ]
 * }
 *
 * Words: chapters 1 to 34 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter. Forms: the tenses met so far and the four tenses of the subjunctive (chapters 28 to 30).
 */
(function (root) {
  "use strict";

  var TR_PROMPT = "What does it say? Tap the words in order.";
  /* the dictionary meanings of ut and nē, the same in every sentence */
  var UT_G = "so that, to; that; as, when";
  var NE_G = "not; in order not to";

  /** a word: form, job (case key, "pred", "verb" or null), headword, dictionary meaning, meaning here, form */
  function w(form, job, lemma, g, en, f, extra) {
    var o = { w: form, r: job, lemma: lemma, g: g, en: en, f: f };
    if (extra) { for (var k in extra) { o[k] = extra[k]; } }
    return o;
  }
  /** a question: number, words, right tiles [[t, w]], the translation, its other orders, decoys [[t, w, k, say]],
      order [k, say], clues, why */
  function q(n, words, tiles, translation, also, decoys, order, clues, why) {
    var o = { id: "c34-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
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
      w("Mīles", "nom", "mīles", "soldier", "the soldier", "nom. sg."),
      w("vōcem", "acc", "vōx", "voice, word", "the voice", "acc. sg."),
      w("rēgīnae", "gen", "rēgīna", "queen", "of the queen", "gen. sg."),
      w("sequitur", "verb", "sequor", "follow", "follows", "3rd sg. pres. deponent", { after: "." })],
      [["the soldier", 0], ["follows", 3], ["the voice", 1], ["of the queen", 2]],
      "The soldier follows the voice of the queen.",
      null,
      [["is followed", 3, "voice", "<i>Sequitur</i> looks passive, but it is deponent: its meaning is active."],
       ["followed", 3, "tense", "“Followed” would be <i>secūtus est</i>. <i>Sequitur</i> is now: follows."],
       ["the voices", 1, "noun-number", "<i>Vōcem</i>, with <b>-em</b>, is one voice. More: <i>vōcēs</i>."]],
      ["order", "First <i>mīles</i>, then <i>sequitur</i>, and last what the soldier follows."],
      [{ say: "Look at the verb <i>sequitur</i>: the ending is passive. Is the meaning?", eliminates: "voice" },
       { say: "<i>Vōcem</i> ends in <b>-em</b>: one voice, or more?" }],
      "<i>Sequor</i> is deponent: its forms look passive, its meaning is active. So <i>sequitur</i> is “follows”."),

    q(2, [
      w("Puella", "nom", "puella", "girl", "the girl", "nom. sg."),
      w("mihi", "dat", "ego", "I", "to me", "dat. sg."),
      w("vēritātem", "acc", "vēritās", "truth", "the truth", "acc. sg."),
      w("fatēbātur", "verb", "fateor", "confess, admit", "used to admit", "3rd sg. impf. deponent", { after: "." })],
      [["the girl", 0], ["used to admit", 3], ["the truth", 2], ["to me", 1]],
      "The girl used to admit the truth to me.",
      ["The girl used to admit to me the truth."],
      [["used to be admitted", 3, "voice", "<i>Fatēbātur</i> looks passive, but it is deponent: used to admit."],
       ["will admit", 3, "tense", "“Will admit” would be <i>fatēbitur</i>. The sign <b>-bā-</b> is the past."],
       ["to us", 1, "number", "<i>Mihi</i> is “to me”. “To us” would be <i>nōbīs</i>."]],
      ["order", "First <i>puella</i>, then <i>fatēbātur</i>, then what, and last to whom."],
      [{ say: "Look at the verb <i>fatēbātur</i>: what does <b>-bā-</b> say?", eliminates: "tense" },
       { say: "<i>Fateor</i> is deponent. Who does the admitting?" }],
      "<i>Fatēbātur</i> looks passive, but its meaning is active, so it takes an object, <i>vēritātem</i>: used to admit the truth."),

    q(3, [
      w("Crās", null, "crās", "tomorrow", "tomorrow", "adverb"),
      w("sine", null, "sine", "without", "without", "preposition"),
      w("mē", "abl", "ego", "I", "me", "abl. sg."),
      w("proficīscēris", "verb", "proficīscor", "set out, start", "you (sg.) will set out", "2nd sg. fut. deponent", { after: "." })],
      [["tomorrow", 0], ["you (sg.) will set out", 3], ["without me", [1, 2]]],
      "Tomorrow you (sg.) will set out without me.",
      ["You (sg.) will set out without me tomorrow."],
      [["you (sg.) set out", 3, "tense", "“You (sg.) set out” is <i>proficīsceris</i>. With a long <b>ē</b> it is the future."],
       ["they will set out", 3, "person", "The ending <b>-ris</b> is “you (sg.)”. “They” would be <i>proficīscentur</i>."],
       ["without us", [1, 2], "number", "<i>Mē</i> is “me”. “Without us” would be <i>sine nōbīs</i>."]],
      ["order", "<i>Crās</i> stands first or last, and <i>sine mē</i> after the verb."],
      [{ say: "Look at the verb <i>proficīscēris</i>: who is <b>-ris</b>?", eliminates: "person" },
       { say: "The <b>ē</b> before <b>-ris</b> is long. Now, or later?" }],
      "<i>Proficīscor</i> goes like <i>agor</i>: <i>proficīsceris</i> is “you (sg.) set out”, <i>proficīscēris</i> “you (sg.) will set out”."),

    q(4, [
      w("Fēminae", "nom", "fēmina", "woman", "the women", "nom. pl."),
      w("dē", null, "dē", "concerning, about", "about", "preposition"),
      w("pāce", "abl", "pāx", "peace", "peace", "abl. sg."),
      w("loquēbantur", "verb", "loquor", "say, speak, tell", "(they) were speaking", "3rd pl. impf. deponent", { after: "." })],
      [["the women", 0], ["were speaking", 3], ["about peace", [1, 2]]],
      "The women were speaking about peace.",
      null,
      [["were being told", 3, "voice", "<i>Loquēbantur</i> looks passive, but it is deponent: they were speaking."],
       ["are speaking", 3, "tense", "“Are speaking” would be <i>loquuntur</i>. The sign <b>-bā-</b> is the past."],
       ["the woman", 0, "noun-number", "<i>Loquēbantur</i> is “they”: <i>fēminae</i> are several women."]],
      ["order", "First <i>fēminae</i>, then <i>loquēbantur</i>, and last what it was about."],
      [{ say: "Look at the verb <i>loquēbantur</i>: what does <b>-bā-</b> say?", eliminates: "tense" },
       { say: "<i>Loquor</i> is deponent: who does the speaking?" }],
      "<i>Loquēbantur</i> has the sign <b>-bā-</b> and a passive ending, but an active meaning: they were speaking."),

    q(5, [
      w("Discipulī", "nom", "discipulus", "learner, pupil, student", "the students", "nom. pl."),
      w("semper", null, "semper", "always", "always", "adverb"),
      w("discere", "verb", "discō", "learn", "to learn", "infinitive"),
      w("cōnābantur", "verb", "cōnor", "try, attempt", "(they) used to try", "3rd pl. impf. deponent", { after: "." })],
      [["the students", 0], ["always", 1], ["used to try", 3], ["to learn", 2]],
      "The students always used to try to learn.",
      null,
      [["used to be tried", 3, "voice", "<i>Cōnābantur</i> looks passive, but it is deponent: they used to try."],
       ["try", 3, "tense", "“Try” would be <i>cōnantur</i>. The sign <b>-bā-</b> is the past: used to try."],
       ["to be learned", 2, "voice", "“To be learned” would be <i>discī</i>. <i>Discere</i> is active: to learn."]],
      ["order", "First <i>discipulī</i> and <i>semper</i>, then the verb, and last what they try."],
      [{ say: "Look at the verb <i>cōnābantur</i>: is it now, or in the past?", eliminates: "tense" },
       { say: "<i>Cōnor</i> is deponent: who does the trying?" }],
      "<i>Cōnor</i> is deponent: <i>cōnābantur</i>, they used to try. What they tried stands in an infinitive: <i>discere</i>, to learn."),

    q(6, [
      w("Loquere", "verb", "loquor", "say, speak, tell", "speak (sg.)", "imperative sg. deponent"),
      w("clārā", "abl", "clārus", "clear, bright; famous", "clear", "abl. sg.", { of: 2 }),
      w("vōce", "abl", "vōx", "voice, word", "in a voice", "abl. sg.", { after: "," }),
      w("puella", "voc", "puella", "girl", "girl", "voc. sg.", { after: "!" })],
      [["speak (sg.)", 0], ["in a clear voice", [1, 2]], ["girl", 3]],
      "Speak (sg.) in a clear voice, girl!",
      ["Girl, speak (sg.) in a clear voice!"],
      [["to speak", 0, "infinitive", "“To speak” is <i>loquī</i>. <i>Loquere</i> looks like an infinitive, but it is an order."],
       ["speak (pl.)", 0, "command", "“Speak (pl.)” would be <i>loquiminī</i>. <i>Loquere</i> is said to one girl."],
       ["girls", 3, "noun-number", "<i>Puella</i> is one girl. “Girls” would be <i>puellae</i>."]],
      ["order", "First the order, <i>loquere</i>, and how. The girl, <i>puella</i>, stands apart."],
      [{ say: "Look at the verb <i>loquere</i>. “To speak” would be <i>loquī</i>.", eliminates: "infinitive" },
       { say: "<i>Puella</i>: how many girls are called?" }],
      "A deponent’s order to one person ends in <b>-re</b>: <i>loquere</i>, speak! It only looks like an infinitive."),

    q(7, [
      w("Nēmō", "nom", "nēmō", "no one, nobody", "no one", "nom. sg."),
      w("loquī", "verb", "loquor", "say, speak, tell", "to speak", "deponent infinitive"),
      w("ausus", "verb", "audeō", "dare", "dared", "3rd sg. perf. deponent", { pv: 3 }),
      w("est", "verb", "sum", "be", "dared", "3rd sg. perf. deponent", { pv: 2, of: 2, after: "." })],
      [["no one", 0], ["dared", [2, 3]], ["to speak", 1]],
      "No one dared to speak.",
      null,
      [["dares", [2, 3], "tense", "“Dares” is <i>audet</i>. <i>Ausus est</i> is its perfect: dared."],
       ["was dared", [2, 3], "voice", "<i>Ausus est</i> looks passive, but in the perfect <i>audeō</i> is deponent: dared."],
       ["to be told", 1, "voice", "<i>Loquī</i> looks passive, but it is deponent: to speak."]],
      ["order", "First <i>nēmō</i>, then <i>ausus est</i>, and last what no one dared."],
      [{ say: "Look at the verb <i>ausus est</i>: a participle and <i>est</i>. Now, or past?", eliminates: "tense" },
       { say: "<i>Audeō</i> is active in the present, deponent in the perfect." }],
      "<i>Audeō</i> is semi-deponent: <i>audet</i> is “dares”, and the perfect looks passive, <i>ausus est</i>, “dared”."),

    q(8, [
      w("Fortūnam", "acc", "fortūna", "fortune, luck", "fortune", "acc. sg."),
      w("adversam", "acc", "adversus", "opposite, adverse", "adverse", "acc. sg.", { of: 0 }),
      w("fortiter", null, "fortis", "strong, brave", "bravely", "adverb"),
      w("passī", "verb", "patior", "suffer, endure; permit", "we endured", "1st pl. perf. deponent", { pv: 4 }),
      w("sumus", "verb", "sum", "be", "we endured", "1st pl. perf. deponent", { pv: 3, of: 3, after: "." })],
      [["we endured", [3, 4]], ["adverse", 1], ["fortune", 0], ["bravely", 2]],
      "We endured adverse fortune bravely.",
      ["Bravely we endured adverse fortune."],
      [["we endure", [3, 4], "tense", "“We endure” is <i>patimur</i>. A participle with <i>sumus</i> is the perfect."],
       ["we were endured", [3, 4], "voice", "<i>Passī sumus</i> looks passive, but <i>patior</i> is deponent: we endured."],
       ["brave", 2, "describes", "“Brave” is <i>fortis</i>. <i>Fortiter</i> tells how we did it: bravely."]],
      ["order", "<i>Adversam</i> tells about <i>fortūnam</i>: say “adverse” before “fortune”."],
      [{ say: "Look at the verb <i>passī sumus</i>, a participle with <i>sumus</i>: now, or past?", eliminates: "tense" },
       { say: "<i>Patior</i> is deponent. Who does the enduring?" }],
      "The perfect of a deponent looks passive: <i>passī sumus</i>. Its meaning is active, so it takes an object, <i>fortūnam</i>."),

    q(9, [
      w("Cūr", null, "cūr", "why", "why", "adverb"),
      w("istīs", "abl", "iste", "that, such", "those", "abl. pl.", { of: 2 }),
      w("verbīs", "abl", "verbum", "word", "words", "abl. pl."),
      w("ūteris", "verb", "ūtor", "use; enjoy, experience", "do you (sg.) use", "2nd sg. pres. deponent", { after: "?" })],
      [["why", 0], ["do you (sg.) use", 3], ["those words", [1, 2]]],
      "Why do you (sg.) use those words?",
      null,
      [["with those words", [1, 2], "preposition", "After <i>ūtor</i> the ablative is its object. English needs no “with”."],
       ["will you (sg.) use", 3, "tense", "“Will you (sg.) use” is <i>ūtēris</i>, with a long <b>ē</b>. A short <b>e</b> is the present."]],
      ["order", "<i>Cūr</i> asks the question, so it stands first. Then <i>ūteris</i>."],
      [{ say: "Look at the verb <i>ūteris</i>: its <b>e</b> is short. Now, or later?", eliminates: "tense" },
       { say: "<i>Ūtor</i> takes the ablative: what is used?" }],
      "<i>Ūtor</i> takes its object in the ablative: <i>istīs verbīs</i>. English says it without “with”: use those words."),

    q(10, [
      w("Nē", null, "nē", NE_G, "not", "adverb"),
      w("eum", "acc", "is", "he, she, it", "him", "acc. sg."),
      w("hodiē", null, "hodiē", "today", "today", "adverb"),
      w("sequāmur", "verb", "sequor", "follow", "let us follow", "1st pl. pres. deponent subjunctive", { after: "!" })],
      [["let us not follow", [0, 3]], ["him", 1], ["today", 2]],
      "Let us not follow him today!",
      ["Today let us not follow him!"],
      [["we do not follow", [0, 3], "mood", "“We do not follow” is <i>nōn sequimur</i>, a fact. The <b>-ā-</b> makes it a wish."],
       ["let us follow", [0, 3], "not", "<i>Nē</i> says “not” to a wish: let us <b>not</b> follow him."],
       ["them", 1, "number", "<i>Eum</i>, with <b>-um</b>, is one: him. “Them” would be <i>eōs</i>."]],
      ["order", "<i>Nē sequāmur</i> is one tile, let us not follow; then whom: <i>eum</i>."],
      [{ say: "Look at the verb: <i>sequāmur</i>, not <i>sequimur</i>. A fact, or a wish?", eliminates: "mood" },
       { say: "<i>Nē</i> stands before the wish. What does it add?" }],
      "<i>Sequāmur</i> is the subjunctive of a deponent: let us follow. With <i>nē</i> it is “let us not follow”."),

    q(11, [
      w("Magister", "nom", "magister", "teacher", "the teacher", "nom. sg."),
      w("vēnit", "verb", "veniō", "come", "came", "3rd sg. perf."),
      w("ut", null, "ut", UT_G, "to", "conjunction", { cl: true }),
      w("nōs", "acc", "ego", "I", "us", "acc. pl.", { cl: true }),
      w("hortārētur", "verb", "hortor", "encourage, urge", "encourage", "3rd sg. impf. deponent subjunctive", { cl: true, after: "." })],
      [["the teacher", 0], ["came", 1], ["to encourage", [2, 4]], ["us", 3]],
      "The teacher came to encourage us.",
      null,
      [["to be encouraged", [2, 4], "voice", "<i>Hortārētur</i> looks passive, but it is deponent: to encourage us."],
       ["comes", 1, "tense", "“Comes” is <i>venit</i>. <i>Vēnit</i>, with a long <b>ē</b>, is the perfect: came."],
       ["me", 3, "number", "<i>Nōs</i> is “us”. “Me” would be <i>mē</i>."]],
      ["order", "First who came; then the purpose with <i>ut</i>: to encourage us."],
      [{ say: "Look at the verb <i>hortārētur</i>, a form of <i>hortor</i>. Is its meaning passive?", eliminates: "voice" },
       { say: "<i>Vēnit</i> has a long <b>ē</b>: comes, or came?" }],
      "<i>Ut hortārētur</i> tells why the teacher came. After the past <i>vēnit</i> the subjunctive is the imperfect: to encourage."),

    q(12, [
      w("Flūmen", "acc", "flūmen", "river", "the river", "acc. sg."),
      w("secūtus", "nom", "sequor", "follow", "having followed", "nom. sg. perf. participle", { after: "," }),
      w("mare", "acc", "mare", "sea", "the sea", "acc. sg."),
      w("invēnī", "verb", "inveniō", "come upon, find", "I found", "1st sg. perf.", { after: "." })],
      [["having followed", 1], ["the river", 0], ["I found", 3], ["the sea", 2]],
      "Having followed the river, I found the sea.",
      ["I found the sea, having followed the river."],
      [["having been followed", 1, "participle", "<i>Secūtus</i> looks passive, but <i>sequor</i> is deponent: having followed."],
       ["I find", 3, "tense", "“I find” would be <i>inveniō</i>. <i>Invēnī</i>, with a long <b>ē</b>, is the perfect: I found."],
       ["the rivers", 0, "noun-number", "<i>Flūmen</i> is one river. More: <i>flūmina</i>."]],
      ["order", "First the words before the comma, <i>flūmen secūtus</i>, then <i>mare invēnī</i>."],
      [{ say: "Look at the verb <i>invēnī</i>: its <b>ē</b> is long. I find, or I found?", eliminates: "tense" },
       { say: "<i>Secūtus</i> is from a deponent: who followed?" }],
      "Only a deponent has a perfect participle with an active meaning: <i>secūtus</i>, “having followed”. Its object is <i>flūmen</i>."),

    q(13, [
      w("Putō", "verb", "putō", "think, suppose", "I think", "1st sg. pres."),
      w("eōs", "acc", "is", "he, she, it", "that they", "acc. pl.", { stmt: 3 }),
      w("iam", null, "iam", "now, already, soon", "already", "adverb"),
      w("profectōs", "verb", "proficīscor", "set out, start", "have set out", "perf. deponent infinitive", { pv: 4, stmt: 1 }),
      w("esse", "verb", "sum", "be", "have set out", "perf. deponent infinitive", { pv: 3, of: 3, after: "." })],
      [["I think", 0], ["that they", 1], ["have set out", [3, 4]], ["already", 2]],
      "I think that they have set out already.",
      null,
      [["to have set out", [3, 4], "infinitive", "After <i>putō</i>, <i>profectōs esse</i> is their verb: that they have set out."],
       ["will set out", [3, 4], "tense", "“Will set out” is <i>profectūrōs esse</i>. <i>Profectōs esse</i> is the perfect."],
       ["that he", 1, "number", "<i>Eōs</i>, with <b>-ōs</b>, is more than one: that they. “That he” is <i>eum</i>."]],
      ["order", "First <i>putō</i>, I think. Then the statement: that they, and what they did."],
      [{ say: "Look at the verb <i>putō</i>, a verb of thinking: a statement comes after it.", eliminates: "infinitive" },
       { say: "<i>Profectōs</i> is a perfect participle: before now, or later?" }],
      "The perfect infinitive of a deponent is its participle with <i>esse</i>: <i>profectōs esse</i>, active in meaning, “have set out”."),

    q(14, [
      w("Poēta", "nom", "poēta", "poet", "the poet", "nom. sg."),
      w("animam", "acc", "anima", "air, breath; soul, spirit", "that the soul", "acc. sg.", { stmt: 3 }),
      w("immortālem", "acc", "immortālis", "immortal", "immortal", "acc. sg.", { of: 1 }),
      w("esse", "verb", "sum", "be", "is", "infinitive", { stmt: 1 }),
      w("arbitrātur", "verb", "arbitror", "judge, think", "thinks", "3rd sg. pres. deponent", { after: "." })],
      [["the poet", 0], ["thinks", 4], ["that the soul", 1], ["is", 3], ["immortal", 2]],
      "The poet thinks that the soul is immortal.",
      null,
      [["is thought", 4, "voice", "<i>Arbitrātur</i> looks passive, but it is deponent: the poet thinks."],
       ["was", 3, "tense", "“Was” would be <i>fuisse</i>. <i>Esse</i> is the same time as <i>arbitrātur</i>: is."],
       ["that the souls", 1, "noun-number", "<i>Animam</i>, with <b>-am</b>, is one soul. More: <i>animās</i>."]],
      ["order", "First <i>poēta</i>, then <i>arbitrātur</i>, then the whole statement."],
      [{ say: "The verb <i>arbitrātur</i>: is its meaning passive, too?", eliminates: "voice" },
       { say: "<i>Esse</i> is a present infinitive: the same time." }],
      "<i>Arbitror</i> is a deponent of thinking, so a statement follows: <i>animam</i>, an accusative, with the infinitive <i>esse</i>.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["34t"] = {
    chapter: 34, grade: 9,
    method: [
      { title: "Know the verb", text: "Is it deponent? Its first part ends in -or: hortor, sequor, loquor. Then the passive form has an active meaning." },
      { title: "Say who and when", text: "The endings are the passive’s: -r, -ris, -tur, -mur, -minī, -ntur. The perfect is a participle with sum." },
      { title: "Find its object", text: "“Follow” whom? “Speak” about what? An object is an accusative, but beside ūtor it is an ablative." }
    ],
    files: [{
      id: "c34-say", n: 14, title: "Say It in English",
      blurb: "Read the Latin, build the English: “No one dared to speak”.",
      briefing: [
        { mood: "wave", say: "A sentence in Latin, and English words to build it with. Some of the words are traps." },
        { mood: "point", show: "recap", say: "My method: know the verb first. If its first part ends in <b>-or</b>, the form is passive and the meaning active." },
        { mood: "think", say: "<i>Laudātur</i> is “is praised”. But <i>hortātur</i> is “encourages”, for <i>hortor</i> is deponent. The ending alone does not tell." },
        { mood: "think", say: "The perfect is two words: <i>secūtus est</i>, “followed”. So <i>audeō</i> says “dared”, too: <i>ausus est</i>." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "sequitur: follows. secūtus est: followed." },
        { k: "verb", text: "loquere! speak! loquī: to speak." },
        { k: "verb", text: "secūta: having followed." },
        { k: "abl", text: "verbīs ūtor: I use words." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
