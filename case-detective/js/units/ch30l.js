/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 30 (9th grade, Latin III), add-on "30l" (2.33).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["30l"] and has no other effect. The game loads it with the
 * files of chapter 30 (chapter 30's entry in js/courses.js names it in more) and adds its file after them.
 *
 * Strings named say / why / usual and the clue texts may contain the inline tags <b>, <i> and <u> only.
 * Everything else is plain text: the file title and blurb, recap items, the method, the translation, a word's
 * g, en and f, a decoy's t and f.
 *
 * Shape: the file has the shape of the files of CD_DATA (see the header of js/data.js). Its questions are of
 * type "sentence" with kind "translate" and to "la": the child reads the English (translation) and builds the
 * Latin from word tiles.
 *   words        the right Latin, word by word, in the usual order (each word is one tile)
 *   decoys       wrong tiles { t, w, f, k, say, lemma? }: a real form of the word w stands for (or of
 *                lemma), the form f, the slip k (mood, tense, person, number, voice, lookalike, asked,
 *                gender, who-whom, noun-number), say what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in an order the order rule
 *                does not accept (left out where every order is right)
 *   usual        how Romans would usually say it, where more orders are right
 * Each word has its dictionary meaning g (shown on a tap before the answer), its meaning in this sentence en
 * and its form f. A describing word and a genitive have of, the index of their noun in words: the order rule
 * keeps them beside it.
 *
 * The perfect and pluperfect subjunctive: a verb's form is "3rd sg. perf. subjunctive" or "1st pl. plup.
 * subjunctive". The perfect subjunctive has the long ī of the book: dubitāverīs.
 *
 * An indirect question: a question word (quis, quid, cūr, ubi, unde, quandō, quot) opens a clause that hangs
 * on a verb of asking, saying or knowing, and every word of the clause carries cl: true. The order rule keeps
 * the clause whole, with the question word as its first word. The clause's verb is a subjunctive, and its en
 * is the plain fact English says there:
 *   after a present, future or imperative main verb the present subjunctive tells the same time ("you (sg.)
 *   are doing") and the perfect subjunctive an earlier time ("came");
 *   after a past main verb the imperfect subjunctive tells the same time ("was reading") and the pluperfect
 *   subjunctive an earlier time ("had gone away").
 * A question asked straight out keeps the indicative (Ubi cēterī sunt?): one stands among the others, so
 * the child tells the two apart.
 * Words: chapters 1 to 30 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter. Forms: the tenses met so far and the four subjunctive tenses of chapters 28 to 30.
 *
 * CD_MORE["30l"] = {
 *   chapter: 30, grade: 9,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c30-lat  Say It in Latin: read the English as in the homework and build the Latin from word
 *              tiles; three phrases (cōnsilium rīdiculum; sine magnō honōre; cēterōrum discipulōrum), then
 *              twelve sentences: the indirect question after a present verb with the present subjunctive
 *              (quid faciās, ubi sīs, unde veniāmus, quot amīcōs habeam) and with the perfect (quis vēnerit,
 *              cūr dubitāverīs), after a past verb with the imperfect (quid puer legeret, quandō
 *              venīrēs) and with the pluperfect (cūr discessissent, ubi fuissēmus); a question asked
 *              straight out with the indicative (Ubi cēterī sunt?); and the future passive of a new verb
 *              (Mox fūr comprehendētur).
 *   ]
 * }
 */
(function (root) {
  "use strict";

  var LA_PROMPT = "Say it in Latin. Tap the words in order.";
  var QUIS_G = "who? what?";

  /** a word: form, job (case key, "pred", "verb" or null), headword, dictionary meaning, meaning here, form */
  function w(form, job, lemma, g, en, f, extra) {
    var o = { w: form, r: job, lemma: lemma, g: g, en: en, f: f };
    if (extra) { for (var k in extra) { o[k] = extra[k]; } }
    return o;
  }
  /** a question: number, the English, its case (a phrase) or null, words, decoys [[t, w, f, k, say, lemma?]],
      order [k, say] or null, usual, clues, why */
  function q(n, english, cs, words, decoys, order, usual, clues, why) {
    var o = { id: "c30-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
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
    q(1, "a ridiculous plan", "nom", [
      w("cōnsilium", "nom", "cōnsilium", "plan, advice", "a plan", "nom. sg."),
      w("rīdiculum", "nom", "rīdiculus", "laughable, ridiculous", "ridiculous", "nom. sg.", { of: 0 })],
      [["rīdiculus", 1, "nom. sg.", "gender", "<i>Rīdiculus</i> is masculine. <i>Cōnsilium</i> is neuter, so <i>rīdiculum</i>."],
       ["cōnsilia", 0, "nom. pl.", "noun-number", "<i>Cōnsilia</i> is several plans. One plan: <i>cōnsilium</i>."],
       ["cōnsiliī", 0, "gen. sg.", "asked", "<i>Cōnsiliī</i> is “of the plan”. Here the plan itself is named: <i>cōnsilium</i>."]],
      null,
      "Romans usually put the describing word after its noun: <i>cōnsilium rīdiculum</i>.",
      [{ say: "The plan itself is named: the nominative. Which ending has it?", eliminates: "asked" },
       { say: "<i>Cōnsilium</i> is a neuter. Which describing word fits: <b>-us</b>, or <b>-um</b>?" }],
      "<i>Cōnsilium</i> is a neuter of the second declension. Its describing word agrees: <i>rīdiculum</i>."),

    q(2, "without great honor", "abl", [
      w("sine", null, "sine", "without", "without", "preposition"),
      w("magnō", "abl", "magnus", "large, great; important", "great", "abl. sg.", { of: 2 }),
      w("honōre", "abl", "honor", "honor, esteem; public office", "honor", "abl. sg.")],
      [["honōrem", 2, "acc. sg.", "asked", "<i>Honōrem</i> is the accusative. <i>Sine</i> takes the ablative: <i>honōre</i>."],
       ["magnā", 1, "abl. sg.", "gender", "<i>Magnā</i> is feminine. <i>Honor</i> is masculine, so <i>magnō</i>."],
       ["honōribus", 2, "abl. pl.", "noun-number", "<i>Honōribus</i> is several honors. One honor: <i>honōre</i>."]],
      ["preposition", "<i>Sine</i> stands before its phrase: <i>sine magnō honōre</i>."],
      "Romans usually put <i>magnus</i> before its noun: <i>sine magnō honōre</i>.",
      [{ say: "<i>Sine</i> means “without”. Which case stands after it?", eliminates: "asked" },
       { say: "<i>Honor</i>, <i>honōris</i> is masculine. Which form of <i>magnus</i> agrees?" }],
      "<i>Sine</i> takes the ablative. <i>Honor</i> is a masculine of the third declension: <i>honōre</i>, and <i>magnō</i> agrees."),

    q(3, "of the other students", "gen", [
      w("cēterōrum", "gen", "cēterī", "the remaining, the rest", "the other", "gen. pl.", { of: 1 }),
      w("discipulōrum", "gen", "discipulus", "learner, pupil, student", "of the students", "gen. pl.")],
      [["cēterārum", 0, "gen. pl.", "gender", "<i>Cēterārum</i> is feminine. With <i>discipulōrum</i> stands <i>cēterōrum</i>."],
       ["discipulīs", 1, "dat. pl.", "asked", "<i>Discipulīs</i> is “to the students”. “Of” says whose, the genitive: <i>discipulōrum</i>."],
       ["cēterī", 0, "nom. pl.", "asked", "<i>Cēterī</i> is the subject case. With <i>discipulōrum</i> stands a genitive: <i>cēterōrum</i>."]],
      null,
      "Romans usually put <i>cēterī</i> before its noun: <i>cēterōrum discipulōrum</i>.",
      [{ say: "“Of” says whose: which case? Look at the endings <b>-ōrum</b> and <b>-īs</b>.", eliminates: "asked" },
       { say: "<i>Discipulōrum</i> is masculine here. Which form of <i>cēterī</i> agrees?" }],
      "“Of the students” is the genitive plural: <i>discipulōrum</i>. <i>Cēterī</i> agrees with it: <i>cēterōrum</i>."),

    q(4, "I ask what you (sg.) are doing.", null, [
      w("Rogō", "verb", "rogō", "ask", "I ask", "1st sg. pres."),
      w("quid", "acc", "quis", QUIS_G, "what", "acc. sg.", { cl: true }),
      w("faciās", "verb", "faciō", "make, do", "you (sg.) are doing", "2nd sg. pres. subjunctive", { cl: true, after: "." })],
      [["facis", 2, "2nd sg. pres.", "mood", "<i>Facis</i> is the indicative. A question that hangs on <i>rogō</i> has <i>faciās</i>."],
       ["facerēs", 2, "2nd sg. impf. subjunctive", "tense", "<i>Facerēs</i> follows a past verb. <i>Rogō</i> is a present: <i>faciās</i>."],
       ["faciat", 2, "3rd sg. pres. subjunctive", "person", "<i>Faciat</i> has <b>-t</b>: he / she / it. “You (sg.)” has <b>-s</b>: <i>faciās</i>."]],
      ["order", "<i>Quid</i> opens its clause, and the clause stays whole: <i>quid faciās</i>."],
      "Romans usually put the question after the verb of asking: <i>Rogō quid faciās.</i>",
      [{ say: "The question hangs on the verb <i>rogō</i>. Which mood has its own verb?", eliminates: "mood" },
       { say: "<i>Rogō</i> is a present. Which subjunctive tells the same time?" }],
      "An indirect question has the subjunctive. After the present <i>rogō</i>, for the same time, the present: <i>faciās</i>."),

    q(5, "Tell (sg.) me where you (sg.) are.", null, [
      w("Dīc", "verb", "dīcō", "say, tell, speak; name, call", "tell (sg.)", "imperative sg."),
      w("mihi", "dat", "ego", "I", "me", "dat. sg."),
      w("ubi", null, "ubi", "where, when", "where", "adverb", { cl: true }),
      w("sīs", "verb", "sum", "be", "you (sg.) are", "2nd sg. pres. subjunctive", { cl: true, after: "." })],
      [["es", 3, "2nd sg. pres.", "mood", "<i>Es</i> is the indicative. A question that hangs on <i>dīc</i> has <i>sīs</i>."],
       ["essēs", 3, "2nd sg. impf. subjunctive", "tense", "<i>Essēs</i> follows a past verb. <i>Dīc</i> is an order given now: <i>sīs</i>."],
       ["sit", 3, "3rd sg. pres. subjunctive", "person", "<i>Sit</i> has <b>-t</b>: he / she / it. “You (sg.)” has <b>-s</b>: <i>sīs</i>."]],
      ["order", "<i>Ubi</i> opens its clause, and the clause stays whole: <i>ubi sīs</i>."],
      "Romans usually put the question after the verb it hangs on: <i>Dīc mihi ubi sīs.</i>",
      [{ say: "The question hangs on the verb <i>dīc</i>. Which form of <i>sum</i> fits?", eliminates: "mood" },
       { say: "Who is asked: “you (sg.)”, or someone else? Which ending fits?" }],
      "<i>Sum</i> has the present subjunctive <i>sim</i>, <i>sīs</i>, <i>sit</i>. A question that hangs on an order given now takes it."),

    q(6, "Where are the others?", null, [
      w("Ubi", null, "ubi", "where, when", "where", "adverb"),
      w("cēterī", "nom", "cēterī", "the remaining, the rest", "the others", "nom. pl."),
      w("sunt", "verb", "sum", "be", "(they) are", "3rd pl. pres.", { after: "?" })],
      [["sint", 2, "3rd pl. pres. subjunctive", "mood", "<i>Sint</i> is for a question that hangs on another verb. This one stands alone: <i>sunt</i>."],
       ["est", 2, "3rd sg. pres.", "number", "<i>Est</i> is for one. “The others” are several: <i>sunt</i>."],
       ["cēterōs", 1, "acc. pl.", "who-whom", "<i>Cēterōs</i> is the object case. With <i>sunt</i> the others are the subject: <i>cēterī</i>."]],
      ["order", "<i>Ubi</i> opens the question: <i>Ubi cēterī sunt?</i>"],
      "Romans put the question word first and usually the verb last: <i>Ubi cēterī sunt?</i>",
      [{ say: "The question stands alone, with no verb of asking. Which mood?", eliminates: "mood" },
       { say: "“The others” are several. Which form of <i>sum</i> fits?" }],
      "A question asked straight out has the indicative: <i>sunt</i>. Only a question that hangs on another verb has the subjunctive."),

    q(7, "The friend asks where we are coming from.", null, [
      w("Amīcus", "nom", "amīcus", "friend", "the friend", "nom. sg."),
      w("rogat", "verb", "rogō", "ask", "asks", "3rd sg. pres."),
      w("unde", null, "unde", "from what or which place", "where … from", "adverb", { cl: true }),
      w("veniāmus", "verb", "veniō", "come", "we are coming", "1st pl. pres. subjunctive", { cl: true, after: "." })],
      [["venīmus", 3, "1st pl. pres.", "mood", "<i>Venīmus</i> is the indicative. An indirect question has the subjunctive: <i>veniāmus</i>."],
       ["venīrēmus", 3, "1st pl. impf. subjunctive", "tense", "<i>Venīrēmus</i> follows a past verb. <i>Rogat</i> is a present: <i>veniāmus</i>."],
       ["ubi", 2, "adverb", "lookalike", "<i>Ubi</i> asks “where”. “Where … from” is <i>unde</i>.", "ubi"]],
      ["order", "<i>Unde</i> opens its clause, and the clause stays whole: <i>unde veniāmus</i>."],
      "Romans usually put the question after the verb of asking: <i>Amīcus rogat unde veniāmus.</i>",
      [{ say: "<i>Rogat</i> is a present verb. Which subjunctive tells the same time?", eliminates: "tense" },
       { say: "“Where … from”: the place a journey starts. <i>Ubi</i>, or <i>unde</i>?" }],
      "<i>Unde</i> asks “from what place”. After the present <i>rogat</i> the question has the present subjunctive: <i>veniāmus</i>."),

    q(8, "The father asks how many friends I have.", null, [
      w("Pater", "nom", "pater", "father", "the father", "nom. sg."),
      w("rogat", "verb", "rogō", "ask", "asks", "3rd sg. pres."),
      w("quot", "acc", "quot", "how many, as many as", "how many", "acc. pl.", { of: 3, cl: true }),
      w("amīcōs", "acc", "amīcus", "friend", "friends", "acc. pl.", { cl: true }),
      w("habeam", "verb", "habeō", "have, hold", "I have", "1st sg. pres. subjunctive", { cl: true, after: "." })],
      [["habeō", 4, "1st sg. pres.", "mood", "<i>Habeō</i> is the indicative. An indirect question has the subjunctive: <i>habeam</i>."],
       ["habērem", 4, "1st sg. impf. subjunctive", "tense", "<i>Habērem</i> follows a past verb. <i>Rogat</i> is a present: <i>habeam</i>."],
       ["amīcī", 3, "nom. pl.", "who-whom", "<i>Amīcī</i> is the subject case. The friends are what I have, the object: <i>amīcōs</i>."]],
      ["order", "<i>Quot</i> opens its clause and stands right before <i>amīcōs</i>: <i>quot amīcōs habeam</i>."],
      "Romans usually put the question after the verb of asking: <i>Pater rogat quot amīcōs habeam.</i>",
      [{ say: "<i>Rogat</i> is a present verb. Which subjunctive tells the same time?", eliminates: "tense" },
       { say: "The friends are what I have. Which case is the object?" }],
      "<i>Quot</i> never changes its form. After the present <i>rogat</i> the question has the present subjunctive: <i>habeam</i>."),

    q(9, "I know who came.", null, [
      w("Sciō", "verb", "sciō", "know", "I know", "1st sg. pres."),
      w("quis", "nom", "quis", QUIS_G, "who", "nom. sg.", { cl: true }),
      w("vēnerit", "verb", "veniō", "come", "came", "3rd sg. perf. subjunctive", { cl: true, after: "." })],
      [["vēnit", 2, "3rd sg. perf.", "mood", "<i>Vēnit</i> is the indicative. A question that hangs on <i>sciō</i> has <i>vēnerit</i>."],
       ["veniat", 2, "3rd sg. pres. subjunctive", "tense", "<i>Veniat</i> is “is coming”. “Came” is earlier: the perfect, <i>vēnerit</i>."],
       ["vēnisset", 2, "3rd sg. plup. subjunctive", "tense", "<i>Vēnisset</i> follows a past verb. After the present <i>sciō</i>: <i>vēnerit</i>."],
       ["quem", 1, "acc. sg.", "who-whom", "<i>Quem</i> is “whom”, the object. The one who came is the subject: <i>quis</i>."]],
      ["order", "<i>Quis</i> opens its clause, and the clause stays whole: <i>quis vēnerit</i>."],
      "Romans usually put the question after the verb it hangs on: <i>Sciō quis vēnerit.</i>",
      [{ say: "<i>Sciō</i> is a present verb, and “came” is earlier. Which subjunctive?", eliminates: "tense" },
       { say: "A question that hangs on <i>sciō</i>: indicative, or subjunctive?" }],
      "After a present verb the perfect subjunctive tells an earlier time: the perfect <i>vēn-</i> with <b>-erit</b>, <i>vēnerit</i>."),

    q(10, "I do not understand why you (sg.) hesitated.", null, [
      w("Nōn", null, "nōn", "not", "not", "adverb"),
      w("comprehendō", "verb", "comprehendō", "grasp, arrest; understand", "I understand", "1st sg. pres."),
      w("cūr", null, "cūr", "why", "why", "adverb", { cl: true }),
      w("dubitāverīs", "verb", "dubitō", "doubt, hesitate", "you (sg.) hesitated", "2nd sg. perf. subjunctive", { cl: true, after: "." })],
      [["dubitāvistī", 3, "2nd sg. perf.", "mood", "<i>Dubitāvistī</i> is the indicative. After <i>cūr</i> here: <i>dubitāverīs</i>."],
       ["dubitēs", 3, "2nd sg. pres. subjunctive", "tense", "<i>Dubitēs</i> tells of now. “Hesitated” is earlier: <i>dubitāverīs</i>."],
       ["dubitāverit", 3, "3rd sg. perf. subjunctive", "person", "<i>Dubitāverit</i> has <b>-t</b>: he / she / it. “You (sg.)” has <b>-s</b>."]],
      ["order", "<i>Nōn</i> stands right before <i>comprehendō</i>, and <i>cūr</i> opens its clause."],
      "Romans usually put the question after the verb it hangs on: <i>Nōn comprehendō cūr dubitāverīs.</i>",
      [{ say: "<i>Comprehendō</i> is a present. “Hesitated” is earlier. Which subjunctive?", eliminates: "tense" },
       { say: "Who hesitated: “you (sg.)”, or someone else? Which ending fits?" }],
      "After a present verb the perfect subjunctive tells an earlier time: <i>dubitāv-</i> with <b>-erīs</b>, <i>dubitāverīs</i>."),

    q(11, "The teacher asked what the boy was reading.", null, [
      w("Magister", "nom", "magister", "teacher", "the teacher", "nom. sg."),
      w("rogāvit", "verb", "rogō", "ask", "asked", "3rd sg. perf."),
      w("quid", "acc", "quis", QUIS_G, "what", "acc. sg.", { cl: true }),
      w("puer", "nom", "puer", "boy", "the boy", "nom. sg.", { cl: true }),
      w("legeret", "verb", "legō", "pick out, choose; read", "was reading", "3rd sg. impf. subjunctive", { cl: true, after: "." })],
      [["legēbat", 4, "3rd sg. impf.", "mood", "<i>Legēbat</i> is the indicative. An indirect question has the subjunctive: <i>legeret</i>."],
       ["legat", 4, "3rd sg. pres. subjunctive", "tense", "<i>Legat</i> follows a present verb. <i>Rogāvit</i> is past: <i>legeret</i>."],
       ["legerent", 4, "3rd pl. impf. subjunctive", "number", "<i>Legerent</i> is for several. One boy: <b>-t</b>, <i>legeret</i>."]],
      ["order", "<i>Quid</i> opens its clause, and the clause stays whole: <i>quid puer legeret</i>."],
      "Romans usually put the question after the verb of asking: <i>Magister rogāvit quid puer legeret.</i>",
      [{ say: "The verb <i>rogāvit</i> is past. Which subjunctive tells the same time?", eliminates: "tense" },
       { say: "The imperfect subjunctive is the infinitive with a person: <i>legere</i> and what?" }],
      "After the past <i>rogāvit</i> the question has the imperfect subjunctive for the same time: <i>legere</i> + <b>-t</b>, <i>legeret</i>."),

    q(12, "I heard why they had gone away.", null, [
      w("Audīvī", "verb", "audiō", "hear, listen to", "I heard", "1st sg. perf."),
      w("cūr", null, "cūr", "why", "why", "adverb", { cl: true }),
      w("discessissent", "verb", "discēdō", "go away, depart", "they had gone away", "3rd pl. plup. subjunctive", { cl: true, after: "." })],
      [["discesserant", 2, "3rd pl. plup.", "mood", "<i>Discesserant</i> is the indicative. After <i>cūr</i> here: <i>discessissent</i>."],
       ["discēderent", 2, "3rd pl. impf. subjunctive", "tense", "<i>Discēderent</i> tells the same time. “Had gone away” is earlier: <i>discessissent</i>."],
       ["discessisset", 2, "3rd sg. plup. subjunctive", "number", "<i>Discessisset</i> is for one. “They” has <b>-nt</b>: <i>discessissent</i>."]],
      ["order", "<i>Cūr</i> opens its clause, and the clause stays whole: <i>cūr discessissent</i>."],
      "Romans usually put the question after the verb it hangs on: <i>Audīvī cūr discessissent.</i>",
      [{ say: "The main verb <i>audīvī</i> is past. “Had gone away” is earlier still.", eliminates: "tense" },
       { say: "A question that hangs on <i>audīvī</i>: indicative, or subjunctive?" }],
      "After a past verb the pluperfect subjunctive tells an earlier time: <i>discess-</i> with <b>-issent</b>, <i>discessissent</i>."),

    q(13, "They asked when you (sg.) were coming.", null, [
      w("Rogāvērunt", "verb", "rogō", "ask", "they asked", "3rd pl. perf."),
      w("quandō", null, "quandō", "when", "when", "adverb", { cl: true }),
      w("venīrēs", "verb", "veniō", "come", "you (sg.) were coming", "2nd sg. impf. subjunctive", { cl: true, after: "." })],
      [["veniēbās", 2, "2nd sg. impf.", "mood", "<i>Veniēbās</i> is the indicative. An indirect question has the subjunctive: <i>venīrēs</i>."],
       ["veniās", 2, "2nd sg. pres. subjunctive", "tense", "<i>Veniās</i> follows a present verb. <i>Rogāvērunt</i> is past: <i>venīrēs</i>."],
       ["vēnissēs", 2, "2nd sg. plup. subjunctive", "tense", "<i>Vēnissēs</i> is “had come”, earlier. “Were coming”: <i>venīrēs</i>."]],
      ["order", "<i>Quandō</i> opens its clause, and the clause stays whole: <i>quandō venīrēs</i>."],
      "Romans usually put the question after the verb of asking: <i>Rogāvērunt quandō venīrēs.</i>",
      [{ say: "<i>Rogāvērunt</i> ends in <b>-ērunt</b>: past. “Were coming” tells the same time.", eliminates: "tense" },
       { say: "The imperfect subjunctive is the infinitive with a person: <i>venīre</i> and what?" }],
      "After the past <i>rogāvērunt</i> the imperfect subjunctive tells the same time: <i>venīre</i> + <b>-s</b>, <i>venīrēs</i>."),

    q(14, "The mother asked where we had been.", null, [
      w("Māter", "nom", "māter", "mother", "the mother", "nom. sg."),
      w("rogāvit", "verb", "rogō", "ask", "asked", "3rd sg. perf."),
      w("ubi", null, "ubi", "where, when", "where", "adverb", { cl: true }),
      w("fuissēmus", "verb", "sum", "be", "we had been", "1st pl. plup. subjunctive", { cl: true, after: "." })],
      [["fuerāmus", 3, "1st pl. plup.", "mood", "<i>Fuerāmus</i> is the indicative. An indirect question has the subjunctive: <i>fuissēmus</i>."],
       ["essēmus", 3, "1st pl. impf. subjunctive", "tense", "<i>Essēmus</i> is “we were”, the same time. “Had been” is earlier: <i>fuissēmus</i>."],
       ["fuissent", 3, "3rd pl. plup. subjunctive", "person", "<i>Fuissent</i> is for “they”. “We” has <b>-mus</b>: <i>fuissēmus</i>."]],
      ["order", "<i>Ubi</i> opens its clause, and the clause stays whole: <i>ubi fuissēmus</i>."],
      "Romans usually put the question after the verb of asking: <i>Māter rogāvit ubi fuissēmus.</i>",
      [{ say: "The main verb <i>rogāvit</i> is past. “Had been” is earlier still.", eliminates: "tense" },
       { say: "The pluperfect subjunctive of <i>sum</i> is built on <i>fu-</i>. Which ending says “we”?" }],
      "<i>Sum</i> builds its pluperfect subjunctive on <i>fu-</i>: <i>fuissēmus</i>. After a past verb it tells an earlier time."),

    q(15, "Soon the thief will be arrested.", null, [
      w("Mox", null, "mox", "soon", "soon", "adverb"),
      w("fūr", "nom", "fūr", "thief", "the thief", "nom. sg."),
      w("comprehendētur", "verb", "comprehendō", "grasp, arrest; understand", "will be arrested", "3rd sg. fut. passive", { after: "." })],
      [["comprehenditur", 2, "3rd sg. pres. passive", "tense", "<i>Comprehenditur</i> tells of now. “Will be” is the future, with <b>-ē-</b>."],
       ["comprehendet", 2, "3rd sg. fut.", "voice", "<i>Comprehendet</i> is active: will arrest. “Will be arrested” has <b>-tur</b>."],
       ["fūrem", 1, "acc. sg.", "who-whom", "<i>Fūrem</i> is the object case. With a passive verb the thief is the subject: <i>fūr</i>."]],
      null,
      "Romans usually put the verb last: <i>Mox fūr comprehendētur.</i>",
      [{ say: "“Will be arrested”: the thief does nothing. Which ending is passive?", eliminates: "voice" },
       { say: "“Will” is the future. In the third conjugation its sign is <b>-ē-</b>." }],
      "The future passive of the third conjugation: <i>comprehend-</i>, <b>-ē-</b>, <b>-tur</b>. <i>Mox</i> tells when.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["30l"] = {
    chapter: 30, grade: 9,
    method: [
      { title: "Find both verbs", text: "The verb of asking or knowing, and the verb of the question that hangs on it." },
      { title: "Subjunctive", text: "A question that hangs on another verb has the subjunctive: quid faciās, not quid facis." },
      { title: "Which tense?", text: "Present verb: faciās, or fēcerīs for earlier. Past verb: facerēs, or fēcissēs for earlier." }
    ],
    files: [{
      id: "c30-lat", n: 15, title: "Say It in Latin",
      blurb: "Read the English, build the Latin: “I ask what you (sg.) are doing”.",
      briefing: [
        { mood: "wave", say: "Now the other way: a sentence in English, and Latin words to build it with. Some are traps." },
        { mood: "point", show: "recap", say: "My method: find both verbs. A question that hangs on a verb of asking or knowing has the subjunctive: <i>quid faciās</i>." },
        { mood: "think", say: "After a present verb: <i>faciās</i> for the same time, <i>fēcerīs</i> for an earlier one. After a past verb: <i>facerēs</i> and <i>fēcissēs</i>." },
        { mood: "think", say: "A question asked straight out keeps the indicative: <i>Quid facis?</i>" },
        { mood: "search", say: "Let’s build some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "what you (sg.) are doing: quid faciās." },
        { k: "verb", text: "who came: quis vēnerit." },
        { k: "verb", text: "what the boy was reading: quid legeret." },
        { k: "verb", text: "where we had been: ubi fuissēmus." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
