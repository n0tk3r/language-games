/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 22 (8th grade, Latin II), add-on "22t" (2.25).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["22t"] and has no other effect. The game loads it with the
 * files of chapter 22 (chapter 22's entry in js/courses.js names it in more) and adds its file after them: the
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
 * index of its noun in words, beside a form of sum too (its job is "nom").
 *
 * CD_MORE["22t"] = {
 *   chapter: 22, grade: 8,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c22-say  Say It in English: read the Latin as in the homework and build the English from word tiles;
 *              the fifth declension (rēs, diēs, spēs, fidēs) and rēs pūblica; in with the accusative, where to,
 *              and with the ablative, where; ultrā; medius before its noun, "the middle of"; ē after a number,
 *              "of"; eō modō, "in that way"; ferrum, ignis, aequus, fēlīx, incertus, Latīnus, quondam,
 *              prōtinus, cernō, ēripiō, tollō.
 *   ]
 * }
 *
 * Words: chapters 1 to 22 of the vocabulary file only. Every lemma is a headword of that file letter for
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
    var o = { id: "c22-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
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

  var QUESTIONS = [
    q(1, [
      p("In", "in", "in, on; into", "in"),
      w("mediā", "abl", "medius", "middle (of)", "the middle of", "abl. sg.", { of: 2 }),
      w("viā", "abl", "via", "way, road, street", "the road", "abl. sg."),
      w("currunt", "verb", "currō", "run, move quickly", "they run", "3rd pl. pres.", { after: "." })],
      [["they run", 3], ["in the middle of the road", [0, 1, 2]]],
      "They run in the middle of the road.",
      ["In the middle of the road they run."],
      [["we run", 3, "person", "<i>Currunt</i>, with <b>-nt</b>, is “they”. “We run” is <i>currimus</i>."],
       ["they ran", 3, "tense", "<i>Currunt</i> is now: they run. “They ran” would be <i>cucurrērunt</i>."],
       ["at the end of the road", [0, 1, 2], "meaning", "<i>Medius</i> is “middle”. “At the end of the road” would be <i>in fīne viae</i>."]],
      ["order", "Start with the verb, <i>currunt</i>: they run. Then where."],
      [{ say: "Look at the verb <i>currunt</i>: do we run, or do they?", eliminates: "person" },
       { say: "<i>In mediā viā</i>: at its end, or in the middle of it?" }],
      "<i>Medius</i> agrees with its noun, and English adds “of”: <i>in mediā viā</i>, in the middle of the road."),

    q(2, [
      w("Nautae", "nom", "nauta", "sailor", "the sailors", "nom. pl."),
      p("ē", "ex", "out of, from", "from"),
      w("nāve", "abl", "nāvis", "ship, boat", "the ship", "abl. sg."),
      w("urbem", "acc", "urbs", "city", "the city", "acc. sg."),
      w("cernunt", "verb", "cernō", "distinguish, discern, perceive", "(they) perceive", "3rd pl. pres.", { after: "." })],
      [["the sailors", 0], ["perceive", 4], ["the city", 3], ["from the ship", [1, 2]]],
      "The sailors perceive the city from the ship.",
      ["From the ship the sailors perceive the city.", "The sailors from the ship perceive the city."],
      [["the cities", 3, "noun-number", "<i>Urbem</i>, with <b>-em</b>, is one city. More: <i>urbēs</i>."],
       ["in the ship", [1, 2], "preposition", "<i>Ē</i> says out of or from. “In the ship” would be <i>in nāve</i>."],
       ["will perceive", 4, "tense", "<i>Cernunt</i>, with <b>-unt</b>, is now: perceive. “Will perceive” is <i>cernent</i>."]],
      ["order", "Start with the subject, <i>nautae</i>, then <i>cernunt</i>. Then what they perceive."],
      [{ say: "Look at the verb <i>cernunt</i>, from <i>cernō, cernere</i>: now, or later?", eliminates: "tense" },
       { say: "<i>Urbem</i>, with <b>-em</b>: one city, or more?" }],
      "<i>Cernunt</i>, “they perceive”: they see it and can tell what it is. <i>Ē nāve</i> says from where, and <i>urbem</i> is what they perceive."),

    q(3, [
      w("Fidēs", "nom", "fidēs", "trust, loyalty, promise", "the loyalty", "nom. sg."),
      w("cīvium", "gen", "cīvis", "citizen", "of the citizens", "gen. pl."),
      w("rem", "acc", "rēs pūblica", "state, commonwealth, republic", "the state", "acc. sg."),
      w("pūblicam", "acc", "rēs pūblica", "state, commonwealth, republic", "the state", "acc. sg.", { of: 2 }),
      w("cōnservat", "verb", "cōnservō", "preserve, maintain", "preserves", "3rd sg. pres.", { after: "." })],
      [["the loyalty", 0], ["of the citizens", 1], ["preserves", 4], ["the state", [2, 3]]],
      "The loyalty of the citizens preserves the state.",
      null,
      [["of the citizen", 1, "noun-number", "<i>Cīvium</i>, with <b>-ium</b>, is more than one: of the citizens. One: <i>cīvis</i>."],
       ["preserved", 4, "tense", "<i>Cōnservat</i> is now: preserves. “Preserved” would be <i>cōnservāvit</i>."],
       ["the states", [2, 3], "noun-number", "<i>Rem pūblicam</i> is one state. More: <i>rēs pūblicās</i>."]],
      ["order", "Start with the subject, <i>fidēs</i>, and whose it is: <i>cīvium</i>. Then the verb."],
      [{ say: "Look at the verb <i>cōnservat</i>: now, or done?", eliminates: "tense" },
       { say: "<i>Rem pūblicam</i>, with <b>-em</b> and <b>-am</b>: one, or more?" }],
      "<i>Fidēs</i> is one: its verb is singular, <i>cōnservat</i>. In <i>rem pūblicam</i> both words take their own ending: fifth, <b>-em</b>; first, <b>-am</b>."),

    q(4, [
      w("Ūnus", "nom", "ūnus", "one", "one", "nom. sg."),
      p("ē", "ex", "out of, from", "of"),
      w("fīliīs", "abl", "fīlius", "son", "the sons", "abl. pl."),
      w("mātrem", "acc", "māter", "mother", "the mother", "acc. sg."),
      w("iuvābat", "verb", "iuvō", "help, aid, assist; please", "used to help", "3rd sg. impf.", { after: "." })],
      [["one", 0], ["of the sons", [1, 2]], ["used to help", 4], ["the mother", 3]],
      "One of the sons used to help the mother.",
      ["Of the sons one used to help the mother."],
      [["helps", 4, "tense", "<i>Iuvābat</i> has <i>-ba-</i>: used to help. “Helps” is <i>iuvat</i>."],
       ["of the son", [1, 2], "noun-number", "<i>Fīliīs</i> is more than one son: of the sons."],
       ["from the sons", [1, 2], "preposition", "After a number, <i>ē</i> is “of”: <i>ūnus ē fīliīs</i>, one of the sons."]],
      ["order", "Start with <i>ūnus</i>, one, and of whom: <i>ē fīliīs</i>. Then the verb, and whom."],
      [{ say: "Look at the verb <i>iuvābat</i>: now, or going on in the past?", eliminates: "tense" },
       { say: "<i>Fīliīs</i>: one son, or more?" }],
      "After a number like <i>ūnus</i>, <i>ē</i> or <i>ex</i> with the ablative is “of”: <i>ūnus ē fīliīs</i>, one of the sons. Not “out of” here."),

    q(5, [
      w("Rēs", "nom", "rēs", "thing, matter, affair", "affairs", "nom. pl."),
      w("hūmānae", "nom", "hūmānus", "human; humane, kind", "human", "nom. pl.", { of: 0 }),
      w("incertae", "nom", "incertus", "uncertain, unsure, doubtful", "uncertain", "nom. pl.", { of: 0 }),
      w("sunt", "verb", "sum", "be", "(they) are", "3rd pl. pres.", { after: "." })],
      [["human affairs", [1, 0]], ["are", 3], ["uncertain", 2]],
      "Human affairs are uncertain.",
      null,
      [["a human affair", [1, 0], "number", "<i>Hūmānae</i> and <i>sunt</i> are more than one. One: <i>rēs hūmāna est</i>."],
       ["certain", 2, "meaning", "<i>In-</i> before <i>certus</i> turns it round: <i>incertus</i>, uncertain."],
       ["were", 3, "tense", "<i>Sunt</i> is now: are. “Were” would be <i>erant</i> or <i>fuērunt</i>."]],
      ["order", "Start with the subject, <i>rēs hūmānae</i>. Then <i>sunt</i>, and what they are like."],
      [{ say: "<i>Rēs</i> can be one or more. Look at the verb <i>sunt</i>.", eliminates: "number" },
       { say: "<i>Incertae</i>: certain, or not?" }],
      "<i>Rēs</i> alone does not tell one from more. <i>Hūmānae</i> and <i>sunt</i> do: human affairs, several."),

    q(6, [
      w("Vir", "nom", "vir", "man", "the man", "nom. sg."),
      w("ferrum", "acc", "ferrum", "iron; sword", "the iron", "acc. sg."),
      p("ex", "ex", "out of, from", "out of"),
      w("igne", "abl", "ignis", "fire", "the fire", "abl. sg."),
      w("tollit", "verb", "tollō", "raise, lift up; take away", "lifts", "3rd sg. pres.", { after: "." })],
      [["the man", 0], ["lifts", 4], ["the iron", 1], ["out of the fire", [2, 3]]],
      "The man lifts the iron out of the fire.",
      ["Out of the fire the man lifts the iron."],
      [["will lift", 4, "tense", "<i>Tollit</i>, with <b>-it</b>, is now: lifts. “Will lift” is <i>tollet</i>."],
       ["into the fire", [2, 3], "preposition", "<i>Ex</i> is out of. “Into the fire” would be <i>in ignem</i>."],
       ["lift", 4, "number", "<i>Tollit</i>, with <b>-it</b>, is for one man. “Lift”, for several, would be <i>tollunt</i>."]],
      ["order", "Start with the subject, <i>vir</i>, then <i>tollit</i>. Then what, and out of what."],
      [{ say: "Look at the verb <i>tollit</i>, from <i>tollō, tollere</i>: now, or later?", eliminates: "tense" },
       { say: "<i>Ex igne</i>: into it, or out of it?" }],
      "<i>Tollit</i> is “lifts” or “takes away”. Its past looks quite different: <i>sustulit</i>, he / she / it lifted."),

    q(7, [
      w("Frāter", "nom", "frāter", "brother", "the brother", "nom. sg."),
      w("sorōrem", "acc", "soror", "sister", "the sister", "acc. sg."),
      p("ex", "ex", "out of, from", "from"),
      w("aquā", "abl", "aqua", "water", "the water", "abl. sg."),
      w("ēripiet", "verb", "ēripiō", "snatch away, take away; rescue", "will rescue", "3rd sg. fut.", { after: "." })],
      [["the brother", 0], ["will rescue", 4], ["the sister", 1], ["from the water", [2, 3]]],
      "The brother will rescue the sister from the water.",
      ["From the water the brother will rescue the sister."],
      [["rescues", 4, "tense", "<i>Ēripiet</i> has <i>-ie-</i>: later, will rescue. “Rescues” is <i>ēripit</i>."],
       ["the sisters", 1, "noun-number", "<i>Sorōrem</i> is one sister. More: <i>sorōrēs</i>."],
       ["in the water", [2, 3], "preposition", "<i>Ex</i> says from or out of. “In the water” would be <i>in aquā</i>."]],
      ["order", "Start with the subject, <i>frāter</i>, then the verb. Then whom, and from where."],
      [{ say: "Look at the verb <i>ēripiet</i>: <i>-i-</i> or <i>-ie-</i> before the <b>-t</b>? Now, or later?", eliminates: "tense" },
       { say: "<i>Sorōrem</i>: one sister, or more?" }],
      "<i>Ēripiō</i> is <i>rapiō</i> with <i>ē-</i>, away: snatch away, and so “rescue”. It goes like <i>capiō</i>: <i>ēripiet</i>, will rescue."),

    q(8, [
      w("Librum", "acc", "liber", "book", "the book", "acc. sg."),
      w("Latīnum", "acc", "Latīnus", "Latin", "Latin", "acc. sg.", { of: 0 }),
      p("cum", "cum", "with", "with"),
      w("cūrā", "abl", "cūra", "care, attention, caution", "care", "abl. sg."),
      w("legimus", "verb", "legō", "read", "we read", "1st pl. pres.", { after: "." })],
      [["we read", 4], ["the Latin book", [1, 0]], ["with care", [2, 3]]],
      "We read the Latin book with care.",
      ["With care we read the Latin book."],
      [["they read", 4, "number", "<i>Legimus</i>, with <b>-mus</b>, is “we”. “They read” is <i>legunt</i>."],
       ["the Latin books", [1, 0], "noun-number", "<i>Librum Latīnum</i> is one book. More: <i>librōs Latīnōs</i>."],
       ["without care", [2, 3], "preposition", "<i>Cum</i> is with. “Without care” would be <i>sine cūrā</i>."]],
      ["order", "Start with the verb <i>legimus</i>: we read. Then what, and how."],
      [{ say: "Look at the ending of <i>legimus</i>: who reads?", eliminates: "number" },
       { say: "<i>Cum cūrā</i>: with care, or without it?" }],
      "<i>Latīnum</i> has the ending of <i>librum</i>: they agree. <i>Cum cūrā</i> tells how we read: the ablative of manner."),

    q(9, [
      w("Animālia", "acc", "animal", "a living creature, animal", "animals", "acc. pl."),
      p("ultrā", "ultrā", "on the other side of, beyond", "beyond"),
      w("flūmen", "acc", "flūmen", "river", "the river", "acc. sg."),
      w("vīdimus", "verb", "videō", "see; observe, understand", "we saw", "1st pl. perf.", { after: "." })],
      [["we saw", 3], ["animals", 0], ["beyond the river", [1, 2]]],
      "We saw animals beyond the river.",
      ["Beyond the river we saw animals."],
      [["we see", 3, "tense", "<i>Vīdimus</i>, with a long <i>-ī-</i>, is done: we saw. “We see” is <i>vidēmus</i>."],
       ["under the river", [1, 2], "preposition", "<i>Ultrā</i> is beyond. “Under the river” would be <i>sub flūmine</i>."],
       ["an animal", 0, "noun-number", "<i>Animālia</i> is more than one. One: <i>animal</i>."]],
      ["order", "Start with the verb <i>vīdimus</i>: we saw. Then what, and where."],
      [{ say: "Look at the verb <i>vīdimus</i>: now, or done?", eliminates: "tense" },
       { say: "<i>Ultrā flūmen</i>: under it, or beyond it?" }],
      "<i>Ultrā</i> takes the accusative, even when nothing moves: <i>ultrā flūmen</i>, beyond the river. <i>In</i> and <i>sub</i> can take two cases, <i>ultrā</i> one."),

    q(10, [
      p("Cum", "cum", "with", "with"),
      w("spē", "abl", "spēs", "hope", "hope", "abl. sg."),
      w("diem", "acc", "diēs", "day", "the day", "acc. sg."),
      w("novum", "acc", "novus", "new, strange", "new", "acc. sg.", { of: 2 }),
      w("exspectābāmus", "verb", "exspectō", "look for, expect, await", "we were waiting for", "1st pl. impf.", { after: "." })],
      [["we were waiting for", 4], ["the new day", [3, 2]], ["with hope", [0, 1]]],
      "We were waiting for the new day with hope.",
      ["With hope we were waiting for the new day."],
      [["we wait for", 4, "tense", "<i>Exspectābāmus</i> has <i>-bā-</i>: we were waiting for. “We wait for” is <i>exspectāmus</i>."],
       ["the new days", [3, 2], "noun-number", "<i>Diem</i>, with <b>-em</b>, is one day. More: <i>diēs novōs</i>."],
       ["with trust", [0, 1], "meaning", "<i>Spēs</i> is “hope”. “With trust” would be <i>cum fidē</i>."]],
      ["order", "Start with the verb <i>exspectābāmus</i>. Then what, and how."],
      [{ say: "Look at the verb <i>exspectābāmus</i>: now, or going on in the past?", eliminates: "tense" },
       { say: "<i>Diem</i>, with <b>-em</b>: one day, or more?" }],
      "<i>Spē</i> and <i>diem</i> are of the fifth declension: <b>-ē</b> in the ablative, <b>-em</b> in the accusative. <i>Diem</i> is masculine: <i>novum</i>."),

    q(11, [
      w("Puella", "nom", "puella", "girl", "the girl", "nom. sg."),
      w("fēlīx", "nom", "fēlīx", "lucky, fortunate, happy", "happy", "nom. sg.", { of: 0 }),
      p("in", "in", "in, on; into", "into"),
      w("casam", "acc", "casa", "house, cottage, hut", "the cottage", "acc. sg."),
      w("prōtinus", null, "prōtinus", "immediately", "immediately", "adverb"),
      w("venit", "verb", "veniō", "come", "comes", "3rd sg. pres.", { after: "." })],
      [["the happy girl", [1, 0]], ["comes", 5], ["into the cottage", [2, 3]], ["immediately", 4]],
      "The happy girl comes into the cottage immediately.",
      ["The happy girl comes immediately into the cottage.", "The happy girl immediately comes into the cottage.", "Immediately the happy girl comes into the cottage.", "Into the cottage the happy girl comes immediately."],
      [["in the cottage", [2, 3], "preposition", "<i>Casam</i> is the accusative: after <i>in</i>, where to. “In the cottage” is <i>in casā</i>."],
       ["came", 5, "tense", "<i>Venit</i>, with a short <i>-e-</i>, is now: comes. “Came” is <i>vēnit</i>, with a long one."],
       ["again", 4, "meaning", "<i>Prōtinus</i> is “immediately”. “Again” would be <i>iterum</i>."]],
      ["order", "Start with the subject, <i>puella fēlīx</i>, then the verb. Then where to."],
      [{ say: "Look at the verb <i>venit</i>, with no long mark: now, or done?", eliminates: "tense" },
       { say: "<i>Casam</i>, with <b>-am</b>, after <i>in</i>: where, or where to?" }],
      "<i>In</i> with the accusative says where to: <i>in casam</i>, into the cottage. With the ablative it says where: <i>in casā</i>, in the cottage."),

    q(12, [
      w("Quondam", null, "quondam", "formerly, once", "once", "adverb"),
      w("iūdex", "nom", "iūdex", "judge", "the judge", "nom. sg."),
      w("aequus", "nom", "aequus", "level, even; equal, just", "just", "nom. sg.", { of: 1 }),
      w("eō", "abl", "is", "this, that; he, she, it", "that", "abl. sg.", { of: 4 }),
      w("modō", "abl", "modus", "measure, limit; manner, way", "in ... way", "abl. sg."),
      w("cōgitābat", "verb", "cōgitō", "think, ponder, consider, plan", "used to think", "3rd sg. impf.", { after: "." })],
      [["once", 0], ["the just judge", [2, 1]], ["used to think", 5], ["in that way", [3, 4]]],
      "Once the just judge used to think in that way.",
      ["The just judge once used to think in that way.", "The just judge used to think in that way once.", "In that way the just judge once used to think."],
      [["thinks", 5, "tense", "<i>Cōgitābat</i> has <i>-ba-</i>: used to think. “Thinks” is <i>cōgitat</i>."],
       ["in that place", [3, 4], "meaning", "<i>Modus</i> is “way, manner”. “In that place” would be <i>in eō locō</i>."],
       ["always", 0, "meaning", "<i>Quondam</i> is “once, formerly”. “Always” would be <i>semper</i>."]],
      ["order", "Start with <i>quondam</i>, then the subject, <i>iūdex aequus</i>. Then the verb, and how."],
      [{ say: "Look at the verb <i>cōgitābat</i>: now, or going on in the past?", eliminates: "tense" },
       { say: "<i>Eō modō</i>: in that place, or in that way?" }],
      "<i>Eō modō</i>, “in that way”, tells how: an ablative of manner. With a describing word, <i>cum</i> may drop out.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["22t"] = {
    chapter: 22, grade: 8,
    method: [
      { title: "Read the verb", text: "Find its ending first: who acts, one or more, and when." },
      { title: "Read the -ē- nouns", text: "-em is the object, -ē goes with a preposition or says how or when. For -ēs, ask the verb." },
      { title: "In or into", text: "In with the ablative: in, on. In with the accusative: into. Ultrā: beyond. Ex after a number: of." }
    ],
    files: [{
      id: "c22-say", n: 9, title: "Say It in English",
      blurb: "Read the Latin, build the English: in or into, one thing or many.",
      briefing: [
        { mood: "wave", say: "A sentence in Latin, and English words to build it with. Some of the words are traps." },
        { mood: "point", show: "recap", say: "My method: the verb first. Then each noun: the subject, the object, or a word that says where, when or how?" },
        { mood: "think", say: "Watch <i>rēs</i> and <i>diēs</i>: one, or more? Their verb or their describing word tells: <i>diēs longī</i>, long days." },
        { mood: "think", say: "And “in”: <i>in viā</i>, in the road, but <i>in viam</i>, into the road." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "acc", text: "in viam, into the road: where to." },
        { k: "abl", text: "in viā, in the road: where." },
        { k: "abl", text: "ūnus ex amīcīs, one of the friends." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
