/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 8 (6th grade, Latin IA), add-on "8t".
 *
 * This file is DATA ONLY. It sets window.CD_MORE["8t"] and has no other effect. The game loads it with the
 * files of chapter 8 (chapter 8's entry in js/courses.js names it in more) and adds its file after them: the
 * file comes after the chapter's own files, and the word list below is joined to chapter 8's list.
 *
 * Strings named say / why and the clue texts may contain the inline tags <b>, <i> and <u> only. Everything
 * else is plain text: the file title and blurb, recap items, the method, the tiles, the translation and its
 * other orders (also), a word's g, en and f. (A word-list group whose title is a title of chapter 8's own
 * list joins that group; the others are added after it.)
 *
 * Shape: the file has the shape of the files of CD_DATA (see the header of js/data.js). Its questions are of
 * type "sentence" with kind "translate": a short Latin sentence (words) and a tray of English word tiles.
 *   tiles        the right English, tile by tile, in order: { t: text, w: the index (or indexes) in words
 *                of the Latin word it reads }
 *   translation  the tiles as one sentence (a capital, commas, the final mark); also: the same tiles in
 *                another right order
 *   decoys       wrong tiles { t, w, k, say }: each the reading a child gives one word when one point goes
 *                wrong; k is the slip (number, person, command, infinitive, who-whom, noun-number, whose,
 *                to-whom, neuter, preposition, meaning, tense, lookalike), say is what the Inspector says
 *                when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in a wrong order (who-whom
 *                or order)
 * Each word has its dictionary meaning g (shown on a tap before the answer, so it never tells a form), its
 * meaning in this sentence en and its form f (both shown after the answer). A describing word has of, the
 * index of its noun in words.
 *
 * CD_MORE["8t"] = {
 *   chapter: 8, grade: 6,
 *   method: [{ title, text }],                                         // the method of the file below
 *   wordList: { groups: [{ title, items: [{ la, note?, en }] }] },   // only the entries chapter 8's list lacks
 *   files: [
 *     c8-say  Say It in English: read the Latin as in the homework and build the English from word tiles;
 *             the third family of verbs: -i- now, -e- later (scrībis, scrībēs; dūcit, dūcet; discunt,
 *             discent), -am "I will" (discam), -ēbā- "used to" or "was ...ing" (scrībēbat, agēbat); its
 *             orders (grātiās age, gerite); grātiās agere "thank" with the dative of the one thanked; agō
 *             "spend" with tempus; the infinitive after potest; a word in -is that is no verb (laudis "of
 *             praise"); dūcit against docet; ad with the accusative; dum.
 *   ]
 * }
 *
 * Words: chapters 1 to 8 of the vocabulary file only. Every lemma is a headword of that file letter for letter;
 * the idiom grātiās agere is written as js/units/ch08.js writes it: both of its words (grātiās, acc. pl., with
 * no job of its own, and a form of agō) have the lemma "grātiās agere" and g "thank", and one tile reads the
 * two ("thank (sg.)"). Forms: the present, imperfect and future of the first, second and third conjugations;
 * the orders; the first, second and third declensions.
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
    var o = { id: "c8-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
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
      w("Ratiōnem", "acc", "ratiō", "reason, judgment; method", "method", "acc. sg."),
      w("novam", "acc", "novus", "new, strange", "new", "acc. sg.", { of: 0 }),
      w("discent", "verb", "discō", "learn", "they will learn", "3rd pl. fut.", { after: "." })],
      [["they will learn", 2], ["a new method", [0, 1]]],
      "They will learn a new method.",
      null,
      [["they learn", 2, "tense", "<i>Discent</i> has <b>-e-</b>: in the third family that is the future, “they will learn”. “They learn” would be <i>discunt</i>."],
       ["you (pl.) will learn", 2, "person", "<i>Discent</i> ends in <b>-nt</b>: “they”. “You (pl.) will learn” would be <i>discētis</i>, with <b>-tis</b>."],
       ["new methods", [0, 1], "noun-number", "<i>Ratiōnem novam</i> ends in <b>-em</b> and <b>-am</b>: one method. More would be <i>ratiōnēs novās</i>."]],
      ["who-whom", "<i>Ratiōnem novam</i> ends like an object: a new method is what they learn. The ones who learn are in the verb."],
      [{ say: "Look at the verb’s ending: <i>discent</i>. Who learns, and how many?", eliminates: "person" },
       { say: "<i>Discent</i> has an <b>e</b> before <b>-nt</b>. Now, or later?" }],
      "<i>Discent</i>: <b>-e-</b> is “will” in the third family, <b>-nt</b> is “they”. <i>Ratiōnem novam</i>, with <b>-em</b> and <b>-am</b>, is what they learn."),

    q(2, [
      w("Nunc", null, "nunc", "now, at present", "now", "adverb"),
      w("agricolae", "dat", "agricola", "farmer", "the farmer", "dat. sg."),
      w("grātiās", null, "grātiās agere", "thank", "thanks", "acc. pl."),
      w("age", "verb", "grātiās agere", "thank", "thank (sg.)", "imperative sg.", { after: "!" })],
      [["now", 0], ["thank (sg.)", [2, 3]], ["the farmer", 1]],
      "Now thank (sg.) the farmer!",
      ["Thank (sg.) the farmer now!"],
      [["the farmer thanks", [1, 2, 3], "who-whom", "<i>Agricolae</i> is the dative: the farmer receives the thanks and does not give them. <i>Grātiās age</i> is the order: thank (sg.)!"],
       ["you (sg.) thank", [3, 2], "command", "<i>Age</i> ends in <b>-e</b>: an order to one person. “You (sg.) thank” would be <i>grātiās agis</i>."],
       ["thank (pl.)", [3, 2], "number", "<i>Age</i> is an order to one person. To more than one it would be <i>grātiās agite</i>."]],
      ["order", "An order starts with its verb in English: “thank (sg.)”, then whom: <i>agricolae</i>, the farmer. <i>Nunc</i> goes first or last."],
      [{ say: "Look at the verb: <i>age</i>. An order or a statement? To one, or to more?", eliminates: "command" },
       { say: "With <i>grātiās agere</i>, the one thanked is in the dative. Who is that here?" }],
      "<i>Grātiās age</i>, with <b>-e</b>, is an order to one person: “thank (sg.)”. <i>Agricolae</i>, dative, is the one thanked."),

    q(3, [
      w("Ibi", null, "ibi", "there", "there", "adverb"),
      w("soror", "nom", "soror", "sister", "sister", "nom. sg."),
      w("mea", "nom", "meus", "my", "my", "nom. sg.", { of: 1 }),
      w("tempus", "acc", "tempus", "time", "time", "acc. sg."),
      w("agēbat", "verb", "agō", "drive; spend (life or time)", "was spending", "3rd sg. impf.", { after: "." })],
      [["my sister", [1, 2]], ["was spending", 4], ["time", 3], ["there", 0]],
      "My sister was spending time there.",
      ["There my sister was spending time."],
      [["where", 0, "lookalike", "<i>Ibi</i>, with <b>i</b>, is “there”. “Where” would be <i>ubi</i>, with <b>u</b>."],
       ["was driving", 4, "meaning", "<i>Agō</i> is often “drive”, but with <i>tempus</i> it means “spend”: time is spent, not driven."],
       ["my sisters", [1, 2], "number", "That is more than one sister. <i>Agēbat</i> ends in <b>-t</b>: one, <i>soror mea</i>."]],
      ["order", "Start with the subject, <i>soror mea</i>, my sister. Then <i>agēbat tempus</i>, “was spending time”, and then where: <i>Ibi</i>."],
      [{ say: "Look at the verb with <i>tempus</i>: <i>agēbat</i>. Is time driven, or spent?", eliminates: "meaning" },
       { say: "<i>Ibi</i> or <i>ubi</i>? Look at the first vowel." }],
      "<i>Agēbat</i>: <b>-ēbā-</b> is “was …ing”, <b>-t</b> one, <i>soror mea</i>. With <i>tempus</i>, <i>agō</i> means “spend”. <i>Ibi</i> is “there”."),

    q(4, [
      w("Dum", null, "dum", "while, as long as", "while", "conjunction"),
      w("rēx", "nom", "rēx", "king", "the king", "nom. sg."),
      w("dūcit", "verb", "dūcō", "lead", "leads", "3rd sg. pres.", { after: "," }),
      w("cīvitās", "nom", "cīvitās", "state, citizenship", "the state", "nom. sg."),
      w("valet", "verb", "valeō", "be strong, be well", "is strong", "3rd sg. pres.", { after: "." })],
      [["while", 0], ["the king", 1], ["leads", 2], ["the state", 3], ["is strong", 4]],
      "While the king leads, the state is strong.",
      ["The state is strong while the king leads."],
      [["teaches", 2, "lookalike", "<i>Dūcit</i>, with <b>ū</b>, is “leads”, from <i>dūcō</i>. “Teaches” would be <i>docet</i>, from <i>doceō</i>."],
       ["will lead", 2, "tense", "<i>Dūcit</i> has <b>-i-</b>: now, “leads”. “Will lead” would be <i>dūcet</i>, with <b>-e-</b>."],
       ["the states", 3, "number", "That is more than one state. <i>Valet</i> ends in <b>-t</b>: one, <i>cīvitās</i>."]],
      ["order", "<i>Dum</i> starts its half: while the king leads. The other half, <i>cīvitās valet</i>, says what is true then."],
      [{ say: "Look at the first verb: <i>dūcit</i>. <b>-i-</b> or <b>-e-</b>? Now, or later?", eliminates: "tense" },
       { say: "<i>Dūcit</i> or <i>docet</i>? Look at the first vowel." }],
      "<i>Dūcit</i>, with <b>-i-</b>, is now: “leads”. <i>Dum</i> is “while”. <i>Valet</i>, <b>-t</b>, goes with <i>cīvitās</i>: the state is strong."),

    q(5, [
      w("Dē", null, "dē", "about, concerning", "about", "preposition"),
      w("amōre", "abl", "amor", "love", "the love", "abl. sg."),
      w("laudis", "gen", "laus", "praise", "of praise", "gen. sg."),
      w("scrībis", "verb", "scrībō", "write", "you (sg.) write", "2nd sg. pres.", { after: "." })],
      [["you (sg.) write", 3], ["about the love", [0, 1]], ["of praise", 2]],
      "You (sg.) write about the love of praise.",
      ["About the love of praise you (sg.) write."],
      [["you (sg.) praise", 2, "lookalike", "<i>Laudis</i> is “of praise”, from <i>laus</i>, <i>laudis</i>. “You (sg.) praise” would be <i>laudās</i>."],
       ["they write", 3, "person", "<i>Scrībis</i> ends in <b>-s</b>: “you (sg.)”. “They write” would be <i>scrībunt</i>, with <b>-nt</b>."],
       ["you (sg.) will write", 3, "tense", "<i>Scrībis</i> has <b>-i-</b>: now, “you (sg.) write”. “You (sg.) will write” would be <i>scrībēs</i>, with <b>-ē-</b>."]],
      ["order", "Start with <i>scrībis</i>, you (sg.) write. Then about what: <i>Dē amōre</i>, and whose love: <i>laudis</i>, of praise."],
      [{ say: "Look at the verb’s ending: <i>scrībis</i>. Who writes?", eliminates: "person" },
       { say: "<i>Laudis</i> ends in <b>-is</b> too. Is it a verb, or a noun’s genitive?" }],
      "<i>Scrībis</i>, <b>-is</b>, is a verb: “you (sg.) write”. <i>Laudis</i>, from <i>laus</i>, is a genitive: “of praise”."),

    q(6, [
      w("Cicerō", "nom", "Cicerō", "Cicero", "Cicero", "nom. sg."),
      w("multōs", "acc", "multus", "much, many", "many", "acc. pl.", { of: 2 }),
      w("librōs", "acc", "liber", "book", "books", "acc. pl."),
      w("scrībēbat", "verb", "scrībō", "write", "used to write", "3rd sg. impf.", { after: "." })],
      [["Cicero", 0], ["used to write", 3], ["many books", [1, 2]]],
      "Cicero used to write many books.",
      null,
      [["many free men", [1, 2], "lookalike", "<i>Librōs</i> has a short <b>i</b> and no <b>e</b>: books. Free men would be <i>līberōs</i>."],
       ["will write", 3, "tense", "<i>Scrībēbat</i> has <b>-ēbā-</b>: the past, “used to write”. “Will write” would be <i>scrībet</i>."]],
      ["who-whom", "<i>Multōs librōs</i> ends in <b>-ōs</b>: the books are what he wrote. The one who wrote them is <i>Cicerō</i>."],
      [{ say: "Look at the verb: <i>scrībēbat</i>. With <b>-ēbā-</b>, was it, or will it be?", eliminates: "tense" },
       { say: "<i>Librōs</i> or <i>līberōs</i>? Look at the first <b>i</b> and the missing <b>e</b>." }],
      "<i>Scrībēbat</i>: <b>-ēbā-</b> is “used to”, <b>-t</b> one, <i>Cicerō</i>. <i>Multōs librōs</i>, short <b>i</b>: many books."),

    q(7, [
      w("Crās", null, "crās", "tomorrow", "tomorrow", "adverb"),
      w("carmina", "acc", "carmen", "song, poem", "songs", "acc. pl."),
      w("vestra", "acc", "vester", "your, yours", "your (pl.)", "acc. pl.", { of: 1 }),
      w("discam", "verb", "discō", "learn", "I will learn", "1st sg. fut.", { after: "." })],
      [["tomorrow", 0], ["I will learn", 3], ["your (pl.) songs", [1, 2]]],
      "Tomorrow I will learn your (pl.) songs.",
      ["I will learn your (pl.) songs tomorrow."],
      [["I learn", 3, "tense", "<i>Discam</i> ends in <b>-am</b>: in the third family that is the future, “I will learn”. “I learn” is <i>discō</i>."],
       ["I was learning", 3, "tense", "<i>Discam</i> has no <b>-ēbā-</b>: it is the future. “I was learning” would be <i>discēbam</i>."],
       ["your (pl.) song", [1, 2], "neuter", "<i>Carmina</i> comes from <i>carmen</i>: here <b>-a</b> is more than one song. One would be <i>carmen vestrum</i>."]],
      ["order", "Say when first or last: <i>Crās</i>, tomorrow. In between, who and what: I will learn your (pl.) songs."],
      [{ say: "Look at the verb: <i>discam</i>. In the third family, what does <b>-am</b> say?", eliminates: "tense" },
       { say: "<i>Carmina</i> comes from <i>carmen</i>. Is <b>-a</b> here one song, or more?" }],
      "<i>Discam</i>, with <b>-am</b>, is the third family’s future: “I will learn”. <i>Carmina vestra</i>, neuter <b>-a</b>: your (pl.) songs."),

    q(8, [
      w("Frātrēs", "nom", "frāter", "brother", "the brothers", "nom. pl."),
      w("sorōrem", "acc", "soror", "sister", "sister", "acc. sg."),
      w("meam", "acc", "meus", "my", "my", "acc. sg.", { of: 1 }),
      w("docēbant", "verb", "doceō", "teach", "(they) used to teach", "3rd pl. impf.", { after: "." })],
      [["the brothers", 0], ["used to teach", 3], ["my sister", [1, 2]]],
      "The brothers used to teach my sister.",
      null,
      [["the brother", 0, "number", "That is one brother, <i>frāter</i>. <i>Docēbant</i> ends in <b>-nt</b>: more than one, <i>Frātrēs</i>."],
       ["my sisters", [1, 2], "noun-number", "<i>Sorōrem meam</i> ends in <b>-em</b> and <b>-am</b>: one sister. More would be <i>sorōrēs meās</i>."],
       ["will teach", 3, "tense", "<i>Docēbant</i> has <b>-bā-</b>: the past, “used to teach”. “Will teach” would be <i>docēbunt</i>."]],
      ["who-whom", "<i>Sorōrem meam</i> ends like an object: my sister is the one taught. The ones who taught her are <i>Frātrēs</i>."],
      [{ say: "Look at the verb: <i>docēbant</i>. When, and how many?", eliminates: "tense" },
       { say: "<i>Frātrēs</i> ends in <b>-ēs</b>, <i>sorōrem</i> in <b>-em</b>. Which one is the subject?" }],
      "<i>Docēbant</i>: <b>-bā-</b> is “used to”, <b>-nt</b> more than one, <i>Frātrēs</i>. <i>Sorōrem meam</i>, with <b>-em</b>, is the one taught."),

    q(9, [
      w("Magistra", "nom", "magister", "teacher", "the teacher", "nom. sg."),
      w("puellīs", "dat", "puella", "girl", "to the girls", "dat. pl."),
      w("rosās", "acc", "rosa", "rose", "the roses", "acc. pl."),
      w("dēmōnstrāre", "verb", "dēmōnstrō", "show", "show", "infinitive"),
      w("potest", "verb", "possum", "be able, can", "can", "3rd sg. pres.", { after: "." })],
      [["the teacher", 0], ["can", 4], ["show", 3], ["the roses", 2], ["to the girls", 1]],
      "The teacher can show the roses to the girls.",
      null,
      [["of the girls", 1, "to-whom", "<i>Puellīs</i> ends in <b>-īs</b>: “to the girls”. “Of the girls” would be <i>puellārum</i>."],
       ["the teachers", 0, "number", "That is more than one teacher. <i>Potest</i> ends in <b>-t</b>: one, <i>Magistra</i>."],
       ["shows", 3, "infinitive", "<i>Dēmōnstrāre</i>, with <b>-re</b>, has no person: it goes with <i>potest</i>. She can show."]],
      ["who-whom", "<i>Rosās</i> ends in <b>-ās</b>: the roses are what she shows. The one who can show them is <i>Magistra</i>."],
      [{ say: "Look at the verb with a person ending: <i>potest</i>. What does it need after it?", eliminates: "infinitive" },
       { say: "<i>Puellīs</i> ends in <b>-īs</b>. Is that “to” or “of”?" }],
      "<i>Potest</i>, <b>-t</b>: <i>Magistra</i> can. <i>Dēmōnstrāre</i>, <b>-re</b>, says what: show. <i>Rosās</i> is what; <i>puellīs</i>, “to the girls”."),

    q(10, [
      w("Frāter", "nom", "frāter", "brother", "brother", "nom. sg."),
      w("meus", "nom", "meus", "my", "my", "nom. sg.", { of: 0 }),
      w("sine", null, "sine", "without", "without", "preposition"),
      w("librīs", "abl", "liber", "book", "books", "abl. pl."),
      w("numquam", null, "numquam", "never", "never", "adverb"),
      w("discit", "verb", "discō", "learn", "learns", "3rd sg. pres.", { after: "." })],
      [["my brother", [0, 1]], ["never", 4], ["learns", 5], ["without books", [2, 3]]],
      "My brother never learns without books.",
      ["Without books my brother never learns.", "My brother without books never learns."],
      [["with books", [2, 3], "preposition", "<i>Sine</i> means “without”, not “with”. It takes the ablative: <i>sine librīs</i>, without books."],
       ["my brothers", [0, 1], "number", "That is more than one brother. <i>Discit</i> ends in <b>-t</b>: one, <i>Frāter meus</i>."],
       ["will learn", 5, "tense", "<i>Discit</i> has <b>-i-</b>: now, “learns”. “Will learn” would be <i>discet</i>, with <b>-e-</b>."]],
      ["order", "Start with the subject, <i>Frāter meus</i>. Then <i>numquam discit</i>, never learns, and how: <i>sine librīs</i>."],
      [{ say: "Look at the verb: <i>discit</i>. <b>-i-</b> or <b>-e-</b>? Now, or later?", eliminates: "tense" },
       { say: "Which little word stands before <i>librīs</i>, and what does it mean?" }],
      "<i>Discit</i>, with <b>-i-</b>: now, and one, <i>Frāter meus</i>. <i>Numquam</i> is “never”, and <i>sine librīs</i> “without books”."),

    q(11, [
      w("Amor", "nom", "amor", "love", "the love", "nom. sg."),
      w("lībertātis", "gen", "lībertās", "liberty", "of liberty", "gen. sg."),
      w("cīvitātem", "acc", "cīvitās", "state, citizenship", "the state", "acc. sg."),
      w("ad", null, "ad", "to, up to, near to", "to", "preposition"),
      w("pācem", "acc", "pāx", "peace", "peace", "acc. sg."),
      w("dūcet", "verb", "dūcō", "lead", "will lead", "3rd sg. fut.", { after: "." })],
      [["the love", 0], ["of liberty", 1], ["will lead", 5], ["the state", 2], ["to peace", [3, 4]]],
      "The love of liberty will lead the state to peace.",
      null,
      [["to liberty", 1, "whose", "<i>Lībertātis</i> ends in <b>-is</b>: “of liberty”. “To liberty” would be <i>lībertātī</i>, with <b>-ī</b>."],
       ["leads", 5, "tense", "<i>Dūcet</i> has <b>-e-</b>: in the third family that is the future, “will lead”. “Leads” would be <i>dūcit</i>."],
       ["the states", 2, "noun-number", "<i>Cīvitātem</i> ends in <b>-em</b>: one state. More than one would be <i>cīvitātēs</i>."]],
      ["who-whom", "<i>Cīvitātem</i> ends in <b>-em</b>: the state is the one led. What leads it is <i>Amor lībertātis</i>."],
      [{ say: "Look at the verb: <i>dūcet</i>. In the third family, what does <b>-e-</b> say?", eliminates: "tense" },
       { say: "<i>Lībertātis</i> ends in <b>-is</b>. Is that “of” or “to”?" }],
      "<i>Dūcet</i>, with <b>-e-</b>, is the future: “will lead”. <i>Amor lībertātis</i> leads, <i>cīvitātem</i> is led, and <i>ad pācem</i> is where."),

    q(12, [
      w("Gerite", "verb", "gerō", "carry", "carry (pl.)", "imperative pl."),
      w("litterās", "acc", "litterae", "a letter, epistle", "letter", "acc. pl."),
      w("meās", "acc", "meus", "my", "my", "acc. pl.", { of: 1 }),
      w("ad", null, "ad", "to, up to, near to", "to", "preposition"),
      w("Cicerōnem", "acc", "Cicerō", "Cicero", "Cicero", "acc. sg.", { after: "!" })],
      [["carry (pl.)", 0], ["my letter", [1, 2]], ["to Cicero", [3, 4]]],
      "Carry (pl.) my letter to Cicero!",
      null,
      [["you (pl.) carry", 0, "command", "<i>Gerite</i> ends in <b>-ite</b>: an order to more than one. “You (pl.) carry” would be <i>geritis</i>."],
       ["carry (sg.)", 0, "number", "<i>Gerite</i> is an order to more than one person. To one it would be <i>gere</i>."],
       ["from Cicero", [3, 4], "preposition", "<i>Ad</i> means “to”: the letter goes to Cicero, <i>ad Cicerōnem</i>, with the accusative."]],
      ["order", "An order starts with its verb in English: “carry (pl.)”. Then what, <i>litterās meās</i>, and where to: <i>ad Cicerōnem</i>."],
      [{ say: "Look at the verb: <i>Gerite</i>. An order or a statement? To one, or to more?", eliminates: "command" },
       { say: "What does <i>ad</i> mean, and which case follows it?" }],
      "<i>Gerite</i>, with <b>-ite</b>, is an order to more than one: “carry (pl.)”. <i>Ad Cicerōnem</i>, with the accusative: to Cicero.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["8t"] = {
    chapter: 8, grade: 6,
    method: [
      { title: "Read the verb", text: "Third family: agit drives, aget will drive; here an e before the person ending says will (agent); -ēbā- says was; agam is future too." },
      { title: "Find the subject", text: "The subject matches the ending. A word in -is may be a verb (agis, “you (sg.) drive”) or a noun (laudis, “of praise”)." },
      { title: "Say it in English", text: "Who, does what, to whom, and when, in plain English. An order: dūc or age to one, dūcite or agite to more." }
    ],
    wordList: {
      groups: [
        { title: "Older nouns (third declension)", items: [
          { la: "amor, amōris", note: "m.", en: "love" },
          { la: "tempus, temporis", note: "n.", en: "time; occasion, opportunity" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "valeō, valēre, valuī, valitūrum", en: "to be strong, to have power; to be well" }
        ] },
        { title: "Older little words", items: [
          { la: "ibi", en: "there" },
          { la: "nunc", en: "now, at present" }
        ] }
      ]
    },
    files: [{
      id: "c8-say", n: 6, title: "Say It in English",
      blurb: "Read the Latin and build the English: the third family, now and later.",
      briefing: [
        { mood: "wave", say: "A sentence in Latin, and English words to build it with. Some of the words are traps. Your class’s “you all” is my “you (pl.)”." },
        { mood: "point", show: "recap", say: "My method: the verb first, its vowel or sign and its ending, then the subject that matches it, then the rest." },
        { mood: "think", say: "In the third family one vowel tells when: <i>agit</i> drives, <i>aget</i> will drive. <i>Agam</i>, with <b>-am</b>, is “I will drive”, and <b>-ēbā-</b> is “was …ing” or “used to”." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "Third family: agit drives, aget will drive, agam I will drive, agēbat used to." },
        { k: "verb", text: "An order: dūc or age to one, dūcite or agite to more." },
        { k: "acc", text: "ad takes the accusative: ad rēgem, to the king. sine takes the ablative." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
