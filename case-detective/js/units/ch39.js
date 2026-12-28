/*
 * Case Detective: chapter 39 of Wheelock's Latin (7th edition), the twelfth chapter of 9th grade (Latin III).  (2.42)
 * The gerund and the gerundive.
 *
 * Thirteen case files, fourteen questions each:
 *     c39-noun       1  legendī, legendō, legendum: the gerund, a verb as a noun; the infinitive is its nominative
 *     c39-gen        2  ars legendī, tempus dormiendī, cupidus discendī: the genitive
 *     c39-abl        3  legendō discimus, dē legendō: the ablative (and the rare dative)
 *     c39-ad         4  ad legendum: the accusative after ad
 *     c39-four       5  four Latin words for one English -ing: main verb, participle, infinitive, gerund
 *     c39-agree      6  librōrum legendōrum: the gerundive in a phrase agrees with its noun
 *     c39-swap       7  librōs legendī beside librōrum legendōrum
 *     c39-why        8  ad pācem petendam, pācis petendae causā: a purpose, beside ut and the supine
 *     c39-must       9  liber legendus est beside ad librum legendum
 *     c39-forms     10  -nd- in every conjugation, in the deponents and in eō
 *     c39-acts      11  the eight new verbs
 *     c39-words     12  the new nouns and describing words, necesse, quasi
 *     c39-final     13  everything together
 *
 * By the book: the gerund is a verbal noun, neuter, in the singular, with four cases (genitive, dative, accusative, ablative);
 * the infinitive serves as its nominative; it is active, "of praising". The gerundive is a verbal adjective, the future passive
 * participle of chapters 23 and 24, and agrees with its noun. Where English has a gerund with an object ("of reading books")
 * Latin has either the gerund with its object (librōs legendī) or, more often, the noun in the gerund's case with a
 * gerundive (librōrum legendōrum); after a preposition the gerundive is the rule. ad with the accusative, or causā after a
 * genitive, tells a purpose. With a form of sum the gerundive says "must be" (chapter 24).
 *
 * Never here: grātiā; a gerundive after cūrō or dō (pontem faciendum cūrāvit); a gerund of sum; a gerundive of ūtor and its
 * like; "ad" with an infinitive but as a wrong card; an infinitive after tempus est as a wrong card (Romans wrote it).
 *
 * The cards: the forms of one verb (Latin); the kind of word (INGK); how a line tells what for (WAYK); must or -ing (MUSTK).
 * Tags: "gerund" on a gerund, "gerund after ad" (its role is its case), "describes ..." on a gerundive, and those of the older chapters.
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* lemma (the headword of the vocabulary file) -> a short meaning; it never gives the job away. The older words
     say what the units of chapters 9 to 27 say. */
  var LEX = {
    "aedificium": "building, structure", "iniūria": "injustice, injury, wrong", "mulier": "woman", "trānsitus": "passing over, transit",
    "ventus": "wind", "modus": "way, manner", "fīnis": "end, limit", "cupidus": "desirous, eager", "līberālis": "decent, generous", "vetus": "old",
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
  /** (2.42) the gerund: a verb as a noun; its role is its case */
  function GER(form, role, lemma, gloss) { return { w: form, r: role, lemma: lemma, g: gloss, tag: "gerund" }; }
  /** a gerund after its preposition */
  function GERA(word, prep) { word.tag = "gerund after " + prep; return word; }
  function FORAD(form) { return x(form || "ad", "ad", "for, to"); }
  function CAUSA(form) { return n(form || "causā", "abl", "causa", { g: "for the sake of", tag: "with the genitive before it" }); }
  function DE(form) { return x(form || "dē", "dē", "about"); }
  function NECESSE(form, gloss) { return x(form || "necesse", "necesse", gloss || "necessary"); }
  function OPORTET(form, gloss) { return v(form || "oportet", "oportet", gloss || "it is right, it is proper"); }
  function QUASI(form) { return x(form || "quasi", "quasi", "as if, as it were"); }
  /* (2.42) what kind of word an English -ing is in Latin */
  var INGK = {
    ger: { label: "Gerund", sub: "a noun: of, by, for doing" },
    gvv: { label: "Gerundive", sub: "it agrees with a noun" },
    ptc: { label: "Participle", sub: "someone, while doing" },
    inf: { label: "Infinitive", sub: "to do; doing is good" },
    fin: { label: "Main verb", sub: "is doing; it has a person" }
  };
  function ings(keys) { return pick(INGK, keys); }
  /* (2.42) how a line tells what for */
  var WAYK = {
    wad: { label: "With ad", sub: "and an accusative" },
    wcau: { label: "With causā", sub: "and a genitive" },
    wut: { label: "With ut", sub: "and a subjunctive" },
    wsup: { label: "With a supine", sub: "and a verb of going" }
  };
  function ways() { return pick(WAYK, ["wad", "wcau", "wut", "wsup"]); }
  /* (2.42) what a form with -nd- says, beside its neighbors */
  var MUSTK = {
    must: { label: "It must be done", sub: "-ndus with a form of sum" },
    ing: { label: "Only “…ing”", sub: "-ndus in a phrase" },
    done: { label: "It has been done", sub: "-tus with a form of sum" },
    will: { label: "Someone is going to do it", sub: "-ūrus with a form of sum" }
  };
  function musts() { return pick(MUSTK, ["must", "ing", "done", "will"]); }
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

  /* (2.42) chapter 39's prompts */
  var INGK_PROMPT = "What kind of word is highlighted?";
  var WAY_PROMPT = "How does this line tell what for?";
  var MUST_PROMPT = "What does the highlighted word tell?";
  var AGREE_PROMPT = "What is the highlighted word?";
  /** the gerund made from an entry */
  function OFING(entry, en) { return "<i>" + entry + "</i>: which form says “" + en + "”?"; }
  /** a phrase put another way */
  function SAME(la) { return "<i>" + la + "</i>: which says the same?"; }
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
      id: "c39-noun", n: 1, title: "A Verb as a Noun", notebook: "c39-gerund",
      blurb: "Legendī, legendō, legendum: “reading” as a noun.",
      briefing: [
        { mood: "wave", say: "“I like reading.” Here “reading” is a thing you like: a noun, made from a verb. Latin has such a noun too, the gerund." },
        { mood: "think", say: "Take the verb’s stem, add <b>-nd-</b>, then the endings of <i>dōnum</i>: <i>lege<b>nd</b>ī, lege<b>nd</b>ō, lege<b>nd</b>um, lege<b>nd</b>ō</i>." },
        { mood: "think", say: "<i>Legendī</i> is “of reading”, <i>ad legendum</i> “for reading”, <i>legendō</i> “by reading”. It is neuter and has no plural." },
        { mood: "think", say: "It has no nominative either. For “Reading is good” a Roman takes the infinitive: <i>Legere bonum est</i>." },
        { mood: "point", point: "notebook", say: "The Notebook has the gerund of five verbs, case by case. The note below it says what the infinitive does." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "legere: reading, as the subject" },
          { k: "gen", text: "legendī: of reading" },
          { k: "acc", text: "ad legendum: for reading" },
          { k: "abl", text: "legendō: by reading" },
          { k: "verb", text: "stem, -nd-, and the endings of dōnum" }
        ]
      },
      questions: [
        { id: "c39-noun-1", type: "choice", shuffle: true, prompt: "What is a gerund?",
          options: meanings([["noun", "A noun made from a verb"], ["adj", "An adjective made from a noun"], ["main", "The main verb of a sentence"], ["adv", "A word that tells when"]]), answer: "noun",
          whyNot: {
            adj: "It is made from a verb: <i>legendī</i> comes from <i>legō</i>.",
            main: "A main verb has an ending for a person. A gerund has the endings of a noun.",
            adv: "“Reading” tells no time. It names a thing that someone does."
          },
          clues: [
            { say: "“I”, “you” or “they” is not in it.", eliminates: "main" },
            { say: "“Reading” is something you can like.", eliminates: "adv" }
          ],
          why: "“Reading, singing, sailing”: English makes nouns from verbs with -ing. Latin does it with <b>-nd-</b>, and that noun is the gerund." },
        { id: "c39-noun-2", type: "choice", shuffle: true, gap: true, prompt: "“The art <u>of reading</u> is old.”" + GAP_PROMPT,
          words: [n("Ars", "nom", "ars"), T(GER("legendī", "gen", "legō", "of reading")), pr("antīqua", "nom", "antīquus", "old"), P(v("est", "sum", "is"), ".")],
          translation: "The art <b>of reading</b> is old.",
          options: forms(["legendī", "legere", "legēns", "legit"]), answer: "legendī",
          whyNot: {
            legere: "That is “reading” as the subject. Here it is “of reading”, a genitive.",
            "legēns": "That is “reading” too, but of a person who reads. Here nobody is described.",
            legit: "“He reads” is a main verb, and the sentence has one: <i>est</i>."
          },
          clues: [
            { say: "How many main verbs does the line need?", eliminates: "legit" },
            { say: "An art has no eyes to read with.", eliminates: "legēns" }
          ],
          why: "“Of reading” needs a genitive, and the gerund has one: the stem <i>lege-</i>, then <b>-nd-</b>, then the <b>-ī</b> of <i>dōnī</i>." },
        { id: "c39-noun-3", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Puerī", "nom", "puer", { g: "boys" }), T(GER("legendō", "abl", "legō", "reading")), P(v("discunt", "discō", "learn"), ".")],
          translation: "The boys learn <b>by reading</b>.",
          options: cases(["abl", "dat", "gen", "acc"]), answer: "abl",
          whyNot: {
            dat: "The form could be one. But nothing is given to reading here: it tells how they learn.",
            gen: "“Of reading” ends in <b>-ī</b>: <i>legendī</i>.",
            acc: "The accusative ends in <b>-um</b> and stands after <i>ad</i>."
          },
          clues: [
            { say: "Look at its last letter.", eliminates: "acc" },
            { say: "Ask: how do they learn?", eliminates: "dat" }
          ],
          why: "How do the boys learn? By reading. “By” is an ablative without a preposition, and the gerund has that case too: <i>legendō</i>." },
        { id: "c39-noun-4", type: "choice", shuffle: true, prompt: LATIN("Reading is good."),
          options: forms(["Legere bonum est", "Legendum bonum est", "Legendī bonum est", "Legēns bonus est"]), answer: "Legere bonum est",
          whyNot: {
            "Legendum bonum est": "The gerund has no nominative. Another form does that job.",
            "Legendī bonum est": "That is “of reading”. Here reading is the subject.",
            "Legēns bonus est": "“One who is reading is good”: that is a person."
          },
          clues: [
            { say: "It is the deed that is good.", eliminates: "Legēns bonus est" },
            { say: "“Is” needs a subject, not an “of”.", eliminates: "Legendī bonum est" }
          ],
          why: "As the subject Latin takes the infinitive, and it counts as neuter: <i>bonum</i>. The other cases belong to the gerund." },
        { id: "c39-noun-5", type: "choice", shuffle: true, prompt: "Which case does the gerund not have?",
          options: cases(["nom", "gen", "acc", "abl"]), answer: "nom",
          whyNot: {
            gen: "<i>Legendī</i>, “of reading”, is a genitive.",
            acc: "After <i>ad</i> it is <i>legendum</i>, an accusative.",
            abl: "<i>Legendō</i>, “by reading”, is an ablative."
          },
          clues: [
            { say: "“The art of writing” has a gerund.", eliminates: "gen" },
            { say: "“Useful for reading” has a gerund.", eliminates: "acc" }
          ],
          why: "A gerund is never the subject. In its place a Roman says <i>legere</i>, the infinitive." },
        { id: "c39-noun-6", type: "choice", shuffle: true, prompt: "Which noun has the same endings as <i>legendī, legendō, legendum</i>?",
          options: forms(["dōnum", "puella", "corpus", "manus"]), answer: "dōnum",
          whyNot: {
            puella: "<i>Puellae, puellam</i>: there is no <b>-um</b> in it.",
            corpus: "<i>Corporis, corporī</i>: its genitive ends in <b>-is</b>.",
            manus: "<i>Manūs, manuī</i>: its genitive ends in <b>-ūs</b>."
          },
          clues: [
            { say: "A gerund is neuter.", eliminates: "puella" },
            { say: "It is no noun of the fourth declension.", eliminates: "manus" }
          ],
          why: "<i>Dōnī, dōnō, dōnum, dōnō</i>: a neuter noun of the second declension, in the singular. The gerund goes the same way." },
        { id: "c39-noun-7", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Amor", "nom", "amor"), T(GER("discendī", "gen", "discō", "learning")), pr("eum", "acc", "is", "him"), P(v("iuvat", "iuvō", "helps"), ".")],
          translation: "The love <b>of learning</b> helps him.",
          options: cases(["gen", "nom", "acc", "abl"]), answer: "gen",
          whyNot: {
            nom: "The subject is <i>amor</i>. A gerund has no nominative.",
            acc: "The accusative ends in <b>-um</b>: <i>discendum</i>.",
            abl: "“By learning” ends in <b>-ō</b>: <i>discendō</i>."
          },
          clues: [
            { say: "What helps him: the love, or the learning?", eliminates: "nom" },
            { say: "No <i>ad</i> stands there.", eliminates: "acc" }
          ],
          why: "Love of what? Of learning. Beside a noun “of” is a genitive, and the gerund’s genitive ends in <b>-ī</b>." },
        { id: "c39-noun-8", type: "choice", shuffle: true, prompt: "<i>vīvō, vīvere</i>: which of these is its gerund?",
          options: forms(["vīvendī", "vīventis", "vīvī", "vīxī"]), answer: "vīvendī",
          whyNot: {
            "vīventis": "That is a participle: “of one who lives”.",
            "vīvī": "That is from <i>vīvus</i>, the adjective “alive”.",
            "vīxī": "That is the perfect: “I lived”."
          },
          clues: [
            { say: "It has no person in it.", eliminates: "vīxī" },
            { say: "It names a deed, not someone who does it.", eliminates: "vīventis" }
          ],
          why: "The sign of the gerund is <b>-nd-</b> before the ending: <i>vīve<b>nd</b>ī</i>, “of living”. A participle has <b>-nt-</b>." },
        { id: "c39-noun-9", type: "choice", shuffle: true, prompt: SAYS("ars scrībendī"),
          options: meanings([["ofwriting", "the art of writing"], ["bywriting", "art by writing"], ["written", "the art that was written"], ["writes", "art writes"]]), answer: "ofwriting",
          whyNot: {
            bywriting: "“By writing” is an ablative: <i>scrībendō</i>.",
            written: "“Written” is <i>scrīpta</i>, from the last part of the entry.",
            writes: "“Writes” is <i>scrībit</i>, with the ending of a person."
          },
          clues: [
            { say: "It is a phrase and not a sentence.", eliminates: "writes" },
            { say: "Nothing has been written yet.", eliminates: "written" }
          ],
          why: "<i>Scrībe-</i> and <b>-nd-</b> say “writing”, and <b>-ī</b> says “of”. It leans on <i>ars</i>: the art of what?" },
        { id: "c39-noun-10", type: "choice", shuffle: true, gap: true, prompt: "“They learn <u>by doing</u>.”" + GAP_PROMPT,
          words: [T(GER("Faciendō", "abl", "faciō", "by doing")), P(v("discunt", "discō", "they learn"), ".")],
          translation: "They learn <b>by doing</b>.",
          options: forms(["Faciendō", "Facere", "Faciendī", "Facientēs"]), answer: "Faciendō",
          whyNot: {
            Facere: "“They learn to do”: then it is what they learn. Here it is how they learn.",
            "Faciendī": "That is “of doing”, and there is no noun for it to lean on.",
            "Facientēs": "“While doing it, they learn”: that describes them. The line says “by”."
          },
          clues: [
            { say: "“By” is no genitive.", eliminates: "Faciendī" },
            { say: "It does not tell what they learn.", eliminates: "Facere" }
          ],
          why: "How do they learn? By doing: an ablative of means. So it is <i>faciendō</i>, with the <b>-ō</b> of <i>dōnō</i>." },
        { id: "c39-noun-11", type: "choice", shuffle: true, prompt: "The nominative is <i>amāre</i>. What is the genitive, “of loving”?",
          options: forms(["amandī", "amantis", "amātī", "amōris"]), answer: "amandī",
          whyNot: {
            amantis: "“Of one who loves”: a participle, with <b>-nt-</b>.",
            "amātī": "“Of one who was loved”: the perfect participle.",
            "amōris": "“Of love”: from <i>amor</i>, a noun of its own."
          },
          clues: [
            { say: "The deed is not over.", eliminates: "amātī" },
            { say: "It must be made from the verb <i>amō</i>.", eliminates: "amōris" }
          ],
          why: "<i>Ama<b>nd</b>ī</i>. The stem and <b>-nd-</b> stay, and only the ending changes: <i>amandī, amandō, amandum</i>." },
        { id: "c39-noun-12", type: "sentence", shuffle: true, prompt: WORDEN_PROMPT,
          words: [pr("Hic", "nom", "hic", "this"), v("est", "sum", "is"), n("modus", "nom", "modus"), P(T(GER("vīvendī", "gen", "vīvō", "live")), ".")],
          translation: "This is a way <b>of living</b>.",
          options: meanings([["ofliving", "of living"], ["byliving", "by living"], ["wholives", "of one who lives"], ["haslived", "has lived"]]), answer: "ofliving",
          whyNot: {
            byliving: "“By living” ends in <b>-ō</b>: <i>vīvendō</i>.",
            wholives: "“Of one who lives” is <i>vīventis</i>, with <b>-nt-</b>.",
            haslived: "“Has lived” is <i>vīxit</i>, a main verb."
          },
          clues: [
            { say: "The main verb is <i>est</i>.", eliminates: "haslived" },
            { say: "It names the deed, not a person.", eliminates: "wholives" }
          ],
          why: "A way of what? Of living. English has even taken the phrase over: people speak of a “modus vivendi”." },
        { id: "c39-noun-13", type: "choice", shuffle: true, prompt: "Which of these cannot be a gerund?",
          options: forms(["legendōs", "legendī", "legendō", "legendum"]), answer: "legendōs",
          whyNot: {
            "legendī": "“The art of reading” has this one: <i>ars legendī</i>.",
            "legendō": "“By reading” has this one: <i>legendō discunt</i>.",
            legendum: "After <i>ad</i> it stands: <i>ad legendum</i>, “for reading”."
          },
          clues: [
            { say: "<i>Dōnum</i> ends so too.", eliminates: "legendum" },
            { say: "One of the gerund’s cases ends in a long <b>-ī</b>.", eliminates: "legendī" }
          ],
          why: "A gerund has no plural and is never masculine. So <i>legendōs</i> must describe a noun, such as <i>librōs</i>." },
        { id: "c39-noun-14", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Agricola", "nom", "agricola"), FORAD(), T(GERA(GER("labōrandum", "acc", "labōrō", "working"), "ad")), P(v("surgit", "surgō", "gets up"), ".")],
          translation: "The farmer gets up <b>to work</b>.",
          options: cases(["acc", "nom", "gen", "abl"]), answer: "acc",
          whyNot: {
            nom: "The farmer is the subject. A gerund has no nominative.",
            gen: "“Of working” is <i>labōrandī</i>.",
            abl: "“By working” is <i>labōrandō</i>, and <i>ad</i> never has an ablative."
          },
          clues: [
            { say: "Who gets up?", eliminates: "nom" },
            { say: "Which case stands after <i>ad</i>?", eliminates: "abl" }
          ],
          why: "<i>Ad</i> has an accusative, so the gerund is <i>labōrandum</i>: he gets up for working, or as we say, to work." }
      ]
    },
    /* 2 ------------------------------------------------------------------ */
    {
      id: "c39-gen", n: 2, title: "The Art of Reading", notebook: "c39-gerund",
      blurb: "Ars legendī, tempus dormiendī, cupidus discendī.",
      briefing: [
        { mood: "wave", say: "“The art of reading”, “the hope of returning”, “time for sleeping”: in Latin all three have a gerund in the genitive." },
        { mood: "think", say: "It ends in <b>-ndī</b> and leans on a noun: <i>ars legendī, spēs redeundī, tempus dormiendī</i>." },
        { mood: "think", say: "English changes its little words: “time for sleeping”, “a chance to sleep”. Latin keeps the genitive for both." },
        { mood: "think", say: "<i>Cupidus</i>, “desirous, eager”, takes a genitive too: <i>cupidus discendī</i>, “desirous of learning” or “eager to learn”." },
        { mood: "search", say: "So do not trust “for” and “to”. Ask what the word leans on: a noun or <i>cupidus</i> wants the genitive." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "gen", text: "ars legendī: the art of reading" },
          { k: "gen", text: "tempus dormiendī: time for sleeping" },
          { k: "gen", text: "spēs redeundī: the hope of returning" },
          { k: "gen", text: "cupidus discendī: eager to learn" },
          { k: "gen", text: "ars bene dīcendī: it keeps its adverb" }
        ]
      },
      questions: [
        { id: "c39-gen-1", type: "choice", shuffle: true, gap: true, prompt: "“It is time <u>for sleeping</u>.”" + GAP_PROMPT,
          words: [n("Tempus", "nom", "tempus"), T(GER("dormiendī", "gen", "dormiō", "for sleeping")), P(v("est", "sum", "it is"), ".")],
          translation: "It is time <b>for sleeping</b>.",
          options: forms(["dormiendī", "dormiendō", "dormientis", "dormit"]), answer: "dormiendī",
          whyNot: {
            "dormiendō": "“For” looks like a dative. But to a Roman it is the time of sleeping.",
            dormientis: "“The time of one who sleeps”: that is a person, and he has <b>-nt-</b>.",
            dormit: "“He sleeps” is a second main verb. The line has <i>est</i>."
          },
          clues: [
            { say: "How many main verbs can stand here?", eliminates: "dormit" },
            { say: "<i>Tempus</i> takes “of”.", eliminates: "dormiendō" }
          ],
          why: "English says “time for sleeping”, Latin “the time of sleeping”. Beside <i>tempus</i> the gerund is a genitive: <i>dormiendī</i>." },
        { id: "c39-gen-2", type: "sentence", shuffle: true, prompt: WORDEN_PROMPT,
          words: [n("Spēs", "nom", "spēs"), T(GER("redeundī", "gen", "redeō", "go back")), n("nautās", "acc", "nauta", { g: "the sailors" }), P(v("iuvat", "iuvō", "helps"), ".")],
          translation: "The hope <b>of returning</b> helps the sailors.",
          options: meanings([["ofret", "of returning"], ["byret", "by returning"], ["whoret", "who are returning"], ["haveret", "have returned"]]), answer: "ofret",
          whyNot: {
            byret: "“By returning” is <i>redeundō</i>, with <b>-ō</b>.",
            whoret: "Sailors who are returning are <i>redeuntēs</i>, with <b>-nt-</b>.",
            haveret: "“They have returned” is <i>rediērunt</i>. They only hope for it."
          },
          clues: [
            { say: "They are still far away.", eliminates: "haveret" },
            { say: "It leans on <i>spēs</i>, not on <i>nautās</i>.", eliminates: "whoret" }
          ],
          why: "Hope of what? <i>Redeundī</i>, of returning. The stem of <i>eō</i> is <i>eu-</i> before <b>-nd-</b>, as in <i>euntis</i>." },
        { id: "c39-gen-3", type: "choice", shuffle: true, gap: true, prompt: "“He is eager <u>to learn</u>.”" + GAP_PROMPT,
          words: [T(GER("Discendī", "gen", "discō", "of learning")), pr("cupidus", "nom", "cupidus", "eager"), P(v("est", "sum", "he is"), ".")],
          translation: "He is eager <b>to learn</b>.",
          options: forms(["Discendī", "Discere", "Discendum", "Discēns"]), answer: "Discendī",
          whyNot: {
            Discere: "English says “eager to learn”. But <i>cupidus</i> wants a genitive: “desirous of”.",
            Discendum: "That is an accusative. It stands after <i>ad</i>.",
            "Discēns": "“While learning he is eager”: then it would describe him."
          },
          clues: [
            { say: "He wants it. He has not begun.", eliminates: "Discēns" },
            { say: "There is no <i>ad</i> in the line.", eliminates: "Discendum" }
          ],
          why: "<i>Cupidus</i> is “desirous of” or “eager for”, and what someone is eager for is a genitive: <i>discendī</i>." },
        { id: "c39-gen-4", type: "choice", shuffle: true, prompt: SAYS("ars bene dīcendī"),
          options: meanings([["art", "the art of speaking well"], ["good", "the art of a good speaker"], ["well", "the art was well told"], ["say", "to say something of art"]]), answer: "art",
          whyNot: {
            good: "“Of a good” would be <i>bonī</i>. <i>Bene</i> is “well” and goes with the verb.",
            well: "“Was told” is <i>dicta est</i>. There is no main verb here.",
            say: "“To say” is <i>dīcere</i>, and <i>ars</i> is no object."
          },
          clues: [
            { say: "It is a phrase and not a sentence.", eliminates: "well" },
            { say: "<i>Bene</i> is an adverb.", eliminates: "good" }
          ],
          why: "A gerund is a noun, but still a verb inside: it keeps its adverb, <i>bene</i>. Romans called the art of speeches so." },
        { id: "c39-gen-5", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Occāsiōnem", "acc", "occāsiō"), T(GER("loquendī", "gen", "loquor", "speaking")), P(v("petit", "petō", "she seeks"), ".")],
          translation: "She seeks an opportunity <b>to speak</b>.",
          options: cases(["gen", "acc", "dat", "nom"]), answer: "gen",
          whyNot: {
            acc: "The accusative is <i>occāsiōnem</i>. <i>Loquendī</i> ends in <b>-ī</b>.",
            dat: "A dative would end in <b>-ō</b>: <i>loquendō</i>.",
            nom: "A gerund has no nominative, and the subject is “she”."
          },
          clues: [
            { say: "Who seeks?", eliminates: "nom" },
            { say: "She does not seek the speaking. She seeks an opportunity.", eliminates: "acc" }
          ],
          why: "An opportunity of what? Of speaking. And you see that a deponent has a gerund like every verb: <i>loque<b>nd</b>ī</i>." },
        { id: "c39-gen-6", type: "choice", shuffle: true, prompt: LATIN("the art of teaching"),
          options: forms(["ars docendī", "ars docentis", "ars docēre", "ars docta"]), answer: "ars docendī",
          whyNot: {
            "ars docentis": "“The art of one who teaches”: a person, with <b>-nt-</b>.",
            "ars docēre": "A noun cannot lean on an infinitive. It wants a genitive.",
            "ars docta": "“The skilled art”: <i>doctus</i> is “taught, learned”."
          },
          clues: [
            { say: "It is not the art that learns something.", eliminates: "ars docta" },
            { say: "No teacher is named.", eliminates: "ars docentis" }
          ],
          why: "“Of teaching” is the gerund in the genitive: <i>doce<b>nd</b>ī</i>. The deed has <b>-nd-</b>, the one who does it <b>-nt-</b>." },
        { id: "c39-gen-7", type: "sentence", shuffle: true, prompt: WORDEN_PROMPT,
          words: [n("Fīnis", "nom", "fīnis"), T(GER("labōrandī", "gen", "labōrō", "work")), NON("nōn"), P(v("est", "sum", "there is"), ".")],
          translation: "There is no end <b>of working</b>.",
          options: meanings([["ofworking", "of working"], ["workers", "of the workers"], ["ofwork", "of the hard work"], ["hasworked", "has worked"]]), answer: "ofworking",
          whyNot: {
            workers: "“Of those who work” is <i>labōrantium</i>, with <b>-nt-</b>.",
            ofwork: "That is the noun: <i>labōris dūrī</i>. Here you see a verb with <b>-nd-</b>.",
            hasworked: "“Has worked” is <i>labōrāvit</i>."
          },
          clues: [
            { say: "The line has its main verb.", eliminates: "hasworked" },
            { say: "It is not about people.", eliminates: "workers" }
          ],
          why: "An end of what? Of working. <i>Labōrandī</i> comes from <i>labōrō</i> and leans on <i>fīnis</i>." },
        { id: "c39-gen-8", type: "choice", shuffle: true, prompt: "Beside which word can <i>audiendī</i> stand?",
          options: forms(["cupidus", "ad", "dē", "in"]), answer: "cupidus",
          whyNot: {
            ad: "After <i>ad</i> it is <i>audiendum</i>, an accusative.",
            "dē": "After <i>dē</i> it is <i>audiendō</i>, an ablative.",
            in: "After <i>in</i> it is <i>audiendō</i>, an ablative."
          },
          clues: [
            { say: "Look for something that takes a genitive.", eliminates: "ad" },
            { say: "A preposition never has a genitive.", eliminates: "dē" }
          ],
          why: "<i>Cupidus audiendī</i>, “eager to hear”. No preposition takes a genitive, but an adjective of wanting does." },
        { id: "c39-gen-9", type: "choice", shuffle: true, gap: true, prompt: "“They have the habit <u>of giving</u>.”" + GAP_PROMPT,
          words: [n("Mōrem", "acc", "mōs"), T(GER("dandī", "gen", "dō", "of giving")), P(v("habent", "habeō", "they have"), ".")],
          translation: "They have the habit <b>of giving</b>.",
          options: forms(["dandī", "dantis", "dandō", "datī"]), answer: "dandī",
          whyNot: {
            dantis: "“The habit of one who gives”: that is a person. They have it themselves.",
            "dandō": "“By giving” would tell how. Here a noun waits for an “of”.",
            "datī": "“Of one who was given”: the perfect participle."
          },
          clues: [
            { say: "They are the ones who give.", eliminates: "datī" },
            { say: "Ask: which habit?", eliminates: "dandō" }
          ],
          why: "<i>Dō, dare</i> has a short <b>a</b>, and so has the gerund: <i>da<b>nd</b>ī</i>. A habit of what? Of giving." },
        { id: "c39-gen-10", type: "choice", shuffle: true, prompt: "<i>Mulierēs audiendī cupidae sunt.</i> What do the women want?",
          options: meanings([["hear", "To hear something"], ["heard", "To be heard"], ["love", "To be loved"], ["leave", "To go away"]]), answer: "hear",
          whyNot: {
            heard: "A gerund is active: they hear. “To be heard” is <i>audīrī</i>.",
            love: "<i>Cupidae</i> is “eager”, not “loved”.",
            leave: "<i>Audiendī</i> comes from <i>audiō</i>, “hear”."
          },
          clues: [
            { say: "Which verb do you see in it?", eliminates: "leave" },
            { say: "<i>Cupidus</i> tells of someone who desires.", eliminates: "love" }
          ],
          why: "<i>Audiendī cupidae</i>: “desirous of hearing”. The gerund is always active, as English “hearing” is." },
        { id: "c39-gen-11", type: "choice", shuffle: true, gap: true, prompt: "“They hear the plan <u>to depart</u>.”" + GAP_PROMPT,
          words: [n("Cōnsilium", "acc", "cōnsilium"), T(GER("discēdendī", "gen", "discēdō", "of departing")), P(v("audiunt", "audiō", "they hear"), ".")],
          translation: "They hear the plan <b>to depart</b>.",
          options: forms(["discēdendī", "discēdere", "discēdentis", "discēdendō"]), answer: "discēdendī",
          whyNot: {
            "discēdere": "“To depart” is only the English. A noun has a genitive beside it.",
            "discēdentis": "“The plan of one who is departing”: a person.",
            "discēdendō": "“By departing” tells how. But the departing is still to come."
          },
          clues: [
            { say: "No person stands in the line.", eliminates: "discēdentis" },
            { say: "A plan of what?", eliminates: "discēdere" }
          ],
          why: "A plan of what? Of departing. English may say “a plan to depart”, but Latin leans the gerund on <i>cōnsilium</i>." },
        { id: "c39-gen-12", type: "choice", shuffle: true, prompt: SAYS("Modum vīvendī mūtant"),
          options: meanings([["way", "They change their way of living"], ["live", "They live in many ways"], ["changed", "Their way of living was changed"], ["must", "They must live in another way"]]), answer: "way",
          whyNot: {
            live: "<i>Mūtant</i> is “they change”, and <i>modum</i> is only one way.",
            changed: "<i>Mūtant</i> is active: they do it themselves.",
            must: "“They must live” would be <i>vīvendum est</i>, with a form of <i>sum</i>."
          },
          clues: [
            { say: "Who does the changing?", eliminates: "changed" },
            { say: "There is no form of <i>sum</i>.", eliminates: "must" }
          ],
          why: "<i>Modum</i> is the object of <i>mūtant</i>, and <i>vīvendī</i> leans on it: which way? The way of living." },
        { id: "c39-gen-13", type: "choice", shuffle: true, prompt: "Which phrase has a gerund?",
          options: forms(["amor discendī", "amor discipulī", "amor frātris", "amor meus"]), answer: "amor discendī",
          whyNot: {
            "amor discipulī": "“A student’s love”: a noun for a person.",
            "amor frātris": "“A brother’s love”: a noun of the third declension.",
            "amor meus": "“My love”: an adjective."
          },
          clues: [
            { say: "A gerund beside a noun is a genitive.", eliminates: "amor meus" },
            { say: "It must be made from a verb.", eliminates: "amor discipulī" }
          ],
          why: "<i>Discendī</i>, “of learning”, has the <b>-nd-</b>. The other words lean on <i>amor</i> too, but no verb is in them." },
        { id: "c39-gen-14", type: "sentence", shuffle: true, prompt: WORDEN_PROMPT,
          words: [pr("Cupidī", "nom", "cupidus", "eager"), T(GER("videndī", "gen", "videō", "see")), IN("in", "into"), AFTER(n("urbem", "acc", "urbs"), "in"), P(v("veniunt", "veniō", "they come"), ".")],
          translation: "Eager <b>to see</b>, they come into the city.",
          options: meanings([["tosee", "to see"], ["beseen", "to be seen"], ["saw", "they saw"], ["bysee", "by seeing"]]), answer: "tosee",
          whyNot: {
            beseen: "A gerund is active. “To be seen” is a passive.",
            saw: "“They saw” is <i>vīdērunt</i>. They are only on their way.",
            bysee: "“By seeing” is <i>videndō</i>."
          },
          clues: [
            { say: "The main verb is <i>veniunt</i>.", eliminates: "saw" },
            { say: "<i>Cupidī</i> wants a genitive.", eliminates: "bysee" }
          ],
          why: "<i>Cupidī videndī</i>, “desirous of seeing”: in better English “eager to see”. They come because they want to look around." }
      ]
    },
    /* 3 ------------------------------------------------------------------ */
    {
      id: "c39-abl", n: 3, title: "By Reading, About Reading", notebook: "c39-gerund",
      blurb: "Legendō discimus; dē legendō, in legendō, ex legendō.",
      briefing: [
        { mood: "wave", say: "“We learn by reading.” How do we learn? An ablative tells it, as in <i>oculīs vidēmus</i>, “we see with our eyes”." },
        { mood: "think", say: "<i>Legendō discimus.</i> No preposition stands there: reading is the means we use, and <b>-ō</b> says “by”." },
        { mood: "think", say: "With a preposition it says more: <i>dē legendō</i>, “about reading”; <i>in legendō</i>, “in reading”; <i>ex legendō</i>, “from reading”." },
        { mood: "think", say: "The dative looks the same: <i>legendō studet</i>, “she is eager for reading”. It is rare, and the verb tells you." },
        { mood: "search", say: "After a preposition Latin never has an infinitive. If you want to write <i>dē legere</i>, take the gerund." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "abl", text: "legendō: by reading" },
          { k: "abl", text: "dē legendō: about reading" },
          { k: "abl", text: "in legendō: in reading" },
          { k: "dat", text: "legendō studet: is eager for reading" },
          { k: "verb", text: "no infinitive after a preposition" }
        ]
      },
      questions: [
        { id: "c39-abl-1", type: "choice", shuffle: true, gap: true, prompt: "“We learn <u>by reading</u>.”" + GAP_PROMPT,
          words: [T(GER("Legendō", "abl", "legō", "by reading")), P(v("discimus", "discō", "we learn"), ".")],
          translation: "We learn <b>by reading</b>.",
          options: forms(["Legendō", "Legere", "Legendī", "Legentem"]), answer: "Legendō",
          whyNot: {
            Legere: "“We learn to read”: then reading is what we learn. Here it is how.",
            "Legendī": "“Of reading” leans on a noun, and there is none.",
            Legentem: "“We learn one who reads”? A person is no lesson."
          },
          clues: [
            { say: "There is no “of” in the line.", eliminates: "Legendī" },
            { say: "It answers “how”, not “what”.", eliminates: "Legere" }
          ],
          why: "How do we learn? By reading. The means is an ablative without a preposition: <i>legendō</i>." },
        { id: "c39-abl-2", type: "choice", shuffle: true, gap: true, prompt: "“He wrote a book <u>about living</u>.”" + GAP_PROMPT,
          words: [n("Librum", "acc", "liber"), DE(), T(GERA(GER("vīvendō", "abl", "vīvō", "living"), "dē")), P(v("scrīpsit", "scrībō", "he wrote"), ".")],
          translation: "He wrote a book about <b>living</b>.",
          options: forms(["vīvendō", "vīvere", "vīvendī", "vīvendum"]), answer: "vīvendō",
          whyNot: {
            "vīvere": "After a preposition an infinitive never stands.",
            "vīvendī": "“Of living” needs no preposition. <i>Dē</i> has no genitive.",
            "vīvendum": "That form stands after <i>ad</i>. <i>Dē</i> takes another case."
          },
          clues: [
            { say: "<i>Dē</i> wants a word with a case ending.", eliminates: "vīvere" },
            { say: "<i>Dē</i> is “about”, not “of”.", eliminates: "vīvendī" }
          ],
          why: "<i>Dē</i> takes an ablative, and the gerund has one: <i>dē vīvendō</i>, “about living” or “on how to live”." },
        { id: "c39-abl-3", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Magistra", "nom", "magister", { g: "the teacher" }), T(GOES(GER("legendō", "dat", "legō", "reading"), "studeō")), P(v("studet", "studeō", "is eager for"), ".")],
          translation: "The teacher is eager <b>for reading</b>.",
          options: cases(["dat", "abl", "gen", "acc"]), answer: "dat",
          whyNot: {
            abl: "The form could be one. But <i>studeō</i> asks “for what?” and takes a dative.",
            gen: "“Of reading” ends in <b>-ī</b>: <i>legendī</i>.",
            acc: "The accusative ends in <b>-um</b>, and <i>studeō</i> does not take it."
          },
          clues: [
            { say: "Look at the last letter.", eliminates: "acc" },
            { say: "Is it how she is eager, or for what?", eliminates: "abl" }
          ],
          why: "<i>Studeō</i> takes a dative, and a gerund can be one: <i>legendō</i>, “for reading”. You will not meet it often." },
        { id: "c39-abl-4", type: "sentence", shuffle: true, prompt: WORDEN_PROMPT,
          words: [T(GER("Errandō", "abl", "errō", "make a mistake")), P(v("discimus", "discō", "we learn"), ".")],
          translation: "We learn <b>by making mistakes</b>.",
          options: meanings([["byerr", "by making mistakes"], ["oferr", "of making mistakes"], ["whoerr", "those who make mistakes"], ["noerr", "without a mistake"]]), answer: "byerr",
          whyNot: {
            oferr: "“Of making mistakes” is <i>errandī</i>.",
            whoerr: "“Those who make mistakes” are <i>errantēs</i>, with <b>-nt-</b>.",
            noerr: "“Without” is <i>sine</i>, and it is not in the line."
          },
          clues: [
            { say: "It names a deed, not people.", eliminates: "whoerr" },
            { say: "The last letter is an <b>-ō</b>.", eliminates: "oferr" }
          ],
          why: "<i>Erra<b>nd</b>ō</i> tells how we learn: by making mistakes. So one mistake is no reason to be sad." },
        { id: "c39-abl-5", type: "choice", shuffle: true, gap: true, prompt: "“She is swift <u>in answering</u>.”" + GAP_PROMPT,
          words: [pr("Celeris", "nom", "celer", "swift"), IN("in", "in"), T(GERA(GER("respondendō", "abl", "respondeō", "answering"), "in")), P(v("est", "sum", "she is"), ".")],
          translation: "She is swift in <b>answering</b>.",
          options: forms(["respondendō", "respondendum", "respondēre", "respondentem"]), answer: "respondendō",
          whyNot: {
            respondendum: "<i>In</i> with an accusative is “into”. She goes into nothing.",
            "respondēre": "An infinitive has no case endings, so it cannot stand after <i>in</i>.",
            respondentem: "“Into someone who answers”: no one else is there."
          },
          clues: [
            { say: "A preposition wants a noun’s ending.", eliminates: "respondēre" },
            { say: "It is about what she does well.", eliminates: "respondentem" }
          ],
          why: "Where is she swift? In answering. <i>In</i> takes an ablative here: <i>in respondendō</i>." },
        { id: "c39-abl-6", type: "choice", shuffle: true, prompt: OFING("loquor, loquī, locūtus sum", "by speaking"),
          options: forms(["loquendō", "loquī", "loquēns", "locūtus"]), answer: "loquendō",
          whyNot: {
            "loquī": "“To speak”: the infinitive of the deponent.",
            "loquēns": "“While speaking”: a participle, and it describes someone.",
            "locūtus": "“Having spoken”: then the speaking is over."
          },
          clues: [
            { say: "It is not over yet.", eliminates: "locūtus" },
            { say: "“By” is an ablative.", eliminates: "loquī" }
          ],
          why: "A deponent makes its gerund like every other verb: <i>loque<b>nd</b>ō</i>, “by speaking”." },
        { id: "c39-abl-7", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Nauta", "nom", "nauta"), DE(), T(GERA(GER("nāvigandō", "abl", "nāvigō", "sailing"), "dē")), P(v("nārrat", "nārrō", "tells"), ".")],
          translation: "The sailor tells about <b>sailing</b>.",
          options: cases(["abl", "dat", "gen", "acc"]), answer: "abl",
          whyNot: {
            dat: "The form could be one. But a preposition never takes a dative.",
            gen: "“Of sailing” is <i>nāvigandī</i>.",
            acc: "“For sailing” is <i>ad nāvigandum</i>."
          },
          clues: [
            { say: "What stands before it?", eliminates: "dat" },
            { say: "The last letter is no <b>-ī</b>.", eliminates: "gen" }
          ],
          why: "<i>Dē</i> takes an ablative, so <i>nāvigandō</i> is one: “about sailing”. The sailor has much to tell." },
        { id: "c39-abl-8", type: "choice", shuffle: true, prompt: SAYS("Cōtīdiē currendō valet"),
          options: meanings([["run", "He is strong because he runs daily"], ["must", "He must run every day"], ["wants", "He wants to be strong and run"], ["late", "He runs late every day"]]), answer: "run",
          whyNot: {
            must: "“He must run” would be <i>currendum est</i>.",
            wants: "No word for “want” stands there.",
            late: "<i>Cōtīdiē</i> is “every day”, and nobody is late."
          },
          clues: [
            { say: "Nobody only wants it. He does it.", eliminates: "wants" },
            { say: "There is no form of <i>sum</i>.", eliminates: "must" }
          ],
          why: "“By running every day he is strong.” The gerund tells how he got so, and it keeps its adverb <i>cōtīdiē</i>." },
        { id: "c39-abl-9", type: "choice", shuffle: true, prompt: "After which word can <i>scrībendō</i> stand?",
          options: forms(["dē", "ad", "cupidus", "tempus"]), answer: "dē",
          whyNot: {
            ad: "After <i>ad</i> it is <i>scrībendum</i>.",
            cupidus: "After <i>cupidus</i> it is <i>scrībendī</i>, a genitive.",
            tempus: "“Time for writing” is <i>tempus scrībendī</i>."
          },
          clues: [
            { say: "<i>Ad</i> has an accusative.", eliminates: "ad" },
            { say: "A noun wants a genitive beside it.", eliminates: "tempus" }
          ],
          why: "<i>Dē scrībendō</i>, “about writing”: <i>dē</i> takes an ablative, and that ends in <b>-ō</b>." },
        { id: "c39-abl-10", type: "choice", shuffle: true, gap: true, prompt: "“She learns much <u>from hearing</u>.”" + GAP_PROMPT,
          words: [EX("Ex"), T(GERA(GER("audiendō", "abl", "audiō", "hearing"), "ex")), pr("multa", "acc", "multus", "much, many things"), P(v("discit", "discō", "she learns"), ".")],
          translation: "She learns much <b>from hearing</b>.",
          options: forms(["audiendō", "audīre", "audiendīs", "audiendum"]), answer: "audiendō",
          whyNot: {
            "audīre": "An infinitive cannot follow <i>ex</i>: it has no case ending.",
            "audiendīs": "That is a plural, and a gerund has none.",
            audiendum: "<i>Ex</i> does not take an accusative."
          },
          clues: [
            { say: "“Hearing” is one thing.", eliminates: "audiendīs" },
            { say: "Which case stands after <i>ex</i>?", eliminates: "audiendum" }
          ],
          why: "The infinitive has no endings for “from”, “in” or “about”. So the gerund helps out: <i>ex audiendō</i>, “from hearing”." },
        { id: "c39-abl-11", type: "sentence", shuffle: true, prompt: WORDEN_PROMPT,
          words: [T(GER("Quaerendō", "abl", "quaerō", "ask")), n("viam", "acc", "via", { g: "the road" }), P(v("invēnī", "inveniō", "I found"), ".")],
          translation: "I found the road <b>by asking</b>.",
          options: meanings([["byask", "by asking"], ["toask", "to ask"], ["asked", "asked by someone"], ["ofask", "of asking"]]), answer: "byask",
          whyNot: {
            toask: "“To ask” would tell what for: <i>ut quaererem</i>.",
            asked: "“Asked” is <i>quaesītus</i>, and no one asked me.",
            ofask: "“Of asking” is <i>quaerendī</i>."
          },
          clues: [
            { say: "I did it myself.", eliminates: "asked" },
            { say: "It tells how I found the road.", eliminates: "toask" }
          ],
          why: "How did I find it? By asking. The gerund is the tool here, just as eyes are the tool in <i>oculīs vīdī</i>." },
        { id: "c39-abl-12", type: "choice", shuffle: true, gap: true, prompt: "“<u>By walking</u> we saw many things.”" + GAP_PROMPT,
          words: [T(GER("Ambulandō", "abl", "ambulō", "by walking")), pr("multa", "acc", "multus", "many things"), P(v("vīdimus", "videō", "we saw"), ".")],
          translation: "<b>By walking</b> we saw many things.",
          options: forms(["Ambulandō", "Ambulāre", "Ambulantem", "Ambulātum"]), answer: "Ambulandō",
          whyNot: {
            "Ambulāre": "“To walk”: that does not tell how we saw so much.",
            Ambulantem: "“We saw someone who was walking”: then we did not walk.",
            "Ambulātum": "A supine tells what for, and it needs a verb of going."
          },
          clues: [
            { say: "We are the ones who walked.", eliminates: "Ambulantem" },
            { say: "“We saw” is no verb of going.", eliminates: "Ambulātum" }
          ],
          why: "<i>Ambulō</i>, “walk”, has no object, but every such verb has a gerund: <i>ambulandō</i>, “by walking”." },
        { id: "c39-abl-13", type: "choice", shuffle: true, prompt: "<i>Dandō multōs amīcōs invēnit.</i> How did she find so many friends?",
          options: meanings([["giving", "By giving"], ["taking", "By taking"], ["given", "They were given to her"], ["asking", "By asking for them"]]), answer: "giving",
          whyNot: {
            taking: "<i>Dō</i> is “give”. “By taking” is <i>capiendō</i>.",
            given: "“Given” is <i>datōs</i>, and it would describe the friends.",
            asking: "“By asking” is <i>rogandō</i>."
          },
          clues: [
            { say: "<i>Dandō</i> does not agree with <i>amīcōs</i>.", eliminates: "given" },
            { say: "Which verb is it from?", eliminates: "taking" }
          ],
          why: "<i>Da<b>nd</b>ō</i> is “by giving”: that is how she did it. Whoever likes to give finds friends." },
        { id: "c39-abl-14", type: "choice", shuffle: true, prompt: "<i>In legendō errat.</i> When does he make mistakes?",
          options: meanings([["reads", "While he reads"], ["writes", "While he writes"], ["stops", "When he stops reading"], ["hears", "When others read to him"]]), answer: "reads",
          whyNot: {
            writes: "“In writing” is <i>in scrībendō</i>.",
            stops: "<i>In</i> is “in”, so he is still at it.",
            hears: "A gerund is active: he reads himself."
          },
          clues: [
            { say: "<i>Legendō</i> comes from <i>legō</i>.", eliminates: "writes" },
            { say: "Does he read himself, or do the others?", eliminates: "hears" }
          ],
          why: "“In reading he makes mistakes”: <i>in</i> with the gerund in the ablative says at what he does it." }
      ]
    },
    /* 4 ------------------------------------------------------------------ */
    {
      id: "c39-ad", n: 4, title: "For Reading, for Sleeping", notebook: "c39-gerund",
      blurb: "Ad legendum: what a thing is good for, or is done for.",
      briefing: [
        { mood: "wave", say: "What is a lamp good for? For reading. Latin says it with <i>ad</i> and a gerund: <i>ad legendum</i>." },
        { mood: "think", say: "<i>Ad</i> takes an accusative, so the ending is <b>-um</b>: <i>ad discendum, ad audiendum, ad currendum</i>." },
        { mood: "think", say: "It stands beside words such as <i>ūtilis</i>, “useful”, and <i>idōneus</i>, “fit”: <i>locus ad dormiendum idōneus</i>." },
        { mood: "think", say: "It also tells what someone does a thing for: <i>ad discendum veniunt</i>, “they come to learn”." },
        { mood: "search", say: "English says “to learn”, but never write <i>ad</i> with an infinitive. A preposition wants a noun, and the gerund is one." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "acc", text: "ad legendum: for reading, to read" },
          { k: "acc", text: "ūtilis ad legendum: useful for reading" },
          { k: "acc", text: "idōneus ad dormiendum: fit for sleeping" },
          { k: "acc", text: "ad discendum veniunt: they come to learn" },
          { k: "acc", text: "ad takes -um, never an infinitive" }
        ]
      },
      questions: [
        { id: "c39-ad-1", type: "choice", shuffle: true, gap: true, prompt: "“They come <u>to learn</u>.”" + GAP_PROMPT,
          words: [FORAD("Ad"), T(GERA(GER("discendum", "acc", "discō", "learning"), "ad")), P(v("veniunt", "veniō", "they come"), ".")],
          translation: "They come <b>to learn</b>.",
          options: forms(["discendum", "discere", "discendō", "discunt"]), answer: "discendum",
          whyNot: {
            discere: "English says “to learn”. But after <i>ad</i> Latin needs an accusative.",
            "discendō": "That is “by learning”. <i>Ad</i> has no ablative.",
            discunt: "“They learn” is a main verb. It cannot follow <i>ad</i>."
          },
          clues: [
            { say: "The line has its main verb.", eliminates: "discunt" },
            { say: "It tells what for, not how.", eliminates: "discendō" }
          ],
          why: "<i>Ad</i> with a gerund tells what for: <i>ad discendum</i>, “for learning”. In good English that is “to learn”." },
        { id: "c39-ad-2", type: "choice", shuffle: true, gap: true, prompt: "“It is useful <u>for reading</u>.”" + GAP_PROMPT,
          words: [pr("Ūtile", "nom", "ūtilis", "useful"), FORAD(), T(GERA(GER("legendum", "acc", "legō", "reading"), "ad")), P(v("est", "sum", "it is"), ".")],
          translation: "It is useful <b>for reading</b>.",
          options: forms(["legendum", "legendī", "legere", "lēctum"]), answer: "legendum",
          whyNot: {
            "legendī": "“Of reading” never stands after <i>ad</i>.",
            legere: "A Roman never puts an infinitive after <i>ad</i>.",
            "lēctum": "“Read”, of something that was read. The reading is still to come."
          },
          clues: [
            { say: "Nothing has been read yet.", eliminates: "lēctum" },
            { say: "<i>Ad</i> has no genitive.", eliminates: "legendī" }
          ],
          why: "What is it useful for? <i>Ad legendum</i>, “for reading”. The gerund takes the accusative that <i>ad</i> wants." },
        { id: "c39-ad-3", type: "sentence", shuffle: true, prompt: WORDEN_PROMPT,
          words: [n("Locus", "nom", "locus"), FORAD(), T(GERA(GER("dormiendum", "acc", "dormiō", "sleep"), "ad")), pr("idōneus", "nom", "idōneus", "fit"), P(v("est", "sum", "is"), ".")],
          translation: "The place is fit for <b>sleeping</b>.",
          options: meanings([["sleeping", "sleeping"], ["sleeper", "one who sleeps"], ["slept", "has slept"], ["mustsleep", "must sleep"]]), answer: "sleeping",
          whyNot: {
            sleeper: "“One who sleeps” is <i>dormientem</i>, with <b>-nt-</b>.",
            slept: "“Has slept” is <i>dormīvit</i>.",
            mustsleep: "“One must sleep” is <i>dormiendum est</i>. But here <i>est</i> goes with <i>idōneus</i>."
          },
          clues: [
            { say: "Nobody has slept there yet.", eliminates: "slept" },
            { say: "The deed is meant, not a person.", eliminates: "sleeper" }
          ],
          why: "<i>Idōneus</i> is “fit”, and <i>ad</i> says for what: <i>ad dormiendum</i>, “for sleeping”." },
        { id: "c39-ad-4", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Amīcōs", "acc", "amīcus", { g: "friends" }), FORAD(), T(GERA(GER("cēnandum", "acc", "cēnō", "dining"), "ad")), P(v("vocat", "vocō", "he calls"), ".")],
          translation: "He calls his friends <b>to dine</b>.",
          options: cases(["acc", "nom", "gen", "dat"]), answer: "acc",
          whyNot: {
            nom: "A gerund has no nominative. The subject is “he”.",
            gen: "“Of dining” is <i>cēnandī</i>.",
            dat: "“For” sounds like a dative, but no preposition takes one."
          },
          clues: [
            { say: "Who calls?", eliminates: "nom" },
            { say: "Look at the little word before it.", eliminates: "dat" }
          ],
          why: "<i>Ad</i> takes an accusative: <i>ad cēnandum</i>, “for dining”. That is what he calls them for." },
        { id: "c39-ad-5", type: "choice", shuffle: true, prompt: LATIN("ready for running"),
          options: forms(["parātus ad currendum", "parātus ad currentem", "parātus currendō", "parātus ad currere"]), answer: "parātus ad currendum",
          whyNot: {
            "parātus ad currentem": "“Ready for one who runs”: a person.",
            "parātus currendō": "“Prepared by running”: the <b>-ō</b> tells how he got ready.",
            "parātus ad currere": "<i>Ad</i> with an infinitive is never right."
          },
          clues: [
            { say: "“For” needs its little word.", eliminates: "parātus currendō" },
            { say: "He wants to run himself.", eliminates: "parātus ad currentem" }
          ],
          why: "Ready for what? <i>Ad currendum</i>. <i>Parātus</i>, “prepared”, is from <i>parō</i>, and <i>ad</i> with the gerund says for what." },
        { id: "c39-ad-6", type: "choice", shuffle: true, prompt: "<i>Oculī ad videndum, aurēs ad audiendum sunt.</i> What are ears for?",
          options: meanings([["hear", "For hearing"], ["see", "For seeing"], ["heard", "For being heard"], ["listen", "For those who hear"]]), answer: "hear",
          whyNot: {
            see: "<i>Ad videndum</i> is said of the eyes, <i>oculī</i>.",
            heard: "A gerund is active: ears hear, and voices are heard.",
            listen: "“For those who hear” would be <i>ad audientēs</i>."
          },
          clues: [
            { say: "Which of the two words are the ears?", eliminates: "see" },
            { say: "It names a deed.", eliminates: "listen" }
          ],
          why: "<i>Aurēs</i> are ears, and <i>ad audiendum</i> says what they are for: hearing. The gerund is always active." },
        { id: "c39-ad-7", type: "sentence", shuffle: true, prompt: WORDEN_PROMPT,
          words: [n("Ventus", "nom", "ventus"), FORAD(), T(GERA(GER("nāvigandum", "acc", "nāvigō", "sail"), "ad")), pr("bonus", "nom", "bonus", "good"), P(v("est", "sum", "is"), ".")],
          translation: "The wind is good for <b>sailing</b>.",
          options: meanings([["sailing", "sailing"], ["sailors", "the sailors"], ["ship", "a ship"], ["sailed", "has sailed"]]), answer: "sailing",
          whyNot: {
            sailors: "“The sailors” would be <i>nautās</i>, a noun of its own.",
            ship: "“A ship” would be <i>nāvem</i>.",
            sailed: "“Has sailed” is <i>nāvigāvit</i>."
          },
          clues: [
            { say: "The main verb is <i>est</i>.", eliminates: "sailed" },
            { say: "It has <b>-nd-</b>, so a verb is in it.", eliminates: "ship" }
          ],
          why: "<i>Nāvigō</i> is “sail”. What is this wind good for? <i>Ad nāvigandum</i>, for sailing." },
        { id: "c39-ad-8", type: "choice", shuffle: true, prompt: "Three of these are good Latin. Which one is not?",
          options: forms(["ad legere", "ad legendum", "cupidus legendī", "dē legendō"]), answer: "ad legere",
          whyNot: {
            "ad legendum": "<i>Ad</i> with an accusative: “for reading”. It is right.",
            "cupidus legendī": "<i>Cupidus</i> with a genitive: “eager to read”. It is right.",
            "dē legendō": "<i>Dē</i> with an ablative: “about reading”. It is right."
          },
          clues: [
            { say: "<i>Cupidus</i> wants an “of”, and it has one.", eliminates: "cupidus legendī" },
            { say: "<i>Dē</i> wants an ablative, and it has one.", eliminates: "dē legendō" }
          ],
          why: "An infinitive never stands after a preposition. The gerund was made for that: <i>ad legendum</i>." },
        { id: "c39-ad-9", type: "choice", shuffle: true, gap: true, prompt: "“We stay <u>to hear</u>.”" + GAP_PROMPT,
          words: [FORAD("Ad"), T(GERA(GER("audiendum", "acc", "audiō", "hearing"), "ad")), P(v("manēmus", "(re)maneō", "we stay"), ".")],
          translation: "We stay <b>to hear</b>.",
          options: forms(["audiendum", "audīre", "audiendō", "audientēs"]), answer: "audiendum",
          whyNot: {
            "audīre": "“To hear” in English. But <i>ad</i> needs a noun in the accusative.",
            "audiendō": "That is “by hearing”, and it has no <i>ad</i>.",
            "audientēs": "“To those who hear”: then we would go to people."
          },
          clues: [
            { say: "We go to no one.", eliminates: "audientēs" },
            { say: "It does not tell how we stay.", eliminates: "audiendō" }
          ],
          why: "What do we stay for? <i>Ad audiendum</i>. A supine could not stand here, for staying is no way of going." },
        { id: "c39-ad-10", type: "choice", shuffle: true, prompt: "<i>Ad ambulandum exit.</i> Why does she go out?",
          options: meanings([["walk", "To take a walk"], ["play", "To play"], ["meet", "To meet someone on a walk"], ["home", "To go home"]]), answer: "walk",
          whyNot: {
            play: "<i>Ambulō</i> is “walk”, not “play”.",
            meet: "“Someone on a walk” would be <i>ambulantem</i>, with <b>-nt-</b>.",
            home: "<i>Exit</i> is “goes out”: she is leaving the house."
          },
          clues: [
            { say: "She was at home before.", eliminates: "home" },
            { say: "No other person is named.", eliminates: "meet" }
          ],
          why: "<i>Ad ambulandum</i>, “for walking”, says what she goes out for." },
        { id: "c39-ad-11", type: "choice", shuffle: true, prompt: SAYS("Omnia ad discēdendum parāta sunt"),
          options: meanings([["ready", "All is ready for departing"], ["all", "All people get ready to depart"], ["left", "All of them have departed"], ["must", "All of them must depart"]]), answer: "ready",
          whyNot: {
            all: "<i>Omnia</i> is neuter: “all things”, not “all people”.",
            left: "“They have departed” is <i>discessērunt</i>.",
            must: "“They must depart” is <i>discēdendum est</i>, without <i>ad</i>."
          },
          clues: [
            { say: "They have not gone yet.", eliminates: "left" },
            { say: "Look at the ending of <i>omnia</i>.", eliminates: "all" }
          ],
          why: "<i>Omnia parāta sunt</i>: all things have been made ready. For what? <i>Ad discēdendum</i>, for departing." },
        { id: "c39-ad-12", type: "choice", shuffle: true, gap: true, prompt: "“The boys came <u>to try</u>.”" + GAP_PROMPT,
          words: [n("Puerī", "nom", "puer", { g: "the boys" }), FORAD("ad"), T(GERA(GER("experiendum", "acc", "experior", "trying"), "ad")), P(v("vēnērunt", "veniō", "they came"), ".")],
          translation: "The boys came <b>to try</b>.",
          options: forms(["experiendum", "experīrī", "expertī", "experiuntur"]), answer: "experiendum",
          whyNot: {
            "experīrī": "“To try”: the infinitive of the deponent. After <i>ad</i> it has no place.",
            "expertī": "“Having tried”: then it is over.",
            experiuntur: "“They try” is a main verb, and the line has one: <i>vēnērunt</i>."
          },
          clues: [
            { say: "They have not tried yet.", eliminates: "expertī" },
            { say: "One main verb is enough.", eliminates: "experiuntur" }
          ],
          why: "<i>Experior</i> is a deponent, but its gerund looks like all others: <i>experie<b>nd</b>um</i>." },
        { id: "c39-ad-13", type: "choice", shuffle: true, prompt: "<i>Ad legendum</i> and <i>legendō</i>: how do they differ?",
          options: meanings([["for", "“For reading” and “by reading”"], ["same", "They do not differ"], ["num", "One book and many books"], ["past", "Now and long ago"]]), answer: "for",
          whyNot: {
            same: "<i>Ad</i> with <b>-um</b> looks forward to the reading. <b>-ō</b> tells how.",
            num: "A gerund has no plural, and no book is named.",
            past: "A gerund tells no time. The main verb does."
          },
          clues: [
            { say: "Is <b>-ō</b> a plural?", eliminates: "num" },
            { say: "<i>Ad</i> has to do with an aim.", eliminates: "past" }
          ],
          why: "<i>Ad legendum</i> says what for, <i>legendō</i> says how: <i>ad legendum venit</i>, but <i>legendō discit</i>." },
        { id: "c39-ad-14", type: "sentence", shuffle: true, prompt: WORDEN_PROMPT,
          words: [pr("Quid", "nom", "quis", "what?"), FORAD(), T(GERA(GER("vīvendum", "acc", "vīvō", "live"), "ad")), NECESSE(), P(v("est", "sum", "is"), "?")],
          translation: "What is necessary for <b>living</b>?",
          options: meanings([["living", "living"], ["life", "the life"], ["alive", "one who is alive"], ["lived", "to have lived"]]), answer: "living",
          whyNot: {
            life: "“The life” is the noun <i>vītam</i>.",
            alive: "“One who is alive” is <i>vīvum</i>, an adjective.",
            lived: "“To have lived” is <i>vīxisse</i>. After <i>ad</i> it cannot stand."
          },
          clues: [
            { say: "<i>Ad</i> never has an infinitive.", eliminates: "lived" },
            { say: "No person is described.", eliminates: "alive" }
          ],
          why: "<i>Ad vīvendum</i>, “for living”: what do we need in order to live? <i>Necesse</i> is “necessary”." }
      ]
    },
    /* 5 ------------------------------------------------------------------ */
    {
      id: "c39-four", n: 5, title: "Four Words for “Reading”", notebook: "c39-reading",
      blurb: "Legit, legēns, legere, legendī: one -ing, four Latin words.",
      briefing: [
        { mood: "wave", say: "English uses “reading” for four different things. Latin has four words for them. Let us sort them out." },
        { mood: "think", say: "“She is reading”: a main verb, <i>legit</i>. “My sister, reading, laughs”: it describes her, so it is a participle, <i>legēns</i>." },
        { mood: "think", say: "“Reading is good”: the deed is the subject, so it is the infinitive, <i>legere</i>. “The art of reading”: a gerund, <i>legendī</i>." },
        { mood: "think", say: "Two tests. Can you put “while” before it? Then it is a participle. Is there “of, by, for, about” before it? A gerund." },
        { mood: "search", say: "And look at the letters: <b>-nt-</b> is a person who does it, <b>-nd-</b> is the deed." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "soror legit: is reading" },
          { k: "nom", text: "soror legēns: while she is reading" },
          { k: "verb", text: "legere bonum est: reading is good" },
          { k: "gen", text: "ars legendī: the art of reading" },
          { k: "abl", text: "dē legendō: about reading" }
        ]
      },
      questions: [
        { id: "c39-four-1", type: "sentence", shuffle: true, prompt: INGK_PROMPT,
          words: [n("Poēta", "nom", "poēta"), DE(), AFTER(n("arte", "abl", "ars"), "dē"), T(GER("amandī", "gen", "amō", "love")), P(v("scrīpsit", "scrībō", "wrote"), ".")],
          translation: "The poet wrote about the art <b>of loving</b>.",
          options: ings(["ger", "ptc", "inf", "fin"]), answer: "ger",
          whyNot: {
            ptc: "A participle has <b>-nt-</b>: <i>amantis</i>, “of one who loves”.",
            inf: "The infinitive is <i>amāre</i>.",
            fin: "“Is loving” is <i>amat</i>, with the ending of a person."
          },
          clues: [
            { say: "The main verb is <i>scrīpsit</i>.", eliminates: "fin" },
            { say: "It has the ending of a case.", eliminates: "inf" }
          ],
          why: "It has <b>-nd-</b> and leans on <i>arte</i>: the art of what? Of loving. So it is a gerund." },
        { id: "c39-four-2", type: "sentence", shuffle: true, prompt: INGK_PROMPT,
          words: [n("Soror", "nom", "soror"), T(nd("legēns", "legō", "read", "Soror")), P(v("rīdet", "rīdeō", "laughs"), ".")],
          translation: "My sister laughs <b>while reading</b>.",
          options: ings(["ptc", "ger", "inf", "fin"]), answer: "ptc",
          whyNot: {
            ger: "A gerund has <b>-nd-</b> and names a deed. This word describes someone.",
            inf: "The infinitive is <i>legere</i>.",
            fin: "“Is reading” is <i>legit</i>. The main verb here is <i>rīdet</i>."
          },
          clues: [
            { say: "What is she doing at the same time?", eliminates: "fin" },
            { say: "Who is reading? The word goes with her.", eliminates: "ger" }
          ],
          why: "<i>Legēns</i> describes <i>soror</i>: she is the one who reads, and you can say “while”. So it is a participle." },
        { id: "c39-four-3", type: "sentence", shuffle: true, prompt: INGK_PROMPT,
          words: [T(inf("Discere", "discō", "learn")), ADV("semper", "semper", "always"), pr("bonum", "nom", "bonus", "good"), P(v("est", "sum", "is"), ".")],
          translation: "<b>Learning</b> is always good.",
          options: ings(["inf", "ger", "ptc", "fin"]), answer: "inf",
          whyNot: {
            ger: "A gerund has no nominative, and here learning is the subject.",
            ptc: "“One who is learning” is <i>discēns</i>.",
            fin: "“Is learning” is <i>discit</i>. The main verb here is <i>est</i>."
          },
          clues: [
            { say: "No person is meant.", eliminates: "ptc" },
            { say: "One main verb is enough.", eliminates: "fin" }
          ],
          why: "What is always good? Learning. For a deed as the subject Latin takes the infinitive, and it counts as neuter: <i>bonum</i>." },
        { id: "c39-four-4", type: "sentence", shuffle: true, prompt: INGK_PROMPT,
          words: [n("Frāter", "nom", "frāter"), NUNC("nunc"), P(T(v("labōrat", "labōrō", "work")), ".")],
          translation: "My brother <b>is working</b> now.",
          options: ings(["fin", "ger", "ptc", "inf"]), answer: "fin",
          whyNot: {
            ger: "A gerund has no person, so it cannot be the main verb.",
            ptc: "“Working”, said of him, would be <i>labōrāns</i>.",
            inf: "“To work” is <i>labōrāre</i>."
          },
          clues: [
            { say: "Look at the ending: is it <b>-re</b>?", eliminates: "inf" },
            { say: "The line has no other verb.", eliminates: "ger" }
          ],
          why: "“Is working” is two words in English and one in Latin: <i>labōrat</i>, the present of the main verb." },
        { id: "c39-four-5", type: "choice", shuffle: true, gap: true, prompt: "“My sister heard a voice <u>while writing</u>.”" + GAP_PROMPT,
          words: [n("Soror", "nom", "soror"), T(nd("scrībēns", "scrībō", "writing", "Soror")), n("vōcem", "acc", "vōx"), P(v("audīvit", "audiō", "heard"), ".")],
          translation: "My sister heard a voice <b>while writing</b>.",
          options: forms(["scrībēns", "scrībendō", "scrībendī", "scrībere"]), answer: "scrībēns",
          whyNot: {
            "scrībendō": "“By writing” she heard it? The writing is not how she heard a voice.",
            "scrībendī": "“Of writing” would need a noun to lean on, and a voice does not write.",
            "scrībere": "“She heard to write” is no sense in Latin or in English."
          },
          clues: [
            { say: "It says when, not how.", eliminates: "scrībendō" },
            { say: "There is no “of” in it.", eliminates: "scrībendī" }
          ],
          why: "“While” tells that she did two things at once. A participle says so and describes her: <i>soror scrībēns</i>." },
        { id: "c39-four-6", type: "choice", shuffle: true, gap: true, prompt: "“She learns <u>by writing</u>.”" + GAP_PROMPT,
          words: [T(GER("Scrībendō", "abl", "scrībō", "by writing")), P(v("discit", "discō", "she learns"), ".")],
          translation: "She learns <b>by writing</b>.",
          options: forms(["Scrībendō", "Scrībēns", "Scrībere", "Scrībit"]), answer: "Scrībendō",
          whyNot: {
            "Scrībēns": "“While writing” says when she learns. Here it is how.",
            "Scrībere": "“She learns to write”: then writing is what she learns.",
            "Scrībit": "“She writes, she learns”: two main verbs would need an <i>et</i>."
          },
          clues: [
            { say: "It is no second main verb.", eliminates: "Scrībit" },
            { say: "Is it “while” or “by”?", eliminates: "Scrībēns" }
          ],
          why: "“By” asks for the means, and that is an ablative. The gerund has one: <i>scrībendō</i>." },
        { id: "c39-four-7", type: "choice", shuffle: true, gap: true, prompt: "“<u>Walking</u> is good.”" + GAP_PROMPT,
          words: [T(inf("Ambulāre", "ambulō", "to walk")), pr("bonum", "nom", "bonus", "good"), P(v("est", "sum", "is"), ".")],
          translation: "<b>Walking</b> is good.",
          options: forms(["Ambulāre", "Ambulandō", "Ambulāns", "Ambulat"]), answer: "Ambulāre",
          whyNot: {
            "Ambulandō": "“By walking” tells how. It cannot be the subject.",
            "Ambulāns": "“One who is walking” is a person, and then it is <i>bonus</i> or <i>bona</i>.",
            Ambulat: "“Is walking” is a main verb, and the line has <i>est</i>."
          },
          clues: [
            { say: "“Is” has its Latin word in the line.", eliminates: "Ambulat" },
            { say: "The deed is good. No one is described.", eliminates: "Ambulāns" }
          ],
          why: "The deed itself is the subject, and the gerund has no nominative. So it is the infinitive: <i>ambulāre</i>." },
        { id: "c39-four-8", type: "choice", shuffle: true, prompt: "“I saw him <u>running</u>.” What is “running” in Latin?",
          options: forms(["currentem", "currendum", "currendō", "cucurrit"]), answer: "currentem",
          whyNot: {
            currendum: "That stands after <i>ad</i>: “for running”.",
            "currendō": "“By running I saw him”: then I would be the one who ran.",
            cucurrit: "“He ran” is a second main verb."
          },
          clues: [
            { say: "“I saw” is the main verb.", eliminates: "cucurrit" },
            { say: "It does not say what for.", eliminates: "currendum" }
          ],
          why: "He is described: he was running when I saw him. So it is a participle, and it agrees: <i>eum currentem vīdī</i>." },
        { id: "c39-four-9", type: "sentence", shuffle: true, prompt: INGK_PROMPT,
          words: [pr("Cupida", "nom", "cupidus", "eager"), T(GER("sciendī", "gen", "sciō", "know")), P(v("sum", "sum", "I am"), ".")],
          translation: "I am eager <b>to know</b>.",
          options: ings(["ger", "ptc", "inf", "fin"]), answer: "ger",
          whyNot: {
            ptc: "A participle has <b>-nt-</b>: <i>scientis</i>, “of one who knows”.",
            inf: "English has “to know”, but the infinitive is <i>scīre</i>.",
            fin: "“I know” is <i>sciō</i>. The main verb is <i>sum</i>."
          },
          clues: [
            { say: "Do not look at the English. Look at the letters.", eliminates: "inf" },
            { say: "It names the deed.", eliminates: "ptc" }
          ],
          why: "<i>Cupida</i> takes a genitive, “desirous of knowing”. With its <b>-nd-</b> it is a gerund, even if English says “to know”." },
        { id: "c39-four-10", type: "choice", shuffle: true, prompt: "Which “-ing” becomes a gerund in Latin?",
          options: meanings([["about", "She tells about traveling"], ["is", "She is traveling now"], ["subj", "Traveling is good"], ["man", "The traveling man sings"]]), answer: "about",
          whyNot: {
            is: "“Is traveling” is the main verb: one word in Latin.",
            subj: "As the subject Latin takes the infinitive.",
            man: "It describes a man, so it is a participle."
          },
          clues: [
            { say: "One of them goes with “is”.", eliminates: "is" },
            { say: "One of them describes someone.", eliminates: "man" }
          ],
          why: "“About” is a preposition, and after it Latin has a gerund: <i>dē peregrīnandō nārrat</i>." },
        { id: "c39-four-11", type: "choice", shuffle: true, prompt: SAYS("Docendō discimus"),
          options: meanings([["teach", "We learn by teaching"], ["taught", "We learn from being taught"], ["both", "We teach and we learn"], ["must", "We must teach what we learn"]]), answer: "teach",
          whyNot: {
            taught: "A gerund is active: we are the ones who teach.",
            both: "There is no “and”, and <i>docendō</i> has no person.",
            must: "“We must teach” would need a form of <i>sum</i>."
          },
          clues: [
            { say: "Only one of the words has a “we” in it.", eliminates: "both" },
            { say: "There is no “must” in the line.", eliminates: "must" }
          ],
          why: "A famous line. Whoever explains a thing to others learns it too. <i>Docendō</i> is an ablative: it tells how." },
        { id: "c39-four-12", type: "choice", shuffle: true, gap: true, prompt: "“We hear the boys <u>reading</u>.”" + GAP_PROMPT,
          words: [n("Puerōs", "acc", "puer", { g: "the boys" }), T(pc("legentēs", "acc", "legō", "reading", "Puerōs")), P(v("audīmus", "audiō", "we hear"), ".")],
          translation: "We hear the boys <b>reading</b>.",
          options: forms(["legentēs", "legendōs", "legendō", "lēctōs"]), answer: "legentēs",
          whyNot: {
            "legendōs": "“Boys who are to be read”? Nobody reads a boy.",
            "legendō": "“By reading we hear the boys”: then we would be the readers.",
            "lēctōs": "“Boys who were read”: no, they do it themselves."
          },
          clues: [
            { say: "Who is reading?", eliminates: "legendō" },
            { say: "They are still at it.", eliminates: "lēctōs" }
          ],
          why: "The boys are described: they are reading while we hear them. So it is a participle, <i>puerōs legentēs</i>." },
        { id: "c39-four-13", type: "choice", shuffle: true, prompt: "What kind of word is <i>audiendō</i> in <i>audiendō discō</i>?",
          options: ings(["ger", "ptc", "inf", "fin"]), answer: "ger",
          whyNot: {
            ptc: "“While hearing” would be <i>audiēns</i>.",
            inf: "That is <i>audīre</i>: “I learn to hear”.",
            fin: "“I hear” is <i>audiō</i>. The main verb is <i>discō</i>."
          },
          clues: [
            { say: "It has no “I” in it.", eliminates: "fin" },
            { say: "It does not say what I learn.", eliminates: "inf" }
          ],
          why: "<b>-nd-</b> and an ablative ending: <i>audiendō</i>, “by hearing”. It tells how I learn, so it is a gerund." },
        { id: "c39-four-14", type: "choice", shuffle: true, prompt: "Which form says “of one who is learning”?",
          options: forms(["discentis", "discendī", "discere", "discit"]), answer: "discentis",
          whyNot: {
            "discendī": "That is “of learning”: the deed, and not the one who does it.",
            discere: "That is “to learn”, or “learning” as the subject.",
            discit: "That is “he, she or it is learning”."
          },
          clues: [
            { say: "There is an “of” in it.", eliminates: "discit" },
            { say: "It must be a genitive.", eliminates: "discere" }
          ],
          why: "<b>-nt-</b> is someone who does it, <b>-nd-</b> is the deed: <i>vōx discentis</i>, but <i>amor discendī</i>." }
      ]
    },
    /* 6 ------------------------------------------------------------------ */
    {
      id: "c39-agree", n: 6, title: "Books to Be Read", notebook: "c39-phrases",
      blurb: "Ars librōrum legendōrum: the two words go together.",
      briefing: [
        { mood: "wave", say: "“The art of reading books.” A Roman likes to turn it around: he puts “books” in the genitive and lets “to be read” describe it." },
        { mood: "think", say: "<i>Ars librōrum legendōrum</i>: word for word “the art of books to be read”, and in good English “the art of reading books”." },
        { mood: "think", say: "<i>Legendōrum</i> is a gerundive, an adjective. It agrees with its noun in case, number and gender, as <i>bonōrum</i> would." },
        { mood: "think", say: "So first find the case: “of”, “by”, “about”, “for”. Put the noun in it. Then make the <b>-nd-</b> word agree." },
        { mood: "point", point: "notebook", say: "The Notebook has a phrase in every case: <i>pācis petendae, ad pācem petendam, pāce petendā</i>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "gen", text: "librī legendī: of reading a book" },
          { k: "gen", text: "librōrum legendōrum: of reading books" },
          { k: "abl", text: "dē librīs legendīs: about reading books" },
          { k: "acc", text: "ad librōs legendōs: for reading books" },
          { k: "nom", text: "the gerundive agrees with its noun" }
        ]
      },
      questions: [
        { id: "c39-agree-1", type: "choice", shuffle: true, gap: true, prompt: "“She knows the art of <u>reading</u> books.”" + GAP_PROMPT,
          words: [n("Artem", "acc", "ars"), n("librōrum", "gen", "liber"), T(pc("legendōrum", "gen", "legō", "to be read", "librōrum")), P(v("scit", "sciō", "she knows"), ".")],
          translation: "She knows the art of <b>reading</b> books.",
          options: forms(["legendōrum", "legentium", "legendārum", "legendīs"]), answer: "legendōrum",
          whyNot: {
            legentium: "“Of books that are reading”: books are read. They do not read.",
            "legendārum": "That is feminine, as for <i>litterārum</i>.",
            "legendīs": "That is an ablative or a dative. <i>Librōrum</i> is neither."
          },
          clues: [
            { say: "What gender is <i>liber</i>?", eliminates: "legendārum" },
            { say: "Who does the reading?", eliminates: "legentium" }
          ],
          why: "<i>Librōrum</i> is genitive, plural and masculine, and so is the gerundive: <i>legendōrum</i>. “Of reading books”." },
        { id: "c39-agree-2", type: "choice", shuffle: true, gap: true, prompt: "“He learns by <u>writing</u> a letter.”" + GAP_PROMPT,
          words: [n("Litterīs", "abl", "littera", { g: "a letter" }), T(pc("scrībendīs", "abl", "scrībō", "to be written", "Litterīs")), P(v("discit", "discō", "he learns"), ".")],
          translation: "He learns by <b>writing</b> a letter.",
          options: forms(["scrībendīs", "scrībentibus", "scrīptīs", "scrībendae"]), answer: "scrībendīs",
          whyNot: {
            "scrībentibus": "“By a letter that is writing”: a letter writes nothing.",
            "scrīptīs": "“After writing a letter”: then the writing is over.",
            "scrībendae": "<i>Litterīs</i> is an ablative plural, and that is a nominative or a genitive."
          },
          clues: [
            { say: "He learns while he is at it.", eliminates: "scrīptīs" },
            { say: "Both words must be ablatives.", eliminates: "scrībendae" }
          ],
          why: "<i>Litterae</i> in the plural is a letter that you send. <i>Litterīs</i> is an ablative, and <i>scrībendīs</i> agrees with it." },
        { id: "c39-agree-3", type: "sentence", shuffle: true, prompt: AGREE_PROMPT,
          words: [n("Spem", "acc", "spēs"), n("pācis", "gen", "pāx"), T(pc("inveniendae", "gen", "inveniō", "to be found", "pācis")), P(v("habent", "habeō", "they have"), ".")],
          translation: "They have a hope of <b>finding</b> peace.",
          options: meanings([["gsf", "Genitive singular feminine"], ["dsf", "Dative singular feminine"], ["npf", "Nominative plural feminine"], ["gpf", "Genitive plural feminine"]]), answer: "gsf",
          whyNot: {
            dsf: "The form could be one. But its noun is <i>pācis</i>, a genitive.",
            npf: "The form could be one. But no plural stands beside it.",
            gpf: "That is <i>inveniendārum</i>."
          },
          clues: [
            { say: "Is it one thing, or are there many?", eliminates: "gpf" },
            { say: "Look at the noun beside it.", eliminates: "dsf" }
          ],
          why: "A gerundive agrees with its noun. <i>Pācis</i> is genitive, singular and feminine, and so is <i>inveniendae</i>." },
        { id: "c39-agree-4", type: "choice", shuffle: true, prompt: "<i>Ad librum legendum</i>: how is it with many books?",
          options: forms(["ad librōs legendōs", "ad librōs legendum", "ad librīs legendīs", "ad librōrum legendōrum"]), answer: "ad librōs legendōs",
          whyNot: {
            "ad librōs legendum": "Now the two do not agree. After <i>ad</i> a Roman keeps them together.",
            "ad librīs legendīs": "<i>Ad</i> takes an accusative, not an ablative.",
            "ad librōrum legendōrum": "That is “of reading books”. <i>Ad</i> has no genitive."
          },
          clues: [
            { say: "Both words change.", eliminates: "ad librōs legendum" },
            { say: "Which case stands after <i>ad</i>?", eliminates: "ad librōrum legendōrum" }
          ],
          why: "Noun and gerundive move together: <i>librum legendum</i>, <i>librōs legendōs</i>. “For reading books”." },
        { id: "c39-agree-5", type: "choice", shuffle: true, gap: true, prompt: "“They speak about <u>sending</u> gifts.”" + GAP_PROMPT,
          words: [DE("Dē"), AFTER(n("dōnīs", "abl", "dōnum"), "dē"), T(pc("mittendīs", "abl", "mittō", "to be sent", "dōnīs")), P(v("dīcunt", "dīcō", "they speak"), ".")],
          translation: "They speak about <b>sending</b> gifts.",
          options: forms(["mittendīs", "mittere", "missīs", "mittentibus"]), answer: "mittendīs",
          whyNot: {
            mittere: "After a preposition Latin never has an infinitive.",
            "missīs": "“About gifts that were sent”: then they are on their way.",
            mittentibus: "“About gifts that are sending”: gifts are sent by others."
          },
          clues: [
            { say: "Nothing has been sent yet.", eliminates: "missīs" },
            { say: "A gift cannot send anything.", eliminates: "mittentibus" }
          ],
          why: "<i>Dē</i> takes the ablative <i>dōnīs</i>. What about the gifts? They are to be sent: <i>mittendīs</i>." },
        { id: "c39-agree-6", type: "choice", shuffle: true, prompt: SAYS("cupidus urbis videndae"),
          options: meanings([["see", "eager to see the city"], ["seen", "in the city that he saw"], ["wants", "the city that wants to see"], ["live", "eager to live in the city"]]), answer: "see",
          whyNot: {
            seen: "“That was seen” would be <i>vīsae</i>, and there is no “in”.",
            wants: "<i>Cupidus</i> is masculine, so it is a man and not the city.",
            live: "<i>Videndae</i> comes from <i>videō</i>, “see”."
          },
          clues: [
            { say: "Ask which verb is in it.", eliminates: "live" },
            { say: "Who is eager? Look at the ending of <i>cupidus</i>.", eliminates: "wants" }
          ],
          why: "<i>Cupidus</i> takes a genitive, <i>urbis</i>, and the gerundive agrees with it: <i>videndae</i>. “Desirous of seeing the city”." },
        { id: "c39-agree-7", type: "choice", shuffle: true, gap: true, prompt: "“It is time for <u>seeking</u> help.”" + GAP_PROMPT,
          words: [n("Tempus", "nom", "tempus"), n("auxiliī", "gen", "auxilium"), T(pc("petendī", "gen", "petō", "to be sought", "auxiliī")), P(v("est", "sum", "it is"), ".")],
          translation: "It is time for <b>seeking</b> help.",
          options: forms(["petendī", "petendō", "petentis", "petītī"]), answer: "petendī",
          whyNot: {
            "petendō": "<i>Auxiliī</i> is a genitive, and the two must agree.",
            petentis: "“Of help that seeks”: help is sought. It does not seek.",
            "petītī": "“Of help that was sought”: it is still to come."
          },
          clues: [
            { say: "Nobody has looked for it yet.", eliminates: "petītī" },
            { say: "Look at the ending of <i>auxiliī</i>.", eliminates: "petendō" }
          ],
          why: "<i>Tempus</i> takes a genitive, <i>auxiliī</i>, and the gerundive goes with it: <i>petendī</i>. “Time for seeking help”." },
        { id: "c39-agree-8", type: "choice", shuffle: true, prompt: LATIN("by hearing stories"),
          options: forms(["fābulīs audiendīs", "fābulīs audientibus", "fābulārum audiendārum", "fābulae audiendae"]), answer: "fābulīs audiendīs",
          whyNot: {
            "fābulīs audientibus": "“While the stories hear”: a story does not hear.",
            "fābulārum audiendārum": "“Of hearing stories”: a genitive.",
            "fābulae audiendae": "“Of hearing a story”: a genitive, and only one story."
          },
          clues: [
            { say: "Stories have no ears.", eliminates: "fābulīs audientibus" },
            { say: "“By” is not “of”.", eliminates: "fābulārum audiendārum" }
          ],
          why: "“By” is an ablative: <i>fābulīs</i>. The gerundive agrees with it: <i>audiendīs</i>." },
        { id: "c39-agree-9", type: "sentence", shuffle: true, prompt: WORDEN_PROMPT,
          words: [IN("In", "in"), AFTER(n("aedificiō", "abl", "aedificium"), "in"), T(pc("ōrnandō", "abl", "ōrnō", "decorate", "aedificiō")), P(v("labōrant", "labōrō", "they work"), ".")],
          translation: "They work at <b>decorating</b> the building.",
          options: meanings([["decorating", "decorating"], ["wasdec", "that was decorated"], ["mustdec", "must decorate"], ["whodec", "who decorates"]]), answer: "decorating",
          whyNot: {
            wasdec: "“That was decorated” would be <i>ōrnātō</i>.",
            mustdec: "“Must” needs a form of <i>sum</i>, and there is none.",
            whodec: "“Who decorates” would be <i>ōrnante</i>, with <b>-nt-</b>."
          },
          clues: [
            { say: "They are still at work.", eliminates: "wasdec" },
            { say: "Only one of the words has a “they” in it.", eliminates: "mustdec" }
          ],
          why: "<i>In aedificiō ōrnandō</i>: word for word “in the building to be decorated”. English says “in decorating the building”." },
        { id: "c39-agree-10", type: "sentence", shuffle: true, prompt: AGREE_PROMPT,
          words: [n("Officium", "acc", "officium"), n("puerōrum", "gen", "puer", { g: "boys" }), T(pc("docendōrum", "gen", "doceō", "to be taught", "puerōrum")), P(v("habet", "habeō", "he has"), ".")],
          translation: "He has the duty of <b>teaching</b> boys.",
          options: meanings([["gpm", "Genitive plural masculine"], ["gsm", "Genitive singular masculine"], ["gpf", "Genitive plural feminine"], ["apm", "Accusative plural masculine"]]), answer: "gpm",
          whyNot: {
            gsm: "One boy would be <i>puerī docendī</i>.",
            gpf: "That is <i>docendārum</i>, as in <i>puellārum docendārum</i>.",
            apm: "That is <i>docendōs</i>, as in <i>ad puerōs docendōs</i>."
          },
          clues: [
            { say: "He has more than one pupil.", eliminates: "gsm" },
            { say: "“The duty of what?” asks for a genitive.", eliminates: "apm" }
          ],
          why: "Both words end in <b>-ōrum</b>: genitive, plural, masculine. Word for word it is “the duty of boys to be taught”." },
        { id: "c39-agree-11", type: "choice", shuffle: true, prompt: LATIN("of writing a poem"),
          options: forms(["carminis scrībendī", "carminis scrībendae", "carmen scrībendum", "carminum scrībendōrum"]), answer: "carminis scrībendī",
          whyNot: {
            "carminis scrībendae": "<i>Carmen</i> is neuter and not feminine.",
            "carmen scrībendum": "That is no genitive. It fits after <i>ad</i>.",
            "carminum scrībendōrum": "“Of writing poems”: that is more than one."
          },
          clues: [
            { say: "How many poems?", eliminates: "carminum scrībendōrum" },
            { say: "What gender is <i>carmen</i>?", eliminates: "carminis scrībendae" }
          ],
          why: "<i>Carminis</i> is genitive and neuter. The gerundive has the endings of <i>bonus</i>, so it is <i>scrībendī</i>. They need not look alike." },
        { id: "c39-agree-12", type: "choice", shuffle: true, gap: true, prompt: "“They come to <u>cross</u> the river.”" + GAP_PROMPT,
          words: [FORAD("Ad"), AFTER(n("flūmen", "acc", "flūmen"), "ad"), T(pc("trānseundum", "acc", "trānseō", "to be crossed", "flūmen")), P(v("veniunt", "veniō", "they come"), ".")],
          translation: "They come to <b>cross</b> the river.",
          options: forms(["trānseundum", "trānsīre", "trānseundō", "trānseuntēs"]), answer: "trānseundum",
          whyNot: {
            "trānsīre": "English says “to cross”. But <i>ad</i> never has an infinitive.",
            "trānseundō": "<i>Flūmen</i> after <i>ad</i> is an accusative, and the two must agree.",
            "trānseuntēs": "“To those who cross”: that has nothing to do with <i>flūmen</i>."
          },
          clues: [
            { say: "Which case stands after <i>ad</i>?", eliminates: "trānseundō" },
            { say: "It goes with the river.", eliminates: "trānseuntēs" }
          ],
          why: "<i>Trānseō</i> is a compound of <i>eō</i>, so its stem is <i>trānseu-</i>. <i>Flūmen</i> is neuter: <i>trānseundum</i>." },
        { id: "c39-agree-13", type: "choice", shuffle: true, prompt: "<i>Spēs pācis faciendae</i>: how do we say that in good English?",
          options: meanings([["making", "the hope of making peace"], ["made", "the hope after peace was made"], ["must", "a hope that must make peace"], ["peace", "peace that makes hope"]]), answer: "making",
          whyNot: {
            made: "“Peace was made” would be <i>pāx facta est</i>.",
            must: "There is no form of <i>sum</i>, so there is no “must”.",
            peace: "<i>Pācis</i> is “of peace”, and <i>spēs</i> comes first."
          },
          clues: [
            { say: "The peace is still to come.", eliminates: "made" },
            { say: "Which word is the genitive?", eliminates: "peace" }
          ],
          why: "<i>Faciendae</i> describes <i>pācis</i>: “of peace to be made”. English puts the deed first: “the hope of making peace”." },
        { id: "c39-agree-14", type: "choice", shuffle: true, gap: true, prompt: "“He runs to <u>save</u> the books.”" + GAP_PROMPT,
          words: [FORAD("Ad"), AFTER(n("librōs", "acc", "liber"), "ad"), T(pc("servandōs", "acc", "servō", "to be saved", "librōs")), P(v("currit", "currō", "he runs"), ".")],
          translation: "He runs to <b>save</b> the books.",
          options: forms(["servandōs", "servandās", "servāre", "servātōs"]), answer: "servandōs",
          whyNot: {
            "servandās": "That is feminine. A book is masculine in Latin.",
            "servāre": "<i>Ad</i> never has an infinitive.",
            "servātōs": "“To the books that were saved”: then he need not run."
          },
          clues: [
            { say: "The books are still in danger.", eliminates: "servātōs" },
            { say: "What gender is <i>liber</i>?", eliminates: "servandās" }
          ],
          why: "What does he run for? <i>Ad librōs servandōs</i>, “for saving the books”: both words in the accusative plural." }
      ]
    },
    /* 7 ------------------------------------------------------------------ */
    {
      id: "c39-swap", n: 7, title: "Two Ways to Say It", notebook: "c39-phrases",
      blurb: "Librōs legendī or librōrum legendōrum: the same in English.",
      briefing: [
        { mood: "wave", say: "“The art of reading books” can be said in two ways. Both are good Latin, and you should know them both when you meet them." },
        { mood: "think", say: "The first way: the gerund keeps its object. <i>Ars librōs legendī</i>: “of reading” is the genitive, and books are what is read." },
        { mood: "think", say: "The second way: the gerundive. <i>Ars librōrum legendōrum</i>: now “books” has the case, and the <b>-nd-</b> word agrees with it." },
        { mood: "think", say: "Romans liked the second way better, and after a preposition they always took it: <i>ad librōs legendōs</i>." },
        { mood: "search", say: "The test: do the two words have the same case? Then it is a gerundive. If not, it is a gerund with its object." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "gen", text: "ars librōs legendī: a gerund and its object" },
          { k: "gen", text: "ars librōrum legendōrum: a gerundive" },
          { k: "abl", text: "librōs legendō, librīs legendīs: by reading" },
          { k: "acc", text: "ad librōs legendōs: after ad only so" },
          { k: "nom", text: "same case: a gerundive" }
        ]
      },
      questions: [
        { id: "c39-swap-1", type: "choice", shuffle: true, prompt: SAME("ars librōs legendī"),
          options: forms(["ars librōrum legendōrum", "ars librōrum lēctōrum", "ars librī legendī", "ars librīs legendīs"]), answer: "ars librōrum legendōrum",
          whyNot: {
            "ars librōrum lēctōrum": "“The art of books that were read”: then the reading is over.",
            "ars librī legendī": "“The art of reading a book”: that is only one book.",
            "ars librīs legendīs": "“The art, by reading books”: an ablative has no “of”."
          },
          clues: [
            { say: "How many books are there?", eliminates: "ars librī legendī" },
            { say: "The deed is not over.", eliminates: "ars librōrum lēctōrum" }
          ],
          why: "The genitive moves over to the noun, and the gerundive agrees with it: <i>librōrum legendōrum</i>. The English stays the same." },
        { id: "c39-swap-2", type: "sentence", shuffle: true, prompt: INGK_PROMPT,
          words: [n("Fābulās", "acc", "fābula"), T(GER("audiendī", "gen", "audiō", "hear")), pr("cupida", "nom", "cupidus", "eager"), P(v("est", "sum", "she is"), ".")],
          translation: "She is eager <b>to hear</b> stories.",
          options: ings(["ger", "gvv", "ptc", "inf"]), answer: "ger",
          whyNot: {
            gvv: "It does not agree: <i>fābulās</i> is an accusative, <i>audiendī</i> a genitive.",
            ptc: "A participle has <b>-nt-</b>: <i>audientis</i>.",
            inf: "“To hear” is <i>audīre</i>. Look at the letters, not at the English."
          },
          clues: [
            { say: "It has a case ending.", eliminates: "inf" },
            { say: "Do the two words before <i>cupida</i> have the same case?", eliminates: "gvv" }
          ],
          why: "<i>Cupida</i> takes the genitive <i>audiendī</i>, and <i>fābulās</i> is its object. A gerund can have one, for it is still a verb." },
        { id: "c39-swap-3", type: "sentence", shuffle: true, prompt: INGK_PROMPT,
          words: [n("Fābulārum", "gen", "fābula"), T(pc("audiendārum", "gen", "audiō", "hear", "Fābulārum")), pr("cupidus", "nom", "cupidus", "eager"), P(v("est", "sum", "he is"), ".")],
          translation: "He is eager <b>to hear</b> stories.",
          options: ings(["gvv", "ger", "ptc", "inf"]), answer: "gvv",
          whyNot: {
            ger: "A gerund has no plural. It ends in <b>-ī, -ō</b> or <b>-um</b>.",
            ptc: "A participle has <b>-nt-</b>: <i>audientium</i>.",
            inf: "“To hear” is <i>audīre</i>. An infinitive has no such ending."
          },
          clues: [
            { say: "Is it one, or more than one?", eliminates: "ger" },
            { say: "It has a case ending.", eliminates: "inf" }
          ],
          why: "<i>Fābulārum</i> and <i>audiendārum</i> agree: genitive, plural, feminine. So it is a gerundive: “desirous of hearing stories”." },
        { id: "c39-swap-4", type: "choice", shuffle: true, prompt: SAME("Litterās scrībendō discit"),
          options: forms(["Litterīs scrībendīs discit", "Litterae scrībendae sunt", "Litterīs scrīptīs discit", "Litterās scrībere discit"]), answer: "Litterīs scrībendīs discit",
          whyNot: {
            "Litterae scrībendae sunt": "“A letter must be written.” That is a duty, and no one learns.",
            "Litterīs scrīptīs discit": "“After the letter was written he learns”: the writing is over.",
            "Litterās scrībere discit": "“He learns to write a letter”: then writing is what he learns."
          },
          clues: [
            { say: "Somebody must be learning.", eliminates: "Litterae scrībendae sunt" },
            { say: "He does not learn writing. He learns by it.", eliminates: "Litterās scrībere discit" }
          ],
          why: "“By writing a letter he learns.” The ablative goes over to the noun, <i>litterīs</i>, and the gerundive agrees: <i>scrībendīs</i>." },
        { id: "c39-swap-5", type: "choice", shuffle: true, gap: true, prompt: "“He is eager for <u>finding</u> the road.”" + GAP_PROMPT,
          words: [n("Viam", "acc", "via", { g: "the road" }), T(GER("inveniendī", "gen", "inveniō", "finding")), pr("cupidus", "nom", "cupidus", "eager"), P(v("est", "sum", "he is"), ".")],
          translation: "He is eager for <b>finding</b> the road.",
          options: forms(["inveniendī", "inveniendae", "inventam", "inveniendum"]), answer: "inveniendī",
          whyNot: {
            inveniendae: "That agrees with <i>viae</i>, a genitive. But the line has <i>viam</i>.",
            inventam: "“The road that was found”: then he is eager no more.",
            inveniendum: "That accusative stands after <i>ad</i>, and there is no <i>ad</i> in the line."
          },
          clues: [
            { say: "He is still looking for it.", eliminates: "inventam" },
            { say: "Look at the ending of <i>viam</i>.", eliminates: "inveniendae" }
          ],
          why: "<i>Cupidus</i> wants a genitive, and <i>viam</i> is none. So the gerund is the genitive, and <i>viam</i> is its object." },
        { id: "c39-swap-6", type: "choice", shuffle: true, gap: true, prompt: "“He is eager for finding <u>the road</u>.”" + GAP_PROMPT,
          words: [T(n("Viae", "gen", "via", { g: "the road" })), pc("inveniendae", "gen", "inveniō", "to be found", "Viae"), pr("cupidus", "nom", "cupidus", "eager"), P(v("est", "sum", "he is"), ".")],
          translation: "He is eager for finding <b>the road</b>.",
          options: forms(["Viae", "Viam", "Via", "Viārum"]), answer: "Viae",
          whyNot: {
            Viam: "With <i>viam</i> it would be <i>inveniendī</i>. But the line has <b>-ae</b>.",
            Via: "The subject is “he”, not the road.",
            "Viārum": "That is a plural: “the roads”. Then it would be <i>inveniendārum</i>."
          },
          clues: [
            { say: "How many roads are there?", eliminates: "Viārum" },
            { say: "Who is eager?", eliminates: "Via" }
          ],
          why: "<i>Inveniendae</i> is a gerundive in the genitive, and its noun must agree with it: <i>viae</i>." },
        { id: "c39-swap-7", type: "choice", shuffle: true, prompt: "“For hearing the songs”: which is the usual Latin?",
          options: forms(["ad carmina audienda", "ad carmina audiendum", "ad carmina audīre", "ad carminum audiendōrum"]), answer: "ad carmina audienda",
          whyNot: {
            "ad carmina audiendum": "With an object after <i>ad</i> a Roman makes the two agree.",
            "ad carmina audīre": "<i>Ad</i> never has an infinitive.",
            "ad carminum audiendōrum": "<i>Ad</i> has no genitive."
          },
          clues: [
            { say: "Which case stands after <i>ad</i>?", eliminates: "ad carminum audiendōrum" },
            { say: "Both words should have the same ending here.", eliminates: "ad carmina audiendum" }
          ],
          why: "<i>Carmina</i> is neuter plural, and so is <i>audienda</i>. After a preposition Romans took the gerundive." },
        { id: "c39-swap-8", type: "sentence", shuffle: true, prompt: "Why is the highlighted word an accusative?",
          words: [T(n("Amīcōs", "acc", "amīcus", { g: "friends" })), GER("audiendō", "abl", "audiō", "hearing"), P(v("discit", "discō", "she learns"), ".")],
          translation: "She learns by hearing <b>her friends</b>.",
          options: meanings([["ofger", "It is the object of the gerund"], ["ofmain", "It is what she learns"], ["prep", "It stands after a preposition"], ["long", "It tells how long"]]), answer: "ofger",
          whyNot: {
            ofmain: "She does not learn her friends. She learns by hearing them.",
            prep: "There is no preposition in the line.",
            long: "Friends are no stretch of time."
          },
          clues: [
            { say: "Look for a little word before it.", eliminates: "prep" },
            { say: "It does not answer “how long?”.", eliminates: "long" }
          ],
          why: "A gerund is a noun with a verb inside, so it can have an object: <i>amīcōs audiendō</i>, “by hearing friends”." },
        { id: "c39-swap-9", type: "choice", shuffle: true, prompt: "<i>Amīcōs audiendō</i>: how is it with a gerundive?",
          options: forms(["amīcīs audiendīs", "amīcōs audiendōs", "amīcōrum audiendōrum", "amīcīs audientibus"]), answer: "amīcīs audiendīs",
          whyNot: {
            "amīcōs audiendōs": "That fits after <i>ad</i>: “for hearing friends”.",
            "amīcōrum audiendōrum": "That is “of hearing friends”.",
            "amīcīs audientibus": "“While the friends are hearing”: with <b>-nt-</b> they do it."
          },
          clues: [
            { say: "The friends are heard. They do not hear.", eliminates: "amīcīs audientibus" },
            { say: "“By” is not “of”.", eliminates: "amīcōrum audiendōrum" }
          ],
          why: "The case of the gerund goes over to the noun: the ablative <i>amīcīs</i>. Then the gerundive agrees: <i>audiendīs</i>." },
        { id: "c39-swap-10", type: "choice", shuffle: true, prompt: "Which phrase has a gerund, and not a gerundive?",
          options: forms(["librum legendī", "librī legendī", "librīs legendīs", "librōrum legendōrum"]), answer: "librum legendī",
          whyNot: {
            "librī legendī": "Both are genitives, so they agree.",
            "librīs legendīs": "Both are ablatives, so they agree.",
            "librōrum legendōrum": "Both end in <b>-ōrum</b>, so they agree."
          },
          clues: [
            { say: "A gerund has no plural.", eliminates: "librōrum legendōrum" },
            { say: "An object is an accusative.", eliminates: "librī legendī" }
          ],
          why: "<i>Librum</i> is an accusative and <i>legendī</i> a genitive. They do not agree: the gerund has an object. “Of reading a book”." },
        { id: "c39-swap-11", type: "sentence", shuffle: true, prompt: INGK_PROMPT,
          words: [DE("Dē"), AFTER(n("pāce", "abl", "pāx"), "dē"), T(pc("faciendā", "abl", "faciō", "make", "pāce")), P(v("cōgitant", "cōgitō", "they think"), ".")],
          translation: "They think about <b>making</b> peace.",
          options: ings(["gvv", "ger", "ptc", "inf"]), answer: "gvv",
          whyNot: {
            ger: "A gerund is neuter. <i>Faciendā</i> is feminine, like <i>pāce</i>.",
            ptc: "A participle has <b>-nt-</b>: <i>faciente</i>.",
            inf: "“To make” is <i>facere</i>, and it never stands after <i>dē</i>."
          },
          clues: [
            { say: "Look at its long <b>-ā</b>.", eliminates: "ger" },
            { say: "Peace does not make anything.", eliminates: "ptc" }
          ],
          why: "<i>Pāce</i> and <i>faciendā</i> agree: ablative, singular, feminine. After a preposition this is the usual way." },
        { id: "c39-swap-12", type: "choice", shuffle: true, prompt: SAYS("spēs amīcum inveniendī"),
          options: meanings([["find", "the hope of finding a friend"], ["found", "the hope that found a friend"], ["friend", "the hope of a friend who finds"], ["must", "the hope that must be found"]]), answer: "find",
          whyNot: {
            found: "“Found” would be <i>invēnit</i>. No verb with a person is here.",
            friend: "“Of a friend” would be <i>amīcī</i>. Here he is the object.",
            must: "There is no form of <i>sum</i>, so there is no “must”."
          },
          clues: [
            { say: "Look at the ending of <i>amīcum</i>.", eliminates: "friend" },
            { say: "It is a phrase, not a sentence.", eliminates: "found" }
          ],
          why: "<i>Inveniendī</i> leans on <i>spēs</i>, and <i>amīcum</i> is its object: of finding whom? A friend." },
        { id: "c39-swap-13", type: "choice", shuffle: true, gap: true, prompt: "“By <u>giving</u> gifts he found friends.”" + GAP_PROMPT,
          words: [n("Dōnīs", "abl", "dōnum"), T(pc("dandīs", "abl", "dō", "to be given", "Dōnīs")), n("amīcōs", "acc", "amīcus", { g: "friends" }), P(v("invēnit", "inveniō", "he found"), ".")],
          translation: "By <b>giving</b> gifts he found friends.",
          options: forms(["dandīs", "dantibus", "dandōs", "dandī"]), answer: "dandīs",
          whyNot: {
            dantibus: "“By gifts that give”: a gift is given. It does not give.",
            "dandōs": "That would describe <i>amīcōs</i>: “friends to be given away”?",
            "dandī": "“Of giving”: there is no noun for it to lean on."
          },
          clues: [
            { say: "It goes with the gifts, not with the friends.", eliminates: "dandōs" },
            { say: "Who gives here?", eliminates: "dantibus" }
          ],
          why: "<i>Dōnīs</i> is an ablative, and <i>dandīs</i> agrees with it: “by giving gifts”. <i>Dōna dandō</i> would say the same." },
        { id: "c39-swap-14", type: "choice", shuffle: true, prompt: "When is a word with <b>-nd-</b> a gerundive?",
          options: meanings([["agree", "When it agrees with a noun"], ["obj", "When it has an object"], ["sub", "When it means “to …”"], ["alone", "When it stands alone"]]), answer: "agree",
          whyNot: {
            obj: "A word with an object is a gerund: <i>librōs legendī</i>.",
            sub: "“To read” can be many things in Latin. The English does not tell.",
            alone: "Alone it is a gerund: <i>ars legendī</i>."
          },
          clues: [
            { say: "Do not look at the English.", eliminates: "sub" },
            { say: "An adjective wants a noun.", eliminates: "alone" }
          ],
          why: "A gerundive is an adjective: the same case, number and gender as its noun. A gerund is a noun of its own." }
      ]
    },
    /* 8 ------------------------------------------------------------------ */
    {
      id: "c39-why", n: 8, title: "What Did They Come For?", notebook: "c39-purpose",
      blurb: "Ad pācem petendam, pācis petendae causā: to ask for peace.",
      briefing: [
        { mood: "wave", say: "“They come to ask for peace.” You know two ways to say it: <i>ut pācem petant</i> and, after a verb of going, <i>pācem petītum</i>." },
        { mood: "think", say: "Here are two more. The first is <i>ad</i> with an accusative: <i>ad pācem petendam</i>." },
        { mood: "think", say: "The second is <i>causā</i>, “for the sake of”, with a genitive: <i>pācis petendae causā</i>. The genitive comes first, <i>causā</i> last." },
        { mood: "think", say: "Both go with every verb, not only with one of going: <i>legendī causā sedet</i>, “she sits there to read”." },
        { mood: "point", point: "notebook", say: "The Notebook has both ways side by side, for one and for many, in all three genders." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "acc", text: "ad pācem petendam: to ask for peace" },
          { k: "gen", text: "pācis petendae causā: to ask for peace" },
          { k: "verb", text: "ut pācem petant: with a subjunctive" },
          { k: "verb", text: "pācem petītum: only with a verb of going" },
          { k: "abl", text: "causā stands after its genitive" }
        ]
      },
      questions: [
        { id: "c39-why-1", type: "choice", shuffle: true, gap: true, prompt: "“She sits there for the sake <u>of reading</u>.”" + GAP_PROMPT,
          words: [T(GER("Legendī", "gen", "legō", "of reading")), CAUSA(), P(v("sedet", "sedeō", "she sits"), ".")],
          translation: "She sits there for the sake <b>of reading</b>.",
          options: forms(["Legendī", "Legendum", "Legere", "Legendō"]), answer: "Legendī",
          whyNot: {
            Legendum: "That stands after <i>ad</i>. <i>Causā</i> wants another case.",
            Legere: "An infinitive cannot lean on <i>causā</i>.",
            "Legendō": "“By reading” stands alone. It needs no <i>causā</i>."
          },
          clues: [
            { say: "“For the sake of what?” asks for a noun.", eliminates: "Legere" },
            { say: "There is no <i>ad</i> in the line.", eliminates: "Legendum" }
          ],
          why: "<i>Causā</i> means “for the sake of”, and “of” is a genitive: <i>legendī causā</i>. In good English: “to read”." },
        { id: "c39-why-2", type: "sentence", shuffle: true, prompt: WAY_PROMPT,
          words: [FORAD("Ad"), AFTER(n("urbem", "acc", "urbs"), "ad"), T(pc("videndam", "acc", "videō", "to be seen", "urbem")), P(v("vēnērunt", "veniō", "they came"), ".")],
          translation: "They came <b>to see</b> the city.",
          options: ways(), answer: "wad",
          whyNot: {
            wcau: "<i>Causā</i> would have a genitive before it: <i>urbis videndae causā</i>.",
            wut: "There is no <i>ut</i>, and no word has a subjunctive ending.",
            wsup: "The supine is <i>vīsum</i>: <i>urbem vīsum vēnērunt</i>."
          },
          clues: [
            { say: "Only the last word has a person.", eliminates: "wut" },
            { say: "Look at the ending: does it agree with <i>urbem</i>?", eliminates: "wsup" }
          ],
          why: "<i>Ad</i> takes the accusative <i>urbem</i>, and the gerundive agrees: <i>videndam</i>. “For seeing the city”." },
        { id: "c39-why-3", type: "sentence", shuffle: true, prompt: WAY_PROMPT,
          words: [n("Amīcī", "gen", "amīcus", { g: "of a friend" }), T(pc("iuvandī", "gen", "iuvō", "to be helped", "Amīcī")), CAUSA(), P(v("vēnit", "veniō", "he came"), ".")],
          translation: "He came <b>to help</b> a friend.",
          options: ways(), answer: "wcau",
          whyNot: {
            wad: "<i>Ad</i> would have an accusative: <i>ad amīcum iuvandum</i>.",
            wut: "<i>Ut</i> would bring a subjunctive: <i>ut amīcum iuvāret</i>.",
            wsup: "A supine never agrees with a noun, and it ends in <b>-um</b>."
          },
          clues: [
            { say: "Which case are the first two words?", eliminates: "wad" },
            { say: "No word but the last has a person.", eliminates: "wut" }
          ],
          why: "<i>Amīcī</i> is a genitive, <i>iuvandī</i> agrees with it, and <i>causā</i> comes last: “for the sake of helping a friend”." },
        { id: "c39-why-4", type: "choice", shuffle: true, prompt: SAME("Veniunt ut pācem petant"),
          options: forms(["Ad pācem petendam veniunt", "Pāce petītā veniunt", "Pācem petunt et veniunt", "Pāx petenda est"]), answer: "Ad pācem petendam veniunt",
          whyNot: {
            "Pāce petītā veniunt": "“When peace has been asked for, they come”: then it is over.",
            "Pācem petunt et veniunt": "“They ask for peace and come”: two deeds and no purpose.",
            "Pāx petenda est": "“Peace must be asked for”: nobody comes."
          },
          clues: [
            { say: "Someone must be on the way.", eliminates: "Pāx petenda est" },
            { say: "They have not asked yet.", eliminates: "Pāce petītā veniunt" }
          ],
          why: "<i>Ut</i> with a subjunctive or <i>ad</i> with a gerundive: both tell what they come for." },
        { id: "c39-why-5", type: "choice", shuffle: true, gap: true, prompt: "“We do this <u>for the sake of</u> peace.”" + WORD_PROMPT,
          words: [n("Pācis", "gen", "pāx"), T(CAUSA()), pr("hoc", "acc", "hic", "this"), P(v("facimus", "faciō", "we do"), ".")],
          translation: "We do this <b>for the sake of</b> peace.",
          options: forms(["causā", "causam", "ad", "cum"]), answer: "causā",
          whyNot: {
            causam: "“The cause of peace” as an object. But <i>hoc</i> is the object here.",
            ad: "<i>Ad</i> stands before its noun and wants an accusative.",
            cum: "“With” wants an ablative, and <i>pācis</i> is none."
          },
          clues: [
            { say: "It stands after its noun.", eliminates: "ad" },
            { say: "What do we do? <i>Hoc</i>. That is object enough.", eliminates: "causam" }
          ],
          why: "<i>Causā</i>, an ablative of <i>causa</i>, has become a little word: “for the sake of”. Its genitive stands before it." },
        { id: "c39-why-6", type: "choice", shuffle: true, prompt: "“They came to see the games.” How can a Roman say “to see the games”?",
          options: forms(["ad lūdōs videndōs", "ad lūdōs vidēre", "lūdōrum videndōrum", "lūdīs videndīs"]), answer: "ad lūdōs videndōs",
          whyNot: {
            "ad lūdōs vidēre": "<i>Ad</i> never has an infinitive.",
            "lūdōrum videndōrum": "A genitive needs its <i>causā</i>: <i>lūdōrum videndōrum causā</i>.",
            "lūdīs videndīs": "“By seeing the games”: that tells how."
          },
          clues: [
            { say: "It does not tell how they came.", eliminates: "lūdīs videndīs" },
            { say: "“For the sake of” is missing there.", eliminates: "lūdōrum videndōrum" }
          ],
          why: "<i>Ad</i> with the accusative tells what for: <i>ad lūdōs videndōs vēnērunt</i>. The gerundive agrees with <i>lūdōs</i>." },
        { id: "c39-why-7", type: "sentence", shuffle: true, prompt: WAY_PROMPT,
          words: [v("Legit", "legō", "he reads"), UT(), P(T(sv("discat", "discō", "he may learn")), ".")],
          translation: "He reads <b>so that he may learn</b>.",
          options: ways(), answer: "wut",
          whyNot: {
            wad: "<i>Ad discendum</i> has no person. This word has one.",
            wcau: "<i>Discendī causā</i> would be two words with no <i>ut</i>.",
            wsup: "A supine needs a verb of going, and reading is none."
          },
          clues: [
            { say: "He sits and does not go.", eliminates: "wsup" },
            { say: "There is no genitive in the line.", eliminates: "wcau" }
          ],
          why: "<i>Ut</i> and a subjunctive: a clause with a person of its own. <i>Ad discendum legit</i> says the same more briefly." },
        { id: "c39-why-8", type: "sentence", shuffle: true, prompt: WAY_PROMPT,
          words: [n("Aquam", "acc", "aqua"), T(SUPI("petītum", "petō", "to seek")), P(v("eunt", "eō", "they are going"), ".")],
          translation: "They are going <b>to look for</b> water.",
          options: ways(), answer: "wsup",
          whyNot: {
            wad: "With <i>ad</i> the two would agree: <i>ad aquam petendam</i>.",
            wcau: "<i>Causā</i> would have a genitive: <i>aquae petendae causā</i>.",
            wut: "There is no <i>ut</i>, and the word has no person."
          },
          clues: [
            { say: "There is no little word in the line.", eliminates: "wad" },
            { say: "The only verb with a person is <i>eunt</i>.", eliminates: "wut" }
          ],
          why: "<i>Eunt</i> is a verb of going, and <i>petītum</i>, from <i>petō</i>, is a supine. <i>Ad aquam petendam eunt</i> says the same." },
        { id: "c39-why-9", type: "choice", shuffle: true, prompt: "Where does <i>causā</i>, “for the sake of”, stand?",
          options: meanings([["after", "After its genitive"], ["before", "Before its genitive"], ["first", "First in the line"], ["main", "After the main verb"]]), answer: "after",
          whyNot: {
            before: "So <i>ad</i> stands, before its noun. <i>Causā</i> does not.",
            first: "Then nothing could stand before it, and it wants its noun there.",
            main: "It belongs to its genitive, not to the verb."
          },
          clues: [
            { say: "It goes with a noun.", eliminates: "main" },
            { say: "It is not like <i>ad</i>.", eliminates: "before" }
          ],
          why: "<i>Discendī causā, pācis causā</i>: first the genitive, then <i>causā</i>. English does the same in “for peace’s sake”." },
        { id: "c39-why-10", type: "choice", shuffle: true, gap: true, prompt: "“He came for the sake of <u>seeing</u> his sister.”" + GAP_PROMPT,
          words: [n("Sorōris", "gen", "soror"), T(pc("videndae", "gen", "videō", "to be seen", "Sorōris")), CAUSA(), P(v("vēnit", "veniō", "he came"), ".")],
          translation: "He came for the sake of <b>seeing</b> his sister.",
          options: forms(["videndae", "videndī", "vidēre", "videndam"]), answer: "videndae",
          whyNot: {
            "videndī": "<i>Soror</i> is feminine, and the gerundive must agree with <i>sorōris</i>.",
            "vidēre": "An infinitive cannot lean on <i>causā</i>.",
            videndam: "That is an accusative: <i>ad sorōrem videndam</i>."
          },
          clues: [
            { say: "What gender is <i>soror</i>?", eliminates: "videndī" },
            { say: "Which case is <i>sorōris</i>?", eliminates: "videndam" }
          ],
          why: "<i>Causā</i> takes the genitive <i>sorōris</i>, and <i>videndae</i> agrees with it. In good English: “to see his sister”." },
        { id: "c39-why-11", type: "choice", shuffle: true, prompt: "<i>Librī scrībendī causā domī manet.</i> Why does she stay at home?",
          options: meanings([["write", "To write a book"], ["read", "To read a book"], ["wrote", "She has written a book"], ["sell", "To sell a book"]]), answer: "write",
          whyNot: {
            read: "“Read” would be <i>legendī</i>. This is from <i>scrībō</i>.",
            wrote: "<i>Causā</i> looks forward: the book is still to be written.",
            sell: "“Sell” would be <i>vēndendī</i>."
          },
          clues: [
            { say: "The book does not exist yet.", eliminates: "wrote" },
            { say: "Which verb is <i>scrībendī</i> from?", eliminates: "read" }
          ],
          why: "“For the sake of writing a book.” She stays, so a supine could not stand here. <i>Causā</i> can: it goes with every verb." },
        { id: "c39-why-12", type: "choice", shuffle: true, prompt: "Which of the four needs a verb of going?",
          options: ways(), answer: "wsup",
          whyNot: {
            wad: "<i>Ad legendum sedet</i> is good Latin, and she only sits.",
            wcau: "<i>Legendī causā sedet</i> is good Latin, and she only sits.",
            wut: "<i>Sedet ut legat</i> is good Latin, and she only sits."
          },
          clues: [
            { say: "A clause can follow every verb.", eliminates: "wut" },
            { say: "“We stay for hearing” can be said with it.", eliminates: "wad" }
          ],
          why: "Only the supine is so: <i>lēctum venit</i>, “she comes to read”. The other three can stand with every verb." },
        { id: "c39-why-13", type: "choice", shuffle: true, prompt: "<i>Cēnandī causā, nōn discendī, vēnit.</i> Why did he come?",
          options: meanings([["dine", "To dine, not to learn"], ["learn", "To learn, not to dine"], ["both", "To dine and to learn"], ["ask", "To ask why they dine"]]), answer: "dine",
          whyNot: {
            learn: "<i>Nōn</i> stands before <i>discendī</i>. That is what he does not want.",
            both: "<i>Nōn</i> says “not” of one of the two.",
            ask: "<i>Causā</i> is “for the sake of” here, not “why”."
          },
          clues: [
            { say: "One of the two is denied.", eliminates: "both" },
            { say: "No word for “ask” stands there.", eliminates: "ask" }
          ],
          why: "<i>Cēnandī causā</i>, “for the sake of dining”. The gerund <i>discendī</i> leans on the same <i>causā</i>, with a “not”." },
        { id: "c39-why-14", type: "choice", shuffle: true, gap: true, prompt: "“They worked to <u>save</u> the city.”" + GAP_PROMPT,
          words: [FORAD("Ad"), AFTER(n("urbem", "acc", "urbs"), "ad"), T(pc("servandam", "acc", "servō", "to be saved", "urbem")), P(v("labōrāvērunt", "labōrō", "they worked"), ".")],
          translation: "They worked to <b>save</b> the city.",
          options: forms(["servandam", "servandae", "servāre", "servātam"]), answer: "servandam",
          whyNot: {
            servandae: "That would go with <i>urbis</i>, a genitive, and with <i>causā</i>.",
            "servāre": "<i>Ad</i> never has an infinitive.",
            "servātam": "“For the city that was saved”: then the work is done."
          },
          clues: [
            { say: "The city is still in danger.", eliminates: "servātam" },
            { say: "Which case is <i>urbem</i>?", eliminates: "servandae" }
          ],
          why: "What did they work for? <i>Ad urbem servandam</i>: both words in the accusative, both feminine. “For saving the city”." }
      ]
    },
    /* 9 ------------------------------------------------------------------ */
    {
      id: "c39-must", n: 9, title: "Must Be Read, or Reading?", notebook: "c39-phrases",
      blurb: "Liber legendus est, but ad librum legendum: when is it “must”?",
      briefing: [
        { mood: "wave", say: "You have met <b>-ndus</b> before: <i>liber legendus est</i>, “the book must be read”. It is the same gerundive as here." },
        { mood: "think", say: "With a form of <i>sum</i> it says “must be”: <i>haec facienda sunt</i>, “these things must be done”." },
        { mood: "think", say: "In a phrase, without <i>sum</i>, there is no “must” in it: <i>dē hīs faciendīs</i> is only “about doing these things”." },
        { mood: "think", say: "With <i>sum</i>, the one who must do it is a dative: <i>liber mihi legendus est</i>, “I must read the book”." },
        { mood: "search", say: "The test: does a form of <i>sum</i> go with it, and is it the subject’s word? Only then say “must”." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "liber legendus est: it must be read" },
          { k: "dat", text: "liber mihi legendus est: I must read it" },
          { k: "acc", text: "ad librum legendum: for reading a book" },
          { k: "nom", text: "liber lēctus est: it has been read" },
          { k: "nom", text: "puella lēctūra est: she is about to read" }
        ]
      },
      questions: [
        { id: "c39-must-1", type: "sentence", shuffle: true, prompt: MUST_PROMPT,
          words: [S(n("Vēritās", "nom", "vēritās")), ADV("semper", "semper", "always"), T(nd("dīcenda", "dīcō", "tell", "Vēritās")), P(v("est", "sum", "is"), ".")],
          translation: "The truth must always <b>be told</b>.",
          options: musts(), answer: "must",
          whyNot: {
            ing: "In a phrase no form of <i>sum</i> goes with it. Here is <i>est</i>.",
            done: "“Has been told” is <i>dicta est</i>.",
            will: "“Is going to tell” is <i>dictūra est</i>, and truth itself tells nothing."
          },
          clues: [
            { say: "It is not over: it is so every day.", eliminates: "done" },
            { say: "Is there a form of <i>sum</i> in the line?", eliminates: "ing" }
          ],
          why: "<i>Dīcenda est</i>: a gerundive with a form of <i>sum</i>, and it agrees with the subject. So it says “must be told”." },
        { id: "c39-must-2", type: "sentence", shuffle: true, prompt: MUST_PROMPT,
          words: [IN("In", "in"), AFTER(n("urbe", "abl", "urbs"), "in"), T(pc("servandā", "abl", "servō", "save", "urbe")), pr("omnēs", "nom", "omnis", "all"), P(v("labōrant", "labōrō", "work"), ".")],
          translation: "All work at <b>saving</b> the city.",
          options: musts(), answer: "ing",
          whyNot: {
            must: "There is no form of <i>sum</i>, and <i>servandā</i> is an ablative.",
            done: "“That was saved” would be <i>servātā</i>.",
            will: "“That is going to save” would be <i>servātūrā</i>."
          },
          clues: [
            { say: "Look for a form of <i>sum</i>.", eliminates: "must" },
            { say: "They are still at work.", eliminates: "done" }
          ],
          why: "<i>In</i> takes the ablative <i>urbe</i>, and the gerundive agrees. In a phrase it says only “saving”: no one says “must”." },
        { id: "c39-must-3", type: "choice", shuffle: true, gap: true, prompt: "“The poem <u>must be recited</u>.”" + GAP_PROMPT,
          words: [S(n("Carmen", "nom", "carmen", { g: "the poem" })), T(nd("recitandum", "recitō", "to be recited", "Carmen")), P(v("est", "sum", "is"), ".")],
          translation: "The poem <b>must be recited</b>.",
          options: forms(["recitandum", "recitandī", "recitātum", "recitātūrum"]), answer: "recitandum",
          whyNot: {
            "recitandī": "“Of reciting” leans on a noun. Here the poem is the subject.",
            "recitātum": "“The poem has been recited”: then the work is done.",
            "recitātūrum": "“The poem is going to recite”? A poem has no voice."
          },
          clues: [
            { say: "It has not been done yet.", eliminates: "recitātum" },
            { say: "Who recites: the poem?", eliminates: "recitātūrum" }
          ],
          why: "<b>-nd-</b> with a form of <i>sum</i> says “must be”. The word agrees with the subject, and <i>carmen</i> is neuter: <i>recitandum</i>." },
        { id: "c39-must-4", type: "choice", shuffle: true, prompt: SAYS("Nōbīs discēdendum est"),
          options: meanings([["must", "We must depart"], ["may", "We may depart"], ["left", "We have departed"], ["good", "It is good for us to depart"]]), answer: "must",
          whyNot: {
            may: "“We may” would be <i>nōbīs licet</i>.",
            left: "“We have departed” is <i>discessimus</i>.",
            good: "“Good” would be <i>bonum</i>, and it is not there."
          },
          clues: [
            { say: "They are still here.", eliminates: "left" },
            { say: "It is a duty, not a permission.", eliminates: "may" }
          ],
          why: "“There must be a departing”, and the ones who must are in the dative: <i>nōbīs</i>. In good English: “we must depart”." },
        { id: "c39-must-5", type: "choice", shuffle: true, prompt: "<i>Hī librī legendī sunt. Ars legendī antīqua est.</i> Where is “must”?",
          options: meanings([["first", "In the first line"], ["second", "In the second line"], ["both", "In both lines"], ["none", "In none of them"]]), answer: "first",
          whyNot: {
            second: "There <i>legendī</i> leans on <i>ars</i>, and <i>est</i> goes with <i>antīqua</i>.",
            both: "The two look alike, but only one of them goes with a form of <i>sum</i>.",
            none: "“These books” are the subject of one of them, and it agrees."
          },
          clues: [
            { say: "What does <i>est</i> go with?", eliminates: "second" },
            { say: "One of the two is a nominative plural.", eliminates: "none" }
          ],
          why: "First <i>legendī</i> is a nominative plural with <i>sunt</i>: “must be read”. Then it is a gerund in the genitive: “of reading”." },
        { id: "c39-must-6", type: "choice", shuffle: true, gap: true, prompt: "“The letter must be written <u>by me</u>.”" + GAP_PROMPT,
          words: [S(n("Litterae", "nom", "littera", { g: "a letter" })), T(pr("mihi", "dat", "ego", "me")), nd("scrībendae", "scrībō", "to be written", "Litterae"), P(v("sunt", "sum", "are"), ".")],
          translation: "The letter must be written <b>by me</b>.",
          options: forms(["mihi", "mē", "meae", "ego"]), answer: "mihi",
          whyNot: {
            "mē": "That is “me” as an object, and nothing is done to me.",
            meae: "“My letter must be written”: by whom, we would not know.",
            ego: "The subject is the letter, not “I”."
          },
          clues: [
            { say: "What must be written?", eliminates: "ego" },
            { say: "“By me” is a dative here.", eliminates: "mē" }
          ],
          why: "With <b>-ndus</b> and a form of <i>sum</i>, the one who must do it is a dative: <i>mihi</i>. In good English: “I must write”." },
        { id: "c39-must-7", type: "sentence", shuffle: true, prompt: MUST_PROMPT,
          words: [n("Dōna", "nom", "dōnum"), ADV("iam", "iam", "already"), P(T(ppv("missa sunt", "mittō", "send")), ".")],
          translation: "The gifts have already <b>been sent</b>.",
          options: musts(), answer: "done",
          whyNot: {
            must: "“Must be sent” is <i>mittenda sunt</i>.",
            ing: "There is no <b>-nd-</b> in it.",
            will: "“Are going to send” is <i>missūra sunt</i>, and gifts send nothing."
          },
          clues: [
            { say: "Is there an <b>-nd-</b> in it?", eliminates: "must" },
            { say: "Look at the word <i>iam</i>: is it over?", eliminates: "will" }
          ],
          why: "<i>Missa sunt</i> is a perfect passive: “they have been sent”. No one must do it any more." },
        { id: "c39-must-8", type: "choice", shuffle: true, prompt: "Turn <i>dē dōnīs mittendīs</i> into “The gifts must be sent.”",
          options: forms(["Dōna mittenda sunt", "Dōna mittendī sunt", "Dōna missa sunt", "Dōna mittentia sunt"]), answer: "Dōna mittenda sunt",
          whyNot: {
            "Dōna mittendī sunt": "<i>Dōna</i> is neuter, and the gerundive must agree with it.",
            "Dōna missa sunt": "“The gifts have been sent”: then it is over.",
            "Dōna mittentia sunt": "“The gifts are sending”: a gift sends nothing."
          },
          clues: [
            { say: "It is still to be done.", eliminates: "Dōna missa sunt" },
            { say: "The gifts are sent. They do not send.", eliminates: "Dōna mittentia sunt" }
          ],
          why: "With <i>sunt</i> the gifts are the subject, <i>dōna</i>, and the gerundive agrees: <i>mittenda</i>. Now it says “must”." },
        { id: "c39-must-9", type: "sentence", shuffle: true, prompt: MUST_PROMPT,
          words: [n("Mulier", "nom", "mulier"), n("librum", "acc", "liber"), T(nd("lēctūra", "legō", "read", "Mulier")), P(v("est", "sum", "is"), ".")],
          translation: "The woman is going <b>to read</b> the book.",
          options: musts(), answer: "will",
          whyNot: {
            must: "“Must be read” is <i>legendus est</i>, and it is said of the book.",
            ing: "A form of <i>sum</i> goes with it, so it is no phrase.",
            done: "“Has been read” is <i>lēctus est</i>, and it is said of the book."
          },
          clues: [
            { say: "She has not read it yet.", eliminates: "done" },
            { say: "Is there an <b>-nd-</b> in it?", eliminates: "must" }
          ],
          why: "<b>-ūrus</b> with a form of <i>sum</i>: someone is about to do it. It is active, so <i>librum</i> is its object." },
        { id: "c39-must-10", type: "choice", shuffle: true, prompt: "Which of these says “must”?",
          options: forms(["Urbs videnda est", "Ad urbem videndam venit", "Urbis videndae causā venit", "Dē urbe videndā cōgitat"]), answer: "Urbs videnda est",
          whyNot: {
            "Ad urbem videndam venit": "“He comes to see the city”: a purpose, with <i>ad</i>.",
            "Urbis videndae causā venit": "“He comes to see the city”: a purpose, with <i>causā</i>.",
            "Dē urbe videndā cōgitat": "“He thinks about seeing the city.”"
          },
          clues: [
            { say: "He only thinks about it.", eliminates: "Dē urbe videndā cōgitat" },
            { say: "<i>Ad</i> tells what for.", eliminates: "Ad urbem videndam venit" }
          ],
          why: "Only there a form of <i>sum</i> goes with the gerundive: “the city must be seen”. In a phrase it just says “seeing”." },
        { id: "c39-must-11", type: "choice", shuffle: true, gap: true, prompt: "“He speaks about <u>changing</u> the law.”" + GAP_PROMPT,
          words: [DE("Dē"), AFTER(n("lēge", "abl", "lēx"), "dē"), T(pc("mūtandā", "abl", "mūtō", "to be changed", "lēge")), P(v("dīcit", "dīcō", "he speaks"), ".")],
          translation: "He speaks about <b>changing</b> the law.",
          options: forms(["mūtandā", "mūtanda", "mūtātā", "mūtāre"]), answer: "mūtandā",
          whyNot: {
            "mūtanda": "With a short <b>-a</b> it is a nominative: <i>lēx mūtanda est</i>, “must be changed”.",
            "mūtātā": "“About the law that was changed”: then it is over.",
            "mūtāre": "<i>Dē</i> never has an infinitive."
          },
          clues: [
            { say: "Nobody has changed it yet.", eliminates: "mūtātā" },
            { say: "Which case stands after <i>dē</i>?", eliminates: "mūtanda" }
          ],
          why: "<i>Dē</i> takes the ablative <i>lēge</i>, and the gerundive agrees with it, with a long <b>-ā</b>: <i>mūtandā</i>." },
        { id: "c39-must-12", type: "choice", shuffle: true, prompt: "“Agenda” is a Latin word. What does it say, word for word?",
          options: meanings([["todo", "Things to be done"], ["done", "Things that were done"], ["doers", "People who do things"], ["bydo", "By doing"]]), answer: "todo",
          whyNot: {
            done: "“Things that were done” is <i>ācta</i>.",
            doers: "“People who do things” are <i>agentēs</i>, with <b>-nt-</b>.",
            bydo: "“By doing” is <i>agendō</i>."
          },
          clues: [
            { say: "You read an agenda before you begin.", eliminates: "done" },
            { say: "It names things, not people.", eliminates: "doers" }
          ],
          why: "<i>Agenda</i> is the neuter plural of the gerundive of <i>agō</i>: “things to be done”. That is your list for the day." },
        { id: "c39-must-13", type: "choice", shuffle: true, prompt: LATIN("We must hear the songs."),
          options: forms(["Carmina nōbīs audienda sunt", "Carmina audīmus", "Carminum audiendōrum cupidī sumus", "Carmina ā nōbīs audīta sunt"]), answer: "Carmina nōbīs audienda sunt",
          whyNot: {
            "Carmina audīmus": "“We hear the songs.” That is what we do, not what we must do.",
            "Carminum audiendōrum cupidī sumus": "“We are eager to hear the songs”: a wish and not a duty.",
            "Carmina ā nōbīs audīta sunt": "“The songs have been heard by us”: it is over."
          },
          clues: [
            { say: "It is still to be done.", eliminates: "Carmina ā nōbīs audīta sunt" },
            { say: "“We must” says more than “we want to”.", eliminates: "Carminum audiendōrum cupidī sumus" }
          ],
          why: "“The songs are to be heard by us”: the gerundive <i>audienda</i> with <i>sunt</i>, and the dative <i>nōbīs</i> for the ones who must." },
        { id: "c39-must-14", type: "sentence", shuffle: true, prompt: MUST_PROMPT,
          words: [n("Causa", "nom", "causa", { g: "the reason" }), n("pācis", "gen", "pāx"), T(pc("faciendae", "gen", "faciō", "make", "pācis")), pr("bona", "nom", "bonus", "good"), P(v("est", "sum", "is"), ".")],
          translation: "The reason for <b>making</b> peace is good.",
          options: musts(), answer: "ing",
          whyNot: {
            must: "<i>Est</i> goes with <i>bona</i>. <i>Faciendae</i> is a genitive, like <i>pācis</i>.",
            done: "“That was made” would be <i>factae</i>.",
            will: "“That is going to make” would be <i>factūrae</i>."
          },
          clues: [
            { say: "What does <i>est</i> go with?", eliminates: "must" },
            { say: "Peace has not been made yet.", eliminates: "done" }
          ],
          why: "Look at the case. <i>Faciendae</i> agrees with <i>pācis</i>, a genitive, so it is a phrase: “the reason for making peace”." }
      ]
    },
    /* 10 ------------------------------------------------------------------ */
    {
      id: "c39-forms", n: 10, title: "One Sign for Every Verb", notebook: "c39-gerund",
      blurb: "Amandī, agendī, capiendī, audiendī, sequendī, eundī.",
      briefing: [
        { mood: "wave", say: "Every verb makes its gerund the same way. Take the participle in <b>-ns</b>, and put <b>-nd-</b> where it has <b>-nt-</b>." },
        { mood: "think", say: "<i>Amantis: amandī. Monentis: monendī. Agentis: agendī.</i> So you have to learn nothing new, only one letter." },
        { mood: "think", say: "Verbs like <i>audiō</i> and <i>capiō</i> have <b>-ie-</b>: <i>audiendī, capiendī, faciendī</i>." },
        { mood: "think", say: "Deponents do the same: <i>hortandī, sequendī, experiendī</i>. Only <i>eō</i> looks odd: <i>euntis</i>, and so <i>eundī</i>." },
        { mood: "point", point: "notebook", say: "The Notebook has a verb of each kind. Cover one column and try to say it." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "gen", text: "amantis: amandī" },
          { k: "gen", text: "agentis: agendī" },
          { k: "gen", text: "capientis: capiendī; audientis: audiendī" },
          { k: "gen", text: "sequentis: sequendī" },
          { k: "gen", text: "euntis: eundī" }
        ]
      },
      questions: [
        { id: "c39-forms-1", type: "choice", shuffle: true, prompt: OFING("moneō, monēre", "of warning"),
          options: forms(["monendī", "monentis", "monitī", "monērī"]), answer: "monendī",
          whyNot: {
            monentis: "“Of one who warns”: a person, with <b>-nt-</b>.",
            "monitī": "“Of one who was warned”: the perfect participle.",
            "monērī": "“To be warned”: a passive infinitive."
          },
          clues: [
            { say: "“Of” asks for a genitive.", eliminates: "monērī" },
            { say: "It is not over.", eliminates: "monitī" }
          ],
          why: "<i>Monentis</i> gives <i>monendī</i>: second conjugation, with an <b>e</b> before the <b>-nd-</b>." },
        { id: "c39-forms-2", type: "choice", shuffle: true, prompt: OFING("capiō, capere", "by taking"),
          options: forms(["capiendō", "capientī", "captō", "capere"]), answer: "capiendō",
          whyNot: {
            "capientī": "“To one who takes”: a person, with <b>-nt-</b>.",
            "captō": "That is from <i>captus</i>, “taken”.",
            capere: "“To take” has no case ending, so it cannot say “by”."
          },
          clues: [
            { say: "“By” asks for an ablative.", eliminates: "capere" },
            { say: "The deed is meant and not a person.", eliminates: "capientī" }
          ],
          why: "<i>Capiō</i> keeps its <b>i</b>: <i>capientis</i>, and so <i>capiendō</i>. “By taking”." },
        { id: "c39-forms-3", type: "choice", shuffle: true, prompt: "<i>audiō, audīre</i>: which form stands after <i>ad</i>, “for hearing”?",
          options: forms(["audiendum", "audientem", "audīre", "audiunt"]), answer: "audiendum",
          whyNot: {
            audientem: "“To one who hears”: a person, with <b>-nt-</b>.",
            "audīre": "<i>Ad</i> never has an infinitive.",
            audiunt: "“They hear” is a main verb."
          },
          clues: [
            { say: "It has no person.", eliminates: "audiunt" },
            { say: "A preposition wants a case.", eliminates: "audīre" }
          ],
          why: "The fourth conjugation has <b>-ie-</b>: <i>audie<b>nd</b>um</i>, “for hearing”. The ending <b>-um</b> is there because of <i>ad</i>." },
        { id: "c39-forms-4", type: "choice", shuffle: true, prompt: OFING("sequor, sequī, secūtus sum", "of following"),
          options: forms(["sequendī", "sequentis", "secūtī", "sequī"]), answer: "sequendī",
          whyNot: {
            sequentis: "“Of one who follows”: a person, with <b>-nt-</b>.",
            "secūtī": "“Of one who has followed”: the perfect participle.",
            "sequī": "“To follow”: the infinitive of the deponent."
          },
          clues: [
            { say: "“Of” asks for a genitive.", eliminates: "sequī" },
            { say: "It is not over.", eliminates: "secūtī" }
          ],
          why: "A deponent has the same gerund as other verbs: <i>seque<b>nd</b>ī</i>. Nothing about it looks passive." },
        { id: "c39-forms-5", type: "choice", shuffle: true, prompt: OFING("eō, īre", "of going"),
          options: forms(["eundī", "euntis", "itūrī", "īre"]), answer: "eundī",
          whyNot: {
            euntis: "“Of one who is going”: a person, with <b>-nt-</b>.",
            "itūrī": "“Of one who is about to go”: the future participle.",
            "īre": "“To go” has no “of” in it."
          },
          clues: [
            { say: "“Of” asks for a genitive.", eliminates: "īre" },
            { say: "It has nothing to do with the future.", eliminates: "itūrī" }
          ],
          why: "Before <b>-nd-</b> the stem of <i>eō</i> is <i>eu-</i>, just as in <i>euntis</i>: <i>eundī</i>, “of going”." },
        { id: "c39-forms-6", type: "sentence", shuffle: true, prompt: "Which verb is the highlighted word from?",
          words: [n("Ars", "nom", "ars"), T(GER("regendī", "gen", "regō", "ruling")), pr("difficilis", "nom", "difficilis", "difficult"), P(v("est", "sum", "is"), ".")],
          translation: "The art <b>of ruling</b> is difficult.",
          options: forms(["regō", "redeō", "rogō", "recreō"]), answer: "regō",
          whyNot: {
            "redeō": "“Of returning” is <i>redeundī</i>.",
            "rogō": "“Of asking” is <i>rogandī</i>: first conjugation, with an <b>a</b>.",
            "recreō": "“Of restoring” is <i>recreandī</i>: first conjugation, with an <b>a</b>."
          },
          clues: [
            { say: "The compounds of <i>eō</i> have a <b>u</b>.", eliminates: "redeō" },
            { say: "Look at the vowel before <b>-nd-</b>.", eliminates: "rogō" }
          ],
          why: "<i>Regō, regere</i>, “rule, guide”, is of the third conjugation: <i>regentis</i>, and so <i>regendī</i>." },
        { id: "c39-forms-7", type: "choice", shuffle: true, gap: true, prompt: "“There is no opportunity <u>to praise</u>.”" + GAP_PROMPT,
          words: [n("Occāsiō", "nom", "occāsiō"), T(GER("laudandī", "gen", "laudō", "of praising")), NON(), P(v("est", "sum", "there is"), ".")],
          translation: "There is no opportunity <b>to praise</b>.",
          options: forms(["laudandī", "laudantis", "laudāre", "laudātī"]), answer: "laudandī",
          whyNot: {
            laudantis: "“An opportunity of one who praises”: a person, with <b>-nt-</b>.",
            "laudāre": "A noun wants a genitive beside it, and an infinitive has none.",
            "laudātī": "“Of one who was praised”: the perfect participle."
          },
          clues: [
            { say: "No one has been praised yet.", eliminates: "laudātī" },
            { say: "It names the deed.", eliminates: "laudantis" }
          ],
          why: "First conjugation, with an <b>a</b>: <i>laudantis</i>, and so <i>laudandī</i>. “An opportunity of praising”." },
        { id: "c39-forms-8", type: "choice", shuffle: true, prompt: OFING("ferō, ferre, tulī, lātum", "by bearing"),
          options: forms(["ferendō", "ferentī", "lātō", "ferrī"]), answer: "ferendō",
          whyNot: {
            "ferentī": "“To one who bears”: a person, with <b>-nt-</b>.",
            "lātō": "That is from <i>lātus</i>, “borne”: the perfect participle.",
            "ferrī": "“To be borne”: a passive infinitive."
          },
          clues: [
            { say: "It is not made on the last part of the entry.", eliminates: "lātō" },
            { say: "“By” asks for an ablative.", eliminates: "ferrī" }
          ],
          why: "<i>Ferre</i> has lost an <b>e</b>, but here it is again: <i>ferentis</i>, and so <i>ferendō</i>." },
        { id: "c39-forms-9", type: "choice", shuffle: true, gap: true, prompt: "“She goes out to <u>find</u> her friends.”" + GAP_PROMPT,
          words: [FORAD("Ad"), AFTER(n("amīcōs", "acc", "amīcus", { g: "her friends" }), "ad"), T(pc("inveniendōs", "acc", "inveniō", "to be found", "amīcōs")), P(v("exit", "exeō", "she goes out"), ".")],
          translation: "She goes out to <b>find</b> her friends.",
          options: forms(["inveniendōs", "invenientēs", "inventōs", "inveniunt"]), answer: "inveniendōs",
          whyNot: {
            "invenientēs": "“To friends who find something”: with <b>-nt-</b> they do it.",
            "inventōs": "“To friends that were found”: then she need not look.",
            inveniunt: "“They find” is a second main verb."
          },
          clues: [
            { say: "The line has its main verb: <i>exit</i>.", eliminates: "inveniunt" },
            { say: "She is still looking for them.", eliminates: "inventōs" }
          ],
          why: "Fourth conjugation, with <b>-ie-</b>: <i>invenie<b>nd</b>ōs</i>. It agrees with <i>amīcōs</i>, an accusative plural." },
        { id: "c39-forms-10", type: "choice", shuffle: true, prompt: "Three of these come from verbs like <i>legō</i>. Which one is from a deponent?",
          options: forms(["loquendī", "dīcendī", "scrībendī", "discendī"]), answer: "loquendī",
          whyNot: {
            "dīcendī": "<i>Dīcō, dīcere</i>, “say”, is active in all its forms.",
            "scrībendī": "<i>Scrībō, scrībere</i>, “write”, is active in all its forms.",
            "discendī": "<i>Discō, discere</i>, “learn”, is active in all its forms."
          },
          clues: [
            { say: "“I learn” ends in <b>-ō</b>.", eliminates: "discendī" },
            { say: "“I write” ends in <b>-ō</b>.", eliminates: "scrībendī" }
          ],
          why: "<i>Loquor, loquī</i>, “speak”, is a deponent. In its gerund you cannot see it: <i>loquendī</i> looks like <i>legendī</i>." },
        { id: "c39-forms-11", type: "choice", shuffle: true, prompt: "<i>Scrībēns, scrībentis</i>: what is the gerund of this verb?",
          options: forms(["scrībendī", "scrīptī", "scrībī", "scrīpsī"]), answer: "scrībendī",
          whyNot: {
            "scrīptī": "“Of what was written”: the perfect participle.",
            "scrībī": "“To be written”: a passive infinitive.",
            "scrīpsī": "“I wrote”: a perfect."
          },
          clues: [
            { say: "It has no person.", eliminates: "scrīpsī" },
            { say: "It is made on the present stem.", eliminates: "scrīptī" }
          ],
          why: "Only one letter changes: <i>scrībentis</i>, “of one who writes”; <i>scrībendī</i>, “of writing”." },
        { id: "c39-forms-12", type: "choice", shuffle: true, gap: true, prompt: "“No one learns <u>by sleeping</u>.”" + GAP_PROMPT,
          words: [n("Nēmō", "nom", "nēmō"), T(GER("dormiendō", "abl", "dormiō", "by sleeping")), P(v("discit", "discō", "learns"), ".")],
          translation: "No one learns <b>by sleeping</b>.",
          options: forms(["dormiendō", "dormiendī", "dormīre", "dormit"]), answer: "dormiendō",
          whyNot: {
            "dormiendī": "“Of sleeping” is a genitive. The line says “by”.",
            "dormīre": "“No one learns to sleep”: that is another thing.",
            dormit: "“Sleeps” is a second main verb."
          },
          clues: [
            { say: "The line has its main verb: <i>discit</i>.", eliminates: "dormit" },
            { say: "It is about how one learns.", eliminates: "dormiendī" }
          ],
          why: "Fourth conjugation, with <b>-ie-</b>: <i>dormiendō</i>. So it is, but a rested head learns better." },
        { id: "c39-forms-13", type: "choice", shuffle: true, prompt: "The name Amanda is a Latin gerundive. What does it say?",
          options: meanings([["loved", "A girl who is to be loved"], ["loves", "A girl who loves others"], ["was", "A girl who was loved"], ["art", "The art of loving"]]), answer: "loved",
          whyNot: {
            loves: "One who loves is <i>amāns</i>, with <b>-nt-</b>.",
            was: "One who was loved is <i>amāta</i>.",
            art: "That is <i>ars amandī</i>, a gerund."
          },
          clues: [
            { say: "It is not over.", eliminates: "was" },
            { say: "It is the name of a person.", eliminates: "art" }
          ],
          why: "<i>Amanda</i> is the feminine of <i>amandus</i>. Miranda is another such name: from <i>mīror</i>, “to be marveled at”." },
        { id: "c39-forms-14", type: "choice", shuffle: true, prompt: "Which row is the gerund of <i>agō</i>, from genitive to ablative?",
          options: forms(["agendī, agendō, agendum, agendō", "agentis, agentī, agentem, agente", "āctī, āctō, āctum, āctō", "agendae, agendae, agendam, agendā"]), answer: "agendī, agendō, agendum, agendō",
          whyNot: {
            "agentis, agentī, agentem, agente": "With <b>-nt-</b> it is the participle: the one who does it.",
            "āctī, āctō, āctum, āctō": "<i>Āctus</i> is “done”: the perfect participle.",
            "agendae, agendae, agendam, agendā": "Those are feminine, for a gerundive beside a noun such as <i>rēs</i>."
          },
          clues: [
            { say: "A gerund is neuter.", eliminates: "agendae, agendae, agendam, agendā" },
            { say: "It is made on the present stem.", eliminates: "āctī, āctō, āctum, āctō" }
          ],
          why: "Genitive, dative, accusative, ablative: the endings of <i>dōnum</i> in the singular, and nothing else." }
      ]
    },
    /* 11 ------------------------------------------------------------------ */
    {
      id: "c39-acts", n: 11, title: "Eight New Verbs", notebook: "c39-purpose",
      blurb: "Ambulō, experior, lībō, oportet, ōrnō, pernoctō, trānseō …",
      briefing: [
        { mood: "wave", say: "Five of the eight are as easy as <i>laudō</i>: <i>ambulō, lībō, oppugnō, ōrnō, pernoctō</i>, with <b>-āre, -āvī, -ātum</b>." },
        { mood: "think", say: "<i>Ambulō</i> is “walk”, <i>ōrnō</i> “equip, decorate”. In <i>pernoctō</i> you see <i>nox</i>: “spend the night”. <i>Oppugnō</i> is “attack”." },
        { mood: "think", say: "<i>Trānseō</i> is <i>eō</i> with <i>trāns</i>: “go across”. <i>Experior, experīrī, expertus sum</i> is a deponent: “try, test”." },
        { mood: "think", say: "<i>Oportet</i> has no person: “it is right, it is proper”. The one who should do it is an accusative: <i>mē venīre oportet</i>." },
        { mood: "search", say: "<i>Lībō</i> is what a priest does with water: he pours some out for a god. It can also be “sip” or “touch gently”." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "ambulō: walk; pernoctō: spend the night" },
          { k: "verb", text: "ōrnō: decorate; oppugnō: attack" },
          { k: "verb", text: "trānseō, trānsīre, trānsiī, trānsitum: cross" },
          { k: "verb", text: "experior, experīrī, expertus sum: try, test" },
          { k: "acc", text: "mē venīre oportet: it is right for me to come" }
        ]
      },
      questions: [
        { id: "c39-acts-1", type: "choice", shuffle: true, gap: true, prompt: "“We <u>were walking</u> in the forum.”" + WORD_PROMPT,
          words: [IN("In", "in"), AFTER(n("forō", "abl", "forum"), "in"), P(T(v("ambulābāmus", "ambulō", "we were walking")), ".")],
          translation: "We <b>were walking</b> in the forum.",
          options: forms(["ambulābāmus", "labōrābāmus", "amābāmus", "ambulāvimus"]), answer: "ambulābāmus",
          whyNot: {
            "labōrābāmus": "“We were working”: that is <i>labōrō</i>.",
            "amābāmus": "“We were loving”: that is <i>amō</i>.",
            "ambulāvimus": "“We walked”: a perfect. The line tells what was going on."
          },
          clues: [
            { say: "Nobody had a task to do.", eliminates: "labōrābāmus" },
            { say: "It went on for some time.", eliminates: "ambulāvimus" }
          ],
          why: "<i>Ambulō</i> is of the first conjugation. “Were walking” is an imperfect: <i>ambulā-</i>, then <b>-bā-</b>, then <b>-mus</b>." },
        { id: "c39-acts-2", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Flūmen", "acc", "flūmen"), A(pr("parvum", "acc", "parvus", "small"), "Flūmen"), P(T(vq("trānsiērunt", "trānseō", "go across, cross")), ".")],
          translation: "They <b>crossed</b> a small river.",
          options: meanings([["crossed", "they crossed"], ["carried", "they carried"], ["saw", "they looked at"], ["made", "they made"]]), answer: "crossed",
          whyNot: {
            carried: "“They carried” would be <i>tulērunt</i>.",
            saw: "“They looked at” would be <i>spectāvērunt</i>.",
            made: "“They made” would be <i>fēcērunt</i>."
          },
          clues: [
            { say: "<i>Eō</i> is in it, so someone moves.", eliminates: "carried" },
            { say: "A river is not made by hand.", eliminates: "made" }
          ],
          why: "<i>Trāns</i> is “across” and <i>eō</i> “go”: <i>trānseō</i>, “go across, cross”. The river is its object." },
        { id: "c39-acts-3", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Nautae", "nom", "nauta", { g: "sailors" }), IN("in", "in"), AFTER(n("casā", "abl", "casa"), "in"), P(T(vq("pernoctāvērunt", "pernoctō", "spend the night, occupy the night")), ".")],
          translation: "The sailors <b>spent the night</b> in the cottage.",
          options: meanings([["spent", "spent the night"], ["fought", "fought"], ["sailed", "sailed away"], ["gotup", "got up"]]), answer: "spent",
          whyNot: {
            fought: "“They fought” would be <i>pugnāvērunt</i>.",
            sailed: "“They sailed” would be <i>nāvigāvērunt</i>.",
            gotup: "“They got up” would be <i>surrēxērunt</i>."
          },
          clues: [
            { say: "They were tired and did it in peace.", eliminates: "fought" },
            { say: "They did not go away.", eliminates: "sailed" }
          ],
          why: "<i>Nox, noctis</i> is in it, and <i>per</i>, “through”: <i>pernoctō</i>, “spend the night”." },
        { id: "c39-acts-4", type: "choice", shuffle: true, gap: true, prompt: "“It <u>is right</u> for us to help him.”" + WORD_PROMPT,
          words: [pr("Nōs", "acc", "ego", "us"), pr("eum", "acc", "is", "him"), inf("iuvāre", "iuvō", "to help"), P(T(OPORTET()), ".")],
          translation: "It <b>is right</b> for us to help him.",
          options: forms(["oportet", "licet", "cupimus", "possumus"]), answer: "oportet",
          whyNot: {
            licet: "“It is permitted”, and the person would be a dative: <i>nōbīs</i>.",
            cupimus: "“We desire to”: that is a wish, and nothing about what is right.",
            possumus: "“We can”: that is no duty."
          },
          clues: [
            { say: "It is not about what we want.", eliminates: "cupimus" },
            { say: "The Latin word has no “we” in it.", eliminates: "possumus" }
          ],
          why: "<i>Oportet</i>, “it is right, it is proper”, has no person. The one who should act is an accusative: <i>nōs</i>." },
        { id: "c39-acts-5", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [pr("Omnia", "acc", "omnis", "everything"), P(T(dv("expertus est", "experior", "try, test")), ".")],
          translation: "He <b>has tried</b> everything.",
          options: meanings([["tried", "he has tried"], ["was", "he was tried"], ["wants", "he wants to try"], ["will", "he is going to try"]]), answer: "tried",
          whyNot: {
            was: "It looks like a passive. But a deponent is active in meaning.",
            wants: "“He wants” would be <i>vult</i>.",
            will: "“He is going to try” would be <i>expertūrus est</i>."
          },
          clues: [
            { say: "There is no “want” in the line.", eliminates: "wants" },
            { say: "Look at <b>-tus est</b>: is it over?", eliminates: "will" }
          ],
          why: "<i>Experior, experīrī, expertus sum</i> is a deponent: “he has tried”. So an expert is someone who has tried it all." },
        { id: "c39-acts-6", type: "choice", shuffle: true, gap: true, prompt: "“They <u>decorate</u> the gate with roses.”" + WORD_PROMPT,
          words: [n("Portam", "acc", "porta"), n("rosīs", "abl", "rosa"), P(T(v("ōrnant", "ōrnō", "they decorate")), ".")],
          translation: "They <b>decorate</b> the gate with roses.",
          options: forms(["ōrnant", "ōrant", "oppugnant", "trānseunt"]), answer: "ōrnant",
          whyNot: {
            "ōrant": "<i>Ōrō</i> is “beg, pray”. One letter makes the difference.",
            oppugnant: "“They attack the gate”: not with roses.",
            "trānseunt": "“They cross”: a gate is no river."
          },
          clues: [
            { say: "They mean well.", eliminates: "oppugnant" },
            { say: "Nobody asks the gate for anything.", eliminates: "ōrant" }
          ],
          why: "<i>Ōrnō, ōrnāre</i> is “equip, decorate, adorn”. You have it in “ornament”." },
        { id: "c39-acts-7", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Ventus", "nom", "ventus"), n("nāvem", "acc", "nāvis"), P(T(vq("oppugnat", "oppugnō", "fight against, attack, assault")), ".")],
          translation: "The wind <b>attacks</b> the ship.",
          options: meanings([["attacks", "attacks"], ["helps", "helps"], ["carries", "carries"], ["leaves", "leaves"]]), answer: "attacks",
          whyNot: {
            helps: "“Helps” would be <i>iuvat</i>.",
            carries: "“Carries, bears” would be <i>fert</i>.",
            leaves: "“Leaves” would be <i>relinquit</i>."
          },
          clues: [
            { say: "It is a bad day at sea.", eliminates: "helps" },
            { say: "The wind does not go away.", eliminates: "leaves" }
          ],
          why: "<i>Oppugnō</i> has <i>pugnō</i>, “fight”, in it: “fight against, attack”. A storm can do that too." },
        { id: "c39-acts-8", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Sacerdōs", "nom", "sacerdōs"), n("aquam", "acc", "aqua"), n("deō", "dat", "deus", { g: "god" }), P(T(vq("lībat", "lībō", "pour ritually, pour a libation of")), ".")],
          translation: "The priest <b>pours out</b> water for the god.",
          options: meanings([["pours", "pours out"], ["frees", "sets free"], ["seeks", "looks for"], ["sells", "sells"]]), answer: "pours",
          whyNot: {
            frees: "“Sets free” is <i>līberat</i>, from <i>līberō</i>.",
            seeks: "“Looks for” would be <i>quaerit</i>.",
            sells: "“Sells” is <i>vēndit</i>."
          },
          clues: [
            { say: "Water is nobody’s prisoner.", eliminates: "frees" },
            { say: "A god pays nothing.", eliminates: "sells" }
          ],
          why: "<i>Lībō</i> is “pour ritually”: some water, milk or oil for a god. It has nothing to do with <i>līberō</i>." },
        { id: "c39-acts-9", type: "choice", shuffle: true, prompt: SAYSEN("experior", "they were trying"),
          options: forms(["experiēbantur", "expertī sunt", "experiuntur", "experientur"]), answer: "experiēbantur",
          whyNot: {
            "expertī sunt": "“They have tried”: a perfect, and then it is over.",
            experiuntur: "“They try, they are trying”: a present.",
            experientur: "“They will try”: a future."
          },
          clues: [
            { say: "It is not still to come.", eliminates: "experientur" },
            { say: "They were still at it.", eliminates: "expertī sunt" }
          ],
          why: "A deponent of the fourth conjugation: <i>experiē-</i>, then <b>-bā-</b> for “were …ing”, then <b>-ntur</b>." },
        { id: "c39-acts-10", type: "choice", shuffle: true, prompt: SAYSEN("trānseō", "I will cross"),
          options: forms(["trānsībō", "trānsībam", "trānseō", "trānsiī"]), answer: "trānsībō",
          whyNot: {
            "trānsībam": "“I was crossing”: an imperfect, with <b>-ba-</b>.",
            "trānseō": "“I cross, I am crossing”: a present.",
            "trānsiī": "“I crossed”: a perfect."
          },
          clues: [
            { say: "It is still to come.", eliminates: "trānsiī" },
            { say: "It does not tell what was going on.", eliminates: "trānsībam" }
          ],
          why: "It goes like <i>eō</i>: <i>ībō</i>, “I will go”, and so <i>trānsībō</i>, “I will go across”." },
        { id: "c39-acts-11", type: "choice", shuffle: true, gap: true, prompt: "“They seek a place <u>for spending the night</u>.”" + GAP_PROMPT,
          words: [n("Locum", "acc", "locus"), T(GER("pernoctandī", "gen", "pernoctō", "of spending the night")), P(v("petunt", "petō", "they seek"), ".")],
          translation: "They seek a place <b>for spending the night</b>.",
          options: forms(["pernoctandī", "pernoctantēs", "pernoctāre", "pernoctant"]), answer: "pernoctandī",
          whyNot: {
            "pernoctantēs": "“While spending the night they seek a place”: too late.",
            "pernoctāre": "“They seek to spend the night”: but what is the place for, then?",
            pernoctant: "“They spend the night” is a second main verb."
          },
          clues: [
            { say: "The line has its main verb.", eliminates: "pernoctant" },
            { say: "The night has not come yet.", eliminates: "pernoctantēs" }
          ],
          why: "A place of what? <i>Locus pernoctandī</i>, “a place of spending the night”: a gerund in the genitive." },
        { id: "c39-acts-12", type: "sentence", shuffle: true, prompt: WORDEN_PROMPT,
          words: [pr("Tē", "acc", "tū", "you (sg.)"), ADV("hīc", "hīc", "here"), inf("manēre", "(re)maneō", "to stay"), P(T(vq("oportet", "oportet", "it is right")), ".")],
          translation: "<b>It is proper</b> for you (sg.) to stay here.",
          options: meanings([["proper", "it is proper"], ["may", "it is permitted"], ["easy", "it is easy"], ["known", "it is known"]]), answer: "proper",
          whyNot: {
            may: "“It is permitted” is <i>licet</i>, and it would have the dative <i>tibi</i>.",
            easy: "“It is easy” is <i>facile est</i>.",
            known: "“It is known” would be <i>scītur</i>."
          },
          clues: [
            { say: "<i>Tē</i> is no dative here.", eliminates: "may" },
            { say: "It is not about how hard it is.", eliminates: "easy" }
          ],
          why: "<i>Oportet</i> says what is right or proper. Often good English is “you ought to stay here”." },
        { id: "c39-acts-13", type: "choice", shuffle: true, prompt: "Which of these verbs is a deponent?",
          options: forms(["experior", "ambulō", "trānseō", "oportet"]), answer: "experior",
          whyNot: {
            "ambulō": "“I walk” ends in <b>-ō</b>: active in form and meaning.",
            "trānseō": "It goes like <i>eō</i>: active in form and meaning.",
            oportet: "It has no person but the third, and <b>-t</b> is an active ending."
          },
          clues: [
            { say: "Look for the ending of a passive.", eliminates: "ambulō" },
            { say: "It has a form for “I”.", eliminates: "oportet" }
          ],
          why: "<i>Experior, experīrī, expertus sum</i>: passive forms and an active meaning, “I try”. That is a deponent." },
        { id: "c39-acts-14", type: "choice", shuffle: true, prompt: "<i>Equus flūmen trānsīre nōn vult.</i> What will the horse not do?",
          options: meanings([["cross", "Go across the river"], ["drink", "Drink from the river"], ["walk", "Walk beside the river"], ["night", "Spend the night at the river"]]), answer: "cross",
          whyNot: {
            drink: "“Drink” is <i>bibere</i>.",
            walk: "“Walk” is <i>ambulāre</i>.",
            night: "“Spend the night” is <i>pernoctāre</i>."
          },
          clues: [
            { say: "It has nothing to do with <i>nox</i>.", eliminates: "night" },
            { say: "A form of <i>eō</i> is in it.", eliminates: "drink" }
          ],
          why: "<i>Trānsīre</i>, “to go across”, with <i>flūmen</i> as its object. Perhaps the water is too cold for him." }
      ]
    },
    /* 12 ------------------------------------------------------------------ */
    {
      id: "c39-words", n: 12, title: "The Other New Words", notebook: "c39-phrases",
      blurb: "Aedificium, iniūria, mulier, ventus, vetus, necesse, quasi …",
      briefing: [
        { mood: "wave", say: "Five nouns are new. <i>Mulier, mulieris</i>, f., is “woman”, like <i>fēmina</i>. <i>Ventus</i> is the wind: think of a ventilator." },
        { mood: "think", say: "<i>Aedificium</i> is a building. <i>Iniūria</i> is a wrong, an injustice: <i>iūs</i>, “right”, with <i>in-</i>, “not”." },
        { mood: "think", say: "<i>Trānsitus, -ūs</i>, is a passing over. It belongs to <i>trānseō</i>, as “transit” does." },
        { mood: "think", say: "<i>Vetus, veteris</i>, “old”, has one form for all genders, and no <b>-i-</b> where you expect one: <i>vetere, veterum, vetera</i>." },
        { mood: "search", say: "<i>Necesse</i> never changes: <i>necesse est</i>, “it is necessary”. <i>Quasi</i> is “as if, as it were”." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "mulier, mulieris, f.: woman" },
          { k: "nom", text: "trānsitus, trānsitūs, m.: passing over" },
          { k: "nom", text: "vetus, veteris: old; vetera aedificia" },
          { k: "nom", text: "līberālis, līberāle: decent, generous" },
          { k: "verb", text: "necesse est: it is necessary" },
          { k: "nom", text: "quasi frāter: as it were a brother" }
        ]
      },
      questions: [
        { id: "c39-words-1", type: "choice", shuffle: true, gap: true, prompt: "“We look at the <u>old</u> walls.”" + GAP_PROMPT,
          words: [T(A(pr("Vetera", "acc", "vetus", "old"), "moenia")), n("moenia", "acc", "moenia"), P(v("spectāmus", "spectō", "we look at"), ".")],
          translation: "We look at the <b>old</b> walls.",
          options: forms(["Vetera", "Veterēs", "Veterum", "Vetus"]), answer: "Vetera",
          whyNot: {
            "Veterēs": "That goes with men or women. <i>Moenia</i> is neuter.",
            Veterum: "“Of old” ones: a genitive.",
            Vetus: "That is for one thing. <i>Moenia</i> is always plural."
          },
          clues: [
            { say: "Is <i>moenia</i> singular or plural?", eliminates: "Vetus" },
            { say: "What gender is <i>moenia</i>?", eliminates: "Veterēs" }
          ],
          why: "<i>Vetus, veteris</i> is no i-stem. So the neuter plural is <i>vetera</i>, without the <b>i</b> of <i>omnia</i>." },
        { id: "c39-words-2", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [T(n("Mulier", "nom", "mulier", { g: "woman, wife" })), n("librum", "acc", "liber"), P(v("vēndidit", "vēndō", "sold"), ".")],
          translation: "The <b>woman</b> sold a book.",
          options: meanings([["woman", "woman"], ["mule", "mule"], ["mother", "mother"], ["much", "much"]]), answer: "woman",
          whyNot: {
            mule: "It only sounds like that. A mule sells no books.",
            mother: "“Mother” is <i>māter</i>.",
            much: "“Much” is <i>multus</i>, with a <b>t</b>."
          },
          clues: [
            { say: "It is a person.", eliminates: "mule" },
            { say: "It is a noun and the subject.", eliminates: "much" }
          ],
          why: "<i>Mulier, mulieris</i>, f., is “woman”. In the plural it is <i>mulierēs</i>, and “of the women” is <i>mulierum</i>." },
        { id: "c39-words-3", type: "choice", shuffle: true, gap: true, prompt: "“The <u>wind</u> is keen.”" + WORD_PROMPT,
          words: [T(n("Ventus", "nom", "ventus")), pr("ācer", "nom", "ācer", "keen"), P(v("est", "sum", "is"), ".")],
          translation: "The <b>wind</b> is keen.",
          options: forms(["Ventus", "Vesper", "Versus", "Frūctus"]), answer: "Ventus",
          whyNot: {
            Vesper: "<i>Vesper</i> is “evening”.",
            Versus: "<i>Versus</i> is a line of a poem.",
            "Frūctus": "<i>Frūctus</i> is “fruit”."
          },
          clues: [
            { say: "You do not read it.", eliminates: "Versus" },
            { say: "You cannot eat it.", eliminates: "Frūctus" }
          ],
          why: "<i>Ventus, ventī</i>, m., is “wind”. A ventilator moves the air, and a vent lets it out." },
        { id: "c39-words-4", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [n("Nēmō", "nom", "nēmō"), T(n("iniūriam", "acc", "iniūria")), P(v("amat", "amō", "likes"), ".")],
          translation: "No one likes <b>injustice</b>.",
          options: meanings([["wrong", "injustice"], ["judge", "a judge"], ["right", "what is right"], ["start", "a beginning"]]), answer: "wrong",
          whyNot: {
            judge: "“Judge” is <i>iūdex</i>.",
            right: "“Right” is <i>iūs</i>. The <i>in-</i> makes the opposite of it.",
            start: "“Beginning” is <i>initium</i>."
          },
          clues: [
            { say: "What does <i>in-</i> do in <i>incertus</i>?", eliminates: "right" },
            { say: "It is no person.", eliminates: "judge" }
          ],
          why: "<i>Iniūria</i> is “injustice, injury, wrong”: something that is not right. You have it in “injury”." },
        { id: "c39-words-5", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [NUNC("Nunc"), inf("dormīre", "dormiō", "to sleep"), T(NECESSE("necesse", "necessary, inevitable")), P(v("est", "sum", "it is"), ".")],
          translation: "Now it is <b>necessary</b> to sleep.",
          options: meanings([["nec", "necessary"], ["nice", "pleasant"], ["use", "useful"], ["hard", "difficult"]]), answer: "nec",
          whyNot: {
            nice: "“Pleasant” would be <i>iūcundum</i>.",
            use: "“Useful” would be <i>ūtile</i>.",
            hard: "“Difficult” would be <i>difficile</i>."
          },
          clues: [
            { say: "The eyes are heavy, and sleep does good.", eliminates: "use" },
            { say: "It is not hard at all.", eliminates: "hard" }
          ],
          why: "<i>Necesse</i> stands with <i>est</i> and never changes its form: “it is necessary”. An infinitive says what." },
        { id: "c39-words-6", type: "choice", shuffle: true, gap: true, prompt: "“He is <u>as it were</u> a father to me.”" + WORD_PROMPT,
          words: [T(QUASI("Quasi")), n("pater", "nom", "pater"), REF(pr("mihi", "dat", "ego", "to me")), P(v("est", "sum", "he is"), ".")],
          translation: "He is <b>as it were</b> a father to me.",
          options: forms(["Quasi", "Quandō", "Quārē", "Quot"]), answer: "Quasi",
          whyNot: {
            "Quandō": "<i>Quandō</i> is “when”.",
            "Quārē": "<i>Quārē</i> is “why”.",
            Quot: "<i>Quot</i> is “how many”."
          },
          clues: [
            { say: "One father is enough.", eliminates: "Quot" },
            { say: "No one asks about a time.", eliminates: "Quandō" }
          ],
          why: "<i>Quasi</i> is <i>quam</i> and <i>sī</i>, “as if”: he is no father, but he is like one. Here it is “as it were”." },
        { id: "c39-words-7", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [n("Rēx", "nom", "rēx"), T(A(pr("līberālis", "nom", "līberālis", "decent, liberal; generous"), "Rēx")), pr("multa", "acc", "multus", "many things"), P(v("dedit", "dō", "gave"), ".")],
          translation: "The <b>generous</b> king gave many things.",
          options: meanings([["generous", "generous"], ["free", "set free"], ["greedy", "greedy"], ["bookish", "fond of books"]]), answer: "generous",
          whyNot: {
            free: "“Free” is <i>līber</i>, and “set free” is <i>līberātus</i>.",
            greedy: "“Greedy” is <i>avārus</i>, and such a king gives nothing.",
            bookish: "“Book” is <i>liber</i>, with a short <b>i</b>."
          },
          clues: [
            { say: "Look at what he does.", eliminates: "greedy" },
            { say: "No book is in the line.", eliminates: "bookish" }
          ],
          why: "<i>Līberālis</i> is how a free person should be: decent, generous. A “liberal” gift is a big one." },
        { id: "c39-words-8", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [T(n("Trānsitus", "nom", "trānsitus")), n("flūminis", "gen", "flūmen"), pr("facilis", "nom", "facilis", "easy"), P(v("est", "sum", "is"), ".")],
          translation: "The <b>passing over</b> of the river is easy.",
          options: meanings([["over", "passing over"], ["flood", "flood"], ["name", "name"], ["life", "life"]]), answer: "over",
          whyNot: {
            flood: "For a flood the Romans had another word. This one is made from <i>eō</i>.",
            name: "“Name” is <i>nōmen</i>.",
            life: "“Life” is <i>vīta</i>."
          },
          clues: [
            { say: "It is something that people do.", eliminates: "flood" },
            { say: "<i>Eō</i> is in it.", eliminates: "name" }
          ],
          why: "<i>Trānsitus, trānsitūs</i>, m., belongs to <i>trānseō</i>, “go across”: the crossing, the way over." },
        { id: "c39-words-9", type: "choice", shuffle: true, gap: true, prompt: "“The <u>building</u> is old.”" + WORD_PROMPT,
          words: [T(n("Aedificium", "nom", "aedificium")), pr("vetus", "nom", "vetus", "old"), P(v("est", "sum", "is"), ".")],
          translation: "The <b>building</b> is old.",
          options: forms(["Aedificium", "Beneficium", "Officium", "Initium"]), answer: "Aedificium",
          whyNot: {
            Beneficium: "<i>Beneficium</i> is “a benefit, a kindness”.",
            Officium: "<i>Officium</i> is “duty, service”.",
            Initium: "<i>Initium</i> is “beginning”."
          },
          clues: [
            { say: "You can walk into it.", eliminates: "Officium" },
            { say: "It has a door.", eliminates: "Beneficium" }
          ],
          why: "<i>Aedificium</i> is “building, structure”: what is made. You have it in “edifice”." },
        { id: "c39-words-10", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [n("Poēta", "nom", "poēta"), n("glōriae", "gen", "glōria"), T(pr("cupidus", "nom", "cupidus", "desirous, eager, fond")), P(v("erat", "sum", "was"), ".")],
          translation: "The poet was <b>eager</b> for fame.",
          options: meanings([["eager", "eager"], ["worthy", "worthy"], ["sure", "sure"], ["free", "free"]]), answer: "eager",
          whyNot: {
            worthy: "“Worthy” is <i>dignus</i>, and it takes an ablative.",
            sure: "“Sure” is <i>certus</i>.",
            free: "“Free” is <i>līber</i>."
          },
          clues: [
            { say: "He did not know whether it would come.", eliminates: "sure" },
            { say: "He was not without it. He wanted it.", eliminates: "free" }
          ],
          why: "<i>Cupidus</i>, “desirous, eager, fond”, takes a genitive: <i>glōriae cupidus</i>. It belongs to <i>cupiō</i>, “desire”." },
        { id: "c39-words-11", type: "choice", shuffle: true, prompt: "“By an old friend”: which is right?",
          options: forms(["ā vetere amīcō", "ā veterī amīcō", "ā vetus amīcō", "ā veteris amīcō"]), answer: "ā vetere amīcō",
          whyNot: {
            "ā veterī amīcō": "That is a dative: “to an old friend”. As an ablative it has another ending.",
            "ā vetus amīcō": "That is a nominative, and <i>ā</i> wants an ablative.",
            "ā veteris amīcō": "That is a genitive, and <i>ā</i> wants an ablative."
          },
          clues: [
            { say: "<i>Ā</i> never has a genitive.", eliminates: "ā veteris amīcō" },
            { say: "<i>Ā</i> never has a nominative.", eliminates: "ā vetus amīcō" }
          ],
          why: "<i>Vetus</i> goes like <i>pauper</i>: <i>vetere, veterum</i>. Most adjectives of the third declension have <b>-ī</b> and <b>-ium</b>." },
        { id: "c39-words-12", type: "choice", shuffle: true, prompt: "Which word is the opposite of <i>novus</i>?",
          options: forms(["vetus", "vērus", "vīvus", "certus"]), answer: "vetus",
          whyNot: {
            "vērus": "<i>Vērus</i> is “true”.",
            "vīvus": "<i>Vīvus</i> is “alive”.",
            certus: "<i>Certus</i> is “sure”."
          },
          clues: [
            { say: "It has to do with <i>vīta</i>.", eliminates: "vīvus" },
            { say: "Its opposite would be “false”.", eliminates: "vērus" }
          ],
          why: "<i>Novus</i> is “new”, <i>vetus</i> “old”. A veteran is someone who has served for a long time." },
        { id: "c39-words-13", type: "choice", shuffle: true, gap: true, prompt: "“We always praise the work <u>of the women</u>.”" + GAP_PROMPT,
          words: [ADV("Semper", "semper", "always"), n("opus", "acc", "opus"), T(n("mulierum", "gen", "mulier", { g: "of the women" })), P(v("laudāmus", "laudō", "we praise"), ".")],
          translation: "We always praise the work <b>of the women</b>.",
          options: forms(["mulierum", "mulieris", "mulierēs", "mulierem"]), answer: "mulierum",
          whyNot: {
            mulieris: "“Of the woman”: only one.",
            "mulierēs": "“The women” as a subject or an object. The line says “of”.",
            mulierem: "“The woman” as an object. The line says “of”."
          },
          clues: [
            { say: "How many of them are there?", eliminates: "mulieris" },
            { say: "“Of” asks for a genitive.", eliminates: "mulierem" }
          ],
          why: "<i>Mulier, mulieris</i>: the genitive plural is <i>mulierum</i>, without an <b>i</b> before the <b>-um</b>, like <i>sorōrum</i>." },
        { id: "c39-words-14", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [n("Puer", "nom", "puer"), T(QUASI()), nd("dormiēns", "dormiō", "sleeping", "Puer"), P(v("iacēbat", "iaceō", "was lying there"), ".")],
          translation: "The boy lay there <b>as if</b> sleeping.",
          options: meanings([["asif", "as if"], ["because", "because"], ["while", "while"], ["not", "not"]]), answer: "asif",
          whyNot: {
            because: "“Because” would be <i>quod</i> or <i>quoniam</i>.",
            while: "“While” would be <i>dum</i>. The word tells how it looked.",
            not: "“Not” would be <i>nōn</i>."
          },
          clues: [
            { say: "He only looked so.", eliminates: "while" },
            { say: "His eyes were closed.", eliminates: "not" }
          ],
          why: "<i>Quasi</i> is “as if”: he looked like someone who sleeps. Perhaps he was awake and heard it all." }
      ]
    },
    /* 13 ------------------------------------------------------------------ */
    {
      id: "c39-final", n: 13, title: "The Art of Solving Cases", notebook: "c39-purpose",
      blurb: "Everything with -nd-, and the new words.",
      briefing: [
        { mood: "wave", say: "The last file of this chapter. You need only one sign, <b>-nd-</b>, and three questions." },
        { mood: "think", say: "First: does a noun beside it have the same case? Then it is a gerundive, and the two go together. If not, it is a gerund." },
        { mood: "think", say: "Second: does a form of <i>sum</i> go with it? Then say “must be”. If not, say “…ing”." },
        { mood: "think", say: "Third: is <i>ad</i> before it, or <i>causā</i> after it? Then it tells what for: <i>ad legendum, legendī causā</i>." },
        { mood: "point", point: "notebook", say: "Look once more at the two ways to tell a purpose. Then open the file." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "gen", text: "ars legendī; ars librōrum legendōrum" },
          { k: "abl", text: "legendō; dē librīs legendīs" },
          { k: "acc", text: "ad legendum; ad librōs legendōs" },
          { k: "gen", text: "legendī causā; librōrum legendōrum causā" },
          { k: "nom", text: "liber legendus est: it must be read" }
        ]
      },
      questions: [
        { id: "c39-final-1", type: "choice", shuffle: true, gap: true, prompt: "“The woman was eager <u>to walk</u>.”" + GAP_PROMPT,
          words: [n("Mulier", "nom", "mulier"), T(GER("ambulandī", "gen", "ambulō", "of walking")), pr("cupida", "nom", "cupidus", "eager"), P(v("erat", "sum", "was"), ".")],
          translation: "The woman was eager <b>to walk</b>.",
          options: forms(["ambulandī", "ambulāre", "ambulāns", "ambulandō"]), answer: "ambulandī",
          whyNot: {
            "ambulāre": "English says “to walk”. But <i>cupidus</i> wants a genitive.",
            "ambulāns": "“While walking she was eager”: for what, then?",
            "ambulandō": "“By walking” tells how. She has not begun yet."
          },
          clues: [
            { say: "It says what she is eager for.", eliminates: "ambulāns" },
            { say: "“Desirous of” is no “by”.", eliminates: "ambulandō" }
          ],
          why: "<i>Cupidus</i> takes a genitive, and the gerund has one: <i>ambulandī</i>, “desirous of walking”." },
        { id: "c39-final-2", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [A(pr("Hic", "nom", "hic", "this"), "liber"), n("liber", "nom", "liber"), FORAD(), T(GERA(GER("discendum", "acc", "discō", "learning"), "ad")), pr("ūtilis", "nom", "ūtilis", "useful"), P(v("est", "sum", "is"), ".")],
          translation: "This book is useful for <b>learning</b>.",
          options: cases(["acc", "nom", "dat", "abl"]), answer: "acc",
          whyNot: {
            nom: "The subject is the book. A gerund has no nominative.",
            dat: "“For” sounds like a dative, but that would be <i>discendō</i>.",
            abl: "“By learning” would be <i>discendō</i>, without <i>ad</i>."
          },
          clues: [
            { say: "What is useful?", eliminates: "nom" },
            { say: "<i>Ad</i> never has an ablative.", eliminates: "abl" }
          ],
          why: "<i>Ad</i> takes an accusative, so the gerund ends in <b>-um</b>: <i>ad discendum</i>, “for learning”." },
        { id: "c39-final-3", type: "choice", shuffle: true, prompt: SAYS("Trānseundī causā nāvem petīvērunt"),
          options: meanings([["cross", "They looked for a ship to cross"], ["because", "They crossed, for they had a ship"], ["must", "They must cross over with a ship"], ["spent", "They spent the night on a ship"]]), answer: "cross",
          whyNot: {
            because: "<i>Causā</i> after a genitive is “for the sake of”, not “because”.",
            must: "“They must cross” would be <i>trānseundum est</i>, with a dative.",
            spent: "“They spent the night” would be <i>pernoctāvērunt</i>."
          },
          clues: [
            { say: "<i>Trānseō</i> has nothing to do with the night.", eliminates: "spent" },
            { say: "They have not crossed yet.", eliminates: "because" }
          ],
          why: "<i>Trānseundī causā</i>, “for the sake of crossing”: that is what they looked for a ship for." },
        { id: "c39-final-4", type: "sentence", shuffle: true, prompt: INGK_PROMPT,
          words: [n("Ars", "nom", "ars"), n("aedificiī", "gen", "aedificium"), T(pc("ōrnandī", "gen", "ōrnō", "decorate", "aedificiī")), pr("vetus", "nom", "vetus", "old"), P(v("est", "sum", "is"), ".")],
          translation: "The art of <b>decorating</b> a building is old.",
          options: ings(["gvv", "ptc", "inf", "fin"]), answer: "gvv",
          whyNot: {
            ptc: "A participle has <b>-nt-</b>, and a building decorates nothing.",
            inf: "“To decorate” is <i>ōrnāre</i>.",
            fin: "It has no person. The main verb is <i>est</i>."
          },
          clues: [
            { say: "One main verb is enough.", eliminates: "fin" },
            { say: "It has the ending of a case.", eliminates: "inf" }
          ],
          why: "<i>Aedificiī</i> is a genitive, and <i>ōrnandī</i> agrees with it: a gerundive. “The art of a building to be decorated”." },
        { id: "c39-final-5", type: "choice", shuffle: true, gap: true, prompt: "“By <u>crossing</u> the river they found the road.”" + GAP_PROMPT,
          words: [n("Flūmine", "abl", "flūmen"), T(pc("trānseundō", "abl", "trānseō", "to be crossed", "Flūmine")), n("viam", "acc", "via", { g: "the road" }), P(v("invēnērunt", "inveniō", "they found"), ".")],
          translation: "By <b>crossing</b> the river they found the road.",
          options: forms(["trānseundō", "trānseuntēs", "trānsīre", "trānseundum"]), answer: "trānseundō",
          whyNot: {
            "trānseuntēs": "“While crossing they found the road”: but then <i>flūmine</i> has no job.",
            "trānsīre": "“To cross” has no case, so it cannot say “by”.",
            "trānseundum": "<i>Flūmine</i> is an ablative, and the two must agree."
          },
          clues: [
            { say: "It goes with the river.", eliminates: "trānseuntēs" },
            { say: "Which case is <i>flūmine</i>?", eliminates: "trānseundum" }
          ],
          why: "<i>Flūmine</i> is an ablative, “by”, and the gerundive agrees with it: <i>trānseundō</i>. <i>Flūmen trānseundō</i> is right too." },
        { id: "c39-final-6", type: "sentence", shuffle: true, prompt: MUST_PROMPT,
          words: [S(n("Iniūria", "nom", "iniūria")), NON(), T(nd("facienda", "faciō", "do", "Iniūria")), P(v("est", "sum", "is"), ".")],
          translation: "An injustice must not <b>be done</b>.",
          options: musts(), answer: "must",
          whyNot: {
            ing: "In a phrase no form of <i>sum</i> goes with it. Here is <i>est</i>.",
            done: "“Has been done” is <i>facta est</i>.",
            will: "“Is going to do” is <i>factūra est</i>, and an injustice does nothing itself."
          },
          clues: [
            { say: "It is a rule, and nothing has happened.", eliminates: "done" },
            { say: "Is there a form of <i>sum</i> in the line?", eliminates: "ing" }
          ],
          why: "<i>Facienda est</i> agrees with the subject <i>iniūria</i>: “must be done”, and with <i>nōn</i> it “must not be done”." },
        { id: "c39-final-7", type: "choice", shuffle: true, prompt: SAME("Venit ut sorōrem iuvet"),
          options: forms(["Sorōris iuvandae causā venit", "Sorōre iuvante venit", "Soror eum iuvat et venit", "Sorōrī crēdit et venit"]), answer: "Sorōris iuvandae causā venit",
          whyNot: {
            "Sorōre iuvante venit": "“With his sister helping he comes”: then she is the one who helps.",
            "Soror eum iuvat et venit": "“His sister helps him and comes”: that turns it around.",
            "Sorōrī crēdit et venit": "“He trusts his sister and comes”: no one helps anyone."
          },
          clues: [
            { say: "Look for a form of <i>iuvō</i>.", eliminates: "Sorōrī crēdit et venit" },
            { say: "The brother is the one who helps.", eliminates: "Sorōre iuvante venit" }
          ],
          why: "<i>Ut</i> with a subjunctive or <i>causā</i> with a genitive: “to help his sister”, “for the sake of helping his sister”." },
        { id: "c39-final-8", type: "choice", shuffle: true, gap: true, prompt: "“They come to <u>try</u> new things.”" + GAP_PROMPT,
          words: [FORAD("Ad"), AFTER(pr("nova", "acc", "novus", "new things"), "ad"), T(pc("experienda", "acc", "experior", "to be tried", "nova")), P(v("veniunt", "veniō", "they come"), ".")],
          translation: "They come to <b>try</b> new things.",
          options: forms(["experienda", "experīrī", "experta", "experiuntur"]), answer: "experienda",
          whyNot: {
            "experīrī": "<i>Ad</i> never has an infinitive.",
            experta: "That is “having tried”, and new things have tried nothing.",
            experiuntur: "“They try” is a second main verb."
          },
          clues: [
            { say: "The line has its main verb: <i>veniunt</i>.", eliminates: "experiuntur" },
            { say: "They have not tried them yet.", eliminates: "experta" }
          ],
          why: "<i>Nova</i> is neuter plural, “new things”, and <i>experienda</i> agrees with it. What do they come for? For trying them." },
        { id: "c39-final-9", type: "sentence", shuffle: true, prompt: INGK_PROMPT,
          words: [T(inf("Docēre", "doceō", "teach")), n("officium", "nom", "officium"), n("magistrī", "gen", "magister", { g: "of a teacher" }), P(v("est", "sum", "is"), ".")],
          translation: "<b>Teaching</b> is the duty of a teacher.",
          options: ings(["inf", "ger", "ptc", "fin"]), answer: "inf",
          whyNot: {
            ger: "A gerund cannot be the subject: it has no nominative.",
            ptc: "“One who teaches” would be <i>docēns</i>.",
            fin: "“Teaches” would be <i>docet</i>. The main verb is <i>est</i>."
          },
          clues: [
            { say: "It names the deed and not a person.", eliminates: "ptc" },
            { say: "One main verb is enough.", eliminates: "fin" }
          ],
          why: "What is his duty? Teaching. As the subject the deed is an infinitive: <i>docēre</i>. “The art of teaching” would be <i>ars docendī</i>." },
        { id: "c39-final-10", type: "choice", shuffle: true, prompt: SAYS("Tē hunc librum legere oportet"),
          options: meanings([["ought", "You (sg.) ought to read this book"], ["may", "You (sg.) may read this book"], ["did", "You (sg.) have read this book"], ["want", "You (sg.) like to read this book"]]), answer: "ought",
          whyNot: {
            may: "“You may” is <i>tibi licet</i>, with a dative.",
            did: "“You have read” is <i>lēgistī</i>.",
            want: "“You like to” is <i>libenter legis</i>, “you read gladly”."
          },
          clues: [
            { say: "It is still to be done.", eliminates: "did" },
            { say: "It says what is right, not what is nice.", eliminates: "want" }
          ],
          why: "<i>Oportet</i>, “it is right, it is proper”, with an accusative and an infinitive: “you ought to”." },
        { id: "c39-final-11", type: "sentence", shuffle: true, prompt: INGK_PROMPT,
          words: [n("Mulier", "nom", "mulier"), T(nd("ambulāns", "ambulō", "walk", "Mulier")), n("ventum", "acc", "ventus"), P(v("audit", "audiō", "hears"), ".")],
          translation: "The woman hears the wind <b>while walking</b>.",
          options: ings(["ptc", "ger", "gvv", "inf"]), answer: "ptc",
          whyNot: {
            ger: "A gerund names a deed and has <b>-nd-</b>.",
            gvv: "A gerundive has <b>-nd-</b>, and someone would have to walk her.",
            inf: "“To walk” is <i>ambulāre</i>."
          },
          clues: [
            { say: "It describes someone.", eliminates: "inf" },
            { say: "Who is walking? The word goes with her.", eliminates: "ger" }
          ],
          why: "<i>Ambulāns</i> describes <i>mulier</i>: she walks and hears the wind at the same time. That is a participle." },
        { id: "c39-final-12", type: "choice", shuffle: true, gap: true, prompt: "“It is <u>necessary</u> to preserve the old law.”" + WORD_PROMPT,
          words: [A(pr("Veterem", "acc", "vetus", "old"), "lēgem"), n("lēgem", "acc", "lēx"), inf("servāre", "servō", "to preserve"), T(NECESSE()), P(v("est", "sum", "it is"), ".")],
          translation: "It is <b>necessary</b> to preserve the old law.",
          options: forms(["necesse", "fortasse", "libenter", "quasi"]), answer: "necesse",
          whyNot: {
            fortasse: "<i>Fortasse</i> is “perhaps”: then no one would be sure.",
            libenter: "<i>Libenter</i> is “gladly”.",
            quasi: "<i>Quasi</i> is “as if”."
          },
          clues: [
            { say: "It says nothing about joy.", eliminates: "libenter" },
            { say: "There is no doubt about it.", eliminates: "fortasse" }
          ],
          why: "<i>Necesse est</i>, “it is necessary”, with an infinitive. <i>Lēx servanda est</i>, “the law must be preserved”, says nearly the same." },
        { id: "c39-final-13", type: "choice", shuffle: true, prompt: LATIN("for the sake of seeing the ships"),
          options: forms(["nāvium videndārum causā", "nāvēs videndās causā", "nāvium videntium causā", "nāvibus videndīs causā"]), answer: "nāvium videndārum causā",
          whyNot: {
            "nāvēs videndās causā": "An accusative goes with <i>ad</i>: <i>ad nāvēs videndās</i>.",
            "nāvium videntium causā": "“For the sake of ships that see”: a ship has no eyes.",
            "nāvibus videndīs causā": "“By seeing the ships” is an ablative. <i>Causā</i> wants a genitive."
          },
          clues: [
            { say: "The ships are seen. They do not see.", eliminates: "nāvium videntium causā" },
            { say: "There is no <i>ad</i> in the line.", eliminates: "nāvēs videndās causā" }
          ],
          why: "<i>Causā</i> has a genitive before it: <i>nāvium</i>, plural and feminine, and the gerundive agrees: <i>videndārum</i>." },
        { id: "c39-final-14", type: "choice", shuffle: true, prompt: "<i>Discendō sapientior fīs.</i> How do you grow wiser?",
          options: meanings([["learn", "By learning"], ["sleep", "By sleeping"], ["walk", "By walking"], ["give", "By giving"]]), answer: "learn",
          whyNot: {
            sleep: "“By sleeping” is <i>dormiendō</i>.",
            walk: "“By walking” is <i>ambulandō</i>.",
            give: "“By giving” is <i>dandō</i>."
          },
          clues: [
            { say: "You need open eyes for it.", eliminates: "sleep" },
            { say: "You take something in. You give nothing away.", eliminates: "give" }
          ],
          why: "<i>Discendō</i>, “by learning”, you become wiser. That is just what you have done in this chapter." }
      ]
    }
  ];

  /* ------------------------------------------------------------------ export */
  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["39"] = {
    chapter: 39,
    grade: 9,
    title: "Legendī, legendō, ad librōs legendōs",
    bookTitle: "Gerund and Gerundive",
    method: [
      { title: "The gerund", text: "A verb as a noun: legendī, “of reading”; legendō, “by reading”; ad legendum, “for reading”. As the subject: legere." },
      { title: "The gerundive", text: "“Of reading books”: put the noun in the case, librōrum, and let the -nd- word agree with it: librōrum legendōrum." },
      { title: "What for?", text: "Ad with an accusative, or a genitive with causā after it: ad pācem petendam, pācis petendae causā." }
    ],
    wordList: {
      intro: "Every Latin word of chapter 39, and every older word that the sentences and questions of these case files use, with its full dictionary entry.",
      groups: [
        { title: "Chapter 39: nouns", items: [
          { la: "aedificium, aedificiī", note: "n.", en: "building, structure" },
          { la: "iniūria, iniūriae", note: "f.", en: "injustice, injury, wrong" },
          { la: "mulier, mulieris", note: "f.", en: "woman, wife" },
          { la: "trānsitus, trānsitūs", note: "m.", en: "passing over, transit, transition" },
          { la: "ventus, ventī", note: "m.", en: "wind" }
        ] },
        { title: "Chapter 39: describing words (adjectives)", items: [
          { la: "cupidus, cupida, cupidum", en: "desirous, eager, fond (of); (+ gen.) desirous of, eager for" },
          { la: "līberālis, līberāle", en: "of, relating to a free person; worthy of a free man, decent, liberal; generous" },
          { la: "necesse", en: "necessary, inevitable" },
          { la: "vetus, (gen.) veteris", en: "old" }
        ] },
        { title: "Chapter 39: other words", items: [
          { la: "necesse est", en: "it is necessary (to)" },
          { la: "quasi", en: "as if, as it were" }
        ] },
        { title: "Chapter 39: verbs (principal parts)", items: [
          { la: "ambulō, ambulāre, ambulāvī, ambulātum", en: "to walk" },
          { la: "experior, experīrī, expertus sum", en: "to try, to test; to experience" },
          { la: "lībō, lībāre, lībāvī, lībātum", en: "to pour a libation of, to on; to pour ritually; to sip; to touch gently" },
          { la: "oportet, oportēre, oportuit (+ infin.)", en: "to it is proper, to right, to necessary" },
          { la: "oppugnō, oppugnāre, oppugnāvī, oppugnātum", en: "to fight against, to attack, to assault, to assail" },
          { la: "ōrnō, ōrnāre, ōrnāvī, ōrnātum", en: "to equip, to furnish, to adorn, to decorate" },
          { la: "pernoctō, pernoctāre, pernoctāvī, pernoctātum", en: "to spend/occupy the night" },
          { la: "trānseō, trānsīre, trānsiī, trānsitum", en: "to go across, to cross; to pass over, to ignore" }
        ] },
        { title: "Older nouns (first declension)", items: [
          { la: "agricola, agricolae", note: "m.", en: "farmer" },
          { la: "aqua, aquae", note: "f.", en: "water" },
          { la: "casa, casae", note: "f.", en: "house, cottage, hut" },
          { la: "causa, causae", note: "f.", en: "cause, reason; case, situation" },
          { la: "fābula, fābulae", note: "f.", en: "story, tale; play" },
          { la: "fēmina, fēminae", note: "f.", en: "woman" },
          { la: "glōria, glōriae", note: "f.", en: "fame, glory" },
          { la: "littera, litterae", note: "f.", en: "a letter of the alphabet" },
          { la: "litterae, litterārum", note: "f. (pl.)", en: "a letter (one that is written and sent); literature" },
          { la: "nauta, nautae", note: "m.", en: "sailor" },
          { la: "poēta, poētae", note: "m.", en: "poet" },
          { la: "porta, portae", note: "f.", en: "gate, entrance, door" },
          { la: "puella, puellae", note: "f.", en: "girl" },
          { la: "rosa, rosae", note: "f.", en: "rose" },
          { la: "via, viae", note: "f.", en: "way, road, street" },
          { la: "vīta, vītae", note: "f.", en: "life; mode of life" }
        ] },
        { title: "Older nouns (second declension)", items: [
          { la: "amīcus, amīcī (m.), and amīca, amīcae (f.)", en: "friend" },
          { la: "auxilium, auxiliī", note: "n.", en: "aid, help" },
          { la: "beneficium, beneficiī", note: "n.", en: "benefit, kindness; favor" },
          { la: "cōnsilium, cōnsiliī", note: "n.", en: "plan, purpose, counsel, advice, judgment, wisdom" },
          { la: "deus, deī (m.); dea, deae (f.)", en: "god (m.); goddess (f.)" },
          { la: "discipulus, discipulī (m.); discipula, discipulae (f.)", en: "learner, pupil, student" },
          { la: "dōnum, dōnī", note: "n.", en: "gift, present" },
          { la: "equus, equī", note: "m.", en: "horse" },
          { la: "forum, forī", note: "n.", en: "marketplace, forum" },
          { la: "initium, initiī", note: "n.", en: "beginning, commencement" },
          { la: "liber, librī", note: "m.", en: "book (not <i>līber</i>, “free”)" },
          { la: "locus, locī", note: "m.", en: "place; passage in literature" },
          { la: "lūdus, lūdī", note: "m.", en: "game, sport; school" },
          { la: "magister, magistrī (m.); magistra, magistrae (f.)", en: "teacher" },
          { la: "modus, modī", note: "m.", en: "measure, bound, limit; manner, method, mode, way" },
          { la: "oculus, oculī", note: "m.", en: "eye" },
          { la: "officium, officiī", note: "n.", en: "duty, service" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" }
        ] },
        { title: "Older nouns (third declension)", items: [
          { la: "amor, amōris", note: "m.", en: "love" },
          { la: "ars, artis", note: "f.", en: "art, skill, craft" },
          { la: "as, assis", note: "m.", en: "an as (a small copper coin)" },
          { la: "auris, auris", note: "f.", en: "ear" },
          { la: "carmen, carminis", note: "n.", en: "song, poem" },
          { la: "corpus, corporis", note: "n.", en: "body" },
          { la: "fīnis, fīnis", note: "m.", en: "end, boundary, limit; purpose" },
          { la: "flūmen, flūminis", note: "n.", en: "river" },
          { la: "frāter, frātris", note: "m.", en: "brother" },
          { la: "iūdex, iūdicis", note: "m.", en: "judge, juror" },
          { la: "iūs, iūris", note: "n.", en: "right, justice, law" },
          { la: "labor, labōris", note: "m.", en: "labor, work, toil; a work, production" },
          { la: "lēx, lēgis", note: "f.", en: "law, statute" },
          { la: "māter, mātris", note: "f.", en: "mother" },
          { la: "moenia, moenium", note: "n.", en: "(pl.) walls of a city" },
          { la: "mōs, mōris", note: "m.", en: "habit, custom, manner" },
          { la: "nāvis, nāvis", note: "f.", en: "ship, boat" },
          { la: "nēmō, nūllīus, nēminī, nēminem, nūllō, (or) nūllā", note: "m./f.", en: "no one, nobody (“of no one” and “from no one” are borrowed from <i>nūllus</i>)" },
          { la: "nōmen, nōminis", note: "n.", en: "name" },
          { la: "nox, noctis", note: "f.", en: "night" },
          { la: "occāsiō, occāsiōnis", note: "f.", en: "occasion, opportunity" },
          { la: "opus, operis", note: "n.", en: "a work, task; deed, accomplishment" },
          { la: "pater, patris", note: "m.", en: "father" },
          { la: "pāx, pācis", note: "f.", en: "peace" },
          { la: "rēx, rēgis", note: "m.", en: "king" },
          { la: "sacerdōs, sacerdōtis", note: "m.", en: "priest" },
          { la: "soror, sorōris", note: "f.", en: "sister" },
          { la: "tempus, temporis", note: "n.", en: "time; occasion, opportunity" },
          { la: "urbs, urbis", note: "f.", en: "city" },
          { la: "vēritās, vēritātis", note: "f.", en: "truth" },
          { la: "vesper, vesperis (or vesperī)", note: "m.", en: "evening, evening star" },
          { la: "vōx, vōcis", note: "f.", en: "voice, word" }
        ] },
        { title: "Older nouns (fourth declension)", items: [
          { la: "domus, domūs (domī)", note: "f.", en: "home, house" },
          { la: "frūctus, frūctūs", note: "m.", en: "fruit" },
          { la: "manus, manūs", note: "f.", en: "hand; handwriting; band" },
          { la: "versus, versūs", note: "m.", en: "line of verse" }
        ] },
        { title: "Older nouns (fifth declension)", items: [
          { la: "rēs, reī", note: "f.", en: "thing, matter, property, business, affair" },
          { la: "spēs, speī", note: "f.", en: "hope" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "ācer, ācris, ācre", en: "sharp, keen, eager; severe, fierce" },
          { la: "antīquus, antīqua, antīquum", en: "ancient, old-time" },
          { la: "avārus, avāra, avārum", en: "greedy, avaricious" },
          { la: "bonus, bona, bonum", en: "good, kind" },
          { la: "celer, celeris, celere", en: "swift, quick, rapid" },
          { la: "certus, certa, certum", en: "definite, sure, certain, reliable" },
          { la: "difficilis, difficile", en: "hard, difficult, troublesome" },
          { la: "dignus, digna, dignum (+ abl.)", en: "worthy, worthy (of)" },
          { la: "dūrus, dūra, dūrum", en: "hard, harsh, rough, stern, unfeeling, hardy, difficult" },
          { la: "facilis, facile", en: "easy, agreeable" },
          { la: "idōneus, idōnea, idōneum", en: "suitable, fit, appropriate" },
          { la: "incertus, incerta, incertum (in-certus)", en: "uncertain, unsure, doubtful" },
          { la: "iūcundus, iūcunda, iūcundum", en: "pleasant, delightful, agreeable, pleasing" },
          { la: "līber, lībera, līberum", en: "free" },
          { la: "meus, mea, meum", en: "my" },
          { la: "multus, multa, multum", en: "much, many (<i>multa</i>: many things, much)" },
          { la: "novus, nova, novum", en: "new; strange" },
          { la: "omnis, omne", en: "every, all" },
          { la: "parvus, parva, parvum", en: "small, little" },
          { la: "pauper, (gen.) pauperis", en: "of small means, poor" },
          { la: "quot", en: "how many, as many as" },
          { la: "sapiēns, (gen.) sapientis", en: "(as adj.) wise, judicious; (as noun) a wise man/woman, philosopher" },
          { la: "ūtilis, ūtile", en: "useful, advantageous" },
          { la: "vērus, vēra, vērum", en: "true, real, proper" },
          { la: "vīvus, vīva, vīvum", en: "alive, living" }
        ] },
        { title: "Older pronouns", items: [
          { la: "ego, meī", en: "I (<i>mē</i>, me; more than one: <i>nōs</i>, we)" },
          { la: "hic, haec, hoc", en: "this; the latter; he, she, it, they" },
          { la: "is, ea, id", en: "this, that; he, she, it (“his, her, its”: <i>eius</i>; “their”: <i>eōrum</i>, <i>eārum</i>)" },
          { la: "quī, quae, quod", en: "who, which, what, that" },
          { la: "quis, quid", en: "(after sī, nisi, nē, num) anyone, anything; someone, something" },
          { la: "tū, tuī", en: "you (more than one: <i>vōs</i>)" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "(re)maneō, (re)manēre, (re)mānsī, (re)mānsum", en: "to remain, to stay, to abide, to continue" },
          { la: "agō, agere, ēgī, āctum", en: "to drive, to lead, to do, to act; to pass, to spend (life or time)" },
          { la: "amō, amāre, amāvī, amātum", en: "to love, to like" },
          { la: "audiō, audīre, audīvī, audītum", en: "to hear, to listen to" },
          { la: "bibō, bibere, bibī", en: "to drink" },
          { la: "capiō, capere, cēpī, captum", en: "to take, to capture, to seize, to get" },
          { la: "cēnō, cēnāre, cēnāvī, cēnātum", en: "to dine" },
          { la: "cōgitō, cōgitāre, cōgitāvī, cōgitātum", en: "to think, to ponder, to consider, to plan" },
          { la: "crēdō, crēdere, crēdidī, crēditum", en: "to believe, to trust (+acc. or dat.)" },
          { la: "cupiō, cupere, cupīvī, cupītum", en: "to desire, to wish, to long for" },
          { la: "currō, currere, cucurrī, cursum", en: "to run, to rush, to move quickly" },
          { la: "dīcō, dīcere, dīxī, dictum", en: "to say, to tell, to speak; to name, to call" },
          { la: "discēdō, discēdere, discessī, discessum", en: "to go away, to depart" },
          { la: "discō, discere, didicī", en: "to learn (only three principal parts)" },
          { la: "dō, dare, dedī, datum", en: "to give, to offer" },
          { la: "doceō, docēre, docuī, doctum", en: "to teach" },
          { la: "dormiō, dormīre, dormīvī, dormītum", en: "to sleep" },
          { la: "eō, īre, iī, itum", en: "to go" },
          { la: "errō, errāre, errāvī, errātum", en: "to wander; to err, to go astray, to make a mistake" },
          { la: "exeō, exīre, exiī, exitum", en: "to go out, to exit" },
          { la: "faciō, facere, fēcī, factum", en: "to make, to do, to accomplish" },
          { la: "ferō, ferre, tulī, lātum", en: "to bear, to carry, to bring; to suffer, to endure, to tolerate; to say, to report" },
          { la: "fīō, fierī, factus sum", en: "to occur, to happen; to become; to be made, to be done" },
          { la: "habeō, habēre, habuī, habitum", en: "to have, to hold, to possess; to consider, to regard" },
          { la: "hortor, hortārī, hortātus sum", en: "to encourage, to urge" },
          { la: "iaceō, iacēre, iacuī", en: "to lie; to lie prostrate; to lie dead" },
          { la: "inveniō, invenīre, invēnī, inventum", en: "to come upon, to find, to discover" },
          { la: "iuvō, iuvāre, iūvī, iūtum", en: "to help, to aid; to please" },
          { la: "labōrō, labōrāre, labōrāvī, labōrātum", en: "to labor, to work; to be in distress" },
          { la: "laudō, laudāre, laudāvī, laudātum", en: "to praise" },
          { la: "legō, legere, lēgī, lēctum", en: "to pick out, to choose, to read" },
          { la: "līberō, līberāre, līberāvī, līberātum", en: "to free, to liberate" },
          { la: "licet tibi abīre", en: "you (sg.) may leave" },
          { la: "loquor, loquī, locūtus sum", en: "to say, to speak, to tell" },
          { la: "mīror, mīrārī, mīrātus sum", en: "to marvel at, to admire, to wonder" },
          { la: "mittō, mittere, mīsī, missum", en: "to send, to let go" },
          { la: "moneō, monēre, monuī, monitum", en: "to remind, to advise, to warn" },
          { la: "mūtō, mūtāre, mūtāvī, mūtātum", en: "to change, to alter, to exchange" },
          { la: "nārrō, nārrāre, nārrāvī, nārrātum", en: "to tell, to report, to narrate" },
          { la: "nāvigō, nāvigāre, nāvigāvī, nāvigātum", en: "to sail, to navigate" },
          { la: "ōrō, ōrāre, ōrāvī, ōrātum", en: "to speak, to plead; to beg, to beseech, to entreat, to pray" },
          { la: "parō, parāre, parāvī, parātum", en: "to prepare, to provide; to get, to obtain" },
          { la: "peregrīnor, peregrīnārī, peregrīnātus sum", en: "to travel abroad, to wander" },
          { la: "petō, petere, petīvī, petītum", en: "to seek, to aim at, to beg, to beseech, to ask" },
          { la: "possum, posse, potuī", en: "to be able, can, could, to have power" },
          { la: "pugnō, pugnāre, pugnāvī, pugnātum", en: "to fight" },
          { la: "quaerō, quaerere, quaesīvī, quaesītum", en: "to seek, to strive for, to look for; to ask, to inquire, to inquire into" },
          { la: "recitō, recitāre, recitāvī, recitātum", en: "to read aloud, to recite" },
          { la: "recreō, recreāre, recreāvī, recreātum", en: "to restore, to revive; to refresh, to cheer" },
          { la: "redeō, redīre, rediī, reditum", en: "to go back, to return" },
          { la: "regō, regere, rēxī, rēctum", en: "to rule, to guide, to direct" },
          { la: "relinquō, relinquere, relīquī, relictum", en: "to leave behind, to leave, to abandon, to desert" },
          { la: "respondeō, respondēre, respondī, respōnsum", en: "to answer" },
          { la: "rīdeō, rīdēre, rīsī, rīsum", en: "to laugh, to laugh at" },
          { la: "rogō, rogāre, rogāvī, rogātum", en: "to ask" },
          { la: "sciō, scīre, scīvī, scītum", en: "to know" },
          { la: "scrībō, scrībere, scrīpsī, scrīptum", en: "to write, to compose" },
          { la: "sedeō, sedēre, sēdī, sessum", en: "to sit" },
          { la: "sequor, sequī, secūtus sum", en: "to follow" },
          { la: "servō, servāre, servāvī, servātum", en: "to preserve, to save, to keep, to guard" },
          { la: "spectō, spectāre, spectāvī, spectātum", en: "to look at, to see" },
          { la: "stō, stāre, stetī, statum", en: "to stand, to stand still; to stand firm (first conjugation, but the third part is <i>stetī</i>)" },
          { la: "studeō, studēre, studuī (+ dat.)", en: "to direct one’s zeal to, to be eager for, to study" },
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist" },
          { la: "surgō, surgere, surrēxī, surrēctum", en: "to get up, to arise" },
          { la: "valeō, valēre, valuī, valitūrum", en: "to be strong, to have power; to be well" },
          { la: "vēndō, vēndere, vēndidī, vēnditum", en: "to sell" },
          { la: "veniō, venīre, vēnī, ventum", en: "to come, to arrive" },
          { la: "vertō, vertere, vertī, versum", en: "to turn; to change" },
          { la: "videō, vidēre, vīdī, vīsum", en: "to see; to observe, to understand" },
          { la: "vīvō, vīvere, vīxī, vīctum", en: "to live" },
          { la: "vocō, vocāre, vocāvī, vocātum", en: "to call, to summon" },
          { la: "volō, velle, voluī", en: "to wish, to want, to be willing, to will" }
        ] },
        { title: "Older little words", items: [
          { la: "ā / ab (+abl.)", en: "from, away from; by (<i>ab</i> before a vowel or h)" },
          { la: "ad", note: "preposition (takes the accusative)", en: "to, up to, near to" },
          { la: "bene", en: "well, satisfactorily, quite" },
          { la: "cōtīdiē", en: "daily, every day" },
          { la: "cum", en: "(conj.+ subj.) when, since, although; (conj.+ indic.) when" },
          { la: "dē", note: "preposition (takes the ablative)", en: "down from, from; about, concerning" },
          { la: "dum", en: "while, as long as, at the same time that; (+ subjunctive) until" },
          { la: "et", en: "and; even" },
          { la: "ex (or) ē", note: "preposition (takes the ablative)", en: "out of, from, from within; by reason of, on account of" },
          { la: "fortasse", en: "perhaps" },
          { la: "fruor, fruī, frūctus sum (+ abl.)", en: "to enjoy, to have the benefit of" },
          { la: "hīc", en: "here" },
          { la: "iam", en: "now, already, soon" },
          { la: "in", note: "preposition (+ abl.)", en: "in, on" },
          { la: "in", note: "preposition (+ acc.)", en: "into, toward; against" },
          { la: "libenter", en: "willingly, with pleasure, gladly" },
          { la: "nōn", en: "not" },
          { la: "nunc", en: "now, at present" },
          { la: "per (+acc.)", en: "through; (with a reflexive pronoun) by: <i>per sē</i>, by himself (it takes the accusative)" },
          { la: "quam", en: "(conj. after comparatives) than; (adv. before superlatives) as… as possible" },
          { la: "quandō", en: "when" },
          { la: "quārē", en: "because of which thing; therefore, wherefore, why" },
          { la: "quoniam", en: "since, inasmuch as" },
          { la: "semper", en: "always" },
          { la: "sī", en: "if" },
          { la: "sine", note: "preposition (takes the ablative)", en: "without" },
          { la: "trāns (+acc.)", en: "across" },
          { la: "ut (+ subj.)", en: "in order that, so that, that, in order to, so as to, to" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
