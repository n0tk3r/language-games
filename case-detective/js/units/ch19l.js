/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 19 (8th grade, Latin II), add-on "19l" (2.22).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["19l"] and has no other effect. The game loads it with the
 * files of chapter 19 (chapter 19's entry in js/courses.js names it in more) and adds its file after them: the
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
 *   decoys       wrong tiles { t, w, f, k, say, lemma? }: a real form of the word w stands for (or of
 *                lemma), the form f, the slip k (number, noun-number, whose, to-whom, preposition, gender,
 *                person, meaning, tense, voice, who-whom), say what the Inspector says when it is on the line;
 *                w may list the two words of a perfect passive when one word stands in for both (laudātur)
 *   order        { k, say }: what the Inspector says when the right tiles stand in an order the order rule
 *                does not accept (left out where every order is right)
 *   usual        why Romans would usually say it as the words stand, where more orders are right
 * Each word has its dictionary meaning g (shown on a tap before the answer), its meaning in this sentence en
 * and its form f. A describing word and a genitive have of, the index of their noun in words. The perfect
 * passive system is ONE verb of TWO words, the participle and its form of sum: each carries pv, the index of
 * the other, and both carry the pair's f ("3rd sg. perf. passive", "3rd sg. plup. passive", "3rd pl. fut.
 * perf. passive") and its en; the form of sum also carries of, the index of its participle, so the two stand
 * side by side, in either order. Each Latin word is a tile of its own. The interrogative pronoun quis, quid
 * has the lemma "quis", the interrogative adjective quī? quae? quod? the lemma "quī?". The English fixes each
 * choice: one or several, the person, the tense ("had been" for the pluperfect, "will have been" for the
 * future perfect), "by" with a person for the agent, and the gender through the subject's noun.
 *
 * CD_MORE["19l"] = {
 *   chapter: 19, grade: 8,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c19-lat  Say It in Latin: read the English as on the class's quizzes and build the Latin from word
 *              tiles; the perfect passive (first, second, third and fourth conjugations), the pluperfect and
 *              the future perfect passive; the participle agreeing with its subject; the agent with ā and ab;
 *              quis, quid and quod, the question word that goes with a noun; argūmentum, auctor,
 *              beneficium, familia, iūdex, certus, immortālis, iam.
 *   ]
 * }
 *
 * Words: chapters 1 to 19 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter (the pronoun quis? quid? has the lemma "quis", the adjective quī? quae? quod? the lemma "quī?").
 * Every tile, right or decoy, is a real form of its word.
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
    var o = { id: "c19-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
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
  var AB = function (form) { return w(form || "ā", null, "ā / ab", "from, away from; by", "by", "preposition"); };

  var QUESTIONS = [
    q(1, "a sure proof", "nom", [
      w("argūmentum", "nom", "argūmentum", "proof, evidence, argument", "a proof", "nom. sg."),
      w("certum", "nom", "certus", "sure, certain", "sure", "nom. sg.", { of: 0 })],
      [["certus", 1, "nom. sg.", "gender", "<i>Certus</i> is masculine. <i>Argūmentum</i> is neuter: <i>certum</i>."],
       ["argūmenta", 0, "nom. pl.", "noun-number", "<i>Argūmenta</i>, subject or object form, is several proofs. One proof: <i>argūmentum</i>."]],
      null,
      "Romans usually put the describing word after its noun: <i>argūmentum certum</i>.",
      [{ say: "“A sure proof”, with nothing before it: which case? <i>Argūmentum</i> is neuter.", eliminates: "gender" },
       { say: "A proof: one, or more?" }],
      "With nothing before it, the phrase is nominative: <i>argūmentum</i>, one proof, neuter. <i>Certum</i> is neuter and one, like it."),

    q(2, "Your (sg.) kindness has been praised.", null, [
      w("Beneficium", "nom", "beneficium", "benefit, kindness; favor", "kindness", "nom. sg."),
      w("tuum", "nom", "tuus", "your", "your (sg.)", "nom. sg.", { of: 0 }),
      w("laudātum", "verb", "laudō", "praise", "has been praised", "3rd sg. perf. passive", { pv: 3 }),
      w("est", "verb", "sum", "be", "has been praised", "3rd sg. perf. passive", { pv: 2, of: 2, after: "." })],
      [["laudātur", [2, 3], "3rd sg. pres. passive", "tense", "<i>Laudātur</i> is the present: is praised. “Has been praised” is the perfect: <i>laudātum est</i>."],
       ["laudātus", 2, "3rd sg. perf. passive", "gender", "<i>Laudātus</i> is masculine. <i>Beneficium</i> is neuter: <i>laudātum</i>."],
       ["sunt", 3, "3rd pl. pres.", "number", "<i>Sunt</i> is for several. One kindness: <i>est</i>, beside <i>laudātum</i>."]],
      ["order", "Here <i>tuum</i> stays beside <i>beneficium</i>, and <i>laudātum</i> and <i>est</i> stand side by side."],
      "Romans usually put <i>tuus</i> after its noun and the verb last: <i>beneficium tuum laudātum est</i>.",
      [{ say: "Look at the verb: “has been praised” is done. One word, or two?", eliminates: "tense" },
       { say: "<i>Beneficium</i> is neuter, and one. Which participle, and which form of <i>sum</i>?" }],
      "<i>Laudātum est</i>, the participle with <i>est</i>, is the perfect passive: has been praised. <i>Laudātum</i> is neuter and one, as <i>beneficium</i> is."),

    q(3, "with the author’s family", "abl", [
      w("cum", null, "cum", "with", "with", "preposition"),
      w("familiā", "abl", "familia", "household, family", "the family", "abl. sg."),
      w("auctōris", "gen", "auctor", "author", "the author’s", "gen. sg.", { of: 1 })],
      [["familiam", 1, "acc. sg.", "preposition", "<i>Familiam</i> is the object form. After <i>cum</i>, the ablative: <i>familiā</i>."],
       ["auctor", 2, "nom. sg.", "whose", "<i>Auctor</i> is the subject form. “The author’s” says whose: the genitive, <i>auctōris</i>."],
       ["familiīs", 1, "abl. pl.", "noun-number", "<i>Familiīs</i>, dative or ablative, is several families. One family: <i>familiā</i>."]],
      ["preposition", "<i>Cum</i> stands first, and <i>auctōris</i> beside <i>familiā</i>."],
      "Romans usually put the owner after the thing owned: <i>cum familiā auctōris</i>.",
      [{ say: "“With the family”: after <i>cum</i>, which case?", eliminates: "preposition" },
       { say: "“The author’s” says whose: which form of <i>auctor</i>?" }],
      "<i>Cum</i>, “with”, takes the ablative: <i>familiā</i>, with a long <b>-ā</b>. <i>Auctōris</i>, the genitive, says whose family."),

    q(4, "The books have already been read.", null, [
      w("Librī", "nom", "liber", "book", "the books", "nom. pl."),
      w("iam", null, "iam", "now, already, soon", "already", "adverb"),
      w("lēctī", "verb", "legō", "read", "(they) have been read", "3rd pl. perf. passive", { pv: 3 }),
      w("sunt", "verb", "sum", "be", "(they) have been read", "3rd pl. perf. passive", { pv: 2, of: 2, after: "." })],
      [["est", 3, "3rd sg. pres.", "number", "<i>Est</i> is for one. The books are several: <i>sunt</i>, beside <i>lēctī</i>."],
       ["lēgērunt", [2, 3], "3rd pl. perf.", "voice", "<i>Lēgērunt</i> is active: they have read. The books were read by someone: <i>lēctī sunt</i>."],
       ["erant", 3, "3rd pl. impf.", "tense", "<i>Lēctī erant</i> is “had been read”. “Have been read” is <i>lēctī sunt</i>."]],
      ["order", "Here <i>lēctī</i> and <i>sunt</i> stand side by side: one verb of two words."],
      "Romans usually put <i>iam</i> before the verb, and the verb last: <i>librī iam lēctī sunt</i>.",
      [{ say: "Look at the verb: did the books read, or were they read?", eliminates: "voice" },
       { say: "The books: one, or several? Have been, or had been?" }],
      "<i>Lēctī sunt</i>, the participle with <i>sunt</i>, is the perfect passive: have been read. <i>Lēctī</i> is masculine plural, as <i>librī</i> is."),

    q(5, "Who was warned by the consul?", null, [
      w("Quis", "nom", "quis", "who? what?", "who", "nom. sg."),
      AB(),
      w("cōnsule", "abl", "cōnsul", "consul", "the consul", "abl. sg."),
      w("monitus", "verb", "moneō", "remind, advise, warn", "was warned", "3rd sg. perf. passive", { pv: 4 }),
      w("est", "verb", "sum", "be", "was warned", "3rd sg. perf. passive", { pv: 3, of: 3, after: "?" })],
      [["quem", 0, "acc. sg.", "who-whom", "<i>Quem</i> is the object form: whom. Here the one warned is the subject: <i>quis</i>."],
       ["monēbātur", [3, 4], "3rd sg. impf. passive", "tense", "<i>Monēbātur</i> is “was being warned”. “Was warned”, done, is <i>monitus est</i>."],
       ["cōnsulem", 2, "acc. sg.", "preposition", "<i>Cōnsulem</i> is the object form. After <i>ā</i>, the agent is the ablative: <i>cōnsule</i>."]],
      ["order", "Here <i>quis</i> stands first, <i>ā</i> right before <i>cōnsule</i>, and <i>monitus</i> and <i>est</i> side by side."],
      "Romans usually put the question word first and the verb last: <i>quis ā cōnsule monitus est</i>.",
      [{ say: "Look at the verb: “was warned”, done, or “was being warned”?", eliminates: "tense" },
       { say: "Who was warned: the subject, or the object? After <i>ā</i>, which case?" }],
      "<i>Quis</i>, the subject, asks who. <i>Monitus est</i> is the perfect passive: was warned. <i>Ā cōnsule</i> is the agent: by the consul."),

    q(6, "of the immortal gods", "gen", [
      w("deōrum", "gen", "deus", "god", "of the gods", "gen. pl."),
      w("immortālium", "gen", "immortālis", "immortal", "immortal", "gen. pl.", { of: 0 })],
      [["deōs", 0, "acc. pl.", "whose", "<i>Deōs</i> is the object form. “Of the gods” says whose: the genitive, <i>deōrum</i>."],
       ["immortālis", 1, "gen. sg.", "number", "<i>Immortālis</i>, subject form or “of”, is one. The gods are several: <i>immortālium</i>."]],
      null,
      "Romans usually put <i>immortālis</i> after its noun: <i>deōrum immortālium</i>.",
      [{ say: "“Of the gods” says whose: which case?", eliminates: "whose" },
       { say: "The gods: one, or several? Which form of <i>immortālis</i>?" }],
      "“Of the immortal gods” is the genitive plural: <i>deōrum</i>. <i>Immortālis</i> goes like <i>fortis</i>: <i>immortālium</i>, with <b>-ium</b>."),

    q(7, "The gift will have been sent to the king.", null, [
      w("Dōnum", "nom", "dōnum", "gift, present", "the gift", "nom. sg."),
      w("rēgī", "dat", "rēx", "king", "to the king", "dat. sg."),
      w("missum", "verb", "mittō", "send", "will have been sent", "3rd sg. fut. perf. passive", { pv: 3 }),
      w("erit", "verb", "sum", "be", "will have been sent", "3rd sg. fut. perf. passive", { pv: 2, of: 2, after: "." })],
      [["erat", 3, "3rd sg. impf.", "tense", "<i>Missum erat</i> is “had been sent”. “Will have been sent” is <i>missum erit</i>."],
       ["missus", 2, "3rd sg. fut. perf. passive", "gender", "<i>Missus</i> is masculine. <i>Dōnum</i> is neuter: <i>missum</i>, like it."],
       ["rēgem", 1, "acc. sg.", "to-whom", "<i>Rēgem</i> is the object form. Here “to the king”, with no <i>ad</i>, is the dative: <i>rēgī</i>."]],
      ["order", "Here <i>missum</i> and <i>erit</i> stand side by side: one verb of two words."],
      "Romans usually put the verb last: <i>dōnum rēgī missum erit</i>.",
      [{ say: "Look at the verb: “will have been sent”. Which form of <i>sum</i>?", eliminates: "tense" },
       { say: "<i>Dōnum</i> is neuter. And “to the king”: which case?" }],
      "<i>Missum erit</i>, the participle with <i>erit</i>, is the future perfect passive: will have been sent. <i>Missum</i> is neuter, as <i>dōnum</i> is."),

    q(8, "What had been prepared for the judges?", null, [
      w("Quid", "nom", "quis", "who? what?", "what", "nom. sg."),
      w("iūdicibus", "dat", "iūdex", "judge, juror", "for the judges", "dat. pl."),
      w("parātum", "verb", "parō", "prepare, provide; get, obtain", "had been prepared", "3rd sg. plup. passive", { pv: 3 }),
      w("erat", "verb", "sum", "be", "had been prepared", "3rd sg. plup. passive", { pv: 2, of: 2, after: "?" })],
      [["quod", 0, "nom. sg.", "meaning", "<i>Quod</i> goes with a noun: <i>quod dōnum</i>, which gift. Alone, “what?” is <i>quid</i>.", "quī?"],
       ["parātus", 2, "3rd sg. plup. passive", "gender", "<i>Parātus</i> is masculine. <i>Quid</i>, a thing, is neuter: <i>parātum</i>."],
       ["erit", 3, "3rd sg. fut.", "tense", "<i>Parātum erit</i> is “will have been prepared”. “Had been” is <i>erat</i>."]],
      ["order", "Here <i>quid</i> stands first, and <i>parātum</i> and <i>erat</i> side by side: one verb of two words."],
      "Romans usually put the question word first and the verb last: <i>quid iūdicibus parātum erat</i>.",
      [{ say: "Look at the verb: “had been prepared”. Which form of <i>sum</i>?", eliminates: "tense" },
       { say: "“What”, alone, with no noun: <i>quid</i>, or <i>quod</i>?" }],
      "<i>Quid</i>, neuter, is the subject: what. <i>Parātum erat</i> is the pluperfect passive: had been prepared. <i>Iūdicibus</i> is the dative here: for the judges."),

    q(9, "We were taught by the author.", null, [
      AB("Ab"),
      w("auctōre", "abl", "auctor", "author", "the author", "abl. sg."),
      w("doctī", "verb", "doceō", "teach", "we were taught", "1st pl. perf. passive", { pv: 3 }),
      w("sumus", "verb", "sum", "be", "we were taught", "1st pl. perf. passive", { pv: 2, of: 2, after: "." })],
      [["estis", 3, "2nd pl. pres.", "person", "<i>Doctī estis</i> is “you (pl.) were taught”. We: <i>doctī sumus</i>."],
       ["docēmur", [2, 3], "1st pl. pres. passive", "tense", "<i>Docēmur</i> is the present: we are taught. “Were taught”, done: <i>doctī sumus</i>."],
       ["auctōrem", 1, "acc. sg.", "preposition", "<i>Auctōrem</i> is the object form. After <i>ab</i>, the agent is the ablative: <i>auctōre</i>."]],
      ["order", "Here <i>ab</i> stands right before <i>auctōre</i>, and <i>doctī</i> and <i>sumus</i> side by side."],
      "Romans usually put the verb last: <i>ab auctōre doctī sumus</i>.",
      [{ say: "Look at the verb: “we were taught”. Who, and which form of <i>sum</i>?", eliminates: "person" },
       { say: "“By the author”: after <i>ab</i>, which case?" }],
      "<i>Doctī sumus</i>, the participle with <i>sumus</i>, is the perfect passive: we were taught. <i>Ab auctōre</i>, <i>ab</i> before a vowel, is the agent."),

    q(10, "The poet was helped by the queen.", null, [
      w("Poēta", "nom", "poēta", "poet", "the poet", "nom. sg."),
      AB(),
      w("rēgīnā", "abl", "rēgīna", "queen", "the queen", "abl. sg."),
      w("iūtus", "verb", "iuvō", "help, aid, assist", "was helped", "3rd sg. perf. passive", { pv: 4 }),
      w("est", "verb", "sum", "be", "was helped", "3rd sg. perf. passive", { pv: 3, of: 3, after: "." })],
      [["iūta", 3, "3rd sg. perf. passive", "gender", "<i>Iūta</i> is the feminine of one. <i>Poēta</i> ends in <b>-a</b>, but it is masculine: <i>iūtus</i>."],
       ["iuvātur", [3, 4], "3rd sg. pres. passive", "tense", "<i>Iuvātur</i> is the present: is helped. “Was helped”, done: <i>iūtus est</i>."],
       ["rēgīnam", 2, "acc. sg.", "preposition", "<i>Rēgīnam</i> is the object form. After <i>ā</i>, the agent is the ablative: <i>rēgīnā</i>."]],
      ["order", "Here <i>ā</i> stands right before <i>rēgīnā</i>, and <i>iūtus</i> and <i>est</i> side by side."],
      "Romans usually put the verb last: <i>poēta ā rēgīnā iūtus est</i>.",
      [{ say: "Look at the verb: “was helped”, done. One word, or two?", eliminates: "tense" },
       { say: "<i>Poēta</i> ends in <b>-a</b>: is it masculine or feminine?" }],
      "<i>Iūtus est</i> is the perfect passive of <i>iuvō</i>: was helped. <i>Iūtus</i> is masculine, as <i>poēta</i> is; <i>ā rēgīnā</i> is the agent."),

    q(11, "The truth was found by the girl.", null, [
      w("Vēritās", "nom", "vēritās", "truth", "the truth", "nom. sg."),
      AB(),
      w("puellā", "abl", "puella", "girl", "the girl", "abl. sg."),
      w("inventa", "verb", "inveniō", "come upon, find", "was found", "3rd sg. perf. passive", { pv: 4 }),
      w("est", "verb", "sum", "be", "was found", "3rd sg. perf. passive", { pv: 3, of: 3, after: "." })],
      [["inventus", 3, "3rd sg. perf. passive", "gender", "<i>Inventus</i> is masculine. <i>Vēritās</i> is feminine: <i>inventa</i>."],
       ["invēnit", [3, 4], "3rd sg. perf.", "voice", "<i>Invēnit</i> is active: he / she / it found. Here the truth was found: <i>inventa est</i>."],
       ["puellīs", 2, "abl. pl.", "noun-number", "<i>Puellīs</i>, dative or ablative, is several girls. One girl: <i>puellā</i>."]],
      ["order", "Here <i>ā</i> stands right before <i>puellā</i>, and <i>inventa</i> and <i>est</i> side by side."],
      "Romans usually put the verb last: <i>vēritās ā puellā inventa est</i>.",
      [{ say: "Look at the verb: did the truth find, or was it found?", eliminates: "voice" },
       { say: "<i>Vēritās</i> is feminine. One girl, or more?" }],
      "<i>Inventa est</i> is the perfect passive of <i>inveniō</i>: was found. <i>Inventa</i> is feminine, as <i>vēritās</i> is; <i>ā puellā</i> is the agent."),

    q(12, "Which poem was recited by the boy?", null, [
      w("Quod", "nom", "quī?", "what? which?", "which", "nom. sg.", { of: 1 }),
      w("carmen", "nom", "carmen", "song, poem", "poem", "nom. sg."),
      AB(),
      w("puerō", "abl", "puer", "boy", "the boy", "abl. sg."),
      w("recitātum", "verb", "recitō", "read aloud, recite", "was recited", "3rd sg. perf. passive", { pv: 5 }),
      w("est", "verb", "sum", "be", "was recited", "3rd sg. perf. passive", { pv: 4, of: 4, after: "?" })],
      [["quid", 0, "nom. sg.", "meaning", "<i>Quid</i> asks “what?” alone. With a noun, “which poem?” is <i>quod carmen</i>.", "quis"],
       ["recitātus", 4, "3rd sg. perf. passive", "gender", "<i>Recitātus</i> is masculine. <i>Carmen</i> is neuter: <i>recitātum</i>."],
       ["puerum", 3, "acc. sg.", "preposition", "<i>Puerum</i> is the object form. After <i>ā</i>, the agent is the ablative: <i>puerō</i>."]],
      ["order", "Here <i>quod carmen</i> stands first, <i>ā</i> right before <i>puerō</i>, and the verb’s two words side by side."],
      "Romans usually put the question word and its noun first and the verb last: <i>quod carmen ā puerō recitātum est</i>.",
      [{ say: "Look at the verb: “was recited”. <i>Carmen</i> is neuter: which participle?", eliminates: "gender" },
       { say: "“Which poem”, with a noun: <i>quod</i>, or <i>quid</i>? After <i>ā</i>, which case?" }],
      "<i>Quod</i>, the question word that goes with a noun: which poem? <i>Recitātum est</i>, neuter like <i>carmen</i>, is the perfect passive.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["19l"] = {
    chapter: 19, grade: 8,
    method: [
      { title: "The verb", text: "Done to the subject, with “was”, “were” or “been”, but no “being”? Then the participle and a form of sum: vocātus est, one verb." },
      { title: "Make it agree", text: "The participle takes its subject’s gender and number; the form of sum, its person and number." },
      { title: "Build it", text: "Here the participle and its form of sum stand side by side. A question usually starts with its question word." }
    ],
    files: [{
      id: "c19-lat", n: 10, title: "Say It in Latin",
      blurb: "Read the English and build the Latin: what was done, and quis? quid? quod?",
      briefing: [
        { mood: "wave", say: "Now the other way round: English, as on your quizzes, and Latin words to build it with. Some of the Latin words are traps. Your class’s “you all” is my “you (pl.)”." },
        { mood: "point", show: "recap", say: "My method: the verb first. Done to the subject, with “was”, “were” or “been”, but no “being”? Then build the participle and its form of <i>sum</i>." },
        { mood: "think", say: "The participle agrees with its subject: <i>nauta servātus est</i>, <i>fīlia servāta est</i>, <i>dōnum servātum est</i>." },
        { mood: "think", say: "Here the participle and its form of <i>sum</i> stand side by side, in either order: <i>vocātus est</i> or <i>est vocātus</i>." },
        { mood: "search", say: "Let’s write some Latin. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "vocātus est, was called; vocātus erat, had been called." },
        { k: "nom", text: "Nauta vocātus est. Nautae vocātī sunt: the sailors were called." },
        { k: "abl", text: "ā patre, by the father: the agent. Quis? Who? Quid? What?" }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
