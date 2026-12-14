/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 3 (6th grade, Latin IA), add-on "3l".
 *
 * This file is DATA ONLY. It sets window.CD_MORE["3l"] and has no other effect. The game loads it with the
 * files of chapter 3 (chapter 3's entry in js/courses.js names it in more) and adds its file after them: the
 * file comes after the chapter's own files, the files of add-on "3b" and "Say It in English" ("3t").
 *
 * Strings named say / why / usual and the clue texts may contain the inline tags <b>, <i> and <u> only.
 * Everything else is plain text: the file title and blurb, recap items, the method, the English to translate,
 * the decoy tiles, a word's g, en and f.
 *
 * Shape: the file has the shape of the files of CD_DATA (see the header of js/data.js). Its questions are of
 * type "sentence" with kind "translate" and to "la": an English phrase or sentence (translation) and a tray of
 * Latin word tiles.
 *   words        the right Latin in its usual order, one tile a word; each word has its dictionary meaning g,
 *                its meaning here en and its form f; a describing word or a genitive has of, the index of
 *                its noun in words
 *   case         a phrase only: the case its English asks (a phrase is nominative unless the English says
 *                otherwise)
 *   decoys       wrong tiles { t, w, f, k, say }: a real Latin form that a child writes for the word w when
 *                one point goes wrong; f is its form; k is the slip (number, who-whom, whose, to-whom, asked,
 *                noun-number, preposition, gender, rhyme), say is what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right words break the order rule (left out where
 *                every order is right); usual: why Romans would put the words as in words
 *
 * CD_MORE["3l"] = {
 *   chapter: 3, grade: 6,
 *   method: [{ title, text }],          // the method of the file below
 *   wordList: { groups: [{ title, items: [{ la, note?, en }] }] },   // only the entries chapter 3's list lacks
 *   files: [
 *     c3-lat  Say It in Latin: read the English as on the class's quizzes and build the Latin from word
 *             tiles; who does it and how many, then each word's ending for its job, then the describing
 *             words matched to their nouns (agricola, nauta, poēta are masculine).
 *   ]
 * }
 *
 * Words: chapters 1 to 3 of the vocabulary file only. Every lemma is a headword of that file letter for letter.
 * Forms: the present tense; est; the first and second declensions (masculine); no neuter yet.
 * (2.13.2) Sentence c3-lat-13 uses a word of the chapter that no question used before: numerus.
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
  /** a question: number, the English, its case (a phrase) or null, words, decoys [[t, w, f, k, say]],
      order [k, say] or null, usual, clues, why */
  function q(n, english, cs, words, decoys, order, usual, clues, why) {
    var o = { id: "c3-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
      translation: english };
    if (cs) { o["case"] = cs; }
    o.words = words;
    o.decoys = decoys.map(function (x) { return { t: x[0], w: x[1], f: x[2], k: x[3], say: x[4] }; });
    if (order) { o.order = { k: order[0], say: order[1] }; }
    if (usual) { o.usual = usual; }
    o.clues = clues;
    o.why = why;
    return o;
  }

  var QUESTIONS = [
    q(1, "the Roman farmer", "nom", [
      w("agricola", "nom", "agricola", "farmer", "the farmer", "nom. sg."),
      w("Rōmānus", "nom", "Rōmānus", "Roman", "Roman", "nom. sg.", { of: 0 })],
      [["Rōmāna", 1, "nom. sg.", "rhyme", "<i>Agricola</i> ends in -a, but it is masculine. Its describing word takes <b>-us</b>: <i>Rōmānus</i>."],
       ["agricolam", 0, "acc. sg.", "asked", "Nothing in the English says otherwise, so the phrase is nominative: <i>agricola</i>. <i>Agricolam</i> would get the action."],
       ["Rōmānum", 1, "acc. sg.", "asked", "The phrase is nominative, so its describing word is too: <i>Rōmānus</i>. <i>Rōmānum</i> has the object’s ending."]],
      null,
      "Romans usually put <i>Rōmānus</i> after its noun: <i>agricola Rōmānus</i>.",
      [{ say: "No “of” and no “to”: which case is the phrase?", eliminates: "asked" },
       { say: "<i>Agricola</i> ends in -a. Is it masculine or feminine?" }],
      "“The farmer” is nominative: <i>agricola</i>. In Rome, farmers were men: <i>agricola</i> is masculine, so <i>Rōmānus</i>."),

    q(2, "The men warn the sailor.", null, [
      w("Virī", "nom", "vir", "man", "the men", "nom. pl."),
      w("nautam", "acc", "nauta", "sailor", "the sailor", "acc. sg."),
      w("monent", "verb", "moneō", "warn", "(they) warn", "3rd pl. pres.", { after: "." })],
      [["vir", 0, "nom. sg.", "number", "<i>Vir</i> is one man. “The men” are more than one: <i>virī</i>."],
       ["monet", 2, "3rd sg. pres.", "number", "<i>Monet</i> is “he / she / it warns”. The men warn: <i>monent</i>, with <b>-nt</b>."],
       ["nauta", 1, "nom. sg.", "who-whom", "The sailor gets warned: he needs the object’s ending, <i>nautam</i>. <i>Nauta</i> has a subject’s ending."]],
      null,
      "Romans usually put the verb last: <i>nautam monent</i>.",
      [{ say: "“The men” are more than one. Which ending does the verb take?", eliminates: "number" },
       { say: "The sailor gets warned. Which ending says that?" }],
      "“The men” are the subject: <i>Virī</i>, with <i>monent</i>. The sailor is warned: <i>nautam</i>."),

    q(3, "of the greedy man", "gen", [
      w("virī", "gen", "vir", "man", "of the man", "gen. sg."),
      w("avārī", "gen", "avārus", "greedy", "greedy", "gen. sg.", { of: 0 })],
      [["virum", 0, "acc. sg.", "whose", "“Of the man” is the genitive: <i>virī</i>. <i>Virum</i> would get the action."],
       ["virōrum", 0, "gen. pl.", "noun-number", "<i>Virōrum</i> is “of the men”, more than one. One man: <i>virī</i>."],
       ["avārae", 1, "gen. sg.", "gender", "<i>Vir</i> is masculine, so its describing word is too: <i>avārī</i>, not <i>avārae</i>."]],
      null,
      "Romans usually put <i>avārī</i> after its noun: <i>virī avārī</i>.",
      [{ say: "“Of the man”: which case says “of”?", eliminates: "whose" },
       { say: "Is <i>vir</i> masculine or feminine? Its describing word follows it." }],
      "“Of” is the genitive: <i>virī</i>. A man is masculine, so <i>avārī</i>."),

    q(4, "The poet’s son sees the boys.", null, [
      w("Fīlius", "nom", "fīlius", "son", "son", "nom. sg."),
      w("poētae", "gen", "poēta", "poet", "the poet’s", "gen. sg.", { of: 0 }),
      w("puerōs", "acc", "puer", "boy", "the boys", "acc. pl."),
      w("videt", "verb", "videō", "see", "sees", "3rd sg. pres.", { after: "." })],
      [["poētam", 1, "acc. sg.", "whose", "“The poet’s” says whose son: the genitive, <i>poētae</i>. <i>Poētam</i> would get the action."],
       ["puerī", 2, "nom. pl.", "who-whom", "The boys get seen: they need the object’s ending, <i>puerōs</i>. <i>Puerī</i> has a subject’s ending."],
       ["vident", 3, "3rd pl. pres.", "number", "<i>Vident</i> is “they see”. One son sees: <i>videt</i>."]],
      ["describes", "<i>Poētae</i> belongs to <i>Fīlius</i>: keep the two side by side."],
      "Romans usually put the owner after the thing owned: <i>Fīlius poētae</i>.",
      [{ say: "“The poet’s son” is one. Which ending does the verb take?", eliminates: "number" },
       { say: "“The poet’s” says whose. Which case is that?" }],
      "“The son” is the subject: <i>Fīlius</i>, with <i>videt</i>. Whose son? <i>poētae</i>. The boys are seen: <i>puerōs</i>."),

    q(5, "to the Roman poet", "dat", [
      w("poētae", "dat", "poēta", "poet", "to the poet", "dat. sg."),
      w("Rōmānō", "dat", "Rōmānus", "Roman", "Roman", "dat. sg.", { of: 0 })],
      [["Rōmānae", 1, "dat. sg.", "rhyme", "<i>Poēta</i> ends in -a, but it is masculine. Its describing word takes <b>-ō</b>: <i>Rōmānō</i>."],
       ["poētam", 0, "acc. sg.", "to-whom", "“To the poet” is the dative: <i>poētae</i>. <i>Poētam</i> would get the action itself."],
       ["Rōmānum", 1, "acc. sg.", "to-whom", "“To” asks the dative for the describing word too: <i>Rōmānō</i>. <i>Rōmānum</i> has the object’s ending."]],
      null,
      "Romans usually put <i>Rōmānō</i> after its noun: <i>poētae Rōmānō</i>.",
      [{ say: "“To the poet”: which case says “to”?", eliminates: "to-whom" },
       { say: "<i>Poēta</i> ends in -a. Is it masculine or feminine?" }],
      "“To” is the dative: <i>poētae</i>. <i>Poēta</i> is masculine, so <i>Rōmānō</i>."),

    q(6, "The greedy farmers love money.", null, [
      w("Agricolae", "nom", "agricola", "farmer", "the farmers", "nom. pl."),
      w("avārī", "nom", "avārus", "greedy", "greedy", "nom. pl.", { of: 0 }),
      w("pecūniam", "acc", "pecūnia", "money", "money", "acc. sg."),
      w("amant", "verb", "amō", "love", "(they) love", "3rd pl. pres.", { after: "." })],
      [["avārae", 1, "nom. pl.", "rhyme", "<i>Agricolae</i> ends in <b>-ae</b>, but it is masculine. Its describing word takes <b>-ī</b>: <i>avārī</i>."],
       ["agricola", 0, "nom. sg.", "number", "<i>Agricola</i> is one farmer. “The farmers” are more than one: <i>agricolae</i>."],
       ["amat", 3, "3rd sg. pres.", "number", "<i>Amat</i> is “he / she / it loves”. The farmers love: <i>amant</i>."]],
      ["describes", "<i>Avārī</i> belongs to <i>Agricolae</i>: keep the two side by side."],
      "Romans usually put the verb last: <i>pecūniam amant</i>.",
      [{ say: "“The farmers” are more than one. Which ending does the verb take?", eliminates: "number" },
       { say: "Is <i>agricola</i> masculine or feminine? Its describing word follows that." }],
      "“The farmers” are the subject: <i>Agricolae</i>, with <i>amant</i>. <i>Agricola</i> is masculine: <i>avārī</i>."),

    q(7, "The poet gives money to the women.", null, [
      w("Poēta", "nom", "poēta", "poet", "the poet", "nom. sg."),
      w("fēminīs", "dat", "fēmina", "woman", "to the women", "dat. pl."),
      w("pecūniam", "acc", "pecūnia", "money", "money", "acc. sg."),
      w("dat", "verb", "dō", "give", "gives", "3rd sg. pres.", { after: "." })],
      [["fēminās", 1, "acc. pl.", "to-whom", "“To the women” is the dative: <i>fēminīs</i>. <i>Fēminās</i> would be given away."],
       ["poētae", 0, "nom. pl.", "number", "<i>Poētae</i> here would be more than one poet. “The poet” is one: <i>poēta</i>."],
       ["dant", 3, "3rd pl. pres.", "number", "<i>Dant</i> is “they give”. One poet gives: <i>dat</i>."]],
      null,
      "Romans usually put the verb last: <i>pecūniam dat</i>.",
      [{ say: "“The poet” is one. Which ending does the verb take?", eliminates: "number" },
       { say: "“To the women”: which case says “to”?" }],
      "“The poet” is the subject: <i>Poēta</i>, with <i>dat</i>. “To the women” is the dative: <i>fēminīs</i>."),

    q(8, "My daughters call the Roman sailor.", null, [
      w("Fīliae", "nom", "fīlia", "daughter", "daughters", "nom. pl."),
      w("meae", "nom", "meus", "my", "my", "nom. pl.", { of: 0 }),
      w("nautam", "acc", "nauta", "sailor", "the sailor", "acc. sg."),
      w("Rōmānum", "acc", "Rōmānus", "Roman", "Roman", "acc. sg.", { of: 2 }),
      w("vocant", "verb", "vocō", "call, summon", "(they) call", "3rd pl. pres.", { after: "." })],
      [["Rōmānam", 3, "acc. sg.", "rhyme", "<i>Nauta</i> ends in -a, but it is masculine. Its describing word takes <b>-um</b>: <i>Rōmānum</i>."],
       ["fīlia", 0, "nom. sg.", "number", "<i>Fīlia</i> is one daughter. “My daughters” are more than one: <i>fīliae</i>."],
       ["vocat", 4, "3rd sg. pres.", "number", "<i>Vocat</i> is “he / she / it calls”. The daughters call: <i>vocant</i>."]],
      ["describes", "<i>Meae</i> stays by <i>Fīliae</i>, and <i>Rōmānum</i> by <i>nautam</i>."],
      "Romans usually put <i>meae</i> and <i>Rōmānum</i> after their nouns, and the verb last.",
      [{ say: "“My daughters” are more than one. Which ending does the verb take?", eliminates: "number" },
       { say: "<i>Nauta</i> ends in -a. Is it masculine or feminine?" }],
      "“My daughters” are the subject: <i>Fīliae meae</i>, with <i>vocant</i>. <i>Nauta</i> is masculine: <i>nautam Rōmānum</i>."),

    q(9, "Your son loves the ancient country.", null, [
      w("Fīlius", "nom", "fīlius", "son", "son", "nom. sg."),
      w("tuus", "nom", "tuus", "your", "your", "nom. sg.", { of: 0 }),
      w("patriam", "acc", "patria", "country", "the country", "acc. sg."),
      w("antīquam", "acc", "antīquus", "ancient", "ancient", "acc. sg.", { of: 2 }),
      w("amat", "verb", "amō", "love", "loves", "3rd sg. pres.", { after: "." })],
      [["tua", 1, "nom. sg.", "gender", "<i>Fīlius</i> is masculine, so its describing word is too: <i>tuus</i>, not <i>tua</i>."],
       ["antīquum", 3, "acc. sg.", "gender", "<i>Antīquum</i> is masculine or neuter. <i>Patria</i> is feminine: <i>patriam antīquam</i>."],
       ["amant", 4, "3rd pl. pres.", "number", "<i>Amant</i> is “they love”. One son loves: <i>amat</i>."]],
      ["describes", "<i>Tuus</i> stays by <i>Fīlius</i>, and <i>antīquam</i> by <i>patriam</i>."],
      "Romans usually put <i>tuus</i> after its noun, and the verb last.",
      [{ say: "“Your son” is one. Which ending does the verb take?", eliminates: "number" },
       { say: "Is <i>fīlius</i> masculine or feminine? And <i>patria</i>?" }],
      "“Your son” is the subject: <i>Fīlius tuus</i>, with <i>amat</i>. <i>Patria</i> is feminine: <i>patriam antīquam</i>."),

    q(10, "The farmer’s son is without a farm.", null, [
      w("Fīlius", "nom", "fīlius", "son", "son", "nom. sg."),
      w("agricolae", "gen", "agricola", "farmer", "the farmer’s", "gen. sg.", { of: 0 }),
      w("sine", null, "sine", "without", "without", "preposition"),
      w("agrō", "abl", "ager", "field, farm", "a farm", "abl. sg."),
      w("est", "verb", "est", "is", "is", "3rd sg. pres.", { after: "." })],
      [["agrum", 3, "acc. sg.", "preposition", "<i>Sine</i>, “without”, takes the ablative: <i>agrō</i>. <i>Agrum</i> is the accusative."],
       ["agricolam", 1, "acc. sg.", "whose", "“The farmer’s” says whose son: the genitive, <i>agricolae</i>. <i>Agricolam</i> would get the action."],
       ["agrīs", 3, "abl. pl.", "noun-number", "<i>Agrīs</i> is more than one farm. “A farm” is one: <i>agrō</i>."]],
      ["preposition", "<i>Sine</i> goes right before its noun, <i>agrō</i>, and <i>agricolae</i> stays by <i>Fīlius</i>."],
      "Romans usually put the owner after the thing owned, and <i>est</i> last.",
      [{ say: "“Is” is <i>est</i>. Who is the subject, and which case is “the farmer’s”?", eliminates: "whose" },
       { say: "<i>Sine</i> means “without”. Which case does it take?" }],
      "“The son” is the subject: <i>Fīlius</i>. Whose? <i>agricolae</i>. <i>Sine</i> takes the ablative: <i>sine agrō</i>."),

    q(11, "The poets often think about my fields.", null, [
      w("Poētae", "nom", "poēta", "poet", "the poets", "nom. pl."),
      w("dē", null, "dē", "about, concerning", "about", "preposition"),
      w("agrīs", "abl", "ager", "field, farm", "fields", "abl. pl."),
      w("meīs", "abl", "meus", "my", "my", "abl. pl.", { of: 2 }),
      w("saepe", null, "saepe", "often", "often", "adverb"),
      w("cōgitant", "verb", "cōgitō", "think", "(they) think", "3rd pl. pres.", { after: "." })],
      [["agrōs", 2, "acc. pl.", "preposition", "<i>Dē</i>, “about”, takes the ablative: <i>agrīs</i>. <i>Agrōs</i> is the accusative."],
       ["poēta", 0, "nom. sg.", "number", "<i>Poēta</i> is one poet. “The poets” are more than one: <i>poētae</i>."],
       ["cōgitat", 5, "3rd sg. pres.", "number", "<i>Cōgitat</i> is “he / she / it thinks”. The poets think: <i>cōgitant</i>."]],
      ["preposition", "<i>Dē</i> goes right before <i>agrīs meīs</i>, and those two stay side by side."],
      "Romans usually put <i>saepe</i> right before the verb, and the verb last.",
      [{ say: "“The poets” are more than one. Which ending does the verb take?", eliminates: "number" },
       { say: "<i>Dē</i> means “about”. Which case does it take?" }],
      "“The poets” are the subject: <i>Poētae</i>, with <i>cōgitant</i>. <i>Dē</i> takes the ablative: <i>dē agrīs meīs</i>."),

    q(12, "The greedy sailors do not praise the poets.", null, [
      w("Nautae", "nom", "nauta", "sailor", "the sailors", "nom. pl."),
      w("avārī", "nom", "avārus", "greedy", "greedy", "nom. pl.", { of: 0 }),
      w("poētās", "acc", "poēta", "poet", "the poets", "acc. pl."),
      w("nōn", null, "nōn", "not", "not", "adverb"),
      w("laudant", "verb", "laudō", "praise", "(they) praise", "3rd pl. pres.", { after: "." })],
      [["avārae", 1, "nom. pl.", "rhyme", "<i>Nautae</i> ends in <b>-ae</b>, but it is masculine. Its describing word takes <b>-ī</b>: <i>avārī</i>."],
       ["poētae", 2, "nom. pl.", "who-whom", "The poets do not do the praising: they need the object’s ending, <i>poētās</i>. <i>Poētae</i> would be a subject."],
       ["laudat", 4, "3rd sg. pres.", "number", "<i>Laudat</i> is “he / she / it praises”. The sailors praise: <i>laudant</i>."]],
      ["not", "<i>Nōn</i> goes right before the word it says “not” to: <i>nōn laudant</i>. And <i>avārī</i> stays by <i>Nautae</i>."],
      "Romans usually put <i>nōn</i> right before the verb, and the verb last.",
      [{ say: "“The sailors” are more than one. Which ending does the verb take?", eliminates: "number" },
       { say: "Is <i>nauta</i> masculine or feminine? Its describing word follows that." }],
      "“The greedy sailors” are the subject: <i>Nautae avārī</i>, with <i>nōn laudant</i>. The poets are the object: <i>poētās</i>."),

    q(13, "Today we see a great number of men.", null, [
      w("Hodiē", null, "hodiē", "today", "today", "adverb"),
      w("magnum", "acc", "magnus", "large, great", "great", "acc. sg.", { of: 2 }),
      w("numerum", "acc", "numerus", "number", "a number", "acc. sg."),
      w("virōrum", "gen", "vir", "man", "of men", "gen. pl.", { of: 2 }),
      w("vidēmus", "verb", "videō", "see", "we see", "1st pl. pres.", { after: "." })],
      [["numerus", 2, "nom. sg.", "who-whom", "<i>Numerus</i> has a subject’s ending. The number is what we see: it needs the object’s ending, <i>numerum</i>."],
       ["virōs", 3, "acc. pl.", "whose", "<i>Virōs</i> is the object’s ending. “Of men” says whose number: the genitive, <i>virōrum</i>."],
       ["virī", 3, "gen. sg.", "noun-number", "<i>Virī</i> is “of the man”, one. “Of men” is more than one: <i>virōrum</i>."],
       ["videō", 4, "1st sg. pres.", "number", "<i>Videō</i> is “I see”, one person. “We” are more than one: <b>-mus</b>, <i>vidēmus</i>."]],
      ["order", "<i>Magnum</i> and <i>virōrum</i> stay right by <i>numerum</i>: a great number of men."],
      "Romans often put <i>Hodiē</i> first, and usually the verb last.",
      [{ say: "“We see”: which ending says “we”?", eliminates: "number" },
       { say: "<i>Numerus</i> means “number”. Here the number gets seen: which ending? And which case says “of men”?" }],
      "“We see” takes <b>-mus</b>: <i>vidēmus</i>. The number gets seen: <i>magnum numerum</i>. In the second declension “of” more than one is <b>-ōrum</b>: <b>virōrum</b>.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["3l"] = {
    chapter: 3, grade: 6,
    method: [
      { title: "Find the doer", text: "Who does it, and how many? The verb: -t for he / she / it, -nt for they. The subject matches: agricola with -t, agricolae with -nt." },
      { title: "Give each its job", text: "For amīcus: object -um or -ōs, “of” -ī or -ōrum, “to” -ō or -īs. A lone phrase is nominative unless its English says otherwise." },
      { title: "Match the endings", text: "A describing word takes its noun’s gender, number and case. Agricola is masculine: Rōmānus." }
    ],
    wordList: {
      groups: [
        { title: "Describing words (adjectives)", items: [
          { la: "antīquus, antīqua, antīquum", en: "ancient, old-time" },
          { la: "tuus, tua, tuum", en: "your (one person’s)" }
        ] },
        { title: "More verbs", items: [
          { la: "moneō, monēre, monuī, monitum", en: "to remind, to advise, to warn" }
        ] },
        { title: "Other words", items: [
          { la: "est", en: "is" },
          { la: "saepe", en: "often" }
        ] }
      ]
    },
    files: [{
      id: "c3-lat", n: 9, title: "Say It in Latin",
      blurb: "Read the English, like your quiz, and build the Latin: -us, -ī, -ō, -um.",
      briefing: [
        { mood: "wave", say: "Now the other way round: English, as on your quizzes, and Latin words to build it with. Some of the Latin words are traps." },
        { mood: "point", show: "recap", say: "My method: find who does it, give each word the ending of its job, then check that the words match." },
        { mood: "think", say: "A phrase is nominative unless the English says otherwise: “of” is the genitive, “to” or “for” the dative." },
        { mood: "think", say: "<i>Agricola</i>, <i>nauta</i> and <i>poēta</i> end in -a, but are masculine: <i>agricola Rōmānus</i>, not <i>Rōmāna</i>." },
        { mood: "search", say: "Let’s write some Latin. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "Who does it, and how many? -t for he / she / it, -nt for they." },
        { k: "nom", text: "Each job has its ending: the subject nominative, the object accusative." },
        { k: "gen", text: "“Of” is the genitive, “to” the dative. A describing word matches its noun." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
