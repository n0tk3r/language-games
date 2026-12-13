/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 3 (6th grade, Latin IA), add-on "3t".
 *
 * This file is DATA ONLY. It sets window.CD_MORE["3t"] and has no other effect. The game loads it with the
 * files of chapter 3 (chapter 3's entry in js/courses.js names it in more) and adds its file after them: the
 * file comes after the chapter's own files and the files of add-on "3b".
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
 *                wrong; k is the slip (number, noun-number, who-whom, whose, to-whom, apposition, describes,
 *                person, not), say is what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in a wrong order
 * Each word has its dictionary meaning g (shown on a tap before the answer, so it never tells a form), its
 * meaning in this sentence en and its form f (both shown after the answer). A describing word has of, the
 * index of its noun in words.
 *
 * CD_MORE["3t"] = {
 *   chapter: 3, grade: 6,
 *   method: [{ title, text }],                                         // the method of the file below
 *   wordList: { groups: [{ title, items: [{ la, note?, en }] }] },   // only the entries chapter 3's list lacks
 *   files: [
 *     c3-say  Say It in English: read the Latin as in the homework and build the English from word tiles;
 *             the verb's ending first, then the subject that matches it; -ī "of" or more than one, -ō and
 *             -īs "to", a renaming word (apposition) is the same person.
 *   ]
 * }
 *
 * Words: chapters 1 to 3 of the vocabulary file only. Every lemma is a headword of that file letter for letter.
 * Forms: the present tense; the first and second declensions (masculine); no neuter yet.
 * (2.13.2) Sentence c3-say-12 uses a word of the chapter that no question used before: numerus.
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
    var o = { id: "c3-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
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
      w("Puerī", "nom", "puer", "boy", "the boys", "nom. pl."),
      w("in", null, "in", "in, on", "in", "preposition"),
      w("agrō", "abl", "ager", "field, farm", "the field", "abl. sg."),
      w("errant", "verb", "errō", "wander", "(they) wander", "3rd pl. pres.", { after: "." })],
      [["the boys", 0], ["wander", 3], ["in the field", [1, 2]]],
      "The boys wander in the field.",
      ["In the field the boys wander."],
      [["the boy", 0, "number", "That is one boy. <i>Errant</i> ends in <b>-nt</b>: more than one wanders, so <i>Puerī</i> is plural."],
       ["wanders", 3, "number", "<i>Errant</i> ends in <b>-nt</b>: they wander. “Wanders” would be <i>errat</i>."],
       ["in the fields", [1, 2], "noun-number", "<i>Agrō</i> ends in <b>-ō</b>: one field. In the fields would be <i>in agrīs</i>."]],
      ["order", "Start with the doers, <i>Puerī</i>, and their verb, <i>errant</i>. Then where: <i>in agrō</i>."],
      [{ say: "Look at the verb’s ending: <b>-t</b> or <b>-nt</b>? One wanderer or more?", eliminates: "number" },
       { say: "<i>Agrō</i> ends in <b>-ō</b>: one field or more?" }],
      "<i>Errant</i> ends in <b>-nt</b>: <i>Puerī</i> is plural, the boys. <i>In agrō</i> is one field."),

    q(2, [
      w("Fīlia", "nom", "fīlia", "daughter", "daughter", "nom. sg."),
      w("virī", "gen", "vir", "man", "the man’s", "gen. sg."),
      w("mē", "acc", "mē", "me", "me", "acc. sg."),
      w("vocat", "verb", "vocō", "call, summon", "calls", "3rd sg. pres.", { after: "." })],
      [["the man’s", 1], ["daughter", 0], ["calls", 3], ["me", 2]],
      "The man’s daughter calls me.",
      null,
      [["daughters", 0, "number", "<i>Fīlia</i> is one daughter, and <i>vocat</i> ends in <b>-t</b>: one calls me."],
       ["call", 3, "number", "<i>Vocat</i> ends in <b>-t</b>: one calls. “Call” would be <i>vocant</i>."],
       ["the men’s", 1, "noun-number", "<i>Virī</i> here is “of the man”: <b>-ī</b>, one man. Of the men would be <i>virōrum</i>."],
       ["I", 2, "who-whom", "<i>Mē</i> is “me”: it gets called. “I” would be the one who calls."]],
      ["who-whom", "<i>Fīlia</i> is the one who calls, and <i>mē</i> gets called. Start with whose daughter."],
      [{ say: "Look at the verb’s ending: <b>-t</b> or <b>-nt</b>? One calls, or more?", eliminates: "number" },
       { say: "<i>Virī</i> ends in <b>-ī</b>. The verb has its subject already, so what job is left?" }],
      "<i>Vocat</i> ends in <b>-t</b>: one subject, <i>Fīlia</i>. <i>Virī</i> says whose daughter: the man’s."),

    q(3, [
      w("Nauta", "nom", "nauta", "sailor", "the sailor", "nom. sg."),
      w("virō", "dat", "vir", "man", "to the man", "dat. sg."),
      w("sapientiam", "acc", "sapientia", "wisdom", "wisdom", "acc. sg."),
      w("saepe", null, "saepe", "often", "often", "adverb"),
      w("dat", "verb", "dō", "give", "gives", "3rd sg. pres.", { after: "." })],
      [["the sailor", 0], ["often", 3], ["gives", 4], ["wisdom", 2], ["to the man", 1]],
      "The sailor often gives wisdom to the man.",
      ["Often the sailor gives wisdom to the man.", "The sailor gives wisdom to the man often."],
      [["the sailors", 0, "number", "That is more than one sailor. <i>Dat</i> ends in <b>-t</b>: one sailor gives."],
       ["give", 4, "number", "<i>Dat</i> ends in <b>-t</b>: he / she / it gives. “Give” would be <i>dant</i>."],
       ["from the man", 1, "to-whom", "<i>Virō</i> here is the dative: the man receives the wisdom. <i>Dat</i> needs someone to give to."]],
      ["order", "Say the giver first: <i>Nauta</i>, the sailor. Then what he gives, then to whom: <i>virō</i>."],
      [{ say: "Look at the verb’s ending: <b>-t</b> or <b>-nt</b>? One giver or more?", eliminates: "number" },
       { say: "<i>Virō</i> ends in <b>-ō</b>. Does the man give, or receive?" }],
      "<i>Dat</i> ends in <b>-t</b>: one giver, <i>Nauta</i>. <i>Virō</i>, with <b>-ō</b>, receives: to the man."),

    q(4, [
      w("Amīcōs", "acc", "amīcus", "friend", "friends", "acc. pl."),
      w("meōs", "acc", "meus", "my", "my", "acc. pl.", { of: 0 }),
      w("poēta", "nom", "poēta", "poet", "the poet", "nom. sg."),
      w("semper", null, "semper", "always", "always", "adverb"),
      w("laudat", "verb", "laudō", "praise", "praises", "3rd sg. pres.", { after: "." })],
      [["the poet", 2], ["always", 3], ["praises", 4], ["my friends", [0, 1]]],
      "The poet always praises my friends.",
      ["The poet praises my friends always."],
      [["the poets", 2, "number", "<i>Poēta</i> ends in <b>-a</b>: one poet. <i>Laudat</i> agrees: <b>-t</b>, one praises."],
       ["praise", 4, "number", "<i>Laudat</i> ends in <b>-t</b>: one praises. “Praise” would be <i>laudant</i>."],
       ["my friend", [0, 1], "noun-number", "<i>Amīcōs meōs</i> ends in <b>-ōs</b>: more than one friend. One would be <i>amīcum meum</i>."]],
      ["who-whom", "<i>Amīcōs</i> ends in <b>-ōs</b>: my friends get the praise. The one who praises is <i>poēta</i>."],
      [{ say: "Look at the verb’s ending: <b>-t</b>. One praises. Which word can that be?", eliminates: "number" },
       { say: "<i>Amīcōs</i> ends in <b>-ōs</b>: one friend or more?" }],
      "<i>Laudat</i> ends in <b>-t</b>: one praises, <i>poēta</i>. <i>Amīcōs meōs</i>, with <b>-ōs</b>, get the praise."),

    q(5, [
      w("Fīlius", "nom", "fīlius", "son", "son", "nom. sg."),
      w("amīcī", "gen", "amīcus", "friend", "friend’s", "gen. sg."),
      w("meī", "gen", "meus", "my", "my", "gen. sg.", { of: 1 }),
      w("agrōs", "acc", "ager", "field, farm", "the fields", "acc. pl."),
      w("amat", "verb", "amō", "love, like", "loves", "3rd sg. pres.", { after: "." })],
      [["my friend’s", [1, 2]], ["son", 0], ["loves", 4], ["the fields", 3]],
      "My friend’s son loves the fields.",
      null,
      [["my friend", [1, 2], "whose", "<i>Amīcī meī</i>, with <b>-ī</b>, is not the subject: it says whose son. The subject is <i>Fīlius</i>."],
       ["the son’s", 0, "whose", "<i>Fīlius</i> ends in <b>-us</b>: he is the subject, the one who loves. He owns nothing here."],
       ["sons", 0, "number", "<i>Fīlius</i> is one son, and <i>amat</i> ends in <b>-t</b>: one loves."],
       ["love", 4, "number", "<i>Amat</i> ends in <b>-t</b>: one son loves. “Love” would be <i>amant</i>."]],
      ["who-whom", "<i>Fīlius</i> ends in <b>-us</b>: the son loves. <i>Agrōs</i>, with <b>-ōs</b>, get the love."],
      [{ say: "Look at the verb’s ending: <b>-t</b> or <b>-nt</b>? One son or more?", eliminates: "number" },
       { say: "<i>Fīlius</i> ends in <b>-us</b>, <i>amīcī</i> in <b>-ī</b>. Which one is the subject of <i>amat</i>?" }],
      "<i>Amat</i> ends in <b>-t</b>: one subject, <i>Fīlius</i>. <i>Amīcī meī</i>, with <b>-ī</b>, says whose son: my friend’s."),

    q(6, [
      w("Poētae", "nom", "poēta", "poet", "the poets", "nom. pl."),
      w("fīliīs", "dat", "fīlius", "son", "to the sons", "dat. pl."),
      w("fāmam", "acc", "fāma", "fame, reputation", "fame", "acc. sg."),
      w("dant", "verb", "dō", "give", "(they) give", "3rd pl. pres.", { after: "." })],
      [["the poets", 0], ["give", 3], ["fame", 2], ["to the sons", 1]],
      "The poets give fame to the sons.",
      null,
      [["the poet", 0, "number", "That is one poet. <i>Dant</i> ends in <b>-nt</b>: more than one gives, so <i>Poētae</i> is plural."],
       ["gives", 3, "number", "<i>Dant</i> ends in <b>-nt</b>: they give. “Gives” would be <i>dat</i>."],
       ["with the sons", 1, "to-whom", "<i>Fīliīs</i> here is the dative: the sons receive the fame. They do not give it with the poets."]],
      ["order", "Say the givers first: <i>Poētae</i>, with <i>dant</i>. Then what they give, then to whom: <i>fīliīs</i>."],
      [{ say: "Look at the verb’s ending: <b>-nt</b>. One giver or more?", eliminates: "number" },
       { say: "<i>Fīliīs</i> ends in <b>-īs</b>. Do the sons give, or receive?" }],
      "<i>Dant</i> ends in <b>-nt</b>: <i>Poētae</i>, the poets, give. <i>Fīliīs</i>, with <b>-īs</b>, is the dative: to the sons."),

    q(7, [
      w("Puellam", "acc", "puella", "girl", "the girl", "acc. sg.", { after: "," }),
      w("fīliam", "acc", "fīlia", "daughter", "daughter", "acc. sg."),
      w("poētae", "gen", "poēta", "poet", "the poet’s", "gen. sg.", { after: "," }),
      w("puerī", "nom", "puer", "boy", "the boys", "nom. pl."),
      w("vocant", "verb", "vocō", "call, summon", "(they) call", "3rd pl. pres.", { after: "." })],
      [["the boys", 3], ["call", 4], ["the girl", 0], ["the poet’s", 2], ["daughter", 1]],
      "The boys call the girl, the poet’s daughter.",
      null,
      [["and the poet’s", [2, 1], "apposition", "<i>Fīliam poētae</i> renames <i>Puellam</i>: the same person, so no “and”. Both end in <b>-am</b>."],
       ["the boy", 3, "number", "That is one boy. <i>Vocant</i> ends in <b>-nt</b>, so <i>puerī</i> is more than one."],
       ["calls", 4, "number", "<i>Vocant</i> ends in <b>-nt</b>: they call. “Calls” would be <i>vocat</i>."]],
      ["who-whom", "The boys call: <i>puerī vocant</i>. Then whom: <i>Puellam</i>, with <b>-am</b>, and after it her other name."],
      [{ say: "Look at the verb: <i>vocant</i>, with <b>-nt</b>. One caller or more?", eliminates: "number" },
       { say: "Between the commas, <i>fīliam poētae</i> gives another name. For whom?" }],
      "<i>Vocant</i> ends in <b>-nt</b>: <i>puerī</i> call. <i>Puellam</i> gets called, and <i>fīliam poētae</i> renames her."),

    q(8, [
      w("Amīcum", "acc", "amīcus", "friend", "friend", "acc. sg."),
      w("meum", "acc", "meus", "my", "my", "acc. sg.", { of: 0, after: "," }),
      w("virum", "acc", "vir", "man", "a man", "acc. sg."),
      w("Rōmānum", "acc", "Rōmānus", "Roman", "Roman", "acc. sg.", { of: 2, after: "," }),
      w("hodiē", null, "hodiē", "today", "today", "adverb"),
      w("videō", "verb", "videō", "see", "I see", "1st sg. pres.", { after: "." })],
      [["today", 4], ["I see", 5], ["my friend", [0, 1]], ["a Roman man", [2, 3]]],
      "Today I see my friend, a Roman man.",
      ["I see my friend, a Roman man, today."],
      [["and a Roman man", [2, 3], "apposition", "<i>Virum Rōmānum</i> renames <i>Amīcum meum</i>: one person, not two. Both end in <b>-um</b>."],
       ["you (sg.) see", 5, "person", "<i>Videō</i> ends in <b>-ō</b>: I see. “You (sg.) see” would be <i>vidēs</i>."],
       ["we see", 5, "number", "<i>Videō</i> ends in <b>-ō</b>: one person, I. “We see” would be <i>vidēmus</i>."]],
      ["order", "Say who sees, and then whom: <i>videō</i>, I see, then <i>Amīcum meum</i> and his other name."],
      [{ say: "Look at the verb’s ending: <b>-ō</b>. Who sees?", eliminates: "person" },
       { say: "<i>Virum Rōmānum</i> sits between commas. Is it someone new, or another name?" }],
      "<i>Videō</i> ends in <b>-ō</b>: I see. <i>Amīcum meum</i> gets seen, and <i>virum Rōmānum</i> renames him."),

    q(9, [
      w("Agricola", "nom", "agricola", "farmer", "the farmer", "nom. sg."),
      w("agrōs", "acc", "ager", "field, farm", "fields", "acc. pl."),
      w("amīcī", "gen", "amīcus", "friend", "friend’s", "gen. sg."),
      w("meī", "gen", "meus", "my", "my", "gen. sg.", { of: 2 }),
      w("semper", null, "semper", "always", "always", "adverb"),
      w("laudat", "verb", "laudō", "praise", "praises", "3rd sg. pres.", { after: "." })],
      [["the farmer", 0], ["always", 4], ["praises", 5], ["my friend’s", [2, 3]], ["fields", 1]],
      "The farmer always praises my friend’s fields.",
      ["The farmer praises my friend’s fields always."],
      [["my friend", [2, 3], "whose", "<i>Amīcī meī</i>, with <b>-ī</b>, is not the subject: it says whose fields. <i>Laudat</i> has one doer, <i>Agricola</i>."],
       ["the farmer’s", 0, "whose", "<i>Agricola</i> ends in <b>-a</b>: the subject, the one who praises. The farmer owns nothing here."],
       ["my farmer", [0, 3], "describes", "<i>Meī</i> ends in <b>-ī</b>, like <i>amīcī</i>: my friend. “My farmer” would be <i>agricola meus</i>."]],
      ["who-whom", "<i>Agricola</i> is the one who praises. <i>Agrōs</i>, with <b>-ōs</b>, get the praise."],
      [{ say: "Look at the verb: <i>laudat</i>, one doer. Which can that be, <i>Agricola</i> or <i>amīcī</i>?", eliminates: "whose" },
       { say: "<i>Meī</i> ends in <b>-ī</b>. Which noun ends the same way?" }],
      "<i>Laudat</i> ends in <b>-t</b>: one doer, <i>Agricola</i>. <i>Agrōs</i> get the praise, and <i>amīcī meī</i> says whose."),

    q(10, [
      w("Vir", "nom", "vir", "man", "the man", "nom. sg."),
      w("avārus", "nom", "avārus", "greedy", "greedy", "nom. sg.", { of: 0 }),
      w("amīcō", "dat", "amīcus", "friend", "to friend", "dat. sg."),
      w("meō", "dat", "meus", "my", "my", "dat. sg.", { of: 2 }),
      w("pecūniam", "acc", "pecūnia", "money", "money", "acc. sg."),
      w("nōn", null, "nōn", "not", "not", "adverb"),
      w("dat", "verb", "dō", "give", "gives", "3rd sg. pres.", { after: "." })],
      [["the greedy man", [0, 1]], ["does not give", [5, 6]], ["money", 4], ["to my friend", [2, 3]]],
      "The greedy man does not give money to my friend.",
      null,
      [["gives", 6, "not", "<i>Nōn</i> stands right before <i>dat</i>: “does not give”."],
       ["of my friend", [2, 3], "to-whom", "<i>Amīcō meō</i> ends in <b>-ō</b>: to my friend. “Of my friend” would be <i>amīcī meī</i>."]],
      ["order", "Say the giver first: <i>Vir avārus</i>. Then what he does not give, then to whom: <i>amīcō meō</i>."],
      [{ say: "Look at the verb, <i>dat</i>, and the little word just before it.", eliminates: "not" },
       { say: "<i>Amīcō</i> ends in <b>-ō</b>. Is that “of”, or “to”?" }],
      "<i>Dat</i> ends in <b>-t</b>: one giver, <i>Vir avārus</i>. <i>Amīcō meō</i> would receive, but <i>nōn</i>: no money."),

    q(11, [
      w("Fīliī", "nom", "fīlius", "son", "sons", "nom. pl."),
      w("meī", "nom", "meus", "my", "my", "nom. pl.", { of: 0, after: "," }),
      w("agricolae", "nom", "agricola", "farmer", "farmers", "nom. pl."),
      w("Rōmānī", "nom", "Rōmānus", "Roman", "Roman", "nom. pl.", { of: 2, after: "," }),
      w("agrōs", "acc", "ager", "field, farm", "fields", "acc. pl."),
      w("magnōs", "acc", "magnus", "large, great", "large", "acc. pl.", { of: 4 }),
      w("habent", "verb", "habeō", "have, hold", "(they) have", "3rd pl. pres.", { after: "." })],
      [["my sons", [0, 1]], ["Roman farmers", [2, 3]], ["have", 6], ["large fields", [4, 5]]],
      "My sons, Roman farmers, have large fields.",
      null,
      [["and Roman farmers", [2, 3], "apposition", "<i>Agricolae Rōmānī</i> renames <i>Fīliī meī</i>: the same men. The Latin has no “and”."],
       ["my son", [0, 1], "number", "<i>Fīliī meī</i> ends in <b>-ī</b>, and <i>habent</i> in <b>-nt</b>: more than one son."],
       ["has", 6, "number", "<i>Habent</i> ends in <b>-nt</b>: they have. “Has” would be <i>habet</i>."]],
      ["order", "Start with the owners, <i>Fīliī meī</i>, and their other name. Then <i>habent</i> and what they have."],
      [{ say: "Look at the verb’s ending: <b>-nt</b>. One owner or more?", eliminates: "number" },
       { say: "<i>Agricolae Rōmānī</i> sits between commas. Someone new, or another name?" }],
      "<i>Habent</i> ends in <b>-nt</b>: <i>Fīliī meī</i>, my sons, have. <i>Agricolae Rōmānī</i> renames them."),

    q(12, [
      w("Agricola", "nom", "agricola", "farmer", "the farmer", "nom. sg."),
      w("magnum", "acc", "magnus", "large, great", "great", "acc. sg.", { of: 2 }),
      w("numerum", "acc", "numerus", "number", "a number", "acc. sg."),
      w("amīcōrum", "gen", "amīcus", "friend", "of friends", "gen. pl."),
      w("habet", "verb", "habeō", "have, hold", "has", "3rd sg. pres.", { after: "." })],
      [["the farmer", 0], ["has", 4], ["a great number", [1, 2]], ["of friends", 3]],
      "The farmer has a great number of friends.",
      null,
      [["the farmers", 0, "number", "That is more than one farmer. <i>Habet</i> ends in <b>-t</b>: one has, <i>Agricola</i>."],
       ["have", 4, "number", "<i>Habet</i> ends in <b>-t</b>: one has. “Have” would be <i>habent</i>."],
       ["of a friend", 3, "noun-number", "<i>Amīcōrum</i> ends in <b>-ōrum</b>: “of” more than one friend. “Of a friend” would be <i>amīcī</i>."]],
      ["who-whom", "<i>Agricola</i> is the one who has. <i>Magnum numerum</i>, with <b>-um</b>, is what he has."],
      [{ say: "Look at the verb’s ending: <b>-t</b> or <b>-nt</b>? One has, or more?", eliminates: "number" },
       { say: "<i>Numerus</i> means “number”. <i>Amīcōrum</i> ends in <b>-ōrum</b>: what does that ending say?" }],
      "<i>Habet</i> ends in <b>-t</b>: one, <i>Agricola</i>. In the second declension <b>-ōrum</b> is “of” for more than one: <i>numerum amīcōrum</i>, <b>a number of friends</b>.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["3t"] = {
    chapter: 3, grade: 6,
    method: [
      { title: "Read the verb", text: "Its ending tells who and how many: -t one, -nt more than one." },
      { title: "Find the subject", text: "The subject matches it: amīcus or puella with -t, amīcī or puellae with -nt. Then the object, then the rest." },
      { title: "Say it in English", text: "Who, does what, to whom, in plain English. A renaming word (apposition) is the same person." }
    ],
    wordList: {
      groups: [
        { title: "Nouns (second declension)", items: [
          { la: "numerus, numerī", note: "m.", en: "number" }
        ] },
        { title: "Nouns (first declension)", items: [
          { la: "fāma, fāmae", note: "f.", en: "fame, reputation" }
        ] },
        { title: "Other words", items: [
          { la: "mē", en: "me, myself" },
          { la: "saepe", en: "often" },
          { la: "semper", en: "always" }
        ] }
      ]
    },
    files: [{
      id: "c3-say", n: 8, title: "Say It in English",
      blurb: "Read the Latin and build the English: friends, of a friend, to a friend.",
      briefing: [
        { mood: "wave", say: "A sentence in Latin, and English words to build it with. Some of the words are traps." },
        { mood: "point", show: "recap", say: "My method: the verb first, then the subject that matches it, then the rest." },
        { mood: "think", say: "<i>Amīcī</i> can be “of a friend” or “friends”, and <i>amīcō</i> can be “to a friend”. The verb’s ending settles who does it." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "Its ending: who and how many? -t one, -nt more than one." },
        { k: "nom", text: "The subject matches the verb: amīcus with -t, amīcī with -nt." },
        { k: "gen", text: "Then the rest: -ī can be “of”, -ō and -īs can be “to”." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
