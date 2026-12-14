/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 7 (6th grade, Latin IA), add-on "7t".
 *
 * This file is DATA ONLY. It sets window.CD_MORE["7t"] and has no other effect. The game loads it with the
 * files of chapter 7 (chapter 7's entry in js/courses.js names it in more) and adds its file after them: the
 * file comes after the chapter's own files and the add-on "7b", and the word list below is joined to chapter 7's
 * list.
 *
 * Strings named say / why and the clue texts may contain the inline tags <b>, <i> and <u> only. Everything
 * else is plain text: the file title and blurb, recap items, the method, the tiles, the translation and its
 * other orders (also), a word's g, en and f. (A word-list group whose title is a title of chapter 7's own
 * list joins that group; the others are added after it.)
 *
 * Shape: the file has the shape of the files of CD_DATA (see the header of js/data.js). Its questions are of
 * type "sentence" with kind "translate": a short Latin sentence (words) and a tray of English word tiles.
 *   tiles        the right English, tile by tile, in order: { t: text, w: the index (or indexes) in words
 *                of the Latin word it reads }
 *   translation  the tiles as one sentence (a capital, commas, the final mark); also: the same tiles in
 *                another right order
 *   decoys       wrong tiles { t, w, k, say }: each the reading a child gives one word when one point goes
 *                wrong; k is the slip (number, person, infinitive, noun-number, whose, to-whom, describes,
 *                neuter, predicate, substantive, tense), say is what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in a wrong order (who-whom,
 *                describes, if or order)
 * Each word has its dictionary meaning g (shown on a tap before the answer, so it never tells a form), its
 * meaning in this sentence en and its form f (both shown after the answer). A describing word has of, the
 * index of its noun in words (for a word after sum, its subject). The job "pred" is chapter 7's own.
 *
 * CD_MORE["7t"] = {
 *   chapter: 7, grade: 6,
 *   method: [{ title, text }],                                         // the method of the file below
 *   wordList: { groups: [{ title, items: [{ la, note?, en }] }] },   // only the entries chapter 7's lists lack
 *   files: [
 *     c7-say  Say It in English: read the Latin as in the homework and build the English from word tiles;
 *             the third declension (rēx, rēgis: rēgī "to the king", rēgis "of the king", rēgēs "the kings";
 *             homō, the nominative, not "to the man"); neuters in -a (nōmina, tempora); a describing word that
 *             does not rhyme with its noun (rēgis bonī); post "behind"; novus "strange"; audeō with an
 *             infinitive (audēbis).
 *   ]
 * }
 *
 * Words: chapters 1 to 7 of the vocabulary file only (never necō). Every lemma is a headword of that file letter
 * for letter. Forms: the present, imperfect and future of the first and second conjugations, of sum, possum and
 * audeō; the present infinitive; the first, second and third declensions.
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
    var o = { id: "c7-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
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
      w("Homō", "nom", "homō", "human being, man", "the man", "nom. sg."),
      w("terram", "acc", "terra", "earth, ground, land", "the land", "acc. sg."),
      w("amat", "verb", "amō", "love, like", "loves", "3rd sg. pres.", { after: "." })],
      [["the man", 0], ["loves", 2], ["the land", 1]],
      "The man loves the land.",
      null,
      [["to the man", 0, "to-whom", "<i>Homō</i> is the nominative, the one who loves: its base is in <i>hominis</i>. “To the man” would be <i>hominī</i>."],
       ["love", 2, "number", "<i>Amat</i> ends in <b>-t</b>: one loves the land. “Love” would be <i>amant</i>, with <b>-nt</b>."],
       ["the lands", 1, "noun-number", "<i>Terram</i> ends in <b>-am</b>: one land. More than one would be <i>terrās</i>."]],
      ["who-whom", "<i>Terram</i> ends in <b>-am</b>: the land is what he loves. The one who loves it is <i>Homō</i>."],
      [{ say: "Look at the verb’s ending: <i>amat</i>. One doer or more than one?", eliminates: "number" },
       { say: "<i>Homō</i> ends in <b>-ō</b>, like <i>amīcō</i>. But which case is a third-declension word that ends so?" }],
      "<i>Amat</i>, <b>-t</b>: one, <i>Homō</i>, the nominative of <i>homō</i>, <i>hominis</i>. <i>Terram</i>, with <b>-am</b>, is the land he loves."),

    q(2, [
      w("Tyrannum", "acc", "tyrannus", "tyrant, absolute ruler", "the tyrant", "acc. sg."),
      w("monēre", "verb", "moneō", "warn, advise", "to warn", "infinitive"),
      w("audēbis", "verb", "audeō", "dare", "you (sg.) will dare", "2nd sg. fut.", { after: "." })],
      [["you (sg.) will dare", 2], ["to warn", 1], ["the tyrant", 0]],
      "You (sg.) will dare to warn the tyrant.",
      null,
      [["he / she / it will dare", 2, "person", "<i>Audēbis</i> ends in <b>-s</b>: “you (sg.)”. “He / she / it will dare” would be <i>audēbit</i>, with <b>-t</b>."],
       ["you (sg.) warn", 1, "infinitive", "<i>Monēre</i>, with <b>-re</b>, has no person: it says what you (sg.) will dare to do. To warn."],
       ["you (sg.) dare", 2, "tense", "<i>Audēbis</i> has <b>-bi-</b>: the future, “you (sg.) will dare”. “You (sg.) dare” would be <i>audēs</i>."]],
      ["who-whom", "<i>Tyrannum</i>, with <b>-um</b>, is the one warned. The one who dares is in the verb: <i>audēbis</i>, you (sg.)."],
      [{ say: "Look at the verb with a person ending: <i>audēbis</i>. Who dares, and when?", eliminates: "person" },
       { say: "<i>Monēre</i> ends in <b>-re</b>. Can it have a person of its own?" }],
      "<i>Audēbis</i>: <b>-bi-</b> is “will”, <b>-s</b> “you (sg.)”. <i>Monēre</i>, with <b>-re</b>, says what you (sg.) will dare to do. <i>Tyrannum</i> is warned."),

    q(3, [
      w("Rēgī", "dat", "rēx", "king", "to the king", "dat. sg."),
      w("multa", "acc", "multus", "much, many", "many things", "acc. pl."),
      w("dēbēmus", "verb", "dēbeō", "owe", "we owe", "1st pl. pres.", { after: "." })],
      [["we owe", 2], ["many things", 1], ["to the king", 0]],
      "We owe many things to the king.",
      null,
      [["of the king", 0, "to-whom", "<i>Rēgī</i> ends in <b>-ī</b>: “to the king”. “Of the king” would be <i>rēgis</i>, with <b>-is</b>."],
       ["I owe", 2, "number", "<i>Dēbēmus</i> ends in <b>-mus</b>: “we”, more than one. “I owe” would be <i>dēbeō</i>."],
       ["many people", 1, "substantive", "<i>Multa</i> ends in <b>-a</b>, neuter: many things. Many people would be <i>multōs</i>."]],
      ["order", "Start with who: <i>dēbēmus</i>, we owe. Then what, <i>multa</i>, and last to whom: <i>Rēgī</i>, to the king."],
      [{ say: "Look at the verb’s ending: <i>dēbēmus</i>. Who owes?", eliminates: "number" },
       { say: "<i>Rēgī</i> ends in <b>-ī</b>, <i>rēgis</i> in <b>-is</b>. Which one is “to”?" }],
      "<i>Dēbēmus</i> is “we owe”. <i>Multa</i>, neuter plural, is “many things”, and <i>Rēgī</i>, with <b>-ī</b>, is “to the king”."),

    q(4, [
      w("Nōmina", "nom", "nōmen", "name", "the names", "nom. pl."),
      w("virginum", "gen", "virgō", "maiden", "of the maidens", "gen. pl."),
      w("pulchra", "pred", "pulcher", "beautiful", "beautiful", "nom. pl.", { of: 0 }),
      w("sunt", "verb", "sum", "be, exist", "(they) are", "3rd pl. pres.", { after: "." })],
      [["the names", 0], ["of the maidens", 1], ["are", 3], ["beautiful", 2]],
      "The names of the maidens are beautiful.",
      null,
      [["the name", 0, "neuter", "<i>Nōmina</i> comes from <i>nōmen</i>: here <b>-a</b> is more than one name, a neuter plural."],
       ["is", 3, "number", "<i>Sunt</i> is “are”, for more than one: the names. “Is” would be <i>est</i>."],
       ["of the maiden", 1, "noun-number", "<i>Virginum</i> ends in <b>-um</b>: more than one maiden. One would be <i>virginis</i>."],
       ["the maiden", 1, "whose", "<i>Virginum</i> ends in <b>-um</b> like <i>amīcum</i>, but in the third declension <b>-um</b> is “of” more than one."]],
      ["describes", "<i>Pulchra</i> says what the names are. Say “the names of the maidens are” first, then “beautiful”."],
      [{ say: "Look at the verb: <i>sunt</i>. One thing, or more than one?", eliminates: "number" },
       { say: "<i>Nōmina</i> comes from <i>nōmen</i>. Is <b>-a</b> here one name, or more?" }],
      "<i>Sunt</i> is “are”, more than one: <i>Nōmina</i>, neuter <b>-a</b>, the names. <i>Virginum</i>, <b>-um</b>, is “of the maidens”."),

    q(5, [
      w("Tempora", "acc", "tempus", "time", "times", "acc. pl."),
      w("mala", "acc", "malus", "bad, wicked, evil", "bad", "acc. pl.", { of: 0 }),
      w("tolerāre", "verb", "tolerō", "bear, endure", "endure", "infinitive"),
      w("possumus", "verb", "possum", "be able, can", "we can", "1st pl. pres.", { after: "." })],
      [["we can", 3], ["endure", 2], ["bad times", [0, 1]]],
      "We can endure bad times.",
      null,
      [["a bad time", [0, 1], "neuter", "<i>Tempora</i> comes from <i>tempus</i>: here <b>-a</b> is more than one time. One would be <i>tempus malum</i>."],
       ["we endure", 2, "infinitive", "<i>Tolerāre</i>, with <b>-re</b>, has no person: it goes with <i>possumus</i>. We can endure."],
       ["I can", 3, "number", "<i>Possumus</i> ends in <b>-mus</b>: “we”, more than one. “I can” would be <i>possum</i>."]],
      ["who-whom", "<i>Tempora mala</i> is what we endure. The ones who can are in the verb: <i>possumus</i>, we can."],
      [{ say: "Look at the verb with a person ending: <i>possumus</i>. Who can?", eliminates: "number" },
       { say: "<i>Tempora</i> comes from <i>tempus</i>. Is <b>-a</b> here one time, or more?" }],
      "<i>Possumus</i> is “we can”, and <i>tolerāre</i>, <b>-re</b>, says what we can do. <i>Tempora mala</i>, neuter <b>-a</b>: bad times."),

    q(6, [
      w("Puerī", "nom", "puer", "boy", "the boys", "nom. pl."),
      w("post", null, "post", "after, behind", "behind", "preposition"),
      w("portam", "acc", "porta", "gate, entrance", "the gate", "acc. sg."),
      w("manēbant", "verb", "maneō", "remain, stay", "(they) were staying", "3rd pl. impf.", { after: "." })],
      [["the boys", 0], ["were staying", 3], ["behind the gate", [1, 2]]],
      "The boys were staying behind the gate.",
      ["Behind the gate the boys were staying.", "The boys behind the gate were staying."],
      [["the boy", 0, "number", "That is one boy. <i>Manēbant</i> ends in <b>-nt</b>: more than one, so <i>Puerī</i> is plural."],
       ["will stay", 3, "tense", "<i>Manēbant</i> has <b>-bā-</b>: the past, “were staying”. “Will stay” would be <i>manēbunt</i>."],
       ["behind the gates", [1, 2], "noun-number", "<i>Portam</i> ends in <b>-am</b>: one gate. More than one would be <i>post portās</i>."]],
      ["order", "Start with the subject, <i>Puerī</i>, the boys. Then <i>manēbant</i>, “were staying”, and then where: <i>post portam</i>."],
      [{ say: "Look at the verb: <i>manēbant</i>. <b>-bā-</b> or <b>-bi-</b>? Was it, or will it be?", eliminates: "tense" },
       { say: "<i>Portam</i> ends in <b>-am</b>. One gate, or more?" }],
      "<i>Manēbant</i>: <b>-bā-</b> is “were …ing”, <b>-nt</b> more than one, <i>Puerī</i>. <i>Post portam</i> is “behind the gate”."),

    q(7, [
      w("Rēgēs", "nom", "rēx", "king", "the kings", "nom. pl."),
      w("mōrem", "acc", "mōs", "habit, custom, manner", "custom", "acc. sg."),
      w("antīquum", "acc", "antīquus", "ancient, old-time", "ancient", "acc. sg.", { of: 1 }),
      w("cōnservābant", "verb", "cōnservō", "preserve, maintain", "(they) used to preserve", "3rd pl. impf.", { after: "." })],
      [["the kings", 0], ["used to preserve", 3], ["the ancient custom", [1, 2]]],
      "The kings used to preserve the ancient custom.",
      null,
      [["the king", 0, "number", "That is one king, <i>rēx</i>. <i>Cōnservābant</i> ends in <b>-nt</b>: more than one, <i>Rēgēs</i>."],
       ["the ancient customs", [1, 2], "noun-number", "<i>Mōrem</i> ends in <b>-em</b>: one custom. More than one would be <i>mōrēs antīquōs</i>."],
       ["will preserve", 3, "tense", "<b>-bā-</b> is the past, “used to preserve”. “Will preserve” would be <i>cōnservābunt</i>."]],
      ["who-whom", "<i>Mōrem antīquum</i> ends like an object: the custom is what they kept. The ones who kept it are <i>Rēgēs</i>."],
      [{ say: "Look at the verb: <i>cōnservābant</i>. <b>-bā-</b> or <b>-bi-</b>? Was it, or will it be?", eliminates: "tense" },
       { say: "<i>Mōrem</i> ends in <b>-em</b>, <i>Rēgēs</i> in <b>-ēs</b>. Which one is more than one?" }],
      "<i>Cōnservābant</i>: <b>-bā-</b> is “used to”, <b>-nt</b> more than one, <i>Rēgēs</i>. <i>Mōrem antīquum</i>: one ancient custom."),

    q(8, [
      w("Virtūs", "nom", "virtūs", "courage, virtue", "courage", "nom. sg."),
      w("uxōris", "gen", "uxor", "wife", "the wife’s", "gen. sg."),
      w("rēgēs", "acc", "rēx", "king", "the kings", "acc. pl."),
      w("iuvābat", "verb", "iuvō", "help", "used to help", "3rd sg. impf.", { after: "." })],
      [["the wife’s", 1], ["courage", 0], ["used to help", 3], ["the kings", 2]],
      "The wife’s courage used to help the kings.",
      null,
      [["to the wife", 1, "whose", "<i>Uxōris</i> ends in <b>-is</b>: “of the wife”, the wife’s. “To the wife” would be <i>uxōrī</i>, with <b>-ī</b>."],
       ["the king", 2, "noun-number", "<i>Rēgēs</i> ends in <b>-ēs</b>: more than one king. One would be <i>rēgem</i>."],
       ["will help", 3, "tense", "<i>Iuvābat</i> has <b>-bā-</b>: the past, “used to help”. “Will help” would be <i>iuvābit</i>."]],
      ["who-whom", "<i>Rēgēs</i> could be a subject, but <i>iuvābat</i> ends in <b>-t</b>: the subject is one, <i>Virtūs</i>. The kings get the help."],
      [{ say: "Look at the verb: <i>iuvābat</i>. <b>-bā-</b> or <b>-bi-</b>? Was it, or will it be?", eliminates: "tense" },
       { say: "<i>Rēgēs</i> ends in <b>-ēs</b>: subject or object? Which noun matches <i>iuvābat</i>?" }],
      "<i>Iuvābat</i>: <b>-bā-</b> is “used to”, <b>-t</b> is one, <i>Virtūs</i>. <i>Uxōris</i>, <b>-is</b>, is the wife’s, and <i>rēgēs</i> get the help."),

    q(9, [
      w("Rēgīna", "nom", "rēgīna", "queen", "the queen", "nom. sg."),
      w("mōrēs", "acc", "mōs", "habit, custom, manner", "customs", "acc. pl."),
      w("novōs", "acc", "novus", "new, strange", "strange", "acc. pl.", { of: 1 }),
      w("nōn", null, "nōn", "not", "not", "adverb"),
      w("amat", "verb", "amō", "love, like", "likes", "3rd sg. pres.", { after: "." })],
      [["the queen", 0], ["does not like", [3, 4]], ["strange customs", [1, 2]]],
      "The queen does not like strange customs.",
      null,
      [["the queens", 0, "number", "That is more than one queen. <i>Amat</i> ends in <b>-t</b>: one, <i>Rēgīna</i>."],
       ["will not like", [3, 4], "tense", "<i>Amat</i> is the present: “does not like”. “Will not like” would be <i>nōn amābit</i>, with <b>-bi-</b>."],
       ["a strange custom", [1, 2], "noun-number", "<i>Mōrēs</i> ends in <b>-ēs</b>: more than one custom. One would be <i>mōrem novum</i>."]],
      ["who-whom", "<i>Mōrēs novōs</i> is what she does not like: <i>novōs</i>, <b>-ōs</b>, shows an object. The one who does not like them is <i>Rēgīna</i>."],
      [{ say: "Look at the verb’s ending: <i>amat</i>. One doer or more than one?", eliminates: "number" },
       { say: "<i>Novōs</i> ends in <b>-ōs</b>. What does that tell about <i>mōrēs</i>?" }],
      "<i>Nōn amat</i>, <b>-t</b>: one, <i>Rēgīna</i>. <i>Mōrēs</i> could be a subject, but <i>novōs</i>, <b>-ōs</b>, shows the object: strange customs."),

    q(10, [
      w("Labor", "nom", "labor", "labor, work, toil", "the work", "nom. sg."),
      w("rēgis", "gen", "rēx", "king", "of the king", "gen. sg."),
      w("bonī", "gen", "bonus", "good, kind", "good", "gen. sg.", { of: 1 }),
      w("cīvitātem", "acc", "cīvitās", "state, citizenship", "the state", "acc. sg."),
      w("iuvat", "verb", "iuvō", "help", "helps", "3rd sg. pres.", { after: "." })],
      [["the work", 0], ["of the good king", [1, 2]], ["helps", 4], ["the state", 3]],
      "The work of the good king helps the state.",
      null,
      [["the good work", [0, 2], "describes", "<i>Bonī</i> is genitive, like <i>rēgis</i>: the good one is the king. Good work would be <i>labor bonus</i>."],
       ["of the kings", 1, "noun-number", "<i>Rēgis</i> ends in <b>-is</b>, but it is one king: “of the king”. “Of the kings” would be <i>rēgum</i>."],
       ["to the good king", [1, 2], "whose", "<i>Rēgis</i> ends in <b>-is</b>: “of the king”. “To the good king” would be <i>rēgī bonō</i>."]],
      ["who-whom", "<i>Cīvitātem</i> ends in <b>-em</b>: the state is the one helped. What helps it is <i>Labor</i>."],
      [{ say: "Look at the verb’s ending: <i>iuvat</i>. Which noun is one, and nominative?" },
       { say: "<i>Rēgis</i> ends in <b>-is</b>. Is that “of” or “to”?", eliminates: "whose" }],
      "<i>Iuvat</i>, <b>-t</b>: <i>Labor</i> helps. <i>Rēgis bonī</i> are both genitive, “of the good king”, and <i>cīvitātem</i> gets the help."),

    q(11, [
      w("Rēx", "nom", "rēx", "king", "the king", "nom. sg."),
      w("novus", "nom", "novus", "new, strange", "new", "nom. sg.", { of: 0 }),
      w("cīvitātī", "dat", "cīvitās", "state, citizenship", "to the state", "dat. sg."),
      w("nostrae", "dat", "noster", "our, ours", "our", "dat. sg.", { of: 2 }),
      w("pācem", "acc", "pāx", "peace", "peace", "acc. sg."),
      w("dabit", "verb", "dō", "give, offer", "will give", "3rd sg. fut.", { after: "." })],
      [["the new king", [0, 1]], ["will give", 5], ["peace", 4], ["to our state", [2, 3]]],
      "The new king will give peace to our state.",
      null,
      [["of our state", [2, 3], "to-whom", "<i>Cīvitātī</i> ends in <b>-ī</b>: “to the state”. “Of our state” would be <i>cīvitātis nostrae</i>."],
       ["the new kings", [0, 1], "number", "That is more than one king. <i>Dabit</i> ends in <b>-t</b>: one, <i>Rēx novus</i>."],
       ["was giving", 5, "tense", "<i>Dabit</i> has <b>-bi-</b>: the future, “will give”. “Was giving” would be <i>dabat</i>."]],
      ["who-whom", "<i>Pācem</i> ends in <b>-em</b>: peace is what he gives. The one who gives it is <i>Rēx novus</i>."],
      [{ say: "Look at the verb: <i>dabit</i>. <b>-bi-</b> or <b>-bā-</b>? Was it, or will it be?", eliminates: "tense" },
       { say: "<i>Cīvitātī</i> ends in <b>-ī</b>. Is that “to” or “of”?" }],
      "<i>Dabit</i>: <b>-bi-</b> is “will”, <b>-t</b> is one, <i>Rēx novus</i>. <i>Pācem</i> is what he gives; <i>cīvitātī</i>, <b>-ī</b>, “to the state”."),

    q(12, [
      w("Sī", null, "sī", "if", "if", "conjunction"),
      w("rēx", "nom", "rēx", "king", "the king", "nom. sg."),
      w("bonus", "pred", "bonus", "good, kind", "good", "nom. sg.", { of: 1 }),
      w("est", "verb", "sum", "be, exist", "is", "3rd sg. pres.", { after: "," }),
      w("hominēs", "nom", "homō", "human being, man", "people", "nom. pl."),
      w("valent", "verb", "valeō", "be strong, be well", "(they) are well", "3rd pl. pres.", { after: "." })],
      [["if", 0], ["the king", 1], ["is", 3], ["good", 2], ["people", 4], ["are well", 5]],
      "If the king is good, people are well.",
      ["People are well if the king is good."],
      [["the good king", [1, 2], "predicate", "<i>Bonus</i> goes with <i>est</i>: it says what the king is. If the king is good."],
       ["a person", 4, "number", "That is one. <i>Valent</i> ends in <b>-nt</b>: more than one, <i>hominēs</i>, people."],
       ["is well", 5, "number", "<i>Valent</i> ends in <b>-nt</b>: more than one are well. “Is well” would be <i>valet</i>."]],
      ["if", "The “if” half is <i>Sī rēx bonus est</i>: if the king is good. What follows from it: people are well."],
      [{ say: "Two verbs: <i>est</i> and <i>valent</i>. Which ending is one, and which more than one?", eliminates: "number" },
       { say: "<i>Bonus</i> stands with <i>est</i>. Does it say what the king is?" }],
      "<i>Sī</i> starts the “if” half: if the king is good. <i>Valent</i>, <b>-nt</b>, goes with <i>hominēs</i>: people are well.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["7t"] = {
    chapter: 7, grade: 6,
    method: [
      { title: "Read the verb", text: "Its ending tells who and how many: -t one, -nt more than one. A noun in -ēs can be the subject or the object." },
      { title: "Find the subject", text: "The subject matches the ending. Find the base in the genitive: rēx, rēgis, so rēg-." },
      { title: "Say it in English", text: "Who, does what, to whom, in plain English. Watch the look-alikes: rēgī is “to the king”, rēgis “of the king”." }
    ],
    wordList: {
      groups: [
        { title: "Older nouns (second declension)", items: [
          { la: "tyrannus, tyrannī", note: "m.", en: "absolute ruler, tyrant" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "antīquus, antīqua, antīquum", en: "ancient, old-time" },
          { la: "multus, multa, multum", en: "much, many" },
          { la: "pulcher, pulchra, pulchrum", en: "beautiful, handsome; fine" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "cōnservō, cōnservāre, cōnservāvī, cōnservātum", en: "to preserve, to conserve, to maintain" },
          { la: "dēbeō, dēbēre, dēbuī, dēbitum", en: "to owe; ought, must, should" },
          { la: "maneō, manēre, mānsī, mānsum", en: "to remain, to stay, to abide, to continue" }
        ] },
        { title: "Older little words", items: [
          { la: "sī", en: "if" }
        ] }
      ]
    },
    files: [{
      id: "c7-say", n: 8, title: "Say It in English",
      blurb: "Read the Latin and build the English: kings, queens, names and times.",
      briefing: [
        { mood: "wave", say: "A sentence in Latin, and English words to build it with. Some of the words are traps." },
        { mood: "point", show: "recap", say: "My method: the verb first, its sign and its ending, then the subject that matches it, then the rest: whose, to whom, and which describing word goes with which noun." },
        { mood: "think", say: "The new nouns hide their base: <i>rēx</i>, <i>rēgis</i>. <i>Rēgī</i> is “to the king”, <i>rēgis</i> “of the king”, and <i>nōmina</i>, with a neuter <b>-a</b>, is more than one name." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "The sign tells when: -bā- was or used to, -bi- will." },
        { k: "dat", text: "rēgī, with -ī, is “to the king”; rēgis, with -is, “of the king”." },
        { k: "nom", text: "A neuter -a is more than one: nōmina, the names; tempora, times." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
