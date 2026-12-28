/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 33 (9th grade, Latin III), add-on "33l" (2.36).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["33l"] and has no other effect. The game loads it with the
 * files of chapter 33 (chapter 33's entry in js/courses.js names it in more) and adds its file after them.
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
 * Conditions: every word of the half that sī or nisi opens carries cl: true, and the half is one comma part. The order
 * rule keeps it whole, with sī or nisi as its first word; it may stand before or after the other half. The two verbs go
 * together: two presents (est … recūsat), two futures where English hides the first (trādent … erimus: "hand over …
 * will be"), a future and an order (fugiet … vocāte), two subjunctives of the present (recūsent … rīdeant), of the imperfect
 * (esset … currerem) or of the pluperfect (trādidissent … lēgissem), a pluperfect and an imperfect with nunc (cēnāvissēs
 * … nunc dormīrēs). After sī "anyone" is quis.
 *
 * A word with the tail -ve ("or") is one tile and has que: true, as one with -que: it stands right after the first of
 * the two (frātrem sorōremve).
 *
 * CD_MORE["33l"] = {
 *   chapter: 33, grade: 9,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c33-lat  Say It in Latin: read the English as in the homework and build the Latin from word tiles; three
 *              phrases (in speculō candidō; verba suāvia; sine magnīs opibus), then twelve sentences: initium,
 *              heu with salem, subitō with plēbs, -ve, and the kinds of conditions (est … recūsat, trādent … erimus,
 *              nisi with feret … cadet, sī quis with vocāte, recūsent … rīdeant, esset … currerem, trādidissent …
 *              lēgissem, cēnāvissēs … nunc dormīrēs).
 *   ]
 * }
 *
 * Words: chapters 1 to 33 of the vocabulary file only. Every lemma is a headword of that file letter for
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
    var o = { id: "c33-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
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
    q(1, "in the bright mirror", "abl", [
      w("in", null, "in", "in, on", "in", "preposition"),
      w("speculō", "abl", "speculum", "mirror", "the mirror", "abl. sg."),
      w("candidō", "abl", "candidus", "shining, bright, white", "bright", "abl. sg.", { of: 1 })],
      [["speculum", 1, "acc. sg.", "asked", "<i>In speculum</i> is “into the mirror”. Where? The ablative: <i>speculō</i>."],
       ["speculīs", 1, "abl. pl.", "noun-number", "<i>Speculīs</i> is several mirrors. One mirror: <i>speculō</i>."],
       ["candidā", 2, "abl. sg.", "gender", "<i>Candidā</i> is feminine. <i>Speculum</i> is neuter, so <i>candidō</i>."]],
      ["preposition", "<i>In</i> stands before its phrase: <i>in speculō candidō</i>."],
      "Romans usually put a word of color after its noun: <i>in speculō candidō</i>.",
      [{ say: "“In” tells where. Which case stands after <i>in</i> then?", eliminates: "asked" },
       { say: "Of which gender is <i>speculum</i>?" }],
      "Where? <i>In</i> and the ablative: <i>in speculō</i>. The describing word takes the same case: <i>candidō</i>."),

    q(2, "sweet words", "nom", [
      w("verba", "nom", "verbum", "word", "words", "nom. pl."),
      w("suāvia", "nom", "suāvis", "sweet", "sweet", "nom. pl.", { of: 0 })],
      [["suāvēs", 1, "nom. pl.", "gender", "<i>Suāvēs</i> is for men and women. <i>Verba</i> is neuter: <i>suāvia</i>."],
       ["verbum", 0, "nom. sg.", "noun-number", "<i>Verbum</i> is one word. Several words: <i>verba</i>."],
       ["suāve", 1, "nom. sg.", "describes", "<i>Suāve</i> goes with one thing. <i>Verba</i> is a plural: <i>suāvia</i>."]],
      null,
      "Romans usually put such a word after its noun: <i>verba suāvia</i>.",
      [{ say: "The phrase is a nominative. Of which gender is <i>verbum</i>?", eliminates: "gender" },
       { say: "One word, or more than one?" }],
      "<i>Suāvis</i> is of the third declension. Its neuter plural ends in <b>-ia</b>, as in <i>omnia</i>: <i>suāvia</i>."),

    q(3, "without great wealth", "abl", [
      w("sine", null, "sine", "without", "without", "preposition"),
      w("magnīs", "abl", "magnus", "large, great", "great", "abl. pl.", { of: 2 }),
      w("opibus", "abl", "opēs", "power, resources, wealth", "wealth", "abl. pl.")],
      [["opēs", 2, "acc. pl.", "asked", "<i>Opēs</i> is the accusative. <i>Sine</i> takes the ablative: <i>opibus</i>."],
       ["opum", 2, "gen. pl.", "asked", "<i>Opum</i> is “of wealth”. <i>Sine</i> takes the ablative: <i>opibus</i>."],
       ["magnō", 1, "abl. sg.", "describes", "<i>Magnō</i> goes with one thing. <i>Opibus</i> is a plural: <i>magnīs</i>."]],
      ["preposition", "<i>Sine</i> stands before its phrase: <i>sine magnīs opibus</i>."],
      "Romans usually put <i>magnus</i>, a word of size, before its noun: <i>sine magnīs opibus</i>.",
      [{ say: "Which case stands after <i>sine</i> “without”?", eliminates: "asked" },
       { say: "“Wealth” is one thing in English. Which number is it in Latin?" }],
      "<i>Ops, opis</i> is help. In the plural, <i>opēs, opum</i>, it is wealth, so <i>magnīs opibus</i> is a plural too."),

    q(4, "The beginning of the dinner is sweet.", null, [
      w("Initium", "nom", "initium", "beginning, commencement", "the beginning", "nom. sg."),
      w("cēnae", "gen", "cēna", "dinner", "of the dinner", "gen. sg.", { of: 0 }),
      w("suāve", "nom", "suāvis", "sweet", "sweet", "nom. sg."),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres.", { after: "." })],
      [["suāvis", 2, "nom. sg.", "gender", "<i>Suāvis</i> is for a man or a woman. <i>Initium</i> is neuter: <i>suāve</i>."],
       ["erat", 3, "3rd sg. impf.", "tense", "<i>Erat</i> is “was”. “Is” is the present: <i>est</i>."],
       ["cēnam", 1, "acc. sg.", "whose", "<i>Cēnam</i> is an object. The beginning of what? <i>Cēnae</i>."]],
      ["describes", "<i>Cēnae</i> stands beside its noun: <i>initium cēnae</i>."],
      "Romans often say it so: <i>Initium cēnae suāve est.</i>",
      [{ say: "The verb is “is”. Which tense of <i>sum</i> says it?", eliminates: "tense" },
       { say: "What is sweet, the dinner or its beginning? The describing word follows that one." }],
      "What is sweet? <i>Initium</i>, a neuter. So the describing word is neuter too: <i>suāve</i>, not <i>suāvis</i>."),

    q(5, "Alas, we lost the salt!", null, [
      w("Heu", null, "heu", "ah!, alas!", "alas", "interjection", { after: "," }),
      w("salem", "acc", "sāl", "salt, wit", "the salt", "acc. sg."),
      w("āmīsimus", "verb", "āmittō", "lose, let go", "we lost", "1st pl. perf.", { after: "!" })],
      [["sāl", 1, "nom. sg.", "who-whom", "<i>Sāl</i> is a subject’s form. The salt is what was lost: <i>salem</i>."],
       ["āmittimus", 2, "1st pl. pres.", "tense", "<i>Āmittimus</i> is “we are losing”. The stem of the perfect: <i>āmīs-</i>."],
       ["āmīsērunt", 2, "3rd pl. perf.", "person", "<i>Āmīsērunt</i> is “they lost”. “We” is <b>-mus</b>: <i>āmīsimus</i>."]],
      ["order", "<i>Heu</i> is a sigh of its own. The rest stays together: <i>salem āmīsimus</i>."],
      "Romans usually put the verb last: <i>Heu, salem āmīsimus!</i>",
      [{ say: "The verb tells one deed, done: “we lost”. Which tense is that?", eliminates: "tense" },
       { say: "What did we lose? That word is the object." }],
      "Only <i>sāl</i> itself has a long <b>-ā-</b>. Its other forms are short: <i>salis, salem, sale</i>."),

    q(6, "Suddenly the common people fled.", null, [
      w("Subitō", null, "subitō", "suddenly", "suddenly", "adverb"),
      w("plēbs", "nom", "plēbs", "the common people", "the common people", "nom. sg."),
      w("fūgit", "verb", "fugiō", "flee, hurry away", "fled", "3rd sg. perf.", { after: "." })],
      [["fūgērunt", 2, "3rd pl. perf.", "number", "“The people” sounds like many. In Latin <i>plēbs</i> is one crowd: <i>fūgit</i>."],
       ["plēbem", 1, "acc. sg.", "who-whom", "<i>Plēbem</i> is an object. The common people did it: <i>plēbs</i>."],
       ["fugiet", 2, "3rd sg. fut.", "tense", "<i>Fugiet</i> looks forward. It happened, all at once: <i>fūgit</i>."]],
      null,
      "Romans usually put the verb last: <i>Subitō plēbs fūgit.</i>",
      [{ say: "<i>Plēbs</i> is many people, but which number is the word? The verb agrees.", eliminates: "number" },
       { say: "It happened suddenly, once. Which tense tells that?" }],
      "<i>Plēbs, plēbis</i> is a singular, as <i>populus</i> is: the whole crowd as one. So the verb ends in <b>-t</b>."),

    q(7, "We are calling the brother or the sister.", null, [
      w("Frātrem", "acc", "frāter", "brother", "the brother", "acc. sg."),
      w("sorōremve", "acc", "soror", "sister", "or the sister", "acc. sg.", { que: true }),
      w("vocāmus", "verb", "vocō", "call, summon", "we are calling", "1st pl. pres.", { after: "." })],
      [["sorōremque", 1, "acc. sg.", "meaning", "<b>-que</b> is “and”. “Or” is the tail <b>-ve</b>: <i>sorōremve</i>."],
       ["sororve", 1, "nom. sg.", "who-whom", "<i>Soror</i> is a subject’s form. Whom do we call? <i>Sorōremve</i>."],
       ["vocāmur", 2, "1st pl. pres. passive", "voice", "<i>Vocāmur</i> is “we are called”. We do the calling: <i>vocāmus</i>."]],
      ["order", "The word with <b>-ve</b> stands right after the other one: <i>frātrem sorōremve</i>."],
      "Romans usually put the verb last: <i>Frātrem sorōremve vocāmus.</i>",
      [{ say: "The verb is “we are calling”. Do we act, or is it done to us?", eliminates: "voice" },
       { say: "“And” is <b>-que</b>. Which tail is “or”?" }],
      "<b>-ve</b> is a tail like <b>-que</b>. It hangs on the second of the two: <i>frātrem sorōremve</i>, brother or sister."),

    q(8, "If the dinner is good, nobody refuses.", null, [
      w("Sī", null, "sī", "if", "if", "conjunction", { cl: true }),
      w("cēna", "nom", "cēna", "dinner", "the dinner", "nom. sg.", { cl: true }),
      w("bona", "nom", "bonus", "good, kind", "good", "nom. sg.", { cl: true }),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres.", { cl: true, after: "," }),
      w("nēmō", "nom", "nēmō", "no one, nobody", "nobody", "nom. sg."),
      w("recūsat", "verb", "recūsō", "refuse", "refuses", "3rd sg. pres.", { after: "." })],
      [["recūset", 5, "3rd sg. pres. subjunctive", "mood", "<i>Recūset</i> is a subjunctive. A plain fact is told: <i>recūsat</i>."],
       ["recūsant", 5, "3rd pl. pres.", "number", "<i>Recūsant</i> is for many. “Nobody” is a singular: <i>recūsat</i>."],
       ["erat", 3, "3rd sg. impf.", "tense", "<i>Erat</i> is “was”. “Is” is the present: <i>est</i>."]],
      ["if", "<i>Sī</i> opens its half, and the half stays whole: <i>sī cēna bona est</i>."],
      "Romans usually put the half with <i>sī</i> first: <i>Sī cēna bona est, nēmō recūsat.</i>",
      [{ say: "Both verbs tell plain facts, “is” and “refuses”. Which mood?", eliminates: "mood" },
       { say: "Is <i>nēmō</i> one or many?" }],
      "The simplest “if”: two plain presents, <i>est</i> and <i>recūsat</i>. No “will”, no “would”, so no subjunctive."),

    q(9, "If they hand over the money, we will be free.", null, [
      w("Sī", null, "sī", "if", "if", "conjunction", { cl: true }),
      w("pecūniam", "acc", "pecūnia", "money", "the money", "acc. sg.", { cl: true }),
      w("trādent", "verb", "trādō", "give over, hand down", "they hand over", "3rd pl. fut.", { cl: true, after: "," }),
      w("līberī", "nom", "līber", "free", "free", "nom. pl."),
      w("erimus", "verb", "sum", "be", "we will be", "1st pl. fut.", { after: "." })],
      [["trādunt", 2, "3rd pl. pres.", "tense", "English hides the future after “if”. Latin says it: <i>trādent</i>."],
       ["trādet", 2, "3rd sg. fut.", "number", "<i>Trādet</i> is for one. “They” is <b>-nt</b>: <i>trādent</i>."],
       ["sumus", 4, "1st pl. pres.", "tense", "<i>Sumus</i> is “we are”. “We will be” is <i>erimus</i>."]],
      ["if", "<i>Sī</i> opens its half, and the half stays whole: <i>sī pecūniam trādent</i>."],
      "Romans usually put the half with <i>sī</i> first: <i>Sī pecūniam trādent, līberī erimus.</i>",
      [{ say: "“We will be” is a future. Which time has the verb after “if”?", eliminates: "tense" },
       { say: "Who hands it over, one or many?" }],
      "Both halves look forward, so both verbs are futures: <i>trādent … erimus</i>. English says “will” only once."),

    q(10, "Unless the leader brings help, the city will fall.", null, [
      w("Nisi", null, "nisi", "unless; except", "unless", "conjunction", { cl: true }),
      w("dux", "nom", "dux", "leader", "the leader", "nom. sg.", { cl: true }),
      w("opem", "acc", "ops", "help, aid", "help", "acc. sg.", { cl: true }),
      w("feret", "verb", "ferō", "carry, bring; endure", "brings", "3rd sg. fut.", { cl: true, after: "," }),
      w("urbs", "nom", "urbs", "city", "the city", "nom. sg."),
      w("cadet", "verb", "cadō", "fall", "will fall", "3rd sg. fut.", { after: "." })],
      [["fert", 3, "3rd sg. pres.", "tense", "English hides the future after “unless”. Latin says it: <i>feret</i>."],
       ["ducem", 1, "acc. sg.", "who-whom", "<i>Ducem</i> is an object. The leader brings the help: <i>dux</i>."],
       ["cadat", 5, "3rd sg. pres. subjunctive", "mood", "<i>Cadat</i> is “would fall”. “Will fall” is a future: <i>cadet</i>."]],
      ["order", "<i>Nisi</i> opens its half, and the half stays whole: <i>nisi dux opem feret</i>."],
      "Romans usually put the half with <i>nisi</i> first: <i>Nisi dux opem feret, urbs cadet.</i>",
      [{ say: "The city “will fall”. Which time has the verb after “unless”?", eliminates: "tense" },
       { say: "Who brings, and what?" }],
      "<i>Nisi</i> is <i>sī</i> with a “not”. The futures stay: <i>feret … cadet</i>. And help is the singular, <i>opem</i>."),

    q(11, "If anyone flees, call (pl.) me!", null, [
      w("Sī", null, "sī", "if", "if", "conjunction", { cl: true }),
      w("quis", "nom", "quis", "anyone, anything", "anyone", "nom. sg.", { cl: true }),
      w("fugiet", "verb", "fugiō", "flee, hurry away", "flees", "3rd sg. fut.", { cl: true, after: "," }),
      w("mē", "acc", "ego", "I", "me", "acc. sg."),
      w("vocāte", "verb", "vocō", "call, summon", "call (pl.)", "imperative pl.", { after: "!" })],
      [["fugit", 2, "3rd sg. pres.", "tense", "English hides the future after “if”. Latin says it: <i>fugiet</i>."],
       ["vocā", 4, "imperative sg.", "command", "<i>Vocā</i> is said to one. To more than one: <i>vocāte</i>."],
       ["aliquis", 1, "nom. sg.", "lookalike", "After <i>sī</i> the <i>ali-</i> goes away: not <i>sī aliquis</i>, but <i>sī quis</i>.", "aliquis"]],
      ["if", "<i>Sī</i> opens its half, and the half stays whole: <i>sī quis fugiet</i>."],
      "Romans usually put the half with <i>sī</i> first: <i>Sī quis fugiet, mē vocāte!</i>",
      [{ say: "Nobody has fled yet. Which time has the verb after “if”?", eliminates: "tense" },
       { say: "Is the order given to one person or to more?" }],
      "A condition and then an order: <i>mē vocāte!</i> After <i>sī, nisi, nē</i> “anyone” is the short word <i>quis</i>."),

    q(12, "If the girls should refuse, the boys would laugh.", null, [
      w("Sī", null, "sī", "if", "if", "conjunction", { cl: true }),
      w("puellae", "nom", "puella", "girl", "the girls", "nom. pl.", { cl: true }),
      w("recūsent", "verb", "recūsō", "refuse", "(they) should refuse", "3rd pl. pres. subjunctive", { cl: true, after: "," }),
      w("puerī", "nom", "puer", "boy", "the boys", "nom. pl."),
      w("rīdeant", "verb", "rīdeō", "laugh, laugh at", "(they) would laugh", "3rd pl. pres. subjunctive", { after: "." })],
      [["recūsant", 2, "3rd pl. pres.", "mood", "<i>Recūsant</i> is a plain fact. “Should” needs a subjunctive: <i>recūsent</i>."],
       ["rīdērent", 4, "3rd pl. impf. subjunctive", "tense", "<i>Rīdērent</i> goes with <i>recūsārent</i>. Beside <i>recūsent</i>: <i>rīdeant</i>."],
       ["rīdeat", 4, "3rd sg. pres. subjunctive", "number", "<i>Rīdeat</i> is for one. The boys are many: <i>rīdeant</i>."]],
      ["if", "<i>Sī</i> opens its half, and the half stays whole: <i>sī puellae recūsent</i>."],
      "Romans usually put the half with <i>sī</i> first: <i>Sī puellae recūsent, puerī rīdeant.</i>",
      [{ say: "Both verbs tell a maybe: “should … would”. Which mood is that?", eliminates: "mood" },
       { say: "It may still happen. Which tense of the subjunctive says that?" }],
      "“Should … would” is a maybe: two present subjunctives, <i>recūsent</i> with <b>-e-</b> and <i>rīdeant</i> with <b>-ea-</b>."),

    q(13, "If the moon were bright, I would run.", null, [
      w("Sī", null, "sī", "if", "if", "conjunction", { cl: true }),
      w("lūna", "nom", "lūna", "moon", "the moon", "nom. sg.", { cl: true }),
      w("candida", "nom", "candidus", "shining, bright, white", "bright", "nom. sg.", { cl: true }),
      w("esset", "verb", "sum", "be", "were", "3rd sg. impf. subjunctive", { cl: true, after: "," }),
      w("currerem", "verb", "currō", "run, rush, move quickly", "I would run", "1st sg. impf. subjunctive", { after: "." })],
      [["erat", 3, "3rd sg. impf.", "mood", "<i>Erat</i> is “was”, a plain fact. “Were” says it is not so: <i>esset</i>."],
       ["fuisset", 3, "3rd sg. plup. subjunctive", "tense", "<i>Fuisset</i> looks back: “had been”. “Were” speaks of now: <i>esset</i>."],
       ["cucurrissem", 4, "1st sg. plup. subjunctive", "tense", "<i>Cucurrissem</i> is “I would have run”. “I would run” is <i>currerem</i>."]],
      ["if", "<i>Sī</i> opens its half, and the half stays whole: <i>sī lūna candida esset</i>."],
      "Romans usually put the half with <i>sī</i> first: <i>Sī lūna candida esset, currerem.</i>",
      [{ say: "The verb “were” says: it is not so, now. Which subjunctive?", eliminates: "tense" },
       { say: "It is built on the infinitive: <i>esse, currere</i>." }],
      "“Were … would”: it is dark, and nobody runs. Two imperfect subjunctives: <i>esset … currerem</i>."),

    q(14, "If they had handed over the book, I would have read.", null, [
      w("Sī", null, "sī", "if", "if", "conjunction", { cl: true }),
      w("librum", "acc", "liber", "book", "the book", "acc. sg.", { cl: true }),
      w("trādidissent", "verb", "trādō", "give over, hand down", "they had handed over", "3rd pl. plup. subjunctive", { cl: true, after: "," }),
      w("lēgissem", "verb", "legō", "read, choose", "I would have read", "1st sg. plup. subjunctive", { after: "." })],
      [["trādiderant", 2, "3rd pl. plup.", "mood", "<i>Trādiderant</i> is a plain fact. It was not so: <i>trādidissent</i>."],
       ["trāderent", 2, "3rd pl. impf. subjunctive", "tense", "<i>Trāderent</i> speaks of now. “Had” looks back: <i>trādidissent</i>."],
       ["legerem", 3, "1st sg. impf. subjunctive", "tense", "<i>Legerem</i> is “I would read”. “Would have” looks back: <i>lēgissem</i>."]],
      ["if", "<i>Sī</i> opens its half, and the half stays whole: <i>sī librum trādidissent</i>."],
      "Romans usually put the half with <i>sī</i> first: <i>Sī librum trādidissent, lēgissem.</i>",
      [{ say: "The verbs look back: “had … would have”. Which subjunctive?", eliminates: "tense" },
       { say: "It is built on the perfect infinitive: <i>trādidisse, lēgisse</i>." }],
      "It was not so, then: two pluperfect subjunctives, <i>trādidissent</i> and <i>lēgissem</i>, both with <b>-isse-</b>."),

    q(15, "If you (sg.) had dined, you (sg.) would sleep now.", null, [
      w("Sī", null, "sī", "if", "if", "conjunction", { cl: true }),
      w("cēnāvissēs", "verb", "cēnō", "dine", "you (sg.) had dined", "2nd sg. plup. subjunctive", { cl: true, after: "," }),
      w("nunc", null, "nunc", "now, at present", "now", "adverb"),
      w("dormīrēs", "verb", "dormiō", "sleep", "you (sg.) would sleep", "2nd sg. impf. subjunctive", { after: "." })],
      [["cēnāverās", 1, "2nd sg. plup.", "mood", "<i>Cēnāverās</i> is a plain fact. It was not so: <i>cēnāvissēs</i>."],
       ["cēnārēs", 1, "2nd sg. impf. subjunctive", "tense", "<i>Cēnārēs</i> speaks of now. “Had dined” looks back: <i>cēnāvissēs</i>."],
       ["dormīvissēs", 3, "2nd sg. plup. subjunctive", "tense", "<i>Dormīvissēs</i> looks back. <i>Nunc</i> is now: <i>dormīrēs</i>."]],
      ["if", "<i>Sī</i> opens its half, and the half stays whole: <i>sī cēnāvissēs</i>."],
      "Romans usually put the half with <i>sī</i> first: <i>Sī cēnāvissēs, nunc dormīrēs.</i>",
      [{ say: "The first verb was then, the second is now. Which subjunctives?", eliminates: "tense" },
       { say: "Which word in the sentence says “now”?" }],
      "Then and now in one sentence: no dinner then, <i>cēnāvissēs</i>, so no sleep now, <i>dormīrēs</i>.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["33l"] = {
    chapter: 33, grade: 9,
    method: [
      { title: "Fact or dream?", text: "“Is”, “will”: facts and promises, so indicatives. “Should”, “would”, “had … would have”: subjunctives." },
      { title: "The hidden future", text: "“If you (sg.) call, I will come”: both look forward, so Latin has two futures, vocābis and veniam." },
      { title: "Match both verbs", text: "should … would: present. were … would: imperfect. had … would have: pluperfect. The two go together." }
    ],
    files: [{
      id: "c33-lat", n: 15, title: "Say It in Latin",
      blurb: "Read the English, build the Latin: “If anyone flees …”.",
      briefing: [
        { mood: "wave", say: "Now the other way: a sentence in English, and Latin words to build it with. Some are traps." },
        { mood: "point", show: "recap", say: "My method: look at the half without “if” first. “Will”, “would” or “would have”? It gives the kind away." },
        { mood: "think", say: "Mind the hidden future. English says “if the leader brings”, Latin says <i>sī dux feret</i>: it has not happened yet." },
        { mood: "think", say: "“Anyone” after <i>sī</i> is <i>quis</i>, and “or” can be a tail on the second word: <b>-ve</b>. <i>Pater māterve</i> is “father or mother”." },
        { mood: "search", say: "Let’s build some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "if anyone flees, call (pl.)!: sī quis fugiet, vocāte!" },
        { k: "verb", text: "should refuse, would laugh: recūset, rīdeat." },
        { k: "verb", text: "were, would run: esset, currerem." },
        { k: "verb", text: "had dined, would sleep now: cēnāvissēs, nunc dormīrēs." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
