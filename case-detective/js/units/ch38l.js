/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 38 (9th grade, Latin III), add-on "38l" (2.41).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["38l"] and has no other effect. The game loads it with the
 * files of chapter 38 (chapter 38's entry in js/courses.js names it in more) and adds its file after them.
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
 * A clause of characteristic: English says a plain fact ("there is no one who knows"), Latin a subjunctive ("sciat"). Every
 * word of the clause has cl: true: it stays whole, and quī, quae or quod stands first in it. The slip k "mood" is the
 * indicative of its verb. A clause about a known person or thing has an indicative, and its words have rel.
 *   the dative of reference   "in my eyes" is one word, mihi (f "dat. sg."); the slip k "asked" is another case of it
 *   the supine in -um         the aim after a verb of going (f "supine in -um"); k "infinitive" is the infinitive in its
 *                             place, k "asked" the other supine
 *   the supine in -ū          beside an adjective (f "supine in -ū")
 *
 * CD_MORE["38l"] = {
 *   chapter: 38, grade: 9,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c38-lat  Say It in Latin: read the English as in the homework and build the Latin from word tiles; three
 *              phrases (iter longum; domūs nostrae; cum amīcīs absentibus), then twelve sentences.
 *   ]
 * }
 *
 * Words: chapters 1 to 38 of the vocabulary file only. Every lemma is a headword of that file letter for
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
    var o = { id: "c38-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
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
    q(1, "a strong tree", "nom", [
      w("arbor", "nom", "arbor", "tree", "tree", "nom. sg."),
      w("fīrma", "nom", "fīrmus", "firm, strong; reliable", "strong", "nom. sg.", { of: 0 })],
      [["fīrmus", 1, "nom. sg.", "gender", "<i>Fīrmus</i> is masculine. <i>Arbor</i> is feminine: <i>fīrma</i>."],
       ["arborem", 0, "acc. sg.", "asked", "<i>Arborem</i> is an accusative. The nominative is short: <i>arbor</i>."],
       ["arborēs", 0, "nom. pl.", "noun-number", "<i>Arborēs</i> is several trees. One: <i>arbor</i>."]],
      null,
      "Romans often put <i>fīrmus</i> after its noun: <i>arbor fīrma</i>.",
      [{ say: "The nominative is asked. Which form stands in the word list?", eliminates: "asked" },
       { say: "<i>Labor</i> and <i>dolor</i> are masculine. Is <i>arbor</i>, too?" }],
      "<i>Arbor, arboris</i> ends as <i>labor</i> does, but it is feminine, as the names of trees are. So “strong” is <i>fīrma</i>."),

    q(2, "of the former dignity", "gen", [
      w("dignitātis", "gen", "dignitās", "merit, prestige, dignity", "of the dignity", "gen. sg."),
      w("prīstinae", "gen", "prīstinus", "ancient; former, previous", "former", "gen. sg.", { of: 0 })],
      [["dignitātī", 0, "dat. sg.", "asked", "<i>Dignitātī</i> is “to the dignity”. “Of” is a genitive: <i>dignitātis</i>."],
       ["prīstinī", 1, "gen. sg.", "gender", "<i>Prīstinī</i> is masculine or neuter. <i>Dignitās</i> is feminine: <i>prīstinae</i>."],
       ["dignitātum", 0, "gen. pl.", "noun-number", "<i>Dignitātum</i> is of several. One dignity: <i>dignitātis</i>."]],
      null,
      "Romans often put <i>prīstinus</i> after its noun: <i>dignitātis prīstinae</i>.",
      [{ say: "“Of” is a genitive. How does it end in the third declension?", eliminates: "asked" },
       { say: "Nouns in <b>-tās, -tātis</b> all have one gender. Which?" }],
      "<i>Dignitātis prīstinae</i>: one word is of the third declension, the other of the first. Each has its own ending, <b>-is</b> and <b>-ae</b>."),

    q(3, "on weak feet", "abl", [
      w("in", null, "in", "in, on", "on", "preposition"),
      w("pedibus", "abl", "pēs", "lower leg, foot", "feet", "abl. pl."),
      w("īnfīrmīs", "abl", "īnfīrmus", "not strong, weak, feeble", "weak", "abl. pl.", { of: 1 })],
      [["pedēs", 1, "acc. pl.", "asked", "<i>In pedēs</i> would tell to where. “Where” wants an ablative: <i>pedibus</i>."],
       ["pede", 1, "abl. sg.", "noun-number", "<i>Pede</i> is one foot. Several feet: <i>pedibus</i>."],
       ["īnfīrmōs", 2, "acc. pl.", "describes", "<i>Īnfīrmōs</i> does not agree here. Beside <i>pedibus</i> it is <i>īnfīrmīs</i>."]],
      ["order", "<i>In</i> stands first, <i>īnfīrmīs</i> beside its noun: <i>in pedibus īnfīrmīs</i>."],
      "Romans often put <i>īnfīrmus</i> after its noun: <i>in pedibus īnfīrmīs</i>.",
      [{ say: "“On” something, where it stands: which case is beside <i>in</i>?", eliminates: "asked" },
       { say: "<i>Pēs, pedis</i> is of the third declension. How does its ablative plural end?" }],
      "<i>Pedibus</i> ends in <b>-ibus</b> and <i>īnfīrmīs</i> in <b>-īs</b>: two declensions, but both words are ablative plural."),

    q(4, "I come to complain.", null, [
      w("Questum", "verb", "queror", "complain, lament", "to complain", "supine in -um"),
      w("veniō", "verb", "veniō", "come", "I come", "1st sg. pres.", { after: "." })],
      [["querī", 0, "deponent infinitive", "infinitive", "<i>Querī</i> is the infinitive. The aim after <i>veniō</i> is a supine: <i>questum</i>."],
       ["vēnī", 1, "1st sg. perf.", "tense", "<i>Vēnī</i> is “I came”. “I come” is <i>veniō</i>."],
       ["questū", 0, "supine in -ū", "asked", "<i>Questū</i> would stand beside an adjective. After <i>veniō</i>: <i>questum</i>."]],
      null,
      "Romans usually put the verb last: <i>Questum veniō</i>.",
      [{ say: "Look at the verb. “I come”: now, or over?", eliminates: "tense" },
       { say: "“To complain” tells why I come. Which form tells the aim after a verb of coming?" }],
      "After a verb of coming the supine in <b>-um</b> tells the aim. A deponent has one, too: <i>queror, questus sum</i>, <i>questum</i>."),

    q(5, "The stars are beautiful to see.", null, [
      w("Stēllae", "nom", "stēlla", "star, planet", "the stars", "nom. pl."),
      w("pulchrae", "nom", "pulcher", "beautiful, handsome", "beautiful", "nom. pl."),
      w("vīsū", "verb", "videō", "see", "to see", "supine in -ū"),
      w("sunt", "verb", "sum", "be", "(they) are", "3rd pl. pres.", { after: "." })],
      [["vīsum", 2, "supine in -um", "asked", "<i>Vīsum</i> goes with a verb of going. Beside an adjective: <i>vīsū</i>."],
       ["erant", 3, "3rd pl. impf.", "tense", "<i>Erant</i> is “were”. “Are” is <i>sunt</i>."],
       ["pulchra", 1, "nom. sg.", "describes", "<i>Pulchra</i> is one. <i>Stēllae</i> are several: <i>pulchrae</i>."]],
      null,
      "Romans usually put the verb last: <i>Stēllae pulchrae vīsū sunt</i>.",
      [{ say: "Look at the verb. “Are”: now, or before?", eliminates: "tense" },
       { say: "“To see” stands beside “beautiful”. Which supine goes with an adjective?" }],
      "Beside an adjective the supine ends in <b>-ū</b>: <i>pulchrae vīsū</i>, “beautiful to see”. It never changes with the noun."),

    q(6, "In my eyes this work is amazing.", null, [
      w("Hoc", "nom", "hic", "this; he, she, it", "this", "nom. sg.", { of: 1 }),
      w("opus", "nom", "opus", "a work, task; deed", "work", "nom. sg."),
      w("mihi", "dat", "ego", "I", "in my eyes", "dat. sg."),
      w("mīrābile", "nom", "mīrābilis", "amazing, wondrous, remarkable", "amazing", "nom. sg."),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres.", { after: "." })],
      [["mē", 2, "acc. sg.", "asked", "<i>Mē</i> is an object. “In my eyes” is a dative: <i>mihi</i>."],
       ["mīrābilis", 3, "nom. sg.", "gender", "<i>Mīrābilis</i> is masculine or feminine. <i>Opus</i> is neuter: <i>mīrābile</i>."],
       ["erat", 4, "3rd sg. impf.", "tense", "<i>Erat</i> is “was”. “Is” is <i>est</i>."]],
      ["describes", "<i>Hoc</i> stands beside its noun: <i>hoc opus</i>."],
      "Romans usually put the verb last: <i>Hoc opus mihi mīrābile est</i>.",
      [{ say: "Look at the verb. “Is”: now, or before?", eliminates: "tense" },
       { say: "“In my eyes” is one short word in Latin. Which case says for whom it is so?" }],
      "Take <i>mihi</i> away, and a whole statement is left: <i>Hoc opus mīrābile est</i>. That is a dative of reference."),

    q(7, "There is no one who knows this song.", null, [
      w("Nēmō", "nom", "nēmō", "no one, nobody", "no one", "nom. sg."),
      w("est", "verb", "sum", "be", "there is", "3rd sg. pres."),
      w("quī", "nom", "quī", "who, which, that", "who", "nom. sg.", { cl: true }),
      w("hoc", "acc", "hic", "this; he, she, it", "this", "acc. sg.", { of: 4, cl: true }),
      w("carmen", "acc", "carmen", "song, poem", "song", "acc. sg.", { cl: true }),
      w("sciat", "verb", "sciō", "know", "knows", "3rd sg. pres. subjunctive", { cl: true, after: "." })],
      [["scit", 5, "3rd sg. pres.", "mood", "<i>Scit</i> tells of a known person. After <i>nēmō est quī</i>: <i>sciat</i>."],
       ["quem", 2, "acc. sg.", "who-whom", "<i>Quem</i> is “whom”. The one who knows is the subject: <i>quī</i>."],
       ["scīret", 5, "3rd sg. impf. subjunctive", "tense", "<i>Scīret</i> would follow <i>erat</i>. After <i>est</i> it is <i>sciat</i>."]],
      ["order", "<i>Quī</i> opens its clause, and <i>hoc</i> stands beside <i>carmen</i>."],
      "Romans usually put the clause after <i>nēmō est</i>: <i>Nēmō est quī hoc carmen sciat</i>.",
      [{ say: "Look at the verb of the clause, “knows”. Is a known person meant?", eliminates: "mood" },
       { say: "“Is” and “knows”: both are now. Which subjunctive goes with <i>est</i>?" }],
      "<i>Nēmō est quī</i> names no known person: the clause tells what kind, so <i>sciat</i> is a subjunctive."),

    q(8, "I used to help my brother gladly.", null, [
      w("Frātrem", "acc", "frāter", "brother", "brother", "acc. sg."),
      w("meum", "acc", "meus", "my", "my", "acc. sg.", { of: 0 }),
      w("libenter", null, "libenter", "with pleasure, gladly", "gladly", "adverb"),
      w("iuvābam", "verb", "iuvō", "to help, aid, assist; please", "I used to help", "1st sg. impf.", { after: "." })],
      [["iuvābō", 3, "1st sg. fut.", "tense", "<i>Iuvābō</i> is “I will help”. The sign <b>-bā-</b> tells of what used to be: <i>iuvābam</i>."],
       ["frātrī", 0, "dat. sg.", "asked", "<i>Frātrī</i> is a dative. <i>Iuvō</i> has an accusative: <i>frātrem</i>."],
       ["iuvābat", 3, "3rd sg. impf.", "person", "<i>Iuvābat</i> is “he / she / it used to help”. “I” has the ending <b>-m</b>: <i>iuvābam</i>."]],
      ["describes", "<i>Meum</i> stands beside its noun: <i>frātrem meum</i>."],
      "Romans usually put the verb last: <i>Frātrem meum libenter iuvābam</i>.",
      [{ say: "Look at the verb. “Used to help”: before, or later?", eliminates: "tense" },
       { say: "Whom did I help? <i>Iuvō</i> is no verb like <i>noceō</i> or <i>pāreō</i>." }],
      "<i>Libenter</i> is an adverb: it never changes. It tells how I helped, so it stands near the verb."),

    q(9, "The planter used to come to see the trees.", null, [
      w("Sator", "nom", "sator", "sower, planter; begetter", "the planter", "nom. sg."),
      w("arborēs", "acc", "arbor", "tree", "the trees", "acc. pl."),
      w("vīsum", "verb", "videō", "see", "to see", "supine in -um"),
      w("veniēbat", "verb", "veniō", "come", "used to come", "3rd sg. impf.", { after: "." })],
      [["vidēre", 2, "infinitive", "infinitive", "<i>Vidēre</i> is the infinitive. The aim after <i>veniō</i> is a supine: <i>vīsum</i>."],
       ["venit", 3, "3rd sg. pres.", "tense", "<i>Venit</i> is “comes”. What used to be has the sign <b>-bā-</b>: <i>veniēbat</i>."],
       ["arborum", 1, "gen. pl.", "asked", "<i>Arborum</i> is “of the trees”. The object of <i>vīsum</i> is an accusative: <i>arborēs</i>."]],
      null,
      "Romans usually put the verb last: <i>Sator arborēs vīsum veniēbat</i>.",
      [{ say: "Look at the verb. “Used to come”: now, or in the past?", eliminates: "tense" },
       { say: "“To see” tells why the planter came. Which form tells the aim?" }],
      "The supine <i>vīsum</i> comes from a verb, so it has an object of its own: <i>arborēs</i>, “to see the trees”."),

    q(10, "I see the horse that you (sg.) sold.", null, [
      w("Videō", "verb", "videō", "see", "I see", "1st sg. pres."),
      w("equum", "acc", "equus", "horse", "the horse", "acc. sg."),
      w("quem", "acc", "quī", "who, which, that", "that", "acc. sg.", { rel: 1 }),
      w("vēndidistī", "verb", "vēndō", "sell", "you (sg.) sold", "2nd sg. perf.", { rel: 1, after: "." })],
      [["vēndis", 3, "2nd sg. pres.", "tense", "<i>Vēndis</i> is “you (sg.) sell”. “You (sg.) sold” is <i>vēndidistī</i>."],
       ["quī", 2, "nom. sg.", "who-whom", "<i>Quī</i> would be the subject, the one who sold. The horse is the object here: <i>quem</i>."],
       ["equōs", 1, "acc. pl.", "noun-number", "<i>Equōs</i> is several horses. One: <i>equum</i>."]],
      ["order", "<i>Quem</i> stands right after <i>equum</i>, and its verb belongs to it."],
      "Romans often put the clause of <i>quem</i> last: <i>Videō equum quem vēndidistī</i>.",
      [{ say: "Look at the verb of the clause. “Sold”: now, or over?", eliminates: "tense" },
       { say: "“That you (sg.) sold”: does the horse do it, or is it done to the horse?" }],
      "This horse is a known one, so the clause of <i>quem</i> tells a fact: <i>vēndidistī</i> is an indicative."),

    q(11, "The water was hindering our feet.", null, [
      w("Aqua", "nom", "aqua", "water", "the water", "nom. sg."),
      w("pedēs", "acc", "pēs", "lower leg, foot", "feet", "acc. pl."),
      w("nostrōs", "acc", "noster", "our, ours", "our", "acc. pl.", { of: 1 }),
      w("impediēbat", "verb", "impediō", "impede, hinder, prevent", "was hindering", "3rd sg. impf.", { after: "." })],
      [["impedit", 3, "3rd sg. pres.", "tense", "<i>Impedit</i> is “hinders”. The past has the sign <b>-ba-</b>: <i>impediēbat</i>."],
       ["pedem", 1, "acc. sg.", "noun-number", "<i>Pedem</i> is one foot. Several feet: <i>pedēs</i>."],
       ["nostrās", 2, "acc. pl.", "gender", "<i>Nostrās</i> is feminine. <i>Pēs</i> is masculine: <i>nostrōs</i>."]],
      ["describes", "<i>Nostrōs</i> stands beside its noun: <i>pedēs nostrōs</i>."],
      "Romans usually put the verb last: <i>Aqua pedēs nostrōs impediēbat</i>.",
      [{ say: "Look at the verb. “Was hindering”: now, or in the past?", eliminates: "tense" },
       { say: "<i>Pēs, pedis</i>: what is its gender? “Our” must agree." }],
      "<i>Impediēbat</i> hides <i>pēs</i>: it holds somebody by the feet. It has <b>-iē-</b>, as <i>audiēbat</i> has."),

    q(12, "In the boy’s eyes the mountain is lofty.", null, [
      w("Puerō", "dat", "puer", "boy", "in the boy’s eyes", "dat. sg."),
      w("mōns", "nom", "mōns", "mountain", "the mountain", "nom. sg."),
      w("sublīmis", "nom", "sublīmis", "elevated, lofty; heroic, noble", "lofty", "nom. sg."),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres.", { after: "." })],
      [["puerī", 0, "gen. sg.", "asked", "<i>Puerī</i> would be the owner: “the boy’s mountain”. “In the boy’s eyes” is a dative: <i>puerō</i>."],
       ["sublīme", 2, "nom. sg.", "gender", "<i>Sublīme</i> is neuter. <i>Mōns</i> is masculine: <i>sublīmis</i>."],
       ["erat", 3, "3rd sg. impf.", "tense", "<i>Erat</i> is “was”. “Is” is <i>est</i>."]],
      null,
      "Romans usually put the verb last: <i>Puerō mōns sublīmis est</i>.",
      [{ say: "Look at the verb. “Is”: now, or before?", eliminates: "tense" },
       { say: "“The boy’s” owns nothing here. Which case says for whom the statement is so?" }],
      "Does the boy own the mountain? No: it is lofty <b>for</b> him. So <i>puerō</i> is a dative, not the genitive <i>puerī</i>."),

    q(13, "There was no one who recognized you (sg.).", null, [
      w("Nēmō", "nom", "nēmō", "no one, nobody", "no one", "nom. sg."),
      w("erat", "verb", "sum", "be", "there was", "3rd sg. impf."),
      w("quī", "nom", "quī", "who, which, that", "who", "nom. sg.", { cl: true }),
      w("tē", "acc", "tū", "you", "you (sg.)", "acc. sg.", { cl: true }),
      w("recognōsceret", "verb", "recognōscō", "recognize, recollect", "recognized", "3rd sg. impf. subjunctive", { cl: true, after: "." })],
      [["recognōscēbat", 4, "3rd sg. impf.", "mood", "<i>Recognōscēbat</i> tells a fact. After <i>nēmō erat quī</i>: <i>recognōsceret</i>."],
       ["est", 1, "3rd sg. pres.", "tense", "<i>Est</i> is “there is”. “There was” is <i>erat</i>."],
       ["vōs", 3, "acc. pl.", "number", "<i>Vōs</i> is “you (pl.)”. “You (sg.)” is <i>tē</i>."]],
      ["order", "<i>Quī</i> opens its clause: <i>quī tē recognōsceret</i>."],
      "Romans usually put the clause last: <i>Nēmō erat quī tē recognōsceret</i>.",
      [{ say: "Look at the verb of the clause. Is a known person meant?", eliminates: "mood" },
       { say: "“There was”: now, or in the past? The subjunctive follows it." }],
      "After <i>erat</i> the clause has an imperfect subjunctive: the infinitive and an ending, <i>recognōscere</i>, <i>recognōsceret</i>."),

    q(14, "There are some who hang up gifts in the trees.", null, [
      w("Sunt", "verb", "sum", "be", "there are some", "3rd pl. pres."),
      w("quī", "nom", "quī", "who, which, that", "who", "nom. pl.", { cl: true }),
      w("dōna", "acc", "dōnum", "gift, present", "gifts", "acc. pl.", { cl: true }),
      w("in", null, "in", "in, on", "in", "preposition", { cl: true }),
      w("arboribus", "abl", "arbor", "tree", "the trees", "abl. pl.", { cl: true }),
      w("suspendant", "verb", "suspendō", "hang up, suspend; interrupt", "(they) hang up", "3rd pl. pres. subjunctive", { cl: true, after: "." })],
      [["suspendunt", 5, "3rd pl. pres.", "mood", "<i>Suspendunt</i> tells of known people. After <i>sunt quī</i>: <i>suspendant</i>."],
       ["arborēs", 4, "acc. pl.", "asked", "<i>In arborēs</i> is “into the trees”. “Where” wants an ablative: <i>arboribus</i>."],
       ["suspendat", 5, "3rd sg. pres. subjunctive", "number", "<i>Suspendat</i> is one person. After <i>sunt</i> there are several: <i>suspendant</i>."]],
      ["order", "<i>Quī</i> opens its clause, and <i>in</i> stands before <i>arboribus</i>."],
      "Romans begin with <i>sunt</i>: <i>Sunt quī dōna in arboribus suspendant</i>.",
      [{ say: "Look at the verb of the clause. Does it tell of people you know?", eliminates: "mood" },
       { say: "“In the trees”: where, or into where? That decides the case beside <i>in</i>." }],
      "<i>Sunt quī</i> is “there are some who”: nobody known is named, so the clause has a subjunctive, <i>suspendant</i>."),

    q(15, "There is no tree that does not please me.", null, [
      w("Nūlla", "nom", "nūllus", "not any, no", "no", "nom. sg.", { of: 1 }),
      w("arbor", "nom", "arbor", "tree", "tree", "nom. sg."),
      w("est", "verb", "sum", "be", "there is", "3rd sg. pres."),
      w("quae", "nom", "quī", "who, which, that", "that", "nom. sg.", { cl: true }),
      w("mihi", "dat", "ego", "I", "me", "dat. sg.", { cl: true }),
      w("nōn", null, "nōn", "not", "not", "adverb", { cl: true }),
      w("placeat", "verb", "placeō", "be pleasing to, please", "pleases", "3rd sg. pres. subjunctive", { cl: true, after: "." })],
      [["placet", 6, "3rd sg. pres.", "mood", "<i>Placet</i> tells of a known tree. After <i>nūlla arbor est quae</i>: <i>placeat</i>."],
       ["mē", 4, "acc. sg.", "asked", "<i>Mē</i> is an accusative. <i>Placeō</i> has a dative: <i>mihi</i>."],
       ["quī", 3, "nom. sg.", "gender", "<i>Quī</i> is masculine. It points back to <i>arbor</i>, a feminine: <i>quae</i>."]],
      ["order", "<i>Quae</i> opens its clause, and <i>nōn</i> stands right before <i>placeat</i>."],
      "Romans usually put the clause last: <i>Nūlla arbor est quae mihi nōn placeat</i>.",
      [{ say: "Look at the verb of the clause. Is a known tree meant?", eliminates: "mood" },
       { say: "Whom does it please? <i>Placeō</i> has its person in a case of its own." }],
      "Two noes make a yes: every tree pleases me. The clause names no known tree, so <i>placeat</i> is a subjunctive.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["38l"] = {
    chapter: 38, grade: 9,
    method: [
      { title: "Choose the mood", text: "“No one who”, “some who”: nobody known, so a subjunctive, sciat. A known person: a fact, scit." },
      { title: "Choose the dative", text: "“In my eyes” is one word, mihi. The case says for whom the whole statement is so." },
      { title: "Choose the supine", text: "The aim after a verb of going is vīsum. Beside an adjective such as facilis stands vīsū." }
    ],
    files: [{
      id: "c38-lat", n: 15, title: "Say It in Latin",
      blurb: "Read the English, build the Latin: “I come to complain”.",
      briefing: [
        { mood: "wave", say: "Now the other way: a sentence in English, and Latin words to build it with. Some are traps." },
        { mood: "point", show: "recap", say: "My method: where English says “who”, I ask whether a known person is meant. That decides the mood." },
        { mood: "think", say: "“There is no one who knows” is <i>nēmō est quī sciat</i>. English says “knows” either way; Latin does not." },
        { mood: "think", say: "“To see” is <i>vīsum</i> after a verb of going and <i>vīsū</i> beside an adjective. In good prose neither is an infinitive." },
        { mood: "search", say: "Let’s build some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "no one who knows: nēmō quī sciat." },
        { k: "dat", text: "in my eyes: mihi." },
        { k: "acc", text: "I come to see: vīsum veniō." },
        { k: "abl", text: "beautiful to see: pulcher vīsū." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
