/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 40 (9th grade, Latin III), add-on "40l" (2.43).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["40l"] and has no other effect. The game loads it with the
 * files of chapter 40 (chapter 40's entry in js/courses.js names it in more) and adds its file after them.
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
 * A yes-or-no question opens with a word in -ne (ne: true), with "nōnne" (it expects "yes") or with "num" (it expects "no"; the
 * English has a "not" that Latin leaves out). Every word of such a question has cl: true: the order rule keeps the first word of a
 * clause first, and the other words are free.
 *   num after a verb of asking   "whether": it opens an indirect question (cl: true on its words)
 *   nē, ut after timeō, metuō,   a clause of fear (cl: true on its words): "that" is nē, "that ... not" is ut; the slip k
 *   vereor                       "meaning" is the one in the place of the other, k "mood" the future ("will see")
 *   a noun of description        a genitive ("of great patience") or an ablative ("with beautiful eyes") with its adjective; of is
 *                                the index of the noun it describes, so the two stay beside it
 *   tot ... quot                 "as many ... as": quot opens a half with a verb of its own (cl: true)
 *
 * CD_MORE["40l"] = {
 *   chapter: 40, grade: 9,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c40-lat  Say It in Latin: read the English as in the homework and build the Latin from word tiles; three
 *              phrases (vultū trīstī; praeter mētam; puer decem annōrum), then twelve sentences.
 *   ]
 * }
 *
 * Words: chapters 1 to 40 of the vocabulary file only. Every lemma is a headword of that file letter for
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
    var o = { id: "c40-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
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
    q(1, "with a sad face", "abl", [
      w("vultū", "abl", "vultus", "face, looks", "with a face", "abl. sg."),
      w("trīstī", "abl", "trīstis", "sad, sorrowful", "sad", "abl. sg.", { of: 0 })],
      [["vultuī", 0, "dat. sg.", "asked", "<i>Vultuī</i> is “to a face”. “With a sad face” is an ablative: <i>vultū</i>."],
       ["vultibus", 0, "abl. pl.", "noun-number", "<i>Vultibus</i> is several faces. One: <i>vultū</i>."],
       ["trīste", 1, "acc. sg.", "describes", "<i>Trīste</i> is neuter. The ablative of <i>trīstis</i> ends in <b>-ī</b>: <i>trīstī</i>."]],
      null,
      "Romans put <i>trīstis</i> before its noun or after it: <i>vultū trīstī</i>.",
      [{ say: "“With a sad face” tells how someone looks. Which case says it with no preposition?", eliminates: "asked" },
       { say: "<i>Vultus</i> is of the fourth declension. How does its ablative end?" }],
      "An ablative with its adjective describes a person: <i>vultū trīstī</i>. <i>Vultus</i> goes like <i>frūctus</i>, with <b>-ū</b>."),

    q(2, "beyond the turning point", "acc", [
      w("praeter", null, "praeter", "besides, except, beyond, past", "beyond", "preposition"),
      w("mētam", "acc", "mēta", "turning point, goal; limit", "the turning point", "acc. sg.")],
      [["mētā", 1, "abl. sg.", "asked", "<i>Mētā</i> is an ablative. <i>Praeter</i> wants an accusative: <i>mētam</i>."],
       ["mētās", 1, "acc. pl.", "noun-number", "<i>Mētās</i> is several. One turning point: <i>mētam</i>."],
       ["mētae", 1, "gen. sg.", "asked", "<i>Mētae</i> is “of the turning point”. After <i>praeter</i> it is <i>mētam</i>."]],
      ["order", "<i>Praeter</i> stands before its noun: <i>praeter mētam</i>."],
      "A Roman puts <i>praeter</i> right before its noun: <i>praeter mētam</i>.",
      [{ say: "Which case stands beside <i>praeter</i>?", eliminates: "asked" },
       { say: "The <i>mēta</i> is the post where racing horses turned. Is it one here, or several?" }],
      "<i>Praeter</i> always has an accusative. <i>Mēta</i> is the post at the end of a racetrack, so it is a “goal” too."),

    q(3, "a boy of ten years", "nom", [
      w("puer", "nom", "puer", "boy", "a boy", "nom. sg."),
      w("decem", "gen", "decem", "ten", "ten", "gen. pl.", { of: 2 }),
      w("annōrum", "gen", "annus", "year", "of years", "gen. pl.", { of: 0 })],
      [["annī", 2, "gen. sg.", "noun-number", "<i>Annī</i> is “of a year”. Ten years are several: <i>annōrum</i>."],
       ["annōs", 2, "acc. pl.", "asked", "<i>Decem annōs</i> is “for ten years”. “Of ten years” is a genitive: <i>annōrum</i>."],
       ["puerī", 0, "nom. pl.", "noun-number", "<i>Puerī</i> is “boys”. One boy: <i>puer</i>."]],
      ["describes", "<i>Decem annōrum</i> describes the boy, so the two words stand together beside <i>puer</i>."],
      "Romans usually put the age after the person: <i>puer decem annōrum</i>.",
      [{ say: "“Of ten years”: which case says “of”?", eliminates: "asked" },
       { say: "<i>Decem</i> never changes its ending. So which word has to show the case?" }],
      "A genitive with a number tells someone’s age: <i>puer decem annōrum</i>. English also says “a ten-year-old boy”."),

    q(4, "Do you (sg.) hear our neighbor?", null, [
      w("Audīsne", "verb", "audiō", "hear, listen to", "do you (sg.) hear", "2nd sg. pres.", { ne: true, cl: true }),
      w("vīcīnum", "acc", "vīcīnus", "neighbor", "neighbor", "acc. sg.", { cl: true }),
      w("nostrum", "acc", "noster", "our, ours", "our", "acc. sg.", { of: 1, cl: true, after: "?" })],
      [["audītisne", 0, "2nd pl. pres.", "number", "<i>Audītisne</i> asks several people: “do you (pl.) hear”. One: <i>audīsne</i>."],
       ["audīvistīne", 0, "2nd sg. perf.", "tense", "<i>Audīvistīne</i> is “did you (sg.) hear”. Now: <i>audīsne</i>."],
       ["vīcīnus", 1, "nom. sg.", "asked", "<i>Vīcīnus</i> would be the one who hears. The one you (sg.) hear is an accusative: <i>vīcīnum</i>."]],
      ["order", "The word with <i>-ne</i> stands first, <i>audīsne</i>, and <i>nostrum</i> beside its noun."],
      "A Roman puts the word with <i>-ne</i> first: <i>Audīsne vīcīnum nostrum?</i>",
      [{ say: "Look at the verb. “Do you (sg.) hear”: now, or in the past?", eliminates: "tense" },
       { say: "It is a plain question with no hint of the answer. What does Latin add to its first word?" }],
      "<i>-ne</i> on the first word asks a yes-or-no question. <i>Audīs</i> is “you (sg.) hear”, <i>audīsne</i> “do you (sg.) hear?”"),

    q(5, "You (pl.) see the queen’s tears, don’t you?", null, [
      w("Nōnne", null, "nōnne", "expects “yes”", "…, don’t you?", "adverb", { cl: true }),
      w("lacrimās", "acc", "lacrima", "tear", "tears", "acc. pl.", { cl: true }),
      w("rēgīnae", "gen", "rēgīna", "queen", "the queen’s", "gen. sg.", { of: 1, cl: true }),
      w("vidētis", "verb", "videō", "see", "you (pl.) see", "2nd pl. pres.", { cl: true, after: "?" })],
      [["num", 0, "adverb", "meaning", "<i>Num</i> expects the answer “no”. “Don’t you?” expects “yes”: <i>nōnne</i>.", "num"],
       ["rēgīnam", 2, "acc. sg.", "asked", "<i>Rēgīnam</i> would be the one you (pl.) see. “The queen’s” is a genitive: <i>rēgīnae</i>."],
       ["vident", 3, "3rd pl. pres.", "person", "<i>Vident</i> is “they see”. “You (pl.) see” is <i>vidētis</i>."]],
      ["order", "<i>Nōnne</i> opens the question, and <i>rēgīnae</i> stands beside <i>lacrimās</i>."],
      "A Roman puts <i>nōnne</i> first, and usually the verb last: <i>Nōnne lacrimās rēgīnae vidētis?</i>",
      [{ say: "Look at the verb “see”: is it “you (pl.)”, or “they”?", eliminates: "person" },
       { say: "“Don’t you?” expects the answer “yes”. Which word opens such a question?" }],
      "“…, don’t you?” expects “yes”, so the question opens with <i>nōnne</i>. It stands for the whole short question."),

    q(6, "You (sg.) do not fear my nose, do you?", null, [
      w("Num", null, "num", "expects “no”; whether", "…, do you?", "adverb", { cl: true }),
      w("nāsum", "acc", "nāsus", "nose", "nose", "acc. sg.", { cl: true }),
      w("meum", "acc", "meus", "my", "my", "acc. sg.", { of: 1, cl: true }),
      w("timēs", "verb", "timeō", "fear, be afraid (of)", "you (sg.) fear", "2nd sg. pres.", { cl: true, after: "?" })],
      [["nōnne", 0, "adverb", "meaning", "<i>Nōnne</i> expects “yes”. “You do not …, do you?” expects “no”: <i>num</i>.", "nōnne"],
       ["nōn", 0, "adverb", "meaning", "<i>Nōn</i> would make a plain statement. The “not” and “do you?” are both in <i>num</i>.", "nōn"],
       ["timētis", 3, "2nd pl. pres.", "number", "<i>Timētis</i> speaks to several: “you (pl.) fear”. One: <i>timēs</i>."]],
      ["order", "<i>Num</i> opens the question, and <i>meum</i> stands beside <i>nāsum</i>."],
      "A Roman puts <i>num</i> first, and usually the verb last: <i>Num nāsum meum timēs?</i>",
      [{ say: "Look at the verb “fear”: is one person asked, or several?", eliminates: "number" },
       { say: "“You do not …, do you?” expects the answer “no”. Which word opens such a question?" }],
      "“You do not …, do you?” expects “no”: <i>num</i>. English has a “not”, but Latin has no <i>nōn</i> here."),

    q(7, "The queen asks whether the priest is coming.", null, [
      w("Rēgīna", "nom", "rēgīna", "queen", "the queen", "nom. sg."),
      w("rogat", "verb", "rogō", "ask", "asks", "3rd sg. pres."),
      w("num", null, "num", "expects “no”; whether", "whether", "adverb", { cl: true }),
      w("sacerdōs", "nom", "sacerdōs", "priest", "the priest", "nom. sg.", { cl: true }),
      w("veniat", "verb", "veniō", "come", "is coming", "3rd sg. pres. subjunctive", { cl: true, after: "." })],
      [["venit", 4, "3rd sg. pres.", "mood", "<i>Venit</i> is a plain fact. An indirect question has a subjunctive: <i>veniat</i>."],
       ["venīret", 4, "3rd sg. impf. subjunctive", "tense", "<i>Venīret</i> stands after a past verb. After <i>rogat</i> it is <i>veniat</i>."],
       ["sī", 2, "conjunction", "meaning", "<i>Sī</i> opens a condition. “Whether” after a verb of asking is <i>num</i>.", "sī"]],
      ["order", "<i>Num</i> opens its clause, and the clause stays whole: <i>num sacerdōs veniat</i>."],
      "Romans usually put the verb last in its clause: <i>Rēgīna rogat num sacerdōs veniat</i>.",
      [{ say: "“Whether the priest is coming” hangs on “asks”. Which mood does its verb have?", eliminates: "mood" },
       { say: "Which word is “whether” after a verb of asking?" }],
      "After a verb of asking “whether” is <i>num</i>. There it expects neither “yes” nor “no”, and the verb is a subjunctive."),

    q(8, "We were afraid that the boys would not be silent.", null, [
      w("Verēbāmur", "verb", "vereor", "fear, be afraid of", "we were afraid", "1st pl. impf. deponent"),
      w("ut", null, "ut", "as, just as, when", "that … not", "conjunction", { cl: true }),
      w("puerī", "nom", "puer", "boy", "the boys", "nom. pl.", { cl: true }),
      w("tacērent", "verb", "taceō", "be silent, leave unmentioned", "(they) would be silent", "3rd pl. impf. subjunctive", { cl: true, after: "." })],
      [["nē", 1, "conjunction", "meaning", "After a verb of fearing <i>nē</i> is “that”. “That … not” is <i>ut</i>.", "nē"],
       ["taceant", 3, "3rd pl. pres. subjunctive", "tense", "<i>Taceant</i> stands after a present verb. After <i>verēbāmur</i> it is <i>tacērent</i>."],
       ["tacēret", 3, "3rd sg. impf. subjunctive", "number", "<i>Tacēret</i> is for one person. The boys are several: <i>tacērent</i>."]],
      ["order", "<i>Ut</i> opens its clause, and the clause stays whole: <i>ut puerī tacērent</i>."],
      "Romans usually put the verb last in its clause: <i>Verēbāmur ut puerī tacērent</i>.",
      [{ say: "Look at the first verb. “We were afraid” is past. Which subjunctive follows it?", eliminates: "tense" },
       { say: "Which word is “that … not” after a verb of fearing?" }],
      "After a verb of fearing <i>ut</i> is “that … not”. We wished for silence, and feared that it would not come."),

    q(9, "I fear that the tyrant will see us.", null, [
      w("Timeō", "verb", "timeō", "fear, be afraid (of)", "I fear", "1st sg. pres."),
      w("nē", null, "nē", "not", "that", "conjunction", { cl: true }),
      w("tyrannus", "nom", "tyrannus", "absolute ruler, tyrant", "the tyrant", "nom. sg.", { cl: true }),
      w("nōs", "acc", "ego", "I", "us", "acc. pl.", { cl: true }),
      w("videat", "verb", "videō", "see", "will see", "3rd sg. pres. subjunctive", { cl: true, after: "." })],
      [["ut", 1, "conjunction", "meaning", "After a verb of fearing <i>ut</i> is “that … not”. “That” is <i>nē</i>.", "ut"],
       ["vidēbit", 4, "3rd sg. fut.", "mood", "<i>Vidēbit</i> is “will see” in a plain statement. After <i>timeō nē</i> it is a subjunctive: <i>videat</i>."],
       ["nōbīs", 3, "dat. pl.", "asked", "<i>Nōbīs</i> is “to us”. The ones he sees are an accusative: <i>nōs</i>."]],
      ["order", "<i>Nē</i> opens its clause, and the clause stays whole: <i>nē tyrannus nōs videat</i>."],
      "Romans usually put the verb last in its clause: <i>Timeō nē tyrannus nōs videat</i>.",
      [{ say: "“Will see” hangs on a verb of fearing. Which mood does such a clause have?", eliminates: "mood" },
       { say: "Which word is “that” after a verb of fearing? It is the reverse of what you expect." }],
      "English says “will see”, but a clause of fear has the present subjunctive: <i>videat</i>. “That” is <i>nē</i>."),

    q(10, "Finally the priest found the bronze.", null, [
      w("Postrēmum", null, "postrēmum", "after all, finally", "finally", "adverb"),
      w("sacerdōs", "nom", "sacerdōs", "priest", "the priest", "nom. sg."),
      w("aes", "acc", "aes", "bronze", "the bronze", "acc. sg."),
      w("repperit", "verb", "reperiō", "find, discover", "found", "3rd sg. perf.", { after: "." })],
      [["reperit", 3, "3rd sg. pres.", "tense", "<i>Reperit</i>, with one <b>p</b>, is “finds”. “Found” is <i>repperit</i>."],
       ["repperērunt", 3, "3rd pl. perf.", "number", "<i>Repperērunt</i> is for several people. One priest: <i>repperit</i>."],
       ["aere", 2, "abl. sg.", "asked", "<i>Aere</i> is “with bronze”. What the priest found is an accusative: <i>aes</i>."]],
      null,
      "Romans usually put the verb last: <i>Postrēmum sacerdōs aes repperit</i>.",
      [{ say: "Look at the verb. “Found”: now, or in the past?", eliminates: "tense" },
       { say: "<i>Aes, aeris</i> is neuter. What does its accusative look like?" }],
      "The accusative of a neuter noun is the same as its nominative: <i>aes</i>. <i>Reperiō</i> has <i>repperī</i> in the perfect."),

    q(11, "The mistress is a woman of great patience.", null, [
      w("Domina", "nom", "domina", "mistress, lady", "the mistress", "nom. sg."),
      w("fēmina", "nom", "fēmina", "woman", "a woman", "nom. sg."),
      w("magnae", "gen", "magnus", "large, great; important", "great", "gen. sg.", { of: 3 }),
      w("patientiae", "gen", "patientia", "suffering; patience, endurance", "of patience", "gen. sg.", { of: 1 }),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres.", { after: "." })],
      [["magna", 2, "nom. sg.", "describes", "<i>Magna</i> goes with <i>fēmina</i>. It is the patience that is great: <i>magnae</i>."],
       ["patientiam", 3, "acc. sg.", "asked", "<i>Patientiam</i> is an accusative. “Of great patience” is a genitive: <i>patientiae</i>."],
       ["erat", 4, "3rd sg. impf.", "tense", "<i>Erat</i> is “was”. “Is” is <i>est</i>."]],
      ["describes", "<i>Magnae patientiae</i> describes the woman, so the two words stand together beside <i>fēmina</i>."],
      "Romans usually put the verb last: <i>Domina fēmina magnae patientiae est</i>.",
      [{ say: "Look at the verb. “Is”: now, or before?", eliminates: "tense" },
       { say: "“Of great patience” tells what kind of woman she is. Which case is it?" }],
      "What kind of person someone is can stand in the genitive, always with an adjective: <i>magnae patientiae</i>."),

    q(12, "My wife is a woman with beautiful eyes.", null, [
      w("Uxor", "nom", "uxor", "wife", "wife", "nom. sg."),
      w("mea", "nom", "meus", "my", "my", "nom. sg.", { of: 0 }),
      w("fēmina", "nom", "fēmina", "woman", "a woman", "nom. sg."),
      w("pulchrīs", "abl", "pulcher", "beautiful, handsome", "beautiful", "abl. pl.", { of: 4 }),
      w("oculīs", "abl", "oculus", "eye", "with eyes", "abl. pl.", { of: 2 }),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres.", { after: "." })],
      [["oculōs", 4, "acc. pl.", "asked", "<i>Oculōs</i> is an accusative. “With beautiful eyes” is an ablative: <i>oculīs</i>."],
       ["pulchra", 3, "nom. sg.", "describes", "<i>Pulchra</i> goes with <i>fēmina</i>. It is the eyes that are beautiful: <i>pulchrīs</i>."],
       ["meus", 1, "nom. sg.", "gender", "<i>Meus</i> is masculine. <i>Uxor</i> is feminine: <i>mea</i>."]],
      ["describes", "<i>Pulchrīs oculīs</i> describes the woman, so the two words stand together beside <i>fēmina</i>."],
      "Romans usually put the verb last: <i>Uxor mea fēmina pulchrīs oculīs est</i>.",
      [{ say: "“With beautiful eyes” needs no <i>cum</i>, only an ending. Which case is it?", eliminates: "asked" },
       { say: "What is beautiful in this sentence, the woman or the eyes?" }],
      "How a person looks is often an ablative with its adjective and no <i>cum</i>: <i>pulchrīs oculīs</i>."),

    q(13, "You (sg.) have as many friends as I have.", null, [
      w("Tot", "acc", "tot", "so many, as many", "as many", "acc. pl.", { of: 1 }),
      w("amīcōs", "acc", "amīcus", "friend", "friends", "acc. pl."),
      w("habēs", "verb", "habeō", "have, hold", "you (sg.) have", "2nd sg. pres."),
      w("quot", "acc", "quot", "how many, as many as", "as", "acc. pl.", { cl: true }),
      w("ego", "nom", "ego", "I", "I", "nom. sg.", { cl: true }),
      w("habeō", "verb", "habeō", "have, hold", "I have", "1st sg. pres.", { cl: true, after: "." })],
      [["habet", 2, "3rd sg. pres.", "person", "<i>Habet</i> is “he / she / it has”. “You (sg.) have” is <i>habēs</i>."],
       ["amīcī", 1, "nom. pl.", "asked", "<i>Amīcī</i> would be a subject. What you (sg.) have is an accusative: <i>amīcōs</i>."],
       ["habuī", 5, "1st sg. perf.", "tense", "<i>Habuī</i> is “I had”. “I have” is <i>habeō</i>."]],
      ["order", "<i>Quot</i> opens its half, <i>quot ego habeō</i>, and <i>tot</i> stands beside <i>amīcōs</i>."],
      "Romans usually put the verb last in each half: <i>Tot amīcōs habēs quot ego habeō</i>.",
      [{ say: "Look at the second verb. “As I have”: now, or before?", eliminates: "tense" },
       { say: "“As many … as” is a pair in Latin too. Which two words are the partners?" }],
      "“As many … as” is the pair <i>tot … quot</i>. Neither of the two ever changes its ending."),

    q(14, "We suppose that the king is just.", null, [
      w("Opīnāmur", "verb", "opīnor", "suppose", "we suppose", "1st pl. pres. deponent"),
      w("rēgem", "acc", "rēx", "king", "that the king", "acc. sg.", { stmt: 3 }),
      w("iūstum", "acc", "iūstus", "just, right", "just", "acc. sg."),
      w("esse", "verb", "sum", "be", "is", "infinitive", { stmt: 1, after: "." })],
      [["rēx", 1, "nom. sg.", "asked", "<i>Rēx</i> is the subject of a plain sentence. An infinitive’s subject is accusative: <i>rēgem</i>."],
       ["est", 3, "3rd sg. pres.", "infinitive", "<i>Est</i> has a person. After a verb of thinking Latin has the infinitive: <i>esse</i>."],
       ["opīnantur", 0, "3rd pl. pres. deponent", "person", "<i>Opīnantur</i> is “they suppose”. “We suppose” is <i>opīnāmur</i>."]],
      null,
      "Romans often put the head verb before its statement: <i>Opīnāmur rēgem iūstum esse</i>.",
      [{ say: "Look at the verb “suppose”: is it “we”, or “they”?", eliminates: "person" },
       { say: "Latin has no word for “that” here. Which case is the subject of an infinitive?" }],
      "<i>Opīnor</i> is a deponent and a verb of thinking, so an accusative with an infinitive follows: <i>rēgem iūstum esse</i>."),

    q(15, "The long journey tires my parents.", null, [
      w("Iter", "nom", "iter", "road, route, journey", "journey", "nom. sg."),
      w("longum", "nom", "longus", "long", "long", "nom. sg.", { of: 0 }),
      w("parentēs", "acc", "parēns", "parent", "parents", "acc. pl."),
      w("meōs", "acc", "meus", "my", "my", "acc. pl.", { of: 2 }),
      w("fatīgat", "verb", "fatīgō", "weary, tire out", "tires", "3rd sg. pres.", { after: "." })],
      [["longa", 1, "nom. sg.", "gender", "<i>Longa</i> is feminine. <i>Iter</i> is neuter: <i>longum</i>."],
       ["fatīgant", 4, "3rd pl. pres.", "number", "<i>Fatīgant</i> has a plural subject. The journey is one: <i>fatīgat</i>."],
       ["parentibus", 2, "dat. pl.", "asked", "<i>Parentibus</i> is “to the parents”. The ones it tires are an accusative: <i>parentēs</i>."]],
      ["describes", "<i>Longum</i> stands beside <i>iter</i>, and <i>meōs</i> beside <i>parentēs</i>."],
      "Romans usually put the verb last: <i>Iter longum parentēs meōs fatīgat</i>.",
      [{ say: "Look at the verb “tires”: does one thing do it, or several?", eliminates: "number" },
       { say: "<i>Iter, itineris</i> is neuter. Which form of <i>longus</i> goes with it?" }],
      "<i>Iter</i> is neuter, so it is <i>iter longum</i>. The verb agrees with it, not with the parents: <i>fatīgat</i>.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["40l"] = {
    chapter: 40, grade: 9,
    method: [
      { title: "Open the question", text: "No hint of the answer: -ne on the first word. “…, don’t you?” is nōnne, “…, do you?” is num." },
      { title: "Open the clause", text: "“I fear that” is timeō nē, “I fear that … not” is timeō ut. The verb is a subjunctive." },
      { title: "Describe a person", text: "“Of great patience” is a genitive, “with beautiful eyes” an ablative, both with the adjective." }
    ],
    files: [{
      id: "c40-lat", n: 15, title: "Say It in Latin",
      blurb: "Read the English, build the Latin: “I fear that the tyrant will see us”.",
      briefing: [
        { mood: "wave", say: "Now the other way: a sentence in English, and Latin words to build it with. Some are traps." },
        { mood: "point", show: "recap", say: "My method: I ask which answer the speaker expects. That gives me the first word of the question." },
        { mood: "think", say: "“You do not …, do you?” is <i>num</i>. English has a “not” there, but Latin has no <i>nōn</i>." },
        { mood: "think", say: "“I fear that” is <i>timeō nē</i>, and “I fear that … not” is <i>timeō ut</i>. English “will” becomes a subjunctive." },
        { mood: "search", say: "Let’s build some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "you (pl.) see, don’t you? nōnne vidētis?" },
        { k: "verb", text: "you (sg.) do not fear, do you? num timēs?" },
        { k: "verb", text: "I fear that you (sg.) will see: timeō nē videās." },
        { k: "abl", text: "with beautiful eyes: pulchrīs oculīs." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
