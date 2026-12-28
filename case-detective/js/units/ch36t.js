/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 36 (9th grade, Latin III), add-on "36t" (2.39).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["36t"] and has no other effect. The game loads it with the
 * files of chapter 36 (chapter 36's entry in js/courses.js names it in more) and adds its file after them.
 *
 * Strings named say / why and the clue texts may contain the inline tags <b>, <i> and <u> only. Everything
 * else is plain text: the file title and blurb, recap items, the method, the translation, the tiles, a word's
 * g, en and f.
 *
 * Shape: the file has the shape of the files of CD_DATA (see the header of js/data.js). Its questions are of
 * type "sentence" with kind "translate": the child reads the Latin and builds the English from word tiles.
 *   tiles        the right English, tile by tile, in order: { t: text, w: the index (or indexes) in words
 *                of the Latin word it reads }
 *   translation  the tiles as one sentence (a capital, the commas, the final mark); also: the same tiles in
 *                another right order
 *   decoys       wrong tiles { t, w, k, say }: each the reading a child gives one word when one point goes
 *                wrong; k is the slip (voice, tense, mood, not, person, number, noun-number, participle,
 *                infinitive, command, describes, preposition), say is what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in a wrong order
 * Each word has its dictionary meaning g (shown on a tap before the answer, so it never tells a form), its
 * meaning in this sentence en and its form f (both shown after the answer).
 *
 * Jussive noun clauses and fīō: after a verb of asking, begging, urging, telling or ordering Latin has a clause with ut
 * or nē and a subjunctive ("ut taceāmus", that we should be silent), English an infinitive ("to be silent"). One tile
 * reads ut or nē together with the clause's verb ("to be silent", "not to go away"). The slip k "not" is the other of the
 * two little words.
 *   an accusative     hortor, ōrō, rogō; cōgō has an infinitive in the place of the clause
 *   a dative          imperō, dīcō (the slip k "preposition" is the "to" that English does not have: "command to us")
 *   fīō               fīet, factus est: two nominatives, as with sum
 *
 * CD_MORE["36t"] = {
 *   chapter: 36, grade: 9,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c36-say  Say It in English: read the Latin as in the homework and build the English from word tiles.
 *   ]
 * }
 *
 * Words: chapters 1 to 36 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter. Forms: the tenses met so far and the four tenses of the subjunctive (chapters 28 to 30).
 */
(function (root) {
  "use strict";

  var TR_PROMPT = "What does it say? Tap the words in order.";
  /** the dictionary meanings of the two little words of the clause */
  var UT_G = "so that, to; that; as, when";
  var NE_G = "not; in order not to";
  /** a word: form, job (case key, "pred", "verb" or null), headword, dictionary meaning, meaning here, form */
  function w(form, job, lemma, g, en, f, extra) {
    var o = { w: form, r: job, lemma: lemma, g: g, en: en, f: f };
    if (extra) { for (var k in extra) { o[k] = extra[k]; } }
    return o;
  }
  /** a question: number, words, right tiles [[t, w]], the translation, its other orders, decoys [[t, w, k, say]],
      order [k, say], clues, why */
  function q(n, words, tiles, translation, also, decoys, order, clues, why) {
    var o = { id: "c36-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
      words: words };
    o.tiles = tiles.map(function (x) { return { t: x[0], w: x[1] }; });
    o.translation = translation;
    if (also) { o.also = also; }
    o.decoys = decoys.map(function (x) { return { t: x[0], w: x[1], k: x[2], say: x[3] }; });
    o.order = { k: order[0], say: order[1] };
    o.clues = clues;
    o.why = why;
    return o;
  }

  var QUESTIONS = [
    q(1, [
      w("Vōs", "acc", "tū", "you", "you (pl.)", "acc. pl."),
      w("hortor", "verb", "hortor", "encourage, urge", "I urge", "1st sg. pres. deponent"),
      w("ut", null, "ut", UT_G, "to", "conjunction", { cl: true }),
      w("labōrētis", "verb", "labōrō", "labor; be in distress", "work", "2nd pl. pres. subjunctive", { cl: true, after: "." })],
      [["I urge", 1], ["you (pl.)", 0], ["to work", [2, 3]]],
      "I urge you (pl.) to work.",
      null,
      [["you (sg.)", 0, "number", "<i>Vōs</i> is several people. One person would be <i>tē</i>."],
       ["not to work", [2, 3], "not", "“Not to” would be <i>nē</i>. <i>Ut</i> has no “not” in it."],
       ["I urged", 1, "tense", "“I urged” would be <i>hortātus sum</i>. <i>Hortor</i> is now: I urge."]],
      ["order", "First <i>hortor</i>, then <i>vōs</i>, and the clause with <i>ut</i> last."],
      [{ say: "Look at the verb <i>hortor</i>: now, or over?", eliminates: "tense" },
       { say: "Which little word opens the clause: <i>ut</i>, or <i>nē</i>?" }],
      "<i>Ut labōrētis</i> is “that you (pl.) should work”. After a verb of urging plain English makes it “to work”."),

    q(2, [
      w("Fēmina", "nom", "fēmina", "woman", "the woman", "nom. sg."),
      w("ducem", "acc", "dux", "leader, guide", "the leader", "acc. sg."),
      w("ōrat", "verb", "ōrō", "speak, plead; beg, pray", "begs", "3rd sg. pres."),
      w("nē", null, "nē", NE_G, "not to", "conjunction", { cl: true }),
      w("discēdat", "verb", "discēdō", "go away, depart", "go away", "3rd sg. pres. subjunctive", { cl: true, after: "." })],
      [["the woman", 0], ["begs", 2], ["the leader", 1], ["not to go away", [3, 4]]],
      "The woman begs the leader not to go away.",
      null,
      [["to go away", [3, 4], "not", "Do not lose the <i>nē</i>: she begs him <b>not</b> to go away."],
       ["the leaders", 1, "noun-number", "<i>Ducem</i> is one leader. Several would be <i>ducēs</i>."],
       ["begged", 2, "tense", "“Begged” would be <i>ōrāvit</i>. <i>Ōrat</i> is now: begs."]],
      ["order", "First <i>fēmina</i>, then <i>ōrat</i> and whom, and the clause with <i>nē</i> last."],
      [{ say: "Look at the verb <i>ōrat</i>: now, or over?", eliminates: "tense" },
       { say: "Which little word opens the clause? It is not <i>ut</i>." }],
      "<i>Nē discēdat</i> is “that he should not go away”. After <i>ōrat</i> plain English makes it “not to go away”."),

    q(3, [
      w("Cōnsulēs", "nom", "cōnsul", "consul", "the consuls", "nom. pl."),
      w("nōbīs", "dat", "ego", "I", "us", "dat. pl."),
      w("imperant", "verb", "imperō", "give orders, command", "(they) command", "3rd pl. pres."),
      w("ut", null, "ut", UT_G, "to", "conjunction", { cl: true }),
      w("taceāmus", "verb", "taceō", "be silent, leave unmentioned", "be silent", "1st pl. pres. subjunctive", { cl: true, after: "." })],
      [["the consuls", 0], ["command", 2], ["us", 1], ["to be silent", [3, 4]]],
      "The consuls command us to be silent.",
      null,
      [["to us", 1, "preposition", "<i>Nōbīs</i> is a dative, but English says “command us”, without “to”."],
       ["me", 1, "number", "<i>Nōbīs</i> is several people: us. “Me” would be <i>mihi</i>."],
       ["we are silent", [3, 4], "mood", "“We are silent” would be <i>tacēmus</i>, a fact. <i>Taceāmus</i> is only commanded."]],
      ["order", "First <i>cōnsulēs</i>, then <i>imperant</i> and whom, and the clause with <i>ut</i> last."],
      [{ say: "Look at the verb <i>taceāmus</i>: is it a fact, or an order?", eliminates: "mood" },
       { say: "<i>Nōbīs</i> is a dative. Does “command” need a “to” in English?" }],
      "<i>Imperō</i> is “give orders to”, so <i>nōbīs</i> is a dative. The order stands in the clause: <i>ut taceāmus</i>, “to be silent”."),

    q(4, [
      w("Magister", "nom", "magister", "schoolmaster, teacher", "the teacher", "nom. sg."),
      w("mihi", "dat", "ego", "I", "me", "dat. sg."),
      w("dīxit", "verb", "dīcō", "say, tell, speak", "told", "3rd sg. perf."),
      w("ut", null, "ut", UT_G, "to", "conjunction", { cl: true }),
      w("legerem", "verb", "legō", "pick out, choose; read", "read", "1st sg. impf. subjunctive", { cl: true, after: "." })],
      [["the teacher", 0], ["told", 2], ["me", 1], ["to read", [3, 4]]],
      "The teacher told me to read.",
      null,
      [["tells", 2, "tense", "“Tells” would be <i>dīcit</i>. <i>Dīxit</i> is over: told."],
       ["us", 1, "number", "<i>Mihi</i> is one person: me. “Us” would be <i>nōbīs</i>."],
       ["not to read", [3, 4], "not", "“Not to” would be <i>nē</i>. Here stands <i>ut</i>."]],
      ["order", "First <i>magister</i>, then <i>dīxit</i> and whom, and the clause with <i>ut</i> last."],
      [{ say: "Look at the verb <i>dīxit</i>: now, or over?", eliminates: "tense" },
       { say: "Is <i>mihi</i> one person, or several?" }],
      "<i>Dīxit</i> is past, so the clause has the imperfect subjunctive <i>legerem</i>. The English is “to read” all the same."),

    q(5, [
      w("Vincula", "acc", "vinculum", "bond, chain, fetter", "the chains", "acc. pl."),
      w("tyrannī", "gen", "tyrannus", "absolute ruler, tyrant", "of the tyrant", "gen. sg."),
      w("contundēmus", "verb", "contundō", "beat, crush, bruise, destroy", "we will crush", "1st pl. fut.", { after: "." })],
      [["we will crush", 2], ["the chains", 0], ["of the tyrant", 1]],
      "We will crush the chains of the tyrant.",
      null,
      [["we crush", 2, "tense", "“We crush” would be <i>contundimus</i>. The <b>-ē-</b> is the future: we will crush."],
       ["the chain", 0, "noun-number", "<i>Vincula</i> is several chains. One would be <i>vinculum</i>."],
       ["they will crush", 2, "person", "“They will crush” would be <i>contundent</i>. The ending <b>-mus</b> is “we”."]],
      ["order", "First <i>contundēmus</i>, then <i>vincula</i>, and last whose they are."],
      [{ say: "Look at the verb <i>contundēmus</i>: what does the <b>-ē-</b> say?", eliminates: "tense" },
       { say: "<i>Vincula</i> is neuter. Is it one chain, or several?" }],
      "<i>Contundō</i> has an <b>i</b> in the present, <i>contundimus</i>, and an <b>ē</b> in the future, <i>contundēmus</i>."),

    q(6, [
      w("Fīlius", "nom", "fīlius", "son", "son", "nom. sg."),
      w("meus", "nom", "meus", "my", "my", "nom. sg.", { of: 0 }),
      w("medicus", "nom", "medicus", "doctor, physician", "a doctor", "nom. sg."),
      w("fīet", "verb", "fīō", "occur, happen; become", "will become", "3rd sg. fut.", { after: "." })],
      [["my", 1], ["son", 0], ["will become", 3], ["a doctor", 2]],
      "My son will become a doctor.",
      null,
      [["becomes", 3, "tense", "“Becomes” would be <i>fit</i>. The <b>e</b> of <i>fīet</i> is the future: will become."],
       ["will make", 3, "voice", "“Will make” would be <i>faciet</i>. <i>Fīō</i> is the passive: be made, become."],
       ["sons", 0, "noun-number", "<i>Fīlius</i> is one son. Several would be <i>fīliī</i>."]],
      ["order", "First <i>meus</i> with its noun, then <i>fīet</i>, and last what he will be."],
      [{ say: "Look at the verb <i>fīet</i>: now, or later?", eliminates: "tense" },
       { say: "Does he make somebody a doctor, or does he turn into one?" }],
      "<i>Fīō</i> links two nominatives, as “be” does: <i>fīlius</i> is the subject, and <i>medicus</i> is what the son will be."),

    q(7, [
      w("Lēctor", "nom", "lēctor", "reader", "the reader", "nom. sg."),
      w("fortasse", null, "fortasse", "perhaps", "perhaps", "adverb"),
      w("rīdēbit", "verb", "rīdeō", "laugh, laugh at", "will laugh", "3rd sg. fut.", { after: "." })],
      [["perhaps", 1], ["the reader", 0], ["will laugh", 2]],
      "Perhaps the reader will laugh.",
      ["The reader perhaps will laugh.", "The reader will laugh perhaps."],
      [["laughs", 2, "tense", "“Laughs” would be <i>rīdet</i>. The sign <b>-bi-</b> is the future: will laugh."],
       ["the readers", 0, "noun-number", "<i>Lēctor</i> is one reader. Several would be <i>lēctōrēs</i>."],
       ["they will laugh", 2, "person", "“They will laugh” would be <i>rīdēbunt</i>. <i>Rīdēbit</i> is one person."]],
      ["order", "<i>Fortasse</i> may open the sentence. Then <i>lēctor</i>, and the verb after it."],
      [{ say: "Look at the verb <i>rīdēbit</i>: what does <b>-bi-</b> say?", eliminates: "tense" },
       { say: "One reader, or several? The verb tells it, too." }],
      "<i>Lēctor</i> comes from <i>legō, lēctum</i>: the one who reads. <i>Fortasse</i> is “perhaps”; it never changes its form."),

    q(8, [
      w("Multa", "acc", "multus", "much, many", "many", "acc. pl.", { of: 1 }),
      w("verba", "acc", "verbum", "word", "words", "acc. pl."),
      w("cōtīdiē", null, "cōtīdiē", "daily, every day", "every day", "adverb"),
      w("discēbāmus", "verb", "discō", "learn", "we used to learn", "1st pl. impf.", { after: "." })],
      [["we used to learn", 3], ["many", 0], ["words", 1], ["every day", 2]],
      "We used to learn many words every day.",
      ["Every day we used to learn many words."],
      [["we will learn", 3, "tense", "“We will learn” would be <i>discēmus</i>. The sign <b>-ēbā-</b> is the past."],
       ["they used to learn", 3, "person", "“They used to learn” would be <i>discēbant</i>. The ending <b>-mus</b> is “we”."],
       ["word", 1, "noun-number", "<i>Verba</i> is several words. One would be <i>verbum</i>."]],
      ["order", "First <i>discēbāmus</i>, then <i>multa</i> with its noun. <i>Cōtīdiē</i> stands first or last."],
      [{ say: "Look at the verb <i>discēbāmus</i>: who is <b>-mus</b>?", eliminates: "person" },
       { say: "What does the sign <b>-ēbā-</b> say: before, or later?" }],
      "<i>Cōtīdiē</i> tells that it happened again and again, and so does the imperfect: “we used to learn”."),

    q(9, [
      w("Nautās", "acc", "nauta", "sailor", "the sailors", "acc. pl."),
      w("rogāvī", "verb", "rogō", "ask", "I asked", "1st sg. perf."),
      w("ut", null, "ut", UT_G, "to", "conjunction", { cl: true }),
      w("mē", "acc", "ego", "I", "me", "acc. sg.", { cl: true }),
      w("iuvārent", "verb", "iuvō", "to help, aid, assist; please", "help", "3rd pl. impf. subjunctive", { cl: true, after: "." })],
      [["I asked", 1], ["the sailors", 0], ["to help", [2, 4]], ["me", 3]],
      "I asked the sailors to help me.",
      null,
      [["I ask", 1, "tense", "“I ask” would be <i>rogō</i>. <i>Rogāvī</i> is over: I asked."],
       ["not to help", [2, 4], "not", "“Not to” would be <i>nē</i>. Here stands <i>ut</i>."],
       ["the sailor", 0, "noun-number", "<i>Nautās</i> is several sailors. One would be <i>nautam</i>."]],
      ["order", "First <i>rogāvī</i>, then <i>nautās</i>, and the clause with <i>ut</i> last."],
      [{ say: "Look at the verb <i>rogāvī</i>: now, or over?", eliminates: "tense" },
       { say: "One sailor, or several? Read <b>-ās</b>." }],
      "<i>Rogāvī</i> is past, so the clause has the imperfect subjunctive <i>iuvārent</i>: “that they should help me”."),

    q(10, [
      w("Frāter", "nom", "frāter", "brother", "brother", "nom. sg."),
      w("meus", "nom", "meus", "my", "my", "nom. sg.", { of: 0 }),
      w("rēx", "nom", "rēx", "king", "king", "nom. sg."),
      w("factus", "verb", "fīō", "occur, happen; become", "became", "3rd sg. perf.", { pv: 4 }),
      w("est", "verb", "sum", "be", "became", "3rd sg. perf.", { pv: 3, of: 3, after: "." })],
      [["my", 1], ["brother", 0], ["became", [3, 4]], ["king", 2]],
      "My brother became king.",
      null,
      [["will become", [3, 4], "tense", "“Will become” would be <i>fīet</i>. <i>Factus est</i> is over: became."],
       ["made", [3, 4], "voice", "“Made” would be <i>fēcit</i>. <i>Factus est</i> is the passive: was made, became."],
       ["brothers", 0, "noun-number", "<i>Frāter</i> is one brother. Several would be <i>frātrēs</i>."]],
      ["order", "First <i>meus</i> with its noun, then <i>factus est</i>, and last what he became."],
      [{ say: "Look at the verb <i>factus est</i>: over, or still to come?", eliminates: "tense" },
       { say: "Does he make somebody king, or is he the king himself?" }],
      "<i>Fīō</i> borrows its perfect from <i>faciō</i>: <i>factus est</i>, “was made”. Whoever was made king became king."),

    q(11, [
      w("Medicī", "nom", "medicus", "doctor, physician", "the doctors", "nom. pl."),
      w("senem", "acc", "senex", "old, aged; old man", "the old man", "acc. sg."),
      w("cūrābant", "verb", "cūrō", "care for, attend to; heal", "(they) were caring for", "3rd pl. impf.", { after: "." })],
      [["the doctors", 0], ["were caring for", 2], ["the old man", 1]],
      "The doctors were caring for the old man.",
      null,
      [["will care for", 2, "tense", "“Will care for” would be <i>cūrābunt</i>. The sign <b>-bā-</b> is the past."],
       ["the old men", 1, "noun-number", "<i>Senem</i> is one old man. Several would be <i>senēs</i>."],
       ["was caring for", 2, "number", "“Was caring for” would be <i>cūrābat</i>, one doctor. <i>Cūrābant</i> is several."]],
      ["order", "First <i>medicī</i>, then <i>cūrābant</i>, and last whom."],
      [{ say: "Look at the verb <i>cūrābant</i>: what does <b>-ba-</b> say?", eliminates: "tense" },
       { say: "Who cares for whom? <i>Senem</i> ends in <b>-em</b>." }],
      "<i>Cūrō</i> has a plain object: <i>senem</i>. Its “for” is only English, as in “care for somebody”."),

    q(12, [
      w("Tyrannus", "nom", "tyrannus", "absolute ruler, tyrant", "the tyrant", "nom. sg."),
      w("cīvēs", "acc", "cīvis", "citizen", "the citizens", "acc. pl."),
      w("tacēre", "verb", "taceō", "be silent, leave unmentioned", "to be silent", "infinitive"),
      w("cōgēbat", "verb", "cōgō", "force, compel", "used to force", "3rd sg. impf.", { after: "." })],
      [["the tyrant", 0], ["used to force", 3], ["the citizens", 1], ["to be silent", 2]],
      "The tyrant used to force the citizens to be silent.",
      null,
      [["will force", 3, "tense", "“Will force” would be <i>cōget</i>. The sign <b>-ēbā-</b> is the past: used to force."],
       ["are silent", 2, "infinitive", "“Are silent” would be <i>tacent</i>. <i>Tacēre</i> is an infinitive: to be silent."]],
      ["order", "First <i>tyrannus</i>, then <i>cōgēbat</i> and whom, and <i>tacēre</i> last."],
      [{ say: "Look at the verb <i>cōgēbat</i>: what does <b>-ēbā-</b> say?", eliminates: "tense" },
       { say: "After <i>cōgō</i> stands an infinitive. How does English say it?" }],
      "<i>Cōgō</i> goes like <i>iubeō</i>, without <i>ut</i>: an accusative, <i>cīvēs</i>, and an infinitive, <i>tacēre</i>."),

    q(13, [
      w("Senātus", "nom", "senātus", "senate", "the senate", "nom. sg."),
      w("lēgēs", "acc", "lēx", "law, statute", "laws", "acc. pl."),
      w("bonās", "acc", "bonus", "good, kind", "good", "acc. pl.", { of: 1 }),
      w("dēcernit", "verb", "dēcernō", "decide, settle, decree", "decrees", "3rd sg. pres.", { after: "." })],
      [["the senate", 0], ["decrees", 3], ["good", 2], ["laws", 1]],
      "The senate decrees good laws.",
      null,
      [["decreed", 3, "tense", "“Decreed” would be <i>dēcrēvit</i>. <i>Dēcernit</i> is now: decrees."],
       ["law", 1, "noun-number", "<i>Lēgēs</i> is several laws. One would be <i>lēgem</i>."],
       ["is decreed", 3, "voice", "“Is decreed” would be <i>dēcernitur</i>. The senate does it."]],
      ["order", "First <i>senātus</i>, then <i>dēcernit</i>, and last <i>bonās</i> with its noun."],
      [{ say: "Look at the verb <i>dēcernit</i>: now, or over?", eliminates: "tense" },
       { say: "One law, or several? <i>Bonās</i> tells it." }],
      "<i>Dēcernit</i> is a form of <i>dēcernō, dēcernere, dēcrēvī, dēcrētum</i>. The fourth part gave English its “decree”."),

    q(14, [
      w("Cupīdinem", "acc", "cupīdō", "desire, passion", "the desire", "acc. sg."),
      w("pecūniae", "gen", "pecūnia", "money", "for money", "gen. sg."),
      w("contemnō", "verb", "contemnō", "despise, scorn", "I despise", "1st sg. pres.", { after: "." })],
      [["I despise", 2], ["the desire", 0], ["for money", 1]],
      "I despise the desire for money.",
      null,
      [["they despise", 2, "person", "“They despise” would be <i>contemnunt</i>. The ending <b>-ō</b> is “I”."],
       ["I despised", 2, "tense", "“I despised” would be <i>contempsī</i>. <i>Contemnō</i> is now: I despise."],
       ["with money", 1, "preposition", "“With money” would be <i>cum pecūniā</i>. <i>Pecūniae</i> tells what the desire is for."]],
      ["order", "First <i>contemnō</i>, then <i>cupīdinem</i>, and last what it is for."],
      [{ say: "Look at the verb <i>contemnō</i>: who is <b>-ō</b>?", eliminates: "person" },
       { say: "<i>Pecūniae</i> is a genitive. What does the desire want?" }],
      "Latin says “the desire <b>of</b> money”, with a genitive. In English we have a desire <b>for</b> something: <i>pecūniae</i>."),

    q(15, [
      w("Sorōrem", "acc", "soror", "sister", "sister", "acc. sg."),
      w("meam", "acc", "meus", "my", "my", "acc. sg.", { of: 0 }),
      w("ōrō", "verb", "ōrō", "speak, plead; beg, pray", "I beg", "1st sg. pres."),
      w("ut", null, "ut", UT_G, "to", "conjunction", { cl: true }),
      w("mihi", "dat", "ego", "I", "me", "dat. sg.", { cl: true }),
      w("ignōscat", "verb", "ignōscō", "grant pardon to, forgive", "forgive", "3rd sg. pres. subjunctive", { cl: true, after: "." })],
      [["I beg", 2], ["my", 1], ["sister", 0], ["to forgive", [3, 5]], ["me", 4]],
      "I beg my sister to forgive me.",
      null,
      [["to me", 4, "preposition", "<i>Mihi</i> is a dative, but English says “forgive me”, without “to”."],
       ["I begged", 2, "tense", "“I begged” would be <i>ōrāvī</i>. <i>Ōrō</i> is now: I beg."],
       ["sisters", 0, "noun-number", "<i>Sorōrem</i> is one sister. Several would be <i>sorōrēs</i>."]],
      ["order", "First <i>ōrō</i>, then <i>meam</i> with its noun, and the clause with <i>ut</i> last."],
      [{ say: "Look at the verb <i>ōrō</i>: now, or over?", eliminates: "tense" },
       { say: "<i>Ignōscō</i> is “grant pardon to”. Does “forgive” need a “to”?" }],
      "Two verbs, two cases: <i>ōrō</i> has the object <i>sorōrem</i>, and <i>ignōscat</i> the dative <i>mihi</i>.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["36t"] = {
    chapter: 36, grade: 9,
    method: [
      { title: "Read the verb", text: "Does it ask, beg, urge, tell or order? Then a clause with ut or nē says what should be done." },
      { title: "Read the clause", text: "Ut taceāmus is “that we should be silent”. After “command us” plain English says “to be silent”." },
      { title: "Mind the nē", text: "Nē discēdat is “not to go away”. One little word turns the whole order round." }
    ],
    files: [{
      id: "c36-say", n: 14, title: "Say It in English",
      blurb: "Read the Latin, build the English: “The teacher told me to read”.",
      briefing: [
        { mood: "wave", say: "A sentence in Latin, and English words to build it with. Some of the words are traps." },
        { mood: "point", show: "recap", say: "My method: find the verb of asking first. Then read the clause with <i>ut</i> as one piece: “to …”." },
        { mood: "think", say: "<i>Nōbīs imperant ut taceāmus</i> is “they command us <b>to be silent</b>”. Plain English needs no “that” and no “should”." },
        { mood: "think", say: "<i>Fīō</i> is “become”. What somebody becomes is a nominative: <i>medicus fīet</i>, “will become a doctor”." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "ut taceāmus: to be silent." },
        { k: "verb", text: "nē discēdat: not to go away." },
        { k: "dat", text: "nōbīs imperant: they command us." },
        { k: "nom", text: "medicus fīet: will become a doctor." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
