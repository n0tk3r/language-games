/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 11 (7th grade, Latin IB), add-on "11t" (2.14).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["11t"] and has no other effect. The game loads it with the
 * files of chapter 11 (chapter 11's entry in js/courses.js names it in more) and adds its file after them: the
 * file comes after the chapter's own files, and the word list below is joined to chapter 11's list.
 *
 * Strings named say / why and the clue texts may contain the inline tags <b>, <i> and <u> only. Everything
 * else is plain text: the file title and blurb, recap items, the method, the tiles, the translation and its
 * other orders (also), a word's g, en and f. (A word-list group whose title is a title of chapter 11's own
 * list joins that group; the others are added after it.)
 *
 * Shape: the file has the shape of the files of CD_DATA (see the header of js/data.js). Its questions are of
 * type "sentence" with kind "translate": a short Latin sentence (words) and a tray of English word tiles.
 *   tiles        the right English, tile by tile, in order: { t: text, w: the index (or indexes) in words
 *                of the Latin word it reads }
 *   translation  the tiles as one sentence (a capital, commas, the final mark); also: the same tiles in
 *                another right order
 *   decoys       wrong tiles { t, w, k, say }: each the reading a child gives one word when one point goes
 *                wrong; k is the slip (number, noun-number, whose, to-whom, substantive, meaning,
 *                preposition), say is what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in a wrong order (who-whom
 *                or order)
 * Each word has its dictionary meaning g (shown on a tap before the answer, so it never tells a form), its
 * meaning in this sentence en and its form f (both shown after the answer). A describing word has of, the
 * index of its noun in words; īdem beside its noun is one too. A word after sum that says what the subject
 * is has the job "pred" (chapter 11's own, as chapter 9's and 10's).
 *
 * CD_MORE["11t"] = {
 *   chapter: 11, grade: 7,
 *   method: [{ title, text }],                                         // the method of the file below
 *   wordList: { groups: [{ title, items: [{ la, note?, en }] }] },   // not used here (2.14): ch11.js's list holds every older word
 *   files: [
 *     c11-say  Say It in English: read the Latin as in the homework and build the English from word tiles;
 *              ego and tū in their cases (nōs us, mē me, mihi to me, tē you, mēcum with me); is alone (ea
 *              those things, cum eō with him) and its genitives eius his, eōrum their; īdem with a noun
 *              (eundem the same) and idem alone, the same thing; nēmō no one; neque … neque and nec … nec
 *              neither … nor; quod because; autem however, never first; etiam even; cārus with a dative;
 *              caput, cōnsul; intellegō, sentiō.
 *   ]
 * }
 *
 * Words: chapters 1 to 11 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter; nōs, mē and mēcum are forms of ego, tē of tū, and neque … neque (nec … nec) is written as its two
 * words, each with that headword as its lemma. Forms: the present, imperfect and future of the verbs met so
 * far; the first, second and third declensions; ego, tū, is, īdem and nēmō. No perfect.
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
    var o = { id: "c11-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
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

  var NN = "neque... neque", NN_G = "neither… nor";

  var QUESTIONS = [
    q(1, [
      w("Nēmō", "nom", "nēmō", "no one, nobody", "no one", "nom. sg."),
      w("nōs", "acc", "ego", "I", "us", "acc. pl."),
      w("videt", "verb", "videō", "see", "sees", "3rd sg. pres.", { after: "." })],
      [["no one", 0], ["sees", 2], ["us", 1]],
      "No one sees us.",
      null,
      [["nothing", 0, "meaning", "<i>Nēmō</i> is a person: “no one”. “Nothing”, a thing, would be <i>nihil</i>."],
       ["to no one", 0, "to-whom", "<i>Nēmō</i> is the subject: no one sees. “To no one” would be <i>nēminī</i>."],
       ["me", 1, "number", "<i>Nōs</i> is more than one: “us”. “Me”, one person, would be <i>mē</i>."]],
      ["who-whom", "<i>Nēmō</i> does the seeing; <i>nōs</i> are the ones seen: no one sees us."],
      [{ say: "Look at the verb: <i>videt</i> has one doer. Who is it?", eliminates: "to-whom" },
       { say: "<i>Nōs</i>: one person, or more than one?" }],
      "<i>Nēmō</i>, “no one”, is the subject of <i>videt</i>. <i>Nōs</i> here gets the action: “us”."),

    q(2, [
      w("Liber", "nom", "liber", "book", "book", "nom. sg."),
      w("meus", "nom", "meus", "my", "my", "nom. sg.", { of: 0 }),
      w("mihi", "dat", "ego", "I", "to me", "dat. sg."),
      w("cārus", "pred", "cārus", "dear", "dear", "nom. sg.", { of: 0 }),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres.", { after: "." })],
      [["my book", [0, 1]], ["is", 4], ["dear", 3], ["to me", 2]],
      "My book is dear to me.",
      null,
      [["me", 2, "to-whom", "<i>Mihi</i> is “to me”: <i>cārus</i> takes the dative. “Me” would be <i>mē</i>."],
       ["my books", [0, 1], "number", "<i>Liber</i> and <i>est</i> are one: my book. More would be <i>librī meī sunt</i>."]],
      ["order", "Start with the subject, <i>liber meus</i>, then <i>est</i>, then what it is: dear to me."],
      [{ say: "Look at the verb: <i>est</i>. One thing, or more than one?", eliminates: "number" },
       { say: "<i>Mihi</i>: is it “me” or “to me”?" }],
      "<i>Cārus</i>, “dear”, takes the dative: <i>mihi</i>, “to me”. <i>Liber meus est</i>: my book is."),

    q(3, [
      w("Etiam", null, "etiam", "even, also", "even", "adverb"),
      w("discipulī", "nom", "discipulus", "pupil", "the pupils", "nom. pl."),
      w("ea", "acc", "is", "he, she, it", "those things", "acc. pl."),
      w("intellegunt", "verb", "intellegō", "understand", "(they) understand", "3rd pl. pres.", { after: "." })],
      [["even", 0], ["the pupils", 1], ["understand", 3], ["those things", 2]],
      "Even the pupils understand those things.",
      null,
      [["that woman", 2, "substantive", "<i>Ea</i> alone can be “she”, but here it gets the action: the neuter plural, “those things”."],
       ["however", 0, "meaning", "<i>Etiam</i> is “even” or “also”. “However” would be <i>autem</i>."],
       ["understands", 3, "number", "<i>Intellegunt</i> ends in <b>-nt</b>: more than one. “Understands” would be <i>intellegit</i>."]],
      ["who-whom", "<i>Discipulī</i> do the understanding; <i>ea</i> is what they understand."],
      [{ say: "Look at the verb’s ending: <i>intellegunt</i>. One doer, or more?", eliminates: "number" },
       { say: "<i>Ea</i> stands alone and gets the action. A woman, or things?" }],
      "<i>Ea</i> alone as the object is the neuter plural: “those things”. <i>Etiam</i>, “even”, goes with <i>discipulī</i>."),

    q(4, [
      w("Puerī", "nom", "puer", "boy", "the boys", "nom. pl."),
      w("idem", "acc", "īdem", "the same", "the same thing", "acc. sg."),
      w("sentiunt", "verb", "sentiō", "feel, perceive", "(they) feel", "3rd pl. pres.", { after: "." })],
      [["the boys", 0], ["feel", 2], ["the same thing", 1]],
      "The boys feel the same thing.",
      null,
      [["the same man", 1, "substantive", "<i>Idem</i> with a short i is neuter: a thing. The same man would be <i>īdem</i> or <i>eundem</i>."],
       ["this thing", 1, "meaning", "<i>Idem</i> is “the same thing”. “This thing” would be <i>hoc</i>."],
       ["feels", 2, "number", "<i>Sentiunt</i> ends in <b>-nt</b>: they feel. “Feels” would be <i>sentit</i>."]],
      ["who-whom", "<i>Puerī</i> do the feeling; <i>idem</i> is what they feel."],
      [{ say: "Look at the verb’s ending: <i>sentiunt</i>. One doer, or more?", eliminates: "number" },
       { say: "<i>Idem</i> stands alone, with a short i. A man, or a thing?" }],
      "Alone, <i>idem</i> with a short i is “the same thing”. <i>Sentiunt</i>, from <i>sentīre</i>, is the fourth family: they feel."),

    q(5, [
      w("Eundem", "acc", "īdem", "the same", "the same", "acc. sg.", { of: 1 }),
      w("cōnsulem", "acc", "cōnsul", "consul", "consul", "acc. sg."),
      w("laudābāmus", "verb", "laudō", "praise", "we used to praise", "1st pl. impf.", { after: "." })],
      [["we used to praise", 2], ["the same consul", [0, 1]]],
      "We used to praise the same consul.",
      null,
      [["this consul", [0, 1], "meaning", "<i>Eundem</i> is a form of <i>īdem</i>: “the same”. “This consul” would be <i>hunc cōnsulem</i>."],
       ["the same consuls", [0, 1], "noun-number", "<i>Eundem cōnsulem</i> ends in <b>-em</b>: one consul. More would be <i>eōsdem cōnsulēs</i>."],
       ["I used to praise", 2, "number", "<i>Laudābāmus</i> ends in <b>-mus</b>: we. “I used to praise” would be <i>laudābam</i>."]],
      ["order", "Say who first: <i>laudābāmus</i>, “we used to praise”. Then whom: <i>eundem cōnsulem</i>."],
      [{ say: "Look at the verb: <i>laudābāmus</i>. Who, and when?", eliminates: "number" },
       { say: "<i>Eundem</i>: “this” or “the same”?" }],
      "<i>Eundem</i> is <i>eum</i> with <b>-dem</b>, m turned to n: “the same”. <i>Laudābāmus</i>, with <b>-bā-</b>: we used to praise."),

    q(6, [
      w("Rēgīna", "nom", "rēgīna", "queen", "the queen", "nom. sg."),
      w("amīcōs", "acc", "amīcus", "friend", "friends", "acc. pl."),
      w("eōrum", "gen", "is", "he, she, it", "their", "gen. pl."),
      w("vocābat", "verb", "vocō", "call", "used to call", "3rd sg. impf.", { after: "." })],
      [["the queen", 0], ["used to call", 3], ["their", 2], ["friends", 1]],
      "The queen used to call their friends.",
      null,
      [["them", 2, "whose", "<i>Eōrum</i> is “of them”: their friends. “Them”, the object, would be <i>eōs</i>."],
       ["his", 2, "number", "<i>Eōrum</i> has more than one owner: “their”. “His”, one owner, would be <i>eius</i>."],
       ["the queens", 0, "number", "<i>Vocābat</i> ends in <b>-t</b>: one queen. More would be <i>rēgīnae vocābant</i>."]],
      ["who-whom", "<i>Rēgīna</i> does the calling; <i>amīcōs</i> are the ones called, and <i>eōrum</i> says whose."],
      [{ say: "Look at the verb: <i>vocābat</i>. Who, and when?" },
       { say: "<i>Eōrum</i>: is it “them” or “their”?", eliminates: "whose" }],
      "<i>Eōrum</i>, a genitive, says whose: “their”. It follows the owners and never copies <i>amīcōs</i>."),

    q(7, [
      w("Cum", null, "cum", "with", "with", "preposition"),
      w("eō", "abl", "is", "he, she, it", "him", "abl. sg."),
      w("hodiē", null, "hodiē", "today", "today", "adverb"),
      w("cēnābam", "verb", "cēnō", "dine", "I was dining", "1st sg. impf.", { after: "." })],
      [["I was dining", 3], ["with him", [0, 1]], ["today", 2]],
      "I was dining with him today.",
      ["Today I was dining with him.", "I was dining today with him."],
      [["to him", [0, 1], "preposition", "<i>Cum eō</i> is “with him”: <i>cum</i> stands in front, as usual. “To him” would be <i>eī</i>."],
       ["with them", [0, 1], "number", "<i>Eō</i> is one person: him. “With them” would be <i>cum eīs</i>."]],
      ["order", "Say who first: <i>cēnābam</i>, “I was dining”. Then with whom, <i>cum eō</i>, and when."],
      [{ say: "Look at the verb: <i>cēnābam</i>. Who, and when?" },
       { say: "<i>Cum eō</i>: “with” or “to”?", eliminates: "preposition" }],
      "With <i>is</i>, <i>cum</i> stands in front: <i>cum eō</i>, “with him”. <i>Mē</i>, <i>tē</i>, <i>nōbīs</i>, <i>vōbīs</i> take it on the end."),

    q(8, [
      w("Mēcum", "abl", "ego", "I", "with me", "abl. sg."),
      w("cēnant", "verb", "cēnō", "dine", "they dine", "3rd pl. pres.", { after: "," }),
      w("quod", null, "quod", "because", "because", "conjunction"),
      w("mē", "acc", "ego", "I", "me", "acc. sg."),
      w("amant", "verb", "amō", "love, like", "they love", "3rd pl. pres.", { after: "." })],
      [["they dine", 1], ["with me", 0], ["because", 2], ["they love", 4], ["me", 3]],
      "They dine with me because they love me.",
      ["Because they love me, they dine with me."],
      [["to me", 0, "preposition", "<i>Mēcum</i> holds <i>cum</i> on its end: “with me”. “To me” would be <i>mihi</i>."],
       ["with us", 0, "number", "<i>Mēcum</i> is one person: with me. “With us” would be <i>nōbīscum</i>."],
       ["if", 2, "meaning", "<i>Quod</i> gives the reason: “because”. “If” would be <i>sī</i>."]],
      ["order", "Say who first: <i>cēnant</i>, “they dine”, then with whom. <i>Quod</i> starts the reason."],
      [{ say: "Look at the verbs’ endings: <i>cēnant</i>, <i>amant</i>. Who dines?" },
       { say: "<i>Mēcum</i>: what does <b>-cum</b> on the end mean?", eliminates: "preposition" }],
      "<i>Mēcum</i> is <i>mē</i> with <i>cum</i> on the end: “with me”. <i>Quod</i>, “because”, starts the reason."),

    q(9, [
      w("Neque", null, NN, NN_G, "neither", "conjunction"),
      w("cōnsul", "nom", "cōnsul", "consul", "the consul", "nom. sg."),
      w("neque", null, NN, NN_G, "nor", "conjunction"),
      w("rēgīna", "nom", "rēgīna", "queen", "the queen", "nom. sg."),
      w("errat", "verb", "errō", "be mistaken", "is mistaken", "3rd sg. pres.", { after: "." })],
      [["neither", 0], ["the consul", 1], ["nor", 2], ["the queen", 3], ["is mistaken", 4]],
      "Neither the consul nor the queen is mistaken.",
      null,
      [["both", 0, "meaning", "<i>Neque … neque</i> is “neither … nor”. “Both … and” would be <i>et … et</i>."],
       ["and", 2, "meaning", "<i>Neque</i> holds a “not”: “nor”. “And” would be <i>et</i>."],
       ["the queens", 3, "number", "<i>Rēgīna</i> is one queen, and <i>errat</i> ends in <b>-t</b>. More would be <i>rēgīnae</i>."]],
      ["order", "<i>Neque … neque</i>: “neither” before the consul, “nor” before the queen. Then <i>errat</i>."],
      [{ say: "Look at the verb: <i>errat</i> ends in <b>-t</b>. One at a time, or more?", eliminates: "number" },
       { say: "<i>Neque</i> twice: “both … and”, or “neither … nor”?" }],
      "<i>Neque … neque</i> is “neither … nor”: not the consul and not the queen. <i>Et … et</i> would be “both … and”."),

    q(10, [
      w("Poēta", "nom", "poēta", "poet", "the poet", "nom. sg."),
      w("nec", null, NN, NN_G, "neither", "conjunction"),
      w("mē", "acc", "ego", "I", "me", "acc. sg."),
      w("nec", null, NN, NN_G, "nor", "conjunction"),
      w("tē", "acc", "tū", "you", "you (sg.)", "acc. sg."),
      w("audit", "verb", "audiō", "hear, listen to", "hears", "3rd sg. pres.", { after: "." })],
      [["the poet", 0], ["hears", 5], ["neither", 1], ["me", 2], ["nor", 3], ["you (sg.)", 4]],
      "The poet hears neither me nor you (sg.).",
      null,
      [["us", 2, "number", "<i>Mē</i> is one person: me. “Us” would be <i>nōs</i>."],
       ["to me", 2, "to-whom", "<i>Mē</i> gets the action: “me”. “To me” would be <i>mihi</i>."]],
      ["who-whom", "<i>Poēta</i> does the hearing; <i>mē</i> and <i>tē</i> are the ones he does not hear."],
      [{ say: "Look at the verb: <i>audit</i>. Who hears?" },
       { say: "<i>Mē</i>: one person or more than one?", eliminates: "number" }],
      "<i>Nec … nec</i>, the short <i>neque … neque</i>, is “neither … nor”. <i>Mē</i> and <i>tē</i> get the action: me, you (sg.)."),

    q(11, [
      w("Rēx", "nom", "rēx", "king", "the king", "nom. sg."),
      w("venit", "verb", "veniō", "come", "comes", "3rd sg. pres.", { after: "," }),
      w("et", null, "et", "and", "and", "conjunction"),
      w("fīliam", "acc", "fīlia", "daughter", "daughter", "acc. sg."),
      w("eius", "gen", "is", "he, she, it", "his", "gen. sg."),
      w("videō", "verb", "videō", "see", "I see", "1st sg. pres.", { after: "." })],
      [["the king", 0], ["comes", 1], ["and", 2], ["I see", 5], ["his", 4], ["daughter", 3]],
      "The king comes, and I see his daughter.",
      null,
      [["him", 4, "whose", "<i>Eius</i> is “of him”: his daughter. “Him”, the object, would be <i>eum</i>."],
       ["their", 4, "number", "<i>Eius</i> has one owner, the king: “his”. “Their” would be <i>eōrum</i>."]],
      ["order", "Keep each half whole: <i>rēx venit</i>, and then <i>fīliam eius videō</i>."],
      [{ say: "Look at the verbs: <i>venit</i> and <i>videō</i>. Who sees?" },
       { say: "<i>Eius</i>: “him” or “his”?", eliminates: "whose" }],
      "<i>Eius</i>, “of him”, says whose: his daughter, the king’s. It follows the owner and never copies <i>fīliam</i>."),

    q(12, [
      w("Cōnsul", "nom", "cōnsul", "consul", "the consul", "nom. sg."),
      w("autem", null, "autem", "however", "however", "conjunction"),
      w("caput", "pred", "caput", "head, leader", "the head", "nom. sg."),
      w("patriae", "gen", "patria", "country", "of the country", "gen. sg."),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres.", { after: "." })],
      [["the consul", 0], ["however", 1], ["is", 4], ["the head", 2], ["of the country", 3]],
      "The consul, however, is the head of the country.",
      ["However, the consul is the head of the country.", "The consul is, however, the head of the country.", "The consul is the head of the country, however."],
      [["also", 1, "meaning", "<i>Autem</i> is “however”, and it never stands first. “Also” would be <i>etiam</i>."],
       ["the heads", 2, "noun-number", "<i>Caput</i> is one head; it is neuter, like <i>corpus</i>. More would be <i>capita</i>."],
       ["to the country", 3, "whose", "<i>Patriae</i> can be “to” or “of the country”. Here it says whose head: “of the country”."]],
      ["order", "Start with the subject, <i>cōnsul</i>, then <i>est</i> and what he is. “However” may stand in several places."],
      [{ say: "Look at the verb: <i>est</i>. Who is it about?" },
       { say: "<i>Autem</i>: “however” or “also”?", eliminates: "meaning" }],
      "<i>Autem</i>, “however”, is never the first word. <i>Caput</i>, a neuter noun, says what the consul is: the head of the country.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["11t"] = {
    chapter: 11, grade: 7,
    method: [
      { title: "Read the verb", text: "Its ending tells who: -ō or -m I, -s you (sg.), -t one, -mus we, -tis you (pl.), -nt they. Ego, tū, nōs, vōs add stress." },
      { title: "Find the subject", text: "Read each case: mihi to me, mē me, mēcum with me; eum him or it, ea she, it or those things; eius his, her, its; eōrum their." },
      { title: "Say it in English", text: "Say who does what to whom, in plain English. īdem the same, idem alone the same thing; nēmō no one; neque … neque neither … nor." }
    ],
    files: [{
      id: "c11-say", n: 9, title: "Say It in English",
      blurb: "Read the Latin and build the English: I, you, he, she, and the same.",
      briefing: [
        { mood: "wave", say: "A sentence in Latin, and English words to build it with. Some of the words are traps. Your class’s “you all” is my “you (pl.)”." },
        { mood: "point", show: "recap", say: "My method: the verb first and its ending, then each pronoun and its case, then the rest." },
        { mood: "think", say: "<i>Ego</i> and <i>tū</i> have cases, like nouns: <i>mihi</i> to me, <i>mē</i> me, <i>mēcum</i> with me. Alone, <i>is</i>, <i>ea</i>, <i>id</i> is he, she, it; <i>eius</i> is his, her or its." },
        { mood: "think", say: "<i>Īdem</i> is “the same”; alone, <i>idem</i> is “the same thing”. <i>Nēmō</i> is no one, and <i>neque … neque</i> is neither … nor." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "dat", text: "mihi to me, nōbīs to us; eī to him or to her, eīs to them." },
        { k: "gen", text: "eius his, her, its; eōrum, eārum their. They never copy the thing owned." },
        { k: "abl", text: "mēcum, tēcum, nōbīscum: cum on the end. But cum eō, with him." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
