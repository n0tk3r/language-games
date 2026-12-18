/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 14 (7th grade, Latin IB), add-on "14l" (2.17).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["14l"] and has no other effect. The game loads it with the
 * files of chapter 14 (chapter 14's entry in js/courses.js names it in more) and adds its file after them: the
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
 *                lemma), the form f, the slip k (number, noun-number, whose, who-whom, meaning, preposition,
 *                tense, lookalike), say what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in an order the order rule
 *                does not accept (left out where every order is right)
 *   usual        why Romans would usually say it as the words stand, where more orders are right
 * Each word has its dictionary meaning g (shown on a tap before the answer), its meaning in this sentence en
 * and its form f. A describing word has of, the index of its noun in words. The English fixes each choice:
 * "by force" is vī; "with his ears", a tool, is the ablative with no cum; "with his brother", a companion,
 * is cum and the ablative; "with care" is cum cūrā; "away from" is ab; "across" is trāns; "strength" is
 * vīrēs; "called the boy a poet" is appellō with two accusatives.
 *
 * CD_MORE["14l"] = {
 *   chapter: 14, grade: 7,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c14-lat  Say It in Latin: read the English as on the class's quizzes and build the Latin from word
 *              tiles; the i-stems (cīvium, urbe, in marī, trāns mare), vī and vīrēs beside virī, the tool in
 *              the ablative with no cum (vī, litterīs, auribus), the companion (cum frātre), manner (cum
 *              cūrā), ab and trāns; appellō with two accusatives, mūtō, teneō (tenuit), vītō.
 *   ]
 * }
 *
 * Words: chapters 1 to 14 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter; ab is a form of ā / ab, vīrēs is the plural headword vīrēs. Every tile, right or decoy, is a real
 * form of its word.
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
    var o = { id: "c14-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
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
    q(1, "The consul held the gate by force.", null, [
      w("Cōnsul", "nom", "cōnsul", "consul", "the consul", "nom. sg."),
      w("portam", "acc", "porta", "gate", "the gate", "acc. sg."),
      w("vī", "abl", "vīs", "force, power", "by force", "abl. sg."),
      w("tenuit", "verb", "teneō", "hold, keep", "held", "3rd sg. perf.", { after: "." })],
      [["vim", 2, "acc. sg.", "preposition", "<i>Vim</i> is the accusative: force as the object. “By force”, the tool, is the ablative <i>vī</i>."],
       ["tenet", 3, "3rd sg. pres.", "tense", "<i>Tenet</i> is “holds”, now. “Held” is done: <i>tenuit</i>, from <i>tenuī</i>."],
       ["portās", 1, "acc. pl.", "noun-number", "<i>Portās</i> is more than one gate. “The gate” is one: <i>portam</i>."]],
      null,
      "Romans usually put the verb last: <i>cōnsul portam vī tenuit</i>.",
      [{ say: "Look at the verb: “held” is done. Which stem, <i>ten-</i> or <i>tenu-</i>?", eliminates: "tense" },
       { say: "“By force” is a tool, with no preposition. Which case?" }],
      "“By force” is the tool: the ablative <i>vī</i>, with no preposition. <i>Tenuit</i>, from <i>tenuī</i>: held."),

    q(2, "The queen changes the plan by a letter.", null, [
      w("Rēgīna", "nom", "rēgīna", "queen", "the queen", "nom. sg."),
      w("cōnsilium", "acc", "cōnsilium", "plan", "the plan", "acc. sg."),
      w("litterīs", "abl", "litterae", "a letter, epistle", "by a letter", "abl. pl."),
      w("mūtat", "verb", "mūtō", "change", "changes", "3rd sg. pres.", { after: "." })],
      [["cum", 2, "preposition", "preposition", "A tool has no <i>cum</i>: “by a letter” is <i>litterīs</i> alone. <i>Cum</i> goes with a person, or with how.", "cum"],
       ["litterā", 2, "abl. sg.", "meaning", "<i>Litterā</i> is one letter of the alphabet. A letter you send is plural: <i>litterīs</i>.", "littera"],
       ["mūtant", 3, "3rd pl. pres.", "number", "<i>Mūtant</i> is “they change”. The queen is one: <i>mūtat</i>."]],
      null,
      "Romans usually put the verb last: <i>rēgīna cōnsilium litterīs mūtat</i>.",
      [{ say: "Look at the verb: “changes”, one queen. Which ending?", eliminates: "number" },
       { say: "“By a letter” is a tool. Does a tool take <i>cum</i>?" }],
      "A tool stands in the ablative with no preposition: <i>litterīs</i>, “by a letter”. A letter you send is plural, <i>litterae</i>."),

    q(3, "The farmer hears the crowd with his ears.", null, [
      w("Agricola", "nom", "agricola", "farmer", "the farmer", "nom. sg."),
      w("turbam", "acc", "turba", "crowd", "the crowd", "acc. sg."),
      w("auribus", "abl", "auris", "ear", "with his ears", "abl. pl."),
      w("audit", "verb", "audiō", "hear", "hears", "3rd sg. pres.", { after: "." })],
      [["cum", 2, "preposition", "preposition", "A tool has no <i>cum</i>: “with his ears” is <i>auribus</i> alone. <i>Cum</i> goes with a person, or with how.", "cum"],
       ["turbās", 1, "acc. pl.", "noun-number", "<i>Turbās</i> is more than one crowd. “The crowd” is one: <i>turbam</i>."],
       ["audiunt", 3, "3rd pl. pres.", "number", "<i>Audiunt</i> is “they hear”. The farmer is one: <i>audit</i>."]],
      null,
      "Romans usually put the verb last: <i>agricola turbam auribus audit</i>.",
      [{ say: "Look at the verb: “hears”, one farmer. Which ending?", eliminates: "number" },
       { say: "“With his ears”: a tool, or a companion?" }],
      "Ears are the tool: <i>auribus</i>, with no <i>cum</i>. Here <b>-ibus</b> is the ablative, not the dative “to the ears”."),

    q(4, "The poet remains with his brother.", null, [
      w("Poēta", "nom", "poēta", "poet", "the poet", "nom. sg."),
      w("cum", null, "cum", "with", "with", "preposition"),
      w("frātre", "abl", "frāter", "brother", "his brother", "abl. sg."),
      w("manet", "verb", "maneō", "remain", "remains", "3rd sg. pres.", { after: "." })],
      [["frātrem", 2, "acc. sg.", "preposition", "<i>Cum</i> takes the ablative: <i>cum frātre</i>. <i>Frātrem</i> is the accusative."],
       ["frātrī", 2, "dat. sg.", "preposition", "<i>Frātrī</i> is the dative, “to the brother”. After <i>cum</i> comes the ablative, <i>frātre</i>."],
       ["manent", 3, "3rd pl. pres.", "number", "<i>Manent</i> is “they remain”. The poet is one: <i>manet</i>."]],
      ["preposition", "<i>Cum</i> stands right before <i>frātre</i>."],
      "Romans usually put the verb last: <i>poēta cum frātre manet</i>.",
      [{ say: "Look at the verb: “remains”, one poet. Which ending?", eliminates: "number" },
       { say: "“With his brother”, a person: <i>cum</i>, and which case?" }],
      "A companion, a person, has <i>cum</i>: <i>cum frātre</i>, the ablative with <b>-e</b>."),

    q(5, "away from the city", "abl", [
      w("ab", null, "ā / ab", "away from, from", "away from", "preposition"),
      w("urbe", "abl", "urbs", "city", "the city", "abl. sg.")],
      [["urbem", 1, "acc. sg.", "preposition", "<i>Ab</i> takes the ablative: <i>ab urbe</i>. <i>Urbem</i> is the accusative."],
       ["urbī", 1, "dat. sg.", "preposition", "<i>Urbī</i> is the dative, “to the city”. <i>Urbs</i> keeps <b>-e</b> in the ablative: <i>ab urbe</i>."],
       ["urbibus", 1, "abl. pl.", "noun-number", "<i>Urbibus</i> is more than one city (to or from the cities). “The city” is one: <i>urbe</i>."]],
      ["preposition", "<i>Ab</i> stands right before <i>urbe</i>."],
      null,
      [{ say: "After <i>ab</i>: which case?", eliminates: "preposition" },
       { say: "<i>Urbs</i> is an i-stem. Does its ablative end in <b>-e</b> or <b>-ī</b>?" }],
      "<i>Ab</i>, “away from”, takes the ablative: <i>ab urbe</i>. Before a vowel it is always <i>ab</i>; <i>urbs</i> keeps <b>-e</b>."),

    q(6, "across the sea", "acc", [
      w("trāns", null, "trāns", "across", "across", "preposition"),
      w("mare", "acc", "mare", "sea", "the sea", "acc. sg.")],
      [["marī", 1, "abl. sg.", "preposition", "<i>Marī</i> is the dative or the ablative. <i>Trāns</i> takes the accusative, and that of <i>mare</i> is <i>mare</i>."],
       ["maria", 1, "acc. pl.", "noun-number", "<i>Maria</i> is more than one sea. “The sea” is one: <i>mare</i>."]],
      ["preposition", "<i>Trāns</i> stands right before <i>mare</i>."],
      null,
      [{ say: "After <i>trāns</i>: which case?", eliminates: "preposition" },
       { say: "<i>Mare</i> is neuter. One sea, or more than one?" }],
      "<i>Trāns</i>, “across”, takes the accusative. <i>Mare</i> is neuter, so its accusative is <i>mare</i>, like its subject form."),

    q(7, "in the sea", "abl", [
      w("in", null, "in", "in, on", "in", "preposition"),
      w("marī", "abl", "mare", "sea", "the sea", "abl. sg.")],
      [["mare", 1, "acc. sg.", "preposition", "<i>In mare</i> would be “into the sea”. “In the sea” is the ablative: <i>in marī</i>, with <b>-ī</b>."],
       ["maribus", 1, "abl. pl.", "noun-number", "<i>Maribus</i> is more than one sea, the dative or the ablative. “The sea” is one: <i>marī</i>."]],
      ["preposition", "<i>In</i> stands right before <i>marī</i>."],
      null,
      [{ say: "“In”, not “into”: which case after <i>in</i>?", eliminates: "preposition" },
       { say: "<i>Mare</i> is a neuter i-stem. How does its ablative singular end?" }],
      "<i>Mare</i> is a neuter i-stem: its ablative singular ends in <b>-ī</b>, <i>in marī</i>. <i>In mare</i> is “into the sea”."),

    q(8, "The strength of the queen saved the boys.", null, [
      w("Vīrēs", "nom", "vīrēs", "strength", "the strength", "nom. pl."),
      w("rēgīnae", "gen", "rēgīna", "queen", "of the queen", "gen. sg.", { of: 0 }),
      w("puerōs", "acc", "puer", "boy", "the boys", "acc. pl."),
      w("servāvērunt", "verb", "servō", "save, keep", "(they) saved", "3rd pl. perf.", { after: "." })],
      [["virī", 0, "nom. pl.", "meaning", "<i>Virī</i>, with a short i, is “the men” or “of the man”. Strength is <i>vīrēs</i>, with a long ī.", "vir"],
       ["rēgīnārum", 1, "gen. pl.", "noun-number", "<i>Rēgīnārum</i> is “of the queens”, more than one. “Of the queen” is one: <i>rēgīnae</i>."],
       ["servābunt", 3, "3rd pl. fut.", "tense", "<i>Servābunt</i> is “will save”. “Saved” is done: <i>servāvērunt</i>."]],
      ["describes", "<i>Rēgīnae</i> stays by <i>vīrēs</i>: keep the two side by side."],
      "Romans usually put the verb last: <i>vīrēs rēgīnae puerōs servāvērunt</i>.",
      [{ say: "Look at the verb: “saved” is done. Which one says it?", eliminates: "tense" },
       { say: "“Strength”: <i>vīrēs</i> with a long ī, or <i>virī</i>?" }],
      "“Strength” is <i>vīrēs</i>, the plural of <i>vīs</i>, with a long ī; so the verb is plural, <i>servāvērunt</i>."),

    q(9, "The girl holds the roses with care.", null, [
      w("Puella", "nom", "puella", "girl", "the girl", "nom. sg."),
      w("rosās", "acc", "rosa", "rose", "the roses", "acc. pl."),
      w("cum", null, "cum", "with", "with", "preposition"),
      w("cūrā", "abl", "cūra", "care", "care", "abl. sg."),
      w("tenet", "verb", "teneō", "hold, keep", "holds", "3rd sg. pres.", { after: "." })],
      [["cūram", 3, "acc. sg.", "preposition", "<i>Cum</i> takes the ablative: <i>cum cūrā</i>, with a long ā. <i>Cūram</i> is the accusative."],
       ["rosam", 1, "acc. sg.", "noun-number", "<i>Rosam</i> is one rose. “The roses” is more than one: <i>rosās</i>."],
       ["tenent", 4, "3rd pl. pres.", "number", "<i>Tenent</i> is “they hold”. The girl is one: <i>tenet</i>."]],
      ["preposition", "<i>Cum</i> stands right before <i>cūrā</i>."],
      "Romans usually put the verb last: <i>puella rosās cum cūrā tenet</i>.",
      [{ say: "Look at the verb: “holds”, one girl. Which ending?", eliminates: "number" },
       { say: "After <i>cum</i>: which case? Mind the long ā." }],
      "Care tells how: <i>cum cūrā</i>, the ablative of manner. With no describing word beside it, Latin keeps <i>cum</i>."),

    q(10, "The sailors hear the words of the citizens.", null, [
      w("Nautae", "nom", "nauta", "sailor", "the sailors", "nom. pl."),
      w("verba", "acc", "verbum", "word", "the words", "acc. pl."),
      w("cīvium", "gen", "cīvis", "citizen", "of the citizens", "gen. pl.", { of: 1 }),
      w("audiunt", "verb", "audiō", "hear", "(they) hear", "3rd pl. pres.", { after: "." })],
      [["cīvis", 2, "gen. sg.", "noun-number", "<i>Cīvis</i> is the subject form or “of the citizen”, one. “Of the citizens” is the i-stem <i>cīvium</i>."],
       ["cīvēs", 2, "acc. pl.", "whose", "<i>Cīvēs</i> is the subject or the object form, the citizens themselves. “Of the citizens” is <i>cīvium</i>."],
       ["audit", 3, "3rd sg. pres.", "number", "<i>Audit</i> is one doer. The sailors are more than one: <i>audiunt</i>."]],
      ["describes", "<i>Cīvium</i> stays by <i>verba</i>: keep the two side by side."],
      "Romans usually put the verb last: <i>nautae verba cīvium audiunt</i>.",
      [{ say: "Look at the verb: the sailors, more than one. Which ending?", eliminates: "number" },
       { say: "“Of the citizens”: <i>cīvis</i> is an i-stem. Which ending?" }],
      "“Of the citizens” is the genitive plural. <i>Cīvis</i> is an i-stem, so it ends in <b>-ium</b>: <i>cīvium</i>."),

    q(11, "The queen called the boy a poet.", null, [
      w("Rēgīna", "nom", "rēgīna", "queen", "the queen", "nom. sg."),
      w("puerum", "acc", "puer", "boy", "the boy", "acc. sg."),
      w("poētam", "acc", "poēta", "poet", "a poet", "acc. sg."),
      w("appellāvit", "verb", "appellō", "call, name", "called", "3rd sg. perf.", { after: "." })],
      [["poēta", 2, "nom. sg.", "who-whom", "The name she gives takes the object’s case too: <i>poētam</i>. <i>Poēta</i> is a subject form."],
       ["appellat", 3, "3rd sg. pres.", "tense", "<i>Appellat</i> is “calls”, now. “Called” is done: <i>appellāvit</i>."],
       ["puerōs", 1, "acc. pl.", "noun-number", "<i>Puerōs</i> is more than one boy. “The boy” is one: <i>puerum</i>."]],
      null,
      "Romans usually put the verb last: <i>rēgīna puerum poētam appellāvit</i>.",
      [{ say: "Look at the verb: “called” is done. Which ending?", eliminates: "tense" },
       { say: "“A poet” is the name she gives the boy. Which case?" }],
      "<i>Appellō</i> takes two accusatives: whom she calls, <i>puerum</i>, and the name, <i>poētam</i>."),

    q(12, "The citizens avoided the crowd of the city.", null, [
      w("Cīvēs", "nom", "cīvis", "citizen", "the citizens", "nom. pl."),
      w("turbam", "acc", "turba", "crowd", "the crowd", "acc. sg."),
      w("urbis", "gen", "urbs", "city", "of the city", "gen. sg.", { of: 1 }),
      w("vītāvērunt", "verb", "vītō", "avoid", "(they) avoided", "3rd pl. perf.", { after: "." })],
      [["urbium", 2, "gen. pl.", "noun-number", "<i>Urbium</i> is “of the cities”, more than one. “Of the city” is one: <i>urbis</i>."],
       ["vīxērunt", 3, "3rd pl. perf.", "lookalike", "<i>Vīxērunt</i> is “they lived”, of <i>vīvō</i>. “Avoided” is <i>vītāvērunt</i>, of <i>vītō</i>.", "vīvō"],
       ["cīvis", 0, "nom. sg.", "number", "<i>Cīvis</i> is one citizen, or “of the citizen”. “The citizens” is more than one: <i>cīvēs</i>."]],
      ["describes", "<i>Urbis</i> stays by <i>turbam</i>: keep the two side by side."],
      "Romans usually put the verb last: <i>cīvēs turbam urbis vītāvērunt</i>.",
      [{ say: "Look at the verb: avoid is <i>vītō</i>, live is <i>vīvō</i>. Which one?", eliminates: "lookalike" },
       { say: "“Of the city”: one city, or more?" }],
      "<i>Cīvēs</i> is the subject; <i>urbis</i>, “of the city”, is one city. <i>Vītāvērunt</i>, from <i>vītāvī</i>: they avoided.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["14l"] = {
    chapter: 14, grade: 7,
    method: [
      { title: "Find the doer", text: "Who does it, and how many? The verb’s ending follows: one queen, mūtat; the boys, vident." },
      { title: "Give each its job", text: "“With his ears”, a tool: no cum, auribus. “With his brother”, a person: cum frātre." },
      { title: "Match the endings", text: "ab and cum take the ablative, trāns the accusative: ab urbe, cum frātre, trāns mare." }
    ],
    files: [{
      id: "c14-lat", n: 10, title: "Say It in Latin",
      blurb: "Read the English, like your quiz, and build the Latin: vī, cum, ab, trāns.",
      briefing: [
        { mood: "wave", say: "Now the other way round: English, as on your quizzes, and Latin words to build it with. Some of the Latin words are traps. Your class’s “you all” is my “you (pl.)”." },
        { mood: "point", show: "recap", say: "My method: find who does it, give each word the ending of its job, then check that the words match." },
        { mood: "think", say: "“With” has three jobs. A tool takes no preposition: <i>auribus</i>, with his ears. A person takes <i>cum</i>: <i>cum frātre</i>. <i>Cum cūrā</i> tells how: with care." },
        { mood: "think", say: "The i-stems: <i>ab urbe</i> keeps <b>-e</b>, but <i>in marī</i> has <b>-ī</b>. “By force” is <i>vī</i>; “strength” is <i>vīrēs</i>." },
        { mood: "search", say: "Let’s write some Latin. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "abl", text: "A tool, no cum: vī, litterīs, auribus. A person: cum frātre." },
        { k: "acc", text: "trāns takes the accusative: trāns mare, across the sea." },
        { k: "gen", text: "cīvium, of the citizens: i-stem genitive plurals end in -ium." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
