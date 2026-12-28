/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 39 (9th grade, Latin III), add-on "39t" (2.42).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["39t"] and has no other effect. The game loads it with the
 * files of chapter 39 (chapter 39's entry in js/courses.js names it in more) and adds its file after them.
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
 * The gerund is a noun made from a verb, neuter and singular: "nāvigandī" (of sailing), "ad ambulandum" (to walk), "audiendō"
 * (by listening). Its form is "gen. gerund", "acc. gerund", "abl. gerund" (it has no nominative and no plural), its job a case.
 * The gerundive beside a noun is an adjective and agrees with it: "librīs legendīs", word for word "by books to be read", in
 * English "by reading books". Its form is "abl. pl. gerundive", and of is the index of its noun.
 *   ad with either            an aim: one tile, "to walk" ("to praise" and "the city")
 *   causā after a genitive    "for the sake of", then "seeking" and "peace"
 *   cupidus with a genitive   "eager", then "to know"
 *   necesse est, oportet      with an infinitive; for whom: a dative beside necesse, an accusative beside oportet
 *
 * CD_MORE["39t"] = {
 *   chapter: 39, grade: 9,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c39-say  Say It in English: read the Latin as in the homework and build the English from word tiles.
 *   ]
 * }
 *
 * Words: chapters 1 to 39 of the vocabulary file only. Every lemma is a headword of that file letter for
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
    var o = { id: "c39-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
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
      w("Fīlius", "nom", "fīlius", "son", "son", "nom. sg."),
      w("meus", "nom", "meus", "my", "my", "nom. sg.", { of: 0 }),
      w("audiendō", "abl", "audiō", "hear, listen to", "by listening", "abl. gerund"),
      w("discit", "verb", "discō", "learn", "learns", "3rd sg. pres.", { after: "." })],
      [["my", 1], ["son", 0], ["learns", 3], ["by listening", 2]],
      "My son learns by listening.",
      ["By listening my son learns."],
      [["learned", 3, "tense", "“Learned” would be <i>didicit</i>. <i>Discit</i> is now: learns."],
       ["to listen", 2, "infinitive", "“To listen” would be <i>audīre</i>. <i>Audiendō</i> is an ablative: by listening."],
       ["sons", 0, "number", "“Sons” would be <i>fīliī</i>, with <i>discunt</i>. <i>Fīlius</i> is one."]],
      ["order", "First who learns, <i>fīlius meus</i>, then the verb, and last how: <i>audiendō</i>."],
      [{ say: "Look at the verb <i>discit</i>: now, or in the past?", eliminates: "tense" },
       { say: "<i>Audiendō</i> has <b>-nd-</b> and the ending <b>-ō</b>. How does the son learn?" }],
      "<i>Audiendō</i> is the gerund of <i>audiō</i> in the ablative: “by listening”. The ablative alone tells by what means."),

    q(2, [
      w("Mulierēs", "nom", "mulier", "woman, wife", "the women", "nom. pl."),
      w("sciendī", "gen", "sciō", "know", "to know", "gen. gerund"),
      w("cupidae", "nom", "cupidus", "desirous, eager, fond", "eager", "nom. pl.", { of: 0 }),
      w("erant", "verb", "sum", "be", "(they) were", "3rd pl. impf.", { after: "." })],
      [["the women", 0], ["were", 3], ["eager", 2], ["to know", 1]],
      "The women were eager to know.",
      null,
      [["are", 3, "tense", "“Are” would be <i>sunt</i>. <i>Erant</i> is over: were."],
       ["the woman", 0, "number", "“The woman” would be <i>mulier</i>, with <i>erat</i>. <i>Mulierēs</i> is several."],
       ["by knowing", 1, "preposition", "“By knowing” would be <i>sciendō</i>. With <i>cupidae</i> stands a genitive: eager to know."]],
      ["order", "First <i>mulierēs erant</i>, then <i>cupidae</i>, and last eager for what: <i>sciendī</i>."],
      [{ say: "Look at the verb <i>erant</i>: now, or before?", eliminates: "tense" },
       { say: "<i>Cupidus</i> has a genitive beside it. What are the women eager for?" }],
      "<i>Cupidus</i> takes a genitive, <i>sciendī</i>. Word for word it is “eager of knowing”; in English we say “eager to know”."),

    q(3, [
      w("Sorōrēs", "nom", "soror", "sister", "sisters", "nom. pl."),
      w("meae", "nom", "meus", "my", "my", "nom. pl.", { of: 0 }),
      w("ad", null, "ad", "to, up to, near to", "to", "preposition"),
      w("ambulandum", "acc", "ambulō", "walk", "walk", "acc. gerund"),
      w("exeunt", "verb", "exeō", "go out, exit", "(they) go out", "3rd pl. pres.", { after: "." })],
      [["my", 1], ["sisters", 0], ["go out", 4], ["to walk", [2, 3]]],
      "My sisters go out to walk.",
      null,
      [["went out", 4, "tense", "“Went out” would be <i>exiērunt</i>. <i>Exeunt</i> is now: go out."],
       ["sister", 0, "number", "“Sister” would be <i>soror</i>, with <i>exit</i>. <i>Sorōrēs</i> is several."],
       ["walking", [2, 3], "participle", "“Walking” would be <i>ambulantēs</i>. <i>Ad ambulandum</i> tells the aim: to walk."]],
      ["order", "First who goes out, <i>sorōrēs meae</i>, then the verb, and last why: <i>ad ambulandum</i>."],
      [{ say: "Look at the verb <i>exeunt</i>: now, or in the past?", eliminates: "tense" },
       { say: "<i>Ad</i> and a form in <b>-ndum</b> tell an aim. Why do they go out?" }],
      "<i>Ad ambulandum</i> tells what they go out for. English says it with “to”: “to walk”, or “for a walk”."),

    q(4, [
      w("Haec", "nom", "hic", "this; he, she, it", "this", "nom. sg.", { of: 1 }),
      w("aqua", "nom", "aqua", "water", "water", "nom. sg."),
      w("ad", null, "ad", "to, up to, near to", "for", "preposition"),
      w("bibendum", "acc", "bibō", "drink", "drinking", "acc. gerund"),
      w("bona", "nom", "bonus", "good, kind", "good", "nom. sg.", { of: 1 }),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres.", { after: "." })],
      [["this", 0], ["water", 1], ["is", 5], ["good", 4], ["for drinking", [2, 3]]],
      "This water is good for drinking.",
      null,
      [["was", 5, "tense", "“Was” would be <i>erat</i> or <i>fuit</i>. <i>Est</i> is now: is."],
       ["that", 0, "describes", "“That” would be <i>illa</i>. <i>Haec</i> is “this”."],
       ["of drinking", [2, 3], "preposition", "“Of drinking” would be <i>bibendī</i>. <i>Ad bibendum</i> tells what for: for drinking."]],
      ["order", "First <i>haec aqua est</i>, then <i>bona</i>, and last good for what: <i>ad bibendum</i>."],
      [{ say: "Look at the verb <i>est</i>: now, or over?", eliminates: "tense" },
       { say: "<i>Ad bibendum</i> stands beside <i>bona</i>. What is the water good for?" }],
      "After <i>ad</i> the gerund is an accusative in <b>-ndum</b>. Beside an adjective such as <i>bonus</i> it says what for."),

    q(5, [
      w("Poēta", "nom", "poēta", "poet", "the poet", "nom. sg."),
      w("ad", null, "ad", "to, up to, near to", "to", "preposition"),
      w("urbem", "acc", "urbs", "city", "the city", "acc. sg."),
      w("laudandam", "acc", "laudō", "praise", "praise", "acc. sg. gerundive", { of: 2 }),
      w("scrībēbat", "verb", "scrībō", "write, compose", "was writing", "3rd sg. impf.", { after: "." })],
      [["the poet", 0], ["was writing", 4], ["to praise", [1, 3]], ["the city", 2]],
      "The poet was writing to praise the city.",
      null,
      [["writes", 4, "tense", "“Writes” would be <i>scrībit</i>. The sign <b>-bā-</b> tells of the past: was writing."],
       ["the cities", 2, "noun-number", "“The cities” would be <i>ad urbēs laudandās</i>. <i>Urbem</i> is one."],
       ["praising", [1, 3], "participle", "“Praising” would be <i>laudāns</i>. <i>Ad</i> and <b>-nd-</b> tell the aim: to praise."]],
      ["order", "First <i>poēta scrībēbat</i>, then what for, <i>ad … laudandam</i>, and last <i>urbem</i>."],
      [{ say: "Look at <b>-ba-</b> in the verb <i>scrībēbat</i>: now, or in the past?", eliminates: "tense" },
       { say: "<i>Ad</i> and a form in <b>-nd-</b> tell an aim. What does the poet want to do?" }],
      "<i>Laudandam</i> is a gerundive and agrees with <i>urbem</i>. Word for word it is “for the city to be praised”: “to praise the city”."),

    q(6, [
      w("Omnēs", "nom", "omnis", "every, all", "all", "nom. pl."),
      w("pācis", "gen", "pāx", "peace", "peace", "gen. sg."),
      w("petendae", "gen", "petō", "seek, aim at, beg", "seeking", "gen. sg. gerundive", { of: 1 }),
      w("causā", "abl", "causa", "cause, reason; case, situation", "for the sake of", "abl. sg."),
      w("vēnērunt", "verb", "veniō", "come", "(they) came", "3rd pl. perf.", { after: "." })],
      [["all", 0], ["came", 4], ["for the sake of seeking", [2, 3]], ["peace", 1]],
      "All came for the sake of seeking peace.",
      ["For the sake of seeking peace all came."],
      [["come", 4, "tense", "“Come” would be <i>veniunt</i>. The ending <b>-ērunt</b> tells of what is over: came."],
       ["many", 0, "meaning", "“Many” would be <i>multī</i>. <i>Omnēs</i> is “all”."],
       ["for the sake of finding", [2, 3], "meaning", "“Finding” would be <i>inveniendae</i>. <i>Petendae</i> is “seeking”."]],
      ["order", "First <i>omnēs vēnērunt</i>, then <i>petendae causā</i>, and last seeking what: <i>pācis</i>."],
      [{ say: "Look at the ending <b>-ērunt</b> of the verb <i>vēnērunt</i>: now, or over?", eliminates: "tense" },
       { say: "Read <i>causā</i> first and then its genitive. For the sake of what did they come?" }],
      "<i>Causā</i> stands after its genitive: <i>pācis petendae causā</i>. A shorter English is “to seek peace”: it tells the aim."),

    q(7, [
      w("Librīs", "abl", "liber", "book", "books", "abl. pl."),
      w("legendīs", "abl", "legō", "pick out, choose; read", "by reading", "abl. pl. gerundive", { of: 0 }),
      w("multa", "acc", "multus", "much, many", "many things", "acc. pl."),
      w("discimus", "verb", "discō", "learn", "we learn", "1st pl. pres.", { after: "." })],
      [["by reading", 1], ["books", 0], ["we learn", 3], ["many things", 2]],
      "By reading books we learn many things.",
      ["We learn many things by reading books."],
      [["we learned", 3, "tense", "“We learned” would be <i>didicimus</i>. <i>Discimus</i> is now: we learn."],
       ["a book", 0, "noun-number", "“A book” would be <i>librō legendō</i>. <i>Librīs</i> is several books."],
       ["of reading", 1, "preposition", "“Of reading” would be <i>legendōrum</i>. <i>Legendīs</i> is an ablative here: by reading."]],
      ["order", "Keep <i>librīs legendīs</i> together: by reading books. Then who learns, and what."],
      [{ say: "Look at the verb <i>discimus</i>: now, or in the past?", eliminates: "tense" },
       { say: "<i>Librīs legendīs</i> are two ablatives. By what means do we learn?" }],
      "<i>Legendīs</i> agrees with <i>librīs</i>, as an adjective does. Word for word it is “by books to be read”: “by reading books”."),

    q(8, [
      w("Magistra", "nom", "magister", "schoolmaster, teacher", "the teacher", "nom. sg."),
      w("dē", null, "dē", "concerning, about", "about", "preposition"),
      w("fābulīs", "abl", "fābula", "story, tale; play", "stories", "abl. pl."),
      w("scrībendīs", "abl", "scrībō", "write, compose", "writing", "abl. pl. gerundive", { of: 2 }),
      w("dīcēbat", "verb", "dīcō", "say, tell, speak", "used to speak", "3rd sg. impf.", { after: "." })],
      [["the teacher", 0], ["used to speak", 4], ["about writing", [1, 3]], ["stories", 2]],
      "The teacher used to speak about writing stories.",
      null,
      [["speaks", 4, "tense", "“Speaks” would be <i>dīcit</i>. The sign <b>-bā-</b> tells of what used to be."],
       ["a story", 2, "noun-number", "“A story” would be <i>dē fābulā scrībendā</i>. <i>Fābulīs</i> is several."],
       ["about reading", [1, 3], "meaning", "“Reading” would be <i>legendīs</i>. <i>Scrībendīs</i> is “writing”."]],
      ["order", "First <i>magistra dīcēbat</i>, then <i>dē … scrībendīs</i>, and last <i>fābulīs</i>."],
      [{ say: "Look at <b>-ba-</b> in the verb <i>dīcēbat</i>: now, or in the past?", eliminates: "tense" },
       { say: "<i>Fābulīs</i> and <i>scrībendīs</i> belong together. Is it one story, or several?" }],
      "After a preposition Latin takes the gerundive and lets it agree: <i>dē fābulīs scrībendīs</i>. English says “about writing stories”."),

    q(9, [
      w("Nautīs", "dat", "nauta", "sailor", "for the sailors", "dat. pl."),
      w("necesse", "nom", "necesse", "necessary, inevitable", "necessary", "nom. sg."),
      w("est", "verb", "sum", "be", "it is", "3rd sg. pres."),
      w("flūmen", "acc", "flūmen", "river", "the river", "acc. sg."),
      w("trānsīre", "verb", "trānseō", "go across, cross; pass over", "to cross", "infinitive", { after: "." })],
      [["it is necessary", [1, 2]], ["for the sailors", 0], ["to cross", 4], ["the river", 3]],
      "It is necessary for the sailors to cross the river.",
      ["For the sailors it is necessary to cross the river."],
      [["it was necessary", [1, 2], "tense", "“It was” would be <i>erat</i> or <i>fuit</i>. <i>Est</i> is now: it is."],
       ["for the sailor", 0, "noun-number", "“For the sailor” would be <i>nautae</i>. <i>Nautīs</i> is several."],
       ["crosses", 4, "infinitive", "“Crosses” would be <i>trānsit</i>. <i>Trānsīre</i> is an infinitive: to cross."]],
      ["order", "First <i>necesse est</i>, then for whom, <i>nautīs</i>, and last what: <i>flūmen trānsīre</i>."],
      [{ say: "Look at the verb <i>est</i>: now, or over?", eliminates: "tense" },
       { say: "<i>Nautīs</i> has the ending <b>-īs</b>. For one sailor, or for several?" }],
      "<i>Necesse est</i> has a dative for the one who must act and an infinitive for what must be done."),

    q(10, [
      w("Nōs", "acc", "ego", "I", "for us", "acc. pl."),
      w("vetera", "acc", "vetus", "old", "old", "acc. pl.", { of: 2 }),
      w("aedificia", "acc", "aedificium", "building, structure", "buildings", "acc. pl."),
      w("servāre", "verb", "servō", "preserve, save, keep, guard", "to preserve", "infinitive"),
      w("oportet", "verb", "oportet", "it is proper, right, necessary", "it is right", "3rd sg. pres.", { after: "." })],
      [["it is right", 4], ["for us", 0], ["to preserve", 3], ["old", 1], ["buildings", 2]],
      "It is right for us to preserve old buildings.",
      null,
      [["it was right", 4, "tense", "“It was right” would be <i>oportēbat</i> or <i>oportuit</i>. <i>Oportet</i> is now."],
       ["for them", 0, "person", "“For them” would be <i>eōs</i>. <i>Nōs</i> is “us”."],
       ["building", 2, "noun-number", "“Building” would be <i>aedificium</i>. <i>Aedificia</i> is several."]],
      ["describes", "<i>Vetera</i> stands with <i>aedificia</i>: old buildings."],
      [{ say: "Look at the verb <i>oportet</i>: now, or in the past?", eliminates: "tense" },
       { say: "<i>Nōs</i> is the subject of <i>servāre</i>. Who should preserve something?" }],
      "<i>Oportet</i> has no person as its subject. The one who should act is an accusative, <i>nōs</i>, with an infinitive."),

    q(11, [
      w("Mulierēs", "nom", "mulier", "woman, wife", "the women", "nom. pl."),
      w("viam", "acc", "via", "way, road, street", "the road", "acc. sg."),
      w("rosīs", "abl", "rosa", "rose", "with roses", "abl. pl."),
      w("ōrnābant", "verb", "ōrnō", "equip, furnish, adorn", "(they) used to decorate", "3rd pl. impf.", { after: "." })],
      [["the women", 0], ["used to decorate", 3], ["the road", 1], ["with roses", 2]],
      "The women used to decorate the road with roses.",
      ["With roses the women used to decorate the road."],
      [["decorate", 3, "tense", "“Decorate” would be <i>ōrnant</i>. The sign <b>-bā-</b> tells of what used to be."],
       ["the woman", 0, "number", "“The woman” would be <i>mulier</i>, with <i>ōrnābat</i>. <i>Mulierēs</i> is several."],
       ["with a rose", 2, "noun-number", "“With a rose” would be <i>rosā</i>. <i>Rosīs</i> is several roses."]],
      ["order", "First who decorates, <i>mulierēs</i>, then the verb, then what, and last with what: <i>rosīs</i>."],
      [{ say: "Look at <b>-ba-</b> in the verb <i>ōrnābant</i>: now, or in the past?", eliminates: "tense" },
       { say: "The verb ends in <b>-nt</b>. One woman, or several?" }],
      "<i>Rosīs</i> is an ablative of means, with no preposition: with what did they decorate <i>viam</i>, the road?"),

    q(12, [
      w("Lēgēs", "nom", "lēx", "law, statute", "the laws", "nom. pl."),
      w("nōs", "acc", "ego", "I", "us", "acc. pl."),
      w("ab", null, "ā / ab", "from, away from; by", "from", "preposition"),
      w("iniūriā", "abl", "iniūria", "injustice, injury, wrong", "injustice", "abl. sg."),
      w("līberant", "verb", "līberō", "free, liberate", "(they) free", "3rd pl. pres.", { after: "." })],
      [["the laws", 0], ["free", 4], ["us", 1], ["from injustice", [2, 3]]],
      "The laws free us from injustice.",
      null,
      [["freed", 4, "tense", "“Freed” would be <i>līberāvērunt</i>. <i>Līberant</i> is now: free."],
       ["the law", 0, "number", "“The law” would be <i>lēx</i>, with <i>līberat</i>. <i>Lēgēs</i> is several."],
       ["with injustice", [2, 3], "preposition", "“With” would be <i>cum</i>. <i>Ab</i> is “from” here."]],
      ["order", "First <i>lēgēs līberant</i>, then whom, <i>nōs</i>, and last from what: <i>ab iniūriā</i>."],
      [{ say: "Look at the verb <i>līberant</i>: now, or in the past?", eliminates: "tense" },
       { say: "<i>Lēgēs</i> has the ending <b>-ēs</b>. One law, or several?" }],
      "<i>Iniūria</i> is <i>in-</i>, “not”, and <i>iūs</i>, “right”: what is not right, an injustice. <i>Ab</i> tells what the laws free us from."),

    q(13, [
      w("Etiam", null, "etiam", "even, also", "even", "adverb"),
      w("magistrī", "nom", "magister", "schoolmaster, teacher", "teachers", "nom. pl."),
      w("experiendō", "abl", "experior", "try, test; experience", "by trying", "abl. gerund"),
      w("discunt", "verb", "discō", "learn", "(they) learn", "3rd pl. pres.", { after: "." })],
      [["even", 0], ["teachers", 1], ["learn", 3], ["by trying", 2]],
      "Even teachers learn by trying.",
      ["By trying even teachers learn."],
      [["learned", 3, "tense", "“Learned” would be <i>didicērunt</i>. <i>Discunt</i> is now: learn."],
       ["a teacher", 1, "number", "“A teacher” would be <i>magister</i>, with <i>discit</i>. <i>Magistrī</i> is several."],
       ["to try", 2, "infinitive", "“To try” would be <i>experīrī</i>. <i>Experiendō</i> is an ablative: by trying."]],
      ["order", "<i>Etiam</i> stands right before <i>magistrī</i>. Then the verb, and last how: <i>experiendō</i>."],
      [{ say: "Look at the verb <i>discunt</i>: now, or in the past?", eliminates: "tense" },
       { say: "<i>Experiendō</i> has <b>-nd-</b> and the ending <b>-ō</b>. How do they learn?" }],
      "<i>Experior</i> is deponent, but its gerund looks like every other one: <i>experiendō</i>, “by trying”."),

    q(14, [
      w("Nautae", "nom", "nauta", "sailor", "the sailors", "nom. pl."),
      w("artem", "acc", "ars", "art, skill", "the art", "acc. sg."),
      w("nāvigandī", "gen", "nāvigō", "sail, navigate", "of sailing", "gen. gerund"),
      w("didicērunt", "verb", "discō", "learn", "(they) learned", "3rd pl. perf.", { after: "." })],
      [["the sailors", 0], ["learned", 3], ["the art", 1], ["of sailing", 2]],
      "The sailors learned the art of sailing.",
      null,
      [["learn", 3, "tense", "“Learn” would be <i>discunt</i>. <i>Didicērunt</i> is over: learned."],
       ["the arts", 1, "noun-number", "“The arts” would be <i>artēs</i>. <i>Artem</i> is one."],
       ["for sailing", 2, "preposition", "“For sailing” would be <i>ad nāvigandum</i>. <i>Nāvigandī</i> is a genitive: of sailing."]],
      ["order", "First <i>nautae didicērunt</i>, then what, <i>artem</i>, and last which art: <i>nāvigandī</i>."],
      [{ say: "Look at the ending <b>-ērunt</b> of the verb <i>didicērunt</i>: now, or over?", eliminates: "tense" },
       { say: "<i>Nāvigandī</i> has <b>-nd-</b> and the ending <b>-ī</b>. Which art did they learn?" }],
      "<i>Nāvigandī</i> is the gerund in the genitive. It describes <i>ars</i>, as “of” does in “the art of sailing”."),

    q(15, [
      w("Saepe", null, "saepe", "often", "often", "adverb"),
      w("nautae", "nom", "nauta", "sailor", "the sailors", "nom. pl."),
      w("in", null, "in", "in, on", "in", "preposition"),
      w("casā", "abl", "casa", "house, cottage, hut", "cottage", "abl. sg."),
      w("nostrā", "abl", "noster", "our, ours", "our", "abl. sg.", { of: 3 }),
      w("pernoctant", "verb", "pernoctō", "spend/occupy the night", "(they) spend the night", "3rd pl. pres.", { after: "." })],
      [["often", 0], ["the sailors", 1], ["spend the night", 5], ["in our cottage", [2, 3, 4]]],
      "Often the sailors spend the night in our cottage.",
      ["The sailors often spend the night in our cottage."],
      [["spent the night", 5, "tense", "“Spent” would be <i>pernoctāvērunt</i>. <i>Pernoctant</i> is now: spend the night."],
       ["the sailor", 1, "number", "“The sailor” would be <i>nauta</i>, with <i>pernoctat</i>. <i>Nautae</i> is several."],
       ["in my cottage", [2, 3, 4], "describes", "“My” would be <i>meā</i>. <i>Nostrā</i> is “our”."]],
      ["order", "First who does what: <i>nautae pernoctant</i>. Then where: <i>in casā nostrā</i>."],
      [{ say: "Look at the verb <i>pernoctant</i>: now, or in the past?", eliminates: "tense" },
       { say: "<i>Nostrā</i> describes <i>casā</i>. Whose cottage is it?" }],
      "<i>Pernoctant</i> has <i>nox, noctis</i> in it, “night”, and <i>per</i>, “through”: they stay through the night.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["39t"] = {
    chapter: 39, grade: 9,
    method: [
      { title: "Read the verb", text: "One word is the main verb: discit, vēnērunt. A word with -nd- and a noun’s ending is not it." },
      { title: "Read the -nd- word", text: "Legendī “of reading”, legendō “by reading”, ad legendum “to read” or “for reading”." },
      { title: "Find its noun", text: "Librīs legendīs: the endings agree, so the books are what is read. “By reading books”." }
    ],
    files: [{
      id: "c39-say", n: 14, title: "Say It in English",
      blurb: "Read the Latin, build the English: “My sisters go out to walk”.",
      briefing: [
        { mood: "wave", say: "Latin on my desk, and English words to build it with. Some of the words are traps." },
        { mood: "point", show: "recap", say: "My method: the main verb first. Then I look for <b>-nd-</b> and ask what its ending tells." },
        { mood: "think", say: "<i>Legendī</i> is “of reading”, <i>legendō</i> “by reading”, and <i>ad legendum</i> is “to read”: an aim." },
        { mood: "think", say: "Beside a noun the word in <b>-nd-</b> agrees with it. <i>Librīs legendīs</i> are not two things: it is “by reading books”." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "gen", text: "legendī: of reading." },
        { k: "acc", text: "ad legendum: to read." },
        { k: "abl", text: "legendō: by reading." },
        { k: "abl", text: "librīs legendīs: by reading books." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
