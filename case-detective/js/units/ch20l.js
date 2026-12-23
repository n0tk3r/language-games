/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 20 (8th grade, Latin II), add-on "20l" (2.23).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["19l"] and has no other effect. The game loads it with the
 * files of chapter 20 (chapter 20's entry in js/courses.js names it in more) and adds its file after them: the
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
 *                lemma), the form f, the slip k (number, noun-number, whose, to-whom, preposition, gender,
 *                person, meaning, tense, voice, who-whom), say what the Inspector says when it is on the line;
 *                w may list the two words of a perfect passive when one word stands in for both (laudātur)
 *   order        { k, say }: what the Inspector says when the right tiles stand in an order the order rule
 *                does not accept (left out where every order is right)
 *   usual        why Romans would usually say it as the words stand, where more orders are right
 * Each word has its dictionary meaning g (shown on a tap before the answer), its meaning in this sentence en
 * and its form f. A describing word and a genitive have of, the index of their noun in words. The perfect
 * passive system is ONE verb of TWO words, the participle and its form of sum: each carries pv, the index of
 * the other, and both carry the pair's f ("3rd sg. perf. passive", "3rd sg. plup. passive", "3rd pl. fut.
 * perf. passive") and its en; the form of sum also carries of, the index of its participle, so the two stand
 * side by side, in either order. Each Latin word is a tile of its own. The interrogative pronoun quis, quid
 * has the lemma "quis", the interrogative adjective quī? quae? quod? the lemma "quī?". The English fixes each
 * choice: one or several, the person, the tense ("had been" for the pluperfect, "will have been" for the
 * future perfect), "by" with a person for the agent, and the gender through the subject's noun.
 *
 * CD_MORE["20l"] = {
 *   chapter: 20, grade: 8,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c20-lat  Say It in Latin: read the English as on the class's quizzes and build the Latin from word
 *              tiles; the fourth declension (frūctus, senātus, versus, metus, manus with a feminine
 *              describing word, cornū, genū); place from which (ā, ex: ex before a vowel); separation
 *              (careō and līberō with the ablative alone); the agent with ā; ōdī, present in meaning;
 *              coniūrātī, commūnis, sinister, dēfendō, discēdō.
 *   ]
 * }
 *
 * Words: chapters 1 to 20 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter. Forms: the tenses met so far, active, and the perfect passive system of verbs that take an object.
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
    var o = { id: "c20-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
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
  var AB = function (form, en) { return w(form || "ā", null, "ā / ab", "from, away from; by", en || "by", "preposition"); };

  var QUESTIONS = [
    q(1, "a common fear", "nom", [
      w("metus", "nom", "metus", "fear, dread, anxiety", "a fear", "nom. sg."),
      w("commūnis", "nom", "commūnis", "common, general", "common", "nom. sg.", { of: 0 })],
      [["commūne", 1, "nom. sg.", "gender", "<i>Commūne</i> is neuter. <i>Metus</i> is masculine: <i>commūnis</i>."],
       ["commūnēs", 1, "nom. pl.", "noun-number", "<i>Commūnēs</i> is for several. One fear: <i>metus commūnis</i>."]],
      null,
      "Romans usually put the describing word after its noun: <i>metus commūnis</i>.",
      [{ say: "“A common fear”, with nothing before it: which case? <i>Metus</i> is masculine.", eliminates: "gender" },
       { say: "A fear: one, or more?" }],
      "With nothing before it, the phrase is nominative: <i>metus</i>, one fear, masculine. <i>Commūnis</i> is masculine and one, like it."),

    q(2, "on the boy’s knee", "abl", [
      w("in", null, "in", "in, on", "on", "preposition"),
      w("genū", "abl", "genū", "knee", "the knee", "abl. sg."),
      w("puerī", "gen", "puer", "boy", "the boy’s", "gen. sg.", { of: 1 })],
      [["genua", 1, "acc. pl.", "noun-number", "<i>Genua</i> is several knees. One knee: <i>genū</i>."],
       ["puerō", 2, "abl. sg.", "whose", "<i>Puerō</i> is the dative or ablative. “The boy’s” says whose: <i>puerī</i>."]],
      ["preposition", "<i>In</i> stands first, and <i>puerī</i> beside <i>genū</i>."],
      "Romans usually put the owner after the thing owned: <i>in genū puerī</i>.",
      [{ say: "“The boy’s” says whose: which case of <i>puer</i>?", eliminates: "whose" },
       { say: "A knee: one, or more?" }],
      "<i>In</i> with the ablative says where: <i>in genū</i>, on the knee (<i>genū</i> keeps its <b>-ū</b> there). <i>Puerī</i>, the genitive, says whose."),

    q(3, "The farmers lack water.", null, [
      w("Agricolae", "nom", "agricola", "farmer", "the farmers", "nom. pl."),
      w("aquā", "abl", "aqua", "water", "water", "abl. sg."),
      w("carent", "verb", "careō", "be without, lack; be free from", "(they) lack", "3rd pl. pres.", { after: "." })],
      [["aquam", 1, "acc. sg.", "preposition", "<i>Careō</i> never takes the object form: what is lacked stands in the ablative, <i>aquā</i>."],
       ["caret", 2, "3rd sg. pres.", "number", "<i>Caret</i> is for one. The farmers are several: <i>carent</i>."]],
      null,
      "Romans usually put the verb last: <i>agricolae aquā carent</i>.",
      [{ say: "Look at the verb: the farmers, one or several?", eliminates: "number" },
       { say: "After <i>careō</i>, which case says what is lacked?" }],
      "<i>Careō</i> takes the ablative with no preposition: <i>aquā carent</i>, they lack water. This is separation."),

    q(4, "out of Italy", "abl", [
      w("ex", null, "ex", "out of, from", "out of", "preposition"),
      w("Italiā", "abl", "Italia", "Italy", "Italy", "abl. sg.")],
      [["ē", 0, "preposition", "preposition", "Before a vowel only <i>ex</i>: <i>ex Italiā</i>. <i>Ē</i> stands before a consonant.", "ex"],
       ["in", 0, "preposition", "preposition", "<i>In</i> says where, or into. Out of a place: <i>ex</i>.", "in"],
       ["Italiae", 1, "gen. sg.", "whose", "<i>Italiae</i> says “of Italy”. After <i>ex</i>, the ablative: <i>Italiā</i>."]],
      ["preposition", "<i>Ex</i> stands right before <i>Italiā</i>."],
      null,
      [{ say: "Which case follows “out of”? Not the one that says whose.", eliminates: "whose" },
       { say: "<i>Ex</i> or <i>ē</i>? <i>Italiā</i> starts with a vowel." }],
      "<i>Ex</i> with the ablative says where from: <i>ex Italiā</i>. Before a vowel it is always <i>ex</i>, never <i>ē</i>."),

    q(5, "The farmer went away from the mountain.", null, [
      w("Agricola", "nom", "agricola", "farmer", "the farmer", "nom. sg."),
      AB("ā", "from"),
      w("monte", "abl", "mōns", "mountain", "the mountain", "abl. sg."),
      w("discessit", "verb", "discēdō", "go away, depart", "went away", "3rd sg. perf.", { after: "." })],
      [["montem", 2, "acc. sg.", "preposition", "<i>Montem</i> is the object form. After <i>ā</i>, the ablative: <i>monte</i>."],
       ["discessērunt", 3, "3rd pl. perf.", "number", "<i>Discessērunt</i> is for several. One farmer: <i>discessit</i>."]],
      ["preposition", "<i>Ā</i> stands right before <i>monte</i>."],
      "Romans usually put the verb last: <i>agricola ā monte discessit</i>.",
      [{ say: "Look at the verb: one farmer, or several?", eliminates: "number" },
       { say: "After <i>ā</i>, which case?" }],
      "<i>Ā</i> with the ablative says the place someone moves away from: <i>ā monte</i>. This is place from which."),

    q(6, "The lines of verse were read by the students.", null, [
      w("Versūs", "nom", "versus", "line of verse", "the lines of verse", "nom. pl."),
      AB(),
      w("discipulīs", "abl", "discipulus", "learner, pupil, student", "the students", "abl. pl."),
      w("lēctī", "verb", "legō", "pick out, choose; read", "(they) were read", "3rd pl. perf. passive", { pv: 4 }),
      w("sunt", "verb", "sum", "be", "(they) were read", "3rd pl. perf. passive", { pv: 3, of: 3, after: "." })],
      [["discipulōs", 2, "acc. pl.", "preposition", "<i>Discipulōs</i> is the object form. After <i>ā</i>, the agent: <i>discipulīs</i>."],
       ["lēcta", 3, "3rd pl. perf. passive", "gender", "<i>Lēcta</i> is neuter. <i>Versus</i> is masculine: <i>lēctī</i>."],
       ["est", 4, "3rd sg. pres.", "number", "<i>Est</i> is for one. The lines are several: <i>sunt</i>, beside <i>lēctī</i>."]],
      ["order", "Here <i>ā</i> stands right before <i>discipulīs</i>, and <i>lēctī</i> and <i>sunt</i> stand side by side."],
      "Romans usually put the agent before the verb: <i>versūs ā discipulīs lēctī sunt</i>.",
      [{ say: "Look at the verb: the lines, one or several? Which form of <i>sum</i>?", eliminates: "number" },
       { say: "<i>Versus</i> is masculine. Which participle?" }],
      "<i>Ā discipulīs</i>, <i>ā</i> and a person beside a passive verb, is the agent: by the students. <i>Lēctī</i> is masculine plural, as <i>versūs</i> is."),

    q(7, "We give the senate a supply of fruit.", null, [
      w("Senātuī", "dat", "senātus", "senate", "the senate", "dat. sg."),
      w("cōpiam", "acc", "cōpia", "abundance, supply", "a supply", "acc. sg."),
      w("frūctūs", "gen", "frūctus", "fruit; profit, benefit", "of fruit", "gen. sg.", { of: 1 }),
      w("damus", "verb", "dō", "give, offer", "we give", "1st pl. pres.", { after: "." })],
      [["frūctuum", 2, "gen. pl.", "noun-number", "<i>Frūctuum</i> is “of the fruits”. Fruit as a supply is one: <i>frūctūs</i>."],
       ["senātum", 0, "acc. sg.", "to-whom", "<i>Senātum</i> is the object form. To the senate: the dative, <i>senātuī</i>."],
       ["dant", 3, "3rd pl. pres.", "person", "<i>Dant</i> is they. We: <i>damus</i>, with <b>-mus</b>."]],
      ["order", "Here <i>frūctūs</i> stays beside <i>cōpiam</i>: a supply of fruit."],
      "Romans usually put the one who receives before the thing given: <i>senātuī cōpiam frūctūs damus</i>.",
      [{ say: "Look at the verb: “we”. Which ending?", eliminates: "person" },
       { say: "“To the senate”: which case? And “of fruit”: one, or several?" }],
      "<i>Senātuī</i>, with <b>-uī</b>, is the dative: to the senate. <i>Frūctūs</i>, the genitive, says of what: a supply of fruit."),

    q(8, "The poet holds the horn in his left hand.", null, [
      w("Poēta", "nom", "poēta", "poet", "the poet", "nom. sg."),
      w("cornū", "acc", "cornū", "horn", "the horn", "acc. sg."),
      w("in", null, "in", "in, on", "in", "preposition"),
      w("sinistrā", "abl", "sinister", "left, left-hand", "his left", "abl. sg.", { of: 4 }),
      w("manū", "abl", "manus", "hand", "hand", "abl. sg."),
      w("tenet", "verb", "teneō", "hold, keep, possess", "holds", "3rd sg. pres.", { after: "." })],
      [["sinistrō", 3, "abl. sg.", "gender", "<i>Sinistrō</i> is masculine. <i>Manus</i> is feminine: <i>sinistrā</i>."],
       ["cornua", 1, "acc. pl.", "noun-number", "<i>Cornua</i> is several horns. One horn: <i>cornū</i>."],
       ["manuī", 4, "dat. sg.", "preposition", "<i>Manuī</i> is the dative. After <i>in</i>, where: the ablative, <i>manū</i>."]],
      ["preposition", "<i>In</i> stands right before <i>sinistrā</i> and <i>manū</i>, which stay together."],
      "Romans usually put the verb last: <i>poēta cornū in sinistrā manū tenet</i>.",
      [{ say: "Look at the verb: one poet. <i>Manus</i> is feminine: which form of <i>sinister</i>?", eliminates: "gender" },
       { say: "After <i>in</i>, where: which case? One horn, or more?" }],
      "<i>Manus</i> is feminine, so its describing word is too: <i>sinistrā manū</i>. After <i>in</i>, where, the ablative."),

    q(9, "We hate delays.", null, [
      w("Morās", "acc", "mora", "delay", "delays", "acc. pl."),
      w("ōdimus", "verb", "ōdī", "hate", "we hate", "1st pl. perf.", { after: "." })],
      [["ōdērunt", 1, "3rd pl. perf.", "person", "<i>Ōdērunt</i> is they. We: <i>ōdimus</i>, with <b>-mus</b>."],
       ["moram", 0, "acc. sg.", "noun-number", "<i>Moram</i> is one delay. Delays: <i>morās</i>."]],
      null,
      "Romans usually put the verb last: <i>morās ōdimus</i>.",
      [{ say: "Look at the verb: “we”. Which ending?", eliminates: "person" },
       { say: "Delays: one, or more?" }],
      "<i>Ōdī</i> is perfect in form, but it speaks of now: <i>ōdimus</i>, we hate."),

    q(10, "The queen frees the city from fear.", null, [
      w("Rēgīna", "nom", "rēgīna", "queen", "the queen", "nom. sg."),
      w("urbem", "acc", "urbs", "city", "the city", "acc. sg."),
      w("metū", "abl", "metus", "fear, dread, anxiety", "from fear", "abl. sg."),
      w("līberat", "verb", "līberō", "free, liberate", "frees", "3rd sg. pres.", { after: "." })],
      [["metum", 2, "acc. sg.", "preposition", "<i>Metum</i> is the object form. From fear, beside <i>līberat</i>: the ablative, <i>metū</i>."],
       ["līberant", 3, "3rd pl. pres.", "number", "<i>Līberant</i> is for several. One queen: <i>līberat</i>."]],
      null,
      "Romans usually put the verb last: <i>rēgīna urbem metū līberat</i>.",
      [{ say: "Look at the verb: one queen, or several?", eliminates: "number" },
       { say: "Beside a verb of freeing, “from fear”: which case?" }],
      "Beside <i>līberō</i> a thing in the ablative alone says what someone is freed from: <i>metū</i>, from fear."),

    q(11, "The conspirators take the fruits.", null, [
      w("Coniūrātī", "nom", "coniūrātī", "conspirators", "the conspirators", "nom. pl."),
      w("frūctūs", "acc", "frūctus", "fruit; profit, benefit", "the fruits", "acc. pl."),
      w("capiunt", "verb", "capiō", "take, capture, seize, get", "(they) take", "3rd pl. pres.", { after: "." })],
      [["frūctum", 1, "acc. sg.", "noun-number", "<i>Frūctum</i> is one fruit. The fruits: <i>frūctūs</i>, with a long <b>-ūs</b>."],
       ["capit", 2, "3rd sg. pres.", "number", "<i>Capit</i> is for one. The conspirators are several: <i>capiunt</i>."]],
      null,
      "Romans usually put the verb last: <i>coniūrātī frūctūs capiunt</i>.",
      [{ say: "Look at the verb: the conspirators, one or several?", eliminates: "number" },
       { say: "The fruits: one, or more?" }],
      "<i>Frūctūs</i>, with <b>-ūs</b>, is here the object form of more than one: the fruits."),

    q(12, "We used to defend our city.", null, [
      w("Urbem", "acc", "urbs", "city", "city", "acc. sg."),
      w("nostram", "acc", "noster", "our, ours", "our", "acc. sg.", { of: 0 }),
      w("dēfendēbāmus", "verb", "dēfendō", "ward off; defend, protect", "we used to defend", "1st pl. impf.", { after: "." })],
      [["dēfendēbant", 2, "3rd pl. impf.", "person", "<i>Dēfendēbant</i> is they. We: <i>dēfendēbāmus</i>, with <b>-mus</b>."],
       ["nostrum", 1, "acc. sg.", "gender", "<i>Nostrum</i> is masculine or neuter. <i>Urbs</i> is feminine: <i>nostram</i>."]],
      ["order", "Here <i>nostram</i> stays beside <i>urbem</i>: our city."],
      "Romans usually put <i>noster</i> after its noun and the verb last: <i>urbem nostram dēfendēbāmus</i>.",
      [{ say: "Look at the verb: “we”. Which ending?", eliminates: "person" },
       { say: "<i>Urbs</i> is feminine. Which form of <i>noster</i>?" }],
      "<i>Dēfendēbāmus</i>, with <i>-ēbā-</i>, is the imperfect: we used to defend. <i>Nostram</i> is feminine, as <i>urbs</i> is.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["20l"] = {
    chapter: 20, grade: 8,
    method: [
      { title: "The verb", text: "Freeing, keeping away or lacking? What one is free from goes in the ablative, a thing often alone." },
      { title: "Fourth declension", text: "frūctus, manus: -us, -ūs, -uī, -um, -ū. cornū, genū: -ū in the singular. Manus is feminine." },
      { title: "Build it", text: "From a place: ā or ab, dē, ē or ex with the ablative. Before a vowel, ex, never ē." }
    ],
    files: [{
      id: "c20-lat", n: 10, title: "Say It in Latin",
      blurb: "Read the English and build the Latin: frūctūs, manū, ex and free from fear.",
      briefing: [
        { mood: "wave", say: "Now the other way round: English, as on your quizzes, and Latin words to build it with. Some of the Latin words are traps. Your class’s “you all” is my “you (pl.)”." },
        { mood: "point", show: "recap", say: "My method: the verb first. Freeing, keeping away or lacking? Then what one is free from goes in the ablative." },
        { mood: "think", say: "The fourth declension: <i>frūctus</i>, <i>frūctūs</i>, <i>frūctuī</i>, <i>frūctum</i>, <i>frūctū</i>. And <i>manus</i> is feminine: <i>manus bona</i>." },
        { mood: "think", say: "From a place: <i>ā</i> or <i>ab</i>, <i>dē</i>, <i>ē</i> or <i>ex</i>. Before a vowel, always <i>ex</i>: <i>ex urbe</i>." },
        { mood: "search", say: "Let’s write some Latin. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "abl", text: "metū līberat, frees from fear; cūrā caret, is free from care." },
        { k: "nom", text: "manus bona, a good hand: manus is feminine." },
        { k: "abl", text: "ex urbe, ā monte, dē caelō: place from which." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
