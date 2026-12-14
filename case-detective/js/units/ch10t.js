/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 10 (7th grade, Latin IB), add-on "10t" (2.13).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["10t"] and has no other effect. The game loads it with the
 * files of chapter 10 (chapter 10's entry in js/courses.js names it in more) and adds its file after them: the
 * file comes after the chapter's own files, and the word list below is joined to chapter 10's list.
 *
 * Strings named say / why and the clue texts may contain the inline tags <b>, <i> and <u> only. Everything
 * else is plain text: the file title and blurb, recap items, the method, the tiles, the translation and its
 * other orders (also), a word's g, en and f. (A word-list group whose title is a title of chapter 10's own
 * list joins that group; the others are added after it.)
 *
 * Shape: the file has the shape of the files of CD_DATA (see the header of js/data.js). Its questions are of
 * type "sentence" with kind "translate": a short Latin sentence (words) and a tray of English word tiles.
 *   tiles        the right English, tile by tile, in order: { t: text, w: the index (or indexes) in words
 *                of the Latin word it reads }
 *   translation  the tiles as one sentence (a capital, commas, the final mark); also: the same tiles in
 *                another right order
 *   decoys       wrong tiles { t, w, k, say }: each the reading a child gives one word when one point goes
 *                wrong; k is the slip (number, person, command, noun-number, to-whom, neuter, preposition,
 *                tense, lookalike), say is what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in a wrong order (who-whom
 *                or order)
 * Each word has its dictionary meaning g (shown on a tap before the answer, so it never tells a form), its
 * meaning in this sentence en and its form f (both shown after the answer). A describing word has of, the
 * index of its noun in words.
 *
 * CD_MORE["10t"] = {
 *   chapter: 10, grade: 7,
 *   method: [{ title, text }],                                         // the method of the file below
 *   wordList: { groups: [{ title, items: [{ la, note?, en }] }] },   // older entries the sentences use
 *   files: [
 *     c10-say  Say It in English: read the Latin as in the homework and build the English from word tiles;
 *              the fourth family (audiō, audīre) and the -iō verbs (capiō, capere) in three tenses: -it and
 *              -iunt now, -iet, -ient and -iam later, -iēbā- "used to" or "was ...ing"; the orders capite and
 *              fac; dīcō and vīvō like agō (dīcēbam, vīvet); cum with the ablative; quoniam "since"; veniō
 *              against inveniō, vīvō against vincō.
 *   ]
 * }
 *
 * Words: chapters 1 to 10 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter. Forms: the present, imperfect and future of the four families and of the -iō verbs; the orders;
 * the first, second and third declensions. No perfect.
 */
(function (root) {
  "use strict";

  var TR_PROMPT = "What does it say? Tap the words in order.";

  /** a word: form, job (case key, "verb" or null), headword, dictionary meaning, meaning here, form */
  function w(form, job, lemma, g, en, f, extra) {
    var o = { w: form, r: job, lemma: lemma, g: g, en: en, f: f };
    if (extra) { for (var k in extra) { o[k] = extra[k]; } }
    return o;
  }
  /** a question: number, words, right tiles [[t, w]], the translation, its other orders, decoys [[t, w, k, say]],
      order [k, say], clues, why */
  function q(n, words, tiles, translation, also, decoys, order, clues, why) {
    var o = { id: "c10-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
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
      w("Crās", null, "crās", "tomorrow", "tomorrow", "adverb"),
      w("dē", null, "dē", "about, concerning", "about", "preposition"),
      w("amīcitiā", "abl", "amīcitia", "friendship", "friendship", "abl. sg."),
      w("audiēs", "verb", "audiō", "hear, listen to", "you (sg.) will hear", "2nd sg. fut.", { after: "." })],
      [["tomorrow", 0], ["you (sg.) will hear", 3], ["about friendship", [1, 2]]],
      "Tomorrow you (sg.) will hear about friendship.",
      ["You (sg.) will hear about friendship tomorrow.", "You (sg.) will hear tomorrow about friendship."],
      [["you (sg.) hear", 3, "tense", "<i>Audiēs</i> has <b>-iē-</b>: the future, “you (sg.) will hear”. “You (sg.) hear” would be <i>audīs</i>."],
       ["you (pl.) will hear", 3, "number", "<i>Audiēs</i> ends in <b>-s</b>: one person, “you (sg.)”. “You (pl.) will hear” would be <i>audiētis</i>."]],
      ["order", "Say when first or last: <i>Crās</i>, tomorrow. Then who and what: you (sg.) will hear, and about what."],
      [{ say: "Look at the verb’s ending: <i>audiēs</i>. One person, or more?", eliminates: "number" },
       { say: "<i>Audiēs</i> or <i>audīs</i>? Which one has an <b>e</b> before the <b>-s</b>?" }],
      "<i>Audiēs</i>: <b>-iē-</b> is “will” in the fourth family, <b>-s</b> is “you (sg.)”. <i>Dē amīcitiā</i> is “about friendship”."),

    q(2, [
      w("Capite", "verb", "capiō", "take", "take (pl.)", "imperative pl."),
      w("dōna", "acc", "dōnum", "gift, present", "the gifts", "acc. pl.", { after: "," }),
      w("amīcī", "voc", "amīcus", "friend", "friends", "voc. pl.", { after: "!" })],
      [["take (pl.)", 0], ["the gifts", 1], ["friends", 2]],
      "Take (pl.) the gifts, friends!",
      ["Friends, take (pl.) the gifts!"],
      [["you (pl.) take", 0, "command", "<i>Capite</i> ends in <b>-ite</b>: an order to more than one. “You (pl.) take” would be <i>capitis</i>, with <b>-tis</b>."],
       ["take (sg.)", 0, "number", "<i>Capite</i> is an order to more than one person. To one it would be <i>cape</i>."],
       ["the gift", 1, "neuter", "<i>Dōna</i> ends in neuter <b>-a</b>: more than one gift. One gift would be <i>dōnum</i>."]],
      ["order", "An order starts with its verb in English: “take (pl.)”, then what, <i>dōna</i>. The ones called, <i>amīcī</i>, go first or last."],
      [{ say: "Look at the verb: <i>Capite</i>. An order or a statement?", eliminates: "command" },
       { say: "<i>Capite</i> or <i>cape</i>: to one person, or to more?" }],
      "<i>Capite</i>, with <b>-ite</b>, is an order to more than one: “take (pl.)”. <i>Amīcī</i> are the friends it calls."),

    q(3, [
      w("Librōs", "acc", "liber", "book", "books", "acc. pl."),
      w("novōs", "acc", "novus", "new, strange", "new", "acc. pl.", { of: 0 }),
      w("capiēbāmus", "verb", "capiō", "take", "we used to take", "1st pl. impf.", { after: "." })],
      [["we used to take", 2], ["new books", [0, 1]]],
      "We used to take new books.",
      null,
      [["we will take", 2, "tense", "<i>Capiēbāmus</i> has <b>-iēbā-</b>: the past, “we used to take”. “We will take” would be <i>capiēmus</i>."],
       ["they used to take", 2, "person", "<i>Capiēbāmus</i> ends in <b>-mus</b>: “we”. “They used to take” would be <i>capiēbant</i>."]],
      ["who-whom", "<i>Librōs novōs</i> ends like an object: the books are what is taken. The ones who take them are in the verb: we."],
      [{ say: "Look at the verb’s ending: <i>capiēbāmus</i>. Who takes?", eliminates: "person" },
       { say: "<i>Capiēbāmus</i> has <b>-iēbā-</b>. Was it, or will it be?" }],
      "<i>Capiēbāmus</i>: <b>-iēbā-</b> is “used to”, <b>-mus</b> is “we”. <i>Librōs novōs</i>, new books, is what we used to take."),

    q(4, [
      w("Fac", "verb", "faciō", "make, do", "make (sg.)", "imperative sg."),
      w("pācem", "acc", "pāx", "peace", "peace", "acc. sg.", { after: "," }),
      w("rēx", "voc", "rēx", "king", "king", "voc. sg.", { after: "!" })],
      [["make (sg.)", 0], ["peace", 1], ["king", 2]],
      "Make (sg.) peace, king!",
      ["King, make (sg.) peace!"],
      [["you (sg.) make", 0, "command", "<i>Fac</i> is an order to one person, with no <b>-e</b>. “You (sg.) make” would be <i>facis</i>."],
       ["make (pl.)", 0, "number", "<i>Fac</i> is an order to one person. To more than one it would be <i>facite</i>."]],
      ["order", "An order starts with its verb in English: “make (sg.) peace”. The one called, <i>rēx</i>, goes first or last."],
      [{ say: "Look at the verb: <i>Fac</i>. An order or a statement?", eliminates: "command" },
       { say: "<i>Fac</i> or <i>facite</i>: to one person, or to more?" }],
      "<i>Fac</i> is the short order of <i>faciō</i> to one person, like <i>dūc</i>: “make (sg.)”. <i>Rēx</i> is the one called."),

    q(5, [
      w("Rosās", "acc", "rosa", "rose", "roses", "acc. pl."),
      w("in", null, "in", "in, on", "in", "preposition"),
      w("agrō", "abl", "ager", "field, farm", "the field", "abl. sg."),
      w("inveniēbātis", "verb", "inveniō", "come upon, find", "you (pl.) used to find", "2nd pl. impf.", { after: "." })],
      [["you (pl.) used to find", 3], ["roses", 0], ["in the field", [1, 2]]],
      "You (pl.) used to find roses in the field.",
      ["In the field you (pl.) used to find roses."],
      [["you (pl.) used to come", 3, "lookalike", "<i>Inveniēbātis</i> comes from <i>inveniō</i>, “find”. “You (pl.) used to come” would be <i>veniēbātis</i>."],
       ["you (pl.) will find", 3, "tense", "<i>Inveniēbātis</i> has <b>-iēbā-</b>: the past, “used to find”. “You (pl.) will find” would be <i>inveniētis</i>."]],
      ["order", "Start with <i>inveniēbātis</i>, you (pl.) used to find, then what: <i>Rosās</i>. Where, <i>in agrō</i>, goes first or last."],
      [{ say: "Look at the verb: <i>inveniēbātis</i>. Was it, or will it be?", eliminates: "tense" },
       { say: "<i>Inveniēbātis</i> or <i>veniēbātis</i>? Look at the start of the word." }],
      "<i>Inveniēbātis</i>: <b>-iēbā-</b> is “used to”, <b>-tis</b> is “you (pl.)”, and <i>inveniō</i> is “find”. <i>In agrō</i>: in the field."),

    q(6, [
      w("Sorōrī", "dat", "soror", "sister", "to the sister", "dat. sg."),
      w("tuae", "dat", "tuus", "your", "your (sg.)", "dat. sg.", { of: 0 }),
      w("vēritātem", "acc", "vēritās", "truth", "the truth", "acc. sg."),
      w("dīcēbam", "verb", "dīcō", "say, tell", "I was telling", "1st sg. impf.", { after: "." })],
      [["I was telling", 3], ["the truth", 2], ["to your (sg.) sister", [0, 1]]],
      "I was telling the truth to your (sg.) sister.",
      null,
      [["I will tell", 3, "tense", "<i>Dīcēbam</i> has <b>-ēbā-</b>: “I was telling”. “I will tell” would be <i>dīcam</i>, with <b>-am</b>."],
       ["they were telling", 3, "person", "<i>Dīcēbam</i> ends in <b>-m</b>: “I”. “They were telling” would be <i>dīcēbant</i>."],
       ["of your (sg.) sister", [0, 1], "to-whom", "<i>Sorōrī tuae</i> ends in <b>-ī</b> and <b>-ae</b>: “to your (sg.) sister”. “Of” would be <i>sorōris tuae</i>."]],
      ["order", "Start with <i>dīcēbam</i>, I was telling. Then what, <i>vēritātem</i>, and to whom: <i>Sorōrī tuae</i>."],
      [{ say: "Look at the verb’s ending: <i>dīcēbam</i>. Who tells?", eliminates: "person" },
       { say: "<i>Sorōrī</i> ends in <b>-ī</b>. Is that “to” or “of”?" }],
      "<i>Dīcēbam</i>: <b>-ēbā-</b> is “was …ing”, <b>-m</b> is “I”. <i>Dīcō</i> goes like <i>agō</i>. <i>Sorōrī</i>, with <b>-ī</b>, is to whom, and <i>tuae</i> matches."),

    q(7, [
      w("Sorōrēs", "nom", "soror", "sister", "the sisters", "nom. pl."),
      w("tuae", "nom", "tuus", "your", "your (sg.)", "nom. pl.", { of: 0 }),
      w("carmen", "acc", "carmen", "song, poem", "song", "acc. sg."),
      w("pulchrum", "acc", "pulcher", "beautiful, handsome", "beautiful", "acc. sg.", { of: 2 }),
      w("faciunt", "verb", "faciō", "make, do", "(they) make", "3rd pl. pres.", { after: "." })],
      [["your (sg.) sisters", [0, 1]], ["make", 4], ["a beautiful song", [2, 3]]],
      "Your (sg.) sisters make a beautiful song.",
      null,
      [["makes", 4, "number", "<i>Faciunt</i> ends in <b>-nt</b>: more than one, <i>Sorōrēs tuae</i>. “Makes” would be <i>facit</i>."],
       ["will make", 4, "tense", "<i>Faciunt</i> is now: “make”. “Will make” would be <i>facient</i>, with <b>-ie-</b>."],
       ["beautiful songs", [2, 3], "noun-number", "<i>Carmen pulchrum</i> is one song. More than one would be <i>carmina pulchra</i>."]],
      ["who-whom", "<i>Sorōrēs tuae</i> make the song: they go with <i>faciunt</i>. <i>Carmen pulchrum</i> is what is made."],
      [{ say: "Look at the verb: <i>faciunt</i>. Now, or later?", eliminates: "tense" },
       { say: "<i>Faciunt</i> ends in <b>-nt</b>. Which noun matches it?" }],
      "<i>Faciunt</i>: <b>-iunt</b> is “they”, now, so <i>Sorōrēs tuae</i> are more than one. <i>Carmen pulchrum</i>: a beautiful song."),

    q(8, [
      w("Discipulus", "nom", "discipulus", "student", "the student", "nom. sg."),
      w("īram", "acc", "īra", "ire, anger", "the anger", "acc. sg."),
      w("magistrī", "gen", "magister", "teacher", "of the teacher", "gen. sg."),
      w("fugiet", "verb", "fugiō", "flee", "will flee", "3rd sg. fut.", { after: "." })],
      [["the student", 0], ["will flee", 3], ["the anger", 1], ["of the teacher", 2]],
      "The student will flee the anger of the teacher.",
      null,
      [["flees", 3, "tense", "<i>Fugiet</i> has <b>-ie-</b> before <b>-t</b>: “will flee”. “Flees”, now, would be <i>fugit</i>."],
       ["the students", 0, "number", "That is more than one student. <i>Fugiet</i> ends in <b>-t</b>: one, <i>Discipulus</i>."]],
      ["who-whom", "<i>Discipulus</i> does the fleeing. <i>Īram</i> is what he will flee: <i>fugiō</i> takes an object."],
      [{ say: "Look at the verb: <i>fugiet</i>. <b>-it</b> or <b>-iet</b>?", eliminates: "tense" },
       { say: "<i>Fugiet</i> ends in <b>-t</b>. One student, or more?" }],
      "<i>Fugiet</i>: <b>-iet</b> is “will”, <b>-t</b> one, <i>Discipulus</i>. <i>Īram magistrī</i>, the teacher’s anger, is what he will flee."),

    q(9, [
      w("Populus", "nom", "populus", "the people", "the people", "nom. sg."),
      w("noster", "nom", "noster", "our, ours", "our", "nom. sg.", { of: 0 }),
      w("in", null, "in", "in, on", "in", "preposition"),
      w("pāce", "abl", "pāx", "peace", "peace", "abl. sg."),
      w("vīvet", "verb", "vīvō", "live", "will live", "3rd sg. fut.", { after: "." })],
      [["our people", [0, 1]], ["will live", 4], ["in peace", [2, 3]]],
      "Our people will live in peace.",
      ["In peace our people will live."],
      [["will conquer", 4, "lookalike", "<i>Vīvet</i> comes from <i>vīvō</i>, “live”. “Will conquer” would be <i>vincet</i>, from <i>vincō</i>."],
       ["lives", 4, "tense", "<i>Vīvet</i> has <b>-e-</b>: “will live”. <i>Vīvō</i> goes like <i>agō</i>: “lives” would be <i>vīvit</i>."]],
      ["order", "Start with the subject, <i>Populus noster</i>. Then <i>vīvet</i>, will live, and where: <i>in pāce</i>."],
      [{ say: "Look at the verb: <i>vīvet</i>. <b>-i-</b> or <b>-e-</b>? Now, or later?", eliminates: "tense" },
       { say: "<i>Vīvet</i> or <i>vincet</i>? Look at the letters after the <b>v</b>." }],
      "<i>Vīvō</i> goes like <i>agō</i>, with no <b>i</b> before the ending: <i>vīvet</i>, “will live”. <i>In pāce</i> is “in peace”."),

    q(10, [
      w("Quoniam", null, "quoniam", "since", "since", "conjunction"),
      w("magister", "nom", "magister", "teacher", "the teacher", "nom. sg."),
      w("venit", "verb", "veniō", "come", "is coming", "3rd sg. pres.", { after: "," }),
      w("audīmus", "verb", "audiō", "hear, listen to", "we listen", "1st pl. pres.", { after: "." })],
      [["since", 0], ["the teacher", 1], ["is coming", 2], ["we listen", 3]],
      "Since the teacher is coming, we listen.",
      ["We listen, since the teacher is coming."],
      [["will come", 2, "tense", "<i>Venit</i> has <b>-it</b>: now, “is coming”. “Will come” would be <i>veniet</i>, with <b>-iet</b>."],
       ["finds", 2, "lookalike", "<i>Venit</i> comes from <i>veniō</i>, “come”. “Finds” would be <i>invenit</i>, with <b>in-</b>."],
       ["they listen", 3, "person", "<i>Audīmus</i> ends in <b>-mus</b>: “we”. “They listen” would be <i>audiunt</i>."]],
      ["order", "<i>Quoniam</i> starts its half and the half stays together: since the teacher is coming. The other half is <i>audīmus</i>."],
      [{ say: "Look at the first verb: <i>venit</i>. <b>-it</b> or <b>-iet</b>? Now, or later?", eliminates: "tense" },
       { say: "<i>Venit</i> or <i>invenit</i>? Look at the start of the word." }],
      "<i>Quoniam</i> is “since”. <i>Venit</i>, <b>-it</b>, is now: “is coming”. <i>Audīmus</i>, long <b>ī</b> and <b>-mus</b>: we listen."),

    q(11, [
      w("Puer", "nom", "puer", "boy", "the boy", "nom. sg."),
      w("cum", null, "cum", "with", "with", "preposition"),
      w("amīcō", "abl", "amīcus", "friend", "friend", "abl. sg."),
      w("meō", "abl", "meus", "my", "my", "abl. sg.", { of: 2 }),
      w("veniēbat", "verb", "veniō", "come", "used to come", "3rd sg. impf.", { after: "." })],
      [["the boy", 0], ["used to come", 4], ["with my friend", [1, 2, 3]]],
      "The boy used to come with my friend.",
      null,
      [["without my friend", [1, 2, 3], "preposition", "<i>Cum</i> means “with”, not “without”. It takes the ablative: <i>cum amīcō meō</i>."],
       ["will come", 4, "tense", "<i>Veniēbat</i> has <b>-iēbā-</b>: the past, “used to come”. “Will come” would be <i>veniet</i>."],
       ["the boys", 0, "number", "That is more than one boy. <i>Veniēbat</i> ends in <b>-t</b>: one, <i>Puer</i>."]],
      ["order", "Start with the subject, <i>Puer</i>. Then <i>veniēbat</i>, used to come, and with whom: <i>cum amīcō meō</i>."],
      [{ say: "Look at the verb: <i>veniēbat</i>. Was it, or will it be?", eliminates: "tense" },
       { say: "Which little word stands before <i>amīcō</i>, and what does it mean?" }],
      "<i>Veniēbat</i>: <b>-iēbā-</b> is “used to”, <b>-t</b> one, <i>Puer</i>. <i>Cum</i> with the ablative: with my friend."),

    q(12, [
      w("Cum", null, "cum", "with", "with", "preposition"),
      w("frātre", "abl", "frāter", "brother", "brother", "abl. sg."),
      w("meō", "abl", "meus", "my", "my", "abl. sg.", { of: 1 }),
      w("pecūniam", "acc", "pecūnia", "money", "the money", "acc. sg."),
      w("inveniam", "verb", "inveniō", "come upon, find", "I will find", "1st sg. fut.", { after: "." })],
      [["I will find", 4], ["the money", 3], ["with my brother", [0, 1, 2]]],
      "I will find the money with my brother.",
      ["With my brother I will find the money."],
      [["I find", 4, "tense", "<i>Inveniam</i> ends in <b>-am</b>: the future, “I will find”. “I find” would be <i>inveniō</i>."],
       ["without my brother", [0, 1, 2], "preposition", "<i>Cum</i> means “with”, not “without”. It takes the ablative: <i>cum frātre meō</i>."],
       ["I will come", 4, "lookalike", "<i>Inveniam</i> comes from <i>inveniō</i>, “find”. “I will come” would be <i>veniam</i>, with no <b>in-</b>."]],
      ["order", "Start with <i>inveniam</i>, I will find, and what: <i>pecūniam</i>. <i>Cum frātre meō</i> goes first or last."],
      [{ say: "Look at the verb: <i>inveniam</i>. What does <b>-am</b> say here?", eliminates: "tense" },
       { say: "<i>Inveniam</i> or <i>veniam</i>? Look at the start of the word." }],
      "<i>Inveniam</i>, with <b>-am</b>, is “I will find”: the present is <i>inveniō</i>. <i>Cum frātre meō</i>: with my brother.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["10t"] = {
    chapter: 10, grade: 7,
    method: [
      { title: "Read the verb", text: "Find the family: -īre fourth (audīre), -ere third. With an i (audiō, capiō): now -it, -iunt; will -iam (I), -iet, -ient; was -iēbā-." },
      { title: "Find the subject", text: "The subject matches the ending: he / she / it with -t, they with -nt. Cum, “with”, takes the ablative: cum amīcō." },
      { title: "Say it in English", text: "Who, does what, to whom, and when, in plain English. An order: audī, cape, fac to one; audīte, capite to more." }
    ],
    wordList: {
      groups: [
        { title: "Older nouns (first declension)", items: [
          { la: "īra, īrae", note: "f.", en: "ire, anger" }
        ] },
        { title: "Older nouns (second declension)", items: [
          { la: "discipulus, discipulī", note: "m.", en: "learner, pupil, student" },
          { la: "dōnum, dōnī", note: "n.", en: "gift, present" }
        ] },
        { title: "Older nouns (third declension)", items: [
          { la: "frāter, frātris", note: "m.", en: "brother" },
          { la: "pāx, pācis", note: "f.", en: "peace" }
        ] },
        { title: "Older little words", items: [
          { la: "dē", en: "down from, from; concerning, about" }
        ] }
      ]
    },
    files: [{
      id: "c10-say", n: 7, title: "Say It in English",
      blurb: "Read the Latin and build the English: audiō and capiō, now and later.",
      briefing: [
        { mood: "wave", say: "A sentence in Latin, and English words to build it with. Some of the words are traps. Your class’s “you all” is my “you (pl.)”." },
        { mood: "point", show: "recap", say: "My method: the verb first, its family, its sign and its ending, then the subject that matches it, then the rest." },
        { mood: "think", say: "One letter tells when: <i>audit</i> hears, <i>audiet</i> will hear; <i>capiunt</i> they take, <i>capient</i> they will take. <b>-iēbā-</b> is “was …ing” or “used to”." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "audiō, capiō: now -it, -iunt; will -iam (I), -iet, -ient; was -iēbā-." },
        { k: "verb", text: "An order: audī, cape, fac to one; audīte, capite, facite to more." },
        { k: "abl", text: "cum takes the ablative: cum amīcō, with a friend. quoniam is since." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
