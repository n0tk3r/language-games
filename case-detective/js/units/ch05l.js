/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 5 (6th grade, Latin IA), add-on "5l".
 *
 * This file is DATA ONLY. It sets window.CD_MORE["5l"] and has no other effect. The game loads it with the
 * files of chapter 5 (chapter 5's entry in js/courses.js names it in more) and adds its file after them: the
 * file comes after the chapter's own files and "Say It in English" ("5t").
 *
 * Strings named say / why / usual and the clue texts may contain the inline tags <b>, <i> and <u> only.
 * Everything else is plain text: the file title and blurb, recap items, the method, the English to translate,
 * the decoy tiles, a word's g, en and f.
 *
 * Shape: the file has the shape of the files of CD_DATA (see the header of js/data.js). Its questions are of
 * type "sentence" with kind "translate" and to "la": an English phrase or sentence (translation) and a tray of
 * Latin word tiles.
 *   words        the right Latin in its usual order, one tile a word; each word has its dictionary meaning g,
 *                its meaning here en and its form f; a describing word has of, the index of its noun in words
 *   case         a phrase only: the case its English asks (a phrase is nominative unless the English says
 *                otherwise)
 *   decoys       wrong tiles { t, w, f, k, say }: a real Latin form that a child writes for the word w when
 *                one point goes wrong; f is its form; k is the slip (number, tense, person, gender, rhyme,
 *                preposition, asked, who-whom, to-whom, noun-number), say is what the Inspector says when it
 *                is on the line
 *   order        { k, say }: what the Inspector says when the right words break the order rule (left out where
 *                every order is right); usual: why Romans would put the words as in words
 *
 * CD_MORE["5l"] = {
 *   chapter: 5, grade: 6,
 *   method: [{ title, text }],          // the method of the file below
 *   wordList: { groups: [{ title, items: [{ la, note?, en }] }] },   // only the entries chapter 5's list lacks
 *   files: [
 *     c5-lat  Say It in Latin: read the English as on the class's quizzes and build the Latin from word
 *             tiles; who does it, how many and when (“will” the future, -bi-; “used to” or “was ...ing” the
 *             imperfect, -bā-); describing words in -er; the case after sine and propter.
 *   ]
 * }
 *
 * Words: chapters 1 to 5 of the vocabulary file only. Every lemma is a headword of that file letter for letter.
 * Forms: the present, imperfect and future of the first and second conjugations, with the present of sum;
 * the first and second declensions.
 * (2.13.2) Sentence c5-lat-13 uses a word of the chapter that no question used before: quandō.
 */
(function (root) {
  "use strict";

  var LA_PROMPT = "Say it in Latin. Tap the words in order.";

  /** a word: form, job (case key, "verb" or null), headword, dictionary meaning, meaning here, form */
  function w(form, job, lemma, g, en, f, extra) {
    var o = { w: form, r: job, lemma: lemma, g: g, en: en, f: f };
    if (extra) { for (var k in extra) { o[k] = extra[k]; } }
    return o;
  }
  /** a question: number, the English, its case (a phrase) or null, words, decoys [[t, w, f, k, say]],
      order [k, say] or null, usual, clues, why */
  function q(n, english, cs, words, decoys, order, usual, clues, why) {
    var o = { id: "c5-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
      translation: english };
    if (cs) { o["case"] = cs; }
    o.words = words;
    o.decoys = decoys.map(function (x) { return { t: x[0], w: x[1], f: x[2], k: x[3], say: x[4] }; });
    if (order) { o.order = { k: order[0], say: order[1] }; }
    if (usual) { o.usual = usual; }
    o.clues = clues;
    o.why = why;
    return o;
  }

  var QUESTIONS = [
    q(1, "a healthy mind", "nom", [
      w("animus", "nom", "animus", "soul, spirit, mind", "a mind", "nom. sg."),
      w("sānus", "nom", "sānus", "sound, healthy", "healthy", "nom. sg.", { of: 0 })],
      [["sāna", 1, "nom. sg.", "gender", "<i>Animus</i> is masculine, so its describing word is too: <i>sānus</i>, not <i>sāna</i>."],
       ["animum", 0, "acc. sg.", "asked", "With nothing to say otherwise, a phrase is nominative: <i>animus</i>, not <i>animum</i>."]],
      null,
      "Romans usually put <i>sānus</i> after its noun: <i>animus sānus</i>.",
      [{ say: "No “of” and no “to”: the phrase is nominative. Which case ending?", eliminates: "asked" },
       { say: "<i>Animus</i> ends in <b>-us</b>. Is it masculine or feminine?" }],
      "“A mind” is nominative: <i>animus</i>, masculine. Its describing word matches it: <i>sānus</i>."),

    q(2, "The girl will call the sailors.", null, [
      w("Puella", "nom", "puella", "girl", "the girl", "nom. sg."),
      w("nautās", "acc", "nauta", "sailor", "the sailors", "acc. pl."),
      w("vocābit", "verb", "vocō", "call, summon", "will call", "3rd sg. fut.", { after: "." })],
      [["vocābat", 2, "3rd sg. impf.", "tense", "“Will” is the future, <b>-bi-</b>: <i>vocābit</i>. <i>Vocābat</i>, with <b>-bā-</b>, is “used to call”."],
       ["vocābunt", 2, "3rd pl. fut.", "number", "<i>Vocābunt</i> is “they will call”. One girl calls: <i>vocābit</i>, with <b>-t</b>."],
       ["nautae", 1, "nom. pl.", "who-whom", "The sailors get called: they need the object’s ending, <i>nautās</i>. <i>Nautae</i> has a subject’s ending."]],
      null,
      "Romans usually put the verb last: <i>nautās vocābit</i>.",
      [{ say: "“The girl” is one, and “will” says when. Which ending and which sign?", eliminates: "tense" },
       { say: "The sailors get called. Which ending says that?" }],
      "“The girl” is the subject: <i>Puella</i>. “Will call” is <i>vocābit</i>, <b>-bi-</b> and <b>-t</b>. The sailors: <i>nautās</i>."),

    q(3, "without blame", "abl", [
      w("sine", null, "sine", "without", "without", "preposition"),
      w("culpā", "abl", "culpa", "blame, fault", "blame", "abl. sg.")],
      [["culpam", 1, "acc. sg.", "preposition", "<i>Sine</i> takes the ablative: <i>culpā</i>, not <i>culpam</i>."],
       ["culpa", 1, "nom. sg.", "preposition", "<i>Sine</i> takes the ablative: <i>culpā</i>, with a long <b>ā</b>. <i>Culpa</i>, with a short a, is the nominative."],
       ["culpīs", 1, "abl. pl.", "noun-number", "<i>Culpīs</i> is more than one fault. “Blame” here is one: <i>culpā</i>."]],
      ["preposition", "<i>Sine</i> stands right before its noun: <i>sine culpā</i>."],
      null,
      [{ say: "“Without” is <i>sine</i>. Which case comes after it?", eliminates: "preposition" },
       { say: "“Blame”: one, or more than one?" }],
      "“Without” is <i>sine</i>, and <i>sine</i> takes the ablative: <i>culpā</i>, with a long <b>ā</b>."),

    q(4, "We used to praise your gifts.", null, [
      w("Dōna", "acc", "dōnum", "gift, present", "gifts", "acc. pl."),
      w("tua", "acc", "tuus", "your", "your", "acc. pl.", { of: 0 }),
      w("laudābāmus", "verb", "laudō", "praise", "we used to praise", "1st pl. impf.", { after: "." })],
      [["laudābimus", 2, "1st pl. fut.", "tense", "“Used to” is the imperfect, <b>-bā-</b>: <i>laudābāmus</i>. <i>Laudābimus</i>, <b>-bi-</b>, is “we will praise”."],
       ["laudābant", 2, "3rd pl. impf.", "person", "<i>Laudābant</i> is “they used to praise”. “We” takes <b>-mus</b>: <i>laudābāmus</i>."],
       ["tuōs", 1, "acc. pl.", "gender", "<i>Dōnum</i> is neuter, so its describing word is too: <i>tua</i>, not <i>tuōs</i>."]],
      ["describes", "<i>Tua</i> belongs to <i>Dōna</i>: keep the two side by side."],
      "Romans usually put <i>tua</i> after its noun, and the verb last.",
      [{ say: "“We used to”: which ending says “we”, and which sign says “used to”?", eliminates: "person" },
       { say: "Is <i>dōnum</i> masculine, feminine or neuter?" }],
      "<i>Laudābāmus</i>: <b>-bā-</b> “used to”, <b>-mus</b> “we”. The gifts get praised: a neuter plural object ends in <b>-a</b>, and so does “your”: <i>Dōna tua</i>."),

    q(5, "to our daughter", "dat", [
      w("fīliae", "dat", "fīlia", "daughter", "to daughter", "dat. sg."),
      w("nostrae", "dat", "noster", "our, ours", "our", "dat. sg.", { of: 0 })],
      [["fīliam", 0, "acc. sg.", "to-whom", "“To the daughter” is the dative: <i>fīliae</i>. <i>Fīliam</i> would get the action itself."],
       ["nostrō", 1, "dat. sg.", "gender", "A daughter is feminine, so “our” is too: <i>nostrae</i>, not <i>nostrō</i>."]],
      null,
      "Romans usually put <i>nostrae</i> after its noun: <i>fīliae nostrae</i>.",
      [{ say: "“To our daughter”: which case says “to”?", eliminates: "to-whom" },
       { say: "A daughter: masculine or feminine? “Our” follows that." }],
      "“To” is the dative: <i>fīliae</i>. A daughter is feminine, so “our” is <i>nostrae</i>."),

    q(6, "You (sg.) will see the beautiful roses.", null, [
      w("Rosās", "acc", "rosa", "rose", "the roses", "acc. pl."),
      w("pulchrās", "acc", "pulcher", "beautiful", "beautiful", "acc. pl.", { of: 0 }),
      w("vidēbis", "verb", "videō", "see", "you (sg.) will see", "2nd sg. fut.", { after: "." })],
      [["vidēbās", 2, "2nd sg. impf.", "tense", "“Will” is the future, <b>-bi-</b>: <i>vidēbis</i>. <i>Vidēbās</i>, with <b>-bā-</b>, is “you (sg.) used to see”."],
       ["vidēbitis", 2, "2nd pl. fut.", "number", "<i>Vidēbitis</i> is “you (pl.) will see”. One person, “you (sg.)”, takes <b>-s</b>: <i>vidēbis</i>."],
       ["pulchrōs", 1, "acc. pl.", "gender", "<i>Rosa</i> is feminine, so its describing word is too: <i>pulchrās</i>, not <i>pulchrōs</i>."]],
      ["describes", "<i>Pulchrās</i> belongs to <i>Rosās</i>: keep the two side by side."],
      "Romans usually put <i>pulchrās</i> after its noun, and the verb last.",
      [{ say: "“You (sg.) will”: which ending says “you (sg.)”, and which sign says “will”?", eliminates: "tense" },
       { say: "Is <i>rosa</i> masculine or feminine? Its describing word follows it." }],
      "“You (sg.) will see” is <i>vidēbis</i>: <b>-bi-</b> and <b>-s</b>. The roses get seen: <i>Rosās pulchrās</i>."),

    q(7, "because of the free people", "acc", [
      w("propter", null, "propter", "because of, on account of", "because of", "preposition"),
      w("populum", "acc", "populus", "the people, a nation", "the people", "acc. sg."),
      w("līberum", "acc", "līber", "free", "free", "acc. sg.", { of: 1 })],
      [["populō", 1, "abl. sg.", "preposition", "<i>Propter</i> takes the accusative: <i>populum</i>, not <i>populō</i>."],
       ["līberam", 2, "acc. sg.", "gender", "<i>Populus</i> is masculine, so its describing word is too: <i>līberum</i>, not <i>līberam</i>."]],
      ["preposition", "<i>Propter</i> stands right before its noun and the noun’s describing word: <i>propter populum līberum</i>."],
      "Romans usually put <i>līberum</i> after its noun: <i>populum līberum</i>.",
      [{ say: "“Because of” is <i>propter</i>. Which case comes after it?", eliminates: "preposition" },
       { say: "Is <i>populus</i> masculine or feminine?" }],
      "<i>Propter</i> takes the accusative: <i>populum</i>. <i>Populus</i> is masculine, so “free” is <i>līberum</i>."),

    q(8, "Tomorrow I will blame the greedy sailors.", null, [
      w("Crās", null, "crās", "tomorrow", "tomorrow", "adverb"),
      w("nautās", "acc", "nauta", "sailor", "the sailors", "acc. pl."),
      w("avārōs", "acc", "avārus", "greedy", "greedy", "acc. pl.", { of: 1 }),
      w("culpābō", "verb", "culpō", "blame", "I will blame", "1st sg. fut.", { after: "." })],
      [["culpābam", 3, "1st sg. impf.", "tense", "“Will” is the future: <i>culpābō</i>. <i>Culpābam</i>, with <b>-bā-</b>, is “I used to blame”."],
       ["culpābis", 3, "2nd sg. fut.", "person", "<i>Culpābis</i> is “you (sg.) will blame”. “I will blame” is <i>culpābō</i>, with <b>-bō</b>."],
       ["avārās", 2, "acc. pl.", "rhyme", "<i>Nautās</i> ends in <b>-ās</b>, but it is masculine. Its describing word takes <b>-ōs</b>: <i>avārōs</i>."]],
      ["describes", "<i>Avārōs</i> belongs to <i>nautās</i>: keep the two side by side."],
      "Romans usually put <i>avārōs</i> after its noun, and the verb last.",
      [{ say: "“I will”: which ending says “I”, and which sign says “will”?", eliminates: "person" },
       { say: "Is <i>nauta</i> masculine or feminine? Its describing word follows that." }],
      "“I will blame” is <i>culpābō</i>. <i>Nauta</i> is masculine: <i>nautās avārōs</i>, with <b>-ōs</b>."),

    q(9, "The farmers were dining in the field.", null, [
      w("Agricolae", "nom", "agricola", "farmer", "the farmers", "nom. pl."),
      w("in", null, "in", "in, on", "in", "preposition"),
      w("agrō", "abl", "ager", "field, farm", "the field", "abl. sg."),
      w("cēnābant", "verb", "cēnō", "dine", "(they) were dining", "3rd pl. impf.", { after: "." })],
      [["cēnābat", 3, "3rd sg. impf.", "number", "<i>Cēnābat</i> is “he / she / it was dining”. The farmers are more than one: <i>cēnābant</i>."],
       ["cēnābunt", 3, "3rd pl. fut.", "tense", "“Were dining” is the imperfect, <b>-bā-</b>: <i>cēnābant</i>. <i>Cēnābunt</i> is “they will dine”."],
       ["agrum", 2, "acc. sg.", "preposition", "“In the field” is <i>in</i> with the ablative: <i>in agrō</i>. <i>Agrum</i> is the accusative."]],
      ["preposition", "<i>In</i> stands right before its noun: <i>in agrō</i>."],
      "Romans usually put the verb last: <i>in agrō cēnābant</i>.",
      [{ say: "“The farmers were”: which ending, and which sign for “were …ing”?", eliminates: "tense" },
       { say: "“In the field”: which case comes after <i>in</i>?" }],
      "“Were dining” is <i>cēnābant</i>: <b>-bā-</b> and <b>-nt</b>, with <i>Agricolae</i>. “In the field”: <i>in agrō</i>."),

    q(10, "Our friend used to give money to the poet.", null, [
      w("Amīcus", "nom", "amīcus", "friend", "friend", "nom. sg."),
      w("noster", "nom", "noster", "our, ours", "our", "nom. sg.", { of: 0 }),
      w("poētae", "dat", "poēta", "poet", "to the poet", "dat. sg."),
      w("pecūniam", "acc", "pecūnia", "money", "money", "acc. sg."),
      w("dabat", "verb", "dō", "give, offer", "used to give", "3rd sg. impf.", { after: "." })],
      [["dabit", 4, "3rd sg. fut.", "tense", "“Used to” is the imperfect, <b>-bā-</b>: <i>dabat</i>. <i>Dabit</i>, <b>-bi-</b>, is “will give”."],
       ["dabant", 4, "3rd pl. impf.", "number", "<i>Dabant</i> is “they used to give”. One friend gives: <i>dabat</i>, with <b>-t</b>."],
       ["poētam", 2, "acc. sg.", "to-whom", "“To the poet” is the dative: <i>poētae</i>. <i>Poētam</i> would be what gets given."]],
      ["describes", "<i>Noster</i> belongs to <i>Amīcus</i>: keep the two side by side."],
      "Romans usually put <i>noster</i> after its noun, and the verb last.",
      [{ say: "“Our friend” is one, and “used to” says when. Which ending and which sign?", eliminates: "tense" },
       { say: "“To the poet”: which case says “to”?" }],
      "“Our friend” is the subject: <i>Amīcus noster</i>, with <i>dabat</i>. “To the poet” is the dative: <i>poētae</i>."),

    q(11, "The women will remain in our country.", null, [
      w("Fēminae", "nom", "fēmina", "woman", "the women", "nom. pl."),
      w("in", null, "in", "in, on", "in", "preposition"),
      w("patriā", "abl", "patria", "country", "country", "abl. sg."),
      w("nostrā", "abl", "noster", "our, ours", "our", "abl. sg.", { of: 2 }),
      w("manēbunt", "verb", "maneō", "remain, stay", "(they) will remain", "3rd pl. fut.", { after: "." })],
      [["manēbit", 4, "3rd sg. fut.", "number", "<i>Manēbit</i> is “he / she / it will remain”. The women are more than one: <i>manēbunt</i>."],
       ["manēbant", 4, "3rd pl. impf.", "tense", "“Will” is the future: <i>manēbunt</i>. <i>Manēbant</i>, with <b>-bā-</b>, is “they used to remain”."],
       ["patriam", 2, "acc. sg.", "preposition", "“In our country” is <i>in</i> with the ablative: <i>patriā</i>, with a long <b>ā</b>. <i>Patriam</i> is the accusative."],
       ["nostrō", 3, "abl. sg.", "gender", "<i>Patria</i> is feminine, so “our” is too: <i>nostrā</i>, not <i>nostrō</i>."]],
      ["preposition", "<i>In</i> stands right before its noun and the noun’s describing word: <i>in patriā nostrā</i>."],
      "Romans usually put <i>nostrā</i> after its noun, and the verb last.",
      [{ say: "“The women will”: which ending says “they”, and which sign says “will”?", eliminates: "tense" },
       { say: "“In our country”: which case comes after <i>in</i>?" }],
      "“The women” are the subject: <i>Fēminae</i>, with <i>manēbunt</i>. “In our country”: <i>in patriā nostrā</i>."),

    q(12, "The teacher was warning the girls about danger.", null, [
      w("Magister", "nom", "magister", "teacher", "the teacher", "nom. sg."),
      w("puellās", "acc", "puella", "girl", "the girls", "acc. pl."),
      w("dē", null, "dē", "about, concerning", "about", "preposition"),
      w("perīculō", "abl", "perīculum", "danger, risk", "danger", "abl. sg."),
      w("monēbat", "verb", "moneō", "warn, advise", "was warning", "3rd sg. impf.", { after: "." })],
      [["monēbit", 4, "3rd sg. fut.", "tense", "“Was warning” is the imperfect, <b>-bā-</b>: <i>monēbat</i>. <i>Monēbit</i> is “will warn”."],
       ["monēbant", 4, "3rd pl. impf.", "number", "<i>Monēbant</i> is “they were warning”. One teacher: <i>monēbat</i>, with <b>-t</b>."],
       ["perīculum", 3, "acc. sg.", "preposition", "<i>Dē</i> takes the ablative: <i>perīculō</i>, not <i>perīculum</i>."]],
      ["preposition", "<i>Dē</i> stands right before its noun: <i>dē perīculō</i>."],
      "Romans usually put the verb last: <i>dē perīculō monēbat</i>.",
      [{ say: "“The teacher was”: one, and “was …ing” says when. Which ending and which sign?", eliminates: "tense" },
       { say: "“About danger” is <i>dē</i>. Which case comes after it?" }],
      "“Was warning” is <i>monēbat</i>: <b>-bā-</b> and <b>-t</b>, with <i>Magister</i>. “About danger”: <i>dē perīculō</i>."),

    q(13, "When will you (pl.) see our friends?", null, [
      w("Quandō", null, "quandō", "when", "when", "adverb"),
      w("amīcōs", "acc", "amīcus", "friend", "friends", "acc. pl."),
      w("nostrōs", "acc", "noster", "our, ours", "our", "acc. pl.", { of: 1 }),
      w("vidēbitis", "verb", "videō", "see", "you (pl.) will see", "2nd pl. fut.", { after: "?" })],
      [["vidēbis", 3, "2nd sg. fut.", "number", "<i>Vidēbis</i> is “you (sg.) will see”, one person. “You (pl.)” takes <b>-tis</b>: <i>vidēbitis</i>."],
       ["vidēbātis", 3, "2nd pl. impf.", "tense", "“Will” is the future, <b>-bi-</b>: <i>vidēbitis</i>. <i>Vidēbātis</i>, with <b>-bā-</b>, is “you (pl.) used to see”."],
       ["amīcī", 1, "nom. pl.", "who-whom", "The friends get seen: they need the object’s ending, <i>amīcōs</i>. <i>Amīcī</i> would be a subject."]],
      ["order", "<i>Quandō</i>, “when”, asks the question: it stands first. Keep <i>nostrōs</i> beside <i>amīcōs</i>."],
      "Romans usually put <i>nostrōs</i> after its noun, and the verb last.",
      [{ say: "“You (pl.) will”: which ending says “you (pl.)”, and which sign says “will”?", eliminates: "tense" },
       { say: "“When” asks a question. Which Latin word asks it, and where does it stand?" }],
      "“When” is <i>quandō</i>, and it starts the question. “You (pl.) will see” is <i>vidēbitis</i>: <b>-bi-</b> and <b>-tis</b>. The friends: <i>amīcōs nostrōs</i>.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["5l"] = {
    chapter: 5, grade: 6,
    method: [
      { title: "Find the doer", text: "Who does it, how many, and when? The ending tells who. The sign tells when: -bi- “will”, -bā- “used to”." },
      { title: "Give each its job", text: "Object, “of”, “to”: each job has its ending. sine and dē take the ablative, propter the accusative." },
      { title: "Match the endings", text: "A describing word takes its noun’s gender, number and case: pulcher, pulchra, pulchrum." }
    ],
    wordList: {
      groups: [
        { title: "More nouns", items: [
          { la: "animus, animī", note: "m.", en: "soul, spirit, mind" },
          { la: "culpa, culpae", note: "f.", en: "blame, fault" }
        ] },
        { title: "More describing words", items: [
          { la: "avārus, avāra, avārum", en: "greedy, avaricious" },
          { la: "sānus, sāna, sānum", en: "sound, healthy, sane" }
        ] },
        { title: "More words", items: [
          { la: "dē", note: "preposition (takes the ablative)", en: "down from, from; concerning, about" }
        ] }
      ]
    },
    files: [{
      id: "c5-lat", n: 6, title: "Say It in Latin",
      blurb: "Read the English, like your quiz, and build the Latin: who and when.",
      briefing: [
        { mood: "wave", say: "Now the other way round: English, as on your quizzes, and Latin words to build it with. Some of the Latin words are traps. Your class’s “you all” is my “you (pl.)”." },
        { mood: "point", show: "recap", say: "My method: find who does it and when, give each word the ending of its job, then check that the words match." },
        { mood: "think", say: "A phrase is nominative unless the English says otherwise: “of” is the genitive, “to” or “for” the dative." },
        { mood: "think", say: "“Will” is the future, <b>-bi-</b>: <i>laudābit</i>. “Used to” or “was …ing” is the imperfect, <b>-bā-</b>: <i>laudābat</i>." },
        { mood: "search", say: "Let’s write some Latin. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "Who, how many, and when? -bi- will, -bā- used to or was …ing." },
        { k: "acc", text: "Each job has its ending. propter takes the accusative." },
        { k: "abl", text: "sine, dē and in (in, on) take the ablative: sine culpā." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
