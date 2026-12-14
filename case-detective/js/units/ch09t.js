/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 9 (7th grade, Latin IB), add-on "9t" (2.12).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["9t"] and has no other effect. The game loads it with the
 * files of chapter 9 (chapter 9's entry in js/courses.js names it in more) and adds its file after them: the
 * file comes after the chapter's own files, and the word list below is joined to chapter 9's list.
 *
 * Strings named say / why and the clue texts may contain the inline tags <b>, <i> and <u> only. Everything
 * else is plain text: the file title and blurb, recap items, the method, the tiles, the translation and its
 * other orders (also), a word's g, en and f. (A word-list group whose title is a title of chapter 9's own
 * list joins that group; the others are added after it.)
 *
 * Shape: the file has the shape of the files of CD_DATA (see the header of js/data.js). Its questions are of
 * type "sentence" with kind "translate": a short Latin sentence (words) and a tray of English word tiles.
 *   tiles        the right English, tile by tile, in order: { t: text, w: the index (or indexes) in words
 *                of the Latin word it reads }
 *   translation  the tiles as one sentence (a capital, commas, the final mark); also: the same tiles in
 *                another right order
 *   decoys       wrong tiles { t, w, k, say }: each the reading a child gives one word when one point goes
 *                wrong; k is the slip (number, noun-number, whose, to-whom, preposition, substantive,
 *                meaning, tense), say is what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in a wrong order (who-whom
 *                or order)
 * Each word has its dictionary meaning g (shown on a tap before the answer, so it never tells a form), its
 * meaning in this sentence en and its form f (both shown after the answer). A describing word has of, the
 * index of its noun in words; a pointing word (hic, ille, iste) beside its noun is one too.
 *
 * CD_MORE["9t"] = {
 *   chapter: 9, grade: 7,
 *   method: [{ title, text }],                                         // the method of the file below
 *   wordList: { groups: [{ title, items: [{ la, note?, en }] }] },   // only the entries chapter 9's list lacks
 *   files: [
 *     c9-say  Say It in English: read the Latin as in the homework and build the English from word tiles;
 *             the pointing words hic, ille, iste with a noun and standing alone (illī "those men", haec
 *             "these things", hunc "this man"); huius, illīus, tōtīus "of"; ūnī, alterī "to"; aliī … aliī;
 *             nōn sōlum … sed etiam; alius against alter, ūllus against nūllus; in with the accusative
 *             "into" and with the ablative "in"; enim "for", the second word of its clause; nimis; locus,
 *             morbus, studium.
 *   ]
 * }
 *
 * Words: chapters 1 to 9 of the vocabulary file only. Every lemma is a headword of that file letter for letter;
 * aliī … aliī is written as two forms of alius (Wheelock's entry: the plural of alius), and nōn sōlum … sed
 * etiam as its four words, each with that headword as its lemma. Forms: the present and imperfect of the four
 * families met so far; the first, second and third declensions; hic, ille, iste and the nine words with
 * genitive -īus and dative -ī.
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
    var o = { id: "c9-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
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

  var NSSE = "nōn sōlum… sed etiam", NSSE_G = "not only… but also";

  var QUESTIONS = [
    q(1, [
      w("Hic", "nom", "hic", "this", "this", "nom. sg.", { of: 1 }),
      w("puer", "nom", "puer", "boy", "boy", "nom. sg."),
      w("studium", "acc", "studium", "eagerness, study", "study", "acc. sg."),
      w("amat", "verb", "amō", "love, like", "loves", "3rd sg. pres.", { after: "." })],
      [["this boy", [0, 1]], ["loves", 3], ["study", 2]],
      "This boy loves study.",
      null,
      [["these boys", [0, 1], "number", "<i>Hic puer</i> is one boy, and <i>amat</i> ends in <b>-t</b>. “These boys” would be <i>hī puerī</i>."],
       ["love", 3, "number", "<i>Amat</i> ends in <b>-t</b>: one boy loves. “Love” would be <i>amant</i>, with <b>-nt</b>."],
       ["that boy", [0, 1], "meaning", "<i>Hic</i> points to someone near: “this”. “That boy”, over there, would be <i>ille puer</i>."]],
      ["who-whom", "<i>Hic puer</i> is the subject: this boy does the loving. <i>Studium</i> is what he loves."],
      [{ say: "Look at the verb’s ending: <i>amat</i>. One doer, or more than one?", eliminates: "number" },
       { say: "<i>Hic</i> or <i>ille</i>: is the boy near, or over there?" }],
      "<i>Amat</i>, with <b>-t</b>, goes with one doer, <i>hic puer</i>, “this boy”. <i>Studium</i> is what he loves: study."),

    q(2, [
      w("Illī", "nom", "ille", "that", "those men", "nom. pl."),
      w("puerōs", "acc", "puer", "boy", "the boys", "acc. pl."),
      w("in", null, "in", "in, on; into", "into", "preposition"),
      w("agrum", "acc", "ager", "field", "the field", "acc. sg."),
      w("dūcunt", "verb", "dūcō", "lead", "(they) lead", "3rd pl. pres.", { after: "." })],
      [["those men", 0], ["lead", 4], ["the boys", 1], ["into the field", [2, 3]]],
      "Those men lead the boys into the field.",
      null,
      [["that man", 0, "number", "<i>Dūcunt</i> ends in <b>-nt</b>: more than one. <i>Illī</i> here is “those men”; one man would be <i>ille</i>."],
       ["leads", 4, "number", "<i>Dūcunt</i> ends in <b>-nt</b>: they lead. “Leads” would be <i>dūcit</i>."],
       ["those women", 0, "substantive", "<i>Illī</i> is masculine: those men. Those women would be <i>illae</i>."],
       ["in the field", [2, 3], "preposition", "<i>In</i> with the accusative <i>agrum</i> is “into”. “In the field” would be <i>in agrō</i>."]],
      ["who-whom", "<i>Illī</i> do the leading: those men. <i>Puerōs</i>, with <b>-ōs</b>, are the ones led."],
      [{ say: "Look at the verb’s ending: <i>dūcunt</i>. One doer, or more than one?", eliminates: "number" },
       { say: "<i>In agrum</i>: which case follows <i>in</i>, and what does that mean?" }],
      "<i>Illī</i> stands alone with <i>dūcunt</i>: those men lead. <i>In</i> with the accusative <i>agrum</i> is “into the field”."),

    q(3, [
      w("Dōnum", "acc", "dōnum", "gift, present", "a gift", "acc. sg."),
      w("ūnī", "dat", "ūnus", "one", "one", "dat. sg.", { of: 2 }),
      w("sorōrī", "dat", "soror", "sister", "sister", "dat. sg."),
      w("dant", "verb", "dō", "give", "they give", "3rd pl. pres.", { after: "." })],
      [["they give", 3], ["a gift", 0], ["to one sister", [1, 2]]],
      "They give a gift to one sister.",
      null,
      [["of one sister", [1, 2], "to-whom", "<i>Ūnī</i> ends in <b>-ī</b>: in the singular of the nine words like <i>ūnus</i> that is “to”. “Of one sister” would be <i>ūnīus sorōris</i>."],
       ["you (pl.) give", 3, "person", "<i>Dant</i> ends in <b>-nt</b>: they give. “You (pl.) give” would be <i>datis</i>."]],
      ["who-whom", "The givers are in the verb, <i>dant</i>. <i>Dōnum</i> is what they give, and <i>ūnī sorōrī</i> gets it."],
      [{ say: "Look at the verb’s ending: <i>dant</i>. Who gives?", eliminates: "person" },
       { say: "<i>Ūnī sorōrī</i>: what does <b>-ī</b> mean in a word like <i>ūnus</i>?" }],
      "<i>Dant</i> is “they give”. <i>Ūnī</i>, like <i>sorōrī</i>, is the dative: “to one sister”. <i>Ūnus</i> has <b>-ī</b> for “to” in every gender."),

    q(4, [
      w("Istum", "acc", "iste", "that of yours", "that … of yours", "acc. sg.", { of: 1 }),
      w("librum", "acc", "liber", "book", "book", "acc. sg."),
      w("nimis", null, "nimis", "too much", "too much", "adverb"),
      w("amās", "verb", "amō", "love, like", "you (sg.) love", "2nd sg. pres.", { after: "." })],
      [["you (sg.) love", 3], ["that book of yours", [0, 1]], ["too much", 2]],
      "You (sg.) love that book of yours too much.",
      null,
      [["those books of yours", [0, 1], "noun-number", "<i>Istum librum</i> ends in <b>-um</b>: one book. More would be <i>istōs librōs</i>."],
       ["you (pl.) love", 3, "number", "<i>Amās</i> ends in <b>-s</b>: you (sg.), one person. “You (pl.) love” would be <i>amātis</i>."],
       ["enough", 2, "meaning", "<i>Nimis</i> is more than enough: “too much”. “Enough” would be <i>satis</i>."]],
      ["order", "Say who loves first: <i>amās</i>, “you (sg.) love”. Then what, <i>istum librum</i>, and then how much: <i>nimis</i>."],
      [{ say: "Look at the verb’s ending: <i>amās</i>. Who loves?", eliminates: "number" },
       { say: "<i>Nimis</i> or <i>satis</i>: just right, or more than right?" }],
      "<i>Amās</i> is “you (sg.) love”. <i>Iste</i> points to something near you: <i>istum librum</i>, “that book of yours”. <i>Nimis</i>: too much."),

    q(5, [
      w("Discipulī", "nom", "discipulus", "student, pupil", "the pupils", "nom. pl."),
      w("haec", "acc", "hic", "this", "these things", "acc. pl."),
      w("discēbant", "verb", "discō", "learn", "(they) were learning", "3rd pl. impf.", { after: "." })],
      [["the pupils", 0], ["were learning", 2], ["these things", 1]],
      "The pupils were learning these things.",
      null,
      [["this woman", 1, "substantive", "<i>Haec</i> alone can be “this woman”, but here it gets the action: the neuter plural, “these things”."],
       ["the pupil", 0, "number", "<i>Discēbant</i> ends in <b>-nt</b>: more than one. <i>Discipulī</i> is “the pupils”."],
       ["was learning", 2, "number", "<i>Discēbant</i> ends in <b>-nt</b>: they were learning. One would be <i>discēbat</i>."]],
      ["who-whom", "<i>Discipulī</i> do the learning. <i>Haec</i> is what they learn: these things."],
      [{ say: "Look at the verb’s ending: <i>discēbant</i>. One doer, or more than one?", eliminates: "number" },
       { say: "<i>Haec</i> stands alone, and it is what is learned. Which gender and number?" }],
      "<i>Discēbant</i>, with <b>-ēbā-</b> and <b>-nt</b>: the pupils were learning. <i>Haec</i> alone, the neuter plural object, is “these things”."),

    q(6, [
      w("Aliī", "nom", "alius", "other, another", "some", "nom. pl."),
      w("rosās", "acc", "rosa", "rose", "roses", "acc. pl."),
      w("amant", "verb", "amō", "love, like", "(they) love", "3rd pl. pres.", { after: "," }),
      w("aliī", "nom", "alius", "other, another", "others", "nom. pl."),
      w("carmina", "acc", "carmen", "song, poem", "songs", "acc. pl."),
      w("scrībunt", "verb", "scrībō", "write", "(they) write", "3rd pl. pres.", { after: "." })],
      [["some", 0], ["love", 2], ["roses", 1], ["others", 3], ["write", 5], ["songs", 4]],
      "Some love roses, others write songs.",
      null,
      [["another", 3, "number", "<i>Aliī</i> ends in <b>-ī</b> and <i>scrībunt</i> in <b>-nt</b>: more than one, “others”. One would be <i>alius</i>."],
       ["loves", 2, "number", "<i>Amant</i> ends in <b>-nt</b>: more than one loves. “Loves” would be <i>amat</i>."],
       ["the other", 3, "meaning", "“The other” of two would be <i>alter</i>. <i>Aliī … aliī</i> is “some … others”."]],
      ["order", "<i>Aliī … aliī</i> is “some … others”: the first <i>aliī</i> with <i>amant</i>, the second with <i>scrībunt</i>."],
      [{ say: "Look at the verbs’ endings: <i>amant</i>, <i>scrībunt</i>. One doer each, or more?", eliminates: "number" },
       { say: "<i>Aliī</i> twice, one in each half. What do the two say together?" }],
      "<i>Aliī … aliī</i>: some … others. Each <i>aliī</i> goes with its own verb in <b>-nt</b>: some love roses, others write songs."),

    q(7, [
      w("Nōn", null, "nōn", "not", "not", "adverb"),
      w("cēnō", "verb", "cēnō", "dine", "I dine", "1st sg. pres.", { after: "," }),
      w("morbum", "acc", "morbus", "disease, sickness", "a sickness", "acc. sg."),
      w("enim", null, "enim", "for, in fact", "for", "conjunction"),
      w("habeō", "verb", "habeō", "have, hold", "I have", "1st sg. pres.", { after: "." })],
      [["I do not dine", [0, 1]], ["for", 3], ["I have", 4], ["a sickness", 2]],
      "I do not dine, for I have a sickness.",
      null,
      [["therefore", 3, "meaning", "<i>Enim</i> gives the reason: “for”. “Therefore” would be <i>igitur</i>, which says what follows."],
       ["we have", 4, "number", "<i>Habeō</i> ends in <b>-ō</b>: I have. “We have” would be <i>habēmus</i>."],
       ["sicknesses", 2, "noun-number", "<i>Morbum</i> ends in <b>-um</b>: one sickness. More would be <i>morbōs</i>."]],
      ["order", "<i>Enim</i> stands second in its half, but in English “for” starts it: for I have a sickness."],
      [{ say: "Look at the second verb’s ending: <i>habeō</i>. Who has the sickness?", eliminates: "number" },
       { say: "<i>Enim</i> never comes first. Does it give a reason, or a result?" }],
      "<i>Enim</i>, “for”, gives the reason and is never the first word of its half. <i>Habeō</i>, with <b>-ō</b>, is “I have”."),

    q(8, [
      w("Cicerō", "nom", "Cicerō", "Cicero", "Cicero", "nom. sg."),
      w("fāmam", "acc", "fāma", "fame, reputation", "the fame", "acc. sg."),
      w("tōtīus", "gen", "tōtus", "whole, entire", "whole", "gen. sg.", { of: 3 }),
      w("terrae", "gen", "terra", "earth, land", "of the land", "gen. sg."),
      w("amābat", "verb", "amō", "love, like", "used to love", "3rd sg. impf.", { after: "." })],
      [["Cicero", 0], ["used to love", 4], ["the fame", 1], ["of the whole land", [2, 3]]],
      "Cicero used to love the fame of the whole land.",
      null,
      [["to the whole land", [2, 3], "whose", "<i>Tōtīus</i> ends in <b>-īus</b>: “of”, in every gender. “To the whole land” would be <i>tōtī terrae</i>."],
       ["will love", 4, "tense", "<i>Amābat</i> has <b>-bā-</b>: “used to love”. “Will love” would be <i>amābit</i>, with <b>-bi-</b>."]],
      ["who-whom", "<i>Cicerō</i> does the loving; <i>fāmam</i>, with <b>-am</b>, is what he loves, and <i>tōtīus terrae</i> says whose."],
      [{ say: "Look at the verb: <i>amābat</i>. <b>-bā-</b> or <b>-bi-</b>? Before, or later?", eliminates: "tense" },
       { say: "<i>Tōtīus</i> ends in <b>-īus</b>. Is that “of” or “to”?" }],
      "<i>Amābat</i>, with <b>-bā-</b>, is “used to love”. <i>Tōtīus</i>, with <b>-īus</b>, goes with <i>terrae</i>: of the whole land."),

    q(9, [
      w("Rēgīna", "nom", "rēgīna", "queen", "the queen", "nom. sg."),
      w("alterī", "dat", "alter", "the other (of two)", "other", "dat. sg.", { of: 2 }),
      w("puerō", "dat", "puer", "boy", "to the boy", "dat. sg."),
      w("dōna", "acc", "dōnum", "gift, present", "gifts", "acc. pl."),
      w("dabat", "verb", "dō", "give", "used to give", "3rd sg. impf.", { after: "." })],
      [["the queen", 0], ["used to give", 4], ["gifts", 3], ["to the other boy", [1, 2]]],
      "The queen used to give gifts to the other boy.",
      null,
      [["to another boy", [1, 2], "meaning", "<i>Alter</i> is the other of two. “Another”, one of many, would be <i>alius</i>: <i>aliī puerō</i>."],
       ["of the other boy", [1, 2], "to-whom", "<i>Alterī puerō</i> is “to”: <b>-ī</b> and <b>-ō</b>. “Of the other boy” would be <i>alterīus puerī</i>."],
       ["the queens", 0, "number", "<i>Dabat</i> ends in <b>-t</b>: one giver. <i>Rēgīna</i> is the queen; more would be <i>rēgīnae</i>."]],
      ["who-whom", "<i>Rēgīna</i> does the giving; <i>dōna</i> is what she gives, and <i>alterī puerō</i> gets it."],
      [{ say: "Look at the verb’s ending: <i>dabat</i>. One giver, or more?", eliminates: "number" },
       { say: "<i>Alterī</i>: the other of two, or one of many? And “to” or “of”?" }],
      "<i>Dabat</i>, with <b>-bā-</b> and <b>-t</b>: she used to give. <i>Alterī puerō</i> is the dative: to the other boy (of two)."),

    q(10, [
      w("Nōn", null, NSSE, NSSE_G, "not", "conjunction"),
      w("sōlum", null, NSSE, NSSE_G, "only", "conjunction"),
      w("hunc", "acc", "hic", "this", "this man", "acc. sg."),
      w("sed", null, NSSE, NSSE_G, "but", "conjunction"),
      w("etiam", null, NSSE, NSSE_G, "also", "conjunction"),
      w("illum", "acc", "ille", "that", "that man", "acc. sg."),
      w("laudāmus", "verb", "laudō", "praise", "we praise", "1st pl. pres.", { after: "." })],
      [["we praise", 6], ["not only", [0, 1]], ["this man", 2], ["but also", [3, 4]], ["that man", 5]],
      "We praise not only this man but also that man.",
      null,
      [["this thing", 2, "substantive", "<i>Hunc</i> is masculine: this man. This thing would be the neuter, <i>hoc</i>."],
       ["I praise", 6, "number", "<i>Laudāmus</i> ends in <b>-mus</b>: we praise. “I praise” would be <i>laudō</i>."],
       ["those men", 5, "noun-number", "<i>Illum</i> ends in <b>-um</b>: one, that man. Those men would be <i>illōs</i>."]],
      ["order", "Say who praises first: <i>laudāmus</i>, “we praise”. Then <i>nōn sōlum</i> “not only” this man, <i>sed etiam</i> “but also” that man."],
      [{ say: "Look at the verb’s ending: <i>laudāmus</i>. Who praises?", eliminates: "number" },
       { say: "<i>Hunc</i> and <i>illum</i> stand alone. A person or a thing, and how many?" }],
      "<i>Nōn sōlum … sed etiam</i>: not only … but also. <i>Hunc</i> and <i>illum</i> stand alone: this man, that man."),

    q(11, [
      w("Fīlius", "nom", "fīlius", "son", "the son", "nom. sg."),
      w("illīus", "gen", "ille", "that", "that", "gen. sg.", { of: 2 }),
      w("agricolae", "gen", "agricola", "farmer", "of the farmer", "gen. sg."),
      w("in", null, "in", "in, on", "in", "preposition"),
      w("hōc", "abl", "hic", "this", "this", "abl. sg.", { of: 5 }),
      w("locō", "abl", "locus", "place", "place", "abl. sg."),
      w("manēbat", "verb", "maneō", "remain, stay", "was staying", "3rd sg. impf.", { after: "." })],
      [["the son", 0], ["of that farmer", [1, 2]], ["was staying", 6], ["in this place", [3, 4, 5]]],
      "The son of that farmer was staying in this place.",
      ["In this place the son of that farmer was staying."],
      [["to that farmer", [1, 2], "whose", "<i>Illīus</i> ends in <b>-īus</b>: “of”, in every gender. “To that farmer” would be <i>illī agricolae</i>."],
       ["in that place", [3, 4, 5], "meaning", "<i>Hōc</i> is a form of <i>hic</i>: “this” place, here. “That place” would be <i>illō locō</i>."]],
      ["order", "Start with the subject and whose son he is: <i>Fīlius illīus agricolae</i>. Then <i>manēbat</i>, then where."],
      [{ say: "Look at the verb: <i>manēbat</i>. <b>-bā-</b> says “was …ing”. Who was staying?" },
       { say: "<i>Illīus</i> ends in <b>-īus</b>. Is that “of” or “to”?", eliminates: "whose" }],
      "<i>Illīus</i>, with <b>-īus</b>, is “of that”: of that farmer. <i>In hōc locō</i>, with the ablative, is “in this place”."),

    q(12, [
      w("Sine", null, "sine", "without", "without", "preposition"),
      w("pecūniā", "abl", "pecūnia", "money", "money", "abl. sg."),
      w("ūllum", "acc", "ūllus", "any", "any", "acc. sg.", { of: 3 }),
      w("dōnum", "acc", "dōnum", "gift, present", "gift", "acc. sg."),
      w("dare", "verb", "dō", "give", "give", "infinitive"),
      w("nōn", null, "nōn", "not", "not", "adverb"),
      w("possum", "verb", "possum", "be able, can", "I can", "1st sg. pres.", { after: "." })],
      [["I cannot", [5, 6]], ["give", 4], ["any gift", [2, 3]], ["without money", [0, 1]]],
      "I cannot give any gift without money.",
      ["Without money I cannot give any gift."],
      [["no gift", [2, 3], "meaning", "<i>Ūllum</i> is “any”. “No gift” would be <i>nūllum dōnum</i>; here <i>nōn</i> says the “not”."],
       ["we cannot", [5, 6], "number", "<i>Possum</i> ends in <b>-m</b>: I can. “We cannot” would be <i>nōn possumus</i>."],
       ["with money", [0, 1], "preposition", "<i>Sine</i> means “without”, and it takes the ablative <i>pecūniā</i>."]],
      ["order", "Start with who: <i>nōn possum</i>, “I cannot”. Then <i>dare</i>, then what, <i>ūllum dōnum</i>, and how: without money."],
      [{ say: "Look at the verb: <i>possum</i>. Who can, and is it “can” or “cannot”?", eliminates: "number" },
       { say: "<i>Ūllum</i> or <i>nūllum</i>: “any” or “no”?" }],
      "<i>Nōn possum dare</i>: I cannot give. <i>Ūllum</i> is “any”, and after <i>nōn</i> it says not any gift. <i>Sine pecūniā</i>: without money.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["9t"] = {
    chapter: 9, grade: 7,
    method: [
      { title: "Read the verb", text: "Its ending tells who and how many: -t one, -nt more than one. No noun? A pointing word alone can be the subject: illī, those men." },
      { title: "Find the subject", text: "A pointing word agrees with its noun: hic puer, this boy. Alone it is a person or a thing: hunc this man, haec these things." },
      { title: "Say it in English", text: "Hic this, ille that, iste that of yours. Singular of ille, ūnus, sōlus, tōtus: -īus “of” (illīus), -ī “to” (ūnī). Say it plainly." }
    ],
    wordList: {
      groups: [
        { title: "Older verbs (principal parts)", items: [
          { la: "discō, discere, didicī", en: "to learn" }
        ] }
      ]
    },
    files: [{
      id: "c9-say", n: 7, title: "Say It in English",
      blurb: "Read the Latin and build the English: this, that, and the nine.",
      briefing: [
        { mood: "wave", say: "A sentence in Latin, and English words to build it with. Some of the words are traps. Your class’s “you all” is my “you (pl.)”." },
        { mood: "point", show: "recap", say: "My method: the verb first and its ending, then the subject that matches it, then the rest." },
        { mood: "think", say: "A pointing word goes with its noun: <i>hic puer</i>, this boy. Without a noun it stands for a person or a thing: <i>illī</i>, those men; <i>haec</i>, these things." },
        { mood: "think", say: "Two singular endings to watch in these words: <b>-īus</b> is “of” (<i>illīus</i>, <i>tōtīus</i>) and <b>-ī</b> is “to” (<i>ūnī</i>, <i>alterī</i>), in every gender." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "nom", text: "Alone: hic he, haec she or these things, illī those men, they." },
        { k: "gen", text: "“Of” in every gender: huius; -īus in illīus, tōtīus, alterīus." },
        { k: "dat", text: "“To” in every gender: huic; -ī in illī, ūnī, alterī, nūllī." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
