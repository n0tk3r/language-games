/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 33 (9th grade, Latin III), add-on "33t" (2.36).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["33t"] and has no other effect. The game loads it with the
 * files of chapter 33 (chapter 33's entry in js/courses.js names it in more) and adds its file after them.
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
 *                wrong; k is the slip (tense, mood, if, not, person, number,
 *                noun-number, meaning, lookalike, command, preposition, voice), say is what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in a wrong order
 * Each word has its dictionary meaning g (shown on a tap before the answer, so it never tells a form), its
 * meaning in this sentence en and its form f (both shown after the answer).
 *
 * Conditions: every word of the half that sī or nisi opens has cl: true (one comma part, the conjunction first in it).
 * The two verbs of a condition go together, and English says each half in its own way:
 *   two facts                  the tense of each verb (sī initium malum est, nōn legō: is … do not read)
 *   two futures                English hides the future in the first half (sī mē vocābis, veniam: call … will come);
 *                              a future perfect there is the same plain present (trādiderint: hand over)
 *   two present subjunctives   should … would (sit … bibāmus)
 *   two imperfect ones         a past that is not so now, and would (essem … tacērem: were … would be silent)
 *   two pluperfect ones        had … would have (vīdissem … mānsissem)
 *   pluperfect and imperfect   had … would … now (audīvissem … nunc scīrem)
 * and after a condition an order may stand (opem fer!). Nisi is "unless"; quis after sī is "anyone".
 *
 * A word with the tail -ve ("or") is written whole, with que: true, as one with -que is (sororve: soror).
 *
 * CD_MORE["33t"] = {
 *   chapter: 33, grade: 9,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c33-say  Say It in English: read the Latin as in the homework and build the English from word tiles;
 *              the six kinds of "if" (vocābis … veniam, sit … bibāmus, essem … tacērem, vīdissem …
 *              mānsissem, audīvissem … nunc scīrem, est … nōn legō, currēbant … fugiēbant), nisi, sī with quis, an order after a
 *              condition; heu, subitō, candidus, sāl, -ve, speculum, opem and opēs, trādō.
 *   ]
 * }
 *
 * Words: chapters 1 to 33 of the vocabulary file only. Every lemma is a headword of that file letter for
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
    var o = { id: "c33-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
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
      w("Sī", null, "sī", "if", "if", "conjunction", { cl: true }),
      w("mē", "acc", "ego", "I", "me", "acc. sg.", { cl: true }),
      w("vocābis", "verb", "vocō", "call, summon", "you (sg.) call", "2nd sg. fut.", { cl: true, after: "," }),
      w("veniam", "verb", "veniō", "come", "I will come", "1st sg. fut.", { after: "." })],
      [["if", 0], ["you (sg.) call", 2], ["me", 1], ["I will come", 3]],
      "If you (sg.) call me, I will come.",
      ["I will come, if you (sg.) call me."],
      [["you (sg.) will call", 2, "if", "After “if”, English hides the future of <i>vocābis</i>: if you (sg.) call."],
       ["I would come", 3, "mood", "“Would” needs two subjunctives. <i>Vocābis</i> is a plain future."],
       ["I come", 3, "tense", "“I come” would be <i>veniō</i>. <i>Veniam</i> looks forward: I will come."]],
      ["if", "<i>Sī</i> opens the condition: if you (sg.) call me. Then what will happen."],
      [{ say: "<i>Vocābis</i> is a future. How does English say it after “if”?", eliminates: "if" },
       { say: "Both verbs are plain futures. Is this a promise, or only a dream?" }],
      "Two futures: <i>vocābis … veniam</i>. English says “will” only in the second half: if you (sg.) call, I will come."),

    q(2, [
      w("Nisi", null, "nisi", "unless; except", "unless", "conjunction", { cl: true }),
      w("plēbem", "acc", "plēbs", "the common people", "the common people", "acc. sg.", { cl: true }),
      w("iuvābimus", "verb", "iuvō", "help, aid, assist", "we help", "1st pl. fut.", { cl: true, after: "," }),
      w("cadēmus", "verb", "cadō", "fall", "we will fall", "1st pl. fut.", { after: "." })],
      [["unless", 0], ["we help", 2], ["the common people", 1], ["we will fall", 3]],
      "Unless we help the common people, we will fall.",
      ["We will fall, unless we help the common people."],
      [["if", 0, "not", "“If” alone is <i>sī</i>. <i>Nisi</i> holds a “not”: unless."],
       ["they help", 2, "person", "“They help” would be <i>iuvābunt</i>. <b>-mus</b> is “we”."],
       ["we fell", 3, "tense", "“We fell” would be <i>cecidimus</i>. <i>Cadēmus</i> looks forward: we will fall."]],
      ["order", "First the condition: <i>nisi</i>, the verb, the people. Then what will happen."],
      [{ say: "Both verbs end in <b>-mus</b>. Who acts?", eliminates: "person" },
       { say: "<i>Nisi</i> is <i>sī</i> with a “not” in it. Which English word says both?" }],
      "<i>Nisi</i> is “if … not”, in one word “unless”. The future <i>iuvābimus</i> is “we help” after it."),

    q(3, [
      w("Sī", null, "sī", "if", "if", "conjunction", { cl: true }),
      w("aqua", "nom", "aqua", "water", "the water", "nom. sg.", { cl: true }),
      w("mera", "nom", "merus", "pure, undiluted", "pure", "nom. sg.", { cl: true }),
      w("sit", "verb", "sum", "be", "should be", "3rd sg. pres. subjunctive", { cl: true, after: "," }),
      w("bibāmus", "verb", "bibō", "drink", "we would drink", "1st pl. pres. subjunctive", { after: "." })],
      [["if", 0], ["the water", 1], ["should be", 3], ["pure", 2], ["we would drink", 4]],
      "If the water should be pure, we would drink.",
      ["We would drink, if the water should be pure."],
      [["is", 3, "mood", "“Is” would be <i>est</i>. <i>Sit</i> is a subjunctive: should be."],
       ["were", 3, "tense", "“Were” would be <i>esset</i>. <i>Sit</i> is the present: should be."],
       ["we will drink", 4, "mood", "“We will drink” would be <i>bibēmus</i>. Here is a subjunctive’s <b>-ā-</b>."]],
      ["order", "First <i>sī</i>, the water, and how it should be. Then what we would do."],
      [{ say: "<i>Sit</i> is the subjunctive of <i>sum</i>. Does it state a fact?", eliminates: "mood" },
       { say: "Which tense of the subjunctive is <i>sit</i>: present or imperfect?" }],
      "Two present subjunctives: <i>sit … bibāmus</i>, should … would. Perhaps the water is pure, perhaps not."),

    q(4, [
      w("Sī", null, "sī", "if", "if", "conjunction", { cl: true }),
      w("philosophus", "nom", "philosophus", "philosopher", "a philosopher", "nom. sg.", { cl: true }),
      w("essem", "verb", "sum", "be", "I were", "1st sg. impf. subjunctive", { cl: true, after: "," }),
      w("tacērem", "verb", "taceō", "be silent, leave unmentioned", "I would be silent", "1st sg. impf. subjunctive", { after: "." })],
      [["if", 0], ["I were", 2], ["a philosopher", 1], ["I would be silent", 3]],
      "If I were a philosopher, I would be silent.",
      ["I would be silent, if I were a philosopher."],
      [["I am", 2, "mood", "“I am” would be <i>sum</i>. <i>Essem</i> says it is not so: I were."],
       ["I had been", 2, "tense", "“I had been” would be <i>fuissem</i>. <i>Essem</i> speaks of now: I were."],
       ["I will be silent", 3, "mood", "“I will be silent” would be <i>tacēbō</i>. <i>Tacērem</i> is a subjunctive: would."]],
      ["order", "First <i>sī</i> and the half with <i>essem</i>. Then what I would do."],
      [{ say: "Is <i>essem</i> an imperfect or a pluperfect? Does it look at now or at the past?", eliminates: "tense" },
       { say: "Is the speaker a philosopher? <i>Essem</i> tells." }],
      "Two imperfect subjunctives: <i>essem … tacērem</i>, were … would. This speaker is no philosopher, and talks on."),

    q(5, [
      w("Sī", null, "sī", "if", "if", "conjunction", { cl: true }),
      w("lūnam", "acc", "lūna", "moon", "the moon", "acc. sg.", { cl: true }),
      w("vīdissem", "verb", "videō", "see", "I had seen", "1st sg. plup. subjunctive", { cl: true, after: "," }),
      w("mānsissem", "verb", "maneō", "remain, stay", "I would have stayed", "1st sg. plup. subjunctive", { after: "." })],
      [["if", 0], ["I had seen", 2], ["the moon", 1], ["I would have stayed", 3]],
      "If I had seen the moon, I would have stayed.",
      ["I would have stayed, if I had seen the moon."],
      [["I saw", 2, "mood", "“I saw” would be <i>vīdī</i>. <b>-isse-</b> says it was not so: I had seen."],
       ["I would stay", 3, "tense", "“I would stay” would be <i>manērem</i>. <b>-isse-</b> looks back: would have."],
       ["I had stayed", 3, "if", "“Had” belongs to the half with <i>sī</i>. The other half says “would have”."]],
      ["order", "First the half with <i>sī</i>. Then what I would have done."],
      [{ say: "Both verbs have <b>-isse-</b>. Which subjunctive is that?", eliminates: "tense" },
       { say: "In which half stands <i>sī</i>? Only that half says “had”." }],
      "Two pluperfects of the subjunctive: <i>vīdissem</i>, had, <i>mānsissem</i>, would have. No moon was seen, and nobody stayed."),

    q(6, [
      w("Sī", null, "sī", "if", "if", "conjunction", { cl: true }),
      w("initium", "nom", "initium", "beginning, commencement", "the beginning", "nom. sg.", { cl: true }),
      w("malum", "nom", "malus", "bad, wicked, evil", "bad", "nom. sg.", { cl: true }),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres.", { cl: true, after: "," }),
      w("nōn", null, "nōn", "not", "not", "adverb"),
      w("legō", "verb", "legō", "read, choose", "I read", "1st sg. pres.", { after: "." })],
      [["if", 0], ["the beginning", 1], ["is", 3], ["bad", 2], ["I do not read", [4, 5]]],
      "If the beginning is bad, I do not read.",
      ["I do not read, if the beginning is bad."],
      [["was", 3, "tense", "“Was” would be <i>erat</i>. <i>Est</i> is the present: is."],
       ["should be", 3, "mood", "“Should be” would be <i>sit</i>. <i>Est</i> is a plain present."],
       ["I read", [4, 5], "not", "<i>Nōn</i> stands before the verb: I do not read."]],
      ["order", "First <i>sī</i>, the beginning, and how it is. Then what I do."],
      [{ say: "<i>Est</i> and <i>legō</i> are plain presents. Is there any “would” in them?", eliminates: "mood" },
       { say: "What does <i>nōn</i> do to the last verb?" }],
      "Two plain presents: the simplest “if” of all. What is so each time, <i>est</i>, brings what I do, <i>nōn legō</i>."),

    q(7, [
      w("Sī", null, "sī", "if", "if", "conjunction", { cl: true }),
      w("quis", "nom", "quis", "anyone, anything", "anyone", "nom. sg.", { cl: true }),
      w("nōs", "acc", "ego", "I", "us", "acc. pl.", { cl: true }),
      w("videat", "verb", "videō", "see", "should see", "3rd sg. pres. subjunctive", { cl: true, after: "," }),
      w("fugiāmus", "verb", "fugiō", "flee, hurry away", "we would flee", "1st pl. pres. subjunctive", { after: "." })],
      [["if", 0], ["anyone", 1], ["should see", 3], ["us", 2], ["we would flee", 4]],
      "If anyone should see us, we would flee.",
      ["We would flee, if anyone should see us."],
      [["who", 1, "meaning", "After <i>sī</i>, <i>quis</i> asks nothing. It is “anyone”."],
       ["sees", 3, "mood", "“Sees” would be <i>videt</i>. The <b>-a-</b> of <i>videat</i> is a subjunctive’s."],
       ["we will flee", 4, "mood", "“We will flee” would be <i>fugiēmus</i>. Here is a subjunctive’s <b>-ā-</b>."]],
      ["order", "First <i>sī quis</i>, if anyone, and what that one should do. Then what we would do."],
      [{ say: "Look at the vowel before the ending: <i>videat, fugiāmus</i>. Facts or maybes?", eliminates: "mood" },
       { say: "Is this sentence a question? What is <i>quis</i> after <i>sī</i>?" }],
      "After <i>sī, nisi, nē</i> the word <i>quis</i> is “anyone”. The two present subjunctives say should … would."),

    q(8, [
      w("Sī", null, "sī", "if", "if", "conjunction", { cl: true }),
      w("librum", "acc", "liber", "book", "the book", "acc. sg.", { cl: true }),
      w("trādiderint", "verb", "trādō", "give over, hand down", "they hand over", "3rd pl. fut. perf.", { cl: true, after: "," }),
      w("legēmus", "verb", "legō", "read, choose", "we will read", "1st pl. fut.", { after: "." })],
      [["if", 0], ["they hand over", 2], ["the book", 1], ["we will read", 3]],
      "If they hand over the book, we will read.",
      ["We will read, if they hand over the book."],
      [["we hand over", 2, "person", "“We hand over” would be <i>trādiderimus</i>. <b>-nt</b> is “they”."],
       ["the books", 1, "noun-number", "“The books” would be <i>librōs</i>. <i>Librum</i> is one book."],
       ["we read", 3, "tense", "“We read” would be <i>legimus</i>. The <b>-ē-</b> looks forward: we will read."]],
      ["order", "First the half with <i>sī</i>: the book, handed over. Then what we will do."],
      [{ say: "The last verb is not <i>legimus</i> but <i>legēmus</i>. Which time is that?", eliminates: "tense" },
       { say: "<i>Trādiderint</i> ends in <b>-nt</b>. Who hands it over?" }],
      "<i>Trādiderint</i> is a future perfect: first the book comes, then the reading. English says plainly: if they hand over."),

    q(9, [
      w("Sī", null, "sī", "if", "if", "conjunction", { cl: true }),
      w("mē", "acc", "ego", "I", "me", "acc. sg.", { cl: true }),
      w("audīs", "verb", "audiō", "hear, listen to", "you (sg.) hear", "2nd sg. pres.", { cl: true, after: "," }),
      w("opem", "acc", "ops", "help, aid", "help", "acc. sg."),
      w("fer", "verb", "ferō", "carry, bring; endure", "bring (sg.)", "imperative sg.", { after: "!" })],
      [["if", 0], ["you (sg.) hear", 2], ["me", 1], ["bring (sg.)", 4], ["help", 3]],
      "If you (sg.) hear me, bring (sg.) help!",
      ["Bring (sg.) help, if you (sg.) hear me!"],
      [["you (sg.) heard", 2, "tense", "“You (sg.) heard” would be <i>audīvistī</i>. <i>Audīs</i> is a present."],
       ["you (sg.) bring", 4, "command", "“You (sg.) bring” would be <i>fers</i>. <i>Fer</i> is an order."],
       ["wealth", 3, "noun-number", "“Wealth” is the plural, <i>opēs</i>. The singular <i>opem</i> is help."]],
      ["order", "First the half with <i>sī</i>: you (sg.) hear me. Then the order: what to bring."],
      [{ say: "<i>Fer</i> has no person ending. Is it a statement or an order?", eliminates: "command" },
       { say: "<i>Ops</i> has two faces: one meaning in the singular, another in the plural." }],
      "After a condition an order can stand: <i>opem fer!</i> The singular <i>ops</i> is help, the plural <i>opēs</i> is wealth."),

    q(10, [
      w("Heu", null, "heu", "ah!, alas!", "alas", "interjection", { after: "," }),
      w("sine", null, "sine", "without", "without", "preposition"),
      w("sale", "abl", "sāl", "salt, wit", "salt", "abl. sg."),
      w("cēnābāmus", "verb", "cēnō", "dine", "we used to dine", "1st pl. impf.", { after: "!" })],
      [["alas", 0], ["we used to dine", 3], ["without", 1], ["salt", 2]],
      "Alas, we used to dine without salt!",
      ["Alas, without salt we used to dine!"],
      [["we will dine", 3, "tense", "“We will dine” would be <i>cēnābimus</i>. <b>-bā-</b> looks back: used to dine."],
       ["with", 1, "preposition", "“With” is <i>cum</i>. <i>Sine</i> says that it is not there: without."],
       ["they used to dine", 3, "person", "“They” would be <i>cēnābant</i>. <b>-mus</b> is “we”."]],
      ["order", "First the sigh, <i>heu</i>. Then what we used to do, and without what."],
      [{ say: "<b>-bā-</b> or <b>-bi-</b>: which sign has the verb? Back or forward?", eliminates: "tense" },
       { say: "<i>Sine</i> takes an ablative. Is the salt there or missing?" }],
      "<i>Heu</i> is a sigh: ah, alas! <i>Sāl, salis</i> is salt, and also wit: what makes talk taste better."),

    q(11, [
      w("Subitō", null, "subitō", "suddenly", "suddenly", "adverb"),
      w("candidam", "acc", "candidus", "shining, bright, white", "bright", "acc. sg.", { of: 2 }),
      w("lūnam", "acc", "lūna", "moon", "moon", "acc. sg."),
      w("vīdimus", "verb", "videō", "see", "we saw", "1st pl. perf.", { after: "." })],
      [["suddenly", 0], ["we saw", 3], ["the bright", 1], ["moon", 2]],
      "Suddenly we saw the bright moon.",
      ["We saw the bright moon suddenly."],
      [["we see", 3, "tense", "“We see” is <i>vidēmus</i>. The stem <i>vīd-</i> is of the perfect: saw."],
       ["they saw", 3, "person", "“They saw” would be <i>vīdērunt</i>. <b>-mus</b> is “we”."],
       ["swiftly", 0, "lookalike", "“Swiftly” is <i>celeriter</i>. <i>Subitō</i> is “suddenly”: all at once."]],
      ["order", "First <i>subitō</i>. Then who saw, and what: the bright moon."],
      [{ say: "<i>Vidēmus</i> or <i>vīdimus</i>: which stem is here, the present or the perfect?", eliminates: "tense" },
       { say: "<b>-mus</b> tells who saw the moon." }],
      "<i>Candidam</i> is a shining white. In Rome a man who asked for votes wore a <i>toga candida</i>: a candidate!"),

    q(12, [
      w("Sī", null, "sī", "if", "if", "conjunction", { cl: true }),
      w("speculum", "acc", "speculum", "mirror", "a mirror", "acc. sg.", { cl: true }),
      w("habērem", "verb", "habeō", "have, hold", "I had", "1st sg. impf. subjunctive", { cl: true, after: "," }),
      w("mē", "acc", "ego", "I", "myself", "acc. sg."),
      w("vidērem", "verb", "videō", "see", "I would see", "1st sg. impf. subjunctive", { after: "." })],
      [["if", 0], ["I had", 2], ["a mirror", 1], ["I would see", 4], ["myself", 3]],
      "If I had a mirror, I would see myself.",
      ["I would see myself, if I had a mirror."],
      [["I have", 2, "mood", "“I have” would be <i>habeō</i>. <i>Habērem</i> says it is not so: I had."],
       ["I saw", 4, "if", "“I saw” is the way of the half with <i>sī</i>. The other half says “would”."],
       ["I will see", 4, "mood", "“I will see” would be <i>vidēbō</i>. <i>Vidērem</i> is a subjunctive."]],
      ["order", "First <i>sī</i> and what I do not have. Then what I would see in it."],
      [{ say: "Both verbs are an infinitive with <b>-m</b>. Which subjunctive is that?", eliminates: "mood" },
       { say: "Does the sentence speak of now or of the past?" }],
      "“If I had” looks like a past, but <i>habērem</i> speaks of now: there is no mirror here."),

    q(13, [
      w("Frāter", "nom", "frāter", "brother", "the brother", "nom. sg."),
      w("sororve", "nom", "soror", "sister", "or the sister", "nom. sg.", { que: true }),
      w("cēnam", "acc", "cēna", "dinner", "dinner", "acc. sg."),
      w("recūsābat", "verb", "recūsō", "refuse", "used to refuse", "3rd sg. impf.", { after: "." })],
      [["the brother", 0], ["or the sister", 1], ["used to refuse", 3], ["dinner", 2]],
      "The brother or the sister used to refuse dinner.",
      null,
      [["and the sister", 1, "meaning", "“And the sister” would be <i>sororque</i>. The tail <b>-ve</b> is “or”."],
       ["will refuse", 3, "tense", "“Will refuse” would be <i>recūsābit</i>. <b>-bā-</b> looks back."],
       ["the brothers", 0, "number", "“The brothers” would be <i>frātrēs</i>. <i>Frāter</i> is one brother."]],
      ["order", "First the two people, <i>frāter sororve</i>. Then what one of them used to do."],
      [{ say: "The verb has <b>-bā-</b>. Does it look back or forward?", eliminates: "tense" },
       { say: "<b>-que</b> is “and”. What is the tail <b>-ve</b>?" }],
      "<b>-ve</b> hangs on the second word, as <b>-que</b> does: <i>frāter sororve</i>, brother or sister. Only one of them, so <b>-t</b>."),

    q(14, [
      w("Sī", null, "sī", "if", "if", "conjunction", { cl: true }),
      w("fūrēs", "nom", "fūr", "thief", "the thieves", "nom. pl.", { cl: true }),
      w("currēbant", "verb", "currō", "run, rush, move quickly", "(they) were running", "3rd pl. impf.", { cl: true, after: "," }),
      w("fugiēbant", "verb", "fugiō", "flee, hurry away", "they were fleeing", "3rd pl. impf.", { after: "." })],
      [["if", 0], ["the thieves", 1], ["were running", 2], ["they were fleeing", 3]],
      "If the thieves were running, they were fleeing.",
      ["They were fleeing, if the thieves were running."],
      [["the thief", 1, "number", "“The thief” would be <i>fūr</i>. <b>-ēs</b> and <b>-nt</b> tell of more than one."],
       ["should run", 2, "mood", "“Should run” would be <i>currant</i>. <b>-ba-</b> tells a plain fact."],
       ["they would flee", 3, "mood", "“They would flee” would be <i>fugerent</i>. <b>-ba-</b> tells a plain fact."]],
      ["order", "First the half with <i>sī</i>: the thieves and what they were doing. Then the other verb."],
      [{ say: "Both verbs have <b>-ba-</b>: a fact of the past, or only a dream?", eliminates: "mood" },
       { say: "How many thieves? Look at <b>-ēs</b> and at <b>-nt</b>." }],
      "Two plain pasts: the detective reasons from a fact. <i>Currēbant</i>, they were running; so <i>fugiēbant</i>, they were fleeing."),

    q(15, [
      w("Sī", null, "sī", "if", "if", "conjunction", { cl: true }),
      w("tē", "acc", "tū", "you", "you (sg.)", "acc. sg.", { cl: true }),
      w("audīvissem", "verb", "audiō", "hear, listen to", "I had heard", "1st sg. plup. subjunctive", { cl: true, after: "," }),
      w("nunc", null, "nunc", "now, at present", "now", "adverb"),
      w("scīrem", "verb", "sciō", "know", "I would know", "1st sg. impf. subjunctive", { after: "." })],
      [["if", 0], ["I had heard", 2], ["you (sg.)", 1], ["now", 3], ["I would know", 4]],
      "If I had heard you (sg.), now I would know.",
      ["If I had heard you (sg.), I would know now.", "I would know now, if I had heard you (sg.).", "Now I would know, if I had heard you (sg.)."],
      [["I heard", 2, "mood", "“I heard” would be <i>audīvī</i>. <b>-isse-</b> says it was not so: had heard."],
       ["I knew", 4, "if", "“I knew” is the way of the half with <i>sī</i>. The other half says “would”."],
       ["I will know", 4, "mood", "“I will know” would be <i>sciam</i>. <i>Scīrem</i> is a subjunctive."]],
      ["order", "First the half with <i>sī</i>: I had not heard you (sg.). Then <i>nunc</i> and what I would know."],
      [{ say: "The first verb has <b>-isse-</b>. Which subjunctive is that?", eliminates: "mood" },
       { say: "The second verb is <i>scīre</i> with <b>-m</b>: a dream about now. How does English say it?" }],
      "Then and now: <i>audīvissem</i>, a pluperfect, looks back; <i>scīrem</i>, an imperfect, with <i>nunc</i>, speaks of now.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["33t"] = {
    chapter: 33, grade: 9,
    method: [
      { title: "Read both verbs", text: "A condition has two halves, each with its own verb. Facts, futures or subjunctives? The two go together." },
      { title: "Say the “if” half", text: "A future hides after “if”. A present subjunctive is “should”, an imperfect “were” or a past, a pluperfect “had”." },
      { title: "Say the other half", text: "A fact stays a fact, a future is “will”. A subjunctive is “would”, and a pluperfect one “would have”." }
    ],
    files: [{
      id: "c33-say", n: 14, title: "Say It in English",
      blurb: "Read the Latin, build the English: “If I had a mirror …”.",
      briefing: [
        { mood: "wave", say: "A sentence in Latin, and English words to build it with. Some of the words are traps." },
        { mood: "point", show: "recap", say: "My method: read both verbs before you say one. They tell which kind of “if” it is." },
        { mood: "think", say: "Is it a fact, a promise, a maybe or a dream? <i>Sī veniet</i> is “if someone comes”, <i>sī venīret</i> is “if someone came, but no”." },
        { mood: "think", say: "<i>Nisi</i> is “unless”, and <i>quis</i> after <i>sī</i> is “anyone”. Small words, but the whole sentence hangs on them." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "sī vocābis, veniam: if you (sg.) call, I will come." },
        { k: "verb", text: "sī videat, fugiāmus: should see, we would flee." },
        { k: "verb", text: "sī habērem, vidērem: if I had, I would see." },
        { k: "verb", text: "sī vīdissem, mānsissem: if I had seen, I would have stayed." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
