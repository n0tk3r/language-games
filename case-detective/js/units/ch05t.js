/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 5 (6th grade, Latin IA), add-on "5t".
 *
 * This file is DATA ONLY. It sets window.CD_MORE["5t"] and has no other effect. The game loads it with the
 * files of chapter 5 (chapter 5's entry in js/courses.js names it in more) and adds its file after them: the
 * file comes after the chapter's own files, and the word list below is joined to chapter 5's list.
 *
 * Strings named say / why and the clue texts may contain the inline tags <b>, <i> and <u> only. Everything
 * else is plain text: the file title and blurb, recap items, the method, the tiles, the translation and its
 * other orders (also), a word's g, en and f. (A word-list group whose title is a title of chapter 5's own
 * list joins that group; the others are added after it.)
 *
 * Shape: the file has the shape of the files of CD_DATA (see the header of js/data.js). Its questions are of
 * type "sentence" with kind "translate": a short Latin sentence (words) and a tray of English word tiles.
 *   tiles        the right English, tile by tile, in order: { t: text, w: the index (or indexes) in words
 *                of the Latin word it reads }
 *   translation  the tiles as one sentence (a capital, commas, the final mark); also: the same tiles in
 *                another right order
 *   decoys       wrong tiles { t, w, k, say }: each the reading a child gives one word when one point goes
 *                wrong; k is the slip (number, tense, person, describes, noun-number, neuter, whose,
 *                who-whom), say is what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in a wrong order (who-whom
 *                or order)
 * Each word has its dictionary meaning g (shown on a tap before the answer, so it never tells a form), its
 * meaning in this sentence en and its form f (both shown after the answer). A describing word has of, the
 * index of its noun in words.
 *
 * CD_MORE["5t"] = {
 *   chapter: 5, grade: 6,
 *   method: [{ title, text }],                                         // the method of the file below
 *   wordList: { groups: [{ title, items: [{ la, note?, en }] }] },   // only the entries chapter 5's list lacks
 *   files: [
 *     c5-say  Say It in English: read the Latin as in the homework and build the English from word tiles;
 *             the verb's sign first (-bā- the past, "was ...ing" or "used to", -bi- the future, "will"),
 *             then its ending, then the subject that matches it; describing words in -er; tē.
 *   ]
 * }
 *
 * Words: chapters 1 to 5 of the vocabulary file only. Every lemma is a headword of that file letter for letter.
 * Forms: the present, imperfect and future of the first and second conjugations, with the present of sum;
 * the first and second declensions.
 * (2.13.2) Sentences c5-say-13 to c5-say-15 use words of the chapter that no question used before: -ne, satis, sī quandō,
 * quandō, adulēscentia, igitur.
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
    var o = { id: "c5-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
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
      w("Nautae", "nom", "nauta", "sailor", "the sailors", "nom. pl."),
      w("patriam", "acc", "patria", "country", "the country", "acc. sg."),
      w("servābant", "verb", "servō", "save, guard", "(they) were guarding", "3rd pl. impf.", { after: "." })],
      [["the sailors", 0], ["were guarding", 2], ["the country", 1]],
      "The sailors were guarding the country.",
      null,
      [["the sailor", 0, "number", "That is one sailor. <i>Servābant</i> ends in <b>-nt</b>: more than one was guarding."],
       ["was guarding", 2, "number", "<i>Servābant</i> ends in <b>-nt</b>: they were guarding. “Was guarding” would be <i>servābat</i>."],
       ["will guard", 2, "tense", "<i>Servābant</i> has <b>-bā-</b>: the past, “were guarding”. “Will guard” would be <i>servābunt</i>."]],
      ["who-whom", "<i>Patriam</i> ends in <b>-am</b>: the country gets guarded. The ones guarding are <i>Nautae</i>."],
      [{ say: "Look at the verb: <b>-bā-</b> or <b>-bi-</b>? Was it, or will it be?", eliminates: "tense" },
       { say: "Now its ending: <b>-t</b> or <b>-nt</b>? One sailor or more than one?" }],
      "<i>Servābant</i>: <b>-bā-</b> is the past, “were …ing”, and <b>-nt</b> is more than one, <i>Nautae</i>."),

    q(2, [
      w("Tē", "acc", "tē", "you, yourself", "you (sg.)", "acc. sg."),
      w("crās", null, "crās", "tomorrow", "tomorrow", "adverb"),
      w("vidēbō", "verb", "videō", "see", "I will see", "1st sg. fut.", { after: "." })],
      [["I will see", 2], ["you (sg.)", 0], ["tomorrow", 1]],
      "I will see you (sg.) tomorrow.",
      ["Tomorrow I will see you (sg.)."],
      [["we will see", 2, "number", "<i>Vidēbō</i> ends in <b>-ō</b>: one person, “I”. “We will see” would be <i>vidēbimus</i>."],
       ["you (sg.) will see", 2, "person", "<i>Vidēbō</i> ends in <b>-ō</b>: “I”. “You (sg.) will see” would be <i>vidēbis</i>."],
       ["I see", 2, "tense", "<i>Vidēbō</i> ends in <b>-bō</b>: the future, “I will see”. “I see” would be <i>videō</i>."]],
      ["who-whom", "<i>Tē</i> is the one seen, “you (sg.)”. The one who sees is in the verb’s ending: <i>vidēbō</i>, “I will see”."],
      [{ say: "Look at the verb’s ending: <b>-bō</b>. Who is seeing?", eliminates: "person" },
       { say: "Before the <b>-ō</b> of <i>vidēbō</i> stands <b>-b-</b>. Now, or later?" }],
      "<i>Vidēbō</i> ends in <b>-bō</b>: “I will see”, the future. <i>Tē</i> is “you (sg.)”, the one seen."),

    q(3, [
      w("Agricola", "nom", "agricola", "farmer", "the farmer", "nom. sg."),
      w("fīliās", "acc", "fīlia", "daughter", "daughters", "acc. pl."),
      w("tuās", "acc", "tuus", "your", "your", "acc. pl.", { of: 1 }),
      w("monēbat", "verb", "moneō", "warn, advise", "was warning", "3rd sg. impf.", { after: "." })],
      [["the farmer", 0], ["was warning", 3], ["your daughters", [1, 2]]],
      "The farmer was warning your daughters.",
      null,
      [["the farmers", 0, "number", "That is more than one farmer. <i>Monēbat</i> ends in <b>-t</b>: one was warning."],
       ["were warning", 3, "number", "<i>Monēbat</i> ends in <b>-t</b>: he was warning. “Were warning” would be <i>monēbant</i>."],
       ["your daughter", [1, 2], "noun-number", "<i>Fīliās tuās</i> ends in <b>-ās</b>: more than one daughter. One would be <i>fīliam tuam</i>."]],
      ["who-whom", "<i>Fīliās</i> ends in <b>-ās</b>: the daughters get the warning. The one warning is <i>Agricola</i>."],
      [{ say: "Look at the verb’s ending: <b>-t</b> or <b>-nt</b>? One doer or more than one?", eliminates: "number" },
       { say: "<i>Fīliās</i> ends in <b>-ās</b>. One daughter or more?" }],
      "<i>Monēbat</i>: <b>-bā-</b> is “was …ing”, and <b>-t</b> is one, <i>Agricola</i>. <i>Fīliās tuās</i> get the warning."),

    q(4, [
      w("Crās", null, "crās", "tomorrow", "tomorrow", "adverb"),
      w("magistrī", "nom", "magister", "teacher", "the teachers", "nom. pl."),
      w("tē", "acc", "tē", "you, yourself", "you (sg.)", "acc. sg."),
      w("laudābunt", "verb", "laudō", "praise", "(they) will praise", "3rd pl. fut.", { after: "." })],
      [["tomorrow", 0], ["the teachers", 1], ["will praise", 3], ["you (sg.)", 2]],
      "Tomorrow the teachers will praise you (sg.).",
      ["The teachers will praise you (sg.) tomorrow."],
      [["the teacher", 1, "number", "That is one teacher. <i>Laudābunt</i> ends in <b>-nt</b>: more than one will praise."],
       ["were praising", 3, "tense", "<i>Laudābunt</i> has <b>-bu-</b>, the future: “will praise”. “Were praising” would be <i>laudābant</i>."]],
      ["who-whom", "<i>Tē</i> is the one praised, “you (sg.)”. The ones who praise are <i>magistrī</i>."],
      [{ say: "Look at the verb: <b>-bu-</b>, not <b>-bā-</b>. Was it, or will it be?", eliminates: "tense" },
       { say: "Which word is the subject of <i>laudābunt</i>: <i>tē</i> or <i>magistrī</i>?" }],
      "<i>Laudābunt</i>: <b>-bu-</b> is the future, and <b>-nt</b> is more than one, <i>magistrī</i>. <i>Tē</i> is “you (sg.)”."),

    q(5, [
      w("Vītam", "acc", "vīta", "life", "the life", "acc. sg."),
      w("fīliī", "gen", "fīlius", "son", "of son", "gen. sg."),
      w("nostrī", "gen", "noster", "our, ours", "our", "gen. sg.", { of: 1 }),
      w("servābimus", "verb", "servō", "save, preserve", "we will save", "1st pl. fut.", { after: "." })],
      [["we will save", 3], ["the life", 0], ["of our son", [1, 2]]],
      "We will save the life of our son.",
      null,
      [["our life", [0, 2], "describes", "<i>Nostrī</i> ends like <i>fīliī</i>, not like <i>Vītam</i>: the son is ours. Our life would be <i>vītam nostram</i>."],
       ["of the son", 1, "describes", "<i>Nostrī</i> goes with <i>fīliī</i>: the son is ours. Read the two together: of our son."],
       ["they will save", 3, "person", "<i>Servābimus</i> ends in <b>-mus</b>: “we”. “They will save” would be <i>servābunt</i>."]],
      ["order", "Start with <i>servābimus</i>, “we will save”. Then <i>Vītam</i>, the life, and then whose: of our son."],
      [{ say: "Look at the verb’s ending: <b>-mus</b>. Who is that?", eliminates: "person" },
       { say: "<i>Nostrī</i> ends in <b>-ī</b>. Which noun ends like it?" }],
      "<i>Servābimus</i>: <b>-bi-</b> is “will”, <b>-mus</b> is “we”. <i>Nostrī</i> matches <i>fīliī</i>: of our son."),

    q(6, [
      w("Poēta", "nom", "poēta", "poet", "the poet", "nom. sg."),
      w("fīliam", "acc", "fīlia", "daughter", "daughter", "acc. sg."),
      w("nostram", "acc", "noster", "our, ours", "our", "acc. sg.", { of: 1 }),
      w("laudābit", "verb", "laudō", "praise", "will praise", "3rd sg. fut.", { after: "." })],
      [["the poet", 0], ["will praise", 3], ["our daughter", [1, 2]]],
      "The poet will praise our daughter.",
      null,
      [["our poet", [0, 2], "describes", "<i>Nostram</i> ends in <b>-am</b>, like <i>fīliam</i>: the daughter is ours. Our poet would be <i>poēta noster</i>."],
       ["the daughter", 1, "describes", "<i>Nostram</i> goes with <i>fīliam</i>: both end in <b>-am</b>. Read the two together: our daughter."],
       ["was praising", 3, "tense", "<i>Laudābit</i> has <b>-bi-</b>: the future, “will praise”. “Was praising” would be <i>laudābat</i>."]],
      ["who-whom", "<i>Fīliam</i> ends in <b>-am</b>: the daughter gets the praise. The one who praises is <i>Poēta</i>."],
      [{ say: "Look at the verb: <i>laudābit</i>. <b>-bi-</b> or <b>-bā-</b>?", eliminates: "tense" },
       { say: "<i>Nostram</i> ends in <b>-am</b>. Which noun ends like it?" }],
      "<i>Laudābit</i>: <b>-bi-</b> is “will”, <b>-t</b> is one, <i>Poēta</i>. <i>Nostram</i> matches <i>fīliam</i>: our daughter."),

    q(7, [
      w("Magistra", "nom", "magister", "teacher", "teacher", "nom. sg."),
      w("nostra", "nom", "noster", "our, ours", "our", "nom. sg.", { of: 0 }),
      w("puerōs", "acc", "puer", "boy", "the boys", "acc. pl."),
      w("malōs", "acc", "malus", "bad, wicked", "bad", "acc. pl.", { of: 2 }),
      w("culpābat", "verb", "culpō", "blame", "used to blame", "3rd sg. impf.", { after: "." })],
      [["our teacher", [0, 1]], ["used to blame", 4], ["the bad boys", [2, 3]]],
      "Our teacher used to blame the bad boys.",
      null,
      [["our teachers", [0, 1], "number", "<i>Magistra nostra</i> is one teacher, and <i>culpābat</i> ends in <b>-t</b>: one used to blame."],
       ["will blame", 4, "tense", "<i>Culpābat</i> has <b>-bā-</b>: the past, “used to blame”. “Will blame” would be <i>culpābit</i>."],
       ["the bad boy", [2, 3], "noun-number", "<i>Puerōs malōs</i> ends in <b>-ōs</b>: more than one boy. One would be <i>puerum malum</i>."]],
      ["who-whom", "<i>Puerōs</i> ends in <b>-ōs</b>: the boys get the blame. The one who blames is <i>Magistra</i>."],
      [{ say: "Look at the verb: <i>culpābat</i>. <b>-bā-</b> or <b>-bi-</b>?", eliminates: "tense" },
       { say: "<i>Puerōs malōs</i> ends in <b>-ōs</b>. One boy or more?" }],
      "<i>Culpābat</i>: <b>-bā-</b> is “used to”, <b>-t</b> is one, <i>Magistra nostra</i>. <i>Puerōs malōs</i> get the blame."),

    q(8, [
      w("Verba", "nom", "verbum", "word", "words", "nom. pl."),
      w("tua", "nom", "tuus", "your", "your", "nom. pl.", { of: 0 }),
      w("puellam", "acc", "puella", "girl", "the girl", "acc. sg."),
      w("nōn", null, "nōn", "not", "not", "adverb"),
      w("terrēbunt", "verb", "terreō", "frighten", "(they) will frighten", "3rd pl. fut.", { after: "." })],
      [["your words", [0, 1]], ["will not frighten", [3, 4]], ["the girl", 2]],
      "Your words will not frighten the girl.",
      null,
      [["your word", [0, 1], "neuter", "<i>Verba</i> comes from <i>verbum</i>: here <b>-a</b> is more than one word. One would be <i>verbum tuum</i>."],
       ["do not frighten", [3, 4], "tense", "<i>Nōn terrēbunt</i> has <b>-bu-</b>: the future, “will not frighten”. “Do not frighten” would be <i>nōn terrent</i>."],
       ["the girls", 2, "noun-number", "<i>Puellam</i> ends in <b>-am</b>: one girl. More than one would be <i>puellās</i>."]],
      ["who-whom", "<i>Puellam</i> ends in <b>-am</b>: the girl is the one not frightened. What does not frighten her is <i>Verba tua</i>."],
      [{ say: "Look at the verb: <i>terrēbunt</i>. <b>-bu-</b> or <b>-bā-</b>? Now, or later?", eliminates: "tense" },
       { say: "<i>Verba</i> comes from <i>verbum</i>. Is <b>-a</b> here one word, or more than one?" }],
      "<i>Nōn terrēbunt</i>: the future, and <b>-nt</b> is more than one, <i>Verba tua</i>. <i>Puellam</i>, with <b>-am</b>, is the girl."),

    q(9, [
      w("Puerī", "nom", "puer", "boy", "the boys", "nom. pl."),
      w("propter", null, "propter", "because of, on account of", "because of", "preposition"),
      w("perīculum", "acc", "perīculum", "danger, risk", "the danger", "acc. sg."),
      w("nōn", null, "nōn", "not", "not", "adverb"),
      w("manēbunt", "verb", "maneō", "remain, stay", "(they) will stay", "3rd pl. fut.", { after: "." })],
      [["the boys", 0], ["will not stay", [3, 4]], ["because of the danger", [1, 2]]],
      "The boys will not stay because of the danger.",
      ["Because of the danger, the boys will not stay.", "The boys, because of the danger, will not stay."],
      [["the boy", 0, "number", "That is one boy. <i>Manēbunt</i> ends in <b>-nt</b>: more than one will stay."],
       ["were not staying", [3, 4], "tense", "<i>Manēbunt</i> has <b>-bu-</b>: the future. “Were not staying” would be <i>nōn manēbant</i>."]],
      ["order", "Start with the doers, <i>Puerī</i>, and <i>nōn manēbunt</i>. Then why: <i>propter perīculum</i>."],
      [{ say: "Look at the verb: <i>manēbunt</i>. <b>-bu-</b> or <b>-bā-</b>? Was it, or will it be?", eliminates: "tense" },
       { say: "<i>Manēbunt</i> ends in <b>-nt</b>. One boy or more than one?" }],
      "<i>Manēbunt</i>: the future, and <b>-nt</b> is more than one, <i>Puerī</i>. <i>Propter perīculum</i>: because of the danger."),

    q(10, [
      w("Mē", "acc", "mē", "me, myself", "me", "acc. sg."),
      w("monēbis", "verb", "moneō", "warn, advise", "you (sg.) will warn", "2nd sg. fut.", { after: "," }),
      w("et", null, "et", "and", "and", "conjunction"),
      w("cōgitābō", "verb", "cōgitō", "think, ponder", "I will think", "1st sg. fut.", { after: "." })],
      [["you (sg.) will warn", 1], ["me", 0], ["and", 2], ["I will think", 3]],
      "You (sg.) will warn me, and I will think.",
      null,
      [["you (sg.) warn", 1, "tense", "<i>Monēbis</i> has <b>-bi-</b>: the future, “you (sg.) will warn”. “You (sg.) warn” would be <i>monēs</i>."],
       ["we will think", 3, "number", "<i>Cōgitābō</i> ends in <b>-bō</b>: one person, “I”. “We will think” would be <i>cōgitābimus</i>."],
       ["I", 0, "who-whom", "<i>Mē</i> is “me”, the one who gets the warning. “I” is in the ending of <i>cōgitābō</i>."]],
      ["order", "First the warning, in English order: <i>Mē monēbis</i>, “you (sg.) will warn me”. Then <i>et cōgitābō</i>, “and I will think”."],
      [{ say: "Look at the two verbs: <i>monēbis</i> ends in <b>-s</b>, <i>cōgitābō</i> in <b>-ō</b>. Who does each?", eliminates: "number" },
       { say: "Both verbs have <b>-b-</b> before the ending: <i>monēbis</i>, <i>cōgitābō</i>. Now, or later?" }],
      "<i>Monēbis</i>, <b>-bi-</b> and <b>-s</b>: “you (sg.) will warn”, and <i>Mē</i> gets the warning. <i>Cōgitābō</i>, <b>-bō</b>: “I will think”."),

    q(11, [
      w("Tum", null, "tum", "then, at that time", "then", "adverb"),
      w("amīcī", "nom", "amīcus", "friend", "friends", "nom. pl."),
      w("tuī", "nom", "tuus", "your", "your", "nom. pl.", { of: 1 }),
      w("multam", "acc", "multus", "much, many", "much", "acc. sg.", { of: 4 }),
      w("pecūniam", "acc", "pecūnia", "money", "money", "acc. sg."),
      w("habēbant", "verb", "habeō", "have, hold", "(they) used to have", "3rd pl. impf.", { after: "." })],
      [["then", 0], ["your friends", [1, 2]], ["used to have", 5], ["much money", [3, 4]]],
      "Then your friends used to have much money.",
      ["Your friends used to have much money then.", "Your friends then used to have much money."],
      [["your friend", [1, 2], "number", "That is one friend. <i>Habēbant</i> ends in <b>-nt</b>: more than one, <i>amīcī tuī</i>."],
       ["of your friend", [1, 2], "whose", "<i>Amīcī tuī</i> looks like “of your friend”, but <i>habēbant</i>, with <b>-nt</b>, needs a subject: your friends."],
       ["will have", 5, "tense", "<i>Habēbant</i> has <b>-bā-</b>: the past, “used to have”. “Will have” would be <i>habēbunt</i>."]],
      ["who-whom", "<i>Pecūniam</i> ends in <b>-am</b>: the money is what they had. The ones who had it are <i>amīcī tuī</i>."],
      [{ say: "Look at the verb: <i>habēbant</i>. <b>-bā-</b> or <b>-bi-</b>? Was it, or will it be?", eliminates: "tense" },
       { say: "<i>Habēbant</i> ends in <b>-nt</b>. Which words are its subject?" }],
      "<i>Habēbant</i>: <b>-bā-</b> is “used to”, <b>-nt</b> more than one, <i>amīcī tuī</i>. <i>Multam pecūniam</i>: much money."),

    q(12, [
      w("Virī", "nom", "vir", "man", "men", "nom. pl."),
      w("līberī", "nom", "līber", "free", "free", "nom. pl.", { of: 0 }),
      w("patriam", "acc", "patria", "country", "country", "acc. sg."),
      w("nostram", "acc", "noster", "our, ours", "our", "acc. sg.", { of: 2 }),
      w("crās", null, "crās", "tomorrow", "tomorrow", "adverb"),
      w("iuvābunt", "verb", "iuvō", "help", "(they) will help", "3rd pl. fut.", { after: "." })],
      [["tomorrow", 4], ["free men", [0, 1]], ["will help", 5], ["our country", [2, 3]]],
      "Tomorrow free men will help our country.",
      ["Free men will help our country tomorrow."],
      [["a free man", [0, 1], "number", "That is one man. <i>Iuvābunt</i> ends in <b>-nt</b>: more than one, <i>Virī līberī</i>."],
       ["were helping", 5, "tense", "<i>Iuvābunt</i> has <b>-bu-</b>: the future, “will help”. “Were helping” would be <i>iuvābant</i>."],
       ["our countries", [2, 3], "noun-number", "<i>Patriam nostram</i> ends in <b>-am</b>: one country. More than one would be <i>patriās nostrās</i>."]],
      ["who-whom", "<i>Patriam nostram</i> ends in <b>-am</b>: our country gets the help. The helpers are <i>Virī līberī</i>."],
      [{ say: "Look at the verb: <i>iuvābunt</i>. <b>-bu-</b> or <b>-bā-</b>? Was it, or will it be?", eliminates: "tense" },
       { say: "<i>Virī līberī</i> ends in <b>-ī</b>, <i>iuvābunt</i> in <b>-nt</b>. One man or more?" }],
      "<i>Iuvābunt</i>: the future, <b>-nt</b> more than one, <i>Virī līberī</i>. <i>Patriam nostram</i> gets the help."),

    q(13, [
      w("Valēbitisne", "verb", "valeō", "be strong, be well", "will you (pl.) be well", "2nd pl. fut.", { ne: true }),
      w("satis", null, "satis", "enough", "enough", "adverb"),
      w("crās", null, "crās", "tomorrow", "tomorrow", "adverb", { after: "?" })],
      [["will you (pl.) be well", 0], ["enough", 1], ["tomorrow", 2]],
      "Will you (pl.) be well enough tomorrow?",
      ["Tomorrow will you (pl.) be well enough?"],
      [["will you (sg.) be well", 0, "number", "<i>Valēbitis</i> ends in <b>-tis</b>: more than one, “you (pl.)”. “Will you (sg.) be well” would be <i>valēbisne</i>."],
       ["were you (pl.) well", 0, "tense", "<i>Valēbitis</i> has <b>-bi-</b>: the future, “will”. “Were you (pl.) well” would be <i>valēbātisne</i>, with <b>-bā-</b>."]],
      ["order", "Keep “will you (pl.) be well” and <i>satis</i>, “enough”, together. <i>Crās</i>, “tomorrow”, goes at one end."],
      [{ say: "Take <i>-ne</i> off the verb: <i>valēbitis</i>. Read its sign and its ending.", eliminates: "tense" },
       { say: "The first word ends in <i>-ne</i>, the sentence in a question mark. What kind of sentence is it?" }],
      "<i>-ne</i> on the first word makes a yes-or-no question. Take it off: <i>valēbitis</i>, <b>-bi-</b> and <b>-tis</b>, “will you (pl.) be well”. <i>Satis</i>: “enough”."),

    q(14, [
      w("Sī", null, "sī", "if", "if", "conjunction"),
      w("quandō", null, "quandō", "when", "ever", "adverb"),
      w("errās", "verb", "errō", "wander; err, make a mistake", "you (sg.) err", "2nd sg. pres.", { after: "," }),
      w("tē", "acc", "tē", "you, yourself", "you (sg.)", "acc. sg."),
      w("moneō", "verb", "moneō", "warn, advise", "I warn", "1st sg. pres.", { after: "." })],
      [["if", 0], ["ever", 1], ["you (sg.) err", 2], ["I warn", 4], ["you (sg.)", 3]],
      "If ever you (sg.) err, I warn you (sg.).",
      ["I warn you (sg.) if ever you (sg.) err."],
      [["I err", 2, "person", "<i>Errās</i> ends in a lone <b>-s</b>: “you (sg.)”. “I err” would be <i>errō</i>, with <b>-ō</b>."],
       ["you (pl.) err", 2, "number", "<i>Errās</i> ends in a lone <b>-s</b>: one person, “you (sg.)”. “You (pl.) err” would be <i>errātis</i>."],
       ["we warn", 4, "number", "<i>Moneō</i> ends in <b>-ō</b>: one person, “I”. “We warn” would be <i>monēmus</i>, with <b>-mus</b>."]],
      ["if", "<i>Sī quandō</i>, “if ever”, opens its part: “if ever you (sg.) err”. <i>Tē moneō</i> is “I warn you (sg.)”."],
      [{ say: "Look at the two verbs: <i>errās</i> ends in <b>-s</b>, <i>moneō</i> in <b>-ō</b>. Who does each?", eliminates: "person" },
       { say: "<i>Sī</i> is “if”. What does <i>quandō</i> add right after it?" }],
      "Read <i>sī quandō</i> together: “if ever”. A verb’s lone <b>-s</b> is “you (sg.)”, its <b>-ō</b> “I”: <i>errās</i>, you (sg.) err, make a mistake; <i>moneō</i>, I warn."),

    /* igitur never stands first in its sentence */
    q(15, [
      w("Adulēscentia", "nom", "adulēscentia", "youth, youthfulness", "youth", "nom. sg."),
      w("igitur", null, "igitur", "therefore, consequently", "therefore", "conjunction"),
      w("nōn", null, "nōn", "not", "not", "adverb"),
      w("manēbit", "verb", "maneō", "remain, stay", "will remain", "3rd sg. fut.", { after: "." })],
      [["therefore", 1], ["youth", 0], ["will not remain", [2, 3]]],
      "Therefore youth will not remain.",
      ["Youth, therefore, will not remain."],
      [["was not remaining", [2, 3], "tense", "<i>Manēbit</i> has <b>-bi-</b>: the future, “will”. “Was not remaining” would be <i>nōn manēbat</i>, with <b>-bā-</b>."],
       ["I will not remain", [2, 3], "person", "<i>Manēbit</i> ends in <b>-t</b>: it is <i>Adulēscentia</i> that will not remain. “I will not remain” would be <i>nōn manēbō</i>."],
       ["of youth", 0, "whose", "<i>Adulēscentia</i> ends in <b>-a</b>: the subject. “Of youth” would be <i>adulēscentiae</i>."]],
      ["order", "In English “therefore” often comes first: “Therefore youth …”. In Latin <i>igitur</i> never stands first."],
      [{ say: "Look at the verb: <i>manēbit</i>. <b>-bi-</b> or <b>-bā-</b>? Was it, or will it be?", eliminates: "tense" },
       { say: "<i>Igitur</i> means “therefore”. In Latin it never stands first. Where does English put it?" }],
      "<i>Igitur</i>, “therefore”, never stands first in Latin; English often starts with it. <i>Manēbit</i>: <b>-bi-</b>, the future, and <b>-t</b>, one: <i>Adulēscentia</i>, youth.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["5t"] = {
    chapter: 5, grade: 6,
    method: [
      { title: "Read the verb", text: "Its sign tells when: -bā- was or used to, -bi- will. Its ending tells who and how many." },
      { title: "Find the subject", text: "The subject matches the ending: amīcus with -t, amīcī with -nt. Then the object, then the rest." },
      { title: "Say it in English", text: "Who, does what, to whom, and when, in plain English." }
    ],
    wordList: {
      groups: [
        { title: "More nouns", items: [
          { la: "vīta, vītae", note: "f.", en: "life; mode of life" },
          { la: "vir, virī", note: "m.", en: "man, hero" },
          { la: "adulēscentia, adulēscentiae", note: "f.", en: "youth, young manhood; youthfulness" }
        ] },
        { title: "More verbs", items: [
          { la: "maneō, manēre, mānsī, mānsum", en: "to remain, stay, abide, continue" },
          { la: "cōgitō, cōgitāre, cōgitāvī, cōgitātum", en: "to think, to ponder, to consider, to plan" }
        ] },
        { title: "More describing words", items: [
          { la: "malus, mala, malum", en: "bad, wicked, evil" }
        ] },
        { title: "More words", items: [
          { la: "propter", note: "preposition (takes the accusative)", en: "because of, on account of" },
          { la: "et", en: "and; even" },
          { la: "-ne", note: "added to the first word", en: "makes a yes-or-no question" },
          { la: "satis", note: "indecl.", en: "enough, sufficient, sufficiently (its form never changes)" },
          { la: "quandō", en: "when" },
          { la: "sī", en: "if" },
          { la: "sī quandō", en: "if ever" },
          { la: "igitur", note: "never the first word", en: "therefore, consequently" }
        ] }
      ]
    },
    files: [{
      id: "c5-say", n: 5, title: "Say It in English",
      blurb: "Read the Latin and build the English: who, how many and when.",
      briefing: [
        { mood: "wave", say: "A sentence in Latin, and English words to build it with. Some of the words are traps." },
        { mood: "point", show: "recap", say: "My method: the verb first, its sign and its ending, then the subject that matches it, then the rest." },
        { mood: "think", say: "<b>-bā-</b> is the past: <i>laudābat</i>, “was praising” or “used to praise”. <b>-bi-</b> is the future: <i>laudābit</i>, “will praise”." },
        { mood: "think", say: "Your class’s “you all” is my “you (pl.)”. And <b>-ne</b> on the end of the first word makes the sentence a yes-or-no question." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "Its sign: -bā- was or used to, -bi- will. Its ending: who and how many?" },
        { k: "nom", text: "The subject matches the ending: amīcus with -t, amīcī with -nt." },
        { k: "acc", text: "Then what gets the action, then whose and to whom." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
