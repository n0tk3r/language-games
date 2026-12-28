/*
 * Case Detective: chapter 37 of Wheelock's Latin (7th edition), the tenth chapter of 9th grade (Latin III).  (2.40)
 * The irregular verb eō ("go") with its compounds; where, to where and from where; how long and when.
 *
 * Thirteen case files, fourteen questions each:
 *     c37-eo         1  the present: eō, īs, it, īmus, ītis, eunt; the twin eō, "him"
 *     c37-ibam       2  the imperfect ībam and the future ībō
 *     c37-ii         3  the perfect system: iī, ieram, ierō
 *     c37-comps      4  the seven compounds: abeō, adeō, exeō, ineō, obeō, pereō, redeō
 *     c37-eam        5  the subjunctive in the clauses of chapters 28 to 36: eam, īrem, ierim, īssem
 *     c37-iens       6  iēns, euntis; itūrus; īre, īsse; the orders ī and īte
 *     c37-cities     7  to and from: ad urbem and ex urbe, but Rōmam and Rōmā
 *     c37-where      8  the locative of a city: Rōmae, Athēnīs, Carthāgine
 *     c37-home       9  domus, rūs and humus without a preposition: domī, domum, domō
 *     c37-time      10  how long (an accusative) and when (an ablative)
 *     c37-licet     11  licet with a dative and an infinitive; soleō with an infinitive
 *     c37-words     12  the other new words
 *     c37-final     13  everything together
 *
 * Eō, by the book: the stem is ī-, and e- before a, o and u; the perfect is iī (īvī is rarer), and ii- before s is ī-
 * (īstī, īsse, īssem). Places: where = in with the ablative, to where = ad or in with the accusative, from where = ab, ex, dē
 * with the ablative. Cities, towns and small islands, and domus, rūs and humus, have no preposition: the accusative for
 * "to", the ablative for "from", and for "at" the locative. In the singular of the first two declensions the locative
 * looks like the genitive (Rōmae, humī, domī), elsewhere like the ablative (Athēnīs, Carthāgine); rūs has rūrī.
 * Time: how long = the accusative (multōs annōs); when, or within what time = the ablative (hōc annō, ūnā hōrā).
 *
 * Never here: rūre as a locative (the book allows it beside rūrī, so it is never a wrong card for "in the country");
 * the longer perfect īvī and the forms with -iis-; a passive of eō; supines; the name of an island (only towns); "obeō"
 * of a person's death; "ago", abhinc. The conjunction cum and the preposition cum never stand in one sentence.
 *
 * The cards: the forms of one verb (Latin); the case of a place or a time word (CASES with the locative); a whole Latin
 * sentence; what a phrase says ("in Rome, to Rome, from Rome, of Rome"). Tags: "to where", "from where", "how long",
 * "when", and those of the older chapters. The locative is a case of its own in this unit (JOBS.loc).
 */
(function (root) {
  "use strict";

  /* the locative, a case with few words: the casebook and the tags know it as a key of its own */
  var JOBS = {
    loc: { key: "loc", name: "Locative", abbr: "Loc.", question: "At what place?",
           job: "the place where, for cities and towns, home, the country and the ground", tag: "at what place",
           hook: "A <b>city</b> needs no preposition: <i>Rōmae</i>, “in Rome”; <i>Athēnīs</i>, “in Athens”. So do <i>domī</i>, “at home”, and <i>rūrī</i>, “in the country”." }
  };

  /* ------------------------------------------------------------- vocabulary */
  /* lemma (the headword of the vocabulary file) -> a short meaning; it never gives the job away. The older words
     say what the units of chapters 9 to 27 say. */
  var LEX = {
    "Athēnae": "Athens", "domus": "home, house", "humus": "ground, earth", "iter": "road, route, journey", "rūs": "the country, countryside",
    "Syrācūsae": "Syracuse", "absēns": "absent, away", "grātus": "pleasing, agreeable, grateful", "idōneus": "suitable, fit",
    "immōtus": "unmoved, unchanged", "Carthāgō": "Carthage", "Trōia": "Troy", "Graecia": "Greece", "Italia": "Italy", "Asia": "Asia",
    "cupīdō": "desire, passion", "lēctor": "reader", "vinculum": "bond, chain",
    "tyrannus": "tyrant", "clēmentia": "mildness, mercy", "patientia": "patience", "senātus": "senate", "ōrātor": "speaker", "sacerdōs": "priest",
    "aestās": "summer", "iānua": "door", "pectus": "breast, heart", "praemium": "reward, prize",
    "īra": "anger", "scientia": "knowledge", "victōria": "victory", "animus": "soul, spirit, mind", "amor": "love",
    "vīcīnus": "neighbor", "uxor": "wife", "virgō": "maiden", "adulēscēns": "young man", "metus": "fear", "mōs": "habit, custom",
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
  /** (2.37) the ablative that ūtor and its four companions take; (2.38) the dative that an adjective, a special verb or a compound takes */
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
  /** (2.40) a place without a preposition: to where (accusative), from where (ablative), at what place (locative) */
  function TO(word) { word.tag = "to where"; return word; }
  function FROM(word) { word.tag = "from where"; return word; }
  function AT(form, lemma, gloss) { return n(form, "loc", lemma, { g: gloss || LEX[lemma] }); }
  /** (2.40) time: how long (accusative), when (ablative) */
  function LONG(word) { word.tag = "how long"; return word; }
  function WHEN(word) { word.tag = "when"; return word; }
  function WITHIN(word) { word.tag = "within what time"; return word; }
  function FORIS(form) { return x(form || "forīs", "forīs", "out of doors, outside"); }
  /** (2.40) licet has no person: “it is permitted” */
  function LICET(form, gloss) { return v(form || "licet", "licet", gloss || "it is permitted, one may"); }
  /** (2.39) ut and nē that open an order told to someone (a jussive noun clause) */
  function UTJ(form) { return x(form || "ut", "ut", "to, that … should"); }
  function NEJ(form) { return x(form || "nē", "nē", "not to, that … should not"); }
  function FORTASSE(form) { return x(form || "Fortasse", "fortasse", "perhaps"); }
  function COTIDIE(form) { return x(form || "cōtīdiē", "cōtīdiē", "every day"); }
  /* (2.39) what an ut clause is, and what follows a verb of saying */
  var SAY3 = {
    ist: { label: "Indirect statement", sub: "says that …" },
    iq: { label: "Indirect question", sub: "says why, who, what" },
    jnc: { label: "Jussive noun clause", sub: "tells someone to …" },
    purp: { label: "Purpose clause", sub: "does it in order to …" }
  };
  function says3() { return pick(SAY3, ["ist", "iq", "jnc", "purp"]); }
  var UT4 = {
    jnc: { label: "Jussive noun clause", sub: "asks, tells, begs … to" },
    purp: { label: "Purpose clause", sub: "does it to, so that" },
    res: { label: "Result clause", sub: "so … that" },
    fact: { label: "A fact with “as”", sub: "no subjunctive" }
  };
  function uts4() { return pick(UT4, ["jnc", "purp", "res", "fact"]); }
  /* (2.38) why a word stands in the dative */
  var DATW = {
    wadj: { label: "An adjective wants it", sub: "dear to, useful to" },
    wspc: { label: "A special verb wants it", sub: "trust to, do harm to" },
    wcmp: { label: "A compound verb wants it", sub: "put before, smile upon" },
    wrec: { label: "It is the receiver", sub: "gives to, shows to" },
    wdoe: { label: "It is the doer", sub: "must be done by" }
  };
  function whys(keys) { return pick(DATW, keys); }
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
  var CASES = { nom: "Nominative", gen: "Genitive", dat: "Dative", acc: "Accusative", abl: "Ablative", loc: "Locative" };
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

  /* (2.40) chapter 37's prompts */
  var WHERE_PROMPT = "What does the highlighted word tell?";
  var PLACE4 = {
    stays: { label: "At what place", sub: "in …, at …" },
    goes: { label: "To what place", sub: "to …, home" },
    leaves: { label: "From what place", sub: "from …" },
    owner: { label: "Whose it is", sub: "of …" }
  };
  function places4() { return pick(PLACE4, ["stays", "goes", "leaves", "owner"]); }
  var TIME4 = {
    long: { label: "How long", sub: "for … hours, years" },
    when: { label: "When", sub: "at, on, in, within" },
    obj: { label: "The object", sub: "whom? what?" },
    place: { label: "To what place", sub: "to where?" }
  };
  function times4() { return pick(TIME4, ["long", "when", "obj", "place"]); }
  /* (2.39) chapter 36's prompts */
  var CLAUSE_PROMPT = "What kind of clause is the highlighted verb in?";
  /** a direct order put after a main verb and its ut or nē */
  function ORDER(order, main) { return "<i>" + order + "</i> How does it go on after <i>" + main + "</i>?"; }
  /** a clause carried from one main verb to another */
  function MOVE(line, main) { return "<i>" + line + "</i> What stands after <i>" + main + "</i>?"; }
  /** the same order with the other verb */
  function WITH(line, verb) { return "<i>" + line + "</i> Which says it with <i>" + verb + "</i>?"; }
  /* (2.38) chapter 35's prompts */
  var DATW_PROMPT = "Why is the highlighted word a dative?";
  var MEAN_PROMPT = "What does the highlighted word mean here?";
  /** what a special verb says, word for word */
  function LITERAL(la) { return "What does <i>" + la + "</i> say, word for word?"; }
  /* (2.38) a relative in the dative beside a special verb: it points back to its
     noun; the unit's table names the verb it goes with */
  function RELD(form, gloss, antecedent) { return REL(form, "dat", gloss, antecedent); }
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
    /* 1 ------------------------------------------------------------------ */
    {
      id: "c37-eo", n: 1, title: "The Verb “Go”", notebook: "c37-eo-indicative",
      blurb: "Eō, īs, it: the verb “go” in the present.",
      briefing: [
        { mood: "wave", say: "“Go” is an irregular verb: <i>eō, īre, iī, itum</i>. It is very short, and Latin uses it all the time." },
        { mood: "think", say: "The stem is one letter, <b>ī-</b>. The endings are the ones you know: <i>īs, īmus, ītis</i>, and the infinitive <i>īre</i>." },
        { mood: "point", point: "notebook", say: "Before <b>a</b>, <b>o</b> or <b>u</b> the stem is <b>e-</b>: <i>eō</i>, “I go”; <i>eunt</i>, “they go”. The Notebook has the whole row." },
        { mood: "think", say: "<i>It</i> is “he / she / it goes”. Its <b>i</b> is short, as the vowel before a final <b>-t</b> always is." },
        { mood: "search", say: "<i>Eō</i> has a twin, the ablative of <i>is</i>: <i>cum eō</i>, “with him”. The words around it tell you which one you have." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "eō, īs, it, īmus, ītis, eunt" },
          { k: "verb", text: "the stem: ī-, but e- before a, o and u" },
          { k: "verb", text: "eunt: they go; erunt: they will be" },
          { k: "abl", text: "cum eō: with him; eō: I go" },
          { k: "acc", text: "ad urbem it: he goes to the city" }
        ]
      },
      questions: [
        { id: "c37-eo-1", type: "choice", shuffle: true, gap: true, prompt: "“The sailor <u>goes</u> to the ship.”" + GAP_PROMPT,
          words: [n("Nauta", "nom", "nauta"), AD(), AFTER(n("nāvem", "acc", "nāvis"), "ad"), P(T(v("it", "eō", "goes")), ".")],
          translation: "The sailor <b>goes</b> to the ship.",
          options: forms(["it", "īs", "eunt", "īre"]), answer: "it",
          whyNot: {
            "īs": "That is “you (sg.) go”.",
            "eunt": "That is “they go”. The sailor is one.",
            "īre": "That is “to go”. The sentence needs a verb with a person."
          },
          clues: [
            { say: "The sailor is one person.", eliminates: "eunt" },
            { say: "Nobody is talked to here.", eliminates: "īs" }
          ],
          why: "The stem is <b>i-</b> and the ending <b>-t</b>: <i>it</i>, “he goes”. That is the whole word." },
        { id: "c37-eo-2", type: "choice", shuffle: true, gap: true, prompt: "“<u>We are going</u> into the city.”" + GAP_PROMPT,
          words: [IN("In", "into"), AFTER(n("urbem", "acc", "urbs"), "in"), P(T(v("īmus", "eō", "we are going")), ".")],
          translation: "<b>We are going</b> into the city.",
          options: forms(["īmus", "ītis", "eunt", "eō"]), answer: "īmus",
          whyNot: {
            "ītis": "That is “you (pl.) are going”.",
            "eunt": "That is “they are going”.",
            "eō": "That is “I am going”: one person alone."
          },
          clues: [
            { say: "I am one of those who go.", eliminates: "eunt" },
            { say: "It is more than one person.", eliminates: "eō" }
          ],
          why: "“We” is <b>-mus</b>, and before an <b>m</b> the stem stays <b>ī-</b>: <i>īmus</i>." },
        { id: "c37-eo-3", type: "choice", shuffle: true, prompt: SAYSEN("eō", "they go"),
          options: forms(["eunt", "erunt", "it", "īmus"]), answer: "eunt",
          whyNot: {
            "erunt": "That is “they will be”, a form of <i>sum</i>.",
            "it": "That is “he / she / it goes”.",
            "īmus": "That is “we go”."
          },
          clues: [
            { say: "The verb is “go”, not “be”.", eliminates: "erunt" },
            { say: "It is more than one person.", eliminates: "it" }
          ],
          why: "Before a <b>u</b> the stem is <b>e-</b>: <i>eunt</i>. One letter more, <i>erunt</i>, and it is “they will be”." },
        { id: "c37-eo-4", type: "choice", shuffle: true, prompt: WHOIS("ītis"),
          options: persons(["2p", "2s", "1p", "3p"]), answer: "2p",
          whyNot: {
            "2s": "“You (sg.) go” is <i>īs</i>.",
            "1p": "“We go” is <i>īmus</i>.",
            "3p": "“They go” is <i>eunt</i>."
          },
          clues: [
            { say: "The ending is not <b>-mus</b>.", eliminates: "1p" },
            { say: "The ending is not <b>-s</b>.", eliminates: "2s" }
          ],
          why: "<b>-tis</b> speaks to more than one, here as in <i>audītis</i>: <i>ītis</i>, “you (pl.) go”." },
        { id: "c37-eo-5", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [CUM("Cum"), T(AFTER(pr("eō", "abl", "is", "him, it; this, that"), "cum")), AD(), AFTER(n("forum", "acc", "forum"), "ad"), P(v("eō", "eō", "I go"), ".")],
          translation: "I go to the forum with <b>him</b>.",
          options: meanings([["man", "him"], ["move", "I go"], ["woman", "her"], ["many", "them"]]), answer: "man",
          whyNot: {
            move: "“I go” is the other <i>eō</i>, at the end.",
            woman: "“With her” is <i>cum eā</i>.",
            many: "“With them” is <i>cum eīs</i>."
          },
          clues: [
            { say: "After <i>cum</i> stands an ablative, not a verb.", eliminates: "move" },
            { say: "It is one person.", eliminates: "many" }
          ],
          why: "Two words look the same. After <i>cum</i> it is the ablative of <i>is</i>, “him”; at the end it is the verb." },
        { id: "c37-eo-6", type: "choice", shuffle: true, prompt: SAYS("Ad mare eunt"),
          options: meanings([["go", "They go to the sea"], ["be", "They will be at the sea"], ["one", "He goes to the sea"], ["back", "They come from the sea"]]), answer: "go",
          whyNot: {
            be: "“They will be” is <i>erunt</i>.",
            one: "“He goes” is <i>it</i>.",
            back: "“They come” is <i>veniunt</i>, and <i>ad</i> is “to”."
          },
          clues: [
            { say: "The preposition is <i>ad</i>.", eliminates: "back" },
            { say: "The ending is <b>-nt</b>.", eliminates: "one" }
          ],
          why: "<i>Ad</i> with the accusative tells where they are heading: <i>ad mare</i>, “to the sea”. <i>Eunt</i> is “they go”." },
        { id: "c37-eo-7", type: "choice", shuffle: true, prompt: "When does the stem of <i>eō</i> turn from <b>ī-</b> into <b>e-</b>?",
          options: meanings([["vowel", "Before a, o and u"], ["tee", "Before t"], ["plural", "In the plural"], ["ess", "Before s and m"]]), answer: "vowel",
          whyNot: {
            tee: "Before <b>t</b> it keeps its <b>i</b>: <i>it, ītis</i>.",
            plural: "<i>Īmus</i> and <i>ītis</i> are plurals and keep the <b>ī-</b>.",
            ess: "<i>Īs</i> and <i>īmus</i> keep the <b>ī-</b>."
          },
          clues: [
            { say: "Look at <i>ītis</i>.", eliminates: "tee" },
            { say: "Look at <i>īmus</i>.", eliminates: "plural" }
          ],
          why: "Two forms of the present have it, <i>eō</i> and <i>eunt</i>: there the stem stands before another vowel." },
        { id: "c37-eo-8", type: "choice", shuffle: true, gap: true, prompt: "“<u>I am going</u> to my father.”" + GAP_PROMPT,
          words: [AD("Ad"), AFTER(n("patrem", "acc", "pater"), "ad"), A(pr("meum", "acc", "meus", "my"), "patrem"), P(T(v("eō", "eō", "I am going")), ".")],
          translation: "<b>I am going</b> to my father.",
          options: forms(["eō", "it", "īmus", "īre"]), answer: "eō",
          whyNot: {
            "it": "That is “he / she / it is going”.",
            "īmus": "That is “we are going”. I am alone.",
            "īre": "That is “to go”: it names no person."
          },
          clues: [
            { say: "One person speaks, and goes.", eliminates: "īmus" },
            { say: "The one who goes is talking.", eliminates: "it" }
          ],
          why: "“I” is <b>-ō</b>, and before an <b>o</b> the stem is <b>e-</b>: <i>eō</i>." },
        { id: "c37-eo-9", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Puerī", "nom", "puer"), AD(), AFTER(n("magistrum", "acc", "magister"), "ad"), P(T(vq("eunt", "eō", "go")), ".")],
          translation: "The boys <b>are going</b> to the teacher.",
          options: meanings([["now", "are going"], ["later", "will go"], ["being", "will be"], ["leading", "are leading"]]), answer: "now",
          whyNot: {
            later: "“They will go” is <i>ībunt</i>, with the sign <b>-bu-</b>.",
            being: "“They will be” is <i>erunt</i>. Look for the <b>r</b>.",
            leading: "“They are leading” is <i>dūcunt</i>."
          },
          clues: [
            { say: "There is no <b>r</b> in the verb.", eliminates: "being" },
            { say: "There is no <b>b</b> in the verb.", eliminates: "later" }
          ],
          why: "<i>Eunt</i> is the stem <b>e-</b> and <b>-unt</b>: present, “they go” or “they are going”." },
        { id: "c37-eo-10", type: "choice", shuffle: true, prompt: MEANS("eō, īre"),
          options: meanings([["move", "go"], ["arrive", "come"], ["exist", "be"], ["post", "send"]]), answer: "move",
          whyNot: {
            arrive: "“Come” is <i>veniō, venīre</i>.",
            exist: "“Be” is <i>sum, esse</i>.",
            post: "“Send” is <i>mittō, mittere</i>."
          },
          clues: [
            { say: "Its present is <i>eō, īs, it</i>, not <i>sum, es, est</i>.", eliminates: "exist" },
            { say: "No letter is needed for it, only feet.", eliminates: "post" }
          ],
          why: "<i>Eō, īre, iī, itum</i> is “go”. An “exit” is where one goes out, a “transit” a going across." },
        { id: "c37-eo-11", type: "choice", shuffle: true, prompt: "<i>Īs</i> is said to one person. How do you say it to many?",
          options: forms(["ītis", "īmus", "eunt", "estis"]), answer: "ītis",
          whyNot: {
            "īmus": "That is “we go”.",
            "eunt": "That is “they go”.",
            "estis": "That is “you (pl.) are”."
          },
          clues: [
            { say: "The verb is “go”, not “be”.", eliminates: "estis" },
            { say: "You (sg.) do not count yourself in.", eliminates: "īmus" }
          ],
          why: "One person: <i>īs</i>. More than one: <i>ītis</i>. The stem <b>ī-</b> stays, the ending changes." },
        { id: "c37-eo-12", type: "choice", shuffle: true, prompt: SAYSEN("eō", "you (sg.) go"),
          options: forms(["īs", "is", "ītis", "it"]), answer: "īs",
          whyNot: {
            "is": "With a short <b>i</b> it is the pronoun: “he”, “this”, “that”.",
            "ītis": "That is “you (pl.) go”.",
            "it": "That is “he / she / it goes”."
          },
          clues: [
            { say: "The verb has a long <b>ī</b> here.", eliminates: "is" },
            { say: "It is said to one person.", eliminates: "ītis" }
          ],
          why: "The long line is all that tells <i>īs</i>, “you (sg.) go”, from the pronoun <i>is</i>, “he”." },
        { id: "c37-eo-13", type: "choice", shuffle: true, gap: true, prompt: "“They go into the <u>cottage</u>.”" + GAP_PROMPT,
          words: [IN("In", "into"), T(AFTER(n("casam", "acc", "casa", { g: "cottage" }), "in")), P(v("eunt", "eō", "they go"), ".")],
          translation: "They go into the <b>cottage</b>.",
          options: forms(["casam", "casā", "casās", "casārum"]), answer: "casam",
          whyNot: {
            "casā": "<i>In casā</i> is “in the cottage”: they are there already.",
            "casās": "That is more than one: “into the cottages”.",
            "casārum": "That is “of the cottages”."
          },
          clues: [
            { say: "They are not inside yet.", eliminates: "casā" },
            { say: "There is one cottage.", eliminates: "casās" }
          ],
          why: "“Into” is <i>in</i> with the accusative: to where? <i>In casam</i>. With the ablative it tells where." },
        { id: "c37-eo-14", type: "choice", shuffle: true, prompt: LATIN("You (pl.) go; I stay."),
          options: forms(["Vōs ītis; ego maneō", "Vōs estis; ego maneō", "Tū īs; ego maneō", "Vōs ītis; nōs manēmus"]), answer: "Vōs ītis; ego maneō",
          whyNot: {
            "Vōs estis; ego maneō": "<i>Estis</i> is “you (pl.) are”.",
            "Tū īs; ego maneō": "<i>Tū īs</i> is said to one person.",
            "Vōs ītis; nōs manēmus": "<i>Nōs manēmus</i> is “we stay”."
          },
          clues: [
            { say: "It is said to more than one person.", eliminates: "Tū īs; ego maneō" },
            { say: "Only one person stays.", eliminates: "Vōs ītis; nōs manēmus" }
          ],
          why: "The endings name the persons already. <i>Vōs</i> and <i>ego</i> stand here because the two do different things." }
      ]
    },
    /* 2 ------------------------------------------------------------------ */
    {
      id: "c37-ibam", n: 2, title: "Was Going, Will Go", notebook: "c37-eo-indicative",
      blurb: "Ībam, “I was going”; ībō, “I will go”.",
      briefing: [
        { mood: "wave", say: "Yesterday and tomorrow are easy with <i>eō</i>. It takes the signs of <i>laudō</i>: <b>-bā-</b> for the past, <b>-bi-</b> for the future." },
        { mood: "think", say: "“I was going” or “I used to go” is <i>ībam, ībās, ībat</i>. No <b>-ē-</b> stands before the sign, as it does in <i>audiēbam</i>." },
        { mood: "point", point: "notebook", say: "“I will go” is <i>ībō, ībis, ībit</i>, with the endings of <i>laudābō</i>. The Notebook sets the three tenses side by side." },
        { mood: "think", say: "So one small sign tells the time: <i>it</i>, “he goes”; <i>ībat</i>, “he was going”; <i>ībit</i>, “he will go”." },
        { mood: "search", say: "Look twice at <i>ibi</i>. It has no long line and no ending of a verb. It is the little word “there”." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "ībam, ībās, ībat, ībāmus, ībātis, ībant" },
          { k: "verb", text: "ībō, ībis, ībit, ībimus, ībitis, ībunt" },
          { k: "verb", text: "it: he goes; ībat: he was going" },
          { k: "verb", text: "ībit: he will go; erit: he will be" },
          { k: "verb", text: "ibi: there; ībis: you (sg.) will go" }
        ]
      },
      questions: [
        { id: "c37-ibam-1", type: "choice", shuffle: true, gap: true, prompt: "“The boys <u>were going</u> to school.”" + GAP_PROMPT,
          words: [n("Puerī", "nom", "puer"), AD(), AFTER(n("lūdum", "acc", "lūdus", { g: "school" }), "ad"), P(T(v("ībant", "eō", "were going")), ".")],
          translation: "The boys <b>were going</b> to school.",
          options: forms(["ībant", "ībunt", "eunt", "ībat"]), answer: "ībant",
          whyNot: {
            "ībunt": "That is “they will go”: later, not before.",
            "eunt": "That is “they are going”: now.",
            "ībat": "That is “he / she / it was going”. The boys are many."
          },
          clues: [
            { say: "There are several boys.", eliminates: "ībat" },
            { say: "It is not going on now.", eliminates: "eunt" }
          ],
          why: "The sign <b>-ba-</b> sets it in the past: <i>ībant</i>, “they were going”. The stem in front of it is only <b>ī-</b>." },
        { id: "c37-ibam-2", type: "choice", shuffle: true, gap: true, prompt: "“<u>I will go</u> with my sister.”" + GAP_PROMPT,
          words: [CUM("Cum"), AFTER(n("sorōre", "abl", "soror"), "cum"), A(pr("meā", "abl", "meus", "my"), "sorōre"), P(T(v("ībō", "eō", "I will go")), ".")],
          translation: "<b>I will go</b> with my sister.",
          options: forms(["ībō", "ībam", "eō", "erō"]), answer: "ībō",
          whyNot: {
            "ībam": "That is “I was going”.",
            "eō": "That is “I go”: now, not later.",
            "erō": "That is “I will be”, a form of <i>sum</i>."
          },
          clues: [
            { say: "The verb is “go”, not “be”.", eliminates: "erō" },
            { say: "It is still to come.", eliminates: "ībam" }
          ],
          why: "<b>-bō</b> is “I will”, as in <i>laudābō</i>: <i>ībō</i>, “I will go”." },
        { id: "c37-ibam-3", type: "choice", shuffle: true, prompt: SAYSEN("eō", "we used to go"),
          options: forms(["ībāmus", "ībimus", "īmus", "ībant"]), answer: "ībāmus",
          whyNot: {
            "ībimus": "That is “we will go”: <b>-bi-</b>, not <b>-bā-</b>.",
            "īmus": "That is “we go”: no sign at all.",
            "ībant": "That is “they used to go”."
          },
          clues: [
            { say: "I am one of those people.", eliminates: "ībant" },
            { say: "It is past, not still to come.", eliminates: "ībimus" }
          ],
          why: "<b>-bā-</b> for “used to”, <b>-mus</b> for “we”: <i>ībāmus</i>. With <b>-bi-</b> for <b>-bā-</b> it would be “we will go”." },
        { id: "c37-ibam-4", type: "choice", shuffle: true, prompt: WHOIS("ībitis"),
          options: persons(["2p", "2s", "1p", "3p"]), answer: "2p",
          whyNot: {
            "2s": "“You (sg.) will go” is <i>ībis</i>.",
            "1p": "“We will go” is <i>ībimus</i>.",
            "3p": "“They will go” is <i>ībunt</i>."
          },
          clues: [
            { say: "“They” would end in <b>-unt</b>.", eliminates: "3p" },
            { say: "It speaks to more than one person.", eliminates: "2s" }
          ],
          why: "<b>-bi-</b> is the future, <b>-tis</b> is “you (pl.)”: <i>ībitis</i>, “you (pl.) will go”." },
        { id: "c37-ibam-5", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Soror", "nom", "soror"), A(pr("mea", "nom", "meus", "my"), "Soror"), AD(), AFTER(n("urbem", "acc", "urbs"), "ad"), P(T(vq("ībit", "eō", "go")), ".")],
          translation: "My sister <b>will go</b> to the city.",
          options: meanings([["later", "will go"], ["now", "is going"], ["before", "was going"], ["being", "will be"]]), answer: "later",
          whyNot: {
            now: "“She is going” is <i>it</i>, with no sign.",
            before: "“She was going” is <i>ībat</i>, with an <b>a</b>.",
            being: "“She will be” is <i>erit</i>, from <i>sum</i>."
          },
          clues: [
            { say: "The verb is <i>eō</i>, not <i>sum</i>.", eliminates: "being" },
            { say: "<b>-bi-</b> is no sign of the past.", eliminates: "before" }
          ],
          why: "<i>Ībit</i> has the <b>-bi-</b> of <i>laudābit</i>: my sister has not left yet, she “will go”." },
        { id: "c37-ibam-6", type: "choice", shuffle: true, prompt: WHATIS("ībat"),
          options: tms(["ii", "fi", "pi", "pf"]), answer: "ii",
          whyNot: {
            fi: "The future is <i>ībit</i>, “he will go”.",
            pi: "The present is <i>it</i>, “he goes”.",
            pf: "The perfect is built on the third part, <i>iī</i>."
          },
          clues: [
            { say: "It has a sign between the stem and the <b>-t</b>.", eliminates: "pi" },
            { say: "The sign is not <b>-bi-</b>.", eliminates: "fi" }
          ],
          why: "<b>-ba-</b> is the sign of the imperfect in every verb: <i>ībat</i>, “he was going” or “he used to go”." },
        { id: "c37-ibam-7", type: "choice", shuffle: true, prompt: "How does <i>eō</i> make its future tense?",
          options: meanings([["one", "-bi-, like laudābit"], ["four", "-e-, like audiet"], ["back", "-ba-, like laudābat"], ["maybe", "-re-, like laudāret"]]), answer: "one",
          whyNot: {
            four: "That is the way of <i>agō</i> and <i>audiō</i>. <i>Eō</i> does not take it.",
            back: "<b>-ba-</b> makes the imperfect: <i>ībat</i>, “he was going”.",
            maybe: "<i>Laudāret</i> is an imperfect subjunctive."
          },
          clues: [
            { say: "“Was going” is not what we want.", eliminates: "back" },
            { say: "We are in the indicative.", eliminates: "maybe" }
          ],
          why: "The infinitive <i>īre</i> looks like <i>audīre</i>, but the future goes with <i>laudō</i>: <i>ībō, ībis, ībit</i>." },
        { id: "c37-ibam-8", type: "choice", shuffle: true, gap: true, prompt: "“<u>You (pl.) used to go</u> to the sea.”" + GAP_PROMPT,
          words: [AD("Ad"), AFTER(n("mare", "acc", "mare"), "ad"), P(T(v("ībātis", "eō", "you (pl.) used to go")), ".")],
          translation: "<b>You (pl.) used to go</b> to the sea.",
          options: forms(["ībātis", "ībitis", "ītis", "ībās"]), answer: "ībātis",
          whyNot: {
            "ībitis": "That is “you (pl.) will go”.",
            "ītis": "That is “you (pl.) go”.",
            "ībās": "That is “you (sg.) used to go”."
          },
          clues: [
            { say: "It is said to more than one.", eliminates: "ībās" },
            { say: "It is over; nobody plans it.", eliminates: "ībitis" }
          ],
          why: "“Used to” is <b>-bā-</b>, “you (pl.)” is <b>-tis</b>: <i>ībātis</i>." },
        { id: "c37-ibam-9", type: "choice", shuffle: true, prompt: SAYS("Ad forum ībās"),
          options: meanings([["ago", "You (sg.) used to go to the forum"], ["soon", "You (sg.) will go to the forum"], ["many", "You (pl.) used to go to the forum"], ["self", "I used to go to the forum"]]), answer: "ago",
          whyNot: {
            soon: "“You (sg.) will go” is <i>ībis</i>.",
            many: "“You (pl.) used to go” is <i>ībātis</i>.",
            self: "“I used to go” is <i>ībam</i>."
          },
          clues: [
            { say: "The ending <b>-s</b> speaks to one person.", eliminates: "many" },
            { say: "<b>-bā-</b> looks back, not forward.", eliminates: "soon" }
          ],
          why: "The stem <b>ī-</b>, the sign <b>-bā-</b>, the ending <b>-s</b>: each letter counts in so short a verb." },
        { id: "c37-ibam-10", type: "choice", shuffle: true, gap: true, prompt: "“<u>There</u> we will see the king.”" + WORD_PROMPT,
          words: [T(x("Ibi", "ibi", "there")), n("rēgem", "acc", "rēx"), P(v("vidēbimus", "videō", "we will see"), ".")],
          translation: "<b>There</b> we will see the king.",
          options: forms(["Ibi", "Ubi", "Ībō", "Ībit"]), answer: "Ibi",
          whyNot: {
            "Ubi": "That is “where” or “when”.",
            "Ībō": "That is a verb: “I will go”.",
            "Ībit": "That is a verb: “he / she / it will go”."
          },
          clues: [
            { say: "The word tells a place, not an act.", eliminates: "Ībit" },
            { say: "It does not ask “where”.", eliminates: "Ubi" }
          ],
          why: "<i>Ibi</i> has two short vowels and never changes. A form of <i>eō</i> has a long <b>ī-</b> before the <b>b</b>." },
        { id: "c37-ibam-11", type: "choice", shuffle: true, prompt: LATIN("They will go; we will stay."),
          options: forms(["Ībunt; nōs manēbimus", "Erunt; nōs manēbimus", "Ībant; nōs manēbāmus", "Eunt; nōs manēmus"]), answer: "Ībunt; nōs manēbimus",
          whyNot: {
            "Erunt; nōs manēbimus": "<i>Erunt</i> is “they will be”.",
            "Ībant; nōs manēbāmus": "That is “they were going; we were staying”.",
            "Eunt; nōs manēmus": "That is “they go; we stay”."
          },
          clues: [
            { say: "Both verbs tell what is still to come.", eliminates: "Eunt; nōs manēmus" },
            { say: "The first verb is “go”, not “be”.", eliminates: "Erunt; nōs manēbimus" }
          ],
          why: "The same sign makes both futures: <i>ībunt</i> and <i>manēbimus</i>. In “they” the <b>-bi-</b> becomes <b>-bu-</b>." },
        { id: "c37-ibam-12", type: "choice", shuffle: true, prompt: "<i>Hodiē īs</i>, “today you (sg.) go”. And tomorrow?",
          options: forms(["Crās ībis", "Crās ībās", "Crās eris", "Crās ībitis"]), answer: "Crās ībis",
          whyNot: {
            "Crās ībās": "“You (sg.) used to go” does not fit “tomorrow”.",
            "Crās eris": "<i>Eris</i> is “you (sg.) will be”.",
            "Crās ībitis": "That is said to more than one person."
          },
          clues: [
            { say: "It is still said to one person.", eliminates: "Crās ībitis" },
            { say: "Tomorrow is not the past.", eliminates: "Crās ībās" }
          ],
          why: "<i>Crās</i> wants the future: <i>īs</i> becomes <i>ībis</i>. <b>-bi-</b> goes in before the ending." },
        { id: "c37-ibam-13", type: "choice", shuffle: true, gap: true, prompt: "“We will go into the <u>fields</u>.”" + GAP_PROMPT,
          words: [IN("In", "into"), T(AFTER(n("agrōs", "acc", "ager", { g: "fields" }), "in")), P(v("ībimus", "eō", "we will go"), ".")],
          translation: "We will go into the <b>fields</b>.",
          options: forms(["agrōs", "agrīs", "agrum", "agrī"]), answer: "agrōs",
          whyNot: {
            "agrīs": "<i>In agrīs</i> is “in the fields”: we are there already.",
            "agrum": "That is one field alone.",
            "agrī": "<i>In</i> takes the ablative or the accusative, no other case."
          },
          clues: [
            { say: "There is more than one field.", eliminates: "agrum" },
            { say: "We are not there yet.", eliminates: "agrīs" }
          ],
          why: "“Into” with a verb of going is <i>in</i> and the accusative: <i>in agrōs ībimus</i>." },
        { id: "c37-ibam-14", type: "choice", shuffle: true, prompt: LATIN("Who will go with me?"),
          options: forms(["Quis mēcum ībit?", "Quis mēcum erit?", "Quis mēcum ībat?", "Quis tēcum ībit?"]), answer: "Quis mēcum ībit?",
          whyNot: {
            "Quis mēcum erit?": "That is “Who will be with me?”",
            "Quis mēcum ībat?": "That is “Who was going with me?”",
            "Quis tēcum ībit?": "<i>Tēcum</i> is “with you (sg.)”."
          },
          clues: [
            { say: "It is I who want company.", eliminates: "Quis tēcum ībit?" },
            { say: "The trip has not begun.", eliminates: "Quis mēcum ībat?" }
          ],
          why: "<i>Cum</i> hangs on to the pronoun: <i>mēcum</i>. And “will go” is <i>ībit</i>, with <b>-bi-</b>." }
      ]
    },
    /* 3 ------------------------------------------------------------------ */
    {
      id: "c37-ii", n: 3, title: "Went and Had Gone", notebook: "c37-eo-perfect",
      blurb: "Iī, “I went”; ieram, “I had gone”; ierō, “I will have gone”.",
      briefing: [
        { mood: "wave", say: "The third part of <i>eō</i> is <i>iī</i>, “I went”. Its perfect stem is one letter, <b>i-</b>: no other verb has a shorter one." },
        { mood: "think", say: "The endings are those of every perfect: <i>iī, iit, iimus, iērunt</i>. So two letters <b>i</b> often stand side by side." },
        { mood: "think", say: "Before an <b>s</b> the two run together into one long <b>ī</b>: <i>īstī</i>, “you (sg.) went”, and <i>īstis</i>, “you (pl.) went”." },
        { mood: "point", point: "notebook", say: "<i>Ieram</i> is “I had gone”, <i>ierō</i> “I will have gone”. The Notebook has all three tenses in one chart." },
        { mood: "search", say: "Count the letters: <i>it</i>, “he goes”; <i>iit</i>, “he went”. And <i>erat</i> is “he was”, but <i>ierat</i> “he had gone”." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "iī, īstī, iit, iimus, īstis, iērunt" },
          { k: "verb", text: "ii- before s becomes ī-: īstī, īstis" },
          { k: "verb", text: "ieram: I had gone; ierō: I will have gone" },
          { k: "verb", text: "it: he goes; iit: he went" },
          { k: "verb", text: "erat: he was; ierat: he had gone" }
        ]
      },
      questions: [
        { id: "c37-ii-1", type: "choice", shuffle: true, gap: true, prompt: "“The king <u>went</u> into the city.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), IN("in", "into"), AFTER(n("urbem", "acc", "urbs"), "in"), P(T(v("iit", "eō", "went")), ".")],
          translation: "The king <b>went</b> into the city.",
          options: forms(["iit", "it", "ierat", "iērunt"]), answer: "iit",
          whyNot: {
            "it": "With one <b>i</b> it is “he goes”: now.",
            "ierat": "That is “he had gone”: one step further back.",
            "iērunt": "That is “they went”. The king is one."
          },
          clues: [
            { say: "One person went.", eliminates: "iērunt" },
            { say: "It is over; he is there now.", eliminates: "it" }
          ],
          why: "The perfect stem <b>i-</b> and the ending <b>-it</b> make two letters <b>i</b>: <i>iit</i>, “he went”." },
        { id: "c37-ii-2", type: "choice", shuffle: true, prompt: SAYSEN("eō", "I went"),
          options: forms(["iī", "eō", "ībam", "ierō"]), answer: "iī",
          whyNot: {
            "eō": "That is “I go”.",
            "ībam": "That is “I was going”: on the way, not there.",
            "ierō": "That is “I will have gone”."
          },
          clues: [
            { say: "It is not going on now.", eliminates: "eō" },
            { say: "Nothing in it is still to come.", eliminates: "ierō" }
          ],
          why: "The third part of the entry is always “I …ed”: <i>eō, īre, iī, itum</i>. So <i>iī</i> is “I went”." },
        { id: "c37-ii-3", type: "choice", shuffle: true, prompt: "The perfect of <i>eō</i> has <b>ii-</b>. What becomes of it before an <b>s</b>?",
          options: meanings([["melt", "It becomes one long ī"], ["change", "It becomes e-"], ["gone", "It falls away"], ["same", "It stays as it is"]]), answer: "melt",
          whyNot: {
            change: "The <b>e-</b> belongs to the present, before <b>a</b>, <b>o</b> and <b>u</b>.",
            gone: "Then nothing would be left of the verb but its ending.",
            same: "It stays before <b>t</b> and <b>m</b>: <i>iit, iimus</i>. Before <b>s</b> it does not."
          },
          clues: [
            { say: "The stem of <i>eunt</i> has no place here.", eliminates: "change" },
            { say: "Something of the stem must be left.", eliminates: "gone" }
          ],
          why: "<i>Īstī</i> and <i>īstis</i> have it, and later you will meet it in <i>īsse</i>, “to have gone”." },
        { id: "c37-ii-4", type: "choice", shuffle: true, prompt: WHOIS("īstis"),
          options: persons(["2p", "2s", "1p", "3p"]), answer: "2p",
          whyNot: {
            "2s": "“You (sg.) went” is <i>īstī</i>.",
            "1p": "“We went” is <i>iimus</i>.",
            "3p": "“They went” is <i>iērunt</i>."
          },
          clues: [
            { say: "“We” would end in <b>-mus</b>.", eliminates: "1p" },
            { say: "Somebody is talked to.", eliminates: "3p" }
          ],
          why: "<b>-stis</b> is “you (pl.)” in every perfect: <i>vēnistis</i>, “you (pl.) came”; <i>īstis</i>, “you (pl.) went”." },
        { id: "c37-ii-5", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Pater", "nom", "pater"), A(pr("meus", "nom", "meus", "my"), "Pater"), AD(), AFTER(n("mare", "acc", "mare"), "ad"), P(T(vq("ierat", "eō", "go")), ".")],
          translation: "My father <b>had gone</b> to the sea.",
          options: meanings([["earlier", "had gone"], ["then", "went"], ["was", "was"], ["ready", "will have gone"]]), answer: "earlier",
          whyNot: {
            then: "“He went” is <i>iit</i>.",
            was: "“He was” is <i>erat</i>, with no <b>i-</b> in front.",
            ready: "“He will have gone” is <i>ierit</i>."
          },
          clues: [
            { say: "It is a form of <i>eō</i>, not of <i>sum</i>.", eliminates: "was" },
            { say: "It is not still to come.", eliminates: "ready" }
          ],
          why: "The perfect stem <b>i-</b> and <b>-erat</b>: “he had gone”. The pluperfect of every verb is built so." },
        { id: "c37-ii-6", type: "choice", shuffle: true, gap: true, prompt: "“<u>You (sg.) went</u> to them.”" + GAP_PROMPT,
          words: [AD("Ad"), AFTER(pr("eōs", "acc", "is", "them"), "ad"), P(T(v("īstī", "eō", "you (sg.) went")), ".")],
          translation: "<b>You (sg.) went</b> to them.",
          options: forms(["īstī", "istī", "īs", "īstis"]), answer: "īstī",
          whyNot: {
            "istī": "With a short <b>i</b> in front it is “those”, from <i>iste</i>.",
            "īs": "That is “you (sg.) go”.",
            "īstis": "That is “you (pl.) went”."
          },
          clues: [
            { say: "It is said to one person.", eliminates: "īstis" },
            { say: "The sentence needs a verb.", eliminates: "istī" }
          ],
          why: "<b>ii-</b> before <b>s</b> is one long <b>ī</b>: <i>īstī</i>. The long line is all that keeps it apart from <i>istī</i>, “those”." },
        { id: "c37-ii-7", type: "choice", shuffle: true, prompt: "<i>Iī</i> is “I went”. Which is “I had gone”?",
          options: forms(["ieram", "eram", "ierō", "ībam"]), answer: "ieram",
          whyNot: {
            "eram": "That is “I was”, from <i>sum</i>.",
            "ierō": "That is “I will have gone”.",
            "ībam": "That is “I was going”."
          },
          clues: [
            { say: "The verb is “go”, not “be”.", eliminates: "eram" },
            { say: "“Had” looks back, not forward.", eliminates: "ierō" }
          ],
          why: "Take the stem <b>i-</b> of <i>iī</i> and add <i>eram</i>: <i>ieram</i>, “I had gone”." },
        { id: "c37-ii-8", type: "choice", shuffle: true, prompt: SAYS("Omnēs iērunt"),
          options: meanings([["done", "All have gone"], ["now", "All are going"], ["earlier", "All had gone"], ["later", "All will go"]]), answer: "done",
          whyNot: {
            now: "“They are going” is <i>eunt</i>.",
            earlier: "“They had gone” is <i>ierant</i>, with an <b>a</b>.",
            later: "“They will go” is <i>ībunt</i>."
          },
          clues: [
            { say: "<b>-ērunt</b> is no ending of the present.", eliminates: "now" },
            { say: "There is no <b>-bu-</b> in the word.", eliminates: "later" }
          ],
          why: "<b>-ērunt</b> is “they” in the perfect: <i>iērunt</i>, “they went” or “they have gone”." },
        { id: "c37-ii-9", type: "choice", shuffle: true, gap: true, prompt: "“<u>I will have gone</u> before you (sg.).”" + GAP_PROMPT,
          words: [x("Ante", "ante", "before"), AFTER(pr("tē", "acc", "tū", "you (sg.)"), "ante"), P(T(v("ierō", "eō", "I will have gone")), ".")],
          translation: "<b>I will have gone</b> before you (sg.).",
          options: forms(["ierō", "erō", "ībō", "ieram"]), answer: "ierō",
          whyNot: {
            "erō": "That is “I will be”: the stem <b>i-</b> is missing.",
            "ībō": "That is “I will go”, not “will have gone”.",
            "ieram": "That is “I had gone”."
          },
          clues: [
            { say: "The verb is “go”, not “be”.", eliminates: "erō" },
            { say: "It is still to come.", eliminates: "ieram" }
          ],
          why: "The future perfect is the perfect stem and <b>-erō</b>: <i>i-</i> and <i>-erō</i>, “I will have gone”." },
        { id: "c37-ii-10", type: "choice", shuffle: true, prompt: LATIN("Why did they go?"),
          options: forms(["Cūr iērunt?", "Cūr eunt?", "Cūr ierant?", "Cūr ībunt?"]), answer: "Cūr iērunt?",
          whyNot: {
            "Cūr eunt?": "That is “Why do they go?”",
            "Cūr ierant?": "That is “Why had they gone?”",
            "Cūr ībunt?": "That is “Why will they go?”"
          },
          clues: [
            { say: "“Did” asks about the past.", eliminates: "Cūr eunt?" },
            { say: "“Did” is not “had”.", eliminates: "Cūr ierant?" }
          ],
          why: "English says “did they go”, Latin has one word for it: the perfect <i>iērunt</i>." },
        { id: "c37-ii-11", type: "choice", shuffle: true, prompt: WHATIS("iimus"),
          options: tms(["pf", "pi", "ppi", "ii"]), answer: "pf",
          whyNot: {
            pi: "The present is <i>īmus</i>, with one long <b>ī</b>.",
            ppi: "The pluperfect is <i>ierāmus</i>.",
            ii: "The imperfect is <i>ībāmus</i>, with <b>-bā-</b>."
          },
          clues: [
            { say: "It has no <b>-bā-</b>.", eliminates: "ii" },
            { say: "“We had” would have <b>-erā-</b>.", eliminates: "ppi" }
          ],
          why: "Two letters <b>i</b>: the perfect stem and <b>-imus</b>. <i>Īmus</i> is “we go”, <i>iimus</i> “we went”." },
        { id: "c37-ii-12", type: "choice", shuffle: true, prompt: "Which of these is a form of <i>sum</i>, not of <i>eō</i>?",
          options: forms(["erat", "ierat", "ībat", "iit"]), answer: "erat",
          whyNot: {
            "ierat": "That is “he had gone”: the stem <b>i-</b> stands in front.",
            "ībat": "That is “he was going”.",
            "iit": "That is “he went”."
          },
          clues: [
            { say: "The sign <b>-ba-</b> is no part of <i>sum</i>.", eliminates: "ībat" },
            { say: "The perfect of <i>sum</i> begins with <b>fu-</b>.", eliminates: "iit" }
          ],
          why: "<i>Erat</i> is “he was”. Put the stem of <i>iī</i> before it, and it is <i>ierat</i>, “he had gone”." },
        { id: "c37-ii-13", type: "choice", shuffle: true, gap: true, prompt: "“They had gone out of the <u>gate</u>.”" + GAP_PROMPT,
          words: [EX("Ex"), T(AFTER(n("portā", "abl", "porta", { g: "gate" }), "ex")), P(v("ierant", "eō", "they had gone"), ".")],
          translation: "They had gone out of the <b>gate</b>.",
          options: forms(["portā", "portam", "portīs", "portae"]), answer: "portā",
          whyNot: {
            "portam": "That is the accusative: “to” or “into” would need it.",
            "portīs": "That is more than one gate.",
            "portae": "<i>Ex</i> never takes the genitive or the dative."
          },
          clues: [
            { say: "They used one gate.", eliminates: "portīs" },
            { say: "They came from inside.", eliminates: "portam" }
          ],
          why: "From where? <i>Ex</i> with the ablative: <i>ex portā</i>. The verb is <i>ierant</i>, “they had gone”." },
        { id: "c37-ii-14", type: "choice", shuffle: true, prompt: LATIN("You (sg.) stayed; we went."),
          options: forms(["Tū mānsistī; nōs iimus", "Tū mānsistī; nōs īmus", "Tū manēs; nōs īmus", "Vōs mānsistis; nōs iimus"]), answer: "Tū mānsistī; nōs iimus",
          whyNot: {
            "Tū mānsistī; nōs īmus": "<i>Nōs īmus</i> is “we go”.",
            "Tū manēs; nōs īmus": "That is “you (sg.) stay; we go”.",
            "Vōs mānsistis; nōs iimus": "<i>Vōs</i> is said to more than one."
          },
          clues: [
            { say: "One person stayed.", eliminates: "Vōs mānsistis; nōs iimus" },
            { say: "“Stayed” is past.", eliminates: "Tū manēs; nōs īmus" }
          ],
          why: "Both verbs are perfects: <i>mānsistī</i> and <i>iimus</i>. The second <b>i</b> makes “we go” into “we went”." }
      ]
    },
    /* 4 ------------------------------------------------------------------ */
    {
      id: "c37-comps", n: 4, title: "Away, Back, Out and In", notebook: "c37-eo-compounds",
      blurb: "Abeō, redeō, exeō, ineō: “go” with a small word in front.",
      briefing: [
        { mood: "wave", say: "Set a small word before <i>eō</i> and you have a new verb: <i>abeō</i>, “go away”; <i>exeō</i>, “go out”; <i>redeō</i>, “go back”." },
        { mood: "think", say: "The small word keeps its sense. <i>Ad</i> is “to”, so <i>adeō</i> is “approach”. <i>In</i> is “into”, so <i>ineō</i> is “enter”." },
        { mood: "think", say: "Two have wandered off: <i>pereō</i> is “perish, be destroyed”, and <i>obeō</i> is “go up against, meet”. It can also be “die”." },
        { mood: "point", point: "notebook", say: "The forms are those of <i>eō</i>: <i>it</i> and <i>abit</i>, <i>ībit</i> and <i>redībit</i>. The Notebook sets three of the verbs side by side." },
        { mood: "search", say: "<i>Exit</i> is “he goes out”, <i>exiit</i> “he went out”. The second <b>i</b> still makes the difference." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "abeō: go away; redeō: go back, return" },
          { k: "verb", text: "exeō: go out; ineō: go in, enter" },
          { k: "verb", text: "adeō: go to, approach" },
          { k: "verb", text: "pereō: perish; obeō: meet; die" },
          { k: "verb", text: "exit: he goes out; exiit: he went out" }
        ]
      },
      questions: [
        { id: "c37-comps-1", type: "choice", shuffle: true, prompt: MEANS("redeō, redīre"),
          options: meanings([["home", "go back"], ["off", "go away"], ["open", "go out"], ["near", "approach"]]), answer: "home",
          whyNot: {
            off: "“Go away” is <i>abeō</i>. <i>Ab</i> is “away from”.",
            open: "“Go out” is <i>exeō</i>. <i>Ex</i> is “out of”.",
            near: "“Approach” is <i>adeō</i>. <i>Ad</i> is “to”."
          },
          clues: [
            { say: "<i>Ab</i> is not in the word.", eliminates: "off" },
            { say: "<i>Ex</i> is not in it either.", eliminates: "open" }
          ],
          why: "The first letters are <b>re-</b>, “back”, as in English “return”. The <b>d</b> only makes it easier to say." },
        { id: "c37-comps-2", type: "choice", shuffle: true, gap: true, prompt: "“The boys <u>go out</u> of the cottage.”" + GAP_PROMPT,
          words: [n("Puerī", "nom", "puer"), EX("ē"), AFTER(n("casā", "abl", "casa", { g: "cottage" }), "ē"), P(T(v("exeunt", "exeō", "go out")), ".")],
          translation: "The boys <b>go out</b> of the cottage.",
          options: forms(["exeunt", "ineunt", "redeunt", "exit"]), answer: "exeunt",
          whyNot: {
            "ineunt": "That is “they go in”: the other way.",
            "redeunt": "That is “they go back”.",
            "exit": "That is “he / she / it goes out”. The boys are many."
          },
          clues: [
            { say: "There are several boys.", eliminates: "exit" },
            { say: "They are inside at first.", eliminates: "ineunt" }
          ],
          why: "<i>Ex</i> stands twice: in the verb <i>exeunt</i>, and as <i>ē</i> before <i>casā</i>. Latin likes to say it both times." },
        { id: "c37-comps-3", type: "choice", shuffle: true, gap: true, prompt: "“<u>I will return</u> before night.”" + GAP_PROMPT,
          words: [x("Ante", "ante", "before"), AFTER(n("noctem", "acc", "nox"), "ante"), P(T(v("redībō", "redeō", "I will return")), ".")],
          translation: "<b>I will return</b> before night.",
          options: forms(["redībō", "redeō", "redībam", "abībō"]), answer: "redībō",
          whyNot: {
            "redeō": "That is “I return”: now, not later.",
            "redībam": "That is “I was returning”.",
            "abībō": "That is “I will go away”."
          },
          clues: [
            { say: "I am coming back.", eliminates: "abībō" },
            { say: "The way back is still to come.", eliminates: "redībam" }
          ],
          why: "Take <i>ībō</i>, “I will go”, and set “back” in front: <i>redībō</i>, “I will return”." },
        { id: "c37-comps-4", type: "choice", shuffle: true, prompt: SAYSEN("abeō", "they went away"),
          options: forms(["abiērunt", "abierant", "abeunt", "abībunt"]), answer: "abiērunt",
          whyNot: {
            "abierant": "That is “they had gone away”.",
            "abeunt": "That is “they go away”.",
            "abībunt": "That is “they will go away”."
          },
          clues: [
            { say: "It is over, not going on.", eliminates: "abeunt" },
            { say: "“Went” is not “had gone”.", eliminates: "abierant" }
          ],
          why: "The third part is <i>abiī</i>, so the perfect goes like <i>iērunt</i>: <i>abiērunt</i>, “they went away”." },
        { id: "c37-comps-5", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [A(pr("Multae", "nom", "multus", "many"), "nāvēs"), n("nāvēs", "nom", "nāvis", { g: "ships" }), P(T(vq("pereunt", "pereō", "pass away, be destroyed, perish")), ".")],
          translation: "Many ships <b>perish</b>.",
          options: meanings([["lost", "perish"], ["home", "return"], ["open", "go out"], ["near", "approach"]]), answer: "lost",
          whyNot: {
            home: "“They return” is <i>redeunt</i>.",
            open: "“They go out” is <i>exeunt</i>.",
            near: "“They approach” is <i>adeunt</i>."
          },
          clues: [
            { say: "It is bad news for the sailors.", eliminates: "home" },
            { say: "<i>Ad</i> is not in the word.", eliminates: "near" }
          ],
          why: "<i>Pereō</i> is “go through and be gone”: “perish, be destroyed”. English “perish” comes from it." },
        { id: "c37-comps-6", type: "choice", shuffle: true, prompt: "English has the word “exit”. Which verb is inside it?",
          options: forms(["exeō", "ineō", "adeō", "redeō"]), answer: "exeō",
          whyNot: {
            "ineō": "That is “go in”. It gave us “initial”, what stands at the beginning.",
            "adeō": "That is “go to, approach”.",
            "redeō": "That is “go back, return”."
          },
          clues: [
            { say: "An exit is not for going in.", eliminates: "ineō" },
            { say: "One does not come back by it.", eliminates: "redeō" }
          ],
          why: "In a play <i>exit</i> stands for “he / she goes out”. It is the name of the door too." },
        { id: "c37-comps-7", type: "choice", shuffle: true, gap: true, prompt: "“<u>We enter</u> the city.”" + GAP_PROMPT,
          words: [n("Urbem", "acc", "urbs"), P(T(v("inīmus", "ineō", "we enter")), ".")],
          translation: "<b>We enter</b> the city.",
          options: forms(["inīmus", "inītis", "adīmus", "inībimus"]), answer: "inīmus",
          whyNot: {
            "inītis": "That is “you (pl.) enter”.",
            "adīmus": "That is “we approach”: up to the city, not into it.",
            "inībimus": "That is “we will enter”."
          },
          clues: [
            { say: "I am one of the people.", eliminates: "inītis" },
            { say: "It is going on now.", eliminates: "inībimus" }
          ],
          why: "<i>Ineō</i> can take a plain accusative, as “enter” does: <i>urbem inīmus</i>. It has <i>īmus</i> inside." },
        { id: "c37-comps-8", type: "choice", shuffle: true, gap: true, prompt: "“The soldier <u>meets</u> great dangers.”" + GAP_PROMPT,
          words: [n("Mīles", "nom", "mīles"), A(pr("magna", "acc", "magnus", "great"), "perīcula"), n("perīcula", "acc", "perīculum"), P(T(v("obit", "obeō", "meets")), ".")],
          translation: "The soldier <b>meets</b> great dangers.",
          options: forms(["obit", "abit", "perit", "obeunt"]), answer: "obit",
          whyNot: {
            "abit": "That is “he / she / it goes away”.",
            "perit": "That is “he / she / it perishes”.",
            "obeunt": "That is “they meet”. The soldier is one."
          },
          clues: [
            { say: "One soldier is brave.", eliminates: "obeunt" },
            { say: "He does not run off.", eliminates: "abit" }
          ],
          why: "<i>Obeō</i> is “go up against”: a soldier goes to meet the danger, and <i>perīcula</i> is its object." },
        { id: "c37-comps-9", type: "choice", shuffle: true, prompt: SAYS("Rēgem adeunt"),
          options: meanings([["near", "They approach the king"], ["off", "They go away from the king"], ["one", "He approaches the king"], ["home", "They return to the king"]]), answer: "near",
          whyNot: {
            off: "“They go away” is <i>abeunt</i>.",
            one: "“He approaches” is <i>adit</i>.",
            home: "“They return” is <i>redeunt</i>."
          },
          clues: [
            { say: "<b>-eunt</b> is more than one person.", eliminates: "one" },
            { say: "They want to be close to him.", eliminates: "off" }
          ],
          why: "<i>Ad</i> is in the verb already, so <i>rēgem</i> can stand without a preposition: <i>rēgem adeunt</i>." },
        { id: "c37-comps-10", type: "choice", shuffle: true, prompt: LATIN("All things will perish."),
          options: forms(["Omnia perībunt", "Omnia pereunt", "Omnia periērunt", "Omnia redībunt"]), answer: "Omnia perībunt",
          whyNot: {
            "Omnia pereunt": "That is “all things perish”.",
            "Omnia periērunt": "That is “all things perished”.",
            "Omnia redībunt": "That is “all things will return”."
          },
          clues: [
            { say: "They will not come back.", eliminates: "Omnia redībunt" },
            { say: "It has not happened yet.", eliminates: "Omnia periērunt" }
          ],
          why: "<b>-bu-</b> is the future: <i>perībunt</i>, “they will perish”. <i>Omnia</i> is “all things”, a neuter plural." },
        { id: "c37-comps-11", type: "choice", shuffle: true, gap: true, prompt: "“They want <u>to return</u> to the island.”" + GAP_PROMPT,
          words: [AD("Ad"), AFTER(n("īnsulam", "acc", "īnsula"), "ad"), T(inf("redīre", "redeō", "to return")), P(v("volunt", "volō", "they want"), ".")],
          translation: "They want <b>to return</b> to the island.",
          options: forms(["redīre", "redeunt", "redībunt", "abīre"]), answer: "redīre",
          whyNot: {
            "redeunt": "That is “they return”. <i>Volunt</i> is a verb with a person already.",
            "redībunt": "That is “they will return”.",
            "abīre": "That is “to go away”."
          },
          clues: [
            { say: "The island is where they lived.", eliminates: "abīre" },
            { say: "They have not left yet.", eliminates: "redeunt" }
          ],
          why: "<i>Volō</i> takes an infinitive: <i>redīre volunt</i>, “they want to return”." },
        { id: "c37-comps-12", type: "choice", shuffle: true, gap: true, prompt: "“You (pl.) were going out of the <u>city</u>.”" + GAP_PROMPT,
          words: [EX("Ex"), T(AFTER(n("urbe", "abl", "urbs"), "ex")), P(v("exībātis", "exeō", "you (pl.) were going out"), ".")],
          translation: "You (pl.) were going out of the <b>city</b>.",
          options: forms(["urbe", "urbem", "urbis", "urbibus"]), answer: "urbe",
          whyNot: {
            "urbem": "The accusative needs <i>ad</i> or <i>in</i>: “to”, “into”.",
            "urbis": "That is “of the city”.",
            "urbibus": "That is more than one city."
          },
          clues: [
            { say: "It is one city.", eliminates: "urbibus" },
            { say: "They are not on the way in.", eliminates: "urbem" }
          ],
          why: "From where? <i>Ex</i> and the ablative: <i>ex urbe</i>. The verb <i>exībātis</i> says “out” once more." },
        { id: "c37-comps-13", type: "choice", shuffle: true, prompt: SAYSEN("exeō", "she went out"),
          options: forms(["exiit", "exit", "exībit", "exierat"]), answer: "exiit",
          whyNot: {
            "exit": "With one <b>i</b> it is “she goes out”.",
            "exībit": "That is “she will go out”.",
            "exierat": "That is “she had gone out”."
          },
          clues: [
            { say: "It is not still to come.", eliminates: "exībit" },
            { say: "She is outside already.", eliminates: "exit" }
          ],
          why: "<i>Ex</i> and <i>iit</i>, “she went”: <i>exiit</i>. The two letters <b>i</b> belong to the perfect." },
        { id: "c37-comps-14", type: "choice", shuffle: true, prompt: LATIN("He went away; he will return."),
          options: forms(["Abiit; redībit", "Abit; redībit", "Abiit; redit", "Rediit; abībit"]), answer: "Abiit; redībit",
          whyNot: {
            "Abit; redībit": "<i>Abit</i> is “he goes away”.",
            "Abiit; redit": "<i>Redit</i> is “he returns”: now.",
            "Rediit; abībit": "That is “he returned; he will go away”."
          },
          clues: [
            { say: "First he left, then he comes back.", eliminates: "Rediit; abībit" },
            { say: "He is not here now.", eliminates: "Abiit; redit" }
          ],
          why: "Away and back: <b>ab-</b> and <b>red-</b>. The first verb is a perfect, the second a future." }
      ]
    },
    /* 5 ------------------------------------------------------------------ */
    {
      id: "c37-eam", n: 5, title: "Let Us Go!", notebook: "c37-eo-subj",
      blurb: "Eam, īrem, ierim, īssem: “go” in the subjunctive.",
      briefing: [
        { mood: "wave", say: "The present subjunctive of <i>eō</i> is <i>eam, eās, eat</i>: the <b>e-</b> of <i>eunt</i> and the <b>-a-</b> of <i>agam, agās, agat</i>." },
        { mood: "think", say: "The imperfect stands on the infinitive, as always: <i>īre</i>, <i>īrem</i>. The pluperfect is <i>īssem</i>, the perfect <i>ierim</i>." },
        { mood: "point", point: "notebook", say: "The Notebook sets <i>eam</i> and <i>īrem</i> side by side, person by person, and <i>ierim</i> and <i>īssem</i> in a chart of their own." },
        { mood: "think", say: "They stand where every subjunctive stands: after <i>ut</i> and <i>nē</i>, after a question word, after <i>cum</i>. And <i>eāmus</i> is “let us go”." },
        { mood: "search", say: "Here is one more twin: <i>eam</i> is a form of <i>eō</i>, and it is also “her”. <i>Eam rogō</i> is “I ask her”." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "eam, eās, eat, eāmus, eātis, eant" },
          { k: "verb", text: "īrem, īrēs, īret: īre and the endings" },
          { k: "verb", text: "ierim: the perfect; īssem: the pluperfect" },
          { k: "verb", text: "eāmus: let us go" },
          { k: "acc", text: "eam rogō: I ask her" }
        ]
      },
      questions: [
        { id: "c37-eam-1", type: "choice", shuffle: true, gap: true, prompt: "“<u>Let us go</u> to our friends.”" + GAP_PROMPT,
          words: [AD("Ad"), AFTER(n("amīcōs", "acc", "amīcus"), "ad"), A(pr("nostrōs", "acc", "noster", "our"), "amīcōs"), P(T(sv("eāmus", "eō", "let us go")), ".")],
          translation: "<b>Let us go</b> to our friends.",
          options: forms(["eāmus", "īmus", "ībimus", "īrēmus"]), answer: "eāmus",
          whyNot: {
            "īmus": "That is “we go”: a fact, not a wish.",
            "ībimus": "That is “we will go”: a plan, not a wish.",
            "īrēmus": "That is the imperfect subjunctive. “Let us” is said now."
          },
          clues: [
            { say: "It tells no plain fact.", eliminates: "īmus" },
            { say: "There is no <b>-bi-</b> in it.", eliminates: "ībimus" }
          ],
          why: "“Let us” is a subjunctive in the present: <b>e-</b>, the vowel <b>-ā-</b>, <b>-mus</b>. <i>Eāmus</i>, “let us go”." },
        { id: "c37-eam-2", type: "choice", shuffle: true, prompt: ISPRES,
          options: forms(["eat", "it", "ībat", "īret"]), answer: "eat",
          whyNot: {
            "it": "That is the indicative: “he goes”.",
            "ībat": "That is “he was going”, an indicative.",
            "īret": "It has all of <i>īre</i> inside: the imperfect subjunctive."
          },
          clues: [
            { say: "The infinitive is not inside it.", eliminates: "īret" },
            { say: "It has no sign <b>-ba-</b>.", eliminates: "ībat" }
          ],
          why: "The <b>-a-</b> shows it, as in <i>agat</i> and <i>audiat</i>. Before that <b>a</b> the stem is <b>e-</b>: <i>eat</i>." },
        { id: "c37-eam-3", type: "choice", shuffle: true, gap: true, prompt: "“She gets up so that <u>she may go</u>.”" + GAP_PROMPT,
          words: [v("Surgit", "surgō", "she gets up"), UT(), P(T(sv("eat", "eō", "she may go")), ".")],
          translation: "She gets up so that <b>she may go</b>.",
          options: forms(["eat", "it", "īret", "eant"]), answer: "eat",
          whyNot: {
            "it": "That is a plain fact: “she goes”. After this <i>ut</i> it cannot stand.",
            "īret": "That is “she might go”: it follows “she got up”.",
            "eant": "That is “they may go”."
          },
          clues: [
            { say: "One person gets up and goes.", eliminates: "eant" },
            { say: "“She gets up” is not past.", eliminates: "īret" }
          ],
          why: "<i>Ut</i> for a purpose takes the subjunctive, and after the present <i>surgit</i> it is the present: <i>eat</i>." },
        { id: "c37-eam-4", type: "choice", shuffle: true, gap: true, prompt: "“He commanded us <u>to go</u>.”" + GAP_PROMPT,
          words: [pr("Nōbīs", "dat", "ego", "us"), v("imperāvit", "imperō", "he commanded"), UTJ(), P(T(sv("īrēmus", "eō", "we should go")), ".")],
          translation: "He commanded us <b>to go</b>.",
          options: forms(["īrēmus", "eāmus", "ībāmus", "īssēmus"]), answer: "īrēmus",
          whyNot: {
            "eāmus": "That is the present. It would follow “he commands”.",
            "ībāmus": "That is “we were going”, an indicative.",
            "īssēmus": "That is “we had gone”: earlier than the order."
          },
          clues: [
            { say: "The order came first.", eliminates: "īssēmus" },
            { say: "“He commanded” is past.", eliminates: "eāmus" }
          ],
          why: "After a past verb of ordering, <i>ut</i> takes the imperfect subjunctive: <i>īre</i> and <b>-mus</b>, <i>īrēmus</i>." },
        { id: "c37-eam-5", type: "choice", shuffle: true, gap: true, prompt: "“I know why <u>they went away</u>.”" + GAP_PROMPT,
          words: [v("Sciō", "sciō", "I know"), CUR(), P(T(sv("abierint", "abeō", "they went away")), ".")],
          translation: "I know why <b>they went away</b>.",
          options: forms(["abierint", "abiērunt", "abeant", "abīrent"]), answer: "abierint",
          whyNot: {
            "abiērunt": "That is the indicative. A question inside a sentence does not take it.",
            "abeant": "That is “why they go away”: now.",
            "abīrent": "After “I know” the imperfect does not stand."
          },
          clues: [
            { say: "They are gone already.", eliminates: "abeant" },
            { say: "It is an indirect question.", eliminates: "abiērunt" }
          ],
          why: "After “I know” what happened before is a perfect subjunctive: <i>abi-</i> and <b>-erint</b>." },
        { id: "c37-eam-6", type: "choice", shuffle: true, gap: true, prompt: "“If they <u>were going</u>, I would go.”" + GAP_PROMPT,
          words: [SI(), P(T(sv("īrent", "eō", "were going")), ","), P(sv("īrem", "eō", "I would go"), ".")],
          translation: "If they <b>were going</b>, I would go.",
          options: forms(["īrent", "eunt", "ībunt", "īssent"]), answer: "īrent",
          whyNot: {
            "eunt": "That is “if they are going”: it may well be so.",
            "ībunt": "That is “they will go”.",
            "īssent": "That is “if they had gone”: it is too late."
          },
          clues: [
            { say: "But they are not going.", eliminates: "eunt" },
            { say: "It is not about the past.", eliminates: "īssent" }
          ],
          why: "Against the facts, now: the imperfect subjunctive in both halves. <i>Sī īrent, īrem</i>." },
        { id: "c37-eam-7", type: "choice", shuffle: true, prompt: WHATIS("īssēmus"),
          options: tms(["pls", "is", "pfs", "ppi"]), answer: "pls",
          whyNot: {
            is: "The imperfect subjunctive is <i>īrēmus</i>.",
            pfs: "The perfect subjunctive has <b>-eri-</b>.",
            ppi: "The pluperfect indicative is <i>ierāmus</i>."
          },
          clues: [
            { say: "The infinitive <i>īre</i> is not inside it.", eliminates: "is" },
            { say: "“We had gone” as a plain fact has <b>-erā-</b>.", eliminates: "ppi" }
          ],
          why: "It has <i>īsse</i>, “to have gone”, inside, and <b>-mus</b>. In the same way <i>laudāvissēmus</i> has <i>laudāvisse</i>." },
        { id: "c37-eam-8", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [CUMW(), n("rēx", "nom", "rēx"), P(T(vq("abīsset", "abeō", "go away", "subjunctive")), ","), P(v("rediimus", "redeō", "we returned"), ".")],
          translation: "When the king <b>had gone away</b>, we returned.",
          options: meanings([["earlier", "had gone away"], ["then", "was going away"], ["now", "is going away"], ["later", "will go away"]]), answer: "earlier",
          whyNot: {
            then: "“Was going away” would be <i>abīret</i> here.",
            now: "“Is going away” is <i>abit</i>, or <i>abeat</i> in the subjunctive.",
            later: "“Will go away” is <i>abībit</i>."
          },
          clues: [
            { say: "He was gone when we came.", eliminates: "then" },
            { say: "“We returned” is past, so the rest is past too.", eliminates: "later" }
          ],
          why: "<b>-īsse-</b> is the pluperfect subjunctive: with <i>cum</i>, “when he had gone away”." },
        { id: "c37-eam-9", type: "choice", shuffle: true, prompt: INSIDE("īrem"),
          options: forms(["īre", "audīre", "ferre", "esse"]), answer: "īre",
          whyNot: {
            "audīre": "That gives <i>audīrem</i>.",
            "ferre": "That gives <i>ferrem</i>.",
            "esse": "That gives <i>essem</i>."
          },
          clues: [
            { say: "The verb is not “be”.", eliminates: "esse" },
            { say: "There is no <b>f</b> in it.", eliminates: "ferre" }
          ],
          why: "Take <b>-m</b> away and the infinitive is left: <i>īre</i>. Every imperfect subjunctive is made so." },
        { id: "c37-eam-10", type: "choice", shuffle: true, prompt: IMPFOF("eātis"),
          options: forms(["īrētis", "ībātis", "ītis", "īssētis"]), answer: "īrētis",
          whyNot: {
            "ībātis": "That is an imperfect, but in the indicative.",
            "ītis": "That is the present indicative.",
            "īssētis": "That is the pluperfect subjunctive."
          },
          clues: [
            { say: "It must stay a subjunctive: no <b>-bā-</b>.", eliminates: "ībātis" },
            { say: "One step back is enough.", eliminates: "īssētis" }
          ],
          why: "The infinitive <i>īre</i>, its last vowel long, and <b>-tis</b>: <i>īrētis</i>." },
        { id: "c37-eam-11", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [T(pr("Eam", "acc", "is", "her, it; this, that")), v("rogāvī", "rogō", "I asked"), UTJ(), P(sv("redīret", "redeō", "she should return"), ".")],
          translation: "I asked <b>her</b> to return.",
          options: meanings([["woman", "her"], ["move", "I may go"], ["man", "him"], ["many", "them"]]), answer: "woman",
          whyNot: {
            move: "<i>Eam</i> can be that too, but here <i>rogāvī</i> needs an object.",
            man: "“Him” is <i>eum</i>.",
            many: "“Them” is <i>eōs</i> or <i>eās</i>."
          },
          clues: [
            { say: "The sentence asks for a person.", eliminates: "move" },
            { say: "One person is asked.", eliminates: "many" }
          ],
          why: "Whom did I ask? <i>Eam</i>, “her”, the accusative of <i>ea</i>. The verb <i>eam</i> would need <i>ut</i> or <i>nē</i>." },
        { id: "c37-eam-12", type: "choice", shuffle: true, prompt: SAYS("Nē abeant"),
          options: meanings([["wish", "Let them not go away"], ["fact", "They are not going away"], ["ago", "They did not go away"], ["order", "Do not go away"]]), answer: "wish",
          whyNot: {
            fact: "A plain fact has <i>nōn</i>: <i>nōn abeunt</i>.",
            ago: "“They did not go away” is <i>nōn abiērunt</i>.",
            order: "That is said to them: <i>nōlīte abīre</i>."
          },
          clues: [
            { say: "It is said about them, not to them.", eliminates: "order" },
            { say: "It is a subjunctive, no plain fact.", eliminates: "fact" }
          ],
          why: "<i>Nē</i> and a present subjunctive with no other verb: “let them not …”. <i>Nē abeant</i>." },
        { id: "c37-eam-13", type: "choice", shuffle: true, gap: true, prompt: "“He warns you (pl.) not <u>to go out</u>.”" + GAP_PROMPT,
          words: [pr("Vōs", "acc", "tū", "you (pl.)"), v("monet", "moneō", "he warns"), NEJ(), P(T(sv("exeātis", "exeō", "you (pl.) should go out")), ".")],
          translation: "He warns you (pl.) not <b>to go out</b>.",
          options: forms(["exeātis", "exīrētis", "exītis", "exeāmus"]), answer: "exeātis",
          whyNot: {
            "exīrētis": "That is the imperfect. It would follow “he warned”.",
            "exītis": "That is “you (pl.) go out”, an indicative.",
            "exeāmus": "That is for “us”, not for “you (pl.)”."
          },
          clues: [
            { say: "“He warns” is not past.", eliminates: "exīrētis" },
            { say: "I am not one of them.", eliminates: "exeāmus" }
          ],
          why: "<i>Nē</i> tells what they are warned against. After the present <i>monet</i>: <i>exeātis</i>." },
        { id: "c37-eam-14", type: "choice", shuffle: true, prompt: LATIN("Let them go; let us stay."),
          options: forms(["Eant; nōs maneāmus", "Eunt; nōs manēmus", "Eant; nōs manēmus", "Īrent; nōs manērēmus"]), answer: "Eant; nōs maneāmus",
          whyNot: {
            "Eunt; nōs manēmus": "That is “they go; we stay”: two facts.",
            "Eant; nōs manēmus": "<i>Nōs manēmus</i> is “we stay”, not “let us stay”.",
            "Īrent; nōs manērēmus": "“Let” takes the present, not the imperfect."
          },
          clues: [
            { say: "“Let” is no plain fact.", eliminates: "Eunt; nōs manēmus" },
            { say: "It is a wish for now.", eliminates: "Īrent; nōs manērēmus" }
          ],
          why: "“Let” twice, so two present subjunctives: <i>eant</i> and <i>maneāmus</i>." }
      ]
    },
    /* 6 ------------------------------------------------------------------ */
    {
      id: "c37-iens", n: 6, title: "Go! Going, About to Go", notebook: "c37-eo-infinitives",
      blurb: "Ī and īte; īre and īsse; iēns, euntis; itūrus.",
      briefing: [
        { mood: "wave", say: "Here is the shortest order in Latin: <i>ī</i>, “go!”. That is for one person. To more than one you say <i>īte</i>." },
        { mood: "think", say: "The infinitives are <i>īre</i>, “to go”; <i>īsse</i>, “to have gone”; and <i>itūrus esse</i>, “to be about to go”." },
        { mood: "point", point: "notebook", say: "The Notebook has the orders and the infinitives in one chart and the participles in the next." },
        { mood: "think", say: "“Going” is <i>iēns</i>. In every other case the stem turns into <b>eunt-</b>: <i>euntis, euntem, euntēs</i>. Think of <i>eunt</i>." },
        { mood: "search", say: "<i>Redī</i> is “go back!”, <i>rediī</i> is “I went back”. One letter more, and the order has been carried out." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "ī (sg.), īte (pl.): go!" },
          { k: "verb", text: "īre: to go; īsse: to have gone" },
          { k: "nom", text: "iēns, euntis: going" },
          { k: "nom", text: "itūrus, -a, -um: about to go" },
          { k: "dat", text: "nōbīs eundum est: we must go" }
        ]
      },
      questions: [
        { id: "c37-iens-1", type: "choice", shuffle: true, gap: true, prompt: "“<u>Go</u> to your (sg.) mother!”" + GAP_PROMPT,
          words: [T(iv("Ī", "eō", "go!")), AD(), AFTER(n("mātrem", "acc", "māter"), "ad"), P(A(pr("tuam", "acc", "tuus", "your (sg.)"), "mātrem"), "!")],
          translation: "<b>Go</b> to your (sg.) mother!",
          options: forms(["Ī", "Īte", "Īs", "Īre"]), answer: "Ī",
          whyNot: {
            "Īte": "That is said to more than one. Then it would be “your (pl.)”.",
            "Īs": "That is “you (sg.) go”: a fact, no order.",
            "Īre": "That is “to go”."
          },
          clues: [
            { say: "It is said to one child.", eliminates: "Īte" },
            { say: "It is an order, no fact.", eliminates: "Īs" }
          ],
          why: "The order to one person is the bare stem, as in <i>audī</i>, “listen!”. The stem of <i>eō</i> is <b>ī-</b>, and that is all." },
        { id: "c37-iens-2", type: "choice", shuffle: true, prompt: LATIN("Go out, boys!"),
          options: forms(["Exīte, puerī!", "Exī, puerī!", "Exī, puer!", "Exeunt puerī"]), answer: "Exīte, puerī!",
          whyNot: {
            "Exī, puerī!": "<i>Exī</i> is an order to one person, and there are several boys.",
            "Exī, puer!": "That is “Go out, boy!”",
            "Exeunt puerī": "That is “The boys go out”: a fact, no order."
          },
          clues: [
            { say: "There is more than one boy.", eliminates: "Exī, puer!" },
            { say: "It is an order.", eliminates: "Exeunt puerī" }
          ],
          why: "An order to more than one adds <b>-te</b>: <i>exī, exīte</i>. It is the same in <i>audī, audīte</i>." },
        { id: "c37-iens-3", type: "choice", shuffle: true, gap: true, prompt: "“Do not <u>go away</u>, friends!”" + GAP_PROMPT,
          words: [NOLI("Nōlīte"), P(T(inf("abīre", "abeō", "to go away")), ","), P(n("amīcī", "voc", "amīcus"), "!")],
          translation: "Do not <b>go away</b>, friends!",
          options: forms(["abīre", "abīte", "abītis", "abeātis"]), answer: "abīre",
          whyNot: {
            "abīte": "That is “go away!”. After <i>nōlīte</i> it cannot stand.",
            "abītis": "That is “you (pl.) go away”.",
            "abeātis": "That is a subjunctive. <i>Nōlīte</i> wants an infinitive."
          },
          clues: [
            { say: "<i>Nōlīte</i> is the order already.", eliminates: "abīte" },
            { say: "<i>Nōlīte</i> takes no subjunctive.", eliminates: "abeātis" }
          ],
          why: "“Do not” is <i>nōlī</i> or <i>nōlīte</i>, “be unwilling”, with an infinitive: <i>nōlīte abīre</i>." },
        { id: "c37-iens-4", type: "sentence", shuffle: true, prompt: WORDEN_PROMPT,
          words: [v("Vīdimus", "videō", "we saw"), pr("eum", "acc", "is", "him"), P(T(pc("exeuntem", "acc", "exeō", "go out", "eum")), ".")],
          translation: "We saw him <b>going out</b>.",
          options: meanings([["doing", "going out"], ["soon", "about to go out"], ["fact", "he goes out"], ["plain", "to go out"]]), answer: "doing",
          whyNot: {
            soon: "“About to go out” is <i>exitūrum</i>.",
            fact: "“He goes out” is <i>exit</i>.",
            plain: "“To go out” is <i>exīre</i>."
          },
          clues: [
            { say: "The ending <b>-em</b> is no ending of a verb.", eliminates: "fact" },
            { say: "He was on his way already.", eliminates: "soon" }
          ],
          why: "The nominative is <i>exiēns</i>. In the accusative <b>-iēns</b> becomes <b>-euntem</b>, and it agrees with <i>eum</i>." },
        { id: "c37-iens-5", type: "choice", shuffle: true, prompt: "<i>Iēns</i> is “going”. What is its genitive?",
          options: forms(["euntis", "euntī", "euntem", "eunt"]), answer: "euntis",
          whyNot: {
            "euntī": "That is the dative: “to one who is going”.",
            "euntem": "That is the accusative.",
            "eunt": "That is a verb with a person: “they go”."
          },
          clues: [
            { say: "It is no verb with a person.", eliminates: "eunt" },
            { say: "The genitive does not end in <b>-m</b>.", eliminates: "euntem" }
          ],
          why: "<b>-is</b>, as in <i>sapientis</i>. The entry of a participle gives both: <i>iēns, euntis</i>." },
        { id: "c37-iens-6", type: "choice", shuffle: true, prompt: SAYS("Itūrī sunt"),
          options: meanings([["soon", "They are about to go"], ["done", "They have gone"], ["now", "They are going"], ["must", "They must go"]]), answer: "soon",
          whyNot: {
            done: "“They have gone” is <i>iērunt</i>.",
            now: "“They are going” is one word, <i>eunt</i>.",
            must: "“They must go” is <i>eīs eundum est</i>."
          },
          clues: [
            { say: "They have not left yet.", eliminates: "done" },
            { say: "Nobody makes them go.", eliminates: "must" }
          ],
          why: "<b>-ūr-</b> is the sign of the future participle: <i>itūrus</i>, “about to go”. With <i>sunt</i>: “they are about to go”." },
        { id: "c37-iens-7", type: "choice", shuffle: true, gap: true, prompt: "“We do not want <u>to go</u>.”" + GAP_PROMPT,
          words: [T(inf("Īre", "eō", "to go")), P(v("nōlumus", "nōlō", "we do not want"), ".")],
          translation: "We do not want <b>to go</b>.",
          options: forms(["Īre", "Īmus", "Īte", "Īsse"]), answer: "Īre",
          whyNot: {
            "Īmus": "That is “we go”. <i>Nōlumus</i> says “we” already.",
            "Īte": "That is an order: “go!”",
            "Īsse": "That is “to have gone”."
          },
          clues: [
            { say: "It is no order.", eliminates: "Īte" },
            { say: "We are still here.", eliminates: "Īsse" }
          ],
          why: "<i>Nōlō</i> takes an infinitive, and “to go” is the second part of the entry: <i>īre</i>." },
        { id: "c37-iens-8", type: "choice", shuffle: true, gap: true, prompt: "“They say that he <u>has gone away</u>.”" + GAP_PROMPT,
          words: [v("Dīcunt", "dīcō", "they say"), pr("eum", "acc", "is", "he, him"), P(T(inf("abīsse", "abeō", "to have gone away")), ".")],
          translation: "They say that he <b>has gone away</b>.",
          options: forms(["abīsse", "abīre", "abiit", "abīsset"]), answer: "abīsse",
          whyNot: {
            "abīre": "That is “that he is going away”: now.",
            "abiit": "That is “he went away”. After “they say” an infinitive stands.",
            "abīsset": "That is a subjunctive. “They say” does not take it."
          },
          clues: [
            { say: "He is no longer here.", eliminates: "abīre" },
            { say: "<i>Eum</i> is no subject for it.", eliminates: "abiit" }
          ],
          why: "Indirect statement: <i>eum</i> and an infinitive. It happened before they say it, so the perfect one: <i>abīsse</i>." },
        { id: "c37-iens-9", type: "choice", shuffle: true, gap: true, prompt: "“I hope that she <u>will return</u>.”" + GAP_PROMPT,
          words: [v("Spērō", "spērō", "I hope"), pr("eam", "acc", "is", "she, her"), T(pc("reditūram", "acc", "redeō", "about to return", "eam")), P(ESSE(), ".")],
          translation: "I hope that she <b>will return</b>.",
          options: forms(["reditūram", "reditūrum", "redeuntem", "reditūrās"]), answer: "reditūram",
          whyNot: {
            "reditūrum": "That is for “he” or “it”. <i>Eam</i> is feminine.",
            "redeuntem": "That is “returning”: now, not later.",
            "reditūrās": "That is for more than one woman."
          },
          clues: [
            { say: "One woman is meant.", eliminates: "reditūrās" },
            { say: "She is not on her way yet.", eliminates: "redeuntem" }
          ],
          why: "The future infinitive is the participle in <b>-ūr-</b> with <i>esse</i>. The participle agrees with <i>eam</i>: <i>reditūram</i>." },
        { id: "c37-iens-10", type: "choice", shuffle: true, prompt: SAYS("Nōbīs eundum est"),
          options: meanings([["need", "We must go"], ["soon", "We are about to go"], ["now", "We are going"], ["them", "They must go"]]), answer: "need",
          whyNot: {
            soon: "“We are about to go” is <i>itūrī sumus</i>.",
            now: "“We are going” is <i>īmus</i>.",
            them: "“They” would be <i>eīs</i> here, and <i>nōbīs</i> is for “us”."
          },
          clues: [
            { say: "The person who must do it stands in the dative.", eliminates: "them" },
            { say: "The sign <b>-ūr-</b> is not in the word.", eliminates: "soon" }
          ],
          why: "<b>-nd-</b> with <i>est</i> is “must be done”. For <i>eō</i> it is always <i>eundum est</i>, and the dative tells who must go." },
        { id: "c37-iens-11", type: "choice", shuffle: true, prompt: "Which of these is an order?",
          options: forms(["redī", "rediī", "redit", "redīre"]), answer: "redī",
          whyNot: {
            "rediī": "With <b>ii</b> it is “I went back”.",
            "redit": "That is “he / she / it goes back”.",
            "redīre": "That is “to go back”."
          },
          clues: [
            { say: "It is not said about “him” or “her”.", eliminates: "redit" },
            { say: "It is not about what I did.", eliminates: "rediī" }
          ],
          why: "Take <b>-re</b> from the infinitive <i>redīre</i>, and the order to one person is left: “go back!”" },
        { id: "c37-iens-12", type: "choice", shuffle: true, gap: true, prompt: "“I gave the boy a book <u>as he went away</u>.”" + GAP_PROMPT,
          words: [n("Puerō", "dat", "puer"), T(pc("abeuntī", "dat", "abeō", "going away", "Puerō")), n("librum", "acc", "liber"), P(v("dedī", "dō", "I gave"), ".")],
          translation: "I gave the boy a book <b>as he went away</b>.",
          options: forms(["abeuntī", "abeuntis", "abeuntem", "abiēns"]), answer: "abeuntī",
          whyNot: {
            "abeuntis": "That is the genitive: “of the boy”.",
            "abeuntem": "That is the accusative. It would go with <i>librum</i>.",
            "abiēns": "That is the nominative: it would be I who went away."
          },
          clues: [
            { say: "It was not I who left.", eliminates: "abiēns" },
            { say: "The book did not go away.", eliminates: "abeuntem" }
          ],
          why: "To whom did I give it? <i>Puerō</i> is a dative, and the participle agrees with it: <i>puerō abeuntī</i>." },
        { id: "c37-iens-13", type: "choice", shuffle: true, gap: true, prompt: "“<u>Going out</u>, the king said nothing.”" + GAP_PROMPT,
          words: [T(pc("Exiēns", "nom", "exeō", "going out", "rēx")), n("rēx", "nom", "rēx"), n("nihil", "acc", "nihil"), P(v("dīxit", "dīcō", "said"), ".")],
          translation: "<b>Going out</b>, the king said nothing.",
          options: forms(["Exiēns", "Exeuntēs", "Exitūrus", "Exīre"]), answer: "Exiēns",
          whyNot: {
            "Exeuntēs": "That is for more than one person.",
            "Exitūrus": "That is “about to go out”.",
            "Exīre": "That is “to go out”."
          },
          clues: [
            { say: "One king went out.", eliminates: "Exeuntēs" },
            { say: "He was on his way already.", eliminates: "Exitūrus" }
          ],
          why: "The nominative of the participle is the one form with <b>-iēns</b>: <i>exiēns</i>, “going out”." },
        { id: "c37-iens-14", type: "choice", shuffle: true, prompt: LATIN("I know that they have returned."),
          options: forms(["Sciō eōs redīsse", "Sciō eōs redīre", "Sciō eōs abīsse", "Sciō eum redīsse"]), answer: "Sciō eōs redīsse",
          whyNot: {
            "Sciō eōs redīre": "That is “I know that they are returning”.",
            "Sciō eōs abīsse": "That is “I know that they have gone away”.",
            "Sciō eum redīsse": "<i>Eum</i> is one man: “that he has returned”."
          },
          clues: [
            { say: "They are back, not away.", eliminates: "Sciō eōs abīsse" },
            { say: "It is more than one person.", eliminates: "Sciō eum redīsse" }
          ],
          why: "“That they” is <i>eōs</i>, “have returned” is <i>redīsse</i>. The <b>ii-</b> before the <b>s</b> is one long <b>ī</b>." }
      ]
    },
    /* 7 ------------------------------------------------------------------ */
    {
      id: "c37-cities", n: 7, title: "To Rome, from Athens", notebook: "c37-place",
      blurb: "With the name of a city, “to” and “from” need no preposition.",
      briefing: [
        { mood: "wave", say: "“To the city” is <i>ad urbem</i>, “out of the city” is <i>ex urbe</i>. But give the city its name, and the preposition is gone." },
        { mood: "think", say: "To where? The accusative alone: <i>Rōmam it</i>, “he goes to Rome”; <i>Athēnās it</i>, “he goes to Athens”." },
        { mood: "think", say: "From where? The ablative alone: <i>Rōmā venit</i>, “he comes from Rome”; <i>Athēnīs venit</i>, “he comes from Athens”." },
        { mood: "point", point: "notebook", say: "Some names are plural in Latin: <i>Athēnae</i>, Athens; <i>Syrācūsae</i>, Syracuse. The Notebook has them beside <i>Rōma</i>." },
        { mood: "search", say: "A country keeps its preposition: <i>in Graeciam</i>, <i>ē Graeciā</i>. So ask first: is it the name of a city?" }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "acc", text: "Rōmam: to Rome; Athēnās: to Athens" },
          { k: "abl", text: "Rōmā: from Rome; Athēnīs: from Athens" },
          { k: "acc", text: "Carthāginem: to; Carthāgine: from" },
          { k: "acc", text: "in Graeciam: to Greece, a country" },
          { k: "acc", text: "ad urbem: to the city, no name" }
        ]
      },
      questions: [
        { id: "c37-cities-1", type: "choice", shuffle: true, gap: true, prompt: "“The consul goes <u>to Rome</u>.”" + GAP_PROMPT,
          words: [n("Cōnsul", "nom", "cōnsul"), T(TO(n("Rōmam", "acc", "Rōma"))), P(v("it", "eō", "goes"), ".")],
          translation: "The consul goes <b>to Rome</b>.",
          options: forms(["Rōmam", "Rōmā", "Rōmae", "Rōma"]), answer: "Rōmam",
          whyNot: {
            "Rōmā": "With the long <b>ā</b> it is the ablative: “from Rome”.",
            "Rōmae": "That is “of Rome”. “To” is something else.",
            "Rōma": "With a short <b>a</b> it is the nominative. The consul is the subject."
          },
          clues: [
            { say: "The consul is the subject.", eliminates: "Rōma" },
            { say: "He is not leaving Rome.", eliminates: "Rōmā" }
          ],
          why: "To where? The accusative. <i>Rōma</i> is the name of a city, so no <i>ad</i> stands before it: <i>Rōmam it</i>." },
        { id: "c37-cities-2", type: "choice", shuffle: true, gap: true, prompt: "“They were coming <u>from Athens</u>.”" + GAP_PROMPT,
          words: [T(FROM(n("Athēnīs", "abl", "Athēnae"))), P(v("veniēbant", "veniō", "they were coming"), ".")],
          translation: "They were coming <b>from Athens</b>.",
          options: forms(["Athēnīs", "Athēnās", "Athēnārum", "Athēnae"]), answer: "Athēnīs",
          whyNot: {
            "Athēnās": "That is the accusative: “to Athens”.",
            "Athēnārum": "That is “of Athens”.",
            "Athēnae": "That is the nominative: the city itself as the subject."
          },
          clues: [
            { say: "Athens was the start of their trip.", eliminates: "Athēnās" },
            { say: "The city is not the subject.", eliminates: "Athēnae" }
          ],
          why: "From where? The ablative. <i>Athēnae</i> is a plural, so its ablative ends in <b>-īs</b>: <i>Athēnīs</i>." },
        { id: "c37-cities-3", type: "choice", shuffle: true, prompt: "For “to”, which of these needs a preposition in front?",
          options: forms(["Graeciam", "Rōmam", "Athēnās", "Carthāginem"]), answer: "Graeciam",
          whyNot: {
            "Rōmam": "Rome is a city: <i>Rōmam eō</i> is “I go to Rome”.",
            "Athēnās": "Athens is a city: <i>Athēnās eō</i> is “I go to Athens”.",
            "Carthāginem": "Carthage is a city: <i>Carthāginem eō</i> is “I go to Carthage”."
          },
          clues: [
            { say: "Rome does without one.", eliminates: "Rōmam" },
            { say: "So does Athens.", eliminates: "Athēnās" }
          ],
          why: "Greece is a country: “to Greece” is <i>in Graeciam</i>. The name of a city stands alone." },
        { id: "c37-cities-4", type: "choice", shuffle: true, prompt: LATIN("They are going to Athens."),
          options: forms(["Athēnās eunt", "Athēnīs eunt", "Athēnās it", "Athēnās ībunt"]), answer: "Athēnās eunt",
          whyNot: {
            "Athēnīs eunt": "That is “they are going from Athens”.",
            "Athēnās it": "That is “he is going to Athens”.",
            "Athēnās ībunt": "That is “they will go to Athens”."
          },
          clues: [
            { say: "They want to get there, not away.", eliminates: "Athēnīs eunt" },
            { say: "It is more than one person.", eliminates: "Athēnās it" }
          ],
          why: "The accusative plural tells to where: <i>Athēnās</i>. No preposition, because Athens is a city." },
        { id: "c37-cities-5", type: "choice", shuffle: true, prompt: SAYS("Carthāgine fūgit"),
          options: meanings([["left", "He fled from Carthage"], ["there", "He fled to Carthage"], ["now", "He flees from Carthage"], ["many", "They fled from Carthage"]]), answer: "left",
          whyNot: {
            there: "“To Carthage” is <i>Carthāginem</i>.",
            now: "“He flees” is <i>fugit</i>, with a short <b>u</b>.",
            many: "“They fled” is <i>fūgērunt</i>."
          },
          clues: [
            { say: "The verb ends in <b>-it</b>.", eliminates: "many" },
            { say: "The name does not end in <b>-em</b>.", eliminates: "there" }
          ],
          why: "<i>Carthāgō, Carthāginis</i>: the ablative is <i>Carthāgine</i>, and beside “flee” it tells from where." },
        { id: "c37-cities-6", type: "choice", shuffle: true, gap: true, prompt: "“We will sail to <u>Syracuse</u>.”" + WORD_PROMPT,
          words: [T(TO(n("Syrācūsās", "acc", "Syrācūsae"))), P(v("nāvigābimus", "nāvigō", "we will sail"), ".")],
          translation: "We will sail to <b>Syracuse</b>.",
          options: forms(["Syrācūsās", "Athēnās", "Rōmam", "Carthāginem"]), answer: "Syrācūsās",
          whyNot: {
            "Athēnās": "That is Athens, a city in Greece.",
            "Rōmam": "That is Rome.",
            "Carthāginem": "That is Carthage, the city in Africa."
          },
          clues: [
            { say: "The city does not lie in Greece.", eliminates: "Athēnās" },
            { say: "It is not in Africa.", eliminates: "Carthāginem" }
          ],
          why: "<i>Syrācūsae</i> is Syracuse, a Greek city on Sicily. The name is a plural, like <i>Athēnae</i>." },
        { id: "c37-cities-7", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Dux", "nom", "dux"), T(FROM(n("Rōmā", "abl", "Rōma"))), P(v("discessit", "discēdō", "went away"), ".")],
          translation: "The leader went away <b>from Rome</b>.",
          options: cases(["abl", "nom", "acc", "gen"]), answer: "abl",
          whyNot: {
            nom: "The nominative has a short <b>a</b>: <i>Rōma</i>. The leader is the subject.",
            acc: "The accusative is <i>Rōmam</i>, “to Rome”.",
            gen: "The genitive is <i>Rōmae</i>, “of Rome”."
          },
          clues: [
            { say: "It has no <b>-m</b>.", eliminates: "acc" },
            { say: "The subject is <i>dux</i>.", eliminates: "nom" }
          ],
          why: "Look for the long <b>ā</b>: the ablative. With the name of a city it can say “from” without <i>ab</i> or <i>ex</i>." },
        { id: "c37-cities-8", type: "choice", shuffle: true, prompt: LATIN("We are going to Greece."),
          options: forms(["In Graeciam īmus", "Ē Graeciā īmus", "In Graeciā sumus", "Graeciam vidēmus"]), answer: "In Graeciam īmus",
          whyNot: {
            "Ē Graeciā īmus": "That is “we are going out of Greece”.",
            "In Graeciā sumus": "That is “we are in Greece”: there already.",
            "Graeciam vidēmus": "That is “we see Greece”."
          },
          clues: [
            { say: "The verb is “go”.", eliminates: "Graeciam vidēmus" },
            { say: "We are not there yet.", eliminates: "In Graeciā sumus" }
          ],
          why: "Greece is a country, so the preposition stays: <i>in</i> with the accusative, <i>in Graeciam</i>." },
        { id: "c37-cities-9", type: "sentence", shuffle: true, prompt: WHERE_PROMPT,
          words: [n("Mīlitēs", "nom", "mīles"), T(TO(n("Carthāginem", "acc", "Carthāgō"))), P(ppv("missī sunt", "mittō", "were sent"), ".")],
          translation: "The soldiers were sent <b>to Carthage</b>.",
          options: places4(), answer: "goes",
          whyNot: {
            stays: "They are on the way; nobody says that they stay there.",
            leaves: "“From Carthage” is <i>Carthāgine</i>.",
            owner: "“Of Carthage” is <i>Carthāginis</i>."
          },
          clues: [
            { say: "The ending <b>-em</b> is no ablative.", eliminates: "leaves" },
            { say: "It is not the city’s own army.", eliminates: "owner" }
          ],
          why: "An accusative beside a verb of motion: to where were they sent? <i>Carthāginem</i>, “to Carthage”." },
        { id: "c37-cities-10", type: "choice", shuffle: true, prompt: SAYS("Rōmā Athēnās it"),
          options: meanings([["out", "He goes from Rome to Athens"], ["back", "He goes from Athens to Rome"], ["both", "He goes to Rome and Athens"], ["soon", "He will go from Rome to Athens"]]), answer: "out",
          whyNot: {
            back: "That is <i>Athēnīs Rōmam it</i>.",
            both: "<i>Rōmā</i> has no <b>-m</b>, and there is no <i>et</i>.",
            soon: "“He will go” is <i>ībit</i>."
          },
          clues: [
            { say: "<i>It</i> is present.", eliminates: "soon" },
            { say: "<i>Athēnās</i> is the end of the trip.", eliminates: "back" }
          ],
          why: "The endings do it all: the ablative <i>Rōmā</i> is “from Rome”, the accusative <i>Athēnās</i> is “to Athens”." },
        { id: "c37-cities-11", type: "choice", shuffle: true, prompt: "When does Latin say “to” without a preposition?",
          options: meanings([["town", "With the name of a city"], ["land", "With the name of a country"], ["water", "With the word for “sea”"], ["man", "With a person"]]), answer: "town",
          whyNot: {
            land: "“To Greece” is <i>in Graeciam</i>.",
            water: "“To the sea” is <i>ad mare</i>.",
            man: "“To my father” is <i>ad patrem meum</i>."
          },
          clues: [
            { say: "Greece needs its <i>in</i>.", eliminates: "land" },
            { say: "Your father needs his <i>ad</i>.", eliminates: "man" }
          ],
          why: "Cities, towns and small islands: <i>Rōmam</i>, <i>Athēnās</i>. Three common words go with them; they come soon." },
        { id: "c37-cities-12", type: "choice", shuffle: true, gap: true, prompt: "“I know that he <u>went</u> to Rome.”" + GAP_PROMPT,
          words: [v("Sciō", "sciō", "I know"), pr("eum", "acc", "is", "he, him"), TO(n("Rōmam", "acc", "Rōma")), P(T(inf("īsse", "eō", "to have gone")), ".")],
          translation: "I know that he <b>went</b> to Rome.",
          options: forms(["īsse", "īre", "iit", "īsset"]), answer: "īsse",
          whyNot: {
            "īre": "That is “that he is going”: now.",
            "iit": "That is “he went”. After <i>sciō eum</i> an infinitive stands.",
            "īsset": "That is a subjunctive, and no <i>ut</i> or <i>cum</i> is here."
          },
          clues: [
            { say: "The trip lies in the past.", eliminates: "īre" },
            { say: "<i>Eum</i> is no nominative.", eliminates: "iit" }
          ],
          why: "Indirect statement: <i>eum</i> and an infinitive. “I know” is now, and the trip was earlier: <i>īsse</i>, the perfect infinitive." },
        { id: "c37-cities-13", type: "choice", shuffle: true, gap: true, prompt: "“You (pl.) will come <u>from Syracuse</u>.”" + GAP_PROMPT,
          words: [T(FROM(n("Syrācūsīs", "abl", "Syrācūsae"))), P(v("veniētis", "veniō", "you (pl.) will come"), ".")],
          translation: "You (pl.) will come <b>from Syracuse</b>.",
          options: forms(["Syrācūsīs", "Syrācūsās", "Syrācūsārum", "Syrācūsae"]), answer: "Syrācūsīs",
          whyNot: {
            "Syrācūsās": "That is “to Syracuse”.",
            "Syrācūsārum": "That is “of Syracuse”.",
            "Syrācūsae": "That is the nominative, as the word list gives it."
          },
          clues: [
            { say: "They set out from there.", eliminates: "Syrācūsās" },
            { say: "The city does not come.", eliminates: "Syrācūsae" }
          ],
          why: "From where? The ablative, and in the plural it ends in <b>-īs</b>: <i>Syrācūsīs</i>." },
        { id: "c37-cities-14", type: "choice", shuffle: true, prompt: LATIN("When did you (sg.) return from Rome?"),
          options: forms(["Quandō Rōmā redīstī?", "Quandō Rōmam redīstī?", "Quandō Rōmā abīstī?", "Quandō Rōmā redībis?"]), answer: "Quandō Rōmā redīstī?",
          whyNot: {
            "Quandō Rōmam redīstī?": "<i>Rōmam</i> is “to Rome”.",
            "Quandō Rōmā abīstī?": "<i>Abīstī</i> is “you (sg.) went away”.",
            "Quandō Rōmā redībis?": "<i>Redībis</i> is “you (sg.) will return”."
          },
          clues: [
            { say: "“Did” asks about the past.", eliminates: "Quandō Rōmā redībis?" },
            { say: "The verb says “back”, not “away”.", eliminates: "Quandō Rōmā abīstī?" }
          ],
          why: "<i>Rōmā</i> with the long <b>ā</b> is “from Rome”, and <i>redīstī</i> is “you (sg.) returned”, from <i>rediī</i>." }
      ]
    },
    /* 8 ------------------------------------------------------------------ */
    {
      id: "c37-where", n: 8, title: "In Rome, in Athens", notebook: "c37-place",
      blurb: "Rōmae, Athēnīs, Carthāgine: the locative, “at what place”.",
      briefing: [
        { mood: "wave", say: "“In the city” is <i>in urbe</i>. With the name of a city the <i>in</i> is gone, and the name has a case of its own: the locative." },
        { mood: "think", say: "A singular name in <b>-a</b>, <b>-us</b> or <b>-um</b> borrows the genitive: <i>Rōma</i>, and <i>Rōmae</i> for “in Rome”." },
        { mood: "think", say: "All others borrow the ablative: <i>Athēnīs</i>, “in Athens”; <i>Syrācūsīs</i>, “in Syracuse”; <i>Carthāgine</i>, “in Carthage”." },
        { mood: "point", point: "notebook", say: "The Notebook sets the three answers side by side: at what place, to where, from where." },
        { mood: "search", say: "<i>Athēnīs</i> is “in Athens” and also “from Athens”. The verb tells: <i>Athēnīs manet</i>, he stays; <i>Athēnīs discēdit</i>, he leaves." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "loc", text: "Rōmae: in Rome (like the genitive)" },
          { k: "loc", text: "Athēnīs: in Athens (like the ablative)" },
          { k: "loc", text: "Carthāgine: in Carthage" },
          { k: "abl", text: "Athēnīs redit: he returns from Athens" },
          { k: "abl", text: "in Graeciā: in Greece, a country" }
        ]
      },
      questions: [
        { id: "c37-where-1", type: "choice", shuffle: true, gap: true, prompt: "“The poet lives <u>in Rome</u>.”" + GAP_PROMPT,
          words: [n("Poēta", "nom", "poēta"), T(AT("Rōmae", "Rōma", "Rome")), P(v("vīvit", "vīvō", "lives"), ".")],
          translation: "The poet lives <b>in Rome</b>.",
          options: forms(["Rōmae", "Rōmam", "Rōmā", "Rōma"]), answer: "Rōmae",
          whyNot: {
            "Rōmam": "That is “to Rome”.",
            "Rōmā": "With a long <b>ā</b> it is “from Rome”.",
            "Rōma": "With a short <b>a</b> it is the nominative. The poet is the subject."
          },
          clues: [
            { say: "He does not travel.", eliminates: "Rōmam" },
            { say: "The poet is the subject.", eliminates: "Rōma" }
          ],
          why: "At what place? The locative. For <i>Rōma</i> it looks like the genitive: <i>Rōmae</i>, “in Rome”." },
        { id: "c37-where-2", type: "sentence", shuffle: true, prompt: WHERE_PROMPT,
          words: [n("Cicerō", "nom", "Cicerō"), T(AT("Rōmae", "Rōma", "Rome")), P(v("dīcēbat", "dīcō", "was speaking"), ".")],
          translation: "Cicero was speaking <b>in Rome</b>.",
          options: places4(), answer: "stays",
          whyNot: {
            goes: "“To Rome” is <i>Rōmam</i>.",
            leaves: "“From Rome” is <i>Rōmā</i>.",
            owner: "“Of Rome” needs a noun that belongs to the city. There is none."
          },
          clues: [
            { say: "It has no <b>-m</b>.", eliminates: "goes" },
            { say: "It does not end in a long <b>ā</b>.", eliminates: "leaves" }
          ],
          why: "<i>Rōmae</i> has the form of a genitive, but beside a verb like “speak” or “live” it is the locative: “in Rome”." },
        { id: "c37-where-3", type: "choice", shuffle: true, gap: true, prompt: "“My sister was born <u>in Syracuse</u>.”" + GAP_PROMPT,
          words: [n("Soror", "nom", "soror"), A(pr("mea", "nom", "meus", "my"), "Soror"), T(AT("Syrācūsīs", "Syrācūsae", "Syracuse")), P(dv("nāta est", "nāscor", "was born"), ".")],
          translation: "My sister was born <b>in Syracuse</b>.",
          options: forms(["Syrācūsīs", "Syrācūsās", "Syrācūsārum", "Syrācūsae"]), answer: "Syrācūsīs",
          whyNot: {
            "Syrācūsās": "That is “to Syracuse”.",
            "Syrācūsārum": "That is “of Syracuse”.",
            "Syrācūsae": "<i>Rōmae</i> is “in Rome”, but this name is a plural: here it is the nominative."
          },
          clues: [
            { say: "Nobody travels in the sentence.", eliminates: "Syrācūsās" },
            { say: "The name is a plural.", eliminates: "Syrācūsae" }
          ],
          why: "A plural name borrows its locative from the ablative: <i>Syrācūsīs</i>, “in Syracuse”." },
        { id: "c37-where-4", type: "choice", shuffle: true, gap: true, prompt: "“He teaches in <u>Athens</u>.”" + WORD_PROMPT,
          words: [T(AT("Athēnīs", "Athēnae", "Athens")), P(v("docet", "doceō", "he teaches"), ".")],
          translation: "He teaches in <b>Athens</b>.",
          options: forms(["Athēnīs", "Rōmae", "Syrācūsīs", "Carthāgine"]), answer: "Athēnīs",
          whyNot: {
            "Rōmae": "That is “in Rome”.",
            "Syrācūsīs": "That is “in Syracuse”.",
            "Carthāgine": "That is “in Carthage”."
          },
          clues: [
            { say: "He is not in Italy.", eliminates: "Rōmae" },
            { say: "He is not in Africa.", eliminates: "Carthāgine" }
          ],
          why: "All four are locatives. Athens is <i>Athēnae</i>, a plural, and “in Athens” is <i>Athēnīs</i>." },
        { id: "c37-where-5", type: "sentence", shuffle: true, prompt: WHERE_PROMPT,
          words: [n("Discipulī", "nom", "discipulus"), T(FROM(n("Athēnīs", "abl", "Athēnae"))), P(v("redeunt", "redeō", "are returning"), ".")],
          translation: "The students are returning <b>from Athens</b>.",
          options: places4(), answer: "leaves",
          whyNot: {
            stays: "It can be that beside “stay” or “live”. These students are on the road.",
            goes: "“To Athens” is <i>Athēnās</i>.",
            owner: "“Of Athens” is <i>Athēnārum</i>."
          },
          clues: [
            { say: "The verb is one of motion.", eliminates: "stays" },
            { say: "An accusative would end in <b>-ās</b>.", eliminates: "goes" }
          ],
          why: "The verb decides. Beside “return” the ablative <i>Athēnīs</i> tells from where; beside “stay” it would be the locative." },
        { id: "c37-where-6", type: "sentence", shuffle: true, prompt: WHERE_PROMPT,
          words: [n("Fīliae", "nom", "fīlia"), A(pr("tuae", "nom", "tuus", "your (sg.)"), "Fīliae"), T(AT("Athēnīs", "Athēnae", "Athens")), P(v("manēbunt", "(re)maneō", "will stay"), ".")],
          translation: "Your (sg.) daughters will stay <b>in Athens</b>.",
          options: places4(), answer: "stays",
          whyNot: {
            goes: "“To Athens” is <i>Athēnās</i>.",
            leaves: "It can be that beside “go” or “come”. These daughters stay.",
            owner: "“Of Athens” is <i>Athēnārum</i>."
          },
          clues: [
            { say: "Nobody sets out.", eliminates: "leaves" },
            { say: "It is no accusative.", eliminates: "goes" }
          ],
          why: "“Stay” asks at what place. The locative of a plural name looks like its ablative: <i>Athēnīs</i>." },
        { id: "c37-where-7", type: "choice", shuffle: true, gap: true, prompt: "“They found friends <u>in Carthage</u>.”" + GAP_PROMPT,
          words: [T(AT("Carthāgine", "Carthāgō", "Carthage")), n("amīcōs", "acc", "amīcus"), P(v("invēnērunt", "inveniō", "they found"), ".")],
          translation: "They found friends <b>in Carthage</b>.",
          options: forms(["Carthāgine", "Carthāginem", "Carthāginis", "Carthāgō"]), answer: "Carthāgine",
          whyNot: {
            "Carthāginem": "That is “to Carthage”.",
            "Carthāginis": "That is “of Carthage”. Only <b>-a</b>, <b>-us</b> and <b>-um</b> borrow the genitive.",
            "Carthāgō": "That is the nominative: the city as the subject."
          },
          clues: [
            { say: "They had arrived already.", eliminates: "Carthāginem" },
            { say: "The city found nobody.", eliminates: "Carthāgō" }
          ],
          why: "<i>Carthāgō, Carthāginis</i> is third declension. Its locative goes with the ablative: <i>Carthāgine</i>." },
        { id: "c37-where-8", type: "choice", shuffle: true, prompt: "Which case does “in Rome”, <i>Rōmae</i>, look like?",
          options: cases(["gen", "abl", "acc", "nom"]), answer: "gen",
          whyNot: {
            abl: "The ablative is <i>Rōmā</i>. It says “from Rome”.",
            acc: "The accusative is <i>Rōmam</i>. It says “to Rome”.",
            nom: "The nominative is <i>Rōma</i>."
          },
          clues: [
            { say: "“From Rome” looks different.", eliminates: "abl" },
            { say: "“To Rome” looks different too.", eliminates: "acc" }
          ],
          why: "“Of Rome” and “in Rome” are both <i>Rōmae</i>. The other words show which one is meant." },
        { id: "c37-where-9", type: "choice", shuffle: true, prompt: "Which of these can say “in Athens”?",
          options: forms(["Athēnīs", "Athēnae", "Athēnārum", "Athēnās"]), answer: "Athēnīs",
          whyNot: {
            "Athēnae": "<i>Rōmae</i> is “in Rome”, but that is a singular. This is a nominative plural.",
            "Athēnārum": "That is “of Athens”.",
            "Athēnās": "That is “to Athens”."
          },
          clues: [
            { say: "It is not where the trip goes.", eliminates: "Athēnās" },
            { say: "It is not the subject.", eliminates: "Athēnae" }
          ],
          why: "Singular or plural? That is the first question. A plural name takes <b>-īs</b>, its ablative." },
        { id: "c37-where-10", type: "choice", shuffle: true, prompt: LATIN("They stayed in Rome."),
          options: forms(["Rōmae mānsērunt", "Rōmam vēnērunt", "Rōmā discessērunt", "Rōmae manent"]), answer: "Rōmae mānsērunt",
          whyNot: {
            "Rōmam vēnērunt": "That is “they came to Rome”.",
            "Rōmā discessērunt": "That is “they went away from Rome”.",
            "Rōmae manent": "That is “they stay in Rome”: now."
          },
          clues: [
            { say: "They did not leave the city.", eliminates: "Rōmā discessērunt" },
            { say: "“Stayed” is past.", eliminates: "Rōmae manent" }
          ],
          why: "“In Rome” is the locative <i>Rōmae</i>, and “stayed” is the perfect <i>mānsērunt</i>." },
        { id: "c37-where-11", type: "choice", shuffle: true, prompt: SAYS("Syrācūsīs vīvunt"),
          options: meanings([["there", "They live in Syracuse"], ["leaving", "They come from Syracuse"], ["going", "They go to Syracuse"], ["one", "He lives in Syracuse"]]), answer: "there",
          whyNot: {
            leaving: "“They come” is <i>veniunt</i>. Living needs a place, not a road.",
            going: "“To Syracuse” is <i>Syrācūsās</i>, and “they go” is <i>eunt</i>.",
            one: "“He lives” is <i>vīvit</i>."
          },
          clues: [
            { say: "The ending <b>-unt</b> is a plural.", eliminates: "one" },
            { say: "The verb is not “go”.", eliminates: "going" }
          ],
          why: "Beside “live” the name in <b>-īs</b> tells at what place: <i>Syrācūsīs</i>, “in Syracuse”." },
        { id: "c37-where-12", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [T(AT("Rōmae", "Rōma", "Rome")), BENE(), P(v("dormīvimus", "dormiō", "we slept"), ".")],
          translation: "<b>In Rome</b> we slept well.",
          options: cases(["loc", "gen", "dat", "nom"]), answer: "loc",
          whyNot: {
            gen: "It looks like one, but no noun is there that could be “of Rome”.",
            dat: "Nothing is given or done to the city.",
            nom: "The subject is “we”, in the ending of the verb."
          },
          clues: [
            { say: "The verb says “we”.", eliminates: "nom" },
            { say: "Nobody gives Rome anything.", eliminates: "dat" }
          ],
          why: "It tells at what place we slept. That is the job of the locative: <i>Rōmae</i>, “in Rome”." },
        { id: "c37-where-13", type: "choice", shuffle: true, prompt: LATIN("He lives in Greece."),
          options: forms(["In Graeciā vīvit", "Graeciae vīvit", "In Graeciam it", "Ē Graeciā venit"]), answer: "In Graeciā vīvit",
          whyNot: {
            "Graeciae vīvit": "A country has no locative. It keeps its preposition.",
            "In Graeciam it": "That is “he goes to Greece”.",
            "Ē Graeciā venit": "That is “he comes from Greece”."
          },
          clues: [
            { say: "He is there, not on his way.", eliminates: "In Graeciam it" },
            { say: "Greece is no city.", eliminates: "Graeciae vīvit" }
          ],
          why: "Greece is a country: <i>in</i> with the ablative, <i>in Graeciā</i>. Only cities and towns have a locative." },
        { id: "c37-where-14", type: "choice", shuffle: true, prompt: LATIN("You (pl.) were not in Rome."),
          options: forms(["Rōmae nōn erātis", "Rōmam nōn ībātis", "Rōmā nōn veniēbātis", "Rōmae nōn estis"]), answer: "Rōmae nōn erātis",
          whyNot: {
            "Rōmam nōn ībātis": "That is “you (pl.) were not going to Rome”.",
            "Rōmā nōn veniēbātis": "That is “you (pl.) were not coming from Rome”.",
            "Rōmae nōn estis": "That is “you (pl.) are not in Rome”."
          },
          clues: [
            { say: "The verb is “be”, not “go”.", eliminates: "Rōmam nōn ībātis" },
            { say: "It is past.", eliminates: "Rōmae nōn estis" }
          ],
          why: "“Be” asks at what place: <i>Rōmae</i>, the locative. And “you (pl.) were” is <i>erātis</i>." }
      ]
    },
    /* 9 ------------------------------------------------------------------ */
    {
      id: "c37-home", n: 9, title: "At Home, in the Country", notebook: "c37-place",
      blurb: "Domī, domum, domō; rūrī, rūs, rūre; humī.",
      briefing: [
        { mood: "wave", say: "Three common words behave like cities: <i>domus</i>, “home, house”; <i>rūs</i>, “the country”; <i>humus</i>, “the ground”." },
        { mood: "think", say: "<i>Domī</i> is “at home”, <i>domum</i> is “home”, where you go, and <i>domō</i> is “from home”. No preposition stands with them." },
        { mood: "think", say: "<i>Rūrī</i> is “in the country”, <i>rūs</i> “to the country”, <i>rūre</i> “from the country”. And <i>humī</i> is “on the ground”." },
        { mood: "point", point: "notebook", say: "English does it too: we go “home”, not “to home”. The Notebook has <i>domus</i> and <i>rūs</i> beside <i>Rōma</i>." },
        { mood: "search", say: "<i>Domus</i> is feminine: <i>domus mea</i>. Its forms are those of <i>frūctus</i>, but <i>domī</i> and <i>domō</i> look like <i>amīcī</i> and <i>amīcō</i>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "loc", text: "domī: at home; rūrī: in the country" },
          { k: "acc", text: "domum: home; rūs: to the country" },
          { k: "abl", text: "domō: from home; rūre: from the country" },
          { k: "loc", text: "humī: on the ground" },
          { k: "nom", text: "domus mea: my house (feminine)" }
        ]
      },
      questions: [
        { id: "c37-home-1", type: "choice", shuffle: true, gap: true, prompt: "“The boy is going <u>home</u>.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), T(TO(n("domum", "acc", "domus", { g: "home" }))), P(v("it", "eō", "is going"), ".")],
          translation: "The boy is going <b>home</b>.",
          options: forms(["domum", "domī", "domō", "domus"]), answer: "domum",
          whyNot: {
            "domī": "That is “at home”: he would be there already.",
            "domō": "That is “from home”: the other way.",
            "domus": "That is the nominative. The boy is the subject."
          },
          clues: [
            { say: "He is not there yet.", eliminates: "domī" },
            { say: "The boy is the subject.", eliminates: "domus" }
          ],
          why: "To where? The accusative, and <i>domus</i> needs no <i>ad</i>: <i>domum it</i>. English has no “to” here either." },
        { id: "c37-home-2", type: "choice", shuffle: true, gap: true, prompt: "“<u>At home</u> we have many books.”" + GAP_PROMPT,
          words: [T(AT("Domī", "domus", "home")), A(pr("multōs", "acc", "multus", "many"), "librōs"), n("librōs", "acc", "liber"), P(v("habēmus", "habeō", "we have"), ".")],
          translation: "<b>At home</b> we have many books.",
          options: forms(["Domī", "Domum", "Domō", "Domus"]), answer: "Domī",
          whyNot: {
            "Domum": "That is “home”, to where. Nobody goes anywhere here.",
            "Domō": "That is “from home”.",
            "Domus": "That is the nominative, “a house”. The verb says “we”."
          },
          clues: [
            { say: "We are there already.", eliminates: "Domum" },
            { say: "The verb says who has them.", eliminates: "Domus" }
          ],
          why: "At what place? The locative: <i>domī</i>. It looks like the genitive of a noun such as <i>amīcus</i>." },
        { id: "c37-home-3", type: "choice", shuffle: true, gap: true, prompt: "“They went out <u>from home</u>.”" + GAP_PROMPT,
          words: [T(FROM(n("Domō", "abl", "domus", { g: "home" }))), P(v("exiērunt", "exeō", "they went out"), ".")],
          translation: "They went out <b>from home</b>.",
          options: forms(["Domō", "Domum", "Domī", "Domuī"]), answer: "Domō",
          whyNot: {
            "Domum": "That is “home”, to where.",
            "Domī": "That is “at home”.",
            "Domuī": "That is the dative: “to” or “for the house”."
          },
          clues: [
            { say: "They are not at home any more.", eliminates: "Domī" },
            { say: "It is not where they went.", eliminates: "Domum" }
          ],
          why: "From where? The ablative, with no <i>ex</i>: <i>domō</i>. This one form goes with <i>amīcō</i>, not with <i>frūctū</i>." },
        { id: "c37-home-4", type: "choice", shuffle: true, gap: true, prompt: "“We live <u>in the country</u>.”" + GAP_PROMPT,
          words: [T(AT("Rūrī", "rūs", "the country")), P(v("vīvimus", "vīvō", "we live"), ".")],
          translation: "We live <b>in the country</b>.",
          options: forms(["Rūrī", "Rūs", "Rūris", "Humī"]), answer: "Rūrī",
          whyNot: {
            "Rūs": "That is “to the country”, or the nominative.",
            "Rūris": "That is the genitive: “of the country”.",
            "Humī": "That is “on the ground”."
          },
          clues: [
            { say: "It is not the soil under our feet.", eliminates: "Humī" },
            { say: "We are not on the way.", eliminates: "Rūs" }
          ],
          why: "The locative of <i>rūs</i> is <i>rūrī</i>: “in the country”, away from the city." },
        { id: "c37-home-5", type: "choice", shuffle: true, gap: true, prompt: "“They will go <u>to the country</u>.”" + GAP_PROMPT,
          words: [T(TO(n("Rūs", "acc", "rūs", { g: "the country" }))), P(v("ībunt", "eō", "they will go"), ".")],
          translation: "They will go <b>to the country</b>.",
          options: forms(["Rūs", "Rūrī", "Rūre", "Rūris"]), answer: "Rūs",
          whyNot: {
            "Rūrī": "That is “in the country”: they are not there yet.",
            "Rūre": "That is “from the country”.",
            "Rūris": "That is “of the country”."
          },
          clues: [
            { say: "They are still in the city.", eliminates: "Rūrī" },
            { say: "They do not come back from it.", eliminates: "Rūre" }
          ],
          why: "To where? The accusative. <i>Rūs</i> is neuter, so its accusative looks like the nominative, with no <b>-m</b>." },
        { id: "c37-home-6", type: "choice", shuffle: true, prompt: SAYS("Rūre redeunt"),
          options: meanings([["leave", "They return from the country"], ["reach", "They return to the country"], ["stay", "They stay in the country"], ["house", "They return from home"]]), answer: "leave",
          whyNot: {
            reach: "“To the country” is <i>rūs</i>.",
            stay: "“They stay” is <i>manent</i>, and “in the country” is <i>rūrī</i>.",
            house: "“From home” is <i>domō</i>."
          },
          clues: [
            { say: "The verb has “back” in it.", eliminates: "stay" },
            { say: "It is not about the house.", eliminates: "house" }
          ],
          why: "<i>Rūre</i> is the ablative: from where? They have been in the country and are coming back." },
        { id: "c37-home-7", type: "sentence", shuffle: true, prompt: WHERE_PROMPT,
          words: [n("Puellae", "nom", "puella"), T(AT("humī", "humus", "ground")), P(v("sedēbant", "sedeō", "were sitting"), ".")],
          translation: "The girls were sitting <b>on the ground</b>.",
          options: places4(), answer: "stays",
          whyNot: {
            goes: "“To the ground” would be the accusative, <i>humum</i>.",
            leaves: "“From the ground” would be the ablative, <i>humō</i>.",
            owner: "Nothing belongs to the ground here."
          },
          clues: [
            { say: "They are not on the move.", eliminates: "goes" },
            { say: "No other noun needs it.", eliminates: "owner" }
          ],
          why: "<i>Humus</i> is second declension, so its locative looks like a genitive: <i>humī</i>, “on the ground”." },
        { id: "c37-home-8", type: "choice", shuffle: true, prompt: MEANS("humus, humī"),
          options: meanings([["soil", "ground"], ["roof", "house"], ["wide", "country"], ["path", "road"]]), answer: "soil",
          whyNot: {
            roof: "“House” is <i>domus</i>.",
            wide: "“The country” is <i>rūs</i>.",
            path: "“Road” is <i>via</i> or <i>iter</i>."
          },
          clues: [
            { say: "Nobody lives in it like a family.", eliminates: "roof" },
            { say: "It does not lead anywhere.", eliminates: "path" }
          ],
          why: "“Ground, earth, soil”. English has “humus” for dark garden soil, and “humble” for low to the ground." },
        { id: "c37-home-9", type: "choice", shuffle: true, prompt: LATIN("Go home, boys!"),
          options: forms(["Īte domum, puerī!", "Domō venīte, puerī!", "Ī domum, puer!", "Domī manēte, puerī!"]), answer: "Īte domum, puerī!",
          whyNot: {
            "Domō venīte, puerī!": "That is “Come from home, boys!”",
            "Ī domum, puer!": "That is said to one boy.",
            "Domī manēte, puerī!": "That is “Stay at home, boys!”"
          },
          clues: [
            { say: "They are not at home yet.", eliminates: "Domī manēte, puerī!" },
            { say: "There are several boys.", eliminates: "Ī domum, puer!" }
          ],
          why: "<i>Īte</i> is “go!” to more than one, and <i>domum</i> alone is “home”." },
        { id: "c37-home-10", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [T(n("Domus", "nom", "domus", { g: "house, home" })), A(pr("nostra", "nom", "noster", "our"), "Domus"), A(pr("nova", "nom", "novus", "new"), "Domus"), P(v("est", "sum", "is"), ".")],
          translation: "Our <b>house</b> is new.",
          options: meanings([["roof", "house"], ["soil", "ground"], ["trip", "journey"], ["wide", "country"]]), answer: "roof",
          whyNot: {
            soil: "“Ground” is <i>humus</i>.",
            trip: "“Journey” is <i>iter</i>.",
            wide: "“The country” is <i>rūs</i>."
          },
          clues: [
            { say: "It has a door.", eliminates: "soil" },
            { say: "Nobody walks it.", eliminates: "trip" }
          ],
          why: "<i>Domus</i> is the house and the home. <i>Nostra</i> and <i>nova</i> show that the word is feminine." },
        { id: "c37-home-11", type: "choice", shuffle: true, prompt: "Which of these goes without a preposition, like <i>Rōma</i>?",
          options: forms(["rūs", "mare", "urbs", "īnsula"]), answer: "rūs",
          whyNot: {
            "mare": "“To the sea” is <i>ad mare</i>.",
            "urbs": "“To the city” is <i>ad urbem</i>. Only its name stands alone.",
            "īnsula": "“To the island” is <i>ad īnsulam</i>."
          },
          clues: [
            { say: "It has no waves.", eliminates: "mare" },
            { say: "The word “city” is no name.", eliminates: "urbs" }
          ],
          why: "<i>Domus</i>, <i>rūs</i> and <i>humus</i> are the three: <i>rūs eō</i>, “I go to the country”." },
        { id: "c37-home-12", type: "choice", shuffle: true, prompt: SAYS("Domī mānsit"),
          options: meanings([["there", "He stayed at home"], ["now", "He is staying at home"], ["reach", "He came home"], ["leave", "He came from home"]]), answer: "there",
          whyNot: {
            now: "“He is staying” is <i>manet</i>.",
            reach: "“He came home” is <i>domum vēnit</i>.",
            leave: "“From home” is <i>domō</i>."
          },
          clues: [
            { say: "He did not come from anywhere.", eliminates: "leave" },
            { say: "The verb is a perfect.", eliminates: "now" }
          ],
          why: "“Stay” asks at what place: <i>domī</i>, “at home”. And <i>mānsit</i> is “he stayed”." },
        { id: "c37-home-13", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Māter", "nom", "māter"), A(pr("mea", "nom", "meus", "my"), "Māter"), T(AT("domī", "domus", "home")), P(v("est", "sum", "is"), ".")],
          translation: "My mother is <b>at home</b>.",
          options: cases(["loc", "nom", "acc", "dat"]), answer: "loc",
          whyNot: {
            nom: "The nominative is <i>domus</i>. My mother is the subject.",
            acc: "The accusative is <i>domum</i>, “home”, to where.",
            dat: "The dative is <i>domuī</i>."
          },
          clues: [
            { say: "The subject is <i>māter</i>.", eliminates: "nom" },
            { say: "She does not go anywhere.", eliminates: "acc" }
          ],
          why: "At what place is she? <i>Domī</i>, the locative. The word needs no <i>in</i>." },
        { id: "c37-home-14", type: "choice", shuffle: true, prompt: LATIN("He is coming from home, not from the country."),
          options: forms(["Domō venit, nōn rūre", "Rūre venit, nōn domō", "Domī est, nōn rūrī", "Domum it, nōn rūs"]), answer: "Domō venit, nōn rūre",
          whyNot: {
            "Rūre venit, nōn domō": "That is “from the country, not from home”.",
            "Domī est, nōn rūrī": "That is “he is at home, not in the country”.",
            "Domum it, nōn rūs": "That is “he is going home, not to the country”."
          },
          clues: [
            { say: "He is on his way, not there.", eliminates: "Domī est, nōn rūrī" },
            { say: "He does come from home.", eliminates: "Rūre venit, nōn domō" }
          ],
          why: "Twice “from”, so twice the ablative: <i>domō</i> and <i>rūre</i>. Neither has a preposition." }
      ]
    },
    /* 10 ----------------------------------------------------------------- */
    {
      id: "c37-time", n: 10, title: "How Long? When?", notebook: "c37-time",
      blurb: "Trēs hōrās, “for three hours”; nocte, “at night”.",
      briefing: [
        { mood: "wave", say: "Time has two questions. “How long?” takes the accusative: <i>trēs hōrās mānsit</i>, “he stayed for three hours”." },
        { mood: "think", say: "“When?” takes the ablative: <i>nocte</i>, “at night”; <i>illō diē</i>, “on that day”. You know this one from <i>eō tempore</i>." },
        { mood: "think", say: "“Within what time?” is the ablative too: <i>tribus hōrīs redībit</i>, “he will return within three hours”." },
        { mood: "point", point: "notebook", say: "English says “for”, “at”, “on”, “in”. Latin says it with the case alone. The Notebook has both cases side by side." },
        { mood: "search", say: "And age: <i>decem annōs nātus</i> is “ten years old”, word for word “born for ten years”. How long? The accusative." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "acc", text: "trēs hōrās: for three hours (how long)" },
          { k: "abl", text: "nocte: at night (when)" },
          { k: "abl", text: "illō diē: on that day (when)" },
          { k: "abl", text: "tribus hōrīs: within three hours" },
          { k: "acc", text: "decem annōs nātus: ten years old" }
        ]
      },
      questions: [
        { id: "c37-time-1", type: "choice", shuffle: true, gap: true, prompt: "“He stayed for three <u>years</u>.”" + GAP_PROMPT,
          words: [A(pr("Trēs", "acc", "trēs", "three"), "annōs"), T(LONG(n("annōs", "acc", "annus", { g: "years" }))), P(v("mānsit", "(re)maneō", "he stayed"), ".")],
          translation: "He stayed for three <b>years</b>.",
          options: forms(["annōs", "annīs", "annō", "annum"]), answer: "annōs",
          whyNot: {
            "annīs": "The ablative tells when: <i>tribus annīs</i>, “within three years”.",
            "annō": "That is one year, and it tells when.",
            "annum": "That is one year. He stayed for three."
          },
          clues: [
            { say: "It is more than one year.", eliminates: "annum" },
            { say: "It is not when, but how long.", eliminates: "annīs" }
          ],
          why: "How long did he stay? The accusative, with no preposition: <i>trēs annōs</i>. English adds “for”." },
        { id: "c37-time-2", type: "sentence", shuffle: true, prompt: WHERE_PROMPT,
          words: [A(pr("Multōs", "acc", "multus", "many"), "annōs"), T(LONG(n("annōs", "acc", "annus", { g: "years" }))), AT("Rōmae", "Rōma", "Rome"), P(v("vīxit", "vīvō", "she lived"), ".")],
          translation: "<b>For many years</b> she lived in Rome.",
          options: times4(), answer: "long",
          whyNot: {
            when: "“In that year” would be the ablative: <i>illō annō</i>.",
            obj: "“Live” has no object. She did not live the years as one eats a meal.",
            place: "<i>Rōmae</i> gives the place. Years are no place."
          },
          clues: [
            { say: "It is a word of time, not of place.", eliminates: "place" },
            { say: "<b>-ōs</b> is no ablative.", eliminates: "when" }
          ],
          why: "The accusative of a time word measures it: how long? <i>Multōs annōs</i>, “for many years”." },
        { id: "c37-time-3", type: "sentence", shuffle: true, prompt: WHERE_PROMPT,
          words: [A(pr("Illō", "abl", "ille", "that"), "annō"), T(WHEN(n("annō", "abl", "annus", { g: "year" }))), AT("rūrī", "rūs", "the country"), P(v("erāmus", "sum", "we were"), ".")],
          translation: "<b>In that year</b> we were in the country.",
          options: times4(), answer: "when",
          whyNot: {
            long: "“For a year” would be the accusative, <i>annum</i>.",
            obj: "“Be” has no object.",
            place: "<i>Rūrī</i> gives the place, and nobody goes anywhere."
          },
          clues: [
            { say: "It is a word of time, not of place.", eliminates: "place" },
            { say: "<b>-ō</b> is no accusative.", eliminates: "long" }
          ],
          why: "When were we there? The ablative of a time word fixes the point: <i>illō annō</i>, “in that year”." },
        { id: "c37-time-4", type: "choice", shuffle: true, gap: true, prompt: "“We will return within two <u>hours</u>.”" + GAP_PROMPT,
          words: [A(pr("Duābus", "abl", "duo", "two"), "hōrīs"), T(WITHIN(n("hōrīs", "abl", "hōra", { g: "hours" }))), P(v("redībimus", "redeō", "we will return"), ".")],
          translation: "We will return within two <b>hours</b>.",
          options: forms(["hōrīs", "hōrās", "hōrā", "hōram"]), answer: "hōrīs",
          whyNot: {
            "hōrās": "The accusative tells how long. We do not return for two hours.",
            "hōrā": "That is one hour, and here we have two.",
            "hōram": "That is one hour, and it tells how long."
          },
          clues: [
            { say: "There is more than one hour.", eliminates: "hōrā" },
            { say: "It is not how long we stay.", eliminates: "hōrās" }
          ],
          why: "Within what time? The ablative: <i>duābus hōrīs</i>, before two hours are over." },
        { id: "c37-time-5", type: "choice", shuffle: true, prompt: SAYS("Tōtam noctem dormīvī"),
          options: meanings([["through", "I slept the whole night"], ["dark", "I slept at night"], ["now", "I sleep the whole night"], ["length", "The whole night was long"]]), answer: "through",
          whyNot: {
            dark: "“At night” is <i>nocte</i>: when, not how long.",
            now: "“I sleep” is <i>dormiō</i>.",
            length: "The night is no subject here: <i>noctem</i> is an accusative."
          },
          clues: [
            { say: "The verb is “I”, not “it”.", eliminates: "length" },
            { say: "The verb is a perfect.", eliminates: "now" }
          ],
          why: "<i>Tōtam noctem</i> is an accusative: how long? From evening to morning, “the whole night”." },
        { id: "c37-time-6", type: "choice", shuffle: true, prompt: LATIN("She is seven years old."),
          options: forms(["Septem annōs nāta est", "Septem annōs nātus est", "Septem annōs vīxit", "Septem annīs rediit"]), answer: "Septem annōs nāta est",
          whyNot: {
            "Septem annōs nātus est": "<i>Nātus</i> is for a boy: “he is seven years old”.",
            "Septem annōs vīxit": "That is “she lived for seven years”.",
            "Septem annīs rediit": "That is “she returned within seven years”."
          },
          clues: [
            { say: "It is a girl.", eliminates: "Septem annōs nātus est" },
            { say: "Nobody comes back.", eliminates: "Septem annīs rediit" }
          ],
          why: "Age is “born”, <i>nāta</i>, and how long: the accusative <i>septem annōs</i>." },
        { id: "c37-time-7", type: "choice", shuffle: true, prompt: "Which case tells how long something goes on?",
          options: cases(["acc", "abl", "gen", "dat"]), answer: "acc",
          whyNot: {
            abl: "The ablative tells when, or within what time: <i>nocte</i>, “at night”.",
            gen: "The genitive tells whose something is.",
            dat: "The dative tells to whom or for whom."
          },
          clues: [
            { say: "<i>Nocte</i> answers “when?”", eliminates: "abl" },
            { say: "Nobody owns the time.", eliminates: "gen" }
          ],
          why: "The same case tells to where: <i>Rōmam</i>. It goes all the way, in space and in time: <i>trēs diēs</i>." },
        { id: "c37-time-8", type: "choice", shuffle: true, gap: true, prompt: "“<u>At night</u> we sleep well.”" + GAP_PROMPT,
          words: [T(WHEN(n("Nocte", "abl", "nox"))), BENE(), P(v("dormīmus", "dormiō", "we sleep"), ".")],
          translation: "<b>At night</b> we sleep well.",
          options: forms(["Nocte", "Noctem", "Noctis", "Noctēs"]), answer: "Nocte",
          whyNot: {
            "Noctem": "The accusative tells how long: “for a night”.",
            "Noctis": "That is “of the night”.",
            "Noctēs": "That is “nights”, a subject, or “for nights”: how long."
          },
          clues: [
            { say: "It is no plural.", eliminates: "Noctēs" },
            { say: "It answers “when?”", eliminates: "Noctem" }
          ],
          why: "When? The ablative alone: <i>nocte</i>, “at night”. Latin needs no word for “at”." },
        { id: "c37-time-9", type: "choice", shuffle: true, gap: true, prompt: "“On the first <u>day</u> he went home.”" + GAP_PROMPT,
          words: [A(pr("Prīmō", "abl", "prīmus", "first"), "diē"), T(WHEN(n("diē", "abl", "diēs"))), TO(n("domum", "acc", "domus", { g: "home" })), P(v("iit", "eō", "he went"), ".")],
          translation: "On the first <b>day</b> he went home.",
          options: forms(["diē", "diem", "diēs", "diērum"]), answer: "diē",
          whyNot: {
            "diem": "That is how long: “for a day”.",
            "diēs": "That is the subject, or more than one day.",
            "diērum": "That is “of the days”."
          },
          clues: [
            { say: "The day is not the subject.", eliminates: "diēs" },
            { say: "He did not walk all day long.", eliminates: "diem" }
          ],
          why: "When did he go? <i>Prīmō diē</i>, an ablative. And <i>domum</i> is “home”, to where." },
        { id: "c37-time-10", type: "choice", shuffle: true, prompt: LATIN("We will be at home for five days."),
          options: forms(["Quīnque diēs domī erimus", "Quīnque diēbus domī erimus", "Quīnque diēs domī erāmus", "Quīnque diēs rūrī erimus"]), answer: "Quīnque diēs domī erimus",
          whyNot: {
            "Quīnque diēbus domī erimus": "<i>Quīnque diēbus</i> is “within five days”.",
            "Quīnque diēs domī erāmus": "<i>Erāmus</i> is “we were”.",
            "Quīnque diēs rūrī erimus": "<i>Rūrī</i> is “in the country”."
          },
          clues: [
            { say: "It is still to come.", eliminates: "Quīnque diēs domī erāmus" },
            { say: "It asks how long, not when.", eliminates: "Quīnque diēbus domī erimus" }
          ],
          why: "How long? The accusative <i>quīnque diēs</i>. At what place? The locative <i>domī</i>." },
        { id: "c37-time-11", type: "sentence", shuffle: true, prompt: WHERE_PROMPT,
          words: [A(pr("Paucīs", "abl", "paucī", "a few"), "diēbus"), T(WITHIN(n("diēbus", "abl", "diēs", { g: "days" }))), TO(n("Athēnās", "acc", "Athēnae")), P(v("veniēmus", "veniō", "we will come"), ".")],
          translation: "<b>In a few days</b> we will come to Athens.",
          options: times4(), answer: "when",
          whyNot: {
            long: "“For a few days” would be <i>paucōs diēs</i>.",
            obj: "“Come” has no object.",
            place: "<i>Athēnās</i> tells to where."
          },
          clues: [
            { say: "The place is Athens.", eliminates: "place" },
            { say: "<b>-ēbus</b> is no accusative.", eliminates: "long" }
          ],
          why: "The ablative says when, or within what time: before a few days are over, we will be there." },
        { id: "c37-time-12", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Frāter", "nom", "frāter"), A(pr("meus", "nom", "meus", "my"), "Frāter"), A(pr("decem", "acc", "decem", "ten"), "annōs"), T(LONG(n("annōs", "acc", "annus", { g: "years" }))), P(dv("nātus est", "nāscor", "was born"), ".")],
          translation: "My brother is ten <b>years</b> old.",
          options: cases(["acc", "abl", "gen", "nom"]), answer: "acc",
          whyNot: {
            abl: "The ablative is <i>annīs</i>. It would tell within what time.",
            gen: "The genitive is <i>annōrum</i>.",
            nom: "The nominative is <i>annī</i>. My brother is the subject."
          },
          clues: [
            { say: "It does not end in <b>-ōrum</b>.", eliminates: "gen" },
            { say: "The subject is <i>frāter</i>.", eliminates: "nom" }
          ],
          why: "How long has he been born? For ten years: the accusative <i>decem annōs</i>. That is how Latin tells an age." },
        { id: "c37-time-13", type: "choice", shuffle: true, prompt: SAYS("Ūnō annō redībunt"),
          options: meanings([["within", "They will return within a year"], ["span", "They will be away for a year"], ["ago", "They returned within a year"], ["single", "One will return within a year"]]), answer: "within",
          whyNot: {
            span: "“For a year” is <i>ūnum annum</i>, and “be away” is another verb.",
            ago: "“They returned” is <i>rediērunt</i>.",
            single: "“One” would be the subject, <i>ūnus</i>, and the verb <i>redībit</i>."
          },
          clues: [
            { say: "The verb is future.", eliminates: "ago" },
            { say: "The verb is plural.", eliminates: "single" }
          ],
          why: "<i>Ūnō annō</i> is an ablative: within what time? And <i>redībunt</i> is “they will return”." },
        { id: "c37-time-14", type: "choice", shuffle: true, prompt: "Which of these answers “How long?”",
          options: forms(["Multōs diēs", "Illō diē", "Prīmā hōrā", "Aestāte"]), answer: "Multōs diēs",
          whyNot: {
            "Illō diē": "That is “on that day”: when.",
            "Prīmā hōrā": "That is “at the first hour”: when.",
            "Aestāte": "That is “in summer”: when."
          },
          clues: [
            { say: "One point in time is no answer.", eliminates: "Prīmā hōrā" },
            { say: "A season does not tell how long.", eliminates: "Aestāte" }
          ],
          why: "Three of them are ablatives and tell when. Only <i>multōs diēs</i> is an accusative: “for many days”." }
      ]
    },
    /* 11 ----------------------------------------------------------------- */
    {
      id: "c37-licet", n: 11, title: "You May; You Usually Do", notebook: "c37-licet",
      blurb: "Licet with a dative, soleō, and an infinitive after both.",
      briefing: [
        { mood: "wave", say: "<i>Licet</i> has no “I” and no “you”. It says “it is permitted”, and the person who may do it stands in the dative." },
        { mood: "think", say: "<i>Licet tibi abīre</i> is “it is permitted to you (sg.) to go away”. Good English makes it “you (sg.) may go away”." },
        { mood: "think", say: "<i>Soleō</i> has all its persons, and it takes an infinitive too: <i>legere soleō</i>, “I am accustomed to read”, “I usually read”." },
        { mood: "point", point: "notebook", say: "After both stands an infinitive: <i>īre, exīre, redīre</i>. The Notebook sets <i>licet</i> and <i>soleō</i> side by side, person by person." },
        { mood: "search", say: "<i>Soleō</i> is a semi-deponent, like <i>audeō</i>. Its perfect is <i>solitus sum</i>, “I was accustomed”." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "dat", text: "licet tibi abīre: you (sg.) may go away" },
          { k: "verb", text: "licet, licēbat, licēbit, licuit" },
          { k: "verb", text: "legere soleō: I am accustomed to read" },
          { k: "verb", text: "soleō, solēre, solitus sum" },
          { k: "dat", text: "licetne mihi exīre? may I go out?" }
        ]
      },
      questions: [
        { id: "c37-licet-1", type: "choice", shuffle: true, gap: true, prompt: "“You (sg.) may <u>go away</u>.”" + GAP_PROMPT,
          words: [LICET("Licet"), GOES(pr("tibi", "dat", "tū", "you (sg.)"), "licet"), P(T(inf("abīre", "abeō", "to go away")), ".")],
          translation: "You (sg.) may <b>go away</b>.",
          options: forms(["abīre", "abīs", "abī", "abīsse"]), answer: "abīre",
          whyNot: {
            "abīs": "That is “you (sg.) go away”. <i>Licet</i> is the verb with an ending already.",
            "abī": "That is an order: “go away!”",
            "abīsse": "That is “to have gone away”: too late to ask."
          },
          clues: [
            { say: "It is no order.", eliminates: "abī" },
            { say: "You are still here.", eliminates: "abīsse" }
          ],
          why: "What is permitted? An infinitive tells it: <i>abīre</i>, “to go away”. So <i>licet tibi abīre</i>." },
        { id: "c37-licet-2", type: "choice", shuffle: true, gap: true, prompt: "“<u>We</u> may stay here.”" + GAP_PROMPT,
          words: [T(GOES(pr("Nōbīs", "dat", "ego", "us"), "licet")), x("hīc", "hīc", "here"), inf("manēre", "(re)maneō", "to stay"), P(LICET(), ".")],
          translation: "<b>We</b> may stay here.",
          options: forms(["Nōbīs", "Nōs", "Vōbīs", "Noster"]), answer: "Nōbīs",
          whyNot: {
            "Nōs": "English says “we may”, but in Latin it is permitted “to us”.",
            "Vōbīs": "That is “to you (pl.)”.",
            "Noster": "That is “our”. It would need a noun."
          },
          clues: [
            { say: "It is about us, not about you.", eliminates: "Vōbīs" },
            { say: "<i>Licet</i> has no such subject.", eliminates: "Nōs" }
          ],
          why: "To whom is it permitted? The dative: <i>nōbīs licet</i>, “it is permitted to us”, “we may”." },
        { id: "c37-licet-3", type: "choice", shuffle: true, prompt: SAYS("Mihi redīre licet"),
          options: meanings([["free", "I may return"], ["owe", "I ought to return"], ["wish", "I want to return"], ["other", "You (sg.) may return"]]), answer: "free",
          whyNot: {
            owe: "“I ought” is <i>dēbeō</i>.",
            wish: "“I want” is <i>volō</i>.",
            other: "“You (sg.)” would be <i>tibi</i>."
          },
          clues: [
            { say: "<i>Mihi</i> is a form of <i>ego</i>.", eliminates: "other" },
            { say: "It tells what is allowed, not what I wish.", eliminates: "wish" }
          ],
          why: "“It is permitted to me to return”: in short, “I may return”." },
        { id: "c37-licet-4", type: "choice", shuffle: true, prompt: MEANS("licet"),
          options: meanings([["allow", "it is permitted"], ["like", "it is pleasing"], ["enough", "it is enough"], ["occur", "it happens"]]), answer: "allow",
          whyNot: {
            like: "“It is pleasing” is <i>placet</i>.",
            enough: "“It is enough” is <i>satis est</i>.",
            occur: "“It happens” is <i>fit</i>."
          },
          clues: [
            { say: "It is not about what one enjoys.", eliminates: "like" },
            { say: "It does not tell of an event.", eliminates: "occur" }
          ],
          why: "English “license” comes from it: a paper that says “you may”. So <i>licet</i> is “it is permitted, one may”." },
        { id: "c37-licet-5", type: "choice", shuffle: true, gap: true, prompt: "“The boys <u>were permitted</u> to go out.”" + GAP_PROMPT,
          words: [GOES(n("Puerīs", "dat", "puer"), "licet"), inf("exīre", "exeō", "to go out"), P(T(LICET("licēbat", "it was permitted")), ".")],
          translation: "The boys <b>were permitted</b> to go out.",
          options: forms(["licēbat", "licet", "licēbit", "liceat"]), answer: "licēbat",
          whyNot: {
            "licet": "That is “they are permitted”: now.",
            "licēbit": "That is “they will be permitted”.",
            "liceat": "That is a subjunctive: “let it be permitted”."
          },
          clues: [
            { say: "It is not still to come.", eliminates: "licēbit" },
            { say: "It is a fact, not a wish.", eliminates: "liceat" }
          ],
          why: "The verb stays in the third person, whoever is meant. Only the tense changes: <i>licēbat</i>, with <b>-ba-</b>." },
        { id: "c37-licet-6", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [T(GOES(pr("Vōbīs", "dat", "tū", "you (pl.)"), "licet")), inf("requiēscere", "requiēscō", "to rest"), P(LICET(), ".")],
          translation: "<b>You (pl.)</b> may rest.",
          options: cases(["dat", "nom", "acc", "abl"]), answer: "dat",
          whyNot: {
            nom: "The nominative is <i>vōs</i>. English has a subject here, Latin does not.",
            acc: "The accusative is <i>vōs</i> too.",
            abl: "It looks like one, but no <i>cum</i> or <i>ā</i> stands before it."
          },
          clues: [
            { say: "<i>Vōs</i> looks different.", eliminates: "nom" },
            { say: "No preposition goes with it.", eliminates: "abl" }
          ],
          why: "To whom is it permitted? <i>Vōbīs</i>, a dative, as after <i>placet</i>." },
        { id: "c37-licet-7", type: "choice", shuffle: true, prompt: LATIN("I am not permitted to go home."),
          options: forms(["Domum īre mihi nōn licet", "Domum īre nōn soleō", "Domī esse mihi nōn licet", "Domum īre tibi nōn licet"]), answer: "Domum īre mihi nōn licet",
          whyNot: {
            "Domum īre nōn soleō": "That is “I am not accustomed to go home”.",
            "Domī esse mihi nōn licet": "That is “I am not permitted to be at home”.",
            "Domum īre tibi nōn licet": "<i>Tibi</i> is “to you (sg.)”."
          },
          clues: [
            { say: "It is about me.", eliminates: "Domum īre tibi nōn licet" },
            { say: "It is about going, not about being there.", eliminates: "Domī esse mihi nōn licet" }
          ],
          why: "“To me it is not permitted”: <i>mihi nōn licet</i>. What? <i>Domum īre</i>, “to go home”." },
        { id: "c37-licet-8", type: "choice", shuffle: true, prompt: MEANS("soleō, solēre, solitus sum"),
          options: meanings([["habit", "be accustomed"], ["single", "be alone"], ["power", "be able"], ["owe", "ought"]]), answer: "habit",
          whyNot: {
            single: "“Alone” is <i>sōlus</i>, with a long <b>ō</b>.",
            power: "“Be able” is <i>possum, posse</i>.",
            owe: "“Ought” is <i>dēbeō</i>."
          },
          clues: [
            { say: "One can do it with friends, too.", eliminates: "single" },
            { say: "Nobody has to do it.", eliminates: "owe" }
          ],
          why: "What one does again and again: “be accustomed”. In good English it is often just “usually”." },
        { id: "c37-licet-9", type: "choice", shuffle: true, gap: true, prompt: "“She is accustomed <u>to rest</u> at home.”" + GAP_PROMPT,
          words: [AT("Domī", "domus", "home"), T(inf("requiēscere", "requiēscō", "to rest")), P(v("solet", "soleō", "she is accustomed"), ".")],
          translation: "She is accustomed <b>to rest</b> at home.",
          options: forms(["requiēscere", "requiēscit", "requiēscēns", "requiēvisse"]), answer: "requiēscere",
          whyNot: {
            "requiēscit": "That is “she rests”. <i>Solet</i> has the ending already.",
            "requiēscēns": "That is “resting”, a participle.",
            "requiēvisse": "That is “to have rested”."
          },
          clues: [
            { say: "There is one verb with a person already.", eliminates: "requiēscit" },
            { say: "She does it again and again.", eliminates: "requiēvisse" }
          ],
          why: "<i>Soleō</i> takes an infinitive, as <i>possum</i> does: <i>requiēscere solet</i>, “she usually rests”." },
        { id: "c37-licet-10", type: "choice", shuffle: true, gap: true, prompt: "“They <u>are accustomed</u> to travel abroad.”" + GAP_PROMPT,
          words: [v("Peregrīnārī", "peregrīnor", "to travel abroad", { tag: "infinitive" }), P(T(v("solent", "soleō", "they are accustomed")), ".")],
          translation: "They <b>are accustomed</b> to travel abroad.",
          options: forms(["solent", "solet", "solēbant", "solēbunt"]), answer: "solent",
          whyNot: {
            "solet": "That is one person: “he / she is accustomed”.",
            "solēbant": "That is “they were accustomed”.",
            "solēbunt": "That is “they will be accustomed”."
          },
          clues: [
            { say: "More than one person travels.", eliminates: "solet" },
            { say: "They still do it.", eliminates: "solēbant" }
          ],
          why: "Unlike <i>licet</i>, this verb has all its persons: <i>soleō, solēs, solet … solent</i>." },
        { id: "c37-licet-11", type: "choice", shuffle: true, prompt: SAYS("Hīc sedēre solēbāmus"),
          options: meanings([["ago", "We were accustomed to sit here"], ["now", "We are accustomed to sit here"], ["free", "We were permitted to sit here"], ["others", "They were accustomed to sit here"]]), answer: "ago",
          whyNot: {
            now: "“We are accustomed” is <i>solēmus</i>.",
            free: "“We were permitted” is <i>nōbīs licēbat</i>.",
            others: "“They were accustomed” is <i>solēbant</i>."
          },
          clues: [
            { say: "<b>-mus</b> is “we”.", eliminates: "others" },
            { say: "<b>-bā-</b> is past.", eliminates: "now" }
          ],
          why: "<b>-ē-</b>, <b>-bā-</b>, <b>-mus</b>: “we were accustomed”. You can also say “we used to sit here”." },
        { id: "c37-licet-12", type: "choice", shuffle: true, prompt: "What kind of verb is <i>solitus sum</i>?",
          options: verbkinds(), answer: "smi",
          whyNot: {
            act: "An active perfect is one word: <i>monuī</i>, “I warned”.",
            dep: "A deponent looks passive in the present too, as <i>hortor</i> does. Here the present is <i>soleō</i>.",
            pas: "“I was accustomed” is active: nobody did it to me."
          },
          clues: [
            { say: "“I am accustomed” is <i>soleō</i>, with <b>-ō</b>.", eliminates: "dep" },
            { say: "It has two words, not one.", eliminates: "act" }
          ],
          why: "<i>Soleō, solēre, solitus sum</i>: active forms in the present, passive ones in the perfect. So goes <i>audeō, ausus sum</i>." },
        { id: "c37-licet-13", type: "choice", shuffle: true, prompt: LATIN("May I go out?"),
          options: forms(["Licetne mihi exīre?", "Licetne mihi inīre?", "Licetne tibi exīre?", "Licet mihi exīre"]), answer: "Licetne mihi exīre?",
          whyNot: {
            "Licetne mihi inīre?": "<i>Inīre</i> is “to go in”.",
            "Licetne tibi exīre?": "That is “May you (sg.) go out?”",
            "Licet mihi exīre": "That is “I may go out”: it asks nothing."
          },
          clues: [
            { say: "It is a question.", eliminates: "Licet mihi exīre" },
            { say: "The way is out, not in.", eliminates: "Licetne mihi inīre?" }
          ],
          why: "<b>-ne</b> on the first word makes the question. You can say this one to your teacher." },
        { id: "c37-licet-14", type: "choice", shuffle: true, prompt: LATIN("Friends are accustomed to help friends."),
          options: forms(["Amīcī amīcōs iuvāre solent", "Amīcīs amīcōs iuvāre licet", "Amīcī amīcōs iuvāre volunt", "Amīcī amīcōs iuvāre dēbent"]), answer: "Amīcī amīcōs iuvāre solent",
          whyNot: {
            "Amīcīs amīcōs iuvāre licet": "That is “friends may help friends”.",
            "Amīcī amīcōs iuvāre volunt": "That is “friends want to help friends”.",
            "Amīcī amīcōs iuvāre dēbent": "That is “friends ought to help friends”."
          },
          clues: [
            { say: "It tells what they do, not what they wish.", eliminates: "Amīcī amīcōs iuvāre volunt" },
            { say: "It is not about what is allowed.", eliminates: "Amīcīs amīcōs iuvāre licet" }
          ],
          why: "What friends do again and again: <i>solent</i>, with the infinitive <i>iuvāre</i>." }
      ]
    },
    /* 12 ----------------------------------------------------------------- */
    {
      id: "c37-words", n: 12, title: "Words for the Road", notebook: "c37-place",
      blurb: "The other new words of the chapter.",
      briefing: [
        { mood: "wave", say: "Here are the words for a trip. <i>Iter, itineris</i>, a neuter, is a road or a journey, and <i>peregrīnor</i> is “travel abroad”." },
        { mood: "think", say: "After the road you need to rest: <i>requiēscō</i>. And you sit <i>forīs</i>, “outside, out of doors”, or <i>domī</i>, “at home”." },
        { mood: "think", say: "<i>Grātus</i> is “pleasing” to somebody, and also “grateful”. <i>Idōneus</i> is “suitable” for somebody. Both like a dative." },
        { mood: "think", say: "<i>Absēns, absentis</i> is “absent, away”. <i>Immōtus</i> has <i>mōtum</i> from <i>moveō</i> inside: “unmoved, unchanged”." },
        { mood: "point", point: "notebook", say: "One who travels must say where from and where to. The Notebook has the cases of place for you." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "iter, itineris, n.: road, route, journey" },
          { k: "verb", text: "peregrīnor: travel abroad" },
          { k: "verb", text: "requiēscō: rest; interficiō goes like faciō" },
          { k: "nom", text: "grātus: pleasing; idōneus: suitable" },
          { k: "nom", text: "absēns: absent; immōtus: unmoved" },
          { k: "loc", text: "forīs: outside; domī: at home" }
        ]
      },
      questions: [
        { id: "c37-words-1", type: "choice", shuffle: true, prompt: MEANS("iter, itineris"),
          options: meanings([["trip", "journey"], ["roof", "house"], ["soil", "ground"], ["wide", "country"]]), answer: "trip",
          whyNot: {
            roof: "“House” is <i>domus</i>.",
            soil: "“Ground” is <i>humus</i>.",
            wide: "“The country” is <i>rūs</i>."
          },
          clues: [
            { say: "It has no walls.", eliminates: "roof" },
            { say: "It is not what you stand on.", eliminates: "soil" }
          ],
          why: "The way and the walking of it: “road, route, journey”. English “itinerary” is the plan of a trip." },
        { id: "c37-words-2", type: "choice", shuffle: true, gap: true, prompt: "“The <u>journey</u> was long.”" + GAP_PROMPT,
          words: [T(n("Iter", "nom", "iter", { g: "journey" })), A(pr("longum", "nom", "longus", "long"), "Iter"), P(v("erat", "sum", "was"), ".")],
          translation: "The <b>journey</b> was long.",
          options: forms(["Iter", "Itinera", "Itineris", "Itinere"]), answer: "Iter",
          whyNot: {
            "Itinera": "That is more than one: “journeys”.",
            "Itineris": "That is “of the journey”.",
            "Itinere": "That is the ablative: “by” or “on a journey”."
          },
          clues: [
            { say: "It is one journey.", eliminates: "Itinera" },
            { say: "It is the subject.", eliminates: "Itinere" }
          ],
          why: "The nominative is short, <i>iter</i>. All other cases have the longer stem: <i>itiner-</i>." },
        { id: "c37-words-3", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [n("Montēs", "nom", "mōns"), T(A(pr("immōtī", "nom", "immōtus", "unmoved; unchanged; unrelenting"), "Montēs")), P(v("stant", "stō", "stand"), ".")],
          translation: "The mountains stand <b>unmoved</b>.",
          options: meanings([["still", "unmoved"], ["gone", "absent"], ["fit", "suitable"], ["glad", "grateful"]]), answer: "still",
          whyNot: {
            gone: "“Absent” is <i>absēns</i>.",
            fit: "“Suitable” is <i>idōneus</i>.",
            glad: "“Grateful” is <i>grātus</i>."
          },
          clues: [
            { say: "The mountains are there: we see them.", eliminates: "gone" },
            { say: "A mountain does not thank anybody.", eliminates: "glad" }
          ],
          why: "<b>im-</b> is “not”, and <i>mōtus</i> is “moved”, from <i>moveō</i>: “unmoved”." },
        { id: "c37-words-4", type: "choice", shuffle: true, gap: true, prompt: "“The boys are sitting <u>outside</u>.”" + WORD_PROMPT,
          words: [n("Puerī", "nom", "puer"), T(FORIS("forīs")), P(v("sedent", "sedeō", "are sitting"), ".")],
          translation: "The boys are sitting <b>outside</b>.",
          options: forms(["forīs", "domī", "hīc", "humī"]), answer: "forīs",
          whyNot: {
            "domī": "That is “at home”.",
            "hīc": "That is “here”.",
            "humī": "That is “on the ground”."
          },
          clues: [
            { say: "They are not in the house.", eliminates: "domī" },
            { say: "It does not tell what they sit on.", eliminates: "humī" }
          ],
          why: "<i>Forīs</i> is “out of doors, outside”. It is an adverb, so it never changes." },
        { id: "c37-words-5", type: "choice", shuffle: true, gap: true, prompt: "“The gift is <u>pleasing</u> to me.”" + WORD_PROMPT,
          words: [n("Dōnum", "nom", "dōnum"), GOES(pr("mihi", "dat", "ego", "to me"), "grātus"), T(A(pr("grātum", "nom", "grātus", "pleasing"), "Dōnum")), P(v("est", "sum", "is"), ".")],
          translation: "The gift is <b>pleasing</b> to me.",
          options: forms(["grātum", "idōneum", "immōtum", "absēns"]), answer: "grātum",
          whyNot: {
            "idōneum": "That is “suitable”: it may fit and still not please.",
            "immōtum": "That is “unmoved”.",
            "absēns": "That is “absent, away”."
          },
          clues: [
            { say: "The gift is here.", eliminates: "absēns" },
            { say: "It is not that it lies still.", eliminates: "immōtum" }
          ],
          why: "<i>Grātus</i> is “pleasing, agreeable”, and the person whom it pleases stands in the dative: <i>mihi</i>." },
        { id: "c37-words-6", type: "choice", shuffle: true, prompt: MEANS("idōneus, idōnea, idōneum"),
          options: meanings([["fit", "suitable"], ["glad", "grateful"], ["still", "unmoved"], ["gone", "absent"]]), answer: "fit",
          whyNot: {
            glad: "“Grateful” is <i>grātus</i>.",
            still: "“Unmoved” is <i>immōtus</i>.",
            gone: "“Absent” is <i>absēns</i>."
          },
          clues: [
            { say: "It says nothing about thanks.", eliminates: "glad" },
            { say: "It is not about being away.", eliminates: "gone" }
          ],
          why: "“Suitable, fit, appropriate”: the right place, the right day, the right person." },
        { id: "c37-words-7", type: "choice", shuffle: true, gap: true, prompt: "“We often praise <u>absent</u> friends.”" + WORD_PROMPT,
          words: [n("Amīcōs", "acc", "amīcus"), T(A(pr("absentēs", "acc", "absēns", "absent"), "Amīcōs")), ADV("saepe", "saepe", "often"), P(v("laudāmus", "laudō", "we praise"), ".")],
          translation: "We often praise <b>absent</b> friends.",
          options: forms(["absentēs", "grātōs", "idōneōs", "immōtōs"]), answer: "absentēs",
          whyNot: {
            "grātōs": "That is “grateful” or “pleasing”.",
            "idōneōs": "That is “suitable”.",
            "immōtōs": "That is “unmoved”."
          },
          clues: [
            { say: "The friends do not hear it.", eliminates: "grātōs" },
            { say: "It is not that they stand still.", eliminates: "immōtōs" }
          ],
          why: "<i>Absēns, absentis</i> goes like <i>sapiēns</i>. English “absent” is the same word." },
        { id: "c37-words-8", type: "choice", shuffle: true, gap: true, prompt: "“My mother was <u>absent</u>.”" + GAP_PROMPT,
          words: [n("Māter", "nom", "māter"), A(pr("mea", "nom", "meus", "my"), "Māter"), T(A(pr("absēns", "nom", "absēns", "absent"), "Māter")), P(v("erat", "sum", "was"), ".")],
          translation: "My mother was <b>absent</b>.",
          options: forms(["absēns", "absentis", "absentem", "absentēs"]), answer: "absēns",
          whyNot: {
            "absentis": "That is the genitive.",
            "absentem": "That is the accusative. “Was” has no object.",
            "absentēs": "That is for more than one person."
          },
          clues: [
            { say: "It is one person.", eliminates: "absentēs" },
            { say: "“Was” links two nominatives.", eliminates: "absentem" }
          ],
          why: "In the nominative singular it has one form for all: <i>vir absēns, māter absēns, dōnum absēns</i>." },
        { id: "c37-words-9", type: "choice", shuffle: true, prompt: "Which word means “to kill”?",
          options: forms(["interficiō", "intellegō", "incipiō", "faciō"]), answer: "interficiō",
          whyNot: {
            "intellegō": "That is “I understand”: only the first letters are alike.",
            "incipiō": "That is “I begin”.",
            "faciō": "That is “I make” or “I do”, without <b>inter-</b>."
          },
          clues: [
            { say: "It has <b>-ficiō</b> at its end.", eliminates: "intellegō" },
            { say: "Something stands in front of <b>-ficiō</b>.", eliminates: "faciō" }
          ],
          why: "<i>Interficiō, interficere, interfēcī, interfectum</i> goes like <i>faciō</i>. You will meet it in books on war." },
        { id: "c37-words-10", type: "choice", shuffle: true, prompt: MEANS("peregrīnor, peregrīnārī"),
          options: meanings([["abroad", "travel abroad"], ["pause", "rest"], ["home", "go back"], ["near", "approach"]]), answer: "abroad",
          whyNot: {
            pause: "“Rest” is <i>requiēscō</i>.",
            home: "“Go back” is <i>redeō</i>.",
            near: "“Approach” is <i>adeō</i>."
          },
          clues: [
            { say: "One is on the move.", eliminates: "pause" },
            { say: "It does not lead home.", eliminates: "home" }
          ],
          why: "<b>per</b> and <i>ager</i> are in it: through the fields and away. English “pilgrim” comes from it." },
        { id: "c37-words-11", type: "choice", shuffle: true, prompt: SAYSEN("peregrīnor", "we will travel abroad"),
          options: forms(["peregrīnābimur", "peregrīnābāmur", "peregrīnāmur", "peregrīnābuntur"]), answer: "peregrīnābimur",
          whyNot: {
            "peregrīnābāmur": "That is “we were traveling abroad”.",
            "peregrīnāmur": "That is “we travel abroad”.",
            "peregrīnābuntur": "That is “they will travel abroad”."
          },
          clues: [
            { say: "I am one of the travelers.", eliminates: "peregrīnābuntur" },
            { say: "<b>-bā-</b> is not the future.", eliminates: "peregrīnābāmur" }
          ],
          why: "A deponent of the first conjugation, like <i>hortor</i>: <b>-bi-</b> for “will” and <b>-mur</b> for “we”." },
        { id: "c37-words-12", type: "choice", shuffle: true, gap: true, prompt: "“After the journey they <u>are resting</u>.”" + WORD_PROMPT,
          words: [x("Post", "post", "after"), AFTER(n("iter", "acc", "iter", { g: "journey" }), "post"), P(T(v("requiēscunt", "requiēscō", "are resting")), ".")],
          translation: "After the journey they <b>are resting</b>.",
          options: forms(["requiēscunt", "peregrīnantur", "redeunt", "sedent"]), answer: "requiēscunt",
          whyNot: {
            "peregrīnantur": "That is “they are traveling abroad”.",
            "redeunt": "That is “they are going back”.",
            "sedent": "That is “they are sitting”: they may, but it does not say “rest”."
          },
          clues: [
            { say: "They have stopped traveling.", eliminates: "peregrīnantur" },
            { say: "They are not on the way back.", eliminates: "redeunt" }
          ],
          why: "<i>Requiēscō, requiēscere, requiēvī</i> is “rest”. English “requiem” begins with the same word." },
        { id: "c37-words-13", type: "choice", shuffle: true, gap: true, prompt: "“They <u>were approaching</u> the queen.”" + GAP_PROMPT,
          words: [n("Rēgīnam", "acc", "rēgīna"), P(T(v("adībant", "adeō", "were approaching")), ".")],
          translation: "They <b>were approaching</b> the queen.",
          options: forms(["adībant", "abībant", "adībunt", "adeunt"]), answer: "adībant",
          whyNot: {
            "abībant": "That is “they were going away”.",
            "adībunt": "That is “they will approach”.",
            "adeunt": "That is “they are approaching”: now."
          },
          clues: [
            { say: "They want to see her.", eliminates: "abībant" },
            { say: "It is past.", eliminates: "adībunt" }
          ],
          why: "<i>Ad</i>, the stem <b>ī-</b>, the sign <b>-ba-</b> and <b>-nt</b>: <i>adībant</i>. One letter makes “to” or “away”." },
        { id: "c37-words-14", type: "choice", shuffle: true, prompt: LATIN("The place is suitable for us."),
          options: forms(["Locus nōbīs idōneus est", "Locus nōbīs grātus est", "Locus vōbīs idōneus est", "Locus noster idōneus est"]), answer: "Locus nōbīs idōneus est",
          whyNot: {
            "Locus nōbīs grātus est": "That is “the place is pleasing to us”.",
            "Locus vōbīs idōneus est": "<i>Vōbīs</i> is “for you (pl.)”.",
            "Locus noster idōneus est": "That is “our place is suitable”."
          },
          clues: [
            { say: "It fits; it need not please.", eliminates: "Locus nōbīs grātus est" },
            { say: "Nobody owns the place.", eliminates: "Locus noster idōneus est" }
          ],
          why: "“Suitable for us”: the adjective takes a dative, <i>nōbīs idōneus</i>." }
      ]
    },
    /* 13 ----------------------------------------------------------------- */
    {
      id: "c37-final", n: 13, title: "The Whole Trip", notebook: "c37-eo-indicative",
      blurb: "Go and come back: where, to where, how long and when.",
      briefing: [
        { mood: "wave", say: "Now the whole trip. Find the verb first, and look at what stands in front of it: <b>ab-</b>, <b>ad-</b>, <b>ex-</b>, <b>in-</b>, <b>ob-</b>, <b>per-</b> or <b>red-</b>." },
        { mood: "think", say: "Then the tense. <b>-bā-</b> and <b>-bi-</b> stand on the stem <b>ī-</b>, the perfect has a second <b>i</b>, the subjunctive has <b>ea-</b> or <b>īre-</b>." },
        { mood: "think", say: "Is it a place? A city, home and the country take no preposition. Ask: to where, from where, or at what place?" },
        { mood: "think", say: "Is it a time? The accusative tells how long, the ablative tells when, or within what time." },
        { mood: "point", point: "notebook", say: "If you are not sure, open the Notebook. It has seven charts for <i>eō</i> and its family, one for places, one for times, and one for <i>licet</i>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "it, ībat, ībit, iit; eat, īret" },
          { k: "acc", text: "Rōmam, domum, rūs: to where" },
          { k: "abl", text: "Rōmā, domō, rūre: from where" },
          { k: "loc", text: "Rōmae, domī, rūrī: at what place" },
          { k: "acc", text: "trēs diēs: how long; illō diē: when" }
        ]
      },
      questions: [
        { id: "c37-final-1", type: "choice", shuffle: true, gap: true, prompt: "“He asks when <u>they went</u> to Athens.”" + GAP_PROMPT,
          words: [v("Rogat", "rogō", "he asks"), QUANDO(), TO(n("Athēnās", "acc", "Athēnae")), P(T(sv("ierint", "eō", "they went")), ".")],
          translation: "He asks when <b>they went</b> to Athens.",
          options: forms(["ierint", "iērunt", "eant", "īssent"]), answer: "ierint",
          whyNot: {
            "iērunt": "That is the indicative. A question inside a sentence does not take it.",
            "eant": "That is “when they go”: now.",
            "īssent": "The pluperfect would follow “he asked”."
          },
          clues: [
            { say: "They are in Athens already.", eliminates: "eant" },
            { say: "It is an indirect question.", eliminates: "iērunt" }
          ],
          why: "After the present <i>rogat</i> what is past becomes a perfect subjunctive: <i>i-</i> and <b>-erint</b>." },
        { id: "c37-final-2", type: "sentence", shuffle: true, prompt: WHERE_PROMPT,
          words: [T(FROM(n("Rūre", "abl", "rūs", { g: "the country" }))), TO(n("Rōmam", "acc", "Rōma")), P(v("veniēbant", "veniō", "they were coming"), ".")],
          translation: "They were coming <b>from the country</b> to Rome.",
          options: places4(), answer: "leaves",
          whyNot: {
            stays: "“In the country” is <i>rūrī</i>, and these people are on the road.",
            goes: "“To the country” is <i>rūs</i>. <i>Rōmam</i> is where they were going.",
            owner: "“Of the country” is <i>rūris</i>."
          },
          clues: [
            { say: "The end of the road is Rome.", eliminates: "goes" },
            { say: "Nobody stays there.", eliminates: "stays" }
          ],
          why: "Two places and one road: the ablative <i>rūre</i> is where it begins, the accusative <i>Rōmam</i> where it ends." },
        { id: "c37-final-3", type: "sentence", shuffle: true, prompt: WHERE_PROMPT,
          words: [IN("In", "in"), AFTER(n("urbe", "abl", "urbs"), "in"), A(pr("duōs", "acc", "duo", "two"), "diēs"), T(LONG(n("diēs", "acc", "diēs", { g: "days" }))), P(v("manēbimus", "(re)maneō", "we will stay"), ".")],
          translation: "We will stay in the city <b>for two days</b>.",
          options: times4(), answer: "long",
          whyNot: {
            when: "“Within two days” is <i>duōbus diēbus</i>.",
            obj: "“Stay” has no object.",
            place: "The place is <i>in urbe</i>, and nobody goes there."
          },
          clues: [
            { say: "It does not tell a place.", eliminates: "place" },
            { say: "The ablative would end in <b>-ēbus</b>.", eliminates: "when" }
          ],
          why: "<i>Duōs diēs</i> is an accusative that measures the stay: “for two days”." },
        { id: "c37-final-4", type: "choice", shuffle: true, prompt: LATIN("You (sg.) may return within one hour."),
          options: forms(["Ūnā hōrā tibi redīre licet", "Ūnam hōram tibi manēre licet", "Ūnā hōrā mihi redīre licet", "Ūnā hōrā tibi redīre licēbat"]), answer: "Ūnā hōrā tibi redīre licet",
          whyNot: {
            "Ūnam hōram tibi manēre licet": "That is “you (sg.) may stay for one hour”.",
            "Ūnā hōrā mihi redīre licet": "<i>Mihi</i> is “to me”: “I may return”.",
            "Ūnā hōrā tibi redīre licēbat": "<i>Licēbat</i> is “it was permitted”."
          },
          clues: [
            { say: "It is permitted now.", eliminates: "Ūnā hōrā tibi redīre licēbat" },
            { say: "It is not about me.", eliminates: "Ūnā hōrā mihi redīre licet" }
          ],
          why: "Within what time? The ablative <i>ūnā hōrā</i>. Who may? The dative <i>tibi</i>. What? The infinitive <i>redīre</i>." },
        { id: "c37-final-5", type: "choice", shuffle: true, prompt: SAYS("Nocte Rōmā abiērunt"),
          options: meanings([["left", "They went away from Rome at night"], ["came", "They came to Rome at night"], ["remained", "They stayed in Rome at night"], ["soon", "They will leave Rome at night"]]), answer: "left",
          whyNot: {
            came: "“To Rome” is <i>Rōmam</i>, and “they came” is <i>vēnērunt</i>.",
            remained: "“In Rome” is <i>Rōmae</i>, and “they stayed” is <i>mānsērunt</i>.",
            soon: "“They will leave” is <i>abībunt</i>."
          },
          clues: [
            { say: "The verb has “away” in it.", eliminates: "remained" },
            { say: "<b>-ērunt</b> is no future.", eliminates: "soon" }
          ],
          why: "Two ablatives, two jobs: <i>nocte</i> tells when, <i>Rōmā</i> tells from where." },
        { id: "c37-final-6", type: "choice", shuffle: true, prompt: LATIN("He lives in the city; he loves the country."),
          options: forms(["In urbe vīvit; rūs amat", "Rūrī vīvit; urbem amat", "In urbe vīvit; rūs it", "In urbem it; rūs amat"]), answer: "In urbe vīvit; rūs amat",
          whyNot: {
            "Rūrī vīvit; urbem amat": "That is “he lives in the country; he loves the city”.",
            "In urbe vīvit; rūs it": "<i>Rūs it</i> is “he goes to the country”.",
            "In urbem it; rūs amat": "<i>In urbem it</i> is “he goes into the city”."
          },
          clues: [
            { say: "The city is where he lives.", eliminates: "Rūrī vīvit; urbem amat" },
            { say: "He goes nowhere.", eliminates: "In urbem it; rūs amat" }
          ],
          why: "<i>Urbs</i> is no name, so it keeps its <i>in</i>. And beside “love” the accusative <i>rūs</i> is a plain object." },
        { id: "c37-final-7", type: "choice", shuffle: true, prompt: LATIN("In summer we are accustomed to go to the country."),
          options: forms(["Aestāte rūs īre solēmus", "Aestāte rūrī esse solēmus", "Aestāte rūs īre nōbīs licet", "Nocte rūs īre solēmus"]), answer: "Aestāte rūs īre solēmus",
          whyNot: {
            "Aestāte rūrī esse solēmus": "That is “to be in the country”, not “to go”.",
            "Aestāte rūs īre nōbīs licet": "That is “in summer we may go to the country”.",
            "Nocte rūs īre solēmus": "<i>Nocte</i> is “at night”."
          },
          clues: [
            { say: "It is a time of the year.", eliminates: "Nocte rūs īre solēmus" },
            { say: "It is about going.", eliminates: "Aestāte rūrī esse solēmus" }
          ],
          why: "When? The ablative <i>aestāte</i>. To where? The accusative <i>rūs</i>. And <i>soleō</i> takes the infinitive." },
        { id: "c37-final-8", type: "choice", shuffle: true, gap: true, prompt: "“I saw them <u>going</u> home.”" + GAP_PROMPT,
          words: [pr("Eōs", "acc", "is", "them"), TO(n("domum", "acc", "domus", { g: "home" })), T(pc("euntēs", "acc", "eō", "going", "Eōs")), P(v("vīdī", "videō", "I saw"), ".")],
          translation: "I saw them <b>going</b> home.",
          options: forms(["euntēs", "euntem", "eunt", "itūrōs"]), answer: "euntēs",
          whyNot: {
            "euntem": "That is for one person: “him going”.",
            "eunt": "That is “they go”, a verb with a person. <i>Vīdī</i> is one already.",
            "itūrōs": "That is “about to go”: they had not left yet."
          },
          clues: [
            { say: "They were on their way.", eliminates: "itūrōs" },
            { say: "I saw more than one.", eliminates: "euntem" }
          ],
          why: "The participle agrees with <i>eōs</i>: accusative plural, stem <b>eunt-</b>, ending <b>-ēs</b>." },
        { id: "c37-final-9", type: "choice", shuffle: true, gap: true, prompt: "“If she <u>had gone</u>, I would have gone.”" + GAP_PROMPT,
          words: [SI(), P(T(sv("īsset", "eō", "had gone")), ","), P(sv("īssem", "eō", "I would have gone"), ".")],
          translation: "If she <b>had gone</b>, I would have gone.",
          options: forms(["īsset", "īret", "ierat", "it"]), answer: "īsset",
          whyNot: {
            "īret": "That is “if she were going”: now.",
            "ierat": "That is “she had gone”, a plain fact. She did not go.",
            "it": "That is “if she is going”: it may well be so."
          },
          clues: [
            { say: "She did not go.", eliminates: "it" },
            { say: "It is all over.", eliminates: "īret" }
          ],
          why: "Against the facts in the past: the pluperfect subjunctive in both halves. <i>Sī īsset, īssem</i>." },
        { id: "c37-final-10", type: "sentence", shuffle: true, prompt: WHERE_PROMPT,
          words: [FROM(n("Domō", "abl", "domus", { g: "home" })), A(pr("prīmā", "abl", "prīmus", "first"), "hōrā"), T(WHEN(n("hōrā", "abl", "hōra"))), P(v("exiērunt", "exeō", "they went out"), ".")],
          translation: "They went out from home <b>at the first hour</b>.",
          options: times4(), answer: "when",
          whyNot: {
            long: "“For an hour” would be the accusative, <i>hōram</i>.",
            obj: "“Go out” has no object.",
            place: "No place is named but their home, and they left it."
          },
          clues: [
            { say: "An hour is no place.", eliminates: "place" },
            { say: "It has no <b>-m</b>.", eliminates: "long" }
          ],
          why: "Both nouns are ablatives. <i>Domō</i> tells from where, <i>prīmā hōrā</i> tells when." },
        { id: "c37-final-11", type: "choice", shuffle: true, prompt: LATIN("Return home, my son!"),
          options: forms(["Redī domum, mī fīlī!", "Redī domō, mī fīlī!", "Redīte domum, fīliī meī!", "Redībis domum, mī fīlī"]), answer: "Redī domum, mī fīlī!",
          whyNot: {
            "Redī domō, mī fīlī!": "<i>Domō</i> is “from home”.",
            "Redīte domum, fīliī meī!": "That is said to more than one: “my sons”.",
            "Redībis domum, mī fīlī": "That is “you (sg.) will return home”: no order."
          },
          clues: [
            { say: "It is one son.", eliminates: "Redīte domum, fīliī meī!" },
            { say: "It is an order.", eliminates: "Redībis domum, mī fīlī" }
          ],
          why: "<i>Redī</i> is the order to one person, and <i>domum</i> tells to where, with no <i>ad</i>." },
        { id: "c37-final-12", type: "choice", shuffle: true, prompt: "Four accusatives. Which one tells how long?",
          options: forms(["ūnam hōram", "Athēnās", "rūs", "domum"]), answer: "ūnam hōram",
          whyNot: {
            "Athēnās": "It tells to where: “to Athens”.",
            "rūs": "It tells to where: “to the country”.",
            "domum": "It tells to where: “home”."
          },
          clues: [
            { say: "A city does not measure time.", eliminates: "Athēnās" },
            { say: "Neither does a house.", eliminates: "domum" }
          ],
          why: "The same case answers both: to where, with a place, and how long, with a time: <i>ūnam hōram</i>, “for one hour”." },
        { id: "c37-final-13", type: "sentence", shuffle: true, prompt: WHERE_PROMPT,
          words: [FROM(n("Rōmā", "abl", "Rōma")), T(TO(n("Carthāginem", "acc", "Carthāgō"))), P(v("nāvigāverant", "nāvigō", "they had sailed"), ".")],
          translation: "They had sailed from Rome <b>to Carthage</b>.",
          options: places4(), answer: "goes",
          whyNot: {
            stays: "“In Carthage” is <i>Carthāgine</i>.",
            leaves: "“From Carthage” is <i>Carthāgine</i> too. They set out from Rome.",
            owner: "“Of Carthage” is <i>Carthāginis</i>."
          },
          clues: [
            { say: "The trip began in Rome.", eliminates: "leaves" },
            { say: "The verb is one of motion.", eliminates: "stays" }
          ],
          why: "<b>-em</b> is an accusative: to where? From Rome, <i>Rōmā</i>, to Carthage, <i>Carthāginem</i>." },
        { id: "c37-final-14", type: "choice", shuffle: true, prompt: LATIN("Let us go home!"),
          options: forms(["Eāmus domum!", "Īmus domum", "Eāmus domō!", "Ībimus domum"]), answer: "Eāmus domum!",
          whyNot: {
            "Īmus domum": "That is “we are going home”: a fact.",
            "Eāmus domō!": "<i>Domō</i> is “from home”.",
            "Ībimus domum": "That is “we will go home”: a plan."
          },
          clues: [
            { say: "It is a wish, no plain fact.", eliminates: "Īmus domum" },
            { say: "Home is where the trip ends.", eliminates: "Eāmus domō!" }
          ],
          why: "“Let us” is the present subjunctive, <i>eāmus</i>; “home” is the bare accusative, <i>domum</i>. Well traveled!" }
      ]
    }
  ];

  /* ------------------------------------------------------------------ export */
  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["37"] = {
    chapter: 37,
    grade: 9,
    title: "Eō, “go”; where, when, how long",
    bookTitle: "Conjugation of Eō; Place and Time Constructions",
    jobs: JOBS,
    method: [
      { title: "Eō", text: "The stem is ī-, and e- before a, o and u: īs, īmus, but eō, eunt, eam. The perfect is iī." },
      { title: "Place", text: "A city takes no preposition: Rōmam “to”, Rōmā “from”, Rōmae “in”. Domus, rūs and humus take none either." },
      { title: "Time", text: "How long? An accusative: multās hōrās. When, or within what time? An ablative: ūnā hōrā." }
    ],
    wordList: {
      intro: "Every Latin word of chapter 37, and every older word that the sentences and questions of these case files use, with its full dictionary entry.",
      groups: [
        { title: "Chapter 37: nouns", items: [
          { la: "Athēnae, Athēnārum", note: "f.", en: "Athens" },
          { la: "domus, domūs (domī)", note: "f.", en: "home, house" },
          { la: "domī", en: "at home" },
          { la: "domum", en: "(to) home" },
          { la: "domō", en: "from home" },
          { la: "humus, humī", note: "f.", en: "ground, earth, soil" },
          { la: "humī", en: "on the ground" },
          { la: "iter, itineris", note: "n.", en: "road, route, journey" },
          { la: "rūs, rūris", note: "n.", en: "the country, countryside" },
          { la: "Syrācūsae, Syrācūsārum", note: "f.", en: "Syracuse" }
        ] },
        { title: "Chapter 37: describing words (adjectives)", items: [
          { la: "absēns, (gen.) absentis", en: "absent, away" },
          { la: "grātus, grāta, grātum", en: "pleasing, agreeable, grateful" },
          { la: "idōneus, idōnea, idōneum", en: "suitable, fit, appropriate" },
          { la: "immōtus, immōta, immōtum", en: "unmoved; unchanged; unrelenting" }
        ] },
        { title: "Chapter 37: other words", items: [
          { la: "forīs", en: "out of doors, outside" },
          { la: "licet tibi abīre", en: "you (sg.) may leave" }
        ] },
        { title: "Chapter 37: verbs (principal parts)", items: [
          { la: "eō, īre, iī, itum", en: "to go" },
          { la: "abeō, abīre, abiī, abitum", en: "to go away, to depart, to leave" },
          { la: "adeō, adīre, adiī, aditum", en: "to go to, to approach" },
          { la: "exeō, exīre, exiī, exitum", en: "to go out, to exit" },
          { la: "ineō, inīre, iniī, initum", en: "to go in, to enter; to enter into, to begin" },
          { la: "obeō, obīre, obiī, obitum", en: "to go up against, to meet; to die" },
          { la: "pereō, perīre, periī, peritum", en: "to pass away, to be destroyed, to perish" },
          { la: "redeō, redīre, rediī, reditum", en: "to go back, to return" },
          { la: "interficiō, interficere, interfēcī, interfectum", en: "to kill, to murder" },
          { la: "licet, licēre, licuit (impers., + dat., + infin.)", en: "to it is permitted, to one may" },
          { la: "peregrīnor, peregrīnārī, peregrīnātus sum", en: "to travel abroad, to wander" },
          { la: "requiēscō, requiēscere, requiēvī, requiētum", en: "to rest" },
          { la: "soleō, solēre, solitus sum", en: "to be accustomed" }
        ] },
        { title: "Older nouns (first declension)", items: [
          { la: "casa, casae", note: "f.", en: "house, cottage, hut" },
          { la: "fīlia, fīliae", note: "f.", en: "daughter" },
          { la: "Graecia, Graeciae", note: "f.", en: "Greece" },
          { la: "hōra, hōrae", note: "f.", en: "hour, time" },
          { la: "īnsula, īnsulae", note: "f.", en: "island" },
          { la: "nauta, nautae", note: "m.", en: "sailor" },
          { la: "poēta, poētae", note: "m.", en: "poet" },
          { la: "porta, portae", note: "f.", en: "gate, entrance, door" },
          { la: "puella, puellae", note: "f.", en: "girl" },
          { la: "rēgīna, rēgīnae", note: "f.", en: "queen" },
          { la: "Rōma, Rōmae", note: "f.", en: "Rome" },
          { la: "via, viae", note: "f.", en: "way, road, street" }
        ] },
        { title: "Older nouns (second declension)", items: [
          { la: "ager, agrī", note: "m.", en: "field, farm" },
          { la: "amīcus, amīcī (m.), and amīca, amīcae (f.)", en: "friend" },
          { la: "annus, annī", note: "m.", en: "year" },
          { la: "discipulus, discipulī (m.); discipula, discipulae (f.)", en: "learner, pupil, student" },
          { la: "dōnum, dōnī", note: "n.", en: "gift, present" },
          { la: "fīlius, fīliī", note: "m.", en: "son" },
          { la: "forum, forī", note: "n.", en: "marketplace, forum" },
          { la: "liber, librī", note: "m.", en: "book (not <i>līber</i>, “free”)" },
          { la: "locus, locī", note: "m.", en: "place; passage in literature" },
          { la: "lūdus, lūdī", note: "m.", en: "game, sport; school" },
          { la: "magister, magistrī (m.); magistra, magistrae (f.)", en: "teacher" },
          { la: "perīculum, perīculī", note: "n.", en: "danger, risk" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" },
          { la: "vir, virī", note: "m.", en: "man, hero" }
        ] },
        { title: "Older nouns (third declension)", items: [
          { la: "aestās, aestātis", note: "f.", en: "summer" },
          { la: "Carthāgō, Carthāginis", note: "f.", en: "Carthage" },
          { la: "Cicerō, Cicerōnis", note: "m.", en: "Cicero, the Roman writer" },
          { la: "cōnsul, cōnsulis", note: "m.", en: "consul" },
          { la: "dux, ducis", note: "m.", en: "leader, guide; commander, general" },
          { la: "frāter, frātris", note: "m.", en: "brother" },
          { la: "mare, maris", note: "n.", en: "sea" },
          { la: "māter, mātris", note: "f.", en: "mother" },
          { la: "mīles, mīlitis", note: "m.", en: "soldier" },
          { la: "mōns, montis", note: "m.", en: "mountain" },
          { la: "nāvis, nāvis", note: "f.", en: "ship, boat" },
          { la: "nox, noctis", note: "f.", en: "night" },
          { la: "pater, patris", note: "m.", en: "father" },
          { la: "rēx, rēgis", note: "m.", en: "king" },
          { la: "soror, sorōris", note: "f.", en: "sister" },
          { la: "tempus, temporis", note: "n.", en: "time; occasion, opportunity" },
          { la: "urbs, urbis", note: "f.", en: "city" }
        ] },
        { title: "Older nouns (fourth declension)", items: [
          { la: "frūctus, frūctūs", note: "m.", en: "fruit" }
        ] },
        { title: "Older nouns (fifth declension)", items: [
          { la: "diēs, diēī", note: "m.", en: "day" }
        ] },
        { title: "Older nouns (not declined)", items: [
          { la: "nihil", note: "n.", en: "nothing" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "decem", en: "ten (X)" },
          { la: "duo, duae, duo", en: "two (II)" },
          { la: "longus, longa, longum", en: "long" },
          { la: "magnus, magna, magnum", en: "large, great; important" },
          { la: "meus, mea, meum", en: "my" },
          { la: "multus, multa, multum", en: "much, many (<i>multa</i>: many things, much)" },
          { la: "noster, nostra, nostrum", en: "our, ours" },
          { la: "novus, nova, novum", en: "new; strange" },
          { la: "omnis, omne", en: "every, all" },
          { la: "paucī, paucae, pauca", en: "(usually pl.) few, a few" },
          { la: "prīmus, prīma, prīmum", en: "first, foremost, chief, principal" },
          { la: "quīnque", en: "five (V)" },
          { la: "sapiēns, (gen.) sapientis", en: "(as adj.) wise, judicious; (as noun) a wise man/woman, philosopher" },
          { la: "septem", en: "seven (VII)" },
          { la: "sōlus, sōla, sōlum", en: "alone, only; the only (<i>sōlīus</i>, <i>sōlī</i>)" },
          { la: "tōtus, tōta, tōtum", en: "whole, entire (<i>tōtīus</i>, <i>tōtī</i>)" },
          { la: "trēs, tria", en: "three (III)" },
          { la: "tuus, tua, tuum", en: "your (one person’s)" },
          { la: "ūnus, ūna, ūnum", en: "one (I)" }
        ] },
        { title: "Older pronouns", items: [
          { la: "ego, meī", en: "I (<i>mē</i>, me; more than one: <i>nōs</i>, we)" },
          { la: "ille, illa, illud", en: "that; the former; the famous; he, she, it, they (“of that”: <i>illīus</i>; “to that”: <i>illī</i>)" },
          { la: "is, ea, id", en: "this, that; he, she, it (“his, her, its”: <i>eius</i>; “their”: <i>eōrum</i>, <i>eārum</i>)" },
          { la: "iste, ista, istud", en: "that of yours, that; such (as you have, as you speak of); that despicable, that wretched (it goes like <i>ille</i>)" },
          { la: "quis, quid", en: "(after sī, nisi, nē, num) anyone, anything; someone, something" },
          { la: "tū, tuī", en: "you (more than one: <i>vōs</i>)" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "(re)maneō, (re)manēre, (re)mānsī, (re)mānsum", en: "to remain, to stay, to abide, to continue" },
          { la: "agō, agere, ēgī, āctum", en: "to drive, to lead, to do, to act; to pass, to spend (life or time)" },
          { la: "amō, amāre, amāvī, amātum", en: "to love, to like" },
          { la: "audeō, audēre, ausus sum", en: "to dare (its present, imperfect and future go like <i>moneō</i>)" },
          { la: "audiō, audīre, audīvī, audītum", en: "to hear, to listen to" },
          { la: "dēbeō, dēbēre, dēbuī, dēbitum", en: "to owe; ought, must, should" },
          { la: "dīcō, dīcere, dīxī, dictum", en: "to say, to tell, to speak; to name, to call" },
          { la: "discēdō, discēdere, discessī, discessum", en: "to go away, to depart" },
          { la: "dō, dare, dedī, datum", en: "to give, to offer" },
          { la: "doceō, docēre, docuī, doctum", en: "to teach" },
          { la: "dormiō, dormīre, dormīvī, dormītum", en: "to sleep" },
          { la: "dūcō, dūcere, dūxī, ductum", en: "to lead; to consider, to regard; to prolong" },
          { la: "faciō, facere, fēcī, factum", en: "to make, to do, to accomplish" },
          { la: "ferō, ferre, tulī, lātum", en: "to bear, to carry, to bring; to suffer, to endure, to tolerate; to say, to report" },
          { la: "fīō, fierī, factus sum", en: "to occur, to happen; to become; to be made, to be done" },
          { la: "fugiō, fugere, fūgī, fugitūrum", en: "to flee, to hurry away; to escape, to go into exile; to avoid, to shun" },
          { la: "habeō, habēre, habuī, habitum", en: "to have, to hold, to possess; to consider, to regard" },
          { la: "hortor, hortārī, hortātus sum", en: "to encourage, to urge" },
          { la: "imperō, imperāre, imperāvī, imperātum (+ dat.)", en: "to give orders, to command" },
          { la: "incipiō, incipere, incēpī, inceptum", en: "to begin" },
          { la: "intellegō, intellegere, intellēxī, intellēctum", en: "to understand" },
          { la: "inveniō, invenīre, invēnī, inventum", en: "to come upon, to find, to discover" },
          { la: "iuvō, iuvāre, iūvī, iūtum", en: "to help, to aid; to please" },
          { la: "laudō, laudāre, laudāvī, laudātum", en: "to praise" },
          { la: "legō, legere, lēgī, lēctum", en: "to pick out, to choose, to read" },
          { la: "mittō, mittere, mīsī, missum", en: "to send, to let go" },
          { la: "moneō, monēre, monuī, monitum", en: "to remind, to advise, to warn" },
          { la: "moveō, movēre, mōvī, mōtum", en: "to move, to arouse, to affect" },
          { la: "nāscor, nāscī, nātus sum", en: "to be born; to spring forth, to arise" },
          { la: "nāvigō, nāvigāre, nāvigāvī, nāvigātum", en: "to sail, to navigate" },
          { la: "nōlō, nōlle, nōluī", en: "not to wish, to be unwilling" },
          { la: "placeō, placēre, placuī, placitum (+ dat.)", en: "to be pleasing to, to please" },
          { la: "possum, posse, potuī", en: "to be able, can, could, to have power" },
          { la: "rogō, rogāre, rogāvī, rogātum", en: "to ask" },
          { la: "sapiō, sapere, sapīvī", en: "to have good taste; to have good sense, to be wise" },
          { la: "sciō, scīre, scīvī, scītum", en: "to know" },
          { la: "sedeō, sedēre, sēdī, sessum", en: "to sit" },
          { la: "spērō, spērāre, spērāvī, spērātum", en: "to hope for, to hope (that)" },
          { la: "stō, stāre, stetī, statum", en: "to stand, to stand still; to stand firm (first conjugation, but the third part is <i>stetī</i>)" },
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist" },
          { la: "surgō, surgere, surrēxī, surrēctum", en: "to get up, to arise" },
          { la: "veniō, venīre, vēnī, ventum", en: "to come, to arrive" },
          { la: "videō, vidēre, vīdī, vīsum", en: "to see; to observe, to understand" },
          { la: "vīvō, vīvere, vīxī, vīctum", en: "to live" },
          { la: "volō, velle, voluī", en: "to wish, to want, to be willing, to will" }
        ] },
        { title: "Older little words", items: [
          { la: "ā / ab (+abl.)", en: "from, away from; by (<i>ab</i> before a vowel or h)" },
          { la: "ad", note: "preposition (takes the accusative)", en: "to, up to, near to" },
          { la: "ante (+acc.)", en: "before, in front of (a preposition: it takes the accusative)" },
          { la: "ante (adv.)", en: "before, previously" },
          { la: "bene", en: "well, satisfactorily, quite" },
          { la: "crās", en: "tomorrow" },
          { la: "cum", en: "(conj.+ subj.) when, since, although; (conj.+ indic.) when" },
          { la: "cūr", en: "why" },
          { la: "et", en: "and; even" },
          { la: "ex (or) ē", note: "preposition (takes the ablative)", en: "out of, from, from within; by reason of, on account of" },
          { la: "hīc", en: "here" },
          { la: "hodiē", en: "today" },
          { la: "ibi", en: "there" },
          { la: "in", note: "preposition (+ abl.)", en: "in, on" },
          { la: "in", note: "preposition (+ acc.)", en: "into, toward; against" },
          { la: "nē", en: "not, in order that... not, that... not, in order not to" },
          { la: "nōn", en: "not" },
          { la: "post (+acc.)", en: "after, behind" },
          { la: "quandō", en: "when" },
          { la: "saepe", en: "often" },
          { la: "satis", note: "n.", en: "enough, sufficient, sufficiently" },
          { la: "sī", en: "if" },
          { la: "ubi", en: "where, when" },
          { la: "ut (+ subj.)", en: "in order that, so that, that, in order to, so as to, to" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
