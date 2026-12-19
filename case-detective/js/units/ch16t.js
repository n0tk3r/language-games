/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 16 (7th grade, Latin IB), add-on "16t" (2.19).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["16t"] and has no other effect. The game loads it with the
 * files of chapter 16 (chapter 16's entry in js/courses.js names it in more) and adds its file after them: the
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
 *                wrong; k is the slip (number, noun-number, substantive, meaning, preposition, tense,
 *                lookalike), say is what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in a wrong order (who-whom
 *                or order)
 * Each word has its dictionary meaning g (shown on a tap before the answer, so it never tells a form), its
 * meaning in this sentence en and its form f (both shown after the answer). A describing word has of, the
 * index of its noun in words; with a form of sum its job is "pred". An adjective like fortis agrees with its
 * noun in gender, number and case, and its endings need not look like the noun's (rēgum fortium). Alone,
 * omnēs is people (everyone) and omnia things (everything); omnis with one noun is "every" here. In this
 * chapter quam before an adjective is "how".
 *
 * CD_MORE["16t"] = {
 *   chapter: 16, grade: 7,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c16-say  Say It in English: read the Latin as in the homework and build the English from word tiles;
 *              adjectives like fortis (fortis, forte, fortium, potentī, ingēns, ācrēs) with nouns of every
 *              declension, with sum and alone (omnēs, omnia), omnis "every", quam "how", iūcundus and longus
 *              like magnus; senex, mēns, aetās, clēmentia; regō (regit).
 *   ]
 * }
 *
 * Words: chapters 1 to 16 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter. Forms: the present, imperfect and future, and the perfect of the verbs met so far; the first,
 * second and third declensions, the i-stems, the adjectives of the third declension.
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
    var o = { id: "c16-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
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
      w("Senex", "nom", "senex", "old man", "the old man", "nom. sg."),
      w("librum", "acc", "liber", "book", "a book", "acc. sg."),
      w("longum", "acc", "longus", "long", "long", "acc. sg.", { of: 1 }),
      w("scrībēbat", "verb", "scrībō", "write, compose", "was writing", "3rd sg. impf.", { after: "." })],
      [["the old man", 0], ["was writing", 3], ["a long book", [1, 2]]],
      "The old man was writing a long book.",
      null,
      [["old age", 0, "meaning", "<i>Senex</i> is a person, the old man who was writing. Old age is a time of life."],
       ["a short book", [1, 2], "meaning", "<i>Longum</i> is a form of <i>longus</i>: long. Short would be <i>brevem</i>."],
       ["will write", 3, "tense", "<i>Scrībēbat</i> has <b>-bā-</b>: was writing. “Will write” would be <i>scrībet</i>."]],
      ["order", "Start with the doer, <i>senex</i>, then the verb. Then what he was writing."],
      [{ say: "Look at the verb: <i>scrībēbat</i> has <b>-bā-</b>. Past, or later?", eliminates: "tense" },
       { say: "<i>Senex</i> is a person. And <i>longum</i>: long, or short?" }],
      "<i>Senex</i> is a noun here: the old man. <i>Longum</i> goes like <i>magnus</i> and agrees with <i>librum</i>."),

    q(2, [
      w("Mentēs", "nom", "mēns", "mind, thought, intention", "the minds", "nom. pl."),
      w("discipulōrum", "gen", "discipulus", "student, pupil", "of the students", "gen. pl."),
      w("ācrēs", "pred", "ācer", "sharp, keen, eager", "keen", "nom. pl.", { of: 0 }),
      w("sunt", "verb", "sum", "be", "(they) are", "3rd pl. pres.", { after: "." })],
      [["the minds", 0], ["of the students", 1], ["are", 3], ["keen", 2]],
      "The minds of the students are keen.",
      null,
      [["fierce", 2, "meaning", "<i>Ācrēs</i> describes minds here: keen. “Fierce” is for a war or a storm."],
       ["of the student", 1, "noun-number", "<i>Discipulōrum</i> is the genitive plural: of the students, more than one."],
       ["is", 3, "number", "<i>Sunt</i> is “are”: the minds are more than one. One mind would be <i>mēns est</i>."]],
      ["order", "Start with the subject, <i>mentēs discipulōrum</i>, then the verb. Then what they are."],
      [{ say: "Look at the verb: <i>sunt</i>. One, or more?", eliminates: "number" },
       { say: "<i>Ācrēs</i> describes minds. Keen, or fierce?" }],
      "<i>Ācrēs</i> agrees with <i>mentēs</i>: feminine, more than one, the subject form. With <i>sunt</i> it says what the minds are."),

    q(3, [
      w("Puerī", "nom", "puer", "boy", "the boys", "nom. pl."),
      w("mare", "acc", "mare", "sea", "the sea", "acc. sg."),
      w("ingēns", "acc", "ingēns", "huge", "huge", "acc. sg.", { of: 1 }),
      w("timēbant", "verb", "timeō", "fear, be afraid (of)", "(they) used to fear", "3rd pl. impf.", { after: "." })],
      [["the boys", 0], ["used to fear", 3], ["the huge sea", [1, 2]]],
      "The boys used to fear the huge sea.",
      null,
      [["the powerful sea", [1, 2], "meaning", "<i>Ingēns</i> is huge. Powerful would be <i>potēns</i>."],
       ["the boy", 0, "number", "<i>Puerī</i> and <i>timēbant</i> are more than one. One boy would be <i>puer timēbat</i>."],
       ["will fear", 3, "tense", "<i>Timēbant</i> has <b>-bā-</b>: used to fear. “Will fear” would be <i>timēbunt</i>."]],
      ["who-whom", "<i>Puerī</i> are the ones afraid; <i>mare</i> is what they used to fear."],
      [{ say: "Look at the verb: <i>timēbant</i> has <b>-bā-</b>. Past, or later?", eliminates: "tense" },
       { say: "<i>Ingēns</i> stands beside <i>mare</i>. Huge, or powerful?" }],
      "<i>Ingēns</i> has one subject form in the singular, and the neuter’s object form is the same: <i>mare ingēns</i>."),

    q(4, [
      w("Rēgīna", "nom", "rēgīna", "queen", "the queen", "nom. sg."),
      w("fortis", "nom", "fortis", "strong, brave", "brave", "nom. sg.", { of: 0 }),
      w("terram", "acc", "terra", "earth, ground, land", "the land", "acc. sg."),
      w("regit", "verb", "regō", "rule, guide, direct", "rules", "3rd sg. pres.", { after: "." })],
      [["the brave queen", [0, 1]], ["rules", 3], ["the land", 2]],
      "The brave queen rules the land.",
      null,
      [["of the king", 3, "lookalike", "<i>Regit</i> is a verb: she rules. <i>Rēgis</i>, with a long ē, is “of the king”."],
       ["the brave queens", [0, 1], "number", "<i>Rēgīna</i> and <i>regit</i> are one. More would be <i>rēgīnae fortēs</i>."],
       ["the lands", 2, "noun-number", "<i>Terram</i> is one land, the object form. Lands would be <i>terrās</i>."]],
      ["who-whom", "<i>Rēgīna</i> does the ruling; <i>terram</i> is what she rules."],
      [{ say: "Look at the last word: <i>regit</i>, with a short e. A verb, or a noun?", eliminates: "lookalike" },
       { say: "<i>Rēgīna</i> and <i>regit</i>: one, or more?" }],
      "<i>Regit</i>, from <i>regō</i>, is “he / she / it rules”. <i>Fortis</i> agrees with <i>rēgīna</i>: feminine, one, the subject form."),

    q(5, [
      w("Clēmentia", "nom", "clēmentia", "mildness, gentleness, mercy", "the mercy", "nom. sg."),
      w("rēgis", "gen", "rēx", "king", "of the king", "gen. sg."),
      w("omnēs", "acc", "omnis", "every, all", "everyone", "acc. pl."),
      w("servat", "verb", "servō", "preserve, save, keep, guard", "saves", "3rd sg. pres.", { after: "." })],
      [["the mercy", 0], ["of the king", 1], ["saves", 3], ["everyone", 2]],
      "The mercy of the king saves everyone.",
      null,
      [["everything", 2, "substantive", "<i>Omnēs</i> alone is people: everyone. Everything would be <i>omnia</i>."],
       ["of the kings", 1, "noun-number", "<i>Rēgis</i> is one king: of the king. Of the kings would be <i>rēgum</i>."],
       ["saved", 3, "tense", "<i>Servat</i> is now: saves. “Saved” would be <i>servāvit</i>."]],
      ["who-whom", "<i>Clēmentia</i> does the saving; <i>omnēs</i> are the ones it saves."],
      [{ say: "Look at the verb: <i>servat</i>. Now, or done?", eliminates: "tense" },
       { say: "<i>Omnēs</i> stands alone here. People, or things?" }],
      "Alone, <i>omnēs</i> is people: everyone. <i>Omnia</i> alone would be things: everything."),

    q(6, [
      w("Magistrī", "nom", "magister", "teacher", "teachers", "nom. pl."),
      w("nostrī", "nom", "noster", "our, ours", "our", "nom. pl.", { of: 0 }),
      w("omnia", "acc", "omnis", "every, all", "everything", "acc. pl."),
      w("docent", "verb", "doceō", "teach", "(they) teach", "3rd pl. pres.", { after: "." })],
      [["our teachers", [0, 1]], ["teach", 3], ["everything", 2]],
      "Our teachers teach everything.",
      null,
      [["everyone", 2, "substantive", "<i>Omnia</i> alone is things: everything. Everyone would be <i>omnēs</i>."],
       ["our teacher", [0, 1], "number", "<i>Docent</i> says they: more than one teacher. One would be <i>magister noster docet</i>."],
       ["taught", 3, "tense", "<i>Docent</i> is now: teach. “Taught” would be <i>docuērunt</i>."]],
      ["who-whom", "<i>Magistrī</i> do the teaching; <i>omnia</i> is what they teach."],
      [{ say: "Look at the verb: <i>docent</i>. Now, or done?", eliminates: "tense" },
       { say: "<i>Omnia</i> stands alone. People, or things?" }],
      "Alone, <i>omnia</i> is things: everything; <i>omnēs</i> alone is people. <i>Nostrī</i> agrees with <i>magistrī</i>."),

    q(7, [
      w("Omnis", "nom", "omnis", "every, all", "every", "nom. sg.", { of: 1 }),
      w("aetās", "nom", "aetās", "period of life, life, age", "age", "nom. sg."),
      w("dōna", "acc", "dōnum", "gift, present", "gifts", "acc. pl."),
      w("habet", "verb", "habeō", "have, hold", "has", "3rd sg. pres.", { after: "." })],
      [["every age", [0, 1]], ["has", 3], ["gifts", 2]],
      "Every age has gifts.",
      null,
      [["all ages", [0, 1], "noun-number", "<i>Omnis aetās</i> is one: every age. All ages would be <i>omnēs aetātēs</i>."],
       ["a gift", 2, "noun-number", "<i>Dōna</i> is a neuter of more than one: gifts. One gift would be <i>dōnum</i>."],
       ["had", 3, "tense", "<i>Habet</i> is now: has. “Had” would be <i>habuit</i>."]],
      ["order", "Start with the subject, <i>omnis aetās</i>, then the verb. Then what it has."],
      [{ say: "Look at the verb: <i>habet</i>. Now, or done?", eliminates: "tense" },
       { say: "<i>Omnis aetās</i>: one age, or more?" }],
      "Here <i>omnis</i> stands with one noun, so it is “every”: <i>omnis aetās</i>, every age. Several would be <i>omnēs</i>, all."),

    q(8, [
      w("Quam", null, "quam", "how", "how", "adverb"),
      w("dulce", "pred", "dulcis", "sweet; pleasant, agreeable", "sweet", "nom. sg.", { of: 3 }),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres."),
      w("carmen", "nom", "carmen", "song, poem", "the song", "nom. sg.", { after: "!" })],
      [["how", 0], ["sweet", 1], ["the song", 3], ["is", 2]],
      "How sweet the song is!",
      ["How sweet is the song!"],
      [["the songs", 3, "noun-number", "<i>Carmen</i> is one song, and <i>est</i> is “is”. Songs would be <i>carmina</i>."],
       ["was", 2, "tense", "<i>Est</i> is now: is. “Was” would be <i>erat</i>."],
       ["easy", 1, "meaning", "<i>Dulce</i> is a form of <i>dulcis</i>: sweet. Easy would be <i>facile</i>."]],
      ["order", "Start with <i>quam</i>, how, and <i>dulce</i>. Then the song and the verb."],
      [{ say: "Look at the verb: <i>est</i>. Now, or before?", eliminates: "tense" },
       { say: "<i>Carmen</i>: one song, or more? And <i>dulce</i>: sweet, or easy?" }],
      "In this chapter <i>quam</i> before an adjective is “how”: <i>quam dulce</i>, how sweet. <i>Dulce</i> agrees with <i>carmen</i>, a neuter."),

    q(9, [
      w("Cīvēs", "nom", "cīvis", "citizen", "the citizens", "nom. pl."),
      w("glōriam", "acc", "glōria", "fame, glory", "the glory", "acc. sg."),
      w("rēgum", "gen", "rēx", "king", "of the kings", "gen. pl."),
      w("fortium", "gen", "fortis", "strong, brave", "brave", "gen. pl.", { of: 2 }),
      w("laudant", "verb", "laudō", "praise", "(they) praise", "3rd pl. pres.", { after: "." })],
      [["the citizens", 0], ["praise", 4], ["the glory", 1], ["of the brave kings", [2, 3]]],
      "The citizens praise the glory of the brave kings.",
      null,
      [["of the brave king", [2, 3], "noun-number", "<i>Rēgum fortium</i> is more than one: of the brave kings. One would be <i>rēgis fortis</i>."],
       ["the citizen", 0, "number", "<i>Laudant</i> says they: more than one citizen. One would be <i>cīvis laudat</i>."],
       ["will praise", 4, "tense", "<i>Laudant</i> is now: praise. “Will praise” would be <i>laudābunt</i>."]],
      ["order", "Start with the doers, <i>cīvēs</i>, then the verb. Then the glory, and whose it is."],
      [{ say: "Look at the verb: <i>laudant</i>. Now, or later?", eliminates: "tense" },
       { say: "<i>Rēgum</i> ends in <b>-um</b>, <i>fortium</i> in <b>-ium</b>. One king, or more?" }],
      "Adjectives like <i>fortis</i> have <b>-ium</b> in the genitive plural: <i>rēgum fortium</i>, of the brave kings. The endings need not rhyme."),

    q(10, [
      w("Poēta", "nom", "poēta", "poet", "the poet", "nom. sg."),
      w("in", null, "in", "in, on", "in", "preposition"),
      w("urbe", "abl", "urbs", "city", "the city", "abl. sg."),
      w("potentī", "abl", "potēns", "able, powerful, mighty, strong", "powerful", "abl. sg.", { of: 2 }),
      w("vīvēbat", "verb", "vīvō", "live", "used to live", "3rd sg. impf.", { after: "." })],
      [["the poet", 0], ["used to live", 4], ["in a powerful city", [1, 2, 3]]],
      "The poet used to live in a powerful city.",
      null,
      [["in a huge city", [1, 2, 3], "meaning", "<i>Potentī</i> is a form of <i>potēns</i>: powerful. Huge would be <i>ingentī</i>."],
       ["the poets", 0, "number", "<i>Poēta</i> and <i>vīvēbat</i> are one. More would be <i>poētae vīvēbant</i>."],
       ["will live", 4, "tense", "<i>Vīvēbat</i> has <b>-bā-</b>: used to live. “Will live” would be <i>vīvet</i>."]],
      ["order", "Start with the doer, <i>poēta</i>, then the verb. Then where he used to live."],
      [{ say: "Look at the verb: <i>vīvēbat</i> has <b>-bā-</b>. Past, or later?", eliminates: "tense" },
       { say: "<i>Potentī</i> is a form of <i>potēns</i>. Powerful, or huge?" }],
      "Adjectives like <i>fortis</i> have <b>-ī</b> in the ablative singular: <i>in urbe potentī</i>. Here the noun has <b>-e</b>, the adjective <b>-ī</b>."),

    q(11, [
      w("Frāter", "nom", "frāter", "brother", "brother", "nom. sg."),
      w("meus", "nom", "meus", "my", "my", "nom. sg.", { of: 0 }),
      w("corpus", "acc", "corpus", "body", "a body", "acc. sg."),
      w("forte", "acc", "fortis", "strong, brave", "strong", "acc. sg.", { of: 2 }),
      w("habet", "verb", "habeō", "have, hold", "has", "3rd sg. pres.", { after: "." })],
      [["my brother", [0, 1]], ["has", 4], ["a strong body", [2, 3]]],
      "My brother has a strong body.",
      null,
      [["my brothers", [0, 1], "number", "<i>Frāter</i> and <i>habet</i> are one. More would be <i>frātrēs meī habent</i>."],
       ["strong bodies", [2, 3], "noun-number", "<i>Corpus forte</i> is one body. More would be <i>corpora fortia</i>."],
       ["had", 4, "tense", "<i>Habet</i> is now: has. “Had” would be <i>habuit</i>."]],
      ["order", "Start with the doer, <i>frāter meus</i>, then the verb. Then what he has."],
      [{ say: "Look at the verb: <i>habet</i>. Now, or done?", eliminates: "tense" },
       { say: "<i>Corpus forte</i>: one body, or more?" }],
      "<i>Forte</i> is the neuter’s subject or object form; here it describes <i>corpus</i>, the object. Of a thing, <i>fortis</i> is strong."),

    q(12, [
      w("Verba", "nom", "verbum", "word", "the words", "nom. pl."),
      w("patris", "gen", "pater", "father", "of the father", "gen. sg."),
      w("iūcunda", "pred", "iūcundus", "pleasant, delightful", "pleasant", "nom. pl.", { of: 0 }),
      w("sunt", "verb", "sum", "be", "(they) are", "3rd pl. pres.", { after: "." })],
      [["the words", 0], ["of the father", 1], ["are", 3], ["pleasant", 2]],
      "The words of the father are pleasant.",
      null,
      [["of the fathers", 1, "noun-number", "<i>Patris</i> is one father: of the father. Of the fathers would be <i>patrum</i>."],
       ["the word", 0, "noun-number", "<i>Verba</i> is a neuter of more than one: words. One word would be <i>verbum</i>."],
       ["were", 3, "tense", "<i>Sunt</i> is now: are. “Were” would be <i>erant</i>."]],
      ["order", "Start with the subject, <i>verba patris</i>, then the verb. Then what they are."],
      [{ say: "Look at the verb: <i>sunt</i>. Now, or before?", eliminates: "tense" },
       { say: "<i>Patris</i>: one father, or more? And <i>verba</i>: one word, or more?" }],
      "<i>Iūcunda</i> goes like <i>magna</i> and agrees with <i>verba</i>: neuter, more than one. With <i>sunt</i> it says what the words are.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["16t"] = {
    chapter: 16, grade: 7,
    method: [
      { title: "Read the verb", text: "Its ending tells who: regit he / she / it, docent they. Then find the object and whose it is." },
      { title: "Find the jobs", text: "An adjective agrees with its noun: rēgīna fortis, corpus forte, rēgum fortium. Alone, omnēs is everyone." },
      { title: "Say it in English", text: "Here omnis with one noun is every: omnis aetās, every age. In this chapter quam before an adjective is how." }
    ],
    files: [{
      id: "c16-say", n: 9, title: "Say It in English",
      blurb: "Read the Latin and build the English: the brave queen.",
      briefing: [
        { mood: "wave", say: "A sentence in Latin, and English words to build it with. Some of the words are traps. Your class’s “you all” is my “you (pl.)”." },
        { mood: "point", show: "recap", say: "My method: the verb first, to find the subject, then the job of every other word." },
        { mood: "think", say: "Chapter 16 brings adjectives like <i>fortis</i>. Each agrees with its noun in gender, number and case, and the endings need not rhyme." },
        { mood: "think", say: "Alone, <i>omnēs</i> is everyone and <i>omnia</i> everything. In this chapter <i>quam</i> before an adjective is “how”." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "nom", text: "rēgīna fortis, the brave queen; omnis aetās, every age." },
        { k: "gen", text: "rēgum fortium, of the brave kings: adjectives like fortis have -ium." },
        { k: "acc", text: "mare ingēns, the huge sea; corpus forte, a strong body." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
