/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 11 (7th grade, Latin IB), add-on "11l" (2.14).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["11l"] and has no other effect. The game loads it with the
 * files of chapter 11 (chapter 11's entry in js/courses.js names it in more) and adds its file after them: the
 * file comes after the chapter's own files and after "Say It in English", and the word list below is joined
 * to chapter 11's list.
 *
 * Strings named say / why / usual and the clue texts may contain the inline tags <b>, <i> and <u> only.
 * Everything else is plain text: the file title and blurb, recap items, the method, the English (translation),
 * the tiles, a word's g, en and f.
 *
 * Shape: the file has the shape of the files of CD_DATA (see the header of js/data.js). Its questions are of
 * type "sentence" with kind "translate" and to "la": the child reads the English (translation) and builds the
 * Latin from word tiles.
 *   words        the right Latin, word by word, in the usual order (each word is one tile; mēcum is one word)
 *   case         a phrase only: the case its English asks (nom, gen, dat, acc, abl)
 *   decoys       wrong tiles { t, w, f, k, say, lemma? }: a real form of the word w stands for (or of
 *                lemma), the form f, the slip k (number, person, who-whom, whose, to-whom, gender, rhyme,
 *                meaning, predicate, preposition, tense), say what the Inspector says when it is on the line;
 *                beside mēcum the two tiles cum (lemma cum) and mē are the preposition slip
 *   order        { k, say }: what the Inspector says when the right tiles stand in an order the order rule
 *                does not accept (left out where every order is right)
 *   usual        why Romans would usually say it as the words stand, where more orders are right
 * Each word has its dictionary meaning g (shown on a tap before the answer), its meaning in this sentence en
 * and its form f. A describing word has of, the index of its noun in words; is and īdem beside their noun
 * are one too, and so is a genitive (eius, eārum: the noun it belongs to). A word after sum that says what
 * the subject is has the job "pred" (chapter 11's own, as chapter 9's and 10's).
 *
 * CD_MORE["11l"] = {
 *   chapter: 11, grade: 7,
 *   method: [{ title, text }],                                         // the method of the file below
 *   wordList: { groups: [{ title, items: [{ la, note?, en }] }] },   // not used here (2.14): ch11.js's list holds every older word
 *   files: [
 *     c11-lat  Say It in Latin: read the English as on the class's quizzes and build the Latin from word
 *              tiles; ego and tū as subjects for a contrast (ego cēnō, tū scrībis); mihi with amīcus;
 *              mēcum, one word, but cum eō; eius "her", eārum "their (the girls’)": the owners decide;
 *              "it" by the noun's gender (via, eam); is before a noun (eī puerō); īdem by the entry's gender
 *              (īdem poēta, eandem rēgīnam, eīdem agricolae); nēminem, never nihil, for "no one"; bene;
 *              mittō.
 *   ]
 * }
 *
 * Words: chapters 1 to 11 of the vocabulary file only. Every lemma is a headword of that file letter for letter
 * (mē, mihi and mēcum are forms of ego). Every tile, right or decoy, is a real form of its word.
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
    var o = { id: "c11-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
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
    q(1, "her friends", "nom", [
      w("amīcī", "nom", "amīcus", "friend", "friends", "nom. pl."),
      w("eius", "gen", "is", "he, she, it", "her", "gen. sg.", { of: 0 })],
      [["eam", 1, "acc. sg.", "whose", "<i>Eam</i> is “her” as an object: I see her. “Her friends” says whose: <i>eius</i>."],
       ["eārum", 1, "gen. pl.", "number", "<i>Eārum</i> is “their”, more than one owner. One woman has these friends: <i>eius</i>."]],
      null,
      "Romans usually put <i>eius</i> after its noun: <i>amīcī eius</i>.",
      [{ say: "A phrase with nothing else to say is nominative. Which case says whose?", eliminates: "whose" },
       { say: "One owner, or more than one?" }],
      "Here “her” as an owner is <i>eius</i>, the genitive of <i>ea</i>: <i>amīcī eius</i>. It never copies <i>amīcī</i>."),

    q(2, "to the same farmer", "dat", [
      w("eīdem", "dat", "īdem", "the same", "the same", "dat. sg.", { of: 1 }),
      w("agricolae", "dat", "agricola", "farmer", "to the farmer", "dat. sg.")],
      [["eaedem", 0, "nom. pl.", "rhyme", "<i>Eaedem</i> copies the <b>-ae</b> of <i>agricolae</i>, but it is feminine and plural. “To the same” is <i>eīdem</i>."],
       ["eiusdem", 0, "gen. sg.", "whose", "<i>Eiusdem</i> is “of the same”. “To the same farmer” is the dative: <i>eīdem</i>."]],
      null,
      "Romans usually put <i>eīdem</i> before its noun: <i>eīdem agricolae</i>.",
      [{ say: "“To the same farmer” asks the dative. What is the dative of <i>īdem</i>?", eliminates: "rhyme" },
       { say: "“Of the same” or “to the same”?" }],
      "Here “to” is the dative: <i>agricolae</i>. <i>Īdem</i> has <i>eīdem</i> for it in every gender: <i>eīdem agricolae</i>, never <i>eaedem</i>."),

    q(3, "their songs (the girls’)", "nom", [
      w("carmina", "nom", "carmen", "song, poem", "songs", "nom. pl."),
      w("eārum", "gen", "is", "he, she, it", "their", "gen. pl.", { of: 0 })],
      [["eōrum", 1, "gen. pl.", "gender", "<i>Eōrum</i> is for men or a mixed group. The owners decide, and here they are girls: <i>eārum</i>."],
       ["eius", 1, "gen. sg.", "number", "<i>Eius</i> is one owner. The girls are more than one: <i>eārum</i>."]],
      null,
      "Romans usually put <i>eārum</i> after its noun: <i>carmina eārum</i>.",
      [{ say: "A phrase with nothing else to say is nominative. How many owners?", eliminates: "number" },
       { say: "Whose songs: the men’s, or the girls’?" }],
      "“Their” is <i>eārum</i> when the owners are women or girls. It follows the owners, not <i>carmina</i>."),

    q(4, "I am dining; you (sg.) are writing.", null, [
      w("Ego", "nom", "ego", "I", "I", "nom. sg."),
      w("cēnō", "verb", "cēnō", "dine", "am dining", "1st sg. pres.", { after: "," }),
      w("tū", "nom", "tū", "you", "you (sg.)", "nom. sg."),
      w("scrībis", "verb", "scrībō", "write", "are writing", "2nd sg. pres.", { after: "." })],
      [["mē", 0, "acc. sg.", "who-whom", "<i>Mē</i> is “me”, the object. The one who dines is the subject: <i>ego</i>."],
       ["cēnās", 1, "2nd sg. pres.", "person", "<i>Cēnās</i> is “you (sg.) dine”. “I am dining” is <i>cēnō</i>."],
       ["scrībitis", 3, "2nd pl. pres.", "number", "<i>Scrībitis</i> is “you (pl.) write”. One person: <i>scrībis</i>."]],
      ["order", "Keep each half together: <i>ego cēnō</i>, and <i>tū scrībis</i>."],
      "Romans usually put <i>ego</i> and <i>tū</i> first when they stress them: <i>ego cēnō, tū scrībis</i>.",
      [{ say: "Look at the verbs: one ending for “I”, one for “you (sg.)”. Which?", eliminates: "person" },
       { say: "The English sets “I” against “you”. Which words say them as subjects?" }],
      "<i>Cēnō</i> already says “I”; <i>ego</i> and <i>tū</i> are there for the contrast: I dine, but you (sg.) write."),

    q(5, "The consul praises no one.", null, [
      w("Cōnsul", "nom", "cōnsul", "consul", "the consul", "nom. sg."),
      w("nēminem", "acc", "nēmō", "no one, nobody", "no one", "acc. sg."),
      w("laudat", "verb", "laudō", "praise", "praises", "3rd sg. pres.", { after: "." })],
      [["nihil", 1, "acc. sg.", "meaning", "<i>Nihil</i> is “nothing”, a thing. “No one” is a person: <i>nēminem</i>.", "nihil"],
       ["nēmō", 1, "nom. sg.", "who-whom", "<i>Nēmō</i> is the subject form. No one gets the praise: <i>nēminem</i>."],
       ["laudant", 2, "3rd pl. pres.", "number", "<i>Laudant</i> is “they praise”. The consul is one: <i>laudat</i>."]],
      null,
      "Romans usually put the verb last: <i>cōnsul nēminem laudat</i>.",
      [{ say: "Look at the verb: one consul praises. Which ending?", eliminates: "number" },
       { say: "“No one” gets the praise. A person or a thing, and which case?" }],
      "<i>Nēmō</i> has <i>nēminem</i> for the object: the consul praises no one. <i>Nihil</i> would be nothing."),

    q(6, "We find the road, and we praise it.", null, [
      w("Viam", "acc", "via", "road", "the road", "acc. sg."),
      w("invenīmus", "verb", "inveniō", "find", "we find", "1st pl. pres.", { after: "," }),
      w("et", null, "et", "and", "and", "conjunction"),
      w("eam", "acc", "is", "he, she, it", "it", "acc. sg."),
      w("laudāmus", "verb", "laudō", "praise", "we praise", "1st pl. pres.", { after: "." })],
      [["id", 3, "acc. sg.", "gender", "<i>Id</i> is “it” for a neuter thing. <i>Via</i> is feminine, so “it” is <i>eam</i>."],
       ["laudātis", 4, "2nd pl. pres.", "person", "<i>Laudātis</i> is “you (pl.) praise”. “We praise” is <i>laudāmus</i>."]],
      ["order", "Keep each half together. <i>Et eam laudāmus</i> comes second, with <i>et</i> first."],
      "Romans usually put the verb last in each half: <i>viam invenīmus, et eam laudāmus</i>.",
      [{ say: "Look at the verbs: “we find”, “we praise”. Which ending says “we”?", eliminates: "person" },
       { say: "“It” stands for the road. Is <i>via</i> masculine, feminine or neuter?" }],
      "“It” follows the Latin noun: <i>via</i> is feminine, so “it” is <i>eam</i>. <i>Laudāmus</i>, <b>-mus</b>: we praise."),

    q(7, "The boys will come with me.", null, [
      w("Puerī", "nom", "puer", "boy", "the boys", "nom. pl."),
      w("mēcum", "abl", "ego", "I", "with me", "abl. sg."),
      w("venient", "verb", "veniō", "come", "(they) will come", "3rd pl. fut.", { after: "." })],
      [["cum", 1, "preposition", "preposition", "<i>Cum mē</i>: with <i>mē</i>, Latin puts <i>cum</i> on the end, as one word: <i>mēcum</i>.", "cum"],
       ["mē", 1, "abl. sg.", "preposition", "<i>Mē</i> alone is “me”. “With me” is one word: <i>mēcum</i>."],
       ["veniunt", 2, "3rd pl. pres.", "tense", "<i>Veniunt</i> is “they come”, now. “Will come” is <i>venient</i>."]],
      null,
      "Romans usually put the verb last: <i>puerī mēcum venient</i>.",
      [{ say: "Look at the verb: the boys, and “will”. Which ending?", eliminates: "tense" },
       { say: "“With me”: one word or two? Where does <i>cum</i> go with <i>mē</i>?" }],
      "With <i>mē</i>, <i>cum</i> goes on the end: <i>mēcum</i>, one word. <i>Venient</i>, with <b>-ie-</b>: they will come."),

    q(8, "The same poet writes well.", null, [
      w("Īdem", "nom", "īdem", "the same", "the same", "nom. sg.", { of: 1 }),
      w("poēta", "nom", "poēta", "poet", "poet", "nom. sg."),
      w("bene", null, "bene", "well", "well", "adverb"),
      w("scrībit", "verb", "scrībō", "write", "writes", "3rd sg. pres.", { after: "." })],
      [["eadem", 0, "nom. sg.", "rhyme", "<i>Poēta</i> ends in -a, but a poet is masculine: <i>īdem poēta</i>. <i>Eadem</i> is feminine here."],
       ["eundem", 0, "acc. sg.", "who-whom", "<i>Eundem</i> is the object form. The poet is the subject: <i>īdem</i>."],
       ["scrībunt", 3, "3rd pl. pres.", "number", "<i>Scrībunt</i> is “they write”. One poet: <i>scrībit</i>."]],
      ["describes", "<i>Īdem</i> stays by <i>poēta</i>: keep the two side by side."],
      "Romans usually put <i>īdem</i> before its noun and the verb last: <i>īdem poēta bene scrībit</i>.",
      [{ say: "Look at the verb: one poet writes. Which ending?", eliminates: "number" },
       { say: "Is <i>poēta</i> masculine or feminine in its entry? And which form is the subject?" }],
      "<i>Poēta</i> is masculine though it ends in <b>-a</b>, so “the same” is <i>īdem</i>, long ī. <i>Bene</i>: well."),

    q(9, "I send a gift to that boy.", null, [
      w("Eī", "dat", "is", "that", "that", "dat. sg.", { of: 1 }),
      w("puerō", "dat", "puer", "boy", "to the boy", "dat. sg."),
      w("dōnum", "acc", "dōnum", "gift, present", "a gift", "acc. sg."),
      w("mittō", "verb", "mittō", "send", "I send", "1st sg. pres.", { after: "." })],
      [["eum", 0, "acc. sg.", "to-whom", "<i>Eum</i> is the object form. “To that boy” is the dative: <i>eī puerō</i>."],
       ["mittimus", 3, "1st pl. pres.", "number", "<i>Mittimus</i> is “we send”. “I send” is <i>mittō</i>."]],
      ["describes", "<i>Eī</i> stays by <i>puerō</i>: keep the two side by side."],
      "Romans usually put the one who gets it before the gift, and the verb last: <i>eī puerō dōnum mittō</i>.",
      [{ say: "Look at the verb: “I send”. Which ending?", eliminates: "number" },
       { say: "“To that boy” asks the dative. What is the dative of <i>is</i>?" }],
      "“To that boy” is the dative: <i>puerō</i>, and <i>is</i> has <i>eī</i> for it in every gender. <i>Mittō</i>: I send."),

    q(10, "My brother is friendly to me.", null, [
      w("Frāter", "nom", "frāter", "brother", "brother", "nom. sg."),
      w("meus", "nom", "meus", "my", "my", "nom. sg.", { of: 0 }),
      w("mihi", "dat", "ego", "I", "to me", "dat. sg."),
      w("amīcus", "pred", "amīcus", "friendly", "friendly", "nom. sg.", { of: 0 }),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres.", { after: "." })],
      [["meī", 1, "gen. sg.", "meaning", "“My” agrees with <i>frāter</i>: one man, the subject. That is <i>meus</i>, not <i>meī</i>.", "ego"],
       ["mē", 2, "acc. sg.", "to-whom", "<i>Mē</i> is “me”, the object. <i>Amīcus</i> takes the dative: <i>mihi</i>, “to me”."],
       ["amīcum", 3, "acc. sg.", "predicate", "<i>Amīcum</i> is the object form. With <i>est</i>, the describing word is nominative: <i>amīcus</i>."]],
      ["describes", "<i>Meus</i> stays by <i>frāter</i>: keep the two side by side."],
      "Romans usually put the verb last: <i>frāter meus mihi amīcus est</i>.",
      [{ say: "Look at the verb: <i>est</i>. Then which case goes with “friendly to”?", eliminates: "to-whom" },
       { say: "“My”: is it <i>meus</i> or <i>meī</i>?" }],
      "<i>Amīcus</i>, “friendly”, takes the dative: <i>mihi</i>. “My” is <i>meus</i>, which agrees with <i>frāter</i>."),

    q(11, "My daughter is coming with him.", null, [
      w("Fīlia", "nom", "fīlia", "daughter", "daughter", "nom. sg."),
      w("mea", "nom", "meus", "my", "my", "nom. sg.", { of: 0 }),
      w("cum", null, "cum", "with", "with", "preposition"),
      w("eō", "abl", "is", "he, she, it", "him", "abl. sg."),
      w("venit", "verb", "veniō", "come", "is coming", "3rd sg. pres.", { after: "." })],
      [["eum", 3, "acc. sg.", "preposition", "<i>Cum</i> takes the ablative: <i>cum eō</i>, not <i>eum</i>."],
       ["eā", 3, "abl. sg.", "gender", "<i>Eā</i> is feminine: “with her”. “With him” is <i>cum eō</i>."],
       ["veniunt", 4, "3rd pl. pres.", "number", "<i>Veniunt</i> is “they come”. My daughter is one: <i>venit</i>."]],
      ["preposition", "<i>Cum</i> stands right before <i>eō</i>, and <i>mea</i> stays by <i>fīlia</i>."],
      "Romans usually put the verb last and <i>cum</i> right before its word: <i>cum eō venit</i>.",
      [{ say: "Look at the verb: my daughter is one. Which ending?", eliminates: "number" },
       { say: "After <i>cum</i>: which case? And is it a man or a woman?" }],
      "With <i>is</i>, <i>cum</i> stands in front and takes the ablative: <i>cum eō</i>, “with him”. Only <i>mēcum</i> and the like put it last."),

    q(12, "We call the same queen.", null, [
      w("Eandem", "acc", "īdem", "the same", "the same", "acc. sg.", { of: 1 }),
      w("rēgīnam", "acc", "rēgīna", "queen", "queen", "acc. sg."),
      w("vocāmus", "verb", "vocō", "call", "we call", "1st pl. pres.", { after: "." })],
      [["eundem", 0, "acc. sg.", "gender", "<i>Eundem</i> is masculine. <i>Rēgīna</i> is feminine: <i>eandem</i>."],
       ["eam", 0, "acc. sg.", "meaning", "<i>Eam rēgīnam</i> is “that queen”. “The same” is <i>īdem</i>: <i>eandem rēgīnam</i>.", "is"],
       ["vocō", 2, "1st sg. pres.", "number", "<i>Vocō</i> is “I call”. “We call” is <i>vocāmus</i>."]],
      ["describes", "<i>Eandem</i> stays by <i>rēgīnam</i>: keep the two side by side."],
      "Romans usually put <i>eandem</i> before its noun and the verb last: <i>eandem rēgīnam vocāmus</i>.",
      [{ say: "Look at the verb: “we call”. Which ending?", eliminates: "number" },
       { say: "<i>Rēgīna</i> is feminine. Which form of <i>īdem</i>, and “that” or “the same”?" }],
      "<i>Eam</i> with <b>-dem</b>, m turned to n, is <i>eandem</i>: “the same”, feminine like <i>rēgīna</i>. <i>Vocāmus</i>: we call.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["11l"] = {
    chapter: 11, grade: 7,
    method: [
      { title: "Find the doer", text: "Who does it, and how many? The ending says it: cēnō, I dine. ego and tū are for stress: ego cēnō, tū scrībis." },
      { title: "Give each its job", text: "“To me” is mihi, “me” mē, “with me” mēcum, but “with him” cum eō. For now, an owner’s “his, her” is eius, “their” eōrum or eārum." },
      { title: "Match the endings", text: "is and īdem take the noun’s gender from its entry: eam for via, īdem poēta, eandem rēgīnam. eius never changes." }
    ],
    files: [{
      id: "c11-lat", n: 10, title: "Say It in Latin",
      blurb: "Read the English, like your quiz, and build the Latin: I, you, he, she.",
      briefing: [
        { mood: "wave", say: "Now the other way round: English, as on your quizzes, and Latin words to build it with. Some of the Latin words are traps. Your class’s “you all” is my “you (pl.)”." },
        { mood: "point", show: "recap", say: "My method: find who does it, give each word the ending of its job, then check that the words match." },
        { mood: "think", say: "<i>Ego</i> and <i>tū</i> as subjects are for stress: <i>ego cēnō, tū scrībis</i>. “With me” is one word: <i>mēcum</i>. But <i>cum eō</i>, with him." },
        { mood: "think", say: "For now, an owner’s “his” or “her” is <i>eius</i>; “their” is <i>eōrum</i> or <i>eārum</i>, by the owners. “It” follows the noun: a road is <i>ea</i> or <i>eam</i>." },
        { mood: "search", say: "Let’s write some Latin. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "gen", text: "eius his, her; eōrum, eārum their: the owners decide, never the thing." },
        { k: "dat", text: "mihi to me; eī to him, or to that; eīdem to the same." },
        { k: "abl", text: "mēcum, nōbīscum: cum on the end. cum eō, cum eā: cum in front." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
