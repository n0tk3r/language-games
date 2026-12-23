/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 19 (8th grade, Latin II), add-on "19t" (2.22).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["19t"] and has no other effect. The game loads it with the
 * files of chapter 19 (chapter 19's entry in js/courses.js names it in more) and adds its file after them: the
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
 *                wrong; k is the slip (number, noun-number, whose, person, meaning, tense, voice, who-whom),
 *                say is what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in a wrong order
 * Each word has its dictionary meaning g (shown on a tap before the answer, so it never tells a form), its
 * meaning in this sentence en and its form f (both shown after the answer). A describing word has of, the
 * index of its noun in words; with a form of sum its job is "pred". The perfect passive system is ONE verb of
 * TWO words, the participle and its form of sum: each carries pv, the index of the other, and both carry the
 * pair's f ("3rd sg. perf. passive", "3rd pl. plup. passive", "3rd sg. fut. perf. passive") and its en ("was
 * praised", "has been praised", "had been praised", "will have been praised"); the form of sum also carries
 * of, the index of its participle. One English tile reads both words (its w lists the two). The interrogative
 * pronoun quis, quid has the lemma "quis", the interrogative adjective quī? quae? quod? the lemma "quī?".
 *
 * CD_MORE["19t"] = {
 *   chapter: 19, grade: 8,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c19-say  Say It in English: read the Latin as in the homework and build the English from word tiles;
 *              the perfect passive (first, second, third and fourth conjugations), the pluperfect and the
 *              future perfect passive; the participle agreeing with its subject; the agent with ā; quis,
 *              quid, ā quō and quod, the question word that goes with a noun; the imperfect ("used to",
 *              "was reading"); at, auctor, argūmentum, familia, iūdex, scelus, gravis, dēlectō, līberō, parō.
 *   ]
 * }
 *
 * Words: chapters 1 to 19 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter (the pronoun quis? quid? has the lemma "quis", the adjective quī? quae? quod? the lemma "quī?").
 * Forms: the tenses met so far, active, and the perfect passive system of verbs that take an object.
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
    var o = { id: "c19-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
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
  var AB = function (form) { return w(form || "ā", null, "ā / ab", "from, away from; by", "by", "preposition"); };

  var QUESTIONS = [
    q(1, [
      w("Nōmen", "nom", "nōmen", "name", "the name", "nom. sg."),
      w("auctōris", "gen", "auctor", "author", "the author’s", "gen. sg."),
      w("inventum", "verb", "inveniō", "come upon, find", "has been found", "3rd sg. perf. passive", { pv: 3 }),
      w("est", "verb", "sum", "be", "has been found", "3rd sg. perf. passive", { pv: 2, of: 2, after: "." })],
      [["the author’s", 1], ["name", 0], ["has been found", [2, 3]]],
      "The author’s name has been found.",
      null,
      [["was being found", [2, 3], "tense", "<i>Inventum est</i> tells a finished act: has been found, or was found. Never “was being found”."],
       ["the author", 1, "whose", "<i>Auctōris</i> is the genitive: whose name, the author’s. “The author” would be <i>auctor</i>."],
       ["the names", 0, "number", "<i>Nōmen</i>, subject or object form, is one name: here the subject. More: <i>nōmina inventa sunt</i>."]],
      ["order", "Start with whose: <i>auctōris</i>, the author’s. Then <i>nōmen</i> and the verb."],
      [{ say: "Look at the verb <i>inventum est</i>: a finished act, or one still going on?", eliminates: "tense" },
       { say: "<i>Auctōris</i>: the subject, or whose name?" }],
      "<i>Inventum est</i> is the perfect passive of <i>inveniō</i>: has been found. <i>Inventum</i> is neuter, as <i>nōmen</i> is; <i>auctōris</i> says whose."),

    q(2, [
      w("Familia", "nom", "familia", "household, family", "the family", "nom. sg."),
      AB(),
      w("iūdice", "abl", "iūdex", "judge, juror", "the judge", "abl. sg."),
      w("laudāta", "verb", "laudō", "praise", "was praised", "3rd sg. perf. passive", { pv: 4 }),
      w("est", "verb", "sum", "be", "was praised", "3rd sg. perf. passive", { pv: 3, of: 3, after: "." })],
      [["the family", 0], ["was praised", [3, 4]], ["by the judge", [1, 2]]],
      "The family was praised by the judge.",
      null,
      [["is praised", [3, 4], "tense", "Here <i>est</i> beside <i>laudāta</i> is no “is”: was praised. “Is praised” is <i>laudātur</i>."],
       ["praised", [3, 4], "voice", "<i>Laudāta est</i> is passive: the family received the praise. “Praised” alone: <i>laudāvit</i>."],
       ["by the judges", [1, 2], "noun-number", "<i>Iūdice</i> is the ablative singular: one judge. By the judges: <i>ā iūdicibus</i>."]],
      ["order", "Start with the subject, <i>familia</i>, then the verb <i>laudāta est</i>. Then by whom."],
      [{ say: "Look at the verb <i>laudāta est</i>: did the family praise, or was it praised?", eliminates: "voice" },
       { say: "<i>Est</i> beside a participle: now, or in the past? One judge, or more?" }],
      "<i>Laudāta est</i>, the participle with <i>est</i>, is the perfect passive: was praised. <i>Ā iūdice</i>, <i>ā</i> and a person, is the agent: by the judge."),

    q(3, [
      w("Verbīs", "abl", "verbum", "word", "by words", "abl. pl."),
      w("tuīs", "abl", "tuus", "your", "your (sg.)", "abl. pl.", { of: 0 }),
      w("dēlectātī", "verb", "dēlectō", "delight, charm, please", "we were delighted", "1st pl. perf. passive", { pv: 3 }),
      w("sumus", "verb", "sum", "be", "we were delighted", "1st pl. perf. passive", { pv: 2, of: 2, after: "." })],
      [["we were delighted", [2, 3]], ["by your (sg.) words", [0, 1]]],
      "We were delighted by your (sg.) words.",
      null,
      [["we delighted", [2, 3], "voice", "<i>Dēlectātī sumus</i> is passive: we were the ones delighted. “We delighted” is <i>dēlectāvimus</i>."],
       ["by your (sg.) word", [0, 1], "noun-number", "<i>Verbīs</i>, dative or ablative, is plural: here the means. One word: <i>verbō tuō</i>."]],
      ["order", "Start with the verb <i>dēlectātī sumus</i>: we were delighted. Then by what."],
      [{ say: "Look at the verb <i>dēlectātī sumus</i>: did we delight, or were we delighted?", eliminates: "voice" },
       { say: "<i>Verbīs</i>: one word, or more?" }],
      "<i>Dēlectātī sumus</i> is the perfect passive: we were delighted. <i>Verbīs</i>, a thing in the ablative alone, is the means: by your words."),

    q(4, [
      w("Patria", "nom", "patria", "fatherland, native land", "the country", "nom. sg."),
      AB(),
      w("cīvibus", "abl", "cīvis", "citizen", "the citizens", "abl. pl."),
      w("līberāta", "verb", "līberō", "free, liberate", "was freed", "3rd sg. perf. passive", { pv: 4 }),
      w("est", "verb", "sum", "be", "was freed", "3rd sg. perf. passive", { pv: 3, of: 3, after: "." })],
      [["the country", 0], ["was freed", [3, 4]], ["by the citizens", [1, 2]]],
      "The country was freed by the citizens.",
      null,
      [["freed", [3, 4], "voice", "<i>Līberāta est</i> is passive: the country was the one freed. “Freed” alone: <i>līberāvit</i>."],
       ["was being freed", [3, 4], "tense", "<i>Līberāta est</i> tells a finished act: was freed, or has been freed. Never “was being freed”."],
       ["by the citizen", [1, 2], "noun-number", "<i>Cīvibus</i>, dative or ablative, is plural: here after <i>ā</i>. One citizen: <i>ā cīve</i>."]],
      ["order", "Start with the subject, <i>patria</i>, then the verb <i>līberāta est</i>. Then by whom."],
      [{ say: "Look at the verb <i>līberāta est</i>: did the country free, or was it freed?", eliminates: "voice" },
       { say: "<i>Cīvibus</i>: one citizen, or more?" }],
      "<i>Līberāta est</i> is the perfect passive: was freed. <i>Līberāta</i> is feminine, as <i>patria</i> is; <i>ā cīvibus</i> is the agent: by the citizens."),

    q(5, [
      w("Dōna", "nom", "dōnum", "gift, present", "the gifts", "nom. pl."),
      AB(),
      w("mātre", "abl", "māter", "mother", "the mother", "abl. sg."),
      w("parāta", "verb", "parō", "prepare, provide; get, obtain", "(they) had been prepared", "3rd pl. plup. passive", { pv: 4 }),
      w("erant", "verb", "sum", "be", "(they) had been prepared", "3rd pl. plup. passive", { pv: 3, of: 3, after: "." })],
      [["the gifts", 0], ["had been prepared", [3, 4]], ["by the mother", [1, 2]]],
      "The gifts had been prepared by the mother.",
      null,
      [["had prepared", [3, 4], "voice", "<i>Parāta erant</i> is passive: the gifts were the ones prepared. “Had prepared”: <i>parāverant</i>."],
       ["have been prepared", [3, 4], "tense", "Here <i>erant</i>, not <i>sunt</i>: had been prepared. “Have been prepared” is <i>parāta sunt</i>."],
       ["the gift", 0, "number", "<i>Dōna</i>, subject or object form, is plural: with <i>erant</i>, the gifts. One: <i>dōnum</i>."]],
      ["order", "Start with the subject, <i>dōna</i>, then the verb <i>parāta erant</i>. Then by whom."],
      [{ say: "Look at the verb <i>parāta erant</i>: did the gifts prepare, or were they prepared?", eliminates: "voice" },
       { say: "<i>Erant</i> beside the participle: had been, or have been?" }],
      "<i>Parāta erant</i>, the participle with <i>erant</i>, is the pluperfect passive: had been prepared. <i>Parāta</i> is neuter plural, as <i>dōna</i> is."),

    q(6, [
      w("Carmen", "nom", "carmen", "song, poem", "poem", "nom. sg."),
      w("meum", "nom", "meus", "my", "my", "nom. sg.", { of: 0 }),
      w("audītum", "verb", "audiō", "hear, listen to", "will have been heard", "3rd sg. fut. perf. passive", { pv: 3 }),
      w("erit", "verb", "sum", "be", "will have been heard", "3rd sg. fut. perf. passive", { pv: 2, of: 2, after: "." })],
      [["my poem", [0, 1]], ["will have been heard", [2, 3]]],
      "My poem will have been heard.",
      null,
      [["will be heard", [2, 3], "tense", "Here <i>erit</i> beside <i>audītum</i> is no “will be”: will have been heard, done by then."],
       ["will have heard", [2, 3], "voice", "<i>Audītum erit</i> is passive: the poem is the one heard. “Will have heard”: <i>audīverit</i>."],
       ["my poems", [0, 1], "number", "<i>Carmen</i>, subject or object form, is one poem: here the subject. More: <i>carmina mea</i>."]],
      ["order", "Start with the subject, <i>carmen meum</i>: my poem. Then the verb."],
      [{ say: "Look at the verb <i>audītum erit</i>: will be, or will have been?", eliminates: "tense" },
       { say: "<i>Audītum erit</i>: will the poem hear, or be heard?" }],
      "<i>Audītum erit</i>, the participle with <i>erit</i>, is the future perfect passive: will have been heard. <i>Audītum</i> is neuter, as <i>carmen</i> is."),

    q(7, [
      AB("Ā"),
      w("quō", "abl", "quis", "who? what?", "whom", "abl. sg."),
      w("doctī", "verb", "doceō", "teach", "were you (pl.) taught", "2nd pl. perf. passive", { pv: 3 }),
      w("estis", "verb", "sum", "be", "were you (pl.) taught", "2nd pl. perf. passive", { pv: 2, of: 2, after: "?" })],
      [["by", 0], ["whom", 1], ["were you (pl.) taught", [2, 3]]],
      "By whom were you (pl.) taught?",
      ["Whom were you (pl.) taught by?"],
      [["are you (pl.) taught", [2, 3], "tense", "Here <i>estis</i> beside <i>doctī</i> is no “are”: were taught. “Are you (pl.) taught” is <i>docēminī</i>."],
       ["were you (sg.) taught", [2, 3], "number", "<i>Doctī estis</i> is plural: you (pl.). One of you: <i>doctus es</i>."],
       ["who", 1, "who-whom", "After <i>ā</i>, <i>quō</i> is the ablative: by whom. “Who” would be <i>quis</i>, the subject."]],
      ["order", "Start with <i>ā quō</i>, by whom, then the verb, <i>doctī estis</i>. Or put “whom” first and “by” last."],
      [{ say: "Look at the verb <i>doctī estis</i>: are, or were? One of you, or more?", eliminates: "tense" },
       { say: "<i>Quō</i> after <i>ā</i>: who, or whom?" }],
      "<i>Ā quō</i> asks by whom: the agent. <i>Doctī estis</i>, the participle with <i>estis</i>, is the perfect passive: you (pl.) were taught."),

    q(8, [
      w("Quis", "nom", "quis", "who? what?", "who", "nom. sg."),
      w("tē", "acc", "tū", "you", "you (sg.)", "acc. sg."),
      w("iuvābat", "verb", "iuvō", "help, aid, assist", "used to help", "3rd sg. impf.", { after: "?" })],
      [["who", 0], ["used to help", 2], ["you (sg.)", 1]],
      "Who used to help you (sg.)?",
      null,
      [["what", 0, "meaning", "<i>Quis</i> asks who: a person. “What” would be <i>quid</i>."],
       ["helped", 2, "tense", "<i>Iuvābat</i> has <i>-bā-</i>: used to help, or was helping. Never a plain “helped” here."],
       ["whom", 0, "who-whom", "<i>Quis</i> is the subject here: who used to help. “Whom” would be <i>quem</i>, the object."]],
      ["order", "A question starts with its question word: <i>quis</i>, who. Then the verb, then <i>tē</i>, you (sg.)."],
      [{ say: "Look at the verb <i>iuvābat</i>: <i>-bā-</i> before the ending. Once, or again and again?", eliminates: "tense" },
       { say: "<i>Quis</i>: a person, or a thing? The one who helps, or the one helped?" }],
      "<i>Quis</i> asks who: here the subject. <i>Iuvābat</i>, with <i>-bā-</i>, is the imperfect: used to help. <i>Tē</i>, accusative or ablative, is the object here."),

    q(9, [
      w("Quid", "nom", "quis", "who? what?", "what", "nom. sg."),
      w("in", null, "in", "in, on", "in", "preposition"),
      w("librō", "abl", "liber", "book", "the book", "abl. sg."),
      w("scrīptum", "verb", "scrībō", "write, compose", "was written", "3rd sg. perf. passive", { pv: 4 }),
      w("est", "verb", "sum", "be", "was written", "3rd sg. perf. passive", { pv: 3, of: 3, after: "?" })],
      [["what", 0], ["was written", [3, 4]], ["in the book", [1, 2]]],
      "What was written in the book?",
      null,
      [["who", 0, "meaning", "<i>Quid</i> asks what: a thing. “Who” would be <i>quis</i>."],
       ["wrote", [3, 4], "voice", "<i>Scrīptum est</i> is passive: something was written. “Wrote” is <i>scrīpsit</i>."],
       ["in the books", [1, 2], "noun-number", "<i>Librō</i>, dative or ablative, is one book: here after <i>in</i>. In the books: <i>in librīs</i>."]],
      ["order", "A question starts with its question word: <i>quid</i>, what. Then the verb, then where."],
      [{ say: "Look at the verb <i>scrīptum est</i>: did something write, or was it written?", eliminates: "voice" },
       { say: "<i>Quid</i>: a person, or a thing? One book, or more?" }],
      "<i>Quid</i>, neuter, is the subject here: what. <i>Scrīptum est</i> is the perfect passive of <i>scrībō</i>: was written."),

    q(10, [
      w("Auctor", "nom", "auctor", "author", "the author", "nom. sg."),
      w("carmina", "acc", "carmen", "song, poem", "poems", "acc. pl."),
      w("gravia", "acc", "gravis", "heavy; serious, important", "serious", "acc. pl.", { of: 1 }),
      w("scrībēbat", "verb", "scrībō", "write, compose", "used to write", "3rd sg. impf.", { after: "." })],
      [["the author", 0], ["used to write", 3], ["serious poems", [1, 2]]],
      "The author used to write serious poems.",
      null,
      [["wrote", 3, "tense", "<i>Scrībēbat</i> has <i>-ēbā-</i>: used to write, or was writing. Never a plain “wrote” here."],
       ["the authors", 0, "number", "<i>Auctor</i> and <i>scrībēbat</i> are one. More: <i>auctōrēs scrībēbant</i>."],
       ["a serious poem", [1, 2], "noun-number", "<i>Carmina gravia</i>, subject or object form, is plural: here the object. One: <i>carmen grave</i>."]],
      ["order", "Start with the subject, <i>auctor</i>, then the verb. Then what he wrote."],
      [{ say: "Look at the verb <i>scrībēbat</i>: once, or again and again?", eliminates: "tense" },
       { say: "<i>Carmina gravia</i>: one poem, or more?" }],
      "<i>Scrībēbat</i>, with <i>-ēbā-</i>, is the imperfect: used to write. <i>Gravia</i> describes <i>carmina</i>: serious poems, the object."),

    q(11, [
      w("Quod", "acc", "quī?", "what? which?", "what", "acc. sg.", { of: 1 }),
      w("scelus", "acc", "scelus", "evil deed, crime", "crime", "acc. sg."),
      w("vīdistī", "verb", "videō", "see", "did you (sg.) see", "2nd sg. perf.", { after: "?" })],
      [["what crime", [0, 1]], ["did you (sg.) see", 2]],
      "What crime did you (sg.) see?",
      null,
      [["do you (sg.) see", 2, "tense", "<i>Vīdistī</i> is the perfect: did you (sg.) see. “Do you (sg.) see” is <i>vidēs</i>."],
       ["did you (pl.) see", 2, "number", "<i>Vīdistī</i> is one: you (sg.). You (pl.): <i>vīdistis</i>."],
       ["what crimes", [0, 1], "noun-number", "<i>Quod scelus</i>, subject or object form, is one crime: here the object. More: <i>quae scelera</i>."]],
      ["order", "A question starts with its question word and its noun: <i>quod scelus</i>, what crime. Then the verb."],
      [{ say: "Look at the verb <i>vīdistī</i>: now, or in the past?", eliminates: "tense" },
       { say: "<i>Vīdistī</i>: one of you, or more? One crime, or more?" }],
      "<i>Quod</i>, the question word that goes with a noun: what crime? It is neuter, as <i>scelus</i> is, and the object of <i>vīdistī</i>, you (sg.) saw."),

    q(12, [
      w("At", null, "at", "but", "but", "conjunction"),
      w("iūdex", "nom", "iūdex", "judge, juror", "the judge", "nom. sg."),
      w("argūmentum", "acc", "argūmentum", "proof, evidence, argument", "the proof", "acc. sg."),
      w("legēbat", "verb", "legō", "read", "was reading", "3rd sg. impf.", { after: "." })],
      [["but", 0], ["the judge", 1], ["was reading", 3], ["the proof", 2]],
      "But the judge was reading the proof.",
      null,
      [["reads", 3, "tense", "<i>Legēbat</i> has <i>-ēbā-</i>: was reading, or used to read. “Reads” is <i>legit</i>."],
       ["the judges", 1, "number", "<i>Iūdex</i> and <i>legēbat</i> are one. More: <i>iūdicēs legēbant</i>."],
       ["and", 0, "meaning", "<i>At</i> is “but”. “And” would be <i>et</i>."]],
      ["order", "Start with <i>at</i>, but, and the subject <i>iūdex</i>. Then the verb and what he read."],
      [{ say: "Look at the verb <i>legēbat</i>: one judge, or more?", eliminates: "number" },
       { say: "<i>At</i>: and, or but? And <i>legēbat</i>: now, or then?" }],
      "<i>At</i> is “but”. <i>Legēbat</i>, with <i>-ēbā-</i>, is the imperfect: was reading. <i>Argūmentum</i>, subject or object form, is the object here.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["19t"] = {
    chapter: 19, grade: 8,
    method: [
      { title: "Read the verb", text: "Find the verb first: a participle beside a form of sum is one verb of two words." },
      { title: "Perfect passive", text: "Here est, sunt beside a participle: was or were praised, has or have been praised. Erat: had been. Erit: will have been." },
      { title: "Say it in English", text: "One tile reads the participle and its form of sum together. A question starts with its question word." }
    ],
    files: [{
      id: "c19-say", n: 9, title: "Say It in English",
      blurb: "Read the Latin and build the English: what was done, and quis? quid? quod?",
      briefing: [
        { mood: "wave", say: "A sentence in Latin, and English words to build it with. Some of the words are traps. Your class’s “you all” is my “you (pl.)”." },
        { mood: "point", show: "recap", say: "My method: the verb first. A participle beside a form of <i>sum</i> is one verb of two words." },
        { mood: "think", say: "Chapter 19 brings the perfect passive: <i>servātus est</i>, he / she / it was saved, or has been saved. <i>Servātus erat</i>: had been saved." },
        { mood: "think", say: "And the question words: <i>quis</i>, who? <i>quid</i>, what? <i>ā quō</i>, by whom? A question starts with them." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "servātus est, was saved; servātus erat, had been saved." },
        { k: "nom", text: "Puella servāta est. Dōnum servātum est: the participle agrees." },
        { k: "abl", text: "ā rēgīnā, by the queen: the agent. Ā quō? By whom?" }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
