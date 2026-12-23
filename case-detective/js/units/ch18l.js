/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 18 (8th grade, Latin II), add-on "18l" (2.21).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["18l"] and has no other effect. The game loads it with the
 * files of chapter 18 (chapter 18's entry in js/courses.js names it in more) and adds its file after them: the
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
 *                lemma), the form f, the slip k (number, noun-number, whose, preposition, gender, meaning,
 *                tense, voice), say what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in an order the order rule
 *                does not accept (left out where every order is right)
 *   usual        why Romans would usually say it as the words stand, where more orders are right
 * Each word has its dictionary meaning g (shown on a tap before the answer), its meaning in this sentence en
 * and its form f. A describing word and a genitive have of, the index of their noun in words. A passive
 * verb's f says "passive" ("3rd sg. pres. passive", "passive infinitive"). Ā or ab and a person beside a
 * passive verb is the agent, "by"; a thing in the ablative with no preposition beside it is the means. The
 * English fixes each choice: one or several, the person, the tense ("used to be" for the imperfect, "will be"
 * for the future) and "by" with a person for the agent.
 *
 * CD_MORE["18l"] = {
 *   chapter: 18, grade: 8,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c18-lat  Say It in Latin: read the English as on the class's quizzes and build the Latin from word
 *              tiles; the passive of the first and second conjugations in the present, imperfect and future,
 *              the second singular in -ris, the infinitive with dēbet; the agent with ā, the means; cum, trāns,
 *              in; flūmen, genus, probitās, scientia, lūdus, clārus, deinde.
 *   ]
 * }
 *
 * Words: chapters 1 to 18 of the vocabulary file only. Every lemma is a headword of that file letter for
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
    var o = { id: "c18-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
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
    q(1, "The farmer is praised by the poet.", null, [
      w("Agricola", "nom", "agricola", "farmer", "the farmer", "nom. sg."),
      w("ā", null, "ā / ab", "from, away from; by", "by", "preposition"),
      w("poētā", "abl", "poēta", "poet", "the poet", "abl. sg."),
      w("laudātur", "verb", "laudō", "praise", "is praised", "3rd sg. pres. passive", { after: "." })],
      [["laudat", 3, "3rd sg. pres.", "voice", "<i>Laudat</i> is active: the farmer would praise. Here he receives the praise: <i>laudātur</i>."],
       ["poētam", 2, "acc. sg.", "preposition", "<i>Poētam</i> is the object form. After <i>ā</i>, the agent is the ablative: <i>poētā</i>."],
       ["laudantur", 3, "3rd pl. pres. passive", "number", "<i>Laudantur</i> is for several. One farmer is praised: <i>laudātur</i>."]],
      ["preposition", "<i>Ā</i> stands right before <i>poētā</i>."],
      "Romans usually put the verb last: <i>agricola ā poētā laudātur</i>.",
      [{ say: "Look at the verb: does the farmer praise, or is he praised?", eliminates: "voice" },
       { say: "“By the poet”: after <i>ā</i>, which case?" }],
      "<i>Laudātur</i> is the passive: the farmer receives the praise. <i>Ā poētā</i>, <i>ā</i> and a person in the ablative, is the agent: by the poet."),

    q(2, "You (sg.) are taught by the teachers.", null, [
      w("Ā", null, "ā / ab", "from, away from; by", "by", "preposition"),
      w("magistrīs", "abl", "magister", "teacher", "the teachers", "abl. pl."),
      w("docēris", "verb", "doceō", "teach", "you (sg.) are taught", "2nd sg. pres. passive", { after: "." })],
      [["docēs", 2, "2nd sg. pres.", "voice", "<i>Docēs</i> is active: you would teach. Here you receive the teaching: <i>docēris</i>."],
       ["docēminī", 2, "2nd pl. pres. passive", "number", "<i>Docēminī</i> is for you (pl.), several. One of you: <i>docēris</i>."],
       ["magistrō", 1, "abl. sg.", "noun-number", "<i>Magistrō</i>, dative or ablative, is one teacher. The teachers, several: <i>magistrīs</i>."]],
      ["preposition", "<i>Ā</i> stands right before <i>magistrīs</i>."],
      "Romans usually put the verb last: <i>ā magistrīs docēris</i>.",
      [{ say: "Look at the verb: do you teach, or are you taught?", eliminates: "voice" },
       { say: "“By the teachers”: one teacher, or several?" }],
      "<i>Docēris</i>, with the ending <b>-ris</b>, is the present passive: you (sg.) are taught. <i>Ā magistrīs</i> is the agent: by the teachers."),

    q(3, "across the great river", "acc", [
      w("trāns", null, "trāns", "across", "across", "preposition"),
      w("magnum", "acc", "magnus", "large, great", "great", "acc. sg.", { of: 2 }),
      w("flūmen", "acc", "flūmen", "river", "the river", "acc. sg.")],
      [["flūmine", 2, "abl. sg.", "preposition", "<i>Flūmine</i> is the ablative: by, with or from a river. After <i>trāns</i>, the accusative: <i>flūmen</i>."],
       ["flūmina", 2, "acc. pl.", "noun-number", "<i>Flūmina</i> is several rivers: the subject or object form. One river: <i>flūmen</i>."],
       ["magnam", 1, "acc. sg.", "gender", "<i>Magnam</i> is feminine. <i>Flūmen</i> is neuter: <i>magnum</i>."]],
      ["preposition", "<i>Trāns</i> stands first, and <i>magnum</i> beside <i>flūmen</i>."],
      "Romans usually put <i>magnus</i>, a word of size, before its noun: <i>trāns magnum flūmen</i>.",
      [{ say: "“Across the river”: after <i>trāns</i>, which case?", eliminates: "preposition" },
       { say: "<i>Flūmen</i> is neuter. Which form of <i>magnus</i>?" }],
      "<i>Trāns</i> takes the accusative: <i>flūmen</i>, a neuter, the same as its subject form. <i>Magnum</i> is neuter, one, the accusative, like it."),

    q(4, "A friend must be helped.", null, [
      w("Amīcus", "nom", "amīcus", "friend", "a friend", "nom. sg."),
      w("iuvārī", "verb", "iuvō", "help, aid, assist", "be helped", "passive infinitive"),
      w("dēbet", "verb", "dēbeō", "owe; ought, must", "must", "3rd sg. pres.", { after: "." })],
      [["iuvāre", 1, "infinitive", "voice", "<i>Iuvāre</i> is the active infinitive: to help. The friend receives the help: <i>iuvārī</i>."],
       ["dēbent", 2, "3rd pl. pres.", "number", "<i>Dēbent</i> is for several. One friend: <i>dēbet</i>."],
       ["amīcī", 0, "nom. pl.", "noun-number", "<i>Amīcī</i> is of one friend, or several friends as the subject. One friend: <i>amīcus</i>."]],
      null,
      "Romans usually put the verb last: <i>amīcus iuvārī dēbet</i>.",
      [{ say: "Look at the verb <i>dēbet</i> and its infinitive: to help, or to be helped?", eliminates: "voice" },
       { say: "One friend, or more?" }],
      "<i>Iuvārī</i>, with <b>-ārī</b>, is the passive infinitive: to be helped. With <i>dēbet</i>, “must”, it says “must be helped”."),

    q(5, "You (sg.) will be loved by the queen.", null, [
      w("Ā", null, "ā / ab", "from, away from; by", "by", "preposition"),
      w("rēgīnā", "abl", "rēgīna", "queen", "the queen", "abl. sg."),
      w("amāberis", "verb", "amō", "love, like", "you (sg.) will be loved", "2nd sg. fut. passive", { after: "." })],
      [["amāris", 2, "2nd sg. pres. passive", "tense", "<i>Amāris</i> has no <i>-be-</i>: now, you are loved. “Will be” has <i>-be-</i>: <i>amāberis</i>."],
       ["amābis", 2, "2nd sg. fut.", "voice", "<i>Amābis</i> is active: you will love. Here you receive the love: <i>amāberis</i>."],
       ["cum", 0, "preposition", "preposition", "<i>Cum rēgīnā</i> is with the queen, at her side. “By the queen” beside a passive verb: <i>ā</i>.", "cum"]],
      ["preposition", "<i>Ā</i> stands right before <i>rēgīnā</i>."],
      "Romans usually put the verb last: <i>ā rēgīnā amāberis</i>.",
      [{ say: "Look at the verb: “will be loved” is later. Which tense sign?", eliminates: "tense" },
       { say: "“By the queen”: <i>ā</i>, or <i>cum</i>?" }],
      "<i>Amāberis</i>, with <i>-be-</i> and <b>-ris</b>, is the future passive: you (sg.) will be loved. <i>Ā rēgīnā</i> is the agent: by the queen."),

    q(6, "of every kind", "gen", [
      w("omnis", "gen", "omnis", "every, all", "every", "gen. sg.", { of: 1 }),
      w("generis", "gen", "genus", "kind, type, sort", "of kind", "gen. sg.")],
      [["omnium", 0, "gen. pl.", "number", "<i>Omnium</i> is “of all”: several. Every kind, one: <i>omnis</i>."],
       ["genus", 1, "nom. sg.", "whose", "<i>Genus</i> is the subject or object form. “Of every kind” is the genitive: <i>generis</i>."],
       ["generum", 1, "gen. pl.", "noun-number", "<i>Generum</i> is of several kinds. Of one kind: <i>generis</i>."]],
      null,
      "Romans usually put <i>omnis</i> before its noun: <i>omnis generis</i>.",
      [{ say: "“Of every kind”: which case says of what?", eliminates: "whose" },
       { say: "Every kind: one, or several? Which form of <i>omnis</i>?" }],
      "“Of every kind” is the genitive, one: <i>generis</i>, from <i>genus</i>. The genitive of <i>omnis</i> is <i>omnis</i> too."),

    q(7, "The city is saved by the citizens’ honesty.", null, [
      w("Urbs", "nom", "urbs", "city", "the city", "nom. sg."),
      w("probitāte", "abl", "probitās", "uprightness, honesty", "by the honesty", "abl. sg."),
      w("cīvium", "gen", "cīvis", "citizen", "the citizens’", "gen. pl.", { of: 1 }),
      w("servātur", "verb", "servō", "preserve, save, keep, guard", "is saved", "3rd sg. pres. passive", { after: "." })],
      [["servat", 3, "3rd sg. pres.", "voice", "<i>Servat</i> is active: the city would save. Here the city is saved: <i>servātur</i>."],
       ["servantur", 3, "3rd pl. pres. passive", "number", "<i>Servantur</i> is for several. One city is saved: <i>servātur</i>."],
       ["cīvēs", 2, "nom. pl.", "whose", "<i>Cīvēs</i> is the subject or object form, several. Whose honesty: the genitive, <i>cīvium</i>."]],
      ["order", "<i>Cīvium</i> stands beside <i>probitāte</i>: whose honesty."],
      "Romans usually put the verb last: <i>urbs probitāte cīvium servātur</i>.",
      [{ say: "Look at the verb: does the city save, or is it saved?", eliminates: "voice" },
       { say: "By honesty, a thing: no <i>ā</i>. Whose honesty?" }],
      "<i>Servātur</i> is the passive: the city is saved. <i>Probitāte</i>, a thing in the ablative with no preposition, is the means; <i>cīvium</i> says whose."),

    q(8, "You (sg.) used to be praised by the girls.", null, [
      w("Ā", null, "ā / ab", "from, away from; by", "by", "preposition"),
      w("puellīs", "abl", "puella", "girl", "the girls", "abl. pl."),
      w("laudābāris", "verb", "laudō", "praise", "used to be praised", "2nd sg. impf. passive", { after: "." })],
      [["laudābās", 2, "2nd sg. impf.", "voice", "<i>Laudābās</i> is active: you used to praise. Here you receive the praise: <i>laudābāris</i>."],
       ["laudāberis", 2, "2nd sg. fut. passive", "tense", "<i>Laudāberis</i> has <i>-be-</i>: later, you will be praised. “Used to” has <i>-bā-</i>: <i>laudābāris</i>."],
       ["puellās", 1, "acc. pl.", "preposition", "<i>Puellās</i> is the object form. After <i>ā</i>, the agent is the ablative: <i>puellīs</i>."]],
      ["preposition", "<i>Ā</i> stands right before <i>puellīs</i>."],
      "Romans usually put the verb last: <i>ā puellīs laudābāris</i>.",
      [{ say: "Look at the verb: “used to be” is the past. Which tense sign?", eliminates: "tense" },
       { say: "Do you praise, or are you praised? After <i>ā</i>, which case?" }],
      "<i>Laudābāris</i>, with <i>-bā-</i> and <b>-ris</b>, is the imperfect passive: you (sg.) used to be praised. <i>Ā puellīs</i> is the agent."),

    q(9, "with the famous consul", "abl", [
      w("cum", null, "cum", "with", "with", "preposition"),
      w("cōnsule", "abl", "cōnsul", "consul", "the consul", "abl. sg."),
      w("clārō", "abl", "clārus", "clear, bright; famous", "famous", "abl. sg.", { of: 1 })],
      [["cōnsulem", 1, "acc. sg.", "preposition", "<i>Cōnsulem</i> is the object form. After <i>cum</i>, the ablative: <i>cōnsule</i>."],
       ["cōnsulibus", 1, "abl. pl.", "noun-number", "<i>Cōnsulibus</i> is several consuls: to or for, by or with. One consul: <i>cōnsule</i>."],
       ["clārā", 2, "abl. sg.", "gender", "<i>Clārā</i> is feminine. A consul is masculine: <i>clārō</i>."]],
      ["preposition", "<i>Cum</i> stands first, and <i>clārō</i> beside <i>cōnsule</i>."],
      "Romans usually put the adjective after its noun: <i>cum cōnsule clārō</i>.",
      [{ say: "“With the consul”, at his side: after <i>cum</i>, which case?", eliminates: "preposition" },
       { say: "One consul, or more? Which form of <i>clārus</i>?" }],
      "<i>Cum</i>, “with”, takes the ablative: <i>cōnsule</i>. <i>Clārō</i> is masculine, one, the ablative, like it: the famous consul."),

    q(10, "The poems will be recited by the boys.", null, [
      w("Carmina", "nom", "carmen", "song, poem", "the poems", "nom. pl."),
      w("ā", null, "ā / ab", "from, away from; by", "by", "preposition"),
      w("puerīs", "abl", "puer", "boy", "the boys", "abl. pl."),
      w("recitābuntur", "verb", "recitō", "read aloud, recite", "(they) will be recited", "3rd pl. fut. passive", { after: "." })],
      [["recitābantur", 3, "3rd pl. impf. passive", "tense", "<i>Recitābantur</i> has <i>-ba-</i>: were being recited. “Will be” has <i>-bu-</i>: <i>recitābuntur</i>."],
       ["recitābunt", 3, "3rd pl. fut.", "voice", "<i>Recitābunt</i> is active: they will recite. Here the poems are recited: <i>recitābuntur</i>."],
       ["recitābitur", 3, "3rd sg. fut. passive", "number", "<i>Recitābitur</i> is for one. The poems are several: <i>recitābuntur</i>."]],
      ["preposition", "<i>Ā</i> stands right before <i>puerīs</i>."],
      "Romans usually put the verb last: <i>carmina ā puerīs recitābuntur</i>.",
      [{ say: "Look at the verb: “will be recited” is later. Which tense sign?", eliminates: "tense" },
       { say: "Do the poems recite, or are they recited? One, or several?" }],
      "<i>Recitābuntur</i>, with <i>-bu-</i> and <b>-ntur</b>, is the future passive: will be recited. <i>Ā puerīs</i> is the agent: by the boys."),

    q(11, "Knowledge is taught in our school.", null, [
      w("Scientia", "nom", "scientia", "knowledge", "knowledge", "nom. sg."),
      w("in", null, "in", "in, on", "in", "preposition"),
      w("lūdō", "abl", "lūdus", "game, sport; school", "the school", "abl. sg."),
      w("nostrō", "abl", "noster", "our, ours", "our", "abl. sg.", { of: 2 }),
      w("docētur", "verb", "doceō", "teach", "is taught", "3rd sg. pres. passive", { after: "." })],
      [["sapientia", 0, "nom. sg.", "meaning", "<i>Sapientia</i> is wisdom, another word. Knowledge: <i>scientia</i>.", "sapientia"],
       ["lūdum", 2, "acc. sg.", "preposition", "<i>Lūdum</i> is the object form: after <i>in</i>, into. “In the school” is the ablative: <i>lūdō</i>."],
       ["docet", 4, "3rd sg. pres.", "voice", "<i>Docet</i> is active: knowledge would teach. Here it is taught: <i>docētur</i>."]],
      ["preposition", "<i>Lūdō</i> and <i>nostrō</i> stand together, with <i>in</i> right before them."],
      "Romans usually put the verb last: <i>scientia in lūdō nostrō docētur</i>.",
      [{ say: "Look at the verb: does knowledge teach, or is it taught?", eliminates: "voice" },
       { say: "“In the school”: after <i>in</i>, which case? And knowledge, or wisdom?" }],
      "<i>Docētur</i> is the present passive: knowledge is taught. <i>In lūdō nostrō</i>, <i>in</i> and the ablative, says where: in our school."),

    q(12, "Then we will be warned by the king.", null, [
      w("Deinde", null, "deinde", "thereupon, next, then", "then", "adverb"),
      w("ā", null, "ā / ab", "from, away from; by", "by", "preposition"),
      w("rēge", "abl", "rēx", "king", "the king", "abl. sg."),
      w("monēbimur", "verb", "moneō", "remind, advise, warn", "we will be warned", "1st pl. fut. passive", { after: "." })],
      [["monēbāmur", 3, "1st pl. impf. passive", "tense", "<i>Monēbāmur</i> has <i>-bā-</i>: we used to be warned. “Will be” has <i>-bi-</i>: <i>monēbimur</i>."],
       ["monēbimus", 3, "1st pl. fut.", "voice", "<i>Monēbimus</i> is active: we will warn. Here we receive the warning: <i>monēbimur</i>."],
       ["rēgem", 2, "acc. sg.", "preposition", "<i>Rēgem</i> is the object form. After <i>ā</i>, the agent is the ablative: <i>rēge</i>."]],
      ["preposition", "<i>Ā</i> stands right before <i>rēge</i>."],
      "Romans usually put <i>deinde</i> first and the verb last: <i>deinde ā rēge monēbimur</i>.",
      [{ say: "Look at the verb: “will be warned” is later. Which tense sign?", eliminates: "tense" },
       { say: "Do we warn, or are we warned? After <i>ā</i>, which case?" }],
      "<i>Monēbimur</i>, with <i>-bi-</i> and <b>-mur</b>, is the future passive: we will be warned. <i>Ā rēge</i> is the agent: by the king.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["18l"] = {
    chapter: 18, grade: 8,
    method: [
      { title: "The verb", text: "Does the subject act, or receive the action? Here the passive’s endings are -or, -ris, -tur, -mur, -minī, -ntur." },
      { title: "By whom, by what", text: "By a person: ā or ab and the ablative, the agent. By a thing: the ablative alone, the means." },
      { title: "Build it", text: "The subject, then by whom or by what, and the verb last: as Romans usually say it." }
    ],
    files: [{
      id: "c18-lat", n: 10, title: "Say It in Latin",
      blurb: "Read the English and build the Latin: the passive, the agent and the means.",
      briefing: [
        { mood: "wave", say: "Now the other way round: English, as on your quizzes, and Latin words to build it with. Some of the Latin words are traps. Your class’s “you all” is my “you (pl.)”." },
        { mood: "point", show: "recap", say: "My method: the verb first. Does the subject act, or receive the action? Then by whom, or by what." },
        { mood: "think", say: "When the subject receives the action, the verb is passive: <i>vocātur</i>, he / she / it is called." },
        { mood: "think", say: "<i>Ā</i> or <i>ab</i> and a person beside a passive verb is the agent: “by”. Here a thing in the ablative with no preposition is the means." },
        { mood: "search", say: "Let’s write some Latin. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "nom", text: "Nauta vocātur: the sailor is called. Nautae vocantur: the sailors are called." },
        { k: "abl", text: "ā patre, by the father: the agent. verbīs, by words: the means." },
        { k: "verb", text: "tenēbāmur, we used to be held; tenēbimur, we will be held." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
