/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 35 (9th grade, Latin III), add-on "35l" (2.38).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["35l"] and has no other effect. The game loads it with the
 * files of chapter 35 (chapter 35's entry in js/courses.js names it in more) and adds its file after them.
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
 *                lemma), the form f, the slip k (mood, tense, person, number, describes, meaning, asked,
 *                gender, who-whom, whose, noun-number, command, voice, lookalike), say what the Inspector says
 *                when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in an order the order rule
 *                does not accept (left out where every order is right)
 *   usual        how Romans would usually say it, where more orders are right
 * Each word has its dictionary meaning g (shown on a tap before the answer), its meaning in this sentence en
 * and its form f. A describing word and a genitive have of, the index of their noun in words: the order rule
 * keeps them beside it.
 *
 * The dative with adjectives, special verbs and compounds: where English has a plain object ("command the citizens",
 * "forgive me") or another little word ("prefer freedom to life"), Latin has a dative (cīvibus, mihi, vītae). The slip
 * k "asked" is the accusative that the English invites (cīvēs, mē, vītam). Two sentences have a plain accusative and
 * the dative as the trap: iubeō with an infinitive (mīlitēs discēdere iussit) and mīror (magnam nāvem).
 *
 * CD_MORE["35l"] = {
 *   chapter: 35, grade: 9,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c35-lat  Say It in Latin: read the English as in the homework and build the Latin from word tiles; three
 *              phrases (ante iānuam novam; magna praemia; senī īrātō), then twelve sentences.
 *   ]
 * }
 *
 * Words: chapters 1 to 35 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter. Forms: the tenses met so far and the four subjunctive tenses of chapters 28 to 30.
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
    var o = { id: "c35-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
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
    q(1, "before the new door", "acc", [
      w("ante", null, "ante", "before, in front of", "before", "preposition"),
      w("iānuam", "acc", "iānua", "door", "the door", "acc. sg."),
      w("novam", "acc", "novus", "new, strange", "new", "acc. sg.", { of: 1 })],
      [["iānuae", 1, "dat. sg.", "asked", "<i>Iānuae</i> could be a dative. The preposition <i>ante</i> takes the accusative: <i>iānuam</i>."],
       ["novum", 2, "acc. sg.", "gender", "<i>Novum</i> is masculine or neuter. <i>Iānua</i> is feminine: <i>novam</i>."],
       ["iānuās", 1, "acc. pl.", "noun-number", "<i>Iānuās</i> is several doors. One door: <i>iānuam</i>."]],
      ["preposition", "<i>Ante</i> stands before its phrase: <i>ante iānuam novam</i>."],
      "Romans usually put such a word after its noun: <i>ante iānuam novam</i>.",
      [{ say: "“Before” is a word of its own here. Which case does <i>ante</i> take?", eliminates: "asked" },
       { say: "Of which gender is <i>iānua</i>?" }],
      "The preposition <i>ante</i> takes the accusative: <i>ante iānuam</i>. Only on a verb, in <i>antepōnō</i>, does it bring a dative."),

    q(2, "great rewards", "nom", [
      w("magna", "nom", "magnus", "large, great; important", "great", "nom. pl.", { of: 1 }),
      w("praemia", "nom", "praemium", "reward, prize", "rewards", "nom. pl.")],
      [["magnae", 0, "nom. pl.", "gender", "<i>Magnae</i> is feminine. <i>Praemium</i> is neuter: <i>magna</i>."],
       ["praemium", 1, "nom. sg.", "noun-number", "<i>Praemium</i> is one reward. Several rewards: <i>praemia</i>."],
       ["praemiīs", 1, "dat. pl.", "asked", "<i>Praemiīs</i> is “to the rewards” or an ablative. The nominative is <i>praemia</i>."]],
      null,
      "Romans usually put <i>magnus</i> before its noun: <i>magna praemia</i>.",
      [{ say: "The nominative is asked. How does it end in the plural of a neuter?", eliminates: "asked" },
       { say: "One reward, or more than one?" }],
      "<i>Praemium</i> is neuter, so its plural ends in <b>-a</b>: <i>praemia</i>. <i>Magnus</i> agrees with it: <i>magna</i>."),

    q(3, "to the angry old man", "dat", [
      w("senī", "dat", "senex", "old, aged; old man", "to the old man", "dat. sg."),
      w("īrātō", "dat", "īrātus", "angry", "angry", "dat. sg.", { of: 0 })],
      [["sene", 0, "abl. sg.", "asked", "<i>Sene</i> is the ablative. “To the old man” is the dative: <i>senī</i>."],
       ["īrātī", 1, "gen. sg.", "describes", "<i>Īrātī</i> only ends like <i>senī</i>: it is a genitive. The dative is <i>īrātō</i>."],
       ["īrātae", 1, "dat. sg.", "gender", "<i>Īrātae</i> is feminine. The old man is masculine: <i>īrātō</i>."]],
      null,
      "Romans usually put such a word after its noun: <i>senī īrātō</i>.",
      [{ say: "“To” is a dative here. How does the dative of <i>senex</i> end?", eliminates: "asked" },
       { say: "<i>Īrātus</i> goes like <i>bonus</i>. What is its dative?" }],
      "<i>Senex</i> is of the third declension: dative <i>senī</i>. <i>Īrātus</i> goes like <i>bonus</i>: dative <i>īrātō</i>. Both are datives."),

    q(4, "The tyrant used to command the citizens.", null, [
      w("Tyrannus", "nom", "tyrannus", "absolute ruler, tyrant", "the tyrant", "nom. sg."),
      w("cīvibus", "dat", "cīvis", "citizen", "the citizens", "dat. pl."),
      w("imperābat", "verb", "imperō", "command", "used to command", "3rd sg. impf.", { after: "." })],
      [["cīvēs", 1, "acc. pl.", "asked", "<i>Cīvēs</i> would be an object. <i>Imperō</i> is “give orders to”: a dative, <i>cīvibus</i>."],
       ["imperābant", 2, "3rd pl. impf.", "number", "<i>Imperābant</i> is “they”. One tyrant: <i>imperābat</i>."],
       ["imperābit", 2, "3rd sg. fut.", "tense", "<i>Imperābit</i> is “will command”. “Used to” has <b>-bā-</b>: <i>imperābat</i>."]],
      null,
      "Romans usually put the verb last: <i>Tyrannus cīvibus imperābat</i>.",
      [{ say: "Look at the verb. Which sign says “used to”?", eliminates: "tense" },
       { say: "<i>Imperō</i> is “give orders to”. Which case is that?" }],
      "English commands somebody, an object. In Latin one gives orders <b>to</b> somebody: <i>cīvibus</i>, a dative, with <i>imperō</i>."),

    q(5, "Rumors were harming the consul.", null, [
      w("Rūmōrēs", "nom", "rūmor", "rumor, gossip", "rumors", "nom. pl."),
      w("cōnsulī", "dat", "cōnsul", "consul", "the consul", "dat. sg."),
      w("nocēbant", "verb", "noceō", "do harm to, harm, injure", "(they) were harming", "3rd pl. impf.", { after: "." })],
      [["cōnsulem", 1, "acc. sg.", "asked", "<i>Cōnsulem</i> would be an object. <i>Noceō</i> is “do harm to”: a dative, <i>cōnsulī</i>."],
       ["nocēbat", 2, "3rd sg. impf.", "number", "<i>Nocēbat</i> is for one rumor. <i>Rūmōrēs</i> are several: <i>nocēbant</i>."],
       ["nocent", 2, "3rd pl. pres.", "tense", "<i>Nocent</i> is “they harm”. “Were harming” has <b>-bā-</b>: <i>nocēbant</i>."]],
      null,
      "Romans usually put the verb last: <i>Rūmōrēs cōnsulī nocēbant</i>.",
      [{ say: "Look at the verb of <i>rūmōrēs</i>: one rumor, or several?", eliminates: "number" },
       { say: "<i>Noceō</i> is “do harm to”. Which case is that?" }],
      "Word for word: “rumors were doing harm <b>to</b> the consul”. So the consul is a dative, <i>cōnsulī</i>, and no object."),

    q(6, "My friends will forgive me.", null, [
      w("Amīcī", "nom", "amīcus", "friend", "friends", "nom. pl."),
      w("meī", "nom", "meus", "my", "my", "nom. pl.", { of: 0 }),
      w("mihi", "dat", "ego", "I", "me", "dat. sg."),
      w("ignōscent", "verb", "ignōscō", "grant pardon to, forgive", "(they) will forgive", "3rd pl. fut.", { after: "." })],
      [["mē", 2, "acc. sg.", "asked", "<i>Mē</i> would be an object. <i>Ignōscō</i> is “grant pardon to”: a dative, <i>mihi</i>."],
       ["ignōscunt", 3, "3rd pl. pres.", "tense", "<i>Ignōscunt</i> is “they forgive”. “Will forgive” has an <b>e</b>: <i>ignōscent</i>."],
       ["ignōscet", 3, "3rd sg. fut.", "number", "<i>Ignōscet</i> is for one friend. <i>Amīcī</i> are several: <i>ignōscent</i>."]],
      ["describes", "<i>Meī</i> stands beside its noun: <i>amīcī meī</i>."],
      "Romans usually put the verb last: <i>Amīcī meī mihi ignōscent</i>.",
      [{ say: "Look at the verb. Now, or later?", eliminates: "tense" },
       { say: "To whom do they grant pardon? Which case is “to me”?" }],
      "Word for word: “my friends will grant pardon <b>to</b> me”. So “me” is the dative, <i>mihi</i>, beside <i>ignōscō</i>."),

    q(7, "This daughter is similar to her mother.", null, [
      w("Haec", "nom", "hic", "this; he, she, it", "this", "nom. sg.", { of: 1 }),
      w("fīlia", "nom", "fīlia", "daughter", "daughter", "nom. sg."),
      w("mātrī", "dat", "māter", "mother", "to her mother", "dat. sg."),
      w("similis", "nom", "similis", "similar (to), like", "similar", "nom. sg."),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres.", { after: "." })],
      [["mātrem", 2, "acc. sg.", "asked", "<i>Mātrem</i> would be an object, and <i>est</i> has none. “To” is a dative: <i>mātrī</i>."],
       ["hic", 0, "nom. sg.", "gender", "<i>Hic</i> is masculine. <i>Fīlia</i> is feminine: <i>haec</i>."],
       ["similēs", 3, "nom. pl.", "describes", "<i>Similēs</i> goes with several people. One daughter: <i>similis</i>."]],
      ["describes", "<i>Haec</i> stands beside its noun: <i>haec fīlia</i>."],
      "Romans usually put <i>est</i> last: <i>Haec fīlia mātrī similis est</i>.",
      [{ say: "Look at the verb <i>est</i>: does it ever have an object?", eliminates: "asked" },
       { say: "Of which gender is the word for “daughter”?" }],
      "Adjectives like <i>similis</i>, <i>cārus</i> and <i>ūtilis</i> take a dative: similar to whom? <i>Mātrī</i>."),

    q(8, "The farmers used to admire the large ship.", null, [
      w("Agricolae", "nom", "agricola", "farmer", "the farmers", "nom. pl."),
      w("magnam", "acc", "magnus", "large, great; important", "large", "acc. sg.", { of: 2 }),
      w("nāvem", "acc", "nāvis", "ship, boat", "the ship", "acc. sg."),
      w("mīrābantur", "verb", "mīror", "marvel at, admire, wonder", "(they) used to admire", "3rd pl. impf. deponent", { after: "." })],
      [["nāvī", 2, "dat. sg.", "asked", "<i>Nāvī</i> is a dative. <i>Mīror</i> is none of the eleven: it takes an object, <i>nāvem</i>."],
       ["mīrantur", 3, "3rd pl. pres. deponent", "tense", "<i>Mīrantur</i> is “they admire”. “Used to” has <b>-bā-</b>: <i>mīrābantur</i>."],
       ["mīrābātur", 3, "3rd sg. impf. deponent", "number", "<i>Mīrābātur</i> is for one farmer. <i>Agricolae</i> are several: <i>mīrābantur</i>."]],
      ["describes", "<i>Magnam</i> stands beside its noun: <i>magnam nāvem</i>."],
      "Romans usually put <i>magnus</i> before its noun: <i>Agricolae magnam nāvem mīrābantur</i>.",
      [{ say: "Look at the verb. Which sign says “used to”?", eliminates: "tense" },
       { say: "Is <i>mīror</i> one of the eleven special verbs?" }],
      "No dative this time! <i>Mīror</i> looks passive, but it is deponent and takes a plain object: <i>nāvem</i>, an accusative."),

    q(9, "They prefer liberty to life.", null, [
      w("Lībertātem", "acc", "lībertās", "liberty", "liberty", "acc. sg."),
      w("vītae", "dat", "vīta", "life; mode of life", "to life", "dat. sg."),
      w("antepōnunt", "verb", "antepōnō", "put before, prefer", "they prefer", "3rd pl. pres.", { after: "." })],
      [["vītam", 1, "acc. sg.", "asked", "<i>Vītam</i> would be the thing put first. Life comes second: a dative, <i>vītae</i>."],
       ["lībertātī", 0, "dat. sg.", "who-whom", "<i>Lībertātī</i> would come second. Liberty comes first: the object <i>lībertātem</i>."],
       ["antepōnent", 2, "3rd pl. fut.", "tense", "<i>Antepōnent</i> is “they will prefer”. Now: <i>antepōnunt</i>."]],
      null,
      "Romans usually put the verb last: <i>Lībertātem vītae antepōnunt</i>.",
      [{ say: "Look at the verb. Now, or later?", eliminates: "tense" },
       { say: "What do they put before what? The first thing is the object." }],
      "“Prefer liberty to life” is “put liberty before life”: an object, <i>lībertātem</i>, and a dative beside <i>ante-</i>, <i>vītae</i>."),

    q(10, "No one will be able to persuade you (pl.).", null, [
      w("Nēmō", "nom", "nēmō", "no one, nobody", "no one", "nom. sg."),
      w("vōbīs", "dat", "tū", "you", "you (pl.)", "dat. pl."),
      w("persuādēre", "verb", "persuādeō", "succeed in urging, persuade", "to persuade", "infinitive"),
      w("poterit", "verb", "possum", "be able, can, could", "will be able", "3rd sg. fut.", { after: "." })],
      [["vōs", 1, "acc. pl.", "asked", "<i>Vōs</i> would be an object. <i>Persuādeō</i> takes a dative: <i>vōbīs</i>."],
       ["persuādet", 2, "3rd sg. pres.", "infinitive", "<i>Persuādet</i> is “persuades”. “To persuade” is an infinitive: <i>persuādēre</i>."],
       ["poterunt", 3, "3rd pl. fut.", "number", "<i>Poterunt</i> is “they”. <i>Nēmō</i> is singular: <i>poterit</i>."]],
      null,
      "Romans usually put the verb with a person last: <i>Nēmō vōbīs persuādēre poterit</i>.",
      [{ say: "Look at the verb. Is <i>nēmō</i> singular, or plural?", eliminates: "number" },
       { say: "<i>Persuādeō</i> is one of the eleven. Which case is “you (pl.)” then?" }],
      "“To persuade” is <i>persuādēre</i>, and it keeps its dative as an infinitive, too: <i>vōbīs persuādēre</i>."),

    q(11, "The leader ordered the soldiers to go away.", null, [
      w("Dux", "nom", "dux", "leader, guide", "the leader", "nom. sg."),
      w("mīlitēs", "acc", "mīles", "soldier", "the soldiers", "acc. pl."),
      w("discēdere", "verb", "discēdō", "go away, depart", "to go away", "infinitive"),
      w("iussit", "verb", "iubeō", "bid, order, command", "ordered", "3rd sg. perf.", { after: "." })],
      [["mīlitibus", 1, "dat. pl.", "asked", "<i>Mīlitibus</i> would go with <i>imperō</i>. <i>Iubeō</i> takes the accusative: <i>mīlitēs</i>."],
       ["discēdunt", 2, "3rd pl. pres.", "infinitive", "<i>Discēdunt</i> is “they go away”. “To go away” is an infinitive: <i>discēdere</i>."],
       ["iubet", 3, "3rd sg. pres.", "tense", "<i>Iubet</i> is “orders”. “Ordered” is the perfect: <i>iussit</i>."]],
      null,
      "Romans usually put the verb with a person last: <i>Dux mīlitēs discēdere iussit</i>.",
      [{ say: "Look at the verb. “Ordered”: which tense of <i>iubeō</i>?", eliminates: "tense" },
       { say: "<i>Iubeō</i> is none of the eleven. Which case is “the soldiers”?" }],
      "Two verbs of ordering: <i>imperō</i> takes a dative, but <i>iubeō</i> an accusative with an infinitive: <i>mīlitēs discēdere</i>."),

    q(12, "Smile upon your (sg.) brother, sister!", null, [
      w("Subrīdē", "verb", "subrīdeō", "smile (down) upon", "smile upon", "imperative sg."),
      w("frātrī", "dat", "frāter", "brother", "brother", "dat. sg."),
      w("tuō", "dat", "tuus", "your", "your (sg.)", "dat. sg.", { of: 1, after: "," }),
      w("soror", "voc", "soror", "sister", "sister", "voc. sg.", { after: "!" })],
      [["frātrem", 1, "acc. sg.", "asked", "<i>Frātrem</i> would be an object. The compound <i>subrīdeō</i> takes a dative: <i>frātrī</i>."],
       ["subrīdēte", 0, "imperative pl.", "command", "<i>Subrīdēte</i> speaks to several people. To one sister: <i>subrīdē</i>."],
       ["tuae", 2, "dat. sg.", "gender", "<i>Tuae</i> is feminine. <i>Frāter</i> is masculine: <i>tuō</i>."]],
      ["order", "The order stays whole: <i>subrīdē frātrī tuō</i>. The sister stands before it or after it."],
      "Romans usually open an order with its verb: <i>Subrīdē frātrī tuō, soror!</i>",
      [{ say: "Look at the verb, an order. How many people hear it?", eliminates: "command" },
       { say: "Take the verb apart: <i>sub-</i> and <i>rīdeō</i>. Which case does such a compound take?" }],
      "The prefix <i>sub-</i> brings a dative: <i>frātrī tuō</i>. The order to one person is the bare stem: <i>subrīdē</i>."),

    q(13, "The maiden wants to marry the farmer.", null, [
      w("Virgō", "nom", "virgō", "maiden, virgin", "the maiden", "nom. sg."),
      w("agricolae", "dat", "agricola", "farmer", "the farmer", "dat. sg."),
      w("nūbere", "verb", "nūbō", "marry, be married to", "to marry", "infinitive"),
      w("vult", "verb", "volō", "wish, want, be willing", "wants", "3rd sg. pres.", { after: "." })],
      [["agricolam", 1, "acc. sg.", "asked", "<i>Agricolam</i> would be an object. <i>Nūbō</i> is “put on the veil for”: a dative, <i>agricolae</i>."],
       ["nūbit", 2, "3rd sg. pres.", "infinitive", "<i>Nūbit</i> is “marries”. “To marry” is an infinitive: <i>nūbere</i>."],
       ["volunt", 3, "3rd pl. pres.", "number", "<i>Volunt</i> is “they want”. One maiden: <i>vult</i>."]],
      null,
      "Romans usually put the verb with a person last: <i>Virgō agricolae nūbere vult</i>.",
      [{ say: "Look at the verb of the maiden. One person, or several?", eliminates: "number" },
       { say: "<i>Nūbō</i> is “put on the veil <b>for</b>”. Which case is that?" }],
      "English marries somebody, an object. In Latin a bride puts on the veil <b>for</b> somebody: <i>agricolae</i>, a dative."),

    q(14, "Let us obey the good laws!", null, [
      w("Bonīs", "dat", "bonus", "good, kind", "good", "dat. pl.", { of: 1 }),
      w("lēgibus", "dat", "lēx", "law, statute", "the laws", "dat. pl."),
      w("pāreāmus", "verb", "pāreō", "be obedient to, obey", "let us obey", "1st pl. pres. subjunctive", { after: "!" })],
      [["lēgēs", 1, "acc. pl.", "asked", "<i>Lēgēs</i> would be an object. <i>Pāreō</i> is “be obedient to”: a dative, <i>lēgibus</i>."],
       ["pārēmus", 2, "1st pl. pres.", "mood", "<i>Pārēmus</i> is “we obey”, a fact. “Let us obey” is a wish: <i>pāreāmus</i>."],
       ["pāreant", 2, "3rd pl. pres. subjunctive", "person", "<i>Pāreant</i> is “let them obey”. “Us” ends in <b>-mus</b>: <i>pāreāmus</i>."]],
      ["describes", "<i>Bonīs</i> stands beside its noun: <i>bonīs lēgibus</i>."],
      "Romans usually put <i>bonus</i> before its noun: <i>Bonīs lēgibus pāreāmus!</i>",
      [{ say: "Look at the verb. A fact, or a wish?", eliminates: "mood" },
       { say: "Which case does “be obedient to” ask for?" }],
      "“Let us” is the present subjunctive: <i>pāreāmus</i>. The laws stay in the dative, whatever the mood: <i>lēgibus</i>."),

    q(15, "Who will excel our soldiers?", null, [
      w("Quis", "nom", "quis", "who? whose? whom?", "who", "nom. sg."),
      w("mīlitibus", "dat", "mīles", "soldier", "soldiers", "dat. pl."),
      w("nostrīs", "dat", "noster", "our, ours", "our", "dat. pl.", { of: 1 }),
      w("praestābit", "verb", "praestō", "excel", "will excel", "3rd sg. fut.", { after: "?" })],
      [["mīlitēs", 1, "acc. pl.", "asked", "<i>Mīlitēs</i> would go with <i>superō</i>. The compound <i>praestō</i> takes a dative: <i>mīlitibus</i>."],
       ["nostrōs", 2, "acc. pl.", "describes", "<i>Nostrōs</i> is an accusative. It must agree with <i>mīlitibus</i>: <i>nostrīs</i>."],
       ["praestat", 3, "3rd sg. pres.", "tense", "<i>Praestat</i> is “excels”. “Will excel” has <b>-bi-</b>: <i>praestābit</i>."]],
      ["order", "<i>Quis</i> opens the question, and <i>nostrīs</i> stands beside its noun."],
      "Romans usually put the verb last: <i>Quis mīlitibus nostrīs praestābit?</i>",
      [{ say: "Look at the verb. Now, or later?", eliminates: "tense" },
       { say: "Take the verb apart: <i>prae-</i> and <i>stō</i>. Which case does such a compound take?" }],
      "<i>Praestō</i> is “stand before”: before whom? A dative: <i>mīlitibus nostrīs</i>. In plain English: “excel our soldiers”.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["35l"] = {
    chapter: 35, grade: 9,
    method: [
      { title: "Know the verb", text: "Say it word for word: “obey” is “be obedient to”, “harm” is “do harm to”. A “to” means a dative in Latin." },
      { title: "Mind the others", text: "Iubeō, mīror, iuvō and foveō take a plain object. Antepōnō has both: the object first, the dative second." },
      { title: "Make them agree", text: "The describing word is a dative, too, but its ending can differ: senī īrātō, lēgibus bonīs." }
    ],
    files: [{
      id: "c35-lat", n: 15, title: "Say It in Latin",
      blurb: "Read the English, build the Latin: “My friends will forgive me”.",
      briefing: [
        { mood: "wave", say: "Now the other way: a sentence in English, and Latin words to build it with. Some are traps." },
        { mood: "point", show: "recap", say: "My method: say the verb word for word. “Forgive me” is “grant pardon <b>to</b> me”, so I need a dative: <i>mihi</i>." },
        { mood: "think", say: "Compounds do the same: “smile upon your (sg.) brother” is <i>frātrī tuō subrīdē</i>." },
        { mood: "think", say: "But not every verb wants a dative. <i>Iubeō</i> and <i>mīror</i> take an accusative, as most verbs do." },
        { mood: "search", say: "Let’s build some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "dat", text: "forgive me: mihi ignōscere." },
        { k: "dat", text: "prefer liberty to life: lībertātem vītae antepōnere." },
        { k: "acc", text: "order the soldiers: mīlitēs iubēre." },
        { k: "acc", text: "before the door: ante iānuam." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
