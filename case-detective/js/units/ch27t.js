/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 27 (8th grade, Latin II), add-on "27t" (2.30).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["27t"] and has no other effect. The game loads it with the
 * files of chapter 27 (chapter 27's entry in js/courses.js names it in more) and adds its file after them.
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
 *                wrong; k is the slip (degree, tense, noun-number, preposition, meaning, lookalike), say is
 *                what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in a wrong order
 * Each word has its dictionary meaning g (shown on a tap before the answer, so it never tells a form), its
 * meaning in this sentence en and its form f (both shown after the answer). A describing word has of, the
 * index of its noun in words.
 *
 * The irregular comparison: melior and optimus have the lemma bonus, peior and pessimus malus, maior and
 * maximus magnus, minor and minimus parvus, plūs and plūrimus multus. A tap shows the meaning of that
 * positive ("good, kind" on melior), so it never tells the degree. Their forms are "nom. sg. comparative"
 * and "nom. sg. superlative", as those of the regular ones; so are facillimus (the six in -lis) and
 * pulcherrimus (the adjectives in -er).
 *
 * plūs, "more", is a neuter noun in the singular with a genitive of the whole: plūs sapientiae, "more
 * wisdom". One tile reads plūs and one the genitive, which says no "of" in English. After quam the second
 * thing stands in the genitive too (quam pecūniae).
 *
 * similis and dissimilis take the dative (or the genitive) of the one who is alike: mātrī similēs, "similar
 * to their mother". quot never changes its form: it has the case and number of its noun.
 *
 * CD_MORE["27t"] = {
 *   chapter: 27, grade: 8,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c27-say  Say It in English: read the Latin as in the homework and build the English from word tiles;
 *              the irregular comparatives with quam (melior quam bellum), with the ablative of comparison
 *              (peius īrā) and with a noun (maiōrem partem); the superlatives in -rimus and -limus
 *              (pulcherrimum, facillima) and optima; similis with the dative; plūs with the genitive; quot
 *              and nepōs; maiōrēs and superī; ūtilissima and probō; dīligēns and pōnō; quam with a
 *              superlative (quam maximum).
 *   ]
 * }
 *
 * Words: chapters 1 to 27 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter. Forms: the tenses met so far, and the compared forms of chapters 26 and 27.
 */
(function (root) {
  "use strict";

  var TR_PROMPT = "What does it say? Tap the words in order.";
  var QUAM_G = "than; as… as possible";

  /** a word: form, job (case key, "pred", "verb" or null), headword, dictionary meaning, meaning here, form */
  function w(form, job, lemma, g, en, f, extra) {
    var o = { w: form, r: job, lemma: lemma, g: g, en: en, f: f };
    if (extra) { for (var k in extra) { o[k] = extra[k]; } }
    return o;
  }
  /** a question: number, words, right tiles [[t, w]], the translation, its other orders, decoys [[t, w, k, say]],
      order [k, say], clues, why */
  function q(n, words, tiles, translation, also, decoys, order, clues, why) {
    var o = { id: "c27-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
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
      w("Pāx", "nom", "pāx", "peace", "peace", "nom. sg."),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres."),
      w("melior", "nom", "bonus", "good, kind", "better", "nom. sg. comparative", { of: 0 }),
      w("quam", null, "quam", QUAM_G, "than", "conjunction"),
      w("bellum", "nom", "bellum", "war", "war", "nom. sg.", { after: "." })],
      [["peace", 0], ["is", 1], ["better", 2], ["than", 3], ["war", 4]],
      "Peace is better than war.",
      null,
      [["good", 2, "degree", "<i>Melior</i> is the comparative of <i>bonus</i>: better. Plain “good” would be <i>bona</i>."],
       ["best", 2, "degree", "“Best” would be <i>optima</i>. <i>Melior</i> weighs two things: better."],
       ["wars", 4, "noun-number", "<i>Bellum</i> is one war. “Wars” would be <i>bella</i>."]],
      ["order", "Say peace first, then <i>est</i> and <i>melior</i>, then <i>quam bellum</i>: than war."],
      [{ say: "Look at the verb <i>est</i>, then at <i>melior</i>: it belongs to <i>bonus</i>. Which degree?", eliminates: "degree" },
       { say: "After <i>quam</i>, <i>bellum</i> has the case of <i>pāx</i>. One war, or several?" }],
      "<i>Bonus</i>, <i>melior</i>, <i>optimus</i>: good, better, best. The comparative has a stem of its own, as in English."),

    q(2, [
      w("Nihil", "nom", "nihil", "nothing", "nothing", "nom. sg."),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres."),
      w("peius", "nom", "malus", "bad, wicked, evil", "worse", "nom. sg. comparative", { of: 0 }),
      w("īrā", "abl", "īra", "ire, anger", "than anger", "abl. sg.", { after: "." })],
      [["nothing", 0], ["is", 1], ["worse", 2], ["than anger", 3]],
      "Nothing is worse than anger.",
      null,
      [["bad", 2, "degree", "<i>Peius</i> is the neuter comparative of <i>malus</i>: worse. Plain “bad” would be <i>malum</i>."],
       ["worst", 2, "degree", "“Worst” would be <i>pessimum</i>. <i>Peius</i> weighs two things: worse."],
       ["by anger", 3, "preposition", "After a comparative an ablative with no <i>quam</i> says “than”: than anger."]],
      ["order", "Say <i>nihil</i> first, then <i>est</i> and <i>peius</i>, then the ablative: than anger."],
      [{ say: "Look at the verb <i>est</i>, then at <i>peius</i>, the neuter of <i>peior</i>. Which degree?", eliminates: "degree" },
       { say: "No <i>quam</i> here. What does the ablative <i>īrā</i> say after a comparative?" }],
      "<i>Malus</i>, <i>peior</i>, <i>pessimus</i>: bad, worse, worst. <i>Peius</i> is neuter, like <i>nihil</i>; <i>īrā</i> says “than anger”."),

    q(3, [
      w("Rēx", "nom", "rēx", "king", "the king", "nom. sg."),
      w("maiōrem", "acc", "magnus", "large, great", "the greater", "acc. sg. comparative", { of: 2 }),
      w("partem", "acc", "pars", "part, share", "part", "acc. sg."),
      w("pecūniae", "gen", "pecūnia", "money", "of the money", "gen. sg."),
      w("tenet", "verb", "teneō", "hold, keep, possess", "holds", "3rd sg. pres.", { after: "." })],
      [["the king", 0], ["holds", 4], ["the greater", 1], ["part", 2], ["of the money", 3]],
      "The king holds the greater part of the money.",
      null,
      [["the greatest", 1, "degree", "“The greatest” would be <i>maximam</i>. <i>Maiōrem</i> weighs two parts: the greater."],
       ["parts", 2, "noun-number", "<i>Partem</i> is one part. “Parts” would be <i>partēs</i>."],
       ["held", 4, "tense", "<i>Tenet</i> is now: holds. “Held” would be <i>tenēbat</i> or <i>tenuit</i>."]],
      ["order", "Say the king first, then <i>tenet</i>, then what: the greater part of the money."],
      [{ say: "Look at the verb <i>tenet</i>: now, or in the past?", eliminates: "tense" },
       { say: "<i>Maiōrem</i> goes with <i>partem</i>. It belongs to <i>magnus</i>: which degree?" }],
      "<i>Magnus</i>, <i>maior</i>, <i>maximus</i>: great, greater, greatest. <i>Maiōrem partem</i>, the greater part, is more than half."),

    q(4, [
      w("Soror", "nom", "soror", "sister", "sister", "nom. sg."),
      w("mea", "nom", "meus", "my", "my", "nom. sg.", { of: 0 }),
      w("carmen", "acc", "carmen", "song, poem", "poem", "acc. sg."),
      w("pulcherrimum", "acc", "pulcher", "beautiful, handsome", "a very beautiful", "acc. sg. superlative", { of: 2 }),
      w("scrībēbat", "verb", "scrībō", "write, compose", "was writing", "3rd sg. impf.", { after: "." })],
      [["my sister", [0, 1]], ["was writing", 4], ["a very beautiful", 3], ["poem", 2]],
      "My sister was writing a very beautiful poem.",
      null,
      [["a more beautiful", 3, "degree", "“More beautiful” would be <i>pulchrius</i>. <b>-rimum</b> makes the superlative."],
       ["writes", 4, "tense", "<i>Scrībēbat</i>, with <b>-bā-</b>, went on in the past: was writing. Now: <i>scrībit</i>."],
       ["poems", 2, "noun-number", "<i>Carmen</i> is one poem. “Poems” would be <i>carmina</i>."]],
      ["order", "Say my sister first, then <i>scrībēbat</i>, then what: a very beautiful poem."],
      [{ say: "Look at the verb <i>scrībēbat</i>, with <b>-bā-</b>: going on now, or in the past?", eliminates: "tense" },
       { say: "<i>Pulcherrimum</i> has <b>-rim-</b> after <i>pulcher</i>. Which degree is that?" }],
      "An adjective in <b>-er</b> makes its superlative with <b>-rimus</b> on the whole word: <i>pulcher</i>, <i>pulcherrimus</i>. Here <i>pulcherrimum</i> goes with <i>carmen</i>."),

    q(5, [
      w("Via", "nom", "via", "way, road, street", "road", "nom. sg."),
      w("facillima", "nom", "facilis", "easy, agreeable", "the easiest", "nom. sg. superlative", { of: 0 }),
      w("nōn", null, "nōn", "not", "not", "adverb"),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres."),
      w("optima", "nom", "bonus", "good, kind", "the best", "nom. sg. superlative", { of: 0, after: "." })],
      [["the easiest", 1], ["road", 0], ["is not", [2, 3]], ["the best", 4]],
      "The easiest road is not the best.",
      null,
      [["the easier", 1, "degree", "“The easier” would be <i>facilior</i>. <i>Facillima</i>, with <b>-lim-</b>, is the top: the easiest."],
       ["the better", 4, "degree", "“The better” would be <i>melior</i>. <i>Optima</i> is the top of <i>bonus</i>: the best."],
       ["roads", 0, "noun-number", "<i>Via</i> with <i>est</i> is one road. “Roads” would be <i>viae</i>."]],
      ["order", "Say which road first: the easiest road. Then <i>nōn est</i>, is not, then <i>optima</i>: the best."],
      [{ say: "Look at the verb <i>est</i>: one road, or several?", eliminates: "noun-number" },
       { say: "<i>Facillima</i> has <b>-lim-</b>, and <i>optima</i> belongs to <i>bonus</i>. Which degree are both?" }],
      "Six adjectives in <b>-lis</b> make the superlative with <b>-lim-</b>: <i>facilis</i>, <i>facillima</i>. <i>Optima</i> is the superlative of <i>bonus</i>."),

    q(6, [
      w("Puellae", "nom", "puella", "girl", "the girls", "nom. pl."),
      w("mātrī", "dat", "māter", "mother", "to their mother", "dat. sg."),
      w("similēs", "nom", "similis", "similar (to), like, resembling", "similar", "nom. pl.", { of: 0 }),
      w("sunt", "verb", "sum", "be", "(they) are", "3rd pl. pres.", { after: "." })],
      [["the girls", 0], ["are", 3], ["similar", 2], ["to their mother", 1]],
      "The girls are similar to their mother.",
      null,
      [["very similar", 2, "degree", "“Very similar” would be <i>simillimae</i>. <i>Similēs</i> is the plain word: similar."],
       ["different", 2, "meaning", "“Different” is <i>dissimilēs</i>, with <b>dis-</b>. <i>Similēs</i>: similar, like."],
       ["the girl", 0, "noun-number", "<i>Puellae</i> with <i>sunt</i> is several girls. One: <i>puella</i>."]],
      ["order", "Say the girls first, then <i>sunt</i> and <i>similēs</i>, then the dative: to their mother."],
      [{ say: "Look at the verb <i>sunt</i>: one girl, or several?", eliminates: "noun-number" },
       { say: "<i>Similēs</i> gave English “similar”. The one they are like stands in the dative: <i>mātrī</i>." }],
      "<i>Similis</i> takes the dative or the genitive of the one a person is like: <i>mātrī similēs</i>, similar to their mother."),

    q(7, [
      w("Puella", "nom", "puella", "girl", "the girl", "nom. sg."),
      w("plūs", "acc", "multus", "much, many", "more", "acc. sg. comparative"),
      w("sapientiae", "gen", "sapientia", "wisdom", "wisdom", "gen. sg."),
      w("quam", null, "quam", QUAM_G, "than", "conjunction"),
      w("pecūniae", "gen", "pecūnia", "money", "money", "gen. sg."),
      w("habet", "verb", "habeō", "have, hold", "has", "3rd sg. pres.", { after: "." })],
      [["the girl", 0], ["has", 5], ["more", 1], ["wisdom", 2], ["than", 3], ["money", 4]],
      "The girl has more wisdom than money.",
      null,
      [["of wisdom", 2, "preposition", "After <i>plūs</i> the genitive says of what, but English has no “of”: more wisdom."],
       ["most", 1, "degree", "“Most” would be <i>plūrimum</i>. <i>Plūs</i> is the comparative of <i>multum</i>: more."],
       ["had", 5, "tense", "<i>Habet</i> is now: has. “Had” would be <i>habēbat</i> or <i>habuit</i>."]],
      ["order", "Say the girl first, then <i>habet</i>, then what: more wisdom than money."],
      [{ say: "Look at the verb <i>habet</i>: now, or in the past?", eliminates: "tense" },
       { say: "After <i>plūs</i>, <i>sapientiae</i> is the genitive. Does English need “of” after more?" }],
      "<i>Plūs</i> is a neuter noun, “more”, and takes the genitive: <i>plūs sapientiae</i>. After <i>quam</i> the genitive again: <i>pecūniae</i>."),

    q(8, [
      w("Quot", "nom", "quot", "how many, as many as", "how many", "nom. pl.", { of: 1 }),
      w("nepōtēs", "nom", "nepōs", "grandson, descendant", "grandsons", "nom. pl."),
      w("ad", null, "ad", "to, up to, near to", "to", "preposition"),
      w("urbem", "acc", "urbs", "city", "the city", "acc. sg."),
      w("veniēbant", "verb", "veniō", "come", "(they) used to come", "3rd pl. impf.", { after: "?" })],
      [["how many", 0], ["grandsons", 1], ["used to come", 4], ["to the city", [2, 3]]],
      "How many grandsons used to come to the city?",
      null,
      [["nephews", 1, "meaning", "<i>Nepōs</i> gave English “nephew”, but in Rome a <i>nepōs</i> is a grandson."],
       ["will come", 4, "tense", "<i>Veniēbant</i>, with <b>-iēbā-</b>, went on in the past: used to come. “Will come” would be <i>venient</i>."],
       ["in the city", [2, 3], "preposition", "<i>Ad</i> with the accusative is “to”. “In the city” would be <i>in urbe</i>."]],
      ["order", "Start with <i>quot nepōtēs</i>, how many grandsons. Then the verb, then where."],
      [{ say: "Look at the verb <i>veniēbant</i>: <b>-iēbā-</b> is the past. Used to come, or will come?", eliminates: "tense" },
       { say: "<i>Quot</i> never changes its form. It asks for a number: how many?" }],
      "<i>Quot</i>, “how many”, has one form for every case and gender. <i>Nepōs</i>, <i>nepōtis</i>: a grandson."),

    q(9, [
      w("Maiōrēs", "nom", "maiōrēs", "ancestors", "ancestors", "nom. pl."),
      w("nostrī", "nom", "noster", "our, ours", "our", "nom. pl.", { of: 0 }),
      w("superōs", "acc", "superī", "the gods", "the gods", "acc. pl."),
      w("laudābant", "verb", "laudō", "praise", "(they) used to praise", "3rd pl. impf.", { after: "." })],
      [["our ancestors", [0, 1]], ["used to praise", 3], ["the gods", 2]],
      "Our ancestors used to praise the gods.",
      null,
      [["our descendants", [0, 1], "meaning", "Descendants are <i>nepōtēs</i>. <i>Maiōrēs</i>, “the greater ones” by birth, are the ancestors."],
       ["the proud", 2, "lookalike", "“Proud” is <i>superbus</i>. <i>Superī</i>, “those above”, are the gods."],
       ["praise", 3, "tense", "<i>Laudābant</i>, with <b>-bā-</b>, went on in the past: used to praise. Now: <i>laudant</i>."]],
      ["order", "Say who first: our ancestors. Then <i>laudābant</i>, then whom: the gods."],
      [{ say: "Look at the verb <i>laudābant</i>: what does <b>-bā-</b> say about the time?", eliminates: "tense" },
       { say: "<i>Superī</i> comes from <i>superus</i>, “above”. Who lives above?" }],
      "<i>Maiōrēs</i>, the plural of <i>maior</i>, are the ancestors; <i>superī</i>, “those above”, are the gods."),

    q(10, [
      w("Magister", "nom", "magister", "teacher", "the teacher", "nom. sg."),
      w("cōnsilia", "acc", "cōnsilium", "plan", "plans", "acc. pl."),
      w("ūtilissima", "acc", "ūtilis", "useful, advantageous", "the most useful", "acc. pl. superlative", { of: 1 }),
      w("probāvit", "verb", "probō", "approve, recommend; test", "approved", "3rd sg. perf.", { after: "." })],
      [["the teacher", 0], ["approved", 3], ["the most useful", 2], ["plans", 1]],
      "The teacher approved the most useful plans.",
      null,
      [["the more useful", 2, "degree", "“More useful” would be <i>ūtiliōra</i>. <b>-issima</b> is the superlative: most useful."],
       ["approves", 3, "tense", "<i>Probāvit</i>, with <b>-vit</b>, is done: approved. “Approves” would be <i>probat</i>."],
       ["plan", 1, "noun-number", "<i>Cōnsilia</i>, with <b>-a</b>, is several plans. One plan: <i>cōnsilium</i>."]],
      ["order", "Say the teacher first, then <i>probāvit</i>, then what: the most useful plans."],
      [{ say: "Look at the verb <i>probāvit</i>: <b>-vit</b> is the perfect. Now, or done?", eliminates: "tense" },
       { say: "<i>Ūtilissima</i> has <b>-issim-</b> and goes with <i>cōnsilia</i>. Which degree?" }],
      "<i>Ūtilis</i> is not one of the six in <b>-lis</b>: its superlative is regular, <i>ūtilissima</i> here. <i>Probāvit</i>: “approved”."),

    q(11, [
      w("Māter", "nom", "māter", "mother", "mother", "nom. sg."),
      w("dīligēns", "nom", "dīligēns", "diligent, careful", "the diligent", "nom. sg.", { of: 0 }),
      w("cēnam", "acc", "cēna", "dinner", "dinner", "acc. sg."),
      w("in", null, "in", "in, on", "on", "preposition"),
      w("mēnsā", "abl", "mēnsa", "table; dining", "the table", "abl. sg."),
      w("posuit", "verb", "pōnō", "put, place, set", "put", "3rd sg. perf.", { after: "." })],
      [["the diligent", 1], ["mother", 0], ["put", 5], ["dinner", 2], ["on the table", [3, 4]]],
      "The diligent mother put dinner on the table.",
      null,
      [["puts", 5, "tense", "<i>Posuit</i> is the perfect of <i>pōnō</i>: put, once and done. “Puts” would be <i>pōnit</i>."],
       ["to the table", [3, 4], "preposition", "“To the table” would be <i>ad mēnsam</i>. <i>In mēnsā</i>, with the ablative: on the table."],
       ["in the mind", [3, 4], "lookalike", "“Mind” is <i>mēns</i>, <i>mentis</i>. <i>Mēnsa</i>, <i>mēnsae</i>, is a table."]],
      ["order", "Say who first: the diligent mother. Then <i>posuit</i>, then what and where: dinner on the table."],
      [{ say: "Look at the verb <i>posuit</i>, from <i>pōnō</i>, <i>posuī</i>. Now, or done?", eliminates: "tense" },
       { say: "<i>In</i> with the ablative <i>mēnsā</i>: where does the dinner go?" }],
      "<i>Pōnō</i>, <i>pōnere</i>, <i>posuī</i>, <i>positum</i>: “put”. <i>Dīligēns</i>, “diligent”, has one form for all three genders."),

    q(12, [
      w("Puer", "nom", "puer", "boy", "the boy", "nom. sg."),
      w("dōnum", "acc", "dōnum", "gift, present", "a gift", "acc. sg."),
      w("quam", null, "quam", QUAM_G, "as … as possible", "adverb"),
      w("maximum", "acc", "magnus", "large, great", "as large as possible", "acc. sg. superlative", { of: 1 }),
      w("spērat", "verb", "spērō", "hope for, hope (that)", "hopes for", "3rd sg. pres.", { after: "." })],
      [["the boy", 0], ["hopes for", 4], ["a gift", 1], ["as large as possible", [2, 3]]],
      "The boy hopes for a gift as large as possible.",
      null,
      [["than the largest", [2, 3], "meaning", "<i>Quam</i> is “than” only after a comparative. Before a superlative: as … as possible."],
       ["rather large", [2, 3], "degree", "“Rather large” would be <i>maius</i> alone. <i>Quam maximum</i>: as large as possible."],
       ["hoped for", 4, "tense", "<i>Spērat</i> is now: hopes for. “Hoped for” would be <i>spērāvit</i>."]],
      ["order", "Say the boy first, then <i>spērat</i>, then what: a gift as large as possible."],
      [{ say: "Look at the verb <i>spērat</i>: now, or in the past?", eliminates: "tense" },
       { say: "<i>Quam</i> stands right before <i>maximum</i>, a superlative. What do the two say?" }],
      "<i>Quam</i> before a superlative: “as … as possible”. <i>Maximus</i> is the superlative of <i>magnus</i>: <i>quam maximum</i>.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["27t"] = {
    chapter: 27, grade: 8,
    method: [
      { title: "Read the verb", text: "Find the verb first: who acts, one or more, and when." },
      { title: "Which degree?", text: "melior, peior, maior: more. optimus, maximus, -limus, -rimus: most, or very." },
      { title: "Than what?", text: "After a comparative: quam and the same case, or a bare ablative. plūs takes a genitive: more wisdom." }
    ],
    files: [{
      id: "c27-say", n: 12, title: "Say It in English",
      blurb: "Read the Latin, build the English: “better than war”.",
      briefing: [
        { mood: "wave", say: "A sentence in Latin, and English words to build it with. Some of the words are traps." },
        { mood: "point", show: "recap", say: "My method: the verb first. Then the describing words. Some degrees have a stem of their own: <i>melior</i>, <i>optimus</i>." },
        { mood: "think", say: "<b>-limus</b> and <b>-rimus</b> are superlatives too: <i>facillimus</i>, the easiest; <i>pulcherrimus</i>, very beautiful." },
        { mood: "think", say: "<i>Plūs</i>, “more”, takes a genitive, and English says no “of”: <i>plūs sapientiae</i>, more wisdom." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "nom", text: "melior quam bellum: better than war." },
        { k: "gen", text: "plūs sapientiae: more wisdom." },
        { k: "dat", text: "mātrī similēs: similar to their mother." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
