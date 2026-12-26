/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 28 (9th grade, Latin III), add-on "28t" (2.31).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["28t"] and has no other effect. The game loads it with the
 * files of chapter 28 (chapter 28's entry in js/courses.js names it in more) and adds its file after them.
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
 *                wrong; k is the slip (mood, voice, not, tense, person, noun-number, meaning, preposition, to-whom),
 *                say is what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in a wrong order
 * Each word has its dictionary meaning g (shown on a tap before the answer, so it never tells a form), its
 * meaning in this sentence en and its form f (both shown after the answer). A describing word has of, the
 * index of its noun in words.
 *
 * The present subjunctive: a verb's form is "3rd sg. pres. subjunctive" or "3rd pl. pres. passive
 * subjunctive". As the main verb it is a wish (the jussive), and English says "let". Without a noun subject
 * one tile reads the verb: "let us see"; with nē before it the tile reads both: "let us not do". With a noun
 * subject two tiles read the verb, "let" and the plain verb, and the subject stands between them: let, the
 * leader, rule. Its en is then "let … rule".
 *
 * A clause of purpose: ut or nē and a subjunctive. Every word of the clause carries cl: true. Where the clause
 * has the subject of the main verb, one tile reads ut (or nē) and the verb: "to help", "in order not to be
 * heard". Where it has a subject of its own, ut is "so that" and the verb says "may": so that, the students,
 * may learn; after nē the verb's tile says "may not".
 *
 * ut with an indicative is "as": ut dīcēbam, as I was saying. Its words carry cl too: ut opens its clause.
 *
 * CD_MORE["28t"] = {
 *   chapter: 28, grade: 9,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c28-say  Say It in English: read the Latin as in the homework and build the English from word tiles;
 *              the jussive of "us" (videāmus), with nē (nē faciāmus), with a noun subject (prīnceps regat,
 *              arma cēdant) and in the passive (vēritās dīcātur); the purpose clause with the main verb's
 *              subject (ut iuvem), with its own (ut discipulī discant), with nē (nē audiantur, nē fīliī
 *              egeant) and in the passive (ut carmina legantur); ut with a fact (ut dīcēbam); and the imperfect
 *              again (dīcēbam, praestābant, explēbat).
 *   ]
 * }
 *
 * Words: chapters 1 to 28 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter. Forms: the tenses met so far, and the present subjunctive of chapter 28.
 */
(function (root) {
  "use strict";

  var TR_PROMPT = "What does it say? Tap the words in order.";
  var UT_G = "so that, to; as, when";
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
    var o = { id: "c28-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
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
      w("Nunc", null, "nunc", "now, at present", "now", "adverb"),
      w("stēllās", "acc", "stēlla", "star, planet", "the stars", "acc. pl."),
      w("videāmus", "verb", "videō", "see", "let us see", "1st pl. pres. subjunctive", { after: "." })],
      [["now", 0], ["let us see", 2], ["the stars", 1]],
      "Now let us see the stars.",
      ["Let us see the stars now."],
      [["we see", 2, "mood", "“We see” is <i>vidēmus</i>, a fact. <i>Videāmus</i>, with <b>-eā-</b>, is a wish: let us see."],
       ["we will see", 2, "mood", "“We will see” is <i>vidēbimus</i>. <i>Videāmus</i>, with <b>-eā-</b>, is a wish: let us see."],
       ["the star", 1, "noun-number", "<i>Stēllās</i> is plural: the stars. One star would be <i>stēllam</i>."]],
      ["order", "The wish <i>videāmus</i>, let us see, comes before what we see: the stars."],
      [{ say: "Look at the verb: <i>videāmus</i>, not <i>vidēmus</i>. A fact, or a wish?", eliminates: "mood" },
       { say: "<i>Stēllās</i> ends in <b>-ās</b>. One star, or several?" }],
      "The second conjugation makes its subjunctive with <b>-eā-</b>: <i>videāmus</i>. As the main verb it is a wish: let us see."),

    q(2, [
      w("Prīnceps", "nom", "prīnceps", "leader, emperor", "the leader", "nom. sg."),
      w("bene", null, "bene", "well, satisfactorily, quite", "well", "adverb"),
      w("regat", "verb", "regō", "rule, guide, direct", "let … rule", "3rd sg. pres. subjunctive", { after: "." })],
      [["let", 2], ["the leader", 0], ["rule", 2], ["well", 1]],
      "Let the leader rule well.",
      null,
      [["rules", 2, "mood", "“Rules” is <i>regit</i>, a fact. <i>Regat</i>, with <b>-a-</b>, is a wish: let the leader rule."],
       ["will rule", 2, "mood", "“Will rule” is <i>reget</i>, with <b>-e-</b>. <i>Regat</i>, with <b>-a-</b>, is a wish: let the leader rule."],
       ["the leaders", 0, "noun-number", "<i>Prīnceps</i> is one leader. “The leaders” would be <i>prīncipēs</i>."]],
      ["order", "<i>Prīnceps regat</i>: let the leader rule. Then how: well."],
      [{ say: "<i>Regit</i>, <i>reget</i>, <i>regat</i>: which vowel has the verb here?", eliminates: "mood" },
       { say: "<i>Prīnceps</i> is the subject. One leader, or several?" }],
      "In the third conjugation <b>-a-</b> marks the subjunctive: <i>regat</i>. With a noun subject English says “let the leader rule”."),

    q(3, [
      w("Nē", null, "nē", NE_G, "not", "adverb"),
      w("hoc", "acc", "hic", "this; the latter", "this", "acc. sg."),
      w("faciāmus", "verb", "faciō", "make, do, accomplish", "let us do", "1st pl. pres. subjunctive", { after: "." })],
      [["let us not do", [0, 2]], ["this", 1]],
      "Let us not do this.",
      null,
      [["let us do", [0, 2], "not", "<i>Nē</i> says “not” to a wish: let us <b>not</b> do this."],
       ["we do not do", [0, 2], "mood", "“We do not do” is <i>nōn facimus</i>, a fact. <i>Nē faciāmus</i> is a wish: let us not do."],
       ["these things", 1, "noun-number", "<i>Hoc</i> is one thing: this. “These things” would be <i>haec</i>."]],
      ["order", "<i>Nē faciāmus</i> is one tile, let us not do; then what: this."],
      [{ say: "Look at the verb: <i>faciāmus</i>, not <i>facimus</i>. A fact, or a wish?", eliminates: "mood" },
       { say: "<i>Nē</i> stands before the wish. What does it add?" }],
      "A wish says “not” with <i>nē</i>, never with <i>nōn</i>: <i>nē hoc faciāmus</i>, let us not do this."),

    q(4, [
      w("Arma", "nom", "arma", "arms", "arms", "nom. pl."),
      w("pācī", "dat", "pāx", "peace", "to peace", "dat. sg."),
      w("cēdant", "verb", "cēdō", "go, withdraw, yield to", "let … yield", "3rd pl. pres. subjunctive", { after: "." })],
      [["let", 2], ["arms", 0], ["yield", 2], ["to peace", 1]],
      "Let arms yield to peace.",
      null,
      [["will yield", 2, "mood", "“Will yield” is <i>cēdent</i>, with <b>-e-</b>. <i>Cēdant</i>, with <b>-a-</b>, is a wish: let arms yield."],
       ["peace", 1, "to-whom", "<i>Pācī</i> is dative: arms yield <b>to</b> peace. Plain “peace” would be <i>pācem</i>."],
       ["the army", 0, "meaning", "<i>Arma</i> are arms, the things a soldier carries. An army is another word."]],
      ["order", "“Let” first, then <i>arma</i>, arms; then yield, and to what: to peace."],
      [{ say: "Look at the verb: <i>cēdant</i> has <b>-a-</b>, <i>cēdent</i> has <b>-e-</b>. Which is the wish?", eliminates: "mood" },
       { say: "<i>Pācī</i> ends in <b>-ī</b>: the dative. To what do arms yield?" }],
      "<i>Cēdant</i> is the subjunctive of <i>cēdō</i>: a wish. <i>Pācī</i>, the dative, tells to what arms yield."),

    q(5, [
      w("Vēritās", "nom", "vēritās", "truth", "the truth", "nom. sg."),
      w("semper", null, "semper", "always", "always", "adverb"),
      w("dīcātur", "verb", "dīcō", "say, tell, speak", "let … be told", "3rd sg. pres. passive subjunctive", { after: "." })],
      [["let", 2], ["the truth", 0], ["always", 1], ["be told", 2]],
      "Let the truth always be told.",
      ["Let the truth be told always."],
      [["is told", 2, "mood", "“Is told” is <i>dīcitur</i>, a fact. <i>Dīcātur</i>, with <b>-ā-</b>, is a wish: let it be told."],
       ["will be told", 2, "mood", "“Will be told” is <i>dīcētur</i>. <i>Dīcātur</i>, with <b>-ā-</b>, is a wish: let it be told."],
       ["tell", 2, "voice", "<i>Dīcātur</i> ends in <b>-tur</b>: passive. The truth does not tell: it is told."]],
      ["order", "“Let” first, then <i>vēritās</i>, the truth; then always be told."],
      [{ say: "Look at the verb: <i>dīcitur</i>, <i>dīcētur</i>, <i>dīcātur</i>. Which vowel is here?", eliminates: "mood" },
       { say: "The ending is <b>-tur</b>. Does the truth tell, or is it told?" }],
      "<i>Dīcātur</i> is the passive subjunctive of <i>dīcō</i>. As the main verb it is a wish: let the truth be told."),

    q(6, [
      w("Veniō", "verb", "veniō", "come", "I come", "1st sg. pres."),
      w("ut", null, "ut", UT_G, "to", "conjunction", { cl: true }),
      w("amīcum", "acc", "amīcus", "friend", "a friend", "acc. sg.", { cl: true }),
      w("iuvem", "verb", "iuvō", "help, aid, assist; please", "help", "1st sg. pres. subjunctive", { cl: true, after: "." })],
      [["I come", 0], ["to help", [1, 3]], ["a friend", 2]],
      "I come to help a friend.",
      null,
      [["I help", [1, 3], "mood", "“I help” is <i>iuvō</i>, a fact. After <i>ut</i>, <i>iuvem</i> tells the purpose: to help."],
       ["to be helped", [1, 3], "voice", "<i>Iuvem</i> ends in <b>-m</b>: active. I do the helping: to help."],
       ["friends", 2, "noun-number", "<i>Amīcum</i> is one friend. “Friends” would be <i>amīcōs</i>."]],
      ["order", "First <i>veniō</i>, I come; then the purpose: to help a friend."],
      [{ say: "Look at the verb after <i>ut</i>: <i>iuvem</i>, not <i>iuvō</i>. A fact, or a purpose?", eliminates: "mood" },
       { say: "<i>Iuvem</i> ends in <b>-m</b>, as <i>veniō</i> is “I”. Who helps?" }],
      "<i>Ut</i> with the subjunctive <i>iuvem</i> tells why I come. The same person comes and helps: to help."),

    q(7, [
      w("Doceō", "verb", "doceō", "teach", "I teach", "1st sg. pres."),
      w("ut", null, "ut", UT_G, "so that", "conjunction", { cl: true }),
      w("discipulī", "nom", "discipulus", "learner, pupil, student", "the students", "nom. pl.", { cl: true }),
      w("discant", "verb", "discō", "learn", "(they) may learn", "3rd pl. pres. subjunctive", { cl: true, after: "." })],
      [["I teach", 0], ["so that", 1], ["the students", 2], ["may learn", 3]],
      "I teach so that the students may learn.",
      null,
      [["as", 1, "meaning", "<i>Ut</i> is “as” with a fact. With the subjunctive <i>discant</i> it tells a purpose: so that."],
       ["the student", 2, "noun-number", "<i>Discipulī discant</i>: several students. One would be <i>discipulus discat</i>."],
       ["I taught", 0, "tense", "“I taught” is <i>docuī</i>. <i>Doceō</i> is the present: I teach."]],
      ["order", "First <i>doceō</i>, I teach. The purpose with <i>ut</i> comes after it."],
      [{ say: "Look at the verb after <i>ut</i>: <i>discant</i>, not <i>discunt</i>. A fact, or a purpose?", eliminates: "meaning" },
       { say: "<i>Discipulī</i> is the subject of <i>discant</i>. One, or several?" }],
      "<i>Ut</i> with the subjunctive tells a purpose. The clause has its own subject, <i>discipulī</i>: so that the students may learn."),

    q(8, [
      w("Tacent", "verb", "taceō", "be silent, leave unmentioned", "they are silent", "3rd pl. pres."),
      w("nē", null, "nē", NE_G, "in order not to", "conjunction", { cl: true }),
      w("audiantur", "verb", "audiō", "hear, listen to", "be heard", "3rd pl. pres. passive subjunctive", { cl: true, after: "." })],
      [["they are silent", 0], ["in order not to be heard", [1, 2]]],
      "They are silent in order not to be heard.",
      null,
      [["in order to be heard", [1, 2], "not", "<i>Nē</i> is the “not” of a purpose: in order <b>not</b> to be heard."],
       ["we are silent", 0, "person", "<i>Tacent</i> ends in <b>-nt</b>: they. “We are silent” would be <i>tacēmus</i>."]],
      ["order", "First <i>tacent</i>, they are silent; then the purpose with <i>nē</i>."],
      [{ say: "Look at the verb <i>tacent</i>: the ending is <b>-nt</b>. Who is silent?", eliminates: "person" },
       { say: "<i>Nē</i> opens a purpose clause. What does it add to “in order to”?" }],
      "<i>Nē</i> with the subjunctive is a purpose with “not”. <i>Audiantur</i>, with <b>-ntur</b>, is passive: in order not to be heard."),

    q(9, [
      w("Labōrō", "verb", "labōrō", "labor; be in distress", "I work", "1st sg. pres."),
      w("nē", null, "nē", NE_G, "so that … not", "conjunction", { cl: true }),
      w("fīliī", "nom", "fīlius", "son", "the sons", "nom. pl.", { cl: true }),
      w("pecūniā", "abl", "pecūnia", "money", "money", "abl. sg.", { cl: true }),
      w("egeant", "verb", "egeō", "need, want, lack", "(they) may lack", "3rd pl. pres. subjunctive", { cl: true, after: "." })],
      [["I work", 0], ["so that", 1], ["the sons", 2], ["may not lack", 4], ["money", 3]],
      "I work so that the sons may not lack money.",
      null,
      [["may lack", 4, "not", "<i>Nē</i> gives the purpose its “not”: so that the sons may <b>not</b> lack money."],
       ["the son", 2, "noun-number", "<i>Fīliī egeant</i>: several sons. One would be <i>fīlius egeat</i>."]],
      ["order", "First <i>labōrō</i>, I work. The purpose with <i>nē</i> comes after it."],
      [{ say: "Look at the verb after <i>nē</i>: <i>egeant</i>, a subjunctive. What does <i>nē</i> add?", eliminates: "not" },
       { say: "<i>Egeō</i> takes the ablative: <i>pecūniā</i>. English needs no little word." }],
      "<i>Nē</i> with the subjunctive: a purpose with “not”. <i>Egeō</i> takes the ablative <i>pecūniā</i> for what is lacking."),

    q(10, [
      w("Scrībimus", "verb", "scrībō", "write, compose", "we write", "1st pl. pres."),
      w("ut", null, "ut", UT_G, "so that", "conjunction", { cl: true }),
      w("carmina", "nom", "carmen", "song, poem", "the poems", "nom. pl.", { cl: true }),
      w("legantur", "verb", "legō", "pick out, choose; read", "(they) may be read", "3rd pl. pres. passive subjunctive", { cl: true, after: "." })],
      [["we write", 0], ["so that", 1], ["the poems", 2], ["may be read", 3]],
      "We write so that the poems may be read.",
      null,
      [["may read", 3, "voice", "<i>Legantur</i> ends in <b>-ntur</b>: passive. The poems do not read: they may be read."],
       ["the poem", 2, "noun-number", "<i>Carmina legantur</i>: several poems. One would be <i>carmen legātur</i>."],
       ["we wrote", 0, "tense", "“We wrote” is <i>scrīpsimus</i>. <i>Scrībimus</i> is the present: we write."]],
      ["order", "First <i>scrībimus</i>, we write. The purpose with <i>ut</i> comes after it."],
      [{ say: "Look at the verb after <i>ut</i>: <i>legantur</i> ends in <b>-ntur</b>. Do the poems read?", eliminates: "voice" },
       { say: "<i>Carmina</i> is the subject of <i>legantur</i>. One poem, or several?" }],
      "<i>Legantur</i> is the passive subjunctive of <i>legō</i>. After <i>ut</i>, with its own subject: so that the poems may be read."),

    q(11, [
      w("Ut", null, "ut", UT_G, "as", "conjunction", { cl: true }),
      w("dīcēbam", "verb", "dīcō", "say, tell, speak", "I was saying", "1st sg. impf.", { cl: true, after: "," }),
      w("vesper", "nom", "vesper", "evening, evening star", "evening", "nom. sg."),
      w("venit", "verb", "veniō", "come", "is coming", "3rd sg. pres.", { after: "." })],
      [["as", 0], ["I was saying", 1], ["evening", 2], ["is coming", 3]],
      "As I was saying, evening is coming.",
      null,
      [["so that", 0, "meaning", "<i>Dīcēbam</i> is an indicative, a fact: <i>ut</i> is “as”. “So that” needs a subjunctive."],
       ["I may say", 1, "mood", "<i>Dīcēbam</i>, with <b>-bā-</b>, tells a fact in the past: I was saying. It is no wish."],
       ["was coming", 3, "tense", "“Was coming” is <i>veniēbat</i>. <i>Venit</i> is the present: is coming."]],
      ["order", "Keep <i>ut dīcēbam</i> together: as I was saying. Then evening is coming."],
      [{ say: "Look at the verb after <i>ut</i>: <i>dīcēbam</i>, an indicative. “As”, or “so that”?", eliminates: "meaning" },
       { say: "<i>Dīcēbam</i> has <b>-bā-</b>: the past that went on. <i>Venit</i> has no such sign." }],
      "<i>Ut</i> with an indicative tells a fact: as, or when. <i>Dīcēbam</i> is the imperfect: I was saying."),

    q(12, [
      w("Parentēs", "nom", "parēns", "parent", "the parents", "nom. pl."),
      w("fīliīs", "dat", "fīlius", "son", "to the sons", "dat. pl."),
      w("pecūniam", "acc", "pecūnia", "money", "money", "acc. sg."),
      w("praestābant", "verb", "praestō", "show, offer, supply", "(they) used to supply", "3rd pl. impf.", { after: "." })],
      [["the parents", 0], ["used to supply", 3], ["money", 2], ["to the sons", 1]],
      "The parents used to supply money to the sons.",
      null,
      [["will supply", 3, "tense", "“Will supply” is <i>praestābunt</i>. <i>Praestābant</i>, with <b>-bā-</b>, is the past: used to supply."],
       ["to the son", 1, "noun-number", "<i>Fīliīs</i> is plural: to the sons. “To the son” would be <i>fīliō</i>."],
       ["by the sons", 1, "preposition", "<i>Fīliīs</i> could be an ablative, but beside “supply” it is the dative: to the sons."]],
      ["order", "<i>Parentēs</i> first, then the verb; then what: money, and to whom."],
      [{ say: "Look at the verb: <i>praestābant</i> has <b>-bā-</b>, <i>praestābunt</i> <b>-bu-</b>. Which is the past?", eliminates: "tense" },
       { say: "<i>Fīliīs</i> ends in <b>-īs</b>. One son, or several?" }],
      "<i>Praestābant</i> is the imperfect: used to supply. <i>Fīliīs</i> is the dative: to the sons."),

    q(13, [
      w("Prīnceps", "nom", "prīnceps", "leader, emperor", "the leader", "nom. sg."),
      w("cursum", "acc", "cursus", "running, race, course", "the course", "acc. sg."),
      w("explēbat", "verb", "expleō", "fill, fill up, complete", "used to complete", "3rd sg. impf.", { after: "." })],
      [["the leader", 0], ["used to complete", 2], ["the course", 1]],
      "The leader used to complete the course.",
      null,
      [["will complete", 2, "tense", "“Will complete” is <i>explēbit</i>. <i>Explēbat</i>, with <b>-bā-</b>, is the past: used to complete."],
       ["completes", 2, "tense", "“Completes” is <i>explet</i>. <i>Explēbat</i>, with <b>-bā-</b>, is the past: used to complete."],
       ["the leaders", 0, "noun-number", "<i>Prīnceps</i> is one leader. “The leaders” would be <i>prīncipēs</i>."]],
      ["order", "<i>Prīnceps</i> first, then the verb, then what: the course."],
      [{ say: "Look at the verb: <i>explēbat</i> has <b>-bā-</b>, <i>explēbit</i> has <b>-bi-</b>. Which is the past?", eliminates: "tense" },
       { say: "<i>Prīnceps</i> is the subject. One leader, or several?" }],
      "<i>Explēbat</i> is the imperfect, with <b>-bā-</b>: used to complete. <i>Cursum</i> is what the leader completes.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["28t"] = {
    chapter: 28, grade: 9,
    method: [
      { title: "Read the verb", text: "Find the verb first: who acts, one or more, and when." },
      { title: "Fact or wish?", text: "laudat tells a fact. laudet, with its vowel changed, is a wish: let him praise." },
      { title: "After ut or nē", text: "With a subjunctive: to, so that … may; nē: in order not to. Ut with a fact: as." }
    ],
    files: [{
      id: "c28-say", n: 13, title: "Say It in English",
      blurb: "Read the Latin, build the English: “let us see the stars”.",
      briefing: [
        { mood: "wave", say: "A sentence in Latin, and English words to build it with. Some of the words are traps." },
        { mood: "point", show: "recap", say: "My method: the verb first. A changed vowel marks the subjunctive: <i>laudet</i>, <i>moneat</i>, <i>agat</i>, <i>audiat</i>." },
        { mood: "think", say: "As the main verb it is a wish, and English says “let”: <i>Discāmus</i>, let us learn. <i>Discipulus discat</i>, let the student learn." },
        { mood: "think", say: "After <i>ut</i> it tells a purpose: “to”, or “so that … may”. After <i>nē</i>: “in order not to”." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "Stēllās videāmus: let us see the stars." },
        { k: "verb", text: "ut amīcum iuvem: to help a friend." },
        { k: "verb", text: "nē audiantur: in order not to be heard." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
