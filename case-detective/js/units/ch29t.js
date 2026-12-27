/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 29 (9th grade, Latin III), add-on "29t" (2.32).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["29t"] and has no other effect. The game loads it with the
 * files of chapter 29 (chapter 29's entry in js/courses.js names it in more) and adds its file after them.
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
 *                wrong; k is the slip (mood, voice, not, tense, noun-number, meaning, preposition), say is
 *                what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in a wrong order
 * Each word has its dictionary meaning g (shown on a tap before the answer, so it never tells a form), its
 * meaning in this sentence en and its form f (both shown after the answer).
 *
 * The imperfect subjunctive: a verb's form is "3rd sg. impf. subjunctive" or "3rd pl. impf. passive
 * subjunctive". Every word of a clause that ut or nē opens carries cl: true.
 *
 * A clause of purpose after a past main verb has the imperfect subjunctive. Where the clause has the subject
 * of the main verb, one tile reads ut (or nē) and the verb: "to see", "in order not to be heard". Where it
 * has a subject of its own, ut is "so that" and the verb says "might": so that, the daughter, might answer.
 *
 * A clause of result: a sign word (tam, ita, sīc, tantus) stands in the main clause, ut is "that" with a tile
 * of its own, and the verb's English is a plain fact in the tense of the main verb: that, I saw, the stars.
 * Its "not" is nōn (never nē), and one tile reads nōn and the verb: "I could not". ita and sīc say "in such
 * a way" before a result.
 *
 * sum has its subjunctive from this chapter on: sīmus as a wish is "let us be", after ut "to be".
 * nē ... quidem is "not even": one tile reads both words, and the word between them has its own.
 *
 * CD_MORE["29t"] = {
 *   chapter: 29, grade: 9,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c29-say  Say It in English: read the Latin as in the homework and build the English from word tiles;
 *              dignus with its ablative (laude digna); nē ... quidem; sum's subjunctive as a wish (nē sīmus)
 *              and in a purpose (ut in urbe sīmus); the purpose after a past verb with the main verb's
 *              subject (ut laudārēmur, ut sīdera vidērem), with its own (ut nāta respondēret), with nē
 *              (nē audīrentur) and in the passive (ut legerentur); the result after tam (ut sīdera vidērem,
 *              ut currere nōn possem), tantus (ut gaudērem), ita (ut nēmō rīdēret) and sīc (ut amer); the
 *              imperfect as "used to" and "was ...ing" (laudābant, surgēbam, labōrābāmus).
 *   ]
 * }
 *
 * Words: chapters 1 to 29 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter. Forms: the tenses met so far, the present subjunctive of chapter 28 and the imperfect subjunctive
 * and sum's subjunctive of chapter 29.
 */
(function (root) {
  "use strict";

  var TR_PROMPT = "What does it say? Tap the words in order.";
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
    var o = { id: "c29-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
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
      w("Nāta", "nom", "nāta", "daughter", "the daughter", "nom. sg."),
      w("laude", "abl", "laus", "praise, glory, fame", "of praise", "abl. sg."),
      w("digna", "nom", "dignus", "worthy, worthy of", "worthy", "nom. sg."),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres.", { after: "." })],
      [["the daughter", 0], ["is", 3], ["worthy", 2], ["of praise", 1]],
      "The daughter is worthy of praise.",
      null,
      [["by praise", 1, "preposition", "<i>Laude</i> is an ablative, but beside <i>digna</i> English says “of”: worthy of praise."],
       ["the daughters", 0, "noun-number", "<i>Nāta</i> is one daughter. “The daughters” would be <i>nātae</i>."],
       ["was", 3, "tense", "“Was” is <i>erat</i>. <i>Est</i> is the present: is."]],
      ["order", "Start with <i>nāta</i>, then <i>est</i>: the daughter is. Then worthy, and of what."],
      [{ say: "The verb is <i>est</i>. Beside it <i>dignus</i> takes an ablative: how does English say <i>laude</i>?", eliminates: "preposition" },
       { say: "<i>Nāta</i> ends in <b>-a</b>, and the verb is <i>est</i>. One daughter, or several?" }],
      "<i>Dignus</i> takes the ablative: <i>laude digna</i>, worthy of praise. <i>Digna</i> agrees with <i>nāta</i>."),

    q(2, [
      w("Ingenium", "acc", "ingenium", "nature, innate talent", "the talent", "acc. sg."),
      w("Cicerōnis", "gen", "Cicerō", "Cicero", "of Cicero", "gen. sg."),
      w("omnēs", "nom", "omnis", "every, all", "everyone", "nom. pl."),
      w("laudābant", "verb", "laudō", "praise", "(they) used to praise", "3rd pl. impf.", { after: "." })],
      [["everyone", 2], ["used to praise", 3], ["the talent", 0], ["of Cicero", 1]],
      "Everyone used to praise the talent of Cicero.",
      null,
      [["will praise", 3, "tense", "“Will praise” is <i>laudābunt</i>. <i>Laudābant</i>, with <b>-bā-</b>, is the past: used to praise."],
       ["the talents", 0, "noun-number", "<i>Ingenium</i> is one talent. “The talents” would be <i>ingenia</i>."],
       ["to Cicero", 1, "preposition", "<i>Cicerōnis</i> is the genitive: of Cicero. “To Cicero” would be <i>Cicerōnī</i>."]],
      ["order", "Start with the subject, <i>omnēs</i>, then the verb. Then what they praised, and whose it was."],
      [{ say: "The verb is <i>laudābant</i>, with <b>-bā-</b>. The past, or the future?", eliminates: "tense" },
       { say: "<i>Cicerōnis</i> ends in <b>-is</b>. Whose talent, or to whom?" }],
      "<i>Omnēs</i> alone is “everyone”, the subject of <i>laudābant</i>. <i>Cicerōnis</i> is a genitive: the talent of Cicero."),

    q(3, [
      w("Nē", null, "nē... quidem", "not... even", "not", "adverb"),
      w("magister", "nom", "magister", "teacher", "the teacher", "nom. sg."),
      w("quidem", null, "nē... quidem", "not... even", "even", "adverb"),
      w("omnia", "acc", "omnis", "every, all", "everything", "acc. pl."),
      w("scit", "verb", "sciō", "know", "knows", "3rd sg. pres.", { after: "." })],
      [["not even", [0, 2]], ["the teacher", 1], ["knows", 4], ["everything", 3]],
      "Not even the teacher knows everything.",
      null,
      [["even", [0, 2], "not", "<i>Nē … quidem</i> is “<b>not</b> even”. Without “not” the sentence says the opposite."],
       ["the teachers", 1, "noun-number", "<i>Magister</i> is one teacher. “The teachers” would be <i>magistrī</i>."],
       ["knew", 4, "tense", "“Knew” would be <i>scīvit</i>. <i>Scit</i> is the present: knows."]],
      ["order", "<i>Nē … quidem</i> is one tile, not even; then the word between them: the teacher."],
      [{ say: "The verb is <i>scit</i>. <i>Nē … quidem</i> around a word is two English words.", eliminates: "not" },
       { say: "<i>Scit</i> has no sign of the past. Now, or then?" }],
      "<i>Nē … quidem</i> is “not even”, and the word it stresses stands between: <i>nē magister quidem</i>."),

    q(4, [
      w("Nē", null, "nē", NE_G, "not", "adverb"),
      w("sine", null, "sine", "without", "without", "preposition"),
      w("librīs", "abl", "liber", "book", "books", "abl. pl."),
      w("sīmus", "verb", "sum", "be", "let us be", "1st pl. pres. subjunctive", { after: "." })],
      [["let us not be", [0, 3]], ["without books", [1, 2]]],
      "Let us not be without books.",
      null,
      [["let us be", [0, 3], "not", "<i>Nē</i> says “not” to a wish: let us <b>not</b> be without books."],
       ["we are not", [0, 3], "mood", "“We are not” is <i>nōn sumus</i>, a fact. <i>Nē sīmus</i> is a wish: let us not be."],
       ["without a book", [1, 2], "noun-number", "<i>Librīs</i> is plural: without books. “Without a book” would be <i>sine librō</i>."]],
      ["order", "<i>Nē sīmus</i> is one tile, and English says it first: let us not be. Then <i>sine librīs</i>."],
      [{ say: "Look at the verb: <i>sīmus</i>, not <i>sumus</i>. A fact, or a wish?", eliminates: "mood" },
       { say: "<i>Nē</i> stands before the wish. What does it add?" }],
      "<i>Sīmus</i> is the subjunctive of <i>sum</i>. As the main verb it is a wish, and <i>nē</i> is its “not”: let us not be."),

    q(5, [
      w("Venīmus", "verb", "veniō", "come", "we come", "1st pl. pres."),
      w("ut", null, "ut", UT_G, "to", "conjunction", { cl: true }),
      w("in", null, "in", "in, on", "in", "preposition", { cl: true }),
      w("urbe", "abl", "urbs", "city", "the city", "abl. sg.", { cl: true }),
      w("sīmus", "verb", "sum", "be", "be", "1st pl. pres. subjunctive", { cl: true, after: "." })],
      [["we come", 0], ["to be", [1, 4]], ["in the city", [2, 3]]],
      "We come to be in the city.",
      null,
      [["we are", [1, 4], "mood", "“We are” is <i>sumus</i>, a fact. After <i>ut</i>, <i>sīmus</i> tells the purpose: to be."],
       ["we came", 0, "tense", "“We came” is <i>vēnimus</i>, with a long <b>ē</b>. <i>Venīmus</i>, with <b>-īmus</b>, is the present: we come."],
       ["into the city", [2, 3], "preposition", "<i>In</i> with the ablative <i>urbe</i> tells where: in the city. “Into the city” would be <i>in urbem</i>."]],
      ["order", "First <i>venīmus</i>, we come; then the purpose: to be, and where."],
      [{ say: "Look at the verb after <i>ut</i>: <i>sīmus</i>, not <i>sumus</i>. A fact, or a purpose?", eliminates: "mood" },
       { say: "<i>Venīmus</i> ends in <b>-īmus</b>, like <i>audīmus</i>. Now, or in the past?" }],
      "<i>Ut</i> with the subjunctive <i>sīmus</i> tells why we come. The same people come and are in the city: to be."),

    q(6, [
      w("Labōrābāmus", "verb", "labōrō", "work, labor", "we were working", "1st pl. impf."),
      w("ut", null, "ut", UT_G, "to", "conjunction", { cl: true }),
      w("laudārēmur", "verb", "laudō", "praise", "be praised", "1st pl. impf. passive subjunctive", { cl: true, after: "." })],
      [["we were working", 0], ["to be praised", [1, 2]]],
      "We were working to be praised.",
      null,
      [["to praise", [1, 2], "voice", "<i>Laudārēmur</i> ends in <b>-mur</b>: passive. We are not praising; we want to be praised."],
       ["we were praised", [1, 2], "mood", "“We were praised” is a fact. After <i>ut</i>, <i>laudārēmur</i> tells the purpose: to be praised."],
       ["we are working", 0, "tense", "“We are working” is <i>labōrāmus</i>. <i>Labōrābāmus</i>, with <b>-bā-</b>, is the past: we were working."]],
      ["order", "First <i>labōrābāmus</i>, we were working. Then the purpose, <i>ut laudārēmur</i>."],
      [{ say: "The verb after <i>ut</i> is <i>laudārēmur</i>. Look at its ending: <b>-mus</b> or <b>-mur</b>?", eliminates: "voice" },
       { say: "<i>Labōrābāmus</i> has <b>-bā-</b>. Now, or in the past?" }],
      "<i>Labōrābāmus</i> is past, so the purpose has the imperfect subjunctive. <i>Laudārēmur</i>, with <b>-mur</b>, is passive: to be praised."),

    q(7, [
      w("Tacuī", "verb", "taceō", "be silent, leave unmentioned", "I was silent", "1st sg. perf."),
      w("ut", null, "ut", UT_G, "so that", "conjunction", { cl: true }),
      w("nāta", "nom", "nāta", "daughter", "the daughter", "nom. sg.", { cl: true }),
      w("respondēret", "verb", "respondeō", "answer", "might answer", "3rd sg. impf. subjunctive", { cl: true, after: "." })],
      [["I was silent", 0], ["so that", 1], ["the daughter", 2], ["might answer", 3]],
      "I was silent so that the daughter might answer.",
      null,
      [["may answer", 3, "tense", "“May” goes with a present main verb. <i>Tacuī</i> is past, so <i>respondēret</i> says “might”."],
       ["answered", 3, "mood", "“Answered” is <i>respondit</i>, a fact. After <i>ut</i>, <i>respondēret</i> tells the purpose: might answer."],
       ["as", 1, "meaning", "<i>Ut</i> is “as” with a fact. Here its verb is the subjunctive <i>respondēret</i>: so that."]],
      ["order", "First <i>tacuī</i>, I was silent. Then <i>ut</i>, so that, and who might do what."],
      [{ say: "The verb after <i>ut</i> is <i>respondēret</i>: <i>respondēre</i> with <b>-t</b>. A fact, or a purpose?", eliminates: "mood" },
       { say: "<i>Tacuī</i> is past. Does English say “may” or “might” after a past verb?" }],
      "The daughter is the subject of the clause, so English says “so that … might”. After the past <i>tacuī</i>: <i>respondēret</i>."),

    q(8, [
      w("Discessērunt", "verb", "discēdō", "go away, depart", "they went away", "3rd pl. perf."),
      w("nē", null, "nē", NE_G, "in order not to", "conjunction", { cl: true }),
      w("audīrentur", "verb", "audiō", "hear, listen to", "be heard", "3rd pl. impf. passive subjunctive", { cl: true, after: "." })],
      [["they went away", 0], ["in order not to be heard", [1, 2]]],
      "They went away in order not to be heard.",
      null,
      [["in order to be heard", [1, 2], "not", "<i>Nē</i> is the “not” of a purpose: in order <b>not</b> to be heard."],
       ["they go away", 0, "tense", "“They go away” is <i>discēdunt</i>. <i>Discessērunt</i>, with <b>-ērunt</b>, is the perfect: they went away."]],
      ["order", "First <i>discessērunt</i>, they went away. Then the purpose, <i>nē audīrentur</i>."],
      [{ say: "<i>Nē</i> stands before <i>audīrentur</i>. What does it add to a purpose?", eliminates: "not" },
       { say: "<i>Discessērunt</i> ends in <b>-ērunt</b>. Now, or in the past?" }],
      "<i>Nē</i> with the subjunctive is a purpose with “not”. <i>Audīrentur</i> has <b>-ntur</b>: passive, to be heard."),

    q(9, [
      w("Librōs", "acc", "liber", "book", "books", "acc. pl."),
      w("dedī", "verb", "dō", "give, offer", "I gave", "1st sg. perf."),
      w("ut", null, "ut", UT_G, "so that", "conjunction", { cl: true }),
      w("legerentur", "verb", "legō", "pick out, choose; read", "they might be read", "3rd pl. impf. passive subjunctive", { cl: true, after: "." })],
      [["I gave", 1], ["books", 0], ["so that", 2], ["they might be read", 3]],
      "I gave books so that they might be read.",
      null,
      [["they might read", 3, "voice", "<i>Legerentur</i> ends in <b>-ntur</b>: passive. The books do not read; they are read."],
       ["they may be read", 3, "tense", "“May” goes with a present main verb. <i>Dedī</i> is past, so <i>legerentur</i> says “might”."],
       ["I give", 1, "tense", "“I give” is <i>dō</i>. <i>Dedī</i> is the perfect: I gave."]],
      ["order", "First <i>dedī</i>, I gave, and what: books. Then <i>ut</i>, so that, and the rest."],
      [{ say: "The verb after <i>ut</i> is <i>legerentur</i>. Look at its ending: <b>-nt</b> or <b>-ntur</b>?", eliminates: "voice" },
       { say: "<i>Dedī</i> is past. Does English say “may” or “might” after a past verb?" }],
      "<i>Legerentur</i> is <i>legere</i> with <b>-ntur</b>: the imperfect subjunctive, passive. After the past <i>dedī</i>: might be read."),

    q(10, [
      w("Nocte", "abl", "nox", "night", "at night", "abl. sg."),
      w("surgēbam", "verb", "surgō", "get up, arise", "I used to get up", "1st sg. impf."),
      w("ut", null, "ut", UT_G, "to", "conjunction", { cl: true }),
      w("sīdera", "acc", "sīdus", "constellation, star", "the stars", "acc. pl.", { cl: true }),
      w("vidērem", "verb", "videō", "see; observe, understand", "see", "1st sg. impf. subjunctive", { cl: true, after: "." })],
      [["I used to get up", 1], ["at night", 0], ["to see", [2, 4]], ["the stars", 3]],
      "I used to get up at night to see the stars.",
      null,
      [["I get up", 1, "tense", "“I get up” is <i>surgō</i>. <i>Surgēbam</i>, with <b>-bā-</b>, is the past: I used to get up."],
       ["I saw", [2, 4], "mood", "“I saw” is <i>vīdī</i>, a fact. After <i>ut</i>, <i>vidērem</i> tells the purpose: to see."],
       ["the star", 3, "noun-number", "<i>Sīdera</i> is plural: the stars. One star is <i>sīdus</i>."]],
      ["order", "First <i>surgēbam</i>, I used to get up, and when. Then the purpose: to see the stars."],
      [{ say: "Look at the verb after <i>ut</i>: <i>vidēre</i> with <b>-m</b>. A fact, or a purpose?", eliminates: "mood" },
       { say: "<i>Surgēbam</i> has <b>-bā-</b>. Now, or in the past?" }],
      "<i>Surgēbam</i> is past, so the purpose has the imperfect subjunctive: <i>vidērem</i>. The same person gets up and sees: to see."),

    q(11, [
      w("Tam", null, "tam", "so, to such a degree", "so", "adverb"),
      w("diū", null, "diū", "long, for a long time", "long", "adverb"),
      w("labōrāvī", "verb", "labōrō", "work, labor", "I worked", "1st sg. perf."),
      w("ut", null, "ut", UT_G, "that", "conjunction", { cl: true }),
      w("sīdera", "acc", "sīdus", "constellation, star", "the stars", "acc. pl.", { cl: true }),
      w("vidērem", "verb", "videō", "see; observe, understand", "I saw", "1st sg. impf. subjunctive", { cl: true, after: "." })],
      [["I worked", 2], ["so", 0], ["long", 1], ["that", 3], ["I saw", 5], ["the stars", 4]],
      "I worked so long that I saw the stars.",
      null,
      [["I might see", 5, "mood", "After <i>tam</i> the clause tells a result, a plain fact: I saw. “Might” belongs to a purpose."],
       ["so that", 3, "meaning", "<i>Tam</i> already says “so”. After it <i>ut</i> is “that”: so long that."],
       ["I work", 2, "tense", "“I work” is <i>labōrō</i>. <i>Labōrāvī</i>, with <b>-vī</b>, is the perfect: I worked."]],
      ["order", "<i>Tam diū</i> goes with the main verb: I worked so long. Then <i>ut</i>, that, and the result."],
      [{ say: "<i>Tam diū</i> stands before the verb <i>labōrāvī</i>. Does the clause tell a purpose, or a result?", eliminates: "mood" },
       { say: "<i>Tam</i> is “so”. Which English word finishes it: so long … what?" }],
      "<i>Tam</i> announces a result: so long that. The result is a plain fact in English, though Latin has the subjunctive <i>vidērem</i>."),

    q(12, [
      w("Tantum", "nom", "tantus", "so large, so great", "so great", "nom. sg."),
      w("erat", "verb", "sum", "be", "was", "3rd sg. impf."),
      w("dōnum", "nom", "dōnum", "gift, present", "the gift", "nom. sg."),
      w("ut", null, "ut", UT_G, "that", "conjunction", { cl: true }),
      w("gaudērem", "verb", "gaudeō", "be glad, rejoice", "I rejoiced", "1st sg. impf. subjunctive", { cl: true, after: "." })],
      [["the gift", 2], ["was", 1], ["so great", 0], ["that", 3], ["I rejoiced", 4]],
      "The gift was so great that I rejoiced.",
      null,
      [["I might rejoice", 4, "mood", "After <i>tantum</i> the clause tells a result, a plain fact: I rejoiced. “Might” belongs to a purpose."],
       ["I rejoice", 4, "tense", "<i>Erat</i> is past, and <i>gaudērem</i> is the imperfect subjunctive: I rejoiced, not “I rejoice”."],
       ["so", 0, "meaning", "“So” alone is <i>tam</i>. <i>Tantum</i> says more: so <b>great</b>."]],
      ["order", "First <i>dōnum</i> and <i>erat</i>: the gift was. Then so great, then <i>ut</i>, that, and the result."],
      [{ say: "The main verb is <i>erat</i>, and <i>tantum</i> stands before it. A purpose, or a result?", eliminates: "mood" },
       { say: "<i>Tantum</i> goes with <i>dōnum</i>. It says more than “so”." }],
      "<i>Tantus</i> announces a result: so great that. After the past <i>erat</i> the result has the imperfect subjunctive: <i>gaudērem</i>."),

    q(13, [
      w("Ita", null, "ita", "so, thus", "in such a way", "adverb"),
      w("dīxī", "verb", "dīcō", "say, tell, speak", "I spoke", "1st sg. perf."),
      w("ut", null, "ut", UT_G, "that", "conjunction", { cl: true }),
      w("nēmō", "nom", "nēmō", "no one, nobody", "no one", "nom. sg.", { cl: true }),
      w("rīdēret", "verb", "rīdeō", "laugh, laugh at", "laughed", "3rd sg. impf. subjunctive", { cl: true, after: "." })],
      [["I spoke", 1], ["in such a way", 0], ["that", 2], ["no one", 3], ["laughed", 4]],
      "I spoke in such a way that no one laughed.",
      null,
      [["might laugh", 4, "mood", "After <i>ita</i> the result is a plain fact: no one laughed. “Might” tells a purpose."],
       ["laughs", 4, "tense", "<i>Dīxī</i> is past, and <i>rīdēret</i> is the imperfect subjunctive: laughed, not “laughs”."],
       ["I speak", 1, "tense", "“I speak” is <i>dīcō</i>. <i>Dīxī</i> is the perfect: I spoke."]],
      ["order", "First <i>dīxī</i>, I spoke, and how: in such a way. Then <i>ut</i>, that, and the result."],
      [{ say: "<i>Ita</i> stands before <i>dīxī</i>. Is the clause a purpose, or a result?", eliminates: "mood" },
       { say: "<i>Dīxī</i> is past. So when did no one laugh?" }],
      "<i>Ita</i> announces a result: in such a way that. The result is a plain fact in English: no one laughed."),

    q(14, [
      w("Sīc", null, "sīc", "so, thus", "in such a way", "adverb"),
      w("vīvō", "verb", "vīvō", "live", "I live", "1st sg. pres."),
      w("ut", null, "ut", UT_G, "that", "conjunction", { cl: true }),
      w("amer", "verb", "amō", "love, like", "I am loved", "1st sg. pres. passive subjunctive", { cl: true, after: "." })],
      [["I live", 1], ["in such a way", 0], ["that", 2], ["I am loved", 3]],
      "I live in such a way that I am loved.",
      null,
      [["I love", 3, "voice", "<i>Amer</i> ends in <b>-r</b>: passive, I am loved. “I love” would be <i>amem</i>."],
       ["I may be loved", 3, "mood", "After <i>sīc</i> the clause tells a result, a plain fact: I am loved. “May” belongs to a purpose."],
       ["I was loved", 3, "tense", "<i>Vīvō</i> is present, and <i>amer</i> is the present subjunctive: I am loved, not “I was”."]],
      ["order", "First <i>vīvō</i>, I live, and how: in such a way. Then <i>ut</i>, that, and the result."],
      [{ say: "<i>Sīc</i> stands before the verb <i>vīvō</i>. Does the clause tell a purpose, or a result?", eliminates: "mood" },
       { say: "<i>Amer</i> ends in <b>-r</b>. Do I love, or am I loved?" }],
      "<i>Sīc</i> announces a result: in such a way that. <i>Vīvō</i> is present, so the result has the present subjunctive: <i>amer</i>."),

    q(15, [
      w("Tam", null, "tam", "so, to such a degree", "so", "adverb"),
      w("dūra", "nom", "dūrus", "hard, harsh, rough, stern", "hard", "nom. sg."),
      w("erat", "verb", "sum", "be", "was", "3rd sg. impf."),
      w("via", "nom", "via", "way, road, street", "the road", "nom. sg."),
      w("ut", null, "ut", UT_G, "that", "conjunction", { cl: true }),
      w("currere", "verb", "currō", "run, rush, move quickly", "run", "infinitive", { cl: true }),
      w("nōn", null, "nōn", "not", "not", "adverb", { cl: true }),
      w("possem", "verb", "possum", "be able, can, could", "I could", "1st sg. impf. subjunctive", { cl: true, after: "." })],
      [["the road", 3], ["was", 2], ["so", 0], ["hard", 1], ["that", 4], ["I could not", [6, 7]], ["run", 5]],
      "The road was so hard that I could not run.",
      null,
      [["I could", [6, 7], "not", "<i>Nōn</i> stands before <i>possem</i>: I could <b>not</b> run."],
       ["I cannot", [6, 7], "tense", "<i>Erat</i> is past, and <i>possem</i> is the imperfect subjunctive: I could not, not “I cannot”."],
       ["is", 2, "tense", "“Is” would be <i>est</i>. <i>Erat</i> is the past: was."]],
      ["order", "First <i>via</i> and <i>erat</i>: the road was. Then so hard, then <i>ut</i>, that, and the result."],
      [{ say: "The main verb is <i>erat</i>, a past tense. So is the result now, or in the past?", eliminates: "tense" },
       { say: "<i>Nōn</i> stands before <i>possem</i>. Could I run, or not?" }],
      "A result has <i>nōn</i> for its “not”, never <i>nē</i>. <i>Possem</i> is the imperfect subjunctive of <i>possum</i>: I could not.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["29t"] = {
    chapter: 29, grade: 9,
    method: [
      { title: "Read the verb", text: "Find the verb first: who acts, one or more, and when." },
      { title: "Past main verb?", text: "After a past verb the clause has the infinitive with an ending: ut vidērem, to see." },
      { title: "A sign word?", text: "tam, ita, sīc or tantus before ut: a result. English says so … that, and a plain fact." }
    ],
    files: [{
      id: "c29-say", n: 14, title: "Say It in English",
      blurb: "Read the Latin, build the English: “so long that I saw the stars”.",
      briefing: [
        { mood: "wave", say: "A sentence in Latin, and English words to build it with. Some of the words are traps." },
        { mood: "point", show: "recap", say: "My method: the verb first. An infinitive with an ending is the imperfect subjunctive: <i>vidērem</i>, <i>respondēret</i>." },
        { mood: "think", say: "After a past verb a purpose has it: <i>ut vidērem</i>, “to see”, or “so that … might”. After <i>nē</i>: “in order not to”." },
        { mood: "think", say: "A sign word, <i>tam</i>, <i>ita</i>, <i>sīc</i> or <i>tantus</i>, announces a result: “so … that”, and then a plain fact." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "nē audīrentur: in order not to be heard." },
        { k: "verb", text: "tam diū ut vidērem: so long that I saw." },
        { k: "verb", text: "ut currere nōn possem: that I could not run." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
