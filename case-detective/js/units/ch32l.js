/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 32 (9th grade, Latin III), add-on "32l" (2.35).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["32l"] and has no other effect. The game loads it with the
 * files of chapter 32 (chapter 32's entry in js/courses.js names it in more) and adds its file after them.
 *
 * Strings named say / why / usual and the clue texts may contain the inline tags <b>, <i> and <u> only.
 * Everything else is plain text: the file title and blurb, recap items, the method, the translation, a word's
 * g, en and f, a decoy's t and f.
 *
 * Shape: the file has the shape of the files of CD_DATA (see the header of js/data.js). Its questions are of
 * type "sentence" with kind "translate" and to "la": the child reads the English (translation) and builds the
 * Latin from word tiles.
 *   words        the right Latin, word by word, in the usual order (each word is one tile)
 *   decoys       wrong tiles { t, w, f, k, say, lemma? }: a real form of the word w stands for (or of
 *                lemma), the form f, the slip k (mood, tense, person, number, degree, describes, meaning,
 *                asked, gender, who-whom, whose, noun-number, infinitive, command, lookalike), say what the Inspector says
 *                when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in an order the order rule
 *                does not accept (left out where every order is right)
 *   usual        how Romans would usually say it, where more orders are right
 * Each word has its dictionary meaning g (shown on a tap before the answer), its meaning in this sentence en
 * and its form f. A describing word and a genitive have of, the index of their noun in words: the order rule
 * keeps them beside it.
 *
 * Adverbs: an adverb of the book's two charts has the headword of its describing word (celerrimē: celer) or its own
 * (melius: bene) and the form "adverb", "adverb, comparative" or "adverb, superlative". quam right before a
 * superlative has of, the index of that superlative; after a comparative it is "than", and the thing after it has
 * the case of the first.
 *
 * Volō, nōlō, mālō: what one wants to do is an infinitive; someone else who should do it is an accusative with an
 * infinitive (exercitum manēre vult); mālō weighs two things of one case, with quam right before the second. Nōlī with
 * an infinitive is "do not".
 *
 * The proviso: every word of the clause of dummodo carries cl: true, and the clause is one comma part. The order rule
 * keeps it whole, with dummodo as its first word. Its verb is a subjunctive, the present beside a present or a future,
 * the imperfect beside a past verb.
 *
 * CD_MORE["32l"] = {
 *   chapter: 32, grade: 9,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c32-lat  Say It in Latin: read the English as in the homework and build the Latin from word tiles; three
 *              phrases (cum magnō exercitū; porta dīvitis; in magnā paupertāte), then twelve sentences: māvultis,
 *              nōlō and vult with an infinitive, nōlī, quam celerrimē, melius with quam, librōs mālumus quam lūdōs,
 *              dummodo with velītis and with tacērēs, vellent in an indirect question, praebeō with a dative, pateō.
 *   ]
 * }
 *
 * Words: chapters 1 to 32 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter. Forms: the tenses met so far and the four subjunctive tenses of chapters 28 to 30.
 */
(function (root) {
  "use strict";

  var LA_PROMPT = "Say it in Latin. Tap the words in order.";
  var QUIS_G = "who? what?";
  var QUAM_G = "than; as… as possible";
  var DUMMODO_G = "provided that, so long as";

  /** a word: form, job (case key, "pred", "verb" or null), headword, dictionary meaning, meaning here, form */
  function w(form, job, lemma, g, en, f, extra) {
    var o = { w: form, r: job, lemma: lemma, g: g, en: en, f: f };
    if (extra) { for (var k in extra) { o[k] = extra[k]; } }
    return o;
  }
  /** a question: number, the English, its case (a phrase) or null, words, decoys [[t, w, f, k, say, lemma?]],
      order [k, say] or null, usual, clues, why */
  function q(n, english, cs, words, decoys, order, usual, clues, why) {
    var o = { id: "c32-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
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
    q(1, "with a large army", "abl", [
      w("cum", null, "cum", "with", "with", "preposition"),
      w("magnō", "abl", "magnus", "large, great", "a large", "abl. sg.", { of: 2 }),
      w("exercitū", "abl", "exercitus", "army", "army", "abl. sg.")],
      [["exercitum", 2, "acc. sg.", "asked", "<i>Exercitum</i> is the accusative. <i>Cum</i> “with” takes the ablative: <i>exercitū</i>."],
       ["exercitibus", 2, "abl. pl.", "noun-number", "<i>Exercitibus</i> is several armies. One army: <i>exercitū</i>."],
       ["magnā", 1, "abl. sg.", "gender", "<i>Magnā</i> is feminine. <i>Exercitus</i> is masculine, so <i>magnō</i>."]],
      ["preposition", "<i>Cum</i> stands before its phrase: <i>cum magnō exercitū</i>."],
      "Romans usually put <i>magnus</i>, a word of size, before its noun: <i>cum magnō exercitū</i>.",
      [{ say: "Which case stands after <i>cum</i> “with”?", eliminates: "asked" },
       { say: "How many armies are there?" }],
      "<i>Exercitus</i> is of the fourth declension: its ablative ends in <b>-ū</b>. <i>Magnus</i> keeps its own ending: <i>magnō</i>."),

    q(2, "the rich man’s gate", "nom", [
      w("porta", "nom", "porta", "gate, entrance", "gate", "nom. sg."),
      w("dīvitis", "gen", "dīves", "rich, wealthy", "the rich man’s", "gen. sg.", { of: 0 })],
      [["dīvitum", 1, "gen. pl.", "noun-number", "<i>Dīvitum</i> is “of the rich”, of many. One rich man: <i>dīvitis</i>."],
       ["dīvitī", 1, "dat. sg.", "whose", "<i>Dīvitī</i> is “to the rich man”. Whose gate? The genitive: <i>dīvitis</i>."],
       ["portae", 0, "nom. pl.", "noun-number", "<i>Portae</i> is several gates. One gate: <i>porta</i>."]],
      null,
      "Romans usually put the owner after the thing: <i>porta dīvitis</i>.",
      [{ say: "“The rich man’s” says whose gate it is. Which case?", eliminates: "whose" },
       { say: "One gate, and one rich man." }],
      "<i>Dīves</i> alone can be “a rich man”. Its genitive is <i>dīvitis</i>, or in short <i>dītis</i>."),

    q(3, "in great poverty", "abl", [
      w("in", null, "in", "in, on; into", "in", "preposition"),
      w("magnā", "abl", "magnus", "large, great", "great", "abl. sg.", { of: 2 }),
      w("paupertāte", "abl", "paupertās", "poverty, humble circumstances", "poverty", "abl. sg.")],
      [["paupertātem", 2, "acc. sg.", "asked", "<i>Paupertātem</i> after <i>in</i> would be “into poverty”. “In poverty” is <i>paupertāte</i>."],
       ["magnō", 1, "abl. sg.", "gender", "<i>Magnō</i> is not feminine. <i>Paupertās</i> is, so <i>magnā</i>."],
       ["paupere", 2, "abl. sg.", "lookalike", "<i>Paupere</i> is from <i>pauper</i>, “poor”. The noun is <i>paupertās</i>: <i>paupertāte</i>.", "pauper"]],
      ["preposition", "<i>In</i> stands before its phrase: <i>in magnā paupertāte</i>."],
      "Romans usually put <i>magnus</i>, a word of size, before its noun: <i>in magnā paupertāte</i>.",
      [{ say: "“In” or “into”? Which case tells where someone is?", eliminates: "asked" },
       { say: "Poverty is a thing, a noun in <b>-tās</b>. Which gender do such nouns have?" }],
      "Nouns in <b>-tās</b> are feminine and of the third declension: <i>paupertās, paupertātis</i>, so <i>magnā</i>."),

    q(4, "What do you (pl.) prefer, boys?", null, [
      w("Quid", "acc", "quis", QUIS_G, "what", "acc. sg."),
      w("māvultis", "verb", "mālō", "want more, prefer", "do you (pl.) prefer", "2nd pl. pres.", { after: "," }),
      w("puerī", "voc", "puer", "boy; (pl.) boys, children", "boys", "voc. pl.", { after: "?" })],
      [["māvīs", 1, "2nd sg. pres.", "number", "<i>Māvīs</i> is said to one. To more than one boy: <i>māvultis</i>."],
       ["vultis", 1, "2nd pl. pres.", "meaning", "<i>Vultis</i> is “you (pl.) want”. “Prefer” has <i>mā-</i>, “more”: <i>māvultis</i>.", "volō"],
       ["mālētis", 1, "2nd pl. fut.", "tense", "<i>Mālētis</i> is “you (pl.) will prefer”. You ask about now: <i>māvultis</i>."]],
      ["order", "The question stays whole, and <i>quid</i> opens it: <i>quid māvultis</i>."],
      "Romans usually put the question word first: <i>Quid māvultis, puerī?</i>",
      [{ say: "How many boys are asked? The verb must fit.", eliminates: "number" },
       { say: "“Prefer” is “want more”. Which verbs begin with <i>mā-</i>?" }],
      "The odd forms of <i>volō</i> live on in <i>mālō</i>: <i>vīs, vult, vultis</i> give <i>māvīs, māvult, māvultis</i>."),

    q(5, "Run (sg.) as swiftly as possible, sister!", null, [
      w("Curre", "verb", "currō", "run, rush, move quickly", "run (sg.)", "imperative sg."),
      w("quam", null, "quam", QUAM_G, "as … as possible", "adverb", { of: 2 }),
      w("celerrimē", null, "celer", "swift, quick, rapid", "as swiftly as possible", "adverb, superlative", { after: "," }),
      w("soror", "voc", "soror", "sister", "sister", "voc. sg.", { after: "!" })],
      [["celerius", 2, "adverb, comparative", "degree", "<i>Celerius</i> is “more swiftly”. “As … as possible” is <i>quam</i> with the superlative."],
       ["celer", 2, "nom. sg.", "describes", "<i>Celer</i> is “swift”: it describes someone. How one runs is an adverb: <i>celerrimē</i>."],
       ["currite", 0, "imperative pl.", "command", "<i>Currite</i> is said to more than one. To one sister: <i>curre</i>."]],
      ["order", "<i>Quam</i> stands right before its superlative: <i>quam celerrimē</i>."],
      "Romans say it so: <i>Curre quam celerrimē, soror!</i>",
      [{ say: "How many are told to run? The verb must fit.", eliminates: "command" },
       { say: "“As … as possible” is <i>quam</i> with one degree. Which one?" }],
      "<i>Quam</i> with the superlative of an adverb: <i>quam celerrimē</i>. Like most adverbs of this degree it ends in <b>-ē</b>."),

    q(6, "I do not want to lose my books.", null, [
      w("Librōs", "acc", "liber", "book", "books", "acc. pl."),
      w("meōs", "acc", "meus", "my", "my", "acc. pl.", { of: 0 }),
      w("āmittere", "verb", "āmittō", "send away; lose, let go", "to lose", "infinitive"),
      w("nōlō", "verb", "nōlō", "not wish, be unwilling", "I do not want", "1st sg. pres.", { after: "." })],
      [["mālō", 3, "1st sg. pres.", "meaning", "<i>Mālō</i> is “I prefer”. “I do not want” has <i>nō-</i>: <i>nōlō</i>.", "mālō"],
       ["āmittō", 2, "1st sg. pres.", "infinitive", "<i>Āmittō</i> is “I lose”. Beside <i>nōlō</i> stands an infinitive: <i>āmittere</i>."],
       ["meī", 1, "nom. pl.", "asked", "<i>Meī</i> is a nominative. The books are what I might lose: <i>librōs meōs</i>."]],
      ["describes", "<i>Meōs</i> stands beside its noun: <i>librōs meōs</i>."],
      "Romans usually put the verb last: <i>Librōs meōs āmittere nōlō.</i>",
      [{ say: "What one wants, or does not want, to do: which form of the verb?", eliminates: "infinitive" },
       { say: "<i>Volō, nōlō, mālō</i>: which one says “no”?" }],
      "<i>Nōlō</i> is <i>nōn volō</i>, grown together. What one does not want to do is an infinitive: <i>āmittere</i>."),

    q(7, "Do not leave me, friend!", null, [
      w("Nōlī", "verb", "nōlō", "not wish, be unwilling", "do not", "imperative sg."),
      w("mē", "acc", "ego", "I", "me", "acc. sg."),
      w("relinquere", "verb", "relinquō", "leave, abandon, desert", "leave", "infinitive", { after: "," }),
      w("amīce", "voc", "amīcus", "friend", "friend", "voc. sg.", { after: "!" })],
      [["nōlīte", 0, "imperative pl.", "command", "<i>Nōlīte</i> is said to more than one. To one friend: <i>nōlī</i>."],
       ["relinque", 2, "imperative sg.", "infinitive", "<i>Relinque</i> is the order “leave!”. Beside <i>nōlī</i> stands an infinitive: <i>relinquere</i>."],
       ["mihi", 1, "dat. sg.", "asked", "<i>Mihi</i> is “to me”. The one who is left is an object: <i>mē</i>."]],
      ["order", "The order stays whole: <i>nōlī mē relinquere</i>. The friend stands before it or after it."],
      "Romans usually put <i>nōlī</i> first: <i>Nōlī mē relinquere, amīce!</i>",
      [{ say: "How many friends are spoken to? The verb must fit.", eliminates: "command" },
       { say: "“Do not” is <i>nōlī</i>, “be unwilling”. To do what? Which form?" }],
      "“Be unwilling to leave me!”: <i>nōlī</i> with an infinitive is the Latin way to say “do not”."),

    q(8, "The king wants the army to stay.", null, [
      w("Rēx", "nom", "rēx", "king", "the king", "nom. sg."),
      w("exercitum", "acc", "exercitus", "army", "the army", "acc. sg."),
      w("manēre", "verb", "maneō", "remain, stay", "to stay", "infinitive"),
      w("vult", "verb", "volō", "wish, want, be willing", "wants", "3rd sg. pres.", { after: "." })],
      [["exercitus", 1, "nom. sg.", "who-whom", "<i>Exercitus</i> would be the one who wants. The one who should stay is an accusative: <i>exercitum</i>."],
       ["manet", 2, "3rd sg. pres.", "infinitive", "<i>Manet</i> is “stays”. Beside <i>vult</i> stands an infinitive: <i>manēre</i>."],
       ["voluit", 3, "3rd sg. perf.", "tense", "<i>Voluit</i> is “wanted”. “Wants” is the present: <i>vult</i>."]],
      null,
      "Romans usually put the verb last: <i>Rēx exercitum manēre vult.</i>",
      [{ say: "The verb is “wants”: now, or then?", eliminates: "tense" },
       { say: "The king wants something of someone else. In which case does that one stand?" }],
      "Someone else should do it: an accusative with an infinitive, <i>exercitum manēre</i>. So with <i>iubeō</i> too."),

    q(9, "The woman was offering water to the poor.", null, [
      w("Fēmina", "nom", "fēmina", "woman", "the woman", "nom. sg."),
      w("pauperibus", "dat", "pauper", "of small means, poor", "to the poor", "dat. pl."),
      w("aquam", "acc", "aqua", "water", "water", "acc. sg."),
      w("praebēbat", "verb", "praebeō", "offer, provide", "was offering", "3rd sg. impf.", { after: "." })],
      [["pauperī", 1, "dat. sg.", "noun-number", "<i>Pauperī</i> is one poor man. “The poor” are many: <i>pauperibus</i>."],
       ["pauperum", 1, "gen. pl.", "asked", "<i>Pauperum</i> is “of the poor”. To whom? The dative: <i>pauperibus</i>."],
       ["praebet", 3, "3rd sg. pres.", "tense", "<i>Praebet</i> is “offers”. “Was offering” is the imperfect: <i>praebēbat</i>."]],
      null,
      "Romans usually put the verb last: <i>Fēmina pauperibus aquam praebēbat.</i>",
      [{ say: "The verb is “offer”. To whom? Which case tells that?", eliminates: "asked" },
       { say: "“The poor” are people, and more than one." }],
      "<i>Praebeō</i> has two partners: the thing in the accusative, <i>aquam</i>, and the person in the dative, <i>pauperibus</i>."),

    q(10, "At night the gates used to be open.", null, [
      w("Portae", "nom", "porta", "gate, entrance", "the gates", "nom. pl."),
      w("nocte", "abl", "nox", "night", "at night", "abl. sg."),
      w("patēbant", "verb", "pateō", "be open, lie open", "(they) used to be open", "3rd pl. impf.", { after: "." })],
      [["patent", 2, "3rd pl. pres.", "tense", "<i>Patent</i> is “are open”. “Used to” is the imperfect: <i>patēbant</i>."],
       ["patēbat", 2, "3rd sg. impf.", "number", "<i>Patēbat</i> goes with one gate. More than one: <i>patēbant</i>."],
       ["noctem", 1, "acc. sg.", "asked", "<i>Noctem</i> is an accusative. “At night” tells when: the ablative <i>nocte</i>."]],
      null,
      "Romans usually put the verb last: <i>Portae nocte patēbant.</i>",
      [{ say: "“Used to” has a sign of its own in the verb.", eliminates: "tense" },
       { say: "One gate, or more? The verb must fit." }],
      "<i>Pateō</i> is one verb for two English words, “be open”. In <i>patēbant</i> the sign <b>-bā-</b> says “used to”."),

    q(11, "We prefer books to games.", null, [
      w("Librōs", "acc", "liber", "book", "books", "acc. pl."),
      w("mālumus", "verb", "mālō", "want more, prefer", "we prefer", "1st pl. pres."),
      w("quam", null, "quam", QUAM_G, "to", "conjunction"),
      w("lūdōs", "acc", "lūdus", "game, sport; school", "games", "acc. pl.", { after: "." })],
      [["volumus", 1, "1st pl. pres.", "meaning", "<i>Volumus</i> is “we want”. “Prefer” has <i>mā-</i>, “more”: <i>mālumus</i>.", "volō"],
       ["lūdī", 3, "nom. pl.", "asked", "<i>Lūdī</i> is a nominative. After <i>quam</i> stands the case of <i>librōs</i>: <i>lūdōs</i>."],
       ["mālunt", 1, "3rd pl. pres.", "person", "<i>Mālunt</i> is “they prefer”. “We” ends in <b>-mus</b>: <i>mālumus</i>."]],
      ["order", "<i>Quam</i> stands right before the thing we like less: <i>quam lūdōs</i>."],
      "Romans say it so: <i>Librōs mālumus quam lūdōs.</i>",
      [{ say: "Who prefers? Look at the ending of the verb.", eliminates: "person" },
       { say: "Two things are weighed: books and games. In which case do both stand?" }],
      "“Prefer … to …” is <i>mālō … quam …</i>: “want more … than …”. Both things stand in the accusative."),

    q(12, "You (sg.) write better than I.", null, [
      w("Tū", "nom", "tū", "you", "you (sg.)", "nom. sg."),
      w("melius", null, "bene", "well", "better", "adverb, comparative"),
      w("scrībis", "verb", "scrībō", "write, compose", "you (sg.) write", "2nd sg. pres."),
      w("quam", null, "quam", QUAM_G, "than", "conjunction"),
      w("ego", "nom", "ego", "I", "I", "nom. sg.", { after: "." })],
      [["melior", 1, "nom. sg. comparative", "describes", "<i>Melior</i> is “better” of a person. How someone writes is an adverb: <i>melius</i>.", "bonus"],
       ["optimē", 1, "adverb, superlative", "degree", "<i>Optimē</i> is “very well”. Before <i>quam</i> “than” stands the comparative: <i>melius</i>."],
       ["mē", 4, "acc. sg.", "asked", "<i>Mē</i> is an accusative. It is weighed against <i>tū</i>, a nominative: <i>ego</i>."]],
      ["order", "<i>Quam</i> stands right before the one weighed against <i>tū</i>: <i>quam ego</i>."],
      "Romans say it so: <i>Tū melius scrībis quam ego.</i>",
      [{ say: "“Better” goes with the verb “write”. An adjective, or an adverb?", eliminates: "describes" },
       { say: "Two people are weighed. In which case do both stand?" }],
      "The comparative of an adverb looks like a neuter: <i>melius</i>. After <i>quam</i> stands the case of the first, <i>tū</i>."),

    q(13, "We will help, so long as you (pl.) are willing.", null, [
      w("Iuvābimus", "verb", "iuvō", "help, aid, assist; please", "we will help", "1st pl. fut.", { after: "," }),
      w("dummodo", null, "dummodo", DUMMODO_G, "so long as", "conjunction", { cl: true }),
      w("velītis", "verb", "volō", "wish, want, be willing", "you (pl.) are willing", "2nd pl. pres. subjunctive", { cl: true, after: "." })],
      [["vultis", 2, "2nd pl. pres.", "mood", "<i>Vultis</i> is an indicative. <i>Dummodo</i> needs a subjunctive: <i>velītis</i>."],
       ["vellētis", 2, "2nd pl. impf. subjunctive", "tense", "<i>Vellētis</i> stands beside a past verb. Beside the future <i>iuvābimus</i>: <i>velītis</i>."],
       ["velīs", 2, "2nd sg. pres. subjunctive", "number", "<i>Velīs</i> is said to one. To more than one: <i>velītis</i>."]],
      ["order", "<i>Dummodo</i> opens its clause, and the clause stays whole: <i>dummodo velītis</i>."],
      "Romans say it so: <i>Iuvābimus, dummodo velītis.</i>",
      [{ say: "“So long as” is <i>dummodo</i>. Which mood does its verb have?", eliminates: "mood" },
       { say: "The main verb is a future. The subjunctive must fit it." }],
      "<i>Velītis</i> goes like <i>sītis</i>, with <b>-ī-</b>. Beside a present or a future verb stands the present subjunctive."),

    q(14, "I used to write, so long as you (sg.) were silent.", null, [
      w("Scrībēbam", "verb", "scrībō", "write, compose", "I used to write", "1st sg. impf.", { after: "," }),
      w("dummodo", null, "dummodo", DUMMODO_G, "so long as", "conjunction", { cl: true }),
      w("tacērēs", "verb", "taceō", "be silent", "you (sg.) were silent", "2nd sg. impf. subjunctive", { cl: true, after: "." })],
      [["tacēbās", 2, "2nd sg. impf.", "mood", "<i>Tacēbās</i> is an indicative. <i>Dummodo</i> needs a subjunctive: <i>tacērēs</i>."],
       ["taceās", 2, "2nd sg. pres. subjunctive", "tense", "<i>Taceās</i> stands beside a present verb. Beside <i>scrībēbam</i>: <i>tacērēs</i>."],
       ["tacērētis", 2, "2nd pl. impf. subjunctive", "number", "<i>Tacērētis</i> is said to more than one. To one: <i>tacērēs</i>."]],
      ["order", "<i>Dummodo</i> opens its clause, and the clause stays whole: <i>dummodo tacērēs</i>."],
      "Romans say it so: <i>Scrībēbam, dummodo tacērēs.</i>",
      [{ say: "“So long as” is <i>dummodo</i>. Which mood does its verb have?", eliminates: "mood" },
       { say: "“Used to write” is a past. The subjunctive must fit it." }],
      "Beside a past verb the imperfect subjunctive: <i>tacēre</i> with <b>-s</b>, <i>tacērēs</i>. Both go on at the same time."),

    q(15, "I asked what the boys wanted.", null, [
      w("Rogāvī", "verb", "rogō", "ask", "I asked", "1st sg. perf."),
      w("quid", "acc", "quis", QUIS_G, "what", "acc. sg.", { cl: true }),
      w("puerī", "nom", "puer", "boy; (pl.) boys, children", "the boys", "nom. pl.", { cl: true }),
      w("vellent", "verb", "volō", "wish, want, be willing", "(they) wanted", "3rd pl. impf. subjunctive", { cl: true, after: "." })],
      [["volēbant", 3, "3rd pl. impf.", "mood", "<i>Volēbant</i> is an indicative. A question inside a sentence needs a subjunctive: <i>vellent</i>."],
       ["velint", 3, "3rd pl. pres. subjunctive", "tense", "<i>Velint</i> stands beside a present verb. Beside <i>rogāvī</i>: <i>vellent</i>."],
       ["puerōs", 2, "acc. pl.", "who-whom", "<i>Puerōs</i> is an object. The boys are the ones who want: <i>puerī</i>."]],
      ["order", "<i>Quid</i> opens its question, and the question stays whole: <i>quid puerī vellent</i>."],
      "Romans usually put the main verb first here: <i>Rogāvī quid puerī vellent.</i>",
      [{ say: "A question stands inside the sentence. Which mood does its verb have?", eliminates: "mood" },
       { say: "“I asked” is a past. The subjunctive must fit it." }],
      "The imperfect subjunctive is the infinitive and an ending, even here: <i>velle</i> with <b>-nt</b>, <i>vellent</i>.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["32l"] = {
    chapter: 32, grade: 9,
    method: [
      { title: "How is it done?", text: "An adverb tells how someone acts: celeriter, celerius, celerrimē. Not celer, a word for someone." },
      { title: "Want or prefer?", text: "volō, nōlō, mālō: what one wants to do is an infinitive. Someone else who should do it: an accusative." },
      { title: "On one condition?", text: "“So long as” is dummodo with a subjunctive: the present beside now, the imperfect beside a past." }
    ],
    files: [{
      id: "c32-lat", n: 15, title: "Say It in Latin",
      blurb: "Read the English, build the Latin: “We prefer books …”.",
      briefing: [
        { mood: "wave", say: "Now the other way: a sentence in English, and Latin words to build it with. Some are traps." },
        { mood: "point", show: "recap", say: "My method: first, how is it done? “Better” of a person is <i>melior</i>. Better of a deed is <i>melius</i>." },
        { mood: "think", say: "Then the three verbs: <i>volō, nōlō, mālō</i>. Mind the odd ones: <i>vīs, vult, vultis</i>, and <i>māvīs, māvult, māvultis</i>." },
        { mood: "think", say: "“Do not” is <i>nōlī</i>, or <i>nōlīte</i> to more than one, and then an infinitive." },
        { mood: "search", say: "Let’s build some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "as swiftly as possible: quam celerrimē." },
        { k: "verb", text: "wants the army to stay: exercitum manēre vult." },
        { k: "verb", text: "do not leave me!: nōlī mē relinquere!" },
        { k: "verb", text: "so long as you (pl.) are willing: dummodo velītis." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
