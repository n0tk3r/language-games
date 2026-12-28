/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 38 (9th grade, Latin III), add-on "38t" (2.41).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["38t"] and has no other effect. The game loads it with the
 * files of chapter 38 (chapter 38's entry in js/courses.js names it in more) and adds its file after them.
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
 * A clause of characteristic: quī, quae, quod with a subjunctive after words that name nobody known ("nēmō est quī",
 * "nihil est quod", "quid est quod", "sunt quī", "sōlus est quī"). Every word of the clause has cl: true. The mood is
 * said as a plain fact ("there was no one who feared the king"), and the tense follows the main verb. A clause about a
 * known person has an indicative, and its words have rel, the index of the word quī points back to.
 *   the dative of reference   one tile, "in my eyes" ("in the son's eyes"): the statement around it is whole without it
 *   the supine in -um         with a verb of going or coming: "to see", the aim (f "supine in -um")
 *   the supine in -ū          beside an adjective: "to read", in what way (f "supine in -ū")
 *
 * CD_MORE["38t"] = {
 *   chapter: 38, grade: 9,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c38-say  Say It in English: read the Latin as in the homework and build the English from word tiles.
 *   ]
 * }
 *
 * Words: chapters 1 to 38 of the vocabulary file only. Every lemma is a headword of that file letter for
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
    var o = { id: "c38-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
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
      w("Sunt", "verb", "sum", "be", "there are some", "3rd pl. pres."),
      w("quī", "nom", "quī", "who, which, that", "who", "nom. pl.", { cl: true }),
      w("mare", "acc", "mare", "sea", "the sea", "acc. sg.", { cl: true }),
      w("ament", "verb", "amō", "love, like", "(they) love", "3rd pl. pres. subjunctive", { cl: true, after: "." })],
      [["there are some", 0], ["who", 1], ["love", 3], ["the sea", 2]],
      "There are some who love the sea.",
      null,
      [["loved", 3, "tense", "“Loved” would be <i>amāvērunt</i>. <i>Ament</i> is now: love."],
       ["there is someone", 0, "number", "“There is someone” would be <i>est</i>. <i>Sunt</i> is several people."],
       ["whom", 1, "who-whom", "“Whom” would be <i>quōs</i>. <i>Quī</i> is the subject: they love."]],
      ["order", "First <i>sunt</i>, then <i>quī</i>: its clause tells what people there are."],
      [{ say: "Look at the verb <i>ament</i>: now, or in the past?", eliminates: "tense" },
       { say: "<i>Quī</i> is a nominative. Who does the loving?" }],
      "<i>Sunt quī</i> names nobody you know: “there are some who”. So <i>ament</i> is a subjunctive, but English says a plain “love”."),

    q(2, [
      w("Nihil", "nom", "nihil", "nothing", "nothing", "nom. sg."),
      w("est", "verb", "sum", "be", "there is", "3rd sg. pres."),
      w("quod", "acc", "quī", "who, which, that", "that", "acc. sg.", { cl: true }),
      w("iūdex", "nom", "iūdex", "judge", "the judge", "nom. sg.", { cl: true }),
      w("metuat", "verb", "metuō", "fear, dread; be afraid for", "fears", "3rd sg. pres. subjunctive", { cl: true, after: "." })],
      [["there is", 1], ["nothing", 0], ["that", 2], ["the judge", 3], ["fears", 4]],
      "There is nothing that the judge fears.",
      null,
      [["feared", 4, "tense", "“Feared” would be <i>metuit</i> or <i>metuēbat</i>. <i>Metuat</i> is now: fears."],
       ["the judges", 3, "noun-number", "“The judges” would be <i>iūdicēs</i>. <i>Iūdex</i> is one."],
       ["there was", 1, "tense", "“There was” would be <i>erat</i> or <i>fuit</i>. <i>Est</i> is now: there is."]],
      ["order", "First <i>est</i> and <i>nihil</i>, then <i>quod</i>, and then who fears."],
      [{ say: "Look at the verb <i>metuat</i>: now, or in the past?", eliminates: "tense" },
       { say: "<i>Iūdex</i> is a nominative: the one who fears. One judge, or more?" }],
      "After <i>nihil est quod</i> the verb is a subjunctive, <i>metuat</i>: no known thing is named. English says a plain “fears”."),

    q(3, [
      w("Fīliō", "dat", "fīlius", "son", "in the son’s eyes", "dat. sg."),
      w("pater", "nom", "pater", "father", "the father", "nom. sg."),
      w("sapiēns", "nom", "sapiēns", "wise, judicious", "wise", "nom. sg.", { of: 1 }),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres.", { after: "." })],
      [["in the son’s eyes", 0], ["the father", 1], ["is", 3], ["wise", 2]],
      "In the son’s eyes the father is wise.",
      ["The father is wise in the son’s eyes.", "The father in the son’s eyes is wise."],
      [["was", 3, "tense", "“Was” would be <i>erat</i> or <i>fuit</i>. <i>Est</i> is now: is."],
       ["in my eyes", 0, "person", "“In my eyes” would be <i>mihi</i>. <i>Fīliō</i> is “in the son’s eyes”."],
       ["the fathers", 1, "number", "“The fathers” would be <i>patrēs</i>, with <i>sunt</i>. <i>Pater</i> is one."]],
      ["order", "Read <i>est</i> first: who is wise? Then say in whose eyes, <i>fīliō</i>."],
      [{ say: "Look at the verb <i>est</i>: now, or over?", eliminates: "tense" },
       { say: "Take <i>fīliō</i> away: a whole statement is left. In whose eyes is it so?" }],
      "<i>Fīliō</i> is a dative of reference: it tells for whom the whole statement is so, “in the son’s eyes”."),

    q(4, [
      w("Urbem", "acc", "urbs", "city", "the city", "acc. sg."),
      w("vīsum", "verb", "videō", "see", "to see", "supine in -um"),
      w("vēnimus", "verb", "veniō", "come", "we came", "1st pl. perf.", { after: "." })],
      [["we came", 2], ["to see", 1], ["the city", 0]],
      "We came to see the city.",
      null,
      [["we come", 2, "tense", "“We come” would be <i>venīmus</i>, with a short <b>e</b>. <i>Vēnimus</i> is over: we came."],
       ["they came", 2, "person", "“They came” would be <i>vēnērunt</i>. The ending <b>-imus</b> is “we”."],
       ["seen", 1, "participle", "“Seen” would be <i>vīsam</i>, beside <i>urbem</i>. <i>Vīsum</i> tells why we came."]],
      ["order", "First <i>vēnimus</i>, then why: <i>vīsum</i>, and last what: <i>urbem</i>."],
      [{ say: "Look at the long <b>ē</b> of the verb <i>vēnimus</i>: now, or over?", eliminates: "tense" },
       { say: "<i>Vīsum</i> stands with a verb of coming. What did we come to do?" }],
      "<i>Vīsum</i> is a supine: with a verb of going or coming it tells the aim, “to see”. Its object is <i>urbem</i>."),

    q(5, [
      w("Liber", "nom", "liber", "book", "the book", "nom. sg."),
      w("facilis", "nom", "facilis", "easy, agreeable", "easy", "nom. sg.", { of: 0 }),
      w("lēctū", "verb", "legō", "pick out, choose; read", "to read", "supine in -ū"),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres.", { after: "." })],
      [["the book", 0], ["is", 3], ["easy", 1], ["to read", 2]],
      "The book is easy to read.",
      null,
      [["was", 3, "tense", "“Was” would be <i>erat</i> or <i>fuit</i>. <i>Est</i> is now: is."],
       ["hard", 1, "meaning", "“Hard” would be <i>difficilis</i>. <i>Facilis</i> is “easy”."],
       ["the books", 0, "number", "“The books” would be <i>librī</i>, with <i>sunt</i>. <i>Liber</i> is one."]],
      ["order", "First <i>liber est</i>, then <i>facilis</i>, and last in what way: <i>lēctū</i>."],
      [{ say: "Look at the verb <i>est</i>: now, or over?", eliminates: "tense" },
       { say: "<i>Lēctū</i> stands beside <i>facilis</i>. In what way is the book easy?" }],
      "<i>Lēctū</i> is the supine in <b>-ū</b>. Beside an adjective such as <i>facilis</i> it says in what way: “easy to read”."),

    q(6, [
      w("Quid", "nom", "quis", "who? whose? whom?", "what", "nom. sg."),
      w("est", "verb", "sum", "be", "is there", "3rd sg. pres."),
      w("quod", "nom", "quī", "who, which, that", "that", "nom. sg.", { cl: true }),
      w("nautās", "acc", "nauta", "sailor", "the sailors", "acc. pl.", { cl: true }),
      w("impediat", "verb", "impediō", "impede, hinder, prevent", "hinders", "3rd sg. pres. subjunctive", { cl: true, after: "?" })],
      [["what", 0], ["is there", 1], ["that", 2], ["hinders", 4], ["the sailors", 3]],
      "What is there that hinders the sailors?",
      null,
      [["hindered", 4, "tense", "“Hindered” would be <i>impedīvit</i>. <i>Impediat</i> is now: hinders."],
       ["the sailor", 3, "noun-number", "“The sailor” would be <i>nautam</i>. <i>Nautās</i> is several."],
       ["was there", 1, "tense", "“Was there” would be <i>erat</i> or <i>fuit</i>. <i>Est</i> is now: is there."]],
      ["order", "First <i>quid est</i>, then <i>quod</i> with its verb, and last whom it hinders."],
      [{ say: "Look at the verb <i>impediat</i>: now, or in the past?", eliminates: "tense" },
       { say: "<i>Nautās</i> has the ending <b>-ās</b>. Whom does it hinder: one, or several?" }],
      "<i>Quid est quod</i> asks for a thing nobody has named yet, so <i>impediat</i> is a subjunctive. English says “hinders”."),

    q(7, [
      w("Nēmō", "nom", "nēmō", "no one, nobody", "no one", "nom. sg."),
      w("erat", "verb", "sum", "be", "there was", "3rd sg. impf."),
      w("quī", "nom", "quī", "who, which, that", "who", "nom. sg.", { cl: true }),
      w("rēgem", "acc", "rēx", "king", "the king", "acc. sg.", { cl: true }),
      w("timēret", "verb", "timeō", "fear, be afraid (of)", "feared", "3rd sg. impf. subjunctive", { cl: true, after: "." })],
      [["there was", 1], ["no one", 0], ["who", 2], ["feared", 4], ["the king", 3]],
      "There was no one who feared the king.",
      null,
      [["fears", 4, "tense", "“Fears” would be <i>timeat</i>, after <i>est</i>. After <i>erat</i> stands <i>timēret</i>: feared."],
       ["there is", 1, "tense", "“There is” would be <i>est</i>. <i>Erat</i> is over: there was."],
       ["whom", 2, "who-whom", "“Whom” would be <i>quem</i>. <i>Quī</i> is the subject of <i>timēret</i>."]],
      ["order", "First <i>erat</i> and <i>nēmō</i>, then <i>quī</i> with its verb, and last <i>rēgem</i>."],
      [{ say: "Look at the verb <i>timēret</i>: now, or in the past?", eliminates: "tense" },
       { say: "<i>Quī</i> is a nominative: who, or whom?" }],
      "After a past main verb the clause has an imperfect subjunctive: <i>erat</i>, <i>timēret</i>. In English it is a plain “feared”."),

    q(8, [
      w("Urbs", "nom", "urbs", "city", "city", "nom. sg."),
      w("nostra", "nom", "noster", "our, ours", "our", "nom. sg.", { of: 0 }),
      w("mihi", "dat", "ego", "I", "in my eyes", "dat. sg."),
      w("pulchra", "nom", "pulcher", "beautiful, handsome", "beautiful", "nom. sg.", { of: 0 }),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres.", { after: "." })],
      [["in my eyes", 2], ["our", 1], ["city", 0], ["is", 4], ["beautiful", 3]],
      "In my eyes our city is beautiful.",
      ["Our city is beautiful in my eyes.", "Our city in my eyes is beautiful."],
      [["was", 4, "tense", "“Was” would be <i>erat</i> or <i>fuit</i>. <i>Est</i> is now: is."],
       ["in your (sg.) eyes", 2, "person", "“In your (sg.) eyes” would be <i>tibi</i>. <i>Mihi</i> is “in my eyes”."],
       ["my", 1, "describes", "“My” would be <i>mea</i>. <i>Nostra</i> is “our”."]],
      ["describes", "<i>Nostra</i> stands with <i>urbs</i>: our city."],
      [{ say: "Look at the verb <i>est</i>: now, or over?", eliminates: "tense" },
       { say: "Take <i>mihi</i> away: a whole statement is left. In whose eyes is it so?" }],
      "<i>Mihi</i> is a dative of reference: it tells for whom the statement is so. “To me” says the same as “in my eyes”."),

    q(9, [
      w("Magistrō", "dat", "magister", "schoolmaster, teacher", "the teacher", "dat. sg."),
      w("quī", "nom", "quī", "who, which, that", "who", "nom. sg.", { rel: 0 }),
      w("nōs", "acc", "ego", "I", "us", "acc. pl.", { rel: 0 }),
      w("docet", "verb", "doceō", "teach", "teaches", "3rd sg. pres.", { rel: 0 }),
      w("crēdimus", "verb", "crēdō", "believe, trust", "we trust", "1st pl. pres.", { after: "." })],
      [["we trust", 4], ["the teacher", 0], ["who", 1], ["teaches", 3], ["us", 2]],
      "We trust the teacher who teaches us.",
      null,
      [["we trusted", 4, "tense", "“We trusted” would be <i>crēdidimus</i>. <i>Crēdimus</i> is now: we trust."],
       ["taught", 3, "tense", "“Taught” would be <i>docuit</i> or <i>docēbat</i>. <i>Docet</i> is now: teaches."],
       ["the teachers", 0, "noun-number", "“The teachers” would be <i>magistrīs</i>. <i>Magistrō</i> is one."]],
      ["order", "First <i>crēdimus</i> and whom we trust, then the clause of <i>quī</i>."],
      [{ say: "Look at the verb <i>crēdimus</i>: now, or in the past?", eliminates: "tense" },
       { say: "<i>Docet</i> has the ending <b>-et</b>. One teacher, or several?" }],
      "This teacher is a known person, so <i>docet</i> is an indicative: a plain fact. And <i>crēdō</i> has a dative, <i>magistrō</i>."),

    q(10, [
      w("Soror", "nom", "soror", "sister", "sister", "nom. sg."),
      w("mea", "nom", "meus", "my", "my", "nom. sg.", { of: 0 }),
      w("dē", null, "dē", "concerning, about", "about", "preposition"),
      w("labōre", "abl", "labor", "labor, work, toil", "the work", "abl. sg."),
      w("querēbātur", "verb", "queror", "complain, lament", "used to complain", "3rd sg. impf. deponent", { after: "." })],
      [["my", 1], ["sister", 0], ["used to complain", 4], ["about the work", [2, 3]]],
      "My sister used to complain about the work.",
      null,
      [["complains", 4, "tense", "“Complains” would be <i>queritur</i>. The sign <b>-bā-</b> tells of what used to be."],
       ["our", 1, "describes", "“Our” would be <i>nostra</i>. <i>Mea</i> is “my”."],
       ["with the work", [2, 3], "preposition", "“With” would be <i>cum</i>. <i>Dē</i> is “about” here."]],
      ["order", "First <i>soror mea</i>, then the verb, and last <i>dē labōre</i>."],
      [{ say: "Look at <b>-bā-</b> in the verb <i>querēbātur</i>: now, or in the past?", eliminates: "tense" },
       { say: "<i>Mea</i> describes <i>soror</i>. Whose sister is she?" }],
      "<i>Queror</i> is deponent: <i>querēbātur</i> looks passive, but its meaning is active, “used to complain”."),

    q(11, [
      w("Puellae", "nom", "puella", "girl", "the girls", "nom. pl."),
      w("nāvēs", "acc", "nāvis", "ship, boat", "the ships", "acc. pl."),
      w("vīsum", "verb", "videō", "see", "to see", "supine in -um"),
      w("currēbant", "verb", "currō", "run, rush, move quickly", "(they) were running", "3rd pl. impf.", { after: "." })],
      [["the girls", 0], ["were running", 3], ["to see", 2], ["the ships", 1]],
      "The girls were running to see the ships.",
      null,
      [["are running", 3, "tense", "“Are running” would be <i>currunt</i>. The sign <b>-bā-</b> tells of the past: were running."],
       ["the girl", 0, "number", "“The girl” would be <i>puella</i>, with <i>currēbat</i>. <i>Puellae</i> is several."],
       ["the ship", 1, "noun-number", "“The ship” would be <i>nāvem</i>. <i>Nāvēs</i> is several."]],
      ["order", "First who was running, <i>puellae</i>, then why: <i>vīsum</i>, and last what: <i>nāvēs</i>."],
      [{ say: "Look at <b>-ba-</b> in the verb <i>currēbant</i>: now, or in the past?", eliminates: "tense" },
       { say: "The verb ends in <b>-nt</b>. One girl, or several?" }],
      "They ran for a purpose: <i>vīsum</i>, a supine, tells it. A supine never changes, whatever its object is: <i>nāvēs vīsum</i>."),

    q(12, [
      w("Agricola", "nom", "agricola", "farmer", "the farmer", "nom. sg."),
      w("arborēs", "acc", "arbor", "tree", "trees", "acc. pl."),
      w("fīrmās", "acc", "fīrmus", "firm, strong; reliable", "strong", "acc. pl.", { of: 1 }),
      w("vēndēbat", "verb", "vēndō", "sell", "used to sell", "3rd sg. impf.", { after: "." })],
      [["the farmer", 0], ["used to sell", 3], ["strong", 2], ["trees", 1]],
      "The farmer used to sell strong trees.",
      null,
      [["sells", 3, "tense", "“Sells” would be <i>vēndit</i>. The sign <b>-bā-</b> tells of what used to be."],
       ["a tree", 1, "noun-number", "“A tree” would be <i>arborem</i>. <i>Arborēs</i> is several trees."],
       ["old", 2, "meaning", "“Old” would be <i>antīquās</i>. <i>Fīrmās</i> is “strong”."]],
      ["describes", "<i>Fīrmās</i> stands with <i>arborēs</i>: strong trees."],
      [{ say: "Look at <b>-ba-</b> in the verb <i>vēndēbat</i>: now, or in the past?", eliminates: "tense" },
       { say: "<i>Arborēs</i> has the ending <b>-ēs</b>. One tree, or several?" }],
      "<i>Arbor</i> is feminine, so its adjective is <i>fīrmās</i>: the two endings differ, but both words are accusative plural."),

    q(13, [
      w("Etsī", null, "etsī", "even if, although", "although", "conjunction", { cl: true }),
      w("dolor", "nom", "dolor", "pain, grief", "pain", "nom. sg.", { cl: true }),
      w("est", "verb", "sum", "be", "there is", "3rd sg. pres.", { cl: true, after: "," }),
      w("nōn", null, "nōn", "not", "not", "adverb"),
      w("queror", "verb", "queror", "complain, lament", "I complain", "1st sg. pres. deponent", { after: "." })],
      [["although", 0], ["there is", 2], ["pain", 1], ["I do not complain", [3, 4]]],
      "Although there is pain, I do not complain.",
      ["I do not complain, although there is pain."],
      [["they do not complain", [3, 4], "person", "“They do not complain” would be <i>nōn queruntur</i>. The ending <b>-or</b> is “I”."],
       ["there was", 2, "tense", "“There was” would be <i>erat</i> or <i>fuit</i>. <i>Est</i> is now: there is."],
       ["if", 0, "meaning", "“If” would be <i>sī</i>. <i>Etsī</i> is “although”."]],
      ["order", "First <i>etsī</i> with its clause, then what I do not do: <i>nōn queror</i>."],
      [{ say: "Look at the ending of the verb <i>queror</i>: <b>-or</b>. Who is it?", eliminates: "person" },
       { say: "<i>Etsī</i> opens a fact that stops nobody. Which little English word does that?" }],
      "<i>Etsī</i> is <i>et</i> and <i>sī</i>, “even if”: so “although”. The pain is a fact, and <i>est</i> is an indicative."),

    q(14, [
      w("Rēgīna", "nom", "rēgīna", "queen", "the queen", "nom. sg."),
      w("sōla", "nom", "sōlus", "alone, only", "the only one", "nom. sg.", { of: 0 }),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres."),
      w("quae", "nom", "quī", "who, which, that", "who", "nom. sg.", { cl: true }),
      w("rīdeat", "verb", "rīdeō", "laugh, laugh at", "laughs", "3rd sg. pres. subjunctive", { cl: true, after: "." })],
      [["the queen", 0], ["is", 2], ["the only one", 1], ["who", 3], ["laughs", 4]],
      "The queen is the only one who laughs.",
      null,
      [["laughed", 4, "tense", "“Laughed” would be <i>rīsit</i> or <i>rīdēbat</i>. <i>Rīdeat</i> is now: laughs."],
       ["whom", 3, "who-whom", "“Whom” would be <i>quam</i>. <i>Quae</i> is the subject of <i>rīdeat</i>."],
       ["was", 2, "tense", "“Was” would be <i>erat</i> or <i>fuit</i>. <i>Est</i> is now: is."]],
      ["order", "First <i>rēgīna est</i>, then <i>sōla</i>, and last the clause of <i>quae</i>."],
      [{ say: "Look at the verb <i>rīdeat</i>: now, or in the past?", eliminates: "tense" },
       { say: "<i>Quae</i> is a nominative. Is she the one who laughs, or do they laugh at her?" }],
      "<i>Sōla est quae</i>, too, has a subjunctive after it, <i>rīdeat</i>: the clause tells what no one else does."),

    q(15, [
      w("Nēmō", "nom", "nēmō", "no one, nobody", "no one", "nom. sg."),
      w("est", "verb", "sum", "be", "there is", "3rd sg. pres."),
      w("cui", "dat", "quī", "who, which, that", "whom", "dat. sg.", { cl: true }),
      w("haec", "nom", "hic", "this; he, she, it", "this", "nom. sg.", { of: 4, cl: true }),
      w("ōrātiō", "nom", "ōrātiō", "speech", "speech", "nom. sg.", { cl: true }),
      w("placeat", "verb", "placeō", "be pleasing to, please", "pleases", "3rd sg. pres. subjunctive", { cl: true, after: "." })],
      [["there is", 1], ["no one", 0], ["whom", 2], ["this", 3], ["speech", 4], ["pleases", 5]],
      "There is no one whom this speech pleases.",
      null,
      [["pleased", 5, "tense", "“Pleased” would be <i>placuit</i>. <i>Placeat</i> is now: pleases."],
       ["who", 2, "who-whom", "“Who” would be <i>quī</i>. <i>Cui</i> is a dative, and <i>placeō</i> wants it: whom."],
       ["that", 3, "describes", "“That” would be <i>illa</i>. <i>Haec</i> is “this”."]],
      ["order", "First <i>est</i> and <i>nēmō</i>, then <i>cui</i>, and then what pleases."],
      [{ say: "Look at the verb <i>placeat</i>: now, or in the past?", eliminates: "tense" },
       { say: "<i>Cui</i> is a dative, and <i>placeō</i> has its person in the dative. Who, or whom?" }],
      "In its own clause <i>cui</i> is a dative, because <i>placeō</i> wants one. English says “whom this speech pleases”.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["38t"] = {
    chapter: 38, grade: 9,
    method: [
      { title: "Read the verb", text: "After nēmō est quī or sunt quī it is a subjunctive. English says it as a plain fact: “who knows”." },
      { title: "Read the dative", text: "Take mihi away. If a whole statement is left, mihi tells in whose eyes it is so: “in my eyes”." },
      { title: "Read the supine", text: "Vīsum, with a verb of going, is “to see”. Vīsū, beside an adjective like facilis, is “to see” too." }
    ],
    files: [{
      id: "c38-say", n: 14, title: "Say It in English",
      blurb: "Read the Latin, build the English: “There are some who love the sea”.",
      briefing: [
        { mood: "wave", say: "Latin on my desk, and English words to build it with. Some of the words are traps." },
        { mood: "point", show: "recap", say: "My method: the verb first. Then I ask each dative and each supine: what is it doing here?" },
        { mood: "think", say: "<i>Sunt quī</i> is “there are some who”, <i>nēmō est quī</i> “there is no one who”. The subjunctive after them sounds like a plain fact." },
        { mood: "think", say: "<i>Mihi</i> beside a whole statement is “in my eyes”. <i>Vīsum</i> with <i>veniō</i> and <i>vīsū</i> beside <i>facilis</i> are both “to see”." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "nom", text: "sunt quī: there are some who." },
        { k: "dat", text: "mihi: in my eyes." },
        { k: "acc", text: "vīsum veniō: I come to see." },
        { k: "abl", text: "facilis vīsū: easy to see." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
