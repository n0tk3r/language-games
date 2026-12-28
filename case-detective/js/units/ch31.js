/*
 * Case Detective: chapter 31 of Wheelock's Latin (7th edition), the fourth chapter of 9th grade (Latin III).  (2.34)
 * Cum Clauses; Ferō.
 *
 * Thirteen case files, fourteen questions each:
 *     c31-cum        1  two words cum: “with” beside an ablative, “when” at the head of a clause; cum with an indicative
 *     c31-when       2  circumstantial: cum with a subjunctive, “when” (cum vēnisset, cum venīret)
 *     c31-since      3  causal: cum with a subjunctive, “since” (cum nox sit)
 *     c31-although   4  adversative: cum with a subjunctive, “although”, with tamen in the main clause
 *     c31-which      5  which cum is it? the four kinds side by side, and a cum clause beside other clauses
 *     c31-fero       6  ferō in the present: fers, fert, fertis; ferre; fer, ferte
 *     c31-tuli       7  the other tenses: ferēbam, feram; tulī, tuleram, tulerō
 *     c31-feror      8  the passive: feror, ferris, fertur; ferrī; lātus sum
 *     c31-subj       9  the subjunctive: feram, ferrem, tulerim, tulissem, and their passives
 *     c31-verbal    10  the infinitives and the participles: ferre, tulisse, lātūrus esse; ferēns, lātus, ferendus
 *     c31-family    11  adferō, cōnferō, offerō, referō
 *     c31-words     12  the chapter's words
 *     c31-final     13  everything together
 *
 * Cum clauses, by the book. Cum the preposition takes an ablative and says “with”. Cum the conjunction opens a
 * clause that has a verb of its own. With an indicative it names the exact time (temporal: “when, at the time
 * when”). With a subjunctive it tells the situation (circumstantial: “when”), the reason (causal: “since, because”)
 * or what stood in the way (adversative: “although”; the main clause then often has tamen, “nevertheless”). The
 * tense of the subjunctive follows the sequence of tenses (chapter 30): the present and the perfect after a present
 * or a future, the imperfect and the pluperfect after a past tense; the perfect and the pluperfect tell the earlier
 * time (cum vēnisset, “when he had come”).
 *
 * Ferō, ferre, tulī, lātum, “bear, carry, bring”: third conjugation, but no vowel stands before the endings -s, -t,
 * -tis, -re, -ris, -tur and -rī: fers, fert, fertis, ferre, ferris, fertur, ferrī; the orders are fer (beside dīc,
 * dūc, fac) and ferte. Every other form goes like agō: ferēbam, feram, ferēs; ferrem on the infinitive ferre; tulī
 * and lātus as any verb. Its compounds change their first letters with the stem: adferō, attulī, allātum; cōnferō,
 * contulī, collātum; offerō, obtulī, oblātum; referō, rettulī, relātum.
 *
 * Never here: cum “whenever”, cum prīmum, cum … tum; a perfect main verb with a primary sequence; Rōmam and domum
 * without a preposition (37), volō (32), eō (37), fīō (36), a deponent verb (34); occidō of a person; feris and ferit
 * are no words of the book's list and stand only as the wrong forms of ferō.
 *
 * The cards: a form card (Latin); a card that names a form (TM: ps, is, pfs, pls …), a person card 1s to 3p; what cum
 * means: wth, whn, snc, alt; the kind of a cum clause: tmp, crc, cau, adv; cards in plain words with keys of their own.
 * Tags: "subjunctive" and "passive subjunctive", "imperative", "passive", "perfect passive", "infinitive", "subject"
 * (the subject of a passive verb), "describes X", "after X". Words carry case keys only (nom … voc, verb).
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* lemma (the headword of the vocabulary file) -> a short meaning; it never gives the job away. The older words
     say what the units of chapters 9 to 27 say. */
  var LEX = {
    "as": "an as, a small coin", "auxilium": "aid, help", "digitus": "finger, toe", "elephantus": "elephant",
    "exsilium": "exile, banishment", "invidia": "envy, jealousy", "rūmor": "rumor, gossip", "vīnum": "wine",
    "mediocris": "ordinary, moderate", "hostis": "enemy",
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
  /* (2.34) cum the conjunction, with the English it has in its sentence; CUMQ is the highlighted cum of a question on
     what cum means: its gloss names all four, so that a tap on it does not hand over the answer */
  function CUMW(form) { return x(form || "Cum", "cum", "when"); }
  function CUMS(form) { return x(form || "Cum", "cum", "since"); }
  function CUMA(form) { return x(form || "Cum", "cum", "although"); }
  function CUMQ(form) { return x(form || "Cum", "cum", "with; when, since, although"); }
  function TAMEN(form) { return x(form || "tamen", "tamen", "nevertheless"); }
  function APUD(form) { return x(form || "apud", "apud", "at the house of, among"); }
  function SEMEL(form) { return x(form || "semel", "semel", "once, a single time"); }
  function USQUE(form) { return x(form || "usque", "usque", "all the way, up to"); }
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
  function uses31() { return pick(USE, ["purp", "res", "iq", "fact"]); }
  /* (2.34) what cum means */
  var CUMM = {
    wth: { label: "with", sub: "beside an ablative" },
    whn: { label: "when", sub: "the time, the situation" },
    snc: { label: "since", sub: "the reason" },
    alt: { label: "although", sub: "in spite of it" }
  };
  function cums() { return pick(CUMM, ["wth", "whn", "snc", "alt"]); }
  /* “when” and “since” can both fit a clause with a subjunctive: a question on such a clause has only one of them on
     its cards, and beside it “so that”, which is ut */
  CUMM.sot = { label: "so that", sub: "that is ut" };
  function cumsNoWhen() { return pick(CUMM, ["wth", "snc", "alt", "sot"]); }
  function cumsNoSince() { return pick(CUMM, ["wth", "whn", "alt", "sot"]); }
  /* (2.34) the four kinds of a cum clause, by the book's names */
  var KIND = {
    tmp: { label: "Temporal", sub: "when: the exact time" },
    crc: { label: "Circumstantial", sub: "when: the situation" },
    cau: { label: "Causal", sub: "since: the reason" },
    adv: { label: "Adversative", sub: "although: in spite of it" }
  };
  function kinds() { return pick(KIND, ["tmp", "crc", "cau", "adv"]); }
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

  /* (2.34) chapter 31's prompts */
  var CUM_PROMPT = "What does <i>cum</i> mean in this sentence?";
  var KIND_PROMPT = "Which kind of <i>cum</i> clause is this?";
  /** the kind of a cum clause, asked of the sentence in English */
  function KINDOF(en) { return "“" + en + "” Which kind of <i>cum</i> clause is it?"; }
  /** a form of ferō or of a compound by its English */
  function SAYSEN(verb, en) { return "Which form of <i>" + verb + "</i> says “" + en + "”?"; }
  /** a form turned into another form of the same person */
  function TURN(form, name, want) { return "<i>" + form + "</i> is " + name + ". Which is the " + want + "?"; }

  /* ------------------------------------------------------------------ files */
  var FILES = [
    /* ============================ FILE 1 ============================ */
    {
      id: "c31-cum", n: 1, title: "With or When?", notebook: "c31-cum",
      blurb: "Two words cum: “with” a friend, “when” I see you.",
      briefing: [
        { mood: "wave",
          say: "You know <i>cum</i> as a preposition: <i>cum amīcō</i>, “with a friend”. Its noun stands in the <b>ablative</b>." },
        { mood: "point", show: "recap",
          say: "There is a second <i>cum</i>. It opens a clause that has a verb of its own: <i>Cum tē videō</i>, “When I see you (sg.)”." },
        { mood: "think",
          say: "With an <b>indicative</b> this <i>cum</i> names the exact time: “at the time when”. The book calls the clause <b>temporal</b>." },
        { mood: "search", point: "notebook",
          say: "With a <b>subjunctive</b> it says more: “when, since, although”. Those are the next files. All four kinds are in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "abl", text: "cum amīcō: with a friend" },
          { k: "verb", text: "cum tē videō: when I see you (sg.)" },
          { k: "verb", text: "a clause has a verb of its own" },
          { k: "verb", text: "indicative: the exact time" },
          { k: "verb", text: "this clause is called temporal" }
        ]
      },
      questions: [
        { id: "c31-cum-1", type: "sentence", shuffle: true, prompt: CUM_PROMPT,
          words: [n("Puella", "nom", "puella"), T(CUMQ("cum")), AFTER(n("frātre", "abl", "frāter"), "cum"), P(v("cēnat", "cēnō", "dines"), ".")],
          translation: "The girl dines <b>with</b> her brother.",
          options: cums(), answer: "wth",
          whyNot: {
            whn: "“When” opens a clause with a verb of its own. After <i>cum</i> comes only <i>frātre</i>.",
            snc: "“Since” gives a reason with a verb of its own. <i>Frātre</i> is no verb.",
            alt: "“Although” opens a clause too. The one verb here, <i>cēnat</i>, belongs to the girl."
          },
          clues: [
            { say: "The sentence has one verb, and it is the girl’s.", eliminates: "whn" },
            { say: "No reason is given here.", eliminates: "snc" }
          ],
          why: "<i>Frātre</i> is an ablative right after <i>cum</i>: here <i>cum</i> is the preposition, “with”." },
        { id: "c31-cum-2", type: "sentence", shuffle: true, prompt: CUM_PROMPT,
          words: [T(CUMQ()), pr("tē", "acc", "tū", "you (sg.)"), P(v("videō", "videō", "I see"), ","), P(v("gaudeō", "gaudeō", "I am glad"), ".")],
          translation: "<b>When</b> I see you (sg.), I am glad.",
          options: cums(), answer: "whn",
          whyNot: {
            wth: "“With you (sg.)” is <i>tēcum</i>. Here <i>tē</i> is the object of <i>videō</i>.",
            snc: "“Since” takes a subjunctive, <i>videam</i>. <i>Videō</i> is indicative.",
            alt: "“Although” takes a subjunctive, and nothing here stands in the way."
          },
          clues: [
            { say: "The verb <i>videō</i> belongs to the clause that <i>cum</i> opens.", eliminates: "wth" },
            { say: "Seeing you (sg.) is no reason to be sad.", eliminates: "alt" }
          ],
          why: "<i>Cum</i> opens a clause with its own verb, <i>videō</i>. With an indicative it names the time: “when”." },
        { id: "c31-cum-3", type: "choice", shuffle: true,
          prompt: "In which of these is <i>cum</i> the preposition “with”?",
          options: forms(["cum mātre", "cum māter venit", "cum mātrem vidēs", "cum venīs"]), answer: "cum mātre",
          whyNot: {
            "cum māter venit": "<i>Māter</i> is a nominative with its verb <i>venit</i>: “when Mother comes”.",
            "cum mātrem vidēs": "<i>Mātrem</i> is the object of <i>vidēs</i>: “when you (sg.) see Mother”.",
            "cum venīs": "A verb alone follows: “when you (sg.) come”."
          },
          clues: [
            { say: "A preposition has a noun after it.", eliminates: "cum venīs" },
            { say: "A nominative is the subject of a verb.", eliminates: "cum māter venit" }
          ],
          why: "<i>Mātre</i> is an ablative, and no verb follows: “with Mother”. In the other three a verb makes a clause." },
        { id: "c31-cum-4", type: "choice", shuffle: true,
          prompt: "Which is Latin for “when the teacher speaks”?",
          options: forms(["cum magister dīcit", "cum magistrō dīcit", "cum magistrō dīcere", "cum magister dīcere"]), answer: "cum magister dīcit",
          whyNot: {
            "cum magistrō dīcit": "With an ablative <i>cum</i> is “with”: “he speaks with the teacher”.",
            "cum magistrō dīcere": "The ablative makes it “with the teacher”, and <i>dīcere</i> is “to speak”.",
            "cum magister dīcere": "A clause needs a verb with a person. <i>Dīcere</i> is the infinitive."
          },
          clues: [
            { say: "The teacher is the subject: a nominative.", eliminates: "cum magistrō dīcit" },
            { say: "“Speaks” is no infinitive.", eliminates: "cum magister dīcere" }
          ],
          why: "The nominative <i>magister</i> and its verb <i>dīcit</i> make a clause, so <i>cum</i> is “when”." },
        { id: "c31-cum-5", type: "sentence", shuffle: true, prompt: MOOD_PROMPT,
          words: [CUMW(), n("nox", "nom", "nox"), T(P(vq("est", "sum", "be"), ",")), P(v("dormīmus", "dormiō", "we sleep"), ".")],
          translation: "When it <b>is</b> night, we sleep.",
          options: moods(), answer: "ind",
          whyNot: {
            subj: "The subjunctive would be <i>sit</i>. <i>Est</i> states the plain time.",
            imp: "An order speaks to someone. <i>Est</i> tells what is so.",
            inf: "The infinitive is <i>esse</i>, “to be”. <i>Est</i> has a person."
          },
          clues: [
            { say: "The ending <b>-t</b> gives the verb a person.", eliminates: "inf" },
            { say: "The subjunctive of <i>sum</i> begins with <b>si-</b>.", eliminates: "subj" }
          ],
          why: "<i>Est</i> is indicative. <i>Cum</i> with an indicative names the exact time: “when it is night”." },
        { id: "c31-cum-6", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [CUMW(), T(n("pater", "nom", "pater")), P(v("venit", "veniō", "comes"), ","), n("puerī", "nom", "puer"), P(v("currunt", "currō", "run"), ".")],
          translation: "When <b>Father</b> comes, the boys run.",
          options: meanings([["nom", "Nominative"], ["abl", "Ablative"], ["acc", "Accusative"], ["gen", "Genitive"]]), answer: "nom",
          whyNot: {
            abl: "“With Father” would be <i>cum patre</i>. This <i>cum</i> opens a clause.",
            acc: "The accusative is <i>patrem</i>. No one does anything to him here.",
            gen: "The genitive is <i>patris</i>, “of Father”."
          },
          clues: [
            { say: "He is the one who comes.", eliminates: "acc" },
            { say: "“Of Father” has no place in the sentence.", eliminates: "gen" }
          ],
          why: "<i>Pater</i> is the subject of <i>venit</i>. After the <i>cum</i> of a clause a noun has the case its verb gives it." },
        { id: "c31-cum-7", type: "choice", shuffle: true, gap: true,
          prompt: "“When you (sg.) <u>see</u> me, you will laugh.”" + GAP_PROMPT,
          words: [CUMW(), pr("mē", "acc", "ego", "me"), T(P(v("vidēbis", "videō", "you (sg.) see, you will see"), ",")), P(v("rīdēbis", "rīdeō", "you (sg.) will laugh"), ".")],
          translation: "When you (sg.) <b>see</b> me, you will laugh.",
          options: forms(["vidēbis", "vīdistī", "vidēre", "vidē"]), answer: "vidēbis",
          whyNot: {
            "vīdistī": "<i>Vīdistī</i> is past: “you (sg.) saw”. The laughing is still to come.",
            "vidēre": "A clause needs a verb with a person. <i>Vidēre</i> is “to see”.",
            "vidē": "<i>Vidē</i> is an order: “see!”"
          },
          clues: [
            { say: "The clause gives no order.", eliminates: "vidē" },
            { say: "“You (sg.)” is a person, so the verb is no infinitive.", eliminates: "vidēre" }
          ],
          why: "Both happen in the future. Latin says so twice: <i>vidēbis</i> and <i>rīdēbis</i>. English says “see” in the clause." },
        { id: "c31-cum-8", type: "choice", shuffle: true,
          prompt: "Which of these can stand right after the preposition <i>cum</i>, “with”?",
          options: forms(["mātre", "mātrem", "mātris", "manet"]), answer: "mātre",
          whyNot: {
            "mātrem": "<i>Mātrem</i> is accusative: right after <i>ad</i>, not after <i>cum</i>.",
            "mātris": "<i>Mātris</i> is genitive: “of a mother”.",
            "manet": "<i>Manet</i> is a verb. It belongs to the other <i>cum</i>, the one that opens a clause."
          },
          clues: [
            { say: "A preposition governs a noun or a pronoun.", eliminates: "manet" },
            { say: "Think of <i>cum amīcō</i>. The form for “of a friend” is <i>amīcī</i>.", eliminates: "mātris" }
          ],
          why: "<i>Cum amīcō</i>, <i>cum mātre</i>, <i>cum amīcīs</i>: the preposition <i>cum</i> takes the ablative." },
        { id: "c31-cum-9", type: "choice", shuffle: true,
          prompt: SAYS("Cum pater labōrat, tacēmus"),
          options: meanings([["quiet", "When Father works, we are silent."], ["together", "We are silent with Father."], ["both", "When Father is silent, we work."], ["order", "Work with Father, and be silent!"]]), answer: "quiet",
          whyNot: {
            together: "“With Father” would be <i>cum patre</i>. <i>Pater</i> is a nominative.",
            both: "<i>Labōrat</i> is what Father does. <i>Tacēmus</i>, “we are silent”, is ours.",
            order: "<i>Labōrat</i> and <i>tacēmus</i> are no orders. They tell what happens."
          },
          clues: [
            { say: "Nobody is given an order.", eliminates: "order" },
            { say: "The ending <b>-mus</b>, “we”, is on <i>tacēmus</i>.", eliminates: "both" }
          ],
          why: "The clause <i>cum pater labōrat</i> has its own verb: “when Father works”. The main verb is <i>tacēmus</i>." },
        { id: "c31-cum-10", type: "choice", shuffle: true, gap: true,
          prompt: "“When they come, <u>then</u> I will speak.”" + WORD_PROMPT,
          words: [CUMW(), P(v("venient", "veniō", "they come, they will come"), ","), T(x("tum", "tum", "then")), P(v("dīcam", "dīcō", "I will speak"), ".")],
          translation: "When they come, <b>then</b> I will speak.",
          options: forms(["tum", "tam", "cūr", "nec"]), answer: "tum",
          whyNot: {
            "tam": "<i>Tam</i> is “so”: <i>tam bonus</i>, “so good”.",
            "cūr": "<i>Cūr</i> is “why” and asks a question.",
            "nec": "<i>Nec</i> is “and not, nor”."
          },
          clues: [
            { say: "The sentence asks nothing.", eliminates: "cūr" },
            { say: "“So” would need a word like “good” after it.", eliminates: "tam" }
          ],
          why: "<i>Tum</i>, “then, at that time”, points back to the time that the clause with <i>cum</i> names." },
        { id: "c31-cum-11", type: "choice", shuffle: true,
          prompt: "What is a <i>cum</i> clause with an indicative called?",
          options: kinds(), answer: "tmp",
          whyNot: {
            crc: "A circumstantial clause says “when” too, but with a subjunctive.",
            cau: "A causal clause gives a reason, with a subjunctive.",
            adv: "An adversative clause says “although”, with a subjunctive."
          },
          clues: [
            { say: "It gives no reason.", eliminates: "cau" },
            { say: "It does not say “although”.", eliminates: "adv" }
          ],
          why: "Indicative: the exact time, “at the time when”. That is the <b>temporal</b> clause, from <i>tempus</i>, “time”." },
        { id: "c31-cum-12", type: "sentence", shuffle: true, prompt: CUM_PROMPT,
          words: [n("Senex", "nom", "senex"), T(CUMQ("cum")), AFTER(n("amīcīs", "abl", "amīcus"), "cum"), P(v("labōrat", "labōrō", "works"), ".")],
          translation: "The old man works <b>with</b> his friends.",
          options: cums(), answer: "wth",
          whyNot: {
            whn: "A clause would need a verb of its own. <i>Labōrat</i> is what the old man does.",
            snc: "“Since” would open a clause that gives a reason.",
            alt: "“Although” would open a clause. <i>Amīcīs</i> is only a noun."
          },
          clues: [
            { say: "Nothing here stands in the way of the work.", eliminates: "alt" },
            { say: "One verb, one clause: the old man works.", eliminates: "whn" }
          ],
          why: "<i>Amīcīs</i> is the ablative after <i>cum</i>. The old man works in their company: “with his friends”." },
        { id: "c31-cum-13", type: "choice", shuffle: true, gap: true,
          prompt: "“When <u>my friends</u> are here, I am happy.”" + GAP_PROMPT,
          words: [CUMW(), T(n("amīcī", "nom", "amīcus")), x("hīc", "hīc", "here"), P(v("sunt", "sum", "are"), ","), n("beātus", "nom", "beātus"), P(v("sum", "sum", "I am"), ".")],
          translation: "When <b>my friends</b> are here, I am happy.",
          options: forms(["amīcī", "amīcīs", "amīcōs", "amīcum"]), answer: "amīcī",
          whyNot: {
            "amīcīs": "The ablative belongs to the preposition: <i>cum amīcīs</i>, “with friends”.",
            "amīcōs": "An accusative is an object. The friends are the subject of <i>sunt</i>.",
            "amīcum": "This is one friend, and an object. <i>Sunt</i> says “they are”."
          },
          clues: [
            { say: "“Are” wants a plural.", eliminates: "amīcum" },
            { say: "Nobody does anything to the friends.", eliminates: "amīcōs" }
          ],
          why: "The friends are the subject of <i>sunt</i>, so they stand in the nominative, although <i>cum</i> stands before them." },
        { id: "c31-cum-14", type: "choice", shuffle: true,
          prompt: LATIN("I come with my friends when you (sg.) call."),
          options: forms(["Cum amīcīs veniō cum vocās", "Cum amīcī veniunt, vocās", "Amīcī veniunt cum vocās", "Cum amīcīs veniō cum vocāre"]), answer: "Cum amīcīs veniō cum vocās",
          whyNot: {
            "Cum amīcī veniunt, vocās": "This says “When the friends come, you (sg.) call.”",
            "Amīcī veniunt cum vocās": "Here the friends come: <i>amīcī</i> is the subject. “I come” is <i>veniō</i>.",
            "Cum amīcīs veniō cum vocāre": "<i>Vocāre</i> is “to call”. The clause needs “you (sg.) call”: <i>vocās</i>."
          },
          clues: [
            { say: "“I come” is <i>veniō</i>.", eliminates: "Amīcī veniunt cum vocās" },
            { say: "“You (sg.) call” is no infinitive.", eliminates: "Cum amīcīs veniō cum vocāre" }
          ],
          why: "The first <i>cum</i> has an ablative, “with my friends”. The second has a verb, <i>vocās</i>: “when you (sg.) call”." }
      ]
    },
    /* ============================ FILE 2 ============================ */
    {
      id: "c31-when", n: 2, title: "When: The Scene Is Set", notebook: "c31-cum",
      blurb: "Cum sōl occidisset: “when the sun had set”.",
      briefing: [
        { mood: "wave",
          say: "Now <i>cum</i> with a <b>subjunctive</b>. <i>Cum sōl occidisset, dormīvimus</i>: “When the sun had set, we slept.”" },
        { mood: "think",
          say: "The clause sets the scene: what was going on, or what had just happened. The book calls it <b>circumstantial</b>." },
        { mood: "point", show: "recap",
          say: "After a past verb two tenses do the work: the imperfect, “was coming”, and the pluperfect, “had come”." },
        { mood: "search",
          say: "English says the plain fact. No “may” and no “might” stands in it. The mood is Latin’s way to say: this is the scene." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "cum with a subjunctive: the scene" },
          { k: "verb", text: "cum venīret: when he was coming" },
          { k: "verb", text: "cum vēnisset: when he had come" },
          { k: "verb", text: "English says the plain fact" },
          { k: "verb", text: "this clause is called circumstantial" }
        ]
      },
      questions: [
        { id: "c31-when-1", type: "sentence", shuffle: true, prompt: MOOD_PROMPT,
          words: [CUMW(), n("sōl", "nom", "sōl"), T(P(vq("occidisset", "occidō", "set", "subjunctive"), ",")), P(v("dormīvimus", "dormiō", "we slept"), ".")],
          translation: "When the sun <b>had set</b>, we slept.",
          options: moods(), answer: "subj",
          whyNot: {
            ind: "The indicative would be <i>occiderat</i>. <i>Occidisset</i> has <b>-isse-</b> inside.",
            imp: "Nobody gives the sun an order.",
            inf: "The infinitive is <i>occidisse</i>. The <b>-t</b> after it gives a person: “it”."
          },
          clues: [
            { say: "The ending <b>-t</b> gives the verb a person.", eliminates: "inf" },
            { say: "“Had set” is no order.", eliminates: "imp" }
          ],
          why: "<i>Occidisse</i> with <b>-t</b> is the pluperfect subjunctive. The clause sets the scene for <i>dormīvimus</i>." },
        { id: "c31-when-2", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [CUMW(), n("magister", "nom", "magister"), T(P(vq("venīret", "veniō", "come", "subjunctive"), ",")), P(v("surrēximus", "surgō", "we got up"), ".")],
          translation: "When the teacher <b>was coming</b>, we got up.",
          options: meanings([["ongoing", "was coming"], ["done", "had come"], ["later", "will come"], ["todo", "might come"]]), answer: "ongoing",
          whyNot: {
            done: "“Had come” is the pluperfect, <i>vēnisset</i>.",
            later: "“Will come” is the future, <i>veniet</i>. The scene is past.",
            todo: "“Might come” would belong to a purpose with <i>ut</i>. Here <i>cum</i> opens the clause."
          },
          clues: [
            { say: "The main verb is past: “we got up”.", eliminates: "later" },
            { say: "The clause sets the scene. It has no aim.", eliminates: "todo" }
          ],
          why: "<i>Venīret</i> is the imperfect subjunctive, on the infinitive <i>venīre</i>: the coming was going on when we got up." },
        { id: "c31-when-3", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [CUMW(), n("pater", "nom", "pater"), T(P(vq("vēnisset", "veniō", "come", "subjunctive"), ",")), P(v("cēnāvimus", "cēnō", "we dined"), ".")],
          translation: "When Father <b>had come</b>, we dined.",
          options: meanings([["done", "had come"], ["ongoing", "was coming"], ["now", "is coming"], ["later", "will come"]]), answer: "done",
          whyNot: {
            ongoing: "“Was coming” is the imperfect, <i>venīret</i>.",
            now: "“Is coming” is the present, <i>veniat</i>. The dinner is past.",
            later: "“Will come” is <i>veniet</i>. Father came before the dinner."
          },
          clues: [
            { say: "The dinner is over: nothing in the sentence is still to come.", eliminates: "later" },
            { say: "The perfect infinitive <i>vēnisse</i> is inside, not <i>venīre</i>.", eliminates: "ongoing" }
          ],
          why: "<i>Vēnisse</i> with <b>-t</b> is the pluperfect subjunctive: first Father came, then we dined." },
        { id: "c31-when-4", type: "choice", shuffle: true,
          prompt: "Which clause says “when the boy had run”?",
          options: forms(["cum puer cucurrisset", "cum puer curreret", "cum puer currat", "cum puerō cucurrit"]), answer: "cum puer cucurrisset",
          whyNot: {
            "cum puer curreret": "The imperfect says “when the boy was running”.",
            "cum puer currat": "<i>Currat</i> is the present subjunctive, on the stem <b>curr-</b>.",
            "cum puerō cucurrit": "<i>Cum puerō</i> is “with the boy”: someone ran with him."
          },
          clues: [
            { say: "The boy is the subject: a nominative.", eliminates: "cum puerō cucurrit" },
            { say: "“Was running” is not “had run”.", eliminates: "cum puer curreret" }
          ],
          why: "“Had run” is the pluperfect: the perfect infinitive <i>cucurrisse</i> with <b>-t</b>." },
        { id: "c31-when-5", type: "choice", shuffle: true, gap: true,
          prompt: "“When we <u>had read</u> the book, we were silent.”" + GAP_PROMPT,
          words: [CUMW(), n("librum", "acc", "liber"), T(P(sv("lēgissēmus", "legō", "we had read"), ",")), P(v("tacuimus", "taceō", "we were silent"), ".")],
          translation: "When we <b>had read</b> the book, we were silent.",
          options: forms(["lēgissēmus", "legerēmus", "legāmus", "lēgisse"]), answer: "lēgissēmus",
          whyNot: {
            "legerēmus": "<i>Legerēmus</i> is the imperfect: “we were reading”.",
            "legāmus": "<i>Legāmus</i> is the present. After a past verb it cannot stand.",
            "lēgisse": "<i>Lēgisse</i> is the infinitive, “to have read”. The clause needs “we”."
          },
          clues: [
            { say: "“We” needs an ending of its own.", eliminates: "lēgisse" },
            { say: "“Were reading” would be another picture.", eliminates: "legerēmus" }
          ],
          why: "The reading came first: the pluperfect subjunctive, <i>lēgisse</i> with <b>-mus</b>, and its <b>e</b> grows long." },
        { id: "c31-when-6", type: "choice", shuffle: true, gap: true,
          prompt: "“When the boy <u>was sleeping</u>, we stayed.”" + GAP_PROMPT,
          words: [CUMW(), n("puer", "nom", "puer"), T(P(sv("dormīret", "dormiō", "was sleeping"), ",")), P(v("mānsimus", "(re)maneō", "we stayed"), ".")],
          translation: "When the boy <b>was sleeping</b>, we stayed.",
          options: forms(["dormīret", "dormīvisset", "dormiat", "dormīre"]), answer: "dormīret",
          whyNot: {
            "dormīvisset": "<i>Dormīvisset</i> is “had slept”: his sleep would be over.",
            "dormiat": "<i>Dormiat</i> is the present. The main verb <i>mānsimus</i> is past.",
            "dormīre": "<i>Dormīre</i> is “to sleep” and has no person."
          },
          clues: [
            { say: "The boy is still asleep in this picture.", eliminates: "dormīvisset" },
            { say: "The verb needs the ending of “he”.", eliminates: "dormīre" }
          ],
          why: "Both go on at the same time in the past: the imperfect subjunctive, <i>dormīre</i> with <b>-t</b>." },
        { id: "c31-when-7", type: "choice", shuffle: true,
          prompt: SAYS("Cum vēnissēmus, omnēs rīsērunt"),
          options: meanings([["wecame", "When we had come, all laughed."], ["allcame", "When all had come, we laughed."], ["aim", "We came so that all might laugh."], ["willbe", "When we come, all will laugh."]]), answer: "wecame",
          whyNot: {
            allcame: "The ending <b>-mus</b> in <i>vēnissēmus</i> is “we”. <i>Omnēs</i> goes with <i>rīsērunt</i>.",
            aim: "An aim would open with <i>ut</i>. This clause opens with <i>cum</i>.",
            willbe: "<i>Rīsērunt</i> is a perfect: “they laughed”. Nothing here is future."
          },
          clues: [
            { say: "No <i>ut</i> stands in the sentence.", eliminates: "aim" },
            { say: "<b>-ērunt</b> tells of the past.", eliminates: "willbe" }
          ],
          why: "<i>Vēnissēmus</i> is pluperfect, “we had come”. It sets the scene, and then all laughed." },
        { id: "c31-when-8", type: "choice", shuffle: true,
          prompt: "<i>Cum hoc audīvisset, cucurrit.</i> Which kind of <i>cum</i> clause says “when” here?",
          options: kinds(), answer: "crc",
          whyNot: {
            tmp: "A temporal clause has an indicative. <i>Audīvisset</i> is subjunctive.",
            cau: "A causal clause says “since”, not “when”.",
            adv: "An adversative clause says “although”."
          },
          clues: [
            { say: "The clause is read with “when”, not with “although”.", eliminates: "adv" },
            { say: "It is not read with “since” either.", eliminates: "cau" }
          ],
          why: "“When”, with the subjunctive <i>audīvisset</i>: the clause sets the scene. That is the circumstantial clause." },
        { id: "c31-when-9", type: "choice", shuffle: true,
          prompt: "<i>Cum … , rīsit</i>, “When …, the girl laughed.” Which verb can stand in the clause?",
          options: forms(["vēnisset", "vēnerit", "veniat", "venīre"]), answer: "vēnisset",
          whyNot: {
            "vēnerit": "The perfect subjunctive follows a present or a future verb. <i>Rīsit</i> is past.",
            "veniat": "The present subjunctive follows a present or a future verb.",
            "venīre": "The infinitive has no person and makes no clause with <i>cum</i>."
          },
          clues: [
            { say: "The clause needs a verb with a person.", eliminates: "venīre" },
            { say: "A present cannot follow the past verb <i>rīsit</i>.", eliminates: "veniat" }
          ],
          why: "A <i>cum</i> clause keeps the sequence of tenses: after the past <i>rīsit</i> comes the imperfect or the pluperfect." },
        { id: "c31-when-10", type: "choice", shuffle: true,
          prompt: "<i>Cum cēnāvissent, librōs lēgērunt.</i> What came first?",
          options: meanings([["meal", "the dinner"], ["books", "the reading"], ["same", "both at the same time"], ["notyet", "neither: both are still to come"]]), answer: "meal",
          whyNot: {
            books: "The main verb <i>lēgērunt</i> comes after the scene: “they read”.",
            same: "At the same time would be the imperfect, <i>cum cēnārent</i>.",
            notyet: "<i>Lēgērunt</i> is a perfect. Both things are past."
          },
          clues: [
            { say: "<b>-ērunt</b> tells of the past.", eliminates: "notyet" },
            { say: "The two verbs stand in different tenses.", eliminates: "same" }
          ],
          why: "<i>Cēnāvissent</i> is the pluperfect subjunctive, “they had dined”. It tells the earlier time." },
        { id: "c31-when-11", type: "choice", shuffle: true, gap: true,
          prompt: "“When Cicero <u>was</u> there, they were glad.”" + GAP_PROMPT,
          words: [CUMW(), n("Cicerō", "nom", "Cicerō"), x("ibi", "ibi", "there"), T(P(sv("esset", "sum", "was"), ",")), P(v("gaudēbant", "gaudeō", "they were glad"), ".")],
          translation: "When Cicero <b>was</b> there, they were glad.",
          options: forms(["esset", "sit", "esse", "fuisset"]), answer: "esset",
          whyNot: {
            "sit": "<i>Sit</i> is the present. It cannot follow the past verb <i>gaudēbant</i>.",
            "esse": "<i>Esse</i> is “to be” and has no person.",
            "fuisset": "<i>Fuisset</i> is “had been”: he would be gone by then."
          },
          clues: [
            { say: "He was there while they were glad, not before.", eliminates: "fuisset" },
            { say: "The verb needs the ending of “he”.", eliminates: "esse" }
          ],
          why: "The same time in the past: the imperfect subjunctive of <i>sum</i>, <i>esse</i> with <b>-t</b>." },
        { id: "c31-when-12", type: "choice", shuffle: true,
          prompt: "<i>Fēmina, cum nāvem vīdisset, rīsit.</i> Which word is the verb of the <i>cum</i> clause?",
          options: forms(["vīdisset", "rīsit", "nāvem", "fēmina"]), answer: "vīdisset",
          whyNot: {
            "rīsit": "<i>Rīsit</i> is the main verb. It stands outside the two commas.",
            "nāvem": "<i>Nāvem</i> is the object: what the woman saw.",
            "fēmina": "<i>Fēmina</i> is the subject of both verbs."
          },
          clues: [
            { say: "The clause stands between the commas.", eliminates: "rīsit" },
            { say: "A noun is no verb.", eliminates: "nāvem" }
          ],
          why: "<i>Cum nāvem vīdisset</i>, “when the woman had seen the ship”, stands inside. Around it: <i>Fēmina … rīsit</i>." },
        { id: "c31-when-13", type: "choice", shuffle: true,
          prompt: "<i>Hōc audītō</i> says “when this had been heard”. Which clause says it too?",
          options: forms(["cum hoc audītum esset", "cum hoc audīret", "ut hoc audītum esset", "cum hoc audīre"]), answer: "cum hoc audītum esset",
          whyNot: {
            "cum hoc audīret": "This is active and not finished: “when someone was hearing this”.",
            "ut hoc audītum esset": "<i>Ut</i> does not say “when” with a subjunctive.",
            "cum hoc audīre": "An infinitive makes no clause with <i>cum</i>."
          },
          clues: [
            { say: "“When” is <i>cum</i>.", eliminates: "ut hoc audītum esset" },
            { say: "The clause needs a verb with a person.", eliminates: "cum hoc audīre" }
          ],
          why: "The ablative absolute <i>hōc audītō</i> and the clause <i>cum hoc audītum esset</i> set the same scene: heard, then done." },
        { id: "c31-when-14", type: "choice", shuffle: true,
          prompt: LATIN("When the sailors had come, the king laughed."),
          options: forms(["Cum nautae vēnissent, rēx rīsit", "Cum nautīs rēx vēnit et rīsit", "Cum rēx vēnisset, nautae rīsērunt", "Cum nautae veniant, rēx rīdet"]), answer: "Cum nautae vēnissent, rēx rīsit",
          whyNot: {
            "Cum nautīs rēx vēnit et rīsit": "<i>Cum nautīs</i> is “with the sailors”: the king came with them.",
            "Cum rēx vēnisset, nautae rīsērunt": "Here the king had come, and the sailors laughed.",
            "Cum nautae veniant, rēx rīdet": "Both verbs are present. “Had come” and “laughed” are past."
          },
          clues: [
            { say: "The sailors come. They are the subject of the clause.", eliminates: "Cum rēx vēnisset, nautae rīsērunt" },
            { say: "“Laughed” is past.", eliminates: "Cum nautae veniant, rēx rīdet" }
          ],
          why: "<i>Vēnissent</i>, “they had come”, is the pluperfect subjunctive. It sets the scene for <i>rīsit</i>." }
      ]
    },
    /* ============================ FILE 3 ============================ */
    {
      id: "c31-since", n: 3, title: "Since: The Reason", notebook: "c31-cum",
      blurb: "Cum nox sit, dormiunt: “since it is night”.",
      briefing: [
        { mood: "wave",
          say: "The same <i>cum</i>, the same subjunctive, and a new job: it gives the <b>reason</b>. <i>Cum nox sit, dormiunt</i>: “Since it is night, they sleep.”" },
        { mood: "think",
          say: "The book calls it <b>causal</b>. English says “since” or “because”. Test it: does the clause answer the question “why?”" },
        { mood: "point", show: "recap",
          say: "The tense follows the main verb. After a present: <i>sit</i>, “is”, or <i>fuerit</i>, “was”. After a past verb: <i>esset</i>, “was”, or <i>fuisset</i>, “had been”." },
        { mood: "search",
          say: "“When” and “since” can look alike in Latin. The sense of the sentence decides, Detective, so read it to the end first." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "cum with a subjunctive: the reason" },
          { k: "verb", text: "cum nox sit: since it is night" },
          { k: "verb", text: "after a present: sit, fuerit" },
          { k: "verb", text: "after a past verb: esset, fuisset" },
          { k: "verb", text: "this clause is called causal" }
        ]
      },
      questions: [
        { id: "c31-since-1", type: "sentence", shuffle: true, prompt: CUM_PROMPT,
          words: [T(CUMQ()), n("nox", "nom", "nox"), P(sv("sit", "sum", "it is"), ","), n("puerī", "nom", "puer"), P(v("dormiunt", "dormiō", "sleep"), ".")],
          translation: "<b>Since</b> it is night, the boys sleep.",
          options: cumsNoWhen(), answer: "snc",
          whyNot: {
            wth: "“With the night” would need an ablative, <i>nocte</i>. <i>Nox</i> is the subject of <i>sit</i>.",
            alt: "“Although” would need something in the way. Night is a good time to sleep.",
            sot: "“So that” is <i>ut</i>, and it names an aim."
          },
          clues: [
            { say: "<i>Nox</i> is a nominative.", eliminates: "wth" },
            { say: "“So that” is another little word.", eliminates: "sot" }
          ],
          why: "Why do the boys sleep? Because it is night. <i>Cum</i> with the subjunctive <i>sit</i> gives the reason: “since”." },
        { id: "c31-since-2", type: "sentence", shuffle: true, prompt: MOOD_PROMPT,
          words: [CUMS(), n("perīculum", "nom", "perīculum"), T(P(vq("sit", "sum", "be", "subjunctive"), ",")), P(v("manēmus", "(re)maneō", "we stay"), ".")],
          translation: "Since there <b>is</b> danger, we stay.",
          options: moods(), answer: "subj",
          whyNot: {
            ind: "The indicative is <i>est</i>. <i>Cum</i>, “since”, does not take it.",
            imp: "No order is given. The clause tells the reason.",
            inf: "The infinitive is <i>esse</i>. <i>Sit</i> has a person."
          },
          clues: [
            { say: "In a sentence of its own it would be <i>est</i>.", eliminates: "ind" },
            { say: "The ending <b>-t</b> gives a person.", eliminates: "inf" }
          ],
          why: "<i>Sit</i> is the present subjunctive of <i>sum</i>. <i>Cum</i>, “since”, always has a subjunctive." },
        { id: "c31-since-3", type: "choice", shuffle: true, gap: true,
          prompt: "“Since you (sg.) <u>are</u> my friend, I will help.”" + GAP_PROMPT,
          words: [CUMS(), n("amīcus", "nom", "amīcus"), A(n("meus", "nom", "meus"), "amīcus"), T(P(sv("sīs", "sum", "you (sg.) are"), ",")), P(v("iuvābō", "iuvō", "I will help"), ".")],
          translation: "Since you (sg.) <b>are</b> my friend, I will help.",
          options: forms(["sīs", "es", "essēs", "esse"]), answer: "sīs",
          whyNot: {
            "es": "<i>Es</i> is the indicative. “Since” takes a subjunctive.",
            "essēs": "<i>Essēs</i> is the imperfect. It follows a past verb. <i>Iuvābō</i> is future.",
            "esse": "<i>Esse</i> is “to be” and has no person."
          },
          clues: [
            { say: "“You (sg.)” needs an ending.", eliminates: "esse" },
            { say: "The helping is still to come, so the main verb is not past.", eliminates: "essēs" }
          ],
          why: "After a future main verb comes the present subjunctive: <i>sīs</i>. The friendship is the reason." },
        { id: "c31-since-4", type: "choice", shuffle: true, gap: true,
          prompt: "“Since we <u>feared</u> the war, we fled.”" + GAP_PROMPT,
          words: [CUMS(), n("bellum", "acc", "bellum"), T(P(sv("timērēmus", "timeō", "we feared"), ",")), P(v("fūgimus", "fugiō", "we fled"), ".")],
          translation: "Since we <b>feared</b> the war, we fled.",
          options: forms(["timērēmus", "timeāmus", "timēre", "timent"]), answer: "timērēmus",
          whyNot: {
            "timeāmus": "<i>Timeāmus</i> is the present. The main verb <i>fūgimus</i> is past.",
            "timēre": "<i>Timēre</i> is “to fear” and has no person.",
            "timent": "<i>Timent</i> is “they fear”: another person, and an indicative."
          },
          clues: [
            { say: "The clause says “we”.", eliminates: "timent" },
            { say: "An infinitive has no person.", eliminates: "timēre" }
          ],
          why: "After the past <i>fūgimus</i> comes the imperfect subjunctive: <i>timēre</i> with <b>-mus</b>, its <b>e</b> long." },
        { id: "c31-since-5", type: "choice", shuffle: true,
          prompt: SAYS("Cum librum nōn habeam, audiō"),
          options: meanings([["nobook", "Since I have no book, I listen."], ["withbook", "I listen with my book."], ["aim", "I listen to get a book."], ["others", "They listen: I have no book."]]), answer: "nobook",
          whyNot: {
            withbook: "“With my book” would be <i>cum librō meō</i>. <i>Librum</i> is the object of <i>habeam</i>.",
            aim: "An aim opens with <i>ut</i>. This clause opens with <i>cum</i>.",
            others: "The <b>-ō</b> of <i>audiō</i> says “I”. “They listen” is <i>audiunt</i>."
          },
          clues: [
            { say: "The person who listens is “I”.", eliminates: "others" },
            { say: "<i>Librum</i> is no ablative.", eliminates: "withbook" }
          ],
          why: "Why do I listen? The clause gives the reason: <i>cum librum nōn habeam</i>, “since I have no book”." },
        { id: "c31-since-6", type: "choice", shuffle: true,
          prompt: KINDOF("Since the boy is her brother, she loves him."),
          options: kinds(), answer: "cau",
          whyNot: {
            tmp: "A temporal clause says “when” and names the time.",
            crc: "A circumstantial clause says “when” and sets the scene.",
            adv: "An adversative clause says “although”: something stands in the way."
          },
          clues: [
            { say: "Nothing stands in the way of this love.", eliminates: "adv" },
            { say: "The clause names no time.", eliminates: "tmp" }
          ],
          why: "“Since” gives the reason, in Latin <i>cum frāter eius sit</i>. That is a causal clause." },
        { id: "c31-since-7", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [CUMS(), n("puer", "nom", "puer"), T(P(vq("discesserit", "discēdō", "go away", "subjunctive"), ",")), n("māter", "nom", "māter"), P(v("dolet", "doleō", "grieves"), ".")],
          translation: "Since the boy <b>went away</b>, his mother grieves.",
          options: meanings([["earlier", "went away"], ["now", "is going away"], ["later", "will go away"], ["todo", "may go away"]]), answer: "earlier",
          whyNot: {
            now: "“Is going away” is the present, <i>discēdat</i>.",
            later: "“Will go away” is no reason yet. The perfect stem tells of the past.",
            todo: "“May” belongs to an aim with <i>ut</i>. A reason is a plain fact."
          },
          clues: [
            { say: "English says a plain fact after “since”.", eliminates: "todo" },
            { say: "The stem is <b>discess-</b>, not <b>discēd-</b>.", eliminates: "now" }
          ],
          why: "<i>Discesserit</i> is the perfect subjunctive. After the present <i>dolet</i> it tells what happened before." },
        { id: "c31-since-8", type: "choice", shuffle: true, gap: true,
          prompt: "“Since he <u>had read</u> the book, he knew everything.”" + GAP_PROMPT,
          words: [CUMS(), n("librum", "acc", "liber"), T(P(sv("lēgisset", "legō", "he had read"), ",")), n("omnia", "acc", "omnis"), P(v("sciēbat", "sciō", "he knew"), ".")],
          translation: "Since he <b>had read</b> the book, he knew everything.",
          options: forms(["lēgisset", "legeret", "lēgerit", "legat"]), answer: "lēgisset",
          whyNot: {
            "legeret": "<i>Legeret</i> is “was reading”: he would not be through with it yet.",
            "lēgerit": "The perfect subjunctive follows a present or a future. <i>Sciēbat</i> is past.",
            "legat": "<i>Legat</i> is the present. The main verb is past."
          },
          clues: [
            { say: "He was through with the book before he knew it all.", eliminates: "legeret" },
            { say: "“Had read” is no present.", eliminates: "legat" }
          ],
          why: "After the past <i>sciēbat</i> the earlier time is the pluperfect subjunctive: <i>lēgisse</i> with <b>-t</b>." },
        { id: "c31-since-9", type: "choice", shuffle: true,
          prompt: "Which question does a causal clause answer?",
          options: meanings([["reason", "Why?"], ["hour", "At what time?"], ["place", "In what place?"], ["person", "Which person?"]]), answer: "reason",
          whyNot: {
            hour: "The time is told by a temporal clause.",
            place: "A place is told by <i>ubi</i>, “where”.",
            person: "A person is told by a noun or by <i>quī</i>, “who”."
          },
          clues: [
            { say: "A place would need “where”.", eliminates: "place" },
            { say: "“Since” does not name an hour here.", eliminates: "hour" }
          ],
          why: "“Since it is night”: that is why the boys sleep. <i>Causa</i>, “cause, reason”, is inside the word <b>causal</b>." },
        { id: "c31-since-10", type: "choice", shuffle: true,
          prompt: LATIN("Since he was wise, we praised him."),
          options: forms(["Cum sapiēns esset, eum laudāvimus", "Cum sapiēns sit, eum laudāvimus", "Ut sapiēns esset, eum laudāvimus", "Cum sapiēns esse, eum laudāvimus"]), answer: "Cum sapiēns esset, eum laudāvimus",
          whyNot: {
            "Cum sapiēns sit, eum laudāvimus": "The present <i>sit</i> cannot follow the past verb <i>laudāvimus</i>.",
            "Ut sapiēns esset, eum laudāvimus": "<i>Ut</i> names an aim: “so that he might be wise”.",
            "Cum sapiēns esse, eum laudāvimus": "<i>Esse</i> is “to be”. The clause needs a verb with a person."
          },
          clues: [
            { say: "“Since” is not <i>ut</i>.", eliminates: "Ut sapiēns esset, eum laudāvimus" },
            { say: "“He was” is no infinitive.", eliminates: "Cum sapiēns esse, eum laudāvimus" }
          ],
          why: "The reason in the past: <i>cum</i> with the imperfect subjunctive <i>esset</i>, after the past <i>laudāvimus</i>." },
        { id: "c31-since-11", type: "sentence", shuffle: true, prompt: CUM_PROMPT,
          words: [n("Cōnsul", "nom", "cōnsul"), T(CUMQ("cum")), AFTER(n("cūrā", "abl", "cūra"), "cum"), P(v("audit", "audiō", "listens"), ".")],
          translation: "The consul listens <b>with</b> care.",
          options: cums(), answer: "wth",
          whyNot: {
            whn: "“When” needs a clause. <i>Audit</i> is what the consul does.",
            snc: "A reason would stand in a clause with a subjunctive. <i>Cūrā</i> is a noun.",
            alt: "“Although” needs a clause, and care does not stand in the way."
          },
          clues: [
            { say: "Care helps the listening. It is no obstacle.", eliminates: "alt" },
            { say: "The only verb is an indicative, and it is the consul’s.", eliminates: "snc" }
          ],
          why: "<i>Cūrā</i> is an ablative right after <i>cum</i>: the ablative of manner, “with care”. No clause here." },
        { id: "c31-since-12", type: "choice", shuffle: true,
          prompt: "Which of these older words also means “since”?",
          options: forms(["quoniam", "quandō", "quot", "quam"]), answer: "quoniam",
          whyNot: {
            "quandō": "<i>Quandō</i> asks “when?”",
            "quot": "<i>Quot</i> is “how many”.",
            "quam": "<i>Quam</i> is “how” or, after a comparative, “than”."
          },
          clues: [
            { say: "It does not count.", eliminates: "quot" },
            { say: "It does not compare.", eliminates: "quam" }
          ],
          why: "<i>Quoniam</i>, “since, inasmuch as”, and <i>quod</i>, “because”, give a reason too. They stand with an indicative." },
        { id: "c31-since-13", type: "choice", shuffle: true, gap: true,
          prompt: "“Since our friends <u>have come</u>, we are glad.”" + GAP_PROMPT,
          words: [CUMS(), n("amīcī", "nom", "amīcus"), T(P(sv("vēnerint", "veniō", "have come"), ",")), P(v("gaudēmus", "gaudeō", "we are glad"), ".")],
          translation: "Since our friends <b>have come</b>, we are glad.",
          options: forms(["vēnerint", "vēnissent", "venīrent", "vēnērunt"]), answer: "vēnerint",
          whyNot: {
            "vēnissent": "The pluperfect follows a past verb. <i>Gaudēmus</i> is present.",
            "venīrent": "The imperfect follows a past verb. <i>Gaudēmus</i> is present.",
            "vēnērunt": "<i>Vēnērunt</i> is the indicative. “Since” takes a subjunctive."
          },
          clues: [
            { say: "The ending <b>-ērunt</b> is an indicative’s.", eliminates: "vēnērunt" },
            { say: "We are glad now: no pluperfect can follow.", eliminates: "vēnissent" }
          ],
          why: "After the present <i>gaudēmus</i> the earlier time is the perfect subjunctive: <b>vēn-</b> with <b>-erint</b>." },
        { id: "c31-since-14", type: "choice", shuffle: true,
          prompt: "<i>Cum pater venīret</i> can say “when Father was coming”. What else can it say?",
          options: meanings([["why", "since Father was coming"], ["along", "along with Father"], ["aim", "so that Father might come"], ["now", "since Father is coming"]]), answer: "why",
          whyNot: {
            along: "“With Father” is <i>cum patre</i>. <i>Pater</i> is a nominative.",
            aim: "“So that” is <i>ut</i>, not <i>cum</i>.",
            now: "“Is coming” would be the present, <i>veniat</i>."
          },
          clues: [
            { say: "<i>Venīret</i> is an imperfect.", eliminates: "now" },
            { say: "<i>Pater</i> is the subject of a verb.", eliminates: "along" }
          ],
          why: "“When” and “since” look alike: the same <i>cum</i>, the same subjunctive. The rest of the sentence decides." }
      ]
    },
    /* ============================ FILE 4 ============================ */
    {
      id: "c31-although", n: 4, title: "Although … Nevertheless", notebook: "c31-cum",
      blurb: "Cum senex sit, tamen currit: “although … nevertheless”.",
      briefing: [
        { mood: "wave",
          say: "A strange case, Detective: <i>Cum senex sit, tamen currit</i>. He is an old man, and he runs. The clause tells what stood in the way." },
        { mood: "point", show: "recap",
          say: "So <i>cum</i> is “<b>although</b>” here: “Although he is an old man, nevertheless he runs.” The book calls the clause <b>adversative</b>." },
        { mood: "think",
          say: "Look for the clue word <i>tamen</i>, “nevertheless, still”, in the main clause. Where it stands, <i>cum</i> is “although”." },
        { mood: "search", point: "notebook",
          say: "Mood and tense stay the same: a subjunctive, and the sequence of tenses. Only the sense changes. See your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "cum with a subjunctive, then tamen" },
          { k: "verb", text: "cum senex sit: although he is old" },
          { k: "verb", text: "tamen: nevertheless, still" },
          { k: "verb", text: "after a past verb: esset, fuisset" },
          { k: "verb", text: "this clause is called adversative" }
        ]
      },
      questions: [
        { id: "c31-although-1", type: "sentence", shuffle: true, prompt: CUM_PROMPT,
          words: [T(CUMQ()), n("senex", "nom", "senex"), P(sv("sit", "sum", "he is"), ","), TAMEN(), P(v("currit", "currō", "he runs"), ".")],
          translation: "<b>Although</b> he is an old man, still he runs.",
          options: cums(), answer: "alt",
          whyNot: {
            wth: "“With an old man” is <i>cum sene</i>. <i>Senex</i> is a nominative.",
            whn: "“When” does not fit <i>tamen</i>, “nevertheless”.",
            snc: "Old age is no reason to run. And <i>tamen</i> says: in spite of it."
          },
          clues: [
            { say: "<i>Senex</i> goes with the verb <i>sit</i>.", eliminates: "wth" },
            { say: "Does an old man run because he is old?", eliminates: "snc" }
          ],
          why: "<i>Tamen</i>, “nevertheless”, is the sign: what the <i>cum</i> clause tells stood in the way, and he runs all the same." },
        { id: "c31-although-2", type: "choice", shuffle: true,
          prompt: "Which word in the main clause shows that <i>cum</i> is “although”?",
          options: forms(["tamen", "tum", "tam", "itaque"]), answer: "tamen",
          whyNot: {
            "tum": "<i>Tum</i> is “then” and goes with <i>cum</i>, “when”.",
            "tam": "<i>Tam</i> is “so” and goes with <i>ut</i>, “that”.",
            "itaque": "<i>Itaque</i> is “therefore”. It would follow a reason."
          },
          clues: [
            { say: "“Therefore” fits a reason, not an obstacle.", eliminates: "itaque" },
            { say: "“Then” points to a time.", eliminates: "tum" }
          ],
          why: "<i>Tamen</i> is “nevertheless, still”. It answers an “although” in the clause before it." },
        { id: "c31-although-3", type: "choice", shuffle: true, gap: true,
          prompt: "“Although we were free, <u>nevertheless</u> we stayed.”" + WORD_PROMPT,
          words: [CUMA(), n("līberī", "nom", "līber"), P(sv("essēmus", "sum", "we were"), ","), T(TAMEN()), P(v("mānsimus", "(re)maneō", "we stayed"), ".")],
          translation: "Although we were free, <b>nevertheless</b> we stayed.",
          options: forms(["tamen", "enim", "igitur", "quoque"]), answer: "tamen",
          whyNot: {
            "enim": "<i>Enim</i> is “for, in fact”. It gives a reason.",
            "igitur": "<i>Igitur</i> is “therefore”. Freedom is no reason to stay.",
            "quoque": "<i>Quoque</i> is “also, too”."
          },
          clues: [
            { say: "“Too” would add a second thing.", eliminates: "quoque" },
            { say: "The sentence draws no “therefore”.", eliminates: "igitur" }
          ],
          why: "<i>Tamen</i>, “nevertheless”: we could go, and all the same we stayed." },
        { id: "c31-although-4", type: "sentence", shuffle: true, prompt: MOOD_PROMPT,
          words: [CUMA(), n("nox", "nom", "nox"), T(P(vq("esset", "sum", "be", "subjunctive"), ",")), TAMEN(), P(v("legēbant", "legō", "they were reading"), ".")],
          translation: "Although it <b>was</b> night, still they were reading.",
          options: moods(), answer: "subj",
          whyNot: {
            ind: "The indicative would be <i>erat</i>. “Although” takes a subjunctive.",
            imp: "The clause gives no order. It tells what stood in the way.",
            inf: "The infinitive is <i>esse</i>. The <b>-t</b> gives <i>esset</i> a person."
          },
          clues: [
            { say: "The ending <b>-t</b> gives a person.", eliminates: "inf" },
            { say: "<i>Erat</i> would be the plain past.", eliminates: "ind" }
          ],
          why: "<i>Esset</i> is the imperfect subjunctive, after the past <i>legēbant</i>. The night did not stop the readers." },
        { id: "c31-although-5", type: "choice", shuffle: true, gap: true,
          prompt: "“Although the way <u>is</u> long, still we run.”" + GAP_PROMPT,
          words: [CUMA(), n("via", "nom", "via"), A(n("longa", "nom", "longus"), "via"), T(P(sv("sit", "sum", "is"), ",")), TAMEN(), P(v("currimus", "currō", "we run"), ".")],
          translation: "Although the way <b>is</b> long, still we run.",
          options: forms(["sit", "est", "esset", "esse"]), answer: "sit",
          whyNot: {
            "est": "<i>Est</i> is the indicative. “Although” takes a subjunctive.",
            "esset": "<i>Esset</i> is the imperfect: “was”. It follows a past verb.",
            "esse": "<i>Esse</i> has no person and makes no clause with <i>cum</i>."
          },
          clues: [
            { say: "The main verb is present, so no imperfect follows.", eliminates: "esset" },
            { say: "The clause needs a verb with a person.", eliminates: "esse" }
          ],
          why: "After the present main verb <i>currimus</i> comes the present subjunctive of <i>sum</i>: <i>sit</i>." },
        { id: "c31-although-6", type: "choice", shuffle: true,
          prompt: KINDOF("Although he was free, still he stayed."),
          options: kinds(), answer: "adv",
          whyNot: {
            tmp: "A temporal clause names the time with an indicative.",
            crc: "A circumstantial clause says “when” and sets the scene.",
            cau: "A causal clause gives a reason. Freedom is no reason to stay."
          },
          clues: [
            { say: "No time is named.", eliminates: "tmp" },
            { say: "He did not stay because he was free.", eliminates: "cau" }
          ],
          why: "“Although … still”: the clause tells what stood against the staying. What is <b>adverse</b> stands against you." },
        { id: "c31-although-7", type: "choice", shuffle: true,
          prompt: "<i>Cum senex esset, tamen nāvigābat.</i> What stood in the way?",
          options: meanings([["age", "his old age"], ["fear", "his fear"], ["storm", "a storm"], ["none", "nothing at all"]]), answer: "age",
          whyNot: {
            fear: "Fear would be <i>cum timēret</i>. The clause says <i>senex</i>.",
            storm: "No <i>tempestās</i> stands in the sentence.",
            none: "<i>Tamen</i>, “nevertheless”, says that something did stand in the way."
          },
          clues: [
            { say: "<i>Tamen</i> always answers an obstacle.", eliminates: "none" },
            { say: "The weather is not named.", eliminates: "storm" }
          ],
          why: "“Although he was an old man, nevertheless he was sailing.” What the <i>cum</i> clause tells is the obstacle." },
        { id: "c31-although-8", type: "choice", shuffle: true, gap: true,
          prompt: "“Although all <u>had fled</u>, nevertheless I stayed.”" + GAP_PROMPT,
          words: [CUMA(), n("omnēs", "nom", "omnis"), T(P(sv("fūgissent", "fugiō", "had fled"), ",")), TAMEN(), P(v("mānsī", "(re)maneō", "I stayed"), ".")],
          translation: "Although all <b>had fled</b>, nevertheless I stayed.",
          options: forms(["fūgissent", "fugiant", "fugerent", "fūgisse"]), answer: "fūgissent",
          whyNot: {
            "fugiant": "<i>Fugiant</i> is the present. The main verb <i>mānsī</i> is past.",
            "fugerent": "<i>Fugerent</i> is “were fleeing”: they would still be on the way.",
            "fūgisse": "<i>Fūgisse</i> is “to have fled” and has no person."
          },
          clues: [
            { say: "“They” needs an ending of its own.", eliminates: "fūgisse" },
            { say: "“Had fled” is no present.", eliminates: "fugiant" }
          ],
          why: "First all fled, then I stayed on alone: the pluperfect subjunctive, <i>fūgisse</i> with <b>-nt</b>." },
        { id: "c31-although-9", type: "choice", shuffle: true,
          prompt: SAYS("Cum hoc sciat, tamen tacet"),
          options: meanings([["still", "He knows it and still is silent."], ["because", "He is silent since he knows it."], ["lost", "He is silent and knows nothing."], ["past", "He knew it and still was silent."]]), answer: "still",
          whyNot: {
            because: "“Since” would have no <i>tamen</i>. <i>Tamen</i> says: in spite of it.",
            lost: "No <i>nōn</i> stands in the sentence: he does know it.",
            past: "<i>Sciat</i> and <i>tacet</i> are present. “Knew” would be <i>scīret</i>."
          },
          clues: [
            { say: "The sentence has no “not”.", eliminates: "lost" },
            { say: "Both verbs are present.", eliminates: "past" }
          ],
          why: "Word by word: “Although he knows this, nevertheless he is silent.” He could speak, and he does not." },
        { id: "c31-although-10", type: "choice", shuffle: true,
          prompt: "<i>Cum perīculum esset, tamen mānsērunt.</i> What did they do?",
          options: meanings([["brave", "They stayed despite the danger."], ["reason", "They stayed because of danger."], ["fled", "They fled from the danger."], ["free", "They stayed: the danger was over."]]), answer: "brave",
          whyNot: {
            reason: "“Because of” is a reason. <i>Tamen</i> marks an obstacle.",
            fled: "<i>Mānsērunt</i> is “they stayed”. “They fled” is <i>fūgērunt</i>.",
            free: "<i>Esset</i> is “was”: the danger was there at the time."
          },
          clues: [
            { say: "<i>Mānsērunt</i> comes from <i>maneō</i>.", eliminates: "fled" },
            { say: "The danger and the staying are at the same time.", eliminates: "free" }
          ],
          why: "“Although there was danger, nevertheless they stayed.” Without <i>tamen</i> and with <i>fūgērunt</i> it would be “since”." },
        { id: "c31-although-11", type: "sentence", shuffle: true, prompt: CUM_PROMPT,
          words: [P(n("Puella", "nom", "puella"), ","), T(CUMQ("cum")), P(sv("dubitāret", "dubitō", "she hesitated"), ","), TAMEN(), P(v("dīxit", "dīcō", "she spoke"), ".")],
          translation: "The girl, <b>although</b> she hesitated, still spoke.",
          options: cums(), answer: "alt",
          whyNot: {
            wth: "No ablative follows. After <i>cum</i> comes a verb.",
            whn: "With “when” no <i>tamen</i>, “still”, would be needed.",
            snc: "Nobody speaks because of a doubt. <i>Tamen</i> says: in spite of it."
          },
          clues: [
            { say: "Doubt holds a person back. It is no reason to speak.", eliminates: "snc" },
            { say: "No noun stands after <i>cum</i>.", eliminates: "wth" }
          ],
          why: "The clause stands between commas, <i>tamen</i> right after it. She was not sure, and she spoke: “although”." },
        { id: "c31-although-12", type: "choice", shuffle: true,
          prompt: LATIN("Although he had seen me, still he was silent."),
          options: forms(["Cum mē vīdisset, tamen tacuit", "Cum mē vīdisset, itaque tacuit", "Cum mē videat, tamen tacuit", "Cum mē vidēre, tamen tacuit"]), answer: "Cum mē vīdisset, tamen tacuit",
          whyNot: {
            "Cum mē vīdisset, itaque tacuit": "<i>Itaque</i> is “therefore”. “Still” is <i>tamen</i>.",
            "Cum mē videat, tamen tacuit": "<i>Videat</i> is the present: “sees”. “Had seen” is the pluperfect.",
            "Cum mē vidēre, tamen tacuit": "<i>Vidēre</i> is “to see”. A clause needs a verb with a person."
          },
          clues: [
            { say: "“Still” is not “therefore”.", eliminates: "Cum mē vīdisset, itaque tacuit" },
            { say: "“He had seen” is no infinitive.", eliminates: "Cum mē vidēre, tamen tacuit" }
          ],
          why: "“Had seen” before a past verb: the pluperfect subjunctive <i>vīdisset</i>. <i>Tamen</i> makes <i>cum</i> “although”." },
        { id: "c31-although-13", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [CUMA(), n("hostēs", "nom", "hostis"), T(P(vq("vēnerint", "veniō", "come", "subjunctive"), ",")), TAMEN(), P(v("manēmus", "(re)maneō", "we stay"), ".")],
          translation: "Although the enemy <b>have come</b>, still we stay.",
          options: meanings([["here", "have come"], ["before", "had come"], ["ongoing", "were coming"], ["later", "will come"]]), answer: "here",
          whyNot: {
            before: "“Had come” is the pluperfect, <i>vēnissent</i>. It follows a past verb.",
            ongoing: "“Were coming” is the imperfect, <i>venīrent</i>.",
            later: "“Will come” is <i>venient</i>, an indicative. The enemy are here."
          },
          clues: [
            { say: "The main verb is present: “we stay”. No pluperfect follows it.", eliminates: "before" },
            { say: "The stem is <b>vēn-</b>: the coming is over.", eliminates: "later" }
          ],
          why: "<i>Vēnerint</i> is the perfect subjunctive. After the present <i>manēmus</i> it tells what has happened before." },
        { id: "c31-although-14", type: "choice", shuffle: true, gap: true,
          prompt: "“Although I had <u>not</u> slept, still I laughed.”" + WORD_PROMPT,
          words: [CUMA(), T(NON()), P(sv("dormīvissem", "dormiō", "I had slept"), ","), TAMEN(), P(v("rīsī", "rīdeō", "I laughed"), ".")],
          translation: "Although I had <b>not</b> slept, still I laughed.",
          options: forms(["nōn", "nē", "nec", "nihil"]), answer: "nōn",
          whyNot: {
            "nē": "<i>Nē</i> is the “not” of a wish or an aim. A fact has another.",
            "nec": "<i>Nec</i> is “and not”. It joins two things.",
            "nihil": "<i>Nihil</i> is “nothing”. Nobody sleeps a thing."
          },
          clues: [
            { say: "No “and” stands in the English.", eliminates: "nec" },
            { say: "“Nothing” is more than “not”.", eliminates: "nihil" }
          ],
          why: "A <i>cum</i> clause tells a fact, although its verb is subjunctive. So its “not” is <i>nōn</i>." }
      ]
    },
    /* ============================ FILE 5 ============================ */
    {
      id: "c31-which", n: 5, title: "Which Cum Is It?", notebook: "c31-cum",
      blurb: "Temporal, circumstantial, causal, adversative.",
      briefing: [
        { mood: "wave",
          say: "Four kinds of clause hide in one small word. Ask three questions, Detective, and <i>cum</i> gives itself away." },
        { mood: "point",
          say: "One: is there a verb? A lone ablative means “with”. Two: which mood? An <b>indicative</b> means the exact time, “when”." },
        { mood: "think", show: "recap",
          say: "Three, for a <b>subjunctive</b>: does <i>tamen</i> stand in the main clause? Then it is “although”. If not, does the clause tell why? Then it is “since”." },
        { mood: "search", point: "notebook",
          say: "If it only sets the scene, it is “when” again. And beware: other little words open clauses too, <i>ut</i> and <i>quandō</i> among them. See your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "abl", text: "an ablative, no verb: with" },
          { k: "verb", text: "indicative: when, the exact time" },
          { k: "verb", text: "subjunctive and tamen: although" },
          { k: "verb", text: "subjunctive that tells why: since" },
          { k: "verb", text: "subjunctive that sets the scene: when" }
        ]
      },
      questions: [
        { id: "c31-which-1", type: "sentence", shuffle: true, prompt: KIND_PROMPT,
          words: [T(CUMQ()), pr("tē", "acc", "tū", "you (sg.)"), P(v("vidēbō", "videō", "I will see"), ","), x("tum", "tum", "then"), P(v("gaudēbō", "gaudeō", "I will be glad"), ".")],
          translation: "<b>When</b> I see you (sg.), then I will be glad.",
          options: kinds(), answer: "tmp",
          whyNot: {
            crc: "A circumstantial clause has a subjunctive. <i>Vidēbō</i> is an indicative.",
            cau: "A causal clause has a subjunctive, and the sentence says “then”.",
            adv: "An adversative clause has <i>tamen</i> after it. Here stands <i>tum</i>, “then”."
          },
          clues: [
            { say: "<i>Tum</i> is no <i>tamen</i>.", eliminates: "adv" },
            { say: "“Then” points to a time, not to a reason.", eliminates: "cau" }
          ],
          why: "<i>Vidēbō</i> is a future indicative, and <i>tum</i> points to the exact time: the temporal clause." },
        { id: "c31-which-2", type: "choice", shuffle: true,
          prompt: "<i>Cum sōl occideret, mānsimus.</i> “When the sun was setting, we stayed.” Which kind?",
          options: kinds(), answer: "crc",
          whyNot: {
            tmp: "The temporal clause has an indicative: <i>cum sōl occidēbat</i>.",
            cau: "The English says “when”. A causal clause says “since”.",
            adv: "No <i>tamen</i> stands in the main clause."
          },
          clues: [
            { say: "Nothing in the sentence says “nevertheless”.", eliminates: "adv" },
            { say: "The clause sets the scene. It gives no reason.", eliminates: "cau" }
          ],
          why: "“When” with the imperfect subjunctive <i>occideret</i>: an evening scene. That is the circumstantial clause." },
        { id: "c31-which-3", type: "sentence", shuffle: true, prompt: CUM_PROMPT,
          words: [T(CUMQ()), n("multa", "acc", "multus"), P(sv("sciās", "sciō", "you (sg.) know"), ","), pr("tē", "acc", "tū", "you (sg.)"), P(v("rogō", "rogō", "I ask"), ".")],
          translation: "<b>Since</b> you (sg.) know many things, I ask you.",
          options: cumsNoWhen(), answer: "snc",
          whyNot: {
            wth: "“With many” would be <i>cum multīs</i>. <i>Multa</i> is the object of <i>sciās</i>.",
            alt: "Knowing much does not stand in the way of a question. And no <i>tamen</i> stands here.",
            sot: "“So that” is <i>ut</i>."
          },
          clues: [
            { say: "No ablative stands after <i>cum</i>.", eliminates: "wth" },
            { say: "“Although” would need <i>tamen</i>.", eliminates: "alt" }
          ],
          why: "Why do I ask you (sg.)? Because you know many things. The clause with <i>sciās</i> gives the reason." },
        { id: "c31-which-4", type: "sentence", shuffle: true, prompt: KIND_PROMPT,
          words: [T(CUMQ()), n("liber", "nom", "liber"), A(n("longus", "nom", "longus"), "liber"), P(sv("sit", "sum", "is"), ","), TAMEN(), P(v("legō", "legō", "I read"), ".")],
          translation: "<b>Although</b> the book is long, still I read it.",
          options: kinds(), answer: "adv",
          whyNot: {
            tmp: "The temporal clause has an indicative: <i>est</i>.",
            crc: "“When” would not need <i>tamen</i>, “still”.",
            cau: "Nobody reads a book because it is long. <i>Tamen</i> marks an obstacle."
          },
          clues: [
            { say: "<i>Sit</i> is no indicative.", eliminates: "tmp" },
            { say: "A long book is no reason to read.", eliminates: "cau" }
          ],
          why: "<i>Tamen</i> stands in the main clause, so <i>cum</i> is “although”: the adversative clause." },
        { id: "c31-which-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The boys run <u>to</u> see the ship.”" + WORD_PROMPT,
          words: [n("Puerī", "nom", "puer"), v("currunt", "currō", "run"), T(UT()), n("nāvem", "acc", "nāvis"), P(sv("videant", "videō", "they may see"), ".")],
          translation: "The boys run <b>to</b> see the ship.",
          options: forms(["ut", "cum", "nē", "quod"]), answer: "ut",
          whyNot: {
            "cum": "<i>Cum videant</i> would be “since they see”. The ship is still to be seen.",
            "nē": "<i>Nē</i> would say “so that they may not see”.",
            "quod": "<i>Quod</i> is “because”. The boys have an aim, not a reason."
          },
          clues: [
            { say: "The boys want to see the ship. No “not” is there.", eliminates: "nē" },
            { say: "Seeing is what they aim at. It is no reason yet.", eliminates: "quod" }
          ],
          why: "An aim opens with <i>ut</i>: a purpose clause. <i>Cum</i> tells a time, a reason or an obstacle, never an aim." },
        { id: "c31-which-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The king asks <u>when</u> you (sg.) are coming.”" + WORD_PROMPT,
          words: [n("Rēx", "nom", "rēx"), v("rogat", "rogō", "asks"), T(QUANDO()), P(sv("veniās", "veniō", "you (sg.) are coming"), ".")],
          translation: "The king asks <b>when</b> you (sg.) are coming.",
          options: forms(["quandō", "cum", "tum", "dum"]), answer: "quandō",
          whyNot: {
            "cum": "<i>Cum</i> does not ask. It tells the time of the main verb.",
            "tum": "<i>Tum</i> is “then” and opens no clause.",
            "dum": "<i>Dum</i> is “while”."
          },
          clues: [
            { say: "“While” is another word.", eliminates: "dum" },
            { say: "“Then” does not ask anything.", eliminates: "tum" }
          ],
          why: "After <i>rogat</i> comes an indirect question, and the “when” that asks is <i>quandō</i>." },
        { id: "c31-which-7", type: "choice", shuffle: true,
          prompt: "Which of these is no clause, but an ablative absolute?",
          options: forms(["pāce factā", "cum pāx sit", "cum pāx esset", "cum pācem amēmus"]), answer: "pāce factā",
          whyNot: {
            "cum pāx sit": "<i>Sit</i> is a verb with a person: “since there is peace”.",
            "cum pāx esset": "<i>Esset</i> is a verb with a person: “when there was peace”.",
            "cum pācem amēmus": "<i>Amēmus</i> is a verb with a person: “since we love peace”."
          },
          clues: [
            { say: "A clause has a verb with a person, like <i>esset</i>.", eliminates: "cum pāx esset" },
            { say: "“We” is hidden in the ending <b>-mus</b>.", eliminates: "cum pācem amēmus" }
          ],
          why: "A noun and a participle in the ablative: “when peace had been made”. It says in two words what a clause says in more." },
        { id: "c31-which-8", type: "choice", shuffle: true,
          prompt: "What does <i>cum hostibus</i> mean?",
          options: meanings([["beside", "with the enemy"], ["came", "when the enemy came"], ["cause", "since they are the enemy"], ["odds", "although the enemy came"]]), answer: "beside",
          whyNot: {
            came: "“Came” is a verb. No verb stands beside <i>cum</i> here.",
            cause: "“Since” needs a clause with a subjunctive verb.",
            odds: "“Although” needs a clause, and <i>tamen</i> after it."
          },
          clues: [
            { say: "Is there a verb? No.", eliminates: "came" },
            { say: "No <i>tamen</i> stands here.", eliminates: "odds" }
          ],
          why: "<i>Hostibus</i> is an ablative and there is no verb: this <i>cum</i> is the preposition." },
        { id: "c31-which-9", type: "choice", shuffle: true,
          prompt: "<i>Cum sciat, tacet</i> and <i>Cum sciat, tamen tacet</i>: what does <i>tamen</i> change?",
          options: meanings([["turn", "“since” becomes “although”"], ["swap", "“although” becomes “since”"], ["past", "the present becomes a past"], ["none", "nothing at all"]]), answer: "turn",
          whyNot: {
            swap: "Turned round. It is with <i>tamen</i> that <i>cum</i> is “although”.",
            past: "<i>Sciat</i> and <i>tacet</i> are present both times.",
            none: "It is only one word, but the sense is another one."
          },
          clues: [
            { say: "The verbs stay as they are.", eliminates: "past" },
            { say: "<i>Tamen</i> is no empty word.", eliminates: "none" }
          ],
          why: "“Since he knows, he is silent.” “Although he knows, still he is silent.” The reason has become an obstacle." },
        { id: "c31-which-10", type: "choice", shuffle: true,
          prompt: "<i>Cum nox esset, lūnam vidēbāmus.</i> “When it was night, …” Which kind?",
          options: kinds(), answer: "crc",
          whyNot: {
            tmp: "The temporal clause has an indicative: <i>cum nox erat</i>.",
            cau: "The English says “when”: a scene, not a reason.",
            adv: "No <i>tamen</i> stands in the main clause."
          },
          clues: [
            { say: "<i>Esset</i> is a subjunctive.", eliminates: "tmp" },
            { say: "The night does not stand in the way of the moon.", eliminates: "adv" }
          ],
          why: "The night is the scene in which it happened. “When” with a subjunctive is the circumstantial clause." },
        { id: "c31-which-11", type: "choice", shuffle: true, gap: true,
          prompt: "“Since he <u>had lost</u> the book, he was sad.”" + GAP_PROMPT,
          words: [CUMS(), n("librum", "acc", "liber"), T(P(sv("āmīsisset", "āmittō", "he had lost"), ",")), n("trīstis", "nom", "trīstis"), P(v("erat", "sum", "he was"), ".")],
          translation: "Since he <b>had lost</b> the book, he was sad.",
          options: forms(["āmīsisset", "āmīserit", "āmittat", "āmīserat"]), answer: "āmīsisset",
          whyNot: {
            "āmīserit": "<i>Āmīserit</i> follows a present or future main verb. <i>Erat</i> is past.",
            "āmittat": "<i>Āmittat</i> is the present. The loss came before.",
            "āmīserat": "<i>Āmīserat</i> is an indicative. “Since” needs a subjunctive."
          },
          clues: [
            { say: "“Since” takes one mood alone.", eliminates: "āmīserat" },
            { say: "“Had lost” is no present.", eliminates: "āmittat" }
          ],
          why: "First the loss, then the sadness: the pluperfect subjunctive after the past <i>erat</i>. The clause gives the reason." },
        { id: "c31-which-12", type: "choice", shuffle: true,
          prompt: "<i>Cum omnēs dormiant, magister tacet.</i> “Since all are sleeping, …” Which kind?",
          options: kinds(), answer: "cau",
          whyNot: {
            tmp: "The temporal clause has an indicative: <i>dormiunt</i>.",
            crc: "The English says “since”. The clause gives a reason, not a scene.",
            adv: "“Although” would need <i>tamen</i>."
          },
          clues: [
            { say: "<i>Dormiant</i> is a subjunctive.", eliminates: "tmp" },
            { say: "Look for <i>tamen</i>. It is not there.", eliminates: "adv" }
          ],
          why: "Why is the teacher silent? Because nobody is awake to listen. A clause that gives the reason is causal." },
        { id: "c31-which-13", type: "choice", shuffle: true,
          prompt: "Which sentence says that they won in spite of something?",
          options: forms(["Cum paucī essent, tamen vīcērunt", "Cum multī essent, vīcērunt", "Ut vincerent, vēnērunt", "Cum amīcīs vīcērunt"]), answer: "Cum paucī essent, tamen vīcērunt",
          whyNot: {
            "Cum multī essent, vīcērunt": "“Since they were many, they won.” That is a reason.",
            "Ut vincerent, vēnērunt": "“They came to win.” That is an aim.",
            "Cum amīcīs vīcērunt": "“They won with their friends.” Here <i>cum</i> is the preposition."
          },
          clues: [
            { say: "<i>Amīcīs</i> is an ablative.", eliminates: "Cum amīcīs vīcērunt" },
            { say: "<i>Ut</i> names an aim.", eliminates: "Ut vincerent, vēnērunt" }
          ],
          why: "“Although they were few, nevertheless they won.” The word that gives it away is <i>tamen</i>." },
        { id: "c31-which-14", type: "choice", shuffle: true,
          prompt: "“When” with an indicative and “when” with a subjunctive: what is the difference?",
          options: meanings([["both", "the exact time; the scene"], ["swap", "the scene; the exact time"], ["cause", "the reason; the obstacle"], ["none", "there is none"]]), answer: "both",
          whyNot: {
            swap: "Turned round. The indicative is the one that points to the exact time.",
            cause: "Reason and obstacle are “since” and “although”, both with a subjunctive.",
            none: "The mood is the difference, and the book has a name for each."
          },
          clues: [
            { say: "“When” is never “since” or “although”.", eliminates: "cause" },
            { say: "Think of <i>cum vēnistī, tum</i>: “at the moment when”.", eliminates: "swap" }
          ],
          why: "<i>Cum tē vidēbō</i>: that very moment, temporal. <i>Cum tē vidērem</i>: how things stood, circumstantial." }
      ]
    },
    /* ============================ FILE 6 ============================ */
    {
      id: "c31-fero", n: 6, title: "Fers, Fert, Fertis", notebook: "c31-fero-active",
      blurb: "Ferō, “carry, bring, bear”, drops a vowel.",
      briefing: [
        { mood: "wave",
          say: "A new suspect, and a strong one: <i>ferō</i>, “I carry, I bring, I bear”. It is a verb of the third conjugation, almost." },
        { mood: "point",
          say: "In three forms of the present it drops the vowel before the ending: <b>fers, fert, fertis</b>. Compare <i>agis, agit, agitis</i>." },
        { mood: "think", show: "recap",
          say: "The other three are regular: <i>ferō, ferimus, ferunt</i>. The infinitive has lost its vowel too: <b>ferre</b>, where <i>agō</i> has <i>agere</i>." },
        { mood: "search", point: "notebook",
          say: "And so have the orders: <b>fer!</b> and <b>ferte!</b> <i>Fer</i> joins an old gang of short ones: <i>dīc, dūc, fac</i>. The chart is in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "fers, fert, fertis: no vowel" },
          { k: "verb", text: "ferō, ferimus, ferunt: like agō" },
          { k: "verb", text: "ferre: to carry" },
          { k: "verb", text: "fer! ferte! like dīc! dīcite!" },
          { k: "verb", text: "ferō, ferre, tulī, lātum" }
        ]
      },
      questions: [
        { id: "c31-fero-1", type: "choice", shuffle: true,
          prompt: SAYSEN("ferō", "he carries"),
          options: forms(["fert", "fertur", "feret", "ferat"]), answer: "fert",
          whyNot: {
            "fertur": "<i>Fertur</i> is “he is carried”: the ending <b>-tur</b> is passive.",
            "feret": "<i>Feret</i> is the future: “he will carry”.",
            "ferat": "<i>Ferat</i> is the present subjunctive, with its <b>-a-</b>."
          },
          clues: [
            { say: "The sign <b>-a-</b> is the subjunctive’s in this conjugation.", eliminates: "ferat" },
            { say: "“Carries” is present. The <b>-e-</b> is the future’s.", eliminates: "feret" }
          ],
          why: "<i>Agit</i> has an <b>-i-</b>. In <i>fert</i> the ending <b>-t</b> stands right on the stem, with no vowel in between." },
        { id: "c31-fero-2", type: "choice", shuffle: true,
          prompt: SAYSEN("ferō", "you (sg.) carry"),
          options: forms(["fers", "ferris", "ferēs", "fer"]), answer: "fers",
          whyNot: {
            "ferris": "<i>Ferris</i> is “you (sg.) are carried”: <b>-ris</b> is passive.",
            "ferēs": "<i>Ferēs</i> is the future: “you (sg.) will carry”.",
            "fer": "<i>Fer</i> is an order: “carry!”"
          },
          clues: [
            { say: "“You (sg.) carry” is a statement, not an order.", eliminates: "fer" },
            { say: "A long <b>-ē-</b> makes the future.", eliminates: "ferēs" }
          ],
          why: "<i>Agis</i> has an <b>-i-</b>, <i>fers</i> has none: the ending <b>-s</b> stands right on the stem." },
        { id: "c31-fero-3", type: "choice", shuffle: true,
          prompt: SAYSEN("ferō", "you (pl.) carry"),
          options: forms(["fertis", "feriminī", "ferte", "ferētis"]), answer: "fertis",
          whyNot: {
            "feriminī": "<i>Feriminī</i> is “you (pl.) are carried”: <b>-minī</b> is passive.",
            "ferte": "<i>Ferte</i> is an order to more than one: “carry!”",
            "ferētis": "<i>Ferētis</i> is the future: “you (pl.) will carry”."
          },
          clues: [
            { say: "No order is given.", eliminates: "ferte" },
            { say: "The long <b>-ē-</b> belongs to a later time.", eliminates: "ferētis" }
          ],
          why: "<i>Agitis</i> has a vowel before <b>-tis</b>. Before <b>-s</b>, <b>-t</b> and <b>-tis</b> <i>ferō</i> has lost it: <i>fers, fert, fertis</i>." },
        { id: "c31-fero-4", type: "choice", shuffle: true,
          prompt: SAYSEN("ferō", "we carry"),
          options: forms(["ferimus", "ferimur", "ferēmus", "ferāmus"]), answer: "ferimus",
          whyNot: {
            "ferimur": "<i>Ferimur</i> is “we are carried”: <b>-mur</b> is passive.",
            "ferēmus": "<i>Ferēmus</i> is the future: “we will carry”.",
            "ferāmus": "<i>Ferāmus</i> is a subjunctive: “let us carry”."
          },
          clues: [
            { say: "“Let us” is not in the English.", eliminates: "ferāmus" },
            { say: "“We carry” is no future.", eliminates: "ferēmus" }
          ],
          why: "<i>Ferimus</i> is as regular as <i>agimus</i>. Three forms lose their vowel, and this is not one of them." },
        { id: "c31-fero-5", type: "choice", shuffle: true,
          prompt: SAYSEN("ferō", "they carry"),
          options: forms(["ferunt", "ferent", "ferant", "ferēbant"]), answer: "ferunt",
          whyNot: {
            "ferent": "<i>Ferent</i> is the future, like <i>agent</i>: “they will carry”.",
            "ferant": "<i>Ferant</i> is the present subjunctive, like <i>agant</i>.",
            "ferēbant": "<i>Ferēbant</i> is the imperfect: “they were carrying”."
          },
          clues: [
            { say: "The sign <b>-bā-</b> is the imperfect’s.", eliminates: "ferēbant" },
            { say: "One vowel is the subjunctive’s: <b>-a-</b>.", eliminates: "ferant" }
          ],
          why: "“They” is regular: <i>agunt, ferunt</i>. The vowel before <b>-nt</b> is <b>-u-</b>." },
        { id: "c31-fero-6", type: "choice", shuffle: true,
          prompt: "<i>ferō, … , tulī, lātum</i>: which form belongs in the gap?",
          options: forms(["ferre", "tulisse", "ferrī", "ferte"]), answer: "ferre",
          whyNot: {
            "tulisse": "<i>Tulisse</i> is “to have carried”, built on the third part.",
            "ferrī": "<i>Ferrī</i> is the passive infinitive, “to be carried”.",
            "ferte": "<i>Ferte</i> is an order, “carry!”"
          },
          clues: [
            { say: "The second part is an infinitive, “to …”.", eliminates: "ferte" },
            { say: "The second part is active.", eliminates: "ferrī" }
          ],
          why: "<i>Agere</i> has a vowel before <b>-re</b>, <i>ferre</i> has none: “to carry”. No other verb you know has a double <b>r</b> there." },
        { id: "c31-fero-7", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Bring</u> help, my friend!”" + GAP_PROMPT,
          words: [T(iv("Fer", "ferō", "bring!")), P(n("auxilium", "acc", "auxilium"), ","), P(n("amīce", "voc", "amīcus"), "!")],
          translation: "<b>Bring</b> help, my friend!",
          options: forms(["Fer", "Ferte", "Fers", "Ferre"]), answer: "Fer",
          whyNot: {
            "Ferte": "<i>Ferte</i> is an order to more than one. Here is one friend.",
            "Fers": "<i>Fers</i> is “you (sg.) bring”, a statement.",
            "Ferre": "<i>Ferre</i> is “to bring”."
          },
          clues: [
            { say: "How many friends are called? One: <i>amīce</i>.", eliminates: "Ferte" },
            { say: "An order needs no <b>-s</b>.", eliminates: "Fers" }
          ],
          why: "The order to one person is the bare stem: <i>fer!</i> So are <i>dīc!</i>, <i>dūc!</i> and <i>fac!</i>" },
        { id: "c31-fero-8", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Bring</u> the wine, boys!”" + GAP_PROMPT,
          words: [n("Vīnum", "acc", "vīnum"), T(P(iv("ferte", "ferō", "bring!"), ",")), P(n("puerī", "voc", "puer"), "!")],
          translation: "<b>Bring</b> the wine, boys!",
          options: forms(["ferte", "fer", "fertis", "feruntur"]), answer: "ferte",
          whyNot: {
            "fer": "<i>Fer</i> is an order to one. Here more than one boy is called.",
            "fertis": "<i>Fertis</i> is “you (pl.) bring”, a statement.",
            "feruntur": "<i>Feruntur</i> is “they are brought”."
          },
          clues: [
            { say: "The boys are to bring it. They are not brought themselves.", eliminates: "feruntur" },
            { say: "Count the boys: more than one.", eliminates: "fer" }
          ],
          why: "To more than one: the stem and <b>-te</b>, again with no vowel. <i>Agite</i> has one, <i>ferte</i> has not." },
        { id: "c31-fero-9", type: "choice", shuffle: true,
          prompt: "<i>Fer!</i> has no vowel at its end. Which three orders are like it?",
          options: forms(["dīc, dūc, fac", "age, mitte, pōne", "amā, dā, stā", "audī, venī, scī"]), answer: "dīc, dūc, fac",
          whyNot: {
            "age, mitte, pōne": "These have the <b>-e</b> that <i>fer</i> has lost.",
            "amā, dā, stā": "These end in <b>-ā</b>, the vowel of the first conjugation.",
            "audī, venī, scī": "These end in <b>-ī</b>, the vowel of the fourth conjugation."
          },
          clues: [
            { say: "Look for orders that end in a consonant.", eliminates: "amā, dā, stā" },
            { say: "A long <b>-ī</b> is a vowel too.", eliminates: "audī, venī, scī" }
          ],
          why: "“Say, lead, do, carry”: <i>dīc, dūc, fac, fer</i>. Four short orders to learn together." },
        { id: "c31-fero-10", type: "choice", shuffle: true,
          prompt: WHOIS("fertis"),
          options: persons(["2p", "2s", "3s", "1p"]), answer: "2p",
          whyNot: {
            "2s": "“You (sg.)” is <i>fers</i>, with <b>-s</b> alone.",
            "3s": "“He / she / it” is <i>fert</i>, with <b>-t</b> alone.",
            "1p": "“We” is <i>ferimus</i>, with <b>-mus</b>."
          },
          clues: [
            { say: "The ending is not <b>-mus</b>.", eliminates: "1p" },
            { say: "More than one person carries.", eliminates: "2s" }
          ],
          why: "The ending <b>-tis</b> is always “you (pl.)”, with a vowel before it or without one." },
        { id: "c31-fero-11", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Elephantus", "nom", "elephantus"), n("multōs", "acc", "multus"), T(P(v("fert", "ferō", "carry"), "."))],
          translation: "The elephant <b>carries</b> many people.",
          options: meanings([["now", "carries"], ["then", "was carrying"], ["later", "will carry"], ["wish", "let it carry"]]), answer: "now",
          whyNot: {
            then: "“Was carrying” is the imperfect, <i>ferēbat</i>.",
            later: "“Will carry” is the future, <i>feret</i>.",
            wish: "“Let it carry” is the subjunctive, <i>ferat</i>."
          },
          clues: [
            { say: "No sign <b>-bā-</b> is in the form.", eliminates: "then" },
            { say: "No <b>-a-</b>, so no “let”.", eliminates: "wish" }
          ],
          why: "<i>Fert</i> is the present. The later time would be <i>feret</i>: one small vowel makes the difference." },
        { id: "c31-fero-12", type: "choice", shuffle: true,
          prompt: SAYS("Magnōs labōrēs ferimus"),
          options: meanings([["bear", "We bear great labors."], ["shun", "We flee from great labors."], ["ease", "We end the great labors."], ["once", "We bore great labors."]]), answer: "bear",
          whyNot: {
            shun: "“We flee from” is <i>fugimus</i>.",
            ease: "To end a thing is not to carry it.",
            once: "“We bore” is a past. <i>Ferimus</i> is the present."
          },
          clues: [
            { say: "The verb is <i>ferō</i>, not <i>fugiō</i>.", eliminates: "shun" },
            { say: "<i>Ferimus</i> is like <i>agimus</i>: now.", eliminates: "once" }
          ],
          why: "What is heavy can be carried or endured. So <i>ferō</i> is also “bear, endure”, as in English “bear it!”" },
        { id: "c31-fero-13", type: "choice", shuffle: true,
          prompt: LATIN("We bring help to our friends."),
          options: forms(["Auxilium amīcīs ferimus", "Auxilium amīcīs ferēmus", "Auxilium amīcōs ferimus", "Auxilium amīcīs fertis"]), answer: "Auxilium amīcīs ferimus",
          whyNot: {
            "Auxilium amīcīs ferēmus": "<i>Ferēmus</i> is the future: “we will bring”.",
            "Auxilium amīcōs ferimus": "“To our friends” is a dative, <i>amīcīs</i>. <i>Amīcōs</i> is an object.",
            "Auxilium amīcīs fertis": "<i>Fertis</i> is “you (pl.) bring”."
          },
          clues: [
            { say: "The subject is “we”: <b>-mus</b>.", eliminates: "Auxilium amīcīs fertis" },
            { say: "To whom is help brought? Look for a dative.", eliminates: "Auxilium amīcōs ferimus" }
          ],
          why: "<i>Auxilium ferre</i>, “to bring help”, takes a dative for the person who is helped." },
        { id: "c31-fero-14", type: "choice", shuffle: true,
          prompt: "<i>Fers, fert, fertis</i> have lost a vowel. Which form has kept it?",
          options: forms(["ferimus", "ferre", "ferte", "fer"]), answer: "ferimus",
          whyNot: {
            "ferre": "<i>Agere</i> has an <b>-e-</b> before <b>-re</b>. <i>Ferre</i> has lost it.",
            "ferte": "<i>Agite</i> has an <b>-i-</b> before <b>-te</b>. <i>Ferte</i> has lost it.",
            "fer": "<i>Age</i> ends in <b>-e</b>. <i>Fer</i> has lost it."
          },
          clues: [
            { say: "Compare <i>agere</i>.", eliminates: "ferre" },
            { say: "Compare <i>age</i>.", eliminates: "fer" }
          ],
          why: "<i>Agimus, ferimus</i>: the same <b>-i-</b>. The short forms are <i>fers, fert, fertis, ferre, fer</i> and <i>ferte</i>." }
      ]
    },
    /* ============================ FILE 7 ============================ */
    {
      id: "c31-tuli", n: 7, title: "Ferō, Tulī, Lātum", notebook: "c31-fero-perfect",
      blurb: "Three stems, one verb: fer-, tul-, lāt-.",
      briefing: [
        { mood: "wave",
          say: "A master of disguise! The same verb goes about as <i>ferō</i>, as <i>tulī</i> and as <i>lātum</i>. English has such a one too: “go, went”." },
        { mood: "point",
          say: "On <b>fer-</b> stand the imperfect and the future, and both are regular: <i>ferēbam, ferēbās</i>; <i>feram, ferēs, feret</i>." },
        { mood: "think", show: "recap",
          say: "On <b>tul-</b> stand the perfect, the pluperfect and the future perfect: <i>tulī, tuleram, tulerō</i>, with the endings of every verb." },
        { mood: "search", point: "notebook",
          say: "And <b>lāt-</b> waits for the passive. You know it from English: to <b>translate</b> is to carry across. The charts are in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "ferō, ferre, tulī, lātum" },
          { k: "verb", text: "fer-: ferēbam, feram" },
          { k: "verb", text: "tul-: tulī, tuleram, tulerō" },
          { k: "verb", text: "lāt-: translate, relate" }
        ]
      },
      questions: [
        { id: "c31-tuli-1", type: "choice", shuffle: true,
          prompt: "<i>ferō, ferre, … , lātum</i>: which form belongs in the gap?",
          options: forms(["tulī", "ferēbam", "lātus", "ferrī"]), answer: "tulī",
          whyNot: {
            "ferēbam": "<i>Ferēbam</i> is the imperfect. It is no principal part.",
            "lātus": "<i>Lātus</i> belongs to the fourth part, <i>lātum</i>.",
            "ferrī": "<i>Ferrī</i> is the passive infinitive."
          },
          clues: [
            { say: "The third part is an “I” form of the perfect.", eliminates: "ferrī" },
            { say: "The fourth part stands there already.", eliminates: "lātus" }
          ],
          why: "“I carried” is <i>tulī</i>. The stem is quite another one, as in English “go” and “went”." },
        { id: "c31-tuli-2", type: "choice", shuffle: true,
          prompt: "<i>ferō, ferre, tulī, …</i>: which form belongs in the gap?",
          options: forms(["lātum", "ferendum", "tulisse", "ferentem"]), answer: "lātum",
          whyNot: {
            "ferendum": "<i>Ferendum</i> is built on <b>fer-</b>: “having to be carried”.",
            "tulisse": "<i>Tulisse</i> is “to have carried”, built on <i>tulī</i>.",
            "ferentem": "<i>Ferentem</i> is “carrying”, built on <b>fer-</b>."
          },
          clues: [
            { say: "The fourth part ends in <b>-um</b>.", eliminates: "tulisse" },
            { say: "“Carrying” is no fourth part.", eliminates: "ferentem" }
          ],
          why: "<i>Lātum</i>, “carried”, is the part for the perfect passive. English keeps it in <b>translate</b> and <b>relate</b>." },
        { id: "c31-tuli-3", type: "choice", shuffle: true,
          prompt: SAYSEN("ferō", "he carried"),
          options: forms(["tulit", "fert", "tulerat", "ferēbat"]), answer: "tulit",
          whyNot: {
            "fert": "<i>Fert</i> is “he carries”, the present.",
            "tulerat": "<i>Tulerat</i> is “he had carried”.",
            "ferēbat": "<i>Ferēbat</i> is “he was carrying”."
          },
          clues: [
            { say: "No “had” is in the English.", eliminates: "tulerat" },
            { say: "“Carried” is over and done.", eliminates: "fert" }
          ],
          why: "The perfect stands on <b>tul-</b> and has the endings of every perfect: <i>tulī, tulistī, tulit</i>." },
        { id: "c31-tuli-4", type: "choice", shuffle: true,
          prompt: SAYSEN("ferō", "you (sg.) were carrying"),
          options: forms(["ferēbās", "ferēs", "tulistī", "ferrēs"]), answer: "ferēbās",
          whyNot: {
            "ferēs": "<i>Ferēs</i> is the future: “you (sg.) will carry”.",
            "tulistī": "<i>Tulistī</i> is the perfect: “you (sg.) carried”.",
            "ferrēs": "<i>Ferrēs</i> is the imperfect <b>subjunctive</b>: <i>ferre</i> and <b>-s</b>."
          },
          clues: [
            { say: "“Were carrying” is not “will carry”.", eliminates: "ferēs" },
            { say: "The stem <b>tul-</b> is for what is completed.", eliminates: "tulistī" }
          ],
          why: "The sign <b>-bā-</b> makes the imperfect, here as everywhere: <i>agēbās, ferēbās</i>." },
        { id: "c31-tuli-5", type: "choice", shuffle: true,
          prompt: SAYSEN("ferō", "they will carry"),
          options: forms(["ferent", "ferunt", "tulērunt", "ferant"]), answer: "ferent",
          whyNot: {
            "ferunt": "<i>Ferunt</i> is the present: “they carry”.",
            "tulērunt": "<i>Tulērunt</i> is the perfect: “they carried”.",
            "ferant": "<i>Ferant</i> is the present subjunctive."
          },
          clues: [
            { say: "The stem <b>tul-</b> never makes a plain future.", eliminates: "tulērunt" },
            { say: "“Will” is no present.", eliminates: "ferunt" }
          ],
          why: "The future of the third conjugation has <b>-e-</b>: <i>agent, ferent</i>. <i>Ferō</i> is regular here." },
        { id: "c31-tuli-6", type: "choice", shuffle: true,
          prompt: "<i>Feram</i> has two readings. One is “let me carry”. Which is the other?",
          options: meanings([["later", "I will carry"], ["now", "I carry"], ["then", "I was carrying"], ["done", "I have carried"]]), answer: "later",
          whyNot: {
            now: "“I carry” is <i>ferō</i>.",
            then: "“I was carrying” is <i>ferēbam</i>.",
            done: "“I have carried” is <i>tulī</i>."
          },
          clues: [
            { say: "The stem is not <b>tul-</b>.", eliminates: "done" },
            { say: "The sign <b>-bā-</b> is missing.", eliminates: "then" }
          ],
          why: "<i>Agam, feram</i>: in this conjugation “I will” and the subjunctive’s “I” are spelled the same. The sentence decides." },
        { id: "c31-tuli-7", type: "choice", shuffle: true,
          prompt: SAYSEN("ferō", "we had carried"),
          options: forms(["tulerāmus", "tulimus", "ferēbāmus", "tulissēmus"]), answer: "tulerāmus",
          whyNot: {
            "tulimus": "<i>Tulimus</i> is the perfect: “we carried”.",
            "ferēbāmus": "<i>Ferēbāmus</i> is the imperfect: “we were carrying”.",
            "tulissēmus": "<i>Tulissēmus</i> is the pluperfect <b>subjunctive</b>. No clause asks for it here."
          },
          clues: [
            { say: "“Had” needs the stem <b>tul-</b>.", eliminates: "ferēbāmus" },
            { say: "“We carried” has no “had”.", eliminates: "tulimus" }
          ],
          why: "The stem <b>tul-</b> and the endings <b>-eram, -erās, -erat</b>: the pluperfect of every verb." },
        { id: "c31-tuli-8", type: "choice", shuffle: true,
          prompt: SAYSEN("ferō", "they will have carried"),
          options: forms(["tulerint", "tulerant", "ferent", "tulērunt"]), answer: "tulerint",
          whyNot: {
            "tulerant": "<i>Tulerant</i> is “they had carried”.",
            "ferent": "<i>Ferent</i> is “they will carry”, without “have”.",
            "tulērunt": "<i>Tulērunt</i> is “they carried”."
          },
          clues: [
            { say: "“Will have” is completed: the stem is <b>tul-</b>.", eliminates: "ferent" },
            { say: "“Had” is another time.", eliminates: "tulerant" }
          ],
          why: "<i>Tulerint</i> is the future perfect. The perfect subjunctive is spelled the same: the sentence decides." },
        { id: "c31-tuli-9", type: "choice", shuffle: true,
          prompt: WHOIS("tulistis"),
          options: persons(["2p", "2s", "3p", "3s"]), answer: "2p",
          whyNot: {
            "2s": "“You (sg.)” is <i>tulistī</i>.",
            "3p": "“They” is <i>tulērunt</i>.",
            "3s": "“He / she / it” is <i>tulit</i>."
          },
          clues: [
            { say: "“They” ends in <b>-ērunt</b>.", eliminates: "3p" },
            { say: "<b>-stī</b> is for one, <b>-stis</b> for more.", eliminates: "2s" }
          ],
          why: "The perfect’s own endings are <b>-ī, -istī, -it, -imus, -istis, -ērunt</b>, on <b>tul-</b> as on any other stem." },
        { id: "c31-tuli-10", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Fīliae", "nom", "fīlia"), n("vīnum", "acc", "vīnum"), T(P(v("tulerant", "ferō", "bring"), "."))],
          translation: "The daughters <b>had brought</b> wine.",
          options: meanings([["before", "had brought"], ["done", "brought"], ["later", "will have brought"], ["ongoing", "were bringing"]]), answer: "before",
          whyNot: {
            done: "“Brought” is the perfect, <i>tulērunt</i>.",
            later: "“Will have brought” is <i>tulerint</i>.",
            ongoing: "“Were bringing” is <i>ferēbant</i>, on the other stem."
          },
          clues: [
            { say: "The stem <b>tul-</b> is no imperfect.", eliminates: "ongoing" },
            { say: "The ending is <b>-erant</b>, not <b>-ērunt</b>.", eliminates: "done" }
          ],
          why: "<i>Tul-</i> and <i>erant</i>, “they were”: together “they had brought”." },
        { id: "c31-tuli-11", type: "choice", shuffle: true, gap: true,
          prompt: "“Who <u>brought</u> these gifts?”" + GAP_PROMPT,
          words: [pr("Quis", "nom", "quis", "who?"), A(pr("haec", "acc", "hic", "these"), "dōna"), n("dōna", "acc", "dōnum"), T(P(v("tulit", "ferō", "brought"), "?"))],
          translation: "Who <b>brought</b> these gifts?",
          options: forms(["tulit", "feret", "tulērunt", "lātum"]), answer: "tulit",
          whyNot: {
            "feret": "<i>Feret</i> is “will bring”.",
            "tulērunt": "<i>Tulērunt</i> is “they brought”. <i>Quis</i> asks for one person.",
            "lātum": "<i>Lātum</i> is no verb with a person."
          },
          clues: [
            { say: "The gifts are here already. No “will”.", eliminates: "feret" },
            { say: "<i>Quis</i> is singular.", eliminates: "tulērunt" }
          ],
          why: "Perfect, one person: <i>tulit</i>. You would never guess that it belongs to <i>ferō</i>, so learn the four parts." },
        { id: "c31-tuli-12", type: "choice", shuffle: true,
          prompt: "Which English word is built on <i>lātum</i>?",
          options: meanings([["lat", "translate"], ["trans", "transfer"], ["off", "offer"], ["ref", "refer"]]), answer: "lat",
          whyNot: {
            trans: "<b>Transfer</b> has the stem <b>fer-</b>.",
            off: "<b>Offer</b> has the stem <b>fer-</b>, from <i>offerō</i>.",
            ref: "<b>Refer</b> has the stem <b>fer-</b>, from <i>referō</i>."
          },
          clues: [
            { say: "One of them is plainly <i>re-</i> and <i>ferō</i>.", eliminates: "ref" },
            { say: "<b>Offer</b> shows <b>fer</b>.", eliminates: "off" }
          ],
          why: "<b>Transfer</b> and <b>translate</b> come from one verb: “carry across”, once on <b>fer-</b>, once on <b>lāt-</b>." },
        { id: "c31-tuli-13", type: "choice", shuffle: true,
          prompt: SAYS("Nōbīs auxilium tulistī"),
          options: meanings([["done", "You (sg.) brought us help."], ["wine", "You (sg.) brought us wine."], ["more", "You (pl.) brought us help."], ["turned", "We brought you (sg.) help."]]), answer: "done",
          whyNot: {
            wine: "“Wine” is <i>vīnum</i>. <i>Auxilium</i> is “aid, help”.",
            more: "“You (pl.)” is <i>tulistis</i>.",
            turned: "<i>Nōbīs</i> is “to us”: we are the ones who get help."
          },
          clues: [
            { say: "English <b>auxiliary</b> means “helping”.", eliminates: "wine" },
            { say: "“We” would be a nominative or the ending <b>-mus</b>.", eliminates: "turned" }
          ],
          why: "<i>Nōbīs</i> is a dative, <i>auxilium</i> the object, <i>tulistī</i> “you (sg.) brought”." },
        { id: "c31-tuli-14", type: "choice", shuffle: true,
          prompt: LATIN("The boy was carrying the books."),
          options: forms(["Puer librōs ferēbat", "Puer librōs ferret", "Puer librōs tulerat", "Puer librōs feret"]), answer: "Puer librōs ferēbat",
          whyNot: {
            "Puer librōs ferret": "<i>Ferret</i> is a subjunctive. A plain fact has an indicative.",
            "Puer librōs tulerat": "<i>Tulerat</i> is “had carried”.",
            "Puer librōs feret": "<i>Feret</i> is “will carry”."
          },
          clues: [
            { say: "“Was carrying” is no future.", eliminates: "Puer librōs feret" },
            { say: "No “had” is in the English.", eliminates: "Puer librōs tulerat" }
          ],
          why: "“Was carrying” is the imperfect, with its sign <b>-bā-</b>: <i>ferēbat</i>." }
      ]
    },
    /* ============================ FILE 8 ============================ */
    {
      id: "c31-feror", n: 8, title: "Ferris, Fertur, Ferrī", notebook: "c31-fero-passive",
      blurb: "Ferō in the passive: “I am carried”.",
      briefing: [
        { mood: "wave",
          say: "Now somebody carries the carrier! In the passive two forms drop their vowel: <b>ferris</b> and <b>fertur</b>." },
        { mood: "point",
          say: "<i>Ferris</i> has two <b>r</b>’s: one of the stem, one of the ending <b>-ris</b>. The rest is regular: <i>feror, ferimur, feriminī, feruntur</i>." },
        { mood: "think", show: "recap",
          say: "The infinitive is <b>ferrī</b>, “to be carried”. Imperfect and future are regular: <i>ferēbar, ferar</i>. But look out: <i>ferēris</i> is the future." },
        { mood: "search", point: "notebook",
          say: "For what is completed the passive needs the fourth part and <i>sum</i>: <b>lātus sum</b>, “I was carried”. The charts are in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "ferris, fertur: no vowel" },
          { k: "verb", text: "feror, ferimur, feriminī, feruntur" },
          { k: "verb", text: "ferrī: to be carried" },
          { k: "verb", text: "ferēbar, ferar: like agēbar, agar" },
          { k: "verb", text: "lātus sum, eram, erō" }
        ]
      },
      questions: [
        { id: "c31-feror-1", type: "choice", shuffle: true,
          prompt: SAYSEN("ferō", "it is carried"),
          options: forms(["fertur", "ferētur", "fert", "ferātur"]), answer: "fertur",
          whyNot: {
            "ferētur": "<i>Ferētur</i> is the future: “it will be carried”.",
            "fert": "<i>Fert</i> is active: “it carries”.",
            "ferātur": "<i>Ferātur</i> is a subjunctive, with its <b>-ā-</b>."
          },
          clues: [
            { say: "“Is carried” needs a passive ending.", eliminates: "fert" },
            { say: "“Is” is no “will be”.", eliminates: "ferētur" }
          ],
          why: "<i>Agitur</i> has an <b>-i-</b>. In <i>fertur</i> the ending <b>-tur</b> stands right on the stem." },
        { id: "c31-feror-2", type: "choice", shuffle: true,
          prompt: SAYSEN("ferō", "you (sg.) are carried"),
          options: forms(["ferris", "ferēris", "fers", "ferrēs"]), answer: "ferris",
          whyNot: {
            "ferēris": "<i>Ferēris</i> is the future: “you (sg.) will be carried”.",
            "fers": "<i>Fers</i> is active: “you (sg.) carry”.",
            "ferrēs": "<i>Ferrēs</i> is <i>ferre</i> with <b>-s</b>: the imperfect subjunctive."
          },
          clues: [
            { say: "The one who is carried does not carry.", eliminates: "fers" },
            { say: "A long <b>-ē-</b> before <b>-ris</b> is the future.", eliminates: "ferēris" }
          ],
          why: "<i>Ageris</i> has an <b>-e-</b> before <b>-ris</b>. <i>Ferris</i> has lost it, so two <b>r</b>’s meet." },
        { id: "c31-feror-3", type: "choice", shuffle: true,
          prompt: SAYSEN("ferō", "they are carried"),
          options: forms(["feruntur", "ferunt", "ferentur", "ferēbantur"]), answer: "feruntur",
          whyNot: {
            "ferunt": "<i>Ferunt</i> is active: “they carry”.",
            "ferentur": "<i>Ferentur</i> is the future: “they will be carried”.",
            "ferēbantur": "<i>Ferēbantur</i> is the imperfect: “they were being carried”."
          },
          clues: [
            { say: "The sign <b>-bā-</b> is the imperfect’s.", eliminates: "ferēbantur" },
            { say: "The ending <b>-nt</b> alone is active.", eliminates: "ferunt" }
          ],
          why: "Regular again: <i>aguntur, feruntur</i>. Only <i>ferris</i> and <i>fertur</i> have lost a vowel." },
        { id: "c31-feror-4", type: "choice", shuffle: true,
          prompt: SAYSEN("ferō", "we are carried"),
          options: forms(["ferimur", "ferimus", "ferāmur", "ferēmur"]), answer: "ferimur",
          whyNot: {
            "ferimus": "<i>Ferimus</i> is active: “we carry”.",
            "ferāmur": "<i>Ferāmur</i> is a subjunctive: “let us be carried”.",
            "ferēmur": "<i>Ferēmur</i> is the future: “we will be carried”."
          },
          clues: [
            { say: "“Let us” is not in the English.", eliminates: "ferāmur" },
            { say: "<b>-mus</b> is an active ending.", eliminates: "ferimus" }
          ],
          why: "The active <i>ferimus</i> has kept its <b>-i-</b>, and so has the passive: <i>ferimur</i>." },
        { id: "c31-feror-5", type: "choice", shuffle: true,
          prompt: WHOIS("feriminī"),
          options: persons(["2p", "2s", "1p", "1s"]), answer: "2p",
          whyNot: {
            "2s": "“You (sg.)” is <i>ferris</i>.",
            "1p": "“We” is <i>ferimur</i>.",
            "1s": "“I” is <i>feror</i>."
          },
          clues: [
            { say: "“I” would end in <b>-r</b>.", eliminates: "1s" },
            { say: "“We” ends in <b>-mur</b>.", eliminates: "1p" }
          ],
          why: "The ending <b>-minī</b> is always “you (pl.)” in the passive: <i>agiminī, feriminī</i>, “you (pl.) are carried”." },
        { id: "c31-feror-6", type: "choice", shuffle: true,
          prompt: "<i>Ferre</i> is “to carry”. Which is “to be carried”?",
          options: forms(["ferrī", "ferrem", "lātum", "feror"]), answer: "ferrī",
          whyNot: {
            "ferrem": "<i>Ferrem</i> has a person, “I”: the imperfect subjunctive.",
            "lātum": "<i>Lātum</i> is “carried”, the fourth part.",
            "feror": "<i>Feror</i> has a person: “I am carried”."
          },
          clues: [
            { say: "An infinitive has no person. <b>-or</b> is “I”.", eliminates: "feror" },
            { say: "<b>-m</b> is “I” too.", eliminates: "ferrem" }
          ],
          why: "Other verbs of this kind have <b>-ī</b> alone: <i>agī, mittī</i>. <i>Ferre</i> keeps its two <b>r</b>’s: <i>ferrī</i>." },
        { id: "c31-feror-7", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Dōna", "nom", "dōnum"), AD(), AFTER(n("rēgem", "acc", "rēx"), "ad"), T(P(pv("ferentur", "ferō", "bring"), "."))],
          translation: "Gifts <b>will be brought</b> to the king.",
          options: meanings([["later", "will be brought"], ["now", "are brought"], ["then", "were being brought"], ["act", "will bring"]]), answer: "later",
          whyNot: {
            now: "“Are brought” is <i>feruntur</i>, with <b>-u-</b>.",
            then: "“Were being brought” is <i>ferēbantur</i>.",
            act: "“Will bring” is active: <i>ferent</i>."
          },
          clues: [
            { say: "Gifts do not bring anything.", eliminates: "act" },
            { say: "No <b>-bā-</b> is in the form.", eliminates: "then" }
          ],
          why: "The <b>-e-</b> is the future’s, <b>-ntur</b> is “they” in the passive: <i>agentur, ferentur</i>." },
        { id: "c31-feror-8", type: "choice", shuffle: true,
          prompt: SAYSEN("ferō", "I was being carried"),
          options: forms(["ferēbar", "ferar", "ferēbam", "ferrer"]), answer: "ferēbar",
          whyNot: {
            "ferar": "<i>Ferar</i> is “I will be carried”.",
            "ferēbam": "<i>Ferēbam</i> is active: “I was carrying”.",
            "ferrer": "<i>Ferrer</i> is <i>ferre</i> with <b>-r</b>: the imperfect <b>subjunctive</b>."
          },
          clues: [
            { say: "The passive “I” ends in <b>-r</b>.", eliminates: "ferēbam" },
            { say: "“Was” is no “will”.", eliminates: "ferar" }
          ],
          why: "The sign <b>-ba-</b> and the passive ending <b>-r</b>: <i>agēbar, ferēbar</i>." },
        { id: "c31-feror-9", type: "choice", shuffle: true,
          prompt: "The subject is <i>pecūnia</i>. Which is “it was carried”?",
          options: forms(["lāta est", "lātus est", "lātum est", "lāta erat"]), answer: "lāta est",
          whyNot: {
            "lātus est": "<i>Lātus</i> is masculine. <i>Pecūnia</i> is feminine.",
            "lātum est": "<i>Lātum</i> is neuter. <i>Pecūnia</i> is feminine.",
            "lāta erat": "With <i>erat</i> it is “it had been carried”."
          },
          clues: [
            { say: "<i>Pecūnia</i> is no neuter.", eliminates: "lātum est" },
            { say: "“Had been” is not in the English.", eliminates: "lāta erat" }
          ],
          why: "The perfect passive is the fourth part and <i>est</i>. The participle agrees with its subject: <i>pecūnia lāta est</i>." },
        { id: "c31-feror-10", type: "choice", shuffle: true,
          prompt: SAYSEN("ferō", "they had been carried"),
          options: forms(["lātī erant", "lātī sunt", "lātī erunt", "tulerant"]), answer: "lātī erant",
          whyNot: {
            "lātī sunt": "With <i>sunt</i> it is “they were carried”, the perfect.",
            "lātī erunt": "With <i>erunt</i> it is “they will have been carried”.",
            "tulerant": "<i>Tulerant</i> is active: “they had carried”."
          },
          clues: [
            { say: "“Been carried” is passive: two words.", eliminates: "tulerant" },
            { say: "“Will” is not in the English.", eliminates: "lātī erunt" }
          ],
          why: "<i>Erant</i>, “they were”, makes the pluperfect. <i>Lātī</i> is plural, like its subject." },
        { id: "c31-feror-11", type: "choice", shuffle: true,
          prompt: SAYSEN("ferō", "it will have been carried"),
          options: forms(["lātum erit", "lātum erat", "ferētur", "lātum est"]), answer: "lātum erit",
          whyNot: {
            "lātum erat": "With <i>erat</i> it is “it had been carried”.",
            "ferētur": "<i>Ferētur</i> is “it will be carried”, without “have”.",
            "lātum est": "With <i>est</i> it is “it was carried”."
          },
          clues: [
            { say: "“Have been” is completed: two words.", eliminates: "ferētur" },
            { say: "“Will” is no “had”.", eliminates: "lātum erat" }
          ],
          why: "<i>Erit</i>, “it will be”, makes the future perfect of the passive." },
        { id: "c31-feror-12", type: "choice", shuffle: true, gap: true,
          prompt: "“The wine <u>is being brought</u> by the boy.”" + GAP_PROMPT,
          words: [n("Vīnum", "nom", "vīnum"), AB("ā"), AFTER(n("puerō", "abl", "puer"), "ā"), T(P(pv("fertur", "ferō", "is being brought"), "."))],
          translation: "The wine <b>is being brought</b> by the boy.",
          options: forms(["fertur", "fert", "feruntur", "ferrī"]), answer: "fertur",
          whyNot: {
            "fert": "<i>Fert</i> is “brings”. The wine brings nothing.",
            "feruntur": "<i>Feruntur</i> is “they are brought”. <i>Vīnum</i> is one thing.",
            "ferrī": "<i>Ferrī</i> is “to be brought” and has no person."
          },
          clues: [
            { say: "The boy does it, not the wine.", eliminates: "fert" },
            { say: "One subject, one thing.", eliminates: "feruntur" }
          ],
          why: "<i>Ā puerō</i> names the one who does it, so the verb is passive: <i>fertur</i>." },
        { id: "c31-feror-13", type: "choice", shuffle: true,
          prompt: SAYS("Haec ferrī nōn possunt"),
          options: meanings([["bear", "These things cannot be endured."], ["act", "These people cannot endure."], ["ought", "These things ought to be carried."], ["past", "These things were not endured."]]), answer: "bear",
          whyNot: {
            act: "“To endure” is active: <i>ferre</i>.",
            ought: "“Ought” is <i>dēbent</i>. <i>Nōn possunt</i> is “cannot”.",
            past: "“Were not endured” is <i>nōn lāta sunt</i>."
          },
          clues: [
            { say: "<i>Possunt</i> is present.", eliminates: "past" },
            { say: "<i>Possum</i> is “I can”.", eliminates: "ought" }
          ],
          why: "<i>Ferrī</i> is the passive infinitive after <i>possunt</i>: “to be borne, to be endured”." },
        { id: "c31-feror-14", type: "choice", shuffle: true,
          prompt: LATIN("The boy is carried by the elephant."),
          options: forms(["Puer ab elephantō fertur", "Puer elephantum fert", "Puer cum elephantō fertur", "Puer ab elephantō lātus est"]), answer: "Puer ab elephantō fertur",
          whyNot: {
            "Puer elephantum fert": "Here the boy carries the elephant. A strong boy!",
            "Puer cum elephantō fertur": "<i>Cum elephantō</i> is “with the elephant”. “By” is <i>ab</i>.",
            "Puer ab elephantō lātus est": "<i>Lātus est</i> is “was carried”."
          },
          clues: [
            { say: "Who carries whom? The elephant does the work.", eliminates: "Puer elephantum fert" },
            { say: "“Is carried” is no past.", eliminates: "Puer ab elephantō lātus est" }
          ],
          why: "Passive verb, and <i>ab</i> with the ablative for the one who does it: <i>ab elephantō fertur</i>." }
      ]
    },
    /* ============================ FILE 9 ============================ */
    {
      id: "c31-subj", n: 9, title: "Feram, Ferrem, Tulissem", notebook: "c31-fero-subj-1",
      blurb: "Ferō in the subjunctive, active and passive.",
      briefing: [
        { mood: "wave",
          say: "Good news, Detective: in the subjunctive <i>ferō</i> behaves. Not one irregular ending, only the three stems to know." },
        { mood: "point",
          say: "The present: <i>feram, ferās, ferat</i>, like <i>agam, agās, agat</i>. The imperfect: the infinitive and an ending, so <b>ferre</b> gives <i>ferrem, ferrēs, ferret</i>." },
        { mood: "think", show: "recap",
          say: "The perfect and the pluperfect stand on <b>tul-</b>: <i>tulerim</i> and <i>tulissem</i>. In the passive they are two words: <i>lātus sim, lātus essem</i>." },
        { mood: "search", point: "notebook",
          say: "You will need them at once: after <i>cum</i>, after <i>ut</i>, and in every indirect question. Four charts in your <b>Notebook</b> show them all." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "feram, ferās: like agam, agās" },
          { k: "verb", text: "ferre + m: ferrem, ferrēs" },
          { k: "verb", text: "tulerim; tulissem" },
          { k: "verb", text: "passive: ferar, ferrer" },
          { k: "verb", text: "lātus sim; lātus essem" }
        ]
      },
      questions: [
        { id: "c31-subj-1", type: "choice", shuffle: true,
          prompt: "Which of these is an imperfect subjunctive?",
          options: forms(["ferret", "ferēbat", "feret", "ferat"]), answer: "ferret",
          whyNot: {
            "ferēbat": "<i>Ferēbat</i> is the imperfect <b>indicative</b>, with <b>-bā-</b>.",
            "feret": "<i>Feret</i> is the future indicative.",
            "ferat": "<i>Ferat</i> is the <b>present</b> subjunctive."
          },
          clues: [
            { say: "Look for a whole infinitive inside.", eliminates: "ferēbat" },
            { say: "<b>-a-</b> is the sign of the present here.", eliminates: "ferat" }
          ],
          why: "<i>Ferre</i> and <b>-t</b>: <i>ferret</i>. Two <b>r</b>’s, because the infinitive has two." },
        { id: "c31-subj-2", type: "choice", shuffle: true,
          prompt: INSIDE("ferrēmus"),
          options: forms(["ferre", "ferrī", "tulisse", "regere"]), answer: "ferre",
          whyNot: {
            "ferrī": "<i>Ferrī</i> is passive. The subjunctive is built on the active one.",
            "tulisse": "On <i>tulisse</i> stands <i>tulissēmus</i>, the pluperfect.",
            "regere": "On <i>regere</i> stands <i>regerēmus</i>, from <i>regō</i>."
          },
          clues: [
            { say: "The verb is not <i>regō</i>.", eliminates: "regere" },
            { say: "No <b>-isse-</b> is in the form.", eliminates: "tulisse" }
          ],
          why: "<i>Ferre</i>, its <b>-e</b> made long, and <b>-mus</b>: <i>ferrēmus</i>, as <i>agere</i> gives <i>agerēmus</i>." },
        { id: "c31-subj-3", type: "choice", shuffle: true,
          prompt: IMPFOF("Ferant"),
          options: forms(["ferrent", "ferēbant", "ferent", "tulissent"]), answer: "ferrent",
          whyNot: {
            "ferēbant": "<i>Ferēbant</i> is an indicative.",
            "ferent": "<i>Ferent</i> is the future indicative.",
            "tulissent": "<i>Tulissent</i> is the <b>pluperfect</b> subjunctive."
          },
          clues: [
            { say: "The stem <b>tul-</b> is for what is completed.", eliminates: "tulissent" },
            { say: "<b>-bā-</b> never stands in a subjunctive.", eliminates: "ferēbant" }
          ],
          why: "The same person, “they”, on the infinitive: <i>ferre</i> with <b>-nt</b>." },
        { id: "c31-subj-4", type: "choice", shuffle: true,
          prompt: PERFOF("Ferās"),
          options: forms(["tulerīs", "ferrēs", "tulissēs", "tulistī"]), answer: "tulerīs",
          whyNot: {
            "ferrēs": "<i>Ferrēs</i> is the <b>imperfect</b> subjunctive.",
            "tulissēs": "<i>Tulissēs</i> is the <b>pluperfect</b> subjunctive.",
            "tulistī": "<i>Tulistī</i> is the perfect <b>indicative</b>."
          },
          clues: [
            { say: "The perfect needs the stem <b>tul-</b>.", eliminates: "ferrēs" },
            { say: "A whole infinitive, <i>tulisse</i>, stands in the pluperfect.", eliminates: "tulissēs" }
          ],
          why: "Take <i>tulī</i>, drop the <b>-ī</b>, add <b>-erīs</b>: <i>tulerīs</i>, “you (sg.)”, with a long <b>-ī-</b>." },
        { id: "c31-subj-5", type: "choice", shuffle: true,
          prompt: PLUPOF("Ferrem"),
          options: forms(["tulissem", "tulerim", "tuleram", "feram"]), answer: "tulissem",
          whyNot: {
            "tulerim": "<i>Tulerim</i> is the <b>perfect</b> subjunctive.",
            "tuleram": "<i>Tuleram</i> is the pluperfect <b>indicative</b>.",
            "feram": "<i>Feram</i> is the <b>present</b> subjunctive, or the future."
          },
          clues: [
            { say: "The pluperfect stands on <b>tul-</b>.", eliminates: "feram" },
            { say: "Look for an infinitive inside. In <b>-eram</b> there is none.", eliminates: "tuleram" }
          ],
          why: "<i>Ferre</i> gives <i>ferrem</i>, <i>tulisse</i> gives <i>tulissem</i>: an infinitive and <b>-m</b>, both times." },
        { id: "c31-subj-6", type: "choice", shuffle: true,
          prompt: PASSIVEOF("Ferat"),
          options: forms(["ferātur", "fertur", "ferētur", "ferrētur"]), answer: "ferātur",
          whyNot: {
            "fertur": "<i>Fertur</i> is an indicative: “it is carried”.",
            "ferētur": "<i>Ferētur</i> is the future: “it will be carried”.",
            "ferrētur": "<i>Ferrētur</i> is the <b>imperfect</b> subjunctive."
          },
          clues: [
            { say: "The infinitive <i>ferre</i> is inside one of them. That is another tense.", eliminates: "ferrētur" },
            { say: "The subjunctive needs its sign.", eliminates: "fertur" }
          ],
          why: "The sign <b>-ā-</b> stays, the ending <b>-t</b> becomes <b>-tur</b>: <i>ferat, ferātur</i>." },
        { id: "c31-subj-7", type: "choice", shuffle: true,
          prompt: PASSIVEOF("Ferret"),
          options: forms(["ferrētur", "ferēbātur", "ferātur", "lātus esset"]), answer: "ferrētur",
          whyNot: {
            "ferēbātur": "<i>Ferēbātur</i> is an indicative, with <b>-bā-</b>.",
            "ferātur": "<i>Ferātur</i> is the <b>present</b> subjunctive.",
            "lātus esset": "<i>Lātus esset</i> is the <b>pluperfect</b> subjunctive."
          },
          clues: [
            { say: "Two words are for what is completed.", eliminates: "lātus esset" },
            { say: "<b>-bā-</b> belongs to the indicative.", eliminates: "ferēbātur" }
          ],
          why: "The active infinitive stays inside: <i>ferre</i>, its last <b>e</b> made long, with <b>-tur</b>." },
        { id: "c31-subj-8", type: "choice", shuffle: true,
          prompt: "Which helping verb makes <i>lātus</i> a pluperfect subjunctive?",
          options: forms(["esset", "sit", "erat", "fuisse"]), answer: "esset",
          whyNot: {
            "sit": "With <i>sit</i> it is the <b>perfect</b> subjunctive.",
            "erat": "With <i>erat</i> it is the pluperfect <b>indicative</b>.",
            "fuisse": "<i>Fuisse</i> is an infinitive and has no person."
          },
          clues: [
            { say: "The helping verb must be a subjunctive.", eliminates: "erat" },
            { say: "It must have a person.", eliminates: "fuisse" }
          ],
          why: "The present <i>sit</i> makes the perfect subjunctive, the imperfect <i>esset</i> the pluperfect." },
        { id: "c31-subj-9", type: "choice", shuffle: true, gap: true,
          prompt: "“I ask what the slave <u>is carrying</u>.”" + GAP_PROMPT,
          words: [v("Rogō", "rogō", "I ask"), pr("quid", "acc", "quis", "what"), n("servus", "nom", "servus"), T(P(sv("ferat", "ferō", "is carrying"), "."))],
          translation: "I ask what the slave <b>is carrying</b>.",
          options: forms(["ferat", "fert", "ferret", "tulerit"]), answer: "ferat",
          whyNot: {
            "fert": "An indirect question takes the subjunctive. <i>Fert</i> is an indicative.",
            "ferret": "<i>Ferret</i> follows a past main verb. <i>Rogō</i> is present.",
            "tulerit": "<i>Tulerit</i> is “carried”: an earlier time."
          },
          clues: [
            { say: "<i>Quid</i> opens an indirect question.", eliminates: "fert" },
            { say: "He is carrying it now, not before.", eliminates: "tulerit" }
          ],
          why: "After the present <i>rogō</i>, for the same time: the present subjunctive, <i>ferat</i>." },
        { id: "c31-subj-10", type: "choice", shuffle: true, gap: true,
          prompt: "“They came to <u>bring</u> help.”" + GAP_PROMPT,
          words: [v("Vēnērunt", "veniō", "they came"), UT(), n("auxilium", "acc", "auxilium"), T(P(sv("ferrent", "ferō", "they might bring"), "."))],
          translation: "They came to <b>bring</b> help.",
          options: forms(["ferrent", "ferant", "tulissent", "ferēbant"]), answer: "ferrent",
          whyNot: {
            "ferant": "<i>Ferant</i> follows a present or future main verb.",
            "tulissent": "<i>Tulissent</i> is “had brought”. The help was still to come.",
            "ferēbant": "<i>Ferēbant</i> is an indicative. An aim takes the subjunctive."
          },
          clues: [
            { say: "After <i>ut</i> no <b>-bā-</b>.", eliminates: "ferēbant" },
            { say: "“They came” is past, so no present follows.", eliminates: "ferant" }
          ],
          why: "An aim after a past verb: <i>ut</i> with the imperfect subjunctive, <i>ferrent</i>." },
        { id: "c31-subj-11", type: "choice", shuffle: true, gap: true,
          prompt: "“Since you (sg.) <u>had brought</u> wine, we were glad.”" + GAP_PROMPT,
          words: [CUMS(), n("vīnum", "acc", "vīnum"), T(P(sv("tulissēs", "ferō", "you (sg.) had brought"), ",")), P(v("gaudēbāmus", "gaudeō", "we were glad"), ".")],
          translation: "Since you (sg.) <b>had brought</b> wine, we were glad.",
          options: forms(["tulissēs", "ferās", "tulerās", "tulisse"]), answer: "tulissēs",
          whyNot: {
            "ferās": "<i>Ferās</i> is the present. The wine had come before the joy.",
            "tulerās": "<i>Tulerās</i> is an indicative. “Since” needs a subjunctive.",
            "tulisse": "<i>Tulisse</i> is “to have brought” and has no person."
          },
          clues: [
            { say: "“You (sg.)” needs an ending of its own.", eliminates: "tulisse" },
            { say: "“Had brought” is no present.", eliminates: "ferās" }
          ],
          why: "First the wine, then the joy: <i>tulisse</i> with <b>-s</b>, the pluperfect subjunctive after a past verb." },
        { id: "c31-subj-12", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [v("Nescīmus", "nesciō", "we do not know"), pr("quis", "nom", "quis", "who"), n("librum", "acc", "liber"), T(P(vq("tulerit", "ferō", "carry", "subjunctive"), "."))],
          translation: "We do not know who <b>carried</b> the book.",
          options: meanings([["done", "carried"], ["now", "is carrying"], ["before", "had carried"], ["later", "will carry"]]), answer: "done",
          whyNot: {
            now: "“Is carrying” is the present, <i>ferat</i>.",
            before: "“Had carried” is <i>tulisset</i>. It follows a past main verb.",
            later: "“Will carry” is <i>lātūrus sit</i>."
          },
          clues: [
            { say: "The stem <b>tul-</b> is no present.", eliminates: "now" },
            { say: "The main verb is present, so no pluperfect.", eliminates: "before" }
          ],
          why: "The perfect subjunctive after a present main verb tells of an earlier time: “who carried it”." },
        { id: "c31-subj-13", type: "choice", shuffle: true,
          prompt: WHATIS("Tulisset"),
          options: tms(["pls", "pfs", "is", "ppi"]), answer: "pls",
          whyNot: {
            pfs: "The perfect subjunctive is <i>tulerit</i>.",
            is: "The imperfect subjunctive is <i>ferret</i>.",
            ppi: "The pluperfect indicative is <i>tulerat</i>."
          },
          clues: [
            { say: "The stem is <b>tul-</b>, not <b>fer-</b>.", eliminates: "is" },
            { say: "In <i>tulerat</i> no infinitive is inside. Here one is.", eliminates: "ppi" }
          ],
          why: "<i>Tulisse</i> and <b>-t</b>: the perfect infinitive with a personal ending is the pluperfect subjunctive." },
        { id: "c31-subj-14", type: "choice", shuffle: true,
          prompt: LATIN("so great that it cannot be endured"),
          options: forms(["tantum ut ferrī nōn possit", "tantum ut ferre nōn possit", "tantum ut ferrī nōn potest", "tantum nē ferrī possit"]), answer: "tantum ut ferrī nōn possit",
          whyNot: {
            "tantum ut ferre nōn possit": "<i>Ferre</i> is active: “to endure”. Here a thing is endured.",
            "tantum ut ferrī nōn potest": "A result takes the subjunctive: <i>possit</i>.",
            "tantum nē ferrī possit": "A result has <i>ut nōn</i>. <i>Nē</i> is for an aim."
          },
          clues: [
            { say: "“Be endured” is passive.", eliminates: "tantum ut ferre nōn possit" },
            { say: "“So great that” tells a result, no aim.", eliminates: "tantum nē ferrī possit" }
          ],
          why: "<i>Tantus</i> announces a result: <i>ut nōn</i> with a subjunctive. <i>Ferrī</i> is “to be endured”." }
      ]
    },
    /* ============================ FILE 10 ============================ */
    {
      id: "c31-verbal", n: 10, title: "Ferre, Ferēns, Lātus", notebook: "c31-fero-infinitives",
      blurb: "The infinitives and the participles of ferō.",
      briefing: [
        { mood: "wave",
          say: "No person, no number of its own: today we question the infinitives and the participles of <i>ferō</i>." },
        { mood: "point",
          say: "Five infinitives: <i>ferre</i> and <i>ferrī</i>, <i>tulisse</i> and <i>lātus esse</i>, and for the future <i>lātūrus esse</i>." },
        { mood: "think", show: "recap",
          say: "Four participles, two on each stem: <i>ferēns</i> and <i>ferendus</i> on <b>fer-</b>, <i>lātus</i> and <i>lātūrus</i> on <b>lāt-</b>." },
        { mood: "search", point: "notebook",
          say: "All of them are regular once you know the four parts. Only <i>ferre</i> and <i>ferrī</i> have lost a vowel. See your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "ferre, ferrī: now" },
          { k: "verb", text: "tulisse, lātus esse: before" },
          { k: "verb", text: "lātūrus esse: later" },
          { k: "abl", text: "ferēns, ferendus: on fer-" },
          { k: "abl", text: "lātus, lātūrus: on lāt-" }
        ]
      },
      questions: [
        { id: "c31-verbal-1", type: "choice", shuffle: true,
          prompt: "Which is the perfect active infinitive of <i>ferō</i>?",
          options: forms(["tulisse", "ferre", "lātus esse", "tulissem"]), answer: "tulisse",
          whyNot: {
            "ferre": "<i>Ferre</i> is the present infinitive, “to carry”.",
            "lātus esse": "<i>Lātus esse</i> is passive: “to have been carried”.",
            "tulissem": "<i>Tulissem</i> has a person, “I”. It is a subjunctive."
          },
          clues: [
            { say: "An infinitive has no person. <b>-m</b> is “I”.", eliminates: "tulissem" },
            { say: "Active infinitives are one word.", eliminates: "lātus esse" }
          ],
          why: "The perfect stem <b>tul-</b> and <b>-isse</b>: “to have carried”." },
        { id: "c31-verbal-2", type: "choice", shuffle: true,
          prompt: SAYSEN("ferō", "to have been carried"),
          options: forms(["lātus esse", "tulisse", "ferrī", "lātūrus esse"]), answer: "lātus esse",
          whyNot: {
            "tulisse": "<i>Tulisse</i> is active: “to have carried”.",
            "ferrī": "<i>Ferrī</i> is “to be carried”, without “have”.",
            "lātūrus esse": "<i>Lātūrus esse</i> is “to be about to carry”."
          },
          clues: [
            { say: "The letters <b>-ūr-</b> look to the future.", eliminates: "lātūrus esse" },
            { say: "“Have been” is completed.", eliminates: "ferrī" }
          ],
          why: "The perfect passive infinitive is the fourth part’s participle with <i>esse</i>: <i>lātus esse</i>." },
        { id: "c31-verbal-3", type: "choice", shuffle: true,
          prompt: SAYSEN("ferō", "to be about to carry"),
          options: forms(["lātūrus esse", "lātus esse", "ferendus esse", "ferre"]), answer: "lātūrus esse",
          whyNot: {
            "lātus esse": "<i>Lātus esse</i> is “to have been carried”.",
            "ferendus esse": "<i>Ferendus esse</i> is “to have to be carried”: a duty.",
            "ferre": "<i>Ferre</i> is “to carry”, now."
          },
          clues: [
            { say: "“About to” is more than now.", eliminates: "ferre" },
            { say: "No “been” is in the English.", eliminates: "lātus esse" }
          ],
          why: "<b>-ūrus</b> is the future active, as English “future” itself shows: <i>lātūrus esse</i>." },
        { id: "c31-verbal-4", type: "choice", shuffle: true,
          prompt: INSIDE("tulissent"),
          options: forms(["tulisse", "ferre", "ferrī", "fuisse"]), answer: "tulisse",
          whyNot: {
            "ferre": "On <i>ferre</i> stands the imperfect, <i>ferrent</i>.",
            "ferrī": "No personal ending is ever added to <i>ferrī</i>.",
            "fuisse": "On <i>fuisse</i> stands <i>fuissent</i>, from <i>sum</i>."
          },
          clues: [
            { say: "The verb is not <i>sum</i>.", eliminates: "fuisse" },
            { say: "A passive infinitive takes no personal ending.", eliminates: "ferrī" }
          ],
          why: "Take off <b>-nt</b>, and <i>tulisse</i> is left: the pluperfect subjunctive is built on it." },
        { id: "c31-verbal-5", type: "choice", shuffle: true,
          prompt: "Which form is the present active participle of <i>ferō</i>, “carrying”?",
          options: forms(["ferēns", "ferendus", "lātūrus", "ferrēs"]), answer: "ferēns",
          whyNot: {
            "ferendus": "<i>Ferendus</i> is “having to be carried”.",
            "lātūrus": "<i>Lātūrus</i> is “about to carry”.",
            "ferrēs": "<i>Ferrēs</i> is a subjunctive with a person, “you (sg.)”."
          },
          clues: [
            { say: "A participle has no person.", eliminates: "ferrēs" },
            { say: "“About to” is not in the English.", eliminates: "lātūrus" }
          ],
          why: "<i>Agēns, ferēns</i>: the present stem and <b>-ēns</b>. Its genitive is <i>ferentis</i>." },
        { id: "c31-verbal-6", type: "choice", shuffle: true,
          prompt: "Which two participles of <i>ferō</i> are made on the fourth part, <i>lātum</i>?",
          options: forms(["lātus, lātūrus", "ferēns, ferendus", "lātus, ferēns", "lātūrus, ferendus"]), answer: "lātus, lātūrus",
          whyNot: {
            "ferēns, ferendus": "Both of these stand on the present stem, <b>fer-</b>.",
            "lātus, ferēns": "<i>Ferēns</i> stands on <b>fer-</b>.",
            "lātūrus, ferendus": "<i>Ferendus</i> stands on <b>fer-</b>."
          },
          clues: [
            { say: "“Carrying” is on the present stem.", eliminates: "lātus, ferēns" },
            { say: "So is “having to be carried”.", eliminates: "lātūrus, ferendus" }
          ],
          why: "“Carried” and “about to carry”: <i>lātus</i> and <i>lātūrus</i>. The other two show <b>fer-</b> at once." },
        { id: "c31-verbal-7", type: "choice", shuffle: true, gap: true,
          prompt: "“I see a boy <u>carrying</u> books.”" + GAP_PROMPT,
          words: [v("Videō", "videō", "I see"), n("puerum", "acc", "puer"), n("librōs", "acc", "liber"), T(P(A(pr("ferentem", "acc", "ferō", "carrying"), "puerum"), "."))],
          translation: "I see a boy <b>carrying</b> books.",
          options: forms(["ferentem", "ferēns", "lātum", "ferendum"]), answer: "ferentem",
          whyNot: {
            "ferēns": "<i>Ferēns</i> is nominative. The boy is the object here.",
            "lātum": "<i>Lātum</i> is “carried”: then somebody carries the boy.",
            "ferendum": "<i>Ferendum</i> is “having to be carried”."
          },
          clues: [
            { say: "The boy carries. He is not carried.", eliminates: "lātum" },
            { say: "“Having to” is not in the English.", eliminates: "ferendum" }
          ],
          why: "The participle agrees with <i>puerum</i>: accusative, <i>ferentem</i>." },
        { id: "c31-verbal-8", type: "choice", shuffle: true,
          prompt: SAYS("Haec mala ferenda sunt"),
          options: meanings([["must", "These evils must be endured."], ["can", "These evils can be endured."], ["was", "These evils were endured."], ["act", "These evils endure."]]), answer: "must",
          whyNot: {
            can: "“Can be endured” is <i>ferrī possunt</i>.",
            was: "“Were endured” is <i>lāta sunt</i>.",
            act: "“Endure” would be active: <i>ferunt</i>."
          },
          clues: [
            { say: "<i>Possum</i> is not in the sentence.", eliminates: "can" },
            { say: "The stem is <b>fer-</b>, not <b>lāt-</b>.", eliminates: "was" }
          ],
          why: "<i>Ferenda</i> with <i>sunt</i> tells a duty: they have to be endured. The form agrees with <i>mala</i>." },
        { id: "c31-verbal-9", type: "choice", shuffle: true,
          prompt: LATIN("The wine has to be brought by me."),
          options: forms(["Vīnum mihi ferendum est", "Vīnum mihi lātum est", "Vīnum ā mē fertur", "Vīnum ferre possum"]), answer: "Vīnum mihi ferendum est",
          whyNot: {
            "Vīnum mihi lātum est": "This is “The wine was brought to me”.",
            "Vīnum ā mē fertur": "This is “The wine is being brought by me”, a fact.",
            "Vīnum ferre possum": "This is “I can bring the wine”."
          },
          clues: [
            { say: "“Has to” is no “can”.", eliminates: "Vīnum ferre possum" },
            { say: "It is not brought yet.", eliminates: "Vīnum mihi lātum est" }
          ],
          why: "Duty in the passive: <i>ferendum est</i>. The person who has the duty is a dative, <i>mihi</i>." },
        { id: "c31-verbal-10", type: "choice", shuffle: true,
          prompt: SAYS("auxiliō lātō"),
          options: meanings([["abs", "when help had been brought"], ["aim", "to bring help"], ["wait", "while help is coming"], ["duty", "help that must be brought"]]), answer: "abs",
          whyNot: {
            aim: "An aim would be <i>ut auxilium ferant</i>.",
            wait: "<i>Lātō</i> is “carried, brought”: it is over.",
            duty: "“Must be brought” is <i>ferendum</i>."
          },
          clues: [
            { say: "No <i>ut</i> is there.", eliminates: "aim" },
            { say: "The stem of duty is <b>fer-</b>, with <b>-nd-</b>.", eliminates: "duty" }
          ],
          why: "A noun and a perfect passive participle in the ablative: the ablative absolute, “help having been brought”." },
        { id: "c31-verbal-11", type: "choice", shuffle: true,
          prompt: "<i>Negant sē vīnum tulisse.</i> What do they deny?",
          options: meanings([["done", "that they brought wine"], ["now", "that they are bringing wine"], ["later", "that they will bring wine"], ["pass", "that wine was brought"]]), answer: "done",
          whyNot: {
            now: "“Are bringing” would be <i>ferre</i>.",
            later: "“Will bring” would be <i>lātūrōs esse</i>.",
            pass: "“Was brought” would be <i>lātum esse</i>."
          },
          clues: [
            { say: "<i>Tulisse</i> is active.", eliminates: "pass" },
            { say: "The stem <b>tul-</b> is completed.", eliminates: "now" }
          ],
          why: "<i>Tulisse</i> is the perfect infinitive: the bringing comes before the denying. <i>Sē</i> is “that they”." },
        { id: "c31-verbal-12", type: "choice", shuffle: true, gap: true,
          prompt: "“He says that the money was <u>brought</u>.”" + GAP_PROMPT,
          words: [v("Dīcit", "dīcō", "he says"), n("pecūniam", "acc", "pecūnia"), T(A(pr("lātam", "acc", "ferō", "brought"), "pecūniam")), P(inf("esse", "sum", "to be"), ".")],
          translation: "He says that the money was <b>brought</b>.",
          options: forms(["lātam", "lātum", "lātūram", "ferentem"]), answer: "lātam",
          whyNot: {
            "lātum": "The participle agrees with <i>pecūniam</i>, a feminine.",
            "lātūram": "<i>Lātūram</i> is “about to bring”. Money brings nothing.",
            "ferentem": "<i>Ferentem</i> is “bringing”. Money brings nothing."
          },
          clues: [
            { say: "Somebody brought the money. It is no “bringing”.", eliminates: "ferentem" },
            { say: "“Was brought” is not in the future.", eliminates: "lātūram" }
          ],
          why: "<i>Lātam esse</i> is the perfect passive infinitive. In an indirect statement its participle is accusative." },
        { id: "c31-verbal-13", type: "choice", shuffle: true,
          prompt: "“I” is hidden in one of these forms. In which?",
          options: forms(["ferrem", "ferre", "ferrī", "ferentem"]), answer: "ferrem",
          whyNot: {
            "ferre": "<i>Ferre</i> is “to carry”, an infinitive.",
            "ferrī": "<i>Ferrī</i> is “to be carried”, an infinitive.",
            "ferentem": "<i>Ferentem</i> is a participle. Its <b>-em</b> is the accusative’s."
          },
          clues: [
            { say: "Infinitives have no person: <i>ferre</i> is one.", eliminates: "ferre" },
            { say: "An <b>-m</b> can be a case, too.", eliminates: "ferentem" }
          ],
          why: "<i>Ferre</i> and <b>-m</b>, “I”: the imperfect subjunctive <i>ferrem</i>." },
        { id: "c31-verbal-14", type: "choice", shuffle: true,
          prompt: "<i>Servus, vīnum lātūrus, surgit.</i> When does the carrying happen?",
          options: meanings([["later", "after the slave gets up"], ["same", "while the slave gets up"], ["before", "before the slave gets up"], ["none", "not at all"]]), answer: "later",
          whyNot: {
            same: "At the same time would be <i>ferēns</i>, “carrying”.",
            before: "<i>Lātūrus</i> is no past.",
            none: "No <i>nōn</i> stands in the sentence."
          },
          clues: [
            { say: "Nothing is denied.", eliminates: "none" },
            { say: "<b>-ūrus</b> looks to the future.", eliminates: "before" }
          ],
          why: "<i>Lātūrus</i> is “about to carry”: first the slave gets up, then the wine is carried." }
      ]
    },
    /* ============================ FILE 11 ============================ */
    {
      id: "c31-family", n: 11, title: "The Ferō Family", notebook: "c31-fero-perfect",
      blurb: "Adferō, cōnferō, offerō, referō.",
      briefing: [
        { mood: "wave",
          say: "Four relatives of <i>ferō</i>, each with a prefix: <i>adferō</i>, <i>cōnferō</i>, <i>offerō</i> and <i>referō</i>. Their endings are his." },
        { mood: "point",
          say: "The prefix tells the direction. <b>ad-</b>: bring <b>to</b>. <b>cōn-</b>: bring <b>together</b>, compare. <b>ob-</b>: offer. <b>re-</b>: bring <b>back</b>, report." },
        { mood: "think", show: "recap",
          say: "Before another letter the prefix changes to fit: <i>attulī, allātum; contulī, collātum; obtulī, oblātum; rettulī, relātum</i>." },
        { mood: "search",
          say: "And a phrase: <i>mē cōnferō</i>, “I bring myself together” and set out. It means “I go”. <i>Tē cōnfers, sē cōnfert</i>: the pronoun changes too." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "adferō, attulī, allātum: bring to" },
          { k: "verb", text: "cōnferō, contulī, collātum: compare" },
          { k: "verb", text: "offerō, obtulī, oblātum: offer" },
          { k: "verb", text: "referō, rettulī, relātum: report" },
          { k: "acc", text: "mē cōnferō, tē cōnfers: go" }
        ]
      },
      questions: [
        { id: "c31-family-1", type: "choice", shuffle: true,
          prompt: "Which verb means “bring together, compare”?",
          options: forms(["cōnferō", "adferō", "offerō", "referō"]), answer: "cōnferō",
          whyNot: {
            "adferō": "<b>ad-</b> is “to”: <i>adferō</i> is “bring to”.",
            "offerō": "<i>Offerō</i> is “offer”, as in English.",
            "referō": "<b>re-</b> is “back”: <i>referō</i> is “carry back, report”."
          },
          clues: [
            { say: "<b>re-</b> is “back”.", eliminates: "referō" },
            { say: "One of them is in English unchanged: “offer”.", eliminates: "offerō" }
          ],
          why: "<b>cōn-</b> comes from <i>cum</i>, “with, together”. Things that are laid together can be compared." },
        { id: "c31-family-2", type: "choice", shuffle: true,
          prompt: MEANS("referō"),
          options: meanings([["back", "carry back, report"], ["hold", "hold together"], ["give", "offer"], ["near", "bring to"]]), answer: "back",
          whyNot: {
            hold: "“Together” is <b>cōn-</b>.",
            give: "“Offer” is <i>offerō</i>.",
            near: "“Bring to” is <i>adferō</i>."
          },
          clues: [
            { say: "“To, toward” is <b>ad-</b>.", eliminates: "near" },
            { say: "The prefix is <b>re-</b>, not <b>ob-</b>.", eliminates: "give" }
          ],
          why: "<b>re-</b> is “back”. A messenger carries news back: that is how <i>referō</i> comes to mean “report”." },
        { id: "c31-family-3", type: "choice", shuffle: true,
          prompt: "<i>adferō, adferre, … , allātum</i>: which form belongs in the gap?",
          options: forms(["attulī", "obtulī", "contulī", "rettulī"]), answer: "attulī",
          whyNot: {
            "obtulī": "<i>Obtulī</i> belongs to <i>offerō</i>.",
            "contulī": "<i>Contulī</i> belongs to <i>cōnferō</i>.",
            "rettulī": "<i>Rettulī</i> belongs to <i>referō</i>."
          },
          clues: [
            { say: "The prefix is not <b>re-</b>.", eliminates: "rettulī" },
            { say: "The prefix is not <b>cōn-</b>.", eliminates: "contulī" }
          ],
          why: "<b>ad-</b> before <i>tulī</i> becomes <b>at-</b>: <i>attulī</i>. Say it aloud, and you hear why." },
        { id: "c31-family-4", type: "choice", shuffle: true,
          prompt: "<i>offerō, offerre, obtulī, …</i>: which form belongs in the gap?",
          options: forms(["oblātum", "allātum", "collātum", "relātum"]), answer: "oblātum",
          whyNot: {
            "allātum": "<i>Allātum</i> belongs to <i>adferō</i>.",
            "collātum": "<i>Collātum</i> belongs to <i>cōnferō</i>.",
            "relātum": "<i>Relātum</i> belongs to <i>referō</i>."
          },
          clues: [
            { say: "Think of English <b>collate</b>: bring together.", eliminates: "collātum" },
            { say: "Think of English <b>relate</b>: report.", eliminates: "relātum" }
          ],
          why: "The prefix is <b>ob-</b>. Before <b>f</b> it becomes <b>of-</b>; before <i>tulī</i> and <i>lātum</i> it stays <b>ob-</b>." },
        { id: "c31-family-5", type: "choice", shuffle: true,
          prompt: "From which verb is <i>rettulit</i>?",
          options: forms(["referō", "adferō", "cōnferō", "offerō"]), answer: "referō",
          whyNot: {
            "adferō": "From <i>adferō</i> it is <i>attulit</i>.",
            "cōnferō": "From <i>cōnferō</i> it is <i>contulit</i>.",
            "offerō": "From <i>offerō</i> it is <i>obtulit</i>."
          },
          clues: [
            { say: "<b>cōn-</b> would leave an <b>n</b>.", eliminates: "cōnferō" },
            { say: "<b>ob-</b> would leave a <b>b</b>.", eliminates: "offerō" }
          ],
          why: "<i>Rettulī</i> has two <b>t</b>’s, though the prefix is <b>re-</b>. “He carried back, he reported”." },
        { id: "c31-family-6", type: "choice", shuffle: true,
          prompt: "English <b>confer</b> and <b>collate</b> come from one Latin verb. Which?",
          options: forms(["cōnferō", "offerō", "referō", "adferō"]), answer: "cōnferō",
          whyNot: {
            "offerō": "From <i>offerō</i> English has <b>offer</b>.",
            "referō": "From <i>referō</i> English has <b>refer</b> and <b>relate</b>.",
            "adferō": "From <i>adferō</i> English has <b>afferent</b>, a doctor’s word."
          },
          clues: [
            { say: "<b>Refer</b> and <b>relate</b> are another pair.", eliminates: "referō" },
            { say: "<b>Offer</b> is another word.", eliminates: "offerō" }
          ],
          why: "<i>Cōnferō, collātum</i>: once on <b>fer-</b>, once on <b>lāt-</b>. To confer is to bring your heads together." },
        { id: "c31-family-7", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Puer", "nom", "puer"), n("mātrī", "dat", "māter"), n("rosās", "acc", "rosa"), T(P(v("offert", "offerō", "offer"), "."))],
          translation: "The boy <b>offers</b> roses to his mother.",
          options: meanings([["now", "offers"], ["then", "offered"], ["later", "will offer"], ["wish", "may offer"]]), answer: "now",
          whyNot: {
            then: "“Offered” is <i>obtulit</i>.",
            later: "“Will offer” is <i>offeret</i>.",
            wish: "“May offer” is the subjunctive, <i>offerat</i>."
          },
          clues: [
            { say: "No <b>tul</b> is in the form.", eliminates: "then" },
            { say: "No <b>-a-</b> is in the ending.", eliminates: "wish" }
          ],
          why: "<i>Fert, offert</i>: the family drops the vowel in the same three forms." },
        { id: "c31-family-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The thief <u>brought back</u> the money.”" + GAP_PROMPT,
          words: [n("Fūr", "nom", "fūr"), n("pecūniam", "acc", "pecūnia"), T(P(v("rettulit", "referō", "brought back"), "."))],
          translation: "The thief <b>brought back</b> the money.",
          options: forms(["rettulit", "attulit", "refert", "obtulit"]), answer: "rettulit",
          whyNot: {
            "attulit": "<i>Attulit</i> is “brought to” somebody. “Back” is <b>re-</b>.",
            "refert": "<i>Refert</i> is the present: “brings back”.",
            "obtulit": "<i>Obtulit</i> is “offered”."
          },
          clues: [
            { say: "“Brought” is over: look for <b>tul</b>.", eliminates: "refert" },
            { say: "Nobody offered anything.", eliminates: "obtulit" }
          ],
          why: "<b>re-</b>, “back”, and the perfect <i>tulit</i>: <i>rettulit</i>. A thief who thinks again!" },
        { id: "c31-family-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher <u>compares</u> the books.”" + GAP_PROMPT,
          words: [n("Magister", "nom", "magister"), n("librōs", "acc", "liber"), T(P(v("cōnfert", "cōnferō", "compares"), "."))],
          translation: "The teacher <b>compares</b> the books.",
          options: forms(["cōnfert", "refert", "cōnferet", "adfert"]), answer: "cōnfert",
          whyNot: {
            "refert": "<i>Refert</i> is “brings back, reports”.",
            "cōnferet": "<i>Cōnferet</i> is the future: “will compare”.",
            "adfert": "<i>Adfert</i> is “brings to”."
          },
          clues: [
            { say: "“Compares” is no “will”.", eliminates: "cōnferet" },
            { say: "“Back” is not in the English.", eliminates: "refert" }
          ],
          why: "“Together” is <b>cōn-</b>. The ending <b>-t</b> stands right on the stem, as in <i>fert</i>." },
        { id: "c31-family-10", type: "choice", shuffle: true,
          prompt: SAYS("Cōnsul sē in urbem cōnfert"),
          options: meanings([["go", "The consul goes into the city."], ["same", "The consul compares the cities."], ["back", "The consul comes from the city."], ["hold", "The consul keeps the city."]]), answer: "go",
          whyNot: {
            same: "To compare needs two things. Here the object is <i>sē</i>, “himself”.",
            back: "“From the city” is <i>ex urbe</i>.",
            hold: "“Keeps” is <i>tenet</i>. And <i>in urbem</i> is “into the city”."
          },
          clues: [
            { say: "<i>In</i> with an accusative is “into”.", eliminates: "back" },
            { say: "What does the consul bring? Himself: <i>sē</i>.", eliminates: "same" }
          ],
          why: "“He brings himself into the city”: he goes there. <i>Sē cōnferre</i> is “to go, to betake oneself”." },
        { id: "c31-family-11", type: "choice", shuffle: true,
          prompt: LATIN("I go to the king."),
          options: forms(["Mē ad rēgem cōnferō", "Sē ad rēgem cōnferō", "Mē ad rēgem cōnfert", "Mē rēgī offerō"]), answer: "Mē ad rēgem cōnferō",
          whyNot: {
            "Sē ad rēgem cōnferō": "<i>Sē</i> is “himself, herself”. For “I” the pronoun is <i>mē</i>.",
            "Mē ad rēgem cōnfert": "<i>Cōnfert</i> is “he compares me”. “I” ends in <b>-ō</b>.",
            "Mē rēgī offerō": "This is “I offer myself to the king”."
          },
          clues: [
            { say: "The ending must be “I”.", eliminates: "Mē ad rēgem cōnfert" },
            { say: "“Offer” is not in the English.", eliminates: "Mē rēgī offerō" }
          ],
          why: "“I bring myself”: pronoun and verb are both first person, <i>mē cōnferō</i>." },
        { id: "c31-family-12", type: "choice", shuffle: true,
          prompt: "<i>Mē cōnferō</i> is “I go”. Which is “we go”?",
          options: forms(["nōs cōnferimus", "sē cōnferimus", "nōs cōnferunt", "vōs cōnfertis"]), answer: "nōs cōnferimus",
          whyNot: {
            "sē cōnferimus": "<i>Sē</i> goes with “he, she, it, they”.",
            "nōs cōnferunt": "This is “they compare us”.",
            "vōs cōnfertis": "This is “you (pl.) go”."
          },
          clues: [
            { say: "“We” ends in <b>-mus</b>.", eliminates: "nōs cōnferunt" },
            { say: "<b>-tis</b> is “you (pl.)”.", eliminates: "vōs cōnfertis" }
          ],
          why: "<i>Mē cōnferō, tē cōnfers, sē cōnfert, nōs cōnferimus, vōs cōnfertis, sē cōnferunt</i>." },
        { id: "c31-family-13", type: "choice", shuffle: true,
          prompt: "<i>ad-</i> and <i>lātum</i> make <i>allātum</i>. What has the prefix done?",
          options: meanings([["fit", "It has fitted itself to the l."], ["lost", "It has lost its vowel."], ["none", "Nothing at all."], ["gone", "It has gone altogether."]]), answer: "fit",
          whyNot: {
            lost: "The vowel <b>a-</b> is still there.",
            none: "Look again: the <b>d</b> has become an <b>l</b>.",
            gone: "Without a prefix it would be <i>lātum</i>."
          },
          clues: [
            { say: "The word is longer than <i>lātum</i>.", eliminates: "gone" },
            { say: "The <b>a-</b> is there.", eliminates: "lost" }
          ],
          why: "The last letter of a prefix often becomes like the next one: <i>attulī, allātum, collātum, offerō</i>." },
        { id: "c31-family-14", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Servus", "nom", "servus"), n("rūmōrem", "acc", "rūmor"), T(P(v("rettulerat", "referō", "report"), "."))],
          translation: "The slave <b>had reported</b> the rumor.",
          options: meanings([["before", "had reported"], ["done", "reported"], ["now", "is reporting"], ["later", "will have reported"]]), answer: "before",
          whyNot: {
            done: "“Reported” is <i>rettulit</i>.",
            now: "“Is reporting” is <i>refert</i>.",
            later: "“Will have reported” is <i>rettulerit</i>."
          },
          clues: [
            { say: "The perfect stem is no present.", eliminates: "now" },
            { say: "The form ends in <b>-erat</b>, not in <b>-erit</b>.", eliminates: "later" }
          ],
          why: "<i>Rettul-</i> and <i>erat</i>: “had reported”. What the slave carries back is news." }
      ]
    },
    /* ============================ FILE 12 ============================ */
    {
      id: "c31-words", n: 12, title: "Fingers, Wine, and Rumors",
      blurb: "The new words of chapter 31.",
      briefing: [
        { mood: "wave",
          say: "Time for the word file, Detective. An elephant and a jug of wine you have met already. Here come the others." },
        { mood: "point",
          say: "<i>Invideō</i> looks at somebody with envy, and takes a <b>dative</b>: <i>rēgī invideō</i>, “I envy the king”." },
        { mood: "think", show: "recap",
          say: "<i>Apud</i> with an accusative is “at the house of”: <i>apud amīcum</i>. <i>Usque ad</i> is “all the way to”." },
        { mood: "search",
          say: "Do not mix up <i>semel</i>, “once”, and <i>semper</i>, “always”; nor <i>auxilium</i>, “help”, and <i>exsilium</i>, “exile”." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "dat", text: "invideō + dative: envy" },
          { k: "acc", text: "apud + accusative: at the house of" },
          { k: "acc", text: "usque ad: all the way to" },
          { k: "verb", text: "doleō, dolitūrum: grieve, hurt" },
          { k: "verb", text: "occidō: go down, set" },
          { k: "nom", text: "digitus: finger, toe" }
        ]
      },
      questions: [
        { id: "c31-words-1", type: "choice", shuffle: true,
          prompt: MEANS("digitus"),
          options: meanings([["digit", "finger, toe"], ["hand", "hand, band"], ["eye", "eye"], ["body", "body"]]), answer: "digit",
          whyNot: {
            hand: "“Hand” is <i>manus</i>.",
            eye: "“Eye” is <i>oculus</i>.",
            body: "“Body” is <i>corpus</i>."
          },
          clues: [
            { say: "You have ten of them, or twenty.", eliminates: "body" },
            { say: "With an <i>oculus</i> you see.", eliminates: "eye" }
          ],
          why: "People count on them, and so a number from 0 to 9 is a <b>digit</b> in English." },
        { id: "c31-words-2", type: "choice", shuffle: true,
          prompt: "Which word means “exile, banishment”?",
          options: forms(["exsilium", "auxilium", "cōnsilium", "imperium"]), answer: "exsilium",
          whyNot: {
            "auxilium": "<i>Auxilium</i> is “aid, help”. Only the beginning is different.",
            "cōnsilium": "<i>Cōnsilium</i> is “plan, advice”.",
            "imperium": "<i>Imperium</i> is “command, power”."
          },
          clues: [
            { say: "<i>Auxilium ferre</i> is “to bring help”.", eliminates: "auxilium" },
            { say: "<i>Imperium</i> is what a commander has.", eliminates: "imperium" }
          ],
          why: "<b>ex-</b> is “out”: a person in exile is outside the homeland." },
        { id: "c31-words-3", type: "choice", shuffle: true,
          prompt: "Which entry is “envy, jealousy, hatred”?",
          options: forms(["invidia, invidiae, f.", "glōria, glōriae, f.", "īra, īrae, f.", "īnsidiae, īnsidiārum, f. (pl.)"]), answer: "invidia, invidiae, f.",
          whyNot: {
            "glōria, glōriae, f.": "<i>Glōria</i> is “glory, fame”. People may envy it.",
            "īra, īrae, f.": "<i>Īra</i> is “anger”.",
            "īnsidiae, īnsidiārum, f. (pl.)": "<i>Īnsidiae</i> is “ambush, plot”."
          },
          clues: [
            { say: "The noun belongs to <i>invideō</i>.", eliminates: "īra, īrae, f." },
            { say: "It has a singular.", eliminates: "īnsidiae, īnsidiārum, f. (pl.)" }
          ],
          why: "<i>In-</i> and <i>videō</i>: to look at somebody askance. English has <b>envy</b> and <b>invidious</b> from it." },
        { id: "c31-words-4", type: "choice", shuffle: true, gap: true,
          prompt: "“Many people envy <u>the king</u>.”" + GAP_PROMPT,
          words: [n("Multī", "nom", "multus"), T(n("rēgī", "dat", "rēx")), P(v("invident", "invideō", "envy"), ".")],
          translation: "Many people envy <b>the king</b>.",
          options: forms(["rēgī", "rēgem", "rēge", "rēgis"]), answer: "rēgī",
          whyNot: {
            "rēgem": "English has an object here. <i>Invideō</i> takes a dative.",
            "rēge": "<i>Rēge</i> is an ablative: “by, with, from”.",
            "rēgis": "<i>Rēgis</i> is “of the king”."
          },
          clues: [
            { say: "“Of” is not in the English.", eliminates: "rēgis" },
            { say: "No “by, with, from” either.", eliminates: "rēge" }
          ],
          why: "The Romans looked with envy <b>at</b> or <b>toward</b> somebody, and used the dative: <i>rēgī invident</i>." },
        { id: "c31-words-5", type: "choice", shuffle: true,
          prompt: SAYS("Rūmor per urbem currit"),
          options: meanings([["gossip", "A rumor runs through the city."], ["rome", "A Roman runs through the city."], ["fear", "Fear runs through the city."], ["crowd", "A crowd runs through the city."]]), answer: "gossip",
          whyNot: {
            rome: "“A Roman” is <i>Rōmānus</i>.",
            fear: "“Fear” is <i>timor</i> or <i>metus</i>.",
            crowd: "“Crowd” is <i>turba</i>."
          },
          clues: [
            { say: "<i>Timor</i> ends like it, but it is another word.", eliminates: "fear" },
            { say: "Many people pass it on. It is not the people.", eliminates: "crowd" }
          ],
          why: "<i>Rūmor, rūmōris</i> is “rumor, gossip”: what everybody says and nobody has seen." },
        { id: "c31-words-6", type: "choice", shuffle: true,
          prompt: "Which is Latin for “ordinary wine”?",
          options: forms(["vīnum mediocre", "vīnum optimum", "aqua mediocris", "vīnum novum"]), answer: "vīnum mediocre",
          whyNot: {
            "vīnum optimum": "<i>Optimum</i> is “best, excellent”.",
            "aqua mediocris": "<i>Aqua</i> is “water”.",
            "vīnum novum": "<i>Novum</i> is “new”."
          },
          clues: [
            { say: "<i>Vīnum</i> is what is made of grapes.", eliminates: "aqua mediocris" },
            { say: "“Ordinary” is no praise.", eliminates: "vīnum optimum" }
          ],
          why: "<i>Mediocris</i> has <i>medius</i>, “middle”, in it: neither good nor bad. Beside a neuter it ends in <b>-e</b>." },
        { id: "c31-words-7", type: "choice", shuffle: true, gap: true,
          prompt: "“We are sleeping <u>at the house of</u> friends.”" + WORD_PROMPT,
          words: [T(APUD("Apud")), AFTER(n("amīcōs", "acc", "amīcus"), "apud"), P(v("dormīmus", "dormiō", "we are sleeping"), ".")],
          translation: "We are sleeping <b>at the house of</b> friends.",
          options: forms(["Apud", "Ab", "Sine", "Post"]), answer: "Apud",
          whyNot: {
            "Ab": "<i>Ab</i> is “from, by” and takes an ablative.",
            "Sine": "<i>Sine</i> is “without” and takes an ablative.",
            "Post": "<i>Post</i> takes an accusative too, but it is “after, behind”."
          },
          clues: [
            { say: "The friends are at home. “Without” will not do.", eliminates: "Sine" },
            { say: "<i>Amīcōs</i> is no ablative.", eliminates: "Ab" }
          ],
          why: "<i>Apud</i> with the accusative of a person is “at the house of, in the presence of”; of more than one also “among”." },
        { id: "c31-words-8", type: "choice", shuffle: true, gap: true,
          prompt: "“I have seen an elephant <u>once</u>.”" + WORD_PROMPT,
          words: [n("Elephantum", "acc", "elephantus"), T(SEMEL()), P(v("vīdī", "videō", "I have seen"), ".")],
          translation: "I have seen an elephant <b>once</b>.",
          options: forms(["semel", "semper", "saepe", "numquam"]), answer: "semel",
          whyNot: {
            "semper": "<i>Semper</i> is “always”. It looks like <i>semel</i>.",
            "saepe": "<i>Saepe</i> is “often”.",
            "numquam": "<i>Numquam</i> is “never”."
          },
          clues: [
            { say: "It did happen.", eliminates: "numquam" },
            { say: "It did not happen many times.", eliminates: "saepe" }
          ],
          why: "<i>Semel</i> is “a single time, once”, and also “once and for all”." },
        { id: "c31-words-9", type: "choice", shuffle: true, gap: true,
          prompt: "“I run <u>all the way</u> to the river.”" + WORD_PROMPT,
          words: [T(USQUE("Usque")), x("ad", "ad", "to, toward"), AFTER(n("flūmen", "acc", "flūmen"), "ad"), P(v("currō", "currō", "I run"), ".")],
          translation: "I run <b>all the way</b> to the river.",
          options: forms(["Usque", "Semel", "Saepe", "Fūrtim"]), answer: "Usque",
          whyNot: {
            "Semel": "<i>Semel</i> is “once”.",
            "Saepe": "<i>Saepe</i> is “often”.",
            "Fūrtim": "<i>Fūrtim</i> is “secretly”, as a thief goes."
          },
          clues: [
            { say: "The word says how far, not how many times.", eliminates: "Saepe" },
            { say: "Everybody may see it.", eliminates: "Fūrtim" }
          ],
          why: "<i>Usque</i> is “all the way, up to”: not a step is left out." },
        { id: "c31-words-10", type: "choice", shuffle: true, gap: true,
          prompt: "“My finger <u>hurts</u> me.”" + GAP_PROMPT,
          words: [n("Digitus", "nom", "digitus"), pr("mihi", "dat", "ego", "I, me"), T(P(v("dolet", "doleō", "hurts"), "."))],
          translation: "My finger <b>hurts</b> me.",
          options: forms(["dolet", "dēlet", "docet", "dormit"]), answer: "dolet",
          whyNot: {
            "dēlet": "<i>Dēlet</i> is “destroys”. One vowel makes the difference.",
            "docet": "<i>Docet</i> is “teaches”. A wise finger!",
            "dormit": "<i>Dormit</i> is “is sleeping”."
          },
          clues: [
            { say: "The finger is wide awake.", eliminates: "dormit" },
            { say: "Nobody teaches here.", eliminates: "docet" }
          ],
          why: "<i>Doleō</i> is “grieve, suffer”, and of a part of the body “hurt”. The person is a dative, <i>mihi</i>." },
        { id: "c31-words-11", type: "choice", shuffle: true,
          prompt: "<i>doleō, dolēre, doluī, …</i>: which form belongs in the gap?",
          options: forms(["dolitūrum", "doluisse", "dolentem", "doluerim"]), answer: "dolitūrum",
          whyNot: {
            "doluisse": "<i>Doluisse</i> is the perfect infinitive.",
            "dolentem": "<i>Dolentem</i> is “grieving”, the present participle.",
            "doluerim": "<i>Doluerim</i> is a perfect subjunctive."
          },
          clues: [
            { say: "The fourth part ends in <b>-um</b>.", eliminates: "doluisse" },
            { say: "It is no “grieving”.", eliminates: "dolentem" }
          ],
          why: "Nobody “is grieved” by this verb, so its fourth part is the future participle, as in <i>fugitūrum</i>." },
        { id: "c31-words-12", type: "choice", shuffle: true,
          prompt: "<i>Sōl occidit.</i> What time of the day is it?",
          options: meanings([["dusk", "evening"], ["dawn", "early morning"], ["noon", "midday"], ["deep", "the middle of the night"]]), answer: "dusk",
          whyNot: {
            dawn: "In the morning the sun gets up: <i>surgit</i>.",
            noon: "At midday it stands high.",
            deep: "In the middle of the night there is no sun to see."
          },
          clues: [
            { say: "The sun does not stand high.", eliminates: "noon" },
            { say: "You can still see it go.", eliminates: "deep" }
          ],
          why: "<i>Occidō</i> is “fall down”, and of the sun “set”. Where the sun sets lies the <b>Occident</b>, the West." },
        { id: "c31-words-13", type: "choice", shuffle: true,
          prompt: "Which entry is “an as”, a small Roman coin?",
          options: forms(["as, assis, m.", "ars, artis, f.", "laus, laudis, f.", "aetās, aetātis, f."]), answer: "as, assis, m.",
          whyNot: {
            "ars, artis, f.": "<i>Ars</i> is “art, skill”.",
            "laus, laudis, f.": "<i>Laus</i> is “praise, glory”.",
            "aetās, aetātis, f.": "<i>Aetās</i> is “period of life, age”."
          },
          clues: [
            { say: "Praise is no coin.", eliminates: "laus, laudis, f." },
            { say: "The word is masculine.", eliminates: "ars, artis, f." }
          ],
          why: "The <b>as</b> was a copper coin of small worth. A Roman who cared little for a thing would not give an as for it." },
        { id: "c31-words-14", type: "choice", shuffle: true,
          prompt: "Which two verbs can both be said of somebody in bed?",
          options: forms(["dormiō, doleō", "invideō, offerō", "referō, cōnferō", "ferō, adferō"]), answer: "dormiō, doleō",
          whyNot: {
            "invideō, offerō": "“I envy” and “I offer”: neither needs a bed.",
            "referō, cōnferō": "“I report” and “I compare”: that is work.",
            "ferō, adferō": "“I carry” and “I bring to”: on your feet, please!"
          },
          clues: [
            { say: "Nobody carries anything in bed.", eliminates: "ferō, adferō" },
            { say: "The family of <i>ferō</i> is always busy.", eliminates: "referō, cōnferō" }
          ],
          why: "“I sleep” and “I am in pain”: <i>dormiō, dormīre, dormīvī, dormītum</i>; <i>doleō, dolēre, doluī, dolitūrum</i>." }
      ]
    },
    /* ============================ FILE 13 ============================ */
    {
      id: "c31-final", n: 13, title: "Final Files: Chapter 31", notebook: "c31-cum",
      blurb: "Cum, ferō, and every word of the chapter.",
      briefing: [
        { mood: "wave",
          say: "The last file of the chapter, Detective. Two suspects sit in the room: one tiny word and one strong verb." },
        { mood: "point",
          say: "<i>Cum</i> and an ablative: “with”. <i>Cum</i> and an indicative: “when”, the exact time. <i>Cum</i> and a subjunctive: “when, since” or, with <i>tamen</i>, “although”." },
        { mood: "think", show: "recap",
          say: "<i>Ferō, ferre, tulī, lātum</i>: no vowel in <i>fers, fert, fertis, ferris, fertur, ferre, ferrī, fer, ferte</i>. All the rest is regular." },
        { mood: "cheer",
          say: "And mind the tenses of a clause: after a present the present or the perfect, after a past the imperfect or the pluperfect. Off you go!" }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "cum + indicative: when" },
          { k: "verb", text: "cum + subjunctive: when, since" },
          { k: "verb", text: "cum … tamen: although" },
          { k: "verb", text: "ferō, ferre, tulī, lātum" },
          { k: "dat", text: "invideō + dative" }
        ]
      },
      questions: [
        { id: "c31-final-1", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Since</u> you (sg.) are here, I am glad.”" + WORD_PROMPT,
          words: [T(CUMS()), x("hīc", "hīc", "here"), P(sv("sīs", "sum", "you (sg.) are"), ","), P(v("gaudeō", "gaudeō", "I am glad"), ".")],
          translation: "<b>Since</b> you (sg.) are here, I am glad.",
          options: forms(["Cum", "Ut", "Nē", "Quandō"]), answer: "Cum",
          whyNot: {
            "Ut": "<i>Ut</i> opens an aim or a result, not a reason.",
            "Nē": "<i>Nē</i> is “so that … not”.",
            "Quandō": "<i>Quandō</i> asks for a time."
          },
          clues: [
            { say: "Nothing is asked here.", eliminates: "Quandō" },
            { say: "No “not” is in the English.", eliminates: "Nē" }
          ],
          why: "“Since” and a subjunctive: <i>cum sīs</i>. The clause tells why I am glad." },
        { id: "c31-final-2", type: "sentence", shuffle: true, prompt: CUM_PROMPT,
          words: [T(CUMQ()), n("vīnum", "nom", "vīnum"), P(spv("adferrētur", "adferō", "was being brought"), ","), TAMEN(), P(v("fūgī", "fugiō", "I fled"), ".")],
          translation: "<b>Although</b> wine was being brought, still I fled.",
          options: cums(), answer: "alt",
          whyNot: {
            wth: "<i>Vīnum</i> is no ablative, and <i>adferrētur</i> is the verb of a clause.",
            whn: "“When” would not need <i>tamen</i>, “still”.",
            snc: "Wine that is on its way is no reason to flee."
          },
          clues: [
            { say: "“With wine” would be <i>cum vīnō</i>.", eliminates: "wth" },
            { say: "Wine invites a guest to stay.", eliminates: "snc" }
          ],
          why: "<i>Tamen</i> stands in the main clause: I went in spite of the wine. That is “although”." },
        { id: "c31-final-3", type: "choice", shuffle: true,
          prompt: PASSIVEOF("Tulerit"),
          options: forms(["lātus sit", "lātus esset", "lātus esse", "ferātur"]), answer: "lātus sit",
          whyNot: {
            "lātus esset": "With <i>esset</i> it is the passive of <i>tulisset</i>.",
            "lātus esse": "<i>Lātus esse</i> is an infinitive and has no person.",
            "ferātur": "<i>Ferātur</i> is the passive of <i>ferat</i>, the present."
          },
          clues: [
            { say: "What is completed needs the fourth part.", eliminates: "ferātur" },
            { say: "The form must have a person.", eliminates: "lātus esse" }
          ],
          why: "The perfect subjunctive passive is <i>lātus</i> and <i>sit</i>; the pluperfect has <i>esset</i>." },
        { id: "c31-final-4", type: "choice", shuffle: true,
          prompt: SAYSEN("ferō", "I am carried"),
          options: forms(["feror", "ferō", "ferar", "ferēbar"]), answer: "feror",
          whyNot: {
            "ferō": "<i>Ferō</i> is active: “I carry”.",
            "ferar": "<i>Ferar</i> is “I will be carried”.",
            "ferēbar": "<i>Ferēbar</i> is “I was being carried”."
          },
          clues: [
            { say: "The passive “I” has an <b>-r</b>.", eliminates: "ferō" },
            { say: "“Am” is no “was”.", eliminates: "ferēbar" }
          ],
          why: "<i>Agō, agor; ferō, feror</i>: the first person has never lost a vowel." },
        { id: "c31-final-5", type: "choice", shuffle: true,
          prompt: MEANS("invideō"),
          options: meanings([["envy", "be envious, envy"], ["look", "see into, look into"], ["hate", "hate"], ["see", "see, understand"]]), answer: "envy",
          whyNot: {
            look: "It is made of <i>in</i> and <i>videō</i>, but it says more than its parts.",
            hate: "“I hate” is <i>ōdī</i>.",
            see: "“See, understand” is <i>videō</i> alone."
          },
          clues: [
            { say: "The prefix has changed the meaning.", eliminates: "see" },
            { say: "The noun is <i>invidia</i>.", eliminates: "look" }
          ],
          why: "<i>Invideō</i> with a dative: “I look at somebody with envy”. The noun is <i>invidia</i>." },
        { id: "c31-final-6", type: "choice", shuffle: true,
          prompt: "<i>Cum dux fūgisset, omnēs timēbant.</i> “Since the leader had fled, …” Which kind?",
          options: kinds(), answer: "cau",
          whyNot: {
            tmp: "The temporal clause has an indicative: <i>fūgit</i>.",
            crc: "The English says “since”: a reason, not a scene.",
            adv: "No <i>tamen</i> stands in the main clause."
          },
          clues: [
            { say: "Is there a “still” in the sentence?", eliminates: "adv" },
            { say: "<i>Fūgisset</i> is a subjunctive.", eliminates: "tmp" }
          ],
          why: "Why were all afraid? The clause tells it: causal, “since”." },
        { id: "c31-final-7", type: "choice", shuffle: true, gap: true,
          prompt: "“When wine <u>had been brought</u>, they were glad.”" + GAP_PROMPT,
          words: [CUMW(), n("vīnum", "nom", "vīnum"), T(P(spv("lātum esset", "ferō", "had been brought"), ",")), P(v("gaudēbant", "gaudeō", "they were glad"), ".")],
          translation: "When wine <b>had been brought</b>, they were glad.",
          options: forms(["lātum esset", "tulisset", "lātum sit", "ferrētur"]), answer: "lātum esset",
          whyNot: {
            "tulisset": "<i>Tulisset</i> is active. The wine brought nothing.",
            "lātum sit": "<i>Lātum sit</i> follows a present main verb.",
            "ferrētur": "<i>Ferrētur</i> is “was being brought”, at the same time."
          },
          clues: [
            { say: "“Had been” is completed: two words.", eliminates: "ferrētur" },
            { say: "“Been brought” is passive.", eliminates: "tulisset" }
          ],
          why: "Passive, and earlier than a past verb: the pluperfect subjunctive passive. The participle is neuter, like <i>vīnum</i>." },
        { id: "c31-final-8", type: "choice", shuffle: true,
          prompt: "<i>fers</i> is “you (sg.) carry”. Which is “you (sg.) are carried”?",
          options: forms(["ferris", "ferēris", "ferāris", "fertis"]), answer: "ferris",
          whyNot: {
            "ferēris": "<i>Ferēris</i> is the future: “you (sg.) will be carried”.",
            "ferāris": "<i>Ferāris</i> is a subjunctive, with <b>-ā-</b>.",
            "fertis": "<i>Fertis</i> is active: “you (pl.) carry”."
          },
          clues: [
            { say: "One person is carried, not more.", eliminates: "fertis" },
            { say: "The sign <b>-ā-</b> is the subjunctive’s.", eliminates: "ferāris" }
          ],
          why: "<i>Fers</i> and <i>ferris</i>: the endings <b>-s</b> and <b>-ris</b> stand right on <b>fer-</b>." },
        { id: "c31-final-9", type: "choice", shuffle: true,
          prompt: LATIN("Although he had wine, he was silent."),
          options: forms(["Cum vīnum habēret, tamen tacuit", "Cum vīnum habēret, tacuit", "Cum vīnō tacuit", "Cum vīnum habeat, tamen tacuit"]), answer: "Cum vīnum habēret, tamen tacuit",
          whyNot: {
            "Cum vīnum habēret, tacuit": "Without <i>tamen</i> this is “since” or “when he had wine”.",
            "Cum vīnō tacuit": "<i>Cum vīnō</i> is “with wine”.",
            "Cum vīnum habeat, tamen tacuit": "<i>Habeat</i> is present. <i>Tacuit</i> is past."
          },
          clues: [
            { say: "“Although” needs a clause with a verb.", eliminates: "Cum vīnō tacuit" },
            { say: "“Had” is no present.", eliminates: "Cum vīnum habeat, tamen tacuit" }
          ],
          why: "<i>Cum</i> with the imperfect subjunctive after a past verb, and <i>tamen</i> in the main clause: “although”." },
        { id: "c31-final-10", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Fūrēs", "nom", "fūr"), T(n("cōnsulī", "dat", "cōnsul")), P(v("invident", "invideō", "envy"), ".")],
          translation: "The thieves envy <b>the consul</b>.",
          options: meanings([["dat", "Dative singular"], ["acc", "Accusative singular"], ["abl", "Ablative singular"], ["gen", "Genitive singular"]]), answer: "dat",
          whyNot: {
            acc: "English has an object here, but the accusative is <i>cōnsulem</i>.",
            abl: "The ablative is <i>cōnsule</i>, with a short <b>-e</b>.",
            gen: "“Of the consul” is <i>cōnsulis</i>."
          },
          clues: [
            { say: "The genitive ends in <b>-is</b>.", eliminates: "gen" },
            { say: "The accusative ends in <b>-em</b>.", eliminates: "acc" }
          ],
          why: "The ending <b>-ī</b> is the dative’s. <i>Invideō</i> looks <b>at</b> somebody with envy, and takes this case." },
        { id: "c31-final-11", type: "choice", shuffle: true,
          prompt: SAYS("Haec ad rēgem rettulērunt"),
          options: meanings([["told", "They reported this to the king."], ["gave", "They offered this to the king."], ["now", "They report this to the king."], ["heard", "They heard this from the king."]]), answer: "told",
          whyNot: {
            gave: "“They offered” is <i>obtulērunt</i>.",
            now: "“They report” is <i>referunt</i>.",
            heard: "“From the king” is <i>ā rēge</i>."
          },
          clues: [
            { say: "<i>Ad</i> is “to”.", eliminates: "heard" },
            { say: "The stem <b>tul-</b> is no present.", eliminates: "now" }
          ],
          why: "<i>Rettulērunt</i>, from <i>referō</i>: they carried the news back, and so reported it." },
        { id: "c31-final-12", type: "choice", shuffle: true, gap: true,
          prompt: "“When I <u>had slept</u>, I ran to the king.”" + GAP_PROMPT,
          words: [CUMW(), T(P(sv("dormīvissem", "dormiō", "I had slept"), ",")), AD(), AFTER(n("rēgem", "acc", "rēx"), "ad"), P(v("cucurrī", "currō", "I ran"), ".")],
          translation: "When I <b>had slept</b>, I ran to the king.",
          options: forms(["dormīvissem", "dormīrem", "dormiam", "dormīvisse"]), answer: "dormīvissem",
          whyNot: {
            "dormīrem": "<i>Dormīrem</i> is “was sleeping”. Nobody runs asleep!",
            "dormiam": "<i>Dormiam</i> is the present. The main verb is past.",
            "dormīvisse": "<i>Dormīvisse</i> is “to have slept” and has no person."
          },
          clues: [
            { say: "“I” needs an ending of its own.", eliminates: "dormīvisse" },
            { say: "The main verb is past, so no present.", eliminates: "dormiam" }
          ],
          why: "First the sleep, then the run: the pluperfect subjunctive, <i>dormīvisse</i> with <b>-m</b>, after a past verb." },
        { id: "c31-final-13", type: "choice", shuffle: true,
          prompt: "Which of these forms of <i>ferō</i> is NOT irregular?",
          options: forms(["ferunt", "fert", "ferre", "fertur"]), answer: "ferunt",
          whyNot: {
            "fert": "<i>Agit</i> has a vowel before <b>-t</b>. <i>Fert</i> has lost it.",
            "ferre": "<i>Agere</i> has a vowel before <b>-re</b>. <i>Ferre</i> has lost it.",
            "fertur": "<i>Agitur</i> has a vowel before <b>-tur</b>. <i>Fertur</i> has lost it."
          },
          clues: [
            { say: "Compare <i>agit</i>.", eliminates: "fert" },
            { say: "Compare <i>agere</i>.", eliminates: "ferre" }
          ],
          why: "<i>Agunt, ferunt</i>: the same <b>-u-</b>. The vowel is lost before <b>r</b>, <b>s</b> and <b>t</b> alone." },
        { id: "c31-final-14", type: "choice", shuffle: true,
          prompt: "<i>Cum haec lēgeris, tum rīdēbis.</i> When will you (sg.) laugh?",
          options: meanings([["then", "when you (sg.) have read this"], ["cause", "since you (sg.) read this"], ["odds", "although you (sg.) read this"], ["none", "with these people"]]), answer: "then",
          whyNot: {
            cause: "“Since” would need a subjunctive, and <i>tum</i> points to a time.",
            odds: "“Although” would need <i>tamen</i>.",
            none: "“With these people” would be <i>cum hīs</i>."
          },
          clues: [
            { say: "<i>Haec</i> is no ablative.", eliminates: "none" },
            { say: "<i>Tum</i>, not <i>tamen</i>.", eliminates: "odds" }
          ],
          why: "<i>Lēgeris</i> is the future perfect here, an indicative: the exact time. The chapter is solved, Detective!" }
      ]
    }
  ];

  /* ------------------------------------------------------------------ export */
  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["31"] = {
    chapter: 31,
    grade: 9,
    title: "When, since, although: <i>cum</i>; <i>ferō</i>",
    bookTitle: "Cum Clauses; Ferō",
    method: [
      { title: "With or when?", text: "Cum with an ablative noun is “with”. Cum with a verb of its own is “when”, “since” or “although”." },
      { title: "Which mood?", text: "Indicative: the exact time. Subjunctive: the situation, the reason or, with tamen, “although”." },
      { title: "A form of ferō?", text: "No vowel before -s, -t, -tis, -re: fers, fert, fertis, ferre. The other stems are tul- and lāt-." }
    ],
    wordList: {
      intro: "Every Latin word of chapter 31, and every older word that the sentences and questions of these case files use, with its full dictionary entry.",
      groups: [
        { title: "Chapter 31: nouns", items: [
          { la: "as, assis", note: "m.", en: "an as (a small copper coin)" },
          { la: "auxilium, auxiliī", note: "n.", en: "aid, help" },
          { la: "digitus, digitī", note: "m.", en: "finger, toe" },
          { la: "elephantus, elephantī", note: "m.", en: "elephant" },
          { la: "exsilium, exsiliī", note: "n.", en: "exile, banishment" },
          { la: "invidia, invidiae", note: "f.", en: "envy, jealousy, hatred" },
          { la: "rūmor, rūmōris", note: "m.", en: "rumor, gossip" },
          { la: "vīnum, vīnī", note: "n.", en: "wine" }
        ] },
        { title: "Chapter 31: describing words (adjectives)", items: [
          { la: "mediocris, mediocre", en: "ordinary, moderate, mediocre" }
        ] },
        { title: "Chapter 31: other words", items: [
          { la: "cum", en: "(conj.+ subj.) when, since, although; (conj.+ indic.) when" },
          { la: "apud (prep.+ acc.)", en: "among, in the presence of, at the house of" },
          { la: "semel", en: "a single time, once, once and for all, simultaneously" },
          { la: "usque", en: "all the way, up (to), even (to), continuously, always" },
          { la: "sē cōnferre", en: "(idiom) go to; take/betake oneself" }
        ] },
        { title: "Chapter 31: verbs (principal parts)", items: [
          { la: "doleō, dolēre, doluī, dolitūrum", en: "to grieve, to suffer; to hurt, to give pain" },
          { la: "dormiō, dormīre, dormīvī, dormītum", en: "to sleep" },
          { la: "ferō, ferre, tulī, lātum", en: "to bear, to carry, to bring; to suffer, to endure, to tolerate; to say, to report" },
          { la: "adferō, adferre, attulī, allātum", en: "to bring to" },
          { la: "cōnferō, cōnferre, contulī, collātum", en: "to bring together, to compare; to confer, to bestow" },
          { la: "offerō, offerre, obtulī, oblātum", en: "to offer" },
          { la: "referō, referre, rettulī, relātum", en: "to carry back, to bring back; to repeat, to answer, to report" },
          { la: "invideō, invidēre, invīdī, invīsum", en: "to be envious; to (+ dat.) look at with envy, to envy, to be jealous of" },
          { la: "occidō, occidere, occidī, occāsum", en: "to fall down; to die; to set" }
        ] },
        { title: "Older nouns (first declension)", items: [
          { la: "aqua, aquae", note: "f.", en: "water" },
          { la: "causa, causae", note: "f.", en: "cause, reason; case, situation" },
          { la: "cūra, cūrae", note: "f.", en: "care, attention, caution, anxiety" },
          { la: "fēmina, fēminae", note: "f.", en: "woman" },
          { la: "fīlia, fīliae", note: "f.", en: "daughter" },
          { la: "glōria, glōriae", note: "f.", en: "fame, glory" },
          { la: "īnsidiae, īnsidiārum", note: "f.", en: "ambush, plot, treachery" },
          { la: "īra, īrae", note: "f.", en: "anger" },
          { la: "lūna, lūnae", note: "f.", en: "moon" },
          { la: "nauta, nautae", note: "m.", en: "sailor" },
          { la: "pecūnia, pecūniae", note: "f.", en: "money" },
          { la: "puella, puellae", note: "f.", en: "girl" },
          { la: "rosa, rosae", note: "f.", en: "rose" },
          { la: "turba, turbae", note: "f.", en: "uproar; disturbance; mob, crowd, multitude" },
          { la: "via, viae", note: "f.", en: "way, road, street" }
        ] },
        { title: "Older nouns (second declension)", items: [
          { la: "amīcus, amīcī (m.), and amīca, amīcae (f.)", en: "friend" },
          { la: "bellum, bellī", note: "n.", en: "war" },
          { la: "cōnsilium, cōnsiliī", note: "n.", en: "plan, purpose, counsel, advice, judgment, wisdom" },
          { la: "dōnum, dōnī", note: "n.", en: "gift, present" },
          { la: "imperium, imperiī", note: "n.", en: "power to command, supreme power, authority, command, control" },
          { la: "liber, librī", note: "m.", en: "book (not <i>līber</i>, “free”)" },
          { la: "magister, magistrī (m.); magistra, magistrae (f.)", en: "teacher" },
          { la: "oculus, oculī", note: "m.", en: "eye" },
          { la: "perīculum, perīculī", note: "n.", en: "danger, risk" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" },
          { la: "servus, servī", note: "m.", en: "slave (m.)" }
        ] },
        { title: "Older nouns (third declension)", items: [
          { la: "aetās, aetātis", note: "f.", en: "period of life, life, age, an age, time" },
          { la: "ars, artis", note: "f.", en: "art, skill, craft" },
          { la: "Cicerō, Cicerōnis", note: "m.", en: "Cicero, the Roman writer" },
          { la: "cōnsul, cōnsulis", note: "m.", en: "consul" },
          { la: "corpus, corporis", note: "n.", en: "body" },
          { la: "dux, ducis", note: "m.", en: "leader, guide; commander, general" },
          { la: "flūmen, flūminis", note: "n.", en: "river" },
          { la: "frāter, frātris", note: "m.", en: "brother" },
          { la: "fūr, fūris", note: "m./f.", en: "thief" },
          { la: "hostis, hostis", note: "m.", en: "an enemy" },
          { la: "laus, laudis", note: "f.", en: "praise, glory, fame" },
          { la: "māter, mātris", note: "f.", en: "mother" },
          { la: "nāvis, nāvis", note: "f.", en: "ship, boat" },
          { la: "nox, noctis", note: "f.", en: "night" },
          { la: "pater, patris", note: "m.", en: "father" },
          { la: "pāx, pācis", note: "f.", en: "peace" },
          { la: "rēx, rēgis", note: "m.", en: "king" },
          { la: "sōl, sōlis", note: "m.", en: "sun" },
          { la: "tempestās, tempestātis", note: "f.", en: "period of time, season; weather, storm" },
          { la: "tempus, temporis", note: "n.", en: "time; occasion, opportunity" },
          { la: "timor, timōris", note: "m.", en: "fear" },
          { la: "urbs, urbis", note: "f.", en: "city" }
        ] },
        { title: "Older nouns (fourth declension)", items: [
          { la: "manus, manūs", note: "f.", en: "hand; handwriting; band" },
          { la: "metus, metūs", note: "m.", en: "fear, dread, anxiety" }
        ] },
        { title: "Older nouns (not declined)", items: [
          { la: "nihil", note: "n.", en: "nothing" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "beātus, beāta, beātum", en: "happy, fortunate, blessed" },
          { la: "bonus, bona, bonum", en: "good, kind" },
          { la: "līber, lībera, līberum", en: "free" },
          { la: "longus, longa, longum", en: "long" },
          { la: "magnus, magna, magnum", en: "large, great; important" },
          { la: "malus, mala, malum", en: "bad, wicked, evil" },
          { la: "medius, media, medium", en: "middle (of)" },
          { la: "meus, mea, meum", en: "my" },
          { la: "multus, multa, multum", en: "much, many (<i>multa</i>: many things, much)" },
          { la: "novus, nova, novum", en: "new; strange" },
          { la: "omnis, omne", en: "every, all" },
          { la: "paucī, paucae, pauca", en: "(usually pl.) few, a few" },
          { la: "quot", en: "how many, as many as" },
          { la: "Rōmānus, Rōmāna, Rōmānum", en: "Roman" },
          { la: "sapiēns, (gen.) sapientis", en: "(as adj.) wise, judicious; (as noun) a wise man/woman, philosopher" },
          { la: "senex, senis", note: "m.", en: "old, aged; old man" },
          { la: "tantus, tanta, tantum", en: "so large, so great, of such a size" },
          { la: "trīstis, trīste", en: "sad, sorrowful; joyless, grim, severe" }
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
          { la: "āmittō, āmittere, āmīsī, āmissum", en: "to send away; to lose, to let go" },
          { la: "amō, amāre, amāvī, amātum", en: "to love, to like" },
          { la: "audiō, audīre, audīvī, audītum", en: "to hear, to listen to" },
          { la: "cēnō, cēnāre, cēnāvī, cēnātum", en: "to dine" },
          { la: "currō, currere, cucurrī, cursum", en: "to run, to rush, to move quickly" },
          { la: "dēbeō, dēbēre, dēbuī, dēbitum", en: "to owe; ought, must, should" },
          { la: "dēleō, dēlēre, dēlēvī, dēlētum", en: "to destroy, to wipe out, to erase" },
          { la: "dīcō, dīcere, dīxī, dictum", en: "to say, to tell, to speak; to name, to call" },
          { la: "discēdō, discēdere, discessī, discessum", en: "to go away, to depart" },
          { la: "dō, dare, dedī, datum", en: "to give, to offer" },
          { la: "doceō, docēre, docuī, doctum", en: "to teach" },
          { la: "dubitō, dubitāre, dubitāvī, dubitātum", en: "to doubt, to hesitate" },
          { la: "dūcō, dūcere, dūxī, ductum", en: "to lead; to consider, to regard; to prolong" },
          { la: "faciō, facere, fēcī, factum", en: "to make, to do, to accomplish" },
          { la: "fugiō, fugere, fūgī, fugitūrum", en: "to flee, to hurry away; to escape, to go into exile; to avoid, to shun" },
          { la: "gaudeō, gaudēre, gāvīsus sum", en: "to be glad, to rejoice" },
          { la: "habeō, habēre, habuī, habitum", en: "to have, to hold, to possess; to consider, to regard" },
          { la: "iuvō, iuvāre, iūvī, iūtum", en: "to help, to aid; to please" },
          { la: "labōrō, labōrāre, labōrāvī, labōrātum", en: "to labor, to work; to be in distress" },
          { la: "laudō, laudāre, laudāvī, laudātum", en: "to praise" },
          { la: "legō, legere, lēgī, lēctum", en: "to pick out, to choose, to read" },
          { la: "mittō, mittere, mīsī, missum", en: "to send, to let go" },
          { la: "nāvigō, nāvigāre, nāvigāvī, nāvigātum", en: "to sail, to navigate" },
          { la: "negō, negāre, negāvī, negātum", en: "to deny, to say that … not" },
          { la: "nesciō, nescīre, nescīvī, nescītum", en: "not to know, to be ignorant" },
          { la: "ōdī, ōdisse, ōsūrum (defective verb)", en: "hate" },
          { la: "pōnō, pōnere, posuī, positum", en: "to put, to place, to set" },
          { la: "possum, posse, potuī", en: "to be able, can, could, to have power" },
          { la: "regō, regere, rēxī, rēctum", en: "to rule, to guide, to direct" },
          { la: "rīdeō, rīdēre, rīsī, rīsum", en: "to laugh, to laugh at" },
          { la: "rogō, rogāre, rogāvī, rogātum", en: "to ask" },
          { la: "sciō, scīre, scīvī, scītum", en: "to know" },
          { la: "stō, stāre, stetī, statum", en: "to stand, to stand still; to stand firm (first conjugation, but the third part is <i>stetī</i>)" },
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist" },
          { la: "surgō, surgere, surrēxī, surrēctum", en: "to get up, to arise" },
          { la: "taceō, tacēre, tacuī, tacitum", en: "to be silent, to leave unmentioned" },
          { la: "teneō, tenēre, tenuī, tentum", en: "to hold, to keep, to possess, to restrain" },
          { la: "timeō, timēre, timuī", en: "to fear, to be afraid (of)" },
          { la: "veniō, venīre, vēnī, ventum", en: "to come, to arrive" },
          { la: "videō, vidēre, vīdī, vīsum", en: "to see; to observe, to understand" },
          { la: "vincō, vincere, vīcī, victum", en: "to conquer, to overcome" },
          { la: "vocō, vocāre, vocāvī, vocātum", en: "to call, to summon" }
        ] },
        { title: "Older little words", items: [
          { la: "ā / ab (+abl.)", en: "from, away from; by (<i>ab</i> before a vowel or h)" },
          { la: "ad", note: "preposition (takes the accusative)", en: "to, up to, near to" },
          { la: "cūr", en: "why" },
          { la: "dum", en: "while, as long as, at the same time that; (+ subjunctive) until" },
          { la: "enim", en: "for, in fact, truly (never the first word: it stands second)" },
          { la: "et", en: "and; even" },
          { la: "ex (or) ē", note: "preposition (takes the ablative)", en: "out of, from, from within; by reason of, on account of" },
          { la: "fūrtim", en: "stealthily, secretly" },
          { la: "hīc", en: "here" },
          { la: "ibi", en: "there" },
          { la: "igitur", en: "therefore, consequently" },
          { la: "in", note: "preposition (+ abl.)", en: "in, on" },
          { la: "in", note: "preposition (+ acc.)", en: "into, toward; against" },
          { la: "itaque", en: "and so, therefore" },
          { la: "nē", en: "not, in order that... not, that... not, in order not to" },
          { la: "nōn", en: "not" },
          { la: "numquam", en: "never" },
          { la: "per (+acc.)", en: "through; (with a reflexive pronoun) by: <i>per sē</i>, by himself (it takes the accusative)" },
          { la: "post (+acc.)", en: "after, behind" },
          { la: "quam", en: "(conj. after comparatives) than; (adv. before superlatives) as… as possible" },
          { la: "quandō", en: "when" },
          { la: "quoniam", en: "since, inasmuch as" },
          { la: "quoque", en: "also, too" },
          { la: "saepe", en: "often" },
          { la: "semper", en: "always" },
          { la: "sine", note: "preposition (takes the ablative)", en: "without" },
          { la: "tam", en: "so, to such a degree" },
          { la: "tamen", en: "nevertheless, still" },
          { la: "tum", en: "then, at that time" },
          { la: "ubi", en: "where, when" },
          { la: "ut (+ subj.)", en: "in order that, so that, that, in order to, so as to, to" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
