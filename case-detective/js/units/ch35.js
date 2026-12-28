/*
 * Case Detective: chapter 35 of Wheelock's Latin (7th edition), the eighth chapter of 9th grade (Latin III).  (2.38)
 * The dative with adjectives, with special verbs and with compound verbs.
 *
 * Thirteen case files, fourteen questions each:
 *     c35-adjs       1  the dative with adjectives: mātrī cāra, "dear to her mother"; similis, pār, ūtilis, fidēlis
 *     c35-trust      2  crēdō, ignōscō, parcō: "give trust to", "grant pardon to", "be lenient to"
 *     c35-obey       3  pāreō, serviō, imperō: "be obedient to", "be a slave to", "give orders to"
 *     c35-please     4  placeō, noceō, studeō: "be pleasing to", "do harm to", "be eager for"
 *     c35-win        5  persuādeō, nūbō and all eleven together
 *     c35-iubet      6  a dative or an accusative? imperat eīs beside iubet eōs; iuvō, laudō, audiō, mīror
 *     c35-prons      7  the pronouns: mihi, tibi, eī, huic, cui, nōbīs, vōbīs, eīs
 *     c35-two        8  two objects: a person in the dative, a thing in the accusative (hoc tibi ignōscō)
 *     c35-comp       9  the compounds: antepōnō, praestō, subrīdeō and what a prefix does
 *     c35-forms     10  the new verbs through the tenses, the subjunctive and the infinitives: pepercī, parsūrus
 *     c35-why       11  why a dative? the receiver, an adjective, a special verb, a compound, the doer with -ndus
 *     c35-words     12  the chapter's words
 *     c35-final     13  everything together
 *
 * The dative, by the book. Many adjectives of attitude, quality and relation are followed by a dative that tells toward
 * whom or what the adjective points: friendly, dear, faithful, pleasant, like, unlike, equal, useful. Eleven common verbs
 * take a dative where English has an object: crēdō, ignōscō, imperō, noceō, nūbō, parcō, pāreō, persuādeō, placeō, serviō,
 * studeō; each says something "to" someone (noceō: do harm to). They have an active and a passive in the third person
 * alone, so no question puts one of them into a personal passive. Many compounds take a dative when their prefix has the
 * force of its preposition (antepōnō, praestō, subrīdeō); one with an object of its own takes both: vēritātem pecūniae
 * antepōnit. iubeō, iuvō and the most of the other verbs keep the accusative.
 *
 * Never here: imperō and persuādeō with ut (chapter 36); the dative of possession (mihi est) and of purpose; similis with a
 * genitive (named nowhere); praesum, adsum, invideō and praepōnō as words of a sentence (they stand in no list; invideō and
 * praepōnō stand on the Notebook's chart alone); crēdō with an accusative of the thing (named once, in file 8). nūbō is said
 * of a bride. noceō has a storm, a word, anger or a delay as its subject, never a person who hurts another.
 *
 * The cards: the four cases of one word (Latin); the names of the cases; the reason for a dative (DATW); a form card.
 * Tags: "goes with X" (X the headword of the adjective or verb that takes the dative), "indirect object" (the receiver,
 * chapter 3's name), "by whom" (the doer with -ndus, chapter 24), "deponent" (mīror), and those of the older chapters.
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* lemma (the headword of the vocabulary file) -> a short meaning; it never gives the job away. The older words
     say what the units of chapters 9 to 27 say. */
  var LEX = {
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
    /* ============================ FILE 1 ============================ */
    {
      id: "c35-adjs", n: 1, title: "Dear to Whom?", notebook: "c35-adjectives",
      blurb: "Adjectives that point to someone: dear to, useful to, like.",
      briefing: [
        { mood: "wave",
          say: "“Dear to her mother”: some adjectives point to someone. In Latin that someone stands in the dative: <i>mātrī cāra</i>." },
        { mood: "think",
          say: "Which ones do it? Words for a feeling, a use or a likeness: dear, friendly, faithful, pleasant, useful, like, unlike, equal." },
        { mood: "point", point: "notebook",
          say: "Your Notebook has three of them with their datives: <i>cārus</i> stands beside <i>mātrī</i>, <i>iūcundus</i> beside <i>puellae</i>." },
        { mood: "search", show: "recap",
          say: "English often says “to”, but not always: “like her father” is <i>patrī similis</i>. Find the adjective, then ask: to whom?" }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "dat", text: "mātrī cāra: dear to her mother" },
          { k: "dat", text: "patrī similis: like her father" },
          { k: "dat", text: "rēgī fidēlis: loyal to the king" },
          { k: "dat", text: "omnibus ūtilis: useful to all" },
          { k: "dat", text: "frātrī pār: equal to her brother" }
        ]
      },
      questions: [
        { id: "c35-adjs-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The daughter is dear <u>to her mother</u>.”" + GAP_PROMPT,
          words: [n("Fīlia", "nom", "fīlia"), T(GOES(n("mātrī", "dat", "māter", { g: "to her mother" }), "cārus")), pr("cāra", "nom", "cārus", "dear"), P(v("est", "sum", "is"), ".")],
          translation: "The daughter is dear <b>to her mother</b>.",
          options: forms(["mātrī", "mātrem", "mātris", "mātre"]), answer: "mātrī",
          whyNot: {
            "mātrem": "<i>Mātrem</i> is accusative: the object of a verb like <i>amat</i>.",
            "mātris": "<i>Mātris</i> is “of her mother”.",
            "mātre": "<i>Mātre</i> is ablative: “with her mother” is <i>cum mātre</i>."
          },
          clues: [
            { say: "“Of her mother” ends in <b>-is</b>.", eliminates: "mātris" },
            { say: "Nobody does anything to the mother: there is no object.", eliminates: "mātrem" }
          ],
          why: "Dear to whom? <i>Cārus</i> points to someone, and that someone is a dative: <i>mātrī cāra</i>, “dear to her mother”." },
        { id: "c35-adjs-2", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Custōdiae", "nom", "custōdia", { g: "guards" }), T(GOES(n("rēgī", "dat", "rēx"), "fidēlis")), pr("fidēlēs", "nom", "fidēlis", "loyal"), P(v("sunt", "sum", "are"), ".")],
          translation: "The guards are loyal to the <b>king</b>.",
          options: cases(["dat", "abl", "gen", "acc"]), answer: "dat",
          whyNot: {
            "abl": "The ablative is <i>rēge</i>, with a short <b>-e</b>.",
            "gen": "“Of the king” is <i>rēgis</i>.",
            "acc": "The accusative is <i>rēgem</i>. It would be the object of a verb."
          },
          clues: [
            { say: "It is not “of the king”.", eliminates: "gen" },
            { say: "The ablative of this noun ends in <b>-e</b>.", eliminates: "abl" }
          ],
          why: "Loyal to whom? <i>Fidēlis</i> takes a dative, and <b>-ī</b> is the dative of <i>rēx</i>: <i>rēgī fidēlēs</i>." },
        { id: "c35-adjs-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl is like <u>her father</u>.”" + GAP_PROMPT,
          words: [n("Puella", "nom", "puella"), T(GOES(n("patrī", "dat", "pater", { g: "her father" }), "similis")), pr("similis", "nom", "similis", "like"), P(v("est", "sum", "is"), ".")],
          translation: "The girl is like <b>her father</b>.",
          options: forms(["patrī", "patrem", "patre", "patrēs"]), answer: "patrī",
          whyNot: {
            "patrem": "“Like him”: English has no “to”. But <i>similis</i> takes no accusative.",
            "patre": "<i>Patre</i> is ablative: “with her father” is <i>cum patre</i>.",
            "patrēs": "<i>Patrēs</i> is “fathers”, more than one."
          },
          clues: [
            { say: "She has one father.", eliminates: "patrēs" },
            { say: "Think of “similar to”. An object is not wanted.", eliminates: "patrem" }
          ],
          why: "<i>Similis</i> is “similar to”: <i>patrī similis</i>, “like her father”. The “to” hides in English, the dative does not." },
        { id: "c35-adjs-4", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [n("Soror", "nom", "soror"), GOES(n("frātrī", "dat", "frāter"), "dissimilis"), T(pr("dissimilis", "nom", "dissimilis", "unlike, different")), P(v("est", "sum", "is"), ".")],
          translation: "The sister is <b>unlike</b> her brother.",
          options: meanings([["unl", "unlike"], ["lik", "like"], ["dea", "dear to"], ["equ", "equal to"]]), answer: "unl",
          whyNot: {
            "lik": "“Like” is <i>similis</i>. Look at the front of the word.",
            "dea": "“Dear to” is <i>cārus, cāra, cārum</i>.",
            "equ": "“Equal to” is <i>pār</i>."
          },
          clues: [
            { say: "The first letters, <i>dis-</i>, turn the meaning around.", eliminates: "lik" },
            { say: "No feeling is told here, only how the two compare.", eliminates: "dea" }
          ],
          why: "<i>Dis-</i> and <i>similis</i>: “not similar”, so “unlike”. It takes the same dative: <i>frātrī dissimilis</i>." },
        { id: "c35-adjs-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The book is useful <u>to all</u>.”" + GAP_PROMPT,
          words: [n("Liber", "nom", "liber"), T(GOES(pr("omnibus", "dat", "omnis", "to all"), "ūtilis")), pr("ūtilis", "nom", "ūtilis", "useful"), P(v("est", "sum", "is"), ".")],
          translation: "The book is useful <b>to all</b>.",
          options: forms(["omnibus", "omnēs", "omnium", "omnī"]), answer: "omnibus",
          whyNot: {
            "omnēs": "<i>Omnēs</i> is “all” as a subject or an object.",
            "omnium": "<i>Omnium</i> is “of all”.",
            "omnī": "<i>Omnī</i> is singular: “to every single one”."
          },
          clues: [
            { say: "“All” is more than one.", eliminates: "omnī" },
            { say: "“Of all” ends in <b>-ium</b>.", eliminates: "omnium" }
          ],
          why: "Useful to whom? To all: the dative plural <i>omnibus</i>, beside <i>ūtilis</i>." },
        { id: "c35-adjs-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The queen is <u>equal</u> to the king.”" + GAP_PROMPT,
          words: [n("Rēgīna", "nom", "rēgīna"), GOES(n("rēgī", "dat", "rēx"), "pār"), T(pr("pār", "nom", "pār", "equal")), P(v("est", "sum", "is"), ".")],
          translation: "The queen is <b>equal</b> to the king.",
          options: forms(["pār", "cāra", "amīca", "similis"]), answer: "pār",
          whyNot: {
            "cāra": "<i>Cāra</i> is “dear”.",
            "amīca": "<i>Amīca</i> is “friendly”.",
            "similis": "<i>Similis</i> is “like”: they look alike. “Equal” says more."
          },
          clues: [
            { say: "Nothing is said of love.", eliminates: "cāra" },
            { say: "She does not look like him. She has the same rank.", eliminates: "similis" }
          ],
          why: "<i>Pār</i>, genitive <i>paris</i>: “equal”, with a dative. A “pair” is two equals." },
        { id: "c35-adjs-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The king is friendly <u>to the sailors</u>.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), T(GOES(n("nautīs", "dat", "nauta", { g: "to the sailors" }), "amīcus")), pr("amīcus", "nom", "amīcus", "friendly"), P(v("est", "sum", "is"), ".")],
          translation: "The king is friendly <b>to the sailors</b>.",
          options: forms(["nautīs", "nautās", "nautārum", "nautae"]), answer: "nautīs",
          whyNot: {
            "nautās": "<i>Nautās</i> is an object, and <i>est</i> has none.",
            "nautārum": "“Of the sailors” would make <i>amīcus</i> a noun: their friend.",
            "nautae": "<i>Nautae</i> can be “to the sailor”, but only one."
          },
          clues: [
            { say: "There is more than one sailor.", eliminates: "nautae" },
            { say: "It is not “of the sailors”.", eliminates: "nautārum" }
          ],
          why: "Here <i>amīcus</i> is the adjective, “friendly”. Friendly to whom? <i>Nautīs</i>, dative plural." },
        { id: "c35-adjs-8", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Fābula", "nom", "fābula"), T(GOES(n("puerīs", "dat", "puer"), "iūcundus")), pr("iūcunda", "nom", "iūcundus", "pleasant"), P(v("erat", "sum", "was"), ".")],
          translation: "The story was pleasant to the <b>boys</b>.",
          options: cases(["dat", "abl", "acc", "gen"]), answer: "dat",
          whyNot: {
            "abl": "The form fits, but then we want “with” or “by”. Here it is “to”.",
            "acc": "The accusative plural is <i>puerōs</i>.",
            "gen": "“Of the boys” is <i>puerōrum</i>."
          },
          clues: [
            { say: "<b>-īs</b> has two names. Ask the adjective which one it wants.", eliminates: "abl" },
            { say: "“Of the boys” is a longer word.", eliminates: "gen" }
          ],
          why: "<b>-īs</b> can be dative or ablative. <i>Iūcunda</i>, “pleasant”, decides: pleasant to whom?" },
        { id: "c35-adjs-9", type: "choice", shuffle: true, prompt: LATIN("You (sg.) are dear to me."),
          options: forms(["Mihi cārus es", "Mē cārus es", "Tibi cārus sum", "Mihi cārus est"]), answer: "Mihi cārus es",
          whyNot: {
            "Mē cārus es": "<i>Mē</i> is no dative. “To me” is another form of <i>ego</i>.",
            "Tibi cārus sum": "Turned around: “I am dear to you (sg.)”.",
            "Mihi cārus est": "That is “he is dear to me”."
          },
          clues: [
            { say: "“You (sg.)” sits in the ending <b>-s</b>.", eliminates: "Mihi cārus est" },
            { say: "Dear to whom? To me.", eliminates: "Tibi cārus sum" }
          ],
          why: "“To me” is <i>mihi</i>, the dative of <i>ego</i>: <i>mihi cārus</i>, “dear to me”." },
        { id: "c35-adjs-10", type: "choice", shuffle: true, prompt: HALF("urbī ūtilis"),
          options: meanings([["tci", "useful to the city"], ["ici", "useful in the city"], ["wci", "useful with the city"], ["fci", "useful from the city"]]), answer: "tci",
          whyNot: {
            "ici": "“In the city” is <i>in urbe</i>.",
            "wci": "“With the city” is <i>cum urbe</i>.",
            "fci": "“From the city” is <i>ex urbe</i>."
          },
          clues: [
            { say: "There is no little word such as <i>in</i> here.", eliminates: "ici" },
            { say: "And none such as <i>ex</i>.", eliminates: "fci" }
          ],
          why: "<i>Urbī</i> is the dative of <i>urbs</i>: “to the city”. <i>Ūtilis</i> with a dative: useful to someone or something." },
        { id: "c35-adjs-11", type: "choice", shuffle: true, prompt: "Which adjective points to someone in the dative?",
          options: forms(["fidēlis", "longus", "brevis", "plēnus"]), answer: "fidēlis",
          whyNot: {
            "longus": "“Long” to whom? A road is long all by itself.",
            "brevis": "“Short” to whom? A letter is short all by itself.",
            "plēnus": "<i>Plēnus</i>, “full”, asks “of what?”, not “to whom?”"
          },
          clues: [
            { say: "A length needs nobody.", eliminates: "longus" },
            { say: "“Full” asks for a thing: of what?", eliminates: "plēnus" }
          ],
          why: "<i>Fidēlis</i> is a word of feeling: “faithful, loyal”. It asks “to whom?”, and the answer is a dative." },
        { id: "c35-adjs-12", type: "choice", shuffle: true, gap: true,
          prompt: "“Our friends were loyal <u>to us</u>.”" + GAP_PROMPT,
          words: [n("Amīcī", "nom", "amīcus", { g: "our friends" }), T(GOES(pr("nōbīs", "dat", "ego", "to us"), "fidēlis")), pr("fidēlēs", "nom", "fidēlis", "loyal"), P(v("erant", "sum", "were"), ".")],
          translation: "Our friends were loyal <b>to us</b>.",
          options: forms(["nōbīs", "nōs", "vōbīs", "noster"]), answer: "nōbīs",
          whyNot: {
            "nōs": "<i>Nōs</i> is “we” or “us” as an object.",
            "vōbīs": "<i>Vōbīs</i> is “to you (pl.)”.",
            "noster": "<i>Noster</i> is “our”."
          },
          clues: [
            { say: "Loyal to whom? To the speakers.", eliminates: "vōbīs" },
            { say: "<i>Erant</i> never has an object.", eliminates: "nōs" }
          ],
          why: "<i>Fidēlis</i> points to someone in the dative: <i>nōbīs</i>, “to us”." },
        { id: "c35-adjs-13", type: "choice", shuffle: true, gap: true,
          prompt: "“Liberty is sweet <u>to the people</u>.”" + GAP_PROMPT,
          words: [n("Lībertās", "nom", "lībertās"), T(GOES(n("populō", "dat", "populus", { g: "to the people" }), "dulcis")), pr("dulcis", "nom", "dulcis", "sweet"), P(v("est", "sum", "is"), ".")],
          translation: "Liberty is sweet <b>to the people</b>.",
          options: forms(["populō", "populum", "populī", "populus"]), answer: "populō",
          whyNot: {
            "populum": "<i>Populum</i> is accusative: an object.",
            "populī": "<i>Populī</i> is “of the people”.",
            "populus": "<i>Populus</i> is the subject, but <i>lībertās</i> is that already."
          },
          clues: [
            { say: "The subject of <i>est</i> is <i>lībertās</i>.", eliminates: "populus" },
            { say: "“Of the people” ends in <b>-ī</b>.", eliminates: "populī" }
          ],
          why: "Sweet to whom? <i>Dulcis</i> takes a dative here: <i>populō dulcis</i>." },
        { id: "c35-adjs-14", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>To whom</u> is money useful?”" + GAP_PROMPT,
          words: [T(GOES(pr("Cui", "dat", "quis", "to whom?"), "ūtilis")), n("pecūnia", "nom", "pecūnia"), pr("ūtilis", "nom", "ūtilis", "useful"), P(v("est", "sum", "is"), "?")],
          translation: "<b>To whom</b> is money useful?",
          options: forms(["Cui", "Quem", "Cuius", "Quōs"]), answer: "Cui",
          whyNot: {
            "Quem": "<i>Quem</i> is “whom?”, an object.",
            "Cuius": "<i>Cuius</i> is “whose?”",
            "Quōs": "<i>Quōs</i> is “whom?” of more than one, an object."
          },
          clues: [
            { say: "“Whose?” is another question.", eliminates: "Cuius" },
            { say: "<i>Est</i> never has an object.", eliminates: "Quem" }
          ],
          why: "This is the question to ask beside every such adjective: <i>cui?</i>, “to whom?” The answer is a dative." }
      ]
    },
    /* ============================ FILE 2 ============================ */
    {
      id: "c35-trust", n: 2, title: "Believe Me, Forgive Us", notebook: "c35-special-2",
      blurb: "Three verbs that give something: trust, pardon, mercy.",
      briefing: [
        { mood: "wave",
          say: "“I believe you”: you expect an object, <i>tē</i>. But the Romans said <i>tibi crēdō</i>, “I give my trust to you”. That is a dative!" },
        { mood: "think",
          say: "Learn each verb with its “to”: <i>crēdō</i>, give trust to; <i>ignōscō</i>, grant pardon to; <i>parcō</i>, be lenient to." },
        { mood: "point", point: "notebook",
          say: "Your Notebook shows <i>ignōscō</i> with <i>puerīs</i> and <i>crēdō</i> with <i>verbīs</i>. The accusative stands under each, for other verbs." },
        { mood: "search", show: "recap",
          say: "Plain English comes last: “I forgive you”. The “to” is gone, but the dative stays: <i>tibi ignōscō</i>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "crēdō: give trust to, believe" },
          { k: "verb", text: "ignōscō: grant pardon to, forgive" },
          { k: "verb", text: "parcō: be lenient to, spare" },
          { k: "dat", text: "mihi crēdit: believes me" },
          { k: "dat", text: "nōbīs ignōvit: forgave us" }
        ]
      },
      questions: [
        { id: "c35-trust-1", type: "choice", shuffle: true, gap: true,
          prompt: "“Believe <u>me</u>, friend!”" + GAP_PROMPT,
          words: [T(GOES(pr("Mihi", "dat", "ego", "me"), "crēdō")), P(iv("crēde", "crēdō", "believe!"), ","), P(n("amīce", "voc", "amīcus"), "!")],
          translation: "Believe <b>me</b>, friend!",
          options: forms(["Mihi", "Mē", "Ego", "Meus"]), answer: "Mihi",
          whyNot: {
            "Mē": "In English “me” is an object. <i>Crēdō</i> wants “to me”.",
            "Ego": "<i>Ego</i> is “I”, a subject.",
            "Meus": "<i>Meus</i> is “my”."
          },
          clues: [
            { say: "The speaker is not the one who believes.", eliminates: "Ego" },
            { say: "Say it word for word: “give your trust to …”", eliminates: "Mē" }
          ],
          why: "<i>Crēdō</i>: “give trust to”. So the person is a dative: <i>mihi crēde</i>, “trust to me”, plain “believe me”." },
        { id: "c35-trust-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The judge believes <u>the farmer</u>.”" + GAP_PROMPT,
          words: [n("Iūdex", "nom", "iūdex"), T(GOES(n("agricolae", "dat", "agricola"), "crēdō")), P(v("crēdit", "crēdō", "believes"), ".")],
          translation: "The judge believes <b>the farmer</b>.",
          options: forms(["agricolae", "agricolam", "agricolās", "agricola"]), answer: "agricolae",
          whyNot: {
            "agricolam": "<i>Agricolam</i> would do for <i>videt</i>, “sees”. <i>Crēdit</i> wants a dative.",
            "agricolās": "<i>Agricolās</i> is “farmers”, and it is an object.",
            "agricola": "Then the farmer would be the one who believes."
          },
          clues: [
            { say: "The one who believes is the judge.", eliminates: "agricola" },
            { say: "“He gives trust to …”: that is no object.", eliminates: "agricolam" }
          ],
          why: "Whom does he believe? In Latin: to whom does he give his trust? <i>Agricolae</i>, dative." },
        { id: "c35-trust-3", type: "choice", shuffle: true, prompt: LITERAL("tibi crēdō"),
          options: meanings([["iy", "I give trust to you (sg.)"], ["yi", "You (sg.) give trust to me"], ["by", "I am trusted by you (sg.)"], ["fy", "I take trust from you (sg.)"]]), answer: "iy",
          whyNot: {
            "yi": "That is <i>mihi crēdis</i>.",
            "by": "“Am trusted” is passive. <i>Crēdō</i> is active.",
            "fy": "“From you” is <i>ā tē</i>."
          },
          clues: [
            { say: "The ending <b>-ō</b> says who does it.", eliminates: "yi" },
            { say: "<b>-ō</b> is an active ending.", eliminates: "by" }
          ],
          why: "Word for word, then in plain English: “I give trust to you”, so “I believe you”." },
        { id: "c35-trust-4", type: "choice", shuffle: true, gap: true,
          prompt: "“Forgive <u>us</u>, mother!”" + GAP_PROMPT,
          words: [iv("Ignōsce", "ignōscō", "forgive!"), T(GOES(P(pr("nōbīs", "dat", "ego", "us"), ","), "ignōscō")), P(n("māter", "voc", "māter"), "!")],
          translation: "Forgive <b>us</b>, mother!",
          options: forms(["nōbīs", "nōs", "noster", "vōbīs"]), answer: "nōbīs",
          whyNot: {
            "nōs": "<i>Nōs</i> is “we” or “us” as an object. <i>Ignōscō</i> takes none.",
            "noster": "<i>Noster</i> is “our”.",
            "vōbīs": "<i>Vōbīs</i> is “to you (pl.)”."
          },
          clues: [
            { say: "The speakers mean themselves.", eliminates: "vōbīs" },
            { say: "“Grant pardon to …”: no object.", eliminates: "nōs" }
          ],
          why: "<i>Ignōscō</i>: “grant pardon to”. To whom? <i>Nōbīs</i>, the dative of <i>nōs</i>." },
        { id: "c35-trust-5", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Pater", "nom", "pater"), T(GOES(n("fīliīs", "dat", "fīlius", { g: "sons" }), "ignōscō")), P(v("ignōscit", "ignōscō", "forgives"), ".")],
          translation: "The father forgives his <b>sons</b>.",
          options: cases(["dat", "abl", "acc", "gen"]), answer: "dat",
          whyNot: {
            "abl": "The form could be that, but “grant pardon with the sons”? No.",
            "acc": "The accusative is <i>fīliōs</i>. English has an object here, Latin has none.",
            "gen": "“Of the sons” is <i>fīliōrum</i>."
          },
          clues: [
            { say: "The accusative plural ends in <b>-ōs</b>.", eliminates: "acc" },
            { say: "“To whom does he grant pardon?” That is the question.", eliminates: "abl" }
          ],
          why: "<i>Ignōscit</i>, “grants pardon to”, wants a dative: <i>fīliīs</i>. In English: “forgives his sons”." },
        { id: "c35-trust-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The king <u>forgave</u> the soldiers.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), GOES(n("mīlitibus", "dat", "mīles"), "ignōscō"), T(P(v("ignōvit", "ignōscō", "forgave"), "."))],
          translation: "The king <b>forgave</b> the soldiers.",
          options: forms(["ignōvit", "ignōscit", "crēdidit", "laudāvit"]), answer: "ignōvit",
          whyNot: {
            "ignōscit": "<i>Ignōscit</i> is “forgives”, now.",
            "crēdidit": "<i>Crēdidit</i> is “believed”.",
            "laudāvit": "<i>Laudāvit</i> is “praised”, and it would want <i>mīlitēs</i>."
          },
          clues: [
            { say: "It is told of the past.", eliminates: "ignōscit" },
            { say: "<i>Mīlitibus</i> is a dative: no verb with an object.", eliminates: "laudāvit" }
          ],
          why: "<i>Ignōscō, ignōscere, ignōvī, ignōtum</i>: “forgive”, with the dative <i>mīlitibus</i>." },
        { id: "c35-trust-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The leader spared <u>the city</u>.”" + GAP_PROMPT,
          words: [n("Dux", "nom", "dux"), T(GOES(n("urbī", "dat", "urbs"), "parcō")), P(v("pepercit", "parcō", "spared"), ".")],
          translation: "The leader spared <b>the city</b>.",
          options: forms(["urbī", "urbem", "urbe", "urbis"]), answer: "urbī",
          whyNot: {
            "urbem": "<i>Urbem</i> would do for <i>servāvit</i>, “saved”. <i>Pepercit</i> wants a dative.",
            "urbe": "<i>Urbe</i> is ablative: “in the city” is <i>in urbe</i>.",
            "urbis": "<i>Urbis</i> is “of the city”."
          },
          clues: [
            { say: "“Of the city” ends in <b>-is</b>.", eliminates: "urbis" },
            { say: "He was lenient. To what?", eliminates: "urbem" }
          ],
          why: "<i>Parcō</i>: “be lenient to, spare”. So the city is a dative: <i>urbī pepercit</i>." },
        { id: "c35-trust-8", type: "choice", shuffle: true, prompt: THIRD("parcō, parcere"),
          options: forms(["pepercī", "pepulī", "pāruī", "petīvī"]), answer: "pepercī",
          whyNot: {
            "pepulī": "<i>Pepulī</i> comes from <i>pellō</i>, “strike, push”.",
            "pāruī": "<i>Pāruī</i> comes from <i>pāreō</i>, “obey”.",
            "petīvī": "<i>Petīvī</i> comes from <i>petō</i>, “seek”."
          },
          clues: [
            { say: "The verb means “spare”, not “obey”.", eliminates: "pāruī" },
            { say: "It doubles its first letter, and it keeps its <b>c</b>.", eliminates: "pepulī" }
          ],
          why: "<i>Parcō, parcere, pepercī, parsūrum</i>: like <i>cadō, cecidī</i>, the third part doubles its beginning." },
        { id: "c35-trust-9", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Cīvēs", "nom", "cīvis"), GOES(n("rūmōrī", "dat", "rūmor"), "crēdō"), NON(), T(P(vq("crēdunt", "crēdō", "believe, trust"), "."))],
          translation: "The citizens do not <b>believe</b> the rumor.",
          options: meanings([["bel", "they believe"], ["for", "they forgive"], ["spa", "they spare"], ["hea", "they hear"]]), answer: "bel",
          whyNot: {
            "for": "“They forgive” is <i>ignōscunt</i>.",
            "spa": "“They spare” is <i>parcunt</i>.",
            "hea": "“They hear” is <i>audiunt</i>, with an accusative."
          },
          clues: [
            { say: "A rumor has done no wrong that needs pardon.", eliminates: "for" },
            { say: "They hear it well enough. But is it true?", eliminates: "hea" }
          ],
          why: "<i>Rūmōrī crēdunt</i>: they give trust to the rumor. With <i>nōn</i>: they do not believe it." },
        { id: "c35-trust-10", type: "choice", shuffle: true, gap: true,
          prompt: "“Spare <u>the books</u>, boys!”" + GAP_PROMPT,
          words: [iv("Parcite", "parcō", "spare!"), T(GOES(P(n("librīs", "dat", "liber", { g: "books" }), ","), "parcō")), P(n("puerī", "voc", "puer"), "!")],
          translation: "Spare <b>the books</b>, boys!",
          options: forms(["librīs", "librōs", "librōrum", "librī"]), answer: "librīs",
          whyNot: {
            "librōs": "<i>Librōs</i> would do for <i>legite</i>, “read!” <i>Parcite</i> wants a dative.",
            "librōrum": "<i>Librōrum</i> is “of the books”.",
            "librī": "<i>Librī</i> is “books” as a subject, or “of a book”."
          },
          clues: [
            { say: "“Be lenient to …”: no object.", eliminates: "librōs" },
            { say: "“Of the books” is a longer word.", eliminates: "librōrum" }
          ],
          why: "“Be lenient to the books!” <i>Parcō</i> takes the dative of a thing as well: <i>librīs</i>." },
        { id: "c35-trust-11", type: "choice", shuffle: true, prompt: LATIN("Forgive me, father!"),
          options: forms(["Ignōsce mihi, pater", "Ignōsce mē, pater", "Ignōscite mihi, pater", "Ignōscit mihi pater"]), answer: "Ignōsce mihi, pater",
          whyNot: {
            "Ignōsce mē, pater": "<i>Mē</i> is an object. <i>Ignōscō</i> takes none.",
            "Ignōscite mihi, pater": "<i>Ignōscite</i> speaks to more than one.",
            "Ignōscit mihi pater": "“Father forgives me”: that is told, not asked."
          },
          clues: [
            { say: "One father is asked.", eliminates: "Ignōscite mihi, pater" },
            { say: "It is an order, no news.", eliminates: "Ignōscit mihi pater" }
          ],
          why: "The order to one person is <i>ignōsce</i>, and “me” is the dative <i>mihi</i>." },
        { id: "c35-trust-12", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>We will spare</u> the old men.”" + GAP_PROMPT,
          words: [GOES(n("Senibus", "dat", "senex", { g: "old men" }), "parcō"), T(P(v("parcēmus", "parcō", "we will spare"), "."))],
          translation: "<b>We will spare</b> the old men.",
          options: forms(["parcēmus", "parcimus", "pepercimus", "parcēbāmus"]), answer: "parcēmus",
          whyNot: {
            "parcimus": "<i>Parcimus</i> is “we spare”, now.",
            "pepercimus": "<i>Pepercimus</i> is “we spared”.",
            "parcēbāmus": "<i>Parcēbāmus</i> is “we were sparing”."
          },
          clues: [
            { say: "<i>-bā-</i> would be the past.", eliminates: "parcēbāmus" },
            { say: "It has not happened yet, and it is not happening now.", eliminates: "parcimus" }
          ],
          why: "Third conjugation: the future has <i>-ē-</i>, <i>parcēmus</i>. The old men stand in the dative." },
        { id: "c35-trust-13", type: "choice", shuffle: true, prompt: SAYS("vir cui crēdō"),
          options: meanings([["wib", "the man whom I believe"], ["wbm", "the man who believes me"], ["wit", "the man with whom I believe"], ["wsb", "the man whose word I hear"]]), answer: "wib",
          whyNot: {
            "wbm": "That is <i>vir quī mihi crēdit</i>.",
            "wit": "“With whom” is <i>cum quō</i>.",
            "wsb": "“Whose” is <i>cuius</i>, and “I hear” is <i>audiō</i>."
          },
          clues: [
            { say: "<i>Crēdō</i>: the speaker is the one who believes.", eliminates: "wbm" },
            { say: "“Whose” is another form of <i>quī</i>.", eliminates: "wsb" }
          ],
          why: "<i>Cui</i> is a dative because of <i>crēdō</i>: “to whom I give trust”, so “whom I believe”." },
        { id: "c35-trust-14", type: "choice", shuffle: true, gap: true,
          prompt: "“She asked why <u>I had forgiven</u> them.”" + GAP_PROMPT,
          words: [v("Rogāvit", "rogō", "she asked"), CUR(), GOES(pr("eīs", "dat", "is", "them"), "ignōscō"), T(P(sv("ignōvissem", "ignōscō", "I had forgiven"), "."))],
          translation: "She asked why <b>I had forgiven</b> them.",
          options: forms(["ignōvissem", "ignōscerem", "ignōverim", "ignōveram"]), answer: "ignōvissem",
          whyNot: {
            "ignōscerem": "<i>Ignōscerem</i>: “why I was forgiving”, at the same time.",
            "ignōverim": "<i>Ignōverim</i> follows a present: <i>rogat cūr ignōverim</i>.",
            "ignōveram": "<i>Ignōveram</i> is indicative. An indirect question wants the subjunctive."
          },
          clues: [
            { say: "The forgiving came before the asking.", eliminates: "ignōscerem" },
            { say: "After “why” in such a clause stands a subjunctive.", eliminates: "ignōveram" }
          ],
          why: "<i>Ignōvisse</i> and <b>-m</b>: the pluperfect subjunctive, after <i>rogāvit</i>. “Them” is a dative again: <i>eīs</i>." }
      ]
    },
    /* ============================ FILE 3 ============================ */
    {
      id: "c35-obey", n: 3, title: "Orders Given, Orders Obeyed", notebook: "c35-special-1",
      blurb: "Command, obey, serve: three verbs with a “to” inside.",
      briefing: [
        { mood: "wave",
          say: "One person gives an order, another obeys. English has an object for both: “she commands him”, “he obeys her”. Latin has none." },
        { mood: "think",
          say: "Say it with the “to”: <i>imperō</i>, give orders to; <i>pāreō</i>, be obedient to; <i>serviō</i>, be a slave to." },
        { mood: "point", point: "notebook",
          say: "Your Notebook has <i>serviō</i> beside <i>patriae</i> and <i>pāreō</i> beside <i>rēgī</i>. Both nouns are datives." },
        { mood: "search",
          say: "Three false friends wait here: <i>servō</i> is “save”, <i>parō</i> is “prepare”, <i>parcō</i> is “spare”. Read each verb to its last letter!" },
        { mood: "search", show: "recap",
          say: "So who obeys whom? The verb’s ending shows the one who obeys. The dative shows the other one." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "imperō: give orders to, command" },
          { k: "verb", text: "pāreō: be obedient to, obey" },
          { k: "verb", text: "serviō: be a slave to, serve" },
          { k: "dat", text: "eī pārent: they obey him" },
          { k: "acc", text: "but eum servant: they save him" }
        ]
      },
      questions: [
        { id: "c35-obey-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The soldiers obey <u>the leader</u>.”" + GAP_PROMPT,
          words: [n("Mīlitēs", "nom", "mīles"), T(GOES(n("ducī", "dat", "dux"), "pāreō")), P(v("pārent", "pāreō", "obey"), ".")],
          translation: "The soldiers obey <b>the leader</b>.",
          options: forms(["ducī", "ducem", "duce", "ducis"]), answer: "ducī",
          whyNot: {
            "ducem": "<i>Ducem</i> is an object. <i>Pārent</i> says “they are obedient to …”.",
            "duce": "<i>Duce</i> is ablative: “with the leader” is <i>cum duce</i>.",
            "ducis": "<i>Ducis</i> is “of the leader”."
          },
          clues: [
            { say: "“Of the leader” is no answer here.", eliminates: "ducis" },
            { say: "“They are obedient to …”: no object.", eliminates: "ducem" }
          ],
          why: "<i>Pāreō</i>: “be obedient to”. To whom? <i>Ducī</i>, dative. Plain English says “obey the leader”." },
        { id: "c35-obey-2", type: "choice", shuffle: true, gap: true,
          prompt: "“Obey <u>the laws</u>, citizens!”" + GAP_PROMPT,
          words: [iv("Pārēte", "pāreō", "obey!"), T(GOES(P(n("lēgibus", "dat", "lēx", { g: "laws" }), ","), "pāreō")), P(n("cīvēs", "voc", "cīvis"), "!")],
          translation: "Obey <b>the laws</b>, citizens!",
          options: forms(["lēgibus", "lēgēs", "lēgum", "lēgī"]), answer: "lēgibus",
          whyNot: {
            "lēgēs": "<i>Lēgēs</i> would do for <i>legite</i>, “read!” <i>Pārēte</i> wants a dative.",
            "lēgum": "<i>Lēgum</i> is “of the laws”.",
            "lēgī": "<i>Lēgī</i> is a dative, but of one law."
          },
          clues: [
            { say: "There is more than one law.", eliminates: "lēgī" },
            { say: "“Be obedient to …”: no object.", eliminates: "lēgēs" }
          ],
          why: "“Be obedient to the laws!” The dative plural of the third declension ends in <b>-ibus</b>." },
        { id: "c35-obey-3", type: "choice", shuffle: true, prompt: LITERAL("patriae serviō"),
          options: meanings([["ic", "I am a slave to my country"], ["ci", "My country is a slave to me"], ["is", "I save my country"], ["if", "I am away from my country"]]), answer: "ic",
          whyNot: {
            "ci": "The ending <b>-ō</b> is “I”. The country is in the dative.",
            "is": "“I save” is <i>servō</i>, and it wants <i>patriam</i>.",
            "if": "“From my country” is <i>ā patriā</i>."
          },
          clues: [
            { say: "<i>Serviō</i> has an <b>i</b> before its <b>-ō</b>: it is not <i>servō</i>.", eliminates: "is" },
            { say: "Look at the ending: who is the subject?", eliminates: "ci" }
          ],
          why: "Hear the noun <i>servus</i> in it: “I am a slave to my country”. In plain English: “I serve my country”." },
        { id: "c35-obey-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailor <u>serves</u> the king.”" + GAP_PROMPT,
          words: [n("Nauta", "nom", "nauta"), GOES(n("rēgī", "dat", "rēx"), "serviō"), T(P(v("servit", "serviō", "serves"), "."))],
          translation: "The sailor <b>serves</b> the king.",
          options: forms(["servit", "servat", "imperat", "parat"]), answer: "servit",
          whyNot: {
            "servat": "<i>Servat</i> is “saves”, and it wants <i>rēgem</i>.",
            "imperat": "<i>Imperat</i> is “commands”. A sailor and his king: the other way around!",
            "parat": "<i>Parat</i> is “prepares”."
          },
          clues: [
            { say: "The king gives the orders, not the sailor.", eliminates: "imperat" },
            { say: "<i>Rēgī</i> is a dative. “Saves” wants an object.", eliminates: "servat" }
          ],
          why: "<i>Servit</i> comes from <i>serviō</i>, fourth conjugation, and takes the dative <i>rēgī</i>." },
        { id: "c35-obey-5", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Cōnsul", "nom", "cōnsul"), T(GOES(n("cīvibus", "dat", "cīvis", { g: "citizens" }), "imperō")), P(v("imperat", "imperō", "commands"), ".")],
          translation: "The consul commands the <b>citizens</b>.",
          options: cases(["dat", "abl", "acc", "gen"]), answer: "dat",
          whyNot: {
            "abl": "The form could be that, but he does not command “with the citizens”.",
            "acc": "The accusative is <i>cīvēs</i>. English has an object here, Latin has none.",
            "gen": "“Of the citizens” is <i>cīvium</i>."
          },
          clues: [
            { say: "“Of the citizens” ends in <b>-ium</b>.", eliminates: "gen" },
            { say: "“To whom does he give orders?” That is the question.", eliminates: "abl" }
          ],
          why: "<i>Imperat</i>, “gives orders to”, wants a dative: <i>cīvibus</i>. In English: “commands the citizens”." },
        { id: "c35-obey-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The queen <u>commands</u> the old man.”" + GAP_PROMPT,
          words: [n("Rēgīna", "nom", "rēgīna"), GOES(n("senī", "dat", "senex"), "imperō"), T(P(v("imperat", "imperō", "commands"), "."))],
          translation: "The queen <b>commands</b> the old man.",
          options: forms(["imperat", "iubet", "pāret", "servit"]), answer: "imperat",
          whyNot: {
            "iubet": "<i>Iubet</i>, “orders”, is close! But it wants the object <i>senem</i>.",
            "pāret": "<i>Pāret</i> is “obeys”.",
            "servit": "<i>Servit</i> is “serves”."
          },
          clues: [
            { say: "The queen gives the orders.", eliminates: "pāret" },
            { say: "<i>Senī</i> is a dative, no object.", eliminates: "iubet" }
          ],
          why: "<i>Imperō, imperāre</i>, first conjugation: “give orders to”. To whom? <i>Senī</i>, the dative of <i>senex</i>." },
        { id: "c35-obey-7", type: "choice", shuffle: true, prompt: LATIN("They obey you (sg.)."),
          options: forms(["Tibi pārent", "Tē pārent", "Eīs pārēs", "Tibi parant"]), answer: "Tibi pārent",
          whyNot: {
            "Tē pārent": "<i>Tē</i> is an object. <i>Pāreō</i> takes none.",
            "Eīs pārēs": "That is “you (sg.) obey them”.",
            "Tibi parant": "<i>Parant</i> is “they prepare”, from <i>parō</i>."
          },
          clues: [
            { say: "The ones who obey are “they”: which ending is that?", eliminates: "Eīs pārēs" },
            { say: "“They are obedient to you”: no object.", eliminates: "Tē pārent" }
          ],
          why: "“They” sits in <b>-ent</b>, “you (sg.)” is the dative <i>tibi</i>: “they are obedient to you”." },
        { id: "c35-obey-8", type: "choice", shuffle: true, prompt: SAYS("nōbīs imperat"),
          options: meanings([["hu", "he / she commands us"], ["uh", "we command him / her"], ["ou", "he / she obeys us"], ["hy", "he / she commands you (pl.)"]]), answer: "hu",
          whyNot: {
            "uh": "“We command” is <i>imperāmus</i>.",
            "ou": "“He / she obeys” is <i>pāret</i>.",
            "hy": "“You (pl.)” would be <i>vōbīs</i>."
          },
          clues: [
            { say: "The ending <b>-t</b> says who gives the order.", eliminates: "uh" },
            { say: "<i>Nōbīs</i> belongs to <i>nōs</i>, not to <i>vōs</i>.", eliminates: "hy" }
          ],
          why: "“He / she gives orders to us”: <i>nōbīs</i> is the dative. In plain English it is “commands us”." },
        { id: "c35-obey-9", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [CUR("Cūr"), GOES(n("lēgibus", "dat", "lēx"), "pāreō"), NON(), T(P(vq("pārētis", "pāreō", "obey"), "?"))],
          translation: "Why do you (pl.) not <b>obey</b> the laws?",
          options: meanings([["ob", "you (pl.) obey"], ["pr", "you (pl.) prepare"], ["sp", "you (pl.) spare"], ["co", "you (pl.) command"]]), answer: "ob",
          whyNot: {
            "pr": "“You (pl.) prepare” is <i>parātis</i>, from <i>parō</i>.",
            "sp": "“You (pl.) spare” is <i>parcitis</i>, from <i>parcō</i>.",
            "co": "“You (pl.) command” is <i>imperātis</i>."
          },
          clues: [
            { say: "It has an <i>-ē-</i>: second conjugation. “Prepare” has an <i>-ā-</i>.", eliminates: "pr" },
            { say: "Citizens and laws: who gives the orders?", eliminates: "co" }
          ],
          why: "<i>Pāreō, pārēre</i>: “obey”, with the dative <i>lēgibus</i>. Its <b>ā</b> is long, the one in <i>parō</i> is short." },
        { id: "c35-obey-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The boys must <u>obey</u> the king.”" + GAP_PROMPT,
          words: [n("Puerī", "nom", "puer"), GOES(n("rēgī", "dat", "rēx"), "pāreō"), T(inf("pārēre", "pāreō", "to obey")), P(v("dēbent", "dēbeō", "must"), ".")],
          translation: "The boys must <b>obey</b> the king.",
          options: forms(["pārēre", "parāre", "parcere", "pārent"]), answer: "pārēre",
          whyNot: {
            "parāre": "<i>Parāre</i> is “to prepare”.",
            "parcere": "<i>Parcere</i> is “to spare”.",
            "pārent": "<i>Pārent</i> is “they obey”. After “must” stands an infinitive."
          },
          clues: [
            { say: "<i>Dēbent</i> has the ending for “they” already.", eliminates: "pārent" },
            { say: "“To prepare” belongs to the first conjugation.", eliminates: "parāre" }
          ],
          why: "<i>Pāreō, pārēre, pāruī</i>: second conjugation, so the infinitive ends in <b>-ēre</b>, with a long <b>ē</b>." },
        { id: "c35-obey-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The king commands; they obey <u>him</u>.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), P(v("imperat", "imperō", "commands"), ";"), T(GOES(pr("eī", "dat", "is", "him"), "pāreō")), P(v("pārent", "pāreō", "they obey"), ".")],
          translation: "The king commands; they obey <b>him</b>.",
          options: forms(["eī", "eum", "eius", "eō"]), answer: "eī",
          whyNot: {
            "eum": "In English “him” is an object. <i>Pārent</i> wants “to him”.",
            "eius": "<i>Eius</i> is “of him, his”.",
            "eō": "<i>Eō</i> is ablative: “with him” is <i>cum eō</i>."
          },
          clues: [
            { say: "“His” is no answer here.", eliminates: "eius" },
            { say: "“They are obedient to …”: no object.", eliminates: "eum" }
          ],
          why: "The dative of <i>is</i> is <i>eī</i>, for a man, a woman or a thing. <i>Pāreō</i> wants it." },
        { id: "c35-obey-12", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>I will serve</u> you (pl.).”" + GAP_PROMPT,
          words: [GOES(pr("Vōbīs", "dat", "tū", "you (pl.)"), "serviō"), T(P(v("serviam", "serviō", "I will serve"), "."))],
          translation: "<b>I will serve</b> you (pl.).",
          options: forms(["serviam", "serviō", "serviēbam", "servābō"]), answer: "serviam",
          whyNot: {
            "serviō": "<i>Serviō</i> is “I serve”, now.",
            "serviēbam": "<i>Serviēbam</i> is “I was serving”.",
            "servābō": "<i>Servābō</i> is “I will save”, and it would want <i>vōs</i>."
          },
          clues: [
            { say: "It is told of a later time.", eliminates: "serviō" },
            { say: "<b>-bō</b> belongs to the first and second conjugations.", eliminates: "servābō" }
          ],
          why: "Fourth conjugation: “I will” is <b>-iam</b>. “You (pl.)” is the dative <i>vōbīs</i>." },
        { id: "c35-obey-13", type: "choice", shuffle: true, gap: true,
          prompt: "“The soldiers <u>had obeyed</u> the king.”" + GAP_PROMPT,
          words: [n("Mīlitēs", "nom", "mīles"), GOES(n("rēgī", "dat", "rēx"), "pāreō"), T(P(v("pāruerant", "pāreō", "had obeyed"), "."))],
          translation: "The soldiers <b>had obeyed</b> the king.",
          options: forms(["pāruerant", "pāruērunt", "pārēbant", "pāruerint"]), answer: "pāruerant",
          whyNot: {
            "pāruērunt": "<i>Pāruērunt</i> is “obeyed”, without “had”.",
            "pārēbant": "<i>Pārēbant</i> is “were obeying, used to obey”.",
            "pāruerint": "<i>Pāruerint</i> is “will have obeyed”."
          },
          clues: [
            { say: "“Had”: one step further back than the perfect.", eliminates: "pāruērunt" },
            { say: "The perfect stem has a <b>u</b>.", eliminates: "pārēbant" }
          ],
          why: "The perfect stem <i>pāru-</i> and <b>-erant</b>: the pluperfect, “had obeyed”." },
        { id: "c35-obey-14", type: "choice", shuffle: true, gap: true,
          prompt: "“I know that he <u>served</u> his country.”" + GAP_PROMPT,
          words: [v("Sciō", "sciō", "I know"), pr("eum", "acc", "is", "he, him"), GOES(n("patriae", "dat", "patria", { g: "his country" }), "serviō"), T(P(inf("servīvisse", "serviō", "to have served"), "."))],
          translation: "I know that he <b>served</b> his country.",
          options: forms(["servīvisse", "servīre", "servāvisse", "servīvit"]), answer: "servīvisse",
          whyNot: {
            "servīre": "<i>Servīre</i>: “that he serves”, at the same time.",
            "servāvisse": "<i>Servāvisse</i> is “to have saved”, from <i>servō</i>.",
            "servīvit": "<i>Servīvit</i> is “he served”. After <i>sciō eum</i> stands an infinitive."
          },
          clues: [
            { say: "<i>Eum</i> is an accusative: an infinitive follows.", eliminates: "servīvit" },
            { say: "He served before; the knowing is now.", eliminates: "servīre" }
          ],
          why: "Earlier than <i>sciō</i>: the perfect infinitive, <i>servīv-</i> and <b>-isse</b>. The dative <i>patriae</i> stays." }
      ]
    },
    /* ============================ FILE 4 ============================ */
    {
      id: "c35-please", n: 4, title: "Please, Harm, Study", notebook: "c35-special-1",
      blurb: "What pleases whom? What harms whom? And who studies?",
      briefing: [
        { mood: "wave",
          say: "“The book pleases me.” In Latin the book is pleasing to me: <i>mihi placet</i>. Old English said it like that, too." },
        { mood: "think",
          say: "<i>Noceō</i> is “do harm to”, and <i>studeō</i> is “direct your zeal to”. Each has a “to” inside, and a dative beside it." },
        { mood: "point", point: "notebook",
          say: "Your Notebook has <i>placeō</i> beside <i>senātuī</i> and <i>noceō</i> beside <i>amīcō</i>. Read both aloud with the “to”." },
        { mood: "search",
          say: "A student is one who is eager: <i>litterīs studet</i>, “is eager for letters”, and so “studies literature”." },
        { mood: "search", show: "recap",
          say: "First ask “to whom?” or “to what?” and find the dative. Then make plain English of it." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "placeō: be pleasing to, please" },
          { k: "verb", text: "noceō: do harm to, harm" },
          { k: "verb", text: "studeō: be eager for, study" },
          { k: "dat", text: "mihi placet: it pleases me" },
          { k: "dat", text: "litterīs studet: studies literature" }
        ]
      },
      questions: [
        { id: "c35-please-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The book pleases <u>the girl</u>.”" + GAP_PROMPT,
          words: [n("Liber", "nom", "liber"), T(GOES(n("puellae", "dat", "puella"), "placeō")), P(v("placet", "placeō", "pleases"), ".")],
          translation: "The book pleases <b>the girl</b>.",
          options: forms(["puellae", "puellam", "puellās", "puella"]), answer: "puellae",
          whyNot: {
            "puellam": "<i>Puellam</i> is an object. <i>Placet</i> says “is pleasing to …”.",
            "puellās": "<i>Puellās</i> is “girls”, and it is an object.",
            "puella": "Then the girl would do the pleasing. It is the book."
          },
          clues: [
            { say: "The book is the subject.", eliminates: "puella" },
            { say: "“It is pleasing to …”: no object.", eliminates: "puellam" }
          ],
          why: "<i>Placeō</i>: “be pleasing to”. To whom? <i>Puellae</i>, dative. We may also say “the girl likes the book”." },
        { id: "c35-please-2", type: "choice", shuffle: true, gap: true,
          prompt: "“Your (sg.) words <u>please</u> me.”" + GAP_PROMPT,
          words: [n("Verba", "nom", "verbum"), A(pr("tua", "nom", "tuus", "your (sg.)"), "Verba"), GOES(pr("mihi", "dat", "ego", "me"), "placeō"), T(P(v("placent", "placeō", "please"), "."))],
          translation: "Your (sg.) words <b>please</b> me.",
          options: forms(["placent", "placet", "nocent", "placēbunt"]), answer: "placent",
          whyNot: {
            "placet": "<i>Placet</i> is for one thing. <i>Verba</i> is plural.",
            "nocent": "<i>Nocent</i> is “harm”.",
            "placēbunt": "<i>Placēbunt</i> is “will please”."
          },
          clues: [
            { say: "It is so now, not later.", eliminates: "placēbunt" },
            { say: "How many words are there?", eliminates: "placet" }
          ],
          why: "<i>Placeō</i>, second conjugation: <i>verba … placent</i>. The one who is pleased is the dative <i>mihi</i>." },
        { id: "c35-please-3", type: "choice", shuffle: true, prompt: LITERAL("mihi placet"),
          options: meanings([["im", "It is pleasing to me"], ["mi", "I am pleasing to it"], ["pp", "I put it in its place"], ["by", "It is pleased by me"]]), answer: "im",
          whyNot: {
            "mi": "The ending <b>-t</b> is “it”. The “me” is the dative.",
            "pp": "<i>Placet</i> has nothing to do with “place”. “I put” is <i>pōnō</i>.",
            "by": "“Is pleased” is passive, and “by me” is <i>ā mē</i>."
          },
          clues: [
            { say: "It sounds like an English word. That word does not help.", eliminates: "pp" },
            { say: "Who or what is the subject? Look at the ending.", eliminates: "mi" }
          ],
          why: "“It is pleasing to me”, so “it pleases me” or “I like it”." },
        { id: "c35-please-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The storm harms <u>the farmers</u>.”" + GAP_PROMPT,
          words: [n("Tempestās", "nom", "tempestās"), T(GOES(n("agricolīs", "dat", "agricola"), "noceō")), P(v("nocet", "noceō", "harms"), ".")],
          translation: "The storm harms <b>the farmers</b>.",
          options: forms(["agricolīs", "agricolās", "agricolārum", "agricolae"]), answer: "agricolīs",
          whyNot: {
            "agricolās": "<i>Agricolās</i> is an object. <i>Nocet</i> says “does harm to …”.",
            "agricolārum": "<i>Agricolārum</i> is “of the farmers”.",
            "agricolae": "<i>Agricolae</i> can be a dative, but of one farmer."
          },
          clues: [
            { say: "There is more than one farmer.", eliminates: "agricolae" },
            { say: "“It does harm to …”: no object.", eliminates: "agricolās" }
          ],
          why: "<i>Noceō</i>: “do harm to”. To whom? <i>Agricolīs</i>, dative plural." },
        { id: "c35-please-5", type: "choice", shuffle: true, gap: true,
          prompt: "“Anger harms <u>the state</u>.”" + GAP_PROMPT,
          words: [n("Īra", "nom", "īra"), T(GOES(n("reī pūblicae", "dat", "rēs pūblica", { g: "the state" }), "noceō")), P(v("nocet", "noceō", "harms"), ".")],
          translation: "Anger harms <b>the state</b>.",
          options: forms(["reī pūblicae", "rem pūblicam", "rēs pūblicae", "rē pūblicā"]), answer: "reī pūblicae",
          whyNot: {
            "rem pūblicam": "<i>Rem pūblicam</i> is an object. <i>Nocet</i> says “does harm to”.",
            "rēs pūblicae": "<i>Rēs pūblicae</i> is the plural, “states”.",
            "rē pūblicā": "<i>Rē pūblicā</i> is ablative: “in the state” is <i>in rē pūblicā</i>."
          },
          clues: [
            { say: "“Does harm to …”: no object.", eliminates: "rem pūblicam" },
            { say: "There is one state here.", eliminates: "rēs pūblicae" }
          ],
          why: "<i>Reī</i> is the dative of the fifth declension, <i>pūblicae</i> of the first: anger does harm “to the state”." },
        { id: "c35-please-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The boys study <u>literature</u>.”" + GAP_PROMPT,
          words: [n("Puerī", "nom", "puer"), T(GOES(n("litterīs", "dat", "littera", { g: "literature" }), "studeō")), P(v("student", "studeō", "study"), ".")],
          translation: "The boys study <b>literature</b>.",
          options: forms(["litterīs", "litterās", "litterārum", "litterae"]), answer: "litterīs",
          whyNot: {
            "litterās": "<i>Litterās</i> would do for <i>legunt</i>, “read”. <i>Student</i> wants a dative.",
            "litterārum": "<i>Litterārum</i> is “of literature”.",
            "litterae": "<i>Litterae</i> would be the subject. The boys are the subject."
          },
          clues: [
            { say: "The boys do the studying.", eliminates: "litterae" },
            { say: "“They direct their zeal to …”: no object.", eliminates: "litterās" }
          ],
          why: "<i>Studeō</i>: “direct one’s zeal to”. To what? <i>Litterīs</i>, a dative plural that English calls “literature”." },
        { id: "c35-please-7", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>We are eager for</u> peace.”" + GAP_PROMPT,
          words: [GOES(n("Pācī", "dat", "pāx"), "studeō"), T(P(v("studēmus", "studeō", "we are eager for"), "."))],
          translation: "<b>We are eager for</b> peace.",
          options: forms(["studēmus", "studētis", "placēmus", "nocēmus"]), answer: "studēmus",
          whyNot: {
            "studētis": "<b>-tis</b> is “you (pl.)”.",
            "placēmus": "<i>Placēmus</i> is “we please”.",
            "nocēmus": "<i>Nocēmus</i> is “we harm”. The very opposite!"
          },
          clues: [
            { say: "The speakers mean themselves.", eliminates: "studētis" },
            { say: "They want peace; they do it no harm.", eliminates: "nocēmus" }
          ],
          why: "“For” is no extra word here: it sits in the dative <i>pācī</i>, because <i>studeō</i> wants one." },
        { id: "c35-please-8", type: "choice", shuffle: true, prompt: THIRD("noceō, nocēre"),
          options: forms(["nocuī", "mōvī", "nōluī", "nūpsī"]), answer: "nocuī",
          whyNot: {
            "mōvī": "<i>Mōvī</i> comes from <i>moveō</i>, “move”.",
            "nōluī": "<i>Nōluī</i> comes from <i>nōlō</i>, “not wish”.",
            "nūpsī": "<i>Nūpsī</i> comes from <i>nūbō</i>, “marry”."
          },
          clues: [
            { say: "The first <b>o</b> is short in all its parts.", eliminates: "mōvī" },
            { say: "It keeps its <b>c</b>. No wish is meant.", eliminates: "nōluī" }
          ],
          why: "<i>Noceō, nocēre, nocuī, nocitum</i>: like <i>moneō, monuī</i>. So do <i>placeō, placuī</i> and <i>studeō, studuī</i>." },
        { id: "c35-please-9", type: "sentence", shuffle: true, prompt: DATW_PROMPT,
          words: [n("Cōnsilium", "nom", "cōnsilium"), T(n("senātuī", "dat", "senātus")), P(v("placet", "placeō", "pleases"), ".")],
          translation: "The plan pleases <b>the senate</b>.",
          options: whys(["wspc", "wrec", "wadj", "wdoe"]), answer: "wspc",
          whyNot: {
            "wrec": "Nothing is handed to the senate here.",
            "wadj": "There is no adjective in the sentence.",
            "wdoe": "A doer in the dative stands beside a form in <b>-ndus</b>."
          },
          clues: [
            { say: "Count the words: a noun, a noun, a verb.", eliminates: "wadj" },
            { say: "Nobody gives, shows or tells anything.", eliminates: "wrec" }
          ],
          why: "<i>Placeō</i>, “be pleasing to”, is one of the special verbs. It wants a dative where English has an object." },
        { id: "c35-please-10", type: "choice", shuffle: true, prompt: LATIN("It pleases us."),
          options: forms(["Nōbīs placet", "Nōs placet", "Eī placēmus", "Vōbīs placet"]), answer: "Nōbīs placet",
          whyNot: {
            "Nōs placet": "<i>Nōs</i> is an object. <i>Placeō</i> takes none.",
            "Eī placēmus": "That is “we please him / her”.",
            "Vōbīs placet": "<i>Vōbīs</i> is “you (pl.)”."
          },
          clues: [
            { say: "“It” is the subject: which ending is that?", eliminates: "Eī placēmus" },
            { say: "“It is pleasing to us”: no object.", eliminates: "Nōs placet" }
          ],
          why: "“It is pleasing to us”: <b>-t</b> is “it”, and <i>nōbīs</i> is the dative of <i>nōs</i>." },
        { id: "c35-please-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The delay <u>harmed</u> the city.”" + GAP_PROMPT,
          words: [n("Mora", "nom", "mora"), GOES(n("urbī", "dat", "urbs"), "noceō"), T(P(v("nocuit", "noceō", "harmed"), "."))],
          translation: "The delay <b>harmed</b> the city.",
          options: forms(["nocuit", "nocet", "nōluit", "nocuerat"]), answer: "nocuit",
          whyNot: {
            "nocet": "<i>Nocet</i> is “harms”, now.",
            "nōluit": "<i>Nōluit</i> is “did not wish”, from <i>nōlō</i>.",
            "nocuerat": "<i>Nocuerat</i> is “had harmed”."
          },
          clues: [
            { say: "There is no “had” in the English.", eliminates: "nocuerat" },
            { say: "It is told of the past.", eliminates: "nocet" }
          ],
          why: "The third part is <i>nocuī</i>, so “it harmed” is <i>nocuit</i>. The city stands in the dative: <i>urbī</i>." },
        { id: "c35-please-12", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Fīlia", "nom", "fīlia"), A(pr("tua", "nom", "tuus", "your (sg.)"), "Fīlia"), GOES(n("scientiae", "dat", "scientia"), "studeō"), T(P(vq("studet", "studeō", "be eager for, study"), "."))],
          translation: "Your (sg.) daughter <b>is eager for</b> knowledge.",
          options: meanings([["eag", "she is eager for"], ["ple", "she pleases"], ["har", "she harms"], ["com", "she commands"]]), answer: "eag",
          whyNot: {
            "ple": "“She pleases” is <i>placet</i>.",
            "har": "“She harms” is <i>nocet</i>.",
            "com": "“She commands” is <i>imperat</i>."
          },
          clues: [
            { say: "Knowledge takes no orders.", eliminates: "com" },
            { say: "Think of an English word: who studies?", eliminates: "ple" }
          ],
          why: "<i>Studet</i>: “she is eager for”, or “she studies”. Our word “student” comes from it." },
        { id: "c35-please-13", type: "choice", shuffle: true, prompt: SAYS("quid tibi placet"),
          options: meanings([["wp", "What pleases you (sg.)?"], ["wy", "Whom do you (sg.) please?"], ["wh", "What harms you (sg.)?"], ["ws", "Who studies with you (sg.)?"]]), answer: "wp",
          whyNot: {
            "wy": "“Whom do you (sg.) please?” is <i>cui placēs?</i>",
            "wh": "“Harms” is <i>nocet</i>.",
            "ws": "“Studies” is <i>studet</i>, and “with you (sg.)” is <i>tēcum</i>."
          },
          clues: [
            { say: "The verb ends in <b>-t</b>, not in <b>-s</b>.", eliminates: "wy" },
            { say: "It is a friendly question. No harm in it!", eliminates: "wh" }
          ],
          why: "“What is pleasing to you (sg.)?” <i>Quid</i> is the subject, <i>tibi</i> the dative. Or: “What do you like?”" },
        { id: "c35-please-14", type: "choice", shuffle: true, gap: true,
          prompt: "“He works <u>to please</u> his father.”" + GAP_PROMPT,
          words: [v("Labōrat", "labōrō", "he works"), UT(), GOES(n("patrī", "dat", "pater", { g: "his father" }), "placeō"), T(P(sv("placeat", "placeō", "he may please"), "."))],
          translation: "He works <b>to please</b> his father.",
          options: forms(["placeat", "placēre", "placet", "placēret"]), answer: "placeat",
          whyNot: {
            "placēre": "<i>Placēre</i> is “to please”, but after <i>ut</i> stands no infinitive.",
            "placet": "<i>Placet</i> is indicative: “he pleases”.",
            "placēret": "<i>Placēret</i> follows a past verb: <i>labōrābat ut placēret</i>."
          },
          clues: [
            { say: "“He works” is present.", eliminates: "placēret" },
            { say: "Look at <i>ut</i>. English has “to”, Latin another form.", eliminates: "placēre" }
          ],
          why: "Purpose: <i>ut</i> and the present subjunctive, <i>placeat</i>. The father stands in the dative." }
      ]
    },
    /* ============================ FILE 5 ============================ */
    {
      id: "c35-win", n: 5, title: "Persuade, Marry: All Eleven", notebook: "c35-eleven",
      blurb: "The last two verbs, then all eleven side by side.",
      briefing: [
        { mood: "wave",
          say: "Two verbs are left. <i>Persuādeō</i> is a cousin of <i>suāvis</i>, “sweet”: you make a plan sweet to somebody. So <i>eī persuāsit</i>." },
        { mood: "think",
          say: "<i>Nūbō</i> is “cover, veil”. A Roman bride put on a veil for her husband, so “she marries the sailor” is <i>nautae nūbit</i>." },
        { mood: "point", point: "notebook",
          say: "Your Notebook has all eleven on one chart, each beside what it says word for word. Two more charts show them with a noun." },
        { mood: "search",
          say: "Do not learn “these verbs take a dative” alone. Learn the “to” or the “for” inside each: be lenient to, be eager for …" },
        { mood: "search", show: "recap",
          say: "And do not give every verb a dative! <i>Amō</i>, <i>videō</i>, <i>iuvō</i> and most others keep their accusative." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "persuādeō: persuade, convince" },
          { k: "verb", text: "nūbō: marry (said of a bride)" },
          { k: "dat", text: "eī persuāsit: persuaded him" },
          { k: "dat", text: "nautae nūpsit: married the sailor" },
          { k: "acc", text: "but eum iuvat, eum amat" }
        ]
      },
      questions: [
        { id: "c35-win-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The orator persuaded <u>the people</u>.”" + GAP_PROMPT,
          words: [n("Ōrātor", "nom", "ōrātor", { g: "orator" }), T(GOES(n("populō", "dat", "populus"), "persuādeō")), P(v("persuāsit", "persuādeō", "persuaded"), ".")],
          translation: "The orator persuaded <b>the people</b>.",
          options: forms(["populō", "populum", "populī", "populus"]), answer: "populō",
          whyNot: {
            "populum": "<i>Populum</i> is an object. <i>Persuādeō</i> takes none for the person.",
            "populī": "<i>Populī</i> is “of the people”.",
            "populus": "Then the people would do the persuading."
          },
          clues: [
            { say: "The orator is the subject.", eliminates: "populus" },
            { say: "He was persuasive: to whom?", eliminates: "populum" }
          ],
          why: "“He was persuasive to the people”: <i>persuādeō</i> wants the dative <i>populō</i>." },
        { id: "c35-win-2", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>You (pl.) will persuade</u> the judge.”" + GAP_PROMPT,
          words: [GOES(n("Iūdicī", "dat", "iūdex"), "persuādeō"), T(P(v("persuādēbitis", "persuādeō", "you (pl.) will persuade"), "."))],
          translation: "<b>You (pl.) will persuade</b> the judge.",
          options: forms(["persuādēbitis", "persuādētis", "persuāsistis", "persuādēbātis"]), answer: "persuādēbitis",
          whyNot: {
            "persuādētis": "<i>Persuādētis</i> is “you (pl.) persuade”, now.",
            "persuāsistis": "<i>Persuāsistis</i> is “you (pl.) persuaded”.",
            "persuādēbātis": "<i>Persuādēbātis</i> is “you (pl.) were persuading”."
          },
          clues: [
            { say: "It has not happened yet, and it is not going on now.", eliminates: "persuādētis" },
            { say: "<i>-bā-</i> is the sign of a past tense.", eliminates: "persuādēbātis" }
          ],
          why: "Second conjugation: the future has <b>-bi-</b>. The judge stands in the dative, <i>iūdicī</i>." },
        { id: "c35-win-3", type: "choice", shuffle: true, prompt: THIRD("persuādeō, persuādēre"),
          options: forms(["persuāsī", "pepercī", "pressī", "parāvī"]), answer: "persuāsī",
          whyNot: {
            "pepercī": "<i>Pepercī</i> comes from <i>parcō</i>, “spare”.",
            "pressī": "<i>Pressī</i> comes from <i>premō</i>, “press”.",
            "parāvī": "<i>Parāvī</i> comes from <i>parō</i>, “prepare”."
          },
          clues: [
            { say: "It doubles nothing. <i>Parcō</i> does that.", eliminates: "pepercī" },
            { say: "It is no verb of the first conjugation.", eliminates: "parāvī" }
          ],
          why: "<i>Persuādeō, persuādēre, persuāsī, persuāsum</i>: like <i>rīdeō, rīsī</i>. English has “persuasive” from it." },
        { id: "c35-win-4", type: "choice", shuffle: true, prompt: LITERAL("mihi persuāsit"),
          options: meanings([["hm", "He / she was persuasive to me"], ["mh", "I was persuasive to him / her"], ["bm", "He / she was persuaded by me"], ["pl", "He / she was pleasing to me"]]), answer: "hm",
          whyNot: {
            "mh": "That is <i>eī persuāsī</i>.",
            "bm": "“By me” is <i>ā mē</i>, and the verb is active.",
            "pl": "“Was pleasing to me” is <i>mihi placuit</i>."
          },
          clues: [
            { say: "The ending <b>-it</b> is not “I”.", eliminates: "mh" },
            { say: "The verb is active: this person did it.", eliminates: "bm" }
          ],
          why: "“He / she was persuasive to me”. In plain English: “persuaded me”." },
        { id: "c35-win-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The daughter marries <u>the sailor</u>.”" + GAP_PROMPT,
          words: [n("Fīlia", "nom", "fīlia"), T(GOES(n("nautae", "dat", "nauta"), "nūbō")), P(v("nūbit", "nūbō", "marries"), ".")],
          translation: "The daughter marries <b>the sailor</b>.",
          options: forms(["nautae", "nautam", "nautās", "nauta"]), answer: "nautae",
          whyNot: {
            "nautam": "<i>Nautam</i> would do for <i>amat</i>, “loves”. <i>Nūbit</i> wants a dative.",
            "nautās": "<i>Nautās</i> is “sailors”. One is enough!",
            "nauta": "<i>Nūbō</i> is said of the bride. The sailor is no bride!"
          },
          clues: [
            { say: "Who puts on the veil? She is the subject.", eliminates: "nauta" },
            { say: "She veils herself for him: no object.", eliminates: "nautam" }
          ],
          why: "“She puts on the veil for the sailor”: <i>nautae</i> is a dative. In plain English she marries him." },
        { id: "c35-win-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The maiden <u>married</u> a farmer.”" + GAP_PROMPT,
          words: [n("Virgō", "nom", "virgō"), GOES(n("agricolae", "dat", "agricola"), "nūbō"), T(P(v("nūpsit", "nūbō", "married"), "."))],
          translation: "The maiden <b>married</b> a farmer.",
          options: forms(["nūpsit", "nūbit", "nūbet", "nocuit"]), answer: "nūpsit",
          whyNot: {
            "nūbit": "<i>Nūbit</i> is “marries”, now.",
            "nūbet": "<i>Nūbet</i> is “will marry”.",
            "nocuit": "<i>Nocuit</i> is “harmed”. What a wedding that would be!"
          },
          clues: [
            { say: "The wedding is over.", eliminates: "nūbet" },
            { say: "It was a happy day. No harm was done.", eliminates: "nocuit" }
          ],
          why: "<i>Nūbō, nūbere, nūpsī, nūptum</i>: before the <b>s</b> the <b>b</b> becomes a <b>p</b>, as in <i>scrībō, scrīpsī</i>." },
        { id: "c35-win-7", type: "choice", shuffle: true, prompt: SAYS("cui nūbet"),
          options: meanings([["wm", "Whom will she marry?"], ["ws", "Whom did she marry?"], ["wi", "Whom is she marrying?"], ["wd", "Whose daughter is she?"]]), answer: "wm",
          whyNot: {
            "ws": "“Did she marry” is <i>nūpsit</i>.",
            "wi": "“Is she marrying” is <i>nūbit</i>, with an <b>i</b>.",
            "wd": "“Whose” is <i>cuius</i>."
          },
          clues: [
            { say: "Third conjugation: <i>-e-</i> and <i>-i-</i> are two tenses.", eliminates: "wi" },
            { say: "“Whose” is another form of <i>quis</i>.", eliminates: "wd" }
          ],
          why: "<i>Cui</i> is the dative that <i>nūbō</i> wants, and <i>nūbet</i> is the future of a verb like <i>agō</i>." },
        { id: "c35-win-8", type: "choice", shuffle: true, gap: true,
          prompt: "“Persuade your (sg.) <u>friend</u>!”" + GAP_PROMPT,
          words: [iv("Persuādē", "persuādeō", "persuade!"), T(GOES(n("amīcō", "dat", "amīcus"), "persuādeō")), P(A(pr("tuō", "dat", "tuus", "your (sg.)"), "amīcō"), "!")],
          translation: "Persuade your (sg.) <b>friend</b>!",
          options: forms(["amīcō", "amīcum", "amīcī", "amīcōs"]), answer: "amīcō",
          whyNot: {
            "amīcum": "<i>Amīcum</i> is an object. <i>Persuādeō</i> takes none for the person.",
            "amīcī": "<i>Amīcī</i> is “of a friend” or “friends”.",
            "amīcōs": "<i>Amīcōs</i> is an object, and there is one friend."
          },
          clues: [
            { say: "There is one friend.", eliminates: "amīcōs" },
            { say: "<i>Tuō</i> has the ending of its noun.", eliminates: "amīcum" }
          ],
          why: "“Be persuasive to your (sg.) friend!” Both words stand in the dative: <i>amīcō tuō</i>." },
        { id: "c35-win-9", type: "choice", shuffle: true, prompt: "Which verb wants <i>nōbīs</i>, not <i>nōs</i>?",
          options: forms(["ignōscit", "amat", "videt", "iuvat"]), answer: "ignōscit",
          whyNot: {
            "amat": "<i>Amat</i>, “loves”, takes the object <i>nōs</i>.",
            "videt": "<i>Videt</i>, “sees”, takes the object <i>nōs</i>.",
            "iuvat": "<i>Iuvat</i>, “helps”, takes <i>nōs</i>. It is none of the eleven."
          },
          clues: [
            { say: "Most verbs have an object, “loves” among them.", eliminates: "amat" },
            { say: "“Helps” feels like a giver. But Romans said <i>nōs</i> with it.", eliminates: "iuvat" }
          ],
          why: "<i>Ignōscō</i>: “grant pardon to”. So “forgives us” is <i>nōbīs ignōscit</i>." },
        { id: "c35-win-10", type: "choice", shuffle: true, prompt: "Which verb wants <i>eum</i>, not <i>eī</i>?",
          options: forms(["laudat", "pāret", "parcit", "persuādet"]), answer: "laudat",
          whyNot: {
            "pāret": "“He / she is obedient to him”: <i>eī pāret</i>.",
            "parcit": "“He / she is lenient to him”: <i>eī parcit</i>.",
            "persuādet": "“He / she is persuasive to him”: <i>eī persuādet</i>."
          },
          clues: [
            { say: "Say each one with the “to”: “is obedient to …”", eliminates: "pāret" },
            { say: "“Is lenient to …” is one of the eleven.", eliminates: "parcit" }
          ],
          why: "<i>Laudō</i>, “praise”, has no “to” in it. Its person is a plain object: <i>eum laudat</i>." },
        { id: "c35-win-11", type: "choice", shuffle: true, prompt: "Which verb says “I am lenient to”?",
          options: forms(["parcō", "pāreō", "placeō", "parō"]), answer: "parcō",
          whyNot: {
            "pāreō": "<i>Pāreō</i> is “I am obedient to”.",
            "placeō": "<i>Placeō</i> is “I am pleasing to”.",
            "parō": "<i>Parō</i> is “I prepare”, and it takes an object."
          },
          clues: [
            { say: "It is one of the eleven. “Prepare” is not.", eliminates: "parō" },
            { say: "The one who is lenient gives no obedience.", eliminates: "pāreō" }
          ],
          why: "<i>Parcō</i>: “be lenient to”, in plain English “spare”. Three of these four want a dative." },
        { id: "c35-win-12", type: "choice", shuffle: true, prompt: "Which verb says “I direct my zeal to”?",
          options: forms(["studeō", "noceō", "serviō", "crēdō"]), answer: "studeō",
          whyNot: {
            "noceō": "<i>Noceō</i> is “I do harm to”.",
            "serviō": "<i>Serviō</i> is “I am a slave to”.",
            "crēdō": "<i>Crēdō</i> is “I give trust to”."
          },
          clues: [
            { say: "Zeal does no harm.", eliminates: "noceō" },
            { say: "You direct it to a thing you want to learn.", eliminates: "crēdō" }
          ],
          why: "<i>Studeō</i>: “be eager for, study”. All four want a dative, each for its own “to”." },
        { id: "c35-win-13", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Nēmō", "nom", "nēmō", { g: "nobody" }), T(GOES(pr("vōbīs", "dat", "tū", "you (pl.)"), "noceō")), P(v("nocēbit", "noceō", "will harm"), ".")],
          translation: "Nobody will harm <b>you (pl.)</b>.",
          options: cases(["dat", "abl", "acc", "nom"]), answer: "dat",
          whyNot: {
            "abl": "The form could be that, but nobody does harm “with you (pl.)” here.",
            "acc": "The accusative is <i>vōs</i>. English has an object here, Latin has none.",
            "nom": "The nominative is <i>vōs</i>, and <i>nēmō</i> is the subject."
          },
          clues: [
            { say: "The subject is <i>nēmō</i>.", eliminates: "nom" },
            { say: "“To whom will nobody do harm?” That is the question.", eliminates: "abl" }
          ],
          why: "<i>Noceō</i>, “do harm to”, wants a dative: <i>vōbīs</i>. In plain English: “harm you (pl.)”." },
        { id: "c35-win-14", type: "choice", shuffle: true, gap: true,
          prompt: "“He could not <u>persuade</u> the king.”" + GAP_PROMPT,
          words: [GOES(n("Rēgī", "dat", "rēx"), "persuādeō"), T(inf("persuādēre", "persuādeō", "to persuade")), NON(), P(v("potuit", "possum", "he could"), ".")],
          translation: "He could not <b>persuade</b> the king.",
          options: forms(["persuādēre", "persuāsisse", "persuādet", "persuāsit"]), answer: "persuādēre",
          whyNot: {
            "persuāsisse": "<i>Persuāsisse</i> is “to have persuaded”.",
            "persuādet": "<i>Persuādet</i> is “he persuades”. After “could” stands an infinitive.",
            "persuāsit": "<i>Persuāsit</i> is “he persuaded”. After “could” stands an infinitive."
          },
          clues: [
            { say: "<i>Potuit</i> has the ending for “he” already.", eliminates: "persuādet" },
            { say: "There is no “have” in the English.", eliminates: "persuāsisse" }
          ],
          why: "<i>Possum</i> takes an infinitive, and the infinitive takes its own dative: <i>rēgī persuādēre</i>." }
      ]
    },
    /* ============================ FILE 6 ============================ */
    {
      id: "c35-iubet", n: 6, title: "Dative or Accusative?", notebook: "c35-special-2",
      blurb: "Nearly one meaning, two verbs, two different cases.",
      briefing: [
        { mood: "wave",
          say: "A king can give one order in two ways: <i>nautīs imperat</i> or <i>nautās venīre iubet</i>. Look at the sailors: the case is not the same!" },
        { mood: "think",
          say: "English does not help you here. The Latin verb decides: is it one of the eleven? Then a dative. If not, an accusative." },
        { mood: "search",
          say: "Watch out for these: <i>iuvō</i>, help, <i>iubeō</i>, order, <i>audiō</i>, listen to, and <i>mīror</i>, marvel at. All four take an accusative." },
        { mood: "point", point: "notebook",
          say: "Your Notebook puts both cases together: <i>mīlitibus</i> stands with <i>imperō</i>, <i>mīlitēs</i> with <i>videt</i>." },
        { mood: "search", show: "recap",
          say: "Two verbs in one sentence can want two cases for one person: <i>eum audit et eī pāret</i>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "dat", text: "eīs imperat: gives orders to them" },
          { k: "acc", text: "eōs venīre iubet: orders them to come" },
          { k: "dat", text: "eī ignōscit: forgives him" },
          { k: "acc", text: "eum iuvat: helps him" },
          { k: "acc", text: "eam mīrātur: admires her" }
        ]
      },
      questions: [
        { id: "c35-iubet-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The leader commands <u>the sailors</u>.”" + GAP_PROMPT,
          words: [n("Dux", "nom", "dux"), T(GOES(n("nautīs", "dat", "nauta"), "imperō")), P(v("imperat", "imperō", "commands"), ".")],
          translation: "The leader commands <b>the sailors</b>.",
          options: forms(["nautīs", "nautās", "nautārum", "nautae"]), answer: "nautīs",
          whyNot: {
            "nautās": "<i>Nautās</i> goes with <i>iubet</i>, not with <i>imperat</i>.",
            "nautārum": "<i>Nautārum</i> is “of the sailors”.",
            "nautae": "<i>Nautae</i> can be a dative, but of one sailor."
          },
          clues: [
            { say: "There is more than one sailor.", eliminates: "nautae" },
            { say: "“He gives orders to …”: no object.", eliminates: "nautās" }
          ],
          why: "<i>Imperō</i> is one of the eleven: <i>nautīs</i>, dative. “He gives orders to the sailors.”" },
        { id: "c35-iubet-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The leader orders <u>the sailors</u> to come.”" + GAP_PROMPT,
          words: [n("Dux", "nom", "dux"), T(n("nautās", "acc", "nauta")), inf("venīre", "veniō", "to come"), P(v("iubet", "iubeō", "orders"), ".")],
          translation: "The leader orders <b>the sailors</b> to come.",
          options: forms(["nautās", "nautīs", "nautārum", "nautae"]), answer: "nautās",
          whyNot: {
            "nautīs": "<i>Nautīs</i> goes with <i>imperat</i>, not with <i>iubet</i>.",
            "nautārum": "<i>Nautārum</i> is “of the sailors”.",
            "nautae": "<i>Nautae</i> would be the subject, but the leader is."
          },
          clues: [
            { say: "The one who gives the order is the leader.", eliminates: "nautae" },
            { say: "<i>Iubet</i> is none of the eleven.", eliminates: "nautīs" }
          ],
          why: "<i>Iubeō</i> takes an accusative and an infinitive: whom does he order? <i>Nautās</i>. To do what? <i>Venīre</i>." },
        { id: "c35-iubet-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The king <u>orders</u> the boys to stay.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), n("puerōs", "acc", "puer"), inf("manēre", "(re)maneō", "to stay"), T(P(v("iubet", "iubeō", "orders"), "."))],
          translation: "The king <b>orders</b> the boys to stay.",
          options: forms(["iubet", "imperat", "iuvat", "pāret"]), answer: "iubet",
          whyNot: {
            "imperat": "<i>Imperat</i> wants <i>puerīs</i>.",
            "iuvat": "<i>Iuvat</i> is “helps”: one letter makes the difference.",
            "pāret": "<i>Pāret</i> is “obeys”. The king gives the order."
          },
          clues: [
            { say: "He gives an order; he does not follow one.", eliminates: "pāret" },
            { say: "<i>Puerōs</i> is no dative.", eliminates: "imperat" }
          ],
          why: "An accusative, <i>puerōs</i>, and an infinitive, <i>manēre</i>: that is how <i>iubet</i> is built." },
        { id: "c35-iubet-4", type: "choice", shuffle: true, gap: true,
          prompt: "“Help <u>us</u>, citizens!”" + GAP_PROMPT,
          words: [iv("Iuvāte", "iuvō", "help!"), T(P(pr("nōs", "acc", "ego", "us"), ",")), P(n("cīvēs", "voc", "cīvis"), "!")],
          translation: "Help <b>us</b>, citizens!",
          options: forms(["nōs", "nōbīs", "noster", "vōs"]), answer: "nōs",
          whyNot: {
            "nōbīs": "“Give help to us” is only English. <i>Iuvō</i> takes an object.",
            "noster": "<i>Noster</i> is “our”.",
            "vōs": "<i>Vōs</i> is “you (pl.)”."
          },
          clues: [
            { say: "The speakers mean themselves.", eliminates: "vōs" },
            { say: "“Help” is none of the eleven.", eliminates: "nōbīs" }
          ],
          why: "<i>Iuvō</i> is an old friend from chapter 4, and it takes a plain accusative: <i>nōs</i>." },
        { id: "c35-iubet-5", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Nauta", "nom", "nauta"), T(n("stēllās", "acc", "stēlla", { g: "stars" })), P(dv("mīrātur", "mīror", "marvels at"), ".")],
          translation: "The sailor marvels at the <b>stars</b>.",
          options: cases(["acc", "dat", "abl", "gen"]), answer: "acc",
          whyNot: {
            "dat": "The dative is <i>stēllīs</i>. “At” is only English.",
            "abl": "The ablative is <i>stēllīs</i>. “At” is only English.",
            "gen": "“Of the stars” is <i>stēllārum</i>."
          },
          clues: [
            { say: "“Of the stars” is a longer word.", eliminates: "gen" },
            { say: "<i>Mīror</i> is none of the eleven.", eliminates: "dat" }
          ],
          why: "<i>Mīror, mīrārī, mīrātus sum</i>, “marvel at, admire”: a deponent with a plain object, <i>stēllās</i>." },
        { id: "c35-iubet-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The boys <u>admire</u> the ship.”" + GAP_PROMPT,
          words: [n("Puerī", "nom", "puer"), n("nāvem", "acc", "nāvis"), T(P(dv("mīrantur", "mīror", "admire"), "."))],
          translation: "The boys <b>admire</b> the ship.",
          options: forms(["mīrantur", "mīrātur", "student", "placent"]), answer: "mīrantur",
          whyNot: {
            "mīrātur": "<b>-tur</b> alone is for one. There are more boys.",
            "student": "<i>Student</i> is “are eager for”, and it wants <i>nāvī</i>.",
            "placent": "<i>Placent</i> is “please”, and it wants <i>nāvī</i>."
          },
          clues: [
            { say: "How many boys are there?", eliminates: "mīrātur" },
            { say: "<i>Nāvem</i> is an object. Who is eager wants a dative.", eliminates: "student" }
          ],
          why: "A deponent: <b>-ntur</b> looks passive, but the boys do the admiring. Its object is <i>nāvem</i>." },
        { id: "c35-iubet-7", type: "choice", shuffle: true, prompt: LATIN("He orders them to come."),
          options: forms(["Eōs venīre iubet", "Eīs venīre iubet", "Eum venīre iubent", "Eōs iubet et venit"]), answer: "Eōs venīre iubet",
          whyNot: {
            "Eīs venīre iubet": "<i>Eīs</i> is a dative. <i>Iubeō</i> wants an accusative.",
            "Eum venīre iubent": "That is “they order him to come”.",
            "Eōs iubet et venit": "That is “he orders them, and he comes”."
          },
          clues: [
            { say: "One person gives the order, and more than one must come.", eliminates: "Eum venīre iubent" },
            { say: "Who comes? Not the one who gives the order.", eliminates: "Eōs iubet et venit" }
          ],
          why: "<i>Iubet</i>, “he orders”, <i>eōs</i>, “them”, <i>venīre</i>, “to come”. With <i>imperat</i> it would be <i>eīs</i>." },
        { id: "c35-iubet-8", type: "choice", shuffle: true, gap: true,
          prompt: "“He loves his mother; he obeys <u>her</u>.”" + GAP_PROMPT,
          words: [n("Mātrem", "acc", "māter", { g: "his mother" }), P(v("amat", "amō", "he loves"), ";"), T(GOES(pr("eī", "dat", "is", "her"), "pāreō")), P(v("pāret", "pāreō", "he obeys"), ".")],
          translation: "He loves his mother; he obeys <b>her</b>.",
          options: forms(["eī", "eam", "eius", "eā"]), answer: "eī",
          whyNot: {
            "eam": "<i>Eam</i> would do for <i>amat</i>. <i>Pāret</i> wants a dative.",
            "eius": "<i>Eius</i> is “of her, her” with a noun.",
            "eā": "<i>Eā</i> is ablative: “with her” is <i>cum eā</i>."
          },
          clues: [
            { say: "No noun follows: “her mother” is not meant.", eliminates: "eius" },
            { say: "Look at the second verb, not at the first.", eliminates: "eam" }
          ],
          why: "One mother, two cases: <i>amat</i> has its object, <i>mātrem</i>; <i>pāret</i> has its dative, <i>eī</i>." },
        { id: "c35-iubet-9", type: "choice", shuffle: true, gap: true,
          prompt: "“She forgives the boy; she helps <u>him</u>.”" + GAP_PROMPT,
          words: [GOES(n("Puerō", "dat", "puer"), "ignōscō"), P(v("ignōscit", "ignōscō", "she forgives"), ";"), T(pr("eum", "acc", "is", "him")), P(v("iuvat", "iuvō", "she helps"), ".")],
          translation: "She forgives the boy; she helps <b>him</b>.",
          options: forms(["eum", "eī", "eius", "eō"]), answer: "eum",
          whyNot: {
            "eī": "<i>Eī</i> would do for <i>ignōscit</i>. <i>Iuvat</i> wants an accusative.",
            "eius": "<i>Eius</i> is “of him, his”.",
            "eō": "<i>Eō</i> is ablative: “with him” is <i>cum eō</i>."
          },
          clues: [
            { say: "“His” is no answer here.", eliminates: "eius" },
            { say: "Look at the second verb, not at the first.", eliminates: "eī" }
          ],
          why: "One boy, two cases: <i>ignōscit</i> has its dative, <i>puerō</i>; <i>iuvat</i> has its object, <i>eum</i>." },
        { id: "c35-iubet-10", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [pr("Quid", "acc", "quis", "what?"), T(P(vq("mīrāminī", "mīror", "marvel at, admire, wonder", "deponent"), ",")), P(n("nautae", "voc", "nauta"), "?")],
          translation: "What do you (pl.) <b>marvel at</b>, sailors?",
          options: meanings([["mar", "you (pl.) marvel at"], ["pas", "you (pl.) are admired"], ["fea", "you (pl.) fear"], ["sti", "you (pl.) mix"]]), answer: "mar",
          whyNot: {
            "pas": "It looks passive. But <i>mīror</i> is a deponent: its meaning is active.",
            "fea": "“You (pl.) fear” is <i>timētis</i>.",
            "sti": "“You (pl.) mix” is <i>miscētis</i>."
          },
          clues: [
            { say: "<i>Quid</i> is its object: a passive has none.", eliminates: "pas" },
            { say: "Think of a mirror and a miracle: both make you stare.", eliminates: "sti" }
          ],
          why: "<b>-minī</b> is “you (pl.)”, and a deponent is active in meaning: “you (pl.) marvel at”." },
        { id: "c35-iubet-11", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Frāter", "nom", "frāter"), T(n("sorōrem", "acc", "soror", { g: "sister" })), P(v("audit", "audiō", "listens to"), ".")],
          translation: "The brother listens to his <b>sister</b>.",
          options: cases(["acc", "dat", "gen", "abl"]), answer: "acc",
          whyNot: {
            "dat": "The dative is <i>sorōrī</i>. This time “to” is only English.",
            "gen": "“Of his sister” is <i>sorōris</i>.",
            "abl": "The ablative is <i>sorōre</i>."
          },
          clues: [
            { say: "“Of his sister” ends in <b>-is</b>.", eliminates: "gen" },
            { say: "Read the ending, not the English “to”.", eliminates: "dat" }
          ],
          why: "<i>Audiō</i>, “hear, listen to”, is none of the eleven. It takes a plain object: <i>sorōrem</i>." },
        { id: "c35-iubet-12", type: "choice", shuffle: true, gap: true,
          prompt: "“She sees the girls; she spares <u>them</u>.”" + GAP_PROMPT,
          words: [n("Puellās", "acc", "puella"), P(v("videt", "videō", "she sees"), ";"), T(GOES(pr("eīs", "dat", "is", "them"), "parcō")), P(v("parcit", "parcō", "she spares"), ".")],
          translation: "She sees the girls; she spares <b>them</b>.",
          options: forms(["eīs", "eās", "eārum", "eī"]), answer: "eīs",
          whyNot: {
            "eās": "<i>Eās</i> would do for <i>videt</i>. <i>Parcit</i> wants a dative.",
            "eārum": "<i>Eārum</i> is “of them, their”.",
            "eī": "<i>Eī</i> is a dative, but of one person."
          },
          clues: [
            { say: "There is more than one girl.", eliminates: "eī" },
            { say: "“Is lenient to …”: no object.", eliminates: "eās" }
          ],
          why: "<i>Videt</i> has the object <i>puellās</i>, <i>parcit</i> the dative <i>eīs</i>. In English both would be “them”." },
        { id: "c35-iubet-13", type: "choice", shuffle: true, prompt: LATIN("We admire the queen."),
          options: forms(["Rēgīnam mīrāmur", "Rēgīnae mīrāmur", "Rēgīnam mīrantur", "Rēgīna mīrātur"]), answer: "Rēgīnam mīrāmur",
          whyNot: {
            "Rēgīnae mīrāmur": "<i>Rēgīnae</i> is no object. <i>Mīror</i> wants one.",
            "Rēgīnam mīrantur": "That is “they admire the queen”.",
            "Rēgīna mīrātur": "That is “the queen marvels”."
          },
          clues: [
            { say: "The ending for “we” is <b>-mur</b>.", eliminates: "Rēgīnam mīrantur" },
            { say: "The queen does not admire. She is admired.", eliminates: "Rēgīna mīrātur" }
          ],
          why: "<i>Mīrāmur</i>, “we admire”, is a deponent with an object: <i>rēgīnam</i>. It is none of the eleven." },
        { id: "c35-iubet-14", type: "choice", shuffle: true, gap: true,
          prompt: "“I order <u>you (sg.)</u> to obey the king.”" + GAP_PROMPT,
          words: [T(pr("Tē", "acc", "tū", "you (sg.)")), GOES(n("rēgī", "dat", "rēx"), "pāreō"), inf("pārēre", "pāreō", "to obey"), P(v("iubeō", "iubeō", "I order"), ".")],
          translation: "I order <b>you (sg.)</b> to obey the king.",
          options: forms(["Tē", "Tibi", "Tū", "Tuus"]), answer: "Tē",
          whyNot: {
            "Tibi": "<i>Tibi</i> would do for <i>imperō</i>. <i>Iubeō</i> wants an accusative.",
            "Tū": "<i>Tū</i> would be the subject, but “I” give the order.",
            "Tuus": "<i>Tuus</i> is “your (sg.)”."
          },
          clues: [
            { say: "The ending <b>-ō</b> says who gives the order.", eliminates: "Tū" },
            { say: "The verb that rules this word is <i>iubeō</i>.", eliminates: "Tibi" }
          ],
          why: "Two verbs, two cases: <i>iubeō</i> wants the accusative <i>tē</i>, <i>pārēre</i> wants the dative <i>rēgī</i>." }
      ]
    },
    /* ============================ FILE 7 ============================ */
    {
      id: "c35-prons", n: 7, title: "Me, Us, Him, Whom", notebook: "c35-pronouns",
      blurb: "Little words in the dative: believe me, obey him, forgive us.",
      briefing: [
        { mood: "wave",
          say: "“Me” can be <i>mē</i> or <i>mihi</i>, and “him” can be <i>eum</i> or <i>eī</i>. English shows no difference. The Latin verb makes it." },
        { mood: "point", point: "notebook",
          say: "Your Notebook has them all: <i>mihi</i>, <i>tibi</i>, <i>eī</i>, and in the plural <i>nōbīs</i>, <i>vōbīs</i>, <i>eīs</i>." },
        { mood: "think",
          say: "Four more that you know: <i>huic</i>, to this one; <i>illī</i>, to that one; <i>cui</i>, to whom; <i>sibi</i>, to oneself." },
        { mood: "search", show: "recap",
          say: "Watch <i>cui</i>: with <i>crēdō</i> it is plain “whom”. <i>Vir cui crēdis</i> is “the man whom you (sg.) believe”." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "dat", text: "mihi crēde: believe me" },
          { k: "dat", text: "eī pāret: obeys him, obeys her" },
          { k: "dat", text: "huic, illī: this one, that one" },
          { k: "dat", text: "cui crēdis: whom you (sg.) believe" },
          { k: "dat", text: "sibi imperat: commands himself" }
        ]
      },
      questions: [
        { id: "c35-prons-1", type: "choice", shuffle: true, gap: true,
          prompt: "“Why do you (sg.) not believe <u>me</u>?”" + GAP_PROMPT,
          words: [CUR("Cūr"), T(GOES(pr("mihi", "dat", "ego", "me"), "crēdō")), NON(), P(v("crēdis", "crēdō", "you (sg.) believe"), "?")],
          translation: "Why do you (sg.) not believe <b>me</b>?",
          options: forms(["mihi", "mē", "ego", "meus"]), answer: "mihi",
          whyNot: {
            "mē": "<i>Mē</i> would do for <i>audīs</i>, “hear”. <i>Crēdis</i> wants a dative.",
            "ego": "<i>Ego</i> is “I”, a subject.",
            "meus": "<i>Meus</i> is “my”."
          },
          clues: [
            { say: "The ending <b>-s</b> says who does not believe.", eliminates: "ego" },
            { say: "“Give your trust to …”: no object.", eliminates: "mē" }
          ],
          why: "“Why do you (sg.) not give your trust to me?” <i>Mihi</i> is the dative of <i>ego</i>." },
        { id: "c35-prons-2", type: "choice", shuffle: true, gap: true,
          prompt: "“I forgive <u>you (pl.)</u>.”" + GAP_PROMPT,
          words: [T(GOES(pr("Vōbīs", "dat", "tū", "you (pl.)"), "ignōscō")), P(v("ignōscō", "ignōscō", "I forgive"), ".")],
          translation: "I forgive <b>you (pl.)</b>.",
          options: forms(["Vōbīs", "Vōs", "Vester", "Nōbīs"]), answer: "Vōbīs",
          whyNot: {
            "Vōs": "<i>Vōs</i> is an object. <i>Ignōscō</i> takes none.",
            "Vester": "<i>Vester</i> is “your (pl.)”.",
            "Nōbīs": "<i>Nōbīs</i> is “to us”."
          },
          clues: [
            { say: "The speaker does not mean “us”.", eliminates: "Nōbīs" },
            { say: "“I grant pardon to …”: no object.", eliminates: "Vōs" }
          ],
          why: "“I grant pardon to you (pl.)”: the dative of <i>vōs</i> is <i>vōbīs</i>." },
        { id: "c35-prons-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher spared <u>this</u> boy.”" + GAP_PROMPT,
          words: [n("Magister", "nom", "magister"), T(A(pr("huic", "dat", "hic", "this"), "puerō")), GOES(n("puerō", "dat", "puer"), "parcō"), P(v("pepercit", "parcō", "spared"), ".")],
          translation: "The teacher spared <b>this</b> boy.",
          options: forms(["huic", "hunc", "hic", "huius"]), answer: "huic",
          whyNot: {
            "hunc": "<i>Hunc</i> is accusative. <i>Puerō</i> is not.",
            "hic": "<i>Hic</i> is nominative. <i>Puerō</i> is not.",
            "huius": "<i>Huius</i> is genitive, “of this”."
          },
          clues: [
            { say: "“This” stands in the same case as its noun.", eliminates: "hic" },
            { say: "<i>Puerō</i> is no object.", eliminates: "hunc" }
          ],
          why: "<i>Parcō</i> wants a dative, so both words have it: <i>huic puerō</i>." },
        { id: "c35-prons-4", type: "choice", shuffle: true, gap: true,
          prompt: "“I believe <u>that</u> woman.”" + GAP_PROMPT,
          words: [T(A(pr("Illī", "dat", "ille", "that"), "fēminae")), GOES(n("fēminae", "dat", "fēmina"), "crēdō"), P(v("crēdō", "crēdō", "I believe"), ".")],
          translation: "I believe <b>that</b> woman.",
          options: forms(["Illī", "Illam", "Illa", "Illīus"]), answer: "Illī",
          whyNot: {
            "Illam": "<i>Illam</i> would want <i>fēminam</i>. <i>Crēdō</i> takes no such object.",
            "Illa": "<i>Illa</i> is nominative: then the woman would be the subject.",
            "Illīus": "<i>Illīus</i> is “of that”."
          },
          clues: [
            { say: "The subject is “I”.", eliminates: "Illa" },
            { say: "<i>Fēminae</i>: that is no accusative.", eliminates: "Illam" }
          ],
          why: "The dative of <i>ille</i>, <i>illa</i> and <i>illud</i> is <i>illī</i>, also beside a woman: <i>illī fēminae</i>." },
        { id: "c35-prons-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The king <u>whom</u> I obey is wise.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), T(RELD("cui", "whom", "Rēx")), v("pāreō", "pāreō", "I obey"), P(v("sapit", "sapiō", "is wise"), ".")],
          translation: "The king <b>whom</b> I obey is wise.",
          options: forms(["cui", "quem", "quō", "cuius"]), answer: "cui",
          whyNot: {
            "quem": "<i>Quem</i> would do for <i>videō</i>. <i>Pāreō</i> wants a dative.",
            "quō": "<i>Quō</i> is an ablative: “by whom” is <i>ā quō</i>.",
            "cuius": "<i>Cuius</i> is “whose”."
          },
          clues: [
            { say: "“Obey” is active: nothing is done by anyone.", eliminates: "quō" },
            { say: "“To whom I am obedient”: no object.", eliminates: "quem" }
          ],
          why: "The case comes from its own verb: <i>pāreō</i> wants a dative, so “whom” is <i>cui</i>." },
        { id: "c35-prons-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl <u>whom</u> he loves is wise.”" + GAP_PROMPT,
          words: [n("Puella", "nom", "puella"), T(REL("quam", "acc", "whom", "Puella")), v("amat", "amō", "he loves"), P(v("sapit", "sapiō", "is wise"), ".")],
          translation: "The girl <b>whom</b> he loves is wise.",
          options: forms(["quam", "cui", "quae", "quem"]), answer: "quam",
          whyNot: {
            "cui": "<i>Cui</i> would do for <i>pāret</i>. <i>Amat</i> wants an object.",
            "quae": "<i>Quae</i> is “who”, a subject.",
            "quem": "<i>Quem</i> is for a man."
          },
          clues: [
            { say: "“Whom” means a girl.", eliminates: "quem" },
            { say: "<i>Amat</i> is none of the eleven.", eliminates: "cui" }
          ],
          why: "Not every “whom” is <i>cui</i>! <i>Amō</i> has a plain object: <i>quam amat</i>." },
        { id: "c35-prons-7", type: "choice", shuffle: true, gap: true,
          prompt: "“A wise man commands <u>himself</u>.”" + GAP_PROMPT,
          words: [n("Sapiēns", "nom", "sapiēns", { g: "a wise man" }), T(GOES(pr("sibi", "dat", "suī", "himself"), "imperō")), P(v("imperat", "imperō", "commands"), ".")],
          translation: "A wise man commands <b>himself</b>.",
          options: forms(["sibi", "sē", "suus", "eī"]), answer: "sibi",
          whyNot: {
            "sē": "<i>Sē</i> is an object. <i>Imperō</i> takes none for the person.",
            "suus": "<i>Suus</i> is “his own”.",
            "eī": "<i>Eī</i> is “him”: somebody else."
          },
          clues: [
            { say: "He is his own master: nobody else is meant.", eliminates: "eī" },
            { say: "“Gives orders to …”: no object.", eliminates: "sē" }
          ],
          why: "The dative of <i>sē</i> is <i>sibi</i>. The Stoics said it often: rule yourself first!" },
        { id: "c35-prons-8", type: "choice", shuffle: true, prompt: SAYS("sibi ignōscunt"),
          options: meanings([["tt", "they forgive themselves"], ["to", "they forgive them"], ["tm", "they forgive him / her"], ["oo", "we forgive ourselves"]]), answer: "tt",
          whyNot: {
            "to": "“They forgive them”, the others, is <i>eīs ignōscunt</i>.",
            "tm": "“They forgive him / her” is <i>eī ignōscunt</i>.",
            "oo": "“We forgive ourselves” is <i>nōbīs ignōscimus</i>."
          },
          clues: [
            { say: "The ending <b>-unt</b> is not “we”.", eliminates: "oo" },
            { say: "<i>Sibi</i> looks back at the subject, not at others.", eliminates: "to" }
          ],
          why: "<i>Sibi</i> is singular and plural, “himself, herself, themselves”. The verb shows which one." },
        { id: "c35-prons-9", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [pr("Quis", "nom", "quis", "who?"), T(GOES(pr("tibi", "dat", "tū", "you (sg.)"), "persuādeō")), P(v("persuāsit", "persuādeō", "persuaded"), "?")],
          translation: "Who persuaded <b>you (sg.)</b>?",
          options: cases(["dat", "acc", "nom", "gen"]), answer: "dat",
          whyNot: {
            "acc": "The accusative is <i>tē</i>. English has an object here, Latin has none.",
            "nom": "The nominative is <i>tū</i>, and <i>quis</i> is the subject.",
            "gen": "The genitive is <i>tuī</i>."
          },
          clues: [
            { say: "The subject is <i>quis</i>.", eliminates: "nom" },
            { say: "“To whom was somebody persuasive?” That is the question.", eliminates: "acc" }
          ],
          why: "<i>Persuādeō</i> wants a dative, and the dative of <i>tū</i> is <i>tibi</i>." },
        { id: "c35-prons-10", type: "choice", shuffle: true, prompt: LATIN("I obey her."),
          options: forms(["Eī pāreō", "Eam pāreō", "Mihi pāret", "Eī parcō"]), answer: "Eī pāreō",
          whyNot: {
            "Eam pāreō": "<i>Eam</i> is an object. <i>Pāreō</i> takes none.",
            "Mihi pāret": "That is “she obeys me”.",
            "Eī parcō": "<i>Parcō</i> is “I spare”."
          },
          clues: [
            { say: "“I” is the one who obeys: which ending is that?", eliminates: "Mihi pāret" },
            { say: "“I am obedient to her”: no object.", eliminates: "Eam pāreō" }
          ],
          why: "<i>Eī</i> is “to him” and “to her”. Only the story tells which one is meant." },
        { id: "c35-prons-11", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Whom</u> do they serve?”" + GAP_PROMPT,
          words: [T(GOES(pr("Cui", "dat", "quis", "whom?"), "serviō")), P(v("serviunt", "serviō", "they serve"), "?")],
          translation: "<b>Whom</b> do they serve?",
          options: forms(["Cui", "Quem", "Quis", "Cuius"]), answer: "Cui",
          whyNot: {
            "Quem": "<i>Quem</i> would do for <i>servant</i>, “save”. <i>Serviunt</i> wants a dative.",
            "Quis": "<i>Quis</i> is “who?”, a subject.",
            "Cuius": "<i>Cuius</i> is “whose?”"
          },
          clues: [
            { say: "The subject sits in <b>-unt</b>.", eliminates: "Quis" },
            { say: "“To whom are they slaves?” That is the question.", eliminates: "Quem" }
          ],
          why: "<i>Serviō</i>: “be a slave to”. So “whom?” is <i>cui</i>, not <i>quem</i>." },
        { id: "c35-prons-12", type: "choice", shuffle: true, gap: true,
          prompt: "“These things please <u>nobody</u>.”" + GAP_PROMPT,
          words: [pr("Haec", "nom", "hic", "these things"), T(GOES(n("nēminī", "dat", "nēmō", { g: "nobody" }), "placeō")), P(v("placent", "placeō", "please"), ".")],
          translation: "These things please <b>nobody</b>.",
          options: forms(["nēminī", "nēminem", "nēmō", "nihil"]), answer: "nēminī",
          whyNot: {
            "nēminem": "<i>Nēminem</i> is an object. <i>Placent</i> says “are pleasing to …”.",
            "nēmō": "<i>Nēmō</i> would be the subject, but <i>haec</i> is.",
            "nihil": "<i>Nihil</i> is “nothing”."
          },
          clues: [
            { say: "A person is meant, not a thing.", eliminates: "nihil" },
            { say: "“They are pleasing to …”: no object.", eliminates: "nēminem" }
          ],
          why: "<i>Nēmō</i> has a dative like <i>homō</i>: <i>hominī</i>, <i>nēminī</i>. “They are pleasing to nobody.”" },
        { id: "c35-prons-13", type: "choice", shuffle: true, gap: true,
          prompt: "“She asks whom he <u>serves</u>.”" + GAP_PROMPT,
          words: [v("Rogat", "rogō", "she asks"), GOES(pr("cui", "dat", "quis", "whom"), "serviō"), T(P(sv("serviat", "serviō", "he serves"), "."))],
          translation: "She asks whom he <b>serves</b>.",
          options: forms(["serviat", "servit", "servet", "servīret"]), answer: "serviat",
          whyNot: {
            "servit": "<i>Servit</i> is indicative. An indirect question wants the subjunctive.",
            "servet": "<i>Servet</i> comes from <i>servō</i>, “save”, and would want <i>quem</i>.",
            "servīret": "<i>Servīret</i> follows a past verb: <i>rogāvit cui servīret</i>."
          },
          clues: [
            { say: "“She asks” is present.", eliminates: "servīret" },
            { say: "<i>Cui</i> is a dative. “Save” wants an object.", eliminates: "servet" }
          ],
          why: "Fourth conjugation: the present subjunctive is <i>serviat</i>. “Whom” stays a dative: <i>cui</i>." },
        { id: "c35-prons-14", type: "choice", shuffle: true, gap: true,
          prompt: "“It harms <u>them</u>, not us.”" + GAP_PROMPT,
          words: [T(GOES(pr("Eīs", "dat", "is", "them"), "noceō")), P(v("nocet", "noceō", "it harms"), ","), NON(), P(GOES(pr("nōbīs", "dat", "ego", "us"), "noceō"), ".")],
          translation: "It harms <b>them</b>, not us.",
          options: forms(["Eīs", "Eōs", "Eī", "Eōrum"]), answer: "Eīs",
          whyNot: {
            "Eōs": "<i>Eōs</i> is an object. <i>Noceō</i> takes none.",
            "Eī": "<i>Eī</i> is “him” or “her”, one person.",
            "Eōrum": "<i>Eōrum</i> is “their”."
          },
          clues: [
            { say: "More than one is harmed.", eliminates: "Eī" },
            { say: "Look at <i>nōbīs</i>: both stand in the same case.", eliminates: "Eōs" }
          ],
          why: "“It does harm to them, not to us”: <i>eīs</i> and <i>nōbīs</i> are both datives." }
      ]
    },
    /* ============================ FILE 8 ============================ */
    {
      id: "c35-two", n: 8, title: "Forgive Me This!", notebook: "c35-pronouns",
      blurb: "A person and a thing: one dative and one accusative.",
      briefing: [
        { mood: "wave",
          say: "“I forgive you (sg.) this.” Here are two at once: the person is a dative, the thing is an object. <i>Hoc tibi ignōscō</i>." },
        { mood: "think",
          say: "You know the pattern from <i>dō</i>: what you give is the object, and the receiver is the dative. <i>Praemium nautae dō</i>." },
        { mood: "search",
          say: "<i>Crēdō</i> has a habit of its own: a person is a dative, <i>tibi crēdō</i>, but a thing is an object: <i>hoc crēdō</i>, “I believe this”." },
        { mood: "point", point: "notebook",
          say: "Your Notebook has both cases of each pronoun, one above the other: <i>mihi</i> and <i>mē</i>, <i>tibi</i> and <i>tē</i>." },
        { mood: "search", show: "recap",
          say: "So ask two questions: “to whom?” and “what?” Never mix up the answers." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "dat", text: "tibi: to whom? The person" },
          { k: "acc", text: "hoc: what? The thing" },
          { k: "verb", text: "hoc tibi ignōscō: I forgive you (sg.) this" },
          { k: "dat", text: "tibi crēdō: I believe you (sg.)" },
          { k: "acc", text: "hoc crēdō: I believe this" }
        ]
      },
      questions: [
        { id: "c35-two-1", type: "choice", shuffle: true, gap: true,
          prompt: "“I forgive you (sg.) <u>this</u>.”" + GAP_PROMPT,
          words: [T(pr("Hoc", "acc", "hic", "this")), GOES(pr("tibi", "dat", "tū", "you (sg.)"), "ignōscō"), P(v("ignōscō", "ignōscō", "I forgive"), ".")],
          translation: "I forgive you (sg.) <b>this</b>.",
          options: forms(["Hoc", "Huic", "Hic", "Huius"]), answer: "Hoc",
          whyNot: {
            "Huic": "<i>Huic</i> is “to this one”. The person is <i>tibi</i> already.",
            "Hic": "<i>Hic</i> is “this man”, a subject.",
            "Huius": "<i>Huius</i> is “of this”."
          },
          clues: [
            { say: "The subject is “I”.", eliminates: "Hic" },
            { say: "To whom? <i>Tibi</i>. And what?", eliminates: "Huic" }
          ],
          why: "“I grant you (sg.) pardon for this”: the person is a dative, <i>tibi</i>, the thing an object, <i>hoc</i>." },
        { id: "c35-two-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The king gives <u>the soldiers</u> rewards.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), T(n("mīlitibus", "dat", "mīles")), n("praemia", "acc", "praemium", { g: "rewards" }), P(v("dat", "dō", "gives"), ".")],
          translation: "The king gives <b>the soldiers</b> rewards.",
          options: forms(["mīlitibus", "mīlitēs", "mīlitum", "mīles"]), answer: "mīlitibus",
          whyNot: {
            "mīlitēs": "<i>Mīlitēs</i> would be the thing he gives away!",
            "mīlitum": "<i>Mīlitum</i> is “of the soldiers”.",
            "mīles": "<i>Mīles</i> would be the subject, but the king is."
          },
          clues: [
            { say: "The one who gives is the king.", eliminates: "mīles" },
            { say: "What does he give? The rewards. To whom?", eliminates: "mīlitēs" }
          ],
          why: "The receiver is a dative with <i>dō</i>: the case even has its name from giving. The special verbs follow it." },
        { id: "c35-two-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The queen gives the sailor <u>a reward</u>.”" + GAP_PROMPT,
          words: [n("Rēgīna", "nom", "rēgīna"), n("nautae", "dat", "nauta"), T(n("praemium", "acc", "praemium", { g: "a reward" })), P(v("dat", "dō", "gives"), ".")],
          translation: "The queen gives the sailor <b>a reward</b>.",
          options: forms(["praemium", "praemiō", "praemia", "praemiī"]), answer: "praemium",
          whyNot: {
            "praemiō": "<i>Praemiō</i> is a dative or ablative. The thing given is an object.",
            "praemia": "<i>Praemia</i> is “rewards”, more than one.",
            "praemiī": "<i>Praemiī</i> is “of a reward”."
          },
          clues: [
            { say: "There is one reward.", eliminates: "praemia" },
            { say: "What does she give? That is an object.", eliminates: "praemiō" }
          ],
          why: "<i>Praemium, praemiī</i>, neuter, “reward, prize”: what she gives. To whom? <i>Nautae</i>, dative." },
        { id: "c35-two-4", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Māter", "nom", "māter"), GOES(n("fīliō", "dat", "fīlius", { g: "her son" }), "ignōscō"), T(n("culpam", "acc", "culpa", { g: "fault" })), P(v("ignōvit", "ignōscō", "forgave"), ".")],
          translation: "The mother forgave her son the <b>fault</b>.",
          options: cases(["acc", "dat", "abl", "gen"]), answer: "acc",
          whyNot: {
            "dat": "The dative is <i>culpae</i>. The dative in this sentence is <i>fīliō</i>.",
            "abl": "The ablative is <i>culpā</i>, with a long <b>ā</b> and no <b>-m</b>.",
            "gen": "“Of the fault” is <i>culpae</i>."
          },
          clues: [
            { say: "The person has the dative already.", eliminates: "dat" },
            { say: "“Of the fault” ends in <b>-ae</b>.", eliminates: "gen" }
          ],
          why: "Whom does she forgive? <i>Fīliō</i>, dative. What does she forgive? <i>Culpam</i>, accusative." },
        { id: "c35-two-5", type: "choice", shuffle: true, prompt: SAYS("hoc vōbīs imperō"),
          options: meanings([["iy", "I order you (pl.) to do this"], ["yi", "You (pl.) order me to do this"], ["iu", "I order us to do this"], ["ty", "This man commands you (pl.)"]]), answer: "iy",
          whyNot: {
            "yi": "“You (pl.) order” is <i>imperātis</i>.",
            "iu": "“Us” would be <i>nōbīs</i>.",
            "ty": "“This man” is <i>hic</i>, and “commands” is <i>imperat</i>."
          },
          clues: [
            { say: "The ending <b>-ō</b> says who gives the order.", eliminates: "yi" },
            { say: "<i>Vōbīs</i> belongs to <i>vōs</i>, not to <i>nōs</i>.", eliminates: "iu" }
          ],
          why: "Word for word “I give this order to you (pl.)”: the thing is <i>hoc</i>, the persons are <i>vōbīs</i>." },
        { id: "c35-two-6", type: "sentence", shuffle: true, prompt: DATW_PROMPT,
          words: [n("Rēx", "nom", "rēx"), T(n("cīvibus", "dat", "cīvis", { g: "citizens" })), n("pācem", "acc", "pāx", { g: "peace" }), P(v("offert", "offerō", "offers"), ".")],
          translation: "The king offers the <b>citizens</b> peace.",
          options: whys(["wrec", "wspc", "wadj", "wdoe"]), answer: "wrec",
          whyNot: {
            "wspc": "<i>Offerō</i> is none of the eleven: it has a plain object, <i>pācem</i>.",
            "wadj": "There is no adjective in the sentence.",
            "wdoe": "The doer is the king, in the nominative."
          },
          clues: [
            { say: "Who does it? <i>Rēx</i>.", eliminates: "wdoe" },
            { say: "Look for an object. There is one!", eliminates: "wspc" }
          ],
          why: "Something is offered, and they get it: the dative of the receiver, the first dative you learned." },
        { id: "c35-two-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailors believe <u>everything</u>.”" + GAP_PROMPT,
          words: [n("Nautae", "nom", "nauta"), T(pr("omnia", "acc", "omnis", "everything")), P(v("crēdunt", "crēdō", "believe"), ".")],
          translation: "The sailors believe <b>everything</b>.",
          options: forms(["omnia", "omnibus", "omnem", "omnium"]), answer: "omnia",
          whyNot: {
            "omnibus": "<i>Omnibus</i> is “everybody”, all the people they trust.",
            "omnem": "<i>Omnem</i> is singular: “every one”.",
            "omnium": "<i>Omnium</i> is “of all”."
          },
          clues: [
            { say: "“Everything” is a plural in Latin: “all things”.", eliminates: "omnem" },
            { say: "A thing is believed here, not a person.", eliminates: "omnibus" }
          ],
          why: "With <i>crēdō</i> the person is a dative, but the thing is an object: <i>omnia</i>, “all things”." },
        { id: "c35-two-8", type: "choice", shuffle: true, prompt: LATIN("I forgive you (sg.) everything."),
          options: forms(["Omnia tibi ignōscō", "Omnibus tē ignōscō", "Omnia tē ignōscō", "Omnia mihi ignōscis"]), answer: "Omnia tibi ignōscō",
          whyNot: {
            "Omnibus tē ignōscō": "Person and thing have changed places.",
            "Omnia tē ignōscō": "Two objects? The person must be a dative.",
            "Omnia mihi ignōscis": "That is “you (sg.) forgive me everything”."
          },
          clues: [
            { say: "“I” is the one who forgives.", eliminates: "Omnia mihi ignōscis" },
            { say: "What is forgiven? That is the object.", eliminates: "Omnibus tē ignōscō" }
          ],
          why: "To whom? <i>Tibi</i>. What? <i>Omnia</i>. One dative, one accusative." },
        { id: "c35-two-9", type: "choice", shuffle: true, gap: true,
          prompt: "“He persuaded us of <u>this</u>.”" + GAP_PROMPT,
          words: [T(pr("Hoc", "acc", "hic", "this")), GOES(pr("nōbīs", "dat", "ego", "us"), "persuādeō"), P(v("persuāsit", "persuādeō", "he persuaded"), ".")],
          translation: "He persuaded us of <b>this</b>.",
          options: forms(["Hoc", "Hīs", "Huius", "Huic"]), answer: "Hoc",
          whyNot: {
            "Hīs": "<i>Hīs</i> is plural: “to these” or “with these”.",
            "Huius": "“Of this” in English, but <i>persuādeō</i> takes no genitive.",
            "Huic": "<i>Huic</i> is “to this one”. The persons are <i>nōbīs</i> already."
          },
          clues: [
            { say: "The little “of” is only English.", eliminates: "Huius" },
            { say: "To whom? <i>Nōbīs</i>. And what did he make us believe?", eliminates: "Huic" }
          ],
          why: "Whom did he persuade? <i>Nōbīs</i>, dative. Of what? <i>Hoc</i>, a plain object in Latin." },
        { id: "c35-two-10", type: "choice", shuffle: true, gap: true,
          prompt: "“She <u>promises</u> the boys a reward.”" + GAP_PROMPT,
          words: [n("Puerīs", "dat", "puer"), n("praemium", "acc", "praemium", { g: "a reward" }), T(P(v("prōmittit", "prōmittō", "she promises"), "."))],
          translation: "She <b>promises</b> the boys a reward.",
          options: forms(["prōmittit", "praebet", "mittit", "prōmīsit"]), answer: "prōmittit",
          whyNot: {
            "praebet": "<i>Praebet</i> is “offers, provides”: then the reward is here now.",
            "mittit": "<i>Mittit</i> is “sends”.",
            "prōmīsit": "<i>Prōmīsit</i> is “promised”."
          },
          clues: [
            { say: "It is told of now.", eliminates: "prōmīsit" },
            { say: "Nothing is on its way yet.", eliminates: "mittit" }
          ],
          why: "<i>Prōmittō</i> works like <i>dō</i>: to whom? <i>Puerīs</i>. What? <i>Praemium</i>." },
        { id: "c35-two-11", type: "choice", shuffle: true, prompt: LATIN("I believe this man."),
          options: forms(["Huic crēdō", "Hoc crēdō", "Hunc crēdō", "Hic crēdit"]), answer: "Huic crēdō",
          whyNot: {
            "Hoc crēdō": "That is “I believe this”, a thing.",
            "Hunc crēdō": "<i>Hunc</i> is an object. For a person <i>crēdō</i> wants a dative.",
            "Hic crēdit": "That is “this man believes”."
          },
          clues: [
            { say: "Who believes? Look at “I”.", eliminates: "Hic crēdit" },
            { say: "A man is meant, not a story.", eliminates: "Hoc crēdō" }
          ],
          why: "<i>Huic crēdō</i>, “I believe this man”; <i>hoc crēdō</i>, “I believe this”. The case tells a person from a thing." },
        { id: "c35-two-12", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>To whom</u> did she promise the book?”" + GAP_PROMPT,
          words: [T(pr("Cui", "dat", "quis", "to whom?")), n("librum", "acc", "liber", { g: "book" }), P(v("prōmīsit", "prōmittō", "she promised"), "?")],
          translation: "<b>To whom</b> did she promise the book?",
          options: forms(["Cui", "Quem", "Quis", "Quid"]), answer: "Cui",
          whyNot: {
            "Quem": "<i>Quem</i> is an object, and that is the book.",
            "Quis": "<i>Quis</i> is “who?”, a subject.",
            "Quid": "<i>Quid</i> is “what?” The sentence tells us what."
          },
          clues: [
            { say: "What did she promise? We know that.", eliminates: "Quid" },
            { say: "She is the subject.", eliminates: "Quis" }
          ],
          why: "The receiver of a promise is a dative: <i>cui?</i>, “to whom?”" },
        { id: "c35-two-13", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Fīlius", "nom", "fīlius"), T(n("patrī", "dat", "pater", { g: "father" })), pr("omnia", "acc", "omnis", "everything"), P(v("nārrat", "nārrō", "tells"), ".")],
          translation: "The son tells his <b>father</b> everything.",
          options: cases(["dat", "acc", "abl", "gen"]), answer: "dat",
          whyNot: {
            "acc": "The accusative is <i>patrem</i>. The object here is <i>omnia</i>.",
            "abl": "The ablative is <i>patre</i>.",
            "gen": "“Of his father” is <i>patris</i>."
          },
          clues: [
            { say: "What does he tell? That is the object.", eliminates: "acc" },
            { say: "“Of his father” ends in <b>-is</b>.", eliminates: "gen" }
          ],
          why: "“Tells his father” hides a “to”: he tells everything to him. <i>Patrī</i> is a dative." },
        { id: "c35-two-14", type: "choice", shuffle: true, gap: true,
          prompt: "“I owe <u>you (sg.)</u> my life.”" + GAP_PROMPT,
          words: [n("Vītam", "acc", "vīta", { g: "my life" }), T(pr("tibi", "dat", "tū", "you (sg.)")), P(v("dēbeō", "dēbeō", "I owe"), ".")],
          translation: "I owe <b>you (sg.)</b> my life.",
          options: forms(["tibi", "tē", "tū", "tuus"]), answer: "tibi",
          whyNot: {
            "tē": "<i>Tē</i> would be a second object. What I owe is my life.",
            "tū": "<i>Tū</i> is a subject, but “I” owe it.",
            "tuus": "<i>Tuus</i> is “your (sg.)”."
          },
          clues: [
            { say: "The ending <b>-ō</b> says who owes.", eliminates: "tū" },
            { say: "What do I owe? <i>Vītam</i>. And to whom?", eliminates: "tē" }
          ],
          why: "<i>Dēbeō</i>, “owe”, works like <i>dō</i>: the thing is an object, the person a dative." }
      ]
    },
    /* ============================ FILE 9 ============================ */
    {
      id: "c35-comp", n: 9, title: "Put Before, Smile Upon", notebook: "c35-compounds",
      blurb: "A prefix joins the verb and brings a dative with it.",
      briefing: [
        { mood: "wave",
          say: "<i>Ante</i> and <i>pōnō</i> make <i>antepōnō</i>, “put before”. The prefix makes you ask “before what?”, and a dative answers." },
        { mood: "think",
          say: "<i>Pācem īrae antepōnō</i>: what do I put? <i>Pācem</i>, an object. Before what? <i>Īrae</i>, a dative." },
        { mood: "search",
          say: "<i>Praestō</i> is “stand before”, so “excel”. <i>Subrīdeō</i> is “smile upon”. These two have no object, just the dative." },
        { mood: "point", point: "notebook",
          say: "Your Notebook shows <i>praestō</i> beside <i>frātrī</i> and <i>subrīdeō</i> beside <i>fīliae</i>." },
        { mood: "search", show: "recap",
          say: "Not every compound does it. But when you meet <i>ante-</i>, <i>prae-</i> or <i>sub-</i> on a verb, look for a dative." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "antepōnō: put before, prefer" },
          { k: "verb", text: "praestō: excel" },
          { k: "verb", text: "subrīdeō: smile upon" },
          { k: "acc", text: "pācem: what? The thing put first" },
          { k: "dat", text: "īrae: before what? The other one" }
        ]
      },
      questions: [
        { id: "c35-comp-1", type: "choice", shuffle: true, gap: true,
          prompt: "“I put peace before <u>war</u>.”" + GAP_PROMPT,
          words: [n("Pācem", "acc", "pāx"), T(GOES(n("bellō", "dat", "bellum"), "antepōnō")), P(v("antepōnō", "antepōnō", "I put before"), ".")],
          translation: "I put peace before <b>war</b>.",
          options: forms(["bellō", "bellum", "bellī", "bella"]), answer: "bellō",
          whyNot: {
            "bellum": "<i>Bellum</i> after <i>ante</i> alone, yes. After <i>antepōnō</i> stands a dative.",
            "bellī": "<i>Bellī</i> is “of war”.",
            "bella": "<i>Bella</i> is “wars”, and it is an object."
          },
          clues: [
            { say: "One war is meant, not many.", eliminates: "bella" },
            { say: "The object is <i>pācem</i>. Before what do I put it?", eliminates: "bellum" }
          ],
          why: "<i>Ante bellum</i>, but <i>bellō antepōnō</i>: once the prefix sits on the verb, it wants a dative." },
        { id: "c35-comp-2", type: "choice", shuffle: true, gap: true,
          prompt: "“She puts <u>friendship</u> before money.”" + GAP_PROMPT,
          words: [T(n("Amīcitiam", "acc", "amīcitia")), GOES(n("pecūniae", "dat", "pecūnia"), "antepōnō"), P(v("antepōnit", "antepōnō", "she puts before"), ".")],
          translation: "She puts <b>friendship</b> before money.",
          options: forms(["Amīcitiam", "Amīcitiae", "Amīcitia", "Amīcitiās"]), answer: "Amīcitiam",
          whyNot: {
            "Amīcitiae": "<i>Pecūniae</i> is the dative already. What does she put before it?",
            "Amīcitia": "<i>Amīcitia</i> would be the subject, but “she” is.",
            "Amīcitiās": "<i>Amīcitiās</i> is “friendships”."
          },
          clues: [
            { say: "One friendship, not many.", eliminates: "Amīcitiās" },
            { say: "“Before money” is there. What comes first?", eliminates: "Amīcitiae" }
          ],
          why: "The thing you put first is the object of <i>pōnō</i>: <i>amīcitiam</i>. The other one is a dative: <i>pecūniae</i>." },
        { id: "c35-comp-3", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Soror", "nom", "soror"), T(GOES(n("frātrī", "dat", "frāter", { g: "brother" }), "praestō")), P(v("praestat", "praestō", "excels"), ".")],
          translation: "The sister excels her <b>brother</b>.",
          options: cases(["dat", "acc", "abl", "gen"]), answer: "dat",
          whyNot: {
            "acc": "The accusative is <i>frātrem</i>. English has an object here, Latin has none.",
            "abl": "The ablative is <i>frātre</i>, with an <b>-e</b>.",
            "gen": "“Of her brother” is <i>frātris</i>."
          },
          clues: [
            { say: "“Of her brother” ends in <b>-is</b>.", eliminates: "gen" },
            { say: "She stands before him: the prefix wants its case.", eliminates: "acc" }
          ],
          why: "<i>Prae</i> and <i>stō</i>: “stand before” somebody, so “excel”. The prefix brings the dative <i>frātrī</i>." },
        { id: "c35-comp-4", type: "choice", shuffle: true, gap: true,
          prompt: "“Virtue <u>excels</u> riches.”" + GAP_PROMPT,
          words: [n("Virtūs", "nom", "virtūs"), GOES(n("dīvitiīs", "dat", "dīvitiae"), "praestō"), T(P(v("praestat", "praestō", "excels"), "."))],
          translation: "Virtue <b>excels</b> riches.",
          options: forms(["praestat", "superat", "stat", "placet"]), answer: "praestat",
          whyNot: {
            "superat": "<i>Superat</i>, “surpasses”, is close! But it wants the object <i>dīvitiās</i>.",
            "stat": "<i>Stat</i> alone is “stands”.",
            "placet": "<i>Placet</i> is “pleases”."
          },
          clues: [
            { say: "The prefix matters: just to stand is not enough.", eliminates: "stat" },
            { say: "<i>Dīvitiīs</i> is no object.", eliminates: "superat" }
          ],
          why: "<i>Superō</i> and <i>praestō</i> mean nearly the same. The first has an object, the second a dative." },
        { id: "c35-comp-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The mother smiles upon <u>her daughter</u>.”" + GAP_PROMPT,
          words: [n("Māter", "nom", "māter"), T(GOES(n("fīliae", "dat", "fīlia", { g: "her daughter" }), "subrīdeō")), P(v("subrīdet", "subrīdeō", "smiles upon"), ".")],
          translation: "The mother smiles upon <b>her daughter</b>.",
          options: forms(["fīliae", "fīliam", "fīliā", "fīliās"]), answer: "fīliae",
          whyNot: {
            "fīliam": "<i>Fīliam</i> would do for <i>videt</i>. <i>Subrīdet</i> wants a dative.",
            "fīliā": "<i>Fīliā</i> is ablative: “with her daughter” is <i>cum fīliā</i>.",
            "fīliās": "<i>Fīliās</i> is “daughters”, and an object."
          },
          clues: [
            { say: "There is one daughter.", eliminates: "fīliās" },
            { say: "Her smile goes to somebody. That is no object.", eliminates: "fīliam" }
          ],
          why: "<i>Sub</i> and <i>rīdeō</i>: “smile (down) upon”. The one who gets the smile is a dative: <i>fīliae</i>." },
        { id: "c35-comp-6", type: "choice", shuffle: true, prompt: SAYS("puerō subrīsit"),
          options: meanings([["hb", "he / she smiled upon the boy"], ["bh", "the boy smiled upon him / her"], ["lb", "he / she laughed at the boy"], ["sb", "he / she smiles upon the boy"]]), answer: "hb",
          whyNot: {
            "bh": "The boy stands in the dative: he gets the smile.",
            "lb": "“Laughed at the boy” is <i>puerum rīsit</i>.",
            "sb": "“Smiles upon” is <i>subrīdet</i>."
          },
          clues: [
            { say: "The third part has an <b>s</b>: it is over.", eliminates: "sb" },
            { say: "Who smiles? Not the one in the dative.", eliminates: "bh" }
          ],
          why: "<i>Rīdeō</i> is “laugh”; with <i>sub-</i> it becomes a smile, and the boy a dative: <i>puerō</i>." },
        { id: "c35-comp-7", type: "choice", shuffle: true, prompt: THIRD("antepōnō, antepōnere"),
          options: forms(["anteposuī", "potuī", "petīvī", "pepulī"]), answer: "anteposuī",
          whyNot: {
            "potuī": "<i>Potuī</i> comes from <i>possum</i>, “be able”.",
            "petīvī": "<i>Petīvī</i> comes from <i>petō</i>, “seek”.",
            "pepulī": "<i>Pepulī</i> comes from <i>pellō</i>, “strike, push”."
          },
          clues: [
            { say: "The prefix stays on in every part.", eliminates: "potuī" },
            { say: "It doubles nothing.", eliminates: "pepulī" }
          ],
          why: "<i>Pōnō, posuī, positum</i> with <i>ante-</i>: <i>antepōnō, antepōnere, anteposuī, antepositum</i>." },
        { id: "c35-comp-8", type: "sentence", shuffle: true, prompt: DATW_PROMPT,
          words: [n("Fortūna", "nom", "fortūna"), T(n("nautīs", "dat", "nauta", { g: "sailors" })), P(v("subrīdet", "subrīdeō", "smiles upon"), ".")],
          translation: "Fortune smiles upon the <b>sailors</b>.",
          options: whys(["wcmp", "wspc", "wadj", "wrec"]), answer: "wcmp",
          whyNot: {
            "wspc": "<i>Subrīdeō</i> is none of the eleven. Look at its first syllable.",
            "wadj": "There is no adjective in the sentence.",
            "wrec": "Nothing is handed over: there is no object."
          },
          clues: [
            { say: "Count the words: a noun, a noun, a verb.", eliminates: "wadj" },
            { say: "Take the verb apart: which piece could want a dative?", eliminates: "wspc" }
          ],
          why: "<i>Rīdeō</i> alone has no dative. The prefix <i>sub-</i> brings it: “smile upon somebody”." },
        { id: "c35-comp-9", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [pr("Quid", "acc", "quis", "what?"), GOES(n("amōrī", "dat", "amor"), "antepōnō"), T(P(vq("antepōnis", "antepōnō", "put before, prefer"), "?"))],
          translation: "What do you (sg.) <b>put before</b> love?",
          options: meanings([["bef", "you (sg.) put before"], ["see", "you (sg.) seek"], ["exc", "you (sg.) excel"], ["smi", "you (sg.) smile upon"]]), answer: "bef",
          whyNot: {
            "see": "“You (sg.) seek” is <i>petis</i>.",
            "exc": "“You (sg.) excel” is <i>praestās</i>.",
            "smi": "“You (sg.) smile upon” is <i>subrīdēs</i>."
          },
          clues: [
            { say: "Look at the prefix: it has a meaning, too.", eliminates: "see" },
            { say: "The verb inside is <i>pōnō</i>.", eliminates: "exc" }
          ],
          why: "<i>Ante</i> is “before”, <i>pōnis</i> is “you (sg.) put”. In plain English: “prefer to”." },
        { id: "c35-comp-10", type: "choice", shuffle: true, prompt: LATIN("He puts his son before all."),
          options: forms(["Fīlium omnibus antepōnit", "Fīliō omnēs antepōnit", "Fīlius omnibus praestat", "Fīlium omnibus antepōnunt"]), answer: "Fīlium omnibus antepōnit",
          whyNot: {
            "Fīliō omnēs antepōnit": "Turned around: “he puts all before his son”.",
            "Fīlius omnibus praestat": "That is “the son excels all”.",
            "Fīlium omnibus antepōnunt": "That is “they put the son before all”."
          },
          clues: [
            { say: "One person does it.", eliminates: "Fīlium omnibus antepōnunt" },
            { say: "Who comes first? That one is the object.", eliminates: "Fīliō omnēs antepōnit" }
          ],
          why: "The one who comes first is the object, <i>fīlium</i>; the others are the dative, <i>omnibus</i>." },
        { id: "c35-comp-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The queen <u>smiled upon</u> us.”" + GAP_PROMPT,
          words: [n("Rēgīna", "nom", "rēgīna"), GOES(pr("nōbīs", "dat", "ego", "us"), "subrīdeō"), T(P(v("subrīsit", "subrīdeō", "smiled upon"), "."))],
          translation: "The queen <b>smiled upon</b> us.",
          options: forms(["subrīsit", "subrīdet", "rīsit", "subrīserat"]), answer: "subrīsit",
          whyNot: {
            "subrīdet": "<i>Subrīdet</i> is “smiles upon”, now.",
            "rīsit": "<i>Rīsit</i> is “laughed (at)”, and it wants <i>nōs</i>.",
            "subrīserat": "<i>Subrīserat</i> is “had smiled upon”."
          },
          clues: [
            { say: "There is no “had” in the English.", eliminates: "subrīserat" },
            { say: "She was kind: a smile is no laugh.", eliminates: "rīsit" }
          ],
          why: "<i>Subrīdeō, subrīdēre, subrīsī, subrīsum</i>: “smiled upon us” is <i>nōbīs subrīsit</i>." },
        { id: "c35-comp-12", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Prefer</u> peace to anger, citizens!”" + GAP_PROMPT,
          words: [n("Pācem", "acc", "pāx"), GOES(n("īrae", "dat", "īra"), "antepōnō"), T(P(iv("antepōnite", "antepōnō", "prefer!"), ",")), P(n("cīvēs", "voc", "cīvis"), "!")],
          translation: "<b>Prefer</b> peace to anger, citizens!",
          options: forms(["antepōnite", "antepōne", "antepōnere", "antepōnitis"]), answer: "antepōnite",
          whyNot: {
            "antepōne": "<i>Antepōne</i> speaks to one person.",
            "antepōnere": "<i>Antepōnere</i> is “to prefer”.",
            "antepōnitis": "<i>Antepōnitis</i> is “you (pl.) prefer”: that is told, not asked."
          },
          clues: [
            { say: "How many citizens are there?", eliminates: "antepōne" },
            { say: "It is an order, no news.", eliminates: "antepōnitis" }
          ],
          why: "Third conjugation, an order to many: <b>-ite</b>. “Prefer peace to anger” is “put peace before anger”." },
        { id: "c35-comp-13", type: "choice", shuffle: true, prompt: SAYS("vēritātem glōriae antepōnit"),
          options: meanings([["tg", "he / she puts truth before glory"], ["gt", "he / she puts glory before truth"], ["te", "truth excels glory"], ["bo", "he / she smiles upon the truth"]]), answer: "tg",
          whyNot: {
            "gt": "Turned around! That is <i>glōriam vēritātī antepōnit</i>.",
            "te": "“Truth excels glory” is <i>vēritās glōriae praestat</i>.",
            "bo": "“Smiles upon the truth” is <i>vēritātī subrīdet</i>."
          },
          clues: [
            { say: "<i>Vēritātem</i> is no subject.", eliminates: "te" },
            { say: "The object comes first in rank. Which one is it?", eliminates: "gt" }
          ],
          why: "<i>Vēritātem</i> is what comes first, <i>glōriae</i> the dative it is put before. The order of the words does not matter." },
        { id: "c35-comp-14", type: "choice", shuffle: true, gap: true,
          prompt: "“They <u>used to put</u> laws before kings.”" + GAP_PROMPT,
          words: [n("Lēgēs", "acc", "lēx"), GOES(n("rēgibus", "dat", "rēx"), "antepōnō"), T(P(v("antepōnēbant", "antepōnō", "they used to put before"), "."))],
          translation: "They <b>used to put</b> laws before kings.",
          options: forms(["antepōnēbant", "antepōnunt", "anteposuērunt", "antepōnent"]), answer: "antepōnēbant",
          whyNot: {
            "antepōnunt": "<i>Antepōnunt</i> is “they put”, now.",
            "anteposuērunt": "<i>Anteposuērunt</i> is “they put” once, in the past.",
            "antepōnent": "<i>Antepōnent</i> is “they will put”."
          },
          clues: [
            { say: "“Used to” is no plain past.", eliminates: "anteposuērunt" },
            { say: "It is not told of a later time.", eliminates: "antepōnent" }
          ],
          why: "The imperfect with <b>-ēba-</b>: “they used to put”. What? <i>Lēgēs</i>. Before what? <i>Rēgibus</i>." }
      ]
    },
    /* ============================ FILE 10 ============================ */
    {
      id: "c35-forms", n: 10, title: "One Dative, Every Tense", notebook: "c35-special-1",
      blurb: "Past, future, subjunctive: the dative never moves.",
      briefing: [
        { mood: "wave",
          say: "The verbs change, the dative stays: <i>tibi crēdō</i>, <i>tibi crēdam</i>, <i>tibi crēdidī</i>. So look at the verb alone for the tense." },
        { mood: "think",
          say: "Learn three third parts by heart: <i>crēdidī</i> from <i>crēdō</i>, <i>pepercī</i> from <i>parcō</i>, <i>nūpsī</i> from <i>nūbō</i>." },
        { mood: "search",
          say: "Others have a <b>u</b>: <i>pāruī</i>, <i>nocuī</i>, <i>placuī</i>, <i>studuī</i>. Two have an <b>s</b>: <i>persuāsī</i> and <i>subrīsī</i>." },
        { mood: "point", point: "notebook",
          say: "Take a verb of your Notebook chart and put it into another tense aloud. Leave the noun as it is!" },
        { mood: "search", show: "recap",
          say: "Two new verbs are no givers at all: <i>foveō</i>, “comfort, cherish”, has a plain object, and <i>sapiō</i>, “be wise”, has none." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "parcō, parcere, pepercī, parsūrum" },
          { k: "verb", text: "crēdō, crēdere, crēdidī, crēditum" },
          { k: "verb", text: "ignōscō, ignōscere, ignōvī, ignōtum" },
          { k: "acc", text: "foveō: comfort, cherish somebody" },
          { k: "verb", text: "sapiō: have good sense, be wise" }
        ]
      },
      questions: [
        { id: "c35-forms-1", type: "choice", shuffle: true, gap: true,
          prompt: "“Tomorrow <u>I will believe</u> you (pl.).”" + GAP_PROMPT,
          words: [x("Crās", "crās", "tomorrow"), GOES(pr("vōbīs", "dat", "tū", "you (pl.)"), "crēdō"), T(P(v("crēdam", "crēdō", "I will believe"), "."))],
          translation: "Tomorrow <b>I will believe</b> you (pl.).",
          options: forms(["crēdam", "crēdō", "crēdēbam", "crēdidī"]), answer: "crēdam",
          whyNot: {
            "crēdō": "<i>Crēdō</i> is “I believe”, now.",
            "crēdēbam": "<i>Crēdēbam</i> is “I was believing”.",
            "crēdidī": "<i>Crēdidī</i> is “I believed”."
          },
          clues: [
            { say: "Tomorrow is not today.", eliminates: "crēdō" },
            { say: "The third part is for the past.", eliminates: "crēdidī" }
          ],
          why: "Third conjugation: the future of “I” ends in <b>-am</b>. <i>Vōbīs</i> stays as it is." },
        { id: "c35-forms-2", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>We will have obeyed</u> the laws.”" + GAP_PROMPT,
          words: [GOES(n("Lēgibus", "dat", "lēx", { g: "laws" }), "pāreō"), T(P(v("pāruerimus", "pāreō", "we will have obeyed"), "."))],
          translation: "<b>We will have obeyed</b> the laws.",
          options: forms(["pāruerimus", "pāruimus", "pārēbimus", "pāruerāmus"]), answer: "pāruerimus",
          whyNot: {
            "pāruimus": "<i>Pāruimus</i> is “we obeyed”.",
            "pārēbimus": "<i>Pārēbimus</i> is “we will obey”, without “have”.",
            "pāruerāmus": "<i>Pāruerāmus</i> is “we had obeyed”."
          },
          clues: [
            { say: "“Had” belongs to the pluperfect.", eliminates: "pāruerāmus" },
            { say: "There is a “have” in it: take the perfect stem.", eliminates: "pārēbimus" }
          ],
          why: "The perfect stem <i>pāru-</i> and <b>-erimus</b>: the future perfect, “we will have obeyed”." },
        { id: "c35-forms-3", type: "choice", shuffle: true, gap: true,
          prompt: "“She came <u>to study</u> literature.”" + GAP_PROMPT,
          words: [v("Vēnit", "veniō", "she came"), UT(), GOES(n("litterīs", "dat", "littera", { g: "literature" }), "studeō"), T(P(sv("studēret", "studeō", "she might study"), "."))],
          translation: "She came <b>to study</b> literature.",
          options: forms(["studēret", "studeat", "studēre", "studēbat"]), answer: "studēret",
          whyNot: {
            "studeat": "<i>Studeat</i> follows a present: <i>venit ut studeat</i>.",
            "studēre": "<i>Studēre</i> is “to study”, but after <i>ut</i> stands no infinitive.",
            "studēbat": "<i>Studēbat</i> is indicative: “she was studying”."
          },
          clues: [
            { say: "“She came” is past.", eliminates: "studeat" },
            { say: "Look at <i>ut</i>. English has “to”, Latin another form.", eliminates: "studēre" }
          ],
          why: "Purpose after a past verb: <i>ut</i> and the imperfect subjunctive, <i>studēre-</i> and <b>-t</b>." },
        { id: "c35-forms-4", type: "choice", shuffle: true, gap: true,
          prompt: "“He asks why <u>I spared</u> them.”" + GAP_PROMPT,
          words: [v("Rogat", "rogō", "he asks"), CUR(), GOES(pr("eīs", "dat", "is", "them"), "parcō"), T(P(sv("pepercerim", "parcō", "I spared"), "."))],
          translation: "He asks why <b>I spared</b> them.",
          options: forms(["pepercerim", "pepercī", "parcam", "pepercissem"]), answer: "pepercerim",
          whyNot: {
            "pepercī": "<i>Pepercī</i> is indicative. An indirect question wants the subjunctive.",
            "parcam": "<i>Parcam</i>: “why I am sparing them”, at the same time.",
            "pepercissem": "<i>Pepercissem</i> follows a past verb: <i>rogāvit cūr pepercissem</i>."
          },
          clues: [
            { say: "“He asks” is present.", eliminates: "pepercissem" },
            { say: "The sparing came before the asking.", eliminates: "parcam" }
          ],
          why: "The perfect stem <i>peperc-</i> and <b>-erim</b>: the perfect subjunctive, after <i>rogat</i>." },
        { id: "c35-forms-5", type: "choice", shuffle: true, gap: true,
          prompt: "“I know that the king <u>will spare</u> us.”" + GAP_PROMPT,
          words: [v("Sciō", "sciō", "I know"), n("rēgem", "acc", "rēx"), GOES(pr("nōbīs", "dat", "ego", "us"), "parcō"), T(pc("parsūrum", "acc", "parcō", "about to spare", "rēgem")), P(ESSE(), ".")],
          translation: "I know that the king <b>will spare</b> us.",
          options: forms(["parsūrum", "parsūrus", "parsūrōs", "parcentem"]), answer: "parsūrum",
          whyNot: {
            "parsūrus": "<i>Parsūrus</i> is nominative. <i>Rēgem</i> is not.",
            "parsūrōs": "<i>Parsūrōs</i> is for more than one.",
            "parcentem": "<i>Parcentem</i> is “sparing”, now."
          },
          clues: [
            { say: "There is one king.", eliminates: "parsūrōs" },
            { say: "It is told of a later time.", eliminates: "parcentem" }
          ],
          why: "The future infinitive: <i>parsūrum esse</i>. The participle agrees with <i>rēgem</i>, and <i>nōbīs</i> stays a dative." },
        { id: "c35-forms-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The mother <u>comforts</u> her son.”" + GAP_PROMPT,
          words: [n("Māter", "nom", "māter"), n("fīlium", "acc", "fīlius", { g: "her son" }), T(P(v("fovet", "foveō", "comforts"), "."))],
          translation: "The mother <b>comforts</b> her son.",
          options: forms(["fovet", "movet", "subrīdet", "ignōscit"]), answer: "fovet",
          whyNot: {
            "movet": "<i>Movet</i> is “moves”: one letter makes the difference.",
            "subrīdet": "<i>Subrīdet</i> is “smiles upon”, and it wants <i>fīliō</i>.",
            "ignōscit": "<i>Ignōscit</i> is “forgives”, and it wants <i>fīliō</i>."
          },
          clues: [
            { say: "<i>Fīlium</i> is an object. A smile wants a dative.", eliminates: "subrīdet" },
            { say: "She does not push him around.", eliminates: "movet" }
          ],
          why: "<i>Foveō, fovēre, fōvī, fōtum</i>: “keep warm, comfort, cherish”. It has a plain object." },
        { id: "c35-forms-7", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Let us cherish</u> friendship!”" + GAP_PROMPT,
          words: [n("Amīcitiam", "acc", "amīcitia"), T(P(sv("foveāmus", "foveō", "let us cherish"), "!"))],
          translation: "<b>Let us cherish</b> friendship!",
          options: forms(["foveāmus", "fovēmus", "fovēbimus", "moveāmus"]), answer: "foveāmus",
          whyNot: {
            "fovēmus": "<i>Fovēmus</i> is “we cherish”: that is told, not wished.",
            "fovēbimus": "<i>Fovēbimus</i> is “we will cherish”.",
            "moveāmus": "<i>Moveāmus</i> is “let us move”."
          },
          clues: [
            { say: "It is a wish, no news.", eliminates: "fovēmus" },
            { say: "It begins with an <b>f</b>.", eliminates: "moveāmus" }
          ],
          why: "Second conjugation: the present subjunctive has <i>-eā-</i>. “Let us” is <b>-mus</b>." },
        { id: "c35-forms-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The queen <u>is wise</u>.”" + GAP_PROMPT,
          words: [n("Rēgīna", "nom", "rēgīna"), T(P(v("sapit", "sapiō", "is wise"), "."))],
          translation: "The queen <b>is wise</b>.",
          options: forms(["sapit", "sapiunt", "scit", "capit"]), answer: "sapit",
          whyNot: {
            "sapiunt": "<i>Sapiunt</i> is for more than one.",
            "scit": "<i>Scit</i> is “knows”. One can know much and not be wise.",
            "capit": "<i>Capit</i> is “takes”: one letter makes the difference."
          },
          clues: [
            { say: "There is one queen.", eliminates: "sapiunt" },
            { say: "Think of the adjective <i>sapiēns</i>.", eliminates: "capit" }
          ],
          why: "<i>Sapiō, sapere, sapīvī</i>: “have good sense, be wise”. <i>Sapiēns</i> is its present participle." },
        { id: "c35-forms-9", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [pr("Pauca", "acc", "paucī", "few things"), v("dīcit", "dīcō", "says"), pr("quī", "nom", "quī", "he who"), T(P(vq("sapit", "sapiō", "have good taste, have good sense, be wise"), "."))],
          translation: "He who <b>is wise</b> says few things.",
          options: meanings([["wis", "he is wise"], ["kno", "he knows"], ["com", "he comforts"], ["ple", "he pleases"]]), answer: "wis",
          whyNot: {
            "kno": "“He knows” is <i>scit</i>.",
            "com": "“He comforts” is <i>fovet</i>, and it has an object.",
            "ple": "“He pleases” is <i>placet</i>, and it has a dative."
          },
          clues: [
            { say: "There is no object beside it.", eliminates: "com" },
            { say: "“Knows” sounds nearly the same, but it is <i>scit</i>.", eliminates: "kno" }
          ],
          why: "<i>Homō sapiēns</i> is “a human being who is wise”. The verb is <i>sapit</i>." },
        { id: "c35-forms-10", type: "choice", shuffle: true, prompt: THIRD("ignōscō, ignōscere"),
          options: forms(["ignōvī", "cognōvī", "iussī", "nocuī"]), answer: "ignōvī",
          whyNot: {
            "cognōvī": "<i>Cognōvī</i> comes from <i>cognōscō</i>, “learn, recognize”.",
            "iussī": "<i>Iussī</i> comes from <i>iubeō</i>, “order”.",
            "nocuī": "<i>Nocuī</i> comes from <i>noceō</i>, “do harm to”."
          },
          clues: [
            { say: "The verb means “forgive”, not “learn”.", eliminates: "cognōvī" },
            { say: "It has no <b>c</b> any more.", eliminates: "nocuī" }
          ],
          why: "<i>Ignōscō, ignōscere, ignōvī, ignōtum</i>: “I forgave you (sg.)” is <i>tibi ignōvī</i>." },
        { id: "c35-forms-11", type: "choice", shuffle: true, gap: true,
          prompt: "“I saw the boy <u>obeying</u> his father.”" + GAP_PROMPT,
          words: [n("Puerum", "acc", "puer"), GOES(n("patrī", "dat", "pater", { g: "his father" }), "pāreō"), T(pc("pārentem", "acc", "pāreō", "obeying", "Puerum")), P(v("vīdī", "videō", "I saw"), ".")],
          translation: "I saw the boy <b>obeying</b> his father.",
          options: forms(["pārentem", "pārēns", "pārentī", "pārent"]), answer: "pārentem",
          whyNot: {
            "pārēns": "<i>Pārēns</i> is nominative. The boy is an object here.",
            "pārentī": "<i>Pārentī</i> is a dative, but it is not the father who obeys.",
            "pārent": "<i>Pārent</i> is “they obey”."
          },
          clues: [
            { say: "The one who obeys is the boy, not the father.", eliminates: "pārentī" },
            { say: "“Obeying” is no verb with a person.", eliminates: "pārent" }
          ],
          why: "The present participle agrees with <i>puerum</i>. It still has its own dative: <i>patrī pārentem</i>." },
        { id: "c35-forms-12", type: "choice", shuffle: true, gap: true,
          prompt: "“Do not <u>be slaves</u> to anger!”" + GAP_PROMPT,
          words: [NOLI("Nōlīte"), GOES(n("īrae", "dat", "īra"), "serviō"), T(P(inf("servīre", "serviō", "to be a slave"), "!"))],
          translation: "Do not <b>be slaves</b> to anger!",
          options: forms(["servīre", "servīte", "servāre", "serviunt"]), answer: "servīre",
          whyNot: {
            "servīte": "<i>Servīte</i> is an order: “be slaves!” After <i>nōlīte</i> stands an infinitive.",
            "servāre": "<i>Servāre</i> is “to save”, and it wants <i>īram</i>.",
            "serviunt": "<i>Serviunt</i> is “they are slaves”."
          },
          clues: [
            { say: "The order sits in <i>nōlīte</i> already.", eliminates: "servīte" },
            { say: "<i>Īrae</i> is a dative. “Save” wants an object.", eliminates: "servāre" }
          ],
          why: "<i>Nōlīte</i> and an infinitive: “do not …!” The dative <i>īrae</i> belongs to <i>servīre</i>." },
        { id: "c35-forms-13", type: "choice", shuffle: true, gap: true,
          prompt: "“Since he <u>believed</u> us, he stayed.”" + GAP_PROMPT,
          words: [CUMS(), GOES(pr("nōbīs", "dat", "ego", "us"), "crēdō"), T(P(sv("crēderet", "crēdō", "he believed"), ",")), P(v("mānsit", "(re)maneō", "he stayed"), ".")],
          translation: "Since he <b>believed</b> us, he stayed.",
          options: forms(["crēderet", "crēdit", "crēdat", "crēdidit"]), answer: "crēderet",
          whyNot: {
            "crēdit": "<i>Crēdit</i> is indicative and present.",
            "crēdat": "<i>Crēdat</i> follows a present verb. <i>Mānsit</i> is past.",
            "crēdidit": "<i>Crēdidit</i> is indicative. After “since” Latin wants the subjunctive."
          },
          clues: [
            { say: "“He stayed” is past.", eliminates: "crēdat" },
            { say: "<i>Cum</i> with a reason: no indicative.", eliminates: "crēdidit" }
          ],
          why: "<i>Cum</i> “since” and the imperfect subjunctive: <i>crēdere-</i> and <b>-t</b>. “Us” is <i>nōbīs</i>." },
        { id: "c35-forms-14", type: "choice", shuffle: true, gap: true,
          prompt: "“Let the citizens <u>obey</u> the laws!”" + GAP_PROMPT,
          words: [n("Cīvēs", "nom", "cīvis"), GOES(n("lēgibus", "dat", "lēx"), "pāreō"), T(P(sv("pāreant", "pāreō", "let them obey"), "!"))],
          translation: "Let the citizens <b>obey</b> the laws!",
          options: forms(["pāreant", "pārent", "parant", "pārērent"]), answer: "pāreant",
          whyNot: {
            "pārent": "<i>Pārent</i> is “they obey”: that is told, not asked.",
            "parant": "<i>Parant</i> is “they prepare”, from <i>parō</i>.",
            "pārērent": "<i>Pārērent</i> is imperfect. A wish for now takes the present."
          },
          clues: [
            { say: "It is a wish, no news.", eliminates: "pārent" },
            { say: "To prepare is another verb.", eliminates: "parant" }
          ],
          why: "The jussive: <i>pāreant</i>, present subjunctive with <i>-ea-</i>. The laws stay in the dative." }
      ]
    },
    /* ============================ FILE 11 ============================ */
    {
      id: "c35-why", n: 11, title: "Why Is It a Dative?", notebook: "c35-compounds",
      blurb: "Five reasons for one case. Which one is it this time?",
      briefing: [
        { mood: "wave",
          say: "The dative has five jobs by now. To name the right one, ask which word of the sentence wants it." },
        { mood: "think",
          say: "Three are new: an adjective wants it, like <i>cārus</i>; a special verb, like <i>crēdō</i>; a compound, like <i>antepōnō</i>." },
        { mood: "search",
          say: "Two are old: the receiver, <i>puerō librum dat</i>, and the doer beside <b>-ndus</b> and a form of <i>sum</i>." },
        { mood: "point", point: "notebook",
          say: "Your Notebook has a chart for each of the new ones: adjectives, special verbs, compounds." },
        { mood: "search", show: "recap",
          say: "Look for an adjective first, then at the verb. An object in the accusative beside <i>dō</i> or <i>nārrō</i>? Then it is the receiver." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "dat", text: "mātrī cāra: an adjective wants it" },
          { k: "dat", text: "mātrī pāret: a special verb wants it" },
          { k: "dat", text: "mātrī subrīdet: a compound wants it" },
          { k: "dat", text: "mātrī librum dat: the receiver" },
          { k: "dat", text: "mātrī legendus est: the doer" }
        ]
      },
      questions: [
        { id: "c35-why-1", type: "sentence", shuffle: true, prompt: DATW_PROMPT,
          words: [n("Ager", "nom", "ager"), T(n("agricolae", "dat", "agricola", { g: "farmer" })), pr("ūtilis", "nom", "ūtilis", "useful"), P(v("est", "sum", "is"), ".")],
          translation: "The field is useful to the <b>farmer</b>.",
          options: whys(["wadj", "wspc", "wrec", "wdoe"]), answer: "wadj",
          whyNot: {
            "wspc": "The verb is only <i>est</i>. It has no dative of its own here.",
            "wrec": "Nothing is given in this sentence.",
            "wdoe": "There is no form in <b>-ndus</b>."
          },
          clues: [
            { say: "The verb is a plain <i>est</i>.", eliminates: "wspc" },
            { say: "Nobody hands over a thing.", eliminates: "wrec" }
          ],
          why: "<i>Ūtilis</i>, “useful”, makes you ask “to whom?” The dative <i>agricolae</i> answers." },
        { id: "c35-why-2", type: "sentence", shuffle: true, prompt: DATW_PROMPT,
          words: [S(n("Carmen", "nom", "carmen")), T(n("discipulīs", "dat", "discipulus", { g: "students" })), pc("discendum", "nom", "discō", "to be learned", "Carmen"), P(v("est", "sum", "is"), ".")],
          translation: "The poem must be learned by the <b>students</b>.",
          options: whys(["wdoe", "wadj", "wspc", "wcmp"]), answer: "wdoe",
          whyNot: {
            "wadj": "<i>Discendum</i> comes from a verb, <i>discō</i>, “learn”.",
            "wspc": "<i>Discō</i> is none of the eleven.",
            "wcmp": "<i>Discō</i> has no prefix."
          },
          clues: [
            { say: "Look at the ending <b>-ndum</b> beside <i>est</i>.", eliminates: "wadj" },
            { say: "No <i>ante-</i>, <i>prae-</i> or <i>sub-</i> in sight.", eliminates: "wcmp" }
          ],
          why: "<b>-ndum</b> and <i>est</i>: “must be learned”. By whom? The doer stands in the dative, without <b>ā</b>." },
        { id: "c35-why-3", type: "sentence", shuffle: true, prompt: DATW_PROMPT,
          words: [n("Poēta", "nom", "poēta"), T(n("rēgī", "dat", "rēx", { g: "king" })), n("carmen", "acc", "carmen", { g: "a poem" }), P(v("dedit", "dō", "gave"), ".")],
          translation: "The poet gave the <b>king</b> a poem.",
          options: whys(["wrec", "wadj", "wspc", "wcmp"]), answer: "wrec",
          whyNot: {
            "wadj": "There is no adjective in the sentence.",
            "wspc": "<i>Dō</i> is none of the eleven: it has an object, <i>carmen</i>.",
            "wcmp": "<i>Dedit</i> has no prefix."
          },
          clues: [
            { say: "Two nouns and a name for a job: no adjective.", eliminates: "wadj" },
            { say: "What did he give? There is an object.", eliminates: "wspc" }
          ],
          why: "The poem goes from the poet to the king: <i>rēgī</i> is the receiver." },
        { id: "c35-why-4", type: "sentence", shuffle: true, prompt: DATW_PROMPT,
          words: [n("Discipula", "nom", "discipulus"), T(n("litterīs", "dat", "littera", { g: "literature" })), P(v("studet", "studeō", "studies"), ".")],
          translation: "The student studies <b>literature</b>.",
          options: whys(["wspc", "wadj", "wrec", "wcmp"]), answer: "wspc",
          whyNot: {
            "wadj": "There is no adjective in the sentence.",
            "wrec": "Literature gets nothing here.",
            "wcmp": "<i>Studeō</i> has no prefix."
          },
          clues: [
            { say: "A person, a thing and a verb: that is all.", eliminates: "wadj" },
            { say: "The verb is a simple one.", eliminates: "wcmp" }
          ],
          why: "<i>Studeō</i>, “direct one’s zeal to”, is one of the eleven special verbs." },
        { id: "c35-why-5", type: "sentence", shuffle: true, prompt: DATW_PROMPT,
          words: [n("Amīcitia", "nom", "amīcitia"), T(n("glōriae", "dat", "glōria", { g: "glory" })), P(v("praestat", "praestō", "excels"), ".")],
          translation: "Friendship excels <b>glory</b>.",
          options: whys(["wcmp", "wspc", "wadj", "wdoe"]), answer: "wcmp",
          whyNot: {
            "wspc": "<i>Praestō</i> is none of the eleven. Look at its first syllable.",
            "wadj": "There is no adjective in the sentence.",
            "wdoe": "There is no form in <b>-ndus</b>."
          },
          clues: [
            { say: "Nothing here says that something must be done.", eliminates: "wdoe" },
            { say: "Take the verb apart: <i>stō</i> alone has no dative.", eliminates: "wspc" }
          ],
          why: "<i>Prae</i> and <i>stō</i>: the prefix brings the dative <i>glōriae</i>." },
        { id: "c35-why-6", type: "sentence", shuffle: true, prompt: DATW_PROMPT,
          words: [n("Remissiō", "nom", "remissiō", { g: "relaxation" }), T(pr("omnibus", "dat", "omnis", "everybody")), pr("iūcunda", "nom", "iūcundus", "pleasant"), P(v("est", "sum", "is"), ".")],
          translation: "Relaxation is pleasant to <b>everybody</b>.",
          options: whys(["wadj", "wdoe", "wspc", "wrec"]), answer: "wadj",
          whyNot: {
            "wdoe": "<i>Iūcunda</i> only looks like a form in <b>-nda</b>. No verb hides in it.",
            "wspc": "The verb is only <i>est</i>.",
            "wrec": "Nothing is given in this sentence."
          },
          clues: [
            { say: "Everybody rests, but that is not what it says.", eliminates: "wdoe" },
            { say: "The verb is a plain <i>est</i>.", eliminates: "wspc" }
          ],
          why: "Pleasant to whom? <i>Iūcundus</i> wants the dative <i>omnibus</i>." },
        { id: "c35-why-7", type: "sentence", shuffle: true, prompt: DATW_PROMPT,
          words: [S(n("Mora", "nom", "mora")), T(pr("omnibus", "dat", "omnis", "everybody")), pc("vītanda", "nom", "vītō", "to be avoided", "Mora"), P(v("est", "sum", "is"), ".")],
          translation: "Delay must be avoided by <b>everybody</b>.",
          options: whys(["wdoe", "wadj", "wrec", "wspc"]), answer: "wdoe",
          whyNot: {
            "wadj": "<i>Vītanda</i> comes from a verb, <i>vītō</i>, “avoid”.",
            "wrec": "Nobody gets a thing here. Everybody has to act!",
            "wspc": "<i>Vītō</i> is none of the eleven."
          },
          clues: [
            { say: "Who has to do the avoiding?", eliminates: "wrec" },
            { say: "<i>Iūcunda</i> is an adjective. Is <i>vītanda</i>?", eliminates: "wadj" }
          ],
          why: "<b>-nda</b> and <i>est</i>: “must be avoided”. The doer is the dative <i>omnibus</i>." },
        { id: "c35-why-8", type: "sentence", shuffle: true, prompt: DATW_PROMPT,
          words: [n("Nēmō", "nom", "nēmō", { g: "nobody" }), T(n("rūmōribus", "dat", "rūmor", { g: "rumors" })), P(v("crēdit", "crēdō", "believes"), ".")],
          translation: "Nobody believes <b>rumors</b>.",
          options: whys(["wspc", "wcmp", "wrec", "wadj"]), answer: "wspc",
          whyNot: {
            "wcmp": "<i>Crēdō</i> has no prefix.",
            "wrec": "In a way they get trust, but there is no object here.",
            "wadj": "There is no adjective in the sentence."
          },
          clues: [
            { say: "The verb is a simple one.", eliminates: "wcmp" },
            { say: "“Nobody” is no adjective, and there is no other word.", eliminates: "wadj" }
          ],
          why: "<i>Crēdō</i>, “give trust to”, is one of the eleven special verbs." },
        { id: "c35-why-9", type: "sentence", shuffle: true, prompt: DATW_PROMPT,
          words: [n("Nauta", "nom", "nauta"), T(n("puellīs", "dat", "puella", { g: "girls" })), n("fābulās", "acc", "fābula", { g: "stories" }), P(v("nārrat", "nārrō", "tells"), ".")],
          translation: "The sailor tells the <b>girls</b> stories.",
          options: whys(["wrec", "wspc", "wdoe", "wcmp"]), answer: "wrec",
          whyNot: {
            "wspc": "<i>Nārrō</i> is none of the eleven: it has an object, <i>fābulās</i>.",
            "wdoe": "The sailor does the telling.",
            "wcmp": "<i>Nārrō</i> has no prefix."
          },
          clues: [
            { say: "The girls only listen.", eliminates: "wdoe" },
            { say: "What does he tell? There is an object.", eliminates: "wspc" }
          ],
          why: "A story is given like a book: the sailor tells it to the girls. They are the receivers." },
        { id: "c35-why-10", type: "sentence", shuffle: true, prompt: DATW_PROMPT,
          words: [n("Glōriam", "acc", "glōria", { g: "glory" }), T(n("ōtiō", "dat", "ōtium", { g: "leisure" })), P(v("antepōnit", "antepōnō", "he puts before"), ".")],
          translation: "He puts glory before <b>leisure</b>.",
          options: whys(["wcmp", "wrec", "wspc", "wadj"]), answer: "wcmp",
          whyNot: {
            "wrec": "There is an object, but leisure gets nothing.",
            "wspc": "<i>Antepōnō</i> is none of the eleven. Look at its beginning.",
            "wadj": "There is no adjective in the sentence."
          },
          clues: [
            { say: "Does leisure get the glory? No, it comes second.", eliminates: "wrec" },
            { say: "Take the verb apart: <i>pōnō</i> alone has no dative.", eliminates: "wspc" }
          ],
          why: "<i>Ante</i> asks “before what?” The answer is the dative <i>ōtiō</i>." },
        { id: "c35-why-11", type: "choice", shuffle: true, prompt: "In which sentence is <i>nōbīs</i> the doer?",
          options: forms(["Urbs nōbīs servanda est", "Urbs nōbīs cāra est", "Urbem nōbīs ostendit", "Urbs nōbīs placet"]), answer: "Urbs nōbīs servanda est",
          whyNot: {
            "Urbs nōbīs cāra est": "“The city is dear to us”: an adjective wants it.",
            "Urbem nōbīs ostendit": "“He shows us the city”: we are the receivers.",
            "Urbs nōbīs placet": "“The city pleases us”: a special verb wants it."
          },
          clues: [
            { say: "The doer needs a word that says “must”.", eliminates: "Urbs nōbīs cāra est" },
            { say: "“Pleases” is one of the eleven.", eliminates: "Urbs nōbīs placet" }
          ],
          why: "<i>Urbs nōbīs servanda est</i>: “the city must be saved by us”. We are the ones who act." },
        { id: "c35-why-12", type: "choice", shuffle: true, prompt: "Where does a special verb want <i>nōbīs</i>?",
          options: forms(["Rēx nōbīs pepercit", "Rēx nōbīs amīcus est", "Rēx nōbīs pācem dedit", "Rēx nōbīs subrīsit"]), answer: "Rēx nōbīs pepercit",
          whyNot: {
            "Rēx nōbīs amīcus est": "“The king is friendly to us”: an adjective wants it.",
            "Rēx nōbīs pācem dedit": "“The king gave us peace”: we are the receivers.",
            "Rēx nōbīs subrīsit": "“The king smiled upon us”: a compound wants it."
          },
          clues: [
            { say: "The verb must be a simple one, without a prefix.", eliminates: "Rēx nōbīs subrīsit" },
            { say: "It has no object.", eliminates: "Rēx nōbīs pācem dedit" }
          ],
          why: "<i>Parcō</i>, “be lenient to”, is one of the eleven: “the king spared us”." },
        { id: "c35-why-13", type: "choice", shuffle: true, gap: true,
          prompt: "“The stories <u>must be read</u> by the girls.”" + GAP_PROMPT,
          words: [S(n("Fābulae", "nom", "fābula", { g: "stories" })), n("puellīs", "dat", "puella", { g: "girls" }), T(pc("legendae", "nom", "legō", "to be read", "Fābulae")), P(v("sunt", "sum", "are"), ".")],
          translation: "The stories <b>must be read</b> by the girls.",
          options: forms(["legendae", "lēctae", "lēctūrae", "ūtilēs"]), answer: "legendae",
          whyNot: {
            "lēctae": "<i>Lēctae sunt</i> is “were read”, and it would want <i>ā puellīs</i>.",
            "lēctūrae": "<i>Lēctūrae</i> is “about to read”. Stories do not read!",
            "ūtilēs": "<i>Puellīs ūtilēs sunt</i> is “are useful to the girls”."
          },
          clues: [
            { say: "It says “must”, not “were”.", eliminates: "lēctae" },
            { say: "It is a form of <i>legō</i>.", eliminates: "ūtilēs" }
          ],
          why: "<b>-ndae</b> with <i>sunt</i> is “must be …”, and the doers are a dative: <i>puellīs</i>." },
        { id: "c35-why-14", type: "choice", shuffle: true, prompt: "In which sentence is <i>amīcīs</i> no dative?",
          options: forms(["Cum amīcīs venit", "Amīcīs crēdit", "Amīcīs cārus est", "Amīcīs librōs dat"]), answer: "Cum amīcīs venit",
          whyNot: {
            "Amīcīs crēdit": "“He believes his friends”: a special verb wants a dative.",
            "Amīcīs cārus est": "“He is dear to his friends”: an adjective wants a dative.",
            "Amīcīs librōs dat": "“He gives his friends books”: they are the receivers."
          },
          clues: [
            { say: "“Dear to whom?” That asks for a dative.", eliminates: "Amīcīs cārus est" },
            { say: "“Gives trust to whom?” So does this.", eliminates: "Amīcīs crēdit" }
          ],
          why: "<i>Cum</i>, “with”, takes the ablative. The two cases look the same in the plural: ask what wants the word." }
      ]
    },
    /* ============================ FILE 12 ============================ */
    {
      id: "c35-words", n: 12, title: "Summer, Door, Heart, Prize", notebook: "c35-adjectives",
      blurb: "The other words of the chapter: four nouns, one adjective.",
      briefing: [
        { mood: "wave",
          say: "Four new nouns: <i>aestās</i>, summer, <i>iānua</i>, door, <i>pectus</i>, breast or heart, <i>praemium</i>, reward or prize." },
        { mood: "think",
          say: "<i>Iānua</i> is easy to keep: January is the door of the year, and a janitor was once the man who kept the door." },
        { mood: "search",
          say: "<i>Pectus, pectoris</i> is neuter like <i>corpus, corporis</i>. So its accusative looks like its nominative: <i>pectus</i>." },
        { mood: "point", point: "notebook",
          say: "And <i>īrātus</i>, “angry”, belongs beside the adjectives of your Notebook: <i>mihi īrātus</i> is “angry at me”." },
        { mood: "search", show: "recap",
          say: "Do not mix up <i>aestās</i>, summer, <i>aetās</i>, age, and <i>tempestās</i>, storm!" }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "aestās, aestātis, f.: summer" },
          { k: "nom", text: "iānua, iānuae, f.: door" },
          { k: "nom", text: "pectus, pectoris, n.: breast, heart" },
          { k: "nom", text: "praemium, praemiī, n.: reward, prize" },
          { k: "nom", text: "īrātus, īrāta, īrātum: angry" },
          { k: "verb", text: "foveō: comfort, nurture, cherish" }
        ]
      },
      questions: [
        { id: "c35-words-1", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Summer</u> pleases the boys.”" + WORD_PROMPT,
          words: [T(n("Aestās", "nom", "aestās")), GOES(n("puerīs", "dat", "puer"), "placeō"), P(v("placet", "placeō", "pleases"), ".")],
          translation: "<b>Summer</b> pleases the boys.",
          options: forms(["Aestās", "Aetās", "Tempestās", "Nox"]), answer: "Aestās",
          whyNot: {
            "Aetās": "<i>Aetās</i> is “age, period of life”.",
            "Tempestās": "<i>Tempestās</i> is “storm”.",
            "Nox": "<i>Nox</i> is “night”."
          },
          clues: [
            { say: "It is warm, and the days are long.", eliminates: "Nox" },
            { say: "The sky is blue: no storm in sight.", eliminates: "Tempestās" }
          ],
          why: "<i>Aestās</i>, “summer”, has an <b>s</b> in its first syllable. <i>Aetās</i>, “age”, has none." },
        { id: "c35-words-2", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>In summer</u> the nights are short.”" + GAP_PROMPT,
          words: [T(n("Aestāte", "abl", "aestās", { g: "in summer" })), n("noctēs", "nom", "nox"), pr("brevēs", "nom", "brevis", "short"), P(v("sunt", "sum", "are"), ".")],
          translation: "<b>In summer</b> the nights are short.",
          options: forms(["Aestāte", "Aestātem", "Aestātis", "Aestās"]), answer: "Aestāte",
          whyNot: {
            "Aestātem": "<i>Aestātem</i> is an object, and the sentence has none.",
            "Aestātis": "<i>Aestātis</i> is “of summer”.",
            "Aestās": "<i>Aestās</i> would be the subject, but the nights are."
          },
          clues: [
            { say: "The subject is <i>noctēs</i>.", eliminates: "Aestās" },
            { say: "“When?” is the question, not “whose?”", eliminates: "Aestātis" }
          ],
          why: "When? The ablative of time, without <i>in</i>: <i>aestāte</i>, “in summer”, like <i>nocte</i>, “at night”." },
        { id: "c35-words-3", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>The door</u> is open to all.”" + WORD_PROMPT,
          words: [T(n("Iānua", "nom", "iānua")), pr("omnibus", "dat", "omnis", "all"), P(v("patet", "pateō", "is open"), ".")],
          translation: "<b>The door</b> is open to all.",
          options: forms(["Iānua", "Via", "Urbs", "Nāvis"]), answer: "Iānua",
          whyNot: {
            "Via": "<i>Via</i> is “way, road, street”.",
            "Urbs": "<i>Urbs</i> is “city”.",
            "Nāvis": "<i>Nāvis</i> is “ship”."
          },
          clues: [
            { say: "You can knock at it.", eliminates: "Via" },
            { say: "Every house has one.", eliminates: "Nāvis" }
          ],
          why: "<i>Iānua, iānuae</i>, feminine: “door”. The god Janus watched over doors, and January has its name from him." },
        { id: "c35-words-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy is standing before <u>the door</u>.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), x("ante", "ante", "before"), T(AFTER(n("iānuam", "acc", "iānua"), "ante")), P(v("stat", "stō", "is standing"), ".")],
          translation: "The boy is standing before <b>the door</b>.",
          options: forms(["iānuam", "iānuae", "iānuīs", "iānuārum"]), answer: "iānuam",
          whyNot: {
            "iānuae": "<i>Iānuae</i> could be a dative. But <i>ante</i> is a word of its own here.",
            "iānuīs": "<i>Iānuīs</i> is plural, dative or ablative.",
            "iānuārum": "<i>Iānuārum</i> is “of the doors”."
          },
          clues: [
            { say: "There is one door.", eliminates: "iānuīs" },
            { say: "No compound here: a preposition with its own case.", eliminates: "iānuae" }
          ],
          why: "The preposition <i>ante</i> takes the accusative: <i>ante iānuam</i>. Only a verb like <i>antepōnō</i> wants a dative." },
        { id: "c35-words-5", type: "sentence", shuffle: true, prompt: "What does the highlighted word mean here?",
          words: [x("In", "in", "in"), T(AFTER(n("pectore", "abl", "pectus"), "in")), A(pr("tuō", "abl", "tuus", "your (sg.)"), "pectore"), n("spēs", "nom", "spēs"), P(v("est", "sum", "is"), ".")],
          translation: "There is hope in your (sg.) <b>heart</b>.",
          options: meanings([["hea", "heart"], ["hed", "head"], ["han", "hand"], ["bod", "body"]]), answer: "hea",
          whyNot: {
            "hed": "“Head” is <i>caput</i>.",
            "han": "“Hand” is <i>manus</i>.",
            "bod": "“Body” is <i>corpus</i>, which only sounds like it."
          },
          clues: [
            { say: "Hope lives neither in the hand nor in the foot.", eliminates: "han" },
            { say: "It is only a part of the whole.", eliminates: "bod" }
          ],
          why: "<i>Pectus</i> is the breast, and for the Romans the place where feelings live. So “heart” fits here." },
        { id: "c35-words-6", type: "choice", shuffle: true, gap: true,
          prompt: "“Hope moves <u>the heart</u>.”" + GAP_PROMPT,
          words: [n("Spēs", "nom", "spēs"), T(n("pectus", "acc", "pectus", { g: "the heart" })), P(v("movet", "moveō", "moves"), ".")],
          translation: "Hope moves <b>the heart</b>.",
          options: forms(["pectus", "pectoris", "pectorī", "pectora"]), answer: "pectus",
          whyNot: {
            "pectoris": "<i>Pectoris</i> is “of the heart”.",
            "pectorī": "<i>Pectorī</i> is a dative. <i>Moveō</i> is none of the eleven.",
            "pectora": "<i>Pectora</i> is “hearts”, more than one."
          },
          clues: [
            { say: "One heart is meant.", eliminates: "pectora" },
            { say: "What does hope move? That is a plain object.", eliminates: "pectorī" }
          ],
          why: "<i>Pectus</i> is neuter: nominative and accusative are the same. <i>Movet</i> takes a plain object." },
        { id: "c35-words-7", type: "sentence", shuffle: true, prompt: "What does the highlighted word mean here?",
          words: [n("Glōria", "nom", "glōria"), T(n("praemium", "nom", "praemium")), n("virtūtis", "gen", "virtūs"), P(v("est", "sum", "is"), ".")],
          translation: "Glory is the <b>reward</b> of virtue.",
          options: meanings([["rew", "reward"], ["pen", "penalty"], ["beg", "beginning"], ["way", "way"]]), answer: "rew",
          whyNot: {
            "pen": "“Penalty” is <i>poena</i>. That is what bad deeds get.",
            "beg": "“Beginning” is <i>initium</i>.",
            "way": "“Way” is <i>via</i>."
          },
          clues: [
            { say: "Virtue gets something good.", eliminates: "pen" },
            { say: "It comes at the end, not at the start.", eliminates: "beg" }
          ],
          why: "<i>Praemium, praemiī</i>, neuter: “reward, prize”. English has “premium” from it." },
        { id: "c35-words-8", type: "choice", shuffle: true, gap: true,
          prompt: "“He is eager <u>for rewards</u>.”" + GAP_PROMPT,
          words: [T(GOES(n("Praemiīs", "dat", "praemium", { g: "for rewards" }), "studeō")), P(v("studet", "studeō", "he is eager"), ".")],
          translation: "He is eager <b>for rewards</b>.",
          options: forms(["Praemiīs", "Praemia", "Praemiōrum", "Praemiō"]), answer: "Praemiīs",
          whyNot: {
            "Praemia": "<i>Praemia</i> would do for <i>petit</i>, “seeks”. <i>Studet</i> wants a dative.",
            "Praemiōrum": "<i>Praemiōrum</i> is “of rewards”.",
            "Praemiō": "<i>Praemiō</i> is a dative, but of one reward."
          },
          clues: [
            { say: "He wants more than one.", eliminates: "Praemiō" },
            { say: "He directs his zeal to them: no object.", eliminates: "Praemia" }
          ],
          why: "<i>Studeō</i> wants a dative, and the dative plural of <i>praemium</i> is <i>praemiīs</i>." },
        { id: "c35-words-9", type: "choice", shuffle: true, gap: true,
          prompt: "“Why are you (sg.) <u>angry</u> at me?”" + WORD_PROMPT,
          words: [CUR("Cūr"), GOES(pr("mihi", "dat", "ego", "at me"), "īrātus"), T(pr("īrātus", "nom", "īrātus", "angry")), P(v("es", "sum", "you (sg.) are"), "?")],
          translation: "Why are you (sg.) <b>angry</b> at me?",
          options: forms(["īrātus", "amīcus", "cārus", "similis"]), answer: "īrātus",
          whyNot: {
            "amīcus": "<i>Amīcus</i> is “friendly”: the very opposite.",
            "cārus": "<i>Cārus</i> is “dear”.",
            "similis": "<i>Similis</i> is “like, similar”."
          },
          clues: [
            { say: "Something went wrong between friends.", eliminates: "amīcus" },
            { say: "The noun <i>īra</i> is hidden in it.", eliminates: "similis" }
          ],
          why: "<i>Īra</i> is “anger”, <i>īrātus</i> is “angry”. The person you are angry at stands in the dative." },
        { id: "c35-words-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The mother is angry <u>at her sons</u>.”" + GAP_PROMPT,
          words: [n("Māter", "nom", "māter"), T(GOES(n("fīliīs", "dat", "fīlius", { g: "at her sons" }), "īrātus")), pr("īrāta", "nom", "īrātus", "angry"), P(v("est", "sum", "is"), ".")],
          translation: "The mother is angry <b>at her sons</b>.",
          options: forms(["fīliīs", "fīliōs", "fīliōrum", "fīlius"]), answer: "fīliīs",
          whyNot: {
            "fīliōs": "<i>Fīliōs</i> is an object, and <i>est</i> has none.",
            "fīliōrum": "<i>Fīliōrum</i> is “of her sons”.",
            "fīlius": "<i>Fīlius</i> would be the subject, but the mother is."
          },
          clues: [
            { say: "She is the subject.", eliminates: "fīlius" },
            { say: "<i>Est</i> never has an object.", eliminates: "fīliōs" }
          ],
          why: "<i>Īrātus</i> wants a dative like <i>amīcus</i> and <i>cārus</i>. English says “at”, Latin <i>fīliīs</i>." },
        { id: "c35-words-11", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Spēs", "nom", "spēs"), n("animōs", "acc", "animus", { g: "minds" }), T(P(vq("fovet", "foveō", "comfort, nurture, cherish"), "."))],
          translation: "Hope <b>comforts</b> our minds.",
          options: meanings([["com", "it comforts"], ["mov", "it moves"], ["fea", "it fears"], ["tea", "it teaches"]]), answer: "com",
          whyNot: {
            "mov": "“It moves” is <i>movet</i>, with an <b>m</b>.",
            "fea": "“It fears” is <i>timet</i>.",
            "tea": "“It teaches” is <i>docet</i>."
          },
          clues: [
            { say: "Hope is not afraid.", eliminates: "fea" },
            { say: "Look at its first letter.", eliminates: "mov" }
          ],
          why: "<i>Foveō</i> is “keep warm”, and so “comfort, nurture, cherish”. It takes a plain object." },
        { id: "c35-words-12", type: "choice", shuffle: true, prompt: "Which of these nouns is neuter?",
          options: forms(["pectus", "metus", "virtūs", "aestās"]), answer: "pectus",
          whyNot: {
            "metus": "<i>Metus, metūs</i> is masculine, fourth declension.",
            "virtūs": "<i>Virtūs, virtūtis</i> is feminine.",
            "aestās": "<i>Aestās, aestātis</i> is feminine."
          },
          clues: [
            { say: "Nouns in <b>-tās</b> are feminine.", eliminates: "aestās" },
            { say: "Think of <i>corpus</i> and <i>tempus</i>: a short <b>u</b>.", eliminates: "virtūs" }
          ],
          why: "<i>Pectus, pectoris</i>, third declension, neuter. Its plural is <i>pectora</i>." },
        { id: "c35-words-13", type: "choice", shuffle: true, prompt: "Which verb means “serve”?",
          options: forms(["serviō", "servō", "sciō", "sapiō"]), answer: "serviō",
          whyNot: {
            "servō": "<i>Servō</i> is “save, keep”, and it takes an object.",
            "sciō": "<i>Sciō</i> is “know”.",
            "sapiō": "<i>Sapiō</i> is “be wise”."
          },
          clues: [
            { say: "It has more letters than the verb for “save”.", eliminates: "servō" },
            { say: "It is hard work, and no wisdom is needed.", eliminates: "sapiō" }
          ],
          why: "<i>Serviō, servīre</i>, fourth conjugation, with a dative. <i>Servō, servāre</i>, first, with an object." },
        { id: "c35-words-14", type: "choice", shuffle: true, prompt: HALF("in pectore īrātō"),
          options: meanings([["inh", "in an angry heart"], ["int", "into an angry heart"], ["ofh", "of an angry heart"], ["wit", "without an angry heart"]]), answer: "inh",
          whyNot: {
            "int": "“Into” takes the accusative: <i>in pectus īrātum</i>.",
            "ofh": "“Of an angry heart” is <i>pectoris īrātī</i>.",
            "wit": "“Without” is <i>sine</i>."
          },
          clues: [
            { say: "The little word is <i>in</i>.", eliminates: "wit" },
            { say: "Where? Not where to.", eliminates: "int" }
          ],
          why: "<i>In</i> with the ablative is “in”: <i>pectore</i> and <i>īrātō</i> agree, each with its own ending." }
      ]
    },
    /* ============================ FILE 13 ============================ */
    {
      id: "c35-final", n: 13, title: "Final Files: Chapter 35", notebook: "c35-special-1",
      blurb: "Adjectives, special verbs, compounds: all mixed.",
      briefing: [
        { mood: "wave",
          say: "The last files of the chapter: the adjectives, the eleven verbs, the compounds and their false friends, all mixed." },
        { mood: "think",
          say: "Look at the verb first. Is it one of the eleven? Then its person is a dative: <i>cōnsulī crēdidit</i>." },
        { mood: "search",
          say: "Then the false friends: <i>iuvō</i>, <i>iubeō</i>, <i>audiō</i>, <i>mīror</i> and <i>foveō</i> have an accusative." },
        { mood: "point", point: "notebook",
          say: "If you are stuck, open your Notebook: the eleven verbs stand on two charts, each with its dative." },
        { mood: "search", show: "recap",
          say: "Say each one word for word before you make plain English of it. That is the whole secret." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "dat", text: "nōbīs cāra: dear to us" },
          { k: "dat", text: "cōnsulī crēdidit: believed the consul" },
          { k: "dat", text: "pecūniae antepōnit: puts before money" },
          { k: "acc", text: "nōs manēre iubet: orders us to stay" },
          { k: "acc", text: "stēllās mīrātur: marvels at the stars" }
        ]
      },
      questions: [
        { id: "c35-final-1", type: "choice", shuffle: true, gap: true,
          prompt: "“This land is dear <u>to us</u>.”" + GAP_PROMPT,
          words: [A(pr("Haec", "nom", "hic", "this"), "terra"), n("terra", "nom", "terra"), T(GOES(pr("nōbīs", "dat", "ego", "to us"), "cārus")), pr("cāra", "nom", "cārus", "dear"), P(v("est", "sum", "is"), ".")],
          translation: "This land is dear <b>to us</b>.",
          options: forms(["nōbīs", "nōs", "vōbīs", "nostra"]), answer: "nōbīs",
          whyNot: {
            "nōs": "<i>Nōs</i> is “we” or “us” as an object, and <i>est</i> has none.",
            "vōbīs": "<i>Vōbīs</i> is “to you (pl.)”.",
            "nostra": "<i>Nostra</i> is “our”: then nobody finds it dear."
          },
          clues: [
            { say: "The speakers mean themselves.", eliminates: "vōbīs" },
            { say: "Dear to whom? No object answers that.", eliminates: "nōs" }
          ],
          why: "<i>Cārus</i> wants a dative, and the dative of <i>nōs</i> is <i>nōbīs</i>." },
        { id: "c35-final-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The people believed <u>the consul</u>.”" + GAP_PROMPT,
          words: [n("Populus", "nom", "populus"), T(GOES(n("cōnsulī", "dat", "cōnsul"), "crēdō")), P(v("crēdidit", "crēdō", "believed"), ".")],
          translation: "The people believed <b>the consul</b>.",
          options: forms(["cōnsulī", "cōnsulem", "cōnsule", "cōnsulis"]), answer: "cōnsulī",
          whyNot: {
            "cōnsulem": "<i>Cōnsulem</i> would do for <i>audīvit</i>, “heard”. <i>Crēdidit</i> wants a dative.",
            "cōnsule": "<i>Cōnsule</i> is ablative: “with the consul” is <i>cum cōnsule</i>.",
            "cōnsulis": "<i>Cōnsulis</i> is “of the consul”."
          },
          clues: [
            { say: "“Of the consul” is no answer here.", eliminates: "cōnsulis" },
            { say: "They gave him their trust: no object.", eliminates: "cōnsulem" }
          ],
          why: "<i>Crēdō</i>: “give trust to”. The people is one word in Latin and singular: <i>populus crēdidit</i>." },
        { id: "c35-final-3", type: "choice", shuffle: true, prompt: LATIN("Spare the city, king!"),
          options: forms(["Parce urbī, rēx", "Parce urbem, rēx", "Parcite urbī, rēgēs", "Parcit urbī rēx"]), answer: "Parce urbī, rēx",
          whyNot: {
            "Parce urbem, rēx": "<i>Urbem</i> is an object. <i>Parcō</i> takes none.",
            "Parcite urbī, rēgēs": "That speaks to kings, more than one.",
            "Parcit urbī rēx": "“The king spares the city”: that is told, not asked."
          },
          clues: [
            { say: "One king is asked.", eliminates: "Parcite urbī, rēgēs" },
            { say: "It is an order, no news.", eliminates: "Parcit urbī rēx" }
          ],
          why: "<i>Parce</i> is the order to one person, and the city is a dative: “be lenient to the city!”" },
        { id: "c35-final-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The girls <u>obeyed</u> their mother.”" + GAP_PROMPT,
          words: [n("Puellae", "nom", "puella"), GOES(n("mātrī", "dat", "māter", { g: "their mother" }), "pāreō"), T(P(v("pāruērunt", "pāreō", "obeyed"), "."))],
          translation: "The girls <b>obeyed</b> their mother.",
          options: forms(["pāruērunt", "parāvērunt", "pepercērunt", "pārent"]), answer: "pāruērunt",
          whyNot: {
            "parāvērunt": "<i>Parāvērunt</i> is “prepared”, from <i>parō</i>.",
            "pepercērunt": "<i>Pepercērunt</i> is “spared”, from <i>parcō</i>.",
            "pārent": "<i>Pārent</i> is “obey”, now."
          },
          clues: [
            { say: "It is told of the past.", eliminates: "pārent" },
            { say: "Prepare, spare, obey: three verbs that look alike.", eliminates: "parāvērunt" }
          ],
          why: "<i>Pāreō, pārēre, pāruī</i>: “obey”, with the dative <i>mātrī</i>." },
        { id: "c35-final-5", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [CUR("Cūr"), T(pr("eum", "acc", "is", "him")), NON(), P(v("iuvātis", "iuvō", "you (pl.) help"), "?")],
          translation: "Why do you (pl.) not help <b>him</b>?",
          options: cases(["acc", "dat", "gen", "abl"]), answer: "acc",
          whyNot: {
            "dat": "The dative is <i>eī</i>. “Give help to him” is only English.",
            "gen": "The genitive is <i>eius</i>.",
            "abl": "The ablative is <i>eō</i>."
          },
          clues: [
            { say: "“His” would be another form.", eliminates: "gen" },
            { say: "Read the ending <b>-m</b>.", eliminates: "dat" }
          ],
          why: "<i>Iuvō</i> is none of the eleven. It takes a plain object, and that is <i>eum</i>." },
        { id: "c35-final-6", type: "choice", shuffle: true, prompt: SAYS("nāvibus nocuit"),
          options: meanings([["hsp", "it harmed the ships"], ["shp", "the ships harmed it"], ["ih", "it harms the ships"], ["im", "it moved the ships"]]), answer: "hsp",
          whyNot: {
            "shp": "The ships stand in the dative: the harm is done to them.",
            "ih": "“It harms” is <i>nocet</i>.",
            "im": "“It moved the ships” is <i>nāvēs mōvit</i>."
          },
          clues: [
            { say: "The third part has a <b>u</b>: it is over.", eliminates: "ih" },
            { say: "The verb ends in <b>-it</b>: one thing did it.", eliminates: "shp" }
          ],
          why: "Think of a storm: “it did harm to the ships”. <i>Nāvibus</i> is a dative." },
        { id: "c35-final-7", type: "sentence", shuffle: true, prompt: DATW_PROMPT,
          words: [n("Lībertātem", "acc", "lībertās"), T(n("pecūniae", "dat", "pecūnia", { g: "money" })), P(v("antepōnimus", "antepōnō", "we put before"), ".")],
          translation: "We put freedom before <b>money</b>.",
          options: whys(["wcmp", "wspc", "wrec", "wadj"]), answer: "wcmp",
          whyNot: {
            "wspc": "<i>Antepōnō</i> is none of the eleven. Look at its beginning.",
            "wrec": "There is an object, but money gets nothing.",
            "wadj": "There is no adjective in the sentence."
          },
          clues: [
            { say: "Two nouns and a verb: that is all.", eliminates: "wadj" },
            { say: "Does money get our freedom? Certainly not!", eliminates: "wrec" }
          ],
          why: "<i>Ante</i> on the verb asks “before what?” The dative <i>pecūniae</i> answers." },
        { id: "c35-final-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The maiden will marry <u>a soldier</u>.”" + GAP_PROMPT,
          words: [n("Virgō", "nom", "virgō"), T(GOES(n("mīlitī", "dat", "mīles", { g: "a soldier" }), "nūbō")), P(v("nūbet", "nūbō", "will marry"), ".")],
          translation: "The maiden will marry <b>a soldier</b>.",
          options: forms(["mīlitī", "mīlitem", "mīlite", "mīlitēs"]), answer: "mīlitī",
          whyNot: {
            "mīlitem": "<i>Mīlitem</i> would do for <i>amat</i>, “loves”. <i>Nūbet</i> wants a dative.",
            "mīlite": "<i>Mīlite</i> is ablative: “with a soldier” is <i>cum mīlite</i>.",
            "mīlitēs": "<i>Mīlitēs</i> is “soldiers”. One is enough!"
          },
          clues: [
            { say: "She marries one man.", eliminates: "mīlitēs" },
            { say: "She puts on the veil for him: no object.", eliminates: "mīlitem" }
          ],
          why: "<i>Nūbō</i>: “put on the veil for”. For whom? <i>Mīlitī</i>, dative." },
        { id: "c35-final-9", type: "choice", shuffle: true, prompt: LITERAL("nōbīs ignōvit"),
          options: meanings([["hu", "He / she granted pardon to us"], ["uh", "We granted pardon to him / her"], ["bu", "He / she was pardoned by us"], ["go", "He / she gave orders to us"]]), answer: "hu",
          whyNot: {
            "uh": "That is <i>eī ignōvimus</i>.",
            "bu": "“By us” is <i>ā nōbīs</i>, and the verb is active.",
            "go": "“Gave orders to us” is <i>nōbīs imperāvit</i>."
          },
          clues: [
            { say: "The ending <b>-it</b> is not “we”.", eliminates: "uh" },
            { say: "The verb is active: this person did it.", eliminates: "bu" }
          ],
          why: "“He / she granted pardon to us”. In plain English: “forgave us”." },
        { id: "c35-final-10", type: "choice", shuffle: true, gap: true,
          prompt: "“She <u>orders</u> us to stay.”" + GAP_PROMPT,
          words: [pr("Nōs", "acc", "ego", "us"), inf("manēre", "(re)maneō", "to stay"), T(P(v("iubet", "iubeō", "she orders"), "."))],
          translation: "She <b>orders</b> us to stay.",
          options: forms(["iubet", "imperat", "persuādet", "pāret"]), answer: "iubet",
          whyNot: {
            "imperat": "<i>Imperat</i> wants <i>nōbīs</i>.",
            "persuādet": "<i>Persuādet</i> is “persuades”, and it wants <i>nōbīs</i>.",
            "pāret": "<i>Pāret</i> is “obeys”, and it wants <i>nōbīs</i>."
          },
          clues: [
            { say: "She gives the order; she does not follow one.", eliminates: "pāret" },
            { say: "<i>Nōs</i> is no dative.", eliminates: "imperat" }
          ],
          why: "<i>Iubeō</i> with an accusative and an infinitive: <i>nōs manēre iubet</i>. The other three want a dative." },
        { id: "c35-final-11", type: "choice", shuffle: true, gap: true,
          prompt: "“I ask who <u>obeyed</u> you (sg.).”" + GAP_PROMPT,
          words: [v("Rogō", "rogō", "I ask"), pr("quis", "nom", "quis", "who"), GOES(pr("tibi", "dat", "tū", "you (sg.)"), "pāreō"), T(P(sv("pāruerit", "pāreō", "obeyed"), "."))],
          translation: "I ask who <b>obeyed</b> you (sg.).",
          options: forms(["pāruerit", "pāruit", "pāreat", "pāruisset"]), answer: "pāruerit",
          whyNot: {
            "pāruit": "<i>Pāruit</i> is indicative. An indirect question wants the subjunctive.",
            "pāreat": "<i>Pāreat</i>: “who is obeying”, at the same time.",
            "pāruisset": "<i>Pāruisset</i> follows a past verb: <i>rogāvī quis pāruisset</i>."
          },
          clues: [
            { say: "“I ask” is present.", eliminates: "pāruisset" },
            { say: "Somebody did it before.", eliminates: "pāreat" }
          ],
          why: "The perfect stem <i>pāru-</i> and <b>-erit</b>: the perfect subjunctive. The dative <i>tibi</i> stays." },
        { id: "c35-final-12", type: "choice", shuffle: true, prompt: LATIN("Nobody harmed them."),
          options: forms(["Nēmō eīs nocuit", "Nēmō eōs nocuit", "Nēminī nocuērunt", "Nēmō eīs nocet"]), answer: "Nēmō eīs nocuit",
          whyNot: {
            "Nēmō eōs nocuit": "<i>Eōs</i> is an object. <i>Noceō</i> takes none.",
            "Nēminī nocuērunt": "That is “they harmed nobody”.",
            "Nēmō eīs nocet": "That is “nobody harms them”, now."
          },
          clues: [
            { say: "It is told of the past.", eliminates: "Nēmō eīs nocet" },
            { say: "The subject is “nobody”.", eliminates: "Nēminī nocuērunt" }
          ],
          why: "<i>Nēmō</i> is the subject, <i>eīs</i> the dative, <i>nocuit</i> the perfect of <i>noceō</i>." },
        { id: "c35-final-13", type: "choice", shuffle: true, gap: true,
          prompt: "“The boys <u>were admiring</u> the stars.”" + GAP_PROMPT,
          words: [n("Puerī", "nom", "puer"), n("stēllās", "acc", "stēlla"), T(P(dv("mīrābantur", "mīror", "were admiring"), "."))],
          translation: "The boys <b>were admiring</b> the stars.",
          options: forms(["mīrābantur", "mīrantur", "mīrābuntur", "mīrābātur"]), answer: "mīrābantur",
          whyNot: {
            "mīrantur": "<i>Mīrantur</i> is “admire”, now.",
            "mīrābuntur": "<i>Mīrābuntur</i> is “will admire”.",
            "mīrābātur": "<i>Mīrābātur</i> is for one boy."
          },
          clues: [
            { say: "How many boys are there?", eliminates: "mīrābātur" },
            { say: "It is not told of a later time.", eliminates: "mīrābuntur" }
          ],
          why: "A deponent in the imperfect: <i>mīrā-</i>, <i>-bā-</i>, <b>-ntur</b>. Its object is <i>stēllās</i>." },
        { id: "c35-final-14", type: "choice", shuffle: true, gap: true,
          prompt: "“He who spares <u>others</u> is wise.”" + GAP_PROMPT,
          words: [pr("Quī", "nom", "quī", "he who"), T(GOES(pr("aliīs", "dat", "alius", "others"), "parcō")), P(v("parcit", "parcō", "spares"), ","), P(v("sapit", "sapiō", "is wise"), ".")],
          translation: "He who spares <b>others</b> is wise.",
          options: forms(["aliīs", "aliōs", "aliōrum", "alius"]), answer: "aliīs",
          whyNot: {
            "aliōs": "<i>Aliōs</i> is an object. <i>Parcit</i> takes none.",
            "aliōrum": "<i>Aliōrum</i> is “of others”.",
            "alius": "<i>Alius</i> is “another”, a subject."
          },
          clues: [
            { say: "The subject is <i>quī</i>.", eliminates: "alius" },
            { say: "He is lenient. To whom?", eliminates: "aliōs" }
          ],
          why: "“He who is lenient to others is wise”: <i>aliīs</i>, dative plural. A good rule for the end!" }
      ]
    }
  ];

  /* ------------------------------------------------------------------ export */
  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["35"] = {
    chapter: 35,
    grade: 9,
    title: "The dative: dear to, trust to, put before",
    bookTitle: "Dative with Adjectives, Special Verbs, and Compounds",
    jobs: {},
    method: [
      { title: "The verb", text: "Crēdō, noceō, pāreō and eight more say something to someone: trust to, do harm to. Learn the eleven." },
      { title: "To whom?", text: "The person stands in the dative, not in the accusative: tibi crēdō, “I believe you”." },
      { title: "The English", text: "Say it word for word first, “I do harm to you”. Then say it as we do: “I harm you”." }
    ],
    wordList: {
      intro: "Every Latin word of chapter 35, and every older word that the sentences and questions of these case files use, with its full dictionary entry.",
      groups: [
        { title: "Chapter 35: nouns", items: [
          { la: "aestās, aestātis", note: "f.", en: "summer" },
          { la: "iānua, iānuae", note: "f.", en: "door" },
          { la: "pectus, pectoris", note: "n.", en: "breast, heart" },
          { la: "praemium, praemiī", note: "n.", en: "reward, prize" }
        ] },
        { title: "Chapter 35: describing words (adjectives)", items: [
          { la: "īrātus, īrāta, īrātum", en: "angry" }
        ] },
        { title: "Chapter 35: verbs (principal parts)", items: [
          { la: "antepōnō, antepōnere, anteposuī, antepositum", en: "to put before, to prefer" },
          { la: "foveō, fovēre, fōvī, fōtum", en: "to comfort, to nurture, to cherish" },
          { la: "ignōscō, ignōscere, ignōvī, ignōtum (+ dat.)", en: "to grant pardon to, to forgive" },
          { la: "imperō, imperāre, imperāvī, imperātum (+ dat.)", en: "to give orders, to command" },
          { la: "mīror, mīrārī, mīrātus sum", en: "to marvel at, to admire, to wonder" },
          { la: "noceō, nocēre, nocuī, nocitum (+ dat.)", en: "to do harm to, to harm, to injure" },
          { la: "nūbō, nūbere, nūpsī, nūptum", en: "to cover, to veil; to (+ dat.) (of a bride) be married to, to marry" },
          { la: "parcō, parcere, pepercī, parsūrum (+ dat.)", en: "to be lenient to, to spare" },
          { la: "pāreō, pārēre, pāruī (+ dat.)", en: "to be obedient to, to obey" },
          { la: "persuādeō, persuādēre, persuāsī, persuāsum (+ dat.)", en: "to succeed in urging, to persuade, to convince" },
          { la: "placeō, placēre, placuī, placitum (+ dat.)", en: "to be pleasing to, to please" },
          { la: "sapiō, sapere, sapīvī", en: "to have good taste; to have good sense, to be wise" },
          { la: "serviō, servīre, servīvī, servītum (+ dat.)", en: "to be a slave to, to serve" },
          { la: "studeō, studēre, studuī (+ dat.)", en: "to direct one’s zeal to, to be eager for, to study" },
          { la: "subrīdeō, subrīdēre, subrīsī, subrīsum", en: "to smile (down) upon" }
        ] },
        { title: "Older nouns (first declension)", items: [
          { la: "agricola, agricolae", note: "m.", en: "farmer" },
          { la: "amīcitia, amīcitiae", note: "f.", en: "friendship" },
          { la: "culpa, culpae", note: "f.", en: "blame, fault" },
          { la: "custōdia, custōdiae", note: "f.", en: "protection, custody; (pl.) guards" },
          { la: "dīvitiae, dīvitiārum", note: "f. (pl.)", en: "riches, wealth (always plural)" },
          { la: "fābula, fābulae", note: "f.", en: "story, tale; play" },
          { la: "fēmina, fēminae", note: "f.", en: "woman" },
          { la: "fīlia, fīliae", note: "f.", en: "daughter" },
          { la: "fortūna, fortūnae", note: "f.", en: "fortune, luck" },
          { la: "glōria, glōriae", note: "f.", en: "fame, glory" },
          { la: "īra, īrae", note: "f.", en: "anger" },
          { la: "littera, litterae", note: "f.", en: "a letter of the alphabet" },
          { la: "litterae, litterārum", note: "f. (pl.)", en: "a letter (one that is written and sent); literature" },
          { la: "mora, morae", note: "f.", en: "delay" },
          { la: "nauta, nautae", note: "m.", en: "sailor" },
          { la: "patria, patriae", note: "f.", en: "fatherland, native land, (one’s) country" },
          { la: "pecūnia, pecūniae", note: "f.", en: "money" },
          { la: "poena, poenae", note: "f.", en: "penalty" },
          { la: "poēta, poētae", note: "m.", en: "poet" },
          { la: "puella, puellae", note: "f.", en: "girl" },
          { la: "rēgīna, rēgīnae", note: "f.", en: "queen" },
          { la: "scientia, scientiae", note: "f.", en: "knowledge" },
          { la: "stēlla, stēllae", note: "f.", en: "star, planet" },
          { la: "terra, terrae", note: "f.", en: "earth, ground, land, country" },
          { la: "via, viae", note: "f.", en: "way, road, street" },
          { la: "vīta, vītae", note: "f.", en: "life; mode of life" }
        ] },
        { title: "Older nouns (second declension)", items: [
          { la: "ager, agrī", note: "m.", en: "field, farm" },
          { la: "amīcus, amīcī (m.), and amīca, amīcae (f.)", en: "friend" },
          { la: "animus, animī", note: "m.", en: "soul, spirit, mind" },
          { la: "bellum, bellī", note: "n.", en: "war" },
          { la: "cōnsilium, cōnsiliī", note: "n.", en: "plan, purpose, counsel, advice, judgment, wisdom" },
          { la: "discipulus, discipulī (m.); discipula, discipulae (f.)", en: "learner, pupil, student" },
          { la: "fīlius, fīliī", note: "m.", en: "son" },
          { la: "initium, initiī", note: "n.", en: "beginning, commencement" },
          { la: "liber, librī", note: "m.", en: "book (not <i>līber</i>, “free”)" },
          { la: "magister, magistrī (m.); magistra, magistrae (f.)", en: "teacher" },
          { la: "ōtium, ōtiī", note: "n.", en: "leisure, peace" },
          { la: "populus, populī", note: "m.", en: "the people, a people, a nation" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" },
          { la: "servus, servī", note: "m.", en: "slave (m.)" },
          { la: "verbum, verbī", note: "n.", en: "word" },
          { la: "vir, virī", note: "m.", en: "man, hero" }
        ] },
        { title: "Older nouns (third declension)", items: [
          { la: "aetās, aetātis", note: "f.", en: "period of life, life, age, an age, time" },
          { la: "amor, amōris", note: "m.", en: "love" },
          { la: "caput, capitis", note: "n.", en: "head, leader; beginning; life; heading; chapter" },
          { la: "carmen, carminis", note: "n.", en: "song, poem" },
          { la: "cīvis, cīvis", note: "m./f.", en: "citizen" },
          { la: "cōnsul, cōnsulis", note: "m.", en: "consul" },
          { la: "corpus, corporis", note: "n.", en: "body" },
          { la: "dux, ducis", note: "m.", en: "leader, guide; commander, general" },
          { la: "frāter, frātris", note: "m.", en: "brother" },
          { la: "homō, hominis", note: "m.", en: "human being, man" },
          { la: "iūdex, iūdicis", note: "m.", en: "judge, juror" },
          { la: "lēx, lēgis", note: "f.", en: "law, statute" },
          { la: "lībertās, lībertātis", note: "f.", en: "liberty" },
          { la: "māter, mātris", note: "f.", en: "mother" },
          { la: "mīles, mīlitis", note: "m.", en: "soldier" },
          { la: "nāvis, nāvis", note: "f.", en: "ship, boat" },
          { la: "nēmō, nūllīus, nēminī, nēminem, nūllō, (or) nūllā", note: "m./f.", en: "no one, nobody (“of no one” and “from no one” are borrowed from <i>nūllus</i>)" },
          { la: "nox, noctis", note: "f.", en: "night" },
          { la: "ōrātor, ōrātōris", note: "m.", en: "orator, speaker" },
          { la: "pater, patris", note: "m.", en: "father" },
          { la: "pāx, pācis", note: "f.", en: "peace" },
          { la: "remissiō, remissiōnis", note: "f.", en: "letting go, release; relaxation" },
          { la: "rēx, rēgis", note: "m.", en: "king" },
          { la: "rūmor, rūmōris", note: "m.", en: "rumor, gossip" },
          { la: "soror, sorōris", note: "f.", en: "sister" },
          { la: "tempestās, tempestātis", note: "f.", en: "period of time, season; weather, storm" },
          { la: "tempus, temporis", note: "n.", en: "time; occasion, opportunity" },
          { la: "urbs, urbis", note: "f.", en: "city" },
          { la: "vēritās, vēritātis", note: "f.", en: "truth" },
          { la: "virgō, virginis", note: "f.", en: "maiden, virgin" },
          { la: "virtūs, virtūtis", note: "f.", en: "manliness, courage; excellence, character, worth, virtue" }
        ] },
        { title: "Older nouns (fourth declension)", items: [
          { la: "manus, manūs", note: "f.", en: "hand; handwriting; band" },
          { la: "metus, metūs", note: "m.", en: "fear, dread, anxiety" },
          { la: "senātus, senātūs", note: "m.", en: "senate" }
        ] },
        { title: "Older nouns (fifth declension)", items: [
          { la: "rēs, reī", note: "f.", en: "thing, matter, property, business, affair" },
          { la: "rēs pūblica, reī pūblicae", note: "f.", en: "state, commonwealth, republic" },
          { la: "spēs, speī", note: "f.", en: "hope" }
        ] },
        { title: "Older nouns (not declined)", items: [
          { la: "nihil", note: "n.", en: "nothing" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "alius, alia, aliud", en: "other, another" },
          { la: "brevis, breve", en: "short, small, brief" },
          { la: "cārus, cāra, cārum", en: "dear (with a dative: <i>cārus mihi</i>, dear to me)" },
          { la: "dissimilis, dissimile", en: "unlike, different" },
          { la: "dulcis, dulce", en: "sweet; pleasant, agreeable" },
          { la: "fidēlis, fidēle", en: "faithful, loyal" },
          { la: "iūcundus, iūcunda, iūcundum", en: "pleasant, delightful, agreeable, pleasing" },
          { la: "longus, longa, longum", en: "long" },
          { la: "meus, mea, meum", en: "my" },
          { la: "noster, nostra, nostrum", en: "our, ours" },
          { la: "omnis, omne", en: "every, all" },
          { la: "pār, (gen.) paris", en: "(+ dat.) equal, like" },
          { la: "paucī, paucae, pauca", en: "(usually pl.) few, a few" },
          { la: "plēnus, plēna, plēnum", en: "full, abundant, generous" },
          { la: "sapiēns, (gen.) sapientis", en: "(as adj.) wise, judicious; (as noun) a wise man/woman, philosopher" },
          { la: "senex, senis", note: "m.", en: "old, aged; old man" },
          { la: "similis, simile (+ gen. or dat.)", en: "similar (to), like, resembling" },
          { la: "suāvis, suāve", en: "sweet" },
          { la: "suus, sua, suum", en: "his own, her own, its own, their own" },
          { la: "tuus, tua, tuum", en: "your (one person’s)" },
          { la: "ūtilis, ūtile", en: "useful, advantageous" },
          { la: "vester, vestra, vestrum", en: "your, yours (more than one person’s)" }
        ] },
        { title: "Older pronouns", items: [
          { la: "ego, meī", en: "I (<i>mē</i>, me; more than one: <i>nōs</i>, we)" },
          { la: "hic, haec, hoc", en: "this; the latter; he, she, it, they" },
          { la: "ille, illa, illud", en: "that; the former; the famous; he, she, it, they (“of that”: <i>illīus</i>; “to that”: <i>illī</i>)" },
          { la: "is, ea, id", en: "this, that; he, she, it (“his, her, its”: <i>eius</i>; “their”: <i>eōrum</i>, <i>eārum</i>)" },
          { la: "quī, quae, quod", en: "who, which, what, that" },
          { la: "quis, quid", en: "(after sī, nisi, nē, num) anyone, anything; someone, something" },
          { la: "suī", en: "himself, herself, itself, themselves (<i>sibi</i>, to himself; <i>sē</i>; <i>sēcum</i>, with himself)" },
          { la: "tū, tuī", en: "you (more than one: <i>vōs</i>)" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "(re)maneō, (re)manēre, (re)mānsī, (re)mānsum", en: "to remain, to stay, to abide, to continue" },
          { la: "agō, agere, ēgī, āctum", en: "to drive, to lead, to do, to act; to pass, to spend (life or time)" },
          { la: "amō, amāre, amāvī, amātum", en: "to love, to like" },
          { la: "audiō, audīre, audīvī, audītum", en: "to hear, to listen to" },
          { la: "cadō, cadere, cecidī, cāsūrum", en: "to fall" },
          { la: "capiō, capere, cēpī, captum", en: "to take, to capture, to seize, to get" },
          { la: "crēdō, crēdere, crēdidī, crēditum", en: "to believe, to trust (+acc. or dat.)" },
          { la: "dēbeō, dēbēre, dēbuī, dēbitum", en: "to owe; ought, must, should" },
          { la: "dīcō, dīcere, dīxī, dictum", en: "to say, to tell, to speak; to name, to call" },
          { la: "discō, discere, didicī", en: "to learn (only three principal parts)" },
          { la: "dō, dare, dedī, datum", en: "to give, to offer" },
          { la: "doceō, docēre, docuī, doctum", en: "to teach" },
          { la: "iubeō, iubēre, iussī, iussum", en: "to bid, to order, to command" },
          { la: "iuvō, iuvāre, iūvī, iūtum", en: "to help, to aid; to please" },
          { la: "labōrō, labōrāre, labōrāvī, labōrātum", en: "to labor, to work; to be in distress" },
          { la: "laudō, laudāre, laudāvī, laudātum", en: "to praise" },
          { la: "legō, legere, lēgī, lēctum", en: "to pick out, to choose, to read" },
          { la: "misceō, miscēre, miscuī, mixtum", en: "to mix, to stir up, to disturb" },
          { la: "mittō, mittere, mīsī, missum", en: "to send, to let go" },
          { la: "moneō, monēre, monuī, monitum", en: "to remind, to advise, to warn" },
          { la: "moveō, movēre, mōvī, mōtum", en: "to move, to arouse, to affect" },
          { la: "nārrō, nārrāre, nārrāvī, nārrātum", en: "to tell, to report, to narrate" },
          { la: "nōlō, nōlle, nōluī", en: "not to wish, to be unwilling" },
          { la: "offerō, offerre, obtulī, oblātum", en: "to offer" },
          { la: "ostendō, ostendere, ostendī, ostentum", en: "to exhibit, to show, to display" },
          { la: "parō, parāre, parāvī, parātum", en: "to prepare, to provide; to get, to obtain" },
          { la: "pateō, patēre, patuī", en: "to be open, to lie open; to be accessible, to be evident" },
          { la: "pellō, pellere, pepulī, pulsum", en: "to strike, to push; to drive out, to banish" },
          { la: "petō, petere, petīvī, petītum", en: "to seek, to aim at, to beg, to beseech, to ask" },
          { la: "pōnō, pōnere, posuī, positum", en: "to put, to place, to set" },
          { la: "possum, posse, potuī", en: "to be able, can, could, to have power" },
          { la: "praebeō, praebēre, praebuī, praebitum", en: "to offer, to provide" },
          { la: "praestō, praestāre, praestitī, praestitum", en: "to excel; to exhibit, to show, to offer, to supply, to furnish" },
          { la: "premō, premere, pressī, pressum", en: "to press; to press hard, to pursue" },
          { la: "prōmittō, prōmittere, prōmīsī, prōmissum", en: "to send forth; to promise" },
          { la: "rīdeō, rīdēre, rīsī, rīsum", en: "to laugh, to laugh at" },
          { la: "rogō, rogāre, rogāvī, rogātum", en: "to ask" },
          { la: "sciō, scīre, scīvī, scītum", en: "to know" },
          { la: "scrībō, scrībere, scrīpsī, scrīptum", en: "to write, to compose" },
          { la: "servō, servāre, servāvī, servātum", en: "to preserve, to save, to keep, to guard" },
          { la: "stō, stāre, stetī, statum", en: "to stand, to stand still; to stand firm (first conjugation, but the third part is <i>stetī</i>)" },
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist" },
          { la: "superō, superāre, superāvī, superātum", en: "to be above, to have the upper hand, to surpass; to overcome, to conquer" },
          { la: "timeō, timēre, timuī", en: "to fear, to be afraid (of)" },
          { la: "veniō, venīre, vēnī, ventum", en: "to come, to arrive" },
          { la: "videō, vidēre, vīdī, vīsum", en: "to see; to observe, to understand" },
          { la: "vītō, vītāre, vītāvī, vītātum", en: "to avoid, to shun" }
        ] },
        { title: "Older little words", items: [
          { la: "ā / ab (+abl.)", en: "from, away from; by (<i>ab</i> before a vowel or h)" },
          { la: "ante (+acc.)", en: "before, in front of (a preposition: it takes the accusative)" },
          { la: "ante (adv.)", en: "before, previously" },
          { la: "cognōscō, cognōscere, cognōvī, cognitum; nōscō, nōscere, nōvī, nōtum", en: "to become acquainted with, to learn, to recognize; in the perfect tenses, to know" },
          { la: "crās", en: "tomorrow" },
          { la: "cum", en: "(conj.+ subj.) when, since, although; (conj.+ indic.) when" },
          { la: "cūr", en: "why" },
          { la: "et", en: "and; even" },
          { la: "ex (or) ē", note: "preposition (takes the ablative)", en: "out of, from, from within; by reason of, on account of" },
          { la: "in", note: "preposition (+ abl.)", en: "in, on" },
          { la: "in", note: "preposition (+ acc.)", en: "into, toward; against" },
          { la: "nōn", en: "not" },
          { la: "prae (prep.+ abl.)", en: "in front of, before" },
          { la: "quam", en: "(conj. after comparatives) than; (adv. before superlatives) as… as possible" },
          { la: "sē cōnferre", en: "(idiom) go to; take/betake oneself" },
          { la: "sine", note: "preposition (takes the ablative)", en: "without" },
          { la: "sub (+abl., with verbs of rest)", en: "under, up under, close to (the foot of): staying there" },
          { la: "sub (+acc., with verbs of motion)", en: "under, up under, close to (the foot of): moving there" },
          { la: "ut (+ subj.)", en: "in order that, so that, that, in order to, so as to, to" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
