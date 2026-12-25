/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 24 (8th grade, Latin II), add-on "24l" (2.27).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["24l"] and has no other effect. The game loads it with the
 * files of chapter 24 (chapter 24's entry in js/courses.js names it in more) and adds its file after them: the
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
 *                lemma), the form f, the slip k (number, noun-number, who-whom, whose, asked, preposition,
 *                gender, tense, meaning, participle), say what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in an order the order rule
 *                does not accept (left out where every order is right)
 *   usual        how Romans would usually say it, where more orders are right
 * Each word has its dictionary meaning g (shown on a tap before the answer), its meaning in this sentence en
 * and its form f. A describing word and a genitive have of, the index of their noun in words.
 *
 * The ablative absolute is two words: a noun and a participle (locō inventō) or two nouns (Cicerōne cōnsule).
 * Each carries abs, the index of the other; the participle also has of. In a sentence the pair stands alone
 * before its comma, and the words of a comma part stay together, in either order; as a phrase it is the pair
 * alone, with case abl. The English says it word for word: "with the place found".
 *
 * The -ndus form with a form of sum is one verb in two words, as the perfect passive is: each carries pv, the
 * index of the other, and both carry the form ("3rd sg. pres. periphrastic") and the English of the pair ("has
 * to be accepted"); the form of sum has of, so the two stand side by side. The one who has to do it stands in
 * the dative with no preposition ("by the boy": puerō); the tile ā beside it is a trap.
 *
 * CD_MORE["24l"] = {
 *   chapter: 24, grade: 8,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c24-lat  Say It in Latin: read the English as on the class's quizzes and build the Latin from word
 *              tiles; four phrases (two ablative absolutes, locō inventō and imperātōre veniente; a neuter
 *              noun with magnus; a genitive), then sentences: the ablative absolute with a perfect participle
 *              (timōre expulsō), a present participle (mātre audiente) and two nouns (Cicerōne cōnsule), each
 *              pair agreeing in gender and number; -ndus with erit, est and sunt, agreeing with its subject,
 *              against the perfect passive; the dative of the doer with no ā; the imperfect beside an
 *              absolute; the three compounds of capiō (accipiō, excipiō, recipiō) and re-; fābula, imperātor,
 *              imperium, servus, sōlācium, expellō, nārrō, pellō, rīdeō.
 *   ]
 * }
 *
 * Words: chapters 1 to 24 of the vocabulary file only. Every lemma is a headword of that file letter for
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
    var o = { id: "c24-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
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
  /** the -ndus form and its form of sum: two words, one verb (i: the index of the -ndus form in words) */
  function nd(i, form, lemma, g, sum, en, f) {
    return [w(form, "verb", lemma, g, en, f, { pv: i + 1 }),
      w(sum, "verb", "sum", "be", en, f, { pv: i, of: i, after: "." })];
  }

  var QUESTIONS = [
    q(1, "with the place found", "abl", [
      w("locō", "abl", "locus", "place; passage in literature", "with the place", "abl. sg.", { abs: 1 }),
      w("inventō", "abl", "inveniō", "come upon, find", "found", "abl. sg. perf. participle", { of: 0, abs: 0 })],
      [["inventā", 1, "abl. sg. perf. participle", "gender", "<i>Inventā</i> is feminine. <i>Locus</i> is masculine: <i>inventō</i>."],
       ["inveniente", 1, "abl. sg. pres. participle", "participle", "<i>Inveniente</i> is “finding”. “Found”, done to the place: <i>inventō</i>."],
       ["locus", 0, "nom. sg.", "asked", "<i>Locus</i> is the subject form. “With the place found” is an ablative pair: <i>locō</i>."]],
      null,
      "Romans usually put the noun first: <i>locō inventō</i>.",
      [{ say: "“With the place found”: both words stand in one case. Which case says “with”?", eliminates: "asked" },
       { say: "“Found”: was it done to the place, or is the place doing it?" }],
      "An ablative absolute: the noun and its participle both in the ablative, masculine singular: <i>locō inventō</i>."),

    q(2, "with the general coming", "abl", [
      w("imperātōre", "abl", "imperātor", "general, emperor", "with the general", "abl. sg.", { abs: 1 }),
      w("veniente", "abl", "veniō", "come", "coming", "abl. sg. pres. participle", { of: 0, abs: 0 })],
      [["ventūrō", 1, "abl. sg. fut. participle", "participle", "<i>Ventūrō</i> is “about to come”. “Coming”, right then: <i>veniente</i>."],
       ["venientibus", 1, "abl. pl. pres. participle", "noun-number", "<i>Venientibus</i> is for several. One general: <i>veniente</i>."],
       ["imperātōrem", 0, "acc. sg.", "asked", "<i>Imperātōrem</i> is the object form. “With the general coming” is an ablative pair: <i>imperātōre</i>."]],
      null,
      "Romans usually put the noun first: <i>imperātōre veniente</i>.",
      [{ say: "“With the general coming”: both words stand in one case. Which case says “with”?", eliminates: "asked" },
       { say: "“Coming”: is he on his way now, or only about to come?" }],
      "In an ablative absolute the present participle ends in <b>-e</b>: <i>imperātōre veniente</i>, both ablative singular."),

    q(3, "a great comfort", "nom", [
      w("magnum", "nom", "magnus", "large, great", "great", "nom. sg.", { of: 1 }),
      w("sōlācium", "nom", "sōlācium", "comfort, relief", "a comfort", "nom. sg.")],
      [["magnus", 0, "nom. sg.", "gender", "<i>Magnus</i> is masculine. <i>Sōlācium</i> is neuter: <i>magnum</i>."],
       ["magna", 0, "nom. sg.", "gender", "<i>Magna</i> here would be feminine. <i>Sōlācium</i> is neuter and one: <i>magnum</i>."],
       ["sōlācia", 1, "nom. pl.", "noun-number", "<i>Sōlācia</i> is several comforts. One: <i>sōlācium</i>."]],
      null,
      "Romans usually put <i>magnus</i>, a word of size, before its noun: <i>magnum sōlācium</i>.",
      [{ say: "“A great comfort” is in the subject case. <i>Sōlācium</i> is neuter: which “great” fits it?", eliminates: "gender" },
       { say: "A comfort: one, or more?" }],
      "<i>Sōlācium</i> is neuter, so “great” is neuter too: <i>magnum</i>. One comfort: both singular."),

    q(4, "the general’s command", "nom", [
      w("imperium", "nom", "imperium", "authority, command, control", "the command", "nom. sg."),
      w("imperātōris", "gen", "imperātor", "general, emperor", "of the general", "gen. sg.", { of: 0 })],
      [["imperātōrī", 1, "dat. sg.", "whose", "<i>Imperātōrī</i> is the dative: to the general. “The general’s” is the genitive: <i>imperātōris</i>."],
       ["imperātōrum", 1, "gen. pl.", "noun-number", "<i>Imperātōrum</i> is of the generals, several. One general: <i>imperātōris</i>."],
       ["imperia", 0, "nom. pl.", "noun-number", "<i>Imperia</i> is several commands. One: <i>imperium</i>."]],
      null,
      "Romans usually put the owner after the thing owned: <i>imperium imperātōris</i>.",
      [{ say: "“The general’s”: which case says whose?", eliminates: "whose" },
       { say: "One general and one command, or more?" }],
      "“The general’s” says whose: the genitive, <i>imperātōris</i>. <i>Imperium</i> is the command itself."),

    q(5, "Stories drive cares away.", null, [
      w("Fābulae", "nom", "fābula", "story, tale; play", "stories", "nom. pl."),
      w("cūrās", "acc", "cūra", "care, attention, anxiety", "cares", "acc. pl."),
      w("pellunt", "verb", "pellō", "push; drive out", "(they) drive away", "3rd pl. pres.", { after: "." })],
      [["pellit", 2, "3rd sg. pres.", "number", "<i>Pellit</i> is for one. Several stories: <i>pellunt</i>."],
       ["pepulērunt", 2, "3rd pl. perf.", "tense", "<i>Pepulērunt</i> is “drove away”, done. “Drive away”, now: <i>pellunt</i>."],
       ["cūrae", 1, "nom. pl.", "who-whom", "<i>Cūrae</i> is the subject form. The cares are driven away, the object: <i>cūrās</i>."]],
      null,
      "Romans usually put the verb last: <i>Fābulae cūrās pellunt</i>.",
      [{ say: "Look at the verb “drive away”: one story, or several?", eliminates: "number" },
       { say: "Who drives away, and what is driven away? Which is the object?" }],
      "<i>Fābulae</i>, several, is the subject, so the verb is <i>pellunt</i>. The cares are the object: <i>cūrās</i>."),

    q(6, "The slave took back the book.", null, [
      w("Servus", "nom", "servus", "slave (m.)", "the slave", "nom. sg."),
      w("librum", "acc", "liber", "book", "the book", "acc. sg."),
      w("recēpit", "verb", "recipiō", "take back, regain; receive", "took back", "3rd sg. perf.", { after: "." })],
      [["recipit", 2, "3rd sg. pres.", "tense", "<i>Recipit</i> is “takes back”, now. “Took back”, done, has long <b>ē</b>: <i>recēpit</i>."],
       ["accēpit", 2, "3rd sg. perf.", "meaning", "<i>Accēpit</i> is “received”. “Took back” has <b>re-</b>, “back”: <i>recēpit</i>.", "accipiō"],
       ["excēpit", 2, "3rd sg. perf.", "meaning", "<i>Excēpit</i> is “took out”. “Took back” has <b>re-</b>, “back”: <i>recēpit</i>.", "excipiō"],
       ["recēpērunt", 2, "3rd pl. perf.", "number", "<i>Recēpērunt</i> is for several. One slave: <i>recēpit</i>."]],
      null,
      "Romans usually put the verb last: <i>Servus librum recēpit</i>.",
      [{ say: "Look at the verb “took back”: which little piece in front says “back”?", eliminates: "meaning" },
       { say: "“Took”: is it going on now, or done? Look at the long mark." }],
      "<b>Re-</b> says “back”: <i>recipiō</i>, take back. Its perfect has long <b>ē</b>: <i>recēpit</i>, took back."),

    q(7, "With fear driven out, the citizens were laughing.", null, [
      w("Timōre", "abl", "timor", "fear", "with fear", "abl. sg.", { abs: 1 }),
      w("expulsō", "abl", "expellō", "drive out, expel", "driven out", "abl. sg. perf. participle", { of: 0, abs: 0, after: "," }),
      w("cīvēs", "nom", "cīvis", "citizen", "the citizens", "nom. pl."),
      w("rīdēbant", "verb", "rīdeō", "laugh, laugh at", "(they) were laughing", "3rd pl. impf.", { after: "." })],
      [["expellente", 1, "abl. sg. pres. participle", "participle", "<i>Expellente</i> is “driving out”. “Driven out”, done to the fear: <i>expulsō</i>."],
       ["expulsā", 1, "abl. sg. perf. participle", "gender", "<i>Expulsā</i> is feminine. <i>Timor</i> is masculine: <i>expulsō</i>."],
       ["timor", 0, "nom. sg.", "who-whom", "<i>Timor</i> is the subject form. The citizens are the subject; “with fear” is the ablative: <i>timōre</i>."],
       ["rīdent", 3, "3rd pl. pres.", "tense", "<i>Rīdent</i> is “laugh”, now. “Were laughing” has <b>-bā-</b>: <i>rīdēbant</i>."]],
      ["order", "<i>Timōre expulsō</i> is one pair: keep its two words side by side."],
      "Romans usually put the ablative absolute first: <i>Timōre expulsō, cīvēs rīdēbant</i>.",
      [{ say: "Look at the verb “were laughing”: now, or going on in the past?", eliminates: "tense" },
       { say: "“Driven out”: was it done to the fear, or is the fear doing it?" }],
      "“With fear driven out” is an ablative absolute: <i>timōre expulsō</i>, both ablative, masculine singular."),

    q(8, "The story will have to be told.", null, [
      w("Fābula", "nom", "fābula", "story, tale; play", "the story", "nom. sg.")].concat(
      nd(1, "nārranda", "nārrō", "tell, report, narrate", "erit", "will have to be told", "3rd sg. fut. periphrastic")),
      [["nārrāta", 1, "3rd sg. fut. perf. passive", "tense", "<i>Nārrāta erit</i> is “will have been told”. “Will have to be told” needs <b>-nd-</b>: <i>nārranda</i>."],
       ["nārrandus", 1, "3rd sg. fut. periphrastic", "gender", "<i>Nārrandus</i> is masculine. <i>Fābula</i> is feminine: <i>nārranda</i>."],
       ["fābulae", 0, "nom. pl.", "noun-number", "<i>Fābulae</i> is several stories. One: <i>fābula</i>."]],
      ["order", "Here <i>nārranda</i> and <i>erit</i> stand side by side: one verb, “will have to be told”."],
      "Romans usually put the verb last: <i>Fābula nārranda erit</i>.",
      [{ say: "Look at the verb “will have to be told”: already done, or still to be done?", eliminates: "tense" },
       { say: "<i>Fābula</i> is feminine: the <b>-nd-</b> form agrees with it." }],
      "“Will have to be” is <b>-nda</b> with <i>erit</i>: <i>nārranda erit</i>, feminine singular as <i>fābula</i> is."),

    q(9, "The gift has to be accepted by the boy.", null, [
      w("Dōnum", "nom", "dōnum", "gift, present", "the gift", "nom. sg."),
      w("puerō", "dat", "puer", "boy", "by the boy", "dat. sg.")].concat(
      nd(2, "accipiendum", "accipiō", "take, receive, accept", "est", "has to be accepted", "3rd sg. pres. periphrastic")),
      [["acceptum", 2, "3rd sg. perf. passive", "tense", "<i>Acceptum est</i> is “has been accepted”: done. “Has to be accepted” needs <b>-nd-</b>: <i>accipiendum</i>."],
       ["ā", 1, "preposition", "preposition", "<i>Ā puerō</i> would be “from the boy”. Beside <b>-ndum</b> and <i>est</i> the doer is a dative alone: <i>puerō</i>.", "ā / ab"],
       ["accipiendus", 2, "3rd sg. pres. periphrastic", "gender", "<i>Accipiendus</i> is masculine. <i>Dōnum</i> is neuter: <i>accipiendum</i>."]],
      ["order", "Here <i>accipiendum</i> and <i>est</i> stand side by side: one verb, “has to be accepted”."],
      "Romans usually put the verb last: <i>Dōnum puerō accipiendum est</i>.",
      [{ say: "Look at the verb “has to be accepted”: done already, or still to do?", eliminates: "tense" },
       { say: "“By the boy”: beside <b>-ndum</b> and <i>est</i> the doer takes no <i>ā</i>. Which case alone?" }],
      "“Has to be” is <b>-ndum</b> with <i>est</i>, neuter as <i>dōnum</i> is. The doer stands in the dative: <i>puerō</i>."),

    q(10, "With the mother listening, the girl used to read.", null, [
      w("Mātre", "abl", "māter", "mother", "with the mother", "abl. sg.", { abs: 1 }),
      w("audiente", "abl", "audiō", "hear, listen to", "listening", "abl. sg. pres. participle", { of: 0, abs: 0, after: "," }),
      w("puella", "nom", "puella", "girl", "the girl", "nom. sg."),
      w("legēbat", "verb", "legō", "pick out, choose; read", "used to read", "3rd sg. impf.", { after: "." })],
      [["audītā", 1, "abl. sg. perf. participle", "participle", "<i>Audītā</i> is “heard”: done to her. “Listening”, what she does: <i>audiente</i>."],
       ["mātrem", 0, "acc. sg.", "who-whom", "<i>Mātrem</i> is the object form. “With the mother listening” is an ablative pair: <i>mātre</i>."],
       ["legit", 3, "3rd sg. pres.", "tense", "<i>Legit</i> is “reads”, now. “Used to read” has <b>-bā-</b>: <i>legēbat</i>."],
       ["legēbant", 3, "3rd pl. impf.", "number", "<i>Legēbant</i> is for several. One girl: <i>legēbat</i>."]],
      ["order", "<i>Mātre audiente</i> is one pair: keep its two words side by side."],
      "Romans usually put the ablative absolute first: <i>Mātre audiente, puella legēbat</i>.",
      [{ say: "Look at the verb “used to read”: now, or going on in the past?", eliminates: "tense" },
       { say: "“Listening”: is the mother doing it, or is it done to her?" }],
      "“With the mother listening” is an ablative absolute: <i>mātre audiente</i>, the participle in <b>-e</b>."),

    q(11, "With Cicero as consul, Rome used to be safe.", null, [
      w("Cicerōne", "abl", "Cicerō", "Cicero", "with Cicero", "abl. sg.", { abs: 1 }),
      w("cōnsule", "abl", "cōnsul", "consul", "as consul", "abl. sg.", { abs: 0, after: "," }),
      w("Rōma", "nom", "Rōma", "Rome", "Rome", "nom. sg."),
      w("salva", "nom", "salvus", "safe, sound", "safe", "nom. sg.", { of: 2 }),
      w("erat", "verb", "sum", "be", "used to be", "3rd sg. impf.", { after: "." })],
      [["cōnsul", 1, "nom. sg.", "who-whom", "<i>Cōnsul</i> is the subject form. Beside <i>Cicerōne</i> the second noun is ablative too: <i>cōnsule</i>."],
       ["Cicerō", 0, "nom. sg.", "who-whom", "<i>Cicerō</i> is the subject form. “With Cicero” is the ablative: <i>Cicerōne</i>."],
       ["salvus", 3, "nom. sg.", "gender", "<i>Salvus</i> is masculine. <i>Rōma</i> is feminine: <i>salva</i>."],
       ["est", 4, "3rd sg. pres.", "tense", "<i>Est</i> is “is”, now. “Used to be”, in the past: <i>erat</i>."]],
      ["order", "<i>Cicerōne cōnsule</i> is one pair: keep its two words side by side."],
      "Romans usually put the ablative absolute first: <i>Cicerōne cōnsule, Rōma salva erat</i>.",
      [{ say: "Look at the verb “used to be”: now, or in the past?", eliminates: "tense" },
       { say: "“As consul”: Latin has no word for “being”. Two nouns, both in which case?" }],
      "“With Cicero as consul”: two nouns in the ablative, <i>Cicerōne cōnsule</i>. <i>Sum</i> has no participle for “being”."),

    q(12, "The soldiers have to be warned by the general.", null, [
      w("Mīlitēs", "nom", "mīles", "soldier", "the soldiers", "nom. pl."),
      w("imperātōrī", "dat", "imperātor", "general, emperor", "by the general", "dat. sg.")].concat(
      nd(2, "monendī", "moneō", "warn, advise", "sunt", "(they) have to be warned", "3rd pl. pres. periphrastic")),
      [["monitī", 2, "3rd pl. perf. passive", "tense", "<i>Monitī sunt</i> is “have been warned”: done. “Have to be warned” needs <b>-nd-</b>: <i>monendī</i>."],
       ["imperātōre", 1, "abl. sg.", "asked", "<i>Imperātōre</i> is the ablative. Beside <b>-ndī</b> and <i>sunt</i> the doer stands in the dative: <i>imperātōrī</i>."],
       ["monendae", 2, "3rd pl. pres. periphrastic", "gender", "<i>Monendae</i> is feminine. <i>Mīlitēs</i> is masculine: <i>monendī</i>."]],
      ["order", "Here <i>monendī</i> and <i>sunt</i> stand side by side: one verb, “have to be warned”."],
      "Romans usually put the verb last: <i>Mīlitēs imperātōrī monendī sunt</i>.",
      [{ say: "Look at the verb “have to be warned”: done already, or still to do?", eliminates: "tense" },
       { say: "“By the general”: beside <b>-ndī</b> and <i>sunt</i>, which case names the doer, with no <i>ā</i>?" }],
      "“Have to be” is <b>-ndī</b> with <i>sunt</i>, masculine plural as <i>mīlitēs</i> is. The doer is a dative: <i>imperātōrī</i>.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["24l"] = {
    chapter: 24, grade: 8,
    method: [
      { title: "Find the verb", text: "The verb with a person first: who acts, one or more, and when." },
      { title: "“With …” in front?", text: "An ablative pair: the noun and its participle, both ablative, one gender and number." },
      { title: "“Has to be”?", text: "-ndus with a form of sum, agreeing with the subject. The doer: the dative, with no ā." }
    ],
    files: [{
      id: "c24-lat", n: 13, title: "Say It in Latin",
      blurb: "Read the English, build the Latin: the ablative pair, and -ndus with sum.",
      briefing: [
        { mood: "wave", say: "Now the other way: a sentence in English, and Latin words to build it with. Some are traps." },
        { mood: "point", show: "recap", say: "My method: the verb with a person first. Then: a “with …” pair in front? A “has to be”?" },
        { mood: "think", say: "“With the book read”: noun and participle, both ablative, <i>librō lēctō</i>. They agree, but need not rhyme: <i>timōre expulsō</i>." },
        { mood: "think", say: "“Has to be read” is <i>legendus est</i>, with <b>-nd-</b>. “By me” beside it is the dative alone, <i>mihi</i>: no <i>ā</i>." },
        { mood: "search", say: "Let’s build some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "abl", text: "with the book read: librō lēctō." },
        { k: "verb", text: "has to be read: legendus est." },
        { k: "dat", text: "by me, beside -ndus: mihi. No ā." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
