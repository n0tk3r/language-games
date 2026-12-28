/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 32 (9th grade, Latin III), add-on "32t" (2.35).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["32t"] and has no other effect. The game loads it with the
 * files of chapter 32 (chapter 32's entry in js/courses.js names it in more) and adds its file after them.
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
 *                wrong; k is the slip (tense, degree, describes, not, person, meaning, noun-number,
 *                number, whose, command, neuter, lookalike), say is what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in a wrong order
 * Each word has its dictionary meaning g (shown on a tap before the answer, so it never tells a form), its
 * meaning in this sentence en and its form f (both shown after the answer).
 *
 * Adverbs: an adverb of the book's two charts is written with the headword of its describing word (celerrimē: celer;
 * optimē: bene) and the form "adverb", "adverb, comparative" or "adverb, superlative". The comparative is "more ..."
 * ("better"), the superlative "very ..." or "most ...", and right after quam "as ... as possible" (quam then has of,
 * the index of the superlative). After a comparative quam is "than".
 *
 * Volō, nōlō, mālō: "want", "not want", "prefer"; mālō weighs two things of one form with quam, "rather than". What one
 * wants to do is an infinitive; someone else who should do it stands in the accusative (quid mē facere vīs, "what do you
 * want me to do"). Nōlī and nōlīte with an infinitive are "do not".
 *
 * The proviso: dummodo opens a clause of its own, one comma part, every word of it with cl: true. Its verb is a
 * subjunctive, the present after a present or a future, the imperfect after a past tense; English says the plain fact,
 * "so long as you (sg.) offer". Its "not" is nē, right after dummodo, in one tile with the verb.
 *
 * CD_MORE["32t"] = {
 *   chapter: 32, grade: 9,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c32-say  Say It in English: read the Latin as in the homework and build the English from word tiles;
 *              adverbs in the three degrees (celerrimē, fortius, melius, facilius, quam optimē); volō in the
 *              present and the future (vīs, vult, volent), nōluērunt, mālumus with quam, nōlīte with an
 *              infinitive, mālīs in an indirect question; dummodo with the present and, after nē, the imperfect
 *              subjunctive; custōdiae, exercitus, paupertās, dīves, pauper, pār with a dative, pateō, praebeō.
 *   ]
 * }
 *
 * Words: chapters 1 to 32 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter. Forms: the tenses met so far and the four tenses of the subjunctive (chapters 28 to 30).
 */
(function (root) {
  "use strict";

  var TR_PROMPT = "What does it say? Tap the words in order.";
  var QUAM_G = "than; as… as possible";
  var DUMMODO_G = "provided that, so long as";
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
    var o = { id: "c32-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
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
      w("Fīlia", "nom", "fīlia", "daughter", "daughter", "nom. sg."),
      w("nostra", "nom", "noster", "our, ours", "our", "nom. sg.", { of: 0 }),
      w("celerrimē", null, "celer", "swift, quick, rapid", "very swiftly", "adverb, superlative"),
      w("currēbat", "verb", "currō", "run, rush, move quickly", "was running", "3rd sg. impf.", { after: "." })],
      [["our", 1], ["daughter", 0], ["was running", 3], ["very swiftly", 2]],
      "Our daughter was running very swiftly.",
      ["Very swiftly our daughter was running."],
      [["more swiftly", 2, "degree", "“More swiftly” would be <i>celerius</i>. <b>-rimē</b> is the superlative."],
       ["swift", 2, "describes", "“Swift” describes someone. The <b>-ē</b> tells how: very swiftly."],
       ["runs", 3, "tense", "“Runs” would be <i>currit</i>. The sign <b>-bā-</b> tells of the past: was running."]],
      ["order", "First <i>fīlia nostra</i>, our daughter. Then the verb, and how."],
      [{ say: "The word in <b>-ē</b> goes with the verb: it tells how.", eliminates: "describes" },
       { say: "<b>-rimē</b> is the end of a superlative." }],
      "An adverb tells how: <i>celeriter, celerius, celerrimē</i>. The last one is “very swiftly” or “most swiftly”."),

    q(2, [
      w("Puella", "nom", "puella", "girl", "the girl", "nom. sg."),
      w("fortius", null, "fortis", "strong, brave", "more bravely", "adverb, comparative"),
      w("respondit", "verb", "respondeō", "answer", "answered", "3rd sg. perf."),
      w("quam", null, "quam", QUAM_G, "than", "conjunction"),
      w("ego", "nom", "ego", "I", "I", "nom. sg.", { after: "." })],
      [["the girl", 0], ["answered", 2], ["more bravely", 1], ["than", 3], ["I", 4]],
      "The girl answered more bravely than I.",
      ["More bravely than I the girl answered."],
      [["very bravely", 1, "degree", "“Very bravely” would be <i>fortissimē</i>. <b>-ius</b> compares: more bravely."],
       ["braver", 1, "describes", "“Braver” describes someone: <i>fortior</i>. Here the word tells how."],
       ["answers", 2, "tense", "“Answers” is <i>respondet</i>. <i>Respondit</i> is the perfect: answered."]],
      ["order", "First the girl and what she did. Then how, and <i>quam</i> with <i>ego</i>."],
      [{ say: "The verb ends in <b>-it</b>. Its present is <i>respondet</i>.", eliminates: "tense" },
       { say: "<i>Quam</i> weighs two sides: the girl and <i>ego</i>." }],
      "<i>Fortius</i> is the comparative of <i>fortiter</i>. After it <i>quam</i> is “than”, and both sides are nominative."),

    q(3, [
      w("Pauper", "nom", "pauper", "of small means, poor", "the poor man", "nom. sg."),
      w("melius", null, "bene", "well", "better", "adverb, comparative"),
      w("dormit", "verb", "dormiō", "sleep", "sleeps", "3rd sg. pres."),
      w("quam", null, "quam", QUAM_G, "than", "conjunction"),
      w("dīves", "nom", "dīves", "rich, wealthy", "the rich man", "nom. sg.", { after: "." })],
      [["the poor man", 0], ["sleeps", 2], ["better", 1], ["than", 3], ["the rich man", 4]],
      "The poor man sleeps better than the rich man.",
      ["Better than the rich man the poor man sleeps."],
      [["slept", 2, "tense", "“Slept” would be <i>dormīvit</i>. <i>Dormit</i> is a present: sleeps."],
       ["well", 1, "degree", "“Well” is <i>bene</i>. <i>Melius</i> is its comparative: better."],
       ["the rich men", 4, "noun-number", "<i>Dīves</i> is one rich man. “The rich men” would be <i>dīvitēs</i>."]],
      ["order", "<i>Pauper</i> stands first: the poor man sleeps better. After <i>quam</i> comes the other."],
      [{ say: "The verb ends in <b>-it</b>, not in <b>-īvit</b>. Which time is it?", eliminates: "tense" },
       { say: "<i>Bene, melius, optimē</i>: which of the three is here?" }],
      "<i>Bene</i> has a comparative of another stem: <i>melius</i>. A man with nothing to guard sleeps well!"),

    q(4, [
      w("Quid", "acc", "quis", QUIS_G, "what", "acc. sg."),
      w("mē", "acc", "ego", "I", "me", "acc. sg."),
      w("facere", "verb", "faciō", "make, do, accomplish", "to do", "infinitive"),
      w("vīs", "verb", "volō", "wish, want, be willing", "do you (sg.) want", "2nd sg. pres.", { after: "?" })],
      [["what", 0], ["do you (sg.) want", 3], ["me", 1], ["to do", 2]],
      "What do you (sg.) want me to do?",
      null,
      [["do you (pl.) want", 3, "number", "“Do you (pl.) want” would be <i>vultis</i>. <i>Vīs</i> is said to one person."],
       ["did you (sg.) want", 3, "tense", "“Did you (sg.) want” would be <i>voluistī</i>. <i>Vīs</i> is a present."],
       ["us", 1, "number", "“Us” would be <i>nōs</i>. <i>Mē</i> is one person: me."]],
      ["who-whom", "After <i>quid</i> comes the one who wants. <i>Mē</i> is the one who should do it."],
      [{ say: "The verb ends in <b>-s</b>: it is said to one person.", eliminates: "number" },
       { say: "Who should do it? Look for the accusative." }],
      "The one who should do it is accusative: <i>mē facere</i>, “me to do”. <i>Vīs</i> is the odd form of <i>volō</i>: you (sg.) want."),

    q(5, [
      w("Custōdiae", "nom", "custōdiae", "guards", "the guards", "nom. pl."),
      w("nocte", "abl", "nox", "night", "at night", "abl. sg."),
      w("dormīre", "verb", "dormiō", "sleep", "to sleep", "infinitive"),
      w("nōluērunt", "verb", "nōlō", "not wish, be unwilling", "(they) did not want", "3rd pl. perf.", { after: "." })],
      [["the guards", 0], ["did not want", 3], ["to sleep", 2], ["at night", 1]],
      "The guards did not want to sleep at night.",
      ["At night the guards did not want to sleep."],
      [["wanted", 3, "not", "“Wanted” would be <i>voluērunt</i>. The <i>nō-</i> says no: did not want."],
       ["do not want", 3, "tense", "“Do not want” is <i>nōlunt</i>. <b>-ērunt</b> is the perfect: did not want."],
       ["the protection", 0, "noun-number", "“The protection” is <i>custōdia</i>. The plural is the people who guard."]],
      ["order", "First <i>custōdiae</i> and <i>nōluērunt</i>: the guards did not want. Then what, and when."],
      [{ say: "The verb begins with <i>nō-</i>. What does that add?", eliminates: "not" },
       { say: "<b>-ērunt</b> is the ending of the perfect, for “they”." }],
      "<i>Nōluērunt</i> is the perfect of <i>nōlō</i>: <i>nōlu-</i> and <b>-ērunt</b>. Good guards do not sleep on duty."),

    q(6, [
      w("Legere", "verb", "legō", "read, choose", "to read", "infinitive"),
      w("mālumus", "verb", "mālō", "want more, prefer", "we prefer", "1st pl. pres."),
      w("quam", null, "quam", QUAM_G, "rather than", "conjunction"),
      w("scrībere", "verb", "scrībō", "write, compose", "to write", "infinitive", { after: "." })],
      [["we prefer", 1], ["to read", 0], ["rather than", 2], ["to write", 3]],
      "We prefer to read rather than to write.",
      null,
      [["they prefer", 1, "person", "“They prefer” is <i>mālunt</i>. <i>Mālumus</i> ends in <b>-mus</b>: we prefer."],
       ["we want", 1, "meaning", "“We want” is <i>volumus</i>. The <i>mā-</i> says “more”: we prefer."],
       ["and", 2, "meaning", "“And” would be <i>et</i>. <i>Quam</i> weighs one thing against the other: rather than."]],
      ["order", "What we like more stands before <i>quam</i>: to read. The other stands after it."],
      [{ say: "The verb ends in <b>-mus</b>. Who is that?", eliminates: "person" },
       { say: "The <i>mā-</i> is what is left of <i>magis</i>, “more”." }],
      "<i>Mālō</i> weighs two things, with <i>quam</i> between them. Here both are infinitives: <i>legere</i> and <i>scrībere</i>."),

    q(7, [
      w("Nōlīte", "verb", "nōlō", "not wish, be unwilling", "do not", "imperative pl."),
      w("librōs", "acc", "liber", "book", "the books", "acc. pl."),
      w("āmittere", "verb", "āmittō", "send away; lose, let go", "lose", "infinitive", { after: "," }),
      w("puellae", "voc", "puella", "girl", "girls", "voc. pl.", { after: "!" })],
      [["do not", 0], ["lose", 2], ["the books", 1], ["girls", 3]],
      "Do not lose the books, girls!",
      ["Girls, do not lose the books!"],
      [["we do not want", 0, "command", "“We do not want” is <i>nōlumus</i>. <i>Nōlīte</i> is an order: do not."],
       ["the book", 1, "noun-number", "<i>Librōs</i> is several books. One book would be <i>librum</i>."],
       ["girl", 3, "number", "<i>Nōlīte</i> is said to more than one. One girl would hear <i>nōlī</i>."]],
      ["order", "<i>Nōlīte</i> opens the order: do not. Then the deed, and the thing."],
      [{ say: "The verb ends in <b>-te</b>, like <i>currite</i>. What does that do?", eliminates: "command" },
       { say: "How many girls are spoken to?" }],
      "“Be unwilling to lose!” is the Latin way to say “do not lose!”: <i>nōlīte</i> with an infinitive."),

    q(8, [
      w("Mox", null, "mox", "soon", "soon", "adverb"),
      w("omnēs", "nom", "omnis", "every, all", "all", "nom. pl."),
      w("pācem", "acc", "pāx", "peace", "peace", "acc. sg."),
      w("volent", "verb", "volō", "wish, want, be willing", "(they) will want", "3rd pl. fut.", { after: "." })],
      [["soon", 0], ["all", 1], ["will want", 3], ["peace", 2]],
      "Soon all will want peace.",
      ["All will want peace soon."],
      [["want", 3, "tense", "“Want” is <i>volunt</i>, with <b>-u-</b>. <i>Volent</i> has the <b>-e-</b> of the future: will want."],
       ["will prefer", 3, "meaning", "“Will prefer” would be <i>mālent</i>. <i>Volent</i> is from <i>volō</i>: will want."],
       ["all things", 1, "neuter", "“All things” would be <i>omnia</i>. <i>Omnēs</i> means people: all."]],
      ["order", "First <i>mox</i>, soon. Then who, and what they will want."],
      [{ say: "One letter of the verb tells the time: <b>-e-</b>, not <b>-u-</b>.", eliminates: "tense" },
       { say: "<i>Mox</i> looks forward." }],
      "The future of <i>volō</i> goes like <i>agō</i>: <i>volam, volēs, volet</i>. Only one letter keeps <i>volent</i> from <i>volunt</i>."),

    q(9, [
      w("Manēbimus", "verb", "maneō", "remain, stay", "we will stay", "1st pl. fut.", { after: "," }),
      w("dummodo", null, "dummodo", DUMMODO_G, "so long as", "conjunction", { cl: true }),
      w("aquam", "acc", "aqua", "water", "water", "acc. sg.", { cl: true }),
      w("praebeās", "verb", "praebeō", "offer, provide", "you (sg.) offer", "2nd sg. pres. subjunctive", { cl: true, after: "." })],
      [["we will stay", 0], ["so long as", 1], ["you (sg.) offer", 3], ["water", 2]],
      "We will stay, so long as you (sg.) offer water.",
      ["So long as you (sg.) offer water, we will stay."],
      [["we stay", 0, "tense", "“We stay” is <i>manēmus</i>. <b>-bi-</b> is the sign of the future: we will stay."],
       ["you (pl.) offer", 3, "number", "“You (pl.) offer” would be <i>praebeātis</i>. <i>Praebeās</i> is said to one person."],
       ["although", 1, "meaning", "“Although” would be <i>cum</i> with a <i>tamen</i>. <i>Dummodo</i> names a condition."]],
      ["order", "First <i>manēbimus</i>, we will stay. Then the condition from <i>dummodo</i> on."],
      [{ say: "<b>-bi-</b>: does the first verb look back or forward?", eliminates: "tense" },
       { say: "The last verb ends in <b>-s</b>. How many people is that?" }],
      "The verb after <i>dummodo</i> is a subjunctive, but English says it plainly: so long as you (sg.) offer."),

    q(10, [
      w("Magister", "nom", "magister", "teacher", "the teacher", "nom. sg."),
      w("docēbat", "verb", "doceō", "teach", "used to teach", "3rd sg. impf.", { after: "," }),
      w("dummodo", null, "dummodo", DUMMODO_G, "so long as", "conjunction", { cl: true }),
      w("nē", null, "nē", "not", "not", "adverb", { cl: true }),
      w("dormīrēmus", "verb", "dormiō", "sleep", "we slept", "1st pl. impf. subjunctive", { cl: true, after: "." })],
      [["the teacher", 0], ["used to teach", 1], ["so long as", 2], ["we did not sleep", [3, 4]]],
      "The teacher used to teach, so long as we did not sleep.",
      ["So long as we did not sleep, the teacher used to teach."],
      [["we do not sleep", [3, 4], "tense", "“We do not sleep” would be <i>nē dormiāmus</i>, a present."],
       ["we slept", [3, 4], "not", "“We slept” is <i>dormīrēmus</i> alone. The <i>nē</i> says no."],
       ["since", 2, "meaning", "“Since” is <i>cum</i>. <i>Dummodo</i> names a condition: so long as."]],
      ["order", "First the teacher and <i>docēbat</i>. Then from <i>dummodo</i> on."],
      [{ say: "The last verb has a whole infinitive inside. Past or present?", eliminates: "tense" },
       { say: "What does the small word after <i>dummodo</i> add?" }],
      "After the past <i>docēbat</i> comes the imperfect subjunctive. The “not” of such a clause is <i>nē</i>."),

    q(11, [
      w("Haec", "nom", "hic", "this", "this", "nom. sg.", { of: 1 }),
      w("porta", "nom", "porta", "gate, entrance", "gate", "nom. sg."),
      w("pauperibus", "dat", "pauper", "of small means, poor", "to the poor", "dat. pl."),
      w("patēbat", "verb", "pateō", "be open, lie open", "used to be open", "3rd sg. impf.", { after: "." })],
      [["this", 0], ["gate", 1], ["used to be open", 3], ["to the poor", 2]],
      "This gate used to be open to the poor.",
      ["To the poor this gate used to be open."],
      [["is open", 3, "tense", "“Is open” is <i>patet</i>. The sign <b>-bā-</b> tells of the past: used to be open."],
       ["to the poor man", 2, "noun-number", "“To the poor man” would be <i>pauperī</i>. <i>Pauperibus</i> is more than one."],
       ["of the poor", 2, "whose", "“Of the poor” would be <i>pauperum</i>. <i>Pauperibus</i> is a dative: to the poor."]],
      ["order", "First <i>haec porta</i>, this gate. Then the verb, and to whom."],
      [{ say: "Is the sign <b>-bā-</b> in the verb? What does it tell?", eliminates: "tense" },
       { say: "<b>-ibus</b> is a plural. Here it is a dative." }],
      "<i>Pateō</i> is “be open”. The dative tells to whom: <i>pauperibus</i>, to the poor."),

    q(12, [
      w("Nēmō", "nom", "nēmō", "no one, nobody", "no one", "nom. sg."),
      w("huic", "dat", "hic", "this", "to this", "dat. sg.", { of: 2 }),
      w("exercituī", "dat", "exercitus", "army", "army", "dat. sg."),
      w("pār", "nom", "pār", "equal, like", "equal", "nom. sg.", { of: 0 }),
      w("erat", "verb", "sum", "be", "was", "3rd sg. impf.", { after: "." })],
      [["no one", 0], ["was", 4], ["equal", 3], ["to this", 1], ["army", 2]],
      "No one was equal to this army.",
      null,
      [["is", 4, "tense", "“Is” would be <i>est</i>. <i>Erat</i> is a past: was."],
       ["armies", 2, "noun-number", "<i>Exercituī</i> is one army. “Armies” would be <i>exercitibus</i>."],
       ["of this", 1, "whose", "“Of this” would be <i>huius</i>. <i>Huic</i> is a dative: to this."]],
      ["order", "First <i>nēmō</i> and <i>erat</i>: no one was. Then <i>pār</i>, and to whom."],
      [{ say: "The verb is <i>erat</i>. Is it a present or a past?", eliminates: "tense" },
       { say: "<i>Pār</i> wants a dative. Two words have it." }],
      "<i>Pār</i>, “equal”, goes with a dative, as <i>similis</i> can: <i>huic exercituī</i>, to this army."),

    q(13, [
      w("Dīc", "verb", "dīcō", "say, tell, speak", "tell", "imperative sg."),
      w("mihi", "dat", "ego", "I", "me", "dat. sg."),
      w("quid", "acc", "quis", QUIS_G, "what", "acc. sg.", { cl: true }),
      w("mālīs", "verb", "mālō", "want more, prefer", "you (sg.) prefer", "2nd sg. pres. subjunctive", { cl: true, after: "." })],
      [["tell (sg.)", 0], ["me", 1], ["what", 2], ["you (sg.) prefer", 3]],
      "Tell (sg.) me what you (sg.) prefer.",
      null,
      [["you (pl.) prefer", 3, "number", "“You (pl.) prefer” would be <i>mālītis</i>. <i>Mālīs</i> is said to one person."],
       ["you (sg.) want", 3, "meaning", "“You (sg.) want” would be <i>velīs</i>. The <i>mā-</i> says “more”: you (sg.) prefer."],
       ["why", 2, "lookalike", "“Why” is <i>cūr</i>. <i>Quid</i> asks for a thing: what."]],
      ["order", "First the order, <i>dīc mihi</i>. Then the question, with <i>quid</i> first."],
      [{ say: "The last verb ends in <b>-s</b>. How many people is that?", eliminates: "number" },
       { say: "The <i>mā-</i> is what is left of <i>magis</i>, “more”." }],
      "An indirect question has a subjunctive: <i>mālīs</i>, with the sign <b>-ī-</b>, as in <i>sīs</i>. English says it plainly."),

    q(14, [
      w("Fīlius", "nom", "fīlius", "son", "the son", "nom. sg."),
      w("quam", null, "quam", QUAM_G, "as … as possible", "adverb", { of: 2 }),
      w("optimē", null, "bene", "well", "as well as possible", "adverb, superlative"),
      w("legere", "verb", "legō", "read, choose", "to read", "infinitive"),
      w("vult", "verb", "volō", "wish, want, be willing", "wants", "3rd sg. pres.", { after: "." })],
      [["the son", 0], ["wants", 4], ["to read", 3], ["as well as possible", [1, 2]]],
      "The son wants to read as well as possible.",
      null,
      [["wanted", 4, "tense", "“Wanted” would be <i>voluit</i>. <i>Vult</i> is a present: wants."],
       ["as good as possible", [1, 2], "describes", "“As good as possible” describes someone: <i>quam optimus</i>. Here it tells how."],
       ["the sons", 0, "noun-number", "<i>Fīlius</i> is one son. “The sons” would be <i>fīliī</i>, with <i>volunt</i>."]],
      ["order", "First the son and <i>vult</i>. Then what the son wants to do, and how."],
      [{ say: "The verb is <i>vult</i>, not <i>voluit</i>. Which time is it?", eliminates: "tense" },
       { say: "<i>Quam</i> stands right before a superlative." }],
      "<i>Quam</i> with a superlative is “as … as possible”. What one wants to do is an infinitive: <i>legere vult</i>."),

    q(15, [
      w("Paupertātem", "acc", "paupertās", "poverty, humble circumstances", "poverty", "acc. sg."),
      w("facilius", null, "facilis", "easy, agreeable", "more easily", "adverb, comparative"),
      w("tulī", "verb", "ferō", "carry, bring; endure", "I endured", "1st sg. perf."),
      w("quam", null, "quam", QUAM_G, "than", "conjunction"),
      w("dīvitiās", "acc", "dīvitiae", "riches, wealth", "riches", "acc. pl.", { after: "." })],
      [["I endured", 2], ["poverty", 0], ["more easily", 1], ["than", 3], ["riches", 4]],
      "I endured poverty more easily than riches.",
      ["Poverty I endured more easily than riches.", "More easily than riches I endured poverty."],
      [["I endure", 2, "tense", "“I endure” is <i>ferō</i>. The stem <i>tul-</i> is of the perfect: I endured."],
       ["easily", 1, "degree", "“Easily” is <i>facile</i>. <b>-ius</b> compares: more easily."],
       ["the poor", 0, "lookalike", "“The poor” would be <i>pauperēs</i>. <i>Paupertās</i> is the noun: poverty."]],
      ["order", "First <i>tulī</i> and <i>paupertātem</i>: I endured poverty. Then how, and <i>quam</i>."],
      [{ say: "The verb <i>tulī</i> is from <i>ferō</i>. Which time does it tell?", eliminates: "tense" },
       { say: "<i>Facile, facilius, facillimē</i>: which one is here?" }],
      "Both things on the scales are accusative: <i>paupertātem … quam dīvitiās</i>. Riches can be heavy to carry!")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["32t"] = {
    chapter: 32, grade: 9,
    method: [
      { title: "Read the verb", text: "Who acts, one or more, and when? volō wants, nōlō does not want, mālō prefers." },
      { title: "How is it done?", text: "The adverb tells. With -ius: more, or rather. With -issimē, -rimē or -limē: most, or very." },
      { title: "One condition?", text: "After dummodo stands a subjunctive. English says it plainly: so long as you (sg.) come." }
    ],
    files: [{
      id: "c32-say", n: 14, title: "Say It in English",
      blurb: "Read the Latin, build the English: “We prefer to read …”.",
      briefing: [
        { mood: "wave", say: "A sentence in Latin, and English words to build it with. Some of the words are traps." },
        { mood: "point", show: "recap", say: "My method: the verb first. Then the adverb beside it: <i>fortiter</i>, <i>fortius</i> or <i>fortissimē</i>?" },
        { mood: "think", say: "Three verbs look alike: <i>volō</i> wants, <i>nōlō</i> does not want, <i>mālō</i> prefers. The first letters tell them apart." },
        { mood: "think", say: "And two small words weigh a lot: <i>quam</i>, “than” or “as … as possible”, and <i>dummodo</i>, “so long as”." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "celerrimē currēbat: was running very swiftly." },
        { k: "verb", text: "nōlīte āmittere: do not lose (pl.)!" },
        { k: "verb", text: "quid mē facere vīs?: what do you (sg.) want me to do?" },
        { k: "verb", text: "dummodo praebeās: so long as you (sg.) offer." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
