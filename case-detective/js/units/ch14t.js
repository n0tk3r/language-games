/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 14 (7th grade, Latin IB), add-on "14t" (2.17).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["14t"] and has no other effect. The game loads it with the
 * files of chapter 14 (chapter 14's entry in js/courses.js names it in more) and adds its file after them: the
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
 *                wrong; k is the slip (number, noun-number, neuter, whose, to-whom, meaning, preposition,
 *                tense, lookalike), say is what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in a wrong order (who-whom
 *                or order)
 * Each word has its dictionary meaning g (shown on a tap before the answer, so it never tells a form), its
 * meaning in this sentence en and its form f (both shown after the answer). A describing word has of, the
 * index of its noun in words. A tool in the ablative with no preposition says "with" (or "by"); cum with a
 * person, "with" a companion; cum with care, "with care": how. vīrēs is "strength", ab "away from", trāns
 * "across", appellō "call" with the name beside it.
 *
 * CD_MORE["14t"] = {
 *   chapter: 14, grade: 7,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c14-say  Say It in English: read the Latin as in the homework and build the English from word tiles;
 *              the i-stems (cīvium, animālia, in marī), vīrēs beside virī, the three jobs of the ablative
 *              (a tool: verbīs; a companion: cum fīliā; manner: magnā cum cūrā), ab and trāns,
 *              in marī beside animal, ōs, iūs, turba; appellō with two accusatives, currō (cucurrit), mūtō,
 *              teneō, vītō.
 *   ]
 * }
 *
 * Words: chapters 1 to 14 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter; ab is a form of ā / ab, vīrēs is the plural headword vīrēs. Forms: the present, imperfect and
 * future, and the perfect of the verbs met so far; the first, second and third declensions, the i-stems.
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
    var o = { id: "c14-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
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
      w("Rēx", "nom", "rēx", "king", "the king", "nom. sg."),
      w("iūra", "acc", "iūs", "right, law", "the rights", "acc. pl."),
      w("cīvium", "gen", "cīvis", "citizen", "of the citizens", "gen. pl."),
      w("mūtāvit", "verb", "mūtō", "change", "changed", "3rd sg. perf.", { after: "." })],
      [["the king", 0], ["changed", 3], ["the rights", 1], ["of the citizens", 2]],
      "The king changed the rights of the citizens.",
      null,
      [["of the citizen", 2, "noun-number", "<i>Cīvium</i> ends in <b>-ium</b>: of the citizens, more than one. Of one citizen would be <i>cīvis</i>."],
       ["the right", 1, "neuter", "<i>Iūra</i> ends in <b>-a</b>, a neuter plural: the rights. One right would be <i>iūs</i>."],
       ["changes", 3, "tense", "<i>Mūtāvit</i> has <b>-āv-</b>, from <i>mūtāvī</i>: done, changed. “Changes” would be <i>mūtat</i>."]],
      ["order", "Start with the doer, <i>rēx</i>, then the verb. Then what he changed: the rights of the citizens."],
      [{ say: "Look at the verb: <i>mūtāvit</i> has <b>-āv-</b>. Now, or done?", eliminates: "tense" },
       { say: "<i>Cīvium</i> ends in <b>-ium</b>, and <i>iūra</i> in <b>-a</b>. One, or more than one?" }],
      "<i>Cīvium</i> is the genitive plural of the i-stem <i>cīvis</i>: of the citizens. <i>Iūra</i>, neuter plural: the rights."),

    q(2, [
      w("Medicus", "nom", "medicus", "doctor, physician", "the doctor", "nom. sg."),
      w("ōs", "acc", "ōs", "mouth, face", "the mouth", "acc. sg."),
      w("puerī", "gen", "puer", "boy", "of the boy", "gen. sg."),
      w("videt", "verb", "videō", "see", "sees", "3rd sg. pres.", { after: "." })],
      [["the doctor", 0], ["sees", 3], ["the mouth", 1], ["of the boy", 2]],
      "The doctor sees the mouth of the boy.",
      null,
      [["of the boys", 2, "noun-number", "<i>Puerī</i> is “of the boy” or “the boys”; the doctor is the subject, so here: of one boy. Of boys: <i>puerōrum</i>."],
       ["the ear", 1, "meaning", "<i>Ōs, ōris</i> is the mouth or the face. The ear is <i>auris</i>."],
       ["the doctors", 0, "number", "<i>Medicus</i> and <i>videt</i> are one. More would be <i>medicī vident</i>."]],
      ["order", "Start with the doer, <i>medicus</i>, then the verb. Then what he sees: the mouth of the boy."],
      [{ say: "Look at the verb: <i>videt</i>, one doer. How many doctors?", eliminates: "number" },
       { say: "<i>Ōs, ōris</i> is a new word: the mouth, or the ear? And <i>puerī</i>: of one boy?" }],
      "<i>Ōs</i> is the mouth, the object here. <i>Puerī</i> beside it says whose: of the boy."),

    q(3, [
      w("Poēta", "nom", "poēta", "poet", "the poet", "nom. sg."),
      w("turbam", "acc", "turba", "crowd", "the crowd", "acc. sg."),
      w("verbīs", "abl", "verbum", "word", "with words", "abl. pl."),
      w("tenet", "verb", "teneō", "hold, keep", "holds", "3rd sg. pres.", { after: "." })],
      [["the poet", 0], ["holds", 3], ["the crowd", 1], ["with words", 2]],
      "The poet holds the crowd with words.",
      null,
      [["to the words", 2, "to-whom", "<i>Verbīs</i> is the dative or the ablative. Here it is his tool, the ablative: “with words”."],
       ["the crowds", 1, "noun-number", "<i>Turbam</i> ends in <b>-am</b>: one crowd. More would be <i>turbās</i>."],
       ["held", 3, "tense", "<i>Tenet</i> is now: holds. “Held” would be <i>tenuit</i>, from <i>tenuī</i>."]],
      ["order", "Start with the doer, <i>poēta</i>, then the verb and whom he holds. Then with what."],
      [{ say: "Look at the verb: <i>tenet</i>. Now, or done?", eliminates: "tense" },
       { say: "<i>Verbīs</i> has no preposition. A tool, or the one he gives to?" }],
      "Here <i>verbīs</i> has no preposition: it is the tool, the ablative of means, “with words”. <i>Tenet</i> is “holds”."),

    q(4, [
      w("Fīlia", "nom", "fīlia", "daughter", "the daughter", "nom. sg."),
      w("trāns", null, "trāns", "across", "across", "preposition"),
      w("viam", "acc", "via", "way, road, street", "the road", "acc. sg."),
      w("cucurrit", "verb", "currō", "run", "ran", "3rd sg. perf.", { after: "." })],
      [["the daughter", 0], ["ran", 3], ["across the road", [1, 2]]],
      "The daughter ran across the road.",
      null,
      [["from the road", [1, 2], "preposition", "<i>Trāns</i> is “across”, with the accusative <i>viam</i>. “From the road” would be <i>ā viā</i>."],
       ["runs", 3, "tense", "<i>Cucurrit</i> is from <i>cucurrī</i>, the third part: done, ran. “Runs” would be <i>currit</i>."],
       ["the daughters", 0, "number", "<i>Fīlia</i> and <i>cucurrit</i> are one. More would be <i>fīliae cucurrērunt</i>."]],
      ["order", "Start with the doer, <i>fīlia</i>, then the verb. Then where she ran: across the road."],
      [{ say: "Look at the verb: <i>cucurrit</i> doubles its first syllable, like <i>cucurrī</i>. Now, or done?", eliminates: "tense" },
       { say: "<i>Trāns</i> takes the accusative. Across, or from?" }],
      "<i>Trāns</i> takes the accusative: <i>trāns viam</i>, across the road. <i>Cucurrit</i>, from <i>cucurrī</i>: she ran."),

    q(5, [
      w("Rēgīna", "nom", "rēgīna", "queen", "the queen", "nom. sg."),
      w("cum", null, "cum", "with", "with", "preposition"),
      w("fīliā", "abl", "fīlia", "daughter", "her daughter", "abl. sg."),
      w("cēnābat", "verb", "cēnō", "dine", "used to dine", "3rd sg. impf.", { after: "." })],
      [["the queen", 0], ["used to dine", 3], ["with her daughter", [1, 2]]],
      "The queen used to dine with her daughter.",
      null,
      [["with her daughters", [1, 2], "noun-number", "<i>Fīliā</i> ends in a long <b>-ā</b>: one daughter. More would be <i>cum fīliīs</i>."],
       ["will dine", 3, "tense", "<i>Cēnābat</i> has <b>-bā-</b>: used to dine. “Will dine” would be <i>cēnābit</i>."],
       ["the queens", 0, "number", "<i>Rēgīna</i> and <i>cēnābat</i> are one. More would be <i>rēgīnae cēnābant</i>."]],
      ["order", "Start with the doer, <i>rēgīna</i>, then the verb. Then with whom."],
      [{ say: "Look at the verb: <i>cēnābat</i> has <b>-bā-</b>. When?", eliminates: "tense" },
       { say: "<i>Cum</i> and a person: with whom? One daughter, or more?" }],
      "<i>Cum fīliā</i>, cum and a person, is a companion: with her daughter. <i>Cēnābat</i>, with <b>-bā-</b>: used to dine."),

    q(6, [
      w("Turba", "nom", "turba", "crowd", "the crowd", "nom. sg."),
      w("vīrēs", "acc", "vīrēs", "strength", "the strength", "acc. pl."),
      w("cōnsulis", "gen", "cōnsul", "consul", "of the consul", "gen. sg."),
      w("laudat", "verb", "laudō", "praise", "praises", "3rd sg. pres.", { after: "." })],
      [["the crowd", 0], ["praises", 3], ["the strength", 1], ["of the consul", 2]],
      "The crowd praises the strength of the consul.",
      null,
      [["the men", 1, "meaning", "“The men” would be <i>virōs</i>, of <i>vir</i>, with a short i. <i>Vīrēs</i>, with a long ī, is strength."],
       ["of the consuls", 2, "noun-number", "<i>Cōnsulis</i> ends in <b>-is</b>: of one consul. More would be <i>cōnsulum</i>."]],
      ["order", "Start with the doer, <i>turba</i>, then the verb. Then what it praises: the strength of the consul."],
      [{ say: "Look at the verb: <i>laudat</i>, one doer. And <i>vīrēs</i>, with a long ī: of <i>vīs</i>, or of <i>vir</i>?", eliminates: "meaning" },
       { say: "<i>Cōnsulis</i> ends in <b>-is</b>. One consul, or more?" }],
      "<i>Vīrēs</i>, the plural of <i>vīs</i>, means “strength”. The men would be <i>virōs</i>, with a short i."),

    q(7, [
      w("Virī", "nom", "vir", "man", "the men", "nom. pl."),
      w("turbam", "acc", "turba", "crowd", "the crowd", "acc. sg."),
      w("in", null, "in", "in, on", "in", "preposition"),
      w("viā", "abl", "via", "way, road, street", "the street", "abl. sg."),
      w("vītābant", "verb", "vītō", "avoid", "(they) used to avoid", "3rd pl. impf.", { after: "." })],
      [["the men", 0], ["used to avoid", 4], ["the crowd", 1], ["in the street", [2, 3]]],
      "The men used to avoid the crowd in the street.",
      null,
      [["the strength", 0, "meaning", "“The strength” is <i>vīrēs</i>, with a long ī. <i>Virī</i>, with a short i, is the men."],
       ["used to live", 4, "lookalike", "<i>Vītābant</i> is of <i>vītō</i>, avoid. “Used to live” would be <i>vīvēbant</i>, of <i>vīvō</i>."]],
      ["order", "Start with the doers, <i>virī</i>, then the verb and whom they avoided. Then where."],
      [{ say: "Look at the verb: <i>vītābant</i> is of <i>vītō</i>. Avoid, or live?", eliminates: "lookalike" },
       { say: "<i>Virī</i> has a short i. Men, or strength?" }],
      "<i>Virī</i>, with a short i, is the men; <i>vīrēs</i> would be strength. <i>Vītābant</i>, with <b>-bā-</b>: used to avoid."),

    q(8, [
      w("Puellae", "nom", "puella", "girl", "the girls", "nom. pl."),
      w("ab", null, "ā / ab", "away from, from", "away from", "preposition"),
      w("aquā", "abl", "aqua", "water", "the water", "abl. sg."),
      w("currēbant", "verb", "currō", "run", "(they) were running", "3rd pl. impf.", { after: "." })],
      [["the girls", 0], ["were running", 3], ["away from the water", [1, 2]]],
      "The girls were running away from the water.",
      null,
      [["to the water", [1, 2], "preposition", "<i>Ab</i> is “away from”, with the ablative <i>aquā</i>. “To the water” would be <i>ad aquam</i>."],
       ["the girl", 0, "number", "That is one girl. <i>Currēbant</i> ends in <b>-nt</b>: more than one."],
       ["will run", 3, "tense", "<i>Currēbant</i> has <b>-ēbā-</b>: were running. “Will run” would be <i>current</i>."]],
      ["order", "Start with the doers, <i>puellae</i>, then the verb. Then from where: away from the water."],
      [{ say: "Look at the verb: <i>currēbant</i> ends in <b>-nt</b>. One girl, or more?", eliminates: "number" },
       { say: "<i>Ab</i> takes the ablative. Away from, or to?" }],
      "<i>Ab aquā</i>: away from the water (before a vowel it is always <i>ab</i>). <i>Currēbant</i>, with <b>-ēbā-</b>: were running."),

    q(9, [
      w("Poēta", "nom", "poēta", "poet", "the poet", "nom. sg."),
      w("animālia", "acc", "animal", "animal", "the animals", "acc. pl."),
      w("maris", "gen", "mare", "sea", "of the sea", "gen. sg."),
      w("amat", "verb", "amō", "love", "loves", "3rd sg. pres.", { after: "." })],
      [["the poet", 0], ["loves", 3], ["the animals", 1], ["of the sea", 2]],
      "The poet loves the animals of the sea.",
      null,
      [["the animal", 1, "neuter", "<i>Animālia</i> ends in <b>-ia</b>, a neuter plural: the animals. One animal would be <i>animal</i>."],
       ["of the seas", 2, "noun-number", "<i>Maris</i> ends in <b>-is</b>: of one sea. More would be <i>marium</i>."]],
      ["order", "Start with the doer, <i>poēta</i>, then the verb. Then what he loves: the animals of the sea."],
      [{ say: "Look at the verb: <i>amat</i>, one doer. Then <i>animālia</i>, with <b>-ia</b>: one, or more?", eliminates: "neuter" },
       { say: "<i>Maris</i> ends in <b>-is</b>. One sea, or more?" }],
      "<i>Animal</i> is a neuter i-stem: its subject and object plural is <i>animālia</i>, with <b>-ia</b>. <i>Maris</i> tells which animals: of the sea."),

    q(10, [
      w("Puer", "nom", "puer", "boy", "the boy", "nom. sg."),
      w("rēgem", "acc", "rēx", "king", "the king", "acc. sg."),
      w("amīcum", "acc", "amīcus", "friend", "a friend", "acc. sg."),
      w("appellat", "verb", "appellō", "call, name", "calls", "3rd sg. pres.", { after: "." })],
      [["the boy", 0], ["calls", 3], ["the king", 1], ["a friend", 2]],
      "The boy calls the king a friend.",
      null,
      [["the boys", 0, "number", "<i>Puer</i> and <i>appellat</i> are one. More would be <i>puerī appellant</i>."],
       ["of the king", 1, "whose", "<i>Rēgem</i> ends in <b>-em</b>: the one he calls. “Of the king” would be <i>rēgis</i>."],
       ["called", 3, "tense", "<i>Appellat</i> is now: calls. “Called” would be <i>appellāvit</i>."]],
      ["order", "Start with the doer, <i>puer</i>, then the verb. Then whom he calls, the king, and the name: a friend."],
      [{ say: "Look at the verb: <i>appellat</i> has one doer. Who?", eliminates: "number" },
       { say: "<i>Rēgem</i> ends in <b>-em</b>. Whose, or whom?" }],
      "<i>Appellat</i> takes two accusatives: whom he calls, <i>rēgem</i>, and the name, <i>amīcum</i>: the king a friend."),

    q(11, [
      w("Puellae", "nom", "puella", "girl", "the girls", "nom. pl."),
      w("in", null, "in", "in, on", "in", "preposition"),
      w("marī", "abl", "mare", "sea", "the sea", "abl. sg."),
      w("magnum", "acc", "magnus", "large, great", "great", "acc. sg.", { of: 4 }),
      w("animal", "acc", "animal", "animal", "animal", "acc. sg."),
      w("vīdērunt", "verb", "videō", "see", "(they) saw", "3rd pl. perf.", { after: "." })],
      [["the girls", 0], ["saw", 5], ["a great animal", [3, 4]], ["in the sea", [1, 2]]],
      "The girls saw a great animal in the sea.",
      null,
      [["into the sea", [1, 2], "preposition", "“Into the sea” would be <i>in mare</i>. After <i>in</i>, <i>marī</i> is the ablative: in the sea."],
       ["see", 5, "tense", "<i>Vīdērunt</i> is from <i>vīdī</i>: done, saw. “See” would be <i>vident</i>."],
       ["the girl", 0, "number", "That is one girl. <i>Vīdērunt</i> ends in <b>-ērunt</b>: more than one."]],
      ["order", "Start with the doers, <i>puellae</i>, then the verb and what they saw. Then where."],
      [{ say: "Look at the verb: <i>vīdērunt</i> has a long ē, from <i>vīdī</i>. Now, or done?", eliminates: "tense" },
       { say: "After <i>in</i>, <i>marī</i> is the ablative. In the sea, or into it?" }],
      "<i>Mare</i> is a neuter i-stem: its ablative singular ends in <b>-ī</b>, <i>in marī</i>, in the sea. <i>Vīdērunt</i>: they saw."),

    q(12, [
      w("Scrīptor", "nom", "scrīptor", "writer", "the writer", "nom. sg."),
      w("verba", "acc", "verbum", "word", "the words", "acc. pl."),
      w("magnā", "abl", "magnus", "large, great", "great", "abl. sg.", { of: 4 }),
      w("cum", null, "cum", "with", "with", "preposition"),
      w("cūrā", "abl", "cūra", "care", "care", "abl. sg."),
      w("mūtat", "verb", "mūtō", "change", "changes", "3rd sg. pres.", { after: "." })],
      [["the writer", 0], ["changes", 5], ["the words", 1], ["with great care", [2, 3, 4]]],
      "The writer changes the words with great care.",
      null,
      [["the word", 1, "neuter", "<i>Verba</i> ends in <b>-a</b>, a neuter plural: the words. One word would be <i>verbum</i>."],
       ["changed", 5, "tense", "<i>Mūtat</i> is now: changes. “Changed” would be <i>mūtāvit</i>."]],
      ["order", "Start with the doer, <i>scrīptor</i>, then the verb and what he changes. Then how."],
      [{ say: "Look at the verb: <i>mūtat</i>. Now, or done?", eliminates: "tense" },
       { say: "<i>Verba</i> ends in <b>-a</b>, a neuter plural. One word, or more?" }],
      "<i>Magnā cum cūrā</i>: cum may stand between a describing word and its noun. It tells how: with great care.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["14t"] = {
    chapter: 14, grade: 7,
    method: [
      { title: "Read the verb", text: "Its ending tells who: tenet he / she / it, currēbant they. Then find the object and whose it is." },
      { title: "Find the jobs", text: "cīvium ends in -ium: of the citizens. vīrēs is strength; virī, the men or of the man. ab is away from, trāns across." },
      { title: "Say it in English", text: "A tool has no preposition: verbīs, with words. cum and a person, with her daughter; cum cūrā, with care." }
    ],
    files: [{
      id: "c14-say", n: 9, title: "Say It in English",
      blurb: "Read the Latin and build the English: with words, with her daughter.",
      briefing: [
        { mood: "wave", say: "A sentence in Latin, and English words to build it with. Some of the words are traps. Your class’s “you all” is my “you (pl.)”." },
        { mood: "point", show: "recap", say: "My method: the verb first, to find the subject, then the job of every other word." },
        { mood: "think", say: "Chapter 14 brings the i-stems: <i>cīvium</i>, of the citizens; <i>animālia</i>, the animals; <i>in marī</i>, in the sea." },
        { mood: "think", say: "Many words say “with”. A tool has no preposition: <i>verbīs</i>, with words. <i>Cum</i> and a person is a companion; <i>cum cūrā</i> tells how." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "gen", text: "cīvium, of the citizens: i-stem genitive plurals end in -ium." },
        { k: "abl", text: "A tool, no cum: verbīs, with words. cum fīliā, with her daughter." },
        { k: "acc", text: "trāns takes the accusative: trāns viam, across the road." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
