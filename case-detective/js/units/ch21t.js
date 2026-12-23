/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 21 (8th grade, Latin II), add-on "21t" (2.24).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["21t"] and has no other effect. The game loads it with the
 * files of chapter 21 (chapter 21's entry in js/courses.js names it in more) and adds its file after them: the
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
 *   translation  the tiles as one sentence (a capital, the final mark); also: the same tiles in another
 *                right order
 *   decoys       wrong tiles { t, w, k, say }: each the reading a child gives one word when one point goes
 *                wrong; k is the slip (number, noun-number, tense, voice, preposition, meaning), say is
 *                what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in a wrong order
 * Each word has its dictionary meaning g (shown on a tap before the answer, so it never tells a form), its
 * meaning in this sentence en and its form f (both shown after the answer). A describing word has of, the
 * index of its noun in words, beside a form of sum too (its job is "nom"). The perfect passive is ONE verb of TWO
 * words: each carries pv, the index of the other, and both carry the pair's f and en.
 *
 * CD_MORE["21t"] = {
 *   chapter: 21, grade: 8,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c21-say  Say It in English: read the Latin as in the homework and build the English from word tiles;
 *              the passive of the third, fourth and -iō conjugations in the present, imperfect and future,
 *              the infinitive in -ī with potest; continētur, a present in -ētur; the perfect passive beside
 *              it; the agent with ā and ab; causā after a genitive; iubeō with a person and an infinitive;
 *              casa, fenestra, fīnis, nāvis, vīcīna, asper, atque, iterum, contineō, labōrō, rapiō.
 *   ]
 * }
 *
 * Words: chapters 1 to 21 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter. Forms: the tenses met so far, active and passive.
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
    var o = { id: "c21-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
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
  /** ā / ab beside a passive verb and a person: the agent */
  var AB = function (form) { return w(form || "ā", null, "ā / ab", "from, away from; by", "by", "preposition"); };

  var QUESTIONS = [
    q(1, [
      w("Carmen", "nom", "carmen", "song, poem", "the song", "nom. sg."),
      w("per", null, "per", "through", "through", "preposition"),
      w("fenestram", "acc", "fenestra", "window", "the window", "acc. sg."),
      w("audiēbātur", "verb", "audiō", "hear, listen to", "used to be heard", "3rd sg. impf. passive", { after: "." })],
      [["the song", 0], ["used to be heard", 3], ["through the window", [1, 2]]],
      "The song used to be heard through the window.",
      ["Through the window the song used to be heard."],
      [["used to hear", 3, "voice", "<i>Audiēbātur</i> is passive: the song was the thing heard. “Used to hear”: <i>audiēbat</i>."],
       ["is heard", 3, "tense", "<i>Audiēbātur</i> has <i>-iēbā-</i>: used to be heard. “Is heard” is <i>audītur</i>."],
       ["through the windows", [1, 2], "noun-number", "<i>Fenestram</i> ends in <b>-am</b>: one window. More: <i>per fenestrās</i>."]],
      ["order", "Start with the subject, <i>carmen</i>, then the verb <i>audiēbātur</i>. Then through what."],
      [{ say: "Look at the verb <i>audiēbātur</i>: did the song hear, or was it heard?", eliminates: "voice" },
       { say: "<i>-iēbā-</i>: now, or going on in the past? And <i>fenestram</i>: one, or more?" }],
      "<i>Audiēbātur</i>, with <i>-iēbā-</i> and <b>-tur</b>, is the imperfect passive of a fourth conjugation verb: used to be heard. <i>Per</i> takes the accusative."),

    q(2, [
      w("Rosae", "nom", "rosa", "rose", "the roses", "nom. pl."),
      AB("ā"),
      w("puerō", "abl", "puer", "boy", "the boy", "abl. sg."),
      w("rapiuntur", "verb", "rapiō", "seize, snatch, carry away", "(they) are snatched", "3rd pl. pres. passive", { after: "." })],
      [["the roses", 0], ["are snatched", 3], ["by the boy", [1, 2]]],
      "The roses are snatched by the boy.",
      null,
      [["snatch", 3, "voice", "<i>Rapiuntur</i> is passive: the roses are the things snatched. “Snatch” is <i>rapiunt</i>."],
       ["used to be snatched", 3, "tense", "<i>Rapiuntur</i> has no <i>-ēba-</i>: now, are snatched. “Used to be snatched”: <i>rapiēbantur</i>."],
       ["by the boys", [1, 2], "noun-number", "<i>Puerō</i>, dative or ablative, is one boy. By the boys: <i>ā puerīs</i>."]],
      ["order", "Start with the subject, <i>rosae</i>, then the verb <i>rapiuntur</i>. Then by whom."],
      [{ say: "Look at the verb <i>rapiuntur</i>: do the roses snatch, or are they snatched?", eliminates: "voice" },
       { say: "<i>Ā puerō</i>: by one boy, or by more?" }],
      "<i>Rapiuntur</i>, from <i>rapiō</i>, keeps its <i>-i-</i> before <b>-untur</b>: they are snatched. <i>Ā puerō</i>, a person beside a passive verb, is the agent."),

    q(3, [
      AB("Ā"),
      w("frātribus", "abl", "frāter", "brother", "the brothers", "abl. pl."),
      w("dūceris", "verb", "dūcō", "lead", "you (sg.) are led", "2nd sg. pres. passive", { after: "." })],
      [["you (sg.) are led", 2], ["by the brothers", [0, 1]]],
      "You (sg.) are led by the brothers.",
      null,
      [["you (sg.) lead", 2, "voice", "<i>Dūceris</i> is passive: you are the one led. “You (sg.) lead” is <i>dūcis</i>."],
       ["you (pl.) are led", 2, "number", "<i>Dūceris</i>, with <b>-ris</b>, is for one of you. For more: <i>dūciminī</i>."],
       ["with the brothers", [0, 1], "preposition", "<i>Ā</i> and persons beside a passive verb: the agent, “by”. With them: <i>cum frātribus</i>."]],
      ["order", "Start with the verb <i>dūceris</i>: you are led. Then by whom."],
      [{ say: "Look at the verb <i>dūceris</i>: do you lead, or are you led?", eliminates: "voice" },
       { say: "<i>Ā frātribus</i> beside a passive verb: by them, or with them?" }],
      "<i>Dūceris</i>, with a short <i>-e-</i> and <b>-ris</b>, is the present passive: you (sg.) are led. <i>Ā frātribus</i>, persons, is the agent: by the brothers."),

    q(4, [
      w("Nāvis", "nom", "nāvis", "ship, boat", "the ship", "nom. sg."),
      AB("ā"),
      w("nautīs", "abl", "nauta", "sailor", "the sailors", "abl. pl."),
      w("trahēbātur", "verb", "trahō", "draw, drag", "was being dragged", "3rd sg. impf. passive", { after: "." })],
      [["the ship", 0], ["was being dragged", 3], ["by the sailors", [1, 2]]],
      "The ship was being dragged by the sailors.",
      null,
      [["was dragging", 3, "voice", "<i>Trahēbātur</i> is passive: the ship was the thing dragged. “Was dragging” is <i>trahēbat</i>."],
       ["is dragged", 3, "tense", "<i>Trahēbātur</i> has <i>-ēbā-</i>: was being dragged. “Is dragged” is <i>trahitur</i>."],
       ["the ships", 0, "number", "<i>Nāvis</i> and <i>trahēbātur</i> are one. More: <i>nāvēs trahēbantur</i>."]],
      ["order", "Start with the subject, <i>nāvis</i>, then the verb <i>trahēbātur</i>. Then by whom."],
      [{ say: "Look at the verb <i>trahēbātur</i>: did the ship drag, or was it dragged?", eliminates: "voice" },
       { say: "<i>-ēbā-</i> before the ending: now, or going on in the past?" }],
      "<i>Trahēbātur</i>, with <i>-ēbā-</i> and <b>-tur</b>, is the imperfect passive: was being dragged. <i>Ā nautīs</i> is the agent: by the sailors."),

    q(5, [
      w("Crās", null, "crās", "tomorrow", "tomorrow", "adverb"),
      w("in", null, "in", "into, toward; against", "into", "preposition"),
      w("Graeciam", "acc", "Graecia", "Greece", "Greece", "acc. sg."),
      w("mittēmur", "verb", "mittō", "send", "we will be sent", "1st pl. fut. passive", { after: "." })],
      [["tomorrow", 0], ["we will be sent", 3], ["into Greece", [1, 2]]],
      "Tomorrow we will be sent into Greece.",
      ["We will be sent into Greece tomorrow.", "We will be sent tomorrow into Greece."],
      [["we are sent", 3, "tense", "<i>Mittēmur</i> has a long <i>-ē-</i>: later, we will be sent. “We are sent” is <i>mittimur</i>."],
       ["we will send", 3, "voice", "<i>Mittēmur</i> is passive: we are the ones sent. “We will send” is <i>mittēmus</i>."],
       ["in Greece", [1, 2], "preposition", "<i>Graeciam</i> is the accusative: after <i>in</i>, into. “In Greece” is <i>in Graeciā</i>."]],
      ["order", "Start or end with <i>crās</i>, tomorrow. The verb comes before “into Greece”."],
      [{ say: "Look at the verb <i>mittēmur</i>: <i>-ē-</i> before the ending. Now, or later?", eliminates: "tense" },
       { say: "Do we send, or are we sent? And <i>in Graeciam</i>: in, or into?" }],
      "<i>Mittēmur</i>, with a long <i>-ē-</i> and <b>-mur</b>, is the future passive of a third conjugation verb: we will be sent. No <i>-bi-</i> here."),

    q(6, [
      w("Fīnis", "nom", "fīnis", "end, boundary, limit; purpose", "the end", "nom. sg."),
      w("librī", "gen", "liber", "book", "of the book", "gen. sg."),
      w("iterum", null, "iterum", "again, a second time", "again", "adverb"),
      w("legētur", "verb", "legō", "read", "will be read", "3rd sg. fut. passive", { after: "." })],
      [["the end", 0], ["of the book", 1], ["will be read", 3], ["again", 2]],
      "The end of the book will be read again.",
      ["Again the end of the book will be read."],
      [["is being read", 3, "tense", "<i>Legētur</i> has a long <i>-ē-</i>: later, will be read. “Is being read” is <i>legitur</i>."],
       ["will read", 3, "voice", "<i>Legētur</i> is passive: the end is the thing read. “Will read” is <i>leget</i>."],
       ["of the books", 1, "noun-number", "<i>Librī</i> beside <i>fīnis</i> is the genitive singular: of the book. Of the books: <i>librōrum</i>."]],
      ["order", "Start with the subject, <i>fīnis</i>, then of what: <i>librī</i>. Then the verb and <i>iterum</i>."],
      [{ say: "Look at the verb <i>legētur</i>, a third conjugation verb. Now, or later?", eliminates: "tense" },
       { say: "<i>Librī</i> beside <i>fīnis</i>: of one book, or of more?" }],
      "<i>Legō, legere</i> is third: its long <i>-ē-</i> is the future. <i>Legētur</i>: it will be read. <i>Iterum</i> is “again”, and <i>librī</i> says the end of what."),

    q(7, [
      w("Via", "nom", "via", "way, road, street", "the road", "nom. sg."),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres."),
      w("longa", "nom", "longus", "long", "long", "nom. sg.", { of: 0 }),
      w("atque", null, "atque", "and also, and even", "and also", "conjunction"),
      w("aspera", "nom", "asper", "rough, harsh", "rough", "nom. sg.", { of: 0, after: "." })],
      [["the road", 0], ["is", 1], ["long and also rough", [2, 3, 4]]],
      "The road is long and also rough.",
      null,
      [["long but rough", [2, 3, 4], "meaning", "<i>Atque</i> adds one thing to another: “and also”. “But” would be <i>sed</i>."],
       ["was", 1, "tense", "<i>Est</i> is now: is. “Was” would be <i>erat</i> or <i>fuit</i>."],
       ["the roads", 0, "number", "<i>Via</i> and <i>est</i> are one. More: <i>viae sunt longae</i>."]],
      ["order", "Start with the subject, <i>via</i>, then <i>est</i>. Then what the road is like."],
      [{ say: "Look at the verb <i>est</i>: one road, or more?", eliminates: "number" },
       { say: "<i>Atque</i> between <i>longa</i> and <i>aspera</i>: “and also”, or “but”?" }],
      "<i>Atque</i> joins two words as <i>et</i> does, with more weight: “and also”. <i>Aspera</i>, from <i>asper</i>, keeps its <i>e</i>: it describes <i>via</i>."),

    q(8, [
      w("Pecūnia", "nom", "pecūnia", "money", "the money", "nom. sg."),
      w("in", null, "in", "in, on", "in", "preposition"),
      w("casā", "abl", "casa", "house, cottage, hut", "the cottage", "abl. sg."),
      w("continētur", "verb", "contineō", "hold together, contain, keep", "is kept", "3rd sg. pres. passive", { after: "." })],
      [["the money", 0], ["is kept", 3], ["in the cottage", [1, 2]]],
      "The money is kept in the cottage.",
      ["In the cottage the money is kept."],
      [["will be kept", 3, "tense", "<i>Contineō, continēre</i> is second: its <i>-ētur</i> is now. “Will be kept” is <i>continēbitur</i>."],
       ["keeps", 3, "voice", "<i>Continētur</i> is passive: the money is the thing kept. “Keeps” is <i>continet</i>."],
       ["into the cottage", [1, 2], "preposition", "<i>Casā</i>, with a long <b>-ā</b>, is the ablative: in. “Into the cottage” is <i>in casam</i>."]],
      ["order", "Start with the subject, <i>pecūnia</i>, then the verb <i>continētur</i>. Then where."],
      [{ say: "<i>Continētur</i>, from <i>contineō, continēre</i>: is its <i>-ētur</i> now, or later?", eliminates: "tense" },
       { say: "<i>In casā</i>: in the cottage, or into it?" }],
      "<i>Contineō, continēre</i> is second: the <i>-ē-</i> is its own, so <i>continētur</i> is now, “is kept”. In the third, <i>-ētur</i> is later: <i>mittētur</i>."),

    q(9, [
      w("Dōnum", "nom", "dōnum", "gift, present", "the gift", "nom. sg."),
      w("patrī", "dat", "pater", "father", "to the father", "dat. sg."),
      w("mittī", "verb", "mittō", "send", "be sent", "passive infinitive"),
      w("potest", "verb", "possum", "be able, can", "can", "3rd sg. pres.", { after: "." })],
      [["the gift", 0], ["can", 3], ["be sent", 2], ["to the father", 1]],
      "The gift can be sent to the father.",
      null,
      [["send", 2, "voice", "<i>Mittī</i> has no <i>-r-</i>: the passive infinitive, “be sent”. “Send” would be <i>mittere</i>."],
       ["could", 3, "tense", "<i>Potest</i> is now: can. “Could” would be <i>poterat</i>."],
       ["by the father", 1, "preposition", "<i>Patrī</i> is the dative: to the father. By the father: <i>ā patre</i>."]],
      ["order", "Start with the subject, <i>dōnum</i>, then “can” and its infinitive. Then to whom."],
      [{ say: "<i>Mittī</i>, with no <i>-r-</i>: to send, or to be sent?", eliminates: "voice" },
       { say: "<i>Patrī</i>: to the father, or by him?" }],
      "<i>Mittī</i>, from <i>mittere</i>, is the passive infinitive of the third conjugation: just <b>-ī</b>, with no <i>-r-</i>. With <i>potest</i>: can be sent."),

    q(10, [
      w("Magister", "nom", "magister", "teacher", "the teacher", "nom. sg."),
      w("puellās", "acc", "puella", "girl", "the girls", "acc. pl."),
      w("scrībere", "verb", "scrībō", "write", "to write", "infinitive"),
      w("iubēbat", "verb", "iubeō", "order, command", "used to order", "3rd sg. impf.", { after: "." })],
      [["the teacher", 0], ["used to order", 3], ["the girls", 1], ["to write", 2]],
      "The teacher used to order the girls to write.",
      null,
      [["orders", 3, "tense", "<i>Iubēbat</i> has <i>-ba-</i>: used to order. “Orders” would be <i>iubet</i>."],
       ["the girl", 1, "noun-number", "<i>Puellās</i> ends in <b>-ās</b>: more than one girl. One: <i>puellam</i>."],
       ["to be written", 2, "voice", "<i>Scrībere</i> is active: to write. “To be written” would be <i>scrībī</i>."]],
      ["order", "Start with the subject, <i>magister</i>, then <i>iubēbat</i>. Then whom, and what to do."],
      [{ say: "Look at the verb <i>iubēbat</i>: now, or going on in the past?", eliminates: "tense" },
       { say: "<i>Scrībere</i>, with <i>-re</i>: to write, or to be written?" }],
      "<i>Iubeō</i> takes the person in the accusative, <i>puellās</i>, and what to do in the infinitive, <i>scrībere</i>, as English does."),

    q(11, [
      w("Vīcīna", "nom", "vīcīna", "neighbor", "the neighbor", "nom. sg."),
      w("pācis", "gen", "pāx", "peace", "of peace", "gen. sg."),
      w("causā", "abl", "causa", "cause, reason; case, situation", "for the sake", "abl. sg."),
      w("labōrat", "verb", "labōrō", "work, labor", "works", "3rd sg. pres.", { after: "." })],
      [["the neighbor", 0], ["works", 3], ["for the sake of peace", [2, 1]]],
      "The neighbor works for the sake of peace.",
      ["For the sake of peace the neighbor works."],
      [["the cause of peace", [2, 1], "meaning", "<i>Causā</i> after a genitive is “for the sake of”. “The cause of peace” is <i>causa pācis</i>."],
       ["worked", 3, "tense", "<i>Labōrat</i> is now: works. “Worked” would be <i>labōrāvit</i>."],
       ["the neighbors", 0, "number", "<i>Vīcīna</i> and <i>labōrat</i> are one. More: <i>vīcīnae labōrant</i>."]],
      ["order", "Start with the subject, <i>vīcīna</i>, then the verb. Then for the sake of what."],
      [{ say: "Look at the verb <i>labōrat</i>: one who works, or more?", eliminates: "number" },
       { say: "<i>Causā</i> after a genitive: “the cause of”, or “for the sake of”?" }],
      "<i>Causā</i>, the ablative of <i>causa</i>, says “for the sake”; the genitive before it says of what: <i>pācis</i>, of peace."),

    q(12, [
      w("Verba", "nom", "verbum", "word", "words", "nom. pl."),
      w("tua", "nom", "tuus", "your", "your (sg.)", "nom. pl.", { of: 0 }),
      AB("ab"),
      w("omnibus", "abl", "omnis", "every, all", "everyone", "abl. pl."),
      w("audīta", "verb", "audiō", "hear, listen to", "(they) were heard", "3rd pl. perf. passive", { pv: 5 }),
      w("sunt", "verb", "sum", "be", "(they) were heard", "3rd pl. perf. passive", { pv: 4, of: 4, after: "." })],
      [["your (sg.) words", [1, 0]], ["were heard", [4, 5]], ["by everyone", [2, 3]]],
      "Your (sg.) words were heard by everyone.",
      null,
      [["are heard", [4, 5], "tense", "<i>Audīta sunt</i>, a participle with <i>sunt</i>, is done: were heard. “Are heard” is <i>audiuntur</i>."],
       ["heard", [4, 5], "voice", "<i>Audīta sunt</i> is passive: the words are the things heard. “Heard” alone is <i>audīvērunt</i>."],
       ["your (sg.) word", [1, 0], "number", "<i>Verba</i> and <i>sunt</i> are more than one. One: <i>verbum tuum audītum est</i>."]],
      ["order", "Start with the subject, <i>verba tua</i>, then the verb, <i>audīta sunt</i>. Then by whom."],
      [{ say: "<i>Audīta sunt</i>: two words, one verb. Going on now, or done?", eliminates: "tense" },
       { say: "<i>Verba</i>: one word, or more? Do they hear, or are they heard?" }],
      "Beside <i>audīta</i>, <i>sunt</i> is no “are”: <i>audīta sunt</i> is the perfect passive, “were heard” or “have been heard”. “Are heard” is <i>audiuntur</i>.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["21t"] = {
    chapter: 21, grade: 8,
    method: [
      { title: "Read the verb", text: "Find its ending first. Here -tur, -ris, -mur and -ntur say that the subject receives the action." },
      { title: "Now or later", text: "-ē- before the ending: later in a verb in -ere, like mittere. In a verb in -ēre it is only its own vowel: now." },
      { title: "Say it in English", text: "Ā or ab and a person beside a passive: by. Causā after a genitive: for the sake of. Atque: and also." }
    ],
    files: [{
      id: "c21-say", n: 10, title: "Say It in English",
      blurb: "Read the Latin, build the English: is sent, was being sent, will be sent.",
      briefing: [
        { mood: "wave", say: "A sentence in Latin, and English words to build it with. Some of the words are traps. Your class’s “you all” is my “you (pl.)”." },
        { mood: "point", show: "recap", say: "My method: the verb first. Does the subject act, or receive the action? Then: now, going on in the past, or later?" },
        { mood: "think", say: "Now every family of verbs has its passive: <i>scrībitur</i>, it is written; <i>scrībētur</i>, it will be written." },
        { mood: "think", say: "And <i>causā</i> after a genitive is “for the sake of”: <i>vēritātis causā</i>, for the sake of the truth." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "scrībitur, is written; scrībēbātur, was being written." },
        { k: "verb", text: "scrībētur, will be written; scrībī, to be written." },
        { k: "abl", text: "ā patre, by the father: the agent, a person." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
