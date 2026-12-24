/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 23 (8th grade, Latin II), add-on "23l" (2.26).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["23l"] and has no other effect. The game loads it with the
 * files of chapter 23 (chapter 23's entry in js/courses.js names it in more) and adds its file after them: the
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
 *                lemma), the form f, the slip k (number, noun-number, who-whom, whose, to-whom, preposition,
 *                gender, tense, meaning, describes, participle), say what the Inspector says when it is on
 *                the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in an order the order rule
 *                does not accept (left out where every order is right)
 *   usual        how Romans would usually say it, where more orders are right
 * Each word has its dictionary meaning g (shown on a tap before the answer), its meaning in this sentence en
 * and its form f. A describing word and a genitive have of, the index of their noun in words.
 *
 * A participle is a word of its verb: lemma and g are the verb's, r is its case, f names case, number and
 * kind ("nom. sg. pres. participle", "acc. pl. perf. participle", "nom. sg. fut. participle"). Alone beside
 * its noun it has of, as any describing word, and stands side by side with it. With words of its own (an
 * object, ā and the doer) it stands with them between commas, as in the book, and has no of: the words of a
 * comma part stay together, in any order. It agrees with one noun of the sentence only, and that noun stands
 * outside its commas. The English fixes each choice: the kind of the participle ("seeing", "praised", "about
 * to warn"), one or several, the tense, "by" with a person for the doer, and the gender through the noun.
 *
 * CD_MORE["23l"] = {
 *   chapter: 23, grade: 8,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c23-lat  Say It in Latin: read the English as on the class's quizzes and build the Latin from word
 *              tiles; three phrases (a participle in the genitive and the dative; magnanimus beside a noun
 *              of the third declension), then sentences: the present participle (currentem, videntēs,
 *              vertēns, premēns), the perfect passive participle (servātōs, āversum, ēducātus) and the future
 *              participle (ventūrō, dictūrus), each agreeing with its noun in case, number and gender; the
 *              participle against the verb itself; ā and the ablative of the doer; umquam after nēmō;
 *              equus, īnsula, ōrātor, sacerdōs, ostendō, petō, premō, vertō, āvertō, revertō, ēducō, gaudeō.
 *   ]
 * }
 *
 * Words: chapters 1 to 23 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter. Every tile, right or decoy, is a real form of its word.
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
    var o = { id: "c23-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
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
  /** ā or ab with the doer: "by" */
  var AB = function (form) { return w(form || "ā", null, "ā / ab", "from, away from; by", "by", "preposition"); };

  var QUESTIONS = [
    q(1, "of the reading girl", "gen", [
      w("puellae", "gen", "puella", "girl", "of the girl", "gen. sg."),
      w("legentis", "gen", "legō", "pick out, choose; read", "reading", "gen. sg. pres. participle", { of: 0 })],
      [["legentī", 1, "dat. sg. pres. participle", "whose", "<i>Legentī</i> is the dative: to the one reading. “Of” is the genitive: <i>legentis</i>."],
       ["lēctūrae", 1, "gen. sg. fut. participle", "participle", "<i>Lēctūrae</i> is “about to read”. “Reading”, already happening: <i>legentis</i>."],
       ["puellārum", 0, "gen. pl.", "noun-number", "<i>Puellārum</i> is of the girls, several. One girl: <i>puellae</i>."]],
      null,
      "Romans usually put the describing word after its noun: <i>puellae legentis</i>.",
      [{ say: "“Of the girl”: which case says of whom?", eliminates: "whose" },
       { say: "“Reading”: is she doing it already, or about to?" }],
      "“Reading” is the present participle. Its genitive ends in <b>-ntis</b>: <i>legentis</i>. The endings need not rhyme."),

    q(2, "of the great-hearted leader", "gen", [
      w("ducis", "gen", "dux", "leader, guide", "of the leader", "gen. sg."),
      w("magnanimī", "gen", "magnanimus", "great-hearted, brave", "great-hearted", "gen. sg.", { of: 0 })],
      [["magnanimus", 1, "nom. sg.", "whose", "<i>Magnanimus</i> is the subject form. “Of the leader” is the genitive: <i>magnanimī</i>."],
       ["ducī", 0, "dat. sg.", "whose", "<i>Ducī</i> is the dative: to the leader. “Of the leader” is the genitive: <i>ducis</i>."],
       ["ducum", 0, "gen. pl.", "noun-number", "<i>Ducum</i> is of the leaders, several. One leader: <i>ducis</i>."]],
      null,
      "Romans usually put the describing word after its noun: <i>ducis magnanimī</i>.",
      [{ say: "“Of the leader”: which case says of whom?", eliminates: "whose" },
       { say: "One leader, or more?" }],
      "“Of the leader” is the genitive, <i>ducis</i>, and <i>magnanimī</i> agrees with it. The endings need not rhyme."),

    q(3, "to the soldier about to come", "dat", [
      w("mīlitī", "dat", "mīles", "soldier", "to the soldier", "dat. sg."),
      w("ventūrō", "dat", "veniō", "come", "about to come", "dat. sg. fut. participle", { of: 0 })],
      [["ventūrī", 1, "gen. sg. fut. participle", "rhyme", "<i>Ventūrī</i> rhymes with <i>mīlitī</i>, but it is the genitive. The dative of <i>ventūrus</i>: <i>ventūrō</i>."],
       ["venientī", 1, "dat. sg. pres. participle", "participle", "<i>Venientī</i> is “coming”, already happening. “About to come” has <b>-ūr-</b>: <i>ventūrō</i>."],
       ["ventūrae", 1, "dat. sg. fut. participle", "gender", "<i>Ventūrae</i> is feminine. <i>Mīles</i> is masculine: <i>ventūrō</i>."],
       ["mīlitem", 0, "acc. sg.", "to-whom", "<i>Mīlitem</i> is the object form. “To the soldier” is the dative: <i>mīlitī</i>."]],
      null,
      "Romans usually put the describing word after its noun: <i>mīlitī ventūrō</i>.",
      [{ say: "“To the soldier”: which case says to whom?", eliminates: "to-whom" },
       { say: "“About to come”: is he here yet? And the endings need not rhyme." }],
      "“About to come” is the future participle, <i>ventūrus</i>. Its dative is <i>ventūrō</i>, beside <i>mīlitī</i>: no rhyme."),

    q(4, "The leader shows the running horse.", null, [
      w("Dux", "nom", "dux", "leader, guide", "the leader", "nom. sg."),
      w("equum", "acc", "equus", "horse", "the horse", "acc. sg."),
      w("currentem", "acc", "currō", "run, move quickly", "running", "acc. sg. pres. participle", { of: 1 }),
      w("ostendit", "verb", "ostendō", "exhibit, show, display", "shows", "3rd sg. pres.", { after: "." })],
      [["cursūrum", 2, "acc. sg. fut. participle", "participle", "<i>Cursūrum</i> is “about to run”. “Running”, already happening: <i>currentem</i>."],
       ["currēns", 2, "nom. sg. pres. participle", "describes", "<i>Currēns</i> would tell about <i>dux</i>. The horse is running: <i>currentem</i>, as <i>equum</i>."],
       ["equus", 1, "nom. sg.", "who-whom", "<i>Equus</i> is the subject form. The horse is shown, the object: <i>equum</i>."]],
      ["describes", "<i>Currentem</i> tells about <i>equum</i>: keep the two side by side."],
      "Romans usually put the verb last: <i>Dux equum currentem ostendit</i>.",
      [{ say: "Look at the verb “shows”: who shows, and what is shown? Which is the object?", eliminates: "who-whom" },
       { say: "Who is running, the leader or the horse? The participle agrees with that one." }],
      "“Running” tells about the horse, the object: <i>equum currentem</i>, both accusative."),

    q(5, "No one ever sees the island.", null, [
      w("Nēmō", "nom", "nēmō", "no one, nobody", "no one", "nom. sg."),
      w("umquam", null, "umquam", "ever, at any time", "ever", "adverb"),
      w("īnsulam", "acc", "īnsula", "island", "the island", "acc. sg."),
      w("videt", "verb", "videō", "see; observe, understand", "sees", "3rd sg. pres.", { after: "." })],
      [["numquam", 1, "adverb", "lookalike", "<i>Numquam</i> is “never”: after <i>nēmō</i> that would be a second no. “Ever” is <i>umquam</i>.", "numquam"],
       ["vīdit", 3, "3rd sg. perf.", "tense", "<i>Vīdit</i> is “saw”, done. “Sees”, now: <i>videt</i>."],
       ["īnsulās", 2, "acc. pl.", "noun-number", "<i>Īnsulās</i> is several islands. One island: <i>īnsulam</i>."]],
      null,
      "Romans usually put the verb last: <i>Nēmō umquam īnsulam videt</i>.",
      [{ say: "Look at the verb “sees”: now, or done?", eliminates: "tense" },
       { say: "“No one” already says no. Which word says “ever”, with no second no?" }],
      "<i>Umquam</i>, “ever”, follows a word that says no, here <i>nēmō</i>. <i>Numquam</i> would say no twice."),

    q(6, "The leader praises the saved soldiers.", null, [
      w("Dux", "nom", "dux", "leader, guide", "the leader", "nom. sg."),
      w("mīlitēs", "acc", "mīles", "soldier", "the soldiers", "acc. pl."),
      w("servātōs", "acc", "servō", "preserve, save, keep, guard", "saved", "acc. pl. perf. participle", { of: 1 }),
      w("laudat", "verb", "laudō", "praise", "praises", "3rd sg. pres.", { after: "." })],
      [["servantēs", 2, "acc. pl. pres. participle", "participle", "<i>Servantēs</i> is “saving”: they do it. “Saved”, done to them: <i>servātōs</i>."],
       ["servātī", 2, "nom. pl. perf. participle", "who-whom", "<i>Servātī</i> is the subject form. The soldiers are the object: <i>mīlitēs servātōs</i>."],
       ["laudant", 3, "3rd pl. pres.", "number", "<i>Laudant</i> is for several. One leader praises: <i>laudat</i>."]],
      ["describes", "<i>Servātōs</i> tells about <i>mīlitēs</i>: keep the two side by side."],
      "Romans usually put the verb last: <i>Dux mīlitēs servātōs laudat</i>.",
      [{ say: "Look at the verb “praises”: one leader, or several?", eliminates: "number" },
       { say: "“Saved”: did the soldiers do it, or was it done to them?" }],
      "“Saved” was done to the soldiers: the perfect passive participle, accusative plural as <i>mīlitēs</i>: <i>servātōs</i>."),

    q(7, "The speaker, about to tell the truth, comes.", null, [
      w("Ōrātor", "nom", "ōrātor", "orator, speaker", "the speaker", "nom. sg.", { after: "," }),
      w("vēritātem", "acc", "vēritās", "truth", "the truth", "acc. sg."),
      w("dictūrus", "nom", "dīcō", "say, tell, speak", "about to tell", "nom. sg. fut. participle", { after: "," }),
      w("venit", "verb", "veniō", "come", "comes", "3rd sg. pres.", { after: "." })],
      [["dīcēns", 2, "nom. sg. pres. participle", "participle", "<i>Dīcēns</i> is “telling”, already happening. “About to tell” has <b>-ūr-</b>: <i>dictūrus</i>."],
       ["dictus", 2, "nom. sg. perf. participle", "participle", "<i>Dictus</i> is “said”: done already. “About to tell” has <b>-ūr-</b>: <i>dictūrus</i>."],
       ["vēritās", 1, "nom. sg.", "who-whom", "<i>Vēritās</i> is the subject form. The truth is told, the object: <i>vēritātem</i>."]],
      ["order", "<i>Vēritātem</i> and <i>dictūrus</i> are one phrase: keep them side by side."],
      "Romans often put a participle after its own words: <i>Ōrātor, vēritātem dictūrus, venit</i>.",
      [{ say: "Look at the verb “comes”, then at the truth: is it the subject, or the object?", eliminates: "who-whom" },
       { say: "“About to tell”: has the speaker told it yet?" }],
      "“About to” is the future participle, with <b>-ūr-</b>: <i>dictūrus</i>. <i>Vēritātem</i> is what the speaker will tell."),

    q(8, "The sailors, seeing the danger, turned back.", null, [
      w("Nautae", "nom", "nauta", "sailor", "the sailors", "nom. pl.", { after: "," }),
      w("perīculum", "acc", "perīculum", "danger, risk", "the danger", "acc. sg."),
      w("videntēs", "nom", "videō", "see; observe, understand", "seeing", "nom. pl. pres. participle", { after: "," }),
      w("revertērunt", "verb", "revertō", "turn back", "(they) turned back", "3rd pl. perf.", { after: "." })],
      [["vidēns", 2, "nom. sg. pres. participle", "noun-number", "<i>Vidēns</i> tells about one. Several sailors: <i>videntēs</i>."],
       ["vīsī", 2, "nom. pl. perf. participle", "participle", "<i>Vīsī</i> is “seen”: done to them. “Seeing”, what they do: <i>videntēs</i>."],
       ["revertit", 3, "3rd sg. perf.", "number", "<i>Revertit</i> is for one. Several sailors: <i>revertērunt</i>."]],
      ["order", "<i>Perīculum</i> and <i>videntēs</i> are one phrase: keep them side by side."],
      "Romans often put a participle after its own words: <i>Nautae, perīculum videntēs, revertērunt</i>.",
      [{ say: "Look at the verb “turned back”: one sailor, or several?", eliminates: "number" },
       { say: "“Seeing”: do the sailors do it, or is it done to them?" }],
      "“Seeing” is the present participle, plural as <i>nautae</i> is: <i>videntēs</i>. <i>Revertērunt</i>: they turned back."),

    q(9, "The sailor, turning the ship, seeks the city.", null, [
      w("Nauta", "nom", "nauta", "sailor", "the sailor", "nom. sg.", { after: "," }),
      w("nāvem", "acc", "nāvis", "ship, boat", "the ship", "acc. sg."),
      w("vertēns", "nom", "vertō", "turn; change", "turning", "nom. sg. pres. participle", { after: "," }),
      w("urbem", "acc", "urbs", "city", "the city", "acc. sg."),
      w("petit", "verb", "petō", "seek, aim at, ask", "seeks", "3rd sg. pres.", { after: "." })],
      [["versus", 2, "nom. sg. perf. participle", "participle", "<i>Versus</i> is “turned”: done to him. “Turning”, what he does: <i>vertēns</i>."],
       ["vertit", 2, "3rd sg. pres.", "participle", "<i>Vertit</i> is a verb with a person: he turns. “Turning” is the participle: <i>vertēns</i>."],
       ["nāvēs", 1, "acc. pl.", "noun-number", "<i>Nāvēs</i> is several ships. One ship, as the object: <i>nāvem</i>."],
       ["petet", 4, "3rd sg. fut.", "tense", "<i>Petet</i> is “will seek”. “Seeks”, now: <i>petit</i>."]],
      ["order", "<i>Nāvem</i> goes with <i>vertēns</i>, and <i>urbem</i> with <i>petit</i>: keep each pair side by side."],
      "Romans often put a participle after its own words: <i>Nauta, nāvem vertēns, urbem petit</i>.",
      [{ say: "Look at the verb “seeks”: now, or later?", eliminates: "tense" },
       { say: "“Turning”: a verb with a person, or a word that tells about the sailor?" }],
      "“Turning” is the present participle, <i>vertēns</i>: it tells about <i>nauta</i>. <i>Nāvem</i> is what he turns."),

    q(10, "The citizens do not fear the averted danger.", null, [
      w("Cīvēs", "nom", "cīvis", "citizen", "the citizens", "nom. pl."),
      w("perīculum", "acc", "perīculum", "danger, risk", "the danger", "acc. sg."),
      w("āversum", "acc", "āvertō", "turn away, avert", "averted", "acc. sg. perf. participle", { of: 1 }),
      w("nōn", null, "nōn", "not", "not", "adverb"),
      w("timent", "verb", "timeō", "fear, be afraid (of)", "(they) fear", "3rd pl. pres.", { after: "." })],
      [["āvertēns", 2, "acc. sg. pres. participle", "participle", "<i>Āvertēns</i> is “averting”. “Averted”, done to the danger: <i>āversum</i>."],
       ["āversam", 2, "acc. sg. perf. participle", "gender", "<i>Āversam</i> is feminine. <i>Perīculum</i> is neuter: <i>āversum</i>."],
       ["timet", 4, "3rd sg. pres.", "number", "<i>Timet</i> is for one. Several citizens: <i>timent</i>."]],
      ["describes", "<i>Āversum</i> tells about <i>perīculum</i>: keep them side by side. <i>Nōn</i> stands before its verb."],
      "Romans usually put the verb last: <i>Cīvēs perīculum āversum nōn timent</i>.",
      [{ say: "Look at the verb “do not fear”: one citizen, or several?", eliminates: "number" },
       { say: "“Averted”: is the danger doing something, or was it done to the danger?" }],
      "“Averted” was done to the danger: the perfect passive participle, neuter as <i>perīculum</i> is: <i>āversum</i>."),

    q(11, "The mother, pressing the son’s hand, is glad.", null, [
      w("Māter", "nom", "māter", "mother", "the mother", "nom. sg.", { after: "," }),
      w("manum", "acc", "manus", "hand", "the hand", "acc. sg."),
      w("fīliī", "gen", "fīlius", "son", "of the son", "gen. sg.", { of: 1 }),
      w("premēns", "nom", "premō", "press; press hard, pursue", "pressing", "nom. sg. pres. participle", { after: "," }),
      w("gaudet", "verb", "gaudeō", "be glad, rejoice", "is glad", "3rd sg. pres.", { after: "." })],
      [["pressa", 3, "nom. sg. perf. participle", "participle", "<i>Pressa</i> is “pressed”: done to her. “Pressing”, what she does: <i>premēns</i>."],
       ["premit", 3, "3rd sg. pres.", "participle", "<i>Premit</i> is a verb with a person: she presses. “Pressing” is the participle: <i>premēns</i>."],
       ["fīlium", 2, "acc. sg.", "whose", "<i>Fīlium</i> is the object form. “The son’s”, whose hand, is the genitive: <i>fīliī</i>."]],
      ["order", "<i>Manum fīliī premēns</i> is one phrase: keep its three words together."],
      "Romans often put a participle after its own words: <i>Māter, manum fīliī premēns, gaudet</i>.",
      [{ say: "Look at the verb “is glad”, then at “the son’s”: which case says whose?", eliminates: "whose" },
       { say: "“Pressing”: is the mother doing it, or is it done to her?" }],
      "“Pressing” is the present participle, <i>premēns</i>: it tells about <i>māter</i>. <i>Manum fīliī</i>: the son’s hand."),

    q(12, "The boy, brought up by the priest, reads well.", null, [
      w("Puer", "nom", "puer", "boy", "the boy", "nom. sg.", { after: "," }),
      AB("ā"),
      w("sacerdōte", "abl", "sacerdōs", "priest", "the priest", "abl. sg."),
      w("ēducātus", "nom", "ēducō", "bring up, educate", "brought up", "nom. sg. perf. participle", { after: "," }),
      w("bene", null, "bene", "well", "well", "adverb"),
      w("legit", "verb", "legō", "pick out, choose; read", "reads", "3rd sg. pres.", { after: "." })],
      [["ēducāns", 3, "nom. sg. pres. participle", "participle", "<i>Ēducāns</i> is “bringing up”: he does it. “Brought up”, done to him: <i>ēducātus</i>."],
       ["ēducāta", 3, "nom. sg. perf. participle", "gender", "<i>Ēducāta</i> is feminine. <i>Puer</i> is masculine: <i>ēducātus</i>."],
       ["sacerdōtem", 2, "acc. sg.", "preposition", "<i>Ā</i> takes the ablative: <i>ā sacerdōte</i>. <i>Sacerdōtem</i> is the object form."]],
      ["order", "<i>Ā sacerdōte ēducātus</i> is one phrase, <i>ā</i> right before <i>sacerdōte</i>. <i>Bene</i> goes with <i>legit</i>."],
      "Romans often put a participle after its own words: <i>Puer, ā sacerdōte ēducātus, bene legit</i>.",
      [{ say: "Look at the verb “reads”, then at “by the priest”: which case follows <i>ā</i>?", eliminates: "preposition" },
       { say: "“Brought up”: did the boy do it, or was it done for him?" }],
      "“Brought up” is the perfect passive participle, masculine as <i>puer</i> is: <i>ēducātus</i>. “By the priest”: <i>ā sacerdōte</i>.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["23l"] = {
    chapter: 23, grade: 8,
    method: [
      { title: "Find the verb", text: "The verb with a person first: who acts, one or more, and when." },
      { title: "Which participle?", text: "Doing it: -ns, -ntis. Done to it: -tus or -sus. About to do it: -ūrus." },
      { title: "Make it agree", text: "Give the participle the case, number and gender of the noun it tells about." }
    ],
    files: [{
      id: "c23-lat", n: 12, title: "Say It in Latin",
      blurb: "Read the English, build the Latin: the right participle, agreeing.",
      briefing: [
        { mood: "wave", say: "Now the other way: a sentence in English, and Latin words to build it with. Some are traps." },
        { mood: "point", show: "recap", say: "My method: the verb with a person first. Then the participle: which kind, and which noun does it tell about?" },
        { mood: "think", say: "“Seeing” is <i>vidēns</i>. “Seen” is <i>vīsus</i>. “About to see” is <i>vīsūrus</i>. And “sees”, <i>videt</i>, is no participle." },
        { mood: "think", say: "A participle agrees with its noun: <i>mīlitēs laudātī</i>, the praised soldiers; <i>equum currentem</i>, the running horse." },
        { mood: "search", say: "Let’s build some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "seeing: vidēns. At the same time." },
        { k: "verb", text: "seen: vīsus. Done to it." },
        { k: "verb", text: "about to see: vīsūrus. Still to come." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
