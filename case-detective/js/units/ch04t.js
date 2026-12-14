/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 4 (6th grade, Latin IA), add-on "4t".
 *
 * This file is DATA ONLY. It sets window.CD_MORE["4t"] and has no other effect. The game loads it with the
 * files of chapter 4 (chapter 4's entry in js/courses.js names it in more) and adds its file after them: the
 * file comes after the chapter's own files, and the word list below is joined to chapter 4's list.
 *
 * Strings named say / why and the clue texts may contain the inline tags <b>, <i> and <u> only. Everything
 * else is plain text: the file title and blurb, recap items, the method, the tiles, the translation and its
 * other orders (also), a word's g, en and f. (A word-list group whose title is a title of chapter 4's own
 * list joins that group; the others are added after it.)
 *
 * Shape: the file has the shape of the files of CD_DATA (see the header of js/data.js). Its questions are of
 * type "sentence" with kind "translate": a short Latin sentence (words) and a tray of English word tiles.
 *   tiles        the right English, tile by tile, in order: { t: text, w: the index (or indexes) in words
 *                of the Latin word it reads }
 *   translation  the tiles as one sentence (a capital, commas, the final mark); also: the same tiles in
 *                another right order
 *   decoys       wrong tiles { t, w, k, say }: each the reading a child gives one word when one point goes
 *                wrong; k is the slip (number, neuter, predicate, substantive, meaning, noun-number, person,
 *                describes, whose, to-whom, not), say is what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in a wrong order (who-whom,
 *                describes, if or order)
 * Each word has its dictionary meaning g (shown on a tap before the answer, so it never tells a form), its
 * meaning in this sentence en and its form f (both shown after the answer). A describing word has of, the
 * index of its noun in words (for a predicate adjective, its subject); a describing word used as a noun
 * (multī, paucī standing alone) has none. The job "pred" is chapter 4's own.
 *
 * CD_MORE["4t"] = {
 *   chapter: 4, grade: 6,
 *   method: [{ title, text }],                                         // the method of the file below
 *   wordList: { groups: [{ title, items: [{ la, note?, en }] }] },   // only the entries chapter 4's list lacks
 *   files: [
 *     c4-say  Say It in English: read the Latin as in the homework and build the English from word tiles;
 *             the verb's ending first, then the subject that matches it; a neuter -a is more than one thing;
 *             after est and sunt, the word that says what the subject is; describing words used as nouns.
 *   ]
 * }
 *
 * Words: chapters 1 to 4 of the vocabulary file only. Every lemma is a headword of that file letter for letter.
 * Forms: the present tense, with the present of sum; the first and second declensions with the neuters.
 * (2.13.2) Sentences c4-say-12 to c4-say-14 use words of the chapter that no question used before: oculus, exitium, nihil.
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
    var o = { id: "c4-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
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
      w("dōnum", "acc", "dōnum", "gift, present", "the gift", "acc. sg."),
      w("amant", "verb", "amō", "love, like", "(they) love", "3rd pl. pres.", { after: "." })],
      [["the boys", 0], ["love", 2], ["the gift", 1]],
      "The boys love the gift.",
      null,
      [["the boy", 0, "number", "That is one boy. <i>Amant</i> ends in <b>-nt</b>: more than one loves, so <i>Puerī</i> is plural."],
       ["loves", 2, "number", "<i>Amant</i> ends in <b>-nt</b>: they love. “Loves” would be <i>amat</i>."],
       ["the gifts", 1, "noun-number", "<i>Dōnum</i> ends in <b>-um</b>: one gift. More than one would be <i>dōna</i>."]],
      ["who-whom", "<i>Amant</i> has <b>-nt</b>: more than one loves, so the boys love. <i>Dōnum</i> is one gift: it gets the love."],
      [{ say: "Look at the verb’s ending: <b>-t</b> or <b>-nt</b>? One doer or more than one?", eliminates: "number" },
       { say: "<i>Dōnum</i> ends in <b>-um</b>: one gift or more?" }],
      "<i>Amant</i> ends in <b>-nt</b>: <i>Puerī</i>, the boys, love. <i>Dōnum</i> is one gift."),

    q(2, [
      w("Magistra", "nom", "magister", "teacher", "the teacher", "nom. sg."),
      w("dōna", "acc", "dōnum", "gift, present", "gifts", "acc. pl."),
      w("parva", "acc", "parvus", "small, little", "small", "acc. pl.", { of: 1 }),
      w("habet", "verb", "habeō", "have, hold", "has", "3rd sg. pres.", { after: "." })],
      [["the teacher", 0], ["has", 3], ["small gifts", [1, 2]]],
      "The teacher has small gifts.",
      null,
      [["the teachers", 0, "number", "That is more than one teacher. <i>Habet</i> ends in <b>-t</b>: one teacher has."],
       ["have", 3, "number", "<i>Habet</i> ends in <b>-t</b>: she has. “Have” would be <i>habent</i>."],
       ["a small gift", [1, 2], "neuter", "<i>Dōna</i> ends in <b>-a</b>, but it is neuter: more than one gift. One gift is <i>dōnum</i>."]],
      ["who-whom", "<i>Magistra</i> is the one who has: <i>habet</i>, with <b>-t</b>. <i>Dōna parva</i> is what she has."],
      [{ say: "Look at the verb’s ending: <b>-t</b>. One teacher or more?", eliminates: "number" },
       { say: "<i>Dōna</i> comes from <i>dōnum</i>. What does its <b>-a</b> tell?" }],
      "<i>Habet</i> ends in <b>-t</b>: one teacher, <i>Magistra</i>. <i>Dōna parva</i> is neuter plural: small gifts."),

    q(3, [
      w("Stultī", "pred", "stultus", "a fool; foolish", "fools", "nom. pl."),
      w("nōn", null, "nōn", "not", "not", "adverb"),
      w("sumus", "verb", "sum", "be", "we are", "1st pl. pres.", { after: "." })],
      [["we are not", [1, 2]], ["fools", 0]],
      "We are not fools.",
      null,
      [["they are not", [1, 2], "person", "<i>Sumus</i> is “we are”: <b>-mus</b> is “we”. “They are not” would be <i>nōn sunt</i>."],
       ["I am not", [1, 2], "number", "<i>Sumus</i> is more than one person: we. “I am not” would be <i>nōn sum</i>."],
       ["a fool", 0, "noun-number", "<i>Stultī</i> ends in <b>-ī</b>: more than one, like “we”. One fool would be <i>stultus</i>."]],
      ["order", "Say who first: <i>sumus</i>, we are, with its <i>nōn</i>. Then what we are not: <i>Stultī</i>."],
      [{ say: "Look at the verb: <i>sumus</i>. Which person is that?", eliminates: "person" },
       { say: "<i>Stultī</i> ends in <b>-ī</b>: one fool or more than one?" }],
      "<i>Sumus</i> is “we are”: the ending <b>-mus</b> is “we”. <i>Stultī</i> says what we are not: fools."),

    q(4, [
      w("Perīcula", "nom", "perīculum", "danger, risk", "dangers", "nom. pl."),
      w("magna", "nom", "magnus", "large, great", "great", "nom. pl.", { of: 0 }),
      w("patriam", "acc", "patria", "country", "the country", "acc. sg."),
      w("terrent", "verb", "terreō", "frighten, terrify", "(they) frighten", "3rd pl. pres.", { after: "." })],
      [["great dangers", [0, 1]], ["frighten", 3], ["the country", 2]],
      "Great dangers frighten the country.",
      null,
      [["a great danger", [0, 1], "neuter", "<i>Perīcula</i> ends in <b>-a</b>, but it is neuter: more than one danger. <i>Terrent</i> agrees: <b>-nt</b>."],
       ["dangers", 0, "describes", "<i>Magna</i> ends like <i>Perīcula</i>: great dangers. Plain dangers would leave <i>magna</i> out."],
       ["the great country", [2, 1], "describes", "<i>Magna</i> ends like <i>Perīcula</i>: great dangers. The great country would be <i>patriam magnam</i>."]],
      ["who-whom", "<i>Patriam</i> ends in <b>-am</b>: the country gets frightened. The dangers, <i>Perīcula</i>, frighten it."],
      [{ say: "Look at the verb’s ending: <b>-nt</b>. One danger, or more?", eliminates: "neuter" },
       { say: "<i>Magna</i> ends in <b>-a</b>. Does it match <i>Perīcula</i> or <i>patriam</i>?" }],
      "<i>Terrent</i> ends in <b>-nt</b>: <i>Perīcula magna</i>, great dangers, neuter plural. <i>Patriam</i> gets frightened."),

    q(5, [
      w("Multī", "nom", "multus", "much, many", "many people", "nom. pl."),
      w("ōtium", "acc", "ōtium", "leisure, peace", "leisure", "acc. sg."),
      w("amant", "verb", "amō", "love, like", "(they) love", "3rd pl. pres.", { after: "." })],
      [["many people", 0], ["love", 2], ["leisure", 1]],
      "Many people love leisure.",
      null,
      [["much leisure", [1, 0], "substantive", "<i>Multī</i> ends in <b>-ī</b>, not <b>-um</b> like <i>ōtium</i>. It stands alone: many people."],
       ["they love", 2, "substantive", "<i>Amant</i> has its subject already: <i>Multī</i>, many people. So it is just “love”."],
       ["loves", 2, "neuter", "<i>Amant</i> ends in <b>-nt</b>: more than one loves. One thing, <i>ōtium</i>, cannot be its subject."]],
      ["who-whom", "<i>Amant</i> has <b>-nt</b>: <i>Multī</i>, many people, love. <i>Ōtium</i> is what they love."],
      [{ say: "Look at the verb’s ending: <b>-nt</b>. Can one thing, <i>ōtium</i>, be its subject?", eliminates: "neuter" },
       { say: "<i>Multī</i> has no noun with its ending. What does it mean alone?" }],
      "<i>Amant</i> ends in <b>-nt</b>: <i>Multī</i>, many people, love. <i>Ōtium</i> is what they love."),

    q(6, [
      w("Agrī", "nom", "ager", "field, farm", "fields", "nom. pl."),
      w("meī", "nom", "meus", "my", "my", "nom. pl.", { of: 0 }),
      w("paucī", "pred", "paucī", "few, a few", "few", "nom. pl.", { of: 0 }),
      w("sunt", "verb", "sum", "be", "(they) are", "3rd pl. pres.", { after: "." })],
      [["my fields", [0, 1]], ["are", 3], ["few", 2]],
      "My fields are few.",
      ["Few are my fields."],
      [["little", 2, "meaning", "<i>Paucī</i> counts how many fields: few. “Little” says how big, and that would be <i>parvī</i>."],
       ["of my field", [0, 1], "whose", "<i>Agrī meī</i> can be “of my field”, but <i>sunt</i> needs a subject, and <i>Agrī</i> is the only noun."],
       ["is", 3, "number", "<i>Sunt</i> is “are”: more than one. “Is” would be <i>est</i>."],
       ["my field", [0, 1], "number", "<i>Agrī meī</i> ends in <b>-ī</b>, and <i>sunt</i> is “are”: more than one field."]],
      ["order", "Say the subject first, <i>Agrī meī</i>, then <i>sunt</i>. Last, what my fields are: few."],
      [{ say: "Look at the verb: <i>sunt</i>, “are”. One field, or more?", eliminates: "number" },
       { say: "Look at <i>paucī</i>. Does it count how many, or say how big?" }],
      "<i>Sunt</i> ends in <b>-nt</b>: <i>Agrī meī</i>, my fields, more than one. <i>Paucī</i> says how many they are: few."),

    q(7, [
      w("Vīta", "nom", "vīta", "life", "life", "nom. sg."),
      w("in", null, "in", "in, on", "on", "preposition"),
      w("agrō", "abl", "ager", "field, farm", "the farm", "abl. sg."),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres."),
      w("bona", "pred", "bonus", "good, kind", "good", "nom. sg.", { of: 0, after: "." })],
      [["life", 0], ["on the farm", [1, 2]], ["is", 3], ["good", 4]],
      "Life on the farm is good.",
      ["Life is good on the farm.", "On the farm life is good."],
      [["a good life", [0, 4], "predicate", "<i>Bona</i> stands apart from <i>Vīta</i>, after <i>est</i>: it says what life on the farm is. Life there is good."],
       ["on the farms", [1, 2], "noun-number", "<i>Agrō</i> ends in <b>-ō</b>: one farm. On the farms would be <i>in agrīs</i>."]],
      ["describes", "<i>Bona</i> stands after <i>est</i>: it says what life is. Say “is good”, not “good life”."],
      [{ say: "Look at the verb: <i>est</i>, “is”. What comes after it?", eliminates: "predicate" },
       { say: "<i>Agrō</i> ends in <b>-ō</b>: one farm or more?" }],
      "<i>Est</i> has one subject, <i>Vīta</i>, and <i>bona</i> after it says what life is: good. <i>In agrō</i>: on the farm."),

    q(8, [
      w("Paucī", "nom", "paucī", "few, a few", "few people", "nom. pl."),
      w("remedia", "acc", "remedium", "cure, remedy", "remedies", "acc. pl."),
      w("bona", "acc", "bonus", "good, kind", "good", "acc. pl.", { of: 1 }),
      w("habent", "verb", "habeō", "have, hold", "(they) have", "3rd pl. pres.", { after: "." })],
      [["few people", 0], ["have", 3], ["good remedies", [1, 2]]],
      "Few people have good remedies.",
      null,
      [["few good remedies", [1, 2, 0], "substantive", "<i>Paucī</i> ends in <b>-ī</b>, not <b>-a</b> like <i>remedia</i>. It stands alone: few people."],
       ["they have", 3, "substantive", "<i>Habent</i> has its subject already: <i>Paucī</i>, few people. So it is just “have”."],
       ["a good remedy", [1, 2], "neuter", "<i>Remedia bona</i> ends in <b>-a</b>: neuter plural, more than one remedy. One is <i>remedium</i>."]],
      ["who-whom", "<i>Paucī</i> ends in <b>-ī</b>: the subject, few people. <i>Remedia bona</i> is what they have."],
      [{ say: "Look at the verb’s ending: <b>-nt</b>. Which word is its subject?" },
       { say: "<i>Remedia</i> comes from <i>remedium</i>. What does its <b>-a</b> tell?", eliminates: "neuter" }],
      "<i>Habent</i> ends in <b>-nt</b>: <i>Paucī</i>, few people, have. <i>Remedia bona</i>: good remedies, neuter plural."),

    q(9, [
      w("Fīliam", "acc", "fīlia", "daughter", "daughter", "acc. sg."),
      w("agricolae", "gen", "agricola", "farmer", "the farmer’s", "gen. sg."),
      w("magister", "nom", "magister", "teacher", "the teacher", "nom. sg."),
      w("bonus", "nom", "bonus", "good, kind", "good", "nom. sg.", { of: 2 }),
      w("iuvat", "verb", "iuvō", "help", "helps", "3rd sg. pres.", { after: "." })],
      [["the good teacher", [2, 3]], ["helps", 4], ["the farmer’s", 1], ["daughter", 0]],
      "The good teacher helps the farmer’s daughter.",
      null,
      [["the good teachers", [2, 3], "number", "<i>Magister bonus</i> is one good teacher, and <i>iuvat</i> ends in <b>-t</b>: one helps."],
       ["help", 4, "number", "<i>Iuvat</i> ends in <b>-t</b>: he helps. “Help” would be <i>iuvant</i>."],
       ["to the farmer", 1, "whose", "<i>Agricolae</i> can be “to the farmer”, but next to <i>Fīliam</i> it means “the farmer’s”."]],
      ["who-whom", "<i>Fīliam</i> ends in <b>-am</b>: the daughter gets the help. The one who helps is <i>magister bonus</i>."],
      [{ say: "Look at the verb’s ending: <b>-t</b>. Does one help, or more than one?", eliminates: "number" },
       { say: "<i>Fīliam</i> ends in <b>-am</b>. Does she help, or get help?" }],
      "<i>Iuvat</i> ends in <b>-t</b>: one helps, <i>magister bonus</i>. <i>Fīliam agricolae</i> gets the help."),

    q(10, [
      w("Cōnsilium", "nom", "cōnsilium", "plan, advice", "the plan", "nom. sg."),
      w("dē", null, "dē", "about, concerning", "about", "preposition"),
      w("bellō", "abl", "bellum", "war", "the war", "abl. sg."),
      w("nōn", null, "nōn", "not", "not", "adverb"),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres."),
      w("malum", "pred", "malus", "bad, wicked", "bad", "nom. sg.", { of: 0, after: "." })],
      [["the plan", 0], ["about the war", [1, 2]], ["is not", [3, 4]], ["bad", 5]],
      "The plan about the war is not bad.",
      null,
      [["is", 4, "not", "<i>Nōn</i> stands right before <i>est</i>: the plan is <u>not</u> bad."],
       ["the bad plan", [0, 5], "predicate", "<i>Malum</i> stands apart from <i>Cōnsilium</i>, after <i>nōn est</i>: it says what the plan is not. The plan is not bad."],
       ["from the war", [1, 2], "meaning", "<i>Dē</i> here is “about”: a plan about the war. Nothing comes down from the war."]],
      ["describes", "<i>Malum</i> stands after <i>est</i>: it says what the plan is not. Say “is not bad” at the end."],
      [{ say: "Look at the verb, <i>est</i>, and the little word just before it.", eliminates: "not" },
       { say: "<i>Malum</i> comes after <i>est</i>. What does the sentence say the plan is not?" }],
      "<i>Nōn est malum</i>: the plan is not bad. <i>Malum</i> matches <i>Cōnsilium</i>: neuter, nominative."),

    q(11, [
      w("Sī", null, "sī", "if", "if", "conjunction"),
      w("vir", "nom", "vir", "man", "the man", "nom. sg."),
      w("monet", "verb", "moneō", "warn, advise", "warns", "3rd sg. pres.", { after: "," }),
      w("puerī", "nom", "puer", "boy", "the boys", "nom. pl."),
      w("perīcula", "acc", "perīculum", "danger, risk", "the dangers", "acc. pl."),
      w("vident", "verb", "videō", "see", "(they) see", "3rd pl. pres.", { after: "." })],
      [["if", 0], ["the man", 1], ["warns", 2], ["the boys", 3], ["see", 5], ["the dangers", 4]],
      "If the man warns, the boys see the dangers.",
      ["The boys see the dangers if the man warns."],
      [["the danger", 4, "neuter", "<i>Perīcula</i> ends in <b>-a</b>, but it is neuter: more than one danger. One is <i>perīculum</i>."],
       ["the boy", 3, "number", "That is one boy. <i>Vident</i> ends in <b>-nt</b>: more than one sees, so <i>puerī</i> is plural."]],
      ["if", "<i>Sī</i> starts the “if” part: <i>Sī vir monet</i>. The other half says what happens then."],
      [{ say: "Look at the verbs, <i>monet</i> and <i>vident</i>. Which one is in the part with <i>Sī</i>?" },
       { say: "<i>Perīcula</i> comes from <i>perīculum</i>. One danger or more?", eliminates: "neuter" }],
      "<i>Sī</i> goes with <i>monet</i>: if the man warns. Then <i>vident</i>, <b>-nt</b>: the boys see the dangers."),

    q(12, [
      w("Oculī", "nom", "oculus", "eye", "eyes", "nom. pl."),
      w("puellae", "gen", "puella", "girl", "the girl’s", "gen. sg."),
      w("bellī", "pred", "bellus", "pretty, handsome, charming", "pretty", "nom. pl.", { of: 0 }),
      w("sunt", "verb", "sum", "be", "(they) are", "3rd pl. pres.", { after: "." })],
      [["the girl’s", 1], ["eyes", 0], ["are", 3], ["pretty", 2]],
      "The girl’s eyes are pretty.",
      null,
      [["of war", 2, "meaning", "<i>Bellī</i> of <i>bellum</i> would be “of war”. But this <i>bellī</i> stands with <i>sunt</i> and ends like <i>Oculī</i>: pretty."],
       ["eye", 0, "number", "<i>Oculī</i> ends in <b>-ī</b>, and <i>sunt</i> is “are”: more than one eye. One eye is <i>oculus</i>."],
       ["is", 3, "number", "<i>Sunt</i> is “are”: more than one. “Is” would be <i>est</i>."]],
      ["order", "Say whose eyes first, <i>puellae</i>, then <i>Oculī</i> and <i>sunt</i>. Last, what the eyes are: pretty."],
      [{ say: "Look at the verb: <i>sunt</i>, “are”. One eye, or more?", eliminates: "number" },
       { say: "<i>Bellī</i> ends like <i>Oculī</i>. Does it say what the eyes are?" }],
      "Find the word <i>bellī</i> matches: <i>Oculī</i>, eyes, masculine plural. Here, with <i>sunt</i>, it says what the eyes are: <b>pretty</b>."),

    q(13, [
      w("Mora", "nom", "mora", "delay", "delay", "nom. sg."),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres."),
      w("exitium", "pred", "exitium", "destruction, ruin", "the ruin", "nom. sg."),
      w("cōnsiliī", "gen", "cōnsilium", "plan, advice", "of a plan", "gen. sg."),
      w("bonī", "gen", "bonus", "good, kind", "good", "gen. sg.", { of: 3, after: "." })],
      [["delay", 0], ["is", 1], ["the ruin", 2], ["of a good plan", [3, 4]]],
      "Delay is the ruin of a good plan.",
      ["The ruin of a good plan is delay."],
      [["are", 1, "number", "<i>Est</i> is “is”: one subject, <i>Mora</i>. “Are” would be <i>sunt</i>."],
       ["the good ruin", [2, 4], "describes", "<i>Bonī</i> ends like <i>cōnsiliī</i>: a good plan. A good ruin would be <i>exitium bonum</i>."],
       ["of good plans", [3, 4], "noun-number", "<i>Cōnsiliī bonī</i> ends in <b>-ī</b>: one plan. “Of good plans” would be <i>cōnsiliōrum bonōrum</i>."]],
      ["order", "Say the subject first: <i>Mora</i>, delay, then <i>est</i>. After it, what delay is: the ruin of a good plan."],
      [{ say: "Look at the verb: <i>est</i>, “is”. One subject, or more?", eliminates: "number" },
       { say: "<i>Bonī</i> ends like which word: <i>exitium</i> or <i>cōnsiliī</i>?" }],
      "Start with <i>est</i>: its subject is <i>Mora</i>. The noun that says what <i>Mora</i> is stays nominative: <i>exitium</i>, <b>the ruin</b>."),

    q(14, [
      w("Nihil", "nom", "nihil", "nothing", "nothing", "nom. sg."),
      w("sine", null, "sine", "without", "without", "preposition"),
      w("cūrā", "abl", "cūra", "care, attention", "care", "abl. sg."),
      w("bonum", "pred", "bonus", "good, kind", "good", "nom. sg.", { of: 0 }),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres.", { after: "." })],
      [["nothing", 0], ["is", 4], ["good", 3], ["without care", [1, 2]]],
      "Nothing is good without care.",
      ["Without care nothing is good.", "Nothing without care is good.", "Nothing good is without care."],
      [["with care", [1, 2], "preposition", "<i>Sine</i> is “without”: nothing is good <u>without</u> care."],
       ["without cares", [1, 2], "noun-number", "<i>Cūrā</i> ends in <b>-ā</b>: one care. “Without cares” would be <i>sine cūrīs</i>."],
       ["are", 4, "number", "<i>Est</i> is “is”: one subject, <i>Nihil</i>. “Are” would be <i>sunt</i>."]],
      ["order", "Say the subject first, <i>Nihil</i>, then <i>est</i> and what nothing is: good. <i>Sine cūrā</i> may stand in more than one place."],
      [{ say: "Look at the verb: <i>est</i>, “is”. One subject, or more?", eliminates: "number" },
       { say: "<i>Nihil</i> never changes its form, and it is neuter. Which word matches it?" }],
      "Find what <i>bonum</i> matches: <i>Nihil</i>, “nothing”, a neuter that never changes its form. So <i>bonum</i> is neuter too: <b>is good</b>.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["4t"] = {
    chapter: 4, grade: 6,
    method: [
      { title: "Read the verb", text: "Its ending tells who and how many. A form of sum takes no object." },
      { title: "Find the subject", text: "The subject matches the verb. After sum, the word that says what the subject is stays nominative." },
      { title: "Say it in English", text: "Who, does what, to whom, in plain English. A neuter -a is more than one thing." }
    ],
    wordList: {
      groups: [
        { title: "Other nouns", items: [
          { la: "bellum, bellī", note: "n.", en: "war" },
          { la: "exitium, exitiī", note: "n.", en: "destruction, ruin" },
          { la: "mora, morae", note: "f.", en: "delay" },
          { la: "nihil", note: "n.", en: "nothing (its form never changes)" },
          { la: "oculus, oculī", note: "m.", en: "eye" },
          { la: "patria, patriae", note: "f.", en: "fatherland, native land, (one’s) country" },
          { la: "vir, virī", note: "m.", en: "man, hero" }
        ] },
        { title: "More verbs", items: [
          { la: "iuvō, iuvāre, iūvī, iūtum", en: "to help, to aid, to assist; to please" },
          { la: "moneō, monēre, monuī, monitum", en: "to remind, to advise, to warn" }
        ] },
        { title: "More describing words", items: [
          { la: "bellus, bella, bellum", en: "pretty, handsome, charming" },
          { la: "paucī, paucae, pauca", en: "few, a few (usually plural; paucī alone: few people)" },
          { la: "stultus, stulta, stultum", en: "foolish; (as a noun) a fool" }
        ] },
        { title: "Other words", items: [
          { la: "dē", note: "preposition (takes the ablative)", en: "down from, from; about, concerning" },
          { la: "sī", en: "if" }
        ] }
      ]
    },
    files: [{
      id: "c4-say", n: 5, title: "Say It in English",
      blurb: "Read the Latin and build the English: who is what, and how many.",
      briefing: [
        { mood: "wave", say: "A sentence in Latin, and English words to build it with. Some of the words are traps." },
        { mood: "point", show: "recap", say: "My method: the verb first, then the subject that matches it, then the rest." },
        { mood: "think", say: "<i>Dōna</i> ends in <b>-a</b>, but it is neuter: gifts, more than one. And after <i>est</i>, the word that says what the subject is stays nominative." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "Its ending: who and how many? A form of sum takes no object." },
        { k: "nom", text: "After est or sunt, what the subject is stays nominative." },
        { k: "acc", text: "A neuter -a is more than one thing: dōna, gifts." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
