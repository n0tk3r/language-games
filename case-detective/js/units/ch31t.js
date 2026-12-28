/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 31 (9th grade, Latin III), add-on "31t" (2.34).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["31t"] and has no other effect. The game loads it with the
 * files of chapter 31 (chapter 31's entry in js/courses.js names it in more) and adds its file after them.
 *
 * Strings named say / why and the clue texts may contain the inline tags <b>, <i> and <u> only. Everything
 * else is plain text: the file title and blurb, recap items, the method, the translation, the tiles, a word's
 * g, en and f.
 *
 * Shape: the file has the shape of the files of CD_DATA (see the header of js/data.js). Its questions are of
 * type "sentence" with kind "translate": the child reads the Latin and builds the English from word tiles.
 *   tiles        the right English, tile by tile, in order: { t: text, w: the index (or indexes) in words
 *                of the Latin word it reads }
 *   translation  the tiles as one sentence (a capital, the commas, the final mark); also: the same tiles in
 *                another right order
 *   decoys       wrong tiles { t, w, k, say }: each the reading a child gives one word when one point goes
 *                wrong; k is the slip (tense, mood, not, voice, noun-number, meaning, number, person,
 *                who-whom), say is what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in a wrong order
 * Each word has its dictionary meaning g (shown on a tap before the answer, so it never tells a form), its
 * meaning in this sentence en and its form f (both shown after the answer).
 *
 * The clauses of cum: cum with a clause, not with an ablative. Every word of the clause carries cl: true, and the
 * clause is one comma part. With an indicative cum is "when" (the exact time). With a subjunctive it is "although"
 * where tamen stands in the main clause, else "since" or, beside a past main verb, "when". English says a plain fact in
 * the tense of the subjunctive, never "may" or "might":
 *   beside a present main verb   doleat "hurts" (the same time)
 *   beside a past main verb      cēnārēmus "we were dining" (the same time), attulissent "had brought" (earlier)
 * A verb's form is "1st pl. impf. subjunctive"; the passive's pair is the participle with essem, and both words carry
 * the pair's form: "3rd sg. plup. passive subjunctive". With a noun as its subject the verb's tile has no pronoun.
 *
 * Ferō and its family: ferō, adferō, offerō, referō, in the short forms of the present (fert, fertur, fer), on tul-
 * (tulissent, attulissent, rettulit) and in the passive (fertur, oblāta esset).
 *
 * CD_MORE["31t"] = {
 *   chapter: 31, grade: 9,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c31-say  Say It in English: read the Latin as in the homework and build the English from word tiles;
 *              cum "when" with the imperfect subjunctive (cum cēnārēmus), with the pluperfect (cum vīnum
 *              attulissent, cum pecūnia oblāta esset) and with an indicative (cum pater discessit); cum "since"
 *              (cum digitus meus doleat, cum auxilium tulissent); cum "although" with tamen (cum rēgī
 *              invideam, cum semel cecidissem); cum "with" (cum elephantō); ferō and its family (fert,
 *              fertur, fer, rettulit); apud and usque ad.
 *   ]
 * }
 *
 * Words: chapters 1 to 31 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter. Forms: the tenses met so far and the four tenses of the subjunctive (chapters 28 to 30).
 */
(function (root) {
  "use strict";

  var TR_PROMPT = "What does it say? Tap the words in order.";
  var CUM_G = "when, since, although; with";
  var QUIS_G = "who? what?";

  /** a word: form, job (case key, "pred", "verb" or null), headword, dictionary meaning, meaning here, form */
  function w(form, job, lemma, g, en, f, extra) {
    var o = { w: form, r: job, lemma: lemma, g: g, en: en, f: f };
    if (extra) { for (var k in extra) { o[k] = extra[k]; } }
    return o;
  }
  /** a question: number, words, right tiles [[t, w]], the translation, its other orders, decoys [[t, w, k, say]],
      order [k, say], clues, why */
  function q(n, words, tiles, translation, also, decoys, order, clues, why) {
    var o = { id: "c31-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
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
      w("Cum", null, "cum", CUM_G, "when", "conjunction", { cl: true }),
      w("cēnārēmus", "verb", "cēnō", "dine", "we were dining", "1st pl. impf. subjunctive", { cl: true, after: "," }),
      w("rūmōrem", "acc", "rūmor", "rumor, gossip", "a rumor", "acc. sg."),
      w("audīvimus", "verb", "audiō", "hear, listen to", "we heard", "1st pl. perf.", { after: "." })],
      [["when", 0], ["we were dining", 1], ["we heard", 3], ["a rumor", 2]],
      "When we were dining, we heard a rumor.",
      ["We heard a rumor when we were dining."],
      [["with", 0, "meaning", "“With” needs an ablative. Here <i>cum</i> opens a clause with a verb: when."],
       ["we had dined", 1, "tense", "“We had dined” would be <i>cēnāvissēmus</i>. <i>Cēnārēmus</i>: we were dining."],
       ["rumors", 2, "noun-number", "<i>Rūmōrem</i> is one rumor. “Rumors” would be <i>rūmōrēs</i>."]],
      ["order", "First the clause of <i>cum</i>, up to the comma. Then: we heard a rumor."],
      [{ say: "No noun in the ablative follows <i>cum</i>. A verb does.", eliminates: "meaning" },
       { say: "<i>Cēnārēmus</i> has the infinitive <i>cēnāre</i> inside: the dinner was still going on." }],
      "<i>Cum</i> with the imperfect subjunctive tells what was going on: when we were dining. English says a plain fact."),

    q(2, [
      w("Puella", "nom", "puella", "girl", "the girl", "nom. sg."),
      w("cum", null, "cum", "with", "with", "preposition"),
      w("elephantō", "abl", "elephantus", "elephant", "an elephant", "abl. sg."),
      w("currit", "verb", "currō", "run, rush, move quickly", "runs", "3rd sg. pres.", { after: "." })],
      [["the girl", 0], ["runs", 3], ["with", 1], ["an elephant", 2]],
      "The girl runs with an elephant.",
      ["With an elephant the girl runs."],
      [["when", 1, "meaning", "<i>Elephantō</i> is an ablative, so <i>cum</i> is “with”. “When” opens a clause."],
       ["elephants", 2, "noun-number", "<i>Elephantō</i> is one elephant. “Elephants” would be <i>elephantīs</i>."],
       ["ran", 3, "tense", "<i>Currit</i> is a present: runs. “Ran” would be <i>cucurrit</i>."]],
      ["order", "First <i>puella</i> and <i>currit</i>: the girl runs. Then <i>cum elephantō</i>."],
      [{ say: "Look at the word after <i>cum</i>: an ablative, not a verb.", eliminates: "meaning" },
       { say: "The perfect of this verb begins with <i>cucurr-</i>." }],
      "<i>Cum</i> has two lives. With an ablative it is “with”: <i>cum elephantō</i>. With a clause it is when, since or although."),

    q(3, [
      w("Cum", null, "cum", CUM_G, "when", "conjunction", { cl: true }),
      w("vīnum", "acc", "vīnum", "wine", "wine", "acc. sg.", { cl: true }),
      w("attulissent", "verb", "adferō", "bring to", "they had brought", "3rd pl. plup. subjunctive", { cl: true, after: "," }),
      w("cēnāvimus", "verb", "cēnō", "dine", "we dined", "1st pl. perf.", { after: "." })],
      [["when", 0], ["they had brought", 2], ["wine", 1], ["we dined", 3]],
      "When they had brought wine, we dined.",
      ["We dined when they had brought wine."],
      [["they were bringing", 2, "tense", "“Were bringing” would be <i>adferrent</i>. <i>Attulissent</i>: had brought."],
       ["although", 0, "meaning", "“Although” needs <i>tamen</i> in the main clause. Here it is when."],
       ["we dine", 3, "tense", "“We dine” is <i>cēnāmus</i>. <i>Cēnāvimus</i> has the perfect’s <b>-v-</b>: we dined."]],
      ["order", "First the clause from <i>cum</i> to <i>attulissent</i>. Then <i>cēnāvimus</i>, we dined."],
      [{ say: "Look for <i>tamen</i> beside the verb of the main clause.", eliminates: "meaning" },
       { say: "<i>Attulissent</i> has a whole infinitive inside: <i>attulisse</i>." }],
      "<i>Attulissent</i> is from <i>adferō, attulī</i>: the pluperfect subjunctive. First came the wine, then the dinner."),

    q(4, [
      w("Cum", null, "cum", CUM_G, "since", "conjunction", { cl: true }),
      w("digitus", "nom", "digitus", "finger, toe", "finger", "nom. sg.", { cl: true }),
      w("meus", "nom", "meus", "my", "my", "nom. sg.", { cl: true, of: 1 }),
      w("doleat", "verb", "doleō", "grieve, suffer; hurt", "hurts", "3rd sg. pres. subjunctive", { cl: true, after: "," }),
      w("nōn", null, "nōn", "not", "not", "adverb"),
      w("scrībō", "verb", "scrībō", "write", "I do write", "1st sg. pres.", { after: "." })],
      [["since", 0], ["my", 2], ["finger", 1], ["hurts", 3], ["I do not write", [4, 5]]],
      "Since my finger hurts, I do not write.",
      ["I do not write, since my finger hurts."],
      [["although", 0, "meaning", "“Although” needs <i>tamen</i> in the main clause. The finger is the reason: since."],
       ["fingers", 1, "noun-number", "<i>Digitus</i> is one finger. “Fingers” would be <i>digitī</i>."],
       ["was hurting", 3, "tense", "“Was hurting” would be <i>dolēret</i>. <i>Doleat</i> is a present: hurts."]],
      ["order", "First the reason, from <i>cum</i> to <i>doleat</i>. Then <i>nōn scrībō</i>, I do not write."],
      [{ say: "The verbs are <i>doleat</i> and <i>scrībō</i>: both tell of now.", eliminates: "tense" },
       { say: "No <i>tamen</i> stands in the main clause." }],
      "The clause gives the reason, and its verb is a subjunctive: <i>cum … doleat</i>, since it hurts."),

    q(5, [
      w("Cum", null, "cum", CUM_G, "since", "conjunction", { cl: true }),
      w("auxilium", "acc", "auxilium", "aid, help", "help", "acc. sg.", { cl: true }),
      w("tulissent", "verb", "ferō", "carry, bring; endure", "they had brought", "3rd pl. plup. subjunctive", { cl: true, after: "," }),
      w("gaudēbāmus", "verb", "gaudeō", "be glad, rejoice", "we were glad", "1st pl. impf.", { after: "." })],
      [["since", 0], ["they had brought", 2], ["help", 1], ["we were glad", 3]],
      "Since they had brought help, we were glad.",
      ["We were glad, since they had brought help."],
      [["they brought", 2, "tense", "“They brought” would be <i>tulērunt</i>. <i>Tulissent</i> is a pluperfect: had brought."],
       ["we had brought", 2, "person", "“We” would be <i>tulissēmus</i>. <i>Tulissent</i> ends in <b>-nt</b>: they."],
       ["although", 0, "meaning", "“Although” needs <i>tamen</i>. The help is the reason for the joy: since."]],
      ["order", "First the reason, from <i>cum</i> to <i>tulissent</i>. Then <i>gaudēbāmus</i>, we were glad."],
      [{ say: "<i>Tulissent</i> ends in <b>-nt</b>. Who is that?", eliminates: "person" },
       { say: "The stem <i>tul-</i> tells of something completed." }],
      "<i>Tulissent</i> is <i>tulisse</i> with <b>-nt</b>, from <i>ferō, tulī</i>. The help came first: had brought."),

    q(6, [
      w("Cum", null, "cum", CUM_G, "although", "conjunction", { cl: true }),
      w("rēgī", "dat", "rēx", "king", "the king", "dat. sg.", { cl: true }),
      w("invideam", "verb", "invideō", "be envious; look at with envy", "I envy", "1st sg. pres. subjunctive", { cl: true, after: "," }),
      w("tamen", null, "tamen", "nevertheless, still", "still", "adverb"),
      w("eum", "acc", "is", "he, she, it", "him", "acc. sg."),
      w("laudō", "verb", "laudō", "praise", "I praise", "1st sg. pres.", { after: "." })],
      [["although", 0], ["I envy", 2], ["the king", 1], ["still", 3], ["I praise", 5], ["him", 4]],
      "Although I envy the king, still I praise him.",
      ["Although I envy the king, I praise him still.", "Still I praise him, although I envy the king."],
      [["since", 0, "meaning", "<i>Tamen</i>, still: I praise him in spite of the envy. So <i>cum</i> is although."],
       ["I envied", 2, "tense", "“I envied” would be a past, beside a past main verb. <i>Invideam</i>: I envy."],
       ["them", 4, "number", "<i>Eum</i> is one man: him. “Them” would be <i>eōs</i>."]],
      ["order", "First the clause from <i>cum</i> to <i>invideam</i>. Then <i>tamen</i>: still I praise him."],
      [{ say: "The main verb is <i>laudō</i>. Beside it stands <i>tamen</i>, “still”.", eliminates: "meaning" },
       { say: "<i>Invideam</i> and <i>laudō</i>: both tell of now." }],
      "<i>Tamen</i> gives it away: <i>cum</i> is “although”. And <i>invideō</i> takes a dative, <i>rēgī</i>."),

    q(7, [
      w("Cum", null, "cum", CUM_G, "although", "conjunction", { cl: true }),
      w("semel", null, "semel", "a single time, once", "once", "adverb", { cl: true }),
      w("cecidissem", "verb", "cadō", "fall", "I had fallen", "1st sg. plup. subjunctive", { cl: true, after: "," }),
      w("tamen", null, "tamen", "nevertheless, still", "still", "adverb"),
      w("cucurrī", "verb", "currō", "run, rush, move quickly", "I ran", "1st sg. perf.", { after: "." })],
      [["although", 0], ["I had fallen", 2], ["once", 1], ["still", 3], ["I ran", 4]],
      "Although I had fallen once, still I ran.",
      ["Although once I had fallen, still I ran.", "Although I had fallen once, I ran still.", "Still I ran, although I had fallen once."],
      [["when", 0, "meaning", "“Still I ran”, says <i>tamen</i>: in spite of the fall. So <i>cum</i> is although."],
       ["always", 1, "lookalike", "“Always” is <i>semper</i>. <i>Semel</i> is a single time: once."],
       ["I was falling", 2, "tense", "“I was falling” would be <i>caderem</i>. <i>Cecidissem</i>: I had fallen."]],
      ["order", "First the clause from <i>cum</i> to <i>cecidissem</i>. Then <i>tamen cucurrī</i>, still I ran."],
      [{ say: "<i>Cecidissem</i> has <i>cecidisse</i> inside, “to have fallen”.", eliminates: "tense" },
       { say: "<i>Tamen</i> stands in the main clause: “still”." }],
      "<i>Cum … tamen</i> is “although … still”. The fall came before the run: the pluperfect subjunctive."),

    q(8, [
      w("Fūr", "nom", "fūr", "thief", "the thief", "nom. sg."),
      w("multam", "acc", "multus", "much, many", "much", "acc. sg.", { of: 2 }),
      w("pecūniam", "acc", "pecūnia", "money", "money", "acc. sg."),
      w("fert", "verb", "ferō", "carry, bring; endure", "is carrying", "3rd sg. pres.", { after: "." })],
      [["the thief", 0], ["is carrying", 3], ["much", 1], ["money", 2]],
      "The thief is carrying much money.",
      null,
      [["will carry", 3, "tense", "“Will carry” is <i>feret</i>, with its vowel. <i>Fert</i> is a present: is carrying."],
       ["is being carried", 3, "voice", "“Is being carried” is <i>fertur</i>. <i>Fert</i> is active: the thief does it."],
       ["the thieves", 0, "noun-number", "<i>Fūr</i> is one thief. “The thieves” would be <i>fūrēs</i>."]],
      ["order", "First <i>fūr</i> and <i>fert</i>: the thief is carrying. Then <i>multam pecūniam</i>."],
      [{ say: "Look at the verb’s ending: <b>-t</b>, not <b>-tur</b>.", eliminates: "voice" },
       { say: "The future of this verb keeps a vowel before <b>-t</b>." }],
      "<i>Ferō</i> drops its vowel in three forms of the present: <i>fers, fert, fertis</i>. All else goes like <i>agō</i>."),

    q(9, [
      w("Puer", "nom", "puer", "boy", "the boy", "nom. sg."),
      w("ā", null, "ā / ab", "from, away from; by", "by", "preposition"),
      w("frātre", "abl", "frāter", "brother", "his brother", "abl. sg."),
      w("fertur", "verb", "ferō", "carry, bring; endure", "is carried", "3rd sg. pres. passive", { after: "." })],
      [["the boy", 0], ["is carried", 3], ["by", 1], ["his brother", 2]],
      "The boy is carried by his brother.",
      ["By his brother the boy is carried."],
      [["carries", 3, "voice", "“Carries” is <i>fert</i>. <i>Fertur</i> has the passive ending <b>-tur</b>: is carried."],
       ["was carried", 3, "tense", "“Was carried” would be <i>lātus est</i>, two words. <i>Fertur</i> is a present."],
       ["with", 1, "preposition", "<i>Ā</i> names the one who does it: by. “With” is <i>cum</i>."]],
      ["order", "First <i>puer</i> and <i>fertur</i>: the boy is carried. Then by whom: <i>ā frātre</i>."],
      [{ say: "The verb ends in <b>-tur</b>. Who carries whom?", eliminates: "voice" },
       { say: "One word, on the stem <i>fer-</i>: it happens now." }],
      "<i>Fertur</i> is <i>fer-</i> and <b>-tur</b>, without a vowel between them. <i>Ā frātre</i> tells who does the carrying."),

    q(10, [
      w("Fer", "verb", "ferō", "carry, bring; endure", "bring (sg.)", "imperative sg."),
      w("mihi", "dat", "ego", "I", "me", "dat. sg."),
      w("librum", "acc", "liber", "book", "the book", "acc. sg.", { after: "," }),
      w("puer", "voc", "puer", "boy", "boy", "voc. sg.", { after: "!" })],
      [["bring (sg.)", 0], ["me", 1], ["the book", 2], ["boy", 3]],
      "Bring (sg.) me the book, boy!",
      ["Boy, bring (sg.) me the book!"],
      [["bring (pl.)", 0, "command", "“Bring (pl.)” would be <i>ferte</i>. <i>Fer</i> is said to one boy."],
       ["to bring", 0, "infinitive", "“To bring” is <i>ferre</i>. <i>Fer</i> is a command: bring!"],
       ["the books", 2, "noun-number", "<i>Librum</i> is one book. “The books” would be <i>librōs</i>."]],
      ["order", "First the command, <i>fer mihi librum</i>. The boy, <i>puer</i>, stands apart."],
      [{ say: "The whole infinitive is not there. Only <i>fer-</i> is.", eliminates: "infinitive" },
       { say: "How many boys are called?" }],
      "<i>Fer!</i> has lost its <b>-e</b>, like <i>dīc, dūc</i> and <i>fac</i>. Four short commands to one person."),

    q(11, [
      w("Quis", "nom", "quis", QUIS_G, "who", "nom. sg."),
      w("hunc", "acc", "hic", "this; the latter", "this", "acc. sg.", { of: 2 }),
      w("rūmōrem", "acc", "rūmor", "rumor, gossip", "rumor", "acc. sg."),
      w("rettulit", "verb", "referō", "carry back, bring back; report", "reported", "3rd sg. perf.", { after: "?" })],
      [["who", 0], ["reported", 3], ["this", 1], ["rumor", 2]],
      "Who reported this rumor?",
      null,
      [["is reporting", 3, "tense", "“Is reporting” is <i>refert</i>. <i>Rettulit</i> is on the stem <i>tul-</i>: reported."],
       ["whom", 0, "who-whom", "“Whom” would be <i>quem</i>. <i>Quis</i> is the one who did it."],
       ["that", 1, "meaning", "“That” would be <i>illum</i>. <i>Hunc</i> is what is near: this rumor."]],
      ["order", "First <i>quis</i>, who, then <i>rettulit</i>, then <i>hunc rūmōrem</i>, this rumor."],
      [{ say: "The verb stands on <i>tul-</i>, and that is never a present.", eliminates: "tense" },
       { say: "<i>Re-</i> is “back”: what does one bring back from the city? News." }],
      "<i>Rettulit</i> is the perfect of <i>referō, referre, rettulī, relātum</i>: somebody carried the news back."),

    q(12, [
      w("Apud", null, "apud", "among, at the house of", "at the house of", "preposition"),
      w("patrem", "acc", "pater", "father", "father", "acc. sg."),
      w("meum", "acc", "meus", "my", "my", "acc. sg.", { of: 1 }),
      w("dormiēbam", "verb", "dormiō", "sleep", "I used to sleep", "1st sg. impf.", { after: "." })],
      [["I used to sleep", 3], ["at the house of", 0], ["my", 2], ["father", 1]],
      "I used to sleep at the house of my father.",
      ["At the house of my father I used to sleep."],
      [["I will sleep", 3, "tense", "“I will sleep” is <i>dormiam</i>. The sign <b>-bā-</b> is of the past: I used to sleep."],
       ["away from", 0, "preposition", "“Away from” is <i>ā</i>, with an ablative. <i>Apud</i> is “at the house of”."],
       ["we used to sleep", 3, "number", "The ending <b>-m</b> is “I”. “We used to sleep” would be <i>dormiēbāmus</i>."]],
      ["order", "First <i>dormiēbam</i>, I used to sleep. Then where: <i>apud patrem meum</i>."],
      [{ say: "The verb has the sign <b>-bā-</b>, short before <b>-m</b>.", eliminates: "tense" },
       { say: "<i>Patrem</i> is an accusative: not every little word takes it." }],
      "<i>Apud</i> with the accusative of a person is “at the house of”. In a crowd it can also be “among”."),

    q(13, [
      w("Usque", null, "usque", "all the way, up (to)", "all the way", "adverb"),
      w("ad", null, "ad", "to, up to, near to", "to", "preposition"),
      w("urbem", "acc", "urbs", "city", "the city", "acc. sg."),
      w("currēbāmus", "verb", "currō", "run, rush, move quickly", "we used to run", "1st pl. impf.", { after: "." })],
      [["we used to run", 3], ["all the way", 0], ["to", 1], ["the city", 2]],
      "We used to run all the way to the city.",
      ["All the way to the city we used to run."],
      [["we run", 3, "tense", "“We run” is <i>currimus</i>. <i>Currēbāmus</i> has the sign <b>-bā-</b>: we used to run."],
       ["from", 1, "preposition", "“From” is <i>ā</i> or <i>ab</i>, with an ablative. <i>Ad</i> is “to”."],
       ["I used to run", 3, "number", "“I used to run” is <i>currēbam</i>. <i>Currēbāmus</i> ends in <b>-mus</b>: we."]],
      ["order", "First <i>currēbāmus</i>, we used to run. Then how far: <i>usque ad urbem</i>."],
      [{ say: "The verb has <b>-bā-</b> before its ending.", eliminates: "tense" },
       { say: "<i>Ad</i> and <i>ab</i> are two words." }],
      "<i>Usque ad</i> is “all the way to”: not a step was left out."),

    q(14, [
      w("Cum", null, "cum", CUM_G, "when", "conjunction", { cl: true }),
      w("pecūnia", "nom", "pecūnia", "money", "money", "nom. sg.", { cl: true }),
      w("oblāta", "verb", "offerō", "offer", "had been offered", "3rd sg. plup. passive subjunctive", { cl: true, pv: 3 }),
      w("esset", "verb", "sum", "be", "had been offered", "3rd sg. plup. passive subjunctive", { cl: true, pv: 2, of: 2, after: "," }),
      w("rīsimus", "verb", "rīdeō", "laugh, laugh at", "we laughed", "1st pl. perf.", { after: "." })],
      [["when", 0], ["money", 1], ["had been offered", [2, 3]], ["we laughed", 4]],
      "When money had been offered, we laughed.",
      ["We laughed when money had been offered."],
      [["had offered", [2, 3], "voice", "“Had offered” is <i>obtulisset</i>. Money offers nothing: had been offered."],
       ["is being offered", [2, 3], "tense", "“Is being offered” is <i>offertur</i>, one word. Here: had been offered."],
       ["we laugh", 4, "tense", "“We laugh” is <i>rīdēmus</i>. <i>Rīsimus</i> has the perfect’s <i>rīs-</i>: we laughed."]],
      ["order", "First the clause from <i>cum</i> to <i>esset</i>. Then <i>rīsimus</i>, we laughed."],
      [{ say: "The verb is two words. Does money do it, or is it done to money?", eliminates: "voice" },
       { say: "Beside <i>esset</i> stands a participle: the offer had been made before." }],
      "<i>Oblāta esset</i> is from <i>offerō, obtulī, oblātum</i>. The participle agrees with <i>pecūnia</i>."),

    q(15, [
      w("Cum", null, "cum", CUM_G, "when", "conjunction", { cl: true }),
      w("pater", "nom", "pater", "father", "the father", "nom. sg.", { cl: true }),
      w("discessit", "verb", "discēdō", "go away, depart", "went away", "3rd sg. perf.", { cl: true, after: "," }),
      w("dormiēbāmus", "verb", "dormiō", "sleep", "we were sleeping", "1st pl. impf.", { after: "." })],
      [["when", 0], ["the father", 1], ["went away", 2], ["we were sleeping", 3]],
      "When the father went away, we were sleeping.",
      ["We were sleeping when the father went away."],
      [["since", 0, "meaning", "“Since” needs a subjunctive. <i>Discessit</i> is an indicative: the exact time, when."],
       ["goes away", 2, "tense", "“Goes away” is <i>discēdit</i>. <i>Discessit</i> is the perfect: went away."],
       ["I was sleeping", 3, "number", "“I was sleeping” is <i>dormiēbam</i>. <i>Dormiēbāmus</i> ends in <b>-mus</b>: we."]],
      ["order", "First the clause from <i>cum</i> to <i>discessit</i>. Then <i>dormiēbāmus</i>."],
      [{ say: "The verb after <i>cum</i> is <i>discessit</i>: an indicative.", eliminates: "meaning" },
       { say: "<i>Discess-</i> is the stem of the perfect." }],
      "<i>Cum</i> with an indicative tells the exact time. No subjunctive, so no reason and no “although”.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["31t"] = {
    chapter: 31, grade: 9,
    method: [
      { title: "Read the verb", text: "Find the main verb first: who acts, one or more, and when." },
      { title: "Which cum?", text: "An ablative after it: with. A clause after it: when or since. With tamen in the main clause: although." },
      { title: "Which time?", text: "dormīret: was sleeping. dormīvisset: had slept. English says a plain fact, never “may”." }
    ],
    files: [{
      id: "c31-say", n: 14, title: "Say It in English",
      blurb: "Read the Latin, build the English: “When we were dining …”.",
      briefing: [
        { mood: "wave", say: "A sentence in Latin, and English words to build it with. Some of the words are traps." },
        { mood: "point", show: "recap", say: "My method: the verb first. Then, wherever you see <i>cum</i>, ask what follows it: an ablative, or a clause with a verb." },
        { mood: "think", say: "In a clause <i>cum</i> is “when” or “since”. But if <i>tamen</i> stands in the main clause, it is “although”." },
        { mood: "think", say: "And here comes the strong verb: <i>ferō, ferre, tulī, lātum</i>. Whatever is on <i>tul-</i> or <i>lāt-</i> is completed." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "cum elephantō: with an elephant." },
        { k: "verb", text: "cum cēnārem: when I was dining." },
        { k: "verb", text: "cum digitus doleat: since the finger hurts." },
        { k: "verb", text: "cum … tamen: although … still." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
