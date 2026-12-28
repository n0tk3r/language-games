/*
 * Case Detective: chapter 36 of Wheelock's Latin (7th edition), the ninth chapter of 9th grade (Latin III).  (2.39)
 * Jussive noun clauses ("he commands them to come") and the irregular verb fīō.
 *
 * Thirteen case files, fourteen questions each:
 *     c36-tell       1  an order inside a sentence: imperat ut veniant, "commands them to come"
 *     c36-not        2  nē: "tells them not to"; nōn beside the main verb is another thing
 *     c36-whom       3  the person: dative (imperō, persuādeō, dīcō), accusative (rogō, ōrō, moneō, hortor), ab (petō, quaerō)
 *     c36-past       4  the tense: ut veniant after imperat, ut venīrent after imperāvit
 *     c36-ways       5  iubeō and cōgō with an infinitive beside imperō with ut
 *     c36-says       6  dīcit: that (a fact), why (a question), to (an order)
 *     c36-which      7  which ut? an order, a purpose, a result, "as"
 *     c36-fio        8  fīō, fīs, fit: become, happen, be made; the passive of faciō
 *     c36-fiet       9  fīō in the imperfect, the future and the subjunctive
 *     c36-factus    10  factus sum, fierī, factus esse, beside the active faciō
 *     c36-acts      11  new verbs: carpō, contundō, recreō, serēnō, oblectō, cūrō, exigō, contemnō
 *     c36-words     12  the other new words
 *     c36-final     13  everything together
 *
 * The clause, by the book. An order is told to someone else in a clause with ut (that he should ..., to ...) or nē (not to ...)
 * and a subjunctive: imperō vōbīs ut hoc faciātis. It is the object of its main verb, and so a noun clause; it is called
 * jussive because it holds an order. Verbs that open one here: imperō, persuādeō, dīcō (the person in the dative), moneō,
 * hortor, rogō, ōrō (accusative), petō, quaerō (ab with the ablative), cūrō. After a present or a future main verb stands
 * the present subjunctive, after a past one the imperfect. iubeō nearly always has the accusative and an infinitive; so
 * have volō and cōgō here. fīō is the present system passive of faciō ("be made, be done, become, happen"), with the
 * endings of audiō (fit has a short i, so have fierī and fierem); its perfect system is factus sum.
 *
 * Never here: ut with volō, nōlō, mālō or iubeō; a clause of fearing (chapter 40); fit ut and accidit ut; the passive
 * infinitive after iubeō but fierī; eō and its compounds (37); mīlitiae, domī, Rōmam (37). One sentence has one ut. The
 * main verb before a clause never reads as a present and a perfect at once (venit is written with its tense decided by the
 * English). ērudiō stands in the shared word list of the other two games for this chapter, not in the book's list.
 *
 * The cards: the forms of one verb (Latin); what the clause is (USE: jnc, purp, res, fact; SAY3: ist, iq, jnc, purp); the case of
 * the person who is asked (cases); a whole Latin sentence. Tags: "goes with imperō" (a dative), "after ab", "subjunctive",
 * "infinitive" and those of the older chapters. ut has the gloss "to, that ... should" in such a clause, nē "not to, ...".
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* lemma (the headword of the vocabulary file) -> a short meaning; it never gives the job away. The older words
     say what the units of chapters 9 to 27 say. */
  var LEX = {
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
      id: "c36-tell", n: 1, title: "Tell Them to Come", notebook: "c36-jussive",
      blurb: "An order inside a sentence: ut and a subjunctive.",
      briefing: [
        { mood: "wave", say: "“Come!” is an order. “The leader commands them to come” tells of an order: now it stands inside a longer sentence." },
        { mood: "think", say: "<i>Dux eīs imperat ut veniant.</i> Word for word: “The leader commands them that they should come.” English makes it “to come”." },
        { mood: "point", point: "notebook", say: "The Notebook has the whole row after <i>imperat</i>: <i>ut veniam, ut veniās, ut veniat</i> … The ending names the one who must come." },
        { mood: "think", say: "<i>Rogō, ōrō, moneō, hortor, persuādeō</i> do the same: <i>ut</i> and a subjunctive. The infinitive is only the English way." },
        { mood: "search", say: "It is called a jussive noun clause: it holds an order, and it is the thing that someone commands or asks." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "imperat ut veniant: commands them to come" },
          { k: "verb", text: "rogō ut maneās: I ask you (sg.) to stay" },
          { k: "verb", text: "after ut a subjunctive, no infinitive" },
          { k: "verb", text: "its ending names the one who must act" },
          { k: "verb", text: "ōrō: speak, plead; beg, beseech, pray" }
        ]
      },
      questions: [
        { id: "c36-tell-1", type: "choice", shuffle: true, gap: true, prompt: "“She commands them to <u>answer</u>.”" + GAP_PROMPT,
          words: [GOES(pr("Eīs", "dat", "is", "them"), "imperō"), v("imperat", "imperō", "she commands"), UTJ(), P(T(sv("respondeant", "respondeō", "they should answer")), ".")],
          translation: "She commands them <b>to answer</b>.",
          options: forms(["respondeant", "respondent", "respondēre", "respondeat"]), answer: "respondeant",
          whyNot: {
            "respondent": "<i>Respondent</i> is a fact, “they are answering”. The order wants a subjunctive.",
            "respondēre": "English says “to answer”. After <i>imperat ut</i> Latin wants a subjunctive.",
            "respondeat": "Then only one must answer. “Them” is more than one."
          },
          clues: [
            { say: "It is only commanded: it is not yet a fact.", eliminates: "respondent" },
            { say: "More than one must do it.", eliminates: "respondeat" }
          ],
          why: "<i>Imperat ut</i> wants a subjunctive, and <b>-nt</b> is “they”: “commands them that they should answer”, or “to answer”." },
        { id: "c36-tell-2", type: "choice", shuffle: true, gap: true, prompt: "“I ask you (sg.) to <u>stay</u>.”" + GAP_PROMPT,
          words: [pr("Tē", "acc", "tū", "you (sg.)"), v("rogō", "rogō", "I ask"), UTJ(), P(T(sv("maneās", "(re)maneō", "you (sg.) should stay")), ".")],
          translation: "I ask you (sg.) <b>to stay</b>.",
          options: forms(["maneās", "manēs", "manēre", "maneam"]), answer: "maneās",
          whyNot: {
            "manēs": "<i>Manēs</i> is a fact, “you (sg.) are staying”. Here it is only asked.",
            "manēre": "The infinitive is the English way. <i>Rogō</i> goes on with <i>ut</i>, and <i>ut</i> takes none.",
            "maneam": "That is “I should stay”. The one who is asked must stay."
          },
          clues: [
            { say: "The one who is asked must do it, not I.", eliminates: "maneam" },
            { say: "It is asked, so it is not yet a fact.", eliminates: "manēs" }
          ],
          why: "<i>Rogō ut</i>, “I ask that”, and a subjunctive in <b>-s</b>: “that you (sg.) should stay”. English makes it “to stay”." },
        { id: "c36-tell-3", type: "choice", shuffle: true, prompt: ORDER("Discite!", "Vōs hortor"),
          options: forms(["ut discātis", "ut discitis", "discere", "ut discant"]), answer: "ut discātis",
          whyNot: {
            "ut discitis": "<i>Discitis</i> is a fact, “you (pl.) learn”. An order wants a subjunctive.",
            "discere": "“I urge you (pl.) to learn”: only English has the infinitive here.",
            "ut discant": "That is “that they should learn”. <i>Vōs</i> is “you (pl.)”."
          },
          clues: [
            { say: "Who must learn? <i>Vōs</i> names them.", eliminates: "ut discant" },
            { say: "The order becomes a clause of its own, with a word that opens it.", eliminates: "discere" }
          ],
          why: "<i>Discite!</i> is said to more than one. After <i>vōs hortor</i> it becomes <i>ut</i> and a subjunctive in <b>-tis</b>, “you (pl.)”." },
        { id: "c36-tell-4", type: "choice", shuffle: true, prompt: SAYS("Māter mē ōrat ut legam"),
          options: meanings([["begsme", "Mother begs me to read"], ["both", "Mother reads and begs me"], ["ibeg", "I beg my mother to read"], ["asks", "Mother asks what I am reading"]]), answer: "begsme",
          whyNot: {
            both: "There is no “and”. <i>Ut</i> opens the thing that she begs for.",
            ibeg: "<i>Māter</i> is the subject, and <i>mē</i> is the object.",
            asks: "No question word stands there. <i>Ut legam</i> is what I should do."
          },
          clues: [
            { say: "<i>Mē</i> is an object. Who begs whom?", eliminates: "ibeg" },
            { say: "Look for a question word: there is none.", eliminates: "asks" }
          ],
          why: "<i>Mē ōrat</i>, “she begs me”, <i>ut legam</i>, “that I should read”. The <b>-m</b> names the one who must do it." },
        { id: "c36-tell-5", type: "choice", shuffle: true, gap: true, prompt: "“He urges us to <u>work</u>.”" + GAP_PROMPT,
          words: [pr("Nōs", "acc", "ego", "us"), dv("hortātur", "hortor", "he urges"), UTJ(), P(T(sv("labōrēmus", "labōrō", "we should work")), ".")],
          translation: "He urges us <b>to work</b>.",
          options: forms(["labōrēmus", "labōrāmus", "labōrāre", "labōret"]), answer: "labōrēmus",
          whyNot: {
            "labōrāmus": "<i>Labōrāmus</i> is a fact, “we are working”. The subjunctive changes the <b>ā</b>.",
            "labōrāre": "<i>Ut</i> stands there, and <i>ut</i> never takes an infinitive.",
            "labōret": "That is “he should work”. He urges us, so we must do it."
          },
          clues: [
            { say: "The ones who must do it are “us”.", eliminates: "labōret" },
            { say: "A verb in <b>-āre</b> gets another vowel here.", eliminates: "labōrāmus" }
          ],
          why: "<i>Hortātur ut</i> wants a subjunctive: <i>labōrāmus</i> becomes <i>labōrēmus</i>, “that we should work”, “to work”." },
        { id: "c36-tell-6", type: "sentence", shuffle: true, prompt: "Why is the highlighted verb a subjunctive?",
          words: [n("Rēx", "nom", "rēx"), GOES(n("mīlitibus", "dat", "mīles", { g: "soldiers" }), "imperō"), v("imperat", "imperō", "commands"), UTJ(), P(T(sv("pugnent", "pugnō", "they should fight")), ".")],
          translation: "The king commands the soldiers <b>to fight</b>.",
          options: meanings([["what", "It is what he commands"], ["aim", "It is why he commands"], ["came", "It is what came about"], ["lone", "It is an order by itself"]]), answer: "what",
          whyNot: {
            aim: "“Why” would be a purpose. This is the thing that he commands.",
            came: "A result has a “so” before it, and nothing has come about yet.",
            lone: "<i>Pugnent!</i> alone is “let them fight!”. Here <i>imperat ut</i> leads to it."
          },
          clues: [
            { say: "The verb does not stand alone: <i>imperat ut</i> leads to it.", eliminates: "lone" },
            { say: "Nobody has fought yet.", eliminates: "came" }
          ],
          why: "“He commands … that the soldiers should fight.” The clause is the object of <i>imperat</i>: a jussive noun clause." },
        { id: "c36-tell-7", type: "choice", shuffle: true, gap: true, prompt: "“My friend advises me to <u>write</u>.”" + GAP_PROMPT,
          words: [n("Amīcus", "nom", "amīcus", { g: "friend" }), pr("mē", "acc", "ego", "me"), v("monet", "moneō", "advises"), UTJ(), P(T(sv("scrībam", "scrībō", "I should write")), ".")],
          translation: "My friend advises me <b>to write</b>.",
          options: forms(["scrībam", "scrībō", "scrībere", "scrībat"]), answer: "scrībam",
          whyNot: {
            "scrībō": "<i>Scrībō</i> is a fact, “I write”. My friend only advises it.",
            "scrībere": "“Advises me to write” is English. After <i>monet ut</i> stands a subjunctive.",
            "scrībat": "That is “he should write”. My friend advises me."
          },
          clues: [
            { say: "The one who gets the advice must do it.", eliminates: "scrībat" },
            { say: "Advice is not yet a fact.", eliminates: "scrībō" }
          ],
          why: "<i>Monet ut</i> and a subjunctive in <b>-am</b>: “advises me that I should write”, in plain English “to write”." },
        { id: "c36-tell-8", type: "choice", shuffle: true, prompt: LATIN("I ask them to come."),
          options: forms(["Eōs rogō ut veniant", "Eōs rogō venīre", "Eōs rogō ut veniam", "Eōs rogō et veniunt"]), answer: "Eōs rogō ut veniant",
          whyNot: {
            "Eōs rogō venīre": "The infinitive is the English way. <i>Rogō</i> wants <i>ut</i>.",
            "Eōs rogō ut veniam": "That is “I ask them that I may come”.",
            "Eōs rogō et veniunt": "That is “I ask them, and they are coming”."
          },
          clues: [
            { say: "It is only asked. Nobody says that it is so.", eliminates: "Eōs rogō et veniunt" },
            { say: "The ones who are asked must come, not I.", eliminates: "Eōs rogō ut veniam" }
          ],
          why: "<i>Eōs rogō</i>, “I ask them”, <i>ut veniant</i>, “that they should come”. English makes it “to come”." },
        { id: "c36-tell-9", type: "choice", shuffle: true, gap: true, prompt: "“I ask my father <u>to</u> stay.” Which word fills the gap?",
          words: [n("Patrem", "acc", "pater"), v("rogō", "rogō", "I ask"), T(UTJ()), P(sv("maneat", "(re)maneō", "he should stay"), ".")],
          translation: "I ask my father <b>to</b> stay.",
          options: forms(["ut", "quod", "ad", "et"]), answer: "ut",
          whyNot: {
            "quod": "<i>Quod</i> is “because” or “which”. It never opens an order.",
            "ad": "<i>Ad</i> is “to” before a noun: <i>ad urbem</i>, “to the city”.",
            "et": "“And” would need a fact after it: “and he stays”."
          },
          clues: [
            { say: "A verb comes next, not a noun.", eliminates: "ad" },
            { say: "It gives no reason: it is asked for.", eliminates: "quod" }
          ],
          why: "The “to” of “to stay” is <i>ut</i> here, and the verb after it is a subjunctive: “that he should stay”." },
        { id: "c36-tell-10", type: "choice", shuffle: true, prompt: ORDER("Respondē!", "Tibi dīcō"),
          options: forms(["ut respondeās", "ut respondēs", "respondēre", "ut respondeam"]), answer: "ut respondeās",
          whyNot: {
            "ut respondēs": "<i>Respondēs</i> is a fact, “you (sg.) are answering”.",
            "respondēre": "“I tell you (sg.) to answer”: only English has the infinitive here.",
            "ut respondeam": "That is “that I should answer”. The order goes to you (sg.)."
          },
          clues: [
            { say: "Who hears the order? <i>Tibi</i> names the person.", eliminates: "ut respondeam" },
            { say: "It is an order still, no fact: look at the vowel.", eliminates: "ut respondēs" }
          ],
          why: "<i>Dīcō</i> can say an order too: “I tell you (sg.) that you (sg.) should answer”, with <i>ut</i> and a subjunctive." },
        { id: "c36-tell-11", type: "choice", shuffle: true, prompt: SAYS("Eīs persuādet ut maneant"),
          options: meanings([["movesthem", "He persuades them to stay"], ["movehim", "They persuade him to stay"], ["staysand", "He stays and persuades them"], ["asksif", "He asks whether they are staying"]]), answer: "movesthem",
          whyNot: {
            movehim: "<i>Persuādet</i> is “he persuades”, and <i>eīs</i> is the dative, “them”.",
            staysand: "<i>Maneant</i> is “they”: he does not stay himself.",
            asksif: "“Asks” is <i>rogat</i>, and no word here says “whether”."
          },
          clues: [
            { say: "One person persuades: look at the ending.", eliminates: "movehim" },
            { say: "The ones who stay are “they”.", eliminates: "staysand" }
          ],
          why: "“He makes it sweet to them that they should stay”: he persuades them to stay. The person is a dative." },
        { id: "c36-tell-12", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [pr("Tē", "acc", "tū", "you (sg.)"), dv("hortor", "hortor", "I urge"), UTJ(), T(x("cōtīdiē", "cōtīdiē", "daily, every day")), P(sv("legās", "legō", "you (sg.) should read"), ".")],
          translation: "I urge you (sg.) to read <b>every day</b>.",
          options: meanings([["daily", "every day"], ["today", "today"], ["always", "always"], ["often", "often"]]), answer: "daily",
          whyNot: {
            today: "“Today” is <i>hodiē</i>.",
            always: "“Always” is <i>semper</i>.",
            often: "“Often” is <i>saepe</i>."
          },
          clues: [
            { say: "It counts by the day: <i>diē</i> sits in it.", eliminates: "always" },
            { say: "One day alone is not enough.", eliminates: "today" }
          ],
          why: "<i>Quot</i>, “how many”, and <i>diē</i>, “on the day”: “on as many days as there are”. That is <i>cōtīdiē</i>." },
        { id: "c36-tell-13", type: "choice", shuffle: true, prompt: "<i>Eōs hortor ut labōrent.</i> Which order do they hear?",
          options: forms(["Labōrāte!", "Labōrā!", "Labōrant", "Labōrāre"]), answer: "Labōrāte!",
          whyNot: {
            "Labōrā!": "That is said to one person. <i>Eōs</i> is more than one.",
            "Labōrant": "That is a fact, “they are working”. They hear an order.",
            "Labōrāre": "“To work” is only the name of the thing. It gives no order."
          },
          clues: [
            { say: "More than one hears it.", eliminates: "Labōrā!" },
            { say: "They hear what they should do, not what they are doing.", eliminates: "Labōrant" }
          ],
          why: "“I urge them that they should work.” Said to them, it is the imperative for more than one, in <b>-te</b>." },
        { id: "c36-tell-14", type: "choice", shuffle: true, prompt: LATIN("I beg you (pl.) to help me."),
          options: forms(["Vōs ōrō ut mē iuvētis", "Vōs ōrō ut mē iuvātis", "Vōs ōrō mē iuvāre", "Vōs ōrō ut vōs iuvem"]), answer: "Vōs ōrō ut mē iuvētis",
          whyNot: {
            "Vōs ōrō ut mē iuvātis": "<i>Iuvātis</i> is a fact. The subjunctive of <i>iuvō, iuvāre</i> has an <b>ē</b>.",
            "Vōs ōrō mē iuvāre": "<i>Ōrō</i> goes on with <i>ut</i>, not with an infinitive.",
            "Vōs ōrō ut vōs iuvem": "That is “that I should help you (pl.)”."
          },
          clues: [
            { say: "The ones who are begged must help, not I.", eliminates: "Vōs ōrō ut vōs iuvem" },
            { say: "Look at the vowel before the last ending: it must not be a fact.", eliminates: "Vōs ōrō ut mē iuvātis" }
          ],
          why: "<i>Vōs ōrō ut</i> and a subjunctive in <b>-ētis</b>: “that you (pl.) should help me”, in plain English “to help me”." }
      ]
    },

    /* 2 ------------------------------------------------------------------ */
    {
      id: "c36-not", n: 2, title: "Tell Them Not To", notebook: "c36-jussive",
      blurb: "An order that says “not”: nē and a subjunctive.",
      briefing: [
        { mood: "wave", say: "“Don’t come!” can stand inside a sentence too: “He tells them not to come.” The “not to” is one word in Latin, <i>nē</i>." },
        { mood: "think", say: "<i>Eīs dīcit nē veniant.</i> Word for word: “He tells them that they should not come.” <i>Nē</i> takes the place of <i>ut</i>." },
        { mood: "point", point: "notebook", say: "The forms after <i>nē</i> are those after <i>ut</i>. The Notebook has the row: <i>veniam, veniās, veniat</i> …" },
        { mood: "think", say: "<i>Nōn</i> is another thing. <i>Nōn imperō ut veniant</i>: I give no order. <i>Imperō nē veniant</i>: I give one, and it says “not”." },
        { mood: "search", say: "“That no one should come” is <i>nē quis veniat</i>. After <i>nē</i>, as after <i>sī</i>, <i>quis</i> means “anyone”." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "eīs dīcō nē veniant: tell them not to come" },
          { k: "verb", text: "nōn imperō ut: I do not command … to" },
          { k: "verb", text: "imperō nē: I command … not to" },
          { k: "verb", text: "nē, and never ut nōn, in an order" },
          { k: "nom", text: "nē quis veniat: that no one come" }
        ]
      },
      questions: [
        { id: "c36-not-1", type: "choice", shuffle: true, gap: true, prompt: "“I warn you (sg.) not to <u>run</u>.”" + GAP_PROMPT,
          words: [pr("Tē", "acc", "tū", "you (sg.)"), v("moneō", "moneō", "I warn"), NEJ(), P(T(sv("currās", "currō", "you (sg.) should run")), ".")],
          translation: "I warn you (sg.) not <b>to run</b>.",
          options: forms(["currās", "curris", "currere", "currat"]), answer: "currās",
          whyNot: {
            "curris": "<i>Curris</i> is a fact, “you (sg.) are running”. A warning wants a subjunctive.",
            "currere": "“Not to run” is the English way. <i>Nē</i> takes no infinitive.",
            "currat": "That is “he should run”. The warning goes to you (sg.)."
          },
          clues: [
            { say: "The one who is warned must not do it.", eliminates: "currat" },
            { say: "A warning is no fact: look at the vowel.", eliminates: "curris" }
          ],
          why: "<i>Moneō nē</i>, “I warn that … not”, and a subjunctive: “that you (sg.) should not run”, in plain English “not to run”." },
        { id: "c36-not-2", type: "choice", shuffle: true, gap: true, prompt: "“I beg you (pl.) <u>not to</u> flee.” What fills the gap?",
          words: [pr("Vōs", "acc", "tū", "you (pl.)"), v("ōrō", "ōrō", "I beg"), T(NEJ()), P(sv("fugiātis", "fugiō", "you (pl.) should flee"), ".")],
          translation: "I beg you (pl.) <b>not to</b> flee.",
          options: forms(["nē", "ut nōn", "nōn", "ut"]), answer: "nē",
          whyNot: {
            "ut nōn": "<i>Ut nōn</i> belongs to a result, “so … that … not”.",
            "nōn": "<i>Nōn</i> alone opens no clause.",
            "ut": "Then I beg you (pl.) to flee. The “not” is missing."
          },
          clues: [
            { say: "Something must say “not”.", eliminates: "ut" },
            { say: "It must open the clause as well.", eliminates: "nōn" }
          ],
          why: "After a verb of begging “not to” is one word, <i>nē</i>: “I beg you (pl.) that you (pl.) should not flee”." },
        { id: "c36-not-3", type: "choice", shuffle: true, prompt: ORDER("Nōlīte timēre!", "Nōs hortātur"),
          options: forms(["nē timeāmus", "nē timeātis", "ut nōn timeāmus", "nōn timēre"]), answer: "nē timeāmus",
          whyNot: {
            "nē timeātis": "That is “you (pl.) should not”. The order went to us: <i>nōs</i>.",
            "ut nōn timeāmus": "<i>Ut nōn</i> belongs to a result. An order has <i>nē</i>.",
            "nōn timēre": "After <i>hortātur</i> stands a clause with a subjunctive."
          },
          clues: [
            { say: "Who heard the order? <i>Nōs</i> names them.", eliminates: "nē timeātis" },
            { say: "A clause needs a word that opens it.", eliminates: "nōn timēre" }
          ],
          why: "“Don’t be afraid!” was said to us. Now he urges us “that we should not be afraid”: <i>nē</i> and a subjunctive in <b>-mus</b>." },
        { id: "c36-not-4", type: "choice", shuffle: true, prompt: SAYS("Eīs dīcit nē loquantur"),
          options: meanings([["hush", "He tells them not to speak"], ["notells", "He does not tell them to speak"], ["theytell", "They tell him not to speak"], ["fact", "He says that they do not speak"]]), answer: "hush",
          whyNot: {
            notells: "<i>Nē</i> stands in the clause, beside “speak”. It does not deny <i>dīcit</i>.",
            theytell: "<i>Dīcit</i> is “he tells”, and <i>eīs</i> is “them”.",
            fact: "A fact after <i>dīcit</i> has an accusative and an infinitive."
          },
          clues: [
            { say: "One person tells it: look at <i>dīcit</i>.", eliminates: "theytell" },
            { say: "Does he give an order or tell a fact? See the vowel in <b>-antur</b>.", eliminates: "fact" }
          ],
          why: "“He tells them that they should not speak”: <i>nē</i> and a subjunctive after <i>dīcit</i> make an order, “not to speak”." },
        { id: "c36-not-5", type: "choice", shuffle: true, prompt: SAYS("Eī nōn imperō ut maneat"),
          options: meanings([["noorder", "I do not command him to stay"], ["notstay", "I command him not to stay"], ["hecom", "He does not command me to stay"], ["hestays", "I do not command, but he stays"]]), answer: "noorder",
          whyNot: {
            notstay: "That is <i>eī imperō nē maneat</i>. Here <i>nōn</i> stands beside <i>imperō</i>.",
            hecom: "<i>Imperō</i> is “I command”, and <i>eī</i> is “him”.",
            hestays: "<i>Maneat</i> is no fact: it is what I might command."
          },
          clues: [
            { say: "Which verb does <i>nōn</i> stand beside?", eliminates: "notstay" },
            { say: "Who commands? Look at the ending in <b>-ō</b>.", eliminates: "hecom" }
          ],
          why: "<i>Nōn imperō</i>: I give no order at all. With <i>imperō nē</i> I give one, and it says “not”." },
        { id: "c36-not-6", type: "choice", shuffle: true, gap: true, prompt: "“Mother asks us not to <u>go away</u>.”" + GAP_PROMPT,
          words: [n("Māter", "nom", "māter"), pr("nōs", "acc", "ego", "us"), v("rogat", "rogō", "asks"), NEJ(), P(T(sv("discēdāmus", "discēdō", "we should go away")), ".")],
          translation: "Mother asks us not <b>to go away</b>.",
          options: forms(["discēdāmus", "discēdimus", "discēdere", "discēdant"]), answer: "discēdāmus",
          whyNot: {
            "discēdimus": "<i>Discēdimus</i> is a fact, “we are going away”.",
            "discēdere": "<i>Nē</i> takes no infinitive. It wants a subjunctive.",
            "discēdant": "That is “they should go away”. Mother asks us."
          },
          clues: [
            { say: "The ones who are asked must not do it.", eliminates: "discēdant" },
            { say: "It is asked, so it is no fact.", eliminates: "discēdimus" }
          ],
          why: "<i>Rogat nē</i> and a subjunctive in <b>-āmus</b>: “asks us that we should not go away”, “not to go away”." },
        { id: "c36-not-7", type: "choice", shuffle: true, prompt: LATIN("He begs me not to answer."),
          options: forms(["Mē ōrat nē respondeam", "Mē nōn ōrat ut respondeam", "Mē ōrat ut respondeam", "Mē ōrat nē respondeat"]), answer: "Mē ōrat nē respondeam",
          whyNot: {
            "Mē nōn ōrat ut respondeam": "That is “he does not beg me to answer”.",
            "Mē ōrat ut respondeam": "That is “he begs me to answer”. The “not” is missing.",
            "Mē ōrat nē respondeat": "That is “that he should not answer”. He begs me."
          },
          clues: [
            { say: "He does beg. The “not” belongs to “answer”.", eliminates: "Mē nōn ōrat ut respondeam" },
            { say: "The one who is begged must not answer.", eliminates: "Mē ōrat nē respondeat" }
          ],
          why: "<i>Mē ōrat</i>, “he begs me”, <i>nē respondeam</i>, “that I should not answer”. English makes it “not to answer”." },
        { id: "c36-not-8", type: "choice", shuffle: true, prompt: "<i>Tibi dīcō nē veniās.</i> Which order do I give?",
          options: forms(["Nōlī venīre!", "Nōlīte venīre!", "Venī!", "Nōn venīs"]), answer: "Nōlī venīre!",
          whyNot: {
            "Nōlīte venīre!": "That is said to more than one. <i>Tibi</i> is one person.",
            "Venī!": "That is “come!”. The “not” of <i>nē</i> is missing.",
            "Nōn venīs": "That is a fact, “you (sg.) are not coming”."
          },
          clues: [
            { say: "One person hears it.", eliminates: "Nōlīte venīre!" },
            { say: "The order says “not”.", eliminates: "Venī!" }
          ],
          why: "“I tell you (sg.) that you (sg.) should not come.” Said straight out, that is <i>nōlī</i> and an infinitive." },
        { id: "c36-not-9", type: "choice", shuffle: true, gap: true, prompt: "“The leader commands that <u>no one</u> flee.”" + GAP_PROMPT,
          words: [n("Dux", "nom", "dux"), v("imperat", "imperō", "commands"), NEJ(), T(ANYONE("quis")), P(sv("fugiat", "fugiō", "should flee"), ".")],
          translation: "The leader commands that <b>no one</b> flee.",
          options: forms(["quis", "nēmō", "quem", "quid"]), answer: "quis",
          whyNot: {
            "nēmō": "<i>Nē</i> says the “not” already. With <i>nēmō</i> there would be two.",
            "quem": "<i>Quem</i> is an accusative. The one who flees is the subject.",
            "quid": "<i>Quid</i> is “anything”. A person flees, not a thing."
          },
          clues: [
            { say: "A person flees, not a thing.", eliminates: "quid" },
            { say: "The “not” is said already, by <i>nē</i>.", eliminates: "nēmō" }
          ],
          why: "After <i>nē</i>, as after <i>sī</i>, <i>quis</i> is “anyone”: “that not anyone should flee”, and so “that no one flee”." },
        { id: "c36-not-10", type: "choice", shuffle: true, gap: true, prompt: "“I advise you (sg.) <u>to</u> be silent.” Which word fills the gap?",
          words: [pr("Tē", "acc", "tū", "you (sg.)"), v("moneō", "moneō", "I advise"), T(UTJ()), P(sv("taceās", "taceō", "you (sg.) should be silent"), ".")],
          translation: "I advise you (sg.) <b>to</b> be silent.",
          options: forms(["ut", "nē", "quod", "nōn"]), answer: "ut",
          whyNot: {
            "nē": "Then I warn you (sg.) not to be silent.",
            "quod": "<i>Quod</i> gives a reason, “because”.",
            "nōn": "<i>Nōn</i> opens no clause, and nothing here says “not”."
          },
          clues: [
            { say: "The advice has no “not” in it.", eliminates: "nē" },
            { say: "It tells what I advise, not why.", eliminates: "quod" }
          ],
          why: "<i>Moneō ut</i> is “I advise … to”, and <i>moneō nē</i> is “I warn … not to”. English has two verbs, Latin has one." },
        { id: "c36-not-11", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [pr("Vōs", "acc", "tū", "you (pl.)"), dv("hortor", "hortor", "I urge"), NEJ(), n("lēgēs", "acc", "lēx"), P(T(sv("contemnātis", "contemnō", "despise, scorn")), ".")],
          translation: "I urge you (pl.) not to <b>despise</b> the laws.",
          options: meanings([["despise", "despise"], ["defend", "defend"], ["change", "change"], ["read", "read"]]), answer: "despise",
          whyNot: {
            defend: "“Defend” is <i>dēfendō</i>.",
            change: "“Change” is <i>mūtō</i>.",
            read: "“Read” is <i>legō</i>. <i>Lēgēs</i> is a noun here, “laws”."
          },
          clues: [
            { say: "The laws are good. Nobody should do this to them.", eliminates: "defend" },
            { say: "It has nothing to do with books.", eliminates: "read" }
          ],
          why: "<i>Contemnō</i> is “despise, scorn”: English “contempt” comes from it. “That you (pl.) should not despise the laws.”" },
        { id: "c36-not-12", type: "choice", shuffle: true, prompt: SAYS("Eīs persuādeō nē pugnent"),
          options: meanings([["peace", "I persuade them not to fight"], ["noper", "I do not persuade them to fight"], ["theyper", "They persuade me not to fight"], ["ifight", "I persuade them and do not fight"]]), answer: "peace",
          whyNot: {
            noper: "<i>Nē</i> stands in the clause. It does not deny <i>persuādeō</i>.",
            theyper: "<i>Persuādeō</i> is “I persuade”, and <i>eīs</i> is “them”.",
            ifight: "<i>Pugnent</i> is “they”: they are the ones who should not fight."
          },
          clues: [
            { say: "I persuade: look at the ending in <b>-ō</b>.", eliminates: "theyper" },
            { say: "Whose fight is it? Look at the ending in <b>-nt</b>.", eliminates: "ifight" }
          ],
          why: "“I make it sweet to them that they should not fight”: I persuade them not to. The “not” sits in the clause." },
        { id: "c36-not-13", type: "sentence", shuffle: true, prompt: DOES_PROMPT,
          words: [n("Cōnsul", "nom", "cōnsul"), GOES(pr("eīs", "dat", "is", "them"), "imperō"), v("imperat", "imperō", "commands"), T(NEJ()), P(sv("timeant", "timeō", "they should be afraid"), ".")],
          translation: "The consul commands them <b>not to</b> be afraid.",
          options: meanings([["order", "It opens an order that says “not”"], ["aim", "It tells why: “so that … not”"], ["asks", "It asks a question"], ["deny", "It says that he does not command"]]), answer: "order",
          whyNot: {
            aim: "“So that … not” would tell why he commands. This is what he commands.",
            asks: "The <i>-ne</i> of a question hangs on the end of a word.",
            deny: "He does command. To deny it, <i>nōn</i> would stand beside <i>imperat</i>."
          },
          clues: [
            { say: "No <i>nōn</i> stands beside <i>imperat</i>.", eliminates: "deny" },
            { say: "The sentence ends without a question mark.", eliminates: "asks" }
          ],
          why: "“He commands … that they should not be afraid.” <i>Nē</i> opens the clause and says the “not” in it." },
        { id: "c36-not-14", type: "choice", shuffle: true, prompt: LATIN("I ask you (pl.) not to laugh."),
          options: forms(["Vōs rogō nē rīdeātis", "Vōs rogō nē rīdētis", "Vōs nōn rogō ut rīdeātis", "Vōs rogō nōn rīdēre"]), answer: "Vōs rogō nē rīdeātis",
          whyNot: {
            "Vōs rogō nē rīdētis": "<i>Rīdētis</i> is a fact, “you (pl.) are laughing”. <i>Nē</i> wants a subjunctive.",
            "Vōs nōn rogō ut rīdeātis": "That is “I do not ask you (pl.) to laugh”.",
            "Vōs rogō nōn rīdēre": "<i>Rogō</i> wants a clause with <i>nē</i>, not an infinitive."
          },
          clues: [
            { say: "I do ask. The “not” belongs to “laugh”.", eliminates: "Vōs nōn rogō ut rīdeātis" },
            { say: "It must not be a fact: look at the last verb’s vowels.", eliminates: "Vōs rogō nē rīdētis" }
          ],
          why: "<i>Rogō nē</i> and a subjunctive in <b>-eātis</b>: “that you (pl.) should not laugh”, in plain English “not to laugh”." }
      ]
    },

    /* 3 ------------------------------------------------------------------ */
    {
      id: "c36-whom", n: 3, title: "Whom Do You Ask?", notebook: "c36-asking",
      blurb: "Imperō tibi, rogō tē, petō ā tē: each has its case.",
      briefing: [
        { mood: "wave", say: "“I command them, I ask them, I beg them”: English has the same “them” three times. In Latin each verb has a case of its own." },
        { mood: "think", say: "<i>Imperō, persuādeō, dīcō</i> have a dative: <i>eīs</i>. <i>Rogō, ōrō, moneō, hortor</i> have an accusative: <i>eōs</i>." },
        { mood: "think", say: "<i>Petō</i> and <i>quaerō</i> seek something from someone, with <i>ab</i>: <i>ab eīs petō ut veniant</i>, “I beg them to come”." },
        { mood: "point", point: "notebook", say: "The clause is the same after all of them. The Notebook has a list of these verbs, each beside “them” in its case." },
        { mood: "search", say: "So look at the verb first, then give the person the case that this verb wants." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "dat", text: "eīs imperō, persuādeō, dīcō ut …" },
          { k: "acc", text: "eōs rogō, ōrō, moneō, hortor ut …" },
          { k: "abl", text: "ab eīs petō, quaerō ut …" },
          { k: "verb", text: "the clause is the same: ut veniant" },
          { k: "nom", text: "lēctor: the one who reads, a reader" }
        ]
      },
      questions: [
        { id: "c36-whom-1", type: "choice", shuffle: true, gap: true, prompt: "“She commands <u>the boys</u> to be silent.”" + GAP_PROMPT,
          words: [T(GOES(n("Puerīs", "dat", "puer"), "imperō")), v("imperat", "imperō", "she commands"), UTJ(), P(sv("taceant", "taceō", "they should be silent"), ".")],
          translation: "She commands <b>the boys</b> to be silent.",
          options: forms(["Puerīs", "Puerōs", "Ā puerīs", "Puerī"]), answer: "Puerīs",
          whyNot: {
            "Puerōs": "<i>Imperō</i> has no object: orders are given <b>to</b> someone.",
            "Ā puerīs": "“From the boys” goes with <i>petō</i> or <i>quaerō</i>.",
            "Puerī": "Then the boys would command. <i>Imperat</i> is one person."
          },
          clues: [
            { say: "The boys do not command. They must obey.", eliminates: "Puerī" },
            { say: "She gives orders. To whom?", eliminates: "Puerōs" }
          ],
          why: "<i>Imperō</i> is “give orders to”, so the person stands in the dative: <i>puerīs</i>. The boys must be silent." },
        { id: "c36-whom-2", type: "choice", shuffle: true, gap: true, prompt: "“I beg <u>you (sg.)</u> to hear me.”" + GAP_PROMPT,
          words: [T(pr("Tē", "acc", "tū", "you (sg.)")), v("ōrō", "ōrō", "I beg"), UTJ(), pr("mē", "acc", "ego", "me"), P(sv("audiās", "audiō", "you (sg.) should hear"), ".")],
          translation: "I beg <b>you (sg.)</b> to hear me.",
          options: forms(["Tē", "Tibi", "Ā tē", "Tū"]), answer: "Tē",
          whyNot: {
            "Tibi": "<i>Ōrō</i> has an object, as “I beg” has.",
            "Ā tē": "“From you (sg.)” goes with <i>petō</i>.",
            "Tū": "<i>Tū</i> would be the subject, and <i>ōrō</i> is “I”."
          },
          clues: [
            { say: "Who begs? The ending <b>-ō</b> tells it.", eliminates: "Tū" },
            { say: "<i>Ōrō</i> needs no little word before it.", eliminates: "Ā tē" }
          ],
          why: "<i>Ōrō</i> has a plain object: <i>tē ōrō</i>, “I beg you (sg.)”. So have <i>rogō</i>, <i>moneō</i> and <i>hortor</i>." },
        { id: "c36-whom-3", type: "choice", shuffle: true, gap: true, prompt: "“I beg <u>the leader</u> to answer.”" + GAP_PROMPT,
          words: [AB("Ā"), T(AFTER(n("duce", "abl", "dux"), "ā")), v("petō", "petō", "I beg"), UTJ(), P(sv("respondeat", "respondeō", "he should answer"), ".")],
          translation: "I beg <b>the leader</b> to answer.",
          options: forms(["duce", "ducem", "ducī", "dux"]), answer: "duce",
          whyNot: {
            "ducem": "<i>Ā</i> never stands before an accusative.",
            "ducī": "The dative has no preposition before it.",
            "dux": "The leader does not beg. <i>Petō</i> is “I”."
          },
          clues: [
            { say: "The leader is begged, he does not beg.", eliminates: "dux" },
            { say: "<i>Ā</i> stands before it: from whom?", eliminates: "ducem" }
          ],
          why: "<i>Petō</i> is “seek”: “I seek from the leader that he should answer”. After <i>ā</i> stands the ablative, <i>duce</i>." },
        { id: "c36-whom-4", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [T(n("Cīvēs", "acc", "cīvis")), v("rogat", "rogō", "he asks"), UTJ(), P(sv("labōrent", "labōrō", "they should work"), ".")],
          translation: "He asks <b>the citizens</b> to work.",
          options: cases(["acc", "nom", "dat", "abl"]), answer: "acc",
          whyNot: {
            nom: "<i>Rogat</i> is one person, “he asks”. The citizens are many.",
            dat: "The dative is <i>cīvibus</i>.",
            abl: "The ablative is <i>cīvibus</i>, and <i>rogō</i> has no <i>ab</i>."
          },
          clues: [
            { say: "<i>Rogat</i> is one person. The citizens are many.", eliminates: "nom" },
            { say: "“To the citizens” would end in <b>-ibus</b>.", eliminates: "dat" }
          ],
          why: "<i>Cīvēs</i> can be “the citizens” twice over, subject or object. <i>Rogat</i> is “he asks”, so they are its object." },
        { id: "c36-whom-5", type: "choice", shuffle: true, prompt: WITH("Eōs rogō ut maneant.", "imperō"),
          options: forms(["Eīs imperō ut maneant", "Eōs imperō ut maneant", "Ab eīs imperō ut maneant", "Eīs imperō manēre"]), answer: "Eīs imperō ut maneant",
          whyNot: {
            "Eōs imperō ut maneant": "<i>Imperō</i> has no object. Orders are given <b>to</b> them.",
            "Ab eīs imperō ut maneant": "<i>Ab</i> goes with <i>petō</i> and <i>quaerō</i>.",
            "Eīs imperō manēre": "The clause does not change: <i>ut</i> and a subjunctive."
          },
          clues: [
            { say: "Only the person gets another case. The clause stays as it is.", eliminates: "Eīs imperō manēre" },
            { say: "Nothing comes from them: they get an order.", eliminates: "Ab eīs imperō ut maneant" }
          ],
          why: "<i>Rogō</i> has the accusative <i>eōs</i>, <i>imperō</i> the dative <i>eīs</i>. The clause <i>ut maneant</i> is the same for both." },
        { id: "c36-whom-6", type: "choice", shuffle: true, prompt: WITH("Tibi persuādeō ut discās.", "hortor"),
          options: forms(["Tē hortor ut discās", "Tibi hortor ut discās", "Ā tē hortor ut discās", "Tē hortor discere"]), answer: "Tē hortor ut discās",
          whyNot: {
            "Tibi hortor ut discās": "<i>Hortor</i> has an object: “I urge you (sg.)”.",
            "Ā tē hortor ut discās": "<i>Hortor</i> looks passive, but it says “I urge”.",
            "Tē hortor discere": "The clause stays as it is: <i>ut</i> and a subjunctive."
          },
          clues: [
            { say: "Only the person changes. The clause stays as it is.", eliminates: "Tē hortor discere" },
            { say: "<i>Persuādeō</i> is “make it sweet <b>to</b>”. <i>Hortor</i> is not.", eliminates: "Tibi hortor ut discās" }
          ],
          why: "<i>Persuādeō</i> has the dative <i>tibi</i>, <i>hortor</i> the accusative <i>tē</i>. A deponent can have an object." },
        { id: "c36-whom-7", type: "choice", shuffle: true, prompt: WITH("Vōs ōrō ut taceātis.", "petō"),
          options: forms(["Ā vōbīs petō ut taceātis", "Vōs petō ut taceātis", "Vōbīs petō ut taceātis", "Ā vōbīs petō tacēre"]), answer: "Ā vōbīs petō ut taceātis",
          whyNot: {
            "Vōs petō ut taceātis": "What <i>petō</i> seeks is the clause. The person has <i>ā</i>.",
            "Vōbīs petō ut taceātis": "A bare dative goes with <i>imperō</i>, <i>persuādeō</i>, <i>dīcō</i>.",
            "Ā vōbīs petō tacēre": "The clause stays as it is: <i>ut</i> and a subjunctive."
          },
          clues: [
            { say: "The clause stays as it is.", eliminates: "Ā vōbīs petō tacēre" },
            { say: "What do I seek? Your silence. From whom?", eliminates: "Vōs petō ut taceātis" }
          ],
          why: "Both say “I beg you (pl.) to be silent”. <i>Ōrō</i> has an object, <i>petō</i> seeks it <i>ā vōbīs</i>, “from you (pl.)”." },
        { id: "c36-whom-8", type: "choice", shuffle: true, gap: true, prompt: "“I <u>beg</u> my friend to stay.”" + GAP_PROMPT,
          words: [AB("Ab"), AFTER(n("amīcō", "abl", "amīcus", { g: "friend" }), "ab"), T(v("petō", "petō", "I beg")), UTJ(), P(sv("maneat", "(re)maneō", "he should stay"), ".")],
          translation: "I <b>beg</b> my friend to stay.",
          options: forms(["petō", "ōrō", "imperō", "hortor"]), answer: "petō",
          whyNot: {
            "ōrō": "“I beg” too, but with an object: <i>amīcum ōrō</i>.",
            "imperō": "That is “I command”, with a dative alone.",
            "hortor": "That is “I urge”, with an object: <i>amīcum</i>."
          },
          clues: [
            { say: "A friend is asked here, not commanded.", eliminates: "imperō" },
            { say: "<i>Ab amīcō</i>: from the friend I seek it.", eliminates: "ōrō" }
          ],
          why: "<i>Ōrō</i> and <i>petō</i> both say “I beg”. The little word <i>ab</i> decides: “I seek from my friend that he should stay”." },
        { id: "c36-whom-9", type: "choice", shuffle: true, gap: true, prompt: "“I <u>tell</u> him to come.”" + GAP_PROMPT,
          words: [pr("Eī", "dat", "is", "him"), T(v("dīcō", "dīcō", "I tell")), UTJ(), P(sv("veniat", "veniō", "he should come"), ".")],
          translation: "I <b>tell</b> him to come.",
          options: forms(["dīcō", "rogō", "moneō", "petō"]), answer: "dīcō",
          whyNot: {
            "rogō": "“I ask” has an object: <i>eum rogō</i>.",
            "moneō": "“I advise” has an object: <i>eum moneō</i>.",
            "petō": "<i>Petō</i> seeks it from him: <i>ab eō</i>."
          },
          clues: [
            { say: "It is an order, no question.", eliminates: "rogō" },
            { say: "<i>Eī</i> is “to him”, not “from him”.", eliminates: "petō" }
          ],
          why: "“I say to him that he should come”: <i>dīcō</i> with the dative <i>eī</i>, and the order in a clause with <i>ut</i>." },
        { id: "c36-whom-10", type: "choice", shuffle: true, prompt: SAYS("Ab eō quaerō ut scrībat"),
          options: meanings([["askhim", "I ask him to write"], ["askwhat", "I ask what he is writing"], ["heasks", "He asks me to write"], ["seekit", "I look for his letter"]]), answer: "askhim",
          whyNot: {
            askwhat: "There is no “what”. <i>Ut</i> opens the thing that I ask for.",
            heasks: "<i>Quaerō</i> is “I ask”, and <i>ab eō</i> is “from him”.",
            seekit: "No letter is named. What I seek is that he should write."
          },
          clues: [
            { say: "Who asks? Look at the ending in <b>-ō</b>.", eliminates: "heasks" },
            { say: "No question word stands in it.", eliminates: "askwhat" }
          ],
          why: "“I seek from him that he should write.” <i>Quaerō</i> can ask a question, but with <i>ut</i> it asks for a deed." },
        { id: "c36-whom-11", type: "choice", shuffle: true, gap: true, prompt: "“I warn <u>the king</u> not to come.”" + GAP_PROMPT,
          words: [T(n("Rēgem", "acc", "rēx")), v("moneō", "moneō", "I warn"), NEJ(), P(sv("veniat", "veniō", "he should come"), ".")],
          translation: "I warn <b>the king</b> not to come.",
          options: forms(["Rēgem", "Rēgī", "Ā rēge", "Rēx"]), answer: "Rēgem",
          whyNot: {
            "Rēgī": "The dative goes with <i>imperō</i>, <i>persuādeō</i>, <i>dīcō</i>.",
            "Ā rēge": "“From the king” goes with <i>petō</i> or <i>quaerō</i>.",
            "Rēx": "<i>Moneō</i> is “I warn”. The king does not warn."
          },
          clues: [
            { say: "The king gets the warning, I give it.", eliminates: "Rēx" },
            { say: "I seek nothing from him.", eliminates: "Ā rēge" }
          ],
          why: "<i>Moneō</i> has an object, as “I warn” has: <i>rēgem moneō</i>. The clause with <i>nē</i> is what I warn him of." },
        { id: "c36-whom-12", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [n("Poēta", "nom", "poēta"), T(n("lēctōrem", "acc", "lēctor", { g: "reader (from legō)" })), v("rogat", "rogō", "asks"), NEJ(), P(sv("rīdeat", "rīdeō", "he should laugh"), ".")],
          translation: "The poet asks the <b>reader</b> not to laugh.",
          options: meanings([["reads", "reader"], ["speaks", "speaker"], ["writes", "writer"], ["leads", "leader"]]), answer: "reads",
          whyNot: {
            speaks: "“Speaker” is <i>ōrātor</i>, from <i>ōrō</i>.",
            writes: "“Writer” is <i>scrīptor</i>, from <i>scrībō</i>.",
            leads: "“Leader” is <i>dux</i>. In English it is one letter away."
          },
          clues: [
            { say: "The poet has written. What does this one do?", eliminates: "writes" },
            { say: "It comes from <i>legō</i>, not from <i>ōrō</i>.", eliminates: "speaks" }
          ],
          why: "<i>Legō, lēctum</i>, and <b>-tor</b> for the one who does it: <i>lēctor</i>. A woman who does it is a <i>lēctrīx</i>." },
        { id: "c36-whom-13", type: "choice", shuffle: true, prompt: LATIN("I advise the queen to come."),
          options: forms(["Rēgīnam moneō ut veniat", "Rēgīnae moneō ut veniat", "Ā rēgīnā moneō ut veniat", "Rēgīna monet ut veniam"]), answer: "Rēgīnam moneō ut veniat",
          whyNot: {
            "Rēgīnae moneō ut veniat": "<i>Moneō</i> has an object, not a dative.",
            "Ā rēgīnā moneō ut veniat": "“From the queen” goes with <i>petō</i> or <i>quaerō</i>.",
            "Rēgīna monet ut veniam": "That is “the queen advises that I should come”."
          },
          clues: [
            { say: "Who gives the advice? I do.", eliminates: "Rēgīna monet ut veniam" },
            { say: "I seek nothing from the queen.", eliminates: "Ā rēgīnā moneō ut veniat" }
          ],
          why: "<i>Rēgīnam moneō</i>, “I advise the queen”, <i>ut veniat</i>, “that she should come”: “to come”." },
        { id: "c36-whom-14", type: "choice", shuffle: true, prompt: "“… <i>ut veniat</i>”: which verb wants the person in the dative?",
          options: forms(["persuādeō", "ōrō", "hortor", "quaerō"]), answer: "persuādeō",
          whyNot: {
            "ōrō": "<i>Tē ōrō</i>: it has an object.",
            "hortor": "<i>Tē hortor</i>: it has an object.",
            "quaerō": "<i>Ā tē quaerō</i>: it has <i>ab</i> and an ablative."
          },
          clues: [
            { say: "One of them seeks something from someone.", eliminates: "quaerō" },
            { say: "One of them is “I urge you (sg.)”, with an object.", eliminates: "hortor" }
          ],
          why: "<i>Persuādeō</i> is “make it sweet to”: <i>tibi persuādeō ut veniās</i>, “I persuade you (sg.) to come”." }
      ]
    },

    /* 4 ------------------------------------------------------------------ */
    {
      id: "c36-past", n: 4, title: "Told Them to Come", notebook: "c36-jussive",
      blurb: "After a past main verb: the imperfect subjunctive.",
      briefing: [
        { mood: "wave", say: "“He commands them to come, he commanded them to come”: English keeps “to come”. In Latin the verb of the clause changes." },
        { mood: "think", say: "After a present or a future: <i>imperat ut veniant</i>. After a past tense: <i>imperāvit ut venīrent</i>, with the imperfect subjunctive." },
        { mood: "point", point: "notebook", say: "The Notebook has both columns side by side: <i>veniam</i> after <i>imperat</i>, <i>venīrem</i> after <i>imperāvit</i>." },
        { mood: "think", say: "The imperfect subjunctive is easy to build. Take the infinitive, <i>venīre</i>, and add the ending: <i>venīrem, venīrēs, venīret</i>." },
        { mood: "search", say: "So look at the main verb first. Is it past? Then the clause has the imperfect. The English stays the same." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "imperat, imperābit ut veniant" },
          { k: "verb", text: "imperāvit, imperābat ut venīrent" },
          { k: "verb", text: "venīre and an ending: venīrem, venīrēs" },
          { k: "verb", text: "English says “to come” both times" },
          { k: "verb", text: "accēdō: come (to), approach" }
        ]
      },
      questions: [
        { id: "c36-past-1", type: "choice", shuffle: true, gap: true, prompt: "“He commanded them to <u>flee</u>.”" + GAP_PROMPT,
          words: [GOES(pr("Eīs", "dat", "is", "them"), "imperō"), v("imperāvit", "imperō", "he commanded"), UTJ(), P(T(sv("fugerent", "fugiō", "they should flee")), ".")],
          translation: "He commanded them <b>to flee</b>.",
          options: forms(["fugerent", "fugiant", "fūgērunt", "fugere"]), answer: "fugerent",
          whyNot: {
            "fugiant": "<i>Fugiant</i> follows a present, <i>imperat</i>. <i>Imperāvit</i> is past.",
            "fūgērunt": "That is a fact, “they fled”. An order wants a subjunctive.",
            "fugere": "<i>Ut</i> stands there, and <i>ut</i> takes no infinitive."
          },
          clues: [
            { say: "He gave the order in the past.", eliminates: "fugiant" },
            { say: "Nobody says that they fled.", eliminates: "fūgērunt" }
          ],
          why: "<i>Imperāvit</i> is past, so the clause has the imperfect subjunctive: <i>fugere</i> and <b>-nt</b>, “that they should flee”." },
        { id: "c36-past-2", type: "choice", shuffle: true, gap: true, prompt: "“I <u>asked</u> you (sg.) to come.”" + GAP_PROMPT,
          words: [pr("Tē", "acc", "tū", "you (sg.)"), T(v("rogāvī", "rogō", "I asked")), UTJ(), P(sv("venīrēs", "veniō", "you (sg.) should come"), ".")],
          translation: "I <b>asked</b> you (sg.) to come.",
          options: forms(["rogāvī", "rogō", "rogābō", "rogem"]), answer: "rogāvī",
          whyNot: {
            "rogō": "<i>Rogō</i> is “I ask”. After it stands <i>ut veniās</i>.",
            "rogābō": "“I will ask” would have <i>ut veniās</i> after it.",
            "rogem": "That is “let me ask”, a subjunctive. Nothing leads to it here."
          },
          clues: [
            { say: "Look at the clause: its verb is an imperfect.", eliminates: "rogō" },
            { say: "I did it already. I do not plan it.", eliminates: "rogābō" }
          ],
          why: "<i>Venīrēs</i> is an imperfect subjunctive, and that follows a past main verb: <i>rogāvī</i>, “I asked”." },
        { id: "c36-past-3", type: "choice", shuffle: true, prompt: MOVE("Imperat ut maneam.", "imperāvit"),
          options: forms(["ut manērem", "ut maneam", "ut manēbam", "manēre"]), answer: "ut manērem",
          whyNot: {
            "ut maneam": "That stands after a present. <i>Imperāvit</i> is past.",
            "ut manēbam": "<i>Manēbam</i> is a fact, “I was staying”.",
            "manēre": "The clause stays a clause: <i>ut</i> and a subjunctive."
          },
          clues: [
            { say: "The order was given in the past: something must change.", eliminates: "ut maneam" },
            { say: "It does not tell what I was doing.", eliminates: "ut manēbam" }
          ],
          why: "Past main verb, imperfect subjunctive: <i>manēre</i> and <b>-m</b>. Both sentences say “to stay” in English." },
        { id: "c36-past-4", type: "choice", shuffle: true, prompt: SAYS("Eum monuī nē venīret"),
          options: meanings([["warned", "I warned him not to come"], ["now", "I warn him not to come"], ["hedid", "I warned him, but he came"], ["hewarned", "He warned me not to come"]]), answer: "warned",
          whyNot: {
            now: "“I warn” is <i>moneō</i>. <i>Monuī</i> is its perfect.",
            hedid: "<i>Nē venīret</i> is what I warned him of. It is no fact.",
            hewarned: "<i>Monuī</i> is “I”, and <i>eum</i> is “him”."
          },
          clues: [
            { say: "Look at the ending of <i>monuī</i>: who gives the warning?", eliminates: "hewarned" },
            { say: "When was the warning given? <i>Monuī</i> is a perfect.", eliminates: "now" }
          ],
          why: "<i>Monuī nē</i>, “I warned that … not”, with the imperfect <i>venīret</i>: “that he should not come”, “not to come”." },
        { id: "c36-past-5", type: "choice", shuffle: true, gap: true, prompt: "“I will ask them to <u>stay</u>.”" + GAP_PROMPT,
          words: [pr("Eōs", "acc", "is", "them"), v("rogābō", "rogō", "I will ask"), UTJ(), P(T(sv("maneant", "(re)maneō", "they should stay")), ".")],
          translation: "I will ask them <b>to stay</b>.",
          options: forms(["maneant", "manērent", "manēbunt", "manēre"]), answer: "maneant",
          whyNot: {
            "manērent": "That follows a past main verb. <i>Rogābō</i> is “I will ask”.",
            "manēbunt": "“They will stay” is told as a fact. It is only asked.",
            "manēre": "<i>Ut</i> takes no infinitive."
          },
          clues: [
            { say: "Nothing in the sentence is past.", eliminates: "manērent" },
            { say: "Nobody promises that they will stay.", eliminates: "manēbunt" }
          ],
          why: "A future main verb goes with the present here: <i>rogō</i> or <i>rogābō</i>, then <i>ut maneant</i>. Only a past one changes it." },
        { id: "c36-past-6", type: "choice", shuffle: true, prompt: ORDER("Tacēte!", "Nōs monēbat"),
          options: forms(["ut tacērēmus", "ut taceāmus", "ut tacērētis", "tacēre"]), answer: "ut tacērēmus",
          whyNot: {
            "ut taceāmus": "That stands after <i>monet</i>. <i>Monēbat</i> is past.",
            "ut tacērētis": "That is “you (pl.) should”. The order went to us: <i>nōs</i>.",
            "tacēre": "<i>Moneō</i> has a clause after it, not an infinitive."
          },
          clues: [
            { say: "Who heard the order? <i>Nōs</i> names them.", eliminates: "ut tacērētis" },
            { say: "<i>Monēbat</i> has <b>-bā-</b> in it: which time is that?", eliminates: "ut taceāmus" }
          ],
          why: "<i>Monēbat</i> is an imperfect, a past tense like <i>monuit</i>. So: <i>tacēre</i> and <b>-mus</b>, “that we should be silent”." },
        { id: "c36-past-7", type: "choice", shuffle: true, prompt: BUILD("accēdō, accēdere", "they"),
          options: forms(["accēderent", "accēdant", "accēdēbant", "accēdent"]), answer: "accēderent",
          whyNot: {
            "accēdant": "That is the present subjunctive. It follows <i>imperat</i>.",
            "accēdēbant": "<b>-ēbā-</b> is the sign of the imperfect indicative, a fact.",
            "accēdent": "That is the future, “they will come near”."
          },
          clues: [
            { say: "You need the whole infinitive, with an ending on it.", eliminates: "accēdant" },
            { say: "It tells no fact of the past.", eliminates: "accēdēbant" }
          ],
          why: "The infinitive <i>accēdere</i> and <b>-nt</b>. So it stands after a past verb: <i>imperāvit ut accēderent</i>." },
        { id: "c36-past-8", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [n("Dux", "nom", "dux"), GOES(pr("mihi", "dat", "ego", "me"), "imperō"), v("imperāvit", "imperō", "commanded"), UTJ(), P(T(sv("accēderem", "accēdō", "come (to), approach")), ".")],
          translation: "The leader commanded me to <b>approach</b>.",
          options: meanings([["near", "approach"], ["away", "go away"], ["still", "stay"], ["fast", "run"]]), answer: "near",
          whyNot: {
            away: "“Go away” is <i>discēdō</i>, with <i>dis-</i>, “apart”.",
            still: "“Stay” is <i>maneō</i>.",
            fast: "“Run” is <i>currō</i>."
          },
          clues: [
            { say: "It begins with <i>ad</i>, “to”, not with <i>dis-</i>.", eliminates: "away" },
            { say: "It is a verb of going, not of standing still.", eliminates: "still" }
          ],
          why: "<i>Ad</i>, “to”, and <i>cēdō</i>, “go”: <i>accēdō</i>, “come (to), approach”. English “access” comes from it." },
        { id: "c36-past-9", type: "sentence", shuffle: true, prompt: "Why is the highlighted verb an imperfect subjunctive?",
          words: [GOES(n("Frātrī", "dat", "frāter"), "persuādeō"), v("persuāsit", "persuādeō", "he persuaded"), UTJ(), P(T(sv("discēderet", "discēdō", "he should go away")), ".")],
          translation: "He persuaded his brother <b>to go away</b>.",
          options: meanings([["pastmain", "The main verb is past"], ["earlier", "It happened before the main verb"], ["long", "It went on for a long time"], ["doubt", "Nobody knows if he went"]]), answer: "pastmain",
          whyNot: {
            earlier: "First he was persuaded, then he went. It comes later.",
            long: "Going away is one act. The tense comes from <i>persuāsit</i>.",
            doubt: "After <i>ut</i> an order always has a subjunctive. Its tense has another reason."
          },
          clues: [
            { say: "Which comes first, the persuading or the going?", eliminates: "earlier" },
            { say: "The question is about the tense, not the mood.", eliminates: "doubt" }
          ],
          why: "<i>Persuādet ut discēdat</i>, <i>persuāsit ut discēderet</i>: the clause follows the tense of its main verb." },
        { id: "c36-past-10", type: "choice", shuffle: true, gap: true, prompt: "“She begged us to <u>read</u>.”" + GAP_PROMPT,
          words: [AB("Ā"), AFTER(pr("nōbīs", "abl", "ego", "us"), "ā"), v("petīvit", "petō", "she begged"), UTJ(), P(T(sv("legerēmus", "legō", "we should read")), ".")],
          translation: "She begged us <b>to read</b>.",
          options: forms(["legerēmus", "legāmus", "lēgimus", "legerent"]), answer: "legerēmus",
          whyNot: {
            "legāmus": "That follows <i>petit</i>. <i>Petīvit</i> is past.",
            "lēgimus": "That is a fact, “we have read”.",
            "legerent": "That is “they should read”. She begged us."
          },
          clues: [
            { say: "The ones who were begged are “us”.", eliminates: "legerent" },
            { say: "<i>Petīvit</i> is a perfect.", eliminates: "legāmus" }
          ],
          why: "Past main verb, imperfect subjunctive: <i>legere</i> and <b>-mus</b>. “She sought from us that we should read.”" },
        { id: "c36-past-11", type: "choice", shuffle: true, prompt: LATIN("He commanded me to write."),
          options: forms(["Mihi imperāvit ut scrīberem", "Mihi imperāvit ut scrībam", "Mē imperāvit ut scrīberem", "Mihi imperat ut scrībam"]), answer: "Mihi imperāvit ut scrīberem",
          whyNot: {
            "Mihi imperāvit ut scrībam": "<i>Scrībam</i> follows a present. <i>Imperāvit</i> is past.",
            "Mē imperāvit ut scrīberem": "<i>Imperō</i> has a dative: he gave orders to me.",
            "Mihi imperat ut scrībam": "That is “he commands me to write”, now."
          },
          clues: [
            { say: "He did it in the past: check the main verb.", eliminates: "Mihi imperat ut scrībam" },
            { say: "He gave orders. To whom?", eliminates: "Mē imperāvit ut scrīberem" }
          ],
          why: "<i>Mihi imperāvit</i>, “he gave orders to me”, <i>ut scrīberem</i>, “that I should write”: “to write”." },
        { id: "c36-past-12", type: "choice", shuffle: true, prompt: "“… <i>ut fugerēmus</i>”: what can stand before it?",
          options: forms(["Nōs hortātus est", "Nōs hortātur", "Nōs hortābitur", "Eōs hortātus est"]), answer: "Nōs hortātus est",
          whyNot: {
            "Nōs hortātur": "“He urges us” is a present: <i>ut fugiāmus</i>.",
            "Nōs hortābitur": "“He will urge us” goes with <i>ut fugiāmus</i>.",
            "Eōs hortātus est": "“He urged them” would have <i>ut fugerent</i>."
          },
          clues: [
            { say: "Who must flee? Look at the ending in <b>-mus</b>.", eliminates: "Eōs hortātus est" },
            { say: "The imperfect of the clause needs a past main verb.", eliminates: "Nōs hortātur" }
          ],
          why: "<i>Hortātus est</i>, “he urged”, is the perfect of the deponent <i>hortor</i>. After it stands <i>ut fugerēmus</i>." },
        { id: "c36-past-13", type: "choice", shuffle: true, prompt: SAYS("Eīs dīxī ut tacērent"),
          options: meanings([["itold", "I told them to be silent"], ["saidthat", "I said that they were silent"], ["tellnow", "I tell them to be silent"], ["theytold", "They told me to be silent"]]), answer: "itold",
          whyNot: {
            saidthat: "That is <i>dīxī eōs tacēre</i>, with an accusative and an infinitive.",
            tellnow: "“I tell” is <i>dīcō</i>. <i>Dīxī</i> is its perfect.",
            theytold: "<i>Dīxī</i> is “I told”, and <i>eīs</i> is “them”."
          },
          clues: [
            { say: "Who told it? Look at <i>dīxī</i>.", eliminates: "theytold" },
            { say: "<i>Ut</i> and a subjunctive after <i>dīxī</i>: a fact or an order?", eliminates: "saidthat" }
          ],
          why: "“I told them that they should be silent.” With <i>ut</i>, <i>dīcō</i> gives an order; the perfect <i>dīxī</i> brings <i>tacērent</i>." },
        { id: "c36-past-14", type: "choice", shuffle: true, prompt: MOVE("Rogāvit ut discerēmus.", "rogat"),
          options: forms(["ut discāmus", "ut discerēmus", "ut discimus", "ut discant"]), answer: "ut discāmus",
          whyNot: {
            "ut discerēmus": "That stands after a past verb. <i>Rogat</i> is a present.",
            "ut discimus": "<i>Discimus</i> is a fact, “we are learning”.",
            "ut discant": "That is “they should learn”. The person does not change."
          },
          clues: [
            { say: "The same people must learn as before.", eliminates: "ut discant" },
            { say: "Now the main verb is a present.", eliminates: "ut discerēmus" }
          ],
          why: "“He asked us to learn” becomes “he asks us to learn”. In Latin <i>discerēmus</i> gives way to <i>discāmus</i>." }
      ]
    },

    /* 5 ------------------------------------------------------------------ */
    {
      id: "c36-ways", n: 5, title: "Two Ways to Order", notebook: "c36-asking",
      blurb: "Eōs venīre iubeō and eīs imperō ut veniant.",
      briefing: [
        { mood: "wave", say: "Most verbs of ordering want <i>ut</i>. One old friend does not: <i>iubeō</i> goes with an accusative and an infinitive." },
        { mood: "think", say: "<i>Eōs venīre iubeō</i>, “I order them to come”: that is just like English. <i>Eīs imperō ut veniant</i> says it the other way." },
        { mood: "think", say: "The new verb <i>cōgō</i>, “force”, goes the way of <i>iubeō</i>: <i>eōs venīre cōgō</i>, “I force them to come”." },
        { mood: "point", point: "notebook", say: "The Notebook has the verbs of asking in groups. The last two, <i>iubeō</i> and <i>cōgō</i>, have no <i>ut</i>: an infinitive follows." },
        { mood: "search", say: "So two things must fit the main verb: the person, <i>eōs</i> or <i>eīs</i>, and what follows, an infinitive or <i>ut</i>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "acc", text: "eōs venīre iubeō: I order them to come" },
          { k: "dat", text: "eīs imperō ut veniant: I command them to" },
          { k: "acc", text: "eōs venīre cōgō: I force them to come" },
          { k: "verb", text: "iubeō, cōgō, volō: an infinitive, no ut" },
          { k: "verb", text: "cōgō: drive together, force, compel" }
        ]
      },
      questions: [
        { id: "c36-ways-1", type: "choice", shuffle: true, gap: true, prompt: "“The king orders the soldiers to <u>come</u>.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), n("mīlitēs", "acc", "mīles", { g: "soldiers" }), T(inf("venīre", "veniō", "to come")), P(v("iubet", "iubeō", "orders"), ".")],
          translation: "The king orders the soldiers <b>to come</b>.",
          options: forms(["venīre", "veniant", "ut veniant", "veniunt"]), answer: "venīre",
          whyNot: {
            "veniant": "A bare subjunctive has nothing to hold on to here.",
            "ut veniant": "<i>Ut</i> goes with <i>imperat</i>. <i>Iubet</i> has an infinitive.",
            "veniunt": "That is a fact, “they are coming”."
          },
          clues: [
            { say: "The soldiers have not come yet.", eliminates: "veniunt" },
            { say: "Look at the main verb: it is not <i>imperat</i>.", eliminates: "ut veniant" }
          ],
          why: "<i>Iubeō</i> is the exception: an accusative and an infinitive, <i>mīlitēs venīre</i>, just as English says it." },
        { id: "c36-ways-2", type: "choice", shuffle: true, gap: true, prompt: "“The king <u>orders</u> them to flee.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), pr("eōs", "acc", "is", "them"), inf("fugere", "fugiō", "to flee"), P(T(v("iubet", "iubeō", "orders")), ".")],
          translation: "The king <b>orders</b> them to flee.",
          options: forms(["iubet", "imperat", "persuādet", "hortātur"]), answer: "iubet",
          whyNot: {
            "imperat": "<i>Imperat</i> would have <i>eīs</i> and <i>ut fugiant</i>.",
            "persuādet": "That is “persuades”, with <i>eīs</i> and <i>ut</i>.",
            "hortātur": "That is “urges”. It would have <i>ut fugiant</i> after it."
          },
          clues: [
            { say: "He does not talk them into it.", eliminates: "persuādet" },
            { say: "<i>Eōs</i> is no dative.", eliminates: "imperat" }
          ],
          why: "<i>Eōs fugere</i> is an accusative with an infinitive. Of the verbs of ordering, <i>iubeō</i> goes with that." },
        { id: "c36-ways-3", type: "choice", shuffle: true, prompt: WITH("Eīs imperō ut labōrent.", "iubeō"),
          options: forms(["Eōs labōrāre iubeō", "Eīs labōrāre iubeō", "Eōs iubeō ut labōrent", "Eōs labōrant iubeō"]), answer: "Eōs labōrāre iubeō",
          whyNot: {
            "Eīs labōrāre iubeō": "<i>Iubeō</i> has no dative: “I order them” is <i>eōs</i>.",
            "Eōs iubeō ut labōrent": "<i>Ut</i> goes with <i>imperō</i>. <i>Iubeō</i> has an infinitive.",
            "Eōs labōrant iubeō": "Two facts side by side do not hold together."
          },
          clues: [
            { say: "The clause falls away: one word takes its place.", eliminates: "Eōs iubeō ut labōrent" },
            { say: "The person changes its case too.", eliminates: "Eīs labōrāre iubeō" }
          ],
          why: "Two things change: <i>eīs</i> becomes <i>eōs</i>, and <i>ut labōrent</i> becomes the infinitive <i>labōrāre</i>." },
        { id: "c36-ways-4", type: "choice", shuffle: true, prompt: WITH("Tē manēre iubeō.", "imperō"),
          options: forms(["Tibi imperō ut maneās", "Tē imperō ut maneās", "Tibi imperō manēre", "Tibi imperō ut maneam"]), answer: "Tibi imperō ut maneās",
          whyNot: {
            "Tē imperō ut maneās": "<i>Imperō</i> has a dative: orders are given <b>to</b> you (sg.).",
            "Tibi imperō manēre": "The infinitive goes with <i>iubeō</i>. <i>Imperō</i> has <i>ut</i>.",
            "Tibi imperō ut maneam": "Then I should stay. The order goes to you (sg.)."
          },
          clues: [
            { say: "The one who gets the order must stay.", eliminates: "Tibi imperō ut maneam" },
            { say: "<i>Imperō</i> does not go the way of <i>iubeō</i>.", eliminates: "Tibi imperō manēre" }
          ],
          why: "<i>Tē</i> becomes the dative <i>tibi</i>, and <i>manēre</i> becomes <i>ut maneās</i>. Both say “I order you (sg.) to stay”." },
        { id: "c36-ways-5", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [n("Nēmō", "nom", "nēmō", { g: "no one" }), pr("nōs", "acc", "ego", "us"), T(inf("cōgere", "cōgō", "to drive together, force, compel")), P(v("potest", "possum", "can"), ".")],
          translation: "No one can <b>force</b> us.",
          options: meanings([["compels", "force"], ["thinks", "think"], ["learns", "get to know"], ["takes", "take"]]), answer: "compels",
          whyNot: {
            thinks: "“Think” is <i>cōgitō, cōgitāre</i>, a longer word.",
            learns: "“Get to know” is <i>cognōscō, cognōscere</i>.",
            takes: "“Take” is <i>capiō, capere</i>."
          },
          clues: [
            { say: "It is not <i>cōgitāre</i>: something is missing.", eliminates: "thinks" },
            { say: "It is not <i>capere</i> either: look at the first vowel.", eliminates: "takes" }
          ],
          why: "<i>Co-</i>, “together”, and <i>agō</i>, “drive”: <i>cōgō</i> drives people together, and so it forces them." },
        { id: "c36-ways-6", type: "choice", shuffle: true, gap: true, prompt: "“I force you (sg.) to <u>answer</u>.”" + GAP_PROMPT,
          words: [pr("Tē", "acc", "tū", "you (sg.)"), T(inf("respondēre", "respondeō", "to answer")), P(v("cōgō", "cōgō", "I force"), ".")],
          translation: "I force you (sg.) <b>to answer</b>.",
          options: forms(["respondēre", "respondeās", "respondēs", "respondē"]), answer: "respondēre",
          whyNot: {
            "respondeās": "A bare subjunctive has nothing to hold on to here.",
            "respondēs": "That is a fact, “you (sg.) are answering”.",
            "respondē": "That is the order itself, “answer!”."
          },
          clues: [
            { say: "The sentence tells what I do. It gives no order.", eliminates: "respondē" },
            { say: "Only one verb can tell a fact here, and it is <i>cōgō</i>.", eliminates: "respondēs" }
          ],
          why: "<i>Cōgō</i> goes the way of <i>iubeō</i>: the accusative <i>tē</i> and an infinitive, “I force you (sg.) to answer”." },
        { id: "c36-ways-7", type: "choice", shuffle: true, prompt: SAYS("Labōrāre cōgimur"),
          options: meanings([["wemust", "We are forced to work"], ["weforce", "We force them to work"], ["both", "We work together"], ["theyforce", "They force us to work"]]), answer: "wemust",
          whyNot: {
            weforce: "That is <i>eōs labōrāre cōgimus</i>. The <b>-ur</b> makes it a passive.",
            both: "<i>Cōgimur</i> is a verb, not “together”.",
            theyforce: "That is <i>nōs labōrāre cōgunt</i>. Here “we” is the subject."
          },
          clues: [
            { say: "Look at the end of <i>cōgimur</i>: who is its subject?", eliminates: "theyforce" },
            { say: "Do we force, or does someone force us? See the <b>-ur</b>.", eliminates: "weforce" }
          ],
          why: "<i>Cōgimus</i> is “we force”, <i>cōgimur</i> is “we are forced”. The infinitive stays: “to work”." },
        { id: "c36-ways-8", type: "choice", shuffle: true, gap: true, prompt: "“I <u>command</u> them to go away.”" + GAP_PROMPT,
          words: [GOES(pr("Eīs", "dat", "is", "them"), "imperō"), T(v("imperō", "imperō", "I command")), UTJ(), P(sv("discēdant", "discēdō", "they should go away"), ".")],
          translation: "I <b>command</b> them to go away.",
          options: forms(["imperō", "iubeō", "cōgō", "hortor"]), answer: "imperō",
          whyNot: {
            "iubeō": "<i>Iubeō</i> would have <i>eōs discēdere</i>.",
            "cōgō": "That is “I force”, with <i>eōs discēdere</i>.",
            "hortor": "That is “I urge”, with the accusative <i>eōs</i>."
          },
          clues: [
            { say: "I use words only, no force.", eliminates: "cōgō" },
            { say: "A clause with <i>ut</i> follows, no infinitive.", eliminates: "iubeō" }
          ],
          why: "The dative <i>eīs</i> and the clause <i>ut discēdant</i> both point to <i>imperō</i>. <i>Iubeō</i> has neither." },
        { id: "c36-ways-9", type: "choice", shuffle: true, prompt: LATIN("The leader orders me to come."),
          options: forms(["Dux mē venīre iubet", "Dux mihi venīre iubet", "Dux mē venīre imperat", "Dux mē iubet et veniō"]), answer: "Dux mē venīre iubet",
          whyNot: {
            "Dux mihi venīre iubet": "<i>Iubet</i> has an accusative, <i>mē</i>.",
            "Dux mē venīre imperat": "<i>Imperat</i> would have <i>mihi</i> and <i>ut veniam</i>.",
            "Dux mē iubet et veniō": "That is “the leader orders me, and I come”."
          },
          clues: [
            { say: "Nobody says that I come.", eliminates: "Dux mē iubet et veniō" },
            { say: "This infinitive cannot go with a verb that wants <i>ut</i>.", eliminates: "Dux mē venīre imperat" }
          ],
          why: "<i>Iubet</i>, “he orders”, the accusative <i>mē</i> and the infinitive <i>venīre</i>: here Latin and English go together." },
        { id: "c36-ways-10", type: "choice", shuffle: true, prompt: "<i>Iubeō, cōgō, volō</i>: what can stand with all three?",
          options: forms(["eōs venīre", "eīs ut veniant", "ab eīs ut veniant", "eōs nē veniant"]), answer: "eōs venīre",
          whyNot: {
            "eīs ut veniant": "That is the way of <i>imperō</i>, <i>persuādeō</i> and <i>dīcō</i>.",
            "ab eīs ut veniant": "That is the way of <i>petō</i> and <i>quaerō</i>.",
            "eōs nē veniant": "That is the way of <i>moneō</i>, <i>rogō</i>, <i>ōrō</i>, <i>hortor</i>."
          },
          clues: [
            { say: "None of them seeks something <b>from</b> someone.", eliminates: "ab eīs ut veniant" },
            { say: "None of them is “give orders <b>to</b>”.", eliminates: "eīs ut veniant" }
          ],
          why: "<i>Eōs venīre iubeō, cōgō, volō</i>: “I order, I force, I want them to come”. The other verbs want <i>ut</i>." },
        { id: "c36-ways-11", type: "choice", shuffle: true, prompt: SAYS("Tē discere volō"),
          options: meanings([["mywish", "I want you (sg.) to learn"], ["yourwish", "You (sg.) want to learn"], ["teach", "I want to teach you (sg.)"], ["order", "I order you (sg.) to learn"]]), answer: "mywish",
          whyNot: {
            yourwish: "<i>Volō</i> is “I want”. <i>Tē</i> is no subject of it.",
            teach: "“Teach” is <i>docēre</i>. <i>Discere</i> is “learn”.",
            order: "“I order” is <i>iubeō</i>."
          },
          clues: [
            { say: "Whose wish is it? Look at the ending of <i>volō</i>.", eliminates: "yourwish" },
            { say: "A wish is not an order.", eliminates: "order" }
          ],
          why: "<i>Volō</i> goes the way of <i>iubeō</i>: “I want”, then <i>tē</i>, “you (sg.)”, and the infinitive <i>discere</i>, “to learn”." },
        { id: "c36-ways-12", type: "choice", shuffle: true, gap: true, prompt: "“He forced us to <u>flee</u>.”" + GAP_PROMPT,
          words: [pr("Nōs", "acc", "ego", "us"), T(inf("fugere", "fugiō", "to flee")), P(v("coēgit", "cōgō", "he forced"), ".")],
          translation: "He forced us <b>to flee</b>.",
          options: forms(["fugere", "fugerēmus", "fūgimus", "fūgisse"]), answer: "fugere",
          whyNot: {
            "fugerēmus": "That would need <i>ut</i> and a verb like <i>imperāvit</i>.",
            "fūgimus": "That is a fact of its own, “we fled”.",
            "fūgisse": "“To have fled” is too early: first he forced us."
          },
          clues: [
            { say: "First he forced us, and then came the flight.", eliminates: "fūgisse" },
            { say: "No <i>ut</i> stands in the sentence.", eliminates: "fugerēmus" }
          ],
          why: "<i>Coēgit</i> is the perfect of <i>cōgō</i>. The infinitive does not change with it: <i>nōs fugere cōgit, coēgit</i>." },
        { id: "c36-ways-13", type: "choice", shuffle: true, prompt: LATIN("She forced them to be silent."),
          options: forms(["Eōs tacēre coēgit", "Eīs tacēre coēgit", "Eōs tacēre cōgit", "Tacēre coācta est"]), answer: "Eōs tacēre coēgit",
          whyNot: {
            "Eīs tacēre coēgit": "<i>Cōgō</i> has an accusative: whom did she force?",
            "Eōs tacēre cōgit": "That is “she forces them to be silent”, now.",
            "Tacēre coācta est": "That is “she was forced to be silent”."
          },
          clues: [
            { say: "She did the forcing. Nobody forced her.", eliminates: "Tacēre coācta est" },
            { say: "It is over: “she forced”.", eliminates: "Eōs tacēre cōgit" }
          ],
          why: "<i>Cōgō, cōgere, coēgī, coāctum</i>: <i>coēgit</i> is “she forced”. The person is <i>eōs</i>, the deed <i>tacēre</i>." },
        { id: "c36-ways-14", type: "choice", shuffle: true, gap: true, prompt: "“I order <u>the boys</u> to sit.”" + GAP_PROMPT,
          words: [T(n("Puerōs", "acc", "puer")), inf("sedēre", "sedeō", "to sit"), P(v("iubeō", "iubeō", "I order"), ".")],
          translation: "I order <b>the boys</b> to sit.",
          options: forms(["Puerōs", "Puerīs", "Ā puerīs", "Puerī"]), answer: "Puerōs",
          whyNot: {
            "Puerīs": "The dative goes with <i>imperō</i>: <i>puerīs imperō ut sedeant</i>.",
            "Ā puerīs": "“From the boys” goes with <i>petō</i> or <i>quaerō</i>.",
            "Puerī": "The boys do not order. <i>Iubeō</i> is “I”."
          },
          clues: [
            { say: "The boys get the order.", eliminates: "Puerī" },
            { say: "The main verb is <i>iubeō</i>, not <i>imperō</i>.", eliminates: "Puerīs" }
          ],
          why: "<i>Iubeō</i> has an accusative and an infinitive: <i>puerōs sedēre</i>. With <i>imperō</i> it would be <i>puerīs</i> and <i>ut</i>." }
      ]
    },

    /* 6 ------------------------------------------------------------------ */
    {
      id: "c36-says", n: 6, title: "Says That, Why, or To", notebook: "c36-jussive",
      blurb: "After dīcit: a fact, a question or an order.",
      briefing: [
        { mood: "wave", say: "<i>Dīcit</i> can open three things: a fact, a question or an order. What stands after it tells you which." },
        { mood: "think", say: "A fact has an accusative and an infinitive: <i>dīcit eōs venīre</i>, “he says that they are coming”." },
        { mood: "think", say: "A question has a question word: <i>dīcit cūr veniant</i>, “he says why they are coming”. An order has <i>ut</i>: <i>dīcit ut veniant</i>." },
        { mood: "point", point: "notebook", say: "The question and the order both have a subjunctive. The Notebook has its forms; the little word before them decides." },
        { mood: "search", say: "And a purpose? <i>Venit ut dīcat</i>, “he comes to speak”. <i>Venit</i> gives no order: the clause tells why he comes." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "acc", text: "dīcit eōs venīre: says that they come" },
          { k: "verb", text: "dīcit cūr veniant: says why they come" },
          { k: "verb", text: "eīs dīcit ut veniant: tells them to come" },
          { k: "verb", text: "venit ut dīcat: comes to speak" },
          { k: "verb", text: "rogō does the same: rogō cūr, rogō ut" }
        ]
      },
      questions: [
        { id: "c36-says-1", type: "sentence", shuffle: true, prompt: CLAUSE_PROMPT,
          words: [pr("Eīs", "dat", "is", "them"), v("dīcit", "dīcō", "he tells"), UTJ(), P(T(sv("veniant", "veniō", "they should come")), ".")],
          translation: "He tells them <b>to come</b>.",
          options: says3(), answer: "jnc",
          whyNot: {
            ist: "“He says that …” has an accusative and an infinitive: <i>eōs venīre</i>.",
            iq: "No question word stands there: no “who”, no “why”.",
            purp: "He does not speak in order to come. The clause is what he tells."
          },
          clues: [
            { say: "Look for a “why”, a “who” or a “where”: there is none.", eliminates: "iq" },
            { say: "The highlighted verb is no infinitive.", eliminates: "ist" }
          ],
          why: "“He tells them that they should come”: <i>ut</i> and a subjunctive after a verb of telling make an order." },
        { id: "c36-says-2", type: "choice", shuffle: true, prompt: SAYS("Dīcit eōs venīre"),
          options: meanings([["fact", "He says that they are coming"], ["order", "He tells them to come"], ["reason", "He says why they are coming"], ["both", "He comes and speaks to them"]]), answer: "fact",
          whyNot: {
            order: "An order has <i>ut</i>: <i>eīs dīcit ut veniant</i>.",
            reason: "“Why” is <i>cūr</i>: <i>dīcit cūr veniant</i>.",
            both: "<i>Eōs</i> goes with <i>venīre</i>: they are the ones who come."
          },
          clues: [
            { say: "Look for <i>ut</i>: there is none.", eliminates: "order" },
            { say: "Look for a question word: there is none.", eliminates: "reason" }
          ],
          why: "An accusative and an infinitive after <i>dīcit</i>: “he says them to be coming”, “he says that they are coming”." },
        { id: "c36-says-3", type: "choice", shuffle: true, gap: true, prompt: "“He tells us why they are <u>coming</u>.”" + GAP_PROMPT,
          words: [pr("Nōbīs", "dat", "ego", "us"), v("dīcit", "dīcō", "he tells"), CUR(), P(T(sv("veniant", "veniō", "they are coming")), ".")],
          translation: "He tells us why they are <b>coming</b>.",
          options: forms(["veniant", "veniunt", "venīre", "venīrent"]), answer: "veniant",
          whyNot: {
            "veniunt": "Inside the sentence a question has a subjunctive.",
            "venīre": "The infinitive goes with “that”, not with “why”.",
            "venīrent": "That follows a past verb: <i>dīxit cūr venīrent</i>."
          },
          clues: [
            { say: "The sentence says “why”, not “that”.", eliminates: "venīre" },
            { say: "He tells it now, and they are coming now.", eliminates: "venīrent" }
          ],
          why: "<i>Cūr</i> opens an indirect question, and its verb is a subjunctive. English says it as a plain fact." },
        { id: "c36-says-4", type: "choice", shuffle: true, gap: true, prompt: "“He says that the sailors are <u>going away</u>.”" + GAP_PROMPT,
          words: [v("Dīcit", "dīcō", "he says"), n("nautās", "acc", "nauta"), P(T(inf("discēdere", "discēdō", "to be going away")), ".")],
          translation: "He says that the sailors are <b>going away</b>.",
          options: forms(["discēdere", "discēdunt", "ut discēdant", "discēdant"]), answer: "discēdere",
          whyNot: {
            "discēdunt": "“That they are going away” needs an infinitive after <i>dīcit</i>.",
            "ut discēdant": "That is an order, and the sailors would be <i>nautīs</i>.",
            "discēdant": "A bare subjunctive says neither “that” nor “to”."
          },
          clues: [
            { say: "He tells a fact. He gives no order.", eliminates: "ut discēdant" },
            { say: "<i>Nautās</i> cannot be the subject of a verb in <b>-unt</b>.", eliminates: "discēdunt" }
          ],
          why: "A fact after <i>dīcit</i>: the accusative <i>nautās</i> and the infinitive <i>discēdere</i>. No word for “that”." },
        { id: "c36-says-5", type: "choice", shuffle: true, prompt: LATIN("He tells the boys to come."),
          options: forms(["Puerīs dīcit ut veniant", "Dīcit puerōs venīre", "Puerīs dīcit cūr veniant", "Puerī dīcunt ut veniat"]), answer: "Puerīs dīcit ut veniant",
          whyNot: {
            "Dīcit puerōs venīre": "That is “he says that the boys are coming”.",
            "Puerīs dīcit cūr veniant": "That is “he tells the boys why they are coming”.",
            "Puerī dīcunt ut veniat": "Then the boys would tell him to come."
          },
          clues: [
            { say: "One man tells it, and the boys hear it.", eliminates: "Puerī dīcunt ut veniat" },
            { say: "It is an order. It tells no fact about the boys.", eliminates: "Dīcit puerōs venīre" }
          ],
          why: "“To” is <i>ut</i> with a subjunctive here. The ones who hear the order are a dative, <i>puerīs</i>." },
        { id: "c36-says-6", type: "sentence", shuffle: true, prompt: CLAUSE_PROMPT,
          words: [pr("Tē", "acc", "tū", "you (sg.)"), v("rogō", "rogō", "I ask"), pr("quid", "acc", "quis", "what"), P(T(sv("legās", "legō", "you (sg.) are reading")), ".")],
          translation: "I ask you (sg.) what you are <b>reading</b>.",
          options: says3(), answer: "iq",
          whyNot: {
            ist: "“That” would have an infinitive after it, <i>legere</i>.",
            jnc: "“I ask you (sg.) to read” would have <i>ut</i>.",
            purp: "The clause does not tell why I ask. It is what I ask."
          },
          clues: [
            { say: "What opens the clause? It is not <i>ut</i>.", eliminates: "jnc" },
            { say: "The highlighted verb is no infinitive.", eliminates: "ist" }
          ],
          why: "<i>Quid</i> is a question word. “What are you (sg.) reading?” now stands inside a sentence, with a subjunctive." },
        { id: "c36-says-7", type: "sentence", shuffle: true, prompt: CLAUSE_PROMPT,
          words: [pr("Tē", "acc", "tū", "you (sg.)"), v("rogō", "rogō", "I ask"), UTJ(), pr("hoc", "acc", "hic", "this"), P(T(sv("faciās", "faciō", "you (sg.) should do")), ".")],
          translation: "I ask you (sg.) <b>to do</b> this.",
          options: says3(), answer: "jnc",
          whyNot: {
            ist: "A fact would have the infinitive <i>facere</i>.",
            iq: "<i>Hoc</i> is “this”. “What” would be <i>quid</i>.",
            purp: "I do not ask in order to do it. The clause is what I ask for."
          },
          clues: [
            { say: "“This” is no question word.", eliminates: "iq" },
            { say: "The clause tells what I ask for, not why I ask.", eliminates: "purp" }
          ],
          why: "<i>Rogō quid</i> asks a question, <i>rogō ut</i> asks for a deed: “that you (sg.) should do this”." },
        { id: "c36-says-8", type: "sentence", shuffle: true, prompt: CLAUSE_PROMPT,
          words: [v("Venit", "veniō", "he is coming"), UT(), pr("tē", "acc", "tū", "you (sg.)"), P(T(sv("moneat", "moneō", "he may warn")), ".")],
          translation: "He is coming <b>to warn</b> you (sg.).",
          options: says3(), answer: "purp",
          whyNot: {
            ist: "<i>Venit</i> says nothing, and no infinitive follows.",
            iq: "No question word opens the clause.",
            jnc: "<i>Venit</i> gives no order. The clause tells why he is coming."
          },
          clues: [
            { say: "The main verb is no word of saying or asking.", eliminates: "jnc" },
            { say: "No “who” and no “why” opens the clause.", eliminates: "iq" }
          ],
          why: "Why is he coming? “So that he may warn you (sg.).” After a verb that orders nothing, <i>ut</i> tells the purpose." },
        { id: "c36-says-9", type: "choice", shuffle: true, gap: true, prompt: "“She tells us <u>where</u> they are.” Which word fills the gap?",
          words: [pr("Nōbīs", "dat", "ego", "us"), v("dīcit", "dīcō", "she tells"), T(UBI()), P(sv("sint", "sum", "they are"), ".")],
          translation: "She tells us <b>where</b> they are.",
          options: forms(["ubi", "ut", "nē", "quandō"]), answer: "ubi",
          whyNot: {
            "ut": "Then she would give an order: “that they should be”.",
            "nē": "Then she would give an order that says “not”.",
            "quandō": "<i>Quandō</i> asks “when”."
          },
          clues: [
            { say: "She gives no order. She answers a question.", eliminates: "ut" },
            { say: "It asks for a place, not for a time.", eliminates: "quandō" }
          ],
          why: "“Where are they?” stands inside the sentence now: <i>ubi</i> and the subjunctive <i>sint</i>." },
        { id: "c36-says-10", type: "choice", shuffle: true, gap: true, prompt: "“She tells us <u>not to</u> run.” Which word fills the gap?",
          words: [pr("Nōbīs", "dat", "ego", "us"), v("dīcit", "dīcō", "she tells"), T(NEJ()), P(sv("currāmus", "currō", "we should run"), ".")],
          translation: "She tells us <b>not to</b> run.",
          options: forms(["nē", "ut", "cūr", "nōn"]), answer: "nē",
          whyNot: {
            "ut": "Then she tells us to run. The “not” is missing.",
            "cūr": "Then she tells us why we are running.",
            "nōn": "<i>Nōn</i> opens no clause."
          },
          clues: [
            { say: "She gives no reason. It is an order.", eliminates: "cūr" },
            { say: "The order says “not”.", eliminates: "ut" }
          ],
          why: "An order after <i>dīcit</i>, with a “not” in it: <i>nē</i> and the subjunctive <i>currāmus</i>." },
        { id: "c36-says-11", type: "choice", shuffle: true, prompt: ORDER("Puer currit.", "Dīcit"),
          options: forms(["puerum currere", "ut puer currat", "cūr puer currat", "puer currere"]), answer: "puerum currere",
          whyNot: {
            "ut puer currat": "That makes an order of it: “that the boy should run”.",
            "cūr puer currat": "That is “why the boy is running”. Nobody asked.",
            "puer currere": "The subject of an infinitive is an accusative."
          },
          clues: [
            { say: "It is a fact, no question.", eliminates: "cūr puer currat" },
            { say: "It is a fact, no order.", eliminates: "ut puer currat" }
          ],
          why: "“The boy is running” is a fact. After <i>dīcit</i> its subject becomes an accusative and its verb an infinitive." },
        { id: "c36-says-12", type: "choice", shuffle: true, prompt: ORDER("Curre!", "Puerō dīcit"),
          options: forms(["ut currat", "eum currere", "cūr currat", "ut currit"]), answer: "ut currat",
          whyNot: {
            "eum currere": "That tells a fact: “that he is running”.",
            "cūr currat": "That is “why he is running”.",
            "ut currit": "<i>Currit</i> is a fact. An order wants a subjunctive."
          },
          clues: [
            { say: "<i>Curre!</i> is an order, no fact.", eliminates: "eum currere" },
            { say: "Nobody asks for a reason.", eliminates: "cūr currat" }
          ],
          why: "“Run!” is an order. After <i>puerō dīcit</i> it becomes <i>ut</i> and a subjunctive: “tells the boy to run”." },
        { id: "c36-says-13", type: "choice", shuffle: true, prompt: ORDER("Cūr curris?", "Mē rogat"),
          options: forms(["cūr curram", "cūr currō", "ut curram", "mē currere"]), answer: "cūr curram",
          whyNot: {
            "cūr currō": "Inside the sentence the question has a subjunctive.",
            "ut curram": "That is “asks me to run”. It was a question.",
            "mē currere": "That is “that I am running”, a fact."
          },
          clues: [
            { say: "It was a question. The question word stays.", eliminates: "ut curram" },
            { say: "Nobody tells a fact here.", eliminates: "mē currere" }
          ],
          why: "“Why are you (sg.) running?” becomes “he asks me why I am running”: <i>cūr</i> stays, the verb turns subjunctive." },
        { id: "c36-says-14", type: "choice", shuffle: true, prompt: "Which of these sentences holds an order?",
          options: forms(["Dīcō ut veniās", "Dīcō tē venīre", "Dīcō cūr veniās", "Dīcō quandō veniās"]), answer: "Dīcō ut veniās",
          whyNot: {
            "Dīcō tē venīre": "“I say that you (sg.) are coming”: that is a fact.",
            "Dīcō cūr veniās": "“I say why you (sg.) are coming”: a question word opens it.",
            "Dīcō quandō veniās": "“I say when you (sg.) are coming”: a question word opens it."
          },
          clues: [
            { say: "An infinitive after <i>dīcō</i> tells a fact.", eliminates: "Dīcō tē venīre" },
            { say: "<i>Cūr</i> asks for a reason.", eliminates: "Dīcō cūr veniās" }
          ],
          why: "“I tell you (sg.) to come”: only <i>ut</i> (or <i>nē</i>) after a verb of saying makes an order." }
      ]
    },

    /* 7 ------------------------------------------------------------------ */
    {
      id: "c36-which", n: 7, title: "Which ut Is It?", notebook: "c36-jussive",
      blurb: "An order, a purpose, a result, or “as”.",
      briefing: [
        { mood: "wave", say: "You know <i>ut</i> four times over now: an order, a purpose, a result and “as”. Three questions find out which it is." },
        { mood: "think", say: "First: is the verb after it an indicative? Then <i>ut</i> is “as” or “when”: <i>ut dīcit</i>, “as he says”." },
        { mood: "think", say: "Second: does a “so” stand before it, such as <i>tam</i>, <i>ita</i> or <i>tantus</i>? Then a result follows: “so good that …”." },
        { mood: "think", say: "Third: does the main verb order, ask or beg? Then the clause is the order. If not, it is a purpose: “in order to”." },
        { mood: "point", point: "notebook", say: "An order, a purpose and a result have the same forms, those in the Notebook. The words before <i>ut</i> tell them apart." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "imperat ut …: an order, tells … to" },
          { k: "verb", text: "venit ut …: a purpose, in order to" },
          { k: "verb", text: "tam bonus est ut …: a result, so … that" },
          { k: "verb", text: "ut dīcit: as he says, a fact" },
          { k: "verb", text: "“not”: nē, but ut nōn in a result" }
        ]
      },
      questions: [
        { id: "c36-which-1", type: "sentence", shuffle: true, prompt: CLAUSE_PROMPT,
          words: [n("Cōnsulem", "acc", "cōnsul"), v("ōrāmus", "ōrō", "we beg"), UTJ(), P(T(sv("maneat", "(re)maneō", "he should stay")), ".")],
          translation: "We beg the consul <b>to stay</b>.",
          options: uts4(), answer: "jnc",
          whyNot: {
            purp: "The clause does not tell why we beg. It is what we beg for.",
            res: "No “so” stands before <i>ut</i>.",
            fact: "“As he stays” would have the indicative <i>manet</i>."
          },
          clues: [
            { say: "Is there a “so” before <i>ut</i>? No.", eliminates: "res" },
            { say: "<i>Maneat</i> is no indicative.", eliminates: "fact" }
          ],
          why: "<i>Ōrāmus</i> begs for something, and the clause is that thing: “that he should stay”. A jussive noun clause." },
        { id: "c36-which-2", type: "sentence", shuffle: true, prompt: CLAUSE_PROMPT,
          words: [v("Currit", "currō", "she runs"), UT(), n("mātrem", "acc", "māter"), P(T(sv("videat", "videō", "she may see")), ".")],
          translation: "She runs <b>to see</b> her mother.",
          options: uts4(), answer: "purp",
          whyNot: {
            jnc: "<i>Currit</i> orders nothing and asks for nothing.",
            res: "No “so” stands before <i>ut</i>.",
            fact: "“As she sees” would have the indicative <i>videt</i>."
          },
          clues: [
            { say: "The main verb is a verb of going, not of asking.", eliminates: "jnc" },
            { say: "She has not seen her mother yet.", eliminates: "fact" }
          ],
          why: "Why does she run? “So that she may see her mother.” The clause gives her aim: a purpose." },
        { id: "c36-which-3", type: "sentence", shuffle: true, prompt: CLAUSE_PROMPT,
          words: [TAM("Tam"), ADV("diū", "diū", "long, for a long time"), v("dīcit", "dīcō", "he speaks"), UTR(), n("omnēs", "nom", "omnis"), P(T(sv("dormiant", "dormiō", "sleep")), ".")],
          translation: "He speaks for so long that all <b>sleep</b>.",
          options: uts4(), answer: "res",
          whyNot: {
            jnc: "<i>Dīcit</i> is “he speaks” here. He gives no order.",
            purp: "It is not his aim. It is what comes of his speaking.",
            fact: "“As they sleep” would have the indicative <i>dormiunt</i>."
          },
          clues: [
            { say: "Look at the first word of the sentence.", eliminates: "purp" },
            { say: "Nobody gets an order: he only speaks.", eliminates: "jnc" }
          ],
          why: "<i>Tam diū</i>, “for so long”, promises a result: “… that all sleep”. A sign word stands before nearly every one." },
        { id: "c36-which-4", type: "sentence", shuffle: true, prompt: CLAUSE_PROMPT,
          words: [UTAS(), n("poēta", "nom", "poēta"), P(T(v("scrībit", "scrībō", "writes")), ","), n("vīta", "nom", "vīta"), pr("brevis", "nom", "brevis", "short"), P(v("est", "sum", "is"), ".")],
          translation: "As the poet <b>writes</b>, life is short.",
          options: uts4(), answer: "fact",
          whyNot: {
            jnc: "Nobody is asked for anything, and <i>scrībit</i> is no subjunctive.",
            purp: "“So that he may write” would have <i>scrībat</i>.",
            res: "“So … that” would have a sign word and <i>scrībat</i>."
          },
          clues: [
            { say: "No main verb of asking leads to this <i>ut</i>.", eliminates: "jnc" },
            { say: "He does write: it is no aim.", eliminates: "purp" }
          ],
          why: "<i>Scrībit</i> is an indicative. With an indicative <i>ut</i> is “as” (or “when”): “as the poet writes”." },
        { id: "c36-which-5", type: "choice", shuffle: true, prompt: SAYS("Hoc dīcit ut tē iuvet"),
          options: meanings([["aim", "He says this to help you (sg.)"], ["order", "He tells you (sg.) to help him"], ["fact", "He says that he helps you (sg.)"], ["asks", "He asks if this helps you (sg.)"]]), answer: "aim",
          whyNot: {
            order: "Then <i>tē</i> would be <i>tibi</i>, and the verb <i>iuvēs</i>.",
            fact: "A fact after <i>dīcit</i> has an infinitive, <i>iuvāre</i>.",
            asks: "<i>Dīcit</i> is “he says”. No question word follows."
          },
          clues: [
            { say: "What he says is <i>hoc</i>. So the clause is something else.", eliminates: "order" },
            { say: "<i>Iuvet</i> is no infinitive.", eliminates: "fact" }
          ],
          why: "<i>Hoc</i> is what he says. The clause tells why he says it: “so that he may help you (sg.)”. A purpose." },
        { id: "c36-which-6", type: "sentence", shuffle: true, prompt: CLAUSE_PROMPT,
          words: [iv("Cūrā", "cūrō", "take care!"), UTJ(), P(T(sv("valeās", "valeō", "you (sg.) should be well")), "!")],
          translation: "Take care <b>to be well</b>!",
          options: uts4(), answer: "jnc",
          whyNot: {
            purp: "The clause is the thing to take care of, not the reason for it.",
            res: "No “so” stands before <i>ut</i>.",
            fact: "“As you (sg.) are well” would have <i>valēs</i>."
          },
          clues: [
            { say: "<i>Valeās</i> is no indicative.", eliminates: "fact" },
            { say: "Take care of what? The clause is the answer.", eliminates: "purp" }
          ],
          why: "“Take care that you (sg.) should be well”: the clause is the object of <i>cūrā</i>. Romans ended their letters this way." },
        { id: "c36-which-7", type: "choice", shuffle: true, gap: true, prompt: "“She is so brave that she is <u>not</u> afraid.”" + GAP_PROMPT,
          words: [TAM("Tam"), pr("fortis", "nom", "fortis", "brave"), v("est", "sum", "she is"), UTR(), T(NON()), P(sv("timeat", "timeō", "she is afraid"), ".")],
          translation: "She is so brave that she is <b>not</b> afraid.",
          options: forms(["nōn", "nē", "nihil", "nēmō"]), answer: "nōn",
          whyNot: {
            "nē": "<i>Nē</i> says the “not” of an order or a purpose. This is a result.",
            "nihil": "<i>Nihil</i> is “nothing”: “that she fears nothing”.",
            "nēmō": "<i>Nēmō</i> is “no one”: “that no one is afraid”."
          },
          clues: [
            { say: "She is still the subject.", eliminates: "nēmō" },
            { say: "<i>Tam</i> promises a result, not an order.", eliminates: "nē" }
          ],
          why: "A result says “not” with <i>ut nōn</i>. An order and a purpose say it with <i>nē</i>, and <i>ut</i> falls away." },
        { id: "c36-which-8", type: "choice", shuffle: true, prompt: "Where does <i>ut nōn</i> stand?",
          options: meanings([["inres", "In a result: “so … that … not”"], ["inord", "In an order: “tells them not to”"], ["inaim", "In a purpose: “so as not to”"], ["inas", "In a question: “why … not”"]]), answer: "inres",
          whyNot: {
            inord: "An order says it with <i>nē</i>: <i>imperat nē veniant</i>.",
            inaim: "A purpose says it with <i>nē</i>: <i>fugit nē capiātur</i>.",
            inas: "“Why … not” is <i>cūr nōn</i>."
          },
          clues: [
            { say: "The “not to” of an order is one word.", eliminates: "inord" },
            { say: "A question has a question word.", eliminates: "inas" }
          ],
          why: "<i>Tam bonus est ut nōn timeat</i>: only the result keeps <i>ut</i> and adds <i>nōn</i>." },
        { id: "c36-which-9", type: "choice", shuffle: true, prompt: "Which word promises that a result will follow with <i>ut</i>?",
          options: forms(["tam", "imperat", "rogat", "venit"]), answer: "tam",
          whyNot: {
            "imperat": "After “he commands” the clause is the order.",
            "rogat": "After “he asks” the clause is the thing asked for.",
            "venit": "After “he comes” the clause tells his purpose."
          },
          clues: [
            { say: "After a verb of asking stands what is asked for.", eliminates: "rogat" },
            { say: "After a verb of going stands an aim.", eliminates: "venit" }
          ],
          why: "“So” calls for a “that”: <i>tam, ita, sīc, tantus</i> look forward to a result." },
        { id: "c36-which-10", type: "sentence", shuffle: true, prompt: CLAUSE_PROMPT,
          words: [v("Veniunt", "veniō", "they are coming"), UT(), pr("nōs", "acc", "ego", "us"), P(T(sv("rogent", "rogō", "they may ask")), ".")],
          translation: "They are coming <b>to ask</b> us.",
          options: uts4(), answer: "purp",
          whyNot: {
            jnc: "The asking is in the clause itself. The main verb is <i>veniunt</i>.",
            res: "No “so” stands before <i>ut</i>.",
            fact: "“As they ask” would have the indicative <i>rogant</i>."
          },
          clues: [
            { say: "Look at the main verb: does it ask for anything?", eliminates: "jnc" },
            { say: "They have not asked yet.", eliminates: "fact" }
          ],
          why: "The main verb decides, and <i>veniunt</i> is “they are coming”. Why? “So that they may ask us.” A purpose." },
        { id: "c36-which-11", type: "sentence", shuffle: true, prompt: CLAUSE_PROMPT,
          words: [pr("Eum", "acc", "is", "him"), v("rogant", "rogō", "they ask"), UTJ(), pr("nōs", "acc", "ego", "us"), P(T(sv("doceat", "doceō", "he should teach")), ".")],
          translation: "They ask him <b>to teach</b> us.",
          options: uts4(), answer: "jnc",
          whyNot: {
            purp: "The clause is what they ask for, not why they ask.",
            res: "No “so” stands before <i>ut</i>.",
            fact: "“As he teaches us” would have the indicative <i>docet</i>."
          },
          clues: [
            { say: "There is no <i>tam</i> and no <i>ita</i>.", eliminates: "res" },
            { say: "He does not teach us yet: look at the vowel.", eliminates: "fact" }
          ],
          why: "The main verb is <i>rogant</i>, “they ask”, and the clause is the thing they ask for: “that he should teach us”." },
        { id: "c36-which-12", type: "choice", shuffle: true, prompt: SAYS("Ut vidēs, labōrāmus"),
          options: meanings([["asyou", "As you (sg.) see, we are working"], ["aim", "We work so that you (sg.) may see"], ["order", "We ask you (sg.) to see the work"], ["wesee", "As we see, you (sg.) are working"]]), answer: "asyou",
          whyNot: {
            aim: "A purpose would have the subjunctive <i>videās</i>.",
            order: "Nobody asks for anything: both verbs tell facts.",
            wesee: "<i>Vidēs</i> is “you (sg.)”, and <i>labōrāmus</i> is “we”."
          },
          clues: [
            { say: "Who sees? Look at the ending of <i>vidēs</i>.", eliminates: "wesee" },
            { say: "<i>Vidēs</i> is an indicative.", eliminates: "aim" }
          ],
          why: "With an indicative, <i>ut</i> is “as”. Both verbs tell facts: you (sg.) see, and we are working." },
        { id: "c36-which-13", type: "sentence", shuffle: true, prompt: CLAUSE_PROMPT,
          words: [ITA("Ita"), v("vīvit", "vīvō", "he lives"), UTR(), n("nēmō", "nom", "nēmō", { g: "no one" }), pr("eum", "acc", "is", "him"), P(T(sv("timeat", "timeō", "fears")), ".")],
          translation: "He lives in such a way that no one <b>fears</b> him.",
          options: uts4(), answer: "res",
          whyNot: {
            jnc: "<i>Vīvit</i> orders nothing and asks for nothing.",
            purp: "It is not told as his aim. It is what comes of his life.",
            fact: "“As no one fears him” would have the indicative <i>timet</i>."
          },
          clues: [
            { say: "<i>Vīvit</i> is no verb of asking.", eliminates: "jnc" },
            { say: "Look at the first word: what does it promise?", eliminates: "purp" }
          ],
          why: "<i>Ita</i>, “so, in such a way”, promises a result: “… that no one fears him”." },
        { id: "c36-which-14", type: "choice", shuffle: true, prompt: LATIN("I am coming to ask you (sg.)."),
          options: forms(["Veniō ut tē rogem", "Tē rogō ut veniās", "Veniō et tē rogō", "Tē rogō cūr veniās"]), answer: "Veniō ut tē rogem",
          whyNot: {
            "Tē rogō ut veniās": "That is “I ask you (sg.) to come”.",
            "Veniō et tē rogō": "That is “I am coming, and I ask you (sg.)”.",
            "Tē rogō cūr veniās": "That is “I ask you (sg.) why you are coming”."
          },
          clues: [
            { say: "I am the one who comes, not you (sg.).", eliminates: "Tē rogō ut veniās" },
            { say: "The asking is an aim. It is not told as a fact.", eliminates: "Veniō et tē rogō" }
          ],
          why: "The main verb is “I am coming”, <i>veniō</i>. The clause tells why: <i>ut tē rogem</i>, “so that I may ask you (sg.)”." }
      ]
    },

    /* 8 ------------------------------------------------------------------ */
    {
      id: "c36-fio", n: 8, title: "Become, Happen, Be Made", notebook: "c36-fio-indicative",
      blurb: "Fīō, the passive of faciō: fīō, fīs, fit.",
      briefing: [
        { mood: "wave", say: "<i>Faciō</i> is “make, do”. For “be made, be done” Latin has another verb, <i>fīō</i>. And a thing that is made “becomes” or “happens”." },
        { mood: "think", say: "So one form has several English verbs: <i>fit</i> is “he becomes”, “it is made”, “it is done” or “it happens”." },
        { mood: "point", point: "notebook", say: "The Notebook has the row: <i>fīō, fīs, fit, fīmus, fītis, fīunt</i>. It goes like <i>audiō</i>. Only <i>fit</i> has a short <b>i</b>." },
        { mood: "think", say: "“Become” links two nominatives, as “is” does: <i>Puer vir fit</i>, “The boy becomes a man”. There is no accusative." },
        { mood: "search", say: "A deponent has passive forms and an active meaning. <i>Fīō</i> is the other way round: active forms, passive meaning." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "fīō, fīs, fit, fīmus, fītis, fīunt" },
          { k: "verb", text: "fit: he becomes, it is made, it happens" },
          { k: "verb", text: "facit: he makes; fit: it is made" },
          { k: "nom", text: "puer vir fit: two nominatives" },
          { k: "verb", text: "active forms, passive meaning" }
        ]
      },
      questions: [
        { id: "c36-fio-1", type: "choice", shuffle: true, gap: true, prompt: "“The boy <u>becomes</u> a man.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), n("vir", "nom", "vir"), P(T(v("fit", "fīō", "becomes")), ".")],
          translation: "The boy <b>becomes</b> a man.",
          options: forms(["fit", "facit", "fīunt", "fierī"]), answer: "fit",
          whyNot: {
            "facit": "<i>Facit</i> is “he makes”, and it would need an object.",
            "fīunt": "That is “they become”. The boy is one.",
            "fierī": "That is “to become”. The sentence needs a verb with a person."
          },
          clues: [
            { say: "The boy is one person.", eliminates: "fīunt" },
            { say: "He does not make a man: he turns into one.", eliminates: "facit" }
          ],
          why: "<i>Fit</i> is “he becomes”. It links <i>puer</i> and <i>vir</i>, both nominatives, as “is” would." },
        { id: "c36-fio-2", type: "choice", shuffle: true, gap: true, prompt: "“The girl becomes a <u>queen</u>.”" + GAP_PROMPT,
          words: [n("Puella", "nom", "puella"), T(n("rēgīna", "nom", "rēgīna")), P(v("fit", "fīō", "becomes"), ".")],
          translation: "The girl becomes a <b>queen</b>.",
          options: forms(["rēgīna", "rēgīnam", "rēgīnae", "rēgīnā"]), answer: "rēgīna",
          whyNot: {
            "rēgīnam": "“Become” has no object. It links, as “is” does.",
            "rēgīnae": "That is “of the queen” or “to the queen”, or “queens”.",
            "rēgīnā": "The long <b>-ā</b> makes it an ablative: “from the queen”."
          },
          clues: [
            { say: "She does nothing to a queen: she is one now.", eliminates: "rēgīnam" },
            { say: "It is no “of” and no “to”.", eliminates: "rēgīnae" }
          ],
          why: "The girl and the queen are one person, so both stand in the nominative: <i>puella rēgīna fit</i>." },
        { id: "c36-fio-3", type: "choice", shuffle: true, prompt: SAYS("Quid hīc fit?"),
          options: meanings([["event", "What is happening here?"], ["deed", "What is he making here?"], ["person", "Who comes to us here?"], ["past", "What did he make here?"]]), answer: "event",
          whyNot: {
            deed: "That is <i>quid hīc facit?</i>, with the active verb.",
            person: "“Who” is <i>quis</i>, and “comes” is <i>venit</i>.",
            past: "That is <i>quid hīc fēcit?</i>"
          },
          clues: [
            { say: "<i>Quid</i> asks for a thing, not for a person.", eliminates: "person" },
            { say: "Nobody is named who does it: the verb is not <i>facit</i>.", eliminates: "deed" }
          ],
          why: "<i>Quid</i> is the subject: “what is being done here?”, and in plain English “what is happening here?”." },
        { id: "c36-fio-4", type: "choice", shuffle: true, prompt: SAYSEN("fīō", "we become"),
          options: forms(["fīmus", "fīunt", "fītis", "fīs"]), answer: "fīmus",
          whyNot: {
            "fīunt": "That is “they become”.",
            "fītis": "That is “you (pl.) become”.",
            "fīs": "That is “you (sg.) become”."
          },
          clues: [
            { say: "It is more than one person.", eliminates: "fīs" },
            { say: "I am one of them.", eliminates: "fīunt" }
          ],
          why: "The stem is <i>fī-</i>, and “we” is <b>-mus</b>: <i>fīmus</i>, as <i>audīmus</i>." },
        { id: "c36-fio-5", type: "choice", shuffle: true, prompt: SAYSEN("fīō", "they are made"),
          options: forms(["fīunt", "faciunt", "fīmus", "fit"]), answer: "fīunt",
          whyNot: {
            "faciunt": "That is “they make”, and it is a form of <i>faciō</i>.",
            "fīmus": "That is “we are made”.",
            "fit": "That is “it is made”: one thing only."
          },
          clues: [
            { say: "They do not make anything. They are made.", eliminates: "faciunt" },
            { say: "It is more than one thing.", eliminates: "fit" }
          ],
          why: "<i>Faciunt</i> is “they make”, <i>fīunt</i> “they are made”. The passive sits in the verb, not in the ending." },
        { id: "c36-fio-6", type: "choice", shuffle: true, prompt: WITH("Nauta nāvem facit.", "fit"),
          options: forms(["Nāvis ā nautā fit", "Nāvem ā nautā fit", "Nauta nāvis fit", "Nāvis ā nautā facit"]), answer: "Nāvis ā nautā fit",
          whyNot: {
            "Nāvem ā nautā fit": "The ship is the subject now: a nominative.",
            "Nauta nāvis fit": "That is “the sailor becomes a ship”!",
            "Nāvis ā nautā facit": "<i>Facit</i> is “makes”. The ship makes nothing."
          },
          clues: [
            { say: "The sailor must not turn into a ship.", eliminates: "Nauta nāvis fit" },
            { say: "The verb that you need is not <i>facit</i>.", eliminates: "Nāvis ā nautā facit" }
          ],
          why: "“The sailor makes the ship” turns into “the ship is made by the sailor”: <i>ā</i> with the person, and <i>fit</i>." },
        { id: "c36-fio-7", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [pr("Multa", "nom", "multus", "many things"), IN("in", "in"), AFTER(n("urbe", "abl", "urbs"), "in"), P(T(v("fīunt", "fīō", "occur, happen; become; be made, be done")), ".")],
          translation: "Many things <b>happen</b> in the city.",
          options: meanings([["occurs", "happen"], ["makes", "make"], ["stays", "stay"], ["starts", "begin"]]), answer: "occurs",
          whyNot: {
            makes: "“Make” is <i>faciunt</i>, the active verb.",
            stays: "“Stay” is <i>manent</i>.",
            starts: "“Begin” is <i>incipiunt</i>."
          },
          clues: [
            { say: "The things do nothing themselves: the verb is not <i>faciunt</i>.", eliminates: "makes" },
            { say: "It tells of events, not of things that keep still.", eliminates: "stays" }
          ],
          why: "“Many things are done in the city”: that is what we mean when we say that they happen." },
        { id: "c36-fio-8", type: "choice", shuffle: true, prompt: "What is odd about <i>fīō, fīs, fit</i>?",
          options: meanings([["actpas", "Active forms, passive meaning"], ["pasact", "Passive forms, active meaning"], ["nopers", "It has no persons"], ["nopres", "It has no present"]]), answer: "actpas",
          whyNot: {
            pasact: "That is a deponent, such as <i>hortor</i>.",
            nopers: "It has all six: <i>fīō, fīs, fit, fīmus, fītis, fīunt</i>.",
            nopres: "<i>Fīō, fīs, fit</i> is its present."
          },
          clues: [
            { say: "Its endings are those of <i>audiō</i>, not of <i>hortor</i>.", eliminates: "pasact" },
            { say: "“I become, you (sg.) become, he becomes”: count them.", eliminates: "nopers" }
          ],
          why: "<i>Fit</i> ends like <i>audit</i>, but it says “it is made”. It is a deponent turned round." },
        { id: "c36-fio-9", type: "choice", shuffle: true, gap: true, prompt: "“Today you (sg.) <u>become</u> my friend.”" + GAP_PROMPT,
          words: [x("Hodiē", "hodiē", "today"), n("amīcus", "nom", "amīcus"), A(pr("meus", "nom", "meus", "my"), "amīcus"), P(T(v("fīs", "fīō", "you (sg.) become")), ".")],
          translation: "Today you (sg.) <b>become</b> my friend.",
          options: forms(["fīs", "facis", "fit", "fītis"]), answer: "fīs",
          whyNot: {
            "facis": "“You (sg.) make” would need an object, <i>amīcum</i>.",
            "fit": "That is “he / she / it becomes”.",
            "fītis": "That is “you (pl.) become”."
          },
          clues: [
            { say: "<i>Amīcus</i> is no object.", eliminates: "facis" },
            { say: "It is said to one person.", eliminates: "fītis" }
          ],
          why: "<i>Fīs</i> is “you (sg.) become”, and <i>amīcus</i> is a nominative: it names what “you” turn into." },
        { id: "c36-fio-10", type: "choice", shuffle: true, prompt: LATIN("I am becoming a poet."),
          options: forms(["Poēta fīō", "Poētam fīō", "Poētam faciō", "Poēta fit"]), answer: "Poēta fīō",
          whyNot: {
            "Poētam fīō": "“Become” has no object. It links two nominatives.",
            "Poētam faciō": "That is “I am making a poet”.",
            "Poēta fit": "That is “he is becoming a poet”."
          },
          clues: [
            { say: "I turn into one. I do not make one.", eliminates: "Poētam faciō" },
            { say: "Look at the ending: is it “I”?", eliminates: "Poēta fit" }
          ],
          why: "<i>Fīō</i> is “I become”, and what I become is a nominative, <i>poēta</i>, as after <i>sum</i>." },
        { id: "c36-fio-11", type: "choice", shuffle: true, prompt: "Four forms of <i>fīō</i>: where is the first <b>i</b> short?",
          options: forms(["fit", "fīs", "fītis", "fīunt"]), answer: "fit",
          whyNot: {
            "fīs": "<i>Fīs</i> has its line above the <b>i</b>: long.",
            "fītis": "<i>Fītis</i> has its line above the first <b>i</b>: long.",
            "fīunt": "<i>Fīunt</i> stays long, even before another vowel."
          },
          clues: [
            { say: "The long line stands even before a <b>u</b>.", eliminates: "fīunt" },
            { say: "“You (pl.)” has a long one, as <i>audītis</i> has.", eliminates: "fītis" }
          ],
          why: "Before a final <b>-t</b> the vowel is short, as in <i>audit</i>. Everywhere else in the present it is long." },
        { id: "c36-fio-12", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Fīlius", "nom", "fīlius"), n("cōnsulis", "gen", "cōnsul"), T(n("rēx", "nom", "rēx")), P(v("fit", "fīō", "becomes"), ".")],
          translation: "The consul’s son becomes <b>king</b>.",
          options: cases(["nom", "acc", "gen", "abl"]), answer: "nom",
          whyNot: {
            acc: "The accusative is <i>rēgem</i>, and “become” has no object.",
            gen: "The genitive is <i>rēgis</i>. <i>Cōnsulis</i> is one here.",
            abl: "The ablative is <i>rēge</i>."
          },
          clues: [
            { say: "Nothing is done by a king here: he is the king.", eliminates: "abl" },
            { say: "“Become” does nothing to anyone.", eliminates: "acc" }
          ],
          why: "The son is now the king: one person, two nominatives. <i>Fit</i> links them, as <i>est</i> would." },
        { id: "c36-fio-13", type: "choice", shuffle: true, prompt: SAYS("Senex puer nōn fit"),
          options: meanings([["noyouth", "An old man does not become a boy"], ["nochild", "The boy does not become old"], ["nomake", "An old man does not make a boy"], ["nofriend", "The boy is not an old man"]]), answer: "noyouth",
          whyNot: {
            nochild: "Every boy does, some day! The old man stands first here.",
            nomake: "“Make” is <i>facit</i>, with the accusative <i>puerum</i>.",
            nofriend: "“Is not” is <i>nōn est</i>."
          },
          clues: [
            { say: "The verb is not <i>facit</i>.", eliminates: "nomake" },
            { say: "The verb is not <i>est</i>.", eliminates: "nofriend" }
          ],
          why: "<i>Senex</i> is the subject, <i>puer</i> the thing he cannot become. Time runs one way only." },
        { id: "c36-fio-14", type: "choice", shuffle: true, prompt: "Which of these can <i>fit</i> never say?",
          options: meanings([["makes", "he makes"], ["turns", "he becomes"], ["done", "it is done"], ["occurs", "it happens"]]), answer: "makes",
          whyNot: {
            turns: "It can: <i>puer vir fit</i>.",
            done: "It can: <i>hoc ab eō fit</i>, “this is done by him”.",
            occurs: "It can: <i>quid hīc fit?</i>, “what is happening here?”."
          },
          clues: [
            { say: "Think of <i>puer vir fit</i>.", eliminates: "turns" },
            { say: "Think of <i>quid hīc fit?</i>", eliminates: "occurs" }
          ],
          why: "“He makes” is active: <i>facit</i>. <i>Fit</i> is its passive, “is made, is done”, and so “becomes, happens”." }
      ]
    },

    /* 9 ------------------------------------------------------------------ */
    {
      id: "c36-fiet", n: 9, title: "It Will Happen", notebook: "c36-fio-subj",
      blurb: "Fīō in the other tenses: fīēbat, fīet, fīat, fieret.",
      briefing: [
        { mood: "wave", say: "<i>Fīō</i> goes like <i>audiō</i> in the other tenses too: <i>fīēbat</i>, “it was happening”, and <i>fīet</i>, “it will happen”." },
        { mood: "think", say: "The present subjunctive has an <b>a</b>: <i>fīat</i>. Alone it is a wish or an order: <i>Fīat!</i>, “Let it be done!”." },
        { mood: "point", point: "notebook", say: "The Notebook has the subjunctives side by side: <i>fīam, fīās, fīat</i> and <i>fierem, fierēs, fieret</i>, with a short <b>i</b>." },
        { mood: "think", say: "In a clause: <i>cūrā ut hoc fīat</i>, “take care that this is done”. After a past verb: <i>cūrāvit ut hoc fieret</i>." },
        { mood: "search", say: "One letter tells them apart: <i>fit</i> now, <i>fīet</i> later, <i>fīat</i> in a wish or after <i>ut</i>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "fīēbat: it was happening" },
          { k: "verb", text: "fīet: it will happen, he will become" },
          { k: "verb", text: "fīat: let it be done; ut fīat" },
          { k: "verb", text: "fieret: after a past main verb" },
          { k: "verb", text: "fīam: I will become, or let me become" }
        ]
      },
      questions: [
        { id: "c36-fiet-1", type: "choice", shuffle: true, gap: true, prompt: "“The student <u>will become</u> a teacher.”" + GAP_PROMPT,
          words: [n("Discipulus", "nom", "discipulus", { g: "student" }), n("magister", "nom", "magister"), P(T(v("fīet", "fīō", "will become")), ".")],
          translation: "The student <b>will become</b> a teacher.",
          options: forms(["fīet", "fit", "fīat", "faciet"]), answer: "fīet",
          whyNot: {
            "fit": "That is “becomes”, now.",
            "fīat": "That is a wish: “let the student become a teacher!”.",
            "faciet": "That is “will make”, with an object."
          },
          clues: [
            { say: "It has not happened yet.", eliminates: "fit" },
            { say: "Nobody wishes it: it is told as a fact.", eliminates: "fīat" }
          ],
          why: "The future goes like <i>audiet</i>: <i>fīam, fīēs, fīet</i>. The <b>e</b> is its sign." },
        { id: "c36-fiet-2", type: "choice", shuffle: true, prompt: SAYSEN("fīō", "you (sg.) will become"),
          options: forms(["fīēs", "fīs", "fīās", "fīēbās"]), answer: "fīēs",
          whyNot: {
            "fīs": "That is “you (sg.) become”, now.",
            "fīās": "That is a subjunctive, as in <i>ut fīās</i>.",
            "fīēbās": "That is “you (sg.) were becoming”."
          },
          clues: [
            { say: "It is not over, and it did not go on before.", eliminates: "fīēbās" },
            { say: "It is not so now.", eliminates: "fīs" }
          ],
          why: "<i>Fīō</i> goes like <i>audiō</i>: <i>audiēs</i>, “you (sg.) will hear”, and <i>fīēs</i>, “you (sg.) will become”." },
        { id: "c36-fiet-3", type: "choice", shuffle: true, gap: true, prompt: "“This <u>was happening</u> every day.”" + GAP_PROMPT,
          words: [pr("Hoc", "nom", "hic", "this"), COTIDIE(), P(T(v("fīēbat", "fīō", "was happening")), ".")],
          translation: "This <b>was happening</b> every day.",
          options: forms(["fīēbat", "fīet", "faciēbat", "fit"]), answer: "fīēbat",
          whyNot: {
            "fīet": "That is “will happen”.",
            "faciēbat": "That is “he was doing”, with <i>hoc</i> as its object.",
            "fit": "That is “happens”, now."
          },
          clues: [
            { say: "Nobody is named who did it.", eliminates: "faciēbat" },
            { say: "It is over now.", eliminates: "fīet" }
          ],
          why: "The sign of the imperfect is <b>-bā-</b>, short before <b>-t</b>: <i>fīēbat</i>, as <i>audiēbat</i>." },
        { id: "c36-fiet-4", type: "choice", shuffle: true, prompt: SAYS("Fīat lūx"),
          options: meanings([["wish", "Let there be light!"], ["past", "There was light"], ["later", "There will be light"], ["now", "The light is being made"]]), answer: "wish",
          whyNot: {
            past: "“There was light” is <i>lūx facta est</i>.",
            later: "“Will be made” is <i>fīet</i>, with an <b>e</b>.",
            now: "“Is being made” is <i>fit</i>."
          },
          clues: [
            { say: "The verb has an <b>a</b>, not an <b>e</b>.", eliminates: "later" },
            { say: "It is spoken in the dark: the light is not there yet.", eliminates: "past" }
          ],
          why: "<i>Fīat</i> is a subjunctive that stands alone: “let light be made!”. These two words stand in many a Latin book." },
        { id: "c36-fiet-5", type: "choice", shuffle: true, gap: true, prompt: "“Take care that this <u>is done</u>!”" + GAP_PROMPT,
          words: [iv("Cūrā", "cūrō", "take care!"), UTJ(), pr("hoc", "nom", "hic", "this"), P(T(sv("fīat", "fīō", "should be done")), "!")],
          translation: "Take care that this <b>is done</b>!",
          options: forms(["fīat", "fit", "fīet", "faciat"]), answer: "fīat",
          whyNot: {
            "fit": "<i>Fit</i> tells a fact, “it is done”. An order wants a subjunctive.",
            "fīet": "<i>Fīet</i> is “it will be done”, an indicative.",
            "faciat": "That is active, “that he should do this”."
          },
          clues: [
            { say: "It does not say who must do it.", eliminates: "faciat" },
            { say: "It is no fact yet.", eliminates: "fit" }
          ],
          why: "<i>Cūrā ut</i>, “take care that”, wants a subjunctive, and “is done” is a form of <i>fīō</i>: <i>fīat</i>." },
        { id: "c36-fiet-6", type: "choice", shuffle: true, gap: true, prompt: "“He took care that this <u>was done</u>.”" + GAP_PROMPT,
          words: [v("Cūrāvit", "cūrō", "he took care"), UTJ(), pr("hoc", "nom", "hic", "this"), P(T(sv("fieret", "fīō", "should be done")), ".")],
          translation: "He took care that this <b>was done</b>.",
          options: forms(["fieret", "fīat", "fīēbat", "faceret"]), answer: "fieret",
          whyNot: {
            "fīat": "That follows a present, <i>cūrat</i>. <i>Cūrāvit</i> is past.",
            "fīēbat": "That is an indicative, “it was being done”.",
            "faceret": "That is active, “that he should do this”."
          },
          clues: [
            { say: "The main verb is past.", eliminates: "fīat" },
            { say: "“Was done” is a passive.", eliminates: "faceret" }
          ],
          why: "After the past <i>cūrāvit</i> stands the imperfect subjunctive, <i>fieret</i>. It has a short <b>i</b>, like <i>fierī</i>." },
        { id: "c36-fiet-7", type: "choice", shuffle: true, prompt: "Which of these is an imperfect subjunctive?",
          options: forms(["fierent", "fīēbant", "fīant", "fīent"]), answer: "fierent",
          whyNot: {
            "fīēbant": "<b>-bā-</b> is the sign of the imperfect indicative.",
            "fīant": "The <b>a</b> makes it a present subjunctive.",
            "fīent": "The <b>e</b> alone makes it a future."
          },
          clues: [
            { say: "It has no <b>-bā-</b> in it: that is a fact’s sign.", eliminates: "fīēbant" },
            { say: "“They will become” is no subjunctive.", eliminates: "fīent" }
          ],
          why: "An imperfect subjunctive has <b>-re-</b> before the ending: <i>fierent</i>, as <i>audīrent</i>." },
        { id: "c36-fiet-8", type: "choice", shuffle: true, prompt: "Which of these is a future?",
          options: forms(["fīēmus", "fīmus", "fīāmus", "fīēbāmus"]), answer: "fīēmus",
          whyNot: {
            "fīmus": "That is “we become”, now.",
            "fīāmus": "The <b>a</b> makes it a subjunctive: <i>ut fīāmus</i>.",
            "fīēbāmus": "That is “we were becoming”."
          },
          clues: [
            { say: "It has no <b>-bā-</b> in it.", eliminates: "fīēbāmus" },
            { say: "It needs one more vowel than “we become”.", eliminates: "fīmus" }
          ],
          why: "<i>Audiēmus</i>, “we will hear”, and <i>fīēmus</i>, “we will become”: the long <b>ē</b> is the future." },
        { id: "c36-fiet-9", type: "choice", shuffle: true, prompt: SAYS("Quid crās fīet?"),
          options: meanings([["later", "What will happen tomorrow?"], ["today", "What happens today?"], ["hedoes", "What will he do tomorrow?"], ["past", "What happened yesterday?"]]), answer: "later",
          whyNot: {
            today: "“Today” is <i>hodiē</i>, and the verb would be <i>fit</i>.",
            hedoes: "“He will do” is <i>faciet</i>.",
            past: "“Yesterday” is <i>heri</i>, and the verb would be <i>factum est</i>."
          },
          clues: [
            { say: "The question names nobody who acts.", eliminates: "hedoes" },
            { say: "<i>Crās</i> is the day after this one.", eliminates: "today" }
          ],
          why: "<i>Crās</i>, “tomorrow”, and the future <i>fīet</i>: “what will be done?”, in plain English “what will happen?”." },
        { id: "c36-fiet-10", type: "choice", shuffle: true, gap: true, prompt: "“I work to <u>become</u> wise.”" + GAP_PROMPT,
          words: [v("Labōrō", "labōrō", "I work"), UT(), pr("sapiēns", "nom", "sapiēns", "wise"), P(T(sv("fīam", "fīō", "I may become")), ".")],
          translation: "I work <b>to become</b> wise.",
          options: forms(["fīam", "fīō", "fierī", "fīat"]), answer: "fīam",
          whyNot: {
            "fīō": "“I become” is a fact. A purpose wants a subjunctive.",
            "fierī": "<i>Ut</i> takes no infinitive.",
            "fīat": "That is “he may become”. I work for myself."
          },
          clues: [
            { say: "The one who works is the one who becomes wise.", eliminates: "fīat" },
            { say: "It is an aim, no fact yet.", eliminates: "fīō" }
          ],
          why: "Why do I work? “So that I may become wise”: <i>ut</i> and the subjunctive <i>fīam</i>, a purpose." },
        { id: "c36-fiet-11", type: "choice", shuffle: true, prompt: "<i>Fīam</i> can be two different forms. Which two?",
          options: meanings([["futsub", "Future and present subjunctive"], ["prefut", "Present and future"], ["impper", "Imperfect and perfect"], ["preimp", "Present and imperfect"]]), answer: "futsub",
          whyNot: {
            prefut: "“I become”, the present, is <i>fīō</i>.",
            impper: "The imperfect is <i>fīēbam</i>, the perfect <i>factus sum</i>.",
            preimp: "The present is <i>fīō</i>, the imperfect <i>fīēbam</i>."
          },
          clues: [
            { say: "It has no <b>-bā-</b> in it.", eliminates: "preimp" },
            { say: "Its perfect has two words.", eliminates: "impper" }
          ],
          why: "<i>Audiam</i> is the same: “I will hear” or “let me hear”. The other persons differ: <i>fīēs</i>, but <i>fīās</i>." },
        { id: "c36-fiet-12", type: "choice", shuffle: true, prompt: MOVE("Rogat quid fīat.", "rogāvit"),
          options: forms(["quid fieret", "quid fīat", "quid fīēbat", "quid fīet"]), answer: "quid fieret",
          whyNot: {
            "quid fīat": "That stands after a present. <i>Rogāvit</i> is past.",
            "quid fīēbat": "Inside the sentence a question has a subjunctive.",
            "quid fīet": "That is a future, and an indicative too."
          },
          clues: [
            { say: "The main verb is past now: something must change.", eliminates: "quid fīat" },
            { say: "He did not ask what will happen.", eliminates: "quid fīet" }
          ],
          why: "“He asked what was happening”: a past main verb, then the imperfect subjunctive <i>fieret</i>." },
        { id: "c36-fiet-13", type: "choice", shuffle: true, prompt: LATIN("They will become friends."),
          options: forms(["Amīcī fīent", "Amīcī fīunt", "Amīcī fīant", "Amīcōs facient"]), answer: "Amīcī fīent",
          whyNot: {
            "Amīcī fīunt": "That is “they are becoming friends”, now.",
            "Amīcī fīant": "That is a wish: “let them become friends!”.",
            "Amīcōs facient": "That is “they will make friends”, with an object."
          },
          clues: [
            { say: "“Become” has no object.", eliminates: "Amīcōs facient" },
            { say: "They are no friends yet.", eliminates: "Amīcī fīunt" }
          ],
          why: "<i>Fīunt</i> now, <i>fīent</i> later. <i>Amīcī</i> is a nominative: it names what they will be." },
        { id: "c36-fiet-14", type: "choice", shuffle: true, gap: true, prompt: "“<u>Perhaps</u> you (sg.) will become consul.” Which word fills the gap?",
          words: [T(FORTASSE()), n("cōnsul", "nom", "cōnsul"), P(v("fīēs", "fīō", "you (sg.) will become"), ".")],
          translation: "<b>Perhaps</b> you (sg.) will become consul.",
          options: forms(["Fortasse", "Semper", "Numquam", "Hodiē"]), answer: "Fortasse",
          whyNot: {
            "Semper": "<i>Semper</i> is “always”.",
            "Numquam": "<i>Numquam</i> is “never”.",
            "Hodiē": "<i>Hodiē</i> is “today”."
          },
          clues: [
            { say: "The word does not deny it.", eliminates: "Numquam" },
            { say: "It does not tell the time.", eliminates: "Hodiē" }
          ],
          why: "<i>Fortasse</i> is kin to <i>fortūna</i>, “luck”: “as luck will have it”, and so “perhaps”." }
      ]
    },

    /* 10 ----------------------------------------------------------------- */
    {
      id: "c36-factus", n: 10, title: "What Has Been Done", notebook: "c36-fio-perfect",
      blurb: "The perfect of fīō is factus est; its infinitive is fierī.",
      briefing: [
        { mood: "wave", say: "<i>Fīō</i> has no perfect of its own. It borrows the perfect passive of <i>faciō</i>: <i>factus est</i>, “he became”, “it was done”." },
        { mood: "think", say: "The participle agrees with the subject: <i>puella rēgīna facta est</i>, but <i>puerī virī factī sunt</i>." },
        { mood: "point", point: "notebook", say: "The Notebook has all three tenses: <i>factus sum, factus eram, factus erō</i>. You know the pattern from <i>laudātus sum</i>." },
        { mood: "think", say: "Two infinitives: <i>fierī</i>, “to become, to be done”, and <i>factus esse</i>, “to have become, to have been done”." },
        { mood: "search", say: "So its entry has three parts, like a deponent’s: <i>fīō, fierī, factus sum</i>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "fīō, fierī, factus sum" },
          { k: "verb", text: "factus est: he became; it was made" },
          { k: "nom", text: "puella rēgīna facta est: it agrees" },
          { k: "verb", text: "fierī potest: it can be done" },
          { k: "verb", text: "fēcit: he made; factum est: it was made" }
        ]
      },
      questions: [
        { id: "c36-factus-1", type: "choice", shuffle: true, gap: true, prompt: "“The poet’s daughter <u>became</u> queen.”" + GAP_PROMPT,
          words: [n("Fīlia", "nom", "fīlia"), n("poētae", "gen", "poēta"), n("rēgīna", "nom", "rēgīna"), P(T(v("facta est", "fīō", "became")), ".")],
          translation: "The poet’s daughter <b>became</b> queen.",
          options: forms(["facta est", "factus est", "fēcit", "facta sunt"]), answer: "facta est",
          whyNot: {
            "factus est": "<i>Factus</i> is for a man. She is a daughter.",
            "fēcit": "That is “made”, and it would need an object.",
            "facta sunt": "That is “they became” or “they were done”: neuter plural."
          },
          clues: [
            { say: "She did not make a queen.", eliminates: "fēcit" },
            { say: "One daughter only.", eliminates: "facta sunt" }
          ],
          why: "The perfect of <i>fīō</i> is that of the passive of <i>faciō</i>, and <i>facta</i> agrees with <i>fīlia</i>." },
        { id: "c36-factus-2", type: "choice", shuffle: true, prompt: THIRD("fīō, fierī"),
          options: forms(["factus sum", "fēcī", "faciō", "factum"]), answer: "factus sum",
          whyNot: {
            "fēcī": "That is “I made”, the third part of <i>faciō</i>.",
            "faciō": "That is “I make”, the verb whose passive is <i>fīō</i>.",
            "factum": "That is the fourth part of <i>faciō</i>."
          },
          clues: [
            { say: "The third part says “I have …”, in the first person.", eliminates: "factum" },
            { say: "“I made” has an active meaning. <i>Fīō</i> never has.", eliminates: "fēcī" }
          ],
          why: "<i>Fīō, fierī, factus sum</i>: “I become, to become, I have become”. The perfect is a passive of <i>faciō</i>." },
        { id: "c36-factus-3", type: "choice", shuffle: true, gap: true, prompt: "“The boys <u>became</u> soldiers.”" + GAP_PROMPT,
          words: [n("Puerī", "nom", "puer"), n("mīlitēs", "nom", "mīles", { g: "soldiers" }), P(T(v("factī sunt", "fīō", "became")), ".")],
          translation: "The boys <b>became</b> soldiers.",
          options: forms(["factī sunt", "factus est", "fēcērunt", "fīunt"]), answer: "factī sunt",
          whyNot: {
            "factus est": "That is for one: “he became”.",
            "fēcērunt": "That is “they made”: then <i>mīlitēs</i> would be an object.",
            "fīunt": "That is “they become”, now."
          },
          clues: [
            { say: "The boys are more than one.", eliminates: "factus est" },
            { say: "It is over: they are soldiers now.", eliminates: "fīunt" }
          ],
          why: "<i>Puerī</i> is masculine plural, so the participle is <i>factī</i>, and “they” is <i>sunt</i>." },
        { id: "c36-factus-4", type: "choice", shuffle: true, prompt: SAYS("Hoc fierī potest"),
          options: meanings([["possible", "This can be done"], ["hecan", "He can do this"], ["was", "This has been done"], ["must", "This must be done"]]), answer: "possible",
          whyNot: {
            hecan: "That is <i>hoc facere potest</i>, with the active infinitive.",
            was: "That is <i>hoc factum est</i>.",
            must: "“Must” is not <i>potest</i>: that would be <i>faciendum est</i>."
          },
          clues: [
            { say: "The infinitive is a passive: nobody is named who acts.", eliminates: "hecan" },
            { say: "<i>Potest</i> is “can”.", eliminates: "must" }
          ],
          why: "<i>Fierī</i> is “to be done”: “this can be done”, “this is possible”. Romans said <i>fierī potest</i> all the time." },
        { id: "c36-factus-5", type: "choice", shuffle: true, gap: true, prompt: "“He wants to <u>become</u> consul.”" + GAP_PROMPT,
          words: [n("Cōnsul", "nom", "cōnsul"), T(inf("fierī", "fīō", "to become")), P(v("vult", "volō", "he wants"), ".")],
          translation: "He wants <b>to become</b> consul.",
          options: forms(["fierī", "facere", "fit", "factus esse"]), answer: "fierī",
          whyNot: {
            "facere": "“To make” would need an object, <i>cōnsulem</i>.",
            "fit": "<i>Vult</i> wants an infinitive. <i>Fit</i> is “he becomes”.",
            "factus esse": "“To have become” is too early: he is not consul yet."
          },
          clues: [
            { say: "He does not want to make one: he wants to be one.", eliminates: "facere" },
            { say: "He is no consul yet.", eliminates: "factus esse" }
          ],
          why: "<i>Fierī</i> is the infinitive of <i>fīō</i>. The nominative <i>cōnsul</i> belongs to “he”, the one who wants it." },
        { id: "c36-factus-6", type: "choice", shuffle: true, gap: true, prompt: "“I believe that this <u>was done</u>.”" + GAP_PROMPT,
          words: [v("Crēdō", "crēdō", "I believe"), pr("hoc", "acc", "hic", "this"), T(pc("factum", "acc", "faciō", "been done", "hoc")), P(ESSE(), ".")],
          translation: "I believe that this <b>was done</b>.",
          options: forms(["factum", "factus", "factūrum", "faciendum"]), answer: "factum",
          whyNot: {
            "factus": "<i>Hoc</i> is neuter, so the participle ends in <b>-um</b>.",
            "factūrum": "<i>Factūrum esse</i> is “will do”: active, and later.",
            "faciendum": "<i>Faciendum esse</i> is “must be done”."
          },
          clues: [
            { say: "It is over. It does not wait to be done.", eliminates: "faciendum" },
            { say: "“This” is a thing: it is no “he”.", eliminates: "factus" }
          ],
          why: "“That it was done” is an infinitive of the past: <i>factum esse</i>, and <i>factum</i> agrees with <i>hoc</i>." },
        { id: "c36-factus-7", type: "choice", shuffle: true, prompt: WITH("Cōnsul lēgem fēcit.", "facta est"),
          options: forms(["Lēx ā cōnsule facta est", "Lēgem ā cōnsule facta est", "Cōnsul lēgem facta est", "Lēx cōnsulem facta est"]), answer: "Lēx ā cōnsule facta est",
          whyNot: {
            "Lēgem ā cōnsule facta est": "The law is the subject now: a nominative.",
            "Cōnsul lēgem facta est": "A passive has no object, and the consul is no “she”.",
            "Lēx cōnsulem facta est": "“By the consul” is <i>ā</i> with an ablative."
          },
          clues: [
            { say: "The law was made. It is the subject.", eliminates: "Lēgem ā cōnsule facta est" },
            { say: "“By” someone needs a word of its own.", eliminates: "Lēx cōnsulem facta est" }
          ],
          why: "“The consul made the law” turns into “the law was made by the consul”. <i>Facta</i> agrees with <i>lēx</i>." },
        { id: "c36-factus-8", type: "choice", shuffle: true, prompt: SAYSEN("fīō", "it had happened"),
          options: forms(["factum erat", "factum est", "factum erit", "fīēbat"]), answer: "factum erat",
          whyNot: {
            "factum est": "That is “it happened” or “it has happened”.",
            "factum erit": "That is “it will have happened”.",
            "fīēbat": "That is “it was happening”: it was not over yet."
          },
          clues: [
            { say: "It was over at that time.", eliminates: "fīēbat" },
            { say: "It lies in the past, not in the future.", eliminates: "factum erit" }
          ],
          why: "“Had” is the pluperfect: the participle and <i>erat</i>, as in <i>laudātum erat</i>." },
        { id: "c36-factus-9", type: "choice", shuffle: true, prompt: SAYS("Quid factum est?"),
          options: meanings([["event", "What has happened?"], ["deed", "What has he done?"], ["nowit", "What is being done now?"], ["whodid", "Who has done it?"]]), answer: "event",
          whyNot: {
            deed: "That is <i>quid fēcit?</i>, with the active verb.",
            nowit: "That is <i>quid fit?</i>",
            whodid: "“Who” is <i>quis</i>. <i>Quid</i> asks for a thing."
          },
          clues: [
            { say: "<i>Quid</i> does not ask for a person.", eliminates: "whodid" },
            { say: "The verb is a perfect: it is over.", eliminates: "nowit" }
          ],
          why: "“What has been done?” is what we ask when we come too late: “What has happened?”" },
        { id: "c36-factus-10", type: "choice", shuffle: true, gap: true, prompt: "“I do not know what <u>has happened</u>.”" + GAP_PROMPT,
          words: [v("Nesciō", "nesciō", "I do not know"), pr("quid", "nom", "quis", "what"), P(T(sv("factum sit", "fīō", "has happened")), ".")],
          translation: "I do not know what <b>has happened</b>.",
          options: forms(["factum sit", "factum est", "fēcerit", "fīat"]), answer: "factum sit",
          whyNot: {
            "factum est": "Inside the sentence a question has a subjunctive.",
            "fēcerit": "That is “what he has done”: active.",
            "fīat": "That is “what is happening”, now."
          },
          clues: [
            { say: "It is over: it does not happen now.", eliminates: "fīat" },
            { say: "It does not say that somebody did it.", eliminates: "fēcerit" }
          ],
          why: "<i>Quid factum est?</i> stands inside a sentence now, so <i>est</i> turns into the subjunctive <i>sit</i>." },
        { id: "c36-factus-11", type: "choice", shuffle: true, prompt: SAYS("Rēx fierī nōlō"),
          options: meanings([["nocrown", "I do not want to become king"], ["nomake", "I do not want to make a king"], ["kingno", "The king does not want to come"], ["notyet", "I have not become king"]]), answer: "nocrown",
          whyNot: {
            nomake: "“Make a king” is <i>rēgem facere</i>.",
            kingno: "<i>Nōlō</i> is “I do not want”. The king is not the subject.",
            notyet: "“I have not become” is <i>factus nōn sum</i>."
          },
          clues: [
            { say: "Who does not want it? Look at the ending of <i>nōlō</i>.", eliminates: "kingno" },
            { say: "<i>Rēx</i> is no object.", eliminates: "nomake" }
          ],
          why: "<i>Nōlō</i>, “I do not want”, <i>fierī</i>, “to become”, and the nominative <i>rēx</i>, since “I” would be the king." },
        { id: "c36-factus-12", type: "choice", shuffle: true, prompt: WITH("Mē ducem fēcērunt.", "factus sum"),
          options: forms(["Dux ab eīs factus sum", "Ducem ab eīs factus sum", "Dux eōs factus sum", "Mē ducem factus sum"]), answer: "Dux ab eīs factus sum",
          whyNot: {
            "Ducem ab eīs factus sum": "Now “I” is the subject, so “leader” is a nominative.",
            "Dux eōs factus sum": "“By them” is <i>ab eīs</i>.",
            "Mē ducem factus sum": "“I was made” has no <i>mē</i>: “I” sits in <i>sum</i>."
          },
          clues: [
            { say: "The ones who did it need <i>ab</i>.", eliminates: "Dux eōs factus sum" },
            { say: "The passive has no object at all.", eliminates: "Mē ducem factus sum" }
          ],
          why: "“They made me leader” has two accusatives. “I was made leader by them” has two nominatives, “I” and <i>dux</i>." },
        { id: "c36-factus-13", type: "choice", shuffle: true, prompt: SAYSEN("fīō", "to have become"),
          options: forms(["factus esse", "fierī", "fēcisse", "facere"]), answer: "factus esse",
          whyNot: {
            "fierī": "That is “to become”, now.",
            "fēcisse": "That is “to have made”: active.",
            "facere": "That is “to make”: active, and now."
          },
          clues: [
            { say: "It makes nothing: it is no active form.", eliminates: "fēcisse" },
            { say: "It is over: “to have …”.", eliminates: "fierī" }
          ],
          why: "The perfect infinitive has two words, as <i>laudātus esse</i> has: <i>factus esse</i>, “to have become, to have been made”." },
        { id: "c36-factus-14", type: "sentence", shuffle: true, prompt: "Why is the highlighted form <i>facta est</i>, not <i>factus est</i>?",
          words: [n("Urbs", "nom", "urbs"), pr("magna", "nom", "magnus", "great"), P(T(v("facta est", "fīō", "has become")), ".")],
          translation: "The city <b>has become</b> great.",
          options: meanings([["she", "The city is feminine"], ["many", "The city is plural"], ["byit", "The city is an ablative"], ["first", "The verb is first conjugation"]]), answer: "she",
          whyNot: {
            many: "<i>Est</i> is singular, and so is <i>urbs</i>.",
            byit: "The ablative is <i>urbe</i>. The city is the subject.",
            first: "The <b>-a</b> is no verb’s sign. It is the participle’s ending."
          },
          clues: [
            { say: "<i>Est</i> tells how many cities there are.", eliminates: "many" },
            { say: "The city is the subject.", eliminates: "byit" }
          ],
          why: "<i>Urbs</i> is feminine, and the participle agrees with it, as <i>magna</i> does: <i>urbs magna facta est</i>." }
      ]
    },

    /* 11 ----------------------------------------------------------------- */
    {
      id: "c36-acts", n: 11, title: "Pluck, Crush, Refresh", notebook: "c36-jussive",
      blurb: "Eight new verbs, from carpō to contemnō.",
      briefing: [
        { mood: "wave", say: "Some verbs of this chapter come from poems. <i>Carpō</i> is “pluck”, as one plucks a flower, and so “seize”: <i>carpe diem</i>." },
        { mood: "think", say: "<i>Contundō</i> beats and crushes. <i>Contemnō</i> looks down on something. Their third parts are <i>contudī</i> and <i>contempsī</i>." },
        { mood: "wave", say: "Three verbs do good: <i>recreō</i> refreshes, <i>oblectō</i> delights, and <i>serēnō</i> makes the sky clear, or a sad face." },
        { mood: "think", say: "<i>Cūrō</i> is “care for, heal”, and <i>cūrā ut</i> is “take care that”. <i>Exigō</i> drives out, or brings a work to its end." },
        { mood: "point", point: "notebook", say: "All of them can stand in a clause with <i>ut</i>. The Notebook has its forms: <i>ōrō ut mē cūrēs</i>, “I beg you (sg.) to care for me”." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "carpō, carpere, carpsī: pluck; seize" },
          { k: "verb", text: "contundō: beat, crush; contemnō: despise" },
          { k: "verb", text: "recreō: refresh; oblectō: delight" },
          { k: "verb", text: "cūrō: care for, heal; cūrā ut: take care" },
          { k: "verb", text: "exigō: drive out; complete, perfect" }
        ]
      },
      questions: [
        { id: "c36-acts-1", type: "choice", shuffle: true, prompt: SAYS("Carpe diem"),
          options: meanings([["grab", "Seize the day!"], ["taken", "The day is seized"], ["wait", "Wait for the day!"], ["lose", "Lose the day!"]]), answer: "grab",
          whyNot: {
            taken: "<i>Diem</i> is an object, and <i>carpe</i> is an order.",
            wait: "“Wait for” is <i>exspectā</i>.",
            lose: "“Lose” is <i>āmitte</i>. The poet says the opposite."
          },
          clues: [
            { say: "It is an order.", eliminates: "taken" },
            { say: "Who plucks a flower does not wait till it is gone.", eliminates: "wait" }
          ],
          why: "“Pluck the day”, as you pluck a rose: today, not tomorrow. The poet Horace wrote it, and it is still said." },
        { id: "c36-acts-2", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [n("Fēminae", "nom", "fēmina", { g: "the women" }), n("rosās", "acc", "rosa"), COTIDIE(), P(T(v("carpunt", "carpō", "harvest, pluck; seize")), ".")],
          translation: "The women <b>pluck</b> roses every day.",
          options: meanings([["pick", "pluck"], ["carry", "carry"], ["give", "give"], ["love", "love"]]), answer: "pick",
          whyNot: {
            carry: "“Carry” is <i>ferunt</i>.",
            give: "“Give” is <i>dant</i>.",
            love: "“Love” is <i>amant</i>."
          },
          clues: [
            { say: "They do it with the hand, among the flowers.", eliminates: "love" },
            { say: "They keep them: nobody else gets them.", eliminates: "give" }
          ],
          why: "<i>Carpō</i> is “pluck, harvest”. One can pluck a rose, or the day: <i>carpe diem</i>." },
        { id: "c36-acts-3", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [n("Vincula", "acc", "vinculum"), A(pr("nostra", "acc", "noster", "our"), "Vincula"), T(inf("contundere", "contundō", "to beat, crush, bruise, destroy")), P(v("possumus", "possum", "we can"), ".")],
          translation: "We can <b>crush</b> our chains.",
          options: meanings([["smash", "crush"], ["seek", "seek"], ["hide", "keep"], ["fear", "fear"]]), answer: "smash",
          whyNot: {
            seek: "“Seek” is <i>quaerere</i> or <i>petere</i>.",
            hide: "“Keep” is <i>servāre</i>.",
            fear: "“Fear” is <i>timēre</i>."
          },
          clues: [
            { say: "Afterward the chains hold nobody.", eliminates: "hide" },
            { say: "It is done with a hammer, not with the heart.", eliminates: "fear" }
          ],
          why: "<i>Contundō</i> is “beat, crush”: English “contusion”, a bruise, comes from its fourth part, <i>contūsum</i>." },
        { id: "c36-acts-4", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [n("Somnus", "nom", "somnus"), n("senem", "acc", "senex"), T(inf("recreāre", "recreō", "to restore, revive; refresh, cheer")), P(v("potest", "possum", "can"), ".")],
          translation: "Sleep can <b>refresh</b> the old man.",
          options: meanings([["freshen", "refresh"], ["scare", "frighten"], ["hold", "hold"], ["teach", "teach"]]), answer: "freshen",
          whyNot: {
            scare: "“Frighten” is <i>terrēre</i>.",
            hold: "“Hold” is <i>tenēre</i>.",
            teach: "“Teach” is <i>docēre</i>."
          },
          clues: [
            { say: "Sleep does the old man good.", eliminates: "scare" },
            { say: "He will get up again: sleep lets him go.", eliminates: "hold" }
          ],
          why: "<i>Re-</i>, “again”, and <i>creō</i>, “create”: it makes him new. English “recreation” comes from it." },
        { id: "c36-acts-5", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [n("Sōl", "nom", "sōl"), n("caelum", "acc", "caelum"), T(inf("serēnāre", "serēnō", "to make clear, brighten; cheer up, soothe")), P(v("potest", "possum", "can"), ".")],
          translation: "The sun can <b>brighten</b> the sky.",
          options: meanings([["lighten", "brighten"], ["leave", "leave"], ["save", "save"], ["move", "move"]]), answer: "lighten",
          whyNot: {
            leave: "“Leave” is <i>relinquere</i>.",
            save: "“Save” is <i>servāre</i>. Look at the letters again.",
            move: "“Move” is <i>movēre</i>."
          },
          clues: [
            { say: "What does the sun do when the clouds go?", eliminates: "leave" },
            { say: "It is not <i>servāre</i>: there is an <b>n</b> in it.", eliminates: "save" }
          ],
          why: "<i>Serēnō</i> makes something clear: the sky, and a sad face too. English “serene” is the same word." },
        { id: "c36-acts-6", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [A(pr("Hī", "nom", "hic", "these"), "librī"), n("librī", "nom", "liber"), pr("mē", "acc", "ego", "me"), P(T(v("oblectant", "oblectō", "please, amuse, delight")), ".")],
          translation: "These books <b>delight</b> me.",
          options: meanings([["amuse", "delight"], ["teach", "teach"], ["scare", "frighten"], ["beat", "overcome"]]), answer: "amuse",
          whyNot: {
            teach: "“Teach” is <i>docent</i>.",
            scare: "“Frighten” is <i>terrent</i>.",
            beat: "“Overcome” is <i>superant</i>."
          },
          clues: [
            { say: "I like them. I read them again.", eliminates: "scare" },
            { say: "They are for pleasure, not for school.", eliminates: "teach" }
          ],
          why: "<i>Oblectō</i> is “please, amuse, delight”. The books do it, and <i>mē</i> is the object." },
        { id: "c36-acts-7", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [n("Medicī", "nom", "medicus", { g: "doctors" }), pr("nōs", "acc", "ego", "us"), P(T(v("cūrant", "cūrō", "care for, attend to; heal, cure; take care")), ".")],
          translation: "The doctors <b>care for</b> us.",
          options: meanings([["tend", "care for"], ["seek", "look for"], ["await", "wait for"], ["run", "run"]]), answer: "tend",
          whyNot: {
            seek: "“Look for” is <i>quaerunt</i>.",
            await: "“Wait for” is <i>exspectant</i>.",
            run: "“Run” is <i>currunt</i>, with <b>-rr-</b> and another ending."
          },
          clues: [
            { say: "It is not <i>currunt</i>: look at the vowels.", eliminates: "run" },
            { say: "They have found us already.", eliminates: "seek" }
          ],
          why: "<i>Cūra</i> is “care”, and <i>cūrō</i> is “care for”. When doctors do it well, it is “heal, cure”." },
        { id: "c36-acts-8", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [n("Librum", "acc", "liber"), T(inf("exigere", "exigō", "to drive out, exact; complete, perfect")), P(v("cupiō", "cupiō", "I desire"), ".")],
          translation: "I desire to <b>complete</b> the book.",
          options: meanings([["finish", "complete"], ["start", "begin"], ["read", "read"], ["write", "write"]]), answer: "finish",
          whyNot: {
            start: "“Begin” is <i>incipere</i>.",
            read: "“Read” is <i>legere</i>.",
            write: "“Write” is <i>scrībere</i>."
          },
          clues: [
            { say: "The <i>ex-</i> of the verb goes through to the end.", eliminates: "start" },
            { say: "It is no word for the eyes.", eliminates: "read" }
          ],
          why: "<i>Ex</i> and <i>agō</i>, “drive”: <i>exigō</i> drives someone out, or drives a work through to its end: “complete, perfect”." },
        { id: "c36-acts-9", type: "choice", shuffle: true, gap: true, prompt: "“They <u>drove</u> the tyrant out of the city.”" + GAP_PROMPT,
          words: [n("Tyrannum", "acc", "tyrannus"), EX("ex"), AFTER(n("urbe", "abl", "urbs"), "ex"), P(T(v("exēgērunt", "exigō", "they drove out")), ".")],
          translation: "They <b>drove</b> the tyrant <b>out</b> of the city.",
          options: forms(["exēgērunt", "exigunt", "coēgērunt", "exāctus est"]), answer: "exēgērunt",
          whyNot: {
            "exigunt": "That is “they drive out”, now.",
            "coēgērunt": "That is “they forced”: <i>co-</i> is “together”, not “out”.",
            "exāctus est": "That is “he was driven out”: a passive has no object."
          },
          clues: [
            { say: "The first part of the verb says “out”.", eliminates: "coēgērunt" },
            { say: "It is over: “they drove”.", eliminates: "exigunt" }
          ],
          why: "<i>Exigō, exigere, exēgī, exāctum</i>: <i>agō</i> with <i>ex-</i>. Its perfect is <i>ēgī</i> with <i>ex-</i>, <i>exēgī</i>." },
        { id: "c36-acts-10", type: "choice", shuffle: true, prompt: THIRD("carpō, carpere"),
          options: forms(["carpsī", "cēpī", "coepī", "carptum"]), answer: "carpsī",
          whyNot: {
            "cēpī": "That is “I took”, from <i>capiō</i>.",
            "coepī": "That is “I began”.",
            "carptum": "That is its fourth part."
          },
          clues: [
            { say: "Its <b>r</b> stays in every part.", eliminates: "cēpī" },
            { say: "“I …” ends in <b>-ī</b> here.", eliminates: "carptum" }
          ],
          why: "<i>Carp-</i> and <b>-sī</b>: <i>carpsī</i>, as <i>scrīpsī</i> from <i>scrībō</i>. The parts: <i>carpō, carpere, carpsī, carptum</i>." },
        { id: "c36-acts-11", type: "choice", shuffle: true, prompt: THIRD("contemnō, contemnere"),
          options: forms(["contempsī", "contudī", "contemptum", "contemnam"]), answer: "contempsī",
          whyNot: {
            "contudī": "That is “I crushed”, from <i>contundō</i>.",
            "contemptum": "That is its fourth part.",
            "contemnam": "That is “I will despise”, no part of the entry."
          },
          clues: [
            { say: "“I …” in the perfect ends in <b>-ī</b>.", eliminates: "contemnam" },
            { say: "It keeps the <b>m</b> of <i>contemnō</i>.", eliminates: "contudī" }
          ],
          why: "<i>Contemnō, contemnere, contempsī, contemptum</i>: “contempt” in English shows the fourth part." },
        { id: "c36-acts-12", type: "choice", shuffle: true, gap: true, prompt: "“The chains <u>were crushed</u> by them.”" + GAP_PROMPT,
          words: [S(n("Vincula", "nom", "vinculum")), AB("ab"), AFTER(pr("eīs", "abl", "is", "them"), "ab"), P(T(ppv("contūsa sunt", "contundō", "were crushed")), ".")],
          translation: "The chains <b>were crushed</b> by them.",
          options: forms(["contūsa sunt", "contūsus est", "contudērunt", "contempta sunt"]), answer: "contūsa sunt",
          whyNot: {
            "contūsus est": "<i>Vincula</i> is neuter plural, not one “he”.",
            "contudērunt": "That is “they crushed”: active, with an object.",
            "contempta sunt": "That is “were despised”, from <i>contemnō</i>."
          },
          clues: [
            { say: "The chains did nothing: something was done to them.", eliminates: "contudērunt" },
            { say: "The chains are more than one.", eliminates: "contūsus est" }
          ],
          why: "<i>Contundō, contundere, contudī, contūsum</i>: the fourth part and <i>sunt</i> make the passive, “were crushed”." },
        { id: "c36-acts-13", type: "choice", shuffle: true, prompt: LATIN("Take care of your (sg.) mother!"),
          options: forms(["Mātrem cūrā!", "Mātrī cūrā!", "Māter cūrat", "Mātrem cūrat"]), answer: "Mātrem cūrā!",
          whyNot: {
            "Mātrī cūrā!": "<i>Cūrō</i> has an object, as “heal” has.",
            "Māter cūrat": "That is “mother cares”: a fact.",
            "Mātrem cūrat": "That is “he cares for his mother”: a fact."
          },
          clues: [
            { say: "It is an order, and the mother does not act.", eliminates: "Māter cūrat" },
            { say: "“Take care of” is one verb with an object.", eliminates: "Mātrī cūrā!" }
          ],
          why: "<i>Cūrā</i> is the order, <i>mātrem</i> its object. English needs three words, “take care of”, for one of Latin." },
        { id: "c36-acts-14", type: "choice", shuffle: true, prompt: "<i>Recreō</i> is <i>re-</i>, “again”, and which verb?",
          options: forms(["creō", "crēdō", "currō", "cūrō"]), answer: "creō",
          whyNot: {
            "crēdō": "That is “believe”, with a <b>d</b>.",
            "currō": "That is “run”, with a double <b>r</b> and no <b>e</b>.",
            "cūrō": "That is “care for”. No <b>u</b> stands in <i>recreō</i>."
          },
          clues: [
            { say: "Take <i>re-</i> away and look at what is left.", eliminates: "crēdō" },
            { say: "It has nothing to do with running.", eliminates: "currō" }
          ],
          why: "<i>Creō</i> is “create”. <i>Recreō</i> creates again: it makes someone new, “refresh, restore, cheer”." }
      ]
    },

    /* 12 ----------------------------------------------------------------- */
    {
      id: "c36-words", n: 12, title: "Reader, Bond, Desire", notebook: "c36-jussive",
      blurb: "The other new words of the chapter.",
      briefing: [
        { mood: "wave", say: "Three nouns: <i>vinculum</i>, a chain or a bond; <i>cupīdō, cupīdinis</i>, desire; and <i>lēctor</i>, a reader, or <i>lēctrīx</i> if she is a woman." },
        { mood: "think", say: "<i>Dēcernō</i> is “decide, decree”: a senate does it. After it <i>ut</i> can stand: “they decreed that …”." },
        { mood: "think", say: "<i>Requīrō</i> has <i>quaerō</i> in it: “seek, ask for”, and also “miss, need”. <i>Ērudiō</i> is “educate, teach”." },
        { mood: "think", say: "Two adverbs: <i>cōtīdiē</i>, “every day”, and <i>fortasse</i>, “perhaps”. And <i>ōrō</i> is “beg”, but also “speak, plead”." },
        { mood: "point", point: "notebook", say: "Some look like older words: <i>accēdit</i> comes near, <i>accipit</i> receives. The Notebook has the clause that you will meet." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "cupīdō, cupīdinis, f.: desire, passion" },
          { k: "nom", text: "vinculum, vinculī, n.: bond, chain" },
          { k: "nom", text: "lēctor, m., lēctrīx, f.: reader" },
          { k: "verb", text: "dēcernō: decide, decree; requīrō: miss" },
          { k: "verb", text: "accēdit: comes near; accipit: receives" }
        ]
      },
      questions: [
        { id: "c36-words-1", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [A(pr("Magna", "nom", "magnus", "great"), "cupīdō"), T(n("cupīdō", "nom", "cupīdō")), n("librōrum", "gen", "liber", { g: "of books" }), pr("mē", "acc", "ego", "me"), P(v("tenet", "teneō", "holds"), ".")],
          translation: "A great <b>desire</b> for books holds me.",
          options: meanings([["craving", "desire"], ["amount", "number"], ["dread", "fear"], ["custom", "habit"]]), answer: "craving",
          whyNot: {
            amount: "“Number” is <i>numerus</i>.",
            dread: "“Fear” is <i>timor</i> or <i>metus</i>.",
            custom: "“Habit” is <i>mōs</i>."
          },
          clues: [
            { say: "It comes from <i>cupiō</i>.", eliminates: "dread" },
            { say: "It sits in my heart, not on my shelf.", eliminates: "amount" }
          ],
          why: "<i>Cupiō</i> is “desire”, and <i>cupīdō</i> is the noun to it. As a name, <i>Cupīdō</i> is the winged son of Venus." },
        { id: "c36-words-2", type: "choice", shuffle: true, gap: true, prompt: "“Don’t obey <u>desire</u>!”" + GAP_PROMPT,
          words: [NOLI(), T(GOES(n("cupīdinī", "dat", "cupīdō"), "pāreō")), P(inf("pārēre", "pāreō", "to obey"), "!")],
          translation: "Don’t obey <b>desire</b>!",
          options: forms(["cupīdinī", "cupīdinem", "cupīdine", "cupīdinis"]), answer: "cupīdinī",
          whyNot: {
            "cupīdinem": "<i>Pāreō</i> has no object: “be obedient <b>to</b>”.",
            "cupīdine": "The ablative says “by” or “with”.",
            "cupīdinis": "The genitive says “of desire”."
          },
          clues: [
            { say: "Think of <i>pāreō</i> word for word: “be obedient to”.", eliminates: "cupīdinem" },
            { say: "There is no “of” in it.", eliminates: "cupīdinis" }
          ],
          why: "The stem is <i>cupīdin-</i>, and <i>pāreō</i> goes with a dative: <i>cupīdinī</i>." },
        { id: "c36-words-3", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [T(n("Vinculum", "nom", "vinculum")), pr("eum", "acc", "is", "him"), NON(), P(v("tenēbit", "teneō", "will hold"), ".")],
          translation: "A <b>chain</b> will not hold him.",
          options: meanings([["iron", "chain"], ["talk", "word"], ["rule", "law"], ["pal", "friend"]]), answer: "iron",
          whyNot: {
            talk: "“Word” is <i>verbum</i>.",
            rule: "“Law” is <i>lēx</i>.",
            pal: "“Friend” is <i>amīcus</i>."
          },
          clues: [
            { say: "One can touch it: it lies around his hand.", eliminates: "rule" },
            { say: "It is a thing and no person.", eliminates: "pal" }
          ],
          why: "<i>Vinculum</i> is what binds: a chain or a bond. It is neuter, so the plural is <i>vincula</i>." },
        { id: "c36-words-4", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [n("Senātus", "nom", "senātus"), pr("hoc", "acc", "hic", "this"), T(inf("dēcernere", "dēcernō", "to decide, settle, decree")), P(v("potest", "possum", "can"), ".")],
          translation: "The senate can <b>decide</b> this.",
          options: meanings([["resolve", "decide"], ["deny", "deny"], ["know", "know"], ["begin", "begin"]]), answer: "resolve",
          whyNot: {
            deny: "“Deny” is <i>negāre</i>.",
            know: "“Know” is <i>scīre</i>.",
            begin: "“Begin” is <i>incipere</i>."
          },
          clues: [
            { say: "It is the work of a senate, more than knowing.", eliminates: "know" },
            { say: "The senators vote, and then the thing is settled.", eliminates: "begin" }
          ],
          why: "<i>Cernō</i> is “distinguish, discern”: who has told one thing from another can settle it. English “decree” is its child." },
        { id: "c36-words-5", type: "choice", shuffle: true, gap: true, prompt: "“They decreed that peace <u>be made</u>.”" + GAP_PROMPT,
          words: [v("Dēcrēvērunt", "dēcernō", "they decreed"), UTJ(), n("pāx", "nom", "pāx"), P(T(sv("fieret", "fīō", "should be made")), ".")],
          translation: "They decreed that peace <b>be made</b>.",
          options: forms(["fieret", "fīat", "fit", "faceret"]), answer: "fieret",
          whyNot: {
            "fīat": "That follows a present, <i>dēcernunt</i>.",
            "fit": "<i>Fit</i> is a fact, “it is made”. A decree wants a subjunctive.",
            "faceret": "That is active: peace makes nothing, it is made."
          },
          clues: [
            { say: "Peace does not act.", eliminates: "faceret" },
            { say: "The main verb is past.", eliminates: "fīat" }
          ],
          why: "<i>Dēcernō, dēcernere, dēcrēvī, dēcrētum</i>: after the past <i>dēcrēvērunt</i> stands the imperfect subjunctive." },
        { id: "c36-words-6", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [n("Frātrem", "acc", "frāter"), A(pr("meum", "acc", "meus", "my"), "Frātrem"), T(inf("requīrere", "requīrō", "to seek, ask for; miss, need, require")), P(v("incipiō", "incipiō", "I am beginning"), ".")],
          translation: "I am beginning to <b>miss</b> my brother.",
          options: meanings([["lack", "miss"], ["see", "see"], ["hear", "hear"], ["send", "send"]]), answer: "lack",
          whyNot: {
            see: "“See” is <i>vidēre</i>.",
            hear: "“Hear” is <i>audīre</i>.",
            send: "“Send” is <i>mittere</i>."
          },
          clues: [
            { say: "My brother is far from me.", eliminates: "see" },
            { say: "He went by himself.", eliminates: "send" }
          ],
          why: "<i>Re-</i> and <i>quaerō</i>: I look for him again and again, and so I “miss, need” him. English “require” comes from it." },
        { id: "c36-words-7", type: "choice", shuffle: true, prompt: THIRD("requīrō, requīrere"),
          options: forms(["requīsīvī", "quaesīvī", "requīsītum", "requīram"]), answer: "requīsīvī",
          whyNot: {
            "quaesīvī": "That is “I sought”, from <i>quaerō</i> alone.",
            "requīsītum": "That is its fourth part.",
            "requīram": "That is “I will miss”, no part of the entry."
          },
          clues: [
            { say: "The <i>re-</i> stays in every part.", eliminates: "quaesīvī" },
            { say: "“I …” in the perfect ends in <b>-ī</b>.", eliminates: "requīsītum" }
          ],
          why: "<i>Quaerō, quaesīvī</i> and <i>requīrō, requīsīvī</i>: after <i>re-</i> the <b>ae</b> becomes <b>ī</b>." },
        { id: "c36-words-8", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [n("Librī", "nom", "liber"), n("puerōs", "acc", "puer"), T(inf("ērudīre", "ērudiō", "to educate, teach, instruct")), P(v("possunt", "possum", "can"), ".")],
          translation: "Books can <b>educate</b> boys.",
          options: meanings([["instruct", "educate"], ["hear", "hear"], ["find", "find"], ["feel", "feel"]]), answer: "instruct",
          whyNot: {
            hear: "“Hear” is <i>audīre</i>.",
            find: "“Find” is <i>invenīre</i>.",
            feel: "“Feel” is <i>sentīre</i>."
          },
          clues: [
            { say: "Books have no ears.", eliminates: "hear" },
            { say: "What does a book do for the one who reads it?", eliminates: "find" }
          ],
          why: "The <i>ē-</i> is “out”: <i>ērudiō</i> takes the roughness out of someone. English “erudite” means “well taught”." },
        { id: "c36-words-9", type: "choice", shuffle: true, gap: true, prompt: "“My daughter is a <u>reader</u>.”" + GAP_PROMPT,
          words: [n("Fīlia", "nom", "fīlia"), A(pr("mea", "nom", "meus", "my"), "Fīlia"), T(n("lēctrīx", "nom", "lēctor", { g: "reader" })), P(v("est", "sum", "is"), ".")],
          translation: "My daughter is a <b>reader</b>.",
          options: forms(["lēctrīx", "lēctor", "lēctrīcem", "lēctrīcēs"]), answer: "lēctrīx",
          whyNot: {
            "lēctor": "That is a boy or a man who reads. <i>Fīlia</i> is neither.",
            "lēctrīcem": "“Is” has no object. It links two nominatives.",
            "lēctrīcēs": "That is “readers”: more than one."
          },
          clues: [
            { say: "She is one reader.", eliminates: "lēctrīcēs" },
            { say: "<i>Est</i> links. It takes no accusative.", eliminates: "lēctrīcem" }
          ],
          why: "<b>-tor</b> names a man who does it, <b>-trīx</b> a woman: <i>lēctor</i> and <i>lēctrīx</i>, from <i>legō, lēctum</i>." },
        { id: "c36-words-10", type: "choice", shuffle: true, gap: true, prompt: "“Friendship is a great <u>bond</u>.”" + GAP_PROMPT,
          words: [n("Amīcitia", "nom", "amīcitia"), T(n("vinculum", "nom", "vinculum")), A(pr("magnum", "nom", "magnus", "great"), "vinculum"), P(v("est", "sum", "is"), ".")],
          translation: "Friendship is a great <b>bond</b>.",
          options: forms(["vinculum", "vincula", "vinculō", "vinculī"]), answer: "vinculum",
          whyNot: {
            "vincula": "That is “bonds”, more than one.",
            "vinculō": "“Is” links two nominatives. That is a dative or an ablative.",
            "vinculī": "That is “of a bond”."
          },
          clues: [
            { say: "It is one bond.", eliminates: "vincula" },
            { say: "There is no “of” in it.", eliminates: "vinculī" }
          ],
          why: "A <i>vinculum</i> can be a chain, or the bond between friends. After <i>est</i> it is a nominative, with <i>magnum</i>." },
        { id: "c36-words-11", type: "sentence", shuffle: true, prompt: MEAN_PROMPT,
          words: [n("Ōrātōrēs", "nom", "ōrātor", { g: "the speakers" }), n("causam", "acc", "causa", { g: "case, cause" }), n("cīvis", "gen", "cīvis", { g: "of a citizen" }), P(T(v("ōrant", "ōrō", "speak, plead; beg, beseech, entreat, pray")), ".")],
          translation: "The speakers <b>plead</b> a citizen’s case.",
          options: meanings([["speak", "plead"], ["hear", "hear"], ["leave", "leave"], ["fear", "fear"]]), answer: "speak",
          whyNot: {
            hear: "“Hear” is <i>audiunt</i>.",
            leave: "“Leave” is <i>relinquunt</i>.",
            fear: "“Fear” is <i>timent</i>."
          },
          clues: [
            { say: "They help the citizen.", eliminates: "leave" },
            { say: "They use their voices, not their ears.", eliminates: "hear" }
          ],
          why: "<i>Ōrō</i> is first of all “speak, plead”: that is what an <i>ōrātor</i> does. From there it is a step to “beg, pray”." },
        { id: "c36-words-12", type: "choice", shuffle: true, gap: true, prompt: "“<u>Every day</u> I write to you (sg.).”" + GAP_PROMPT,
          words: [T(COTIDIE("Cōtīdiē")), AD(), AFTER(pr("tē", "acc", "tū", "you (sg.)"), "ad"), P(v("scrībō", "scrībō", "I write"), ".")],
          translation: "<b>Every day</b> I write to you (sg.).",
          options: forms(["Cōtīdiē", "Hodiē", "Crās", "Numquam"]), answer: "Cōtīdiē",
          whyNot: {
            "Hodiē": "That is “today”: one day only.",
            "Crās": "That is “tomorrow”.",
            "Numquam": "That is “never”."
          },
          clues: [
            { say: "It says that I do write.", eliminates: "Numquam" },
            { say: "It is more than this one day.", eliminates: "Hodiē" }
          ],
          why: "<i>Hodiē</i> is “on this day”, <i>cōtīdiē</i> “on as many days as there are”. Both have <i>diē</i> in them." },
        { id: "c36-words-13", type: "choice", shuffle: true, gap: true, prompt: "“The girl <u>approaches</u> the gate.”" + GAP_PROMPT,
          words: [n("Puella", "nom", "puella"), AD(), AFTER(n("portam", "acc", "porta"), "ad"), P(T(v("accēdit", "accēdō", "approaches")), ".")],
          translation: "The girl <b>approaches</b> the gate.",
          options: forms(["accēdit", "accipit", "cadit", "discēdit"]), answer: "accēdit",
          whyNot: {
            "accipit": "That is “she receives”, from <i>capiō</i>.",
            "cadit": "That is “she falls”.",
            "discēdit": "That is “she goes away”: <i>dis-</i>, “apart”."
          },
          clues: [
            { say: "She gets nearer, not farther.", eliminates: "discēdit" },
            { say: "She takes nothing in her hands.", eliminates: "accipit" }
          ],
          why: "<i>Ad</i> and <i>cēdō</i>, “go”: <i>accēdō</i>. <i>Accipiō</i> has <i>ad</i> in it too, but its verb is <i>capiō</i>, “take”." },
        { id: "c36-words-14", type: "choice", shuffle: true, prompt: "<i>Cupīdō</i> is the noun to which verb?",
          options: forms(["cupiō", "capiō", "cōgō", "cūrō"]), answer: "cupiō",
          whyNot: {
            "capiō": "That is “take”. Look at the first vowel.",
            "cōgō": "That is “force”. Desire is something else.",
            "cūrō": "That is “care for”. Its noun is <i>cūra</i>."
          },
          clues: [
            { say: "The noun of this verb is not <i>cūra</i>.", eliminates: "cūrō" },
            { say: "It has the same first vowel as <i>cupīdō</i>.", eliminates: "capiō" }
          ],
          why: "<i>Cupiō</i>, “I desire”, and <i>cupīdō</i>, “desire”. English “cupidity” is a greedy desire." }
      ]
    },

    /* 13 ----------------------------------------------------------------- */
    {
      id: "c36-final", n: 13, title: "The Order of the Day", notebook: "c36-jussive",
      blurb: "Everything of the chapter in one file.",
      briefing: [
        { mood: "wave", say: "The last file has a little of everything: orders with <i>ut</i> and <i>nē</i>, <i>fīō</i> in all its tenses, and the new words." },
        { mood: "think", say: "For an order, ask three things. Which verb gives it? Which case does the person have? Is the main verb past?" },
        { mood: "point", point: "notebook", say: "If a form will not come, look into the Notebook: the clause after <i>imperat</i> and <i>imperāvit</i>, and the rows of <i>fīō</i>." },
        { mood: "think", say: "For <i>fīō</i>, ask: does someone make something, or is something made? <i>Facit</i> acts, <i>fit</i> happens." },
        { mood: "search", say: "And do not trust the English “to”. Sometimes it is <i>ut</i>, sometimes an infinitive: the main verb decides." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "dat", text: "eīs imperō ut veniant, nē veniant" },
          { k: "acc", text: "eōs rogāvī ut venīrent" },
          { k: "acc", text: "eōs venīre iubeō, cōgō, volō" },
          { k: "verb", text: "fīō, fierī, factus sum: the passive of faciō" },
          { k: "nom", text: "rēx fit: he becomes king" }
        ]
      },
      questions: [
        { id: "c36-final-1", type: "choice", shuffle: true, gap: true, prompt: "“He will command us to <u>work</u>.”" + GAP_PROMPT,
          words: [GOES(pr("Nōbīs", "dat", "ego", "us"), "imperō"), v("imperābit", "imperō", "he will command"), UTJ(), P(T(sv("labōrēmus", "labōrō", "we should work")), ".")],
          translation: "He will command us <b>to work</b>.",
          options: forms(["labōrēmus", "labōrārēmus", "labōrābimus", "labōrāre"]), answer: "labōrēmus",
          whyNot: {
            "labōrārēmus": "That follows a past main verb. <i>Imperābit</i> is a future.",
            "labōrābimus": "“We will work” is told as a fact. It is only commanded.",
            "labōrāre": "<i>Ut</i> takes no infinitive."
          },
          clues: [
            { say: "Nothing in the sentence is past.", eliminates: "labōrārēmus" },
            { say: "Nobody says that we will do it.", eliminates: "labōrābimus" }
          ],
          why: "After a future, as after a present, stands the present subjunctive: <i>imperat</i> or <i>imperābit ut labōrēmus</i>." },
        { id: "c36-final-2", type: "sentence", shuffle: true, prompt: CLAUSE_PROMPT,
          words: [v("Negant", "negō", "they deny"), pr("nōs", "acc", "ego", "we, us"), P(T(inf("errāre", "errō", "to err, make a mistake")), ".")],
          translation: "They deny that we <b>are making a mistake</b>.",
          options: says3(), answer: "ist",
          whyNot: {
            iq: "No question word stands there.",
            jnc: "An order would have <i>ut</i> or <i>nē</i>, and a subjunctive.",
            purp: "A purpose would have <i>ut</i> or <i>nē</i>, and a subjunctive."
          },
          clues: [
            { say: "Look for a “why” or a “who”: there is none.", eliminates: "iq" },
            { say: "They want nothing from us. They only say something.", eliminates: "jnc" }
          ],
          why: "The accusative <i>nōs</i> and an infinitive after a verb of saying: they say a fact, “that we are making a mistake”." },
        { id: "c36-final-3", type: "choice", shuffle: true, prompt: SAYSEN("fīō", "you (pl.) become"),
          options: forms(["fītis", "fīs", "fīētis", "facitis"]), answer: "fītis",
          whyNot: {
            "fīs": "That is “you (sg.) become”.",
            "fīētis": "That is “you (pl.) will become”.",
            "facitis": "That is “you (pl.) make”."
          },
          clues: [
            { say: "It is so now, not later.", eliminates: "fīētis" },
            { say: "It is said to more than one.", eliminates: "fīs" }
          ],
          why: "The stem <i>fī-</i> and <b>-tis</b>, “you (pl.)”: <i>fītis</i>, as <i>audītis</i>." },
        { id: "c36-final-4", type: "choice", shuffle: true, prompt: SAYSEN("fīō", "it will have been done"),
          options: forms(["factum erit", "factum erat", "fīet", "factum est"]), answer: "factum erit",
          whyNot: {
            "factum erat": "That is “it had been done”.",
            "fīet": "That is “it will be done”: not over at that time.",
            "factum est": "That is “it was done” or “it has been done”."
          },
          clues: [
            { say: "It lies in the future.", eliminates: "factum erat" },
            { say: "By then it is over: two words are needed.", eliminates: "fīet" }
          ],
          why: "“Will have” is the future perfect: the participle and <i>erit</i>, as in <i>laudātum erit</i>." },
        { id: "c36-final-5", type: "choice", shuffle: true, gap: true, prompt: "“The doctor <u>was caring for</u> us.”" + GAP_PROMPT,
          words: [n("Medicus", "nom", "medicus", { g: "doctor" }), pr("nōs", "acc", "ego", "us"), P(T(v("cūrābat", "cūrō", "was caring for")), ".")],
          translation: "The doctor <b>was caring for</b> us.",
          options: forms(["cūrābat", "cūrābit", "cūrat", "cūrāret"]), answer: "cūrābat",
          whyNot: {
            "cūrābit": "That is “will care for”.",
            "cūrat": "That is “cares for”, now.",
            "cūrāret": "That is a subjunctive: it stands after <i>ut</i> or <i>nē</i>."
          },
          clues: [
            { say: "It lies in the past.", eliminates: "cūrābit" },
            { say: "It is told as a fact, without <i>ut</i>.", eliminates: "cūrāret" }
          ],
          why: "“Was …ing” is the imperfect, with <b>-bā-</b> before the ending: <i>cūrābat</i>." },
        { id: "c36-final-6", type: "choice", shuffle: true, prompt: SAYS("Tē numquam contemnam"),
          options: meanings([["loyal", "I will never despise you (sg.)"], ["nowno", "I never despise you (sg.)"], ["youme", "You (sg.) will never despise me"], ["crush", "I will never crush you (sg.)"]]), answer: "loyal",
          whyNot: {
            nowno: "“I despise” is <i>contemnō</i>.",
            youme: "<i>Tē</i> is the object, and <i>contemnam</i> is “I”.",
            crush: "“I will crush” is <i>contundam</i>, from <i>contundō</i>."
          },
          clues: [
            { say: "Who does it? Look at the ending in <b>-am</b>.", eliminates: "youme" },
            { say: "It is not <i>contundam</i>: look at the middle.", eliminates: "crush" }
          ],
          why: "<i>Contemnam</i> is a future here, “I will despise”. The first person future ends in <b>-am</b>, as in <i>audiam</i>." },
        { id: "c36-final-7", type: "choice", shuffle: true, gap: true, prompt: "“The senate <u>had decreed</u> this.”" + GAP_PROMPT,
          words: [n("Senātus", "nom", "senātus"), pr("hoc", "acc", "hic", "this"), P(T(v("dēcrēverat", "dēcernō", "had decreed")), ".")],
          translation: "The senate <b>had decreed</b> this.",
          options: forms(["dēcrēverat", "dēcrēvit", "dēcernēbat", "dēcrētum erat"]), answer: "dēcrēverat",
          whyNot: {
            "dēcrēvit": "That is “decreed” or “has decreed”.",
            "dēcernēbat": "That is “was decreeing”: not yet over.",
            "dēcrētum erat": "That is “had been decreed”: a passive."
          },
          clues: [
            { say: "The senate did it. The verb is active.", eliminates: "dēcrētum erat" },
            { say: "It was over at that time.", eliminates: "dēcernēbat" }
          ],
          why: "“Had” is the pluperfect: the perfect stem <i>dēcrēv-</i> and <b>-erat</b>." },
        { id: "c36-final-8", type: "choice", shuffle: true, prompt: ORDER("Nōlī discēdere!", "Mihi imperāvit"),
          options: forms(["nē discēderem", "nē discēdam", "nē discēderēs", "ut discēderem"]), answer: "nē discēderem",
          whyNot: {
            "nē discēdam": "That follows a present. <i>Imperāvit</i> is past.",
            "nē discēderēs": "That is “you (sg.)”. The order went to me: <i>mihi</i>.",
            "ut discēderem": "Then he commanded me to go away. The “not” is missing."
          },
          clues: [
            { say: "The order said “don’t!”.", eliminates: "ut discēderem" },
            { say: "Who heard it? <i>Mihi</i> names the person.", eliminates: "nē discēderēs" }
          ],
          why: "Three steps: “not” is <i>nē</i>, the main verb is past, and the one who must obey is “I”. So: <i>nē discēderem</i>." },
        { id: "c36-final-9", type: "choice", shuffle: true, gap: true, prompt: "“I <u>want</u> you (sg.) to stay.”" + GAP_PROMPT,
          words: [pr("Tē", "acc", "tū", "you (sg.)"), inf("manēre", "(re)maneō", "to stay"), P(T(v("volō", "volō", "I want")), ".")],
          translation: "I <b>want</b> you (sg.) to stay.",
          options: forms(["volō", "rogō", "imperō", "moneō"]), answer: "volō",
          whyNot: {
            "rogō": "“I ask” would have <i>tē</i> and <i>ut maneās</i>.",
            "imperō": "“I command” would have <i>tibi</i> and <i>ut maneās</i>.",
            "moneō": "“I advise” would have <i>tē</i> and <i>ut maneās</i>."
          },
          clues: [
            { say: "It is a wish. I give no order.", eliminates: "imperō" },
            { say: "I do not ask you (sg.): I only tell what I would like.", eliminates: "rogō" }
          ],
          why: "<i>Volō</i> goes with an infinitive, as <i>iubeō</i> and <i>cōgō</i> do: <i>tē manēre volō</i>." },
        { id: "c36-final-10", type: "sentence", shuffle: true, prompt: CLAUSE_PROMPT,
          words: [n("Omnēs", "nom", "omnis"), v("ōrant", "ōrō", "pray"), UTJ(), n("pāx", "nom", "pāx"), P(T(sv("fīat", "fīō", "should be made")), ".")],
          translation: "All pray that peace <b>be made</b>.",
          options: uts4(), answer: "jnc",
          whyNot: {
            purp: "The clause is what they pray for, not why they pray.",
            res: "No “so” stands before <i>ut</i>.",
            fact: "“As peace is made” would have the indicative <i>fit</i>."
          },
          clues: [
            { say: "There is no peace yet: it is no fact.", eliminates: "fact" },
            { say: "Look for a <i>tam</i> or an <i>ita</i>: there is none.", eliminates: "res" }
          ],
          why: "<i>Ōrant</i> asks for something, and the clause is that thing: “that peace should be made”." },
        { id: "c36-final-11", type: "choice", shuffle: true, prompt: LATIN("She asked me to come."),
          options: forms(["Mē rogāvit ut venīrem", "Mē rogāvit venīre", "Mihi rogāvit ut venīrem", "Mē rogāvit ut veniam"]), answer: "Mē rogāvit ut venīrem",
          whyNot: {
            "Mē rogāvit venīre": "“To come” is <i>ut</i> and a subjunctive after <i>rogō</i>.",
            "Mihi rogāvit ut venīrem": "<i>Rogō</i> has an object: “she asked me”.",
            "Mē rogāvit ut veniam": "<i>Veniam</i> follows a present. <i>Rogāvit</i> is past."
          },
          clues: [
            { say: "She asked in the past.", eliminates: "Mē rogāvit ut veniam" },
            { say: "<i>Rogō</i> is no <i>iubeō</i>: it wants a clause.", eliminates: "Mē rogāvit venīre" }
          ],
          why: "The person: <i>mē</i>, an object. The clause: <i>ut</i>. The tense: past, so the imperfect <i>venīrem</i>." },
        { id: "c36-final-12", type: "choice", shuffle: true, gap: true, prompt: "“Nothing <u>is done</u> without work.”" + GAP_PROMPT,
          words: [x("Sine", "sine", "without"), AFTER(n("labōre", "abl", "labor"), "sine"), n("nihil", "nom", "nihil"), P(T(v("fit", "fīō", "is done")), ".")],
          translation: "Nothing <b>is done</b> without work.",
          options: forms(["fit", "facit", "fīunt", "factus est"]), answer: "fit",
          whyNot: {
            "facit": "“He does nothing” would be active. Here nothing is done.",
            "fīunt": "That is “they are done”: more than one thing.",
            "factus est": "That is “he became”, or “he was made”."
          },
          clues: [
            { say: "It is told of every day, not of the past.", eliminates: "factus est" },
            { say: "“Nothing” does not act.", eliminates: "facit" }
          ],
          why: "<i>Fit</i> is the passive of <i>facit</i>: “is done”. <i>Nihil</i> is its subject." },
        { id: "c36-final-13", type: "choice", shuffle: true, prompt: "Three of these want <i>ut</i>. Which one wants an infinitive?",
          options: forms(["cōgit", "ōrat", "monet", "petit"]), answer: "cōgit",
          whyNot: {
            "ōrat": "<i>Mē ōrat ut veniam</i>.",
            "monet": "<i>Mē monet ut veniam</i>.",
            "petit": "<i>Ā mē petit ut veniam</i>."
          },
          clues: [
            { say: "It is no verb of begging.", eliminates: "ōrat" },
            { say: "It is no verb of advising.", eliminates: "monet" }
          ],
          why: "<i>Mē venīre cōgit</i>, “he forces me to come”: <i>cōgō</i> goes with <i>iubeō</i> and <i>volō</i>." },
        { id: "c36-final-14", type: "choice", shuffle: true, prompt: LATIN("Perhaps he will become king."),
          options: forms(["Fortasse rēx fīet", "Fortasse rēgem fīet", "Fortasse rēx fit", "Fortasse rēgem faciet"]), answer: "Fortasse rēx fīet",
          whyNot: {
            "Fortasse rēgem fīet": "“Become” has no object. It links two nominatives.",
            "Fortasse rēx fit": "That is “perhaps he is becoming king”, now.",
            "Fortasse rēgem faciet": "That is “perhaps he will make a king”."
          },
          clues: [
            { say: "He makes nobody king.", eliminates: "Fortasse rēgem faciet" },
            { say: "He is not king yet, and it is not going on now.", eliminates: "Fortasse rēx fit" }
          ],
          why: "<i>Fortasse</i>, “perhaps”, the nominative <i>rēx</i>, and the future of <i>fīō</i>: <i>fīet</i>, “he will become”." }
      ]
    }
  ];

  /* ------------------------------------------------------------------ export */
  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["36"] = {
    chapter: 36,
    grade: 9,
    title: "Tell them to come; fīō, “become”",
    bookTitle: "Jussive Noun Clauses; Fīō",
    jobs: {},
    method: [
      { title: "The order", text: "Imperō, rogō, moneō, hortor and their kind want ut, or nē for “not”. The infinitive is only the English way." },
      { title: "Who does it?", text: "The verb after ut is a subjunctive. Its ending names the one who must act: ut veniās, “you (sg.)”." },
      { title: "Fīō", text: "Fīō is the passive of faciō: become, happen, be made, be done. Its perfect is factus est." }
    ],
    wordList: {
      intro: "Every Latin word of chapter 36, and every older word that the sentences and questions of these case files use, with its full dictionary entry.",
      groups: [
        { title: "Chapter 36: nouns", items: [
          { la: "cupīdō, cupīdinis", note: "f.", en: "desire, passion" },
          { la: "lēctor, lēctōris (m.); lēctrīx, lēctrīcis (f.)", en: "reader" },
          { la: "vinculum, vinculī", note: "n.", en: "bond, chain, fetter" }
        ] },
        { title: "Chapter 36: other words", items: [
          { la: "cōtīdiē", en: "daily, every day" },
          { la: "fortasse", en: "perhaps" }
        ] },
        { title: "Chapter 36: verbs (principal parts)", items: [
          { la: "accēdō, accēdere, accessī, accessum", en: "to come (to), to approach" },
          { la: "carpō, carpere, carpsī, carptum", en: "to harvest, to pluck; to seize" },
          { la: "cōgō, cōgere, coēgī, coāctum", en: "to drive/bring together, to force, to compel" },
          { la: "contemnō, contemnere, contempsī, contemptum", en: "to despise, to scorn" },
          { la: "contundō, contundere, contudī, contūsum", en: "to beat, to crush, to bruise, to destroy" },
          { la: "cūrō, cūrāre, cūrāvī, cūrātum", en: "to care for, to attend to; to heal, to cure; to take care" },
          { la: "dēcernō, dēcernere, dēcrēvī, dēcrētum", en: "to decide, to settle, to decree" },
          { la: "ērudiō, ērudīre, ērudīvī, ērudītum", en: "to educate, to teach, to instruct" },
          { la: "exigō, exigere, exēgī, exāctum", en: "to drive out, to force out, to exact; to drive through, to complete, to perfect" },
          { la: "fīō, fierī, factus sum", en: "to occur, to happen; to become; to be made, to be done" },
          { la: "oblectō, oblectāre, oblectāvī, oblectātum", en: "to please, to amuse, to delight; to pass time pleasantly" },
          { la: "ōrō, ōrāre, ōrāvī, ōrātum", en: "to speak, to plead; to beg, to beseech, to entreat, to pray" },
          { la: "recreō, recreāre, recreāvī, recreātum", en: "to restore, to revive; to refresh, to cheer" },
          { la: "requīrō, requīrere, requīsīvī, requīsītum", en: "to seek, to ask for; to miss, to need, to require" },
          { la: "serēnō, serēnāre, serēnāvī, serēnātum", en: "to make clear, to brighten; to cheer up, to soothe" }
        ] },
        { title: "Older nouns (first declension)", items: [
          { la: "amīcitia, amīcitiae", note: "f.", en: "friendship" },
          { la: "causa, causae", note: "f.", en: "cause, reason; case, situation" },
          { la: "cūra, cūrae", note: "f.", en: "care, attention, caution, anxiety" },
          { la: "fēmina, fēminae", note: "f.", en: "woman" },
          { la: "fīlia, fīliae", note: "f.", en: "daughter" },
          { la: "fortūna, fortūnae", note: "f.", en: "fortune, luck" },
          { la: "nauta, nautae", note: "m.", en: "sailor" },
          { la: "poēta, poētae", note: "m.", en: "poet" },
          { la: "porta, portae", note: "f.", en: "gate, entrance, door" },
          { la: "puella, puellae", note: "f.", en: "girl" },
          { la: "rēgīna, rēgīnae", note: "f.", en: "queen" },
          { la: "rosa, rosae", note: "f.", en: "rose" },
          { la: "vīta, vītae", note: "f.", en: "life; mode of life" }
        ] },
        { title: "Older nouns (second declension)", items: [
          { la: "amīcus, amīcī (m.), and amīca, amīcae (f.)", en: "friend" },
          { la: "caelum, caelī", note: "n.", en: "sky, heaven" },
          { la: "discipulus, discipulī (m.); discipula, discipulae (f.)", en: "learner, pupil, student" },
          { la: "fīlius, fīliī", note: "m.", en: "son" },
          { la: "liber, librī", note: "m.", en: "book (not <i>līber</i>, “free”)" },
          { la: "magister, magistrī (m.); magistra, magistrae (f.)", en: "teacher" },
          { la: "medicus, medicī (m.); or medica, medicae (f.)", en: "doctor, physician" },
          { la: "numerus, numerī", note: "m.", en: "number" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" },
          { la: "somnus, somnī", note: "m.", en: "sleep" },
          { la: "tyrannus, tyrannī", note: "m.", en: "absolute ruler, tyrant" },
          { la: "verbum, verbī", note: "n.", en: "word" },
          { la: "vir, virī", note: "m.", en: "man, hero" }
        ] },
        { title: "Older nouns (third declension)", items: [
          { la: "as, assis", note: "m.", en: "an as (a small copper coin)" },
          { la: "cīvis, cīvis", note: "m./f.", en: "citizen" },
          { la: "cōnsul, cōnsulis", note: "m.", en: "consul" },
          { la: "dux, ducis", note: "m.", en: "leader, guide; commander, general" },
          { la: "frāter, frātris", note: "m.", en: "brother" },
          { la: "labor, labōris", note: "m.", en: "labor, work, toil; a work, production" },
          { la: "lēx, lēgis", note: "f.", en: "law, statute" },
          { la: "lūx, lūcis", note: "f.", en: "light" },
          { la: "māter, mātris", note: "f.", en: "mother" },
          { la: "mīles, mīlitis", note: "m.", en: "soldier" },
          { la: "mōs, mōris", note: "m.", en: "habit, custom, manner" },
          { la: "nāvis, nāvis", note: "f.", en: "ship, boat" },
          { la: "nēmō, nūllīus, nēminī, nēminem, nūllō, (or) nūllā", note: "m./f.", en: "no one, nobody (“of no one” and “from no one” are borrowed from <i>nūllus</i>)" },
          { la: "ōrātor, ōrātōris", note: "m.", en: "orator, speaker" },
          { la: "pater, patris", note: "m.", en: "father" },
          { la: "pāx, pācis", note: "f.", en: "peace" },
          { la: "rēx, rēgis", note: "m.", en: "king" },
          { la: "scrīptor, scrīptōris", note: "m.", en: "writer, author" },
          { la: "sōl, sōlis", note: "m.", en: "sun" },
          { la: "timor, timōris", note: "m.", en: "fear" },
          { la: "urbs, urbis", note: "f.", en: "city" }
        ] },
        { title: "Older nouns (fourth declension)", items: [
          { la: "metus, metūs", note: "m.", en: "fear, dread, anxiety" },
          { la: "senātus, senātūs", note: "m.", en: "senate" }
        ] },
        { title: "Older nouns (fifth declension)", items: [
          { la: "diēs, diēī", note: "m.", en: "day" }
        ] },
        { title: "Older nouns (not declined)", items: [
          { la: "nihil", note: "n.", en: "nothing" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "bonus, bona, bonum", en: "good, kind" },
          { la: "brevis, breve", en: "short, small, brief" },
          { la: "fortis, forte", en: "strong, brave" },
          { la: "magnus, magna, magnum", en: "large, great; important" },
          { la: "meus, mea, meum", en: "my" },
          { la: "multus, multa, multum", en: "much, many (<i>multa</i>: many things, much)" },
          { la: "noster, nostra, nostrum", en: "our, ours" },
          { la: "omnis, omne", en: "every, all" },
          { la: "quot", en: "how many, as many as" },
          { la: "sapiēns, (gen.) sapientis", en: "(as adj.) wise, judicious; (as noun) a wise man/woman, philosopher" },
          { la: "senex, senis", note: "m.", en: "old, aged; old man" },
          { la: "tantus, tanta, tantum", en: "so large, so great, of such a size" }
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
          { la: "accipiō, accipere, accēpī, acceptum", en: "to take (to oneself), to receive, to accept" },
          { la: "agō, agere, ēgī, āctum", en: "to drive, to lead, to do, to act; to pass, to spend (life or time)" },
          { la: "āmittō, āmittere, āmīsī, āmissum", en: "to send away; to lose, to let go" },
          { la: "amō, amāre, amāvī, amātum", en: "to love, to like" },
          { la: "audiō, audīre, audīvī, audītum", en: "to hear, to listen to" },
          { la: "cadō, cadere, cecidī, cāsūrum", en: "to fall" },
          { la: "capiō, capere, cēpī, captum", en: "to take, to capture, to seize, to get" },
          { la: "cēdō, cēdere, cessī, cessum", en: "to go, to withdraw, to yield to, to grant, to submit" },
          { la: "cernō, cernere, crēvī, crētum", en: "to distinguish, to discern, to perceive" },
          { la: "coepī, coepisse, coeptum", en: "began" },
          { la: "cōgitō, cōgitāre, cōgitāvī, cōgitātum", en: "to think, to ponder, to consider, to plan" },
          { la: "crēdō, crēdere, crēdidī, crēditum", en: "to believe, to trust (+acc. or dat.)" },
          { la: "creō, creāre, creāvī, creātum", en: "to create" },
          { la: "cupiō, cupere, cupīvī, cupītum", en: "to desire, to wish, to long for" },
          { la: "currō, currere, cucurrī, cursum", en: "to run, to rush, to move quickly" },
          { la: "dēfendō, dēfendere, dēfendī, dēfēnsum", en: "to ward off; to defend, to protect" },
          { la: "dīcō, dīcere, dīxī, dictum", en: "to say, to tell, to speak; to name, to call" },
          { la: "discēdō, discēdere, discessī, discessum", en: "to go away, to depart" },
          { la: "discō, discere, didicī", en: "to learn (only three principal parts)" },
          { la: "dō, dare, dedī, datum", en: "to give, to offer" },
          { la: "doceō, docēre, docuī, doctum", en: "to teach" },
          { la: "dormiō, dormīre, dormīvī, dormītum", en: "to sleep" },
          { la: "errō, errāre, errāvī, errātum", en: "to wander; to err, to go astray, to make a mistake" },
          { la: "exspectō, exspectāre, exspectāvī, exspectātum", en: "to look for, to expect, to await" },
          { la: "faciō, facere, fēcī, factum", en: "to make, to do, to accomplish" },
          { la: "ferō, ferre, tulī, lātum", en: "to bear, to carry, to bring; to suffer, to endure, to tolerate; to say, to report" },
          { la: "fugiō, fugere, fūgī, fugitūrum", en: "to flee, to hurry away; to escape, to go into exile; to avoid, to shun" },
          { la: "hortor, hortārī, hortātus sum", en: "to encourage, to urge" },
          { la: "imperō, imperāre, imperāvī, imperātum (+ dat.)", en: "to give orders, to command" },
          { la: "incipiō, incipere, incēpī, inceptum", en: "to begin" },
          { la: "inveniō, invenīre, invēnī, inventum", en: "to come upon, to find, to discover" },
          { la: "iubeō, iubēre, iussī, iussum", en: "to bid, to order, to command" },
          { la: "iuvō, iuvāre, iūvī, iūtum", en: "to help, to aid; to please" },
          { la: "labōrō, labōrāre, labōrāvī, labōrātum", en: "to labor, to work; to be in distress" },
          { la: "laudō, laudāre, laudāvī, laudātum", en: "to praise" },
          { la: "legō, legere, lēgī, lēctum", en: "to pick out, to choose, to read" },
          { la: "loquor, loquī, locūtus sum", en: "to say, to speak, to tell" },
          { la: "mittō, mittere, mīsī, missum", en: "to send, to let go" },
          { la: "moneō, monēre, monuī, monitum", en: "to remind, to advise, to warn" },
          { la: "moveō, movēre, mōvī, mōtum", en: "to move, to arouse, to affect" },
          { la: "mūtō, mūtāre, mūtāvī, mūtātum", en: "to change, to alter, to exchange" },
          { la: "negō, negāre, negāvī, negātum", en: "to deny, to say that … not" },
          { la: "nesciō, nescīre, nescīvī, nescītum", en: "not to know, to be ignorant" },
          { la: "nōlō, nōlle, nōluī", en: "not to wish, to be unwilling" },
          { la: "pāreō, pārēre, pāruī (+ dat.)", en: "to be obedient to, to obey" },
          { la: "persuādeō, persuādēre, persuāsī, persuāsum (+ dat.)", en: "to succeed in urging, to persuade, to convince" },
          { la: "petō, petere, petīvī, petītum", en: "to seek, to aim at, to beg, to beseech, to ask" },
          { la: "possum, posse, potuī", en: "to be able, can, could, to have power" },
          { la: "pugnō, pugnāre, pugnāvī, pugnātum", en: "to fight" },
          { la: "quaerō, quaerere, quaesīvī, quaesītum", en: "to seek, to strive for, to look for; to ask, to inquire, to inquire into" },
          { la: "relinquō, relinquere, relīquī, relictum", en: "to leave behind, to leave, to abandon, to desert" },
          { la: "respondeō, respondēre, respondī, respōnsum", en: "to answer" },
          { la: "rīdeō, rīdēre, rīsī, rīsum", en: "to laugh, to laugh at" },
          { la: "rogō, rogāre, rogāvī, rogātum", en: "to ask" },
          { la: "sciō, scīre, scīvī, scītum", en: "to know" },
          { la: "scrībō, scrībere, scrīpsī, scrīptum", en: "to write, to compose" },
          { la: "sedeō, sedēre, sēdī, sessum", en: "to sit" },
          { la: "sentiō, sentīre, sēnsī, sēnsum", en: "to feel, to perceive, to think, to experience, to sense" },
          { la: "servō, servāre, servāvī, servātum", en: "to preserve, to save, to keep, to guard" },
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist" },
          { la: "superō, superāre, superāvī, superātum", en: "to be above, to have the upper hand, to surpass; to overcome, to conquer" },
          { la: "taceō, tacēre, tacuī, tacitum", en: "to be silent, to leave unmentioned" },
          { la: "teneō, tenēre, tenuī, tentum", en: "to hold, to keep, to possess, to restrain" },
          { la: "terreō, terrēre, terruī, territum", en: "to frighten, to terrify" },
          { la: "timeō, timēre, timuī", en: "to fear, to be afraid (of)" },
          { la: "valeō, valēre, valuī, valitūrum", en: "to be strong, to have power; to be well" },
          { la: "veniō, venīre, vēnī, ventum", en: "to come, to arrive" },
          { la: "videō, vidēre, vīdī, vīsum", en: "to see; to observe, to understand" },
          { la: "vīvō, vīvere, vīxī, vīctum", en: "to live" },
          { la: "volō, velle, voluī", en: "to wish, to want, to be willing, to will" }
        ] },
        { title: "Older little words", items: [
          { la: "ā / ab (+abl.)", en: "from, away from; by (<i>ab</i> before a vowel or h)" },
          { la: "ad", note: "preposition (takes the accusative)", en: "to, up to, near to" },
          { la: "cognōscō, cognōscere, cognōvī, cognitum; nōscō, nōscere, nōvī, nōtum", en: "to become acquainted with, to learn, to recognize; in the perfect tenses, to know" },
          { la: "crās", en: "tomorrow" },
          { la: "cūr", en: "why" },
          { la: "diū", en: "long, for a long time" },
          { la: "et", en: "and; even" },
          { la: "ex (or) ē", note: "preposition (takes the ablative)", en: "out of, from, from within; by reason of, on account of" },
          { la: "heri", en: "yesterday" },
          { la: "hīc", en: "here" },
          { la: "hodiē", en: "today" },
          { la: "in", note: "preposition (+ abl.)", en: "in, on" },
          { la: "in", note: "preposition (+ acc.)", en: "into, toward; against" },
          { la: "ita", en: "so, thus" },
          { la: "nē", en: "not, in order that... not, that... not, in order not to" },
          { la: "nōn", en: "not" },
          { la: "numquam", en: "never" },
          { la: "quandō", en: "when" },
          { la: "saepe", en: "often" },
          { la: "semper", en: "always" },
          { la: "sī", en: "if" },
          { la: "sīc", en: "so, thus" },
          { la: "sine", note: "preposition (takes the ablative)", en: "without" },
          { la: "tam", en: "so, to such a degree" },
          { la: "ubi", en: "where, when" },
          { la: "ut (+ subj.)", en: "in order that, so that, that, in order to, so as to, to" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
