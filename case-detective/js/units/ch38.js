/*
 * Case Detective: chapter 38 of Wheelock's Latin (7th edition), the eleventh chapter of 9th grade (Latin III).  (2.41)
 * The relative clause of characteristic; the dative of reference; the supine.
 *
 * Thirteen case files, fourteen questions each:
 *     c38-kind       1  nēmō est quī hoc sciat: a relative clause that tells the kind, with a subjunctive
 *     c38-some       2  the words that open it: sunt quī, est quī, quis est quī, nihil est quod, sōlus est quī
 *     c38-fact       3  a fact or a kind: the indicative beside the subjunctive
 *     c38-then       4  nēmō erat quī scīret; the perfect and the pluperfect subjunctive in the clause
 *     c38-clause     5  the clause beside those of chapters 28 to 36: purpose, result, indirect question
 *     c38-eyes       6  the dative of reference: mihi, "in my eyes"
 *     c38-datives    7  that dative beside the older ones: receiver, adjective, special verb, compound, agent
 *     c38-supine     8  vēnērunt pācem petītum: the supine in -um after a verb of going
 *     c38-dictu      9  mīrābile dictū: the supine in -ū beside an adjective
 *     c38-forms     10  the supine beside the participle, the infinitive and the clause with ut
 *     c38-acts      11  the six new verbs
 *     c38-words     12  the new nouns and describing words, etsī, ergā, libenter
 *     c38-final     13  everything together
 *
 * By the book: the clause of characteristic stands after a word that is general, asked or denied (nēmō est quī, sunt quī,
 * quis est quī, nihil est quod, sōlus est quī); it tells what kind of person or thing is meant and has a subjunctive, its
 * tense by the sequence of tenses. A relative clause with an indicative states a fact about someone known. English says both
 * the same way ("who knows"), or marks the kind with "would". The dative of reference names the person in whose eyes, or for
 * whom, the sentence is so. The supine is a noun of the fourth declension on the fourth principal part, with two cases: -um
 * after a verb of going tells a purpose and can have an object; -ū beside an adjective says in what respect.
 *
 * Never here: a relative clause of purpose (mīsit quī rogārent), quīn, a dative of possession (est mihi liber); maior nātū; the
 * supine of iūvō or of a verb without a fourth part; the future passive infinitive with īrī; ad with a gerundive (chapter
 * 39); fear with nē or ut after metuō (chapter 40); a locative.
 *
 * The cards: the forms of one verb (Latin); the kind of clause (RELC); why a word is a dative (DATW, with wref); the kind of
 * form (FORMK). Tags: "supine", "for whom it is so", and those of the older chapters.
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* lemma (the headword of the vocabulary file) -> a short meaning; it never gives the job away. The older words
     say what the units of chapters 9 to 27 say. */
  var LEX = {
    "arbor": "tree", "dignitās": "merit, prestige, dignity", "dolor": "pain, grief", "odium": "hatred", "opus": "a work, task; deed",
    "ōrātiō": "speech", "pēs": "lower leg, foot", "sator": "sower, planter; father, founder", "fīrmus": "firm, strong, reliable",
    "īnfīrmus": "not strong, weak", "mīrābilis": "amazing, wondrous", "prīstinus": "ancient; former, previous",
    "sublīmis": "elevated, lofty; heroic",
    "nūllus": "no",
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
  /** (2.41) the supine in -um or -ū: its English is “to …” */
  function SUPI(form, lemma, gloss) { return v(form, lemma, gloss, { tag: "supine" }); }
  /** (2.41) the dative of reference: the person in whose eyes, or for whom, the sentence is so */
  function REF(word) { word.tag = "for whom it is so"; return word; }
  function ETSI(form) { return x(form || "etsī", "etsī", "even if, although"); }
  function ERGA(form) { return x(form || "ergā", "ergā", "toward"); }
  function LIBENTER(form) { return x(form || "libenter", "libenter", "willingly, gladly"); }
  /* (2.41) what a clause with quī, ut or a question word is */
  var RELC = {
    chr: { label: "Characteristic", sub: "the kind of person or thing" },
    fact: { label: "A plain fact", sub: "with an indicative" },
    purp: { label: "Purpose clause", sub: "does it to, so that" },
    res: { label: "Result clause", sub: "so … that" },
    iq: { label: "Indirect question", sub: "asks who, what, why" },
    jnc: { label: "Jussive noun clause", sub: "asks, tells, begs … to" }
  };
  function clauses(keys) { return pick(RELC, keys); }
  /* (2.41) what a form in -um or -re is */
  var FORMK = {
    sup: { label: "Supine", sub: "in -um or -ū, “to …”" },
    ptc: { label: "Participle", sub: "it describes a noun" },
    inf: { label: "Infinitive", sub: "to …, after can or wants" },
    fin: { label: "Subjunctive", sub: "it has a person" }
  };
  function formkinds() { return pick(FORMK, ["sup", "ptc", "inf", "fin"]); }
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
    wdoe: { label: "It is the doer", sub: "must be done by" },
    wref: { label: "It is so for them", sub: "in my eyes, to my mind" }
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

  /* (2.41) chapter 38's prompts */
  var FORMK_PROMPT = "What kind of form is highlighted?";
  /** a plain form put into the clause of characteristic */
  function INKIND(form, lead) { return "<i>" + form + "</i>: which form stands after <i>" + (lead || "nēmō est quī") + "</i>?"; }
  /** what a line comes to, thought through */
  function FOLLOWS(la) { return "<i>" + la + ".</i> What is true, then?"; }
  /** the supine made from an entry: after a verb of going, or beside facile */
  function SUPUM(entry) { return "<i>" + entry + "</i>: its supine after <i>veniō</i>?"; }
  function SUPU(entry) { return "<i>" + entry + "</i>: its supine beside <i>facile</i>?"; }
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
      id: "c38-kind", n: 1, title: "There Is No One Who …", notebook: "c38-characteristic",
      blurb: "Nēmō est quī sciat: a clause that tells what kind of person.",
      briefing: [
        { mood: "wave", say: "“There is no one who knows this.” No known person is meant. The words after “who” only tell what kind of person is not to be found." },
        { mood: "think", say: "Latin marks that with a subjunctive: <i>Nēmō est quī hoc sciat.</i> The book calls it a relative clause of characteristic: it tells a kind." },
        { mood: "think", say: "English says “who knows” for a fact and for a kind. Latin shows which: <i>quī scit</i> is a fact, <i>quī sciat</i> tells the kind." },
        { mood: "point", point: "notebook", say: "The pronoun works as ever: <i>quī</i> is the subject of its clause, <i>quem</i> the object. The Notebook sets fact and kind side by side." },
        { mood: "search", say: "So read the words before <i>quī</i> first. After <i>nēmō est</i>, “there is no one”, wait for a subjunctive." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "nēmō est quī sciat: no one who knows" },
          { k: "verb", text: "quī scit: a fact; quī sciat: the kind" },
          { k: "nom", text: "quī: who, the subject of its clause" },
          { k: "acc", text: "quem: whom, the object of its clause" },
          { k: "dat", text: "cui crēdam: whom I trust" }
        ]
      },
      questions: [
        { id: "c38-kind-1", type: "choice", shuffle: true, gap: true, prompt: "“There is no one who <u>knows</u>.”" + GAP_PROMPT,
          words: [n("Nēmō", "nom", "nēmō"), v("est", "sum", "there is"), REL("quī", "nom", "who", "Nēmō"), P(T(sv("sciat", "sciō", "knows")), ".")],
          translation: "There is no one who <b>knows</b>.",
          options: forms(["sciat", "scit", "scīre", "sciant"]), answer: "sciat",
          whyNot: {
            "scit": "<i>Quī scit</i> is a fact about someone who is there. Here no such person is found.",
            "scīre": "That is “to know”. A clause with <i>quī</i> needs a verb with a person.",
            "sciant": "The mood is right, but <b>-nt</b> is “they”. <i>Nēmō</i> is one."
          },
          clues: [
            { say: "<i>Quī</i> points back to one person.", eliminates: "sciant" },
            { say: "No one is there who does it: it is no fact.", eliminates: "scit" }
          ],
          why: "After <i>nēmō est quī</i> the clause tells what kind of person is missing, so its verb is a subjunctive: <i>sciat</i>." },
        { id: "c38-kind-2", type: "sentence", shuffle: true, prompt: MOOD_PROMPT,
          words: [n("Nēmō", "nom", "nēmō"), v("est", "sum", "there is"), REL("quī", "nom", "who", "Nēmō"), n("omnia", "acc", "omnis", { g: "everything" }), P(T(vq("videat", "videō", "see", "subjunctive")), ".")],
          translation: "There is no one who <b>sees</b> everything.",
          options: moods(), answer: "subj",
          whyNot: {
            ind: "The indicative is <i>videt</i>, for a fact: “who sees”. Look at the <b>-a-</b>.",
            imp: "The order is <i>vidē!</i> or <i>vidēte!</i> A clause with <i>quī</i> never gives one.",
            inf: "The infinitive is <i>vidēre</i>, “to see”. It has no person."
          },
          clues: [
            { say: "The verb has a person: <b>-t</b>.", eliminates: "inf" },
            { say: "Nobody is told to do it.", eliminates: "imp" }
          ],
          why: "<i>Videō</i> has <b>-ea-</b> in the present subjunctive: <i>videat</i>. The clause tells the kind of person who is not there." },
        { id: "c38-kind-3", type: "choice", shuffle: true, prompt: SAYS("Nēmō est quī mē audiat"),
          options: meanings([["none", "There is no one who hears me"], ["mine", "There is no one whom I hear"], ["some", "There is someone who hears me"], ["past", "There was no one who heard me"]]), answer: "none",
          whyNot: {
            mine: "“Whom I hear” is <i>quem audiam</i>. Here <i>quī</i> hears, and <i>mē</i> is the object.",
            some: "“There is someone” leaves out <i>nēmō</i>, “no one”.",
            past: "“There was” is <i>erat</i>. <i>Est</i> and <i>audiat</i> are presents."
          },
          clues: [
            { say: "<i>Est</i> tells of now.", eliminates: "past" },
            { say: "<i>Mē</i> is an object. Who hears whom?", eliminates: "mine" }
          ],
          why: "<i>Quī</i> is the subject and <i>mē</i> the object: “who hears me”. The subjunctive tells the kind; English says plain “hears”." },
        { id: "c38-kind-4", type: "choice", shuffle: true, gap: true, prompt: "“There is no one <u>whom</u> I fear.”" + WORD_PROMPT,
          words: [n("Nēmō", "nom", "nēmō"), v("est", "sum", "there is"), T(REL("quem", "acc", "whom", "Nēmō")), P(sv("timeam", "timeō", "I fear"), ".")],
          translation: "There is no one <b>whom</b> I fear.",
          options: forms(["quem", "quī", "quod", "cuius"]), answer: "quem",
          whyNot: {
            "quī": "Then that person would be the one who fears. The subject here is “I”.",
            "quod": "<i>Quod</i> points back to a thing. <i>Nēmō</i> is a person.",
            "cuius": "<i>Cuius</i> is “whose”. I fear the person, not something of theirs."
          },
          clues: [
            { say: "We speak of a person.", eliminates: "quod" },
            { say: "<i>Timeam</i> has its own subject: “I”.", eliminates: "quī" }
          ],
          why: "I am the subject, <i>timeam</i>, and the one I fear is the object. So the pronoun is an accusative: <i>quem</i>." },
        { id: "c38-kind-5", type: "choice", shuffle: true, prompt: LATIN("There is no one who reads this."),
          options: forms(["Nēmō est quī hoc legat", "Nēmō est quī hoc legit", "Nēmō est quem hic legat", "Nēmō est quī haec lēgit"]), answer: "Nēmō est quī hoc legat",
          whyNot: {
            "Nēmō est quī hoc legit": "The words are right, but <i>legit</i> is an indicative, for a fact.",
            "Nēmō est quem hic legat": "That is “whom this man reads”. “Who” must be the subject.",
            "Nēmō est quī haec lēgit": "<i>Lēgit</i> with a long <b>ē</b> is a perfect, “has read”, and a fact too."
          },
          clues: [
            { say: "“Who” is the subject of the clause.", eliminates: "Nēmō est quem hic legat" },
            { say: "The reading is told as now, not as done.", eliminates: "Nēmō est quī haec lēgit" }
          ],
          why: "<i>Nēmō est quī</i> wants a subjunctive. <i>Legō</i> is of the third conjugation, so it has an <b>-a-</b>: <i>legat</i>." },
        { id: "c38-kind-6", type: "choice", shuffle: true, prompt: "What does a clause with <i>quī</i> and a subjunctive tell after <i>nēmō est</i>?",
          options: meanings([["sort", "What kind of person is meant"], ["aim", "What someone wants to do"], ["cause", "Why something happens"], ["hour", "When something happens"]]), answer: "sort",
          whyNot: {
            aim: "An aim is told with <i>ut</i> or <i>nē</i>: “so that”.",
            cause: "A reason is told with <i>quod</i>, “because”, or with <i>cum</i>, “since”.",
            hour: "A time is told with <i>ubi</i> or <i>cum</i>, “when”."
          },
          clues: [
            { say: "“Who” asks for no time.", eliminates: "hour" },
            { say: "No “because” stands there.", eliminates: "cause" }
          ],
          why: "It describes: “no one of the kind that …”. So the book calls it a clause of characteristic, a clause that tells a kind." },
        { id: "c38-kind-7", type: "choice", shuffle: true, prompt: INKIND("laudat"),
          options: forms(["laudet", "laudat", "laudent", "laudētur"]), answer: "laudet",
          whyNot: {
            "laudat": "That is the form for a fact. It stays only when a known person praises.",
            "laudent": "That is “they praise”. <i>Laudat</i> is one person.",
            "laudētur": "That is passive, “is praised”. <i>Laudat</i> is active."
          },
          clues: [
            { say: "One person praises, before and after.", eliminates: "laudent" },
            { say: "The person praises and is not praised.", eliminates: "laudētur" }
          ],
          why: "In the first conjugation the <b>-a-</b> gives way to an <b>-e-</b>: <i>laudat</i> is a fact, <i>quī laudet</i> tells the kind." },
        { id: "c38-kind-8", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Nēmō", "nom", "nēmō"), v("est", "sum", "there is"), T(REL("quī", "nom", "who, which, that", "Nēmō")), pr("tē", "acc", "tū", "you (sg.)"), P(sv("vincat", "vincō", "conquers"), ".")],
          translation: "There is no one <b>who</b> conquers you (sg.).",
          options: cases(["nom", "acc", "dat", "abl"]), answer: "nom",
          whyNot: {
            acc: "The accusative is <i>quem</i>, “whom”. The object here is <i>tē</i>.",
            dat: "The dative is <i>cui</i>, “to whom”.",
            abl: "The ablative is <i>quō</i>. It mostly stands after a preposition."
          },
          clues: [
            { say: "The object has its own word: <i>tē</i>.", eliminates: "acc" },
            { say: "Nothing is given to anyone.", eliminates: "dat" }
          ],
          why: "Who conquers? <i>Quī</i>, “who”: it is the subject of <i>vincat</i>. A pronoun takes its case from its own clause." },
        { id: "c38-kind-9", type: "choice", shuffle: true, prompt: FOLLOWS("Nēmō est quī tē nōn amet"),
          options: meanings([["all", "Everyone loves you (sg.)"], ["zero", "No one loves you (sg.)"], ["few", "Only a few love you (sg.)"], ["back", "You (sg.) love no one"]]), answer: "all",
          whyNot: {
            zero: "That is <i>Nēmō tē amat</i>. Here a second “not” stands in the clause: <i>nōn amet</i>.",
            few: "Then there would be some who do not. The line says there is no one like that.",
            back: "<i>Tē</i> is the object: you (sg.) are the one who is loved."
          },
          clues: [
            { say: "Two words say “no”: <i>nēmō</i> and <i>nōn</i>.", eliminates: "zero" },
            { say: "<i>Tē</i> is an accusative.", eliminates: "back" }
          ],
          why: "“There is no one who does not love you (sg.)”: two times “no” makes a strong “yes”. So all of them do." },
        { id: "c38-kind-10", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Nēmō", "nom", "nēmō"), v("est", "sum", "there is"), T(RELD("cui", "who, which, that", "Nēmō")), P(sv("crēdam", "crēdō", "I trust"), ".")],
          translation: "There is no one <b>whom</b> I trust.",
          options: cases(["nom", "gen", "dat", "acc"]), answer: "dat",
          whyNot: {
            nom: "The nominative is <i>quī</i>. The subject here is “I”: <i>crēdam</i>.",
            gen: "The genitive is <i>cuius</i>, “whose”.",
            acc: "English says “whom”, but the accusative would be <i>quem</i>. Think of the verb."
          },
          clues: [
            { say: "The subject is “I”.", eliminates: "nom" },
            { say: "It does not say “whose”.", eliminates: "gen" }
          ],
          why: "<i>Crēdō</i> takes a dative, in this clause too: <i>cui crēdam</i>, word for word “to whom I give trust”." },
        { id: "c38-kind-11", type: "choice", shuffle: true, prompt: "Which of these goes on with a subjunctive that tells a kind?",
          options: forms(["Nēmō est quī", "Hic puer, quī", "Pater meus, quī", "Rēx noster, quī"]), answer: "Nēmō est quī",
          whyNot: {
            "Hic puer, quī": "“This boy” is known. What he does is a fact: indicative.",
            "Pater meus, quī": "“My father” is one known person. A clause about him tells a fact.",
            "Rēx noster, quī": "“Our king” is known to all. A fact about him has an indicative."
          },
          clues: [
            { say: "<i>Hic</i> points at someone.", eliminates: "Hic puer, quī" },
            { say: "<i>Meus</i> says whose he is.", eliminates: "Pater meus, quī" }
          ],
          why: "“There is no one who …” names nobody. The clause can only tell the kind, and Latin says that with a subjunctive." },
        { id: "c38-kind-12", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Nēmō", "nom", "nēmō"), v("est", "sum", "there is"), REL("quī", "nom", "who", "Nēmō"), pr("id", "acc", "is", "it"), P(T(vq("dīcat", "dīcō", "say", "subjunctive")), ".")],
          translation: "There is no one who <b>says</b> it.",
          options: meanings([["now", "says"], ["later", "will say"], ["done", "has said"], ["heard", "is said"]]), answer: "now",
          whyNot: {
            later: "“Will say” is <i>dīcet</i>, with an <b>-e-</b>. This one has an <b>-a-</b>.",
            done: "“Has said” is built on <i>dīx-</i>: <i>dīxit</i>.",
            heard: "That is passive: <i>dīcitur</i>, or here <i>dīcātur</i>. The ending is <b>-t</b>."
          },
          clues: [
            { say: "A passive would end in <b>-tur</b>.", eliminates: "heard" },
            { say: "The stem is <i>dīc-</i>, not <i>dīx-</i>.", eliminates: "done" }
          ],
          why: "<i>Dīcat</i> is a present subjunctive. In a clause that tells a kind English says it like a plain present: “who says it”." },
        { id: "c38-kind-13", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Nēmō", "nom", "nēmō"), v("est", "sum", "there is"), REL("quī", "nom", "who", "Nēmō"), AB("ab"), AFTER(n("omnibus", "abl", "omnis", { g: "all" }), "ab"), P(T(vq("laudētur", "laudō", "praise", "passive subjunctive")), ".")],
          translation: "There is no one who <b>is praised</b> by all.",
          options: meanings([["ispraised", "is praised"], ["praises", "praises"], ["waspraised", "was praised"], ["topraise", "to praise"]]), answer: "ispraised",
          whyNot: {
            praises: "“Praises” is active: <i>laudet</i>. Here the ending is <b>-tur</b>.",
            waspraised: "“Was praised” would be <i>laudātus est</i> or <i>laudārētur</i>.",
            topraise: "“To praise” is <i>laudāre</i>. It has no person."
          },
          clues: [
            { say: "<i>Ab omnibus</i> names the ones who do it.", eliminates: "praises" },
            { say: "<i>Est</i> tells of now.", eliminates: "waspraised" }
          ],
          why: "<b>-tur</b> is the passive, and the <b>-ē-</b> the sign of the subjunctive: “of the kind that is praised by all”." },
        { id: "c38-kind-14", type: "choice", shuffle: true, prompt: LATIN("There is no one who helps us."),
          options: forms(["Nēmō est quī nōs iuvet", "Nēmō est quī nōs iuvat", "Nēmō est quem iuvēmus", "Nēmō nōs iuvat quī est"]), answer: "Nēmō est quī nōs iuvet",
          whyNot: {
            "Nēmō est quī nōs iuvat": "<i>Iuvat</i> is an indicative, a fact. But no one does it.",
            "Nēmō est quem iuvēmus": "That is “whom we help”. Here “us” is the object.",
            "Nēmō nōs iuvat quī est": "That is “no one helps us who is there”. The clause has the wrong verb."
          },
          clues: [
            { say: "Who helps whom? We only get the help.", eliminates: "Nēmō est quem iuvēmus" },
            { say: "“Helps” belongs after “who”.", eliminates: "Nēmō nōs iuvat quī est" }
          ],
          why: "“There is no one”, <i>nēmō est</i>, and then the kind: <i>quī nōs iuvet</i>, “who helps us”, with a subjunctive." }
      ]
    },
    /* 2 ------------------------------------------------------------------ */
    {
      id: "c38-some", n: 2, title: "There Are Some Who …", notebook: "c38-characteristic",
      blurb: "Sunt quī, quis est quī, nihil est quod: words that open it.",
      briefing: [
        { mood: "wave", say: "<i>Nēmō est</i> is not alone. Other words name no known person or thing, and after them the clause tells a kind too." },
        { mood: "think", say: "<i>Sunt quī …</i> is “there are some who …”, <i>est quī …</i> “there is someone who …”. Latin needs no word for “some”." },
        { mood: "think", say: "A question can do it: <i>Quis est quī …?</i>, “Who is there who …?” Often it waits for no answer but “no one”." },
        { mood: "think", say: "For things it is <i>quod</i>: <i>Nihil est quod …</i>, “there is nothing that …”. And <i>sōlus est quī …</i> is “he is the only one who …”." },
        { mood: "point", point: "notebook", say: "After every one of them stands a subjunctive. The Notebook has the list below its chart." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "sunt quī: there are some who" },
          { k: "verb", text: "est quī: there is someone who" },
          { k: "verb", text: "quis est quī …?: who is there who …?" },
          { k: "verb", text: "nihil est quod: there is nothing that" },
          { k: "verb", text: "sōlus est quī: he is the only one who" }
        ]
      },
      questions: [
        { id: "c38-some-1", type: "choice", shuffle: true, gap: true, prompt: "“There are some who <u>deny</u> this.”" + GAP_PROMPT,
          words: [v("Sunt", "sum", "there are"), pr("quī", "nom", "quī", "some who"), pr("hoc", "acc", "hic", "this"), P(T(sv("negent", "negō", "deny")), ".")],
          translation: "There are some who <b>deny</b> this.",
          options: forms(["negent", "negant", "neget", "negāre"]), answer: "negent",
          whyNot: {
            "negant": "<i>Negant</i> alone is a fact, “they deny”. After <i>sunt quī</i> the clause tells a kind.",
            "neget": "The mood is right, but that is one person. <i>Sunt</i> is “there are”.",
            "negāre": "“To deny” has no person. After <i>quī</i> Latin wants a verb with one."
          },
          clues: [
            { say: "<i>Sunt</i> tells how many: more than one.", eliminates: "neget" },
            { say: "It says what kind of people they are.", eliminates: "negant" }
          ],
          why: "<i>Sunt quī</i> names nobody: “there are some of the kind that …”. So <i>negant</i> becomes <i>negent</i>, a subjunctive." },
        { id: "c38-some-2", type: "choice", shuffle: true, gap: true, prompt: "“There is nothing <u>that</u> I fear.”" + WORD_PROMPT,
          words: [n("Nihil", "nom", "nihil"), v("est", "sum", "there is"), T(REL("quod", "acc", "that", "Nihil")), P(sv("timeam", "timeō", "I fear"), ".")],
          translation: "There is nothing <b>that</b> I fear.",
          options: forms(["quod", "quem", "quī", "quae"]), answer: "quod",
          whyNot: {
            "quem": "<i>Quem</i> points back to a man or a boy. “Nothing” is a thing.",
            "quī": "<i>Quī</i> is “who”, a person who does something. Here “I” do the fearing.",
            "quae": "That is “things that”, more than one, or a woman. <i>Nihil</i> is one thing."
          },
          clues: [
            { say: "It points back to a thing, not to a person.", eliminates: "quem" },
            { say: "The subject of <i>timeam</i> is “I”.", eliminates: "quī" }
          ],
          why: "<i>Nihil</i> is neuter, so its pronoun is <i>quod</i>. The clause tells the kind, with a subjunctive: <i>timeam</i>." },
        { id: "c38-some-3", type: "choice", shuffle: true, prompt: SAYS("Est quī mē quaerat"),
          options: meanings([["someone", "There is someone who seeks me"], ["noone", "There is no one who seeks me"], ["iseek", "There is someone whom I seek"], ["severals", "There are some who seek me"]]), answer: "someone",
          whyNot: {
            noone: "“No one” would need <i>nēmō</i>.",
            iseek: "“Whom I seek” is <i>quem quaeram</i>. Here <i>mē</i> is the one who is sought.",
            severals: "“There are” is <i>sunt</i>, and then the verb is <i>quaerant</i>."
          },
          clues: [
            { say: "<i>Est</i> and <b>-at</b>: how many people?", eliminates: "severals" },
            { say: "<i>Mē</i> is an object.", eliminates: "iseek" }
          ],
          why: "<i>Est</i> can stand first for “there is”. Then <i>est quī</i> is “there is someone who”, and Latin leaves the “someone” out." },
        { id: "c38-some-4", type: "choice", shuffle: true, gap: true, prompt: "“She is the only one who <u>helps</u>.”" + GAP_PROMPT,
          words: [pr("Sōla", "nom", "sōlus", "the only one"), v("est", "sum", "she is"), REL("quae", "nom", "who", "Sōla"), P(T(sv("iuvet", "iuvō", "helps")), ".")],
          translation: "She is the only one who <b>helps</b>.",
          options: forms(["iuvet", "iuvat", "iuvent", "iuvētur"]), answer: "iuvet",
          whyNot: {
            "iuvat": "That is the plain fact, “she helps”. After <i>sōla est quae</i> stands a subjunctive.",
            "iuvent": "That is “they help”. The line speaks of one person.",
            "iuvētur": "That is passive: “who is helped”. She gives the help."
          },
          clues: [
            { say: "She is one, and no other is like her.", eliminates: "iuvent" },
            { say: "She gives the help and does not get it.", eliminates: "iuvētur" }
          ],
          why: "“The only one of the kind that helps”: after <i>sōlus</i> or <i>sōla est</i> the clause tells a kind, so <i>iuvet</i>." },
        { id: "c38-some-5", type: "choice", shuffle: true, prompt: "<i>Quis est quī omnia sciat?</i> Which answer does it wait for?",
          options: meanings([["nobody", "No one"], ["allofus", "All of us"], ["there", "Over there"], ["yester", "Yesterday"]]), answer: "nobody",
          whyNot: {
            allofus: "Does everyone know everything? The one who asks does not think so.",
            there: "“Over there” answers <i>ubi</i>, “where”.",
            yester: "“Yesterday” answers <i>quandō</i>, “when”."
          },
          clues: [
            { say: "<i>Quis</i> asks for a person.", eliminates: "there" },
            { say: "It asks for no time.", eliminates: "yester" }
          ],
          why: "“Who is there who knows everything?” A question like that means: <i>Nēmō est quī omnia sciat.</i> It has the same subjunctive." },
        { id: "c38-some-6", type: "choice", shuffle: true, prompt: "“There is no book that pleases me.” Which word is “that” here?",
          options: forms(["quī", "quem", "quae", "quod"]), answer: "quī",
          whyNot: {
            "quem": "That is an object. But the book does something here: it pleases me.",
            "quae": "<i>Quae</i> is feminine, or a plural. <i>Liber</i> is neither.",
            "quod": "English says “that” of a thing. But in Latin a book is masculine, not neuter."
          },
          clues: [
            { say: "What pleases me? The book: it is the subject.", eliminates: "quem" },
            { say: "“Book” is <i>liber</i>: of which gender?", eliminates: "quod" }
          ],
          why: "<i>Nūllus est liber quī mihi placeat</i>: “no book of the kind that …”. <i>Quī</i> is masculine because <i>liber</i> is." },
        { id: "c38-some-7", type: "choice", shuffle: true, gap: true, prompt: "“<u>There are some</u> who fear pain.”" + WORD_PROMPT,
          words: [T(v("Sunt", "sum", "there are")), pr("quī", "nom", "quī", "some who"), n("dolōrem", "acc", "dolor", { g: "pain" }), P(sv("metuant", "metuō", "fear"), ".")],
          translation: "<b>There are some</b> who fear pain.",
          options: forms(["Sunt", "Est", "Sumus", "Esse"]), answer: "Sunt",
          whyNot: {
            "Est": "<i>Est quī</i> is “there is someone who”. Then the verb would be <i>metuat</i>.",
            "Sumus": "That is “we are”. The line speaks of others.",
            "Esse": "“To be” cannot open a sentence like this. It names no person."
          },
          clues: [
            { say: "The verb of the clause ends in <b>-nt</b>.", eliminates: "Est" },
            { say: "It does not speak of us.", eliminates: "Sumus" }
          ],
          why: "<i>Sunt</i>, “there are”, and <i>quī</i>, “who”: the “some” is not said. <i>Metuant</i> agrees with it, a plural." },
        { id: "c38-some-8", type: "choice", shuffle: true, prompt: LATIN("Who is there who does not err?"),
          options: forms(["Quis est quī nōn erret?", "Quis est quī nōn errat?", "Quid est quod nōn erret?", "Nēmō est quī nōn erret"]), answer: "Quis est quī nōn erret?",
          whyNot: {
            "Quis est quī nōn errat?": "<i>Errat</i> tells a fact. But the one who asks has nobody in mind.",
            "Quid est quod nōn erret?": "<i>Quid</i> is “what”. We ask for a person.",
            "Nēmō est quī nōn erret": "That is the answer: “There is no one who does not err”."
          },
          clues: [
            { say: "It is still a question.", eliminates: "Nēmō est quī nōn erret" },
            { say: "It asks “who”, not “what”.", eliminates: "Quid est quod nōn erret?" }
          ],
          why: "<i>Quis est quī</i> asks for a kind of person, so <i>errat</i> becomes <i>erret</i>. It means: we all make mistakes." },
        { id: "c38-some-9", type: "choice", shuffle: true, gap: true, prompt: "“There are things <u>that</u> I do not know.”" + WORD_PROMPT,
          words: [v("Sunt", "sum", "there are"), T(pr("quae", "acc", "quī", "things that")), NON(), P(sv("sciam", "sciō", "I know"), ".")],
          translation: "There are things <b>that</b> I do not know.",
          options: forms(["quae", "quī", "quod", "quōs"]), answer: "quae",
          whyNot: {
            "quī": "<i>Sunt quī</i> speaks of people: “there are some who”.",
            "quod": "<i>Quod</i> is one thing. <i>Sunt</i> needs more than one.",
            "quōs": "<i>Quōs</i> is “whom”, of men or boys. Here we speak of things."
          },
          clues: [
            { say: "It is about things, not about people.", eliminates: "quōs" },
            { say: "“There are”: more than one thing.", eliminates: "quod" }
          ],
          why: "A neuter plural alone means “things”: <i>quae</i>, “things that”. The subjunctive tells what kind of things they are." },
        { id: "c38-some-10", type: "sentence", shuffle: true, prompt: WORDEN_PROMPT,
          words: [T(pr("Sōlus", "nom", "sōlus", "alone, only")), v("est", "sum", "he is"), REL("quī", "nom", "who", "Sōlus"), pr("hoc", "acc", "hic", "this"), inf("facere", "faciō", "to do"), P(sv("possit", "possum", "can"), ".")],
          translation: "He is <b>the only one</b> who can do this.",
          options: meanings([["sole", "the only one"], ["first", "the first one"], ["none", "no one"], ["same", "the same one"]]), answer: "sole",
          whyNot: {
            first: "“The first one” is <i>prīmus</i>.",
            none: "“No one” is <i>nēmō</i>. This one can do it.",
            same: "“The same one” is <i>īdem</i>."
          },
          clues: [
            { say: "There is someone who can do it.", eliminates: "none" },
            { say: "Nobody comes after this one.", eliminates: "first" }
          ],
          why: "<i>Sōlus</i>, “alone”: “he alone is of the kind that can do this”. English says “the only one who”." },
        { id: "c38-some-11", type: "choice", shuffle: true, prompt: "<i>Deus omnia videt.</i> Which line says the same?",
          options: forms(["Nihil est quod deus nōn videat", "Nihil est quod deus videat", "Nēmō est quī deum videat", "Sunt quae deus nōn videat"]), answer: "Nihil est quod deus nōn videat",
          whyNot: {
            "Nihil est quod deus videat": "“There is nothing that God sees”: the very opposite.",
            "Nēmō est quī deum videat": "“There is no one who sees God”: here he is the object.",
            "Sunt quae deus nōn videat": "“There are things that God does not see”: then he would not see everything."
          },
          clues: [
            { say: "God is the one who sees.", eliminates: "Nēmō est quī deum videat" },
            { say: "Nothing may be left that he does not see.", eliminates: "Sunt quae deus nōn videat" }
          ],
          why: "“Everything” turned around is “nothing … not”: “There is nothing that God does not see.”" },
        { id: "c38-some-12", type: "choice", shuffle: true, gap: true, prompt: "“What is there that you (sg.) <u>dread</u>?”" + GAP_PROMPT,
          words: [pr("Quid", "nom", "quis", "what?"), v("est", "sum", "is there"), REL("quod", "acc", "that", "Quid"), P(T(sv("metuās", "metuō", "you (sg.) dread")), "?")],
          translation: "What is there that you (sg.) <b>dread</b>?",
          options: forms(["metuās", "metuis", "metuat", "metuam"]), answer: "metuās",
          whyNot: {
            "metuis": "<i>Metuis</i> is a fact, “you (sg.) dread”. But no such thing may be there at all.",
            "metuat": "That is “he / she / it dreads”. The question is put to you (sg.).",
            "metuam": "That is “I dread”. The question is about you (sg.)."
          },
          clues: [
            { say: "The person who hears it is asked about.", eliminates: "metuam" },
            { say: "“You (sg.)” has the ending <b>-s</b>.", eliminates: "metuat" }
          ],
          why: "<i>Quid est quod</i>, “what is there that”, looks for a kind of thing. So <i>metuis</i> becomes <i>metuās</i>." },
        { id: "c38-some-13", type: "choice", shuffle: true, prompt: "What do <i>nēmō est</i>, <i>sunt</i> and <i>quis est</i> have in common before <i>quī</i>?",
          options: meanings([["vague", "They name no known person"], ["gone", "They tell of the past"], ["order", "They give an order"], ["thing", "They speak of things only"]]), answer: "vague",
          whyNot: {
            gone: "They are all presents: “is” and “are”.",
            order: "An order is an imperative, such as <i>venī!</i>",
            thing: "“No one” and “who?” speak of people, not of things."
          },
          clues: [
            { say: "Look at the tense of <i>est</i> and <i>sunt</i>.", eliminates: "gone" },
            { say: "Nobody is told to do a thing.", eliminates: "order" }
          ],
          why: "“No one”, “some”, “who?”: no known person stands there. So the clause can only tell a kind, with a subjunctive." },
        { id: "c38-some-14", type: "choice", shuffle: true, prompt: SAYS("Sunt quī semper querantur"),
          options: meanings([["somepeople", "Some people always complain"], ["never", "Some people never complain"], ["they", "They are always complaining"], ["nobody", "No one ever complains"]]), answer: "somepeople",
          whyNot: {
            never: "“Never” is <i>numquam</i>. <i>Semper</i> is “always”.",
            they: "Then it would be known who they are: <i>Semper queruntur.</i>",
            nobody: "“No one” is <i>nēmō</i>. <i>Sunt</i> says that there are such people."
          },
          clues: [
            { say: "Such people are there: <i>sunt</i>.", eliminates: "nobody" },
            { say: "Which word tells how often?", eliminates: "never" }
          ],
          why: "“There are some who always complain”, in plain English “some people always complain”. <i>Queror</i> is a deponent." }
      ]
    },
    /* 3 ------------------------------------------------------------------ */
    {
      id: "c38-fact", n: 3, title: "A Fact or a Kind?", notebook: "c38-characteristic",
      blurb: "Puer quī scit; nēmō est quī sciat: the mood decides.",
      briefing: [
        { mood: "wave", say: "“The boy who knows this is my brother.” That boy is known, and that he knows it is a fact: <i>puer quī hoc scit</i>, an indicative." },
        { mood: "think", say: "“There is no boy who knows this.” Now nobody is meant: <i>nūllus puer est quī hoc sciat</i>, a subjunctive." },
        { mood: "think", say: "Sometimes the mood alone decides. <i>Liber quem omnēs legunt</i>: the one book all are reading. <i>Quem omnēs legant</i>: the kind of book all read." },
        { mood: "think", say: "English can help itself with “the kind of … who” or with “would”: “This is a book that all would read.”" },
        { mood: "point", point: "notebook", say: "So ask: do I know who or what is meant? Yes: indicative. No, only what kind: subjunctive. The Notebook shows both." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "known, a fact: indicative" },
          { k: "verb", text: "only the kind: subjunctive" },
          { k: "verb", text: "quem omnēs legunt: that all are reading" },
          { k: "verb", text: "quem omnēs legant: that all would read" },
          { k: "verb", text: "nōn is est quī: he is not the kind who" }
        ]
      },
      questions: [
        { id: "c38-fact-1", type: "sentence", shuffle: true, prompt: CLAUSE_PROMPT,
          words: [v("Videō", "videō", "I see"), n("puerum", "acc", "puer"), REL("quī", "nom", "who", "puerum"), pr("hoc", "acc", "hic", "this"), P(T(v("scit", "sciō", "knows")), ".")],
          translation: "I see the boy who <b>knows</b> this.",
          options: clauses(["chr", "fact", "purp", "iq"]), answer: "fact",
          whyNot: {
            chr: "Then the boy would not be known, and the verb would be <i>sciat</i>. But I see him.",
            purp: "A purpose has <i>ut</i> or <i>nē</i> and a subjunctive: “so that”.",
            iq: "An indirect question needs a verb of asking and a question word. <i>Quī</i> points back."
          },
          clues: [
            { say: "He is seen: he is one certain boy.", eliminates: "chr" },
            { say: "Nobody asks a thing.", eliminates: "iq" }
          ],
          why: "The boy is there, and he knows it. A clause about a known person is a plain fact, with an indicative: <i>scit</i>." },
        { id: "c38-fact-2", type: "sentence", shuffle: true, prompt: CLAUSE_PROMPT,
          words: [n("Nēmō", "nom", "nēmō"), x("hīc", "hīc", "here"), v("est", "sum", "there is"), REL("quī", "nom", "who", "Nēmō"), inf("tacēre", "taceō", "to be silent"), P(T(sv("possit", "possum", "can")), ".")],
          translation: "There is no one here who <b>can</b> be silent.",
          options: clauses(["chr", "fact", "res", "iq"]), answer: "chr",
          whyNot: {
            fact: "A fact would have <i>potest</i>, and a known person before it. <i>Nēmō</i> is no one.",
            res: "A result has <i>ut</i>, and a “so” before it. Here <i>quī</i> opens the clause.",
            iq: "<i>Quī</i> does not ask here. It points back to <i>nēmō</i>."
          },
          clues: [
            { say: "Look at the word that opens the clause: is it <i>ut</i>?", eliminates: "res" },
            { say: "Can a fact be told about no one?", eliminates: "fact" }
          ],
          why: "“There is no one of the kind that can be silent.” The clause describes a kind of person, with a subjunctive." },
        { id: "c38-fact-3", type: "choice", shuffle: true, gap: true, prompt: "“The boy who <u>is running</u> is my brother.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), REL("quī", "nom", "who", "Puer"), T(v("currit", "currō", "is running")), n("frāter", "nom", "frāter"), P(v("est", "sum", "is"), ".")],
          translation: "The boy who <b>is running</b> is my brother.",
          options: forms(["currit", "currat", "currunt", "currere"]), answer: "currit",
          whyNot: {
            "currat": "The subjunctive would tell a kind. This boy is known: he is my brother.",
            "currunt": "That is “they are running”. Here one boy runs.",
            "currere": "“To run” has no person. After <i>quī</i> stands a verb with one."
          },
          clues: [
            { say: "One boy is running.", eliminates: "currunt" },
            { say: "We know well who he is.", eliminates: "currat" }
          ],
          why: "He is running, and he is my brother: two facts about one known boy. So the clause keeps the indicative, <i>currit</i>." },
        { id: "c38-fact-4", type: "choice", shuffle: true, prompt: LATIN("This is the kind of book that all read."),
          options: forms(["Hic est liber quem omnēs legant", "Hic est liber quem omnēs legunt", "Hic est liber quī omnēs legat", "Hic liber ab omnibus legitur"]), answer: "Hic est liber quem omnēs legant",
          whyNot: {
            "Hic est liber quem omnēs legunt": "That is a fact: “This is the book that all are reading.”",
            "Hic est liber quī omnēs legat": "Then the book would read them all. The book is the object.",
            "Hic liber ab omnibus legitur": "“This book is read by all” is a fact, and it tells no kind."
          },
          clues: [
            { say: "The book is what they read.", eliminates: "Hic est liber quī omnēs legat" },
            { say: "“The kind of … that”: Latin needs a clause for it.", eliminates: "Hic liber ab omnibus legitur" }
          ],
          why: "The mood alone tells it: <i>legunt</i> is what they are doing, <i>legant</i> what kind of book it is: one that all would read." },
        { id: "c38-fact-5", type: "choice", shuffle: true, prompt: SAYS("Nōn is est quī fugiat"),
          options: meanings([["sortof", "He is not the kind who flees"], ["thisone", "He is not the one who is fleeing"], ["nosuch", "There is no one who flees"], ["aftim", "He is not fleeing from him"]]), answer: "sortof",
          whyNot: {
            thisone: "That is a fact about one man: <i>Nōn is est quī fugit.</i>",
            nosuch: "“There is no one” is <i>nēmō est</i>. Here <i>is</i>, “he”, is a known man.",
            aftim: "<i>Quī</i> is “who”, and no “from” stands here."
          },
          clues: [
            { say: "It speaks of one man: <i>is</i>.", eliminates: "nosuch" },
            { say: "Look at the vowel of <i>fugiat</i>: is he fleeing now?", eliminates: "thisone" }
          ],
          why: "<i>Is</i> is known, but the clause tells what kind of man he is not. So Latin says <i>fugiat</i>, a subjunctive." },
        { id: "c38-fact-6", type: "choice", shuffle: true, prompt: "<i>Amīcum quem amō exspectō.</i> Why is <i>amō</i> an indicative?",
          options: meanings([["knownone", "The friend is a known person"], ["me", "“I” is the subject"], ["obj", "The friend is the object"], ["absent", "The friend is not here yet"]]), answer: "knownone",
          whyNot: {
            me: "“I” can have a subjunctive too: <i>Nēmō est quem amem.</i>",
            obj: "The case of <i>quem</i> says nothing about the mood.",
            absent: "I know my friend well, whether here or not yet here."
          },
          clues: [
            { say: "The case does not choose the mood.", eliminates: "obj" },
            { say: "Any person can have either mood.", eliminates: "me" }
          ],
          why: "“I am waiting for the friend whom I love”: one certain friend, and my love is a fact. So the clause has <i>amō</i>." },
        { id: "c38-fact-7", type: "sentence", shuffle: true, prompt: MOOD_PROMPT,
          words: [n("Magistrum", "acc", "magister"), v("amāmus", "amō", "we love"), REL("quī", "nom", "who", "Magistrum"), pr("nōs", "acc", "ego", "us"), P(T(vq("docet", "doceō", "teach")), ".")],
          translation: "We love the teacher who <b>teaches</b> us.",
          options: moods(), answer: "ind",
          whyNot: {
            subj: "The subjunctive is <i>doceat</i>, with an <b>-a-</b>. It would tell a kind of teacher.",
            imp: "The order is <i>docē!</i> Here someone does it.",
            inf: "The infinitive is <i>docēre</i>, “to teach”."
          },
          clues: [
            { say: "The verb has a person: <b>-t</b>.", eliminates: "inf" },
            { say: "The second conjugation adds an <b>-a-</b> for the kind.", eliminates: "subj" }
          ],
          why: "It is our own teacher, and the teaching is a fact: <i>docet</i>. The ending <b>-et</b> is the present of the second conjugation." },
        { id: "c38-fact-8", type: "choice", shuffle: true, prompt: INKIND("est", "nūlla via est quae"),
          options: forms(["sit", "est", "sint", "esset"]), answer: "sit",
          whyNot: {
            "est": "<i>Est</i> states a fact. But no such road is there.",
            "sint": "That is plural. <i>Via</i> is one road.",
            "esset": "That is the past: it would follow <i>nūlla via erat</i>, “there was no road”."
          },
          clues: [
            { say: "One road, one ending.", eliminates: "sint" },
            { say: "The line tells of now.", eliminates: "esset" }
          ],
          why: "<i>Nūlla via est quae facilis sit</i>: “there is no road that is easy”. <i>Sum</i> has its own subjunctive: <i>sim, sīs, sit</i>." },
        { id: "c38-fact-9", type: "choice", shuffle: true, prompt: "Which of these tells a fact about a known person?",
          options: forms(["Pater est quī eam vocat", "Nēmō est quī eam vocet", "Quis est quī eam vocet?", "Sunt quī eam vocent"]), answer: "Pater est quī eam vocat",
          whyNot: {
            "Nēmō est quī eam vocet": "“There is no one who calls her.” No one is no known person.",
            "Quis est quī eam vocet?": "“Who is there who calls her?” The one who asks does not know.",
            "Sunt quī eam vocent": "“There are some who call her.” Who they are is not said."
          },
          clues: [
            { say: "A question tells no fact.", eliminates: "Quis est quī eam vocet?" },
            { say: "Someone must be there to call.", eliminates: "Nēmō est quī eam vocet" }
          ],
          why: "“It is her father who is calling her.” He is known, and he is doing it: <i>vocat</i>, an indicative." },
        { id: "c38-fact-10", type: "choice", shuffle: true, prompt: "“My sister, who loves books, is reading.” Which form says “loves” here?",
          options: forms(["amat", "amet", "amant", "amāre"]), answer: "amat",
          whyNot: {
            "amet": "“Who” alone makes no subjunctive. My sister is known, and she does love them.",
            "amant": "That is “they love”. It is one sister.",
            "amāre": "“To love” has no person. “Who loves” has one."
          },
          clues: [
            { say: "One sister loves them.", eliminates: "amant" },
            { say: "Do we know who she is?", eliminates: "amet" }
          ],
          why: "My sister is one known person, and that she loves books is a fact: <i>soror mea, quae librōs amat</i>." },
        { id: "c38-fact-11", type: "choice", shuffle: true, prompt: SAYS("Nēmō est quī amīcum vēndat"),
          options: meanings([["wouldsell", "No one would sell a friend"], ["sellto", "No one sells to a friend"], ["friendsells", "No friend would sell it"], ["hassold", "No one has sold a friend"]]), answer: "wouldsell",
          whyNot: {
            sellto: "“To a friend” would be the dative, <i>amīcō</i>.",
            friendsells: "“No friend” is <i>nūllus amīcus</i>. Here <i>amīcum</i> is the object.",
            hassold: "“Has sold” is built on <i>vēndid-</i>. <i>Vēndat</i> is a present."
          },
          clues: [
            { say: "The friend is an accusative.", eliminates: "sellto" },
            { say: "The verb tells of now, not of the past.", eliminates: "hassold" }
          ],
          why: "“There is no one of the kind that sells a friend.” In plain English a “would” does the work: “No one would sell …”." },
        { id: "c38-fact-12", type: "choice", shuffle: true, gap: true, prompt: "“The things that you (sg.) <u>say</u> are true.”" + GAP_PROMPT,
          words: [pr("Ea", "nom", "is", "the things"), REL("quae", "acc", "that", "Ea"), T(v("dīcis", "dīcō", "you (sg.) say")), pr("vēra", "nom", "vērus", "true"), P(v("sunt", "sum", "are"), ".")],
          translation: "The things that you (sg.) <b>say</b> are true.",
          options: forms(["dīcis", "dīcās", "dīcit", "dīcēs"]), answer: "dīcis",
          whyNot: {
            "dīcās": "You (sg.) are saying them, so they are known. A subjunctive would only tell a kind.",
            "dīcit": "That is “he / she says”. The line speaks to you (sg.).",
            "dīcēs": "That is “you (sg.) will say”. You (sg.) say them now."
          },
          clues: [
            { say: "It is said now, not later.", eliminates: "dīcēs" },
            { say: "The ending for “you (sg.)” is <b>-s</b>.", eliminates: "dīcit" }
          ],
          why: "<i>Ea</i>, “the things”, are known: you (sg.) have just said them. A clause about known things has an indicative, <i>dīcis</i>." },
        { id: "c38-fact-13", type: "choice", shuffle: true, prompt: SAYS("Hoc est opus quod omnēs laudent"),
          options: meanings([["would", "This is a work all would praise"], ["dopraise", "This is the work all are praising"], ["itpraises", "This work praises all of us"], ["allworks", "All these works are praised"]]), answer: "would",
          whyNot: {
            dopraise: "Then it would be a fact: <i>quod omnēs laudant</i>, with an <b>-a-</b>.",
            itpraises: "<i>Laudent</i> is plural: <i>omnēs</i>, “all”, do the praising.",
            allworks: "<i>Hoc opus</i> is one work, and <i>laudent</i> is active."
          },
          clues: [
            { say: "How many works are there?", eliminates: "allworks" },
            { say: "Who gives the praise? The plural does.", eliminates: "itpraises" }
          ],
          why: "The subjunctive tells what kind of work it is: one of the kind that all praise, “that all would praise”." },
        { id: "c38-fact-14", type: "sentence", shuffle: true, prompt: "Why is the highlighted verb a subjunctive?",
          words: [pr("Quis", "nom", "quis", "who?"), v("est", "sum", "is there"), REL("quī", "nom", "who", "Quis"), GOES(pr("huic", "dat", "hic", "this man"), "crēdō"), P(T(sv("crēdat", "crēdō", "trusts")), "?")],
          translation: "Who is there who <b>trusts</b> this man?",
          options: meanings([["whatkind", "It tells the kind of person"], ["asked", "It is what someone asks"], ["reason", "It tells why one trusts him"], ["orders", "It tells people to trust him"]]), answer: "whatkind",
          whyNot: {
            asked: "The question is <i>quis est?</i>, with an indicative. <i>Quī</i> asks nothing.",
            reason: "A reason needs <i>cum</i>, “since”. Here stands <i>quī</i>.",
            orders: "“Let him trust” would stand alone. Here <i>quī</i> ties it to <i>quis</i>."
          },
          clues: [
            { say: "No “since” or “because” stands there.", eliminates: "reason" },
            { say: "Nobody gets an order.", eliminates: "orders" }
          ],
          why: "“Who is there of the kind that trusts this man?” <i>Quis est quī</i> looks for a kind: so <i>crēdat</i>, not <i>crēdit</i>." }
      ]
    },
    /* 4 ------------------------------------------------------------------ */
    {
      id: "c38-then", n: 4, title: "There Was No One Who …", notebook: "c38-characteristic",
      blurb: "Nēmō erat quī scīret; sunt quī vīderint: the tenses.",
      briefing: [
        { mood: "wave", say: "“There was no one who knew.” Now the first verb is a past, <i>erat</i>. The clause follows it, as clauses with a subjunctive do." },
        { mood: "think", say: "After <i>erat</i> stands the imperfect subjunctive for the same time: <i>nēmō erat quī scīret</i>. It is the infinitive and an ending." },
        { mood: "think", say: "And if the clause tells of something before? After <i>est</i> the perfect: <i>quī vēnerit</i>, “who has come”." },
        { mood: "think", say: "After <i>erat</i> it is the pluperfect: <i>quī vēnisset</i>, “who had come”. You know this from indirect questions." },
        { mood: "point", point: "notebook", say: "The Notebook’s chart has the clause after <i>est</i> and after <i>erat</i>, with one person and with more." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "est quī sciat: who knows" },
          { k: "verb", text: "est quī scīverit: who has known" },
          { k: "verb", text: "erat quī scīret: who knew" },
          { k: "verb", text: "erat quī scīvisset: who had known" },
          { k: "verb", text: "after erat no present: erat quī scīret" }
        ]
      },
      questions: [
        { id: "c38-then-1", type: "choice", shuffle: true, gap: true, prompt: "“There was no one who <u>knew</u>.”" + GAP_PROMPT,
          words: [n("Nēmō", "nom", "nēmō"), v("erat", "sum", "there was"), REL("quī", "nom", "who", "Nēmō"), P(T(sv("scīret", "sciō", "knew")), ".")],
          translation: "There was no one who <b>knew</b>.",
          options: forms(["scīret", "sciat", "sciēbat", "scīrent"]), answer: "scīret",
          whyNot: {
            "sciat": "That stands after <i>est</i>: “there is no one who knows”. Here the first verb is a past.",
            "sciēbat": "“Knew” as a plain fact. But after <i>nēmō erat quī</i> the clause tells a kind.",
            "scīrent": "The mood and the tense are right, but <b>-nt</b> is “they”."
          },
          clues: [
            { say: "It points back to one person.", eliminates: "scīrent" },
            { say: "<i>Erat</i> puts it into the past.", eliminates: "sciat" }
          ],
          why: "A past before it, and the same time: that is the imperfect subjunctive, <i>scīre</i> and <b>-t</b>: <i>scīret</i>." },
        { id: "c38-then-2", type: "choice", shuffle: true, gap: true, prompt: "“There are some who <u>have seen</u> him.”" + GAP_PROMPT,
          words: [v("Sunt", "sum", "there are"), pr("quī", "nom", "quī", "some who"), pr("eum", "acc", "is", "him"), P(T(sv("vīderint", "videō", "have seen")), ".")],
          translation: "There are some who <b>have seen</b> him.",
          options: forms(["vīderint", "vīdērunt", "videant", "vīdissent"]), answer: "vīderint",
          whyNot: {
            "vīdērunt": "That is the plain fact, “they have seen”. After <i>sunt quī</i> the clause tells a kind.",
            "videant": "That is “who see him” now. They have seen him before.",
            "vīdissent": "“Had seen” follows a past, such as <i>erant quī</i>. <i>Sunt</i> is a present."
          },
          clues: [
            { say: "It happened before now.", eliminates: "videant" },
            { say: "<i>Sunt</i> is no past.", eliminates: "vīdissent" }
          ],
          why: "After a present, something earlier is a perfect subjunctive: the perfect stem <i>vīd-</i> and <b>-erint</b>." },
        { id: "c38-then-3", type: "choice", shuffle: true, gap: true, prompt: "“Who was there who <u>had come</u>?”" + GAP_PROMPT,
          words: [pr("Quis", "nom", "quis", "who?"), v("erat", "sum", "was there"), REL("quī", "nom", "who", "Quis"), P(T(sv("vēnisset", "veniō", "had come")), "?")],
          translation: "Who was there who <b>had come</b>?",
          options: forms(["vēnisset", "vēnerat", "venīret", "vēnerit"]), answer: "vēnisset",
          whyNot: {
            "vēnerat": "“Had come” is right, but it states a fact. The one who asks looks for a kind of person.",
            "venīret": "That is “who came” or “was coming” at the same time. “Had come” is earlier.",
            "vēnerit": "“Has come” follows a present: <i>Quis est quī vēnerit?</i>"
          },
          clues: [
            { say: "The coming was before the past of <i>erat</i>.", eliminates: "venīret" },
            { say: "After <i>erat</i> no “has” is possible.", eliminates: "vēnerit" }
          ],
          why: "Earlier than a past: the pluperfect subjunctive. It is the perfect infinitive, <i>vēnisse</i>, and an ending: <i>vēnisset</i>." },
        { id: "c38-then-4", type: "choice", shuffle: true, gap: true, prompt: "“There was nothing that he <u>feared</u>.”" + GAP_PROMPT,
          words: [n("Nihil", "nom", "nihil"), v("erat", "sum", "there was"), REL("quod", "acc", "that", "Nihil"), P(T(sv("timēret", "timeō", "he feared")), ".")],
          translation: "There was nothing that he <b>feared</b>.",
          options: forms(["timēret", "timeat", "timuisset", "timērent"]), answer: "timēret",
          whyNot: {
            "timeat": "“That he fears” follows <i>est</i>. Here the first verb is <i>erat</i>.",
            "timuisset": "That is “that he had feared”, before it. The fear is of the same time.",
            "timērent": "That is “that they feared”. One man is meant."
          },
          clues: [
            { say: "It speaks of one man.", eliminates: "timērent" },
            { say: "The English has no “had”.", eliminates: "timuisset" }
          ],
          why: "<i>Timēre</i> and <b>-t</b>: the imperfect subjunctive, for the same time as <i>erat</i>. It tells what kind of thing was not there." },
        { id: "c38-then-5", type: "choice", shuffle: true, prompt: "<i>Erat</i> stands first, and the clause has the same time. Which tense goes there?",
          options: tms(["is", "ps", "pfs", "ii"]), answer: "is",
          whyNot: {
            ps: "The present follows <i>est</i>: <i>nēmō est quī sciat</i>.",
            pfs: "The perfect tells of something earlier, after <i>est</i>.",
            ii: "<i>Sciēbat</i> states a fact. A kind needs the other mood."
          },
          clues: [
            { say: "The clause tells a kind, so mind the mood.", eliminates: "ii" },
            { say: "Nothing in it happened earlier.", eliminates: "pfs" }
          ],
          why: "Like the clauses with <i>ut</i>: a past main verb and the same time give the imperfect subjunctive, <i>erat quī scīret</i>." },
        { id: "c38-then-6", type: "sentence", shuffle: true, prompt: "What tense and mood is the highlighted verb?",
          words: [v("Sunt", "sum", "there are"), pr("quī", "nom", "quī", "some who"), x("iam", "iam", "already"), P(T(vq("discesserint", "discēdō", "go away, depart", "subjunctive")), ".")],
          translation: "There are some who <b>have</b> already <b>departed</b>.",
          options: tms(["pfs", "pls", "pf", "ps"]), answer: "pfs",
          whyNot: {
            pls: "That is <i>discessissent</i>, built on the infinitive <i>discessisse</i>.",
            pf: "The indicative is <i>discessērunt</i>, a plain fact.",
            ps: "That is <i>discēdant</i>, “who depart”, on the present stem."
          },
          clues: [
            { say: "The stem is <i>discess-</i>, not <i>discēd-</i>.", eliminates: "ps" },
            { say: "It has no <b>-isse-</b> inside.", eliminates: "pls" }
          ],
          why: "The perfect stem and <b>-erint</b>. The same letters could be “will have departed”, but after <i>sunt quī</i> it is a subjunctive." },
        { id: "c38-then-7", type: "choice", shuffle: true, prompt: SAYS("Nēmō fuit quī mē monēret"),
          options: meanings([["warned", "There was no one who warned me"], ["warns", "There is no one who warns me"], ["iwarned", "There was no one whom I warned"], ["iswarned", "No one was warned by me"]]), answer: "warned",
          whyNot: {
            warns: "“There is” is <i>est</i>, and then the verb is <i>moneat</i>.",
            iwarned: "“Whom I warned” is <i>quem monērem</i>. Here <i>mē</i> is the object.",
            iswarned: "<i>Monēret</i> is active, and “by me” would be <i>ā mē</i>."
          },
          clues: [
            { say: "<i>Fuit</i> is a past.", eliminates: "warns" },
            { say: "Who gets the warning? <i>Mē</i>.", eliminates: "iwarned" }
          ],
          why: "<i>Fuit</i> is a past, and <i>monēret</i> an imperfect subjunctive: at that time no one was there to warn me." },
        { id: "c38-then-8", type: "choice", shuffle: true, prompt: LATIN("There was no one who heard us."),
          options: forms(["Nēmō erat quī nōs audīret", "Nēmō erat quī nōs audiat", "Nēmō est quī nōs audīverit", "Nēmō erat quem audīrēmus"]), answer: "Nēmō erat quī nōs audīret",
          whyNot: {
            "Nēmō erat quī nōs audiat": "<i>Erat</i> is a past, but <i>audiat</i> is a present: they do not go together.",
            "Nēmō est quī nōs audīverit": "That is “there is no one who has heard us”.",
            "Nēmō erat quem audīrēmus": "That is “whom we heard”. We are the ones who were not heard."
          },
          clues: [
            { say: "“There was”: look for a past first.", eliminates: "Nēmō est quī nōs audīverit" },
            { say: "“Us” is the object.", eliminates: "Nēmō erat quem audīrēmus" }
          ],
          why: "“There was no one”, <i>nēmō erat</i>, and of the same time “who heard us”: <i>quī nōs audīret</i>, an imperfect subjunctive." },
        { id: "c38-then-9", type: "choice", shuffle: true, prompt: INKIND("veniat", "nēmō erat quī"),
          options: forms(["venīret", "veniat", "veniēbat", "venīrent"]), answer: "venīret",
          whyNot: {
            "veniat": "It stays only after <i>est</i>. <i>Erat</i> puts it into the past.",
            "veniēbat": "That is a past, but an indicative: a plain fact.",
            "venīrent": "That is “they came”. <i>Veniat</i> is one person."
          },
          clues: [
            { say: "One person, before and after.", eliminates: "venīrent" },
            { say: "The first verb is a past now.", eliminates: "veniat" }
          ],
          why: "<i>Est … veniat</i> becomes <i>erat … venīret</i>: the infinitive <i>venīre</i> and the ending <b>-t</b>, still a subjunctive." },
        { id: "c38-then-10", type: "sentence", shuffle: true, prompt: "When does the highlighted verb happen, counted from <i>est</i>?",
          words: [n("Nēmō", "nom", "nēmō"), v("est", "sum", "there is"), REL("quī", "nom", "who", "Nēmō"), pr("hoc", "acc", "hic", "this"), P(T(sv("fēcerit", "faciō", "has done")), ".")],
          translation: "There is no one who <b>has done</b> this.",
          options: times(), answer: "before",
          whyNot: {
            same: "At the same time it would be <i>faciat</i>, “who does this”.",
            after: "Nothing is told about later. <i>Fēcerit</i> looks at what is over.",
            none: "A subjunctive in a clause has its time. The stem <i>fēc-</i> shows it."
          },
          clues: [
            { say: "Look at the stem: <i>fēc-</i>, not <i>fac-</i>.", eliminates: "same" },
            { say: "“Has done”: is it still to come?", eliminates: "after" }
          ],
          why: "The perfect subjunctive looks back: “there is no one now who has done this before”." },
        { id: "c38-then-11", type: "choice", shuffle: true, prompt: FOLLOWS("Quis erat quī nōn rīdēret?").replace(".</i>", "</i>"),
          options: meanings([["laughed", "Everyone laughed"], ["none", "No one laughed"], ["afew", "Only a few laughed"], ["laughs", "Everyone is laughing"]]), answer: "laughed",
          whyNot: {
            none: "That would be <i>Quis erat quī rīdēret?</i> Here stands a <i>nōn</i>.",
            afew: "The question waits for “no one”. So nobody is left who did not laugh.",
            laughs: "<i>Erat</i> and <i>rīdēret</i> tell of the past."
          },
          clues: [
            { say: "It is over: <i>erat</i>.", eliminates: "laughs" },
            { say: "Mind the little word <i>nōn</i>.", eliminates: "none" }
          ],
          why: "“Who was there who did not laugh?” The answer is “no one”: so they all laughed. The past has <i>rīdēret</i>." },
        { id: "c38-then-12", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [v("Sunt", "sum", "there are"), n("urbēs", "nom", "urbs"), REL("quās", "acc", "that", "urbēs"), P(T(vq("vīderit", "videō", "see", "subjunctive")), ".")],
          translation: "There are cities that he <b>has seen</b>.",
          options: meanings([["hasseen", "has seen"], ["sees", "sees"], ["hadseen", "had seen"], ["wasseen", "was seen"]]), answer: "hasseen",
          whyNot: {
            sees: "“Sees” is <i>videat</i> here, on the present stem.",
            hadseen: "“Had seen” is <i>vīdisset</i>, after a past.",
            wasseen: "That is passive, and it needs two words. The cities are the object: <i>quās</i>."
          },
          clues: [
            { say: "The stem has a long <b>ī</b>: <i>vīd-</i>.", eliminates: "sees" },
            { say: "<i>Sunt</i> is a present, so no “had”.", eliminates: "hadseen" }
          ],
          why: "<i>Vīd-</i> is the perfect stem, and <b>-erit</b> the perfect subjunctive after <i>sunt</i>: cities of the kind that he has seen." },
        { id: "c38-then-13", type: "choice", shuffle: true, gap: true, prompt: "“There was no one <u>whom</u> he had harmed.”" + WORD_PROMPT,
          words: [n("Nēmō", "nom", "nēmō"), v("erat", "sum", "there was"), T(RELD("cui", "whom", "Nēmō")), P(sv("nocuisset", "noceō", "he had harmed"), ".")],
          translation: "There was no one <b>whom</b> he had harmed.",
          options: forms(["cui", "quem", "quī", "cuius"]), answer: "cui",
          whyNot: {
            "quem": "English has an object, “whom”. But <i>noceō</i> takes another case.",
            "quī": "Then the other person would do the harm. The subject is “he”.",
            "cuius": "That is “whose”. No thing of theirs is named."
          },
          clues: [
            { say: "He did it, the other did not.", eliminates: "quī" },
            { say: "It does not say “whose”.", eliminates: "cuius" }
          ],
          why: "<i>Noceō</i>, “do harm to”, takes a dative, here too: <i>cui</i>. <i>Nocuisset</i> is a pluperfect, before the past of <i>erat</i>." },
        { id: "c38-then-14", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [A(pr("Nūlla", "nom", "nūllus", "no"), "arbor"), v("erat", "sum", "there was"), n("arbor", "nom", "arbor"), REL("quae", "nom", "that", "arbor"), P(T(vq("stāret", "stō", "stand", "subjunctive")), ".")],
          translation: "There was no tree that <b>was standing</b>.",
          options: meanings([["wasstanding", "was standing"], ["isstanding", "is standing"], ["hadstood", "had stood"], ["willstand", "will stand"]]), answer: "wasstanding",
          whyNot: {
            isstanding: "“Is standing” is <i>stet</i>, after <i>est</i>.",
            hadstood: "“Had stood” is <i>stetisset</i>, on the perfect stem.",
            willstand: "Nothing here looks at what is to come. <i>Erat</i> is a past."
          },
          clues: [
            { say: "<i>Stāre</i> is still whole inside it.", eliminates: "hadstood" },
            { say: "The first verb is <i>erat</i>.", eliminates: "isstanding" }
          ],
          why: "<i>Stāre</i> and <b>-t</b>: an imperfect subjunctive, at the same time as <i>erat</i>. <i>Arbor</i> is feminine, so <i>nūlla … quae</i>." }
      ]
    },
    /* 5 ------------------------------------------------------------------ */
    {
      id: "c38-clause", n: 5, title: "Who, That, So That", notebook: "c38-characteristic",
      blurb: "One subjunctive, many clauses: what does this one tell?",
      briefing: [
        { mood: "wave", say: "By now many clauses have a subjunctive. The word that opens the clause and the words before it tell you which one it is." },
        { mood: "think", say: "<i>Ut</i>, “so that”, tells a purpose. <i>Tam … ut</i>, “so … that”, tells a result. <i>Rogat ut</i> tells what someone asks for." },
        { mood: "think", say: "<i>Quis, quid, cūr</i> after a verb of asking or knowing open an indirect question: <i>nesciō quis veniat</i>." },
        { mood: "think", say: "<i>Quī, quae, quod</i> point back. After <i>nēmō est</i> or <i>sunt</i> they tell the kind. After a known person they tell a fact." },
        { mood: "search", say: "English hides this: “who” can ask or point back, and “that” has three jobs. So look at the Latin word." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "nēmō est quī: the kind of person" },
          { k: "verb", text: "nesciō quis: an indirect question" },
          { k: "verb", text: "venit ut: a purpose" },
          { k: "verb", text: "tam … ut: a result" },
          { k: "verb", text: "rogō ut: what someone asks for" }
        ]
      },
      questions: [
        { id: "c38-clause-1", type: "sentence", shuffle: true, prompt: CLAUSE_PROMPT,
          words: [n("Nihil", "nom", "nihil"), v("est", "sum", "there is"), REL("quod", "nom", "that", "Nihil"), pr("mē", "acc", "ego", "me"), P(T(sv("impediat", "impediō", "hinders")), ".")],
          translation: "There is nothing that <b>hinders</b> me.",
          options: clauses(["chr", "fact", "purp", "res"]), answer: "chr",
          whyNot: {
            fact: "A fact would have <i>impedit</i>, and a known thing before it. Here there is nothing.",
            purp: "“That” is <i>ut</i> in a purpose. Here it is <i>quod</i>, and it points back.",
            res: "“That” is <i>ut</i> in a result, with a “so” before it. Here it is <i>quod</i>."
          },
          clues: [
            { say: "No “so” stands before it.", eliminates: "res" },
            { say: "Which known thing hinders me? None.", eliminates: "fact" }
          ],
          why: "<i>Quod</i> points back to <i>nihil</i>, and the clause says what kind of thing is not there: one that hinders me." },
        { id: "c38-clause-2", type: "sentence", shuffle: true, prompt: CLAUSE_PROMPT,
          words: [pr("Tam", null, "tam", "so"), pr("fīrma", "nom", "fīrmus", "strong"), v("est", "sum", "is"), n("arbor", "nom", "arbor"), UTR(), P(T(sv("stet", "stō", "it stands")), ".")],
          translation: "The tree is so strong that it <b>stands</b>.",
          options: clauses(["chr", "purp", "res", "jnc"]), answer: "res",
          whyNot: {
            chr: "That needs <i>quī, quae</i> or <i>quod</i>. This clause opens with <i>ut</i>.",
            purp: "A tree plans nothing. And <i>tam</i>, “so”, points at what comes of it.",
            jnc: "Nobody asks or tells the tree to stand."
          },
          clues: [
            { say: "Is there a verb of asking or telling?", eliminates: "jnc" },
            { say: "Look at the word that opens the clause: does it point back?", eliminates: "chr" }
          ],
          why: "<i>Tam</i>, “so”, and then <i>ut</i>, “that”: the clause tells what comes of it. That is a result." },
        { id: "c38-clause-3", type: "sentence", shuffle: true, prompt: CLAUSE_PROMPT,
          words: [v("Nesciō", "nesciō", "I do not know"), pr("quis", "nom", "quis", "who"), pr("mē", "acc", "ego", "me"), P(T(sv("recognōscat", "recognōscō", "recognizes")), ".")],
          translation: "I do not know who <b>recognizes</b> me.",
          options: clauses(["chr", "fact", "iq", "purp"]), answer: "iq",
          whyNot: {
            chr: "Then it would be <i>quī</i>, and a word like <i>nēmō est</i> before it. <i>Quis</i> asks.",
            fact: "A fact would have <i>recognōscit</i>. I do not know who it is.",
            purp: "No <i>ut</i> stands there, and nobody does a thing to reach something."
          },
          clues: [
            { say: "It is the very thing I do not know.", eliminates: "fact" },
            { say: "<i>Quis</i> does not point back to a word.", eliminates: "chr" }
          ],
          why: "“Who recognizes me?” is the question. After <i>nesciō</i> it stands inside the sentence, with a subjunctive." },
        { id: "c38-clause-4", type: "sentence", shuffle: true, prompt: CLAUSE_PROMPT,
          words: [pr("Tē", "acc", "tū", "you (sg.)"), v("rogō", "rogō", "I ask"), UTJ(), n("equum", "acc", "equus"), P(T(sv("vēndās", "vēndō", "you (sg.) should sell")), ".")],
          translation: "I ask you (sg.) <b>to sell</b> the horse.",
          options: clauses(["chr", "res", "iq", "jnc"]), answer: "jnc",
          whyNot: {
            chr: "No <i>quī</i> stands there, and <i>tē</i>, “you (sg.)”, is a known person.",
            res: "A result needs a “so”, such as <i>tam</i> or <i>ita</i>. There is none.",
            iq: "<i>Rogō</i> can open a question, but then a question word follows. Here it is <i>ut</i>."
          },
          clues: [
            { say: "Look for a “so”.", eliminates: "res" },
            { say: "Look for a question word.", eliminates: "iq" }
          ],
          why: "<i>Tē rogō ut</i>: what I ask for stands in the clause. It is a jussive noun clause; English says “to sell”." },
        { id: "c38-clause-5", type: "sentence", shuffle: true, prompt: CLAUSE_PROMPT,
          words: [v("Accēdit", "accēdō", "he comes near"), UT(), n("arborem", "acc", "arbor"), P(T(sv("tangat", "tangō", "he may touch")), ".")],
          translation: "He comes near <b>to touch</b> the tree.",
          options: clauses(["chr", "fact", "purp", "iq"]), answer: "purp",
          whyNot: {
            chr: "“The kind of” needs <i>quī</i>. This clause opens with <i>ut</i>.",
            fact: "He has not touched it yet. He only wants to.",
            iq: "No question word stands there: <i>ut</i> with a subjunctive does not ask."
          },
          clues: [
            { say: "Why does he come near?", eliminates: "fact" },
            { say: "He asks nothing.", eliminates: "iq" }
          ],
          why: "Why does he come near? So that he may touch it: <i>ut</i> and a subjunctive tell his purpose, in English “to touch”." },
        { id: "c38-clause-6", type: "sentence", shuffle: true, prompt: CLAUSE_PROMPT,
          words: [n("Arbor", "nom", "arbor"), REL("quae", "nom", "that", "Arbor"), x("ibi", "ibi", "there"), T(v("stat", "stō", "is standing")), pr("fīrma", "nom", "fīrmus", "strong"), P(v("est", "sum", "is"), ".")],
          translation: "The tree that <b>is standing</b> there is strong.",
          options: clauses(["chr", "fact", "res", "iq"]), answer: "fact",
          whyNot: {
            chr: "Then the verb would be <i>stet</i>, and no certain tree would be meant. We see this one.",
            res: "No “so” and no <i>ut</i>: nothing comes of anything here.",
            iq: "<i>Quae</i> points back to <i>arbor</i>. Nobody asks."
          },
          clues: [
            { say: "<i>Ibi</i>, “there”: we can point at it.", eliminates: "chr" },
            { say: "The clause does not ask.", eliminates: "iq" }
          ],
          why: "One certain tree stands there. The clause only says which one: a plain fact, with an indicative, <i>stat</i>." },
        { id: "c38-clause-7", type: "choice", shuffle: true, prompt: "<i>Nesciō quis veniat.</i> Why does it say <i>quis</i> and not <i>quī</i>?",
          options: meanings([["asks", "It asks: “who?”"], ["back", "It points back to a word"], ["obj", "It is the object"], ["many", "It is a plural"]]), answer: "asks",
          whyNot: {
            back: "That is the work of <i>quī</i>. No word stands before <i>quis</i> that it could point to.",
            obj: "The object would be <i>quem</i>. “Who” is coming, so it is the subject.",
            many: "<i>Veniat</i> is singular. The plural of <i>quis</i> is <i>quī</i>."
          },
          clues: [
            { say: "Look at <i>veniat</i>: how many are coming?", eliminates: "many" },
            { say: "“Who” does the coming.", eliminates: "obj" }
          ],
          why: "I do not know the answer to “Who is coming?” So a question word opens the clause. In <i>nēmō est quī</i> nothing is asked." },
        { id: "c38-clause-8", type: "choice", shuffle: true, prompt: "Which of these tells why someone is coming?",
          options: forms(["Venit ut equum vēndat", "Sunt quī equōs vēndant", "Rogat quis equum vēndat", "Equum vēndit quī venit"]), answer: "Venit ut equum vēndat",
          whyNot: {
            "Sunt quī equōs vēndant": "“There are some who sell horses”: that is a kind of people.",
            "Rogat quis equum vēndat": "“He asks who is selling the horse”: that is a question.",
            "Equum vēndit quī venit": "“The one who is coming sells a horse”: that tells who does it."
          },
          clues: [
            { say: "A question does not tell why.", eliminates: "Rogat quis equum vēndat" },
            { say: "The verb of coming must be there.", eliminates: "Sunt quī equōs vēndant" }
          ],
          why: "“He is coming to sell the horse”: <i>ut</i> and a subjunctive tell the purpose. English says it with “to”." },
        { id: "c38-clause-9", type: "choice", shuffle: true, prompt: "“She asks who is singing.” What kind of clause is “who is singing”?",
          options: clauses(["chr", "fact", "iq", "jnc"]), answer: "iq",
          whyNot: {
            chr: "“Who” does not point back here. She wants to know the person.",
            fact: "She does not know it: she asks.",
            jnc: "“She asks them to sing” would be that. Here she asks who."
          },
          clues: [
            { say: "She does not ask for a song.", eliminates: "jnc" },
            { say: "There is no word that “who” could point back to.", eliminates: "chr" }
          ],
          why: "“Who is singing?” is her question, and now it stands after “asks”. In Latin: a question word and a subjunctive." },
        { id: "c38-clause-10", type: "choice", shuffle: true, gap: true, prompt: "“It is so heavy <u>that</u> I fall.”" + WORD_PROMPT,
          words: [x("Tam", "tam", "so"), pr("gravis", "nom", "gravis", "heavy"), v("est", "sum", "it is"), T(UTR()), P(sv("cadam", "cadō", "I fall"), ".")],
          translation: "It is so heavy <b>that</b> I fall.",
          options: forms(["ut", "quī", "quod", "nē"]), answer: "ut",
          whyNot: {
            "quī": "<i>Quī</i> is “that” when it points back to a noun and is the subject. I am the one who falls.",
            "quod": "<i>Quod</i> is “because” or “which”. After “so” Latin says “that” another way.",
            "nē": "<i>Nē</i> is “so that … not”, for a purpose."
          },
          clues: [
            { say: "The clause does not say “not”.", eliminates: "nē" },
            { say: "“I” is the subject of the clause.", eliminates: "quī" }
          ],
          why: "<i>Tam</i>, “so”, waits for <i>ut</i>, “that”: a result. English has one “that”, Latin has <i>ut</i> and <i>quī, quae, quod</i>." },
        { id: "c38-clause-11", type: "choice", shuffle: true, gap: true, prompt: "“I have nothing <u>that</u> I would sell.”" + WORD_PROMPT,
          words: [n("Nihil", "acc", "nihil"), v("habeō", "habeō", "I have"), T(REL("quod", "acc", "that", "Nihil")), P(sv("vēndam", "vēndō", "I would sell"), ".")],
          translation: "I have nothing <b>that</b> I would sell.",
          options: forms(["quod", "ut", "quem", "nē"]), answer: "quod",
          whyNot: {
            "ut": "<i>Ut</i> is “so that” or “that” after “so”. Here “that” points back to a thing.",
            "quem": "<i>Quem</i> points back to a man or a boy. <i>Nihil</i> is a thing.",
            "nē": "<i>Nē</i> says “so that … not”. Here “that” only points back."
          },
          clues: [
            { say: "No purpose is told.", eliminates: "nē" },
            { say: "It points back to a thing.", eliminates: "quem" }
          ],
          why: "“Nothing of the kind that I would sell”: <i>quod</i> points back to <i>nihil</i>, and the subjunctive tells the kind." },
        { id: "c38-clause-12", type: "sentence", shuffle: true, prompt: CLAUSE_PROMPT,
          words: [pr("Ūna", "nom", "ūnus", "the only one"), v("est", "sum", "she is"), REL("quae", "nom", "who", "Ūna"), NON(), P(T(dsv("querātur", "queror", "complains")), ".")],
          translation: "She is the only one who does not <b>complain</b>.",
          options: clauses(["chr", "purp", "res", "iq"]), answer: "chr",
          whyNot: {
            purp: "A purpose with “not” opens with <i>nē</i>. Here it is <i>quae</i>.",
            res: "A result opens with <i>ut</i>, after a “so”.",
            iq: "<i>Quae</i> points back to <i>ūna</i>. It asks nothing."
          },
          clues: [
            { say: "Nobody asks a question.", eliminates: "iq" },
            { say: "No “so” stands before it.", eliminates: "res" }
          ],
          why: "“The only one of the kind that does not complain”: after <i>ūnus</i> and <i>sōlus</i> the clause with <i>quī</i> tells a kind." },
        { id: "c38-clause-13", type: "choice", shuffle: true, prompt: "Which of these has a clause of characteristic in Latin?",
          options: meanings([["kindly", "There is no one who sells it"], ["aims", "She works so that she may sell it"], ["comes", "She is so good that all love her"], ["wants", "She asks who is selling it"]]), answer: "kindly",
          whyNot: {
            aims: "“So that she may” is a purpose: <i>ut</i>.",
            comes: "“So good that” is a result: <i>tam … ut</i>.",
            wants: "“Asks who” is an indirect question: <i>rogat quis</i>."
          },
          clues: [
            { say: "It opens with <i>quī</i>, and nobody asks.", eliminates: "wants" },
            { say: "It tells no purpose.", eliminates: "aims" }
          ],
          why: "“No one who sells it”: “who” points back to nobody known, so it tells a kind. <i>Nēmō est quī id vēndat.</i>" },
        { id: "c38-clause-14", type: "choice", shuffle: true, gap: true, prompt: "“He asks who <u>has sold</u> it.”" + GAP_PROMPT,
          words: [v("Rogat", "rogō", "he asks"), pr("quis", "nom", "quis", "who"), pr("id", "acc", "is", "it"), P(T(sv("vēndiderit", "vēndō", "has sold")), ".")],
          translation: "He asks who <b>has sold</b> it.",
          options: forms(["vēndiderit", "vēndidit", "vēndat", "vēndidisset"]), answer: "vēndiderit",
          whyNot: {
            "vēndidit": "“Has sold” is right, but it is an indicative. An indirect question wants the other mood.",
            "vēndat": "That is “who is selling it”, at the same time.",
            "vēndidisset": "“Had sold” follows a past, such as <i>rogāvit</i>."
          },
          clues: [
            { say: "The sale is over.", eliminates: "vēndat" },
            { say: "<i>Rogat</i> is a present.", eliminates: "vēndidisset" }
          ],
          why: "After a present, something earlier in an indirect question is a perfect subjunctive: <i>vēndid-</i> and <b>-erit</b>." }
      ]
    },
    /* 6 ------------------------------------------------------------------ */
    {
      id: "c38-eyes", n: 6, title: "In My Eyes", notebook: "c38-reference",
      blurb: "Via mihi longa est: the dative of the one who thinks so.",
      briefing: [
        { mood: "wave", say: "“The road is long.” Is it? For whom? A boy runs it gladly, an old man rests three times. Latin can name the one for whom it is so." },
        { mood: "think", say: "It needs one word, a dative: <i>Via mihi longa est</i>, “In my eyes the road is long”, or “The road is long to me”." },
        { mood: "think", say: "<i>Mihi</i> gets nothing here. It only says: this is so for me, as I see it. The book calls it a dative of reference." },
        { mood: "point", point: "notebook", say: "Any person can stand there: <i>patrī</i>, “in the father’s eyes”, <i>multīs</i>, “in the opinion of many”. The Notebook has a chart." },
        { mood: "search", say: "English has many ways to say it: “to”, “for”, “in my eyes”, “in my opinion”. Latin has the one dative." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "dat", text: "mihi: in my eyes, to me" },
          { k: "dat", text: "multīs: in the opinion of many" },
          { k: "dat", text: "sibi: in his own eyes" },
          { k: "dat", text: "it names the one who thinks so" },
          { k: "dat", text: "no “in”, no “eyes”: one dative" }
        ]
      },
      questions: [
        { id: "c38-eyes-1", type: "choice", shuffle: true, gap: true, prompt: "“<u>To me</u> the pain is slight.”" + WORD_PROMPT,
          words: [n("Dolor", "nom", "dolor", { g: "pain" }), T(REF(pr("mihi", "dat", "ego", "to me"))), pr("levis", "nom", "levis", "slight"), P(v("est", "sum", "is"), ".")],
          translation: "<b>To me</b> the pain is slight.",
          options: forms(["mihi", "meus", "mē", "ego"]), answer: "mihi",
          whyNot: {
            "meus": "“My pain is slight”: that says whose pain it is, not who thinks so.",
            "mē": "<i>Mē</i> would be an object, and <i>est</i> has none.",
            "ego": "<i>Ego</i> is a subject, “I”. But the pain is slight, not I."
          },
          clues: [
            { say: "It does not say whose pain it is.", eliminates: "meus" },
            { say: "The subject is the pain.", eliminates: "ego" }
          ],
          why: "One dative names the person for whom it is so: <i>mihi</i>, “to me”, “as I see it”, “in my eyes”." },
        { id: "c38-eyes-2", type: "choice", shuffle: true, gap: true, prompt: "“She is wise <u>in the eyes of many</u>.”" + GAP_PROMPT,
          words: [T(REF(pr("Multīs", "dat", "multus", "in the eyes of many"))), pr("sapiēns", "nom", "sapiēns", "wise"), P(v("est", "sum", "she is"), ".")],
          translation: "She is wise <b>in the eyes of many</b>.",
          options: forms(["Multīs", "Multōrum", "Multōs", "Multī"]), answer: "Multīs",
          whyNot: {
            "Multōrum": "English says “of many”. But they do not own her: they only think so.",
            "Multōs": "That is the accusative, an object. <i>Est</i> takes none.",
            "Multī": "“Many” would be the subject, and then the verb would be <i>sunt</i>."
          },
          clues: [
            { say: "She is the subject.", eliminates: "Multī" },
            { say: "Nothing is done to the many.", eliminates: "Multōs" }
          ],
          why: "“To many she is wise”: the people who think so stand in the dative. The “of” belongs to “eyes”, and Latin has no “eyes” here." },
        { id: "c38-eyes-3", type: "choice", shuffle: true, prompt: SAYS("Nōbīs fēlīx es"),
          options: meanings([["ourview", "In our eyes you (sg.) are lucky"], ["ourluck", "You (sg.) are our good luck"], ["yourview", "In your (sg.) eyes we are lucky"], ["withus", "You (sg.) are lucky with us"]]), answer: "ourview",
          whyNot: {
            ourluck: "“Our” would be <i>nostra</i>, and “luck” is <i>fortūna</i>.",
            yourview: "That is <i>Tibi fēlīcēs sumus.</i> Here <i>es</i> is “you (sg.) are”.",
            withus: "“With us” is <i>nōbīscum</i>."
          },
          clues: [
            { say: "Who is lucky? Look at <i>es</i>.", eliminates: "yourview" },
            { say: "No <i>cum</i> is tied to <i>nōbīs</i>.", eliminates: "withus" }
          ],
          why: "<i>Nōbīs</i> is the dative of “we”: “to us you (sg.) are lucky”. So it seems to us, whether it is true or not." },
        { id: "c38-eyes-4", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [pr("Quī", "nom", "quī", "he who"), P(v("metuit", "metuō", "fears"), ","), pr("līber", "nom", "līber", "free"), T(REF(pr("mihi", "dat", "ego", "in my eyes"))), NON(), P(v("est", "sum", "is"), ".")],
          translation: "He who fears is not free <b>in my eyes</b>.",
          options: cases(["nom", "gen", "dat", "acc"]), answer: "dat",
          whyNot: {
            nom: "The nominative is <i>ego</i>. I am not the subject: “he who fears” is.",
            gen: "The genitive is <i>meī</i>. Nothing here is mine.",
            acc: "The accusative is <i>mē</i>. <i>Est</i> takes no object."
          },
          clues: [
            { say: "<i>Est</i> has no object.", eliminates: "acc" },
            { say: "The verb is <i>est</i>, not <i>sum</i>.", eliminates: "nom" }
          ],
          why: "<i>Mihi</i> says for whom it is so: “as I see it”. A Roman poet wrote it almost in these words." },
        { id: "c38-eyes-5", type: "sentence", shuffle: true, prompt: DATW_PROMPT,
          words: [n("Pater", "nom", "pater"), T(REF(pr("mihi", "dat", "ego", "in my eyes"))), n("rēx", "nom", "rēx"), P(v("est", "sum", "is"), ".")],
          translation: "<b>In my eyes</b> my father is a king.",
          options: whys(["wref", "wrec", "wspc", "wadj"]), answer: "wref",
          whyNot: {
            wrec: "Nothing is given or told to me. My father only is something, as I see it.",
            wspc: "A special verb would be one like <i>pāreō</i> or <i>crēdō</i>. Here stands <i>est</i>.",
            wadj: "No adjective stands here: <i>rēx</i> is a noun."
          },
          clues: [
            { say: "The verb is plain <i>est</i>.", eliminates: "wspc" },
            { say: "“King” is no describing word.", eliminates: "wadj" }
          ],
          why: "He may be no king at all, but he is one to me. The dative names the one in whose eyes it is so." },
        { id: "c38-eyes-6", type: "choice", shuffle: true, prompt: LATIN("In his eyes she is beautiful."),
          options: forms(["Eī pulchra est", "Eius pulchra est", "Eum pulchra est", "Ab eō pulchra est"]), answer: "Eī pulchra est",
          whyNot: {
            "Eius pulchra est": "<i>Eius</i> is “his” as an owner: “his beautiful one”. Here he only thinks so.",
            "Eum pulchra est": "<i>Eum</i> is an object, and “is” has none.",
            "Ab eō pulchra est": "<i>Ab eō</i> is “from him” or “by him”. Nothing is done by him."
          },
          clues: [
            { say: "“Is” takes no object.", eliminates: "Eum pulchra est" },
            { say: "He does nothing to her.", eliminates: "Ab eō pulchra est" }
          ],
          why: "“To him she is beautiful”: <i>eī</i>, a dative, names the one who thinks so. The word “eyes” is only English." },
        { id: "c38-eyes-7", type: "choice", shuffle: true, prompt: SAYS("Hoc mihi satis est"),
          options: meanings([["forme", "This is enough for me"], ["mine", "This is enough of mine"], ["foryou", "This is enough for you (sg.)"], ["ihave", "I have had enough of this"]]), answer: "forme",
          whyNot: {
            mine: "“Of mine” would be <i>meōrum</i>. <i>Mihi</i> owns nothing.",
            foryou: "“For you (sg.)” is <i>tibi</i>.",
            ihave: "<i>Est</i> is “is”, not “have”, and the subject is <i>hoc</i>."
          },
          clues: [
            { say: "Which person is <i>mihi</i>?", eliminates: "foryou" },
            { say: "“This” is the subject.", eliminates: "ihave" }
          ],
          why: "Another may want more, but for me it is enough. The dative says for whom the sentence is true." },
        { id: "c38-eyes-8", type: "choice", shuffle: true, gap: true, prompt: "“<u>In your (sg.) eyes</u> I am poor.”" + WORD_PROMPT,
          words: [T(REF(pr("Tibi", "dat", "tū", "in your (sg.) eyes"))), pr("pauper", "nom", "pauper", "poor"), P(v("sum", "sum", "I am"), ".")],
          translation: "<b>In your (sg.) eyes</b> I am poor.",
          options: forms(["Tibi", "Tuus", "Tū", "Vōbīs"]), answer: "Tibi",
          whyNot: {
            "Tuus": "<i>Tuus</i> is “your (sg.)”, the owner. I am not yours.",
            "Tū": "<i>Tū</i> is a subject. But <i>sum</i> is “I am”.",
            "Vōbīs": "The case is right, but it is “in your (pl.) eyes”, of more than one."
          },
          clues: [
            { say: "One person thinks so.", eliminates: "Vōbīs" },
            { say: "The subject is “I”.", eliminates: "Tū" }
          ],
          why: "You (sg.) think so, perhaps I do not. The one who thinks so is a dative: <i>tibi</i>, “to you (sg.)”." },
        { id: "c38-eyes-9", type: "sentence", shuffle: true, prompt: "Whose opinion does the highlighted word name?",
          words: [T(REF(pr("Vōbīs", "dat", "tū", "to you (pl.)"))), n("puer", "nom", "puer"), P(v("sum", "sum", "I am"), ","), REF(pr("mihi", "dat", "ego", "to me")), P(n("vir", "nom", "vir"), ".")],
          translation: "<b>To you (pl.)</b> I am a boy, to me a man.",
          options: meanings([["hearers", "That of the ones I speak to"], ["own", "My own"], ["boys", "That of a boy"], ["mans", "That of a man"]]), answer: "hearers",
          whyNot: {
            own: "My own opinion is <i>mihi</i>: to me I am a man.",
            boys: "<i>Puer</i> is what I am in the eyes of others. It names no one who thinks.",
            mans: "<i>Vir</i> is what I am in my own eyes."
          },
          clues: [
            { say: "<i>Mihi</i> stands in the other half.", eliminates: "own" },
            { say: "“Boy” is a nominative: what am I?", eliminates: "boys" }
          ],
          why: "Two datives, two opinions: <i>vōbīs</i>, “in your (pl.) eyes”, and <i>mihi</i>, “in mine”. The nominatives say what I am." },
        { id: "c38-eyes-10", type: "choice", shuffle: true, gap: true, prompt: "“He is happy <u>in his own eyes</u>.”" + WORD_PROMPT,
          words: [T(REF(pr("Sibi", "dat", "suī", "in his own eyes"))), pr("beātus", "nom", "beātus", "happy"), P(v("est", "sum", "he is"), ".")],
          translation: "He is happy <b>in his own eyes</b>.",
          options: forms(["Sibi", "Eī", "Sē", "Suus"]), answer: "Sibi",
          whyNot: {
            "Eī": "<i>Eī</i> is “in his eyes” too, but then it is another man who thinks so.",
            "Sē": "That is “himself”, an object. <i>Est</i> takes none.",
            "Suus": "<i>Suus</i> is “his own” with a noun, as an owner."
          },
          clues: [
            { say: "He himself thinks so, no one else.", eliminates: "Eī" },
            { say: "Nothing is owned here.", eliminates: "Suus" }
          ],
          why: "The one who thinks so is the subject himself: so the reflexive, and in the dative: <i>sibi</i>, “to himself”." },
        { id: "c38-eyes-11", type: "sentence", shuffle: true, prompt: WORDEN_PROMPT,
          words: [T(REF(n("Mātrī", "dat", "māter"))), n("fīlius", "nom", "fīlius"), x("semper", "semper", "always"), pr("parvus", "nom", "parvus", "small"), P(v("est", "sum", "is"), ".")],
          translation: "<b>In a mother’s eyes</b> a son is always small.",
          options: meanings([["motherview", "in a mother’s eyes"], ["ofmother", "of a mother"], ["bymother", "by a mother"], ["withmother", "with a mother"]]), answer: "motherview",
          whyNot: {
            ofmother: "“Of a mother” is <i>mātris</i>. The son is hers, but that is not what the word says.",
            bymother: "“By a mother” is <i>ā mātre</i>, with a passive verb.",
            withmother: "“With a mother” is <i>cum mātre</i>."
          },
          clues: [
            { say: "No preposition stands there.", eliminates: "withmother" },
            { say: "The ending is <b>-ī</b>, not <b>-is</b>.", eliminates: "ofmother" }
          ],
          why: "He may be tall and strong: to his mother he is small. The dative <i>mātrī</i> names the one who sees him so." },
        { id: "c38-eyes-12", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [REF(pr("Nōbīs", "dat", "ego", "to us")), n("terra", "nom", "terra", { g: "earth" }), pr("magna", "nom", "magnus", "large"), P(v("est", "sum", "is"), ","), T(REF(n("deō", "dat", "deus", { g: "to a god" }))), P(pr("parva", "nom", "parvus", "small"), ".")],
          translation: "To us the earth is large, <b>to a god</b> small.",
          options: cases(["nom", "dat", "acc", "abl"]), answer: "dat",
          whyNot: {
            nom: "The nominative is <i>deus</i>. The earth is large or small, not the god.",
            acc: "The accusative is <i>deum</i>. Nothing happens to the god.",
            abl: "<i>Deō</i> could be an ablative too. But it stands beside <i>nōbīs</i>: to us, to a god."
          },
          clues: [
            { say: "It does the same work as <i>nōbīs</i>.", eliminates: "abl" },
            { say: "The subject is <i>terra</i>.", eliminates: "nom" }
          ],
          why: "<i>Nōbīs … deō</i>: two views of the same earth. Each names the one in whose eyes it is so, in the dative." },
        { id: "c38-eyes-13", type: "choice", shuffle: true, prompt: "“In my eyes he is rich.” How does Latin say “in my eyes”?",
          options: forms(["mihi", "in oculīs meīs", "meī oculī", "ā mē"]), answer: "mihi",
          whyNot: {
            "in oculīs meīs": "Word for word it would be “inside my eyes”. Latin does not paint it so.",
            "meī oculī": "“My eyes” would be a subject: then my eyes would be rich.",
            "ā mē": "That is “from me” or “by me”."
          },
          clues: [
            { say: "He is rich, not my eyes.", eliminates: "meī oculī" },
            { say: "Nothing goes away from me.", eliminates: "ā mē" }
          ],
          why: "One word is enough: <i>Mihi dīves est.</i> The dative names the one who thinks so. English needs three words." },
        { id: "c38-eyes-14", type: "choice", shuffle: true, prompt: "<i>Labor levis est.</i> How do you add “in the opinion of the judge”?",
          options: forms(["iūdicī", "iūdicis", "iūdicem", "ā iūdice"]), answer: "iūdicī",
          whyNot: {
            "iūdicis": "“The judge’s work”: then it would be his own work.",
            "iūdicem": "An accusative is an object. Beside <i>est</i> there is none.",
            "ā iūdice": "“By the judge” needs a passive verb. Here stands <i>est</i>."
          },
          clues: [
            { say: "It is not said whose work it is.", eliminates: "iūdicis" },
            { say: "No one does anything here.", eliminates: "ā iūdice" }
          ],
          why: "<i>Labor iūdicī levis est</i>: “to the judge the work is light”. The one whose opinion it is stands in the dative." }
      ]
    },
    /* 7 ------------------------------------------------------------------ */
    {
      id: "c38-datives", n: 7, title: "One Dative, Six Jobs", notebook: "c38-datives",
      blurb: "Given to, trusted, done by, in my eyes: why a dative?",
      briefing: [
        { mood: "wave", say: "You know many datives by now. They look the same, so ask what the word does in its sentence." },
        { mood: "think", say: "The one who gets something: <i>mihi dat</i>. The one a special verb wants: <i>mihi crēdit</i>. Beside an adjective: <i>mihi cārus</i>, “dear to me”." },
        { mood: "think", say: "Beside a verb like <i>antepōnō</i>, “put before”. And with <i>faciendum est</i> the one who must do it: <i>mihi</i>, “by me”." },
        { mood: "point", point: "notebook", say: "And if none of these fits? Then ask: for whom is it so? <i>Mihi fortis est</i>, “in my eyes he is brave”. The Notebook shows all six jobs." },
        { mood: "search", say: "One more: <i>metuō</i> with a dative is “be afraid for”. <i>Tē metuō</i>: I fear you (sg.). <i>Tibi metuō</i>: I am afraid for you (sg.)." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "dat", text: "mihi dat: he gives it to me" },
          { k: "dat", text: "mihi crēdit: he trusts me" },
          { k: "dat", text: "mihi faciendum est: I must do it" },
          { k: "dat", text: "mihi fortis est: he is brave in my eyes" },
          { k: "dat", text: "tibi metuō: I am afraid for you (sg.)" }
        ]
      },
      questions: [
        { id: "c38-datives-1", type: "sentence", shuffle: true, prompt: DATW_PROMPT,
          words: [n("Sator", "nom", "sator", { g: "planter" }), T(n("fīliō", "dat", "fīlius")), n("arborem", "acc", "arbor"), P(v("dat", "dō", "gives"), ".")],
          translation: "The planter gives <b>his son</b> a tree.",
          options: whys(["wrec", "wspc", "wdoe", "wref"]), answer: "wrec",
          whyNot: {
            wspc: "A special verb has no object beside it. Here the tree is the object.",
            wdoe: "Nothing “must be done” here: <i>dat</i> is a plain verb.",
            wref: "The son does not only look on. Something comes into his hands."
          },
          clues: [
            { say: "No form in <b>-ndus</b> stands there.", eliminates: "wdoe" },
            { say: "What does the planter give? There is an object.", eliminates: "wspc" }
          ],
          why: "He gives a tree, and the son gets it. The one who gets it is a dative, the oldest job of the case." },
        { id: "c38-datives-2", type: "sentence", shuffle: true, prompt: DATW_PROMPT,
          words: [T(GOES(n("Ōrātiōnī", "dat", "ōrātiō"), "crēdō")), A(pr("tuae", "dat", "tuus", "your (sg.)"), "Ōrātiōnī"), P(v("crēdō", "crēdō", "I trust"), ".")],
          translation: "I trust your (sg.) <b>speech</b>.",
          options: whys(["wspc", "wrec", "wadj", "wref"]), answer: "wspc",
          whyNot: {
            wrec: "In English the speech is the object. Nothing is handed to it.",
            wadj: "<i>Tuae</i> only says whose speech it is. It wants no dative.",
            wref: "The speech has no eyes and no opinion. It is what I trust."
          },
          clues: [
            { say: "Can a speech think something is so?", eliminates: "wref" },
            { say: "Which word wants the dative? Look at the end.", eliminates: "wadj" }
          ],
          why: "<i>Crēdō</i> is one of the verbs that take a dative: “I give trust to your speech”. English makes it an object." },
        { id: "c38-datives-3", type: "sentence", shuffle: true, prompt: DATW_PROMPT,
          words: [A(pr("Haec", "nom", "hic", "this"), "nāvis"), n("nāvis", "nom", "nāvis"), T(GOES(n("urbī", "dat", "urbs"), "similis")), pr("similis", "nom", "similis", "like"), P(v("est", "sum", "is"), ".")],
          translation: "This ship is like <b>a city</b>.",
          options: whys(["wadj", "wspc", "wcmp", "wref"]), answer: "wadj",
          whyNot: {
            wspc: "The verb is only <i>est</i>. Another word in the line wants the dative.",
            wcmp: "No verb with a little word in front stands here. The verb is <i>est</i>.",
            wref: "It does not say what anyone thinks. The ship is like a city."
          },
          clues: [
            { say: "The verb is plain <i>est</i>.", eliminates: "wspc" },
            { say: "Is there anyone who thinks so? No one.", eliminates: "wref" }
          ],
          why: "<i>Similis</i>, “like”, asks: like whom, like what? The answer stands in the dative: <i>urbī similis</i>." },
        { id: "c38-datives-4", type: "sentence", shuffle: true, prompt: DATW_PROMPT,
          words: [n("Dignitātem", "acc", "dignitās", { g: "dignity" }), T(GOES(n("pecūniae", "dat", "pecūnia"), "antepōnō")), P(v("antepōnō", "antepōnō", "I put before"), ".")],
          translation: "I put dignity before <b>money</b>.",
          options: whys(["wcmp", "wrec", "wadj", "wdoe"]), answer: "wcmp",
          whyNot: {
            wrec: "Money gets nothing here. It only takes second place.",
            wadj: "No adjective stands in the line: two nouns and a verb.",
            wdoe: "Nothing “must be done by” the money. The doer is “I”."
          },
          clues: [
            { say: "Count the adjectives: there are none.", eliminates: "wadj" },
            { say: "“I” do it.", eliminates: "wdoe" }
          ],
          why: "<i>Ante</i>, “before”, sits in the verb. The thing I put second hangs on it, in the dative: <i>pecūniae antepōnō</i>." },
        { id: "c38-datives-5", type: "sentence", shuffle: true, prompt: DATW_PROMPT,
          words: [A(pr("Hoc", "nom", "hic", "this"), "opus"), S(n("opus", "nom", "opus", { g: "task" })), T(n("puerīs", "dat", "puer", { g: "boys" })), pc("faciendum", "nom", "faciō", "to be done", "opus"), P(v("est", "sum", "is"), ".")],
          translation: "This task must be done <b>by the boys</b>.",
          options: whys(["wdoe", "wrec", "wspc", "wref"]), answer: "wdoe",
          whyNot: {
            wrec: "The boys do not get the task as a gift. They must do it.",
            wspc: "The verb is no special one. Look at its ending: <b>-ndum</b>.",
            wref: "It is not what the boys think. It is their duty."
          },
          clues: [
            { say: "It is a duty, not an opinion.", eliminates: "wref" },
            { say: "Nobody hands them a thing.", eliminates: "wrec" }
          ],
          why: "With <b>-ndus</b> and <i>est</i> the ones who must do it stand in the dative: <i>puerīs</i>, “by the boys”." },
        { id: "c38-datives-6", type: "sentence", shuffle: true, prompt: DATW_PROMPT,
          words: [n("Labor", "nom", "labor", { g: "work" }), T(REF(pr("mihi", "dat", "ego", "in my eyes"))), n("lūdus", "nom", "lūdus", { g: "a game" }), P(v("est", "sum", "is"), ".")],
          translation: "<b>In my eyes</b> work is a game.",
          options: whys(["wref", "wrec", "wadj", "wdoe"]), answer: "wref",
          whyNot: {
            wrec: "Nobody gives me a game. The line says what work is.",
            wadj: "<i>Lūdus</i> is a noun, no adjective.",
            wdoe: "No form in <b>-ndus</b> says that a thing must be done."
          },
          clues: [
            { say: "Is there a form in <b>-ndus</b>?", eliminates: "wdoe" },
            { say: "Two nouns, and no describing word.", eliminates: "wadj" }
          ],
          why: "Others may not think so, but for me it is true. The dative names the one in whose eyes the sentence is so." },
        { id: "c38-datives-7", type: "choice", shuffle: true, prompt: "In which of these is <i>mihi</i> “in my eyes”?",
          options: forms(["Mihi sapiēns est", "Mihi librum dat", "Mihi pāret", "Mihi id agendum est"]), answer: "Mihi sapiēns est",
          whyNot: {
            "Mihi librum dat": "“He gives me a book.” Here I get something.",
            "Mihi pāret": "“He obeys me.” <i>Pāreō</i> is a special verb: its dative is the one obeyed.",
            "Mihi id agendum est": "“I must do it.” Here I am the one with the duty."
          },
          clues: [
            { say: "A duty is no opinion.", eliminates: "Mihi id agendum est" },
            { say: "Nothing is handed to me.", eliminates: "Mihi librum dat" }
          ],
          why: "“In my eyes he is wise”: the verb is plain <i>est</i>, nothing is given or done, and <i>mihi</i> only says who thinks so." },
        { id: "c38-datives-8", type: "choice", shuffle: true, prompt: "In one of these <i>tibi</i> is “by you (sg.)”. In which?",
          options: forms(["Id tibi legendum est", "Id tibi satis est", "Id tibi placet", "Id tibi dō"]), answer: "Id tibi legendum est",
          whyNot: {
            "Id tibi satis est": "“It is enough for you (sg.).” You (sg.) are the one for whom it is so.",
            "Id tibi placet": "“It pleases you (sg.).” English makes you (sg.) the object.",
            "Id tibi dō": "“I give it to you (sg.).” You (sg.) get it."
          },
          clues: [
            { say: "“By” needs something that is done, not given.", eliminates: "Id tibi dō" },
            { say: "“Enough” is no deed.", eliminates: "Id tibi satis est" }
          ],
          why: "“It must be read by you (sg.)”: with <b>-ndum est</b> the dative is the one who must act. No <i>ā</i> stands there." },
        { id: "c38-datives-9", type: "choice", shuffle: true, prompt: "In one of these English has no “to” and no “for” before “you (sg.)”. In which?",
          options: forms(["Tibi pāreō", "Tibi scrībō", "Tibi cārus sum", "Tibi satis est"]), answer: "Tibi pāreō",
          whyNot: {
            "Tibi scrībō": "“I am writing to you (sg.).” You (sg.) get the letter.",
            "Tibi cārus sum": "“I am dear to you (sg.).” The dative goes with <i>cārus</i>.",
            "Tibi satis est": "“It is enough for you (sg.).”"
          },
          clues: [
            { say: "Dear to whom? That one has a “to”.", eliminates: "Tibi cārus sum" },
            { say: "Enough for whom? That one has a “for”.", eliminates: "Tibi satis est" }
          ],
          why: "“I obey you (sg.)”: in English you (sg.) are the object. In Latin <i>pāreō</i> takes a dative all the same." },
        { id: "c38-datives-10", type: "choice", shuffle: true, gap: true, prompt: "“The tree must be sold <u>by me</u>.”" + WORD_PROMPT,
          words: [S(n("Arbor", "nom", "arbor")), T(pr("mihi", "dat", "ego", "me")), pc("vēndenda", "nom", "vēndō", "to be sold", "Arbor"), P(v("est", "sum", "is"), ".")],
          translation: "The tree must be sold <b>by me</b>.",
          options: forms(["mihi", "ā mē", "mē", "mēcum"]), answer: "mihi",
          whyNot: {
            "ā mē": "That is “by me” beside a plain passive: <i>ā mē laudātur</i>. With <b>-ndus</b> it is not so.",
            "mē": "“Me” is an object. The tree is sold, not I.",
            "mēcum": "“With me” would name a companion."
          },
          clues: [
            { say: "I do it: I am no companion.", eliminates: "mēcum" },
            { say: "I am not the thing that is sold.", eliminates: "mē" }
          ],
          why: "<i>Vēndenda est</i>, “must be sold”: the one who must do it is a dative, without a preposition: <i>mihi</i>." },
        { id: "c38-datives-11", type: "choice", shuffle: true, prompt: SAYS("Fīliō metuit"),
          options: meanings([["afraidfor", "She is afraid for her son"], ["fearshim", "She fears her son"], ["sonfears", "Her son is afraid of her"], ["withson", "She is afraid with her son"]]), answer: "afraidfor",
          whyNot: {
            fearshim: "Then the son would be the object: <i>fīlium metuit</i>.",
            sonfears: "The son would be the subject: <i>fīlius</i>.",
            withson: "“With her son” is <i>cum fīliō</i>."
          },
          clues: [
            { say: "No <i>cum</i> stands there.", eliminates: "withson" },
            { say: "The form is <i>fīliō</i>, not <i>fīlius</i>.", eliminates: "sonfears" }
          ],
          why: "<i>Metuō</i> with an accusative is “fear”. With a dative it names the one for whose good I fear: “be afraid for”." },
        { id: "c38-datives-12", type: "choice", shuffle: true, prompt: "Whom or what does a dative of reference name?",
          options: meanings([["forwhom", "The one for whom it is so"], ["doer", "The one who does it"], ["owner", "The one who owns it"], ["hour", "The time when it is so"]]), answer: "forwhom",
          whyNot: {
            doer: "The one who does it is the subject, a nominative.",
            owner: "The one who owns it is a genitive: <i>patris</i>, “the father’s”.",
            hour: "The time is an ablative: <i>nocte</i>, “at night”."
          },
          clues: [
            { say: "It names a person, no hour.", eliminates: "hour" },
            { say: "It is no nominative.", eliminates: "doer" }
          ],
          why: "It names the person to whom the sentence “refers”: for this one it is so, for another perhaps not." },
        { id: "c38-datives-13", type: "choice", shuffle: true, prompt: SAYS("Puellae fābula brevis est"),
          options: meanings([["togirl", "To the girl the story is short"], ["bygirl", "The story is told by a girl"], ["girlshort", "The girl is short"], ["girlhas", "The girl tells a short story"]]), answer: "togirl",
          whyNot: {
            bygirl: "“By a girl” is <i>ā puellā</i>, and nothing is told here.",
            girlshort: "“The girl” would be <i>puella</i>. The story is short: <i>fābula brevis</i>.",
            girlhas: "The verb is <i>est</i>. No one tells anything."
          },
          clues: [
            { say: "The verb is plain <i>est</i>.", eliminates: "girlhas" },
            { say: "Which word is a nominative? <i>Fābula</i>.", eliminates: "girlshort" }
          ],
          why: "<i>Puellae</i> can be a dative: “in the girl’s eyes”. As a genitive it would be “the girl’s story is short”, but no card says that." },
        { id: "c38-datives-14", type: "choice", shuffle: true, prompt: LATIN("In our eyes they are strong."),
          options: forms(["Nōbīs fīrmī sunt", "Nostrī fīrmī sunt", "Nōs fīrmī sumus", "Nōbīs īnfīrmī sunt"]), answer: "Nōbīs fīrmī sunt",
          whyNot: {
            "Nostrī fīrmī sunt": "“Ours are strong”: that says whose men they are.",
            "Nōs fīrmī sumus": "“We are strong”: then we would be the subject.",
            "Nōbīs īnfīrmī sunt": "<i>Īnfīrmī</i> is “weak”: <i>in-</i> turns the word around."
          },
          clues: [
            { say: "They are strong, not we.", eliminates: "Nōs fīrmī sumus" },
            { say: "It does not say that they are ours.", eliminates: "Nostrī fīrmī sunt" }
          ],
          why: "The ones who think so stand in the dative: <i>nōbīs</i>, “to us”. Perhaps they are not strong at all." }
      ]
    },
    /* 8 ------------------------------------------------------------------ */
    {
      id: "c38-supine", n: 8, title: "They Came to Ask", notebook: "c38-supines",
      blurb: "Pācem petītum veniunt: the supine in -um tells what for.",
      briefing: [
        { mood: "wave", say: "“They come to ask for peace.” Why do they come? You can say it with <i>ut</i>. Latin has a shorter way too, in one word." },
        { mood: "think", say: "<i>Pācem petītum veniunt.</i> The word <i>petītum</i> is a supine. It looks like the last part of the entry: <i>petō, petere, petīvī, petītum</i>." },
        { mood: "think", say: "It stands only with a verb of going or sending, such as <i>veniō, eō, currō, mittō</i>. It tells what someone goes for." },
        { mood: "think", say: "It describes no noun, so it never changes: <i>pācem</i> is feminine, and still it is <i>petītum</i>. It can have an object of its own." },
        { mood: "point", point: "notebook", say: "The Notebook has a supine from each conjugation: <i>laudātum, monitum, āctum, audītum, captum</i>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "petītum: to ask for, a supine" },
          { k: "verb", text: "only with a verb of going or sending" },
          { k: "verb", text: "made on the last part of the entry" },
          { k: "acc", text: "pācem petītum: it can have an object" },
          { k: "verb", text: "always -um: it describes no noun" }
        ]
      },
      questions: [
        { id: "c38-supine-1", type: "choice", shuffle: true, gap: true, prompt: "“They are coming <u>to see</u>.”" + GAP_PROMPT,
          words: [T(SUPI("Vīsum", "videō", "to see")), P(v("veniunt", "veniō", "they are coming"), ".")],
          translation: "They are coming <b>to see</b>.",
          options: forms(["Vīsum", "Vidēre", "Vīsī", "Vident"]), answer: "Vīsum",
          whyNot: {
            "Vidēre": "“To see” in English. But a Roman does not put an infinitive after “they come”.",
            "Vīsī": "That describes them: “having been seen”. They want to see.",
            "Vident": "“They see” is a second main verb. Here it is what they come for."
          },
          clues: [
            { say: "They have not seen it yet.", eliminates: "Vident" },
            { say: "They are not the ones who are seen.", eliminates: "Vīsī" }
          ],
          why: "After a verb of going one word can tell what for: the supine, <i>vīsum</i>, “to see”. It is the last part of <i>videō</i>." },
        { id: "c38-supine-2", type: "choice", shuffle: true, gap: true, prompt: "“They come <u>to ask for</u> peace.”" + GAP_PROMPT,
          words: [n("Pācem", "acc", "pāx"), T(SUPI("petītum", "petō", "to ask for")), P(v("veniunt", "veniō", "they come"), ".")],
          translation: "They come <b>to ask for</b> peace.",
          options: forms(["petītum", "petītam", "petere", "petunt"]), answer: "petītum",
          whyNot: {
            "petītam": "That would describe <i>pācem</i>: “peace that was asked for”. They are still to ask.",
            "petere": "English says “to ask for”. After “they come” Latin has a form of its own.",
            "petunt": "“They ask for” would need an <i>et</i>: they come and ask."
          },
          clues: [
            { say: "It is what they come for, not a second deed.", eliminates: "petunt" },
            { say: "The peace is not there yet.", eliminates: "petītam" }
          ],
          why: "The supine never changes. <i>Pācem</i> is its object, not the noun it describes. So <i>petītum</i>, with <b>-um</b>." },
        { id: "c38-supine-3", type: "choice", shuffle: true, prompt: SAYS("Pecūniam rogātum vēnit"),
          options: meanings([["askmoney", "He came to ask for money"], ["moneycame", "Money came when he asked for it"], ["hadasked", "He came because he had asked"], ["wasasked", "He was asked to come and pay"]]), answer: "askmoney",
          whyNot: {
            moneycame: "Then <i>pecūnia</i> would be the subject. Here <i>pecūniam</i> is an object: he is the one who came.",
            hadasked: "No “because” stands here. The asking comes after the coming.",
            wasasked: "“He was asked” is <i>rogātus est</i>, two words that go together."
          },
          clues: [
            { say: "There is no “because” in the line.", eliminates: "hadasked" },
            { say: "No form of <i>sum</i> stands there: nothing is passive.", eliminates: "wasasked" }
          ],
          why: "<i>Vēnit</i> is a verb of going, <i>rogātum</i> tells what for, and <i>pecūniam</i> is what he asks for." },
        { id: "c38-supine-4", type: "sentence", shuffle: true, prompt: FORMK_PROMPT,
          words: [n("Discipulae", "nom", "discipulus", { g: "students" }), n("ōrātiōnem", "acc", "ōrātiō"), T(SUPI("audītum", "audiō", "to hear")), P(v("eunt", "eō", "are going"), ".")],
          translation: "The students are going <b>to hear</b> a speech.",
          options: formkinds(), answer: "sup",
          whyNot: {
            ptc: "A participle would describe a noun: <i>ōrātiō audīta</i>. But <i>ōrātiōnem</i> is feminine.",
            inf: "The infinitive is <i>audīre</i>. It does not stand after a verb of going.",
            fin: "A subjunctive is <i>audiant</i>, and it needs <i>ut</i>."
          },
          clues: [
            { say: "Look at the ending: is it <b>-re</b>?", eliminates: "inf" },
            { say: "It has no ending for a person.", eliminates: "fin" }
          ],
          why: "<i>Eunt</i> is a verb of going, and <i>audītum</i> does not agree with <i>ōrātiōnem</i>. So it is a supine: “to hear”." },
        { id: "c38-supine-5", type: "sentence", shuffle: true, prompt: FORMK_PROMPT,
          words: [n("Equum", "acc", "equus"), T(pc("vēnditum", "acc", "vēndō", "sold", "Equum")), P(v("videt", "videō", "he sees"), ".")],
          translation: "He sees the horse that was <b>sold</b>.",
          options: formkinds(), answer: "ptc",
          whyNot: {
            sup: "The form could be one. But <i>videt</i> is no verb of going, and he does not see “to sell”.",
            inf: "“To sell” is <i>vēndere</i>.",
            fin: "A subjunctive would have the ending of a person: <i>vēndat</i>."
          },
          clues: [
            { say: "Is seeing a way of going?", eliminates: "sup" },
            { say: "There is no <b>-re</b> at its end.", eliminates: "inf" }
          ],
          why: "<i>Vēnditum</i> is masculine, like <i>equum</i>, and describes it: “the sold horse”. The verb tells you which form it is." },
        { id: "c38-supine-6", type: "choice", shuffle: true, prompt: "<i>Venit ut legat.</i> Which says the same?",
          options: forms(["Lēctum venit", "Lēctus venit", "Legere venit", "Legit et venit"]), answer: "Lēctum venit",
          whyNot: {
            "Lēctus venit": "“Having been read, he comes”: a man is no book.",
            "Legere venit": "So English says it. But Latin has no infinitive after a verb of going.",
            "Legit et venit": "“He reads and comes”: two deeds, and no purpose."
          },
          clues: [
            { say: "He comes in order to do it.", eliminates: "Legit et venit" },
            { say: "He wants to read. Nobody reads him.", eliminates: "Lēctus venit" }
          ],
          why: "“He comes to read”: <i>ut legat</i> or, shorter, <i>lēctum</i>. Both tell his purpose, but the supine needs a verb of going." },
        { id: "c38-supine-7", type: "choice", shuffle: true, prompt: SUPUM("agō, agere, ēgī, āctum"),
          options: forms(["āctum", "āctus", "agere", "ēgisse"]), answer: "āctum",
          whyNot: {
            "āctus": "That is the participle: “done”. It would describe the one who comes.",
            "agere": "That is the infinitive. After <i>veniō</i> it does not stand.",
            "ēgisse": "That is “to have done”. The deed is still to come."
          },
          clues: [
            { say: "It is not over yet.", eliminates: "ēgisse" },
            { say: "It describes no one.", eliminates: "āctus" }
          ],
          why: "The supine is there in every entry: the last part, with <b>-um</b>. <i>Āctum veniō</i>, “I am coming to do it”." },
        { id: "c38-supine-8", type: "choice", shuffle: true, prompt: "When can a supine in <b>-um</b> stand in a sentence?",
          options: meanings([["going", "With a verb of going"], ["easy", "Beside an adjective"], ["prep", "After a preposition"], ["subj", "As the subject"]]), answer: "going",
          whyNot: {
            easy: "Beside an adjective it is the other supine, the one in <b>-ū</b>.",
            prep: "It never has a preposition. <i>Ad</i> is not needed.",
            subj: "“To see is nice” has an infinitive: <i>vidēre</i>."
          },
          clues: [
            { say: "It has only one job, and it is no subject.", eliminates: "subj" },
            { say: "It needs no little word before it.", eliminates: "prep" }
          ],
          why: "<i>Venit, it, currit, mittit</i>: with a verb of going or sending the supine tells what it is done for." },
        { id: "c38-supine-9", type: "choice", shuffle: true, gap: true, prompt: "“He sends me <u>to sell</u> the horse.”" + GAP_PROMPT,
          words: [pr("Mē", "acc", "ego", "me"), n("equum", "acc", "equus"), T(SUPI("vēnditum", "vēndō", "to sell")), P(v("mittit", "mittō", "he sends"), ".")],
          translation: "He sends me <b>to sell</b> the horse.",
          options: forms(["vēnditum", "vēndere", "vēndat", "vēndō"]), answer: "vēnditum",
          whyNot: {
            "vēndere": "English has “to sell”. With a verb of sending Latin uses another form.",
            "vēndat": "A subjunctive needs <i>ut</i> before it. And it would be “I”: <i>ut vēndam</i>.",
            "vēndō": "“I sell” is a second main verb. Here it is what I am sent for."
          },
          clues: [
            { say: "No <i>ut</i> stands in the line.", eliminates: "vēndat" },
            { say: "It has not happened yet.", eliminates: "vēndō" }
          ],
          why: "Sending is going too: someone is made to go. So the supine tells what for: <i>vēnditum</i>, and <i>equum</i> is its object." },
        { id: "c38-supine-10", type: "choice", shuffle: true, gap: true, prompt: "“They are going <u>to complain</u>.”" + GAP_PROMPT,
          words: [T(SUPI("Questum", "queror", "to complain")), P(v("eunt", "eō", "they are going"), ".")],
          translation: "They are going <b>to complain</b>.",
          options: forms(["Questum", "Querī", "Questī", "Querēns"]), answer: "Questum",
          whyNot: {
            "Querī": "That is the infinitive of the deponent. It does not follow “they go”.",
            "Questī": "“Having complained, they go”: then it would be over.",
            "Querēns": "“Complaining”, of one person. They have not begun yet."
          },
          clues: [
            { say: "There are more than one of them.", eliminates: "Querēns" },
            { say: "It is still to come.", eliminates: "Questī" }
          ],
          why: "A deponent has a supine too, and it looks like all others. <i>Queror, querī, questus sum</i> gives <i>questum</i>." },
        { id: "c38-supine-11", type: "sentence", shuffle: true, prompt: WORDEN_PROMPT,
          words: [n("Frāter", "nom", "frāter"), T(SUPI("dormītum", "dormiō", "sleep")), P(v("it", "eō", "is going"), ".")],
          translation: "My brother is going <b>to sleep</b>.",
          options: meanings([["tosleep", "to sleep"], ["slept", "has slept"], ["sleeping", "sleeping"], ["sleeps", "sleeps"]]), answer: "tosleep",
          whyNot: {
            slept: "“Has slept” is <i>dormīvit</i>, one word with a person.",
            sleeping: "“Sleeping” is <i>dormiēns</i>. Nobody goes while he is sleeping.",
            sleeps: "“Sleeps” is <i>dormit</i>. He is only on his way."
          },
          clues: [
            { say: "He is still on his way.", eliminates: "slept" },
            { say: "The main verb is <i>it</i>. There is no second one.", eliminates: "sleeps" }
          ],
          why: "What does he go for? <i>Dormītum</i>, “to sleep”. So a Roman says that someone is going to bed." },
        { id: "c38-supine-12", type: "choice", shuffle: true, prompt: LATIN("I am coming to do this work."),
          options: forms(["Hoc opus factum veniō", "Hoc opus facere veniō", "Hōc opere factō veniō", "Hoc opus faciō et veniō"]), answer: "Hoc opus factum veniō",
          whyNot: {
            "Hoc opus facere veniō": "Only English puts an infinitive after “I am coming”.",
            "Hōc opere factō veniō": "“With this work done I come”: then it would be over.",
            "Hoc opus faciō et veniō": "“I do this work and come”: that is no purpose."
          },
          clues: [
            { say: "The work is not done yet.", eliminates: "Hōc opere factō veniō" },
            { say: "There is no “and”.", eliminates: "Hoc opus faciō et veniō" }
          ],
          why: "<i>Veniō</i> is a verb of going, <i>factum</i> the supine of <i>faciō</i>, and <i>opus</i> its object: “to do this work”." },
        { id: "c38-supine-13", type: "choice", shuffle: true, prompt: "Which of these has a supine?",
          options: forms(["Cēnātum it", "Mūtātum est", "Dictum audit", "Dōnum missum tenet"]), answer: "Cēnātum it",
          whyNot: {
            "Mūtātum est": "“It has been changed”: a participle with <i>est</i>, a perfect passive.",
            "Dictum audit": "“He hears what was said.” Hearing is no way of going.",
            "Dōnum missum tenet": "“He holds the gift that was sent”: <i>missum</i> describes <i>dōnum</i>."
          },
          clues: [
            { say: "Look for a verb of going.", eliminates: "Dictum audit" },
            { say: "Beside <i>est</i> such a form is a participle.", eliminates: "Mūtātum est" }
          ],
          why: "<i>It</i>, “he goes”, is the verb of going, and <i>cēnātum</i> tells what for: he goes to dine." },
        { id: "c38-supine-14", type: "choice", shuffle: true, prompt: "<i>Multī lūdōs vīsum vēnērunt.</i> Why did many people come?",
          options: meanings([["tosee", "To see the games"], ["beseen", "To be seen at the games"], ["seen", "Because they had seen the games"], ["bring", "To bring the games with them"]]), answer: "tosee",
          whyNot: {
            beseen: "A supine in <b>-um</b> is active: they see, and the games are seen.",
            seen: "“Because” needs a word of its own, and the seeing is still to come.",
            bring: "<i>Vīsum</i> is from <i>videō</i>, “see”."
          },
          clues: [
            { say: "Which verb is <i>vīsum</i> from?", eliminates: "bring" },
            { say: "The games are the object.", eliminates: "beseen" }
          ],
          why: "<i>Vīsum</i> tells what they came for, and <i>lūdōs</i> is its object: “to see the games”." }
      ]
    },
    /* 9 ------------------------------------------------------------------ */
    {
      id: "c38-dictu", n: 9, title: "Easy to Say", notebook: "c38-supines-2",
      blurb: "Facile dictū, mīrābile vīsū: the supine beside an adjective.",
      briefing: [
        { mood: "wave", say: "“Easy to say, hard to do!” Here “to say” stands beside “easy”. Latin has a second supine for that, and it ends in <b>-ū</b>." },
        { mood: "think", say: "<i>Facile dictū, difficile factū.</i> The stem is the one you know from <i>dictum</i> and <i>factum</i>. Only the ending is another one." },
        { mood: "think", say: "It is an ablative: “easy in the saying”. It tells in what way a thing is easy, hard, sweet or amazing." },
        { mood: "think", say: "So each supine has one job: <b>-um</b> with a verb of going, <b>-ū</b> beside an adjective. The one in <b>-ū</b> has no object." },
        { mood: "point", point: "notebook", say: "Roman storytellers love <i>mīrābile dictū!</i>, “amazing to say!” The Notebook sets the two supines side by side." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "abl", text: "facile dictū: easy to say" },
          { k: "abl", text: "difficile factū: hard to do" },
          { k: "abl", text: "mīrābile vīsū: amazing to see" },
          { k: "abl", text: "-ū beside an adjective" },
          { k: "acc", text: "-um with a verb of going: vīsum eunt" }
        ]
      },
      questions: [
        { id: "c38-dictu-1", type: "choice", shuffle: true, gap: true, prompt: "“This is easy <u>to say</u>.”" + GAP_PROMPT,
          words: [pr("Hoc", "nom", "hic", "this"), pr("facile", "nom", "facilis", "easy"), T(SUPI("dictū", "dīcō", "to say")), P(v("est", "sum", "is"), ".")],
          translation: "This is easy <b>to say</b>.",
          options: forms(["dictū", "dictum", "dictus", "dīcit"]), answer: "dictū",
          whyNot: {
            "dictum": "The supine in <b>-um</b> needs a verb of going. Here it stands beside an adjective.",
            "dictus": "That describes a man: “called”. <i>Hoc</i> is neuter.",
            "dīcit": "“He says” is a second verb with a person. The line has <i>est</i>."
          },
          clues: [
            { say: "The line has its verb already.", eliminates: "dīcit" },
            { say: "Does anyone go anywhere?", eliminates: "dictum" }
          ],
          why: "Beside <i>facile</i> stands the supine in <b>-ū</b>: “easy in the saying”, in English “easy to say”." },
        { id: "c38-dictu-2", type: "choice", shuffle: true, prompt: SAYS("Mīrābile dictū!"),
          options: meanings([["amazing", "Amazing to say!"], ["hesays", "He says amazing things!"], ["wassaid", "It was said, and all were amazed!"], ["amazeme", "Say something amazing!"]]), answer: "amazing",
          whyNot: {
            hesays: "“He says” is <i>dīcit</i>. <i>Dictū</i> has no person.",
            wassaid: "“It was said” is <i>dictum est</i>.",
            amazeme: "An order to say it is <i>dīc!</i>"
          },
          clues: [
            { say: "It gives no order.", eliminates: "amazeme" },
            { say: "No one is named who speaks.", eliminates: "hesays" }
          ],
          why: "“Amazing in the saying”: a storyteller says it before something that you will hardly believe. English puts in a “to”." },
        { id: "c38-dictu-3", type: "choice", shuffle: true, gap: true, prompt: "“It is hard <u>to do</u>.”" + GAP_PROMPT,
          words: [pr("Difficile", "nom", "difficilis", "hard"), T(SUPI("factū", "faciō", "to do")), P(v("est", "sum", "it is"), ".")],
          translation: "It is hard <b>to do</b>.",
          options: forms(["factū", "factum", "factus", "facit"]), answer: "factū",
          whyNot: {
            "factum": "<i>Factum est</i> is “it was done”. It has not been done yet.",
            "factus": "<i>Factus est</i> is “he was made” or “he became”.",
            "facit": "“He does” and “is” cannot stand together like this."
          },
          clues: [
            { say: "It does not tell of a man.", eliminates: "factus" },
            { say: "Nothing says that it is over.", eliminates: "factum" }
          ],
          why: "<i>Difficile</i>, “hard”: in what way? <i>Factū</i>, “in the doing”. The supine in <b>-ū</b> stands beside the adjective." },
        { id: "c38-dictu-4", type: "choice", shuffle: true, prompt: "What does <i>dictū</i> tell in <i>facile dictū</i>?",
          options: meanings([["inwhat", "In what way it is easy"], ["who", "Who says it"], ["what", "What it is said for"], ["hour", "When it is said"]]), answer: "inwhat",
          whyNot: {
            who: "No person stands in the form. It has no ending like <b>-t</b> or <b>-nt</b>.",
            what: "That is the job of <b>-um</b>, with a verb of going.",
            hour: "“When” would be a time word, such as <i>hodiē</i>."
          },
          clues: [
            { say: "It names no person.", eliminates: "who" },
            { say: "It names no time.", eliminates: "hour" }
          ],
          why: "A thing can be easy to say and hard to do. The ablative <i>dictū</i> tells in what way it is easy: “in the saying”." },
        { id: "c38-dictu-5", type: "sentence", shuffle: true, prompt: WORDEN_PROMPT,
          words: [n("Carmen", "nom", "carmen"), pr("dulce", "nom", "dulcis", "sweet"), T(SUPI("audītū", "audiō", "hear")), P(v("est", "sum", "is"), ".")],
          translation: "The song is sweet <b>to hear</b>.",
          options: meanings([["tohear", "to hear"], ["washeard", "was heard"], ["hearing", "while hearing"], ["hears", "hears"]]), answer: "tohear",
          whyNot: {
            washeard: "“Was heard” is <i>audītum est</i>, with <b>-um</b>.",
            hearing: "“While hearing” is <i>audiēns</i>, and it would describe a person.",
            hears: "“Hears” is <i>audit</i>. The song hears nothing."
          },
          clues: [
            { say: "A song has no ears.", eliminates: "hears" },
            { say: "The ending is <b>-ū</b>, not <b>-um</b>.", eliminates: "washeard" }
          ],
          why: "Sweet in what way? In the hearing: <i>audītū</i>. The supine in <b>-ū</b> stands beside the adjective <i>dulce</i>." },
        { id: "c38-dictu-6", type: "choice", shuffle: true, gap: true, prompt: "“It is pleasant <u>to see</u>.”" + GAP_PROMPT,
          words: [pr("Iūcundum", "nom", "iūcundus", "pleasant"), T(SUPI("vīsū", "videō", "to see")), P(v("est", "sum", "it is"), ".")],
          translation: "It is pleasant <b>to see</b>.",
          options: forms(["vīsū", "vīsum", "videt", "vīsus"]), answer: "vīsū",
          whyNot: {
            "vīsum": "<i>Vīsum est</i> is “it seemed” or “it was seen”. That is another line.",
            "videt": "“He sees” is a second main verb. The line says “it is”.",
            "vīsus": "“He was seen” speaks of a man."
          },
          clues: [
            { say: "The line has a main verb: <i>est</i>.", eliminates: "videt" },
            { say: "It speaks of a thing, not of a man.", eliminates: "vīsus" }
          ],
          why: "<i>Vīsum</i> goes with a verb of going, <i>vīsū</i> with an adjective. <i>Iūcundum</i> is one: “pleasant to see”." },
        { id: "c38-dictu-7", type: "choice", shuffle: true, prompt: LATIN("a story pleasant to hear"),
          options: forms(["fābula iūcunda audītū", "fābula iūcunda audītum", "fābula iūcunda audīta", "fābulam iūcundam audit"]), answer: "fābula iūcunda audītū",
          whyNot: {
            "fābula iūcunda audītum": "With <b>-um</b> someone would have to go somewhere. Nobody goes.",
            "fābula iūcunda audīta": "“A pleasant story that was heard”: that tells what happened to it.",
            "fābulam iūcundam audit": "“He hears a pleasant story”: that is a whole sentence."
          },
          clues: [
            { say: "No one hears it yet.", eliminates: "fābulam iūcundam audit" },
            { say: "It does not say that the story was heard.", eliminates: "fābula iūcunda audīta" }
          ],
          why: "<i>Iūcunda</i> agrees with <i>fābula</i>, but the supine agrees with nothing: always <i>audītū</i>, “in the hearing”." },
        { id: "c38-dictu-8", type: "choice", shuffle: true, prompt: SUPU("recognōscō, recognōscere, recognōvī, recognitum"),
          options: forms(["recognitū", "recognitum", "recognitus", "recognōscere"]), answer: "recognitū",
          whyNot: {
            "recognitum": "That is the other supine. It follows a verb of going.",
            "recognitus": "That is a participle: “recognized”.",
            "recognōscere": "That is the infinitive. It is not made on the last part."
          },
          clues: [
            { say: "It is made on the last part of the entry.", eliminates: "recognōscere" },
            { say: "It describes no man.", eliminates: "recognitus" }
          ],
          why: "Take the last part, <i>recognitum</i>, and put <b>-ū</b> for <b>-um</b>: <i>facile recognitū</i>, “easy to recognize”." },
        { id: "c38-dictu-9", type: "choice", shuffle: true, prompt: LATIN("The speech is hard to hear."),
          options: forms(["Ōrātiō difficilis audītū est", "Ōrātiō difficilis audītum est", "Ōrātiō difficilis audīta est", "Ōrātiōnem difficilem audīmus"]), answer: "Ōrātiō difficilis audītū est",
          whyNot: {
            "Ōrātiō difficilis audītum est": "<b>-um</b> needs a verb of going, such as <i>venit</i>. Here stands <i>est</i>.",
            "Ōrātiō difficilis audīta est": "“A hard speech was heard”: that is a perfect passive.",
            "Ōrātiōnem difficilem audīmus": "“We are hearing a hard speech”: we are not named in the English."
          },
          clues: [
            { say: "The English does not name us.", eliminates: "Ōrātiōnem difficilem audīmus" },
            { say: "It does not say that it was heard.", eliminates: "Ōrātiō difficilis audīta est" }
          ],
          why: "“Hard in the hearing”: <i>difficilis</i> agrees with <i>ōrātiō</i>, and <i>audītū</i> stands beside it and never changes." },
        { id: "c38-dictu-10", type: "sentence", shuffle: true, prompt: FORMK_PROMPT,
          words: [n("Nihil", "nom", "nihil"), v("est", "sum", "there is"), REL("quod", "nom", "that", "Nihil"), pr("facile", "nom", "facilis", "easy"), T(SUPI("factū", "faciō", "to do")), P(sv("sit", "sum", "is"), ".")],
          translation: "There is nothing that is easy <b>to do</b>.",
          options: formkinds(), answer: "sup",
          whyNot: {
            ptc: "A participle beside <i>quod</i> would be <i>factum</i>, “done”.",
            inf: "The infinitive is <i>facere</i>, with <b>-re</b>.",
            fin: "The subjunctive of the clause is <i>sit</i>. <i>Factū</i> has no person."
          },
          clues: [
            { say: "The clause has its verb: <i>sit</i>.", eliminates: "fin" },
            { say: "<b>-ū</b> agrees with nothing here.", eliminates: "ptc" }
          ],
          why: "Beside <i>facile</i>, “easy”, the supine in <b>-ū</b>. And <i>nihil est quod</i> has its subjunctive: <i>sit</i>." },
        { id: "c38-dictu-11", type: "choice", shuffle: true, gap: true, prompt: "“The story is amazing <u>to tell</u>.”" + GAP_PROMPT,
          words: [n("Fābula", "nom", "fābula"), pr("mīrābilis", "nom", "mīrābilis", "amazing"), T(SUPI("nārrātū", "nārrō", "to tell")), P(v("est", "sum", "is"), ".")],
          translation: "The story is amazing <b>to tell</b>.",
          options: forms(["nārrātū", "nārrāta", "nārrātum", "nārrat"]), answer: "nārrātū",
          whyNot: {
            "nārrāta": "<i>Nārrāta est</i> is “was told”: “An amazing story was told.”",
            "nārrātum": "<b>-um</b> needs someone who goes to tell it: <i>nārrātum venit</i>.",
            "nārrat": "“He tells” is a verb with a person. The line has <i>est</i>."
          },
          clues: [
            { say: "It does not say that it was told.", eliminates: "nārrāta" },
            { say: "One main verb is enough.", eliminates: "nārrat" }
          ],
          why: "Amazing in what way? In the telling: <i>nārrātū</i>. The adjective agrees with <i>fābula</i>, the supine does not." },
        { id: "c38-dictu-12", type: "choice", shuffle: true, prompt: SAYS("Facile dictū, difficile factū"),
          options: meanings([["easyhard", "Easy to say, hard to do"], ["bothdone", "Soon said and soon done"], ["hedoes", "He says it, but does not do it"], ["orders", "Say it, but do not do it"]]), answer: "easyhard",
          whyNot: {
            bothdone: "<i>Difficile</i> is “hard”: only the first half is easy.",
            hedoes: "No person says or does anything: the two forms end in <b>-ū</b>.",
            orders: "There is no imperative: that would be <i>dīc!</i>"
          },
          clues: [
            { say: "It gives no order.", eliminates: "orders" },
            { say: "The two adjectives are opposites.", eliminates: "bothdone" }
          ],
          why: "Two adjectives, and beside each the supine that tells in what way: “in the saying”, “in the doing”." },
        { id: "c38-dictu-13", type: "choice", shuffle: true, prompt: "<i>Vīsum eunt</i>; <i>pulchrum vīsū</i>. How does English say both supines?",
          options: meanings([["withto", "With “to”: to see"], ["withby", "With “by”: by seeing"], ["withhave", "With “have”: have seen"], ["withwill", "With “will”: will see"]]), answer: "withto",
          whyNot: {
            withby: "“By” would tell how someone does a thing. Here it is what for, or in what way.",
            withhave: "“Have seen” is a perfect: <i>vīdērunt</i>.",
            withwill: "“Will see” is a future: <i>vidēbunt</i>."
          },
          clues: [
            { say: "Neither form tells of the past.", eliminates: "withhave" },
            { say: "Neither form tells of the future.", eliminates: "withwill" }
          ],
          why: "“They go to see”, “beautiful to see”: one “to” in English, two endings in Latin, each with a job of its own." },
        { id: "c38-dictu-14", type: "choice", shuffle: true, prompt: "“The tree fell and, amazing to say, it stands again.” What is “amazing to say”?",
          options: forms(["mīrābile dictū", "mīrābile dictum", "mīrābilis dictus", "mīrābilia dīcit"]), answer: "mīrābile dictū",
          whyNot: {
            "mīrābile dictum": "That is “an amazing word”, or a supine that has no verb of going.",
            "mīrābilis dictus": "That is a man who is “called amazing”.",
            "mīrābilia dīcit": "“He says amazing things”: nobody speaks in the story."
          },
          clues: [
            { say: "It names no man.", eliminates: "mīrābilis dictus" },
            { say: "It has no verb with a person.", eliminates: "mīrābilia dīcit" }
          ],
          why: "The storyteller breaks in: “amazing in the saying”. The neuter <i>mīrābile</i> speaks of the whole thing that happened." }
      ]
    },
    /* 10 ----------------------------------------------------------------- */
    {
      id: "c38-forms", n: 10, title: "One “To”, Many Forms", notebook: "c38-supines-2",
      blurb: "Petītum, petītū, petere, ut petat: which “to” is it?",
      briefing: [
        { mood: "wave", say: "English says “to see” everywhere: “I want to see”, “I come to see”, “sweet to see”. Latin has another form for each." },
        { mood: "think", say: "After “can” and “want” stands the infinitive: <i>vidēre volō</i>. It can be a subject too: <i>errāre facile est</i>." },
        { mood: "point", point: "notebook", say: "After a verb of going it is <i>vīsum</i> or <i>ut videam</i>. Beside an adjective it is <i>vīsū</i>. The Notebook has both supines." },
        { mood: "think", say: "And <i>vīsum</i> can be a participle, “seen”. Then it describes a noun and agrees with it: <i>equum vīsum</i>, <i>arborem vīsam</i>." },
        { mood: "search", say: "So look at the word that leads to the form: going, wanting, an adjective or a noun?" }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "vidēre volō: I want to see" },
          { k: "verb", text: "vīsum veniō: I come to see" },
          { k: "verb", text: "veniō ut videam: the same" },
          { k: "verb", text: "pulchrum vīsū: beautiful to see" },
          { k: "verb", text: "equum vīsum: the horse that was seen" }
        ]
      },
      questions: [
        { id: "c38-forms-1", type: "sentence", shuffle: true, prompt: FORMK_PROMPT,
          words: [n("Agrum", "acc", "ager", { g: "field" }), T(inf("vēndere", "vēndō", "to sell")), P(v("vult", "volō", "he wants"), ".")],
          translation: "He wants <b>to sell</b> the field.",
          options: formkinds(), answer: "inf",
          whyNot: {
            sup: "The supine is <i>vēnditum</i>, and it needs a verb of going. Here he only wants.",
            ptc: "The participle is <i>vēnditum</i>, “sold”. Nothing is sold yet.",
            fin: "The person stands in <i>vult</i>. <i>Vēndere</i> has none."
          },
          clues: [
            { say: "Wanting is no way of going.", eliminates: "sup" },
            { say: "Which word has the ending <b>-t</b>?", eliminates: "fin" }
          ],
          why: "<i>Vult</i>, “he wants”, goes on with an infinitive: <i>vēndere</i>. Its sign is <b>-re</b>." },
        { id: "c38-forms-2", type: "sentence", shuffle: true, prompt: FORMK_PROMPT,
          words: [v("Currunt", "currō", "they are running"), UT(), n("equōs", "acc", "equus"), P(T(sv("capiant", "capiō", "they may take")), ".")],
          translation: "They are running <b>to take</b> the horses.",
          options: formkinds(), answer: "fin",
          whyNot: {
            sup: "The supine is <i>captum</i>. It would stand without <i>ut</i>.",
            ptc: "A participle would be <i>captōs</i>: “the horses that were taken”.",
            inf: "The infinitive is <i>capere</i>. <i>Ut</i> never has one after it."
          },
          clues: [
            { say: "It has the ending of a person: <b>-nt</b>.", eliminates: "inf" },
            { say: "It does not describe the horses.", eliminates: "ptc" }
          ],
          why: "<i>Ut</i> opens a clause, and the clause needs a verb with a person: <i>capiant</i>, “so that they may take”." },
        { id: "c38-forms-3", type: "choice", shuffle: true, gap: true, prompt: "“I am going <u>to work</u> with my friends.”" + GAP_PROMPT,
          words: [x("Cum", "cum", "with"), AFTER(n("amīcīs", "abl", "amīcus", { g: "friends" }), "cum"), T(SUPI("labōrātum", "labōrō", "to work")), P(v("eō", "eō", "I am going"), ".")],
          translation: "I am going <b>to work</b> with my friends.",
          options: forms(["labōrātum", "labōrāre", "labōrem", "labōrō"]), answer: "labōrātum",
          whyNot: {
            "labōrāre": "“I want to work” has that form. After “I am going” it is another one.",
            "labōrem": "A subjunctive needs <i>ut</i> before it: <i>eō ut labōrem</i>.",
            "labōrō": "“I am working” is a second main verb. I am only on my way."
          },
          clues: [
            { say: "There is no <i>ut</i> in the line.", eliminates: "labōrem" },
            { say: "I have not begun yet.", eliminates: "labōrō" }
          ],
          why: "<i>Eō</i> is the verb of going. What for? <i>Labōrātum</i>, the supine: “to work”." },
        { id: "c38-forms-4", type: "choice", shuffle: true, prompt: WITH("Pācem petītum veniunt.", "ut"),
          options: forms(["Veniunt ut pācem petant", "Veniunt ut pācem petunt", "Veniunt ut pācem petītum", "Veniunt ut pāx petat"]), answer: "Veniunt ut pācem petant",
          whyNot: {
            "Veniunt ut pācem petunt": "<i>Petunt</i> is an indicative. A purpose with <i>ut</i> needs a subjunctive.",
            "Veniunt ut pācem petītum": "<i>Ut</i> needs a verb with a person. A supine has none.",
            "Veniunt ut pāx petat": "Then the peace would do the asking. They ask, and for peace."
          },
          clues: [
            { say: "Who asks? More than one.", eliminates: "Veniunt ut pāx petat" },
            { say: "After <i>ut</i> there must be a person in the ending.", eliminates: "Veniunt ut pācem petītum" }
          ],
          why: "“They come to ask for peace.” The supine says it in one word, <i>ut</i> with a subjunctive: “so that they may ask for peace”." },
        { id: "c38-forms-5", type: "choice", shuffle: true, prompt: "<i>Librum lēctum it.</i> Which line tells it in the past?",
          options: forms(["Librum lēctum iit", "Librum lēgisse it", "Librum lēgit et it", "Librum legere iit"]), answer: "Librum lēctum iit",
          whyNot: {
            "Librum lēgisse it": "“To have read” with a present does not make a past.",
            "Librum lēgit et it": "“He read a book and is going”: that is no purpose.",
            "Librum legere iit": "The verb is right. But after “he went” no infinitive tells what for."
          },
          clues: [
            { say: "<i>It</i> is a present: it must change.", eliminates: "Librum lēgisse it" },
            { say: "There was no “and”.", eliminates: "Librum lēgit et it" }
          ],
          why: "Only the main verb changes: <i>it</i>, “he goes”, <i>iit</i>, “he went”. A supine is the same in every tense." },
        { id: "c38-forms-6", type: "choice", shuffle: true, prompt: "In which of these is “to” a supine in <b>-um</b>?",
          options: meanings([["comes", "She comes to sing"], ["wishes", "She wants to sing"], ["sweet", "It is sweet to sing"], ["orders", "She tells them to sing"]]), answer: "comes",
          whyNot: {
            wishes: "After “wants” stands an infinitive: <i>vult</i> and <b>-re</b>.",
            sweet: "To sing is the thing that is sweet: a subject, so an infinitive.",
            orders: "“Tells them to” is <i>imperat ut</i> with a subjunctive."
          },
          clues: [
            { say: "It is nothing that anyone tells another to do.", eliminates: "orders" },
            { say: "It is nothing that she only wants.", eliminates: "wishes" }
          ],
          why: "“Comes” is the verb of going, and “to sing” tells what for. That is the job of the supine in <b>-um</b>." },
        { id: "c38-forms-7", type: "choice", shuffle: true, prompt: "“They wish to sell it.” Which form is “to sell”?",
          options: forms(["vēndere", "vēnditum", "vēnditū", "vēndant"]), answer: "vēndere",
          whyNot: {
            "vēnditum": "That would follow “they come” or “they go”.",
            "vēnditū": "That would stand beside an adjective: “easy to sell”.",
            "vēndant": "That needs <i>ut</i>: “so that they may sell it”."
          },
          clues: [
            { say: "Nobody goes anywhere.", eliminates: "vēnditum" },
            { say: "There is no adjective such as “easy”.", eliminates: "vēnditū" }
          ],
          why: "<i>Id vēndere volunt</i>: after a verb of wishing Latin has the infinitive, as English does." },
        { id: "c38-forms-8", type: "sentence", shuffle: true, prompt: WORDEN_PROMPT,
          words: [n("Fīliī", "nom", "fīlius", { g: "sons" }), n("cōnsilium", "acc", "cōnsilium", { g: "advice" }), T(SUPI("captum", "capiō", "take")), P(v("eunt", "eō", "are going"), ".")],
          translation: "The sons are going <b>to take</b> advice.",
          options: meanings([["totake", "to take"], ["taken", "taken"], ["taking", "while taking"], ["theytake", "they take"]]), answer: "totake",
          whyNot: {
            taken: "“Taken” would describe the advice. But they do not have it yet.",
            taking: "“While taking” is <i>capientēs</i>, more than one.",
            theytake: "“They take” is <i>capiunt</i>."
          },
          clues: [
            { say: "It has no ending for “they”.", eliminates: "theytake" },
            { say: "They are still on their way.", eliminates: "taking" }
          ],
          why: "<i>Eunt</i> is the verb of going. So <i>captum</i> is a supine, and <i>cōnsilium</i> its object: “to take advice”." },
        { id: "c38-forms-9", type: "choice", shuffle: true, prompt: SUPU("ūtor, ūtī, ūsus sum"),
          options: forms(["ūsū", "ūsum", "ūsus", "ūtī"]), answer: "ūsū",
          whyNot: {
            "ūsum": "That is the other supine, for a verb of going.",
            "ūsus": "That is the participle: “having used”.",
            "ūtī": "That is the infinitive, “to use”."
          },
          clues: [
            { say: "It is made on the third part of the entry.", eliminates: "ūtī" },
            { say: "No verb of going stands there.", eliminates: "ūsum" }
          ],
          why: "A deponent makes its supines on <i>ūsus sum</i>: <i>ūsum</i> and <i>ūsū</i>. <i>Facile ūsū</i>, “easy to use”." },
        { id: "c38-forms-10", type: "sentence", shuffle: true, prompt: WHERE_PROMPT,
          words: [TO(n("Rōmam", "acc", "Rōma")), T(n("lūdōs", "acc", "lūdus", { g: "games" })), SUPI("vīsum", "videō", "to see"), P(v("eō", "eō", "I am going"), ".")],
          translation: "I am going to Rome to see <b>the games</b>.",
          options: times4(), answer: "obj",
          whyNot: {
            long: "No hours or years are named.",
            when: "That would be an ablative: <i>lūdīs</i>.",
            place: "The place is <i>Rōmam</i>, a city. Both words are accusatives, but only one is a place."
          },
          clues: [
            { say: "Where am I going? Another word says it.", eliminates: "place" },
            { say: "It counts no time.", eliminates: "long" }
          ],
          why: "Two accusatives: <i>Rōmam</i> tells to where, <i>lūdōs</i> is the object of <i>vīsum</i>, the thing that I want to see." },
        { id: "c38-forms-11", type: "choice", shuffle: true, gap: true, prompt: "“He reads the book <u>sent</u> by him.”" + GAP_PROMPT,
          words: [n("Librum", "acc", "liber"), AB("ab"), AFTER(pr("eō", "abl", "is", "him"), "ab"), T(pc("missum", "acc", "mittō", "sent", "Librum")), P(v("legit", "legō", "he reads"), ".")],
          translation: "He reads the book <b>sent</b> by him.",
          options: forms(["missum", "missus", "mittere", "missam"]), answer: "missum",
          whyNot: {
            "missus": "That is a nominative: then the reader himself would have been sent.",
            "mittere": "“To send” describes no book.",
            "missam": "That is feminine. <i>Liber</i> is masculine."
          },
          clues: [
            { say: "It describes the book.", eliminates: "mittere" },
            { say: "The one who reads was not sent.", eliminates: "missus" }
          ],
          why: "<i>Missum</i> looks like a supine, but <i>legit</i> is no verb of going. Here it is a participle and agrees with <i>librum</i>." },
        { id: "c38-forms-12", type: "choice", shuffle: true, prompt: "Which of these forms changes its ending to agree with a noun?",
          options: meanings([["partic", "Only the participle"], ["supin", "Only the supine"], ["infin", "Only the infinitive"], ["allthree", "All three of them"]]), answer: "partic",
          whyNot: {
            supin: "<i>Pācem petītum</i>: the supine stays as it is beside a feminine noun.",
            infin: "<i>Petere</i> is always <i>petere</i>.",
            allthree: "Two of them never look at a noun at all."
          },
          clues: [
            { say: "The one in <b>-re</b> never changes.", eliminates: "infin" },
            { say: "The one with a verb of going never changes.", eliminates: "supin" }
          ],
          why: "<i>Liber missus, litterae missae, dōnum missum</i>: a participle is an adjective too. Supine and infinitive are nouns." },
        { id: "c38-forms-13", type: "choice", shuffle: true, gap: true, prompt: "“He goes out <u>to see</u> the sun.”" + GAP_PROMPT,
          words: [v("Exit", "exeō", "he goes out"), UT(), n("sōlem", "acc", "sōl"), P(T(sv("videat", "videō", "he may see")), ".")],
          translation: "He goes out <b>to see</b> the sun.",
          options: forms(["videat", "vīsum", "vidēre", "videt"]), answer: "videat",
          whyNot: {
            "vīsum": "The supine would do without <i>ut</i>: <i>Exit sōlem vīsum.</i>",
            "vidēre": "Never an infinitive after <i>ut</i>.",
            "videt": "“He sees” is a fact. He has not seen it yet."
          },
          clues: [
            { say: "He is still on his way.", eliminates: "videt" },
            { say: "After <i>ut</i> the verb needs a person.", eliminates: "vidēre" }
          ],
          why: "Two ways to tell a purpose, and here <i>ut</i> has chosen: a subjunctive, <i>videat</i>, “so that he may see”." },
        { id: "c38-forms-14", type: "choice", shuffle: true, gap: true, prompt: "“<u>To err</u> is easy.”" + GAP_PROMPT,
          words: [T(inf("Errāre", "errō", "to err")), pr("facile", "nom", "facilis", "easy"), P(v("est", "sum", "is"), ".")],
          translation: "<b>To err</b> is easy.",
          options: forms(["Errāre", "Errātū", "Errātum", "Errat"]), answer: "Errāre",
          whyNot: {
            "Errātū": "<b>-ū</b> tells in what way another thing is easy. Here no other thing is named.",
            "Errātum": "<b>-um</b> needs a verb of going. Here stands <i>est</i>.",
            "Errat": "“He errs” is a sentence of its own."
          },
          clues: [
            { say: "The line has its verb: <i>est</i>.", eliminates: "Errat" },
            { say: "Nobody goes anywhere.", eliminates: "Errātum" }
          ],
          why: "What is easy? “To err” itself: it is the subject, so it is the infinitive. <i>Facile dictū</i> needs a “this” that is easy." }
      ]
    },
    /* 11 ----------------------------------------------------------------- */
    {
      id: "c38-acts", n: 11, title: "Six New Verbs", notebook: "c38-supines",
      blurb: "Impediō, metuō, queror, recognōscō, suspendō, vēndō.",
      briefing: [
        { mood: "wave", say: "Six new verbs. Two have a word you know inside: <i>impediō</i> puts something at your feet, <i>pedēs</i>; <i>recognōscō</i> is “know again”." },
        { mood: "think", say: "<i>Vēndō</i> is made of <i>dō</i>, and you see it in the past: <i>vēndō, vēndidī, vēnditum</i>. The horse is given for money: sold." },
        { mood: "think", say: "<i>Queror</i> is a deponent: <i>querī, questus sum</i>. Mind its neighbor <i>quaerō</i>, “seek, ask”. One complains, the other asks." },
        { mood: "think", say: "<i>Metuō</i> is <i>timeō</i> in another conjugation: <i>metuit</i>, but <i>timet</i>. It has no fourth part, so it has no supine." },
        { mood: "search", say: "<i>Suspendō</i> hangs something up. A word or a deed can hang too: then it is broken off, “interrupted”." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "impediō: hinder; metuō: fear" },
          { k: "verb", text: "queror, querī, questus sum: complain" },
          { k: "verb", text: "recognōscō: recognize, know again" },
          { k: "verb", text: "suspendō: hang up; interrupt" },
          { k: "verb", text: "vēndō, vēndidī, vēnditum: sell" }
        ]
      },
      questions: [
        { id: "c38-acts-1", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [n("Vincula", "nom", "vinculum", { g: "chains" }), n("pedēs", "acc", "pēs", { g: "feet" }), P(T(vq("impediunt", "impediō", "impede, hinder, prevent")), ".")],
          translation: "The chains <b>hinder</b> his feet.",
          options: meanings([["hinder", "hinder"], ["wash", "wash"], ["free", "set free"], ["move", "move"]]), answer: "hinder",
          whyNot: {
            wash: "Chains wash nothing. Think of what they do to someone who wants to walk.",
            free: "“Set free” is <i>līberō</i>. Chains do the opposite.",
            move: "“Move” is <i>moveō</i>. With chains the feet can hardly move."
          },
          clues: [
            { say: "Can one walk well in chains?", eliminates: "free" },
            { say: "No water is there.", eliminates: "wash" }
          ],
          why: "<i>In</i> and <i>pedēs</i> sit in the verb: something gets in the way of the feet. So <i>impediō</i> is “hinder, prevent”." },
        { id: "c38-acts-2", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [n("Discipulī", "nom", "discipulus", { g: "students" }), x("dē", "dē", "about"), AFTER(n("labōre", "abl", "labor", { g: "work" }), "dē"), P(T(vq("queruntur", "queror", "complain, lament", "deponent")), ".")],
          translation: "The students <b>complain</b> about the work.",
          options: meanings([["complain", "complain"], ["ask", "ask"], ["laugh", "laugh"], ["speak", "speak"]]), answer: "complain",
          whyNot: {
            ask: "“They ask” is <i>quaerunt</i>, with <b>-ae-</b> and an active ending.",
            laugh: "“They laugh” is <i>rīdent</i>.",
            speak: "“They speak” is <i>loquuntur</i>, a deponent too."
          },
          clues: [
            { say: "The stem is <i>quer-</i>, not <i>quaer-</i>.", eliminates: "ask" },
            { say: "They do not like the work.", eliminates: "laugh" }
          ],
          why: "<i>Queror</i> is a deponent: passive endings, active sense. <i>Dē</i> tells what they complain about." },
        { id: "c38-acts-3", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [n("Dōna", "acc", "dōnum", { g: "gifts" }), IN("in", "on"), AFTER(n("arbore", "abl", "arbor"), "in"), P(T(vq("suspendunt", "suspendō", "hang up, suspend; interrupt")), ".")],
          translation: "They <b>hang up</b> the gifts on a tree.",
          options: meanings([["hangup", "hang up"], ["lookfor", "look for"], ["find", "find"], ["leave", "leave"]]), answer: "hangup",
          whyNot: {
            lookfor: "“They look for” is <i>quaerunt</i>.",
            find: "“They find” is <i>inveniunt</i>. Here they put something on the tree.",
            leave: "“They leave” is <i>relinquunt</i>. English has the word “suspend” from this verb."
          },
          clues: [
            { say: "The gifts were not on the tree before.", eliminates: "find" },
            { say: "They have the gifts in their hands.", eliminates: "lookfor" }
          ],
          why: "The gifts hang down from the tree. A speech can “hang” too, when it is broken off: so <i>suspendō</i> is also “interrupt”." },
        { id: "c38-acts-4", type: "choice", shuffle: true, gap: true, prompt: "“The farmers do not <u>sell</u> their horses.”" + WORD_PROMPT,
          words: [n("Agricolae", "nom", "agricola"), n("equōs", "acc", "equus", { g: "horses" }), NON(), P(T(v("vēndunt", "vēndō", "they sell")), ".")],
          translation: "The farmers do not <b>sell</b> their horses.",
          options: forms(["vēndunt", "veniunt", "vincunt", "vident"]), answer: "vēndunt",
          whyNot: {
            "veniunt": "<i>Veniunt</i> is “they come”, from <i>veniō</i>.",
            "vincunt": "<i>Vincunt</i> is “they conquer”, from <i>vincō</i>.",
            "vident": "<i>Vident</i> is “they see”, from <i>videō</i>."
          },
          clues: [
            { say: "Money comes into it: nobody goes anywhere.", eliminates: "veniunt" },
            { say: "There is no war here.", eliminates: "vincunt" }
          ],
          why: "<i>Vēndō</i> has <i>dō</i> inside: to give a thing for money, “sell”. Its parts show it: <i>vēndidī, vēnditum</i>." },
        { id: "c38-acts-5", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [n("Frātrēs", "nom", "frāter"), n("vōcem", "acc", "vōx"), A(pr("meam", "acc", "meus", "my"), "vōcem"), P(T(vq("recognōscunt", "recognōscō", "recognize, recollect")), ".")],
          translation: "My brothers <b>recognize</b> my voice.",
          options: meanings([["knowagain", "recognize"], ["forget", "forget"], ["dread", "fear"], ["laughat", "laugh at"]]), answer: "knowagain",
          whyNot: {
            forget: "That is the opposite: <i>re-</i> is “again”, and <i>cognōscō</i> “get to know”.",
            dread: "“Fear” is <i>timeō</i> or <i>metuō</i>.",
            laughat: "“Laugh at” is <i>rīdeō</i>."
          },
          clues: [
            { say: "<i>Cognōscō</i> is inside: it has to do with knowing.", eliminates: "laughat" },
            { say: "<i>Re-</i> is “again”.", eliminates: "forget" }
          ],
          why: "<i>Re-</i>, “again”, and <i>cognōscō</i>, “get to know”: they know the voice again. That is “recognize”." },
        { id: "c38-acts-6", type: "choice", shuffle: true, prompt: MEANS("metuō"),
          options: meanings([["dread", "fear, dread"], ["measure", "measure"], ["change", "change"], ["promise", "promise"]]), answer: "dread",
          whyNot: {
            measure: "No Latin word you know says that. Think of <i>metus</i>, “fear”.",
            change: "“Change” is <i>mūtō</i>.",
            promise: "“Promise” is <i>prōmittō</i>."
          },
          clues: [
            { say: "The noun <i>metus</i> belongs to it.", eliminates: "measure" },
            { say: "It is no <i>mūtō</i>.", eliminates: "change" }
          ],
          why: "<i>Metus</i> is “fear”, <i>metuō</i> “I fear”. With a dative it is “be afraid for”: <i>tibi metuō</i>." },
        { id: "c38-acts-7", type: "choice", shuffle: true, prompt: SAYSEN("vēndō", "I have sold"),
          options: forms(["vēndidī", "vēndideram", "vēndēbam", "vēndam"]), answer: "vēndidī",
          whyNot: {
            "vēndideram": "That is “I had sold”, one step further back.",
            "vēndēbam": "That is “I was selling”.",
            "vēndam": "That is “I will sell”, or “I may sell”."
          },
          clues: [
            { say: "It is over, not still to come.", eliminates: "vēndam" },
            { say: "“Have”, not “had”.", eliminates: "vēndideram" }
          ],
          why: "<i>Dō</i> has the perfect <i>dedī</i>. Inside <i>vēndō</i> it becomes <i>-didī</i>: <i>vēndidī</i>, “I have sold” or “I sold”." },
        { id: "c38-acts-8", type: "choice", shuffle: true, prompt: SAYSEN("metuō", "they fear"),
          options: forms(["metuunt", "metuent", "metuant", "metuērunt"]), answer: "metuunt",
          whyNot: {
            "metuent": "That is “they will fear”: the future of the third conjugation has an <b>-e-</b>.",
            "metuant": "That is a subjunctive, with an <b>-a-</b>: “they may fear”.",
            "metuērunt": "That is “they feared” or “they have feared”."
          },
          clues: [
            { say: "They fear now.", eliminates: "metuērunt" },
            { say: "It is a plain fact.", eliminates: "metuant" }
          ],
          why: "Third conjugation: the ending is <b>-unt</b>. The stem has a <b>u</b> of its own, so you see two: <i>metuunt</i>." },
        { id: "c38-acts-9", type: "choice", shuffle: true, prompt: SAYSEN("queror", "you (sg.) complain"),
          options: forms(["quereris", "querēris", "queritur", "queriminī"]), answer: "quereris",
          whyNot: {
            "querēris": "With a long <b>ē</b> it is the future: “you (sg.) will complain”.",
            "queritur": "That is “he / she complains”.",
            "queriminī": "That is “you (pl.) complain”, more than one."
          },
          clues: [
            { say: "Only one is spoken to.", eliminates: "queriminī" },
            { say: "The ending for “you (sg.)” is <b>-ris</b>.", eliminates: "queritur" }
          ],
          why: "Third conjugation: before <b>-ris</b> the vowel is a short <b>e</b>, <i>quereris</i>. The long one is the future." },
        { id: "c38-acts-10", type: "choice", shuffle: true, prompt: SAYS("Dōna suspēnsa sunt"),
          options: meanings([["hung", "The gifts have been hung up"], ["theyhung", "They have hung up the gifts"], ["willhang", "The gifts will be hung up"], ["sold", "The gifts have been sold"]]), answer: "hung",
          whyNot: {
            theyhung: "That is active: <i>dōna suspendērunt</i>.",
            willhang: "“Will be hung up” is <i>suspendentur</i>.",
            sold: "“Sold” is <i>vēndita</i>, from <i>vēndō</i>."
          },
          clues: [
            { say: "The gifts are the subject and do nothing.", eliminates: "theyhung" },
            { say: "Which verb has <i>suspēns-</i>?", eliminates: "sold" }
          ],
          why: "<i>Suspēnsa sunt</i> is the perfect passive of <i>suspendō</i>: “have been hung up”. The participle agrees with <i>dōna</i>." },
        { id: "c38-acts-11", type: "choice", shuffle: true, gap: true, prompt: "“Nothing <u>hinders</u> us.”" + GAP_PROMPT,
          words: [n("Nihil", "nom", "nihil"), pr("nōs", "acc", "ego", "us"), P(T(v("impedit", "impediō", "hinders")), ".")],
          translation: "Nothing <b>hinders</b> us.",
          options: forms(["impedit", "impediunt", "impediet", "impediat"]), answer: "impedit",
          whyNot: {
            "impediunt": "That is “they hinder”. <i>Nihil</i> is singular.",
            "impediet": "That is “will hinder”, with an <b>-e-</b>.",
            "impediat": "That would follow <i>nihil est quod</i>: “there is nothing that hinders us”."
          },
          clues: [
            { say: "It is a plain fact, no clause with “that”.", eliminates: "impediat" },
            { say: "<i>Nihil</i> is one thing.", eliminates: "impediunt" }
          ],
          why: "Fourth conjugation, present: <i>impedit</i>. <i>Nihil</i> is the subject, and <i>nōs</i> the object." },
        { id: "c38-acts-12", type: "choice", shuffle: true, gap: true, prompt: "“I <u>recognized</u> the old book.”" + GAP_PROMPT,
          words: [n("Librum", "acc", "liber"), A(pr("antīquum", "acc", "antīquus", "old"), "Librum"), P(T(v("recognōvī", "recognōscō", "I recognized")), ".")],
          translation: "I <b>recognized</b> the old book.",
          options: forms(["recognōvī", "recognōvit", "recognōscō", "recognōscam"]), answer: "recognōvī",
          whyNot: {
            "recognōvit": "That is “he / she recognized”. The English says “I”.",
            "recognōscō": "That is “I recognize”, now.",
            "recognōscam": "That is “I will recognize”."
          },
          clues: [
            { say: "The subject is “I”.", eliminates: "recognōvit" },
            { say: "It has happened already.", eliminates: "recognōscam" }
          ],
          why: "The perfect is <i>recognōv-</i>, without <b>-sc-</b>: <i>recognōvī</i>, “I recognized”, as in <i>cognōvī</i>." },
        { id: "c38-acts-13", type: "choice", shuffle: true, gap: true, prompt: "“I am afraid <u>for you (sg.)</u>.”" + WORD_PROMPT,
          words: [T(GOES(pr("Tibi", "dat", "tū", "for you (sg.)"), "metuō")), P(v("metuō", "metuō", "I am afraid"), ".")],
          translation: "I am afraid <b>for you (sg.)</b>.",
          options: forms(["Tibi", "Tē", "Tū", "Tēcum"]), answer: "Tibi",
          whyNot: {
            "Tē": "<i>Tē metuō</i> is “I fear you (sg.)”. Then you (sg.) would be the danger.",
            "Tū": "<i>Tū</i> is a subject. The subject here is “I”.",
            "Tēcum": "“With you (sg.)”: then you (sg.) would be afraid too."
          },
          clues: [
            { say: "The verb says “I”.", eliminates: "Tū" },
            { say: "You (sg.) are not the one I fear.", eliminates: "Tē" }
          ],
          why: "The dative names the one for whose good I fear: <i>tibi metuō</i>. The accusative names what I fear." },
        { id: "c38-acts-14", type: "choice", shuffle: true, prompt: SAYS("Nē querāmur!"),
          options: meanings([["letus", "Let us not complain!"], ["donot", "Do not complain about us!"], ["wenot", "We are not complaining about it!"], ["whynot", "Why do we not complain?"]]), answer: "letus",
          whyNot: {
            donot: "That goes to others: <i>nōlī querī!</i> Here the ending is “we”.",
            wenot: "A fact would have <i>nōn querimur</i>.",
            whynot: "No question word stands there, and <i>nē</i> does not ask."
          },
          clues: [
            { say: "The ending <b>-mur</b> is “we”.", eliminates: "donot" },
            { say: "It is no question.", eliminates: "whynot" }
          ],
          why: "<i>Querāmur</i> has the <b>-ā-</b> of the subjunctive: “let us”, and <i>nē</i> says “not”. It is what we tell ourselves." }
      ]
    },
    /* 12 ----------------------------------------------------------------- */
    {
      id: "c38-words", n: 12, title: "The Other New Words", notebook: "c38-reference",
      blurb: "Arbor, opus, pēs, odium, dolor, etsī, ergā, libenter …",
      briefing: [
        { mood: "wave", say: "Eight nouns are new. <i>Arbor</i> looks like <i>labor</i>, but it is feminine, as trees are in Latin: <i>haec arbor</i>." },
        { mood: "think", say: "Two words are neuter: <i>opus, operis</i> and <i>odium</i>. <i>Pēs, pedis</i> is the foot: you have it in “pedal”. A <i>sator</i> plants, or founds a city." },
        { mood: "think", say: "<i>Fīrmus</i> is “strong”, and with <i>in-</i> it is the opposite: <i>īnfīrmus</i>, “weak”. <i>Sublīmis</i> is high up, <i>prīstinus</i> is how it was before." },
        { mood: "think", say: "<i>Etsī</i> is <i>et</i> and <i>sī</i>, “even if”. <i>Libenter</i> is “gladly”: you do it because you like to." },
        { mood: "search", say: "<i>Ergā</i>, “toward”, has an accusative and only speaks of feelings. For a way you go it is <i>ad</i>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "arbor, arboris, f.: tree" },
          { k: "nom", text: "opus, operis, n.: work, task" },
          { k: "nom", text: "pēs, pedis, m.: foot" },
          { k: "acc", text: "ergā frātrem: toward a brother" },
          { k: "verb", text: "etsī difficile est: even if it is hard" }
        ]
      },
      questions: [
        { id: "c38-words-1", type: "choice", shuffle: true, gap: true, prompt: "“This <u>tree</u> is mine.”" + WORD_PROMPT,
          words: [A(pr("Haec", "nom", "hic", "this"), "arbor"), T(n("arbor", "nom", "arbor")), pr("mea", "nom", "meus", "mine"), P(v("est", "sum", "is"), ".")],
          translation: "This <b>tree</b> is mine.",
          options: forms(["arbor", "labor", "soror", "ōrātiō"]), answer: "arbor",
          whyNot: {
            "labor": "<i>Labor</i> is “work”, and it is masculine: <i>hic labor meus</i>.",
            "soror": "<i>Soror</i> is “sister”.",
            "ōrātiō": "<i>Ōrātiō</i> is “speech”. It is feminine too."
          },
          clues: [
            { say: "It is no person.", eliminates: "soror" },
            { say: "<i>Haec … mea</i> must agree: the word is feminine.", eliminates: "labor" }
          ],
          why: "<i>Arbor, arboris</i> is feminine, though it ends like <i>labor</i>. So it is <i>haec arbor mea</i>." },
        { id: "c38-words-2", type: "choice", shuffle: true, gap: true, prompt: "“There is no <u>hatred</u> between us.”" + WORD_PROMPT,
          words: [A(pr("Nūllum", "nom", "nūllus", "no"), "odium"), T(n("odium", "nom", "odium")), x("inter", "inter", "between"), AFTER(pr("nōs", "acc", "ego", "us"), "inter"), P(v("est", "sum", "there is"), ".")],
          translation: "There is no <b>hatred</b> between us.",
          options: forms(["odium", "ōtium", "opus", "bellum"]), answer: "odium",
          whyNot: {
            "ōtium": "<i>Ōtium</i> with a <b>t</b> is “leisure, peace”. One letter makes the difference.",
            "opus": "That is “work, task”: <i>opus, operis</i>.",
            "bellum": "<i>Bellum</i> is “war”. Hatred can lead to it."
          },
          clues: [
            { say: "It is a feeling, not a task.", eliminates: "opus" },
            { say: "Nobody fights here.", eliminates: "bellum" }
          ],
          why: "<i>Odium</i>, “hatred”, is a neuter of the second declension: <i>nūllum odium</i>." },
        { id: "c38-words-3", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [n("Mātris", "gen", "māter"), T(n("dolor", "nom", "dolor")), pr("magnus", "nom", "magnus", "great"), P(v("erat", "sum", "was"), ".")],
          translation: "The mother’s <b>grief</b> was great.",
          options: meanings([["sorrow", "grief"], ["joy", "joy"], ["house", "house"], ["gift", "gift"]]), answer: "sorrow",
          whyNot: {
            joy: "“Joy” is the opposite. English has “condolence” from this word.",
            house: "“House” is <i>domus</i> or <i>casa</i>.",
            gift: "“Gift” is <i>dōnum</i>."
          },
          clues: [
            { say: "It is nothing that one can touch.", eliminates: "house" },
            { say: "It is no happy word.", eliminates: "joy" }
          ],
          why: "<i>Dolor, dolōris</i> is any pain, of the body or of the heart. Of the heart English says “grief”." },
        { id: "c38-words-4", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [n("Iūdex", "nom", "iūdex"), A(pr("magnam", "acc", "magnus", "great"), "dignitātem"), T(n("dignitātem", "acc", "dignitās")), P(v("habet", "habeō", "has"), ".")],
          translation: "The judge has great <b>prestige</b>.",
          options: meanings([["standing", "prestige"], ["wealth", "wealth"], ["fear", "fear"], ["age", "age"]]), answer: "standing",
          whyNot: {
            wealth: "“Wealth” is <i>dīvitiae</i>. One can be poor and have this.",
            fear: "“Fear” is <i>metus</i>.",
            age: "“Age” is <i>aetās</i>. English has “dignity” from the word here."
          },
          clues: [
            { say: "It is not counted in years.", eliminates: "age" },
            { say: "It is not counted in money.", eliminates: "wealth" }
          ],
          why: "<i>Dignitās</i> is what a <i>dignus</i> has, one who is “worthy”: merit, prestige, dignity." },
        { id: "c38-words-5", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [n("Poēta", "nom", "poēta"), A(pr("longum", "acc", "longus", "long"), "opus"), T(n("opus", "acc", "opus")), P(v("scrībit", "scrībō", "is writing"), ".")],
          translation: "The poet is writing a long <b>work</b>.",
          options: meanings([["labor", "work"], ["help", "help"], ["mouth", "mouth"], ["speech", "speech"]]), answer: "labor",
          whyNot: {
            help: "“Help” is <i>ops</i>, and its accusative is <i>opem</i>.",
            mouth: "“Mouth” is <i>ōs, ōris</i>.",
            speech: "“Speech” is <i>ōrātiō</i>. A poet writes a poem."
          },
          clues: [
            { say: "One can write it.", eliminates: "mouth" },
            { say: "The poet does not speak it to the people.", eliminates: "speech" }
          ],
          why: "A work that someone makes, or a task: <i>opus, operis</i>, n. Artists still number their works with it: “opus 5”." },
        { id: "c38-words-6", type: "choice", shuffle: true, gap: true, prompt: "“All heard his <u>speech</u>.”" + WORD_PROMPT,
          words: [T(n("Ōrātiōnem", "acc", "ōrātiō")), pr("eius", "gen", "is", "his"), pr("omnēs", "nom", "omnis", "all"), P(v("audīvērunt", "audiō", "heard"), ".")],
          translation: "All heard his <b>speech</b>.",
          options: forms(["Ōrātiōnem", "Ōrātōrem", "Sorōrem", "Uxōrem"]), answer: "Ōrātiōnem",
          whyNot: {
            "Ōrātōrem": "<i>Ōrātor</i> is the one who speaks, “the speaker”.",
            "Sorōrem": "<i>Soror</i> is “sister”.",
            "Uxōrem": "<i>Uxor</i> is “wife”."
          },
          clues: [
            { say: "It is a thing, not one of his family.", eliminates: "Sorōrem" },
            { say: "It is not the one who speaks.", eliminates: "Ōrātōrem" }
          ],
          why: "<i>Ōrātiō, ōrātiōnis</i>, f., is what the <i>ōrātor</i> holds: a speech." },
        { id: "c38-words-7", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [n("Puella", "nom", "puella"), T(n("pedem", "acc", "pēs")), IN("in", "in"), AFTER(n("aquā", "abl", "aqua"), "in"), P(v("tenet", "teneō", "holds"), ".")],
          translation: "The girl holds her <b>foot</b> in the water.",
          options: meanings([["below", "foot"], ["hand", "hand"], ["head", "head"], ["voice", "voice"]]), answer: "below",
          whyNot: {
            hand: "“Hand” is <i>manus</i>.",
            head: "“Head” is <i>caput</i>.",
            voice: "“Voice” is <i>vōx</i>."
          },
          clues: [
            { say: "It is something that can get wet.", eliminates: "voice" },
            { say: "It is not the part one thinks with.", eliminates: "head" }
          ],
          why: "<i>Pēs, pedis</i>, m.: “lower leg, foot”. You see it in “pedal”, and in <i>impediō</i>, “hinder”." },
        { id: "c38-words-8", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [T(n("Sator", "nom", "sator")), n("arborēs", "acc", "arbor"), A(pr("suās", "acc", "suus", "his own"), "arborēs"), P(v("amat", "amō", "loves"), ".")],
          translation: "The <b>planter</b> loves his own trees.",
          options: meanings([["grower", "planter"], ["writer", "writer"], ["judge", "judge"], ["soldier", "soldier"]]), answer: "grower",
          whyNot: {
            writer: "“Writer” is <i>scrīptor</i>. The ending <b>-tor</b> is the same: one who does it.",
            judge: "“Judge” is <i>iūdex</i>.",
            soldier: "“Soldier” is <i>mīles</i>."
          },
          clues: [
            { say: "What does he have to do with trees?", eliminates: "judge" },
            { say: "Nothing here speaks of an army.", eliminates: "soldier" }
          ],
          why: "<b>-tor</b> is “one who does it”: a <i>sator</i> plants or sows. Of a city or a family he is the “founder, father”." },
        { id: "c38-words-9", type: "choice", shuffle: true, prompt: "Which word is the opposite of <i>fīrmus</i>?",
          options: forms(["īnfīrmus", "fortis", "gravis", "certus"]), answer: "īnfīrmus",
          whyNot: {
            "fortis": "<i>Fortis</i>, “strong, brave”, is nearly the same as <i>fīrmus</i>.",
            "gravis": "<i>Gravis</i> is “heavy, serious”.",
            "certus": "<i>Certus</i> is “sure, certain”."
          },
          clues: [
            { say: "It does not mean “brave”.", eliminates: "fortis" },
            { say: "It has nothing to do with weight.", eliminates: "gravis" }
          ],
          why: "<i>In-</i> says “not”, and before <b>f</b> its <b>i</b> is long: <i>īnfīrmus</i>, “not strong, weak”. English has “infirm”." },
        { id: "c38-words-10", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [n("Urbs", "nom", "urbs"), x("inter", "inter", "between"), T(A(pr("sublīmēs", "acc", "sublīmis", "elevated, lofty; heroic, noble"), "montēs")), AFTER(n("montēs", "acc", "mōns"), "inter"), P(v("est", "sum", "is"), ".")],
          translation: "The city lies between <b>lofty</b> mountains.",
          options: meanings([["highup", "lofty"], ["low", "low"], ["narrow", "narrow"], ["old", "old"]]), answer: "highup",
          whyNot: {
            low: "“Low” is <i>humilis</i>, near the ground, <i>humus</i>. This is the opposite.",
            narrow: "The word tells of up and down, not of wide and narrow.",
            old: "“Old” is <i>antīquus</i>. All mountains are."
          },
          clues: [
            { say: "It does not count the years.", eliminates: "old" },
            { say: "Think of what makes a mountain a mountain.", eliminates: "low" }
          ],
          why: "<i>Sublīmis</i> is raised high: a mountain, but a deed or a poem too. Then English says “heroic, noble”." },
        { id: "c38-words-11", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [n("Rēx", "nom", "rēx"), n("fortūnam", "acc", "fortūna", { g: "fortune" }), T(A(pr("prīstinam", "acc", "prīstinus", "ancient; former, previous"), "fortūnam")), P(v("petit", "petō", "seeks"), ".")],
          translation: "The king seeks his <b>former</b> fortune.",
          options: meanings([["before", "former"], ["new", "new"], ["next", "next"], ["better", "better"]]), answer: "before",
          whyNot: {
            new: "“New” is <i>novus</i>. He had this fortune once already.",
            next: "“Next” is still to come. The word looks back.",
            better: "“Better” is <i>melior</i>. It may have been better, but the word does not say so."
          },
          clues: [
            { say: "The word looks back.", eliminates: "next" },
            { say: "He knows this fortune from an earlier time.", eliminates: "new" }
          ],
          why: "<i>Prīstinus</i> is “as it was before”: ancient, former, previous. He wants back what he had." },
        { id: "c38-words-12", type: "choice", shuffle: true, gap: true, prompt: "“<u>Even if</u> it is hard, I will do it.”" + WORD_PROMPT,
          words: [T(ETSI("Etsī")), pr("difficile", "nom", "difficilis", "hard"), P(v("est", "sum", "it is"), ","), pr("id", "acc", "is", "it"), P(v("faciam", "faciō", "I will do"), ".")],
          translation: "<b>Even if</b> it is hard, I will do it.",
          options: forms(["Etsī", "Nisi", "Quod", "Sī"]), answer: "Etsī",
          whyNot: {
            "Nisi": "“Unless it is hard, I will do it”: then I would do only what is easy.",
            "Quod": "“Because it is hard”: that would be the reason to do it.",
            "Sī": "“If it is hard, I will do it”: and if it is not? The “even” is missing."
          },
          clues: [
            { say: "It gives no reason.", eliminates: "Quod" },
            { say: "It does not say “unless”.", eliminates: "Nisi" }
          ],
          why: "<i>Et</i>, “even”, and <i>sī</i>, “if”: <i>etsī</i>. It is hard, and still I will do it. The verb can be a plain indicative." },
        { id: "c38-words-13", type: "choice", shuffle: true, gap: true, prompt: "“He is kind <u>toward</u> all.”" + WORD_PROMPT,
          words: [pr("Bonus", "nom", "bonus", "kind"), T(ERGA()), AFTER(pr("omnēs", "acc", "omnis", "all"), "ergā"), P(v("est", "sum", "he is"), ".")],
          translation: "He is kind <b>toward</b> all.",
          options: forms(["ergā", "ad", "contrā", "inter"]), answer: "ergā",
          whyNot: {
            "ad": "<i>Ad</i> is “toward” on a way that one goes: <i>ad urbem</i>. Here nobody walks.",
            "contrā": "<i>Contrā</i> is “against”: that is not kind.",
            "inter": "<i>Inter</i> is “between, among”."
          },
          clues: [
            { say: "He feels well toward them.", eliminates: "contrā" },
            { say: "He goes nowhere.", eliminates: "ad" }
          ],
          why: "<i>Ergā</i>, “toward”, tells to whom a feeling goes. It has an accusative: <i>ergā omnēs</i>." },
        { id: "c38-words-14", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [T(LIBENTER("Libenter")), pr("tē", "acc", "tū", "you (sg.)"), P(v("iuvō", "iuvō", "I help"), ".")],
          translation: "I <b>gladly</b> help you (sg.).",
          options: meanings([["withjoy", "gladly"], ["never", "never"], ["again", "again"], ["often", "often"]]), answer: "withjoy",
          whyNot: {
            never: "“Never” is <i>numquam</i>.",
            again: "“Again” is <i>iterum</i>.",
            often: "“Often” is <i>saepe</i>. The word tells how I do it, not how many times."
          },
          clues: [
            { say: "It does not count how many times.", eliminates: "often" },
            { say: "I do help.", eliminates: "never" }
          ],
          why: "The ending <b>-ter</b> makes an adverb, as in <i>fortiter</i>. I do it <i>libenter</i>: willingly, with pleasure, gladly." }
      ]
    },
    /* 13 ----------------------------------------------------------------- */
    {
      id: "c38-final", n: 13, title: "No Case Too Hard to Solve", notebook: "c38-characteristic",
      blurb: "Kinds, opinions and supines: the whole chapter in one case.",
      briefing: [
        { mood: "wave", say: "The last case of the chapter. Three new things are in it: a clause that tells a kind, a dative of opinion, and two supines." },
        { mood: "think", say: "A <i>quī</i> after <i>nēmō est</i>, <i>sunt</i> or <i>quis est</i>? Then a subjunctive. After a known person? An indicative." },
        { mood: "think", say: "A dative that gets nothing, beside plain <i>est</i>? It is so in the eyes of that person." },
        { mood: "think", say: "A form in <b>-um</b> with a verb of going, or one in <b>-ū</b> beside an adjective? A supine: “to …”." },
        { mood: "point", point: "notebook", say: "If you are not sure, look: the Notebook has a chart for each of them." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "nēmō est quī sciat: the kind" },
          { k: "dat", text: "mihi fortis est: in my eyes" },
          { k: "verb", text: "vīsum veniunt: they come to see" },
          { k: "verb", text: "mīrābile vīsū: amazing to see" },
          { k: "dat", text: "tibi metuō: I am afraid for you (sg.)" }
        ]
      },
      questions: [
        { id: "c38-final-1", type: "sentence", shuffle: true, prompt: CLAUSE_PROMPT,
          words: [n("Nēmō", "nom", "nēmō"), v("est", "sum", "there is"), REL("quī", "nom", "who", "Nēmō"), n("pācem", "acc", "pāx"), SUPI("petītum", "petō", "to ask for"), P(T(sv("veniat", "veniō", "comes")), ".")],
          translation: "There is no one who <b>comes</b> to ask for peace.",
          options: clauses(["chr", "fact", "purp", "res"]), answer: "chr",
          whyNot: {
            fact: "Then it would be <i>venit</i>, and someone known would come. But there is no one.",
            purp: "The purpose is told by <i>petītum</i>. The clause itself only says who does not come.",
            res: "There is no “so” and no <i>ut</i>."
          },
          clues: [
            { say: "Which word opens the clause? Not <i>ut</i>.", eliminates: "purp" },
            { say: "Can a fact be told about no one?", eliminates: "fact" }
          ],
          why: "<i>Nēmō est quī</i>: a kind of person is not to be found, so <i>veniat</i>. Inside it <i>petītum</i> tells what for." },
        { id: "c38-final-2", type: "choice", shuffle: true, gap: true, prompt: "“There is no one who <u>has complained</u>.”" + GAP_PROMPT,
          words: [n("Nēmō", "nom", "nēmō"), v("est", "sum", "there is"), REL("quī", "nom", "who", "Nēmō"), P(T(dsv("questus sit", "queror", "has complained")), ".")],
          translation: "There is no one who <b>has complained</b>.",
          options: forms(["questus sit", "questus est", "questus esset", "querātur"]), answer: "questus sit",
          whyNot: {
            "questus est": "The words are right, but <i>est</i> makes it a fact. The clause needs <i>sit</i>.",
            "questus esset": "“Had complained” follows a past, <i>nēmō erat</i>.",
            "querātur": "That is “who complains”, now."
          },
          clues: [
            { say: "It would have been before now.", eliminates: "querātur" },
            { say: "“There is”, not “there was”.", eliminates: "questus esset" }
          ],
          why: "A deponent makes its perfect with two words, and the subjunctive sits in the second: <i>questus est</i>, <i>questus sit</i>." },
        { id: "c38-final-3", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [pr("Quis", "nom", "quis", "who?"), v("est", "sum", "is there"), T(REL("cuius", "gen", "who, which, that", "Quis")), n("vōcem", "acc", "vōx"), P(sv("audiam", "audiō", "I hear"), "?")],
          translation: "Who is there <b>whose</b> voice I hear?",
          options: cases(["nom", "gen", "dat", "acc"]), answer: "gen",
          whyNot: {
            nom: "The nominative is <i>quī</i>. The subject of the clause is “I”.",
            dat: "The dative is <i>cui</i>.",
            acc: "The accusative is <i>quem</i>. I hear the voice, and that is <i>vōcem</i>."
          },
          clues: [
            { say: "The object is <i>vōcem</i>.", eliminates: "acc" },
            { say: "The subject is “I”.", eliminates: "nom" }
          ],
          why: "Whose voice? The owner of a thing is a genitive: <i>cuius</i>, one form for men, women and things." },
        { id: "c38-final-4", type: "choice", shuffle: true, gap: true, prompt: "“There is nothing <u>that</u> I need.”" + WORD_PROMPT,
          words: [n("Nihil", "nom", "nihil"), v("est", "sum", "there is"), T(REL("quō", "abl", "that", "Nihil")), P(sv("egeam", "egeō", "I need"), ".")],
          translation: "There is nothing <b>that</b> I need.",
          options: forms(["quō", "quod", "quī", "cui"]), answer: "quō",
          whyNot: {
            "quod": "English has an object. But <i>egeō</i>, “be in need of”, takes another case.",
            "quī": "<i>Quī</i> is a subject, and masculine. The subject here is “I”.",
            "cui": "<i>Cui</i> is a dative, as after <i>crēdō</i>. <i>Egeō</i> does not take one."
          },
          clues: [
            { say: "The subject is “I”.", eliminates: "quī" },
            { say: "Nothing is given or trusted here.", eliminates: "cui" }
          ],
          why: "<i>Egeō</i> is “be in need of”, and what one is without stands in the ablative: <i>quō egeam</i>." },
        { id: "c38-final-5", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Nihil", "nom", "nihil"), v("est", "sum", "there is"), T(REL("quod", "acc", "who, which, that", "Nihil")), NON(), P(sv("videās", "videō", "you (sg.) see"), ".")],
          translation: "There is nothing <b>that</b> you (sg.) do not see.",
          options: cases(["nom", "acc", "dat", "abl"]), answer: "acc",
          whyNot: {
            nom: "<i>Quod</i> can be a nominative too. But the subject of the clause is “you (sg.)”.",
            dat: "The dative is <i>cui</i>.",
            abl: "The ablative is <i>quō</i>."
          },
          clues: [
            { say: "Who sees? You (sg.) do, not the thing.", eliminates: "nom" },
            { say: "No preposition stands before it.", eliminates: "abl" }
          ],
          why: "You (sg.) see something: it is the object of <i>videās</i>. The clause has its own verb, and that verb gives the case." },
        { id: "c38-final-6", type: "sentence", shuffle: true, prompt: DATW_PROMPT,
          words: [n("Sator", "nom", "sator", { g: "founder" }), n("urbis", "gen", "urbs"), T(REF(pr("nōbīs", "dat", "ego", "to us"))), n("pater", "nom", "pater"), P(v("est", "sum", "is"), ".")],
          translation: "<b>To us</b> the city’s founder is a father.",
          options: whys(["wref", "wrec", "wspc", "wadj"]), answer: "wref",
          whyNot: {
            wrec: "He gives us nothing in this line. It says what he is.",
            wspc: "The verb is plain <i>est</i>.",
            wadj: "No adjective stands there: <i>pater</i> is a noun."
          },
          clues: [
            { say: "Look at the verb: is it a special one?", eliminates: "wspc" },
            { say: "“Father” does not describe: it names.", eliminates: "wadj" }
          ],
          why: "Others may see him in another way. <i>Nōbīs</i> names the ones in whose eyes he is a father." },
        { id: "c38-final-7", type: "choice", shuffle: true, gap: true, prompt: "“I run <u>to warn</u> my friend.”" + GAP_PROMPT,
          words: [n("Amīcum", "acc", "amīcus"), T(SUPI("monitum", "moneō", "to warn")), P(v("currō", "currō", "I run"), ".")],
          translation: "I run <b>to warn</b> my friend.",
          options: forms(["monitum", "monēre", "monitus", "moneam"]), answer: "monitum",
          whyNot: {
            "monēre": "“I want to warn” has that form. After “I run” it is another one.",
            "monitus": "That describes me: “having been warned”. I am the one who warns.",
            "moneam": "A subjunctive needs <i>ut</i>: <i>currō ut moneam</i>."
          },
          clues: [
            { say: "There is no <i>ut</i> in the line.", eliminates: "moneam" },
            { say: "Nobody has warned me.", eliminates: "monitus" }
          ],
          why: "<i>Currō</i> is a verb of going. The supine tells what for, and <i>amīcum</i> is its object." },
        { id: "c38-final-8", type: "choice", shuffle: true, prompt: SAYS("Rem mīrābilem vīsum venīte!"),
          options: meanings([["cometosee", "Come to see an amazing thing!"], ["wasseen", "An amazing thing has been seen!"], ["yousee", "You (pl.) see an amazing thing!"], ["lovely", "Come, it is amazing to see!"]]), answer: "cometosee",
          whyNot: {
            wasseen: "“Has been seen” is <i>vīsa est</i>. And who would <i>venīte</i> be?",
            yousee: "“You (pl.) see” is <i>vidētis</i>. The order here is “come!”",
            lovely: "“Amazing to see” is <i>mīrābile vīsū</i>, with <b>-ū</b>. Here <i>rem</i> is an object."
          },
          clues: [
            { say: "It holds an order: <i>venīte!</i>", eliminates: "yousee" },
            { say: "The form ends in <b>-um</b>, not in <b>-ū</b>.", eliminates: "lovely" }
          ],
          why: "<i>Venīte</i> is a verb of going, <i>vīsum</i> tells what for, and <i>rem mīrābilem</i> is what there is to see." },
        { id: "c38-final-9", type: "sentence", shuffle: true, prompt: DATW_PROMPT,
          words: [v("Est", "sum", "there is"), pr("quī", "nom", "quī", "someone who"), T(GOES(pr("tibi", "dat", "tū", "you (sg.)"), "ignōscō")), P(sv("ignōscat", "ignōscō", "forgives"), ".")],
          translation: "There is someone who forgives <b>you (sg.)</b>.",
          options: whys(["wspc", "wref", "wrec", "wdoe"]), answer: "wspc",
          whyNot: {
            wref: "It is not said how you (sg.) see it. The verb itself asks for you (sg.).",
            wrec: "In English you (sg.) are the object: no thing is handed over.",
            wdoe: "You (sg.) do nothing here. The other one forgives."
          },
          clues: [
            { say: "Who does the deed? Not you (sg.).", eliminates: "wdoe" },
            { say: "Your (sg.) opinion is not asked.", eliminates: "wref" }
          ],
          why: "<i>Ignōscō</i> is one of the verbs with a dative: “grant pardon to”. <i>Est quī</i> has its subjunctive, <i>ignōscat</i>." },
        { id: "c38-final-10", type: "choice", shuffle: true, prompt: FOLLOWS("Nihil est quod tibi noceat"),
          options: meanings([["safe", "Nothing does you (sg.) harm"], ["danger", "Something does you (sg.) harm"], ["youharm", "You (sg.) harm nothing"], ["mayharm", "Nothing helps you (sg.)"]]), answer: "safe",
          whyNot: {
            danger: "“There is nothing that …”: so there is not one such thing.",
            youharm: "<i>Tibi</i> goes with <i>noceat</i>: you (sg.) are the one who might be harmed.",
            mayharm: "“Help” would be <i>iuvet</i>."
          },
          clues: [
            { say: "<i>Noceō</i> is not “help”.", eliminates: "mayharm" },
            { say: "Can such a thing be found? The line says no.", eliminates: "danger" }
          ],
          why: "“There is nothing that does you (sg.) harm”: the kind is not found, so you (sg.) can be without fear." },
        { id: "c38-final-11", type: "sentence", shuffle: true, prompt: "What tense and mood is the highlighted verb?",
          words: [v("Sunt", "sum", "there are"), pr("quī", "nom", "quī", "some who"), LIBENTER(), P(T(vq("querantur", "queror", "complain, lament", "deponent subjunctive")), ".")],
          translation: "There are some who gladly <b>complain</b>.",
          options: tms(["ps", "is", "pi", "fi"]), answer: "ps",
          whyNot: {
            is: "That is <i>quererentur</i>: the infinitive’s stem and an ending.",
            pi: "That is <i>queruntur</i>, a plain fact.",
            fi: "That is <i>querentur</i>, with an <b>-e-</b>."
          },
          clues: [
            { say: "Look at the vowel before <b>-ntur</b>.", eliminates: "fi" },
            { say: "After <i>sunt quī</i> no plain fact follows.", eliminates: "pi" }
          ],
          why: "Third conjugation: the <b>-a-</b> is the sign of the present subjunctive. <i>Sunt quī</i> asks for it." },
        { id: "c38-final-12", type: "choice", shuffle: true, prompt: "<i>Urbs parva est.</i> How do you add “in its founders’ eyes”?",
          options: forms(["satōribus", "satōrum", "satōrēs", "satōrī"]), answer: "satōribus",
          whyNot: {
            "satōrum": "“The founders’ city”: then it would say whose city it is.",
            "satōrēs": "That would be a second subject beside <i>urbs</i>, or an object.",
            "satōrī": "The case is right, but that is one founder. “Founders’” is more than one."
          },
          clues: [
            { say: "More than one thinks so.", eliminates: "satōrī" },
            { say: "It is not said that the city is theirs.", eliminates: "satōrum" }
          ],
          why: "<i>Urbs satōribus parva est</i>: “to its founders the city is small”. The ones who think so stand in the dative." },
        { id: "c38-final-13", type: "choice", shuffle: true, prompt: LATIN("There was no one who came to hear."),
          options: forms(["Nēmō erat quī audītum venīret", "Nēmō erat quī audītum veniat", "Nēmō erat quī audīre venīret", "Nēmō erat quī audītus venīret"]), answer: "Nēmō erat quī audītum venīret",
          whyNot: {
            "Nēmō erat quī audītum veniat": "<i>Erat</i> is a past, so the present <i>veniat</i> cannot follow.",
            "Nēmō erat quī audīre venīret": "After a verb of going Latin has no infinitive for “to hear”.",
            "Nēmō erat quī audītus venīret": "“Who came after he was heard”: <i>audītus</i> is a participle."
          },
          clues: [
            { say: "The coming is in the past too.", eliminates: "Nēmō erat quī audītum veniat" },
            { say: "No one had been heard.", eliminates: "Nēmō erat quī audītus venīret" }
          ],
          why: "The kind after a past: <i>venīret</i>. And what for? The supine, <i>audītum</i>. Two things of this chapter in one line." },
        { id: "c38-final-14", type: "sentence", shuffle: true, prompt: CLAUSE_PROMPT,
          words: [n("Dolor", "nom", "dolor", { g: "pain" }), REL("quem", "acc", "that", "Dolor"), T(v("sentiō", "sentiō", "I feel")), pr("levis", "nom", "levis", "slight"), P(v("est", "sum", "is"), ".")],
          translation: "The pain that <b>I feel</b> is slight.",
          options: clauses(["chr", "fact", "res", "iq"]), answer: "fact",
          whyNot: {
            chr: "Then it would be <i>sentiam</i>, and no certain pain would be meant. But I feel it.",
            res: "No “so” and no <i>ut</i> stand there.",
            iq: "<i>Quem</i> points back to <i>dolor</i>. It does not ask."
          },
          clues: [
            { say: "It is one certain pain: I feel it now.", eliminates: "chr" },
            { say: "Nobody asks a thing.", eliminates: "iq" }
          ],
          why: "I know this pain well: it is a fact, and so the clause has an indicative, <i>sentiō</i>." }
      ]
    },
  ];

  /* ------------------------------------------------------------------ export */
  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["38"] = {
    chapter: 38,
    grade: 9,
    title: "No one who …; in my eyes; the supine",
    bookTitle: "Relative Clauses of Characteristic; Dative of Reference; Supines",
    method: [
      { title: "The kind", text: "After nēmō est, sunt or quis est, quī and a subjunctive tell the kind. A fact about a known person is indicative." },
      { title: "In whose eyes", text: "A dative can name the person in whose eyes it is so: via mihi longa est, “the road is long to me”." },
      { title: "The supine", text: "Going somewhere to do it? -um: pācem petītum veniunt. Beside an adjective? -ū: facile dictū, “easy to say”." }
    ],
    wordList: {
      intro: "Every Latin word of chapter 38, and every older word that the sentences and questions of these case files use, with its full dictionary entry.",
      groups: [
        { title: "Chapter 38: nouns", items: [
          { la: "arbor, arboris", note: "f.", en: "tree" },
          { la: "dignitās, dignitātis", note: "f.", en: "merit, prestige, dignity" },
          { la: "dolor, dolōris", note: "m.", en: "pain, grief" },
          { la: "odium, odiī", note: "n.", en: "hatred" },
          { la: "opus, operis", note: "n.", en: "a work, task; deed, accomplishment" },
          { la: "ōrātiō, ōrātiōnis", note: "f.", en: "speech" },
          { la: "pēs, pedis", note: "m.", en: "lower leg, foot" },
          { la: "sator, satōris", note: "m.", en: "sower, planter; begetter, father; founder" }
        ] },
        { title: "Chapter 38: describing words (adjectives)", items: [
          { la: "fīrmus, fīrma, fīrmum", en: "firm, strong; reliable" },
          { la: "īnfīrmus, īnfīrma, īnfīrmum", en: "not strong, weak, feeble" },
          { la: "mīrābilis, mīrābile", en: "amazing, wondrous, remarkable" },
          { la: "prīstinus, prīstina, prīstinum", en: "ancient; former, previous" },
          { la: "sublīmis, sublīme", en: "elevated, lofty; heroic, noble" }
        ] },
        { title: "Chapter 38: other words", items: [
          { la: "etsī", en: "even if, although" },
          { la: "ergā", en: "toward" },
          { la: "libenter", en: "willingly, with pleasure, gladly" }
        ] },
        { title: "Chapter 38: verbs (principal parts)", items: [
          { la: "impediō, impedīre, impedīvī, impedītum", en: "to impede, to hinder, to prevent" },
          { la: "metuō, metuere, metuī", en: "to fear, to dread; to be afraid for (+ dat.)" },
          { la: "queror, querī, questus sum", en: "to complain, to lament" },
          { la: "recognōscō, recognōscere, recognōvī, recognitum", en: "to recognize, to recollect" },
          { la: "suspendō, suspendere, suspendī, suspēnsum", en: "to hang up, to suspend; to interrupt" },
          { la: "vēndō, vēndere, vēndidī, vēnditum", en: "to sell" }
        ] },
        { title: "Older nouns (first declension)", items: [
          { la: "agricola, agricolae", note: "m.", en: "farmer" },
          { la: "aqua, aquae", note: "f.", en: "water" },
          { la: "casa, casae", note: "f.", en: "house, cottage, hut" },
          { la: "dīvitiae, dīvitiārum", note: "f. (pl.)", en: "riches, wealth (always plural)" },
          { la: "fābula, fābulae", note: "f.", en: "story, tale; play" },
          { la: "fortūna, fortūnae", note: "f.", en: "fortune, luck" },
          { la: "littera, litterae", note: "f.", en: "a letter of the alphabet" },
          { la: "litterae, litterārum", note: "f. (pl.)", en: "a letter (one that is written and sent); literature" },
          { la: "pecūnia, pecūniae", note: "f.", en: "money" },
          { la: "poēta, poētae", note: "m.", en: "poet" },
          { la: "puella, puellae", note: "f.", en: "girl" },
          { la: "Rōma, Rōmae", note: "f.", en: "Rome" },
          { la: "terra, terrae", note: "f.", en: "earth, ground, land, country" },
          { la: "via, viae", note: "f.", en: "way, road, street" }
        ] },
        { title: "Older nouns (second declension)", items: [
          { la: "ager, agrī", note: "m.", en: "field, farm" },
          { la: "amīcus, amīcī (m.), and amīca, amīcae (f.)", en: "friend" },
          { la: "bellum, bellī", note: "n.", en: "war" },
          { la: "cōnsilium, cōnsiliī", note: "n.", en: "plan, purpose, counsel, advice, judgment, wisdom" },
          { la: "deus, deī (m.); dea, deae (f.)", en: "god (m.); goddess (f.)" },
          { la: "discipulus, discipulī (m.); discipula, discipulae (f.)", en: "learner, pupil, student" },
          { la: "dōnum, dōnī", note: "n.", en: "gift, present" },
          { la: "equus, equī", note: "m.", en: "horse" },
          { la: "fīlius, fīliī", note: "m.", en: "son" },
          { la: "humus, humī", note: "f.", en: "ground, earth, soil" },
          { la: "liber, librī", note: "m.", en: "book (not <i>līber</i>, “free”)" },
          { la: "lūdus, lūdī", note: "m.", en: "game, sport; school" },
          { la: "magister, magistrī (m.); magistra, magistrae (f.)", en: "teacher" },
          { la: "oculus, oculī", note: "m.", en: "eye" },
          { la: "ōtium, ōtiī", note: "n.", en: "leisure, peace" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" },
          { la: "vinculum, vinculī", note: "n.", en: "bond, chain, fetter" },
          { la: "vir, virī", note: "m.", en: "man, hero" }
        ] },
        { title: "Older nouns (third declension)", items: [
          { la: "aetās, aetātis", note: "f.", en: "period of life, life, age, an age, time" },
          { la: "caput, capitis", note: "n.", en: "head, leader; beginning; life; heading; chapter" },
          { la: "carmen, carminis", note: "n.", en: "song, poem" },
          { la: "frāter, frātris", note: "m.", en: "brother" },
          { la: "iūdex, iūdicis", note: "m.", en: "judge, juror" },
          { la: "labor, labōris", note: "m.", en: "labor, work, toil; a work, production" },
          { la: "māter, mātris", note: "f.", en: "mother" },
          { la: "mīles, mīlitis", note: "m.", en: "soldier" },
          { la: "mōns, montis", note: "m.", en: "mountain" },
          { la: "nāvis, nāvis", note: "f.", en: "ship, boat" },
          { la: "nēmō, nūllīus, nēminī, nēminem, nūllō, (or) nūllā", note: "m./f.", en: "no one, nobody (“of no one” and “from no one” are borrowed from <i>nūllus</i>)" },
          { la: "nox, noctis", note: "f.", en: "night" },
          { la: "ops, opis", note: "f.", en: "help, aid" },
          { la: "ōrātor, ōrātōris", note: "m.", en: "orator, speaker" },
          { la: "ōs, ōris", note: "n.", en: "mouth, face" },
          { la: "pater, patris", note: "m.", en: "father" },
          { la: "pāx, pācis", note: "f.", en: "peace" },
          { la: "rēx, rēgis", note: "m.", en: "king" },
          { la: "scrīptor, scrīptōris", note: "m.", en: "writer, author" },
          { la: "sōl, sōlis", note: "m.", en: "sun" },
          { la: "soror, sorōris", note: "f.", en: "sister" },
          { la: "urbs, urbis", note: "f.", en: "city" },
          { la: "uxor, uxōris", note: "f.", en: "wife" },
          { la: "vōx, vōcis", note: "f.", en: "voice, word" }
        ] },
        { title: "Older nouns (fourth declension)", items: [
          { la: "domus, domūs (domī)", note: "f.", en: "home, house" },
          { la: "manus, manūs", note: "f.", en: "hand; handwriting; band" },
          { la: "metus, metūs", note: "m.", en: "fear, dread, anxiety" }
        ] },
        { title: "Older nouns (fifth declension)", items: [
          { la: "rēs, reī", note: "f.", en: "thing, matter, property, business, affair" }
        ] },
        { title: "Older nouns (not declined)", items: [
          { la: "nihil", note: "n.", en: "nothing" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "antīquus, antīqua, antīquum", en: "ancient, old-time" },
          { la: "beātus, beāta, beātum", en: "happy, fortunate, blessed" },
          { la: "bonus, bona, bonum", en: "good, kind" },
          { la: "brevis, breve", en: "short, small, brief" },
          { la: "cārus, cāra, cārum", en: "dear (with a dative: <i>cārus mihi</i>, dear to me)" },
          { la: "certus, certa, certum", en: "definite, sure, certain, reliable" },
          { la: "difficilis, difficile", en: "hard, difficult, troublesome" },
          { la: "dignus, digna, dignum (+ abl.)", en: "worthy, worthy (of)" },
          { la: "dīves, (gen.) dīvitis or dītis", en: "rich, wealthy" },
          { la: "dulcis, dulce", en: "sweet; pleasant, agreeable" },
          { la: "facilis, facile", en: "easy, agreeable" },
          { la: "fēlīx, (gen.) fēlīcis", en: "lucky, fortunate, happy" },
          { la: "fortis, forte", en: "strong, brave" },
          { la: "gravis, grave", en: "heavy, weighty; serious, important; severe, grievous" },
          { la: "humilis, humile", en: "lowly, humble" },
          { la: "iūcundus, iūcunda, iūcundum", en: "pleasant, delightful, agreeable, pleasing" },
          { la: "levis, leve", en: "light, easy, slight; trivial" },
          { la: "līber, lībera, līberum", en: "free" },
          { la: "longus, longa, longum", en: "long" },
          { la: "magnus, magna, magnum", en: "large, great; important" },
          { la: "meus, mea, meum", en: "my" },
          { la: "multus, multa, multum", en: "much, many (<i>multa</i>: many things, much)" },
          { la: "noster, nostra, nostrum", en: "our, ours" },
          { la: "novus, nova, novum", en: "new; strange" },
          { la: "nūllus, nūlla, nūllum", en: "not any, no, none (<i>nūllīus</i>, <i>nūllī</i>)" },
          { la: "omnis, omne", en: "every, all" },
          { la: "parvus, parva, parvum", en: "small, little" },
          { la: "pauper, (gen.) pauperis", en: "of small means, poor" },
          { la: "prīmus, prīma, prīmum", en: "first, foremost, chief, principal" },
          { la: "pulcher, pulchra, pulchrum", en: "beautiful, handsome; fine" },
          { la: "sapiēns, (gen.) sapientis", en: "(as adj.) wise, judicious; (as noun) a wise man/woman, philosopher" },
          { la: "similis, simile (+ gen. or dat.)", en: "similar (to), like, resembling" },
          { la: "sōlus, sōla, sōlum", en: "alone, only; the only (<i>sōlīus</i>, <i>sōlī</i>)" },
          { la: "suus, sua, suum", en: "his own, her own, its own, their own" },
          { la: "tuus, tua, tuum", en: "your (one person’s)" },
          { la: "ūnus, ūna, ūnum", en: "one (I)" },
          { la: "vērus, vēra, vērum", en: "true, real, proper" }
        ] },
        { title: "Older pronouns", items: [
          { la: "ego, meī", en: "I (<i>mē</i>, me; more than one: <i>nōs</i>, we)" },
          { la: "hic, haec, hoc", en: "this; the latter; he, she, it, they" },
          { la: "īdem, eadem, idem", en: "the same (<i>is, ea, id</i> with <b>-dem</b>: <i>eiusdem</i>, <i>eīdem</i>, <i>eundem</i>)" },
          { la: "is, ea, id", en: "this, that; he, she, it (“his, her, its”: <i>eius</i>; “their”: <i>eōrum</i>, <i>eārum</i>)" },
          { la: "quī, quae, quod", en: "who, which, what, that" },
          { la: "quis, quid", en: "(after sī, nisi, nē, num) anyone, anything; someone, something" },
          { la: "suī", en: "himself, herself, itself, themselves (<i>sibi</i>, to himself; <i>sē</i>; <i>sēcum</i>, with himself)" },
          { la: "tū, tuī", en: "you (more than one: <i>vōs</i>)" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "accēdō, accēdere, accessī, accessum", en: "to come (to), to approach" },
          { la: "agō, agere, ēgī, āctum", en: "to drive, to lead, to do, to act; to pass, to spend (life or time)" },
          { la: "amō, amāre, amāvī, amātum", en: "to love, to like" },
          { la: "antepōnō, antepōnere, anteposuī, antepositum", en: "to put before, to prefer" },
          { la: "audiō, audīre, audīvī, audītum", en: "to hear, to listen to" },
          { la: "cadō, cadere, cecidī, cāsūrum", en: "to fall" },
          { la: "capiō, capere, cēpī, captum", en: "to take, to capture, to seize, to get" },
          { la: "cēnō, cēnāre, cēnāvī, cēnātum", en: "to dine" },
          { la: "crēdō, crēdere, crēdidī, crēditum", en: "to believe, to trust (+acc. or dat.)" },
          { la: "currō, currere, cucurrī, cursum", en: "to run, to rush, to move quickly" },
          { la: "dīcō, dīcere, dīxī, dictum", en: "to say, to tell, to speak; to name, to call" },
          { la: "discēdō, discēdere, discessī, discessum", en: "to go away, to depart" },
          { la: "dō, dare, dedī, datum", en: "to give, to offer" },
          { la: "doceō, docēre, docuī, doctum", en: "to teach" },
          { la: "dormiō, dormīre, dormīvī, dormītum", en: "to sleep" },
          { la: "egeō, egēre, eguī (+ abl. or gen.)", en: "to need, to want, to lack" },
          { la: "eō, īre, iī, itum", en: "to go" },
          { la: "errō, errāre, errāvī, errātum", en: "to wander; to err, to go astray, to make a mistake" },
          { la: "exeō, exīre, exiī, exitum", en: "to go out, to exit" },
          { la: "exspectō, exspectāre, exspectāvī, exspectātum", en: "to look for, to expect, to await" },
          { la: "faciō, facere, fēcī, factum", en: "to make, to do, to accomplish" },
          { la: "fugiō, fugere, fūgī, fugitūrum", en: "to flee, to hurry away; to escape, to go into exile; to avoid, to shun" },
          { la: "habeō, habēre, habuī, habitum", en: "to have, to hold, to possess; to consider, to regard" },
          { la: "ignōscō, ignōscere, ignōvī, ignōtum (+ dat.)", en: "to grant pardon to, to forgive" },
          { la: "imperō, imperāre, imperāvī, imperātum (+ dat.)", en: "to give orders, to command" },
          { la: "inveniō, invenīre, invēnī, inventum", en: "to come upon, to find, to discover" },
          { la: "iuvō, iuvāre, iūvī, iūtum", en: "to help, to aid; to please" },
          { la: "labōrō, labōrāre, labōrāvī, labōrātum", en: "to labor, to work; to be in distress" },
          { la: "laudō, laudāre, laudāvī, laudātum", en: "to praise" },
          { la: "legō, legere, lēgī, lēctum", en: "to pick out, to choose, to read" },
          { la: "loquor, loquī, locūtus sum", en: "to say, to speak, to tell" },
          { la: "mittō, mittere, mīsī, missum", en: "to send, to let go" },
          { la: "moneō, monēre, monuī, monitum", en: "to remind, to advise, to warn" },
          { la: "moveō, movēre, mōvī, mōtum", en: "to move, to arouse, to affect" },
          { la: "mūtō, mūtāre, mūtāvī, mūtātum", en: "to change, to alter, to exchange" },
          { la: "nārrō, nārrāre, nārrāvī, nārrātum", en: "to tell, to report, to narrate" },
          { la: "negō, negāre, negāvī, negātum", en: "to deny, to say that … not" },
          { la: "nesciō, nescīre, nescīvī, nescītum", en: "not to know, to be ignorant" },
          { la: "noceō, nocēre, nocuī, nocitum (+ dat.)", en: "to do harm to, to harm, to injure" },
          { la: "nōlō, nōlle, nōluī", en: "not to wish, to be unwilling" },
          { la: "pāreō, pārēre, pāruī (+ dat.)", en: "to be obedient to, to obey" },
          { la: "petō, petere, petīvī, petītum", en: "to seek, to aim at, to beg, to beseech, to ask" },
          { la: "placeō, placēre, placuī, placitum (+ dat.)", en: "to be pleasing to, to please" },
          { la: "possum, posse, potuī", en: "to be able, can, could, to have power" },
          { la: "prōmittō, prōmittere, prōmīsī, prōmissum", en: "to send forth; to promise" },
          { la: "quaerō, quaerere, quaesīvī, quaesītum", en: "to seek, to strive for, to look for; to ask, to inquire, to inquire into" },
          { la: "relinquō, relinquere, relīquī, relictum", en: "to leave behind, to leave, to abandon, to desert" },
          { la: "rīdeō, rīdēre, rīsī, rīsum", en: "to laugh, to laugh at" },
          { la: "rogō, rogāre, rogāvī, rogātum", en: "to ask" },
          { la: "sciō, scīre, scīvī, scītum", en: "to know" },
          { la: "scrībō, scrībere, scrīpsī, scrīptum", en: "to write, to compose" },
          { la: "sentiō, sentīre, sēnsī, sēnsum", en: "to feel, to perceive, to think, to experience, to sense" },
          { la: "stō, stāre, stetī, statum", en: "to stand, to stand still; to stand firm (first conjugation, but the third part is <i>stetī</i>)" },
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist" },
          { la: "taceō, tacēre, tacuī, tacitum", en: "to be silent, to leave unmentioned" },
          { la: "tangō, tangere, tetigī, tāctum", en: "to touch" },
          { la: "teneō, tenēre, tenuī, tentum", en: "to hold, to keep, to possess, to restrain" },
          { la: "timeō, timēre, timuī", en: "to fear, to be afraid (of)" },
          { la: "ūtor, ūtī, ūsus sum (+ abl.)", en: "to use; to enjoy, to experience" },
          { la: "veniō, venīre, vēnī, ventum", en: "to come, to arrive" },
          { la: "videō, vidēre, vīdī, vīsum", en: "to see; to observe, to understand" },
          { la: "vincō, vincere, vīcī, victum", en: "to conquer, to overcome" },
          { la: "vocō, vocāre, vocāvī, vocātum", en: "to call, to summon" },
          { la: "volō, velle, voluī", en: "to wish, to want, to be willing, to will" }
        ] },
        { title: "Older little words", items: [
          { la: "ā / ab (+abl.)", en: "from, away from; by (<i>ab</i> before a vowel or h)" },
          { la: "ad", note: "preposition (takes the accusative)", en: "to, up to, near to" },
          { la: "ante (+acc.)", en: "before, in front of (a preposition: it takes the accusative)" },
          { la: "ante (adv.)", en: "before, previously" },
          { la: "cognōscō, cognōscere, cognōvī, cognitum; nōscō, nōscere, nōvī, nōtum", en: "to become acquainted with, to learn, to recognize; in the perfect tenses, to know" },
          { la: "contrā (prep + acc.)", en: "against" },
          { la: "cum", en: "(conj.+ subj.) when, since, although; (conj.+ indic.) when" },
          { la: "cūr", en: "why" },
          { la: "dē", note: "preposition (takes the ablative)", en: "down from, from; about, concerning" },
          { la: "et", en: "and; even" },
          { la: "hīc", en: "here" },
          { la: "hodiē", en: "today" },
          { la: "iam", en: "now, already, soon" },
          { la: "ibi", en: "there" },
          { la: "in", note: "preposition (+ abl.)", en: "in, on" },
          { la: "in", note: "preposition (+ acc.)", en: "into, toward; against" },
          { la: "inter (+acc.)", en: "between, among" },
          { la: "iterum", en: "again, a second time" },
          { la: "nē", en: "not, in order that... not, that... not, in order not to" },
          { la: "nisi", en: "if … not, unless; except" },
          { la: "nōn", en: "not" },
          { la: "numquam", en: "never" },
          { la: "quandō", en: "when" },
          { la: "saepe", en: "often" },
          { la: "satis", note: "n.", en: "enough, sufficient, sufficiently" },
          { la: "sē cōnferre", en: "(idiom) go to; take/betake oneself" },
          { la: "semper", en: "always" },
          { la: "sī", en: "if" },
          { la: "tam", en: "so, to such a degree" },
          { la: "ubi", en: "where, when" },
          { la: "ut (+ subj.)", en: "in order that, so that, that, in order to, so as to, to" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
