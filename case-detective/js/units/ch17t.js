/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 17 (7th grade, Latin IB), add-on "17t" (2.20).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["17t"] and has no other effect. The game loads it with the
 * files of chapter 17 (chapter 17's entry in js/courses.js names it in more) and adds its file after them: the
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
 *                wrong; k is the slip (number, noun-number, who-whom, to-whom, meaning, tense, lookalike),
 *                say is what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in a wrong order
 * Each word has its dictionary meaning g (shown on a tap before the answer, so it never tells a form), its
 * meaning in this sentence en and its form f (both shown after the answer). A describing word has of, the
 * index of its noun in words; with a form of sum its job is "pred". Every word of a relative clause has rel,
 * the index of its antecedent (the word the relative points back to): the relative quī, quae, quod takes its
 * gender and number from the antecedent and its case from its own clause. A person gets "who" or "whom", a
 * thing "which"; cuius is "whose", cui "to whom".
 *
 * CD_MORE["17t"] = {
 *   chapter: 17, grade: 7,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c17-say  Say It in English: read the Latin as in the homework and build the English from word tiles;
 *              the relative quī, quae, quod as subject and object, cuius, cui, in quā; an antecedent in
 *              another case than the relative; coepit, aut… aut, quoque, cito; libellus, caecus, levis.
 *   ]
 * }
 *
 * Words: chapters 1 to 17 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter. Forms: the present, imperfect and future, and the perfect of the verbs met so far; the first,
 * second and third declensions, the adjectives of the third declension, the relative pronoun.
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
    var o = { id: "c17-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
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
      w("Nautam", "acc", "nauta", "sailor", "the sailor", "acc. sg."),
      w("quī", "nom", "quī", "who, which, that", "who", "nom. sg.", { rel: 0 }),
      w("cito", null, "cito", "quickly", "quickly", "adverb", { rel: 0 }),
      w("nāvigābat", "verb", "nāvigō", "sail", "was sailing", "3rd sg. impf.", { rel: 0 }),
      w("laudāmus", "verb", "laudō", "praise", "we praise", "1st pl. pres.", { after: "." })],
      [["we praise", 4], ["the sailor", 0], ["who", 1], ["was sailing", 3], ["quickly", 2]],
      "We praise the sailor who was sailing quickly.",
      null,
      [["whom", 1, "who-whom", "<i>Quī</i> is the subject form: he is the one who sails. “Whom” would be <i>quem</i>."],
       ["which", 1, "meaning", "A sailor is a person, so <i>quī</i> is “who” here. “Which” is for a thing."],
       ["the sailors", 0, "noun-number", "<i>Nautam</i> is one sailor, the object form. Sailors would be <i>nautās</i>."]],
      ["order", "Start with the verb, <i>laudāmus</i>: we praise. Then <i>nautam</i> and its clause."],
      [{ say: "<i>Quī</i>: the subject of <i>nāvigābat</i>, or its object?", eliminates: "who-whom" },
       { say: "A sailor: a person, or a thing? And <i>nautam</i>: one, or more?" }],
      "<i>Quī</i> points back to <i>nautam</i>: masculine, one. In its own clause it is the subject of <i>nāvigābat</i>, so “who”."),

    q(2, [
      w("Rēgīna", "nom", "rēgīna", "queen", "the queen", "nom. sg."),
      w("quam", "acc", "quī", "who, which, that", "whom", "acc. sg.", { rel: 0 }),
      w("vidēmus", "verb", "videō", "see", "we see", "1st pl. pres.", { rel: 0 }),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres."),
      w("bona", "pred", "bonus", "good, kind", "good", "nom. sg.", { of: 0, after: "." })],
      [["the queen", 0], ["whom", 1], ["we see", 2], ["is", 3], ["good", 4]],
      "The queen whom we see is good.",
      null,
      [["who", 1, "who-whom", "<i>Quam</i> is the object form: we see the queen. “Who” would be <i>quae</i>."],
       ["how", 1, "lookalike", "Here <i>quam</i> points back to <i>rēgīna</i>. Before an adjective it can be “how”."],
       ["the queens", 0, "number", "<i>Rēgīna</i> and <i>est</i> are one. More would be <i>rēgīnae sunt</i>."]],
      ["order", "Start with <i>rēgīna</i> and the clause of <i>quam</i>. Then <i>est</i> and what she is."],
      [{ say: "Look at the verb <i>vidēmus</i>: does the queen see, or do we see her?", eliminates: "who-whom" },
       { say: "What comes right after <i>quam</i>: an adjective, or a verb?" }],
      "<i>Quam</i> points back to <i>rēgīna</i>: feminine, one. In its own clause it is the object of <i>vidēmus</i>, so “whom”."),

    q(3, [
      w("Carmen", "nom", "carmen", "song, poem", "the poem", "nom. sg."),
      w("quod", "acc", "quī", "who, which, that", "which", "acc. sg.", { rel: 0 }),
      w("recitās", "verb", "recitō", "recite", "you (sg.) recite", "2nd sg. pres.", { rel: 0 }),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres."),
      w("longum", "pred", "longus", "long", "long", "nom. sg.", { of: 0, after: "." })],
      [["the poem", 0], ["which", 1], ["you (sg.) recite", 2], ["is", 3], ["long", 4]],
      "The poem which you (sg.) recite is long.",
      null,
      [["what", 1, "meaning", "<i>Quod</i> points back to <i>carmen</i>. English says “the poem which”, not “the poem what”."],
       ["because", 1, "lookalike", "Here <i>quod</i> points back to <i>carmen</i>. <i>Quod</i> “because” starts a reason."],
       ["short", 4, "meaning", "<i>Longum</i> is a form of <i>longus</i>: long. Short would be <i>breve</i>."]],
      ["order", "Start with <i>carmen</i> and the clause of <i>quod</i>. Then <i>est</i> and what it is."],
      [{ say: "Look at <i>recitās</i>: you recite it. Does <i>quod</i> point back, or give a reason?", eliminates: "lookalike" },
       { say: "<i>Longum</i>: long, or short?" }],
      "<i>Quod</i> points back to <i>carmen</i>: neuter, one, the object of <i>recitās</i>. A poem is a thing, so “which”."),

    q(4, [
      w("Poēta", "nom", "poēta", "poet", "the poet", "nom. sg."),
      w("caecus", "nom", "caecus", "blind", "blind", "nom. sg.", { of: 0 }),
      w("cuius", "gen", "quī", "who, which, that", "whose", "gen. sg.", { rel: 0 }),
      w("carmina", "acc", "carmen", "song, poem", "poems", "acc. pl.", { rel: 0 }),
      w("amāmus", "verb", "amō", "love, like", "we love", "1st pl. pres.", { rel: 0 }),
      w("venit", "verb", "veniō", "come", "comes", "3rd sg. pres.", { after: "." })],
      [["the blind poet", [0, 1]], ["whose", 2], ["poems", 3], ["we love", 4], ["comes", 5]],
      "The blind poet whose poems we love comes.",
      null,
      [["who", 2, "who-whom", "<i>Cuius</i> is the genitive: whose poems? “Who” would be <i>quī</i>."],
       ["poem", 3, "noun-number", "<i>Carmina</i> is a neuter of more than one: poems. One would be <i>carmen</i>."],
       ["I love", 4, "number", "<i>Amāmus</i> is “we love”, more than one. “I love” would be <i>amō</i>."]],
      ["order", "Start with <i>poēta caecus</i> and the clause of <i>cuius</i>. Then <i>venit</i>."],
      [{ say: "Look at the verb <i>amāmus</i>: we love whose poems?", eliminates: "who-whom" },
       { say: "<i>Carmina</i>: one poem, or more? And <i>amāmus</i>: I, or we?" }],
      "<i>Cuius</i> points back to <i>poēta</i>: whose poems? The poet’s. <i>Cuius</i> is the genitive singular of every gender."),

    q(5, [
      w("Puer", "nom", "puer", "boy", "the boy", "nom. sg."),
      w("cui", "dat", "quī", "who, which, that", "to whom", "dat. sg.", { rel: 0 }),
      w("dōnum", "acc", "dōnum", "gift, present", "a gift", "acc. sg.", { rel: 0 }),
      w("damus", "verb", "dō", "give, offer", "we give", "1st pl. pres.", { rel: 0 }),
      w("currit", "verb", "currō", "run, rush, move quickly", "runs", "3rd sg. pres.", { after: "." })],
      [["the boy", 0], ["to whom", 1], ["we give", 3], ["a gift", 2], ["runs", 4]],
      "The boy to whom we give a gift runs.",
      null,
      [["whom", 1, "to-whom", "<i>Cui</i> is the dative: we give a gift to him. “Whom” would be <i>quem</i>."],
       ["gifts", 2, "noun-number", "<i>Dōnum</i> is one gift. Gifts would be <i>dōna</i>."],
       ["the boys", 0, "number", "<i>Puer</i> and <i>currit</i> are one. More would be <i>puerī currunt</i>."]],
      ["order", "Start with <i>puer</i> and the clause of <i>cui</i>. Then <i>currit</i>."],
      [{ say: "Look at the verb <i>damus</i>: we give a gift to whom?", eliminates: "to-whom" },
       { say: "<i>Dōnum</i> and <i>puer</i>: one, or more?" }],
      "<i>Cui</i> points back to <i>puer</i>. In its own clause it is the dative: we give a gift to him, “to whom”."),

    q(6, [
      w("Locus", "nom", "locus", "place", "the place", "nom. sg."),
      w("in", null, "in", "in, on", "in", "preposition", { rel: 0 }),
      w("quō", "abl", "quī", "who, which, that", "which", "abl. sg.", { rel: 0 }),
      w("stāmus", "verb", "stō", "stand", "we stand", "1st pl. pres.", { rel: 0 }),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres."),
      w("magnus", "pred", "magnus", "large, great, important", "large", "nom. sg.", { of: 0, after: "." })],
      [["the place", 0], ["in which", [1, 2]], ["we stand", 3], ["is", 4], ["large", 5]],
      "The place in which we stand is large.",
      null,
      [["in whom", [1, 2], "meaning", "A place is a thing, so <i>in quō</i> is “in which”. “Whom” is for a person."],
       ["small", 5, "meaning", "<i>Magnus</i> is large. Small would be <i>parvus</i>."],
       ["we stood", 3, "tense", "<i>Stāmus</i> is now: we stand. “We stood” would be <i>stetimus</i>."]],
      ["order", "Start with <i>locus</i> and the clause of <i>in quō</i>. Then <i>est</i> and what it is."],
      [{ say: "<i>Stāmus</i>: now, or before?", eliminates: "tense" },
       { say: "A place: a person, or a thing? And <i>magnus</i>: large, or small?" }],
      "<i>Quō</i> points back to <i>locus</i>: masculine, one. <i>In</i> takes the ablative here: <i>in quō</i>, “in which”."),

    q(7, [
      w("Discipulī", "nom", "discipulus", "student, pupil", "the students", "nom. pl."),
      w("quī", "nom", "quī", "who, which, that", "who", "nom. pl.", { rel: 0 }),
      w("nihil", "acc", "nihil", "nothing", "nothing", "acc. sg.", { rel: 0 }),
      w("neglegunt", "verb", "neglegō", "neglect", "(they) neglect", "3rd pl. pres.", { rel: 0 }),
      w("discunt", "verb", "discō", "learn", "(they) learn", "3rd pl. pres.", { after: "." })],
      [["the students", 0], ["who", 1], ["neglect", 3], ["nothing", 2], ["learn", 4]],
      "The students who neglect nothing learn.",
      null,
      [["the student", 0, "number", "<i>Discipulī</i> and <i>discunt</i> are more than one. One would be <i>discipulus discit</i>."],
       ["whom", 1, "who-whom", "<i>Quī</i> is the subject form: the students neglect. “Whom” would be <i>quōs</i>."],
       ["everything", 2, "meaning", "<i>Nihil</i> is nothing. Everything would be <i>omnia</i>."]],
      ["order", "Start with <i>discipulī</i> and the clause of <i>quī</i>. Then <i>discunt</i>."],
      [{ say: "<i>Discipulī</i> and <i>discunt</i>: one, or more?", eliminates: "number" },
       { say: "<i>Quī</i>: the subject of <i>neglegunt</i>, or its object?" }],
      "<i>Quī</i> points back to <i>discipulī</i>: masculine, more than one. It is the subject of <i>neglegunt</i>, so “who”."),

    q(8, [
      w("Rosam", "acc", "rosa", "rose", "the rose", "acc. sg."),
      w("quam", "acc", "quī", "who, which, that", "which", "acc. sg.", { rel: 0 }),
      w("tenēbās", "verb", "teneō", "hold, keep, possess", "you (sg.) used to hold", "2nd sg. impf.", { rel: 0 }),
      w("videō", "verb", "videō", "see", "I see", "1st sg. pres.", { after: "." })],
      [["I see", 3], ["the rose", 0], ["which", 1], ["you (sg.) used to hold", 2]],
      "I see the rose which you (sg.) used to hold.",
      null,
      [["whom", 1, "meaning", "A rose is a thing, so <i>quam</i> is “which” here. “Whom” is for a person."],
       ["how", 1, "lookalike", "Here <i>quam</i> points back to <i>rosam</i>. Before an adjective it can be “how”."],
       ["the roses", 0, "noun-number", "<i>Rosam</i> is one rose, the object form. Roses would be <i>rosās</i>."]],
      ["order", "Start with the verb, <i>videō</i>: I see. Then <i>rosam</i> and its clause."],
      [{ say: "<i>Tenēbās</i> is the verb of its clause. A rose: a person, or a thing?", eliminates: "meaning" },
       { say: "<i>Rosam</i>: one rose, or more?" }],
      "<i>Quam</i> points back to <i>rosam</i>: feminine, one, the object of <i>tenēbās</i>. A rose is a thing, so “which”."),

    q(9, [
      w("Puer", "nom", "puer", "boy", "the boy", "nom. sg."),
      w("quem", "acc", "quī", "who, which, that", "whom", "acc. sg.", { rel: 0 }),
      w("docēmus", "verb", "doceō", "teach", "we teach", "1st pl. pres.", { rel: 0 }),
      w("scrībere", "verb", "scrībō", "write, compose", "to write", "infinitive"),
      w("coepit", "verb", "coepī", "began", "began", "3rd sg. perf.", { after: "." })],
      [["the boy", 0], ["whom", 1], ["we teach", 2], ["began", 4], ["to write", 3]],
      "The boy whom we teach began to write.",
      null,
      [["begins", 4, "tense", "<i>Coepit</i> is a past: began. “Begins” would be <i>incipit</i>."],
       ["who", 1, "who-whom", "<i>Quem</i> is the object form: we teach the boy. “Who” would be <i>quī</i>."],
       ["the boys", 0, "number", "<i>Puer</i> and <i>coepit</i> are one. More would be <i>puerī coepērunt</i>."]],
      ["order", "Start with <i>puer</i> and the clause of <i>quem</i>. Then <i>coepit</i> and what he began."],
      [{ say: "<i>Coepit</i>: now, or before?", eliminates: "tense" },
       { say: "<i>Quem</i>: does the boy teach, or do we teach him?" }],
      "<i>Quem</i> points back to <i>puer</i>: masculine, one, the object of <i>docēmus</i>. <i>Coepī</i> has no present: began."),

    q(10, [
      w("Libellum", "acc", "libellus", "little book", "the little book", "acc. sg."),
      w("quem", "acc", "quī", "who, which, that", "which", "acc. sg.", { rel: 0 }),
      w("dēsīderās", "verb", "dēsīderō", "miss", "you (sg.) miss", "2nd sg. pres.", { rel: 0 }),
      w("habeō", "verb", "habeō", "have, hold", "I have", "1st sg. pres.", { after: "." })],
      [["I have", 3], ["the little book", 0], ["which", 1], ["you (sg.) miss", 2]],
      "I have the little book which you (sg.) miss.",
      null,
      [["the book", 0, "meaning", "<i>Libellum</i> is a little book. A book is <i>liber</i>."],
       ["you (pl.) miss", 2, "number", "<i>Dēsīderās</i> is “you (sg.) miss”, one person. “You (pl.) miss” would be <i>dēsīderātis</i>."],
       ["the little books", 0, "noun-number", "<i>Libellum</i> is one little book, the object form. More would be <i>libellōs</i>."]],
      ["order", "Start with the verb, <i>habeō</i>: I have. Then <i>libellum</i> and its clause."],
      [{ say: "Look at the verb <i>dēsīderās</i>: you miss it. A book, or a little book?", eliminates: "meaning" },
       { say: "<i>Libellum</i>: one little book, or more?" }],
      "<i>Quem</i> points back to <i>libellum</i>: masculine, one, the object of <i>dēsīderās</i>. A little book is a thing: “which”."),

    q(11, [
      w("Puella", "nom", "puella", "girl", "the girl", "nom. sg."),
      w("quoque", null, "quoque", "also, too", "too", "adverb"),
      w("dōnum", "acc", "dōnum", "gift, present", "a gift", "acc. sg."),
      w("leve", "acc", "levis", "light", "light", "acc. sg.", { of: 2 }),
      w("dabat", "verb", "dō", "give, offer", "used to give", "3rd sg. impf.", { after: "." })],
      [["the girl", 0], ["too", 1], ["used to give", 4], ["a light gift", [2, 3]]],
      "The girl too used to give a light gift.",
      ["The girl used to give a light gift too."],
      [["light gifts", [2, 3], "noun-number", "<i>Dōnum leve</i> is one gift. Gifts would be <i>dōna levia</i>."],
       ["the girls", 0, "number", "<i>Puella</i> and <i>dabat</i> are one. More would be <i>puellae dabant</i>."]],
      ["order", "Start with <i>puella quoque</i>: the girl too. Then the verb and the gift."],
      [{ say: "Look at the verb <i>dabat</i>: one girl, or more?", eliminates: "number" },
       { say: "<i>Dōnum leve</i>: one gift, or more?" }],
      "<i>Quoque</i> stands right after the word it stresses: <i>puella quoque</i>, the girl too. <i>Leve</i> agrees with <i>dōnum</i>."),

    q(12, [
      w("Aut", null, "aut... aut", "either... or", "either", "conjunction"),
      w("manēre", "verb", "maneō", "remain, stay", "to remain", "infinitive"),
      w("aut", null, "aut... aut", "either... or", "or", "conjunction"),
      w("nāvigāre", "verb", "nāvigō", "sail", "to sail", "infinitive"),
      w("cupimus", "verb", "cupiō", "desire", "we wish", "1st pl. pres.", { after: "." })],
      [["we wish", 4], ["either", 0], ["to remain", 1], ["or", 2], ["to sail", 3]],
      "We wish either to remain or to sail.",
      null,
      [["both", 0, "meaning", "<i>Aut… aut</i> is “either… or”: one of the two. “Both… and” would be <i>et… et</i>."],
       ["we miss", 4, "meaning", "<i>Cupimus</i> is “we wish” here. “We miss” would be <i>dēsīderāmus</i>."],
       ["we wished", 4, "tense", "<i>Cupimus</i> is now: we wish. “We wished” would be <i>cupīvimus</i>."]],
      ["order", "Start with the verb, <i>cupimus</i>: we wish. Then <i>aut… aut</i>: either… or."],
      [{ say: "Look at the verb <i>cupimus</i>: now, or before?", eliminates: "tense" },
       { say: "<i>Aut… aut</i>: one of the two, or both?" }],
      "<i>Aut… aut</i> sets two things side by side: one or the other. <i>Cupimus</i> before an infinitive says “we wish to”.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["17t"] = {
    chapter: 17, grade: 7,
    method: [
      { title: "Read the verbs", text: "Each clause has its own verb: find each. The ending tells who: nāvigat he / she / it, discunt they." },
      { title: "The antecedent", text: "Here quī points back to a noun before it, the antecedent: gender and number come from it." },
      { title: "Say it in English", text: "Its case comes from its own clause: a person is who or whom, a thing which; cuius whose, cui to whom." }
    ],
    files: [{
      id: "c17-say", n: 9, title: "Say It in English",
      blurb: "Read the Latin and build the English: the poet whose poems we love.",
      briefing: [
        { mood: "wave", say: "A sentence in Latin, and English words to build it with. Some of the words are traps. Your class’s “you all” is my “you (pl.)”." },
        { mood: "point", show: "recap", say: "My method: the verbs first, one in each clause, then the job of every other word." },
        { mood: "think", say: "Chapter 17 brings <i>quī, quae, quod</i> and its antecedent, the word it points back to." },
        { mood: "think", say: "Gender and number come from the antecedent, the case from its own clause. A person is “who” or “whom”, a thing “which”." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "nom", text: "vir quī venit, the man who comes; virī quī veniunt, the men who come." },
        { k: "acc", text: "fēmina quam vidēs, the woman whom you (sg.) see." },
        { k: "gen", text: "rēx cuius fīliam vidēmus, the king whose daughter we see." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
