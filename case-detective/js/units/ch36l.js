/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 36 (9th grade, Latin III), add-on "36l" (2.39).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["36l"] and has no other effect. The game loads it with the
 * files of chapter 36 (chapter 36's entry in js/courses.js names it in more) and adds its file after them.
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
 * Jussive noun clauses and fīō: English has an infinitive after every verb of asking and ordering ("begs us to stay"),
 * Latin a clause with ut or nē and a subjunctive (ut maneāmus), but an infinitive after iubeō (manēre). The slip k
 * "infinitive" is the one where the other belongs, "mood" the indicative in the clause, "tense" also the wrong tense
 * after a past verb (accēdant for accēderent), "meaning" ut for nē. The slip k "asked" is the wrong case of the person:
 * a dative beside imperō and dīcō, an accusative beside ōrō and iubeō. fīō has a nominative on both sides, and its
 * perfect is a participle with sum (facta est), which agrees with the subject.
 *
 * CD_MORE["36l"] = {
 *   chapter: 36, grade: 9,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c36-lat  Say It in Latin: read the English as in the homework and build the Latin from word tiles; three
 *              phrases (lēctōris bonī; in vinculīs gravibus; mea magna cupīdō), then twelve sentences.
 *   ]
 * }
 *
 * Words: chapters 1 to 36 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter. Forms: the tenses met so far and the four subjunctive tenses of chapters 28 to 30.
 */
(function (root) {
  "use strict";

  var LA_PROMPT = "Say it in Latin. Tap the words in order.";
  /** the dictionary meanings of the two little words of the clause */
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
    var o = { id: "c36-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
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
    q(1, "of the good reader", "gen", [
      w("lēctōris", "gen", "lēctor", "reader", "of the reader", "gen. sg."),
      w("bonī", "gen", "bonus", "good, kind", "good", "gen. sg.", { of: 0 })],
      [["lēctōrum", 0, "gen. pl.", "noun-number", "<i>Lēctōrum</i> is “of the readers”. One reader: <i>lēctōris</i>."],
       ["lēctōrī", 0, "dat. sg.", "asked", "<i>Lēctōrī</i> is “to the reader”. “Of” is a genitive: <i>lēctōris</i>."],
       ["bonae", 1, "gen. sg.", "gender", "<i>Bonae</i> is feminine. <i>Lēctor</i> is masculine: <i>bonī</i>."]],
      null,
      "Romans often put <i>bonus</i> after its noun: <i>lēctōris bonī</i>.",
      [{ say: "“Of” asks for the genitive. How does it end in the third declension?", eliminates: "asked" },
       { say: "One reader, or more than one?" }],
      "In <i>lēctōris bonī</i> the endings differ, <b>-is</b> and <b>-ī</b>, but both are genitives: third declension beside second."),

    q(2, "in heavy chains", "abl", [
      w("in", null, "in", "in, on", "in", "preposition"),
      w("vinculīs", "abl", "vinculum", "bond, chain, fetter", "chains", "abl. pl."),
      w("gravibus", "abl", "gravis", "heavy, weighty; serious", "heavy", "abl. pl.", { of: 1 })],
      [["vincula", 1, "acc. pl.", "asked", "<i>In vincula</i> would tell where to. “In chains” is a place where: <i>vinculīs</i>."],
       ["vinculō", 1, "abl. sg.", "noun-number", "<i>Vinculō</i> is one chain. Several chains: <i>vinculīs</i>."],
       ["gravia", 2, "acc. pl.", "describes", "<i>Gravia</i> does not agree here. Beside <i>vinculīs</i> it is <i>gravibus</i>."]],
      ["order", "<i>In</i> opens the phrase, and <i>gravibus</i> stays beside its noun: <i>in vinculīs gravibus</i>."],
      "Romans often put <i>gravis</i> after its noun: <i>in vinculīs gravibus</i>.",
      [{ say: "A place where: which case does <i>in</i> take then?", eliminates: "asked" },
       { say: "<i>Gravis</i> is of the third declension. How does its ablative plural end?" }],
      "<i>In</i> with a place where has the ablative: <i>vinculīs</i>. <i>Gravis</i> agrees with it, but it ends in <b>-ibus</b>."),

    q(3, "my great desire", "nom", [
      w("mea", "nom", "meus", "my", "my", "nom. sg.", { of: 2 }),
      w("magna", "nom", "magnus", "large, great; important", "great", "nom. sg.", { of: 2 }),
      w("cupīdō", "nom", "cupīdō", "desire, passion", "desire", "nom. sg.")],
      [["magnus", 1, "nom. sg.", "gender", "<i>Magnus</i> is masculine. <i>Cupīdō</i> is feminine: <i>magna</i>."],
       ["cupīdinem", 2, "acc. sg.", "asked", "<i>Cupīdinem</i> is the object. The nominative is <i>cupīdō</i>."],
       ["cupīdinēs", 2, "nom. pl.", "noun-number", "<i>Cupīdinēs</i> is several desires. One: <i>cupīdō</i>."]],
      null,
      "Romans might say <i>mea magna cupīdō</i>, or <i>magna cupīdō mea</i>.",
      [{ say: "The nominative is asked. Which form stands in the word list?", eliminates: "asked" },
       { say: "<i>Cupīdō</i> goes like <i>virgō</i>. Then what is its gender?" }],
      "<i>Cupīdō, cupīdinis</i> is feminine, as <i>virgō, virginis</i> is. So “my great” is <i>mea magna</i>."),

    q(4, "I beg you (sg.) not to sleep.", null, [
      w("Tē", "acc", "tū", "you", "you (sg.)", "acc. sg."),
      w("ōrō", "verb", "ōrō", "speak, plead; beg, pray", "I beg", "1st sg. pres."),
      w("nē", null, "nē", NE_G, "not to", "conjunction", { cl: true }),
      w("dormiās", "verb", "dormiō", "sleep", "sleep", "2nd sg. pres. subjunctive", { cl: true, after: "." })],
      [["tibi", 0, "dat. sg.", "asked", "<i>Tibi</i> would go with <i>imperō</i>. <i>Ōrō</i> has a plain object: <i>tē</i>."],
       ["ut", 2, "conjunction", "meaning", "<i>Ut</i> would beg you (sg.) <b>to</b> sleep. “Not to” is <i>nē</i>.", "ut"],
       ["dormīs", 3, "2nd sg. pres.", "mood", "<i>Dormīs</i> is a fact: you (sg.) sleep. After <i>nē</i> it is <i>dormiās</i>."]],
      ["order", "<i>Nē</i> opens its clause, and the clause stays whole: <i>nē dormiās</i>."],
      "Romans usually put the clause after the verb of asking: <i>Tē ōrō nē dormiās</i>.",
      [{ say: "Look at the verb of the clause: is it a fact that you (sg.) sleep?", eliminates: "mood" },
       { say: "“Not to”: which little word opens the clause?" }],
      "“Not to sleep” is no infinitive in Latin. After <i>ōrō</i> stands a clause: <i>nē dormiās</i>, “that you (sg.) should not sleep”."),

    q(5, "The leader commands us to stay.", null, [
      w("Dux", "nom", "dux", "leader, guide", "the leader", "nom. sg."),
      w("nōbīs", "dat", "ego", "I", "us", "dat. pl."),
      w("imperat", "verb", "imperō", "command", "commands", "3rd sg. pres."),
      w("ut", null, "ut", UT_G, "to", "conjunction", { cl: true }),
      w("maneāmus", "verb", "maneō", "remain, stay, continue", "stay", "1st pl. pres. subjunctive", { cl: true, after: "." })],
      [["nōs", 1, "acc. pl.", "asked", "<i>Nōs</i> would go with <i>iubeō</i>. <i>Imperō</i> has a dative: <i>nōbīs</i>."],
       ["manēre", 4, "infinitive", "infinitive", "<i>Manēre</i> would go with <i>iubeō</i>. After <i>imperō</i> stands <i>ut maneāmus</i>."],
       ["manēmus", 4, "1st pl. pres.", "mood", "<i>Manēmus</i> is a fact: we stay. After <i>ut</i> it has <b>-eā-</b>: <i>maneāmus</i>."]],
      ["order", "<i>Ut</i> opens its clause, and the clause stays whole: <i>ut maneāmus</i>."],
      "Romans usually put the clause after the verb of ordering: <i>Dux nōbīs imperat ut maneāmus</i>.",
      [{ say: "Look at the verb <i>imperat</i>. Does an infinitive follow it, or <i>ut</i>?", eliminates: "infinitive" },
       { say: "<i>Imperō</i> is “give orders to”. Which case is “us” then?" }],
      "<i>Imperō</i> needs two things: a dative for the person, <i>nōbīs</i>, and a clause for the order, <i>ut maneāmus</i>."),

    q(6, "The teacher orders the girls to sit.", null, [
      w("Magister", "nom", "magister", "schoolmaster, teacher", "the teacher", "nom. sg."),
      w("puellās", "acc", "puella", "girl", "the girls", "acc. pl."),
      w("sedēre", "verb", "sedeō", "sit", "to sit", "infinitive"),
      w("iubet", "verb", "iubeō", "bid, order, command", "orders", "3rd sg. pres.", { after: "." })],
      [["puellīs", 1, "dat. pl.", "asked", "<i>Puellīs</i> would go with <i>imperō</i>. <i>Iubeō</i> takes the accusative: <i>puellās</i>."],
       ["sedeant", 2, "3rd pl. pres. subjunctive", "infinitive", "<i>Sedeant</i> would need <i>ut</i>. <i>Iubeō</i> has an infinitive: <i>sedēre</i>."],
       ["iubent", 3, "3rd pl. pres.", "number", "<i>Iubent</i> is “they”. One teacher: <i>iubet</i>."]],
      null,
      "Romans usually put the verb with a person last: <i>Magister puellās sedēre iubet</i>.",
      [{ say: "Look at the verb of ordering: one teacher, or several?", eliminates: "number" },
       { say: "There is no <i>ut</i> among the tiles. Which form is “to sit” then?" }],
      "<i>Iubeō</i> goes its own way: no <i>ut</i>, but an accusative with an infinitive: <i>puellās sedēre</i>."),

    q(7, "The mother told the girls to approach.", null, [
      w("Māter", "nom", "māter", "mother", "the mother", "nom. sg."),
      w("puellīs", "dat", "puella", "girl", "the girls", "dat. pl."),
      w("dīxit", "verb", "dīcō", "say, tell, speak", "told", "3rd sg. perf."),
      w("ut", null, "ut", UT_G, "to", "conjunction", { cl: true }),
      w("accēderent", "verb", "accēdō", "come (to), approach", "approach", "3rd pl. impf. subjunctive", { cl: true, after: "." })],
      [["puellās", 1, "acc. pl.", "asked", "<i>Puellās</i> would be an object. <i>Dīcō</i> is “say to”: a dative, <i>puellīs</i>."],
       ["accēdant", 4, "3rd pl. pres. subjunctive", "tense", "<i>Accēdant</i> goes with “tells”. After a past verb it is <i>accēderent</i>."],
       ["accēdere", 4, "infinitive", "infinitive", "<i>Accēdere</i> is the infinitive. After <i>dīcō</i> the order is a clause: <i>ut accēderent</i>."]],
      ["order", "<i>Ut</i> opens its clause, and the clause stays whole: <i>ut accēderent</i>."],
      "Romans usually put the clause after the verb of telling: <i>Māter puellīs dīxit ut accēderent</i>.",
      [{ say: "“Told” is past. Which subjunctive follows a past verb?", eliminates: "tense" },
       { say: "Whom does she tell? <i>Dīcō</i> is “say to”: which case?" }],
      "<i>Dīxit</i> is past, so the clause has the imperfect subjunctive: the infinitive <i>accēdere</i> and an ending, <i>accēderent</i>."),

    q(8, "Your (sg.) daughter will become a queen.", null, [
      w("Fīlia", "nom", "fīlia", "daughter", "daughter", "nom. sg."),
      w("tua", "nom", "tuus", "your", "your (sg.)", "nom. sg.", { of: 0 }),
      w("rēgīna", "nom", "rēgīna", "queen", "a queen", "nom. sg."),
      w("fīet", "verb", "fīō", "occur, happen; become", "will become", "3rd sg. fut.", { after: "." })],
      [["rēgīnam", 2, "acc. sg.", "asked", "<i>Rēgīnam</i> would be an object. <i>Fīō</i> links two nominatives: <i>rēgīna</i>."],
       ["fit", 3, "3rd sg. pres.", "tense", "<i>Fit</i> is “becomes”, today. “Will become” has an <b>e</b>: <i>fīet</i>."],
       ["fīent", 3, "3rd pl. fut.", "number", "<i>Fīent</i> is “they”. One daughter: <i>fīet</i>."]],
      ["describes", "<i>Tua</i> describes <i>fīlia</i>. Lay the two side by side."],
      "Romans usually put the verb last: <i>Fīlia tua rēgīna fīet</i>.",
      [{ say: "Look at the verb: today, or later?", eliminates: "tense" },
       { say: "Does <i>fīō</i> have an object, or does it work as “be” does?" }],
      "<i>Fīō</i> is “become”: like <i>sum</i>, it has a nominative on both sides, <i>fīlia</i> and <i>rēgīna</i>."),

    q(9, "The water became sweet.", null, [
      w("Aqua", "nom", "aqua", "water", "the water", "nom. sg."),
      w("dulcis", "nom", "dulcis", "sweet; pleasant, agreeable", "sweet", "nom. sg."),
      w("facta", "verb", "fīō", "occur, happen; become", "became", "3rd sg. perf.", { pv: 3 }),
      w("est", "verb", "sum", "be", "became", "3rd sg. perf.", { pv: 2, of: 2, after: "." })],
      [["factum", 2, "3rd sg. perf.", "gender", "<i>Factum</i> is neuter. <i>Aqua</i> is feminine: <i>facta</i>."],
       ["dulce", 1, "nom. sg.", "gender", "<i>Dulce</i> is neuter. <i>Aqua</i> is feminine: <i>dulcis</i>."],
       ["fit", [2, 3], "3rd sg. pres.", "tense", "<i>Fit</i> is “becomes”. “Became” is the perfect: <i>facta est</i>."]],
      ["order", "Here <i>facta</i> and <i>est</i> stand side by side: one verb, “became”."],
      "Romans usually put the verb last: <i>Aqua dulcis facta est</i>.",
      [{ say: "Look at the verb. “Became” is over: where does <i>fīō</i> borrow its perfect?", eliminates: "tense" },
       { say: "Of which gender is <i>aqua</i>? Two words must agree with it." }],
      "The perfect of <i>fīō</i> is <i>factus, facta, factum est</i>. Its participle agrees with the subject: <i>aqua facta est</i>."),

    q(10, "Our soldiers drove out the tyrant.", null, [
      w("Mīlitēs", "nom", "mīles", "soldier", "soldiers", "nom. pl."),
      w("nostrī", "nom", "noster", "our, ours", "our", "nom. pl.", { of: 0 }),
      w("tyrannum", "acc", "tyrannus", "absolute ruler, tyrant", "the tyrant", "acc. sg."),
      w("exēgērunt", "verb", "exigō", "drive out, force out, exact", "(they) drove out", "3rd pl. perf.", { after: "." })],
      [["tyrannus", 2, "nom. sg.", "who-whom", "<i>Tyrannus</i> would be the subject. They drove him out: <i>tyrannum</i>."],
       ["exēgit", 3, "3rd sg. perf.", "number", "<i>Exēgit</i> is one person. Several soldiers: <i>exēgērunt</i>."],
       ["exigunt", 3, "3rd pl. pres.", "tense", "<i>Exigunt</i> is “drive out”, today. “Drove out” is the perfect: <i>exēgērunt</i>."]],
      ["describes", "<i>Nostrī</i> describes <i>mīlitēs</i>. Lay the two side by side."],
      "Romans usually put the verb last: <i>Mīlitēs nostrī tyrannum exēgērunt</i>.",
      [{ say: "Look at the verb. “Drove”: is it now, or is it over?", eliminates: "tense" },
       { say: "One soldier, or several? The verb must fit." }],
      "<i>Exigō</i> is <i>ex</i> and <i>agō</i>, “drive out”. Its perfect has the long vowel of <i>ēgī</i>: <i>exēgērunt</i>."),

    q(11, "A short sleep will refresh you (pl.).", null, [
      w("Somnus", "nom", "somnus", "sleep", "a sleep", "nom. sg."),
      w("brevis", "nom", "brevis", "short, small, brief", "short", "nom. sg.", { of: 0 }),
      w("vōs", "acc", "tū", "you", "you (pl.)", "acc. pl."),
      w("recreābit", "verb", "recreō", "restore, revive; refresh", "will refresh", "3rd sg. fut.", { after: "." })],
      [["vōbīs", 2, "dat. pl.", "asked", "<i>Vōbīs</i> is “to you (pl.)”. <i>Recreō</i> has a plain object: <i>vōs</i>."],
       ["recreat", 3, "3rd sg. pres.", "tense", "<i>Recreat</i> is “refreshes”, today. “Will” has <b>-bi-</b>: <i>recreābit</i>."],
       ["breve", 1, "nom. sg.", "gender", "<i>Breve</i> is neuter. <i>Somnus</i> is masculine: <i>brevis</i>."]],
      ["describes", "<i>Brevis</i> describes <i>somnus</i>. Lay the two side by side."],
      "Romans usually put the verb last: <i>Somnus brevis vōs recreābit</i>.",
      [{ say: "Look at the verb. Which sign says “will”?", eliminates: "tense" },
       { say: "Is <i>recreō</i> one of the eleven special verbs, or has it a plain object?" }],
      "<i>Recreō</i> is “make new again”: English “recreation” comes from it. It has a plain object, <i>vōs</i>."),

    q(12, "The queen used to educate her own daughters.", null, [
      w("Rēgīna", "nom", "rēgīna", "queen", "the queen", "nom. sg."),
      w("fīliās", "acc", "fīlia", "daughter", "daughters", "acc. pl."),
      w("suās", "acc", "suus", "his own, her own, its own", "her own", "acc. pl.", { of: 1 }),
      w("ērudiēbat", "verb", "ērudiō", "educate, teach, instruct", "used to educate", "3rd sg. impf.", { after: "." })],
      [["fīliae", 1, "nom. pl.", "who-whom", "<i>Fīliae</i> would be the subject. They are taught: <i>fīliās</i>."],
       ["ērudiēbant", 3, "3rd pl. impf.", "number", "<i>Ērudiēbant</i> is “they”. One queen: <i>ērudiēbat</i>."],
       ["ērudiet", 3, "3rd sg. fut.", "tense", "<i>Ērudiet</i> is “will educate”. “Used to” has <b>-iēbā-</b>: <i>ērudiēbat</i>."]],
      ["describes", "<i>Suās</i> describes <i>fīliās</i>. Lay the two side by side."],
      "Romans usually put the verb last: <i>Rēgīna fīliās suās ērudiēbat</i>.",
      [{ say: "Look at the verb. Which sign says “used to”?", eliminates: "tense" },
       { say: "Who teaches, and who is taught? The endings must tell it." }],
      "<i>Ērudiō</i> is a verb of the fourth conjugation: its imperfect has <b>-iēbā-</b>, <i>ērudiēbat</i>."),

    q(13, "The books used to delight me.", null, [
      w("Librī", "nom", "liber", "book", "the books", "nom. pl."),
      w("mē", "acc", "ego", "I", "me", "acc. sg."),
      w("oblectābant", "verb", "oblectō", "please, amuse, delight", "(they) used to delight", "3rd pl. impf.", { after: "." })],
      [["mihi", 1, "dat. sg.", "asked", "<i>Mihi</i> would go with <i>placeō</i>. <i>Oblectō</i> has a plain object: <i>mē</i>."],
       ["oblectābat", 2, "3rd sg. impf.", "number", "<i>Oblectābat</i> goes with one book. Several books: <i>oblectābant</i>."],
       ["oblectābunt", 2, "3rd pl. fut.", "tense", "<i>Oblectābunt</i> is “will delight”. “Used to” has <b>-ba-</b>: <i>oblectābant</i>."]],
      null,
      "Romans usually put the verb last: <i>Librī mē oblectābant</i>.",
      [{ say: "Look at the verb. Which vowel says “used to”: <b>a</b>, or <b>u</b>?", eliminates: "tense" },
       { say: "<i>Placeō</i> would take a dative. Does <i>oblectō</i>?" }],
      "Two ways to please: <i>placeō</i> has a dative, <i>mihi</i>, but <i>oblectō</i> a plain object, <i>mē</i>."),

    q(14, "The farmers were plucking roses.", null, [
      w("Agricolae", "nom", "agricola", "farmer", "the farmers", "nom. pl."),
      w("rosās", "acc", "rosa", "rose", "roses", "acc. pl."),
      w("carpēbant", "verb", "carpō", "harvest, pluck; seize", "(they) were plucking", "3rd pl. impf.", { after: "." })],
      [["rosae", 1, "nom. pl.", "who-whom", "<i>Rosae</i> would be the subject. The roses are plucked: <i>rosās</i>."],
       ["carpent", 2, "3rd pl. fut.", "tense", "<i>Carpent</i> is “will pluck”. “Were plucking” has <b>-ēba-</b>: <i>carpēbant</i>."],
       ["carpēbat", 2, "3rd sg. impf.", "number", "<i>Carpēbat</i> is one person. Several farmers: <i>carpēbant</i>."]],
      null,
      "Romans usually put the verb last: <i>Agricolae rosās carpēbant</i>.",
      [{ say: "Look at the verb. Which sign says “were plucking”?", eliminates: "tense" },
       { say: "One farmer, or several? <i>Agricolae</i> can be both, the verb cannot." }],
      "<i>Agricolae</i> and <i>rosae</i> look alike at the end. So the object needs its own ending: <i>rosās</i>."),

    q(15, "We miss our father.", null, [
      w("Patrem", "acc", "pater", "father", "father", "acc. sg."),
      w("nostrum", "acc", "noster", "our, ours", "our", "acc. sg.", { of: 0 }),
      w("requīrimus", "verb", "requīrō", "seek, ask for; miss, need", "we miss", "1st pl. pres.", { after: "." })],
      [["pater", 0, "nom. sg.", "who-whom", "<i>Pater</i> would be the subject. We miss him: <i>patrem</i>."],
       ["nostram", 1, "acc. sg.", "gender", "<i>Nostram</i> is feminine. <i>Pater</i> is masculine: <i>nostrum</i>."],
       ["requīrunt", 2, "3rd pl. pres.", "person", "<i>Requīrunt</i> is “they”. “We” ends in <b>-mus</b>: <i>requīrimus</i>."]],
      ["describes", "<i>Nostrum</i> describes <i>patrem</i>. Lay the two side by side."],
      "Romans usually put the verb last: <i>Patrem nostrum requīrimus</i>.",
      [{ say: "Look at the verb. “We miss”: which ending says “we”?", eliminates: "person" },
       { say: "Who misses whom? The father is the object." }],
      "<i>Requīrimus</i> is from <i>re-</i> and <i>quaerō</i>, “look for again”. When we miss somebody, we look for them.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["36l"] = {
    chapter: 36, grade: 9,
    method: [
      { title: "Know the verb", text: "Imperō and dīcō want the person in the dative. Ōrō, rogō and iubeō want an accusative." },
      { title: "Build the clause", text: "“To stay” is ut with a subjunctive, “not to stay” is nē. Only iubeō wants an infinitive here." },
      { title: "Watch the time", text: "“Tells them to approach” is ut accēdant, “told them to approach” is ut accēderent." }
    ],
    files: [{
      id: "c36-lat", n: 15, title: "Say It in Latin",
      blurb: "Read the English, build the Latin: “I beg you (sg.) not to sleep”.",
      briefing: [
        { mood: "wave", say: "Now the other way: a sentence in English, and Latin words to build it with. Some are traps." },
        { mood: "point", show: "recap", say: "My method: “to stay” is not always an infinitive. First I ask which verb gives the order." },
        { mood: "think", say: "After <i>imperō</i> stands a clause: <i>ut maneāmus</i>. After <i>iubeō</i> stands an infinitive: <i>manēre</i>." },
        { mood: "think", say: "And the person? “Commands us” is <i>nōbīs imperat</i>, but <i>nōs iubet</i>. The Latin verb decides the case." },
        { mood: "search", say: "Let’s build some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "dat", text: "commands us: nōbīs imperat." },
        { k: "acc", text: "begs us: nōs ōrat." },
        { k: "verb", text: "to stay: ut maneat; not to stay: nē maneat." },
        { k: "nom", text: "becomes a queen: rēgīna fit." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
