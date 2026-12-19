/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 15 (7th grade, Latin IB), add-on "15l" (2.18).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["15l"] and has no other effect. The game loads it with the
 * files of chapter 15 (chapter 15's entry in js/courses.js names it in more) and adds its file after them: the
 * file comes after the chapter's own files and after "Say It in English".
 *
 * Strings named say / why / usual and the clue texts may contain the inline tags <b>, <i> and <u> only.
 * Everything else is plain text: the file title and blurb, recap items, the method, the English (translation),
 * the tiles, a word's g, en and f.
 *
 * Shape: the file has the shape of the files of CD_DATA (see the header of js/data.js). Its questions are of
 * type "sentence" with kind "translate" and to "la": the child reads the English (translation) and builds the
 * Latin from word tiles.
 *   words        the right Latin, word by word, in the usual order (each word is one tile)
 *   case         a phrase only: the case its English asks (nom, gen, dat, acc, abl)
 *   decoys       wrong tiles { t, w, f, k, say, lemma? }: a real form of the word w stands for (or of
 *                lemma), the form f, the slip k (number, noun-number, whose, who-whom, meaning, preposition,
 *                tense, lookalike, gender), say what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in an order the order rule
 *                does not accept (left out where every order is right)
 *   usual        why Romans would usually say it as the words stand, where more orders are right
 * Each word has its dictionary meaning g (shown on a tap before the answer), its meaning in this sentence en
 * and its form f. A describing word has of, the index of its noun in words. The English fixes each choice:
 * "within one hour" and "at the first hour" are the ablative with no preposition; "three of the women" is
 * trēs ex with the ablative; "two thousand women" is duo mīlia with the genitive; "a thousand friends"
 * is mīlle beside its noun; "among the sailors" is inter with the accusative; "part of the sea" and "no
 * water" take the genitive.
 *
 * CD_MORE["15l"] = {
 *   chapter: 15, grade: 7,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c15-lat  Say It in Latin: read the English as on the class's quizzes and build the Latin from word
 *              tiles; numbers (duōs, trēs, duābus, mīlle, duo mīlia; prīmus), trēs ex,
 *              pars and nihil with the genitive, the ablative of time, inter, itaque, Italia, tempestās,
 *              miser; committō (commīsit), ēiciō (ēiēcit), exspectō, timeō.
 *   ]
 * }
 *
 * Words: chapters 1 to 15 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter; Italia as the game writes it. Every tile, right or decoy, is a real form of its word.
 */
(function (root) {
  "use strict";

  var LA_PROMPT = "Say it in Latin. Tap the words in order.";

  /** a word: form, job (case key, "pred", "verb" or null), headword, dictionary meaning, meaning here, form */
  function w(form, job, lemma, g, en, f, extra) {
    var o = { w: form, r: job, lemma: lemma, g: g, en: en, f: f };
    if (extra) { for (var k in extra) { o[k] = extra[k]; } }
    return o;
  }
  /** a question: number, the English, its case (a phrase) or null, words, decoys [[t, w, f, k, say, lemma?]],
      order [k, say] or null, usual, clues, why */
  function q(n, english, cs, words, decoys, order, usual, clues, why) {
    var o = { id: "c15-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
      translation: english };
    if (cs) { o["case"] = cs; }
    o.words = words;
    o.decoys = decoys.map(function (x) {
      var d = { t: x[0], w: x[1], f: x[2], k: x[3], say: x[4] };
      if (x[5]) { d.lemma = x[5]; }
      return d;
    });
    if (order) { o.order = { k: order[0], say: order[1] }; }
    if (usual) { o.usual = usual; }
    o.clues = clues;
    o.why = why;
    return o;
  }

  var QUESTIONS = [
    q(1, "We praise two boys.", null, [
      w("Duōs", "acc", "duo", "two", "two", "acc. pl.", { of: 1 }),
      w("puerōs", "acc", "puer", "boy", "boys", "acc. pl."),
      w("laudāmus", "verb", "laudō", "praise", "(we) praise", "1st pl. pres.", { after: "." })],
      [["duās", 0, "acc. pl.", "gender", "<i>Duās</i> is for a feminine noun. <i>Puerōs</i> is masculine: <i>duōs</i>."],
       ["puerum", 1, "acc. sg.", "noun-number", "<i>Puerum</i> is one boy. Two boys are <i>puerōs</i>."],
       ["laudant", 2, "3rd pl. pres.", "number", "<i>Laudant</i> is “they praise”. “We praise” is <i>laudāmus</i>."]],
      ["order", "<i>Duōs</i> stands beside its noun, <i>puerōs</i>."],
      "Romans usually put the verb last: <i>duōs puerōs laudāmus</i>.",
      [{ say: "Look at the verb: “we praise”. Which ending says we?", eliminates: "number" },
       { say: "Two boys: <i>puer</i> is masculine. Which form of <i>duo</i>?" }],
      "<i>Duo</i> changes to fit its noun: <i>duōs puerōs</i>, two boys, the object."),

    q(2, "Three of the women came.", null, [
      w("Trēs", "nom", "trēs", "three", "three", "nom. pl."),
      w("ex", null, "ex", "out of, from", "of", "preposition"),
      w("fēminīs", "abl", "fēmina", "woman", "the women", "abl. pl."),
      w("vēnērunt", "verb", "veniō", "come", "(they) came", "3rd pl. perf.", { after: "." })],
      [["fēminās", 2, "acc. pl.", "preposition", "<i>Ex</i> takes the ablative: <i>ex fēminīs</i>. <i>Fēminās</i> is the accusative."],
       ["tria", 0, "nom. pl.", "gender", "<i>Tria</i> is for a neuter. Women are feminine: <i>trēs</i>."],
       ["veniunt", 3, "3rd pl. pres.", "tense", "<i>Veniunt</i> is “they come”, now. “Came” is <i>vēnērunt</i>."]],
      ["preposition", "<i>Ex</i> stands right before <i>fēminīs</i>."],
      "Romans usually put the verb last: <i>trēs ex fēminīs vēnērunt</i>.",
      [{ say: "Look at the verb: “came” is done. Which form?", eliminates: "tense" },
       { say: "“Of the women” after <i>trēs</i> is <i>ex</i>. Which case follows <i>ex</i>?" }],
      "After a counting word like <i>trēs</i>, “of” is <i>ex</i> with the ablative: <i>trēs ex fēminīs</i>, three of the women."),

    q(3, "We have no water.", null, [
      w("Nihil", "acc", "nihil", "nothing", "no", "acc. sg."),
      w("aquae", "gen", "aqua", "water", "water", "gen. sg.", { of: 0 }),
      w("habēmus", "verb", "habeō", "have, hold", "(we) have", "1st pl. pres.", { after: "." })],
      [["aqua", 1, "nom. sg.", "whose", "<i>Aqua</i> is the subject form. After <i>nihil</i> the genitive: <i>aquae</i>."],
       ["habētis", 2, "2nd pl. pres.", "number", "<i>Habētis</i> is “you (pl.) have”. “We have” is <i>habēmus</i>."],
       ["habēbāmus", 2, "1st pl. impf.", "tense", "<i>Habēbāmus</i> is “we used to have”. “We have”, now: <i>habēmus</i>."]],
      ["order", "<i>Nihil</i> and <i>aquae</i> stand together."],
      "Romans usually put the verb last: <i>nihil aquae habēmus</i>.",
      [{ say: "Look at the verb: “we have”. Which ending says we?", eliminates: "number" },
       { say: "“No water” is “nothing of water” in Latin. Which case says of what?" }],
      "Here <i>nihil</i> takes the genitive: <i>nihil aquae</i>, no water. English has no “of”."),

    q(4, "The queen entrusted the money to her son.", null, [
      w("Rēgīna", "nom", "rēgīna", "queen", "the queen", "nom. sg."),
      w("pecūniam", "acc", "pecūnia", "money", "the money", "acc. sg."),
      w("fīliō", "dat", "fīlius", "son", "to her son", "dat. sg."),
      w("commīsit", "verb", "committō", "entrust, commit", "entrusted", "3rd sg. perf.", { after: "." })],
      [["mīsit", 3, "3rd sg. perf.", "meaning", "<i>Mīsit</i> is “sent”. “Entrusted” is <i>commīsit</i>.", "mittō"],
       ["fīliī", 2, "gen. sg.", "to-whom", "<i>Fīliī</i> is “of the son” or “the sons”. “To her son”: <i>fīliō</i>."],
       ["committit", 3, "3rd sg. pres.", "tense", "<i>Committit</i> is “entrusts”, now. “Entrusted” is <i>commīsit</i>."]],
      null,
      "Romans usually put the verb last: <i>rēgīna pecūniam fīliō commīsit</i>.",
      [{ say: "Look at the verb: “entrusted” is done. Which form?", eliminates: "tense" },
       { say: "“To her son”: which case says to whom?" }],
      "<i>Committō</i> takes the thing, <i>pecūniam</i>, and the person in the dative, <i>fīliō</i>."),

    q(5, "among the sailors", "acc", [
      w("inter", null, "inter", "between, among", "among", "preposition"),
      w("nautās", "acc", "nauta", "sailor", "the sailors", "acc. pl.")],
      [["nautīs", 1, "abl. pl.", "preposition", "<i>Nautīs</i> is the dative or the ablative. <i>Inter</i> takes the accusative: <i>nautās</i>."],
       ["nautae", 1, "nom. pl.", "preposition", "<i>Nautae</i>: the sailors as subject, or “of” or “to the sailor”. After <i>inter</i>: <i>nautās</i>."],
       ["nautam", 1, "acc. sg.", "noun-number", "<i>Nautam</i> is one sailor. Among the sailors, more than one: <i>nautās</i>."]],
      ["preposition", "<i>Inter</i> stands right before <i>nautās</i>."],
      null,
      [{ say: "After <i>inter</i>: which case?", eliminates: "preposition" },
       { say: "Among the sailors: one sailor, or more?" }],
      "<i>Inter</i>, “between” or “among”, takes the accusative: <i>inter nautās</i>."),

    q(6, "with a thousand friends", "abl", [
      w("cum", null, "cum", "with", "with", "preposition"),
      w("mīlle", "abl", "mīlle", "a thousand", "a thousand", "abl. pl.", { of: 2 }),
      w("amīcīs", "abl", "amīcus", "friend", "friends", "abl. pl.")],
      [["amīcōs", 2, "acc. pl.", "preposition", "<i>Amīcōs</i> is the accusative. <i>Cum</i> takes the ablative: <i>amīcīs</i>."],
       ["amīcō", 2, "abl. sg.", "noun-number", "<i>Amīcō</i> is one friend. A thousand friends: <i>amīcīs</i>."],
       ["mīlibus", 1, "abl. pl.", "meaning", "<i>Mīlibus</i> is thousands, with the genitive. A thousand: <i>mīlle</i>.", "mīlia"]],
      ["preposition", "<i>Cum</i> stands first, and <i>mīlle</i> beside <i>amīcīs</i>."],
      "Romans usually put the number before its noun: <i>cum mīlle amīcīs</i>.",
      [{ say: "After <i>cum</i>: which case?", eliminates: "preposition" },
       { say: "A thousand: <i>mīlle</i>, or <i>mīlia</i>?" }],
      "<i>Mīlle</i> has one form and stands beside its noun in any case: <i>cum mīlle amīcīs</i>."),

    q(7, "part of the sea", "nom", [
      w("pars", "nom", "pars", "part, share", "part", "nom. sg."),
      w("maris", "gen", "mare", "sea", "of the sea", "gen. sg.", { of: 0 })],
      [["mare", 1, "nom. sg.", "whose", "<i>Mare</i> is the subject or object form. “Of the sea” is <i>maris</i>."],
       ["marium", 1, "gen. pl.", "noun-number", "<i>Marium</i> is “of the seas”, more than one. One sea: <i>maris</i>."],
       ["partem", 0, "acc. sg.", "who-whom", "<i>Partem</i> is the object form. “Part” as the subject: <i>pars</i>."]],
      null,
      "Romans usually put the part first: <i>pars maris</i>.",
      [{ say: "“Of the sea”: which case says of what?", eliminates: "whose" },
       { say: "One sea, or more?" }],
      "After <i>pars</i> the genitive says of what: <i>pars maris</i>, part of the sea."),

    q(8, "The boy writes to two girls at the first hour.", null, [
      w("Puer", "nom", "puer", "boy", "the boy", "nom. sg."),
      w("prīmā", "abl", "prīmus", "first", "first", "abl. sg.", { of: 2 }),
      w("hōrā", "abl", "hōra", "hour, time", "at the hour", "abl. sg."),
      w("duābus", "dat", "duo", "two", "two", "dat. pl.", { of: 4 }),
      w("puellīs", "dat", "puella", "girl", "to girls", "dat. pl."),
      w("scrībit", "verb", "scrībō", "write", "writes", "3rd sg. pres.", { after: "." })],
      [["tertiā", 1, "abl. sg.", "meaning", "<i>Tertiā</i> is “third”, a place in a row. “At the first hour”: <i>prīmā</i>, with <i>hōrā</i>’s <b>-ā</b>.", "tertius"],
       ["duās", 3, "acc. pl.", "to-whom", "<i>Duās</i> is the object form. “To two girls”: <i>duābus</i>."],
       ["scrībunt", 5, "3rd pl. pres.", "number", "<i>Scrībunt</i> is “they write”. The boy is one: <i>scrībit</i>."]],
      ["order", "<i>Prīmā</i> stands beside <i>hōrā</i>, and <i>duābus</i> beside <i>puellīs</i>."],
      "Romans usually put the verb last: <i>puer prīmā hōrā duābus puellīs scrībit</i>.",
      [{ say: "Look at the verb: “writes”, one boy. Which ending?", eliminates: "number" },
       { say: "“First” is <i>prīmus</i>, here with <i>hōrā</i>. “To two girls”: which case says to whom?" }],
      "A time word in the ablative, alone, says when: <i>prīmā hōrā</i>. <i>Duābus</i> agrees with <i>puellīs</i>: to two girls."),

    q(9, "And so the people drove out the tyrant.", null, [
      w("Itaque", null, "itaque", "and so, therefore", "and so", "adverb"),
      w("populus", "nom", "populus", "the people, a nation", "the people", "nom. sg."),
      w("tyrannum", "acc", "tyrannus", "tyrant", "the tyrant", "acc. sg."),
      w("ēiēcit", "verb", "ēiciō", "throw out, drive out", "drove out", "3rd sg. perf.", { after: "." })],
      [["iēcit", 3, "3rd sg. perf.", "meaning", "<i>Iēcit</i> is “threw”, of <i>iaciō</i>. “Drove out” is <i>ēiēcit</i>, of <i>ēiciō</i>.", "iaciō"],
       ["ēicit", 3, "3rd sg. pres.", "tense", "<i>Ēicit</i> is “drives out”, now. “Drove out” is <i>ēiēcit</i>."],
       ["tyrannī", 2, "gen. sg.", "who-whom", "<i>Tyrannī</i> is “of the tyrant” or “the tyrants”. Whom they drove out: <i>tyrannum</i>."]],
      ["order", "<i>Itaque</i> stands first in its sentence."],
      "<i>Itaque</i> stands first, and Romans usually put the verb last: <i>itaque populus tyrannum ēiēcit</i>.",
      [{ say: "Look at the verb: “drove out” is done. Which form?", eliminates: "tense" },
       { say: "“And so” is <i>itaque</i>. Where does it stand?" }],
      "<i>Itaque</i> stands first in its sentence. <i>Ēiēcit</i>, from <i>ēiēcī</i>: drove out."),

    q(10, "Two thousand women were waiting.", null, [
      w("Duo", "nom", "duo", "two", "two", "nom. pl.", { of: 1 }),
      w("mīlia", "nom", "mīlia", "thousands", "thousand", "nom. pl."),
      w("fēminārum", "gen", "fēmina", "woman", "women", "gen. pl.", { of: 1 }),
      w("exspectābant", "verb", "exspectō", "look for, expect, await", "(they) were waiting", "3rd pl. impf.", { after: "." })],
      [["mīlle", 1, "nom. pl.", "meaning", "<i>Mīlle</i> is one thousand. Two thousand is <i>duo mīlia</i>.", "mīlle"],
       ["fēminae", 2, "nom. pl.", "whose", "<i>Fēminae</i> is a subject form here. <i>Mīlia</i> takes the genitive: <i>fēminārum</i>."],
       ["duae", 0, "nom. pl.", "gender", "<i>Duae</i> is for a feminine. <i>Mīlia</i> is neuter: <i>duo</i>."],
       ["exspectābat", 3, "3rd sg. impf.", "number", "<i>Exspectābat</i> is one. <i>Mīlia</i> is plural: <i>exspectābant</i>."]],
      ["order", "<i>Duo</i>, <i>mīlia</i> and <i>fēminārum</i> stand together."],
      "Romans usually put the verb last: <i>duo mīlia fēminārum exspectābant</i>.",
      [{ say: "Look at the verb: “were waiting”, more than one. Which ending?", eliminates: "number" },
       { say: "Two thousand: <i>mīlle</i> or <i>mīlia</i>? And which case after it?" }],
      "<i>Mīlia</i> is a neuter noun: <i>duo mīlia</i>, with the genitive <i>fēminārum</i>."),

    q(11, "The miserable farmers saw the storm.", null, [
      w("Miserī", "nom", "miser", "wretched, miserable", "miserable", "nom. pl.", { of: 1 }),
      w("agricolae", "nom", "agricola", "farmer", "the farmers", "nom. pl."),
      w("tempestātem", "acc", "tempestās", "weather, storm", "the storm", "acc. sg."),
      w("vīdērunt", "verb", "videō", "see", "(they) saw", "3rd pl. perf.", { after: "." })],
      [["miserae", 0, "nom. pl.", "gender", "<i>Miserae</i> is feminine. <i>Agricola</i> is masculine: <i>miserī</i>."],
       ["tempestātēs", 2, "acc. pl.", "noun-number", "<i>Tempestātēs</i> is more than one storm. One storm: <i>tempestātem</i>."],
       ["vident", 3, "3rd pl. pres.", "tense", "<i>Vident</i> is “they see”, now. “Saw” is <i>vīdērunt</i>."]],
      ["order", "<i>Miserī</i> stands beside <i>agricolae</i>."],
      "Romans usually put the verb last: <i>miserī agricolae tempestātem vīdērunt</i>.",
      [{ say: "Look at the verb: “saw” is done. Which form?", eliminates: "tense" },
       { say: "<i>Agricola</i> ends in <b>-a</b> but is masculine. Which form of <i>miser</i>?" }],
      "<i>Miser</i> keeps its e: <i>miserī</i>, masculine, beside <i>agricolae</i>. <i>Tempestātem</i>: the storm."),

    q(12, "A thousand friends will come to Italy.", null, [
      w("Mīlle", "nom", "mīlle", "a thousand", "a thousand", "nom. pl.", { of: 1 }),
      w("amīcī", "nom", "amīcus", "friend", "friends", "nom. pl."),
      w("ad", null, "ad", "to, up to, near to", "to", "preposition"),
      w("Italiam", "acc", "Italia", "Italy", "Italy", "acc. sg."),
      w("venient", "verb", "veniō", "come", "(they) will come", "3rd pl. fut.", { after: "." })],
      [["mīlia", 0, "nom. pl.", "meaning", "<i>Mīlia</i> is thousands, with the genitive. “A thousand” is <i>mīlle</i>.", "mīlia"],
       ["Italiā", 3, "abl. sg.", "preposition", "<i>Ad</i> takes the accusative: <i>ad Italiam</i>. <i>Italiā</i> is the ablative."],
       ["veniunt", 4, "3rd pl. pres.", "tense", "<i>Veniunt</i> is “they come”, now. “Will come” is <i>venient</i>."]],
      ["preposition", "<i>Ad</i> stands right before <i>Italiam</i>, and <i>mīlle</i> beside <i>amīcī</i>."],
      "Romans usually put the verb last: <i>mīlle amīcī ad Italiam venient</i>.",
      [{ say: "Look at the verb: “will come” is later. Which form?", eliminates: "tense" },
       { say: "“A thousand”: <i>mīlle</i> or <i>mīlia</i>?" }],
      "<i>Mīlle</i> has one form and stands beside its noun: <i>mīlle amīcī</i>. “To Italy” is <i>ad Italiam</i>.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["15l"] = {
    chapter: 15, grade: 7,
    method: [
      { title: "Find the doer", text: "Who does it, and how many? The verb’s ending follows: one boy, scrībit; we, habēmus." },
      { title: "Give each its job", text: "“Three of the women”: trēs ex fēminīs. “Part of the sea”: pars maris. “At the first hour”: prīmā hōrā." },
      { title: "Match the endings", text: "duo changes to fit its noun: duōs puerōs, duo mīlia. ex takes the ablative, inter the accusative." }
    ],
    files: [{
      id: "c15-lat", n: 11, title: "Say It in Latin",
      blurb: "Read the English and build the Latin: trēs ex, mīlia, prīmā hōrā.",
      briefing: [
        { mood: "wave", say: "Now the other way round: English, as on your quizzes, and Latin words to build it with. Some of the Latin words are traps. Your class’s “you all” is my “you (pl.)”." },
        { mood: "point", show: "recap", say: "My method: find who does it, give each word the ending of its job, then check that the words match." },
        { mood: "think", say: "Numbers: <i>ūnus</i>, <i>duo</i> and <i>trēs</i> change to fit their noun; from <i>quattuor</i> to <i>centum</i> each has one form. <i>Mīlia</i> takes the genitive." },
        { mood: "think", say: "After a counting word like <i>trēs</i>, “of” is <i>ex</i> with the ablative. After <i>pars</i>, <i>nihil</i> or <i>mīlia</i>, the whole stands in the genitive. A time word in the ablative, alone, says when." },
        { mood: "search", say: "Let’s write some Latin. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "abl", text: "trēs ex fēminīs, three of the women; prīmā hōrā, at the first hour." },
        { k: "gen", text: "duo mīlia fēminārum; pars maris; nihil aquae, no water." },
        { k: "acc", text: "inter takes the accusative: inter nautās, among the sailors." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
