/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 17 (7th grade, Latin IB), add-on "17l" (2.20).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["17l"] and has no other effect. The game loads it with the
 * files of chapter 17 (chapter 17's entry in js/courses.js names it in more) and adds its file after them: the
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
 *                lemma), the form f, the slip k (number, noun-number, who-whom, to-whom, whose, person,
 *                preposition, gender, rhyme, neuter), say what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in an order the order rule
 *                does not accept (left out where every order is right)
 *   usual        why Romans would usually say it as the words stand, where more orders are right
 * Each word has its dictionary meaning g (shown on a tap before the answer), its meaning in this sentence en
 * and its form f. A describing word has of, the index of its noun in words. Every word of a relative clause
 * has rel, the index of its antecedent (the word the relative points back to): the relative quī, quae, quod
 * takes its gender and number from the antecedent and its case from its own clause. In this file the
 * relative clause stands at the end of the sentence, right after its antecedent. The English fixes each
 * choice: one or several, the gender of the noun, "who" or "which".
 *
 * CD_MORE["17l"] = {
 *   chapter: 17, grade: 7,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c17-lat  Say It in Latin: read the English as on the class's quizzes and build the Latin from word
 *              tiles; the relative quī, quae, quod as subject and object, cuius, in quā, at the end of the
 *              sentence; an antecedent in another case than the relative; libellus, caecus, levis.
 *   ]
 * }
 *
 * Words: chapters 1 to 17 of the vocabulary file only. Every lemma is a headword of that file letter for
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
    var o = { id: "c17-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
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
    q(1, "We admit the friend who is coming.", null, [
      w("Admittimus", "verb", "admittō", "admit", "we admit", "1st pl. pres."),
      w("amīcum", "acc", "amīcus", "friend", "the friend", "acc. sg."),
      w("quī", "nom", "quī", "who, which, that", "who", "nom. sg.", { rel: 1 }),
      w("venit", "verb", "veniō", "come", "is coming", "3rd sg. pres.", { rel: 1, after: "." })],
      [["quem", 2, "acc. sg.", "who-whom", "<i>Quem</i> is the object form. Here the friend is the one who comes: <i>quī</i>."],
       ["veniunt", 3, "3rd pl. pres.", "number", "<i>Veniunt</i> is for several. One friend is coming: <i>venit</i>."],
       ["amīcōs", 1, "acc. pl.", "noun-number", "<i>Amīcōs</i> is several friends. One friend: <i>amīcum</i>."]],
      ["order", "<i>Quī</i> starts its clause, right after <i>amīcum</i>."],
      "The clause of <i>quī</i> comes right after its antecedent, here at the end: <i>admittimus amīcum quī venit</i>.",
      [{ say: "Look at the verb <i>venit</i>: who comes? Which form of <i>quī</i> is its subject?", eliminates: "who-whom" },
       { say: "One friend, or more?" }],
      "<i>Quī</i> points back to <i>amīcum</i>: masculine, one. In its own clause it is the subject of <i>venit</i>, so <i>quī</i>."),

    q(2, "We miss the queen who is sailing.", null, [
      w("Dēsīderāmus", "verb", "dēsīderō", "miss", "we miss", "1st pl. pres."),
      w("rēgīnam", "acc", "rēgīna", "queen", "the queen", "acc. sg."),
      w("quae", "nom", "quī", "who, which, that", "who", "nom. sg.", { rel: 1 }),
      w("nāvigat", "verb", "nāvigō", "sail", "is sailing", "3rd sg. pres.", { rel: 1, after: "." })],
      [["quam", 2, "acc. sg.", "who-whom", "<i>Quam</i> is the object form. Here the queen is the one who sails: <i>quae</i>."],
       ["quī", 2, "nom. sg.", "gender", "<i>Quī</i> is the masculine subject form, of one or several. A queen: <i>quae</i>."],
       ["nāvigant", 3, "3rd pl. pres.", "number", "<i>Nāvigant</i> is for several. One queen is sailing: <i>nāvigat</i>."]],
      ["order", "<i>Quae</i> starts its clause, right after <i>rēgīnam</i>."],
      "The clause of <i>quae</i> comes right after its antecedent, here at the end: <i>dēsīderāmus rēgīnam quae nāvigat</i>.",
      [{ say: "Look at the verb <i>nāvigat</i>: who sails? Which form of <i>quī</i> is its subject?", eliminates: "who-whom" },
       { say: "A queen: which gender?" }],
      "<i>Quae</i> points back to <i>rēgīnam</i>: feminine, one. In its own clause it is the subject of <i>nāvigat</i>, so <i>quae</i>."),

    q(3, "to the blind poet", "dat", [
      w("poētae", "dat", "poēta", "poet", "to the poet", "dat. sg."),
      w("caecō", "dat", "caecus", "blind", "blind", "dat. sg.", { of: 0 })],
      [["caecum", 1, "acc. sg.", "to-whom", "<i>Caecum</i> is the object form, or a neuter’s subject form. “To the poet” is the dative: <i>caecō</i>."],
       ["caecae", 1, "dat. sg.", "rhyme", "<i>Caecae</i> is feminine: of or to one, or several as the subject. A poet: <i>caecō</i>."],
       ["poētīs", 0, "dat. pl.", "noun-number", "<i>Poētīs</i> is several, to or with. One poet: <i>poētae</i>."]],
      null,
      "Romans usually put the adjective after its noun: <i>poētae caecō</i>.",
      [{ say: "“To the blind poet”: which case says to whom?", eliminates: "to-whom" },
       { say: "<i>Poēta</i> is masculine, though it has <b>-a</b>. Which form of <i>caecus</i>?" }],
      "<i>Poēta</i> is masculine, so <i>caecō</i>: masculine, one, the dative, like <i>poētae</i>. The endings need not rhyme."),

    q(4, "We praise the place which you (sg.) are showing.", null, [
      w("Laudāmus", "verb", "laudō", "praise", "we praise", "1st pl. pres."),
      w("locum", "acc", "locus", "place", "the place", "acc. sg."),
      w("quem", "acc", "quī", "who, which, that", "which", "acc. sg.", { rel: 1 }),
      w("dēmōnstrās", "verb", "dēmōnstrō", "point out, show", "you (sg.) are showing", "2nd sg. pres.", { rel: 1, after: "." })],
      [["quod", 2, "acc. sg.", "gender", "<i>Quod</i> is neuter. <i>Locus</i> is masculine: <i>quem</i>."],
       ["quī", 2, "nom. sg.", "who-whom", "<i>Quī</i> is the subject form, of one or several. You show the place: <i>quem</i>."],
       ["dēmōnstrat", 3, "3rd sg. pres.", "person", "<i>Dēmōnstrat</i> is “he / she / it shows”. “You (sg.) are showing” is <i>dēmōnstrās</i>."]],
      ["order", "<i>Quem</i> starts its clause, right after <i>locum</i>."],
      "The clause of <i>quem</i> comes right after its antecedent, here at the end: <i>laudāmus locum quem dēmōnstrās</i>.",
      [{ say: "Look at the verb <i>dēmōnstrās</i>: is the place the doer, or what you show?", eliminates: "who-whom" },
       { say: "<i>Locus</i> is masculine. Which form of <i>quī</i>?" }],
      "<i>Quem</i> points back to <i>locum</i>: masculine, one. In its own clause it is the object of <i>dēmōnstrās</i>. A thing, so “which”."),

    q(5, "I see the street in which the boys are running.", null, [
      w("Videō", "verb", "videō", "see", "I see", "1st sg. pres."),
      w("viam", "acc", "via", "way, road, street", "the street", "acc. sg."),
      w("in", null, "in", "in, on", "in", "preposition", { rel: 1 }),
      w("quā", "abl", "quī", "who, which, that", "which", "abl. sg.", { rel: 1 }),
      w("puerī", "nom", "puer", "boy", "the boys", "nom. pl.", { rel: 1 }),
      w("currunt", "verb", "currō", "run", "(they) are running", "3rd pl. pres.", { rel: 1, after: "." })],
      [["quō", 3, "abl. sg.", "gender", "<i>Quō</i> is masculine or neuter. <i>Via</i> is feminine: <i>quā</i>."],
       ["quam", 3, "acc. sg.", "preposition", "<i>Quam</i> is the object form. After <i>in</i>, “in which” is the ablative: <i>quā</i>."],
       ["currit", 5, "3rd sg. pres.", "number", "<i>Currit</i> is for one. The boys are several: <i>currunt</i>."]],
      ["order", "<i>In</i> starts its clause, right after <i>viam</i>, and <i>quā</i> right after <i>in</i>."],
      "The clause of <i>quā</i> comes right after its antecedent, here at the end: <i>videō viam in quā puerī currunt</i>.",
      [{ say: "Look at the verb <i>currunt</i>: several boys run. Which ending says they?", eliminates: "number" },
       { say: "<i>Via</i> is feminine. After <i>in</i>, which form of <i>quī</i>?" }],
      "<i>Quā</i> points back to <i>viam</i>: feminine, one. <i>In</i> takes the ablative here, so <i>in quā</i>, “in which”."),

    q(6, "in the little book", "abl", [
      w("in", null, "in", "in, on", "in", "preposition"),
      w("libellō", "abl", "libellus", "little book", "the little book", "abl. sg.")],
      [["libellum", 1, "acc. sg.", "preposition", "<i>Libellum</i> is the object form. “In the little book” is the ablative: <i>libellō</i>."],
       ["libellīs", 1, "abl. pl.", "noun-number", "<i>Libellīs</i> is several, to or with. One little book: <i>libellō</i>."]],
      ["preposition", "<i>In</i> stands first, right before <i>libellō</i>."],
      null,
      [{ say: "After <i>in</i>, “in the little book”: which case?", eliminates: "preposition" },
       { say: "One little book, or more?" }],
      "<i>In</i> with the ablative says where: <i>in libellō</i>. <i>Libellus</i> goes like <i>amīcus</i>."),

    q(7, "I praise the poet whose little book I recite.", null, [
      w("Laudō", "verb", "laudō", "praise", "I praise", "1st sg. pres."),
      w("poētam", "acc", "poēta", "poet", "the poet", "acc. sg."),
      w("cuius", "gen", "quī", "who, which, that", "whose", "gen. sg.", { rel: 1 }),
      w("libellum", "acc", "libellus", "little book", "little book", "acc. sg.", { rel: 1 }),
      w("recitō", "verb", "recitō", "recite", "I recite", "1st sg. pres.", { rel: 1, after: "." })],
      [["quem", 2, "acc. sg.", "whose", "<i>Quem</i> is the object form. “Whose” is the genitive: <i>cuius</i>."],
       ["libellōs", 3, "acc. pl.", "noun-number", "<i>Libellōs</i> is several little books. One little book: <i>libellum</i>."],
       ["recitās", 4, "2nd sg. pres.", "person", "<i>Recitās</i> is “you (sg.) recite”. “I recite” is <i>recitō</i>."]],
      ["order", "<i>Cuius</i> starts its clause, right after <i>poētam</i>."],
      "The clause of <i>cuius</i> comes right after its antecedent, here at the end: <i>laudō poētam cuius libellum recitō</i>.",
      [{ say: "Look at the verb <i>recitō</i>: I recite a little book. Whose is it?", eliminates: "whose" },
       { say: "One little book, or more?" }],
      "<i>Cuius</i> points back to <i>poētam</i>: “whose”, the genitive, the same for every gender. The little book is the object of <i>recitō</i>."),

    q(8, "We call the daughter whom you (sg.) hear.", null, [
      w("Vocāmus", "verb", "vocō", "call, summon", "we call", "1st pl. pres."),
      w("fīliam", "acc", "fīlia", "daughter", "the daughter", "acc. sg."),
      w("quam", "acc", "quī", "who, which, that", "whom", "acc. sg.", { rel: 1 }),
      w("audīs", "verb", "audiō", "hear, listen to", "you (sg.) hear", "2nd sg. pres.", { rel: 1, after: "." })],
      [["quae", 2, "nom. sg.", "who-whom", "<i>Quae</i> is the subject form, or a neuter form of several. You hear her: <i>quam</i>."],
       ["quem", 2, "acc. sg.", "gender", "<i>Quem</i> is masculine. A daughter: <i>quam</i>."],
       ["audit", 3, "3rd sg. pres.", "person", "<i>Audit</i> is “he / she / it hears”. “You (sg.) hear” is <i>audīs</i>."]],
      ["order", "<i>Quam</i> starts its clause, right after <i>fīliam</i>."],
      "The clause of <i>quam</i> comes right after its antecedent, here at the end: <i>vocāmus fīliam quam audīs</i>.",
      [{ say: "Look at the verb <i>audīs</i>: is the daughter the doer, or the one you hear?", eliminates: "who-whom" },
       { say: "A daughter: which gender?" }],
      "<i>Quam</i> points back to <i>fīliam</i>: feminine, one. In its own clause it is the object of <i>audīs</i>, so <i>quam</i>."),

    q(9, "of the light gifts", "gen", [
      w("dōnōrum", "gen", "dōnum", "gift, present", "of the gifts", "gen. pl."),
      w("levium", "gen", "levis", "light", "light", "gen. pl.", { of: 0 })],
      [["levia", 1, "acc. pl.", "whose", "<i>Levia</i> is the subject or object form of several. “Of the gifts” is the genitive: <i>levium</i>."],
       ["dōnī", 0, "gen. sg.", "noun-number", "<i>Dōnī</i> is “of the gift”, one. Of the gifts, several: <i>dōnōrum</i>."]],
      null,
      "Romans usually put the adjective after its noun: <i>dōnōrum levium</i>.",
      [{ say: "“Of the light gifts”: which case says of what?", eliminates: "whose" },
       { say: "<i>Levis</i> goes like <i>fortis</i>. What does it have in the genitive plural?" }],
      "“Of the gifts” is the genitive plural, <i>dōnōrum</i>. Adjectives like <i>fortis</i> have <b>-ium</b> there: <i>levium</i>."),

    q(10, "The sailor loves the sea which we see.", null, [
      w("Nauta", "nom", "nauta", "sailor", "the sailor", "nom. sg."),
      w("amat", "verb", "amō", "love, like", "loves", "3rd sg. pres."),
      w("mare", "acc", "mare", "sea", "the sea", "acc. sg."),
      w("quod", "acc", "quī", "who, which, that", "which", "acc. sg.", { rel: 2 }),
      w("vidēmus", "verb", "videō", "see", "we see", "1st pl. pres.", { rel: 2, after: "." })],
      [["quem", 3, "acc. sg.", "gender", "<i>Quem</i> is masculine. <i>Mare</i> is neuter: <i>quod</i>."],
       ["quae", 3, "acc. pl.", "number", "<i>Quae</i> is feminine, or a neuter form of several. One sea: <i>quod</i>."],
       ["amant", 1, "3rd pl. pres.", "number", "<i>Amant</i> is for several. One sailor loves: <i>amat</i>."]],
      ["order", "<i>Quod</i> starts its clause, right after <i>mare</i>."],
      "The clause of <i>quod</i> comes right after its antecedent, here at the end: <i>nauta amat mare quod vidēmus</i>.",
      [{ say: "Look at the verb <i>amat</i>: one sailor loves. Which ending says one?", eliminates: "number" },
       { say: "<i>Mare</i> is neuter. Which form of <i>quī</i>?" }],
      "<i>Quod</i> points back to <i>mare</i>: neuter, one. In its own clause it is the object of <i>vidēmus</i>. A thing, so “which”."),

    q(11, "I hear the girls who are beginning the song.", null, [
      w("Audiō", "verb", "audiō", "hear, listen to", "I hear", "1st sg. pres."),
      w("puellās", "acc", "puella", "girl", "the girls", "acc. pl."),
      w("quae", "nom", "quī", "who, which, that", "who", "nom. pl.", { rel: 1 }),
      w("carmen", "acc", "carmen", "song, poem", "the song", "acc. sg.", { rel: 1 }),
      w("incipiunt", "verb", "incipiō", "begin", "(they) are beginning", "3rd pl. pres.", { rel: 1, after: "." })],
      [["quās", 2, "acc. pl.", "who-whom", "<i>Quās</i> is the object form. Here the girls are the ones who begin: <i>quae</i>."],
       ["quī", 2, "nom. pl.", "gender", "<i>Quī</i> is the masculine subject form, of one or several. The girls: <i>quae</i>."],
       ["incipit", 4, "3rd sg. pres.", "number", "<i>Incipit</i> is for one. The girls are several: <i>incipiunt</i>."]],
      ["order", "<i>Quae</i> starts its clause, right after <i>puellās</i>."],
      "The clause of <i>quae</i> comes right after its antecedent, here at the end: <i>audiō puellās quae carmen incipiunt</i>.",
      [{ say: "Look at the verb <i>incipiunt</i>: who begins? Which form of <i>quī</i> is its subject?", eliminates: "who-whom" },
       { say: "The girls are feminine, several. Which form of <i>quī</i>?" }],
      "<i>Quae</i> points back to <i>puellās</i>: feminine, several. In its own clause it is the subject of <i>incipiunt</i>, so <i>quae</i>."),

    q(12, "I do not neglect the friends who miss me.", null, [
      w("Nōn", null, "nōn", "not", "not", "adverb"),
      w("neglegō", "verb", "neglegō", "neglect", "I neglect", "1st sg. pres."),
      w("amīcōs", "acc", "amīcus", "friend", "the friends", "acc. pl."),
      w("quī", "nom", "quī", "who, which, that", "who", "nom. pl.", { rel: 2 }),
      w("mē", "acc", "ego", "I", "me", "acc. sg.", { rel: 2 }),
      w("dēsīderant", "verb", "dēsīderō", "miss", "(they) miss", "3rd pl. pres.", { rel: 2, after: "." })],
      [["quōs", 3, "acc. pl.", "who-whom", "<i>Quōs</i> is the object form. Here the friends are the ones who miss me: <i>quī</i>."],
       ["dēsīderat", 5, "3rd sg. pres.", "number", "<i>Dēsīderat</i> is for one. The friends are several: <i>dēsīderant</i>."],
       ["amīcum", 2, "acc. sg.", "noun-number", "<i>Amīcum</i> is one friend. The friends, several: <i>amīcōs</i>."]],
      ["order", "<i>Nōn</i> right before <i>neglegō</i>, and <i>quī</i> first in its clause, right after <i>amīcōs</i>."],
      "The clause of <i>quī</i> comes right after its antecedent, here at the end: <i>nōn neglegō amīcōs quī mē dēsīderant</i>.",
      [{ say: "Look at the verb <i>dēsīderant</i>: who misses me? Which form says the subject?", eliminates: "who-whom" },
       { say: "One friend, or more?" }],
      "<i>Quī</i> points back to <i>amīcōs</i>: masculine, several. In its own clause it is the subject of <i>dēsīderant</i>, so <i>quī</i>.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["17l"] = {
    chapter: 17, grade: 7,
    method: [
      { title: "The antecedent", text: "Here quī points back to a noun before it, the antecedent: gender and number come from it." },
      { title: "Its own clause", text: "The case comes from its own clause: the subject quī, quae, quod; the object quem, quam, quod; whose, cuius." },
      { title: "Build it", text: "The main clause first, ending with the antecedent; then the clause of quī, right after it." }
    ],
    files: [{
      id: "c17-lat", n: 10, title: "Say It in Latin",
      blurb: "Read the English and build the Latin, with quī, quae, quod.",
      briefing: [
        { mood: "wave", say: "Now the other way round: English, as on your quizzes, and Latin words to build it with. Some of the Latin words are traps. Your class’s “you all” is my “you (pl.)”." },
        { mood: "point", show: "recap", say: "My method: find the antecedent, give <i>quī</i> the case of its own clause, then put its clause last." },
        { mood: "think", say: "Gender and number come from the antecedent, the word <i>quī</i> points back to. The case comes from its own clause." },
        { mood: "think", say: "Here the clause of <i>quī</i> comes last, right after its antecedent." },
        { mood: "search", say: "Let’s write some Latin. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "nom", text: "frāter quī nāvigat, the brother who sails." },
        { k: "acc", text: "urbs quam amās, the city which you (sg.) love." },
        { k: "gen", text: "puella cuius frāter venit, the girl whose brother comes." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
