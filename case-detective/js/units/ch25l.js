/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 25 (8th grade, Latin II), add-on "25l" (2.28).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["25l"] and has no other effect. The game loads it with the
 * files of chapter 25 (chapter 25's entry in js/courses.js names it in more) and adds its file after them: the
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
 *                lemma), the form f, the slip k (asked, infinitive, tense, gender, number, noun-number,
 *                who-whom, whose, voice, meaning), say what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in an order the order rule
 *                does not accept (left out where every order is right)
 *   usual        how Romans would usually say it, where more orders are right
 * Each word has its dictionary meaning g (shown on a tap before the answer), its meaning in this sentence en
 * and its form f. A describing word and a genitive have of, the index of their noun in words.
 *
 * The indirect statement has no word for "that": its subject stands in the accusative and its verb is an
 * infinitive. The two name each other with stmt (the subject the infinitive's index, the infinitive the
 * subject's). The subject's en begins "that"; the infinitive's en is a verb with the subject's person, its
 * time counted from the head verb: after a present head "are reading", "opened", "will come"; after a past
 * head "were coming", "had sent", "would remain". The Latin infinitive is the same after either head.
 *
 * The future infinitive and the perfect passive infinitive are two words, a participle and esse: each carries
 * pv, the index of the other, and both carry the form ("fut. infinitive") and the English of the pair ("will
 * come"); esse has of, so the two stand side by side. The participle carries stmt and takes the gender and
 * number of the accusative subject (fīliam ventūram esse, sē laudātās esse). A decoy in place of the whole pair
 * names both words in w.
 *
 * "That he": the head verb's own subject is sē, another person eum. The English of this file tells which: sē
 * where "he", "she" or "they" is the subject of the head verb, eum only where it cannot be (The girls say that
 * he is coming).
 *
 * CD_MORE["25l"] = {
 *   chapter: 25, grade: 8,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c25-lat  Say It in Latin: read the English as on the class's quizzes and build the Latin from word
 *              tiles; three phrases (dē linguā Latīnā; ultimus diēs, the masculine diēs; equī ferōcis, two
 *              declensions agreeing), then ten sentences with an indirect statement: the
 *              accusative subject against the nominative; the infinitive against the verb with a person; the
 *              statement's own object; eum against sē; the present, perfect and future infinitives after a
 *              present head (legere, patefēcisse, ventūram esse) and after a past one (venīre for "were
 *              coming", mīsisse for "had sent", mānsūrōs esse for "would remain"); the participle of a two-word
 *              infinitive agreeing with its subject; the perfect passive infinitive (laudātās esse); lingua,
 *              ultimus, ferōx, fidēlis, sapiēns, ait, crēdō, nūntiō, patefaciō, putō, spērō.
 *   ]
 * }
 *
 * Words: chapters 1 to 25 of the vocabulary file only. Every lemma is a headword of that file letter for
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
    var o = { id: "c25-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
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
  /** an infinitive of two words, the last words of its sentence: the participle and esse (i: the index of the
      participle in words, s: the index of the statement's subject) */
  function ie(i, form, lemma, g, en, f, s) {
    return [w(form, "verb", lemma, g, en, f, { pv: i + 1, stmt: s }),
      w("esse", "verb", "sum", "be", en, f, { pv: i, of: i, after: "." })];
  }

  var QUESTIONS = [
    q(1, "about the Latin language", "abl", [
      w("dē", null, "dē", "about, concerning", "about", "preposition"),
      w("linguā", "abl", "lingua", "tongue; language", "the language", "abl. sg."),
      w("Latīnā", "abl", "Latīnus", "Latin", "Latin", "abl. sg.", { of: 1 })],
      [["linguam", 1, "acc. sg.", "asked", "<i>Linguam</i> is the accusative. <i>Dē</i> takes the ablative: <i>linguā</i>."],
       ["Latīnō", 2, "abl. sg.", "gender", "<i>Latīnō</i> is masculine or neuter. <i>Linguā</i> is feminine: <i>Latīnā</i>."],
       ["linguīs", 1, "abl. pl.", "noun-number", "<i>Linguīs</i> is several languages. One: <i>linguā</i>."]],
      ["preposition", "<i>Dē</i> stands right before its noun and the noun’s describing word: <i>dē linguā Latīnā</i>."],
      "Romans usually put the describing word after its noun: <i>dē linguā Latīnā</i>.",
      [{ say: "<i>Dē</i>, “about”, takes one case. Which case stands after it?", eliminates: "asked" },
       { say: "<i>Lingua</i> is feminine. Which “Latin” fits it, in the same case?" }],
      "<i>Dē</i> takes the ablative: <i>linguā</i>. “Latin” agrees with it, feminine ablative singular: <i>Latīnā</i>."),

    q(2, "the last day", "nom", [
      w("ultimus", "nom", "ultimus", "last, final", "last", "nom. sg.", { of: 1 }),
      w("diēs", "nom", "diēs", "day", "the day", "nom. sg.")],
      [["ultima", 0, "nom. sg.", "gender", "<i>Ultima</i> is feminine. <i>Diēs</i> is masculine: <i>ultimus</i>."],
       ["ultimum", 0, "nom. sg.", "gender", "<i>Ultimum</i> here would be neuter. <i>Diēs</i> is masculine: <i>ultimus</i>."],
       ["ultimī", 0, "nom. pl.", "noun-number", "<i>Ultimī diēs</i> would be “the last days”, several. One day: <i>ultimus</i>."]],
      null,
      "Romans usually put <i>ultimus</i> before its noun: <i>ultimus diēs</i>.",
      [{ say: "“The last day” is in the subject case. <i>Diēs</i> is masculine: which “last” fits it?", eliminates: "gender" },
       { say: "One day, or several?" }],
      "<i>Diēs</i> is masculine, though most words like it are feminine: <i>ultimus diēs</i>. One day: both singular."),

    q(3, "of the fierce horse", "gen", [
      w("equī", "gen", "equus", "horse", "of the horse", "gen. sg."),
      w("ferōcis", "gen", "ferōx", "fierce, savage", "fierce", "gen. sg.", { of: 0 })],
      [["ferōcī", 1, "dat. sg.", "whose", "<i>Ferōcī</i> is dative or ablative. “Of” is the genitive: <i>ferōcis</i>."],
       ["ferōcium", 1, "gen. pl.", "noun-number", "<i>Ferōcium</i> is for several. One horse: <i>ferōcis</i>."],
       ["equus", 0, "nom. sg.", "asked", "<i>Equus</i> is the subject form. “Of the horse” is the genitive: <i>equī</i>."]],
      null,
      "Romans usually put the describing word after its noun: <i>equī ferōcis</i>.",
      [{ say: "“Of the fierce horse”: which case says “of”?", eliminates: "asked" },
       { say: "<i>Equī</i> and <i>ferōx</i> go by two declensions. They agree, but need not rhyme." }],
      "Both are genitive singular: <i>equī</i> of the second declension, <i>ferōcis</i> of the third. They agree without rhyming."),

    q(4, "The teacher says that the girls are reading.", null, [
      w("Magister", "nom", "magister", "teacher", "the teacher", "nom. sg."),
      w("dīcit", "verb", "dīcō", "say, tell, speak", "says", "3rd sg. pres."),
      w("puellās", "acc", "puella", "girl", "that the girls", "acc. pl.", { stmt: 3 }),
      w("legere", "verb", "legō", "pick out, choose; read", "are reading", "infinitive", { stmt: 2, after: "." })],
      [["legunt", 3, "3rd pl. pres.", "infinitive", "<i>Legunt</i>, “they read”, has a person. After <i>dīcit</i>: the infinitive, <i>legere</i>."],
       ["puellae", 2, "nom. pl.", "asked", "<i>Puellae</i> is the subject form. An infinitive’s subject is accusative: <i>puellās</i>."],
       ["lēgisse", 3, "perf. infinitive", "tense", "<i>Lēgisse</i> is “have read”, before. “Are reading”, the same time: <i>legere</i>."]],
      null,
      "Romans often put the head verb before its statement: <i>Magister dīcit puellās legere</i>.",
      [{ say: "Look at the verb “are reading”: after “says that”, a verb with a person, or an infinitive?", eliminates: "infinitive" },
       { say: "“The girls” are the subject of the infinitive. Which case is that?" }],
      "Latin has no word for “that”: the subject goes into the accusative, <i>puellās</i>, and its verb is the infinitive, <i>legere</i>."),

    q(5, "The girls say that he is coming.", null, [
      w("Puellae", "nom", "puella", "girl", "the girls", "nom. pl."),
      w("dīcunt", "verb", "dīcō", "say, tell, speak", "(they) say", "3rd pl. pres."),
      w("eum", "acc", "is", "he, she, it", "that he", "acc. sg.", { stmt: 3 }),
      w("venīre", "verb", "veniō", "come", "is coming", "infinitive", { stmt: 2, after: "." })],
      [["sē", 2, "acc. pl.", "meaning", "<i>Sē</i> would be the girls themselves: “that they”. “He” is another person: <i>eum</i>.", "suī"],
       ["dīcit", 1, "3rd sg. pres.", "number", "<i>Dīcit</i> is for one. Several girls say it: <i>dīcunt</i>."],
       ["venit", 3, "3rd sg. pres.", "infinitive", "<i>Venit</i>, “he comes”, has a person. After <i>dīcunt</i>: the infinitive, <i>venīre</i>."]],
      null,
      "Romans often put the head verb before its statement: <i>Puellae dīcunt eum venīre</i>.",
      [{ say: "Look at the verb “say”: one girl, or several?", eliminates: "number" },
       { say: "“He” is not one of the girls. Is that <i>sē</i>, or <i>eum</i>?" }],
      "<i>Eum</i> is another person: “that he”. <i>Sē</i> would be the girls themselves, the subject of <i>dīcunt</i>."),

    q(6, "I think that the boys learn the Latin language.", null, [
      w("Putō", "verb", "putō", "think, suppose", "I think", "1st sg. pres."),
      w("puerōs", "acc", "puer", "boy", "that the boys", "acc. pl.", { stmt: 4 }),
      w("linguam", "acc", "lingua", "tongue; language", "the language", "acc. sg."),
      w("Latīnam", "acc", "Latīnus", "Latin", "Latin", "acc. sg.", { of: 2 }),
      w("discere", "verb", "discō", "learn", "learn", "infinitive", { stmt: 1, after: "." })],
      [["discunt", 4, "3rd pl. pres.", "infinitive", "<i>Discunt</i>, “they learn”, has a person. After <i>putō</i>: the infinitive, <i>discere</i>."],
       ["puerī", 1, "nom. pl.", "asked", "<i>Puerī</i> is the subject form. An infinitive’s subject is accusative: <i>puerōs</i>."],
       ["lingua", 2, "nom. sg.", "who-whom", "<i>Lingua</i> is the subject form. The language is learned, the object: <i>linguam</i>."]],
      ["describes", "<i>Latīnam</i> tells about <i>linguam</i>: keep the two side by side."],
      "Romans often put the head verb before its statement: <i>Putō puerōs linguam Latīnam discere</i>.",
      [{ say: "Look at the verb “learn”: after “I think that”, which form does Latin want?", eliminates: "infinitive" },
       { say: "Two accusatives: the subject of the infinitive first, then what the boys learn." }],
      "After <i>putō</i> the boys stand in the accusative, <i>puerōs</i>, with the infinitive <i>discere</i>. Its object is accusative too: <i>linguam</i>."),

    q(7, "The wise man says that faithful friends remain.", null, [
      w("Sapiēns", "nom", "sapiēns", "a wise man/woman, philosopher", "the wise man", "nom. sg."),
      w("ait", "verb", "ait", "he says, they say, assert", "says", "3rd sg. pres."),
      w("amīcōs", "acc", "amīcus", "friend", "that friends", "acc. pl.", { stmt: 4 }),
      w("fidēlēs", "acc", "fidēlis", "faithful, loyal", "faithful", "acc. pl.", { of: 2 }),
      w("manēre", "verb", "maneō", "remain, stay", "remain", "infinitive", { stmt: 2, after: "." })],
      [["amīcī", 2, "nom. pl.", "asked", "<i>Amīcī</i> is the subject form. An infinitive’s subject is accusative: <i>amīcōs</i>."],
       ["fidēlem", 3, "acc. sg.", "noun-number", "<i>Fidēlem</i> is for one friend. Several friends: <i>fidēlēs</i>."],
       ["manent", 4, "3rd pl. pres.", "infinitive", "<i>Manent</i>, “they remain”, has a person. After <i>ait</i>: the infinitive, <i>manēre</i>."]],
      ["describes", "<i>Fidēlēs</i> tells about <i>amīcōs</i>: keep the two side by side."],
      "Romans often put the head verb before its statement: <i>Sapiēns ait amīcōs fidēlēs manēre</i>.",
      [{ say: "Look at the verb “remain”: after <i>ait</i>, “says that”, a verb with a person, or an infinitive?", eliminates: "infinitive" },
       { say: "The friends are the subject of the infinitive. Which case, for them and for “faithful”?" }],
      "<i>Ait</i>, “says”, takes a statement: the friends in the accusative, <i>amīcōs fidēlēs</i>, with the infinitive <i>manēre</i>."),

    q(8, "The friend says that he opened the gate.", null, [
      w("Amīcus", "nom", "amīcus", "friend", "the friend", "nom. sg."),
      w("dīcit", "verb", "dīcō", "say, tell, speak", "says", "3rd sg. pres."),
      w("sē", "acc", "suī", "himself, herself, themselves", "that he", "acc. sg.", { stmt: 4 }),
      w("portam", "acc", "porta", "gate, entrance", "the gate", "acc. sg."),
      w("patefēcisse", "verb", "patefaciō", "make open, open", "opened", "perf. infinitive", { stmt: 2, after: "." })],
      [["patefacere", 4, "infinitive", "tense", "<i>Patefacere</i> is the same time: “is opening”. “Opened”, before: <i>patefēcisse</i>."],
       ["patefēcit", 4, "3rd sg. perf.", "infinitive", "<i>Patefēcit</i>, “he opened”, has a person. After <i>dīcit</i>: the infinitive, <i>patefēcisse</i>."],
       ["porta", 3, "nom. sg.", "who-whom", "<i>Porta</i> is the subject form. The gate is opened, the object: <i>portam</i>."]],
      null,
      "Romans often put the head verb before its statement: <i>Amīcus dīcit sē portam patefēcisse</i>.",
      [{ say: "Look at the verb “opened”: before the saying, or at the same time?", eliminates: "tense" },
       { say: "“He” is the friend himself, the subject of <i>dīcit</i>. Which little word says that?" }],
      "The opening came first: the perfect infinitive, <i>patefēcisse</i>. <i>Sē</i> is the friend himself, the subject of <i>dīcit</i>."),

    q(9, "The mother hopes that the daughter will come.", null, [
      w("Māter", "nom", "māter", "mother", "the mother", "nom. sg."),
      w("spērat", "verb", "spērō", "hope for, hope (that)", "hopes", "3rd sg. pres."),
      w("fīliam", "acc", "fīlia", "daughter", "that the daughter", "acc. sg.", { stmt: 3 })].concat(
      ie(3, "ventūram", "veniō", "come", "will come", "fut. infinitive", 2)),
      [["ventūrum", 3, "fut. infinitive", "gender", "<i>Ventūrum</i> is masculine or neuter. <i>Fīliam</i> is feminine: <i>ventūram</i>."],
       ["venīre", [3, 4], "infinitive", "tense", "<i>Venīre</i> is the same time: “is coming”. “Will come”, later: <i>ventūram esse</i>."],
       ["fīlia", 2, "nom. sg.", "asked", "<i>Fīlia</i> is the subject form. An infinitive’s subject is accusative: <i>fīliam</i>."]],
      ["order", "Here <i>ventūram</i> and <i>esse</i> stand side by side: one verb, “will come”."],
      "Romans often put the head verb before its statement: <i>Māter spērat fīliam ventūram esse</i>.",
      [{ say: "Look at the verb “will come”: at the same time as the hoping, or after it?", eliminates: "tense" },
       { say: "<i>Ventūr-</i> takes the ending of its subject. The daughter: masculine, or feminine?" }],
      "After the hoping: the future infinitive, two words. The first agrees with <i>fīliam</i>, feminine: <i>ventūram esse</i>."),

    q(10, "The boy announced that the soldiers were coming.", null, [
      w("Puer", "nom", "puer", "boy", "the boy", "nom. sg."),
      w("nūntiāvit", "verb", "nūntiō", "announce, report, relate", "announced", "3rd sg. perf."),
      w("mīlitēs", "acc", "mīles", "soldier", "that the soldiers", "acc. pl.", { stmt: 3 }),
      w("venīre", "verb", "veniō", "come", "were coming", "infinitive", { stmt: 2, after: "." })],
      [["veniēbant", 3, "3rd pl. impf.", "infinitive", "<i>Veniēbant</i>, “they were coming”, has a person. After <i>nūntiāvit</i>: the infinitive, <i>venīre</i>."],
       ["vēnisse", 3, "perf. infinitive", "tense", "<i>Vēnisse</i> is “had come”, before. “Were coming”, the same time: <i>venīre</i>."],
       ["mīlitem", 2, "acc. sg.", "noun-number", "<i>Mīlitem</i> is one soldier. Several: <i>mīlitēs</i>."]],
      null,
      "Romans often put the head verb before its statement: <i>Puer nūntiāvit mīlitēs venīre</i>.",
      [{ say: "Look at the verb “were coming”: at the same time as the announcing, or before it?", eliminates: "tense" },
       { say: "After “announced that”: a verb with a person, or an infinitive?" }],
      "At the same time as the announcing: the present infinitive, <i>venīre</i>. English says “were coming” because the head verb is past."),

    q(11, "The girl said that the brother had sent a gift.", null, [
      w("Puella", "nom", "puella", "girl", "the girl", "nom. sg."),
      w("dīxit", "verb", "dīcō", "say, tell, speak", "said", "3rd sg. perf."),
      w("frātrem", "acc", "frāter", "brother", "that the brother", "acc. sg.", { stmt: 4 }),
      w("dōnum", "acc", "dōnum", "gift, present", "a gift", "acc. sg."),
      w("mīsisse", "verb", "mittō", "send, let go", "had sent", "perf. infinitive", { stmt: 2, after: "." })],
      [["mittere", 4, "infinitive", "tense", "<i>Mittere</i> is the same time: “was sending”. “Had sent”, before: <i>mīsisse</i>, with <b>-isse</b>."],
       ["mīserat", 4, "3rd sg. plup.", "infinitive", "<i>Mīserat</i>, “he had sent”, has a person. After <i>dīxit</i>: the infinitive, <i>mīsisse</i>."],
       ["frāter", 2, "nom. sg.", "asked", "<i>Frāter</i> is the subject form. An infinitive’s subject is accusative: <i>frātrem</i>."]],
      null,
      "Romans often put the head verb before its statement: <i>Puella dīxit frātrem dōnum mīsisse</i>.",
      [{ say: "Look at the verb “had sent”: before the saying, or at the same time?", eliminates: "tense" },
       { say: "“The brother” is the subject of the infinitive. Which case is that?" }],
      "The sending came before the saying: the perfect infinitive, <i>mīsisse</i>. After a past head verb English says “had sent”."),

    q(12, "The father believed that the sons would remain.", null, [
      w("Pater", "nom", "pater", "father", "the father", "nom. sg."),
      w("crēdidit", "verb", "crēdō", "believe, trust", "believed", "3rd sg. perf."),
      w("fīliōs", "acc", "fīlius", "son", "that the sons", "acc. pl.", { stmt: 3 })].concat(
      ie(3, "mānsūrōs", "maneō", "remain, stay", "would remain", "fut. infinitive", 2)),
      [["mānsūrum", 3, "fut. infinitive", "number", "<i>Mānsūrum</i> is for one. Several sons: <i>mānsūrōs</i>."],
       ["mānsūrās", 3, "fut. infinitive", "gender", "<i>Mānsūrās</i> is feminine. <i>Fīliōs</i> is masculine: <i>mānsūrōs</i>."],
       ["manēre", [3, 4], "infinitive", "tense", "<i>Manēre</i> is the same time: “were remaining”. “Would remain”, later: <i>mānsūrōs esse</i>."]],
      ["order", "Here <i>mānsūrōs</i> and <i>esse</i> stand side by side: one verb, “would remain”."],
      "Romans often put the head verb before its statement: <i>Pater crēdidit fīliōs mānsūrōs esse</i>.",
      [{ say: "Look at the verb “would remain”: at the same time as the believing, or after it?", eliminates: "tense" },
       { say: "<i>Mānsūr-</i> agrees with its subject, the sons: one or several, masculine or feminine?" }],
      "“Would remain” comes after <i>crēdidit</i>: the future infinitive. It agrees with <i>fīliōs</i>, masculine plural: <i>mānsūrōs esse</i>."),

    q(13, "The girls know that they have been praised.", null, [
      w("Puellae", "nom", "puella", "girl", "the girls", "nom. pl."),
      w("sciunt", "verb", "sciō", "know", "(they) know", "3rd pl. pres."),
      w("sē", "acc", "suī", "himself, herself, themselves", "that they", "acc. pl.", { stmt: 3 })].concat(
      ie(3, "laudātās", "laudō", "praise", "have been praised", "perf. passive infinitive", 2)),
      [["laudātōs", 3, "perf. passive infinitive", "gender", "<i>Laudātōs</i> is masculine. <i>Sē</i> is the girls, feminine: <i>laudātās</i>."],
       ["laudātam", 3, "perf. passive infinitive", "number", "<i>Laudātam</i> is for one. <i>Sē</i> is several girls: <i>laudātās</i>."],
       ["laudāvisse", [3, 4], "perf. infinitive", "voice", "<i>Laudāvisse</i> is active: “have praised”. “Have been praised”: <i>laudātās esse</i>."]],
      ["order", "Here <i>laudātās</i> and <i>esse</i> stand side by side: one verb, “have been praised”."],
      "Romans often put the head verb before its statement: <i>Puellae sciunt sē laudātās esse</i>.",
      [{ say: "Look at the verb “have been praised”: do the girls praise, or are they praised?", eliminates: "voice" },
       { say: "<i>Sē</i> is the girls: several, and feminine. Which ending of <i>laudāt-</i> fits them?" }],
      "<i>Sē</i> is the girls themselves, so the participle is feminine plural: <i>laudātās esse</i>, “have been praised”.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["25l"] = {
    chapter: 25, grade: 8,
    method: [
      { title: "Find the head", text: "The verb with a person first: who says, thinks, knows or feels, and when." },
      { title: "No “that”", text: "Leave “that” out: its subject goes into the accusative, its verb into the infinitive." },
      { title: "Set the time", text: "Count from the head verb: the same time -re, before it -isse, after it -ūrum esse." }
    ],
    files: [{
      id: "c25-lat", n: 13, title: "Say It in Latin",
      blurb: "Read the English, build the Latin: the accusative and its infinitive.",
      briefing: [
        { mood: "wave", say: "Now the other way: a sentence in English, and Latin words to build it with. Some are traps." },
        { mood: "point", show: "recap", say: "My method: the verb with a person first. Then “that …”: Latin has no word for it." },
        { mood: "think", say: "“Says that the boy is coming”: <i>dīcit puerum venīre</i>. The boy in the accusative, his verb an infinitive." },
        { mood: "think", say: "Count the time from the head verb: “came” before it is <i>vēnisse</i>, “will come” after it <i>ventūrum esse</i>." },
        { mood: "search", say: "Let’s build some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "acc", text: "that the boy is coming: puerum venīre." },
        { k: "verb", text: "before the head verb: vēnisse. After it: ventūrum esse." },
        { k: "acc", text: "the head verb’s own subject: sē. Another person: eum." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
