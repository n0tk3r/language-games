/*
 * Case Detective: chapter 40 of Wheelock's Latin (7th edition), the thirteenth and last chapter of 9th grade (Latin III).  (2.43)
 * Direct questions with -ne, nōnne and num; clauses of fearing; the genitive and the ablative of description.
 *
 * Thirteen case files, fourteen questions each:
 *     c40-ask        1  vidēsne: a plain yes-or-no question; -ne goes on the first word, the one asked about
 *     c40-yes        2  nōnne vidēs: a question that expects “yes”
 *     c40-no         3  num vidēs: a question that expects “no”; num “whether” in an indirect question
 *     c40-sort       4  the three beside each other, and beside quis, ubi, cūr, quot
 *     c40-fear       5  timeō nē veniant: afraid that
 *     c40-not        6  timeō ut veniant: afraid that … not
 *     c40-past       7  timuī nē venīrent; timeō nē vēnerint: the four tenses
 *     c40-four       8  four clauses with nē and ut: a purpose, a jussive noun clause, a result, a fear
 *     c40-gen        9  fēmina magnae sapientiae: the genitive of description
 *     c40-abl       10  puer parvō nāsō: the ablative of description
 *     c40-acts      11  the six new verbs
 *     c40-words     12  the new nouns, iūstus, tot … quot, totidem, totiēns, praeter, omnīnō, postrēmum, quīn
 *     c40-final     13  everything together
 *
 * By the book: -ne on the first word asks and leaves the answer open; nōnne expects the answer “yes” (“you see, don't you?”),
 * num the answer “no” (“you don't see, do you?”); in an indirect question num is “whether”. After a verb of fearing (timeō,
 * metuō, vereor) stands a subjunctive with nē “that” or ut “that … not”, the reverse of a purpose; the tense follows the
 * sequence of tenses. A noun in the genitive or the ablative, with an adjective beside it, tells what kind of person or
 * thing something is; the ablative is usual for the body and the looks, the genitive for measure and number.
 *
 * Never here: an infinitive after a verb of fearing as a wrong card where the person is the same (timeō venīre is Latin);
 * nē nōn as a wrong card for ut; the ablative as a wrong card for the genitive of description, and the reverse, where the
 * adjective does not decide (both are Latin); for, fārī in a form that Romans did not use (for, fer).
 *
 * The cards: the kind of question (ASKK); what nē and what ut means (NEMK, UTMK); the clause (CLA4); what the genitive and
 * what the ablative tells (GENK, ABLK).
 * Tags: “tells what kind” on the noun of a description, “subjunctive” in a clause of fearing, and those of the older chapters.
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* lemma (the headword of the vocabulary file) -> a short meaning; it never gives the job away. The older words
     say what the units of chapters 9 to 27 say. */
  var LEX = {
    "aes": "bronze", "dominus": "master, lord", "domina": "mistress, lady", "lacrima": "tear", "mēta": "turning point, goal",
    "monumentum": "monument", "nāsus": "nose", "saxum": "rock, stone", "vultus": "face, looks", "iūstus": "just, right",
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
  /* (2.43) direct questions. A word with -ne keeps its own job and lemma, and its gloss asks */
  function NEV(form, lemma, gloss) { return v(form, lemma, gloss); }
  function NONNE(form) { return x(form || "Nōnne", "nōnne", "surely? (hoping for a yes)"); }
  function NUM(form) { return x(form || "Num", "num", "surely not? (expecting a no)"); }
  /** num in an indirect question */
  function NUMW(form) { return x(form || "num", "num", "whether"); }
  /** the word that opens the question, highlighted in a question on its kind: its gloss tells no kind */
  function OPENQ(form, lemma) { return T(x(form, lemma, "a word that opens a question")); }
  var ASKK = {
    plain: { label: "A plain question", sub: "yes or no: who knows?" },
    yes: { label: "It expects a “yes”", sub: "… , don’t you?" },
    no: { label: "It expects a “no”", sub: "… , do you?" },
    fact: { label: "It asks for a fact", sub: "who, where, why, how many" }
  };
  function asks() { return pick(ASKK, ["plain", "yes", "no", "fact"]); }
  /* (2.43) clauses of fearing */
  function NEF(form) { return x(form || "nē", "nē", "that"); }
  function UTF(form) { return x(form || "ut", "ut", "that … not"); }
  /** the highlighted nē and ut of a question on their meaning: the gloss names every meaning */
  function NEQF(form) { return x(form || "nē", "nē", "that; not; so that … not; not to"); }
  function UTQF(form) { return x(form || "ut", "ut", "so that, to; that; that … not; as, when"); }
  var NEMK = {
    nfear: { label: "“that”", sub: "after a word of fearing" },
    npurp: { label: "“so that … not”", sub: "after a deed with an aim" },
    njnc: { label: "“not to”", sub: "after asking or telling" },
    neven: { label: "“not … even”", sub: "with quidem" }
  };
  function nes() { return pick(NEMK, ["nfear", "npurp", "njnc", "neven"]); }
  var UTMK = {
    ufear: { label: "“that … not”", sub: "after a word of fearing" },
    upurp: { label: "“to, so that”", sub: "after a deed with an aim" },
    ures: { label: "“that”", sub: "after “so”" },
    uas: { label: "“as, when”", sub: "no subjunctive" }
  };
  function utms() { return pick(UTMK, ["ufear", "upurp", "ures", "uas"]); }
  var CLA4 = {
    fear: { label: "Clause of fearing", sub: "is afraid that …" },
    purp: { label: "Purpose clause", sub: "does it to, so that" },
    jnc: { label: "Jussive noun clause", sub: "asks, tells, begs … to" },
    res: { label: "Result clause", sub: "so … that" }
  };
  function clauses4() { return pick(CLA4, ["fear", "purp", "jnc", "res"]); }
  /* (2.43) the genitive and the ablative of description: the tag stands on the noun, its adjective describes it */
  function DSC(word) { word.tag = "tells what kind"; return word; }
  var GENK = {
    gkind: { label: "What kind it is", sub: "of great wisdom, of two days" },
    gwhose: { label: "Whose it is", sub: "the king’s" },
    gpart: { label: "Part of what", sub: "many of the men" },
    gdeed: { label: "What someone loves or fears", sub: "love of glory" }
  };
  function gens() { return pick(GENK, ["gkind", "gwhose", "gpart", "gdeed"]); }
  var ABLK = {
    akind: { label: "What kind it is", sub: "with a small nose" },
    atool: { label: "With what", sub: "a tool, a means" },
    ahow: { label: "How it is done", sub: "with great care" },
    athan: { label: "Than what", sub: "larger than …" }
  };
  function abls() { return pick(ABLK, ["akind", "atool", "ahow", "athan"]); }
  /* (2.43) the little words of chapter 40 */
  function TOT(form, gloss) { return x(form || "tot", "tot", gloss || "so many"); }
  function QUOTT(form) { return x(form || "quot", "quot", "as, how many"); }
  function TOTIDEM(form) { return x(form || "totidem", "totidem", "the same number of"); }
  function TOTIENS(form) { return x(form || "totiēns", "totiēns", "so often"); }
  function PRAETER(form, gloss) { return x(form || "praeter", "praeter", gloss || "except, besides"); }
  function OMNINO(form, gloss) { return x(form || "omnīnō", "omnīnō", gloss || "wholly, entirely"); }
  function POSTREMUM(form) { return x(form || "postrēmum", "postrēmum", "finally"); }
  function QUIN(form) { return x(form || "Quīn", "quīn", "in fact, indeed"); }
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

  /* (2.43) chapter 40's prompts */
  var ASK_PROMPT = "What kind of question is this?";
  var NE_PROMPT = "What does <i>nē</i> mean in this sentence?";
  var TELL_PROMPT = "What does the highlighted word tell?";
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
      id: "c40-ask", n: 1, title: "Vidēsne? A Plain Question", notebook: "c40-questions",
      blurb: "A little tail, -ne, turns a line into a question.",
      briefing: [
        { mood: "wave", say: "This is the last chapter of the book. It begins with questions, and a detective can never have too many of them." },
        { mood: "think", say: "<i>Vidēs</i> is “you (sg.) see”. Hang <b>-ne</b> on it, and it asks: <i>vidēsne</i>, “do you (sg.) see?” The answer may be yes or no." },
        { mood: "think", say: "The tail goes on the first word, and the first word is what you ask about. <i>Tūne vīdistī?</i> means “is it you (sg.) who saw?”" },
        { mood: "search", say: "English needs “do”, “does”, “did” or “is” to ask. Latin has no word for that. Look for the tail." },
        { mood: "think", say: "And a Roman often answers with the verb: <i>Vidēsne?</i> <i>Videō.</i> “Do you (sg.) see?” “Yes, I do.”" }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "vidēs: you (sg.) see" },
          { k: "verb", text: "vidēsne: do you (sg.) see?" },
          { k: "nom", text: "tūne vīdistī: is it you (sg.) who saw?" },
          { k: "verb", text: "videō: yes, I do" }
        ]
      },
      questions: [
        { id: "c40-ask-1", type: "sentence", shuffle: true, prompt: ASK_PROMPT,
          words: [T(NEV("Audīsne", "audiō", "hear")), n("vōcem", "acc", "vōx"), P(pr("meam", "acc", "meus", "my", { tag: "describes vōcem" }), "?")],
          translation: "<b>Do you (sg.) hear</b> my voice?",
          options: asks(), answer: "plain",
          whyNot: {
            yes: "That is <i>nōnne</i>: “you (sg.) hear it, don’t you?”",
            no: "That is <i>num</i>: “you (sg.) don’t hear it, do you?”",
            fact: "No word like <i>quis</i> or <i>ubi</i> opens it."
          },
          clues: [
            { say: "The answer is a yes or a no.", eliminates: "fact" },
            { say: "Whoever asks does not know the answer yet.", eliminates: "yes" }
          ],
          why: "<i>Audīs</i> with the tail <b>-ne</b> asks plainly: do you (sg.) hear it or not? The answer is open." },
        { id: "c40-ask-2", type: "choice", shuffle: true, gap: true, prompt: "“<u>Do you (sg.) love</u> your country?”" + GAP_PROMPT,
          words: [T(NEV("Amāsne", "amō", "do you (sg.) love?")), n("patriam", "acc", "patria"), P(pr("tuam", "acc", "tuus", "your (sg.)", { tag: "describes patriam" }), "?")],
          translation: "<b>Do you (sg.) love</b> your country?",
          options: forms(["Amāsne", "Amātisne", "Amatne", "Amābisne"]), answer: "Amāsne",
          whyNot: {
            "Amātisne": "“Do you (pl.) love?” Here one person is asked: <i>patriam tuam</i>.",
            Amatne: "“Does he / she / it love?” The ending <b>-t</b> is not “you”.",
            "Amābisne": "“Will you (sg.) love?” The question is about now."
          },
          clues: [
            { say: "Look at the word for “your”.", eliminates: "Amātisne" },
            { say: "It is about now.", eliminates: "Amābisne" }
          ],
          why: "<i>Amās</i> is “you (sg.) love”. With the tail <b>-ne</b> it asks, and English needs its “do”." },
        { id: "c40-ask-3", type: "choice", shuffle: true, prompt: SAYS("Tūne vēnistī?"),
          options: meanings([["you", "Is it you (sg.) who came?"], ["plain", "Did someone come?"], ["why", "Why did you (sg.) come?"], ["when", "When will you (sg.) come?"]]), answer: "you",
          whyNot: {
            plain: "The verb ends in <b>-istī</b>: “you (sg.)”.",
            why: "“Why” would be <i>cūr</i>.",
            when: "“When” would be <i>quandō</i>, and <i>vēnistī</i> is past."
          },
          clues: [
            { say: "No question word opens it.", eliminates: "why" },
            { say: "Someone is spoken to.", eliminates: "plain" }
          ],
          why: "The tail hangs on <i>tū</i>, so the question is about the person: was it you, or someone else?" },
        { id: "c40-ask-4", type: "choice", shuffle: true, gap: true, prompt: "“Is it <u>the king</u> who is coming?”" + GAP_PROMPT,
          words: [T(n("Rēxne", "nom", "rēx", { g: "the king?" })), P(v("venit", "veniō", "is coming"), "?")],
          translation: "Is it <b>the king</b> who is coming?",
          options: forms(["Rēxne", "Rēgemne", "Rēgisne", "Rēgēsne"]), answer: "Rēxne",
          whyNot: {
            "Rēgemne": "<i>Rēgem</i> is an object. Here the king himself is coming.",
            "Rēgisne": "“Of the king” would tell whose, and nothing is owned here.",
            "Rēgēsne": "“The kings” would need <i>veniunt</i>."
          },
          clues: [
            { say: "Is it one man or more?", eliminates: "Rēgēsne" },
            { say: "Who is coming? You need the subject.", eliminates: "Rēgemne" }
          ],
          why: "<i>Rēx</i> stands first and has the tail, so the question is about him: is it the king, or someone else?" },
        { id: "c40-ask-5", type: "choice", shuffle: true, prompt: "<i>Soror tua labōrat.</i> Which line asks whether she works?",
          options: forms(["Labōratne soror tua?", "Soror tua nōn labōrat.", "Soror tua nunc labōrat.", "Cūr soror tua labōrat?"]), answer: "Labōratne soror tua?",
          whyNot: {
            "Soror tua nōn labōrat.": "That says that she does not work. It asks nothing.",
            "Soror tua nunc labōrat.": "“Your (sg.) sister is working now.” That tells the time and asks nothing.",
            "Cūr soror tua labōrat?": "That asks for her reason. That she works is already sure."
          },
          clues: [
            { say: "A “not” does not make a question.", eliminates: "Soror tua nōn labōrat." },
            { say: "You do not want to know why.", eliminates: "Cūr soror tua labōrat?" }
          ],
          why: "Put the verb in front and hang <b>-ne</b> on it: <i>labōratne</i>. Now the line asks, “does your (sg.) sister work?”" },
        { id: "c40-ask-6", type: "sentence", shuffle: true, prompt: WORDEN_PROMPT,
          words: [T(pr("Bonusne", "nom", "bonus", "good")), v("est", "sum", "is"), P(n("magister", "nom", "magister"), "?")],
          translation: "Is the teacher <b>good</b>?",
          options: meanings([["isgood", "“is … good?”"], ["isbetter", "“is … better?”"], ["well", "“well”"], ["whygood", "“why is … good?”"]]), answer: "isgood",
          whyNot: {
            isbetter: "“Better” is <i>melior</i>.",
            well: "“Well” is <i>bene</i>. This word is <i>bonus</i> with a tail.",
            whygood: "“Why” is a word of its own, <i>cūr</i>."
          },
          clues: [
            { say: "No reason is asked for.", eliminates: "whygood" },
            { say: "The word goes with the teacher.", eliminates: "well" }
          ],
          why: "<i>Bonus</i> stands first and has the tail, so the question is about that word: is he good, or is he not?" },
        { id: "c40-ask-7", type: "choice", shuffle: true, gap: true, prompt: "“<u>Did you (pl.) write</u> the book?”" + GAP_PROMPT,
          words: [T(NEV("Scrīpsistisne", "scrībō", "did you (pl.) write?")), P(n("librum", "acc", "liber"), "?")],
          translation: "<b>Did you (pl.) write</b> the book?",
          options: forms(["Scrīpsistisne", "Scrībitisne", "Scrīpsistīne", "Scrīpsēruntne"]), answer: "Scrīpsistisne",
          whyNot: {
            "Scrībitisne": "“Do you (pl.) write?” But “did” asks about the past.",
            "Scrīpsistīne": "“Did you (sg.) write?” That asks one person.",
            "Scrīpsēruntne": "“Did they write?” The ending <b>-ērunt</b> is not “you”."
          },
          clues: [
            { say: "The book is already written.", eliminates: "Scrībitisne" },
            { say: "More than one person is asked.", eliminates: "Scrīpsistīne" }
          ],
          why: "<i>Scrīpsistis</i> is “you (pl.) wrote”. The tail turns it into “did you (pl.) write?” Latin has no word for “did”." },
        { id: "c40-ask-8", type: "choice", shuffle: true, prompt: "Which word has the tail <b>-ne</b> that asks?",
          options: forms(["tūne", "bene", "sine", "nē"]), answer: "tūne",
          whyNot: {
            bene: "That is the word “well”. Its <b>-ne</b> belongs to it.",
            sine: "That is the word “without”. Its <b>i</b> is short, so it is not <i>sī</i> with a tail.",
            "nē": "With its long <b>ē</b> it is a word of its own: “not”, “so that … not”."
          },
          clues: [
            { say: "One of them means “well”.", eliminates: "bene" },
            { say: "A tail cannot stand alone.", eliminates: "nē" }
          ],
          why: "Take the tail away, and a whole word must be left: <i>tū</i>, “you (sg.)”. So <i>tūne</i> asks: “is it you (sg.)?”" },
        { id: "c40-ask-9", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [T(n("Nāsumne", "acc", "nāsus")), P(v("tangis", "tangō", "you (sg.) are touching"), "?")],
          translation: "Is it <b>your nose</b> you (sg.) are touching?",
          options: cases(["acc", "nom", "gen", "dat"]), answer: "acc",
          whyNot: {
            nom: "<i>Nāsus</i> would be the subject. Then the nose would do the touching.",
            gen: "“Of the nose” is <i>nāsī</i>.",
            dat: "“To the nose” is <i>nāsō</i>."
          },
          clues: [
            { say: "The nose does not do it.", eliminates: "nom" },
            { say: "Take the tail away and look at the ending.", eliminates: "gen" }
          ],
          why: "The tail changes nothing in the word: <i>nāsum</i> is still the object of <i>tangis</i>. It only tells what is asked about." },
        { id: "c40-ask-10", type: "choice", shuffle: true, gap: true, prompt: "“<u>Was</u> the city large?”" + GAP_PROMPT,
          words: [T(NEV("Eratne", "sum", "was?")), n("urbs", "nom", "urbs"), P(pr("magna", "nom", "magnus", "large"), "?")],
          translation: "<b>Was</b> the city large?",
          options: forms(["Eratne", "Estne", "Erantne", "Eritne"]), answer: "Eratne",
          whyNot: {
            Estne: "“Is the city large?” But “was” is past.",
            Erantne: "“Were they?” There is only one city.",
            Eritne: "“Will the city be large?” That is the future."
          },
          clues: [
            { say: "It is about one city.", eliminates: "Erantne" },
            { say: "It is not about later.", eliminates: "Eritne" }
          ],
          why: "<i>Erat</i> is “was”. In English “was” moves to the front, in Latin <i>erat</i> does too, and it takes the tail." },
        { id: "c40-ask-11", type: "choice", shuffle: true, prompt: "<i>Vidēsne rēgem?</i> How do you say yes?",
          options: forms(["Videō", "Vidēs", "Nōn videō", "Vidē"]), answer: "Videō",
          whyNot: {
            "Vidēs": "“You (sg.) see”: but now you speak of yourself.",
            "Nōn videō": "“I do not see”: that is a no.",
            "Vidē": "“See!” is an order."
          },
          clues: [
            { say: "You do see him.", eliminates: "Nōn videō" },
            { say: "You speak of yourself.", eliminates: "Vidēs" }
          ],
          why: "Say the verb again, in your own person: <i>vidēsne</i>, “do you (sg.) see?”, <i>videō</i>, “I do”." },
        { id: "c40-ask-12", type: "sentence", shuffle: true, prompt: ASK_PROMPT,
          words: [T(pr("Quis", "nom", "quis", "a word that opens a question")), n("saxum", "acc", "saxum"), P(v("mōvit", "moveō", "moved"), "?")],
          translation: "<b>Who</b> moved the rock?",
          options: asks(), answer: "fact",
          whyNot: {
            plain: "A plain question has the tail <b>-ne</b>, and no word here has it.",
            yes: "“Someone moved it, didn’t they?” would open with <i>nōnne</i>.",
            no: "“No one moved it, did they?” would open with <i>num</i>."
          },
          clues: [
            { say: "You cannot answer it with “yes”.", eliminates: "plain" },
            { say: "That the rock was moved is sure.", eliminates: "no" }
          ],
          why: "<i>Quis</i> wants a name for its answer. Who, where, why, how many: such a question asks for a fact." },
        { id: "c40-ask-13", type: "choice", shuffle: true, gap: true, prompt: "“<u>Will you (pl.) help</u> the lady?”" + GAP_PROMPT,
          words: [T(NEV("Iuvābitisne", "iuvō", "will you (pl.) help?")), P(n("dominam", "acc", "domina"), "?")],
          translation: "<b>Will you (pl.) help</b> the lady?",
          options: forms(["Iuvābitisne", "Iuvātisne", "Iuvābisne", "Iuvābuntne"]), answer: "Iuvābitisne",
          whyNot: {
            "Iuvātisne": "“Do you (pl.) help?” But “will” asks about the future.",
            "Iuvābisne": "“Will you (sg.) help?” That asks one person.",
            "Iuvābuntne": "“Will they help?” The ending <b>-nt</b> is not “you”."
          },
          clues: [
            { say: "The help is still to come.", eliminates: "Iuvātisne" },
            { say: "You speak to two people or more.", eliminates: "Iuvābisne" }
          ],
          why: "<i>Iuvābitis</i> is “you (pl.) will help”. With the tail it asks. Any person and any tense can take it." },
        { id: "c40-ask-14", type: "sentence", shuffle: true, prompt: WORDEN_PROMPT,
          words: [T(n("Monumentumne", "acc", "monumentum")), P(v("vident", "videō", "they see"), "?")],
          translation: "Is it <b>the monument</b> that they see?",
          options: meanings([["isit", "“is it the monument …?”"], ["doesit", "“does the monument …?”"], ["whymon", "“why … the monument?”"], ["many", "“the monuments”"]]), answer: "isit",
          whyNot: {
            doesit: "<i>Vident</i> is “they see”. The monument is seen, and sees nothing.",
            whymon: "There is no <i>cūr</i> in the line.",
            many: "The plural is <i>monumenta</i>."
          },
          clues: [
            { say: "Who sees? Look at the verb.", eliminates: "doesit" },
            { say: "Look at the letters before the tail.", eliminates: "many" }
          ],
          why: "It stands first and has the tail: is it the monument they see, or something else? Latin puts in front what is asked." }
      ]
    },
    /* 2 ------------------------------------------------------------------ */
    {
      id: "c40-yes", n: 2, title: "Nōnne: It Hopes for a Yes", notebook: "c40-questions",
      blurb: "English ends with “don’t you?” Latin begins with nōnne.",
      briefing: [
        { mood: "wave", say: "“You see my book, don’t you?” Whoever asks like that hopes for a yes. Latin has one word for it: <i>nōnne</i>." },
        { mood: "think", say: "<i>Nōn</i> is “not”, and <b>-ne</b> is the tail that asks. Together they are <i>nōnne</i>: “is it not so?” It opens the line." },
        { mood: "think", say: "<i>Vidēsne</i> leaves the answer open: “do you (sg.) see?” <i>Nōnne vidēs</i> is nearly sure: “you (sg.) see, don’t you?”" },
        { mood: "search", say: "English changes its last words each time: “don’t you?”, “isn’t it?”, “didn’t they?” Latin has <i>nōnne</i> for all of them." },
        { mood: "think", say: "And <i>nōn</i> alone asks nothing: <i>nōn vidēs</i>, “you (sg.) do not see”. Look for the <b>-ne</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "vidēsne: do you (sg.) see?" },
          { k: "verb", text: "nōnne vidēs: you (sg.) see, don’t you?" },
          { k: "verb", text: "nōn vidēs: you (sg.) do not see" },
          { k: "verb", text: "nōnne vēnērunt: they came, didn’t they?" },
          { k: "verb", text: "nōnne pulchra est: … is beautiful, isn’t it?" }
        ]
      },
      questions: [
        { id: "c40-yes-1", type: "sentence", shuffle: true, prompt: ASK_PROMPT,
          words: [OPENQ("Nōnne", "nōnne"), n("soror", "nom", "soror"), pr("tua", "nom", "tuus", "your (sg.)", { tag: "describes soror" }), P(v("scrībit", "scrībō", "is writing"), "?")],
          translation: "Your (sg.) sister is writing, <b>isn’t she</b>?",
          options: asks(), answer: "yes",
          whyNot: {
            plain: "A plain question has only the tail: <i>scrībitne</i>.",
            no: "That opens with <i>num</i>: “she isn’t writing, is she?”",
            fact: "No <i>quis</i>, <i>ubi</i> or <i>cūr</i> opens it."
          },
          clues: [
            { say: "It asks for no name and no place.", eliminates: "fact" },
            { say: "Whoever asks can see her at work.", eliminates: "no" }
          ],
          why: "<i>Nōnne</i> is <i>nōn</i> with <b>-ne</b>: “is it not so?” Whoever asks like that is nearly sure and hopes for a yes." },
        { id: "c40-yes-2", type: "choice", shuffle: true, gap: true, prompt: "“You (sg.) hear me, <u>don’t you</u>?”" + WORD_PROMPT,
          words: [T(NONNE()), pr("mē", "acc", "ego", "me"), P(v("audīs", "audiō", "you (sg.) hear"), "?")],
          translation: "You (sg.) hear me, <b>don’t you</b>?",
          options: forms(["Nōnne", "Num", "Nōn", "Cūr"]), answer: "Nōnne",
          whyNot: {
            Num: "“You (sg.) don’t hear me, do you?” That expects a no.",
            "Nōn": "“You (sg.) do not hear me.” That is no question.",
            "Cūr": "“Why do you (sg.) hear me?” That asks for a reason."
          },
          clues: [
            { say: "The line has to ask.", eliminates: "Nōn" },
            { say: "The asker believes that you hear.", eliminates: "Num" }
          ],
          why: "What English says at the end with “don’t you?”, Latin says at the front with <i>nōnne</i>." },
        { id: "c40-yes-3", type: "choice", shuffle: true, gap: true, prompt: "“<u>They came</u> yesterday, didn’t they?”" + GAP_PROMPT,
          words: [NONNE(), x("heri", "heri", "yesterday"), P(T(v("vēnērunt", "veniō", "they came")), "?")],
          translation: "<b>They came</b> yesterday, didn’t they?",
          options: forms(["vēnērunt", "veniunt", "venient", "vēnistis"]), answer: "vēnērunt",
          whyNot: {
            veniunt: "“They are coming”: then English ends with “aren’t they?”",
            venient: "“They will come”: then English ends with “won’t they?”",
            "vēnistis": "“You (pl.) came”: the ending <b>-istis</b> is “you”."
          },
          clues: [
            { say: "They are already here.", eliminates: "veniunt" },
            { say: "It is about others, not about you.", eliminates: "vēnistis" }
          ],
          why: "<i>Nōnne</i> never changes. The person and the time are in the verb: <i>vēnērunt</i>, “they came”." },
        { id: "c40-yes-4", type: "choice", shuffle: true, prompt: SAYS("Nōnne rēx fortis est?"),
          options: meanings([["hope", "The king is brave, isn’t he?"], ["doubt", "The king is not brave, is he?"], ["say", "The king is not brave."], ["open", "Is the king brave?"]]), answer: "hope",
          whyNot: {
            doubt: "That is <i>num</i>. It expects a no.",
            say: "That is <i>nōn</i> alone, with no question.",
            open: "That is the tail alone: <i>fortisne est rēx</i>."
          },
          clues: [
            { say: "It is a question.", eliminates: "say" },
            { say: "The asker already has an answer in mind.", eliminates: "open" }
          ],
          why: "“Isn’t he?” sounds like a no, but it wants a yes: whoever asks thinks that the king is brave." },
        { id: "c40-yes-5", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [NONNE(), n("vultum", "acc", "vultus"), pr("meum", "acc", "meus", "my", { tag: "describes vultum" }), P(T(v("vidētis", "videō", "see")), "?")],
          translation: "<b>You (pl.) see</b> my face, don’t you?",
          options: meanings([["hope", "“you (pl.) see, don’t you?”"], ["open", "“do you (pl.) see?”"], ["doubt", "“you (pl.) don’t see, do you?”"], ["one", "“you (sg.) see, don’t you?”"]]), answer: "hope",
          whyNot: {
            open: "That leaves the answer open: <i>vidētisne</i>.",
            doubt: "That is <i>num vidētis</i>. It expects a no.",
            one: "The ending <b>-tis</b> is “you (pl.)”."
          },
          clues: [
            { say: "Look at the ending of the verb.", eliminates: "one" },
            { say: "There is more than a tail in the first word.", eliminates: "open" }
          ],
          why: "<i>Nōnne</i> asks and hopes for a yes, and <i>vidētis</i> is “you (pl.) see”. Together: “you (pl.) see, don’t you?”" },
        { id: "c40-yes-6", type: "choice", shuffle: true, gap: true, prompt: "“<u>We can</u> see the city, can’t we?”" + GAP_PROMPT,
          words: [NONNE(), n("urbem", "acc", "urbs"), inf("vidēre", "videō", "to see"), P(T(v("possumus", "possum", "we can")), "?")],
          translation: "<b>We can</b> see the city, can’t we?",
          options: forms(["possumus", "poterimus", "potuimus", "potestis"]), answer: "possumus",
          whyNot: {
            poterimus: "“We will be able”: then English ends with “won’t we?”",
            potuimus: "“We were able”: then English ends with “weren’t we?”",
            potestis: "“You (pl.) can”: then English ends with “can’t you?”"
          },
          clues: [
            { say: "It is about now, not about later.", eliminates: "poterimus" },
            { say: "The ones who ask are the ones who see.", eliminates: "potestis" }
          ],
          why: "English has “can” twice, “we can …, can’t we?” Latin says it once, <i>possumus</i>, and <i>nōnne</i> does the rest." },
        { id: "c40-yes-7", type: "choice", shuffle: true, prompt: "“It is your (sg.) book, isn’t it?” Which line says so?",
          options: forms(["Nōnne liber tuus est?", "Nōn liber tuus est.", "Num liber tuus est?", "Tuusne est liber?"]), answer: "Nōnne liber tuus est?",
          whyNot: {
            "Nōn liber tuus est.": "“It is not your (sg.) book.” That is no question.",
            "Num liber tuus est?": "“It isn’t your (sg.) book, is it?” That expects a no.",
            "Tuusne est liber?": "“Is the book yours (sg.)?” That leaves it open."
          },
          clues: [
            { say: "You need a question.", eliminates: "Nōn liber tuus est." },
            { say: "The asker already believes it.", eliminates: "Tuusne est liber?" }
          ],
          why: "“Isn’t it?” hopes for a yes, and so does <i>nōnne</i>. It comes first, and an ordinary line follows: <i>liber tuus est</i>." },
        { id: "c40-yes-8", type: "sentence", shuffle: true, prompt: ASK_PROMPT,
          words: [T(NEV("Scrīpsistīne", "scrībō", "write")), pr("hunc", "acc", "hic", "this", { tag: "describes librum" }), P(n("librum", "acc", "liber"), "?")],
          translation: "<b>Did you (sg.) write</b> this book?",
          options: asks(), answer: "plain",
          whyNot: {
            yes: "That opens with <i>nōnne</i>: “you (sg.) wrote it, didn’t you?”",
            no: "That opens with <i>num</i>: “you (sg.) didn’t write it, did you?”",
            fact: "“Who wrote it?” would ask for a fact."
          },
          clues: [
            { say: "It does not ask for a name.", eliminates: "fact" },
            { say: "There is no <i>nōn</i> in the line.", eliminates: "yes" }
          ],
          why: "Only the tail <b>-ne</b> stands here, on the verb. So the question is open: you wrote the book, or you did not." },
        { id: "c40-yes-9", type: "choice", shuffle: true, gap: true, prompt: "“The city is <u>beautiful</u>, isn’t it?”" + GAP_PROMPT,
          words: [NONNE(), n("urbs", "nom", "urbs"), T(pr("pulchra", "nom", "pulcher", "beautiful")), P(v("est", "sum", "is"), "?")],
          translation: "The city is <b>beautiful</b>, isn’t it?",
          options: forms(["pulchra", "pulcher", "pulchram", "pulchrē"]), answer: "pulchra",
          whyNot: {
            pulcher: "That is masculine, and <i>urbs</i> is feminine.",
            pulchram: "With <i>est</i> it needs the case of <i>urbs</i>, the nominative.",
            "pulchrē": "“Beautifully” tells how something is done."
          },
          clues: [
            { say: "It tells what the city is like.", eliminates: "pulchrē" },
            { say: "Is <i>urbs</i> feminine or masculine?", eliminates: "pulcher" }
          ],
          why: "<i>Nōnne</i> changes nothing in the rest of the line: <i>urbs pulchra est</i>, “the city is beautiful”." },
        { id: "c40-yes-10", type: "choice", shuffle: true, prompt: "<i>Nōnne amīcus meus es?</i> What answer does it hope for?",
          options: forms(["Sum", "Nōn sum", "Es", "Eram"]), answer: "Sum",
          whyNot: {
            "Nōn sum": "“I am not”: that is what a question with <i>num</i> expects.",
            Es: "“You (sg.) are”: but whoever answers says “I”.",
            Eram: "“I was”: the question is about now."
          },
          clues: [
            { say: "It hopes for good news.", eliminates: "Nōn sum" },
            { say: "Whoever answers says “I”.", eliminates: "Es" }
          ],
          why: "“You (sg.) are my friend, aren’t you?” The asker hopes for “yes, I am”: the verb again, <i>sum</i>." },
        { id: "c40-yes-11", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [NON("Nōn"), T(v("audīs", "audiō", "hear")), n("vōcem", "acc", "vōx"), P(n("rēgis", "gen", "rēx"), ".")],
          translation: "<b>You (sg.) do not hear</b> the king’s voice.",
          options: meanings([["say", "“you (sg.) do not hear”"], ["hope", "“you (sg.) hear, don’t you?”"], ["open", "“do you (sg.) hear?”"], ["doubt", "“you (sg.) don’t hear, do you?”"]]), answer: "say",
          whyNot: {
            hope: "That needs <i>nōnne</i>, with the tail that asks.",
            open: "That is <i>audīsne</i>, with the tail.",
            doubt: "That is <i>num audīs</i>."
          },
          clues: [
            { say: "Compare the first word with <i>nōnne</i>.", eliminates: "hope" },
            { say: "Look at the mark at the end.", eliminates: "open" }
          ],
          why: "<i>Nōn</i> is only “not”. Without <b>-ne</b> nothing asks: the line says that you (sg.) do not hear." },
        { id: "c40-yes-12", type: "choice", shuffle: true, gap: true, prompt: "“<u>You (pl.) will come</u> tomorrow, won’t you?”" + GAP_PROMPT,
          words: [NONNE(), x("crās", "crās", "tomorrow"), P(T(v("veniētis", "veniō", "you (pl.) will come")), "?")],
          translation: "<b>You (pl.) will come</b> tomorrow, won’t you?",
          options: forms(["veniētis", "venītis", "veniēs", "venient"]), answer: "veniētis",
          whyNot: {
            "venītis": "“You (pl.) are coming”: that is the present, and English has “will”.",
            "veniēs": "“You (sg.) will come”: that is said to one person.",
            venient: "“They will come”: then English ends with “won’t they?”"
          },
          clues: [
            { say: "It is about tomorrow.", eliminates: "venītis" },
            { say: "A whole group is asked.", eliminates: "veniēs" }
          ],
          why: "“Won’t you?” hopes for a yes about the future. The future is in the verb: <i>veniētis</i>." },
        { id: "c40-yes-13", type: "sentence", shuffle: true, prompt: WORDEN_PROMPT,
          words: [OPENQ("Nōnne", "nōnne"), n("sorōris", "gen", "soror"), n("lacrimās", "acc", "lacrima"), P(v("vīdistī", "videō", "you (sg.) saw"), "?")],
          translation: "You (sg.) saw my sister’s tears, <b>didn’t you</b>?",
          options: meanings([["didnt", "“…, didn’t you?”"], ["did", "“…, did you?”"], ["onlynot", "“not”"], ["reason", "“why?”"]]), answer: "didnt",
          whyNot: {
            did: "“You (sg.) didn’t see them, did you?” is <i>num</i>.",
            onlynot: "“Not” alone is <i>nōn</i>.",
            reason: "“Why?” is <i>cūr</i>."
          },
          clues: [
            { say: "It has a tail that asks.", eliminates: "onlynot" },
            { say: "It can be answered with a yes.", eliminates: "reason" }
          ],
          why: "<i>Nōnne</i> hopes for a yes. With <i>vīdistī</i>, “you (sg.) saw”, English puts “didn’t you?” at the end." },
        { id: "c40-yes-14", type: "choice", shuffle: true, prompt: "<i>Vēnitne dominus?</i> Ask it so that you hope for a yes.",
          options: forms(["Nōnne vēnit dominus?", "Num vēnit dominus?", "Nōn vēnit dominus.", "Quandō vēnit dominus?"]), answer: "Nōnne vēnit dominus?",
          whyNot: {
            "Num vēnit dominus?": "“The master didn’t come, did he?” That expects a no.",
            "Nōn vēnit dominus.": "“The master did not come.” That is no question.",
            "Quandō vēnit dominus?": "“When did the master come?” That asks for the time."
          },
          clues: [
            { say: "It must still ask.", eliminates: "Nōn vēnit dominus." },
            { say: "You do not ask for the time.", eliminates: "Quandō vēnit dominus?" }
          ],
          why: "Take the tail off the verb and put <i>nōnne</i> in front: “the master came, didn’t he?”" }
      ]
    },
    /* 3 ------------------------------------------------------------------ */
    {
      id: "c40-no", n: 3, title: "Num: It Expects a No", notebook: "c40-questions",
      blurb: "English ends with “do you?” Latin begins with num.",
      briefing: [
        { mood: "wave", say: "“You don’t have my book, do you?” Whoever asks like that expects a no. Latin has a short word for it: <i>num</i>." },
        { mood: "think", say: "<i>Num vidēs</i> is “you (sg.) don’t see, do you?” <i>Nōnne vidēs</i> is “you (sg.) see, don’t you?” One word turns it around." },
        { mood: "think", say: "English says “not” in such a question, and Latin has no <i>nōn</i>. The “not” is already in <i>num</i>." },
        { mood: "search", say: "After a verb of asking or knowing, <i>num</i> means “whether”: <i>rogō num videās</i>, “I ask whether you (sg.) see”." },
        { mood: "think", say: "There the verb is a subjunctive, as in every indirect question. In a direct question with <i>num</i> it is an indicative." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "num vidēs: you (sg.) don’t see, do you?" },
          { k: "verb", text: "nōnne vidēs: you (sg.) see, don’t you?" },
          { k: "verb", text: "vidēsne: do you (sg.) see?" },
          { k: "verb", text: "rogō num videās: … whether you (sg.) see" },
          { k: "verb", text: "nōn videō: no, I don’t" }
        ]
      },
      questions: [
        { id: "c40-no-1", type: "sentence", shuffle: true, prompt: ASK_PROMPT,
          words: [OPENQ("Num", "num"), n("rēgem", "acc", "rēx"), P(v("timēs", "timeō", "you (sg.) fear"), "?")],
          translation: "You (sg.) don’t fear the king, <b>do you</b>?",
          options: asks(), answer: "no",
          whyNot: {
            plain: "A plain question has the tail: <i>timēsne</i>.",
            yes: "That opens with <i>nōnne</i>: “you (sg.) fear him, don’t you?”",
            fact: "It does not ask who, where or why."
          },
          clues: [
            { say: "The asker thinks that you are brave.", eliminates: "yes" },
            { say: "It asks for nobody’s name.", eliminates: "fact" }
          ],
          why: "<i>Num</i> opens a question that expects a no: “surely you (sg.) don’t fear him?” The answer is <i>nōn timeō</i>." },
        { id: "c40-no-2", type: "choice", shuffle: true, gap: true, prompt: "“You (sg.) don’t have my book, <u>do you</u>?”" + WORD_PROMPT,
          words: [T(NUM()), n("librum", "acc", "liber"), pr("meum", "acc", "meus", "my", { tag: "describes librum" }), P(v("habēs", "habeō", "you (sg.) have"), "?")],
          translation: "You (sg.) don’t have my book, <b>do you</b>?",
          options: forms(["Num", "Nōnne", "Nōn", "Nunc"]), answer: "Num",
          whyNot: {
            "Nōnne": "“You (sg.) have my book, don’t you?” That hopes for a yes.",
            "Nōn": "“You (sg.) do not have my book.” That is no question.",
            Nunc: "“Now you (sg.) have my book.” That tells a time."
          },
          clues: [
            { say: "It must open a question.", eliminates: "Nōn" },
            { say: "The asker does not think that you have it.", eliminates: "Nōnne" }
          ],
          why: "“You don’t …, do you?” expects a no, and that is <i>num</i>. Latin needs no <i>nōn</i> beside it." },
        { id: "c40-no-3", type: "choice", shuffle: true, gap: true, prompt: "“You (sg.) don’t hear <u>at all</u>, do you?”" + WORD_PROMPT,
          words: [NUM(), T(OMNINO("omnīnō", "at all")), P(v("audīs", "audiō", "you (sg.) hear"), "?")],
          translation: "You (sg.) don’t hear <b>at all</b>, do you?",
          options: forms(["omnīnō", "nunc", "bene", "semel"]), answer: "omnīnō",
          whyNot: {
            nunc: "“You (sg.) don’t hear now, do you?” That is a word of time.",
            bene: "“You (sg.) don’t hear well, do you?” But here you hear nothing.",
            semel: "“You (sg.) don’t hear once, do you?” That counts."
          },
          clues: [
            { say: "Time plays no part in it.", eliminates: "nunc" },
            { say: "Not even badly, not even a little.", eliminates: "bene" }
          ],
          why: "<i>Omnīnō</i> is “entirely”, and beside a “not” it is “at all”. The “not” of this line is in <i>num</i>." },
        { id: "c40-no-4", type: "choice", shuffle: true, prompt: SAYS("Num errō?"),
          options: meanings([["doubt", "I am not making a mistake, am I?"], ["hope", "I am making a mistake, am I not?"], ["say", "I am not making a mistake."], ["open", "Am I making a mistake?"]]), answer: "doubt",
          whyNot: {
            hope: "That is <i>nōnne errō</i>. It hopes for a yes.",
            say: "That is <i>nōn errō</i>. It asks nothing.",
            open: "That is <i>errōne</i>. It leaves the answer open."
          },
          clues: [
            { say: "Something is asked here.", eliminates: "say" },
            { say: "The asker thinks that all is well.", eliminates: "hope" }
          ],
          why: "<i>Num</i> expects a no. Whoever asks like that wants to hear <i>nōn errās</i>, “you (sg.) are not making a mistake”." },
        { id: "c40-no-5", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [NUM(), n("vultum", "acc", "vultus"), n("dominae", "gen", "domina"), P(T(v("vīdistis", "videō", "see")), "?")],
          translation: "<b>You (pl.) didn’t see</b> the lady’s face, did you?",
          options: meanings([["doubt", "“you (pl.) didn’t see, did you?”"], ["hope", "“you (pl.) saw, didn’t you?”"], ["open", "“did you (pl.) see?”"], ["now", "“you (pl.) don’t see, do you?”"]]), answer: "doubt",
          whyNot: {
            hope: "That is <i>nōnne vīdistis</i>. It hopes for a yes.",
            open: "That is <i>vīdistisne</i>, with the tail.",
            now: "“You (pl.) see” is <i>vidētis</i>."
          },
          clues: [
            { say: "Read the first word once more.", eliminates: "hope" },
            { say: "Look at the end of the verb.", eliminates: "now" }
          ],
          why: "<i>Vīdistis</i> is “you (pl.) saw”. <i>Num</i> asks and brings the “not”: “you (pl.) didn’t see, did you?”" },
        { id: "c40-no-6", type: "choice", shuffle: true, gap: true, prompt: "“I ask <u>whether</u> you (sg.) are coming.”" + WORD_PROMPT,
          words: [v("Rogō", "rogō", "I ask"), T(NUMW()), P(sv("veniās", "veniō", "you (sg.) are coming"), ".")],
          translation: "I ask <b>whether</b> you (sg.) are coming.",
          options: forms(["num", "quandō", "cūr", "unde"]), answer: "num",
          whyNot: {
            "quandō": "“I ask when you (sg.) are coming.” That asks for the time.",
            "cūr": "“I ask why you (sg.) are coming.” That asks for the reason.",
            unde: "“I ask from where you (sg.) are coming.” That asks for a place."
          },
          clues: [
            { say: "You may not come at all.", eliminates: "quandō" },
            { say: "Nobody wants to know a reason.", eliminates: "cūr" }
          ],
          why: "After a verb of asking, <i>num</i> is “whether”. Then it expects nothing: you may come, or you may not." },
        { id: "c40-no-7", type: "choice", shuffle: true, gap: true, prompt: "“I do not know whether <u>they heard</u>.”" + GAP_PROMPT,
          words: [v("Nesciō", "nesciō", "I do not know"), NUMW(), P(T(sv("audīverint", "audiō", "they heard")), ".")],
          translation: "I do not know whether <b>they heard</b>.",
          options: forms(["audīverint", "audiant", "audīvissent", "audīvērunt"]), answer: "audīverint",
          whyNot: {
            audiant: "“Whether they hear” is about now. Here it is past.",
            "audīvissent": "That follows a past verb: <i>nescīvī num audīvissent</i>.",
            "audīvērunt": "That is an indicative. An indirect question needs a subjunctive."
          },
          clues: [
            { say: "“Heard” is before now.", eliminates: "audiant" },
            { say: "The question is only told, not asked.", eliminates: "audīvērunt" }
          ],
          why: "An indirect question has a subjunctive. After the present <i>nesciō</i>, a deed of the past is in the perfect: <i>audīverint</i>." },
        { id: "c40-no-8", type: "sentence", shuffle: true, prompt: WORDEN_PROMPT,
          words: [v("Quaerit", "quaerō", "asks"), n("soror", "nom", "soror"), T(x("num", "num", "surely not?; whether")), n("librum", "acc", "liber"), P(sv("habeās", "habeō", "you (sg.) have"), ".")],
          translation: "My sister asks <b>whether</b> you (sg.) have a book.",
          options: meanings([["whe", "“whether”"], ["doyou", "“…, do you?”"], ["now", "“now”"], ["not", "“not”"]]), answer: "whe",
          whyNot: {
            doyou: "That is <i>num</i> at the front of a direct question.",
            now: "“Now” is <i>nunc</i>.",
            not: "“Not” is <i>nōn</i>."
          },
          clues: [
            { say: "It does not open the line.", eliminates: "doyou" },
            { say: "It has nothing to do with time.", eliminates: "now" }
          ],
          why: "After <i>quaerit</i> the question is only told, and its verb is a subjunctive, <i>habeās</i>. There <i>num</i> is “whether”." },
        { id: "c40-no-9", type: "choice", shuffle: true, prompt: "Which word opens a question that expects a no?",
          options: forms(["num", "nunc", "nūllus", "nōn"]), answer: "num",
          whyNot: {
            nunc: "“Now” tells a time.",
            "nūllus": "“No” or “not any” goes with a noun: <i>nūllus liber</i>.",
            "nōn": "“Not” says no, and asks nothing."
          },
          clues: [
            { say: "It is no word of time.", eliminates: "nunc" },
            { say: "It must be able to ask.", eliminates: "nōn" }
          ],
          why: "All four begin with <b>n-</b>, and only <i>num</i> asks. <i>Nūllus</i> and <i>nōn</i> say no themselves; <i>num</i> waits for it." },
        { id: "c40-no-10", type: "choice", shuffle: true, gap: true, prompt: "“The law <u>isn’t</u> just, is it?”" + GAP_PROMPT,
          words: [NUM(), n("lēx", "nom", "lēx"), pr("iūsta", "nom", "iūstus", "just"), P(T(v("est", "sum", "is")), "?")],
          translation: "The law <b>isn’t</b> just, is it?",
          options: forms(["est", "erat", "sunt", "sit"]), answer: "est",
          whyNot: {
            erat: "“It was”: then English ends with “was it?”",
            sunt: "“They are”: but there is only one law.",
            sit: "That is a subjunctive. It follows <i>num</i> only in an indirect question."
          },
          clues: [
            { say: "It is about the law of today.", eliminates: "erat" },
            { say: "No verb of asking stands before <i>num</i>.", eliminates: "sit" }
          ],
          why: "A direct question keeps the indicative: <i>lēx iūsta est</i>. The “not” of the English is in <i>num</i>." },
        { id: "c40-no-11", type: "choice", shuffle: true, prompt: "<i>Num saxum movēbis?</i> What answer does it expect?",
          options: forms(["Nōn movēbō", "Movēbō", "Nōn movēbis", "Nōn moveō"]), answer: "Nōn movēbō",
          whyNot: {
            "Movēbō": "“I will move it”: that is a yes.",
            "Nōn movēbis": "“You (sg.) will not”: but whoever answers says “I”.",
            "Nōn moveō": "“I am not moving it”: but the question is about later."
          },
          clues: [
            { say: "The rock is far too heavy.", eliminates: "Movēbō" },
            { say: "Whoever answers says “I”.", eliminates: "Nōn movēbis" }
          ],
          why: "“You (sg.) won’t move the rock, will you?” “No, I won’t”: the verb again, in your own person, with <i>nōn</i>." },
        { id: "c40-no-12", type: "sentence", shuffle: true, prompt: ASK_PROMPT,
          words: [OPENQ("Nōnne", "nōnne"), n("monumentum", "nom", "monumentum"), pr("vetus", "nom", "vetus", "old"), P(v("est", "sum", "is"), "?")],
          translation: "The monument is old, <b>isn’t it</b>?",
          options: asks(), answer: "yes",
          whyNot: {
            no: "That opens with <i>num</i>: “it isn’t old, is it?”",
            plain: "A plain question has only the tail: <i>vetusne est</i>.",
            fact: "“How old is it?” would ask for a fact."
          },
          clues: [
            { say: "Look for the <i>nōn</i> in the first word.", eliminates: "no" },
            { say: "No number is asked for.", eliminates: "fact" }
          ],
          why: "<i>Nōnne</i>, with <i>nōn</i> in it, hopes for a yes. <i>Num</i>, with no <i>nōn</i> in it, expects a no." },
        { id: "c40-no-13", type: "choice", shuffle: true, gap: true, prompt: "“I asked whether <u>you (pl.) knew</u>.”" + GAP_PROMPT,
          words: [v("Rogāvī", "rogō", "I asked"), NUMW(), P(T(sv("scīrētis", "sciō", "you (pl.) knew")), ".")],
          translation: "I asked whether <b>you (pl.) knew</b>.",
          options: forms(["scīrētis", "sciātis", "scītis", "scīrēs"]), answer: "scīrētis",
          whyNot: {
            "sciātis": "That follows a present: <i>rogō num sciātis</i>.",
            "scītis": "That is an indicative. An indirect question needs a subjunctive.",
            "scīrēs": "“You (sg.) knew”: that is said of one person."
          },
          clues: [
            { say: "<i>Rogāvī</i> is a verb of the past.", eliminates: "sciātis" },
            { say: "More than one person is meant.", eliminates: "scīrēs" }
          ],
          why: "After the past <i>rogāvī</i> the same time is in the imperfect subjunctive: the infinitive <i>scīre</i> and <b>-tis</b>." },
        { id: "c40-no-14", type: "choice", shuffle: true, prompt: "<i>Nōnne vidēs?</i> Ask it so that you expect a no.",
          options: forms(["Num vidēs?", "Nōn vidēs.", "Vidēsne?", "Nōnne vīdistī?"]), answer: "Num vidēs?",
          whyNot: {
            "Nōn vidēs.": "“You (sg.) do not see.” That is no question.",
            "Vidēsne?": "“Do you (sg.) see?” That leaves the answer open.",
            "Nōnne vīdistī?": "“You (sg.) saw, didn’t you?” That still hopes for a yes."
          },
          clues: [
            { say: "It has to stay a question.", eliminates: "Nōn vidēs." },
            { say: "Change the first word, not the verb.", eliminates: "Nōnne vīdistī?" }
          ],
          why: "<i>Nōnne</i> goes, <i>num</i> comes: “you (sg.) don’t see, do you?” The verb stays as it is." }
      ]
    },
    /* 4 ------------------------------------------------------------------ */
    {
      id: "c40-sort", n: 4, title: "Which Question Is It?", notebook: "c40-questions",
      blurb: "Yes, no, who knows, or a fact: listen to the first word.",
      briefing: [
        { mood: "wave", say: "There are four kinds of question, and the first word gives each one away. Let us sort them." },
        { mood: "think", say: "Does it want a yes or a no? Then look for <b>-ne</b>, <i>nōnne</i> or <i>num</i>. The first leaves it open, the second hopes for a yes, the third expects a no." },
        { mood: "think", say: "Does it want a fact? Then a question word opens the line: <i>quis</i>, <i>ubi</i>, <i>cūr</i>, <i>quandō</i>, <i>quot</i>. A yes is no answer to those." },
        { mood: "search", say: "English shows it at the end: “You see, don’t you?” hopes for a yes, “You don’t see, do you?” expects a no. Latin shows it at once." },
        { mood: "think", say: "One warning. After a verb of asking, <i>num</i> is only “whether”: <i>rogō num veniās</i>, “I ask whether you (sg.) are coming”." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "venīsne: are you (sg.) coming?" },
          { k: "verb", text: "nōnne venīs: you (sg.) are coming, aren’t you?" },
          { k: "verb", text: "num venīs: you (sg.) aren’t coming, are you?" },
          { k: "verb", text: "cūr venīs: why are you (sg.) coming?" },
          { k: "verb", text: "rogō num veniās: whether you (sg.) are coming" }
        ]
      },
      questions: [
        { id: "c40-sort-1", type: "sentence", shuffle: true, prompt: ASK_PROMPT,
          words: [T(pr("Quis", "nom", "quis", "a word that opens a question")), n("lēgem", "acc", "lēx"), P(v("scrīpsit", "scrībō", "wrote"), "?")],
          translation: "<b>Who</b> wrote the law?",
          options: asks(), answer: "fact",
          whyNot: {
            plain: "A plain question would have the tail: <i>scrīpsitne</i>.",
            yes: "<i>Nōnne</i> would say “surely someone wrote it?”",
            no: "<i>Num</i> expects a no, and a no tells us no name."
          },
          clues: [
            { say: "There is no tail on the first word.", eliminates: "plain" },
            { say: "The one who asks has no guess.", eliminates: "yes" }
          ],
          why: "<i>Quis</i> is “who”. The answer is a name and not a yes or a no, so the question asks for a fact." },
        { id: "c40-sort-2", type: "choice", shuffle: true, gap: true, prompt: "“You (sg.) are a citizen, <u>aren’t you?</u>”" + WORD_PROMPT,
          words: [T(NONNE()), n("cīvis", "nom", "cīvis"), P(v("es", "sum", "you (sg.) are"), "?")],
          translation: "You (sg.) are a citizen, <b>aren’t you?</b>",
          options: forms(["Nōnne", "Num", "Cūr", "Ubi"]), answer: "Nōnne",
          whyNot: {
            Num: "“You (sg.) aren’t a citizen, are you?” That expects a no.",
            "Cūr": "“Why are you (sg.) a citizen?” That asks for a reason.",
            Ubi: "“Where are you (sg.) a citizen?” That asks for a place."
          },
          clues: [
            { say: "A yes would answer it.", eliminates: "Cūr" },
            { say: "Whoever asks is almost sure that you are one.", eliminates: "Num" }
          ],
          why: "“Aren’t you?” hopes for a yes. Latin says so with its first word, <i>nōnne</i>, and the rest of the line stays as it is." },
        { id: "c40-sort-3", type: "choice", shuffle: true, prompt: SAYS("Num cōnsul venit?"),
          options: meanings([["isnt", "The consul isn’t coming, is he?"], ["isso", "The consul is coming, isn’t he?"], ["open", "Is the consul coming?"], ["when", "When is the consul coming?"]]), answer: "isnt",
          whyNot: {
            isso: "That hopes for a yes, so it would open with <i>nōnne</i>.",
            open: "That leaves the answer open: <i>venitne cōnsul?</i>",
            when: "“When” is <i>quandō</i>."
          },
          clues: [
            { say: "The answer is a yes or a no.", eliminates: "when" },
            { say: "The one who asks has a guess.", eliminates: "open" }
          ],
          why: "<i>Num</i> expects a no. English says the thing with “not” and then asks back: “… isn’t coming, is he?”" },
        { id: "c40-sort-4", type: "choice", shuffle: true, gap: true, prompt: "“<u>Is</u> the story true?”" + GAP_PROMPT,
          words: [T(NEV("Estne", "sum", "is it?")), n("fābula", "nom", "fābula"), P(pr("vēra", "nom", "vērus", "true"), "?")],
          translation: "<b>Is</b> the story true?",
          options: forms(["Estne", "Suntne", "Esne", "Eratne"]), answer: "Estne",
          whyNot: {
            Suntne: "“Are they?” would ask about more than one thing.",
            Esne: "“Are you (sg.)?” No one is spoken to.",
            Eratne: "“Was it?” would ask about the past."
          },
          clues: [
            { say: "It is one story.", eliminates: "Suntne" },
            { say: "The question is about now.", eliminates: "Eratne" }
          ],
          why: "Nothing in the English hopes for a yes or a no. Then the tail <b>-ne</b> on the first word is enough: <i>estne</i>." },
        { id: "c40-sort-5", type: "sentence", shuffle: true, prompt: ASK_PROMPT,
          words: [OPENQ("Nōnne", "nōnne"), n("vultus", "nom", "vultus"), n("patris", "gen", "pater"), pr("trīstis", "nom", "trīstis", "sad"), P(v("est", "sum", "is"), "?")],
          translation: "My father’s face is sad, <b>isn’t it?</b>",
          options: asks(), answer: "yes",
          whyNot: {
            plain: "A plain question would be <i>estne vultus trīstis?</i>",
            no: "That is <i>num</i>: “it isn’t sad, is it?”",
            fact: "Nothing asks who, where or why."
          },
          clues: [
            { say: "Whoever asks thinks that it is sad.", eliminates: "no" },
            { say: "The answer is not quite open.", eliminates: "plain" }
          ],
          why: "<i>Nōnne</i> is <i>nōn</i> with the tail <b>-ne</b>: “isn’t it?” Such a question hopes for a yes." },
        { id: "c40-sort-6", type: "choice", shuffle: true, gap: true, prompt: "“<u>Where</u> are the students now?”" + WORD_PROMPT,
          words: [T(UBI("Ubi")), NUNC(), n("discipulī", "nom", "discipulus", { g: "students" }), P(v("sunt", "sum", "are"), "?")],
          translation: "<b>Where</b> are the students now?",
          options: forms(["Ubi", "Unde", "Quandō", "Quot"]), answer: "Ubi",
          whyNot: {
            Unde: "“Where are they from?” asks for the place they left.",
            "Quandō": "“When?” asks for a time.",
            Quot: "“How many students are there now?” asks for a number."
          },
          clues: [
            { say: "No one is counting them.", eliminates: "Quot" },
            { say: "A day or an hour is no answer.", eliminates: "Quandō" }
          ],
          why: "<i>Ubi</i> asks for the place where someone is, <i>unde</i> for the place that someone comes from." },
        { id: "c40-sort-7", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [n("Pater", "nom", "pater"), v("rogat", "rogō", "asks"), T(x("num", "num", "whether; surely not?")), P(sv("veniās", "veniō", "you (sg.) are coming"), ".")],
          translation: "My father asks <b>whether</b> you (sg.) are coming.",
          options: meanings([["whe", "whether"], ["sno", "surely not?"], ["that", "that"], ["why", "why"]]), answer: "whe",
          whyNot: {
            sno: "That is <i>num</i> at the head of a direct question. Here a verb of asking stands before it.",
            that: "A request, “asks that you (sg.) come”, would have <i>ut</i>.",
            why: "“Why” is <i>cūr</i>."
          },
          clues: [
            { say: "The line ends without a question mark.", eliminates: "sno" },
            { say: "He wants to hear a yes or a no.", eliminates: "why" }
          ],
          why: "After a verb of asking, <i>num</i> opens an indirect question: “whether”. The verb is a subjunctive: <i>veniās</i>." },
        { id: "c40-sort-8", type: "choice", shuffle: true, gap: true, prompt: "“The gate isn’t open, <u>is it?</u>”" + WORD_PROMPT,
          words: [T(NUM()), n("porta", "nom", "porta"), P(v("patet", "pateō", "is open"), "?")],
          translation: "The gate isn’t open, <b>is it?</b>",
          options: forms(["Num", "Nōnne", "Quandō", "Cūr"]), answer: "Num",
          whyNot: {
            "Nōnne": "“The gate is open, isn’t it?” That hopes for a yes.",
            "Quandō": "“When is the gate open?” asks for a time.",
            "Cūr": "“Why is the gate open?” asks for a reason."
          },
          clues: [
            { say: "Whoever asks thinks that it is shut.", eliminates: "Nōnne" },
            { say: "No reason is asked for.", eliminates: "Cūr" }
          ],
          why: "“It isn’t, is it?” expects a no, and that is <i>num</i>. The “not” of the English gets no word of its own in Latin." },
        { id: "c40-sort-9", type: "choice", shuffle: true, prompt: "“The students are working, aren’t they?” Which line says it?",
          options: forms(["Nōnne discipulī labōrant?", "Num discipulī labōrant?", "Labōrantne discipulī?", "Cūr discipulī labōrant?"]), answer: "Nōnne discipulī labōrant?",
          whyNot: {
            "Num discipulī labōrant?": "“The students aren’t working, are they?” expects a no.",
            "Labōrantne discipulī?": "“Are the students working?” leaves the answer open.",
            "Cūr discipulī labōrant?": "“Why are the students working?” asks for a reason."
          },
          clues: [
            { say: "A nod would answer it.", eliminates: "Cūr discipulī labōrant?" },
            { say: "Whoever asks believes that they are at work.", eliminates: "Num discipulī labōrant?" }
          ],
          why: "“Aren’t they?” hopes for a yes, so <i>nōnne</i> opens the line. The verb stays a plain <i>labōrant</i>." },
        { id: "c40-sort-10", type: "sentence", shuffle: true, prompt: ASK_PROMPT,
          words: [OPENQ("Num", "num"), n("cōnsul", "nom", "cōnsul"), n("puer", "nom", "puer"), P(v("est", "sum", "is"), "?")],
          translation: "The consul isn’t a boy, <b>is he?</b>",
          options: asks(), answer: "no",
          whyNot: {
            plain: "Then the tail would be there: <i>estne cōnsul puer?</i>",
            yes: "<i>Nōnne</i> would say “the consul is a boy, isn’t he?”",
            fact: "The line does not ask who, where or why."
          },
          clues: [
            { say: "Nobody has ever seen a boy as consul.", eliminates: "yes" },
            { say: "It does not ask for a name or a place.", eliminates: "fact" }
          ],
          why: "<i>Num</i> at the head of a question expects a no: surely the consul is not a boy?" },
        { id: "c40-sort-11", type: "choice", shuffle: true, gap: true, prompt: "“<u>How many</u> citizens came?”" + WORD_PROMPT,
          words: [T(QUOT("Quot")), n("cīvēs", "nom", "cīvis", { g: "citizens" }), P(v("vēnērunt", "veniō", "came"), "?")],
          translation: "<b>How many</b> citizens came?",
          options: forms(["Quot", "Quī", "Num", "Quam"]), answer: "Quot",
          whyNot: {
            "Quī": "“Which citizens came?” asks for their names.",
            Num: "“The citizens didn’t come, did they?” expects a no.",
            Quam: "<i>Quam</i>, “how”, needs a word like “good” or “long” beside it."
          },
          clues: [
            { say: "A no would not answer it.", eliminates: "Num" },
            { say: "No names are asked for.", eliminates: "Quī" }
          ],
          why: "<i>Quot</i> asks for a number, and it never changes its form: <i>quot cīvēs</i>, <i>quot lēgēs</i>." },
        { id: "c40-sort-12", type: "choice", shuffle: true, prompt: "<i>Num dominus es?</i> Which answer does it expect?",
          options: meanings([["nay", "No, I am not"], ["aye", "Yes, I am"], ["when", "Since this morning"], ["who", "The consul is"]]), answer: "nay",
          whyNot: {
            aye: "For that answer one would ask <i>nōnne dominus es?</i>",
            when: "That answers “since when?”, and the line has no word for “when”.",
            who: "That answers <i>quis</i>: “who is the master?”"
          },
          clues: [
            { say: "No time is asked for.", eliminates: "when" },
            { say: "It is about the one who is spoken to.", eliminates: "who" }
          ],
          why: "<i>Num</i> shows a doubt: “you (sg.) aren’t the master, are you?” So a no is expected." },
        { id: "c40-sort-13", type: "choice", shuffle: true, gap: true, prompt: "“<u>Why</u> do you (sg.) ask so often?”" + WORD_PROMPT,
          words: [T(CUR("Cūr")), TOTIENS(), P(v("rogās", "rogō", "you (sg.) ask"), "?")],
          translation: "<b>Why</b> do you (sg.) ask so often?",
          options: forms(["Cūr", "Quandō", "Ubi", "Nōnne"]), answer: "Cūr",
          whyNot: {
            "Quandō": "“When do you (sg.) ask so often?” is no sensible question.",
            Ubi: "“Where?” asks for a place.",
            "Nōnne": "“You (sg.) ask so often, don’t you?” would hope for a yes."
          },
          clues: [
            { say: "A yes is no answer to it.", eliminates: "Nōnne" },
            { say: "A city would be no answer.", eliminates: "Ubi" }
          ],
          why: "<i>Cūr</i> asks for a reason. The new word in the line is <i>totiēns</i>, “so often”." },
        { id: "c40-sort-14", type: "sentence", shuffle: true, prompt: ASK_PROMPT,
          words: [T(NEV("Vīditne", "videō", "see")), n("pater", "nom", "pater"), pr("tuus", "nom", "tuus", "your (sg.)", { tag: "describes pater" }), P(n("monumentum", "acc", "monumentum"), "?")],
          translation: "<b>Did</b> your (sg.) father <b>see</b> the monument?",
          options: asks(), answer: "plain",
          whyNot: {
            yes: "Then the line would open with <i>nōnne</i>.",
            no: "Then the line would open with <i>num</i>.",
            fact: "It asks whether, and not what, where or when."
          },
          clues: [
            { say: "“Yes, he did” would answer it.", eliminates: "fact" },
            { say: "Nothing hints at the answer.", eliminates: "yes" }
          ],
          why: "The verb comes first and carries the tail: <i>vīditne</i>, “did he see?” The question leaves the answer open." }
      ]
    },
    /* 5 ------------------------------------------------------------------ */
    {
      id: "c40-fear", n: 5, title: "Timeō nē: Afraid That …", notebook: "c40-fear",
      blurb: "After a word of fearing, nē means “that”.",
      briefing: [
        { mood: "wave", say: "Everyone is afraid of something: of the night, of a test, of being alone. Latin has a clause of its own for it." },
        { mood: "think", say: "<i>Timeō nē veniant</i> is “I am afraid that they will come”. Here <i>nē</i> means “that”. There is no “not” in it." },
        { mood: "think", say: "Why <i>nē</i>? In every fear there is a wish: may it not happen! The Romans heard the wish, so <i>nē</i> opens the clause." },
        { mood: "think", say: "The verb is a subjunctive. Its present tells what will or may happen: <i>timeō nē cadam</i>, “I am afraid that I will fall”." },
        { mood: "search", say: "Such a clause follows three verbs: <i>timeō</i>, <i>metuō</i> and the new <i>vereor</i>, a deponent. <i>Vereor</i> can also be “respect”." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "timeō nē veniant: I fear that they will come" },
          { k: "verb", text: "metuō nē rīdeant: I fear that they will laugh" },
          { k: "verb", text: "vereor nē errem: I fear that I will go astray" },
          { k: "verb", text: "nē: “that”, with no “not” in it" },
          { k: "verb", text: "vereor: be afraid; respect" }
        ]
      },
      questions: [
        { id: "c40-fear-1", type: "sentence", shuffle: true, prompt: NE_PROMPT,
          words: [v("Timeō", "timeō", "I am afraid"), T(NEQF()), n("hostēs", "nom", "hostis", { g: "the enemy" }), P(sv("veniant", "veniō", "will come"), ".")],
          translation: "I am afraid <b>that</b> the enemy will come.",
          options: nes(), answer: "nfear",
          whyNot: {
            npurp: "That comes after a deed with an aim. Being afraid is no such deed.",
            njnc: "For that a verb of asking or telling would stand before it.",
            neven: "For that <i>quidem</i> would have to follow: <i>nē hostēs quidem</i>."
          },
          clues: [
            { say: "There is no <i>quidem</i> in the line.", eliminates: "neven" },
            { say: "Nobody is told to do anything.", eliminates: "njnc" }
          ],
          why: "After <i>timeō</i> the little word <i>nē</i> only says “that”. The wish is still in it: may the enemy not come!" },
        { id: "c40-fear-2", type: "choice", shuffle: true, gap: true, prompt: "“I am afraid that the ship <u>will depart</u>.”" + GAP_PROMPT,
          words: [v("Metuō", "metuō", "I am afraid"), NEF(), n("nāvis", "nom", "nāvis"), P(T(sv("discēdat", "discēdō", "will depart")), ".")],
          translation: "I am afraid that the ship <b>will depart</b>.",
          options: forms(["discēdat", "discēdit", "discēdet", "discessit"]), answer: "discēdat",
          whyNot: {
            "discēdit": "“Is departing”, as a plain fact. A fear wants a subjunctive.",
            "discēdet": "English says “will”, but after <i>nē</i> Latin takes no future.",
            discessit: "“Has departed” is a fact, and it is over."
          },
          clues: [
            { say: "The ship is still in sight.", eliminates: "discessit" },
            { say: "It is only a fear so far.", eliminates: "discēdit" }
          ],
          why: "<i>Metuō nē</i>, “I am afraid that”, and then a subjunctive. The third conjugation makes it with an <b>-a-</b>: <i>discēdat</i>." },
        { id: "c40-fear-3", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [dv("Vereor", "vereor", "I am afraid"), NEF(), n("māter", "nom", "māter"), n("lacrimās", "acc", "lacrima", { g: "tears" }), P(T(vq("videat", "videō", "see", "subjunctive")), ".")],
          translation: "I am afraid that my mother <b>will see</b> the tears.",
          options: meanings([["will", "will see"], ["saw", "has seen"], ["not", "will not see"], ["would", "would see"]]), answer: "will",
          whyNot: {
            saw: "That is over. It would be <i>vīderit</i>.",
            not: "<i>Nē</i> after a word of fearing is “that”, with no “not” in it.",
            would: "“Would see” follows a past fear: “I was afraid”."
          },
          clues: [
            { say: "“I am afraid” is now.", eliminates: "would" },
            { say: "There is still time to dry them.", eliminates: "saw" }
          ],
          why: "What is feared is still to come: “will see”. Latin has the present subjunctive for it, <i>videat</i>." },
        { id: "c40-fear-4", type: "choice", shuffle: true, prompt: "“I am afraid that you (sg.) will fall.” Say it in Latin.",
          options: forms(["Timeō nē cadās", "Timeō nē cadam", "Timeō nē cadis", "Timēs nē cadam"]), answer: "Timeō nē cadās",
          whyNot: {
            "Timeō nē cadam": "There I am the one who will fall: the ending is <b>-m</b>.",
            "Timeō nē cadis": "<i>Cadis</i> is a plain fact. A fear wants a subjunctive.",
            "Timēs nē cadam": "“You (sg.) are afraid that I will fall”: the two people have changed places."
          },
          clues: [
            { say: "I am standing safely.", eliminates: "Timeō nē cadam" },
            { say: "Who is afraid? I am.", eliminates: "Timēs nē cadam" }
          ],
          why: "<i>Timeō</i>, “I am afraid”; <i>nē</i>, “that”; <i>cadās</i>, a subjunctive with the <b>-s</b> of “you (sg.)”." },
        { id: "c40-fear-5", type: "choice", shuffle: true, gap: true, prompt: "“We are afraid <u>that</u> night will come.”" + WORD_PROMPT,
          words: [v("Timēmus", "timeō", "we are afraid"), T(NEF()), n("nox", "nom", "nox"), P(sv("veniat", "veniō", "will come"), ".")],
          translation: "We are afraid <b>that</b> night will come.",
          options: forms(["nē", "ut", "nōn", "sī"]), answer: "nē",
          whyNot: {
            ut: "That would be the opposite fear: “that night will not come”.",
            "nōn": "<i>Nōn</i> is “not”. Here a word for “that” is missing.",
            "sī": "That is “if”."
          },
          clues: [
            { say: "The English line has no “not”.", eliminates: "nōn" },
            { say: "Night comes in any case.", eliminates: "sī" }
          ],
          why: "After a word of fearing “that” is <i>nē</i>. There is a wish in it: may the night not come yet!" },
        { id: "c40-fear-6", type: "sentence", shuffle: true, prompt: CLAUSE_PROMPT,
          words: [n("Nauta", "nom", "nauta"), v("timet", "timeō", "fears"), NEF(), n("ventus", "nom", "ventus"), P(T(vq("crēscat", "crēscō", "increase", "subjunctive")), ".")],
          translation: "The sailor fears that the wind <b>will increase</b>.",
          options: clauses4(), answer: "fear",
          whyNot: {
            purp: "The sailor does nothing with an aim here, and only feels something.",
            jnc: "That follows a verb of asking or telling, and <i>timet</i> is none.",
            res: "A result has a “so” before it: <i>tam</i>, <i>ita</i>, <i>tantus</i>."
          },
          clues: [
            { say: "There is no “so” in the line.", eliminates: "res" },
            { say: "The wind takes no orders.", eliminates: "jnc" }
          ],
          why: "The clause hangs on <i>timet</i>, a verb of fearing. So <i>nē</i> is “that”, and the verb is a subjunctive." },
        { id: "c40-fear-7", type: "choice", shuffle: true, gap: true, prompt: "“I am afraid that you (sg.) <u>will be</u> sad.”" + GAP_PROMPT,
          words: [v("Timeō", "timeō", "I am afraid"), NEF(), pr("trīstis", "nom", "trīstis", "sad"), P(T(sv("sīs", "sum", "you (sg.) will be")), ".")],
          translation: "I am afraid that you (sg.) <b>will be</b> sad.",
          options: forms(["sīs", "es", "eris", "sim"]), answer: "sīs",
          whyNot: {
            es: "“You (sg.) are”: a plain fact, and no subjunctive.",
            eris: "“You (sg.) will be” is a future. After <i>nē</i> Latin takes the subjunctive.",
            sim: "“I will be”: that ends in <b>-m</b>."
          },
          clues: [
            { say: "So far you are cheerful.", eliminates: "es" },
            { say: "It is not about me.", eliminates: "sim" }
          ],
          why: "<i>Sum</i> has a subjunctive of its own: <i>sim</i>, <i>sīs</i>, <i>sit</i>. After <i>timeō nē</i> it says “will be”." },
        { id: "c40-fear-8", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Fīliae", "nom", "fīlia", { g: "daughters" }), n("mātrem", "acc", "māter"), v("amant", "amō", "love"), ET(), P(T(vq("verentur", "vereor", "show reverence for, respect; be afraid of", "deponent")), ".")],
          translation: "The daughters love and <b>respect</b> their mother.",
          options: meanings([["act", "they respect"], ["pas", "they are respected"], ["past", "they respected"], ["one", "he / she / it respects"]]), answer: "act",
          whyNot: {
            pas: "It looks like a passive, but <i>vereor</i> is a deponent: its English is active.",
            past: "That is <i>veritae sunt</i>, in two words.",
            one: "<b>-ntur</b> is “they”. For one person it is <i>verētur</i>."
          },
          clues: [
            { say: "There is more than one daughter.", eliminates: "one" },
            { say: "<i>Mātrem</i> is an accusative: they do it to someone.", eliminates: "pas" }
          ],
          why: "<i>Vereor</i> is a deponent of the second conjugation. Beside love it is a good kind of fear: “respect”." },
        { id: "c40-fear-9", type: "choice", shuffle: true, gap: true, prompt: "“<u>We fear</u> that the teacher will know.”" + GAP_PROMPT,
          words: [T(dv("Verēmur", "vereor", "we fear")), NEF(), n("magister", "nom", "magister"), P(sv("sciat", "sciō", "will know"), ".")],
          translation: "<b>We fear</b> that the teacher will know.",
          options: forms(["Verēmur", "Verentur", "Vereor", "Veritī sumus"]), answer: "Verēmur",
          whyNot: {
            Verentur: "“They fear”: the ending is <b>-ntur</b>.",
            Vereor: "“I fear.” Here we are more than one.",
            "Veritī sumus": "“We feared.” After it <i>scīret</i> would follow."
          },
          clues: [
            { say: "The speaker is afraid too.", eliminates: "Verentur" },
            { say: "It is a fear of now, not of last year.", eliminates: "Veritī sumus" }
          ],
          why: "<i>Vereor</i>, <i>verēris</i>, <i>verētur</i>, <i>verēmur</i>: a deponent has the passive endings, and “we” is <b>-mur</b>." },
        { id: "c40-fear-10", type: "choice", shuffle: true, prompt: SAYS("Timent nē fugiāmus"),
          options: meanings([["that", "They fear that we will flee"], ["not", "They fear that we will not flee"], ["turn", "We fear that they will flee"], ["so", "They fear us, so they flee"]]), answer: "that",
          whyNot: {
            not: "With a “not” it would be <i>ut fugiāmus</i>.",
            turn: "<b>-nt</b> is “they”, <b>-mus</b> is “we”: look who fears and who flees.",
            so: "<i>Fugiāmus</i> has <b>-mus</b>: we are the ones who flee."
          },
          clues: [
            { say: "Who is afraid? Look at the ending <b>-nt</b>.", eliminates: "turn" },
            { say: "“Us” would need a word of its own.", eliminates: "so" }
          ],
          why: "<i>Timent</i>, “they fear”; <i>nē</i>, “that”; <i>fugiāmus</i>, a subjunctive with <b>-mus</b>: “we will flee”." },
        { id: "c40-fear-11", type: "choice", shuffle: true, gap: true, prompt: "“I fear that the sailors <u>will go astray</u>.”" + GAP_PROMPT,
          words: [v("Metuō", "metuō", "I fear"), NEF(), n("nautae", "nom", "nauta", { g: "sailors" }), P(T(sv("errent", "errō", "will go astray")), ".")],
          translation: "I fear that the sailors <b>will go astray</b>.",
          options: forms(["errent", "errant", "errābunt", "errāvērunt"]), answer: "errent",
          whyNot: {
            errant: "“They go astray”: in this verb the <b>-a-</b> is a plain fact.",
            "errābunt": "A future, with <b>-bu-</b>. After <i>nē</i> Latin takes no future.",
            "errāvērunt": "“They went astray”: a fact of the past."
          },
          clues: [
            { say: "They are still on the right way.", eliminates: "errāvērunt" },
            { say: "No one has seen them go wrong.", eliminates: "errant" }
          ],
          why: "The first conjugation turns its <b>-a-</b> into an <b>-e-</b> for the subjunctive: <i>errant</i>, but <i>timeō nē errent</i>." },
        { id: "c40-fear-12", type: "sentence", shuffle: true, prompt: MOOD_PROMPT,
          words: [dv("Vereor", "vereor", "I am afraid"), NEF(), pr("mē", "acc", "ego", "me"), P(T(vq("relinquās", "relinquō", "leave", "subjunctive")), ".")],
          translation: "I am afraid that you (sg.) <b>will leave</b> me.",
          options: moods(), answer: "subj",
          whyNot: {
            ind: "“You (sg.) are leaving me” is <i>mē relinquis</i>.",
            imp: "“Leave me!” is <i>mē relinque</i>.",
            inf: "“To leave” is <i>relinquere</i>."
          },
          clues: [
            { say: "Nobody gives an order.", eliminates: "imp" },
            { say: "It has the ending of a person.", eliminates: "inf" }
          ],
          why: "The third conjugation has an <b>-a-</b> here: <i>relinquās</i>. In a clause of fearing the verb is a subjunctive." },
        { id: "c40-fear-13", type: "choice", shuffle: true, gap: true, prompt: "“I am afraid that I <u>may fall</u>.”" + GAP_PROMPT,
          words: [v("Metuō", "metuō", "I am afraid"), NEF(), P(T(sv("cadam", "cadō", "I may fall")), ".")],
          translation: "I am afraid that I <b>may fall</b>.",
          options: forms(["cadam", "cadō", "cadās", "cecidī"]), answer: "cadam",
          whyNot: {
            "cadō": "“I am falling”: a plain fact, and no subjunctive.",
            "cadās": "“You (sg.) may fall”: the ending <b>-s</b> is not “I”.",
            "cecidī": "“I fell.” Then there is nothing left to be afraid of."
          },
          clues: [
            { say: "I am still on my feet.", eliminates: "cecidī" },
            { say: "Both halves are about me.", eliminates: "cadās" }
          ],
          why: "English says “may fall” or “will fall” after a fear. Latin has one form for both, the present subjunctive <i>cadam</i>." },
        { id: "c40-fear-14", type: "choice", shuffle: true, prompt: "Why does Latin say <i>nē</i> where English says “that” after a fear?",
          options: meanings([["wish", "A wish is in it: not that!"], ["real", "The fear is not real"], ["ask", "The line asks something"], ["all", "It always means “that”"]]), answer: "wish",
          whyNot: {
            real: "The fear is real. Only the thing it fears has not happened yet.",
            ask: "The <b>-ne</b> that asks hangs on a word, and its <b>e</b> is short.",
            all: "After a deed it is “so that … not”, and with <i>quidem</i> it is “not … even”."
          },
          clues: [
            { say: "A line like <i>timeō nē veniant</i> has no question mark.", eliminates: "ask" },
            { say: "The heart beats faster all the same.", eliminates: "real" }
          ],
          why: "Whoever is afraid has a wish: may it not happen! The Romans put this “not” into the clause. English leaves it out." }
      ]
    },
    /* 6 ------------------------------------------------------------------ */
    {
      id: "c40-not", n: 6, title: "Timeō ut: Afraid That … Not", notebook: "c40-fear",
      blurb: "After a word of fearing, ut says “that … not”.",
      briefing: [
        { mood: "wave", say: "Now the other fear. It is late, the table is ready, and the friends are not there. Will they not come at all?" },
        { mood: "think", say: "<i>Timeō ut veniant</i> is “I am afraid that they will not come”. After a fear <i>ut</i> says “that … not”." },
        { mood: "think", say: "So it is the reverse of English: the line without a “not” has <i>nē</i>, and the line with a “not” has <i>ut</i>." },
        { mood: "think", say: "The wish tells you why: may they come! There is no “not” in it, so no <i>nē</i>. Whoever wishes that is afraid that they will not." },
        { mood: "search", say: "Some Romans wrote <i>nē … nōn</i> for the same fear: <i>timeō nē nōn veniant</i>. So read the line to its end." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "timeō nē veniant: that they will come" },
          { k: "verb", text: "timeō ut veniant: that they will not come" },
          { k: "verb", text: "after a fear: nē “that”, ut “that … not”" },
          { k: "verb", text: "timeō nē nōn veniant: the same as with ut" },
          { k: "acc", text: "noctem timeō: I am afraid of the night" }
        ]
      },
      questions: [
        { id: "c40-not-1", type: "sentence", shuffle: true, prompt: UT_PROMPT,
          words: [v("Timeō", "timeō", "I am afraid"), T(UTQF()), n("amīcī", "nom", "amīcus", { g: "friends" }), P(sv("veniant", "veniō", "will come"), ".")],
          translation: "I am afraid <b>that</b> my friends will <b>not</b> come.",
          options: utms(), answer: "ufear",
          whyNot: {
            upurp: "That comes after a deed with an aim. Being afraid is no such deed.",
            ures: "For that a “so” would stand before it, like <i>tam</i> or <i>ita</i>.",
            uas: "Then the verb would be the plain <i>veniunt</i>."
          },
          clues: [
            { say: "<i>Veniant</i> has an <b>-a-</b>: it is no plain fact.", eliminates: "uas" },
            { say: "There is no “so” in the line.", eliminates: "ures" }
          ],
          why: "After a word of fearing <i>ut</i> is “that … not”. The wish in it is: may my friends come!" },
        { id: "c40-not-2", type: "choice", shuffle: true, gap: true, prompt: "“I fear <u>that</u> my mother will <u>not</u> hear.”" + WORD_PROMPT,
          words: [v("Metuō", "metuō", "I fear"), T(UTF()), n("māter", "nom", "māter"), P(sv("audiat", "audiō", "will hear"), ".")],
          translation: "I fear <b>that</b> my mother will <b>not</b> hear.",
          options: forms(["ut", "nē", "nōn", "quod"]), answer: "ut",
          whyNot: {
            "nē": "That is the opposite fear: “that my mother will hear”.",
            "nōn": "<i>Nōn</i> has the “not”, but where is the “that”?",
            quod: "“Because” would give a reason, with the plain <i>audit</i>."
          },
          clues: [
            { say: "I want my mother to hear it.", eliminates: "nē" },
            { say: "The line gives no reason.", eliminates: "quod" }
          ],
          why: "“That … not” after a fear is one little word: <i>ut</i>. Do not look for a <i>nōn</i>." },
        { id: "c40-not-3", type: "sentence", shuffle: true, prompt: CLAUSE_PROMPT,
          words: [dv("Verēmur", "vereor", "we are afraid"), UTF(), n("nāvis", "nom", "nāvis"), P(T(vq("maneat", "(re)maneō", "stay", "subjunctive")), ".")],
          translation: "We are afraid that the ship <b>will not stay</b>.",
          options: clauses4(), answer: "fear",
          whyNot: {
            purp: "For that we would have to do something with an aim.",
            jnc: "For that a verb like <i>rogō</i> or <i>imperō</i> would stand there.",
            res: "<i>Ut</i> for a result has a “so” before it."
          },
          clues: [
            { say: "We only stand there and look on.", eliminates: "purp" },
            { say: "Look for a “so”. There is none.", eliminates: "res" }
          ],
          why: "<i>Verēmur</i> is a verb of fearing, and the clause tells what we fear. It can have <i>ut</i> just as well as <i>nē</i>." },
        { id: "c40-not-4", type: "choice", shuffle: true, gap: true, prompt: "“I fear that you (pl.) will not <u>find</u> me.”" + GAP_PROMPT,
          words: [dv("Vereor", "vereor", "I fear"), UTF(), pr("mē", "acc", "ego", "me"), P(T(sv("reperiātis", "reperiō", "you (pl.) will find")), ".")],
          translation: "I fear that you (pl.) will not <b>find</b> me.",
          options: forms(["reperiātis", "reperītis", "reperiētis", "reperiās"]), answer: "reperiātis",
          whyNot: {
            "reperītis": "“You (pl.) find” is a plain fact. A fear wants a subjunctive.",
            "reperiētis": "A future. After <i>ut</i> Latin takes the subjunctive.",
            "reperiās": "“You (sg.)”: the line speaks to more than one."
          },
          clues: [
            { say: "Look at the letters in the brackets.", eliminates: "reperiās" },
            { say: "No one knows yet how it will end.", eliminates: "reperītis" }
          ],
          why: "The new verb <i>reperiō</i> is of the fourth conjugation: its subjunctive has <b>-ia-</b>, and “you (pl.)” is <b>-tis</b>." },
        { id: "c40-not-5", type: "choice", shuffle: true, prompt: "“I am afraid that they will not go away.” Say it in Latin.",
          options: forms(["Timeō ut discēdant", "Timeō nē discēdant", "Nōn timeō nē discēdant", "Timeō ut discēdunt"]), answer: "Timeō ut discēdant",
          whyNot: {
            "Timeō nē discēdant": "“That they will go away”: the opposite fear.",
            "Nōn timeō nē discēdant": "“I am not afraid that they will go away.” The “not” stands in the wrong half.",
            "Timeō ut discēdunt": "<i>Discēdunt</i> is a plain fact. A fear wants a subjunctive."
          },
          clues: [
            { say: "Someone is afraid.", eliminates: "Nōn timeō nē discēdant" },
            { say: "They have been here long enough.", eliminates: "Timeō nē discēdant" }
          ],
          why: "“That … not” after a fear is <i>ut</i>, and its verb is a subjunctive: <i>ut discēdant</i>." },
        { id: "c40-not-6", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Māter", "nom", "māter"), v("timet", "timeō", "fears"), UTF(), n("fīlia", "nom", "fīlia"), P(T(vq("redeat", "redeō", "return", "subjunctive")), ".")],
          translation: "Mother fears that her daughter <b>will not return</b>.",
          options: meanings([["not", "will not return"], ["will", "will return"], ["has", "has not returned"], ["would", "would not return"]]), answer: "not",
          whyNot: {
            will: "That is <i>nē redeat</i>. After a fear <i>ut</i> has the “not” in it.",
            has: "That is <i>ut redierit</i>, about something that is over.",
            would: "“Would” follows a past fear, and <i>timet</i> is present."
          },
          clues: [
            { say: "The fear is now.", eliminates: "would" },
            { say: "There is still time.", eliminates: "has" }
          ],
          why: "<i>Ut</i> after <i>timet</i> brings the “not”: “that her daughter will not return”. The mother wishes: may she return!" },
        { id: "c40-not-7", type: "choice", shuffle: true, prompt: "It is late, and you wait for your friends. What do you fear?",
          options: forms(["Timeō ut veniant", "Timeō nē veniant", "Timeō ut discēdant", "Timeō nē maneant"]), answer: "Timeō ut veniant",
          whyNot: {
            "Timeō nē veniant": "That is the fear of someone who wants to be alone.",
            "Timeō ut discēdant": "“That they will not go away”: then they are here already.",
            "Timeō nē maneant": "“That they will stay”: nobody waits like that."
          },
          clues: [
            { say: "You would be glad to see them.", eliminates: "Timeō nē veniant" },
            { say: "Their places are still empty.", eliminates: "Timeō ut discēdant" }
          ],
          why: "You want them to come, and you are afraid that they will not. After a fear that is <i>ut</i>: <i>timeō ut veniant</i>." },
        { id: "c40-not-8", type: "choice", shuffle: true, gap: true, prompt: "“I am afraid that it <u>is</u> not true.”" + GAP_PROMPT,
          words: [v("Timeō", "timeō", "I am afraid"), UTF(), pr("vērum", "nom", "vērus", "true"), P(T(sv("sit", "sum", "it is")), ".")],
          translation: "I am afraid that it <b>is</b> not true.",
          options: forms(["sit", "est", "erit", "sint"]), answer: "sit",
          whyNot: {
            est: "“It is”, as a plain fact. A fear wants a subjunctive.",
            erit: "“It will be” is a future. After <i>ut</i> stands a subjunctive.",
            sint: "“They are”: but <i>vērum</i> is one thing."
          },
          clues: [
            { say: "Only one thing is in doubt.", eliminates: "sint" },
            { say: "I am not certain.", eliminates: "est" }
          ],
          why: "<i>Sit</i> is the subjunctive of <i>est</i>. The “not” is already in the <i>ut</i>: <i>timeō ut vērum sit</i>." },
        { id: "c40-not-9", type: "choice", shuffle: true, prompt: SAME("Timeō ut redeat"),
          options: forms(["Timeō nē nōn redeat", "Timeō nē redeat", "Timeō quod redit", "Nōn timeō nē redeat"]), answer: "Timeō nē nōn redeat",
          whyNot: {
            "Timeō nē redeat": "That is the opposite fear, with no “not” in it.",
            "Timeō quod redit": "“Because”: a reason, with the plain fact <i>redit</i>.",
            "Nōn timeō nē redeat": "“I am not afraid”: the <i>nōn</i> stands in the wrong half."
          },
          clues: [
            { say: "Whoever says it hopes for a return.", eliminates: "Timeō nē redeat" },
            { say: "Someone is afraid.", eliminates: "Nōn timeō nē redeat" }
          ],
          why: "Some Romans wrote <i>nē … nōn</i> where others wrote <i>ut</i>. Both say “that … not”." },
        { id: "c40-not-10", type: "choice", shuffle: true, gap: true, prompt: "“They fear that we will not <u>answer</u>.”" + GAP_PROMPT,
          words: [v("Metuunt", "metuō", "they fear"), UTF(), P(T(sv("respondeāmus", "respondeō", "we will answer")), ".")],
          translation: "They fear that we will not <b>answer</b>.",
          options: forms(["respondeāmus", "respondēmus", "respondēbimus", "respondeant"]), answer: "respondeāmus",
          whyNot: {
            "respondēmus": "“We answer”: a plain fact. The subjunctive has <b>-ea-</b>.",
            "respondēbimus": "“We will answer” is a future. After <i>ut</i> stands a subjunctive.",
            respondeant: "“They”: but they are the ones who wait for an answer."
          },
          clues: [
            { say: "Whose answer is it?", eliminates: "respondeant" },
            { say: "Do not translate the English “will” word for word.", eliminates: "respondēbimus" }
          ],
          why: "The second conjugation makes its subjunctive with <b>-ea-</b>: <i>respondeāmus</i>, and <b>-mus</b> is “we”." },
        { id: "c40-not-11", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [dv("Vereor", "vereor", "I fear"), UTF(), n("vultum", "acc", "vultus", { g: "face" }), pr("tuum", "acc", "tuus", "your (sg.)", { tag: "describes vultum" }), P(T(vq("videam", "videō", "see", "subjunctive")), ".")],
          translation: "I fear that <b>I will not see</b> your (sg.) face.",
          options: meanings([["not", "I will not see"], ["will", "I will see"], ["she", "he / she / it will not see"], ["pas", "I will not be seen"]]), answer: "not",
          whyNot: {
            will: "Without a “not” it would be <i>nē videam</i>.",
            she: "The ending is <b>-m</b>: “I”.",
            pas: "That is a passive. But <i>vultum</i> is an accusative: someone sees it."
          },
          clues: [
            { say: "Look at the last letter of the verb.", eliminates: "she" },
            { say: "What is seen? There is an accusative for it.", eliminates: "pas" }
          ],
          why: "The one who fears and the one who will not see are both “I”, and <i>ut</i> brings the “not”." },
        { id: "c40-not-12", type: "choice", shuffle: true, gap: true, prompt: "“They are afraid <u>that</u> a storm will come.”" + WORD_PROMPT,
          words: [v("Timent", "timeō", "they are afraid"), T(NEF()), n("tempestās", "nom", "tempestās"), P(sv("veniat", "veniō", "will come"), ".")],
          translation: "They are afraid <b>that</b> a storm will come.",
          options: forms(["nē", "ut", "nōn", "cum"]), answer: "nē",
          whyNot: {
            ut: "After a fear that is “that … not”, and the line has no “not”.",
            "nōn": "“Not” alone cannot open a clause.",
            cum: "“When” or “since”: but the line says “that”."
          },
          clues: [
            { say: "Nobody wishes for a storm.", eliminates: "ut" },
            { say: "It does not tell when they are afraid.", eliminates: "cum" }
          ],
          why: "No “not” in the English after a fear, so it is <i>nē</i>. They wish: may the storm not come!" },
        { id: "c40-not-13", type: "choice", shuffle: true, prompt: "Which of these English lines has an <i>ut</i> in Latin?",
          options: meanings([["notcome", "I fear that they will not come"], ["willcome", "I fear that they will come"], ["tocome", "I am afraid to come"], ["night", "I am afraid of the night"]]), answer: "notcome",
          whyNot: {
            willcome: "There is no “not” in it: <i>timeō nē veniant</i>.",
            tocome: "One and the same person is afraid and comes: <i>timeō venīre</i>.",
            night: "A thing that is feared stands in the accusative: <i>noctem timeō</i>."
          },
          clues: [
            { say: "An <i>ut</i> always brings a verb of its own.", eliminates: "night" },
            { say: "The one who is afraid is not the one who comes.", eliminates: "tocome" }
          ],
          why: "“That … not” after a fear is <i>ut</i>: <i>timeō ut veniant</i>. The others need a <i>nē</i>, an infinitive or an accusative." },
        { id: "c40-not-14", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Nauta", "nom", "nauta"), T(n("noctem", "acc", "nox")), OMNINO("omnīnō", "at all"), NON(), P(v("timet", "timeō", "is afraid of"), ".")],
          translation: "The sailor is not afraid of <b>the night</b> at all.",
          options: cases(["nom", "gen", "acc", "abl"]), answer: "acc",
          whyNot: {
            nom: "The night is not the one who is afraid. That would be <i>nox</i>.",
            gen: "English says “of the night”, but <i>noctis</i> is another form.",
            abl: "That is <i>nocte</i>, “at night”."
          },
          clues: [
            { say: "Who is not afraid? The sailor.", eliminates: "nom" },
            { say: "Do not listen to the English “of”.", eliminates: "gen" }
          ],
          why: "What is feared is the object of <i>timet</i>: <i>noctem</i>. Only a whole clause needs <i>nē</i> or <i>ut</i>." }
      ]
    },
    /* 7 ------------------------------------------------------------------ */
    {
      id: "c40-past", n: 7, title: "Timuī nē: A Fear in the Past", notebook: "c40-fear",
      blurb: "Four tenses for a fear: will, has, would, had.",
      briefing: [
        { mood: "wave", say: "Old cases are full of old fears: “They were afraid that night would come.” Which subjunctive does the past take?" },
        { mood: "think", say: "You know the sequence of tenses. After a present fear: <i>veniant</i>, “they will come”, or <i>vēnerint</i>, “they have come”." },
        { mood: "think", say: "After a past fear: <i>venīrent</i>, “they would come”, or <i>vēnissent</i>, “they had come”." },
        { mood: "point", point: "notebook", say: "In the Notebook “I fear” and “I feared” stand one under the other. See how <i>crēdant</i> turns into <i>crēderent</i>." },
        { mood: "search", say: "So read the main verb first: is it present or past? Then ask: is the thing still to come, or is it over?" }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "timeō nē veniant: that they will come" },
          { k: "verb", text: "timeō nē vēnerint: that they have come" },
          { k: "verb", text: "timuī nē venīrent: that they would come" },
          { k: "verb", text: "timuī nē vēnissent: that they had come" },
          { k: "verb", text: "with ut the same: that … not" }
        ]
      },
      questions: [
        { id: "c40-past-1", type: "choice", shuffle: true, gap: true, prompt: "“I was afraid that night <u>would come</u>.”" + GAP_PROMPT,
          words: [v("Timēbam", "timeō", "I was afraid"), NEF(), n("nox", "nom", "nox"), P(T(sv("venīret", "veniō", "would come")), ".")],
          translation: "I was afraid that night <b>would come</b>.",
          options: forms(["venīret", "veniat", "vēnerat", "veniēbat"]), answer: "venīret",
          whyNot: {
            veniat: "“Will come” follows <i>timeō</i>. <i>Timēbam</i> is past.",
            "vēnerat": "“Had come”, as a plain fact: no subjunctive.",
            "veniēbat": "“Was coming”: a plain fact. A fear wants a subjunctive."
          },
          clues: [
            { say: "The fear is not of today.", eliminates: "veniat" },
            { say: "It was still light.", eliminates: "vēnerat" }
          ],
          why: "After a past fear, what is still to come stands in the imperfect subjunctive: the infinitive <i>venīre</i> with a <b>-t</b>." },
        { id: "c40-past-2", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [dv("Vereor", "vereor", "I am afraid"), NEF(), n("māter", "nom", "māter"), pr("mē", "acc", "ego", "me"), P(T(vq("audīverit", "audiō", "hear", "subjunctive")), ".")],
          translation: "I am afraid that my mother <b>has heard</b> me.",
          options: meanings([["has", "has heard"], ["will", "will hear"], ["would", "would hear"], ["had", "had heard"]]), answer: "has",
          whyNot: {
            will: "That is <i>audiat</i>: the fear looks ahead.",
            would: "That is <i>audīret</i>, after a past fear.",
            had: "That is <i>audīvisset</i>, after a past fear."
          },
          clues: [
            { say: "“I am afraid” is now.", eliminates: "would" },
            { say: "It is too late to be quiet.", eliminates: "will" }
          ],
          why: "<i>Audīv-</i> is the perfect stem: it is over. After a present <i>vereor</i> stands the perfect subjunctive, <i>audīverit</i>." },
        { id: "c40-past-3", type: "choice", shuffle: true, gap: true, prompt: "“I am afraid that my friends <u>have gone away</u>.”" + GAP_PROMPT,
          words: [v("Timeō", "timeō", "I am afraid"), NEF(), n("amīcī", "nom", "amīcus", { g: "friends" }), P(T(sv("abierint", "abeō", "have gone away")), ".")],
          translation: "I am afraid that my friends <b>have gone away</b>.",
          options: forms(["abierint", "abeant", "abiērunt", "abībunt"]), answer: "abierint",
          whyNot: {
            abeant: "“Will go away”: then they are still here.",
            "abiērunt": "“They went away”, as a plain fact. A fear wants a subjunctive.",
            "abībunt": "A future. After <i>nē</i> Latin takes no future."
          },
          clues: [
            { say: "Their places are empty.", eliminates: "abeant" },
            { say: "No one is certain of it.", eliminates: "abiērunt" }
          ],
          why: "The perfect stem <i>abi-</i> with <b>-erint</b>: “have gone away”. The fear is now, and the going is over." },
        { id: "c40-past-4", type: "choice", shuffle: true, gap: true, prompt: "“<u>I was afraid</u> that the enemy would hear.”" + GAP_PROMPT,
          words: [T(v("Timuī", "timeō", "I was afraid")), NEF(), n("hostēs", "nom", "hostis", { g: "the enemy" }), P(sv("audīrent", "audiō", "would hear"), ".")],
          translation: "<b>I was afraid</b> that the enemy would hear.",
          options: forms(["Timuī", "Timeō", "Timēbō", "Timeam"]), answer: "Timuī",
          whyNot: {
            "Timeō": "After “I am afraid” it would be <i>audiant</i>.",
            "Timēbō": "“I will be afraid” looks ahead, and <i>audiant</i> would follow.",
            Timeam: "“Let me be afraid” is a wish, and no past."
          },
          clues: [
            { say: "“Would hear” does not follow “I am”.", eliminates: "Timeō" },
            { say: "It really was so.", eliminates: "Timeam" }
          ],
          why: "<i>Audīrent</i> is an imperfect subjunctive. It follows a past main verb: <i>timuī</i>, “I was afraid”." },
        { id: "c40-past-5", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Nauta", "nom", "nauta"), v("timuit", "timeō", "feared"), NEF(), n("nāvis", "nom", "nāvis"), P(T(vq("discessisset", "discēdō", "depart", "subjunctive")), ".")],
          translation: "The sailor feared that the ship <b>had departed</b>.",
          options: meanings([["had", "had departed"], ["would", "would depart"], ["has", "has departed"], ["will", "will depart"]]), answer: "had",
          whyNot: {
            would: "That is <i>discēderet</i>: the ship would still be there.",
            has: "That is <i>discesserit</i>, after a present fear.",
            will: "That is <i>discēdat</i>, after a present fear."
          },
          clues: [
            { say: "<i>Timuit</i> is past.", eliminates: "will" },
            { say: "He looked at the sea, and there was no ship.", eliminates: "would" }
          ],
          why: "<b>-isse-</b> is the sign of the pluperfect subjunctive. When the sailor was afraid, the ship was gone already." },
        { id: "c40-past-6", type: "choice", shuffle: true, gap: true, prompt: "“My mother was afraid that I <u>had fallen</u>.”" + GAP_PROMPT,
          words: [n("Māter", "nom", "māter"), v("timuit", "timeō", "was afraid"), NEF(), P(T(sv("cecidissem", "cadō", "I had fallen")), ".")],
          translation: "My mother was afraid that I <b>had fallen</b>.",
          options: forms(["cecidissem", "caderem", "cecideram", "cadam"]), answer: "cecidissem",
          whyNot: {
            caderem: "“Would fall”: then the fall was still to come.",
            cecideram: "“I had fallen”, as a plain fact. A fear wants a subjunctive.",
            cadam: "“Will fall” follows a present fear, and <i>timuit</i> is past."
          },
          clues: [
            { say: "It was over before she was afraid.", eliminates: "caderem" },
            { say: "Look at <i>timuit</i>.", eliminates: "cadam" }
          ],
          why: "The perfect stem, <b>-isse-</b> and <b>-m</b>: <i>cecidissem</i>. First the fall, then the fear: both are past." },
        { id: "c40-past-7", type: "choice", shuffle: true, prompt: "After <i>timēbam nē</i>: which form says “that they had come”?",
          options: forms(["vēnissent", "venīrent", "vēnerint", "vēnerant"]), answer: "vēnissent",
          whyNot: {
            "venīrent": "“That they would come”: then they were still on the road.",
            "vēnerint": "“That they have come”: this follows a present <i>timeō</i>.",
            "vēnerant": "“They had come”, as a plain fact: no subjunctive."
          },
          clues: [
            { say: "They were there already.", eliminates: "venīrent" },
            { say: "The fear is not of today.", eliminates: "vēnerint" }
          ],
          why: "The perfect infinitive <i>vēnisse</i> with <b>-nt</b> is the pluperfect subjunctive: the coming was over before the fear." },
        { id: "c40-past-8", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [v("Timuimus", "timeō", "we were afraid"), UTF(), n("amīcī", "nom", "amīcus", { g: "friends" }), P(T(vq("venīrent", "veniō", "come", "subjunctive")), ".")],
          translation: "We were afraid that our friends <b>would not come</b>.",
          options: meanings([["not", "would not come"], ["would", "would come"], ["will", "will not come"], ["had", "had not come"]]), answer: "not",
          whyNot: {
            would: "That is <i>nē venīrent</i>. After a fear <i>ut</i> has the “not” in it.",
            will: "That is <i>ut veniant</i>, after a present fear.",
            had: "That is <i>ut vēnissent</i>: the time for it was over."
          },
          clues: [
            { say: "<i>Timuimus</i> is past.", eliminates: "will" },
            { say: "The evening was still young.", eliminates: "had" }
          ],
          why: "<i>Timuimus</i> is past, so the imperfect <i>venīrent</i> follows: “would”. And <i>ut</i> brings the “not”." },
        { id: "c40-past-9", type: "choice", shuffle: true, gap: true, prompt: "“We feared <u>that</u> our daughter would <u>not</u> return.”" + WORD_PROMPT,
          words: [v("Timēbāmus", "timeō", "we feared"), T(UTF()), n("fīlia", "nom", "fīlia"), P(sv("redīret", "redeō", "would return"), ".")],
          translation: "We feared <b>that</b> our daughter would <b>not</b> return.",
          options: forms(["ut", "nē", "nōn", "cum"]), answer: "ut",
          whyNot: {
            "nē": "“That she would return”: but that is what we wished for.",
            "nōn": "<i>Nōn</i> has the “not”, but where is the “that”?",
            cum: "“When” or “since”: but the line says “that”."
          },
          clues: [
            { say: "What did we wish for?", eliminates: "nē" },
            { say: "It does not tell when we were afraid.", eliminates: "cum" }
          ],
          why: "In the past it is as in the present: after a fear “that … not” is <i>ut</i>. The wish was: may she return!" },
        { id: "c40-past-10", type: "sentence", shuffle: true, prompt: CLAUSE_PROMPT,
          words: [n("Fīlia", "nom", "fīlia"), dv("verēbātur", "vereor", "was afraid"), NEF(), pr("sōla", "nom", "sōlus", "alone"), P(T(vq("esset", "sum", "be", "subjunctive")), ".")],
          translation: "My daughter was afraid that she <b>would be</b> alone.",
          options: clauses4(), answer: "fear",
          whyNot: {
            purp: "For an aim she would have to do something first.",
            jnc: "For that someone would have to ask or tell her something.",
            res: "For that a <i>tam</i> or an <i>ita</i> would stand before it."
          },
          clues: [
            { say: "No word in the line says “so” or “so much”.", eliminates: "res" },
            { say: "Nobody else speaks in the line.", eliminates: "jnc" }
          ],
          why: "<i>Verēbātur</i> is <i>vereor</i> in the imperfect: “was afraid”. What she feared stands in a clause of fearing." },
        { id: "c40-past-11", type: "choice", shuffle: true, prompt: SAYS("Timeō nē errāverim"),
          options: meanings([["made", "I fear that I have made a mistake"], ["will", "I fear that I will make a mistake"], ["to", "I am afraid to make a mistake"], ["they", "I fear that they made a mistake"]]), answer: "made",
          whyNot: {
            will: "That is <i>nē errem</i>: the mistake is still to come.",
            to: "That is an infinitive: <i>timeō errāre</i>.",
            they: "“They” would be <i>errāverint</i>, with <b>-nt</b>."
          },
          clues: [
            { say: "Look at the stem, <i>errāv-</i>.", eliminates: "will" },
            { say: "The fear is about myself.", eliminates: "they" }
          ],
          why: "<i>Errāverim</i> is the perfect subjunctive: “I have made a mistake”. The fear is now, and the mistake is over." },
        { id: "c40-past-12", type: "choice", shuffle: true, gap: true, prompt: "“So often I was afraid that I <u>would sleep</u>.”" + GAP_PROMPT,
          words: [TOTIENS("Totiēns"), v("timuī", "timeō", "I was afraid"), NEF(), P(T(sv("dormīrem", "dormiō", "I would sleep")), ".")],
          translation: "So often I was afraid that I <b>would sleep</b>.",
          options: forms(["dormīrem", "dormiam", "dormiēbam", "dormīvī"]), answer: "dormīrem",
          whyNot: {
            dormiam: "“That I will sleep” follows <i>timeō</i>.",
            "dormiēbam": "“I was sleeping”: a plain fact, and no subjunctive.",
            "dormīvī": "“I slept.” A fear wants a subjunctive."
          },
          clues: [
            { say: "My eyes were open.", eliminates: "dormiēbam" },
            { say: "<i>Timuī</i> is past.", eliminates: "dormiam" }
          ],
          why: "<i>Dormīre</i> with an <b>-m</b> is the imperfect subjunctive: “that I would sleep”. And <i>totiēns</i> is “so often”." },
        { id: "c40-past-13", type: "sentence", shuffle: true, prompt: UT_PROMPT,
          words: [v("Metuēbam", "metuō", "I was afraid"), T(UTQF()), n("mētam", "acc", "mēta", { g: "goal" }), P(sv("vidērem", "videō", "I would see"), ".")],
          translation: "I was afraid <b>that</b> I would <b>not</b> see the goal.",
          options: utms(), answer: "ufear",
          whyNot: {
            upurp: "“I was afraid in order to see”? Nobody is afraid with an aim.",
            ures: "No “so” stands before it.",
            uas: "Then the verb would be the plain <i>vidēbam</i>."
          },
          clues: [
            { say: "<i>Vidērem</i> is no plain fact.", eliminates: "uas" },
            { say: "There is no <i>tam</i> and no <i>ita</i>.", eliminates: "ures" }
          ],
          why: "After <i>metuēbam</i>, a verb of fearing, <i>ut</i> is “that … not”, in the past just as in the present." },
        { id: "c40-past-14", type: "choice", shuffle: true, prompt: "“I was afraid that they had seen us.” Say it in Latin.",
          options: forms(["Timēbam nē nōs vīdissent", "Timēbam nē nōs vidērent", "Timeō nē nōs vīderint", "Timēbam ut nōs vidērent"]), answer: "Timēbam nē nōs vīdissent",
          whyNot: {
            "Timēbam nē nōs vidērent": "“That they would see us”: then it was still to come.",
            "Timeō nē nōs vīderint": "“I am afraid that they have seen us”: a fear of today.",
            "Timēbam ut nōs vidērent": "“That they would not see us”: <i>ut</i> has a “not” in it."
          },
          clues: [
            { say: "The fear is past.", eliminates: "Timeō nē nōs vīderint" },
            { say: "They had looked at us already.", eliminates: "Timēbam nē nōs vidērent" }
          ],
          why: "A past fear, <i>timēbam</i>, and before it the seeing: the pluperfect subjunctive, <i>vīdissent</i>." }
      ]
    },
    /* 8 ------------------------------------------------------------------ */
    {
      id: "c40-four", n: 8, title: "Four Clauses with nē and ut", notebook: "c40-clauses",
      blurb: "The word before the clause tells what nē and ut mean.",
      briefing: [
        { mood: "wave", say: "<i>Nē</i> and <i>ut</i> open four kinds of clause, and a subjunctive follows every time. So how do we tell them apart?" },
        { mood: "search", say: "Look at what stands before them. A deed with an aim makes a purpose: <i>ut</i> is “to”, <i>nē</i> is “so that … not”." },
        { mood: "think", say: "A word of asking or telling, like <i>imperō</i> or <i>rogō</i>, makes a jussive noun clause: <i>ut</i> is “to”, <i>nē</i> is “not to”." },
        { mood: "think", say: "A word for “so”, like <i>tam</i> or <i>ita</i>, makes a result: <i>ut</i> is “that”. A result says “not” with <i>nōn</i>: <i>ut nōn</i>." },
        { mood: "think", say: "And after <i>timeō</i>, <i>metuō</i> and <i>vereor</i> it all turns around: <i>nē</i> is “that”, and <i>ut</i> is “that … not”." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "legō ut discam: I read to learn" },
          { k: "verb", text: "rogō nē eās: I ask you (sg.) not to go" },
          { k: "verb", text: "tantus ut timeam: so great that I am afraid" },
          { k: "verb", text: "timeō nē eās: … that you (sg.) will go" },
          { k: "verb", text: "timeō ut eās: … that you (sg.) will not go" }
        ]
      },
      questions: [
        { id: "c40-four-1", type: "sentence", shuffle: true, prompt: CLAUSE_PROMPT,
          words: [n("Cīvēs", "nom", "cīvis", { g: "citizens" }), v("timent", "timeō", "fear"), NEQF(), n("rēx", "nom", "rēx"), P(T(vq("veniat", "veniō", "come", "subjunctive")), ".")],
          translation: "The citizens fear that the king <b>will come</b>.",
          options: clauses4(), answer: "fear",
          whyNot: {
            purp: "Nothing is done here with an aim.",
            jnc: "No one asks or tells the king to come.",
            res: "No word for “so” stands before it."
          },
          clues: [
            { say: "There is no <i>tam</i> and no <i>ita</i>.", eliminates: "res" },
            { say: "No one gives an order.", eliminates: "jnc" }
          ],
          why: "Look before the clause: <i>timent</i>. After a word of fearing, <i>nē</i> with a subjunctive says what someone is afraid of." },
        { id: "c40-four-2", type: "choice", shuffle: true, gap: true, prompt: "“I am afraid <u>that</u> the gate is open.”" + WORD_PROMPT,
          words: [v("Timeō", "timeō", "I am afraid"), T(NEF()), n("porta", "nom", "porta"), P(sv("pateat", "pateō", "is open"), ".")],
          translation: "I am afraid <b>that</b> the gate is open.",
          options: forms(["nē", "ut", "num", "quod"]), answer: "nē",
          whyNot: {
            ut: "<i>Timeō ut pateat</i> is “I am afraid that it is not open”.",
            num: "<i>Num</i> is “whether” and follows a verb of asking.",
            quod: "“Because it is open” would be <i>quod patet</i>."
          },
          clues: [
            { say: "The English has no “not”.", eliminates: "ut" },
            { say: "No one asks anything.", eliminates: "num" }
          ],
          why: "After a word of fearing it all turns around: “that” is <i>nē</i>, and “that … not” is <i>ut</i>." },
        { id: "c40-four-3", type: "sentence", shuffle: true, prompt: UT_PROMPT,
          words: [n("Discipulī", "nom", "discipulus", { g: "students" }), v("veniunt", "veniō", "come"), T(UTQF()), P(sv("discant", "discō", "they may learn"), ".")],
          translation: "The students come <b>to</b> learn.",
          options: utms(), answer: "upurp",
          whyNot: {
            ufear: "No one is afraid. They come, and that is a deed.",
            ures: "There is no word for “so” before it.",
            uas: "“As they learn” would have <i>discunt</i>."
          },
          clues: [
            { say: "The verb is a subjunctive.", eliminates: "uas" },
            { say: "The main verb is <i>veniunt</i>.", eliminates: "ufear" }
          ],
          why: "They come with an aim, and the clause names it. After a deed with an aim <i>ut</i> is “to” or “so that”." },
        { id: "c40-four-4", type: "sentence", shuffle: true, prompt: NE_PROMPT,
          words: [n("Dominus", "nom", "dominus"), n("fīliam", "acc", "fīlia"), v("monet", "moneō", "warns"), T(NEQF()), P(sv("currat", "currō", "she should run"), ".")],
          translation: "The master warns his daughter <b>not to</b> run.",
          options: nes(), answer: "njnc",
          whyNot: {
            nfear: "<i>Monet</i> is “warns”. It is no word of fearing.",
            npurp: "The clause says what the warning is, and not what it is for.",
            neven: "“Not … even” has <i>quidem</i> after it."
          },
          clues: [
            { say: "The line has no <i>quidem</i>.", eliminates: "neven" },
            { say: "The master says something.", eliminates: "nfear" }
          ],
          why: "<i>Moneō</i> tells someone what to do or what not to do. After it <i>nē</i> is “not to”." },
        { id: "c40-four-5", type: "choice", shuffle: true, gap: true, prompt: "“My father fears <u>that</u> I do <u>not</u> work.”" + WORD_PROMPT,
          words: [n("Pater", "nom", "pater"), dv("verētur", "vereor", "fears"), T(UTF()), P(sv("labōrem", "labōrō", "I work"), ".")],
          translation: "My father fears <b>that</b> I do <b>not</b> work.",
          options: forms(["ut", "nē", "nōn", "quod"]), answer: "ut",
          whyNot: {
            "nē": "<i>Verētur nē labōrem</i> is “he fears that I work”.",
            "nōn": "<i>Nōn</i> cannot open a clause.",
            quod: "“Because I work” would be <i>quod labōrō</i>."
          },
          clues: [
            { say: "He would like me to work.", eliminates: "nē" },
            { say: "The word must join two verbs.", eliminates: "nōn" }
          ],
          why: "After a word of fearing <i>ut</i> is “that … not”. It is the reverse of a purpose, where <i>nē</i> has the “not”." },
        { id: "c40-four-6", type: "sentence", shuffle: true, prompt: CLAUSE_PROMPT,
          words: [n("Cōnsul", "nom", "cōnsul"), TAM(), pr("iūstus", "nom", "iūstus", "just"), v("est", "sum", "is"), UTQF(), P(T(vq("amētur", "amō", "love", "passive subjunctive")), ".")],
          translation: "The consul is so just that he <b>is loved</b>.",
          options: clauses4(), answer: "res",
          whyNot: {
            fear: "No one is afraid of the consul.",
            purp: "To be loved is not his aim. It comes of his being just.",
            jnc: "No one is asked or told to love him."
          },
          clues: [
            { say: "The main verb is <i>est</i>.", eliminates: "fear" },
            { say: "Look at the word before <i>iūstus</i>.", eliminates: "purp" }
          ],
          why: "<i>Tam</i>, “so”, points to what comes of it: <i>ut amētur</i>, “that he is loved”. That is a result." },
        { id: "c40-four-7", type: "choice", shuffle: true, prompt: "“I am afraid that they will not answer.” Which line says it?",
          options: forms(["Vereor ut respondeant.", "Vereor nē respondeant.", "Rogō ut respondeant.", "Rogō nē respondeant."]), answer: "Vereor ut respondeant.",
          whyNot: {
            "Vereor nē respondeant.": "“I am afraid that they will answer”: the “not” is lost.",
            "Rogō ut respondeant.": "“I ask them to answer”: that is a request.",
            "Rogō nē respondeant.": "“I ask them not to answer”: that is a request."
          },
          clues: [
            { say: "No one is asked for anything.", eliminates: "Rogō ut respondeant." },
            { say: "After a word of fearing <i>nē</i> has no “not” in it.", eliminates: "Vereor nē respondeant." }
          ],
          why: "After <i>vereor</i> it is <i>ut</i> that says “that … not”. After <i>rogō</i> the same <i>ut</i> says “to”." },
        { id: "c40-four-8", type: "sentence", shuffle: true, prompt: NE_PROMPT,
          words: [v("Taceō", "taceō", "I am silent"), T(NEQF()), n("pater", "nom", "pater"), P(sv("audiat", "audiō", "may hear"), ".")],
          translation: "I am silent <b>so that</b> my father may <b>not</b> hear.",
          options: nes(), answer: "npurp",
          whyNot: {
            nfear: "I may be afraid, but the line does not say so.",
            njnc: "No one is asked or told anything.",
            neven: "There is no <i>quidem</i> for “not … even”."
          },
          clues: [
            { say: "I speak to no one.", eliminates: "njnc" },
            { say: "The main verb is <i>taceō</i>.", eliminates: "nfear" }
          ],
          why: "I am silent with an aim: he must not hear me. After a deed with an aim <i>nē</i> is “so that … not”." },
        { id: "c40-four-9", type: "sentence", shuffle: true, prompt: NE_PROMPT,
          words: [dv("Verentur", "vereor", "they are afraid"), T(NEQF()), n("cōnsul", "nom", "cōnsul"), pr("mē", "acc", "ego", "me"), P(sv("videat", "videō", "will see"), ".")],
          translation: "They are afraid <b>that</b> the consul will see me.",
          options: nes(), answer: "nfear",
          whyNot: {
            npurp: "They do nothing with an aim. They only feel something.",
            njnc: "No one asks or tells the consul anything.",
            neven: "“Not … even” would need a <i>quidem</i>."
          },
          clues: [
            { say: "The main verb tells a feeling.", eliminates: "npurp" },
            { say: "Look for a <i>quidem</i>. Is there one?", eliminates: "neven" }
          ],
          why: "After <i>vereor</i> the word <i>nē</i> has no “not” in it. It is simply “that”: the consul will see me, and that is what they are afraid of." },
        { id: "c40-four-10", type: "sentence", shuffle: true, prompt: UT_PROMPT,
          words: [QUIN(), v("metuō", "metuō", "I fear"), T(UTQF()), n("pāx", "nom", "pāx"), P(sv("maneat", "(re)maneō", "will remain"), ".")],
          translation: "In fact I fear <b>that</b> peace will <b>not</b> remain.",
          options: utms(), answer: "ufear",
          whyNot: {
            upurp: "I do nothing “in order to”. I only feel something.",
            ures: "No <i>tam</i>, <i>ita</i> or <i>tantus</i> stands before it.",
            uas: "“As it remains” would have <i>manet</i>."
          },
          clues: [
            { say: "<i>Maneat</i> is a subjunctive.", eliminates: "uas" },
            { say: "There is no “so” in the line.", eliminates: "ures" }
          ],
          why: "After <i>metuō</i> it turns around: <i>ut</i> is “that … not”. I want peace to remain, and I fear that it will not." },
        { id: "c40-four-11", type: "sentence", shuffle: true, prompt: CLAUSE_PROMPT,
          words: [v("Veniō", "veniō", "I come"), UTQF(), n("monumentum", "acc", "monumentum"), P(T(vq("videam", "videō", "see", "subjunctive")), ".")],
          translation: "I come <b>to see</b> the monument.",
          options: clauses4(), answer: "purp",
          whyNot: {
            fear: "Nothing in the line says that I am afraid.",
            jnc: "No one told me to come and see it.",
            res: "A result would need a <i>tam</i> or an <i>ita</i>."
          },
          clues: [
            { say: "I do it of my own will.", eliminates: "jnc" },
            { say: "You will find no <i>tam</i> in the line.", eliminates: "res" }
          ],
          why: "Why do I come? To see the monument. After a deed with an aim comes a purpose clause: <i>ut videam</i>." },
        { id: "c40-four-12", type: "choice", shuffle: true, prompt: "“The law is so harsh that it does not please.” Which is right?",
          options: forms(["tam dūra ut nōn placeat", "tam dūra nē placeat", "tam dūra ut nōn placet", "tam dūra ut placeat"]), answer: "tam dūra ut nōn placeat",
          whyNot: {
            "tam dūra nē placeat": "<i>Nē</i> says “not” in a purpose. After <i>tam</i> comes a result.",
            "tam dūra ut nōn placet": "A result has a subjunctive, and <i>placet</i> is an indicative.",
            "tam dūra ut placeat": "“So harsh that it pleases”: the “not” is lost."
          },
          clues: [
            { say: "Look at the mood of the verb.", eliminates: "tam dūra ut nōn placet" },
            { say: "The English has a “not”.", eliminates: "tam dūra ut placeat" }
          ],
          why: "A result keeps its <i>ut</i> and says “not” with <i>nōn</i>: <i>tam dūra ut nōn placeat</i>." },
        { id: "c40-four-13", type: "sentence", shuffle: true, prompt: UT_PROMPT,
          words: [n("Puer", "nom", "puer"), ITA(), v("currit", "currō", "runs"), T(UTQF()), P(sv("cadat", "cadō", "falls"), ".")],
          translation: "The boy runs in such a way <b>that</b> he falls.",
          options: utms(), answer: "ures",
          whyNot: {
            ufear: "No one is afraid here.",
            upurp: "Does he run in order to fall? No, it only happens.",
            uas: "“As he falls” would have <i>cadit</i>."
          },
          clues: [
            { say: "The main verb is <i>currit</i>.", eliminates: "ufear" },
            { say: "Who would want to fall?", eliminates: "upurp" }
          ],
          why: "<i>Ita</i>, “so, in such a way”, stands before the clause. So <i>ut</i> is “that” and tells what comes of it: a result." },
        { id: "c40-four-14", type: "sentence", shuffle: true, prompt: CLAUSE_PROMPT,
          words: [POSTREMUM("Postrēmum"), pr("tē", "acc", "tū", "you (sg.)"), dv("hortor", "hortor", "I urge"), UTQF(), P(T(vq("legās", "legō", "read", "subjunctive")), ".")],
          translation: "Finally I urge you (sg.) <b>to read</b>.",
          options: clauses4(), answer: "jnc",
          whyNot: {
            fear: "<i>Hortor</i> is “I urge”. It is no word of fearing.",
            purp: "The clause tells what I urge, and not what I urge it for.",
            res: "<i>Postrēmum</i> is “finally”. No word for “so” is there."
          },
          clues: [
            { say: "You will not find a “so” in the line.", eliminates: "res" },
            { say: "The main verb is <i>hortor</i>.", eliminates: "fear" }
          ],
          why: "<i>Hortor</i> wants someone to do something. What to do stands in a jussive noun clause: <i>ut legās</i>." }
      ]
    },
    /* 9 ------------------------------------------------------------------ */
    {
      id: "c40-gen", n: 9, title: "Fēmina magnae sapientiae", notebook: "c40-description",
      blurb: "A genitive and its adjective tell what kind of person it is.",
      briefing: [
        { mood: "wave", say: "How do you say what kind of person someone is? One adjective can do it: <i>fēmina sapiēns</i>, “a wise woman”." },
        { mood: "think", say: "Or take a noun with its adjective, both in the genitive: <i>fēmina magnae sapientiae</i>, “a woman of great wisdom”." },
        { mood: "search", say: "The noun never stands alone. English may say “a man of courage”. Latin wants an adjective with it: <i>vir magnae virtūtis</i>." },
        { mood: "think", say: "With a number the genitive gives the measure: <i>puer novem annōrum</i> is a boy of nine years, <i>iter trium diērum</i> a journey of three days." },
        { mood: "think", say: "Other genitives tell whose it is (<i>liber rēgis</i>), part of what (<i>pars urbis</i>), or what someone loves (<i>amor glōriae</i>)." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "gen", text: "fēmina magnae sapientiae: of great wisdom" },
          { k: "gen", text: "puer novem annōrum: nine years old" },
          { k: "gen", text: "liber rēgis: the king’s book" },
          { k: "gen", text: "pars urbis: part of the city" },
          { k: "gen", text: "amor glōriae: love of glory" }
        ]
      },
      questions: [
        { id: "c40-gen-1", type: "sentence", shuffle: true, prompt: TELL_PROMPT,
          words: [n("Fēmina", "nom", "fēmina"), A(pr("magnae", "gen", "magnus", "great"), "sapientiae"), T(DSC(n("sapientiae", "gen", "sapientia"))), P(v("est", "sum", "is"), ".")],
          translation: "The woman is of great <b>wisdom</b>.",
          options: gens(), answer: "gkind",
          whyNot: {
            gwhose: "Wisdom does not own her. It is something she has.",
            gpart: "Nobody is picked out of a larger group.",
            gdeed: "“Love of wisdom” would need a word like <i>amor</i>."
          },
          clues: [
            { say: "Can wisdom own a woman?", eliminates: "gwhose" },
            { say: "No word like “love” or “fear” is there.", eliminates: "gdeed" }
          ],
          why: "<i>Magnae sapientiae</i> is a genitive with its adjective. It tells what kind of woman she is: a very wise one." },
        { id: "c40-gen-2", type: "choice", shuffle: true, gap: true, prompt: "“The general was of great <u>courage</u>.”" + GAP_PROMPT,
          words: [n("Imperātor", "nom", "imperātor"), A(pr("magnae", "gen", "magnus", "great"), "virtūtis"), T(DSC(n("virtūtis", "gen", "virtūs"))), P(v("erat", "sum", "was"), ".")],
          translation: "The general was of great <b>courage</b>.",
          options: forms(["virtūtis", "virtūte", "virtūtem", "virtūs"]), answer: "virtūtis",
          whyNot: {
            "virtūte": "<i>Virtūte</i> needs <i>magnā</i> beside it. The line has <i>magnae</i>.",
            "virtūtem": "That is an object, and <i>erat</i> takes none.",
            "virtūs": "That is “courage” as the subject. The subject is <i>imperātor</i>."
          },
          clues: [
            { say: "The line has its subject.", eliminates: "virtūs" },
            { say: "Look at the ending of <i>magnae</i>.", eliminates: "virtūte" }
          ],
          why: "<i>Magnae</i> is a genitive here, so its noun is one too: <i>magnae virtūtis</i>, “of great courage”." },
        { id: "c40-gen-3", type: "choice", shuffle: true, gap: true, prompt: "“I saw a boy of nine <u>years</u>.”" + GAP_PROMPT,
          words: [n("Puerum", "acc", "puer"), A(pr("novem", "gen", "novem", "nine"), "annōrum"), T(DSC(n("annōrum", "gen", "annus", { g: "years" }))), P(v("vīdī", "videō", "I saw"), ".")],
          translation: "I saw a boy of nine <b>years</b>.",
          options: forms(["annōrum", "annōs", "annīs", "annī"]), answer: "annōrum",
          whyNot: {
            "annōs": "“For nine years I saw a boy”: that tells how long.",
            "annīs": "“Within nine years I saw a boy”: that tells when.",
            "annī": "“Nine years” as the subject? The subject is “I”."
          },
          clues: [
            { say: "The boy is nine years old.", eliminates: "annōs" },
            { say: "Who saw someone? Look at <i>vīdī</i>.", eliminates: "annī" }
          ],
          why: "Measure and number stand in the genitive: <i>puer novem annōrum</i> is a boy nine years old. <i>Novem</i> itself never changes." },
        { id: "c40-gen-4", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Virgō", "nom", "virgō"), A(pr("magnī", "gen", "magnus", "great"), "ingeniī"), T(DSC(n("ingeniī", "gen", "ingenium"))), P(v("vēnit", "veniō", "came"), ".")],
          translation: "A maiden of great <b>talent</b> came.",
          options: cases(["gen", "dat", "acc", "abl"]), answer: "gen",
          whyNot: {
            dat: "The dative is <i>ingeniō</i>.",
            acc: "The accusative is <i>ingenium</i>, and <i>vēnit</i> has no object.",
            abl: "The ablative is <i>ingeniō</i>, and then she would have <i>magnō</i>."
          },
          clues: [
            { say: "Someone came. That verb has no object.", eliminates: "acc" },
            { say: "Nothing is given to anyone.", eliminates: "dat" }
          ],
          why: "<i>Ingeniī</i> with two i’s is the genitive of <i>ingenium</i>. With <i>magnī</i> it tells what kind of maiden came." },
        { id: "c40-gen-5", type: "sentence", shuffle: true, prompt: TELL_PROMPT,
          words: [n("Monumentum", "acc", "monumentum"), T(n("imperātōris", "gen", "imperātor")), P(v("vidēmus", "videō", "we see"), ".")],
          translation: "We see the <b>general’s</b> monument.",
          options: gens(), answer: "gwhose",
          whyNot: {
            gkind: "For that it needs an adjective: “of great …”. It stands alone.",
            gpart: "The line has no word like “part” or “many”.",
            gdeed: "Nobody loves or fears anyone in this line."
          },
          clues: [
            { say: "It has no adjective beside it.", eliminates: "gkind" },
            { say: "It names one person, not a group.", eliminates: "gpart" }
          ],
          why: "The monument belongs to the general. A person in the genitive, with no adjective, usually tells whose something is." },
        { id: "c40-gen-6", type: "choice", shuffle: true, gap: true, prompt: "“It was a journey of a few <u>days</u>.”" + GAP_PROMPT,
          words: [n("Iter", "nom", "iter"), A(pr("paucōrum", "gen", "paucī", "a few"), "diērum"), T(DSC(n("diērum", "gen", "diēs", { g: "days" }))), P(v("erat", "sum", "it was"), ".")],
          translation: "It was a journey of a few <b>days</b>.",
          options: forms(["diērum", "diēs", "diēbus", "diem"]), answer: "diērum",
          whyNot: {
            "diēs": "<i>Diēs</i> is a subject or an object, and <i>paucōrum</i> is neither.",
            "diēbus": "<i>Diēbus</i> would need <i>paucīs</i> beside it.",
            diem: "That is one day, and <i>paucōrum</i> is a plural."
          },
          clues: [
            { say: "There was more than one of them.", eliminates: "diem" },
            { say: "Look at the ending <b>-ōrum</b>.", eliminates: "diēbus" }
          ],
          why: "<i>Paucōrum</i> is a genitive plural, so <i>diērum</i>. How long was the journey? The genitive gives the measure." },
        { id: "c40-gen-7", type: "sentence", shuffle: true, prompt: TELL_PROMPT,
          words: [n("Puella", "nom", "puella"), n("partem", "acc", "pars", { g: "part" }), T(n("librī", "gen", "liber")), P(v("lēgit", "legō", "has read"), ".")],
          translation: "The girl read part of the <b>book</b>.",
          options: gens(), answer: "gpart",
          whyNot: {
            gwhose: "A book owns nothing. It is the whole, and she read a part.",
            gkind: "It has no adjective, and it describes no person.",
            gdeed: "Nobody loves or fears the book here."
          },
          clues: [
            { say: "Can a book own something?", eliminates: "gwhose" },
            { say: "It has no adjective beside it.", eliminates: "gkind" }
          ],
          why: "<i>Partem</i> makes you ask: a part of what? The whole stands in the genitive, <i>librī</i>." },
        { id: "c40-gen-8", type: "sentence", shuffle: true, prompt: TELL_PROMPT,
          words: [n("Amor", "nom", "amor"), T(n("glōriae", "gen", "glōria")), n("imperātōrem", "acc", "imperātor"), P(v("movet", "moveō", "moves"), ".")],
          translation: "Love of <b>glory</b> moves the general.",
          options: gens(), answer: "gdeed",
          whyNot: {
            gwhose: "Glory loves nobody here. Glory is what is loved.",
            gkind: "It has no adjective, and it describes no person.",
            gpart: "Love is no part of glory."
          },
          clues: [
            { say: "Who loves? The general does.", eliminates: "gwhose" },
            { say: "Nothing is cut into parts.", eliminates: "gpart" }
          ],
          why: "In <i>amor</i> hides a verb: someone loves. What does the general love? Glory. That stands in the genitive." },
        { id: "c40-gen-9", type: "choice", shuffle: true, prompt: SAYS("Puella decem annōrum"),
          options: meanings([["old", "a girl ten years old"], ["long", "a girl, for ten years"], ["ago", "a girl, ten years ago"], ["ten", "ten girls, for one year"]]), answer: "old",
          whyNot: {
            long: "“For ten years” tells how long: <i>decem annōs</i>.",
            ago: "“Ten years ago” tells when. A genitive tells what kind.",
            ten: "There is one girl: <i>puella</i>. The years are ten."
          },
          clues: [
            { say: "<i>Puella</i> is a singular.", eliminates: "ten" },
            { say: "<i>Annōrum</i> is no accusative.", eliminates: "long" }
          ],
          why: "A number and its noun in the genitive give the measure. For a person that is the age: a girl of ten years." },
        { id: "c40-gen-10", type: "choice", shuffle: true, gap: true, prompt: "“It is a duty of great <u>toil</u>.”" + GAP_PROMPT,
          words: [n("Officium", "nom", "officium"), A(pr("magnī", "gen", "magnus", "great"), "labōris"), T(DSC(n("labōris", "gen", "labor"))), P(v("est", "sum", "it is"), ".")],
          translation: "It is a duty of great <b>toil</b>.",
          options: forms(["labōris", "labōre", "labōrem", "labōrum"]), answer: "labōris",
          whyNot: {
            "labōre": "<i>Labōre</i> would need <i>magnō</i> beside it.",
            "labōrem": "That is an object, and <i>est</i> takes none.",
            "labōrum": "That is a plural, and <i>magnī</i> is no genitive plural."
          },
          clues: [
            { say: "Look at the ending of <i>magnī</i>.", eliminates: "labōre" },
            { say: "“Is” has no object.", eliminates: "labōrem" }
          ],
          why: "<i>Magnī</i> is a genitive singular, and so is <i>labōris</i>. Things can be described like that too, not only people." },
        { id: "c40-gen-11", type: "sentence", shuffle: true, prompt: WORDEN_PROMPT,
          words: [n("Rēx", "nom", "rēx"), A(pr("magnārum", "gen", "magnus", "great"), "opum"), T(DSC(n("opum", "gen", "opēs"))), P(v("erat", "sum", "was"), ".")],
          translation: "The king was of great <b>wealth</b>.",
          options: meanings([["of", "of … wealth"], ["by", "by … wealth"], ["work", "of … works"], ["obj", "wealth, as the object"]]), answer: "of",
          whyNot: {
            by: "“By wealth” is <i>opibus</i>.",
            work: "That is <i>opus</i>, and its genitive plural is <i>operum</i>.",
            obj: "As the object it is <i>opēs</i>, and <i>erat</i> has no object."
          },
          clues: [
            { say: "“Was” has no object.", eliminates: "obj" },
            { say: "Look at its adjective: <b>-ārum</b>.", eliminates: "by" }
          ],
          why: "<i>Opēs</i>, “wealth”, stands in the plural. Its genitive is <i>opum</i>, and with <i>magnārum</i> it says: he was very rich." },
        { id: "c40-gen-12", type: "choice", shuffle: true, gap: true, prompt: "“The judge is of a <u>just</u> spirit.”" + GAP_PROMPT,
          words: [n("Iūdex", "nom", "iūdex"), T(A(pr("iūstī", "gen", "iūstus", "just"), "animī")), DSC(n("animī", "gen", "animus")), P(v("est", "sum", "is"), ".")],
          translation: "The judge is of a <b>just</b> spirit.",
          options: forms(["iūstī", "iūstō", "iūstum", "iūstae"]), answer: "iūstī",
          whyNot: {
            "iūstō": "<i>Iūstō</i> would need <i>animō</i>.",
            "iūstum": "That is an accusative, and <i>animī</i> is none.",
            "iūstae": "That is feminine, and <i>animus</i> is masculine."
          },
          clues: [
            { say: "Is <i>animus</i> a feminine noun?", eliminates: "iūstae" },
            { say: "Look at the ending of the noun.", eliminates: "iūstō" }
          ],
          why: "The adjective takes the case of its noun: <i>animī</i> is a genitive, so <i>iūstī</i>. The judge has a just spirit." },
        { id: "c40-gen-13", type: "choice", shuffle: true, prompt: "Why is <i>fēmina sapientiae</i> not enough for “a woman of wisdom”?",
          options: meanings([["pair", "It has no adjective"], ["deed", "It has no verb"], ["form", "Its case is wrong"], ["count", "It must be a plural"]]), answer: "pair",
          whyNot: {
            deed: "A description needs no verb of its own.",
            form: "The case is right: a genitive can tell what kind.",
            count: "One woman, one wisdom: a singular is fine."
          },
          clues: [
            { say: "<i>Puer novem annōrum</i> has no verb either.", eliminates: "deed" },
            { say: "How many women are there?", eliminates: "count" }
          ],
          why: "Latin tells what kind with two words, the noun and its adjective: <i>fēmina magnae sapientiae</i>. Or it says <i>fēmina sapiēns</i>." },
        { id: "c40-gen-14", type: "choice", shuffle: true, prompt: "Which genitive tells what kind of person someone is?",
          options: forms(["puer magnī ingeniī", "liber puerī", "pars puerōrum", "amor puerī"]), answer: "puer magnī ingeniī",
          whyNot: {
            "liber puerī": "That tells whose book it is.",
            "pars puerōrum": "That is a part of a group.",
            "amor puerī": "That is love: the boy’s, or someone’s for him."
          },
          clues: [
            { say: "A book is no person.", eliminates: "liber puerī" },
            { say: "A part needs a whole.", eliminates: "pars puerōrum" }
          ],
          why: "Only this genitive has its adjective, <i>magnī</i>. It describes the boy: he has great talent." }
      ]
    },
    /* 10 ------------------------------------------------------------------ */
    {
      id: "c40-abl", n: 10, title: "Puer parvō nāsō", notebook: "c40-description",
      blurb: "What someone looks like: a noun with its adjective.",
      briefing: [
        { mood: "wave", say: "Now a witness describes someone: a boy with a small nose, a girl with large eyes. A detective lives on that." },
        { mood: "think", say: "This “with” is no tool and no company, and it needs no <i>cum</i>. The noun and its adjective stand in the ablative: <i>puer parvō nāsō</i>." },
        { mood: "think", say: "For the body and the looks the ablative is usual. For a quality both are good: <i>magnae sapientiae</i> and <i>magnā sapientiā</i>." },
        { mood: "search", say: "Here too the adjective must be there. “A boy with a nose”: that could be any boy." },
        { mood: "think", say: "Other ablatives tell with what (<i>manū</i>), how (<i>magnā cum cūrā</i>) or than what (<i>saxō gravior</i>). Ask what the word is there for." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "abl", text: "puer parvō nāsō: with a small nose" },
          { k: "abl", text: "magnā sapientiā: of great wisdom" },
          { k: "gen", text: "magnae sapientiae: of great wisdom" },
          { k: "abl", text: "manū tenet: holds with the hand" },
          { k: "abl", text: "saxō gravior: heavier than a rock" }
        ]
      },
      questions: [
        { id: "c40-abl-1", type: "sentence", shuffle: true, prompt: TELL_PROMPT,
          words: [n("Puer", "nom", "puer"), A(pr("parvō", "abl", "parvus", "small"), "nāsō"), T(DSC(n("nāsō", "abl", "nāsus"))), P(v("vēnit", "veniō", "came"), ".")],
          translation: "A boy with a small <b>nose</b> came.",
          options: abls(), answer: "akind",
          whyNot: {
            atool: "Nobody comes by means of a nose.",
            ahow: "A nose is no way of coming, like “with great care”.",
            athan: "Nothing is compared: there is no “more” and no “-er”."
          },
          clues: [
            { say: "Is the nose a tool here?", eliminates: "atool" },
            { say: "Look for a “more” or an “-er”.", eliminates: "athan" }
          ],
          why: "<i>Parvō nāsō</i>, a noun with its adjective in the ablative, tells what the boy looks like." },
        { id: "c40-abl-2", type: "choice", shuffle: true, gap: true, prompt: "“I see a girl with large <u>eyes</u>.”" + GAP_PROMPT,
          words: [n("Puellam", "acc", "puella"), A(pr("magnīs", "abl", "magnus", "large"), "oculīs"), T(DSC(n("oculīs", "abl", "oculus", { g: "eyes" }))), P(v("videō", "videō", "I see"), ".")],
          translation: "I see a girl with large <b>eyes</b>.",
          options: forms(["oculīs", "oculōs", "oculōrum", "oculī"]), answer: "oculīs",
          whyNot: {
            "oculōs": "That is a second object, and <i>magnīs</i> does not fit it.",
            "oculōrum": "<i>Oculōrum</i> would need <i>magnōrum</i> beside it.",
            "oculī": "“Eyes” as the subject? The subject is “I”."
          },
          clues: [
            { say: "Who sees? Look at <i>videō</i>.", eliminates: "oculī" },
            { say: "Look at the ending of <i>magnīs</i>.", eliminates: "oculōs" }
          ],
          why: "What someone looks like stands in the ablative, and <i>magnīs</i> shows it: <i>puella magnīs oculīs</i>." },
        { id: "c40-abl-3", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Senex", "nom", "senex"), A(pr("gravī", "abl", "gravis", "serious"), "vultū"), T(DSC(n("vultū", "abl", "vultus"))), P(v("tacet", "taceō", "is silent"), ".")],
          translation: "The old man with the serious <b>face</b> is silent.",
          options: cases(["abl", "dat", "acc", "gen"]), answer: "abl",
          whyNot: {
            dat: "The dative is <i>vultuī</i>.",
            acc: "The accusative is <i>vultum</i>, and <i>tacet</i> has no object.",
            gen: "The genitive is <i>vultūs</i>."
          },
          clues: [
            { say: "Nothing is given to a face.", eliminates: "dat" },
            { say: "Someone is silent. That verb has no object.", eliminates: "acc" }
          ],
          why: "<i>Vultus</i> is of the fourth declension, and its ablative is <i>vultū</i>. With <i>gravī</i> it tells what the old man looks like." },
        { id: "c40-abl-4", type: "choice", shuffle: true, gap: true, prompt: "“The maiden had <u>long</u> fingers.”" + GAP_PROMPT,
          words: [n("Virgō", "nom", "virgō"), T(A(pr("longīs", "abl", "longus", "long"), "digitīs")), DSC(n("digitīs", "abl", "digitus", { g: "fingers" })), P(v("erat", "sum", "was"), ".")],
          translation: "The maiden had <b>long</b> fingers.",
          options: forms(["longīs", "longōs", "longōrum", "longō"]), answer: "longīs",
          whyNot: {
            "longōs": "That is an accusative, and <i>digitīs</i> is none.",
            "longōrum": "<i>Longōrum</i> would need <i>digitōrum</i>.",
            "longō": "That is a singular, and <i>digitīs</i> is a plural."
          },
          clues: [
            { say: "It is more than one finger.", eliminates: "longō" },
            { say: "Look at the ending of the noun.", eliminates: "longōrum" }
          ],
          why: "“She was with long fingers”: Latin says it with <i>esse</i> and an ablative where English says “she had”." },
        { id: "c40-abl-5", type: "sentence", shuffle: true, prompt: TELL_PROMPT,
          words: [n("Puella", "nom", "puella"), TOT("tot"), n("saxa", "acc", "saxum", { g: "rocks" }), T(n("manū", "abl", "manus")), P(v("tenet", "teneō", "holds"), ".")],
          translation: "The girl holds so many rocks with her <b>hand</b>.",
          options: abls(), answer: "atool",
          whyNot: {
            akind: "It has no adjective, and it does not say what the girl looks like.",
            ahow: "A hand is no way of doing it, like “with great care”.",
            athan: "<i>Tot</i> is “so many”. Nothing is compared."
          },
          clues: [
            { say: "It has no adjective beside it.", eliminates: "akind" },
            { say: "Look for a “more” or an “-er”.", eliminates: "athan" }
          ],
          why: "The hand does the holding. That is a means: an ablative with no <i>cum</i>, and here with no adjective." },
        { id: "c40-abl-6", type: "choice", shuffle: true, gap: true, prompt: "“The woman is of great <u>wisdom</u>.”" + GAP_PROMPT,
          words: [n("Mulier", "nom", "mulier"), A(pr("magnā", "abl", "magnus", "great"), "sapientiā"), T(DSC(n("sapientiā", "abl", "sapientia"))), P(v("est", "sum", "is"), ".")],
          translation: "The woman is of great <b>wisdom</b>.",
          options: forms(["sapientiā", "sapientiae", "sapientiam", "sapientiās"]), answer: "sapientiā",
          whyNot: {
            sapientiae: "<i>Magnae sapientiae</i> says the same, but this line has <i>magnā</i>.",
            sapientiam: "That is an object, and <i>est</i> takes none.",
            "sapientiās": "That is a plural, and <i>magnā</i> is a singular."
          },
          clues: [
            { say: "Look at the long <b>-ā</b> of <i>magnā</i>.", eliminates: "sapientiae" },
            { say: "“Is” has no object.", eliminates: "sapientiam" }
          ],
          why: "<i>Magnā</i> is an ablative, so <i>sapientiā</i>. For a quality like this both the genitive and the ablative are good Latin." },
        { id: "c40-abl-7", type: "sentence", shuffle: true, prompt: TELL_PROMPT,
          words: [n("Philosophus", "nom", "philosophus"), A(pr("magnā", "abl", "magnus", "great"), "cūrā"), CUM("cum"), T(AFTER(n("cūrā", "abl", "cūra"), "cum")), P(v("legit", "legō", "reads"), ".")],
          translation: "The philosopher reads with great <b>care</b>.",
          options: abls(), answer: "ahow",
          whyNot: {
            akind: "It does not say what he looks like. It says how he reads.",
            atool: "A tool takes no <i>cum</i>.",
            athan: "Nothing is compared: there is no “more” and no “-er”."
          },
          clues: [
            { say: "There is a <i>cum</i> in the line.", eliminates: "atool" },
            { say: "Does it tell about his looks?", eliminates: "akind" }
          ],
          why: "“How does he read?” “With great care.” For the way something is done Latin has <i>cum</i>, or an adjective, or both, as here." },
        { id: "c40-abl-8", type: "sentence", shuffle: true, prompt: TELL_PROMPT,
          words: [n("Caput", "nom", "caput", { g: "head" }), A(pr("meum", "nom", "meus", "my"), "Caput"), T(n("saxō", "abl", "saxum")), A(pr("gravius", "nom", "gravis", "heavier"), "Caput"), P(v("est", "sum", "is"), ".")],
          translation: "My head is heavier than a <b>rock</b>.",
          options: abls(), answer: "athan",
          whyNot: {
            akind: "<i>Gravius</i> does not go with <i>saxō</i>. It goes with <i>caput</i>.",
            atool: "Nobody does anything with the rock.",
            ahow: "It does not say how something is done."
          },
          clues: [
            { say: "Nobody uses the rock.", eliminates: "atool" },
            { say: "It has no adjective of its own.", eliminates: "akind" }
          ],
          why: "<i>Gravius</i> is “heavier”. When there is no <i>quam</i>, what you compare with stands in the ablative: <i>saxō</i>." },
        { id: "c40-abl-9", type: "choice", shuffle: true, gap: true, prompt: "“I heard a man of the highest <u>talent</u>.”" + GAP_PROMPT,
          words: [n("Virum", "acc", "vir"), A(pr("summō", "abl", "superus", "highest"), "ingeniō"), T(DSC(n("ingeniō", "abl", "ingenium"))), P(v("audīvī", "audiō", "I heard"), ".")],
          translation: "I heard a man of the highest <b>talent</b>.",
          options: forms(["ingeniō", "ingeniī", "ingenium", "ingeniīs"]), answer: "ingeniō",
          whyNot: {
            "ingeniī": "<i>Summī ingeniī</i> is good Latin too, but this line has <i>summō</i>.",
            ingenium: "That is a second object, and <i>summō</i> does not fit it.",
            "ingeniīs": "That is a plural, and <i>summō</i> is a singular."
          },
          clues: [
            { say: "Look at the ending of <i>summō</i>.", eliminates: "ingeniī" },
            { say: "It is one talent.", eliminates: "ingeniīs" }
          ],
          why: "<i>Summō</i> is an ablative, and so is <i>ingeniō</i>. The two together describe the man: nobody has more talent." },
        { id: "c40-abl-10", type: "sentence", shuffle: true, prompt: WORDEN_PROMPT,
          words: [n("Imperātor", "nom", "imperātor"), A(pr("magnō", "abl", "magnus", "large"), "capite"), T(DSC(n("capite", "abl", "caput", { g: "head, leader; beginning" }))), P(v("erat", "sum", "was"), ".")],
          translation: "The general had a large <b>head</b>.",
          options: meanings([["onehead", "with a … head"], ["tohead", "to, for a … head"], ["offhead", "away from a … head"], ["manyheads", "with … heads"]]), answer: "onehead",
          whyNot: {
            tohead: "“To” or “for” a head is <i>capitī</i>.",
            offhead: "“Away from” would need <i>ā</i> before it.",
            manyheads: "“Heads” would be <i>capitibus</i>. This is one."
          },
          clues: [
            { say: "It is a singular.", eliminates: "manyheads" },
            { say: "Nothing is given to anyone.", eliminates: "tohead" }
          ],
          why: "“The general was with a large head”: he had one. An ablative with its adjective describes him." },
        { id: "c40-abl-11", type: "choice", shuffle: true, gap: true, prompt: "“The old man had small <u>feet</u>.”" + GAP_PROMPT,
          words: [n("Senex", "nom", "senex"), A(pr("parvīs", "abl", "parvus", "small"), "pedibus"), T(DSC(n("pedibus", "abl", "pēs", { g: "feet" }))), P(v("erat", "sum", "was"), ".")],
          translation: "The old man had small <b>feet</b>.",
          options: forms(["pedibus", "pedēs", "pedum", "pede"]), answer: "pedibus",
          whyNot: {
            "pedēs": "<i>Pedēs</i> is a subject or an object, and <i>parvīs</i> is neither.",
            pedum: "<i>Pedum</i> would need <i>parvōrum</i> beside it.",
            pede: "That is one foot, and <i>parvīs</i> is a plural."
          },
          clues: [
            { say: "It is more than one foot.", eliminates: "pede" },
            { say: "Look at the ending <b>-īs</b>.", eliminates: "pedum" }
          ],
          why: "<i>Parvīs</i> is an ablative plural, so <i>pedibus</i>. Latin has no “had” in this line, only <i>erat</i> and what he looks like." },
        { id: "c40-abl-12", type: "choice", shuffle: true, prompt: SAME("vir magnae virtūtis"),
          options: forms(["vir magnā virtūte", "vir magnam virtūtem", "vir magna virtūs", "vir cum virtūte"]), answer: "vir magnā virtūte",
          whyNot: {
            "vir magnam virtūtem": "That is an object, and no verb takes it.",
            "vir magna virtūs": "“A man, great courage”: two subjects side by side.",
            "vir cum virtūte": "“With courage” tells how a man does something, and “great” is lost."
          },
          clues: [
            { say: "The word for “great” must stay.", eliminates: "vir cum virtūte" },
            { say: "There is no object without a verb.", eliminates: "vir magnam virtūtem" }
          ],
          why: "For a quality Latin has both: the genitive, <i>magnae virtūtis</i>, and the ablative, <i>magnā virtūte</i>." },
        { id: "c40-abl-13", type: "choice", shuffle: true, prompt: "“A journey of three days.” Which is right?",
          options: forms(["iter trium diērum", "iter tribus diēbus", "iter trēs diēs", "iter tertiō diē"]), answer: "iter trium diērum",
          whyNot: {
            "iter tribus diēbus": "That is “within three days”. A measure takes the genitive.",
            "iter trēs diēs": "“For three days” tells how long something goes on.",
            "iter tertiō diē": "“On the third day” tells when."
          },
          clues: [
            { say: "It is no date.", eliminates: "iter tertiō diē" },
            { say: "It is a measure, not someone’s looks.", eliminates: "iter tribus diēbus" }
          ],
          why: "For the body and the looks the ablative is usual, but measure and number are always in the genitive: <i>iter trium diērum</i>." },
        { id: "c40-abl-14", type: "choice", shuffle: true, prompt: "Which ablative tells what someone looks like?",
          options: forms(["puella parvīs manibus", "puella manibus labōrat", "puella cum cūrā legit", "puella sōle clārior"]), answer: "puella parvīs manibus",
          whyNot: {
            "puella manibus labōrat": "She works with her hands: that is a tool.",
            "puella cum cūrā legit": "“With care” tells how she reads.",
            "puella sōle clārior": "“Brighter than the sun”: here something is compared."
          },
          clues: [
            { say: "“With care” is about her reading.", eliminates: "puella cum cūrā legit" },
            { say: "It is no comparison.", eliminates: "puella sōle clārior" }
          ],
          why: "Only here the noun has its adjective, <i>parvīs</i>, and both describe the girl: she has small hands." }
      ]
    },
    /* 11 ------------------------------------------------------------------ */
    {
      id: "c40-acts", n: 11, title: "Six Verbs at the End", notebook: "c40-fear",
      blurb: "Explicō, fatīgō, reperiō, opīnor, vereor and fārī.",
      briefing: [
        { mood: "wave", say: "Six verbs, the last ones of the book. <i>Explicō</i> and <i>fatīgō</i> go like <i>laudō</i>: “unfold, explain” and “weary, tire out”." },
        { mood: "think", say: "<i>Reperiō, reperīre, repperī, repertum</i> is “find, discover”. Look out: <i>reperit</i> is “finds”, but <i>repperit</i>, with <b>-pp-</b>, is “found”." },
        { mood: "think", say: "<i>Opīnor, opīnārī, opīnātus sum</i> is “suppose”: a deponent. What you suppose is an accusative with an infinitive." },
        { mood: "think", say: "<i>Vereor, verērī, veritus sum</i> is a deponent too: “respect” or “be afraid of”. With <i>nē</i> it opens a clause of fearing." },
        { mood: "search", say: "The oddest is a word of poets: <i>fārī</i>, “speak, foretell”. You meet <i>fātur</i>, “speaks”, and <i>fātus</i>, “having spoken”." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "explicō: unfold, explain; fatīgō: tire out" },
          { k: "verb", text: "reperit: finds; repperit: found" },
          { k: "verb", text: "opīnor eum venīre: I suppose he is coming" },
          { k: "verb", text: "vereor: respect; be afraid of, fear" },
          { k: "verb", text: "fātur: speaks; fātus: having spoken" }
        ]
      },
      questions: [
        { id: "c40-acts-1", type: "choice", shuffle: true, gap: true, prompt: "“The poet <u>explains</u> the story.”" + WORD_PROMPT,
          words: [n("Poēta", "nom", "poēta"), n("fābulam", "acc", "fābula"), P(T(v("explicat", "explicō", "explains")), ".")],
          translation: "The poet <b>explains</b> the story.",
          options: forms(["explicat", "fatīgat", "reperit", "exspectat"]), answer: "explicat",
          whyNot: {
            "fatīgat": "“Tires out”: that is <i>fatīgō</i>.",
            reperit: "“Finds”: that is <i>reperiō</i>.",
            exspectat: "“Waits for”: <i>exspectō</i> only begins like it."
          },
          clues: [
            { say: "Nobody gets tired here.", eliminates: "fatīgat" },
            { say: "The story is there already.", eliminates: "exspectat" }
          ],
          why: "<i>Explicō, explicāre</i> is “unfold”, and so it is “explain”: whatever was folded up lies open. “Explicit” belongs to it." },
        { id: "c40-acts-2", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Labor", "nom", "labor"), A(pr("longus", "nom", "longus", "long"), "Labor"), n("agricolam", "acc", "agricola"), P(T(vq("fatīgat", "fatīgō", "weary, tire out")), ".")],
          translation: "Long work <b>tires out</b> the farmer.",
          options: meanings([["tires", "tires out"], ["helps", "helps"], ["frees", "sets free"], ["finds", "finds"]]), answer: "tires",
          whyNot: {
            helps: "“Helps” would be <i>iuvat</i>.",
            frees: "“Sets free” would be <i>līberat</i>.",
            finds: "“Finds” would be <i>reperit</i>."
          },
          clues: [
            { say: "The farmer is no prisoner.", eliminates: "frees" },
            { say: "The work does not look for anyone.", eliminates: "finds" }
          ],
          why: "<i>Fatīgō, fatīgāre</i> is “weary, tire out”. You have it in “fatigue”. The one who gets tired is the object." },
        { id: "c40-acts-3", type: "choice", shuffle: true, gap: true, prompt: "“The doctor <u>found</u> the book.”" + GAP_PROMPT,
          words: [n("Medicus", "nom", "medicus"), n("librum", "acc", "liber"), P(T(v("repperit", "reperiō", "found")), ".")],
          translation: "The doctor <b>found</b> the book.",
          options: forms(["repperit", "reperit", "reperiet", "repertus"]), answer: "repperit",
          whyNot: {
            reperit: "“Finds”: with one <b>p</b> it is the present.",
            reperiet: "“Will find”: the ending <b>-iet</b> makes a future.",
            repertus: "“Having been found”: a participle, and no one was looking for the doctor."
          },
          clues: [
            { say: "The search is over.", eliminates: "reperiet" },
            { say: "The line needs a main verb.", eliminates: "repertus" }
          ],
          why: "The third part is <i>repperī</i>, with <b>-pp-</b>. So “found” is <i>repperit</i>, and “finds” is <i>reperit</i>." },
        { id: "c40-acts-4", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Frātrem", "acc", "frāter"), inf("dormīre", "dormiō", "to sleep"), P(T(dv("opīnor", "opīnor", "suppose")), ".")],
          translation: "<b>I suppose</b> that my brother is asleep.",
          options: meanings([["suppose", "I suppose"], ["hope", "I hope"], ["hear", "I hear"], ["fear", "I am afraid"]]), answer: "suppose",
          whyNot: {
            hope: "“I hope” would be <i>spērō</i>.",
            hear: "“I hear” would be <i>audiō</i>.",
            fear: "“I am afraid” would be <i>timeō</i> or <i>vereor</i>."
          },
          clues: [
            { say: "It is no wish.", eliminates: "hope" },
            { say: "My ears did not tell me so.", eliminates: "hear" }
          ],
          why: "<i>Opīnor</i> is “suppose”; “opinion” comes from it. What I suppose is an accusative with an infinitive: <i>frātrem dormīre</i>." },
        { id: "c40-acts-5", type: "choice", shuffle: true, gap: true, prompt: "“I suppose that the <u>judge</u> knows.”" + GAP_PROMPT,
          words: [T(n("Iūdicem", "acc", "iūdex")), inf("scīre", "sciō", "to know"), P(dv("opīnor", "opīnor", "I suppose"), ".")],
          translation: "I suppose that the <b>judge</b> knows.",
          options: forms(["Iūdicem", "Iūdex", "Iūdicī", "Iūdicis"]), answer: "Iūdicem",
          whyNot: {
            "Iūdex": "A nominative wants a verb with a person, and <i>scīre</i> has none.",
            "Iūdicī": "“To the judge”: nothing is given to anyone here.",
            "Iūdicis": "“Of the judge” would need a noun to lean on."
          },
          clues: [
            { say: "Look at the ending of <i>scīre</i>.", eliminates: "Iūdex" },
            { say: "Nothing in the line belongs to the judge.", eliminates: "Iūdicis" }
          ],
          why: "English says “that the judge knows”. After <i>opīnor</i> Latin has no “that”: the judge is an accusative, “knows” an infinitive." },
        { id: "c40-acts-6", type: "sentence", shuffle: true, prompt: KIND_PROMPT,
          words: [pr("Quid", "acc", "quis", "what?"), n("poēta", "nom", "poēta"), P(T(dv("opīnātur", "opīnor", "supposes")), "?")],
          translation: "What does the poet <b>suppose</b>?",
          options: verbkinds(), answer: "dep",
          whyNot: {
            act: "An active verb would end in <b>-t</b>, without <b>-ur</b>.",
            pas: "“What is supposed?” would leave no job for <i>poēta</i>.",
            smi: "A semi-deponent has active forms in the present: <i>audet</i>."
          },
          clues: [
            { say: "Look at the ending.", eliminates: "act" },
            { say: "Who does the supposing? The poet.", eliminates: "pas" }
          ],
          why: "<i>Opīnor, opīnārī, opīnātus sum</i> has passive endings and an active meaning: the poet supposes something." },
        { id: "c40-acts-7", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [A(pr("Bonum", "acc", "bonus", "good"), "iūdicem"), n("iūdicem", "acc", "iūdex"), P(T(dv("verēmur", "vereor", "show reverence for, respect; be afraid of")), ".")],
          translation: "<b>We respect</b> a good judge.",
          options: meanings([["respect", "we respect"], ["envy", "we envy"], ["free", "we set free"], ["hear", "we hear"]]), answer: "respect",
          whyNot: {
            envy: "“We envy” would be <i>invidēmus</i>, and the judge a dative.",
            free: "“We set free” would be <i>līberāmus</i>.",
            hear: "“We hear” would be <i>audīmus</i>."
          },
          clues: [
            { say: "Nobody wants to have what the judge has.", eliminates: "envy" },
            { say: "The judge does not have to say a word.", eliminates: "hear" }
          ],
          why: "<i>Vereor</i> is “show reverence for, respect” and also “be afraid of”. You have it in “revere” and “reverence”." },
        { id: "c40-acts-8", type: "choice", shuffle: true, gap: true, prompt: "“The poet <u>is afraid</u> that we will laugh.”" + GAP_PROMPT,
          words: [n("Poēta", "nom", "poēta"), T(dv("verētur", "vereor", "is afraid")), NEF(), P(sv("rīdeāmus", "rīdeō", "we will laugh"), ".")],
          translation: "The poet <b>is afraid</b> that we will laugh.",
          options: forms(["verētur", "veritus", "verērī", "verentur"]), answer: "verētur",
          whyNot: {
            veritus: "“Having feared”: a participle alone is no main verb.",
            "verērī": "“To be afraid”: an infinitive has no person.",
            verentur: "“They are afraid”: here it is one poet."
          },
          clues: [
            { say: "The fear is not over yet.", eliminates: "veritus" },
            { say: "There is only one poet.", eliminates: "verentur" }
          ],
          why: "<i>Vereor</i> is a deponent of the second conjugation: <i>verētur</i>, “is afraid”. After it <i>nē</i> says “that”." },
        { id: "c40-acts-9", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Deus", "nom", "deus"), x("per", "per", "through"), AFTER(n("sacerdōtem", "acc", "sacerdōs"), "per"), P(T(dv("fātur", "for", "speak, talk, foretell")), ".")],
          translation: "The god <b>speaks</b> through the priest.",
          options: meanings([["speaks", "speaks"], ["sees", "sees"], ["flees", "flees"], ["sleeps", "sleeps"]]), answer: "speaks",
          whyNot: {
            sees: "“Sees” would be <i>videt</i>.",
            flees: "“Flees” would be <i>fugit</i>.",
            sleeps: "“Sleeps” would be <i>dormit</i>."
          },
          clues: [
            { say: "The god is awake.", eliminates: "sleeps" },
            { say: "Nobody runs away.", eliminates: "flees" }
          ],
          why: "<i>Fārī</i>, “speak, foretell”, is a word of poets and priests. What a god has spoken is <i>fātum</i>, “fate”." },
        { id: "c40-acts-10", type: "choice", shuffle: true, prompt: SAYSEN("fārī", "having spoken"),
          options: forms(["fātus", "fātur", "fābitur", "fārī"]), answer: "fātus",
          whyNot: {
            "fātur": "That is “speaks”, a present with a person.",
            "fābitur": "That is “will speak”: the sign <b>-bi-</b> is the future.",
            "fārī": "That is “to speak”, the infinitive."
          },
          clues: [
            { say: "Nothing is still to come.", eliminates: "fābitur" },
            { say: "There is no “to” in it.", eliminates: "fārī" }
          ],
          why: "The perfect participle of a deponent is active in meaning: <i>fātus</i>, “having spoken”. With <i>est</i> it is “has spoken”." },
        { id: "c40-acts-11", type: "choice", shuffle: true, gap: true, prompt: "“The truth can <u>be found</u>.”" + GAP_PROMPT,
          words: [n("Vēritās", "nom", "vēritās"), T(inf("reperīrī", "reperiō", "to be found")), P(v("potest", "possum", "can"), ".")],
          translation: "The truth can <b>be found</b>.",
          options: forms(["reperīrī", "reperīre", "reperiēns", "reperta"]), answer: "reperīrī",
          whyNot: {
            "reperīre": "“Can find”: the truth is not looking for anything.",
            "reperiēns": "“Finding”: after <i>potest</i> stands an infinitive.",
            reperta: "“Having been found”: it would want <i>est</i>, not <i>potest</i>."
          },
          clues: [
            { say: "Does the truth do it?", eliminates: "reperīre" },
            { say: "Look at the main verb: is it <i>est</i>?", eliminates: "reperta" }
          ],
          why: "After <i>possum</i> stands an infinitive, and “be found” is passive. In the fourth conjugation <b>-īre</b> becomes <b>-īrī</b>." },
        { id: "c40-acts-12", type: "choice", shuffle: true, gap: true, prompt: "“The farmer, <u>tired out</u>, is sleeping.”" + GAP_PROMPT,
          words: [n("Agricola", "nom", "agricola"), T(nd("fatīgātus", "fatīgō", "tired out", "Agricola")), P(v("dormit", "dormiō", "is sleeping"), ".")],
          translation: "The farmer, <b>tired out</b>, is sleeping.",
          options: forms(["fatīgātus", "fatīgāns", "fatīgāre", "fatīgātur"]), answer: "fatīgātus",
          whyNot: {
            "fatīgāns": "“Tiring someone out”: then others would be tired.",
            "fatīgāre": "“To tire out”: an infinitive describes no one.",
            "fatīgātur": "“Is being tired out”: a second main verb, and <i>dormit</i> is one already."
          },
          clues: [
            { say: "One main verb is enough.", eliminates: "fatīgātur" },
            { say: "Did the farmer do it to someone else?", eliminates: "fatīgāns" }
          ],
          why: "Something has tired out the farmer: a perfect passive participle, <i>fatīgātus</i>. It describes <i>agricola</i>." },
        { id: "c40-acts-13", type: "choice", shuffle: true, prompt: SAYSEN("explicō", "you (pl.) will explain"),
          options: forms(["explicābitis", "explicātis", "explicāvistis", "explicābātis"]), answer: "explicābitis",
          whyNot: {
            "explicātis": "“You (pl.) explain”: the present.",
            "explicāvistis": "“You (pl.) explained”: the perfect stands on <i>explicāv-</i>.",
            "explicābātis": "“You (pl.) were explaining”: <b>-bā-</b> is the imperfect."
          },
          clues: [
            { say: "It has not begun yet.", eliminates: "explicātis" },
            { say: "It is no story about the past.", eliminates: "explicābātis" }
          ],
          why: "<i>Explicō</i> is of the first conjugation, and its future has <b>-bi-</b>: <i>explicā-</i>, then <b>-bi-</b>, then <b>-tis</b>." },
        { id: "c40-acts-14", type: "choice", shuffle: true, prompt: SAYS("Librō repertō"),
          options: meanings([["found", "When the book was found"], ["while", "While finding the book"], ["duty", "The book must be found"], ["aim", "In order to find the book"]]), answer: "found",
          whyNot: {
            while: "“Finding” is <i>reperiēns</i>, and it describes the one who finds.",
            duty: "“Must be found” is <i>reperiendus est</i>.",
            aim: "“In order to find” would be <i>ut reperiat</i> or <i>ad librum reperiendum</i>."
          },
          clues: [
            { say: "There is no form of <i>sum</i>.", eliminates: "duty" },
            { say: "It does not say what for.", eliminates: "aim" }
          ],
          why: "A noun and its participle, both in the ablative, tell what came first. <i>Repertum</i> is the fourth part: “found”." }
      ]
    },
    /* 12 ------------------------------------------------------------------ */
    {
      id: "c40-words", n: 12, title: "Tot, quot and the Rest", notebook: "c40-description",
      blurb: "Bronze and tears, stones and noses, and tot … quot.",
      briefing: [
        { mood: "wave", say: "Nine new nouns wait in this file, from <i>aes</i>, “bronze”, to <i>vultus</i>, “face, looks”. <i>Vultus</i> is of the fourth declension." },
        { mood: "think", say: "<i>Tot</i> is “so many”, and it never changes its ending: <i>tot librī, tot rosās</i>. With <i>quot</i> it compares: “as many … as”." },
        { mood: "think", say: "<i>Totidem</i> is “the same number of”, <i>totiēns</i> “so often”. Both begin with <i>tot</i>, for both of them count." },
        { mood: "think", say: "<i>Praeter</i> takes an accusative: <i>praeter mē</i>, “except me”. <i>Omnīnō</i> is “wholly”; beside a word like <i>nihil</i> it is “at all”." },
        { mood: "search", say: "<i>Postrēmum</i> is “finally” or “for the last time”. And <i>quīn</i> can open a line: “in fact, indeed”." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "tot … quot: as many … as" },
          { k: "nom", text: "totidem: the same number; totiēns: so often" },
          { k: "acc", text: "praeter mē: except me" },
          { k: "acc", text: "nihil omnīnō: nothing at all" },
          { k: "nom", text: "aes: bronze; saxum: rock; mēta: goal" }
        ]
      },
      questions: [
        { id: "c40-words-1", type: "choice", shuffle: true, gap: true, prompt: "“There are <u>as many</u> opinions as people.”" + WORD_PROMPT,
          words: [QUOTT("Quot"), P(n("hominēs", "nom", "homō", { g: "people" }), ","), T(TOT("tot", "so many, as many")), P(n("sententiae", "nom", "sententia", { g: "opinions" }), ".")],
          translation: "There are <b>as many</b> opinions as people.",
          options: forms(["tot", "totiēns", "tōtae", "tam"]), answer: "tot",
          whyNot: {
            "totiēns": "“So often” counts times, and here opinions are counted.",
            "tōtae": "“Whole” is <i>tōtus</i>, with a long <b>ō</b>.",
            tam: "“So” goes with an adjective: <i>tam bonus</i>."
          },
          clues: [
            { say: "It counts opinions, not times.", eliminates: "totiēns" },
            { say: "There is no adjective in the line.", eliminates: "tam" }
          ],
          why: "A line of Terence. <i>Quot … tot</i> compares two numbers: for every person there is an opinion." },
        { id: "c40-words-2", type: "choice", shuffle: true, gap: true, prompt: "“The monument is made of <u>bronze</u>.”" + WORD_PROMPT,
          words: [n("Monumentum", "nom", "monumentum"), EX("ex"), T(AFTER(n("aere", "abl", "aes"), "ex")), P(v("est", "sum", "is"), ".")],
          translation: "The monument is made of <b>bronze</b>.",
          options: forms(["aere", "saxō", "sale", "aquā"]), answer: "aere",
          whyNot: {
            "saxō": "“Of stone”: that is <i>saxum</i>.",
            sale: "“Of salt”: that is <i>sāl</i>, and rain would wash it away.",
            "aquā": "“Of water”: a river, perhaps, but no monument."
          },
          clues: [
            { say: "Nobody cut it from a rock.", eliminates: "saxō" },
            { say: "Rain does it no harm.", eliminates: "sale" }
          ],
          why: "<i>Aes, aeris</i> is “bronze”, a neuter. What a thing is made of stands in the ablative after <i>ex</i>: <i>ex aere</i>." },
        { id: "c40-words-3", type: "choice", shuffle: true, prompt: LATIN("monuments made of stone"),
          options: forms(["monumenta ex saxō", "monumentum ex saxō", "monumenta in saxō", "monumenta ex aere"]), answer: "monumenta ex saxō",
          whyNot: {
            "monumentum ex saxō": "That is one monument.",
            "monumenta in saxō": "“On a stone”: <i>in</i> tells where they stand.",
            "monumenta ex aere": "“Of bronze”: that is <i>aes</i>."
          },
          clues: [
            { say: "There are many.", eliminates: "monumentum ex saxō" },
            { say: "No metal is in them.", eliminates: "monumenta ex aere" }
          ],
          why: "<i>Monumentum</i> is neuter, so many of them are <i>monumenta</i>. What they are made of follows <i>ex</i>: <i>ex saxō</i>." },
        { id: "c40-words-4", type: "choice", shuffle: true, gap: true, prompt: "“The eyes are full of <u>tears</u>.”" + WORD_PROMPT,
          words: [n("Oculī", "nom", "oculus"), T(n("lacrimārum", "gen", "lacrima")), pr("plēnī", "nom", "plēnus", "full"), P(v("sunt", "sum", "are"), ".")],
          translation: "The eyes are full of <b>tears</b>.",
          options: forms(["lacrimārum", "litterārum", "rosārum", "stēllārum"]), answer: "lacrimārum",
          whyNot: {
            "litterārum": "“Of letters”: that is <i>littera</i>.",
            "rosārum": "“Of roses”: that is <i>rosa</i>.",
            "stēllārum": "“Of stars”: that is <i>stēlla</i>."
          },
          clues: [
            { say: "Nobody is reading.", eliminates: "litterārum" },
            { say: "It is not a night sky.", eliminates: "stēllārum" }
          ],
          why: "<i>Lacrima, lacrimae</i> is “tear”. <i>Plēnus</i> takes a genitive: full of what? Of tears, <i>lacrimārum</i>." },
        { id: "c40-words-5", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [n("Equī", "nom", "equus", { g: "the horses" }), AD("ad"), T(AFTER(n("mētam", "acc", "mēta", { g: "turning point, goal; limit, boundary" }), "ad")), P(v("currunt", "currō", "run"), ".")],
          translation: "The horses run to the <b>goal</b>.",
          options: meanings([["goal", "goal"], ["table", "table"], ["fear", "fear"], ["gate", "gate"]]), answer: "goal",
          whyNot: {
            table: "“Table” is <i>mēnsa</i>.",
            fear: "“Fear” is <i>metus</i>, with a short <b>e</b>.",
            gate: "“Gate” is <i>porta</i>."
          },
          clues: [
            { say: "Nobody is having dinner.", eliminates: "table" },
            { say: "They run toward it gladly.", eliminates: "fear" }
          ],
          why: "The <i>mēta</i> was the post at the end of a racecourse, where the horses turned: a “turning point” and a “goal”." },
        { id: "c40-words-6", type: "choice", shuffle: true, prompt: "What stands in the middle of a <i>vultus</i>?",
          options: forms(["nāsus", "nāvis", "nauta", "mōns"]), answer: "nāsus",
          whyNot: {
            "nāvis": "That is a ship.",
            nauta: "That is a sailor.",
            "mōns": "That is a mountain, and much too large."
          },
          clues: [
            { say: "It does not sail.", eliminates: "nāvis" },
            { say: "You take it with you wherever you go.", eliminates: "mōns" }
          ],
          why: "<i>Vultus</i> is “face, looks”, and in the middle of a face is the nose, <i>nāsus</i>. You have it in “nasal”." },
        { id: "c40-words-7", type: "choice", shuffle: true, gap: true, prompt: "“The <u>lady</u> of the house is coming.”" + GAP_PROMPT,
          words: [T(n("Domina", "nom", "domina", { g: "lady" })), n("casae", "gen", "casa"), P(v("venit", "veniō", "is coming"), ".")],
          translation: "The <b>lady</b> of the house is coming.",
          options: forms(["Domina", "Dominus", "Dominae", "Dominam"]), answer: "Domina",
          whyNot: {
            Dominus: "“The master”: that is a man.",
            Dominae: "“The ladies”: then the verb would be <i>veniunt</i>.",
            Dominam: "An accusative is no subject."
          },
          clues: [
            { say: "It is a woman.", eliminates: "Dominus" },
            { say: "One person is coming.", eliminates: "Dominae" }
          ],
          why: "<i>Dominus</i> is the master of a house, <i>domina</i> the lady of it. Both words belong to <i>domus</i>, “house”." },
        { id: "c40-words-8", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [n("Iūdex", "nom", "iūdex"), T(A(pr("iūstus", "nom", "iūstus", "just, right"), "Iūdex")), pr("omnēs", "acc", "omnis", "everyone"), P(v("audit", "audiō", "hears"), ".")],
          translation: "A <b>just</b> judge hears everyone.",
          options: meanings([["just", "just"], ["greedy", "greedy"], ["funny", "laughable"], ["sad", "sad"]]), answer: "just",
          whyNot: {
            greedy: "“Greedy” is <i>avārus</i>.",
            funny: "“Laughable” is <i>rīdiculus</i>.",
            sad: "“Sad” is <i>trīstis</i>."
          },
          clues: [
            { say: "This judge takes no gifts.", eliminates: "greedy" },
            { say: "Nobody laughs at the judge.", eliminates: "funny" }
          ],
          why: "<i>Iūstus</i> belongs to <i>iūs</i>, “right, law”. A just judge listens to both sides." },
        { id: "c40-words-9", type: "choice", shuffle: true, gap: true, prompt: "“I have <u>the same number of</u> books.”" + WORD_PROMPT,
          words: [T(TOTIDEM("Totidem")), n("librōs", "acc", "liber", { g: "books" }), P(v("habeō", "habeō", "I have"), ".")],
          translation: "I have <b>the same number of</b> books.",
          options: forms(["Totidem", "Totiēns", "Tōtōs", "Tot"]), answer: "Totidem",
          whyNot: {
            "Totiēns": "“So often” counts times, and here books are counted.",
            "Tōtōs": "“Whole books”: that is <i>tōtus</i>, with a long <b>ō</b>.",
            Tot: "“So many books”: that does not compare them with anyone else’s."
          },
          clues: [
            { say: "Someone else has books too.", eliminates: "Tot" },
            { say: "It stands beside a noun.", eliminates: "Totiēns" }
          ],
          why: "<i>Totidem</i> is <i>tot</i> with the <b>-dem</b> of <i>īdem</i>: “just as many”. It never changes its ending." },
        { id: "c40-words-10", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [T(x("Totiēns", "totiēns", "that number of times, so often")), pr("tē", "acc", "tū", "you (sg.)"), P(v("vocāvī", "vocō", "I have called"), "!")],
          translation: "I have called you (sg.) <b>so often</b>!",
          options: meanings([["often", "so often"], ["many", "so many"], ["long", "so long"], ["well", "so well"]]), answer: "often",
          whyNot: {
            many: "“So many” is <i>tot</i>.",
            long: "“So long” would be <i>tam diū</i>.",
            well: "“So well” would be <i>tam bene</i>."
          },
          clues: [
            { say: "No noun stands beside it.", eliminates: "many" },
            { say: "It does not praise anyone.", eliminates: "well" }
          ],
          why: "<i>Tot</i> counts things, <i>totiēns</i> counts times. The first goes with a noun, the second with a verb." },
        { id: "c40-words-11", type: "choice", shuffle: true, gap: true, prompt: "“No one knows <u>except</u> me.”" + WORD_PROMPT,
          words: [n("Nēmō", "nom", "nēmō"), T(PRAETER("praeter", "except")), AFTER(pr("mē", "acc", "ego", "me"), "praeter"), P(v("scit", "sciō", "knows"), ".")],
          translation: "No one knows <b>except</b> me.",
          options: forms(["praeter", "propter", "per", "post"]), answer: "praeter",
          whyNot: {
            propter: "“On account of me”: that would be the reason.",
            per: "“Through me”: then I would have told someone.",
            post: "“After me”: that would be a time."
          },
          clues: [
            { say: "I am not the reason.", eliminates: "propter" },
            { say: "Nobody heard it from me.", eliminates: "per" }
          ],
          why: "<i>Praeter</i> takes an accusative: “except, besides”, and of a place “past”. <i>Nēmō praeter mē</i> is “no one but me”." },
        { id: "c40-words-12", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [n("Nihil", "acc", "nihil"), T(OMNINO("omnīnō", "wholly, entirely; (with negatives) at all")), PRAETER("praeter", "except"), AFTER(n("ventum", "acc", "ventus", { g: "wind" }), "praeter"), P(v("audīvī", "audiō", "I heard"), ".")],
          translation: "I heard nothing <b>at all</b> except the wind.",
          options: meanings([["all", "at all"], ["now", "now"], ["again", "again"], ["often", "often"]]), answer: "all",
          whyNot: {
            now: "“Now” is <i>nunc</i>.",
            again: "“Again” is <i>iterum</i>.",
            often: "“Often” is <i>saepe</i>."
          },
          clues: [
            { say: "The line looks back.", eliminates: "now" },
            { say: "Nothing is counted here.", eliminates: "often" }
          ],
          why: "Alone <i>omnīnō</i> is “wholly, entirely”. Beside a word that says no, like <i>nihil</i>, English has “at all”." },
        { id: "c40-words-13", type: "choice", shuffle: true, gap: true, prompt: "“Now I see you (sg.) <u>for the last time</u>.”" + WORD_PROMPT,
          words: [NUNC("Nunc"), pr("tē", "acc", "tū", "you (sg.)"), T(x("postrēmum", "postrēmum", "for the last time")), P(v("videō", "videō", "I see"), ".")],
          translation: "Now I see you (sg.) <b>for the last time</b>.",
          options: forms(["postrēmum", "iterum", "semper", "numquam"]), answer: "postrēmum",
          whyNot: {
            iterum: "“Again”: then it has happened before, and it may go on.",
            semper: "“Always”: then it would never end.",
            numquam: "“Never”: but I do see you now."
          },
          clues: [
            { say: "It will not go on like this.", eliminates: "semper" },
            { say: "I am looking at you.", eliminates: "numquam" }
          ],
          why: "<i>Postrēmum</i> is “for the last time”, and also “finally, after all”. <i>Post</i>, “after”, is in it." },
        { id: "c40-words-14", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [T(n("Vultum", "acc", "vultus", { g: "countenance, face; looks" })), n("rēgis", "gen", "rēx"), P(v("videō", "videō", "I see"), ".")],
          translation: "I see the king’s <b>face</b>.",
          options: meanings([["face", "face"], ["people", "common people"], ["voice", "voice"], ["hand", "hand"]]), answer: "face",
          whyNot: {
            people: "“Common people” is <i>vulgus</i>, with a <b>g</b>.",
            voice: "“Voice” is <i>vōx</i>, and nobody sees a voice.",
            hand: "“Hand” is <i>manus</i>. It is of the fourth declension too."
          },
          clues: [
            { say: "Only one person is looked at.", eliminates: "people" },
            { say: "It is seen, not heard.", eliminates: "voice" }
          ],
          why: "<i>Vultus</i> is the face with everything it shows: joy, fear, anger. So it also means “looks”. Its accusative is <i>vultum</i>." }
      ]
    },
    /* 13 ------------------------------------------------------------------ */
    {
      id: "c40-final", n: 13, title: "The Last Case of the Book", notebook: "c40-questions",
      blurb: "Questions, fears and faces: the whole chapter in one file.",
      briefing: [
        { mood: "wave", say: "This is the last case of the last chapter. Anything from the chapter can turn up in it, so take your time." },
        { mood: "think", say: "A question? Look at its first word: <b>-ne</b> leaves the answer open, <i>nōnne</i> expects a yes, <i>num</i> a no." },
        { mood: "think", say: "A fear? <i>Nē</i> says “that”, and <i>ut</i> says “that … not”. With a purpose it is the other way around." },
        { mood: "search", point: "notebook", say: "A noun with its adjective, in the genitive or the ablative, can describe someone. The Notebook has charts for questions, for fears and for this." },
        { mood: "wave", say: "When you close this file, the book is finished. Well done, detective! <i>Nōnne gaudēs?</i> You are glad, aren’t you?" }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "-ne: yes or no? nōnne: yes; num: no" },
          { k: "verb", text: "timeō nē: afraid that; timeō ut: that … not" },
          { k: "gen", text: "cōnsul magnae fideī: of great loyalty" },
          { k: "abl", text: "virgō pulchrō vultū: with a beautiful face" },
          { k: "nom", text: "tot … quot: as many … as" }
        ]
      },
      questions: [
        { id: "c40-final-1", type: "choice", shuffle: true, gap: true, prompt: "“You (sg.) fear the storm, <u>don’t you</u>?”" + WORD_PROMPT,
          words: [T(NONNE("Nōnne")), n("tempestātem", "acc", "tempestās"), P(v("timēs", "timeō", "you (sg.) fear"), "?")],
          translation: "You (sg.) fear the storm, <b>don’t you</b>?",
          options: forms(["Nōnne", "Num", "Cūr", "Quandō"]), answer: "Nōnne",
          whyNot: {
            Num: "“You (sg.) don’t fear it, do you?” That expects a no.",
            "Cūr": "“Why do you (sg.) fear it?” That asks for a reason.",
            "Quandō": "“When do you (sg.) fear it?” That asks for a time."
          },
          clues: [
            { say: "Nobody asks for a reason.", eliminates: "Cūr" },
            { say: "Whoever asks is almost sure that you do.", eliminates: "Num" }
          ],
          why: "“You (sg.) fear it, don’t you?” expects a yes, and so does <i>nōnne</i>. The verb stays in the indicative." },
        { id: "c40-final-2", type: "sentence", shuffle: true, prompt: ASK_PROMPT,
          words: [OPENQ("Num", "num"), n("medicus", "nom", "medicus"), P(v("errāvit", "errō", "made a mistake"), "?")],
          translation: "The doctor didn’t make a mistake, <b>did he</b>?",
          options: asks(), answer: "no",
          whyNot: {
            plain: "A plain question has <b>-ne</b> on its first word.",
            yes: "That is <i>nōnne</i>: “the doctor made a mistake, didn’t he?”",
            fact: "“Who” or “why” would ask for a fact."
          },
          clues: [
            { say: "Whoever asks has an opinion already.", eliminates: "plain" },
            { say: "It does not want a name or a reason.", eliminates: "fact" }
          ],
          why: "<i>Num</i> opens a question that expects a no: surely the doctor made no mistake?" },
        { id: "c40-final-3", type: "choice", shuffle: true, prompt: "“Is the lady coming?” Which is it in Latin?",
          options: forms(["Venitne domina?", "Num domina venit?", "Nōnne domina venit?", "Quandō domina venit?"]), answer: "Venitne domina?",
          whyNot: {
            "Num domina venit?": "“The lady isn’t coming, is she?”",
            "Nōnne domina venit?": "“The lady is coming, isn’t she?”",
            "Quandō domina venit?": "“When is the lady coming?”"
          },
          clues: [
            { say: "It does not ask for a time.", eliminates: "Quandō domina venit?" },
            { say: "Nobody is sure that she is coming.", eliminates: "Nōnne domina venit?" }
          ],
          why: "It is an open question. So <b>-ne</b> goes on the first word, and here that is the verb: <i>venitne</i>." },
        { id: "c40-final-4", type: "choice", shuffle: true, gap: true, prompt: "“I am afraid <u>that</u> the rock will fall.”" + WORD_PROMPT,
          words: [v("Timeō", "timeō", "I am afraid"), T(NEF()), n("saxum", "nom", "saxum"), P(sv("cadat", "cadō", "will fall"), ".")],
          translation: "I am afraid <b>that</b> the rock will fall.",
          options: forms(["nē", "ut", "quod", "num"]), answer: "nē",
          whyNot: {
            ut: "“That it will not fall”: after a fear <i>ut</i> says “that … not”.",
            quod: "“Because it falls”: then the verb would be <i>cadit</i>.",
            num: "“Whether”: that stands after asking, not after fearing."
          },
          clues: [
            { say: "I want the rock to stay where it is.", eliminates: "ut" },
            { say: "Nobody asks a question.", eliminates: "num" }
          ],
          why: "After a word of fearing <i>nē</i> is “that”. I do not want it to happen, and I fear that it will." },
        { id: "c40-final-5", type: "choice", shuffle: true, prompt: SAYS("Vereor nē nōn redeant"),
          options: meanings([["stay", "I fear that they will not return"], ["back", "I fear that they will return"], ["brave", "I do not fear their return"], ["past", "I fear that they have not returned"]]), answer: "stay",
          whyNot: {
            back: "That is <i>nē redeant</i>, with no <i>nōn</i> in it.",
            brave: "<i>Nōn</i> does not stand beside <i>vereor</i>. It belongs to the return.",
            past: "“Have returned” looks back: <i>redierint</i>."
          },
          clues: [
            { say: "The speaker hopes to see them again.", eliminates: "back" },
            { say: "Someone is afraid.", eliminates: "brave" }
          ],
          why: "<i>Nē</i> is “that”, and <i>nōn</i> keeps its own meaning, “not”. <i>Vereor ut redeant</i> says the same." },
        { id: "c40-final-6", type: "choice", shuffle: true, gap: true, prompt: "“I feared that you (sg.) <u>would go away</u>.”" + GAP_PROMPT,
          words: [v("Timuī", "timeō", "I feared"), NEF(), P(T(sv("discēderēs", "discēdō", "you (sg.) would go away")), ".")],
          translation: "I feared that you (sg.) <b>would go away</b>.",
          options: forms(["discēderēs", "discēdās", "discessistī", "discēdēs"]), answer: "discēderēs",
          whyNot: {
            "discēdās": "That stands after a present: <i>timeō nē discēdās</i>, “I fear that you (sg.) will go away”.",
            "discessistī": "“You (sg.) went away”: an indicative, and <i>nē</i> wants a subjunctive.",
            "discēdēs": "“You (sg.) will go away”: a future indicative."
          },
          clues: [
            { say: "Look at the main verb: when was the fear?", eliminates: "discēdās" },
            { say: "It had not happened yet.", eliminates: "discessistī" }
          ],
          why: "<i>Timuī</i> is past, so the clause has the imperfect subjunctive: <i>discēdere</i> with the ending <b>-s</b>, <i>discēderēs</i>." },
        { id: "c40-final-7", type: "sentence", shuffle: true, prompt: CLAUSE_PROMPT,
          words: [n("Ōrātor", "nom", "ōrātor"), pr("nōs", "acc", "ego", "us"), dv("hortātur", "hortor", "urges"), NEQF("nē"), P(T(sv("timeāmus", "timeō", "be afraid of, fear")), ".")],
          translation: "The speaker urges us <b>not to be afraid</b>.",
          options: clauses4(), answer: "jnc",
          whyNot: {
            purp: "A purpose tells why someone does a thing. Here someone tells us what to do.",
            fear: "The fear is inside the clause. The main verb is “urges”.",
            res: "No “so” stands before it."
          },
          clues: [
            { say: "Look at the main verb.", eliminates: "fear" },
            { say: "The line has no word for “so”.", eliminates: "res" }
          ],
          why: "<i>Hortor</i> urges someone to do a thing, or not to do it. What is urged stands with <i>ut</i> or <i>nē</i>: a jussive noun clause." },
        { id: "c40-final-8", type: "choice", shuffle: true, gap: true, prompt: "“The judge is a person of great <u>mercy</u>.”" + GAP_PROMPT,
          words: [n("Iūdex", "nom", "iūdex"), A(pr("magnae", "gen", "magnus", "great"), "clēmentiae"), T(DSC(n("clēmentiae", "gen", "clēmentia", { g: "mercy" }))), P(v("est", "sum", "is"), ".")],
          translation: "The judge is a person of great <b>mercy</b>.",
          options: forms(["clēmentiae", "clēmentiā", "clēmentiam", "clēmentia"]), answer: "clēmentiae",
          whyNot: {
            "clēmentiā": "With a long <b>-ā</b> it is the ablative. That is good Latin too, but only with <i>magnā</i>.",
            "clēmentiam": "An accusative would be an object, and <i>est</i> has none.",
            "clēmentia": "With a short <b>-a</b> it is a nominative: then the judge would be mercy itself."
          },
          clues: [
            { say: "“Is” has no object.", eliminates: "clēmentiam" },
            { say: "Look at the word for “great”.", eliminates: "clēmentiā" }
          ],
          why: "What kind of judge is it? The noun and its adjective stand together in the genitive: <i>magnae clēmentiae</i>." },
        { id: "c40-final-9", type: "sentence", shuffle: true, prompt: TELL_PROMPT,
          words: [n("Nauta", "nom", "nauta"), A(pr("pulchrīs", "abl", "pulcher", "beautiful"), "manibus"), T(DSC(n("manibus", "abl", "manus"))), P(v("rīdet", "rīdeō", "laughs"), ".")],
          translation: "The sailor with beautiful <b>hands</b> laughs.",
          options: abls(), answer: "akind",
          whyNot: {
            atool: "Nobody laughs by means of hands.",
            ahow: "It does not tell how the sailor laughs. It tells how the sailor looks.",
            athan: "“Than” needs a comparative, such as <i>maior</i>."
          },
          clues: [
            { say: "The sailor does nothing with them.", eliminates: "atool" },
            { say: "Nobody is compared with anyone.", eliminates: "athan" }
          ],
          why: "An ablative with its adjective tells what the sailor looks like: <i>pulchrīs manibus</i>, “with beautiful hands”." },
        { id: "c40-final-10", type: "choice", shuffle: true, prompt: LATIN("a night of eight hours"),
          options: forms(["nox octō hōrārum", "nox octō hōrās", "nox octō hōrīs", "noctēs octō hōrārum"]), answer: "nox octō hōrārum",
          whyNot: {
            "nox octō hōrās": "“For eight hours” tells how long someone does a thing.",
            "nox octō hōrīs": "“Within eight hours” tells when.",
            "noctēs octō hōrārum": "“Nights”: that is more than one."
          },
          clues: [
            { say: "It is one night.", eliminates: "noctēs octō hōrārum" },
            { say: "It does not say when.", eliminates: "nox octō hōrīs" }
          ],
          why: "Measure and number take the genitive: a night of how many hours? <i>Octō hōrārum</i>. The word <i>octō</i> itself never changes." },
        { id: "c40-final-11", type: "choice", shuffle: true, prompt: SAYS("Tot rosae quot hōrae"),
          options: meanings([["asmany", "As many roses as hours"], ["all", "All the roses of the hour"], ["more", "More roses than hours"], ["how", "How many roses, how many hours?"]]), answer: "asmany",
          whyNot: {
            all: "“All” would be <i>omnēs</i>.",
            more: "“More … than” would be <i>plūrēs quam</i>.",
            how: "The line asks nothing, and <i>tot</i> is not “how many”."
          },
          clues: [
            { say: "Not every rose is meant.", eliminates: "all" },
            { say: "There is no question mark.", eliminates: "how" }
          ],
          why: "<i>Tot … quot</i> compares two numbers: here there is one rose for every hour. Neither word changes its ending." },
        { id: "c40-final-12", type: "choice", shuffle: true, gap: true, prompt: "“Is the <u>master</u> just?”" + WORD_PROMPT,
          words: [v("Estne", "sum", "is?"), T(n("dominus", "nom", "dominus", { g: "master" })), P(pr("iūstus", "nom", "iūstus", "just"), "?")],
          translation: "Is the <b>master</b> just?",
          options: forms(["dominus", "domus", "domina", "medicus"]), answer: "dominus",
          whyNot: {
            domus: "“The house”: a house is not just or unjust.",
            domina: "“The lady”: then it would be <i>iūsta</i>.",
            medicus: "“The doctor”: that is another person."
          },
          clues: [
            { say: "It is a person.", eliminates: "domus" },
            { say: "Look at the ending of <i>iūstus</i>.", eliminates: "domina" }
          ],
          why: "<i>Dominus</i> is the master of a house, a lord. And <i>estne</i> asks plainly: yes or no?" },
        { id: "c40-final-13", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Ōrātor", "nom", "ōrātor"), pr("omnia", "acc", "omnis", "everything"), P(T(vq("explicāvit", "explicō", "unfold, explain; spread out")), ".")],
          translation: "The speaker <b>explained</b> everything.",
          options: meanings([["explained", "explained"], ["asked", "asked for"], ["wrote", "wrote"], ["tired", "tired out"]]), answer: "explained",
          whyNot: {
            asked: "“Asked for” would be <i>petīvit</i>.",
            wrote: "“Wrote” would be <i>scrīpsit</i>.",
            tired: "“Tired out” would be <i>fatīgāvit</i>."
          },
          clues: [
            { say: "The speaker gives and does not take.", eliminates: "asked" },
            { say: "People heard it and did not read it.", eliminates: "wrote" }
          ],
          why: "<i>Explicō</i> is “unfold”: first a thing is folded up, then it lies open. So a speaker who unfolds it explains it." },
        { id: "c40-final-14", type: "choice", shuffle: true, prompt: SAYS("Quīn omnia repperistī!"),
          options: meanings([["infact", "In fact you (sg.) found everything"], ["who", "Who has found everything?"], ["will", "You (sg.) will find everything"], ["nothing", "You (sg.) found nothing at all"]]), answer: "infact",
          whyNot: {
            who: "“Who” is <i>quis</i>, and the line does not ask.",
            will: "“You (sg.) will find” is <i>reperiēs</i>.",
            nothing: "“Nothing at all” is <i>nihil omnīnō</i>."
          },
          clues: [
            { say: "It ends without a question mark.", eliminates: "who" },
            { say: "It is done.", eliminates: "will" }
          ],
          why: "<i>Quīn</i> is “in fact”, and <i>repperistī</i>, with <b>-pp-</b>, “you (sg.) found”. And it is true, detective: the last case is closed." }
      ]
    }
  ];

  /* ------------------------------------------------------------------ export */
  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["40"] = {
    chapter: 40,
    grade: 9,
    title: "Nōnne vidēs? Timeō nē veniat",
    bookTitle: "-Ne, Num, and Nōnne in Direct Questions; Fear Clauses; Genitive and Ablative of Description",
    method: [
      { title: "Three questions", text: "Vidēsne? “Do you see?” Nōnne vidēs? “You see, don’t you?” Num vidēs? “You don’t see, do you?”" },
      { title: "Afraid that …", text: "After timeō, metuō, vereor: nē says “that”, ut says “that … not”. The verb is a subjunctive: timeō nē veniant." },
      { title: "What kind?", text: "A noun with an adjective, genitive or ablative: puella magnae sapientiae, puer parvō nāsō." }
    ],
    wordList: {
      intro: "Every Latin word of chapter 40, and every older word that the sentences and questions of these case files use, with its full dictionary entry.",
      groups: [
        { title: "Chapter 40: nouns", items: [
          { la: "aes, aeris", note: "n.", en: "bronze" },
          { la: "dominus, dominī", note: "m.", en: "master (of a household), lord" },
          { la: "domina, dominae", note: "f.", en: "mistress, lady" },
          { la: "lacrima, lacrimae", note: "f.", en: "tear" },
          { la: "mēta, mētae", note: "f.", en: "turning point, goal; limit, boundary" },
          { la: "monumentum, monumentī", note: "n.", en: "monument" },
          { la: "nāsus, nāsī", note: "m.", en: "nose" },
          { la: "saxum, saxī", note: "n.", en: "rock, stone" },
          { la: "vultus, vultūs", note: "m.", en: "countenance, face, appearance, looks" }
        ] },
        { title: "Chapter 40: describing words (adjectives)", items: [
          { la: "iūstus, iūsta, iūstum", en: "just, right" },
          { la: "tot", en: "so many, as many" },
          { la: "tot... quot", en: "as many... as" },
          { la: "totidem", en: "the same number" }
        ] },
        { title: "Chapter 40: other words", items: [
          { la: "totiēns", en: "that number of times, so often" },
          { la: "praeter (+ acc.)", en: "besides, except, beyond, past" },
          { la: "nōnne", en: "(expects the answer) ’yes’" },
          { la: "num", en: "(expects the answer) ’no’; (ind. question) whether" },
          { la: "omnīnō", en: "wholly, entirely, altogether; (with negatives) at all" },
          { la: "postrēmum", en: "after all, finally; for the last time" },
          { la: "quīn", en: "indeed, in fact, furthermore" }
        ] },
        { title: "Chapter 40: verbs (principal parts)", items: [
          { la: "explicō, explicāre, explicāvī, explicātum", en: "to unfold, to explain, to spread out, to deploy" },
          { la: "fatīgō, fatīgāre, fatīgāvī, fatīgātum", en: "to weary, to tire out" },
          { la: "for, fārī, fātus sum", en: "to speak (prophetically), to talk, to foretell" },
          { la: "opīnor, opīnārī, opīnātus sum", en: "to suppose" },
          { la: "reperiō, reperīre, repperī, repertum", en: "to find, to discover, to learn, to get" },
          { la: "vereor, verērī, veritus sum", en: "to show reverence for, to respect, to be afraid of, to fear" }
        ] },
        { title: "Older nouns (first declension)", items: [
          { la: "agricola, agricolae", note: "m.", en: "farmer" },
          { la: "aqua, aquae", note: "f.", en: "water" },
          { la: "casa, casae", note: "f.", en: "house, cottage, hut" },
          { la: "clēmentia, clēmentiae", note: "f.", en: "mildness, gentleness, mercy" },
          { la: "cūra, cūrae", note: "f.", en: "care, attention, caution, anxiety" },
          { la: "fābula, fābulae", note: "f.", en: "story, tale; play" },
          { la: "fēmina, fēminae", note: "f.", en: "woman" },
          { la: "fīlia, fīliae", note: "f.", en: "daughter" },
          { la: "glōria, glōriae", note: "f.", en: "fame, glory" },
          { la: "hōra, hōrae", note: "f.", en: "hour, time" },
          { la: "littera, litterae", note: "f.", en: "a letter of the alphabet" },
          { la: "litterae, litterārum", note: "f. (pl.)", en: "a letter (one that is written and sent); literature" },
          { la: "mēnsa, mēnsae", note: "f.", en: "table; dining; dish, course" },
          { la: "nauta, nautae", note: "m.", en: "sailor" },
          { la: "patria, patriae", note: "f.", en: "fatherland, native land, (one’s) country" },
          { la: "poēta, poētae", note: "m.", en: "poet" },
          { la: "porta, portae", note: "f.", en: "gate, entrance, door" },
          { la: "puella, puellae", note: "f.", en: "girl" },
          { la: "rosa, rosae", note: "f.", en: "rose" },
          { la: "sapientia, sapientiae", note: "f.", en: "wisdom" },
          { la: "sententia, sententiae", note: "f.", en: "feeling, thought, opinion, vote, sentence" },
          { la: "stēlla, stēllae", note: "f.", en: "star, planet" }
        ] },
        { title: "Older nouns (second declension)", items: [
          { la: "amīcus, amīcī (m.), and amīca, amīcae (f.)", en: "friend" },
          { la: "animus, animī", note: "m.", en: "soul, spirit, mind" },
          { la: "annus, annī", note: "m.", en: "year" },
          { la: "deus, deī (m.); dea, deae (f.)", en: "god (m.); goddess (f.)" },
          { la: "digitus, digitī", note: "m.", en: "finger, toe" },
          { la: "discipulus, discipulī (m.); discipula, discipulae (f.)", en: "learner, pupil, student" },
          { la: "equus, equī", note: "m.", en: "horse" },
          { la: "ingenium, ingeniī", note: "n.", en: "nature, innate talent" },
          { la: "liber, librī", note: "m.", en: "book (not <i>līber</i>, “free”)" },
          { la: "magister, magistrī (m.); magistra, magistrae (f.)", en: "teacher" },
          { la: "medicus, medicī (m.); or medica, medicae (f.)", en: "doctor, physician" },
          { la: "oculus, oculī", note: "m.", en: "eye" },
          { la: "officium, officiī", note: "n.", en: "duty, service" },
          { la: "philosophus, philosophī", note: "m.", en: "philosopher (m.)" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" },
          { la: "ventus, ventī", note: "m.", en: "wind" },
          { la: "vir, virī", note: "m.", en: "man, hero" },
          { la: "vulgus, vulgī", note: "n. (sometimes m.)", en: "the common people, mob, rabble" }
        ] },
        { title: "Older nouns (third declension)", items: [
          { la: "amor, amōris", note: "m.", en: "love" },
          { la: "as, assis", note: "m.", en: "an as (a small copper coin)" },
          { la: "caput, capitis", note: "n.", en: "head, leader; beginning; life; heading; chapter" },
          { la: "cīvis, cīvis", note: "m./f.", en: "citizen" },
          { la: "cōnsul, cōnsulis", note: "m.", en: "consul" },
          { la: "frāter, frātris", note: "m.", en: "brother" },
          { la: "homō, hominis", note: "m.", en: "human being, man" },
          { la: "hostis, hostis", note: "m.", en: "an enemy" },
          { la: "imperātor, imperātōris", note: "m.", en: "general, commander-in-chief, emperor" },
          { la: "iter, itineris", note: "n.", en: "road, route, journey" },
          { la: "iūdex, iūdicis", note: "m.", en: "judge, juror" },
          { la: "iūs, iūris", note: "n.", en: "right, justice, law" },
          { la: "labor, labōris", note: "m.", en: "labor, work, toil; a work, production" },
          { la: "lēx, lēgis", note: "f.", en: "law, statute" },
          { la: "māter, mātris", note: "f.", en: "mother" },
          { la: "mōns, montis", note: "m.", en: "mountain" },
          { la: "mulier, mulieris", note: "f.", en: "woman, wife" },
          { la: "nāvis, nāvis", note: "f.", en: "ship, boat" },
          { la: "nēmō, nūllīus, nēminī, nēminem, nūllō, (or) nūllā", note: "m./f.", en: "no one, nobody (“of no one” and “from no one” are borrowed from <i>nūllus</i>)" },
          { la: "nox, noctis", note: "f.", en: "night" },
          { la: "opēs, opum", note: "f. (pl.)", en: "power, resources, wealth" },
          { la: "opus, operis", note: "n.", en: "a work, task; deed, accomplishment" },
          { la: "ōrātor, ōrātōris", note: "m.", en: "orator, speaker" },
          { la: "pars, partis", note: "f.", en: "part, share; direction" },
          { la: "pater, patris", note: "m.", en: "father" },
          { la: "pāx, pācis", note: "f.", en: "peace" },
          { la: "pēs, pedis", note: "m.", en: "lower leg, foot" },
          { la: "rēx, rēgis", note: "m.", en: "king" },
          { la: "sacerdōs, sacerdōtis", note: "m.", en: "priest" },
          { la: "sāl, salis", note: "m.", en: "salt, wit" },
          { la: "sōl, sōlis", note: "m.", en: "sun" },
          { la: "soror, sorōris", note: "f.", en: "sister" },
          { la: "tempestās, tempestātis", note: "f.", en: "period of time, season; weather, storm" },
          { la: "urbs, urbis", note: "f.", en: "city" },
          { la: "vēritās, vēritātis", note: "f.", en: "truth" },
          { la: "virgō, virginis", note: "f.", en: "maiden, virgin" },
          { la: "virtūs, virtūtis", note: "f.", en: "manliness, courage; excellence, character, worth, virtue" },
          { la: "vōx, vōcis", note: "f.", en: "voice, word" }
        ] },
        { title: "Older nouns (fourth declension)", items: [
          { la: "domus, domūs (domī)", note: "f.", en: "home, house" },
          { la: "manus, manūs", note: "f.", en: "hand; handwriting; band" },
          { la: "metus, metūs", note: "m.", en: "fear, dread, anxiety" }
        ] },
        { title: "Older nouns (fifth declension)", items: [
          { la: "diēs, diēī", note: "m.", en: "day" },
          { la: "fidēs, fideī", note: "f.", en: "faith, trust, trustworthiness, fidelity; promise, guarantee, protection" }
        ] },
        { title: "Older nouns (not declined)", items: [
          { la: "nihil", note: "n.", en: "nothing" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "avārus, avāra, avārum", en: "greedy, avaricious" },
          { la: "bonus, bona, bonum", en: "good, kind" },
          { la: "clārus, clāra, clārum", en: "clear, bright; renowned, famous, illustrious, distinguished" },
          { la: "decem", en: "ten (X)" },
          { la: "dūrus, dūra, dūrum", en: "hard, harsh, rough, stern, unfeeling, hardy, difficult" },
          { la: "fortis, forte", en: "strong, brave" },
          { la: "gravis, grave", en: "heavy, weighty; serious, important; severe, grievous" },
          { la: "longus, longa, longum", en: "long" },
          { la: "magnus, magna, magnum", en: "large, great; important" },
          { la: "meus, mea, meum", en: "my" },
          { la: "multus, multa, multum", en: "much, many (<i>multa</i>: many things, much)" },
          { la: "novem", en: "nine (IX)" },
          { la: "nūllus, nūlla, nūllum", en: "not any, no, none (<i>nūllīus</i>, <i>nūllī</i>)" },
          { la: "octō", en: "eight (VIII)" },
          { la: "omnis, omne", en: "every, all" },
          { la: "parvus, parva, parvum", en: "small, little" },
          { la: "paucī, paucae, pauca", en: "(usually pl.) few, a few" },
          { la: "plēnus, plēna, plēnum", en: "full, abundant, generous" },
          { la: "pulcher, pulchra, pulchrum", en: "beautiful, handsome; fine" },
          { la: "quot", en: "how many, as many as" },
          { la: "rīdiculus, rīdicula, rīdiculum", en: "laughable, ridiculous" },
          { la: "sapiēns, (gen.) sapientis", en: "(as adj.) wise, judicious; (as noun) a wise man/woman, philosopher" },
          { la: "senex, senis", note: "m.", en: "old, aged; old man" },
          { la: "sōlus, sōla, sōlum", en: "alone, only; the only (<i>sōlīus</i>, <i>sōlī</i>)" },
          { la: "superus, supera, superum", en: "above, upper" },
          { la: "tantus, tanta, tantum", en: "so large, so great, of such a size" },
          { la: "tertius", en: "third" },
          { la: "tōtus, tōta, tōtum", en: "whole, entire (<i>tōtīus</i>, <i>tōtī</i>)" },
          { la: "trēs, tria", en: "three (III)" },
          { la: "trīstis, trīste", en: "sad, sorrowful; joyless, grim, severe" },
          { la: "tuus, tua, tuum", en: "your (one person’s)" },
          { la: "vērus, vēra, vērum", en: "true, real, proper" },
          { la: "vetus, (gen.) veteris", en: "old" }
        ] },
        { title: "Older pronouns", items: [
          { la: "ego, meī", en: "I (<i>mē</i>, me; more than one: <i>nōs</i>, we)" },
          { la: "hic, haec, hoc", en: "this; the latter; he, she, it, they" },
          { la: "īdem, eadem, idem", en: "the same (<i>is, ea, id</i> with <b>-dem</b>: <i>eiusdem</i>, <i>eīdem</i>, <i>eundem</i>)" },
          { la: "is, ea, id", en: "this, that; he, she, it (“his, her, its”: <i>eius</i>; “their”: <i>eōrum</i>, <i>eārum</i>)" },
          { la: "quī, quae, quod", en: "who, which, what, that" },
          { la: "quis, quid", en: "(after sī, nisi, nē, num) anyone, anything; someone, something" },
          { la: "tū, tuī", en: "you (more than one: <i>vōs</i>)" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "(re)maneō, (re)manēre, (re)mānsī, (re)mānsum", en: "to remain, to stay, to abide, to continue" },
          { la: "abeō, abīre, abiī, abitum", en: "to go away, to depart, to leave" },
          { la: "amō, amāre, amāvī, amātum", en: "to love, to like" },
          { la: "audeō, audēre, ausus sum", en: "to dare (its present, imperfect and future go like <i>moneō</i>)" },
          { la: "audiō, audīre, audīvī, audītum", en: "to hear, to listen to" },
          { la: "cadō, cadere, cecidī, cāsūrum", en: "to fall" },
          { la: "crēdō, crēdere, crēdidī, crēditum", en: "to believe, to trust (+acc. or dat.)" },
          { la: "crēscō, crēscere, crēvī, crētum", en: "to increase" },
          { la: "currō, currere, cucurrī, cursum", en: "to run, to rush, to move quickly" },
          { la: "discēdō, discēdere, discessī, discessum", en: "to go away, to depart" },
          { la: "discō, discere, didicī", en: "to learn (only three principal parts)" },
          { la: "dormiō, dormīre, dormīvī, dormītum", en: "to sleep" },
          { la: "eō, īre, iī, itum", en: "to go" },
          { la: "errō, errāre, errāvī, errātum", en: "to wander; to err, to go astray, to make a mistake" },
          { la: "exspectō, exspectāre, exspectāvī, exspectātum", en: "to look for, to expect, to await" },
          { la: "fugiō, fugere, fūgī, fugitūrum", en: "to flee, to hurry away; to escape, to go into exile; to avoid, to shun" },
          { la: "gaudeō, gaudēre, gāvīsus sum", en: "to be glad, to rejoice" },
          { la: "habeō, habēre, habuī, habitum", en: "to have, to hold, to possess; to consider, to regard" },
          { la: "hortor, hortārī, hortātus sum", en: "to encourage, to urge" },
          { la: "imperō, imperāre, imperāvī, imperātum (+ dat.)", en: "to give orders, to command" },
          { la: "invideō, invidēre, invīdī, invīsum", en: "to be envious; to (+ dat.) look at with envy, to envy, to be jealous of" },
          { la: "iuvō, iuvāre, iūvī, iūtum", en: "to help, to aid; to please" },
          { la: "labōrō, labōrāre, labōrāvī, labōrātum", en: "to labor, to work; to be in distress" },
          { la: "laudō, laudāre, laudāvī, laudātum", en: "to praise" },
          { la: "legō, legere, lēgī, lēctum", en: "to pick out, to choose, to read" },
          { la: "līberō, līberāre, līberāvī, līberātum", en: "to free, to liberate" },
          { la: "metuō, metuere, metuī", en: "to fear, to dread; to be afraid for (+ dat.)" },
          { la: "moneō, monēre, monuī, monitum", en: "to remind, to advise, to warn" },
          { la: "moveō, movēre, mōvī, mōtum", en: "to move, to arouse, to affect" },
          { la: "nesciō, nescīre, nescīvī, nescītum", en: "not to know, to be ignorant" },
          { la: "pateō, patēre, patuī", en: "to be open, to lie open; to be accessible, to be evident" },
          { la: "petō, petere, petīvī, petītum", en: "to seek, to aim at, to beg, to beseech, to ask" },
          { la: "placeō, placēre, placuī, placitum (+ dat.)", en: "to be pleasing to, to please" },
          { la: "possum, posse, potuī", en: "to be able, can, could, to have power" },
          { la: "quaerō, quaerere, quaesīvī, quaesītum", en: "to seek, to strive for, to look for; to ask, to inquire, to inquire into" },
          { la: "redeō, redīre, rediī, reditum", en: "to go back, to return" },
          { la: "relinquō, relinquere, relīquī, relictum", en: "to leave behind, to leave, to abandon, to desert" },
          { la: "respondeō, respondēre, respondī, respōnsum", en: "to answer" },
          { la: "rīdeō, rīdēre, rīsī, rīsum", en: "to laugh, to laugh at" },
          { la: "rogō, rogāre, rogāvī, rogātum", en: "to ask" },
          { la: "sapiō, sapere, sapīvī", en: "to have good taste; to have good sense, to be wise" },
          { la: "sciō, scīre, scīvī, scītum", en: "to know" },
          { la: "scrībō, scrībere, scrīpsī, scrīptum", en: "to write, to compose" },
          { la: "spērō, spērāre, spērāvī, spērātum", en: "to hope for, to hope (that)" },
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist" },
          { la: "taceō, tacēre, tacuī, tacitum", en: "to be silent, to leave unmentioned" },
          { la: "tangō, tangere, tetigī, tāctum", en: "to touch" },
          { la: "teneō, tenēre, tenuī, tentum", en: "to hold, to keep, to possess, to restrain" },
          { la: "timeō, timēre, timuī", en: "to fear, to be afraid (of)" },
          { la: "veniō, venīre, vēnī, ventum", en: "to come, to arrive" },
          { la: "videō, vidēre, vīdī, vīsum", en: "to see; to observe, to understand" },
          { la: "vocō, vocāre, vocāvī, vocātum", en: "to call, to summon" }
        ] },
        { title: "Older little words", items: [
          { la: "ā / ab (+abl.)", en: "from, away from; by (<i>ab</i> before a vowel or h)" },
          { la: "ad", note: "preposition (takes the accusative)", en: "to, up to, near to" },
          { la: "bene", en: "well, satisfactorily, quite" },
          { la: "crās", en: "tomorrow" },
          { la: "cum", en: "(conj.+ subj.) when, since, although; (conj.+ indic.) when" },
          { la: "cūr", en: "why" },
          { la: "diū", en: "long, for a long time" },
          { la: "et", en: "and; even" },
          { la: "ex (or) ē", note: "preposition (takes the ablative)", en: "out of, from, from within; by reason of, on account of" },
          { la: "heri", en: "yesterday" },
          { la: "in", note: "preposition (+ abl.)", en: "in, on" },
          { la: "in", note: "preposition (+ acc.)", en: "into, toward; against" },
          { la: "ita", en: "so, thus" },
          { la: "iterum", en: "again, a second time" },
          { la: "nē", en: "not, in order that... not, that... not, in order not to" },
          { la: "nōn", en: "not" },
          { la: "numquam", en: "never" },
          { la: "nunc", en: "now, at present" },
          { la: "per (+acc.)", en: "through; (with a reflexive pronoun) by: <i>per sē</i>, by himself (it takes the accusative)" },
          { la: "post (+acc.)", en: "after, behind" },
          { la: "propter", note: "preposition (takes the accusative)", en: "because of, on account of" },
          { la: "quam", en: "(conj. after comparatives) than; (adv. before superlatives) as… as possible" },
          { la: "quandō", en: "when" },
          { la: "quidem", en: "indeed, certainly, at least, even" },
          { la: "saepe", en: "often" },
          { la: "semel", en: "a single time, once, once and for all, simultaneously" },
          { la: "semper", en: "always" },
          { la: "sī", en: "if" },
          { la: "sine", note: "preposition (takes the ablative)", en: "without" },
          { la: "tam", en: "so, to such a degree" },
          { la: "ubi", en: "where, when" },
          { la: "unde", en: "whence, from what or which place, from which, from whom" },
          { la: "ut (+ subj.)", en: "in order that, so that, that, in order to, so as to, to" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
