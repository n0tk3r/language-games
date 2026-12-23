/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 18 (8th grade, Latin II), add-on "18t" (2.21).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["18t"] and has no other effect. The game loads it with the
 * files of chapter 18 (chapter 18's entry in js/courses.js names it in more) and adds its file after them: the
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
 *                wrong; k is the slip (number, noun-number, whose, person, not, meaning, tense, preposition,
 *                voice), say is what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in a wrong order
 * Each word has its dictionary meaning g (shown on a tap before the answer, so it never tells a form), its
 * meaning in this sentence en and its form f (both shown after the answer). A describing word has of, the
 * index of its noun in words; with a form of sum its job is "pred". A passive verb's f says "passive" ("3rd
 * sg. pres. passive", "passive infinitive"); its English is "is praised" (or "is being praised") in the
 * present, "was being praised" or "used to be praised" in the imperfect, "will be praised" in the future and
 * "to be praised" for the infinitive. Ā or ab and a person beside a passive verb is the agent, "by"; a thing in
 * the ablative with no preposition beside it is the means, "by" or "with".
 *
 * CD_MORE["18t"] = {
 *   chapter: 18, grade: 8,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c18-say  Say It in English: read the Latin as in the homework and build the English from word tiles;
 *              the passive of the first and second conjugations in the present, imperfect and future and its
 *              infinitive with potest; the agent with ā and with ab, the means; cūr, deinde, legit, fluit;
 *              flūmen, genus, hostis, lūdus, scientia, clārus.
 *   ]
 * }
 *
 * Words: chapters 1 to 18 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter. Forms: the present, imperfect and future of the verbs met so far, active and (first and second
 * conjugations) passive; the first, second and third declensions, the adjectives, hic.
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
    var o = { id: "c18-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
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
      w("Hostis", "nom", "hostis", "an enemy", "an enemy", "nom. sg."),
      w("ā", null, "ā / ab", "from, away from; by", "by", "preposition"),
      w("nautīs", "abl", "nauta", "sailor", "the sailors", "abl. pl."),
      w("timētur", "verb", "timeō", "fear, be afraid (of)", "is feared", "3rd sg. pres. passive", { after: "." })],
      [["an enemy", 0], ["is feared", 3], ["by the sailors", [1, 2]]],
      "An enemy is feared by the sailors.",
      null,
      [["fears", 3, "voice", "<i>Timētur</i> is passive: the enemy is the one feared. “Fears” would be <i>timet</i>."],
       ["with the sailors", [1, 2], "preposition", "Here <i>ā</i> and a person beside a passive verb is the agent: “by”. With sailors: <i>cum nautīs</i>."],
       ["by the sailor", [1, 2], "noun-number", "<i>Nautīs</i>, dative or ablative, is plural: here after <i>ā</i>. One: <i>ā nautā</i>."]],
      ["order", "Start with the subject, <i>hostis</i>, then the verb <i>timētur</i>. Then by whom."],
      [{ say: "Look at the verb <i>timētur</i>: does the enemy fear, or is it feared?", eliminates: "voice" },
       { say: "<i>Ā nautīs</i>: with the sailors, or by them? One sailor, or more?" }],
      "<i>Timētur</i> is the passive: the subject receives the action, “is feared”. <i>Ā nautīs</i>, <i>ā</i> and persons, is the agent: by the sailors."),

    q(2, [
      w("Lūdī", "nom", "lūdus", "game, sport; school", "games", "nom. pl."),
      w("puellārum", "gen", "puella", "girl", "the girls’", "gen. pl."),
      w("amābantur", "verb", "amō", "love, like", "(they) used to be loved", "3rd pl. impf. passive", { after: "." })],
      [["the girls’", 1], ["games", 0], ["used to be loved", 2]],
      "The girls’ games used to be loved.",
      null,
      [["were loved", 2, "tense", "<i>Amābantur</i> has <i>-ba-</i>: used to be, or were being, loved. Never a plain “were loved” here."],
       ["used to love", 2, "voice", "<i>Amābantur</i> is passive: the games receive the love. “Used to love” is <i>amābant</i>."],
       ["of the girl", 1, "noun-number", "<i>Puellārum</i> is the genitive plural: the girls’. Of one girl: <i>puellae</i>."]],
      ["order", "Start with whose games: <i>puellārum</i>, the girls’. Then <i>lūdī</i> and the verb."],
      [{ say: "<i>Amābantur</i>: did the games love, or were they loved?", eliminates: "voice" },
       { say: "<i>Puellārum</i>: of one girl, or of more?" }],
      "<i>Amābantur</i>, with <i>-ba-</i> and the ending <b>-ntur</b>, is the imperfect passive: used to be loved. <i>Puellārum</i> says whose."),

    q(3, [
      w("Ab", null, "ā / ab", "from, away from; by", "by", "preposition"),
      w("amīcō", "abl", "amīcus", "friend", "a friend", "abl. sg."),
      w("monēberis", "verb", "moneō", "remind, advise, warn", "you (sg.) will be warned", "2nd sg. fut. passive", { after: "." })],
      [["you (sg.) will be warned", 2], ["by a friend", [0, 1]]],
      "You (sg.) will be warned by a friend.",
      null,
      [["you (sg.) are warned", 2, "tense", "<i>Monēberis</i> has <i>-be-</i>: later, you will be warned. Now: <i>monēris</i>."],
       ["away from a friend", [0, 1], "preposition", "Here <i>ab</i> and a person stand beside a passive verb: the agent, “by”, not “away from”."]],
      ["order", "Start with the verb <i>monēberis</i>: you will be warned. Then by whom."],
      [{ say: "Look at <i>monēberis</i>: <i>-be-</i> before the ending. Now, or later?", eliminates: "tense" },
       { say: "<i>Ab amīcō</i> beside a passive verb: by a friend, or away from one?" }],
      "<i>Monēberis</i> is the future passive, <i>-be-</i> and <b>-ris</b>: you (sg.) will be warned. <i>Ab amīcō</i>, a person, is the agent: by a friend."),

    q(4, [
      w("Multa", "nom", "multus", "much, many", "many", "nom. pl.", { of: 1 }),
      w("genera", "nom", "genus", "kind, type, sort", "kinds", "nom. pl."),
      w("rosārum", "gen", "rosa", "rose", "of roses", "gen. pl."),
      w("miscentur", "verb", "misceō", "mix", "(they) are mixed", "3rd pl. pres. passive", { after: "." })],
      [["many kinds", [1, 0]], ["of roses", 2], ["are mixed", 3]],
      "Many kinds of roses are mixed.",
      null,
      [["are mixing", 3, "voice", "<i>Miscentur</i> is passive: someone mixes the kinds. “Are mixing” is <i>miscent</i>."],
       ["were being mixed", 3, "tense", "<i>Miscentur</i> has no <i>-bā-</i>: now, are mixed. “Were being mixed” is <i>miscēbantur</i>."],
       ["of the rose", 2, "noun-number", "<i>Rosārum</i> is the genitive plural: of roses. Of one rose: <i>rosae</i>."]],
      ["order", "Start with the subject, <i>multa genera</i>: many kinds. Then of what, then the verb."],
      [{ say: "<i>Miscentur</i>: do the kinds mix something, or are they mixed?", eliminates: "voice" },
       { say: "<i>Rosārum</i>: of one rose, or of more?" }],
      "<i>Miscentur</i>, with the ending <b>-ntur</b>, is the present passive: are mixed. <i>Genera</i> is its subject, and <i>rosārum</i> says of what."),

    q(5, [
      w("Frāter", "nom", "frāter", "brother", "brother", "nom. sg."),
      w("cōnsulis", "gen", "cōnsul", "consul", "the consul’s", "gen. sg."),
      w("iuvābātur", "verb", "iuvō", "help, aid, assist", "was being helped", "3rd sg. impf. passive", { after: "." })],
      [["the consul’s", 1], ["brother", 0], ["was being helped", 2]],
      "The consul’s brother was being helped.",
      null,
      [["was helped", 2, "tense", "<i>Iuvābātur</i> has <i>-bā-</i>: was being helped, or used to be; never a plain “was helped” here."],
       ["was helping", 2, "voice", "<i>Iuvābātur</i> is passive: the brother receives the help. “Was helping” is <i>iuvābat</i>."],
       ["the consul", 1, "whose", "<i>Cōnsulis</i> is the genitive: whose brother, the consul’s. “The consul” would be <i>cōnsul</i>."]],
      ["order", "Start with whose: <i>cōnsulis</i>, the consul’s. Then <i>frāter</i> and the verb."],
      [{ say: "<i>Iuvābātur</i>: is the brother helping, or being helped?", eliminates: "voice" },
       { say: "<i>Cōnsulis</i>: the subject, or whose brother?" }],
      "<i>Iuvābātur</i>, with <i>-bā-</i> and <b>-tur</b>, is the imperfect passive: was being helped. <i>Cōnsulis</i> says whose: the consul’s."),

    q(6, [
      w("Flūmen", "nom", "flūmen", "river", "the river", "nom. sg."),
      w("in", null, "in", "into, toward; against", "into", "preposition"),
      w("mare", "acc", "mare", "sea", "the sea", "acc. sg."),
      w("fluit", "verb", "fluō", "flow", "flows", "3rd sg. pres.", { after: "." })],
      [["the river", 0], ["flows", 3], ["into the sea", [1, 2]]],
      "The river flows into the sea.",
      null,
      [["in the sea", [1, 2], "preposition", "<i>Mare</i> is the subject or object form; after <i>in</i>, the accusative: into. In: <i>in marī</i>."],
       ["the rivers", 0, "number", "<i>Flūmen</i> and <i>fluit</i> are one. More would be <i>flūmina fluunt</i>."],
       ["flowed", 3, "tense", "<i>Fluit</i> is now: flows. “Flowed” would be <i>flūxit</i>, from <i>flūxī</i>."]],
      ["order", "Start with the subject, <i>flūmen</i>, then the verb. Then where to: into the sea."],
      [{ say: "Look at the verb: <i>fluit</i>. One river, or more?", eliminates: "number" },
       { say: "<i>In mare</i>: the accusative. Into, or in?" }],
      "<i>Flūmen</i> is the subject of <i>fluit</i>: the river flows. <i>In</i> with the accusative <i>mare</i> says where to: into the sea."),

    q(7, [
      w("Philosophia", "nom", "philosophia", "philosophy", "philosophy", "nom. sg."),
      w("docērī", "verb", "doceō", "teach", "be taught", "passive infinitive"),
      w("potest", "verb", "possum", "be able, can, could", "can", "3rd sg. pres.", { after: "." })],
      [["philosophy", 0], ["can", 2], ["be taught", 1]],
      "Philosophy can be taught.",
      null,
      [["teach", 1, "voice", "<i>Docērī</i> is the passive infinitive: to be taught. “Teach” would be <i>docēre</i>."],
       ["cannot", 2, "not", "<i>Potest</i> has no <i>nōn</i>: can. “Cannot” would be <i>nōn potest</i>."],
       ["must", 2, "meaning", "<i>Potest</i> is “can”. “Must” would be <i>dēbet</i>."]],
      ["order", "Start with the subject, <i>philosophia</i>. Then <i>potest</i>, can, and what: be taught."],
      [{ say: "<i>Docērī</i> or <i>docēre</i>? To teach, or to be taught?", eliminates: "voice" },
       { say: "Is there a <i>nōn</i>? And <i>potest</i>: can, or must?" }],
      "<i>Docērī</i> is the present passive infinitive: to be taught. With <i>potest</i>, “can”, it says “can be taught”."),

    q(8, [
      w("Scientia", "nom", "scientia", "knowledge", "knowledge", "nom. sg."),
      w("tua", "nom", "tuus", "your", "your (sg.)", "nom. sg.", { of: 0 }),
      w("dēsīderābitur", "verb", "dēsīderō", "desire, long for, miss", "will be missed", "3rd sg. fut. passive", { after: "." })],
      [["your (sg.) knowledge", [0, 1]], ["will be missed", 2]],
      "Your (sg.) knowledge will be missed.",
      null,
      [["your (sg.) wisdom", [0, 1], "meaning", "<i>Scientia</i> is knowledge. Wisdom would be <i>sapientia</i>, another word."],
       ["is missed", 2, "tense", "<i>Dēsīderābitur</i> has <i>-bi-</i>: later, will be missed. Now: <i>dēsīderātur</i>."],
       ["will miss", 2, "voice", "<i>Dēsīderābitur</i> is passive: the knowledge is missed. “Will miss” is <i>dēsīderābit</i>."]],
      ["order", "Start with the subject, <i>scientia tua</i>: your knowledge. Then the verb."],
      [{ say: "Look at <i>dēsīderābitur</i>: <i>-bi-</i> before the ending. Now, or later?", eliminates: "tense" },
       { say: "<i>Scientia</i> or <i>sapientia</i>? Read it letter by letter." }],
      "<i>Dēsīderābitur</i>, with <i>-bi-</i> and <b>-tur</b>, is the future passive: will be missed. <i>Scientia</i> is knowledge."),

    q(9, [
      w("Puella", "nom", "puella", "girl", "the girl", "nom. sg."),
      w("carmina", "acc", "carmen", "song, poem", "poems", "acc. pl."),
      w("poētae", "gen", "poēta", "poet", "the poet’s", "gen. sg."),
      w("legit", "verb", "legō", "read", "reads", "3rd sg. pres.", { after: "." })],
      [["the girl", 0], ["reads", 3], ["the poet’s", 2], ["poems", 1]],
      "The girl reads the poet’s poems.",
      null,
      [["will read", 3, "tense", "<i>Legit</i> is now: reads. “Will read” would be <i>leget</i>."],
       ["the girls", 0, "number", "<i>Puella</i> and <i>legit</i> are one. More would be <i>puellae legunt</i>."],
       ["of the poets", 2, "noun-number", "<i>Poētae</i>: “of the poet”, “to the poet” or the subject “the poets”. Of the poets: <i>poētārum</i>."]],
      ["order", "Start with the subject, <i>puella</i>, then the verb. Then what she reads: whose poems."],
      [{ say: "Look at the verb: <i>legit</i>. One reader, or more?", eliminates: "number" },
       { say: "<i>Poētae</i>: one poet, or several?" }],
      "<i>Legit</i> is active: the girl reads. <i>Carmina</i>, a neuter plural, is the object here, and <i>poētae</i> says whose: the poet’s."),

    q(10, [
      w("Cūr", null, "cūr", "why", "why", "adverb"),
      w("poētam", "acc", "poēta", "poet", "the poet", "acc. sg."),
      w("clārum", "acc", "clārus", "clear, bright; famous", "famous", "acc. sg.", { of: 1 }),
      w("laudātis", "verb", "laudō", "praise", "do you (pl.) praise", "2nd pl. pres.", { after: "?" })],
      [["why", 0], ["do you (pl.) praise", 3], ["the famous poet", [1, 2]]],
      "Why do you (pl.) praise the famous poet?",
      null,
      [["do we praise", 3, "person", "<i>Laudātis</i> is “you (pl.) praise”. “We praise” would be <i>laudāmus</i>."],
       ["the famous poets", [1, 2], "noun-number", "<i>Poētam clārum</i> is one poet, the object. More: <i>poētās clārōs</i>."],
       ["where", 0, "meaning", "<i>Cūr</i> asks why. “Where” would be <i>ubi</i>."]],
      ["order", "A question starts with its asking word: <i>cūr</i>, why. Then the verb, then whom."],
      [{ say: "Look at the verb <i>laudātis</i>: who praises, you or we?", eliminates: "person" },
       { say: "<i>Cūr</i>: why, or where? And <i>poētam</i>: one poet, or more?" }],
      "<i>Cūr</i> asks why. <i>Laudātis</i> is active: you (pl.) praise. <i>Poētam clārum</i> is the object: the famous poet."),

    q(11, [
      w("Carminibus", "abl", "carmen", "song, poem", "by poems", "abl. pl."),
      w("bonīs", "abl", "bonus", "good, kind", "good", "abl. pl.", { of: 0 }),
      w("movēbāmur", "verb", "moveō", "move", "we used to be moved", "1st pl. impf. passive", { after: "." })],
      [["we used to be moved", 2], ["by good poems", [0, 1]]],
      "We used to be moved by good poems.",
      null,
      [["we used to move", 2, "voice", "<i>Movēbāmur</i> is passive: we were the ones moved. “We used to move” is <i>movēbāmus</i>."],
       ["by a good poem", [0, 1], "noun-number", "<i>Carminibus</i>, dative or ablative, is plural: here the means. One: <i>carmine bonō</i>."]],
      ["order", "Start with the verb <i>movēbāmur</i>: we used to be moved. Then by what."],
      [{ say: "<i>Movēbāmur</i>: did we move something, or were we moved?", eliminates: "voice" },
       { say: "<i>Carminibus</i>: one poem, or more?" }],
      "<i>Movēbāmur</i>, with <i>-bā-</i> and <b>-mur</b>, is the imperfect passive: we used to be moved. <i>Carminibus</i>, a thing in the ablative alone, is the means."),

    q(12, [
      w("Deinde", null, "deinde", "thereupon, next, then", "then", "adverb"),
      w("puerī", "nom", "puer", "boy", "the boys", "nom. pl."),
      w("ad", null, "ad", "to, up to, near to", "to", "preposition"),
      w("lūdum", "acc", "lūdus", "game, sport; school", "school", "acc. sg."),
      w("vocābuntur", "verb", "vocō", "call, summon", "(they) will be called", "3rd pl. fut. passive", { after: "." })],
      [["then", 0], ["the boys", 1], ["will be called", 4], ["to school", [2, 3]]],
      "Then the boys will be called to school.",
      null,
      [["will call", 4, "voice", "<i>Vocābuntur</i> is passive: the boys are the ones called. “Will call” is <i>vocābunt</i>."],
       ["are called", 4, "tense", "<i>Vocābuntur</i> has <i>-bu-</i>: later, will be called. Now: <i>vocantur</i>."],
       ["the boy", 1, "number", "<i>Puerī</i> is “of the boy”, or the subject “the boys”: with <i>vocābuntur</i>, the boys. One: <i>puer</i>."]],
      ["order", "Start with <i>deinde</i>, then, and the subject <i>puerī</i>. Then the verb and where to."],
      [{ say: "Look at <i>vocābuntur</i>: <i>-bu-</i> before the ending. Now, or later?", eliminates: "tense" },
       { say: "<i>Vocābuntur</i>: do the boys call, or are they called?" }],
      "<i>Vocābuntur</i>, with <i>-bu-</i> and <b>-ntur</b>, is the future passive: will be called. <i>Ad lūdum</i> says where to: to school.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["18t"] = {
    chapter: 18, grade: 8,
    method: [
      { title: "Read the verb", text: "Find the verb first: who is it? Does the subject act, or receive the action?" },
      { title: "The passive", text: "Here -or, -ris, -tur, -mur, -minī, -ntur are passive endings: the subject receives the action." },
      { title: "Say it in English", text: "Ā / ab and a person beside a passive verb: the agent, by. Here a thing in the ablative alone: the means, by or with." }
    ],
    files: [{
      id: "c18-say", n: 9, title: "Say It in English",
      blurb: "Read the Latin and build the English: who acts, who receives the action.",
      briefing: [
        { mood: "wave", say: "A sentence in Latin, and English words to build it with. Some of the words are traps. Your class’s “you all” is my “you (pl.)”." },
        { mood: "point", show: "recap", say: "My method: the verb first. Who is it, and does the subject act, or receive the action?" },
        { mood: "think", say: "Chapter 18 brings the passive: <i>servātur</i>, he / she / it is saved. The subject receives the action." },
        { mood: "think", say: "<i>Ā</i> or <i>ab</i> and a person beside a passive verb is the agent: “by”. Here a thing in the ablative with no preposition is the means." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "nom", text: "Fīlia servātur: the daughter is saved. Fīliae servantur: daughters are saved." },
        { k: "abl", text: "ā rēgīnā, by the queen: the agent. litterīs, by a letter: the means." },
        { k: "verb", text: "terrēbātur, was being frightened; terrēbitur, will be frightened." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
