/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 9 (7th grade, Latin IB), add-on "9l" (2.12).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["9l"] and has no other effect. The game loads it with the
 * files of chapter 9 (chapter 9's entry in js/courses.js names it in more) and adds its file after them: the
 * file comes after the chapter's own files and after "Say It in English", and the word list below is joined
 * to chapter 9's list.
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
 *                lemma), the form f, the slip k (number, noun-number, whose, to-whom, gender, rhyme,
 *                meaning, preposition), say what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in an order the order rule
 *                does not accept (left out where every order is right)
 *   usual        why Romans would usually say it as the words stand, where more orders are right
 * Each word has its dictionary meaning g (shown on a tap before the answer), its meaning in this sentence en
 * and its form f. A describing word has of, the index of its noun in words; a pointing word (hic, ille)
 * beside its noun is one too.
 *
 * CD_MORE["9l"] = {
 *   chapter: 9, grade: 7,
 *   method: [{ title, text }],                                         // the method of the file below
 *   wordList: { groups: [{ title, items: [{ la, note?, en }] }] },   // only the entries chapter 9's list lacks
 *   files: [
 *     c9-lat  Say It in Latin: read the English as on the class's quizzes and build the Latin from word
 *             tiles; hic and ille by the gender of the noun's entry, not its look (hic poēta, ille agricola,
 *             illud corpus, haec loca); ille … hic, the former … the latter; illī "to that", neutrīus and
 *             alterīus "of", sōlī "to … alone"; uter, nūllus, ūllus; in with the accusative "into" (in illum
 *             locum) and dē with the ablative (dē hōc bellō).
 *   ]
 * }
 *
 * Words: chapters 1 to 9 of the vocabulary file only. Every lemma is a headword of that file letter for letter
 * (loca, "places", is its own headword). Every tile, right or decoy, is a real form of its word.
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
    var o = { id: "c9-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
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
    q(1, "this sailor", "nom", [
      w("hic", "nom", "hic", "this", "this", "nom. sg.", { of: 1 }),
      w("nauta", "nom", "nauta", "sailor", "sailor", "nom. sg.")],
      [["haec", 0, "nom. sg.", "rhyme", "<i>Nauta</i> ends in -a, but a sailor is masculine: <i>hic nauta</i>. <i>Haec</i> is feminine."],
       ["hoc", 0, "nom. sg.", "gender", "<i>Hoc</i> is the neuter, for a thing. <i>Nauta</i> is masculine: <i>hic</i>."]],
      null,
      "Romans usually put the pointing word before its noun: <i>hic nauta</i>.",
      [{ say: "A phrase with nothing else to say is nominative. Which gender does <i>nauta</i> have in its entry?", eliminates: "gender" },
       { say: "Does <b>-a</b> make a word feminine? Think of <i>agricola</i> and <i>poēta</i>." }],
      "<i>Nauta</i> is masculine though it ends in <b>-a</b>, so “this” takes the masculine: <i>hic nauta</i>."),

    q(2, "that body", "nom", [
      w("illud", "nom", "ille", "that", "that", "nom. sg.", { of: 1 }),
      w("corpus", "nom", "corpus", "body", "body", "nom. sg.")],
      [["ille", 0, "nom. sg.", "gender", "<i>Corpus</i> ends in <b>-us</b>, but it is neuter: <i>illud corpus</i>. <i>Ille</i> is masculine."],
       ["corpora", 1, "nom. pl.", "noun-number", "<i>Corpora</i> is more than one body. “That body” is one: <i>corpus</i>."]],
      null,
      "Romans usually put the pointing word before its noun: <i>illud corpus</i>.",
      [{ say: "A phrase with nothing else to say is nominative. Is <i>corpus</i> masculine, or neuter?", eliminates: "gender" },
       { say: "“That body” is one. Which form of <i>corpus</i> is one?" }],
      "<i>Corpus</i>, <i>corporis</i> is neuter, so “that” takes the neuter <b>-ud</b>: <i>illud corpus</i>."),

    q(3, "The former writes, the latter learns.", null, [
      w("Ille", "nom", "ille", "that", "the former", "nom. sg."),
      w("scrībit", "verb", "scrībō", "write", "writes", "3rd sg. pres.", { after: "," }),
      w("hic", "nom", "hic", "this", "the latter", "nom. sg."),
      w("discit", "verb", "discō", "learn", "learns", "3rd sg. pres.", { after: "." })],
      [["iste", 0, "nom. sg.", "meaning", "<i>Iste</i> is “that of yours”. “The former”, the one named first, is <i>ille</i>.", "iste"],
       ["scrībunt", 1, "3rd pl. pres.", "number", "<i>Scrībunt</i> is “they write”. The former is one: <i>scrībit</i>."],
       ["discunt", 3, "3rd pl. pres.", "number", "<i>Discunt</i> is “they learn”. The latter is one: <i>discit</i>."]],
      ["order", "<i>Ille</i>, the former, goes with <i>scrībit</i>; <i>hic</i>, the latter, with <i>discit</i>. Keep each half together."],
      "Romans usually start each half with its pointing word: <i>ille scrībit</i>, <i>hic discit</i>.",
      [{ say: "Two verbs, each with one doer. Which ending says “he writes”, <b>-t</b> or <b>-nt</b>?", eliminates: "number" },
       { say: "Which pointing word is the one named first, far back: <i>hic</i> or <i>ille</i>?" }],
      "<i>Ille</i> points far back: the former. <i>Hic</i> points near: the latter. Each has its own verb in <b>-t</b>."),

    q(4, "to that queen", "dat", [
      w("illī", "dat", "ille", "that", "that", "dat. sg.", { of: 1 }),
      w("rēgīnae", "dat", "rēgīna", "queen", "to the queen", "dat. sg.")],
      [["illae", 0, "nom. pl.", "to-whom", "<i>Illae</i> copies the <b>-ae</b> of <i>rēgīnae</i>, but <i>illae rēgīnae</i> is “those queens”. “To that” is <i>illī</i>, in every gender."],
       ["huic", 0, "dat. sg.", "meaning", "<i>Huic</i> is “to this”, near me. “To that” is <i>illī</i>.", "hic"]],
      null,
      "Romans usually put the pointing word before its noun: <i>illī rēgīnae</i>.",
      [{ say: "“To that queen” asks the dative. What is the dative of <i>ille</i>?", eliminates: "to-whom" },
       { say: "This queen, or that queen? Which pointing word?" }],
      "“To” is the dative: <i>rēgīnae</i>. The dative of <i>ille</i> is <i>illī</i> in every gender, so <i>illī rēgīnae</i>."),

    q(5, "of neither sister", "gen", [
      w("neutrīus", "gen", "neuter", "not either, neither", "neither", "gen. sg.", { of: 1 }),
      w("sorōris", "gen", "soror", "sister", "of the sister", "gen. sg.")],
      [["neutrae", 0, "nom. pl.", "whose", "<i>Neutrae</i> copies <i>magnae</i>. Like <i>ūnus</i> and <i>sōlus</i>, <i>neuter</i> says “of” with <b>-īus</b>: <i>neutrīus</i>."],
       ["sorōrum", 1, "gen. pl.", "noun-number", "<i>Sorōrum</i> is “of the sisters”, more than one. One sister: <i>sorōris</i>."],
       ["utrīus", 0, "gen. sg.", "meaning", "<i>Utrīus</i> asks “of which (of two)?”. “Of neither” is <i>neutrīus</i>.", "uter"]],
      null,
      "Romans usually put <i>neutrīus</i> before its noun: <i>neutrīus sorōris</i>.",
      [{ say: "“Of” asks the genitive. Which ending do the nine words like <i>neuter</i> have for it?", eliminates: "whose" },
       { say: "Neither, or which? And one sister, or more?" }],
      "“Of” is the genitive: <i>sorōris</i>. <i>Neuter</i> is one of the nine with <b>-īus</b> for “of”: <i>neutrīus sorōris</i>."),

    q(6, "Which book (of the two) do you (sg.) love?", null, [
      w("Utrum", "acc", "uter", "either, which (of two)", "which", "acc. sg.", { of: 1 }),
      w("librum", "acc", "liber", "book", "book", "acc. sg."),
      w("amās", "verb", "amō", "love, like", "do you (sg.) love", "2nd sg. pres.", { after: "?" })],
      [["neutrum", 0, "acc. sg.", "meaning", "<i>Neutrum</i> says “neither”. The question “which (of two)?” is <i>uter</i>: <i>utrum librum</i>.", "neuter"],
       ["amātis", 2, "2nd pl. pres.", "number", "<i>Amātis</i> is “you (pl.) love”. “You (sg.)” is one: <i>amās</i>."],
       ["librōs", 1, "acc. pl.", "noun-number", "<i>Librōs</i> is more than one book. “Which book” is one: <i>utrum librum</i>."]],
      ["order", "<i>Utrum librum</i> starts the question: keep the two side by side."],
      null,
      [{ say: "Look at the verb: “you (sg.) love”. Which ending says one “you”?", eliminates: "number" },
       { say: "“Which of the two”: <i>uter</i>, or <i>neuter</i>?" }],
      "<i>Uter</i> asks “which (of two)?”: <i>utrum librum</i>, the object. <i>Amās</i>, with <b>-s</b>, is “you (sg.) love”."),

    q(7, "The sailor leads the girls into that place.", null, [
      w("Nauta", "nom", "nauta", "sailor", "the sailor", "nom. sg."),
      w("puellās", "acc", "puella", "girl", "the girls", "acc. pl."),
      w("in", null, "in", "into", "into", "preposition"),
      w("illum", "acc", "ille", "that", "that", "acc. sg.", { of: 4 }),
      w("locum", "acc", "locus", "place", "place", "acc. sg."),
      w("dūcit", "verb", "dūcō", "lead", "leads", "3rd sg. pres.", { after: "." })],
      [["illō", 3, "abl. sg.", "preposition", "<i>In illō locō</i> is “in that place”. “Into” takes the accusative: <i>in illum locum</i>."],
       ["illud", 3, "acc. sg.", "gender", "<i>Illud</i> is the neuter. <i>Locus</i> is masculine: <i>illum locum</i>."],
       ["dūcunt", 5, "3rd pl. pres.", "number", "<i>Dūcunt</i> is “they lead”. The sailor is one: <i>dūcit</i>."]],
      ["preposition", "<i>In</i> stands right before its words: <i>in illum locum</i>."],
      "Romans usually put the verb last and the pointing word before its noun: <i>in illum locum dūcit</i>.",
      [{ say: "Look at the verb: one sailor leads. Which ending, <b>-t</b> or <b>-nt</b>?", eliminates: "number" },
       { say: "“Into” or “in”? Which case comes after <i>in</i> for each?" }],
      "“Into” is <i>in</i> with the accusative: <i>in illum locum</i>, masculine like <i>locus</i>. <i>Dūcit</i>, <b>-t</b>: one sailor."),

    q(8, "That farmer loves these places.", null, [
      w("Ille", "nom", "ille", "that", "that", "nom. sg.", { of: 1 }),
      w("agricola", "nom", "agricola", "farmer", "farmer", "nom. sg."),
      w("haec", "acc", "hic", "this", "these", "acc. pl.", { of: 3 }),
      w("loca", "acc", "loca", "places, region", "places", "acc. pl."),
      w("amat", "verb", "amō", "love, like", "loves", "3rd sg. pres.", { after: "." })],
      [["illa", 0, "nom. sg.", "rhyme", "<i>Agricola</i> ends in -a, but a farmer is masculine: <i>ille agricola</i>."],
       ["hās", 2, "acc. pl.", "gender", "<i>Hās</i> is feminine. <i>Loca</i>, places, is neuter plural: <i>haec loca</i>."],
       ["amant", 4, "3rd pl. pres.", "number", "<i>Amant</i> is “they love”. The farmer is one: <i>amat</i>."]],
      ["describes", "Each pointing word stays by its noun: <i>ille agricola</i>, <i>haec loca</i>."],
      "Romans usually put the pointing word before its noun and the verb last: <i>haec loca amat</i>.",
      [{ say: "Look at the verb: one farmer loves. Which ending?", eliminates: "number" },
       { say: "Check the entries: is <i>agricola</i> masculine? Is <i>loca</i> neuter?" }],
      "<i>Agricola</i> is masculine: <i>ille agricola</i>. <i>Loca</i>, places, is neuter plural: <i>haec loca</i>. One farmer: <i>amat</i>."),

    q(9, "We have no plan.", null, [
      w("Nūllum", "acc", "nūllus", "not any, no", "no", "acc. sg.", { of: 1 }),
      w("cōnsilium", "acc", "cōnsilium", "plan, advice", "plan", "acc. sg."),
      w("habēmus", "verb", "habeō", "have, hold", "we have", "1st pl. pres.", { after: "." })],
      [["nūllam", 0, "acc. sg.", "gender", "<i>Nūllam</i> is feminine. <i>Cōnsilium</i> is neuter: <i>nūllum cōnsilium</i>."],
       ["ūllum", 0, "acc. sg.", "meaning", "<i>Ūllum</i> is “any”. “No plan” is <i>nūllum cōnsilium</i>.", "ūllus"],
       ["habeō", 2, "1st sg. pres.", "number", "<i>Habeō</i> is “I have”. “We” is more than one: <i>habēmus</i>."]],
      ["describes", "<i>Nūllum</i> goes with <i>cōnsilium</i>: keep the two side by side."],
      "Romans usually put <i>nūllum</i> before its noun and the verb last: <i>nūllum cōnsilium habēmus</i>.",
      [{ say: "Look at the verb: “we have”. Which ending says “we”?", eliminates: "number" },
       { say: "“No” or “any”? And which gender is <i>cōnsilium</i>?" }],
      "<i>Habēmus</i>, <b>-mus</b>: we have. “No” is <i>nūllus</i>, neuter like <i>cōnsilium</i>: <i>nūllum cōnsilium</i>."),

    q(10, "The poet used to write songs for the queen alone.", null, [
      w("Poēta", "nom", "poēta", "poet", "the poet", "nom. sg."),
      w("rēgīnae", "dat", "rēgīna", "queen", "for the queen", "dat. sg."),
      w("sōlī", "dat", "sōlus", "alone, only", "alone", "dat. sg.", { of: 1 }),
      w("carmina", "acc", "carmen", "song, poem", "songs", "acc. pl."),
      w("scrībēbat", "verb", "scrībō", "write", "used to write", "3rd sg. impf.", { after: "." })],
      [["sōlae", 2, "nom. pl.", "to-whom", "<i>Sōlae</i> copies the <b>-ae</b> of <i>rēgīnae</i>. In the nine words, “to” or “for” is <b>-ī</b>: <i>sōlī</i>."],
       ["scrībēbant", 4, "3rd pl. impf.", "number", "<i>Scrībēbant</i> is “they used to write”. The poet is one: <i>scrībēbat</i>."]],
      ["describes", "<i>Sōlī</i> goes with <i>rēgīnae</i>: keep the two side by side."],
      "Romans usually put the dative before the object and the verb last: <i>rēgīnae sōlī carmina scrībēbat</i>.",
      [{ say: "Look at the verb: one poet, and “used to”. Which ending?", eliminates: "number" },
       { say: "“For the queen alone”: which case, and what is that case of <i>sōlus</i>?" }],
      "“For the queen” is the dative <i>rēgīnae</i>, and <i>sōlus</i> has <b>-ī</b> for it: <i>sōlī</i>. <i>Scrībēbat</i>: he used to write."),

    q(11, "The boys love the fields of the other brother.", null, [
      w("Puerī", "nom", "puer", "boy", "the boys", "nom. pl."),
      w("agrōs", "acc", "ager", "field", "the fields", "acc. pl."),
      w("alterīus", "gen", "alter", "the other (of two)", "other", "gen. sg.", { of: 3 }),
      w("frātris", "gen", "frāter", "brother", "of the brother", "gen. sg.", { of: 1 }),
      w("amant", "verb", "amō", "love, like", "(they) love", "3rd pl. pres.", { after: "." })],
      [["alterī", 2, "dat. sg.", "whose", "<i>Alterī</i> is “to the other”. In the nine words, “of” is <b>-īus</b>: <i>alterīus</i>."],
       ["frātrī", 3, "dat. sg.", "whose", "<i>Frātrī</i> is “to the brother”. “Of the brother” is <i>frātris</i>."],
       ["amat", 4, "3rd sg. pres.", "number", "<i>Amat</i> is “he / she / it loves”. The boys are more than one: <i>amant</i>."]],
      ["describes", "<i>Alterīus frātris</i> stays together, by the fields it owns: <i>agrōs alterīus frātris</i>."],
      "Romans usually put “of” after the noun it belongs to, and the verb last: <i>agrōs alterīus frātris amant</i>.",
      [{ say: "Look at the verb: the boys love. One doer, or more?", eliminates: "number" },
       { say: "“Of the other brother”: which ending says “of” in <i>alter</i>?" }],
      "“Of” is the genitive: <i>frātris</i>, and <i>alter</i> says it with <b>-īus</b>: <i>alterīus frātris</i>. The boys: <i>amant</i>."),

    q(12, "Cicero writes about this war.", null, [
      w("Cicerō", "nom", "Cicerō", "Cicero", "Cicero", "nom. sg."),
      w("dē", null, "dē", "about, concerning", "about", "preposition"),
      w("hōc", "abl", "hic", "this", "this", "abl. sg.", { of: 3 }),
      w("bellō", "abl", "bellum", "war", "war", "abl. sg."),
      w("scrībit", "verb", "scrībō", "write", "writes", "3rd sg. pres.", { after: "." })],
      [["bellum", 3, "acc. sg.", "preposition", "<i>Dē</i> takes the ablative: <i>dē hōc bellō</i>, not <i>bellum</i>."],
       ["hāc", 2, "abl. sg.", "gender", "<i>Hāc</i> is feminine. <i>Bellum</i> is neuter: <i>hōc bellō</i>."],
       ["scrībunt", 4, "3rd pl. pres.", "number", "<i>Scrībunt</i> is “they write”. Cicero is one: <i>scrībit</i>."]],
      ["preposition", "<i>Dē</i> stands right before its words: <i>dē hōc bellō</i>."],
      "Romans usually put the verb last and the pointing word before its noun: <i>dē hōc bellō scrībit</i>.",
      [{ say: "Look at the verb: Cicero is one. Which ending, <b>-t</b> or <b>-nt</b>?", eliminates: "number" },
       { say: "Which case follows <i>dē</i>? And is <i>bellum</i> neuter?" }],
      "<i>Dē</i>, “about”, takes the ablative: <i>hōc bellō</i>, neuter like <i>bellum</i>. <i>Scrībit</i>: Cicero writes.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["9l"] = {
    chapter: 9, grade: 7,
    method: [
      { title: "Find the doer", text: "Who does it, and how many? He / she / it with -t, they with -nt. The former is ille, the latter hic." },
      { title: "Give each its job", text: "In the singular of the nine and of ille, “of” is -īus (alterīus, illīus), “to” -ī (sōlī, illī). “Into” is in with the accusative." },
      { title: "Match the endings", text: "A pointing word takes its noun’s gender from the entry, not its look: hic poēta, ille agricola, illud corpus, haec loca." }
    ],
    wordList: {
      groups: [
        { title: "Older nouns (third declension)", items: [
          { la: "corpus, corporis", note: "n.", en: "body" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "discō, discere, didicī", en: "to learn" }
        ] }
      ]
    },
    files: [{
      id: "c9-lat", n: 8, title: "Say It in Latin",
      blurb: "Read the English, like your quiz, and build the Latin: this and that.",
      briefing: [
        { mood: "wave", say: "Now the other way round: English, as on your quizzes, and Latin words to build it with. Some of the Latin words are traps. Your class’s “you all” is my “you (pl.)”." },
        { mood: "point", show: "recap", say: "My method: find who does it, give each word the ending of its job, then check that the words match." },
        { mood: "think", say: "A pointing word takes its noun’s gender from the entry, not from its look: <i>hic poēta</i>, <i>ille agricola</i>, <i>illud corpus</i>." },
        { mood: "think", say: "The nine words and <i>ille</i> say “of” with <b>-īus</b> and “to” with <b>-ī</b>: <i>alterīus</i>, <i>sōlī</i>, <i>illī</i>." },
        { mood: "search", say: "Let’s write some Latin. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "nom", text: "By the entry’s gender: hic poēta, haec puella, hoc dōnum; ille, illa, illud." },
        { k: "gen", text: "“Of” in the nine and in ille: -īus (neutrīus, alterīus, illīus)." },
        { k: "dat", text: "“To” or “for” in every gender: huic; -ī in sōlī, illī." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
