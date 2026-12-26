/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 28 (9th grade, Latin III), add-on "28l" (2.31).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["28l"] and has no other effect. The game loads it with the
 * files of chapter 28 (chapter 28's entry in js/courses.js names it in more) and adds its file after them: the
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
 *                lemma), the form f, the slip k (mood, infinitive, voice, person, number, meaning, asked,
 *                gender, who-whom, to-whom, noun-number), say what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in an order the order rule
 *                does not accept (left out where every order is right)
 *   usual        how Romans would usually say it, where more orders are right
 * Each word has its dictionary meaning g (shown on a tap before the answer), its meaning in this sentence en
 * and its form f. A describing word and a genitive have of, the index of their noun in words: the order rule
 * keeps them beside it.
 *
 * The present subjunctive: a verb's form is "3rd sg. pres. subjunctive" or "3rd sg. pres. passive
 * subjunctive". As the main verb it is a wish (the jussive): its en is "let us take", or "let … learn" beside
 * a noun subject. Its "not" is nē (an adverb), which stands somewhere before the verb.
 *
 * A clause opened by ut or nē: every word of it carries cl: true. The order rule keeps the clause whole, with
 * ut or nē as its first word. With a subjunctive it tells a purpose: where the clause has the subject of the
 * main verb, ut is "to" and nē "in order not to", and the verb's en is plain ("see", "be read"); where it has
 * a subject of its own, ut is "so that" and the verb says "may" ("we may learn"). With an indicative ut is
 * "as" (ut vidēs).
 *
 * CD_MORE["28l"] = {
 *   chapter: 28, grade: 9,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c28-lat  Say It in Latin: read the English as in the homework and build the Latin from word
 *              tiles; three phrases (sub lūnā plēnā; populī ūniversī; arma prīncipis), then ten sentences:
 *              the jussive (occāsiōnem capiāmus; nē taceāmus; fīlius cursum expleat; pater pecūniam praestet;
 *              liber magistrō dēdicētur), the purpose clause (ut stēllās videat; ut legar; ut discāmus; nē id
 *              audiat) and ut with a fact (ut vidēs).
 *   ]
 * }
 *
 * Words: chapters 1 to 28 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter. Forms: the tenses met so far, and the present subjunctive of chapter 28. Every decoy is a real form.
 */
(function (root) {
  "use strict";

  var LA_PROMPT = "Say it in Latin. Tap the words in order.";
  var UT_G = "so that, to; as, when";
  var NE_G = "not; in order not to";

  /** a word: form, job (case key, "pred", "verb" or null), headword, dictionary meaning, meaning here, form */
  function w(form, job, lemma, g, en, f, extra) {
    var o = { w: form, r: job, lemma: lemma, g: g, en: en, f: f };
    if (extra) { for (var k in extra) { o[k] = extra[k]; } }
    return o;
  }
  /** a question: number, the English, its case (a phrase) or null, words, decoys [[t, w, f, k, say, lemma?]],
      order [k, say] or null, usual, clues, why */
  function q(n, english, cs, words, decoys, order, usual, clues, why) {
    var o = { id: "c28-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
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
    q(1, "under the full moon", "abl", [
      w("sub", null, "sub", "under, up under, close to", "under", "preposition"),
      w("lūnā", "abl", "lūna", "moon", "the moon", "abl. sg."),
      w("plēnā", "abl", "plēnus", "full, abundant, generous", "full", "abl. sg.", { of: 1 })],
      [["lūnam", 1, "acc. sg.", "asked", "<i>Sub lūnam</i> would tell a motion to the place under it. “Under the moon”, at rest, is the ablative: <i>lūnā</i>."],
       ["plēnō", 2, "abl. sg.", "gender", "<i>Plēnō</i> is masculine or neuter. <i>Lūna</i> is feminine: <i>plēnā</i>."],
       ["plēnae", 2, "gen. sg.", "asked", "<i>Plēnae</i> is “of the full” or “to the full”. After <i>sub</i>, with <i>lūnā</i>, the ablative: <i>plēnā</i>."]],
      ["preposition", "<i>Sub</i> stands before its phrase: <i>sub lūnā plēnā</i>."],
      "Romans usually put the describing word after its noun: <i>sub lūnā plēnā</i>.",
      [{ say: "“Under the moon” tells where. Which case stands after <i>sub</i> then?", eliminates: "asked" },
       { say: "<i>Lūna</i> is feminine. Which ending of <i>plēnus</i> fits it?" }],
      "<i>Sub</i> with the ablative tells where: <i>sub lūnā</i>. <i>Plēnā</i> agrees with <i>lūnā</i>: feminine, ablative, singular."),

    q(2, "of the whole people", "gen", [
      w("populī", "gen", "populus", "the people, a people, a nation", "of the people", "gen. sg."),
      w("ūniversī", "gen", "ūniversus", "all together, entire, whole", "whole", "gen. sg.", { of: 0 })],
      [["ūniversō", 1, "dat. sg.", "asked", "<i>Ūniversō</i> is “to” or “by the whole”. “Of” is the genitive: <i>ūniversī</i>."],
       ["ūniversae", 1, "gen. sg.", "gender", "<i>Ūniversae</i> is feminine. <i>Populus</i> is masculine: <i>ūniversī</i>."],
       ["populōrum", 0, "gen. pl.", "noun-number", "<i>Populōrum</i> is “of the peoples”, several. One people: <i>populī</i>."]],
      null,
      "Romans usually put the describing word after its noun: <i>populī ūniversī</i>.",
      [{ say: "“Of the people”: which case says “of”?", eliminates: "asked" },
       { say: "<i>Populus</i> is masculine, and one people. Which ending fits?" }],
      "<i>Ūniversus</i>, “whole, entire”, goes like <i>magnus</i> and agrees with its noun: <i>populī ūniversī</i>, of the whole people."),

    q(3, "the leader’s arms", "nom", [
      w("arma", "nom", "arma", "arms", "the arms", "nom. pl."),
      w("prīncipis", "gen", "prīnceps", "leader, emperor", "of the leader", "gen. sg.", { of: 0 })],
      [["prīncipī", 1, "dat. sg.", "whose", "<i>Prīncipī</i> is the dative: to the leader. “The leader’s” is the genitive: <i>prīncipis</i>."],
       ["prīncipum", 1, "gen. pl.", "noun-number", "<i>Prīncipum</i> is of the leaders, several. One leader: <i>prīncipis</i>."],
       ["armōrum", 0, "gen. pl.", "asked", "<i>Armōrum</i> is “of the arms”. Here the arms themselves are named: <i>arma</i>."]],
      null,
      "Romans usually put the owner after the thing owned: <i>arma prīncipis</i>.",
      [{ say: "“The leader’s”: which case says whose?", eliminates: "whose" },
       { say: "One leader, or several? <i>Prīnceps</i> goes like <i>rēx</i>." }],
      "“The leader’s” says whose: the genitive, <i>prīncipis</i>. <i>Arma</i> has plural forms only."),

    q(4, "Let us take the opportunity.", null, [
      w("Occāsiōnem", "acc", "occāsiō", "occasion, opportunity", "the opportunity", "acc. sg."),
      w("capiāmus", "verb", "capiō", "take, capture, seize, get", "let us take", "1st pl. pres. subjunctive", { after: "." })],
      [["capimus", 1, "1st pl. pres.", "mood", "<i>Capimus</i> is a fact: we take. A wish for “us” has <b>-iā-</b>: <i>capiāmus</i>."],
       ["capiēmus", 1, "1st pl. fut.", "mood", "<i>Capiēmus</i> is “we will take”. “Let us” is the subjunctive, with <b>-iā-</b>: <i>capiāmus</i>."],
       ["occāsiō", 0, "nom. sg.", "who-whom", "<i>Occāsiō</i> is the subject case. The thing taken is the object: <i>occāsiōnem</i>."]],
      null,
      "Romans usually put the verb last: <i>Occāsiōnem capiāmus.</i>",
      [{ say: "“Let us” is a wish, not a fact. Which vowels does the verb <i>capiō</i> take in a wish?", eliminates: "mood" },
       { say: "The opportunity is what we take. Subject, or object?" }],
      "<i>Capiō</i> makes its subjunctive with <b>-ia-</b>: <i>capiāmus</i>, “let us take”. <i>Occāsiōnem</i> is its object."),

    q(5, "Let us not be silent.", null, [
      w("Nē", null, "nē", NE_G, "not", "adverb"),
      w("taceāmus", "verb", "taceō", "be silent", "let us be silent", "1st pl. pres. subjunctive", { after: "." })],
      [["nōn", 0, "adverb", "meaning", "<i>Nōn</i> is the “not” of a fact: <i>nōn tacēmus</i>, we are not silent. A wish says “not” with <i>nē</i>.", "nōn"],
       ["tacēmus", 1, "1st pl. pres.", "mood", "<i>Tacēmus</i> is a fact: we are silent. A wish has <b>-eā-</b>: <i>taceāmus</i>."],
       ["taceant", 1, "3rd pl. pres. subjunctive", "person", "<i>Taceant</i> is “let them be silent”. “Let us” has <b>-mus</b>: <i>taceāmus</i>."]],
      ["not", "<i>Nē</i> stands before its verb: <i>Nē taceāmus</i>."],
      null,
      [{ say: "The verb is a wish here, not a fact. Which little word says “not” to a wish?", eliminates: "meaning" },
       { say: "“Let us” is a wish for “we”. Which ending says “we”?" }],
      "A negative wish has <i>nē</i>, and the verb stays subjunctive: <i>Nē taceāmus</i>, “let us not be silent”."),

    q(6, "Let the son complete the course.", null, [
      w("Fīlius", "nom", "fīlius", "son", "the son", "nom. sg."),
      w("cursum", "acc", "cursus", "running, race, course", "the course", "acc. sg."),
      w("expleat", "verb", "expleō", "fill, fill up, complete", "let … complete", "3rd sg. pres. subjunctive", { after: "." })],
      [["explet", 2, "3rd sg. pres.", "mood", "<i>Explet</i> is a fact: he completes. A wish has <b>-ea-</b>: <i>expleat</i>."],
       ["cursūs", 1, "acc. pl.", "noun-number", "<i>Cursūs</i>, with a long <b>-ūs</b>, is several courses. One course, as the object: <i>cursum</i>."],
       ["fīlium", 0, "acc. sg.", "who-whom", "<i>Fīlium</i> is the object case. The son is the doer here, the subject: <i>fīlius</i>."]],
      null,
      "Romans usually put the verb last: <i>Fīlius cursum expleat.</i>",
      [{ say: "<i>Expleō</i> goes like <i>moneō</i>. Which vowels does the verb take in a wish, “let …”?", eliminates: "mood" },
       { say: "One course is completed. Which ending marks one object?" }],
      "<i>Expleō</i>, second conjugation, has <b>-ea-</b> in the subjunctive: <i>expleat</i>. <i>Cursum</i> is fourth declension, accusative."),

    q(7, "Let the father supply the money.", null, [
      w("Pater", "nom", "pater", "father", "the father", "nom. sg."),
      w("pecūniam", "acc", "pecūnia", "money", "the money", "acc. sg."),
      w("praestet", "verb", "praestō", "show, offer, supply", "let … supply", "3rd sg. pres. subjunctive", { after: "." })],
      [["praestat", 2, "3rd sg. pres.", "mood", "<i>Praestat</i> is a fact: he supplies. A wish of the first conjugation has <b>-e-</b>: <i>praestet</i>."],
       ["praestent", 2, "3rd pl. pres. subjunctive", "number", "<i>Praestent</i> is “let them supply”. One father: <i>praestet</i>."],
       ["pecūnia", 1, "nom. sg.", "who-whom", "<i>Pecūnia</i> is the subject case. The money is what he supplies, the object: <i>pecūniam</i>."]],
      null,
      "Romans usually put the verb last: <i>Pater pecūniam praestet.</i>",
      [{ say: "<i>Praestō</i> goes like <i>laudō</i>. Which vowel turns the verb <i>praestat</i> into a wish?", eliminates: "mood" },
       { say: "One father is the subject. Which ending fits him?" }],
      "The first conjugation changes <b>-a-</b> to <b>-e-</b>: <i>praestat</i>, he supplies; <i>praestet</i>, let him supply."),

    q(8, "Let the book be dedicated to the teacher.", null, [
      w("Liber", "nom", "liber", "book", "the book", "nom. sg."),
      w("magistrō", "dat", "magister", "teacher", "to the teacher", "dat. sg."),
      w("dēdicētur", "verb", "dēdicō", "dedicate", "let … be dedicated", "3rd sg. pres. passive subjunctive", { after: "." })],
      [["dēdicātur", 2, "3rd sg. pres. passive", "mood", "<i>Dēdicātur</i> is a fact: it is dedicated. A wish of the first conjugation has <b>-ē-</b>: <i>dēdicētur</i>."],
       ["dēdicet", 2, "3rd sg. pres. subjunctive", "voice", "<i>Dēdicet</i> is active: “let it dedicate”. The book is dedicated, so the passive: <i>dēdicētur</i>."],
       ["magistrum", 1, "acc. sg.", "to-whom", "<i>Magistrum</i> is the object case. “To the teacher” is the dative: <i>magistrō</i>."]],
      null,
      "Romans usually put the verb last: <i>Liber magistrō dēdicētur.</i>",
      [{ say: "A wish, and passive. Which vowel does the verb <i>dēdicō</i> take in a wish?", eliminates: "mood" },
       { say: "“To the teacher”: which case says “to”?" }],
      "Passive and subjunctive at once: <b>-ē-</b> for the wish, <b>-tur</b> for the passive. <i>Dēdicētur</i>, “let it be dedicated”."),

    q(9, "The girl comes to see the stars.", null, [
      w("Puella", "nom", "puella", "girl", "the girl", "nom. sg."),
      w("venit", "verb", "veniō", "come", "comes", "3rd sg. pres."),
      w("ut", null, "ut", UT_G, "to", "conjunction", { cl: true }),
      w("stēllās", "acc", "stēlla", "star, planet", "the stars", "acc. pl.", { cl: true }),
      w("videat", "verb", "videō", "see; observe, understand", "see", "3rd sg. pres. subjunctive", { cl: true, after: "." })],
      [["vidēre", 4, "infinitive", "infinitive", "<i>Vidēre</i> is the infinitive. Latin tells a purpose with <i>ut</i> and a subjunctive: <i>ut videat</i>."],
       ["videt", 4, "3rd sg. pres.", "mood", "<i>Videt</i> is a fact: she sees. After <i>ut</i>, a purpose has <b>-ea-</b>: <i>videat</i>."],
       ["stēllae", 3, "nom. pl.", "who-whom", "<i>Stēllae</i> is the subject case. The stars are what she sees, the object: <i>stēllās</i>."]],
      ["order", "<i>Ut</i> opens its clause, and the clause stays whole: <i>ut stēllās videat</i>."],
      "Romans usually put the purpose after the main verb: <i>Puella venit ut stēllās videat.</i>",
      [{ say: "“To see” tells a purpose. Is the verb after <i>ut</i> an infinitive in Latin?", eliminates: "infinitive" },
       { say: "A purpose is no fact. Which ending of <i>videō</i> is subjunctive?" }],
      "A purpose clause is <i>ut</i> with a subjunctive: <i>ut stēllās videat</i>, “to see the stars”. No infinitive here."),

    q(10, "I write to be read.", null, [
      w("Scrībō", "verb", "scrībō", "write, compose", "I write", "1st sg. pres."),
      w("ut", null, "ut", UT_G, "to", "conjunction", { cl: true }),
      w("legar", "verb", "legō", "pick out, choose; read", "be read", "1st sg. pres. passive subjunctive", { cl: true, after: "." })],
      [["legor", 2, "1st sg. pres. passive", "mood", "<i>Legor</i> is a fact: I am read. After <i>ut</i>, a purpose has <b>-a-</b>: <i>legar</i>."],
       ["legam", 2, "1st sg. pres. subjunctive", "voice", "<i>Legam</i> is active: “to read”. “To be read” is passive, with <b>-r</b>: <i>legar</i>."],
       ["legī", 2, "passive infinitive", "infinitive", "<i>Legī</i> is the infinitive. Latin tells a purpose with <i>ut</i> and a subjunctive: <i>ut legar</i>."]],
      ["order", "<i>Ut</i> opens its clause: <i>ut legar</i>."],
      "Romans usually put the purpose after the main verb: <i>Scrībō ut legar.</i>",
      [{ say: "“To be read” tells a purpose. Which mood has the verb after <i>ut</i> then?", eliminates: "mood" },
       { say: "Does “I” read, or get read? Which ending is passive?" }],
      "<i>Legar</i> is the passive subjunctive of <i>legō</i>: <b>-a-</b> for the subjunctive, <b>-r</b> for the passive “I”."),

    q(11, "The parents work so that we may learn.", null, [
      w("Parentēs", "nom", "parēns", "parent", "the parents", "nom. pl."),
      w("labōrant", "verb", "labōrō", "labor; be in distress", "(they) work", "3rd pl. pres."),
      w("ut", null, "ut", UT_G, "so that", "conjunction", { cl: true }),
      w("discāmus", "verb", "discō", "learn", "we may learn", "1st pl. pres. subjunctive", { cl: true, after: "." })],
      [["discimus", 3, "1st pl. pres.", "mood", "<i>Discimus</i> is a fact: we learn. After <i>ut</i>, a purpose has <b>-ā-</b>: <i>discāmus</i>."],
       ["discant", 3, "3rd pl. pres. subjunctive", "person", "<i>Discant</i> is “they may learn”. “We” has <b>-mus</b>: <i>discāmus</i>."],
       ["labōrat", 1, "3rd sg. pres.", "number", "<i>Labōrat</i> is one person working. <i>Parentēs</i> are several: <i>labōrant</i>."]],
      ["order", "<i>Ut</i> opens its clause: <i>ut discāmus</i>."],
      "Romans usually put the purpose after the main verb: <i>Parentēs labōrant ut discāmus.</i>",
      [{ say: "A purpose, not a fact. Which vowel does the verb <i>discō</i> take then?", eliminates: "mood" },
       { say: "Who may learn: “we”, or “they”? Which ending fits?" }],
      "The purpose clause has a subject of its own, “we”, in its ending: <i>ut discāmus</i>, “so that we may learn”."),

    q(12, "The boy goes away in order not to hear it.", null, [
      w("Puer", "nom", "puer", "boy", "the boy", "nom. sg."),
      w("discēdit", "verb", "discēdō", "go away, depart", "goes away", "3rd sg. pres."),
      w("nē", null, "nē", NE_G, "in order not to", "conjunction", { cl: true }),
      w("id", "acc", "is", "this, that; he, she, it", "it", "acc. sg.", { cl: true }),
      w("audiat", "verb", "audiō", "hear, listen to", "hear", "3rd sg. pres. subjunctive", { cl: true, after: "." })],
      [["ut", 2, "conjunction", "meaning", "<i>Ut</i> would say “in order to hear it”. “In order not to” is <i>nē</i>.", "ut"],
       ["audit", 4, "3rd sg. pres.", "mood", "<i>Audit</i> is a fact: he hears. After <i>nē</i>, a purpose has <b>-ia-</b>: <i>audiat</i>."],
       ["audīre", 4, "infinitive", "infinitive", "<i>Audīre</i> is the infinitive. Latin tells a purpose with <i>nē</i> and a subjunctive: <i>nē audiat</i>."]],
      ["order", "<i>Nē</i> opens its clause, and the clause stays whole: <i>nē id audiat</i>."],
      "Romans usually put the purpose after the main verb: <i>Puer discēdit nē id audiat.</i>",
      [{ say: "The verb “hear” has “not” here. Which little word opens a negative purpose?", eliminates: "meaning" },
       { say: "After <i>nē</i> comes no fact. Which ending of <i>audiō</i> is subjunctive?" }],
      "A negative purpose is <i>nē</i> with a subjunctive: <i>nē id audiat</i>, “in order not to hear it”. No <i>nōn</i>, no infinitive."),

    q(13, "As you (sg.) see, the moon is full.", null, [
      w("Ut", null, "ut", UT_G, "as", "conjunction", { cl: true }),
      w("vidēs", "verb", "videō", "see; observe, understand", "you (sg.) see", "2nd sg. pres.", { cl: true, after: "," }),
      w("lūna", "nom", "lūna", "moon", "the moon", "nom. sg."),
      w("plēna", "nom", "plēnus", "full, abundant, generous", "full", "nom. sg."),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres.", { after: "." })],
      [["videās", 1, "2nd sg. pres. subjunctive", "mood", "<i>Videās</i> is the subjunctive. “As you see” is a fact: the indicative, <i>vidēs</i>."],
       ["vident", 1, "3rd pl. pres.", "person", "<i>Vident</i> is “they see”. “You”, one person, has <b>-s</b>: <i>vidēs</i>."],
       ["plēnus", 3, "nom. sg.", "gender", "<i>Plēnus</i> is masculine. <i>Lūna</i> is feminine: <i>plēna</i>."]],
      ["order", "<i>Ut</i> opens its clause, <i>ut vidēs</i>. Each half of the sentence stays whole."],
      "Romans usually put the verb last in its clause: <i>Ut vidēs, lūna plēna est.</i>",
      [{ say: "“As you see” is a fact. Which mood has the verb after <i>ut</i>, “as”?", eliminates: "mood" },
       { say: "“Full” is said of the moon. Which gender is <i>lūna</i>?" }],
      "<i>Ut</i> with an indicative means “as”: <i>ut vidēs</i>. <i>Plēna</i> agrees with <i>lūna</i>: nominative, feminine.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["28l"] = {
    chapter: 28, grade: 9,
    method: [
      { title: "Find the verb", text: "The verb with a person first: who does it, and when." },
      { title: "Fact or wish?", text: "“Let …” is a wish: the subjunctive. laudet, moneat, agat, audiat, capiat; passive laudētur." },
      { title: "To what purpose?", text: "“To …”, “so that …”: ut and a subjunctive. “In order not to”: nē. No infinitive." }
    ],
    files: [{
      id: "c28-lat", n: 14, title: "Say It in Latin",
      blurb: "Read the English, build the Latin: “let us” and “in order to”.",
      briefing: [
        { mood: "wave", say: "Now the other way: a sentence in English, and Latin words to build it with. Some are traps." },
        { mood: "point", show: "recap", say: "My method: the verb first. “Let …” is a wish, so the verb is subjunctive: <i>discat</i>, not <i>discit</i>." },
        { mood: "think", say: "“To see”, “so that we may learn”: a purpose. Latin says it with <i>ut</i> and a subjunctive, not with an infinitive." },
        { mood: "think", say: "“Not” in a wish or a purpose is <i>nē</i>. <i>Ut</i> and <i>nē</i> open their clause, and the clause stays whole." },
        { mood: "search", say: "Let’s build some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "let us not be silent: nē taceāmus." },
        { k: "verb", text: "to see the stars: ut stēllās videat." },
        { k: "verb", text: "in order not to hear it: nē id audiat." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
