/*
 * Case Detective: chapter 30 of Wheelock's Latin (7th edition), the third chapter of 9th grade (Latin III).  (2.33)
 * Perfect and Pluperfect Subjunctive; Indirect Questions; Sequence of Tenses.
 *
 * Thirteen case files, fourteen questions each:
 *     c30-perfect     1  the perfect subjunctive: the perfect stem with -erim (laudāverim, ēgerim)
 *     c30-pluperfect  2  the pluperfect subjunctive: the perfect infinitive with an ending (laudāvissem, ēgissem)
 *     c30-passive     3  the passive of both: the participle with sim and with essem (laudātus sim, laudātus essem)
 *     c30-four        4  the four tenses of the subjunctive, and the forms that look like them
 *     c30-asks        5  the indirect question: a question word, a subjunctive, a verb of asking or knowing
 *     c30-says        6  its English, a plain statement: "He asks what you are doing"
 *     c30-sequence    7  the sequence of tenses: primary and historical
 *     c30-before      8  at the same time or before: faciat and fēcerit, faceret and fēcisset
 *     c30-after       9  the time after: factūrus sit, factūrus esset
 *     c30-whether    10  the question words: quis, quid, cūr, ubi, unde, quantus, utrum … an
 *     c30-which      11  which clause? an indirect question, an indirect statement, a purpose, a result
 *     c30-words      12  the chapter's words
 *     c30-final      13  everything together
 *
 * The perfect subjunctive, by the book's recipe: the perfect stem (the third principal part less -ī) with -erim,
 * -erīs, -erit, -erīmus, -erītis, -erint. The pluperfect subjunctive: the perfect active infinitive (the stem with
 * -isse) with the personal endings, its e long except before -m, -t and -nt (laudāvissem, laudāvissēs). The passive
 * of both: the perfect passive participle, which agrees with the subject, with sim … sint and with essem … essent.
 * Sum and possum by the same recipes: fuerim, fuissem; potuerim, potuissem. They are the Notebook's charts of the
 * chapter. The perfect subjunctive looks like the future perfect indicative but for -erim and the long ī of -erīs,
 * -erīmus, -erītis.
 *
 * An indirect question reports a question: a verb of asking, saying, knowing or seeing, then a question word (quis,
 * quid, cūr, ubi, unde, quandō, quam, quantus, quot, uter, utrum … an, -ne) and a subjunctive. English states it
 * plainly: Rogat quid faciās, "He asks what you are doing".
 *
 * The sequence of tenses: after a present or a future main verb (primary sequence) the present subjunctive tells
 * what happens at the same time, the perfect what happened before; after a past main verb (historical sequence;
 * the Notebook's chart calls it secondary, the book's other name) the imperfect tells the same time, the pluperfect
 * the time before. The time after is the future participle with sim or with essem (factūrus sit, factūrus esset).
 * A purpose and a result keep the rule of chapter 29: present after primary, imperfect after historical.
 *
 * Never here: a perfect main verb with a primary sequence ("has asked"), a historical present, a perfect subjunctive
 * in a result after a past verb (the book names these three as exceptions), a cum clause (31), a deponent verb (34),
 * ferō, volō, eō, fīō, the passive of faciō or of videō (videor, "seem"), num and nōnne (40).
 *
 * The cards: a form card (Latin); a card that names a form ps, is, pfs (perfect subjunctive), pls (pluperfect
 * subjunctive), pi, ii, fi, pf, fpi (future perfect indicative), ppi (pluperfect indicative), im, in or pfn (perfect
 * infinitive); a person card 1s to 3p; a use card purp, res, iq, juss or fact; cards in plain words with keys of
 * their own.
 * Tags: "subjunctive" and "passive subjunctive" (any of the four tenses, and the future participle with sim or essem),
 * "imperative", "passive", "perfect passive", "infinitive", "subject" (the subject of a passive verb), "describes X",
 * "after X". Words carry case keys only (nom … voc, verb): the unit has no jobs.
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* lemma (the headword of the vocabulary file) -> a short meaning; it never gives the job away. The older words
     say what the units of chapters 9 to 27 say. */
  var LEX = {
    "honor": "honor, esteem", "fūr": "thief", "cēterī": "the rest, the others", "quantus": "how large, how great, how much",
    "rīdiculus": "laughable, ridiculous", "vīvus": "alive, living", "fūrtīvus": "secret, furtive",
    "fātum": "fate", "ingenium": "nature, innate talent", "moenia": "walls of a city", "nāta": "daughter",
    "ōsculum": "kiss", "sīdus": "constellation, star", "dignus": "worthy, worthy of", "dūrus": "hard, harsh",
    "tantus": "so large, so great",
    "arma": "arms", "cursus": "running, race; course", "lūna": "moon", "occāsiō": "occasion, opportunity",
    "parēns": "parent", "stēlla": "star, planet", "vesper": "evening; evening star", "mortuus": "dead",
    "prīnceps": "leader, emperor; chief", "ūniversus": "entire, whole, all together",
    "dēlectātiō": "delight, pleasure", "nepōs": "grandson", "sōl": "sun", "maiōrēs": "ancestors", "superī": "the gods",
    "dīligēns": "diligent, careful", "dissimilis": "unlike, different", "gracilis": "slender, thin",
    "humilis": "lowly, humble", "similis": "like, similar", "ūtilis": "useful",
    "facilis": "easy", "difficilis": "difficult", "līber": "free", "pulcher": "beautiful", "miser": "miserable",
    "ācer": "keen, fierce", "celer": "swift", "asper": "rough, harsh", "malus": "bad",
    "tempestās": "storm", "homō": "human being, man", "locus": "place", "deus": "god",
    "sententia": "opinion, thought",
    "cēna": "dinner", "forum": "marketplace, forum", "lēx": "law", "līmen": "threshold", "lūx": "light", "prīmā lūce": "at dawn, at daybreak",
    "mēnsa": "table", "nox": "night", "somnus": "sleep",
    "pudīcus": "modest", "superbus": "proud, arrogant", "trīstis": "sad; grim", "turpis": "ugly; shameful",
    "urbānus": "of the city; elegant", "praeclārus": "especially famous",
    "acerbus": "harsh, bitter", "aequus": "level, calm, just", "antīquus": "ancient", "avārus": "greedy",
    "beātus": "happy", "brevis": "short, brief", "cārus": "dear", "certus": "sure, certain",
    "clārus": "clear, bright; famous", "doctus": "learned, skilled", "dulcis": "sweet", "fēlīx": "lucky, happy",
    "ferōx": "fierce, savage", "fidēlis": "faithful, loyal", "fortis": "brave", "fortūnātus": "lucky, fortunate",
    "gravis": "heavy; serious", "hūmānus": "human; kind", "incertus": "uncertain", "iūcundus": "pleasant",
    "levis": "light", "longus": "long", "plēnus": "full", "potēns": "powerful", "sānus": "healthy, sound",
    "sapiēns": "wise", "stultus": "foolish", "vērus": "true",
    "bonus": "good", "magnus": "large, great", "meus": "my", "tuus": "your (sg.)", "noster": "our",
    "multus": "much, many", "novus": "new, strange", "omnis": "every, all", "parvus": "small",
    "ager": "field", "agricola": "farmer", "amīcitia": "friendship", "amīcus": "friend", "animal": "animal",
    "annus": "year", "aqua": "water", "ars": "art, skill", "auctor": "author", "bellum": "war",
    "Caesar": "Caesar", "caelum": "sky, heaven", "carmen": "song, poem", "casa": "cottage, house",
    "Cicerō": "Cicero", "cīvis": "citizen", "cōnsilium": "plan", "cōnsul": "consul", "cūra": "care",
    "diēs": "day", "discipula": "student, pupil", "discipulus": "student", "dīvitiae": "riches, wealth",
    "dōnum": "gift", "dux": "leader", "equus": "horse", "fābula": "story", "fāma": "fame, reputation",
    "familia": "household, family", "fēmina": "woman", "fenestra": "window", "fidēs": "trust, loyalty, promise",
    "fīlia": "daughter", "fīlius": "son", "flūmen": "river", "frāter": "brother", "glōria": "fame, glory",
    "hōra": "hour", "ignis": "fire", "imperātor": "general, commander", "īnsula": "island", "iūdex": "judge",
    "labor": "labor, work, toil", "liber": "book", "lībertās": "liberty, freedom", "lingua": "tongue, language",
    "littera": "letter", "lūdus": "game", "magister": "teacher", "magistra": "teacher", "manus": "hand",
    "mare": "sea", "māter": "mother", "medicus": "doctor", "memoria": "memory", "mīles": "soldier",
    "mōns": "mountain", "nauta": "sailor", "nāvis": "ship", "nēmō": "no one", "nihil": "nothing",
    "nōmen": "name", "oculus": "eye", "officium": "duty, service", "ōrātor": "speaker", "pater": "father",
    "patria": "country, fatherland", "pāx": "peace", "pecūnia": "money", "perīculum": "danger, risk",
    "poēta": "poet", "populus": "the people, a people", "porta": "gate, entrance", "puella": "girl",
    "puer": "boy", "rēgīna": "queen", "rēs": "thing, matter, affair", "rēx": "king", "Rōma": "Rome",
    "rosa": "rose", "sapientia": "wisdom", "senātus": "senate", "senex": "old man", "servus": "slave",
    "signum": "sign, signal", "soror": "sister", "spēs": "hope", "studium": "eagerness, zeal",
    "tempus": "time", "terra": "earth, land", "turba": "crowd", "urbs": "city", "verbum": "word",
    "vēritās": "truth", "via": "road, way", "vir": "man", "virtūs": "courage, virtue", "vīta": "life",
    "ego": "I", "tū": "you (sg.)", "nōs": "we", "vōs": "you (pl.)", "hic": "this", "ille": "that",
    "is": "this, that; he, she, it", "ipse": "himself, herself, itself; the very",
    "suī": "himself, herself, itself, themselves", "suus": "his own, her own, its own, their own",
    "quīdam": "a certain one; a certain", "aliquis": "someone, something", "quisque": "each one",
    "īdem": "the same", "prīmus": "first", "ūnus": "one", "factum": "deed, act"
  };

  /* ------------------------------------------------------------------ words */
  function ext(o, extra) { if (extra) { for (var k in extra) { o[k] = extra[k]; } } return o; }
  /** a noun or an adjective in its case */
  function n(form, role, lemma, extra) { return ext({ w: form, r: role, lemma: lemma, g: LEX[lemma] }, extra); }
  /** a pronoun in its case, with the English of this form */
  function pr(form, role, lemma, gloss, extra) { return ext({ w: form, r: role, lemma: lemma, g: gloss }, extra); }
  /** a verb form with the English of this form in this sentence */
  function v(form, lemma, gloss, extra) { return ext({ w: form, r: "verb", lemma: lemma, g: gloss }, extra); }
  /** a passive verb form of the indicative: its label says so */
  function pv(form, lemma, gloss) { return v(form, lemma, gloss, { tag: "passive" }); }
  /** an infinitive of one word: its English is “to …” */
  function inf(form, lemma, gloss) { return v(form, lemma, gloss, { tag: "infinitive" }); }
  /** a subjunctive, present or imperfect: its English is the jussive's “let … learn”, the purpose clause's “may
      learn” or “might learn”, the result clause's plain “learns” or “learned” */
  function sv(form, lemma, gloss) { return v(form, lemma, gloss, { tag: "subjunctive" }); }
  /** a passive subjunctive, present or imperfect */
  function spv(form, lemma, gloss) { return v(form, lemma, gloss, { tag: "passive subjunctive" }); }
  /** (2.31) an imperative */
  function iv(form, lemma, gloss) { return v(form, lemma, gloss, { tag: "imperative" }); }
  /** (2.31) the highlighted verb of a question on its mood, its use or its English: a tap on a word shows its
      meaning, so its gloss is the plain verb's and its label waits for the answer */
  function vq(form, lemma, plain, tag) { return tag ? v(form, lemma, plain, { tag: tag }) : v(form, lemma, plain); }
  /** a little word with no job of its own: a preposition, an adverb, nōn */
  function x(form, lemma, gloss) { return { w: form, r: null, lemma: lemma, g: gloss }; }
  /** ut with a subjunctive: the purpose */
  function UT(form) { return x(form || "ut", "ut", "so that, to"); }
  /** (2.32) ut with a subjunctive after a sign word: the result */
  function UTR(form) { return x(form || "ut", "ut", "that"); }
  /** (2.31) ut with an indicative */
  function UTAS(form) { return x(form || "Ut", "ut", "as, when"); }
  /** (2.31) the highlighted ut of a question on what ut means: its gloss names both, so that a tap on it does not
      hand over the answer */
  function UTQ(form) { return x(form || "ut", "ut", "so that, to; that; as, when"); }
  /** (2.31) nē beside a jussive (“not”) and in a purpose clause (“so that … not”) */
  function NE(form) { return x(form || "Nē", "nē", "not"); }
  function NEP(form) { return x(form || "nē", "nē", "so that … not"); }
  /** (2.31) the highlighted nē of a question on what nē means */
  function NEQ(form) { return x(form || "nē", "nē", "not; so that … not"); }
  function AB(form) { return x(form, "ā / ab", "from, away from; by"); }
  function EX(form) { return x(form, "ex", "out of, from"); }   /* the vocabulary file's "ex (or) ē": lemma "ex" */
  function CUM(form) { return x(form || "cum", "cum", "with"); }
  function IN(form, gloss) { return x(form || "in", "in", gloss || "in, on; into"); }
  function AD(form) { return x(form || "ad", "ad", "to, toward"); }
  function NON(form) { return x(form || "nōn", "nōn", "not"); }
  function ET(form) { return x(form || "et", "et", "and"); }
  function NUNC(form) { return x(form || "nunc", "nunc", "now"); }
  function BENE(form) { return x(form || "bene", "bene", "well"); }
  /* (2.32) the sign words of a result; tantus is an adjective and agrees with its noun */
  function TAM(form) { return x(form || "tam", "tam", "so"); }
  function ITA(form) { return x(form || "ita", "ita", "so, thus"); }
  function SIC(form) { return x(form || "sīc", "sīc", "so, thus"); }
  /** (2.32) nē … quidem, around the word it stresses */
  function NEQ1(form) { return x(form || "Nē", "nē", "not … even"); }
  function QUIDEM(form) { return x(form || "quidem", "quidem", "indeed; not … even"); }
  /* (2.33) the words that open an indirect question. Quis and quid, quantus and uter have cases and stand as words
     with a case (pr, n); the others are little words */
  function CUR(form) { return x(form || "cūr", "cūr", "why"); }
  function UBI(form) { return x(form || "ubi", "ubi", "where"); }
  function UNDE(form) { return x(form || "unde", "unde", "from where"); }
  function QUANDO(form) { return x(form || "quandō", "quandō", "when"); }
  function QUAM(form) { return x(form || "quam", "quam", "how"); }
  function QUOT(form) { return x(form || "quot", "quot", "how many"); }
  function UTRUM(form) { return x(form || "utrum", "utrum...an", "whether"); }
  function AN(form) { return x(form || "an", "utrum...an", "or"); }
  /** (2.33) a perfect passive of the indicative, one token of two words (laudātus est) */
  function ppv(form, lemma, gloss) { return v(form, lemma, gloss, { tag: "perfect passive" }); }
  /** (2.33) a relative pronoun: its label names the word it points back to (js/units/ch17.js's REL) */
  function REL(form, role, gloss, antecedent) { return { w: form, r: role, lemma: "quī", g: gloss, tag: "points back to " + antecedent }; }
  /** the subject of a passive verb: it gets the action, so its label does not say “who does it” */
  function S(word) { word.tag = "subject"; return word; }
  /** an adjective: its label names the noun it goes with */
  function A(word, noun) { word.tag = "describes " + noun; return word; }
  /** a noun after its preposition */
  function AFTER(word, prep) { word.tag = "after " + prep; return word; }
  /** mark the highlighted target word */
  function T(word) { word.t = true; return word; }
  /** punctuation printed right after the word */
  function P(word, punct) { word.after = punct; return word; }

  /* ---------------------------------------------------------------- options */
  function pick(set, keys) { return keys.map(function (k) { return set[k].sub ? { k: k, label: set[k].label, sub: set[k].sub } : { k: k, label: set[k].label }; }); }
  /* the three moods, and the infinitive, which names the action and has no person */
  var MOOD = {
    ind: { label: "Indicative", sub: "a fact or a question" },
    imp: { label: "Imperative", sub: "an order: do it!" },
    subj: { label: "Subjunctive", sub: "wished or aimed at" },
    inf: { label: "Infinitive", sub: "to …: no person" }
  };
  function moods() { return pick(MOOD, ["ind", "imp", "subj", "inf"]); }
  /* a form by its name; the voice is not asked */
  var TM = {
    ps: { label: "Present subjunctive" },
    is: { label: "Imperfect subjunctive" },
    pi: { label: "Present indicative" },
    fi: { label: "Future indicative" },
    ii: { label: "Imperfect indicative" },
    pf: { label: "Perfect indicative" },
    im: { label: "Imperative" },
    "in": { label: "Infinitive" },
    pfs: { label: "Perfect subjunctive" },
    pls: { label: "Pluperfect subjunctive" },
    fpi: { label: "Future perfect indicative" },
    ppi: { label: "Pluperfect indicative" },
    pfn: { label: "Perfect infinitive" }
  };
  function tms(keys) { return pick(TM, keys); }
  /* who does it, or to whom it is done */
  var WHO = {
    "1s": { label: "I" }, "2s": { label: "you (sg.)" }, "3s": { label: "he / she / it" },
    "1p": { label: "we" }, "2p": { label: "you (pl.)" }, "3p": { label: "they" }
  };
  function persons(keys) { return pick(WHO, keys); }
  /* how a verb is used in its sentence */
  var USE = {
    purp: { label: "Purpose", sub: "aimed at: to, so that" },
    res: { label: "Result", sub: "it came about: so … that" },
    juss: { label: "Jussive", sub: "let …: the main verb" },
    fact: { label: "A fact", sub: "no subjunctive" },
    iq: { label: "Indirect question", sub: "asked about: what, who, why" }
  };
  function uses() { return pick(USE, ["purp", "res", "juss", "fact"]); }
  /* (2.33) the uses of a subjunctive in a clause, with the indirect question */
  function uses30() { return pick(USE, ["purp", "res", "iq", "fact"]); }
  /* what ut means */
  var UTS = {
    purp: { label: "so that, to", sub: "a purpose" },
    res: { label: "that", sub: "a result, after “so”" },
    as: { label: "as, when", sub: "with an indicative" },
    than: { label: "than", sub: "that is quam" }
  };
  function uts() { return pick(UTS, ["purp", "res", "as", "than"]); }
  function forms(list) { return list.map(function (f) { return { k: f, label: f, latin: true }; }); }
  /* cards in plain words, each with its key: [key, label] (js/units/ch14.js's meanings()) */
  function meanings(list) { return list.map(function (p) { return { k: p[0], label: p[1] }; }); }
  var CASE_PROMPT = "What case is the highlighted word?";
  var GAP_PROMPT = " Which form fills the gap?";
  var WORD_PROMPT = " Which word fills the gap?";
  var MOOD_PROMPT = "What mood is the highlighted verb?";
  var USE_PROMPT = "How is the highlighted verb used?";
  var VERB_PROMPT = "Which English fits the highlighted verb?";
  var UT_PROMPT = "What does <i>ut</i> mean in this sentence?";
  var ISIMPF = "Which of these is an imperfect subjunctive?";
  var ISPRES = "Which of these is a present subjunctive?";
  /** a form's mood */
  function MOODOF(form) { return "Which mood is <i>" + form + "</i>?"; }
  /** the infinitive that an imperfect subjunctive is built on */
  function INSIDE(form) { return "Which infinitive is inside <i>" + form + "</i>?"; }
  /** a present subjunctive turned into the imperfect of the same person */
  function IMPFOF(form) { return "<i>" + form + "</i> is a present subjunctive. Which is the imperfect subjunctive?"; }
  /** an imperfect subjunctive built from the first two parts of an entry, for a person; BUILDP in the passive */
  function BUILD(entry, who) { return "<i>" + entry + "</i>: its imperfect subjunctive for “" + who + "”?"; }
  function BUILDP(entry, who) { return "<i>" + entry + "</i>: its imperfect subjunctive passive for “" + who + "”?"; }
  /** an imperfect subjunctive turned back into the present of the same person */
  function PRESOF(form) { return "<i>" + form + "</i> is an imperfect subjunctive. Which is the present subjunctive?"; }
  /** an active imperfect subjunctive turned into the passive of the same person */
  function PASSOF(form) { return "<i>" + form + "</i> is active. Which is its passive?"; }
  /** the present subjunctive of sum or possum for a person */
  function BUILDS(entry, who) { return "<i>" + entry + "</i>: its present subjunctive for “" + who + "”?"; }
  /** a form named by mood and tense */
  function WHATIS(form) { return "Which mood and tense is <i>" + form + "</i>?"; }
  /** the person of a form */
  function WHOIS(form) { return "Who is the subject of <i>" + form + "</i>?"; }
  /** a Latin sentence or phrase put into English */
  function SAYS(phrase) { return "What does <i>" + phrase + "</i> say?"; }
  /** a word's meaning, asked of the word as the word list gives it (the form the shared checker counts as a word question) */
  function MEANS(word) { return "What does <i>" + word + "</i> mean?"; }
  /** an English sentence put into Latin */
  function LATIN(en) { return "Which is Latin for “" + en + "”?"; }

  /* (2.33) chapter 30's prompts */
  var ISPERF = "Which of these is a perfect subjunctive?";
  var ISPLUP = "Which of these is a pluperfect subjunctive?";
  var QWORD_PROMPT = " Which question word fills the gap?";
  /** the principal part or the infinitive that a form is built on */
  function BUILTON(form) { return "What is <i>" + form + "</i> built on?"; }
  /** a perfect or pluperfect subjunctive built from an entry's parts, for a person */
  function BUILDPF(entry, who) { return "<i>" + entry + "</i>: its perfect subjunctive for “" + who + "”?"; }
  function BUILDPL(entry, who) { return "<i>" + entry + "</i>: its pluperfect subjunctive for “" + who + "”?"; }
  /** a form turned into another tense of the subjunctive, the person kept */
  function PERFOF(form) { return "<i>" + form + "</i> is a present subjunctive. Which is the perfect subjunctive?"; }
  function PLUPOF(form) { return "<i>" + form + "</i> is an imperfect subjunctive. Which is the pluperfect subjunctive?"; }
  /** an active form turned into the passive of the same tense and person */
  function PASSIVEOF(form) { return "<i>" + form + "</i> is active. Which is its passive?"; }

  /* ------------------------------------------------------------------ files */
  var FILES = [
    /* ============================ FILE 1 ============================ */
    {
      id: "c30-perfect", n: 1, title: "A New Tense: -erim", notebook: "c30-perf-active-1",
      blurb: "Laudāverim, ēgerim: the perfect subjunctive.",
      briefing: [
        { mood: "wave",
          say: "The subjunctive has a <b>perfect</b> tense. Take the third part, <i>laudāvī</i>, drop <b>-ī</b>, and add <b>-erim</b>: <i>laudāverim</i>." },
        { mood: "point", show: "recap",
          say: "The endings are <b>-erim</b>, <b>-erīs</b>, <b>-erit</b>, <b>-erīmus</b>, <b>-erītis</b>, <b>-erint</b>. Every verb takes them, in every conjugation." },
        { mood: "think",
          say: "It looks like the future perfect, <i>laudāverō</i>, <i>laudāveris</i>. Watch for <b>-erim</b> and the long <b>ī</b> of <i>laudāverīs</i>, <i>laudāverīmus</i>." },
        { mood: "search", point: "notebook",
          say: "<i>Laudāverit</i> and <i>laudāverint</i> are the same in both tenses: the sentence tells which. The chart is in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "laudāvī: laudāv- + -erim, laudāverim" },
          { k: "verb", text: "monuī: monuerim, monuerīs, monuerit" },
          { k: "verb", text: "ēgī: ēgerim; audīvī: audīverim" },
          { k: "verb", text: "-erīs, -erīmus, -erītis: a long ī" },
          { k: "verb", text: "laudāverō, laudāveris: future perfect" }
        ]
      },
      questions: [
        { id: "c30-perfect-1", type: "choice", shuffle: true,
          prompt: BUILTON("laudāverim"),
          options: meanings([["third", "The third part, laudāvī"], ["second", "The infinitive, laudāre"], ["first", "The first part, laudō"], ["fourth", "The fourth part, laudātum"]]), answer: "third",
          whyNot: {
            second: "The infinitive with an ending is the imperfect subjunctive: <i>laudārem</i>.",
            first: "<i>Laudō</i> gives the present stem, <i>laudā-</i>. This form has <i>laudāv-</i>.",
            fourth: "<i>Laudātum</i> gives the participle <i>laudātus</i>, for the passive."
          },
          clues: [
            { say: "<i>Laudāre</i> with <b>-m</b> would be <i>laudārem</i>.", eliminates: "second" },
            { say: "A participle would end in <b>-us</b>, <b>-a</b> or <b>-um</b>.", eliminates: "fourth" }
          ],
          why: "<i>Laudāvī</i> less <b>-ī</b> is the perfect stem, <i>laudāv-</i>. With <b>-erim</b> it is <i>laudāverim</i>, the perfect subjunctive." },
        { id: "c30-perfect-2", type: "choice", shuffle: true,
          prompt: ISPERF,
          options: forms(["monuerim", "monērem", "moneam", "monuī"]), answer: "monuerim",
          whyNot: {
            "monērem": "<i>Monērem</i> is the infinitive <i>monēre</i> with <b>-m</b>: the imperfect subjunctive.",
            "moneam": "<i>Moneam</i> is the present subjunctive, with <b>-ea-</b>.",
            "monuī": "<i>Monuī</i> is the third part itself: the perfect indicative, “I warned”."
          },
          clues: [
            { say: "One of them is an infinitive with <b>-m</b>.", eliminates: "monērem" },
            { say: "One of them is a principal part as it stands.", eliminates: "monuī" }
          ],
          why: "<i>Monuī</i> less <b>-ī</b> is <i>monu-</i>. With <b>-erim</b> it is <i>monuerim</i>, the perfect subjunctive." },
        { id: "c30-perfect-3", type: "choice", shuffle: true,
          prompt: BUILDPF("agō, agere, ēgī", "he / she / it"),
          options: forms(["ēgerit", "ageret", "agat", "ēgit"]), answer: "ēgerit",
          whyNot: {
            "ageret": "<i>Ageret</i> is the infinitive <i>agere</i> with <b>-t</b>: the imperfect subjunctive.",
            "agat": "<i>Agat</i> is the present subjunctive, with <b>-a-</b>.",
            "ēgit": "<i>Ēgit</i> is the perfect indicative, “he did”. The subjunctive has <b>-eri-</b> too."
          },
          clues: [
            { say: "The third part, <i>ēgī</i>, gives the stem: <i>ēg-</i>.", eliminates: "agat" },
            { say: "<i>Ēgit</i> is a plain fact: “he did”.", eliminates: "ēgit" }
          ],
          why: "<i>Ēgī</i> less <b>-ī</b> is <i>ēg-</i>. The third person singular adds <b>-erit</b>: <i>ēgerit</i>." },
        { id: "c30-perfect-4", type: "choice", shuffle: true,
          prompt: WHOIS("audīverīmus"),
          options: persons(["1p", "2p", "3p", "1s"]), answer: "1p",
          whyNot: {
            "2p": "“You (pl.)” would be <i>audīverītis</i>, with <b>-tis</b>.",
            "3p": "“They” would be <i>audīverint</i>, with <b>-nt</b>.",
            "1s": "“I” would be <i>audīverim</i>, with <b>-m</b>."
          },
          clues: [
            { say: "<b>-nt</b> would be the third person plural.", eliminates: "3p" },
            { say: "<b>-tis</b> would be the second person plural.", eliminates: "2p" }
          ],
          why: "<i>Audīv-</i> with <b>-erīmus</b>: “we”. The endings run <b>-erim</b>, <b>-erīs</b>, <b>-erit</b>, <b>-erīmus</b>, <b>-erītis</b>, <b>-erint</b>." },
        { id: "c30-perfect-5", type: "choice", shuffle: true,
          prompt: WHATIS("cēperīs"),
          options: tms(["pfs", "fpi", "is", "pf"]), answer: "pfs",
          whyNot: {
            fpi: "The future perfect is <i>cēperis</i>, with a short <b>i</b>. Here the <b>ī</b> is long.",
            is: "The imperfect subjunctive is the infinitive with an ending: <i>caperēs</i>.",
            pf: "The perfect indicative is <i>cēpistī</i>, “you (sg.) took”."
          },
          clues: [
            { say: "The infinitive <i>capere</i> is not inside this form.", eliminates: "is" },
            { say: "Look at the <b>ī</b> before <b>-s</b>: it is long.", eliminates: "fpi" }
          ],
          why: "<i>Cēp-</i> with <b>-erīs</b>, its <b>ī</b> long: the perfect subjunctive. The future perfect has <i>cēperis</i>." },
        { id: "c30-perfect-6", type: "choice", shuffle: true,
          prompt: PERFOF("laudet"),
          options: forms(["laudāverit", "laudāret", "laudāvit", "laudābit"]), answer: "laudāverit",
          whyNot: {
            "laudāret": "<i>Laudāret</i> is the imperfect subjunctive: the infinitive with <b>-t</b>.",
            "laudāvit": "<i>Laudāvit</i> is the perfect indicative, “he praised”.",
            "laudābit": "<i>Laudābit</i> is the future indicative, “he will praise”."
          },
          clues: [
            { say: "<b>-bi-</b> is the sign of the future.", eliminates: "laudābit" },
            { say: "The infinitive <i>laudāre</i> is inside one of them.", eliminates: "laudāret" }
          ],
          why: "The same person in a new tense: the stem <i>laudāv-</i> with <b>-erit</b>." },
        { id: "c30-perfect-7", type: "choice", shuffle: true,
          prompt: ISPERF,
          options: forms(["scrīpserint", "scrīberent", "scrībant", "scrīpsērunt"]), answer: "scrīpserint",
          whyNot: {
            "scrīberent": "<i>Scrīberent</i> is the infinitive <i>scrībere</i> with <b>-nt</b>: imperfect subjunctive.",
            "scrībant": "<i>Scrībant</i> is the present subjunctive, with <b>-a-</b>.",
            "scrīpsērunt": "<i>Scrīpsērunt</i> is the perfect indicative, “they wrote”, with <b>-ērunt</b>."
          },
          clues: [
            { say: "<b>-ērunt</b> is an ending of the indicative.", eliminates: "scrīpsērunt" },
            { say: "Two of them have the present stem, <i>scrīb-</i>.", eliminates: "scrībant" }
          ],
          why: "<i>Scrīpsī</i> less <b>-ī</b> is <i>scrīps-</i>. With <b>-erint</b> it is <i>scrīpserint</i>." },
        { id: "c30-perfect-8", type: "choice", shuffle: true,
          prompt: BUILDPF("sum, esse, fuī", "I"),
          options: forms(["fuerim", "essem", "sim", "fuī"]), answer: "fuerim",
          whyNot: {
            "essem": "<i>Essem</i> is <i>esse</i> with <b>-m</b>: the imperfect subjunctive.",
            "sim": "<i>Sim</i> is the present subjunctive of <i>sum</i>.",
            "fuī": "<i>Fuī</i> is the perfect indicative, “I was”, “I have been”."
          },
          clues: [
            { say: "The stem comes from the third part, <i>fuī</i>.", eliminates: "sim" },
            { say: "<i>Fuī</i> alone is a plain fact: “I was”.", eliminates: "fuī" }
          ],
          why: "Even <i>sum</i> keeps the recipe: <i>fu-</i> with <b>-erim</b>, and so on to <i>fuerint</i>." },
        { id: "c30-perfect-9", type: "choice", shuffle: true,
          prompt: BUILDPF("possum, posse, potuī", "they"),
          options: forms(["potuerint", "possent", "possint", "potuērunt"]), answer: "potuerint",
          whyNot: {
            "possent": "<i>Possent</i> is <i>posse</i> with <b>-nt</b>: the imperfect subjunctive.",
            "possint": "<i>Possint</i> is the present subjunctive of <i>possum</i>.",
            "potuērunt": "<i>Potuērunt</i> is the perfect indicative, “they were able”."
          },
          clues: [
            { say: "<i>Posse</i> is inside one of them.", eliminates: "possent" },
            { say: "<b>-ērunt</b> is an ending of the indicative.", eliminates: "potuērunt" }
          ],
          why: "<i>Potuī</i> less <b>-ī</b> is <i>potu-</i>. With <b>-erint</b> it is <i>potuerint</i>." },
        { id: "c30-perfect-10", type: "choice", shuffle: true,
          prompt: WHATIS("rogāverō"),
          options: tms(["fpi", "pfs", "fi", "pf"]), answer: "fpi",
          whyNot: {
            pfs: "The perfect subjunctive is <i>rogāverim</i>, with <b>-erim</b>.",
            fi: "The future is <i>rogābō</i>, on the present stem.",
            pf: "The perfect indicative is <i>rogāvī</i>, “I asked”."
          },
          clues: [
            { say: "The stem is <i>rogāv-</i>, from the third part.", eliminates: "fi" },
            { say: "The ending is <b>-erō</b>, not <b>-erim</b>.", eliminates: "pfs" }
          ],
          why: "<i>Rogāv-</i> with <b>-erō</b> is the future perfect indicative, “I will have asked”. The subjunctive has <b>-erim</b>." },
        { id: "c30-perfect-11", type: "choice", shuffle: true,
          prompt: BUILDPF("doceō, docēre, docuī", "you (sg.)"),
          options: forms(["docuerīs", "docērēs", "doceās", "docuistī"]), answer: "docuerīs",
          whyNot: {
            "docērēs": "<i>Docērēs</i> is the infinitive <i>docēre</i> with <b>-s</b>: the imperfect subjunctive.",
            "doceās": "<i>Doceās</i> is the present subjunctive, with <b>-ea-</b>.",
            "docuistī": "<i>Docuistī</i> is the perfect indicative, “you (sg.) taught”."
          },
          clues: [
            { say: "<b>-istī</b> is an ending of the perfect indicative.", eliminates: "docuistī" },
            { say: "The stem you need is <i>docu-</i>, not <i>doce-</i>.", eliminates: "doceās" }
          ],
          why: "<i>Docu-</i> with <b>-erīs</b>, its <b>ī</b> long: <i>docuerīs</i>." },
        { id: "c30-perfect-12", type: "choice", shuffle: true,
          prompt: WHOIS("vēnerītis"),
          options: persons(["2p", "2s", "1p", "3p"]), answer: "2p",
          whyNot: {
            "2s": "“You (sg.)” would be <i>vēnerīs</i>, with <b>-s</b> alone.",
            "1p": "“We” would be <i>vēnerīmus</i>, with <b>-mus</b>.",
            "3p": "“They” would be <i>vēnerint</i>, with <b>-nt</b>."
          },
          clues: [
            { say: "<b>-nt</b> would be the third person plural.", eliminates: "3p" },
            { say: "<b>-mus</b> would be the first person plural.", eliminates: "1p" }
          ],
          why: "<i>Vēn-</i> with <b>-erītis</b>: “you (pl.)”." },
        { id: "c30-perfect-13", type: "choice", shuffle: true,
          prompt: PERFOF("capiant"),
          options: forms(["cēperint", "caperent", "cēpērunt", "capient"]), answer: "cēperint",
          whyNot: {
            "caperent": "<i>Caperent</i> is the imperfect subjunctive: <i>capere</i> with <b>-nt</b>.",
            "cēpērunt": "<i>Cēpērunt</i> is the perfect indicative, “they took”.",
            "capient": "<i>Capient</i> is the future indicative, “they will take”."
          },
          clues: [
            { say: "The future keeps the present stem, <i>capi-</i>.", eliminates: "capient" },
            { say: "<b>-ērunt</b> is an ending of the indicative.", eliminates: "cēpērunt" }
          ],
          why: "The perfect stem <i>cēp-</i> with <b>-erint</b>: <i>cēperint</i>." },
        { id: "c30-perfect-14", type: "choice", shuffle: true,
          prompt: ISPERF,
          options: forms(["biberit", "biberet", "bibat", "bibit"]), answer: "biberit",
          whyNot: {
            "biberet": "<i>Biberet</i> is the infinitive <i>bibere</i> with <b>-t</b>: the imperfect subjunctive.",
            "bibat": "<i>Bibat</i> is the present subjunctive, with <b>-a-</b>.",
            "bibit": "<i>Bibit</i> is indicative: “he drinks” or “he drank”."
          },
          clues: [
            { say: "<i>Bibere</i> is inside one of them.", eliminates: "biberet" },
            { say: "One of them is a plain fact, with no sign of a mood.", eliminates: "bibit" }
          ],
          why: "<i>Bibī</i> less <b>-ī</b> is <i>bib-</i>. With <b>-erit</b> it is <i>biberit</i>, one letter away from <i>biberet</i>." }
      ]
    },
    /* ============================ FILE 2 ============================ */
    {
      id: "c30-pluperfect", n: 2, title: "The Fourth Tense: -issem", notebook: "c30-plupf-active-1",
      blurb: "Laudāvissem, ēgissem: the pluperfect subjunctive.",
      briefing: [
        { mood: "wave",
          say: "The last tense of the subjunctive is the <b>pluperfect</b>. Take the perfect infinitive, <i>laudāvisse</i>, and add an ending: <i>laudāvissem</i>." },
        { mood: "point", show: "recap",
          say: "It is the recipe of the imperfect on another infinitive. <i>Laudāre</i> + <b>-m</b>: <i>laudārem</i>. <i>Laudāvisse</i> + <b>-m</b>: <i>laudāvissem</i>." },
        { mood: "think",
          say: "The <b>e</b> is long before <b>-s</b>, <b>-mus</b> and <b>-tis</b>: <i>laudāvissēs</i>, <i>laudāvissēmus</i>, <i>laudāvissētis</i>." },
        { mood: "search", point: "notebook",
          say: "The pluperfect indicative has <b>-era-</b>: <i>laudāverat</i>, a fact. The subjunctive has <b>-isse-</b>: <i>laudāvisset</i>. See your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "laudāvisse + -m: laudāvissem" },
          { k: "verb", text: "monuisse: monuissem, monuissēs" },
          { k: "verb", text: "ēgisse: ēgissem; cēpisse: cēpissem" },
          { k: "verb", text: "fuisse: fuissem; potuisse: potuissem" },
          { k: "verb", text: "laudāverat: indicative, with -era-" }
        ]
      },
      questions: [
        { id: "c30-pluperfect-1", type: "choice", shuffle: true,
          prompt: INSIDE("laudāvissem"),
          options: forms(["laudāvisse", "laudāre", "laudārī", "laudātum esse"]), answer: "laudāvisse",
          whyNot: {
            "laudāre": "<i>Laudāre</i> with <b>-m</b> is <i>laudārem</i>, the imperfect subjunctive.",
            "laudārī": "<i>Laudārī</i> is the present passive infinitive, “to be praised”.",
            "laudātum esse": "<i>Laudātum esse</i> is the perfect passive infinitive: two words."
          },
          clues: [
            { say: "The present infinitive would give <i>laudārem</i>.", eliminates: "laudāre" },
            { say: "The form is one word.", eliminates: "laudātum esse" }
          ],
          why: "<i>Laudāvisse</i> + <b>-m</b>: <i>laudāvissem</i>. The pluperfect subjunctive is the perfect active infinitive with a personal ending." },
        { id: "c30-pluperfect-2", type: "choice", shuffle: true,
          prompt: ISPLUP,
          options: forms(["monuissem", "monuerim", "monērem", "monueram"]), answer: "monuissem",
          whyNot: {
            "monuerim": "<i>Monuerim</i> is the perfect subjunctive: the stem with <b>-erim</b>.",
            "monērem": "<i>Monērem</i> is the imperfect subjunctive: <i>monēre</i> with <b>-m</b>.",
            "monueram": "<i>Monueram</i> is the pluperfect indicative, “I had warned”, with <b>-era-</b>."
          },
          clues: [
            { say: "<b>-era-</b> marks the pluperfect of the indicative.", eliminates: "monueram" },
            { say: "One of them holds the present infinitive.", eliminates: "monērem" }
          ],
          why: "<i>Monuisse</i> + <b>-m</b>: <i>monuissem</i>." },
        { id: "c30-pluperfect-3", type: "choice", shuffle: true,
          prompt: BUILDPL("agō, agere, ēgī", "they"),
          options: forms(["ēgissent", "ēgerint", "agerent", "ēgerant"]), answer: "ēgissent",
          whyNot: {
            "ēgerint": "<i>Ēgerint</i> is the perfect subjunctive, with <b>-erint</b>.",
            "agerent": "<i>Agerent</i> is the imperfect subjunctive: <i>agere</i> with <b>-nt</b>.",
            "ēgerant": "<i>Ēgerant</i> is the pluperfect indicative, “they had done”."
          },
          clues: [
            { say: "<i>Agere</i> is the present infinitive.", eliminates: "agerent" },
            { say: "A form with <b>-era-</b> states a fact.", eliminates: "ēgerant" }
          ],
          why: "The perfect infinitive is <i>ēgisse</i>. With <b>-nt</b> it is <i>ēgissent</i>." },
        { id: "c30-pluperfect-4", type: "choice", shuffle: true,
          prompt: WHOIS("audīvissēs"),
          options: persons(["2s", "3s", "2p", "1s"]), answer: "2s",
          whyNot: {
            "3s": "“He / she / it” would be <i>audīvisset</i>, with <b>-t</b>.",
            "2p": "“You (pl.)” would be <i>audīvissētis</i>, with <b>-tis</b>.",
            "1s": "“I” would be <i>audīvissem</i>, with <b>-m</b>."
          },
          clues: [
            { say: "<b>-t</b> would be the third person.", eliminates: "3s" },
            { say: "<b>-tis</b> would be the plural.", eliminates: "2p" }
          ],
          why: "<i>Audīvisse</i> + <b>-s</b>, the <b>e</b> long: <i>audīvissēs</i>, “you (sg.)”." },
        { id: "c30-pluperfect-5", type: "choice", shuffle: true,
          prompt: WHATIS("cēpisset"),
          options: tms(["pls", "pfs", "ppi", "is"]), answer: "pls",
          whyNot: {
            pfs: "The perfect subjunctive is <i>cēperit</i>, with <b>-erit</b>.",
            ppi: "The pluperfect indicative is <i>cēperat</i>, with <b>-era-</b>.",
            is: "The imperfect subjunctive is <i>caperet</i>: the present infinitive with <b>-t</b>."
          },
          clues: [
            { say: "The present infinitive, <i>capere</i>, is not inside the form.", eliminates: "is" },
            { say: "No <b>-era-</b> stands in it.", eliminates: "ppi" }
          ],
          why: "<i>Cēpisse</i> + <b>-t</b>: <i>cēpisset</i>, the pluperfect subjunctive." },
        { id: "c30-pluperfect-6", type: "choice", shuffle: true,
          prompt: PLUPOF("laudāret"),
          options: forms(["laudāvisset", "laudāverit", "laudāverat", "laudāvit"]), answer: "laudāvisset",
          whyNot: {
            "laudāverit": "<i>Laudāverit</i> is the perfect subjunctive, or the future perfect.",
            "laudāverat": "<i>Laudāverat</i> is the pluperfect indicative, “he had praised”.",
            "laudāvit": "<i>Laudāvit</i> is the perfect indicative, “he praised”."
          },
          clues: [
            { say: "A form with <b>-era-</b> states a fact.", eliminates: "laudāverat" },
            { say: "<b>-erit</b> belongs to another tense.", eliminates: "laudāverit" }
          ],
          why: "<i>Laudāre</i> + <b>-t</b> is the imperfect. <i>Laudāvisse</i> + <b>-t</b> is the pluperfect: <i>laudāvisset</i>." },
        { id: "c30-pluperfect-7", type: "choice", shuffle: true,
          prompt: BUILDPL("sum, esse, fuī", "we"),
          options: forms(["fuissēmus", "essēmus", "fuerīmus", "fuerāmus"]), answer: "fuissēmus",
          whyNot: {
            "essēmus": "<i>Essēmus</i> is <i>esse</i> with <b>-mus</b>: the imperfect subjunctive.",
            "fuerīmus": "<i>Fuerīmus</i> is the perfect subjunctive, with <b>-erīmus</b>.",
            "fuerāmus": "<i>Fuerāmus</i> is the pluperfect indicative, “we had been”."
          },
          clues: [
            { say: "<i>Esse</i> is the present infinitive.", eliminates: "essēmus" },
            { say: "<b>-erā-</b> marks the indicative.", eliminates: "fuerāmus" }
          ],
          why: "<i>Fuisse</i> + <b>-mus</b>, the <b>e</b> long: <i>fuissēmus</i>." },
        { id: "c30-pluperfect-8", type: "choice", shuffle: true,
          prompt: BUILDPL("possum, posse, potuī", "I"),
          options: forms(["potuissem", "possem", "potuerim", "potueram"]), answer: "potuissem",
          whyNot: {
            "possem": "<i>Possem</i> is <i>posse</i> with <b>-m</b>: the imperfect subjunctive.",
            "potuerim": "<i>Potuerim</i> is the perfect subjunctive, with <b>-erim</b>.",
            "potueram": "<i>Potueram</i> is the pluperfect indicative, “I had been able”."
          },
          clues: [
            { say: "<i>Posse</i> is the present infinitive.", eliminates: "possem" },
            { say: "One of them has <b>-era-</b>: a fact.", eliminates: "potueram" }
          ],
          why: "<i>Potuisse</i> + <b>-m</b>: <i>potuissem</i>." },
        { id: "c30-pluperfect-9", type: "choice", shuffle: true,
          prompt: ISPLUP,
          options: forms(["dīxissētis", "dīxerītis", "dīcerētis", "dīxistis"]), answer: "dīxissētis",
          whyNot: {
            "dīxerītis": "<i>Dīxerītis</i> is the perfect subjunctive, with <b>-erītis</b>.",
            "dīcerētis": "<i>Dīcerētis</i> is the imperfect subjunctive: <i>dīcere</i> with <b>-tis</b>.",
            "dīxistis": "<i>Dīxistis</i> is the perfect indicative, “you (pl.) said”."
          },
          clues: [
            { say: "One of them holds the present infinitive, <i>dīcere</i>.", eliminates: "dīcerētis" },
            { say: "<b>-istis</b> is an ending of the perfect indicative.", eliminates: "dīxistis" }
          ],
          why: "<i>Dīxisse</i> + <b>-tis</b>, the <b>e</b> long: <i>dīxissētis</i>." },
        { id: "c30-pluperfect-10", type: "choice", shuffle: true,
          prompt: INSIDE("vēnissent"),
          options: forms(["vēnisse", "venīre", "ventūrum esse", "venī"]), answer: "vēnisse",
          whyNot: {
            "venīre": "<i>Venīre</i> with <b>-nt</b> is <i>venīrent</i>, the imperfect subjunctive.",
            "ventūrum esse": "<i>Ventūrum esse</i> is the future infinitive: two words.",
            "venī": "<i>Venī</i> is the order “come!”."
          },
          clues: [
            { say: "The present infinitive would give <i>venīrent</i>.", eliminates: "venīre" },
            { say: "The form is one word.", eliminates: "ventūrum esse" }
          ],
          why: "<i>Vēnisse</i>, “to have come”, + <b>-nt</b>: <i>vēnissent</i>." },
        { id: "c30-pluperfect-11", type: "choice", shuffle: true,
          prompt: WHOIS("scrīpsissēmus"),
          options: persons(["1p", "2p", "3p", "1s"]), answer: "1p",
          whyNot: {
            "2p": "“You (pl.)” would be <i>scrīpsissētis</i>, with <b>-tis</b>.",
            "3p": "“They” would be <i>scrīpsissent</i>, with <b>-nt</b>.",
            "1s": "“I” would be <i>scrīpsissem</i>, with <b>-m</b>."
          },
          clues: [
            { say: "<b>-nt</b> would be the third person plural.", eliminates: "3p" },
            { say: "<b>-m</b> alone would be one person.", eliminates: "1s" }
          ],
          why: "<i>Scrīpsisse</i> + <b>-mus</b>: “we”." },
        { id: "c30-pluperfect-12", type: "choice", shuffle: true,
          prompt: WHATIS("rogāverat"),
          options: tms(["ppi", "pls", "pfs", "ii"]), answer: "ppi",
          whyNot: {
            pls: "The pluperfect subjunctive is <i>rogāvisset</i>, with <b>-isse-</b>.",
            pfs: "The perfect subjunctive is <i>rogāverit</i>, with <b>-erit</b>.",
            ii: "The imperfect indicative is <i>rogābat</i>, with <b>-bā-</b>."
          },
          clues: [
            { say: "The stem is <i>rogāv-</i>, from the third part.", eliminates: "ii" },
            { say: "No <b>-isse-</b> stands in the form.", eliminates: "pls" }
          ],
          why: "<i>Rogāv-</i> with <b>-erat</b>: the pluperfect indicative, a fact, “he had asked”." },
        { id: "c30-pluperfect-13", type: "choice", shuffle: true,
          prompt: BUILDPL("doceō, docēre, docuī", "you (pl.)"),
          options: forms(["docuissētis", "docērētis", "docuerātis", "docuerītis"]), answer: "docuissētis",
          whyNot: {
            "docērētis": "<i>Docērētis</i> is the imperfect subjunctive: <i>docēre</i> with <b>-tis</b>.",
            "docuerātis": "<i>Docuerātis</i> is the pluperfect indicative, “you (pl.) had taught”.",
            "docuerītis": "<i>Docuerītis</i> is the perfect subjunctive, with <b>-erītis</b>."
          },
          clues: [
            { say: "<i>Docēre</i> is the present infinitive.", eliminates: "docērētis" },
            { say: "<b>-erā-</b> marks the indicative.", eliminates: "docuerātis" }
          ],
          why: "<i>Docuisse</i> + <b>-tis</b>, the <b>e</b> long: <i>docuissētis</i>." },
        { id: "c30-pluperfect-14", type: "choice", shuffle: true,
          prompt: ISPLUP,
          options: forms(["bibisset", "biberet", "biberit", "biberat"]), answer: "bibisset",
          whyNot: {
            "biberet": "<i>Biberet</i> is the imperfect subjunctive: <i>bibere</i> with <b>-t</b>.",
            "biberit": "<i>Biberit</i> is the perfect subjunctive, or the future perfect.",
            "biberat": "<i>Biberat</i> is the pluperfect indicative, “he had drunk”."
          },
          clues: [
            { say: "<i>Bibere</i> is inside one of them.", eliminates: "biberet" },
            { say: "One of them has <b>-era-</b>: a fact.", eliminates: "biberat" }
          ],
          why: "<i>Bibisse</i> + <b>-t</b>: <i>bibisset</i>. Four forms of <i>bibō</i> stand a letter or two apart." }
      ]
    },
    /* ============================ FILE 3 ============================ */
    {
      id: "c30-passive", n: 3, title: "With sim and with essem", notebook: "c30-passive",
      blurb: "Laudātus sim, laudātus essem: the passive of both tenses.",
      briefing: [
        { mood: "wave",
          say: "You know the perfect passive: <i>laudātus est</i>, the participle with a form of <i>sum</i>. The subjunctive is built the same way." },
        { mood: "point", show: "recap",
          say: "Perfect subjunctive passive: the participle with <b>sim</b>, <i>laudātus sim</i>. Pluperfect: the participle with <b>essem</b>, <i>laudātus essem</i>." },
        { mood: "think",
          say: "The participle agrees with the subject: <i>puella laudāta sit</i>, <i>puerī laudātī sint</i>, <i>dōnum datum esset</i>." },
        { mood: "search", point: "notebook",
          say: "<i>Est</i> and <i>erat</i> are indicative, <i>sit</i> and <i>esset</i> subjunctive: the helping verb tells the mood. See your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "laudātus sim, sīs, sit: perfect" },
          { k: "verb", text: "laudātī sīmus, sītis, sint" },
          { k: "verb", text: "laudātus essem, essēs, esset: pluperfect" },
          { k: "verb", text: "laudātī essēmus, essētis, essent" },
          { k: "verb", text: "laudāta sit, laudātum sit: it agrees" }
        ]
      },
      questions: [
        { id: "c30-passive-1", type: "choice", shuffle: true,
          prompt: "Which of these is a perfect subjunctive passive?",
          options: forms(["laudātus sīs", "laudātus es", "laudātus essēs", "laudāverīs"]), answer: "laudātus sīs",
          whyNot: {
            "laudātus es": "<i>Laudātus es</i> is the perfect passive indicative, “you (sg.) were praised”.",
            "laudātus essēs": "<i>Laudātus essēs</i> has <i>essēs</i>: the pluperfect subjunctive passive.",
            "laudāverīs": "<i>Laudāverīs</i> is active: the stem <i>laudāv-</i> with <b>-erīs</b>."
          },
          clues: [
            { say: "The passive has a participle and a helping verb.", eliminates: "laudāverīs" },
            { say: "<i>Es</i> states a fact.", eliminates: "laudātus es" }
          ],
          why: "The participle with the present subjunctive of <i>sum</i>: <i>laudātus sīs</i>." },
        { id: "c30-passive-2", type: "choice", shuffle: true,
          prompt: "Which of these is a pluperfect subjunctive passive?",
          options: forms(["monitus essem", "monitus eram", "monitus sim", "monuissem"]), answer: "monitus essem",
          whyNot: {
            "monitus eram": "<i>Monitus eram</i> is the pluperfect passive indicative, “I had been warned”.",
            "monitus sim": "<i>Monitus sim</i> has <i>sim</i>: the perfect subjunctive passive.",
            "monuissem": "<i>Monuissem</i> is active: <i>monuisse</i> with <b>-m</b>."
          },
          clues: [
            { say: "<i>Eram</i> states a fact.", eliminates: "monitus eram" },
            { say: "One of them is a single word: it is active.", eliminates: "monuissem" }
          ],
          why: "The participle with the imperfect subjunctive of <i>sum</i>: <i>monitus essem</i>." },
        { id: "c30-passive-3", type: "choice", shuffle: true,
          prompt: PASSIVEOF("mīserim"),
          options: forms(["missus sim", "missus sum", "missus essem", "mitterer"]), answer: "missus sim",
          whyNot: {
            "missus sum": "<i>Missus sum</i> is the perfect passive indicative, “I was sent”.",
            "missus essem": "<i>Missus essem</i> is the pluperfect: its helping verb is <i>essem</i>.",
            "mitterer": "<i>Mitterer</i> is the imperfect subjunctive passive: <i>mittere</i> with <b>-r</b>."
          },
          clues: [
            { say: "<i>Sum</i> states a fact.", eliminates: "missus sum" },
            { say: "The perfect passive is two words.", eliminates: "mitterer" }
          ],
          why: "<i>Mīserim</i> is the perfect subjunctive active. Its passive is the participle <i>missus</i> with <b>sim</b>." },
        { id: "c30-passive-4", type: "choice", shuffle: true,
          prompt: PASSIVEOF("vocāvissētis"),
          options: forms(["vocātī essētis", "vocātī sītis", "vocātī erātis", "vocārēminī"]), answer: "vocātī essētis",
          whyNot: {
            "vocātī sītis": "<i>Vocātī sītis</i> is the perfect: its helping verb is <i>sītis</i>.",
            "vocātī erātis": "<i>Vocātī erātis</i> is the pluperfect passive indicative, “you (pl.) had been called”.",
            "vocārēminī": "<i>Vocārēminī</i> is the imperfect subjunctive passive: <i>vocāre</i> with <b>-minī</b>."
          },
          clues: [
            { say: "<i>Erātis</i> states a fact.", eliminates: "vocātī erātis" },
            { say: "The pluperfect passive is two words.", eliminates: "vocārēminī" }
          ],
          why: "<i>Vocāvissētis</i> is the pluperfect subjunctive active. Its passive is <i>vocātī</i> with <b>essētis</b>." },
        { id: "c30-passive-5", type: "choice", shuffle: true,
          prompt: WHATIS("captus sit"),
          options: tms(["pfs", "pls", "pf", "ps"]), answer: "pfs",
          whyNot: {
            pls: "The pluperfect has <i>esset</i>: <i>captus esset</i>.",
            pf: "The perfect indicative has <i>est</i>: <i>captus est</i>, “he was caught”.",
            ps: "The present subjunctive passive is one word: <i>capiātur</i>."
          },
          clues: [
            { say: "The participle belongs to the perfect system, not the present.", eliminates: "ps" },
            { say: "<i>Sit</i> is subjunctive: no plain fact.", eliminates: "pf" }
          ],
          why: "The participle with <b>sit</b>, the present subjunctive of <i>sum</i>: the perfect subjunctive, in the passive." },
        { id: "c30-passive-6", type: "choice", shuffle: true,
          prompt: WHATIS("audītī essent"),
          options: tms(["pls", "pfs", "ppi", "is"]), answer: "pls",
          whyNot: {
            pfs: "The perfect has <i>sint</i>: <i>audītī sint</i>.",
            ppi: "The pluperfect indicative has <i>erant</i>: <i>audītī erant</i>.",
            is: "The imperfect subjunctive passive is one word: <i>audīrentur</i>."
          },
          clues: [
            { say: "The participle belongs to the perfect system, not the present.", eliminates: "is" },
            { say: "<i>Essent</i> is subjunctive: no plain fact.", eliminates: "ppi" }
          ],
          why: "The participle with <b>essent</b>, the imperfect subjunctive of <i>sum</i>: the pluperfect subjunctive, in the passive." },
        { id: "c30-passive-7", type: "choice", shuffle: true,
          prompt: "The subject is <i>puella</i>. Which perfect subjunctive passive fits?",
          options: forms(["laudāta sit", "laudātus sit", "laudātae sint", "laudātum sit"]), answer: "laudāta sit",
          whyNot: {
            "laudātus sit": "<i>Laudātus</i> is masculine. <i>Puella</i> is feminine.",
            "laudātae sint": "<i>Laudātae sint</i> is plural. <i>Puella</i> is one girl.",
            "laudātum sit": "<i>Laudātum</i> is neuter. <i>Puella</i> is feminine."
          },
          clues: [
            { say: "<i>Puella</i> is singular.", eliminates: "laudātae sint" },
            { say: "<i>Puella</i> is not neuter.", eliminates: "laudātum sit" }
          ],
          why: "The participle agrees with its subject: feminine singular, <i>laudāta sit</i>." },
        { id: "c30-passive-8", type: "choice", shuffle: true,
          prompt: "The subject is <i>dōna</i>. Which pluperfect subjunctive passive fits?",
          options: forms(["data essent", "datum esset", "datī essent", "data sint"]), answer: "data essent",
          whyNot: {
            "datum esset": "<i>Datum esset</i> is singular. <i>Dōna</i> is plural.",
            "datī essent": "<i>Datī</i> is masculine. <i>Dōna</i> is neuter.",
            "data sint": "<i>Data sint</i> is the perfect: its helping verb is <i>sint</i>."
          },
          clues: [
            { say: "<i>Dōna</i> is plural.", eliminates: "datum esset" },
            { say: "The pluperfect takes a form of <i>essem</i>.", eliminates: "data sint" }
          ],
          why: "Neuter plural, and <b>essent</b> for the pluperfect: <i>data essent</i>." },
        { id: "c30-passive-9", type: "choice", shuffle: true,
          prompt: WHOIS("rogātī sīmus"),
          options: persons(["1p", "2p", "3p", "1s"]), answer: "1p",
          whyNot: {
            "2p": "“You (pl.)” would be <i>rogātī sītis</i>.",
            "3p": "“They” would be <i>rogātī sint</i>.",
            "1s": "“I” would be <i>rogātus sim</i>, the participle singular."
          },
          clues: [
            { say: "The participle is plural.", eliminates: "1s" },
            { say: "<i>Sint</i> would be the third person.", eliminates: "3p" }
          ],
          why: "<i>Sīmus</i> is “we”, and the participle is plural to match: <i>rogātī sīmus</i>." },
        { id: "c30-passive-10", type: "choice", shuffle: true,
          prompt: WHOIS("doctus essēs"),
          options: persons(["2s", "3s", "2p", "1s"]), answer: "2s",
          whyNot: {
            "3s": "The third person would be <i>doctus esset</i>.",
            "2p": "“You (pl.)” would be <i>doctī essētis</i>, the participle plural.",
            "1s": "“I” would be <i>doctus essem</i>."
          },
          clues: [
            { say: "The participle is singular.", eliminates: "2p" },
            { say: "<i>Esset</i> would be the third person.", eliminates: "3s" }
          ],
          why: "<i>Essēs</i> is “you (sg.)”: <i>doctus essēs</i>." },
        { id: "c30-passive-11", type: "choice", shuffle: true,
          prompt: "Which helping verb makes <i>laudātus</i> a pluperfect subjunctive?",
          options: forms(["esset", "sit", "erat", "est"]), answer: "esset",
          whyNot: {
            "sit": "<i>Laudātus sit</i> is the perfect subjunctive.",
            "erat": "<i>Laudātus erat</i> is the pluperfect indicative, “he had been praised”.",
            "est": "<i>Laudātus est</i> is the perfect indicative, “he was praised”."
          },
          clues: [
            { say: "A subjunctive needs a subjunctive of <i>sum</i>.", eliminates: "est" },
            { say: "With <i>sit</i> the tense is perfect, not pluperfect.", eliminates: "sit" }
          ],
          why: "The imperfect subjunctive of <i>sum</i> makes the pluperfect: <i>laudātus esset</i>." },
        { id: "c30-passive-12", type: "choice", shuffle: true,
          prompt: "Which helping verb makes <i>monitī</i> a perfect subjunctive?",
          options: forms(["sint", "essent", "sunt", "erunt"]), answer: "sint",
          whyNot: {
            "essent": "<i>Monitī essent</i> is the pluperfect subjunctive.",
            "sunt": "<i>Monitī sunt</i> is the perfect indicative, “they were warned”.",
            "erunt": "<i>Monitī erunt</i> is the future perfect, “they will have been warned”."
          },
          clues: [
            { say: "<i>Sunt</i> states a fact.", eliminates: "sunt" },
            { say: "<i>Erunt</i> is a future of <i>sum</i>.", eliminates: "erunt" }
          ],
          why: "The present subjunctive of <i>sum</i> makes the perfect: <i>monitī sint</i>." },
        { id: "c30-passive-13", type: "choice", shuffle: true,
          prompt: "<i>mittō, mittere, mīsī, missum</i>: its pluperfect subjunctive passive for “we”?",
          options: forms(["missī essēmus", "missī sīmus", "mīsissēmus", "missī erāmus"]), answer: "missī essēmus",
          whyNot: {
            "missī sīmus": "<i>Missī sīmus</i> is the perfect: its helping verb is <i>sīmus</i>.",
            "mīsissēmus": "<i>Mīsissēmus</i> is active: <i>mīsisse</i> with <b>-mus</b>.",
            "missī erāmus": "<i>Missī erāmus</i> is indicative, “we had been sent”."
          },
          clues: [
            { say: "The passive needs the participle, from the fourth part.", eliminates: "mīsissēmus" },
            { say: "<i>Erāmus</i> states a fact.", eliminates: "missī erāmus" }
          ],
          why: "The fourth part gives <i>missus</i>, plural <i>missī</i>. With <b>essēmus</b> it is the pluperfect subjunctive passive." },
        { id: "c30-passive-14", type: "choice", shuffle: true,
          prompt: "<i>agō, agere, ēgī, āctum</i>: its perfect subjunctive passive for “you (pl.)”?",
          options: forms(["āctī sītis", "āctī estis", "ēgerītis", "āctī essētis"]), answer: "āctī sītis",
          whyNot: {
            "āctī estis": "<i>Āctī estis</i> is indicative, “you (pl.) were driven”.",
            "ēgerītis": "<i>Ēgerītis</i> is active: the stem <i>ēg-</i> with <b>-erītis</b>.",
            "āctī essētis": "<i>Āctī essētis</i> is the pluperfect: its helping verb is <i>essētis</i>."
          },
          clues: [
            { say: "The passive needs the participle, from the fourth part.", eliminates: "ēgerītis" },
            { say: "<i>Estis</i> states a fact.", eliminates: "āctī estis" }
          ],
          why: "The fourth part gives <i>āctus</i>, plural <i>āctī</i>. With <b>sītis</b> it is the perfect subjunctive passive." }
      ]
    },
    /* ============================ FILE 4 ============================ */
    {
      id: "c30-four", n: 4, title: "Four Tenses, One Verb", notebook: "c30-sum",
      blurb: "Agam, agerem, ēgerim, ēgissem: tell them apart.",
      briefing: [
        { mood: "wave",
          say: "Now the subjunctive has all four of its tenses: present, imperfect, perfect and pluperfect. It has no future and no future perfect." },
        { mood: "point", show: "recap",
          say: "Two come from the first two parts: <i>agam</i>, <i>agerem</i>. Two come from the third part: <i>ēgerim</i>, <i>ēgissem</i>." },
        { mood: "think",
          say: "Ask each form: is an infinitive inside? <i>Agere</i> + <b>-m</b> is the imperfect. <i>Ēgisse</i> + <b>-m</b> is the pluperfect." },
        { mood: "search", point: "notebook",
          say: "<i>Sum</i> has the same four: <i>sim</i>, <i>essem</i>, <i>fuerim</i>, <i>fuissem</i>. Its chart is in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "present: agam, a new vowel" },
          { k: "verb", text: "imperfect: agerem, agere + -m" },
          { k: "verb", text: "perfect: ēgerim, ēg- + -erim" },
          { k: "verb", text: "pluperfect: ēgissem, ēgisse + -m" },
          { k: "verb", text: "sim, essem, fuerim, fuissem" }
        ]
      },
      questions: [
        { id: "c30-four-1", type: "choice", shuffle: true,
          prompt: WHATIS("ēgerim"),
          options: tms(["pfs", "pls", "is", "ps"]), answer: "pfs",
          whyNot: {
            pls: "The pluperfect holds the perfect infinitive: <i>ēgissem</i>.",
            is: "The imperfect holds the present infinitive: <i>agerem</i>.",
            ps: "The present is <i>agam</i>, on the present stem."
          },
          clues: [
            { say: "The stem is <i>ēg-</i>, from the third part.", eliminates: "ps" },
            { say: "No <b>-isse-</b> stands in the form.", eliminates: "pls" }
          ],
          why: "<i>Ēg-</i> with <b>-erim</b>: the perfect subjunctive." },
        { id: "c30-four-2", type: "choice", shuffle: true,
          prompt: WHATIS("agerēs"),
          options: tms(["is", "ps", "pfs", "pls"]), answer: "is",
          whyNot: {
            ps: "The present is <i>agās</i>, with <b>-a-</b>.",
            pfs: "The perfect is <i>ēgerīs</i>, on the stem <i>ēg-</i>.",
            pls: "The pluperfect is <i>ēgissēs</i>, with <b>-isse-</b>."
          },
          clues: [
            { say: "The stem: <i>ag-</i>, not <i>ēg-</i>.", eliminates: "pfs" },
            { say: "A whole infinitive stands inside the form.", eliminates: "ps" }
          ],
          why: "<i>Agere</i> + <b>-s</b>, the <b>e</b> long: <i>agerēs</i>, the imperfect subjunctive." },
        { id: "c30-four-3", type: "choice", shuffle: true,
          prompt: WHATIS("fuissent"),
          options: tms(["pls", "pfs", "is", "ppi"]), answer: "pls",
          whyNot: {
            pfs: "The perfect is <i>fuerint</i>, with <b>-erint</b>.",
            is: "The imperfect is <i>essent</i>: <i>esse</i> with <b>-nt</b>.",
            ppi: "The pluperfect indicative is <i>fuerant</i>, with <b>-era-</b>."
          },
          clues: [
            { say: "The stem is <i>fu-</i>, from the third part.", eliminates: "is" },
            { say: "No <b>-era-</b> stands in the form.", eliminates: "ppi" }
          ],
          why: "<i>Fuisse</i> + <b>-nt</b>: the pluperfect subjunctive of <i>sum</i>." },
        { id: "c30-four-4", type: "choice", shuffle: true,
          prompt: WHATIS("sītis"),
          options: tms(["ps", "is", "pfs", "pi"]), answer: "ps",
          whyNot: {
            is: "The imperfect is <i>essētis</i>: <i>esse</i> with <b>-tis</b>.",
            pfs: "The perfect is <i>fuerītis</i>, on the stem <i>fu-</i>.",
            pi: "The present indicative is <i>estis</i>, “you (pl.) are”."
          },
          clues: [
            { say: "The stem <i>fu-</i> is not in this form.", eliminates: "pfs" },
            { say: "<i>Esse</i> is not inside it.", eliminates: "is" }
          ],
          why: "<i>Sim</i>, <i>sīs</i>, <i>sit</i>, <i>sīmus</i>, <i>sītis</i>, <i>sint</i>: the present subjunctive of <i>sum</i>." },
        { id: "c30-four-5", type: "choice", shuffle: true,
          prompt: "Which of these is not a subjunctive?",
          options: forms(["audīverat", "audīvisset", "audīret", "audiat"]), answer: "audīverat",
          whyNot: {
            "audīvisset": "<i>Audīvisset</i> holds <i>audīvisse</i>: the pluperfect subjunctive.",
            "audīret": "<i>Audīret</i> holds <i>audīre</i>: the imperfect subjunctive.",
            "audiat": "<i>Audiat</i> has <b>-ia-</b>: the present subjunctive."
          },
          clues: [
            { say: "Two of them hold an infinitive.", eliminates: "audīret" },
            { say: "<b>-ia-</b> is the fourth conjugation’s subjunctive vowel.", eliminates: "audiat" }
          ],
          why: "<i>Audīverat</i>, with <b>-era-</b>, is the pluperfect indicative: “he had heard”, a fact." },
        { id: "c30-four-6", type: "choice", shuffle: true,
          prompt: "Which tense does the subjunctive not have?",
          options: meanings([["later", "A future"], ["was", "An imperfect"], ["has", "A perfect"], ["had", "A pluperfect"]]), answer: "later",
          whyNot: {
            was: "It has one: <i>agerem</i>, the infinitive with an ending.",
            has: "It has one: <i>ēgerim</i>, the perfect stem with <b>-erim</b>.",
            had: "It has one: <i>ēgissem</i>, the perfect infinitive with an ending."
          },
          clues: [
            { say: "<i>Ēgissem</i> is one of its tenses.", eliminates: "had" },
            { say: "<i>Agerem</i> is one of its tenses.", eliminates: "was" }
          ],
          why: "The subjunctive has four tenses: present, imperfect, perfect, pluperfect. For a later time it borrows a participle: <i>āctūrus sit</i>." },
        { id: "c30-four-7", type: "choice", shuffle: true,
          prompt: "<i>Laudet, laudāret, laudāverit</i>: which form completes the four tenses?",
          options: forms(["laudāvisset", "laudāverat", "laudābit", "laudāvit"]), answer: "laudāvisset",
          whyNot: {
            "laudāverat": "<i>Laudāverat</i> is the pluperfect indicative, “he had praised”.",
            "laudābit": "<i>Laudābit</i> is the future indicative, “he will praise”.",
            "laudāvit": "<i>Laudāvit</i> is the perfect indicative, “he praised”."
          },
          clues: [
            { say: "<b>-bi-</b> is the sign of the future indicative.", eliminates: "laudābit" },
            { say: "A form with <b>-era-</b> states a fact.", eliminates: "laudāverat" }
          ],
          why: "Present, imperfect, perfect, and then the pluperfect: <i>laudāvisse</i> + <b>-t</b>." },
        { id: "c30-four-8", type: "choice", shuffle: true,
          prompt: "<i>Sit, esset, fuerit</i>: which form completes the four tenses?",
          options: forms(["fuisset", "fuerat", "erit", "fuit"]), answer: "fuisset",
          whyNot: {
            "fuerat": "<i>Fuerat</i> is the pluperfect indicative, “he had been”.",
            "erit": "<i>Erit</i> is the future indicative, “he will be”.",
            "fuit": "<i>Fuit</i> is the perfect indicative, “he was”."
          },
          clues: [
            { say: "The subjunctive has no future.", eliminates: "erit" },
            { say: "A form with <b>-era-</b> states a fact.", eliminates: "fuerat" }
          ],
          why: "The fourth tense is the pluperfect: <i>fuisse</i> + <b>-t</b>." },
        { id: "c30-four-9", type: "choice", shuffle: true,
          prompt: PLUPOF("possent"),
          options: forms(["potuissent", "potuerint", "potuerant", "possint"]), answer: "potuissent",
          whyNot: {
            "potuerint": "<i>Potuerint</i> is the perfect subjunctive, with <b>-erint</b>.",
            "potuerant": "<i>Potuerant</i> is the pluperfect indicative, “they had been able”.",
            "possint": "<i>Possint</i> is the present subjunctive."
          },
          clues: [
            { say: "A form with <b>-era-</b> states a fact.", eliminates: "potuerant" },
            { say: "The pluperfect comes from the third part, <i>potuī</i>.", eliminates: "possint" }
          ],
          why: "<i>Posse</i> + <b>-nt</b> is the imperfect. <i>Potuisse</i> + <b>-nt</b> is the pluperfect." },
        { id: "c30-four-10", type: "choice", shuffle: true,
          prompt: BUILTON("cēpissem"),
          options: meanings([["past", "The perfect infinitive, cēpisse"], ["second", "The infinitive, capere"], ["first", "The first part, capiō"], ["fourth", "The fourth part, captum"]]), answer: "past",
          whyNot: {
            second: "<i>Capere</i> with <b>-m</b> is <i>caperem</i>, the imperfect subjunctive.",
            first: "<i>Capiō</i> gives the present stem. This form has <i>cēp-</i>.",
            fourth: "<i>Captum</i> gives the participle <i>captus</i>, for the passive."
          },
          clues: [
            { say: "<i>Capere</i> with <b>-m</b> would be <i>caperem</i>.", eliminates: "second" },
            { say: "A participle would end in <b>-us</b>, <b>-a</b> or <b>-um</b>.", eliminates: "fourth" }
          ],
          why: "<i>Cēpisse</i>, “to have taken”, + <b>-m</b>: <i>cēpissem</i>, the pluperfect subjunctive." },
        { id: "c30-four-11", type: "choice", shuffle: true,
          prompt: "<i>Vīderit</i> is a perfect subjunctive. Which other form is spelled the same?",
          options: tms(["fpi", "pf", "ppi", "fi"]), answer: "fpi",
          whyNot: {
            pf: "The perfect indicative is <i>vīdit</i>, “he saw”.",
            ppi: "The pluperfect indicative is <i>vīderat</i>, with <b>-era-</b>.",
            fi: "The future is <i>vidēbit</i>, on the present stem."
          },
          clues: [
            { say: "The stem is <i>vīd-</i>, from the third part.", eliminates: "fi" },
            { say: "No <b>-era-</b> stands in the form.", eliminates: "ppi" }
          ],
          why: "The future perfect, “he will have seen”, is <i>vīderit</i> too. The two differ in <b>-erō</b> and in the short <b>i</b> of <i>vīderis</i>, <i>vīderimus</i>." },
        { id: "c30-four-12", type: "choice", shuffle: true,
          prompt: WHATIS("cognōvissēmus"),
          options: tms(["pls", "pfs", "is", "ppi"]), answer: "pls",
          whyNot: {
            pfs: "The perfect is <i>cognōverīmus</i>, with <b>-erīmus</b>.",
            is: "The imperfect is <i>cognōscerēmus</i>, on <i>cognōscere</i>.",
            ppi: "The pluperfect indicative is <i>cognōverāmus</i>, with <b>-erā-</b>."
          },
          clues: [
            { say: "The stem is <i>cognōv-</i>, from the third part.", eliminates: "is" },
            { say: "No <b>-erā-</b> stands in the form.", eliminates: "ppi" }
          ],
          why: "<i>Cognōvisse</i> + <b>-mus</b>, the <b>e</b> long: the pluperfect subjunctive." },
        { id: "c30-four-13", type: "choice", shuffle: true,
          prompt: WHATIS("dubitet"),
          options: tms(["ps", "is", "pi", "fi"]), answer: "ps",
          whyNot: {
            is: "The imperfect is <i>dubitāret</i>: <i>dubitāre</i> with <b>-t</b>.",
            pi: "The present indicative is <i>dubitat</i>, with <b>-a-</b>.",
            fi: "The future is <i>dubitābit</i>, with <b>-bi-</b>."
          },
          clues: [
            { say: "The future would end in <b>-ābit</b>: <i>dubitābit</i>.", eliminates: "fi" },
            { say: "The first conjugation’s own vowel is <b>-a-</b>. Here it is <b>-e-</b>.", eliminates: "pi" }
          ],
          why: "The first conjugation takes <b>-e-</b> in the present subjunctive: <i>dubitet</i>." },
        { id: "c30-four-14", type: "choice", shuffle: true,
          prompt: "All four are subjunctives of <i>expōnō</i>. Which is the perfect?",
          options: forms(["exposuerint", "expōnerent", "exposuissent", "expōnant"]), answer: "exposuerint",
          whyNot: {
            "expōnerent": "<i>Expōnerent</i> holds the infinitive <i>expōnere</i>: the imperfect.",
            "exposuissent": "<i>Exposuissent</i> holds <i>exposuisse</i>: the pluperfect.",
            "expōnant": "<i>Expōnant</i> is the present, with <b>-a-</b> on the present stem."
          },
          clues: [
            { say: "The perfect comes from the third part, <i>exposuī</i>.", eliminates: "expōnant" },
            { say: "<b>-isse-</b> is the mark of the pluperfect.", eliminates: "exposuissent" }
          ],
          why: "<i>Exposuī</i> less <b>-ī</b>, with <b>-erint</b>: <i>exposuerint</i>." }
      ]
    },
    /* ============================ FILE 5 ============================ */
    {
      id: "c30-asks", n: 5, title: "A Question Inside", notebook: "c30-sequence-primary",
      blurb: "Rogat quid faciās: a question word and a subjunctive.",
      briefing: [
        { mood: "wave",
          say: "A direct question stands alone: <i>Quid facis?</i> “What are you (sg.) doing?” Its verb is indicative." },
        { mood: "point", show: "recap",
          say: "After a verb of asking, saying or knowing it becomes an <b>indirect question</b>: <i>Rogat quid faciās</i>, “He asks what you (sg.) are doing.”" },
        { mood: "think",
          say: "Two marks: a question word opens the clause, and its verb is <b>subjunctive</b>. No <i>ut</i> stands there, and no infinitive." },
        { mood: "search", point: "notebook",
          say: "English keeps a plain verb, “are doing”: no “may”, no “might”. The tenses that can follow are in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "Quid facis? a direct question" },
          { k: "verb", text: "Rogat quid faciās: an indirect question" },
          { k: "verb", text: "after asking, saying, knowing" },
          { k: "verb", text: "a question word: quis, quid, cūr, ubi" },
          { k: "verb", text: "the verb is subjunctive: faciās" }
        ]
      },
      questions: [
        { id: "c30-asks-1", type: "sentence", shuffle: true, prompt: USE_PROMPT,
          words: [v("Rogat", "rogō", "he asks"), pr("quid", "acc", "quis", "what"), n("puer", "nom", "puer"), T(P(vq("faciat", "faciō", "do", "subjunctive"), "."))],
          translation: "He asks what the boy <b>is doing</b>.",
          options: uses30(), answer: "iq",
          whyNot: {
            purp: "A purpose clause opens with <i>ut</i> or <i>nē</i>. This clause opens with <i>quid</i>, “what”.",
            res: "A result clause follows a sign word like <i>tam</i> and opens with <i>ut</i>.",
            fact: "<i>Faciat</i> is subjunctive: <b>-ia-</b>, not the <b>-i-</b> of <i>facit</i>."
          },
          clues: [
            { say: "No <i>ut</i> stands in the sentence.", eliminates: "purp" },
            { say: "No sign word like <i>tam</i> stands in the sentence.", eliminates: "res" }
          ],
          why: "<i>Rogat</i>, “he asks”, and the question word <i>quid</i>: the clause is an indirect question, and its verb is subjunctive." },
        { id: "c30-asks-2", type: "sentence", shuffle: true, prompt: MOOD_PROMPT,
          words: [v("Nesciō", "nesciō", "I do not know"), UBI(), n("liber", "nom", "liber"), T(P(vq("sit", "sum", "be", "subjunctive"), "."))],
          translation: "I do not know where the book <b>is</b>.",
          options: moods(), answer: "subj",
          whyNot: {
            ind: "The indicative would be <i>est</i>. An indirect question takes the subjunctive.",
            imp: "An order speaks to someone. <i>Sit</i> tells about the book and follows <i>ubi</i>.",
            inf: "The infinitive is <i>esse</i>. <i>Sit</i> has a person: “it”."
          },
          clues: [
            { say: "The ending <b>-t</b> gives the verb a person.", eliminates: "inf" },
            { say: "A plain fact would be <i>est</i>.", eliminates: "ind" }
          ],
          why: "<i>Sit</i> is the present subjunctive of <i>sum</i>. After <i>nesciō</i> the clause with <i>ubi</i> is an indirect question." },
        { id: "c30-asks-3", type: "choice", shuffle: true,
          prompt: "Which sentence holds an indirect question?",
          options: forms(["Sciō quid agās", "Quid in urbe agis?", "Veniō ut tē videam", "Sciō tē bene agere"]), answer: "Sciō quid agās",
          whyNot: {
            "Quid in urbe agis?": "<i>Quid in urbe agis?</i> is a direct question. It stands alone, with the indicative.",
            "Veniō ut tē videam": "<i>Ut … videam</i> is a purpose clause: “I come to see you (sg.).”",
            "Sciō tē bene agere": "<i>Tē … agere</i> is an indirect statement: an accusative and an infinitive."
          },
          clues: [
            { say: "A direct question stands alone, with a question mark.", eliminates: "Quid in urbe agis?" },
            { say: "<i>Ut</i> opens a purpose, not a question.", eliminates: "Veniō ut tē videam" }
          ],
          why: "<i>Sciō</i>, “I know”, then the question word <i>quid</i> and the subjunctive <i>agās</i>: “I know what you (sg.) are doing.”" },
        { id: "c30-asks-4", type: "choice", shuffle: true,
          prompt: "<i>Quid facis?</i> becomes indirect after <i>Rogō</i>. Which is right?",
          options: forms(["Rogō quid faciās", "Rogō quid facis", "Rogō quid facere", "Rogō quid fac"]), answer: "Rogō quid faciās",
          whyNot: {
            "Rogō quid facis": "The verb of an indirect question is subjunctive: <i>faciās</i>, not <i>facis</i>.",
            "Rogō quid facere": "An infinitive has no person. The clause needs “you (sg.)”: <i>faciās</i>.",
            "Rogō quid fac": "<i>Fac</i> is an order: “do!” A question, direct or indirect, gives no order."
          },
          clues: [
            { say: "An order does not ask anything.", eliminates: "Rogō quid fac" },
            { say: "The clause needs a verb with a person.", eliminates: "Rogō quid facere" }
          ],
          why: "The question word stays and the verb turns subjunctive: <i>Rogō quid faciās</i>, “I ask what you (sg.) are doing.”" },
        { id: "c30-asks-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher asks why you (sg.) <u>are coming</u>.”" + GAP_PROMPT,
          words: [n("Magister", "nom", "magister"), v("rogat", "rogō", "asks"), CUR(), T(P(sv("veniās", "veniō", "you (sg.) are coming"), "."))],
          translation: "The teacher asks why you (sg.) <b>are coming</b>.",
          options: forms(["veniās", "venīs", "venīre", "venī"]), answer: "veniās",
          whyNot: {
            "venīs": "<i>Venīs</i> is the indicative. After <i>rogat cūr</i> the verb is subjunctive.",
            "venīre": "<i>Venīre</i> is the infinitive, “to come”. The clause needs a person.",
            "venī": "<i>Venī</i> is an order: “come!” The clause asks why. It gives no order."
          },
          clues: [
            { say: "The clause needs a person: “you (sg.)”.", eliminates: "venīre" },
            { say: "An order asks nothing.", eliminates: "venī" }
          ],
          why: "The fourth conjugation’s subjunctive has <b>-ia-</b>: <i>veniās</i>. An indirect question takes the subjunctive." },
        { id: "c30-asks-6", type: "choice", shuffle: true,
          prompt: "<i>Māter rogat ubi fīlius sit.</i> Which word opens the indirect question?",
          options: forms(["ubi", "rogat", "fīlius", "sit"]), answer: "ubi",
          whyNot: {
            "rogat": "<i>Rogat</i>, “asks”, is the main verb. The question comes after it.",
            "fīlius": "<i>Fīlius</i> is the subject inside the clause, not its first word.",
            "sit": "<i>Sit</i> is the verb of the clause. It stands at the end."
          },
          clues: [
            { say: "The main verb stands outside the clause.", eliminates: "rogat" },
            { say: "The clause’s verb comes last.", eliminates: "sit" }
          ],
          why: "The question word opens the clause: “The mother asks <b>where</b> her son is.”" },
        { id: "c30-asks-7", type: "sentence", shuffle: true, prompt: USE_PROMPT,
          words: [v("Manet", "(re)maneō", "he stays"), UT(), n("amīcum", "acc", "amīcus"), T(P(vq("videat", "videō", "see", "subjunctive"), "."))],
          translation: "He stays <b>to see</b> his friend.",
          options: uses30(), answer: "purp",
          whyNot: {
            iq: "An indirect question opens with a question word. This clause opens with <i>ut</i>.",
            res: "A result needs a sign word like <i>tam</i> before <i>ut</i>. None stands here.",
            fact: "<i>Videat</i> is subjunctive: <b>-ea-</b>, not the <b>-e-</b> of <i>videt</i>."
          },
          clues: [
            { say: "No question word stands in the sentence.", eliminates: "iq" },
            { say: "No sign word like <i>tam</i> stands before <i>ut</i>.", eliminates: "res" }
          ],
          why: "<i>Ut</i> with the subjunctive and no sign word: a purpose, “to see”. An indirect question would open with a question word." },
        { id: "c30-asks-8", type: "sentence", shuffle: true, prompt: USE_PROMPT,
          words: [TAM("Tam"), n("doctus", "nom", "doctus"), v("est", "sum", "he is"), UTR(), pr("omnia", "acc", "omnis", "everything"), T(P(vq("sciat", "sciō", "know", "subjunctive"), "."))],
          translation: "He is so learned that <b>he knows</b> everything.",
          options: uses30(), answer: "res",
          whyNot: {
            iq: "An indirect question opens with a question word. This clause opens with <i>ut</i>.",
            purp: "A purpose has no sign word. Here <i>tam</i>, “so”, points to the clause.",
            fact: "<i>Sciat</i> is subjunctive: <b>-ia-</b>, not the <b>-i-</b> of <i>scit</i>."
          },
          clues: [
            { say: "<i>Tam</i>, “so”, stands before the adjective.", eliminates: "purp" },
            { say: "No question word stands in the sentence.", eliminates: "iq" }
          ],
          why: "<i>Tam … ut</i>: “so … that”. The clause tells a result. English states it as a fact: “he knows”." },
        { id: "c30-asks-9", type: "sentence", shuffle: true, prompt: USE_PROMPT,
          words: [v("Nārrat", "nārrō", "he tells"), pr("quid", "acc", "quis", "what"), IN("in", "in"), AFTER(n("urbe", "abl", "urbs"), "in"), T(P(vq("vīderit", "videō", "see", "subjunctive"), "."))],
          translation: "He tells what <b>he saw</b> in the city.",
          options: uses30(), answer: "iq",
          whyNot: {
            purp: "A purpose clause opens with <i>ut</i> or <i>nē</i>. This clause opens with <i>quid</i>.",
            res: "A result clause follows a sign word and opens with <i>ut</i>.",
            fact: "A plain fact would be <i>vīdit</i>. <i>Vīderit</i> is the perfect subjunctive."
          },
          clues: [
            { say: "The clause opens with a question word.", eliminates: "purp" },
            { say: "No sign word like <i>tam</i> stands in the sentence.", eliminates: "res" }
          ],
          why: "<i>Nārrat</i>, “he tells”, and the question word <i>quid</i>: an indirect question. Its verb, <i>vīderit</i>, is subjunctive." },
        { id: "c30-asks-10", type: "sentence", shuffle: true, prompt: MOOD_PROMPT,
          words: [pr("Quid", "acc", "quis", "what?"), n("puer", "nom", "puer"), IN("in", "in"), AFTER(n("viā", "abl", "via"), "in"), T(P(vq("facit", "faciō", "do"), "?"))],
          translation: "What <b>is the boy doing</b> in the road?",
          options: moods(), answer: "ind",
          whyNot: {
            imp: "An order would be <i>fac</i>, “do!” <i>Facit</i> tells about the boy.",
            subj: "The subjunctive would be <i>faciat</i>. A direct question keeps the indicative.",
            inf: "The infinitive is <i>facere</i>. <i>Facit</i> has a person."
          },
          clues: [
            { say: "The sentence ends in a question mark and stands alone.", eliminates: "subj" },
            { say: "The ending <b>-t</b> gives the verb a person.", eliminates: "inf" }
          ],
          why: "A direct question keeps the indicative: <i>facit</i>. Only after a verb like <i>rogat</i> would it turn subjunctive: <i>quid faciat</i>." },
        { id: "c30-asks-11", type: "choice", shuffle: true,
          prompt: "<i>Sciō quis veniat.</i> Why is <i>veniat</i> subjunctive?",
          options: meanings([["asked", "It stands in an indirect question"], ["aim", "It tells a purpose"], ["order", "It gives an order"], ["doubt", "The speaker is not sure"]]), answer: "asked",
          whyNot: {
            aim: "A purpose clause opens with <i>ut</i> or <i>nē</i>. This clause opens with <i>quis</i>, “who”.",
            order: "An order would be the main verb. <i>Veniat</i> follows <i>sciō quis</i>.",
            doubt: "The speaker says <i>sciō</i>, “I know”. The mood comes from the kind of clause."
          },
          clues: [
            { say: "<i>Sciō</i> means “I know”: no doubt there.", eliminates: "doubt" },
            { say: "No <i>ut</i> stands in the sentence.", eliminates: "aim" }
          ],
          why: "Every indirect question takes the subjunctive, even after <i>sciō</i>: “I know who is coming.” English uses a plain verb." },
        { id: "c30-asks-12", type: "choice", shuffle: true,
          prompt: "Which main verb can stand before <i>quid faciās</i>?",
          options: forms(["Nesciō", "Currō", "Maneō", "Vīvō"]), answer: "Nesciō",
          whyNot: {
            "Currō": "<i>Currō</i>, “I run”, is no verb of asking, saying or knowing.",
            "Maneō": "<i>Maneō</i>, “I stay”, is no verb of asking, saying or knowing.",
            "Vīvō": "<i>Vīvō</i>, “I live”, is no verb of asking, saying or knowing."
          },
          clues: [
            { say: "Running asks and knows nothing.", eliminates: "Currō" },
            { say: "Staying asks and knows nothing.", eliminates: "Maneō" }
          ],
          why: "An indirect question hangs on a verb of asking, saying or knowing: <i>Nesciō quid faciās</i>, “I do not know what you (sg.) are doing.”" },
        { id: "c30-asks-13", type: "choice", shuffle: true, gap: true,
          prompt: "“Father asks when dinner <u>is</u>.”" + GAP_PROMPT,
          words: [n("Pater", "nom", "pater"), v("quaerit", "quaerō", "asks"), QUANDO(), n("cēna", "nom", "cēna"), T(P(sv("sit", "sum", "is"), "."))],
          translation: "Father asks when dinner <b>is</b>.",
          options: forms(["sit", "est", "esse", "erat"]), answer: "sit",
          whyNot: {
            "est": "<i>Est</i> is the indicative. In an indirect question the verb is subjunctive.",
            "esse": "<i>Esse</i> is the infinitive, “to be”. The clause needs a verb with a person.",
            "erat": "<i>Erat</i> is the imperfect indicative, “was”. The clause needs a subjunctive."
          },
          clues: [
            { say: "The clause needs a verb with a person.", eliminates: "esse" },
            { say: "English says “is”, not “was”.", eliminates: "erat" }
          ],
          why: "<i>Quaerit quandō</i> opens an indirect question, so <i>est</i> becomes the present subjunctive of <i>sum</i>." },
        { id: "c30-asks-14", type: "sentence", shuffle: true, prompt: USE_PROMPT,
          words: [iv("Dīc", "dīcō", "tell!"), pr("mihi", "dat", "ego", "to me"), pr("quid", "acc", "quis", "what"), T(P(vq("cōgitēs", "cōgitō", "think", "subjunctive"), "."))],
          translation: "Tell me what <b>you (sg.) think</b>!",
          options: uses30(), answer: "iq",
          whyNot: {
            purp: "A purpose clause opens with <i>ut</i> or <i>nē</i>. This clause opens with <i>quid</i>.",
            res: "A result clause follows a sign word and opens with <i>ut</i>.",
            fact: "A fact would be <i>cōgitās</i>. <i>Cōgitēs</i> has the subjunctive’s <b>-e-</b>."
          },
          clues: [
            { say: "The clause opens with a question word.", eliminates: "purp" },
            { say: "The first conjugation’s own vowel is <b>-a-</b>.", eliminates: "fact" }
          ],
          why: "<i>Dīc</i>, “tell!”, is a verb of saying, and <i>quid</i> opens the question: an indirect question with the subjunctive <i>cōgitēs</i>." }
      ]
    },
    /* ============================ FILE 6 ============================ */
    {
      id: "c30-says", n: 6, title: "Plain English", notebook: "c30-sequence-primary",
      blurb: "Sciō quid faciat: I know what he is doing.",
      briefing: [
        { mood: "wave",
          say: "Latin puts an indirect question in the subjunctive. English does not: <i>Sciō quid faciat</i> is “I know what he is doing.”" },
        { mood: "point", show: "recap",
          say: "So never write “may” or “might” here. Keep the question word, then say the clause plainly: “what he is doing”, “where the book is”." },
        { mood: "think",
          say: "After a present main verb the present subjunctive tells what goes on <b>now</b>: <i>quid faciat</i>, “what he is doing”." },
        { mood: "search", point: "notebook",
          say: "The question word keeps its meaning: <i>quis</i> who, <i>quid</i> what, <i>cūr</i> why, <i>ubi</i> where. The tenses are in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "sciō quid faciat: I know what he is doing" },
          { k: "verb", text: "never “may” or “might” here" },
          { k: "verb", text: "present subjunctive: going on now" },
          { k: "verb", text: "quis who, quid what, cūr why" },
          { k: "verb", text: "ubi where, quandō when, unde from where" }
        ]
      },
      questions: [
        { id: "c30-says-1", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [v("Sciō", "sciō", "I know"), pr("quid", "acc", "quis", "what"), n("discipulus", "nom", "discipulus"), T(P(vq("legat", "legō", "read", "subjunctive"), "."))],
          translation: "I know what the student <b>is reading</b>.",
          options: meanings([["now", "is reading"], ["may", "may read"], ["to", "to read"], ["let", "let him read"]]), answer: "now",
          whyNot: {
            may: "“May read” fits a purpose clause after <i>ut</i>. An indirect question is plain in English.",
            to: "“To read” would be a purpose, or the infinitive <i>legere</i>.",
            let: "“Let him read” would be a main verb. This verb follows <i>quid</i>."
          },
          clues: [
            { say: "No <i>ut</i> stands here: this is no purpose.", eliminates: "may" },
            { say: "The verb follows the question word <i>quid</i>.", eliminates: "let" }
          ],
          why: "In an indirect question English uses a plain verb: “what the student <b>is reading</b>”. Latin alone needs the subjunctive." },
        { id: "c30-says-2", type: "choice", shuffle: true,
          prompt: SAYS("Rogat ubi sīs"),
          options: meanings([["place", "He asks where you (sg.) are"], ["be", "He asks you (sg.) to be there"], ["may", "He asks where you (sg.) may be"], ["was", "He asked where you (sg.) were"]]), answer: "place",
          whyNot: {
            be: "“To be there” would need <i>ut</i>. <i>Ubi</i> is a question word: “where”.",
            may: "English states an indirect question plainly: “are”, not “may be”.",
            was: "<i>Rogat</i> is present: “asks”. “Asked” is <i>rogāvit</i>."
          },
          clues: [
            { say: "<i>Rogat</i> is a present tense.", eliminates: "was" },
            { say: "<i>Ubi</i> asks “where”.", eliminates: "be" }
          ],
          why: "<i>Rogat</i>, “he asks”; <i>ubi</i>, “where”; <i>sīs</i>, plain “you (sg.) are”: “He asks where you (sg.) are.”" },
        { id: "c30-says-3", type: "choice", shuffle: true,
          prompt: LATIN("I know why they are staying"),
          options: forms(["Sciō cūr maneant", "Sciō cūr manent", "Sciō ut maneant", "Sciō eōs manēre"]), answer: "Sciō cūr maneant",
          whyNot: {
            "Sciō cūr manent": "After <i>sciō cūr</i> the verb is subjunctive: <i>maneant</i>, not <i>manent</i>.",
            "Sciō ut maneant": "<i>Ut</i> does not mean “why”. The question word is <i>cūr</i>.",
            "Sciō eōs manēre": "That is an indirect statement: “I know that they are staying.” No “why” is in it."
          },
          clues: [
            { say: "“Why” is a question word in Latin too.", eliminates: "Sciō ut maneant" },
            { say: "An accusative and an infinitive report a statement.", eliminates: "Sciō eōs manēre" }
          ],
          why: "<i>Cūr</i>, “why”, opens the indirect question, and the second conjugation’s subjunctive has <b>-ea-</b>: <i>maneant</i>." },
        { id: "c30-says-4", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Magister", "nom", "magister"), v("quaerit", "quaerō", "asks"), pr("quis", "nom", "quis", "who"), T(P(vq("scrībat", "scrībō", "write", "subjunctive"), "."))],
          translation: "The teacher asks who <b>is writing</b>.",
          options: meanings([["now", "is writing"], ["later", "will write"], ["may", "may write"], ["wrote", "wrote"]]), answer: "now",
          whyNot: {
            later: "“Will write” would be <i>scrīptūrus sit</i>. <i>Scrībat</i> speaks of now.",
            may: "English states an indirect question plainly, without “may”.",
            wrote: "“Wrote” would be the perfect subjunctive, <i>scrīpserit</i>."
          },
          clues: [
            { say: "The stem is <i>scrīb-</i>, the present stem.", eliminates: "wrote" },
            { say: "The clause follows a question word, not <i>ut</i>.", eliminates: "may" }
          ],
          why: "<i>Scrībat</i> is the present subjunctive. After the present <i>quaerit</i> it tells what goes on now: “who <b>is writing</b>”." },
        { id: "c30-says-5", type: "choice", shuffle: true,
          prompt: "<i>Nesciō quid dīcat.</i> Which English is right?",
          options: meanings([["plain", "I do not know what he is saying"], ["may", "I do not know what he may say"], ["to", "I do not know what to say"], ["that", "I do not know that he says it"]]), answer: "plain",
          whyNot: {
            may: "“May say” fits a purpose. An indirect question is stated plainly.",
            to: "“What to say” would speak of “I”. <i>Dīcat</i> has the third person’s <b>-t</b>.",
            that: "“That he says it” would be an indirect statement: <i>eum dīcere</i>."
          },
          clues: [
            { say: "The ending <b>-t</b> is the third person.", eliminates: "to" },
            { say: "<i>Quid</i> means “what”, not “that”.", eliminates: "that" }
          ],
          why: "<i>Quid dīcat</i>: the question word, then a plain English verb: “what he is saying”." },
        { id: "c30-says-6", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [v("Vidēmus", "videō", "we see"), A(pr("quantum", "nom", "quantus", "how great"), "perīculum"), n("perīculum", "nom", "perīculum"), T(P(vq("sit", "sum", "be", "subjunctive"), "."))],
          translation: "We see how great the danger <b>is</b>.",
          options: meanings([["now", "is"], ["may", "may be"], ["was", "was"], ["let", "let it be"]]), answer: "now",
          whyNot: {
            may: "English states an indirect question plainly: “is”, not “may be”.",
            was: "“Was” would be <i>esset</i>, after a past main verb.",
            let: "“Let it be” would be a main verb. This verb follows <i>quantum</i>."
          },
          clues: [
            { say: "<i>Vidēmus</i> is present, and so is the clause.", eliminates: "was" },
            { say: "The verb follows a question word.", eliminates: "let" }
          ],
          why: "<i>Quantum</i>, “how great”, opens an indirect question. English says it plainly: “how great the danger <b>is</b>”." },
        { id: "c30-says-7", type: "choice", shuffle: true,
          prompt: SAYS("Dīc unde veniās"),
          options: meanings([["origin", "Say where you (sg.) come from!"], ["to", "Say where you (sg.) are going!"], ["why", "Say why you (sg.) are coming!"], ["when", "Say when you (sg.) are coming!"]]), answer: "origin",
          whyNot: {
            to: "<i>Veniās</i> is “come”, and <i>unde</i> asks “from where”, not “to where”.",
            why: "“Why” is <i>cūr</i>. <i>Unde</i> asks “from where”.",
            when: "“When” is <i>quandō</i>. <i>Unde</i> asks “from where”."
          },
          clues: [
            { say: "<i>Cūr</i> is the word for “why”.", eliminates: "why" },
            { say: "<i>Quandō</i> is the word for “when”.", eliminates: "when" }
          ],
          why: "<i>Unde</i>, “from where”, with <i>veniās</i>: “Say where you (sg.) come from!”" },
        { id: "c30-says-8", type: "choice", shuffle: true,
          prompt: LATIN("She asks who has the book"),
          options: forms(["Rogat quis librum habeat", "Rogat quis librum habet", "Rogat quem librum habeat", "Rogat quid liber habeat"]), answer: "Rogat quis librum habeat",
          whyNot: {
            "Rogat quis librum habet": "After <i>rogat quis</i> the verb is subjunctive: <i>habeat</i>, not <i>habet</i>.",
            "Rogat quem librum habeat": "<i>Quem librum</i> would ask “which book”. “Who” as the subject is <i>quis</i>.",
            "Rogat quid liber habeat": "That asks “what the book has”. <i>Librum</i> has to be the object."
          },
          clues: [
            { say: "“Who” does the having: a nominative.", eliminates: "Rogat quem librum habeat" },
            { say: "The book is what someone has: an accusative.", eliminates: "Rogat quid liber habeat" }
          ],
          why: "<i>Quis</i>, “who”, is the subject; <i>librum</i> the object; <i>habeat</i> the subjunctive, with <b>-ea-</b>." },
        { id: "c30-says-9", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [v("Rogant", "rogō", "they ask"), pr("quid", "acc", "quis", "what"), inf("facere", "faciō", "to do"), T(P(vq("possīs", "possum", "be able", "subjunctive"), "."))],
          translation: "They ask what <b>you (sg.) can</b> do.",
          options: meanings([["can", "you (sg.) can"], ["could", "you (sg.) could"], ["may", "you (sg.) may be able"], ["to", "to be able"]]), answer: "can",
          whyNot: {
            could: "“Could” would be <i>possēs</i>, after a past main verb.",
            may: "English states an indirect question plainly, without “may”.",
            to: "“To be able” is the infinitive <i>posse</i>. <i>Possīs</i> has a person."
          },
          clues: [
            { say: "<i>Rogant</i> is present, and so is the clause.", eliminates: "could" },
            { say: "The ending <b>-s</b> gives the verb a person.", eliminates: "to" }
          ],
          why: "<i>Possīs</i> is the present subjunctive of <i>possum</i>. In an indirect question it is the plain “<b>you (sg.) can</b>”." },
        { id: "c30-says-10", type: "choice", shuffle: true, gap: true,
          prompt: "“I do not understand what you (sg.) <u>are saying</u>.”" + GAP_PROMPT,
          words: [NON("Nōn"), v("comprehendō", "comprehendō", "I understand"), pr("quid", "acc", "quis", "what"), T(P(sv("dīcās", "dīcō", "you (sg.) are saying"), "."))],
          translation: "I do not understand what you (sg.) <b>are saying</b>.",
          options: forms(["dīcās", "dīcis", "dīcēs", "dīcere"]), answer: "dīcās",
          whyNot: {
            "dīcis": "<i>Dīcis</i> is the indicative. After <i>comprehendō quid</i> the verb is subjunctive.",
            "dīcēs": "<i>Dīcēs</i> is the future indicative, “you (sg.) will say”.",
            "dīcere": "<i>Dīcere</i> is the infinitive, “to say”. The clause needs a person."
          },
          clues: [
            { say: "English says “are saying”: now, not later.", eliminates: "dīcēs" },
            { say: "The clause needs a person: “you (sg.)”.", eliminates: "dīcere" }
          ],
          why: "The third conjugation’s subjunctive has <b>-a-</b>. English keeps the plain “are saying”." },
        { id: "c30-says-11", type: "choice", shuffle: true,
          prompt: "Which English does not fit an indirect question?",
          options: meanings([["may", "what he may do"], ["now", "what he is doing"], ["did", "what he did"], ["will", "what he will do"]]), answer: "may",
          whyNot: {
            now: "That fits: <i>quid faciat</i> after a present main verb.",
            did: "That fits: <i>quid fēcerit</i>, the perfect subjunctive, tells an earlier time.",
            will: "That fits: <i>quid factūrus sit</i> tells a later time."
          },
          clues: [
            { say: "<i>Quid faciat</i> is “what he is doing”.", eliminates: "now" },
            { say: "<i>Quid fēcerit</i> is “what he did”.", eliminates: "did" }
          ],
          why: "“May” and “might” belong to purpose clauses. An indirect question is a plain statement in English, whatever its tense." },
        { id: "c30-says-12", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [v("Vidēs", "videō", "you (sg.) see"), QUAM(), BENE(), n("puerī", "nom", "puer"), T(P(vq("currant", "currō", "run", "subjunctive"), "."))],
          translation: "You (sg.) see how well the boys <b>are running</b>.",
          options: meanings([["now", "are running"], ["may", "may run"], ["past", "were running"], ["let", "let them run"]]), answer: "now",
          whyNot: {
            may: "English states an indirect question plainly, without “may”.",
            past: "“Were running” would be <i>currerent</i>, after a past main verb.",
            let: "“Let them run” would be a main verb. This verb follows <i>quam</i>, “how”."
          },
          clues: [
            { say: "<i>Vidēs</i> is present, and so is the clause.", eliminates: "past" },
            { say: "The verb follows a question word.", eliminates: "let" }
          ],
          why: "<i>Quam</i>, “how”, opens an indirect question. <i>Currant</i> is the present subjunctive: the plain “<b>are running</b>”." },
        { id: "c30-says-13", type: "choice", shuffle: true,
          prompt: SAYS("Sciō quot hominēs maneant"),
          options: meanings([["many", "I know how many people remain"], ["why", "I know why the people remain"], ["which", "I know which people remain"], ["may", "I know how many people may remain"]]), answer: "many",
          whyNot: {
            why: "“Why” is <i>cūr</i>. <i>Quot</i> asks “how many”.",
            which: "“Which people” would be <i>quī hominēs</i>. <i>Quot</i> asks for a number.",
            may: "English states an indirect question plainly: “remain”, not “may remain”."
          },
          clues: [
            { say: "<i>Cūr</i> is the word for “why”.", eliminates: "why" },
            { say: "<i>Quot</i> asks for a number.", eliminates: "which" }
          ],
          why: "<i>Quot</i>, “how many”, never changes its form. With <i>maneant</i>: “I know how many people remain.”" },
        { id: "c30-says-14", type: "choice", shuffle: true,
          prompt: LATIN("Explain what you (sg.) feel!"),
          options: forms(["Expōne quid sentiās", "Expōne quid sentīs", "Expōnit quid sentiās", "Expōne ut sentiās"]), answer: "Expōne quid sentiās",
          whyNot: {
            "Expōne quid sentīs": "After <i>expōne quid</i> the verb is subjunctive: <i>sentiās</i>, not <i>sentīs</i>.",
            "Expōnit quid sentiās": "<i>Expōnit</i> is “he explains”. The order to one person is <i>expōne</i>.",
            "Expōne ut sentiās": "<i>Ut</i> does not mean “what”. The question word is <i>quid</i>."
          },
          clues: [
            { say: "The English gives an order: “Explain!”", eliminates: "Expōnit quid sentiās" },
            { say: "“What” is a question word in Latin too.", eliminates: "Expōne ut sentiās" }
          ],
          why: "<i>Expōne</i>, “explain!”; <i>quid</i>, “what”; <i>sentiās</i>, the subjunctive with <b>-ia-</b>." }
      ]
    },
    /* ============================ FILE 7 ============================ */
    {
      id: "c30-sequence", n: 7, title: "Sequence of Tenses", notebook: "c30-sequence-secondary",
      blurb: "Rogat quid faciās. Rogāvit quid facerēs.",
      briefing: [
        { mood: "wave",
          say: "The subjunctive keeps step with its main verb. That rule is the <b>sequence of tenses</b>: <i>Rogat quid faciās</i>, but <i>Rogāvit quid facerēs</i>." },
        { mood: "point", show: "recap",
          say: "A <b>primary</b> main verb is present or future: the clause takes the present subjunctive. A <b>historical</b> main verb is past: the imperfect." },
        { mood: "think",
          say: "English keeps step too: “He asks what you (sg.) are doing.” “He asked what you (sg.) were doing.”" },
        { mood: "search", point: "notebook",
          say: "Purpose and result clauses obey the same rule: <i>manet ut videat</i>, <i>mānsit ut vidēret</i>. Both sequences are in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "primary: a present or future main verb" },
          { k: "verb", text: "rogat quid faciās: present subjunctive" },
          { k: "verb", text: "historical: a past main verb" },
          { k: "verb", text: "rogāvit quid facerēs: imperfect" },
          { k: "verb", text: "purpose and result keep step too" }
        ]
      },
      questions: [
        { id: "c30-sequence-1", type: "choice", shuffle: true,
          prompt: "<i>Rogat quid faciās.</i> With <i>Rogāvit</i>, which form replaces <i>faciās</i>?",
          options: forms(["facerēs", "faciās", "facis", "faciēbās"]), answer: "facerēs",
          whyNot: {
            "faciās": "<i>Faciās</i> is the present subjunctive. It follows a present or future main verb.",
            "facis": "<i>Facis</i> is the indicative. An indirect question takes the subjunctive.",
            "faciēbās": "<i>Faciēbās</i> is the imperfect indicative. The clause needs the imperfect subjunctive."
          },
          clues: [
            { say: "<i>Rogāvit</i>, “he asked”, is past.", eliminates: "faciās" },
            { say: "<b>-bā-</b> marks the indicative.", eliminates: "faciēbās" }
          ],
          why: "After a past main verb the clause takes the imperfect subjunctive: <i>facere</i> + <b>-s</b>, the <b>e</b> long." },
        { id: "c30-sequence-2", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [v("Rogāvit", "rogō", "he asked"), pr("quid", "acc", "quis", "what"), n("puella", "nom", "puella"), T(P(vq("legeret", "legō", "read", "subjunctive"), "."))],
          translation: "He asked what the girl <b>was reading</b>.",
          options: meanings([["then", "was reading"], ["now", "is reading"], ["had", "had read"], ["might", "might read"]]), answer: "then",
          whyNot: {
            now: "“Is reading” would be <i>legat</i>, after a present main verb.",
            had: "“Had read” would be the pluperfect, <i>lēgisset</i>.",
            might: "“Might” fits a purpose after <i>ut</i>. An indirect question is plain in English."
          },
          clues: [
            { say: "The main verb, <i>rogāvit</i>, is past.", eliminates: "now" },
            { say: "The infinitive inside is <i>legere</i>, not <i>lēgisse</i>.", eliminates: "had" }
          ],
          why: "After the past <i>rogāvit</i> the imperfect subjunctive tells what was going on: “what the girl <b>was reading</b>”." },
        { id: "c30-sequence-3", type: "choice", shuffle: true,
          prompt: "<i>… quid puer biberet.</i> Which main verb fits?",
          options: forms(["Quaesīvit", "Quaerit", "Quaeret", "Quaere"]), answer: "Quaesīvit",
          whyNot: {
            "Quaerit": "<i>Quaerit</i> is present. After it the clause would have <i>bibat</i>.",
            "Quaeret": "<i>Quaeret</i> is future. After it the clause would have <i>bibat</i>.",
            "Quaere": "<i>Quaere</i> is an order for now. After it the clause would have <i>bibat</i>."
          },
          clues: [
            { say: "An order speaks of now, not of the past.", eliminates: "Quaere" },
            { say: "The future is a primary tense.", eliminates: "Quaeret" }
          ],
          why: "<i>Biberet</i> is imperfect, so the main verb is past: “He asked what the boy was drinking.”" },
        { id: "c30-sequence-4", type: "choice", shuffle: true, gap: true,
          prompt: "“I did not know where the book <u>was</u>.”" + GAP_PROMPT,
          words: [v("Nesciēbam", "nesciō", "I did not know"), UBI(), n("liber", "nom", "liber"), T(P(sv("esset", "sum", "was"), "."))],
          translation: "I did not know where the book <b>was</b>.",
          options: forms(["esset", "sit", "erat", "esse"]), answer: "esset",
          whyNot: {
            "sit": "<i>Sit</i> is the present subjunctive. It follows a present main verb, not <i>nesciēbam</i>.",
            "erat": "<i>Erat</i> is the indicative. An indirect question takes the subjunctive.",
            "esse": "<i>Esse</i> is the infinitive. The clause needs a verb with a person."
          },
          clues: [
            { say: "<i>Nesciēbam</i> is past: <b>-bā-</b>.", eliminates: "sit" },
            { say: "The clause needs a verb with a person.", eliminates: "esse" }
          ],
          why: "A historical main verb, <i>nesciēbam</i>, takes the imperfect subjunctive: <i>esse</i> + <b>-t</b>." },
        { id: "c30-sequence-5", type: "choice", shuffle: true,
          prompt: "Which tenses make a main verb historical?",
          options: meanings([["hist", "Imperfect, perfect, pluperfect"], ["prim", "Present and future"], ["all", "Every tense of the indicative"], ["one", "Only the perfect"]]), answer: "hist",
          whyNot: {
            prim: "Present and future are the primary tenses.",
            all: "Present and future are primary. Only the past tenses are historical.",
            one: "The imperfect and the pluperfect are past tenses too."
          },
          clues: [
            { say: "“Historical” speaks of the past.", eliminates: "prim" },
            { say: "<i>Rogābat</i> and <i>rogāverat</i> are past too.", eliminates: "one" }
          ],
          why: "The historical tenses are the past ones: imperfect, perfect, pluperfect. After them the clause takes the imperfect or pluperfect subjunctive." },
        { id: "c30-sequence-6", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [v("Rogābit", "rogō", "he will ask"), CUR(), n("puer", "nom", "puer"), T(P(vq("rīdeat", "rīdeō", "laugh", "subjunctive"), "."))],
          translation: "He will ask why the boy <b>is laughing</b>.",
          options: meanings([["now", "is laughing"], ["then", "was laughing"], ["had", "had laughed"], ["let", "let him laugh"]]), answer: "now",
          whyNot: {
            then: "“Was laughing” would be <i>rīdēret</i>, after a past main verb.",
            had: "“Had laughed” would be the pluperfect, <i>rīsisset</i>.",
            let: "“Let him laugh” would be a main verb. This verb follows <i>cūr</i>."
          },
          clues: [
            { say: "<i>Rogābit</i> is future: a primary tense.", eliminates: "then" },
            { say: "The verb follows a question word.", eliminates: "let" }
          ],
          why: "The future is a primary tense, so the clause has the present subjunctive: “why the boy <b>is laughing</b>”." },
        { id: "c30-sequence-7", type: "choice", shuffle: true, gap: true,
          prompt: "“He ran <u>to find</u> his father.”" + GAP_PROMPT,
          words: [v("Cucurrit", "currō", "he ran"), UT(), n("patrem", "acc", "pater"), T(P(sv("invenīret", "inveniō", "he might find"), "."))],
          translation: "He ran <b>to find</b> his father.",
          options: forms(["invenīret", "inveniat", "invenīre", "invēnit"]), answer: "invenīret",
          whyNot: {
            "inveniat": "<i>Inveniat</i> is the present subjunctive. It follows a present main verb, not <i>cucurrit</i>.",
            "invenīre": "English says “to find”, but Latin prose does not use the infinitive for a purpose.",
            "invēnit": "<i>Invēnit</i> is a fact: “he found”. A purpose needs the subjunctive."
          },
          clues: [
            { say: "<i>Cucurrit</i>, “he ran”, is past.", eliminates: "inveniat" },
            { say: "After <i>ut</i> comes a verb with a person.", eliminates: "invenīre" }
          ],
          why: "A purpose keeps step too: after the past <i>cucurrit</i> comes the imperfect subjunctive, the infinitive + <b>-t</b>." },
        { id: "c30-sequence-8", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [TAM("Tam"), BENE(), v("dīcit", "dīcō", "he speaks"), UTR(), n("omnēs", "nom", "omnis"), T(P(vq("audiant", "audiō", "listen", "subjunctive"), "."))],
          translation: "He speaks so well that all <b>listen</b>.",
          options: meanings([["now", "listen"], ["aim", "may listen"], ["then", "listened"], ["to", "to listen"]]), answer: "now",
          whyNot: {
            aim: "“May listen” would be a purpose. After <i>tam</i> the clause tells a result, a plain fact.",
            then: "“Listened” would be <i>audīrent</i>, after a past main verb.",
            to: "“To listen” would be a purpose, with no sign word before <i>ut</i>."
          },
          clues: [
            { say: "<i>Dīcit</i> is present, and so is the result.", eliminates: "then" },
            { say: "<i>Tam</i> announces a result, not a purpose.", eliminates: "aim" }
          ],
          why: "A result keeps step with its main verb: present <i>dīcit</i>, present subjunctive <i>audiant</i>, in English the plain “<b>listen</b>”." },
        { id: "c30-sequence-9", type: "choice", shuffle: true, gap: true,
          prompt: "“It was so ridiculous that we <u>laughed</u>.”" + GAP_PROMPT,
          words: [TAM("Tam"), n("rīdiculum", "nom", "rīdiculus"), v("erat", "sum", "it was"), UTR(), T(P(sv("rīdērēmus", "rīdeō", "we laughed"), "."))],
          translation: "It was so ridiculous that we <b>laughed</b>.",
          options: forms(["rīdērēmus", "rīdeāmus", "rīdēmus", "rīdēre"]), answer: "rīdērēmus",
          whyNot: {
            "rīdeāmus": "<i>Rīdeāmus</i> is the present subjunctive. It follows a present main verb, not <i>erat</i>.",
            "rīdēmus": "<i>Rīdēmus</i> is the indicative. A result clause takes the subjunctive.",
            "rīdēre": "<i>Rīdēre</i> is the infinitive. After <i>ut</i> comes a verb with a person."
          },
          clues: [
            { say: "<i>Erat</i>, “it was”, is past.", eliminates: "rīdeāmus" },
            { say: "After <i>ut</i> comes a verb with a person.", eliminates: "rīdēre" }
          ],
          why: "A result keeps step too: after the past <i>erat</i> comes the imperfect subjunctive, the infinitive + <b>-mus</b>." },
        { id: "c30-sequence-10", type: "choice", shuffle: true,
          prompt: "<i>Sciēbat quis venīret.</i> Why is <i>venīret</i> imperfect?",
          options: meanings([["hist", "The main verb is past"], ["third", "The subject is “he”"], ["every", "Every indirect question has it"], ["fourth", "It is fourth conjugation"]]), answer: "hist",
          whyNot: {
            third: "The person changes only the ending: <i>veniat</i> and <i>venīret</i> are both third person.",
            every: "After a present main verb the clause has the present: <i>Scit quis veniat</i>.",
            fourth: "Every conjugation has both tenses: <i>veniat</i> and <i>venīret</i>."
          },
          clues: [
            { say: "<i>Veniat</i> is third person too.", eliminates: "third" },
            { say: "<i>Scit quis veniat</i> is an indirect question too.", eliminates: "every" }
          ],
          why: "<i>Sciēbat</i>, “he knew”, is past: a historical tense. So the clause takes the imperfect subjunctive: “He knew who was coming.”" },
        { id: "c30-sequence-11", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Pater", "nom", "pater"), v("rogāvit", "rogō", "asked"), UBI(), T(P(vq("essēmus", "sum", "be", "subjunctive"), "."))],
          translation: "Father asked where <b>we were</b>.",
          options: meanings([["then", "we were"], ["now", "we are"], ["had", "we had been"], ["might", "we might be"]]), answer: "then",
          whyNot: {
            now: "“We are” would be <i>sīmus</i>, after a present main verb.",
            had: "“We had been” would be the pluperfect, <i>fuissēmus</i>.",
            might: "“Might” fits a purpose after <i>ut</i>. An indirect question is plain in English."
          },
          clues: [
            { say: "The main verb, <i>rogāvit</i>, is past.", eliminates: "now" },
            { say: "<i>Esse</i> is inside the form, not <i>fuisse</i>.", eliminates: "had" }
          ],
          why: "<i>Essēmus</i> is the imperfect subjunctive of <i>sum</i>. After the past <i>rogāvit</i> it is the plain “<b>we were</b>”." },
        { id: "c30-sequence-12", type: "choice", shuffle: true,
          prompt: LATIN("We heard why they were laughing"),
          options: forms(["Audīvimus cūr rīdērent", "Audīvimus cūr rīdeant", "Audīmus cūr rīdērent", "Audīvimus cūr rīdēbant"]), answer: "Audīvimus cūr rīdērent",
          whyNot: {
            "Audīvimus cūr rīdeant": "<i>Rīdeant</i> is present. After the past <i>audīvimus</i> the clause needs the imperfect.",
            "Audīmus cūr rīdērent": "<i>Audīmus</i> is “we hear”. “We heard” is <i>audīvimus</i>.",
            "Audīvimus cūr rīdēbant": "<i>Rīdēbant</i> is the indicative. An indirect question takes the subjunctive."
          },
          clues: [
            { say: "“We heard” is a past tense.", eliminates: "Audīmus cūr rīdērent" },
            { say: "<b>-bā-</b> marks the indicative.", eliminates: "Audīvimus cūr rīdēbant" }
          ],
          why: "A past main verb, so the imperfect subjunctive: <i>rīdēre</i> + <b>-nt</b>. English says the plain “were laughing”." },
        { id: "c30-sequence-13", type: "choice", shuffle: true,
          prompt: "<i>… cūr amīcus nōn veniat.</i> Which main verb fits?",
          options: forms(["Rogāmus", "Rogāvimus", "Rogābāmus", "Rogāverāmus"]), answer: "Rogāmus",
          whyNot: {
            "Rogāvimus": "<i>Rogāvimus</i>, “we asked”, is past. After it the clause would have <i>venīret</i>.",
            "Rogābāmus": "<i>Rogābāmus</i>, “we were asking”, is past. After it the clause would have <i>venīret</i>.",
            "Rogāverāmus": "<i>Rogāverāmus</i>, “we had asked”, is past. After it the clause would have <i>venīret</i>."
          },
          clues: [
            { say: "<b>-bā-</b> marks a past tense.", eliminates: "Rogābāmus" },
            { say: "<b>-erā-</b> marks a past tense.", eliminates: "Rogāverāmus" }
          ],
          why: "<i>Veniat</i> is the present subjunctive, so the main verb is primary: “We ask why our friend is not coming.”" },
        { id: "c30-sequence-14", type: "choice", shuffle: true,
          prompt: "<i>Dīxit quid cuperet.</i> Which sequence is this?",
          options: meanings([["hist", "Historical: a past main verb"], ["prim", "Primary: a present main verb"], ["none", "None: no subjunctive"], ["both", "Both at once"]]), answer: "hist",
          whyNot: {
            prim: "<i>Dīxit</i>, “he said”, is perfect: a past tense. The present would be <i>dīcit</i>.",
            none: "<i>Cuperet</i> is the imperfect subjunctive: <i>cupere</i> + <b>-t</b>.",
            both: "A main verb sets one sequence. <i>Dīxit</i> is past."
          },
          clues: [
            { say: "<i>Cupere</i> is inside the clause’s verb.", eliminates: "none" },
            { say: "One main verb sets one sequence.", eliminates: "both" }
          ],
          why: "<i>Dīxit</i> is a past tense, so the sequence is historical and the clause has the imperfect subjunctive: “He said what he desired.”" }
      ]
    },
    /* ============================ FILE 8 ============================ */
    {
      id: "c30-before", n: 8, title: "An Earlier Time", notebook: "c30-sequence-primary",
      blurb: "Rogat quid fēcerīs. Rogāvit quid fēcissēs.",
      briefing: [
        { mood: "wave",
          say: "Sometimes the doing comes before the asking. <i>Rogat quid fēcerīs</i>: “He asks what you (sg.) did.”" },
        { mood: "point", show: "recap",
          say: "After a primary main verb the <b>perfect</b> subjunctive tells the earlier time. After a historical one the <b>pluperfect</b> does: <i>Rogāvit quid fēcissēs</i>." },
        { mood: "think",
          say: "English steps back too: “did” or “has done” after “asks”, “had done” after “asked”." },
        { mood: "search", point: "notebook",
          say: "So each sequence has a pair: <i>faciās</i> or <i>fēcerīs</i>, <i>facerēs</i> or <i>fēcissēs</i>. The same time, or before. See your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "the same time: faciās, facerēs" },
          { k: "verb", text: "before, primary: fēcerīs" },
          { k: "verb", text: "before, historical: fēcissēs" },
          { k: "verb", text: "rogat quid fēcerīs: what you (sg.) did" },
          { k: "verb", text: "rogāvit quid fēcissēs: had done" }
        ]
      },
      questions: [
        { id: "c30-before-1", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [v("Rogant", "rogō", "they ask"), pr("quis", "nom", "quis", "who"), n("librum", "acc", "liber"), T(P(vq("scrīpserit", "scrībō", "write", "subjunctive"), "."))],
          translation: "They ask who <b>wrote</b> the book.",
          options: meanings([["did", "wrote"], ["now", "is writing"], ["had", "had written"], ["will", "will write"]]), answer: "did",
          whyNot: {
            now: "“Is writing” would be the present subjunctive, <i>scrībat</i>.",
            had: "“Had written” would be <i>scrīpsisset</i>, after a past main verb.",
            will: "“Will write” would be <i>scrīptūrus sit</i>."
          },
          clues: [
            { say: "The stem is <i>scrīps-</i>, from the third part.", eliminates: "now" },
            { say: "<i>Rogant</i> is present: a primary tense.", eliminates: "had" }
          ],
          why: "The perfect subjunctive after a primary main verb tells an earlier time: “They ask who <b>wrote</b> the book.”" },
        { id: "c30-before-2", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [v("Nesciēbam", "nesciō", "I did not know"), pr("quis", "nom", "quis", "who"), pr("hoc", "acc", "hic", "this"), T(P(vq("fēcisset", "faciō", "do", "subjunctive"), "."))],
          translation: "I did not know who <b>had done</b> this.",
          options: meanings([["had", "had done"], ["then", "was doing"], ["now", "does"], ["would", "would do"]]), answer: "had",
          whyNot: {
            then: "“Was doing” would be the imperfect subjunctive, <i>faceret</i>.",
            now: "“Does” would be <i>faciat</i>, after a present main verb.",
            would: "“Would do” would be <i>factūrus esset</i>."
          },
          clues: [
            { say: "<i>Fēcisse</i>, “to have done”, is inside the form.", eliminates: "then" },
            { say: "<i>Nesciēbam</i> is past: <b>-bā-</b>.", eliminates: "now" }
          ],
          why: "The pluperfect subjunctive after a past main verb tells an earlier time still: “who <b>had done</b> this”." },
        { id: "c30-before-3", type: "choice", shuffle: true,
          prompt: "<i>Sciō quid faciās.</i> The doing is over. Which form replaces <i>faciās</i>?",
          options: forms(["fēcerīs", "fēcissēs", "facerēs", "fēcistī"]), answer: "fēcerīs",
          whyNot: {
            "fēcissēs": "<i>Fēcissēs</i> is the pluperfect. It follows a past main verb, not <i>sciō</i>.",
            "facerēs": "<i>Facerēs</i> is the imperfect: the same time as a past main verb.",
            "fēcistī": "<i>Fēcistī</i> is the indicative. An indirect question takes the subjunctive."
          },
          clues: [
            { say: "<i>Sciō</i> is present: a primary tense.", eliminates: "fēcissēs" },
            { say: "<b>-istī</b> is an ending of the indicative.", eliminates: "fēcistī" }
          ],
          why: "After a primary main verb the earlier time is the perfect subjunctive, <i>fēc-</i> + <b>-erīs</b>: “I know what you (sg.) did.”" },
        { id: "c30-before-4", type: "choice", shuffle: true, gap: true,
          prompt: "“Father asked what the boy <u>had drunk</u>.”" + GAP_PROMPT,
          words: [n("Pater", "nom", "pater"), v("rogāvit", "rogō", "asked"), pr("quid", "acc", "quis", "what"), n("puer", "nom", "puer"), T(P(sv("bibisset", "bibō", "had drunk"), "."))],
          translation: "Father asked what the boy <b>had drunk</b>.",
          options: forms(["bibisset", "biberit", "biberet", "biberat"]), answer: "bibisset",
          whyNot: {
            "biberit": "<i>Biberit</i> is the perfect subjunctive. It follows a present main verb, not <i>rogāvit</i>.",
            "biberet": "<i>Biberet</i> is the imperfect: “what the boy was drinking”.",
            "biberat": "<i>Biberat</i> is the indicative. An indirect question takes the subjunctive."
          },
          clues: [
            { say: "<i>Rogāvit</i> is past: a historical tense.", eliminates: "biberit" },
            { say: "A form with <b>-era-</b> states a fact.", eliminates: "biberat" }
          ],
          why: "“Had drunk” is earlier than “asked”: the pluperfect subjunctive, <i>bibisse</i> + <b>-t</b>." },
        { id: "c30-before-5", type: "choice", shuffle: true,
          prompt: "<i>Rogāvit quid fēcissem.</i> When did the doing happen?",
          options: meanings([["before", "Before the asking"], ["same", "At the time of the asking"], ["after", "After the asking"], ["never", "It did not happen"]]), answer: "before",
          whyNot: {
            same: "The same time would be the imperfect: <i>quid facerem</i>.",
            after: "A later time would be <i>quid factūrus essem</i>.",
            never: "The clause asks what was done. Something was done."
          },
          clues: [
            { say: "<i>Fēcisse</i> means “to have done”.", eliminates: "same" },
            { say: "No future participle stands in the clause.", eliminates: "after" }
          ],
          why: "The pluperfect subjunctive tells a time earlier than the main verb: “He asked what I <b>had done</b>.”" },
        { id: "c30-before-6", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [iv("Dīc", "dīcō", "tell!"), pr("mihi", "dat", "ego", "to me"), UBI(), T(P(vq("fuerīs", "sum", "be", "subjunctive"), "."))],
          translation: "Tell me where <b>you (sg.) have been</b>!",
          options: meanings([["been", "you (sg.) have been"], ["now", "you (sg.) are"], ["had", "you (sg.) had been"], ["will", "you (sg.) will be"]]), answer: "been",
          whyNot: {
            now: "“You (sg.) are” would be the present subjunctive, <i>sīs</i>.",
            had: "“Had been” would be <i>fuissēs</i>, after a past main verb.",
            will: "“Will be” would be <i>futūrus sīs</i>."
          },
          clues: [
            { say: "The stem is <i>fu-</i>, from the third part.", eliminates: "now" },
            { say: "An order, <i>dīc</i>, speaks of now: a primary tense.", eliminates: "had" }
          ],
          why: "<i>Fuerīs</i> is the perfect subjunctive of <i>sum</i>. After a primary main verb it tells an earlier time: “where <b>you (sg.) have been</b>”." },
        { id: "c30-before-7", type: "choice", shuffle: true,
          prompt: LATIN("He told why the thief had come"),
          options: forms(["Nārrāvit cūr fūr vēnisset", "Nārrāvit cūr fūr vēnerit", "Nārrāvit cūr fūr venīret", "Nārrat cūr fūr vēnisset"]), answer: "Nārrāvit cūr fūr vēnisset",
          whyNot: {
            "Nārrāvit cūr fūr vēnerit": "<i>Vēnerit</i> is the perfect subjunctive. After the past <i>nārrāvit</i> comes the pluperfect.",
            "Nārrāvit cūr fūr venīret": "<i>Venīret</i> is the imperfect: “why the thief was coming”.",
            "Nārrat cūr fūr vēnisset": "<i>Nārrat</i> is “he tells”. “He told” is <i>nārrāvit</i>."
          },
          clues: [
            { say: "“Told” is a past tense.", eliminates: "Nārrat cūr fūr vēnisset" },
            { say: "“Had come” is earlier than “told”.", eliminates: "Nārrāvit cūr fūr venīret" }
          ],
          why: "A past main verb and an earlier action: the pluperfect subjunctive, <i>vēnisse</i> + <b>-t</b>." },
        { id: "c30-before-8", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [v("Nesciō", "nesciō", "I do not know"), CUR(), S(n("puer", "nom", "puer")), T(P(vq("laudātus sit", "laudō", "praise", "passive subjunctive"), "."))],
          translation: "I do not know why the boy <b>was praised</b>.",
          options: meanings([["was", "was praised"], ["now", "is being praised"], ["had", "had been praised"], ["act", "praised someone"]]), answer: "was",
          whyNot: {
            now: "“Is being praised” would be the present subjunctive passive, <i>laudētur</i>.",
            had: "“Had been praised” would be <i>laudātus esset</i>, after a past main verb.",
            act: "The participle with <i>sit</i> is passive: the boy gets the praise."
          },
          clues: [
            { say: "A participle with a form of <i>sum</i> is passive.", eliminates: "act" },
            { say: "<i>Nesciō</i> is present: a primary tense.", eliminates: "had" }
          ],
          why: "<i>Laudātus sit</i> is the perfect subjunctive passive. After a primary main verb it tells an earlier time: “why the boy <b>was praised</b>”." },
        { id: "c30-before-9", type: "choice", shuffle: true,
          prompt: "<i>… quid in viā vīdissent.</i> Which main verb fits?",
          options: forms(["Nārrāvērunt", "Nārrant", "Nārrābunt", "Nārrāte"]), answer: "Nārrāvērunt",
          whyNot: {
            "Nārrant": "<i>Nārrant</i> is present. After it the earlier time would be <i>vīderint</i>.",
            "Nārrābunt": "<i>Nārrābunt</i> is future. After it the earlier time would be <i>vīderint</i>.",
            "Nārrāte": "<i>Nārrāte</i> is an order for now. After it the clause would have <i>vīderītis</i>."
          },
          clues: [
            { say: "<b>-bu-</b> marks the future.", eliminates: "Nārrābunt" },
            { say: "An order speaks of now, not of the past.", eliminates: "Nārrāte" }
          ],
          why: "<i>Vīdissent</i> is pluperfect, so the main verb is past: “They told what they had seen in the road.”" },
        { id: "c30-before-10", type: "choice", shuffle: true, gap: true,
          prompt: "“You (sg.) will know who <u>used up</u> the money.”" + GAP_PROMPT,
          words: [v("Sciēs", "sciō", "you (sg.) will know"), pr("quis", "nom", "quis", "who"), n("pecūniam", "acc", "pecūnia"), T(P(sv("cōnsūmpserit", "cōnsūmō", "used up"), "."))],
          translation: "You (sg.) will know who <b>used up</b> the money.",
          options: forms(["cōnsūmpserit", "cōnsūmpsisset", "cōnsūmat", "cōnsūmpsit"]), answer: "cōnsūmpserit",
          whyNot: {
            "cōnsūmpsisset": "<i>Cōnsūmpsisset</i> is the pluperfect. It follows a past main verb, not <i>sciēs</i>.",
            "cōnsūmat": "<i>Cōnsūmat</i> is the present subjunctive: “who is using up”.",
            "cōnsūmpsit": "<i>Cōnsūmpsit</i> is the indicative. An indirect question takes the subjunctive."
          },
          clues: [
            { say: "<i>Sciēs</i> is future: a primary tense.", eliminates: "cōnsūmpsisset" },
            { say: "“Used up” is over and done.", eliminates: "cōnsūmat" }
          ],
          why: "After a primary main verb an earlier action takes the perfect subjunctive: <i>cōnsūmps-</i> + <b>-erit</b>." },
        { id: "c30-before-11", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [v("Rogāvit", "rogō", "he asked"), AB("ā"), AFTER(pr("quō", "abl", "quis", "by whom"), "ā"), S(n("dōnum", "nom", "dōnum")), T(P(vq("missum esset", "mittō", "send", "passive subjunctive"), "."))],
          translation: "He asked by whom the gift <b>had been sent</b>.",
          options: meanings([["had", "had been sent"], ["then", "was being sent"], ["act", "had sent it"], ["would", "would be sent"]]), answer: "had",
          whyNot: {
            then: "“Was being sent” would be the imperfect subjunctive passive, <i>mitterētur</i>.",
            act: "The participle with <i>esset</i> is passive: the gift gets the action.",
            would: "“Would be sent” tells a later time. The participle <i>missum</i> tells a finished action."
          },
          clues: [
            { say: "A participle with a form of <i>sum</i> is passive.", eliminates: "act" },
            { say: "<i>Missum</i> is a perfect participle: the sending is over.", eliminates: "then" }
          ],
          why: "<i>Missum esset</i> is the pluperfect subjunctive passive: earlier than the past <i>rogāvit</i>. “By whom the gift <b>had been sent</b>”." },
        { id: "c30-before-12", type: "choice", shuffle: true,
          prompt: "Which pair tells a time before the main verb?",
          options: forms(["fēcerit, fēcisset", "faciat, faceret", "faciet, fēcerat", "facit, fēcit"]), answer: "fēcerit, fēcisset",
          whyNot: {
            "faciat, faceret": "The present and imperfect subjunctive tell the same time as the main verb.",
            "faciet, fēcerat": "<i>Faciet</i> and <i>fēcerat</i> are indicative: a future and a pluperfect.",
            "facit, fēcit": "<i>Facit</i> and <i>fēcit</i> are indicative: “he does”, “he did”."
          },
          clues: [
            { say: "<i>Faciat</i> and <i>faceret</i> tell the same time.", eliminates: "faciat, faceret" },
            { say: "<i>Facit</i> and <i>fēcit</i> state facts.", eliminates: "facit, fēcit" }
          ],
          why: "The perfect subjunctive (primary) and the pluperfect (historical) both tell an earlier time: “did”, “had done”." },
        { id: "c30-before-13", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [v("Rogāvērunt", "rogō", "they asked"), UBI(), T(P(vq("fuissem", "sum", "be", "subjunctive"), "."))],
          translation: "They asked where <b>I had been</b>.",
          options: meanings([["had", "I had been"], ["then", "I was"], ["now", "I am"], ["would", "I would be"]]), answer: "had",
          whyNot: {
            then: "“I was” would be the imperfect subjunctive, <i>essem</i>.",
            now: "“I am” would be <i>sim</i>, after a present main verb.",
            would: "“I would be” would be <i>futūrus essem</i>."
          },
          clues: [
            { say: "<i>Fuisse</i>, “to have been”, is inside the form.", eliminates: "then" },
            { say: "<i>Rogāvērunt</i> is past.", eliminates: "now" }
          ],
          why: "<i>Fuissem</i> is the pluperfect subjunctive of <i>sum</i>: a time before the past <i>rogāvērunt</i>. “Where <b>I had been</b>”." },
        { id: "c30-before-14", type: "choice", shuffle: true,
          prompt: LATIN("I know why my friend went away"),
          options: forms(["Sciō cūr amīcus discesserit", "Sciō cūr amīcus discessisset", "Sciō cūr amīcus discēdat", "Sciō cūr amīcus discessit"]), answer: "Sciō cūr amīcus discesserit",
          whyNot: {
            "Sciō cūr amīcus discessisset": "<i>Discessisset</i> is the pluperfect. It follows a past main verb, not <i>sciō</i>.",
            "Sciō cūr amīcus discēdat": "<i>Discēdat</i> is the present subjunctive: “why my friend is going away”.",
            "Sciō cūr amīcus discessit": "<i>Discessit</i> is the indicative. An indirect question takes the subjunctive."
          },
          clues: [
            { say: "“I know” is present: a primary tense.", eliminates: "Sciō cūr amīcus discessisset" },
            { say: "“Went away” is over and done.", eliminates: "Sciō cūr amīcus discēdat" }
          ],
          why: "A primary main verb and an earlier action: the perfect subjunctive, <i>discess-</i> + <b>-erit</b>." }
      ]
    },
    /* ============================ FILE 9 ============================ */
    {
      id: "c30-after", n: 9, title: "A Later Time", notebook: "c30-sequence-secondary",
      blurb: "Rogat quid factūrus sīs: what you (sg.) will do.",
      briefing: [
        { mood: "wave",
          say: "The subjunctive has no future. For a later time Latin takes the future participle with a form of <i>sum</i>: <i>factūrus sit</i>." },
        { mood: "point", show: "recap",
          say: "After a primary main verb the participle stands with <b>sim</b>: “will do”. After a historical one with <b>essem</b>: “would do”." },
        { mood: "think",
          say: "The participle agrees with the subject: <i>factūrus sit</i> of a man, <i>factūra sit</i> of a woman, <i>factūrī sint</i> of several." },
        { mood: "search", point: "notebook",
          say: "Now each sequence has three times: the same, before, after. <i>Faciat, fēcerit, factūrus sit.</i> Both rows are in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "later, primary: factūrus sit, will do" },
          { k: "verb", text: "later, historical: factūrus esset" },
          { k: "verb", text: "rogāvit quid factūrus essem: would do" },
          { k: "verb", text: "the participle agrees: factūra, factūrī" },
          { k: "verb", text: "faciat, fēcerit, factūrus sit" }
        ]
      },
      questions: [
        { id: "c30-after-1", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [v("Rogat", "rogō", "he asks"), pr("quid", "acc", "quis", "what"), T(P(vq("factūrus sīs", "faciō", "do", "subjunctive"), "."))],
          translation: "He asks what <b>you (sg.) will do</b>.",
          options: meanings([["will", "you (sg.) will do"], ["now", "you (sg.) are doing"], ["did", "you (sg.) did"], ["would", "you (sg.) would do"]]), answer: "will",
          whyNot: {
            now: "“Are doing” would be the present subjunctive, <i>faciās</i>.",
            did: "“Did” would be the perfect subjunctive, <i>fēcerīs</i>.",
            would: "“Would do” has <i>essēs</i>, after a past main verb: <i>factūrus essēs</i>."
          },
          clues: [
            { say: "<i>Factūrus</i> is a future participle.", eliminates: "did" },
            { say: "<i>Rogat</i> is present: a primary tense.", eliminates: "would" }
          ],
          why: "The future participle with <i>sīs</i> tells a later time after a primary main verb: “what <b>you (sg.) will do</b>”." },
        { id: "c30-after-2", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [v("Nesciēbāmus", "nesciō", "we did not know"), QUANDO(), T(P(vq("ventūra esset", "veniō", "come", "subjunctive"), "."))],
          translation: "We did not know when <b>she would come</b>.",
          options: meanings([["would", "she would come"], ["then", "she was coming"], ["had", "she had come"], ["will", "she will come"]]), answer: "would",
          whyNot: {
            then: "“Was coming” would be the imperfect subjunctive, <i>venīret</i>.",
            had: "“Had come” would be the pluperfect, <i>vēnisset</i>.",
            will: "“Will come” has <i>sit</i>, after a present main verb: <i>ventūra sit</i>."
          },
          clues: [
            { say: "<i>Ventūra</i> is a future participle.", eliminates: "had" },
            { say: "<i>Nesciēbāmus</i> is past: <b>-bā-</b>.", eliminates: "will" }
          ],
          why: "The future participle with <i>esset</i> tells a later time after a past main verb. <i>Ventūra</i> is feminine: “when <b>she would come</b>”." },
        { id: "c30-after-3", type: "choice", shuffle: true,
          prompt: "<i>Sciō quid faciat.</i> The doing is still to come. Which form replaces <i>faciat</i>?",
          options: forms(["factūrus sit", "factūrus esset", "fēcerit", "faciet"]), answer: "factūrus sit",
          whyNot: {
            "factūrus esset": "<i>Factūrus esset</i> follows a past main verb, not <i>sciō</i>.",
            "fēcerit": "<i>Fēcerit</i> is the perfect subjunctive: an earlier time, “what he did”.",
            "faciet": "<i>Faciet</i> is the future indicative. An indirect question takes the subjunctive."
          },
          clues: [
            { say: "<i>Sciō</i> is present: a primary tense.", eliminates: "factūrus esset" },
            { say: "The stem <i>fēc-</i> tells a finished action.", eliminates: "fēcerit" }
          ],
          why: "The subjunctive has no future, so Latin uses the future participle with <i>sit</i>: “I know what he will do.”" },
        { id: "c30-after-4", type: "choice", shuffle: true,
          prompt: "Which two parts make “would do” in an indirect question?",
          options: meanings([["later", "Future participle and essem"], ["done", "Perfect participle and essem"], ["sim", "Future participle and sim"], ["stem", "Infinitive and an ending"]]), answer: "later",
          whyNot: {
            done: "The perfect participle with <i>essem</i> is the pluperfect passive: <i>laudātus essem</i>.",
            sim: "With <i>sim</i> the participle follows a primary main verb: “will do”.",
            stem: "The infinitive with an ending is the imperfect subjunctive: the same time, not a later one."
          },
          clues: [
            { say: "“Would” follows a past main verb.", eliminates: "sim" },
            { say: "A perfect participle tells a finished action.", eliminates: "done" }
          ],
          why: "A later time after a past main verb: the future participle with the imperfect subjunctive of <i>sum</i>, as in <i>factūrus essem</i>." },
        { id: "c30-after-5", type: "choice", shuffle: true, gap: true,
          prompt: "“I ask when <u>they will come</u>.”" + GAP_PROMPT,
          words: [v("Rogō", "rogō", "I ask"), QUANDO(), T(P(sv("ventūrī sint", "veniō", "they will come"), "."))],
          translation: "I ask when <b>they will come</b>.",
          options: forms(["ventūrī sint", "ventūrus sit", "ventūrī essent", "vēnerint"]), answer: "ventūrī sint",
          whyNot: {
            "ventūrus sit": "<i>Ventūrus sit</i> is singular: one person will come. “They” needs the plural.",
            "ventūrī essent": "<i>Ventūrī essent</i> follows a past main verb, not <i>rogō</i>.",
            "vēnerint": "<i>Vēnerint</i> is the perfect subjunctive: “when they came”."
          },
          clues: [
            { say: "“They” is plural.", eliminates: "ventūrus sit" },
            { say: "<i>Rogō</i> is present: a primary tense.", eliminates: "ventūrī essent" }
          ],
          why: "A later time after a primary main verb: the future participle, plural to match “they”, with <i>sint</i>." },
        { id: "c30-after-6", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Māter", "nom", "māter"), v("rogāvit", "rogō", "asked"), UBI(), T(P(vq("mānsūrī essēmus", "(re)maneō", "stay", "subjunctive"), "."))],
          translation: "Mother asked where <b>we would stay</b>.",
          options: meanings([["would", "we would stay"], ["then", "we were staying"], ["had", "we had stayed"], ["will", "we will stay"]]), answer: "would",
          whyNot: {
            then: "“Were staying” would be the imperfect subjunctive, <i>manērēmus</i>.",
            had: "“Had stayed” would be the pluperfect, <i>mānsissēmus</i>.",
            will: "“Will stay” has <i>sīmus</i>, after a present main verb."
          },
          clues: [
            { say: "<i>Mānsūrī</i> is a future participle.", eliminates: "had" },
            { say: "<i>Rogāvit</i> is past: a historical tense.", eliminates: "will" }
          ],
          why: "The future participle with <i>essēmus</i> tells a later time after a past main verb: “where <b>we would stay</b>”." },
        { id: "c30-after-7", type: "choice", shuffle: true,
          prompt: "<i>… quid āctūrī essent.</i> Which main verb fits?",
          options: forms(["Dīxērunt", "Dīcunt", "Dīcent", "Dīcite"]), answer: "Dīxērunt",
          whyNot: {
            "Dīcunt": "<i>Dīcunt</i> is present. After it a later time would be <i>āctūrī sint</i>.",
            "Dīcent": "<i>Dīcent</i> is future. After it a later time would be <i>āctūrī sint</i>.",
            "Dīcite": "<i>Dīcite</i> is an order for now. After it the clause would have <i>āctūrī sītis</i>."
          },
          clues: [
            { say: "An order speaks of now, not of the past.", eliminates: "Dīcite" },
            { say: "The future is a primary tense.", eliminates: "Dīcent" }
          ],
          why: "<i>Essent</i> shows the historical sequence, so the main verb is past: “They said what they would do.”" },
        { id: "c30-after-8", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Nēmō", "nom", "nēmō"), v("scit", "sciō", "knows"), pr("quid", "acc", "quis", "what"), n("puer", "nom", "puer"), T(P(vq("dictūrus sit", "dīcō", "say", "subjunctive"), "."))],
          translation: "No one knows what the boy <b>will say</b>.",
          options: meanings([["will", "will say"], ["now", "is saying"], ["did", "said"], ["would", "would say"]]), answer: "will",
          whyNot: {
            now: "“Is saying” would be the present subjunctive, <i>dīcat</i>.",
            did: "“Said” would be the perfect subjunctive, <i>dīxerit</i>.",
            would: "“Would say” has <i>esset</i>, after a past main verb."
          },
          clues: [
            { say: "<i>Dictūrus</i> is a future participle.", eliminates: "did" },
            { say: "<i>Scit</i> is present: a primary tense.", eliminates: "would" }
          ],
          why: "The future participle with <i>sit</i> tells a later time after a primary main verb: “what the boy <b>will say</b>”." },
        { id: "c30-after-9", type: "choice", shuffle: true,
          prompt: "Which form tells a later time after <i>rogāvī</i>?",
          options: forms(["lēctūrus esset", "lēctūrus sit", "lēgisset", "legeret"]), answer: "lēctūrus esset",
          whyNot: {
            "lēctūrus sit": "<i>Lēctūrus sit</i> follows a present or future main verb, not <i>rogāvī</i>.",
            "lēgisset": "<i>Lēgisset</i> is the pluperfect: an earlier time, “had read”.",
            "legeret": "<i>Legeret</i> is the imperfect: the same time, “was reading”."
          },
          clues: [
            { say: "<i>Rogāvī</i>, “I asked”, is past.", eliminates: "lēctūrus sit" },
            { say: "<i>Lēgisse</i> means “to have read”.", eliminates: "lēgisset" }
          ],
          why: "After a past main verb the later time is the future participle with <i>esset</i>: “I asked what he would read.”" },
        { id: "c30-after-10", type: "choice", shuffle: true,
          prompt: SAYS("Nesciō quid āctūrus sim"),
          options: meanings([["will", "I do not know what I will do"], ["now", "I do not know what I am doing"], ["did", "I do not know what I did"], ["would", "I did not know what I would do"]]), answer: "will",
          whyNot: {
            now: "“Am doing” would be the present subjunctive, <i>agam</i>.",
            did: "“Did” would be the perfect subjunctive, <i>ēgerim</i>.",
            would: "“Did not know” and “would do” need a past main verb and <i>essem</i>."
          },
          clues: [
            { say: "<i>Āctūrus</i> is a future participle.", eliminates: "did" },
            { say: "<i>Nesciō</i> is present.", eliminates: "would" }
          ],
          why: "<i>Āctūrus sim</i>: the future participle of <i>agō</i> with <i>sim</i>. A later time after a primary main verb: “what I will do”." },
        { id: "c30-after-11", type: "choice", shuffle: true, gap: true,
          prompt: "“I asked what the girl <u>would do</u>.”" + GAP_PROMPT,
          words: [v("Rogāvī", "rogō", "I asked"), pr("quid", "acc", "quis", "what"), n("puella", "nom", "puella"), T(P(sv("āctūra esset", "agō", "would do"), "."))],
          translation: "I asked what the girl <b>would do</b>.",
          options: forms(["āctūra esset", "āctūrus esset", "āctūra sit", "ēgisset"]), answer: "āctūra esset",
          whyNot: {
            "āctūrus esset": "<i>Āctūrus</i> is masculine. <i>Puella</i> is feminine: <i>āctūra</i>.",
            "āctūra sit": "<i>Āctūra sit</i> follows a present main verb, not <i>rogāvī</i>.",
            "ēgisset": "<i>Ēgisset</i> is the pluperfect: “what the girl had done”."
          },
          clues: [
            { say: "The participle agrees with <i>puella</i>.", eliminates: "āctūrus esset" },
            { say: "<i>Rogāvī</i> is past: a historical tense.", eliminates: "āctūra sit" }
          ],
          why: "A later time after a past main verb: the future participle, feminine to match <i>puella</i>, with <i>esset</i>." },
        { id: "c30-after-12", type: "choice", shuffle: true,
          prompt: "Which row is the same time, before and after, in primary sequence?",
          options: forms(["agat, ēgerit, āctūrus sit", "ageret, ēgisset, āctūrus esset", "agat, ageret, ēgerit", "agit, ēgit, aget"]), answer: "agat, ēgerit, āctūrus sit",
          whyNot: {
            "ageret, ēgisset, āctūrus esset": "That is the row of the historical sequence, after a past main verb.",
            "agat, ageret, ēgerit": "<i>Ageret</i> belongs to the historical sequence, and no form here tells a later time.",
            "agit, ēgit, aget": "Those are indicatives. An indirect question takes the subjunctive."
          },
          clues: [
            { say: "<i>Ageret</i> follows a past main verb.", eliminates: "agat, ageret, ēgerit" },
            { say: "<i>Agit</i>, <i>ēgit</i>, <i>aget</i> state facts.", eliminates: "agit, ēgit, aget" }
          ],
          why: "Primary sequence: the present subjunctive for the same time, the perfect for before, the future participle with <i>sit</i> for after." },
        { id: "c30-after-13", type: "choice", shuffle: true,
          prompt: "<i>Dictūrus sit</i>: what is <i>dictūrus</i>?",
          options: meanings([["later", "A future participle"], ["done", "A perfect participle"], ["stem", "An infinitive"], ["main", "A main verb"]]), answer: "later",
          whyNot: {
            done: "The perfect participle is <i>dictus</i>, without <b>-ūr-</b>.",
            stem: "The infinitive is <i>dīcere</i>. <i>Dictūrus</i> has the endings of an adjective.",
            main: "The helping verb <i>sit</i> carries the person. <i>Dictūrus</i> agrees like an adjective."
          },
          clues: [
            { say: "<b>-ūr-</b> stands before the ending.", eliminates: "done" },
            { say: "It ends like <i>bonus</i>.", eliminates: "stem" }
          ],
          why: "<b>-ūr-</b> marks the future active participle: <i>dictūrus</i>, “going to say”. With <i>sit</i> it tells a later time." },
        { id: "c30-after-14", type: "choice", shuffle: true,
          prompt: LATIN("Tell me what you (sg.) will do!"),
          options: forms(["Dīc mihi quid factūrus sīs", "Dīc mihi quid faciās", "Dīc mihi quid factūrus essēs", "Dīc mihi quid faciēs"]), answer: "Dīc mihi quid factūrus sīs",
          whyNot: {
            "Dīc mihi quid faciās": "<i>Faciās</i> is the present subjunctive: “what you (sg.) are doing”.",
            "Dīc mihi quid factūrus essēs": "<i>Essēs</i> follows a past main verb. An order speaks of now.",
            "Dīc mihi quid faciēs": "<i>Faciēs</i> is the future indicative. An indirect question takes the subjunctive."
          },
          clues: [
            { say: "“Will do” is a later time.", eliminates: "Dīc mihi quid faciās" },
            { say: "An order is a primary main verb.", eliminates: "Dīc mihi quid factūrus essēs" }
          ],
          why: "A later time after a primary main verb: the future participle with <i>sīs</i>." }
      ]
    },
    /* ============================ FILE 10 ============================ */
    {
      id: "c30-whether", n: 10, title: "The Asking Words", notebook: "c30-perf-active-2",
      blurb: "Unde, quantus, uter, utrum … an: the asking words.",
      briefing: [
        { mood: "wave",
          say: "Every question word can open an indirect question. You know <i>quis</i>, <i>quid</i>, <i>cūr</i>, <i>ubi</i>, <i>quandō</i> and <i>quot</i>." },
        { mood: "point", show: "recap",
          say: "Three are new: <i>unde</i>, “from where”; <i>quantus</i>, “how great, how much”; and the pair <i>utrum … an</i>, “whether … or”." },
        { mood: "think",
          say: "<i>Utrum … an</i> asks which of two things is true: <i>Rogat utrum maneās an discēdās</i>, “He asks whether you (sg.) stay or go away.”" },
        { mood: "search", point: "notebook",
          say: "<i>Quantus</i> agrees with its noun like <i>magnus</i>: <i>quanta urbs</i>, <i>quantum perīculum</i>. The verb forms are in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "unde: from where" },
          { k: "verb", text: "quantus, -a, -um: how great, how much" },
          { k: "verb", text: "utrum … an: whether … or" },
          { k: "verb", text: "uter, utra, utrum: which of two" },
          { k: "verb", text: "quot: how many; quam: how" }
        ]
      },
      questions: [
        { id: "c30-whether-1", type: "choice", shuffle: true, gap: true,
          prompt: "“He asks <u>from where</u> the sailor comes.”" + QWORD_PROMPT,
          words: [v("Quaerit", "quaerō", "he asks"), T(UNDE()), n("nauta", "nom", "nauta"), P(sv("veniat", "veniō", "comes"), ".")],
          translation: "He asks <b>from where</b> the sailor comes.",
          options: forms(["unde", "ubi", "quandō", "cūr"]), answer: "unde",
          whyNot: {
            "ubi": "<i>Ubi</i> asks “where”: the place where something is.",
            "quandō": "<i>Quandō</i> asks “when”.",
            "cūr": "<i>Cūr</i> asks “why”."
          },
          clues: [
            { say: "The question is about a place, not a time.", eliminates: "quandō" },
            { say: "The question is about a place, not a reason.", eliminates: "cūr" }
          ],
          why: "The new word asks “from where”, the place something comes from: <i>Quaerit unde nauta veniat.</i>" },
        { id: "c30-whether-2", type: "choice", shuffle: true,
          prompt: MEANS("quantus"),
          options: meanings([["great", "how large, how great, how much"], ["many", "how many"], ["such", "so large, so great"], ["two", "which of two"]]), answer: "great",
          whyNot: {
            many: "“How many” is <i>quot</i>, which never changes its form.",
            such: "“So large, so great” is <i>tantus</i>. <i>Quantus</i> asks the question.",
            two: "“Which of two” is <i>uter</i>."
          },
          clues: [
            { say: "<i>Quot</i> counts: “how many”.", eliminates: "many" },
            { say: "<i>Tantus</i> answers; this word asks.", eliminates: "such" }
          ],
          why: "<i>Quantus, quanta, quantum</i> asks about size or amount: “how large, how great, how much”. It agrees with its noun." },
        { id: "c30-whether-3", type: "choice", shuffle: true, gap: true,
          prompt: "“I ask <u>whether</u> you (sg.) stay or go away.”" + QWORD_PROMPT,
          words: [v("Rogō", "rogō", "I ask"), T(UTRUM()), sv("maneās", "(re)maneō", "you (sg.) stay"), AN(), P(sv("discēdās", "discēdō", "you (sg.) go away"), ".")],
          translation: "I ask <b>whether</b> you (sg.) stay or go away.",
          options: forms(["utrum", "uter", "ut", "unde"]), answer: "utrum",
          whyNot: {
            "uter": "<i>Uter</i> asks “which of two” people or things. It does not pair with <i>an</i>.",
            "ut": "<i>Ut</i> opens a purpose or a result. It does not mean “whether”.",
            "unde": "<i>Unde</i> asks “from where”."
          },
          clues: [
            { say: "<i>An</i>, “or”, needs its partner.", eliminates: "unde" },
            { say: "No purpose or result stands here.", eliminates: "ut" }
          ],
          why: "<i>Utrum … an</i>, “whether … or”, asks which of two things is true. Both verbs are subjunctive." },
        { id: "c30-whether-4", type: "choice", shuffle: true, gap: true,
          prompt: "“I do not know <u>which of the two</u> is coming.”" + QWORD_PROMPT,
          words: [v("Nesciō", "nesciō", "I do not know"), T(pr("uter", "nom", "uter", "which (of two)")), P(sv("veniat", "veniō", "is coming"), ".")],
          translation: "I do not know <b>which of the two</b> is coming.",
          options: forms(["uter", "quot", "quantus", "unde"]), answer: "uter",
          whyNot: {
            "quot": "<i>Quot</i> asks “how many”.",
            "quantus": "<i>Quantus</i> asks “how great, how much”.",
            "unde": "<i>Unde</i> asks “from where”."
          },
          clues: [
            { say: "The question is not about a number.", eliminates: "quot" },
            { say: "The question is not about a place.", eliminates: "unde" }
          ],
          why: "<i>Uter, utra, utrum</i> asks “which of two”. Here it is the subject of <i>veniat</i>." },
        { id: "c30-whether-5", type: "choice", shuffle: true,
          prompt: MEANS("utrum … an"),
          options: meanings([["whether", "whether … or"], ["both", "both … and"], ["neither", "neither … nor"], ["so", "so … as"]]), answer: "whether",
          whyNot: {
            both: "“Both … and” is <i>et … et</i>.",
            neither: "“Neither … nor” is <i>neque … neque</i>.",
            so: "“So … as” is <i>tam … quam</i>."
          },
          clues: [
            { say: "<i>Et … et</i> joins two things.", eliminates: "both" },
            { say: "<i>Tam … quam</i> compares two things.", eliminates: "so" }
          ],
          why: "<i>Utrum … an</i> opens a double indirect question. Both of its verbs are subjunctive." },
        { id: "c30-whether-6", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Magister", "nom", "magister"), v("rogat", "rogō", "asks"), QUOT(), n("librōs", "acc", "liber"), T(P(vq("habeās", "habeō", "have", "subjunctive"), "."))],
          translation: "The teacher asks how many books <b>you (sg.) have</b>.",
          options: meanings([["now", "you (sg.) have"], ["then", "you (sg.) had"], ["may", "you (sg.) may have"], ["to", "to have"]]), answer: "now",
          whyNot: {
            then: "“Had” would be <i>habērēs</i>, after a past main verb.",
            may: "English states an indirect question plainly, without “may”.",
            to: "“To have” is the infinitive <i>habēre</i>. <i>Habeās</i> has a person."
          },
          clues: [
            { say: "<i>Rogat</i> is present, and so is the clause.", eliminates: "then" },
            { say: "The ending <b>-s</b> gives the verb a person.", eliminates: "to" }
          ],
          why: "<i>Quot</i>, “how many”, opens the indirect question. <i>Habeās</i> is the present subjunctive: the plain “<b>you (sg.) have</b>”." },
        { id: "c30-whether-7", type: "choice", shuffle: true, gap: true,
          prompt: "“He asks <u>how much</u> money we have.”" + QWORD_PROMPT,
          words: [v("Rogat", "rogō", "he asks"), T(A(pr("quantam", "acc", "quantus", "how much"), "pecūniam")), n("pecūniam", "acc", "pecūnia"), P(sv("habeāmus", "habeō", "we have"), ".")],
          translation: "He asks <b>how much</b> money we have.",
          options: forms(["quantam", "quantus", "quantum", "quot"]), answer: "quantam",
          whyNot: {
            "quantus": "<i>Quantus</i> is nominative masculine. <i>Pecūniam</i> is accusative feminine.",
            "quantum": "<i>Quantum</i> is masculine or neuter. <i>Pecūniam</i> is feminine.",
            "quot": "<i>Quot</i> asks “how many”, a number. Money is an amount: “how much”."
          },
          clues: [
            { say: "<i>Pecūniam</i> is feminine.", eliminates: "quantum" },
            { say: "<i>Pecūniam</i> is accusative.", eliminates: "quantus" }
          ],
          why: "<i>Quantus</i> agrees with its noun like <i>magnus</i>: accusative singular feminine with <i>pecūniam</i>." },
        { id: "c30-whether-8", type: "choice", shuffle: true,
          prompt: LATIN("He asks whether they are coming or staying"),
          options: forms(["Rogat utrum veniant an maneant", "Rogat ut veniant an maneant", "Rogat utrum veniunt an manent", "Rogat uter veniant an maneant"]), answer: "Rogat utrum veniant an maneant",
          whyNot: {
            "Rogat ut veniant an maneant": "<i>Ut</i> does not pair with <i>an</i>. “Whether … or” is <i>utrum … an</i>.",
            "Rogat utrum veniunt an manent": "The verbs of an indirect question are subjunctive: <i>veniant</i>, <i>maneant</i>.",
            "Rogat uter veniant an maneant": "<i>Uter</i> asks “which of two”. It is no partner for <i>an</i>."
          },
          clues: [
            { say: "<i>Ut</i> opens a purpose or a result.", eliminates: "Rogat ut veniant an maneant" },
            { say: "Both verbs of the clause are subjunctive.", eliminates: "Rogat utrum veniunt an manent" }
          ],
          why: "<i>Utrum … an</i> with two subjunctives: “whether they are coming or staying”." },
        { id: "c30-whether-9", type: "choice", shuffle: true,
          prompt: LATIN("He learns who has the money"),
          options: forms(["Cognōscit quis pecūniam habeat", "Cognōscit quis pecūniam habet", "Cognōscit quem pecūnia habeat", "Rogat quis pecūniam habeat"]), answer: "Cognōscit quis pecūniam habeat",
          whyNot: {
            "Cognōscit quis pecūniam habet": "After <i>cognōscit quis</i> the verb is subjunctive: <i>habeat</i>, not <i>habet</i>.",
            "Cognōscit quem pecūnia habeat": "That asks “whom the money has”. “Who” as the subject is <i>quis</i>.",
            "Rogat quis pecūniam habeat": "<i>Rogat</i> is “he asks”. “He learns” is <i>cognōscit</i>."
          },
          clues: [
            { say: "“Who” does the having: a nominative.", eliminates: "Cognōscit quem pecūnia habeat" },
            { say: "“Learns” is not “asks”.", eliminates: "Rogat quis pecūniam habeat" }
          ],
          why: "<i>Cognōscō</i>, “become acquainted with, learn”, can bring an indirect question: <i>quis … habeat</i>, with the subjunctive." },
        { id: "c30-whether-10", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [v("Dubitō", "dubitō", "I doubt"), UTRUM(), n("amīcus", "nom", "amīcus"), T(vq("sit", "sum", "be", "subjunctive")), AN(), P(pr("hostis", "nom", "hostis", "an enemy"), ".")],
          translation: "I doubt whether <b>he is</b> a friend or an enemy.",
          options: meanings([["now", "he is"], ["then", "he was"], ["may", "he may be"], ["will", "he will be"]]), answer: "now",
          whyNot: {
            then: "“He was” would be <i>esset</i>, after a past main verb.",
            may: "English states an indirect question plainly, without “may”.",
            will: "“He will be” would be <i>futūrus sit</i>."
          },
          clues: [
            { say: "<i>Dubitō</i> is present, and so is the clause.", eliminates: "then" },
            { say: "No future participle stands in the clause.", eliminates: "will" }
          ],
          why: "<i>Dubitō utrum … an</i>: “I doubt whether … or”. <i>Sit</i> is the present subjunctive of <i>sum</i>: the plain “<b>he is</b>”." },
        { id: "c30-whether-11", type: "choice", shuffle: true, gap: true,
          prompt: "“He <u>asked</u> how great the danger was.”" + GAP_PROMPT,
          words: [T(v("Rogāvit", "rogō", "he asked")), A(pr("quantum", "nom", "quantus", "how great"), "perīculum"), n("perīculum", "nom", "perīculum"), P(sv("esset", "sum", "was"), ".")],
          translation: "<b>He asked</b> how great the danger was.",
          options: forms(["Rogāvit", "Rogat", "Rogābit", "Rogā"]), answer: "Rogāvit",
          whyNot: {
            "Rogat": "<i>Rogat</i> is present, “he asks”. After it the clause would have <i>sit</i>.",
            "Rogābit": "<i>Rogābit</i> is future, “he will ask”. After it the clause would have <i>sit</i>.",
            "Rogā": "<i>Rogā</i> is an order, “ask!”. After it the clause would have <i>sit</i>."
          },
          clues: [
            { say: "<b>-bi-</b> marks the future.", eliminates: "Rogābit" },
            { say: "An order speaks of now, not of the past.", eliminates: "Rogā" }
          ],
          why: "The perfect of <i>rogō</i> says “he asked”. The imperfect <i>esset</i> keeps step with it." },
        { id: "c30-whether-12", type: "choice", shuffle: true,
          prompt: "Which question word never changes its form?",
          options: forms(["quot", "quantus", "uter", "quis"]), answer: "quot",
          whyNot: {
            "quantus": "<i>Quantus</i> has the endings of <i>magnus</i>: <i>quanta</i>, <i>quantum</i>.",
            "uter": "<i>Uter</i> has three genders: <i>uter</i>, <i>utra</i>, <i>utrum</i>.",
            "quis": "<i>Quis</i> has cases: <i>cuius</i>, <i>cui</i>, <i>quem</i>."
          },
          clues: [
            { say: "<i>Quanta urbs</i>, <i>quantum perīculum</i>: that word agrees.", eliminates: "quantus" },
            { say: "<i>Quem</i> is an accusative of one of them.", eliminates: "quis" }
          ],
          why: "The word for “how many” has one form for every case and gender: <i>quot puerī</i>, <i>quot puellās</i>." },
        { id: "c30-whether-13", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [v("Sciēbant", "sciō", "they knew"), pr("quem", "acc", "quis", "whom"), n("rēx", "nom", "rēx"), T(P(vq("mīsisset", "mittō", "send", "subjunctive"), "."))],
          translation: "They knew whom the king <b>had sent</b>.",
          options: meanings([["had", "had sent"], ["then", "was sending"], ["now", "is sending"], ["would", "would send"]]), answer: "had",
          whyNot: {
            then: "“Was sending” would be the imperfect subjunctive, <i>mitteret</i>.",
            now: "“Is sending” would be <i>mittat</i>, after a present main verb.",
            would: "“Would send” would be <i>missūrus esset</i>."
          },
          clues: [
            { say: "<i>Mīsisse</i>, “to have sent”, is inside the form.", eliminates: "then" },
            { say: "<i>Sciēbant</i> is past: <b>-bā-</b>.", eliminates: "now" }
          ],
          why: "<i>Quem</i>, “whom”, is the object of <i>mīsisset</i>. The pluperfect subjunctive tells the earlier time: “whom the king <b>had sent</b>”." },
        { id: "c30-whether-14", type: "choice", shuffle: true, gap: true,
          prompt: "“Tell me <u>when</u> you (sg.) will come!”" + QWORD_PROMPT,
          words: [iv("Dīc", "dīcō", "tell!"), pr("mihi", "dat", "ego", "to me"), T(QUANDO()), P(sv("ventūrus sīs", "veniō", "you (sg.) will come"), ".")],
          translation: "Tell me <b>when</b> you (sg.) will come!",
          options: forms(["quandō", "quot", "quam", "unde"]), answer: "quandō",
          whyNot: {
            "quot": "<i>Quot</i> asks “how many”.",
            "quam": "<i>Quam</i> asks “how”, with an adjective or adverb: <i>quam bene</i>.",
            "unde": "<i>Unde</i> asks “from where”."
          },
          clues: [
            { say: "The question is about a time, not a number.", eliminates: "quot" },
            { say: "The question is about a time, not a place.", eliminates: "unde" }
          ],
          why: "The word for “when” opens the clause. With the future participle and <i>sīs</i>: “when you (sg.) will come”." }
      ]
    },
    /* ============================ FILE 11 ============================ */
    {
      id: "c30-which", n: 11, title: "Which Clause Is It?", notebook: "c30-plupf-active-2",
      blurb: "A question word, ut, or an infinitive: tell them apart.",
      briefing: [
        { mood: "wave",
          say: "A verb of saying or knowing can bring two things. A statement takes the infinitive: <i>Dīcit puerum venīre</i>, “He says that the boy is coming.”" },
        { mood: "point", show: "recap",
          say: "A question takes a question word and the subjunctive: <i>Dīcit quis veniat</i>, “He says who is coming.”" },
        { mood: "think",
          say: "And <i>ut</i> with the subjunctive is still a purpose, or after a sign word a result. Look at the first word of the clause." },
        { mood: "search", point: "notebook",
          say: "A relative clause is none of these: <i>liber quem legis</i>, “the book that you (sg.) are reading”, has an indicative. See your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "accusative + infinitive: a statement" },
          { k: "verb", text: "question word + subjunctive: a question" },
          { k: "verb", text: "ut + subjunctive: a purpose" },
          { k: "verb", text: "tam … ut + subjunctive: a result" },
          { k: "verb", text: "quī, quae, quod + indicative: relative" }
        ]
      },
      questions: [
        { id: "c30-which-1", type: "choice", shuffle: true,
          prompt: "<i>Dīcit puerum venīre.</i> What follows <i>dīcit</i>?",
          options: meanings([["said", "An indirect statement"], ["asked", "An indirect question"], ["aim", "A purpose clause"], ["outcome", "A result clause"]]), answer: "said",
          whyNot: {
            asked: "An indirect question opens with a question word and has a subjunctive.",
            aim: "A purpose clause opens with <i>ut</i> or <i>nē</i>.",
            outcome: "A result clause follows a sign word and opens with <i>ut</i>."
          },
          clues: [
            { say: "No question word stands in the sentence.", eliminates: "asked" },
            { say: "No <i>ut</i> stands in the sentence.", eliminates: "aim" }
          ],
          why: "An accusative, <i>puerum</i>, and an infinitive, <i>venīre</i>: an indirect statement. “He says that the boy is coming.”" },
        { id: "c30-which-2", type: "sentence", shuffle: true, prompt: USE_PROMPT,
          words: [v("Dīcit", "dīcō", "he says"), pr("quis", "nom", "quis", "who"), T(P(vq("veniat", "veniō", "come", "subjunctive"), "."))],
          translation: "He says who <b>is coming</b>.",
          options: uses30(), answer: "iq",
          whyNot: {
            purp: "A purpose clause opens with <i>ut</i> or <i>nē</i>. This clause opens with <i>quis</i>, “who”.",
            res: "A result clause follows a sign word and opens with <i>ut</i>.",
            fact: "A fact would be <i>venit</i>. <i>Veniat</i> has the subjunctive’s <b>-ia-</b>."
          },
          clues: [
            { say: "The clause opens with a question word.", eliminates: "purp" },
            { say: "No sign word like <i>tam</i> stands in the sentence.", eliminates: "res" }
          ],
          why: "<i>Dīcit</i> with a question word and a subjunctive: an indirect question. With an infinitive it would be a statement: <i>Dīcit puerum venīre</i>." },
        { id: "c30-which-3", type: "sentence", shuffle: true, prompt: USE_PROMPT,
          words: [v("Laudō", "laudō", "I praise"), n("librum", "acc", "liber"), REL("quem", "acc", "which, that", "librum"), T(P(vq("legis", "legō", "read"), "."))],
          translation: "I praise the book that <b>you (sg.) are reading</b>.",
          options: uses30(), answer: "fact",
          whyNot: {
            iq: "<i>Quem</i> points back to <i>librum</i>: “the book that …”. It asks nothing.",
            purp: "A purpose clause opens with <i>ut</i> or <i>nē</i> and has a subjunctive.",
            res: "A result clause follows a sign word and has a subjunctive."
          },
          clues: [
            { say: "<i>Quem</i> has a noun to point back to: <i>librum</i>.", eliminates: "iq" },
            { say: "No <i>ut</i> stands in the sentence.", eliminates: "purp" }
          ],
          why: "A relative clause tells more about a noun and keeps the indicative: <i>legis</i>. An indirect question has no noun to point back to." },
        { id: "c30-which-4", type: "choice", shuffle: true,
          prompt: LATIN("I know that you (sg.) are telling the truth"),
          options: forms(["Sciō tē vēritātem dīcere", "Sciō cūr vēritātem dīcās", "Sciō ut vēritātem dīcās", "Sciō tē vēritātem dīcis"]), answer: "Sciō tē vēritātem dīcere",
          whyNot: {
            "Sciō cūr vēritātem dīcās": "That is an indirect question: “I know why you (sg.) are telling the truth.”",
            "Sciō ut vēritātem dīcās": "<i>Ut</i> with the subjunctive is a purpose or a result. It reports no statement.",
            "Sciō tē vēritātem dīcis": "With the accusative <i>tē</i> the verb is an infinitive: <i>dīcere</i>."
          },
          clues: [
            { say: "“That …” reports a statement, not a question.", eliminates: "Sciō cūr vēritātem dīcās" },
            { say: "The accusative subject goes with an infinitive.", eliminates: "Sciō tē vēritātem dīcis" }
          ],
          why: "“I know that …” reports a statement: the accusative <i>tē</i> and the infinitive <i>dīcere</i>." },
        { id: "c30-which-5", type: "choice", shuffle: true,
          prompt: LATIN("He asks where his friends are"),
          options: forms(["Rogat ubi amīcī sint", "Rogat amīcōs esse", "Rogat ut amīcī sint", "Rogat ubi amīcī sunt"]), answer: "Rogat ubi amīcī sint",
          whyNot: {
            "Rogat amīcōs esse": "An accusative and an infinitive report a statement. “Where” needs a question word.",
            "Rogat ut amīcī sint": "<i>Ut</i> does not mean “where”. The question word is <i>ubi</i>.",
            "Rogat ubi amīcī sunt": "The verb of an indirect question is subjunctive: <i>sint</i>, not <i>sunt</i>."
          },
          clues: [
            { say: "“Where” is a question word in Latin too.", eliminates: "Rogat ut amīcī sint" },
            { say: "The clause’s verb is subjunctive.", eliminates: "Rogat ubi amīcī sunt" }
          ],
          why: "A question word, <i>ubi</i>, and the subjunctive <i>sint</i>: an indirect question after <i>rogat</i>." },
        { id: "c30-which-6", type: "sentence", shuffle: true, prompt: USE_PROMPT,
          words: [v("Vēnērunt", "veniō", "they came"), UT(), n("rēgem", "acc", "rēx"), T(P(vq("vidērent", "videō", "see", "subjunctive"), "."))],
          translation: "They came <b>to see</b> the king.",
          options: uses30(), answer: "purp",
          whyNot: {
            iq: "An indirect question opens with a question word. This clause opens with <i>ut</i>.",
            res: "A result needs a sign word like <i>tam</i> before <i>ut</i>. None stands here.",
            fact: "<i>Vidērent</i> is subjunctive: the infinitive <i>vidēre</i> with <b>-nt</b>."
          },
          clues: [
            { say: "No question word stands in the sentence.", eliminates: "iq" },
            { say: "No sign word stands before <i>ut</i>.", eliminates: "res" }
          ],
          why: "<i>Ut</i> with the subjunctive and no sign word: a purpose. After the past <i>vēnērunt</i> the subjunctive is imperfect." },
        { id: "c30-which-7", type: "sentence", shuffle: true, prompt: USE_PROMPT,
          words: [A(n("Tanta", "nom", "tantus"), "turba"), v("erat", "sum", "was"), n("turba", "nom", "turba"), UTR(), pr("nihil", "acc", "nihil", "nothing"), T(P(vq("vidērem", "videō", "see", "subjunctive"), "."))],
          translation: "The crowd was so great that <b>I saw</b> nothing.",
          options: uses30(), answer: "res",
          whyNot: {
            iq: "An indirect question opens with a question word. This clause opens with <i>ut</i>.",
            purp: "A purpose has no sign word. Here <i>tanta</i>, “so great”, points to the clause.",
            fact: "<i>Vidērem</i> is subjunctive: the infinitive <i>vidēre</i> with <b>-m</b>."
          },
          clues: [
            { say: "<i>Tanta</i>, “so great”, is a sign word.", eliminates: "purp" },
            { say: "No question word stands in the sentence.", eliminates: "iq" }
          ],
          why: "<i>Tanta … ut</i>: “so great … that”. The clause tells a result, and English states it plainly: “I saw nothing”." },
        { id: "c30-which-8", type: "choice", shuffle: true,
          prompt: "<i>Sciō quid faciat.</i> <i>Sciō eum hoc facere.</i> What is the difference?",
          options: meanings([["kinds", "A question, then a statement"], ["times", "A present, then a past"], ["people", "“I”, then “he”"], ["none", "None: both say the same"]]), answer: "kinds",
          whyNot: {
            times: "Both clauses speak of now: <i>faciat</i> and <i>facere</i> are both present.",
            people: "<i>Sciō</i>, “I know”, opens both sentences.",
            none: "“I know what he is doing” and “I know that he is doing this” are two different things."
          },
          clues: [
            { say: "<i>Sciō</i> opens both sentences.", eliminates: "people" },
            { say: "<i>Faciat</i> and <i>facere</i> are both present.", eliminates: "times" }
          ],
          why: "<i>Quid faciat</i> is an indirect question: “what he is doing”. <i>Eum hoc facere</i> is an indirect statement: “that he is doing this”." },
        { id: "c30-which-9", type: "choice", shuffle: true, gap: true,
          prompt: "“They tell that the thief <u>fled</u>.”" + GAP_PROMPT,
          words: [v("Nārrant", "nārrō", "they tell"), n("fūrem", "acc", "fūr"), T(P(inf("fūgisse", "fugiō", "to have fled"), "."))],
          translation: "They tell that the thief <b>fled</b>.",
          options: forms(["fūgisse", "fūgerit", "fūgit", "fūgisset"]), answer: "fūgisse",
          whyNot: {
            "fūgerit": "<i>Fūgerit</i> is the perfect subjunctive. It would need a question word.",
            "fūgit": "With the accusative <i>fūrem</i> the verb is an infinitive, not <i>fūgit</i>.",
            "fūgisset": "<i>Fūgisset</i> is the pluperfect subjunctive. A statement takes the infinitive."
          },
          clues: [
            { say: "<i>Fūrem</i> is accusative: the subject of an infinitive.", eliminates: "fūgit" },
            { say: "No question word and no <i>ut</i> stand here.", eliminates: "fūgerit" }
          ],
          why: "“That …” after <i>nārrant</i> is an indirect statement: the accusative <i>fūrem</i> with the perfect infinitive, “to have fled”." },
        { id: "c30-which-10", type: "choice", shuffle: true,
          prompt: "Which first word tells you that an indirect question is coming?",
          options: forms(["cūr", "ut", "nē", "tam"]), answer: "cūr",
          whyNot: {
            "ut": "<i>Ut</i> opens a purpose or a result.",
            "nē": "<i>Nē</i> opens a negative purpose.",
            "tam": "<i>Tam</i> is a sign word: it announces a result."
          },
          clues: [
            { say: "<i>Tam</i> announces a result.", eliminates: "tam" },
            { say: "<i>Nē</i> opens a negative purpose.", eliminates: "nē" }
          ],
          why: "A question word, here the one for “why”, opens an indirect question: <i>Rogat cūr veniās.</i>" },
        { id: "c30-which-11", type: "sentence", shuffle: true, prompt: MOOD_PROMPT,
          words: [v("Audiō", "audiō", "I hear"), pr("tē", "acc", "tū", "you (sg.)"), IN("in", "in"), AFTER(n("urbe", "abl", "urbs"), "in"), T(P(vq("manēre", "(re)maneō", "stay", "infinitive"), "."))],
          translation: "I hear that <b>you (sg.) are staying</b> in the city.",
          options: moods(), answer: "inf",
          whyNot: {
            ind: "The indicative would have a person: <i>manēs</i>. <i>Manēre</i> has none.",
            imp: "An order to one person would be <i>manē</i>.",
            subj: "A subjunctive would have a person: <i>manērēs</i>. This is the bare <i>manēre</i>."
          },
          clues: [
            { say: "The form has no personal ending.", eliminates: "ind" },
            { say: "No question word and no <i>ut</i> stand in the sentence.", eliminates: "subj" }
          ],
          why: "<i>Tē … manēre</i>: an accusative and an infinitive, an indirect statement. A question would have a question word and a subjunctive." },
        { id: "c30-which-12", type: "choice", shuffle: true,
          prompt: SAYS("Rogāvit cūr hoc dīxissem"),
          options: meanings([["reason", "He asked why I had said this"], ["that", "He said that I had said this"], ["to", "He asked me to say this"], ["now", "He asks why I say this"]]), answer: "reason",
          whyNot: {
            that: "“He said that …” would be <i>dīxit</i> with an accusative and an infinitive.",
            to: "“Asked me to say” would need <i>ut</i>. <i>Cūr</i> asks “why”.",
            now: "<i>Rogāvit</i> is past, and <i>dīxissem</i> is pluperfect: “had said”."
          },
          clues: [
            { say: "<i>Rogāvit</i> is a past tense.", eliminates: "now" },
            { say: "The clause opens with a question word, not <i>ut</i>.", eliminates: "to" }
          ],
          why: "<i>Rogāvit</i>, “he asked”; <i>cūr</i>, a question word; <i>dīxissem</i>, the pluperfect subjunctive: “He asked why I had said this.”" },
        { id: "c30-which-13", type: "sentence", shuffle: true, prompt: USE_PROMPT,
          words: [v("Quaesīvī", "quaerō", "I asked"), CUR(), S(n("liber", "nom", "liber")), NON(), T(P(vq("legerētur", "legō", "read", "passive subjunctive"), "."))],
          translation: "I asked why the book was not <b>being read</b>.",
          options: uses30(), answer: "iq",
          whyNot: {
            purp: "A purpose clause opens with <i>ut</i> or <i>nē</i>. This clause opens with <i>cūr</i>, “why”.",
            res: "A result clause follows a sign word and opens with <i>ut</i>.",
            fact: "A fact would be <i>legēbātur</i>. <i>Legerētur</i> is built on the infinitive <i>legere</i>."
          },
          clues: [
            { say: "The clause opens with a question word.", eliminates: "purp" },
            { say: "No sign word like <i>tam</i> stands in the sentence.", eliminates: "res" }
          ],
          why: "<i>Quaesīvī</i>, “I asked”, and <i>cūr</i>: an indirect question. Its verb is the imperfect subjunctive passive, after a past main verb." },
        { id: "c30-which-14", type: "choice", shuffle: true,
          prompt: LATIN("The teacher explains why we read"),
          options: forms(["Magister expōnit cūr legāmus", "Magister expōnit nōs legere", "Magister expōnit ut legāmus", "Magister expōnit cūr legimus"]), answer: "Magister expōnit cūr legāmus",
          whyNot: {
            "Magister expōnit nōs legere": "That is an indirect statement: “explains that we read”. “Why” needs a question word.",
            "Magister expōnit ut legāmus": "<i>Ut</i> does not mean “why”. The question word is <i>cūr</i>.",
            "Magister expōnit cūr legimus": "The verb of an indirect question is subjunctive: <i>legāmus</i>, not <i>legimus</i>."
          },
          clues: [
            { say: "“Why” is a question word in Latin too.", eliminates: "Magister expōnit ut legāmus" },
            { say: "An accusative and an infinitive report a statement.", eliminates: "Magister expōnit nōs legere" }
          ],
          why: "<i>Cūr</i> opens the indirect question, and the third conjugation’s subjunctive has <b>-a-</b>: <i>legāmus</i>." }
      ]
    },
    /* ============================ FILE 12 ============================ */
    {
      id: "c30-words", n: 12, title: "Thief and Honor: New Words", notebook: "c30-possum",
      blurb: "Honor, fūr, cēterī; fūrtim, mox, repente; minuō, rogō.",
      briefing: [
        { mood: "wave",
          say: "Words for a case, Detective. A <i>fūr</i> is a “thief”; <i>fūrtim</i> means “stealthily, secretly”; what is <i>fūrtīvus</i> is “secret, furtive”." },
        { mood: "point",
          say: "<i>Honor</i> is “honor, esteem”, also a “public office”. <i>Cēterī</i>, always plural, are “the rest”. <i>Vīvus</i> is “alive”; <i>rīdiculus</i>, “laughable”." },
        { mood: "think", show: "recap",
          say: "Time words: <i>mox</i>, “soon”; <i>prīmō</i>, “at first”; <i>repente</i>, “suddenly”. And a pair: <i>tantus … quantus</i>, “just as much … as”." },
        { mood: "point",
          say: "Verbs: <i>rogō</i>, “ask”; <i>dubitō</i>, “doubt, hesitate”; <i>bibō</i>, “drink”; <i>cōnsūmō</i>, “consume, use up”; <i>minuō</i>, “lessen, diminish”." },
        { mood: "search",
          say: "<i>Cognōscō</i> is “become acquainted with, learn”. <i>Comprehendō</i> is “grasp, seize” and “understand”. <i>Expōnō</i> is “set forth, explain”." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "honor (honor, office); fūr (thief)" },
          { k: "nom", text: "cēterī (the rest); vīvus (alive)" },
          { k: "nom", text: "rīdiculus (laughable); fūrtīvus (secret)" },
          { k: "verb", text: "mox (soon); repente (suddenly)" },
          { k: "verb", text: "rogō (ask); dubitō (doubt); bibō (drink)" },
          { k: "verb", text: "minuō (lessen); expōnō (explain)" }
        ]
      },
      questions: [
        { id: "c30-words-1", type: "choice", shuffle: true,
          prompt: "Which word means “the rest, the others”?",
          options: forms(["cēterī", "omnēs", "multī", "paucī"]), answer: "cēterī",
          whyNot: {
            "omnēs": "<i>Omnēs</i> are “all”.",
            "multī": "<i>Multī</i> are “many”.",
            "paucī": "<i>Paucī</i> are “few”."
          },
          clues: [
            { say: "English “multitude” comes from <i>multus</i>.", eliminates: "multī" },
            { say: "<i>Paucī</i> are only “a few”.", eliminates: "paucī" }
          ],
          why: "<i>Cēterī, cēterae, cētera</i> is always plural: “the remaining, the rest, the others”. <i>Et cētera</i> is “and the rest”." },
        { id: "c30-words-2", type: "choice", shuffle: true,
          prompt: "<i>Honor</i> is “honor, esteem”. What else can it mean?",
          options: meanings([["rank", "a public office"], ["money", "money, wealth"], ["fame", "rumor, report; fame"], ["duty", "duty, service"]]), answer: "rank",
          whyNot: {
            money: "“Money” is <i>pecūnia</i>.",
            fame: "“Rumor, report; fame” is <i>fāma</i>.",
            duty: "“Duty, service” is <i>officium</i>."
          },
          clues: [
            { say: "<i>Officium</i> is the word for “duty”.", eliminates: "duty" },
            { say: "<i>Pecūnia</i> is the word for “money”.", eliminates: "money" }
          ],
          why: "A Roman’s <i>honor</i> was also a “public office”. The offices that Romans were elected to were called <i>honōrēs</i>." },
        { id: "c30-words-3", type: "choice", shuffle: true,
          prompt: MEANS("fūrtīvus"),
          options: meanings([["hidden", "secret, furtive"], ["swift", "swift, quick, rapid"], ["bright", "clear, bright; famous"], ["sure", "definite, sure, certain"]]), answer: "hidden",
          whyNot: {
            swift: "“Swift, quick, rapid” is <i>celer</i>.",
            bright: "“Clear, bright; famous” is <i>clārus</i>.",
            sure: "“Definite, sure, certain” is <i>certus</i>."
          },
          clues: [
            { say: "<i>Celer</i> gives English “accelerate”.", eliminates: "swift" },
            { say: "<i>Certus</i> gives English “certain”.", eliminates: "sure" }
          ],
          why: "<i>Fūrtīvus</i> comes from <i>fūr</i>, “thief”: done the way a thief works, “secret, furtive”." },
        { id: "c30-words-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The thief comes <u>stealthily</u> into the house.”" + WORD_PROMPT,
          words: [n("Fūr", "nom", "fūr"), T(x("fūrtim", "fūrtim", "stealthily")), IN("in", "into"), AFTER(n("casam", "acc", "casa"), "in"), P(v("venit", "veniō", "comes"), ".")],
          translation: "The thief comes <b>stealthily</b> into the house.",
          options: forms(["fūrtim", "repente", "mox", "saepe"]), answer: "fūrtim",
          whyNot: {
            "repente": "<i>Repente</i> is “suddenly”.",
            "mox": "<i>Mox</i> is “soon”.",
            "saepe": "<i>Saepe</i> is “often”."
          },
          clues: [
            { say: "The gap tells how, not how often.", eliminates: "saepe" },
            { say: "The gap tells how, not when.", eliminates: "mox" }
          ],
          why: "<i>Fūrtim</i>, “stealthily, secretly”, is the adverb of <i>fūr</i>: the way a thief comes." },
        { id: "c30-words-5", type: "choice", shuffle: true,
          prompt: "Which word means “soon”?",
          options: forms(["mox", "nūper", "diū", "numquam"]), answer: "mox",
          whyNot: {
            "nūper": "<i>Nūper</i> is “recently”.",
            "diū": "<i>Diū</i> is “long, for a long time”.",
            "numquam": "<i>Numquam</i> is “never”."
          },
          clues: [
            { say: "<i>Nūper</i> looks back, not forward.", eliminates: "nūper" },
            { say: "<i>Numquam</i> says “not ever”.", eliminates: "numquam" }
          ],
          why: "The little word for “soon” often stands with a future: <i>Mox amīcus veniet</i>, “The friend will come soon.”" },
        { id: "c30-words-6", type: "choice", shuffle: true,
          prompt: MEANS("prīmō"),
          options: meanings([["start", "at first, at the beginning"], ["last", "at last, finally"], ["next", "thereupon, next, then"], ["again", "again, a second time"]]), answer: "start",
          whyNot: {
            last: "“At last, finally” is <i>dēnique</i>.",
            next: "“Thereupon, next, then” is <i>deinde</i>.",
            again: "“Again, a second time” is <i>iterum</i>."
          },
          clues: [
            { say: "<i>Dēnique</i> closes a story.", eliminates: "last" },
            { say: "<i>Iterum</i> counts a second time.", eliminates: "again" }
          ],
          why: "<i>Prīmō</i> comes from <i>prīmus</i>, “first”: “at first, at the beginning”." },
        { id: "c30-words-7", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Suddenly</u> all laughed.”" + WORD_PROMPT,
          words: [T(x("Repente", "repente", "suddenly")), pr("omnēs", "nom", "omnis", "all"), P(v("rīsērunt", "rīdeō", "laughed"), ".")],
          translation: "<b>Suddenly</b> all laughed.",
          options: forms(["Repente", "Prīmō", "Mox", "Diū"]), answer: "Repente",
          whyNot: {
            "Prīmō": "<i>Prīmō</i> is “at first”.",
            "Mox": "<i>Mox</i> is “soon”.",
            "Diū": "<i>Diū</i> is “long, for a long time”."
          },
          clues: [
            { say: "<i>Diū</i> tells how long.", eliminates: "Diū" },
            { say: "<i>Prīmō</i> comes from <i>prīmus</i>, “first”.", eliminates: "Prīmō" }
          ],
          why: "The word for “suddenly” tells of a thing that happens all at once, with no warning." },
        { id: "c30-words-8", type: "choice", shuffle: true,
          prompt: "Which word means “alive, living”?",
          options: forms(["vīvus", "vīta", "vīvō", "novus"]), answer: "vīvus",
          whyNot: {
            "vīta": "<i>Vīta</i> is the noun: “life”.",
            "vīvō": "<i>Vīvō</i> is the verb: “I live”.",
            "novus": "<i>Novus</i> is “new”."
          },
          clues: [
            { say: "“Alive” describes: the word is an adjective, not a verb.", eliminates: "vīvō" },
            { say: "<i>Vīta</i> is a noun of the first declension.", eliminates: "vīta" }
          ],
          why: "The adjective has <b>-us, -a, -um</b>. It belongs with <i>vīvō</i>, “live”, and <i>vīta</i>, “life”." },
        { id: "c30-words-9", type: "choice", shuffle: true,
          prompt: MEANS("rīdiculus"),
          options: meanings([["funny", "laughable, ridiculous"], ["pleasant", "pleasant, delightful"], ["foolish", "foolish"], ["happy", "happy, fortunate"]]), answer: "funny",
          whyNot: {
            pleasant: "“Pleasant, delightful” is <i>iūcundus</i>.",
            foolish: "“Foolish” is <i>stultus</i>.",
            happy: "“Happy, fortunate” is <i>beātus</i>."
          },
          clues: [
            { say: "<i>Stultus</i> is the word for “foolish”.", eliminates: "foolish" },
            { say: "<i>Beātus</i> is the word for “happy”.", eliminates: "happy" }
          ],
          why: "<i>Rīdiculus</i> comes from <i>rīdeō</i>, “laugh”: what makes people laugh is “laughable, ridiculous”." },
        { id: "c30-words-10", type: "choice", shuffle: true, gap: true,
          prompt: "“He has <u>just as much</u> trust as I do.”" + WORD_PROMPT,
          words: [T(A(pr("Tantam", "acc", "tantus", "just as much"), "fidem")), n("fidem", "acc", "fidēs"), v("habet", "habeō", "he has"), A(pr("quantam", "acc", "quantus", "as"), "fidem"), P(pr("ego", "nom", "ego", "I"), ".")],
          translation: "He has <b>just as much</b> trust as I do.",
          options: forms(["Tantam", "Tam", "Ita", "Multam"]), answer: "Tantam",
          whyNot: {
            "Tam": "<i>Tam</i>, “so”, goes with an adjective or an adverb, not with a noun.",
            "Ita": "<i>Ita</i>, “so, thus”, goes with a verb.",
            "Multam": "<i>Multam</i> is “much”. The partner of <i>quantam</i> is a form of <i>tantus</i>."
          },
          clues: [
            { say: "<i>Quantam</i> needs its partner.", eliminates: "Multam" },
            { say: "<i>Fidem</i> is a noun, and the gap’s word agrees with it.", eliminates: "Tam" }
          ],
          why: "<i>Tantus … quantus</i>: “just as much … as”. Both agree with <i>fidem</i>: accusative singular feminine." },
        { id: "c30-words-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The students <u>understand</u> the book.”" + WORD_PROMPT,
          words: [n("Discipulī", "nom", "discipulus"), n("librum", "acc", "liber"), T(P(v("comprehendunt", "comprehendō", "understand"), "."))],
          translation: "The students <b>understand</b> the book.",
          options: forms(["comprehendunt", "cōnsūmunt", "minuunt", "expōnunt"]), answer: "comprehendunt",
          whyNot: {
            "cōnsūmunt": "<i>Cōnsūmunt</i> is “they consume, they use up”.",
            "minuunt": "<i>Minuunt</i> is “they lessen, they diminish”.",
            "expōnunt": "<i>Expōnunt</i> is “they set forth, they explain”."
          },
          clues: [
            { say: "English “consume” comes from <i>cōnsūmō</i>.", eliminates: "cōnsūmunt" },
            { say: "English “diminish” is a cousin of <i>minuō</i>.", eliminates: "minuunt" }
          ],
          why: "<i>Comprehendō</i> is “grasp, seize”, and so “comprehend, understand”: the mind grasps the book." },
        { id: "c30-words-12", type: "choice", shuffle: true,
          prompt: MEANS("minuō"),
          options: meanings([["shrink", "lessen, diminish"], ["grow", "nourish, support, increase"], ["change", "change, alter"], ["hold", "hold, keep, possess"]]), answer: "shrink",
          whyNot: {
            grow: "“Nourish, support, increase” is <i>alō</i>.",
            change: "“Change, alter” is <i>mūtō</i>.",
            hold: "“Hold, keep, possess” is <i>teneō</i>."
          },
          clues: [
            { say: "<i>Mūtō</i> gives English “mutation”.", eliminates: "change" },
            { say: "<i>Alō</i> makes things greater, not smaller.", eliminates: "grow" }
          ],
          why: "<i>Minuō</i> is “lessen, diminish”, a cousin of <i>minor</i>, “smaller”, and of English “minus”." },
        { id: "c30-words-13", type: "choice", shuffle: true,
          prompt: MEANS("dubitō"),
          options: meanings([["waver", "doubt, hesitate"], ["ask", "ask"], ["think", "think, ponder, consider"], ["fear", "fear, be afraid of"]]), answer: "waver",
          whyNot: {
            ask: "“Ask” is <i>rogō</i>.",
            think: "“Think, ponder, consider” is <i>cōgitō</i>.",
            fear: "“Fear, be afraid of” is <i>timeō</i>."
          },
          clues: [
            { say: "<i>Rogō</i> is this chapter’s verb for a question.", eliminates: "ask" },
            { say: "<i>Timeō</i> gives English “timid”.", eliminates: "fear" }
          ],
          why: "<i>Dubitō</i> is “doubt”; with an infinitive, “hesitate”: <i>Amīcus nōn dubitat venīre</i>, “The friend does not hesitate to come.”" },
        { id: "c30-words-14", type: "choice", shuffle: true,
          prompt: "<i>Cognōscō</i> is “I learn”. What does the perfect <i>cognōvī</i> mean?",
          options: meanings([["sure", "I know"], ["blank", "I do not know"], ["later", "I will learn"], ["teach", "I teach"]]), answer: "sure",
          whyNot: {
            blank: "“I do not know” is <i>nesciō</i>.",
            later: "“I will learn” is the future, <i>cognōscam</i>.",
            teach: "“I teach” is <i>doceō</i>."
          },
          clues: [
            { say: "The perfect looks back: the learning is done.", eliminates: "later" },
            { say: "<i>Doceō</i> is the verb for a teacher.", eliminates: "teach" }
          ],
          why: "Whoever has learned a thing knows it. So the perfect <i>cognōvī</i>, “I have learned”, means “I know”." }
      ]
    },
    /* ============================ FILE 13 ============================ */
    {
      id: "c30-final", n: 13, title: "Final Files: Chapter 30", notebook: "c30-sequence-primary",
      blurb: "The chapter, mixed.",
      briefing: [
        { mood: "wave",
          say: "The last file of chapter 30, Detective: two new tenses of the subjunctive, and the question inside a sentence." },
        { mood: "point",
          say: "The perfect subjunctive is the perfect stem with <b>-erim</b>; the pluperfect is the perfect infinitive with an ending: <i>laudāverim</i>, <i>laudāvissem</i>." },
        { mood: "think", show: "recap",
          say: "The passive takes two words: <i>laudātus sim</i>, <i>laudātus essem</i>. A question word and a subjunctive make an indirect question: <i>Rogat quid faciās</i>." },
        { mood: "point", point: "notebook",
          say: "The clause keeps step. After a present: <i>faciat</i>, <i>fēcerit</i>. After a past: <i>faceret</i>, <i>fēcisset</i>. Your <b>Notebook</b> has the charts." },
        { mood: "search",
          say: "Let’s close the chapter." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "perfect stem + -erim: laudāverim, ēgerim" },
          { k: "verb", text: "perfect infinitive + ending: laudāvissem" },
          { k: "verb", text: "passive: laudātus sim, laudātus essem" },
          { k: "verb", text: "rogat quid faciat, fēcerit, factūrus sit" },
          { k: "verb", text: "rogāvit quid faceret, fēcisset" }
        ]
      },
      questions: [
        { id: "c30-final-1", type: "choice", shuffle: true,
          prompt: BUILDPF("cōnsūmō, cōnsūmere, cōnsūmpsī", "they"),
          options: forms(["cōnsūmpserint", "cōnsūmpsissent", "cōnsūmant", "cōnsūmpsērunt"]), answer: "cōnsūmpserint",
          whyNot: {
            "cōnsūmpsissent": "<i>Cōnsūmpsissent</i> is the pluperfect: the perfect infinitive with <b>-nt</b>.",
            "cōnsūmant": "<i>Cōnsūmant</i> is the present subjunctive, with <b>-a-</b>.",
            "cōnsūmpsērunt": "<i>Cōnsūmpsērunt</i> is the perfect indicative, “they used up”."
          },
          clues: [
            { say: "The third part, <i>cōnsūmpsī</i>, gives the stem.", eliminates: "cōnsūmant" },
            { say: "<b>-ērunt</b> states a plain fact.", eliminates: "cōnsūmpsērunt" }
          ],
          why: "<i>Cōnsūmpsī</i> less <b>-ī</b> is <i>cōnsūmps-</i>. The third person plural adds <b>-erint</b>." },
        { id: "c30-final-2", type: "sentence", shuffle: true, prompt: USE_PROMPT,
          words: [iv("Expōne", "expōnō", "explain!"), CUR(), T(P(vq("dubitēs", "dubitō", "hesitate", "subjunctive"), "."))],
          translation: "Explain why <b>you (sg.) hesitate</b>!",
          options: uses30(), answer: "iq",
          whyNot: {
            purp: "A purpose clause opens with <i>ut</i> or <i>nē</i>. This clause opens with <i>cūr</i>, “why”.",
            res: "A result clause follows a sign word and opens with <i>ut</i>.",
            fact: "A fact would be <i>dubitās</i>. <i>Dubitēs</i> has the subjunctive’s <b>-ē-</b>."
          },
          clues: [
            { say: "The clause opens with a question word.", eliminates: "purp" },
            { say: "No sign word like <i>tam</i> stands in the sentence.", eliminates: "res" }
          ],
          why: "<i>Cūr</i> and the subjunctive <i>dubitēs</i>: an indirect question after the order <i>expōne</i>, “explain!”" },
        { id: "c30-final-3", type: "choice", shuffle: true,
          prompt: BUILDPL("minuō, minuere, minuī", "you (sg.)"),
          options: forms(["minuissēs", "minuerīs", "minuerēs", "minuerās"]), answer: "minuissēs",
          whyNot: {
            "minuerīs": "<i>Minuerīs</i> is the perfect subjunctive: the stem <i>minu-</i> with <b>-erīs</b>.",
            "minuerēs": "<i>Minuerēs</i> is the infinitive <i>minuere</i> with <b>-s</b>: the imperfect subjunctive.",
            "minuerās": "<i>Minuerās</i> is the pluperfect indicative, “you (sg.) had lessened”."
          },
          clues: [
            { say: "<i>Minuere</i>, the present infinitive, is inside one of them.", eliminates: "minuerēs" },
            { say: "<b>-erā-</b> marks a plain fact of the past.", eliminates: "minuerās" }
          ],
          why: "<i>Minuī</i> gives the perfect infinitive <i>minuisse</i>. With <b>-s</b> it is the pluperfect subjunctive." },
        { id: "c30-final-4", type: "choice", shuffle: true, gap: true,
          prompt: "“I know what the boys <u>drank</u>.”" + GAP_PROMPT,
          words: [v("Sciō", "sciō", "I know"), pr("quid", "acc", "quis", "what"), n("puerī", "nom", "puer"), T(P(sv("biberint", "bibō", "drank"), "."))],
          translation: "I know what the boys <b>drank</b>.",
          options: forms(["biberint", "cōnsūmpserint", "bibissent", "bibērunt"]), answer: "biberint",
          whyNot: {
            "cōnsūmpserint": "<i>Cōnsūmpserint</i> is “used up”, from <i>cōnsūmō</i>. “Drank” is <i>bibō</i>.",
            "bibissent": "The pluperfect follows a past main verb. <i>Sciō</i> is present.",
            "bibērunt": "An indirect question takes the subjunctive, not the indicative <i>bibērunt</i>."
          },
          clues: [
            { say: "<i>Cōnsūmō</i> is “use up”, not “drink”.", eliminates: "cōnsūmpserint" },
            { say: "<i>Sciō</i> is present.", eliminates: "bibissent" }
          ],
          why: "After a present main verb an earlier time takes the perfect subjunctive: <i>bibī</i>, from <i>bibō</i> “drink”, gives <i>biberint</i>." },
        { id: "c30-final-5", type: "choice", shuffle: true,
          prompt: "Which word means “thief”?",
          options: forms(["fūr", "fūrtim", "fūrtīvus", "honor"]), answer: "fūr",
          whyNot: {
            "fūrtim": "<i>Fūrtim</i> is the adverb: “stealthily, secretly”.",
            "fūrtīvus": "<i>Fūrtīvus</i> is the adjective: “secret, furtive”.",
            "honor": "<i>Honor</i> is “honor, esteem” or a “public office”."
          },
          clues: [
            { say: "The word is a noun, not an adverb.", eliminates: "fūrtim" },
            { say: "The word is a noun, not an adjective.", eliminates: "fūrtīvus" }
          ],
          why: "The noun of the third declension, with the genitive <i>fūris</i>. <i>Fūrtim</i> and <i>fūrtīvus</i> are built on it." },
        { id: "c30-final-6", type: "choice", shuffle: true, gap: true,
          prompt: "“I do not know whether he laughs <u>or</u> is afraid.”" + WORD_PROMPT,
          words: [v("Nesciō", "nesciō", "I do not know"), UTRUM(), sv("rīdeat", "rīdeō", "he laughs"), T(AN()), P(sv("timeat", "timeō", "is afraid"), ".")],
          translation: "I do not know whether he laughs <b>or</b> is afraid.",
          options: forms(["an", "aut", "et", "ut"]), answer: "an",
          whyNot: {
            "aut": "<i>Aut</i> is “or” between two things. After <i>utrum</i> the “or” of a question is <i>an</i>.",
            "et": "<i>Et</i> is “and”.",
            "ut": "<i>Ut</i> opens a purpose or a result."
          },
          clues: [
            { say: "The gap’s word means “or”, not “and”.", eliminates: "et" },
            { say: "No purpose or result stands here.", eliminates: "ut" }
          ],
          why: "<i>Utrum … an</i>: “whether … or”. In a double question the “or” is <i>an</i>, not <i>aut</i>." },
        { id: "c30-final-7", type: "choice", shuffle: true,
          prompt: "<i>expōnō, expōnere, exposuī, expositum</i>: its perfect subjunctive passive for “they”?",
          options: forms(["expositī sint", "expositī sunt", "exposuerint", "expositī essent"]), answer: "expositī sint",
          whyNot: {
            "expositī sunt": "<i>Expositī sunt</i> is indicative, “they were explained”.",
            "exposuerint": "<i>Exposuerint</i> is active: the stem <i>exposu-</i> with <b>-erint</b>.",
            "expositī essent": "<i>Expositī essent</i> is the pluperfect: its helping verb is <i>essent</i>."
          },
          clues: [
            { say: "The passive needs the participle, from the fourth part.", eliminates: "exposuerint" },
            { say: "<i>Sunt</i> states a fact.", eliminates: "expositī sunt" }
          ],
          why: "The fourth part gives <i>expositus</i>, plural <i>expositī</i>. With <b>sint</b> it is the perfect subjunctive passive." },
        { id: "c30-final-8", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [v("Rogant", "rogō", "they ask"), AB("ā"), AFTER(pr("quō", "abl", "quis", "by whom"), "ā"), S(n("fūr", "nom", "fūr")), T(P(vq("comprehēnsus sit", "comprehendō", "arrest", "passive subjunctive"), "."))],
          translation: "They ask by whom the thief <b>was arrested</b>.",
          options: meanings([["done", "was arrested"], ["now", "is being arrested"], ["had", "had been arrested"], ["will", "will be arrested"]]), answer: "done",
          whyNot: {
            now: "“Is being arrested” would be the present, <i>comprehendātur</i>.",
            had: "“Had been arrested” would be <i>comprehēnsus esset</i>, after a past main verb.",
            will: "“Will be arrested” is a later time. The participle with <i>sit</i> looks back."
          },
          clues: [
            { say: "The participle <i>comprehēnsus</i> tells of a finished act.", eliminates: "now" },
            { say: "<i>Rogant</i> is present, so the helping verb is <i>sit</i>.", eliminates: "had" }
          ],
          why: "<i>Comprehēnsus sit</i> is the perfect subjunctive passive: an earlier time after the present <i>rogant</i>. <i>Ā quō</i>: “by whom”." },
        { id: "c30-final-9", type: "choice", shuffle: true,
          prompt: SAYS("Rogāvī cūr rīsissent"),
          options: meanings([["had", "I asked why they had laughed"], ["then", "I asked why they were laughing"], ["now", "I ask why they laughed"], ["to", "I asked them to laugh"]]), answer: "had",
          whyNot: {
            then: "“Were laughing” would be the imperfect subjunctive, <i>rīdērent</i>.",
            now: "<i>Rogāvī</i> is the perfect: “I asked”, not “I ask”.",
            to: "“Asked them to laugh” would need <i>ut</i>. <i>Cūr</i> asks “why”."
          },
          clues: [
            { say: "<i>Rīsisse</i>, “to have laughed”, is inside the form.", eliminates: "then" },
            { say: "<b>-āvī</b> marks the perfect of <i>rogō</i>.", eliminates: "now" }
          ],
          why: "<i>Rīsissent</i> is the pluperfect subjunctive: an earlier time after a past main verb. “I asked why they had laughed.”" },
        { id: "c30-final-10", type: "sentence", shuffle: true, prompt: USE_PROMPT,
          words: [TAM("Tam"), x("fūrtim", "fūrtim", "stealthily"), v("ēgit", "agō", "he acted"), UTR(), pr("nēmō", "nom", "nēmō", "no one"), T(P(vq("audīret", "audiō", "hear", "subjunctive"), "."))],
          translation: "He acted so stealthily that no one <b>heard</b>.",
          options: uses30(), answer: "res",
          whyNot: {
            iq: "An indirect question opens with a question word. This clause opens with <i>ut</i>.",
            purp: "A purpose has no sign word. Here <i>tam</i>, “so”, points to the clause.",
            fact: "<i>Audīret</i> is subjunctive: the infinitive <i>audīre</i> with <b>-t</b>."
          },
          clues: [
            { say: "<i>Tam</i>, “so”, is a sign word.", eliminates: "purp" },
            { say: "No question word stands in the sentence.", eliminates: "iq" }
          ],
          why: "<i>Tam … ut</i>: “so … that”. The clause tells a result, and after the past <i>ēgit</i> its subjunctive is imperfect." },
        { id: "c30-final-11", type: "choice", shuffle: true, gap: true,
          prompt: "“They asked why the others <u>were laughing</u>.”" + GAP_PROMPT,
          words: [v("Rogāvērunt", "rogō", "they asked"), CUR(), pr("cēterī", "nom", "cēterī", "the others"), T(P(sv("rīdērent", "rīdeō", "were laughing"), "."))],
          translation: "They asked why the others <b>were laughing</b>.",
          options: forms(["rīdērent", "rīdeant", "rīsissent", "rīdēbant"]), answer: "rīdērent",
          whyNot: {
            "rīdeant": "<i>Rīdeant</i> is present. After the past <i>rogāvērunt</i> the clause needs a past subjunctive.",
            "rīsissent": "<i>Rīsissent</i> is pluperfect: “had laughed”, an earlier time.",
            "rīdēbant": "An indirect question takes the subjunctive, not the indicative <i>rīdēbant</i>."
          },
          clues: [
            { say: "<i>Rogāvērunt</i> is past.", eliminates: "rīdeant" },
            { say: "“Were laughing”: the same time as the asking.", eliminates: "rīsissent" }
          ],
          why: "After a past main verb the same time takes the imperfect subjunctive: the infinitive <i>rīdēre</i> with <b>-nt</b>." },
        { id: "c30-final-12", type: "choice", shuffle: true,
          prompt: LATIN("Tell me what you (sg.) have learned!"),
          options: forms(["Dīc mihi quid cognōverīs", "Dīc mihi quid cognōvistī", "Dīc mihi quid cognōvissēs", "Dīc mihi ut cognōscās"]), answer: "Dīc mihi quid cognōverīs",
          whyNot: {
            "Dīc mihi quid cognōvistī": "The verb of an indirect question is subjunctive: <i>cognōverīs</i>, not <i>cognōvistī</i>.",
            "Dīc mihi quid cognōvissēs": "The pluperfect follows a past main verb. <i>Dīc</i> is an order: primary sequence.",
            "Dīc mihi ut cognōscās": "<i>Ut</i> opens a purpose: “so that you (sg.) may learn”. “What” is <i>quid</i>."
          },
          clues: [
            { say: "An order speaks of now: primary sequence.", eliminates: "Dīc mihi quid cognōvissēs" },
            { say: "“What” is a question word.", eliminates: "Dīc mihi ut cognōscās" }
          ],
          why: "<i>Quid</i> opens the indirect question. After an order, an earlier time takes the perfect subjunctive: <i>cognōverīs</i>." },
        { id: "c30-final-13", type: "sentence", shuffle: true, prompt: USE_PROMPT,
          words: [n("Librōs", "acc", "liber"), v("legunt", "legō", "they read"), UT(), pr("multa", "acc", "multus", "many things"), T(P(vq("cognōscant", "(cog)nōscō", "learn", "subjunctive"), "."))],
          translation: "They read books <b>to learn</b> many things.",
          options: uses30(), answer: "purp",
          whyNot: {
            iq: "An indirect question opens with a question word. This clause opens with <i>ut</i>.",
            res: "A result needs a sign word like <i>tam</i> before <i>ut</i>. None stands here.",
            fact: "A fact would be <i>cognōscunt</i>. <i>Cognōscant</i> has the subjunctive’s <b>-a-</b>."
          },
          clues: [
            { say: "No question word stands in the sentence.", eliminates: "iq" },
            { say: "No sign word stands before <i>ut</i>.", eliminates: "res" }
          ],
          why: "<i>Ut</i> with the subjunctive and no sign word: a purpose. After the present <i>legunt</i> the subjunctive is present." },
        { id: "c30-final-14", type: "choice", shuffle: true, gap: true,
          prompt: "“I know what the others <u>will do</u>.”" + GAP_PROMPT,
          words: [v("Sciō", "sciō", "I know"), pr("quid", "acc", "quis", "what"), pr("cēterī", "nom", "cēterī", "the others"), T(P(sv("factūrī sint", "faciō", "will do"), "."))],
          translation: "I know what the others <b>will do</b>.",
          options: forms(["factūrī sint", "faciant", "fēcerint", "factūrī essent"]), answer: "factūrī sint",
          whyNot: {
            "faciant": "<i>Faciant</i> is present: “what the others are doing”.",
            "fēcerint": "<i>Fēcerint</i> is perfect: “what the others did”.",
            "factūrī essent": "<i>Essent</i> follows a past main verb. <i>Sciō</i> is present."
          },
          clues: [
            { say: "“Will do” looks forward; a perfect looks back.", eliminates: "fēcerint" },
            { say: "<i>Sciō</i> is present.", eliminates: "factūrī essent" }
          ],
          why: "A later time takes the future participle with <i>sim</i>. <i>Cēterī</i> is plural, and so is the participle: <i>factūrī sint</i>." }
      ]
    }
  ];

  /* ------------------------------------------------------------------ export */
  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["30"] = {
    chapter: 30,
    grade: 9,
    title: "He asks what…: <i>rogat quid faciās</i>",
    bookTitle: "Perfect and Pluperfect Subjunctive; Indirect Questions; Sequence of Tenses",
    method: [
      { title: "Perfect stem?", text: "The perfect stem with -erim is the perfect subjunctive, with -issem the pluperfect: ēgerim, ēgissem." },
      { title: "Question word?", text: "A verb of asking or knowing, a question word, a subjunctive: an indirect question. Rogat quid faciās." },
      { title: "Which sequence?", text: "After a present or future verb: faciat, fēcerit. After a past verb: faceret, fēcisset. The second is earlier." }
    ],
    wordList: {
      intro: "Every Latin word of chapter 30, and every older word that the sentences and questions of these case files use, with its full dictionary entry.",
      groups: [
        { title: "Chapter 30: nouns", items: [
          { la: "honor, honōris", note: "m.", en: "honor, esteem, public office" },
          { la: "fūr, fūris", note: "m./f.", en: "thief" }
        ] },
        { title: "Chapter 30: describing words (adjectives)", items: [
          { la: "cēterī, cēterae, cētera", en: "(pl.) the remaining, the rest, the other, all the others" },
          { la: "quantus, quanta, quantum", en: "how large, how great, how much" },
          { la: "tantus... quantus", en: "just as much (many)... as" },
          { la: "rīdiculus, rīdicula, rīdiculum", en: "laughable, ridiculous" },
          { la: "vīvus, vīva, vīvum", en: "alive, living" },
          { la: "fūrtīvus, fūrtīva, fūrtīvum", en: "secret, furtive" }
        ] },
        { title: "Chapter 30: other words", items: [
          { la: "fūrtim", en: "stealthily, secretly" },
          { la: "mox", en: "soon" },
          { la: "prīmō", en: "at first, at the beginning" },
          { la: "repente", en: "suddenly" },
          { la: "unde", en: "whence, from what or which place, from which, from whom" },
          { la: "utrum...an", en: "whether...or" }
        ] },
        { title: "Chapter 30: verbs (principal parts)", items: [
          { la: "bibō, bibere, bibī", en: "to drink" },
          { la: "cognōscō, cognōscere, cognōvī, cognitum; nōscō, nōscere, nōvī, nōtum", en: "to become acquainted with, to learn, to recognize; in the perfect tenses, to know" },
          { la: "comprehendō, comprehendere, comprehendī, comprehēnsum", en: "to grasp, to seize, to arrest; to comprehend, to understand" },
          { la: "cōnsūmō, cōnsūmere, cōnsūmpsī, cōnsūmptum", en: "to consume, to use up" },
          { la: "dubitō, dubitāre, dubitāvī, dubitātum", en: "to doubt, to hesitate" },
          { la: "expōnō, expōnere, exposuī, expositum", en: "to set forth, to explain, to expose" },
          { la: "minuō, minuere, minuī, minūtum", en: "to lessen, to diminish" },
          { la: "rogō, rogāre, rogāvī, rogātum", en: "to ask" }
        ] },
        { title: "Older nouns (first declension)", items: [
          { la: "casa, casae", note: "f.", en: "house, cottage, hut" },
          { la: "cēna, cēnae", note: "f.", en: "dinner" },
          { la: "fāma, fāmae", note: "f.", en: "rumor, report; fame, reputation" },
          { la: "nauta, nautae", note: "m.", en: "sailor" },
          { la: "pecūnia, pecūniae", note: "f.", en: "money" },
          { la: "puella, puellae", note: "f.", en: "girl" },
          { la: "turba, turbae", note: "f.", en: "uproar; disturbance; mob, crowd, multitude" },
          { la: "via, viae", note: "f.", en: "way, road, street" },
          { la: "vīta, vītae", note: "f.", en: "life; mode of life" }
        ] },
        { title: "Older nouns (second declension)", items: [
          { la: "amīcus, amīcī (m.), and amīca, amīcae (f.)", en: "friend" },
          { la: "discipulus, discipulī (m.); discipula, discipulae (f.)", en: "learner, pupil, student" },
          { la: "dōnum, dōnī", note: "n.", en: "gift, present" },
          { la: "fīlius, fīliī", note: "m.", en: "son" },
          { la: "liber, librī", note: "m.", en: "book (not <i>līber</i>, “free”)" },
          { la: "magister, magistrī (m.); magistra, magistrae (f.)", en: "teacher" },
          { la: "officium, officiī", note: "n.", en: "duty, service" },
          { la: "perīculum, perīculī", note: "n.", en: "danger, risk" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" },
          { la: "stultus, stultī", note: "m.", en: "a fool" }
        ] },
        { title: "Older nouns (third declension)", items: [
          { la: "homō, hominis", note: "m.", en: "human being, man" },
          { la: "hostis, hostis", note: "m.", en: "an enemy" },
          { la: "māter, mātris", note: "f.", en: "mother" },
          { la: "nēmō, nūllīus, nēminī, nēminem, nūllō, (or) nūllā", note: "m./f.", en: "no one, nobody (“of no one” and “from no one” are borrowed from <i>nūllus</i>)" },
          { la: "pater, patris", note: "m.", en: "father" },
          { la: "rēx, rēgis", note: "m.", en: "king" },
          { la: "urbs, urbis", note: "f.", en: "city" },
          { la: "vēritās, vēritātis", note: "f.", en: "truth" }
        ] },
        { title: "Older nouns (fifth declension)", items: [
          { la: "fidēs, fideī", note: "f.", en: "faith, trust, trustworthiness, fidelity; promise, guarantee, protection" }
        ] },
        { title: "Older nouns (not declined)", items: [
          { la: "nihil", note: "n.", en: "nothing" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "beātus, beāta, beātum", en: "happy, fortunate, blessed" },
          { la: "bonus, bona, bonum", en: "good, kind" },
          { la: "celer, celeris, celere", en: "swift, quick, rapid" },
          { la: "certus, certa, certum", en: "definite, sure, certain, reliable" },
          { la: "clārus, clāra, clārum", en: "clear, bright; renowned, famous, illustrious, distinguished" },
          { la: "doctus, docta, doctum", en: "taught, learned, skilled" },
          { la: "iūcundus, iūcunda, iūcundum", en: "pleasant, delightful, agreeable, pleasing" },
          { la: "magnus, magna, magnum", en: "large, great; important" },
          { la: "multus, multa, multum", en: "much, many (<i>multa</i>: many things, much)" },
          { la: "novus, nova, novum", en: "new; strange" },
          { la: "omnis, omne", en: "every, all" },
          { la: "parvus, parva, parvum", en: "small, little" },
          { la: "paucī, paucae, pauca", en: "(usually pl.) few, a few" },
          { la: "prīmus, prīma, prīmum", en: "first, foremost, chief, principal" },
          { la: "quot", en: "how many, as many as" },
          { la: "tantus, tanta, tantum", en: "so large, so great, of such a size" },
          { la: "uter, utra, utrum", en: "either, which (of two) (<i>utrīus</i>, <i>utrī</i>)" }
        ] },
        { title: "Older pronouns", items: [
          { la: "ego, meī", en: "I (<i>mē</i>, me; more than one: <i>nōs</i>, we)" },
          { la: "hic, haec, hoc", en: "this; the latter; he, she, it, they" },
          { la: "is, ea, id", en: "this, that; he, she, it (“his, her, its”: <i>eius</i>; “their”: <i>eōrum</i>, <i>eārum</i>)" },
          { la: "quī, quae, quod", en: "who, which, what, that" },
          { la: "quis? quid?", en: "who? whose? whom? what? which?" },
          { la: "tū, tuī", en: "you (more than one: <i>vōs</i>)" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "(re)maneō, (re)manēre, (re)mānsī, (re)mānsum", en: "to remain, to stay, to abide, to continue" },
          { la: "agō, agere, ēgī, āctum", en: "to drive, to lead, to do, to act; to pass, to spend (life or time)" },
          { la: "alō, alere, aluī, altum", en: "to nourish, to support, to sustain, to increase; to cherish (third conjugation)" },
          { la: "audiō, audīre, audīvī, audītum", en: "to hear, to listen to" },
          { la: "capiō, capere, cēpī, captum", en: "to take, to capture, to seize, to get" },
          { la: "cōgitō, cōgitāre, cōgitāvī, cōgitātum", en: "to think, to ponder, to consider, to plan" },
          { la: "cupiō, cupere, cupīvī, cupītum", en: "to desire, to wish, to long for" },
          { la: "currō, currere, cucurrī, cursum", en: "to run, to rush, to move quickly" },
          { la: "dīcō, dīcere, dīxī, dictum", en: "to say, to tell, to speak; to name, to call" },
          { la: "discēdō, discēdere, discessī, discessum", en: "to go away, to depart" },
          { la: "dō, dare, dedī, datum", en: "to give, to offer" },
          { la: "doceō, docēre, docuī, doctum", en: "to teach" },
          { la: "faciō, facere, fēcī, factum", en: "to make, to do, to accomplish" },
          { la: "fugiō, fugere, fūgī, fugitūrum", en: "to flee, to hurry away; to escape, to go into exile; to avoid, to shun" },
          { la: "habeō, habēre, habuī, habitum", en: "to have, to hold, to possess; to consider, to regard" },
          { la: "inveniō, invenīre, invēnī, inventum", en: "to come upon, to find, to discover" },
          { la: "laudō, laudāre, laudāvī, laudātum", en: "to praise" },
          { la: "legō, legere, lēgī, lēctum", en: "to pick out, to choose, to read" },
          { la: "mittō, mittere, mīsī, missum", en: "to send, to let go" },
          { la: "moneō, monēre, monuī, monitum", en: "to remind, to advise, to warn" },
          { la: "mūtō, mūtāre, mūtāvī, mūtātum", en: "to change, to alter, to exchange" },
          { la: "nārrō, nārrāre, nārrāvī, nārrātum", en: "to tell, to report, to narrate" },
          { la: "nesciō, nescīre, nescīvī, nescītum", en: "not to know, to be ignorant" },
          { la: "possum, posse, potuī", en: "to be able, can, could, to have power" },
          { la: "quaerō, quaerere, quaesīvī, quaesītum", en: "to seek, to strive for, to look for; to ask, to inquire, to inquire into" },
          { la: "rīdeō, rīdēre, rīsī, rīsum", en: "to laugh, to laugh at" },
          { la: "sciō, scīre, scīvī, scītum", en: "to know" },
          { la: "scrībō, scrībere, scrīpsī, scrīptum", en: "to write, to compose" },
          { la: "sentiō, sentīre, sēnsī, sēnsum", en: "to feel, to perceive, to think, to experience, to sense" },
          { la: "stō, stāre, stetī, statum", en: "to stand, to stand still; to stand firm (first conjugation, but the third part is <i>stetī</i>)" },
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist" },
          { la: "teneō, tenēre, tenuī, tentum", en: "to hold, to keep, to possess, to restrain" },
          { la: "timeō, timēre, timuī", en: "to fear, to be afraid (of)" },
          { la: "veniō, venīre, vēnī, ventum", en: "to come, to arrive" },
          { la: "videō, vidēre, vīdī, vīsum", en: "to see; to observe, to understand" },
          { la: "vīvō, vīvere, vīxī, vīctum", en: "to live" },
          { la: "vocō, vocāre, vocāvī, vocātum", en: "to call, to summon" }
        ] },
        { title: "Older little words", items: [
          { la: "ā / ab (+abl.)", en: "from, away from; by (<i>ab</i> before a vowel or h)" },
          { la: "aut", en: "or" },
          { la: "bene", en: "well, satisfactorily, quite" },
          { la: "cūr", en: "why" },
          { la: "deinde", en: "thereupon, next, then" },
          { la: "dēnique", en: "at last, finally, lastly" },
          { la: "diū", en: "long, for a long time" },
          { la: "et", en: "and; even" },
          { la: "in", note: "preposition (+ abl.)", en: "in, on" },
          { la: "in", note: "preposition (+ acc.)", en: "into, toward; against" },
          { la: "ita", en: "so, thus" },
          { la: "iterum", en: "again, a second time" },
          { la: "nē", en: "not, in order that... not, that... not, in order not to" },
          { la: "neque, nec", en: "and not, nor" },
          { la: "nōn", en: "not" },
          { la: "numquam", en: "never" },
          { la: "nūper", en: "recently" },
          { la: "quam", en: "(conj. after comparatives) than; (adv. before superlatives) as… as possible" },
          { la: "quandō", en: "when" },
          { la: "saepe", en: "often" },
          { la: "tam", en: "so, to such a degree" },
          { la: "ubi", en: "where, when" },
          { la: "ut (+ subj.)", en: "in order that, so that, that, in order to, so as to, to" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
