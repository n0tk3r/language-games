/*
 * Case Detective: chapter 32 of Wheelock's Latin (7th edition), the fifth chapter of 9th grade (Latin III).  (2.35)
 * Formation and Comparison of Adverbs; Volō, Mālō, Nōlō; Proviso Clauses.
 *
 * Thirteen case files, fourteen questions each:
 *     c32-how        1  the adverb of an adjective: longē, līberē; fortiter, celeriter; sapienter; facile
 *     c32-more       2  its comparison: fortius, fortissimē; celerrimē, facillimē; quam celerrimē
 *     c32-well       3  the irregular ones: bene, melius, optimē; male, magnopere, parum, multum, diū
 *     c32-which      4  adverb or adjective? both in sentences
 *     c32-volo       5  volō in the present: vīs, vult, vultis
 *     c32-nolo       6  nōlō and mālō in the present: nōn vīs, nōn vult; māvīs, māvult
 *     c32-tenses     7  the other tenses of the three: volēbam, volam, voluī
 *     c32-velim      8  their subjunctives: velim, vellem, voluerim, voluissem
 *     c32-noli       9  the infinitives and participles; nōlī and nōlīte with an infinitive: “don't!”
 *     c32-wish      10  the three in sentences: with an infinitive, with a thing, with someone else who acts; mālō … quam
 *     c32-dummodo   11  proviso clauses: dummodo with a subjunctive, dummodo nē
 *     c32-words     12  the chapter's words
 *     c32-final     13  everything together
 *
 * Adverbs, by the book. An adverb of the first and second declension is the adjective's base with -ē (longē, līberē,
 * pulchrē), one of the third the base with -iter (fortiter, celeriter, ācriter, fēlīciter), after a base in -nt- with -er
 * (sapienter); facile is its own. The comparative is the neuter singular of the comparative adjective (fortius), the
 * superlative the superlative adjective with -ē (fortissimē, celerrimē, facillimē). The irregular ones: bene, melius,
 * optimē; male, peius, pessimē; magnopere, magis, maximē; parum, minus, minimē; multum, plūs, plūrimum; diū, diūtius,
 * diūtissimē; prius, prīmum. Quam with a superlative: “as … as possible”.
 *
 * Volō, velle, voluī; nōlō (nōn and volō), nōlle, nōluī; mālō (magis and volō), mālle, māluī. The present is learned form by
 * form; the imperfect and the future go like agō (volēbam, volam, volēs), the perfect system like any verb. The present
 * subjunctive has the vowel of sim (velim, velīs, velit), the imperfect stands on the infinitive (vellem). No passive.
 * Nōlī and nōlīte with an infinitive forbid: nōlī timēre, “don't be afraid”.
 *
 * A proviso clause: dummodo, “provided that, so long as”, with a subjunctive; its “not” is nē.
 *
 * Never here: dum or modo alone for “provided that”; volō with ut or with a bare subjunctive; velim and vellem as wishes of
 * their own (“I would like”); eō (37), fīō (36), a deponent verb (34); volō from volāre, vīs from the noun vīs (each only
 * beside a warning); saepius and other adverbs outside the book's list.
 *
 * The cards: a form card (Latin); a card that names a form (TM: ps, is, pfs, pls …), a person card 1s to 3p; cards in plain
 * words with keys of their own. An adverb is a little word (no case, r: null) under the headword of its adjective, with
 * the English of this very form (“more bravely”).
 * Tags: "subjunctive" and "passive subjunctive", "imperative", "passive", "perfect passive", "infinitive", "subject"
 * (the subject of a passive verb), "describes X", "after X". Words carry case keys (nom … voc, verb) and one job:
 *   jobs:     asubj, the subject of an infinitive, chapter 25's job (js/units/ch25.js), defined again for the 9th grade's
 *             casebook: Volō tē manēre, “I want you (sg.) to stay”.
 */
(function (root) {
  "use strict";

  /* one job of the accusative (js/units/ch25.js, 8th grade), defined again for this casebook */
  var JOBS = {
    asubj: { key: "asubj", name: "Subject of an infinitive", abbr: "Subj. of inf.", question: "Who or what does the infinitive’s action?",
             job: "the one who does the action of an infinitive: an accusative", tag: "the infinitive’s subject",
             hook: "Beside an <b>infinitive</b> the one who acts is an <b>accusative</b>: <i>Volō tē manēre</i>, “I want you (sg.) to stay”; <i>Dīcō puellam venīre</i>, “I say that the girl is coming”.", of: "acc" }
  };

  /* ------------------------------------------------------------- vocabulary */
  /* lemma (the headword of the vocabulary file) -> a short meaning; it never gives the job away. The older words
     say what the units of chapters 9 to 27 say. */
  var LEX = {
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

  /* (2.35) chapter 32's prompts */
  /** the adverb of an adjective */
  function ADVOF(adj) { return "Which is the adverb of <i>" + adj + "</i>?"; }
  /** an adverb's comparative or superlative, by its English */
  function COMPOF(adv, en) { return "<i>" + adv + "</i>: which form says “" + en + "”?"; }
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
      id: "c32-how", n: 1, title: "How? In What Way?", notebook: "c32-adverbs",
      blurb: "Adverbs made from adjectives: -ē and -iter.",
      briefing: [
        { mood: "wave",
          say: "New witnesses, and they never say who or what. They say <b>how</b>: bravely, swiftly, freely. Their name is adverbs." },
        { mood: "point",
          say: "An adjective like <i>līber</i> gives its base and <b>-ē</b>: <b>līberē</b>, “freely”. From <i>longus</i> comes <b>longē</b>, “far”." },
        { mood: "think", show: "recap",
          say: "One like <i>fortis</i> gives its base and <b>-iter</b>: <b>fortiter</b>, “bravely”. After <b>-nt-</b> only <b>-er</b> is left: <b>sapienter</b>, “wisely”." },
        { mood: "search", point: "notebook",
          say: "An adverb goes with the verb and never changes its ending: one form for he, she and they. The chart is in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "līber: līberē, freely" },
          { k: "verb", text: "fortis: fortiter, bravely" },
          { k: "verb", text: "sapiēns: sapienter, wisely" },
          { k: "verb", text: "facilis: facile, easily" },
          { k: "verb", text: "It goes with the verb and never changes" }
        ]
      },
      questions: [
        { id: "c32-how-1", type: "sentence", shuffle: true,
          prompt: "Which question does the highlighted word answer?",
          words: [n("Cīvēs", "nom", "cīvis"), T(ADV("fortiter", "fortis", "bravely")), P(v("pugnābant", "pugnō", "were fighting"), ".")],
          translation: "The citizens were fighting <b>bravely</b>.",
          options: meanings([["way", "How did they fight?"], ["doer", "Who fought?"], ["spot", "Where did they fight?"], ["hour", "When did they fight?"]]), answer: "way",
          whyNot: {
            "doer": "The fighters are <i>cīvēs</i>, the subject.",
            "spot": "No place is named in this sentence.",
            "hour": "No time is named here. The verb alone says that it is past."
          },
          clues: [
            { say: "The people in this sentence are <i>cīvēs</i>.", eliminates: "doer" },
            { say: "“In the city” would name a place. No word here does.", eliminates: "spot" }
          ],
          why: "<i>Fortiter</i>, “bravely”, tells the way they fought. A word like that is an adverb: it goes with the verb." },
        { id: "c32-how-2", type: "choice", shuffle: true,
          prompt: ADVOF("longus"),
          options: forms(["longē", "longa", "longum", "longōs"]), answer: "longē",
          whyNot: {
            "longa": "<i>Longa</i> goes with a feminine noun: <i>via longa</i>.",
            "longum": "<i>Longum</i> goes with a neuter noun, or with one that is a direct object.",
            "longōs": "<i>Longōs</i> goes with more than one: <i>annōs longōs</i>."
          },
          clues: [
            { say: "<i>Via</i> could stand beside one of these cards.", eliminates: "longa" },
            { say: "The ending <b>-ōs</b> is an accusative plural.", eliminates: "longōs" }
          ],
          why: "The base is <b>long-</b>, and <b>-ē</b> makes the adverb: <i>longē</i>, “far”." },
        { id: "c32-how-3", type: "choice", shuffle: true,
          prompt: ADVOF("līber"),
          options: forms(["līberē", "līberī", "līberō", "līberam"]), answer: "līberē",
          whyNot: {
            "līberī": "<i>Līberī</i> goes with free men, or with one of them in the genitive.",
            "līberō": "<i>Līberō</i> is a dative or an ablative: <i>virō līberō</i>.",
            "līberam": "<i>Līberam</i> goes with a feminine direct object."
          },
          clues: [
            { say: "The ending <b>-am</b> is an accusative.", eliminates: "līberam" },
            { say: "<i>Virō</i> could stand beside one of these cards.", eliminates: "līberō" }
          ],
          why: "The base <b>līber-</b> with <b>-ē</b> is <i>līberē</i>, “freely”. The other three are adjectives and need a noun." },
        { id: "c32-how-4", type: "choice", shuffle: true,
          prompt: ADVOF("pulcher"),
          options: forms(["pulchrē", "pulchra", "pulchrum", "pulchrae"]), answer: "pulchrē",
          whyNot: {
            "pulchra": "<i>Pulchra</i> goes with a noun: <i>rosa pulchra</i>.",
            "pulchrum": "<i>Pulchrum</i> goes with a neuter noun: <i>dōnum pulchrum</i>.",
            "pulchrae": "<i>Pulchrae</i> goes with a noun: <i>rosae pulchrae</i>."
          },
          clues: [
            { say: "<i>Dōnum</i> could stand beside one of these cards.", eliminates: "pulchrum" },
            { say: "The ending <b>-ae</b> belongs to the first declension.", eliminates: "pulchrae" }
          ],
          why: "The base is <b>pulchr-</b>, without the <b>-e-</b> of <i>pulcher</i>. With <b>-ē</b> it says “beautifully”." },
        { id: "c32-how-5", type: "choice", shuffle: true,
          prompt: ADVOF("fortis"),
          options: forms(["fortiter", "forte", "fortem", "fortibus"]), answer: "fortiter",
          whyNot: {
            "forte": "<i>Forte</i> is the neuter of <i>fortis</i>, and its <b>-e</b> is short.",
            "fortem": "<i>Fortem</i> goes with one brave person as the direct object.",
            "fortibus": "<i>Fortibus</i> is a dative or an ablative plural."
          },
          clues: [
            { say: "The ending <b>-bus</b> is a plural of the third declension.", eliminates: "fortibus" },
            { say: "The ending <b>-em</b> makes a direct object.", eliminates: "fortem" }
          ],
          why: "An adjective of the third declension takes <b>-iter</b>: <b>fort-</b> and <b>-iter</b> make <i>fortiter</i>, “bravely”." },
        { id: "c32-how-6", type: "choice", shuffle: true,
          prompt: "“Swiftly”: which form of <i>celer</i> says it?",
          options: forms(["celeriter", "celerem", "celere", "celerēs"]), answer: "celeriter",
          whyNot: {
            "celerem": "<i>Celerem</i> goes with a noun: <i>equum celerem</i>.",
            "celere": "<i>Celere</i> goes with a neuter noun: <i>animal celere</i>.",
            "celerēs": "<i>Celerēs</i> goes with more than one: <i>equī celerēs</i>."
          },
          clues: [
            { say: "<i>Animal</i> could stand beside one of these cards.", eliminates: "celere" },
            { say: "One card is made for more than one horse.", eliminates: "celerēs" }
          ],
          why: "<i>Celer</i> is of the third declension, so its base takes <b>-iter</b>: <i>celeriter</i>. The <b>-e-</b> of <i>celer</i> stays." },
        { id: "c32-how-7", type: "choice", shuffle: true,
          prompt: "Which adjective is inside <i>ācriter</i>, “keenly, fiercely”?",
          options: forms(["ācer", "acerbus", "asper", "aequus"]), answer: "ācer",
          whyNot: {
            "acerbus": "<i>Acerbus</i>, “harsh”, has the base <b>acerb-</b>, with a <b>-b-</b>.",
            "asper": "<i>Asper</i>, “rough”, has an <b>-s-</b> before its <b>-p-</b>.",
            "aequus": "<i>Aequus</i>, “level, just”, is another word: its base is <b>aequ-</b>."
          },
          clues: [
            { say: "No <b>-b-</b> stands in <i>ācriter</i>.", eliminates: "acerbus" },
            { say: "And no <b>-s-</b>.", eliminates: "asper" }
          ],
          why: "The base of <i>ācer</i> is <b>ācr-</b>, as in <i>ācrem</i>. It takes <b>-iter</b>, as a word of the third declension does." },
        { id: "c32-how-8", type: "choice", shuffle: true,
          prompt: ADVOF("sapiēns"),
          options: forms(["sapienter", "sapientem", "sapientī", "sapientium"]), answer: "sapienter",
          whyNot: {
            "sapientem": "<i>Sapientem</i> goes with a wise person as the direct object.",
            "sapientī": "<i>Sapientī</i> is a dative or an ablative.",
            "sapientium": "<i>Sapientium</i> is a genitive plural: “of the wise”."
          },
          clues: [
            { say: "“Of the wise” is one of these cards.", eliminates: "sapientium" },
            { say: "The ending <b>-em</b> makes a direct object.", eliminates: "sapientem" }
          ],
          why: "The base is <b>sapient-</b>. After <b>-nt-</b> the ending is only <b>-er</b>: <i>sapienter</i>, “wisely”." },
        { id: "c32-how-9", type: "choice", shuffle: true,
          prompt: SAYS("fēlīciter"),
          options: meanings([["way", "happily"], ["trait", "happy"], ["more", "happier"], ["many", "of the happy"]]), answer: "way",
          whyNot: {
            "trait": "“Happy” describes a person: that is <i>fēlīx</i>.",
            "more": "“Happier” is the comparative adjective, <i>fēlīcior</i>.",
            "many": "“Of the happy” is a genitive plural, <i>fēlīcium</i>."
          },
          clues: [
            { say: "No genitive ends in <b>-iter</b>.", eliminates: "many" },
            { say: "Nothing is compared. A comparative has <b>-ior</b>.", eliminates: "more" }
          ],
          why: "<b>-iter</b> is the “-ly” of the third declension. With the base <b>fēlīc-</b> it says “happily, luckily”." },
        { id: "c32-how-10", type: "choice", shuffle: true,
          prompt: ADVOF("facilis"),
          options: forms(["facile", "facilem", "facilēs", "facilī"]), answer: "facile",
          whyNot: {
            "facilem": "<i>Facilem</i> is an accusative: <i>librum facilem</i>.",
            "facilēs": "<i>Facilēs</i> goes with more than one: <i>librī facilēs</i>.",
            "facilī": "<i>Facilī</i> is a dative or an ablative."
          },
          clues: [
            { say: "<i>Librī</i> could stand beside one of these cards.", eliminates: "facilēs" },
            { say: "The ending <b>-ī</b> is a dative or an ablative here.", eliminates: "facilī" }
          ],
          why: "The exception: <i>facilis</i> takes no <b>-iter</b>. Its neuter <i>facile</i> does the work of an adverb too: “easily”." },
        { id: "c32-how-11", type: "choice", shuffle: true,
          prompt: "All four end in <b>-ē</b>. Which one is an adverb?",
          options: forms(["vērē", "monē", "diē", "mē"]), answer: "vērē",
          whyNot: {
            "monē": "<i>Monē</i> is an order: “warn!”",
            "diē": "<i>Diē</i> is an ablative of <i>diēs</i>: “on the day”.",
            "mē": "<i>Mē</i> is a pronoun: “me”."
          },
          clues: [
            { say: "One of these is an order.", eliminates: "monē" },
            { say: "One of these is a pronoun.", eliminates: "mē" }
          ],
          why: "<i>Vērus</i> is an adjective, “true”. Its base <b>vēr-</b> with <b>-ē</b> says “truly”." },
        { id: "c32-how-12", type: "choice", shuffle: true, gap: true,
          prompt: "“My horse runs <u>swiftly</u>.”" + GAP_PROMPT,
          words: [n("Equus", "nom", "equus"), A(n("meus", "nom", "meus"), "Equus"), T(ADV("celeriter", "celer", "swiftly")), P(v("currit", "currō", "runs"), ".")],
          translation: "My horse runs <b>swiftly</b>.",
          options: forms(["celeriter", "celer", "celerem", "celerī"]), answer: "celeriter",
          whyNot: {
            "celer": "<i>Celer</i> describes the horse: “my swift horse”.",
            "celerem": "<i>Celerem</i> needs a direct object, and nothing is one here.",
            "celerī": "<i>Celerī</i> needs a dative or an ablative beside it."
          },
          clues: [
            { say: "<i>Currit</i> has no direct object.", eliminates: "celerem" },
            { say: "“Swiftly” tells about the running, not about the horse.", eliminates: "celer" }
          ],
          why: "The word tells how the horse runs. It goes with the verb, so it is the adverb: <i>celeriter</i>." },
        { id: "c32-how-13", type: "choice", shuffle: true, gap: true,
          prompt: "“The old man lives <u>happily</u>.”" + GAP_PROMPT,
          words: [n("Senex", "nom", "senex"), T(ADV("fēlīciter", "fēlīx", "happily")), P(v("vīvit", "vīvō", "lives"), ".")],
          translation: "The old man lives <b>happily</b>.",
          options: forms(["fēlīciter", "fēlīx", "fēlīcem", "fēlīcis"]), answer: "fēlīciter",
          whyNot: {
            "fēlīx": "<i>Senex fēlīx</i> is “the happy old man”: that tells about him.",
            "fēlīcem": "<i>Fēlīcem</i> is an accusative, and this verb has no object.",
            "fēlīcis": "<i>Fēlīcis</i> is a genitive: “of the happy one”."
          },
          clues: [
            { say: "“Of” is not in the English.", eliminates: "fēlīcis" },
            { say: "The ending <b>-em</b> makes a direct object.", eliminates: "fēlīcem" }
          ],
          why: "How does he live? <i>Fēlīciter</i>. The adverb goes with <i>vīvit</i>, not with <i>senex</i>." },
        { id: "c32-how-14", type: "choice", shuffle: true,
          prompt: LATIN("The women speak freely."),
          options: forms(["Fēminae līberē dīcunt", "Fēminae līberae dīcunt", "Fēmina līberē dīcit", "Fēminīs līberīs dīcunt"]), answer: "Fēminae līberē dīcunt",
          whyNot: {
            "Fēminae līberae dīcunt": "<i>Fēminae līberae</i> are “the free women”: that tells about them.",
            "Fēmina līberē dīcit": "<i>Fēmina</i> and <i>dīcit</i> are singular: only one woman speaks.",
            "Fēminīs līberīs dīcunt": "<i>Fēminīs līberīs</i> is a dative: “they speak to the free women”."
          },
          clues: [
            { say: "More than one woman speaks.", eliminates: "Fēmina līberē dīcit" },
            { say: "The women speak. No one speaks to them.", eliminates: "Fēminīs līberīs dīcunt" }
          ],
          why: "“Freely” tells how they speak: the adverb <i>līberē</i>. It keeps its <b>-ē</b>, however many speak." }
      ]
    },
    /* ============================ FILE 2 ============================ */
    {
      id: "c32-more", n: 2, title: "More Bravely, Most Bravely", notebook: "c32-adverbs",
      blurb: "Adverbs compared: fortius, fortissimē.",
      briefing: [
        { mood: "wave",
          say: "Adverbs can be compared too. The horse runs swiftly, the dog runs more swiftly, and the thief runs most swiftly of all!" },
        { mood: "point",
          say: "“More bravely” is <b>fortius</b>. You have met it before: it is the neuter of <i>fortior</i>. Every one of these ends in <b>-ius</b>." },
        { mood: "think", show: "recap",
          say: "“Most bravely” or “very bravely” is <b>fortissimē</b>: the superlative <i>fortissimus</i>, but with <b>-ē</b>. So too <i>celerrimē</i> and <i>facillimē</i>." },
        { mood: "search",
          say: "And put <b>quam</b> before it: <i>quam celerrimē</i>, “as swiftly as possible”. That is how a thief leaves a house." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "fortiter: bravely" },
          { k: "verb", text: "fortius: more bravely (too, rather bravely)" },
          { k: "verb", text: "fortissimē: most bravely, very bravely" },
          { k: "verb", text: "celerrimē, facillimē: like the adjective" },
          { k: "verb", text: "quam celerrimē: as swiftly as possible" }
        ]
      },
      questions: [
        { id: "c32-more-1", type: "choice", shuffle: true,
          prompt: COMPOF("fortiter", "more bravely"),
          options: forms(["fortius", "fortior", "fortissimē", "fortiōrem"]), answer: "fortius",
          whyNot: {
            "fortior": "<i>Fortior</i> is “braver”: it describes a person.",
            "fortissimē": "<i>Fortissimē</i> is “most bravely”, the superlative.",
            "fortiōrem": "<i>Fortiōrem</i> goes with a braver person as the direct object."
          },
          clues: [
            { say: "The sign <b>-issim-</b> says “most”.", eliminates: "fortissimē" },
            { say: "The ending <b>-em</b> makes a direct object.", eliminates: "fortiōrem" }
          ],
          why: "The comparative adverb is the neuter of the comparative adjective: base <b>fort-</b> and <b>-ius</b>." },
        { id: "c32-more-2", type: "choice", shuffle: true,
          prompt: "“Most wisely”: which form of <i>sapienter</i> says it?",
          options: forms(["sapientissimē", "sapientissimus", "sapientius", "sapientissima"]), answer: "sapientissimē",
          whyNot: {
            "sapientissimus": "<i>Sapientissimus</i> is “the wisest”: it describes a man.",
            "sapientius": "<i>Sapientius</i> is “more wisely”, the comparative.",
            "sapientissima": "<i>Sapientissima</i> is “the wisest”: it describes a woman."
          },
          clues: [
            { say: "<i>Fēmina</i> could stand beside one of these cards.", eliminates: "sapientissima" },
            { say: "“More” would be <b>-ius</b>.", eliminates: "sapientius" }
          ],
          why: "Take the superlative adjective, <i>sapientissimus</i>, and give it the adverb’s <b>-ē</b>: <i>sapientissimē</i>." },
        { id: "c32-more-3", type: "choice", shuffle: true,
          prompt: "<i>Fortius</i> can be an adjective too. Which noun could it stand beside?",
          options: forms(["animal", "mīles", "puella", "equī"]), answer: "animal",
          whyNot: {
            "mīles": "<i>Mīles</i> is masculine: <i>mīles fortior</i>.",
            "puella": "<i>Puella</i> is feminine: <i>puella fortior</i>.",
            "equī": "<i>Equī</i> are more than one: <i>equī fortiōrēs</i>."
          },
          clues: [
            { say: "One of these nouns is plural.", eliminates: "equī" },
            { say: "A noun of the first declension takes <i>fortior</i>.", eliminates: "puella" }
          ],
          why: "As an adjective <i>fortius</i> is neuter singular, and <i>animal</i> is neuter. With a verb and no noun, it is the adverb." },
        { id: "c32-more-4", type: "choice", shuffle: true,
          prompt: COMPOF("celeriter", "most swiftly"),
          options: forms(["celerrimē", "celerius", "celerrima", "celerrimum"]), answer: "celerrimē",
          whyNot: {
            "celerius": "<i>Celerius</i> is “more swiftly”.",
            "celerrima": "<i>Celerrima</i> describes a noun: <i>nāvis celerrima</i>.",
            "celerrimum": "<i>Celerrimum</i> describes a noun: <i>animal celerrimum</i>."
          },
          clues: [
            { say: "<i>Nāvis</i> could stand beside one of these cards.", eliminates: "celerrima" },
            { say: "One card compares only two.", eliminates: "celerius" }
          ],
          why: "<i>Celer</i> has the superlative <i>celerrimus</i>, with <b>-rimus</b>. Its adverb is <i>celerrimē</i>." },
        { id: "c32-more-5", type: "choice", shuffle: true,
          prompt: SAYS("longius"),
          options: meanings([["second", "farther"], ["first", "far"], ["third", "farthest"], ["trait", "the longest"]]), answer: "second",
          whyNot: {
            "first": "“Far” is <i>longē</i>.",
            "third": "“Farthest” is <i>longissimē</i>.",
            "trait": "“The longest” describes a noun: <i>longissimus</i>."
          },
          clues: [
            { say: "“The longest” would stand beside a noun: the longest road.", eliminates: "trait" },
            { say: "<b>-ius</b> adds something to the plain <i>longē</i>.", eliminates: "first" }
          ],
          why: "<b>-ius</b> is “more”. <i>Longē</i> is “far”, so <i>longius</i> is “farther”." },
        { id: "c32-more-6", type: "choice", shuffle: true,
          prompt: COMPOF("facile", "most easily"),
          options: forms(["facillimē", "facilius", "facillimus", "facilior"]), answer: "facillimē",
          whyNot: {
            "facilius": "<i>Facilius</i> is “more easily”.",
            "facillimus": "<i>Facillimus</i> describes a noun: <i>liber facillimus</i>.",
            "facilior": "<i>Facilior</i> is “easier”: it describes a noun."
          },
          clues: [
            { say: "“Easier” describes a thing, a book or a task.", eliminates: "facilior" },
            { say: "The ending <b>-mus</b> goes with a masculine noun.", eliminates: "facillimus" }
          ],
          why: "<i>Facilis</i> is one of the six with <b>-limus</b>: <i>facillimus</i>. The adverb ends in <b>-ē</b>." },
        { id: "c32-more-7", type: "choice", shuffle: true,
          prompt: SAYS("ācerrimē"),
          options: meanings([["third", "most fiercely"], ["second", "more fiercely"], ["first", "fiercely"], ["trait", "the fiercest"]]), answer: "third",
          whyNot: {
            "second": "“More fiercely” is <i>ācrius</i>.",
            "first": "“Fiercely” is <i>ācriter</i>.",
            "trait": "“The fiercest” describes a noun: <i>ācerrimus</i>."
          },
          clues: [
            { say: "The sign <b>-rim-</b> is not in the plain adverb.", eliminates: "first" },
            { say: "“More” is <b>-ius</b>.", eliminates: "second" }
          ],
          why: "<b>-rim-</b> is the superlative of the words in <b>-er</b>, and <b>-ē</b> is the adverb’s ending: “most fiercely”." },
        { id: "c32-more-8", type: "choice", shuffle: true, gap: true,
          prompt: "“We fight <u>more bravely</u> than the king.”" + GAP_PROMPT,
          words: [T(ADV("Fortius", "fortis", "bravely")), v("pugnāmus", "pugnō", "we fight"), QUAMTHAN(), P(AQ(n("rēx", "nom", "rēx")), ".")],
          translation: "We fight <b>more bravely</b> than the king.",
          options: forms(["fortius", "fortior", "fortiter", "fortissimē"]), answer: "fortius",
          whyNot: {
            "fortior": "<i>Fortior</i> is “braver”, of a person. “Bravely” tells how we fight.",
            "fortiter": "<i>Fortiter</i> is only “bravely”: nothing for <i>quam</i>, “than”.",
            "fortissimē": "<i>Fortissimē</i> is “most bravely”."
          },
          clues: [
            { say: "<i>Quam</i>, “than”, needs a comparative before it.", eliminates: "fortiter" },
            { say: "Two are compared, not all the world.", eliminates: "fortissimē" }
          ],
          why: "“More … than” is a comparative with <i>quam</i>, and “bravely” goes with the verb: <i>fortius</i>." },
        { id: "c32-more-9", type: "choice", shuffle: true,
          prompt: SAYS("quam celerrimē"),
          options: meanings([["limit", "as swiftly as possible"], ["versus", "more swiftly than"], ["ask", "how swiftly?"], ["top", "swiftest of all"]]), answer: "limit",
          whyNot: {
            "versus": "“More swiftly than” is <i>celerius quam</i>.",
            "ask": "“How swiftly?” is <i>quam</i> with the plain <i>celeriter</i>.",
            "top": "“Swiftest” describes a noun: <i>celerrimus omnium</i>."
          },
          clues: [
            { say: "“Than” needs a comparative, and this is a superlative.", eliminates: "versus" },
            { say: "No question is asked here.", eliminates: "ask" }
          ],
          why: "<i>Quam</i> before a superlative stretches it to its limit: “as … as possible”." },
        { id: "c32-more-10", type: "choice", shuffle: true, gap: true,
          prompt: "“Run as <u>swiftly</u> as possible, boys!”" + GAP_PROMPT,
          words: [iv("Currite", "currō", "run!"), QUAMSUP(), P(T(ADV("celerrimē", "celer", "swiftly")), ","), P(n("puerī", "voc", "puer"), "!")],
          translation: "Run as <b>swiftly</b> as possible, boys!",
          options: forms(["celerrimē", "celerius", "celeriter", "celerrimī"]), answer: "celerrimē",
          whyNot: {
            "celerius": "<i>Celerius</i> with <i>quam</i> compares: “more swiftly than”.",
            "celeriter": "<i>Quam celeriter</i> is “how swiftly”.",
            "celerrimī": "<i>Celerrimī</i> describes the boys: “the swiftest boys”."
          },
          clues: [
            { say: "The boys are told how to run, not what they are like.", eliminates: "celerrimī" },
            { say: "Nobody else is compared with them.", eliminates: "celerius" }
          ],
          why: "“As … as possible” is <i>quam</i> with a superlative, and running needs an adverb: <i>quam celerrimē</i>." },
        { id: "c32-more-11", type: "choice", shuffle: true,
          prompt: "“Too freely, rather freely”: which form of <i>līberē</i> can say it?",
          options: forms(["līberius", "līberrimē", "līberior", "līberē"]), answer: "līberius",
          whyNot: {
            "līberrimē": "<i>Līberrimē</i> is “very freely, most freely”.",
            "līberior": "<i>Līberior</i> describes a person: “freer, too free”.",
            "līberē": "<i>Līberē</i> is “freely”, no more and no less."
          },
          clues: [
            { say: "“Very” is the superlative’s word.", eliminates: "līberrimē" },
            { say: "“Freely” does not describe a person.", eliminates: "līberior" }
          ],
          why: "A comparative can say “more”, “too” or “rather”. With the adverb’s <b>-ius</b> that is <i>līberius</i>." },
        { id: "c32-more-12", type: "choice", shuffle: true,
          prompt: "What can <i>pulcherrimē</i> say besides “most beautifully”?",
          options: meanings([["very", "very beautifully"], ["too", "too beautifully"], ["more", "more beautifully"], ["plain", "beautifully"]]), answer: "very",
          whyNot: {
            "too": "“Too beautifully” is a comparative: <i>pulchrius</i>.",
            "more": "“More beautifully” is <i>pulchrius</i>.",
            "plain": "“Beautifully” is <i>pulchrē</i>, without the <b>-rim-</b>."
          },
          clues: [
            { say: "The sign <b>-rim-</b> must have an English word of its own.", eliminates: "plain" },
            { say: "“Too” finds a fault. A superlative does not.", eliminates: "too" }
          ],
          why: "A superlative says “most” or “very”, in adjectives and in adverbs: <i>pulcherrimus</i>, <i>pulcherrimē</i>." },
        { id: "c32-more-13", type: "choice", shuffle: true,
          prompt: "Which of these is a comparative adverb?",
          options: forms(["fēlīcius", "tempus", "fēlīcissimē", "fīlius"]), answer: "fēlīcius",
          whyNot: {
            "tempus": "<i>Tempus</i> is a noun: “time”.",
            "fēlīcissimē": "<i>Fēlīcissimē</i> is a superlative: “most happily”.",
            "fīlius": "<i>Fīlius</i> is a noun: “son”. Not every <b>-ius</b> is an adverb."
          },
          clues: [
            { say: "One card has the sign of a superlative.", eliminates: "fēlīcissimē" },
            { say: "One card is a member of a family.", eliminates: "fīlius" }
          ],
          why: "Take away <b>-ius</b>, and the base <b>fēlīc-</b> of <i>fēlīx</i> is left: “more happily, more luckily”." },
        { id: "c32-more-14", type: "choice", shuffle: true,
          prompt: LATIN("She speaks more wisely than her brother."),
          options: forms(["Sapientius dīcit quam frāter", "Sapientior est quam frāter", "Frāter sapientius dīcit", "Sapientissimē dīcit"]), answer: "Sapientius dīcit quam frāter",
          whyNot: {
            "Sapientior est quam frāter": "This says “She is wiser than her brother”. No one speaks in it.",
            "Frāter sapientius dīcit": "This says “Her brother speaks more wisely”.",
            "Sapientissimē dīcit": "This says “She speaks most wisely”, and has no brother in it."
          },
          clues: [
            { say: "The brother is not the better speaker.", eliminates: "Frāter sapientius dīcit" },
            { say: "“Speaks” is <i>dīcit</i>.", eliminates: "Sapientior est quam frāter" }
          ],
          why: "“More wisely” goes with “speaks”: the adverb <i>sapientius</i>. “Than” is <i>quam</i>, and <i>frāter</i> is nominative, like the speaker." }
      ]
    },
    /* ============================ FILE 3 ============================ */
    {
      id: "c32-well", n: 3, title: "Well, Better, Best", notebook: "c32-adverbs-irregular",
      blurb: "Bene, melius, optimē, and other stubborn ones.",
      briefing: [
        { mood: "wave",
          say: "The words we use most are the most stubborn. English says “well, better, best”. Latin says <b>bene, melius, optimē</b>." },
        { mood: "point",
          say: "You know the adjectives: <i>melior</i> and <i>optimus</i>, <i>peior</i> and <i>pessimus</i>, <i>minor</i> and <i>minimus</i>. Each has an adverb." },
        { mood: "think", show: "recap",
          say: "From <i>malus</i>: <b>male, peius, pessimē</b>. From <i>magnus</i>: <b>magnopere, magis, maximē</b>. From <i>parvus</i>: <b>parum, minus, minimē</b>." },
        { mood: "search", point: "notebook",
          say: "<i>Multum, plūs, plūrimum</i> are neuters at work as adverbs. And <i>diū</i> has <i>diūtius</i> and <i>diūtissimē</i>. See your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "bene, melius, optimē: well, better, best" },
          { k: "verb", text: "male, peius, pessimē: badly, worse, worst" },
          { k: "verb", text: "magnopere, magis, maximē: greatly, more, most" },
          { k: "verb", text: "parum, minus, minimē: little, less, least" },
          { k: "verb", text: "diū, diūtius: for a long time, longer" }
        ]
      },
      questions: [
        { id: "c32-well-1", type: "choice", shuffle: true,
          prompt: ADVOF("bonus"),
          options: forms(["bene", "bona", "bonum", "bonīs"]), answer: "bene",
          whyNot: {
            "bona": "<i>Bona</i> goes with a noun: <i>fēmina bona</i>.",
            "bonum": "<i>Bonum</i> goes with a noun: <i>dōnum bonum</i>.",
            "bonīs": "<i>Bonīs</i> is a dative or an ablative plural."
          },
          clues: [
            { say: "The ending <b>-īs</b> is a plural.", eliminates: "bonīs" },
            { say: "<i>Fēmina</i> could stand beside one of these cards.", eliminates: "bona" }
          ],
          why: "<i>Bonus</i> does not follow the rule. Its adverb is <i>bene</i>, “well”, as English has “good” and “well”." },
        { id: "c32-well-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The son writes <u>better</u> than his father.”" + GAP_PROMPT,
          words: [n("Fīlius", "nom", "fīlius"), T(ADV("melius", "bene", "well")), v("scrībit", "scrībō", "writes"), QUAMTHAN(), P(AQ(n("pater", "nom", "pater")), ".")],
          translation: "The son writes <b>better</b> than his father.",
          options: forms(["melius", "melior", "bene", "optimē"]), answer: "melius",
          whyNot: {
            "melior": "<i>Melior</i> describes the son: “the better son”.",
            "bene": "<i>Bene</i> is “well”, and <i>quam</i>, “than”, needs a comparative.",
            "optimē": "<i>Optimē</i> is “best”: it leaves no room for “than”."
          },
          clues: [
            { say: "“Than” asks for a comparative.", eliminates: "bene" },
            { say: "“Better” tells about the writing, not about the son.", eliminates: "melior" }
          ],
          why: "How does he write? Better. The adverb is the neuter of <i>melior</i>: <i>melius</i>." },
        { id: "c32-well-3", type: "choice", shuffle: true,
          prompt: SAYS("optimē"),
          options: meanings([["third", "best, very well"], ["second", "better"], ["first", "well"], ["trait", "the best man"]]), answer: "third",
          whyNot: {
            "second": "“Better” is <i>melius</i>.",
            "first": "“Well” is <i>bene</i>.",
            "trait": "“The best man” names a person: <i>optimus</i>."
          },
          clues: [
            { say: "An adverb names no man.", eliminates: "trait" },
            { say: "The plain adverb begins with a <b>b-</b>.", eliminates: "first" }
          ],
          why: "<i>Optimus</i> is “best”. With the adverb’s <b>-ē</b> it tells how: “best, very well”." },
        { id: "c32-well-4", type: "choice", shuffle: true,
          prompt: ADVOF("malus"),
          options: forms(["male", "mala", "malum", "malōs"]), answer: "male",
          whyNot: {
            "mala": "<i>Mala</i> goes with a noun: <i>fāma mala</i>.",
            "malum": "<i>Malum</i> goes with a noun: <i>cōnsilium malum</i>.",
            "malōs": "<i>Malōs</i> goes with bad men as the direct object."
          },
          clues: [
            { say: "<i>Cōnsilium</i> could stand beside one of these cards.", eliminates: "malum" },
            { say: "The ending <b>-ōs</b> is an accusative plural.", eliminates: "malōs" }
          ],
          why: "<i>Male</i>, “badly”, has a short <b>-e</b>, and so has <i>bene</i>. These two are a pair." },
        { id: "c32-well-5", type: "choice", shuffle: true,
          prompt: "“The thief dances worse than the horse.” How does Latin say “worse” here?",
          options: forms(["peius", "peior", "pessimē", "male"]), answer: "peius",
          whyNot: {
            "peior": "<i>Peior</i> describes someone: “a worse thief”.",
            "pessimē": "<i>Pessimē</i> is “worst”.",
            "male": "<i>Male</i> is “badly”: nothing is compared."
          },
          clues: [
            { say: "Two dancers are compared.", eliminates: "male" },
            { say: "“Worst” would leave the horse out.", eliminates: "pessimē" }
          ],
          why: "“Worse” tells how he dances, so it is an adverb: the neuter of <i>peior</i>, <i>peius</i>." },
        { id: "c32-well-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl works <u>less</u> than her brother.”" + GAP_PROMPT,
          words: [n("Puella", "nom", "puella"), T(ADV("minus", "parvus", "little")), v("labōrat", "labōrō", "works"), QUAMTHAN(), P(AQ(n("frāter", "nom", "frāter")), ".")],
          translation: "The girl works <b>less</b> than her brother.",
          options: forms(["minus", "minor", "parum", "minimē"]), answer: "minus",
          whyNot: {
            "minor": "<i>Minor</i> describes the girl: “the smaller girl”.",
            "parum": "<i>Parum</i> is “too little”, with nothing compared.",
            "minimē": "<i>Minimē</i> is “least”."
          },
          clues: [
            { say: "Is she small? The sentence does not say.", eliminates: "minor" },
            { say: "“Least” compares with everybody, not with one.", eliminates: "minimē" }
          ],
          why: "“Less” tells how much she works. The adverb is the neuter of <i>minor</i>: <i>minus</i>." },
        { id: "c32-well-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher loves the book <u>most of all</u>.”" + GAP_PROMPT,
          words: [n("Magister", "nom", "magister"), n("librum", "acc", "liber"), T(ADV("maximē", "magnus", "most of all")), P(v("amat", "amō", "loves"), ".")],
          translation: "The teacher loves the book <b>most of all</b>.",
          options: forms(["maximē", "maximum", "maximus", "maior"]), answer: "maximē",
          whyNot: {
            "maximum": "<i>Maximum</i> describes the book: “the very large book”.",
            "maximus": "<i>Maximus</i> describes the teacher: “the greatest teacher”.",
            "maior": "<i>Maior</i> describes someone: “larger, greater”."
          },
          clues: [
            { say: "The size of the book is not in the sentence.", eliminates: "maximum" },
            { say: "“Greater” would need someone to be greater than.", eliminates: "maior" }
          ],
          why: "“Most of all” goes with “loves”. The superlative <i>maximus</i> with <b>-ē</b>: <i>maximē</i>, “most, especially”." },
        { id: "c32-well-8", type: "choice", shuffle: true,
          prompt: "<i>Magnopere, …, maximē</i>. Which form stands in the middle?",
          options: forms(["magis", "maius", "maior", "magnō"]), answer: "magis",
          whyNot: {
            "maius": "<i>Maius</i> is an adjective: <i>dōnum maius</i>, “a larger gift”.",
            "maior": "<i>Maior</i> is an adjective: “larger, greater”.",
            "magnō": "<i>Magnō</i> is a dative or an ablative of <i>magnus</i>."
          },
          clues: [
            { say: "The one in the middle compares. This card does not.", eliminates: "magnō" },
            { say: "One card could describe a king.", eliminates: "maior" }
          ],
          why: "“Greatly, more, most”: here the comparative is not the neuter. <i>Magis</i> is a word of its own." },
        { id: "c32-well-9", type: "choice", shuffle: true,
          prompt: "Which word says “too little”?",
          options: forms(["parum", "nimis", "satis", "minus"]), answer: "parum",
          whyNot: {
            "nimis": "<i>Nimis</i> is the opposite: “too much”.",
            "satis": "<i>Satis</i> is “enough”.",
            "minus": "<i>Minus</i> is “less”: it compares."
          },
          clues: [
            { say: "One card is for people who eat all the cake.", eliminates: "nimis" },
            { say: "One card says that all is just right.", eliminates: "satis" }
          ],
          why: "<i>Parum</i> is the adverb of <i>parvus</i>: “little, too little, not very much”." },
        { id: "c32-well-10", type: "choice", shuffle: true,
          prompt: "<i>Multum, plūs, …</i>. Which form comes last?",
          options: forms(["plūrimum", "plūrēs", "multōs", "plūra"]), answer: "plūrimum",
          whyNot: {
            "plūrēs": "<i>Plūrēs</i> is “more” with a plural noun: <i>plūrēs librī</i>.",
            "multōs": "<i>Multōs</i> goes with a plural direct object.",
            "plūra": "<i>Plūra</i> is a neuter plural: “more things”."
          },
          clues: [
            { say: "<i>Librī</i> could stand beside one of these cards.", eliminates: "plūrēs" },
            { say: "One card says “more”, not “most”, and means things.", eliminates: "plūra" }
          ],
          why: "“Much, more, most”: all three are neuter singulars that tell how much. The superlative has <b>-rim-</b>." },
        { id: "c32-well-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The old man slept <u>longer</u>.”" + GAP_PROMPT,
          words: [n("Senex", "nom", "senex"), T(ADV("diūtius", "diū", "for a long time")), P(v("dormīvit", "dormiō", "slept"), ".")],
          translation: "The old man slept <b>longer</b>.",
          options: forms(["diūtius", "diū", "longior", "diūtissimē"]), answer: "diūtius",
          whyNot: {
            "diū": "<i>Diū</i> is “for a long time”: nothing is compared.",
            "longior": "<i>Longior</i> describes a thing: “a longer road”.",
            "diūtissimē": "<i>Diūtissimē</i> is “for the longest time”."
          },
          clues: [
            { say: "“Longer” is about the time he slept, not about his beard.", eliminates: "longior" },
            { say: "“Longer” says more than “long”.", eliminates: "diū" }
          ],
          why: "<i>Diū</i> is “for a long time”. Its comparative puts in a <b>-t-</b>: <i>diūtius</i>, “longer”." },
        { id: "c32-well-12", type: "choice", shuffle: true,
          prompt: SAYS("minimē"),
          options: meanings([["third", "least"], ["second", "less"], ["first", "too little"], ["trait", "the smallest"]]), answer: "third",
          whyNot: {
            "second": "“Less” is <i>minus</i>.",
            "first": "“Too little” is <i>parum</i>.",
            "trait": "“The smallest” describes a noun: <i>minimus</i>."
          },
          clues: [
            { say: "One card needs a noun beside it: a horse, a house.", eliminates: "trait" },
            { say: "The plain adverb begins with a <b>p-</b>.", eliminates: "first" }
          ],
          why: "<i>Minimus</i> is “smallest, least”. With <b>-ē</b> it tells how much: “least, not at all”." },
        { id: "c32-well-13", type: "choice", shuffle: true,
          prompt: "“She came earlier.” Which word says “earlier, before”?",
          options: forms(["prius", "prīmus", "prīmō", "prīmum"]), answer: "prius",
          whyNot: {
            "prīmus": "<i>Prīmus</i> is an adjective: “the first man”.",
            "prīmō": "<i>Prīmō</i> is “at first, in the beginning”.",
            "prīmum": "<i>Prīmum</i> is “first, in the first place”."
          },
          clues: [
            { say: "Two times are compared: a comparative.", eliminates: "prīmum" },
            { say: "One card describes a man or a day.", eliminates: "prīmus" }
          ],
          why: "<i>Prior</i> is “the former, the earlier one”. Its neuter <i>prius</i> is the adverb: “earlier, before”." },
        { id: "c32-well-14", type: "choice", shuffle: true,
          prompt: LATIN("This boy writes very badly."),
          options: forms(["Hic puer pessimē scrībit", "Hic puer pessimus scrībit", "Hic puer peius scrībit", "Hic puer male scrībit"]), answer: "Hic puer pessimē scrībit",
          whyNot: {
            "Hic puer pessimus scrībit": "This says “This very bad boy writes”.",
            "Hic puer peius scrībit": "This says “This boy writes worse”.",
            "Hic puer male scrībit": "This says “This boy writes badly”, without “very”."
          },
          clues: [
            { say: "No one calls the boy himself bad.", eliminates: "Hic puer pessimus scrībit" },
            { say: "“Very” is missing in one card.", eliminates: "Hic puer male scrībit" }
          ],
          why: "“Very badly” is the superlative of <i>male</i>: the adjective is <i>pessimus</i>, the adverb <i>pessimē</i>." }
      ]
    },
    /* ============================ FILE 4 ============================ */
    {
      id: "c32-which", n: 4, title: "What Kind, or How?", notebook: "c32-adverbs",
      blurb: "Adjective or adverb? Look for the word it belongs to.",
      briefing: [
        { mood: "wave",
          say: "My favorite trap! “The brave soldier fights.” “The soldier fights bravely.” One word moves, and the sentence says something new." },
        { mood: "point",
          say: "An adjective belongs to a noun and shares its gender, number and case: <i>mīles fortis</i>. An adverb belongs to the verb: <i>fortiter pugnat</i>." },
        { mood: "think", show: "recap",
          say: "Some forms can be either. <i>Dōnum melius</i> is “a better gift”, but <i>melius scrībit</i> is “writes better”. Neuters love this game." },
        { mood: "search",
          say: "So look for its partner. A neuter noun close by? It may be an adjective. Nothing but a verb? Then it tells how." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "with a noun: what kind? an adjective" },
          { k: "verb", text: "with a verb: how? an adverb" },
          { k: "verb", text: "dōnum melius: a better gift" },
          { k: "verb", text: "melius scrībit: writes better" },
          { k: "verb", text: "quam after a comparative: than" }
        ]
      },
      questions: [
        { id: "c32-which-1", type: "sentence", shuffle: true,
          prompt: DOES_PROMPT,
          words: [n("Mīles", "nom", "mīles"), T(A(n("fortis", "nom", "fortis"), "Mīles")), n("amīcum", "acc", "amīcus"), P(v("servat", "servō", "saves"), ".")],
          translation: "The <b>brave</b> soldier saves his friend.",
          options: wordkinds(), answer: "adj",
          whyNot: {
            "adv": "“Bravely” would be <i>fortiter</i>.",
            "nam": "The noun beside it is <i>mīles</i>, “soldier”.",
            "act": "What happens is in <i>servat</i>, “saves”."
          },
          clues: [
            { say: "The sentence has one verb, and it stands at the end.", eliminates: "act" },
            { say: "Which soldier? The brave one.", eliminates: "adv" }
          ],
          why: "<i>Fortis</i> is nominative singular like <i>mīles</i>. It tells what kind of soldier he is." },
        { id: "c32-which-2", type: "sentence", shuffle: true,
          prompt: "Which word does the highlighted word belong to?",
          words: [n("Dux", "nom", "dux"), A(n("bonus", "nom", "bonus"), "Dux"), n("mīlitēs", "acc", "mīles"), T(ADV("fortiter", "fortis", "bravely")), P(v("dūcit", "dūcō", "leads"), ".")],
          translation: "The good leader <b>bravely</b> leads the soldiers.",
          options: forms(["dūcit", "dux", "bonus", "mīlitēs"]), answer: "dūcit",
          whyNot: {
            "dux": "<i>Dux</i> is a noun. A “brave leader” is <i>dux fortis</i>.",
            "bonus": "<i>Bonus</i> tells what kind of leader. The brave deed is his leading.",
            "mīlitēs": "“Brave soldiers” would be <i>mīlitēs fortēs</i>."
          },
          clues: [
            { say: "The soldiers’ knees may be shaking. We are not told.", eliminates: "mīlitēs" },
            { say: "“Bravely good”? Nobody says that.", eliminates: "bonus" }
          ],
          why: "How does he lead? Bravely. An adverb in <b>-iter</b> belongs to the verb." },
        { id: "c32-which-3", type: "sentence", shuffle: true,
          prompt: DOES_PROMPT,
          words: [n("Mātrī", "dat", "māter"), n("dōnum", "acc", "dōnum"), T(A(n("melius", "acc", "bonus", { g: "better" }), "dōnum")), P(v("dabō", "dō", "I will give"), ".")],
          translation: "I will give my mother a <b>better</b> gift.",
          options: wordkinds(), answer: "adj",
          whyNot: {
            "adv": "The gift is better, not the giving.",
            "nam": "The noun is <i>dōnum</i>, “gift”.",
            "act": "The verb is <i>dabō</i>, “I will give”."
          },
          clues: [
            { say: "It does not tell what I will do.", eliminates: "act" },
            { say: "It has a noun beside it, and is none itself.", eliminates: "nam" }
          ],
          why: "<i>Melius</i> is neuter accusative singular, just like <i>dōnum</i>. What kind of gift? A better one." },
        { id: "c32-which-4", type: "sentence", shuffle: true,
          prompt: DOES_PROMPT,
          words: [x("Hodiē", "hodiē", "today"), T(ADV("melius", "bene", "better")), P(v("dormīvī", "dormiō", "I slept"), ".")],
          translation: "Today I slept <b>better</b>.",
          options: wordkinds(), answer: "adv",
          whyNot: {
            "adj": "There is no neuter noun here that <i>melius</i> could describe.",
            "nam": "It names nothing. “Better” is about the sleeping.",
            "act": "The verb is <i>dormīvī</i>, “I slept”."
          },
          clues: [
            { say: "An adjective needs a noun. Can you find one?", eliminates: "adj" },
            { say: "What I did stands at the end.", eliminates: "act" }
          ],
          why: "How did I sleep? Better. With only a verb beside it, <i>melius</i> is the comparative of <i>bene</i>." },
        { id: "c32-which-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>wise</u> woman teaches the girls.”" + GAP_PROMPT,
          words: [n("Fēmina", "nom", "fēmina"), T(A(n("sapiēns", "nom", "sapiēns"), "Fēmina")), n("puellās", "acc", "puella"), P(v("docet", "doceō", "teaches"), ".")],
          translation: "The <b>wise</b> woman teaches the girls.",
          options: forms(["sapiēns", "sapienter", "sapientis", "sapientem"]), answer: "sapiēns",
          whyNot: {
            "sapienter": "<i>Sapienter</i> is “wisely”: it would tell how she teaches.",
            "sapientis": "<i>Sapientis</i> is “of a wise person”, a genitive.",
            "sapientem": "<i>Sapientem</i> goes with a direct object."
          },
          clues: [
            { say: "The woman is the subject here.", eliminates: "sapientem" },
            { say: "The English says “wise”, not “wisely”.", eliminates: "sapienter" }
          ],
          why: "“Wise” tells what kind of woman, so it is an adjective in the nominative singular, like <i>fēmina</i>." },
        { id: "c32-which-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The leader <u>greatly</u> praised the sailors.”" + GAP_PROMPT,
          words: [n("Dux", "nom", "dux"), n("nautās", "acc", "nauta"), T(ADV("magnopere", "magnus", "greatly")), P(v("laudāvit", "laudō", "praised"), ".")],
          translation: "The leader <b>greatly</b> praised the sailors.",
          options: forms(["magnopere", "magnus", "magnōs", "maior"]), answer: "magnopere",
          whyNot: {
            "magnus": "<i>Magnus</i> describes the leader: “the great leader”.",
            "magnōs": "<i>Magnōs</i> describes the sailors: “the great sailors”.",
            "maior": "<i>Maior</i> is “greater”: it describes someone."
          },
          clues: [
            { say: "The sailors may be small men.", eliminates: "magnōs" },
            { say: "“Greater” is not in the English.", eliminates: "maior" }
          ],
          why: "“Greatly” tells how much he praised them. The adverb of <i>magnus</i> is the odd <i>magnopere</i>." },
        { id: "c32-which-7", type: "sentence", shuffle: true,
          prompt: DOES_PROMPT,
          words: [n("Cōnsilium", "nom", "cōnsilium"), A(n("nostrum", "nom", "noster"), "Cōnsilium"), T(A(n("facile", "nom", "facilis"), "Cōnsilium")), P(vq("est", "sum", "is"), ".")],
          translation: "Our plan is <b>easy</b>.",
          options: wordkinds(), answer: "adj",
          whyNot: {
            "adv": "<i>Est</i> joins the plan to what it is like. Nothing is done easily here.",
            "nam": "The noun is <i>cōnsilium</i>, “plan”.",
            "act": "The verb is <i>est</i>, “is”."
          },
          clues: [
            { say: "The plan is not running or jumping. It only is.", eliminates: "adv" },
            { say: "One word names the plan, and it stands first.", eliminates: "nam" }
          ],
          why: "<i>Facile</i> is neuter nominative singular like <i>cōnsilium</i>. <i>Est</i> says that the plan is so: “easy”." },
        { id: "c32-which-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The sister <u>easily</u> understood the book.”" + GAP_PROMPT,
          words: [n("Soror", "nom", "soror"), n("librum", "acc", "liber"), T(ADV("facile", "facilis", "easily")), P(v("intellēxit", "intellegō", "understood"), ".")],
          translation: "The sister <b>easily</b> understood the book.",
          options: forms(["facile", "facilem", "facilis", "facilī"]), answer: "facile",
          whyNot: {
            "facilem": "<i>Facilem</i> describes the book: “the easy book”.",
            "facilis": "<i>Facilis</i> is “easy”, masculine or feminine nominative.",
            "facilī": "<i>Facilī</i> is a dative or an ablative."
          },
          clues: [
            { say: "The book may be hard for others.", eliminates: "facilem" },
            { say: "The ending <b>-ī</b> has no work to do here.", eliminates: "facilī" }
          ],
          why: "“Easily” tells how she understood. The adverb of <i>facilis</i> is its neuter: <i>facile</i>." },
        { id: "c32-which-9", type: "sentence", shuffle: true,
          prompt: DOES_PROMPT,
          words: [n("Pater", "nom", "pater"), n("fīliam", "acc", "fīlia"), T(ADV("multum", "multus", "much")), P(v("amat", "amō", "loves"), ".")],
          translation: "The father loves his daughter <b>very much</b>.",
          options: wordkinds(), answer: "adv",
          whyNot: {
            "adj": "Neither <i>pater</i> nor <i>fīliam</i> is neuter: it describes no one.",
            "nam": "He loves his daughter, not “a lot of something”.",
            "act": "The verb is <i>amat</i>, “loves”."
          },
          clues: [
            { say: "The daughter is feminine: she would take <i>multam</i>.", eliminates: "adj" },
            { say: "The verb already has its direct object.", eliminates: "nam" }
          ],
          why: "How much does he love her? The neuter <i>multum</i> at work as an adverb: “much”." },
        { id: "c32-which-10", type: "choice", shuffle: true,
          prompt: SAYS("Puella pulchrē scrīpsit."),
          options: [
            { k: "right", label: "The girl wrote beautifully." },
            { k: "trait", label: "The beautiful girl wrote." },
            { k: "thing", label: "The girl wrote beautiful things." },
            { k: "level", label: "The girl wrote more beautifully." }
          ], answer: "right",
          whyNot: {
            "trait": "“The beautiful girl” would be <i>puella pulchra</i>.",
            "thing": "“Beautiful things” would be <i>pulchra</i>.",
            "level": "“More beautifully” would be <i>pulchrius</i>."
          },
          clues: [
            { say: "The sign of a comparative is missing.", eliminates: "level" },
            { say: "How the girl looks is not in the sentence.", eliminates: "trait" }
          ],
          why: "The base <b>pulchr-</b> with <b>-ē</b> is the adverb, and it belongs to <i>scrīpsit</i>: “wrote beautifully”." },
        { id: "c32-which-11", type: "choice", shuffle: true,
          prompt: LATIN("The citizens live freely."),
          options: forms(["Cīvēs līberē vīvunt", "Cīvēs līberī vīvunt", "Cīvis līberē vīvit", "Cīvēs līberē vīxērunt"]), answer: "Cīvēs līberē vīvunt",
          whyNot: {
            "Cīvēs līberī vīvunt": "This says “The free citizens live”.",
            "Cīvis līberē vīvit": "This says “The citizen lives freely”: only one.",
            "Cīvēs līberē vīxērunt": "This says “The citizens lived freely”."
          },
          clues: [
            { say: "“Citizens” is plural.", eliminates: "Cīvis līberē vīvit" },
            { say: "“Freely” is not “free”.", eliminates: "Cīvēs līberī vīvunt" }
          ],
          why: "“Freely” is <i>līberē</i>: the base <b>līber-</b> with the long <b>-ē</b>. The subject is <i>cīvēs</i>." },
        { id: "c32-which-12", type: "sentence", shuffle: true,
          prompt: QUAM_PROMPT,
          words: [n("Nēmō", "nom", "nēmō"), ADV("celerius", "celer", "more swiftly"), v("currit", "currō", "runs"), T(QUAMQ()), P(AQ(n("fūr", "nom", "fūr")), ".")],
          translation: "No one runs more swiftly <b>than</b> a thief.",
          options: quams(), answer: "than",
          whyNot: {
            "how": "“How” comes before a plain word, as in <i>quam celeriter</i>.",
            "poss": "“As … as possible” needs a superlative.",
            "rel": "“Whom” would point back to a feminine noun."
          },
          clues: [
            { say: "<i>Nēmō</i> is not feminine.", eliminates: "rel" },
            { say: "Is there a superlative? No.", eliminates: "poss" }
          ],
          why: "<i>Celerius</i> is a comparative, and after a comparative <i>quam</i> is “than”." },
        { id: "c32-which-13", type: "choice", shuffle: true,
          prompt: "<i>Magnā cum sapientiā docet.</i> Which adverb says nearly the same?",
          options: forms(["sapienter", "celeriter", "līberē", "pulchrē"]), answer: "sapienter",
          whyNot: {
            "celeriter": "<i>Celeriter</i> is “swiftly”.",
            "līberē": "<i>Līberē</i> is “freely”.",
            "pulchrē": "<i>Pulchrē</i> is “beautifully”."
          },
          clues: [
            { say: "The teaching may take all day.", eliminates: "celeriter" },
            { say: "It is not about what is lovely to look at.", eliminates: "pulchrē" }
          ],
          why: "“With great wisdom” is an ablative of manner. One adverb can say it: <i>sapienter</i>, “wisely”." },
        { id: "c32-which-14", type: "choice", shuffle: true,
          prompt: "<i>Fūr miser magnum equum male dūcit.</i> Which word tells how?",
          options: forms(["male", "miser", "magnum", "equum"]), answer: "male",
          whyNot: {
            "miser": "<i>Miser</i> tells what kind of thief.",
            "magnum": "<i>Magnum</i> tells what kind of horse.",
            "equum": "<i>Equum</i> is what he leads."
          },
          clues: [
            { say: "One card is an animal.", eliminates: "equum" },
            { say: "One card shares its case with the thief.", eliminates: "miser" }
          ],
          why: "“The unlucky thief leads the big horse badly.” Only <i>male</i> belongs to the verb." }
      ]
    },
    /* ============================ FILE 5 ============================ */
    {
      id: "c32-volo", n: 5, title: "Volō, Vīs, Vult", notebook: "c32-volo-present",
      blurb: "Volō, “want, wish”, has a will of its own.",
      briefing: [
        { mood: "wave",
          say: "A small verb with a strong will: <b>volō</b>, “I want, I wish”. Every child knows it long before the first day of school." },
        { mood: "point",
          say: "Like <i>fert</i> and <i>fertis</i>, two forms drop the vowel before the ending, and <b>vol-</b> becomes <b>vul-</b>: <b>vult, vultis</b>." },
        { mood: "think", show: "recap",
          say: "“You (sg.) want” is the odd one out: <b>vīs</b>. The other three are what you expect: <i>volō, volumus, volunt</i>." },
        { mood: "search", point: "notebook",
          say: "The infinitive is odd too: <b>velle</b>, “to want”. No one gives orders with <i>volō</i>, and it has no passive. See your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "volō: I want, I wish" },
          { k: "verb", text: "vīs: you (sg.) want" },
          { k: "verb", text: "vult, vultis: no vowel before the ending" },
          { k: "verb", text: "volumus, volunt: we want, they want" },
          { k: "verb", text: "volō, velle, voluī" }
        ]
      },
      questions: [
        { id: "c32-volo-1", type: "choice", shuffle: true,
          prompt: SAYSEN("volō", "he wants"),
          options: forms(["vult", "volet", "velit", "voluit"]), answer: "vult",
          whyNot: {
            "volet": "<i>Volet</i> is the future: “he will want”.",
            "velit": "<i>Velit</i> is a subjunctive, with the stem <b>vel-</b>.",
            "voluit": "<i>Voluit</i> is the perfect: “he wanted”."
          },
          clues: [
            { say: "The stem <b>volu-</b> belongs to the past.", eliminates: "voluit" },
            { say: "The <b>-e-</b> of a third conjugation verb is the future’s.", eliminates: "volet" }
          ],
          why: "The ending <b>-t</b> stands right on the stem, as in <i>fert</i>, and <b>vol-</b> becomes <b>vul-</b>: <i>vult</i>." },
        { id: "c32-volo-2", type: "choice", shuffle: true,
          prompt: SAYSEN("volō", "you (sg.) want"),
          options: forms(["vīs", "volēs", "velīs", "vultis"]), answer: "vīs",
          whyNot: {
            "volēs": "<i>Volēs</i> is the future: “you (sg.) will want”.",
            "velīs": "<i>Velīs</i> is a subjunctive, with the stem <b>vel-</b>.",
            "vultis": "<i>Vultis</i> is “you (pl.) want”: the ending <b>-tis</b>."
          },
          clues: [
            { say: "One card speaks to more than one person.", eliminates: "vultis" },
            { say: "“Will” is not in the English.", eliminates: "volēs" }
          ],
          why: "No rule makes this one. Of the whole stem only the <b>v-</b> is left, and the <b>-s</b> of “you (sg.)”: <i>vīs</i>." },
        { id: "c32-volo-3", type: "choice", shuffle: true,
          prompt: SAYSEN("volō", "you (pl.) want"),
          options: forms(["vultis", "volētis", "vīs", "volumus"]), answer: "vultis",
          whyNot: {
            "volētis": "<i>Volētis</i> is the future: “you (pl.) will want”.",
            "vīs": "<i>Vīs</i> is “you (sg.) want”: only one person.",
            "volumus": "<i>Volumus</i> is “we want”: the ending <b>-mus</b>."
          },
          clues: [
            { say: "<b>-mus</b> has the speaker in the group.", eliminates: "volumus" },
            { say: "You are talking to more than one.", eliminates: "vīs" }
          ],
          why: "<i>Fertis</i> drops the vowel before <b>-tis</b>, and so does this verb. Its stem is then <b>vul-</b>: <i>vultis</i>." },
        { id: "c32-volo-4", type: "choice", shuffle: true,
          prompt: SAYSEN("volō", "we want"),
          options: forms(["volumus", "volēmus", "velīmus", "volēbāmus"]), answer: "volumus",
          whyNot: {
            "volēmus": "<i>Volēmus</i> is the future: “we will want”.",
            "velīmus": "<i>Velīmus</i> is a subjunctive, with the stem <b>vel-</b>.",
            "volēbāmus": "<i>Volēbāmus</i> is “we used to want”: the sign <b>-bā-</b>."
          },
          clues: [
            { say: "The sign <b>-bā-</b> looks back.", eliminates: "volēbāmus" },
            { say: "An <b>-ē-</b> looks forward here.", eliminates: "volēmus" }
          ],
          why: "Its vowel is <b>-u-</b>, not the usual <b>-i-</b> of <i>agimus</i>: <i>volumus</i>, a little like <i>sumus</i>." },
        { id: "c32-volo-5", type: "choice", shuffle: true,
          prompt: SAYSEN("volō", "they want"),
          options: forms(["volunt", "volent", "velint", "voluērunt"]), answer: "volunt",
          whyNot: {
            "volent": "<i>Volent</i> is the future: “they will want”.",
            "velint": "<i>Velint</i> is a subjunctive, with the stem <b>vel-</b>.",
            "voluērunt": "<i>Voluērunt</i> is the perfect: “they wanted”."
          },
          clues: [
            { say: "The ending <b>-ērunt</b> is only for what is done.", eliminates: "voluērunt" },
            { say: "“They will want” has <b>-e-</b>.", eliminates: "volent" }
          ],
          why: "This one is regular: the stem <b>vol-</b> and <b>-unt</b>, as in <i>agunt</i>." },
        { id: "c32-volo-6", type: "choice", shuffle: true, gap: true,
          prompt: "“What do you (sg.) <u>want</u> now, boy?”" + GAP_PROMPT,
          words: [pr("Quid", "acc", "quis", "what?"), NUNC(), T(P(v("vīs", "volō", "you (sg.) want"), ",")), P(n("puer", "voc", "puer"), "?")],
          translation: "What do you (sg.) <b>want</b> now, boy?",
          options: forms(["vīs", "vult", "vultis", "volō"]), answer: "vīs",
          whyNot: {
            "vult": "<i>Vult</i> is “he wants”: that is about someone else.",
            "vultis": "<i>Vultis</i> speaks to more than one boy.",
            "volō": "<i>Volō</i> is “I want”."
          },
          clues: [
            { say: "The question is about the boy, not about the speaker.", eliminates: "volō" },
            { say: "“Boy” is one person.", eliminates: "vultis" }
          ],
          why: "“You (sg.)” is the second person singular, and of <i>volō</i> that is the odd form <i>vīs</i>." },
        { id: "c32-volo-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The girls <u>want</u> to sleep.”" + GAP_PROMPT,
          words: [n("Puellae", "nom", "puella"), inf("dormīre", "dormiō", "to sleep"), T(P(v("volunt", "volō", "want"), "."))],
          translation: "The girls <b>want</b> to sleep.",
          options: forms(["volunt", "vult", "volent", "volumus"]), answer: "volunt",
          whyNot: {
            "vult": "<i>Vult</i> is singular: “she wants”.",
            "volent": "<i>Volent</i> is “they will want”.",
            "volumus": "<i>Volumus</i> is “we want”."
          },
          clues: [
            { say: "The girls are more than one.", eliminates: "vult" },
            { say: "They are tired now, not later.", eliminates: "volent" }
          ],
          why: "<i>Puellae</i> is plural, so the verb ends in <b>-nt</b>: <i>volunt</i>. What they want to do is an infinitive." },
        { id: "c32-volo-8", type: "sentence", shuffle: true,
          prompt: VERB_PROMPT,
          words: [n("Fūr", "nom", "fūr"), n("pecūniam", "acc", "pecūnia"), n("rēgis", "gen", "rēx"), T(P(vq("vult", "volō", "want"), "."))],
          translation: "The thief <b>wants</b> the king’s money.",
          options: meanings([["now", "he wants"], ["later", "he will want"], ["done", "he wanted"], ["more", "they want"]]), answer: "now",
          whyNot: {
            "later": "“He will want” is <i>volet</i>.",
            "done": "“He wanted” is <i>voluit</i>.",
            "more": "“They want” is <i>volunt</i>."
          },
          clues: [
            { say: "The thief is alone.", eliminates: "more" },
            { say: "The <b>-e-</b> of the future is missing.", eliminates: "later" }
          ],
          why: "<b>-t</b> is “he”, and <b>vul-</b> stands in the present only: “he wants”." },
        { id: "c32-volo-9", type: "sentence", shuffle: true,
          prompt: VERB_PROMPT,
          words: [CUR("Cūr"), pr("nōbīscum", "abl", "ego", "with us"), inf("cēnāre", "cēnō", "to dine"), T(P(vq("vultis", "volō", "want"), "?"))],
          translation: "Why do you (pl.) <b>want</b> to dine with us?",
          options: meanings([["group", "you (pl.) want"], ["one", "you (sg.) want"], ["us", "we want"], ["later", "you (pl.) will want"]]), answer: "group",
          whyNot: {
            "one": "“You (sg.) want” is <i>vīs</i>.",
            "us": "“We want” is <i>volumus</i>.",
            "later": "“You (pl.) will want” is <i>volētis</i>."
          },
          clues: [
            { say: "The ending <b>-mus</b> is not here.", eliminates: "us" },
            { say: "This guest does not come alone.", eliminates: "one" }
          ],
          why: "<b>-tis</b> is “you (pl.)”, and between <b>vul-</b> and the ending there is no vowel at all." },
        { id: "c32-volo-10", type: "choice", shuffle: true,
          prompt: "Which is the infinitive of <i>volō</i>, “to want”?",
          options: forms(["velle", "vellem", "voluī", "volēns"]), answer: "velle",
          whyNot: {
            "vellem": "<i>Vellem</i> has the ending <b>-m</b>, “I”. An infinitive has no person.",
            "voluī": "<i>Voluī</i> is “I wanted”.",
            "volēns": "<i>Volēns</i> is a participle: “wanting, willing”."
          },
          clues: [
            { say: "The ending <b>-ns</b> makes a participle.", eliminates: "volēns" },
            { say: "One card tells about a past day.", eliminates: "voluī" }
          ],
          why: "Not <b>-ere</b>, as you would think: the ending is <b>-le</b>, and the stem is <b>vel-</b>. <i>Volō, velle, voluī</i>." },
        { id: "c32-volo-11", type: "choice", shuffle: true,
          prompt: "<i>Volō, vīs, vult, volumus, …</i>. Which form comes next?",
          options: forms(["vultis", "volunt", "volētis", "vellētis"]), answer: "vultis",
          whyNot: {
            "volunt": "<i>Volunt</i> comes last: “they want”.",
            "volētis": "<i>Volētis</i> is from the future: “you (pl.) will want”.",
            "vellētis": "<i>Vellētis</i> is a subjunctive, built on <i>velle</i>."
          },
          clues: [
            { say: "After “we” it is not yet the turn of “they”.", eliminates: "volunt" },
            { say: "The infinitive hides in one card.", eliminates: "vellētis" }
          ],
          why: "I, you, he, we, and then “you (pl.)”: the ending <b>-tis</b> right on the stem, <i>vultis</i>." },
        { id: "c32-volo-12", type: "choice", shuffle: true,
          prompt: SAYS("volō"),
          options: meanings([["wish", "I want"], ["call", "I call"], ["later", "I will want"], ["one", "he wants"]]), answer: "wish",
          whyNot: {
            "call": "“I call” is <i>vocō</i>, with a <b>-c-</b>.",
            "later": "“I will want” is <i>volam</i>.",
            "one": "“He wants” is <i>vult</i>."
          },
          clues: [
            { say: "The ending <b>-ō</b> is “I”.", eliminates: "one" },
            { say: "Read it again. Is there a <b>-c-</b>?", eliminates: "call" }
          ],
          why: "<i>Volō</i> is “I want, I wish, I am willing”. English “volunteer” comes from the same family." },
        { id: "c32-volo-13", type: "choice", shuffle: true,
          prompt: "Which form does not come from <i>volō</i>, “want”?",
          options: forms(["vocant", "volunt", "vīs", "vult"]), answer: "vocant",
          whyNot: {
            "volunt": "<i>Volunt</i> is “they want”.",
            "vīs": "<i>Vīs</i> is “you (sg.) want”, the odd one.",
            "vult": "<i>Vult</i> is “he wants”."
          },
          clues: [
            { say: "The odd one of the family is still family.", eliminates: "vīs" },
            { say: "Without the vowel, but with <b>vul-</b>.", eliminates: "vult" }
          ],
          why: "<i>Vocant</i> is “they call”, from <i>vocō</i>. All the others say what someone wants." },
        { id: "c32-volo-14", type: "choice", shuffle: true,
          prompt: LATIN("My sister wants a horse."),
          options: forms(["Soror mea equum vult", "Soror mea equum voluit", "Sorōrem meam equus vult", "Sorōrēs meae equum volunt"]), answer: "Soror mea equum vult",
          whyNot: {
            "Soror mea equum voluit": "This says “My sister wanted a horse”.",
            "Sorōrem meam equus vult": "This says “The horse wants my sister”.",
            "Sorōrēs meae equum volunt": "This says “My sisters want a horse”."
          },
          clues: [
            { say: "Who wants whom? Look at the endings.", eliminates: "Sorōrem meam equus vult" },
            { say: "There is only one sister.", eliminates: "Sorōrēs meae equum volunt" }
          ],
          why: "What someone wants is a direct object: <i>equum</i>. The one who wants is nominative, and the verb is <i>vult</i>." }
      ]
    },
    /* ============================ FILE 6 ============================ */
    {
      id: "c32-nolo", n: 6, title: "Nōlō Says No, Mālō Chooses", notebook: "c32-volo-present",
      blurb: "Volō’s two relatives: “not want” and “prefer”.",
      briefing: [
        { mood: "wave",
          say: "<i>Volō</i> has two relatives. One says no to everything: <b>nōlō</b>, “I do not want”. The other is choosy: <b>mālō</b>, “I prefer”." },
        { mood: "point",
          say: "<i>Nōlō</i> is <i>nōn</i> and <i>volō</i> in one. In the odd forms the two words stay apart: <b>nōn vīs, nōn vult, nōn vultis</b>." },
        { mood: "think", show: "recap",
          say: "<i>Mālō</i> is <i>magis</i> and <i>volō</i>: “I want more”. In the odd forms you can see <i>volō</i> inside: <b>māvīs, māvult, māvultis</b>." },
        { mood: "search", point: "notebook",
          say: "The rest follows <i>volumus</i> and <i>volunt</i>: <i>nōlumus, nōlunt</i> and <i>mālumus, mālunt</i>. All three stand side by side in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "nōlō: I do not want (nōn, volō)" },
          { k: "verb", text: "nōn vīs, nōn vult, nōn vultis: two words" },
          { k: "verb", text: "mālō: I prefer (magis, volō)" },
          { k: "verb", text: "māvīs, māvult, māvultis: one word" },
          { k: "verb", text: "nōlumus, nōlunt; mālumus, mālunt" }
        ]
      },
      questions: [
        { id: "c32-nolo-1", type: "choice", shuffle: true,
          prompt: SAYSEN("nōlō", "he does not want"),
          options: forms(["nōn vult", "nōlet", "māvult", "nōlit"]), answer: "nōn vult",
          whyNot: {
            "nōlet": "<i>Nōlet</i> is the future: “he will not want”.",
            "māvult": "<i>Māvult</i> is “he prefers”, from <i>mālō</i>.",
            "nōlit": "<i>Nōlit</i> is a subjunctive: the sign is <b>-i-</b>."
          },
          clues: [
            { say: "One card comes from the choosy relative.", eliminates: "māvult" },
            { say: "An <b>-e-</b> before the ending is the future’s.", eliminates: "nōlet" }
          ],
          why: "Where <i>volō</i> has the odd <i>vult</i>, the little word stays apart: <i>nōn vult</i>." },
        { id: "c32-nolo-2", type: "choice", shuffle: true,
          prompt: SAYSEN("nōlō", "they do not want"),
          options: forms(["nōlunt", "mālunt", "nōlent", "nōn vultis"]), answer: "nōlunt",
          whyNot: {
            "mālunt": "<i>Mālunt</i> is “they prefer”.",
            "nōlent": "<i>Nōlent</i> is the future: “they will not want”.",
            "nōn vultis": "<i>Nōn vultis</i> is “you (pl.) do not want”."
          },
          clues: [
            { say: "The ending <b>-tis</b> speaks to someone.", eliminates: "nōn vultis" },
            { say: "“Prefer” is not in the English.", eliminates: "mālunt" }
          ],
          why: "<i>Volunt</i> is regular, so <i>nōn</i> melts into it: <i>nōlunt</i>, one word." },
        { id: "c32-nolo-3", type: "choice", shuffle: true,
          prompt: SAYSEN("mālō", "you (sg.) prefer"),
          options: forms(["māvīs", "nōn vīs", "mālēs", "māvultis"]), answer: "māvīs",
          whyNot: {
            "nōn vīs": "<i>Nōn vīs</i> is “you (sg.) do not want”.",
            "mālēs": "<i>Mālēs</i> is the future: “you (sg.) will prefer”.",
            "māvultis": "<i>Māvultis</i> is “you (pl.) prefer”."
          },
          clues: [
            { say: "One card says no.", eliminates: "nōn vīs" },
            { say: "Only one person is choosing.", eliminates: "māvultis" }
          ],
          why: "“You (sg.) want” is <i>vīs</i>. Put <b>mā-</b>, all that is left of <i>magis</i>, in front: <i>māvīs</i>." },
        { id: "c32-nolo-4", type: "choice", shuffle: true,
          prompt: SAYSEN("mālō", "they prefer"),
          options: forms(["mālunt", "nōlunt", "mālent", "māvult"]), answer: "mālunt",
          whyNot: {
            "nōlunt": "<i>Nōlunt</i> is “they do not want”.",
            "mālent": "<i>Mālent</i> is the future: “they will prefer”.",
            "māvult": "<i>Māvult</i> is “he prefers”."
          },
          clues: [
            { say: "Look at the ending: one card has only <b>-t</b>.", eliminates: "māvult" },
            { say: "The first letter tells no from choosy.", eliminates: "nōlunt" }
          ],
          why: "<b>-unt</b> is “they”, and the <b>mā-</b> says “more, rather”: <i>mālunt</i>, “they want rather, they prefer”." },
        { id: "c32-nolo-5", type: "choice", shuffle: true,
          prompt: SAYS("nōn vīs"),
          options: meanings([["not", "you (sg.) do not want"], ["rather", "you (sg.) prefer"], ["more", "you (pl.) do not want"], ["later", "you (sg.) will not want"]]), answer: "not",
          whyNot: {
            "rather": "“You (sg.) prefer” is <i>māvīs</i>.",
            "more": "“You (pl.) do not want” is <i>nōn vultis</i>.",
            "later": "“You (sg.) will not want” is <i>nōlēs</i>."
          },
          clues: [
            { say: "Only one person is spoken to.", eliminates: "more" },
            { say: "An <b>-ē-</b> would send it into the future.", eliminates: "later" }
          ],
          why: "<i>Vīs</i> is “you (sg.) want”, and <i>nōn</i> stands before it as a word of its own. Yet it is a form of <i>nōlō</i>." },
        { id: "c32-nolo-6", type: "choice", shuffle: true,
          prompt: SAYS("māvultis"),
          options: meanings([["rather", "you (pl.) prefer"], ["not", "you (pl.) do not want"], ["one", "you (sg.) prefer"], ["yes", "you (pl.) want"]]), answer: "rather",
          whyNot: {
            "not": "“You (pl.) do not want” is <i>nōn vultis</i>.",
            "one": "“You (sg.) prefer” is <i>māvīs</i>.",
            "yes": "“You (pl.) want” is <i>vultis</i>."
          },
          clues: [
            { say: "Cover <b>mā-</b>, and you read a word you know.", eliminates: "yes" },
            { say: "The ending <b>-tis</b> is plural.", eliminates: "one" }
          ],
          why: "<b>mā-</b> is “more”, <i>vultis</i> is “you (pl.) want”. To want one thing more than another is to prefer it." },
        { id: "c32-nolo-7", type: "choice", shuffle: true, gap: true,
          prompt: "“I <u>do not want</u> to work today.”" + GAP_PROMPT,
          words: [x("Hodiē", "hodiē", "today"), inf("labōrāre", "labōrō", "to work"), T(P(v("nōlō", "nōlō", "I do not want"), "."))],
          translation: "I <b>do not want</b> to work today.",
          options: forms(["nōlō", "mālō", "volō", "nōlam"]), answer: "nōlō",
          whyNot: {
            "mālō": "<i>Mālō</i> is “I prefer”: that would be a hard worker.",
            "volō": "<i>Volō</i> is “I want”: the “not” is missing.",
            "nōlam": "<i>Nōlam</i> is the future: “I will not want”."
          },
          clues: [
            { say: "The Latin needs a “not” from somewhere.", eliminates: "volō" },
            { say: "“Today” is no future.", eliminates: "nōlam" }
          ],
          why: "“I do not want” is one word in Latin: <i>nōlō</i>, from <i>nōn</i> and <i>volō</i>." },
        { id: "c32-nolo-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The old man <u>prefers</u> peace.”" + GAP_PROMPT,
          words: [n("Senex", "nom", "senex"), n("pācem", "acc", "pāx"), T(P(v("māvult", "mālō", "prefers"), "."))],
          translation: "The old man <b>prefers</b> peace.",
          options: forms(["māvult", "nōn vult", "mālunt", "māvīs"]), answer: "māvult",
          whyNot: {
            "nōn vult": "<i>Nōn vult</i> is “he does not want”.",
            "mālunt": "<i>Mālunt</i> is “they prefer”.",
            "māvīs": "<i>Māvīs</i> is “you (sg.) prefer”."
          },
          clues: [
            { say: "No one is spoken to here.", eliminates: "māvīs" },
            { say: "He is fond of peace.", eliminates: "nōn vult" }
          ],
          why: "<i>Vult</i> is “he wants”, <i>māvult</i> is “he wants rather, he prefers”. One old man: <b>-t</b>." },
        { id: "c32-nolo-9", type: "choice", shuffle: true,
          prompt: "Which two words are hiding in <i>mālō</i>, “I prefer”?",
          options: [
            { k: "more", label: "magis and volō" }, { k: "bad", label: "male and volō" },
            { k: "not", label: "nōn and volō" }, { k: "big", label: "maior and volō" }
          ], answer: "more",
          whyNot: {
            "bad": "<i>Male</i> is “badly”. It has a short <b>-a-</b>.",
            "not": "<i>Nōn</i> and <i>volō</i> make <i>nōlō</i>.",
            "big": "<i>Maior</i> is an adjective, “greater”. A verb needs an adverb."
          },
          clues: [
            { say: "One pair is hiding in the other relative.", eliminates: "not" },
            { say: "Choosing is not a bad thing.", eliminates: "bad" }
          ],
          why: "<i>Magis</i> is “more, rather”, and <i>volō</i> is “I want”. “I want rather” is “I prefer”." },
        { id: "c32-nolo-10", type: "sentence", shuffle: true,
          prompt: VERB_PROMPT,
          words: [n("Pauperēs", "nom", "pauper"), inf("esse", "sum", "to be"), T(vq("mālumus", "mālō", "prefer")), QUAMTHAN(), P(AQ(n("fūrēs", "nom", "fūr")), ".")],
          translation: "We <b>prefer</b> to be poor rather than thieves.",
          options: meanings([["rather", "we prefer"], ["not", "we do not want"], ["yes", "we want"], ["they", "they prefer"]]), answer: "rather",
          whyNot: {
            "not": "“We do not want” is <i>nōlumus</i>.",
            "yes": "“We want” is <i>volumus</i>.",
            "they": "“They prefer” is <i>mālunt</i>."
          },
          clues: [
            { say: "The ending is <b>-mus</b>.", eliminates: "they" },
            { say: "Where there is a <i>quam</i>, two things are weighed.", eliminates: "yes" }
          ],
          why: "<b>-mus</b> is “we”, and <b>mā-</b> is left from <i>magis</i>, “more”. That is why <i>quam</i>, “than”, can follow." },
        { id: "c32-nolo-11", type: "choice", shuffle: true,
          prompt: "<i>Nōlō, nōn vīs, nōn vult, …</i>. Which form comes next?",
          options: forms(["nōlumus", "nōn vultis", "nōlunt", "mālumus"]), answer: "nōlumus",
          whyNot: {
            "nōn vultis": "<i>Nōn vultis</i> comes after it: “you (pl.) do not want”.",
            "nōlunt": "<i>Nōlunt</i> comes last: “they do not want”.",
            "mālumus": "<i>Mālumus</i> is from <i>mālō</i>: “we prefer”."
          },
          clues: [
            { say: "One card has lost its way from another verb.", eliminates: "mālumus" },
            { say: "“They” always closes the row.", eliminates: "nōlunt" }
          ],
          why: "After “he” comes “we”. <i>Volumus</i> is not odd, so <i>nōn</i> melts into it: <i>nōlumus</i>." },
        { id: "c32-nolo-12", type: "choice", shuffle: true,
          prompt: "<i>Volō, nōlō, …</i>: “I want, I do not want, I prefer”. Which is missing?",
          options: forms(["mālō", "malō", "maneō", "multō"]), answer: "mālō",
          whyNot: {
            "malō": "<i>Malō</i> with a short <b>-a-</b> is from <i>malus</i>, “bad”.",
            "maneō": "<i>Maneō</i> is “I stay”.",
            "multō": "<i>Multō</i> is from <i>multus</i>, “much”."
          },
          clues: [
            { say: "One of these is a verb, but it only waits around.", eliminates: "maneō" },
            { say: "One card says how much.", eliminates: "multō" }
          ],
          why: "The long <b>-ā-</b> matters: <i>mālō</i> is the verb “I prefer”, <i>malō</i> a form of “bad”." },
        { id: "c32-nolo-13", type: "choice", shuffle: true,
          prompt: LATIN("I prefer to stay here."),
          options: forms(["Hīc manēre mālō", "Hīc manēre nōlō", "Hīc manēre māluī", "Hīc manēre māvīs"]), answer: "Hīc manēre mālō",
          whyNot: {
            "Hīc manēre nōlō": "This says “I do not want to stay here”.",
            "Hīc manēre māluī": "This says “I preferred to stay here”.",
            "Hīc manēre māvīs": "This says “You (sg.) prefer to stay here”."
          },
          clues: [
            { say: "The speaker likes it here.", eliminates: "Hīc manēre nōlō" },
            { say: "“I” is not <i>māvīs</i>.", eliminates: "Hīc manēre māvīs" }
          ],
          why: "“I prefer” is <i>mālō</i>, and what someone prefers to do is an infinitive: <i>manēre</i>." },
        { id: "c32-nolo-14", type: "sentence", shuffle: true,
          prompt: VERB_PROMPT,
          words: [inf("Currere", "currō", "to run"), v("volō", "volō", "I want"), x("sed", "sed", "but"), pr("vōs", "nom", "tū", "you (pl.)"), T(P(vq("nōn vultis", "nōlō", "not want"), "."))],
          translation: "I want to run but you (pl.) <b>do not want to</b>.",
          options: meanings([["not", "you (pl.) do not want"], ["rather", "you (pl.) prefer"], ["one", "you (sg.) do not want"], ["they", "they do not want"]]), answer: "not",
          whyNot: {
            "rather": "“You (pl.) prefer” is <i>māvultis</i>.",
            "one": "“You (sg.) do not want” is <i>nōn vīs</i>.",
            "they": "“They do not want” is <i>nōlunt</i>."
          },
          clues: [
            { say: "Someone is spoken to here.", eliminates: "they" },
            { say: "<i>Vōs</i> is always more than one.", eliminates: "one" }
          ],
          why: "<i>Nōn vultis</i> is a form of <i>nōlō</i>, though it is two words: “you (pl.) do not want”." }
      ]
    },
    /* ============================ FILE 7 ============================ */
    {
      id: "c32-tenses", n: 7, title: "Wanted, Will Want", notebook: "c32-volo-imperfect",
      blurb: "The other tenses of volō, nōlō and mālō.",
      briefing: [
        { mood: "wave",
          say: "Good news from headquarters: the present was the hard part. In all the other tenses these three behave." },
        { mood: "point",
          say: "They follow the third conjugation. “I used to want” is <i>volēbam</i>, with <b>-ēbā-</b>. “I will want” is <i>volam</i>, then <i>volēs, volet</i>." },
        { mood: "think", show: "recap",
          say: "The perfect stems are <b>volu-, nōlu-, mālu-</b>: <i>voluī</i>, “I wanted”, <i>nōluī</i>, “I did not want”, <i>māluī</i>, “I preferred”." },
        { mood: "search", point: "notebook",
          say: "Careful! <i>Volumus</i> and <i>volunt</i> only look like the perfect. The real ones are <i>voluimus</i> and <i>voluērunt</i>. See your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "volēbam: I used to want" },
          { k: "verb", text: "volam, volēs, volet: will want" },
          { k: "verb", text: "voluī: I wanted" },
          { k: "verb", text: "nōluī: I did not want" },
          { k: "verb", text: "māluī: I preferred" }
        ]
      },
      questions: [
        { id: "c32-tenses-1", type: "choice", shuffle: true,
          prompt: SAYSEN("volō", "we used to want"),
          options: forms(["volēbāmus", "volēmus", "voluimus", "volumus"]), answer: "volēbāmus",
          whyNot: {
            "volēmus": "<i>Volēmus</i> is the future: “we will want”.",
            "voluimus": "<i>Voluimus</i> is the perfect: “we wanted”.",
            "volumus": "<i>Volumus</i> is the present: “we want”."
          },
          clues: [
            { say: "“Used to” has a sign of its own.", eliminates: "volumus" },
            { say: "The stem <b>volu-</b> tells of one time in the past.", eliminates: "voluimus" }
          ],
          why: "“Used to” is the imperfect, and its sign is <b>-bā-</b>: <i>volēbāmus</i>, like <i>agēbāmus</i>." },
        { id: "c32-tenses-2", type: "choice", shuffle: true,
          prompt: SAYSEN("volō", "he will want"),
          options: forms(["volet", "vult", "velit", "volēbat"]), answer: "volet",
          whyNot: {
            "vult": "<i>Vult</i> is “he wants”, now.",
            "velit": "<i>Velit</i> is a subjunctive: its stem is <b>vel-</b>.",
            "volēbat": "<i>Volēbat</i> is “he used to want”."
          },
          clues: [
            { say: "“Will” looks forward. One card looks back.", eliminates: "volēbat" },
            { say: "The future has the same stem as <i>volō</i>.", eliminates: "velit" }
          ],
          why: "The future of the third conjugation has <b>-e-</b>: <i>aget</i>, <i>volet</i>." },
        { id: "c32-tenses-3", type: "choice", shuffle: true,
          prompt: SAYSEN("volō", "I will want"),
          options: forms(["volam", "volō", "velim", "volēbam"]), answer: "volam",
          whyNot: {
            "volō": "<i>Volō</i> is “I want”, now.",
            "velim": "<i>Velim</i> is a subjunctive: its stem is <b>vel-</b>.",
            "volēbam": "<i>Volēbam</i> is “I used to want”."
          },
          clues: [
            { say: "The sign <b>-bā-</b> is for the past.", eliminates: "volēbam" },
            { say: "The first form in the dictionary is not the future.", eliminates: "volō" }
          ],
          why: "“I” in this future is <b>-am</b>, and all the others have <b>-e-</b>: <i>volam, volēs, volet</i>." },
        { id: "c32-tenses-4", type: "choice", shuffle: true,
          prompt: WHATIS("volent"),
          options: tms(["fi", "pi", "ps", "ii"]), answer: "fi",
          whyNot: {
            "pi": "The present is <i>volunt</i>, “they want”.",
            "ps": "The present subjunctive is <i>velint</i>.",
            "ii": "The imperfect is <i>volēbant</i>, with <b>-bā-</b>."
          },
          clues: [
            { say: "There is no <b>-bā-</b>.", eliminates: "ii" },
            { say: "The subjunctive’s stem is <b>vel-</b>.", eliminates: "ps" }
          ],
          why: "The stem is <b>vol-</b> and the vowel is <b>-e-</b>: “they will want”. One letter keeps it from <i>volunt</i>." },
        { id: "c32-tenses-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The boys <u>wanted</u> to see the horse.”" + GAP_PROMPT,
          words: [n("Puerī", "nom", "puer"), n("equum", "acc", "equus"), inf("vidēre", "videō", "to see"), T(P(v("voluērunt", "volō", "wanted"), "."))],
          translation: "The boys <b>wanted</b> to see the horse.",
          options: forms(["voluērunt", "volunt", "volent", "voluit"]), answer: "voluērunt",
          whyNot: {
            "volunt": "<i>Volunt</i> is “they want”, now.",
            "volent": "<i>Volent</i> is “they will want”.",
            "voluit": "<i>Voluit</i> is “he wanted”: only one."
          },
          clues: [
            { say: "The boys are plural.", eliminates: "voluit" },
            { say: "It looks like the perfect, but it has no <b>-ērunt</b>.", eliminates: "volunt" }
          ],
          why: "“Wanted” is the perfect: the stem <b>volu-</b> and <b>-ērunt</b>, “they”." },
        { id: "c32-tenses-6", type: "choice", shuffle: true,
          prompt: SAYSEN("nōlō", "I did not want"),
          options: forms(["nōluī", "nōlō", "māluī", "nōlam"]), answer: "nōluī",
          whyNot: {
            "nōlō": "<i>Nōlō</i> is “I do not want”, now.",
            "māluī": "<i>Māluī</i> is “I preferred”.",
            "nōlam": "<i>Nōlam</i> is “I will not want”."
          },
          clues: [
            { say: "The choosy verb begins with <b>mā-</b>.", eliminates: "māluī" },
            { say: "“Did not” is over and done.", eliminates: "nōlam" }
          ],
          why: "The perfect of <i>volō</i> is <i>voluī</i>. With <b>nō-</b> in front it says no: <i>nōluī</i>." },
        { id: "c32-tenses-7", type: "choice", shuffle: true,
          prompt: SAYSEN("mālō", "they preferred"),
          options: forms(["māluērunt", "mālunt", "nōluērunt", "mālent"]), answer: "māluērunt",
          whyNot: {
            "mālunt": "<i>Mālunt</i> is “they prefer”, now.",
            "nōluērunt": "<i>Nōluērunt</i> is “they did not want”.",
            "mālent": "<i>Mālent</i> is “they will prefer”."
          },
          clues: [
            { say: "One card says no.", eliminates: "nōluērunt" },
            { say: "Another tells what they will do some day.", eliminates: "mālent" }
          ],
          why: "The perfect stem is <b>mālu-</b>, and “they” in the perfect is <b>-ērunt</b>." },
        { id: "c32-tenses-8", type: "choice", shuffle: true,
          prompt: SAYS("nōlet"),
          options: meanings([["later", "he will not want"], ["now", "he does not want"], ["done", "he did not want"], ["rather", "he will prefer"]]), answer: "later",
          whyNot: {
            "now": "“He does not want” is <i>nōn vult</i>.",
            "done": "“He did not want” is <i>nōluit</i>.",
            "rather": "“He will prefer” is <i>mālet</i>."
          },
          clues: [
            { say: "The present of this verb is two words.", eliminates: "now" },
            { say: "The first letter is not an <b>m-</b>.", eliminates: "rather" }
          ],
          why: "<b>-et</b> is the future of the third conjugation, as in <i>aget</i>, and <b>nō-</b> is “not”." },
        { id: "c32-tenses-9", type: "choice", shuffle: true,
          prompt: SAYS("mālēs"),
          options: meanings([["later", "you (sg.) will prefer"], ["now", "you (sg.) prefer"], ["not", "you (sg.) will not want"], ["yes", "you (sg.) will want"]]), answer: "later",
          whyNot: {
            "now": "“You (sg.) prefer” is <i>māvīs</i>.",
            "not": "“You (sg.) will not want” is <i>nōlēs</i>.",
            "yes": "“You (sg.) will want” is <i>volēs</i>."
          },
          clues: [
            { say: "The present has <i>vīs</i> inside it.", eliminates: "now" },
            { say: "A verb that says no begins with <b>nō-</b>.", eliminates: "not" }
          ],
          why: "<b>-ēs</b> is “you (sg.) will”, and the <b>mā-</b> is left from <i>magis</i>: “you (sg.) will prefer”." },
        { id: "c32-tenses-10", type: "choice", shuffle: true,
          prompt: SAYS("voluerō"),
          options: meanings([["end", "I will have wanted"], ["done", "I wanted"], ["before", "I had wanted"], ["later", "I will want"]]), answer: "end",
          whyNot: {
            "done": "“I wanted” is <i>voluī</i>.",
            "before": "“I had wanted” is <i>volueram</i>.",
            "later": "“I will want” is <i>volam</i>."
          },
          clues: [
            { say: "The stem <b>volu-</b> is not used for the plain future.", eliminates: "later" },
            { say: "“Had” would have <b>-eram</b>.", eliminates: "before" }
          ],
          why: "The perfect stem <b>volu-</b> and <b>-erō</b> make the future perfect: “I will have wanted”." },
        { id: "c32-tenses-11", type: "choice", shuffle: true,
          prompt: WHATIS("nōlēbant"),
          options: tms(["ii", "fi", "is", "ppi"]), answer: "ii",
          whyNot: {
            "fi": "The future is <i>nōlent</i>: “they will not want”.",
            "is": "The imperfect subjunctive is <i>nōllent</i>.",
            "ppi": "The pluperfect is <i>nōluerant</i>: “they had not wanted”."
          },
          clues: [
            { say: "The infinitive <i>nōlle</i> does not hide in it.", eliminates: "is" },
            { say: "The perfect stem has a <b>-u-</b>.", eliminates: "ppi" }
          ],
          why: "The sign <b>-bā-</b> is the imperfect’s, always in the indicative: “they were unwilling”." },
        { id: "c32-tenses-12", type: "sentence", shuffle: true,
          prompt: VERB_PROMPT,
          words: [x("Tum", "tum", "then"), IN("in", "in"), AFTER(n("urbe", "abl", "urbs"), "in"), inf("manēre", "(re)maneō", "to stay"), T(P(vq("mālēbam", "mālō", "prefer"), "."))],
          translation: "Then <b>I used to prefer</b> to stay in the city.",
          options: meanings([["habit", "I used to prefer"], ["now", "I prefer"], ["later", "I will prefer"], ["yes", "I used to want"]]), answer: "habit",
          whyNot: {
            "now": "“I prefer” is <i>mālō</i>.",
            "later": "“I will prefer” is <i>mālam</i>.",
            "yes": "“I used to want” is <i>volēbam</i>."
          },
          clues: [
            { say: "<i>Tum</i>, “then”, does not look forward here.", eliminates: "later" },
            { say: "The first letter is no <b>v-</b>.", eliminates: "yes" }
          ],
          why: "The sign <b>-bā-</b> says “used to”, and <b>māl-</b> is “prefer”. The imperfect is quite regular." },
        { id: "c32-tenses-13", type: "choice", shuffle: true,
          prompt: "Which of these is a perfect, “… wanted”?",
          options: forms(["voluimus", "volumus", "volunt", "volēmus"]), answer: "voluimus",
          whyNot: {
            "volumus": "<i>Volumus</i> is “we want”: <b>vol-</b> and <b>-umus</b>.",
            "volunt": "<i>Volunt</i> is “they want”: <b>vol-</b> and <b>-unt</b>.",
            "volēmus": "<i>Volēmus</i> is “we will want”."
          },
          clues: [
            { say: "One card has the <b>-ē-</b> of the future.", eliminates: "volēmus" },
            { say: "“They” in the perfect is <b>-ērunt</b>.", eliminates: "volunt" }
          ],
          why: "Take off <b>-imus</b>, and <b>volu-</b> is left, the perfect stem. In <i>volumus</i> the <b>-u-</b> belongs to the ending." },
        { id: "c32-tenses-14", type: "choice", shuffle: true,
          prompt: LATIN("The teacher wanted to help us."),
          options: forms(["Magister nōs iuvāre voluit", "Magister nōs iuvāre vult", "Magistrum iuvāre voluimus", "Magister nōs iuvāre nōluit"]), answer: "Magister nōs iuvāre voluit",
          whyNot: {
            "Magister nōs iuvāre vult": "This says “The teacher wants to help us”.",
            "Magistrum iuvāre voluimus": "This says “We wanted to help the teacher”.",
            "Magister nōs iuvāre nōluit": "This says “The teacher did not want to help us”."
          },
          clues: [
            { say: "The teacher is the one who helps.", eliminates: "Magistrum iuvāre voluimus" },
            { say: "This is a kind teacher.", eliminates: "Magister nōs iuvāre nōluit" }
          ],
          why: "“Wanted” is <i>voluit</i>, and “us” is <i>nōs</i>, the direct object of <i>iuvāre</i>." }
      ]
    },
    /* ============================ FILE 8 ============================ */
    {
      id: "c32-velim", n: 8, title: "Velim, Vellem, Voluerim", notebook: "c32-volo-subj",
      blurb: "The four subjunctives of volō, nōlō and mālō.",
      briefing: [
        { mood: "wave",
          say: "The subjunctive has a small sign here: <b>-i-</b>. You know it from <i>sim, sīs, sit</i>. So too <b>velim, velīs, velit</b>." },
        { mood: "point",
          say: "The other two copy it: <b>nōlim, nōlīs, nōlit</b> and <b>mālim, mālīs, mālit</b>. No <b>-a-</b>, as <i>agat</i> has, and no <b>-e-</b>, as <i>amet</i> has." },
        { mood: "think", show: "recap",
          say: "The imperfect is the infinitive and an ending, as always: <i>velle</i>, <b>vellem</b>; <i>nōlle</i>, <b>nōllem</b>; <i>mālle</i>, <b>māllem</b>." },
        { mood: "search", point: "notebook",
          say: "And the perfect stem makes the other two: <b>voluerim</b> and <b>voluissem</b>. Four subjunctives, and not one surprise. See your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "present: velim, nōlim, mālim" },
          { k: "verb", text: "imperfect: vellem, nōllem, māllem" },
          { k: "verb", text: "perfect: voluerim" },
          { k: "verb", text: "pluperfect: voluissem" },
          { k: "verb", text: "The sign of the present is -i-, as in sim" }
        ]
      },
      questions: [
        { id: "c32-velim-1", type: "choice", shuffle: true,
          prompt: "<i>Vult</i> is “he wants”. Which is its present subjunctive?",
          options: forms(["velit", "volet", "vellet", "voluit"]), answer: "velit",
          whyNot: {
            "volet": "<i>Volet</i> is the future: “he will want”.",
            "vellet": "<i>Vellet</i> is the imperfect subjunctive, with <i>velle</i> inside.",
            "voluit": "<i>Voluit</i> is “he wanted”, a plain fact."
          },
          clues: [
            { say: "One card has a whole infinitive inside.", eliminates: "vellet" },
            { say: "The perfect stem is not for the present.", eliminates: "voluit" }
          ],
          why: "The stem is <b>vel-</b> and the sign is <b>-i-</b>, as in <i>sit</i>: <i>velit</i>." },
        { id: "c32-velim-2", type: "choice", shuffle: true,
          prompt: WHATIS("velint"),
          options: tms(["ps", "is", "pi", "fi"]), answer: "ps",
          whyNot: {
            "is": "The imperfect subjunctive is <i>vellent</i>.",
            "pi": "The present indicative is <i>volunt</i>.",
            "fi": "The future is <i>volent</i>."
          },
          clues: [
            { say: "The indicative keeps <b>vol-</b> for “they”.", eliminates: "pi" },
            { say: "There is no double <b>-ll-</b>.", eliminates: "is" }
          ],
          why: "<b>vel-</b> and the sign <b>-i-</b>: compare <i>sint</i>, the present subjunctive of <i>sum</i>." },
        { id: "c32-velim-3", type: "choice", shuffle: true,
          prompt: "<i>Nōn vult</i>: which form is its present subjunctive?",
          options: forms(["nōlit", "nōlet", "nōllet", "mālit"]), answer: "nōlit",
          whyNot: {
            "nōlet": "<i>Nōlet</i> is the future: “he will not want”.",
            "nōllet": "<i>Nōllet</i> is the imperfect subjunctive.",
            "mālit": "<i>Mālit</i> comes from <i>mālō</i>, “prefer”."
          },
          clues: [
            { say: "Which card is from the choosy verb?", eliminates: "mālit" },
            { say: "The infinitive <i>nōlle</i> is inside one card.", eliminates: "nōllet" }
          ],
          why: "In the subjunctive it is one word again: <b>nōl-</b>, the sign <b>-i-</b>, the ending <b>-t</b>." },
        { id: "c32-velim-4", type: "choice", shuffle: true,
          prompt: "Which form is built on the infinitive <i>mālle</i>?",
          options: forms(["māllēs", "mālīs", "mālēs", "māvīs"]), answer: "māllēs",
          whyNot: {
            "mālīs": "<i>Mālīs</i> is the present subjunctive: <b>-ī-</b> and one <b>-l-</b>.",
            "mālēs": "<i>Mālēs</i> is the future: “you (sg.) will prefer”.",
            "māvīs": "<i>Māvīs</i> is “you (sg.) prefer”, with <i>vīs</i> inside."
          },
          clues: [
            { say: "One card has <i>vīs</i> inside, not <i>mālle</i>.", eliminates: "māvīs" },
            { say: "The sign <b>-ī-</b> makes a present, not an imperfect.", eliminates: "mālīs" }
          ],
          why: "Infinitive and ending: <i>mālle</i> and <b>-s</b> make <i>māllēs</i>, the imperfect subjunctive." },
        { id: "c32-velim-5", type: "choice", shuffle: true,
          prompt: WHATIS("vellēmus"),
          options: tms(["is", "ps", "fi", "pls"]), answer: "is",
          whyNot: {
            "ps": "The present subjunctive is <i>velīmus</i>.",
            "fi": "The future is <i>volēmus</i>.",
            "pls": "The pluperfect subjunctive is <i>voluissēmus</i>."
          },
          clues: [
            { say: "It lacks the perfect stem <b>volu-</b>.", eliminates: "pls" },
            { say: "The future keeps the stem <b>vol-</b>.", eliminates: "fi" }
          ],
          why: "Cover the ending <b>-mus</b>, and you read <i>velle</i>. An infinitive with an ending is the imperfect subjunctive." },
        { id: "c32-velim-6", type: "choice", shuffle: true,
          prompt: TURN("velīs", "a present subjunctive", "imperfect subjunctive"),
          options: forms(["vellēs", "volēs", "volēbās", "voluissēs"]), answer: "vellēs",
          whyNot: {
            "volēs": "<i>Volēs</i> is the future: “you (sg.) will want”.",
            "volēbās": "<i>Volēbās</i> is the imperfect, but of the indicative.",
            "voluissēs": "<i>Voluissēs</i> is the pluperfect subjunctive."
          },
          clues: [
            { say: "The sign <b>-bā-</b> is only for the indicative.", eliminates: "volēbās" },
            { say: "<i>Voluisse</i> is an infinitive too, but of the perfect.", eliminates: "voluissēs" }
          ],
          why: "Take the infinitive <i>velle</i> and put the ending <b>-s</b> on it: <i>vellēs</i>." },
        { id: "c32-velim-7", type: "choice", shuffle: true,
          prompt: WHATIS("voluerim"),
          options: tms(["pfs", "pls", "pf", "ps"]), answer: "pfs",
          whyNot: {
            "pls": "The pluperfect subjunctive is <i>voluissem</i>.",
            "pf": "The perfect indicative is <i>voluī</i>.",
            "ps": "The present subjunctive is <i>velim</i>."
          },
          clues: [
            { say: "The perfect stem <b>volu-</b> is in it.", eliminates: "ps" },
            { say: "The sign <b>-isse-</b> is not.", eliminates: "pls" }
          ],
          why: "The perfect stem and <b>-erim</b> make the perfect subjunctive, in this verb and in every other." },
        { id: "c32-velim-8", type: "choice", shuffle: true,
          prompt: WHATIS("nōluisset"),
          options: tms(["pls", "pfs", "is", "ppi"]), answer: "pls",
          whyNot: {
            "pfs": "The perfect subjunctive is <i>nōluerit</i>.",
            "is": "The imperfect subjunctive is <i>nōllet</i>.",
            "ppi": "The pluperfect indicative is <i>nōluerat</i>."
          },
          clues: [
            { say: "The indicative would have <b>-erat</b>.", eliminates: "ppi" },
            { say: "Not <i>nōlle</i> but another infinitive is inside.", eliminates: "is" }
          ],
          why: "The perfect infinitive <i>nōluisse</i> and <b>-t</b>: the pluperfect subjunctive." },
        { id: "c32-velim-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher asks what you (pl.) <u>want</u>.”" + GAP_PROMPT,
          words: [n("Magister", "nom", "magister"), v("rogat", "rogō", "asks"), pr("quid", "acc", "quis", "what"), T(P(sv("velītis", "volō", "you (pl.) want"), "."))],
          translation: "The teacher asks what you (pl.) <b>want</b>.",
          options: forms(["velītis", "vultis", "vellētis", "volētis"]), answer: "velītis",
          whyNot: {
            "vultis": "<i>Vultis</i> is an indicative. An indirect question needs a subjunctive.",
            "vellētis": "<i>Vellētis</i> is the imperfect: it would follow a past verb.",
            "volētis": "<i>Volētis</i> is the future indicative."
          },
          clues: [
            { say: "<i>Rogat</i> is present, so the sequence is primary.", eliminates: "vellētis" },
            { say: "In a direct question this card would be right.", eliminates: "vultis" }
          ],
          why: "“What you (pl.) want” is an indirect question, and after the present <i>rogat</i> it takes the present subjunctive." },
        { id: "c32-velim-10", type: "choice", shuffle: true, gap: true,
          prompt: "“She asked why he <u>did not want</u> to help.”" + GAP_PROMPT,
          words: [v("Rogāvit", "rogō", "she asked"), CUR(), inf("iuvāre", "iuvō", "to help"), T(P(sv("nōllet", "nōlō", "he did not want"), "."))],
          translation: "She asked why he <b>did not want</b> to help.",
          options: forms(["nōllet", "nōlit", "nōn vult", "nōlet"]), answer: "nōllet",
          whyNot: {
            "nōlit": "<i>Nōlit</i> is the present: it would follow <i>rogat</i>.",
            "nōn vult": "<i>Nōn vult</i> is an indicative, and this is an indirect question.",
            "nōlet": "<i>Nōlet</i> is the future indicative."
          },
          clues: [
            { say: "<i>Rogāvit</i> is past: secondary sequence.", eliminates: "nōlit" },
            { say: "An indicative cannot stand after <i>cūr</i> here.", eliminates: "nōn vult" }
          ],
          why: "After a past verb an indirect question takes the imperfect subjunctive for the same time: <i>nōllet</i>." },
        { id: "c32-velim-11", type: "choice", shuffle: true, gap: true,
          prompt: "“Since we <u>prefer</u> peace, we rejoice.”" + GAP_PROMPT,
          words: [CUMS("Cum"), n("pācem", "acc", "pāx"), T(P(sv("mālīmus", "mālō", "we prefer"), ",")), P(v("gaudēmus", "gaudeō", "we rejoice"), ".")],
          translation: "Since we <b>prefer</b> peace, we rejoice.",
          options: forms(["mālīmus", "mālumus", "māllēmus", "nōlīmus"]), answer: "mālīmus",
          whyNot: {
            "mālumus": "<i>Mālumus</i> is an indicative. <i>Cum</i> “since” needs a subjunctive.",
            "māllēmus": "<i>Māllēmus</i> is the imperfect, and <i>gaudēmus</i> is present.",
            "nōlīmus": "<i>Nōlīmus</i> says that we do not want peace."
          },
          clues: [
            { say: "We are fond of peace.", eliminates: "nōlīmus" },
            { say: "We rejoice now, not long ago.", eliminates: "māllēmus" }
          ],
          why: "“Since” is <i>cum</i> with a subjunctive. The present <i>gaudēmus</i> asks for the present: <i>mālīmus</i>." },
        { id: "c32-velim-12", type: "sentence", shuffle: true,
          prompt: VERB_PROMPT,
          words: [v("Sciō", "sciō", "I know"), pr("quid", "acc", "quis", "what"), n("mīlitēs", "nom", "mīles"), T(P(sv("velint", "volō", "want"), "."))],
          translation: "I know what the soldiers <b>want</b>.",
          options: meanings([["now", "they want"], ["done", "they wanted"], ["not", "they do not want"], ["one", "he wants"]]), answer: "now",
          whyNot: {
            "done": "“They wanted” would be <i>voluerint</i> here.",
            "not": "“They do not want” would be <i>nōlint</i> here.",
            "one": "“He wants” would be <i>velit</i> here."
          },
          clues: [
            { say: "The subject <i>mīlitēs</i> is plural.", eliminates: "one" },
            { say: "The verb begins with <b>v-</b>.", eliminates: "not" }
          ],
          why: "The present subjunctive of an indirect question is a plain “want” in English: “what they want”." },
        { id: "c32-velim-13", type: "choice", shuffle: true,
          prompt: "Three of these are subjunctives. Which one is not?",
          options: forms(["mālet", "mālit", "māllet", "māluisset"]), answer: "mālet",
          whyNot: {
            "mālit": "<i>Mālit</i> is the present subjunctive: the sign <b>-i-</b>.",
            "māllet": "<i>Māllet</i> is the imperfect subjunctive: <i>mālle</i> and <b>-t</b>.",
            "māluisset": "<i>Māluisset</i> is the pluperfect subjunctive."
          },
          clues: [
            { say: "The sign <b>-isse-</b> is always a subjunctive’s.", eliminates: "māluisset" },
            { say: "So is an infinitive with an ending.", eliminates: "māllet" }
          ],
          why: "<i>Mālet</i> is a future: “he will prefer”. These verbs have <b>-e-</b> in the future and <b>-i-</b> in the subjunctive." },
        { id: "c32-velim-14", type: "choice", shuffle: true,
          prompt: "<i>Velim, velīs, velit, …</i>. Which form comes next?",
          options: forms(["velīmus", "vellēmus", "volumus", "velint"]), answer: "velīmus",
          whyNot: {
            "vellēmus": "<i>Vellēmus</i> belongs to the row <i>vellem, vellēs, vellet</i>.",
            "volumus": "<i>Volumus</i> belongs to the row <i>volō, vīs, vult</i>.",
            "velint": "<i>Velint</i> comes last: “they”."
          },
          clues: [
            { say: "It is not yet the turn of “they”.", eliminates: "velint" },
            { say: "The row has one <b>-l-</b>.", eliminates: "vellēmus" }
          ],
          why: "“We” is <b>-mus</b>, and the sign <b>-ī-</b> is long before it: <i>velīmus</i>, like <i>sīmus</i>." }
      ]
    },
    /* ============================ FILE 9 ============================ */
    {
      id: "c32-noli", n: 9, title: "Don’t! Nōlī and Velle", notebook: "c32-volo-infinitives",
      blurb: "Nōlī currere! And the infinitives and participles.",
      briefing: [
        { mood: "wave",
          say: "How do we say “Don’t run!”? Latin puts no <i>nōn</i> before an order. It says “be unwilling to run!”: <b>nōlī currere!</b>" },
        { mood: "point",
          say: "<b>Nōlī</b> speaks to one person, <b>nōlīte</b> to more than one. The deed stands in the infinitive: <i>puerī, nōlīte currere!</i>" },
        { mood: "think", show: "recap",
          say: "<i>Volō</i> and <i>mālō</i> give no orders. But all three have infinitives: <b>velle, nōlle, mālle</b>, and for the past <b>voluisse, nōluisse, māluisse</b>." },
        { mood: "search", point: "notebook",
          say: "Two have a participle: <b>volēns</b>, “willing”, and <b>nōlēns</b>, “unwilling”. Judges still say <i>nōlēns volēns</i>. See your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "nōlī and an infinitive: don’t! (to one)" },
          { k: "verb", text: "nōlīte and an infinitive: don’t! (to more)" },
          { k: "verb", text: "velle, nōlle, mālle: now" },
          { k: "verb", text: "voluisse, nōluisse, māluisse: earlier" },
          { k: "verb", text: "volēns, nōlēns: willing, unwilling" }
        ]
      },
      questions: [
        { id: "c32-noli-1", type: "choice", shuffle: true, gap: true,
          prompt: "“Boy, <u>don’t</u> run!”" + GAP_PROMPT,
          words: [P(n("Puer", "voc", "puer"), ","), T(NOLI("nōlī")), P(inf("currere", "currō", "to run"), "!")],
          translation: "Boy, <b>don’t</b> run!",
          options: forms(["nōlī", "nōlīte", "nōluī", "nōn"]), answer: "nōlī",
          whyNot: {
            "nōlīte": "<i>Nōlīte</i> is for more than one.",
            "nōluī": "<i>Nōluī</i> is “I did not want”: no order.",
            "nōn": "<i>Nōn</i> stands with a statement, not with an order."
          },
          clues: [
            { say: "One boy is told off, not the whole school.", eliminates: "nōlīte" },
            { say: "Nobody tells about a past day.", eliminates: "nōluī" }
          ],
          why: "“Don’t!” is <i>nōlī</i>, “be unwilling”, and the deed follows as an infinitive." },
        { id: "c32-noli-2", type: "choice", shuffle: true, gap: true,
          prompt: "“Girls, <u>don’t</u> fear the night!”" + GAP_PROMPT,
          words: [P(n("Puellae", "voc", "puella"), ","), T(NOLI("nōlīte")), n("noctem", "acc", "nox"), P(inf("timēre", "timeō", "to fear"), "!")],
          translation: "Girls, <b>don’t</b> fear the night!",
          options: forms(["nōlīte", "nōlī", "nōn vultis", "nōlunt"]), answer: "nōlīte",
          whyNot: {
            "nōlī": "<i>Nōlī</i> speaks to one person only.",
            "nōn vultis": "<i>Nōn vultis</i> is a statement: “you (pl.) do not want”.",
            "nōlunt": "<i>Nōlunt</i> is “they do not want”."
          },
          clues: [
            { say: "The girls are spoken to, not talked about.", eliminates: "nōlunt" },
            { say: "Count the girls.", eliminates: "nōlī" }
          ],
          why: "An order to more than one ends in <b>-te</b>: <i>currite</i>, and so <i>nōlīte</i>." },
        { id: "c32-noli-3", type: "choice", shuffle: true, gap: true,
          prompt: "“Friend, don’t <u>wait</u> for a long time!”" + GAP_PROMPT,
          words: [P(n("Amīce", "voc", "amīcus"), ","), NOLI("nōlī"), ADV("diū", "diū", "for a long time"), T(P(inf("exspectāre", "exspectō", "to wait"), "!"))],
          translation: "Friend, don’t <b>wait</b> for a long time!",
          options: forms(["exspectāre", "exspectā", "exspectās", "exspectēs"]), answer: "exspectāre",
          whyNot: {
            "exspectā": "<i>Exspectā</i> is an order: “wait!”",
            "exspectās": "<i>Exspectās</i> is a statement: “you (sg.) are waiting”.",
            "exspectēs": "<i>Exspectēs</i> is a subjunctive, and <i>nōlī</i> takes none."
          },
          clues: [
            { say: "<i>Nōlī</i> is the order. A second one is too many.", eliminates: "exspectā" },
            { say: "“Be unwilling to …”: no person can stand there.", eliminates: "exspectās" }
          ],
          why: "After <i>nōlī</i> stands what someone should be unwilling to do: an infinitive." },
        { id: "c32-noli-4", type: "choice", shuffle: true,
          prompt: SAYS("Nōlīte labōrāre!"),
          options: meanings([["more", "Don’t work, boys!"], ["one", "Don’t work, boy!"], ["fact", "They do not want to work."], ["yes", "Work, boys!"]]), answer: "more",
          whyNot: {
            "one": "To one boy it would be <i>nōlī labōrāre!</i>",
            "fact": "“They do not want to work” is <i>labōrāre nōlunt</i>.",
            "yes": "“Work, boys!” is <i>labōrāte!</i>"
          },
          clues: [
            { say: "The mark at the end is not a period.", eliminates: "fact" },
            { say: "The ending <b>-te</b> has a crowd in front of it.", eliminates: "one" }
          ],
          why: "<i>Nōlīte</i> is “don’t” to more than one, and <i>labōrāre</i> is the deed. What a kind teacher!" },
        { id: "c32-noli-5", type: "choice", shuffle: true,
          prompt: MOODOF("nōlīte"),
          options: moods(), answer: "imp",
          whyNot: {
            "ind": "The indicative is <i>nōn vultis</i>, a fact.",
            "subj": "The subjunctive is <i>nōlītis</i>, with the ending <b>-tis</b>.",
            "inf": "The infinitive is <i>nōlle</i>."
          },
          clues: [
            { say: "It has a plural ending, so it has a person.", eliminates: "inf" },
            { say: "The ending is <b>-te</b>, not <b>-tis</b>.", eliminates: "subj" }
          ],
          why: "<b>-te</b> gives an order to more than one. Of the three verbs only <i>nōlō</i> can do that." },
        { id: "c32-noli-6", type: "choice", shuffle: true,
          prompt: "“To prefer”: which infinitive says it?",
          options: forms(["mālle", "velle", "nōlle", "māluisse"]), answer: "mālle",
          whyNot: {
            "velle": "<i>Velle</i> is “to want”.",
            "nōlle": "<i>Nōlle</i> is “not to want”.",
            "māluisse": "<i>Māluisse</i> is “to have preferred”."
          },
          clues: [
            { say: "One card has a perfect stem.", eliminates: "māluisse" },
            { say: "One card says no.", eliminates: "nōlle" }
          ],
          why: "<i>Mālō, mālle, māluī</i>: the infinitive has <b>-lle</b>, like <i>velle</i>." },
        { id: "c32-noli-7", type: "choice", shuffle: true,
          prompt: SAYS("nōluisse"),
          options: meanings([["past", "not to have wanted"], ["now", "not to want"], ["rather", "to have preferred"], ["yes", "to have wanted"]]), answer: "past",
          whyNot: {
            "now": "“Not to want” is <i>nōlle</i>.",
            "rather": "“To have preferred” is <i>māluisse</i>.",
            "yes": "“To have wanted” is <i>voluisse</i>."
          },
          clues: [
            { say: "The first letter is no <b>v-</b>.", eliminates: "yes" },
            { say: "The ending <b>-isse</b> goes with “have”.", eliminates: "now" }
          ],
          why: "The perfect stem <b>nōlu-</b> and <b>-isse</b>: the perfect infinitive, “not to have wanted”." },
        { id: "c32-noli-8", type: "sentence", shuffle: true,
          prompt: VERB_PROMPT,
          words: [n("Dux", "nom", "dux"), v("dīcit", "dīcō", "says"), pr("sē", "asubj", "suī", "he, himself"), n("pācem", "acc", "pāx"), T(P(inf("voluisse", "volō", "want"), "."))],
          translation: "The leader says that he <b>wanted</b> peace.",
          options: meanings([["past", "wanted"], ["now", "wants"], ["not", "did not want"], ["rather", "preferred"]]), answer: "past",
          whyNot: {
            "now": "“Wants” would be <i>velle</i>.",
            "not": "“Did not want” would be <i>nōluisse</i>.",
            "rather": "“Preferred” would be <i>māluisse</i>."
          },
          clues: [
            { say: "The infinitive does not begin with <b>m-</b>.", eliminates: "rather" },
            { say: "It does not say no.", eliminates: "not" }
          ],
          why: "In an indirect statement <b>-isse</b> is a time before <i>dīcit</i>: first he wanted it, now he says so." },
        { id: "c32-noli-9", type: "choice", shuffle: true, gap: true,
          prompt: "“I know that you (sg.) <u>preferred</u> this.”" + GAP_PROMPT,
          words: [v("Sciō", "sciō", "I know"), pr("tē", "asubj", "tū", "you (sg.)"), pr("hoc", "acc", "hic", "this"), T(P(inf("māluisse", "mālō", "to have preferred"), "."))],
          translation: "I know that you (sg.) <b>preferred</b> this.",
          options: forms(["māluisse", "mālle", "māluistī", "nōluisse"]), answer: "māluisse",
          whyNot: {
            "mālle": "<i>Mālle</i> would be “that you (sg.) prefer”, now.",
            "māluistī": "<i>Māluistī</i> has a person. After <i>sciō tē</i> stands an infinitive.",
            "nōluisse": "<i>Nōluisse</i> says that you (sg.) did not want it."
          },
          clues: [
            { say: "<i>Tē</i> is accusative: no personal ending can follow it.", eliminates: "māluistī" },
            { say: "This was the favorite.", eliminates: "nōluisse" }
          ],
          why: "The choosing came before the knowing, so the infinitive is perfect: <i>māluisse</i>." },
        { id: "c32-noli-10", type: "choice", shuffle: true,
          prompt: MEANS("volēns"),
          options: meanings([["yes", "wanting, willing"], ["not", "not wanting, unwilling"], ["deed", "to want"], ["later", "about to want"]]), answer: "yes",
          whyNot: {
            "not": "“Unwilling” is <i>nōlēns</i>.",
            "deed": "“To want” is <i>velle</i>.",
            "later": "“About to” would need a participle in <b>-ūrus</b>."
          },
          clues: [
            { say: "The ending <b>-ns</b> is a participle’s, not an infinitive’s.", eliminates: "deed" },
            { say: "The first letter is no <b>n-</b>.", eliminates: "not" }
          ],
          why: "<b>-ēns</b> makes the present participle, as in <i>agēns</i>: “wanting”, and so “willing”." },
        { id: "c32-noli-11", type: "sentence", shuffle: true,
          prompt: "What does the highlighted word tell about the boy?",
          words: [n("Puer", "nom", "puer"), T(A(pr("nōlēns", "nom", "nōlō", "not wanting, unwilling"), "Puer")), AD("ad"), AFTER(n("lūdum", "acc", "lūdus", { g: "school" }), "ad"), P(v("venit", "veniō", "comes"), ".")],
          translation: "The boy comes to school <b>unwillingly</b>.",
          options: meanings([["not", "He does not want to come."], ["yes", "He wants to come."], ["rather", "He prefers to come."], ["done", "He did not come."]]), answer: "not",
          whyNot: {
            "yes": "A boy who wants to come is <i>volēns</i>.",
            "rather": "There is no <b>mā-</b>, no “rather”, in the sentence.",
            "done": "He comes: <i>venit</i>. But he makes a long face."
          },
          clues: [
            { say: "The verb of the sentence is <i>venit</i>.", eliminates: "done" },
            { say: "The word begins with <b>nō-</b>.", eliminates: "yes" }
          ],
          why: "<i>Nōlēns</i> is “not wanting”, a participle that describes the boy. English likes “unwillingly”." },
        { id: "c32-noli-12", type: "choice", shuffle: true, gap: true,
          prompt: "“I say that I <u>do not want</u> war.”" + GAP_PROMPT,
          words: [v("Dīcō", "dīcō", "I say"), pr("mē", "asubj", "ego", "I, me"), n("bellum", "acc", "bellum"), T(P(inf("nōlle", "nōlō", "not to want"), "."))],
          translation: "I say that I <b>do not want</b> war.",
          options: forms(["nōlle", "nōlō", "velle", "nōluisse"]), answer: "nōlle",
          whyNot: {
            "nōlō": "<i>Nōlō</i> has a person. After <i>dīcō mē</i> stands an infinitive.",
            "velle": "<i>Velle</i> is “to want”: the “not” is missing.",
            "nōluisse": "<i>Nōluisse</i> would be “that I did not want”, earlier."
          },
          clues: [
            { say: "I say it about today.", eliminates: "nōluisse" },
            { say: "<i>Mē</i> is accusative: no personal ending can follow it.", eliminates: "nōlō" }
          ],
          why: "“That I do not want” is an accusative with the infinitive of the same time: <i>mē nōlle</i>." },
        { id: "c32-noli-13", type: "choice", shuffle: true,
          prompt: "How does Latin tell one person “don’t …!”?",
          options: [
            { k: "right", label: "nōlī and an infinitive" }, { k: "plain", label: "nōn and an order" },
            { k: "aim", label: "nē and an infinitive" }, { k: "mine", label: "nōlō and an order" }
          ], answer: "right",
          whyNot: {
            "plain": "English does it so. In Latin <i>nōn</i> goes with facts.",
            "aim": "<i>Nē</i> stands with a subjunctive, never with an infinitive.",
            "mine": "<i>Nōlō</i> is “I do not want”: it tells about me."
          },
          clues: [
            { say: "<i>Nē</i> would need a subjunctive.", eliminates: "aim" },
            { say: "The order is not about the speaker.", eliminates: "mine" }
          ],
          why: "“Be unwilling to …!” is the polite Latin way: <i>nōlī timēre</i>, “don’t be afraid”." },
        { id: "c32-noli-14", type: "choice", shuffle: true,
          prompt: LATIN("Father, don’t desert us!"),
          options: forms(["Pater, nōlī nōs relinquere!", "Pater, relinque nōs!", "Pater nōs relinquere nōn vult", "Nōlī patrem relinquere!"]), answer: "Pater, nōlī nōs relinquere!",
          whyNot: {
            "Pater, relinque nōs!": "This says “Father, desert us!”",
            "Pater nōs relinquere nōn vult": "This says “Father does not want to desert us”.",
            "Nōlī patrem relinquere!": "This says “Don’t desert your father!”"
          },
          clues: [
            { say: "Father is spoken to. He is not the one left alone.", eliminates: "Nōlī patrem relinquere!" },
            { say: "Somewhere there must be a “don’t”.", eliminates: "Pater, relinque nōs!" }
          ],
          why: "One father: <i>nōlī</i>. “Us” is <i>nōs</i>, and the deed is the infinitive <i>relinquere</i>." }
      ]
    },
    /* ============================ FILE 10 ============================ */
    {
      id: "c32-wish", n: 10, title: "What Do They Want?", notebook: "c32-volo-present",
      blurb: "Volō with a thing, with a deed, with another person.",
      briefing: [
        { mood: "wave",
          say: "Now for the motive. What can someone want? A thing: <i>equum volō</i>. Or to do something: <i>currere volō</i>, with an infinitive." },
        { mood: "point",
          say: "Or that someone else does it! Then the other person is accusative: <b>tē currere volō</b>, “I want you (sg.) to run”. English does the same." },
        { mood: "think", show: "recap",
          say: "<i>Mālō</i> weighs two things, with <b>quam</b> between them: <i>pācem mālō quam bellum</i>, “I prefer peace to war”. Both are in the same case." },
        { mood: "search",
          say: "And with <i>esse</i>: <i>dīves esse vult</i>, “he wants to be rich”. <i>Dīves</i> is nominative there, like the one who wants it." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "equum volō: I want a horse" },
          { k: "verb", text: "currere volō: I want to run" },
          { k: "verb", text: "tē currere volō: I want you (sg.) to run" },
          { k: "verb", text: "pācem mālō quam bellum: rather than war" },
          { k: "verb", text: "dīves esse vult: to be rich, nominative" }
        ]
      },
      questions: [
        { id: "c32-wish-1", type: "sentence", shuffle: true,
          prompt: "What does the highlighted word tell?",
          words: [n("Nauta", "nom", "nauta"), n("nāvem", "acc", "nāvis"), T(inf("vidēre", "videō", "to see")), P(v("vult", "volō", "wants"), ".")],
          translation: "The sailor wants <b>to see</b> the ship.",
          options: meanings([["aim", "what the sailor wants to do"], ["fact", "what the sailor is doing"], ["done", "what the sailor did"], ["owner", "whose ship it is"]]), answer: "aim",
          whyNot: {
            "fact": "The sailor does not see it yet. That would be <i>videt</i>.",
            "done": "“He saw” is <i>vīdit</i>.",
            "owner": "An owner would be a genitive."
          },
          clues: [
            { say: "No genitive is in this sentence.", eliminates: "owner" },
            { say: "It has no personal ending, so it tells no fact.", eliminates: "fact" }
          ],
          why: "<i>Volō</i> takes an infinitive for the deed: “to see” is what is wanted." },
        { id: "c32-wish-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The thief wants to be <u>rich</u>.”" + GAP_PROMPT,
          words: [n("Fūr", "nom", "fūr"), T(A(n("dīves", "nom", "dīves"), "Fūr")), inf("esse", "sum", "to be"), P(v("vult", "volō", "wants"), ".")],
          translation: "The thief wants to be <b>rich</b>.",
          options: forms(["dīves", "dīvitem", "dīvitēs", "dīvitis"]), answer: "dīves",
          whyNot: {
            "dīvitem": "<i>Dīvitem</i> is accusative: it would describe someone else.",
            "dīvitēs": "<i>Dīvitēs</i> is plural.",
            "dīvitis": "<i>Dīvitis</i> is a genitive: “of the rich man”."
          },
          clues: [
            { say: "There is one thief.", eliminates: "dīvitēs" },
            { say: "“Of” is not in the English.", eliminates: "dīvitis" }
          ],
          why: "The one who should be rich is the thief, the subject. So <i>dīves</i> is nominative, like <i>fūr</i>." },
        { id: "c32-wish-3", type: "sentence", shuffle: true,
          prompt: "Who should do the reading here?",
          words: [n("Pater", "nom", "pater"), T(pr("nōs", "asubj", "ego", "we, us")), inf("legere", "legō", "to read"), P(v("vult", "volō", "wants"), ".")],
          translation: "The father wants <b>us</b> to read.",
          options: meanings([["us", "we"], ["him", "the father"], ["you", "you (pl.)"], ["them", "the teachers"]]), answer: "us",
          whyNot: {
            "him": "For “the father wants to read” no accusative is needed.",
            "you": "“You (pl.)” would be <i>vōs</i>.",
            "them": "No teachers are in the sentence."
          },
          clues: [
            { say: "The one who wants it is not always the one who does it.", eliminates: "him" },
            { say: "<i>Vōs</i> begins with <b>v-</b>.", eliminates: "you" }
          ],
          why: "<i>Nōs</i> is accusative and stands with the infinitive: “us to read”. We are the ones who should read." },
        { id: "c32-wish-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The mother wants <u>the boys</u> to sleep.”" + GAP_PROMPT,
          words: [n("Māter", "nom", "māter"), T(n("puerōs", "asubj", "puer")), inf("dormīre", "dormiō", "to sleep"), P(v("vult", "volō", "wants"), ".")],
          translation: "The mother wants <b>the boys</b> to sleep.",
          options: forms(["puerōs", "puerī", "puerīs", "puerōrum"]), answer: "puerōs",
          whyNot: {
            "puerī": "<i>Puerī</i> is nominative. The subject is the mother.",
            "puerīs": "<i>Puerīs</i> is “to the boys”: <i>volō</i> takes no dative.",
            "puerōrum": "<i>Puerōrum</i> is “of the boys”."
          },
          clues: [
            { say: "<i>Vult</i> is singular: the boys are not its subject.", eliminates: "puerī" },
            { say: "Nothing belongs to the boys here.", eliminates: "puerōrum" }
          ],
          why: "When someone else should do it, that person is accusative, with the infinitive beside it." },
        { id: "c32-wish-5", type: "choice", shuffle: true,
          prompt: LATIN("I want you (sg.) to stay."),
          options: forms(["Tē manēre volō", "Manēre volō", "Tēcum manēre volō", "Manēre vīs"]), answer: "Tē manēre volō",
          whyNot: {
            "Manēre volō": "This says “I want to stay”.",
            "Tēcum manēre volō": "This says “I want to stay with you (sg.)”.",
            "Manēre vīs": "This says “You (sg.) want to stay”."
          },
          clues: [
            { say: "The one who stays is not the speaker.", eliminates: "Manēre volō" },
            { say: "“With” is not in the English.", eliminates: "Tēcum manēre volō" }
          ],
          why: "<i>Volō</i> is “I want”. The one who should stay is accusative: <i>tē manēre</i>." },
        { id: "c32-wish-6", type: "choice", shuffle: true,
          prompt: "“He wants me to come.” Which case is “me” in Latin?",
          options: [
            { k: "acc", label: "Accusative" }, { k: "nom", label: "Nominative" },
            { k: "dat", label: "Dative" }, { k: "gen", label: "Genitive" }
          ], answer: "acc",
          whyNot: {
            "nom": "The nominative is the one who wants it.",
            "dat": "Nothing is given “to me” here.",
            "gen": "“Me” is not an owner."
          },
          clues: [
            { say: "The nominative is already taken.", eliminates: "nom" },
            { say: "“Of me” makes no sense.", eliminates: "gen" }
          ],
          why: "<i>Mē venīre vult</i>: the subject of an infinitive is accusative, as in an indirect statement." },
        { id: "c32-wish-7", type: "choice", shuffle: true, gap: true,
          prompt: "“We <u>do not want</u> you (pl.) to depart.”" + GAP_PROMPT,
          words: [pr("Vōs", "asubj", "tū", "you (pl.)"), inf("discēdere", "discēdō", "to depart"), T(P(v("nōlumus", "nōlō", "we do not want"), "."))],
          translation: "We <b>do not want</b> you (pl.) to depart.",
          options: forms(["nōlumus", "nōn vultis", "mālumus", "nōlunt"]), answer: "nōlumus",
          whyNot: {
            "nōn vultis": "<i>Nōn vultis</i> is “you (pl.) do not want”.",
            "mālumus": "<i>Mālumus</i> is “we prefer”.",
            "nōlunt": "<i>Nōlunt</i> is “they do not want”."
          },
          clues: [
            { say: "“We” is <b>-mus</b>.", eliminates: "nōlunt" },
            { say: "<i>Vōs</i> can be a subject, but here others have the wish.", eliminates: "nōn vultis" }
          ],
          why: "<i>Vōs discēdere</i> is what is not wanted. “We do not want” is <i>nōlumus</i>." },
        { id: "c32-wish-8", type: "sentence", shuffle: true,
          prompt: QUAM_PROMPT,
          words: [n("Pācem", "acc", "pāx"), v("mālumus", "mālō", "we prefer"), T(QUAMQ()), P(AQ(n("bellum", "acc", "bellum")), ".")],
          translation: "We prefer peace <b>to</b> war.",
          options: quams(), answer: "than",
          whyNot: {
            "how": "“How” would ask something. This is a plain statement.",
            "poss": "“As … as possible” needs a superlative after it.",
            "rel": "“Whom” would open a clause with a verb of its own."
          },
          clues: [
            { say: "No superlative is near.", eliminates: "poss" },
            { say: "After <i>quam</i> there is no second verb.", eliminates: "rel" }
          ],
          why: "There is a <i>magis</i> inside <i>mālumus</i>, and it wants its <i>quam</i>: “more … than”. English says “prefer … to”." },
        { id: "c32-wish-9", type: "choice", shuffle: true, gap: true,
          prompt: "“I prefer friends to <u>riches</u>.”" + GAP_PROMPT,
          words: [n("Amīcōs", "acc", "amīcus"), v("mālō", "mālō", "I prefer"), QUAMTHAN(), T(P(AQ(n("dīvitiās", "acc", "dīvitiae")), "."))],
          translation: "I prefer friends to <b>riches</b>.",
          options: forms(["dīvitiās", "dīvitiae", "dīvitiīs", "dīvitiārum"]), answer: "dīvitiās",
          whyNot: {
            "dīvitiae": "<i>Dīvitiae</i> is nominative, and <i>amīcōs</i> is not.",
            "dīvitiīs": "<i>Dīvitiīs</i> is “to riches”: English thinks so, not Latin.",
            "dīvitiārum": "<i>Dīvitiārum</i> is “of riches”."
          },
          clues: [
            { say: "The English “to” sets a trap here.", eliminates: "dīvitiīs" },
            { say: "The riches are not the subject.", eliminates: "dīvitiae" }
          ],
          why: "<i>Quam</i> puts the same case on both sides of the scales: <i>amīcōs</i> and <i>dīvitiās</i>." },
        { id: "c32-wish-10", type: "choice", shuffle: true, gap: true,
          prompt: "“My sister prefers to read rather than <u>to run</u>.”" + GAP_PROMPT,
          words: [n("Soror", "nom", "soror"), inf("legere", "legō", "to read"), v("māvult", "mālō", "prefers"), QUAMTHAN(), T(P(inf("currere", "currō", "to run"), "."))],
          translation: "My sister prefers to read rather than <b>to run</b>.",
          options: forms(["currere", "currit", "curre", "currat"]), answer: "currere",
          whyNot: {
            "currit": "<i>Currit</i> is “she runs”: a fact, not a choice.",
            "curre": "<i>Curre</i> is an order: “run!”",
            "currat": "<i>Currat</i> is a subjunctive, and <i>legere</i> is not."
          },
          clues: [
            { say: "Nobody gets an order.", eliminates: "curre" },
            { say: "In fact she is not running at all.", eliminates: "currit" }
          ],
          why: "What stands on both sides of <i>quam</i> has the same form: <i>legere</i> here, <i>currere</i> there." },
        { id: "c32-wish-11", type: "choice", shuffle: true,
          prompt: SAYS("Rēx omnēs fēlīcēs esse vult."),
          options: [
            { k: "right", label: "The king wants all to be happy." },
            { k: "swap", label: "All want the king to be happy." },
            { k: "self", label: "The king wants to be happy." },
            { k: "have", label: "The happy king wants all things." }
          ], answer: "right",
          whyNot: {
            "swap": "The one who wants is <i>rēx</i>, and <i>vult</i> is singular.",
            "self": "Then <i>fēlīx</i> would be nominative singular, without <i>omnēs</i>.",
            "have": "<i>Fēlīcēs</i> is plural: it does not describe the king."
          },
          clues: [
            { say: "One person has this wish.", eliminates: "swap" },
            { say: "The word <i>omnēs</i> must be in the English.", eliminates: "self" }
          ],
          why: "<i>Omnēs fēlīcēs esse</i>, an accusative with an infinitive, is what the king wants: “all to be happy”." },
        { id: "c32-wish-12", type: "choice", shuffle: true, gap: true,
          prompt: "“Everyone wants <u>to be loved</u>.”" + GAP_PROMPT,
          words: [n("Omnēs", "nom", "omnis"), T(inf("amārī", "amō", "to be loved")), P(v("volunt", "volō", "want"), ".")],
          translation: "Everyone wants <b>to be loved</b>.",
          options: forms(["amārī", "amāre", "amantur", "amārent"]), answer: "amārī",
          whyNot: {
            "amāre": "<i>Amāre</i> is “to love”: active.",
            "amantur": "<i>Amantur</i> is “they are loved”: a fact, with a person.",
            "amārent": "<i>Amārent</i> is a subjunctive."
          },
          clues: [
            { say: "<i>Volunt</i> asks for an infinitive.", eliminates: "amantur" },
            { say: "“Be loved” is passive.", eliminates: "amāre" }
          ],
          why: "The passive infinitive of the first conjugation ends in <b>-ārī</b>: <i>amārī</i>, “to be loved”." },
        { id: "c32-wish-13", type: "choice", shuffle: true,
          prompt: LATIN("No one wants to be poor."),
          options: forms(["Nēmō pauper esse vult", "Nēmō pauper esse voluit", "Nēmō pauper est", "Pauper nēminem vult"]), answer: "Nēmō pauper esse vult",
          whyNot: {
            "Nēmō pauper esse voluit": "This says “No one wanted to be poor”.",
            "Nēmō pauper est": "This says “No one is poor”.",
            "Pauper nēminem vult": "This says “The poor man wants no one”."
          },
          clues: [
            { say: "The wish must be in the sentence.", eliminates: "Nēmō pauper est" },
            { say: "“Wants” is present.", eliminates: "Nēmō pauper esse voluit" }
          ],
          why: "<i>Pauper</i> goes with the subject <i>nēmō</i>, so both are nominative. The wish is <i>vult</i>." },
        { id: "c32-wish-14", type: "choice", shuffle: true,
          prompt: SAYS("Dare mālō quam habēre."),
          options: meanings([["right", "I prefer giving to having."], ["swap", "I prefer having to giving."], ["both", "I want to give and to have."], ["not", "I do not want to give."]]), answer: "right",
          whyNot: {
            "swap": "What is preferred stands before <i>quam</i>: <i>dare</i>.",
            "both": "“And” would be <i>et</i>. <i>Quam</i> weighs one against the other.",
            "not": "“I do not want” is <i>nōlō</i>."
          },
          clues: [
            { say: "The verb is the choosy one.", eliminates: "not" },
            { say: "What does <i>quam</i> do? It compares.", eliminates: "both" }
          ],
          why: "“I want to give more than to have”: whoever says this has a big heart." }
      ]
    },
    /* ============================ FILE 11 ============================ */
    {
      id: "c32-dummodo", n: 11, title: "Provided That", notebook: "c32-dummodo",
      blurb: "Dummodo and a subjunctive: on one condition.",
      briefing: [
        { mood: "wave",
          say: "Let us make a deal. “I will talk, provided that you listen.” The word for it is <b>dummodo</b>: “provided that, so long as”." },
        { mood: "point",
          say: "What comes after it is no fact yet, only a condition. So its verb is a subjunctive: <i>dīcam, dummodo audiās</i>." },
        { mood: "think", show: "recap",
          say: "“Not” is <b>nē</b> here: <i>dummodo nē currās</i>, “so long as you (sg.) do not run”. Scholars call such a clause a proviso." },
        { mood: "search",
          say: "The tense follows the old rule: after a present or a future verb the present subjunctive, after a past one the imperfect." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "dummodo: provided that, so long as" },
          { k: "verb", text: "Its verb is a subjunctive" },
          { k: "verb", text: "dummodo nē: so long as … not" },
          { k: "verb", text: "main verb now or later: present subjunctive" },
          { k: "verb", text: "main verb past: imperfect subjunctive" }
        ]
      },
      questions: [
        { id: "c32-dummodo-1", type: "choice", shuffle: true,
          prompt: MEANS("dummodo"),
          options: meanings([["deal", "provided that, so long as"], ["spite", "although"], ["aim", "so that, in order to"], ["cause", "because, since"]]), answer: "deal",
          whyNot: {
            "spite": "“Although” is <i>cum</i>, with a <i>tamen</i> near it.",
            "aim": "“So that” is <i>ut</i>: an aim, not a condition.",
            "cause": "“Because” is <i>quod</i>, and “since” is <i>cum</i>."
          },
          clues: [
            { say: "It gives no reason.", eliminates: "cause" },
            { say: "No <i>tamen</i> goes with it.", eliminates: "spite" }
          ],
          why: "<i>Dummodo</i> names the one condition: this must be so, and then all is well." },
        { id: "c32-dummodo-2", type: "sentence", shuffle: true,
          prompt: MOOD_PROMPT,
          words: [P(v("Veniam", "veniō", "I will come"), ","), DUMMODO(), pr("mē", "acc", "ego", "me"), T(P(sv("vocēs", "vocō", "call"), "."))],
          translation: "I will come, so long as you (sg.) <b>call</b> me.",
          options: moods(), answer: "subj",
          whyNot: {
            "ind": "The indicative is <i>vocās</i>. After <i>dummodo</i> it does not stand.",
            "imp": "The imperative is <i>vocā!</i>",
            "inf": "The infinitive is <i>vocāre</i>. This form has <b>-s</b>, a person."
          },
          clues: [
            { say: "The ending <b>-s</b> is a person: “you (sg.)”.", eliminates: "inf" },
            { say: "No order is given.", eliminates: "imp" }
          ],
          why: "<i>Vocō</i> has <b>-a-</b> in its facts and <b>-e-</b> in the subjunctive: <i>vocās</i>, but <i>vocēs</i>." },
        { id: "c32-dummodo-3", type: "choice", shuffle: true, gap: true,
          prompt: "“We will be well, so long as we <u>have</u> water.”" + GAP_PROMPT,
          words: [P(v("Valēbimus", "valeō", "we will be well"), ","), DUMMODO(), n("aquam", "acc", "aqua"), T(P(sv("habeāmus", "habeō", "we have"), "."))],
          translation: "We will be well, so long as we <b>have</b> water.",
          options: forms(["habeāmus", "habēmus", "habēbimus", "habērēmus"]), answer: "habeāmus",
          whyNot: {
            "habēmus": "<i>Habēmus</i> is an indicative: a fact, not a condition.",
            "habēbimus": "<i>Habēbimus</i> is a future indicative.",
            "habērēmus": "<i>Habērēmus</i> would follow a past verb."
          },
          clues: [
            { say: "“We will be” is no past.", eliminates: "habērēmus" },
            { say: "The sign <b>-bi-</b> makes a fact of the future.", eliminates: "habēbimus" }
          ],
          why: "<i>Dummodo</i> takes a subjunctive. After the future <i>valēbimus</i> it is the present: <i>habeāmus</i>." },
        { id: "c32-dummodo-4", type: "choice", shuffle: true, gap: true,
          prompt: "“Stay, boy, so long as you (sg.) do <u>not</u> sleep!”" + WORD_PROMPT,
          words: [P(iv("Manē", "(re)maneō", "stay!"), ","), P(n("puer", "voc", "puer"), ","), DUMMODO(), T(NED()), P(sv("dormiās", "dormiō", "you (sg.) sleep"), "!")],
          translation: "Stay, boy, so long as you (sg.) do <b>not</b> sleep!",
          options: forms(["nē", "nōn", "nec", "nēmō"]), answer: "nē",
          whyNot: {
            "nōn": "<i>Nōn</i> goes with facts. This is a wish.",
            "nec": "<i>Nec</i> is “and not”: it joins two things.",
            "nēmō": "<i>Nēmō</i> is “no one”."
          },
          clues: [
            { say: "“No one” is not in the English.", eliminates: "nēmō" },
            { say: "Nothing is joined here.", eliminates: "nec" }
          ],
          why: "A condition is something wanted, and what is not wanted has <i>nē</i>, as in <i>nē veniat</i>, “let him not come”." },
        { id: "c32-dummodo-5", type: "choice", shuffle: true, gap: true,
          prompt: "“He used to stay, so long as he did not <u>fight</u>.”" + GAP_PROMPT,
          words: [P(v("Manēbat", "(re)maneō", "he used to stay"), ","), DUMMODO(), NED(), T(P(sv("pugnāret", "pugnō", "he fought"), "."))],
          translation: "He used to stay, so long as he did not <b>fight</b>.",
          options: forms(["pugnāret", "pugnet", "pugnābat", "pugnāvit"]), answer: "pugnāret",
          whyNot: {
            "pugnet": "<i>Pugnet</i> would follow a present or a future verb.",
            "pugnābat": "<i>Pugnābat</i> is an indicative.",
            "pugnāvit": "<i>Pugnāvit</i> is an indicative: “he fought”, a fact."
          },
          clues: [
            { say: "<i>Manēbat</i> is past.", eliminates: "pugnet" },
            { say: "The sign <b>-bā-</b> is the indicative’s.", eliminates: "pugnābat" }
          ],
          why: "After the past <i>manēbat</i> comes the imperfect subjunctive: the infinitive <i>pugnāre</i> and <b>-t</b>." },
        { id: "c32-dummodo-6", type: "choice", shuffle: true,
          prompt: SAYS("dummodo nē cadat"),
          options: meanings([["deal", "so long as he does not fall"], ["aim", "so that he may not fall"], ["spite", "although he does not fall"], ["cause", "because he does not fall"]]), answer: "deal",
          whyNot: {
            "aim": "An aim would have <i>nē</i> alone, without <i>dummodo</i>.",
            "spite": "“Although” is <i>cum</i>.",
            "cause": "“Because” is <i>quod</i>."
          },
          clues: [
            { say: "This is not the reason for anything.", eliminates: "cause" },
            { say: "Nothing happens “in spite of it”.", eliminates: "spite" }
          ],
          why: "<i>Dummodo nē</i> is “so long as … not”. If he stays on his feet, all is well." },
        { id: "c32-dummodo-7", type: "choice", shuffle: true, gap: true,
          prompt: "“I will wait, <u>so long as</u> you (pl.) come.”" + WORD_PROMPT,
          words: [P(v("Exspectābō", "exspectō", "I will wait"), ","), T(DUMMODO()), P(sv("veniātis", "veniō", "you (pl.) come"), ".")],
          translation: "I will wait, <b>so long as</b> you (pl.) come.",
          options: forms(["dummodo", "ut", "nē", "quod"]), answer: "dummodo",
          whyNot: {
            "ut": "<i>Ut</i> is “so that”: I would wait to make you (pl.) come.",
            "nē": "<i>Nē</i> is “so that … not”.",
            "quod": "<i>Quod</i> is “because”, and it needs an indicative here."
          },
          clues: [
            { say: "There is no “not” in the English.", eliminates: "nē" },
            { say: "<i>Veniātis</i> is a subjunctive. A reason would be a fact.", eliminates: "quod" }
          ],
          why: "Your coming is the condition for my waiting, not its aim: <i>dummodo</i>." },
        { id: "c32-dummodo-8", type: "sentence", shuffle: true,
          prompt: USE_PROMPT,
          words: [P(v("Tacēbō", "taceō", "I will be silent"), ","), DUMMODO(), pr("tū", "nom", "tū", "you (sg.)"), T(P(sv("dīcās", "dīcō", "you (sg.) speak"), "."))],
          translation: "I will be silent, so long as you (sg.) <b>speak</b>.",
          options: uses32(), answer: "prov",
          whyNot: {
            "purp": "A purpose would have <i>ut</i>.",
            "res": "A result needs a “so” first: <i>tam, ita, tantus</i>.",
            "iq": "Nothing is asked, and no question word is here."
          },
          clues: [
            { say: "Do you see a question word?", eliminates: "iq" },
            { say: "Do you see a “so”?", eliminates: "res" }
          ],
          why: "<i>Dummodo</i> opens a proviso: my silence has one condition." },
        { id: "c32-dummodo-9", type: "sentence", shuffle: true,
          prompt: USE_PROMPT,
          words: [x("Hīc", "hīc", "here"), v("manēmus", "(re)maneō", "we stay"), UT("ut"), n("vēritātem", "acc", "vēritās"), T(P(sv("audiāmus", "audiō", "we may hear"), "."))],
          translation: "We stay here <b>to hear</b> the truth.",
          options: uses32(), answer: "purp",
          whyNot: {
            "prov": "A proviso has <i>dummodo</i>. Here is <i>ut</i>.",
            "res": "A result needs a “so” first: <i>tam, ita, tantus</i>.",
            "iq": "Nothing is asked: we want to hear."
          },
          clues: [
            { say: "The word before the clause is <i>ut</i>.", eliminates: "prov" },
            { say: "No <i>tam</i>, no <i>ita</i>.", eliminates: "res" }
          ],
          why: "<i>Ut</i> tells why we stay here, our aim: “to hear the truth”." },
        { id: "c32-dummodo-10", type: "choice", shuffle: true,
          prompt: "“So long as he works”: which form of <i>labōrō</i> follows <i>manēbō, dummodo</i>?",
          options: forms(["labōret", "labōrat", "labōrāret", "labōrābit"]), answer: "labōret",
          whyNot: {
            "labōrat": "<i>Labōrat</i> is an indicative.",
            "labōrāret": "<i>Labōrāret</i> would follow <i>manēbam</i>, a past verb.",
            "labōrābit": "<i>Labōrābit</i> is an indicative of the future."
          },
          clues: [
            { say: "The sign <b>-bi-</b> is never a subjunctive’s.", eliminates: "labōrābit" },
            { say: "<i>Manēbō</i> looks forward.", eliminates: "labōrāret" }
          ],
          why: "<i>Dummodo</i> asks for a subjunctive, and the future <i>manēbō</i> for the present: <i>labōret</i>." },
        { id: "c32-dummodo-11", type: "choice", shuffle: true, gap: true,
          prompt: "“She wanted to help, so long as we <u>came</u>.”" + GAP_PROMPT,
          words: [inf("Iuvāre", "iuvō", "to help"), P(v("voluit", "volō", "she wanted"), ","), DUMMODO(), T(P(sv("venīrēmus", "veniō", "we came"), "."))],
          translation: "She wanted to help, so long as we <b>came</b>.",
          options: forms(["venīrēmus", "veniāmus", "vēnimus", "veniēmus"]), answer: "venīrēmus",
          whyNot: {
            "veniāmus": "<i>Veniāmus</i> is the present: <i>voluit</i> is past.",
            "vēnimus": "<i>Vēnimus</i> is “we came”, but as a fact.",
            "veniēmus": "<i>Veniēmus</i> is the future: “we will come”."
          },
          clues: [
            { say: "She wanted it then, not now.", eliminates: "veniāmus" },
            { say: "“Will” is not in the English.", eliminates: "veniēmus" }
          ],
          why: "After the perfect <i>voluit</i> stands the imperfect subjunctive: <i>venīre</i> with <b>-mus</b>." },
        { id: "c32-dummodo-12", type: "choice", shuffle: true, gap: true,
          prompt: "“You (sg.) will learn all, so long as you <u>want</u>.”" + GAP_PROMPT,
          words: [n("Omnia", "acc", "omnis"), P(v("discēs", "discō", "you (sg.) will learn"), ","), DUMMODO(), T(P(sv("velīs", "volō", "you (sg.) want"), "."))],
          translation: "You (sg.) will learn all, so long as you <b>want</b>.",
          options: forms(["velīs", "vīs", "volēs", "vellēs"]), answer: "velīs",
          whyNot: {
            "vīs": "<i>Vīs</i> is an indicative.",
            "volēs": "<i>Volēs</i> is the future indicative.",
            "vellēs": "<i>Vellēs</i> would follow a past verb."
          },
          clues: [
            { say: "<i>Discēs</i> is a future, not a past.", eliminates: "vellēs" },
            { say: "The stem <b>vol-</b> has no subjunctives.", eliminates: "volēs" }
          ],
          why: "The present subjunctive of <i>volō</i> has <b>vel-</b> and the sign <b>-ī-</b>: <i>velīs</i>. A good motto for this chapter!" },
        { id: "c32-dummodo-13", type: "choice", shuffle: true,
          prompt: "“So long as they do not see us”: which is it in Latin?",
          options: forms(["dummodo nē nōs videant", "dummodo nōs videant", "ut nōs videant", "dummodo nē eōs videāmus"]), answer: "dummodo nē nōs videant",
          whyNot: {
            "dummodo nōs videant": "This says “so long as they see us”.",
            "ut nōs videant": "This says “so that they may see us”.",
            "dummodo nē eōs videāmus": "This says “so long as we do not see them”."
          },
          clues: [
            { say: "Who should not see whom?", eliminates: "dummodo nē eōs videāmus" },
            { say: "The condition has a “not” in it.", eliminates: "dummodo nōs videant" }
          ],
          why: "<i>Dummodo</i> for “so long as”, <i>nē</i> for “not”, and <i>videant</i> for “they see”." },
        { id: "c32-dummodo-14", type: "choice", shuffle: true,
          prompt: LATIN("I will give the money, so long as he comes."),
          options: forms(["Pecūniam dabō, dummodo veniat", "Pecūniam dabō ut veniat", "Pecūniam dabō quod venit", "Pecūniam dabit, dummodo veniam"]), answer: "Pecūniam dabō, dummodo veniat",
          whyNot: {
            "Pecūniam dabō ut veniat": "This says “I will give the money so that he may come”.",
            "Pecūniam dabō quod venit": "This says “I will give the money because he is coming”.",
            "Pecūniam dabit, dummodo veniam": "This says “He will give the money, so long as I come”."
          },
          clues: [
            { say: "The speaker pays.", eliminates: "Pecūniam dabit, dummodo veniam" },
            { say: "His coming is a condition, not a reason.", eliminates: "Pecūniam dabō quod venit" }
          ],
          why: "“So long as” is <i>dummodo</i> with a subjunctive: <i>veniat</i>. No coming, no money!" }
      ]
    },
    /* ============================ FILE 12 ============================ */
    {
      id: "c32-words", n: 12, title: "Rich, Poor and on Guard",
      blurb: "The new words of this chapter.",
      briefing: [
        { mood: "wave",
          say: "New names for the casebook! Two of them are never seen together: <b>dīves</b>, “rich”, and <b>pauper</b>, “poor”." },
        { mood: "point",
          say: "One word changes with its number: <b>custōdia</b> is “protection, custody”, but the plural <b>custōdiae</b> can be the “guards”." },
        { mood: "think", show: "recap",
          say: "<b>Pār</b>, “equal”, wants a dative: equal “to” someone. And <b>exercitus</b>, “army”, is of the fourth declension, like <i>frūctus</i>." },
        { mood: "search",
          say: "Three verbs: <b>pateō</b>, “lie open”, <b>praebeō</b>, “offer”, and <b>prōmittō</b>. That one you can guess: “promise”." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "custōdia: protection; plural: guards" },
          { k: "verb", text: "exercitus, exercitūs, m.: army" },
          { k: "verb", text: "dīves, dīvitis or dītis: rich" },
          { k: "verb", text: "pauper, pauperis: poor" },
          { k: "verb", text: "pār, paris, with a dative: equal to" },
          { k: "verb", text: "pateō: be open; praebeō: offer" }
        ]
      },
      questions: [
        { id: "c32-words-1", type: "choice", shuffle: true,
          prompt: MEANS("custōdia"),
          options: meanings([["safe", "protection, custody"], ["army", "army"], ["door", "gate, entrance"], ["poor", "poverty"]]), answer: "safe",
          whyNot: {
            "army": "“Army” is <i>exercitus</i>.",
            "door": "“Gate” is <i>porta</i>.",
            "poor": "“Poverty” is <i>paupertās</i>."
          },
          clues: [
            { say: "A thief ends there, but does not walk through it.", eliminates: "door" },
            { say: "It is not about money.", eliminates: "poor" }
          ],
          why: "English “custody” comes from it. <i>Custōdia</i> is what keeps someone safe, or keeps a thief in." },
        { id: "c32-words-2", type: "sentence", shuffle: true,
          prompt: "What does the highlighted word mean here?",
          words: [T(n("Custōdiae", "nom", "custōdia", { g: "protection, custody; pl. guards" })), n("portam", "acc", "porta"), n("urbis", "gen", "urbs"), P(v("servant", "servō", "keep"), ".")],
          translation: "<b>The guards</b> are keeping the city’s gate.",
          options: meanings([["men", "the guards"], ["safe", "the protection"], ["army", "the army"], ["own", "of the protection"]]), answer: "men",
          whyNot: {
            "safe": "“The protection” is singular: <i>custōdia</i>.",
            "army": "“The army” is <i>exercitus</i>, and that is singular.",
            "own": "A genitive cannot be the subject of <i>servant</i>."
          },
          clues: [
            { say: "The verb needs a subject, and this is it.", eliminates: "own" },
            { say: "<i>Servant</i> is plural.", eliminates: "safe" }
          ],
          why: "In the plural <i>custōdiae</i> is not a thing any more: it is the people who guard, “the guards”." },
        { id: "c32-words-3", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>The army</u> departed from the city.”" + WORD_PROMPT,
          words: [T(n("Exercitus", "nom", "exercitus")), EX("ex"), AFTER(n("urbe", "abl", "urbs"), "ex"), P(v("discessit", "discēdō", "departed"), ".")],
          translation: "<b>The army</b> departed from the city.",
          options: forms(["exercitus", "custōdia", "paupertās", "mīles"]), answer: "exercitus",
          whyNot: {
            "custōdia": "<i>Custōdia</i> is “protection, custody”.",
            "paupertās": "<i>Paupertās</i> is “poverty”.",
            "mīles": "<i>Mīles</i> is only one soldier."
          },
          clues: [
            { say: "One soldier makes no army.", eliminates: "mīles" },
            { say: "It would be nice, but poverty does not march.", eliminates: "paupertās" }
          ],
          why: "<i>Exercitus</i> is the army, a crowd that has had its exercise. English “exercise” is its cousin." },
        { id: "c32-words-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The leader praised <u>the army</u>.”" + GAP_PROMPT,
          words: [n("Dux", "nom", "dux"), T(n("exercitum", "acc", "exercitus")), P(v("laudāvit", "laudō", "praised"), ".")],
          translation: "The leader praised <b>the army</b>.",
          options: forms(["exercitum", "exercitus", "exercituī", "exercitū"]), answer: "exercitum",
          whyNot: {
            "exercitus": "<i>Exercitus</i> is nominative. The subject is the leader.",
            "exercituī": "<i>Exercituī</i> is “to the army”.",
            "exercitū": "<i>Exercitū</i> is an ablative, as in <i>cum exercitū</i>."
          },
          clues: [
            { say: "The army is not the one who praises.", eliminates: "exercitus" },
            { say: "Nothing is given to anyone.", eliminates: "exercituī" }
          ],
          why: "The fourth declension has <b>-um</b> in the accusative, too: <i>exercitum</i>, like <i>manum</i>." },
        { id: "c32-words-5", type: "choice", shuffle: true,
          prompt: MEANS("paupertās"),
          options: meanings([["poor", "poverty, humble circumstances"], ["free", "liberty"], ["rich", "riches"], ["true", "truth"]]), answer: "poor",
          whyNot: {
            "free": "“Liberty” is <i>lībertās</i>.",
            "rich": "“Riches” are <i>dīvitiae</i>.",
            "true": "“Truth” is <i>vēritās</i>."
          },
          clues: [
            { say: "There is a <i>pauper</i> in it.", eliminates: "rich" },
            { say: "There is no <i>līber</i> in it.", eliminates: "free" }
          ],
          why: "<i>Pauper</i> is “poor”, and <b>-tās</b> makes a noun of it, as in <i>lībertās</i> from <i>līber</i>." },
        { id: "c32-words-6", type: "choice", shuffle: true,
          prompt: "Which adjective means “poor, of small means”?",
          options: forms(["pauper", "dīves", "pār", "parvus"]), answer: "pauper",
          whyNot: {
            "dīves": "<i>Dīves</i> is the opposite: “rich”.",
            "pār": "<i>Pār</i> is “equal, like”.",
            "parvus": "<i>Parvus</i> is “small”, in size."
          },
          clues: [
            { say: "One card is for people with bags of gold.", eliminates: "dīves" },
            { say: "A poor man can be tall.", eliminates: "parvus" }
          ],
          why: "<i>Pauper, pauperis</i>: a man and a woman have the same form in the nominative. English says “pauper” too." },
        { id: "c32-words-7", type: "choice", shuffle: true,
          prompt: "<i>Dīves</i>: which form says “of the rich man”?",
          options: forms(["dītis", "dīvitem", "dīvitī", "dīvitēs"]), answer: "dītis",
          whyNot: {
            "dīvitem": "<i>Dīvitem</i> is the accusative.",
            "dīvitī": "<i>Dīvitī</i> is “to the rich man”.",
            "dīvitēs": "<i>Dīvitēs</i> is “the rich”: more than one."
          },
          clues: [
            { say: "The ending <b>-em</b> makes a direct object.", eliminates: "dīvitem" },
            { say: "There is only one rich man.", eliminates: "dīvitēs" }
          ],
          why: "The genitive is <i>dīvitis</i>, or in short <i>dītis</i>. A rich man can afford two." },
        { id: "c32-words-8", type: "choice", shuffle: true,
          prompt: MEANS("pār"),
          options: meanings([["same", "equal, like"], ["poor", "poor, of small means"], ["few", "few"], ["rest", "peace"]]), answer: "same",
          whyNot: {
            "poor": "“Poor” is <i>pauper</i>.",
            "few": "“Few” is <i>paucī</i>.",
            "rest": "“Peace” is <i>pāx</i>."
          },
          clues: [
            { say: "It says nothing about money.", eliminates: "poor" },
            { say: "Two can be so, and a thousand, too.", eliminates: "few" }
          ],
          why: "<i>Pār, paris</i>: two of the same kind. English has it in “a pair”, and golf players know it as “par”." },
        { id: "c32-words-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl is equal <u>to her brother</u>.”" + GAP_PROMPT,
          words: [n("Puella", "nom", "puella"), T(n("frātrī", "dat", "frāter")), A(n("pār", "nom", "pār"), "Puella"), P(vq("est", "sum", "is"), ".")],
          translation: "The girl is equal <b>to her brother</b>.",
          options: forms(["frātrī", "frātris", "frātrem", "frātre"]), answer: "frātrī",
          whyNot: {
            "frātris": "<i>Frātris</i> is “of her brother”.",
            "frātrem": "<i>Frātrem</i> is a direct object, and <i>est</i> has none.",
            "frātre": "<i>Frātre</i> is an ablative: “than her brother”, with a comparative."
          },
          clues: [
            { say: "<i>Est</i> never has a direct object.", eliminates: "frātrem" },
            { say: "“Of” is not in the English.", eliminates: "frātris" }
          ],
          why: "<i>Pār</i> goes with a dative, like <i>similis</i>: equal “to” someone. English shows it with “to”." },
        { id: "c32-words-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The city’s gate <u>is open</u> now.”" + WORD_PROMPT,
          words: [n("Porta", "nom", "porta"), n("urbis", "gen", "urbs"), x("nunc", "nunc", "now"), T(P(v("patet", "pateō", "is open"), "."))],
          translation: "The city’s gate <b>is open</b> now.",
          options: forms(["patet", "praebet", "cadit", "parat"]), answer: "patet",
          whyNot: {
            "praebet": "<i>Praebet</i> is “offers”. The gate offers nothing.",
            "cadit": "<i>Cadit</i> is “falls”.",
            "parat": "<i>Parat</i> is “prepares”."
          },
          clues: [
            { say: "The gate still stands.", eliminates: "cadit" },
            { say: "No one gets anything ready here.", eliminates: "parat" }
          ],
          why: "<i>Pateō</i> is “lie open, be open”. What is open to all is “patent”: so it is “evident” too." },
        { id: "c32-words-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The mother <u>offers</u> water to the boy.”" + WORD_PROMPT,
          words: [n("Māter", "nom", "māter"), n("puerō", "dat", "puer"), n("aquam", "acc", "aqua"), T(P(v("praebet", "praebeō", "offers"), "."))],
          translation: "The mother <b>offers</b> water to the boy.",
          options: forms(["praebet", "prōmittit", "patet", "prohibet"]), answer: "praebet",
          whyNot: {
            "prōmittit": "<i>Prōmittit</i> is “she promises”: he would still be thirsty.",
            "patet": "<i>Patet</i> is “it is open”, and it has no direct object.",
            "prohibet": "<i>Prohibet</i> is “she keeps back, she prevents”."
          },
          clues: [
            { say: "She is a kind mother.", eliminates: "prohibet" },
            { say: "A gate can do it, but not to water.", eliminates: "patet" }
          ],
          why: "<i>Praebeō</i> is “offer, provide”: to someone (dative) a thing (accusative)." },
        { id: "c32-words-12", type: "sentence", shuffle: true,
          prompt: VERB_PROMPT,
          words: [T(vq("Prōmittō", "prōmittō", "promise")), pr("mē", "asubj", "ego", "I, me"), A(pr("ventūrum", "acc", "veniō", "about to come"), "mē"), P(ESSE(), ".")],
          translation: "<b>I promise</b> that I will come.",
          options: meanings([["vow", "I promise"], ["let", "I let go"], ["order", "I order"], ["know", "I know"]]), answer: "vow",
          whyNot: {
            "let": "“I let go” is <i>āmittō</i>.",
            "order": "“I order” is <i>iubeō</i>.",
            "know": "“I know” is <i>sciō</i>."
          },
          clues: [
            { say: "Another verb with <b>-mittō</b> means this.", eliminates: "let" },
            { say: "No one is told to do anything.", eliminates: "order" }
          ],
          why: "<b>prō-</b> is “forth”, <i>mittō</i> is “send”: to send word forth, “promise”. What is promised lies in the future." },
        { id: "c32-words-13", type: "choice", shuffle: true,
          prompt: "<i>Prōmittō, prōmittere, …, prōmissum</i>: which is the third part?",
          options: forms(["prōmīsī", "prōmissī", "prōmittī", "mīsī"]), answer: "prōmīsī",
          whyNot: {
            "prōmissī": "<i>Prōmissī</i> is a participle: “of the promised”.",
            "prōmittī": "<i>Prōmittī</i> is an infinitive: “to be promised”.",
            "mīsī": "<i>Mīsī</i> is from <i>mittō</i>: “I sent”."
          },
          clues: [
            { say: "One card has lost its <b>prō-</b>.", eliminates: "mīsī" },
            { say: "One card has <b>-ss-</b>, like the fourth part.", eliminates: "prōmissī" }
          ],
          why: "It goes like its parent: <i>mittō, mittere, mīsī, missum</i>. So “I promised” is <i>prōmīsī</i>." },
        { id: "c32-words-14", type: "choice", shuffle: true,
          prompt: "Which verb means “be unwilling, not want”?",
          options: forms(["nōlō", "mālō", "volō", "neglegō"]), answer: "nōlō",
          whyNot: {
            "mālō": "<i>Mālō</i> is “prefer”: it wants something more.",
            "volō": "<i>Volō</i> is “be willing, want”.",
            "neglegō": "<i>Neglegō</i> is “neglect”: not caring is not a “no”."
          },
          clues: [
            { say: "One card says yes.", eliminates: "volō" },
            { say: "One card has made a choice.", eliminates: "mālō" }
          ],
          why: "<i>Nōlō</i> hides <i>nōn</i> and <i>volō</i>: “I am not willing”." }
      ]
    },
    /* ============================ FILE 13 ============================ */
    {
      id: "c32-final", n: 13, title: "Final Files: Chapter 32", notebook: "c32-volo-present",
      blurb: "Adverbs, three verbs of the will, one condition.",
      briefing: [
        { mood: "wave",
          say: "The last file of the chapter, Detective. Someone wants something, and we must find out how badly." },
        { mood: "point",
          say: "How? <b>-ē</b> or <b>-iter</b>. More? <b>-ius</b>. Most? <b>-issimē</b>. And the stubborn ones: <i>bene, melius, optimē</i> and their friends." },
        { mood: "think", show: "recap",
          say: "<i>Volō, vīs, vult</i>; <i>nōlō, nōn vīs, nōn vult</i>; <i>mālō, māvīs, māvult</i>. In the present subjunctive all have <b>-i-</b>: <i>velim, nōlim, mālim</i>." },
        { mood: "cheer",
          say: "<i>Nōlī timēre!</i> Everything will go well, <i>dummodo velīs</i>. Off you go!" }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "fortiter, fortius, fortissimē" },
          { k: "verb", text: "bene, melius, optimē" },
          { k: "verb", text: "volō, nōlō, mālō: want, not want, prefer" },
          { k: "verb", text: "nōlī, nōlīte and an infinitive: don’t!" },
          { k: "verb", text: "dummodo and a subjunctive: so long as" }
        ]
      },
      questions: [
        { id: "c32-final-1", type: "choice", shuffle: true, gap: true,
          prompt: "“She reads <u>more easily</u> than I.”" + GAP_PROMPT,
          words: [T(ADV("Facilius", "facilis", "easily")), v("legit", "legō", "she reads"), QUAMTHAN(), P(AQ(pr("ego", "nom", "ego", "I")), ".")],
          translation: "She reads <b>more easily</b> than I.",
          options: forms(["Facilius", "Facilior", "Facile", "Facillimē"]), answer: "Facilius",
          whyNot: {
            "Facilior": "<i>Facilior</i> is “easier”: it would describe her.",
            "Facile": "<i>Facile</i> is only “easily”, and <i>quam</i> wants more.",
            "Facillimē": "<i>Facillimē</i> is “most easily”."
          },
          clues: [
            { say: "Two readers are compared, not all of them.", eliminates: "Facillimē" },
            { say: "No one here is easy.", eliminates: "Facilior" }
          ],
          why: "The comparative adverb is the neuter in <b>-ius</b>. Before <i>quam</i>, “than”, only that one fits." },
        { id: "c32-final-2", type: "choice", shuffle: true, gap: true,
          prompt: "“I want to stay here as <u>long</u> as possible.”" + GAP_PROMPT,
          words: [x("Hīc", "hīc", "here"), QUAMSUP(), T(ADV("diūtissimē", "diū", "for a long time")), inf("manēre", "(re)maneō", "to stay"), P(v("volō", "volō", "I want"), ".")],
          translation: "I want to stay here as <b>long</b> as possible.",
          options: forms(["diūtissimē", "diūtius", "diū", "longissimē"]), answer: "diūtissimē",
          whyNot: {
            "diūtius": "<i>Diūtius</i> is “longer”, a comparative.",
            "diū": "<i>Quam diū</i> is “how long”.",
            "longissimē": "<i>Longissimē</i> is “farthest”: a distance, not a time."
          },
          clues: [
            { say: "This is about time, not about miles.", eliminates: "longissimē" },
            { say: "“As … as possible” needs more than the plain adverb.", eliminates: "diū" }
          ],
          why: "<i>Quam</i> with a superlative is “as … as possible”, and <i>diū</i> has the superlative <i>diūtissimē</i>." },
        { id: "c32-final-3", type: "sentence", shuffle: true,
          prompt: "What does the highlighted word say?",
          words: [n("Dīves", "nom", "dīves"), T(ADV("plūs", "multus", "much")), v("timet", "timeō", "fears"), QUAMTHAN(), P(AQ(n("pauper", "nom", "pauper")), ".")],
          translation: "The rich man fears <b>more</b> than the poor man.",
          options: meanings([["second", "more"], ["third", "most"], ["first", "much"], ["less", "less"]]), answer: "second",
          whyNot: {
            "third": "“Most” is <i>plūrimum</i>.",
            "first": "“Much” is <i>multum</i>.",
            "less": "“Less” is <i>minus</i>, the opposite."
          },
          clues: [
            { say: "“Most” leaves no room for “than”.", eliminates: "third" },
            { say: "Who has more to lose?", eliminates: "less" }
          ],
          why: "<i>Multum, plūs, plūrimum</i>: the middle one compares. The rich man lies awake and counts his money." },
        { id: "c32-final-4", type: "choice", shuffle: true,
          prompt: WHATIS("nōllent"),
          options: tms(["is", "ps", "fi", "pi"]), answer: "is",
          whyNot: {
            "ps": "The present subjunctive has <b>-i-</b>: <i>nōlint</i>.",
            "fi": "The future has one <b>-l-</b>: <i>nōlent</i>.",
            "pi": "The present indicative has <b>-u-</b>: <i>nōlunt</i>."
          },
          clues: [
            { say: "Facts of today have <b>-unt</b>.", eliminates: "pi" },
            { say: "The sign <b>-i-</b> does not show.", eliminates: "ps" }
          ],
          why: "Cover <b>-nt</b>, and you read the infinitive <i>nōlle</i>. That is the imperfect subjunctive." },
        { id: "c32-final-5", type: "choice", shuffle: true,
          prompt: SAYSEN("nōlō", "they had not wanted"),
          options: forms(["nōluerant", "nōluērunt", "nōllent", "voluerant"]), answer: "nōluerant",
          whyNot: {
            "nōluērunt": "<i>Nōluērunt</i> is “they did not want”.",
            "nōllent": "<i>Nōllent</i> is an imperfect subjunctive.",
            "voluerant": "<i>Voluerant</i> is “they had wanted”."
          },
          clues: [
            { say: "The first letter must say no.", eliminates: "voluerant" },
            { say: "“Had” is a step deeper in the past than “did”.", eliminates: "nōluērunt" }
          ],
          why: "“Had” is the pluperfect: the perfect stem <b>nōlu-</b> and <b>-erant</b>." },
        { id: "c32-final-6", type: "choice", shuffle: true, gap: true,
          prompt: "“Don’t believe <u>the rumor</u>!”" + GAP_PROMPT,
          words: [NOLI("Nōlī"), T(n("rūmōrī", "dat", "rūmor")), P(inf("crēdere", "crēdō", "to believe"), "!")],
          translation: "Don’t believe <b>the rumor</b>!",
          options: forms(["rūmōrī", "rūmōrem", "rūmōris", "rūmōre"]), answer: "rūmōrī",
          whyNot: {
            "rūmōrem": "English thinks of a direct object. <i>Crēdō</i> takes a dative.",
            "rūmōris": "<i>Rūmōris</i> is “of the rumor”.",
            "rūmōre": "<i>Rūmōre</i> is an ablative."
          },
          clues: [
            { say: "“Of” is not in the English.", eliminates: "rūmōris" },
            { say: "To believe is to give your trust to someone or something.", eliminates: "rūmōrem" }
          ],
          why: "<i>Nōlī crēdere</i> is “don’t believe”, and <i>crēdō</i> has its person or thing in the dative." },
        { id: "c32-final-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The gate is open, so long as they <u>are</u> friends.”" + GAP_PROMPT,
          words: [n("Porta", "nom", "porta"), P(v("patet", "pateō", "is open"), ","), DUMMODO(), n("amīcī", "nom", "amīcus"), T(P(sv("sint", "sum", "they are"), "."))],
          translation: "The gate is open, so long as they <b>are</b> friends.",
          options: forms(["sint", "sunt", "essent", "erunt"]), answer: "sint",
          whyNot: {
            "sunt": "<i>Sunt</i> is an indicative: a fact, not a condition.",
            "essent": "<i>Essent</i> would follow a past verb.",
            "erunt": "<i>Erunt</i> is the future indicative."
          },
          clues: [
            { say: "The gate is open now.", eliminates: "essent" },
            { say: "“Will” is not in the English.", eliminates: "erunt" }
          ],
          why: "<i>Dummodo</i> takes a subjunctive, and after the present <i>patet</i> it is <i>sint</i>." },
        { id: "c32-final-8", type: "sentence", shuffle: true,
          prompt: CASE_PROMPT,
          words: [n("Dux", "nom", "dux"), T(n("exercitūs", "gen", "exercitus")), n("fortis", "nom", "fortis"), P(vq("erat", "sum", "was"), ".")],
          translation: "The leader <b>of the army</b> was brave.",
          options: meanings([["gen", "Genitive"], ["nom", "Nominative"], ["acc", "Accusative"], ["abl", "Ablative"]]), answer: "gen",
          whyNot: {
            "nom": "The subject is <i>dux</i>. The nominative has a short <b>-us</b>.",
            "acc": "<i>Erat</i> has no direct object.",
            "abl": "The ablative is <i>exercitū</i>."
          },
          clues: [
            { say: "“Was” acts on nobody.", eliminates: "acc" },
            { say: "One man was brave, and he is the subject.", eliminates: "nom" }
          ],
          why: "Whose leader? The army’s. The fourth declension has a long <b>-ūs</b> in the genitive." },
        { id: "c32-final-9", type: "sentence", shuffle: true,
          prompt: CUM_PROMPT,
          words: [T(CUMQ("Cum")), inf("venīre", "veniō", "to come"), P(sv("nōllet", "nōlō", "he did not want"), ","), TAMEN("tamen"), P(v("vēnit", "veniō", "he came"), ".")],
          translation: "<b>Although</b> he did not want to come, he came.",
          options: cums(), answer: "alt",
          whyNot: {
            "wth": "<i>Cum</i> is “with” only beside an ablative.",
            "whn": "The clause is no time: he came in spite of it.",
            "snc": "“Since he did not want to” is no reason to come."
          },
          clues: [
            { say: "Is there an ablative? No.", eliminates: "wth" },
            { say: "Not wanting to come is a reason to stay.", eliminates: "snc" }
          ],
          why: "<i>Tamen</i>, “nevertheless”, gives it away: <i>cum</i> with a subjunctive is “although” here." },
        { id: "c32-final-10", type: "choice", shuffle: true,
          prompt: LATIN("The rich man did not want to help the poor."),
          options: forms(["Dīves pauperēs iuvāre nōluit", "Dīvitem pauper iuvāre nōluit", "Dīves pauperēs iuvāre nōn vult", "Dīves pauperēs iuvāre māluit"]), answer: "Dīves pauperēs iuvāre nōluit",
          whyNot: {
            "Dīvitem pauper iuvāre nōluit": "This says “The poor man did not want to help the rich man”.",
            "Dīves pauperēs iuvāre nōn vult": "This says “The rich man does not want to help the poor”.",
            "Dīves pauperēs iuvāre māluit": "This says “The rich man preferred to help the poor”."
          },
          clues: [
            { say: "Who did not want to? Look for the nominative.", eliminates: "Dīvitem pauper iuvāre nōluit" },
            { say: "“Did not” is past.", eliminates: "Dīves pauperēs iuvāre nōn vult" }
          ],
          why: "<i>Dīves</i> is the subject, <i>pauperēs</i> are the ones he should help, and <i>nōluit</i> says no." },
        { id: "c32-final-11", type: "choice", shuffle: true,
          prompt: "Three of these can be adverbs. Which one cannot?",
          options: forms(["grave", "facile", "bene", "male"]), answer: "grave",
          whyNot: {
            "facile": "<i>Facile</i> is “easily”, the adverb of <i>facilis</i>.",
            "bene": "<i>Bene</i> is “well”.",
            "male": "<i>Male</i> is “badly”."
          },
          clues: [
            { say: "“Good” has an adverb with a short <b>-e</b>.", eliminates: "bene" },
            { say: "So has “bad”.", eliminates: "male" }
          ],
          why: "<i>Grave</i> is only an adjective, the neuter of <i>gravis</i>. The adverb would end in <b>-iter</b>, like <i>fortiter</i>." },
        { id: "c32-final-12", type: "choice", shuffle: true,
          prompt: "<i>Magister vult nōs quam optimē discere.</i> How should we learn?",
          options: meanings([["limit", "as well as possible"], ["versus", "better than the teacher"], ["ask", "How well? He asks us."], ["plain", "well enough"]]), answer: "limit",
          whyNot: {
            "versus": "“Better than” is <i>melius quam</i>.",
            "ask": "“How well” is <i>quam bene</i>, and nobody asks here.",
            "plain": "“Well” is <i>bene</i>. This teacher wants more."
          },
          clues: [
            { say: "The sentence ends with a period.", eliminates: "ask" },
            { say: "It is a superlative, not a comparative.", eliminates: "versus" }
          ],
          why: "<i>Quam</i> and the superlative <i>optimē</i>: “as well as possible”. <i>Nōs discere</i> is what he wants." },
        { id: "c32-final-13", type: "choice", shuffle: true,
          prompt: "“I promise that I <u>will write</u>”: which infinitive follows <i>prōmittō mē</i>?",
          options: forms(["scrīptūrum esse", "scrībere", "scrīpsisse", "scrīptum esse"]), answer: "scrīptūrum esse",
          whyNot: {
            "scrībere": "<i>Scrībere</i> would be “that I am writing”, now.",
            "scrīpsisse": "<i>Scrīpsisse</i> would be “that I wrote”, earlier.",
            "scrīptum esse": "<i>Scrīptum esse</i> is passive: “to have been written”."
          },
          clues: [
            { say: "A promise does not look back.", eliminates: "scrīpsisse" },
            { say: "The speaker holds the pen, so it is active.", eliminates: "scrīptum esse" }
          ],
          why: "What is promised comes later than the promise: the future infinitive, <b>-ūrum</b> with <i>esse</i>." },
        { id: "c32-final-14", type: "choice", shuffle: true,
          prompt: "<i>Nōn rogō quam diū vīvās, sed quam bene.</i> What does <i>quam diū</i> say?",
          options: meanings([["ask", "how long"], ["limit", "as long as possible"], ["versus", "longer than"], ["plain", "for a very long time"]]), answer: "ask",
          whyNot: {
            "limit": "“As long as possible” is <i>quam diūtissimē</i>.",
            "versus": "“Longer than” is <i>diūtius quam</i>.",
            "plain": "“For a very long time” is <i>diūtissimē</i>, without <i>quam</i>."
          },
          clues: [
            { say: "<i>Diū</i> is no superlative.", eliminates: "limit" },
            { say: "Nothing is compared.", eliminates: "versus" }
          ],
          why: "“I do not ask how long you (sg.) live, but how well.” The Roman writer Seneca thought so, too. Case closed!" }
      ]
    },
  ];

  /* ------------------------------------------------------------------ export */
  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["32"] = {
    chapter: 32,
    grade: 9,
    title: "Adverbs; <i>volō</i>, <i>nōlō</i>, <i>mālō</i>; <i>dummodo</i>",
    bookTitle: "Formation and Comparison of Adverbs; Volō, Mālō, Nōlō; Proviso Clauses",
    jobs: JOBS,
    method: [
      { title: "How?", text: "An adverb tells how: -ē or -iter. More: -ius. Most: -issimē. It never changes with a noun." },
      { title: "A form of volō?", text: "Vīs, vult and vultis stand alone. The subjunctive is velim, the infinitive velle, and vellem is built on it." },
      { title: "Provided that?", text: "Dummodo opens a clause with a subjunctive. Its “not” is nē, and the main verb sets the tense." }
    ],
    wordList: {
      intro: "Every Latin word of chapter 32, and every older word that the sentences and questions of these case files use, with its full dictionary entry.",
      groups: [
        { title: "Chapter 32: nouns", items: [
          { la: "custōdia, custōdiae", note: "f.", en: "protection, custody; (pl.) guards" },
          { la: "exercitus, exercitūs", note: "m.", en: "army" },
          { la: "paupertās, paupertātis", note: "f.", en: "poverty, humble circumstances" }
        ] },
        { title: "Chapter 32: describing words (adjectives)", items: [
          { la: "dīves, (gen.) dīvitis or dītis", en: "rich, wealthy" },
          { la: "pār, (gen.) paris", en: "(+ dat.) equal, like" },
          { la: "pauper, (gen.) pauperis", en: "of small means, poor" }
        ] },
        { title: "Chapter 32: other words", items: [
          { la: "dummodo", en: "(conj.+ subj.) provided that, so long as" }
        ] },
        { title: "Chapter 32: verbs (principal parts)", items: [
          { la: "mālō, mālle, māluī", en: "to want (something) more, instead; to prefer" },
          { la: "nōlō, nōlle, nōluī", en: "not to wish, to be unwilling" },
          { la: "pateō, patēre, patuī", en: "to be open, to lie open; to be accessible, to be evident" },
          { la: "praebeō, praebēre, praebuī, praebitum", en: "to offer, to provide" },
          { la: "prōmittō, prōmittere, prōmīsī, prōmissum", en: "to send forth; to promise" },
          { la: "volō, velle, voluī", en: "to wish, to want, to be willing, to will" }
        ] },
        { title: "Older nouns (first declension)", items: [
          { la: "aqua, aquae", note: "f.", en: "water" },
          { la: "dīvitiae, dīvitiārum", note: "f. (pl.)", en: "riches, wealth (always plural)" },
          { la: "fāma, fāmae", note: "f.", en: "rumor, report; fame, reputation" },
          { la: "fēmina, fēminae", note: "f.", en: "woman" },
          { la: "fīlia, fīliae", note: "f.", en: "daughter" },
          { la: "nauta, nautae", note: "m.", en: "sailor" },
          { la: "pecūnia, pecūniae", note: "f.", en: "money" },
          { la: "porta, portae", note: "f.", en: "gate, entrance, door" },
          { la: "puella, puellae", note: "f.", en: "girl" },
          { la: "rosa, rosae", note: "f.", en: "rose" },
          { la: "sapientia, sapientiae", note: "f.", en: "wisdom" },
          { la: "via, viae", note: "f.", en: "way, road, street" }
        ] },
        { title: "Older nouns (second declension)", items: [
          { la: "amīcus, amīcī (m.), and amīca, amīcae (f.)", en: "friend" },
          { la: "annus, annī", note: "m.", en: "year" },
          { la: "bellum, bellī", note: "n.", en: "war" },
          { la: "cōnsilium, cōnsiliī", note: "n.", en: "plan, purpose, counsel, advice, judgment, wisdom" },
          { la: "dōnum, dōnī", note: "n.", en: "gift, present" },
          { la: "equus, equī", note: "m.", en: "horse" },
          { la: "fīlius, fīliī", note: "m.", en: "son" },
          { la: "liber, librī", note: "m.", en: "book (not <i>līber</i>, “free”)" },
          { la: "lūdus, lūdī", note: "m.", en: "game, sport; school" },
          { la: "magister, magistrī (m.); magistra, magistrae (f.)", en: "teacher" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" },
          { la: "vir, virī", note: "m.", en: "man, hero" }
        ] },
        { title: "Older nouns (third declension)", items: [
          { la: "animal, animālis", note: "n.", en: "a living creature, animal" },
          { la: "as, assis", note: "m.", en: "an as (a small copper coin)" },
          { la: "cīvis, cīvis", note: "m./f.", en: "citizen" },
          { la: "dux, ducis", note: "m.", en: "leader, guide; commander, general" },
          { la: "frāter, frātris", note: "m.", en: "brother" },
          { la: "fūr, fūris", note: "m./f.", en: "thief" },
          { la: "lībertās, lībertātis", note: "f.", en: "liberty" },
          { la: "māter, mātris", note: "f.", en: "mother" },
          { la: "mīles, mīlitis", note: "m.", en: "soldier" },
          { la: "nāvis, nāvis", note: "f.", en: "ship, boat" },
          { la: "nēmō, nūllīus, nēminī, nēminem, nūllō, (or) nūllā", note: "m./f.", en: "no one, nobody (“of no one” and “from no one” are borrowed from <i>nūllus</i>)" },
          { la: "nox, noctis", note: "f.", en: "night" },
          { la: "pater, patris", note: "m.", en: "father" },
          { la: "pāx, pācis", note: "f.", en: "peace" },
          { la: "rēx, rēgis", note: "m.", en: "king" },
          { la: "rūmor, rūmōris", note: "m.", en: "rumor, gossip" },
          { la: "soror, sorōris", note: "f.", en: "sister" },
          { la: "tempus, temporis", note: "n.", en: "time; occasion, opportunity" },
          { la: "urbs, urbis", note: "f.", en: "city" },
          { la: "vēritās, vēritātis", note: "f.", en: "truth" }
        ] },
        { title: "Older nouns (fourth declension)", items: [
          { la: "frūctus, frūctūs", note: "m.", en: "fruit" },
          { la: "manus, manūs", note: "f.", en: "hand; handwriting; band" }
        ] },
        { title: "Older nouns (fifth declension)", items: [
          { la: "diēs, diēī", note: "m.", en: "day" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "ācer, ācris, ācre", en: "sharp, keen, eager; severe, fierce" },
          { la: "acerbus, acerba, acerbum", en: "harsh, bitter, grievous" },
          { la: "aequus, aequa, aequum", en: "level, even; calm; equal, just; favorable" },
          { la: "asper, aspera, asperum", en: "rough, harsh" },
          { la: "bonus, bona, bonum", en: "good, kind" },
          { la: "celer, celeris, celere", en: "swift, quick, rapid" },
          { la: "facilis, facile", en: "easy, agreeable" },
          { la: "fēlīx, (gen.) fēlīcis", en: "lucky, fortunate, happy" },
          { la: "fortis, forte", en: "strong, brave" },
          { la: "gravis, grave", en: "heavy, weighty; serious, important; severe, grievous" },
          { la: "līber, lībera, līberum", en: "free" },
          { la: "longus, longa, longum", en: "long" },
          { la: "magnus, magna, magnum", en: "large, great; important" },
          { la: "malus, mala, malum", en: "bad, wicked, evil" },
          { la: "meus, mea, meum", en: "my" },
          { la: "miser, misera, miserum", en: "wretched, miserable, unfortunate" },
          { la: "multus, multa, multum", en: "much, many (<i>multa</i>: many things, much)" },
          { la: "noster, nostra, nostrum", en: "our, ours" },
          { la: "omnis, omne", en: "every, all" },
          { la: "parvus, parva, parvum", en: "small, little" },
          { la: "paucī, paucae, pauca", en: "(usually pl.) few, a few" },
          { la: "prīmus, prīma, prīmum", en: "first, foremost, chief, principal" },
          { la: "pulcher, pulchra, pulchrum", en: "beautiful, handsome; fine" },
          { la: "sapiēns, (gen.) sapientis", en: "(as adj.) wise, judicious; (as noun) a wise man/woman, philosopher" },
          { la: "senex, senis", note: "m.", en: "old, aged; old man" },
          { la: "similis, simile (+ gen. or dat.)", en: "similar (to), like, resembling" },
          { la: "tantus, tanta, tantum", en: "so large, so great, of such a size" },
          { la: "vērus, vēra, vērum", en: "true, real, proper" }
        ] },
        { title: "Older pronouns", items: [
          { la: "ego, meī", en: "I (<i>mē</i>, me; more than one: <i>nōs</i>, we)" },
          { la: "hic, haec, hoc", en: "this; the latter; he, she, it, they" },
          { la: "quī, quae, quod", en: "who, which, what, that" },
          { la: "quis? quid?", en: "who? whose? whom? what? which?" },
          { la: "suī", en: "himself, herself, itself, themselves (<i>sibi</i>, to himself; <i>sē</i>; <i>sēcum</i>, with himself)" },
          { la: "tū, tuī", en: "you (more than one: <i>vōs</i>)" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "(re)maneō, (re)manēre, (re)mānsī, (re)mānsum", en: "to remain, to stay, to abide, to continue" },
          { la: "agō, agere, ēgī, āctum", en: "to drive, to lead, to do, to act; to pass, to spend (life or time)" },
          { la: "āmittō, āmittere, āmīsī, āmissum", en: "to send away; to lose, to let go" },
          { la: "amō, amāre, amāvī, amātum", en: "to love, to like" },
          { la: "audiō, audīre, audīvī, audītum", en: "to hear, to listen to" },
          { la: "cadō, cadere, cecidī, cāsūrum", en: "to fall" },
          { la: "cēnō, cēnāre, cēnāvī, cēnātum", en: "to dine" },
          { la: "crēdō, crēdere, crēdidī, crēditum", en: "to believe, to trust (+acc. or dat.)" },
          { la: "currō, currere, cucurrī, cursum", en: "to run, to rush, to move quickly" },
          { la: "dīcō, dīcere, dīxī, dictum", en: "to say, to tell, to speak; to name, to call" },
          { la: "discēdō, discēdere, discessī, discessum", en: "to go away, to depart" },
          { la: "discō, discere, didicī", en: "to learn (only three principal parts)" },
          { la: "dō, dare, dedī, datum", en: "to give, to offer" },
          { la: "doceō, docēre, docuī, doctum", en: "to teach" },
          { la: "dormiō, dormīre, dormīvī, dormītum", en: "to sleep" },
          { la: "dūcō, dūcere, dūxī, ductum", en: "to lead; to consider, to regard; to prolong" },
          { la: "exspectō, exspectāre, exspectāvī, exspectātum", en: "to look for, to expect, to await" },
          { la: "ferō, ferre, tulī, lātum", en: "to bear, to carry, to bring; to suffer, to endure, to tolerate; to say, to report" },
          { la: "gaudeō, gaudēre, gāvīsus sum", en: "to be glad, to rejoice" },
          { la: "habeō, habēre, habuī, habitum", en: "to have, to hold, to possess; to consider, to regard" },
          { la: "intellegō, intellegere, intellēxī, intellēctum", en: "to understand" },
          { la: "iubeō, iubēre, iussī, iussum", en: "to bid, to order, to command" },
          { la: "iuvō, iuvāre, iūvī, iūtum", en: "to help, to aid; to please" },
          { la: "labōrō, labōrāre, labōrāvī, labōrātum", en: "to labor, to work; to be in distress" },
          { la: "laudō, laudāre, laudāvī, laudātum", en: "to praise" },
          { la: "legō, legere, lēgī, lēctum", en: "to pick out, to choose, to read" },
          { la: "mittō, mittere, mīsī, missum", en: "to send, to let go" },
          { la: "moneō, monēre, monuī, monitum", en: "to remind, to advise, to warn" },
          { la: "neglegō, neglegere, neglēxī, neglēctum", en: "to neglect, to disregard" },
          { la: "offerō, offerre, obtulī, oblātum", en: "to offer" },
          { la: "parō, parāre, parāvī, parātum", en: "to prepare, to provide; to get, to obtain" },
          { la: "prohibeō, prohibēre, prohibuī, prohibitum", en: "to keep (back), to prevent, to hinder, to restrain, to prohibit" },
          { la: "pugnō, pugnāre, pugnāvī, pugnātum", en: "to fight" },
          { la: "relinquō, relinquere, relīquī, relictum", en: "to leave behind, to leave, to abandon, to desert" },
          { la: "rogō, rogāre, rogāvī, rogātum", en: "to ask" },
          { la: "sciō, scīre, scīvī, scītum", en: "to know" },
          { la: "scrībō, scrībere, scrīpsī, scrīptum", en: "to write, to compose" },
          { la: "servō, servāre, servāvī, servātum", en: "to preserve, to save, to keep, to guard" },
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist" },
          { la: "taceō, tacēre, tacuī, tacitum", en: "to be silent, to leave unmentioned" },
          { la: "timeō, timēre, timuī", en: "to fear, to be afraid (of)" },
          { la: "valeō, valēre, valuī, valitūrum", en: "to be strong, to have power; to be well" },
          { la: "veniō, venīre, vēnī, ventum", en: "to come, to arrive" },
          { la: "videō, vidēre, vīdī, vīsum", en: "to see; to observe, to understand" },
          { la: "vīvō, vīvere, vīxī, vīctum", en: "to live" },
          { la: "vocō, vocāre, vocāvī, vocātum", en: "to call, to summon" }
        ] },
        { title: "Older little words", items: [
          { la: "ad", note: "preposition (takes the accusative)", en: "to, up to, near to" },
          { la: "bene", en: "well, satisfactorily, quite" },
          { la: "cum", en: "(conj.+ subj.) when, since, although; (conj.+ indic.) when" },
          { la: "cūr", en: "why" },
          { la: "diū", en: "long, for a long time" },
          { la: "et", en: "and; even" },
          { la: "ex (or) ē", note: "preposition (takes the ablative)", en: "out of, from, from within; by reason of, on account of" },
          { la: "hīc", en: "here" },
          { la: "hodiē", en: "today" },
          { la: "in", note: "preposition (+ abl.)", en: "in, on" },
          { la: "in", note: "preposition (+ acc.)", en: "into, toward; against" },
          { la: "ita", en: "so, thus" },
          { la: "nē", en: "not, in order that... not, that... not, in order not to" },
          { la: "nimis (or nimium)", en: "too, too much, excessively; exceedingly, very" },
          { la: "nōn", en: "not" },
          { la: "nunc", en: "now, at present" },
          { la: "quam", en: "(conj. after comparatives) than; (adv. before superlatives) as… as possible" },
          { la: "satis", note: "n.", en: "enough, sufficient, sufficiently" },
          { la: "sed", en: "but" },
          { la: "tam", en: "so, to such a degree" },
          { la: "tamen", en: "nevertheless, still" },
          { la: "tum", en: "then, at that time" },
          { la: "ut (+ subj.)", en: "in order that, so that, that, in order to, so as to, to" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
