/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 26 (8th grade, Latin II), add-on "26t" (2.29).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["26t"] and has no other effect. The game loads it with the
 * files of chapter 26 (chapter 26's entry in js/courses.js names it in more) and adds its file after them.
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
 * The comparison of adjectives: a comparative has the form "nom. sg. comparative" and its en shows the degree
 * ("brighter", "more famous"; with nothing to compare, "too long"); a superlative has "nom. sg. superlative"
 * and says "bravest" or "very famous". A wrong tile in another degree has the slip degree, and it is never
 * another right reading ("very famous" beside "most famous").
 *
 * quam after a comparative is "than", and the second thing stands in the case of the first. With no quam the
 * second thing stands in the ablative (the ablative of comparison): its en and its tile begin "than" (than
 * liberty). quam right before a superlative: the two words are read by one tile, "as brave as possible"; quam
 * says "as … as possible" and the superlative the whole.
 *
 * prīmā lūce, "at dawn", is one entry of the word list: each of its two words carries that entry, and one
 * tile reads both.
 *
 * CD_MORE["26t"] = {
 *   chapter: 26, grade: 8,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c26-say  Say It in English: read the Latin as in the homework and build the English from word tiles;
 *              the comparative with quam (clārior, fortior; an accusative after quam: longiōrem ... quam
 *              hunc), the ablative of comparison (dulcius lībertāte, sapientior Cicerōne), the superlative
 *              (clārissima "very famous", fortissimus "bravest"), quam with a superlative (quam fortissimōs),
 *              a comparative with nothing compared (longior "too long"); then prae, quīdam and cēna,
 *              superbus, tantum and invītō, prīmā lūce and forum; lūx and nox on the way.
 *   ]
 * }
 *
 * Words: chapters 1 to 26 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter. Forms: the tenses met so far, and the regular comparatives and superlatives of chapter 26.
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
    var o = { id: "c26-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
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
      w("Lūx", "nom", "lūx", "light", "light", "nom. sg."),
      w("clārior", "nom", "clārus", "clear, bright; famous", "brighter", "nom. sg. comparative", { of: 0 }),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres."),
      w("quam", null, "quam", QUAM_G, "than", "conjunction"),
      w("nox", "nom", "nox", "night", "night", "nom. sg.", { after: "." })],
      [["light", 0], ["is", 2], ["brighter", 1], ["than", 3], ["night", 4]],
      "Light is brighter than night.",
      null,
      [["bright", 1, "degree", "<i>Clārior</i>, with <b>-ior</b>, is more than “bright”: brighter."],
       ["brightest", 1, "degree", "“Brightest” would be <i>clārissima</i>. <b>-ior</b> weighs two things: brighter."],
       ["law", 0, "lookalike", "<i>Lūx</i>, <i>lūcis</i>, is “light”. “Law” is <i>lēx</i>, <i>lēgis</i>."]],
      ["order", "Say the light first, then <i>est</i> and <i>clārior</i>, then <i>quam nox</i>: than night."],
      [{ say: "Look at the verb <i>est</i>, then at <i>clārior</i>. What does <b>-ior</b> add to “bright”?", eliminates: "degree" },
       { say: "<i>Lūx</i> has the stem <i>lūc-</i>, as in English “lucid”. Light, or law?" }],
      "<b>-ior</b> makes the comparative: <i>clārior</i>, “brighter”. After it <i>quam</i> is “than”, and <i>nox</i> has the case of <i>lūx</i>."),

    q(2, [
      w("Rōma", "nom", "Rōma", "Rome", "Rome", "nom. sg."),
      w("urbs", "nom", "urbs", "city", "city", "nom. sg."),
      w("clārissima", "nom", "clārus", "clear, bright; famous", "a very famous", "nom. sg. superlative", { of: 1 }),
      w("erat", "verb", "sum", "be", "was", "3rd sg. impf.", { after: "." })],
      [["Rome", 0], ["was", 3], ["a very famous", 2], ["city", 1]],
      "Rome was a very famous city.",
      null,
      [["a famous", 2, "degree", "<i>Clārissima</i>, with <b>-issima</b>, is more than “famous”: very famous."],
       ["a more famous", 2, "degree", "“More famous” would be <i>clārior</i>. <b>-issima</b> is the superlative."],
       ["is", 3, "tense", "<i>Erat</i> is past: was. “Is”, now, would be <i>est</i>."]],
      ["order", "Say Rome first, then <i>erat</i>, then what it was: a very famous city."],
      [{ say: "Look at the verb <i>erat</i>: now, or in the past?", eliminates: "tense" },
       { say: "<i>Clārissima</i> has <b>-issim-</b> before its ending. Which degree is that?" }],
      "<b>-issimus, -a, -um</b> makes the superlative. With nothing to compare it says “very”: <i>clārissima</i>, “very famous”."),

    q(3, [
      w("Nihil", "nom", "nihil", "nothing", "nothing", "nom. sg."),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres."),
      w("dulcius", "nom", "dulcis", "sweet; pleasant, agreeable", "sweeter", "nom. sg. comparative", { of: 0 }),
      w("lībertāte", "abl", "lībertās", "liberty", "than liberty", "abl. sg.", { after: "." })],
      [["nothing", 0], ["is", 1], ["sweeter", 2], ["than liberty", 3]],
      "Nothing is sweeter than liberty.",
      null,
      [["sweet", 2, "degree", "<i>Dulcius</i>, with <b>-ius</b>, is the neuter comparative: sweeter. “Sweet” is <i>dulce</i>."],
       ["sweetest", 2, "degree", "“Sweetest” would be <i>dulcissimum</i>. <b>-ius</b> weighs two things: sweeter."],
       ["by liberty", 3, "preposition", "After a comparative an ablative with no <i>quam</i> says “than”: than liberty."]],
      ["order", "Say <i>nihil</i> first, then <i>est</i> and <i>dulcius</i>, then the ablative: than liberty."],
      [{ say: "Look at the verb <i>est</i>, then at <i>dulcius</i>. <b>-ius</b> is the neuter of <b>-ior</b>.", eliminates: "degree" },
       { say: "No <i>quam</i> here. Which case is <i>lībertāte</i>, and what does it say after a comparative?" }],
      "With no <i>quam</i> the second thing stands in the ablative: <i>lībertāte</i>, “than liberty”. <i>Dulcius</i> is neuter, like <i>nihil</i>."),

    q(4, [
      w("Hic", "nom", "hic", "this", "this", "nom. sg.", { of: 1 }),
      w("mīles", "nom", "mīles", "soldier", "soldier", "nom. sg."),
      w("fortior", "nom", "fortis", "strong, brave", "braver", "nom. sg. comparative", { of: 1 }),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres."),
      w("quam", null, "quam", QUAM_G, "than", "conjunction"),
      w("ille", "nom", "ille", "that", "that man", "nom. sg.", { after: "." })],
      [["this soldier", [0, 1]], ["is", 3], ["braver", 2], ["than", 4], ["that man", 5]],
      "This soldier is braver than that man.",
      null,
      [["brave", 2, "degree", "<i>Fortior</i>, with <b>-ior</b>, is more than “brave”: braver."],
       ["very brave", 2, "degree", "“Very brave” would be <i>fortissimus</i>. <b>-ior</b> weighs two men: braver."],
       ["those men", 5, "noun-number", "<i>Ille</i> is one man: that man. “Those men” would be <i>illī</i>."]],
      ["order", "Say this soldier first, then <i>est</i> and <i>fortior</i>, then <i>quam ille</i>: than that man."],
      [{ say: "Look at the verb <i>est</i>, then at <i>fortior</i>. What does <b>-ior</b> add to “brave”?", eliminates: "degree" },
       { say: "<i>Ille</i> stands in the case of <i>hic mīles</i>. One man, or several?" }],
      "Two men are weighed: <i>hic mīles</i> and <i>ille</i>. After <i>quam</i> the second stands in the case of the first: the nominative."),

    q(5, [
      w("Rēx", "nom", "rēx", "king", "the king", "nom. sg."),
      w("mīlitēs", "acc", "mīles", "soldier", "soldiers", "acc. pl."),
      w("quam", null, "quam", QUAM_G, "as … as possible", "adverb"),
      w("fortissimōs", "acc", "fortis", "strong, brave", "as brave as possible", "acc. pl. superlative", { of: 1 }),
      w("mīsit", "verb", "mittō", "send, let go", "sent", "3rd sg. perf.", { after: "." })],
      [["the king", 0], ["sent", 4], ["soldiers", 1], ["as brave as possible", [2, 3]]],
      "The king sent soldiers as brave as possible.",
      null,
      [["than the bravest", [2, 3], "meaning", "<i>Quam</i> is “than” only after a comparative. Before <b>-issim-</b>: as … as possible."],
       ["rather brave", [2, 3], "degree", "“Rather brave” would be <i>fortiōrēs</i> alone. <i>Quam</i> with <b>-issim-</b>: as brave as possible."],
       ["sends", 4, "tense", "<i>Mīsit</i> is the perfect: sent. “Sends” would be <i>mittit</i>."]],
      ["order", "Say the king first, then <i>mīsit</i>, then whom: soldiers as brave as possible."],
      [{ say: "Look at the verb <i>mīsit</i>, from <i>mittō</i>, <i>mīsī</i>. Now, or done?", eliminates: "tense" },
       { say: "<i>Quam</i> right before the superlative <i>fortissimōs</i>: what do the two say?" }],
      "<i>Quam</i> right before a superlative: “as … as possible”. <i>Quam fortissimōs</i>: as brave as possible."),

    q(6, [
      w("Haec", "nom", "hic", "this", "this", "nom. sg.", { of: 1 }),
      w("via", "nom", "via", "way, road, street", "road", "nom. sg."),
      w("longior", "nom", "longus", "long", "too long", "nom. sg. comparative", { of: 1 }),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres.", { after: "." })],
      [["this road", [0, 1]], ["is", 3], ["too long", 2]],
      "This road is too long.",
      null,
      [["long", 2, "degree", "<i>Longior</i>, with <b>-ior</b>, is more than “long”. Nothing is compared: too long."],
       ["very long", 2, "degree", "“Very long” would be <i>longissima</i>. <b>-ior</b> alone: too long, or rather long."],
       ["these roads", [0, 1], "noun-number", "<i>Haec via</i> with <i>est</i> is one road. “These roads” would be <i>hae viae</i>."]],
      ["order", "Say this road first, then <i>est</i>, then how it is: too long."],
      [{ say: "Look at the verb <i>est</i>: one road, or several?", eliminates: "noun-number" },
       { say: "<i>Longior</i> has <b>-ior</b>, but no second thing follows. What can a comparative say alone?" }],
      "A comparative with nothing to compare says “too” or “rather”: <i>longior</i>, “too long”, longer than is good."),

    q(7, [
      w("Librum", "acc", "liber", "book", "book", "acc. sg."),
      w("longiōrem", "acc", "longus", "long", "a longer", "acc. sg. comparative", { of: 0 }),
      w("quam", null, "quam", QUAM_G, "than", "conjunction"),
      w("hunc", "acc", "hic", "this", "this one", "acc. sg."),
      w("habeō", "verb", "habeō", "have, hold, possess", "I have", "1st sg. pres.", { after: "." })],
      [["I have", 4], ["a longer", 1], ["book", 0], ["than", 2], ["this one", 3]],
      "I have a longer book than this one.",
      null,
      [["a long", 1, "degree", "<i>Longiōrem</i>, with <b>-iōr-</b>, is more than “long”: a longer book."],
       ["a very long", 1, "degree", "“Very long” would be <i>longissimum</i>. <b>-iōrem</b> weighs two books: longer."],
       ["I will have", 4, "tense", "<i>Habeō</i> is now: I have. “I will have” is <i>habēbō</i>, with <b>-bō</b>."]],
      ["order", "Start with <i>habeō</i>, I have. Then what: a longer book. Then <i>quam hunc</i>."],
      [{ say: "Look at the verb <i>habeō</i>. The future would end in <b>-bō</b>. Now, or later?", eliminates: "tense" },
       { say: "<i>Longiōrem</i> goes with <i>librum</i>. What does <b>-iōr-</b> add to “long”?" }],
      "After <i>quam</i> the second thing has the case of the first: <i>librum</i> is accusative, so “this one” is <i>hunc</i>."),

    q(8, [
      w("Quis", "nom", "quis", "who? what?", "who", "nom. sg."),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres."),
      w("sapientior", "nom", "sapiēns", "wise, judicious", "wiser", "nom. sg. comparative", { of: 0 }),
      w("Cicerōne", "abl", "Cicerō", "Cicero", "than Cicero", "abl. sg.", { after: "?" })],
      [["who", 0], ["is", 1], ["wiser", 2], ["than Cicero", 3]],
      "Who is wiser than Cicero?",
      null,
      [["wise", 2, "degree", "<i>Sapientior</i>, with <b>-ior</b>, is more than “wise”: wiser."],
       ["wisest", 2, "degree", "“Wisest” would be <i>sapientissimus</i>. <b>-ior</b> weighs two: wiser."],
       ["by Cicero", 3, "preposition", "“By Cicero” would be <i>ā Cicerōne</i>. After a comparative the bare ablative: than Cicero."]],
      ["order", "Start with <i>quis</i>, who. Then <i>est</i> and <i>sapientior</i>, then the ablative: than Cicero."],
      [{ say: "Look at the verb <i>est</i>, then at <i>sapientior</i>. What does <b>-ior</b> add to “wise”?", eliminates: "degree" },
       { say: "No <i>quam</i> and no <i>ā</i>. What does the ablative <i>Cicerōne</i> say after a comparative?" }],
      "The ablative of comparison: <i>Cicerōne</i>, with no <i>quam</i> and no preposition, is “than Cicero”. The base is <i>sapient-</i>."),

    q(9, [
      w("Mīles", "nom", "mīles", "soldier", "soldier", "nom. sg."),
      w("fortissimus", "nom", "fortis", "strong, brave", "the bravest", "nom. sg. superlative", { of: 0 }),
      w("prae", null, "prae", "in front of, before", "before", "preposition"),
      w("portā", "abl", "porta", "gate, entrance", "the gate", "abl. sg."),
      w("stābat", "verb", "stō", "stand, stand still", "was standing", "3rd sg. impf.", { after: "." })],
      [["the bravest", 1], ["soldier", 0], ["was standing", 4], ["before the gate", [2, 3]]],
      "The bravest soldier was standing before the gate.",
      null,
      [["the braver", 1, "degree", "“Braver” would be <i>fortior</i>. <b>-issimus</b> is the top of all: bravest."],
       ["is standing", 4, "tense", "<i>Stābat</i>, with <b>-bā-</b>, was going on in the past: was standing. Now is <i>stat</i>."],
       ["after the gate", [2, 3], "preposition", "“After” is <i>post</i>, with the accusative. <i>Prae portā</i>: before the gate, in front of it."]],
      ["order", "Say who first: the bravest soldier. Then <i>stābat</i>, then where: before the gate."],
      [{ say: "Look at the verb <i>stābat</i>: <b>-bā-</b> is the past going on. Is, or was?", eliminates: "tense" },
       { say: "<i>Fortissimus</i> goes with <i>mīles</i>. Which degree has <b>-issimus</b>?" }],
      "<b>-issimus</b> on the base <i>fort-</i>: the superlative, “bravest”. <i>Prae</i>, “in front of”, takes the ablative."),

    q(10, [
      w("Quīdam", "nom", "quīdam", "a certain, some", "a certain", "nom. sg.", { of: 1 }),
      w("poēta", "nom", "poēta", "poet", "poet", "nom. sg."),
      w("ad", null, "ad", "to, up to, near to", "to", "preposition"),
      w("cēnam", "acc", "cēna", "dinner", "dinner", "acc. sg."),
      w("veniēbat", "verb", "veniō", "come", "used to come", "3rd sg. impf.", { after: "." })],
      [["a certain poet", [0, 1]], ["used to come", 4], ["to dinner", [2, 3]]],
      "A certain poet used to come to dinner.",
      null,
      [["the same poet", [0, 1], "lookalike", "“The same” is <i>īdem</i>. <i>Quīdam</i> is “a certain”: one I do not name."],
       ["from dinner", [2, 3], "preposition", "<i>Ad</i> with the accusative is “to”. “From dinner” would be <i>ā cēnā</i>."],
       ["came", 4, "tense", "“Came”, once and done, would be <i>vēnit</i>. <b>-ēbat</b> went on: used to come."]],
      ["order", "Say who first: a certain poet. Then <i>veniēbat</i>, then where: to dinner."],
      [{ say: "Look at the verb <i>veniēbat</i>: what does <b>-ēbat</b> say about the time?", eliminates: "tense" },
       { say: "<i>Quīdam</i> is <i>quī</i> with <b>-dam</b>. A certain poet, or the same poet?" }],
      "<i>Quīdam</i>, <i>quaedam</i>, <i>quiddam</i>: “a certain”. It points at someone without naming him: <i>quīdam poēta</i>."),

    q(11, [
      w("Rēx", "nom", "rēx", "king", "the king", "nom. sg."),
      w("superbus", "nom", "superbus", "arrogant, haughty, proud", "proud", "nom. sg.", { of: 0 }),
      w("amīcōs", "acc", "amīcus", "friend", "friends", "acc. pl."),
      w("tantum", null, "tantum", "only", "only", "adverb"),
      w("invītābat", "verb", "invītō", "entertain, invite, summon", "used to invite", "3rd sg. impf.", { after: "." })],
      [["the proud king", [1, 0]], ["used to invite", 4], ["only", 3], ["friends", 2]],
      "The proud king used to invite only friends.",
      null,
      [["used to avoid", 4, "lookalike", "“Avoid” is <i>vītāre</i>. With <b>in-</b> before it: <i>invītāre</i>, to invite."],
       ["will invite", 4, "tense", "“Will invite” would be <i>invītābit</i>. <b>-bat</b> is the past: used to invite."],
       ["a friend", 2, "noun-number", "<i>Amīcōs</i>, with <b>-ōs</b>, is several friends. One: <i>amīcum</i>."]],
      ["order", "Say who first: the proud king. Then <i>invītābat</i>, then whom: only friends."],
      [{ say: "Look at the verb <i>invītābat</i>: <b>-bat</b>, not <b>-bit</b>. Past, or to come?", eliminates: "tense" },
       { say: "<i>Invītāre</i> gave English “invite”. <i>Vītāre</i>, without <b>in-</b>, is “avoid”." }],
      "<i>Superbus</i>, “proud” or “arrogant”; <i>tantum</i>, “only”; <i>invītō</i>, <i>invītāre</i>: “invite”. <i>Tantum</i> stands after its word: <i>amīcōs tantum</i>."),

    q(12, [
      w("Prīmā", "abl", "prīmā lūce", "at dawn, at daybreak", "at dawn", "abl. sg."),
      w("lūce", "abl", "prīmā lūce", "at dawn, at daybreak", "at dawn", "abl. sg."),
      w("mīlitēs", "nom", "mīles", "soldier", "the soldiers", "nom. pl."),
      w("ad", null, "ad", "to, up to, near to", "to", "preposition"),
      w("forum", "acc", "forum", "marketplace, forum", "the forum", "acc. sg."),
      w("vēnērunt", "verb", "veniō", "come", "(they) came", "3rd pl. perf.", { after: "." })],
      [["at dawn", [0, 1]], ["the soldiers", 2], ["came", 5], ["to the forum", [3, 4]]],
      "At dawn the soldiers came to the forum.",
      ["The soldiers came to the forum at dawn."],
      [["at night", [0, 1], "meaning", "<i>Lūce</i> is from <i>lūx</i>, “light”. <i>Prīmā lūce</i>, at first light: at dawn."],
       ["in the forum", [3, 4], "preposition", "<i>Ad</i> with the accusative is “to”. “In the forum” would be <i>in forō</i>."],
       ["the soldier", 2, "noun-number", "<i>Mīlitēs</i> with <i>vēnērunt</i> is several soldiers. One: <i>mīles</i>."]],
      ["order", "<i>Prīmā lūce</i>, at dawn, may come first or last. In between: the soldiers came to the forum."],
      [{ say: "Look at the verb <i>vēnērunt</i>: <b>-ērunt</b> is “they”. One soldier, or several?", eliminates: "noun-number" },
       { say: "<i>Prīmā lūce</i>: “at first light”. Which time of day is that?" }],
      "<i>Prīmā lūce</i>, “at first light”, is “at dawn”: an ablative that tells when. <i>Forum</i> is the marketplace.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["26t"] = {
    chapter: 26, grade: 8,
    method: [
      { title: "Read the verb", text: "Find the verb first: who acts, one or more, and when." },
      { title: "Which degree?", text: "-ior or -ius: more, -er. -issimus: most, -est, or very. Nothing compared: too, rather." },
      { title: "Than what?", text: "After a comparative: quam and the same case, or a bare ablative. Before a superlative quam is “as … as possible”." }
    ],
    files: [{
      id: "c26-say", n: 12, title: "Say It in English",
      blurb: "Read the Latin, build the English: “brighter than night”.",
      briefing: [
        { mood: "wave", say: "A sentence in Latin, and English words to build it with. Some of the words are traps." },
        { mood: "point", show: "recap", say: "My method: the verb first. Then look at the describing words: <b>-ior</b> is “more”, <b>-issimus</b> is “most” or “very”." },
        { mood: "think", say: "After a comparative, look for the second thing: <i>quam</i> and the same case, or a bare ablative. Both say “than”." },
        { mood: "think", say: "<i>Quam</i> right before a superlative is no “than”: <i>quam fortissimus</i>, as brave as possible." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "nom", text: "clārior quam nox: brighter than night." },
        { k: "abl", text: "dulcius lībertāte: sweeter than liberty." },
        { k: "acc", text: "quam fortissimōs: as brave as possible." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
