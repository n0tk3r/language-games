/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 37 (9th grade, Latin III), add-on "37t" (2.40).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["37t"] and has no other effect. The game loads it with the
 * files of chapter 37 (chapter 37's entry in js/courses.js names it in more) and adds its file after them.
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
 * Places and times without a preposition: the names of cities, domus, rūs and humus say with the case alone where one goes
 * to (an accusative: "Rōmam", to Rome), where one is (the locative: "Rōmae", in Rome; job "loc") and where one comes from
 * (an ablative: "Rōmā", from Rome). The word's one tile says it whole ("to Rome"), and the slip k "preposition" is one of the
 * other two. A time word in the accusative says how long ("trēs hōrās", for three hours), in the ablative when or
 * within what time.
 *   eō          and its compounds in the tenses of the indicative, in the subjunctive, the infinitive and the future infinitive
 *   licet       en is "may"; the one who may do it is a dative, and the English makes it the subject ("vōbīs", you (pl.))
 *   soleō       "are accustomed", with an infinitive
 *
 * CD_MORE["37t"] = {
 *   chapter: 37, grade: 9,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c37-say  Say It in English: read the Latin as in the homework and build the English from word tiles.
 *   ]
 * }
 *
 * Words: chapters 1 to 37 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter. Forms: the tenses met so far and the four tenses of the subjunctive (chapters 28 to 30).
 */
(function (root) {
  "use strict";

  var TR_PROMPT = "What does it say? Tap the words in order.";
  /** the dictionary meaning of the little word of the clause */
  var UT_G = "so that, to; that; as, when";
  /** a word: form, job (case key, "pred", "verb" or null), headword, dictionary meaning, meaning here, form */
  function w(form, job, lemma, g, en, f, extra) {
    var o = { w: form, r: job, lemma: lemma, g: g, en: en, f: f };
    if (extra) { for (var k in extra) { o[k] = extra[k]; } }
    return o;
  }
  /** a question: number, words, right tiles [[t, w]], the translation, its other orders, decoys [[t, w, k, say]],
      order [k, say], clues, why */
  function q(n, words, tiles, translation, also, decoys, order, clues, why) {
    var o = { id: "c37-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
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
  /** the future infinitive, two words: the place of the first, its form, headword, dictionary meaning, meaning here, form, and
      the place of its subject (stmt: the verb that says it) */
  function ie(i, form, lemma, g, en, f, s) {
    return [w(form, "verb", lemma, g, en, f, { pv: i + 1, stmt: s }),
      w("esse", "verb", "sum", "be", en, f, { pv: i, of: i, after: "." })];
  }

  var QUESTIONS = [
    q(1, [
      w("Crās", null, "crās", "tomorrow", "tomorrow", "adverb"),
      w("Rōmam", "acc", "Rōma", "Rome", "to Rome", "acc. sg."),
      w("ībō", "verb", "eō", "go", "I will go", "1st sg. fut.", { after: "." })],
      [["I will go", 2], ["to Rome", 1], ["tomorrow", 0]],
      "I will go to Rome tomorrow.",
      ["Tomorrow I will go to Rome.", "I will go tomorrow to Rome."],
      [["I go", 2, "tense", "“I go” would be <i>eō</i>. The <b>b</b> of <i>ībō</i> is the future: I will go."],
       ["in Rome", 1, "preposition", "“In Rome” would be <i>Rōmae</i>. The accusative <i>Rōmam</i> says to where."],
       ["from Rome", 1, "preposition", "“From Rome” would be <i>Rōmā</i>, an ablative. <i>Rōmam</i> is an accusative."]],
      ["order", "First <i>ībō</i>, then to where. <i>Crās</i> can stand first or last."],
      [{ say: "Look at the verb <i>ībō</i>: now, or later?", eliminates: "tense" },
       { say: "<i>Rōmam</i> is an accusative. To where, or from where?" }],
      "The name of a city takes no preposition: the accusative <i>Rōmam</i> alone is “to Rome”."),

    q(2, [
      w("Puerī", "nom", "puer", "boy", "the boys", "nom. pl."),
      w("domum", "acc", "domus", "home, house", "home", "acc. sg."),
      w("redeunt", "verb", "redeō", "go back, return", "(they) return", "3rd pl. pres.", { after: "." })],
      [["the boys", 0], ["return", 2], ["home", 1]],
      "The boys return home.",
      null,
      [["will return", 2, "tense", "“Will return” would be <i>redībunt</i>. <i>Redeunt</i> is now: return."],
       ["at home", 1, "preposition", "“At home” would be <i>domī</i>. The accusative <i>domum</i> says to where: home."],
       ["the boy", 0, "noun-number", "<i>Puerī</i> with <i>redeunt</i> is several boys. One would be <i>puer</i>."]],
      ["order", "First <i>puerī</i>, then <i>redeunt</i>, and last to where."],
      [{ say: "Look at the verb <i>redeunt</i>: now, or later?", eliminates: "tense" },
       { say: "<i>Domum</i> is an accusative. Where they are, or where they go to?" }],
      "<i>Domus</i> behaves like a city: no preposition. The accusative <i>domum</i> is the place to which, “home”."),

    q(3, [
      w("Frāter", "nom", "frāter", "brother", "brother", "nom. sg."),
      w("meus", "nom", "meus", "my", "my", "nom. sg.", { of: 0 }),
      w("Athēnīs", "loc", "Athēnae", "Athens", "in Athens", "locative"),
      w("vīvit", "verb", "vīvō", "live", "lives", "3rd sg. pres.", { after: "." })],
      [["my", 1], ["brother", 0], ["lives", 3], ["in Athens", 2]],
      "My brother lives in Athens.",
      null,
      [["lived", 3, "tense", "“Lived” would be <i>vīxit</i>. <i>Vīvit</i> is now: lives."],
       ["to Athens", 2, "preposition", "“To Athens” would be <i>Athēnās</i>. <i>Vīvit</i> goes with a place where."],
       ["live", 3, "number", "“They live” would be <i>vīvunt</i>. <i>Vīvit</i> is one person: lives."]],
      ["order", "First <i>meus</i> with its noun, then <i>vīvit</i>, and last where."],
      [{ say: "Look at the verb <i>vīvit</i>: now, or over?", eliminates: "tense" },
       { say: "<i>Athēnīs</i> can say where, or from where. Which one goes with <i>vīvit</i>?" }],
      "<i>Athēnae</i> is a plural name, so “in Athens” and “from Athens” look the same: <i>Athēnīs</i>. The verb decides."),

    q(4, [
      w("Eāmus", "verb", "eō", "go", "let us go", "1st pl. pres. subjunctive"),
      w("domum", "acc", "domus", "home, house", "home", "acc. sg.", { after: "," }),
      w("amīcī", "voc", "amīcus", "friend", "friends", "voc. pl.", { after: "!" })],
      [["let us go", 0], ["home", 1], ["friends", 2]],
      "Let us go home, friends!",
      ["Friends, let us go home!"],
      [["we go", 0, "mood", "“We go” would be <i>īmus</i>, a fact. The <b>-ā-</b> of <i>eāmus</i> is the subjunctive."],
       ["from home", 1, "preposition", "“From home” would be <i>domō</i>. The accusative <i>domum</i> says to where."],
       ["friend", 2, "noun-number", "<i>Amīcī</i> calls several friends. One friend would be <i>amīce</i>."]],
      ["order", "<i>Amīcī</i> are the ones called: first or last, with a comma."],
      [{ say: "Look at the verb <i>eāmus</i>: a fact, or a wish?", eliminates: "mood" },
       { say: "<i>Domum</i>: to where, or from where?" }],
      "<i>Eāmus</i> is the present subjunctive of <i>eō</i>. In the “we” form it is a call to act: “let us go”."),

    q(5, [
      w("Discipulī", "nom", "discipulus", "learner, student", "the students", "nom. pl."),
      w("librōs", "acc", "liber", "book", "books", "acc. pl."),
      w("legere", "verb", "legō", "pick out, choose; read", "to read", "infinitive"),
      w("solent", "verb", "soleō", "be accustomed", "(they) are accustomed", "3rd pl. pres.", { after: "." })],
      [["the students", 0], ["are accustomed", 3], ["to read", 2], ["books", 1]],
      "The students are accustomed to read books.",
      null,
      [["were accustomed", 3, "tense", "“Were accustomed” would be <i>solitī sunt</i>. <i>Solent</i> is now."],
       ["read", 2, "infinitive", "<i>Legere</i>, with <b>-re</b>, is “to read”. “Read” would be <i>legunt</i>."],
       ["is accustomed", 3, "number", "“Is accustomed” would be <i>solet</i>. <i>Solent</i> is several people."]],
      ["order", "First who, then <i>solent</i>, then the infinitive <i>legere</i>, and last what."],
      [{ say: "Look at the verb <i>solent</i>: now, or over?", eliminates: "tense" },
       { say: "<i>Legere</i> ends in <b>-re</b>. Which form of the verb is that?" }],
      "<i>Soleō</i> has an infinitive beside it: <i>legere solent</i>. Plain English often says “they usually read”."),

    q(6, [
      w("Trēs", "acc", "trēs", "three", "three", "acc. pl.", { of: 1 }),
      w("hōrās", "acc", "hōra", "hour, time", "for hours", "acc. pl."),
      w("librum", "acc", "liber", "book", "the book", "acc. sg."),
      w("legēbam", "verb", "legō", "pick out, choose; read", "I was reading", "1st sg. impf.", { after: "." })],
      [["I was reading", 3], ["the book", 2], ["for three hours", [0, 1]]],
      "I was reading the book for three hours.",
      ["For three hours I was reading the book."],
      [["I will read", 3, "tense", "“I will read” would be <i>legam</i>. The sign <b>-ēbā-</b> is the past."],
       ["we were reading", 3, "number", "“We were reading” would be <i>legēbāmus</i>. The ending <b>-m</b> is “I”."],
       ["within three hours", [0, 1], "preposition", "“Within three hours” would be <i>tribus hōrīs</i>. The accusative says how long."]],
      ["order", "First <i>legēbam</i>, then what. The time can stand first or last."],
      [{ say: "Look at the verb <i>legēbam</i>: before, or later?", eliminates: "tense" },
       { say: "<i>Trēs hōrās</i> is an accusative: when, or how long?" }],
      "A stretch of time is an accusative without a preposition: <i>trēs hōrās</i>, “for three hours”."),

    q(7, [
      w("Nunc", null, "nunc", "now, at present", "now", "adverb"),
      w("vōbīs", "dat", "tū", "you", "you (pl.)", "dat. pl."),
      w("exīre", "verb", "exeō", "go out, exit", "go out", "infinitive"),
      w("licet", "verb", "licet", "it is permitted, one may", "may", "3rd sg. pres.", { after: "." })],
      [["now", 0], ["you (pl.)", 1], ["may", 3], ["go out", 2]],
      "Now you (pl.) may go out.",
      ["You (pl.) may go out now.", "You (pl.) may now go out."],
      [["must", 3, "meaning", "“You (pl.) must” would be <i>dēbētis</i>. <i>Licet</i> gives a permission: may."],
       ["you (sg.)", 1, "number", "<i>Vōbīs</i> is several people. One person would be <i>tibi</i>."],
       ["went out", 2, "infinitive", "<i>Exīre</i>, with <b>-re</b>, is an infinitive. “You (pl.) went out” would be <i>exīstis</i>."]],
      ["order", "First who may do it, <i>vōbīs</i>, then <i>licet</i>, then the infinitive."],
      [{ say: "Look at the verb <i>licet</i>: a duty, or a permission?", eliminates: "meaning" },
       { say: "Is <i>vōbīs</i> one person, or several?" }],
      "<i>Licet</i> never has a person as its subject: “it is permitted”. The one who may do it is a dative, here <i>vōbīs</i>."),

    q(8, [
      w("Cōnsul", "nom", "cōnsul", "consul", "the consul", "nom. sg."),
      w("Rōmā", "abl", "Rōma", "Rome", "from Rome", "abl. sg."),
      w("Syrācūsās", "acc", "Syrācūsae", "Syracuse", "to Syracuse", "acc. pl."),
      w("iit", "verb", "eō", "go", "went", "3rd sg. perf.", { after: "." })],
      [["the consul", 0], ["went", 3], ["from Rome", 1], ["to Syracuse", 2]],
      "The consul went from Rome to Syracuse.",
      ["The consul went to Syracuse from Rome."],
      [["goes", 3, "tense", "“Goes” would be <i>it</i>. The stem <i>i-</i> with <b>-it</b> makes <i>iit</i>: went."],
       ["to Rome", 1, "preposition", "“To Rome” would be <i>Rōmam</i>. The ablative <i>Rōmā</i> says from where."],
       ["in Syracuse", 2, "preposition", "“In Syracuse” would be <i>Syrācūsīs</i>. The accusative <i>Syrācūsās</i> says to where."]],
      ["order", "First <i>cōnsul</i>, then <i>iit</i>, and then the two cities."],
      [{ say: "Look at the verb <i>iit</i>: now, or over?", eliminates: "tense" },
       { say: "One city is an ablative, one an accusative. Where does the consul start?" }],
      "Two cities without a preposition: the ablative <i>Rōmā</i> is the start, the accusative <i>Syrācūsās</i> the goal."),

    q(9, [
      w("Fīliī", "nom", "fīlius", "son", "sons", "nom. pl."),
      w("nostrī", "nom", "noster", "our, ours", "our", "nom. pl.", { of: 0 }),
      w("humī", "loc", "humus", "ground, earth, soil", "on the ground", "locative"),
      w("dormiēbant", "verb", "dormiō", "sleep", "(they) used to sleep", "3rd pl. impf.", { after: "." })],
      [["our", 1], ["sons", 0], ["used to sleep", 3], ["on the ground", 2]],
      "Our sons used to sleep on the ground.",
      ["On the ground our sons used to sleep."],
      [["will sleep", 3, "tense", "“Will sleep” would be <i>dormient</i>. The sign <b>-iēbā-</b> is the past."],
       ["son", 0, "noun-number", "<i>Fīliī</i> with <i>dormiēbant</i> is several sons. One would be <i>fīlius</i>."],
       ["from the ground", 2, "preposition", "“From the ground” would be <i>humō</i>. The locative <i>humī</i> says where."]],
      ["order", "First <i>nostrī</i> with its noun, then <i>dormiēbant</i>. <i>Humī</i> stands first or last."],
      [{ say: "Look at the verb <i>dormiēbant</i>: before, or later?", eliminates: "tense" },
       { say: "<i>Humī</i> is a locative. In what place, or from where?" }],
      "<i>Humus</i> has a locative, as <i>domus</i> has: <i>humī</i>, “on the ground”. It needs no preposition."),

    q(10, [
      w("Magister", "nom", "magister", "schoolmaster, teacher", "the teacher", "nom. sg."),
      w("saepe", null, "saepe", "often", "often", "adverb"),
      w("peregrīnābātur", "verb", "peregrīnor", "travel abroad, wander", "used to travel abroad", "3rd sg. impf. deponent", { after: "." })],
      [["the teacher", 0], ["often", 1], ["used to travel abroad", 2]],
      "The teacher often used to travel abroad.",
      ["Often the teacher used to travel abroad.", "The teacher used to travel abroad often."],
      [["will travel abroad", 2, "tense", "“Will travel abroad” would be <i>peregrīnābitur</i>. The sign <b>-bā-</b> is the past."],
       ["the teachers", 0, "noun-number", "<i>Magister</i> is one teacher. Several would be <i>magistrī</i>."],
       ["always", 1, "meaning", "<i>Saepe</i> is “often”. “Always” would be <i>semper</i>."]],
      ["order", "First <i>magister</i>, then the verb. <i>Saepe</i> stands before it, or at an end."],
      [{ say: "Look at the verb <i>peregrīnābātur</i>: before, or later?", eliminates: "tense" },
       { say: "<i>Peregrīnor</i> is a deponent. Is its meaning passive, or active?" }],
      "<i>Peregrīnābātur</i> looks passive, but <i>peregrīnor</i> is a deponent: the teacher does the traveling."),

    q(11, [
      w("Exiērunt", "verb", "exeō", "go out, exit", "they went out", "3rd pl. perf."),
      w("ut", null, "ut", UT_G, "to", "conjunction", { cl: true }),
      w("lūnam", "acc", "lūna", "moon", "the moon", "acc. sg.", { cl: true }),
      w("vidērent", "verb", "videō", "see", "see", "3rd pl. impf. subjunctive", { cl: true, after: "." })],
      [["they went out", 0], ["to see", [1, 3]], ["the moon", 2]],
      "They went out to see the moon.",
      null,
      [["we went out", 0, "person", "“We went out” would be <i>exiimus</i>. The ending <b>-ērunt</b> is “they”."],
       ["they will go out", 0, "tense", "“They will go out” would be <i>exībunt</i>. <i>Exiērunt</i> is over."],
       ["they saw", [1, 3], "mood", "“They saw” would be <i>vīdērunt</i>. After <i>ut</i>, <i>vidērent</i> tells the purpose."]],
      ["order", "First <i>exiērunt</i>, then why: <i>ut</i> with its verb, and last what."],
      [{ say: "Look at the verb <i>exiērunt</i>: who is <b>-ērunt</b>?", eliminates: "person" },
       { say: "<i>Ut</i> with a subjunctive: a fact, or a purpose?" }],
      "<i>Ut vidērent</i> tells why they went out: “to see”. After a past verb stands the imperfect subjunctive."),

    q(12, [
      w("Post", null, "post", "after, behind", "after", "preposition"),
      w("iter", "acc", "iter", "road, route, journey", "the journey", "acc. sg."),
      w("domī", "loc", "domus", "home, house", "at home", "locative"),
      w("requiēvimus", "verb", "requiēscō", "rest", "we rested", "1st pl. perf.", { after: "." })],
      [["we rested", 3], ["at home", 2], ["after the journey", [0, 1]]],
      "We rested at home after the journey.",
      ["After the journey we rested at home."],
      [["we rest", 3, "tense", "“We rest” would be <i>requiēscimus</i>. <i>Requiēvimus</i> is over: we rested."],
       ["from home", 2, "preposition", "“From home” would be <i>domō</i>. The locative <i>domī</i> says where."],
       ["before the journey", [0, 1], "meaning", "<i>Post</i> is “after”. “Before” would be <i>ante</i>."]],
      ["order", "First <i>requiēvimus</i>, then where. <i>Post iter</i> can stand first or last."],
      [{ say: "Look at the verb <i>requiēvimus</i>: now, or over?", eliminates: "tense" },
       { say: "<i>Domī</i>, not <i>domum</i>: are they at a place, or on the way to it?" }],
      "<i>Domī</i> is the locative of <i>domus</i>, “at home”. <i>Iter</i> is neuter, so its accusative is <i>iter</i> again."),

    q(13, [
      w("Rūrī", "loc", "rūs", "the country, countryside", "in the country", "locative"),
      w("multōs", "acc", "multus", "much, many", "many", "acc. pl.", { of: 2 }),
      w("equōs", "acc", "equus", "horse", "horses", "acc. pl."),
      w("vīdimus", "verb", "videō", "see", "we saw", "1st pl. perf.", { after: "." })],
      [["we saw", 3], ["many", 1], ["horses", 2], ["in the country", 0]],
      "We saw many horses in the country.",
      ["In the country we saw many horses."],
      [["we see", 3, "tense", "“We see” would be <i>vidēmus</i>. <i>Vīdimus</i>, with <b>-ī-</b>, is over: we saw."],
       ["they saw", 3, "person", "“They saw” would be <i>vīdērunt</i>. The ending <b>-imus</b> is “we”."],
       ["from the country", 0, "preposition", "“From the country” would be <i>rūre</i>, an ablative. <i>Rūrī</i> is the locative."]],
      ["order", "First <i>vīdimus</i>, then <i>multōs</i> with its noun. <i>Rūrī</i> stands first or last."],
      [{ say: "Look at the verb <i>vīdimus</i>: now, or over?", eliminates: "tense" },
       { say: "<i>Rūrī</i> is a locative, like <i>domī</i>. What does it say?" }],
      "<i>Rūs</i> has a locative, too: <i>rūrī</i>, “in the country”. A city, <i>domus</i>, <i>rūs</i> and <i>humus</i> need no <i>in</i>."),

    q(14, [
      w("Rēx", "nom", "rēx", "king", "the king", "nom. sg."),
      w("paucīs", "abl", "paucī", "few, a few", "a few", "abl. pl.", { of: 2 }),
      w("diēbus", "abl", "diēs", "day", "within days", "abl. pl."),
      w("abībit", "verb", "abeō", "go away, depart, leave", "will go away", "3rd sg. fut.", { after: "." })],
      [["the king", 0], ["will go away", 3], ["within a few days", [1, 2]]],
      "The king will go away within a few days.",
      ["Within a few days the king will go away."],
      [["goes away", 3, "tense", "“Goes away” would be <i>abit</i>. The sign <b>-bi-</b> is the future."],
       ["will return", 3, "meaning", "“Will return” would be <i>redībit</i>. <i>Ab-</i> is “away”, <i>red-</i> is “back”."],
       ["for a few days", [1, 2], "preposition", "“For a few days” would be <i>paucōs diēs</i>. The ablative says within what time."]],
      ["order", "First <i>rēx</i>, then <i>abībit</i>. The time can stand first or last."],
      [{ say: "Look at the verb <i>abībit</i>: now, or later?", eliminates: "tense" },
       { say: "<i>Paucīs diēbus</i> is an ablative: how long, or within what time?" }],
      "An ablative of time without a preposition says when, or within what time: <i>paucīs diēbus</i>, “within a few days”."),

    q(15, [
      w("Cōnsul", "nom", "cōnsul", "consul", "the consul", "nom. sg."),
      w("dīcit", "verb", "dīcō", "say, tell, speak", "says", "3rd sg. pres."),
      w("fīliam", "acc", "fīlia", "daughter", "that the daughter", "acc. sg.", { stmt: 3 })].concat(
      ie(3, "reditūram", "redeō", "go back, return", "will return", "fut. infinitive", 2)),
      [["the consul", 0], ["says", 1], ["that the daughter", 2], ["will return", [3, 4]]],
      "The consul says that the daughter will return.",
      null,
      [["said", 1, "tense", "“Said” would be <i>dīxit</i>. <i>Dīcit</i> is now: says."],
       ["has returned", [3, 4], "tense", "“Has returned” would be <i>rediisse</i>. <i>Reditūram esse</i> is still to come."],
       ["that the daughters", 2, "noun-number", "<i>Fīliam</i> is one daughter. More: <i>fīliās</i>, and then <i>reditūrās esse</i>."]],
      ["order", "First who speaks, then <i>dīcit</i>, then the statement: that the daughter will return."],
      [{ say: "Look at the verb <i>dīcit</i>: now, or over?", eliminates: "tense" },
       { say: "<i>Reditūram esse</i> has <b>-ūr-</b>: before, or later?" }],
      "<i>Reditūram esse</i> is the future infinitive of <i>redeō</i>: after a verb of saying, “that the daughter will return”.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["37t"] = {
    chapter: 37, grade: 9,
    method: [
      { title: "Read the verb", text: "Eō is “I go”, ībō “I will go”, iī “I went”, eāmus “let us go”. The compounds do the same." },
      { title: "Read the place", text: "Rōmam is to Rome, Rōmae in Rome, Rōmā from Rome. Domus, rūs and humus need no preposition either." },
      { title: "Read the time", text: "An accusative says how long: trēs hōrās. An ablative says when, or within what time: paucīs diēbus." }
    ],
    files: [{
      id: "c37-say", n: 14, title: "Say It in English",
      blurb: "Read the Latin, build the English: “I will go to Rome tomorrow”.",
      briefing: [
        { mood: "wave", say: "A sentence in Latin, and English words to build it with. Some of the words are traps." },
        { mood: "point", show: "recap", say: "My method: the verb first. Then I ask each place and each time: which case is it?" },
        { mood: "think", say: "<i>Rōmam</i> is “to Rome”, <i>Rōmae</i> “in Rome” and <i>Rōmā</i> “from Rome”. In Latin the ending says it all." },
        { mood: "think", say: "<i>Trēs hōrās</i>, an accusative, is “for three hours”. <i>Tribus hōrīs</i>, an ablative, is “within three hours”." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "acc", text: "Rōmam: to Rome; domum: home." },
        { k: "loc", text: "Rōmae: in Rome; domī: at home." },
        { k: "abl", text: "Rōmā: from Rome; domō: from home." },
        { k: "verb", text: "ībō: I will go; iī: I went; licet: may." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
