/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 8 (6th grade, Latin IA), add-on "8l".
 *
 * This file is DATA ONLY. It sets window.CD_MORE["8l"] and has no other effect. The game loads it with the
 * files of chapter 8 (chapter 8's entry in js/courses.js names it in more) and adds its file after them: the
 * file comes after the chapter's own files and "Say It in English" ("8t").
 *
 * Strings named say / why / usual and the clue texts may contain the inline tags <b>, <i> and <u> only.
 * Everything else is plain text: the file title and blurb, recap items, the method, the English to translate,
 * the decoy tiles, a word's g, en and f.
 *
 * Shape: the file has the shape of the files of CD_DATA (see the header of js/data.js). Its questions are of
 * type "sentence" with kind "translate" and to "la": an English phrase or sentence (translation) and a tray of
 * Latin word tiles.
 *   words        the right Latin in its usual order, one tile a word; each word has its dictionary meaning g,
 *                its meaning here en and its form f; a describing word has of, the index of its noun in words;
 *                a genitive has of, the index of the noun it belongs to
 *   case         a phrase only: the case its English asks (a phrase is nominative unless the English says
 *                otherwise)
 *   decoys       wrong tiles { t, w, f, k, say, lemma? }: a real Latin form that a child writes for the word w
 *                when one point goes wrong; f is its form, lemma its headword where it is another word (cōpia
 *                for cōpiae and the reverse, dūcō for doceō, līber for liber, littera for litterae); k is the
 *                slip (number, person, command, infinitive, who-whom, noun-number, whose, to-whom, describes,
 *                preposition, meaning, tense, lookalike), say is what the Inspector says when it is on the
 *                line
 *   order        { k, say }: what the Inspector says when the right words break the order rule (left out where
 *                every order is right); usual: why Romans would put the words as in words
 *
 * CD_MORE["8l"] = {
 *   chapter: 8, grade: 6,
 *   method: [{ title, text }],          // the method of the file below
 *   wordList: { groups: [{ title, items: [{ la, note?, en }] }] },   // only the entries chapter 8's lists lack
 *   files: [
 *     c8-lat  Say It in Latin: read the English as on the class's quizzes and build the Latin from word
 *             tiles; the third family of verbs: the present with -i- (agit), the future with -e- (vincet;
 *             scrībent as a trap) and -am (discam), never -bi-; the infinitive after dēbent (scrībere); its
 *             orders (dūc, trahite); grātiās agere "thank" with the dative of the one thanked (agricolae); ad
 *             with the accusative, ex and ē with the ablative (ē only before a consonant); doceō with the ones
 *             taught as its object; cōpia "supply" and cōpiae "troops"; litterae "a letter"; tamen.
 *   ]
 * }
 *
 * Words: chapters 1 to 8 of the vocabulary file only. Every lemma is a headword of that file letter for letter;
 * the idiom grātiās agere is written as js/units/ch08.js writes it: both of its words (grātiās, acc. pl., with
 * no job of its own, and a form of agō) have the lemma "grātiās agere" and g "thank", each its own tile; a
 * decoy of the idiom stands in its verb's place (aget, agunt). Forms: the present, imperfect and future of the
 * first, second and third conjugations; the orders; the first, second and third declensions.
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
    var o = { id: "c8-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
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
    q(1, "Nevertheless, I will learn.", null, [
      w("Tamen", null, "tamen", "nevertheless, still", "nevertheless", "adverb"),
      w("discam", "verb", "discō", "learn", "I will learn", "1st sg. fut.", { after: "." })],
      [["discō", 1, "1st sg. pres.", "tense", "<i>Discō</i> is “I learn”, now. “I will” in the third family ends in <b>-am</b>: <i>discam</i>."],
       ["discēbam", 1, "1st sg. impf.", "tense", "<i>Discēbam</i>, with <b>-ēbā-</b>, is “I used to learn”. “I will learn” is <i>discam</i>."],
       ["discēmus", 1, "1st pl. fut.", "number", "<i>Discēmus</i> is “we will learn”. “I” is one: <i>discam</i>."]],
      null,
      "Romans often put <i>tamen</i> first: <i>tamen discam</i>.",
      [{ say: "“I will learn”: in the third family, which ending says “I will”?", eliminates: "tense" },
       { say: "“I” is one person. Which ending, <b>-am</b> or <b>-ēmus</b>?" }],
      "“I will learn”: the third family’s future says “I will” with <b>-am</b>: <i>discam</i>, not <i>discō</i>. “Nevertheless” is <i>tamen</i>."),

    q(2, "from the ground", "abl", [
      w("ē", null, "ex", "out of, from", "from", "preposition"),
      w("terrā", "abl", "terra", "earth, ground, land", "the ground", "abl. sg.")],
      [["terram", 1, "acc. sg.", "preposition", "<i>Ē</i> takes the ablative: <i>terrā</i>, with a long <b>ā</b>, not <i>terram</i>."],
       ["terrīs", 1, "abl. pl.", "noun-number", "<i>Terrīs</i> is more than one land. “The ground” is one: <i>terrā</i>."]],
      ["preposition", "<i>Ē</i> stands right before its noun: <i>ē terrā</i>."],
      null,
      [{ say: "“From” here is <i>ē</i>. Which case comes after it?", eliminates: "preposition" },
       { say: "“The ground” is one. Which ending for one, in that case?" }],
      "<i>Ē</i>, “out of, from”, takes the ablative: <i>terrā</i>. <i>Ē</i> stands only before a consonant, as here before <b>t</b>."),

    q(3, "Lead (sg.) our troops!", null, [
      w("Dūc", "verb", "dūcō", "lead", "lead (sg.)", "imperative sg."),
      w("cōpiās", "acc", "cōpiae", "supplies, troops", "troops", "acc. pl."),
      w("nostrās", "acc", "noster", "our, ours", "our", "acc. pl.", { of: 1, after: "!" })],
      [["dūcis", 0, "2nd sg. pres.", "command", "<i>Dūcis</i> says that you (sg.) lead. The order to one person is <i>dūc</i>."],
       ["dūcite", 0, "imperative pl.", "number", "<i>Dūcite</i> is an order to more than one. To one person: <i>dūc</i>."],
       ["cōpiam", 1, "acc. sg.", "meaning", "<i>Cōpiam</i> is one supply. Troops are <i>cōpiae</i>, a plural: <i>cōpiās</i>.", "cōpia"]],
      ["describes", "<i>Nostrās</i> goes with <i>cōpiās</i>: keep the two side by side."],
      "Romans usually put the order first, and <i>nostrās</i> after its noun: <i>dūc cōpiās nostrās</i>.",
      [{ say: "“Lead (sg.)!” is an order to one person. Which form of the verb <i>dūcō</i>?", eliminates: "command" },
       { say: "Troops: <i>cōpia</i> or <i>cōpiae</i>? Which one means troops?" }],
      "An order to one person: <i>dūc</i>, with no <b>-e</b>. Troops are <i>cōpiae</i>, here the object: <i>cōpiās nostrās</i>."),

    q(4, "to my brother", "dat", [
      w("frātrī", "dat", "frāter", "brother", "to the brother", "dat. sg."),
      w("meō", "dat", "meus", "my", "my", "dat. sg.", { of: 0 })],
      [["frātris", 0, "gen. sg.", "to-whom", "“To my brother” is the dative: <i>frātrī</i>, with <b>-ī</b>. <i>Frātris</i> is “of the brother”."],
       ["meī", 1, "gen. sg.", "describes", "<i>Meī</i> only looks like <i>frātrī</i>. The dative of <i>meus</i> is <i>meō</i>."]],
      null,
      "Romans usually put <i>meō</i> after its noun: <i>frātrī meō</i>.",
      [{ say: "“To my brother”: which case says “to”?", eliminates: "to-whom" },
       { say: "<i>Frāter</i> is masculine. What is the dative of <i>meus</i>?" }],
      "“To” is the dative: <i>frātrī</i>, with <b>-ī</b>. “My” follows the brother’s case, not his look: <i>meō</i>."),

    q(5, "Your (sg.) sisters ought to write a letter.", null, [
      w("Sorōrēs", "nom", "soror", "sister", "sisters", "nom. pl."),
      w("tuae", "nom", "tuus", "your", "your (sg.)", "nom. pl.", { of: 0 }),
      w("litterās", "acc", "litterae", "a letter, epistle", "a letter", "acc. pl."),
      w("scrībere", "verb", "scrībō", "write", "to write", "infinitive"),
      w("dēbent", "verb", "dēbeō", "ought, must", "(they) ought", "3rd pl. pres.", { after: "." })],
      [["scrībunt", 3, "3rd pl. pres.", "infinitive", "<i>Scrībunt</i> says that they write. After <i>dēbent</i>, “to write” is the infinitive: <i>scrībere</i>."],
       ["dēbet", 4, "3rd sg. pres.", "number", "<i>Dēbet</i> is for one. The sisters are more than one: <i>dēbent</i>."],
       ["litteram", 2, "acc. sg.", "meaning", "<i>Litteram</i> is one letter of the alphabet. A letter you send is the plural <i>litterae</i>: <i>litterās</i>.", "littera"]],
      ["describes", "<i>Tuae</i> goes with <i>Sorōrēs</i>: keep the two side by side."],
      "Romans usually put the verb last, and the infinitive right before it: <i>litterās scrībere dēbent</i>.",
      [{ say: "“Ought to write”: which word takes the ending, and which one says “to write”?", eliminates: "infinitive" },
       { say: "A letter you write and send: <i>littera</i> or <i>litterae</i>?" }],
      "<i>Dēbent</i>, <b>-nt</b>, goes with <i>Sorōrēs tuae</i>, and “to write” is <i>scrībere</i>. A letter you send is the plural: <i>litterās</i>."),

    q(6, "Cicero thanks the farmer.", null, [
      w("Cicerō", "nom", "Cicerō", "Cicero", "Cicero", "nom. sg."),
      w("agricolae", "dat", "agricola", "farmer", "the farmer", "dat. sg."),
      w("grātiās", null, "grātiās agere", "thank", "thanks", "acc. pl."),
      w("agit", "verb", "grātiās agere", "thank", "thanks", "3rd sg. pres.", { after: "." })],
      [["agricolam", 1, "acc. sg.", "to-whom", "In English the farmer is thanked. In Latin he receives the thanks, <i>grātiās</i>: the dative, <i>agricolae</i>."],
       ["aget", 3, "3rd sg. fut.", "tense", "<i>Aget</i>, with <b>-e-</b>, is “will thank”. “Thanks”, now, is <i>agit</i>, with <b>-i-</b>."],
       ["agunt", 3, "3rd pl. pres.", "number", "<i>Agunt</i> is “they thank”. Cicero is one: <i>agit</i>."]],
      null,
      "Romans usually put the doer first and the verb last: <i>Cicerō agricolae grātiās agit</i>.",
      [{ say: "“Thanks”, now, and one person: which form of the verb, with <b>-i-</b> or <b>-e-</b>?", eliminates: "tense" },
       { say: "<i>Grātiās agere</i>: the farmer receives the thanks. Which case is that?" }],
      "“Thank” is <i>grātiās agere</i>: the farmer receives the thanks, so he is dative, <i>agricolae</i>. Now, and one: <i>agit</i>."),

    q(7, "Courage will conquer dangers.", null, [
      w("Virtūs", "nom", "virtūs", "courage, virtue", "courage", "nom. sg."),
      w("perīcula", "acc", "perīculum", "danger, risk", "dangers", "acc. pl."),
      w("vincet", "verb", "vincō", "conquer", "will conquer", "3rd sg. fut.", { after: "." })],
      [["vincit", 2, "3rd sg. pres.", "tense", "<i>Vincit</i> is “conquers”, now. “Will” in the third family is <b>-e-</b>: <i>vincet</i>."],
       ["virtūtem", 0, "acc. sg.", "who-whom", "Courage does the conquering: it is the subject, <i>Virtūs</i>. <i>Virtūtem</i> would be conquered."],
       ["vincent", 2, "3rd pl. fut.", "number", "<i>Vincent</i> is “they will conquer”. Courage is one: <i>vincet</i>."]],
      null,
      "Romans usually put the verb last: <i>perīcula vincet</i>.",
      [{ say: "“Will conquer”: which ending, and which vowel says “will” in the third family?", eliminates: "tense" },
       { say: "Courage does the conquering. Which case is that?" }],
      "Courage is the subject: <i>Virtūs</i>. “Will conquer” is <i>vincet</i>, with <b>-e-</b>; the dangers are its object, <i>perīcula</i>."),

    q(8, "a large supply of books", "nom", [
      w("magna", "nom", "magnus", "large, great", "large", "nom. sg.", { of: 1 }),
      w("cōpia", "nom", "cōpia", "abundance, supply", "supply", "nom. sg."),
      w("librōrum", "gen", "liber", "book", "of books", "gen. pl.", { of: 1 })],
      [["cōpiae", 1, "nom. pl.", "meaning", "<i>Cōpiae</i>, a plural, are troops or supplies. One supply is <i>cōpia</i>.", "cōpiae"],
       ["librōs", 2, "acc. pl.", "whose", "“Of books” is the genitive: <i>librōrum</i>. <i>Librōs</i> would get the action."],
       ["librī", 2, "gen. sg.", "noun-number", "<i>Librī</i> is “of the book”, one. “Of books” is more than one: <i>librōrum</i>."]],
      null,
      "Romans often put <i>magna</i> first, and the books after the supply: <i>magna cōpia librōrum</i>.",
      [{ say: "Nothing before “a large supply”: the phrase is nominative. Which word is one supply?", eliminates: "meaning" },
       { say: "“Of books” says whose, and more than one. Which ending?" }],
      "One supply is <i>cōpia</i>, nominative, and “large” follows it: <i>magna</i>. “Of books” is the genitive plural: <i>librōrum</i>."),

    q(9, "The poets used to praise the victory.", null, [
      w("Poētae", "nom", "poēta", "poet", "the poets", "nom. pl."),
      w("victōriam", "acc", "victōria", "victory", "the victory", "acc. sg."),
      w("laudābant", "verb", "laudō", "praise", "(they) used to praise", "3rd pl. impf.", { after: "." })],
      [["poēta", 0, "nom. sg.", "number", "“The poets” are more than one: <i>Poētae</i>. <i>Poēta</i> is one poet."],
       ["laudābat", 2, "3rd sg. impf.", "number", "<i>Laudābat</i> is for one. The poets are more than one: <i>laudābant</i>."],
       ["laudābunt", 2, "3rd pl. fut.", "tense", "“Used to” is the imperfect, <b>-bā-</b>: <i>laudābant</i>. <i>Laudābunt</i> is “they will praise”."],
       ["victōria", 1, "nom. sg.", "who-whom", "<i>Victōria</i> has a subject’s ending. The victory is praised: it needs the object’s ending, <i>victōriam</i>."]],
      null,
      "Romans usually put the verb last: <i>victōriam laudābant</i>.",
      [{ say: "“The poets used to praise”: more than one, and in the past. Which sign and which ending?", eliminates: "tense" },
       { say: "The victory is praised. Which ending does it need?" }],
      "<i>Laudābant</i>: <b>-bā-</b> is “used to”, <b>-nt</b> more than one, <i>Poētae</i>. The victory is the object: <i>victōriam</i>."),

    q(10, "from the old books", "abl", [
      w("ex", null, "ex", "out of, from", "from", "preposition"),
      w("librīs", "abl", "liber", "book", "the books", "abl. pl."),
      w("antīquīs", "abl", "antīquus", "ancient, old-time", "old", "abl. pl.", { of: 1 })],
      [["librōs", 1, "acc. pl.", "preposition", "<i>Ex</i> takes the ablative: <i>librīs</i>, not <i>librōs</i>."],
       ["līberīs", 1, "abl. pl.", "lookalike", "<i>Līberīs</i>, with a long <b>ī</b> and its <b>e</b>, means “free”. Books are <i>librīs</i>.", "līber"],
       ["antīquōs", 2, "acc. pl.", "describes", "<i>Antīquōs</i> would not match <i>librīs</i>. The ablative plural is <i>antīquīs</i>."]],
      ["preposition", "<i>Ex</i> stands right before its noun and the noun’s describing word: <i>ex librīs antīquīs</i>."],
      "Romans usually put <i>antīquīs</i> after its noun: <i>librīs antīquīs</i>.",
      [{ say: "“From” here is <i>ex</i>. Which case comes after it?", eliminates: "preposition" },
       { say: "“Books” or “free”? Look at the first <b>i</b>." }],
      "<i>Ex</i> takes the ablative: <i>librīs</i>, short <b>i</b>, books. “Old” matches them: <i>antīquīs</i>."),

    q(11, "If the writer teaches my sisters, they write.", null, [
      w("Sī", null, "sī", "if", "if", "conjunction"),
      w("scrīptor", "nom", "scrīptor", "writer, author", "the writer", "nom. sg."),
      w("sorōrēs", "acc", "soror", "sister", "sisters", "acc. pl."),
      w("meās", "acc", "meus", "my", "my", "acc. pl.", { of: 2 }),
      w("docet", "verb", "doceō", "teach", "teaches", "3rd sg. pres.", { after: "," }),
      w("scrībunt", "verb", "scrībō", "write", "they write", "3rd pl. pres.", { after: "." })],
      [["sorōribus", 2, "dat. pl.", "to-whom", "<i>Doceō</i> takes the ones taught as its object: <i>sorōrēs</i>, not the dative <i>sorōribus</i>."],
       ["scrībent", 5, "3rd pl. fut.", "tense", "<i>Scrībent</i>, with <b>-e-</b>, is “they will write”. “They write”, now, is <i>scrībunt</i>."],
       ["docent", 4, "3rd pl. pres.", "number", "<i>Docent</i> is “they teach”. One writer teaches: <i>docet</i>."],
       ["dūcet", 4, "3rd sg. fut.", "lookalike", "<i>Dūcet</i>, with <b>ū</b>, is “will lead”. “Teaches” is <i>docet</i>, from <i>doceō</i>.", "dūcō"]],
      ["if", "<i>Sī</i> starts its part, and the part stays together: <i>sī scrīptor sorōrēs meās docet</i>."],
      "Romans usually put the <i>sī</i> part first, as the English does.",
      [{ say: "“They write” is now. Which form of the verb? <i>Scrībent</i>, with its <b>-e-</b>, says “will”.", eliminates: "tense" },
       { say: "The sisters are taught. Which case does <i>doceō</i> want for them?" }],
      "<i>Sī scrīptor sorōrēs meās docet</i>: one writer, now, and the ones taught as the object. Then <i>scrībunt</i>, with no <b>-e-</b>: they write, now."),

    q(12, "Boys, drag the gifts to the queen!", null, [
      w("Puerī", "voc", "puer", "boy", "boys", "voc. pl.", { after: "," }),
      w("trahite", "verb", "trahō", "drag", "drag", "imperative pl."),
      w("dōna", "acc", "dōnum", "gift, present", "the gifts", "acc. pl."),
      w("ad", null, "ad", "to, up to, near to", "to", "preposition"),
      w("rēgīnam", "acc", "rēgīna", "queen", "the queen", "acc. sg.", { after: "!" })],
      [["trahitis", 1, "2nd pl. pres.", "command", "<i>Trahitis</i> says that you (pl.) drag. The order to more than one is <i>trahite</i>."],
       ["trahe", 1, "imperative sg.", "number", "<i>Trahe</i> is an order to one person. The boys are more than one: <i>trahite</i>."],
       ["rēgīnā", 4, "abl. sg.", "preposition", "<i>Ad</i> takes the accusative: <i>ad rēgīnam</i>, not <i>rēgīnā</i>."]],
      ["preposition", "<i>Ad</i> goes right before <i>rēgīnam</i>, and <i>Puerī</i> stands before or after <i>trahite dōna ad rēgīnam</i>."],
      "Romans often call the person first, and put the order right after: <i>Puerī, trahite</i>.",
      [{ say: "“Drag!” is an order to the boys, more than one. Which form of the verb <i>trahō</i>?", eliminates: "command" },
       { say: "“To the queen” is <i>ad</i>. Which case comes after it?" }],
      "An order to more than one: <i>trahite</i>, for the boys, <i>Puerī</i>. <i>Ad</i> takes the accusative: <i>ad rēgīnam</i>.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["8l"] = {
    chapter: 8, grade: 6,
    method: [
      { title: "Find the doer", text: "Who does it, how many, when? Third family: agit, agunt now; aget, agent will (e before the person ending); -am I will; -ēbā- used to." },
      { title: "Give each its job", text: "ad takes the accusative, ex and ē the ablative (ē only before a consonant). doceō takes the ones taught as its object." },
      { title: "Match the endings", text: "A describing word takes its noun’s gender, number and case. An order: dūc or age to one, dūcite or agite to more." }
    ],
    wordList: {
      groups: [
        { title: "Older nouns (first declension)", items: [
          { la: "littera, litterae", note: "f.", en: "a letter of the alphabet" },
          { la: "terra, terrae", note: "f.", en: "earth, ground, land, country" }
        ] },
        { title: "Older nouns (second declension)", items: [
          { la: "perīculum, perīculī", note: "n.", en: "danger, risk" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "antīquus, antīqua, antīquum", en: "ancient, old-time" },
          { la: "tuus, tua, tuum", en: "your (one person’s)" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "dēbeō, dēbēre, dēbuī, dēbitum", en: "to owe; ought, must, should" }
        ] },
        { title: "Older little words", items: [
          { la: "sī", en: "if" }
        ] }
      ]
    },
    files: [{
      id: "c8-lat", n: 7, title: "Say It in Latin",
      blurb: "Read the English, like your quiz, and build the Latin: the third family.",
      briefing: [
        { mood: "wave", say: "Now the other way round: English, as on your quizzes, and Latin words to build it with. Some of the Latin words are traps. Your class’s “you all” is my “you (pl.)”." },
        { mood: "point", show: "recap", say: "My method: find who does it and when, give each word the ending of its job, then check that the words match." },
        { mood: "think", say: "A lone phrase is nominative unless the English says otherwise: “of” is the genitive, “to” or “for” the dative. But going “to” a person or place is usually <i>ad</i> with the accusative." },
        { mood: "think", say: "“Will” in the third family has no <b>-bi-</b>: <i>aget</i>, <i>agent</i>, and <i>agam</i> for “I will”. An order is <i>age</i> to one person, <i>agite</i> to more." },
        { mood: "search", say: "Let’s write some Latin. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "“Will” in the third family: aget, agent; “I will” is agam. No -bi-." },
        { k: "verb", text: "An order: dūc or age to one, dūcite or agite to more." },
        { k: "abl", text: "ex and ē take the ablative (ē before a consonant only); ad the accusative." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
