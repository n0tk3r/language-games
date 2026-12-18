/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 13 (7th grade, Latin IB), add-on "13t" (2.16).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["13t"] and has no other effect. The game loads it with the
 * files of chapter 13 (chapter 13's entry in js/courses.js names it in more) and adds its file after them: the
 * file comes after the chapter's own files.
 *
 * Strings named say / why and the clue texts may contain the inline tags <b>, <i> and <u> only. Everything
 * else is plain text: the file title and blurb, recap items, the method, the tiles, the translation and its
 * other orders (also), a word's g, en and f.
 *
 * Shape: the file has the shape of the files of CD_DATA (see the header of js/data.js). Its questions are of
 * type "sentence" with kind "translate": a short Latin sentence (words) and a tray of English word tiles.
 *   tiles        the right English, tile by tile, in order: { t: text, w: the index (or indexes) in words
 *                of the Latin word it reads }
 *   translation  the tiles as one sentence (a capital, commas, the final mark); also: the same tiles in
 *                another right order
 *   decoys       wrong tiles { t, w, k, say }: each the reading a child gives one word when one point goes
 *                wrong; k is the slip (number, noun-number, whose, to-whom, meaning, preposition, tense),
 *                say is what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in a wrong order (who-whom
 *                or order)
 * Each word has its dictionary meaning g (shown on a tap before the answer, so it never tells a form), its
 * meaning in this sentence en and its form f (both shown after the answer). A describing word has of, the
 * index of its noun in words. sē, sibi and sēcum say "himself", "for herself", "with him": the English fits
 * the subject. suus says "his own"; eius, another's, says "his". ipse says the "-self" word right after the
 * word it stresses: "the consul himself".
 *
 * CD_MORE["13t"] = {
 *   chapter: 13, grade: 7,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c13-say  Say It in English: read the Latin as in the homework and build the English from word tiles;
 *              the reflexive sē, sibi, sēcum (and mihi of the first person), suus beside eius, ipse in three
 *              cases (ipse, ipsum, ipsī), quisque with suus; dīvitiae with a plural verb; ante with the
 *              accusative and alone, per with the accusative, nam, ōlim; alō, dīligō, iungō (iūnxit) and
 *              stō (stetērunt).
 *   ]
 * }
 *
 * Words: chapters 1 to 13 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter; mihi is a form of ego, sē, sibi and sēcum are forms of suī. Forms: the present, imperfect and future,
 * and the perfect of the verbs met so far; the first, second and third declensions.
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
    var o = { id: "c13-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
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
      w("Mihi", "dat", "ego", "I", "for myself", "dat. sg."),
      w("pecūniam", "acc", "pecūnia", "money", "money", "acc. sg."),
      w("servō", "verb", "servō", "save, keep", "I save", "1st sg. pres.", { after: "." })],
      [["I save", 2], ["money", 1], ["for myself", 0]],
      "I save money for myself.",
      null,
      [["we save", 2, "number", "<i>Servō</i> ends in <b>-ō</b>: I, one person. We would be <i>servāmus</i>."],
       ["for himself", 0, "meaning", "“For himself” would be <i>sibi</i>. <i>Mihi</i> is “for me”; beside <i>servō</i>, I, it is “for myself”."]],
      ["order", "Start with the doer in the verb, <i>servō</i>: I save. Then what, then for whom."],
      [{ say: "Look at the verb: <i>servō</i> ends in <b>-ō</b>. I, or we?", eliminates: "number" },
       { say: "<i>Mihi</i> is a form of <i>ego</i>. Whose “self” is it?" }],
      "<i>Servō</i>, with <b>-ō</b>, is “I save”. <i>Mihi</i>, of <i>ego</i>, points back to I: “for myself”."),

    q(2, [
      w("Puellae", "nom", "puella", "girl", "the girls", "nom. pl."),
      w("sē", "acc", "suī", "himself, herself, themselves", "themselves", "acc. pl."),
      w("ōlim", null, "ōlim", "once, long ago", "once", "adverb"),
      w("servāvērunt", "verb", "servō", "save, keep", "(they) saved", "3rd pl. perf.", { after: "." })],
      [["the girls", 0], ["once", 2], ["saved", 3], ["themselves", 1]],
      "The girls once saved themselves.",
      ["Once the girls saved themselves."],
      [["the girl", 0, "number", "That is one girl. <i>Servāvērunt</i> ends in <b>-ērunt</b>: more than one, so <i>Puellae</i> is “the girls”."],
       ["them", 1, "meaning", "“Them”, other girls, would be <i>eās</i>. <i>Sē</i> points back to the subject: themselves."],
       ["recently", 2, "meaning", "<i>Ōlim</i> is “once, long ago”. “Recently” would be <i>nūper</i>."]],
      ["order", "Start with the doer, <i>Puellae</i>, and when: once. Then the verb, then whom: themselves."],
      [{ say: "Look at the verb: <i>servāvērunt</i> ends in <b>-ērunt</b>. One girl, or more?", eliminates: "number" },
       { say: "<i>Sē</i> points back to the subject. Themselves, or other people?" }],
      "<i>Servāvērunt</i>, with <b>-ērunt</b>: they saved. <i>Sē</i> is the girls themselves; <i>ōlim</i> is “once”."),

    q(3, [
      w("Poēta", "nom", "poēta", "poet", "the poet", "nom. sg."),
      w("librum", "acc", "liber", "book", "book", "acc. sg."),
      w("suum", "acc", "suus", "his own, her own", "his own", "acc. sg.", { of: 1 }),
      w("sēcum", "abl", "suī", "himself, herself, themselves", "with him", "abl. sg."),
      w("habet", "verb", "habeō", "have", "has", "3rd sg. pres.", { after: "." })],
      [["the poet", 0], ["has", 4], ["his own book", [2, 1]], ["with him", 3]],
      "The poet has his own book with him.",
      null,
      [["his book", [2, 1], "whose", "<i>Suum</i> is “his own”: the poet’s own book. Another man’s book would be <i>librum eius</i>."],
       ["to him", 3, "preposition", "<i>Sēcum</i> is <i>sē</i> with <i>cum</i> on the end: with him. “To him (himself)” would be <i>sibi</i>."],
       ["the poets", 0, "number", "<i>Poēta</i> and <i>habet</i> are one. More would be <i>poētae habent</i>."]],
      ["order", "Start with the subject, <i>poēta</i>, then the verb, then what he has, then with whom."],
      [{ say: "Look at the verb: <i>habet</i>, one doer. And <i>sēcum</i> ends in <b>-cum</b>: with, or to?" },
       { say: "<i>Suum</i> points back to the subject: the poet’s own book, or another man’s?", eliminates: "whose" }],
      "<i>Suum</i> is the poet’s own: his own book. <i>Sēcum</i> is <i>sē</i> with <i>cum</i> on the end: with him."),

    q(4, [
      w("Rēgīna", "nom", "rēgīna", "queen", "the queen", "nom. sg."),
      w("sibi", "dat", "suī", "himself, herself, themselves", "for herself", "dat. sg."),
      w("carmen", "acc", "carmen", "song, poem", "a song", "acc. sg."),
      w("scrībēbat", "verb", "scrībō", "write", "was writing", "3rd sg. impf.", { after: "." })],
      [["the queen", 0], ["was writing", 3], ["a song", 2], ["for herself", 1]],
      "The queen was writing a song for herself.",
      null,
      [["for her", 1, "meaning", "“For her”, another woman, would be <i>eī</i>. <i>Sibi</i> points back to the queen: for herself."],
       ["songs", 2, "noun-number", "<i>Carmen</i> is one song. More than one would be <i>carmina</i>."],
       ["the queens", 0, "number", "<i>Rēgīna</i> and <i>scrībēbat</i> are one. More would be <i>rēgīnae scrībēbant</i>."]],
      ["order", "Start with the subject, <i>rēgīna</i>, then the verb, then what, then for whom."],
      [{ say: "Look at the verb: <i>scrībēbat</i>, one doer, the queen. And <i>carmen</i>: one song, or more?" },
       { say: "<i>Sibi</i> points back to the subject. For herself, or for another woman?", eliminates: "meaning" }],
      "<i>Sibi</i> is the dative of <i>suī</i>: for herself, the queen. <i>Scrībēbat</i>, with <b>-ēba-</b>, is “was writing”."),

    q(5, [
      w("Rēx", "nom", "rēx", "king", "the king", "nom. sg."),
      w("fīlium", "acc", "fīlius", "son", "son", "acc. sg."),
      w("eius", "gen", "is", "he, she, it", "his", "gen. sg."),
      w("dīligēbat", "verb", "dīligō", "esteem, love", "used to esteem", "3rd sg. impf.", { after: "." })],
      [["the king", 0], ["used to esteem", 3], ["his", 2], ["son", 1]],
      "The king used to esteem his son.",
      null,
      [["his own", 2, "whose", "“His own” would be <i>suum</i>. <i>Eius</i> is “his”, another man’s: not the king’s own son."],
       ["their", 2, "number", "<i>Eius</i> is one owner: his. “Their” would be <i>eōrum</i>."],
       ["the kings", 0, "number", "<i>Rēx</i> and <i>dīligēbat</i> are one. More would be <i>rēgēs dīligēbant</i>."]],
      ["order", "Start with the subject, <i>rēx</i>, then the verb. Then whose son: his son."],
      [{ say: "Look at the verb: <i>dīligēbat</i>, one doer, the king. Is the son his own?", eliminates: "whose" },
       { say: "<i>Eius</i>: one owner, or more?" }],
      "<i>Eius</i> is “his”, another man’s; the king’s own son would be <i>fīlium suum</i>. <i>Dīligēbat</i>: used to esteem."),

    q(6, [
      w("Dīvitiae", "nom", "dīvitiae", "riches, wealth", "riches", "nom. pl."),
      w("virtūtem", "acc", "virtūs", "courage, virtue", "courage", "acc. sg."),
      w("nōn", null, "nōn", "not", "not", "adverb"),
      w("alunt", "verb", "alō", "nourish, support", "(they) nourish", "3rd pl. pres.", { after: "." })],
      [["riches", 0], ["do not nourish", [2, 3]], ["courage", 1]],
      "Riches do not nourish courage.",
      null,
      [["does not nourish", [2, 3], "number", "<i>Alunt</i> ends in <b>-nt</b>: plural, as <i>dīvitiae</i> is. “Does not nourish” would be <i>nōn alit</i>."],
       ["will not nourish", [2, 3], "tense", "<i>Alunt</i>, with <b>-unt</b>, is now: do not nourish. “Will not nourish” is <i>nōn alent</i>, with <b>-e-</b>, like <i>agent</i>."]],
      ["who-whom", "<i>Dīvitiae</i>, riches, do the nourishing; <i>virtūtem</i>, with <b>-em</b>, is what is nourished."],
      [{ say: "Look at the verb: <i>alunt</i> ends in <b>-nt</b>. One, or more?", eliminates: "number" },
       { say: "<i>Alunt</i>, with <b>-unt</b>: now, or later? <i>Alō</i> goes like <i>agō</i>." }],
      "<i>Dīvitiae</i> has only plural forms, so its verb is plural: <i>alunt</i>, do not nourish."),

    q(7, [
      w("Poēta", "nom", "poēta", "poet", "the poet", "nom. sg."),
      w("verba", "acc", "verbum", "word", "words", "acc. pl."),
      w("sua", "acc", "suus", "his own, her own", "his own", "acc. pl.", { of: 1 }),
      w("iūnxit", "verb", "iungō", "join", "joined", "3rd sg. perf.", { after: "." })],
      [["the poet", 0], ["joined", 3], ["his own words", [2, 1]]],
      "The poet joined his own words.",
      null,
      [["his words", [2, 1], "whose", "<i>Sua</i> is “his own”: the poet’s own words. Another man’s words would be <i>verba eius</i>."],
       ["joins", 3, "tense", "The stem <b>iūnx-</b>, from <i>iūnxī</i>, says done: joined. “Joins” would be <i>iungit</i>."]],
      ["order", "Start with the subject, <i>poēta</i>, then the verb, then what he joined."],
      [{ say: "Look at the verb: <i>iūnxit</i>, from <i>iūnxī</i>. When?", eliminates: "tense" },
       { say: "<i>Sua</i> points back to the subject: the poet’s own words, or another man’s?" }],
      "<i>Iūnxit</i> is <i>iūnx-</i>, from <i>iūnxī</i>: joined. <i>Sua</i> agrees with <i>verba</i>: his own words."),

    q(8, [
      w("Cōnsul", "nom", "cōnsul", "consul", "the consul", "nom. sg."),
      w("ipse", "nom", "ipse", "himself, herself, itself", "himself", "nom. sg.", { of: 0 }),
      w("sē", "acc", "suī", "himself, herself, themselves", "himself", "acc. sg."),
      w("culpābat", "verb", "culpō", "blame", "used to blame", "3rd sg. impf.", { after: "." })],
      [["the consul himself", [0, 1]], ["used to blame", 3], ["himself", 2]],
      "The consul himself used to blame himself.",
      null,
      [["him", 2, "meaning", "“Him”, another man, would be <i>eum</i>. <i>Sē</i> points back to the consul: himself."],
       ["the same consul", [0, 1], "meaning", "“The same” would be <i>īdem</i>. <i>Ipse</i> stresses the consul: the consul himself."],
       ["the consuls themselves", [0, 1], "number", "<i>Cōnsul ipse</i> and <i>culpābat</i> are one. More would be <i>cōnsulēs ipsī</i>."]],
      ["order", "Start with the subject, <i>cōnsul ipse</i>, then the verb, then whom: himself."],
      [{ say: "Look at the verb: <i>culpābat</i>, one doer. One consul, or more?", eliminates: "number" },
       { say: "<i>Sē</i> points back to the subject: himself, or another man? <i>Ipse</i> stresses." }],
      "<i>Ipse</i> stresses the consul: the consul himself. <i>Sē</i>, the object, points back to him: used to blame himself."),

    q(9, [
      w("Maneō", "verb", "maneō", "remain, stay", "I remain", "1st sg. pres.", { after: "," }),
      w("nam", null, "nam", "for", "for", "conjunction"),
      w("ante", null, "ante", "before, previously", "before", "adverb"),
      w("vēnistī", "verb", "veniō", "come", "you (sg.) came", "2nd sg. perf.", { after: "." })],
      [["I remain", 0], ["for", 1], ["you (sg.) came", 3], ["before", 2]],
      "I remain, for you (sg.) came before.",
      null,
      [["if", 1, "meaning", "<i>Nam</i> is “for”: it gives the reason. “If” would be <i>sī</i>."],
       ["you (sg.) come", 3, "tense", "The stem <b>vēn-</b>, with a long ē, says done: came. “You (sg.) come” would be <i>venīs</i>."],
       ["we remain", 0, "number", "<i>Maneō</i> ends in <b>-ō</b>: I, one person. We would be <i>manēmus</i>."]],
      ["order", "Say <i>maneō</i> first, then <i>nam</i>, for, and the reason: you (sg.) came before."],
      [{ say: "Look at the verb: <i>vēnistī</i> has a long ē. Now, or done?", eliminates: "tense" },
       { say: "<i>Nam</i> starts the second half. Does it give a reason?" }],
      "<i>Nam</i>, “for”, gives the reason. <i>Ante</i> alone is “before”; <i>vēnistī</i>, with <b>vēn-</b>, is came."),

    q(10, [
      w("Quisque", "nom", "quisque", "each one, each person", "each one", "nom. sg."),
      w("per", null, "per", "through", "through", "preposition"),
      w("agrōs", "acc", "ager", "field", "fields", "acc. pl."),
      w("suōs", "acc", "suus", "his own, her own", "his own", "acc. pl.", { of: 2 }),
      w("errat", "verb", "errō", "wander", "wanders", "3rd sg. pres.", { after: "." })],
      [["each one", 0], ["wanders", 4], ["through his own fields", [1, 3, 2]]],
      "Each one wanders through his own fields.",
      null,
      [["each thing", 0, "meaning", "“Each thing” would be <i>quidque</i>. <i>Quisque</i> is a person: each one."],
       ["in his own fields", [1, 3, 2], "preposition", "<i>Per</i> with the accusative is “through”. “In” would be <i>in agrīs</i>."],
       ["through his fields", [1, 3, 2], "whose", "<i>Suōs</i> is “his own”: each one’s own fields. Another’s would be <i>eius</i>."]],
      ["order", "Start with the subject, <i>quisque</i>, then the verb, then where: through his own fields."],
      [{ say: "Look at the verb: <i>errat</i>, one doer, <i>quisque</i>. A person, or a thing?", eliminates: "meaning" },
       { say: "<i>Per</i> takes the accusative. What does it mean? And whose fields?" }],
      "<i>Quisque</i> is each one; <i>suōs</i> points back to him: his own fields. <i>Per agrōs</i>: through the fields."),

    q(11, [
      w("Discipulī", "nom", "discipulus", "pupil, student", "the pupils", "nom. pl."),
      w("ante", null, "ante", "before, in front of", "in front of", "preposition"),
      w("magistrum", "acc", "magister", "teacher", "the teacher", "acc. sg."),
      w("ipsum", "acc", "ipse", "himself, herself, itself", "himself", "acc. sg.", { of: 2 }),
      w("stetērunt", "verb", "stō", "stand", "(they) stood", "3rd pl. perf.", { after: "." })],
      [["the pupils", 0], ["stood", 4], ["in front of", 1], ["the teacher himself", [2, 3]]],
      "The pupils stood in front of the teacher himself.",
      null,
      [["the same teacher", [2, 3], "meaning", "“The same” would be <i>eundem</i>. <i>Ipsum</i> stresses the teacher: the teacher himself."],
       ["stand", 4, "tense", "The stem <b>stet-</b>, from <i>stetī</i>, says done: stood. “Stand” would be <i>stant</i>."],
       ["the pupil", 0, "number", "That is one pupil. <i>Stetērunt</i> ends in <b>-ērunt</b>: more than one."]],
      ["order", "Start with the subject, <i>discipulī</i>, then the verb, then where they stood."],
      [{ say: "Look at the verb: <i>stetērunt</i>, from <i>stetī</i>. When?", eliminates: "tense" },
       { say: "<i>Ipsum</i> stresses its word. The same teacher, or the teacher himself?" }],
      "<i>Stetērunt</i> is <i>stet-</i>, from <i>stetī</i>: they stood. <i>Ante magistrum ipsum</i>: in front of the teacher himself."),

    q(12, [
      w("Puella", "nom", "puella", "girl", "the girl", "nom. sg."),
      w("medicō", "dat", "medicus", "doctor", "to the doctor", "dat. sg."),
      w("ipsī", "dat", "ipse", "himself, herself, itself", "himself", "dat. sg.", { of: 1 }),
      w("rosam", "acc", "rosa", "rose", "a rose", "acc. sg."),
      w("dedit", "verb", "dō", "give", "gave", "3rd sg. perf.", { after: "." })],
      [["the girl", 0], ["gave", 4], ["a rose", 3], ["to the doctor himself", [1, 2]]],
      "The girl gave a rose to the doctor himself.",
      null,
      [["of the doctor himself", [1, 2], "to-whom", "<i>Medicō ipsī</i> is “to the doctor himself”: <b>-ō</b> and <b>-ī</b>. “Of” would be <i>medicī ipsīus</i>."],
       ["roses", 3, "noun-number", "<i>Rosam</i> ends in <b>-am</b>: one rose. More than one would be <i>rosās</i>."]],
      ["order", "Start with the giver, <i>puella</i>, then the verb and what she gave. Then to whom."],
      [{ say: "Look at the verb: <i>dedit</i>, she gave. To whom: of the doctor, or to the doctor?", eliminates: "to-whom" },
       { say: "<i>Rosam</i> ends in <b>-am</b>: one rose, or more?" }],
      "<i>Medicō ipsī</i> is the dative: to the doctor himself. <i>Ipsī</i> is the dative singular of <i>ipse</i> in every gender.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["13t"] = {
    chapter: 13, grade: 7,
    method: [
      { title: "Read the verb", text: "Its ending tells who: servō I, habet he, she or it, alunt they. sē and suus point back to that subject." },
      { title: "Find whose", text: "suus is the subject’s own (his, her, their own); eius is another’s. ipse stresses its word: the king himself." },
      { title: "Say it in English", text: "sē is himself, herself or themselves, as the subject is; sēcum, with him, her or them. ante, before; per, through." }
    ],
    files: [{
      id: "c13-say", n: 9, title: "Say It in English",
      blurb: "Read the Latin and build the English: himself, his own, the king himself.",
      briefing: [
        { mood: "wave", say: "A sentence in Latin, and English words to build it with. Some of the words are traps. Your class’s “you all” is my “you (pl.)”." },
        { mood: "point", show: "recap", say: "My method: the verb first, to find the subject, then the words that point back to it." },
        { mood: "think", say: "Chapter 13 brings <i>sē</i>: it points back to the subject. <i>Rēx sē laudat</i> is “the king praises himself”; <i>eum</i> would be another man." },
        { mood: "think", say: "<i>Suus</i> is the subject’s own: “his own”, “her own”; <i>eius</i> is another’s. <i>Ipse</i> only stresses: <i>rēx ipse</i>, the king himself." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "acc", text: "sē, sibi, sēcum point back to the subject: himself, for herself, with him." },
        { k: "gen", text: "suus, the subject’s own; eius, another’s (his, her)." },
        { k: "nom", text: "ipse stresses its word: the consul himself, the teacher himself." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
