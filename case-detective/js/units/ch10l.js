/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 10 (7th grade, Latin IB), add-on "10l" (2.13).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["10l"] and has no other effect. The game loads it with the
 * files of chapter 10 (chapter 10's entry in js/courses.js names it in more) and adds its file after them: the
 * file comes after the chapter's own files and after "Say It in English", and the word list below is joined
 * to chapter 10's list.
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
 *                lemma), the form f, the slip k (number, noun-number, to-whom, gender, command, tense,
 *                preposition, lookalike), say what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in an order the order rule
 *                does not accept (left out where every order is right)
 *   usual        why Romans would usually say it as the words stand, where more orders are right
 * Each word has its dictionary meaning g (shown on a tap before the answer), its meaning in this sentence en
 * and its form f. A describing word has of, the index of its noun in words.
 *
 * CD_MORE["10l"] = {
 *   chapter: 10, grade: 7,
 *   method: [{ title, text }],                                         // the method of the file below
 *   wordList: { groups: [{ title, items: [{ la, note?, en }] }] },   // older entries the sentences use
 *   files: [
 *     c10-lat  Say It in Latin: read the English as on the class's quizzes and build the Latin from word
 *              tiles; the fourth family and the -iō verbs: audiet, not audit, for "will hear"; capient, not
 *              capiunt, for "will take"; -iēbā- for "used to"; the orders audīte and dīc (not audītis,
 *              dīcis); dīcō with the dative of the one told; cum with the ablative (cum fīliīs vestrīs); the
 *              new nouns' genders (magnus timor, senectūs beāta); via against vīta.
 *   ]
 * }
 *
 * Words: chapters 1 to 10 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter. Every tile, right or decoy, is a real form of its word. No perfect.
 */
(function (root) {
  "use strict";

  var LA_PROMPT = "Say it in Latin. Tap the words in order.";

  /** a word: form, job (case key, "verb" or null), headword, dictionary meaning, meaning here, form */
  function w(form, job, lemma, g, en, f, extra) {
    var o = { w: form, r: job, lemma: lemma, g: g, en: en, f: f };
    if (extra) { for (var k in extra) { o[k] = extra[k]; } }
    return o;
  }
  /** a question: number, the English, its case (a phrase) or null, words, decoys [[t, w, f, k, say, lemma?]],
      order [k, say] or null, usual, clues, why */
  function q(n, english, cs, words, decoys, order, usual, clues, why) {
    var o = { id: "c10-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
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
    q(1, "of great fear", "gen", [
      w("magnī", "gen", "magnus", "large, great", "great", "gen. sg.", { of: 1 }),
      w("timōris", "gen", "timor", "fear", "of fear", "gen. sg.")],
      [["magnae", 0, "gen. sg.", "gender", "<i>Magnae</i> is feminine. <i>Timor</i>, <i>timōris</i> is masculine: <i>magnī timōris</i>."],
       ["timōrum", 1, "gen. pl.", "noun-number", "<i>Timōrum</i> is “of fears”, more than one. “Of great fear” is one: <i>timōris</i>."]],
      null,
      "Romans often put <i>magnī</i> first: <i>magnī timōris</i>.",
      [{ say: "“Of” asks the genitive. Which gender does <i>timor</i> have in its entry?", eliminates: "gender" },
       { say: "“Of great fear” is one fear. Which ending says “of” for one?" }],
      "“Of” is the genitive: <i>timōris</i>. <i>Timor</i> is masculine, so “great” is <i>magnī</i>, not <i>magnae</i>."),

    q(2, "happy old age", "nom", [
      w("senectūs", "nom", "senectūs", "old age", "old age", "nom. sg."),
      w("beāta", "nom", "beātus", "happy, fortunate", "happy", "nom. sg.", { of: 0 })],
      [["beātus", 1, "nom. sg.", "gender", "<i>Senectūs</i> ends in <b>-ūs</b>, but it is feminine: <i>senectūs beāta</i>. <i>Beātus</i> is masculine."],
       ["senectūtem", 0, "acc. sg.", "who-whom", "<i>Senectūtem</i> is the object’s form. A phrase with nothing else to say is nominative: <i>senectūs</i>."]],
      null,
      "Romans usually put <i>beāta</i> after its noun: <i>senectūs beāta</i>.",
      [{ say: "A phrase with nothing else to say is nominative. Is <i>senectūs</i> masculine or feminine?", eliminates: "gender" },
       { say: "Which form is the subject’s case, <i>senectūs</i> or <i>senectūtem</i>?" }],
      "<i>Senectūs</i>, <i>senectūtis</i> is feminine, like <i>vēritās</i>, so “happy” takes <b>-a</b>: <i>senectūs beāta</i>."),

    q(3, "with your (pl.) sons", "abl", [
      w("cum", null, "cum", "with", "with", "preposition"),
      w("fīliīs", "abl", "fīlius", "son", "the sons", "abl. pl."),
      w("vestrīs", "abl", "vester", "your, yours", "your (pl.)", "abl. pl.", { of: 1 })],
      [["fīliōs", 1, "acc. pl.", "preposition", "<i>Cum</i> takes the ablative: <i>cum fīliīs</i>, not <i>fīliōs</i>."],
       ["fīliō", 1, "abl. sg.", "noun-number", "<i>Fīliō</i> is one son. “Sons” are more than one: <i>fīliīs</i>."]],
      ["preposition", "<i>Cum</i> stands right before its noun and the noun’s describing word: <i>cum fīliīs vestrīs</i>."],
      "Romans usually put <i>vestrīs</i> after its noun: <i>fīliīs vestrīs</i>.",
      [{ say: "“With” here is <i>cum</i>. Which case comes after it?", eliminates: "preposition" },
       { say: "“Sons” are more than one. Which ending, in that case?" }],
      "<i>Cum</i>, “with”, takes the ablative: <i>fīliīs</i>, more than one. “Your (pl.)” matches them: <i>vestrīs</i>."),

    q(4, "of the new road", "gen", [
      w("viae", "gen", "via", "way, road", "of the road", "gen. sg."),
      w("novae", "gen", "novus", "new, strange", "new", "gen. sg.", { of: 0 })],
      [["vītae", 0, "gen. sg.", "lookalike", "<i>Vītae</i>, with <b>ī</b> and <b>t</b>, is “of life”. A road is <i>via</i>: <i>viae</i>.", "vīta"],
       ["viārum", 0, "gen. pl.", "noun-number", "<i>Viārum</i> is “of the roads”, more than one. “Of the road” is <i>viae</i>."]],
      null,
      "Romans usually put <i>novae</i> after its noun: <i>viae novae</i>.",
      [{ say: "“Of the new road” asks the genitive. “Road” or “life”: which word has no <b>t</b>?", eliminates: "lookalike" },
       { say: "“Of the road” is one road. Which ending says “of” for one?" }],
      "A road is <i>via</i>; “of” for one is <b>-ae</b>: <i>viae</i>, and “new” matches it: <i>novae</i>."),

    q(5, "Tomorrow the girl will hear the song.", null, [
      w("Crās", null, "crās", "tomorrow", "tomorrow", "adverb"),
      w("puella", "nom", "puella", "girl", "the girl", "nom. sg."),
      w("carmen", "acc", "carmen", "song, poem", "the song", "acc. sg."),
      w("audiet", "verb", "audiō", "hear, listen to", "will hear", "3rd sg. fut.", { after: "." })],
      [["audit", 3, "3rd sg. pres.", "tense", "<i>Audit</i> is “hears”, now. “Will hear” has <b>-ie-</b>: <i>audiet</i>."],
       ["audient", 3, "3rd pl. fut.", "number", "<i>Audient</i> is “they will hear”. The girl is one: <i>audiet</i>."]],
      null,
      "Romans usually put <i>crās</i> first and the verb last: <i>crās puella carmen audiet</i>.",
      [{ say: "“Will hear”: <i>audit</i> or <i>audiet</i>? Which one has the <b>e</b>?", eliminates: "tense" },
       { say: "The girl is one. Which ending, <b>-t</b> or <b>-nt</b>?" }],
      "“Will hear” in the fourth family: <i>audiet</i>, with <b>-iet</b>; <i>audit</i> is now. One girl: <b>-t</b>."),

    q(6, "Boys, listen to the teacher!", null, [
      w("Puerī", "voc", "puer", "boy", "boys", "voc. pl.", { after: "," }),
      w("audīte", "verb", "audiō", "hear, listen to", "listen to", "imperative pl."),
      w("magistrum", "acc", "magister", "teacher", "the teacher", "acc. sg.", { after: "!" })],
      [["audītis", 1, "2nd pl. pres.", "command", "<i>Audītis</i> says that you (pl.) listen. The order to more than one is <i>audīte</i>."],
       ["audī", 1, "imperative sg.", "number", "<i>Audī</i> is an order to one person. The boys are more than one: <i>audīte</i>."]],
      ["order", "<i>Audīte magistrum</i> stays together, and <i>Puerī</i> stands before or after it."],
      "Romans often call the person first, and put the order right after: <i>Puerī, audīte</i>.",
      [{ say: "Look at the verb: “listen!” is an order to the boys, more than one. Which form of <i>audiō</i>?", eliminates: "command" },
       { say: "To one person, or to more? <i>Audī</i> or <i>audīte</i>?" }],
      "An order to more than one: <i>audīte</i>, with long <b>ī</b> and <b>-te</b>, for the boys, <i>Puerī</i>."),

    q(7, "Tell (sg.) the truth to your (sg.) brother!", null, [
      w("Dīc", "verb", "dīcō", "say, tell", "tell (sg.)", "imperative sg."),
      w("frātrī", "dat", "frāter", "brother", "to the brother", "dat. sg."),
      w("tuō", "dat", "tuus", "your", "your (sg.)", "dat. sg.", { of: 1 }),
      w("vēritātem", "acc", "vēritās", "truth", "the truth", "acc. sg.", { after: "!" })],
      [["dīcis", 0, "2nd sg. pres.", "command", "<i>Dīcis</i> says that you (sg.) tell. The order to one person is <i>dīc</i>, with no <b>-e</b>."],
       ["frātris", 1, "gen. sg.", "to-whom", "<i>Frātris</i> is “of the brother”. The one told is “to”: the dative, <i>frātrī</i>."],
       ["dīcite", 0, "imperative pl.", "number", "<i>Dīcite</i> is an order to more than one. To one person: <i>dīc</i>."]],
      ["describes", "<i>Tuō</i> goes with <i>frātrī</i>: keep the two side by side."],
      "Romans usually put the order first: <i>dīc frātrī tuō vēritātem</i>.",
      [{ say: "Look at the verb: “tell (sg.)!” is an order to one person. Which form of <i>dīcō</i>?", eliminates: "command" },
       { say: "“To your (sg.) brother”: which case says “to”?" }],
      "An order to one person: <i>dīc</i>, short like <i>dūc</i>. The one told is dative: <i>frātrī tuō</i>; the truth is the object."),

    q(8, "The boys will take the books.", null, [
      w("Puerī", "nom", "puer", "boy", "the boys", "nom. pl."),
      w("librōs", "acc", "liber", "book", "the books", "acc. pl."),
      w("capient", "verb", "capiō", "take", "(they) will take", "3rd pl. fut.", { after: "." })],
      [["capiunt", 2, "3rd pl. pres.", "tense", "<i>Capiunt</i> is “they take”, now. “Will take” has <b>-ie-</b>: <i>capient</i>."],
       ["capiet", 2, "3rd sg. fut.", "number", "<i>Capiet</i> is for one. The boys are more than one: <i>capient</i>."]],
      null,
      "Romans usually put the verb last: <i>librōs capient</i>.",
      [{ say: "“Will take”: <i>capiunt</i> or <i>capient</i>? Which one has the <b>e</b>?", eliminates: "tense" },
       { say: "The boys are more than one. Which ending?" }],
      "“Will take”: <i>capient</i>, with <b>-ient</b>, like <i>audient</i>; <i>capiunt</i> is now. More than one: <b>-nt</b>."),

    q(9, "The farmers used to come with the poet.", null, [
      w("Agricolae", "nom", "agricola", "farmer", "the farmers", "nom. pl."),
      w("cum", null, "cum", "with", "with", "preposition"),
      w("poētā", "abl", "poēta", "poet", "the poet", "abl. sg."),
      w("veniēbant", "verb", "veniō", "come", "(they) used to come", "3rd pl. impf.", { after: "." })],
      [["poētam", 2, "acc. sg.", "preposition", "<i>Cum</i> takes the ablative: <i>cum poētā</i>, with a long <b>ā</b>, not <i>poētam</i>."],
       ["venient", 3, "3rd pl. fut.", "tense", "<i>Venient</i> is “they will come”. “Used to” is <b>-iēbā-</b>: <i>veniēbant</i>."],
       ["veniēbat", 3, "3rd sg. impf.", "number", "<i>Veniēbat</i> is for one. The farmers are more than one: <i>veniēbant</i>."]],
      ["preposition", "<i>Cum</i> stands right before its noun: <i>cum poētā</i>."],
      "Romans usually put the verb last: <i>cum poētā veniēbant</i>.",
      [{ say: "“Used to come”: which sign says “used to”, and which ending says “they”?", eliminates: "tense" },
       { say: "“With the poet” is <i>cum</i>. Which case comes after it?" }],
      "<i>Veniēbant</i>: <b>-iēbā-</b> is “used to”, <b>-nt</b> more than one, <i>Agricolae</i>. <i>Cum</i> takes the ablative: <i>poētā</i>."),

    q(10, "The teacher was saying words to the students.", null, [
      w("Magistra", "nom", "magister", "teacher", "the teacher", "nom. sg."),
      w("discipulīs", "dat", "discipulus", "student", "to the students", "dat. pl."),
      w("verba", "acc", "verbum", "word", "words", "acc. pl."),
      w("dīcēbat", "verb", "dīcō", "say, tell", "was saying", "3rd sg. impf.", { after: "." })],
      [["discipulōs", 1, "acc. pl.", "to-whom", "<i>Discipulōs</i> is the object’s form. The ones told are “to”: the dative, <i>discipulīs</i>."],
       ["dīcet", 3, "3rd sg. fut.", "tense", "<i>Dīcet</i> is “will say”. “Was saying” has <b>-ēbā-</b>: <i>dīcēbat</i>."],
       ["dīcēbant", 3, "3rd pl. impf.", "number", "<i>Dīcēbant</i> is for more than one. The teacher is one: <i>dīcēbat</i>."]],
      null,
      "Romans usually put the dative before the object and the verb last: <i>discipulīs verba dīcēbat</i>.",
      [{ say: "Look at the verb: “was saying”. Which sign says “was”? <i>Dīcō</i> goes like <i>agō</i>.", eliminates: "tense" },
       { say: "“To the students”: which case says “to”?" }],
      "<i>Dīcēbat</i>: <b>-ēbā-</b> is “was …ing”, <b>-t</b> one, <i>Magistra</i>. The ones told are dative: <i>discipulīs</i>."),

    q(11, "You (sg.) always used to flee danger.", null, [
      w("Semper", null, "semper", "always", "always", "adverb"),
      w("perīculum", "acc", "perīculum", "danger, risk", "danger", "acc. sg."),
      w("fugiēbās", "verb", "fugiō", "flee", "you (sg.) used to flee", "2nd sg. impf.", { after: "." })],
      [["fugiēs", 2, "2nd sg. fut.", "tense", "<i>Fugiēs</i> is “you (sg.) will flee”. “Used to” is <b>-iēbā-</b>: <i>fugiēbās</i>."],
       ["fugiēbātis", 2, "2nd pl. impf.", "number", "<i>Fugiēbātis</i> is “you (pl.)”. “You (sg.)” is one: <i>fugiēbās</i>."]],
      null,
      "Romans usually put <i>semper</i> first and the verb last: <i>semper perīculum fugiēbās</i>.",
      [{ say: "Look at the verb: “used to flee”. Which sign says “used to” in <i>fugiō</i>?", eliminates: "tense" },
       { say: "“You (sg.)” is one. Which ending, <b>-s</b> or <b>-tis</b>?" }],
      "<i>Fugiēbās</i>: <b>-iēbā-</b> is “used to”, <b>-s</b> is “you (sg.)”. <i>Fugiō</i> takes the danger as its object."),

    q(12, "The students will make a new song.", null, [
      w("Discipulī", "nom", "discipulus", "student", "the students", "nom. pl."),
      w("novum", "acc", "novus", "new, strange", "new", "acc. sg.", { of: 2 }),
      w("carmen", "acc", "carmen", "song, poem", "song", "acc. sg."),
      w("facient", "verb", "faciō", "make, do", "(they) will make", "3rd pl. fut.", { after: "." })],
      [["faciunt", 3, "3rd pl. pres.", "tense", "<i>Faciunt</i> is “they make”, now. “Will make” has <b>-ie-</b>: <i>facient</i>."],
       ["facit", 3, "3rd sg. pres.", "number", "<i>Facit</i> is for one, and now. The students are more than one: <i>facient</i>."],
       ["novam", 1, "acc. sg.", "gender", "<i>Novam</i> is feminine. <i>Carmen</i>, <i>carminis</i> is neuter: <i>novum carmen</i>."]],
      ["describes", "<i>Novum</i> goes with <i>carmen</i>: keep the two side by side."],
      "Romans usually put the verb last: <i>novum carmen facient</i>.",
      [{ say: "“Will make”: <i>faciunt</i> or <i>facient</i>? Which one has the <b>e</b>?", eliminates: "tense" },
       { say: "Is <i>carmen</i> masculine, feminine, or neuter?" }],
      "“Will make”: <i>facient</i>, with <b>-ient</b>, for the students, <i>Discipulī</i>. “New” matches the neuter <i>carmen</i>: <i>novum</i>.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["10l"] = {
    chapter: 10, grade: 7,
    method: [
      { title: "Find the doer", text: "Who does it, how many, and when? audit hears, audiet will hear; capiunt take, capient will take; -iēbā- used to." },
      { title: "Give each its job", text: "cum takes the ablative: cum fīliīs. The one told is dative: dīc frātrī. An order: audī, dīc to one; audīte to more." },
      { title: "Match the endings", text: "A describing word takes its noun’s gender from the entry: timor magnus, senectūs beāta, carmen novum." }
    ],
    wordList: {
      groups: [
        { title: "Older nouns (second declension)", items: [
          { la: "discipulus, discipulī", note: "m.", en: "learner, pupil, student" },
          { la: "verbum, verbī", note: "n.", en: "word" }
        ] },
        { title: "Older nouns (third declension)", items: [
          { la: "frāter, frātris", note: "m.", en: "brother" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "vester, vestra, vestrum", en: "your (more than one person’s), yours" }
        ] },
        { title: "Older little words", items: [
          { la: "semper", en: "always" }
        ] }
      ]
    },
    files: [{
      id: "c10-lat", n: 8, title: "Say It in Latin",
      blurb: "Read the English, like your quiz, and build the Latin: audiō and capiō.",
      briefing: [
        { mood: "wave", say: "Now the other way round: English, as on your quizzes, and Latin words to build it with. Some of the Latin words are traps. Your class’s “you all” is my “you (pl.)”." },
        { mood: "point", show: "recap", say: "My method: find who does it and when, give each word the ending of its job, then check that the words match." },
        { mood: "think", say: "“Will” in <i>audiō</i> and <i>capiō</i>: <i>audiam</i> for “I”, then an <b>e</b>: <i>audiet</i>, <i>capient</i>. Without the e, <i>audit</i> and <i>capiunt</i> are now." },
        { mood: "think", say: "<i>Cum</i> takes the ablative: <i>cum poētā</i>. And the new nouns in <b>-tās</b> and <b>-tūs</b> are feminine; <i>timor</i> is masculine." },
        { mood: "search", say: "Let’s write some Latin. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "“Will”: audiam, then e: audiet, capient. Now: audit, capiunt. -iēbā- used to." },
        { k: "verb", text: "An order: audī, dīc to one; audīte, dīcite to more. Not audītis, dīcis." },
        { k: "abl", text: "cum takes the ablative: cum fīliīs vestrīs, cum poētā." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
