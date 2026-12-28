/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 35 (9th grade, Latin III), add-on "35t" (2.38).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["35t"] and has no other effect. The game loads it with the
 * files of chapter 35 (chapter 35's entry in js/courses.js names it in more) and adds its file after them.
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
 * The dative with adjectives, special verbs and compounds: Latin has a dative where English has an object ("obey the
 * teacher", "forgave me") or its own little word ("angry at the soldiers", "prefer truth to wealth"). So the word's f
 * says "dat." and its en is what English says here, without "to" beside a special verb. The slip k "preposition" is the
 * English with a "to" that English does not have ("obey to the teacher").
 *   special verbs     pārent, placent, ignōvit, crēdō, nocēbit, nūpsit, persuādēre, servit, studēbunt, parcite
 *   compounds         subrīdēbat (with the dative alone), antepōnēbāmus (with an object and a dative)
 *   adjectives        īrātus, cārius (a comparative with quam)
 *   a plain object    fovēbat: foveō is none of the special verbs
 *
 * CD_MORE["35t"] = {
 *   chapter: 35, grade: 9,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c35-say  Say It in English: read the Latin as in the homework and build the English from word tiles.
 *   ]
 * }
 *
 * Words: chapters 1 to 35 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter. Forms: the tenses met so far and the four tenses of the subjunctive (chapters 28 to 30).
 */
(function (root) {
  "use strict";

  var TR_PROMPT = "What does it say? Tap the words in order.";
  /** a word: form, job (case key, "pred", "verb" or null), headword, dictionary meaning, meaning here, form */
  function w(form, job, lemma, g, en, f, extra) {
    var o = { w: form, r: job, lemma: lemma, g: g, en: en, f: f };
    if (extra) { for (var k in extra) { o[k] = extra[k]; } }
    return o;
  }
  /** a question: number, words, right tiles [[t, w]], the translation, its other orders, decoys [[t, w, k, say]],
      order [k, say], clues, why */
  function q(n, words, tiles, translation, also, decoys, order, clues, why) {
    var o = { id: "c35-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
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
      w("Discipulī", "nom", "discipulus", "learner, student", "the students", "nom. pl."),
      w("magistrō", "dat", "magister", "schoolmaster, teacher", "the teacher", "dat. sg."),
      w("pārent", "verb", "pāreō", "be obedient to, obey", "(they) obey", "3rd pl. pres.", { after: "." })],
      [["the students", 0], ["obey", 2], ["the teacher", 1]],
      "The students obey the teacher.",
      null,
      [["to the teacher", 1, "preposition", "<i>Magistrō</i> is a dative, but English says “obey the teacher”, without “to”."],
       ["obeyed", 2, "tense", "“Obeyed” would be <i>pāruērunt</i>. <i>Pārent</i> is now: obey."],
       ["the student", 0, "noun-number", "<i>Pārent</i> is “they”: <i>discipulī</i> are several students."]],
      ["order", "First <i>discipulī</i>, then <i>pārent</i>, and last whom they obey."],
      [{ say: "Look at the verb <i>pārent</i>: one person, or several?", eliminates: "noun-number" },
       { say: "<i>Magistrō</i> is a dative. Does “obey” need a “to” in English?" }],
      "<i>Pāreō</i> is “be obedient to”, so it takes a dative: <i>magistrō</i>. In plain English that is an object: “obey the teacher”."),

    q(2, [
      w("Carmina", "nom", "carmen", "song, poem", "the songs", "nom. pl."),
      w("fēminae", "dat", "fēmina", "woman", "the woman", "dat. sg."),
      w("placent", "verb", "placeō", "be pleasing to, please", "(they) please", "3rd pl. pres.", { after: "." })],
      [["the songs", 0], ["please", 2], ["the woman", 1]],
      "The songs please the woman.",
      null,
      [["to the woman", 1, "preposition", "<i>Fēminae</i> is a dative, but English says “please the woman”, without “to”."],
       ["the women", 1, "noun-number", "<i>Fēminae</i> is a dative here: one woman. Several would be <i>fēminīs</i>."],
       ["will please", 2, "tense", "“Will please” would be <i>placēbunt</i>. <i>Placent</i> is now: please."]],
      ["order", "First <i>carmina</i>, then <i>placent</i>, and last whom they please."],
      [{ say: "Look at the verb <i>placent</i>: now, or later?", eliminates: "tense" },
       { say: "The songs are the subject. Which case is <i>fēminae</i> then?" }],
      "<i>Placeō</i> is “be pleasing to”. So <i>fēminae</i> is a dative, and one woman: “please the woman”."),

    q(3, [
      w("Māter", "nom", "māter", "mother", "the mother", "nom. sg."),
      w("mihi", "dat", "ego", "I", "me", "dat. sg."),
      w("ignōvit", "verb", "ignōscō", "grant pardon to, forgive", "forgave", "3rd sg. perf.", { after: "." })],
      [["the mother", 0], ["forgave", 2], ["me", 1]],
      "The mother forgave me.",
      null,
      [["to me", 1, "preposition", "<i>Mihi</i> is a dative, but English says “forgave me”, without “to”."],
       ["forgives", 2, "tense", "“Forgives” would be <i>ignōscit</i>. <i>Ignōvit</i> is over: forgave."],
       ["us", 1, "number", "<i>Mihi</i> is one person: me. “Us” would be <i>nōbīs</i>."]],
      ["order", "First <i>māter</i>, then <i>ignōvit</i>, and last whom."],
      [{ say: "Look at the verb <i>ignōvit</i>: it comes from the third part. When?", eliminates: "tense" },
       { say: "Is <i>mihi</i> one person, or several?" }],
      "<i>Ignōscō</i> is “grant pardon to”. The one who gets the pardon is a dative, <i>mihi</i>. In plain English: “forgave me”."),

    q(4, [
      w("Verbīs", "dat", "verbum", "word", "words", "dat. pl."),
      w("tuīs", "dat", "tuus", "your", "your (sg.)", "dat. pl.", { of: 0 }),
      w("nōn", null, "nōn", "not", "not", "adverb"),
      w("crēdō", "verb", "crēdō", "believe, trust", "I believe", "1st sg. pres.", { after: "." })],
      [["I do not believe", [2, 3]], ["your (sg.)", 1], ["words", 0]],
      "I do not believe your (sg.) words.",
      null,
      [["I believe", [2, 3], "not", "Do not lose the <i>nōn</i>: “I do <b>not</b> believe”."],
       ["they do not believe", [2, 3], "person", "“They believe” would be <i>crēdunt</i>. <i>Crēdō</i> ends in <b>-ō</b>: I."],
       ["word", 0, "noun-number", "<i>Verbīs</i> is several words. One word would be <i>verbō</i>."]],
      ["order", "First <i>nōn crēdō</i>, then <i>tuīs</i> with its noun."],
      [{ say: "Look at the verb <i>crēdō</i>: who is <b>-ō</b>?", eliminates: "person" },
       { say: "Which little word stands before the verb?" }],
      "<i>Crēdō</i> is “give trust to”, so it takes a dative: <i>verbīs tuīs</i>. In plain English: “believe your (sg.) words”."),

    q(5, [
      w("Tempestās", "nom", "tempestās", "weather, storm", "the storm", "nom. sg."),
      w("nāvibus", "dat", "nāvis", "ship, boat", "ships", "dat. pl."),
      w("nostrīs", "dat", "noster", "our, ours", "our", "dat. pl.", { of: 1 }),
      w("nocēbit", "verb", "noceō", "do harm to, harm, injure", "will harm", "3rd sg. fut.", { after: "." })],
      [["the storm", 0], ["will harm", 3], ["our", 2], ["ships", 1]],
      "The storm will harm our ships.",
      null,
      [["harms", 3, "tense", "“Harms” would be <i>nocet</i>. The sign <b>-bi-</b> is the future: will harm."],
       ["ship", 1, "noun-number", "<i>Nāvibus</i> is several ships. One ship would be <i>nāvī</i>."],
       ["will be harmed", 3, "voice", "<i>Nocēbit</i> is active: the storm does the harm."]],
      ["order", "First <i>tempestās</i>, then <i>nocēbit</i>, and last <i>nostrīs</i> with its noun."],
      [{ say: "Look at the verb <i>nocēbit</i>: what does <b>-bi-</b> say?", eliminates: "tense" },
       { say: "One ship, or several? Read <b>-ibus</b>." }],
      "<i>Noceō</i> is “do harm to”, so it takes a dative: <i>nāvibus</i>. In plain English: “harm our ships”."),

    q(6, [
      w("Dux", "nom", "dux", "leader, guide", "the leader", "nom. sg."),
      w("mīlitibus", "dat", "mīles", "soldier", "at the soldiers", "dat. pl."),
      w("īrātus", "nom", "īrātus", "angry", "angry", "nom. sg.", { of: 0 }),
      w("erat", "verb", "sum", "be", "was", "3rd sg. impf.", { after: "." })],
      [["the leader", 0], ["was", 3], ["angry", 2], ["at the soldiers", 1]],
      "The leader was angry at the soldiers.",
      null,
      [["with the soldiers", 1, "preposition", "“With the soldiers” would be <i>cum mīlitibus</i>. One is angry <b>at</b> somebody."],
       ["at the soldier", 1, "noun-number", "<i>Mīlitibus</i> is several soldiers. One would be <i>mīlitī</i>."],
       ["will be", 3, "tense", "“Will be” would be <i>erit</i>. <i>Erat</i> is was."]],
      ["order", "First <i>dux</i>, then <i>erat</i> and <i>īrātus</i>, and last at whom."],
      [{ say: "Look at the verb <i>erat</i>: past, or future?", eliminates: "tense" },
       { say: "Angry at whom? One soldier, or several?" }],
      "Adjectives like <i>īrātus</i>, <i>cārus</i> and <i>amīcus</i> take a dative: <i>mīlitibus</i>. Beside “angry” English says “at”."),

    q(7, [
      w("Rēgīna", "nom", "rēgīna", "queen", "the queen", "nom. sg."),
      w("puerīs", "dat", "puer", "boy", "the boys", "dat. pl."),
      w("subrīdēbat", "verb", "subrīdeō", "smile (down) upon", "was smiling upon", "3rd sg. impf.", { after: "." })],
      [["the queen", 0], ["was smiling upon", 2], ["the boys", 1]],
      "The queen was smiling upon the boys.",
      null,
      [["will smile upon", 2, "tense", "“Will smile upon” would be <i>subrīdēbit</i>. The sign <b>-bā-</b> is the past."],
       ["was laughing at", 2, "meaning", "“Was laughing at” would be <i>rīdēbat</i>. With <i>sub-</i> it is a smile."],
       ["the boy", 1, "noun-number", "<i>Puerīs</i> is several boys. One boy would be <i>puerō</i>."]],
      ["order", "First <i>rēgīna</i>, then <i>subrīdēbat</i>, and last upon whom."],
      [{ say: "Look at the verb <i>subrīdēbat</i>: past, or future?", eliminates: "tense" },
       { say: "What does <i>sub-</i> do to <i>rīdeō</i>?" }],
      "<i>Sub</i> and <i>rīdeō</i> make a compound, “smile upon”, and it takes a dative: <i>puerīs</i>."),

    q(8, [
      w("Puellae", "nom", "puella", "girl", "the girls", "nom. pl."),
      w("litterīs", "dat", "litterae", "a letter, literature", "literature", "dat. pl."),
      w("Graecīs", "dat", "Graecus", "Greek", "Greek", "dat. pl.", { of: 1 }),
      w("studēbunt", "verb", "studeō", "be eager for, study", "(they) will study", "3rd pl. fut.", { after: "." })],
      [["the girls", 0], ["will study", 3], ["Greek", 2], ["literature", 1]],
      "The girls will study Greek literature.",
      null,
      [["study", 3, "tense", "“Study” would be <i>student</i>. The sign <b>-bu-</b> is the future: will study."],
       ["the girl", 0, "noun-number", "<i>Studēbunt</i> is “they”: <i>puellae</i> are several girls."],
       ["to literature", 1, "preposition", "<i>Litterīs</i> is a dative, but English says “study literature”, without “to”."]],
      ["order", "First <i>puellae</i>, then <i>studēbunt</i>, and last <i>Graecīs</i> with its noun."],
      [{ say: "Look at the verb <i>studēbunt</i>: now, or later?", eliminates: "tense" },
       { say: "<i>Puellae</i>: one girl, or several? Ask the verb." }],
      "<i>Studeō</i> is “direct one’s zeal to”, so it takes a dative: <i>litterīs</i>. In plain English: “study literature”."),

    q(9, [
      w("Soror", "nom", "soror", "sister", "sister", "nom. sg."),
      w("mea", "nom", "meus", "my", "my", "nom. sg.", { of: 0 }),
      w("nautae", "dat", "nauta", "sailor", "a sailor", "dat. sg."),
      w("nūpsit", "verb", "nūbō", "marry, be married to", "married", "3rd sg. perf.", { after: "." })],
      [["my", 1], ["sister", 0], ["married", 3], ["a sailor", 2]],
      "My sister married a sailor.",
      null,
      [["to a sailor", 2, "preposition", "<i>Nautae</i> is a dative, but English says “married a sailor”, without “to”."],
       ["will marry", 3, "tense", "“Will marry” would be <i>nūbet</i>. <i>Nūpsit</i> is over: married."],
       ["sailors", 2, "noun-number", "<i>Nautae</i> is a dative here: one sailor. Several would be <i>nautīs</i>."]],
      ["order", "First <i>mea</i> with <i>soror</i>, then <i>nūpsit</i>, and last whom."],
      [{ say: "Look at the verb <i>nūpsit</i>: is it over?", eliminates: "tense" },
       { say: "The sister is the subject. Which case is <i>nautae</i>?" }],
      "<i>Nūbō</i> is “put on the veil for”, so the husband is a dative: <i>nautae</i>. In plain English: “married a sailor”."),

    q(10, [
      w("Spēs", "nom", "spēs", "hope", "hope", "nom. sg."),
      w("pectora", "acc", "pectus", "breast, heart", "hearts", "acc. pl."),
      w("nostra", "acc", "noster", "our, ours", "our", "acc. pl.", { of: 1 }),
      w("fovēbat", "verb", "foveō", "comfort, nurture", "used to comfort", "3rd sg. impf.", { after: "." })],
      [["hope", 0], ["used to comfort", 3], ["our", 2], ["hearts", 1]],
      "Hope used to comfort our hearts.",
      null,
      [["will comfort", 3, "tense", "“Will comfort” would be <i>fovēbit</i>. The sign <b>-bā-</b> is the past."],
       ["heart", 1, "noun-number", "<i>Pectora</i> is several hearts. One heart would be <i>pectus</i>."],
       ["used to move", 3, "meaning", "“Used to move” would be <i>movēbat</i>. Read the first letter."]],
      ["order", "First <i>spēs</i>, then <i>fovēbat</i>, and last <i>nostra</i> with its noun."],
      [{ say: "Look at the verb <i>fovēbat</i>: what does <b>-bā-</b> say?", eliminates: "tense" },
       { say: "<i>Pectus</i> is neuter. What is <b>-a</b> then?" }],
      "<i>Foveō</i> is none of the special verbs: it takes a plain object, <i>pectora</i>, an accusative like <i>corpora</i>."),

    q(11, [
      w("Vēritātem", "acc", "vēritās", "truth", "truth", "acc. sg."),
      w("dīvitiīs", "dat", "dīvitiae", "riches, wealth", "to wealth", "dat. pl."),
      w("antepōnēbāmus", "verb", "antepōnō", "put before, prefer", "we used to prefer", "1st pl. impf.", { after: "." })],
      [["we used to prefer", 2], ["truth", 0], ["to wealth", 1]],
      "We used to prefer truth to wealth.",
      null,
      [["we will prefer", 2, "tense", "“We will prefer” would be <i>antepōnēmus</i>. The sign <b>-bā-</b> is the past."],
       ["to truth", 0, "preposition", "<i>Vēritātem</i> is the object: it comes first. “To” belongs to the dative, <i>dīvitiīs</i>."],
       ["I used to prefer", 2, "number", "“I used to prefer” would be <i>antepōnēbam</i>. The ending <b>-mus</b> is “we”."]],
      ["order", "First <i>antepōnēbāmus</i>, then what comes first, and last what comes after it."],
      [{ say: "Look at the verb <i>antepōnēbāmus</i>: who is <b>-mus</b>?", eliminates: "number" },
       { say: "What do we put first? That is the accusative." }],
      "<i>Antepōnō</i> is “put before”. What? An object, <i>vēritātem</i>. Before what? A dative, <i>dīvitiīs</i>. In short: “prefer”."),

    q(12, [
      w("Parcite", "verb", "parcō", "be lenient to, spare", "spare", "imperative pl."),
      w("puerō", "dat", "puer", "boy", "the boy", "dat. sg.", { after: "," }),
      w("mīlitēs", "voc", "mīles", "soldier", "soldiers", "voc. pl.", { after: "!" })],
      [["spare", 0], ["the boy", 1], ["soldiers", 2]],
      "Spare the boy, soldiers!",
      ["Soldiers, spare the boy!"],
      [["to the boy", 1, "preposition", "<i>Puerō</i> is a dative, but English says “spare the boy”, without “to”."],
       ["they spare", 0, "command", "“They spare” would be <i>parcunt</i>. <i>Parcite</i> is an order to several people."],
       ["the boys", 1, "noun-number", "<i>Puerō</i> is one boy. Several boys would be <i>puerīs</i>."]],
      ["order", "<i>Mīlitēs</i> are the ones called: first or last, with a comma."],
      [{ say: "Look at the verb <i>parcite</i>: a story, or an order?", eliminates: "command" },
       { say: "One boy, or several?" }],
      "<i>Parcō</i> is “be lenient to”, so it takes a dative: <i>puerō</i>. In plain English: “spare the boy”."),

    q(13, [
      w("Nēmō", "nom", "nēmō", "no one, nobody", "no one", "nom. sg."),
      w("rēgī", "dat", "rēx", "king", "the king", "dat. sg."),
      w("persuādēre", "verb", "persuādeō", "succeed in urging, persuade", "to persuade", "infinitive"),
      w("potest", "verb", "possum", "be able, can, could", "is able", "3rd sg. pres.", { after: "." })],
      [["no one", 0], ["is able", 3], ["to persuade", 2], ["the king", 1]],
      "No one is able to persuade the king.",
      null,
      [["to the king", 1, "preposition", "<i>Rēgī</i> is a dative, but English says “persuade the king”, without “to”."],
       ["was able", 3, "tense", "“Was able” would be <i>poterat</i>. <i>Potest</i> is now: is able."],
       ["persuades", 2, "infinitive", "“Persuades” would be <i>persuādet</i>. <i>Persuādēre</i> ends in <b>-re</b>: to persuade."]],
      ["order", "First <i>nēmō</i>, then <i>potest</i>, then <i>persuādēre</i>, and last whom."],
      [{ say: "Look at the verb <i>potest</i>: now, or in the past?", eliminates: "tense" },
       { say: "Able to do what? Look for the infinitive." }],
      "<i>Persuādeō</i> is “make sweet to”, so it takes a dative: <i>rēgī</i>. In plain English: “persuade the king”."),

    q(14, [
      w("Rēx", "nom", "rēx", "king", "the king", "nom. sg."),
      w("sapit", "verb", "sapiō", "have good sense, be wise", "is wise", "3rd sg. pres."),
      w("et", null, "et", "and; even", "and", "conjunction"),
      w("populō", "dat", "populus", "the people, a nation", "the people", "dat. sg."),
      w("servit", "verb", "serviō", "be a slave to, serve", "serves", "3rd sg. pres.", { after: "." })],
      [["the king", 0], ["is wise", 1], ["and", 2], ["serves", 4], ["the people", 3]],
      "The king is wise and serves the people.",
      null,
      [["knows", 1, "lookalike", "“Knows” would be <i>scit</i>. <i>Sapit</i> is “is wise”."],
       ["saves", 4, "lookalike", "“Saves” would be <i>servat</i>. <i>Servit</i> comes from <i>serviō</i>: serves."],
       ["to the people", 3, "preposition", "<i>Populō</i> is a dative, but English says “serve the people”, without “to”."]],
      ["order", "First <i>rēx sapit</i>, then <i>et servit</i>, and last whom."],
      [{ say: "Look at the verb <i>servit</i>: does it come from <i>servō</i>, or from <i>serviō</i>?", eliminates: "lookalike" },
       { say: "Whom does the king serve? <i>Populō</i> is a dative." }],
      "<i>Serviō</i> is “be a slave to”, so it takes a dative: <i>populō</i>. <i>Sapiō</i>, “be wise”, takes nothing at all."),

    q(15, [
      w("Nihil", "nom", "nihil", "nothing", "nothing", "nom. sg."),
      w("nōbīs", "dat", "ego", "I", "to us", "dat. pl."),
      w("cārius", "nom", "cārus", "dear", "dearer", "nom. sg. comparative", { of: 0 }),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres."),
      w("quam", null, "quam", "than; as… as possible", "than", "conjunction"),
      w("pāx", "nom", "pāx", "peace", "peace", "nom. sg.", { after: "." })],
      [["nothing", 0], ["is", 3], ["dearer", 2], ["to us", 1], ["than", 4], ["peace", 5]],
      "Nothing is dearer to us than peace.",
      null,
      [["was", 3, "tense", "“Was” would be <i>erat</i>. <i>Est</i> is now: is."],
       ["dear", 2, "degree", "“Dear” would be <i>cārum</i>. <i>Cārius</i> is a comparative: dearer."],
       ["to me", 1, "number", "<i>Nōbīs</i> is “to us”. “To me” would be <i>mihi</i>."]],
      ["order", "First <i>nihil est</i>, then <i>cārius</i> with its dative, and last <i>quam pāx</i>."],
      [{ say: "Look at the verb <i>est</i>: now, or in the past?", eliminates: "tense" },
       { say: "Dearer to whom? One person, or several?" }],
      "<i>Cārus</i> takes a dative in every degree: <i>nōbīs cārius</i>, “dearer to us”. Here English says “to”, too.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["35t"] = {
    chapter: 35, grade: 9,
    method: [
      { title: "Read the verb", text: "Is it one of the eleven, like pāreō or crēdō, or a compound, like subrīdeō? Then look for a dative." },
      { title: "Leave out the “to”", text: "Pārent is “are obedient to” word for word. In plain English: “obey the teacher”, without “to”." },
      { title: "Find the subject", text: "In -ae and -ī two cases look alike. Ask the verb: who does it? The other one is the dative." }
    ],
    files: [{
      id: "c35-say", n: 14, title: "Say It in English",
      blurb: "Read the Latin, build the English: “The mother forgave me”.",
      briefing: [
        { mood: "wave", say: "A sentence in Latin, and English words to build it with. Some of the words are traps." },
        { mood: "point", show: "recap", say: "My method: read the verb first. If it is one of the eleven special verbs, its person stands in the dative." },
        { mood: "think", say: "That dative has no “to” in English: <i>magistrō pāret</i> is “obeys the teacher”. A tile with “to” is a trap then." },
        { mood: "think", say: "An adjective keeps its little word: <i>nōbīs cārus</i> is “dear <b>to</b> us”, <i>mihi īrātus</i> “angry <b>at</b> me”." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "dat", text: "magistrō pāret: obeys the teacher." },
        { k: "dat", text: "mihi ignōvit: forgave me." },
        { k: "dat", text: "nōbīs cārus: dear to us." },
        { k: "acc", text: "pectora fovet: comforts the hearts." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
