/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 7 (6th grade, Latin IA), add-on "7l".
 *
 * This file is DATA ONLY. It sets window.CD_MORE["7l"] and has no other effect. The game loads it with the
 * files of chapter 7 (chapter 7's entry in js/courses.js names it in more) and adds its file after them: the
 * file comes after the chapter's own files, the add-on "7b" and "Say It in English" ("7t").
 *
 * Strings named say / why / usual and the clue texts may contain the inline tags <b>, <i> and <u> only.
 * Everything else is plain text: the file title and blurb, recap items, the method, the English to translate,
 * the decoy tiles, a word's g, en and f.
 *
 * Shape: the file has the shape of the files of CD_DATA (see the header of js/data.js). Its questions are of
 * type "sentence" with kind "translate" and to "la": an English phrase or sentence (translation) and a tray of
 * Latin word tiles.
 *   words        the right Latin in its usual order, one tile a word; each word has its dictionary meaning g,
 *                its meaning here en and its form f; a describing word has of, the index of its noun in words
 *                (for a word after sum, its subject); a genitive has of, the index of the noun it belongs to;
 *                the job "pred" is chapter 7's own
 *   case         a phrase only: the case its English asks (a phrase is nominative unless the English says
 *                otherwise)
 *   decoys       wrong tiles { t, w, f, k, say, lemma? }: a real Latin form that a child writes for the word w
 *                when one point goes wrong; f is its form, lemma its headword where it is another word (littera
 *                for litterae, mōs for mōrēs, vir for homō); k is the slip (number, tense, who-whom, asked,
 *                noun-number, whose, to-whom, describes, preposition, gender, rhyme, neuter, meaning, address),
 *                say is what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right words break the order rule (left out where
 *                every order is right); usual: why Romans would put the words as in words
 *
 * CD_MORE["7l"] = {
 *   chapter: 7, grade: 6,
 *   method: [{ title, text }],          // the method of the file below
 *   wordList: { groups: [{ title, items: [{ la, note?, en }] }] },   // only the entries chapter 7's lists lack
 *   files: [
 *     c7-lat  Say It in Latin: read the English as on the class's quizzes and build the Latin from word
 *             tiles; the third declension with its base from the genitive (rēx, rēgis; virgō, virginis);
 *             a describing word in its noun's gender, not its look (uxōrī bonae, corpus hūmānum, nautae
 *             bonī); post with the accusative, sine and sub (staying) with the ablative; litterae "a letter"
 *             and mōrēs "character"; homō "human being" against vir "man"; the one called (Rēx).
 *   ]
 * }
 *
 * Words: chapters 1 to 7 of the vocabulary file only (never necō). Every lemma is a headword of that file letter
 * for letter. Forms: the present, imperfect and future of the first and second conjugations and of sum; the
 * first, second and third declensions.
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
    var o = { id: "c7-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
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
    q(1, "the human body", "nom", [
      w("corpus", "nom", "corpus", "body", "body", "nom. sg."),
      w("hūmānum", "nom", "hūmānus", "human", "human", "nom. sg.", { of: 0 })],
      [["hūmānus", 1, "nom. sg.", "gender", "<i>Corpus</i> ends in <b>-us</b>, but it is neuter: “human” takes <b>-um</b>, <i>hūmānum</i>."],
       ["corpora", 0, "nom. pl.", "noun-number", "<i>Corpora</i> is more than one body. One body is <i>corpus</i>."]],
      null,
      "Romans usually put <i>hūmānum</i> after its noun: <i>corpus hūmānum</i>.",
      [{ say: "No “of” and no “to”: the phrase is nominative. Is <i>corpus</i> masculine or neuter?", eliminates: "gender" },
       { say: "“Body” is one. Which form of <i>corpus</i> is one?" }],
      "“The body” is nominative: <i>corpus</i>. <i>Corpus</i> is neuter, though it ends in <b>-us</b>, so “human” is <i>hūmānum</i>."),

    q(2, "King, help people!", null, [
      w("Rēx", "voc", "rēx", "king", "king", "voc. sg.", { after: "," }),
      w("hominēs", "acc", "homō", "human being, man", "people", "acc. pl."),
      w("iuvā", "verb", "iuvō", "help", "help", "imperative sg.", { after: "!" })],
      [["virōs", 1, "acc. pl.", "meaning", "<i>Virōs</i> are men, heroes. People, human beings, are <i>homō</i>: <i>hominēs</i>.", "vir"],
       ["iuvāte", 2, "imperative pl.", "number", "<i>Iuvāte</i> is an order to more than one. The king is one: <i>iuvā</i>."],
       ["rēge", 0, "abl. sg.", "address", "<i>Rēge</i> is the ablative. When you call someone, a third-declension noun looks like its nominative: <i>Rēx</i>."],
       ["hominem", 1, "acc. sg.", "noun-number", "“People” is more than one: <i>hominēs</i>. <i>Hominem</i> is one person."]],
      ["order", "<i>Rēx</i>, the one called, stands before or after <i>hominēs iuvā</i>, not inside the order."],
      "Romans often call the person first, and put the order last: <i>Rēx, hominēs iuvā</i>.",
      [{ say: "“Help!” is an order to the king, one person. Which form of the verb <i>iuvō</i>?", eliminates: "number" },
       { say: "The king is called. In the third declension, what does the one called look like?" }],
      "The king is called: <i>Rēx</i>, like the nominative. An order to one is <i>iuvā</i>. People, human beings, are <i>homō</i>: <i>hominēs</i>."),

    q(3, "to the good wife", "dat", [
      w("uxōrī", "dat", "uxor", "wife", "to the wife", "dat. sg."),
      w("bonae", "dat", "bonus", "good, kind", "good", "dat. sg.", { of: 0 })],
      [["uxōris", 0, "gen. sg.", "to-whom", "“To the wife” is the dative: <i>uxōrī</i>, with <b>-ī</b>. <i>Uxōris</i> is “of the wife”."],
       ["bonī", 1, "gen. sg.", "describes", "<i>Bonī</i> only looks like <i>uxōrī</i>. A feminine dative of <i>bonus</i> is <i>bonae</i>."],
       ["bonō", 1, "dat. sg.", "gender", "<i>Uxor</i> is feminine, so “good” is too: <i>bonae</i>, not <i>bonō</i>."]],
      null,
      "Romans usually put <i>bonae</i> after its noun: <i>uxōrī bonae</i>.",
      [{ say: "“To the wife”: which case says “to”?", eliminates: "to-whom" },
       { say: "<i>Uxor</i> is feminine. Which ending does “good” take in that case?" }],
      "“To” is the dative: <i>uxōrī</i>, with <b>-ī</b>. <i>Uxor</i> is feminine, so “good” is <i>bonae</i>, though the endings differ."),

    q(4, "the queen’s letter", "nom", [
      w("litterae", "nom", "litterae", "a letter, epistle", "letter", "nom. pl."),
      w("rēgīnae", "gen", "rēgīna", "queen", "the queen’s", "gen. sg.", { of: 0 })],
      [["littera", 0, "nom. sg.", "meaning", "<i>Littera</i> is one letter of the alphabet. A letter you send is <i>litterae</i>, a plural.", "littera"],
       ["rēgīnam", 1, "acc. sg.", "whose", "“The queen’s” says whose: the genitive, <i>rēgīnae</i>. <i>Rēgīnam</i> would get the action."],
       ["litterās", 0, "acc. pl.", "asked", "With nothing to say otherwise, a phrase is nominative: <i>litterae</i>, not <i>litterās</i>."]],
      null,
      "Romans usually put the owner after the thing owned: <i>litterae rēgīnae</i>.",
      [{ say: "No “of” and no “to”: the phrase is nominative. Which word is a letter you send?", eliminates: "meaning" },
       { say: "“The queen’s” says whose. Which case?" }],
      "A letter you send is <i>litterae</i>, a plural, here nominative. “The queen’s” is the genitive: <i>rēgīnae</i>."),

    q(5, "We will dine after the song.", null, [
      w("Post", null, "post", "after, behind", "after", "preposition"),
      w("carmen", "acc", "carmen", "song, poem", "the song", "acc. sg."),
      w("cēnābimus", "verb", "cēnō", "dine", "we will dine", "1st pl. fut.", { after: "." })],
      [["carmine", 1, "abl. sg.", "preposition", "<i>Carmine</i> is the ablative. <i>Post</i> takes the accusative, and a neuter’s accusative is its nominative: <i>carmen</i>."],
       ["cēnābō", 2, "1st sg. fut.", "number", "<i>Cēnābō</i> is “I will dine”. “We” takes <b>-mus</b>: <i>cēnābimus</i>."],
       ["cēnābāmus", 2, "1st pl. impf.", "tense", "“Will” is the future, <b>-bi-</b>: <i>cēnābimus</i>. <b>-bā-</b> is “used to”."]],
      ["preposition", "<i>Post</i> stands right before its noun: <i>post carmen</i>."],
      "Romans usually put the verb last: <i>post carmen cēnābimus</i>.",
      [{ say: "“We will dine”: which ending says “we”, and which sign says “will”?", eliminates: "tense" },
       { say: "“After” is <i>post</i>. Which case comes after it? What is that case of <i>carmen</i>?" }],
      "“We will dine” is <i>cēnābimus</i>: <b>-bi-</b> and <b>-mus</b>. <i>Post</i> takes the accusative, for a neuter its nominative: <i>carmen</i>."),

    q(6, "the maiden’s good character", "nom", [
      w("mōrēs", "nom", "mōrēs", "habits, morals, character", "character", "nom. pl."),
      w("bonī", "nom", "bonus", "good, kind", "good", "nom. pl.", { of: 0 }),
      w("virginis", "gen", "virgō", "maiden", "the maiden’s", "gen. sg.", { of: 0 })],
      [["mōs", 0, "nom. sg.", "meaning", "<i>Mōs</i> is one custom. “Character” is <i>mōrēs</i>, a plural word of its own.", "mōs"],
       ["bonae", 1, "gen. sg.", "describes", "<i>Bonae</i> would go with the maiden. “Good” goes with the character: <i>bonī</i>, with <i>mōrēs</i>."],
       ["virginem", 2, "acc. sg.", "whose", "“The maiden’s” says whose: the genitive, <i>virginis</i>. <i>Virginem</i> would get the action."]],
      null,
      "Romans usually put <i>bonī</i> right after its noun, and the owner after both: <i>mōrēs bonī virginis</i>.",
      [{ say: "No “of” and no “to”: the phrase is nominative. Which word says “character”?", eliminates: "meaning" },
       { say: "“The maiden’s” says whose. Which case?" }],
      "“Character” is <i>mōrēs</i>, a plural, so “good” is <i>bonī</i>. “The maiden’s” is the genitive: <i>virginis</i>."),

    q(7, "without the people’s love", "abl", [
      w("sine", null, "sine", "without", "without", "preposition"),
      w("amōre", "abl", "amor", "love", "love", "abl. sg."),
      w("populī", "gen", "populus", "the people, a people, a nation", "the people’s", "gen. sg.", { of: 1 })],
      [["amōrem", 1, "acc. sg.", "preposition", "<i>Sine</i> takes the ablative: <i>amōre</i>, not <i>amōrem</i>."],
       ["populō", 2, "abl. sg.", "whose", "“The people’s” says whose: the genitive, <i>populī</i>. <i>Populō</i> is the dative or the ablative."]],
      ["preposition", "<i>Sine</i> stands right before its noun and the noun’s owner: <i>sine amōre populī</i>."],
      "Romans usually put the owner after the thing owned: <i>amōre populī</i>.",
      [{ say: "“Without” is <i>sine</i>. Which case comes after it?", eliminates: "preposition" },
       { say: "“The people’s” says whose. Which case?" }],
      "<i>Sine</i> takes the ablative: <i>amōre</i>, with <b>-e</b>. “The people’s” is the genitive: <i>populī</i>."),

    q(8, "The king used to give gifts to the maidens.", null, [
      w("Rēx", "nom", "rēx", "king", "the king", "nom. sg."),
      w("virginibus", "dat", "virgō", "maiden", "to the maidens", "dat. pl."),
      w("dōna", "acc", "dōnum", "gift, present", "gifts", "acc. pl."),
      w("dabat", "verb", "dō", "give, offer", "used to give", "3rd sg. impf.", { after: "." })],
      [["virginum", 1, "gen. pl.", "to-whom", "“To the maidens” is the dative: <i>virginibus</i>. <i>Virginum</i> is “of the maidens”."],
       ["dōnī", 2, "gen. sg.", "neuter", "<i>Dōnum</i> is neuter: more than one gift is <i>dōna</i>. <i>Dōnī</i> is “of the gift”."],
       ["dabant", 3, "3rd pl. impf.", "number", "<i>Dabant</i> is “they used to give”. One king: <i>dabat</i>, with <b>-t</b>."]],
      null,
      "Romans usually put the verb last: <i>dōna dabat</i>.",
      [{ say: "“The king used to give”: one, and in the past. Which sign and which ending?", eliminates: "number" },
       { say: "“To the maidens”: which case says “to”, and which ending for more than one?" }],
      "<i>Dabat</i>: <b>-bā-</b> is “used to”, <b>-t</b> one king. “To the maidens” is the dative, <i>virginibus</i>; the gifts, neuter: <i>dōna</i>."),

    q(9, "The good sailors keep the peace.", null, [
      w("Nautae", "nom", "nauta", "sailor", "the sailors", "nom. pl."),
      w("bonī", "nom", "bonus", "good, kind", "good", "nom. pl.", { of: 0 }),
      w("pācem", "acc", "pāx", "peace", "the peace", "acc. sg."),
      w("servant", "verb", "servō", "preserve, save, keep, guard", "(they) keep", "3rd pl. pres.", { after: "." })],
      [["bonae", 1, "nom. pl.", "rhyme", "<i>Nautae</i> ends in <b>-ae</b>, but it is masculine. Its describing word takes <b>-ī</b>: <i>bonī</i>."],
       ["pāx", 2, "nom. sg.", "who-whom", "The peace is kept: it needs the object’s ending, <i>pācem</i>. <i>Pāx</i> is the subject’s form."],
       ["servat", 3, "3rd sg. pres.", "number", "<i>Servat</i> is for one. The sailors are more than one: <i>servant</i>."]],
      ["describes", "<i>Bonī</i> goes with <i>Nautae</i>: keep the two side by side."],
      "Romans usually put <i>bonī</i> after its noun, and the verb last: <i>pācem servant</i>.",
      [{ say: "“The good sailors keep”: more than one. Which verb ending?", eliminates: "number" },
       { say: "<i>Nauta</i> ends in -a. Is it masculine or feminine?" }],
      "<i>Servant</i>, <b>-nt</b>: more than one, <i>Nautae</i>. <i>Nauta</i> is masculine, so “good” is <i>bonī</i>. The peace is the object: <i>pācem</i>."),

    q(10, "Dangers do not frighten the farmers.", null, [
      w("Perīcula", "nom", "perīculum", "danger, risk", "dangers", "nom. pl."),
      w("agricolās", "acc", "agricola", "farmer", "the farmers", "acc. pl."),
      w("nōn", null, "nōn", "not", "not", "adverb"),
      w("terrent", "verb", "terreō", "frighten, terrify", "(they) frighten", "3rd pl. pres.", { after: "." })],
      [["perīculī", 0, "gen. sg.", "neuter", "<i>Perīculum</i> is neuter: more than one danger is <i>perīcula</i>. <i>Perīculī</i> is “of the danger”."],
       ["agricolae", 1, "nom. pl.", "who-whom", "<i>Agricolae</i> has a subject’s ending. The farmers are not frightened: they need the object’s ending, <i>agricolās</i>."],
       ["terret", 3, "3rd sg. pres.", "number", "<i>Terret</i> is for one. Dangers are more than one: <i>terrent</i>."]],
      ["not", "<i>Nōn</i> goes right before the word it says “not” to: <i>nōn terrent</i>."],
      "Romans usually put the verb last, with <i>nōn</i> right before it.",
      [{ say: "“Dangers do not frighten”: more than one. Which verb ending?", eliminates: "number" },
       { say: "The farmers are not frightened. Which case for them?" }],
      "Dangers are the subject, a neuter plural: <i>Perīcula</i>, with <i>terrent</i>. The farmers are the object: <i>agricolās</i>."),

    q(11, "The new poet’s songs are great.", null, [
      w("Carmina", "nom", "carmen", "song, poem", "songs", "nom. pl."),
      w("poētae", "gen", "poēta", "poet", "the poet’s", "gen. sg.", { of: 0 }),
      w("novī", "gen", "novus", "new, strange", "new", "gen. sg.", { of: 1 }),
      w("magna", "pred", "magnus", "large, great", "great", "nom. pl.", { of: 0 }),
      w("sunt", "verb", "sum", "be, exist", "(they) are", "3rd pl. pres.", { after: "." })],
      [["novae", 2, "gen. sg.", "rhyme", "<i>Poēta</i> ends in -a, but it is masculine. Its describing word takes <b>-ī</b>: <i>novī</i>."],
       ["magnae", 3, "nom. pl.", "gender", "<i>Carmen</i> is neuter, so “great” is too: <i>magna</i>, not <i>magnae</i>."],
       ["est", 4, "3rd sg. pres.", "number", "<i>Est</i> is for one. The songs are more than one: <i>sunt</i>."]],
      ["describes", "<i>Novī</i> goes with <i>poētae</i>, and the two stay with <i>Carmina</i>: keep the group together."],
      "Romans usually put the owner after the thing owned, and <i>sunt</i> last.",
      [{ say: "“The songs are”: more than one. Which form of the verb <i>sum</i>?", eliminates: "number" },
       { say: "<i>Poēta</i> ends in -a: masculine or feminine? And <i>carmen</i>?" }],
      "<i>Carmina</i>, a neuter plural, takes <i>sunt</i> and <i>magna</i>. “The new poet’s” is genitive and masculine: <i>poētae novī</i>."),

    q(12, "Under the new queen the state will be free.", null, [
      w("Sub", null, "sub", "under, up under, close to", "under", "preposition"),
      w("rēgīnā", "abl", "rēgīna", "queen", "the queen", "abl. sg."),
      w("novā", "abl", "novus", "new, strange", "new", "abl. sg.", { of: 1 }),
      w("cīvitās", "nom", "cīvitās", "state, citizenship", "the state", "nom. sg."),
      w("lībera", "pred", "līber", "free", "free", "nom. sg.", { of: 3 }),
      w("erit", "verb", "sum", "be, exist", "will be", "3rd sg. fut.", { after: "." })],
      [["rēgīna", 1, "nom. sg.", "preposition", "<i>Sub</i>, with no moving, takes the ablative: <i>rēgīnā</i>, with a long <b>ā</b>. <i>Rēgīna</i>, with a short a, is the nominative."],
       ["līber", 4, "nom. sg.", "gender", "<i>Cīvitās</i> is feminine, so “free” is too: <i>lībera</i>, not <i>līber</i>."],
       ["erunt", 5, "3rd pl. fut.", "number", "<i>Erunt</i> is “they will be”. The state is one: <i>erit</i>."]],
      ["preposition", "<i>Sub</i> stands right before its noun and the noun’s describing word: <i>sub rēgīnā novā</i>."],
      "Romans often put a phrase like <i>sub rēgīnā novā</i> first, and the verb last.",
      [{ say: "“The state will be”: one, and later. Which form of the verb <i>sum</i>?", eliminates: "number" },
       { say: "“Under” the queen, with no moving: which case after <i>sub</i>, and which long vowel?" }],
      "<i>Sub</i> with no moving takes the ablative: <i>rēgīnā novā</i>. <i>Cīvitās</i> is one and feminine: <i>lībera erit</i>.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["7l"] = {
    chapter: 7, grade: 6,
    method: [
      { title: "Find the doer", text: "Who does it, how many, and when? The ending tells who: -t one, -nt more than one. The sign tells when: -bi- will, -bā- used to." },
      { title: "Give each its job", text: "Take the base from the genitive: rēx, rēgis, so rēgem, rēgī, rēgēs. post takes the accusative, sine the ablative." },
      { title: "Match the endings", text: "A describing word takes its noun’s gender, number and case, not its look: magnus rēx, magna virtūs, magnum corpus." }
    ],
    wordList: {
      groups: [
        { title: "Older nouns (second declension)", items: [
          { la: "perīculum, perīculī", note: "n.", en: "danger, risk" },
          { la: "vir, virī", note: "m.", en: "man, hero" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "hūmānus, hūmāna, hūmānum", en: "pertaining to man, human; humane, kind; refined, cultivated" },
          { la: "līber, lībera, līberum", en: "free" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "terreō, terrēre, terruī, territum", en: "to frighten, to terrify" }
        ] }
      ]
    },
    files: [{
      id: "c7-lat", n: 9, title: "Say It in Latin",
      blurb: "Read the English, like your quiz, and build the Latin: kings and queens.",
      briefing: [
        { mood: "wave", say: "Now the other way round: English, as on your quizzes, and Latin words to build it with. Some of the Latin words are traps." },
        { mood: "point", show: "recap", say: "My method: find who does it and when, give each word the ending of its job, then check that the words match." },
        { mood: "think", say: "A lone phrase is nominative unless the English says otherwise: “of” is the genitive, “to” or “for” the dative." },
        { mood: "think", say: "The new nouns keep their base in the genitive: <i>rēx</i>, <i>rēgis</i>, so <i>rēgem</i>. And a describing word follows its noun’s gender, not its look: <i>magna virtūs</i>." },
        { mood: "search", say: "Let’s write some Latin. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "gen", text: "The base is in the genitive: rēx, rēgis; so rēgem, rēgī, rēgēs." },
        { k: "dat", text: "“To the king” is rēgī, with -ī; “of the king” is rēgis, with -is." },
        { k: "nom", text: "A describing word follows its noun’s gender: magna virtūs, magnum corpus." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
