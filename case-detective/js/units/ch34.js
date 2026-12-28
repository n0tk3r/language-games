/*
 * Case Detective: chapter 34 of Wheelock's Latin (7th edition), the seventh chapter of 9th grade (Latin III).  (2.37)
 * Deponent verbs; the ablative with special deponents.
 *
 * Thirteen case files, fourteen questions each:
 *     c34-form       1  what a deponent is: passive forms, active meanings; the three parts of its entry
 *     c34-now        2  the present: six persons, five conjugations (hortor, fateor, sequor, mōlior, patior)
 *     c34-later      3  the imperfect and the future: sequēbātur, hortābitur; sequeris beside sequēris
 *     c34-done       4  the perfect system: hortāta est, “she encouraged”; the participle agrees with the subject
 *     c34-orders     5  the imperative: sequere! (it looks like an active infinitive), sequiminī!; nōlī sequī
 *     c34-infs       6  the three infinitives: sequī, secūtus esse, secūtūrus esse; indirect statement
 *     c34-ptcs       7  the four participles: hortātus, “having encouraged”; the gerundive alone is passive
 *     c34-subj       8  the subjunctives: four tenses in the clauses of chapters 28 to 33
 *     c34-semi       9  the semi-deponents: audeō, ausus sum; gaudeō, gāvīsus sum
 *     c34-which     10  a deponent or a real passive?
 *     c34-able      11  the ablative with ūtor, fruor, fungor, potior, vēscor
 *     c34-words     12  the chapter's words
 *     c34-final     13  everything together
 *
 * Deponents, by the book. A deponent has the passive's forms and an active meaning (hortātur: "encourages", never "is
 * encouraged") and three principal parts (hortor, hortārī, hortātus sum). It is conjugated as the passive of its
 * conjugation in every tense of the indicative and the subjunctive. New is the imperative alone: hortāre, fatēre,
 * sequere, mōlīre, patere (spelled as an active infinitive would be; also the other spelling of hortāris, sequeris …)
 * and hortāminī … (spelled as the indicative). Four forms do not follow the rule of passive forms with active meanings:
 * the present participle (hortāns), the future participle (hortātūrus) and the future infinitive (hortātūrus esse) have
 * active forms and active meanings; the gerundive (hortandus, "to be encouraged") has a passive form and a passive
 * meaning. The perfect participle is active: hortātus, "having encouraged". Semi-deponents: active in the present
 * system, deponent in the perfect system (audeō, audēre, ausus sum; gaudeō, gaudēre, gāvīsus sum). Ūtor, fruor, fungor,
 * potior and vēscor take an ablative (an old ablative of means).
 *
 * Never here: soleō (37) and fīdō (no word of the book); potior with a genitive; the ending -re for -ris beside a
 * question (named once, in file 5); eō (37), fīō (36); the compounds of sequor and ūtor; videor "seem" as a deponent.
 * Morior is said of a rose, a flame of hope, a rumor, never of a person; mortuus is chapter 28's "dead".
 *
 * The cards: the kinds of verb (VK: active, deponent, passive, semi-deponent); a form card (Latin); cards in plain words
 * with keys of their own. A highlighted verb whose English is asked carries its dictionary meaning.
 * Tags: "deponent" (an indicative of a deponent, the perfect system of a semi-deponent), "deponent subjunctive",
 * "imperative", "infinitive", "passive", "perfect passive", "passive subjunctive", "subjunctive", "subject" (the
 * subject of a real passive verb), "describes X", "after X", "goes with ūtor". Words carry case keys; no new job.
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* lemma (the headword of the vocabulary file) -> a short meaning; it never gives the job away. The older words
     say what the units of chapters 9 to 27 say. */
  var LEX = {
    "anima": "air, breath; soul, spirit", "remissiō": "release, relaxation", "vōx": "voice, word",
    "adversus": "opposite, adverse", "tālis": "such, of such a sort",
    "culpa": "fault, blame", "mora": "delay", "morbus": "disease, sickness", "vitium": "fault, vice",
    "ōtium": "leisure, peace", "frūctus": "fruit, profit", "fortūna": "fortune, luck", "nātūra": "nature",
    "ratiō": "reason, judgment", "cōpiae": "supplies, troops", "scrīptor": "writer, author",
    "initium": "beginning", "ops": "help, aid", "opēs": "power, resources, wealth", "philosophus": "philosopher",
    "philosopha": "philosopher", "plēbs": "the common people", "sāl": "salt, wit", "speculum": "mirror",
    "candidus": "shining, white", "merus": "pure, undiluted", "suāvis": "sweet",
    "custōdia": "protection, custody", "custōdiae": "guards", "exercitus": "army", "paupertās": "poverty",
    "dīves": "rich, wealthy", "pār": "equal, like", "pauper": "of small means, poor",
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
  /* (2.35) an adverb: a little word under the headword of its adjective, with the English of this form */
  function ADV(form, lemma, gloss) { return x(form, lemma, gloss); }
  /** (2.35) quam before a superlative (“as … as possible”) and after a comparative (“than”) */
  function QUAMSUP(form) { return x(form || "quam", "quam", "as … as possible"); }
  function QUAMTHAN(form) { return x(form || "quam", "quam", "than"); }
  /** (2.35) the highlighted quam of a question on its four words carries all four */
  function QUAMQ(form) { return x(form || "quam", "quam", "than; as … as possible; how; whom, which"); }
  /** (2.35) the second thing compared, after quam: it stands in the case of the first */
  function AQ(word) { word.tag = "after quam"; return word; }
  /** (2.35) dummodo, and its nē */
  function DUMMODO(form) { return x(form || "dummodo", "dummodo", "provided that, so long as"); }
  function NED(form) { return x(form || "nē", "nē", "not"); }
  /** (2.35) nōlī and nōlīte before an infinitive: “don't” */
  function NOLI(form) { return v(form || "Nōlī", "nōlō", "don’t!", { tag: "imperative" }); }
  /** (2.35) esse beside a participle (ventūrum esse): the two words make one infinitive */
  function ESSE() { return v("esse", "sum", "to be", { tag: "infinitive" }); }
  /** (2.36) sī and nisi, heu */
  function SI(form) { return x(form || "Sī", "sī", "if"); }
  function NISI(form) { return x(form || "Nisi", "nisi", "if … not, unless"); }
  /** (2.36) a highlighted nisi carries all its meanings */
  function NISIQ(form) { return x(form || "Nisi", "nisi", "if … not, unless; except"); }
  /** (2.36) “except”, after a “no one” or a “nothing” */
  function EXCEPT(form) { return x(form || "nisi", "nisi", "except"); }
  function HEU(form) { return x(form || "Heu", "heu", "ah!, alas!"); }
  function SUBITO(form) { return x(form || "subitō", "subitō", "suddenly"); }
  /** (2.36) the indefinite quis and quid after sī, nisi and nē */
  function ANYONE(form, role) { return pr(form || "quis", role || "nom", "quis", "anyone"); }
  function ANYTHING(form, role) { return pr(form || "quid", role || "acc", "quis", "anything"); }
  /** (2.37) a deponent verb: its form passive, its meaning active; in the subjunctive dsv */
  function dv(form, lemma, gloss) { return v(form, lemma, gloss, { tag: "deponent" }); }
  function dsv(form, lemma, gloss) { return v(form, lemma, gloss, { tag: "deponent subjunctive" }); }
  /** (2.37) a participle; its tag names the noun it describes (chapters 23 and 24); nd: -ndus beside a form of sum */
  function pc(form, role, lemma, gloss, noun) { return { w: form, r: role, lemma: lemma, g: gloss, tag: "describes " + noun }; }
  function nd(form, lemma, gloss, noun) { return pc(form, "nom", lemma, gloss, noun); }
  /** (2.37) the ablative that ūtor and its four companions take */
  function GOES(word, verb) { word.tag = "goes with " + verb; return word; }
  function VAE(form) { return x(form || "Vae", "vae", "alas, woe to"); }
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
  /* (2.35) what kind of word it is in its sentence */
  var WORDKIND = {
    adj: { label: "Adjective", sub: "it describes a noun" },
    adv: { label: "Adverb", sub: "it goes with the verb: how?" },
    nam: { label: "Noun", sub: "it names a person or thing" },
    act: { label: "Verb", sub: "it says what happens" }
  };
  function wordkinds() { return pick(WORDKIND, ["adj", "adv", "nam", "act"]); }
  /* (2.35) the four words quam, as in chapter 26 */
  var QUAMS = {
    than: { label: "than", sub: "after a comparative" },
    poss: { label: "as … as possible", sub: "before a superlative" },
    how: { label: "how", sub: "an adverb: how brave!" },
    rel: { label: "whom, which", sub: "a form of quī" }
  };
  function quams() { return pick(QUAMS, ["than", "poss", "how", "rel"]); }
  /* (2.35) the uses of a subjunctive in a clause, with the proviso */
  USE.prov = { label: "Proviso", sub: "one condition: so long as" };
  function uses32() { return pick(USE, ["prov", "purp", "res", "iq"]); }
  /* (2.36) the six kinds of condition, with the English sign of each, and the mixed one */
  var IFS = {
    sfn: { label: "Simple fact, present", sub: "if … does, … is" },
    sft: { label: "Simple fact, past", sub: "if … did, … was" },
    fmv: { label: "Future more vivid", sub: "if … does, … will" },
    flv: { label: "Future less vivid", sub: "if … should, … would" },
    cfn: { label: "Contrary to fact, present", sub: "if … were, … would" },
    cft: { label: "Contrary to fact, past", sub: "if … had, … would have" },
    mix: { label: "Mixed", sub: "if … had, … would now" }
  };
  function ifs(keys) { return pick(IFS, keys); }
  /* (2.37) the kinds of verb, by form and meaning */
  var VK = {
    act: { label: "Active verb", sub: "active form, active meaning" },
    dep: { label: "Deponent", sub: "passive form, active meaning" },
    pas: { label: "Real passive", sub: "passive in form and meaning" },
    smi: { label: "Semi-deponent", sub: "half active, half deponent" }
  };
  function verbkinds() { return pick(VK, ["act", "dep", "pas", "smi"]); }
  /* (2.37) the tenses of the indicative, the perfect system with them */
  function tenses(keys) { return pick(TM, keys); }
  /* the cases */
  var CASES = { nom: "Nominative", gen: "Genitive", dat: "Dative", acc: "Accusative", abl: "Ablative" };
  function cases(keys) { return keys.map(function (k) { return { k: k, label: CASES[k] }; }); }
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
  /** a form of a verb by its English */
  function SAYSEN(verb, en) { return "Which form of <i>" + verb + "</i> says “" + en + "”?"; }

  /* (2.37) chapter 34's prompts */
  var KIND_PROMPT = "What kind of verb is highlighted?";
  var WORDEN_PROMPT = "Which English fits the highlighted word?";
  /** the third part of a deponent's entry */
  function THIRD(two) { return "<i>" + two + "</i>: what is the third part?"; }
  /** the imperative of a deponent, to one person and to many */
  function ORDER1(entry, en) { return "<i>" + entry + "</i>: how do you tell one person “" + en + "”?"; }
  function ORDERM(entry, en) { return "<i>" + entry + "</i>: how do you tell many people “" + en + "”?"; }
  /** half a condition or a phrase in English */
  function HALF(la) { return "How does English say <i>" + la + "</i>?"; }
  /** esse beside a participle, and an infinitive's time, counted from the main verb (js/units/ch25.js) */
  function ESSE() { return inf("esse", "sum", "to be"); }
  function TIMEOF(phrase) { return "When does <i>" + phrase + "</i> happen, counted from the main verb?"; }
  var TIME = { same: "Same time as the main verb", before: "Before the main verb", after: "After the main verb", none: "It names no time" };
  function times() { return ["same", "before", "after", "none"].map(function (k) { return { k: k, label: TIME[k] }; }); }
  var CUM_PROMPT = "What does <i>cum</i> mean in this sentence?";
  var QUAM_PROMPT = "What does <i>quam</i> mean in this sentence?";
  /** what a highlighted word does in its sentence: an adverb or an adjective */
  var DOES_PROMPT = "What does the highlighted word do here?";
  /** a form turned into another form of the same person */
  function TURN(form, name, want) { return "<i>" + form + "</i> is " + name + ". Which is the " + want + "?"; }

  /* ------------------------------------------------------------------ files */
  var FILES = [
    /* ============================ FILE 1 ============================ */
    {
      id: "c34-form", n: 1, title: "It Only Looks Passive", notebook: "c34-voices",
      blurb: "Passive endings, active meanings: hortor and its kind.",
      briefing: [
        { mood: "wave",
          say: "<i>Puer laudātur</i>: “The boy is praised.” <i>Puer hortātur</i>: “The boy encourages.” One ending, two meanings. How so?" },
        { mood: "point",
          say: "<i>Hortor</i> is a <b>deponent</b>. It wears the endings of the passive, but its meaning is active. It is never “I am encouraged”." },
        { mood: "think", point: "notebook",
          say: "The Notebook sets the three side by side: “praises”, “is praised”, “encourages”. Look at the endings, then at the English." },
        { mood: "search", show: "recap",
          say: "The entry gives a deponent away: <i>hortor, hortārī, hortātus sum</i>. Three parts, and the first ends in <b>-or</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "laudat: praises; laudātur: is praised" },
          { k: "verb", text: "hortātur: encourages, and nothing else" },
          { k: "verb", text: "the entry: hortor, hortārī, hortātus sum" },
          { k: "verb", text: "its object is accusative, as after laudat" }
        ]
      },
      questions: [
        { id: "c34-form-1", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Magistra", "nom", "magister"), n("puerōs", "acc", "puer"), T(P(vq("hortātur", "hortor", "encourage, urge", "deponent"), "."))],
          translation: "The teacher <b>encourages</b> the boys.",
          options: meanings([["gives", "encourages"], ["gets", "is encouraged"], ["then", "encouraged"], ["later", "will encourage"]]), answer: "gives",
          whyNot: {
            "gets": "Only the form is passive. The meaning of <i>hortor</i> is active.",
            "then": "“Encouraged” is the perfect: <i>hortāta est</i>.",
            "later": "“Will encourage” is the future: <i>hortābitur</i>."
          },
          clues: [
            { say: "<i>Puerōs</i> is accusative: the teacher does something to the boys.", eliminates: "gets" },
            { say: "No <i>est</i> stands beside the verb.", eliminates: "then" }
          ],
          why: "<i>Hortātur</i> has the ending of a passive, <b>-tur</b>, and an active meaning. That is what makes it a deponent." },
        { id: "c34-form-2", type: "choice", shuffle: true,
          prompt: "What makes a verb a deponent?",
          options: meanings([["mask", "passive form, active meaning"], ["flip", "active form, passive meaning"], ["bare", "no ending for the person"], ["twin", "two meanings in one form"]]), answer: "mask",
          whyNot: {
            "flip": "It is the other way around: the form is passive, the meaning active.",
            "bare": "It has an ending for each person: <i>hortor, hortāris, hortātur</i> …",
            "twin": "<i>Hortātur</i> has one meaning only: “encourages”."
          },
          clues: [
            { say: "<i>Hortātur</i> ends like <i>laudātur</i>. Which voice is that ending?", eliminates: "flip" },
            { say: "<i>Hortor</i> is “I encourage”. The ending does say who.", eliminates: "bare" }
          ],
          why: "A deponent looks like <i>laudātur</i> and means something you do. English has no such verbs, so watch for them." },
        { id: "c34-form-3", type: "choice", shuffle: true,
          prompt: "Which of these entries belongs to a deponent?",
          options: forms(["sequor, sequī, secūtus sum", "dūcō, dūcere, dūxī, ductum", "agō, agere, ēgī, āctum", "videō, vidēre, vīdī, vīsum"]), answer: "sequor, sequī, secūtus sum",
          whyNot: {
            "dūcō, dūcere, dūxī, ductum": "<i>Dūcō</i> ends in <b>-ō</b> and has four parts: “I lead”, an active verb.",
            "agō, agere, ēgī, āctum": "<i>Agō</i> is active: four parts, the third in <b>-ī</b>.",
            "videō, vidēre, vīdī, vīsum": "<i>Videō</i> is active: “I see”. It has four parts."
          },
          clues: [
            { say: "Count the parts. A deponent has only three.", eliminates: "agō, agere, ēgī, āctum" },
            { say: "Its first part never ends in <b>-ō</b>.", eliminates: "dūcō, dūcere, dūxī, ductum" }
          ],
          why: "<i>Sequor</i>, “I follow”, <i>sequī</i>, “to follow”, <i>secūtus sum</i>, “I followed”: passive in form from the first part to the last." },
        { id: "c34-form-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailors <u>follow</u> the star.”" + GAP_PROMPT,
          words: [n("Nautae", "nom", "nauta"), n("stēllam", "acc", "stēlla"), T(P(dv("sequuntur", "sequor", "follow"), "."))],
          translation: "The sailors <b>follow</b> the star.",
          options: forms(["sequuntur", "sequitur", "sequentur", "sequī"]), answer: "sequuntur",
          whyNot: {
            "sequitur": "<i>Sequitur</i> is “follows”: one sailor, not many.",
            "sequentur": "<i>Sequentur</i>, with its <b>-e-</b>, is the future: “they will follow”.",
            "sequī": "<i>Sequī</i> is the infinitive: “to follow”."
          },
          clues: [
            { say: "The sailors are many. The ending has to be <b>-ntur</b>.", eliminates: "sequitur" },
            { say: "The gap needs a verb with a person, not “to …”.", eliminates: "sequī" }
          ],
          why: "<i>Nautae</i> is plural: <b>-ntur</b>. It is the ending of <i>dūcuntur</i>, “they are led”, but here the sailors act." },
        { id: "c34-form-5", type: "choice", shuffle: true,
          prompt: "How many principal parts has <i>hortor</i>?",
          options: meanings([["trio", "three"], ["duet", "two"], ["quartet", "four"], ["quintet", "five"]]), answer: "trio",
          whyNot: {
            "duet": "There is one more: <i>hortātus sum</i>, “I encouraged”.",
            "quartet": "Four is for an active verb: <i>laudō, laudāre, laudāvī, laudātum</i>.",
            "quintet": "No verb has so many."
          },
          clues: [
            { say: "An active verb such as <i>laudō</i> has one part more.", eliminates: "quartet" },
            { say: "“I encourage”, “to encourage”, and then the past.", eliminates: "duet" }
          ],
          why: "<i>Hortor, hortārī, hortātus sum</i>. The participle stands inside the last part, so no fourth is needed." },
        { id: "c34-form-6", type: "choice", shuffle: true,
          prompt: SAYS("Fēmina loquitur"),
          options: meanings([["speaks", "The woman speaks."], ["heard", "The woman is spoken to."], ["past", "The woman spoke."], ["group", "The women speak."]]), answer: "speaks",
          whyNot: {
            "heard": "That reads the ending as a passive. <i>Loquor</i> is a deponent: “I speak”.",
            "past": "“She spoke” is <i>locūta est</i>.",
            "group": "“The women speak” is <i>fēminae loquuntur</i>."
          },
          clues: [
            { say: "<i>Loquor</i> is in your list with <i>sequor</i> and <i>hortor</i>.", eliminates: "heard" },
            { say: "<i>Fēmina</i> is one woman.", eliminates: "group" }
          ],
          why: "Think of “eloquent” and “loquacious”: people who speak well, and people who speak a lot. <i>Loquitur</i>: “speaks”." },
        { id: "c34-form-7", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [S(n("Nauta", "nom", "nauta")), AB("ā"), AFTER(n("rēgīnā", "abl", "rēgīna"), "ā"), T(P(vq("laudātur", "laudō", "praise", "passive"), "."))],
          translation: "The sailor <b>is praised</b> by the queen.",
          options: meanings([["gets", "is praised"], ["gives", "praises"], ["then", "was praised"], ["later", "will be praised"]]), answer: "gets",
          whyNot: {
            "gives": "“Praises” is <i>laudat</i>. This verb has an active of its own.",
            "then": "“Was praised” is <i>laudātus est</i>.",
            "later": "“Will be praised” is <i>laudābitur</i>."
          },
          clues: [
            { say: "<i>Laudō, laudāre</i>: the entry of an ordinary verb, no deponent.", eliminates: "gives" },
            { say: "Before <b>-tur</b> stands only <b>-ā-</b>: no <b>-bi-</b> of the future.", eliminates: "later" }
          ],
          why: "<i>Laudō</i> is no deponent, so its <b>-tur</b> is a real passive. <i>Ā rēgīnā</i> names the one who does it." },
        { id: "c34-form-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl follows <u>her sister</u>.”" + GAP_PROMPT,
          words: [n("Puella", "nom", "puella"), T(n("sorōrem", "acc", "soror")), P(dv("sequitur", "sequor", "follows"), ".")],
          translation: "The girl follows <b>her sister</b>.",
          options: forms(["sorōrem", "soror", "sorōrī", "sorōre"]), answer: "sorōrem",
          whyNot: {
            "soror": "<i>Soror</i> is nominative. The one who follows is the girl.",
            "sorōrī": "<i>Sorōrī</i> is dative: “to her sister”.",
            "sorōre": "<i>Sorōre</i> is ablative: “by” or “with”, after a preposition."
          },
          clues: [
            { say: "The sister does not do the following.", eliminates: "soror" },
            { say: "“Follows whom?” asks for a direct object.", eliminates: "sorōrī" }
          ],
          why: "The meaning of <i>sequitur</i> is active, so it can take a direct object, in the accusative: <i>sorōrem</i>." },
        { id: "c34-form-9", type: "choice", shuffle: true,
          prompt: "Three of these are real passives. Which is the deponent?",
          options: forms(["sequitur", "dūcitur", "vocātur", "mittitur"]), answer: "sequitur",
          whyNot: {
            "dūcitur": "<i>Dūcitur</i> is “is led”, the passive of <i>dūcit</i>.",
            "vocātur": "<i>Vocātur</i> is “is called”, the passive of <i>vocat</i>.",
            "mittitur": "<i>Mittitur</i> is “is sent”, the passive of <i>mittit</i>."
          },
          clues: [
            { say: "There is <i>vocō</i>, “I call”. So one card has an active twin.", eliminates: "vocātur" },
            { say: "“Is led” is the passive of “leads”.", eliminates: "dūcitur" }
          ],
          why: "The endings are all alike. Only the entry tells: <i>sequor</i>, “I follow”, but <i>dūcō, vocō, mittō</i>." },
        { id: "c34-form-10", type: "choice", shuffle: true,
          prompt: LATIN("We encourage the soldiers."),
          options: forms(["Mīlitēs hortāmur", "Mīlitēs hortantur", "Mīlitēs hortāminī", "Mīlitēs hortābimur"]), answer: "Mīlitēs hortāmur",
          whyNot: {
            "Mīlitēs hortantur": "<b>-ntur</b> is “they”, or the soldiers themselves.",
            "Mīlitēs hortāminī": "<b>-minī</b> is “you (pl.)”.",
            "Mīlitēs hortābimur": "<b>-bi-</b> makes it the future: “we will encourage”."
          },
          clues: [
            { say: "“We” has an <b>m</b> in it, and no <b>n</b>.", eliminates: "Mīlitēs hortantur" },
            { say: "It happens now, not tomorrow.", eliminates: "Mīlitēs hortābimur" }
          ],
          why: "The passive’s “we” is <b>-mur</b>. On a deponent it does something: <i>hortāmur</i>, “we encourage”." },
        { id: "c34-form-11", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Discipula", "nom", "discipulus"), n("culpam", "acc", "culpa"), T(P(vq("fatētur", "fateor", "confess, admit", "deponent"), "."))],
          translation: "The student <b>admits</b> her fault.",
          options: meanings([["gives", "admits"], ["gets", "is admitted"], ["then", "admitted"], ["group", "admit"]]), answer: "gives",
          whyNot: {
            "gets": "A deponent has no passive meaning. The student does it.",
            "then": "“Admitted” is the perfect: <i>fassa est</i>.",
            "group": "“They admit” is <i>fatentur</i>."
          },
          clues: [
            { say: "<i>Culpam</i> is a direct object. A real passive has none.", eliminates: "gets" },
            { say: "<i>Discipula</i> is one student.", eliminates: "group" }
          ],
          why: "<i>Fateor, fatērī</i>, “confess, admit”: a deponent of the second conjugation. <i>Fatētur</i> is “admits”." },
        { id: "c34-form-12", type: "choice", shuffle: true,
          prompt: "<i>Hortor, hortārī, hortātus sum</i>: which form says “to encourage”?",
          options: forms(["hortārī", "hortor", "hortātus sum", "hortātur"]), answer: "hortārī",
          whyNot: {
            "hortor": "<i>Hortor</i> is “I encourage”.",
            "hortātus sum": "<i>Hortātus sum</i> is “I encouraged”.",
            "hortātur": "<i>Hortātur</i> is “encourages”: a third person."
          },
          clues: [
            { say: "“To …” has no person, and no <i>sum</i>.", eliminates: "hortātus sum" },
            { say: "It is the second part of the entry.", eliminates: "hortor" }
          ],
          why: "<i>Laudārī</i> is “to be praised”, but <i>hortārī</i> is “to encourage”. The infinitive of a deponent is active in meaning too." },
        { id: "c34-form-13", type: "choice", shuffle: true,
          prompt: "<i>Cōnor, cōnārī, cōnātus sum</i>: what does the first part say?",
          options: meanings([["mine", "I try"], ["gets", "I am tried"], ["to", "to try"], ["then", "I tried"]]), answer: "mine",
          whyNot: {
            "gets": "That would be a passive. The entry shows a deponent: three parts.",
            "to": "“To try” is the second part, <i>cōnārī</i>.",
            "then": "“I tried” is the third part, <i>cōnātus sum</i>."
          },
          clues: [
            { say: "<b>-or</b> is the ending of “I”.", eliminates: "to" },
            { say: "The past has <i>sum</i> beside it.", eliminates: "then" }
          ],
          why: "<i>Cōnor</i>: “I try, I attempt”. The first part of an entry is always “I”, now." },
        { id: "c34-form-14", type: "choice", shuffle: true,
          prompt: LATIN("The sister encourages her brother."),
          options: forms(["Soror frātrem hortātur", "Sorōrem frāter hortātur", "Soror ā frātre laudātur", "Soror frātrem hortābātur"]), answer: "Soror frātrem hortātur",
          whyNot: {
            "Sorōrem frāter hortātur": "Here the brother, <i>frāter</i>, does it, and the sister is the object.",
            "Soror ā frātre laudātur": "“The sister is praised by her brother”: another verb, and a real passive.",
            "Soror frātrem hortābātur": "<b>-bā-</b> is the imperfect: “was encouraging”."
          },
          clues: [
            { say: "The sister does it, so she is nominative.", eliminates: "Sorōrem frāter hortātur" },
            { say: "“By” is not in the sentence.", eliminates: "Soror ā frātre laudātur" }
          ],
          why: "<i>Soror</i> does it, <i>frātrem</i> is the object. The sentence is built like <i>soror frātrem laudat</i>." }
      ]
    },
    /* ============================ FILE 2 ============================ */
    {
      id: "c34-now", n: 2, title: "Who Follows? Six Endings", notebook: "c34-present-1",
      blurb: "The present of hortor, fateor, sequor, mōlior and patior.",
      briefing: [
        { mood: "wave",
          say: "Six endings, old friends from the passive: <b>-or</b>, <b>-ris</b>, <b>-tur</b>, <b>-mur</b>, <b>-minī</b>, <b>-ntur</b>. On a deponent each of them does something!" },
        { mood: "point", point: "notebook",
          say: "Before them stands the vowel of the conjugation: <i>hortātur</i>, <i>fatētur</i>, <i>mōlītur</i>. The Notebook has every person." },
        { mood: "think",
          say: "Watch “you (sg.)” in the third conjugation. It is <i>sequitur</i>, but <i>sequeris</i>: a short <b>-e-</b> before the <b>r</b>. So <i>pateris</i> too." },
        { mood: "search", show: "recap",
          say: "Find the ending first: who is it? Then say the verb in plain English: “follows”, “admits”, “builds”." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "-or: I; -ris: you (sg.); -tur: he / she / it" },
          { k: "verb", text: "-mur: we; -minī: you (pl.); -ntur: they" },
          { k: "verb", text: "sequeris, pateris: a short -e- before -ris" },
          { k: "verb", text: "patiuntur, mōliuntur: they, with -iu-" }
        ]
      },
      questions: [
        { id: "c34-now-1", type: "choice", shuffle: true, gap: true,
          prompt: "“You (sg.) <u>follow</u> the leader.”" + GAP_PROMPT,
          words: [n("Ducem", "acc", "dux"), T(P(dv("sequeris", "sequor", "you (sg.) follow"), "."))],
          translation: "You (sg.) <b>follow</b> the leader.",
          options: forms(["sequeris", "sequitur", "sequiminī", "sequimur"]), answer: "sequeris",
          whyNot: {
            "sequitur": "<b>-tur</b> is “he / she / it”: <i>sequitur</i>, “follows”.",
            "sequiminī": "<b>-minī</b> is “you” of many: “you (pl.) follow”.",
            "sequimur": "<b>-mur</b> is “we”."
          },
          clues: [
            { say: "“You (sg.)” is one person, not many.", eliminates: "sequiminī" },
            { say: "The leader is the object here. Who does it is only in the ending.", eliminates: "sequitur" }
          ],
          why: "<b>-ris</b> is “you (sg.)”. Before its <b>r</b> the short <b>-i-</b> of <i>sequitur</i> turns to <b>-e-</b>: <i>sequeris</i>." },
        { id: "c34-now-2", type: "choice", shuffle: true, prompt: WHOIS("fatēmur"),
          options: persons(["1p", "2p", "3p", "1s"]), answer: "1p",
          whyNot: {
            "2p": "“You (pl.)” is <i>fatēminī</i>.",
            "3p": "“They” is <i>fatentur</i>.",
            "1s": "“I” is <i>fateor</i>."
          },
          clues: [
            { say: "“They” has the letters <b>nt</b>. Do you see them here?", eliminates: "3p" },
            { say: "“I” is the first part of the entry.", eliminates: "1s" }
          ],
          why: "<b>-mur</b> is “we”, as in <i>monēmur</i>, “we are warned”. But <i>fatēmur</i> is active: “we admit”." },
        { id: "c34-now-3", type: "choice", shuffle: true, prompt: SAYSEN("mōlior", "they build"),
          options: forms(["mōliuntur", "mōlītur", "mōlientur", "mōlīmur"]), answer: "mōliuntur",
          whyNot: {
            "mōlītur": "<i>Mōlītur</i> is “builds”: one person.",
            "mōlientur": "<i>Mōlientur</i>, with <b>-ie-</b>, is the future: “they will build”.",
            "mōlīmur": "<i>Mōlīmur</i> is “we build”."
          },
          clues: [
            { say: "“They” needs <b>-ntur</b>.", eliminates: "mōlītur" },
            { say: "An <b>-e-</b> before that ending would put it in the future.", eliminates: "mōlientur" }
          ],
          why: "<i>Mōlior</i> goes like <i>audior</i>: <i>audiuntur</i>, “they are heard”, <i>mōliuntur</i>, “they build”. Both have <b>-iu-</b>." },
        { id: "c34-now-4", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Puerī", "nom", "puer"), n("moram", "acc", "mora"), A(pr("longam", "acc", "longus", "long"), "moram"), T(P(vq("patiuntur", "patior", "suffer", "deponent"), "."))],
          translation: "The boys <b>endure</b> a long delay.",
          options: meanings([["bear", "endure"], ["borne", "are endured"], ["then", "endured"], ["soon", "will endure"]]), answer: "bear",
          whyNot: {
            "borne": "A deponent is never passive in meaning. The boys do it.",
            "then": "“Endured” is the perfect: <i>passī sunt</i>.",
            "soon": "“Will endure” is <i>patientur</i>."
          },
          clues: [
            { say: "<i>Moram</i> is a direct object.", eliminates: "borne" },
            { say: "One word, no <i>sunt</i>: not the perfect.", eliminates: "then" }
          ],
          why: "A “patient” is one who endures. <i>Patior</i> goes like <i>capior</i>: <i>patitur</i>, but <i>patiuntur</i>." },
        { id: "c34-now-5", type: "choice", shuffle: true, gap: true,
          prompt: "“We <u>are building</u> a new ship.”" + GAP_PROMPT,
          words: [n("Nāvem", "acc", "nāvis"), A(pr("novam", "acc", "novus", "new"), "Nāvem"), T(P(dv("mōlīmur", "mōlior", "we are building"), "."))],
          translation: "We <b>are building</b> a new ship.",
          options: forms(["mōlīmur", "mōlīminī", "mōliēmur", "mōliuntur"]), answer: "mōlīmur",
          whyNot: {
            "mōlīminī": "<b>-minī</b> is “you (pl.)”.",
            "mōliēmur": "<b>-iē-</b> is the future: “we will build”.",
            "mōliuntur": "<b>-ntur</b> is “they”."
          },
          clues: [
            { say: "The work goes on now. The future has an <b>e</b>.", eliminates: "mōliēmur" },
            { say: "The builders count themselves in: not “they”.", eliminates: "mōliuntur" }
          ],
          why: "“Demolish” comes from this verb: to un-build. The long <b>-ī-</b> of the fourth conjugation and <b>-mur</b>: “we build”." },
        { id: "c34-now-6", type: "choice", shuffle: true, prompt: SAYS("Librum bonum esse arbitror"),
          options: meanings([["mine", "I think that the book is good."], ["seems", "The book is thought to be good."], ["yours", "You (sg.) think the book is good."], ["ours", "We think that the book is good."]]), answer: "mine",
          whyNot: {
            "seems": "That is a passive. <i>Arbitror</i> is a deponent: “I judge, I think”.",
            "yours": "“You (sg.) think” is <i>arbitrāris</i>.",
            "ours": "“We think” is <i>arbitrāmur</i>."
          },
          clues: [
            { say: "<b>-or</b> names one person, the speaker.", eliminates: "ours" },
            { say: "<i>Librum</i> is accusative: the book is not the subject.", eliminates: "seems" }
          ],
          why: "An arbitrator judges between two sides. <i>Arbitror</i> is “I judge, I think”, and the thought stands in the infinitive." },
        { id: "c34-now-7", type: "choice", shuffle: true, prompt: WHOIS("hortāminī"),
          options: persons(["2p", "2s", "1p", "3p"]), answer: "2p",
          whyNot: {
            "2s": "One “you” is <i>hortāris</i>.",
            "1p": "“We” is <i>hortāmur</i>.",
            "3p": "“They” is <i>hortantur</i>."
          },
          clues: [
            { say: "“We” ends in <b>-mur</b>.", eliminates: "1p" },
            { say: "It is not the ending of <i>hortāris</i>.", eliminates: "2s" }
          ],
          why: "<b>-minī</b> has nothing of the other endings in it, so it is easy to know: “you (pl.) encourage”." },
        { id: "c34-now-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl <u>goes out</u> of the house.”" + GAP_PROMPT,
          words: [n("Puella", "nom", "puella"), EX("ē"), AFTER(n("casā", "abl", "casa"), "ē"), T(P(dv("ēgreditur", "ēgredior", "goes out"), "."))],
          translation: "The girl <b>goes out</b> of the house.",
          options: forms(["ēgreditur", "ēgrediuntur", "ēgrediētur", "ēgredī"]), answer: "ēgreditur",
          whyNot: {
            "ēgrediuntur": "<i>Ēgrediuntur</i> is “they go out”: many.",
            "ēgrediētur": "<i>Ēgrediētur</i>, with <b>-iē-</b>, is “will go out”.",
            "ēgredī": "<i>Ēgredī</i> is “to go out”: no person."
          },
          clues: [
            { say: "One girl: no <b>n</b> before <b>-tur</b>.", eliminates: "ēgrediuntur" },
            { say: "She is on her way already. It is no future.", eliminates: "ēgrediētur" }
          ],
          why: "The “egress” of a building is its way out. <i>Ēgredior</i> goes like <i>capior</i>, <i>capitur</i>: a short <b>-i-</b> before <b>-tur</b>." },
        { id: "c34-now-9", type: "choice", shuffle: true, prompt: SAYSEN("patior", "you (sg.) endure"),
          options: forms(["pateris", "patiēris", "patitur", "patiminī"]), answer: "pateris",
          whyNot: {
            "patiēris": "<i>Patiēris</i> is “you (sg.) will endure”.",
            "patitur": "<i>Patitur</i> is “he / she / it endures”.",
            "patiminī": "<i>Patiminī</i> is “you (pl.) endure”."
          },
          clues: [
            { say: "One person is meant.", eliminates: "patiminī" },
            { say: "A long <b>-iē-</b> is the sign of the future.", eliminates: "patiēris" }
          ],
          why: "<i>Patitur</i>, but <i>pateris</i>: before <b>r</b> the short <b>-i-</b> turns to <b>-e-</b>, as in <i>caperis</i>, “you (sg.) are taken”." },
        { id: "c34-now-10", type: "choice", shuffle: true, prompt: SAYSEN("cōnor", "you (pl.) try"),
          options: forms(["cōnāminī", "cōnāris", "cōnāmur", "cōnantur"]), answer: "cōnāminī",
          whyNot: {
            "cōnāris": "<i>Cōnāris</i> is “you” of one person: “you (sg.) try”.",
            "cōnāmur": "<i>Cōnāmur</i> is “we try”.",
            "cōnantur": "<i>Cōnantur</i> is “they try”."
          },
          clues: [
            { say: "Many are spoken to, not one.", eliminates: "cōnāris" },
            { say: "It is not the ending with <b>nt</b>.", eliminates: "cōnantur" }
          ],
          why: "<i>Cōnor</i> is a verb of the first conjugation: <b>-ā-</b>, and then <b>-minī</b> for “you (pl.)”." },
        { id: "c34-now-11", type: "choice", shuffle: true, gap: true,
          prompt: "“Friends, why <u>are you (pl.) speaking</u>?”" + GAP_PROMPT,
          words: [P(n("Amīcī", "voc", "amīcus"), ","), CUR("cūr"), T(P(dv("loquiminī", "loquor", "you (pl.) are speaking"), "?"))],
          translation: "Friends, why <b>are you (pl.) speaking</b>?",
          options: forms(["loquiminī", "loqueris", "loquuntur", "loquimur"]), answer: "loquiminī",
          whyNot: {
            "loqueris": "<i>Loqueris</i> is for one friend: “you (sg.)”.",
            "loquuntur": "<i>Loquuntur</i> is “they speak”: about them, not to them.",
            "loquimur": "<i>Loquimur</i> is “we speak”."
          },
          clues: [
            { say: "The question goes to the friends themselves.", eliminates: "loquuntur" },
            { say: "<i>Amīcī</i> is plural.", eliminates: "loqueris" }
          ],
          why: "You call them, <i>amīcī</i>, and ask: <b>-minī</b>, “you (pl.)”. The vowel of <i>loquor</i> is short: <i>loquiminī</i>." },
        { id: "c34-now-12", type: "choice", shuffle: true, prompt: SAYS("Quem sequeris?"),
          options: meanings([["whom", "Whom are you (sg.) following?"], ["who", "Who is following you (sg.)?"], ["later", "Whom will you (sg.) follow?"], ["many", "Whom are they following?"]]), answer: "whom",
          whyNot: {
            "who": "“Who” would be <i>quis</i>. <i>Quem</i> is the object.",
            "later": "The future has a long <b>ē</b>: <i>sequēris</i>.",
            "many": "“They follow” is <i>sequuntur</i>."
          },
          clues: [
            { say: "<i>Quem</i> is accusative.", eliminates: "who" },
            { say: "<b>-ris</b> is the ending of a person you speak to.", eliminates: "many" }
          ],
          why: "The question word is the object, the ending is the doer: <i>sequeris</i>, “you (sg.) follow”." },
        { id: "c34-now-13", type: "choice", shuffle: true, gap: true,
          prompt: "“We <u>live in the country</u> with our sisters.”" + GAP_PROMPT,
          words: [CUM("Cum"), AFTER(n("sorōribus", "abl", "soror"), "cum"), T(P(dv("rūsticāmur", "rūsticor", "we live in the country"), "."))],
          translation: "We <b>live in the country</b> with our sisters.",
          options: forms(["rūsticāmur", "loquimur", "proficīscimur", "sequimur"]), answer: "rūsticāmur",
          whyNot: {
            "loquimur": "<i>Loquimur</i> is “we speak”.",
            "proficīscimur": "<i>Proficīscimur</i> is “we set out”.",
            "sequimur": "<i>Sequimur</i> is “we follow”, and it wants an accusative."
          },
          clues: [
            { say: "Nobody goes away here.", eliminates: "proficīscimur" },
            { say: "It says where we live, not what we talk about.", eliminates: "loquimur" }
          ],
          why: "<i>Rūsticor, rūsticārī</i>: “live in the country”, all in one verb. A “rustic” house stands there." },
        { id: "c34-now-14", type: "choice", shuffle: true, gap: true,
          prompt: "“The family <u>sets out</u> from the city.”" + GAP_PROMPT,
          words: [n("Familia", "nom", "familia"), EX("ex"), AFTER(n("urbe", "abl", "urbs"), "ex"), T(P(dv("proficīscitur", "proficīscor", "sets out"), "."))],
          translation: "The family <b>sets out</b> from the city.",
          options: forms(["proficīscitur", "patitur", "fatētur", "nāscitur"]), answer: "proficīscitur",
          whyNot: {
            "patitur": "<i>Patitur</i> is “endures”.",
            "fatētur": "<i>Fatētur</i> is “admits”.",
            "nāscitur": "<i>Nāscitur</i> is “is born”."
          },
          clues: [
            { say: "The family is on the move.", eliminates: "fatētur" },
            { say: "Nobody is a baby here.", eliminates: "nāscitur" }
          ],
          why: "<i>Proficīscor, proficīscī, profectus sum</i>: “set out, start”. <i>Ex urbe</i> tells where from." }
      ]
    },
    /* ============================ FILE 3 ============================ */
    {
      id: "c34-later", n: 3, title: "Was Following, Will Follow", notebook: "c34-future-2",
      blurb: "The imperfect with -bā-, and two ways to make the future.",
      briefing: [
        { mood: "wave",
          say: "The imperfect first, for it is easy: <b>-bā-</b> and the endings. <i>Sequēbātur</i>, “was following”. <i>Hortābāmur</i>, “we were encouraging”." },
        { mood: "point",
          say: "The future goes two ways. First and second conjugation: <b>-bi-</b>, as in <i>hortābitur</i>. All the others: <b>-ē-</b>, as in <i>sequētur</i>." },
        { mood: "think", point: "notebook",
          say: "Now open the Notebook and find <i>sequēris</i>, “you (sg.) will follow”. With a short <b>e</b>, <i>sequeris</i>, it is only “you (sg.) follow”." },
        { mood: "search", show: "recap",
          say: "One more: “you (sg.) will …” has <b>-be-</b>, not <b>-bi-</b>, before the <b>r</b>: <i>hortāberis</i>, <i>fatēberis</i>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "sequēbātur: was following, used to follow" },
          { k: "verb", text: "hortābitur, fatēbitur: the future, with -bi-" },
          { k: "verb", text: "sequētur, patiētur: the future, with -ē-" },
          { k: "verb", text: "sequeris: you (sg.) follow; sequēris: will" },
          { k: "verb", text: "hortābor, sequar: I will …" }
        ]
      },
      questions: [
        { id: "c34-later-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy <u>was following</u> his brother.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), n("frātrem", "acc", "frāter"), T(P(dv("sequēbātur", "sequor", "was following"), "."))],
          translation: "The boy <b>was following</b> his brother.",
          options: forms(["sequēbātur", "sequētur", "sequitur", "sequēbantur"]), answer: "sequēbātur",
          whyNot: {
            "sequētur": "<i>Sequētur</i> is “will follow”.",
            "sequitur": "<i>Sequitur</i> is “follows”: now, not then.",
            "sequēbantur": "<b>-ntur</b> is “they were following”: many."
          },
          clues: [
            { say: "“Was …ing” has the sign <b>-bā-</b>.", eliminates: "sequētur" },
            { say: "One boy: no <b>n</b> before <b>-tur</b>.", eliminates: "sequēbantur" }
          ],
          why: "First <b>-ē-</b>, then <b>-bā-</b>, then the ending: it is built like <i>dūcēbātur</i>, “was being led”. But this boy acts." },
        { id: "c34-later-2", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Poēta", "nom", "poēta"), x("dē", "dē", "about"), AFTER(n("lūnā", "abl", "lūna"), "dē"), T(P(vq("loquēbātur", "loquor", "say, speak, tell", "deponent"), "."))],
          translation: "The poet <b>was speaking</b> about the moon.",
          options: meanings([["talked", "was speaking"], ["heard", "was spoken to"], ["soon", "will speak"], ["today", "is speaking"]]), answer: "talked",
          whyNot: {
            "heard": "That is a passive in English. The poet speaks himself.",
            "soon": "“Will speak” is <i>loquētur</i>.",
            "today": "“Is speaking” is <i>loquitur</i>."
          },
          clues: [
            { say: "<i>Loquor</i> is a deponent.", eliminates: "heard" },
            { say: "Look for the sign in the middle: <b>-bā-</b>.", eliminates: "soon" }
          ],
          why: "<b>-bā-</b> is “was …ing” or “used to”, for a deponent just as for <i>dīcēbat</i>." },
        { id: "c34-later-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher <u>will encourage</u> us.”" + GAP_PROMPT,
          words: [n("Magister", "nom", "magister"), pr("nōs", "acc", "ego", "us"), T(P(dv("hortābitur", "hortor", "will encourage"), "."))],
          translation: "The teacher <b>will encourage</b> us.",
          options: forms(["hortābitur", "hortābātur", "hortātur", "hortābimur"]), answer: "hortābitur",
          whyNot: {
            "hortābātur": "<b>-bā-</b> is the imperfect: “was encouraging”.",
            "hortātur": "<i>Hortātur</i> is “encourages”, now.",
            "hortābimur": "<b>-mur</b> is “we will encourage”. Here the teacher does it."
          },
          clues: [
            { say: "The teacher is the one who acts, not we.", eliminates: "hortābimur" },
            { say: "The sign has an <b>i</b>, not a long <b>ā</b>.", eliminates: "hortābātur" }
          ],
          why: "<i>Hortor</i> is of the first conjugation: the future is <b>-bi-</b>, as in <i>laudābitur</i>." },
        { id: "c34-later-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailors <u>will follow</u> the bright star.”" + GAP_PROMPT,
          words: [n("Nautae", "nom", "nauta"), n("stēllam", "acc", "stēlla"), A(pr("candidam", "acc", "candidus", "bright"), "stēllam"), T(P(dv("sequentur", "sequor", "will follow"), "."))],
          translation: "The sailors <b>will follow</b> the bright star.",
          options: forms(["sequentur", "sequuntur", "sequēbantur", "sequētur"]), answer: "sequentur",
          whyNot: {
            "sequuntur": "<i>Sequuntur</i>, with <b>-u-</b>, is “they follow”.",
            "sequēbantur": "<b>-bā-</b> puts it in the past: “were following”.",
            "sequētur": "<i>Sequētur</i> is “will follow” of one sailor."
          },
          clues: [
            { say: "The sailors are many.", eliminates: "sequētur" },
            { say: "One vowel tells now from later: <b>-u-</b> is now.", eliminates: "sequuntur" }
          ],
          why: "Third conjugation: the sign of the future is <b>-e-</b>. It is short before <b>-ntur</b>: <i>sequentur</i>." },
        { id: "c34-later-5", type: "choice", shuffle: true, prompt: SAYSEN("sequor", "you (sg.) will follow"),
          options: forms(["sequēris", "sequeris", "sequēbāris", "sequētur"]), answer: "sequēris",
          whyNot: {
            "sequeris": "With a short <b>e</b> it is the present: “you (sg.) follow”.",
            "sequēbāris": "<i>Sequēbāris</i> is “you (sg.) were following”.",
            "sequētur": "<i>Sequētur</i> is “he / she / it will follow”."
          },
          clues: [
            { say: "The future’s vowel is long.", eliminates: "sequeris" },
            { say: "<b>-ris</b> is “you (sg.)”.", eliminates: "sequētur" }
          ],
          why: "Say both aloud. <i>Sequeris</i> is strong at the start; in <i>sequēris</i> the long <b>ē</b> takes the stress to itself." },
        { id: "c34-later-6", type: "choice", shuffle: true, prompt: WHATIS("patiētur"),
          options: tms(["fi", "pi", "ii", "ps"]), answer: "fi",
          whyNot: {
            "pi": "The present is <i>patitur</i>.",
            "ii": "The imperfect is <i>patiēbātur</i>.",
            "ps": "The present subjunctive is <i>patiātur</i>, with an <b>a</b>."
          },
          clues: [
            { say: "The sign <b>-bā-</b> is not there.", eliminates: "ii" },
            { say: "Compare <i>patitur</i>: something was added.", eliminates: "pi" }
          ],
          why: "<i>Patiētur</i>: “will endure”. The third, the fourth and the <b>-iō</b> verbs make the future with <b>-ē-</b>." },
        { id: "c34-later-7", type: "choice", shuffle: true, prompt: SAYSEN("fateor", "I will admit"),
          options: forms(["fatēbor", "fatēbar", "fateor", "fatear"]), answer: "fatēbor",
          whyNot: {
            "fatēbar": "<i>Fatēbar</i> is “I was admitting”.",
            "fateor": "<i>Fateor</i> is “I admit”.",
            "fatear": "<i>Fatear</i> is a subjunctive: “let me admit”."
          },
          clues: [
            { say: "It is not the first part of the entry.", eliminates: "fateor" },
            { say: "An <b>a</b> after the <b>b</b> would look back, not forward.", eliminates: "fatēbar" }
          ],
          why: "Second conjugation: the future has <b>-b-</b>, and “I” is <b>-bor</b>. So <i>fatēbor</i>, like <i>monēbor</i>." },
        { id: "c34-later-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The soldiers <u>will build</u> new city walls.”" + GAP_PROMPT,
          words: [n("Mīlitēs", "nom", "mīles"), n("moenia", "acc", "moenia"), A(pr("nova", "acc", "novus", "new"), "moenia"), T(P(dv("mōlientur", "mōlior", "will build"), "."))],
          translation: "The soldiers <b>will build</b> new city walls.",
          options: forms(["mōlientur", "mōliuntur", "mōliēbantur", "mōliētur"]), answer: "mōlientur",
          whyNot: {
            "mōliuntur": "<i>Mōliuntur</i>, with <b>-iu-</b>, is “they build”.",
            "mōliēbantur": "<i>Mōliēbantur</i> is “they were building”.",
            "mōliētur": "<i>Mōliētur</i> is for one builder: “will build”."
          },
          clues: [
            { say: "Many soldiers: the ending has an <b>n</b>.", eliminates: "mōliētur" },
            { say: "The walls do not stand yet, and nobody has begun.", eliminates: "mōliuntur" }
          ],
          why: "Fourth conjugation, so the future has <b>-ie-</b>, as in <i>audientur</i>, “they will be heard”." },
        { id: "c34-later-9", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Fīlia", "nom", "fīlia"), n("nōmen", "acc", "nōmen"), inf("scrībere", "scrībō", "to write"), T(P(vq("cōnābātur", "cōnor", "try, attempt", "deponent"), "."))],
          translation: "The daughter <b>was trying</b> to write her name.",
          options: meanings([["work", "was trying"], ["tested", "was tried"], ["soon", "will try"], ["today", "is trying"]]), answer: "work",
          whyNot: {
            "tested": "<i>Cōnor</i> is a deponent: the daughter tries.",
            "soon": "“Will try” is <i>cōnābitur</i>.",
            "today": "“Is trying” is <i>cōnātur</i>."
          },
          clues: [
            { say: "The infinitive <i>scrībere</i> says what she tries to do.", eliminates: "tested" },
            { say: "<b>-bā-</b> is not <b>-bi-</b>.", eliminates: "soon" }
          ],
          why: "<i>Cōnor</i> takes an infinitive, as “try to” does in English. With <b>-bā-</b>: she was at it for a while." },
        { id: "c34-later-10", type: "choice", shuffle: true, prompt: SAYSEN("hortor", "you (sg.) will encourage"),
          options: forms(["hortāberis", "hortābāris", "hortāris", "hortēris"]), answer: "hortāberis",
          whyNot: {
            "hortābāris": "<i>Hortābāris</i> is “you (sg.) were encouraging”.",
            "hortāris": "<i>Hortāris</i> is “you (sg.) encourage”.",
            "hortēris": "<i>Hortēris</i>, with <b>-ē-</b>, is this verb’s present subjunctive."
          },
          clues: [
            { say: "A first conjugation verb needs a <b>b</b> in its future.", eliminates: "hortēris" },
            { say: "<b>-bā-</b> is the past.", eliminates: "hortābāris" }
          ],
          why: "<i>Hortābitur</i>, but <i>hortāberis</i>: before <b>r</b> the <b>-i-</b> turns to <b>-e-</b>, as in <i>sequeris</i>." },
        { id: "c34-later-11", type: "choice", shuffle: true, gap: true,
          prompt: "“We <u>used to set out</u> at night.”" + GAP_PROMPT,
          words: [n("Nocte", "abl", "nox"), T(P(dv("proficīscēbāmur", "proficīscor", "we used to set out"), "."))],
          translation: "We <b>used to set out</b> at night.",
          options: forms(["proficīscēbāmur", "proficīscēmur", "proficīscimur", "proficīscēbantur"]), answer: "proficīscēbāmur",
          whyNot: {
            "proficīscēmur": "<i>Proficīscēmur</i> is “we will set out”.",
            "proficīscimur": "<i>Proficīscimur</i> is “we set out”, now.",
            "proficīscēbantur": "<i>Proficīscēbantur</i> is “they used to set out”."
          },
          clues: [
            { say: "“Used to” is the imperfect.", eliminates: "proficīscēmur" },
            { say: "The speaker went along: not “they”.", eliminates: "proficīscēbantur" }
          ],
          why: "“Used to” and “were …ing” share one Latin form, the one with <b>-bā-</b>. <i>Nocte</i>: “at night”." },
        { id: "c34-later-12", type: "choice", shuffle: true, prompt: SAYS("Quid pater arbitrābitur?"),
          options: meanings([["soon", "What will father think?"], ["past", "What was father thinking?"], ["today", "What does father think?"], ["judged", "What will be thought of father?"]]), answer: "soon",
          whyNot: {
            "past": "“Was thinking” is <i>arbitrābātur</i>.",
            "today": "“Does think” is <i>arbitrātur</i>.",
            "judged": "The verb is a deponent, so the father does the thinking."
          },
          clues: [
            { say: "<b>-bi-</b> looks forward.", eliminates: "past" },
            { say: "<i>Pater</i> is the subject, and <i>quid</i> the object.", eliminates: "judged" }
          ],
          why: "<i>Arbitror</i>, first conjugation, has <b>-bi-</b>: <i>arbitrābitur</i>, “will think”, “will judge”." },
        { id: "c34-later-13", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [x("Crās", "crās", "tomorrow"), EX("ex"), AFTER(n("īnsulā", "abl", "īnsula"), "ex"), T(P(vq("ēgrediēmur", "ēgredior", "go out", "deponent"), "."))],
          translation: "Tomorrow <b>we will go out</b> from the island.",
          options: meanings([["soon", "we will go out"], ["today", "we are going out"], ["past", "we were going out"], ["sent", "we will be sent out"]]), answer: "soon",
          whyNot: {
            "today": "“We are going out” is <i>ēgredimur</i>.",
            "past": "“We were going out” has <b>-bā-</b>: <i>ēgrediēbāmur</i>.",
            "sent": "A deponent has no passive meaning: nobody sends us."
          },
          clues: [
            { say: "<i>Crās</i> is “tomorrow”.", eliminates: "today" },
            { say: "The verb is a deponent.", eliminates: "sent" }
          ],
          why: "<i>Crās</i> and <b>-iē-</b> say the same: later. <i>Ēgrediēmur</i>, “we will go out”." },
        { id: "c34-later-14", type: "choice", shuffle: true, prompt: SAYS("Sōlem sequar"),
          options: meanings([["mine", "I will follow the sun."], ["today", "I am following the sun."], ["past", "I was following the sun."], ["sun", "The sun will follow me."]]), answer: "mine",
          whyNot: {
            "today": "“I am following” is <i>sequor</i>.",
            "past": "“I was following” is <i>sequēbar</i>.",
            "sun": "<i>Sōlem</i> is accusative: the sun is followed, it does not follow."
          },
          clues: [
            { say: "The sun is the object.", eliminates: "sun" },
            { say: "No <b>-bā-</b> stands in the verb.", eliminates: "past" }
          ],
          why: "“I will” of the third conjugation has <b>-a-</b>: <i>dūcar</i>, <i>sequar</i>. From “you” on it is <b>-ē-</b>." }
      ]
    },
    /* ============================ FILE 4 ============================ */
    {
      id: "c34-done", n: 4, title: "They Set Out Long Ago", notebook: "c34-hortor-perfect",
      blurb: "The perfect system: secūta est is “she followed”.",
      briefing: [
        { mood: "wave",
          say: "<i>Laudāta est</i>: “she was praised.” <i>Hortāta est</i>: “she encouraged.” Once more one shape, and two meanings." },
        { mood: "point", point: "notebook",
          say: "Take the participle of the third part, and add <i>sum</i>, <i>eram</i> or <i>erō</i>. The Notebook has all three: “have”, “had”, “will have”." },
        { mood: "think",
          say: "The participle agrees with the subject, as it always did: <i>puella secūta est</i>, <i>puerī secūtī sunt</i>." },
        { mood: "search", show: "recap",
          say: "So the third part is worth learning. Some of them surprise you: <i>fateor</i> has <i>fassus</i>, <i>loquor</i> has <i>locūtus</i>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "hortāta est: she encouraged" },
          { k: "verb", text: "hortāta erat: had …; erit: will have …" },
          { k: "verb", text: "puerī secūtī sunt; puellae secūtae sunt" },
          { k: "verb", text: "fateor, fassus sum; patior, passus sum" },
          { k: "verb", text: "loquor, locūtus sum; ūtor, ūsus sum" }
        ]
      },
      questions: [
        { id: "c34-done-1", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Dux", "nom", "dux"), n("mīlitēs", "acc", "mīles"), T(P(vq("hortātus est", "hortor", "encourage, urge", "deponent"), "."))],
          translation: "The leader <b>encouraged</b> the soldiers.",
          options: meanings([["gave", "encouraged"], ["got", "was encouraged"], ["now", "is encouraging"], ["before", "had encouraged"]]), answer: "gave",
          whyNot: {
            "got": "<i>Laudātus est</i> is “was praised”, but <i>hortor</i> is a deponent.",
            "now": "“Is encouraging” is one word: <i>hortātur</i>.",
            "before": "“Had encouraged” is <i>hortātus erat</i>."
          },
          clues: [
            { say: "<i>Mīlitēs</i> is a direct object: a passive has none.", eliminates: "got" },
            { say: "<i>Est</i> is not <i>erat</i>.", eliminates: "before" }
          ],
          why: "<i>Hortātus est</i>: “encouraged” or “has encouraged”. The passive shape stays, and so does the active meaning." },
        { id: "c34-done-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The girls <u>followed</u> the boys.”" + GAP_PROMPT,
          words: [n("Puellae", "nom", "puella"), n("puerōs", "acc", "puer"), T(P(dv("secūtae sunt", "sequor", "followed"), "."))],
          translation: "The girls <b>followed</b> the boys.",
          options: forms(["secūtae sunt", "secūtī sunt", "secūta est", "secūtae erant"]), answer: "secūtae sunt",
          whyNot: {
            "secūtī sunt": "<i>Secūtī</i> is masculine. It would fit <i>puerī</i>.",
            "secūta est": "<i>Secūta est</i> is for one girl.",
            "secūtae erant": "<i>Secūtae erant</i> is “had followed”."
          },
          clues: [
            { say: "Who followed, the girls or the boys?", eliminates: "secūtī sunt" },
            { say: "There are many girls.", eliminates: "secūta est" }
          ],
          why: "The participle agrees with the subject, <i>puellae</i>, not with the object: <i>secūtae</i>, and <i>sunt</i>." },
        { id: "c34-done-3", type: "choice", shuffle: true, prompt: THIRD("loquor, loquī"),
          options: forms(["locūtus sum", "secūtus sum", "lēctus sum", "laudātus sum"]), answer: "locūtus sum",
          whyNot: {
            "secūtus sum": "<i>Secūtus sum</i> belongs to <i>sequor</i>: “I followed”.",
            "lēctus sum": "<i>Lēctus sum</i> comes from <i>legō</i>: “I was chosen”.",
            "laudātus sum": "<i>Laudātus sum</i> is a real passive: “I was praised”."
          },
          clues: [
            { say: "<i>Sequor</i> goes the same way, but it is another verb.", eliminates: "secūtus sum" },
            { say: "It is not the passive of <i>legō</i>.", eliminates: "lēctus sum" }
          ],
          why: "The <b>qu</b> turns to a <b>c</b>: <i>locūtus</i>, just as <i>sequor</i> has <i>secūtus</i>. A “locution” is a way of speaking." },
        { id: "c34-done-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The family <u>had set out</u> for the sea.”" + GAP_PROMPT,
          words: [n("Familia", "nom", "familia"), AD("ad"), AFTER(n("mare", "acc", "mare"), "ad"), T(P(dv("profecta erat", "proficīscor", "had set out"), "."))],
          translation: "The family <b>had set out</b> for the sea.",
          options: forms(["profecta erat", "profecta est", "profecta erit", "profectus erat"]), answer: "profecta erat",
          whyNot: {
            "profecta est": "<i>Profecta est</i> is “has set out” or “set out”.",
            "profecta erit": "<i>Profecta erit</i> is “will have set out”.",
            "profectus erat": "<i>Profectus</i> is masculine. <i>Familia</i> is feminine."
          },
          clues: [
            { say: "“Had” needs a past form of <i>sum</i>.", eliminates: "profecta est" },
            { say: "Look at the gender of the subject.", eliminates: "profectus erat" }
          ],
          why: "<i>Proficīscor, profectus sum</i>. With <i>erat</i>: “had set out”. The <b>-a</b> agrees with <i>familia</i>." },
        { id: "c34-done-5", type: "choice", shuffle: true, prompt: SAYS("Vēritātem fassa est"),
          options: meanings([["she", "She admitted the truth."], ["it", "The truth was admitted."], ["he", "He admitted the truth."], ["soon", "She will admit the truth."]]), answer: "she",
          whyNot: {
            "it": "<i>Vēritātem</i> is accusative: the truth is the object.",
            "he": "“He admitted” is <i>fassus est</i>.",
            "soon": "“Will admit” is <i>fatēbitur</i>."
          },
          clues: [
            { say: "The truth is not the subject here.", eliminates: "it" },
            { say: "The participle ends in <b>-a</b>. It tells who.", eliminates: "he" }
          ],
          why: "<i>Fateor</i> has <i>fassus sum</i>. The little <b>-a</b> of <i>fassa</i> tells you that a woman or a girl did it." },
        { id: "c34-done-6", type: "choice", shuffle: true, prompt: SAYSEN("sequor", "the boys will have followed"),
          options: forms(["secūtī erunt", "secūtī erant", "secūtī sunt", "secūtae erunt"]), answer: "secūtī erunt",
          whyNot: {
            "secūtī erant": "<i>Secūtī erant</i> is “had followed”.",
            "secūtī sunt": "<i>Secūtī sunt</i> is “followed” or “have followed”.",
            "secūtae erunt": "<i>Secūtae</i> is feminine: girls, not boys."
          },
          clues: [
            { say: "The boys ask for <b>-ī</b>.", eliminates: "secūtae erunt" },
            { say: "“Will have” looks forward; <i>erant</i> looks back.", eliminates: "secūtī erant" }
          ],
          why: "The future of <i>sum</i> makes the future perfect: <i>secūtī erunt</i>, as in <i>laudātī erunt</i>, but active." },
        { id: "c34-done-7", type: "choice", shuffle: true, prompt: THIRD("patior, patī"),
          options: forms(["passus sum", "fassus sum", "captus sum", "positus sum"]), answer: "passus sum",
          whyNot: {
            "fassus sum": "<i>Fassus sum</i> belongs to <i>fateor</i>: “I admitted”.",
            "captus sum": "<i>Captus sum</i> is the passive of <i>capiō</i>: “I was taken”.",
            "positus sum": "<i>Positus sum</i> comes from <i>pōnō</i>: “I was placed”."
          },
          clues: [
            { say: "<i>Patior</i> begins with a <b>p</b>, and so does its participle.", eliminates: "fassus sum" },
            { say: "<i>Capiō</i> has an active; look for the deponent.", eliminates: "captus sum" }
          ],
          why: "<i>Patior, patī, passus sum</i>: “passion” first meant suffering, and “patience” is the art of it." },
        { id: "c34-done-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The queen <u>thought</u> the book good.”" + GAP_PROMPT,
          words: [n("Rēgīna", "nom", "rēgīna"), n("librum", "acc", "liber"), A(pr("bonum", "acc", "bonus", "good"), "librum"), T(P(dv("arbitrāta est", "arbitror", "thought"), "."))],
          translation: "The queen <b>thought</b> the book good.",
          options: forms(["arbitrāta est", "arbitrātum est", "arbitrātus est", "arbitrātur"]), answer: "arbitrāta est",
          whyNot: {
            "arbitrātum est": "<i>Arbitrātum</i> has the ending of <i>librum</i>, but the book does no thinking.",
            "arbitrātus est": "<i>Arbitrātus est</i> is for a king: “he thought”.",
            "arbitrātur": "<i>Arbitrātur</i> is “thinks”, now."
          },
          clues: [
            { say: "The participle never agrees with the object.", eliminates: "arbitrātum est" },
            { say: "It happened in the past.", eliminates: "arbitrātur" }
          ],
          why: "<i>Rēgīna</i> is feminine: <i>arbitrāta</i>. <i>Librum</i> stands nearer, but it is only the object." },
        { id: "c34-done-9", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [x("Hodiē", "hodiē", "today"), n("fīlius", "nom", "fīlius"), n("rēgīnae", "gen", "rēgīna"), T(P(vq("nātus est", "nāscor", "be born; spring forth, arise", "deponent"), "."))],
          translation: "Today the queen’s son <b>was born</b>.",
          options: meanings([["came", "was born"], ["now", "is being born"], ["before", "had been born"], ["soon", "will be born"]]), answer: "came",
          whyNot: {
            "now": "“Is being born” is <i>nāscitur</i>.",
            "before": "“Had been born” is <i>nātus erat</i>.",
            "soon": "“Will be born” is <i>nāscētur</i>."
          },
          clues: [
            { say: "<i>Est</i>, not <i>erat</i>.", eliminates: "before" },
            { say: "Two words, with <i>est</i>: it has happened.", eliminates: "soon" }
          ],
          why: "The odd one: <i>nāscor</i> is a deponent, but English says “be born”, which looks passive. A “native” was born there." },
        { id: "c34-done-10", type: "choice", shuffle: true, prompt: SAYS("Moram passī erāmus"),
          options: meanings([["before", "We had endured the delay."], ["done", "We have endured the delay."], ["they", "They had endured the delay."], ["soon", "We will have endured the delay."]]), answer: "before",
          whyNot: {
            "done": "“We have endured” is <i>passī sumus</i>.",
            "they": "“They had endured” is <i>passī erant</i>.",
            "soon": "“We will have endured” is <i>passī erimus</i>."
          },
          clues: [
            { say: "<b>-mus</b> is “we”.", eliminates: "they" },
            { say: "<i>Erāmus</i> is a past of <i>sum</i>.", eliminates: "soon" }
          ],
          why: "<i>Passī</i> from <i>patior</i>, and <i>erāmus</i>, “we were”: together “we had endured”. <i>Moram</i> is the object." },
        { id: "c34-done-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The guards <u>have gone out</u> of the city.”" + GAP_PROMPT,
          words: [n("Custōdiae", "nom", "custōdia", { g: "guards" }), EX("ex"), AFTER(n("urbe", "abl", "urbs"), "ex"), T(P(dv("ēgressae sunt", "ēgredior", "have gone out"), "."))],
          translation: "The guards <b>have gone out</b> of the city.",
          options: forms(["ēgressae sunt", "ēgressae erunt", "ēgressa est", "ēgrediuntur"]), answer: "ēgressae sunt",
          whyNot: {
            "ēgressae erunt": "<i>Ēgressae erunt</i> is “will have gone out”.",
            "ēgressa est": "<i>Ēgressa est</i> is for one woman: “has gone out”.",
            "ēgrediuntur": "<i>Ēgrediuntur</i> is “are going out”."
          },
          clues: [
            { say: "There are many guards.", eliminates: "ēgressa est" },
            { say: "They are out already: no future.", eliminates: "ēgressae erunt" }
          ],
          why: "<i>Ēgredior, ēgressus sum</i>. The word <i>custōdiae</i> is feminine, whoever stands guard: <i>ēgressae</i>." },
        { id: "c34-done-12", type: "choice", shuffle: true,
          prompt: "<i>Mātrēs … sunt</i>: which participle of <i>cōnor</i> fits?",
          options: forms(["cōnātae", "cōnātī", "cōnāta", "cōnātus"]), answer: "cōnātae",
          whyNot: {
            "cōnātī": "<i>Cōnātī</i> is masculine: fathers, not mothers.",
            "cōnāta": "<i>Cōnāta</i> goes with one mother and <i>est</i>.",
            "cōnātus": "<i>Cōnātus</i> goes with one man and <i>est</i>."
          },
          clues: [
            { say: "<i>Sunt</i> is plural.", eliminates: "cōnāta" },
            { say: "Think of the gender of mothers.", eliminates: "cōnātī" }
          ],
          why: "<i>Mātrēs cōnātae sunt</i>: “the mothers tried”. The word <i>sunt</i> gives the number, the participle the gender too." },
        { id: "c34-done-13", type: "choice", shuffle: true, prompt: LATIN("The moon followed the sun."),
          options: forms(["Lūna sōlem secūta est", "Lūnam sōl secūtus est", "Lūna sōlem secūta erat", "Lūna sōlem sequēbātur"]), answer: "Lūna sōlem secūta est",
          whyNot: {
            "Lūnam sōl secūtus est": "Here the sun, <i>sōl</i>, follows the moon.",
            "Lūna sōlem secūta erat": "<i>Secūta erat</i> is “had followed”.",
            "Lūna sōlem sequēbātur": "<b>-bā-</b> is “was following”."
          },
          clues: [
            { say: "The moon does it, so she is nominative.", eliminates: "Lūnam sōl secūtus est" },
            { say: "“Followed” is no “had followed”.", eliminates: "Lūna sōlem secūta erat" }
          ],
          why: "<i>Lūna</i> is the subject, so the participle is <i>secūta</i>. The object, <i>sōlem</i>, has no say in it." },
        { id: "c34-done-14", type: "choice", shuffle: true, prompt: THIRD("ūtor, ūtī"),
          options: forms(["ūsus sum", "vīsus sum", "missus sum", "iussus sum"]), answer: "ūsus sum",
          whyNot: {
            "vīsus sum": "<i>Vīsus sum</i> comes from <i>videō</i>: “I was seen”.",
            "missus sum": "<i>Missus sum</i> comes from <i>mittō</i>: “I was sent”.",
            "iussus sum": "<i>Iussus sum</i> comes from <i>iubeō</i>: “I was ordered”."
          },
          clues: [
            { say: "The first letter stays.", eliminates: "vīsus sum" },
            { say: "It has nothing to do with sending.", eliminates: "missus sum" }
          ],
          why: "<i>Ūtor, ūtī, ūsus sum</i>: “use”. English took its word “use” from this very participle." }
      ]
    },
    /* ============================ FILE 5 ============================ */
    {
      id: "c34-orders", n: 5, title: "Follow Me! Speak Up!", notebook: "c34-present-2",
      blurb: "Orders: sequere! looks like an infinitive, and is none.",
      briefing: [
        { mood: "wave",
          say: "<i>Sequere mē!</i> No, that is no infinitive. It is an order: “Follow me!” All deponents give their orders this way." },
        { mood: "point", point: "notebook",
          say: "To one person: <i>hortāre!</i> <i>fatēre!</i> <i>sequere!</i> <i>mōlīre!</i> The Notebook sets them right above the infinitives <i>sequī</i>, <i>mōlīrī</i>." },
        { mood: "think",
          say: "To many: <i>sequiminī!</i> It is spelled like “you (pl.) follow”. The sentence, or the mark at its end, tells you which it is." },
        { mood: "search", show: "recap",
          say: "Is it <i>dūcere</i> or <i>sequere</i>? Think of the entry. <i>Dūcō, dūcere</i>: “to lead”. <i>Sequor, sequī</i>: so <i>sequere</i> is an order." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "to one: hortāre! fatēre! sequere! mōlīre!" },
          { k: "verb", text: "to many: hortāminī! fatēminī! sequiminī!" },
          { k: "verb", text: "sequere is an order, sequī the infinitive" },
          { k: "verb", text: "nōlī loquī! nōlīte loquī!: don’t speak!" }
        ]
      },
      questions: [
        { id: "c34-orders-1", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Follow</u> me, my friend!”" + GAP_PROMPT,
          words: [T(iv("Sequere", "sequor", "follow!")), P(pr("mē", "acc", "ego", "me"), ","), pr("mī", "voc", "meus", "my"), P(n("amīce", "voc", "amīcus"), "!")],
          translation: "<b>Follow</b> me, my friend!",
          options: forms(["Sequere", "Sequī", "Sequeris", "Sequiminī"]), answer: "Sequere",
          whyNot: {
            "Sequī": "<i>Sequī</i> is the infinitive: “to follow”.",
            "Sequeris": "<i>Sequeris</i> tells a fact: “you (sg.) follow”.",
            "Sequiminī": "<i>Sequiminī</i> is an order to many. Here there is one friend."
          },
          clues: [
            { say: "He calls one friend: <i>amīce</i>.", eliminates: "Sequiminī" },
            { say: "“Follow!” is not “to follow”.", eliminates: "Sequī" }
          ],
          why: "<i>Sequere!</i> It has the shape of <i>dūcere</i>, “to lead”, but <i>sequor</i> is a deponent: its infinitive is <i>sequī</i>." },
        { id: "c34-orders-2", type: "choice", shuffle: true, prompt: MOODOF("loquere"),
          options: moods(), answer: "imp",
          whyNot: {
            "ind": "The indicative is <i>loqueris</i>, “you (sg.) speak”.",
            "subj": "The subjunctive has an <b>a</b>: <i>loquāris</i>.",
            "inf": "It looks like one! But the infinitive of <i>loquor</i> is <i>loquī</i>."
          },
          clues: [
            { say: "The entry is <i>loquor, loquī</i>. Its second part is the infinitive.", eliminates: "inf" },
            { say: "There is no <b>-ā-</b> in it.", eliminates: "subj" }
          ],
          why: "<i>Loquere!</i> is “Speak!” In poems it can also stand for <i>loqueris</i>, but as a rule <b>-re</b> on a deponent is an order." },
        { id: "c34-orders-3", type: "choice", shuffle: true, prompt: ORDER1("patior, patī", "endure!"),
          options: forms(["patere", "patī", "pateris", "patiminī"]), answer: "patere",
          whyNot: {
            "patī": "<i>Patī</i> is “to endure”.",
            "pateris": "<i>Pateris</i> is “you (sg.) endure”.",
            "patiminī": "<i>Patiminī</i> is an order to many people."
          },
          clues: [
            { say: "The second part of the entry is no order.", eliminates: "patī" },
            { say: "One person is told, not many.", eliminates: "patiminī" }
          ],
          why: "Short <b>-e-</b> and <b>-re</b>, as in <i>capere</i>: <i>patere!</i> With <i>capere</i> it would be an infinitive." },
        { id: "c34-orders-4", type: "choice", shuffle: true, prompt: ORDERM("fateor, fatērī", "admit it!"),
          options: forms(["fatēminī", "fatēre", "fatērī", "fatentur"]), answer: "fatēminī",
          whyNot: {
            "fatēre": "<i>Fatēre</i> is an order to one person.",
            "fatērī": "<i>Fatērī</i> is “to admit”.",
            "fatentur": "<i>Fatentur</i> is “they admit”."
          },
          clues: [
            { say: "An order goes to “you”, not to “them”.", eliminates: "fatentur" },
            { say: "<b>-re</b> is for one.", eliminates: "fatēre" }
          ],
          why: "The order to many is spelled like “you (pl.) admit”: <i>fatēminī</i>. The voice makes the difference." },
        { id: "c34-orders-5", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [T(vq("Hortāre", "hortor", "encourage, urge", "imperative")), n("sorōrem", "acc", "soror"), P(A(pr("tuam", "acc", "tuus", "your (sg.)"), "sorōrem"), "!")],
          translation: "<b>Encourage</b> your sister!",
          options: meanings([["do", "encourage!"], ["to", "to encourage"], ["she", "encourages"], ["many", "they encourage"]]), answer: "do",
          whyNot: {
            "to": "“To encourage” is <i>hortārī</i>.",
            "she": "“Encourages” is <i>hortātur</i>. The sister is the object.",
            "many": "“They encourage” is <i>hortantur</i>."
          },
          clues: [
            { say: "The sentence ends in “!”.", eliminates: "she" },
            { say: "The verb has no <b>nt</b>.", eliminates: "many" }
          ],
          why: "<i>Laudāre</i> would be “to praise”. But the entry is <i>hortor, hortārī</i>, so <i>hortāre</i> is an order." },
        { id: "c34-orders-6", type: "choice", shuffle: true,
          prompt: "Three of these are infinitives. Which is an order?",
          options: forms(["sequere", "dūcere", "legere", "vīvere"]), answer: "sequere",
          whyNot: {
            "dūcere": "<i>Dūcō, dūcere</i>: “to lead”.",
            "legere": "<i>Legō, legere</i>: “to read, to choose”.",
            "vīvere": "<i>Vīvō, vīvere</i>: “to live”."
          },
          clues: [
            { say: "“To lead” is in the entry of <i>dūcō</i>.", eliminates: "dūcere" },
            { say: "“To live” is in the entry of <i>vīvō</i>.", eliminates: "vīvere" }
          ],
          why: "All four look alike. Only <i>sequor</i> is a deponent, and its infinitive is <i>sequī</i>. So <i>sequere!</i> is “follow!”" },
        { id: "c34-orders-7", type: "choice", shuffle: true,
          prompt: "Three of these are orders. Which is an infinitive?",
          options: forms(["mittere", "loquere", "patere", "ēgredere"]), answer: "mittere",
          whyNot: {
            "loquere": "<i>Loquere</i> is “speak!” The infinitive is <i>loquī</i>.",
            "patere": "<i>Patere</i> is “endure!” The infinitive is <i>patī</i>.",
            "ēgredere": "<i>Ēgredere</i> is “go out!” The infinitive is <i>ēgredī</i>."
          },
          clues: [
            { say: "<i>Loquor</i> is a deponent.", eliminates: "loquere" },
            { say: "<i>Patior</i> is one too.", eliminates: "patere" }
          ],
          why: "<i>Mittō, mittere</i>, “to send”: an active verb, so <b>-ere</b> is its infinitive. Its order is <i>mitte!</i>" },
        { id: "c34-orders-8", type: "choice", shuffle: true, gap: true,
          prompt: "“Don’t <u>speak</u> about me!”" + GAP_PROMPT,
          words: [NOLI("Nōlī"), x("dē", "dē", "about"), AFTER(pr("mē", "abl", "ego", "me"), "dē"), T(P(inf("loquī", "loquor", "to speak"), "!"))],
          translation: "Don’t <b>speak</b> about me!",
          options: forms(["loquī", "loquere", "loqueris", "loquiminī"]), answer: "loquī",
          whyNot: {
            "loquere": "<i>Loquere</i> is “speak!”, itself an order. <i>Nōlī</i> is the order here.",
            "loqueris": "<i>Loqueris</i> is “you (sg.) speak”: a fact.",
            "loquiminī": "<i>Loquiminī</i> goes to many people."
          },
          clues: [
            { say: "<i>Nōlī</i> has given the order already.", eliminates: "loquere" },
            { say: "<i>Nōlī</i> speaks to one person.", eliminates: "loquiminī" }
          ],
          why: "<i>Nōlī</i> stands with an infinitive: “be unwilling to speak”. The infinitive of a deponent is <i>loquī</i>." },
        { id: "c34-orders-9", type: "choice", shuffle: true, prompt: SAYS("Nōlīte proficīscī!"),
          options: meanings([["group", "Don’t (pl.) set out!"], ["alone", "Don’t (sg.) set out!"], ["fact", "They don’t want to set out."], ["go", "Set out (pl.)!"]]), answer: "group",
          whyNot: {
            "alone": "To one person it is <i>nōlī</i>.",
            "fact": "“They don’t want” is <i>nōlunt</i>: a fact, no order.",
            "go": "“Set out (pl.)!” is <i>proficīsciminī</i>."
          },
          clues: [
            { say: "<b>-te</b> is for more than one.", eliminates: "alone" },
            { say: "<i>Nōlīte</i> says no.", eliminates: "go" }
          ],
          why: "<i>Nōlīte</i> forbids, and the infinitive <i>proficīscī</i> says what: “don’t (pl.) set out!”" },
        { id: "c34-orders-10", type: "sentence", shuffle: true, prompt: MOOD_PROMPT,
          words: [CUR("Cūr"), n("medicum", "acc", "medicus"), T(P(dv("sequiminī", "sequor", "follow"), "?"))],
          translation: "Why do you (pl.) <b>follow</b> the doctor?",
          options: moods(), answer: "ind",
          whyNot: {
            "imp": "An order does not ask “why”. Look at the end of the sentence.",
            "subj": "The subjunctive has an <b>a</b>: <i>sequāminī</i>.",
            "inf": "The infinitive is <i>sequī</i>."
          },
          clues: [
            { say: "The sentence ends in “?”.", eliminates: "imp" },
            { say: "<b>-minī</b> names a person.", eliminates: "inf" }
          ],
          why: "<i>Sequiminī</i> can be an order or a fact. <i>Cūr … ?</i> asks about a fact: the indicative." },
        { id: "c34-orders-11", type: "sentence", shuffle: true, prompt: MOOD_PROMPT,
          words: [P(n("Puellae", "voc", "puella"), ","), T(iv("loquiminī", "loquor", "say, speak, tell")), CUM("cum"), P(AFTER(n("magistrō", "abl", "magister"), "cum"), "!")],
          translation: "Girls, <b>speak</b> with the teacher!",
          options: moods(), answer: "imp",
          whyNot: {
            "ind": "A fact would end in a period: “you (pl.) speak with the teacher.”",
            "subj": "The subjunctive is <i>loquāminī</i>.",
            "inf": "The infinitive is <i>loquī</i>."
          },
          clues: [
            { say: "The girls are called: <i>Puellae</i>, and a comma. The end is “!”.", eliminates: "ind" },
            { say: "No <b>-ā-</b> before the ending.", eliminates: "subj" }
          ],
          why: "The same form that states a fact elsewhere gives an order here. The comma and the “!” show it." },
        { id: "c34-orders-12", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Set out</u> now, soldiers!”" + GAP_PROMPT,
          words: [T(iv("Proficīsciminī", "proficīscor", "set out!")), P(NUNC("nunc"), ","), P(n("mīlitēs", "voc", "mīles"), "!")],
          translation: "<b>Set out</b> now, soldiers!",
          options: forms(["Proficīsciminī", "Proficīscere", "Proficīscī", "Proficīscuntur"]), answer: "Proficīsciminī",
          whyNot: {
            "Proficīscere": "<i>Proficīscere</i> is an order to one soldier.",
            "Proficīscī": "<i>Proficīscī</i> is “to set out”.",
            "Proficīscuntur": "<i>Proficīscuntur</i> is “they set out”: a report, no order."
          },
          clues: [
            { say: "He speaks to the soldiers, not about them.", eliminates: "Proficīscuntur" },
            { say: "More than one soldier hears it.", eliminates: "Proficīscere" }
          ],
          why: "To many: <b>-minī</b>. The vowel before it is the short <b>-i-</b> of <i>proficīscitur</i>." },
        { id: "c34-orders-13", type: "choice", shuffle: true, prompt: LATIN("Speak, my friend!"),
          options: forms(["Loquere, mī amīce!", "Nōlī loquī, mī amīce!", "Loquiminī, amīcī!", "Meus amīcus loquitur"]), answer: "Loquere, mī amīce!",
          whyNot: {
            "Nōlī loquī, mī amīce!": "<i>Nōlī loquī</i> is the opposite: “don’t speak!”",
            "Loquiminī, amīcī!": "This goes to many friends: “speak, friends!”",
            "Meus amīcus loquitur": "This is a fact: “My friend is speaking.”"
          },
          clues: [
            { say: "One friend is called.", eliminates: "Loquiminī, amīcī!" },
            { say: "It is an order, so it ends in “!”.", eliminates: "Meus amīcus loquitur" }
          ],
          why: "<i>Loquere!</i> for one person, and the friend is called: <i>mī amīce</i>." },
        { id: "c34-orders-14", type: "choice", shuffle: true, prompt: ORDER1("mōlior, mōlīrī", "build it!"),
          options: forms(["mōlīre", "mōlīrī", "mōlīris", "mōlīminī"]), answer: "mōlīre",
          whyNot: {
            "mōlīrī": "<i>Mōlīrī</i>, with <b>-ī</b> at the end, is “to build”.",
            "mōlīris": "<i>Mōlīris</i> is “you (sg.) build”.",
            "mōlīminī": "<i>Mōlīminī</i> is for many builders."
          },
          clues: [
            { say: "One builder is told.", eliminates: "mōlīminī" },
            { say: "One little letter at the end tells an order from “to build”.", eliminates: "mōlīrī" }
          ],
          why: "Fourth conjugation: the long <b>-ī-</b> stays. <i>Mōlīre!</i> is built like <i>audīre</i>, “to hear”, but it is an order." }
      ]
    },
    /* ============================ FILE 6 ============================ */
    {
      id: "c34-infs", n: 6, title: "To Follow, to Have Followed", notebook: "c34-participles-1",
      blurb: "Three infinitives, and what stands after “he says that”.",
      briefing: [
        { mood: "wave",
          say: "<i>Dūcī</i> is “to be led”, but <i>sequī</i> is “to follow”. Set it beside <i>possum</i> or <i>volō</i>: <i>sequī volō</i>, “I want to follow”." },
        { mood: "point", point: "notebook",
          say: "There are three of them in the Notebook: <i>hortārī</i>, <i>hortātus esse</i>, <i>hortātūrus esse</i>. The last one has the shape of an active." },
        { mood: "think",
          say: "After “says”, “knows” or “hears” they tell the time. <i>Dīcit eam sequī</i>: “that she is following”. <i>Eam secūtam esse</i>: “that she followed”." },
        { mood: "search", show: "recap",
          say: "The participle agrees with its accusative: <i>eam secūtam esse</i>, but <i>eōs secūtōs esse</i>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "sequī: to follow" },
          { k: "verb", text: "secūtus esse: to have followed" },
          { k: "verb", text: "secūtūrus esse: to be going to follow" },
          { k: "verb", text: "dīcit eam secūtam esse: … that she followed" }
        ]
      },
      questions: [
        { id: "c34-infs-1", type: "choice", shuffle: true, prompt: SAYSEN("patior", "to endure"),
          options: forms(["patī", "patere", "passus esse", "patitur"]), answer: "patī",
          whyNot: {
            "patere": "It looks like one, but <i>patere!</i> is an order: “endure!”",
            "passus esse": "<i>Passus esse</i> is “to have endured”.",
            "patitur": "<i>Patitur</i> has a person: “endures”."
          },
          clues: [
            { say: "“To have …” has two words.", eliminates: "passus esse" },
            { say: "“To …” names no person.", eliminates: "patitur" }
          ],
          why: "<i>Capī</i> is “to be taken”, <i>patī</i> is “to endure”: the same <b>-ī</b>, and an active meaning." },
        { id: "c34-infs-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy can <u>speak</u> well.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), BENE(), T(inf("loquī", "loquor", "to speak")), P(v("potest", "possum", "can"), ".")],
          translation: "The boy can <b>speak</b> well.",
          options: forms(["loquī", "loquere", "loquitur", "locūtus"]), answer: "loquī",
          whyNot: {
            "loquere": "<i>Loquere</i> is “speak!”, an order.",
            "loquitur": "<i>Loquitur</i> is “speaks”: a second verb with a person.",
            "locūtus": "<i>Locūtus</i> is the participle: “having spoken”."
          },
          clues: [
            { say: "<i>Potest</i> has the person already.", eliminates: "loquitur" },
            { say: "Nobody gives an order here.", eliminates: "loquere" }
          ],
          why: "<i>Possum</i> takes an infinitive: <i>loquī potest</i>, “is able to speak”." },
        { id: "c34-infs-3", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Puella", "nom", "puella"), n("mātrem", "acc", "māter"), T(vq("sequī", "sequor", "follow", "infinitive")), P(v("vult", "volō", "wants"), ".")],
          translation: "The girl wants <b>to follow</b> her mother.",
          options: meanings([["go", "to follow"], ["led", "to be followed"], ["done", "to have followed"], ["she", "follows"]]), answer: "go",
          whyNot: {
            "led": "A deponent has no passive meaning, in the infinitive either.",
            "done": "“To have followed” is <i>secūtus esse</i>.",
            "she": "“Follows” is <i>sequitur</i>."
          },
          clues: [
            { say: "<i>Mātrem</i> is the direct object of it.", eliminates: "led" },
            { say: "It is one word.", eliminates: "done" }
          ],
          why: "<i>Sequī</i> has the shape of <i>dūcī</i>, “to be led”. But <i>sequor</i> is a deponent: “to follow”." },
        { id: "c34-infs-4", type: "choice", shuffle: true, gap: true,
          prompt: "“He says that a friend <u>is speaking</u>.”" + GAP_PROMPT,
          words: [v("Dīcit", "dīcō", "says"), n("amīcam", "acc", "amīcus"), T(P(inf("loquī", "loquor", "to speak"), "."))],
          translation: "He says that a friend <b>is speaking</b>.",
          options: forms(["loquī", "locūtam esse", "locūtūram esse", "loquitur"]), answer: "loquī",
          whyNot: {
            "locūtam esse": "<i>Locūtam esse</i> is for the time before: “that she spoke”.",
            "locūtūram esse": "<i>Locūtūram esse</i> is for the time after: “that she will speak”.",
            "loquitur": "After “says that” Latin has an infinitive, no form with a person."
          },
          clues: [
            { say: "<i>Amīcam</i> is accusative. It wants an infinitive.", eliminates: "loquitur" },
            { say: "She speaks while he says so: not before.", eliminates: "locūtam esse" }
          ],
          why: "The present infinitive is for the same time as the main verb: he says it, and she is speaking." },
        { id: "c34-infs-5", type: "choice", shuffle: true, gap: true,
          prompt: "“We know that the sailors <u>set out</u> yesterday.”" + GAP_PROMPT,
          words: [v("Scīmus", "sciō", "we know"), n("nautās", "acc", "nauta"), x("heri", "heri", "yesterday"), T(pc("profectōs", "acc", "proficīscor", "having set out", "nautās")), P(ESSE(), ".")],
          translation: "We know that the sailors <b>set out</b> yesterday.",
          options: forms(["profectōs", "profectūrōs", "profectī", "profectum"]), answer: "profectōs",
          whyNot: {
            "profectūrōs": "<i>Profectūrōs esse</i> is for the time after: “will set out”.",
            "profectī": "<i>Profectī</i> is nominative. Here the sailors are accusative: <i>nautās</i>.",
            "profectum": "<i>Profectum</i> is singular: one sailor."
          },
          clues: [
            { say: "Yesterday is over.", eliminates: "profectūrōs" },
            { say: "More than one sailor set out.", eliminates: "profectum" }
          ],
          why: "<i>Profectōs esse</i>, the perfect infinitive, is for the time before. Its participle agrees with <i>nautās</i>." },
        { id: "c34-infs-6", type: "choice", shuffle: true, gap: true,
          prompt: "“I think that the king <u>will speak</u>.”" + GAP_PROMPT,
          words: [dv("Arbitror", "arbitror", "I think"), n("rēgem", "acc", "rēx"), T(pc("locūtūrum", "acc", "loquor", "about to speak", "rēgem")), P(ESSE(), ".")],
          translation: "I think that the king <b>will speak</b>.",
          options: forms(["locūtūrum", "locūtum", "locūtūrus", "locūtūrōs"]), answer: "locūtūrum",
          whyNot: {
            "locūtum": "<i>Locūtum esse</i> is “spoke” or “has spoken”.",
            "locūtūrus": "<i>Locūtūrus</i> is nominative. <i>Rēgem</i> is accusative.",
            "locūtūrōs": "<i>Locūtūrōs</i> is plural: more than one king."
          },
          clues: [
            { say: "He has not spoken yet.", eliminates: "locūtum" },
            { say: "There is one king.", eliminates: "locūtūrōs" }
          ],
          why: "<b>-tūr-</b> is the sign of “going to”. The future infinitive looks active even for a deponent." },
        { id: "c34-infs-7", type: "choice", shuffle: true, prompt: SAYS("Pater dīcit sē cōnātum esse"),
          options: meanings([["past", "Father says that he tried."], ["today", "Father says that he is trying."], ["soon", "Father says that he will try."], ["tested", "Father says that he was tried."]]), answer: "past",
          whyNot: {
            "today": "“Is trying” is <i>cōnārī</i>.",
            "soon": "“Will try” is <i>cōnātūrum esse</i>.",
            "tested": "<i>Cōnor</i> is a deponent: it is never passive in meaning."
          },
          clues: [
            { say: "<b>-tūr-</b> is not there.", eliminates: "soon" },
            { say: "<i>Cōnor</i> is “I try”, not “I am tried”.", eliminates: "tested" }
          ],
          why: "<i>Cōnātum esse</i>: “to have tried”. After <i>dīcit</i> it is the time before: “says that he tried”." },
        { id: "c34-infs-8", type: "choice", shuffle: true,
          prompt: "<i>Audiō fēminās … esse</i>: which participle of <i>ēgredior</i> fits?",
          options: forms(["ēgressās", "ēgressōs", "ēgressam", "ēgressae"]), answer: "ēgressās",
          whyNot: {
            "ēgressōs": "<i>Ēgressōs</i> is masculine: it would fit <i>virōs</i>.",
            "ēgressam": "<i>Ēgressam</i> is for one woman, <i>fēminam</i>.",
            "ēgressae": "<i>Ēgressae</i> is nominative: it goes with <i>fēminae … sunt</i>."
          },
          clues: [
            { say: "<i>Fēminās</i> is plural.", eliminates: "ēgressam" },
            { say: "The case has to be that of <i>fēminās</i>.", eliminates: "ēgressae" }
          ],
          why: "“I hear that the women have gone out.” The participle agrees with <i>fēminās</i>: accusative, plural, feminine." },
        { id: "c34-infs-9", type: "choice", shuffle: true, prompt: SAYSEN("fateor", "to have admitted"),
          options: forms(["fassus esse", "fatērī", "fassūrus esse", "fassus est"]), answer: "fassus esse",
          whyNot: {
            "fatērī": "<i>Fatērī</i> is “to admit”.",
            "fassūrus esse": "<i>Fassūrus esse</i> is “to be going to admit”.",
            "fassus est": "<i>Fassus est</i> has a person: “he admitted”."
          },
          clues: [
            { say: "An infinitive needs <i>esse</i>, not <i>est</i>.", eliminates: "fassus est" },
            { say: "“To have …” looks back, not forward.", eliminates: "fassūrus esse" }
          ],
          why: "The participle of the third part with <i>esse</i>: <i>fassus esse</i>. <i>Laudātus esse</i> is made the same way." },
        { id: "c34-infs-10", type: "choice", shuffle: true, prompt: SAYSEN("mōlior", "to be going to build"),
          options: forms(["mōlītūrus esse", "mōlītus esse", "mōlīrī", "mōlīre"]), answer: "mōlītūrus esse",
          whyNot: {
            "mōlītus esse": "<i>Mōlītus esse</i> is “to have built”.",
            "mōlīrī": "<i>Mōlīrī</i> is “to build”.",
            "mōlīre": "<i>Mōlīre!</i> is an order: “build!”"
          },
          clues: [
            { say: "Two words are needed.", eliminates: "mōlīrī" },
            { say: "The work still lies in the future.", eliminates: "mōlītus esse" }
          ],
          why: "The future participle, <i>mōlītūrus</i>, and <i>esse</i>. It is one of the few active shapes of a deponent." },
        { id: "c34-infs-11", type: "choice", shuffle: true,
          prompt: "Three of these are “to be …ed”. Which is “to …”?",
          options: forms(["hortārī", "laudārī", "vocārī", "amārī"]), answer: "hortārī",
          whyNot: {
            "laudārī": "<i>Laudō</i> has an active, so <i>laudārī</i> is “to be praised”.",
            "vocārī": "<i>Vocārī</i> is “to be called”: <i>vocāre</i> is “to call”.",
            "amārī": "<i>Amārī</i> is “to be loved”: <i>amāre</i> is “to love”."
          },
          clues: [
            { say: "There is an active infinitive <i>laudāre</i>, “to praise”.", eliminates: "laudārī" },
            { say: "“To love” is <i>amāre</i>.", eliminates: "amārī" }
          ],
          why: "Only <i>hortor</i> is a deponent: <i>hortārī</i>, “to encourage”. The other three are passives of ordinary verbs." },
        { id: "c34-infs-12", type: "choice", shuffle: true, prompt: LATIN("The boy tries to speak."),
          options: forms(["Puer loquī cōnātur", "Puer loquī cōnābātur", "Puer loquī nōn audet", "Puerī loquī cōnantur"]), answer: "Puer loquī cōnātur",
          whyNot: {
            "Puer loquī cōnābātur": "<b>-bā-</b> is the past: “was trying”.",
            "Puer loquī nōn audet": "<i>Nōn audet</i> is “does not dare”.",
            "Puerī loquī cōnantur": "These are many boys: “the boys try”."
          },
          clues: [
            { say: "One boy tries.", eliminates: "Puerī loquī cōnantur" },
            { say: "He tries now.", eliminates: "Puer loquī cōnābātur" }
          ],
          why: "<i>Cōnor</i> takes an infinitive, and here both verbs are deponents: <i>loquī cōnātur</i>." },
        { id: "c34-infs-13", type: "sentence", shuffle: true, prompt: TIMEOF("profectam esse"),
          words: [v("Audiō", "audiō", "I hear"), n("nāvem", "acc", "nāvis"), T(pc("profectam", "acc", "proficīscor", "having set out", "nāvem")), P(ESSE(), ".")],
          translation: "I hear that the ship <b>has set out</b>.",
          options: times(), answer: "before",
          whyNot: {
            "same": "At the same time would be the present infinitive, <i>proficīscī</i>.",
            "after": "For the time after it would be <i>profectūram esse</i>.",
            "none": "Every infinitive of indirect statement tells a time."
          },
          clues: [
            { say: "It is not the present infinitive.", eliminates: "same" },
            { say: "Look for <b>-ūr-</b>, the sign of the future. Is it there?", eliminates: "after" }
          ],
          why: "The perfect infinitive always looks back from the main verb: first the ship set out, then I heard of it." },
        { id: "c34-infs-14", type: "choice", shuffle: true, gap: true,
          prompt: "“I hear that the river <u>arises</u> in the mountains.”" + GAP_PROMPT,
          words: [v("Audiō", "audiō", "I hear"), n("flūmen", "acc", "flūmen"), IN(), AFTER(n("montibus", "abl", "mōns"), "in"), T(P(inf("nāscī", "nāscor", "to arise"), "."))],
          translation: "I hear that the river <b>arises</b> in the mountains.",
          options: forms(["nāscī", "nātum esse", "nāscitur", "nāscuntur"]), answer: "nāscī",
          whyNot: {
            "nātum esse": "<i>Nātum esse</i> is “has arisen”, before I hear it.",
            "nāscitur": "<i>Nāscitur</i> would be the main verb: “the river arises”.",
            "nāscuntur": "<i>Nāscuntur</i> is for many, and it has a person."
          },
          clues: [
            { say: "One river, and no person in the verb.", eliminates: "nāscuntur" },
            { say: "It arises there now, and always.", eliminates: "nātum esse" }
          ],
          why: "<i>Nāscor</i> is “be born”, and also “spring forth, arise”. A river is “born” where its water comes out." }
      ]
    },
    /* ============================ FILE 7 ============================ */
    {
      id: "c34-ptcs", n: 7, title: "At Last: Having Followed", notebook: "c34-participles-2",
      blurb: "Four participles, and only the gerundive is passive.",
      briefing: [
        { mood: "wave",
          say: "“Having followed the star …” How long we had to do without that! <i>Vīsus</i> is “having been seen”. But <i>secūtus</i> is “having followed”." },
        { mood: "point",
          say: "Three participles of a deponent are active in meaning: <i>sequēns</i>, “following”, <i>secūtus</i>, “having followed”, <i>secūtūrus</i>, “about to follow”." },
        { mood: "think", point: "notebook",
          say: "One breaks the rule. Find the gerundive in the Notebook: <i>sequendus</i>, “to be followed”. It is passive in form and in meaning!" },
        { mood: "search", show: "recap",
          say: "So <i>dux sequendus est</i> is “the leader must be followed”. The one who has to do it stands in the dative: <i>nōbīs</i>, “by us”." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "sequēns: following" },
          { k: "verb", text: "secūtus: having followed" },
          { k: "verb", text: "secūtūrus: about to follow" },
          { k: "verb", text: "sequendus: to be followed (passive!)" }
        ]
      },
      questions: [
        { id: "c34-ptcs-1", type: "choice", shuffle: true,
          prompt: "<i>Laudātus</i> is “having been praised”. What is <i>hortātus</i>?",
          options: meanings([["gave", "having encouraged"], ["got", "having been encouraged"], ["next", "about to encourage"], ["must", "to be encouraged"]]), answer: "gave",
          whyNot: {
            "got": "That would be the participle of an ordinary verb. <i>Hortor</i> is a deponent.",
            "next": "“About to encourage” is <i>hortātūrus</i>.",
            "must": "“To be encouraged” is the gerundive, <i>hortandus</i>."
          },
          clues: [
            { say: "The sign <b>-ūr-</b> of the future is not there.", eliminates: "next" },
            { say: "<i>Hortātus sum</i> is “I encouraged”. Think from there.", eliminates: "got" }
          ],
          why: "The perfect participle of a deponent is active: <i>hortātus</i>, “having encouraged”. No ordinary verb can do that." },
        { id: "c34-ptcs-2", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Having followed</u> the star, the sailors came.”" + GAP_PROMPT,
          words: [n("Nautae", "nom", "nauta"), n("stēllam", "acc", "stēlla"), T(pc("secūtī", "nom", "sequor", "having followed", "Nautae")), P(v("vēnērunt", "veniō", "came"), ".")],
          translation: "<b>Having followed</b> the star, the sailors came.",
          options: forms(["secūtī", "sequentēs", "secūtūrī", "sequendī"]), answer: "secūtī",
          whyNot: {
            "sequentēs": "<i>Sequentēs</i> is “following”: at the same time.",
            "secūtūrī": "<i>Secūtūrī</i> is “about to follow”.",
            "sequendī": "<i>Sequendī</i> is passive: “to be followed”."
          },
          clues: [
            { say: "They followed first, and then they came.", eliminates: "sequentēs" },
            { say: "They are not about to do it: it is done.", eliminates: "secūtūrī" }
          ],
          why: "The perfect participle looks back, and with a deponent it is active: <i>stēllam secūtī</i>, “having followed the star”." },
        { id: "c34-ptcs-3", type: "sentence", shuffle: true, prompt: WORDEN_PROMPT,
          words: [n("Poētam", "acc", "poēta"), x("dē", "dē", "about"), AFTER(n("stēllīs", "abl", "stēlla"), "dē"), T(pc("loquentem", "acc", "loquor", "say, speak, tell", "Poētam")), P(v("audīvī", "audiō", "I heard"), ".")],
          translation: "I heard the poet <b>speaking</b> about the stars.",
          options: meanings([["during", "speaking"], ["first", "having spoken"], ["next", "about to speak"], ["told", "spoken to"]]), answer: "during",
          whyNot: {
            "first": "“Having spoken” is <i>locūtum</i>.",
            "next": "“About to speak” is <i>locūtūrum</i>.",
            "told": "A deponent has no such passive."
          },
          clues: [
            { say: "The letters <b>nt</b> belong to the present participle.", eliminates: "first" },
            { say: "There is no <b>-ūr-</b>.", eliminates: "next" }
          ],
          why: "<i>Loquēns, loquentis</i>: active in form and in meaning. I heard the poet while the talk was going on." },
        { id: "c34-ptcs-4", type: "choice", shuffle: true, prompt: SAYS("Dux sequendus est"),
          options: meanings([["must", "The leader must be followed."], ["acts", "The leader must follow."], ["did", "The leader followed."], ["next", "The leader is about to follow."]]), answer: "must",
          whyNot: {
            "acts": "The gerundive is passive, also for a deponent: “to be followed”.",
            "did": "“Followed” is <i>secūtus est</i>.",
            "next": "“About to follow” is <i>secūtūrus est</i>."
          },
          clues: [
            { say: "<b>-ndus</b> is the one passive participle here.", eliminates: "acts" },
            { say: "“About to” has the sign <b>-ūr-</b>. Here stands <b>-nd-</b>.", eliminates: "next" }
          ],
          why: "<i>Sequendus</i>, “to be followed”, and <i>est</i>: “must be followed”. This is where a deponent is passive for once." },
        { id: "c34-ptcs-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The boys must <u>be encouraged</u> by us.”" + GAP_PROMPT,
          words: [S(n("Puerī", "nom", "puer")), pr("nōbīs", "dat", "ego", "by us"), T(nd("hortandī", "hortor", "to be encouraged", "Puerī")), P(v("sunt", "sum", "are"), ".")],
          translation: "The boys must <b>be encouraged</b> by us.",
          options: forms(["hortandī", "hortātī", "hortātūrī", "hortandae"]), answer: "hortandī",
          whyNot: {
            "hortātī": "<i>Hortātī sunt</i> is “they encouraged”.",
            "hortātūrī": "<i>Hortātūrī sunt</i> is “they are going to encourage”.",
            "hortandae": "<i>Hortandae</i> is feminine: girls, not boys."
          },
          clues: [
            { say: "The boys are masculine.", eliminates: "hortandae" },
            { say: "“Must be …ed” is the gerundive with <i>sunt</i>. Look for <b>nd</b>.", eliminates: "hortātī" }
          ],
          why: "<b>-ndī</b> and <i>sunt</i>: “must be encouraged”. <i>Nōbīs</i>, a dative, says who has to do it: “by us”." },
        { id: "c34-ptcs-6", type: "choice", shuffle: true, prompt: SAYS("Rēx locūtūrus est"),
          options: meanings([["next", "The king is about to speak."], ["did", "The king has spoken."], ["during", "The king is speaking."], ["heard", "The king was spoken to."]]), answer: "next",
          whyNot: {
            "did": "“Has spoken” is <i>locūtus est</i>, without <b>-ūr-</b>.",
            "during": "“Is speaking” is <i>loquitur</i>.",
            "heard": "A deponent is not passive in meaning."
          },
          clues: [
            { say: "<b>-tūr-</b> points to what comes.", eliminates: "did" },
            { say: "Two words: not the present.", eliminates: "during" }
          ],
          why: "The future participle with <i>est</i>: “is about to”, “is going to”. Everybody is quiet now." },
        { id: "c34-ptcs-7", type: "choice", shuffle: true,
          prompt: "Three of these are active in meaning. Which one is passive?",
          options: forms(["sequendus", "sequēns", "secūtus", "secūtūrus"]), answer: "sequendus",
          whyNot: {
            "sequēns": "<i>Sequēns</i> is “following”.",
            "secūtus": "<i>Secūtus</i> is “having followed”: a deponent, so active.",
            "secūtūrus": "<i>Secūtūrus</i> is “about to follow”."
          },
          clues: [
            { say: "The present participle is always active.", eliminates: "sequēns" },
            { say: "<i>Secūtus sum</i> is “I followed”.", eliminates: "secūtus" }
          ],
          why: "The gerundive stays passive: <i>sequendus</i>, “to be followed”, just like <i>laudandus</i>, “to be praised”." },
        { id: "c34-ptcs-8", type: "choice", shuffle: true, prompt: SAYSEN("proficīscor", "about to set out"),
          options: forms(["profectūrus", "profectus", "proficīscēns", "proficīscendus"]), answer: "profectūrus",
          whyNot: {
            "profectus": "<i>Profectus</i> is “having set out”.",
            "proficīscēns": "<i>Proficīscēns</i> is “setting out”.",
            "proficīscendus": "<b>-ndus</b> says that a thing must be done."
          },
          clues: [
            { say: "The bags are packed, but nobody has left.", eliminates: "profectus" },
            { say: "“About to” is not “…ing” now.", eliminates: "proficīscēns" }
          ],
          why: "Third part <i>profectus</i>, and <b>-ūr-</b> before the ending: <i>profectūrus</i>. The word “future” has the same <b>-ur-</b>." },
        { id: "c34-ptcs-9", type: "choice", shuffle: true, prompt: SAYS("flūmen in montibus nātum"),
          options: meanings([["came", "a river born in the mountains"], ["next", "a river about to rise there"], ["during", "a river rising in the mountains"], ["fact", "The river rises in the mountains."]]), answer: "came",
          whyNot: {
            "next": "“About to rise” would have <b>-ūr-</b>.",
            "during": "“Rising” is <i>nāscēns</i>.",
            "fact": "A participle is no sentence. “Rises” is <i>nāscitur</i>."
          },
          clues: [
            { say: "There is no verb with a person.", eliminates: "fact" },
            { say: "It is not the participle in <b>-ns</b>.", eliminates: "during" }
          ],
          why: "<i>Nātus</i>, “born, having been born”, from <i>nāscor</i>. English says “born” of people, Latin also of rivers." },
        { id: "c34-ptcs-10", type: "choice", shuffle: true, gap: true,
          prompt: "“I see the ships <u>setting out</u>.”" + GAP_PROMPT,
          words: [n("Nāvēs", "acc", "nāvis"), T(pc("proficīscentēs", "acc", "proficīscor", "setting out", "Nāvēs")), P(v("videō", "videō", "I see"), ".")],
          translation: "I see the ships <b>setting out</b>.",
          options: forms(["proficīscentēs", "proficīscentem", "profectās", "profectūrās"]), answer: "proficīscentēs",
          whyNot: {
            "proficīscentem": "<i>Proficīscentem</i> is for one ship.",
            "profectās": "<i>Profectās</i> is “having set out”: they are gone.",
            "profectūrās": "<i>Profectūrās</i> is “about to set out”: not yet."
          },
          clues: [
            { say: "There is more than one ship.", eliminates: "proficīscentem" },
            { say: "I see them just as they leave.", eliminates: "profectās" }
          ],
          why: "<b>-nt-</b> for “…ing”, <b>-ēs</b> to agree with <i>nāvēs</i>: accusative plural." },
        { id: "c34-ptcs-11", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Having said</u> these things, the queen went away.”" + GAP_PROMPT,
          words: [pr("Haec", "acc", "hic", "these things"), T(pc("locūta", "nom", "loquor", "having said", "rēgīna")), n("rēgīna", "nom", "rēgīna"), P(v("discessit", "discēdō", "went away"), ".")],
          translation: "<b>Having said</b> these things, the queen went away.",
          options: forms(["locūta", "locūtus", "loquēns", "locūtūra"]), answer: "locūta",
          whyNot: {
            "locūtus": "<i>Locūtus</i> would be for a king.",
            "loquēns": "<i>Loquēns</i> is “saying”: she would still be talking.",
            "locūtūra": "<i>Locūtūra</i> is “about to say”."
          },
          clues: [
            { say: "A queen is feminine.", eliminates: "locūtus" },
            { say: "She has finished talking.", eliminates: "loquēns" }
          ],
          why: "<i>Haec locūta</i>: a favorite phrase of the storytellers. The participle is active, so <i>haec</i> can be its object." },
        { id: "c34-ptcs-12", type: "sentence", shuffle: true, prompt: WORDEN_PROMPT,
          words: [n("Mātrem", "acc", "māter"), n("puer", "nom", "puer"), T(pc("secūtūrus", "nom", "sequor", "follow", "puer")), P(v("surgit", "surgō", "gets up"), ".")],
          translation: "The boy, <b>about to follow</b> his mother, gets up.",
          options: meanings([["next", "about to follow"], ["first", "having followed"], ["during", "following"], ["led", "to be followed"]]), answer: "next",
          whyNot: {
            "first": "“Having followed” is <i>secūtus</i>, two letters shorter.",
            "during": "“Following” is <i>sequēns</i>.",
            "led": "“To be followed” is <i>sequendus</i>."
          },
          clues: [
            { say: "Do you see <b>-ūr-</b>?", eliminates: "first" },
            { say: "The gerundive has <b>nd</b>.", eliminates: "led" }
          ],
          why: "<i>Secūtūrus</i>, active in form and in meaning: he is on his feet because he means to follow." },
        { id: "c34-ptcs-13", type: "choice", shuffle: true, prompt: LATIN("The truth must be admitted."),
          options: forms(["Vēritās fatenda est", "Vēritātem fassa est", "Vēritātem fatētur", "Vēritātem fatēbitur"]), answer: "Vēritās fatenda est",
          whyNot: {
            "Vēritātem fassa est": "“She admitted the truth”: a fact of the past.",
            "Vēritātem fatētur": "“She admits the truth”: here somebody does it.",
            "Vēritātem fatēbitur": "“She will admit the truth.” Nothing says “must”."
          },
          clues: [
            { say: "The truth is the subject, so it is nominative.", eliminates: "Vēritātem fatētur" },
            { say: "“Must be” is no future of the indicative.", eliminates: "Vēritātem fatēbitur" }
          ],
          why: "<i>Fatenda</i>, “to be admitted”, agrees with <i>vēritās</i>. With <i>est</i> it is “must be admitted”." },
        { id: "c34-ptcs-14", type: "choice", shuffle: true,
          prompt: "“Having endured the delay”: which participle does a girl need?",
          options: forms(["passa", "passus", "patiēns", "patienda"]), answer: "passa",
          whyNot: {
            "passus": "<i>Passus</i> is for a boy.",
            "patiēns": "<i>Patiēns</i> is “enduring”, at the same time.",
            "patienda": "<i>Patienda</i> is passive: “to be endured”."
          },
          clues: [
            { say: "The delay may have to be endured. The girl did endure it.", eliminates: "patienda" },
            { say: "It is over: “having …”.", eliminates: "patiēns" }
          ],
          why: "<i>Moram passa</i>: “having endured the delay”. The participle comes from the third part, <i>passus sum</i>." }
      ]
    },
    /* ============================ FILE 8 ============================ */
    {
      id: "c34-subj", n: 8, title: "Let Us Follow!", notebook: "c34-subj-2",
      blurb: "Four subjunctives of a deponent, in clauses you know.",
      briefing: [
        { mood: "wave",
          say: "<i>Sequāmur!</i> “Let us follow!” The subjunctive of a deponent has the passive’s endings, and its signs are old friends of yours." },
        { mood: "point", point: "notebook",
          say: "The Notebook shows the present: <i>sequātur</i>, <i>mōliātur</i>, <i>patiātur</i>. The first conjugation has its <b>-e-</b>: <i>hortētur</i>." },
        { mood: "think",
          say: "The imperfect: the shape of an active infinitive, and the ending. <i>Sequere</i>, so <i>sequerētur</i>. <i>Hortāre</i>, so <i>hortārētur</i>." },
        { mood: "search", show: "recap",
          say: "The other two have two words: <i>rogat quid locūtus sit</i>, “what he said”, <i>rogāvit quid locūtus esset</i>, “what he had said”." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "sequāmur: let us follow; hortēmur: with -e-" },
          { k: "verb", text: "sequerētur, hortārētur: the imperfect" },
          { k: "verb", text: "locūtus sit: the perfect" },
          { k: "verb", text: "locūtus esset: the pluperfect" }
        ]
      },
      questions: [
        { id: "c34-subj-1", type: "choice", shuffle: true, prompt: SAYS("Ducem sequāmur!"),
          options: meanings([["let", "Let us follow the leader!"], ["fact", "We follow the leader."], ["soon", "We will follow the leader."], ["you", "Follow (pl.) the leader!"]]), answer: "let",
          whyNot: {
            "fact": "“We follow” is <i>sequimur</i>, with <b>-i-</b>.",
            "soon": "“We will follow” is <i>sequēmur</i>, with <b>-ē-</b>.",
            "you": "“Follow (pl.)!” is <i>sequiminī</i>."
          },
          clues: [
            { say: "The sentence ends in “!”.", eliminates: "fact" },
            { say: "<b>-mur</b> is “we”.", eliminates: "you" }
          ],
          why: "One vowel does it: <i>sequimur</i> now, <i>sequēmur</i> later, <i>sequāmur</i> “let us”." },
        { id: "c34-subj-2", type: "choice", shuffle: true, gap: true,
          prompt: "“She comes <u>to speak</u> with her mother.”" + GAP_PROMPT,
          words: [v("Venit", "veniō", "she comes"), UT(), CUM("cum"), AFTER(n("mātre", "abl", "māter"), "cum"), T(P(dsv("loquātur", "loquor", "she may speak"), "."))],
          translation: "She comes <b>to speak</b> with her mother.",
          options: forms(["loquātur", "loquitur", "loquētur", "loquerētur"]), answer: "loquātur",
          whyNot: {
            "loquitur": "<i>Loquitur</i> is an indicative. After <i>ut</i> it would be “as she speaks”.",
            "loquētur": "<i>Loquētur</i> is a future: “she will speak”.",
            "loquerētur": "<i>Loquerētur</i> goes with a past main verb: “she came”."
          },
          clues: [
            { say: "A purpose has a subjunctive.", eliminates: "loquitur" },
            { say: "She comes now.", eliminates: "loquerētur" }
          ],
          why: "<i>Ut</i>, a purpose, and a present main verb: the present subjunctive, <i>loquātur</i>." },
        { id: "c34-subj-3", type: "choice", shuffle: true, gap: true,
          prompt: "“They came <u>to follow</u> the leader.”" + GAP_PROMPT,
          words: [v("Vēnērunt", "veniō", "they came"), UT(), n("ducem", "acc", "dux"), T(P(dsv("sequerentur", "sequor", "they might follow"), "."))],
          translation: "They came <b>to follow</b> the leader.",
          options: forms(["sequerentur", "sequantur", "sequuntur", "secūtī essent"]), answer: "sequerentur",
          whyNot: {
            "sequantur": "<i>Sequantur</i> goes with “they come”, now.",
            "sequuntur": "<i>Sequuntur</i> is a fact: “they follow”.",
            "secūtī essent": "<i>Secūtī essent</i> is “had followed”. A purpose looks forward."
          },
          clues: [
            { say: "<i>Vēnērunt</i> is past.", eliminates: "sequantur" },
            { say: "They came first, and wanted to follow after that.", eliminates: "secūtī essent" }
          ],
          why: "After a past main verb a purpose has the imperfect subjunctive: <i>sequere</i> and the ending, <i>sequerentur</i>." },
        { id: "c34-subj-4", type: "choice", shuffle: true, gap: true,
          prompt: "“She speaks in such a way that all <u>follow</u>.”" + GAP_PROMPT,
          words: [ITA("Ita"), dv("loquitur", "loquor", "she speaks"), UTR(), pr("omnēs", "nom", "omnis", "all"), T(P(dsv("sequantur", "sequor", "follow"), "."))],
          translation: "She speaks in such a way that all <b>follow</b>.",
          options: forms(["sequantur", "sequuntur", "sequentur", "sequātur"]), answer: "sequantur",
          whyNot: {
            "sequuntur": "<i>Sequuntur</i> is a plain fact. <i>Ita … ut</i> wants a subjunctive.",
            "sequentur": "<i>Sequentur</i> is “they will follow”.",
            "sequātur": "<i>Sequātur</i> is for one, not for all."
          },
          clues: [
            { say: "<i>Omnēs</i> is plural.", eliminates: "sequātur" },
            { say: "“So … that” is followed by no indicative.", eliminates: "sequuntur" }
          ],
          why: "<i>Ita</i> points to the result, <i>ut</i> brings it: <i>sequantur</i>, with the <b>-a-</b> of the subjunctive." },
        { id: "c34-subj-5", type: "choice", shuffle: true, gap: true,
          prompt: "“I ask what the king <u>said</u>.”" + GAP_PROMPT,
          words: [v("Rogō", "rogō", "I ask"), pr("quid", "acc", "quis", "what"), n("rēx", "nom", "rēx"), T(P(dsv("locūtus sit", "loquor", "said"), "."))],
          translation: "I ask what the king <b>said</b>.",
          options: forms(["locūtus sit", "locūtus est", "loquātur", "locūtus esset"]), answer: "locūtus sit",
          whyNot: {
            "locūtus est": "<i>Locūtus est</i> is an indicative. An indirect question has a subjunctive.",
            "loquātur": "<i>Loquātur</i> is “is saying”: the same time.",
            "locūtus esset": "<i>Locūtus esset</i> goes with “I asked”: “had said”."
          },
          clues: [
            { say: "<i>Rogō</i> is “I ask”, now.", eliminates: "locūtus esset" },
            { say: "He said it before I ask.", eliminates: "loquātur" }
          ],
          why: "Asked now about something that is over: the perfect subjunctive. For a deponent: participle and <i>sit</i>." },
        { id: "c34-subj-6", type: "choice", shuffle: true, gap: true,
          prompt: "“I asked who <u>had set out</u>.”" + GAP_PROMPT,
          words: [v("Rogāvī", "rogō", "I asked"), pr("quis", "nom", "quis", "who"), T(P(dsv("profectus esset", "proficīscor", "had set out"), "."))],
          translation: "I asked who <b>had set out</b>.",
          options: forms(["profectus esset", "profectus sit", "profectus erat", "proficīscerētur"]), answer: "profectus esset",
          whyNot: {
            "profectus sit": "<i>Profectus sit</i> goes with “I ask”.",
            "profectus erat": "<i>Profectus erat</i> is “had set out”, but as a plain fact.",
            "proficīscerētur": "<i>Proficīscerētur</i> is “was setting out”: the same time."
          },
          clues: [
            { say: "“I asked” is past.", eliminates: "profectus sit" },
            { say: "An indirect question never has an indicative.", eliminates: "profectus erat" }
          ],
          why: "Past main verb, and the setting out came first: participle and <i>esset</i>, the pluperfect subjunctive." },
        { id: "c34-subj-7", type: "choice", shuffle: true, gap: true,
          prompt: "“When the king <u>was speaking</u>, we were silent.”" + GAP_PROMPT,
          words: [CUMW("Cum"), n("rēx", "nom", "rēx"), T(P(dsv("loquerētur", "loquor", "was speaking"), ",")), P(v("tacēbāmus", "taceō", "we were silent"), ".")],
          translation: "When the king <b>was speaking</b>, we were silent.",
          options: forms(["loquerētur", "loquātur", "loquētur", "locūtus sit"]), answer: "loquerētur",
          whyNot: {
            "loquātur": "<i>Loquātur</i> goes with a present main verb.",
            "loquētur": "<i>Loquētur</i> is a future: “will speak”.",
            "locūtus sit": "<i>Locūtus sit</i> goes with a present main verb too."
          },
          clues: [
            { say: "<i>Tacēbāmus</i> is past. So is the clause.", eliminates: "loquātur" },
            { say: "“Was …ing” is one word.", eliminates: "locūtus sit" }
          ],
          why: "<i>Cum</i> with the situation in the past: the imperfect subjunctive. <i>Loquere</i> and <b>-tur</b>, with a long <b>ē</b>." },
        { id: "c34-subj-8", type: "choice", shuffle: true, gap: true,
          prompt: "“If the boy <u>were trying</u>, I would be glad.”" + GAP_PROMPT,
          words: [SI(), n("puer", "nom", "puer"), T(P(dsv("cōnārētur", "cōnor", "were trying"), ",")), P(sv("gaudērem", "gaudeō", "I would be glad"), ".")],
          translation: "If the boy <b>were trying</b>, I would be glad.",
          options: forms(["cōnārētur", "cōnētur", "cōnātur", "cōnātus esset"]), answer: "cōnārētur",
          whyNot: {
            "cōnētur": "<i>Cōnētur</i> is “should try”, with <i>gaudeam</i>.",
            "cōnātur": "<i>Cōnātur</i> is a fact: “if the boy is trying”.",
            "cōnātus esset": "<i>Cōnātus esset</i> is “had tried”."
          },
          clues: [
            { say: "He is not trying: no fact.", eliminates: "cōnātur" },
            { say: "It is about now, not about yesterday.", eliminates: "cōnātus esset" }
          ],
          why: "Contrary to fact, now: two imperfect subjunctives. <i>Cōnāre</i> hides in <i>cōnārētur</i>." },
        { id: "c34-subj-9", type: "choice", shuffle: true, prompt: SAYSEN("hortor", "let us encourage"),
          options: forms(["hortēmur", "hortāmur", "hortābimur", "hortārēmur"]), answer: "hortēmur",
          whyNot: {
            "hortāmur": "<i>Hortāmur</i> is “we encourage”: the everyday vowel.",
            "hortābimur": "<i>Hortābimur</i> is “we will encourage”.",
            "hortārēmur": "<i>Hortārēmur</i> is the imperfect subjunctive."
          },
          clues: [
            { say: "The first conjugation changes its vowel.", eliminates: "hortāmur" },
            { say: "The future is recognized by its <b>-bi-</b>.", eliminates: "hortābimur" }
          ],
          why: "First conjugation: <b>-ā-</b> turns to <b>-ē-</b>, as in <i>laudēmus</i>. So <i>hortēmur!</i> “let us encourage!”" },
        { id: "c34-subj-10", type: "choice", shuffle: true, prompt: WHATIS("fateātur"),
          options: tms(["ps", "pi", "fi", "is"]), answer: "ps",
          whyNot: {
            "pi": "The present indicative is <i>fatētur</i>.",
            "fi": "The future is <i>fatēbitur</i>.",
            "is": "The imperfect subjunctive is <i>fatērētur</i>."
          },
          clues: [
            { say: "The future of this verb has a <b>b</b>.", eliminates: "fi" },
            { say: "<i>Fatēre</i> does not hide in it.", eliminates: "is" }
          ],
          why: "Second conjugation: <b>-ea-</b>, as in <i>moneātur</i>. <i>Fateātur</i>: “let him admit”, “may admit”." },
        { id: "c34-subj-11", type: "choice", shuffle: true, prompt: SAYSEN("mōlior", "let them build"),
          options: forms(["mōliantur", "mōliuntur", "mōlientur", "mōliātur"]), answer: "mōliantur",
          whyNot: {
            "mōliuntur": "<i>Mōliuntur</i> is “they build”.",
            "mōlientur": "<i>Mōlientur</i> is “they will build”.",
            "mōliātur": "<i>Mōliātur</i> is for one: “let him build”."
          },
          clues: [
            { say: "“Them” is plural.", eliminates: "mōliātur" },
            { say: "<b>-u-</b> is the vowel of a plain fact.", eliminates: "mōliuntur" }
          ],
          why: "Fourth conjugation: <b>-ia-</b>. Three vowels, three meanings: <b>u</b> now, <b>e</b> later, <b>a</b> “let them”." },
        { id: "c34-subj-12", type: "sentence", shuffle: true, prompt: USE_PROMPT,
          words: [EX("Ē"), AFTER(n("casā", "abl", "casa"), "ē"), T(P(dsv("ēgrediāmur", "ēgredior", "let us go out"), "!"))],
          translation: "<b>Let us go out</b> of the house!",
          options: uses(), answer: "juss",
          whyNot: {
            "purp": "There is no <i>ut</i>: this is the main verb.",
            "res": "No “so” stands in the sentence, and no <i>ut</i>.",
            "fact": "“We are going out” is <i>ēgredimur</i>. Here is an <b>-ā-</b>."
          },
          clues: [
            { say: "The sentence has one clause only.", eliminates: "purp" },
            { say: "It ends in “!”.", eliminates: "fact" }
          ],
          why: "A subjunctive as the main verb, with “we”: “let us go out!” The verb goes like <i>capiāmur</i>." },
        { id: "c34-subj-13", type: "choice", shuffle: true, prompt: LATIN("Let us not set out today!"),
          options: forms(["Nē hodiē proficīscāmur!", "Nōlī hodiē proficīscī!", "Hodiē nōn proficīscimur", "Nē hodiē proficīscātur!"]), answer: "Nē hodiē proficīscāmur!",
          whyNot: {
            "Nōlī hodiē proficīscī!": "<i>Nōlī</i> forbids one person: “don’t set out!”",
            "Hodiē nōn proficīscimur": "This is a fact: “we are not setting out”.",
            "Nē hodiē proficīscātur!": "<b>-tur</b> is one other person: “let her not set out!”"
          },
          clues: [
            { say: "“Us” needs the ending <b>-mur</b>.", eliminates: "Nē hodiē proficīscātur!" },
            { say: "It is a wish, not a report.", eliminates: "Hodiē nōn proficīscimur" }
          ],
          why: "“Let us not” is <i>nē</i> and the present subjunctive: <i>nē proficīscāmur!</i>" },
        { id: "c34-subj-14", type: "choice", shuffle: true, prompt: HALF("sī mē secūtus essēs"),
          options: meanings([["unreal", "if you (sg.) had followed me"], ["pale", "if you (sg.) should follow me"], ["today", "if you (sg.) were following me"], ["plain", "if you (sg.) follow me"]]), answer: "unreal",
          whyNot: {
            "pale": "“Should follow” is <i>sequāris</i>.",
            "today": "“Were following” is <i>sequerēris</i>.",
            "plain": "“If you (sg.) follow” is <i>sī sequeris</i> or <i>sī sequēris</i>."
          },
          clues: [
            { say: "Two words, and one is a participle.", eliminates: "plain" },
            { say: "<i>Essēs</i> is no present subjunctive.", eliminates: "pale" }
          ],
          why: "The pluperfect subjunctive after <i>sī</i>: it did not happen. “If you had followed me, …”" }
      ]
    },
    /* ============================ FILE 9 ============================ */
    {
      id: "c34-semi", n: 9, title: "To Dare and to Rejoice", notebook: "c34-semi-deponents",
      blurb: "Audeō and gaudeō: active today, deponent in the past.",
      briefing: [
        { mood: "wave",
          say: "<i>Audeō</i>, “I dare”: an ordinary verb, you thought, since chapter 7. Then look at its third part once more: <i>ausus sum</i>!" },
        { mood: "point",
          say: "It is a semi-deponent, half a deponent. Its present system looks active. Its perfect system has a participle and <i>sum</i>." },
        { mood: "think", point: "notebook",
          say: "In the Notebook you see both halves: <i>gaudet</i>, “rejoices”, but <i>gāvīsa est</i>, “she rejoiced”. The meaning is active all the time." },
        { mood: "search", show: "recap",
          say: "There are only a few such verbs, and you know two: <i>audeō</i> and <i>gaudeō</i>. The participle agrees, as ever: <i>puella ausa est</i>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "audeō, audēre, ausus sum: dare" },
          { k: "verb", text: "gaudeō, gaudēre, gāvīsus sum: rejoice" },
          { k: "verb", text: "audet: dares; ausus est: he dared" },
          { k: "verb", text: "ausus: having dared" }
        ]
      },
      questions: [
        { id: "c34-semi-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailor <u>dares</u> to sail alone.”" + GAP_PROMPT,
          words: [n("Nauta", "nom", "nauta"), A(pr("sōlus", "nom", "sōlus", "alone"), "Nauta"), inf("nāvigāre", "nāvigō", "to sail"), T(P(v("audet", "audeō", "dares"), "."))],
          translation: "The sailor <b>dares</b> to sail alone.",
          options: forms(["audet", "audit", "audēbit", "ausus est"]), answer: "audet",
          whyNot: {
            "audit": "<i>Audit</i> is “hears”, from <i>audiō</i>. One letter makes another verb.",
            "audēbit": "<i>Audēbit</i> is “will dare”.",
            "ausus est": "<i>Ausus est</i> is “dared”: it is over."
          },
          clues: [
            { say: "He dares it now.", eliminates: "ausus est" },
            { say: "He does not hear anything.", eliminates: "audit" }
          ],
          why: "In the present, <i>audeō</i> goes like <i>moneō</i>: <i>audet</i>. Nothing shows yet that it is half a deponent." },
        { id: "c34-semi-2", type: "choice", shuffle: true, prompt: THIRD("audeō, audēre"),
          options: forms(["ausus sum", "ūsus sum", "audīvī", "āctus sum"]), answer: "ausus sum",
          whyNot: {
            "ūsus sum": "<i>Ūsus sum</i> belongs to <i>ūtor</i>: “I used”.",
            "audīvī": "<i>Audīvī</i> belongs to <i>audiō</i>: “I heard”.",
            "āctus sum": "<i>Āctus sum</i> is a passive of <i>agō</i>: “I was led”."
          },
          clues: [
            { say: "“I heard” is another verb.", eliminates: "audīvī" },
            { say: "The word begins like <i>audeō</i>.", eliminates: "ūsus sum" }
          ],
          why: "<i>Audeō, audēre, ausus sum</i>. An “audacious” person is one who dares." },
        { id: "c34-semi-3", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Fīlia", "nom", "fīlia"), inf("loquī", "loquor", "to speak"), T(P(vq("ausa est", "audeō", "dare", "deponent"), "."))],
          translation: "The daughter <b>dared</b> to speak.",
          options: meanings([["brave", "dared"], ["forced", "was dared"], ["today", "dares"], ["before", "had dared"]]), answer: "brave",
          whyNot: {
            "forced": "The form looks passive, but nobody does anything to her.",
            "today": "“Dares” is <i>audet</i>, one word.",
            "before": "“Had dared” is <i>ausa erat</i>."
          },
          clues: [
            { say: "<i>Est</i> is not <i>erat</i>.", eliminates: "before" },
            { say: "A participle with <i>est</i> is no present.", eliminates: "today" }
          ],
          why: "<i>Ausa est</i> from <i>audeō</i>: “she dared”. Here the verb is a deponent: passive shape, active meaning." },
        { id: "c34-semi-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The mother <u>rejoiced</u> with her son.”" + GAP_PROMPT,
          words: [n("Māter", "nom", "māter"), CUM(), AFTER(n("fīliō", "abl", "fīlius"), "cum"), T(P(dv("gāvīsa est", "gaudeō", "rejoiced"), "."))],
          translation: "The mother <b>rejoiced</b> with her son.",
          options: forms(["gāvīsa est", "gāvīsus est", "gaudet", "gāvīsa erat"]), answer: "gāvīsa est",
          whyNot: {
            "gāvīsus est": "<i>Gāvīsus</i> is masculine: a father, not a mother.",
            "gaudet": "<i>Gaudet</i> is “rejoices”, now.",
            "gāvīsa erat": "<i>Gāvīsa erat</i> is “had rejoiced”: too early."
          },
          clues: [
            { say: "The one who rejoiced is a woman.", eliminates: "gāvīsus est" },
            { say: "It is told of the past.", eliminates: "gaudet" }
          ],
          why: "<i>Gaudeō, gaudēre, gāvīsus sum</i>. The participle agrees with <i>māter</i>: <i>gāvīsa</i>." },
        { id: "c34-semi-5", type: "sentence", shuffle: true, prompt: KIND_PROMPT,
          words: [n("Discipulus", "nom", "discipulus"), inf("rogāre", "rogō", "to ask"), T(P(dv("ausus est", "audeō", "dared"), "."))],
          translation: "The student <b>dared</b> to ask.",
          options: verbkinds(), answer: "smi",
          whyNot: {
            "act": "The meaning is active, but the form has a participle and <i>est</i>.",
            "dep": "Only this half of it. In the present it is <i>audet</i>, an active form.",
            "pas": "The student is not dared by anyone. He dares."
          },
          clues: [
            { say: "Its present is <i>audeō</i>, in <b>-ō</b>.", eliminates: "dep" },
            { say: "“To ask” says what he dared to do.", eliminates: "pas" }
          ],
          why: "<i>Audeō, audēre, ausus sum</i>: two active parts, and one with <i>sum</i>. That is a semi-deponent." },
        { id: "c34-semi-6", type: "choice", shuffle: true,
          prompt: "<i>Puellae … sunt</i>: which participle of <i>gaudeō</i> fits?",
          options: forms(["gāvīsae", "gāvīsī", "gāvīsa", "gāvīsās"]), answer: "gāvīsae",
          whyNot: {
            "gāvīsī": "<i>Gāvīsī</i> is masculine: boys.",
            "gāvīsa": "<i>Gāvīsa</i> goes with one girl and <i>est</i>.",
            "gāvīsās": "<i>Gāvīsās</i> is accusative. The subject is nominative."
          },
          clues: [
            { say: "<i>Sunt</i> is plural.", eliminates: "gāvīsa" },
            { say: "Girls ask for a feminine form.", eliminates: "gāvīsī" }
          ],
          why: "<i>Puellae gāvīsae sunt</i>: “the girls rejoiced”. The participle has the case, number and gender of the subject." },
        { id: "c34-semi-7", type: "choice", shuffle: true, prompt: SAYSEN("audeō", "we had dared"),
          options: forms(["ausī erāmus", "ausī sumus", "audēbāmus", "ausī erimus"]), answer: "ausī erāmus",
          whyNot: {
            "ausī sumus": "<i>Ausī sumus</i> is “we dared, we have dared”.",
            "audēbāmus": "<i>Audēbāmus</i> is “we used to dare”.",
            "ausī erimus": "<i>Ausī erimus</i> is “we will have dared”."
          },
          clues: [
            { say: "“Had” takes the past of <i>sum</i>.", eliminates: "ausī sumus" },
            { say: "It lies in the past, not in the future.", eliminates: "ausī erimus" }
          ],
          why: "The whole perfect system has two words: <i>ausī sumus, ausī erāmus, ausī erimus</i>." },
        { id: "c34-semi-8", type: "choice", shuffle: true, prompt: SAYSEN("audeō", "to have dared"),
          options: forms(["ausus esse", "audēre", "ausūrus esse", "ausus est"]), answer: "ausus esse",
          whyNot: {
            "audēre": "<i>Audēre</i> is “to dare”.",
            "ausūrus esse": "<i>Ausūrus esse</i> is “to be going to dare”.",
            "ausus est": "<i>Ausus est</i> is “he dared”: it has a person."
          },
          clues: [
            { say: "“To …” wants <i>esse</i>.", eliminates: "ausus est" },
            { say: "“To have …” is the perfect, so two words.", eliminates: "audēre" }
          ],
          why: "The perfect infinitive belongs to the deponent half: <i>ausus esse</i>, like <i>secūtus esse</i>." },
        { id: "c34-semi-9", type: "choice", shuffle: true, prompt: SAYS("puella venīre ausa"),
          options: meanings([["first", "a girl who dared to come"], ["during", "a girl who is daring to come"], ["next", "a girl who will dare to come"], ["fact", "The girl dared to come."]]), answer: "first",
          whyNot: {
            "during": "“Daring” is the present participle, <i>audēns</i>.",
            "next": "The future participle is <i>ausūra</i>.",
            "fact": "For a whole sentence <i>est</i> is missing."
          },
          clues: [
            { say: "There is no <i>est</i>.", eliminates: "fact" },
            { say: "The participle has no <b>-ūr-</b>.", eliminates: "next" }
          ],
          why: "<i>Ausa</i>, “having dared”, stands beside <i>puella</i> like an adjective: “a girl who dared”." },
        { id: "c34-semi-10", type: "choice", shuffle: true, prompt: SAYS("Quis mē sequī ausus est?"),
          options: meanings([["past", "Who dared to follow me?"], ["today", "Who dares to follow me?"], ["soon", "Who will dare to follow me?"], ["whom", "Whom did I dare to follow?"]]), answer: "past",
          whyNot: {
            "today": "“Dares” is <i>audet</i>.",
            "soon": "“Will dare” is <i>audēbit</i>.",
            "whom": "<i>Quis</i> is the subject. “Whom” is <i>quem</i>."
          },
          clues: [
            { say: "<i>Quis</i> is nominative.", eliminates: "whom" },
            { say: "<i>Ausus est</i> has a participle: not the future.", eliminates: "soon" }
          ],
          why: "<i>Ausus est</i> is “dared”, <i>sequī</i> is “to follow”, and <i>mē</i> is its object." },
        { id: "c34-semi-11", type: "choice", shuffle: true, gap: true,
          prompt: "“On that day all <u>were rejoicing</u>.”" + GAP_PROMPT,
          words: [A(pr("Eō", "abl", "is", "that"), "diē"), n("diē", "abl", "diēs"), pr("omnēs", "nom", "omnis", "all"), T(P(v("gaudēbant", "gaudeō", "were rejoicing"), "."))],
          translation: "On that day all <b>were rejoicing</b>.",
          options: forms(["gaudēbant", "gāvīsī sunt", "gaudent", "gaudēbunt"]), answer: "gaudēbant",
          whyNot: {
            "gāvīsī sunt": "<i>Gāvīsī sunt</i> is “rejoiced”: the perfect.",
            "gaudent": "<i>Gaudent</i> is “rejoice”, now.",
            "gaudēbunt": "<i>Gaudēbunt</i> is “will rejoice”."
          },
          clues: [
            { say: "“Were …ing” has the sign <b>-bā-</b>, or short <b>-ba-</b>.", eliminates: "gāvīsī sunt" },
            { say: "That day is over.", eliminates: "gaudēbunt" }
          ],
          why: "The imperfect belongs to the present system, and there a semi-deponent looks active: <i>gaudēbant</i>." },
        { id: "c34-semi-12", type: "choice", shuffle: true, prompt: LATIN("She does not dare to go out."),
          options: forms(["Ēgredī nōn audet", "Ēgredī nōn ausa est", "Ēgredī nōn audēbat", "Audēre nōn vult"]), answer: "Ēgredī nōn audet",
          whyNot: {
            "Ēgredī nōn ausa est": "“She did not dare to go out”: the past.",
            "Ēgredī nōn audēbat": "<b>-bā-</b> is “was not daring”.",
            "Audēre nōn vult": "“She does not want to dare.”"
          },
          clues: [
            { say: "She stays in now, not yesterday.", eliminates: "Ēgredī nōn ausa est" },
            { say: "“Go out” has to be in the sentence.", eliminates: "Audēre nōn vult" }
          ],
          why: "<i>Ēgredī</i> is the infinitive of a deponent, <i>audet</i> the present of a semi-deponent." },
        { id: "c34-semi-13", type: "choice", shuffle: true, gap: true,
          prompt: "“I asked why the king <u>had rejoiced</u>.”" + GAP_PROMPT,
          words: [v("Rogāvī", "rogō", "I asked"), CUR("cūr"), n("rēx", "nom", "rēx"), T(P(dsv("gāvīsus esset", "gaudeō", "had rejoiced"), "."))],
          translation: "I asked why the king <b>had rejoiced</b>.",
          options: forms(["gāvīsus esset", "gāvīsus sit", "gāvīsus erat", "gaudēret"]), answer: "gāvīsus esset",
          whyNot: {
            "gāvīsus sit": "<i>Gāvīsus sit</i> goes with “I ask”.",
            "gāvīsus erat": "<i>Gāvīsus erat</i> is an indicative.",
            "gaudēret": "<i>Gaudēret</i> is “was rejoicing”: the same time."
          },
          clues: [
            { say: "<i>Rogāvī</i> is past.", eliminates: "gāvīsus sit" },
            { say: "He rejoiced first, and then I asked.", eliminates: "gaudēret" }
          ],
          why: "The pluperfect subjunctive of an indirect question: the participle and <i>esset</i>." },
        { id: "c34-semi-14", type: "choice", shuffle: true,
          prompt: "Where does <i>audeō</i> look like a passive?",
          options: meanings([["past", "in “I dared, I had dared”"], ["today", "in “I dare”"], ["during", "in “I was daring”"], ["soon", "in “I will dare”"]]), answer: "past",
          whyNot: {
            "today": "“I dare” is <i>audeō</i>: an active form.",
            "during": "“I was daring” is <i>audēbam</i>: an active form.",
            "soon": "“I will dare” is <i>audēbō</i>: an active form."
          },
          clues: [
            { say: "The first part of the entry ends in <b>-ō</b>.", eliminates: "today" },
            { say: "<i>Audēbam</i> has the ending of <i>monēbam</i>.", eliminates: "during" }
          ],
          why: "Only the perfect system has the participle and <i>sum</i>: <i>ausus sum, ausus eram, ausus erō</i>." }
      ]
    },
    /* ============================ FILE 10 ============================ */
    {
      id: "c34-which", n: 10, title: "To Follow or to Be Led", notebook: "c34-voices",
      blurb: "Two look-alikes: the deponent and the real passive.",
      briefing: [
        { mood: "wave",
          say: "<i>Sequitur</i> and <i>dūcitur</i>: the same ending, and yet one person follows and the other is led. How do you tell them apart?" },
        { mood: "point", point: "notebook",
          say: "Ask the entry first; the Notebook sets them side by side. <i>Dūcō</i> has active parts: <i>dūcitur</i> is a real passive. <i>Sequor</i> has none." },
        { mood: "think",
          say: "The sentence helps too. A deponent can have an object: <i>mē sequitur</i>. A real passive often names a doer: <i>ā mātre dūcitur</i>." },
        { mood: "search", show: "recap",
          say: "The look of the form alone tells you nothing. Entry first, then the words around it. Ready? Here they come, all mixed." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "active parts in the entry: a real passive" },
          { k: "verb", text: "no active parts: a deponent" },
          { k: "verb", text: "an object beside it: an active meaning" },
          { k: "verb", text: "ā or ab with a person: a real passive" }
        ]
      },
      questions: [
        { id: "c34-which-1", type: "sentence", shuffle: true, prompt: KIND_PROMPT,
          words: [n("Frāter", "nom", "frāter"), pr("mē", "acc", "ego", "me"), T(P(dv("sequitur", "sequor", "follows"), "."))],
          translation: "My brother <b>follows</b> me.",
          options: verbkinds(), answer: "dep",
          whyNot: {
            "act": "An active form would end in <b>-t</b>.",
            "pas": "Then he would be followed. But <i>mē</i> is an object.",
            "smi": "A semi-deponent looks active in the present, like <i>audet</i>."
          },
          clues: [
            { say: "The sentence has an object: <i>mē</i>.", eliminates: "pas" },
            { say: "The verb ends in <b>-tur</b>.", eliminates: "act" }
          ],
          why: "<i>Sequor, sequī, secūtus sum</i>: no active part at all, and yet he does something. A deponent." },
        { id: "c34-which-2", type: "sentence", shuffle: true, prompt: KIND_PROMPT,
          words: [S(n("Soror", "nom", "soror")), A(pr("parva", "nom", "parvus", "little"), "Soror"), AB("ā"), AFTER(n("frātre", "abl", "frāter"), "ā"), T(P(pv("dūcitur", "dūcō", "is led"), "."))],
          translation: "The little sister <b>is led</b> by her brother.",
          options: verbkinds(), answer: "pas",
          whyNot: {
            "act": "An active form would end in <b>-t</b>: <i>dūcit</i>.",
            "dep": "The entry is <i>dūcō, dūcere, dūxī</i>: all active parts.",
            "smi": "Those are <i>audeō</i> and <i>gaudeō</i>, and only in the past."
          },
          clues: [
            { say: "<i>Ā frātre</i> tells who does it. His sister does nothing.", eliminates: "act" },
            { say: "“I lead” is <i>dūcō</i>, in <b>-ō</b>.", eliminates: "dep" }
          ],
          why: "<i>Dūcō</i> has active forms, so its <b>-tur</b> is a real passive. The brother leads, his sister is led." },
        { id: "c34-which-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The students <u>are praised</u> by their teacher.”" + GAP_PROMPT,
          words: [S(n("Discipulī", "nom", "discipulus")), AB("ā"), AFTER(n("magistrā", "abl", "magister", { g: "teacher" }), "ā"), T(P(pv("laudantur", "laudō", "are praised"), "."))],
          translation: "The students <b>are praised</b> by their teacher.",
          options: forms(["laudantur", "hortantur", "laudant", "laudātī sunt"]), answer: "laudantur",
          whyNot: {
            "hortantur": "<i>Hortantur</i> is “encourage”: the students would do it.",
            "laudant": "<i>Laudant</i> is “praise”: active.",
            "laudātī sunt": "<i>Laudātī sunt</i> is “were praised”: it is over."
          },
          clues: [
            { say: "The teacher does it, not the students.", eliminates: "laudant" },
            { say: "It happens now.", eliminates: "laudātī sunt" }
          ],
          why: "“Are …ed” is a real passive, and only a verb with active forms has one: <i>laudō</i>, so <i>laudantur</i>." },
        { id: "c34-which-4", type: "sentence", shuffle: true, prompt: KIND_PROMPT,
          words: [n("Cīvēs", "nom", "cīvis"), A(pr("omnēs", "nom", "omnis", "all"), "Cīvēs"), T(P(dv("gāvīsī sunt", "gaudeō", "rejoiced"), "."))],
          translation: "All the citizens <b>rejoiced</b>.",
          options: verbkinds(), answer: "smi",
          whyNot: {
            "act": "An active perfect is one word, like <i>monuērunt</i>.",
            "dep": "A deponent has no active part, but here you know <i>gaudent</i>.",
            "pas": "Nobody does anything to the citizens."
          },
          clues: [
            { say: "The verb has two words.", eliminates: "act" },
            { say: "“They rejoice” is <i>gaudent</i>, in <b>-nt</b>.", eliminates: "dep" }
          ],
          why: "<i>Gaudent</i>, but <i>gāvīsī sunt</i>: active in the present, a participle and <i>sum</i> in the past." },
        { id: "c34-which-5", type: "choice", shuffle: true, prompt: "Which of these is a real passive?",
          options: forms(["ductus est", "secūtus est", "profectus est", "locūtus est"]), answer: "ductus est",
          whyNot: {
            "secūtus est": "<i>Secūtus est</i>, from <i>sequor</i>, is “he followed”.",
            "profectus est": "<i>Profectus est</i>, from <i>proficīscor</i>, is “he set out”.",
            "locūtus est": "<i>Locūtus est</i>, from <i>loquor</i>, is “he spoke”."
          },
          clues: [
            { say: "“He spoke” is something he did himself.", eliminates: "locūtus est" },
            { say: "<i>Sequor</i> has no active forms.", eliminates: "secūtus est" }
          ],
          why: "<i>Dūcō, dūcere, dūxī, ductum</i>: “I lead”. So <i>ductus est</i> is “he was led”." },
        { id: "c34-which-6", type: "sentence", shuffle: true, prompt: KIND_PROMPT,
          words: [n("Pater", "nom", "pater"), n("fīliōs", "acc", "fīlius"), AD("ad"), AFTER(n("mare", "acc", "mare"), "ad"), T(P(v("dūcit", "dūcō", "leads"), "."))],
          translation: "The father <b>leads</b> his sons to the sea.",
          options: verbkinds(), answer: "act",
          whyNot: {
            "dep": "A deponent would have an ending like <b>-tur</b>.",
            "pas": "The passive is <i>dūcitur</i>, “is led”.",
            "smi": "Those are only <i>audeō</i> and <i>gaudeō</i>."
          },
          clues: [
            { say: "The ending is a plain <b>-t</b>.", eliminates: "dep" },
            { say: "The father does it himself.", eliminates: "pas" }
          ],
          why: "Active ending, active meaning: <i>dūcit</i>, “leads”. Beside it, <i>dūcitur</i> would be “is led”." },
        { id: "c34-which-7", type: "choice", shuffle: true, prompt: SAYS("Ā patre ductus est"),
          options: meanings([["gets", "He was led by his father."], ["gives", "He led his father."], ["after", "He followed his father."], ["dad", "His father was led."]]), answer: "gets",
          whyNot: {
            "gives": "“He led” is active: <i>dūxit</i>.",
            "after": "“He followed” is <i>secūtus est</i>, with <i>patrem</i>.",
            "dad": "<i>Ā patre</i>, “by his father”, is not the subject."
          },
          clues: [
            { say: "<i>Ā</i> with a person means “by”.", eliminates: "dad" },
            { say: "<i>Dūcō</i> is not <i>sequor</i>.", eliminates: "after" }
          ],
          why: "A real passive: <i>dūcō</i> has active forms, and <i>ā patre</i> names the person who leads." },
        { id: "c34-which-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The queen <u>encourages</u> the sailors.”" + GAP_PROMPT,
          words: [n("Rēgīna", "nom", "rēgīna"), n("nautās", "acc", "nauta"), T(P(dv("hortātur", "hortor", "encourages"), "."))],
          translation: "The queen <b>encourages</b> the sailors.",
          options: forms(["hortātur", "laudātur", "hortantur", "hortāta est"]), answer: "hortātur",
          whyNot: {
            "laudātur": "<i>Laudātur</i> is “is praised”: a real passive.",
            "hortantur": "<i>Hortantur</i> is plural: “they encourage”.",
            "hortāta est": "<i>Hortāta est</i> is “encouraged”: it is over."
          },
          clues: [
            { say: "The queen is one person.", eliminates: "hortantur" },
            { say: "She does it. <i>Nautās</i> is the object.", eliminates: "laudātur" }
          ],
          why: "<i>Hortor</i> is a deponent, so <i>hortātur</i> can have an object: “encourages the sailors”." },
        { id: "c34-which-9", type: "choice", shuffle: true, prompt: "Which infinitive is a real passive?",
          options: forms(["laudārī", "hortārī", "cōnārī", "arbitrārī"]), answer: "laudārī",
          whyNot: {
            "hortārī": "<i>Hortārī</i> is “to encourage”.",
            "cōnārī": "<i>Cōnārī</i> is “to try”.",
            "arbitrārī": "<i>Arbitrārī</i> is “to think”."
          },
          clues: [
            { say: "“To try” is active in meaning.", eliminates: "cōnārī" },
            { say: "<i>Hortor</i>, <i>hortārī</i>: its entry has no active part.", eliminates: "hortārī" }
          ],
          why: "<i>Laudāre</i>, “to praise”, has a passive beside it: <i>laudārī</i>, “to be praised”. The other three are deponents." },
        { id: "c34-which-10", type: "sentence", shuffle: true, prompt: WORDEN_PROMPT,
          words: [n("Puella", "nom", "puella"), inf("sequī", "sequor", "to follow"), P(v("vult", "volō", "wants"), ","), x("nōn", "nōn", "not"), T(P(inf("dūcī", "dūcō", "to lead; to be led"), "."))],
          translation: "The girl wants to follow, not <b>to be led</b>.",
          options: meanings([["gets", "to be led"], ["gives", "to lead"], ["done", "to have been led"], ["other", "to follow"]]), answer: "gets",
          whyNot: {
            "gives": "“To lead” is <i>dūcere</i>.",
            "done": "“To have been led” is two words: <i>ductus esse</i>.",
            "other": "“To follow” is <i>sequī</i>. It stands before <i>vult</i>."
          },
          clues: [
            { say: "The active infinitive ends in <b>-re</b>.", eliminates: "gives" },
            { say: "<i>Dūcō</i> is not <i>sequor</i>.", eliminates: "other" }
          ],
          why: "<i>Sequī</i> and <i>dūcī</i> look alike. Only <i>dūcō</i> has active forms, so only <i>dūcī</i> is passive in meaning." },
        { id: "c34-which-11", type: "sentence", shuffle: true, prompt: KIND_PROMPT,
          words: [n("Rosa", "nom", "rosa"), x("sine", "sine", "without"), AFTER(n("aquā", "abl", "aqua"), "sine"), T(P(dv("moritur", "morior", "dies"), "."))],
          translation: "A rose <b>dies</b> without water.",
          options: verbkinds(), answer: "dep",
          whyNot: {
            "act": "An active form would end in <b>-t</b>.",
            "pas": "“Dies” is no “is …ed”: nobody does it to the rose.",
            "smi": "The first part is <i>morior</i>: no active form there."
          },
          clues: [
            { say: "The entry: <i>morior, morī, mortuus sum</i>.", eliminates: "smi" },
            { say: "“Dies” is what the rose does itself.", eliminates: "pas" }
          ],
          why: "There is no object here and no doer, so only the entry can tell: <i>morior</i>, a deponent." },
        { id: "c34-which-12", type: "choice", shuffle: true, prompt: SAYS("puer ā mātre ductus"),
          options: meanings([["gets", "a boy led by his mother"], ["gives", "a boy leading his mother"], ["after", "a boy who followed his mother"], ["next", "a boy about to lead his mother"]]), answer: "gets",
          whyNot: {
            "gives": "“Leading” is <i>dūcēns</i>.",
            "after": "That is a deponent: <i>puer mātrem secūtus</i>.",
            "next": "“About to lead” is <i>ductūrus</i>."
          },
          clues: [
            { say: "The participle belongs to <i>dūcō</i>.", eliminates: "after" },
            { say: "It has no <b>-ūr-</b>.", eliminates: "next" }
          ],
          why: "<i>Ductus</i>: “led”, passive. <i>Secūtus</i>: “having followed”, active. The same shape, two meanings." },
        { id: "c34-which-13", type: "choice", shuffle: true,
          prompt: "<i>Hortātur</i>, <i>laudātur</i>: what tells you which is the deponent?",
          options: meanings([["entry", "the entry of the verb"], ["ending", "the ending of the form"], ["place", "the place in the sentence"], ["count", "the number of its subject"]]), answer: "entry",
          whyNot: {
            "ending": "Both end in <b>-ātur</b>.",
            "place": "Both can stand at the end.",
            "count": "Both are singular."
          },
          clues: [
            { say: "The two forms end alike.", eliminates: "ending" },
            { say: "One subject each: that is no help.", eliminates: "count" }
          ],
          why: "<i>Laudō, laudāre</i> has active parts. <i>Hortor, hortārī</i> has none. Learn the entry, and you know." },
        { id: "c34-which-14", type: "choice", shuffle: true, prompt: LATIN("We are being followed by no one."),
          options: forms(["Nēmō nōs sequitur", "Nēminem sequimur", "Nēmō nōs dūcit", "Nēmō nōbīs loquitur"]), answer: "Nēmō nōs sequitur",
          whyNot: {
            "Nēminem sequimur": "“We follow no one”: the wrong way round.",
            "Nēmō nōs dūcit": "“No one leads us”: another verb.",
            "Nēmō nōbīs loquitur": "“No one speaks to us.”"
          },
          clues: [
            { say: "“Follow” is <i>sequor</i>.", eliminates: "Nēmō nōs dūcit" },
            { say: "In Latin “no one” becomes the subject.", eliminates: "Nēminem sequimur" }
          ],
          why: "A deponent has no passive. So Latin turns the sentence round: “No one follows us.”" }
      ]
    },
    /* ============================ FILE 11 ============================ */
    {
      id: "c34-able", n: 11, title: "Use It, Enjoy It, Eat It", notebook: "c34-ablative",
      blurb: "Five deponents that want an ablative, no accusative.",
      briefing: [
        { mood: "wave",
          say: "“I use a book”: you expect <i>librum</i>. But the Romans say <i>librō ūtor</i>, “I help myself with a book”. That is an ablative!" },
        { mood: "point", point: "notebook",
          say: "Five deponents do this: <i>ūtor</i>, use; <i>fruor</i>, enjoy; <i>fungor</i>, perform; <i>potior</i>, get possession of; <i>vēscor</i>, eat." },
        { mood: "think",
          say: "It is the ablative of means you know: with a book, with peace, with fruit. English hears an object, Latin hears a tool." },
        { mood: "search", show: "recap",
          say: "All other verbs keep their accusative: <i>librum habet</i>, but <i>librō ūtitur</i>. And <i>sequor</i>, <i>hortor</i>, <i>patior</i> do too: <i>mē sequitur</i>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "ūtor: librō ūtitur, uses a book" },
          { k: "verb", text: "fruor: pāce fruitur, enjoys peace" },
          { k: "verb", text: "fungor: officiō fungitur, does a duty" },
          { k: "verb", text: "potior: nāve potītur, gets a ship" },
          { k: "verb", text: "vēscor: frūctū vēscitur, eats fruit" }
        ]
      },
      questions: [
        { id: "c34-able-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl uses <u>the book</u>.”" + GAP_PROMPT,
          words: [n("Puella", "nom", "puella"), T(GOES(n("librō", "abl", "liber"), "ūtor")), P(dv("ūtitur", "ūtor", "uses"), ".")],
          translation: "The girl uses <b>the book</b>.",
          options: forms(["librō", "librum", "librī", "librīs"]), answer: "librō",
          whyNot: {
            "librum": "<i>Librum</i> is accusative. <i>Ūtor</i> does not take it.",
            "librī": "<i>Librī</i> is “of the book” or “books”.",
            "librīs": "<i>Librīs</i> is plural: more than one book."
          },
          clues: [
            { say: "It is one book.", eliminates: "librīs" },
            { say: "<i>Ūtor</i> says: I help myself with something.", eliminates: "librum" }
          ],
          why: "<i>Ūtor</i> takes the ablative: <i>librō ūtitur</i>, “she helps herself with the book”, so “uses the book”." },
        { id: "c34-able-2", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Cīvēs", "nom", "cīvis"), T(GOES(n("pāce", "abl", "pāx"), "fruor")), A(pr("longā", "abl", "longus", "long"), "pāce"), P(dv("fruuntur", "fruor", "enjoy"), ".")],
          translation: "The citizens enjoy a long <b>peace</b>.",
          options: cases(["abl", "acc", "dat", "gen"]), answer: "abl",
          whyNot: {
            "acc": "In English it is an object. The accusative would be <i>pācem</i>.",
            "dat": "“To, for peace” is <i>pācī</i>.",
            "gen": "“Of peace” is <i>pācis</i>."
          },
          clues: [
            { say: "The ending is no <b>-em</b>.", eliminates: "acc" },
            { say: "It is not “to peace” or “for peace”.", eliminates: "dat" }
          ],
          why: "<i>Fruor</i>, “enjoy”, is one of the five: <i>pāce fruuntur</i>. The adjective <i>longā</i> stands in the same case." },
        { id: "c34-able-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The soldier performs <u>his duty</u>.”" + GAP_PROMPT,
          words: [n("Mīles", "nom", "mīles"), T(GOES(n("officiō", "abl", "officium", { g: "his duty" }), "fungor")), P(dv("fungitur", "fungor", "performs"), ".")],
          translation: "The soldier performs <b>his duty</b>.",
          options: forms(["officiō", "officium", "officiī", "officia"]), answer: "officiō",
          whyNot: {
            "officium": "<i>Officium</i> is accusative. <i>Fungor</i> does not take it.",
            "officiī": "<i>Officiī</i> is “of a duty”.",
            "officia": "<i>Officia</i> is plural: “duties”."
          },
          clues: [
            { say: "It is one duty.", eliminates: "officia" },
            { say: "“Of a duty” has <b>-ī</b>.", eliminates: "officiī" }
          ],
          why: "<i>Fungor</i>, “perform”, takes the ablative: <i>officiō fungitur</i>. A “function” is a duty that is done." },
        { id: "c34-able-4", type: "choice", shuffle: true, gap: true,
          prompt: "“They <u>got possession of</u> the ship.”" + GAP_PROMPT,
          words: [GOES(n("Nāve", "abl", "nāvis"), "potior"), T(P(dv("potītī sunt", "potior", "they got possession of"), "."))],
          translation: "They <b>got possession of</b> the ship.",
          options: forms(["potītī sunt", "secūtī sunt", "passī sunt", "ūsī sunt"]), answer: "potītī sunt",
          whyNot: {
            "secūtī sunt": "<i>Secūtī sunt</i> is “followed”, and it wants <i>nāvem</i>.",
            "passī sunt": "<i>Passī sunt</i> is “endured”, and it wants <i>nāvem</i>.",
            "ūsī sunt": "<i>Ūsī sunt</i> is “used”. It takes an ablative too, but it is another verb."
          },
          clues: [
            { say: "<i>Nāve</i> is ablative: here stands one of the five.", eliminates: "secūtī sunt" },
            { say: "Now the ship is theirs. That is more than using it.", eliminates: "ūsī sunt" }
          ],
          why: "<i>Potior, potīrī, potītus sum</i>: “get possession of”. It goes with the ablative <i>nāve</i>." },
        { id: "c34-able-5", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>We were eating</u> a good dinner.”" + GAP_PROMPT,
          words: [GOES(n("Cēnā", "abl", "cēna"), "vēscor"), A(pr("bonā", "abl", "bonus", "good"), "Cēnā"), T(P(dv("vēscēbāmur", "vēscor", "we were eating"), "."))],
          translation: "<b>We were eating</b> a good dinner.",
          options: forms(["vēscēbāmur", "fruēbāmur", "ūtēbāmur", "loquēbāmur"]), answer: "vēscēbāmur",
          whyNot: {
            "fruēbāmur": "<i>Fruēbāmur</i> is “we were enjoying”.",
            "ūtēbāmur": "<i>Ūtēbāmur</i> is “we were using”.",
            "loquēbāmur": "<i>Loquēbāmur</i> is “we were speaking”."
          },
          clues: [
            { say: "Our mouths were busy, but not with words.", eliminates: "loquēbāmur" },
            { say: "To enjoy a dinner is not yet to eat it.", eliminates: "fruēbāmur" }
          ],
          why: "<i>Vēscor, vēscī</i>: “eat, feed on”, with the ablative <i>cēnā bonā</i>. It is the one of the five with no third part." },
        { id: "c34-able-6", type: "choice", shuffle: true, prompt: "Which of these verbs takes an ablative?",
          options: forms(["fungor", "sequor", "hortor", "patior"]), answer: "fungor",
          whyNot: {
            "sequor": "<i>Sequor</i> takes an accusative: <i>mē sequitur</i>.",
            "hortor": "<i>Hortor</i> takes an accusative: <i>puerōs hortātur</i>.",
            "patior": "<i>Patior</i> takes an accusative: <i>moram patitur</i>."
          },
          clues: [
            { say: "“She follows me”: <i>mē</i> is accusative there.", eliminates: "sequor" },
            { say: "“She encourages the boys”: an ordinary object.", eliminates: "hortor" }
          ],
          why: "Only the five: <i>ūtor, fruor, fungor, potior, vēscor</i>. The other deponents have an ordinary object." },
        { id: "c34-able-7", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Use</u> my book, friend!”" + GAP_PROMPT,
          words: [T(iv("Ūtere", "ūtor", "use!")), GOES(n("librō", "abl", "liber"), "ūtor"), A(P(pr("meō", "abl", "meus", "my"), ","), "librō"), P(n("amīce", "voc", "amīcus"), "!")],
          translation: "<b>Use</b> my book, friend!",
          options: forms(["Ūtere", "Ūtī", "Ūtiminī", "Ūtitur"]), answer: "Ūtere",
          whyNot: {
            "Ūtī": "<i>Ūtī</i> is the infinitive, “to use”.",
            "Ūtiminī": "<i>Ūtiminī</i> speaks to more than one.",
            "Ūtitur": "<i>Ūtitur</i> is “uses”: no order."
          },
          clues: [
            { say: "The speaker talks to one friend.", eliminates: "Ūtiminī" },
            { say: "“To use” is no order.", eliminates: "Ūtī" }
          ],
          why: "The order to one person ends in <b>-ere</b>, like <i>sequere!</i> And the book stands in the ablative." },
        { id: "c34-able-8", type: "choice", shuffle: true, prompt: LATIN("I enjoy life."),
          options: forms(["Vītā fruor", "Vītam fruor", "Vītā fruī", "Vītam amō"]), answer: "Vītā fruor",
          whyNot: {
            "Vītam fruor": "<i>Vītam</i> is accusative. <i>Fruor</i> does not take it.",
            "Vītā fruī": "<i>Fruī</i> is “to enjoy”: no person.",
            "Vītam amō": "“I love life”: another verb."
          },
          clues: [
            { say: "“I” is in the ending <b>-or</b>.", eliminates: "Vītā fruī" },
            { say: "“Love” and “enjoy” are two verbs.", eliminates: "Vītam amō" }
          ],
          why: "<i>Fruor, fruī, frūctus sum</i>: “enjoy”, with the ablative <i>vītā</i>." },
        { id: "c34-able-9", type: "sentence", shuffle: true, prompt: WORDEN_PROMPT,
          words: [x("Nōn", "nōn", "not"), v("audent", "audeō", "they dare"), GOES(n("nāve", "abl", "nāvis"), "ūtor"), T(P(inf("ūtī", "ūtor", "use; enjoy, experience"), "."))],
          translation: "They do not dare <b>to use</b> the ship.",
          options: meanings([["use", "to use"], ["passive", "to be used"], ["done", "to have used"], ["they", "they use"]]), answer: "use",
          whyNot: {
            "passive": "<i>Ūtor</i> is a deponent: its infinitive is active in meaning.",
            "done": "“To have used” is <i>ūsus esse</i>.",
            "they": "“They use” is <i>ūtuntur</i>."
          },
          clues: [
            { say: "It has no ending of a person.", eliminates: "they" },
            { say: "It is one word, so no perfect.", eliminates: "done" }
          ],
          why: "After <i>audent</i> stands the infinitive of <i>ūtor</i>: <i>ūtī</i>. The ship is ablative: <i>nāve</i>." },
        { id: "c34-able-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The mother <u>used</u> her time well.”" + GAP_PROMPT,
          words: [n("Māter", "nom", "māter"), GOES(n("tempore", "abl", "tempus", { g: "time" }), "ūtor"), BENE("bene"), T(P(dv("ūsa est", "ūtor", "used"), "."))],
          translation: "The mother <b>used</b> her time well.",
          options: forms(["ūsa est", "ūsus est", "ūtitur", "ūsa erat"]), answer: "ūsa est",
          whyNot: {
            "ūsus est": "<i>Ūsus</i> is masculine: a father.",
            "ūtitur": "<i>Ūtitur</i> is “uses”, now.",
            "ūsa erat": "<i>Ūsa erat</i> is “had used”."
          },
          clues: [
            { say: "<i>Māter</i> is feminine.", eliminates: "ūsus est" },
            { say: "“Had” does not stand there.", eliminates: "ūsa erat" }
          ],
          why: "<i>Ūtor, ūtī, ūsus sum</i>. The participle agrees with <i>māter</i>, and the time stands in the ablative: <i>tempore</i>." },
        { id: "c34-able-11", type: "choice", shuffle: true, prompt: "<i>Librum …</i>: which verb fits?",
          options: forms(["legit", "ūtitur", "fruitur", "potītur"]), answer: "legit",
          whyNot: {
            "ūtitur": "<i>Ūtitur</i> wants <i>librō</i>.",
            "fruitur": "<i>Fruitur</i> wants <i>librō</i>.",
            "potītur": "<i>Potītur</i> wants <i>librō</i>."
          },
          clues: [
            { say: "“Uses” is one of the five.", eliminates: "ūtitur" },
            { say: "“Enjoys” is one of the five.", eliminates: "fruitur" }
          ],
          why: "<i>Librum legit</i>: “she reads a book”. The other three take the ablative, <i>librō</i>." },
        { id: "c34-able-12", type: "choice", shuffle: true, gap: true,
          prompt: "“The boys are eating <u>fruit</u>.”" + GAP_PROMPT,
          words: [n("Puerī", "nom", "puer"), T(GOES(n("frūctū", "abl", "frūctus"), "vēscor")), P(dv("vēscuntur", "vēscor", "are eating"), ".")],
          translation: "The boys are eating <b>fruit</b>.",
          options: forms(["frūctū", "frūctum", "frūctuī", "frūctuum"]), answer: "frūctū",
          whyNot: {
            "frūctum": "<i>Frūctum</i> is accusative. <i>Vēscor</i> does not take it.",
            "frūctuī": "<i>Frūctuī</i> is “for the fruit”: dative.",
            "frūctuum": "<i>Frūctuum</i> is “of the fruits”."
          },
          clues: [
            { say: "“Of” does not stand there.", eliminates: "frūctuum" },
            { say: "They feed themselves with something.", eliminates: "frūctum" }
          ],
          why: "<i>Vēscor</i>, “eat, feed on”, takes the ablative, and <i>frūctus</i> has <b>-ū</b> there: fourth declension." },
        { id: "c34-able-13", type: "choice", shuffle: true, gap: true,
          prompt: "“You (sg.) use <u>great</u> skill.”" + GAP_PROMPT,
          words: [T(A(pr("Magnā", "abl", "magnus", "great"), "arte")), GOES(n("arte", "abl", "ars", { g: "skill" }), "ūtor"), P(dv("ūteris", "ūtor", "you (sg.) use"), ".")],
          translation: "You (sg.) use <b>great</b> skill.",
          options: forms(["Magnā", "Magnam", "Magnō", "Magnae"]), answer: "Magnā",
          whyNot: {
            "Magnam": "<i>Magnam</i> goes with <i>artem</i>.",
            "Magnō": "<i>Magnō</i> is masculine or neuter. <i>Ars</i> is feminine.",
            "Magnae": "<i>Magnae</i> goes with <i>artis</i> or <i>artī</i>."
          },
          clues: [
            { say: "<i>Ars, artis</i> is feminine.", eliminates: "Magnō" },
            { say: "<i>Arte</i> is not <i>artem</i>.", eliminates: "Magnam" }
          ],
          why: "<i>Arte</i> is ablative because of <i>ūteris</i>, and its adjective goes with it: <i>magnā arte</i>." },
        { id: "c34-able-14", type: "choice", shuffle: true, prompt: "<i>Librō ūtor</i>: what does the ablative name?",
          options: meanings([["tool", "the thing you help yourself with"], ["person", "the person who does it"], ["place", "the place where it happens"], ["when", "the day or hour when it happens"]]), answer: "tool",
          whyNot: {
            "person": "Then <i>ā</i> or <i>ab</i> would stand there.",
            "place": "Then <i>in</i> would stand there.",
            "when": "A book is no day and no hour."
          },
          clues: [
            { say: "There is no <i>in</i> anywhere.", eliminates: "place" },
            { say: "A book does nothing by itself.", eliminates: "person" }
          ],
          why: "It is an ablative of means: the thing with which you help, feed or please yourself." }
      ]
    },
    /* ============================ FILE 12 ============================ */
    {
      id: "c34-words", n: 12, title: "A Voice, a Breath, a Seat",
      blurb: "The other words of the chapter, from anima to vae.",
      briefing: [
        { mood: "wave",
          say: "Not every new word of this chapter is a deponent. Here are the others, and most of them live on in English: “vocal”, “spectator”, “session”." },
        { mood: "think",
          say: "<i>Anima</i> is the breath, and so the soul. An “animal” is a thing that breathes. And <i>animus</i>, the mind, you know since chapter 5." },
        { mood: "point",
          say: "<i>Vae</i> takes a dative: <i>vae mihi!</i>, “woe to me!” And <i>tālis, tāle</i>, “such”, goes like <i>omnis</i>." },
        { mood: "search", show: "recap",
          say: "Take care with look-alikes: <i>crēscit</i> is no <i>crēdit</i>, and <i>spectat</i> is no <i>exspectat</i>. Read every letter!" }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "vōx, vōcis, f.: voice, word" },
          { k: "verb", text: "anima: breath; soul" },
          { k: "verb", text: "crēscō: increase; sedeō: sit" },
          { k: "verb", text: "spectō: look at" },
          { k: "verb", text: "vae + dative: woe to" }
        ]
      },
      questions: [
        { id: "c34-words-1", type: "sentence", shuffle: true, prompt: "What does the highlighted word mean here?",
          words: [T(n("Vōcem", "acc", "vōx", { g: "voice; word" })), n("rēgīnae", "gen", "rēgīna"), P(v("audīvī", "audiō", "I heard"), ".")],
          translation: "I heard the queen’s <b>voice</b>.",
          options: meanings([["sound", "voice"], ["road", "way"], ["life", "life"], ["power", "force"]]), answer: "sound",
          whyNot: {
            "road": "“Way” is <i>via</i>.",
            "life": "“Life” is <i>vīta</i>.",
            "power": "“Force” is <i>vīs</i>."
          },
          clues: [
            { say: "It can be heard.", eliminates: "road" },
            { say: "It is not what makes a queen strong.", eliminates: "power" }
          ],
          why: "<i>Vōx, vōcis</i>, feminine: “voice, word”. Think of “vocal” and “vocabulary”." },
        { id: "c34-words-2", type: "sentence", shuffle: true, prompt: "What does the highlighted word mean here?",
          words: [T(n("Anima", "nom", "anima", { g: "air, breath; soul, spirit" })), n("hominis", "gen", "homō"), pr("immortālis", "nom", "immortālis", "immortal"), P(v("est", "sum", "is"), ".")],
          translation: "The <b>soul</b> of a human is immortal.",
          options: meanings([["soul", "soul"], ["beast", "animal"], ["year", "year"], ["friend", "friend"]]), answer: "soul",
          whyNot: {
            "beast": "“Animal” is <i>animal</i>, a thing that breathes.",
            "year": "“Year” is <i>annus</i>.",
            "friend": "“Friend” is <i>amīca</i>."
          },
          clues: [
            { say: "Every human has one inside.", eliminates: "friend" },
            { say: "It is no time.", eliminates: "year" }
          ],
          why: "<i>Anima</i> is “breath”, and what breathes in us: “soul”. An “animated” picture seems to have one." },
        { id: "c34-words-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The king said <u>such things</u>.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), T(pr("tālia", "acc", "tālis", "such things")), P(v("dīxit", "dīcō", "said"), ".")],
          translation: "The king said <b>such things</b>.",
          options: forms(["tālia", "tālēs", "tālium", "tālibus"]), answer: "tālia",
          whyNot: {
            "tālēs": "<i>Tālēs</i> goes with persons: “such men, such women”.",
            "tālium": "<i>Tālium</i> is “of such things”.",
            "tālibus": "<i>Tālibus</i> is dative or ablative."
          },
          clues: [
            { say: "Things are neuter.", eliminates: "tālēs" },
            { say: "“Of” does not stand there.", eliminates: "tālium" }
          ],
          why: "<i>Tālis, tāle</i> goes like <i>omnis, omne</i>. “All things” is <i>omnia</i>, “such things” is <i>tālia</i>." },
        { id: "c34-words-4", type: "choice", shuffle: true, gap: true,
          prompt: "“At night the river’s water <u>increases</u>.”" + GAP_PROMPT,
          words: [n("Nocte", "abl", "nox"), n("aqua", "nom", "aqua"), n("flūminis", "gen", "flūmen"), T(P(v("crēscit", "crēscō", "increases"), "."))],
          translation: "At night the river’s water <b>increases</b>.",
          options: forms(["crēscit", "crēdit", "currit", "creat"]), answer: "crēscit",
          whyNot: {
            "crēdit": "<i>Crēdit</i> is “believes”.",
            "currit": "<i>Currit</i> is “runs”.",
            "creat": "<i>Creat</i> is “creates”."
          },
          clues: [
            { say: "Water has no opinion.", eliminates: "crēdit" },
            { say: "There is no object.", eliminates: "creat" }
          ],
          why: "<i>Crēscō, crēscere, crēvī, crētum</i>: “increase”. A “crescent” moon is one that is getting bigger." },
        { id: "c34-words-5", type: "choice", shuffle: true, gap: true,
          prompt: "“They spoke with one <u>voice</u>.”" + GAP_PROMPT,
          words: [A(pr("Ūnā", "abl", "ūnus", "one"), "vōce"), T(n("vōce", "abl", "vōx")), P(dv("locūtī sunt", "loquor", "they spoke"), ".")],
          translation: "They spoke with one <b>voice</b>.",
          options: forms(["vōce", "vōcem", "vōcī", "vōcēs"]), answer: "vōce",
          whyNot: {
            "vōcem": "<i>Vōcem</i> is accusative: <i>ūnam vōcem</i>.",
            "vōcī": "<i>Vōcī</i> is dative: “to a voice”.",
            "vōcēs": "<i>Vōcēs</i> is plural, but it is one voice."
          },
          clues: [
            { say: "One is singular.", eliminates: "vōcēs" },
            { say: "“With” it: the ablative of means.", eliminates: "vōcem" }
          ],
          why: "<i>Vōx, vōcis</i>, third declension: ablative <i>vōce</i>. <i>Ūnā</i> shows it too." },
        { id: "c34-words-6", type: "sentence", shuffle: true, prompt: "What does the highlighted word mean here?",
          words: [T(n("Remissiō", "nom", "remissiō", { g: "letting go, release; relaxation" })), n("animum", "acc", "animus", { g: "mind" }), P(v("iuvat", "iuvō", "helps"), ".")],
          translation: "<b>Relaxation</b> helps the mind.",
          options: meanings([["rest", "relaxation"], ["cure", "a remedy"], ["past", "memory"], ["late", "a delay"]]), answer: "rest",
          whyNot: {
            "cure": "“A remedy” is <i>remedium</i>.",
            "past": "“Memory” is <i>memoria</i>.",
            "late": "“A delay” is <i>mora</i>."
          },
          clues: [
            { say: "It comes from <i>re-</i> and <i>mittō</i>: letting go.", eliminates: "past" },
            { say: "It is no medicine.", eliminates: "cure" }
          ],
          why: "<i>Remissiō, remissiōnis</i>, feminine: “letting go”, and so “relaxation”." },
        { id: "c34-words-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The girls <u>are sitting</u> on the ground.”" + GAP_PROMPT,
          words: [n("Puellae", "nom", "puella"), IN("in", "on"), AFTER(n("terrā", "abl", "terra", { g: "ground" }), "in"), T(P(v("sedent", "sedeō", "are sitting"), "."))],
          translation: "The girls <b>are sitting</b> on the ground.",
          options: forms(["sedent", "sciunt", "sentiunt", "sequuntur"]), answer: "sedent",
          whyNot: {
            "sciunt": "<i>Sciunt</i> is “know”.",
            "sentiunt": "<i>Sentiunt</i> is “feel”.",
            "sequuntur": "<i>Sequuntur</i> is “follow”, a deponent."
          },
          clues: [
            { say: "They do not walk anywhere.", eliminates: "sequuntur" },
            { say: "It is something the whole body does.", eliminates: "sciunt" }
          ],
          why: "<i>Sedeō, sedēre, sēdī, sessum</i>: “sit”. In a “session” everybody has a seat." },
        { id: "c34-words-8", type: "choice", shuffle: true, prompt: SAYS("Vae nōbīs!"),
          options: meanings([["woe", "Woe to us!"], ["others", "Woe to you (pl.)!"], ["leave", "Let us set out!"], ["hands", "Help us!"]]), answer: "woe",
          whyNot: {
            "others": "“To you (pl.)” is <i>vōbīs</i>.",
            "leave": "“Let us set out!” is <i>proficīscāmur!</i>",
            "hands": "“Help us!” is <i>iuvā nōs!</i>"
          },
          clues: [
            { say: "<i>Nōbīs</i> belongs to <i>nōs</i>.", eliminates: "others" },
            { say: "There is no verb in the cry.", eliminates: "hands" }
          ],
          why: "<i>Vae</i> takes the dative: “woe <b>to</b> somebody”. The dative of <i>nōs</i> is <i>nōbīs</i>." },
        { id: "c34-words-9", type: "choice", shuffle: true, gap: true,
          prompt: "“From the ship we <u>are looking at</u> the shores.”" + GAP_PROMPT,
          words: [x("Ē", "ex", "from"), AFTER(n("nāve", "abl", "nāvis"), "Ē"), n("lītora", "acc", "lītus", { g: "shores" }), T(P(v("spectāmus", "spectō", "we are looking at"), "."))],
          translation: "From the ship we <b>are looking at</b> the shores.",
          options: forms(["spectāmus", "exspectāmus", "spērāmus", "servāmus"]), answer: "spectāmus",
          whyNot: {
            "exspectāmus": "<i>Exspectāmus</i> is “we are waiting for”.",
            "spērāmus": "<i>Spērāmus</i> is “we hope for”.",
            "servāmus": "<i>Servāmus</i> is “we are saving”."
          },
          clues: [
            { say: "It takes good eyes, not patience.", eliminates: "exspectāmus" },
            { say: "The shores are there already. No need to hope.", eliminates: "spērāmus" }
          ],
          why: "<i>Spectō, spectāre</i>: “look at, see”. A “spectator” does it at a game." },
        { id: "c34-words-10", type: "sentence", shuffle: true, prompt: "What does the highlighted word mean here?",
          words: [n("Fortūnam", "acc", "fortūna"), T(A(pr("adversam", "acc", "adversus", "opposite, adverse"), "Fortūnam")), P(dv("patimur", "patior", "we endure"), ".")],
          translation: "We endure <b>adverse</b> fortune.",
          options: meanings([["against", "adverse"], ["age", "ancient"], ["else", "other"], ["sure", "certain"]]), answer: "against",
          whyNot: {
            "age": "“Ancient” is <i>antīquus</i>.",
            "else": "“Other” is <i>alius</i>.",
            "sure": "“Certain” is <i>certus</i>."
          },
          clues: [
            { say: "It tells nothing about age.", eliminates: "age" },
            { say: "An “adversary” is not just somebody else.", eliminates: "else" }
          ],
          why: "<i>Adversus, adversa, adversum</i>: turned against us, “opposite, adverse”. Adverse fortune is bad luck." },
        { id: "c34-words-11", type: "choice", shuffle: true, gap: true,
          prompt: "“My hope never <u>dies</u>.”" + GAP_PROMPT,
          words: [n("Spēs", "nom", "spēs"), A(pr("mea", "nom", "meus", "my"), "Spēs"), x("numquam", "numquam", "never"), T(P(dv("moritur", "morior", "dies"), "."))],
          translation: "My hope never <b>dies</b>.",
          options: forms(["moritur", "manet", "monet", "movētur"]), answer: "moritur",
          whyNot: {
            "manet": "<i>Manet</i> is “remains”.",
            "monet": "<i>Monet</i> is “warns”.",
            "movētur": "<i>Movētur</i> is “is moved”, from <i>moveō</i>."
          },
          clues: [
            { say: "“Never” makes it a happy sentence.", eliminates: "manet" },
            { say: "It is a deponent, no real passive.", eliminates: "movētur" }
          ],
          why: "<i>Morior, morī, mortuus sum</i>: “die”. What never dies is “immortal”: <i>immortālis</i>." },
        { id: "c34-words-12", type: "sentence", shuffle: true, prompt: "What does the highlighted word mean here?",
          words: [T(A(pr("Tālem", "acc", "tālis", "such, of such a sort"), "librum")), n("librum", "acc", "liber"), x("numquam", "numquam", "never"), P(v("lēgī", "legō", "I have read"), ".")],
          translation: "I have never read <b>such a</b> book.",
          options: meanings([["sort", "such a"], ["size", "so large a"], ["entire", "the whole"], ["other", "another"]]), answer: "sort",
          whyNot: {
            "size": "“So large” is <i>tantus</i>.",
            "entire": "“The whole” is <i>tōtus</i>.",
            "other": "“Another” is <i>alius</i>."
          },
          clues: [
            { say: "It tells of what kind, not how big.", eliminates: "size" },
            { say: "Not one part more or less is meant.", eliminates: "entire" }
          ],
          why: "<i>Tālis</i>, “such”, asks for a comparison: such a book as this one." },
        { id: "c34-words-13", type: "choice", shuffle: true, gap: true,
          prompt: "“Where <u>were you (sg.) born</u>, my daughter?”" + GAP_PROMPT,
          words: [x("Ubi", "ubi", "where"), T(P(dv("nāta es", "nāscor", "you (sg.) were born"), ",")), n("fīlia", "voc", "fīlia"), P(pr("mea", "voc", "meus", "my"), "?")],
          translation: "Where <b>were you (sg.) born</b>, my daughter?",
          options: forms(["nāta es", "nātus es", "nāta est", "nāsceris"]), answer: "nāta es",
          whyNot: {
            "nātus es": "<i>Nātus</i> is masculine: a son.",
            "nāta est": "<i>Nāta est</i> is “she was born”.",
            "nāsceris": "<i>Nāsceris</i> is “you (sg.) are born”, now."
          },
          clues: [
            { say: "The question goes to a daughter.", eliminates: "nātus es" },
            { say: "She is there and can be asked.", eliminates: "nāta est" }
          ],
          why: "<i>Nāta es</i>: the participle is feminine, because the question goes to a daughter." },
        { id: "c34-words-14", type: "choice", shuffle: true,
          prompt: "<i>Moritur</i> is “dies”. Which verb says the opposite?",
          options: forms(["nāscitur", "crēscit", "sedet", "sequitur"]), answer: "nāscitur",
          whyNot: {
            "crēscit": "<i>Crēscit</i> is “increases”.",
            "sedet": "<i>Sedet</i> is “sits”.",
            "sequitur": "<i>Sequitur</i> is “follows”."
          },
          clues: [
            { say: "It is the very beginning, not growing up.", eliminates: "crēscit" },
            { say: "It is no movement.", eliminates: "sequitur" }
          ],
          why: "<i>Nāscor, nāscī, nātus sum</i>: “be born”. Think of “native” and “nativity”." }
      ]
    },
    /* ============================ FILE 13 ============================ */
    {
      id: "c34-final", n: 13, title: "Final Files: Chapter 34", notebook: "c34-voices",
      blurb: "All of chapter 34 in one last look at the evidence.",
      briefing: [
        { mood: "wave",
          say: "The last file of the chapter! Deponents in every tense and mood, two that are only half deponents, and five with an ablative." },
        { mood: "point", point: "notebook",
          say: "Do not let the endings fool you. Before you say “is …ed”, think of the entry: does the verb have active parts at all?" },
        { mood: "think",
          say: "Then look for the other words: an accusative with <i>sequor</i> and <i>hortor</i>, an ablative with <i>ūtor</i> and its four friends." },
        { mood: "search", show: "recap",
          say: "If you pass this file, you will have mastered the deponents. If you should fall, get up and try again. <i>Sequere mē!</i>" }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "sequitur: follows; secūtus est: followed" },
          { k: "verb", text: "sequere, sequiminī: orders; sequī: to follow" },
          { k: "verb", text: "audet: dares; ausus est: dared" },
          { k: "verb", text: "ūtor, fruor, fungor, potior, vēscor: + abl." }
        ]
      },
      questions: [
        { id: "c34-final-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The soldiers <u>set out</u> at night.”" + GAP_PROMPT,
          words: [n("Nocte", "abl", "nox"), n("mīlitēs", "nom", "mīles"), T(P(dv("proficīscuntur", "proficīscor", "set out"), "."))],
          translation: "The soldiers <b>set out</b> at night.",
          options: forms(["proficīscuntur", "proficīscitur", "proficīscentur", "proficīscī"]), answer: "proficīscuntur",
          whyNot: {
            "proficīscitur": "<i>Proficīscitur</i> is singular: one soldier.",
            "proficīscentur": "<i>Proficīscentur</i> is “will set out”.",
            "proficīscī": "<i>Proficīscī</i> is “to set out”: no person."
          },
          clues: [
            { say: "More than one is on the way.", eliminates: "proficīscitur" },
            { say: "Nothing is said of the future.", eliminates: "proficīscentur" }
          ],
          why: "<i>Proficīscor, proficīscī, profectus sum</i>: “set out”. Third conjugation, plural: <b>-untur</b>." },
        { id: "c34-final-2", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Rēx", "nom", "rēx"), n("cīvēs", "acc", "cīvis"), A(pr("suōs", "acc", "suus", "his"), "cīvēs"), T(P(vq("hortābātur", "hortor", "encourage, urge", "deponent"), "."))],
          translation: "The king <b>was encouraging</b> his citizens.",
          options: meanings([["during", "was encouraging"], ["gets", "was being encouraged"], ["later", "will encourage"], ["now", "encourages"]]), answer: "during",
          whyNot: {
            "gets": "<i>Hortor</i> is a deponent: it has no passive meaning.",
            "later": "“Will encourage” is <i>hortābitur</i>.",
            "now": "“Encourages” is <i>hortātur</i>."
          },
          clues: [
            { say: "The king does it. <i>Cīvēs suōs</i> is the object.", eliminates: "gets" },
            { say: "You see <b>-bā-</b>, not <b>-bi-</b>.", eliminates: "later" }
          ],
          why: "<b>-bā-</b> is the sign of the imperfect, <b>-tur</b> the ending: “was encouraging”, active in meaning." },
        { id: "c34-final-3", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Follow</u> the star, sailors!”" + GAP_PROMPT,
          words: [T(iv("Sequiminī", "sequor", "follow!")), P(n("stēllam", "acc", "stēlla"), ","), P(n("nautae", "voc", "nauta"), "!")],
          translation: "<b>Follow</b> the star, sailors!",
          options: forms(["Sequiminī", "Sequere", "Sequī", "Sequimur"]), answer: "Sequiminī",
          whyNot: {
            "Sequere": "<i>Sequere</i> speaks to one person.",
            "Sequī": "<i>Sequī</i> is “to follow”.",
            "Sequimur": "<i>Sequimur</i> is “we follow”."
          },
          clues: [
            { say: "There is more than one sailor.", eliminates: "Sequere" },
            { say: "The speaker gives an order.", eliminates: "Sequimur" }
          ],
          why: "The order to more than one ends in <b>-minī</b>: <i>sequiminī!</i> The same form is “you (pl.) follow”." },
        { id: "c34-final-4", type: "choice", shuffle: true, gap: true,
          prompt: "“I know that my sister <u>has spoken</u>.”" + GAP_PROMPT,
          words: [v("Sciō", "sciō", "I know"), n("sorōrem", "acc", "soror"), A(pr("meam", "acc", "meus", "my"), "sorōrem"), T(pc("locūtam", "acc", "loquor", "having spoken", "sorōrem")), P(ESSE(), ".")],
          translation: "I know that my sister <b>has spoken</b>.",
          options: forms(["locūtam", "locūtum", "locūtūram", "locūta"]), answer: "locūtam",
          whyNot: {
            "locūtum": "<i>Locūtum</i> is masculine: a brother.",
            "locūtūram": "<i>Locūtūram esse</i> is “will speak”.",
            "locūta": "<i>Locūta</i> is nominative. <i>Sorōrem</i> is accusative."
          },
          clues: [
            { say: "She spoke first, and now I know it.", eliminates: "locūtūram" },
            { say: "The participle goes with a sister.", eliminates: "locūtum" }
          ],
          why: "The perfect infinitive of a deponent: participle and <i>esse</i>. In indirect statement the participle is accusative." },
        { id: "c34-final-5", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Having endured</u> many things, the man is silent.”" + GAP_PROMPT,
          words: [n("Multa", "acc", "multus", { g: "many things" }), T(P(pc("passus", "nom", "patior", "having endured", "vir"), ",")), n("vir", "nom", "vir"), P(v("tacet", "taceō", "is silent"), ".")],
          translation: "<b>Having endured</b> many things, the man is silent.",
          options: forms(["passus", "patiēns", "passūrus", "patiendus"]), answer: "passus",
          whyNot: {
            "patiēns": "<i>Patiēns</i> is “enduring”, at the same time.",
            "passūrus": "<i>Passūrus</i> is “about to endure”.",
            "patiendus": "<i>Patiendus</i> is “to be endured”: passive."
          },
          clues: [
            { say: "The trouble is over.", eliminates: "patiēns" },
            { say: "The man endured it himself.", eliminates: "patiendus" }
          ],
          why: "Only deponents can say “having …ed” with one word: <i>passus</i>, “having endured”." },
        { id: "c34-final-6", type: "choice", shuffle: true, gap: true,
          prompt: "“I do not know what my son <u>is enduring</u>.”" + GAP_PROMPT,
          words: [v("Nesciō", "nesciō", "I do not know"), pr("quid", "acc", "quis", "what"), n("fīlius", "nom", "fīlius"), T(P(dsv("patiātur", "patior", "is enduring"), "."))],
          translation: "I do not know what my son <b>is enduring</b>.",
          options: forms(["patiātur", "patitur", "paterētur", "patiantur"]), answer: "patiātur",
          whyNot: {
            "patitur": "<i>Patitur</i> is indicative. An indirect question wants a subjunctive.",
            "paterētur": "<i>Paterētur</i> goes with “I did not know”.",
            "patiantur": "<i>Patiantur</i> is plural: more than one son."
          },
          clues: [
            { say: "<i>Nesciō</i> is present.", eliminates: "paterētur" },
            { say: "It is one son.", eliminates: "patiantur" }
          ],
          why: "After <i>quid</i> in an indirect question stands the subjunctive: <i>patiātur</i>, with the vowel <b>-iā-</b>." },
        { id: "c34-final-7", type: "sentence", shuffle: true, prompt: KIND_PROMPT,
          words: [S(n("Cēna", "nom", "cēna")), AB("ā"), AFTER(n("patre", "abl", "pater"), "ā"), T(P(pv("parātur", "parō", "is prepared"), "."))],
          translation: "The dinner <b>is prepared</b> by Father.",
          options: verbkinds(), answer: "pas",
          whyNot: {
            "act": "An active form would end in <b>-t</b>: <i>parat</i>.",
            "dep": "The entry <i>parō, parāre, parāvī</i> has active parts.",
            "smi": "Those are only <i>audeō</i> and <i>gaudeō</i>."
          },
          clues: [
            { say: "The dinner does nothing.", eliminates: "act" },
            { say: "“I prepare” is <i>parō</i>.", eliminates: "dep" }
          ],
          why: "<i>Parō</i> has active forms, and <i>ā patre</i> names the one who does it: a real passive." },
        { id: "c34-final-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy <u>had dared</u> to run.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), inf("currere", "currō", "to run"), T(P(dv("ausus erat", "audeō", "had dared"), "."))],
          translation: "The boy <b>had dared</b> to run.",
          options: forms(["ausus erat", "ausus est", "audēbat", "audēbit"]), answer: "ausus erat",
          whyNot: {
            "ausus est": "<i>Ausus est</i> is “dared, has dared”.",
            "audēbat": "<i>Audēbat</i> is “was daring”.",
            "audēbit": "<i>Audēbit</i> is “will dare”."
          },
          clues: [
            { say: "“Had” belongs to the perfect system.", eliminates: "audēbat" },
            { say: "It is all in the past.", eliminates: "audēbit" }
          ],
          why: "<i>Audeō, audēre, ausus sum</i>: a semi-deponent. “Had dared” is the participle and <i>erat</i>." },
        { id: "c34-final-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The farmers enjoy <u>leisure</u>.”" + GAP_PROMPT,
          words: [n("Agricolae", "nom", "agricola"), T(GOES(n("ōtiō", "abl", "ōtium"), "fruor")), P(dv("fruuntur", "fruor", "enjoy"), ".")],
          translation: "The farmers enjoy <b>leisure</b>.",
          options: forms(["ōtiō", "ōtium", "ōtiī", "ōtiōrum"]), answer: "ōtiō",
          whyNot: {
            "ōtium": "<i>Ōtium</i> is accusative. <i>Fruor</i> does not take it.",
            "ōtiī": "<i>Ōtiī</i> is “of leisure”.",
            "ōtiōrum": "<i>Ōtiōrum</i> is a genitive plural."
          },
          clues: [
            { say: "“Of” does not stand there.", eliminates: "ōtiī" },
            { say: "<i>Fruor</i> is one of the five.", eliminates: "ōtium" }
          ],
          why: "<i>Ūtor, fruor, fungor, potior, vēscor</i>: with these five the English object stands in the ablative." },
        { id: "c34-final-10", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [T(GOES(n("Cōnsiliīs", "abl", "cōnsilium", { g: "plans" }), "ūtor")), A(pr("tuīs", "abl", "tuus", "your (sg.)"), "Cōnsiliīs"), P(dv("ūtimur", "ūtor", "we use"), ".")],
          translation: "We use your (sg.) <b>plans</b>.",
          options: cases(["abl", "dat", "acc", "gen"]), answer: "abl",
          whyNot: {
            "dat": "The dative looks the same, but <i>ūtor</i> does not take it.",
            "acc": "The accusative would be <i>cōnsilia tua</i>.",
            "gen": "“Of your plans” would be <i>cōnsiliōrum tuōrum</i>."
          },
          clues: [
            { say: "In English it is an object, in Latin it is not.", eliminates: "acc" },
            { say: "It is not “to your plans”.", eliminates: "dat" }
          ],
          why: "<i>Ūtor</i> takes the ablative: “we help ourselves with your plans”." },
        { id: "c34-final-11", type: "choice", shuffle: true, gap: true,
          prompt: "“Woe to me, I have lost my <u>voice</u>!”" + GAP_PROMPT,
          words: [VAE(), P(pr("mihi", "dat", "ego", "to me"), ","), T(n("vōcem", "acc", "vōx")), P(v("āmīsī", "āmittō", "I have lost"), "!")],
          translation: "Woe to me, I have lost my <b>voice</b>!",
          options: forms(["vōcem", "viam", "vītam", "vēritātem"]), answer: "vōcem",
          whyNot: {
            "viam": "<i>Viam</i> is “way” or “road”.",
            "vītam": "<i>Vītam</i> is “life”.",
            "vēritātem": "<i>Vēritātem</i> is “truth”."
          },
          clues: [
            { say: "Now nobody can hear me.", eliminates: "viam" },
            { say: "I am alive and well.", eliminates: "vītam" }
          ],
          why: "<i>Vōx, vōcis</i> is “voice”. With <i>vae</i> stands the dative: <i>vae mihi</i>, “woe to me”." },
        { id: "c34-final-12", type: "choice", shuffle: true, prompt: LATIN("She did not dare to speak."),
          options: forms(["Loquī nōn ausa est", "Loquī nōn audet", "Loquī nōn ausa erat", "Audīre nōn ausa est"]), answer: "Loquī nōn ausa est",
          whyNot: {
            "Loquī nōn audet": "“She does not dare to speak”: now.",
            "Loquī nōn ausa erat": "“She had not dared to speak.”",
            "Audīre nōn ausa est": "“She did not dare to hear”: another verb."
          },
          clues: [
            { say: "“Speak” is <i>loquor</i>.", eliminates: "Audīre nōn ausa est" },
            { say: "It is over.", eliminates: "Loquī nōn audet" }
          ],
          why: "<i>Loquī</i>, the infinitive of a deponent, and <i>ausa est</i>, the perfect of a semi-deponent." },
        { id: "c34-final-13", type: "choice", shuffle: true, prompt: SAYSEN("mōlior", "you (pl.) will undertake"),
          options: forms(["mōliēminī", "mōlīminī", "mōliēbāminī", "mōliēmur"]), answer: "mōliēminī",
          whyNot: {
            "mōlīminī": "<i>Mōlīminī</i> is “you (pl.) undertake”, now.",
            "mōliēbāminī": "<i>Mōliēbāminī</i> is “you (pl.) were undertaking”.",
            "mōliēmur": "<i>Mōliēmur</i> is “we will undertake”."
          },
          clues: [
            { say: "“You (pl.)” ends in <b>-minī</b>.", eliminates: "mōliēmur" },
            { say: "There is no <b>-bā-</b>.", eliminates: "mōliēbāminī" }
          ],
          why: "Fourth conjugation: the future has <b>-iē-</b>, as in <i>audiēminī</i>. The present has only <b>-ī-</b>." },
        { id: "c34-final-14", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Rūmōrēs", "nom", "rūmor"), T(vq("nāscuntur", "nāscor", "spring forth, arise", "deponent")), x("et", "et", "and"), P(dv("moriuntur", "morior", "die"), ".")],
          translation: "Rumors <b>are born</b> and die.",
          options: meanings([["now", "are born"], ["did", "were born"], ["later", "will be born"], ["one", "is born"]]), answer: "now",
          whyNot: {
            "did": "“Were born” is <i>nātī sunt</i>, two words.",
            "later": "“Will be born” is <i>nāscentur</i>, with <b>-e-</b>.",
            "one": "“Is born” is <i>nāscitur</i>, one rumor."
          },
          clues: [
            { say: "There are many rumors.", eliminates: "one" },
            { say: "It is one word.", eliminates: "did" }
          ],
          why: "English needs “are born” here, but <i>nāscor</i> is a deponent like <i>morior</i>: both entries end in <b>-or</b>." }
      ]
    },
  ];

  /* ------------------------------------------------------------------ export */
  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["34"] = {
    chapter: 34,
    grade: 9,
    title: "Passive forms, active meanings: <i>hortor</i>, <i>sequor</i>",
    bookTitle: "Deponent Verbs; Ablative with Special Deponents",
    jobs: {},
    method: [
      { title: "The entry", text: "Sequor, sequī, secūtus sum: three parts, the first in -or. That is a deponent. Learn it by heart." },
      { title: "The English", text: "Read the passive’s ending, then say it actively: sequitur, “follows”; secūta est, “she followed”." },
      { title: "The exception", text: "One form is passive in meaning too: sequendus, “to be followed”. All the others are active." }
    ],
    wordList: {
      intro: "Every Latin word of chapter 34, and every older word that the sentences and questions of these case files use, with its full dictionary entry.",
      groups: [
        { title: "Chapter 34: nouns", items: [
          { la: "anima, animae", note: "f.", en: "air (breathed by an animal), breath; soul, spirit" },
          { la: "remissiō, remissiōnis", note: "f.", en: "letting go, release; relaxation" },
          { la: "vōx, vōcis", note: "f.", en: "voice, word" }
        ] },
        { title: "Chapter 34: describing words (adjectives)", items: [
          { la: "adversus, adversa, adversum", en: "opposite, adverse" },
          { la: "tālis, tāle", en: "such, of such a sort" }
        ] },
        { title: "Chapter 34: other words", items: [
          { la: "vae", en: "alas, woe to" }
        ] },
        { title: "Chapter 34: verbs (principal parts)", items: [
          { la: "arbitror, arbitrārī, arbitrātus sum", en: "to judge, to think" },
          { la: "cōnor, cōnārī, cōnātus sum", en: "to try, to attempt" },
          { la: "crēscō, crēscere, crēvī, crētum", en: "to increase" },
          { la: "ēgredior, ēgredī, ēgressus sum", en: "to go out" },
          { la: "fateor, fatērī, fassus sum", en: "to confess, to admit" },
          { la: "hortor, hortārī, hortātus sum", en: "to encourage, to urge" },
          { la: "loquor, loquī, locūtus sum", en: "to say, to speak, to tell" },
          { la: "mōlior, mōlīrī, mōlītus sum", en: "to work at, to build, to undertake, to plan" },
          { la: "morior, morī, mortuus sum (fut. act. ppl. moritūrus)", en: "to die" },
          { la: "nāscor, nāscī, nātus sum", en: "to be born; to spring forth, to arise" },
          { la: "patior, patī, passus sum", en: "to suffer, to endure; to permit" },
          { la: "proficīscor, proficīscī, profectus sum", en: "to set out, to start" },
          { la: "rūsticor, rūsticārī, rūsticātus sum", en: "to live in the country" },
          { la: "sedeō, sedēre, sēdī, sessum", en: "to sit" },
          { la: "sequor, sequī, secūtus sum", en: "to follow" },
          { la: "spectō, spectāre, spectāvī, spectātum", en: "to look at, to see" },
          { la: "ūtor, ūtī, ūsus sum (+ abl.)", en: "to use; to enjoy, to experience" },
          { la: "fruor, fruī, frūctus sum (+ abl.)", en: "to enjoy, to have the benefit of" },
          { la: "fungor, fungī, fūnctus sum (+ abl.)", en: "to perform, to fulfill, to do" },
          { la: "potior, potīrī, potītus sum (+ abl.)", en: "to get possession of, to possess, to hold" },
          { la: "vēscor, vēscī (+ abl.)", en: "to eat, to feed on" }
        ] },
        { title: "Older nouns (first declension)", items: [
          { la: "agricola, agricolae", note: "m.", en: "farmer" },
          { la: "aqua, aquae", note: "f.", en: "water" },
          { la: "casa, casae", note: "f.", en: "house, cottage, hut" },
          { la: "cēna, cēnae", note: "f.", en: "dinner" },
          { la: "culpa, culpae", note: "f.", en: "blame, fault" },
          { la: "custōdia, custōdiae", note: "f.", en: "protection, custody; (pl.) guards" },
          { la: "familia, familiae", note: "f.", en: "household, family" },
          { la: "fēmina, fēminae", note: "f.", en: "woman" },
          { la: "fīlia, fīliae", note: "f.", en: "daughter" },
          { la: "fortūna, fortūnae", note: "f.", en: "fortune, luck" },
          { la: "īnsula, īnsulae", note: "f.", en: "island" },
          { la: "lūna, lūnae", note: "f.", en: "moon" },
          { la: "memoria, memoriae", note: "f.", en: "memory, recollection" },
          { la: "mora, morae", note: "f.", en: "delay" },
          { la: "nauta, nautae", note: "m.", en: "sailor" },
          { la: "poēta, poētae", note: "m.", en: "poet" },
          { la: "puella, puellae", note: "f.", en: "girl" },
          { la: "rēgīna, rēgīnae", note: "f.", en: "queen" },
          { la: "rosa, rosae", note: "f.", en: "rose" },
          { la: "stēlla, stēllae", note: "f.", en: "star, planet" },
          { la: "terra, terrae", note: "f.", en: "earth, ground, land, country" },
          { la: "via, viae", note: "f.", en: "way, road, street" },
          { la: "vīta, vītae", note: "f.", en: "life; mode of life" }
        ] },
        { title: "Older nouns (second declension)", items: [
          { la: "amīcus, amīcī (m.), and amīca, amīcae (f.)", en: "friend" },
          { la: "animus, animī", note: "m.", en: "soul, spirit, mind" },
          { la: "annus, annī", note: "m.", en: "year" },
          { la: "cōnsilium, cōnsiliī", note: "n.", en: "plan, purpose, counsel, advice, judgment, wisdom" },
          { la: "discipulus, discipulī (m.); discipula, discipulae (f.)", en: "learner, pupil, student" },
          { la: "fīlius, fīliī", note: "m.", en: "son" },
          { la: "liber, librī", note: "m.", en: "book (not <i>līber</i>, “free”)" },
          { la: "magister, magistrī (m.); magistra, magistrae (f.)", en: "teacher" },
          { la: "medicus, medicī (m.); or medica, medicae (f.)", en: "doctor, physician" },
          { la: "officium, officiī", note: "n.", en: "duty, service" },
          { la: "ōtium, ōtiī", note: "n.", en: "leisure, peace" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" },
          { la: "remedium, remediī", note: "n.", en: "cure, remedy" },
          { la: "vir, virī", note: "m.", en: "man, hero" }
        ] },
        { title: "Older nouns (third declension)", items: [
          { la: "animal, animālis", note: "n.", en: "a living creature, animal" },
          { la: "ars, artis", note: "f.", en: "art, skill, craft" },
          { la: "as, assis", note: "m.", en: "an as (a small copper coin)" },
          { la: "cīvis, cīvis", note: "m./f.", en: "citizen" },
          { la: "dux, ducis", note: "m.", en: "leader, guide; commander, general" },
          { la: "flūmen, flūminis", note: "n.", en: "river" },
          { la: "frāter, frātris", note: "m.", en: "brother" },
          { la: "homō, hominis", note: "m.", en: "human being, man" },
          { la: "lītus, lītoris", note: "n.", en: "shore, coast, shoreline" },
          { la: "mare, maris", note: "n.", en: "sea" },
          { la: "māter, mātris", note: "f.", en: "mother" },
          { la: "mīles, mīlitis", note: "m.", en: "soldier" },
          { la: "moenia, moenium", note: "n.", en: "(pl.) walls of a city" },
          { la: "mōns, montis", note: "m.", en: "mountain" },
          { la: "nāvis, nāvis", note: "f.", en: "ship, boat" },
          { la: "nēmō, nūllīus, nēminī, nēminem, nūllō, (or) nūllā", note: "m./f.", en: "no one, nobody (“of no one” and “from no one” are borrowed from <i>nūllus</i>)" },
          { la: "nōmen, nōminis", note: "n.", en: "name" },
          { la: "nox, noctis", note: "f.", en: "night" },
          { la: "pater, patris", note: "m.", en: "father" },
          { la: "pāx, pācis", note: "f.", en: "peace" },
          { la: "rēx, rēgis", note: "m.", en: "king" },
          { la: "rūmor, rūmōris", note: "m.", en: "rumor, gossip" },
          { la: "sōl, sōlis", note: "m.", en: "sun" },
          { la: "soror, sorōris", note: "f.", en: "sister" },
          { la: "tempus, temporis", note: "n.", en: "time; occasion, opportunity" },
          { la: "urbs, urbis", note: "f.", en: "city" },
          { la: "vēritās, vēritātis", note: "f.", en: "truth" }
        ] },
        { title: "Older nouns (fourth declension)", items: [
          { la: "frūctus, frūctūs", note: "m.", en: "fruit" }
        ] },
        { title: "Older nouns (fifth declension)", items: [
          { la: "diēs, diēī", note: "m.", en: "day" },
          { la: "spēs, speī", note: "f.", en: "hope" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "alius, alia, aliud", en: "other, another" },
          { la: "antīquus, antīqua, antīquum", en: "ancient, old-time" },
          { la: "bonus, bona, bonum", en: "good, kind" },
          { la: "candidus, candida, candidum", en: "shining, bright, white; beautiful" },
          { la: "certus, certa, certum", en: "definite, sure, certain, reliable" },
          { la: "immortālis, immortāle", en: "immortal, not subject to death" },
          { la: "longus, longa, longum", en: "long" },
          { la: "magnus, magna, magnum", en: "large, great; important" },
          { la: "meus, mea, meum", en: "my" },
          { la: "multus, multa, multum", en: "much, many (<i>multa</i>: many things, much)" },
          { la: "novus, nova, novum", en: "new; strange" },
          { la: "omnis, omne", en: "every, all" },
          { la: "parvus, parva, parvum", en: "small, little" },
          { la: "sōlus, sōla, sōlum", en: "alone, only; the only (<i>sōlīus</i>, <i>sōlī</i>)" },
          { la: "suus, sua, suum", en: "his own, her own, its own, their own" },
          { la: "tantus, tanta, tantum", en: "so large, so great, of such a size" },
          { la: "tōtus, tōta, tōtum", en: "whole, entire (<i>tōtīus</i>, <i>tōtī</i>)" },
          { la: "tuus, tua, tuum", en: "your (one person’s)" },
          { la: "ūnus, ūna, ūnum", en: "one (I)" }
        ] },
        { title: "Older pronouns", items: [
          { la: "ego, meī", en: "I (<i>mē</i>, me; more than one: <i>nōs</i>, we)" },
          { la: "hic, haec, hoc", en: "this; the latter; he, she, it, they" },
          { la: "is, ea, id", en: "this, that; he, she, it (“his, her, its”: <i>eius</i>; “their”: <i>eōrum</i>, <i>eārum</i>)" },
          { la: "quis, quid", en: "(after sī, nisi, nē, num) anyone, anything; someone, something" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "(re)maneō, (re)manēre, (re)mānsī, (re)mānsum", en: "to remain, to stay, to abide, to continue" },
          { la: "agō, agere, ēgī, āctum", en: "to drive, to lead, to do, to act; to pass, to spend (life or time)" },
          { la: "āmittō, āmittere, āmīsī, āmissum", en: "to send away; to lose, to let go" },
          { la: "amō, amāre, amāvī, amātum", en: "to love, to like" },
          { la: "audeō, audēre, ausus sum", en: "to dare (its present, imperfect and future go like <i>moneō</i>)" },
          { la: "audiō, audīre, audīvī, audītum", en: "to hear, to listen to" },
          { la: "capiō, capere, cēpī, captum", en: "to take, to capture, to seize, to get" },
          { la: "crēdō, crēdere, crēdidī, crēditum", en: "to believe, to trust (+acc. or dat.)" },
          { la: "creō, creāre, creāvī, creātum", en: "to create" },
          { la: "currō, currere, cucurrī, cursum", en: "to run, to rush, to move quickly" },
          { la: "dīcō, dīcere, dīxī, dictum", en: "to say, to tell, to speak; to name, to call" },
          { la: "discēdō, discēdere, discessī, discessum", en: "to go away, to depart" },
          { la: "dō, dare, dedī, datum", en: "to give, to offer" },
          { la: "dūcō, dūcere, dūxī, ductum", en: "to lead; to consider, to regard; to prolong" },
          { la: "exspectō, exspectāre, exspectāvī, exspectātum", en: "to look for, to expect, to await" },
          { la: "gaudeō, gaudēre, gāvīsus sum", en: "to be glad, to rejoice" },
          { la: "habeō, habēre, habuī, habitum", en: "to have, to hold, to possess; to consider, to regard" },
          { la: "iubeō, iubēre, iussī, iussum", en: "to bid, to order, to command" },
          { la: "iuvō, iuvāre, iūvī, iūtum", en: "to help, to aid; to please" },
          { la: "laudō, laudāre, laudāvī, laudātum", en: "to praise" },
          { la: "legō, legere, lēgī, lēctum", en: "to pick out, to choose, to read" },
          { la: "mittō, mittere, mīsī, missum", en: "to send, to let go" },
          { la: "moneō, monēre, monuī, monitum", en: "to remind, to advise, to warn" },
          { la: "moveō, movēre, mōvī, mōtum", en: "to move, to arouse, to affect" },
          { la: "nāvigō, nāvigāre, nāvigāvī, nāvigātum", en: "to sail, to navigate" },
          { la: "nesciō, nescīre, nescīvī, nescītum", en: "not to know, to be ignorant" },
          { la: "nōlō, nōlle, nōluī", en: "not to wish, to be unwilling" },
          { la: "parō, parāre, parāvī, parātum", en: "to prepare, to provide; to get, to obtain" },
          { la: "pōnō, pōnere, posuī, positum", en: "to put, to place, to set" },
          { la: "possum, posse, potuī", en: "to be able, can, could, to have power" },
          { la: "rogō, rogāre, rogāvī, rogātum", en: "to ask" },
          { la: "sciō, scīre, scīvī, scītum", en: "to know" },
          { la: "scrībō, scrībere, scrīpsī, scrīptum", en: "to write, to compose" },
          { la: "sentiō, sentīre, sēnsī, sēnsum", en: "to feel, to perceive, to think, to experience, to sense" },
          { la: "servō, servāre, servāvī, servātum", en: "to preserve, to save, to keep, to guard" },
          { la: "spērō, spērāre, spērāvī, spērātum", en: "to hope for, to hope (that)" },
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist" },
          { la: "surgō, surgere, surrēxī, surrēctum", en: "to get up, to arise" },
          { la: "taceō, tacēre, tacuī, tacitum", en: "to be silent, to leave unmentioned" },
          { la: "veniō, venīre, vēnī, ventum", en: "to come, to arrive" },
          { la: "videō, vidēre, vīdī, vīsum", en: "to see; to observe, to understand" },
          { la: "vītō, vītāre, vītāvī, vītātum", en: "to avoid, to shun" },
          { la: "vīvō, vīvere, vīxī, vīctum", en: "to live" },
          { la: "vocō, vocāre, vocāvī, vocātum", en: "to call, to summon" },
          { la: "volō, velle, voluī", en: "to wish, to want, to be willing, to will" }
        ] },
        { title: "Older little words", items: [
          { la: "ā / ab (+abl.)", en: "from, away from; by (<i>ab</i> before a vowel or h)" },
          { la: "ad", note: "preposition (takes the accusative)", en: "to, up to, near to" },
          { la: "bene", en: "well, satisfactorily, quite" },
          { la: "crās", en: "tomorrow" },
          { la: "cum", en: "(conj.+ subj.) when, since, although; (conj.+ indic.) when" },
          { la: "cūr", en: "why" },
          { la: "dē", note: "preposition (takes the ablative)", en: "down from, from; about, concerning" },
          { la: "et", en: "and; even" },
          { la: "ex (or) ē", note: "preposition (takes the ablative)", en: "out of, from, from within; by reason of, on account of" },
          { la: "heri", en: "yesterday" },
          { la: "hodiē", en: "today" },
          { la: "in", note: "preposition (+ abl.)", en: "in, on" },
          { la: "in", note: "preposition (+ acc.)", en: "into, toward; against" },
          { la: "ita", en: "so, thus" },
          { la: "nē", en: "not, in order that... not, that... not, in order not to" },
          { la: "nōn", en: "not" },
          { la: "numquam", en: "never" },
          { la: "nunc", en: "now, at present" },
          { la: "sē cōnferre", en: "(idiom) go to; take/betake oneself" },
          { la: "sī", en: "if" },
          { la: "sine", note: "preposition (takes the ablative)", en: "without" },
          { la: "ubi", en: "where, when" },
          { la: "ut (+ subj.)", en: "in order that, so that, that, in order to, so as to, to" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
