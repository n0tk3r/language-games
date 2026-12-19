/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 15 (7th grade, Latin IB), add-on "15t" (2.18).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["15t"] and has no other effect. The game loads it with the
 * files of chapter 15 (chapter 15's entry in js/courses.js names it in more) and adds its file after them: the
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
 *   translation  the tiles as one sentence (a capital, commas, the final mark); also: the same tiles in
 *                another right order
 *   decoys       wrong tiles { t, w, k, say }: each the reading a child gives one word when one point goes
 *                wrong; k is the slip (number, noun-number, neuter, whose, to-whom, meaning, preposition,
 *                tense, lookalike), say is what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in a wrong order (who-whom
 *                or order)
 * Each word has its dictionary meaning g (shown on a tap before the answer, so it never tells a form), its
 * meaning in this sentence en and its form f (both shown after the answer). A describing word has of, the
 * index of its noun in words. ūnus, duo and trēs change to fit their noun; from quattuor to centum each
 * counting word has one form. "Of" after a counting word like trēs is ex with the ablative; after pars the
 * genitive; after satis the genitive, often with no "of" in English. A time word in the ablative, alone, says
 * when: at, in or within.
 *
 * CD_MORE["15t"] = {
 *   chapter: 15, grade: 7,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c15-say  Say It in English: read the Latin as in the homework and build the English from word tiles;
 *              numbers (trēs, tria, duās, mīlle, tria mīlia, quīnque; tertius), trēs ex with the
 *              ablative, pars and satis with the genitive, the ablative of time (at, within), inter, itaque,
 *              memoria, miser; committō (commīsit), iaciō (iēcit), timeō.
 *   ]
 * }
 *
 * Words: chapters 1 to 15 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter; Italia as the game writes it. Forms: the present, imperfect and future, and the perfect of the verbs
 * met so far; the first, second and third declensions, the i-stems, the numbers of chapter 15.
 */
(function (root) {
  "use strict";

  var TR_PROMPT = "What does it say? Tap the words in order.";

  /** a word: form, job (case key, "verb" or null), headword, dictionary meaning, meaning here, form */
  function w(form, job, lemma, g, en, f, extra) {
    var o = { w: form, r: job, lemma: lemma, g: g, en: en, f: f };
    if (extra) { for (var k in extra) { o[k] = extra[k]; } }
    return o;
  }
  /** a question: number, words, right tiles [[t, w]], the translation, its other orders, decoys [[t, w, k, say]],
      order [k, say], clues, why */
  function q(n, words, tiles, translation, also, decoys, order, clues, why) {
    var o = { id: "c15-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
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
      w("Trēs", "nom", "trēs", "three", "three", "nom. pl."),
      w("ex", null, "ex", "out of, from", "of", "preposition"),
      w("fīliīs", "abl", "fīlius", "son", "the sons", "abl. pl."),
      w("rosās", "acc", "rosa", "rose", "roses", "acc. pl."),
      w("habent", "verb", "habeō", "have, hold", "(they) have", "3rd pl. pres.", { after: "." })],
      [["three", 0], ["of the sons", [1, 2]], ["have", 4], ["roses", 3]],
      "Three of the sons have roses.",
      null,
      [["third", 0, "meaning", "<i>Trēs</i> counts: three. “Third”, a place in a row, would be <i>tertius</i>."],
       ["of the son", [1, 2], "noun-number", "<i>Fīliīs</i> ends in <b>-īs</b>: more than one. One son would be <i>ex fīliō</i>."],
       ["had", 4, "tense", "<i>Habent</i> is now: have. “Had” would be <i>habuērunt</i>."]],
      ["order", "Start with the doers, <i>trēs ex fīliīs</i>, then the verb. Then what they have."],
      [{ say: "Look at the verb: <i>habent</i>. Now, or done?", eliminates: "tense" },
       { say: "<i>Trēs</i> counts. Three, or third? And after <i>ex</i>, <i>fīliīs</i> ends in <b>-īs</b>." }],
      "After a counting word like <i>trēs</i>, “of” is <i>ex</i> with the ablative: <i>trēs ex fīliīs</i>, three of the sons."),

    q(2, [
      w("Nauta", "nom", "nauta", "sailor", "the sailor", "nom. sg."),
      w("tertiā", "abl", "tertius", "third", "third", "abl. sg.", { of: 2 }),
      w("hōrā", "abl", "hōra", "hour, time", "at the hour", "abl. sg."),
      w("cēnat", "verb", "cēnō", "dine", "dines", "3rd sg. pres.", { after: "." })],
      [["the sailor", 0], ["dines", 3], ["at the third hour", [1, 2]]],
      "The sailor dines at the third hour.",
      ["At the third hour the sailor dines."],
      [["for the third hour", [1, 2], "preposition", "<i>Hōrā</i> with no preposition says when: at the third hour. “For” says how long."],
       ["the sailors", 0, "number", "<i>Nauta</i> and <i>cēnat</i> are one. More would be <i>nautae cēnant</i>."],
       ["will dine", 3, "tense", "<i>Cēnat</i> is now: dines. “Will dine” would be <i>cēnābit</i>."]],
      ["order", "Start with the doer, <i>nauta</i>, then the verb. Then when: at the third hour."],
      [{ say: "Look at the verb: <i>cēnat</i>. One sailor, or more?", eliminates: "number" },
       { say: "<i>Hōrā</i> has no preposition. Does it say when, or how long?" }],
      "A time word in the ablative with no preposition says when: <i>tertiā hōrā</i>, at the third hour."),

    q(3, [
      w("Mīlle", "nom", "mīlle", "a thousand", "a thousand", "nom. pl.", { of: 1 }),
      w("cīvēs", "nom", "cīvis", "citizen", "citizens", "nom. pl."),
      w("bellum", "acc", "bellum", "war", "war", "acc. sg."),
      w("timent", "verb", "timeō", "fear, be afraid (of)", "(they) fear", "3rd pl. pres.", { after: "." })],
      [["a thousand citizens", [0, 1]], ["fear", 3], ["war", 2]],
      "A thousand citizens fear war.",
      null,
      [["thousands of citizens", [0, 1], "noun-number", "<i>Mīlle</i> is one thousand. Thousands would be <i>mīlia</i> with <i>cīvium</i>."],
       ["frighten", 3, "meaning", "<i>Timent</i>: they fear. The citizens are afraid; war is what they fear."],
       ["wars", 2, "noun-number", "<i>Bellum</i> ends in <b>-um</b>: one war. More would be <i>bella</i>."]],
      ["who-whom", "<i>Cīvēs</i> do the fearing; <i>bellum</i> is what they fear."],
      [{ say: "Look at the verb: <i>timent</i>. Who is afraid here, the citizens or the war?", eliminates: "meaning" },
       { say: "<i>Mīlle</i> has one form. One thousand, or thousands?" }],
      "<i>Mīlle</i> stands beside its noun in the noun’s case: <i>mīlle cīvēs</i>, a thousand citizens."),

    q(4, [
      w("Tria", "nom", "trēs", "three", "three", "nom. pl.", { of: 1 }),
      w("mīlia", "nom", "mīlia", "thousands", "thousand", "nom. pl."),
      w("puerōrum", "gen", "puer", "boy", "boys", "gen. pl."),
      w("rēgem", "acc", "rēx", "king", "the king", "acc. sg."),
      w("vīdērunt", "verb", "videō", "see", "(they) saw", "3rd pl. perf.", { after: "." })],
      [["three", 0], ["thousand", 1], ["boys", 2], ["saw", 4], ["the king", 3]],
      "Three thousand boys saw the king.",
      null,
      [["see", 4, "tense", "<i>Vīdērunt</i> is from <i>vīdī</i>: done, saw. “See” would be <i>vident</i>."],
       ["third", 0, "meaning", "<i>Tria</i> counts: three. “Third” would be <i>tertia</i>."],
       ["of boys", 2, "preposition", "<i>Puerōrum</i> is the genitive after <i>mīlia</i>, but English says three thousand boys."]],
      ["order", "Start with the doers, <i>tria mīlia puerōrum</i>, then the verb and whom they saw."],
      [{ say: "Look at the verb: <i>vīdērunt</i> has a long ī, from <i>vīdī</i>. Now, or done?", eliminates: "tense" },
       { say: "<i>Tria mīlia</i>: three, or third? Does English need “of” before boys?" }],
      "<i>Mīlia</i> takes the genitive: <i>tria mīlia puerōrum</i>, three thousand boys. English has no “of” here."),

    q(5, [
      w("Satis", null, "satis", "enough", "enough", "adverb"),
      w("pecūniae", "gen", "pecūnia", "money", "money", "gen. sg."),
      w("nōn", null, "nōn", "not", "not", "adverb"),
      w("habēmus", "verb", "habeō", "have, hold", "(we) have", "1st pl. pres.", { after: "." })],
      [["we do not have", [2, 3]], ["enough", 0], ["money", 1]],
      "We do not have enough money.",
      null,
      [["of money", 1, "preposition", "Here <i>pecūniae</i> is the genitive, after <i>satis</i>, but English says it with no “of”: enough money."],
       ["you (pl.) do not have", [2, 3], "number", "<i>Habēmus</i> ends in <b>-mus</b>: we. “You (pl.)” would be <i>habētis</i>."],
       ["we did not have", [2, 3], "tense", "<i>Habēmus</i> is now. “Did not have” would be <i>nōn habuimus</i>."]],
      ["order", "Start with the verb, <i>nōn habēmus</i>: we do not have. Then what: enough money."],
      [{ say: "Look at the verb: <i>habēmus</i> ends in <b>-mus</b>. Who?", eliminates: "number" },
       { say: "After <i>satis</i>, <i>pecūniae</i> is the genitive. Does English need “of” after enough?" }],
      "After <i>satis</i> the genitive says of what: <i>satis pecūniae</i>, enough money, with no “of” in English."),

    q(6, [
      w("Pars", "nom", "pars", "part, share", "part", "nom. sg."),
      w("populī", "gen", "populus", "the people, a nation", "of the people", "gen. sg."),
      w("rēgem", "acc", "rēx", "king", "the king", "acc. sg."),
      w("timēbat", "verb", "timeō", "fear, be afraid (of)", "used to fear", "3rd sg. impf.", { after: "." })],
      [["part", 0], ["of the people", 1], ["used to fear", 3], ["the king", 2]],
      "Part of the people used to fear the king.",
      null,
      [["will fear", 3, "tense", "<i>Timēbat</i> has <b>-bā-</b>: used to fear. “Will fear” would be <i>timēbit</i>."],
       ["the whole", 0, "meaning", "<i>Pars</i> is a part, a share. The whole would be <i>tōtus</i>."],
       ["the kings", 2, "noun-number", "<i>Rēgem</i> ends in <b>-em</b>: one king. More would be <i>rēgēs</i>."]],
      ["who-whom", "<i>Pars</i> does the fearing, and <i>populī</i> says of whom. <i>Rēgem</i>, with <b>-em</b>, is the one feared."],
      [{ say: "Look at the verb: <i>timēbat</i> has <b>-bā-</b>. Past, or later?", eliminates: "tense" },
       { say: "<i>Pars</i>: a part, or the whole? And <i>populī</i> says of whom." }],
      "After <i>pars</i> the genitive says of what: <i>pars populī</i>, part of the people."),

    q(7, [
      w("Puella", "nom", "puella", "girl", "the girl", "nom. sg."),
      w("librum", "acc", "liber", "book", "the book", "acc. sg."),
      w("frātrī", "dat", "frāter", "brother", "to the brother", "dat. sg."),
      w("commīsit", "verb", "committō", "entrust, commit", "entrusted", "3rd sg. perf.", { after: "." })],
      [["the girl", 0], ["entrusted", 3], ["the book", 1], ["to the brother", 2]],
      "The girl entrusted the book to the brother.",
      null,
      [["sent", 3, "meaning", "<i>Commīsit</i> is from <i>committō</i>: entrusted, gave into his care. “Sent” would be <i>mīsit</i>."],
       ["of the brother", 2, "to-whom", "<i>Frātrī</i> ends in <b>-ī</b>: the dative, to the brother. Of the brother would be <i>frātris</i>."],
       ["entrusts", 3, "tense", "<i>Commīsit</i> is from <i>commīsī</i>: done. “Entrusts” would be <i>committit</i>."]],
      ["order", "Start with the doer, <i>puella</i>, then the verb and what she entrusted. Then to whom."],
      [{ say: "Look at the verb: <i>commīsit</i> is new. Did she send the book, or entrust it?", eliminates: "meaning" },
       { say: "<i>Frātrī</i> ends in <b>-ī</b>. Whose, or to whom?" }],
      "<i>Committō</i> takes a thing in the accusative, <i>librum</i>, and a person in the dative, <i>frātrī</i>."),

    q(8, [
      w("Itaque", null, "itaque", "and so, therefore", "and so", "adverb"),
      w("fīlia", "nom", "fīlia", "daughter", "the daughter", "nom. sg."),
      w("bonam", "acc", "bonus", "good", "good", "acc. sg.", { of: 3 }),
      w("memoriam", "acc", "memoria", "memory, recollection", "a memory", "acc. sg."),
      w("habet", "verb", "habeō", "have, hold", "has", "3rd sg. pres.", { after: "." })],
      [["and so", 0], ["the daughter", 1], ["has", 4], ["a good memory", [2, 3]]],
      "And so the daughter has a good memory.",
      null,
      [["had", 4, "tense", "<i>Habet</i> is now: has. “Had” would be <i>habuit</i>."],
       ["good memories", [2, 3], "noun-number", "<i>Memoriam</i> ends in <b>-am</b>: one memory. More would be <i>memoriās</i>."],
       ["a good reputation", [2, 3], "meaning", "<i>Memoriam</i> is from <i>memoria</i>, memory. A reputation is <i>fāma</i>."]],
      ["order", "<i>Itaque</i> comes first: and so. Then the doer, <i>fīlia</i>, the verb and what she has."],
      [{ say: "Look at the verb: <i>habet</i>. Now, or done?", eliminates: "tense" },
       { say: "<i>Memoriam</i> ends in <b>-am</b>: one, or more? Memory, or reputation?" }],
      "<i>Itaque</i>, and so, comes first. <i>Bonam</i> has <i>memoriam</i>’s gender, number and case: a good memory."),

    q(9, [
      w("Paucīs", "abl", "paucī", "few, a few", "a few", "abl. pl.", { of: 1 }),
      w("hōrīs", "abl", "hōra", "hour, time", "within hours", "abl. pl."),
      w("librum", "acc", "liber", "book", "the book", "acc. sg."),
      w("scrībēmus", "verb", "scrībō", "write", "(we) will write", "1st pl. fut.", { after: "." })],
      [["we will write", 3], ["the book", 2], ["within a few hours", [0, 1]]],
      "We will write the book within a few hours.",
      ["Within a few hours we will write the book."],
      [["for a few hours", [0, 1], "preposition", "<i>Paucīs hōrīs</i> has no preposition: it says when, within a few hours. “For” says how long."],
       ["we wrote", 3, "tense", "In <i>scrībō</i>’s family <b>-ēmus</b> says later: will write. “Wrote” would be <i>scrīpsimus</i>."],
       ["the books", 2, "noun-number", "<i>Librum</i> ends in <b>-um</b>: one book. More would be <i>librōs</i>."]],
      ["order", "Start with the verb, <i>scrībēmus</i>, and what. The time, <i>paucīs hōrīs</i>, can stand first or last."],
      [{ say: "Look at the verb: <i>scrībēmus</i>, from <i>scrībō</i>, has <b>-ē-</b>. Now, or later?", eliminates: "tense" },
       { say: "<i>Hōrīs</i> has no preposition. When, or how long?" }],
      "A time word in the ablative says when, here within what time: <i>paucīs hōrīs</i>, within a few hours."),

    q(10, [
      w("Agricola", "nom", "agricola", "farmer", "the farmer", "nom. sg."),
      w("miser", "nom", "miser", "wretched, miserable", "miserable", "nom. sg.", { of: 0 }),
      w("rosās", "acc", "rosa", "rose", "the roses", "acc. pl."),
      w("iēcit", "verb", "iaciō", "throw, hurl", "threw", "3rd sg. perf.", { after: "." })],
      [["the miserable farmer", [0, 1]], ["threw", 3], ["the roses", 2]],
      "The miserable farmer threw the roses.",
      null,
      [["throws", 3, "tense", "<i>Iēcit</i> is from <i>iēcī</i>: done, threw. “Throws” would be <i>iacit</i>."],
       ["threw out", 3, "meaning", "<i>Iēcit</i> is from <i>iaciō</i>: threw. “Threw out” would be <i>ēiēcit</i>, from <i>ēiciō</i>."],
       ["the rose", 2, "noun-number", "<i>Rosās</i> ends in <b>-ās</b>: more than one. One rose would be <i>rosam</i>."]],
      ["order", "Start with the doer, <i>agricola miser</i>, then the verb. Then what he threw."],
      [{ say: "Look at the verb: <i>iēcit</i> has a long ē, from <i>iēcī</i>. Now, or done?", eliminates: "tense" },
       { say: "<i>Iēcit</i> or <i>ēiēcit</i>: threw, or threw out?" }],
      "<i>Iaciō</i> goes like <i>capiō</i>; its perfect is <i>iēcī</i>: <i>iēcit</i>, he threw. <i>Miser</i> keeps its e: <i>miserī</i>."),

    q(11, [
      w("Nautae", "nom", "nauta", "sailor", "the sailors", "nom. pl."),
      w("inter", null, "inter", "between, among", "between", "preposition"),
      w("duās", "acc", "duo", "two", "two", "acc. pl.", { of: 3 }),
      w("urbēs", "acc", "urbs", "city", "cities", "acc. pl."),
      w("errābant", "verb", "errō", "wander; err, go astray", "(they) were wandering", "3rd pl. impf.", { after: "." })],
      [["the sailors", 0], ["were wandering", 4], ["between two cities", [1, 2, 3]]],
      "The sailors were wandering between two cities.",
      null,
      [["with two cities", [1, 2, 3], "preposition", "<i>Inter</i> is between or among. “With” would be <i>cum</i>."],
       ["the sailor", 0, "number", "<i>Nautae</i> and <i>errābant</i> are more than one. One would be <i>nauta errābat</i>."],
       ["will wander", 4, "tense", "<i>Errābant</i> has <b>-bā-</b>: were wandering. “Will wander” would be <i>errābunt</i>."]],
      ["order", "Start with the doers, <i>nautae</i>, then the verb. Then where: between two cities."],
      [{ say: "Look at the verb: <i>errābant</i> has <b>-bā-</b>. Past, or later?", eliminates: "tense" },
       { say: "<i>Inter</i> takes the accusative. With, or between?" }],
      "<i>Inter</i> takes the accusative: <i>inter duās urbēs</i>. <i>Duās</i> agrees with <i>urbēs</i>: feminine."),

    q(12, [
      w("Tertius", "nom", "tertius", "third", "third", "nom. sg.", { of: 1 }),
      w("puer", "nom", "puer", "boy", "the boy", "nom. sg."),
      w("quīnque", "acc", "quīnque", "five", "five", "acc. pl.", { of: 3 }),
      w("librōs", "acc", "liber", "book", "books", "acc. pl."),
      w("habēbat", "verb", "habeō", "have, hold", "used to have", "3rd sg. impf.", { after: "." })],
      [["the third boy", [0, 1]], ["used to have", 4], ["five books", [2, 3]]],
      "The third boy used to have five books.",
      null,
      [["the three boys", [0, 1], "meaning", "<i>Tertius</i> is third, a place in a row. Three boys would be <i>trēs puerī</i>."],
       ["ten books", [2, 3], "meaning", "<i>Quīnque</i> is five. Ten would be <i>decem</i>."],
       ["will have", 4, "tense", "<i>Habēbat</i> has <b>-bā-</b>: used to have. “Will have” would be <i>habēbit</i>."]],
      ["order", "Start with the doer, <i>tertius puer</i>, then the verb. Then what he used to have."],
      [{ say: "Look at the verb: <i>habēbat</i> has <b>-bā-</b>. Past, or later?", eliminates: "tense" },
       { say: "<i>Tertius</i>: three, or third?" }],
      "<i>Tertius</i> goes like <i>magnus</i> and agrees with <i>puer</i>. <i>Quīnque</i> has one form beside any case.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["15t"] = {
    chapter: 15, grade: 7,
    method: [
      { title: "Read the verb", text: "Its ending tells who: timet he / she / it, timent they. Then find the object and whose it is." },
      { title: "Find the jobs", text: "trēs ex fīliīs, three of the sons; pars populī, part of the people. ūnus, duo and trēs change to fit their noun." },
      { title: "Say it in English", text: "A time word in the ablative, alone, says when: tertiā hōrā, at the third hour. satis pecūniae, enough money." }
    ],
    files: [{
      id: "c15-say", n: 10, title: "Say It in English",
      blurb: "Read the Latin and build the English: three of the sons.",
      briefing: [
        { mood: "wave", say: "A sentence in Latin, and English words to build it with. Some of the words are traps. Your class’s “you all” is my “you (pl.)”." },
        { mood: "point", show: "recap", say: "My method: the verb first, to find the subject, then the job of every other word." },
        { mood: "think", say: "Chapter 15 brings numbers. <i>Trēs</i> is three, <i>tertius</i> third. After a counting word like <i>trēs</i>, “of” is <i>ex</i> with the ablative." },
        { mood: "think", say: "A time word in the ablative, alone, says when: <i>tertiā hōrā</i>, at the third hour. After <i>satis</i>, English often has no “of”." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "abl", text: "trēs ex fīliīs, three of the sons; tertiā hōrā, at the third hour." },
        { k: "gen", text: "pars populī, part of the people; satis pecūniae, enough money." },
        { k: "nom", text: "mīlle cīvēs, a thousand citizens; tria mīlia puerōrum, three thousand boys." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
