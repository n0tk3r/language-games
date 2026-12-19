/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 16 (7th grade, Latin IB), add-on "16l" (2.19).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["16l"] and has no other effect. The game loads it with the
 * files of chapter 16 (chapter 16's entry in js/courses.js names it in more) and adds its file after them: the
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
 *                lemma), the form f, the slip k (number, noun-number, who-whom, to-whom, preposition, tense,
 *                gender, rhyme, neuter, substantive), say what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in an order the order rule
 *                does not accept (left out where every order is right)
 *   usual        why Romans would usually say it as the words stand, where more orders are right
 * Each word has its dictionary meaning g (shown on a tap before the answer), its meaning in this sentence en
 * and its form f. A describing word has of, the index of its noun in words; with a form of sum its job is
 * "pred". The English fixes each choice: one or several, the gender of the noun, "every" (omnis with one
 * noun) or "all" (omnēs with several), "everyone" (omnēs alone) or "everything" (omnia alone).
 *
 * CD_MORE["16l"] = {
 *   chapter: 16, grade: 7,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c16-lat  Say It in Latin: read the English as on the class's quizzes and build the Latin from word
 *              tiles; adjectives like fortis with nouns of every declension (fortēs, fortī, ācre, ācris,
 *              ingēns, dulce, brevia, potēns), with sum, omnēs and omnia alone, omnēs with a noun;
 *              senex, audītor; regō (rēxit).
 *   ]
 * }
 *
 * Words: chapters 1 to 16 of the vocabulary file only. Every lemma is a headword of that file letter for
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
    var o = { id: "c16-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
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
    q(1, "The brave friends dine.", null, [
      w("Amīcī", "nom", "amīcus", "friend", "the friends", "nom. pl."),
      w("fortēs", "nom", "fortis", "strong, brave", "brave", "nom. pl.", { of: 0 }),
      w("cēnant", "verb", "cēnō", "dine", "(they) dine", "3rd pl. pres.", { after: "." })],
      [["fortī", 1, "dat. sg.", "rhyme", "<i>Fortī</i> is for one, to or with. With <i>amīcī</i> as the subject it is <i>fortēs</i>."],
       ["fortia", 1, "nom. pl.", "gender", "<i>Fortia</i> is the neuter’s subject or object form for several. <i>Amīcī</i> are masculine: <i>fortēs</i>."],
       ["cēnat", 2, "3rd sg. pres.", "number", "<i>Cēnat</i> is for one. The friends are several: <i>cēnant</i>."]],
      ["describes", "<i>Fortēs</i> stands right beside <i>amīcī</i>."],
      "Romans usually put the verb last: <i>amīcī fortēs cēnant</i>.",
      [{ say: "Look at the verb: several friends dine. Which ending says they?", eliminates: "number" },
       { say: "<i>Amīcī</i> is masculine and several, the subject. Which form of <i>fortis</i>?" }],
      "An adjective agrees with its noun, not its sound: <i>amīcī fortēs</i>, masculine, several, the subject form."),

    q(2, "The farmers feared the fierce war.", null, [
      w("Agricolae", "nom", "agricola", "farmer", "the farmers", "nom. pl."),
      w("bellum", "acc", "bellum", "war", "the war", "acc. sg."),
      w("ācre", "acc", "ācer", "sharp, keen, eager", "fierce", "acc. sg.", { of: 1 }),
      w("timuērunt", "verb", "timeō", "fear, be afraid (of)", "(they) feared", "3rd pl. perf.", { after: "." })],
      [["ācrem", 2, "acc. sg.", "rhyme", "<i>Ācrem</i> is the object form for a masculine or feminine noun. <i>Bellum</i> is neuter: <i>ācre</i>."],
       ["ācer", 2, "nom. sg.", "gender", "<i>Ācer</i> is the masculine subject form. <i>Bellum</i> is neuter: <i>ācre</i>."],
       ["timent", 3, "3rd pl. pres.", "tense", "<i>Timent</i> is “they fear”, now. “Feared” is <i>timuērunt</i>."]],
      ["describes", "<i>Ācre</i> stands right beside <i>bellum</i>."],
      "Romans usually put the verb last: <i>agricolae bellum ācre timuērunt</i>.",
      [{ say: "Look at the verb: “feared” is done. Which form?", eliminates: "tense" },
       { say: "<i>Bellum</i> is neuter. Which form of <i>ācer</i> fits it?" }],
      "<i>Ācer</i> has three subject forms of one: <i>ācer</i>, <i>ācris</i>, <i>ācre</i>. The neuter’s object form is <i>ācre</i>: <i>bellum ācre</i>."),

    q(3, "The keen student was writing.", null, [
      w("Discipula", "nom", "discipulus", "student, pupil", "the student", "nom. sg."),
      w("ācris", "nom", "ācer", "sharp, keen, eager", "keen", "nom. sg.", { of: 0 }),
      w("scrībēbat", "verb", "scrībō", "write, compose", "was writing", "3rd sg. impf.", { after: "." })],
      [["ācer", 1, "nom. sg.", "gender", "<i>Ācer</i> is the masculine subject form. <i>Discipula</i> is feminine: <i>ācris</i>."],
       ["ācrem", 1, "acc. sg.", "who-whom", "<i>Ācrem</i> is the object form. The student is the subject: <i>ācris</i>."],
       ["scrībēbant", 2, "3rd pl. impf.", "number", "<i>Scrībēbant</i> is for several. One student was writing: <i>scrībēbat</i>."]],
      ["describes", "<i>Ācris</i> stands right beside <i>discipula</i>."],
      "Romans usually put the verb last: <i>discipula ācris scrībēbat</i>.",
      [{ say: "Look at the verb: one student was writing. Which ending?", eliminates: "number" },
       { say: "<i>Discipula</i> is feminine, the subject. Which form of <i>ācer</i>?" }],
      "<i>Ācer</i> has three subject forms of one: <i>ācer</i>, <i>ācris</i>, <i>ācre</i>. With a feminine noun: <i>discipula ācris</i>."),
    q(4, "with a brave king", "abl", [
      w("cum", null, "cum", "with", "with", "preposition"),
      w("rēge", "abl", "rēx", "king", "a king", "abl. sg."),
      w("fortī", "abl", "fortis", "strong, brave", "brave", "abl. sg.", { of: 1 })],
      [["forte", 2, "acc. sg.", "rhyme", "<i>Forte</i> is the neuter’s subject or object form. After <i>cum</i>, the ablative: <i>fortī</i>."],
       ["rēgem", 1, "acc. sg.", "preposition", "<i>Cum</i> takes the ablative: <i>cum rēge</i>. <i>Rēgem</i> is the object form."],
       ["fortibus", 2, "abl. pl.", "number", "<i>Fortibus</i> is for several, to or with. One king: <i>fortī</i>."]],
      ["preposition", "<i>Cum</i> stands first, and <i>fortī</i> beside <i>rēge</i>."],
      "Romans usually put the adjective after its noun: <i>cum rēge fortī</i>.",
      [{ say: "After <i>cum</i>: which case?", eliminates: "preposition" },
       { say: "Here <i>rēge</i> has <b>-e</b>. What has <i>fortis</i> in the ablative?" }],
      "Adjectives like <i>fortis</i> have <b>-ī</b> in the ablative singular: <i>cum rēge fortī</i>. The endings need not rhyme."),
    q(5, "We saw the huge sea.", null, [
      w("Mare", "acc", "mare", "sea", "the sea", "acc. sg."),
      w("ingēns", "acc", "ingēns", "huge", "huge", "acc. sg.", { of: 0 }),
      w("vīdimus", "verb", "videō", "see", "saw", "1st pl. perf.", { after: "." })],
      [["ingentem", 1, "acc. sg.", "neuter", "<i>Ingentem</i> is the object form for a masculine or feminine noun. <i>Mare</i> is neuter: <i>ingēns</i>."],
       ["maria", 0, "acc. pl.", "noun-number", "<i>Maria</i> is several seas. One sea is <i>mare</i>."],
       ["vīdērunt", 2, "3rd pl. perf.", "number", "<i>Vīdērunt</i> is “they saw”. “We saw” is <i>vīdimus</i>."]],
      ["describes", "<i>Ingēns</i> stands right beside <i>mare</i>."],
      "Romans usually put the verb last: <i>mare ingēns vīdimus</i>.",
      [{ say: "Look at the verb: “we saw”. Which ending says we?", eliminates: "number" },
       { say: "<i>Mare</i> is neuter, the object. Which form of <i>ingēns</i>?" }],
      "<i>Ingēns</i> has one subject form in the singular, and the neuter’s object form is the same: <i>mare ingēns</i>."),
    q(6, "Everyone loves the old man.", null, [
      w("Omnēs", "nom", "omnis", "every, all", "everyone", "nom. pl."),
      w("senem", "acc", "senex", "old man", "the old man", "acc. sg."),
      w("amant", "verb", "amō", "love, like", "(they) love", "3rd pl. pres.", { after: "." })],
      [["omnia", 0, "nom. pl.", "substantive", "<i>Omnia</i> alone is things: everything. Everyone, people, is <i>omnēs</i>."],
       ["senēs", 1, "acc. pl.", "noun-number", "<i>Senēs</i> is the subject or object form of several. One old man: <i>senem</i>."],
       ["amat", 2, "3rd sg. pres.", "number", "<i>Amat</i> is for one. <i>Omnēs</i> is more than one: <i>amant</i>."]],
      null,
      "Romans usually put the verb last: <i>omnēs senem amant</i>.",
      [{ say: "Look at the verb: in Latin “everyone” is more than one. Which ending?", eliminates: "number" },
       { say: "“Everyone” is people. Which form of <i>omnis</i>?" }],
      "Alone, <i>omnēs</i> is people: everyone. It is more than one, so the verb is <i>amant</i>."),

    q(7, "The boys saw everything.", null, [
      w("Puerī", "nom", "puer", "boy", "the boys", "nom. pl."),
      w("omnia", "acc", "omnis", "every, all", "everything", "acc. pl."),
      w("vīdērunt", "verb", "videō", "see", "(they) saw", "3rd pl. perf.", { after: "." })],
      [["omnēs", 1, "acc. pl.", "substantive", "<i>Omnēs</i> alone is people: everyone. Everything, things, is <i>omnia</i>."],
       ["puer", 0, "nom. sg.", "noun-number", "<i>Puer</i> is one boy. The boys, several: <i>puerī</i>."],
       ["vīdit", 2, "3rd sg. perf.", "number", "<i>Vīdit</i> is for one. The boys are several: <i>vīdērunt</i>."]],
      null,
      "Romans usually put the verb last: <i>puerī omnia vīdērunt</i>.",
      [{ say: "Look at the verb: several boys saw. Which ending?", eliminates: "number" },
       { say: "“Everything” is things. Which form of <i>omnis</i>?" }],
      "Alone, <i>omnia</i> is things: everything. <i>Omnēs</i> alone would be people: everyone."),
    q(8, "The listeners used to praise the sweet song.", null, [
      w("Audītōrēs", "nom", "audītor", "hearer, listener", "the listeners", "nom. pl."),
      w("carmen", "acc", "carmen", "song, poem", "the song", "acc. sg."),
      w("dulce", "acc", "dulcis", "sweet; pleasant", "sweet", "acc. sg.", { of: 1 }),
      w("laudābant", "verb", "laudō", "praise", "(they) used to praise", "3rd pl. impf.", { after: "." })],
      [["dulcem", 2, "acc. sg.", "neuter", "<i>Dulcem</i> is the object form for a masculine or feminine noun. <i>Carmen</i> is neuter: <i>dulce</i>."],
       ["carmina", 1, "acc. pl.", "noun-number", "<i>Carmina</i> is several songs. One song is <i>carmen</i>."],
       ["laudābat", 3, "3rd sg. impf.", "number", "<i>Laudābat</i> is for one. The listeners are several: <i>laudābant</i>."]],
      ["describes", "<i>Dulce</i> stands right beside <i>carmen</i>."],
      "Romans usually put the verb last: <i>audītōrēs carmen dulce laudābant</i>.",
      [{ say: "Look at the verb: several listeners used to praise. Which ending?", eliminates: "number" },
       { say: "<i>Carmen</i> is neuter, the object. Which form of <i>dulcis</i>?" }],
      "<i>Dulcis</i> has two subject forms of one: <i>dulcis</i> and, for a neuter, <i>dulce</i>. The neuter’s object form is <i>dulce</i> too."),

    q(9, "of all the sailors", "gen", [
      w("omnium", "gen", "omnis", "every, all", "all", "gen. pl.", { of: 1 }),
      w("nautārum", "gen", "nauta", "sailor", "of the sailors", "gen. pl.")],
      [["omnis", 0, "gen. sg.", "number", "<i>Omnis</i> is “every” or “of every”: one. All the sailors, several: <i>omnium</i>."],
       ["omnēs", 0, "nom. pl.", "whose", "<i>Omnēs</i> is the subject or object form. “Of all” is the genitive: <i>omnium</i>."],
       ["nautae", 1, "nom. pl.", "whose", "<i>Nautae</i>: the sailors as subject, or “of” or “to the sailor”. “Of the sailors”: <i>nautārum</i>."]],
      null,
      "Romans usually put <i>omnis</i> before its noun: <i>omnium nautārum</i>.",
      [{ say: "“Of all the sailors”: which case says of whom?", eliminates: "whose" },
       { say: "All the sailors: one, or several? Which form of <i>omnis</i>?" }],
      "“Of all the sailors” is the genitive plural. Adjectives like <i>fortis</i> have <b>-ium</b> there: <i>omnium nautārum</i>."),
    q(10, "to the brave girl", "dat", [
      w("puellae", "dat", "puella", "girl", "to the girl", "dat. sg."),
      w("fortī", "dat", "fortis", "strong, brave", "brave", "dat. sg.", { of: 0 })],
      [["fortem", 1, "acc. sg.", "to-whom", "<i>Fortem</i> is the object form. “To the brave girl” is the dative: <i>fortī</i>."],
       ["puellīs", 0, "dat. pl.", "noun-number", "<i>Puellīs</i> is several, to or with. One girl: <i>puellae</i>."]],
      null,
      "Romans usually put the adjective after its noun: <i>puellae fortī</i>.",
      [{ say: "“To the brave girl”: which case says to whom?", eliminates: "to-whom" },
       { say: "One girl, or more?" }],
      "“To the girl” is the dative, <i>puellae</i>, and <i>fortī</i> agrees with it: one, the dative. The endings need not rhyme."),
    q(11, "A powerful woman ruled the city.", null, [
      w("Fēmina", "nom", "fēmina", "woman", "a woman", "nom. sg."),
      w("potēns", "nom", "potēns", "able, powerful, mighty", "powerful", "nom. sg.", { of: 0 }),
      w("urbem", "acc", "urbs", "city", "the city", "acc. sg."),
      w("rēxit", "verb", "regō", "rule, guide, direct", "ruled", "3rd sg. perf.", { after: "." })],
      [["regit", 3, "3rd sg. pres.", "tense", "<i>Regit</i> is “she rules”, now. “Ruled” is <i>rēxit</i>."],
       ["potentem", 1, "acc. sg.", "who-whom", "<i>Potentem</i> is the object form. The woman is the subject: <i>potēns</i>."],
       ["rēxērunt", 3, "3rd pl. perf.", "number", "<i>Rēxērunt</i> is “they ruled”. One woman: <i>rēxit</i>."]],
      ["describes", "<i>Potēns</i> stands right beside <i>fēmina</i>."],
      "Romans usually put the verb last: <i>fēmina potēns urbem rēxit</i>.",
      [{ say: "Look at the verb: “ruled” is done. Which form?", eliminates: "tense" },
       { say: "The woman is the subject. Which form of <i>potēns</i>?" }],
      "<i>Potēns</i> has one subject form in the singular for every gender: <i>fēmina potēns</i>. <i>Rēxit</i> is from <i>regō</i>."),

    q(12, "The wars used to be short.", null, [
      w("Bella", "nom", "bellum", "war", "the wars", "nom. pl."),
      w("brevia", "pred", "brevis", "short, small, brief", "short", "nom. pl.", { of: 0 }),
      w("erant", "verb", "sum", "be", "(they) used to be", "3rd pl. impf.", { after: "." })],
      [["brevēs", 1, "nom. pl.", "gender", "<i>Brevēs</i> is for masculine or feminine nouns. <i>Bella</i> is neuter: <i>brevia</i>."],
       ["breve", 1, "nom. sg.", "number", "<i>Breve</i> is for one. <i>Bella</i> are several: <i>brevia</i>."],
       ["erat", 2, "3rd sg. impf.", "number", "<i>Erat</i> is for one. The wars are several: <i>erant</i>."]],
      null,
      "Romans usually put the verb last: <i>bella brevia erant</i>.",
      [{ say: "Look at the verb: several wars. Which ending?", eliminates: "number" },
       { say: "<i>Bella</i> is neuter, several. Which form of <i>brevis</i>?" }],
      "Adjectives like <i>fortis</i> have <b>-ia</b> in a neuter’s subject form for several: <i>bella brevia</i>. With <i>erant</i> it says what the wars used to be.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["16l"] = {
    chapter: 16, grade: 7,
    method: [
      { title: "Find the doer", text: "Who does it, and how many? The verb’s ending follows: one student, scrībēbat; the friends, cēnant." },
      { title: "Give each its job", text: "“To the brave girl”: puellae fortī. “With a brave king”: cum rēge fortī. “Everyone”: omnēs." },
      { title: "Make them agree", text: "An adjective agrees in gender, number and case: bellum ācre, mare ingēns, bella brevia." }
    ],
    files: [{
      id: "c16-lat", n: 10, title: "Say It in Latin",
      blurb: "Read the English and build the Latin: amīcī fortēs, mare ingēns.",
      briefing: [
        { mood: "wave", say: "Now the other way round: English, as on your quizzes, and Latin words to build it with. Some of the Latin words are traps. Your class’s “you all” is my “you (pl.)”." },
        { mood: "point", show: "recap", say: "My method: find who does it, give each word the ending of its job, then check that the words match." },
        { mood: "think", say: "Adjectives like <i>fortis</i> agree with their noun in gender, number and case: <i>amīcī fortēs</i>, <i>cum rēge fortī</i>. The endings need not rhyme." },
        { mood: "think", say: "Alone, <i>omnēs</i> is everyone and <i>omnia</i> everything. Here <i>omnis</i> is “every” with one noun and “all” with several." },
        { mood: "search", say: "Let’s write some Latin. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "nom", text: "amīcī fortēs, the brave friends; discipula ācris, the keen student." },
        { k: "acc", text: "bellum ācre, the fierce war; mare ingēns, the huge sea." },
        { k: "abl", text: "cum rēge fortī, with a brave king: adjectives like fortis have -ī." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
