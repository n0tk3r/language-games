/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 34 (9th grade, Latin III), add-on "34l" (2.37).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["34l"] and has no other effect. The game loads it with the
 * files of chapter 34 (chapter 34's entry in js/courses.js names it in more) and adds its file after them.
 *
 * Strings named say / why / usual and the clue texts may contain the inline tags <b>, <i> and <u> only.
 * Everything else is plain text: the file title and blurb, recap items, the method, the translation, a word's
 * g, en and f, a decoy's t and f.
 *
 * Shape: the file has the shape of the files of CD_DATA (see the header of js/data.js). Its questions are of
 * type "sentence" with kind "translate" and to "la": the child reads the English (translation) and builds the
 * Latin from word tiles.
 *   words        the right Latin, word by word, in the usual order (each word is one tile)
 *   decoys       wrong tiles { t, w, f, k, say, lemma? }: a real form of the word w stands for (or of
 *                lemma), the form f, the slip k (mood, tense, person, number, describes, meaning, asked,
 *                gender, who-whom, whose, noun-number, command, voice, lookalike), say what the Inspector says
 *                when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in an order the order rule
 *                does not accept (left out where every order is right)
 *   usual        how Romans would usually say it, where more orders are right
 * Each word has its dictionary meaning g (shown on a tap before the answer), its meaning in this sentence en
 * and its form f. A describing word and a genitive have of, the index of their noun in words: the order rule
 * keeps them beside it.
 *
 * Deponent verbs: passive forms with an active meaning, so f says "deponent" where another verb's says "passive"
 * (sequimur: "1st pl. pres. deponent"). The perfect system is two words, the participle and a form of sum, each with pv,
 * the index of the other (rēgīna locūta est), and the participle agrees with the subject; so are the perfect of audeō
 * (fēminae ēgredī ausae sunt) and the perfect infinitive in a statement (eam nātam esse). Orders: sequere to one,
 * sequiminī to several; nōlī with the infinitive (sequī). Ūtor takes its object in the ablative (librīs meīs ūtuntur).
 *
 * CD_MORE["34l"] = {
 *   chapter: 34, grade: 9,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c34-lat  Say It in Latin: read the English as in the homework and build the Latin from word tiles; three
 *              phrases (in fortūnā adversā; tālium animārum; mīlitibus proficīscentibus), then twelve sentences.
 *   ]
 * }
 *
 * Words: chapters 1 to 34 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter. Forms: the tenses met so far and the four subjunctive tenses of chapters 28 to 30.
 */
(function (root) {
  "use strict";

  var LA_PROMPT = "Say it in Latin. Tap the words in order.";
  /* the dictionary meaning of ut */
  var UT_G = "so that, to; that; as, when";

  /** a word: form, job (case key, "pred", "verb" or null), headword, dictionary meaning, meaning here, form */
  function w(form, job, lemma, g, en, f, extra) {
    var o = { w: form, r: job, lemma: lemma, g: g, en: en, f: f };
    if (extra) { for (var k in extra) { o[k] = extra[k]; } }
    return o;
  }
  /** a question: number, the English, its case (a phrase) or null, words, decoys [[t, w, f, k, say, lemma?]],
      order [k, say] or null, usual, clues, why */
  function q(n, english, cs, words, decoys, order, usual, clues, why) {
    var o = { id: "c34-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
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


  var QUESTIONS = [
    q(1, "in adverse fortune", "abl", [
      w("in", null, "in", "in, on", "in", "preposition"),
      w("fortūnā", "abl", "fortūna", "fortune, luck", "fortune", "abl. sg."),
      w("adversā", "abl", "adversus", "opposite, adverse", "adverse", "abl. sg.", { of: 1 })],
      [["fortūnam", 1, "acc. sg.", "asked", "<i>In fortūnam</i> is “into fortune”. Where? The ablative: <i>fortūnā</i>."],
       ["adversō", 2, "abl. sg.", "gender", "<i>Adversō</i> is masculine or neuter. <i>Fortūna</i> is feminine: <i>adversā</i>."],
       ["fortūnīs", 1, "abl. pl.", "noun-number", "<i>Fortūnīs</i> is a plural. One fortune: <i>fortūnā</i>."]],
      ["preposition", "<i>In</i> stands before its phrase: <i>in fortūnā adversā</i>."],
      "Romans usually put such a word after its noun: <i>in fortūnā adversā</i>.",
      [{ say: "“In” tells where. Which case stands after <i>in</i> then?", eliminates: "asked" },
       { say: "Of which gender is <i>fortūna</i>?" }],
      "Where? <i>In</i> with the ablative: <i>in fortūnā</i>. <i>Adversus</i> goes like <i>bonus</i> and agrees: <i>adversā</i>."),

    q(2, "of such souls", "gen", [
      w("tālium", "gen", "tālis", "such, of such a sort", "such", "gen. pl.", { of: 1 }),
      w("animārum", "gen", "anima", "air, breath; soul, spirit", "of the souls", "gen. pl.")],
      [["tālibus", 0, "dat. pl.", "describes", "<i>Tālibus</i> is dative or ablative. “Of” is the genitive: <i>tālium</i>."],
       ["animae", 1, "gen. sg.", "noun-number", "<i>Animae</i> is “of one soul”. Of several souls: <i>animārum</i>."],
       ["animīs", 1, "dat. pl.", "whose", "<i>Animīs</i> is “to the souls”. “Of” is the genitive: <i>animārum</i>."]],
      null,
      "Romans usually put <i>tālis</i> before its noun: <i>tālium animārum</i>.",
      [{ say: "“Of” is a genitive. How does the genitive plural of <i>anima</i> end?", eliminates: "whose" },
       { say: "One soul, or more than one?" }],
      "<i>Tālis</i> is of the third declension, so its genitive plural is <i>tālium</i>. <i>Anima</i> is of the first: <i>animārum</i>."),

    q(3, "among the soldiers setting out", "acc", [
      w("inter", null, "inter", "between, among", "among", "preposition"),
      w("mīlitēs", "acc", "mīles", "soldier", "the soldiers", "acc. pl."),
      w("proficīscentēs", "acc", "proficīscor", "set out, start", "setting out", "acc. pl. pres. participle", { of: 1 })],
      [["profectōs", 2, "acc. pl. perf. participle", "participle", "<i>Profectōs</i> is “having set out”. “Setting out” has <b>-nt-</b>: <i>proficīscentēs</i>."],
       ["proficīscentem", 2, "acc. sg. pres. participle", "describes", "<i>Proficīscentem</i> goes with one soldier. <i>Mīlitēs</i> is a plural."],
       ["mīlitibus", 1, "dat. pl.", "asked", "<i>Mīlitibus</i> is dative or ablative. <i>Inter</i> takes the accusative: <i>mīlitēs</i>."]],
      ["preposition", "<i>Inter</i> stands before its phrase: <i>inter mīlitēs proficīscentēs</i>."],
      "Romans usually put the participle after its noun: <i>inter mīlitēs proficīscentēs</i>.",
      [{ say: "“Among” is <i>inter</i>. Does it take the accusative or the ablative?", eliminates: "asked" },
       { say: "“Setting out” is a present participle." }],
      "The present participle of a deponent looks active and is active: <i>proficīscēns</i>, plural <i>proficīscentēs</i>, “setting out”."),

    q(4, "At night we follow the star.", null, [
      w("Nocte", "abl", "nox", "night", "at night", "abl. sg."),
      w("stēllam", "acc", "stēlla", "star, planet", "the star", "acc. sg."),
      w("sequimur", "verb", "sequor", "follow", "we follow", "1st pl. pres. deponent", { after: "." })],
      [["sequuntur", 2, "3rd pl. pres. deponent", "person", "<i>Sequuntur</i> is “they follow”. “We” ends in <b>-mur</b>: <i>sequimur</i>."],
       ["sequēmur", 2, "1st pl. fut. deponent", "tense", "<i>Sequēmur</i> is “we will follow”. Now: <i>sequimur</i>."],
       ["sequāmur", 2, "1st pl. pres. deponent subjunctive", "mood", "<i>Sequāmur</i> is “let us follow”. A fact: <i>sequimur</i>."]],
      null,
      "Romans usually put the verb last: <i>Nocte stēllam sequimur</i>.",
      [{ say: "Look at the verb. Which ending of <i>sequor</i> is “we”?", eliminates: "person" },
       { say: "Now, later, or a wish?" }],
      "<i>Sequor</i> is deponent: a passive ending, <b>-mur</b>, and an active meaning. The star is its object: <i>stēllam</i>."),

    q(5, "The boys are trying to sleep.", null, [
      w("Puerī", "nom", "puer", "boy", "the boys", "nom. pl."),
      w("dormīre", "verb", "dormiō", "sleep", "to sleep", "infinitive"),
      w("cōnantur", "verb", "cōnor", "try, attempt", "(they) are trying", "3rd pl. pres. deponent", { after: "." })],
      [["cōnātur", 2, "3rd sg. pres. deponent", "number", "<i>Cōnātur</i> is one person. <i>Puerī</i> are several: <i>cōnantur</i>."],
       ["cōnābantur", 2, "3rd pl. impf. deponent", "tense", "<i>Cōnābantur</i> is “were trying”. Now: <i>cōnantur</i>."],
       ["dormiunt", 1, "3rd pl. pres.", "infinitive", "<i>Dormiunt</i> is “they sleep”. “To sleep” is an infinitive: <i>dormīre</i>."]],
      null,
      "Romans usually put the verb with a person last: <i>Puerī dormīre cōnantur</i>.",
      [{ say: "Look at the verb of <i>puerī</i>. One boy, or several?", eliminates: "number" },
       { say: "“To sleep”: which form is that?" }],
      "<i>Cōnor</i> is deponent: <i>cōnantur</i>, “they are trying”. It takes an infinitive, as “try” does: <i>dormīre</i>."),

    q(6, "The queen has spoken already.", null, [
      w("Rēgīna", "nom", "rēgīna", "queen", "the queen", "nom. sg."),
      w("iam", null, "iam", "now, already, soon", "already", "adverb"),
      w("locūta", "verb", "loquor", "say, speak, tell", "has spoken", "3rd sg. perf. deponent", { pv: 3 }),
      w("est", "verb", "sum", "be", "has spoken", "3rd sg. perf. deponent", { pv: 2, of: 2, after: "." })],
      [["locūtus", 2, "3rd sg. perf. deponent", "gender", "<i>Locūtus</i> is masculine. <i>Rēgīna</i> is feminine: <i>locūta</i>."],
       ["sunt", 3, "3rd pl. perf. deponent", "number", "<i>Sunt</i> goes with several people. One queen: <i>est</i>."],
       ["loquitur", [2, 3], "3rd sg. pres. deponent", "tense", "<i>Loquitur</i> is “is speaking”. “Has spoken” is <i>locūta est</i>."]],
      ["order", "Here <i>locūta</i> and <i>est</i> stand side by side: one verb, “has spoken”."],
      "Romans usually put the verb last: <i>Rēgīna iam locūta est</i>.",
      [{ say: "Look at the verb. Is it now, or is it done?", eliminates: "tense" },
       { say: "Of which gender is <i>rēgīna</i>?" }],
      "The perfect of a deponent is its participle with <i>sum</i>. The participle agrees with the subject: <i>rēgīna locūta est</i>."),

    q(7, "Follow (pl.) me, friends!", null, [
      w("Sequiminī", "verb", "sequor", "follow", "follow (pl.)", "imperative pl. deponent"),
      w("mē", "acc", "ego", "I", "me", "acc. sg.", { after: "," }),
      w("amīcī", "voc", "amīcus", "friend", "friends", "voc. pl.", { after: "!" })],
      [["sequere", 0, "imperative sg. deponent", "command", "<i>Sequere</i> is said to one friend. To several: <i>sequiminī</i>."],
       ["sequī", 0, "deponent infinitive", "infinitive", "<i>Sequī</i> is “to follow”. The order to several is <i>sequiminī</i>."],
       ["mihi", 1, "dat. sg.", "asked", "<i>Mihi</i> is “to me”. <i>Sequor</i> takes an object: <i>mē</i>."]],
      ["order", "The order stays whole: <i>sequiminī mē</i>. The friends stand before it or after it."],
      "Romans usually put the order first: <i>Sequiminī mē, amīcī!</i>",
      [{ say: "How many friends are spoken to? The verb must fit.", eliminates: "command" },
       { say: "“Me” is the object of <i>sequor</i>: which case?" }],
      "A deponent’s orders: <i>sequere</i> to one friend, <i>sequiminī</i> to several. The second is also the form for “you (pl.) follow”."),

    q(8, "Do not follow that man, daughter!", null, [
      w("Nōlī", "verb", "nōlō", "not wish, be unwilling", "do not", "imperative sg."),
      w("illum", "acc", "ille", "that", "that", "acc. sg.", { of: 2 }),
      w("virum", "acc", "vir", "man, hero", "man", "acc. sg."),
      w("sequī", "verb", "sequor", "follow", "follow", "deponent infinitive", { after: "," }),
      w("fīlia", "voc", "fīlia", "daughter", "daughter", "voc. sg.", { after: "!" })],
      [["nōlīte", 0, "imperative pl.", "command", "<i>Nōlīte</i> is said to more than one. To one daughter: <i>nōlī</i>."],
       ["sequere", 3, "imperative sg. deponent", "infinitive", "<i>Sequere</i> is the order “follow!”. Beside <i>nōlī</i> stands an infinitive: <i>sequī</i>."],
       ["virō", 2, "dat. sg.", "asked", "<i>Virō</i> is dative or ablative. <i>Sequor</i> takes an accusative: <i>virum</i>."]],
      ["order", "The order stays whole: <i>nōlī illum virum sequī</i>. The daughter stands apart."],
      "Romans usually put <i>nōlī</i> first: <i>Nōlī illum virum sequī, fīlia!</i>",
      [{ say: "How many daughters are spoken to? The verb must fit.", eliminates: "command" },
       { say: "Beside <i>nōlī</i> stands an infinitive: “to follow”." }],
      "“Do not” is <i>nōlī</i> with an infinitive. A deponent like <i>sequor</i> has an infinitive in <b>-ī</b>: <i>sequī</i>, “to follow”."),

    q(9, "They will set out at night without a leader.", null, [
      w("Nocte", "abl", "nox", "night", "at night", "abl. sg."),
      w("sine", null, "sine", "without", "without", "preposition"),
      w("duce", "abl", "dux", "leader, guide", "a leader", "abl. sg."),
      w("proficīscentur", "verb", "proficīscor", "set out, start", "they will set out", "3rd pl. fut. deponent", { after: "." })],
      [["proficīscuntur", 3, "3rd pl. pres. deponent", "tense", "<i>Proficīscuntur</i> is “they set out”, now. Later: <i>proficīscentur</i>."],
       ["proficīscētur", 3, "3rd sg. fut. deponent", "number", "<i>Proficīscētur</i> is one person. “They” ends in <b>-ntur</b>."],
       ["ducem", 2, "acc. sg.", "asked", "<i>Ducem</i> is the accusative. <i>Sine</i> takes the ablative: <i>duce</i>."]],
      ["preposition", "<i>Sine</i> stands right before its noun: <i>sine duce</i>."],
      "Romans usually put the time first and the verb last: <i>Nocte sine duce proficīscentur</i>.",
      [{ say: "Look at the verb: now, or later?", eliminates: "tense" },
       { say: "Which case does <i>sine</i> take?" }],
      "<i>Proficīscor</i> is of the third conjugation, so its future has <b>-e-</b>: <i>proficīscentur</i>, “they will set out”."),

    q(10, "Let us sit and look at the sea.", null, [
      w("Sedeāmus", "verb", "sedeō", "sit", "let us sit", "1st pl. pres. subjunctive"),
      w("et", null, "et", "and", "and", "conjunction"),
      w("mare", "acc", "mare", "sea", "the sea", "acc. sg."),
      w("spectēmus", "verb", "spectō", "look at, see", "let us look at", "1st pl. pres. subjunctive", { after: "." })],
      [["sedēmus", 0, "1st pl. pres.", "mood", "<i>Sedēmus</i> is a fact: we sit. A wish has <b>-eā-</b>: <i>sedeāmus</i>."],
       ["spectāmus", 3, "1st pl. pres.", "mood", "<i>Spectāmus</i> is a fact: we look at. A wish has <b>-ē-</b>: <i>spectēmus</i>."],
       ["maris", 2, "gen. sg.", "asked", "<i>Maris</i> is “of the sea”. <i>Spectō</i> takes an object: <i>mare</i>."]],
      ["order", "<i>Et</i> stands between the two wishes."],
      "Romans usually put each verb last in its half: <i>Sedeāmus et mare spectēmus</i>.",
      [{ say: "“Let us” is a wish. Which vowels does the verb <i>sedeō</i> take then?", eliminates: "mood" },
       { say: "<i>Spectō</i> is “look at”: no word for “at”." }],
      "Two wishes: <i>sedeāmus</i> with <b>-eā-</b>, <i>spectēmus</i> with <b>-ē-</b>. <i>Spectō</i> holds the “at”, so its object is <i>mare</i>."),

    q(11, "The students use my books.", null, [
      w("Discipulī", "nom", "discipulus", "learner, pupil, student", "the students", "nom. pl."),
      w("librīs", "abl", "liber", "book", "books", "abl. pl."),
      w("meīs", "abl", "meus", "my", "my", "abl. pl.", { of: 1 }),
      w("ūtuntur", "verb", "ūtor", "use; enjoy, experience", "(they) use", "3rd pl. pres. deponent", { after: "." })],
      [["librōs", 1, "acc. pl.", "asked", "<i>Ūtor</i> takes its object in the ablative, not in the accusative: <i>librīs</i>."],
       ["ūtentur", 3, "3rd pl. fut. deponent", "tense", "<i>Ūtentur</i> is “will use”. Now: <i>ūtuntur</i>."],
       ["ūtitur", 3, "3rd sg. pres. deponent", "number", "<i>Ūtitur</i> is one person. <i>Discipulī</i> are several: <i>ūtuntur</i>."]],
      ["describes", "<i>Meīs</i> stands beside its noun: <i>librīs meīs</i>."],
      "Romans usually put the verb last: <i>Discipulī librīs meīs ūtuntur</i>.",
      [{ say: "Look at the verb. Which case does <i>ūtor</i> take?", eliminates: "asked" },
       { say: "Now, or later? One student, or several?" }],
      "<i>Ūtor</i> is one of the few verbs with an object in the ablative: <i>librīs meīs</i>. English says simply “use my books”."),

    q(12, "I ask what you (sg.) are building here.", null, [
      w("Rogō", "verb", "rogō", "ask", "I ask", "1st sg. pres."),
      w("quid", "acc", "quis", "who?; what?", "what", "acc. sg.", { cl: true }),
      w("hīc", null, "hīc", "here", "here", "adverb", { cl: true }),
      w("mōliāris", "verb", "mōlior", "work at, build, plan", "you (sg.) are building", "2nd sg. pres. deponent subjunctive", { cl: true, after: "." })],
      [["mōlīris", 3, "2nd sg. pres. deponent", "mood", "<i>Mōlīris</i> is a plain fact. A question inside a sentence takes the subjunctive: <i>mōliāris</i>."],
       ["mōlīrēris", 3, "2nd sg. impf. deponent subjunctive", "tense", "<i>Mōlīrēris</i> goes with a past verb. After <i>rogō</i>: <i>mōliāris</i>."],
       ["quis", 1, "nom. sg.", "who-whom", "<i>Quis</i> is “who”. “What” is <i>quid</i>."]],
      ["order", "<i>Quid</i> opens its question: <i>quid hīc mōliāris</i>."],
      "Romans usually put the verb of the question last: <i>Rogō quid hīc mōliāris</i>.",
      [{ say: "The question hangs on <i>rogō</i>. Which mood does its own verb take?", eliminates: "mood" },
       { say: "Is <i>rogō</i> now, or past?" }],
      "<i>Mōlior</i> is of the fourth conjugation. Its present subjunctive has <b>-iā-</b>: <i>mōliāris</i>, after <i>rogō quid</i>."),

    q(13, "They came to speak with the king.", null, [
      w("Vēnērunt", "verb", "veniō", "come", "they came", "3rd pl. perf."),
      w("ut", null, "ut", UT_G, "to", "conjunction", { cl: true }),
      w("cum", null, "cum", "with", "with", "preposition", { cl: true }),
      w("rēge", "abl", "rēx", "king", "the king", "abl. sg.", { cl: true }),
      w("loquerentur", "verb", "loquor", "say, speak, tell", "speak", "3rd pl. impf. deponent subjunctive", { cl: true, after: "." })],
      [["loquantur", 4, "3rd pl. pres. deponent subjunctive", "tense", "<i>Loquantur</i> goes with a present verb. After the past <i>vēnērunt</i>: <i>loquerentur</i>."],
       ["loquēbantur", 4, "3rd pl. impf. deponent", "mood", "<i>Loquēbantur</i> is a fact: they were speaking. A purpose is a subjunctive: <i>loquerentur</i>."],
       ["rēgem", 3, "acc. sg.", "asked", "<i>Rēgem</i> is the accusative. <i>Cum</i> takes the ablative: <i>rēge</i>."]],
      ["preposition", "<i>Ut</i> opens the purpose, and <i>cum</i> stands right before <i>rēge</i>."],
      "Romans usually put the verb of the purpose last: <i>Vēnērunt ut cum rēge loquerentur</i>.",
      [{ say: "“To speak” tells a purpose. Which mood does the verb take after <i>ut</i>?", eliminates: "mood" },
       { say: "<i>Vēnērunt</i> is past. Which tense comes after it?" }],
      "Why they came: <i>ut</i> with the subjunctive. After a past verb it is the imperfect: <i>loquerentur</i>, from <i>loquere-</i>."),

    q(14, "The women dared to go out.", null, [
      w("Fēminae", "nom", "fēmina", "woman", "the women", "nom. pl."),
      w("ēgredī", "verb", "ēgredior", "go out", "to go out", "deponent infinitive"),
      w("ausae", "verb", "audeō", "dare", "(they) dared", "3rd pl. perf. deponent", { pv: 3 }),
      w("sunt", "verb", "sum", "be", "(they) dared", "3rd pl. perf. deponent", { pv: 2, of: 2, after: "." })],
      [["ausī", 2, "3rd pl. perf. deponent", "gender", "<i>Ausī</i> is masculine. <i>Fēminae</i> is feminine: <i>ausae</i>."],
       ["audent", [2, 3], "3rd pl. pres.", "tense", "<i>Audent</i> is “they dare”, now. “They dared” is <i>ausae sunt</i>."],
       ["ēgrediuntur", 1, "3rd pl. pres. deponent", "infinitive", "<i>Ēgrediuntur</i> is “they go out”. “To go out” is <i>ēgredī</i>."]],
      ["order", "Here <i>ausae</i> and <i>sunt</i> stand side by side: one verb, “dared”."],
      "Romans usually put the verb with a person last: <i>Fēminae ēgredī ausae sunt</i>.",
      [{ say: "Look at the verb of <i>fēminae</i>: they dared. Now, or past?", eliminates: "tense" },
       { say: "The participle agrees with <i>fēminae</i>." }],
      "<i>Audeō</i> is semi-deponent: active in the present, deponent in the perfect, <i>ausae sunt</i>. What they dared: <i>ēgredī</i>."),

    q(15, "I know that she was born here.", null, [
      w("Sciō", "verb", "sciō", "know", "I know", "1st sg. pres."),
      w("eam", "acc", "is", "he, she, it", "that she", "acc. sg.", { stmt: 3 }),
      w("hīc", null, "hīc", "here", "here", "adverb"),
      w("nātam", "verb", "nāscor", "be born; arise", "was born", "perf. deponent infinitive", { pv: 4, stmt: 1 }),
      w("esse", "verb", "sum", "be", "was born", "perf. deponent infinitive", { pv: 3, of: 3, after: "." })],
      [["nātum", 3, "perf. deponent infinitive", "gender", "<i>Nātum</i> is masculine or neuter. <i>Eam</i> is feminine: <i>nātam</i>."],
       ["nāscī", [3, 4], "deponent infinitive", "tense", "<i>Nāscī</i> is “is being born”, now. Before <i>sciō</i>: <i>nātam esse</i>."],
       ["ea", 1, "nom. sg.", "asked", "<i>Ea</i> is the subject form. An infinitive’s subject is accusative: <i>eam</i>."]],
      ["order", "Here <i>nātam</i> and <i>esse</i> stand side by side: one verb, “was born”."],
      "Romans often put the head verb before its statement: <i>Sciō eam hīc nātam esse</i>.",
      [{ say: "Look at the verb “was born”: at the same time as <i>sciō</i>, or before it?", eliminates: "tense" },
       { say: "Which case does an infinitive’s subject take?" }],
      "The perfect infinitive of a deponent is its participle with <i>esse</i>. The participle agrees with <i>eam</i>: <i>nātam esse</i>.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["34l"] = {
    chapter: 34, grade: 9,
    method: [
      { title: "Know the verb", text: "Is it deponent? Hortor, sequor, loquor, cōnor: “we follow” is a passive form in Latin, sequimur." },
      { title: "Build the past", text: "“Has spoken” is two words, the participle and sum. The participle takes the subject’s gender: locūta est." },
      { title: "Find the object", text: "Most deponents take an accusative, as other verbs do. Ūtor takes an ablative." }
    ],
    files: [{
      id: "c34-lat", n: 15, title: "Say It in Latin",
      blurb: "Read the English, build the Latin: “At night we follow the star”.",
      briefing: [
        { mood: "wave", say: "Now the other way: a sentence in English, and Latin words to build it with. Some are traps." },
        { mood: "point", show: "recap", say: "My method: know the verb. A deponent has only passive forms, so an active English verb becomes <i>sequimur</i> or <i>loquitur</i>." },
        { mood: "think", say: "Orders have forms of their own: <i>sequere!</i> to one person, <i>sequiminī!</i> to several. “To follow” is <i>sequī</i>." },
        { mood: "think", say: "The past is a participle with <i>sum</i>. Its ending follows the subject: <i>puer locūtus est</i>, but <i>puella locūta est</i>." },
        { mood: "search", say: "Let’s build some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "we follow: sequimur. they try: cōnantur." },
        { k: "verb", text: "follow! sequere, sequiminī. to follow: sequī." },
        { k: "verb", text: "the queen has spoken: rēgīna locūta est." },
        { k: "abl", text: "use my books: librīs meīs ūtī." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
