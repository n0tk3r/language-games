/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 6 (6th grade, Latin IA), add-on "6t".
 *
 * This file is DATA ONLY. It sets window.CD_MORE["6t"] and has no other effect. The game loads it with the
 * files of chapter 6 (chapter 6's entry in js/courses.js names it in more) and adds its file after them: the
 * file comes after the chapter's own files, and the word list below is joined to chapter 6's list.
 *
 * Strings named say / why and the clue texts may contain the inline tags <b>, <i> and <u> only. Everything
 * else is plain text: the file title and blurb, recap items, the method, the tiles, the translation and its
 * other orders (also), a word's g, en and f. (A word-list group whose title is a title of chapter 6's own
 * list joins that group; the others are added after it.)
 *
 * Shape: the file has the shape of the files of CD_DATA (see the header of js/data.js). Its questions are of
 * type "sentence" with kind "translate": a short Latin sentence (words) and a tray of English word tiles.
 *   tiles        the right English, tile by tile, in order: { t: text, w: the index (or indexes) in words
 *                of the Latin word it reads }
 *   translation  the tiles as one sentence (a capital, commas, the final mark); also: the same tiles in
 *                another right order
 *   decoys       wrong tiles { t, w, k, say }: each the reading a child gives one word when one point goes
 *                wrong; k is the slip (number, tense, infinitive, lookalike, predicate, neuter, noun-number,
 *                whose, not), say is what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in a wrong order (who-whom,
 *                describes or order)
 * Each word has its dictionary meaning g (shown on a tap before the answer, so it never tells a form), its
 * meaning in this sentence en and its form f (both shown after the answer). A describing word has of, the
 * index of its noun in words (for a word after sum, its subject). The job "pred" is chapter 6's own. A word
 * written with -que has que: true (its lemma is the word's own).
 *
 * CD_MORE["6t"] = {
 *   chapter: 6, grade: 6,
 *   method: [{ title, text }],                                         // the method of the file below
 *   wordList: { groups: [{ title, items: [{ la, note?, en }] }] },   // only the entries chapter 6's list lacks
 *   files: [
 *     c6-say  Say It in English: read the Latin as in the homework and build the English from word tiles;
 *             sum and possum in three tenses (erant "were" or "used to be", erunt "will be"; potest "can",
 *             poterat "could", poterit "will be able"); an infinitive after possum and dēbeō; liber "book" and
 *             līber "free"; -que "and" on a word (its tile reads "and the women").
 *   ]
 * }
 *
 * Words: chapters 1 to 6 of the vocabulary file only. Every lemma is a headword of that file letter for letter.
 * Forms: the present, imperfect and future of the first and second conjugations, of sum and of possum; the
 * present infinitive; the first and second declensions.
 * (2.13.2) Sentence c6-say-13 uses a word of the chapter that no question used before: perpetuus.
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
    var o = { id: "c6-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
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
      w("Librī", "nom", "liber", "book", "the books", "nom. pl."),
      w("ibi", null, "ibi", "there", "there", "adverb"),
      w("erant", "verb", "sum", "be, exist", "(they) used to be", "3rd pl. impf.", { after: "." })],
      [["the books", 0], ["used to be", 2], ["there", 1]],
      "The books used to be there.",
      null,
      [["free men", 0, "lookalike", "<i>Librī</i> has a short <b>i</b> and no <b>e</b>: books. Free men would be <i>līberī</i>, with a long <b>ī</b>."],
       ["will be", 2, "tense", "<i>Erant</i> has <b>-a-</b>: the past, “used to be”. “Will be” would be <i>erunt</i>, with <b>-u-</b>."],
       ["the book", 0, "number", "That is one book, <i>liber</i>. <i>Erant</i> ends in <b>-nt</b>: more than one, <i>Librī</i>."]],
      ["order", "Start with the subject, <i>Librī</i>, the books. Then <i>erant</i>, “used to be”, and then where: <i>ibi</i>."],
      [{ say: "Look at the verb: <i>erant</i> or <i>erunt</i>? One letter tells when.", eliminates: "tense" },
       { say: "<i>Librī</i> or <i>līberī</i>? Look at the first <b>i</b> and the missing <b>e</b>." }],
      "<i>Erant</i> is “(they) used to be”: <b>-a-</b> the past, <b>-nt</b> more than one. <i>Librī</i>, short <b>i</b>, are books."),

    q(2, [
      w("Tē", "acc", "tē", "you, yourself", "you (sg.)", "acc. sg."),
      w("iuvāre", "verb", "iuvō", "help", "help", "infinitive"),
      w("possumus", "verb", "possum", "be able, can", "we can", "1st pl. pres.", { after: "." })],
      [["we can", 2], ["help", 1], ["you (sg.)", 0]],
      "We can help you (sg.).",
      null,
      [["we help", 1, "infinitive", "<i>Iuvāre</i>, with <b>-re</b>, has no person: it goes with <i>possumus</i>. We can help."],
       ["I can", 2, "number", "<i>Possumus</i> ends in <b>-mus</b>: “we”, more than one. “I can” would be <i>possum</i>."],
       ["we could", 2, "tense", "<i>Possumus</i> is the present: “we can”. “We could” would be <i>poterāmus</i>."]],
      ["who-whom", "<i>Tē</i> is the one helped, “you (sg.)”. The helpers are in the verb: <i>possumus</i>, we can."],
      [{ say: "Look at the verb with a person ending: <i>possumus</i>. Who, and when?", eliminates: "number" },
       { say: "<i>Iuvāre</i> ends in <b>-re</b>. Can it have a subject of its own?" }],
      "<i>Possumus</i> is “we can”, and <i>iuvāre</i>, with <b>-re</b>, says what we can do: help. <i>Tē</i> gets the help."),

    q(3, [
      w("Puella", "nom", "puella", "girl", "the girl", "nom. sg."),
      w("salva", "pred", "salvus", "safe", "safe", "nom. sg.", { of: 0 }),
      w("erit", "verb", "sum", "be, exist", "will be", "3rd sg. fut.", { after: "." })],
      [["the girl", 0], ["will be", 2], ["safe", 1]],
      "The girl will be safe.",
      null,
      [["the girls", 0, "number", "That is more than one girl. <i>Erit</i> ends in <b>-t</b>: one will be safe."],
       ["was", 2, "tense", "<i>Erit</i> has <b>-i-</b>: the future, “will be”. “Was” would be <i>erat</i>."],
       ["the safe girl", [0, 1], "predicate", "<i>Salva</i> goes with <i>erit</i>: it says what the girl will be. She will be safe."]],
      ["describes", "<i>Salva</i> says what the girl will be. Say “the girl will be” first, then “safe”."],
      [{ say: "Look at the verb: <i>erit</i>. Was it, or will it be?", eliminates: "tense" },
       { say: "<i>Salva</i> stands with <i>erit</i>. Does it say what the girl will be?" }],
      "<i>Erit</i> is “will be”, and <b>-t</b> is one, <i>Puella</i>. <i>Salva</i> says what she will be: safe."),

    q(4, [
      w("Nautae", "nom", "nauta", "sailor", "sailors", "nom. pl."),
      w("nostrī", "nom", "noster", "our, ours", "our", "nom. pl.", { of: 0 }),
      w("līberī", "pred", "līber", "free", "free", "nom. pl.", { of: 0 }),
      w("erant", "verb", "sum", "be, exist", "(they) used to be", "3rd pl. impf.", { after: "." })],
      [["our sailors", [0, 1]], ["used to be", 3], ["free", 2]],
      "Our sailors used to be free.",
      null,
      [["our free sailors", [0, 1, 2], "predicate", "<i>Līberī</i> goes with <i>erant</i>: it says what our sailors were. They used to be free."],
       ["will be", 3, "tense", "<i>Erant</i> has <b>-a-</b>: the past, “used to be”. “Will be” would be <i>erunt</i>, with <b>-u-</b>."],
       ["our sailor", [0, 1], "number", "That is one sailor. <i>Erant</i> ends in <b>-nt</b>: more than one, <i>Nautae nostrī</i>."]],
      ["describes", "<i>Līberī</i> says what our sailors used to be. Say “our sailors used to be” first, then “free”."],
      [{ say: "Look at the verb: <i>erant</i>. <b>-a-</b> or <b>-u-</b>? Was it, or will it be?", eliminates: "tense" },
       { say: "<i>Līberī</i> stands with <i>erant</i>. Does it say what the sailors were?" }],
      "<i>Erant</i> is “(they) used to be”: <b>-a-</b> the past, <b>-nt</b> more than one. <i>Līberī</i> says what: free."),

    q(5, [
      w("Ubi", null, "ubi", "where, when", "where", "adverb"),
      w("magister", "nom", "magister", "teacher", "teacher", "nom. sg."),
      w("tuus", "nom", "tuus", "your", "your", "nom. sg.", { of: 1 }),
      w("erat", "verb", "sum", "be, exist", "was", "3rd sg. impf.", { after: "?" })],
      [["where", 0], ["was", 3], ["your teacher", [1, 2]]],
      "Where was your teacher?",
      null,
      [["there", 0, "lookalike", "<i>Ubi</i>, with <b>u</b>, asks “where”. “There” would be <i>ibi</i>, with <b>i</b>."],
       ["will be", 3, "tense", "<i>Erat</i> has <b>-a-</b>: the past, “was”. “Will be” would be <i>erit</i>."],
       ["your teachers", [1, 2], "number", "<i>Magister tuus</i> is one teacher, and <i>erat</i> is “was”, for one. Your teachers would be <i>magistrī tuī</i>."]],
      ["order", "A question starts with its asking word: <i>Ubi</i>, where. Then <i>erat</i>, was, and last <i>magister tuus</i>, your teacher."],
      [{ say: "Look at the verb: <i>erat</i>. Is, was or will be?", eliminates: "tense" },
       { say: "<i>Ubi</i> or <i>ibi</i>? Look at the first vowel." }],
      "<i>Ubi</i> asks where. <i>Erat</i> is “was”, and <i>magister tuus</i> is one teacher: your teacher."),

    q(6, [
      w("Fēminae", "nom", "fēmina", "woman", "the women", "nom. pl."),
      w("deam", "acc", "deus", "goddess", "the goddess", "acc. sg."),
      w("laudāre", "verb", "laudō", "praise", "to praise", "infinitive"),
      w("dēbent", "verb", "dēbeō", "ought, must", "(they) ought", "3rd pl. pres.", { after: "." })],
      [["the women", 0], ["ought", 3], ["to praise", 2], ["the goddess", 1]],
      "The women ought to praise the goddess.",
      null,
      [["praise", 2, "infinitive", "<i>Laudāre</i>, with <b>-re</b>, has no person. <i>Dēbent</i> is “ought”, and after “ought” English says “to praise”."],
       ["the woman", 0, "number", "That is one woman. <i>Dēbent</i> ends in <b>-nt</b>: more than one, so <i>Fēminae</i> is plural."],
       ["the goddesses", 1, "noun-number", "<i>Deam</i> ends in <b>-am</b>: one goddess. More than one would be <i>deās</i>."]],
      ["who-whom", "<i>Deam</i> ends in <b>-am</b>: the goddess gets the praise. The ones who ought to praise are <i>Fēminae</i>."],
      [{ say: "Look at the verb with a person ending: <i>dēbent</i>. What does it need after it?", eliminates: "infinitive" },
       { say: "<i>Dēbent</i> ends in <b>-nt</b>. One woman or more than one?" }],
      "<i>Dēbent</i>, <b>-nt</b>: <i>Fēminae</i> ought. <i>Laudāre</i>, <b>-re</b>, says what: to praise. <i>Deam</i> gets it."),

    q(7, [
      w("Tyrannus", "nom", "tyrannus", "tyrant, absolute ruler", "the tyrant", "nom. sg."),
      w("librōs", "acc", "liber", "book", "books", "acc. pl."),
      w("nostrōs", "acc", "noster", "our, ours", "our", "acc. pl.", { of: 1 }),
      w("nōn", null, "nōn", "not", "not", "adverb"),
      w("amat", "verb", "amō", "love, like", "loves", "3rd sg. pres.", { after: "." })],
      [["the tyrant", 0], ["does not love", [3, 4]], ["our books", [1, 2]]],
      "The tyrant does not love our books.",
      null,
      [["our free men", [1, 2], "lookalike", "<i>Librōs</i> has a short <b>i</b> and no <b>e</b>: books. Free men would be <i>līberōs</i>."],
       ["the tyrants", 0, "number", "That is more than one tyrant. <i>Amat</i> ends in <b>-t</b>: one does not love."]],
      ["who-whom", "<i>Librōs nostrōs</i> ends in <b>-ōs</b>: our books get the action. The one who does not love is <i>Tyrannus</i>."],
      [{ say: "Look at the verb’s ending: <b>-t</b> or <b>-nt</b>? One doer or more than one?", eliminates: "number" },
       { say: "<i>Librōs</i> or <i>līberōs</i>? Look at the first <b>i</b> and the missing <b>e</b>." }],
      "<i>Nōn amat</i>, with <b>-t</b>: one does not love, <i>Tyrannus</i>. <i>Librōs nostrōs</i>, short <b>i</b>: our books."),

    q(8, [
      w("Virī", "nom", "vir", "man", "the men", "nom. pl."),
      w("Rōmānī", "nom", "Rōmānus", "Roman", "Roman", "nom. pl.", { of: 0 }),
      w("perīcula", "acc", "perīculum", "danger, risk", "the dangers", "acc. pl."),
      w("superāre", "verb", "superō", "overcome, conquer", "overcome", "infinitive"),
      w("poterant", "verb", "possum", "be able, can", "(they) could", "3rd pl. impf.", { after: "." })],
      [["the Roman men", [0, 1]], ["could", 4], ["overcome", 3], ["the dangers", 2]],
      "The Roman men could overcome the dangers.",
      null,
      [["can", 4, "tense", "<i>Poterant</i> has <b>-era-</b>: the past, “could”. “Can” would be <i>possunt</i>."],
       ["the Roman man", [0, 1], "number", "That is one man. <i>Poterant</i> ends in <b>-nt</b>: more than one, <i>Virī Rōmānī</i>."],
       ["the danger", 2, "neuter", "<i>Perīcula</i> ends in <b>-a</b>, but it is neuter: more than one danger. One is <i>perīculum</i>."]],
      ["who-whom", "<i>Perīcula</i> are what gets overcome. The ones who could overcome them are <i>Virī Rōmānī</i>."],
      [{ say: "Look at the verb: <i>poterant</i>. Can, could, or will be able?", eliminates: "tense" },
       { say: "<i>Perīcula</i> comes from <i>perīculum</i>. One danger or more?" }],
      "<i>Poterant</i> is “(they) could”: <b>-era-</b> the past, <b>-nt</b> more than one, <i>Virī Rōmānī</i>."),

    q(9, [
      w("Fīlia", "nom", "fīlia", "daughter", "daughter", "nom. sg."),
      w("tua", "nom", "tuus", "your", "your", "nom. sg.", { of: 0 }),
      w("discipula", "pred", "discipulus", "student, pupil", "a student", "nom. sg."),
      w("bona", "pred", "bonus", "good, kind", "good", "nom. sg.", { of: 2 }),
      w("erit", "verb", "sum", "be, exist", "will be", "3rd sg. fut.", { after: "." })],
      [["your daughter", [0, 1]], ["will be", 4], ["a good student", [2, 3]]],
      "Your daughter will be a good student.",
      null,
      [["was", 4, "tense", "<i>Erit</i> has <b>-i-</b>: the future, “will be”. “Was” would be <i>erat</i>."],
       ["your daughters", [0, 1], "number", "That is more than one daughter. <i>Erit</i> ends in <b>-t</b>: one will be."],
       ["a good student’s", [2, 3], "whose", "<i>Discipula bona</i> is nominative, like <i>Fīlia</i>: it says what she will be. Nothing here says whose."]],
      ["order", "Say who first: <i>Fīlia tua</i>. Then <i>erit</i>, will be, and then what she will be."],
      [{ say: "Look at the verb: <i>erit</i>. Was it, or will it be?", eliminates: "tense" },
       { say: "<i>Discipula bona</i> ends like <i>Fīlia</i>. Does it say what she will be?" }],
      "<i>Erit</i> is “will be”, and <b>-t</b> is one, <i>Fīlia tua</i>. <i>Discipula bona</i> says what she will be."),

    q(10, [
      w("Dea", "nom", "deus", "goddess", "goddess", "nom. sg."),
      w("nostra", "nom", "noster", "our, ours", "our", "nom. sg.", { of: 0 }),
      w("puellās", "acc", "puella", "girl", "the girls", "acc. pl."),
      w("servāre", "verb", "servō", "save, guard", "to save", "infinitive"),
      w("poterit", "verb", "possum", "be able, can", "will be able", "3rd sg. fut.", { after: "." })],
      [["our goddess", [0, 1]], ["will be able", 4], ["to save", 3], ["the girls", 2]],
      "Our goddess will be able to save the girls.",
      null,
      [["was able", 4, "tense", "<i>Poterit</i> has <b>-eri-</b>: the future, “will be able”. “Was able” would be <i>poterat</i>."],
       ["our goddesses", [0, 1], "number", "That is more than one goddess. <i>Poterit</i> ends in <b>-t</b>: one will be able."],
       ["will save", 3, "infinitive", "<i>Servāre</i>, with <b>-re</b>, is “to save”. The verb with a person ending is <i>poterit</i>."]],
      ["who-whom", "<i>Puellās</i> ends in <b>-ās</b>: the girls get saved. The one who will be able to save is <i>Dea nostra</i>."],
      [{ say: "Look at the verb: <i>poterit</i>. Can, could, or will be able?", eliminates: "tense" },
       { say: "<i>Servāre</i> ends in <b>-re</b>. Which verb has the person ending?" }],
      "<i>Poterit</i> is “will be able”, and <b>-t</b> is one, <i>Dea nostra</i>. <i>Servāre</i>, <b>-re</b>, is “to save”."),

    q(11, [
      w("Deus", "nom", "deus", "god", "the god", "nom. sg."),
      w("virōs", "acc", "vir", "man", "the men", "acc. pl."),
      w("fēmināsque", "acc", "fēmina", "woman", "and the women", "acc. pl.", { que: true }),
      w("iuvābat", "verb", "iuvō", "help", "was helping", "3rd sg. impf.", { after: "." })],
      [["the god", 0], ["was helping", 3], ["the men", 1], ["and the women", 2]],
      "The god was helping the men and the women.",
      null,
      [["the gods", 0, "number", "That is more than one god. <i>Iuvābat</i> ends in <b>-t</b>: one was helping, <i>Deus</i>."],
       ["will help", 3, "tense", "<i>Iuvābat</i> has <b>-bā-</b>: the past, “was helping”. “Will help” would be <i>iuvābit</i>."],
       ["and the woman", 2, "noun-number", "<i>Fēmināsque</i> is <i>fēminās</i> and <b>-que</b>: more than one woman. One would be <i>fēminamque</i>."]],
      ["who-whom", "<i>Virōs</i> and <i>fēmināsque</i> end like objects: they get the help. The one helping is <i>Deus</i>."],
      [{ say: "Look at the verb: <i>iuvābat</i>. <b>-bā-</b> or <b>-bi-</b>? Was it, or will it be?", eliminates: "tense" },
       { say: "<i>Fēmināsque</i> is <i>fēminās</i> with <b>-que</b>, “and”. One woman or more?" }],
      "<i>Iuvābat</i>: <b>-bā-</b> is “was …ing”, <b>-t</b> is one, <i>Deus</i>. <i>Virōs fēmināsque</i>: the men and the women."),

    q(12, [
      w("Hodiē", null, "hodiē", "today", "today", "adverb"),
      w("nautae", "nom", "nauta", "sailor", "the sailors", "nom. pl."),
      w("caelum", "acc", "caelum", "sky, heaven", "the sky", "acc. sg."),
      w("vidēre", "verb", "videō", "see", "see", "infinitive"),
      w("nōn", null, "nōn", "not", "not", "adverb"),
      w("possunt", "verb", "possum", "be able, can", "(they) can", "3rd pl. pres.", { after: "." })],
      [["today", 0], ["the sailors", 1], ["cannot", [4, 5]], ["see", 3], ["the sky", 2]],
      "Today the sailors cannot see the sky.",
      ["The sailors cannot see the sky today."],
      [["the sailor", 1, "number", "That is one sailor. <i>Possunt</i> ends in <b>-nt</b>: more than one, so <i>nautae</i> is plural."],
       ["could not", [4, 5], "tense", "<i>Possunt</i> is the present: “can”. “Could not” would be <i>nōn poterant</i>."],
       ["can", [4, 5], "not", "<i>Nōn</i> stands right before <i>possunt</i>: the sailors <u>cannot</u> see."]],
      ["who-whom", "<i>Caelum</i> is what they cannot see. The ones who cannot see it are <i>nautae</i>."],
      [{ say: "Look at the verb with a person ending: <i>possunt</i>. How many, and when?", eliminates: "number" },
       { say: "Which little word stands right before <i>possunt</i>?" }],
      "<i>Nōn possunt</i>, <b>-nt</b>: the sailors cannot. <i>Vidēre</i>, <b>-re</b>, says what: see the sky."),

    q(13, [
      w("Discipulī", "nom", "discipulus", "student, pupil", "the students", "nom. pl."),
      w("ōtium", "acc", "ōtium", "leisure, peace", "leisure", "acc. sg."),
      w("perpetuum", "acc", "perpetuus", "perpetual, lasting", "lasting", "acc. sg.", { of: 1 }),
      w("habēre", "verb", "habeō", "have, hold", "have", "infinitive"),
      w("nōn", null, "nōn", "not", "not", "adverb"),
      w("possunt", "verb", "possum", "be able, can", "(they) can", "3rd pl. pres.", { after: "." })],
      [["the students", 0], ["cannot", [4, 5]], ["have", 3], ["lasting leisure", [1, 2]]],
      "The students cannot have lasting leisure.",
      null,
      [["the student", 0, "number", "That is one student. <i>Possunt</i> ends in <b>-nt</b>: more than one, so <i>Discipulī</i> is plural."],
       ["could not", [4, 5], "tense", "<i>Possunt</i> is the present: “can”. “Could not” would be <i>nōn poterant</i>."],
       ["they have", 3, "infinitive", "<i>Habēre</i>, with <b>-re</b>, has no person: it goes with <i>possunt</i>. They cannot have."]],
      ["who-whom", "<i>Ōtium perpetuum</i> is what they cannot have. The ones who cannot have it are <i>Discipulī</i>."],
      [{ say: "Look at the verb with a person ending: <i>possunt</i>. How many, and when?", eliminates: "number" },
       { say: "<i>Perpetuum</i> means “lasting”. Which noun does it end like?" }],
      "Read the verb: <i>nōn possunt</i>, “(they) cannot”. A describing word takes its noun’s gender, number and case: <i>ōtium perpetuum</i>, <b>lasting leisure</b>.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["6t"] = {
    chapter: 6, grade: 6,
    method: [
      { title: "Read the verb", text: "Read sum or possum: erat was, erit will be; poterat could, poterit will be able. Its ending tells who and how many." },
      { title: "Find the subject", text: "The subject matches the ending. possum and dēbeō need an infinitive: “can save”, “ought to save”." },
      { title: "Say it in English", text: "Who, does what, to whom, and when, in plain English." }
    ],
    wordList: {
      groups: [
        { title: "More nouns", items: [
          { la: "deus, deī", note: "m.; dea, deae, f.", en: "god; goddess" },
          { la: "tyrannus, tyrannī", note: "m.", en: "absolute ruler, tyrant" },
          { la: "fēmina, fēminae", note: "f.", en: "woman" },
          { la: "vir, virī", note: "m.", en: "man, hero" },
          { la: "caelum, caelī", note: "n.", en: "sky, heaven" },
          { la: "perīculum, perīculī", note: "n.", en: "danger, risk" },
          { la: "ōtium, ōtiī", note: "n.", en: "leisure, peace" }
        ] },
        { title: "More verbs", items: [
          { la: "amō, amāre, amāvī, amātum", en: "to love, like" },
          { la: "laudō, laudāre, laudāvī, laudātum", en: "to praise" },
          { la: "habeō, habēre, habuī, habitum", en: "to have, to hold, to possess; to consider, to regard" }
        ] },
        { title: "More describing words", items: [
          { la: "bonus, bona, bonum", en: "good, kind" },
          { la: "Rōmānus, Rōmāna, Rōmānum", en: "Roman" },
          { la: "perpetuus, perpetua, perpetuum", en: "perpetual, lasting, uninterrupted, continuous" }
        ] },
        { title: "More words", items: [
          { la: "tē", en: "you, yourself" },
          { la: "ubi", en: "where, when; where?" },
          { la: "hodiē", en: "today" },
          { la: "-que", note: "joined to the end of a word", en: "and" }
        ] }
      ]
    },
    files: [{
      id: "c6-say", n: 5, title: "Say It in English",
      blurb: "Read the Latin and build the English: was, will be, can and could.",
      briefing: [
        { mood: "wave", say: "A sentence in Latin, and English words to build it with. Some of the words are traps." },
        { mood: "point", show: "recap", say: "My method: the verb first, a form of sum or possum and its ending, then the subject that matches it, then the rest." },
        { mood: "think", say: "<i>Erant</i> is “were” or “used to be”, <i>erunt</i> “will be”: one letter tells. And <i>liber</i> is a book, but <i>līber</i>, with a long <b>ī</b>, is free." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "sum: erat was, erit will be. possum: potest can, poterat could." },
        { k: "verb", text: "possum and dēbeō need an infinitive: can save, ought to save." },
        { k: "nom", text: "The subject matches the ending. After sum, what it is stays nominative." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
