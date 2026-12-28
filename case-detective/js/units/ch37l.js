/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 37 (9th grade, Latin III), add-on "37l" (2.40).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["37l"] and has no other effect. The game loads it with the
 * files of chapter 37 (chapter 37's entry in js/courses.js names it in more) and adds its file after them.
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
 *                lemma), the form f, the slip k (mood, tense, person, number, describes, meaning, asked,
 *                gender, who-whom, whose, noun-number, command, voice, lookalike), say what the Inspector says
 *                when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in an order the order rule
 *                does not accept (left out where every order is right)
 *   usual        how Romans would usually say it, where more orders are right
 * Each word has its dictionary meaning g (shown on a tap before the answer), its meaning in this sentence en
 * and its form f. A describing word and a genitive have of, the index of their noun in words: the order rule
 * keeps them beside it.
 *
 * Places and times without a preposition: English has "to", "in", "at", "from" or "for", Latin the case alone. The names of
 * cities, domus, rūs and humus have an accusative for to where (Rōmam), a locative for where (Rōmae, domī, rūrī, humī; job
 * "loc", form "locative") and an ablative for from where (Rōmā). A time word in the accusative says how long (duōs annōs), in the
 * ablative when (tertiā hōrā). The slip k "asked" is the wrong one of these cases, and the wrong case beside licet (a
 * dative: discipulīs abīre licet) and idōneus (a dative, too).
 *
 * CD_MORE["37l"] = {
 *   chapter: 37, grade: 9,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c37-lat  Say It in Latin: read the English as in the homework and build the Latin from word tiles; three
 *              phrases (iter longum; domūs nostrae; cum amīcīs absentibus), then twelve sentences.
 *   ]
 * }
 *
 * Words: chapters 1 to 37 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter. Forms: the tenses met so far and the four subjunctive tenses of chapters 28 to 30.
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
    var o = { id: "c37-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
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
    q(1, "a short journey", "nom", [
      w("iter", "nom", "iter", "road, route, journey", "journey", "nom. sg."),
      w("breve", "nom", "brevis", "short, small, brief", "short", "nom. sg.", { of: 0 })],
      [["brevis", 1, "nom. sg.", "gender", "<i>Brevis</i> is masculine or feminine. <i>Iter</i> is neuter: <i>breve</i>."],
       ["itineris", 0, "gen. sg.", "asked", "<i>Itineris</i> is “of the journey”. The nominative is short: <i>iter</i>."],
       ["itinera", 0, "nom. pl.", "noun-number", "<i>Itinera</i> is several journeys. One: <i>iter</i>."]],
      null,
      "Romans often put <i>brevis</i> after its noun: <i>iter breve</i>.",
      [{ say: "The nominative is asked. Which form stands in the word list?", eliminates: "asked" },
       { say: "<i>Iter, itineris</i>: what is its gender?" }],
      "<i>Iter, itineris</i> is neuter, though it ends in <b>-er</b> as <i>pater</i> does. So “short” is <i>breve</i>."),

    q(2, "of our house", "gen", [
      w("domūs", "gen", "domus", "home, house", "of the house", "gen. sg."),
      w("nostrae", "gen", "noster", "our, ours", "our", "gen. sg.", { of: 0 })],
      [["domuī", 0, "dat. sg.", "asked", "<i>Domuī</i> is “to the house”. “Of” is a genitive: <i>domūs</i>."],
       ["nostrī", 1, "gen. sg.", "gender", "<i>Nostrī</i> is masculine or neuter. <i>Domus</i> is feminine: <i>nostrae</i>."],
       ["domuum", 0, "gen. pl.", "noun-number", "<i>Domuum</i> is “of the houses”. One house: <i>domūs</i>."]],
      null,
      "Romans often put <i>noster</i> after its noun: <i>domūs nostrae</i>.",
      [{ say: "“Of” is a genitive. How does it end in the fourth declension?", eliminates: "asked" },
       { say: "Most nouns like <i>domus</i> are masculine. Is this one, too?" }],
      "<i>Domus</i> is feminine and has endings of the fourth declension: <i>domūs</i>. “Our” agrees with it: <i>nostrae</i>."),

    q(3, "with the absent friends", "abl", [
      w("cum", null, "cum", "with", "with", "preposition"),
      w("amīcīs", "abl", "amīcus", "friend", "friends", "abl. pl."),
      w("absentibus", "abl", "absēns", "absent, away", "absent", "abl. pl.", { of: 1 })],
      [["amīcōs", 1, "acc. pl.", "asked", "<i>Amīcōs</i> is an accusative. “With” is <i>cum</i> and an ablative: <i>amīcīs</i>."],
       ["amīcō", 1, "abl. sg.", "noun-number", "<i>Amīcō</i> is one friend. Several friends: <i>amīcīs</i>."],
       ["absentēs", 2, "acc. pl.", "describes", "<i>Absentēs</i> does not agree here. Beside <i>amīcīs</i> it is <i>absentibus</i>."]],
      ["order", "<i>Cum</i> stands first, <i>absentibus</i> beside its noun: <i>cum amīcīs absentibus</i>."],
      "Romans often put <i>absēns</i> after its noun: <i>cum amīcīs absentibus</i>.",
      [{ say: "“With” somebody: which case stands beside <i>cum</i>?", eliminates: "asked" },
       { say: "<i>Absēns, absentis</i> is of the third declension. How does its ablative plural end?" }],
      "<i>Absēns, absentis</i> goes like a present participle. It agrees with <i>amīcīs</i>, but it ends in <b>-ibus</b>."),

    q(4, "I was going to Rome.", null, [
      w("Rōmam", "acc", "Rōma", "Rome", "to Rome", "acc. sg."),
      w("ībam", "verb", "eō", "go", "I was going", "1st sg. impf.", { after: "." })],
      [["Rōmae", 0, "locative", "asked", "<i>Rōmae</i> is “in Rome”. “To Rome” is an accusative: <i>Rōmam</i>."],
       ["ībō", 1, "1st sg. fut.", "tense", "<i>Ībō</i> is “I will go”. The past has the sign <b>-bā-</b>: <i>ībam</i>."],
       ["ībāmus", 1, "1st pl. impf.", "number", "<i>Ībāmus</i> is “we were going”. One person: <i>ībam</i>."]],
      null,
      "Romans usually put the verb last: <i>Rōmam ībam</i>.",
      [{ say: "Look at the verb. “Was going”: before, or later?", eliminates: "tense" },
       { say: "“To Rome” needs no word for “to”. Which case says it?" }],
      "<i>Rōmam</i> alone is “to Rome”: the name of a city takes no <i>ad</i>. <i>Ībam</i> is the imperfect, “was going”."),

    q(5, "The girls are at home.", null, [
      w("Puellae", "nom", "puella", "girl", "the girls", "nom. pl."),
      w("domī", "loc", "domus", "home, house", "at home", "locative"),
      w("sunt", "verb", "sum", "be", "(they) are", "3rd pl. pres.", { after: "." })],
      [["domum", 1, "acc. sg.", "asked", "<i>Domum</i> is “home”, to where. “At home” is the locative: <i>domī</i>."],
       ["erant", 2, "3rd pl. impf.", "tense", "<i>Erant</i> is “were”. “Are” is <i>sunt</i>."],
       ["puella", 0, "nom. sg.", "noun-number", "<i>Puella</i> is one girl. Several girls: <i>puellae</i>."]],
      null,
      "Romans usually put the verb last: <i>Puellae domī sunt</i>.",
      [{ say: "Look at the verb. “Are at home”: a place where, or to where?", eliminates: "asked" },
       { say: "“Are”: now, or before?" }],
      "<i>Domus</i> has a locative: <i>domī</i>, “at home”. It needs no <i>in</i>."),

    q(6, "Return home, students!", null, [
      w("Redīte", "verb", "redeō", "go back, return", "return", "imperative pl."),
      w("domum", "acc", "domus", "home, house", "home", "acc. sg.", { after: "," }),
      w("discipulī", "voc", "discipulus", "learner, student", "students", "voc. pl.", { after: "!" })],
      [["redī", 0, "imperative sg.", "command", "<i>Redī</i> is said to one student. To several: <i>redīte</i>."],
       ["redīre", 0, "infinitive", "infinitive", "<i>Redīre</i> is “to return”. The order to several is <i>redīte</i>."],
       ["domī", 1, "locative", "asked", "<i>Domī</i> is “at home”. “Return home” says to where: <i>domum</i>."]],
      ["order", "Keep <i>redīte domum</i> together. The students stand before it or after it."],
      "Romans usually put the order first: <i>Redīte domum, discipulī!</i>",
      [{ say: "Look at the verb. How many students are told to return?", eliminates: "command" },
       { say: "“Home” after “return”: at a place, or to a place?" }],
      "The orders of <i>redeō</i> are <i>redī</i> to one person and <i>redīte</i> to several. “Home” is <i>domum</i>, without <i>ad</i>."),

    q(7, "Often we used to go to Athens.", null, [
      w("Saepe", null, "saepe", "often", "often", "adverb"),
      w("Athēnās", "acc", "Athēnae", "Athens", "to Athens", "acc. pl."),
      w("ībāmus", "verb", "eō", "go", "we used to go", "1st pl. impf.", { after: "." })],
      [["Athēnīs", 1, "locative", "asked", "<i>Athēnīs</i> is “in Athens”. “To Athens” is an accusative: <i>Athēnās</i>."],
       ["ībimus", 2, "1st pl. fut.", "tense", "<i>Ībimus</i> is “we will go”. “Used to” has the sign <b>-bā-</b>: <i>ībāmus</i>."],
       ["ībant", 2, "3rd pl. impf.", "person", "<i>Ībant</i> is “they used to go”. “We” ends in <b>-mus</b>: <i>ībāmus</i>."]],
      null,
      "Romans usually put the verb last: <i>Saepe Athēnās ībāmus</i>.",
      [{ say: "Look at the verb. “We used to go”: which ending says “we”?", eliminates: "person" },
       { say: "<i>Athēnae</i> is a plural name. How does its accusative end?" }],
      "Athens is one city, but its Latin name is a plural: <i>Athēnās</i>, “to Athens”. No <i>ad</i> stands beside it."),

    q(8, "The students may go away.", null, [
      w("Discipulīs", "dat", "discipulus", "learner, student", "the students", "dat. pl."),
      w("abīre", "verb", "abeō", "go away, depart, leave", "go away", "infinitive"),
      w("licet", "verb", "licet", "it is permitted, one may", "may", "3rd sg. pres.", { after: "." })],
      [["discipulī", 0, "nom. pl.", "asked", "<i>Discipulī</i> would be the subject. <i>Licet</i> has a dative beside it: <i>discipulīs</i>."],
       ["discipulō", 0, "dat. sg.", "noun-number", "<i>Discipulō</i> is one student. Several: <i>discipulīs</i>."],
       ["abeunt", 1, "3rd pl. pres.", "infinitive", "<i>Abeunt</i> is “they go away”. Beside <i>licet</i> stands an infinitive: <i>abīre</i>."]],
      null,
      "Romans might say <i>Discipulīs abīre licet</i>, or <i>Licet discipulīs abīre</i>.",
      [{ say: "The verb is <i>licet</i>, “it is permitted”. Permitted to whom: which case?", eliminates: "asked" },
       { say: "“Go away” beside <i>licet</i>: which form of the verb is that?" }],
      "Latin says “it is permitted to the students”: a dative, <i>discipulīs</i>, and an infinitive, beside <i>licet</i>."),

    q(9, "We are accustomed to go to the country.", null, [
      w("Rūs", "acc", "rūs", "the country, countryside", "to the country", "acc. sg."),
      w("īre", "verb", "eō", "go", "to go", "infinitive"),
      w("solēmus", "verb", "soleō", "be accustomed", "we are accustomed", "1st pl. pres.", { after: "." })],
      [["rūrī", 0, "locative", "asked", "<i>Rūrī</i> is “in the country”. “To the country” is an accusative: <i>rūs</i>."],
       ["īmus", 1, "1st pl. pres.", "infinitive", "<i>Īmus</i> is “we go”. “To go” is the infinitive: <i>īre</i>."],
       ["solent", 2, "3rd pl. pres.", "person", "<i>Solent</i> is “they are accustomed”. “We” ends in <b>-mus</b>: <i>solēmus</i>."]],
      null,
      "Romans usually put the verb last: <i>Rūs īre solēmus</i>.",
      [{ say: "Look at the verb. “We are accustomed”: which ending says “we”?", eliminates: "person" },
       { say: "<i>Rūs</i> is neuter, like <i>corpus</i>. Then what is its accusative?" }],
      "<i>Rūs</i> is neuter, so its accusative is <i>rūs</i> again. Alone it says “to the country”, without <i>ad</i>."),

    q(10, "The place is suitable for us.", null, [
      w("Locus", "nom", "locus", "place; passage in literature", "the place", "nom. sg."),
      w("nōbīs", "dat", "ego", "I", "for us", "dat. pl."),
      w("idōneus", "nom", "idōneus", "suitable, fit, appropriate", "suitable", "nom. sg."),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres.", { after: "." })],
      [["nōs", 1, "acc. pl.", "asked", "<i>Nōs</i> is “we” or “us”. Beside <i>idōneus</i> stands a dative: <i>nōbīs</i>."],
       ["idōneum", 2, "nom. sg.", "gender", "<i>Idōneum</i> is neuter. <i>Locus</i> is masculine: <i>idōneus</i>."],
       ["erit", 3, "3rd sg. fut.", "tense", "<i>Erit</i> is “will be”. “Is” is <i>est</i>."]],
      null,
      "Romans usually put the verb last: <i>Locus nōbīs idōneus est</i>.",
      [{ say: "Look at the verb. “Is”: now, or later?", eliminates: "tense" },
       { say: "“For us”: which case stands beside <i>idōneus</i>?" }],
      "<i>Idōneus</i>, “suitable”, has a dative beside it, as <i>similis</i> has: <i>nōbīs idōneus</i>, “suitable for us”."),

    q(11, "They stayed in Syracuse for two years.", null, [
      w("Duōs", "acc", "duo", "two", "two", "acc. pl.", { of: 1 }),
      w("annōs", "acc", "annus", "year", "for years", "acc. pl."),
      w("Syrācūsīs", "loc", "Syrācūsae", "Syracuse", "in Syracuse", "locative"),
      w("mānsērunt", "verb", "maneō", "remain, stay, continue", "they stayed", "3rd pl. perf.", { after: "." })],
      [["annīs", 1, "abl. pl.", "asked", "<i>Annīs</i> would be “within years”. How long is an accusative: <i>annōs</i>."],
       ["Syrācūsās", 2, "acc. pl.", "asked", "<i>Syrācūsās</i> is “to Syracuse”. “In Syracuse” is the locative: <i>Syrācūsīs</i>."],
       ["manēbunt", 3, "3rd pl. fut.", "tense", "<i>Manēbunt</i> is “they will stay”. “Stayed” is the perfect: <i>mānsērunt</i>."]],
      ["describes", "<i>Duōs</i> describes <i>annōs</i>. Lay the two side by side."],
      "Romans usually put the verb last: <i>Duōs annōs Syrācūsīs mānsērunt</i>.",
      [{ say: "Look at the verb. “Stayed”: over, or still to come?", eliminates: "tense" },
       { say: "“For two years” says how long. Which case is that?" }],
      "How long is an accusative: <i>duōs annōs</i>. In what city is a locative, here of a plural name: <i>Syrācūsīs</i>."),

    q(12, "The king will return at the third hour.", null, [
      w("Rēx", "nom", "rēx", "king", "the king", "nom. sg."),
      w("tertiā", "abl", "tertius", "third", "third", "abl. sg.", { of: 2 }),
      w("hōrā", "abl", "hōra", "hour, time", "at the hour", "abl. sg."),
      w("redībit", "verb", "redeō", "go back, return", "will return", "3rd sg. fut.", { after: "." })],
      [["rēgem", 0, "acc. sg.", "who-whom", "<i>Rēgem</i> would be an object. The king is the one who returns: <i>rēx</i>."],
       ["tertiam", 1, "acc. sg.", "describes", "<i>Tertiam</i> does not agree here. Beside <i>hōrā</i> it is <i>tertiā</i>."],
       ["rediit", 3, "3rd sg. perf.", "tense", "<i>Rediit</i> is “returned”. “Will return” has the sign <b>-bi-</b>: <i>redībit</i>."]],
      ["describes", "<i>Tertiā</i> describes <i>hōrā</i>. Lay the two side by side."],
      "Romans usually put the verb last: <i>Rēx tertiā hōrā redībit</i>.",
      [{ say: "Look at the verb. “Will return”: now, or later?", eliminates: "tense" },
       { say: "“At the third hour” says when. Which case is that?" }],
      "The time when is an ablative without a preposition: <i>tertiā hōrā</i>, “at the third hour”."),

    q(13, "The teachers used to sit outside.", null, [
      w("Magistrī", "nom", "magister", "schoolmaster, teacher", "the teachers", "nom. pl."),
      w("forīs", null, "forīs", "out of doors, outside", "outside", "adverb"),
      w("sedēbant", "verb", "sedeō", "sit", "(they) used to sit", "3rd pl. impf.", { after: "." })],
      [["domī", 1, "locative", "meaning", "<i>Domī</i> is “at home”. “Outside” is <i>forīs</i>.", "domus"],
       ["sedēbat", 2, "3rd sg. impf.", "number", "<i>Sedēbat</i> is one person. Several teachers: <i>sedēbant</i>."],
       ["sedēbunt", 2, "3rd pl. fut.", "tense", "<i>Sedēbunt</i> is “will sit”. “Used to” has the sign <b>-bā-</b>: <i>sedēbant</i>."]],
      null,
      "Romans usually put the verb last: <i>Magistrī forīs sedēbant</i>.",
      [{ say: "Look at the verb. “Used to sit”: which sign says it?", eliminates: "tense" },
       { say: "One teacher, or several? The verb must agree." }],
      "<i>Forīs</i> is an adverb, “outside”: it never changes, and it needs no preposition."),

    q(14, "We know when the king returned from Rome.", null, [
      w("Scīmus", "verb", "sciō", "know", "we know", "1st pl. pres."),
      w("quandō", null, "quandō", "when", "when", "adverb", { cl: true }),
      w("rēx", "nom", "rēx", "king", "the king", "nom. sg.", { cl: true }),
      w("Rōmā", "abl", "Rōma", "Rome", "from Rome", "abl. sg.", { cl: true }),
      w("redierit", "verb", "redeō", "go back, return", "returned", "3rd sg. perf. subjunctive", { cl: true, after: "." })],
      [["Rōmam", 3, "acc. sg.", "asked", "<i>Rōmam</i> is “to Rome”. “From Rome” is an ablative: <i>Rōmā</i>."],
       ["rediit", 4, "3rd sg. perf.", "mood", "<i>Rediit</i> is the indicative. A question that hangs on <i>scīmus</i> has <i>redierit</i>."],
       ["redeat", 4, "3rd sg. pres. subjunctive", "tense", "<i>Redeat</i> is the same time as <i>scīmus</i>. “Returned” is before it: <i>redierit</i>."]],
      ["order", "<i>Quandō</i> opens its clause, and the clause stays whole: <i>quandō rēx Rōmā redierit</i>."],
      "Romans usually put the question after the verb of knowing: <i>Scīmus quandō rēx Rōmā redierit.</i>",
      [{ say: "The question hangs on the verb <i>scīmus</i>. Which mood has its own verb?", eliminates: "mood" },
       { say: "Did the king return before now, or is it going on now?" }],
      "An indirect question has the subjunctive. The return was before <i>scīmus</i>, so it is the perfect: <i>redierit</i>."),

    q(15, "The consul was traveling abroad for a whole year.", null, [
      w("Cōnsul", "nom", "cōnsul", "consul", "the consul", "nom. sg."),
      w("tōtum", "acc", "tōtus", "whole, entire", "whole", "acc. sg.", { of: 2 }),
      w("annum", "acc", "annus", "year", "for a year", "acc. sg."),
      w("peregrīnābātur", "verb", "peregrīnor", "travel abroad, wander", "was traveling abroad", "3rd sg. impf. deponent", { after: "." })],
      [["tōtus", 1, "nom. sg.", "describes", "<i>Tōtus</i> would describe the consul. Beside <i>annum</i> it is <i>tōtum</i>."],
       ["annō", 2, "abl. sg.", "asked", "<i>Annō</i> would say when. “For a whole year” is how long: <i>annum</i>."],
       ["peregrīnābitur", 3, "3rd sg. fut. deponent", "tense", "<i>Peregrīnābitur</i> is “will travel abroad”. The past has the sign <b>-bā-</b>."]],
      ["describes", "<i>Tōtum</i> describes <i>annum</i>. Lay the two side by side."],
      "Romans usually put the verb last: <i>Cōnsul tōtum annum peregrīnābātur</i>.",
      [{ say: "Look at the verb. “Was traveling”: before, or later?", eliminates: "tense" },
       { say: "“For a whole year” says how long. Which case is that?" }],
      "How long is an accusative: <i>tōtum annum</i>. <i>Peregrīnor</i> is a deponent: passive endings, active meaning.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["37l"] = {
    chapter: 37, grade: 9,
    method: [
      { title: "Choose the case", text: "To Rome is an accusative, Rōmam. In Rome is the locative, Rōmae. From Rome is an ablative, Rōmā." },
      { title: "Ask about time", text: "How long is an accusative: duōs annōs. When is an ablative: tertiā hōrā. Neither has a preposition." },
      { title: "Build the verb", text: "Ībam is “I was going”, ībō “I will go”, iī “I went”. Licet and soleō have an infinitive beside them." }
    ],
    files: [{
      id: "c37-lat", n: 15, title: "Say It in Latin",
      blurb: "Read the English, build the Latin: “I was going to Rome”.",
      briefing: [
        { mood: "wave", say: "Now the other way: a sentence in English, and Latin words to build it with. Some are traps." },
        { mood: "point", show: "recap", say: "My method: where English says “to”, “in” or “for”, I ask which case says it in Latin." },
        { mood: "think", say: "“At home” is <i>domī</i>, “home” after a verb of going is <i>domum</i>, and “from home” is <i>domō</i>." },
        { mood: "think", say: "“The students may” has no nominative in Latin. It is permitted to them: <i>discipulīs licet</i>." },
        { mood: "search", say: "Let’s build some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "acc", text: "to Rome: Rōmam; for two years: duōs annōs." },
        { k: "loc", text: "in Syracuse: Syrācūsīs; at home: domī." },
        { k: "abl", text: "from Rome: Rōmā; at the hour: hōrā." },
        { k: "dat", text: "the students may: discipulīs licet." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
