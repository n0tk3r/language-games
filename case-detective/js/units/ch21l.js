/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 21 (8th grade, Latin II), add-on "21l" (2.24).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["21l"] and has no other effect. The game loads it with the
 * files of chapter 21 (chapter 21's entry in js/courses.js names it in more) and adds its file after them: the
 * file comes after the chapter's own files and after "Say It in English".
 *
 * Strings named say / why / usual and the clue texts may contain the inline tags <b>, <i> and <u> only.
 * Everything else is plain text: the file title and blurb, recap items, the method, the English (translation),
 * the tiles, a word's g, en and f.
 *
 * Shape: the file has the shape of the files of CD_DATA (see the header of js/data.js). Its questions are of
 * type "sentence" with kind "translate" and to "la": the child reads the English (translation) and builds the
 * Latin from word tiles.
 *   words        the right Latin, word by word, in the usual order (each word is one tile)
 *   decoys       wrong tiles { t, w, f, k, say, lemma? }: a real form of the word w stands for (or of
 *                lemma), the form f, the slip k (number, noun-number, whose, preposition, gender, person,
 *                tense, voice), say what the Inspector says when it is on the line; w may list the two words
 *                of a perfect passive when one word stands in for both (relinquitur)
 *   order        { k, say }: what the Inspector says when the right tiles stand in an order the order rule
 *                does not accept (left out where every order is right)
 *   usual        how Romans would usually say it, where more orders are right
 * Each word has its dictionary meaning g (shown on a tap before the answer), its meaning in this sentence en
 * and its form f. A describing word and a genitive have of, the index of their noun in words. The perfect
 * passive is ONE verb of TWO words, the participle and its form of sum: each carries pv, the index of the
 * other, and both carry the pair's f and en; the form of sum also carries of, the index of its participle, so
 * the two stand side by side, in either order. The English fixes each choice: one or several, the person, the
 * tense ("is", "was being", "will be", "was"), "by" with a person for the agent, and the gender through the
 * noun.
 *
 * CD_MORE["21l"] = {
 *   chapter: 21, grade: 8,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c21-lat  Say It in Latin: read the English as on the class's quizzes and build the Latin from word
 *              tiles; the passive of the third, fourth and -iō conjugations in the present, imperfect and
 *              future, the infinitive in -īrī with dēbet, the perfect passive beside them; the agent with ā
 *              and ab; causā after a genitive; gēns, mundus, nāvis, salūs, Trōia, vīcīnus, vulgus, capiō,
 *              relinquō, sciō, tangō.
 *   ]
 * }
 *
 * Words: chapters 1 to 21 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter. Every tile, right or decoy, is a real form of its word.
 */
(function (root) {
  "use strict";

  var LA_PROMPT = "Say it in Latin. Tap the words in order.";

  /** a word: form, job (case key, "pred", "verb" or null), headword, dictionary meaning, meaning here, form */
  function w(form, job, lemma, g, en, f, extra) {
    var o = { w: form, r: job, lemma: lemma, g: g, en: en, f: f };
    if (extra) { for (var k in extra) { o[k] = extra[k]; } }
    return o;
  }
  /** a question: number, the English, its case (a phrase) or null, words, decoys [[t, w, f, k, say, lemma?]],
      order [k, say] or null, usual, clues, why */
  function q(n, english, cs, words, decoys, order, usual, clues, why) {
    var o = { id: "c21-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
      translation: english };
    if (cs) { o["case"] = cs; }
    o.words = words;
    o.decoys = decoys.map(function (x) {
      var d = { t: x[0], w: x[1], f: x[2], k: x[3], say: x[4] };
      if (x[5]) { d.lemma = x[5]; }
      return d;
    });
    if (order) { o.order = { k: order[0], say: order[1] }; }
    if (usual) { o.usual = usual; }
    o.clues = clues;
    o.why = why;
    return o;
  }
  /** ā / ab beside a passive verb and a person: the agent */
  var AB = function (form) { return w(form || "ā", null, "ā / ab", "from, away from; by", "by", "preposition"); };

  var QUESTIONS = [
    q(1, "The water is touched by the boys.", null, [
      w("Aqua", "nom", "aqua", "water", "the water", "nom. sg."),
      AB("ā"),
      w("puerīs", "abl", "puer", "boy", "the boys", "abl. pl."),
      w("tangitur", "verb", "tangō", "touch", "is touched", "3rd sg. pres. passive", { after: "." })],
      [["tangit", 3, "3rd sg. pres.", "voice", "<i>Tangit</i> is active: the water would touch. Here it is touched: <i>tangitur</i>."],
       ["tangētur", 3, "3rd sg. fut. passive", "tense", "<i>Tangētur</i>, with <i>-ē-</i>, is later: will be touched. “Is touched” is <i>tangitur</i>."],
       ["puerōs", 2, "acc. pl.", "preposition", "<i>Puerōs</i> is the object form. After <i>ā</i>, the agent is the ablative: <i>puerīs</i>."]],
      ["preposition", "<i>Ā</i> stands right before <i>puerīs</i>."],
      "Romans usually put the verb last: <i>aqua ā puerīs tangitur</i>.",
      [{ say: "Look at the verb: does the water touch, or is it touched?", eliminates: "voice" },
       { say: "“Is touched”, now: <i>-i-</i> or <i>-ē-</i> before the ending?" }],
      "<i>Tangitur</i>, with <i>-i-</i> and <b>-tur</b>, is the present passive of a third conjugation verb: is touched. <i>Ā puerīs</i> is the agent: by the boys."),

    q(2, "for the sake of safety", "abl", [
      w("salūtis", "gen", "salūs", "health, safety; greeting", "of safety", "gen. sg.", { of: 1 }),
      w("causā", "abl", "causa", "cause, reason; case, situation", "for the sake", "abl. sg.")],
      [["salūtī", 0, "dat. sg.", "whose", "<i>Salūtī</i> is the dative: to or for safety. Beside <i>causā</i>, the genitive: <i>salūtis</i>."],
       ["salūs", 0, "nom. sg.", "whose", "<i>Salūs</i> is the subject form: safety. “Of safety” is the genitive: <i>salūtis</i>."],
       ["causīs", 1, "abl. pl.", "noun-number", "<i>Causīs</i> is more than one. “For the sake of” is always one: <i>causā</i>."]],
      null,
      "Romans usually put the genitive first: <i>salūtis causā</i>.",
      [{ say: "“Of safety”: which case says of what?", eliminates: "whose" },
       { say: "“For the sake”: the ablative of <i>causa</i>. One, or more?" }],
      "<i>Causā</i>, the ablative of <i>causa</i>, says “for the sake”; the genitive says of what. <i>Salūs, salūtis</i> is third declension: <i>salūtis</i>, of safety."),

    q(3, "The farmers are heard by the neighbors.", null, [
      w("Agricolae", "nom", "agricola", "farmer", "the farmers", "nom. pl."),
      AB("ā"),
      w("vīcīnīs", "abl", "vīcīnus", "neighbor", "the neighbors", "abl. pl."),
      w("audiuntur", "verb", "audiō", "hear, listen to", "(they) are heard", "3rd pl. pres. passive", { after: "." })],
      [["audiunt", 3, "3rd pl. pres.", "voice", "<i>Audiunt</i> is active: the farmers would hear. Here they are heard: <i>audiuntur</i>."],
       ["audītur", 3, "3rd sg. pres. passive", "number", "<i>Audītur</i> is for one. The farmers are several: <i>audiuntur</i>."],
       ["vīcīnō", 2, "abl. sg.", "noun-number", "<i>Vīcīnō</i>, dative or ablative, is one neighbor. The neighbors, several: <i>vīcīnīs</i>."]],
      ["preposition", "<i>Ā</i> stands right before <i>vīcīnīs</i>."],
      "Romans usually put the verb last: <i>agricolae ā vīcīnīs audiuntur</i>.",
      [{ say: "Look at the verb: do the farmers hear, or are they heard?", eliminates: "voice" },
       { say: "The farmers: one, or more? And the neighbors?" }],
      "<i>Audiuntur</i>, a fourth conjugation verb, keeps its <i>-i-</i> before <b>-untur</b>: they are heard. <i>Ā vīcīnīs</i>, persons, is the agent: by the neighbors."),

    q(4, "Now I am being caught by the girls.", null, [
      w("Nunc", null, "nunc", "now, at present", "now", "adverb"),
      AB("ā"),
      w("puellīs", "abl", "puella", "girl", "the girls", "abl. pl."),
      w("capior", "verb", "capiō", "take, capture, seize, get", "I am being caught", "1st sg. pres. passive", { after: "." })],
      [["capiō", 3, "1st sg. pres.", "voice", "<i>Capiō</i> is active: I catch. Here I am the one caught: <i>capior</i>."],
       ["capiar", 3, "1st sg. fut. passive", "tense", "<i>Capiar</i>, with <i>-ar</i>, is here the future: I will be caught. Now: <i>capior</i>."],
       ["cum", 1, "preposition", "preposition", "<i>Cum puellīs</i> is with the girls. “By the girls” beside a passive verb: <i>ā</i>.", "cum"]],
      ["preposition", "<i>Ā</i> stands right before <i>puellīs</i>."],
      "Romans usually put <i>nunc</i> first and the verb last: <i>nunc ā puellīs capior</i>.",
      [{ say: "Look at the verb: do I catch, or am I caught?", eliminates: "voice" },
       { say: "Now, or later: <i>-or</i> or <i>-ar</i>?" }],
      "<i>Capior</i>, with <b>-or</b>, is the present passive of <i>capiō</i>: I am being caught. <i>Ā puellīs</i>, persons, is the agent: by the girls."),

    q(5, "The crowd was being defended by the consul.", null, [
      w("Vulgus", "nom", "vulgus", "the common people, mob, rabble", "the crowd", "nom. sg."),
      AB("ā"),
      w("cōnsule", "abl", "cōnsul", "consul", "the consul", "abl. sg."),
      w("dēfendēbātur", "verb", "dēfendō", "ward off; defend, protect", "was being defended", "3rd sg. impf. passive", { after: "." })],
      [["dēfendēbat", 3, "3rd sg. impf.", "voice", "<i>Dēfendēbat</i> is active: the crowd would defend. Here it was being defended: <i>dēfendēbātur</i>."],
       ["dēfendētur", 3, "3rd sg. fut. passive", "tense", "<i>Dēfendētur</i> is later: will be defended. “Was being” has <i>-ēbā-</i>: <i>dēfendēbātur</i>."],
       ["dēfendēbantur", 3, "3rd pl. impf. passive", "number", "<i>Dēfendēbantur</i> is for several. <i>Vulgus</i> is one crowd: <i>dēfendēbātur</i>."]],
      ["preposition", "<i>Ā</i> stands right before <i>cōnsule</i>."],
      "Romans usually put the verb last: <i>vulgus ā cōnsule dēfendēbātur</i>.",
      [{ say: "Look at the verb: “was being defended”, going on in the past. Which sign?", eliminates: "tense" },
       { say: "<i>Vulgus</i> is one crowd. Which ending does its verb take?" }],
      "<i>Dēfendēbātur</i>, with <i>-ēbā-</i> and <b>-tur</b>, is the imperfect passive: was being defended. <i>Vulgus</i>, one crowd, takes a singular verb."),

    q(6, "of many nations", "gen", [
      w("multārum", "gen", "multus", "much, many", "many", "gen. pl.", { of: 1 }),
      w("gentium", "gen", "gēns", "clan, race, nation, people", "of nations", "gen. pl.")],
      [["gentibus", 1, "abl. pl.", "whose", "<i>Gentibus</i> is to or for, by or with nations. “Of nations” is the genitive: <i>gentium</i>."],
       ["gentis", 1, "gen. sg.", "noun-number", "<i>Gentis</i> is of one nation. Of many nations: <i>gentium</i>."],
       ["multōrum", 0, "gen. pl.", "gender", "<i>Multōrum</i> is masculine or neuter. <i>Gēns</i> is feminine: <i>multārum</i>."]],
      null,
      "Romans usually put <i>multus</i> before its noun: <i>multārum gentium</i>.",
      [{ say: "“Of nations”: which case says of what?", eliminates: "whose" },
       { say: "<i>Gēns</i> is feminine. Which form of <i>multus</i> goes with it?" }],
      "“Of many nations” is the genitive plural: <i>gentium</i>, with <b>-ium</b>, like <i>urbium</i>. <i>Multārum</i> is feminine and plural, as <i>gentium</i> is."),

    q(7, "The poem about Troy will be heard.", null, [
      w("Carmen", "nom", "carmen", "song, poem", "the poem", "nom. sg."),
      w("dē", null, "dē", "about, concerning", "about", "preposition"),
      w("Trōiā", "abl", "Trōia", "Troy", "Troy", "abl. sg."),
      w("audiētur", "verb", "audiō", "hear, listen to", "will be heard", "3rd sg. fut. passive", { after: "." })],
      [["audītur", 3, "3rd sg. pres. passive", "tense", "<i>Audītur</i>, with <i>-ī-</i>, is now: is heard. “Will be heard” has <i>-iē-</i>: <i>audiētur</i>."],
       ["audiet", 3, "3rd sg. fut.", "voice", "<i>Audiet</i> is active: the poem would hear. Here it will be heard: <i>audiētur</i>."],
       ["Trōiam", 2, "acc. sg.", "preposition", "<i>Trōiam</i> is the object form. After <i>dē</i>, the ablative: <i>Trōiā</i>."]],
      ["preposition", "<i>Dē</i> stands right before <i>Trōiā</i>."],
      "Romans usually put the verb last: <i>carmen dē Trōiā audiētur</i>.",
      [{ say: "Look at the verb: “will be heard” is later. <i>-ī-</i> or <i>-iē-</i>?", eliminates: "tense" },
       { say: "Will the poem hear, or be heard? After <i>dē</i>, which case?" }],
      "<i>Audiētur</i>, with <i>-iē-</i> and <b>-tur</b>, is the future passive of a fourth conjugation verb: will be heard. No <i>-bi-</i> here. <i>Dē</i> takes the ablative."),

    q(8, "The conspirators will be caught today.", null, [
      w("Coniūrātī", "nom", "coniūrātī", "conspirators", "the conspirators", "nom. pl."),
      w("hodiē", null, "hodiē", "today", "today", "adverb"),
      w("capientur", "verb", "capiō", "take, capture, seize, get", "(they) will be caught", "3rd pl. fut. passive", { after: "." })],
      [["capiuntur", 2, "3rd pl. pres. passive", "tense", "<i>Capiuntur</i>, with <i>-iu-</i>, is now: are caught. “Will be caught” is <i>capientur</i>."],
       ["capient", 2, "3rd pl. fut.", "voice", "<i>Capient</i> is active: will catch. Here someone catches the conspirators: <i>capientur</i>."],
       ["capiētur", 2, "3rd sg. fut. passive", "number", "<i>Capiētur</i> is for one. The conspirators are several: <i>capientur</i>."]],
      null,
      "Romans usually put the verb last: <i>coniūrātī hodiē capientur</i>.",
      [{ say: "Look at the verb: “will be caught” is later. <i>-iu-</i> or <i>-ie-</i>?", eliminates: "tense" },
       { say: "“Will catch”, or “will be caught”? One person, or more?" }],
      "<i>Capientur</i>, with <i>-ie-</i> and <b>-ntur</b>, is the future passive of <i>capiō</i>, an <i>-iō</i> verb: they will be caught."),

    q(9, "in the whole world", "abl", [
      w("in", null, "in", "in, on", "in", "preposition"),
      w("tōtō", "abl", "tōtus", "whole, entire", "the whole", "abl. sg.", { of: 2 }),
      w("mundō", "abl", "mundus", "world, universe", "world", "abl. sg.")],
      [["mundum", 2, "acc. sg.", "preposition", "<i>Mundum</i> is the object form: after <i>in</i>, into. “In the world” is the ablative: <i>mundō</i>."],
       ["tōtā", 1, "abl. sg.", "gender", "<i>Tōtā</i> is feminine. <i>Mundus</i> is masculine: <i>tōtō</i>."],
       ["tōtīus", 1, "gen. sg.", "whose", "<i>Tōtīus</i> is the genitive: of the whole. After <i>in</i>, the ablative: <i>tōtō</i>."]],
      ["preposition", "<i>In</i> stands first, with <i>tōtō</i> and <i>mundō</i> after it."],
      "Romans usually put <i>tōtus</i> before its noun: <i>in tōtō mundō</i>.",
      [{ say: "“In the world”: after <i>in</i>, which case?", eliminates: "preposition" },
       { say: "<i>Mundus</i> is masculine. Which form of <i>tōtus</i>?" }],
      "<i>In</i>, saying where, takes the ablative: <i>mundō</i>. The genitive of <i>tōtus</i> is odd, <i>tōtīus</i>, but its ablative is regular: <i>tōtō</i>."),

    q(10, "You (pl.) will be led by friends.", null, [
      AB("Ab"),
      w("amīcīs", "abl", "amīcus", "friend", "friends", "abl. pl."),
      w("dūcēminī", "verb", "dūcō", "lead", "you (pl.) will be led", "2nd pl. fut. passive", { after: "." })],
      [["dūciminī", 2, "2nd pl. pres. passive", "tense", "<i>Dūciminī</i>, with <i>-i-</i>, is now: you (pl.) are led. “Will be led” has <i>-ē-</i>: <i>dūcēminī</i>."],
       ["dūcētis", 2, "2nd pl. fut.", "voice", "<i>Dūcētis</i> is active: you (pl.) will lead. Here you (pl.) will be led: <i>dūcēminī</i>."],
       ["dūcēmur", 2, "1st pl. fut. passive", "person", "<i>Dūcēmur</i> is “we will be led”. “You (pl.)” has <b>-minī</b>: <i>dūcēminī</i>."]],
      ["preposition", "<i>Ab</i> stands right before <i>amīcīs</i>."],
      "Romans usually put the verb last: <i>ab amīcīs dūcēminī</i>.",
      [{ say: "Look at the verb: “will be led” is later. <i>-i-</i> or <i>-ē-</i>?", eliminates: "tense" },
       { say: "“You (pl.)” receive the action. Which ending is that?" }],
      "<i>Dūcēminī</i>, with a long <i>-ē-</i> and <b>-minī</b>, is the future passive: you (pl.) will be led. <i>Ab amīcīs</i> is the agent, with <i>ab</i> before a vowel."),

    q(11, "The boy’s name ought to be known.", null, [
      w("Nōmen", "nom", "nōmen", "name", "the name", "nom. sg."),
      w("puerī", "gen", "puer", "boy", "the boy’s", "gen. sg.", { of: 0 }),
      w("scīrī", "verb", "sciō", "know", "be known", "passive infinitive"),
      w("dēbet", "verb", "dēbeō", "owe; ought, must", "ought to", "3rd sg. pres.", { after: "." })],
      [["scīre", 2, "infinitive", "voice", "<i>Scīre</i> is the active infinitive: to know. The name is the thing known: <i>scīrī</i>."],
       ["puerō", 1, "dat. sg.", "whose", "<i>Puerō</i> is to or for, by or with the boy. “The boy’s” is the genitive: <i>puerī</i>."],
       ["dēbent", 3, "3rd pl. pres.", "number", "<i>Dēbent</i> is for several. One name: <i>dēbet</i>."]],
      ["order", "<i>Puerī</i> stands beside <i>nōmen</i>: whose name."],
      "Romans usually put the verb last: <i>nōmen puerī scīrī dēbet</i>.",
      [{ say: "Look at the verb’s infinitive: to know, or to be known?", eliminates: "voice" },
       { say: "“The boy’s”: which case says whose?" }],
      "<i>Scīrī</i>, with <b>-īrī</b>, is the passive infinitive of a fourth conjugation verb: to be known. With <i>dēbet</i>: ought to be known. <i>Puerī</i> says whose."),

    q(12, "The large ship was left behind.", null, [
      w("Magna", "nom", "magnus", "large, great", "large", "nom. sg.", { of: 1 }),
      w("nāvis", "nom", "nāvis", "ship, boat", "the ship", "nom. sg."),
      w("relicta", "verb", "relinquō", "leave behind, leave, abandon", "was left behind", "3rd sg. perf. passive", { pv: 3 }),
      w("est", "verb", "sum", "be", "was left behind", "3rd sg. perf. passive", { pv: 2, of: 2, after: "." })],
      [["relinquitur", [2, 3], "3rd sg. pres. passive", "tense", "<i>Relinquitur</i> is the present: is left behind. “Was left behind” is done: <i>relicta est</i>."],
       ["relictus", 2, "3rd sg. perf. passive", "gender", "<i>Relictus</i> is masculine. <i>Nāvis</i> is feminine: <i>relicta</i>."],
       ["sunt", 3, "3rd pl. pres.", "number", "<i>Sunt</i> is for several. One ship: <i>est</i>, beside <i>relicta</i>."]],
      ["order", "Here <i>magna</i> stays beside <i>nāvis</i>, and <i>relicta</i> and <i>est</i> stand side by side."],
      "Romans usually put <i>magnus</i> before its noun and the verb last: <i>magna nāvis relicta est</i>.",
      [{ say: "Look at the verb: “was left behind” is done. One word, or two?", eliminates: "tense" },
       { say: "<i>Nāvis</i> is feminine, and one. Which participle, which form of <i>sum</i>?" }],
      "<i>Relicta est</i>, the participle with <i>est</i>, is the perfect passive: was left behind. <i>Relicta</i> is feminine and one, as <i>nāvis</i> is.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["21l"] = {
    chapter: 21, grade: 8,
    method: [
      { title: "The verb", text: "Does the subject act, or receive the action? Then when: now, going on in the past, later, or done?" },
      { title: "By whom", text: "By a person: ā or ab and the ablative, the agent." },
      { title: "Build it", text: "The subject, then by whom, and the verb last: as Romans usually say it." }
    ],
    files: [{
      id: "c21-lat", n: 11, title: "Say It in Latin",
      blurb: "Read the English and build the Latin: is sent, will be sent, to be sent.",
      briefing: [
        { mood: "wave", say: "Now the other way round: English, as on your quizzes, and Latin words to build it with. Some of the Latin words are traps. Your class’s “you all” is my “you (pl.)”." },
        { mood: "point", show: "recap", say: "My method: the verb first. Does the subject act, or receive the action? Then when." },
        { mood: "think", say: "“Is sent” is <i>mittitur</i>, “was being sent” is <i>mittēbātur</i>, “will be sent” is <i>mittētur</i>." },
        { mood: "think", say: "The infinitives: <i>mittī</i>, to be sent, with no <i>-r-</i>; <i>audīrī</i>, to be heard, with one." },
        { mood: "search", say: "Let’s write some Latin. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "mittitur, is sent; mittēbātur, was being sent." },
        { k: "verb", text: "mittētur, will be sent; mittī, to be sent." },
        { k: "abl", text: "ā patre, by the father: the agent, a person." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
