/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 23 (8th grade, Latin II), add-on "23t" (2.26).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["23t"] and has no other effect. The game loads it with the
 * files of chapter 23 (chapter 23's entry in js/courses.js names it in more) and adds its file after them: the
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
 *   translation  the tiles as one sentence (a capital, the commas, the final mark); also: the same tiles in
 *                another right order
 *   decoys       wrong tiles { t, w, k, say }: each the reading a child gives one word when one point goes
 *                wrong; k is the slip (number, noun-number, person, tense, voice, preposition, meaning,
 *                participle), say is what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in a wrong order
 * Each word has its dictionary meaning g (shown on a tap before the answer, so it never tells a form), its
 * meaning in this sentence en and its form f (both shown after the answer). A describing word has of, the
 * index of its noun in words.
 *
 * A participle is a word of its verb: lemma and g are the verb's, r is its case, f names case, number and
 * kind ("nom. sg. pres. participle", "acc. pl. perf. participle", "nom. sg. fut. participle"), and it has a
 * tile of its own. Alone beside its noun it has of, as any describing word. With words of its own (an object,
 * ā and the doer, an ablative) it stands with them between commas, as in the book, and has no of: it agrees
 * with one noun of the sentence only, and that noun stands outside its commas.
 *
 * CD_MORE["23t"] = {
 *   chapter: 23, grade: 8,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c23-say  Say It in English: read the Latin as in the homework and build the English from word tiles;
 *              the present participle (-ns, -ntis: "holding"), the perfect passive participle ("praised",
 *              "having been saved") with ā and the doer or an ablative of means, the future participle
 *              (-ūrus: "about to warn"); which noun a participle tells about; a participle is no verb with
 *              a person; the imperfect beside a participle; aliquis and quisquis; arx, dux, hasta, īnsula,
 *              lītus, mīles, sacerdōs, gaudeō, petō, opprimō.
 *   ]
 * }
 *
 * Words: chapters 1 to 23 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter. Forms: the tenses met so far, active and passive, and the participles.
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
    var o = { id: "c23-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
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
  /** a preposition: form, headword, dictionary meaning, meaning here */
  function p(form, lemma, g, en) { return w(form, null, lemma, g, en, "preposition"); }
  /** ā or ab with the doer: "by" */
  var AB = function (form) { return w(form || "ā", null, "ā / ab", "from, away from; by", "by", "preposition"); };

  var QUESTIONS = [
    q(1, [
      w("Mīles", "nom", "mīles", "soldier", "the soldier", "nom. sg.", { after: "," }),
      w("hastam", "acc", "hasta", "spear", "the spear", "acc. sg."),
      w("tenēns", "nom", "teneō", "hold, keep", "holding", "nom. sg. pres. participle", { after: "," }),
      w("currēbat", "verb", "currō", "run, move quickly", "was running", "3rd sg. impf.", { after: "." })],
      [["the soldier", 0], ["holding", 2], ["the spear", 1], ["was running", 3]],
      "The soldier, holding the spear, was running.",
      ["Holding the spear, the soldier was running."],
      [["about to hold", 2, "participle", "<i>Tenēns</i>, with <b>-ns</b>, is “holding”, right then. “About to hold” would be <i>tentūrus</i>."],
       ["the spears", 1, "noun-number", "<i>Hastam</i>, with <b>-am</b>, is one spear. More: <i>hastās</i>."],
       ["runs", 3, "tense", "<i>Currēbat</i>, with <b>-bā-</b>, was going on: was running. “Runs” would be <i>currit</i>."]],
      ["order", "Start with <i>mīles</i>, then the words between the commas, then <i>currēbat</i>."],
      [{ say: "Look at the verb <i>currēbat</i>: what does <b>-bā-</b> say about the time?", eliminates: "tense" },
       { say: "<i>Tenēns</i> ends in <b>-ns</b>: holding, or about to hold?" }],
      "<i>Tenēns</i>, with <b>-ns</b>, is “holding”. It tells about <i>mīles</i>, and <i>hastam</i> is what he holds."),

    q(2, [
      w("Dux", "nom", "dux", "leader, guide", "the leader", "nom. sg."),
      w("mīlitem", "acc", "mīles", "soldier", "the soldier", "acc. sg."),
      w("currentem", "acc", "currō", "run, move quickly", "running", "acc. sg. pres. participle", { of: 1 }),
      w("vidēbat", "verb", "videō", "see; observe, understand", "used to see", "3rd sg. impf.", { after: "." })],
      [["the leader", 0], ["used to see", 3], ["the soldier", 1], ["running", 2]],
      "The leader used to see the soldier running.",
      null,
      [["about to run", 2, "participle", "<i>Currentem</i>, with <b>-nt-</b>, is “running”. “About to run” would be <i>cursūrum</i>."],
       ["the soldiers", 1, "noun-number", "<i>Mīlitem</i>, with <b>-em</b>, is one soldier. More: <i>mīlitēs</i>."],
       ["sees", 3, "tense", "<i>Vidēbat</i>, with <b>-bā-</b>, went on in the past: used to see. “Sees” would be <i>videt</i>."]],
      ["describes", "<i>Currentem</i>, with <b>-em</b>, tells about <i>mīlitem</i>: say “running” right after “the soldier”."],
      [{ say: "Look at the verb <i>vidēbat</i>: what does <b>-bā-</b> say about the time?", eliminates: "tense" },
       { say: "<i>Currentem</i> ends in <b>-em</b>, as <i>mīlitem</i> does: who is running?" }],
      "<i>Currentem</i> agrees with <i>mīlitem</i>, both with <b>-em</b>: the soldier is running, not the leader."),

    q(3, [
      w("Mīles", "nom", "mīles", "soldier", "the soldier", "nom. sg.", { after: "," }),
      AB("ā"),
      w("duce", "abl", "dux", "leader, guide", "the leader", "abl. sg."),
      w("laudātus", "nom", "laudō", "praise", "praised", "nom. sg. perf. participle", { after: "," }),
      w("gaudet", "verb", "gaudeō", "be glad, rejoice", "is glad", "3rd sg. pres.", { after: "." })],
      [["the soldier", 0], ["praised", 3], ["by the leader", [1, 2]], ["is glad", 4]],
      "The soldier, praised by the leader, is glad.",
      ["Praised by the leader, the soldier is glad."],
      [["having praised", 3, "participle", "<i>Laudātus</i> is passive: he was praised. It never says “having praised”."],
       ["the leader", [1, 2], "preposition", "<i>Ā duce</i> is “by the leader”: <i>ā</i> with the ablative names who did it."],
       ["was glad", 4, "tense", "<i>Gaudet</i> is now: is glad. “Was glad” would be <i>gaudēbat</i>."]],
      ["order", "Start with <i>mīles</i>, then the words between the commas, then <i>gaudet</i>."],
      [{ say: "Look at the verb <i>gaudet</i>: is he glad now, or was he?", eliminates: "tense" },
       { say: "<i>Laudātus</i> ends in <b>-tus</b>: did the soldier praise, or was he praised?" }],
      "<i>Laudātus</i> is passive: the soldier was praised. <i>Ā duce</i> names who did it: by the leader."),

    q(4, [
      w("Sacerdōs", "nom", "sacerdōs", "priest", "the priest", "nom. sg.", { after: "," }),
      w("populum", "acc", "populus", "the people, a nation", "the people", "acc. sg."),
      w("monitūrus", "nom", "moneō", "remind, advise, warn", "about to warn", "nom. sg. fut. participle", { after: "," }),
      w("venit", "verb", "veniō", "come", "comes", "3rd sg. pres.", { after: "." })],
      [["the priest", 0], ["about to warn", 2], ["the people", 1], ["comes", 3]],
      "The priest, about to warn the people, comes.",
      ["About to warn the people, the priest comes."],
      [["warned", 2, "participle", "<i>Monitūrus</i>, with <b>-ūr-</b>, is “about to warn”. “Warned” would be <i>monitus</i>."],
       ["come", 3, "number", "<i>Venit</i>, with <b>-t</b>, is for one priest. “Come”, for several, would be <i>veniunt</i>."],
       ["came", 3, "tense", "<i>Venit</i>, with a short e, is now: comes. “Came” is <i>vēnit</i>, with a long ē."]],
      ["order", "Start with <i>sacerdōs</i>, then the words between the commas, then <i>venit</i>."],
      [{ say: "Look at the verb <i>venit</i>, with its short e: now, or in the past?", eliminates: "tense" },
       { say: "<i>Monitūrus</i> has <b>-ūr-</b> before its ending: done already, or still to come?" }],
      "<i>Monitūrus</i>, with <b>-ūr-</b>, is the future participle: about to warn. The warning is still to come."),

    q(5, [
      w("Librum", "acc", "liber", "book", "the book", "acc. sg.", { after: "," }),
      AB("ā"),
      w("patre", "abl", "pater", "father", "the father", "abl. sg."),
      w("missum", "acc", "mittō", "send, let go", "sent", "acc. sg. perf. participle", { after: "," }),
      w("amābam", "verb", "amō", "love, like", "I used to love", "1st sg. impf.", { after: "." })],
      [["I used to love", 4], ["the book", 0], ["sent", 3], ["by the father", [1, 2]]],
      "I used to love the book sent by the father.",
      null,
      [["the books", 0, "noun-number", "<i>Librum</i>, with <b>-um</b>, is one book. More: <i>librōs</i>."],
       ["sending", 3, "participle", "<i>Missum</i> is passive: the book was sent. “Sending” would be <i>mittentem</i>."],
       ["to the father", [1, 2], "preposition", "<i>Ā patre</i> is “by the father”: he sent it. “To the father” would be <i>ad patrem</i>."],
       ["I love", 4, "tense", "<i>Amābam</i>, with <b>-bā-</b>, went on in the past: I used to love. “I love” is <i>amō</i>."]],
      ["order", "Start with the verb, <i>amābam</i>. Then <i>librum</i> and the words that tell about it."],
      [{ say: "Look at the verb <i>amābam</i>: what does <b>-bā-</b> say about the time?", eliminates: "tense" },
       { say: "<i>Missum</i> agrees with <i>librum</i>: did the book send, or was it sent?" }],
      "<i>Missum</i> agrees with <i>librum</i>: the book was sent. <i>Ā patre</i> names the sender: by the father."),

    q(6, [
      w("Rēgīna", "nom", "rēgīna", "queen", "the queen", "nom. sg."),
      w("ventūra", "nom", "veniō", "come", "about to come", "nom. sg. fut. participle", { of: 0 }),
      w("dōnum", "acc", "dōnum", "gift, present", "the gift", "acc. sg."),
      w("parat", "verb", "parō", "prepare, provide", "prepares", "3rd sg. pres.", { after: "." })],
      [["the queen", 0], ["about to come", 1], ["prepares", 3], ["the gift", 2]],
      "The queen, about to come, prepares the gift.",
      ["About to come, the queen prepares the gift."],
      [["coming", 1, "participle", "<i>Ventūra</i>, with <b>-ūr-</b>, is “about to come”. “Coming” would be <i>veniēns</i>."],
       ["the gifts", 2, "noun-number", "<i>Dōnum</i>, with <b>-um</b>, is one gift. More: <i>dōna</i>."],
       ["prepared", 3, "tense", "<i>Parat</i> is now: prepares. “Prepared” would be <i>parāvit</i>."]],
      ["describes", "<i>Ventūra</i> tells about <i>rēgīna</i>: say “about to come” right beside “the queen”."],
      [{ say: "Look at the verb <i>parat</i>: now, or in the past?", eliminates: "tense" },
       { say: "<i>Ventūra</i> has <b>-ūr-</b> before its ending: is the queen here yet?" }],
      "<i>Ventūra</i>, with <b>-ūr-</b> and the <b>-a</b> of <i>rēgīna</i>, is the future participle: about to come."),

    q(7, [
      w("Nauta", "nom", "nauta", "sailor", "the sailor", "nom. sg.", { after: "," }),
      w("īnsulam", "acc", "īnsula", "island", "the island", "acc. sg."),
      w("vidēns", "nom", "videō", "see; observe, understand", "seeing", "nom. sg. pres. participle", { after: "," }),
      w("gaudet", "verb", "gaudeō", "be glad, rejoice", "is glad", "3rd sg. pres.", { after: "." })],
      [["the sailor", 0], ["seeing", 2], ["the island", 1], ["is glad", 3]],
      "The sailor, seeing the island, is glad.",
      ["Seeing the island, the sailor is glad."],
      [["sees", 2, "participle", "<i>Vidēns</i> is no verb with a person: it is “seeing”. “Sees” would be <i>videt</i>."],
       ["seen", 2, "participle", "<i>Vidēns</i>, with <b>-ns</b>, is “seeing”: he does it. “Seen” would be <i>vīsus</i>."],
       ["was glad", 3, "tense", "<i>Gaudet</i> is now: is glad. “Was glad” would be <i>gaudēbat</i>."]],
      ["order", "Start with <i>nauta</i>, then the words between the commas, then <i>gaudet</i>."],
      [{ say: "Look at the verb <i>gaudet</i>: now, or in the past?", eliminates: "tense" },
       { say: "<i>Vidēns</i> ends in <b>-ns</b>: a verb with a person, or a participle?" }],
      "<i>Vidēns</i> tells about <i>nauta</i>: seeing. The one verb with a person is <i>gaudet</i>: he is glad."),

    q(8, [
      w("Mīlitēs", "nom", "mīles", "soldier", "the soldiers", "nom. pl."),
      w("servātī", "nom", "servō", "preserve, save, keep, guard", "having been saved", "nom. pl. perf. participle", { of: 0 }),
      w("ducem", "acc", "dux", "leader, guide", "the leader", "acc. sg."),
      w("laudant", "verb", "laudō", "praise", "(they) praise", "3rd pl. pres.", { after: "." })],
      [["the soldiers", 0], ["having been saved", 1], ["praise", 3], ["the leader", 2]],
      "The soldiers, having been saved, praise the leader.",
      ["Having been saved, the soldiers praise the leader."],
      [["having saved", 1, "participle", "<i>Servātī</i> is passive: someone saved them. It never says “having saved”."],
       ["the leaders", 2, "noun-number", "<i>Ducem</i>, with <b>-em</b>, is one leader. More: <i>ducēs</i>."],
       ["praises", 3, "number", "<i>Laudant</i>, with <b>-nt</b>, is plural, as <i>mīlitēs</i> is. “Praises” is <i>laudat</i>."]],
      ["describes", "<i>Servātī</i> tells about <i>mīlitēs</i>: say “having been saved” right beside “the soldiers”."],
      [{ say: "Look at the verb <i>laudant</i>: one praises, or more than one?", eliminates: "number" },
       { say: "<i>Servātī</i> agrees with <i>mīlitēs</i>: did they save, or were they saved?" }],
      "<i>Servātī</i> is the perfect passive participle: the soldiers were saved first. Now they praise the leader."),

    q(9, [
      w("Rēx", "nom", "rēx", "king", "the king", "nom. sg."),
      w("nautās", "acc", "nauta", "sailor", "the sailors", "acc. pl.", { after: "," }),
      w("lītus", "acc", "lītus", "shore, coast", "the shore", "acc. sg."),
      w("petentēs", "acc", "petō", "seek, aim at, ask", "seeking", "acc. pl. pres. participle", { after: "," }),
      w("videt", "verb", "videō", "see; observe, understand", "sees", "3rd sg. pres.", { after: "." })],
      [["the king", 0], ["sees", 4], ["the sailors", 1], ["seeking", 3], ["the shore", 2]],
      "The king sees the sailors seeking the shore.",
      null,
      [["sought", 3, "participle", "<i>Petentēs</i>, with <b>-nt-</b>, is “seeking”: they do it. “Sought” would be <i>petītōs</i>."],
       ["the sailor", 1, "noun-number", "<i>Nautās</i>, with <b>-ās</b>, is more than one sailor. One: <i>nautam</i>."],
       ["will see", 4, "tense", "<i>Videt</i> is now: sees. “Will see” would be <i>vidēbit</i>."]],
      ["describes", "<i>Petentēs</i> is plural, as <i>nautās</i> is: the sailors are seeking. Say it after “the sailors”."],
      [{ say: "Look at the verb <i>videt</i>: now, or later?", eliminates: "tense" },
       { say: "<i>Petentēs</i> is plural: does it go with <i>rēx</i>, or with <i>nautās</i>?" }],
      "<i>Petentēs</i> is plural, as <i>nautās</i> is: the sailors are seeking the shore, and the king sees them."),

    q(10, [
      w("Aliquis", "nom", "aliquis", "someone, somebody", "someone", "nom. sg.", { after: "," }),
      w("ducem", "acc", "dux", "leader, guide", "the leader", "acc. sg."),
      w("vīsūrus", "nom", "videō", "see; observe, understand", "about to see", "nom. sg. fut. participle", { after: "," }),
      w("timet", "verb", "timeō", "fear, be afraid (of)", "is afraid", "3rd sg. pres.", { after: "." })],
      [["someone", 0], ["about to see", 2], ["the leader", 1], ["is afraid", 3]],
      "Someone, about to see the leader, is afraid.",
      ["About to see the leader, someone is afraid."],
      [["whoever", 0, "meaning", "<i>Aliquis</i> is “someone”. “Whoever” would be <i>quisquis</i>."],
       ["seeing", 2, "participle", "<i>Vīsūrus</i>, with <b>-ūr-</b>, is “about to see”. “Seeing” would be <i>vidēns</i>."],
       ["was afraid", 3, "tense", "<i>Timet</i> is now: is afraid. “Was afraid” would be <i>timēbat</i>."]],
      ["order", "Start with <i>aliquis</i>, then the words between the commas, then <i>timet</i>."],
      [{ say: "Look at the verb <i>timet</i>: now, or in the past?", eliminates: "tense" },
       { say: "<i>Vīsūrus</i> has <b>-ūr-</b> before its ending: seen already, or still to come?" }],
      "<i>Vīsūrus</i>, with <b>-ūr-</b>, is the future participle: about to see. <i>Ducem</i> is whom."),

    q(11, [
      w("Discipulus", "nom", "discipulus", "learner, pupil, student", "the student", "nom. sg.", { after: "," }),
      w("labōre", "abl", "labor", "labor, work, toil", "by work", "abl. sg."),
      w("oppressus", "nom", "opprimō", "overwhelm, overpower", "overwhelmed", "nom. sg. perf. participle", { after: "," }),
      w("nōn", null, "nōn", "not", "not", "adverb"),
      w("venit", "verb", "veniō", "come", "comes", "3rd sg. pres.", { after: "." })],
      [["the student", 0], ["overwhelmed", 2], ["by work", 1], ["does not come", [3, 4]]],
      "The student, overwhelmed by work, does not come.",
      ["Overwhelmed by work, the student does not come."],
      [["overwhelming", 2, "participle", "<i>Oppressus</i> is passive: it happened to him. Active would be <i>opprimēns</i>."],
       ["did not come", [3, 4], "tense", "<i>Venit</i>, with a short e, is now. “Did not come” is <i>nōn vēnit</i>, with a long ē."]],
      ["order", "Start with <i>discipulus</i>, then the words between the commas, then <i>nōn venit</i>."],
      [{ say: "Look at the verb <i>venit</i>, with its short e: now, or in the past?", eliminates: "tense" },
       { say: "<i>Oppressus</i> agrees with <i>discipulus</i>: does he overwhelm, or is he overwhelmed?" }],
      "<i>Oppressus</i> is passive: the student is overwhelmed. <i>Labōre</i>, with no preposition, says by what."),

    q(12, [
      w("Quisquis", "nom", "quisquis", "whoever, whatever", "whoever", "nom. sg."),
      p("ad", "ad", "to, up to, near to", "to"),
      w("arcem", "acc", "arx", "citadel, stronghold", "the citadel", "acc. sg."),
      w("venit", "verb", "veniō", "come", "comes", "3rd sg. pres.", { after: "," }),
      w("laudātur", "verb", "laudō", "praise", "is praised", "3rd sg. pres. passive", { after: "." })],
      [["whoever", 0], ["comes", 3], ["to the citadel", [1, 2]], ["is praised", 4]],
      "Whoever comes to the citadel is praised.",
      null,
      [["someone", 0, "meaning", "<i>Quisquis</i> is “whoever”: anyone at all. “Someone” would be <i>aliquis</i>."],
       ["praises", 4, "voice", "<i>Laudātur</i>, with <b>-tur</b>, is passive: is praised. “Praises” would be <i>laudat</i>."],
       ["from the citadel", [1, 2], "preposition", "<i>Ad</i> with the accusative says where to. “From the citadel” would be <i>ab arce</i>."]],
      ["order", "Start with <i>quisquis</i> and its own verb, <i>venit</i>, with where to. Then <i>laudātur</i>."],
      [{ say: "Look at the verb <i>laudātur</i>: does this person praise, or get praised?", eliminates: "voice" },
       { say: "<i>Quisquis</i> is <i>quis</i> said twice: one certain person, or anyone at all?" }],
      "<i>Quisquis</i>, “whoever”, has its own verb: whoever comes. The main verb, <i>laudātur</i>, is passive.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["23t"] = {
    chapter: 23, grade: 8,
    method: [
      { title: "Read the verb", text: "Find the verb with a person first: who acts, one or more, and when." },
      { title: "Which participle?", text: "-ns, -ntis: doing it. -tus or -sus: done to it. -ūrus: about to do it." },
      { title: "Whose is it?", text: "A participle agrees with one noun in case, number and gender: it tells about that noun." }
    ],
    files: [{
      id: "c23-say", n: 11, title: "Say It in English",
      blurb: "Read the Latin, build the English: seeing, seen, or about to see.",
      briefing: [
        { mood: "wave", say: "A sentence in Latin, and English words to build it with. Some of the words are traps." },
        { mood: "point", show: "recap", say: "My method: the verb with a person first. Then the participle: which kind, and which noun does it tell about?" },
        { mood: "think", say: "<i>Vidēns</i>, seeing. <i>Vīsus</i>, seen. <i>Vīsūrus</i>, about to see. One verb, three of its four participles." },
        { mood: "think", say: "The words between the commas go with the participle: <i>hastam tenēns</i>, holding the spear." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "vidēns, seeing: -ns, at the same time." },
        { k: "verb", text: "vīsus, seen: -tus or -sus, done to it." },
        { k: "verb", text: "vīsūrus, about to see: -ūr-, still to come." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
