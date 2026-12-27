/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 29 (9th grade, Latin III), add-on "29l" (2.32).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["29l"] and has no other effect. The game loads it with the
 * files of chapter 29 (chapter 29's entry in js/courses.js names it in more) and adds its file after them.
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
 *                lemma), the form f, the slip k (mood, tense, infinitive, person, number, meaning, asked,
 *                gender, whose, who-whom, noun-number), say what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in an order the order rule
 *                does not accept (left out where every order is right)
 *   usual        how Romans would usually say it, where more orders are right
 * Each word has its dictionary meaning g (shown on a tap before the answer), its meaning in this sentence en
 * and its form f. A describing word and a genitive have of, the index of their noun in words: the order rule
 * keeps them beside it.
 *
 * The imperfect subjunctive: a verb's form is "3rd sg. impf. subjunctive" or "3rd pl. impf. passive
 * subjunctive". sum and possum have a subjunctive from this chapter on (sīmus, essent, possītis).
 *
 * A clause opened by ut or nē: every word of it carries cl: true. The order rule keeps the clause whole, with
 * ut or nē as its first word.
 *   A purpose after a past main verb has the imperfect subjunctive. Where the clause has the subject of the
 *   main verb, ut is "to" and the verb's en is plain ("go away"); where it has a subject of its own, ut is
 *   "so that" (nē "so that … not") and the verb says "might" ("might hear", "(they) might be"). possum says
 *   "can" after a present verb.
 *   A result: a sign word (tam, ita, sīc, tantus) stands in the main clause, ut is "that", and the verb's en
 *   is a plain fact in the tense of the main verb ("we saw", "(they) rejoice"). The order rule keeps the
 *   clause after its sign word, and tam right before the word it goes with.
 *
 * CD_MORE["29l"] = {
 *   chapter: 29, grade: 9,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c29-lat  Say It in Latin: read the English as in the homework and build the Latin from word
 *              tiles; three phrases (sub sīderibus clārīs; ad moenia urbis; ingenium magistrī), then ten
 *              sentences: dignus with its ablative (laude dignus), the wish with sum (semper cum amīcīs
 *              sīmus) and with a new verb (patrem molliant), the purpose after a past verb (ut omnēs salvī
 *              essent; nē magister audīret; ut discēderent), possum in a purpose (ut discere possītis),
 *              and the result after tam (ut nōn caperer), ita (ut omnēs gaudeant) and tantus (ut nihil
 *              timeam).
 *   ]
 * }
 *
 * Words: chapters 1 to 29 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter. Forms: the tenses met so far, the present subjunctive of chapter 28 and the imperfect subjunctive
 * and the subjunctive of sum and possum of chapter 29.
 */
(function (root) {
  "use strict";

  var LA_PROMPT = "Say it in Latin. Tap the words in order.";
  var UT_G = "so that, to; that; as, when";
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
    var o = { id: "c29-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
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
    q(1, "under the bright stars", "abl", [
      w("sub", null, "sub", "under, up under, close to", "under", "preposition"),
      w("sīderibus", "abl", "sīdus", "constellation, star", "the stars", "abl. pl."),
      w("clārīs", "abl", "clārus", "clear, bright; famous", "bright", "abl. pl.", { of: 1 })],
      [["sīdera", 1, "acc. pl.", "asked", "<i>Sub sīdera</i> would tell a motion to the place under them. “Under the stars”, at rest, is the ablative: <i>sīderibus</i>."],
       ["sīdere", 1, "abl. sg.", "noun-number", "<i>Sīdere</i> is one star. Several stars: <i>sīderibus</i>."],
       ["clāra", 2, "acc. pl.", "asked", "<i>Clāra</i> would fit <i>sīdera</i>. After <i>sub</i>, with <i>sīderibus</i>, the ablative: <i>clārīs</i>."]],
      ["preposition", "<i>Sub</i> stands before its phrase: <i>sub sīderibus clārīs</i>."],
      "Romans usually put the describing word after its noun: <i>sub sīderibus clārīs</i>.",
      [{ say: "“Under the stars” tells where. Which case stands after <i>sub</i> then?", eliminates: "asked" },
       { say: "<i>Sīdus</i> makes its other forms from <i>sīder-</i>. One star, or several?" }],
      "<i>Sub</i> with the ablative tells where. <i>Sīdus</i>, <i>sīderis</i> is a neuter of the third declension: <i>sīderibus</i>, and <i>clārīs</i> agrees."),

    q(2, "to the walls of the city", "acc", [
      w("ad", null, "ad", "to, up to, near to", "to", "preposition"),
      w("moenia", "acc", "moenia", "walls of a city", "the walls", "acc. pl."),
      w("urbis", "gen", "urbs", "city", "of the city", "gen. sg.", { of: 1 })],
      [["moenibus", 1, "abl. pl.", "asked", "<i>Moenibus</i> is the ablative. <i>Ad</i>, “to”, takes the accusative: <i>moenia</i>."],
       ["urbem", 2, "acc. sg.", "whose", "<i>Urbem</i> is the object case. “Of the city” says whose walls, the genitive: <i>urbis</i>."],
       ["urbium", 2, "gen. pl.", "noun-number", "<i>Urbium</i> is of the cities, several. One city: <i>urbis</i>."]],
      ["preposition", "<i>Ad</i> stands before its phrase: <i>ad moenia urbis</i>."],
      "Romans usually put the owner after the thing owned: <i>ad moenia urbis</i>.",
      [{ say: "<i>Ad</i> means “to”. Which case stands after it?", eliminates: "asked" },
       { say: "“Of the city” says whose walls. One city, or several?" }],
      "<i>Ad</i> takes the accusative. <i>Moenia</i> has plural forms only, and its accusative is like its nominative. <i>Urbis</i> says whose."),

    q(3, "the teacher’s talent", "nom", [
      w("ingenium", "nom", "ingenium", "nature, innate talent", "the talent", "nom. sg."),
      w("magistrī", "gen", "magister", "teacher", "of the teacher", "gen. sg.", { of: 0 })],
      [["magistrō", 1, "dat. sg.", "whose", "<i>Magistrō</i> is the dative: to the teacher. “The teacher’s” is the genitive: <i>magistrī</i>."],
       ["magistrōrum", 1, "gen. pl.", "noun-number", "<i>Magistrōrum</i> is of the teachers, several. One teacher: <i>magistrī</i>."],
       ["ingeniī", 0, "gen. sg.", "asked", "<i>Ingeniī</i> is “of the talent”. Here the talent itself is named: <i>ingenium</i>."]],
      null,
      "Romans usually put the owner after the thing owned: <i>ingenium magistrī</i>.",
      [{ say: "“The teacher’s”: which case says whose?", eliminates: "whose" },
       { say: "One teacher, or several? Look at the endings: <b>-ī</b> and <b>-ōrum</b>." }],
      "“The teacher’s” says whose: the genitive, <i>magistrī</i>. <i>Ingenium</i> is a neuter like <i>dōnum</i>."),

    q(4, "The poet is worthy of praise.", null, [
      w("Poēta", "nom", "poēta", "poet", "the poet", "nom. sg."),
      w("laude", "abl", "laus", "praise, glory, fame", "of praise", "abl. sg."),
      w("dignus", "nom", "dignus", "worthy, worthy of", "worthy", "nom. sg."),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres.", { after: "." })],
      [["laudis", 1, "gen. sg.", "asked", "<i>Laudis</i> is the genitive. English says “of”, but <i>dignus</i> takes the ablative: <i>laude</i>."],
       ["digna", 2, "nom. sg.", "gender", "<i>Digna</i> is feminine. <i>Poēta</i> ends in <b>-a</b> but is masculine: <i>dignus</i>."],
       ["sunt", 3, "3rd pl. pres.", "number", "<i>Sunt</i> is for several. One poet: <i>est</i>."]],
      null,
      "Romans usually put the verb last: <i>Poēta laude dignus est.</i>",
      [{ say: "<i>Est</i> is the verb. English says “of praise”: which case does <i>dignus</i> take?", eliminates: "asked" },
       { say: "<i>Poēta</i> ends in <b>-a</b>. Is a poet feminine in Latin?" }],
      "<i>Dignus</i> takes the ablative: <i>laude dignus</i>, worthy of praise. <i>Poēta</i> is masculine, so <i>dignus</i>."),

    q(5, "Let us always be with friends.", null, [
      w("Semper", null, "semper", "always", "always", "adverb"),
      w("cum", null, "cum", "with", "with", "preposition"),
      w("amīcīs", "abl", "amīcus", "friend", "friends", "abl. pl."),
      w("sīmus", "verb", "sum", "be", "let us be", "1st pl. pres. subjunctive", { after: "." })],
      [["sumus", 3, "1st pl. pres.", "mood", "<i>Sumus</i> is a fact: we are. A wish has the subjunctive of <i>sum</i>: <i>sīmus</i>."],
       ["erimus", 3, "1st pl. fut.", "mood", "<i>Erimus</i> is “we will be”. “Let us be” is the subjunctive: <i>sīmus</i>."],
       ["sint", 3, "3rd pl. pres. subjunctive", "person", "<i>Sint</i> is “let them be”. “Us” has <b>-mus</b>: <i>sīmus</i>."],
       ["amīcōs", 2, "acc. pl.", "asked", "<i>Cum</i> takes the ablative: <i>cum amīcīs</i>. <i>Amīcōs</i> is the accusative."]],
      ["preposition", "<i>Cum</i> stands right before its noun: <i>cum amīcīs</i>."],
      "Romans usually put the verb last: <i>Semper cum amīcīs sīmus.</i>",
      [{ say: "“Let us be” is a wish. Which form of the verb <i>sum</i> is the subjunctive?", eliminates: "mood" },
       { say: "Who is to be with friends: “we”, or “they”? Which ending fits?" }],
      "<i>Sum</i> has a subjunctive of its own: <i>sim</i>, <i>sīs</i>, <i>sit</i>, <i>sīmus</i>, <i>sītis</i>, <i>sint</i>. As the main verb it is a wish."),

    q(6, "Let the daughter’s kisses soften the father.", null, [
      w("Ōscula", "nom", "ōsculum", "kiss", "the kisses", "nom. pl."),
      w("nātae", "gen", "nāta", "daughter", "of the daughter", "gen. sg.", { of: 0 }),
      w("patrem", "acc", "pater", "father", "the father", "acc. sg."),
      w("molliant", "verb", "molliō", "soften; make calm", "let … soften", "3rd pl. pres. subjunctive", { after: "." })],
      [["molliunt", 3, "3rd pl. pres.", "mood", "<i>Molliunt</i> is a fact: they soften. A wish of the fourth conjugation has <b>-ia-</b>: <i>molliant</i>."],
       ["mollient", 3, "3rd pl. fut.", "mood", "<i>Mollient</i> is “they will soften”. “Let … soften” is the subjunctive, with <b>-ia-</b>: <i>molliant</i>."],
       ["molliat", 3, "3rd sg. pres. subjunctive", "number", "<i>Molliat</i> is for one. Several kisses: <i>molliant</i>."],
       ["pater", 2, "nom. sg.", "who-whom", "<i>Pater</i> is the subject case. The father is the one softened, the object: <i>patrem</i>."]],
      ["describes", "<i>Nātae</i> belongs to <i>ōscula</i>: keep the two side by side."],
      "Romans usually put the verb last: <i>Ōscula nātae patrem molliant.</i>",
      [{ say: "“Let … soften” is a wish. Which vowels does the verb <i>molliō</i> take in a wish?", eliminates: "mood" },
       { say: "The father is the one softened. Subject, or object?" }],
      "<i>Molliō</i> goes like <i>audiō</i>: its subjunctive has <b>-ia-</b>, <i>molliant</i>. <i>Ōscula</i> is the subject, <i>patrem</i> the object."),

    q(7, "I founded a city so that everyone might be safe.", null, [
      w("Urbem", "acc", "urbs", "city", "a city", "acc. sg."),
      w("condidī", "verb", "condō", "put together; found, establish", "I founded", "1st sg. perf."),
      w("ut", null, "ut", UT_G, "so that", "conjunction", { cl: true }),
      w("omnēs", "nom", "omnis", "every, all", "everyone", "nom. pl.", { cl: true }),
      w("salvī", "nom", "salvus", "safe, sound", "safe", "nom. pl.", { cl: true }),
      w("essent", "verb", "sum", "be", "(they) might be", "3rd pl. impf. subjunctive", { cl: true, after: "." })],
      [["sint", 5, "3rd pl. pres. subjunctive", "tense", "<i>Sint</i> follows a present verb. <i>Condidī</i> is past, so the imperfect subjunctive: <i>essent</i>."],
       ["erant", 5, "3rd pl. impf.", "mood", "<i>Erant</i> is a fact: they were. A purpose after <i>ut</i> has the subjunctive: <i>essent</i>."],
       ["condō", 1, "1st sg. pres.", "tense", "<i>Condō</i> is “I found”, now. “I founded” is the perfect: <i>condidī</i>."]],
      ["order", "<i>Ut</i> opens its clause, and the clause stays whole: <i>ut omnēs salvī essent</i>."],
      "Romans usually put the purpose after the main verb: <i>Urbem condidī ut omnēs salvī essent.</i>",
      [{ say: "The main verb is past: <i>condidī</i>. Which subjunctive of <i>sum</i> follows a past verb?", eliminates: "tense" },
       { say: "A purpose is no fact. <i>Erant</i>, or <i>essent</i>?" }],
      "After the past <i>condidī</i> the purpose has the imperfect subjunctive. <i>Sum</i> makes it from <i>esse</i>: <i>essent</i>."),

    q(8, "We were silent so that the teacher might not hear.", null, [
      w("Tacuimus", "verb", "taceō", "be silent, leave unmentioned", "we were silent", "1st pl. perf."),
      w("nē", null, "nē", NE_G, "so that … not", "conjunction", { cl: true }),
      w("magister", "nom", "magister", "teacher", "the teacher", "nom. sg.", { cl: true }),
      w("audīret", "verb", "audiō", "hear, listen to", "might hear", "3rd sg. impf. subjunctive", { cl: true, after: "." })],
      [["ut", 1, "conjunction", "meaning", "<i>Ut</i> would say “so that the teacher might hear”. “So that … not” is <i>nē</i>.", "ut"],
       ["audiat", 3, "3rd sg. pres. subjunctive", "tense", "<i>Audiat</i> follows a present verb. <i>Tacuimus</i> is past, so the imperfect subjunctive: <i>audīret</i>."],
       ["audīre", 3, "infinitive", "infinitive", "<i>Audīre</i> is the infinitive alone. The imperfect subjunctive adds the person: <i>audīret</i>."],
       ["magistrum", 2, "acc. sg.", "who-whom", "<i>Magistrum</i> is the object case. The teacher is the one who might hear, the subject: <i>magister</i>."]],
      ["order", "<i>Nē</i> opens its clause, and the clause stays whole: <i>nē magister audīret</i>."],
      "Romans usually put the purpose after the main verb: <i>Tacuimus nē magister audīret.</i>",
      [{ say: "The main verb <i>tacuimus</i> is past. Which subjunctive follows a past verb?", eliminates: "tense" },
       { say: "The imperfect subjunctive is the infinitive with a person: <i>audīre</i> and what?" }],
      "A negative purpose is <i>nē</i> with a subjunctive. After the past <i>tacuimus</i> it is the imperfect: <i>audīre</i> + <b>-t</b>, <i>audīret</i>."),

    q(9, "At last they got up to go away.", null, [
      w("Dēnique", null, "dēnique", "at last, finally, lastly", "at last", "adverb"),
      w("surrēxērunt", "verb", "surgō", "get up, arise", "they got up", "3rd pl. perf."),
      w("ut", null, "ut", UT_G, "to", "conjunction", { cl: true }),
      w("discēderent", "verb", "discēdō", "go away, depart", "go away", "3rd pl. impf. subjunctive", { cl: true, after: "." })],
      [["discēdere", 3, "infinitive", "infinitive", "<i>Discēdere</i> is the infinitive. Latin tells a purpose with <i>ut</i> and a subjunctive: <i>ut discēderent</i>."],
       ["discēdant", 3, "3rd pl. pres. subjunctive", "tense", "<i>Discēdant</i> follows a present verb. <i>Surrēxērunt</i> is past, so the imperfect subjunctive: <i>discēderent</i>."],
       ["discēdēbant", 3, "3rd pl. impf.", "mood", "<i>Discēdēbant</i> is a fact: they were going away. A purpose has the subjunctive: <i>discēderent</i>."],
       ["surgunt", 1, "3rd pl. pres.", "tense", "<i>Surgunt</i> is “they get up”, now. “They got up” is the perfect: <i>surrēxērunt</i>."]],
      ["order", "<i>Ut</i> opens its clause: <i>ut discēderent</i>."],
      "Romans usually put the purpose after the main verb: <i>Dēnique surrēxērunt ut discēderent.</i>",
      [{ say: "“To go away” tells a purpose. Is the verb after <i>ut</i> an infinitive in Latin?", eliminates: "infinitive" },
       { say: "<i>Surrēxērunt</i> is past. Which subjunctive follows a past verb?" }],
      "A purpose after a past verb: <i>ut</i> with the imperfect subjunctive, the infinitive with a person. <i>Discēdere</i> + <b>-nt</b>: <i>discēderent</i>."),

    q(10, "I teach so that you (pl.) can learn.", null, [
      w("Doceō", "verb", "doceō", "teach", "I teach", "1st sg. pres."),
      w("ut", null, "ut", UT_G, "so that", "conjunction", { cl: true }),
      w("discere", "verb", "discō", "learn", "learn", "infinitive", { cl: true }),
      w("possītis", "verb", "possum", "be able, can", "you (pl.) can", "2nd pl. pres. subjunctive", { cl: true, after: "." })],
      [["potestis", 3, "2nd pl. pres.", "mood", "<i>Potestis</i> is a fact: you (pl.) can. After <i>ut</i>, a purpose has the subjunctive of <i>possum</i>: <i>possītis</i>."],
       ["possētis", 3, "2nd pl. impf. subjunctive", "tense", "<i>Possētis</i> follows a past verb. <i>Doceō</i> is present, so the present subjunctive: <i>possītis</i>."],
       ["possint", 3, "3rd pl. pres. subjunctive", "person", "<i>Possint</i> is “they can”. “You”, several, has <b>-tis</b>: <i>possītis</i>."]],
      ["order", "<i>Ut</i> opens its clause, and the clause stays whole: <i>ut discere possītis</i>."],
      "Romans usually put the purpose after the main verb: <i>Doceō ut discere possītis.</i>",
      [{ say: "A purpose, not a fact. Which form of the verb <i>possum</i> is the subjunctive?", eliminates: "mood" },
       { say: "<i>Doceō</i> is present. Which subjunctive follows a present verb?" }],
      "<i>Possum</i> has the subjunctive of <i>sum</i> after <i>pos-</i>: <i>possim</i>, <i>possīs</i>, <i>possit</i>, <i>possīmus</i>, <i>possītis</i>, <i>possint</i>."),

    q(11, "I ran so well that I was not caught.", null, [
      w("Tam", null, "tam", "so, to such a degree", "so", "adverb"),
      w("bene", null, "bene", "well", "well", "adverb"),
      w("cucurrī", "verb", "currō", "run, rush, move quickly", "I ran", "1st sg. perf."),
      w("ut", null, "ut", UT_G, "that", "conjunction", { cl: true }),
      w("nōn", null, "nōn", "not", "not", "adverb", { cl: true }),
      w("caperer", "verb", "capiō", "take, capture, seize, get", "I was caught", "1st sg. impf. passive subjunctive", { cl: true, after: "." })],
      [["capiēbar", 5, "1st sg. impf. passive", "mood", "<i>Capiēbar</i> is the indicative. A result after <i>tam … ut</i> has the subjunctive: <i>caperer</i>."],
       ["currō", 2, "1st sg. pres.", "tense", "<i>Currō</i> is “I run”, now. “I ran” is the perfect: <i>cucurrī</i>."],
       ["caperem", 5, "1st sg. impf. subjunctive", "voice", "<i>Caperem</i> is active: I took. “I was caught” is passive, with <b>-r</b>: <i>caperer</i>."],
       ["nē", 3, "conjunction", "meaning", "<i>Nē</i> opens a purpose with “not”. A result keeps <i>ut</i>, and its “not” is <i>nōn</i>: <i>ut nōn caperer</i>.", "nē"]],
      ["order", "<i>Tam</i> stands right before <i>bene</i>. The clause stays whole, with <i>nōn</i> before its verb: <i>ut nōn caperer</i>."],
      "Romans usually put the result last: <i>Tam bene cucurrī ut nōn caperer.</i>",
      [{ say: "“I was caught”: do I act, or is it done to me? Which ending of the verb says so?", eliminates: "voice" },
       { say: "A result after <i>tam … ut</i> is a fact in English. Is its Latin verb an indicative?" }],
      "<i>Tam … ut</i> with the subjunctive tells a result, and its “not” is <i>nōn</i>. After the past <i>cucurrī</i>: <i>capere</i> + <b>-r</b>, <i>caperer</i>."),

    q(12, "You (pl.) work in such a way that everyone rejoices.", null, [
      w("Ita", null, "ita", "so, thus", "in such a way", "adverb"),
      w("labōrātis", "verb", "labōrō", "work, labor", "you (pl.) work", "2nd pl. pres."),
      w("ut", null, "ut", UT_G, "that", "conjunction", { cl: true }),
      w("omnēs", "nom", "omnis", "every, all", "everyone", "nom. pl.", { cl: true }),
      w("gaudeant", "verb", "gaudeō", "be glad, rejoice", "(they) rejoice", "3rd pl. pres. subjunctive", { cl: true, after: "." })],
      [["gaudent", 4, "3rd pl. pres.", "mood", "<i>Gaudent</i> is the indicative. A result after <i>ita … ut</i> has the subjunctive: <i>gaudeant</i>."],
       ["gaudērent", 4, "3rd pl. impf. subjunctive", "tense", "<i>Gaudērent</i> follows a past verb. <i>Labōrātis</i> is present, so the present subjunctive: <i>gaudeant</i>."],
       ["gaudeat", 4, "3rd sg. pres. subjunctive", "number", "<i>Gaudeat</i> is for one. <i>Omnēs</i> is a plural in Latin: <i>gaudeant</i>."],
       ["tam", 0, "adverb", "meaning", "<i>Tam</i> goes with an adjective or adverb: so good, so well. With a verb, “in such a way” is <i>ita</i> or <i>sīc</i>.", "tam"]],
      ["order", "<i>Ut</i> opens its clause, after <i>ita</i>: <i>ut omnēs gaudeant</i>."],
      "Romans usually put the result last: <i>Ita labōrātis ut omnēs gaudeant.</i>",
      [{ say: "The verb <i>labōrātis</i> is present. Which subjunctive follows a present verb?", eliminates: "tense" },
       { say: "“Everyone” is <i>omnēs</i>, a plural in Latin. Which ending does its verb take?" }],
      "<i>Ita … ut</i> with the subjunctive tells a result. <i>Omnēs</i> is plural, so its verb is too: <i>gaudeant</i>."),

    q(13, "The love is so great that I fear nothing.", null, [
      w("Tantus", "nom", "tantus", "so large, so great", "so great", "nom. sg."),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres."),
      w("amor", "nom", "amor", "love", "the love", "nom. sg."),
      w("ut", null, "ut", UT_G, "that", "conjunction", { cl: true }),
      w("nihil", "acc", "nihil", "nothing", "nothing", "acc. sg.", { cl: true }),
      w("timeam", "verb", "timeō", "fear, be afraid (of)", "I fear", "1st sg. pres. subjunctive", { cl: true, after: "." })],
      [["tanta", 0, "nom. sg.", "gender", "<i>Tanta</i> is feminine. <i>Amor</i> is masculine: <i>tantus</i>."],
       ["timeō", 5, "1st sg. pres.", "mood", "<i>Timeō</i> is the indicative. A result after <i>tantus … ut</i> has the subjunctive: <i>timeam</i>."],
       ["timērem", 5, "1st sg. impf. subjunctive", "tense", "<i>Timērem</i> follows a past verb. <i>Est</i> is present, so the present subjunctive: <i>timeam</i>."],
       ["nē", 3, "conjunction", "meaning", "<i>Nē</i> opens a purpose with “not”. A result has <i>ut</i>, and its “nothing” is <i>nihil</i>.", "nē"]],
      ["order", "<i>Ut</i> opens its clause, after <i>tantus</i>: <i>ut nihil timeam</i>."],
      "Romans usually put the result last: <i>Tantus est amor ut nihil timeam.</i>",
      [{ say: "A result after a present verb, <i>est</i>. Present subjunctive, or imperfect?", eliminates: "tense" },
       { say: "“So great” is said of <i>amor</i>. Which gender is <i>amor</i>?" }],
      "<i>Tantus</i> agrees with <i>amor</i>. A result keeps <i>ut</i> and says “nothing” with <i>nihil</i>; only a purpose has <i>nē</i>.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["29l"] = {
    chapter: 29, grade: 9,
    method: [
      { title: "Find the verb", text: "The verb with a person first: who does it, and when." },
      { title: "Past main verb?", text: "After a past verb: the imperfect subjunctive, the infinitive with a person. audīret, essent." },
      { title: "“So … that”?", text: "A result: tam, ita, sīc or tantus, then ut and a subjunctive. Its “not” is nōn, never nē." }
    ],
    files: [{
      id: "c29-lat", n: 15, title: "Say It in Latin",
      blurb: "Read the English, build the Latin: “might” and “so … that”.",
      briefing: [
        { mood: "wave", say: "Now the other way: a sentence in English, and Latin words to build it with. Some are traps." },
        { mood: "point", show: "recap", say: "My method: the verb first. After a past verb the clause has the imperfect subjunctive: <i>audīret</i>, not <i>audiat</i>." },
        { mood: "think", say: "The imperfect subjunctive is the infinitive with a person: <i>audīre</i> + <b>-t</b>. <i>Sum</i> has <i>essem</i>, <i>possum</i> has <i>possem</i>." },
        { mood: "think", say: "“So … that” is a result: <i>tam</i>, <i>ita</i>, <i>sīc</i> or <i>tantus</i>, then <i>ut</i> and a subjunctive. Its “not” is <i>nōn</i>, never <i>nē</i>." },
        { mood: "search", say: "Let’s build some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "so that … might not hear: nē audīret." },
        { k: "verb", text: "they got up to go away: ut discēderent." },
        { k: "verb", text: "that I was not caught: ut nōn caperer." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
