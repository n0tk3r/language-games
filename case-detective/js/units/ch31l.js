/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 31 (9th grade, Latin III), add-on "31l" (2.34).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["31l"] and has no other effect. The game loads it with the
 * files of chapter 31 (chapter 31's entry in js/courses.js names it in more) and adds its file after them.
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
 *                lemma), the form f, the slip k (mood, tense, person, number, voice, lookalike, asked,
 *                gender, who-whom, noun-number), say what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in an order the order rule
 *                does not accept (left out where every order is right)
 *   usual        how Romans would usually say it, where more orders are right
 * Each word has its dictionary meaning g (shown on a tap before the answer), its meaning in this sentence en
 * and its form f. A describing word and a genitive have of, the index of their noun in words: the order rule
 * keeps them beside it.
 *
 * The clauses of cum: when, since and although are one Latin word, the conjunction cum. Every word of its clause
 * carries cl: true, and the clause is one comma part. The order rule keeps the clause whole, with cum as its first
 * word. "Since" and "although" have a subjunctive, "although" with tamen in the main clause; "when" has a
 * subjunctive for what went on or had been done (dormīrent, lēgissem) and an indicative for the exact time
 * (discessistī). Beside a present main verb stands the present subjunctive, beside a past one the imperfect (the
 * same time) or the pluperfect (an earlier time); the verb's en is the plain fact English says there.
 * An indicative is a wrong tile only beside "since" and "although": beside "when" both moods are good Latin.
 *
 * Ferō: the short forms of the present (fers, fertur, ferte), and adferō like it.
 * Words: chapters 1 to 31 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter. Forms: the tenses met so far and the four subjunctive tenses of chapters 28 to 30.
 *
 * CD_MORE["31l"] = {
 *   chapter: 31, grade: 9,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c31-lat  Say It in Latin: read the English as in the homework and build the Latin from word
 *              tiles; three phrases (vīnum mediocre; apud amīcum meum; in exsiliō longō), then twelve sentences:
 *              ferō in its short forms (Ferte auxilium, amīcī!; Quid fers, soror?; Cōnsul per urbem fertur);
 *              invideō with its dative (Rēgī invidēbāmus); cum "when" with the imperfect and the
 *              pluperfect subjunctive (cum puerī dormīrent, cum litterās lēgissem) and with an indicative (cum
 *              discessistī); cum "since" (cum aqua bona sit, cum fūrēs cōnsulem timērent); cum
 *              "although" with tamen (cum timeam, cum errāvissēmus); adferō with a dative (Fīlia
 *              mātrī rosās adferēbat).
 *   ]
 * }
 */
(function (root) {
  "use strict";

  var LA_PROMPT = "Say it in Latin. Tap the words in order.";
  var QUIS_G = "who? what?";
  var CUM_G = "when, since, although; with";

  /** a word: form, job (case key, "pred", "verb" or null), headword, dictionary meaning, meaning here, form */
  function w(form, job, lemma, g, en, f, extra) {
    var o = { w: form, r: job, lemma: lemma, g: g, en: en, f: f };
    if (extra) { for (var k in extra) { o[k] = extra[k]; } }
    return o;
  }
  /** a question: number, the English, its case (a phrase) or null, words, decoys [[t, w, f, k, say, lemma?]],
      order [k, say] or null, usual, clues, why */
  function q(n, english, cs, words, decoys, order, usual, clues, why) {
    var o = { id: "c31-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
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
    q(1, "ordinary wine", "nom", [
      w("vīnum", "nom", "vīnum", "wine", "wine", "nom. sg."),
      w("mediocre", "nom", "mediocris", "ordinary, mediocre", "ordinary", "nom. sg.", { of: 0 })],
      [["mediocris", 1, "nom. sg.", "gender", "<i>Mediocris</i> is masculine or feminine. <i>Vīnum</i> is neuter, so <i>mediocre</i>."],
       ["vīna", 0, "nom. pl.", "noun-number", "<i>Vīna</i> is several wines. One wine: <i>vīnum</i>."],
       ["vīnī", 0, "gen. sg.", "asked", "<i>Vīnī</i> is “of the wine”. Here the wine itself is named: <i>vīnum</i>."]],
      null,
      "Romans usually put the describing word after its noun: <i>vīnum mediocre</i>.",
      [{ say: "The wine itself is named: the nominative. Which ending has it?", eliminates: "asked" },
       { say: "<i>Vīnum</i> is a neuter. Which describing word fits: <b>-is</b>, or <b>-e</b>?" }],
      "<i>Mediocris, mediocre</i> has one form for masculine and feminine and one for the neuter: <i>mediocre</i>."),

    q(2, "at the house of my friend", "acc", [
      w("apud", null, "apud", "among, at the house of", "at the house of", "preposition"),
      w("amīcum", "acc", "amīcus", "friend", "friend", "acc. sg."),
      w("meum", "acc", "meus", "my", "my", "acc. sg.", { of: 1 })],
      [["amīcō", 1, "abl. sg.", "asked", "<i>Amīcō</i> is the ablative. <i>Apud</i> takes the accusative: <i>amīcum</i>."],
       ["amīcōs", 1, "acc. pl.", "noun-number", "<i>Amīcōs</i> is several friends. One friend: <i>amīcum</i>."],
       ["meam", 2, "acc. sg.", "gender", "<i>Meam</i> is feminine. <i>Amīcum</i> is masculine, so <i>meum</i>."]],
      ["preposition", "<i>Apud</i> stands before its phrase: <i>apud amīcum meum</i>."],
      "Romans usually put <i>meus</i> after its noun: <i>apud amīcum meum</i>.",
      [{ say: "Which case stands after <i>apud</i>? The one that <i>ad</i> takes too.", eliminates: "asked" },
       { say: "Whose house is it: one friend’s, or several friends’?" }],
      "<i>Apud</i> with the accusative of a person: at the house of. The little word itself never changes."),

    q(3, "in a long exile", "abl", [
      w("in", null, "in", "in, on; into", "in", "preposition"),
      w("exsiliō", "abl", "exsilium", "exile, banishment", "exile", "abl. sg."),
      w("longō", "abl", "longus", "long", "a long", "abl. sg.", { of: 1 })],
      [["exsilium", 1, "acc. sg.", "asked", "<i>Exsilium</i> after <i>in</i> would be “into exile”. “In exile” needs the ablative: <i>exsiliō</i>."],
       ["exsiliīs", 1, "abl. pl.", "noun-number", "<i>Exsiliīs</i> is a plural. This is one exile: <i>exsiliō</i>."],
       ["longā", 2, "abl. sg.", "gender", "<i>Longā</i> is feminine. <i>Exsilium</i> is neuter, so <i>longō</i>."]],
      ["preposition", "<i>In</i> stands before its phrase: <i>in exsiliō longō</i>."],
      "Romans usually put <i>longus</i> after its noun: <i>in exsiliō longō</i>.",
      [{ say: "“In” or “into”? Which case tells the place?", eliminates: "asked" },
       { say: "<i>Exsilium</i> is a neuter. Which form of <i>longus</i> agrees?" }],
      "<i>In</i> with the ablative is “in”, with the accusative “into”. So <i>in exsiliō</i>, and <i>longō</i> agrees."),

    q(4, "Bring (pl.) help, friends!", null, [
      w("Ferte", "verb", "ferō", "carry, bring; endure", "bring (pl.)", "imperative pl."),
      w("auxilium", "acc", "auxilium", "aid, help", "help", "acc. sg.", { after: "," }),
      w("amīcī", "voc", "amīcus", "friend", "friends", "voc. pl.", { after: "!" })],
      [["fer", 0, "imperative sg.", "command", "<i>Fer</i> is said to one friend. To more than one: <i>ferte</i>."],
       ["ferre", 0, "infinitive", "infinitive", "<i>Ferre</i> is “to bring”. The command to more than one is <i>ferte</i>."],
       ["auxiliō", 1, "dat. sg.", "asked", "<i>Auxiliō</i> is a dative or an ablative. What is brought is an accusative: <i>auxilium</i>."]],
      ["order", "The command stays whole: <i>ferte auxilium</i>. The friends stand before it or after it."],
      "Romans usually put the command first: <i>Ferte auxilium, amīcī!</i>",
      [{ say: "How many friends are called? The verb must fit.", eliminates: "command" },
       { say: "What is brought stands in the accusative." }],
      "<i>Agite</i> has an <b>-i-</b> before <b>-te</b>. <i>Ferte</i> has lost it, and <i>fer</i> has lost its <b>-e</b>."),

    q(5, "What are you (sg.) carrying, sister?", null, [
      w("Quid", "acc", "quis", QUIS_G, "what", "acc. sg."),
      w("fers", "verb", "ferō", "carry, bring; endure", "you (sg.) are carrying", "2nd sg. pres.", { after: "," }),
      w("soror", "voc", "soror", "sister", "sister", "voc. sg.", { after: "?" })],
      [["fert", 1, "3rd sg. pres.", "person", "<i>Fert</i> is “he / she / it carries”. You speak to your sister: <i>fers</i>."],
       ["ferēs", 1, "2nd sg. fut.", "tense", "<i>Ferēs</i> is “you (sg.) will carry”. You ask about now: <i>fers</i>."],
       ["fertis", 1, "2nd pl. pres.", "number", "<i>Fertis</i> is said to more than one. To one sister: <i>fers</i>."]],
      ["order", "The question stays whole, and <i>quid</i> opens it: <i>quid fers</i>."],
      "Romans usually put the question word first: <i>Quid fers, soror?</i>",
      [{ say: "Which ending of a verb says “you (sg.)”?", eliminates: "person" },
       { say: "The future keeps a vowel before the ending. The present has lost it." }],
      "<i>Fers</i>: the ending <b>-s</b> stands right on <i>fer-</i>. <i>Agis</i> has a vowel there."),

    q(6, "The consul is carried through the city.", null, [
      w("Cōnsul", "nom", "cōnsul", "consul", "the consul", "nom. sg."),
      w("per", null, "per", "through", "through", "preposition"),
      w("urbem", "acc", "urbs", "city", "the city", "acc. sg."),
      w("fertur", "verb", "ferō", "carry, bring; endure", "is carried", "3rd sg. pres. passive", { after: "." })],
      [["fert", 3, "3rd sg. pres.", "voice", "<i>Fert</i> is “carries”. The consul does not walk: <i>fertur</i>, is carried."],
       ["ferētur", 3, "3rd sg. fut. passive", "tense", "<i>Ferētur</i> is “will be carried”, with its <b>-ē-</b>. Now it is <i>fertur</i>."],
       ["urbe", 2, "abl. sg.", "asked", "<i>Urbe</i> is the ablative. <i>Per</i> takes the accusative: <i>urbem</i>."]],
      ["preposition", "<i>Per</i> stands right before its noun: <i>per urbem</i>."],
      "Romans usually put the verb last: <i>Cōnsul per urbem fertur.</i>",
      [{ say: "Does the consul carry somebody? Look for a passive verb.", eliminates: "voice" },
       { say: "The verb has lost its vowel in the present, not in the future." }],
      "<i>Fertur</i>: the passive ending <b>-tur</b> stands right on <i>fer-</i>. <i>Agitur</i> has kept its vowel."),

    q(7, "We used to envy the king.", null, [
      w("Rēgī", "dat", "rēx", "king", "the king", "dat. sg."),
      w("invidēbāmus", "verb", "invideō", "be envious; look at with envy", "we used to envy", "1st pl. impf.", { after: "." })],
      [["rēgem", 0, "acc. sg.", "asked", "English has an object here. But <i>invideō</i> takes a dative: <i>rēgī</i>."],
       ["rēgibus", 0, "dat. pl.", "noun-number", "<i>Rēgibus</i> is several kings. One king: <i>rēgī</i>."],
       ["invidēmus", 1, "1st pl. pres.", "tense", "<i>Invidēmus</i> is “we envy”. “Used to” is the imperfect: <i>invidēbāmus</i>."]],
      null,
      "Romans usually put the verb last: <i>Rēgī invidēbāmus.</i>",
      [{ say: "The verb is <i>invideō</i>: to look with envy <i>at</i> somebody. Which case?", eliminates: "asked" },
       { say: "“Used to” has a sign of its own in Latin." }],
      "<i>Invideō</i> takes a dative for the person who is envied: <i>rēgī</i>. The sign <b>-bā-</b> says “used to”."),

    q(8, "When the boys were sleeping, the thief fled.", null, [
      w("Cum", null, "cum", CUM_G, "when", "conjunction", { cl: true }),
      w("puerī", "nom", "puer", "boy; (pl.) boys, children", "the boys", "nom. pl.", { cl: true }),
      w("dormīrent", "verb", "dormiō", "sleep", "(they) were sleeping", "3rd pl. impf. subjunctive", { cl: true, after: "," }),
      w("fūr", "nom", "fūr", "thief", "the thief", "nom. sg."),
      w("fūgit", "verb", "fugiō", "flee, hurry away", "fled", "3rd sg. perf.", { after: "." })],
      [["dormīvissent", 2, "3rd pl. plup. subjunctive", "tense", "<i>Dormīvissent</i> is “had slept”. The boys were still asleep: <i>dormīrent</i>."],
       ["puerōs", 1, "acc. pl.", "who-whom", "<i>Puerōs</i> is an object. The boys are the ones who sleep: <i>puerī</i>."],
       ["fugiet", 4, "3rd sg. fut.", "tense", "<i>Fugiet</i> is “will flee”. “Fled” is the perfect: <i>fūgit</i>."]],
      ["order", "<i>Cum</i> opens its clause, and the clause stays whole: <i>cum puerī dormīrent</i>."],
      "Romans usually put the clause of <i>cum</i> first: <i>Cum puerī dormīrent, fūr fūgit.</i>",
      [{ say: "The verb is “were sleeping”: the boys were still asleep then.", eliminates: "tense" },
       { say: "Who was sleeping? That is the subject of the clause." }],
      "The scene is set by <i>cum</i> with the imperfect subjunctive: <i>dormīre</i> with <b>-nt</b>, <i>dormīrent</i>."),

    q(9, "When I had read the letter, I laughed.", null, [
      w("Cum", null, "cum", CUM_G, "when", "conjunction", { cl: true }),
      w("litterās", "acc", "litterae", "a letter, epistle", "the letter", "acc. pl.", { cl: true }),
      w("lēgissem", "verb", "legō", "pick out, choose, read", "I had read", "1st sg. plup. subjunctive", { cl: true, after: "," }),
      w("rīsī", "verb", "rīdeō", "laugh, laugh at", "I laughed", "1st sg. perf.", { after: "." })],
      [["legerem", 2, "1st sg. impf. subjunctive", "tense", "<i>Legerem</i> is “I was reading”. “Had read” is earlier: <i>lēgissem</i>."],
       ["lēgissēmus", 2, "1st pl. plup. subjunctive", "number", "<i>Lēgissēmus</i> is “we had read”. “I” ends in <b>-m</b>: <i>lēgissem</i>."],
       ["litterīs", 1, "abl. pl.", "asked", "<i>Litterīs</i> is “by the letter”. I read the letter: <i>litterās</i>."]],
      ["order", "<i>Cum</i> opens its clause, and the clause stays whole: <i>cum litterās lēgissem</i>."],
      "Romans usually put the clause of <i>cum</i> first: <i>Cum litterās lēgissem, rīsī.</i>",
      [{ say: "First the reading, then the laugh: the verb needs an earlier time.", eliminates: "tense" },
       { say: "The verb of the clause must say “I”." }],
      "The perfect infinitive and an ending: <i>lēgisse</i> with <b>-m</b> is <i>lēgissem</i>, “I had read” beside a past verb."),

    q(10, "Since the water is good, we drink.", null, [
      w("Cum", null, "cum", CUM_G, "since", "conjunction", { cl: true }),
      w("aqua", "nom", "aqua", "water", "the water", "nom. sg.", { cl: true }),
      w("bona", "nom", "bonus", "good, kind", "good", "nom. sg.", { cl: true }),
      w("sit", "verb", "sum", "be", "is", "3rd sg. pres. subjunctive", { cl: true, after: "," }),
      w("bibimus", "verb", "bibō", "drink", "we drink", "1st pl. pres.", { after: "." })],
      [["est", 3, "3rd sg. pres.", "mood", "<i>Est</i> is an indicative. <i>Cum</i> with an indicative is “when”. A reason has <i>sit</i>."],
       ["esset", 3, "3rd sg. impf. subjunctive", "tense", "<i>Esset</i> stands beside a past verb. Beside the present <i>bibimus</i>: <i>sit</i>."],
       ["bonum", 2, "nom. sg.", "gender", "<i>Bonum</i> is neuter here. <i>Aqua</i> is feminine, so <i>bona</i>."]],
      ["order", "<i>Cum</i> opens its clause, and the clause stays whole: <i>cum aqua bona sit</i>."],
      "Romans usually put the clause of <i>cum</i> first: <i>Cum aqua bona sit, bibimus.</i>",
      [{ say: "“Since” tells a reason. Which mood does the verb have then?", eliminates: "mood" },
       { say: "The main verb is a present. The subjunctive must fit it." }],
      "“Since” is <i>cum</i> with a subjunctive. The main verb is a present, so the present subjunctive: <i>sit</i>."),

    q(11, "Although I am afraid, still I do not flee.", null, [
      w("Cum", null, "cum", CUM_G, "although", "conjunction", { cl: true }),
      w("timeam", "verb", "timeō", "fear, be afraid (of)", "I am afraid", "1st sg. pres. subjunctive", { cl: true, after: "," }),
      w("tamen", null, "tamen", "nevertheless, still", "still", "adverb"),
      w("nōn", null, "nōn", "not", "not", "adverb"),
      w("fugiō", "verb", "fugiō", "flee, hurry away", "I flee", "1st sg. pres.", { after: "." })],
      [["timeō", 1, "1st sg. pres.", "mood", "<i>Timeō</i> is an indicative. “Although” needs the subjunctive: <i>timeam</i>."],
       ["timērem", 1, "1st sg. impf. subjunctive", "tense", "<i>Timērem</i> stands beside a past verb. Beside the present <i>fugiō</i>: <i>timeam</i>."],
       ["tum", 2, "adverb", "lookalike", "<i>Tum</i> is “then, at that time”. “Still” is <i>tamen</i>.", "tum"]],
      ["order", "<i>Cum</i> opens its clause, and <i>nōn</i> stands right before its verb: <i>nōn fugiō</i>."],
      "Romans usually put <i>tamen</i> right after the clause: <i>Cum timeam, tamen nōn fugiō.</i>",
      [{ say: "“Although” is <i>cum</i>. Which mood does the verb of its clause have?", eliminates: "mood" },
       { say: "“Still” points back to the fear: I stay in spite of it." }],
      "<i>Cum</i> with a subjunctive, and <i>tamen</i> in the main clause: together they say “although … still”."),

    q(12, "Although we had made a mistake, still we laughed.", null, [
      w("Cum", null, "cum", CUM_G, "although", "conjunction", { cl: true }),
      w("errāvissēmus", "verb", "errō", "wander; make a mistake", "we had made a mistake", "1st pl. plup. subjunctive", { cl: true, after: "," }),
      w("tamen", null, "tamen", "nevertheless, still", "still", "adverb"),
      w("rīsimus", "verb", "rīdeō", "laugh, laugh at", "we laughed", "1st pl. perf.", { after: "." })],
      [["errāverāmus", 1, "1st pl. plup.", "mood", "<i>Errāverāmus</i> is an indicative. “Although” needs the subjunctive: <i>errāvissēmus</i>."],
       ["errāvissem", 1, "1st sg. plup. subjunctive", "number", "<i>Errāvissem</i> is “I had made a mistake”. “We” ends in <b>-mus</b>: <i>errāvissēmus</i>."],
       ["rīdēmus", 3, "1st pl. pres.", "tense", "<i>Rīdēmus</i> is “we laugh”. “Laughed” is the perfect: <i>rīsimus</i>."]],
      ["order", "<i>Cum</i> opens its clause, and <i>tamen</i> stands in the main clause, beside <i>rīsimus</i>."],
      "Romans usually put <i>tamen</i> right after the clause: <i>Cum errāvissēmus, tamen rīsimus.</i>",
      [{ say: "“Although” is <i>cum</i>. Is its verb an indicative or a subjunctive?", eliminates: "mood" },
       { say: "Who made the mistake, and who laughed? “We”, both times." }],
      "<i>Errāvisse</i> with <b>-mus</b> is <i>errāvissēmus</i>: the pluperfect subjunctive, earlier than the past <i>rīsimus</i>."),

    q(13, "Since the thieves feared the consul, they fled.", null, [
      w("Cum", null, "cum", CUM_G, "since", "conjunction", { cl: true }),
      w("fūrēs", "nom", "fūr", "thief", "the thieves", "nom. pl.", { cl: true }),
      w("cōnsulem", "acc", "cōnsul", "consul", "the consul", "acc. sg.", { cl: true }),
      w("timērent", "verb", "timeō", "fear, be afraid (of)", "(they) feared", "3rd pl. impf. subjunctive", { cl: true, after: "," }),
      w("fūgērunt", "verb", "fugiō", "flee, hurry away", "they fled", "3rd pl. perf.", { after: "." })],
      [["timēbant", 3, "3rd pl. impf.", "mood", "<i>Timēbant</i> is an indicative. A reason with <i>cum</i> has the subjunctive: <i>timērent</i>."],
       ["timeant", 3, "3rd pl. pres. subjunctive", "tense", "<i>Timeant</i> stands beside a present verb. Beside <i>fūgērunt</i>: <i>timērent</i>."],
       ["cōnsul", 2, "nom. sg.", "who-whom", "<i>Cōnsul</i> would be the one who fears. The thieves fear him: <i>cōnsulem</i>."]],
      ["order", "<i>Cum</i> opens its clause, and the clause stays whole: <i>cum fūrēs cōnsulem timērent</i>."],
      "Romans usually put the clause of <i>cum</i> first: <i>Cum fūrēs cōnsulem timērent, fūgērunt.</i>",
      [{ say: "“Since” tells a reason. Which mood does the verb have then?", eliminates: "mood" },
       { say: "Who fears whom? The one who is feared is the object." }],
      "The reason: <i>cum</i> with a subjunctive. Beside the past <i>fūgērunt</i> it is the imperfect, <i>timēre</i> with <b>-nt</b>."),

    q(14, "The daughter used to bring roses to her mother.", null, [
      w("Fīlia", "nom", "fīlia", "daughter", "the daughter", "nom. sg."),
      w("mātrī", "dat", "māter", "mother", "to her mother", "dat. sg."),
      w("rosās", "acc", "rosa", "rose", "roses", "acc. pl."),
      w("adferēbat", "verb", "adferō", "bring to", "used to bring", "3rd sg. impf.", { after: "." })],
      [["mātrem", 1, "acc. sg.", "asked", "<i>Mātrem</i> is an object. The roses are for her: <i>mātrī</i>, to her mother."],
       ["adfert", 3, "3rd sg. pres.", "tense", "<i>Adfert</i> is “brings”. “Used to” is the imperfect: <i>adferēbat</i>."],
       ["adferēbātur", 3, "3rd sg. impf. passive", "voice", "<i>Adferēbātur</i> is “used to be brought”. The daughter does it: <i>adferēbat</i>."]],
      null,
      "Romans usually put the verb last: <i>Fīlia mātrī rosās adferēbat.</i>",
      [{ say: "The verb is “bring to”. To whom? Which case tells that?", eliminates: "asked" },
       { say: "“Used to” has a sign of its own in Latin." }],
      "<i>Adferō</i> is <i>ad</i> and <i>ferō</i>, “bring to”. Its imperfect is regular: <i>ferēbat, adferēbat</i>."),

    q(15, "When you (sg.) went away, I was sleeping.", null, [
      w("Cum", null, "cum", CUM_G, "when", "conjunction", { cl: true }),
      w("discessistī", "verb", "discēdō", "go away, depart", "you (sg.) went away", "2nd sg. perf.", { cl: true, after: "," }),
      w("dormiēbam", "verb", "dormiō", "sleep", "I was sleeping", "1st sg. impf.", { after: "." })],
      [["discēdis", 1, "2nd sg. pres.", "tense", "<i>Discēdis</i> is “you (sg.) go away”. “Went” is the perfect: <i>discessistī</i>."],
       ["discessistis", 1, "2nd pl. perf.", "number", "<i>Discessistis</i> is said to more than one. To one: <i>discessistī</i>."],
       ["dormiēbat", 2, "3rd sg. impf.", "person", "<i>Dormiēbat</i> is “he / she / it was sleeping”. “I” ends in <b>-m</b>: <i>dormiēbam</i>."]],
      ["order", "<i>Cum</i> opens its clause, and the clause stays whole: <i>cum discessistī</i>."],
      "Romans usually put the clause of <i>cum</i> first: <i>Cum discessistī, dormiēbam.</i>",
      [{ say: "“Went away” is over and done. Which tense of the verb?", eliminates: "tense" },
       { say: "The verb of the clause must say “you (sg.)”." }],
      "The exact moment, “when you (sg.) went away”: <i>cum</i> with an indicative, here the perfect <i>discessistī</i>.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["31l"] = {
    chapter: 31, grade: 9,
    method: [
      { title: "Which word?", text: "When, since and although are all cum. For “although” tamen stands in the main clause." },
      { title: "Which mood?", text: "“Since” and “although” need a subjunctive. For the exact time, “when”, the indicative." },
      { title: "Which tense?", text: "Present verb: sit. Past verb: dormīrent for the same time, dormīvissent for earlier." }
    ],
    files: [{
      id: "c31-lat", n: 15, title: "Say It in Latin",
      blurb: "Read the English, build the Latin: “Although I am afraid …”.",
      briefing: [
        { mood: "wave", say: "Now the other way: a sentence in English, and Latin words to build it with. Some are traps." },
        { mood: "point", show: "recap", say: "My method: when, since, although: one word, <i>cum</i>. “Since” and “although” need a subjunctive after it." },
        { mood: "think", say: "Beside a present verb the present subjunctive: <i>cum timeam</i>. Beside a past one <i>timērem</i>, or <i>timuissem</i> for what was earlier." },
        { mood: "think", say: "And mind the strong verb: <i>fers, fert, fertis, fertur, fer, ferte</i>. No vowel before the ending." },
        { mood: "search", say: "Let’s build some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "when the boys were sleeping: cum puerī dormīrent." },
        { k: "verb", text: "since the water is good: cum aqua bona sit." },
        { k: "verb", text: "although I am afraid: cum timeam … tamen." },
        { k: "verb", text: "is carried: fertur. Bring (pl.)!: ferte!" }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
