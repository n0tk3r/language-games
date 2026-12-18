/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 13 (7th grade, Latin IB), add-on "13l" (2.16).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["13l"] and has no other effect. The game loads it with the
 * files of chapter 13 (chapter 13's entry in js/courses.js names it in more) and adds its file after them: the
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
 *   case         a phrase only: the case its English asks (nom, gen, dat, acc, abl)
 *   decoys       wrong tiles { t, w, f, k, say, lemma? }: a real form of the word w stands for (or of
 *                lemma), the form f, the slip k (number, person, whose, to-whom, meaning, preposition,
 *                tense), say what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in an order the order rule
 *                does not accept (left out where every order is right)
 *   usual        why Romans would usually say it as the words stand, where more orders are right
 * Each word has its dictionary meaning g (shown on a tap before the answer), its meaning in this sentence en
 * and its form f. A describing word has of, the index of its noun in words. The English fixes each choice:
 * "his own" is suus; "his (the poet’s)" is eius; "the doctor himself" is ipse; "praise themselves" is sē;
 * "with her (the queen herself)" is sēcum.
 *
 * CD_MORE["13l"] = {
 *   chapter: 13, grade: 7,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c13-lat  Say It in Latin: read the English as on the class's quizzes and build the Latin from word
 *              tiles; the reflexive sē, sibi, sēcum (and nōs of the first person), suus beside eius, ipse in
 *              three cases (ipse, ipsīus, ipsum), quisque with suus; dīvitiae with a plural verb; per and ante
 *              with the accusative, ōlim; alō (aluērunt), dīligō, iungō (iūnxit) and stō (stetit).
 *   ]
 * }
 *
 * Words: chapters 1 to 13 of the vocabulary file only. Every lemma is a headword of that file letter for letter.
 * Every tile, right or decoy, is a real form of its word.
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
    var o = { id: "c13-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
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
    q(1, "through the fields", "acc", [
      w("per", null, "per", "through", "through", "preposition"),
      w("agrōs", "acc", "ager", "field", "the fields", "acc. pl.")],
      [["agrīs", 1, "abl. pl.", "preposition", "<i>Per</i> takes the accusative: <i>per agrōs</i>, not the ablative <i>agrīs</i>."],
       ["agrum", 1, "acc. sg.", "noun-number", "<i>Agrum</i> is one field. “The fields” is more than one: <i>agrōs</i>."]],
      ["preposition", "<i>Per</i> stands right before <i>agrōs</i>."],
      null,
      [{ say: "After <i>per</i>: which case?", eliminates: "preposition" },
       { say: "One field, or more than one?" }],
      "<i>Per</i>, “through”, takes the accusative: <i>per agrōs</i>, with <b>-ōs</b>."),

    q(2, "of the king himself", "gen", [
      w("rēgis", "gen", "rēx", "king", "of the king", "gen. sg."),
      w("ipsīus", "gen", "ipse", "himself, herself, itself", "himself", "gen. sg.", { of: 0 })],
      [["ipsī", 1, "dat. sg.", "whose", "<i>Ipsī</i> is “to the king himself”, or “they themselves”. “Of” is the genitive: <i>ipsīus</i>."],
       ["rēgum", 0, "gen. pl.", "noun-number", "<i>Rēgum</i> is “of the kings”, more than one. One king: <i>rēgis</i>."]],
      null,
      "Romans usually put <i>ipse</i> after its noun: <i>rēgis ipsīus</i>.",
      [{ say: "“Of the king” asks the genitive. What is the genitive of <i>ipse</i>?", eliminates: "whose" },
       { say: "One king, or more than one?" }],
      "“Of” is the genitive: <i>rēgis</i>, and <i>ipsīus</i>, the genitive singular of <i>ipse</i> in every gender."),

    q(3, "The queens see themselves.", null, [
      w("Rēgīnae", "nom", "rēgīna", "queen", "the queens", "nom. pl."),
      w("sē", "acc", "suī", "himself, herself, themselves", "themselves", "acc. pl."),
      w("vident", "verb", "videō", "see", "(they) see", "3rd pl. pres.", { after: "." })],
      [["eās", 1, "acc. pl.", "meaning", "<i>Eās</i> is “them”, other women. “Themselves” points back to the subject: <i>sē</i>.", "is"],
       ["videt", 2, "3rd sg. pres.", "number", "<i>Videt</i> is “she sees”. The queens are more than one: <i>vident</i>."]],
      null,
      "Romans usually put the verb last: <i>rēgīnae sē vident</i>.",
      [{ say: "Look at the verb: more than one queen. Which ending?", eliminates: "number" },
       { say: "“Themselves” or “them”: which word points back to the subject?" }],
      "<i>Sē</i> points back to the subject: the queens see themselves. <i>Eās</i> would be other women."),

    q(4, "in front of the poet himself", "acc", [
      w("ante", null, "ante", "before, in front of", "in front of", "preposition"),
      w("poētam", "acc", "poēta", "poet", "the poet", "acc. sg."),
      w("ipsum", "acc", "ipse", "himself, herself, itself", "himself", "acc. sg.", { of: 1 })],
      [["poētā", 1, "abl. sg.", "preposition", "<i>Ante</i> takes the accusative: <i>ante poētam</i>, not the ablative <i>poētā</i>."],
       ["ipsam", 2, "acc. sg.", "gender", "<i>Ipsam</i> is feminine. <i>Poētam</i> ends in <b>-am</b>, but a poet is a man: <i>ipsum</i>."]],
      ["preposition", "<i>Ante</i> comes first; after it, <i>poētam</i> and <i>ipsum</i> stay side by side."],
      "Romans usually put <i>ipse</i> after its noun: <i>ante poētam ipsum</i>.",
      [{ say: "After <i>ante</i>: which case?", eliminates: "preposition" },
       { say: "Is a poet masculine or feminine? Which form of <i>ipse</i>?" }],
      "<i>Ante</i>, “in front of”, takes the accusative: <i>poētam</i>. Here <i>ipsum</i> is masculine: a poet is a man."),

    q(5, "The poet saves his own gifts for himself.", null, [
      w("Poēta", "nom", "poēta", "poet", "the poet", "nom. sg."),
      w("dōna", "acc", "dōnum", "gift, present", "gifts", "acc. pl."),
      w("sua", "acc", "suus", "his own, her own", "his own", "acc. pl.", { of: 1 }),
      w("sibi", "dat", "suī", "himself, herself, themselves", "for himself", "dat. sg."),
      w("servat", "verb", "servō", "save, keep", "saves", "3rd sg. pres.", { after: "." })],
      [["eī", 3, "dat. sg.", "meaning", "<i>Eī</i> is “for him”, another man. “For himself” points back to the poet: <i>sibi</i>.", "is"],
       ["suās", 2, "acc. pl.", "gender", "<i>Suās</i> is feminine. <i>Dōnum</i> is neuter: <i>sua</i>."],
       ["servant", 4, "3rd pl. pres.", "number", "<i>Servant</i> is “they save”. The poet is one: <i>servat</i>."]],
      ["describes", "<i>Sua</i> stays by <i>dōna</i>: keep the two side by side."],
      "Romans usually put <i>suus</i> after its noun and the verb last: <i>poēta dōna sua sibi servat</i>.",
      [{ say: "Look at the verb: the poet, one person. Which ending?", eliminates: "number" },
       { say: "“For himself” points back to the poet. Which word? And is <i>dōnum</i> neuter?" }],
      "<i>Sibi</i>, the dative of <i>suī</i>, is “for himself”. <i>Sua</i> agrees with <i>dōna</i>: his own gifts."),

    q(6, "The queen has books with her (the queen herself).", null, [
      w("Rēgīna", "nom", "rēgīna", "queen", "the queen", "nom. sg."),
      w("librōs", "acc", "liber", "book", "books", "acc. pl."),
      w("sēcum", "abl", "suī", "himself, herself, themselves", "with her", "abl. sg."),
      w("habet", "verb", "habeō", "have", "has", "3rd sg. pres.", { after: "." })],
      [["cum", 2, "preposition", "preposition", "<i>Cum</i> alone is “with”, but with <i>sē</i> Latin puts it on the end, in one word: <i>sēcum</i>.", "cum"],
       ["sē", 2, "abl. sg.", "preposition", "<i>Sē</i> alone has no “with”. With <i>sē</i>, <i>cum</i> goes on the end: <i>sēcum</i>."],
       ["habent", 3, "3rd pl. pres.", "number", "<i>Habent</i> is “they have”. The queen is one: <i>habet</i>."]],
      null,
      "Romans usually put the verb last: <i>rēgīna librōs sēcum habet</i>.",
      [{ say: "Look at the verb: the queen, one person. Which ending?", eliminates: "number" },
       { say: "“With her”, the queen herself: where does <i>cum</i> go with <i>sē</i>?" }],
      "With <i>sē</i>, <i>cum</i> goes on the end: <i>sēcum</i>, with her, the queen herself."),

    q(7, "We often esteem ourselves.", null, [
      w("Nōs", "acc", "ego", "I", "ourselves", "acc. pl."),
      w("saepe", null, "saepe", "often", "often", "adverb"),
      w("dīligimus", "verb", "dīligō", "esteem, love", "we esteem", "1st pl. pres.", { after: "." })],
      [["sē", 0, "acc. pl.", "meaning", "<i>Sē</i>, “himself” or “themselves”, is for the third person. “Ourselves” is <i>nōs</i>.", "suī"],
       ["dīligunt", 2, "3rd pl. pres.", "person", "<i>Dīligunt</i> is “they esteem”. “We” is <i>dīligimus</i>."]],
      null,
      "Romans usually put the verb last: <i>nōs saepe dīligimus</i>.",
      [{ say: "Look at the verb: “we esteem”. Which ending?", eliminates: "person" },
       { say: "“Ourselves”: <i>sē</i> is only for he, she or they. Which word, then?" }],
      "<i>Dīligimus</i>, with <b>-imus</b>, is “we esteem”. For “ourselves” Latin uses <i>nōs</i>; <i>sē</i> is the third person."),

    q(8, "His (the poet’s) son stood there.", null, [
      w("Fīlius", "nom", "fīlius", "son", "son", "nom. sg."),
      w("eius", "gen", "is", "he, she, it", "his", "gen. sg.", { of: 0 }),
      w("ibi", null, "ibi", "there", "there", "adverb"),
      w("stetit", "verb", "stō", "stand", "stood", "3rd sg. perf.", { after: "." })],
      [["suus", 1, "nom. sg.", "meaning", "<i>Suus</i> points back to the subject. The poet is not the subject here: his (the poet’s) is <i>eius</i>.", "suus"],
       ["stat", 3, "3rd sg. pres.", "tense", "<i>Stat</i> is “stands”, now. “Stood” is the perfect: <i>stetit</i>."]],
      ["describes", "<i>Eius</i> stays by <i>fīlius</i>: keep the two side by side."],
      "Romans usually put <i>eius</i> after its noun and the verb last: <i>fīlius eius ibi stetit</i>.",
      [{ say: "Look at the verb: “stood”, done. Which form of <i>stō</i>?", eliminates: "tense" },
       { say: "His, the poet’s: another man than the subject. <i>Eius</i> or <i>suus</i>?" }],
      "<i>Eius</i> is “his”, another man’s: the poet’s son. <i>Stō</i> has the perfect <i>stetī</i>: <i>stetit</i>, stood."),

    q(9, "The doctor himself blames himself.", null, [
      w("Medicus", "nom", "medicus", "doctor", "the doctor", "nom. sg."),
      w("ipse", "nom", "ipse", "himself, herself, itself", "himself", "nom. sg."),
      w("sē", "acc", "suī", "himself, herself, themselves", "himself", "acc. sg."),
      w("culpat", "verb", "culpō", "blame", "blames", "3rd sg. pres.", { after: "." })],
      [["eum", 2, "acc. sg.", "meaning", "<i>Eum</i> is “him”, another man. “Blames himself” points back to the doctor: <i>sē</i>.", "is"],
       ["ipsum", 2, "acc. sg.", "meaning", "<i>Ipsum</i> only stresses: “the very man”. The object that points back is <i>sē</i>.", "ipse"],
       ["culpant", 3, "3rd pl. pres.", "number", "<i>Culpant</i> is “they blame”. The doctor is one: <i>culpat</i>."]],
      null,
      "Romans usually put the verb last, and <i>ipse</i> by <i>medicus</i> or by <i>sē</i>: <i>medicus ipse sē culpat</i>.",
      [{ say: "Look at the verb: the doctor, one person. Which ending?", eliminates: "number" },
       { say: "Two “himself” words: which one stresses, and which one points back?" }],
      "<i>Ipse</i> stresses the doctor; <i>sē</i>, the object, points back to him: he blames himself."),

    q(10, "The king joined his own friends to the consul.", null, [
      w("Rēx", "nom", "rēx", "king", "the king", "nom. sg."),
      w("amīcōs", "acc", "amīcus", "friend", "friends", "acc. pl."),
      w("suōs", "acc", "suus", "his own, her own", "his own", "acc. pl.", { of: 1 }),
      w("cōnsulī", "dat", "cōnsul", "consul", "to the consul", "dat. sg."),
      w("iūnxit", "verb", "iungō", "join", "joined", "3rd sg. perf.", { after: "." })],
      [["eōrum", 2, "gen. pl.", "meaning", "<i>Eōrum</i> is “their”, other people’s. “His own” points back to the king: <i>suōs</i>.", "is"],
       ["suās", 2, "acc. pl.", "gender", "<i>Suās</i> is feminine. Friends here are masculine: <i>suōs</i>."],
       ["iūnxērunt", 4, "3rd pl. perf.", "number", "<i>Iūnxērunt</i> is “they joined”. The king is one: <i>iūnxit</i>."]],
      ["describes", "<i>Suōs</i> stays by <i>amīcōs</i>: keep the two side by side."],
      "Romans usually put <i>suus</i> after its noun and the verb last: <i>rēx amīcōs suōs cōnsulī iūnxit</i>.",
      [{ say: "Look at the verb: the king, one person, joined. Which ending?", eliminates: "number" },
       { say: "“His own” friends: which word points back to the king?" }],
      "<i>Iungō</i> has the perfect <i>iūnxī</i>: <i>iūnxit</i>, joined. <i>Suōs</i> agrees with <i>amīcōs</i>: his own friends."),

    q(11, "Each one loves his own daughter.", null, [
      w("Quisque", "nom", "quisque", "each one, each person", "each one", "nom. sg."),
      w("fīliam", "acc", "fīlia", "daughter", "daughter", "acc. sg."),
      w("suam", "acc", "suus", "his own, her own", "his own", "acc. sg.", { of: 1 }),
      w("dīligit", "verb", "dīligō", "esteem, love", "loves", "3rd sg. pres.", { after: "." })],
      [["eius", 2, "gen. sg.", "meaning", "<i>Eius</i> is “his”, another man’s. “His own” points back to each one: <i>suam</i>.", "is"],
       ["suum", 2, "acc. sg.", "gender", "<i>Suum</i> is masculine or neuter. A daughter is feminine: <i>suam</i>."],
       ["dīligunt", 3, "3rd pl. pres.", "number", "<i>Dīligunt</i> is “they love”. Each one is one: <i>dīligit</i>."]],
      ["describes", "<i>Suam</i> stays by <i>fīliam</i>: keep the two side by side."],
      "Romans usually put <i>suus</i> after its noun and the verb last: <i>quisque fīliam suam dīligit</i>.",
      [{ say: "Look at the verb: each one, one person. Which ending?", eliminates: "number" },
       { say: "Is a daughter feminine? And which word says “his own”?" }],
      "<i>Quisque</i> takes a singular verb: <i>dīligit</i>. <i>Suam</i> agrees with <i>fīliam</i>: his own daughter."),

    q(12, "Riches once nourished the poets.", null, [
      w("Dīvitiae", "nom", "dīvitiae", "riches, wealth", "riches", "nom. pl."),
      w("ōlim", null, "ōlim", "once, long ago", "once", "adverb"),
      w("poētās", "acc", "poēta", "poet", "the poets", "acc. pl."),
      w("aluērunt", "verb", "alō", "nourish, support", "(they) nourished", "3rd pl. perf.", { after: "." })],
      [["aluit", 3, "3rd sg. perf.", "number", "<i>Aluit</i> is “it nourished”, one subject. <i>Dīvitiae</i> is plural: <i>aluērunt</i>."],
       ["poētae", 2, "nom. pl.", "who-whom", "<i>Poētae</i> would do the nourishing. The poets are nourished, the object: <i>poētās</i>."]],
      null,
      "Romans usually put the verb last: <i>dīvitiae ōlim poētās aluērunt</i>.",
      [{ say: "Look at the verb: <i>dīvitiae</i> has only plural forms. Which ending?", eliminates: "number" },
       { say: "The poets are nourished. Which case is the object?" }],
      "<i>Dīvitiae</i> is plural, so the verb is plural: <i>aluērunt</i>, from <i>aluī</i>. <i>Ōlim</i>: once.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["13l"] = {
    chapter: 13, grade: 7,
    method: [
      { title: "Find the doer", text: "Who does it, and how many? “Himself”, “his own” point back to that doer: sē, suus." },
      { title: "Give each its job", text: "“His own” is suus, “his (the poet’s)” eius. ipse only stresses. per and ante take the accusative." },
      { title: "Match the endings", text: "suus and ipse take their noun’s gender, number and case: suam fīliam, poētam ipsum. “With her (herself)” is sēcum, one word." }
    ],
    files: [{
      id: "c13-lat", n: 10, title: "Say It in Latin",
      blurb: "Read the English, like your quiz, and build the Latin: sē, suus, ipse.",
      briefing: [
        { mood: "wave", say: "Now the other way round: English, as on your quizzes, and Latin words to build it with. Some of the Latin words are traps. Your class’s “you all” is my “you (pl.)”." },
        { mood: "point", show: "recap", say: "My method: find who does it, give each word the ending of its job, then check that the words match." },
        { mood: "think", say: "“Praises himself” points back to the doer: <i>sē</i>. “His own” is <i>suus</i>. But “his (the poet’s)”, another man’s, is <i>eius</i>." },
        { mood: "think", say: "“The doctor himself” only stresses: <i>medicus ipse</i>. And “with her (the queen herself)” is one word: <i>sēcum</i>." },
        { mood: "search", say: "Let’s write some Latin. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "acc", text: "sē himself, sibi for himself, sēcum with him: they point back to the doer." },
        { k: "gen", text: "suus his own (the doer’s); eius his (another’s)." },
        { k: "nom", text: "ipse stresses: medicus ipse, rēgis ipsīus, poētam ipsum." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
