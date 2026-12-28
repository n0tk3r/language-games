/*
 * Case Detective: chapter 33 of Wheelock's Latin (7th edition), the sixth chapter of 9th grade (Latin III).  (2.36)
 * Conditions.
 *
 * Thirteen case files, fourteen questions each:
 *     c33-if         1  the two halves of a condition: sī and nisi; the condition and the conclusion
 *     c33-facts      2  simple facts, present and past: the indicative in both halves
 *     c33-will       3  future more vivid: the future in both halves, “if you do, you will”
 *     c33-should     4  future less vivid: two present subjunctives, “should … would”
 *     c33-were       5  contrary to fact, present: two imperfect subjunctives, “were … would”
 *     c33-had        6  contrary to fact, past: two pluperfect subjunctives, “had … would have”
 *     c33-which      7  the six kinds beside each other
 *     c33-nisi       8  nisi: “if … not, unless”, and “except”
 *     c33-half       9  one half is there: which verb fits the other? the passive, sum and possum, volō, ferō
 *     c33-mixed     10  mixed conditions: one half then, one half now; an order after a condition
 *     c33-quis      11  quis and quid after sī, nisi and nē: “anyone, anything”
 *     c33-words     12  the chapter's words
 *     c33-final     13  everything together
 *
 * Conditions, by the book. A condition has two halves: the clause with sī or nisi (the condition, protasis) and the
 * main clause (the conclusion, apodosis). Three kinds have indicatives: a simple fact of the present (sī id facit,
 * prūdēns est), a simple fact of the past (sī id fēcit, prūdēns fuit: a perfect or an imperfect), and the future more
 * vivid (sī id faciet, prūdēns erit; the first verb may be a future perfect), where English has a present after “if”.
 * Three have subjunctives: the future less vivid (sī id faciat, prūdēns sit: “should … would”), contrary to fact in the
 * present (sī id faceret, prūdēns esset: “were … would”) and in the past (sī id fēcisset, prūdēns fuisset: “had …
 * would have”). Mixed: a pluperfect subjunctive in the first half and an imperfect in the second, “if … had, … would now”.
 *
 * Quis, quid after sī, nisi and nē is “anyone, anything”: the ali- of aliquis falls away.
 *
 * Never here: sī with an indicative of a past tense beside a subjunctive; sīve, etsī, sīn, quod sī; num (chapter 40's
 * word: named once beside sī, nisi and nē, in no sentence); prūdēns (the book's example word, in no word list); eō (37),
 * fīō (36), a deponent verb (34); “if … would”, “were to”.
 *
 * The cards: the six kinds (IFS, four on a question) with their English signs; a form card (Latin); cards in plain words
 * with keys of their own. A question on the kind of a condition highlights its sī or nisi.
 * Tags: "subjunctive" and "passive subjunctive", "imperative", "passive", "perfect passive", "infinitive", "subject"
 * (the subject of a passive verb), "describes X", "after X". Words carry case keys (nom … voc, verb); no new job.
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* lemma (the headword of the vocabulary file) -> a short meaning; it never gives the job away. The older words
     say what the units of chapters 9 to 27 say. */
  var LEX = {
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

  /* (2.36) chapter 33's prompts */
  var IF_PROMPT = "What kind of condition is this?";
  /** the kind of an English condition */
  function IFEN(en) { return "“" + en + "” Which kind of condition?"; }
  /** half a condition in English */
  function HALF(la) { return "How does English say <i>" + la + "</i>?"; }
  /** a whole condition said in another kind */
  function AGAIN(la, how) { return "<i>" + la + "</i> Say it " + how + "."; }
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
      id: "c33-if", n: 1, title: "If … Then", notebook: "c33-if",
      blurb: "Sī opens a condition. Then we hear what follows.",
      briefing: [
        { mood: "wave",
          say: "“If you read, you learn.” One half is the condition, the other says what follows. This whole chapter lives on one small word: “if”." },
        { mood: "point",
          say: "The half with <i>sī</i>, “if”, is the condition; scholars say protasis. The other half is the conclusion, the apodosis." },
        { mood: "think", show: "recap",
          say: "<i>Nisi</i> has a “not” inside: “if … not”, or “unless”. <i>Nisi labōrant, nōn discunt</i>: “unless they work, they do not learn”." },
        { mood: "search", point: "notebook",
          say: "We begin with two present indicatives. Such an “if” claims nothing. It only says what goes with what. The chart is in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "sī: if" },
          { k: "verb", text: "nisi: if … not, unless" },
          { k: "verb", text: "the half with sī: condition, protasis" },
          { k: "verb", text: "the main half: conclusion, apodosis" },
          { k: "verb", text: "two present indicatives: a simple fact" }
        ]
      },
      questions: [
        { id: "c33-if-1", type: "choice", shuffle: true,
          prompt: MEANS("sī"),
          options: meanings([["maybe", "if"], ["thus", "so, thus"], ["moment", "when"], ["excuse", "although"]]), answer: "maybe",
          whyNot: {
            "thus": "“So, thus” is <i>sīc</i>, with a <b>c</b> at its end.",
            "moment": "“When” is <i>cum</i> or <i>ubi</i>. They say that it happens.",
            "excuse": "“Although” is <i>cum</i>, with a <i>tamen</i> near it."
          },
          clues: [
            { say: "It does not say how a thing is done.", eliminates: "thus" },
            { say: "It leaves open whether the thing happens at all.", eliminates: "moment" }
          ],
          why: "<i>Sī</i> is “if”. It opens the condition, and the main clause says what follows from it." },
        { id: "c33-if-2", type: "choice", shuffle: true,
          prompt: MEANS("nisi"),
          options: meanings([["lack", "if … not, unless"], ["even", "not even"], ["fear", "so that … not"], ["maybe", "if"]]), answer: "lack",
          whyNot: {
            "even": "“Not even” is <i>nē … quidem</i>, around a word.",
            "fear": "“So that … not” is <i>nē</i>, with a subjunctive.",
            "maybe": "“If” alone is <i>sī</i>. Look at the first two letters of <i>nisi</i>."
          },
          clues: [
            { say: "The word <i>sī</i> is hidden in it.", eliminates: "fear" },
            { say: "It begins with <b>ni-</b>, a small “no”.", eliminates: "maybe" }
          ],
          why: "<i>Nisi</i> is <i>sī</i> with a “not” in front: “if … not”. English often says “unless”." },
        { id: "c33-if-3", type: "choice", shuffle: true,
          prompt: "<i>Sī legunt, discunt.</i> What do we call the half <i>sī legunt</i>?",
          options: [
            { k: "protasis", label: "The condition", sub: "protasis" },
            { k: "apodosis", label: "The conclusion", sub: "apodosis" },
            { k: "aim", label: "A purpose clause", sub: "so that …" },
            { k: "asked", label: "An indirect question", sub: "what, who, why" }
          ], answer: "protasis",
          whyNot: {
            "apodosis": "The conclusion is the main clause: <i>discunt</i>.",
            "aim": "A purpose clause opens with <i>ut</i> or <i>nē</i>.",
            "asked": "Nobody asks or knows anything here."
          },
          clues: [
            { say: "It does not open with <i>ut</i>.", eliminates: "aim" },
            { say: "It cannot stand alone: “if they read” waits for more.", eliminates: "apodosis" }
          ],
          why: "The half with <i>sī</i> is the condition, in Greek the protasis: “if they read”." },
        { id: "c33-if-4", type: "choice", shuffle: true, gap: true,
          prompt: "“If the boy <u>is</u> good, the teacher is glad.”" + GAP_PROMPT,
          words: [SI(), n("puer", "nom", "puer"), pr("bonus", "nom", "bonus", "good"), T(P(v("est", "sum", "is"), ",")), n("magister", "nom", "magister"), P(v("gaudet", "gaudeō", "is glad"), ".")],
          translation: "If the boy <b>is</b> good, the teacher is glad.",
          options: forms(["est", "erat", "erit", "sunt"]), answer: "est",
          whyNot: {
            "erat": "<i>Erat</i> is “was”. The other half is a present.",
            "erit": "<i>Erit</i> is “will be”.",
            "sunt": "<i>Sunt</i> is “are”: more than one. The boy is one."
          },
          clues: [
            { say: "One boy: the verb is singular.", eliminates: "sunt" },
            { say: "<i>Gaudet</i> is happening now.", eliminates: "erat" }
          ],
          why: "A simple fact of the present: <i>est</i> in one half, <i>gaudet</i> in the other." },
        { id: "c33-if-5", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>If</u> they are silent, we hear.”" + WORD_PROMPT,
          words: [T(SI()), P(v("tacent", "taceō", "they are silent"), ","), P(v("audīmus", "audiō", "we hear"), ".")],
          translation: "<b>If</b> they are silent, we hear.",
          options: forms(["Sī", "Nisi", "Cum", "Sīc"]), answer: "Sī",
          whyNot: {
            "Nisi": "<i>Nisi</i> would turn it around: “unless they are silent”.",
            "Cum": "<i>Cum</i> is “when”. It says that they really are silent.",
            "Sīc": "<i>Sīc</i> is “so, thus”. It joins no two clauses."
          },
          clues: [
            { say: "The word has to join two clauses.", eliminates: "Sīc" },
            { say: "There is no “not” and no “unless” in the English.", eliminates: "Nisi" }
          ],
          why: "“If” is <i>sī</i>. It stands first in its half, and a comma closes that half." },
        { id: "c33-if-6", type: "sentence", shuffle: true,
          prompt: VERB_PROMPT,
          words: [SI(), n("puella", "nom", "puella"), T(P(vq("dormit", "dormiō", "sleep"), ",")), n("māter", "nom", "māter"), P(v("gaudet", "gaudeō", "is glad"), ".")],
          translation: "If the girl <b>is sleeping</b>, mother is glad.",
          options: meanings([["now", "is sleeping"], ["then", "was sleeping"], ["later", "will sleep"], ["maybe", "may sleep"]]), answer: "now",
          whyNot: {
            "then": "“Was sleeping” is <i>dormiēbat</i>, with <b>-bā-</b>.",
            "later": "“Will sleep” is <i>dormiet</i>, with an <b>-e-</b>.",
            "maybe": "“May sleep” is <i>dormiat</i>, with an <b>-a-</b>: a subjunctive."
          },
          clues: [
            { say: "A simple fact has no “may”.", eliminates: "maybe" },
            { say: "The sign <b>-bā-</b> is missing.", eliminates: "then" }
          ],
          why: "<i>Dormit</i> is a present indicative. After <i>sī</i> it means what it always means." },
        { id: "c33-if-7", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Unless</u> they work, they do not learn.”" + WORD_PROMPT,
          words: [T(NISI()), P(v("labōrant", "labōrō", "they work"), ","), NON(), P(v("discunt", "discō", "they learn"), ".")],
          translation: "<b>Unless</b> they work, they do not learn.",
          options: forms(["Nisi", "Sī", "Nē", "Numquam"]), answer: "Nisi",
          whyNot: {
            "Sī": "“If they work, they do not learn”? That says the opposite.",
            "Nē": "<i>Nē</i> needs a subjunctive. <i>Labōrant</i> is an indicative.",
            "Numquam": "<i>Numquam</i> is “never”. It opens no clause."
          },
          clues: [
            { say: "The word has to open a clause.", eliminates: "Numquam" },
            { say: "“Unless” is “if … not”: a “not” belongs in it.", eliminates: "Sī" }
          ],
          why: "“Unless they work” is “if they do not work”: <i>nisi labōrant</i>." },
        { id: "c33-if-8", type: "choice", shuffle: true,
          prompt: SAYS("Sī mē vocant, veniō."),
          options: meanings([["one", "If they call me, I come."], ["two", "If I call them, they come."], ["three", "Unless they call me, I come."], ["four", "They call me, and I come."]]), answer: "one",
          whyNot: {
            "two": "<i>Vocant</i> ends in <b>-nt</b>: they call. <i>Mē</i> is the one called.",
            "three": "“Unless” is <i>nisi</i>.",
            "four": "That tells two facts. <i>Sī</i> leaves the first one open."
          },
          clues: [
            { say: "<i>Mē</i> is an object: “me”.", eliminates: "two" },
            { say: "There is no “not” in <i>sī</i>.", eliminates: "three" }
          ],
          why: "<i>Sī mē vocant</i> is the condition, “if they call me”; <i>veniō</i> is the conclusion, “I come”." },
        { id: "c33-if-9", type: "choice", shuffle: true,
          prompt: "<i>Sī pāx est, valēmus.</i> Which part is the conclusion?",
          options: forms(["valēmus", "sī pāx est", "pāx est", "sī … valēmus"]), answer: "valēmus",
          whyNot: {
            "sī pāx est": "That is the whole condition: “if there is peace”.",
            "pāx est": "That is a piece of the condition, without its <i>sī</i>.",
            "sī … valēmus": "<i>Sī</i> belongs to <i>pāx est</i>. The comma shows it."
          },
          clues: [
            { say: "The conclusion has no <i>sī</i>.", eliminates: "sī pāx est" },
            { say: "Look at the other side of the comma.", eliminates: "pāx est" }
          ],
          why: "“Then we are well”: <i>valēmus</i> is the main clause, the conclusion or apodosis." },
        { id: "c33-if-10", type: "choice", shuffle: true, gap: true,
          prompt: "“We help, if we <u>can</u>.”" + GAP_PROMPT,
          words: [P(v("Iuvāmus", "iuvō", "we help"), ","), SI("sī"), T(P(v("possumus", "possum", "we can"), "."))],
          translation: "We help, if we <b>can</b>.",
          options: forms(["possumus", "possunt", "poterāmus", "posse"]), answer: "possumus",
          whyNot: {
            "possunt": "<i>Possunt</i> is “they can”.",
            "poterāmus": "<i>Poterāmus</i> is “we were able”: the past.",
            "posse": "An infinitive names no person. The clause needs “we”."
          },
          clues: [
            { say: "“We” ends in <b>-mus</b>.", eliminates: "possunt" },
            { say: "<i>Iuvāmus</i> is a present.", eliminates: "poterāmus" }
          ],
          why: "The condition may stand last. Its verb stays the same: <i>sī possumus</i>, “if we can”." },
        { id: "c33-if-11", type: "sentence", shuffle: true,
          prompt: "What does the highlighted word mean here?",
          words: [T(NISIQ()), n("rēx", "nom", "rēx"), P(v("iubet", "iubeō", "orders"), ","), NON(), P(v("pugnāmus", "pugnō", "we fight"), ".")],
          translation: "<b>Unless</b> the king orders it, we do not fight.",
          options: meanings([["lack", "unless"], ["maybe", "if"], ["except", "except"], ["cause", "because"]]), answer: "lack",
          whyNot: {
            "maybe": "“If” is <i>sī</i> alone. Here a “not” is in the word.",
            "except": "“Except” needs a “no one” or a “nothing” before it.",
            "cause": "“Because” is <i>quod</i>."
          },
          clues: [
            { say: "It gives no reason.", eliminates: "cause" },
            { say: "It opens a clause with a verb of its own, <i>iubet</i>.", eliminates: "except" }
          ],
          why: "<i>Nisi rēx iubet</i>: “if the king does not order it”, or shorter: “unless the king orders it”." },
        { id: "c33-if-12", type: "choice", shuffle: true, gap: true,
          prompt: "“If the soldiers <u>flee</u>, the leader is afraid.”" + GAP_PROMPT,
          words: [SI(), n("mīlitēs", "nom", "mīles"), T(P(v("fugiunt", "fugiō", "flee"), ",")), n("dux", "nom", "dux"), P(v("timet", "timeō", "is afraid"), ".")],
          translation: "If the soldiers <b>flee</b>, the leader is afraid.",
          options: forms(["fugiunt", "fugit", "fugient", "fugere"]), answer: "fugiunt",
          whyNot: {
            "fugit": "<i>Fugit</i> is one who flees. The soldiers are many.",
            "fugient": "<i>Fugient</i> is “will flee”. The leader is afraid now.",
            "fugere": "“To flee” names no one who does it."
          },
          clues: [
            { say: "The subject is <i>mīlitēs</i>: a plural.", eliminates: "fugit" },
            { say: "<i>Timet</i> is a present, and so is its partner.", eliminates: "fugient" }
          ],
          why: "<i>Mīlitēs</i> takes <b>-nt</b>. Present with present: <i>fugiunt</i> and <i>timet</i>." },
        { id: "c33-if-13", type: "sentence", shuffle: true,
          prompt: MOOD_PROMPT,
          words: [SI(), n("rēx", "nom", "rēx"), T(P(vq("dormit", "dormiō", "sleep"), ",")), n("servī", "nom", "servus"), P(v("rīdent", "rīdeō", "laugh"), ".")],
          translation: "If the king <b>is sleeping</b>, the slaves laugh.",
          options: moods(), answer: "ind",
          whyNot: {
            "imp": "An order to one is <i>dormī!</i>",
            "subj": "The subjunctive is <i>dormiat</i>, with an <b>-a-</b>.",
            "inf": "The infinitive is <i>dormīre</i>."
          },
          clues: [
            { say: "The ending <b>-t</b> names a person.", eliminates: "inf" },
            { say: "The sign <b>-a-</b> is missing.", eliminates: "subj" }
          ],
          why: "<i>Sī</i> does not force a subjunctive. A simple fact keeps the indicative: <i>dormit</i>." },
        { id: "c33-if-14", type: "choice", shuffle: true,
          prompt: LATIN("If mother calls, the boys come."),
          options: forms(["Sī māter vocat, puerī veniunt", "Sī mātrem vocant, puerī veniunt", "Nisi māter vocat, puerī veniunt", "Māter vocat, sī puerī veniunt"]), answer: "Sī māter vocat, puerī veniunt",
          whyNot: {
            "Sī mātrem vocant, puerī veniunt": "<i>Mātrem</i> is the one called. In the English she calls.",
            "Nisi māter vocat, puerī veniunt": "<i>Nisi</i> is “unless”.",
            "Māter vocat, sī puerī veniunt": "Here <i>sī</i> stands in the other half: “if the boys come”."
          },
          clues: [
            { say: "The one who calls is a subject: no <b>-em</b>.", eliminates: "Sī mātrem vocant, puerī veniunt" },
            { say: "“If” belongs to mother’s half.", eliminates: "Māter vocat, sī puerī veniunt" }
          ],
          why: "<i>Sī māter vocat</i> is the condition, and <i>puerī veniunt</i> is what follows." }
      ]
    },
    /* ============================ FILE 2 ============================ */
    {
      id: "c33-facts", n: 2, title: "Simple Facts", notebook: "c33-if",
      blurb: "If it is so, if it was so: two indicatives.",
      briefing: [
        { mood: "wave",
          say: "“If the boy ran, he fell.” Did he run? The sentence does not say. It only ties two facts together." },
        { mood: "point",
          say: "That is a simple fact, and Latin keeps the indicative in both halves: <i>Sī puer cucurrit, cecidit</i>." },
        { mood: "think", show: "recap",
          say: "Present stands with present, past with past. The past may be a perfect or an imperfect: <i>cucurrit</i>, <i>currēbat</i>." },
        { mood: "search",
          say: "Say in English just what the tense says: “runs” or “is running”, “ran” or “was running”. No “would” anywhere." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "simple fact: two indicatives" },
          { k: "verb", text: "present: if … does, … is" },
          { k: "verb", text: "past: if … did, … was" },
          { k: "verb", text: "the past: a perfect or an imperfect" }
        ]
      },
      questions: [
        { id: "c33-facts-1", type: "sentence", shuffle: true,
          prompt: IF_PROMPT,
          words: [T(SI()), n("puer", "nom", "puer"), P(v("cucurrit", "currō", "ran"), ","), P(v("cecidit", "cadō", "fell"), ".")],
          translation: "<b>If</b> the boy ran, he fell.",
          options: ifs(["sft", "sfn", "fmv", "cft"]), answer: "sft",
          whyNot: {
            "sfn": "<i>Cucurrit</i> and <i>cecidit</i> are perfects. The presents are <i>currit</i> and <i>cadit</i>.",
            "fmv": "A future would say <i>curret</i> and <i>cadet</i>.",
            "cft": "Contrary to fact takes subjunctives: <i>cucurrisset</i>, <i>cecidisset</i>."
          },
          clues: [
            { say: "Both verbs lie in the past.", eliminates: "sfn" },
            { say: "No <b>-isse-</b> stands in either verb.", eliminates: "cft" }
          ],
          why: "Two perfect indicatives: a simple fact of the past. If he ran, then he fell. We judge nothing." },
        { id: "c33-facts-2", type: "sentence", shuffle: true,
          prompt: IF_PROMPT,
          words: [T(SI()), BENE(), P(v("dormīmus", "dormiō", "we sleep"), ","), P(v("valēmus", "valeō", "we are well"), ".")],
          translation: "<b>If</b> we sleep well, we are well.",
          options: ifs(["sfn", "sft", "fmv", "flv"]), answer: "sfn",
          whyNot: {
            "sft": "The past would be <i>dormīvimus</i> and <i>valēbāmus</i>.",
            "fmv": "The future would be <i>dormiēmus</i> and <i>valēbimus</i>.",
            "flv": "“Should … would” takes subjunctives: <i>dormiāmus</i>, <i>valeāmus</i>."
          },
          clues: [
            { say: "Neither verb has a <b>-bi-</b>.", eliminates: "fmv" },
            { say: "Neither verb has an <b>-ā-</b> before its <b>-mus</b>.", eliminates: "flv" }
          ],
          why: "Two present indicatives: a simple fact of the present. It is true each time." },
        { id: "c33-facts-3", type: "sentence", shuffle: true,
          prompt: VERB_PROMPT,
          words: [SI(), n("hoc", "acc", "hic"), T(P(vq("dīxērunt", "dīcō", "say, tell"), ",")), P(v("errāvērunt", "errō", "they made a mistake"), ".")],
          translation: "If they <b>said</b> this, they made a mistake.",
          options: meanings([["then", "they said"], ["now", "they say"], ["later", "they will say"], ["unreal", "they would say"]]), answer: "then",
          whyNot: {
            "now": "“They say” is <i>dīcunt</i>.",
            "later": "“They will say” is <i>dīcent</i>, with an <b>-e-</b>.",
            "unreal": "“Would say” needs a subjunctive: <i>dīcerent</i>."
          },
          clues: [
            { say: "The stem is <i>dīx-</i>, the third part.", eliminates: "now" },
            { say: "The ending <b>-ērunt</b> belongs to a fact.", eliminates: "unreal" }
          ],
          why: "<i>Dīxērunt</i> is a perfect indicative: “they said”. Its partner <i>errāvērunt</i> is one too." },
        { id: "c33-facts-4", type: "choice", shuffle: true, gap: true,
          prompt: "“If the thief <u>saw</u> us, he fled.”" + GAP_PROMPT,
          words: [SI(), n("fūr", "nom", "fūr"), pr("nōs", "acc", "ego", "us"), T(P(v("vīdit", "videō", "saw"), ",")), P(v("fūgit", "fugiō", "fled"), ".")],
          translation: "If the thief <b>saw</b> us, he fled.",
          options: forms(["vīdit", "videt", "vidēbit", "videat"]), answer: "vīdit",
          whyNot: {
            "videt": "<i>Videt</i>, with a short <b>i</b>, is “sees”: now, not then.",
            "vidēbit": "<i>Vidēbit</i> is “will see”, with <b>-bi-</b>.",
            "videat": "<i>Videat</i> is a subjunctive. A simple fact has none."
          },
          clues: [
            { say: "“Saw” looks back.", eliminates: "vidēbit" },
            { say: "Its partner <i>fūgit</i> is a perfect, with a long <b>ū</b>.", eliminates: "videt" }
          ],
          why: "Past with past: <i>vīdit</i> and <i>fūgit</i>, two perfect indicatives." },
        { id: "c33-facts-5", type: "choice", shuffle: true,
          prompt: AGAIN("Sī rogant, dīcō.", "as a simple fact of the past"),
          options: forms(["Sī rogāvērunt, dīxī", "Sī rogābunt, dīcam", "Sī rogārent, dīcerem", "Sī rogent, dīcam"]), answer: "Sī rogāvērunt, dīxī",
          whyNot: {
            "Sī rogābunt, dīcam": "<i>Rogābunt</i> has <b>-bu-</b>: “they will ask”.",
            "Sī rogārent, dīcerem": "Two imperfect subjunctives: “if they were asking, I would tell”.",
            "Sī rogent, dīcam": "Two present subjunctives: “if they should ask, I would tell”."
          },
          clues: [
            { say: "A fact keeps the indicative.", eliminates: "Sī rogārent, dīcerem" },
            { say: "The past has no <b>-bu-</b>.", eliminates: "Sī rogābunt, dīcam" }
          ],
          why: "“If they asked, I told”: two perfects, <i>rogāvērunt</i> and <i>dīxī</i>." },
        { id: "c33-facts-6", type: "sentence", shuffle: true,
          prompt: VERB_PROMPT,
          words: [SI(), n("pater", "nom", "pater"), T(P(vq("labōrābat", "labōrō", "work"), ",")), P(v("gaudēbat", "gaudeō", "was glad"), ".")],
          translation: "If father <b>was working</b>, he was glad.",
          options: meanings([["then", "was working"], ["now", "is working"], ["later", "will work"], ["earlier", "had worked"]]), answer: "then",
          whyNot: {
            "now": "“Is working” is <i>labōrat</i>.",
            "later": "“Will work” is <i>labōrābit</i>, with <b>-bi-</b>.",
            "earlier": "“Had worked” is <i>labōrāverat</i>."
          },
          clues: [
            { say: "The sign is <b>-bā-</b>, not <b>-bi-</b>.", eliminates: "later" },
            { say: "It is no present: something stands between stem and ending.", eliminates: "now" }
          ],
          why: "The sign <b>-bā-</b> makes an imperfect. A simple fact of the past may use it in both halves." },
        { id: "c33-facts-7", type: "choice", shuffle: true,
          prompt: "Which mood do both verbs of a simple fact have?",
          options: moods(), answer: "ind",
          whyNot: {
            "imp": "An imperative gives an order. A fact gives none.",
            "subj": "The subjunctive is for what is only thought. That comes in later files.",
            "inf": "An infinitive has no person, so it cannot be the verb of a clause here."
          },
          clues: [
            { say: "No one is told to do anything.", eliminates: "imp" },
            { say: "Think of <i>est</i> and <i>gaudet</i>.", eliminates: "subj" }
          ],
          why: "Facts, even facts after an “if”, stand in the indicative." },
        { id: "c33-facts-8", type: "choice", shuffle: true, gap: true,
          prompt: "“If they were brave, they <u>conquered</u>.”" + GAP_PROMPT,
          words: [SI(), pr("fortēs", "nom", "fortis", "brave"), P(v("erant", "sum", "they were"), ","), T(P(v("vīcērunt", "vincō", "they conquered"), "."))],
          translation: "If they were brave, they <b>conquered</b>.",
          options: forms(["vīcērunt", "vincunt", "vincent", "vincerent"]), answer: "vīcērunt",
          whyNot: {
            "vincunt": "<i>Vincunt</i> is “they conquer”: the present.",
            "vincent": "<i>Vincent</i> is “they will conquer”.",
            "vincerent": "<i>Vincerent</i> is a subjunctive: “they would conquer”."
          },
          clues: [
            { say: "<i>Erant</i> is a past. So is its partner.", eliminates: "vincent" },
            { say: "No “would” stands in the English.", eliminates: "vincerent" }
          ],
          why: "An imperfect in one half, a perfect in the other: both are pasts of the indicative." },
        { id: "c33-facts-9", type: "choice", shuffle: true,
          prompt: "<i>Sī puer cucurrit, cecidit.</i> Did the boy run?",
          options: meanings([["open", "The sentence does not say."], ["surely", "Yes, he did."], ["never", "No, he did not."], ["soon", "Not yet, but he will."]]), answer: "open",
          whyNot: {
            "surely": "Take away the <i>sī</i>, and it would say so. With <i>sī</i> it stays open.",
            "never": "That would take subjunctives: <i>cucurrisset</i>, <i>cecidisset</i>.",
            "soon": "Both verbs are perfects. Nothing here looks forward."
          },
          clues: [
            { say: "The verbs are perfects.", eliminates: "soon" },
            { say: "The first word is “if”.", eliminates: "surely" }
          ],
          why: "A simple fact ties two things together and judges neither. That is its whole charm." },
        { id: "c33-facts-10", type: "sentence", shuffle: true,
          prompt: VERB_PROMPT,
          words: [SI(), S(n("fūr", "nom", "fūr")), T(P(ppv("captus est", "capiō", "take"), ",")), n("cīvēs", "nom", "cīvis"), P(v("rīsērunt", "rīdeō", "laughed"), ".")],
          translation: "If the thief <b>was caught</b>, the citizens laughed.",
          options: meanings([["then", "was caught"], ["now", "is being caught"], ["later", "will be caught"], ["doer", "caught"]]), answer: "then",
          whyNot: {
            "now": "“Is being caught” is one word: <i>capitur</i>.",
            "later": "“Will be caught” is <i>capiētur</i>.",
            "doer": "“Caught” someone is <i>cēpit</i>. Here the thief is caught."
          },
          clues: [
            { say: "The thief does nothing. Something is done to him.", eliminates: "doer" },
            { say: "Two words, a participle and <i>est</i>: that is no present.", eliminates: "now" }
          ],
          why: "<i>Captus est</i> is a perfect passive, “was caught”. In a simple fact it stands like any past." },
        { id: "c33-facts-11", type: "choice", shuffle: true, gap: true,
          prompt: "“If you (sg.) are silent, <u>I am silent</u>.”" + GAP_PROMPT,
          words: [SI(), pr("tū", "nom", "tū", "you (sg.)"), P(v("tacēs", "taceō", "you (sg.) are silent"), ","), pr("ego", "nom", "ego", "I"), T(P(v("taceō", "taceō", "I am silent"), "."))],
          translation: "If you (sg.) are silent, <b>I am silent</b>.",
          options: forms(["taceō", "tacēbō", "taceam", "tacuī"]), answer: "taceō",
          whyNot: {
            "tacēbō": "<i>Tacēbō</i> is “I will be silent”.",
            "taceam": "<i>Taceam</i> is a subjunctive. <i>Tacēs</i> is an indicative.",
            "tacuī": "<i>Tacuī</i> is “I was silent”: the past."
          },
          clues: [
            { say: "“Am” is now.", eliminates: "tacuī" },
            { say: "The sign <b>-bō</b> looks forward.", eliminates: "tacēbō" }
          ],
          why: "Present with present: <i>tacēs</i> and <i>taceō</i>. The pronouns set the two apart." },
        { id: "c33-facts-12", type: "sentence", shuffle: true,
          prompt: IF_PROMPT,
          words: [T(SI()), P(v("valēbam", "valeō", "I was well"), ","), n("librōs", "acc", "liber"), P(v("legēbam", "legō", "I used to read"), ".")],
          translation: "<b>If</b> I was well, I used to read books.",
          options: ifs(["sft", "sfn", "cfn", "fmv"]), answer: "sft",
          whyNot: {
            "sfn": "The presents are <i>valeō</i> and <i>legō</i>.",
            "cfn": "Imperfect, yes, but the indicative. The subjunctives are <i>valērem</i> and <i>legerem</i>.",
            "fmv": "The futures are <i>valēbō</i> and <i>legam</i>."
          },
          clues: [
            { say: "The sign <b>-bā-</b> belongs to the indicative alone.", eliminates: "cfn" },
            { say: "“Was” is no present.", eliminates: "sfn" }
          ],
          why: "Two imperfect indicatives. The tense is a past, the mood a fact: a simple fact of the past." },
        { id: "c33-facts-13", type: "choice", shuffle: true,
          prompt: SAYS("Sī vocāvī, vēnērunt."),
          options: meanings([["one", "If I called, they came."], ["two", "When I called, they came."], ["three", "If they called, I came."], ["four", "If I called, they would come."]]), answer: "one",
          whyNot: {
            "two": "“When” is <i>cum</i>. It says that the calling really happened.",
            "three": "<i>Vocāvī</i> is “I called”, and <b>-ērunt</b> is “they”.",
            "four": "“Would” needs subjunctives. These are plain perfects."
          },
          clues: [
            { say: "<i>Vēnērunt</i> is a fact: “they came”.", eliminates: "four" },
            { say: "The ending <b>-ī</b> is “I”.", eliminates: "three" }
          ],
          why: "<i>Vocāvī</i>, “I called”, and <i>vēnērunt</i>, “they came”: past with past." },
        { id: "c33-facts-14", type: "choice", shuffle: true,
          prompt: LATIN("If we stayed, we learned."),
          options: forms(["Sī mānsimus, didicimus", "Sī manēmus, discimus", "Sī manēbimus, discēmus", "Sī manērēmus, discerēmus"]), answer: "Sī mānsimus, didicimus",
          whyNot: {
            "Sī manēmus, discimus": "That is the present: “if we stay, we learn”.",
            "Sī manēbimus, discēmus": "That is the future: “we will learn”.",
            "Sī manērēmus, discerēmus": "Those are subjunctives: “if we were staying, we would learn”."
          },
          clues: [
            { say: "Look for two perfects: <i>māns-</i> and <i>didic-</i>.", eliminates: "Sī manēmus, discimus" },
            { say: "The past has no <b>-bi-</b>.", eliminates: "Sī manēbimus, discēmus" }
          ],
          why: "“Stayed” and “learned” are perfects: <i>mānsimus</i> and <i>didicimus</i>." }
      ]
    },
    /* ============================ FILE 3 ============================ */
    {
      id: "c33-will", n: 3, title: "If You Come, I Will Be Glad", notebook: "c33-if",
      blurb: "Future more vivid: a future in both halves.",
      briefing: [
        { mood: "wave",
          say: "“If you come, I will be glad.” Both halves lie in the future. English hides it in the first: it says “if you come”, never “if you will come”." },
        { mood: "point",
          say: "Latin hides nothing. It says the future twice: <i>Sī veniētis, gaudēbō</i>." },
        { mood: "think", show: "recap",
          say: "Scholars call this kind future more vivid: the speaker can almost see it happen." },
        { mood: "search",
          say: "The first verb may even be a future perfect: <i>sī vēneritis</i>. First the one, then the other. In English it is still “if you (pl.) come”." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "future more vivid: two future indicatives" },
          { k: "verb", text: "English: if … does, … will" },
          { k: "verb", text: "no “will” after “if” in English" },
          { k: "verb", text: "the first half may be a future perfect" }
        ]
      },
      questions: [
        { id: "c33-will-1", type: "choice", shuffle: true,
          prompt: HALF("sī venient"),
          options: meanings([["plain", "if they come"], ["twice", "if they will come"], ["then", "if they came"], ["unreal", "if they had come"]]), answer: "plain",
          whyNot: {
            "twice": "Word for word, yes. But English keeps “will” for the other half.",
            "then": "“If they came” looks back: <i>sī vēnērunt</i>.",
            "unreal": "“Had come” is <i>vēnissent</i>."
          },
          clues: [
            { say: "The sign <b>-e-</b> of <i>venient</i> looks forward.", eliminates: "then" },
            { say: "Say it aloud: “if it will rain, I will stay”? Nobody says that.", eliminates: "twice" }
          ],
          why: "<i>Venient</i> is a future, but after “if” English uses its present: “if they come”." },
        { id: "c33-will-2", type: "choice", shuffle: true, gap: true,
          prompt: "“If the boy <u>learns</u>, we will be glad.”" + GAP_PROMPT,
          words: [SI(), n("puer", "nom", "puer"), T(P(v("discet", "discō", "learns"), ",")), P(v("gaudēbimus", "gaudeō", "we will be glad"), ".")],
          translation: "If the boy <b>learns</b>, we will be glad.",
          options: forms(["discet", "discit", "didicit", "discat"]), answer: "discet",
          whyNot: {
            "discit": "<i>Discit</i> is a present. Its partner <i>gaudēbimus</i> is a future.",
            "didicit": "<i>Didicit</i> is “learned”: the past.",
            "discat": "<i>Discat</i> is a subjunctive: “if the boy should learn”."
          },
          clues: [
            { say: "<i>Gaudēbimus</i> looks forward. So does its partner.", eliminates: "didicit" },
            { say: "The English says “will”, not “would”.", eliminates: "discat" }
          ],
          why: "“Learns” means a learning still to come. Latin says so: <i>discet</i>, a future." },
        { id: "c33-will-3", type: "choice", shuffle: true, gap: true,
          prompt: "“If they read, they <u>will learn</u>.”" + GAP_PROMPT,
          words: [SI(), P(v("legent", "legō", "they read"), ","), T(P(v("discent", "discō", "they will learn"), "."))],
          translation: "If they read, they <b>will learn</b>.",
          options: forms(["discent", "discunt", "discant", "discerent"]), answer: "discent",
          whyNot: {
            "discunt": "<i>Discunt</i> is “they learn”: the present.",
            "discant": "<i>Discant</i> is a present subjunctive: “they would learn”.",
            "discerent": "<i>Discerent</i> is an imperfect subjunctive: “they would learn”, but they do not read."
          },
          clues: [
            { say: "“Will” is a future, not a present.", eliminates: "discunt" },
            { say: "The infinitive hides in one of the cards. That one is no future.", eliminates: "discerent" }
          ],
          why: "<i>Legent</i> and <i>discent</i>: the <b>-e-</b> of the third conjugation’s future in both." },
        { id: "c33-will-4", type: "sentence", shuffle: true,
          prompt: IF_PROMPT,
          words: [T(SI()), n("mātrem", "acc", "māter"), P(v("vidēbimus", "videō", "we see"), ","), P(v("gaudēbimus", "gaudeō", "we will be glad"), ".")],
          translation: "<b>If</b> we see mother, we will be glad.",
          options: ifs(["fmv", "sfn", "flv", "sft"]), answer: "fmv",
          whyNot: {
            "sfn": "The presents are <i>vidēmus</i> and <i>gaudēmus</i>.",
            "flv": "“Should … would” takes <i>videāmus</i> and <i>gaudeāmus</i>.",
            "sft": "The past has no <b>-bi-</b>."
          },
          clues: [
            { say: "The sign <b>-bi-</b> stands in both verbs.", eliminates: "sfn" },
            { say: "“Will” is in the English, not “would”.", eliminates: "flv" }
          ],
          why: "Two futures of the indicative, <b>-bi-</b> and <b>-bi-</b>: the future more vivid condition." },
        { id: "c33-will-5", type: "sentence", shuffle: true,
          prompt: VERB_PROMPT,
          words: [SI(), n("hoc", "acc", "hic"), T(P(vq("fēceritis", "faciō", "make, do"), ",")), P(v("errābitis", "errō", "you (pl.) will make a mistake"), ".")],
          translation: "If you (pl.) <b>do</b> this, you will make a mistake.",
          options: meanings([["plain", "do"], ["then", "did"], ["unreal", "had done"], ["could", "would do"]]), answer: "plain",
          whyNot: {
            "then": "“Did” is <i>fēcistis</i>. Here <b>-eri-</b> stands inside.",
            "unreal": "“Had done” is <i>fēcissētis</i>, with <b>-isse-</b>.",
            "could": "“Would do” is <i>facerētis</i> or <i>faciātis</i>."
          },
          clues: [
            { say: "The sign <b>-isse-</b> is missing.", eliminates: "unreal" },
            { say: "<i>Errābitis</i> looks forward. So does its partner.", eliminates: "then" }
          ],
          why: "<i>Fēceritis</i> is a future perfect: first the deed, then the mistake. English says “if you (pl.) do”." },
        { id: "c33-will-6", type: "choice", shuffle: true,
          prompt: SAYS("Sī rogābunt, dīcam."),
          options: meanings([["one", "If they ask, I will tell."], ["two", "If they asked, I told."], ["three", "If I ask, they will tell."], ["four", "Unless they ask, I will tell."]]), answer: "one",
          whyNot: {
            "two": "<i>Rogābunt</i> has <b>-bu-</b>: a future, not a past.",
            "three": "<b>-nt</b> is “they”: they ask. <i>Dīcam</i> is “I”.",
            "four": "“Unless” is <i>nisi</i>."
          },
          clues: [
            { say: "The sign <b>-bu-</b> looks forward.", eliminates: "two" },
            { say: "<i>Sī</i> has no “not” in it.", eliminates: "four" }
          ],
          why: "Word for word “if they will ask, I will tell”. English drops the first “will”." },
        { id: "c33-will-7", type: "choice", shuffle: true,
          prompt: AGAIN("Sī manent, gaudeō.", "of the future, vividly"),
          options: forms(["Sī manēbunt, gaudēbō", "Sī maneant, gaudeam", "Sī mānsērunt, gaudēbam", "Sī manērent, gaudērem"]), answer: "Sī manēbunt, gaudēbō",
          whyNot: {
            "Sī maneant, gaudeam": "That is the paler future: “if they should stay, I would be glad”.",
            "Sī mānsērunt, gaudēbam": "Those are two pasts: “if they stayed, I was glad”.",
            "Sī manērent, gaudērem": "“If they were staying, I would be glad”: but they are not."
          },
          clues: [
            { say: "Look for two indicatives.", eliminates: "Sī maneant, gaudeam" },
            { say: "The infinitives <i>manēre</i> and <i>gaudēre</i> must not show.", eliminates: "Sī manērent, gaudērem" }
          ],
          why: "“If they stay, I will be glad”: <b>-bu-</b> in one half, <b>-bō</b> in the other." },
        { id: "c33-will-8", type: "choice", shuffle: true, gap: true,
          prompt: "“If I <u>can</u>, I will help father.”" + GAP_PROMPT,
          words: [SI(), T(P(v("poterō", "possum", "I can"), ",")), n("patrem", "acc", "pater"), P(v("iuvābō", "iuvō", "I will help"), ".")],
          translation: "If I <b>can</b>, I will help father.",
          options: forms(["poterō", "possum", "poteram", "possem"]), answer: "poterō",
          whyNot: {
            "possum": "<i>Possum</i> is a present. The helping still lies in the future.",
            "poteram": "<i>Poteram</i> is “I was able”: the past.",
            "possem": "<i>Possem</i> is a subjunctive: “if I were able”."
          },
          clues: [
            { say: "<i>Iuvābō</i> is an indicative. So is its partner.", eliminates: "possem" },
            { say: "Nothing in the English looks back.", eliminates: "poteram" }
          ],
          why: "The future of <i>possum</i> is <i>poterō</i>. English says “if I can” all the same." },
        { id: "c33-will-9", type: "choice", shuffle: true, gap: true,
          prompt: "“If they <u>are</u> brave, they will conquer.”" + GAP_PROMPT,
          words: [SI(), pr("fortēs", "nom", "fortis", "brave"), T(P(v("erunt", "sum", "they are"), ",")), P(v("vincent", "vincō", "they will conquer"), ".")],
          translation: "If they <b>are</b> brave, they will conquer.",
          options: forms(["erunt", "sunt", "erant", "essent"]), answer: "erunt",
          whyNot: {
            "sunt": "<i>Sunt</i> is a present. <i>Vincent</i> wants a future beside it.",
            "erant": "<i>Erant</i> is “they were”.",
            "essent": "<i>Essent</i> is a subjunctive: “if they were brave”, but they are not."
          },
          clues: [
            { say: "The English says “will”, so the mood is the indicative.", eliminates: "essent" },
            { say: "“Are” is no past.", eliminates: "erant" }
          ],
          why: "<i>Erunt</i>, “they will be”, stands beside <i>vincent</i>. English says “if they are”." },
        { id: "c33-will-10", type: "choice", shuffle: true, gap: true,
          prompt: "“Unless they flee, they <u>will be caught</u>.”" + GAP_PROMPT,
          words: [NISI(), P(v("fugient", "fugiō", "they flee"), ","), T(P(pv("capientur", "capiō", "they will be caught"), "."))],
          translation: "Unless they flee, they <b>will be caught</b>.",
          options: forms(["capientur", "capiuntur", "capient", "capiantur"]), answer: "capientur",
          whyNot: {
            "capiuntur": "<i>Capiuntur</i> is “they are being caught”: the present.",
            "capient": "<i>Capient</i> is active: “they will catch”.",
            "capiantur": "<i>Capiantur</i> is a subjunctive, with an <b>-a-</b>."
          },
          clues: [
            { say: "They do not catch anyone. They get caught.", eliminates: "capient" },
            { say: "The future of this verb has an <b>-e-</b>.", eliminates: "capiuntur" }
          ],
          why: "Future with future: <i>fugient</i>, and in the passive <i>capientur</i>, with <b>-ntur</b>." },
        { id: "c33-will-11", type: "choice", shuffle: true,
          prompt: "Why does Latin say <i>veniēs</i>, a future, in <i>sī veniēs</i>?",
          options: meanings([["yet", "The coming is still to happen."], ["wish", "It is only a wish."], ["done", "It has already happened."], ["polite", "It is a polite order."]]), answer: "yet",
          whyNot: {
            "wish": "A wish would take a subjunctive: <i>veniās</i>.",
            "done": "Then it would be a perfect: <i>vēnistī</i>.",
            "polite": "An order is <i>venī!</i> No “if” goes with it."
          },
          clues: [
            { say: "It is an indicative.", eliminates: "wish" },
            { say: "Nobody has come so far.", eliminates: "done" }
          ],
          why: "Latin is exact: both the coming and what follows are future, so both verbs are." },
        { id: "c33-will-12", type: "sentence", shuffle: true,
          prompt: MOOD_PROMPT,
          words: [SI(), n("poētam", "acc", "poēta"), T(P(v("rogābis", "rogō", "ask"), ",")), P(v("audiēs", "audiō", "you (sg.) will hear"), ".")],
          translation: "If you (sg.) <b>ask</b> the poet, you will hear.",
          options: moods(), answer: "ind",
          whyNot: {
            "imp": "An order would be <i>rogā!</i>",
            "subj": "The subjunctives are <i>rogēs</i> and <i>rogārēs</i>.",
            "inf": "The infinitive is <i>rogāre</i>."
          },
          clues: [
            { say: "The sign <b>-bi-</b> belongs to one mood alone.", eliminates: "subj" },
            { say: "It ends in <b>-s</b>, a person.", eliminates: "inf" }
          ],
          why: "The future lives in the indicative alone. <i>Rogābis</i>: <b>-bi-</b> and <b>-s</b>." },
        { id: "c33-will-13", type: "choice", shuffle: true,
          prompt: LATIN("If you (pl.) come, we will dine."),
          options: forms(["Sī veniētis, cēnābimus", "Sī venītis, cēnāmus", "Sī veniēs, cēnābimus", "Sī veniātis, cēnēmus"]), answer: "Sī veniētis, cēnābimus",
          whyNot: {
            "Sī venītis, cēnāmus": "Two presents: “if you (pl.) come, we dine”, each time.",
            "Sī veniēs, cēnābimus": "<i>Veniēs</i> is “you (sg.)”. Here more than one is asked.",
            "Sī veniātis, cēnēmus": "Two subjunctives: “if you (pl.) should come, we would dine”."
          },
          clues: [
            { say: "“You (pl.)” ends in <b>-tis</b>.", eliminates: "Sī veniēs, cēnābimus" },
            { say: "“We will” needs <b>-bi-</b> in <i>cēnō</i>.", eliminates: "Sī venītis, cēnāmus" }
          ],
          why: "Two futures: <i>veniētis</i> with <b>-ē-</b>, <i>cēnābimus</i> with <b>-bi-</b>." },
        { id: "c33-will-14", type: "choice", shuffle: true,
          prompt: IFEN("If they run, they will fall."),
          options: ifs(["fmv", "sfn", "flv", "cfn"]), answer: "fmv",
          whyNot: {
            "sfn": "A simple fact of the present says “if they run, they fall”.",
            "flv": "That kind says “if they should run, they would fall”.",
            "cfn": "That kind says “if they were running, they would fall”."
          },
          clues: [
            { say: "There is no “would” in it.", eliminates: "cfn" },
            { say: "“They will fall” is no present.", eliminates: "sfn" }
          ],
          why: "“If … does, … will”: the future more vivid. In Latin <i>sī current, cadent</i>." }
      ]
    },
    /* ============================ FILE 4 ============================ */
    {
      id: "c33-should", n: 4, title: "Should and Would", notebook: "c33-if",
      blurb: "Future less vivid: two present subjunctives.",
      briefing: [
        { mood: "wave",
          say: "“If you should come, I would be glad.” Hear how careful that is? You may come, you may not. The picture is paler." },
        { mood: "point",
          say: "Latin paints it with two present subjunctives: <i>Sī veniātis, gaudeam</i>." },
        { mood: "think", show: "recap",
          say: "It is called future less vivid. Its English sign is <b>should … would</b>." },
        { mood: "search",
          say: "Hold it against its brother: <i>sī veniētis</i> is “if you (pl.) come”, <i>sī veniātis</i> “if you (pl.) should come”. One vowel decides." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "future less vivid: two present subjunctives" },
          { k: "verb", text: "English: if … should, … would" },
          { k: "verb", text: "it may happen, or it may not" },
          { k: "verb", text: "vocat, it is so; vocet, it may be" }
        ]
      },
      questions: [
        { id: "c33-should-1", type: "choice", shuffle: true,
          prompt: HALF("sī veniant"),
          options: meanings([["pale", "if they should come"], ["plain", "if they come"], ["then", "if they came"], ["unreal", "if they had come"]]), answer: "pale",
          whyNot: {
            "plain": "“If they come” is <i>sī veniunt</i>, or <i>sī venient</i> of the future.",
            "then": "“If they came” is a fact of the past: <i>sī vēnērunt</i>.",
            "unreal": "“If they had come” is <i>sī vēnissent</i>."
          },
          clues: [
            { say: "The stem is <i>ven-</i>, with a short <b>e</b>: no past.", eliminates: "then" },
            { say: "The <b>-a-</b> before <b>-nt</b> makes a subjunctive.", eliminates: "plain" }
          ],
          why: "<i>Veniant</i> is a present subjunctive. After <i>sī</i> English says “should”: maybe, maybe not." },
        { id: "c33-should-2", type: "choice", shuffle: true, gap: true,
          prompt: "“If the king <u>should ask</u>, we would tell him.”" + GAP_PROMPT,
          words: [SI(), n("rēx", "nom", "rēx"), T(P(sv("roget", "rogō", "should ask"), ",")), pr("eī", "dat", "is", "him"), P(sv("dīcāmus", "dīcō", "we would tell"), ".")],
          translation: "If the king <b>should ask</b>, we would tell him.",
          options: forms(["roget", "rogat", "rogābit", "rogāret"]), answer: "roget",
          whyNot: {
            "rogat": "<i>Rogat</i> is an indicative: “if the king asks”.",
            "rogābit": "<i>Rogābit</i> is a future: its partner would be <i>dīcēmus</i>.",
            "rogāret": "<i>Rogāret</i> is imperfect: “if the king were asking”."
          },
          clues: [
            { say: "The sign <b>-bi-</b> is never a subjunctive.", eliminates: "rogābit" },
            { say: "The infinitive hides in one card. That one runs against the facts.", eliminates: "rogāret" }
          ],
          why: "<i>Rogō</i> turns its <b>-a-</b> to <b>-e-</b>: <i>roget</i>. It pairs with <i>dīcāmus</i>, both present subjunctives." },
        { id: "c33-should-3", type: "choice", shuffle: true, gap: true,
          prompt: "“If mother should sleep, we <u>would be silent</u>.”" + GAP_PROMPT,
          words: [SI(), n("māter", "nom", "māter"), P(sv("dormiat", "dormiō", "should sleep"), ","), T(P(sv("taceāmus", "taceō", "we would be silent"), "."))],
          translation: "If mother should sleep, we <b>would be silent</b>.",
          options: forms(["taceāmus", "tacēmus", "tacēbimus", "tacērēmus"]), answer: "taceāmus",
          whyNot: {
            "tacēmus": "<i>Tacēmus</i> is a fact: “we are silent”.",
            "tacēbimus": "<i>Tacēbimus</i> is “we will be silent”.",
            "tacērēmus": "Its partner would be <i>dormīret</i>: “if mother were sleeping”."
          },
          clues: [
            { say: "“Would” is no “will”.", eliminates: "tacēbimus" },
            { say: "<i>Dormiat</i> is a present subjunctive. Match its tense.", eliminates: "tacērēmus" }
          ],
          why: "<i>Dormiat</i> and <i>taceāmus</i>: a present subjunctive on each side of the comma." },
        { id: "c33-should-4", type: "sentence", shuffle: true,
          prompt: IF_PROMPT,
          words: [T(SI()), n("pater", "nom", "pater"), n("hoc", "acc", "hic"), P(sv("videat", "videō", "should see"), ","), P(sv("rīdeat", "rīdeō", "would laugh"), ".")],
          translation: "<b>If</b> father should see this, he would laugh.",
          options: ifs(["flv", "sfn", "fmv", "cfn"]), answer: "flv",
          whyNot: {
            "sfn": "The facts are <i>videt</i> and <i>rīdet</i>.",
            "fmv": "The futures are <i>vidēbit</i> and <i>rīdēbit</i>.",
            "cfn": "That takes the imperfect: <i>vidēret</i> and <i>rīdēret</i>."
          },
          clues: [
            { say: "No infinitive hides in the verbs.", eliminates: "cfn" },
            { say: "Both verbs have <b>-ea-</b>: that is no indicative.", eliminates: "sfn" }
          ],
          why: "<i>Videat</i> and <i>rīdeat</i>, two present subjunctives: “should … would”, the future less vivid." },
        { id: "c33-should-5", type: "sentence", shuffle: true,
          prompt: VERB_PROMPT,
          words: [SI(), n("puer", "nom", "puer"), P(sv("erret", "errō", "should make a mistake"), ","), pr("eum", "acc", "is", "him"), T(P(vq("moneāmus", "moneō", "warn, advise", "subjunctive"), "."))],
          translation: "If the boy should err, we <b>would warn</b> him.",
          options: meanings([["pale", "we would warn"], ["plain", "we warn"], ["later", "we will warn"], ["then", "we warned"]]), answer: "pale",
          whyNot: {
            "plain": "“We warn” is <i>monēmus</i>.",
            "later": "“We will warn” is <i>monēbimus</i>.",
            "then": "“We warned” is <i>monuimus</i>."
          },
          clues: [
            { say: "The stem is <i>mone-</i>: no perfect.", eliminates: "then" },
            { say: "There is no <b>-bi-</b> in it.", eliminates: "later" }
          ],
          why: "<i>Moneāmus</i> has the <b>-eā-</b> of the subjunctive. In the conclusion English says “would”." },
        { id: "c33-should-6", type: "sentence", shuffle: true,
          prompt: MOOD_PROMPT,
          words: [SI(), n("hostis", "nom", "hostis"), T(P(vq("veniat", "veniō", "come", "subjunctive"), ",")), P(sv("pugnēmus", "pugnō", "we would fight"), ".")],
          translation: "If the enemy <b>should come</b>, we would fight.",
          options: moods(), answer: "subj",
          whyNot: {
            "ind": "The indicatives are <i>venit</i> and <i>veniet</i>.",
            "imp": "The orders are <i>venī!</i> and <i>venīte!</i>",
            "inf": "The infinitive is <i>venīre</i>."
          },
          clues: [
            { say: "The ending <b>-t</b> names a person.", eliminates: "inf" },
            { say: "It gives no order.", eliminates: "imp" }
          ],
          why: "<b>-iat</b> is the subjunctive of the fourth conjugation. The coming is only thought of." },
        { id: "c33-should-7", type: "choice", shuffle: true,
          prompt: AGAIN("Sī manēbunt, vincēmus.", "with “should … would”"),
          options: forms(["Sī maneant, vincāmus", "Sī manērent, vincerēmus", "Sī manent, vincimus", "Sī mānsissent, vīcissēmus"]), answer: "Sī maneant, vincāmus",
          whyNot: {
            "Sī manērent, vincerēmus": "Those are imperfects: “if they were staying”.",
            "Sī manent, vincimus": "Those are facts: “if they stay, we conquer”.",
            "Sī mānsissent, vīcissēmus": "Those are pluperfects: “if they had stayed”."
          },
          clues: [
            { say: "No “had” is wanted.", eliminates: "Sī mānsissent, vīcissēmus" },
            { say: "“Should” is no plain fact.", eliminates: "Sī manent, vincimus" }
          ],
          why: "“If they should stay, we would conquer”: two present subjunctives, <i>maneant</i> and <i>vincāmus</i>." },
        { id: "c33-should-8", type: "choice", shuffle: true, gap: true,
          prompt: "“If I <u>should be</u> rich, I would help.”" + GAP_PROMPT,
          words: [SI(), pr("dīves", "nom", "dīves", "rich"), T(P(sv("sim", "sum", "I should be"), ",")), P(sv("iuvem", "iuvō", "I would help"), ".")],
          translation: "If I <b>should be</b> rich, I would help.",
          options: forms(["sim", "sum", "erō", "essem"]), answer: "sim",
          whyNot: {
            "sum": "<i>Sum</i> is a fact: “if I am rich”.",
            "erō": "<i>Erō</i> is a future: “I will help” would follow.",
            "essem": "<i>Essem</i> is imperfect: “if I were rich”, but I am not."
          },
          clues: [
            { say: "<i>Iuvem</i> is a subjunctive. So is its partner.", eliminates: "sum" },
            { say: "“Should be” is still possible.", eliminates: "essem" }
          ],
          why: "<i>Sum</i> has <i>sim</i> in the present subjunctive. It pairs with <i>iuvem</i>." },
        { id: "c33-should-9", type: "choice", shuffle: true, gap: true,
          prompt: "“If they <u>should be able</u>, they would stay.”" + GAP_PROMPT,
          words: [SI(), T(P(sv("possint", "possum", "they should be able"), ",")), P(sv("maneant", "(re)maneō", "they would stay"), ".")],
          translation: "If they <b>should be able</b>, they would stay.",
          options: forms(["possint", "possunt", "poterunt", "possent"]), answer: "possint",
          whyNot: {
            "possunt": "<i>Possunt</i> is a fact: “if they are able”.",
            "poterunt": "<i>Poterunt</i> is a future of the indicative.",
            "possent": "<i>Possent</i> pairs with <i>manērent</i>."
          },
          clues: [
            { say: "<i>Maneant</i> is a present subjunctive.", eliminates: "possent" },
            { say: "Look for the vowel of <i>sim</i>, <i>sit</i>, <i>sint</i>.", eliminates: "possunt" }
          ],
          why: "<i>Possum</i> goes like <i>sum</i>: <i>possint</i>, as <i>sint</i>. Beside it stands <i>maneant</i>." },
        { id: "c33-should-10", type: "choice", shuffle: true,
          prompt: LATIN("If they should call, we would come."),
          options: forms(["Sī vocent, veniāmus", "Sī vocant, venīmus", "Sī vocābunt, veniēmus", "Sī vocārent, venīrēmus"]), answer: "Sī vocent, veniāmus",
          whyNot: {
            "Sī vocant, venīmus": "Two facts: “if they call, we come”.",
            "Sī vocābunt, veniēmus": "Two futures: “if they call, we will come”.",
            "Sī vocārent, venīrēmus": "Two imperfects: “if they were calling, we would come”."
          },
          clues: [
            { say: "“Should” is no plain “call”.", eliminates: "Sī vocant, venīmus" },
            { say: "No infinitive may hide in the verbs.", eliminates: "Sī vocārent, venīrēmus" }
          ],
          why: "<i>Vocent</i> with <b>-e-</b>, <i>veniāmus</i> with <b>-ā-</b>: two present subjunctives." },
        { id: "c33-should-11", type: "choice", shuffle: true,
          prompt: "<i>Sī puer veniat, gaudeam.</i> What do I think of the coming?",
          options: meanings([["pale", "It may happen, or it may not."], ["surely", "It is sure to happen."], ["never", "It is not happening."], ["done", "It is over already."]]), answer: "pale",
          whyNot: {
            "surely": "Then I would say <i>veniet</i>.",
            "never": "Then I would say <i>venīret</i>, against the facts.",
            "done": "Then I would say <i>vēnit</i>, with a long <b>ē</b>."
          },
          clues: [
            { say: "It lies in the future, not in the past.", eliminates: "done" },
            { say: "I am too careful to promise it.", eliminates: "surely" }
          ],
          why: "The present subjunctive leaves it open and a little doubtful: “if the boy should come”." },
        { id: "c33-should-12", type: "choice", shuffle: true,
          prompt: SAYS("Sī veniam, currant."),
          options: meanings([["one", "If I should come, they would run."], ["two", "If I come, they will run."], ["three", "If I came, they ran."], ["four", "If they should come, I would run."]]), answer: "one",
          whyNot: {
            "two": "“They will run” would be <i>current</i>, with <b>-e-</b>.",
            "three": "“They ran” would be <i>cucurrērunt</i>. Nothing here looks back.",
            "four": "<i>Veniam</i> is “I”, <i>currant</i> is “they”."
          },
          clues: [
            { say: "Nothing has happened yet.", eliminates: "three" },
            { say: "<i>Currant</i> has <b>-a-</b>: no indicative.", eliminates: "two" }
          ],
          why: "<i>Currant</i> is a present subjunctive. So <i>veniam</i> is one too, and no future: “should … would”." },
        { id: "c33-should-13", type: "choice", shuffle: true,
          prompt: IFEN("If mother should read this, she would laugh."),
          options: ifs(["flv", "fmv", "cfn", "cft"]), answer: "flv",
          whyNot: {
            "fmv": "That kind says “if mother reads this, she will laugh”.",
            "cfn": "That kind says “if mother were reading this”.",
            "cft": "That kind says “if mother had read this”."
          },
          clues: [
            { say: "It says “would”, not “will”.", eliminates: "fmv" },
            { say: "There is no “had” in it.", eliminates: "cft" }
          ],
          why: "“Should … would”: the future less vivid. In Latin <i>sī legat, rīdeat</i>." },
        { id: "c33-should-14", type: "choice", shuffle: true, gap: true,
          prompt: "“Unless they <u>should ask</u> me, I would be silent.”" + GAP_PROMPT,
          words: [NISI(), pr("mē", "acc", "ego", "me"), T(P(sv("rogent", "rogō", "they should ask"), ",")), P(sv("taceam", "taceō", "I would be silent"), ".")],
          translation: "Unless they <b>should ask</b> me, I would be silent.",
          options: forms(["rogent", "rogant", "rogābunt", "rogārent"]), answer: "rogent",
          whyNot: {
            "rogant": "<i>Rogant</i> is a fact: “unless they ask”.",
            "rogābunt": "<i>Rogābunt</i> is a future. Its partner would be <i>tacēbō</i>.",
            "rogārent": "<i>Rogārent</i> is imperfect. Its partner would be <i>tacērem</i>."
          },
          clues: [
            { say: "<i>Taceam</i> is a present subjunctive.", eliminates: "rogārent" },
            { say: "The sign <b>-bu-</b> makes a fact of the future.", eliminates: "rogābunt" }
          ],
          why: "<i>Nisi</i> changes nothing: the verbs are still two present subjunctives, <i>rogent</i> and <i>taceam</i>." }
      ]
    },
    /* ============================ FILE 5 ============================ */
    {
      id: "c33-were", n: 5, title: "If It Were So", notebook: "c33-if",
      blurb: "Contrary to fact, now: imperfect subjunctives.",
      briefing: [
        { mood: "wave",
          say: "“If I were rich, I would help you.” Am I rich? No! The speaker paints a picture that is false at this moment." },
        { mood: "point",
          say: "Latin takes the imperfect subjunctive twice: <i>Sī dīves essem, tē iuvārem</i>. Look for the infinitive inside." },
        { mood: "think", show: "recap",
          say: "Its name is contrary to fact, present. Its English sign is <b>were … would</b>." },
        { mood: "search",
          say: "The name of the tense misleads: an imperfect, and yet it speaks of now. The form sounds past, the thought is present." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "contrary to fact now: imperfect subjunctives" },
          { k: "verb", text: "English: if … were, … would" },
          { k: "verb", text: "it is not so, and the speaker knows it" },
          { k: "verb", text: "essem, vocārem: the infinitive and an ending" }
        ]
      },
      questions: [
        { id: "c33-were-1", type: "choice", shuffle: true,
          prompt: HALF("sī venīrent"),
          options: meanings([["unreal", "if they were coming"], ["pale", "if they should come"], ["then", "when they were coming"], ["past", "if they had come"]]), answer: "unreal",
          whyNot: {
            "pale": "“If they should come” is <i>sī veniant</i>.",
            "then": "“When” is <i>cum</i>. And here nobody comes at all.",
            "past": "“If they had come” is <i>sī vēnissent</i>, with <b>-isse-</b>."
          },
          clues: [
            { say: "The infinitive <i>venīre</i> hides in it.", eliminates: "past" },
            { say: "<i>Sī</i> is “if”.", eliminates: "then" }
          ],
          why: "<i>Venīre</i> and <b>-nt</b>: imperfect subjunctive. “If they were coming”, but they are not." },
        { id: "c33-were-2", type: "choice", shuffle: true,
          prompt: "<i>Sī dīves essem, tē iuvārem.</i> Am I rich?",
          options: meanings([["unreal", "No. I only imagine it."], ["yes", "Yes. I say so."], ["was", "I was rich once."], ["maybe", "Perhaps. I leave it open."]]), answer: "unreal",
          whyNot: {
            "yes": "A fact would be <i>sī dīves sum, tē iuvō</i>.",
            "was": "<i>Essem</i> does not look back. “I was rich” is <i>dīves eram</i>.",
            "maybe": "That would be <i>sī dīves sim, tē iuvem</i>."
          },
          clues: [
            { say: "<i>Essem</i> is no indicative.", eliminates: "yes" },
            { say: "The helping would happen now, not long ago.", eliminates: "was" }
          ],
          why: "Two imperfect subjunctives paint what is not so: “if I were rich, I would help you (sg.)”." },
        { id: "c33-were-3", type: "choice", shuffle: true, gap: true,
          prompt: "“If I <u>were</u> king, I would sleep.”" + GAP_PROMPT,
          words: [SI(), n("rēx", "nom", "rēx"), T(P(sv("essem", "sum", "I were"), ",")), P(sv("dormīrem", "dormiō", "I would sleep"), ".")],
          translation: "If I <b>were</b> king, I would sleep.",
          options: forms(["essem", "eram", "sim", "erō"]), answer: "essem",
          whyNot: {
            "eram": "<i>Eram</i> is “I was”: a fact of the past.",
            "sim": "<i>Sim</i> is “I should be”. Its partner is <i>dormiam</i>.",
            "erō": "<i>Erō</i> is “I will be”: a future."
          },
          clues: [
            { say: "<i>Dormīrem</i> holds an infinitive. So does its partner.", eliminates: "sim" },
            { say: "“Were” is no plain “was”.", eliminates: "eram" }
          ],
          why: "<i>Esse</i> and <b>-m</b> make <i>essem</i>, “I were”. It pairs with <i>dormīrem</i>." },
        { id: "c33-were-4", type: "choice", shuffle: true, gap: true,
          prompt: "“If father were hearing this, he <u>would laugh</u>.”" + GAP_PROMPT,
          words: [SI(), n("pater", "nom", "pater"), n("hoc", "acc", "hic"), P(sv("audīret", "audiō", "were hearing"), ","), T(P(sv("rīdēret", "rīdeō", "would laugh"), "."))],
          translation: "If father were hearing this, he <b>would laugh</b>.",
          options: forms(["rīdēret", "rīdēbat", "rīdēbit", "rīdeat"]), answer: "rīdēret",
          whyNot: {
            "rīdēbat": "<i>Rīdēbat</i> is an indicative: “was laughing”.",
            "rīdēbit": "<i>Rīdēbit</i> is “will laugh”.",
            "rīdeat": "<i>Rīdeat</i> pairs with <i>audiat</i>: “if he should hear”."
          },
          clues: [
            { say: "He is not laughing now, and he was not laughing then.", eliminates: "rīdēbat" },
            { say: "The infinitive hides in <i>audīret</i>. Find its partner.", eliminates: "rīdeat" }
          ],
          why: "<i>Audīret</i> and <i>rīdēret</i>: the infinitive with <b>-t</b> in both halves." },
        { id: "c33-were-5", type: "sentence", shuffle: true,
          prompt: IF_PROMPT,
          words: [T(SI()), pr("līber", "nom", "līber", "free"), P(sv("essem", "sum", "I were"), ","), P(sv("fugerem", "fugiō", "I would flee"), ".")],
          translation: "<b>If</b> I were free, I would flee.",
          options: ifs(["cfn", "cft", "flv", "sft"]), answer: "cfn",
          whyNot: {
            "cft": "That takes the pluperfect: <i>fuissem</i> and <i>fūgissem</i>.",
            "flv": "That takes the present: <i>sim</i> and <i>fugiam</i>.",
            "sft": "Facts of the past are <i>eram</i> and <i>fūgī</i>."
          },
          clues: [
            { say: "The English has no “had”.", eliminates: "cft" },
            { say: "<i>Esse</i> and <i>fugere</i> hide in the verbs.", eliminates: "flv" }
          ],
          why: "Two imperfect subjunctives, “were … would”: contrary to fact in the present." },
        { id: "c33-were-6", type: "sentence", shuffle: true,
          prompt: VERB_PROMPT,
          words: [SI(), P(sv("valērem", "valeō", "I were well"), ","), NUNC(), T(P(vq("currerem", "currō", "run", "subjunctive"), "."))],
          translation: "If I were well, I <b>would be running</b> now.",
          options: meanings([["unreal", "I would be running"], ["then", "I was running"], ["later", "I will run"], ["past", "I would have run"]]), answer: "unreal",
          whyNot: {
            "then": "“I was running” is <i>currēbam</i>, with <b>-bā-</b>.",
            "later": "“I will run” is <i>curram</i>.",
            "past": "“I would have run” is <i>cucurrissem</i>."
          },
          clues: [
            { say: "The stem is <i>curr-</i>, not <i>cucurr-</i>.", eliminates: "past" },
            { say: "The sign <b>-ba-</b> is missing.", eliminates: "then" }
          ],
          why: "<i>Currere</i> and <b>-m</b>: “I would run” or “would be running”. In truth the speaker is not well." },
        { id: "c33-were-7", type: "choice", shuffle: true, gap: true,
          prompt: "“If they <u>were listening</u>, they would learn.”" + GAP_PROMPT,
          words: [SI(), T(P(sv("audīrent", "audiō", "they were listening"), ",")), P(sv("discerent", "discō", "they would learn"), ".")],
          translation: "If they <b>were listening</b>, they would learn.",
          options: forms(["audīrent", "audiēbant", "audient", "audiunt"]), answer: "audīrent",
          whyNot: {
            "audiēbant": "<i>Audiēbant</i> is a fact: they really were listening.",
            "audient": "<i>Audient</i> is “they will listen”.",
            "audiunt": "<i>Audiunt</i> is “they are listening”."
          },
          clues: [
            { say: "“Would learn” tells you: they are not listening.", eliminates: "audiēbant" },
            { say: "Only one card is a subjunctive.", eliminates: "audiunt" }
          ],
          why: "“Were listening” beside “would” is no past. It is the picture that is false now: <i>audīrent</i>." },
        { id: "c33-were-8", type: "choice", shuffle: true,
          prompt: AGAIN("Sī possim, maneam.", "with “were … would”"),
          options: forms(["Sī possem, manērem", "Sī poterō, manēbō", "Sī poteram, manēbam", "Sī potuissem, mānsissem"]), answer: "Sī possem, manērem",
          whyNot: {
            "Sī poterō, manēbō": "That is “if I can, I will stay”.",
            "Sī poteram, manēbam": "Those are facts: “if I was able, I used to stay”.",
            "Sī potuissem, mānsissem": "That is “if I had been able, I would have stayed”."
          },
          clues: [
            { say: "No “had” is wanted.", eliminates: "Sī potuissem, mānsissem" },
            { say: "The mood stays the subjunctive.", eliminates: "Sī poterō, manēbō" }
          ],
          why: "“If I were able, I would stay”: <i>posse</i> and <i>manēre</i>, each with <b>-m</b>." },
        { id: "c33-were-9", type: "choice", shuffle: true,
          prompt: "Which verb stands in a “were … would” condition?",
          options: forms(["vīverēmus", "vīvāmus", "vīvēmus", "vīvēbāmus"]), answer: "vīverēmus",
          whyNot: {
            "vīvāmus": "<i>Vīvāmus</i> is a present subjunctive: “should … would”.",
            "vīvēmus": "<i>Vīvēmus</i> is a future: “we will live”.",
            "vīvēbāmus": "<i>Vīvēbāmus</i> is an indicative: “we were living”."
          },
          clues: [
            { say: "The sign <b>-bā-</b> tells a fact.", eliminates: "vīvēbāmus" },
            { say: "Look for <i>vīvere</i> inside.", eliminates: "vīvāmus" }
          ],
          why: "<i>Vīvere</i> and <b>-mus</b>: the imperfect subjunctive, “we would live”." },
        { id: "c33-were-10", type: "choice", shuffle: true,
          prompt: SAYS("Sī bonī essent, manērem."),
          options: meanings([["one", "If they were good, I would stay."], ["two", "If they are good, I will stay."], ["three", "If I were good, they would stay."], ["four", "They were good, and I stayed."]]), answer: "one",
          whyNot: {
            "two": "That is <i>sī bonī erunt, manēbō</i>.",
            "three": "<b>-nt</b> is “they”, and it stands beside <i>bonī</i>. <b>-m</b> is “I”.",
            "four": "<i>Sī</i> is missing in that one. And they are not good at all."
          },
          clues: [
            { say: "Who is called good: <b>-nt</b>, or <b>-m</b>?", eliminates: "three" },
            { say: "<i>Esse</i> and <i>manēre</i> hide inside: no future.", eliminates: "two" }
          ],
          why: "They are not good, so I do not stay. <i>Essent</i> and <i>manērem</i>: “were … would”." },
        { id: "c33-were-11", type: "choice", shuffle: true, gap: true,
          prompt: "“If I <u>were called</u>, I would come.”" + GAP_PROMPT,
          words: [SI(), T(P(spv("vocārer", "vocō", "I were called"), ",")), P(sv("venīrem", "veniō", "I would come"), ".")],
          translation: "If I <b>were called</b>, I would come.",
          options: forms(["vocārer", "vocārem", "vocābar", "vocer"]), answer: "vocārer",
          whyNot: {
            "vocārem": "<i>Vocārem</i> is active: “if I were calling”.",
            "vocābar": "<i>Vocābar</i> is a fact: “I was being called”.",
            "vocer": "<i>Vocer</i> is a present subjunctive: “if I should be called”."
          },
          clues: [
            { say: "The passive ends in <b>-r</b>.", eliminates: "vocārem" },
            { say: "The sign <b>-bā-</b> belongs to the indicative.", eliminates: "vocābar" }
          ],
          why: "<i>Vocāre</i> and the passive <b>-r</b>: <i>vocārer</i>. Nobody is calling me, so I stay away." },
        { id: "c33-were-12", type: "choice", shuffle: true,
          prompt: LATIN("If we were brave, we would stay."),
          options: forms(["Sī fortēs essēmus, manērēmus", "Sī fortēs erāmus, manēbāmus", "Sī fortēs sīmus, maneāmus", "Sī fortēs fuissēmus, mānsissēmus"]), answer: "Sī fortēs essēmus, manērēmus",
          whyNot: {
            "Sī fortēs erāmus, manēbāmus": "Those are facts: “if we were brave, we used to stay”.",
            "Sī fortēs sīmus, maneāmus": "That is “if we should be brave”.",
            "Sī fortēs fuissēmus, mānsissēmus": "That is “if we had been brave”."
          },
          clues: [
            { say: "No “should” stands in the English.", eliminates: "Sī fortēs sīmus, maneāmus" },
            { say: "“Would” calls for the subjunctive.", eliminates: "Sī fortēs erāmus, manēbāmus" }
          ],
          why: "<i>Esse</i> and <i>manēre</i>, each with <b>-mus</b>: “were … would”." },
        { id: "c33-were-13", type: "choice", shuffle: true,
          prompt: IFEN("If the water were good, we would drink."),
          options: ifs(["cfn", "flv", "cft", "fmv"]), answer: "cfn",
          whyNot: {
            "flv": "That kind says “if the water should be good”.",
            "cft": "That kind says “if the water had been good”.",
            "fmv": "That kind says “if the water is good, we will drink”."
          },
          clues: [
            { say: "“Would”, not “will”.", eliminates: "fmv" },
            { say: "There is no “had” in it.", eliminates: "cft" }
          ],
          why: "The water is bad, and the speaker knows it: contrary to fact, now. <i>Sī aqua bona esset, biberēmus.</i>" },
        { id: "c33-were-14", type: "choice", shuffle: true, gap: true,
          prompt: "“Unless I were afraid, I <u>would run</u>.”" + GAP_PROMPT,
          words: [NISI(), P(sv("timērem", "timeō", "I were afraid"), ","), T(P(sv("currerem", "currō", "I would run"), "."))],
          translation: "Unless I were afraid, I <b>would run</b>.",
          options: forms(["currerem", "currēbam", "curram", "cucurrissem"]), answer: "currerem",
          whyNot: {
            "currēbam": "<i>Currēbam</i> is “I was running”.",
            "curram": "<i>Curram</i> pairs with <i>timeam</i>, or with a future.",
            "cucurrissem": "<i>Cucurrissem</i> is “I would have run”."
          },
          clues: [
            { say: "<i>Timērem</i> is an imperfect subjunctive.", eliminates: "cucurrissem" },
            { say: "“I would”: no fact.", eliminates: "currēbam" }
          ],
          why: "I am afraid, so I do not run. False pictures of now: <i>timērem</i>, <i>currerem</i>." }
      ]
    },
    /* ============================ FILE 6 ============================ */
    {
      id: "c33-had", n: 6, title: "If It Had Been So", notebook: "c33-if",
      blurb: "Contrary to fact, then: pluperfect subjunctives.",
      briefing: [
        { mood: "wave",
          say: "“If you had called, I would have come.” You never called, and I never came. The chance is gone." },
        { mood: "point",
          say: "Latin takes the pluperfect subjunctive twice: <i>Sī vocāvissēs, vēnissem</i>. Look for <b>-isse-</b> in both halves." },
        { mood: "think", show: "recap",
          say: "This is contrary to fact, past. Its English sign is <b>had … would have</b>." },
        { mood: "search",
          say: "English wants two words more, “would have”. Latin puts it all into one: <i>vēnissem</i>, “I would have come”." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "contrary to fact then: pluperfect subjunctives" },
          { k: "verb", text: "English: if … had, … would have" },
          { k: "verb", text: "it was not so, and it cannot be mended" },
          { k: "verb", text: "vocāvissem, fuissem: the sign -isse-" }
        ]
      },
      questions: [
        { id: "c33-had-1", type: "choice", shuffle: true,
          prompt: HALF("sī vēnissent"),
          options: meanings([["past", "if they had come"], ["unreal", "if they were coming"], ["pale", "if they should come"], ["fact", "if they came"]]), answer: "past",
          whyNot: {
            "unreal": "“If they were coming” is <i>sī venīrent</i>.",
            "pale": "“If they should come” is <i>sī veniant</i>.",
            "fact": "“If they came” is a fact: <i>sī vēnērunt</i>."
          },
          clues: [
            { say: "The stem is <i>vēn-</i>, with a long <b>ē</b>.", eliminates: "pale" },
            { say: "The sign <b>-isse-</b> is no indicative.", eliminates: "fact" }
          ],
          why: "<i>Vēnissent</i>: perfect stem, <b>-isse-</b>, <b>-nt</b>. “If they had come”, but they did not." },
        { id: "c33-had-2", type: "choice", shuffle: true,
          prompt: "<i>Sī vocāvissēs, vēnissem.</i> Did I come?",
          options: meanings([["past", "No. You never called me."], ["fact", "Yes. You called, and I came."], ["soon", "Not so far. I will come soon."], ["open", "Perhaps. It is still open."]]), answer: "past",
          whyNot: {
            "fact": "A fact would be <i>sī vocāvistī, vēnī</i>.",
            "soon": "That would be <i>sī vocābis, veniam</i>.",
            "open": "That would be <i>sī vocēs, veniam</i>."
          },
          clues: [
            { say: "The sign <b>-isse-</b> looks back, not forward.", eliminates: "soon" },
            { say: "And it tells of no fact.", eliminates: "fact" }
          ],
          why: "“If you (sg.) had called, I would have come.” Two pluperfect subjunctives: neither thing happened." },
        { id: "c33-had-3", type: "choice", shuffle: true, gap: true,
          prompt: "“If I <u>had known</u>, I would have stayed.”" + GAP_PROMPT,
          words: [SI(), T(P(sv("scīvissem", "sciō", "I had known"), ",")), P(sv("mānsissem", "(re)maneō", "I would have stayed"), ".")],
          translation: "If I <b>had known</b>, I would have stayed.",
          options: forms(["scīvissem", "scīveram", "scīrem", "scīvī"]), answer: "scīvissem",
          whyNot: {
            "scīveram": "<i>Scīveram</i> is “I had known” as a fact. I did not know.",
            "scīrem": "<i>Scīrem</i> is “I knew” of now: its partner is <i>manērem</i>.",
            "scīvī": "<i>Scīvī</i> is a fact: “I knew”."
          },
          clues: [
            { say: "The sign <b>-isse-</b> stands in <i>mānsissem</i>.", eliminates: "scīrem" },
            { say: "“Would have” asks for two subjunctives.", eliminates: "scīveram" }
          ],
          why: "“Had known” can be a fact. Beside “would have” it is not: <i>scīvissem</i>." },
        { id: "c33-had-4", type: "choice", shuffle: true, gap: true,
          prompt: "“If the boy had run, he <u>would have fallen</u>.”" + GAP_PROMPT,
          words: [SI(), n("puer", "nom", "puer"), P(sv("cucurrisset", "currō", "had run"), ","), T(P(sv("cecidisset", "cadō", "would have fallen"), "."))],
          translation: "If the boy had run, he <b>would have fallen</b>.",
          options: forms(["cecidisset", "ceciderat", "caderet", "cadet"]), answer: "cecidisset",
          whyNot: {
            "ceciderat": "<i>Ceciderat</i> is “he had fallen”: a fact.",
            "caderet": "<i>Caderet</i> is “he would fall”. Its partner is <i>curreret</i>.",
            "cadet": "<i>Cadet</i> is “he will fall”."
          },
          clues: [
            { say: "The falling belongs to the past.", eliminates: "cadet" },
            { say: "“Would have” tells no fact.", eliminates: "ceciderat" }
          ],
          why: "<i>Cecid-</i>, <b>-isse-</b>, <b>-t</b>: “he would have fallen”. He stood still, so all went well." },
        { id: "c33-had-5", type: "sentence", shuffle: true,
          prompt: IF_PROMPT,
          words: [T(SI()), n("librum", "acc", "liber"), P(sv("lēgissem", "legō", "I had read"), ","), P(sv("didicissem", "discō", "I would have learned"), ".")],
          translation: "<b>If</b> I had read the book, I would have learned.",
          options: ifs(["cft", "cfn", "sft", "flv"]), answer: "cft",
          whyNot: {
            "cfn": "That takes <i>legerem</i> and <i>discerem</i>.",
            "sft": "Facts of the past are <i>lēgī</i> and <i>didicī</i>.",
            "flv": "That takes <i>legam</i> and <i>discam</i>."
          },
          clues: [
            { say: "The infinitives <i>legere</i> and <i>discere</i> are not inside.", eliminates: "cfn" },
            { say: "The sign <b>-isse-</b> is a subjunctive’s.", eliminates: "sft" }
          ],
          why: "<b>-isse-</b> in both verbs, “had … would have”: contrary to fact in the past." },
        { id: "c33-had-6", type: "sentence", shuffle: true,
          prompt: VERB_PROMPT,
          words: [SI(), P(sv("labōrāvissent", "labōrō", "they had worked"), ","), T(P(vq("vīcissent", "vincō", "conquer", "subjunctive"), "."))],
          translation: "If they had worked, they <b>would have conquered</b>.",
          options: meanings([["gone", "they would have conquered"], ["fact", "they had conquered"], ["unreal", "they would be conquering"], ["later", "they will conquer"]]), answer: "gone",
          whyNot: {
            "fact": "“They had conquered” as a fact is <i>vīcerant</i>.",
            "unreal": "“They would be conquering” is <i>vincerent</i>.",
            "later": "“They will conquer” is <i>vincent</i>."
          },
          clues: [
            { say: "The stem is <i>vīc-</i>, without an <b>n</b>: the past.", eliminates: "later" },
            { say: "This half is the conclusion of a picture that is false.", eliminates: "fact" }
          ],
          why: "In the main clause the pluperfect subjunctive is “would have”: they would have conquered, but they did not work." },
        { id: "c33-had-7", type: "choice", shuffle: true, gap: true,
          prompt: "“If I <u>had been called</u>, I would have come.”" + GAP_PROMPT,
          words: [SI(), T(P(spv("vocātus essem", "vocō", "I had been called"), ",")), P(sv("vēnissem", "veniō", "I would have come"), ".")],
          translation: "If I <b>had been called</b>, I would have come.",
          options: forms(["vocātus essem", "vocātus eram", "vocārer", "vocāvissem"]), answer: "vocātus essem",
          whyNot: {
            "vocātus eram": "<i>Vocātus eram</i> is a fact: “I had been called”.",
            "vocārer": "<i>Vocārer</i> is of now: “if I were called”.",
            "vocāvissem": "<i>Vocāvissem</i> is active: “if I had called”."
          },
          clues: [
            { say: "I do not call. Somebody should have called me.", eliminates: "vocāvissem" },
            { say: "Nobody did. So it is no fact.", eliminates: "vocātus eram" }
          ],
          why: "The passive takes two words: <i>vocātus</i> and <i>essem</i>, the pluperfect subjunctive." },
        { id: "c33-had-8", type: "choice", shuffle: true,
          prompt: AGAIN("Sī manērēs, vidērēs.", "with “had … would have”"),
          options: forms(["Sī mānsissēs, vīdissēs", "Sī maneās, videās", "Sī mānseris, vidēbis", "Sī mānserās, vīderās"]), answer: "Sī mānsissēs, vīdissēs",
          whyNot: {
            "Sī maneās, videās": "That is “should … would”.",
            "Sī mānseris, vidēbis": "That is “if you (sg.) stay, you will see”.",
            "Sī mānserās, vīderās": "Those are indicatives: “you (sg.) had stayed, you had seen”."
          },
          clues: [
            { say: "The sign <b>-erā-</b> tells facts.", eliminates: "Sī mānserās, vīderās" },
            { say: "“Had” needs the perfect stem: <i>māns-</i>, <i>vīd-</i>.", eliminates: "Sī maneās, videās" }
          ],
          why: "“If you (sg.) had stayed, you would have seen”: <b>-issē-</b> in both halves." },
        { id: "c33-had-9", type: "choice", shuffle: true,
          prompt: SAYS("Sī vēnissem, vīdissem."),
          options: meanings([["one", "If I had come, I would have seen."], ["two", "If I should come, I would see."], ["three", "If I come, I will see."], ["four", "I came, and I saw."]]), answer: "one",
          whyNot: {
            "two": "“If I should come” takes present subjunctives, without <b>-isse-</b>.",
            "three": "“I will see” is a future. The sign <b>-isse-</b> looks back.",
            "four": "That is <i>vēnī et vīdī</i>. Here <i>sī</i> stands."
          },
          clues: [
            { say: "The first word is <i>sī</i>.", eliminates: "four" },
            { say: "<i>Vēn-</i> and <i>vīd-</i> look back.", eliminates: "three" }
          ],
          why: "<b>-isse-</b> twice: “if I had come, I would have seen”. In truth I stayed at home." },
        { id: "c33-had-10", type: "choice", shuffle: true,
          prompt: LATIN("If they had stayed, they would have learned."),
          options: forms(["Sī mānsissent, didicissent", "Sī manērent, discerent", "Sī mānserant, didicerant", "Sī mānsissem, didicissem"]), answer: "Sī mānsissent, didicissent",
          whyNot: {
            "Sī manērent, discerent": "That is “if they were staying, they would learn”.",
            "Sī mānserant, didicerant": "Those are facts: “they had stayed, they had learned”.",
            "Sī mānsissem, didicissem": "<b>-m</b> is “I”. The English says “they”."
          },
          clues: [
            { say: "Who would have learned? The ending is <b>-nt</b>.", eliminates: "Sī mānsissem, didicissem" },
            { say: "“Would have” is no fact.", eliminates: "Sī mānserant, didicerant" }
          ],
          why: "Two pluperfect subjunctives with <b>-isse-</b>: <i>mānsissent</i>, <i>didicissent</i>." },
        { id: "c33-had-11", type: "choice", shuffle: true,
          prompt: "Which verb stands in a “had … would have” condition?",
          options: forms(["monuisset", "monēret", "monuerat", "monuerit"]), answer: "monuisset",
          whyNot: {
            "monēret": "<i>Monēret</i> is the imperfect: “were … would”.",
            "monuerat": "<i>Monuerat</i> is an indicative: a fact.",
            "monuerit": "<i>Monuerit</i> can stand beside a future: “if he warns”."
          },
          clues: [
            { say: "The sign <b>-era-</b> tells a fact.", eliminates: "monuerat" },
            { say: "It needs the perfect stem <i>monu-</i>.", eliminates: "monēret" }
          ],
          why: "<i>Monu-</i>, then <b>-isse-</b>, then <b>-t</b>: the pluperfect subjunctive." },
        { id: "c33-had-12", type: "choice", shuffle: true, gap: true,
          prompt: "“If I <u>had been</u> there, I would have run.”" + GAP_PROMPT,
          words: [SI(), x("ibi", "ibi", "there"), T(P(sv("fuissem", "sum", "I had been"), ",")), P(sv("cucurrissem", "currō", "I would have run"), ".")],
          translation: "If I <b>had been</b> there, I would have run.",
          options: forms(["fuissem", "essem", "fueram", "sim"]), answer: "fuissem",
          whyNot: {
            "essem": "<i>Essem</i> is of now: “if I were there”.",
            "fueram": "<i>Fueram</i> is a fact: “I had been there”. I was not.",
            "sim": "<i>Sim</i> is “I should be”."
          },
          clues: [
            { say: "<i>Cucurrissem</i> has <b>-isse-</b> in it.", eliminates: "essem" },
            { say: "“Had been” looks back.", eliminates: "sim" }
          ],
          why: "<i>Fu-</i> is the perfect stem of <i>sum</i>: <i>fuissem</i>, “had been”." },
        { id: "c33-had-13", type: "choice", shuffle: true,
          prompt: IFEN("If mother had seen this, she would have laughed."),
          options: ifs(["cft", "cfn", "fmv", "sft"]), answer: "cft",
          whyNot: {
            "cfn": "That kind says “if mother were seeing this”.",
            "fmv": "That kind says “if mother sees this, she will laugh”.",
            "sft": "That kind says “if mother saw this, she laughed”."
          },
          clues: [
            { say: "“Would have” is no plain past.", eliminates: "sft" },
            { say: "It looks back, not forward.", eliminates: "fmv" }
          ],
          why: "“Had … would have”: contrary to fact in the past. <i>Sī māter hoc vīdisset, rīsisset.</i>" },
        { id: "c33-had-14", type: "choice", shuffle: true, gap: true,
          prompt: "“If I <u>had had</u> money, I would have given it.”" + GAP_PROMPT,
          words: [SI(), n("pecūniam", "acc", "pecūnia"), T(P(sv("habuissem", "habeō", "I had had"), ",")), P(sv("dedissem", "dō", "I would have given"), ".")],
          translation: "If I <b>had had</b> money, I would have given it.",
          options: forms(["habuissem", "habērem", "habueram", "habuī"]), answer: "habuissem",
          whyNot: {
            "habērem": "<i>Habērem</i> pairs with <i>darem</i>: “if I had money now”.",
            "habueram": "<i>Habueram</i> is a fact. But I had no money.",
            "habuī": "<i>Habuī</i> is “I had”: a fact."
          },
          clues: [
            { say: "The giving never happened. So this is no fact.", eliminates: "habuī" },
            { say: "“Had had” steps further back than <i>habēre</i>.", eliminates: "habērem" }
          ],
          why: "“Had had” looks odd, but it is right: the pluperfect of “have”, <i>habuissem</i>." }
      ]
    },
    /* ============================ FILE 7 ============================ */
    {
      id: "c33-which", n: 7, title: "Six Kinds of If", notebook: "c33-if",
      blurb: "All six side by side. Look at the verbs and name the kind.",
      briefing: [
        { mood: "wave",
          say: "Six kinds of “if” lie on my desk. Too many? Two questions sort them all." },
        { mood: "point",
          say: "First: is the verb an indicative? Then the speaker tells facts: of now, of the past, or of the time to come." },
        { mood: "think", show: "recap",
          say: "Is it a subjunctive? Then ask for its tense. Present: “should”. Imperfect: “were”. Pluperfect: “had”." },
        { mood: "search", point: "notebook",
          say: "Both verbs tell the same story. If you are not sure of one, ask the other. All six kinds stand in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "indicatives: a fact, now, then or later" },
          { k: "verb", text: "present subjunctives: should … would" },
          { k: "verb", text: "imperfect subjunctives: were … would" },
          { k: "verb", text: "pluperfect subjunctives: had … would have" }
        ]
      },
      questions: [
        { id: "c33-which-1", type: "sentence", shuffle: true,
          prompt: IF_PROMPT,
          words: [T(SI()), n("māter", "nom", "māter"), P(v("dormit", "dormiō", "is sleeping"), ","), P(v("tacēmus", "taceō", "we are silent"), ".")],
          translation: "<b>If</b> mother is sleeping, we are silent.",
          options: ifs(["sfn", "fmv", "flv", "cfn"]), answer: "sfn",
          whyNot: {
            "fmv": "The futures are <i>dormiet</i> and <i>tacēbimus</i>.",
            "flv": "That takes <i>dormiat</i> and <i>taceāmus</i>.",
            "cfn": "That takes <i>dormīret</i> and <i>tacērēmus</i>."
          },
          clues: [
            { say: "Both verbs are indicatives.", eliminates: "cfn" },
            { say: "Neither of them looks forward.", eliminates: "fmv" }
          ],
          why: "Two present indicatives, <i>dormit</i> and <i>tacēmus</i>: that is how we always do it." },
        { id: "c33-which-2", type: "sentence", shuffle: true,
          prompt: IF_PROMPT,
          words: [T(SI()), n("fīliī", "nom", "fīlius"), P(v("labōrāvērunt", "labōrō", "worked"), ","), P(v("didicērunt", "discō", "they learned"), ".")],
          translation: "<b>If</b> the sons worked, they learned.",
          options: ifs(["sft", "sfn", "cft", "fmv"]), answer: "sft",
          whyNot: {
            "sfn": "The presents are <i>labōrant</i> and <i>discunt</i>.",
            "cft": "That takes <i>labōrāvissent</i> and <i>didicissent</i>.",
            "fmv": "That takes <i>labōrābunt</i> and <i>discent</i>."
          },
          clues: [
            { say: "The perfect stems are here: <i>labōrāv-</i>, <i>didic-</i>.", eliminates: "sfn" },
            { say: "The sign <b>-isse-</b> is missing.", eliminates: "cft" }
          ],
          why: "Two perfects of the indicative: a fact of the past. Perhaps they fled; if so, they were afraid." },
        { id: "c33-which-3", type: "sentence", shuffle: true,
          prompt: IF_PROMPT,
          words: [T(SI()), P(v("vīcerimus", "vincō", "we conquer"), ","), P(v("gaudēbimus", "gaudeō", "we will be glad"), ".")],
          translation: "<b>If</b> we conquer, we will be glad.",
          options: ifs(["fmv", "sft", "flv", "cft"]), answer: "fmv",
          whyNot: {
            "sft": "“We conquered” is <i>vīcimus</i>, without <b>-eri-</b>.",
            "flv": "That takes <i>vincāmus</i> and <i>gaudeāmus</i>.",
            "cft": "“If we had conquered” is <i>sī vīcissēmus</i>."
          },
          clues: [
            { say: "Ask the other verb: <b>-bi-</b> looks forward.", eliminates: "sft" },
            { say: "The sign <b>-isse-</b> is missing.", eliminates: "cft" }
          ],
          why: "Future perfect and future: first the victory, then the joy. English says “if we conquer”." },
        { id: "c33-which-4", type: "sentence", shuffle: true,
          prompt: IF_PROMPT,
          words: [T(SI()), n("dux", "nom", "dux"), n("hoc", "acc", "hic"), P(sv("iubeat", "iubeō", "should order"), ","), P(sv("nāvigēmus", "nāvigō", "we would sail"), ".")],
          translation: "<b>If</b> the leader should order this, we would sail.",
          options: ifs(["flv", "sfn", "fmv", "cfn"]), answer: "flv",
          whyNot: {
            "sfn": "The facts are <i>iubet</i> and <i>nāvigāmus</i>.",
            "fmv": "The futures are <i>iubēbit</i> and <i>nāvigābimus</i>.",
            "cfn": "That takes <i>iubēret</i> and <i>nāvigārēmus</i>."
          },
          clues: [
            { say: "<i>Nāvigō</i> has an <b>-ā-</b> in the indicative. Here is an <b>-ē-</b>.", eliminates: "sfn" },
            { say: "No infinitive hides in the verbs.", eliminates: "cfn" }
          ],
          why: "<i>Iubeat</i>, <i>nāvigēmus</i>: two present subjunctives. The order may come, or it may not." },
        { id: "c33-which-5", type: "sentence", shuffle: true,
          prompt: IF_PROMPT,
          words: [T(SI()), n("rēx", "nom", "rēx"), P(sv("essēs", "sum", "you (sg.) were"), ","), P(sv("rīdērēs", "rīdeō", "you (sg.) would laugh"), ".")],
          translation: "<b>If</b> you (sg.) were king, you would laugh.",
          options: ifs(["cfn", "flv", "cft", "sfn"]), answer: "cfn",
          whyNot: {
            "flv": "That takes <i>sīs</i> and <i>rīdeās</i>.",
            "cft": "That takes <i>fuissēs</i> and <i>rīsissēs</i>.",
            "sfn": "The facts are <i>es</i> and <i>rīdēs</i>."
          },
          clues: [
            { say: "<i>Esse</i> and <i>rīdēre</i> hide inside.", eliminates: "flv" },
            { say: "The person is no king.", eliminates: "sfn" }
          ],
          why: "Two imperfect subjunctives: a picture that is false now. “If you (sg.) were king, you would laugh.”" },
        { id: "c33-which-6", type: "sentence", shuffle: true,
          prompt: IF_PROMPT,
          words: [T(SI()), pr("mē", "acc", "ego", "me"), P(sv("monuissēs", "moneō", "you (sg.) had warned"), ","), P(sv("fūgissem", "fugiō", "I would have fled"), ".")],
          translation: "<b>If</b> you (sg.) had warned me, I would have fled.",
          options: ifs(["cft", "cfn", "sft", "mix"]), answer: "cft",
          whyNot: {
            "cfn": "That takes <i>monērēs</i> and <i>fugerem</i>.",
            "sft": "The facts are <i>monuistī</i> and <i>fūgī</i>.",
            "mix": "Both verbs have the same tense. Nothing is mixed here."
          },
          clues: [
            { say: "Compare the two verbs: one tense, or two?", eliminates: "mix" },
            { say: "<b>-issē-</b> and <b>-isse-</b> tell no facts.", eliminates: "sft" }
          ],
          why: "Two pluperfect subjunctives, “had … would have”. No warning came, and I stayed." },
        { id: "c33-which-7", type: "choice", shuffle: true,
          prompt: "“If they should ask, we would tell.” Which two verbs?",
          options: forms(["rogent, dīcāmus", "rogant, dīcimus", "rogābunt, dīcēmus", "rogārent, dīcerēmus"]), answer: "rogent, dīcāmus",
          whyNot: {
            "rogant, dīcimus": "“If they ask, we tell”: two present indicatives.",
            "rogābunt, dīcēmus": "“If they ask, we will tell”: two futures.",
            "rogārent, dīcerēmus": "“If they were asking, we would tell”: two imperfects."
          },
          clues: [
            { say: "“Would” is not “will”.", eliminates: "rogābunt, dīcēmus" },
            { say: "“Should” is not “were”.", eliminates: "rogārent, dīcerēmus" }
          ],
          why: "“Should … would” calls for present subjunctives: <i>rogent</i> with <b>-e-</b>, <i>dīcāmus</i> with <b>-ā-</b>." },
        { id: "c33-which-8", type: "choice", shuffle: true,
          prompt: "“If you (pl.) had worked, we would have conquered.” Which two verbs?",
          options: forms(["labōrāvissētis, vīcissēmus", "labōrārētis, vincerēmus", "labōrāverātis, vīcerāmus", "labōrētis, vincāmus"]), answer: "labōrāvissētis, vīcissēmus",
          whyNot: {
            "labōrārētis, vincerēmus": "That pair says “if you (pl.) were working, we would conquer”.",
            "labōrāverātis, vīcerāmus": "<b>-erā-</b> tells facts: “you (pl.) had worked”, “we had conquered”.",
            "labōrētis, vincāmus": "That pair says “if you (pl.) should work, we would conquer”."
          },
          clues: [
            { say: "“Had” needs a perfect stem.", eliminates: "labōrētis, vincāmus" },
            { say: "“Would have” is no fact.", eliminates: "labōrāverātis, vīcerāmus" }
          ],
          why: "“Had … would have” calls for <b>-issē-</b> twice: the pluperfect subjunctive." },
        { id: "c33-which-9", type: "choice", shuffle: true,
          prompt: "<i>Sī amīca venīret, gaudērem.</i> What does the speaker know?",
          options: meanings([["unreal", "She is not coming."], ["surely", "She is sure to come."], ["gone", "She came yesterday."], ["open", "Nothing. She may still come."]]), answer: "unreal",
          whyNot: {
            "surely": "Then it would be <i>sī veniet, gaudēbō</i>.",
            "gone": "That is a fact of the past: <i>vēnit</i>.",
            "open": "Then it would be <i>sī veniat, gaudeam</i>."
          },
          clues: [
            { say: "<i>Venīret</i> is no indicative.", eliminates: "gone" },
            { say: "The speaker says “would”, not “will”.", eliminates: "surely" }
          ],
          why: "“If my friend were coming, I would be glad.” She is not, and the speaker is sad." },
        { id: "c33-which-10", type: "choice", shuffle: true,
          prompt: "Which speaker is the surest that a question will come?",
          options: forms(["Sī rogābis, dīcam", "Sī rogēs, dīcam", "Sī rogārēs, dīcerem", "Sī rogāvissēs, dīxissem"]), answer: "Sī rogābis, dīcam",
          whyNot: {
            "Sī rogēs, dīcam": "“If you (sg.) should ask”: perhaps, perhaps not.",
            "Sī rogārēs, dīcerem": "“If you (sg.) were asking”: but nobody asks.",
            "Sī rogāvissēs, dīxissem": "“If you (sg.) had asked”: the chance is gone."
          },
          clues: [
            { say: "The sign <b>-isse-</b> looks back.", eliminates: "Sī rogāvissēs, dīxissem" },
            { say: "Look for an indicative.", eliminates: "Sī rogēs, dīcam" }
          ],
          why: "<i>Rogābis</i> is a future of the indicative: “if you (sg.) ask, I will tell”. That is the more vivid one." },
        { id: "c33-which-11", type: "choice", shuffle: true,
          prompt: "Two imperfect subjunctives: which kind of condition?",
          options: ifs(["cfn", "cft", "flv", "sft"]), answer: "cfn",
          whyNot: {
            "cft": "That kind has two pluperfect subjunctives.",
            "flv": "That kind has two present subjunctives.",
            "sft": "That kind has indicatives of the past."
          },
          clues: [
            { say: "A subjunctive tells no fact.", eliminates: "sft" },
            { say: "English says “were”, not “had”.", eliminates: "cft" }
          ],
          why: "The name of the tense sounds past, the meaning is of now: “if it were so, I would …”." },
        { id: "c33-which-12", type: "choice", shuffle: true,
          prompt: "What makes a condition future less vivid?",
          options: meanings([["pale", "two present subjunctives"], ["plain", "two present indicatives"], ["later", "two future indicatives"], ["unreal", "two imperfect subjunctives"]]), answer: "pale",
          whyNot: {
            "plain": "Those make a simple fact of the present.",
            "later": "Those make the more vivid one: “if … does, … will”.",
            "unreal": "Those are contrary to fact: “if … were, … would”."
          },
          clues: [
            { say: "Its English is “should … would”. No fact.", eliminates: "plain" },
            { say: "The more vivid one takes the other mood.", eliminates: "later" }
          ],
          why: "Less vivid, less sure: the present subjunctive in both halves, <i>sī veniat, gaudeam</i>." },
        { id: "c33-which-13", type: "choice", shuffle: true,
          prompt: AGAIN("Sī hoc dīcit, errat.", "with “were … would”"),
          options: forms(["Sī hoc dīceret, errāret", "Sī hoc dīcat, erret", "Sī hoc dīxisset, errāvisset", "Sī hoc dīcēbat, errābat"]), answer: "Sī hoc dīceret, errāret",
          whyNot: {
            "Sī hoc dīcat, erret": "That is “should … would”.",
            "Sī hoc dīxisset, errāvisset": "That is “had … would have”.",
            "Sī hoc dīcēbat, errābat": "Those are facts of the past, with <b>-ba-</b>."
          },
          clues: [
            { say: "The sign <b>-ba-</b> belongs to the indicative.", eliminates: "Sī hoc dīcēbat, errābat" },
            { say: "No “had” is wanted.", eliminates: "Sī hoc dīxisset, errāvisset" }
          ],
          why: "Infinitive and <b>-t</b>, twice: <i>dīceret</i>, <i>errāret</i>. “If he / she were saying this …”" },
        { id: "c33-which-14", type: "choice", shuffle: true,
          prompt: AGAIN("Sī legerēs, discerēs.", "as a simple fact of the past"),
          options: forms(["Sī lēgistī, didicistī", "Sī lēgissēs, didicissēs", "Sī legis, discis", "Sī legēs, discēs"]), answer: "Sī lēgistī, didicistī",
          whyNot: {
            "Sī lēgissēs, didicissēs": "That is contrary to fact: “if you (sg.) had read”.",
            "Sī legis, discis": "That is a fact, but of the present.",
            "Sī legēs, discēs": "Those are futures: “if you (sg.) read, you will learn”."
          },
          clues: [
            { say: "It must look back.", eliminates: "Sī legis, discis" },
            { say: "And it must be an indicative.", eliminates: "Sī lēgissēs, didicissēs" }
          ],
          why: "“If you (sg.) read it, you learned something”: the perfect ending <b>-istī</b> in both halves." }
      ]
    },
    /* ============================ FILE 8 ============================ */
    {
      id: "c33-nisi", n: 8, title: "Unless", notebook: "c33-if",
      blurb: "Nisi: if … not, unless. It fits all six kinds.",
      briefing: [
        { mood: "wave",
          say: "One small word can turn a whole condition: <i>nisi</i>. It is <i>sī</i> with a “not” inside: “if … not”, or “unless”." },
        { mood: "point",
          say: "<i>Nisi venit, tacēmus</i>: “If he / she does not come, we are silent”, or “unless he / she comes”. Both are right." },
        { mood: "think", show: "recap",
          say: "The verbs stay as they were. Six kinds with <i>sī</i>, the same six with <i>nisi</i>." },
        { mood: "search",
          say: "After a “no one” or a “not”, a <i>nisi</i> without a verb of its own means “except”: <i>nēmō nisi rēx</i>, “no one except the king”." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "nisi: if … not, unless" },
          { k: "verb", text: "nisi with no verb of its own: except" },
          { k: "verb", text: "the moods and tenses are those of sī" }
        ]
      },
      questions: [
        { id: "c33-nisi-1", type: "choice", shuffle: true,
          prompt: HALF("nisi vocās"),
          options: meanings([["plain", "unless you (sg.) call"], ["turned", "if you (sg.) call"], ["cause", "because you (sg.) call"], ["whenever", "when you (sg.) call"]]), answer: "plain",
          whyNot: {
            "turned": "“If you (sg.) call” is <i>sī vocās</i>. In <i>nisi</i> there is a “not”.",
            "cause": "“Because” is <i>quod</i>.",
            "whenever": "“When” is <i>cum</i>."
          },
          clues: [
            { say: "It begins with an <b>n</b>, like <i>nōn</i> and <i>nēmō</i>.", eliminates: "turned" },
            { say: "It opens a condition. It gives no reason.", eliminates: "cause" }
          ],
          why: "<i>Nisi</i> is “if … not”: “if you (sg.) do not call”, in short “unless you (sg.) call”." },
        { id: "c33-nisi-2", type: "choice", shuffle: true,
          prompt: "“Unless they come”: which English says the same?",
          options: meanings([["same", "if they do not come"], ["turned", "if they come"], ["whenever", "when they do not come"], ["yet", "although they do not come"]]), answer: "same",
          whyNot: {
            "turned": "The “not” is gone. That is <i>sī veniunt</i>.",
            "whenever": "“When” takes it for certain. “Unless” does not.",
            "yet": "“Although” is <i>cum</i> with <i>tamen</i> after it."
          },
          clues: [
            { say: "“Unless” hides a “not”.", eliminates: "turned" },
            { say: "It leaves open whether they come.", eliminates: "whenever" }
          ],
          why: "“Unless” and “if … not” are two ways to say <i>nisi</i>. Take the one that sounds better." },
        { id: "c33-nisi-3", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Unless</u> they are brave, we will flee.”" + GAP_PROMPT,
          words: [T(NISI()), pr("fortēs", "nom", "fortis", "brave"), P(v("erunt", "sum", "they are"), ","), P(v("fugiēmus", "fugiō", "we will flee"), ".")],
          translation: "<b>Unless</b> they are brave, we will flee.",
          options: forms(["Nisi", "Sī", "Cum", "Ut"]), answer: "Nisi",
          whyNot: {
            "Sī": "<i>Sī</i> is “if”: then we would flee from the brave ones.",
            "Cum": "<i>Cum</i> is “when”, “since” or “although”.",
            "Ut": "<i>Ut</i> is “so that”, with a subjunctive. <i>Erunt</i> is none."
          },
          clues: [
            { say: "<i>Erunt</i> is an indicative. One card always wants a subjunctive.", eliminates: "Ut" },
            { say: "The word must have a “not” in it.", eliminates: "Sī" }
          ],
          why: "“Unless they are brave”, that is, “if they are not brave”: <i>nisi</i>." },
        { id: "c33-nisi-4", type: "choice", shuffle: true, gap: true,
          prompt: "“Unless we <u>run</u>, we will not see him.”" + GAP_PROMPT,
          words: [NISI(), T(P(v("currēmus", "currō", "we run"), ",")), pr("eum", "acc", "is", "him"), NON(), P(v("vidēbimus", "videō", "we will see"), ".")],
          translation: "Unless we <b>run</b>, we will not see him.",
          options: forms(["currēmus", "currimus", "currāmus", "currerēmus"]), answer: "currēmus",
          whyNot: {
            "currimus": "<i>Currimus</i> is a present. <i>Vidēbimus</i> wants a future.",
            "currāmus": "<i>Currāmus</i> is “we should run”. Its partner is <i>videāmus</i>.",
            "currerēmus": "<i>Currerēmus</i> is “we were running”, but we are not."
          },
          clues: [
            { say: "Not “would see”, but “will see”.", eliminates: "currerēmus" },
            { say: "The first half lies in the future too.", eliminates: "currimus" }
          ],
          why: "After “unless” English hides the future, as it does after “if”. Latin says it: <i>currēmus</i>." },
        { id: "c33-nisi-5", type: "sentence", shuffle: true,
          prompt: IF_PROMPT,
          words: [T(NISI()), P(sv("cucurrissem", "currō", "I had run"), ","), P(sv("cecidissem", "cadō", "I would have fallen"), ".")],
          translation: "<b>Unless</b> I had run, I would have fallen.",
          options: ifs(["cft", "cfn", "sft", "fmv"]), answer: "cft",
          whyNot: {
            "cfn": "That takes <i>currerem</i> and <i>caderem</i>.",
            "sft": "The facts are <i>cucurrī</i> and <i>cecidī</i>.",
            "fmv": "That takes <i>curram</i> and <i>cadam</i>."
          },
          clues: [
            { say: "Read the verbs as if <i>sī</i> stood there. Both look back.", eliminates: "fmv" },
            { say: "The infinitives are not inside.", eliminates: "cfn" }
          ],
          why: "<b>-isse-</b> twice, as with <i>sī</i>. In truth I did run, and I did not fall." },
        { id: "c33-nisi-6", type: "sentence", shuffle: true,
          prompt: IF_PROMPT,
          words: [T(NISI()), n("fūr", "nom", "fūr"), P(v("fugiet", "fugiō", "flees"), ","), P(pv("capiētur", "capiō", "will be caught"), ".")],
          translation: "<b>Unless</b> the thief flees, he will be caught.",
          options: ifs(["fmv", "sfn", "flv", "cfn"]), answer: "fmv",
          whyNot: {
            "sfn": "The presents are <i>fugit</i> and <i>capitur</i>.",
            "flv": "That takes <i>fugiat</i> and <i>capiātur</i>.",
            "cfn": "That takes <i>fugeret</i> and <i>caperētur</i>."
          },
          clues: [
            { say: "<i>Fugit</i> has no <b>e</b> before its <b>-t</b>. This verb has.", eliminates: "sfn" },
            { say: "No infinitive hides inside.", eliminates: "cfn" }
          ],
          why: "<i>Fugiet</i> and <i>capiētur</i> are futures: vivid, and bad for the thief." },
        { id: "c33-nisi-7", type: "sentence", shuffle: true,
          prompt: "What does the highlighted word say here?",
          words: [n("Nēmō", "nom", "nēmō"), T(NISIQ("nisi")), n("rēx", "nom", "rēx"), n("hoc", "acc", "hic"), P(v("scit", "sciō", "knows"), ".")],
          translation: "No one <b>except</b> the king knows this.",
          options: meanings([["except", "except"], ["unless", "unless"], ["and", "and also"], ["than", "more than"]]), answer: "except",
          whyNot: {
            "unless": "“Unless” needs a verb after it. <i>Rēx</i> has none of its own.",
            "and": "“And also” is <i>et</i>. Then nobody would know it at all.",
            "than": "“More than” is <i>plūs quam</i>."
          },
          clues: [
            { say: "There is one verb in the sentence, and it belongs to <i>nēmō</i>.", eliminates: "unless" },
            { say: "The king does know it. The word sets him apart.", eliminates: "and" }
          ],
          why: "After <i>nēmō</i> and with no verb of its own, <i>nisi</i> is “except”: “no one except the king”." },
        { id: "c33-nisi-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The king loves no one <u>except</u> himself.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), n("nēminem", "acc", "nēmō"), T(EXCEPT()), pr("sē", "acc", "suī", "himself"), P(v("amat", "amō", "loves"), ".")],
          translation: "The king loves no one <b>except</b> himself.",
          options: forms(["nisi", "sī", "sed", "sine"]), answer: "nisi",
          whyNot: {
            "sī": "<i>Sī</i> is “if”. It would need a verb.",
            "sed": "<i>Sed</i> is “but”: “no one, but himself he does love”. Not “except”.",
            "sine": "<i>Sine</i> is “without”, with the ablative."
          },
          clues: [
            { say: "It must hold a “not”, or set someone apart.", eliminates: "sī" },
            { say: "<i>Sē</i> is an accusative here, like <i>nēminem</i>.", eliminates: "sine" }
          ],
          why: "<i>Nēminem nisi sē</i>: “no one except himself”. Both words stand in the same case." },
        { id: "c33-nisi-9", type: "sentence", shuffle: true,
          prompt: VERB_PROMPT,
          words: [NISI(), n("servus", "nom", "servus"), P(sv("essem", "sum", "I were"), ","), T(P(vq("fugerem", "fugiō", "flee", "subjunctive"), "."))],
          translation: "Unless I were a slave, I <b>would flee</b>.",
          options: meanings([["unreal", "I would flee"], ["then", "I was fleeing"], ["later", "I will flee"], ["gone", "I would have fled"]]), answer: "unreal",
          whyNot: {
            "then": "“I was fleeing” is <i>fugiēbam</i>.",
            "later": "“I will flee” is <i>fugiam</i>.",
            "gone": "“I would have fled” is <i>fūgissem</i>."
          },
          clues: [
            { say: "The stem has a short <b>u</b>: <i>fug-</i>, not <i>fūg-</i>.", eliminates: "gone" },
            { say: "<i>Fugere</i> hides inside: no future.", eliminates: "later" }
          ],
          why: "The speaker is a slave, so flight is only a thought: <i>essem</i>, <i>fugerem</i>, contrary to fact now." },
        { id: "c33-nisi-10", type: "choice", shuffle: true,
          prompt: LATIN("If they do not ask, we are silent."),
          options: forms(["Nisi rogant, tacēmus", "Sī rogant, tacēmus", "Nisi rogābunt, tacēbimus", "Nisi rogent, taceāmus"]), answer: "Nisi rogant, tacēmus",
          whyNot: {
            "Sī rogant, tacēmus": "The “not” is lost: “if they ask, we are silent”.",
            "Nisi rogābunt, tacēbimus": "Two futures: “we will be silent”.",
            "Nisi rogent, taceāmus": "Two subjunctives: “should … would”."
          },
          clues: [
            { say: "“If … not” is one word in Latin.", eliminates: "Sī rogant, tacēmus" },
            { say: "“We are silent” is a present indicative.", eliminates: "Nisi rogābunt, tacēbimus" }
          ],
          why: "<i>Nisi</i> carries the “not”. The verbs are two plain presents: a simple fact." },
        { id: "c33-nisi-11", type: "choice", shuffle: true,
          prompt: SAYS("Nisi errō, hoc vērum est."),
          options: meanings([["one", "Unless I err, this is true."], ["two", "If I err, this is true."], ["three", "I do not err. This is true."], ["four", "Unless this is true, I err."]]), answer: "one",
          whyNot: {
            "two": "That has no “not” in it: <i>sī errō</i>.",
            "three": "That claims it. <i>Nisi</i> leaves a small doubt.",
            "four": "The clause of <i>nisi</i> ends at the comma: <i>errō</i> belongs to it."
          },
          clues: [
            { say: "Which verb stands beside <i>nisi</i>?", eliminates: "four" },
            { say: "<i>Nisi</i> is more than <i>sī</i>.", eliminates: "two" }
          ],
          why: "A favorite of careful speakers: “unless I err”, or “if I am not making a mistake”." },
        { id: "c33-nisi-12", type: "choice", shuffle: true, gap: true,
          prompt: "“I will not dine unless you (sg.) <u>come</u>.”" + GAP_PROMPT,
          words: [NON("Nōn"), P(v("cēnābō", "cēnō", "I will dine"), ","), NISI("nisi"), T(P(v("veniēs", "veniō", "you (sg.) come"), "."))],
          translation: "I will not dine unless you (sg.) <b>come</b>.",
          options: forms(["veniēs", "venīs", "veniās", "vēnistī"]), answer: "veniēs",
          whyNot: {
            "venīs": "<i>Venīs</i> is a present. <i>Cēnābō</i> asks for a future.",
            "veniās": "<i>Veniās</i> is a subjunctive. Its partner is <i>cēnem</i>.",
            "vēnistī": "<i>Vēnistī</i> is “you (sg.) came”: the past."
          },
          clues: [
            { say: "The guest has not come so far.", eliminates: "vēnistī" },
            { say: "“I will” is an indicative. Match it.", eliminates: "veniās" }
          ],
          why: "The clause of <i>nisi</i> may stand last. The rule stays: future with future, <i>veniēs</i>." },
        { id: "c33-nisi-13", type: "sentence", shuffle: true,
          prompt: IF_PROMPT,
          words: [T(NISI()), n("fīliī", "nom", "fīlius"), P(sv("vocent", "vocō", "should call"), ","), P(sv("dormiāmus", "dormiō", "we would sleep"), ".")],
          translation: "<b>Unless</b> the sons should call, we would sleep.",
          options: ifs(["flv", "fmv", "cfn", "sfn"]), answer: "flv",
          whyNot: {
            "fmv": "That takes <i>vocābunt</i> and <i>dormiēmus</i>.",
            "cfn": "That takes <i>vocārent</i> and <i>dormīrēmus</i>.",
            "sfn": "The facts are <i>vocant</i> and <i>dormīmus</i>."
          },
          clues: [
            { say: "No <b>-bu-</b> stands in the first verb.", eliminates: "fmv" },
            { say: "No infinitive hides inside.", eliminates: "cfn" }
          ],
          why: "Two present subjunctives after <i>nisi</i>, as after <i>sī</i>: “should … would”." },
        { id: "c33-nisi-14", type: "choice", shuffle: true,
          prompt: "Which conditions can <i>nisi</i> open?",
          options: meanings([["all", "all six kinds"], ["facts", "simple facts alone"], ["soon", "those of the future alone"], ["false", "those that are not so"]]), answer: "all",
          whyNot: {
            "facts": "<i>Nisi vēnissēs, …</i> is right too, and it is no fact.",
            "soon": "<i>Nisi errō, …</i> speaks of now.",
            "false": "<i>Nisi errō, …</i> takes an indicative and is right."
          },
          clues: [
            { say: "Think of <i>nisi errō, hoc vērum est</i>.", eliminates: "soon" },
            { say: "Think of <i>nisi cucurrissem, cecidissem</i>.", eliminates: "facts" }
          ],
          why: "<i>Nisi</i> does what <i>sī</i> does and adds the “not”. The verbs name the kind, not the little word." }
      ]
    },
    /* ============================ FILE 9 ============================ */
    {
      id: "c33-half", n: 9, title: "The Other Half", notebook: "c33-if",
      blurb: "One verb is given. Find the one that belongs to it.",
      briefing: [
        { mood: "wave",
          say: "Half a condition lies on my desk. The other verb was torn away. You will find it!" },
        { mood: "point",
          say: "Ask the verb that is left for its mood and its tense. The missing one nearly always has the same." },
        { mood: "think", show: "recap",
          say: "Then ask who does it, and whether it is active or passive. The English tells you both." },
        { mood: "search",
          say: "<i>Sum</i>, <i>possum</i>, <i>volō</i> and <i>ferō</i> obey the same rule as all the rest. Only their forms are their own." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "first: indicative or subjunctive?" },
          { k: "verb", text: "then: the same tense as its partner" },
          { k: "verb", text: "then: the person, active or passive" },
          { k: "verb", text: "sim, essem, fuissem; velim, vellem, voluissem" }
        ]
      },
      questions: [
        { id: "c33-half-1", type: "choice", shuffle: true, gap: true,
          prompt: "“If you (sg.) wish, you <u>can</u>.”" + GAP_PROMPT,
          words: [SI(), P(v("vīs", "volō", "you (sg.) wish"), ","), T(P(v("potes", "possum", "you (sg.) can"), "."))],
          translation: "If you (sg.) wish, you <b>can</b>.",
          options: forms(["potes", "poteris", "possīs", "possēs"]), answer: "potes",
          whyNot: {
            "poteris": "<i>Poteris</i> is “you (sg.) will be able”. Its partner is <i>volēs</i>.",
            "possīs": "<i>Possīs</i> is a subjunctive. Its partner is <i>velīs</i>.",
            "possēs": "<i>Possēs</i> is “you (sg.) would be able”. Its partner is <i>vellēs</i>."
          },
          clues: [
            { say: "<i>Vīs</i> is a plain present.", eliminates: "poteris" },
            { say: "And it is an indicative.", eliminates: "possēs" }
          ],
          why: "<i>Vīs</i> and <i>potes</i>: two present indicatives. Whoever wants to, can." },
        { id: "c33-half-2", type: "choice", shuffle: true, gap: true,
          prompt: "“If they <u>bring</u> water, we will drink.”" + GAP_PROMPT,
          words: [SI(), n("aquam", "acc", "aqua"), T(P(v("ferent", "ferō", "they bring"), ",")), P(v("bibēmus", "bibō", "we will drink"), ".")],
          translation: "If they <b>bring</b> water, we will drink.",
          options: forms(["ferent", "ferunt", "ferant", "ferrent"]), answer: "ferent",
          whyNot: {
            "ferunt": "<i>Ferunt</i> is a present. Its partner is <i>bibimus</i>.",
            "ferant": "<i>Ferant</i> is “if they should bring”. Its partner is <i>bibāmus</i>.",
            "ferrent": "<i>Ferrent</i> is “if they were bringing”. Its partner is <i>biberēmus</i>."
          },
          clues: [
            { say: "<i>Bibēmus</i> is “we will drink”: no subjunctive.", eliminates: "ferant" },
            { say: "It looks forward.", eliminates: "ferunt" }
          ],
          why: "<i>Bibēmus</i> is a future, so <i>ferō</i> takes its future as well: <i>ferent</i>, “bring”." },
        { id: "c33-half-3", type: "choice", shuffle: true, gap: true,
          prompt: "“If the thief should come, he <u>would be caught</u>.”" + GAP_PROMPT,
          words: [SI(), n("fūr", "nom", "fūr"), P(sv("veniat", "veniō", "should come"), ","), T(P(spv("capiātur", "capiō", "would be caught"), "."))],
          translation: "If the thief should come, he <b>would be caught</b>.",
          options: forms(["capiātur", "capiat", "capiētur", "caperētur"]), answer: "capiātur",
          whyNot: {
            "capiat": "<i>Capiat</i> is active: “he would catch”.",
            "capiētur": "<i>Capiētur</i> is “he will be caught”, with an <b>-ē-</b>.",
            "caperētur": "<i>Caperētur</i> pairs with <i>venīret</i>."
          },
          clues: [
            { say: "He does not catch. He gets caught.", eliminates: "capiat" },
            { say: "<i>Veniat</i> has no infinitive inside.", eliminates: "caperētur" }
          ],
          why: "Present subjunctive like <i>veniat</i>, and passive: <i>capiātur</i>, with <b>-ā-</b> and <b>-tur</b>." },
        { id: "c33-half-4", type: "choice", shuffle: true, gap: true,
          prompt: "“If they <u>wished</u>, they would come.”" + GAP_PROMPT,
          words: [SI(), T(P(sv("vellent", "volō", "they wished"), ",")), P(sv("venīrent", "veniō", "they would come"), ".")],
          translation: "If they <b>wished</b>, they would come.",
          options: forms(["vellent", "volēbant", "velint", "volent"]), answer: "vellent",
          whyNot: {
            "volēbant": "<i>Volēbant</i> is a fact: they really wished it.",
            "velint": "<i>Velint</i> is “if they should wish”. Its partner is <i>veniant</i>.",
            "volent": "<i>Volent</i> is a future. Its partner is <i>venient</i>."
          },
          clues: [
            { say: "<i>Venīrent</i> holds a whole infinitive.", eliminates: "velint" },
            { say: "They do not wish it. So it is no fact.", eliminates: "volēbant" }
          ],
          why: "<i>Velle</i> and <b>-nt</b>: <i>vellent</i>. “If they wished” is a picture that is false now." },
        { id: "c33-half-5", type: "choice", shuffle: true, gap: true,
          prompt: "“If they had asked, I <u>would have brought</u> help.”" + GAP_PROMPT,
          words: [SI(), P(sv("rogāvissent", "rogō", "they had asked"), ","), n("opem", "acc", "ops"), T(P(sv("tulissem", "ferō", "I would have brought"), "."))],
          translation: "If they had asked, I <b>would have brought</b> help.",
          options: forms(["tulissem", "tuleram", "ferrem", "tulerō"]), answer: "tulissem",
          whyNot: {
            "tuleram": "<i>Tuleram</i> is a fact: “I had brought”.",
            "ferrem": "<i>Ferrem</i> is of now: “I would bring”.",
            "tulerō": "<i>Tulerō</i> looks forward: “I will have brought”."
          },
          clues: [
            { say: "The help never came. So it is no fact.", eliminates: "tuleram" },
            { say: "It belongs to the past, not to the future.", eliminates: "tulerō" }
          ],
          why: "The perfect stem of <i>ferō</i> is <i>tul-</i>: <i>tulissem</i>, beside <i>rogāvissent</i>. <i>Opem ferre</i> is “to bring help”." },
        { id: "c33-half-6", type: "choice", shuffle: true, gap: true,
          prompt: "“If they fled, they <u>were conquered</u>.”" + GAP_PROMPT,
          words: [SI(), P(v("fūgērunt", "fugiō", "they fled"), ","), T(P(ppv("victī sunt", "vincō", "they were conquered"), "."))],
          translation: "If they fled, they <b>were conquered</b>.",
          options: forms(["victī sunt", "vincuntur", "vincentur", "victī essent"]), answer: "victī sunt",
          whyNot: {
            "vincuntur": "<i>Vincuntur</i> is a present: “they are being conquered”.",
            "vincentur": "<i>Vincentur</i> is “they will be conquered”.",
            "victī essent": "<i>Victī essent</i> is “they would have been conquered”."
          },
          clues: [
            { say: "<i>Fūgērunt</i> is a fact. So is its partner.", eliminates: "victī essent" },
            { say: "And it looks back.", eliminates: "vincentur" }
          ],
          why: "Two facts of the past. The passive of the perfect takes two words: <i>victī sunt</i>." },
        { id: "c33-half-7", type: "choice", shuffle: true, gap: true,
          prompt: "“If we work, we <u>will be able</u> to sleep.”" + GAP_PROMPT,
          words: [SI(), P(v("labōrābimus", "labōrō", "we work"), ","), inf("dormīre", "dormiō", "to sleep"), T(P(v("poterimus", "possum", "we will be able"), "."))],
          translation: "If we work, we <b>will be able</b> to sleep.",
          options: forms(["poterimus", "possumus", "possīmus", "potuimus"]), answer: "poterimus",
          whyNot: {
            "possumus": "<i>Possumus</i> is a present: “we are able”.",
            "possīmus": "<i>Possīmus</i> is a subjunctive: “we would be able”.",
            "potuimus": "<i>Potuimus</i> is “we were able”."
          },
          clues: [
            { say: "The sign <b>-bi-</b> looks forward.", eliminates: "potuimus" },
            { say: "“Will” is no “would”.", eliminates: "possīmus" }
          ],
          why: "<i>Labōrābimus</i> is a future, and so is <i>poterimus</i>. First the work, then the bed!" },
        { id: "c33-half-8", type: "choice", shuffle: true, gap: true,
          prompt: "“If they <u>should prefer</u> it, we would stay.”" + GAP_PROMPT,
          words: [SI(), T(P(sv("mālint", "mālō", "they should prefer"), ",")), P(sv("maneāmus", "(re)maneō", "we would stay"), ".")],
          translation: "If they <b>should prefer</b> it, we would stay.",
          options: forms(["mālint", "mālunt", "mālent", "māllent"]), answer: "mālint",
          whyNot: {
            "mālunt": "<i>Mālunt</i> is a fact: “they prefer”.",
            "mālent": "<i>Mālent</i> is a future: “they will prefer”.",
            "māllent": "<i>Māllent</i> is “if they preferred”. Its partner is <i>manērēmus</i>."
          },
          clues: [
            { say: "One <b>l</b> or two? The infinitive <i>mālle</i> has two.", eliminates: "māllent" },
            { say: "<i>Maneāmus</i> is a subjunctive.", eliminates: "mālunt" }
          ],
          why: "<i>Mālint</i>, like <i>sint</i>: a present subjunctive beside <i>maneāmus</i>." },
        { id: "c33-half-9", type: "choice", shuffle: true, gap: true,
          prompt: "“If you (pl.) were listening, you <u>would be</u> wise.”" + GAP_PROMPT,
          words: [SI(), P(sv("audīrētis", "audiō", "you (pl.) were listening"), ","), pr("sapientēs", "nom", "sapiēns", "wise"), T(P(sv("essētis", "sum", "you (pl.) would be"), "."))],
          translation: "If you (pl.) were listening, you <b>would be</b> wise.",
          options: forms(["essētis", "erātis", "eritis", "sītis"]), answer: "essētis",
          whyNot: {
            "erātis": "<i>Erātis</i> is a fact: “you (pl.) were”.",
            "eritis": "<i>Eritis</i> is “you (pl.) will be”.",
            "sītis": "<i>Sītis</i> pairs with <i>audiātis</i>."
          },
          clues: [
            { say: "<i>Audīre</i> hides in the first verb.", eliminates: "sītis" },
            { say: "“Would” is no plain future.", eliminates: "eritis" }
          ],
          why: "<i>Audīre</i> with <b>-tis</b>, <i>esse</i> with <b>-tis</b>: two imperfect subjunctives." },
        { id: "c33-half-10", type: "choice", shuffle: true, gap: true,
          prompt: "“If they <u>had been warned</u>, they would have fled.”" + GAP_PROMPT,
          words: [SI(), T(P(spv("monitī essent", "moneō", "they had been warned"), ",")), P(sv("fūgissent", "fugiō", "they would have fled"), ".")],
          translation: "If they <b>had been warned</b>, they would have fled.",
          options: forms(["monitī essent", "monitī erant", "monērentur", "monuissent"]), answer: "monitī essent",
          whyNot: {
            "monitī erant": "<i>Monitī erant</i> is a fact. But nobody warned them.",
            "monērentur": "<i>Monērentur</i> is of now: “if they were being warned”.",
            "monuissent": "<i>Monuissent</i> is active: “if they had warned”."
          },
          clues: [
            { say: "They give no warning. They should have got one.", eliminates: "monuissent" },
            { say: "<i>Fūgissent</i> is no indicative.", eliminates: "monitī erant" }
          ],
          why: "<i>Monitī</i> with <i>essent</i>: the pluperfect subjunctive passive, a partner for <i>fūgissent</i>." },
        { id: "c33-half-11", type: "choice", shuffle: true, gap: true,
          prompt: "“If the gate <u>is open</u>, the slaves flee.”" + GAP_PROMPT,
          words: [SI(), n("porta", "nom", "porta"), T(P(v("patet", "pateō", "is open"), ",")), n("servī", "nom", "servus"), P(v("fugiunt", "fugiō", "flee"), ".")],
          translation: "If the gate <b>is open</b>, the slaves flee.",
          options: forms(["patet", "patēbit", "pateat", "patuit"]), answer: "patet",
          whyNot: {
            "patēbit": "<i>Patēbit</i> is a future. Its partner is <i>fugient</i>.",
            "pateat": "<i>Pateat</i> is a subjunctive. Its partner is <i>fugiant</i>.",
            "patuit": "<i>Patuit</i> is the past. Its partner is <i>fūgērunt</i>."
          },
          clues: [
            { say: "<i>Fugiunt</i> is an indicative.", eliminates: "pateat" },
            { say: "It happens now, each time.", eliminates: "patuit" }
          ],
          why: "<i>Patet</i> and <i>fugiunt</i>: a simple fact of the present." },
        { id: "c33-half-12", type: "choice", shuffle: true, gap: true,
          prompt: "“If they <u>wanted</u> peace, they were good.”" + GAP_PROMPT,
          words: [SI(), n("pācem", "acc", "pāx"), T(P(v("voluērunt", "volō", "they wanted"), ",")), pr("bonī", "nom", "bonus", "good"), P(v("fuērunt", "sum", "they were"), ".")],
          translation: "If they <b>wanted</b> peace, they were good.",
          options: forms(["voluērunt", "volunt", "voluissent", "vellent"]), answer: "voluērunt",
          whyNot: {
            "volunt": "<i>Volunt</i> is “they want”: the present.",
            "voluissent": "<i>Voluissent</i> pairs with <i>fuissent</i>: “would have been”.",
            "vellent": "<i>Vellent</i> pairs with <i>essent</i>: “would be”."
          },
          clues: [
            { say: "There is no “would” in the English.", eliminates: "vellent" },
            { say: "<i>Fuērunt</i> looks back.", eliminates: "volunt" }
          ],
          why: "No “would”, so “wanted” is a fact here: the perfect <i>voluērunt</i>, beside <i>fuērunt</i>." },
        { id: "c33-half-13", type: "choice", shuffle: true, gap: true,
          prompt: "“If I were calling, I <u>would be heard</u>.”" + GAP_PROMPT,
          words: [SI(), P(sv("vocārem", "vocō", "I were calling"), ","), T(P(spv("audīrer", "audiō", "I would be heard"), "."))],
          translation: "If I were calling, I <b>would be heard</b>.",
          options: forms(["audīrer", "audīrem", "audiēbar", "audiar"]), answer: "audīrer",
          whyNot: {
            "audīrem": "<i>Audīrem</i> is active: “I would hear”.",
            "audiēbar": "<i>Audiēbar</i> is a fact: “I was being heard”.",
            "audiar": "<i>Audiar</i> is “I will be heard”."
          },
          clues: [
            { say: "Others do the hearing. The verb is passive.", eliminates: "audīrem" },
            { say: "<i>Vocārem</i> holds an infinitive. So does its partner.", eliminates: "audiēbar" }
          ],
          why: "<i>Audīre</i> and the passive <b>-r</b>. The first half is active, the second passive: that is allowed." },
        { id: "c33-half-14", type: "choice", shuffle: true, gap: true,
          prompt: "“If you (sg.) <u>conquer</u> anger, you will be free.”" + GAP_PROMPT,
          words: [SI(), n("īram", "acc", "īra", { g: "anger" }), T(P(v("vīceris", "vincō", "you (sg.) conquer"), ",")), pr("līber", "nom", "līber", "free"), P(v("eris", "sum", "you (sg.) will be"), ".")],
          translation: "If you (sg.) <b>conquer</b> anger, you will be free.",
          options: forms(["vīceris", "vīcistī", "vīcissēs", "vincerēs"]), answer: "vīceris",
          whyNot: {
            "vīcistī": "<i>Vīcistī</i> is “you (sg.) conquered”: the past.",
            "vīcissēs": "<i>Vīcissēs</i> pairs with <i>fuissēs</i>.",
            "vincerēs": "<i>Vincerēs</i> pairs with <i>essēs</i>."
          },
          clues: [
            { say: "<i>Eris</i> is an indicative.", eliminates: "vincerēs" },
            { say: "The battle is still to be won.", eliminates: "vīcistī" }
          ],
          why: "First the victory, then the freedom: a future perfect, <i>vīceris</i>, beside a future." }
      ]
    },
    /* ============================ FILE 10 ============================ */
    {
      id: "c33-mixed", n: 10, title: "Then and Now", notebook: "c33-if",
      blurb: "Two times in one condition, and orders after an “if”.",
      briefing: [
        { mood: "wave",
          say: "“If you had listened, you would know it now.” Two times in one sentence: the listening then, the knowing now." },
        { mood: "point",
          say: "Latin says just that. Pluperfect subjunctive for then, imperfect subjunctive for now: <i>Sī audīvissēs, nunc scīrēs</i>." },
        { mood: "think", show: "recap",
          say: "Such a condition is called mixed. Its English sign is <b>had … would now</b>." },
        { mood: "search", point: "notebook",
          say: "And after an “if” an order may follow: <i>Sī mē amās, venī!</i> “If you (sg.) love me, come!” The kinds are in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "mixed: pluperfect, then imperfect subjunctive" },
          { k: "verb", text: "English: if … had, … would now" },
          { k: "verb", text: "the “if” lies in the past, the rest is now" },
          { k: "verb", text: "after a condition an order may follow" }
        ]
      },
      questions: [
        { id: "c33-mixed-1", type: "choice", shuffle: true,
          prompt: "<i>Sī didicissēs, nunc scīrēs.</i> What lies in the past?",
          options: meanings([["study", "the learning"], ["mind", "the knowing"], ["both", "both of them"], ["neither", "neither of them"]]), answer: "study",
          whyNot: {
            "mind": "Beside <i>scīrēs</i> stands <i>nunc</i>, “now”.",
            "both": "Look at the tenses. They are not the same.",
            "neither": "<i>Didicissēs</i> has <b>-issē-</b>: “you (sg.) had learned”."
          },
          clues: [
            { say: "<i>Nunc</i> is “now”. Which verb does it belong to?", eliminates: "mind" },
            { say: "One of the verbs has a perfect stem, <i>didic-</i>.", eliminates: "neither" }
          ],
          why: "“If you (sg.) had learned it, you would know it now.” <i>Didicissēs</i> looks back, <i>scīrēs</i> is of now." },
        { id: "c33-mixed-2", type: "sentence", shuffle: true,
          prompt: IF_PROMPT,
          words: [T(SI()), P(sv("audīvissent", "audiō", "they had heard"), ","), NUNC(), P(sv("tacērent", "taceō", "they would be silent"), ".")],
          translation: "<b>If</b> they had heard, they would be silent now.",
          options: ifs(["mix", "cft", "cfn", "sft"]), answer: "mix",
          whyNot: {
            "cft": "That takes a second <b>-isse-</b>: <i>tacuissent</i>.",
            "cfn": "That takes <i>audīrent</i> in the first half.",
            "sft": "Facts of the past are <i>audīvērunt</i> and <i>tacuērunt</i>."
          },
          clues: [
            { say: "Compare the tenses of the two verbs.", eliminates: "cft" },
            { say: "Neither of them is an indicative.", eliminates: "sft" }
          ],
          why: "<i>Audīvissent</i> then, <i>tacērent</i> now: two tenses, so a mixed condition." },
        { id: "c33-mixed-3", type: "choice", shuffle: true, gap: true,
          prompt: "“If they <u>had conquered</u>, they would be free now.”" + GAP_PROMPT,
          words: [SI(), T(P(sv("vīcissent", "vincō", "they had conquered"), ",")), NUNC(), pr("līberī", "nom", "līber", "free"), P(sv("essent", "sum", "they would be"), ".")],
          translation: "If they <b>had conquered</b>, they would be free now.",
          options: forms(["vīcissent", "vincerent", "vīcerant", "vincant"]), answer: "vīcissent",
          whyNot: {
            "vincerent": "<i>Vincerent</i> is of now: “if they were conquering”.",
            "vīcerant": "<i>Vīcerant</i> is a fact: “they had conquered”. They did not.",
            "vincant": "<i>Vincant</i> is “if they should conquer”."
          },
          clues: [
            { say: "The battle lies in the past.", eliminates: "vincant" },
            { say: "It was lost. So the verb tells no fact.", eliminates: "vīcerant" }
          ],
          why: "The battle was then, the freedom would be now: <i>vīcissent</i>, but <i>essent</i>." },
        { id: "c33-mixed-4", type: "choice", shuffle: true, gap: true,
          prompt: "“If I had slept, I <u>would be well</u> now.”" + GAP_PROMPT,
          words: [SI(), P(sv("dormīvissem", "dormiō", "I had slept"), ","), NUNC(), T(P(sv("valērem", "valeō", "I would be well"), "."))],
          translation: "If I had slept, I <b>would be well</b> now.",
          options: forms(["valērem", "valuissem", "valēbam", "valeō"]), answer: "valērem",
          whyNot: {
            "valuissem": "<i>Valuissem</i> is “I would have been well”, back then.",
            "valēbam": "<i>Valēbam</i> is a fact: “I was well”.",
            "valeō": "<i>Valeō</i> is a fact: “I am well”. The speaker is not."
          },
          clues: [
            { say: "<i>Nunc</i>: the main verb is of this moment.", eliminates: "valuissem" },
            { say: "“Would” is no fact.", eliminates: "valeō" }
          ],
          why: "The night is over, the headache is now. <i>Nunc</i> calls for the imperfect subjunctive: <i>valērem</i>." },
        { id: "c33-mixed-5", type: "choice", shuffle: true,
          prompt: SAYS("Sī didicissem, scīrem."),
          options: meanings([["one", "If I had learned, I would know."], ["two", "If I learn, I will know."], ["three", "I learned, and now I know."], ["four", "If I should learn, I would know."]]), answer: "one",
          whyNot: {
            "two": "“I will know” is a future. Neither of these verbs is one.",
            "three": "That tells facts: <i>didicī et nunc sciō</i>.",
            "four": "“Should” takes a present subjunctive. <i>Didicissem</i> has <b>-isse-</b>."
          },
          clues: [
            { say: "<b>-isse-</b> is no indicative.", eliminates: "three" },
            { say: "<i>Didic-</i> is a perfect stem: it looks back.", eliminates: "two" }
          ],
          why: "<i>Didicissem</i>, “I had learned”, then. <i>Scīrem</i>, “I would know”, now. I did not learn it." },
        { id: "c33-mixed-6", type: "choice", shuffle: true,
          prompt: LATIN("If I had stayed, I would know."),
          options: forms(["Sī mānsissem, scīrem", "Sī manērem, scīrem", "Sī mānsissem, scīvissem", "Sī mānsī, sciō"]), answer: "Sī mānsissem, scīrem",
          whyNot: {
            "Sī manērem, scīrem": "That is “if I were staying”: the staying is moved to now.",
            "Sī mānsissem, scīvissem": "That is “I would have known”: the knowing is moved to then.",
            "Sī mānsī, sciō": "Those are facts. But I went away."
          },
          clues: [
            { say: "“Would” is no fact.", eliminates: "Sī mānsī, sciō" },
            { say: "“Would know”, not “would have known”.", eliminates: "Sī mānsissem, scīvissem" }
          ],
          why: "“Had stayed” is <b>-isse-</b>, “would know” is the infinitive <i>scīre</i> with <b>-m</b>." },
        { id: "c33-mixed-7", type: "choice", shuffle: true, gap: true,
          prompt: "“If father had called, I <u>would be coming</u> now.”" + GAP_PROMPT,
          words: [SI(), n("pater", "nom", "pater"), P(sv("vocāvisset", "vocō", "had called"), ","), NUNC(), T(P(sv("venīrem", "veniō", "I would be coming"), "."))],
          translation: "If father had called, I <b>would be coming</b> now.",
          options: forms(["venīrem", "vēnissem", "veniam", "veniēbam"]), answer: "venīrem",
          whyNot: {
            "vēnissem": "<i>Vēnissem</i> is “I would have come”: past and gone.",
            "veniam": "<i>Veniam</i> is “I will come” or “I would come” one day.",
            "veniēbam": "<i>Veniēbam</i> is a fact: “I was coming”."
          },
          clues: [
            { say: "A little word in the sentence names the time.", eliminates: "vēnissem" },
            { say: "I stay at home. So it is no fact.", eliminates: "veniēbam" }
          ],
          why: "He did not call then, so I am not coming now: <i>vocāvisset</i>, but <i>venīrem</i>." },
        { id: "c33-mixed-8", type: "choice", shuffle: true,
          prompt: IFEN("If you (sg.) had asked, you would know it now."),
          options: ifs(["mix", "cft", "flv", "sft"]), answer: "mix",
          whyNot: {
            "cft": "That kind says “you (sg.) would have known it”.",
            "flv": "That kind says “if you (sg.) should ask”.",
            "sft": "That kind says “if you (sg.) asked, you knew it”."
          },
          clues: [
            { say: "“Had” is no “should”.", eliminates: "flv" },
            { say: "“Would” tells no fact.", eliminates: "sft" }
          ],
          why: "“Had asked” then, “would know” now. In Latin <i>sī rogāvissēs, nunc scīrēs</i>." },
        { id: "c33-mixed-9", type: "choice", shuffle: true,
          prompt: "What does a mixed condition mix?",
          options: meanings([["times", "past and present"], ["voices", "active and passive"], ["people", "two different speakers"], ["facts", "a question and an answer"]]), answer: "times",
          whyNot: {
            "voices": "Active and passive may stand side by side in every kind.",
            "people": "The speaker is one and the same.",
            "facts": "Neither half asks anything."
          },
          clues: [
            { say: "Think of <i>didicissem</i> and <i>scīrem</i>. Both are active.", eliminates: "voices" },
            { say: "“I had learned”, “I would know”: who speaks?", eliminates: "people" }
          ],
          why: "The “if” lies in the past, what would follow from it lies in the present." },
        { id: "c33-mixed-10", type: "choice", shuffle: true, gap: true,
          prompt: "“If you (sg.) love me, <u>help</u>!”" + GAP_PROMPT,
          words: [SI(), pr("mē", "acc", "ego", "me"), P(v("amās", "amō", "you (sg.) love"), ","), T(P(iv("iuvā", "iuvō", "help!"), "!"))],
          translation: "If you (sg.) love me, <b>help</b>!",
          options: forms(["iuvā", "iuvās", "iuvāre", "iuvēs"]), answer: "iuvā",
          whyNot: {
            "iuvās": "<i>Iuvās</i> is a statement: “you (sg.) help”.",
            "iuvāre": "<i>Iuvāre</i> is “to help”.",
            "iuvēs": "<i>Iuvēs</i> is a subjunctive: “you (sg.) would help”."
          },
          clues: [
            { say: "The sentence ends in “!”. Somebody gets an order.", eliminates: "iuvās" },
            { say: "It is not “would help”.", eliminates: "iuvēs" }
          ],
          why: "After a condition an order may follow. To one person the bare stem is enough: <i>iuvā!</i>" },
        { id: "c33-mixed-11", type: "sentence", shuffle: true,
          prompt: MOOD_PROMPT,
          words: [SI(), n("rēgem", "acc", "rēx"), P(v("timētis", "timeō", "you (pl.) fear"), ","), T(P(vq("fugite", "fugiō", "flee", "imperative"), "!"))],
          translation: "If you (pl.) fear the king, <b>flee</b>!",
          options: moods(), answer: "imp",
          whyNot: {
            "ind": "“You (pl.) flee” is <i>fugitis</i>.",
            "subj": "The subjunctives are <i>fugiātis</i> and <i>fugerētis</i>.",
            "inf": "The infinitive is <i>fugere</i>."
          },
          clues: [
            { say: "It ends in <b>-te</b>, not in <b>-re</b>.", eliminates: "inf" },
            { say: "“You (pl.) flee” would end in <b>-tis</b>.", eliminates: "ind" }
          ],
          why: "<i>Fugite!</i> is an order to more than one. The condition before it is a plain present." },
        { id: "c33-mixed-12", type: "choice", shuffle: true, gap: true,
          prompt: "“If the king <u>comes</u>, be silent (pl.)!”" + GAP_PROMPT,
          words: [SI(), n("rēx", "nom", "rēx"), T(P(v("veniet", "veniō", "comes"), ",")), P(iv("tacēte", "taceō", "be silent (pl.)!"), "!")],
          translation: "If the king <b>comes</b>, be silent (pl.)!",
          options: forms(["veniet", "venīret", "vēnisset", "venīre"]), answer: "veniet",
          whyNot: {
            "venīret": "<i>Venīret</i> is “if he were coming”, but he is not.",
            "vēnisset": "<i>Vēnisset</i> is “if he had come”, but he did not.",
            "venīre": "<i>Venīre</i> is “to come”. It names no person."
          },
          clues: [
            { say: "The verb needs a person: <b>-t</b>.", eliminates: "venīre" },
            { say: "The coming is still open.", eliminates: "vēnisset" }
          ],
          why: "The order is for later, so the condition looks forward too: <i>veniet</i>. English says “if he comes”." },
        { id: "c33-mixed-13", type: "choice", shuffle: true,
          prompt: AGAIN("Sī venīret, gaudērem.", "as a simple fact of the present"),
          options: forms(["Sī venit, gaudeō", "Sī veniet, gaudēbō", "Sī veniat, gaudeam", "Sī vēnisset, gaudērem"]), answer: "Sī venit, gaudeō",
          whyNot: {
            "Sī veniet, gaudēbō": "Those are futures: “if he / she comes, I will be glad”.",
            "Sī veniat, gaudeam": "That is “should … would”.",
            "Sī vēnisset, gaudērem": "That is a mixed one: “had … would now”."
          },
          clues: [
            { say: "A fact needs indicatives.", eliminates: "Sī veniat, gaudeam" },
            { say: "It happens now, not later.", eliminates: "Sī veniet, gaudēbō" }
          ],
          why: "Two present indicatives: <i>venit</i>, with a short <b>e</b>, and <i>gaudeō</i>." },
        { id: "c33-mixed-14", type: "sentence", shuffle: true,
          prompt: VERB_PROMPT,
          words: [SI(), n("amīcī", "nom", "amīcus"), P(sv("fuissēmus", "sum", "we had been"), ","), NUNC(), T(P(vq("rīdērēmus", "rīdeō", "laugh", "subjunctive"), "."))],
          translation: "If we had been friends, we <b>would laugh</b> now.",
          options: meanings([["unreal", "we would laugh"], ["gone", "we would have laughed"], ["then", "we were laughing"], ["later", "we will laugh"]]), answer: "unreal",
          whyNot: {
            "gone": "“We would have laughed” is <i>rīsissēmus</i>.",
            "then": "“We were laughing” is <i>rīdēbāmus</i>.",
            "later": "“We will laugh” is <i>rīdēbimus</i>."
          },
          clues: [
            { say: "The stem is <i>rīdē-</i>, not <i>rīs-</i>.", eliminates: "gone" },
            { say: "The sign <b>-bi-</b> is missing.", eliminates: "later" }
          ],
          why: "<i>Rīdēre</i> with <b>-mus</b>, beside <i>nunc</i>: what would be going on now, if things had been different." }
      ]
    },
    /* ============================ FILE 11 ============================ */
    {
      id: "c33-quis", n: 11, title: "Anyone, Anything", notebook: "c33-if",
      blurb: "After sī, nisi and nē, quis no longer asks “who?”.",
      briefing: [
        { mood: "wave",
          say: "<i>Quis</i> asks “who?”. You have known that for a long time. But look what <i>sī</i> does to it!" },
        { mood: "point",
          say: "<i>Sī quis vocat, veniō</i>: “If anyone calls, I come.” After <i>sī</i>, <i>nisi</i> and <i>nē</i> the word means “anyone”, and <i>quid</i> “anything”." },
        { mood: "think", show: "recap",
          say: "It is short for <i>aliquis</i>. After these little words the <i>ali-</i> falls away." },
        { mood: "search",
          say: "Its cases stay the same: <i>quis</i>, <i>quem</i>, <i>cui</i>. And <i>nē quis</i> is “so that no one”: “not” and “anyone” together." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "sī quis: if anyone; sī quid: if anything" },
          { k: "acc", text: "sī quem: if … anyone (the object)" },
          { k: "dat", text: "sī cui: if … to anyone" },
          { k: "verb", text: "nisi quis: unless anyone" },
          { k: "verb", text: "nē quis: so that no one" }
        ]
      },
      questions: [
        { id: "c33-quis-1", type: "sentence", shuffle: true,
          prompt: "What does the highlighted word say here?",
          words: [SI(), T(pr("quis", "nom", "quis", "who?; anyone, someone")), P(v("vocat", "vocō", "calls"), ","), P(v("venīmus", "veniō", "we come"), ".")],
          translation: "If <b>anyone</b> calls, we come.",
          options: meanings([["any", "anyone"], ["asks", "who?"], ["every", "each one"], ["none", "no one"]]), answer: "any",
          whyNot: {
            "asks": "The sentence asks nothing. <i>Sī</i> stands before the word.",
            "every": "“Each one” is <i>quisque</i>.",
            "none": "“No one” is <i>nēmō</i>."
          },
          clues: [
            { say: "The sentence ends with a period, not with a “?”.", eliminates: "asks" },
            { say: "There is no “not” in it.", eliminates: "none" }
          ],
          why: "After <i>sī</i> the word <i>quis</i> no longer asks. It means “anyone”, whoever it may be." },
        { id: "c33-quis-2", type: "choice", shuffle: true, gap: true,
          prompt: "“If <u>anyone</u> flees, he will be caught.”" + GAP_PROMPT,
          words: [SI(), T(ANYONE()), P(v("fugiet", "fugiō", "flees"), ","), P(pv("capiētur", "capiō", "will be caught"), ".")],
          translation: "If <b>anyone</b> flees, he will be caught.",
          options: forms(["quis", "quem", "quid", "nēmō"]), answer: "quis",
          whyNot: {
            "quem": "<i>Quem</i> is the object. Here the word is the subject of <i>fugiet</i>.",
            "quid": "<i>Quid</i> is “anything”: a thing does not flee.",
            "nēmō": "<i>Nēmō</i> is “no one”: “if no one flees”."
          },
          clues: [
            { say: "A person is meant.", eliminates: "quid" },
            { say: "The person does the fleeing: the nominative.", eliminates: "quem" }
          ],
          why: "Subject and person: <i>quis</i>. After <i>sī</i> it is “anyone”." },
        { id: "c33-quis-3", type: "choice", shuffle: true, gap: true,
          prompt: "“If you (sg.) see <u>anything</u>, tell me!”" + GAP_PROMPT,
          words: [SI(), T(ANYTHING()), P(v("vidēs", "videō", "you (sg.) see"), ","), iv("dīc", "dīcō", "tell!"), P(pr("mihi", "dat", "ego", "to me"), "!")],
          translation: "If you (sg.) see <b>anything</b>, tell me!",
          options: forms(["quid", "quis", "quem", "nihil"]), answer: "quid",
          whyNot: {
            "quis": "<i>Quis</i> is “anyone”, and a nominative.",
            "quem": "<i>Quem</i> is “anyone”, a person.",
            "nihil": "<i>Nihil</i> is “nothing”: “if you (sg.) see nothing”."
          },
          clues: [
            { say: "A thing is meant, not a person.", eliminates: "quem" },
            { say: "“Anything” has no “not” in it.", eliminates: "nihil" }
          ],
          why: "<i>Quid</i> is neuter: “anything”. Here it is the object of <i>vidēs</i>." },
        { id: "c33-quis-4", type: "choice", shuffle: true, gap: true,
          prompt: "“If we see <u>anyone</u>, we will flee.”" + GAP_PROMPT,
          words: [SI(), T(ANYONE("quem", "acc")), P(v("vidēbimus", "videō", "we see"), ","), P(v("fugiēmus", "fugiō", "we will flee"), ".")],
          translation: "If we see <b>anyone</b>, we will flee.",
          options: forms(["quem", "quis", "cui", "nēminem"]), answer: "quem",
          whyNot: {
            "quis": "<i>Quis</i> is the subject. Here “we” is the subject.",
            "cui": "<i>Cui</i> is “to anyone”.",
            "nēminem": "<i>Nēminem</i> is “no one”: then we would not flee."
          },
          clues: [
            { say: "The word is the object of “see”.", eliminates: "quis" },
            { say: "It is not “to anyone”.", eliminates: "cui" }
          ],
          why: "The object is an accusative: <i>quem</i>. The ending <b>-bimus</b> says “we”." },
        { id: "c33-quis-5", type: "choice", shuffle: true, gap: true,
          prompt: "“If I give a book <u>to anyone</u>, I am glad.”" + GAP_PROMPT,
          words: [SI(), T(ANYONE("cui", "dat")), n("librum", "acc", "liber"), P(v("dō", "dō", "I give"), ","), P(v("gaudeō", "gaudeō", "I am glad"), ".")],
          translation: "If I give a book <b>to anyone</b>, I am glad.",
          options: forms(["cui", "quem", "quis", "cuius"]), answer: "cui",
          whyNot: {
            "quem": "<i>Quem</i> is an object. The object is <i>librum</i>.",
            "quis": "<i>Quis</i> is the subject. Here “I” is the subject.",
            "cuius": "<i>Cuius</i> is “of anyone”."
          },
          clues: [
            { say: "Who gives? I do.", eliminates: "quis" },
            { say: "“To” is not “of”.", eliminates: "cuius" }
          ],
          why: "“To anyone” is the dative, <i>cui</i>, the same form as in “to whom?”." },
        { id: "c33-quis-6", type: "choice", shuffle: true,
          prompt: "<i>Tacēmus, nē quis audiat.</i> Why are we silent?",
          options: meanings([["none", "so that no one may hear"], ["some", "so that someone may hear"], ["asks", "because we ask who hears"], ["passive", "so that no one is heard"]]), answer: "none",
          whyNot: {
            "some": "“So that someone” is <i>ut aliquis</i>. Here <i>nē</i> stands.",
            "asks": "<i>Nē</i> gives a purpose. Nobody asks.",
            "passive": "<i>Audiat</i> is active. “Is heard” is <i>audiātur</i>."
          },
          clues: [
            { say: "The <i>nē</i> has a “not” in it.", eliminates: "some" },
            { say: "<i>Audiat</i> ends in <b>-t</b>, not in <b>-tur</b>.", eliminates: "passive" }
          ],
          why: "<i>Nē</i>, “so that … not”, and <i>quis</i>, “anyone”: together “so that no one”." },
        { id: "c33-quis-7", type: "choice", shuffle: true,
          prompt: "“… so that no one may see”: how does Latin say it?",
          options: forms(["nē quis videat", "nē quis videt", "nē quem videat", "nē quid videat"]), answer: "nē quis videat",
          whyNot: {
            "nē quis videt": "A purpose needs a subjunctive. <i>Videt</i> is none.",
            "nē quem videat": "That is “so that he / she may see no one”.",
            "nē quid videat": "That is “so that he / she may see nothing”."
          },
          clues: [
            { say: "“No one” is the subject of “may see”.", eliminates: "nē quem videat" },
            { say: "A purpose: look for the subjunctive.", eliminates: "nē quis videt" }
          ],
          why: "A purpose with “not” opens with <i>nē</i>. The “one” in “no one” is then <i>quis</i>." },
        { id: "c33-quis-8", type: "choice", shuffle: true, gap: true,
          prompt: "“Unless <u>anyone</u> helps, I will fall.”" + GAP_PROMPT,
          words: [NISI(), T(ANYONE()), P(v("iuvābit", "iuvō", "helps"), ","), P(v("cadam", "cadō", "I will fall"), ".")],
          translation: "Unless <b>anyone</b> helps, I will fall.",
          options: forms(["quis", "quem", "nēmō", "quisque"]), answer: "quis",
          whyNot: {
            "quem": "<i>Quem</i> is the object. The word is the subject of <i>iuvābit</i>.",
            "nēmō": "<i>Nēmō</i> is “no one”. The “not” is in <i>nisi</i>.",
            "quisque": "<i>Quisque</i> is “each one”."
          },
          clues: [
            { say: "One “not” is enough, and <i>nisi</i> has it.", eliminates: "nēmō" },
            { say: "Who helps? The nominative.", eliminates: "quem" }
          ],
          why: "After <i>nisi</i>, as after <i>sī</i>, <i>quis</i> is “anyone”. In English “someone” fits as well." },
        { id: "c33-quis-9", type: "choice", shuffle: true,
          prompt: "In which sentence does <i>quis</i> ask “who?”",
          options: forms(["Quis nōs vocat?", "Quid facis, sī quis vocat?", "Nisi quis nōs vocat, dormīmus", "Fugite, nē quis vōs videat!"]), answer: "Quis nōs vocat?",
          whyNot: {
            "Quid facis, sī quis vocat?": "The question there is <i>quid</i>. After <i>sī</i>, <i>quis</i> is “anyone”.",
            "Nisi quis nōs vocat, dormīmus": "After <i>nisi</i> it is “anyone”.",
            "Fugite, nē quis vōs videat!": "After <i>nē</i> it is “anyone”: “so that no one sees you (pl.)”."
          },
          clues: [
            { say: "What stands before <i>quis</i>? <i>Nē</i> takes the question away.", eliminates: "Fugite, nē quis vōs videat!" },
            { say: "So do <i>sī</i> and <i>nisi</i>.", eliminates: "Quid facis, sī quis vocat?" }
          ],
          why: "Alone at the head of the sentence, <i>quis</i> asks “who?”. After <i>sī</i>, <i>nisi</i> and <i>nē</i> it does not." },
        { id: "c33-quis-10", type: "choice", shuffle: true,
          prompt: "After <i>sī</i> the word <i>aliquis</i> loses its head. What is left?",
          options: forms(["quis", "aliquid", "quisque", "quīdam"]), answer: "quis",
          whyNot: {
            "aliquid": "<i>Aliquid</i>, “something”, still has its head.",
            "quisque": "<i>Quisque</i> is “each one”. It has grown a tail.",
            "quīdam": "<i>Quīdam</i> is “a certain one”."
          },
          clues: [
            { say: "The head is <i>ali-</i>. Cut it off.", eliminates: "aliquid" },
            { say: "Nothing is added at the end.", eliminates: "quisque" }
          ],
          why: "<i>Aliquis</i>, “someone”, without <i>ali-</i> is <i>quis</i>. It happens after <i>sī</i>, <i>nisi</i> and <i>nē</i>." },
        { id: "c33-quis-11", type: "choice", shuffle: true, gap: true,
          prompt: "“If <u>anything</u> is easy, I am glad.”" + GAP_PROMPT,
          words: [SI(), T(ANYTHING("quid", "nom")), pr("facile", "nom", "facilis", "easy"), P(v("est", "sum", "is"), ","), P(v("gaudeō", "gaudeō", "I am glad"), ".")],
          translation: "If <b>anything</b> is easy, I am glad.",
          options: forms(["quid", "quis", "quem", "nihil"]), answer: "quid",
          whyNot: {
            "quis": "<i>Quis</i> is “anyone”. Then “easy” would be <i>facilis</i>.",
            "quem": "<i>Quem</i> is an object. Here the word is the subject.",
            "nihil": "<i>Nihil</i> is “nothing”: “if nothing is easy”."
          },
          clues: [
            { say: "<i>Facile</i> is neuter.", eliminates: "quis" },
            { say: "Nothing in the English says “not”.", eliminates: "nihil" }
          ],
          why: "The neuter has one form for subject and object: <i>quid</i>. <i>Facile</i> agrees with it." },
        { id: "c33-quis-12", type: "choice", shuffle: true,
          prompt: SAYS("Sī quid sciō, dīcō."),
          options: meanings([["one", "If I know anything, I say it."], ["two", "If anyone knows, I say it."], ["three", "What do I know? I say it."], ["four", "If I know nothing, I say so."]]), answer: "one",
          whyNot: {
            "two": "“Anyone knows” is <i>quis scit</i>. <i>Sciō</i> is “I know”.",
            "three": "After <i>sī</i> the word <i>quid</i> does not ask.",
            "four": "“Nothing” is <i>nihil</i>."
          },
          clues: [
            { say: "Who knows? The ending is <b>-ō</b>.", eliminates: "two" },
            { say: "There is no “?” in the Latin.", eliminates: "three" }
          ],
          why: "<i>Sī quid</i> is “if anything”. A chatty person: whatever I know, I say." },
        { id: "c33-quis-13", type: "sentence", shuffle: true,
          prompt: IF_PROMPT,
          words: [T(SI()), ANYONE(), P(sv("rogāret", "rogō", "were asking"), ","), P(sv("dīcerem", "dīcō", "I would tell"), ".")],
          translation: "<b>If</b> anyone were asking, I would tell.",
          options: ifs(["cfn", "flv", "cft", "fmv"]), answer: "cfn",
          whyNot: {
            "flv": "That takes <i>roget</i> and <i>dīcam</i>.",
            "cft": "That takes <i>rogāvisset</i> and <i>dīxissem</i>.",
            "fmv": "That takes <i>rogābit</i> and <i>dīcam</i>."
          },
          clues: [
            { say: "<i>Rogāre</i> and <i>dīcere</i> hide inside.", eliminates: "flv" },
            { say: "No <b>-bi-</b> stands in the first verb.", eliminates: "fmv" }
          ],
          why: "<i>Quis</i> changes nothing in the verbs: two imperfect subjunctives. Nobody asks, so I say nothing." },
        { id: "c33-quis-14", type: "choice", shuffle: true,
          prompt: "“If anyone …”: how does Latin begin?",
          options: forms(["Sī quis", "Sī nēmō", "Nisi quis", "Sī quisque"]), answer: "Sī quis",
          whyNot: {
            "Sī nēmō": "That is “if no one”.",
            "Nisi quis": "That is “unless anyone”.",
            "Sī quisque": "That is “if each one”."
          },
          clues: [
            { say: "There is no “not” in the English.", eliminates: "Nisi quis" },
            { say: "“Anyone” is not “each one”.", eliminates: "Sī quisque" }
          ],
          why: "Two short words, <i>sī quis</i>. You will meet them again and again in Roman laws." }
      ]
    },
    /* ============================ FILE 12 ============================ */
    {
      id: "c33-words", n: 12, title: "Salt and a Mirror",
      blurb: "The new words of this chapter.",
      briefing: [
        { mood: "wave",
          say: "New words for the casebook, from the kitchen to the philosopher’s study! Two of them you can nearly read as English." },
        { mood: "point",
          say: "One word changes with its number: <b>ops</b> is “help, aid”, but the plural <b>opēs</b> is “power, resources, wealth”." },
        { mood: "think", show: "recap",
          say: "<b>Sāl</b> is the salt on the table, and also the “wit” in a clever remark. A dull talk has no salt." },
        { mood: "search",
          say: "And a very small one: <b>-ve</b>, “or”. It hangs on the end of its word, just as <b>-que</b>, “and”, does." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "ops, opis: help; opēs, opum: wealth, power" },
          { k: "verb", text: "initium: beginning; speculum: mirror" },
          { k: "verb", text: "plēbs, plēbis, f.: the common people" },
          { k: "verb", text: "candidus: white; merus: pure; suāvis: sweet" },
          { k: "verb", text: "recūsō: refuse; trādō: hand over, hand down" },
          { k: "verb", text: "subitō: suddenly; heu: alas!; -ve: or" }
        ]
      },
      questions: [
        { id: "c33-words-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>beginning</u> of the book is easy.”" + GAP_PROMPT,
          words: [T(n("Initium", "nom", "initium")), n("librī", "gen", "liber"), pr("facile", "nom", "facilis", "easy"), P(v("est", "sum", "is"), ".")],
          translation: "The <b>beginning</b> of the book is easy.",
          options: forms(["Initium", "Fīnis", "Auxilium", "Speculum"]), answer: "Initium",
          whyNot: {
            "Fīnis": "<i>Fīnis</i> is “end”: the other side of the book.",
            "Auxilium": "<i>Auxilium</i> is “help”.",
            "Speculum": "<i>Speculum</i> is “mirror”."
          },
          clues: [
            { say: "Think of the English word “initial”.", eliminates: "Fīnis" },
            { say: "It is not the word for “help”.", eliminates: "Auxilium" }
          ],
          why: "The initial letter is the first one. <i>Initium</i> is where a thing begins." },
        { id: "c33-words-2", type: "choice", shuffle: true,
          prompt: MEANS("ops"),
          options: meanings([["help", "help, aid"], ["work", "work, labor"], ["hour", "hour, time"], ["order", "command, order"]]), answer: "help",
          whyNot: {
            "work": "“Work, labor” is <i>labor</i>.",
            "hour": "“Hour, time” is <i>hōra</i>.",
            "order": "“Command, order” is <i>imperium</i>."
          },
          clues: [
            { say: "A friend brings it when you call.", eliminates: "hour" },
            { say: "He brings it gladly, and nobody commands him.", eliminates: "order" }
          ],
          why: "<i>Ops, opis</i>, f.: “help, aid”. In the plural it becomes “wealth” or “power”." },
        { id: "c33-words-3", type: "sentence", shuffle: true,
          prompt: "What does the highlighted word mean here?",
          words: [n("Rēx", "nom", "rēx"), A(n("magnās", "acc", "magnus", { g: "great" }), "opēs"), T(n("opēs", "acc", "opēs", { g: "power, resources, wealth" })), P(v("habet", "habeō", "has"), ".")],
          translation: "The king has great <b>wealth</b>.",
          options: meanings([["riches", "wealth"], ["help", "help"], ["fields", "fields"], ["fears", "fears"]]), answer: "riches",
          whyNot: {
            "help": "“Help” is the singular, <i>ops</i>. Here stands the plural.",
            "fields": "“Fields” is <i>agrī</i>, as an object <i>agrōs</i>.",
            "fears": "“Fears” is <i>timōrēs</i>."
          },
          clues: [
            { say: "The ending <b>-ēs</b> shows a plural.", eliminates: "help" },
            { say: "The king is glad to have them.", eliminates: "fears" }
          ],
          why: "The plural of <i>ops</i> has a meaning of its own: <i>opēs</i>, “power, resources, wealth”." },
        { id: "c33-words-4", type: "choice", shuffle: true,
          prompt: "Which man loves wisdom more than anything else?",
          options: forms(["philosophus", "agricola", "tyrannus", "nauta"]), answer: "philosophus",
          whyNot: {
            "agricola": "<i>Agricola</i> is a farmer. He loves his field.",
            "tyrannus": "<i>Tyrannus</i> is a tyrant. He loves his power.",
            "nauta": "<i>Nauta</i> is a sailor. He loves the sea."
          },
          clues: [
            { say: "You will not find him at sea.", eliminates: "nauta" },
            { say: "He wants no power over others.", eliminates: "tyrannus" }
          ],
          why: "The word is Greek and says it: a lover of wisdom. English made “philosopher” of it." },
        { id: "c33-words-5", type: "choice", shuffle: true,
          prompt: "She loves wisdom. What does a Roman call her?",
          options: forms(["philosopha", "philosophus", "rēgīna", "fēmina"]), answer: "philosopha",
          whyNot: {
            "philosophus": "The ending <b>-us</b> is for a man.",
            "rēgīna": "<i>Rēgīna</i> is a queen.",
            "fēmina": "<i>Fēmina</i> is any woman, wise or not."
          },
          clues: [
            { say: "She is no queen, but she may teach one.", eliminates: "rēgīna" },
            { say: "“She” takes the ending <b>-a</b>.", eliminates: "philosophus" }
          ],
          why: "<i>Philosophus</i> and <i>philosopha</i>, like <i>amīcus</i> and <i>amīca</i>: one word, two endings." },
        { id: "c33-words-6", type: "sentence", shuffle: true,
          prompt: "What does the highlighted word mean here?",
          words: [T(n("Plēbs", "nom", "plēbs", { g: "the common people, populace, plebeians" })), n("pācem", "acc", "pāx"), P(v("vult", "volō", "want"), ".")],
          translation: "<b>The common people</b> want peace.",
          options: meanings([["plain", "the common people"], ["chiefs", "the leaders"], ["soldiers", "the army"], ["thieves", "the thieves"]]), answer: "plain",
          whyNot: {
            "chiefs": "“The leaders” is <i>ducēs</i>.",
            "soldiers": "“The army” is <i>exercitus</i>.",
            "thieves": "“The thieves” is <i>fūrēs</i>."
          },
          clues: [
            { say: "Its verb is a singular: <i>vult</i>. One crowd, one word.", eliminates: "chiefs" },
            { say: "These people work in shops and fields. They bear no arms.", eliminates: "soldiers" }
          ],
          why: "<i>Plēbs, plēbis</i>, f.: all the citizens who were no nobles. English has “plebeian” from it." },
        { id: "c33-words-7", type: "choice", shuffle: true, gap: true,
          prompt: "“A dinner without <u>salt</u> is bad.”" + GAP_PROMPT,
          words: [n("Cēna", "nom", "cēna"), x("sine", "sine", "without"), T(AFTER(n("sale", "abl", "sāl"), "sine")), pr("mala", "nom", "malus", "bad"), P(v("est", "sum", "is"), ".")],
          translation: "A dinner without <b>salt</b> is bad.",
          options: forms(["sale", "aquā", "cūrā", "sōle"]), answer: "sale",
          whyNot: {
            "aquā": "<i>Aquā</i> is “water”.",
            "cūrā": "<i>Cūrā</i> is “care”.",
            "sōle": "<i>Sōle</i> is “sun”: close, but look at the vowel."
          },
          clues: [
            { say: "It is white, and it is no drink.", eliminates: "aquā" },
            { say: "You cannot see it in the sky.", eliminates: "sōle" }
          ],
          why: "<i>Sāl, salis</i>, m.: “salt”. The Romans named their pay after it, and so English has “salary”." },
        { id: "c33-words-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The queen sees herself in the <u>mirror</u>.”" + GAP_PROMPT,
          words: [n("Rēgīna", "nom", "rēgīna"), pr("sē", "acc", "suī", "herself"), IN("in", "in"), T(AFTER(n("speculō", "abl", "speculum"), "in")), P(v("videt", "videō", "sees"), ".")],
          translation: "The queen sees herself in the <b>mirror</b>.",
          options: forms(["speculō", "initiō", "librō", "oculō"]), answer: "speculō",
          whyNot: {
            "initiō": "<i>Initiō</i> is “beginning”.",
            "librō": "<i>Librō</i> is “book”.",
            "oculō": "<i>Oculō</i> is “eye”."
          },
          clues: [
            { say: "She does not read in it.", eliminates: "librō" },
            { say: "It shows the whole of her, and it hangs on a wall.", eliminates: "oculō" }
          ],
          why: "<i>Speculum, speculī</i>, n. The same root is in English “spectacles”: things for looking." },
        { id: "c33-words-9", type: "sentence", shuffle: true,
          prompt: "What does the highlighted word mean here?",
          words: [T(A(n("Candidus", "nom", "candidus", { g: "shining, bright, white; beautiful" }), "equus")), n("equus", "nom", "equus"), P(v("currit", "currō", "is running"), ".")],
          translation: "A <b>white</b> horse is running.",
          options: meanings([["light", "white"], ["quick", "swift"], ["little", "small"], ["old", "old"]]), answer: "light",
          whyNot: {
            "quick": "“Swift” is <i>celer</i>. That he is swift, his running shows.",
            "little": "“Small” is <i>parvus</i>. This word says nothing of size.",
            "old": "“Old” is <i>senex</i> or <i>antīquus</i>."
          },
          clues: [
            { say: "The word tells how he looks, not how he runs.", eliminates: "quick" },
            { say: "He shines in the sun. His years do not matter.", eliminates: "old" }
          ],
          why: "In Rome a man who wanted an office wore a shining white toga. So English calls him a “candidate”." },
        { id: "c33-words-10", type: "sentence", shuffle: true,
          prompt: "What does the highlighted word mean here?",
          words: [SI(), n("aqua", "nom", "aqua"), T(pr("mera", "nom", "merus", "pure, undiluted")), P(v("erit", "sum", "is"), ","), P(v("bibēmus", "bibō", "we will drink"), ".")],
          translation: "If the water is <b>pure</b>, we will drink.",
          options: meanings([["clean", "pure"], ["lowly", "deep"], ["sour", "bitter"], ["much", "enough"]]), answer: "clean",
          whyNot: {
            "lowly": "“Deep” is <i>altus</i>, <i>alta</i> for the water.",
            "sour": "“Bitter” is <i>acerbus</i>. Then nobody would drink.",
            "much": "“Enough” is <i>satis</i>."
          },
          clues: [
            { say: "It is a reason to drink.", eliminates: "sour" },
            { say: "It tells what is in the water, not how far down it goes.", eliminates: "lowly" }
          ],
          why: "<i>Merus</i>, “pure, undiluted”: nothing else is mixed in. English “mere” comes from it: nothing but." },
        { id: "c33-words-11", type: "choice", shuffle: true,
          prompt: "<i>Acerbus</i> is “bitter”. Which word says the opposite?",
          options: forms(["suāvis", "candidus", "merus", "gravis"]), answer: "suāvis",
          whyNot: {
            "candidus": "<i>Candidus</i> is “white, bright”. It tells how a thing looks.",
            "merus": "<i>Merus</i> is “pure”: nothing is mixed in.",
            "gravis": "<i>Gravis</i> is “heavy” or “serious”."
          },
          clues: [
            { say: "Sleep after work can be called this too.", eliminates: "gravis" },
            { say: "It goes like <i>fortis</i>: <b>-is</b>, <b>-e</b>.", eliminates: "candidus" }
          ],
          why: "<i>Suāvis, suāve</i> is “sweet”. It goes like <i>fortis, forte</i>: <b>-is</b> for masculine and feminine." },
        { id: "c33-words-12", type: "sentence", shuffle: true,
          prompt: "What does the tail <b>-ve</b> on the highlighted word say?",
          words: [n("Pater", "nom", "pater"), T(n("māterve", "nom", "māter", { g: "or mother" })), P(v("veniet", "veniō", "will come"), ".")],
          translation: "Father <b>or mother</b> will come.",
          options: meanings([["either", "or"], ["also", "and"], ["never", "not"], ["asks", "is it …?"]]), answer: "either",
          whyNot: {
            "also": "“And” is the tail <b>-que</b>: <i>māterque</i>.",
            "never": "“Not” is a word of its own: <i>nōn</i>.",
            "asks": "The tail of a question is <b>-ne</b>."
          },
          clues: [
            { say: "The verb is a singular: one of the two comes.", eliminates: "also" },
            { say: "The sentence ends with a period.", eliminates: "asks" }
          ],
          why: "<b>-ve</b> is “or”. It belongs before the word it hangs on: <i>māterve</i>, “or mother”." },
        { id: "c33-words-13", type: "sentence", shuffle: true,
          prompt: "What does the highlighted word say here?",
          words: [P(T(HEU()), ","), n("librum", "acc", "liber"), P(v("āmīsī", "āmittō", "I have lost"), "!")],
          translation: "<b>Alas</b>, I have lost the book!",
          options: meanings([["sad", "alas!"], ["glad", "hurrah!"], ["meet", "hello!"], ["quiet", "be silent!"]]), answer: "sad",
          whyNot: {
            "glad": "The book is gone. Nobody cheers at that.",
            "meet": "“Hello!” is <i>salvē!</i>",
            "quiet": "“Be silent!” is <i>tacē!</i>"
          },
          clues: [
            { say: "How does the speaker feel? Read on.", eliminates: "glad" },
            { say: "It gives no order.", eliminates: "quiet" }
          ],
          why: "<i>Heu!</i> is a sigh: “ah!”, “alas!”. You can hear it if you say it aloud." },
        { id: "c33-words-14", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Suddenly</u> the boy ran.”" + GAP_PROMPT,
          words: [T(SUBITO("Subitō")), n("puer", "nom", "puer"), P(v("cucurrit", "currō", "ran"), ".")],
          translation: "<b>Suddenly</b> the boy ran.",
          options: forms(["Subitō", "Saepe", "Semper", "Semel"]), answer: "Subitō",
          whyNot: {
            "Saepe": "<i>Saepe</i> is “often”.",
            "Semper": "<i>Semper</i> is “always”.",
            "Semel": "<i>Semel</i> is “once”."
          },
          clues: [
            { say: "Nobody expected it.", eliminates: "Semper" },
            { say: "It does not count how many times.", eliminates: "Saepe" }
          ],
          why: "<i>Subitō</i>, “suddenly”: English has kept it in “sudden”." }
      ]
    },
    /* ============================ FILE 13 ============================ */
    {
      id: "c33-final", n: 13, title: "Final Files: Chapter 33", notebook: "c33-if",
      blurb: "All of chapter 33 in one last look at the evidence.",
      briefing: [
        { mood: "wave",
          say: "The last file of the chapter! Every kind of “if” is in it, and the new words as well." },
        { mood: "point",
          say: "Verbs first, as always. Indicative: a fact. Subjunctive: a picture. Then the tense." },
        { mood: "think", show: "recap",
          say: "Do not let <i>nisi</i> or <i>quis</i> lead you astray. They change the words around them, never the kind." },
        { mood: "search",
          say: "If you pass this file, you will have mastered conditions. If you should fall, get up and try again!" }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "indicative twice: a fact, now, then or later" },
          { k: "verb", text: "present subjunctive twice: should … would" },
          { k: "verb", text: "imperfect subjunctive twice: were … would" },
          { k: "verb", text: "pluperfect subjunctive: had … would have" },
          { k: "verb", text: "sī quis: if anyone; nē quis: so that no one" }
        ]
      },
      questions: [
        { id: "c33-final-1", type: "sentence", shuffle: true,
          prompt: IF_PROMPT,
          words: [T(SI()), n("librum", "acc", "liber"), P(sv("lēgissem", "legō", "I had read"), ","), NUNC(), P(sv("scīrem", "sciō", "I would know"), ".")],
          translation: "<b>If</b> I had read the book, I would know now.",
          options: ifs(["mix", "cft", "cfn", "flv"]), answer: "mix",
          whyNot: {
            "cft": "Then the second verb would be <i>scīvissem</i>.",
            "cfn": "Then the first verb would be <i>legerem</i>.",
            "flv": "That takes <i>legam</i> and <i>sciam</i>."
          },
          clues: [
            { say: "Two verbs, two tenses.", eliminates: "cft" },
            { say: "The first verb has <b>-isse-</b>.", eliminates: "cfn" }
          ],
          why: "The reading was then, the knowing would be now: pluperfect and imperfect subjunctive, mixed." },
        { id: "c33-final-2", type: "choice", shuffle: true,
          prompt: "<i>Sī tacuissēs, philosophus mānsissēs.</i> Did this man keep silent?",
          options: meanings([["false", "No. He spoke, and it was foolish."], ["true", "Yes. He is wise and silent."], ["open", "We cannot know. He may still."], ["always", "Yes. He never says a word."]]), answer: "false",
          whyNot: {
            "true": "A fact would be <i>sī tacuistī, philosophus mānsistī</i>.",
            "open": "<b>-issē-</b> looks back. It is too late now.",
            "always": "A habit would be a present: <i>tacēs</i>."
          },
          clues: [
            { say: "Two pluperfect subjunctives. What do they say about the facts?", eliminates: "true" },
            { say: "And is there still time to change it?", eliminates: "open" }
          ],
          why: "“If you (sg.) had kept silent, you would have stayed a philosopher.” The old saying is still quoted today." },
        { id: "c33-final-3", type: "choice", shuffle: true, gap: true,
          prompt: "“We are running so that <u>no one</u> may catch us.”" + GAP_PROMPT,
          words: [P(v("Currimus", "currō", "we are running"), ","), NEP(), T(ANYONE()), pr("nōs", "acc", "ego", "us"), P(sv("capiat", "capiō", "may catch"), ".")],
          translation: "We are running so that <b>no one</b> may catch us.",
          options: forms(["quis", "nēmō", "quem", "quisque"]), answer: "quis",
          whyNot: {
            "nēmō": "The “not” is in <i>nē</i>. With <i>nēmō</i> there would be two.",
            "quem": "<i>Quem</i> is the object. The object is <i>nōs</i>.",
            "quisque": "<i>Quisque</i> is “each one”."
          },
          clues: [
            { say: "<i>Nē</i> says “not”. One “not” is enough.", eliminates: "nēmō" },
            { say: "Who might catch us? The nominative.", eliminates: "quem" }
          ],
          why: "<i>Nē</i>, “so that … not”, with <i>quis</i>, “anyone”: “so that no one”." },
        { id: "c33-final-4", type: "choice", shuffle: true,
          prompt: "Father says no to our plan. Which verb tells it?",
          options: forms(["recūsat", "prōmittit", "trādit", "rogat"]), answer: "recūsat",
          whyNot: {
            "prōmittit": "<i>Prōmittit</i> is “promises”. That would be a yes.",
            "trādit": "<i>Trādit</i> is “hands over”: we would get something.",
            "rogat": "<i>Rogat</i> is “asks”. Father does not ask, he answers."
          },
          clues: [
            { say: "He does not promise anything.", eliminates: "prōmittit" },
            { say: "He gives an answer, he wants none.", eliminates: "rogat" }
          ],
          why: "<i>Recūsō</i> is “refuse”: <i>pater cōnsilium recūsat</i>, “father refuses the plan”." },
        { id: "c33-final-5", type: "choice", shuffle: true, gap: true,
          prompt: "“If they <u>hand over</u> the thief, we will be glad.”" + GAP_PROMPT,
          words: [SI(), n("fūrem", "acc", "fūr"), T(P(v("trādent", "trādō", "they hand over"), ",")), P(v("gaudēbimus", "gaudeō", "we will be glad"), ".")],
          translation: "If they <b>hand over</b> the thief, we will be glad.",
          options: forms(["trādent", "trādunt", "trādant", "trāderent"]), answer: "trādent",
          whyNot: {
            "trādunt": "<i>Trādunt</i> is a present. Its partner is <i>gaudēmus</i>.",
            "trādant": "<i>Trādant</i> is a present subjunctive: “if they should hand over”.",
            "trāderent": "<i>Trāderent</i> is “if they were handing over”."
          },
          clues: [
            { say: "The partner has <b>-bi-</b>: a future, and no “would”.", eliminates: "trāderent" },
            { say: "The handing over is still to come.", eliminates: "trādunt" }
          ],
          why: "Future with future. In the third conjugation its sign is <b>-e-</b>: <i>trādent</i>." },
        { id: "c33-final-6", type: "choice", shuffle: true,
          prompt: MEANS("trādō"),
          options: meanings([["pass", "hand over; hand down"], ["no", "refuse"], ["fetch", "bring back"], ["break", "break open"]]), answer: "pass",
          whyNot: {
            "no": "“Refuse” is <i>recūsō</i>.",
            "fetch": "“Bring back” is <i>referō</i>.",
            "break": "Nothing is broken. <i>Dō</i>, “give”, is hiding in it."
          },
          clues: [
            { say: "The end of the word is <i>dō</i>, “give”.", eliminates: "no" },
            { say: "What you give this way does not come back.", eliminates: "fetch" }
          ],
          why: "<i>Trāns</i>, “across”, and <i>dō</i>, “give”. What parents hand down to their children is a “tradition”." },
        { id: "c33-final-7", type: "choice", shuffle: true,
          prompt: AGAIN("Sī plēbs rogat, audiō.", "with “should … would”"),
          options: forms(["Sī plēbs roget, audiam", "Sī plēbs rogābit, audiam", "Sī plēbs rogāret, audīrem", "Sī plēbs rogāvit, audīvī"]), answer: "Sī plēbs roget, audiam",
          whyNot: {
            "Sī plēbs rogābit, audiam": "<b>-bi-</b> is a future: “if the people ask, I will hear”.",
            "Sī plēbs rogāret, audīrem": "That is “were … would”.",
            "Sī plēbs rogāvit, audīvī": "Those are facts of the past."
          },
          clues: [
            { say: "No perfect stem is wanted.", eliminates: "Sī plēbs rogāvit, audīvī" },
            { say: "No infinitive may hide inside.", eliminates: "Sī plēbs rogāret, audīrem" }
          ],
          why: "<i>Audiam</i> can be a future or a subjunctive. Its partner decides: <i>roget</i> is a subjunctive." },
        { id: "c33-final-8", type: "choice", shuffle: true, gap: true,
          prompt: "“If they should hand over a book, I <u>would read</u>.”" + GAP_PROMPT,
          words: [SI(), n("librum", "acc", "liber"), P(sv("trādant", "trādō", "they should hand over"), ","), T(P(sv("legam", "legō", "I would read"), "."))],
          translation: "If they should hand over a book, I <b>would read</b>.",
          options: forms(["legam", "legō", "legerem", "lēgissem"]), answer: "legam",
          whyNot: {
            "legō": "<i>Legō</i> is a fact: “I read”.",
            "legerem": "<i>Legerem</i> pairs with <i>trāderent</i>.",
            "lēgissem": "<i>Lēgissem</i> pairs with <i>trādidissent</i>."
          },
          clues: [
            { say: "<i>Trādant</i> has an <b>-a-</b>: no indicative.", eliminates: "legō" },
            { say: "And its stem is the present one.", eliminates: "lēgissem" }
          ],
          why: "Present subjunctive on both sides: <i>trādant</i>, <i>legam</i>. The book may come, or it may not." },
        { id: "c33-final-9", type: "choice", shuffle: true, gap: true,
          prompt: "“If father <u>or mother</u> calls, I come.”" + GAP_PROMPT,
          words: [SI(), n("pater", "nom", "pater"), T(n("māterve", "nom", "māter", { g: "or mother" })), P(v("vocat", "vocō", "calls"), ","), P(v("veniō", "veniō", "I come"), ".")],
          translation: "If father <b>or mother</b> calls, I come.",
          options: forms(["māterve", "māterque", "mātremve", "māter"]), answer: "māterve",
          whyNot: {
            "māterque": "<i>Māterque</i> is “and mother”: then both call.",
            "mātremve": "<i>Mātrem</i> is an accusative. She is not called, she calls.",
            "māter": "<i>Māter</i> alone lacks the “or”."
          },
          clues: [
            { say: "The little word is a tail.", eliminates: "māter" },
            { say: "One of the two is enough.", eliminates: "māterque" }
          ],
          why: "The tail <b>-ve</b> is “or”, <b>-que</b> is “and”. The word before it keeps its case." },
        { id: "c33-final-10", type: "choice", shuffle: true,
          prompt: "<i>Sī plēbs opēs habēret, rīdēret.</i> Do the common people have wealth?",
          options: meanings([["false", "No, and they do not laugh."], ["true", "Yes, and so they laugh."], ["past", "They had it once."], ["soon", "They will have it soon."]]), answer: "false",
          whyNot: {
            "true": "A fact would be <i>habet</i> and <i>rīdet</i>.",
            "past": "“They had it once” is <i>habēbat</i> or <i>habuit</i>.",
            "soon": "“They will have” is <i>habēbit</i>."
          },
          clues: [
            { say: "<i>Habēre</i> hides in the verb: no future.", eliminates: "soon" },
            { say: "“If they had wealth, they would laugh.” Do they?", eliminates: "true" }
          ],
          why: "Two imperfect subjunctives: contrary to fact now. The picture is false in both halves." },
        { id: "c33-final-11", type: "choice", shuffle: true,
          prompt: IFEN("If the philosopher should speak, we would listen."),
          options: ifs(["flv", "cfn", "fmv", "mix"]), answer: "flv",
          whyNot: {
            "cfn": "That kind says “if the philosopher were speaking”.",
            "fmv": "That kind says “if … speaks, we will listen”.",
            "mix": "That kind says “if … had spoken, we would now …”."
          },
          clues: [
            { say: "“Would” is no “will”.", eliminates: "fmv" },
            { say: "There is no “had” in it.", eliminates: "mix" }
          ],
          why: "“Should … would”: future less vivid. In Latin <i>sī philosophus dīcat, audiāmus</i>." },
        { id: "c33-final-12", type: "choice", shuffle: true,
          prompt: LATIN("Unless anyone comes, we will sleep."),
          options: forms(["Nisi quis veniet, dormiēmus", "Nisi quis venit, dormīmus", "Sī quis veniet, dormiēmus", "Nisi quem veniet, dormiēmus"]), answer: "Nisi quis veniet, dormiēmus",
          whyNot: {
            "Nisi quis venit, dormīmus": "Two presents: “we sleep”, not “we will sleep”.",
            "Sī quis veniet, dormiēmus": "That is “if anyone comes”. The “not” is lost.",
            "Nisi quem veniet, dormiēmus": "<i>Quem</i> is an object. Who comes? The nominative."
          },
          clues: [
            { say: "“Unless” has a “not” in it.", eliminates: "Sī quis veniet, dormiēmus" },
            { say: "“Anyone” is the subject.", eliminates: "Nisi quem veniet, dormiēmus" }
          ],
          why: "<i>Nisi quis</i>, “unless anyone”, and two futures: <i>veniet</i>, <i>dormiēmus</i>." },
        { id: "c33-final-13", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>If</u> the salt is bad, I refuse the dinner.”" + GAP_PROMPT,
          words: [T(SI()), n("sāl", "nom", "sāl"), pr("malus", "nom", "malus", "bad"), P(v("est", "sum", "is"), ","), n("cēnam", "acc", "cēna"), P(v("recūsō", "recūsō", "I refuse"), ".")],
          translation: "<b>If</b> the salt is bad, I refuse the dinner.",
          options: forms(["Sī", "Nisi", "Nē", "Quam"]), answer: "Sī",
          whyNot: {
            "Nisi": "<i>Nisi</i> is “unless”. Then this guest would want bad salt!",
            "Nē": "<i>Nē</i> is “so that … not”, with a subjunctive.",
            "Quam": "<i>Quam</i> is “how” or “than”. It opens no condition."
          },
          clues: [
            { say: "There is no “not” in the English.", eliminates: "Nisi" },
            { say: "<i>Est</i> is an indicative.", eliminates: "Nē" }
          ],
          why: "<i>Sī</i> with two presents, <i>est</i> and <i>recūsō</i>: a simple fact about a guest who is hard to please." },
        { id: "c33-final-14", type: "choice", shuffle: true,
          prompt: "Which of these is contrary to fact?",
          options: forms(["Sī rogārem, dīceret", "Sī rogō, dīcit", "Sī rogābō, dīcet", "Sī rogem, dīcat"]), answer: "Sī rogārem, dīceret",
          whyNot: {
            "Sī rogō, dīcit": "Two present indicatives: a simple fact.",
            "Sī rogābō, dīcet": "Two futures: “if I ask, he / she will tell”.",
            "Sī rogem, dīcat": "Two present subjunctives: it may still happen."
          },
          clues: [
            { say: "It is no indicative.", eliminates: "Sī rogō, dīcit" },
            { say: "What may still happen is not contrary to fact.", eliminates: "Sī rogem, dīcat" }
          ],
          why: "Imperfect subjunctives, with the infinitives inside: “if I were asking”. But I am not asking. Case closed!" }
      ]
    },
  ];

  /* ------------------------------------------------------------------ export */
  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["33"] = {
    chapter: 33,
    grade: 9,
    title: "Conditions",
    bookTitle: "Conditions",
    jobs: {},
    method: [
      { title: "Two halves", text: "Find sī or nisi. Its clause is the condition, up to the comma. The rest is the conclusion." },
      { title: "Two verbs", text: "Look at both verbs: mood and tense. Two of the same name the kind of condition." },
      { title: "The English", text: "Should … would, were … would, had … would have: each kind has its sign." }
    ],
    wordList: {
      intro: "Every Latin word of chapter 33, and every older word that the sentences and questions of these case files use, with its full dictionary entry.",
      groups: [
        { title: "Chapter 33: nouns", items: [
          { la: "initium, initiī", note: "n.", en: "beginning, commencement" },
          { la: "ops, opis", note: "f.", en: "help, aid" },
          { la: "opēs, opum", note: "f. (pl.)", en: "power, resources, wealth" },
          { la: "philosophus, philosophī", note: "m.", en: "philosopher (m.)" },
          { la: "philosopha, philosophae", note: "f.", en: "philosopher (f.)" },
          { la: "plēbs, plēbis", note: "f.", en: "the common people, populace, plebeians" },
          { la: "sāl, salis", note: "m.", en: "salt, wit" },
          { la: "speculum, speculī", note: "n.", en: "mirror" }
        ] },
        { title: "Chapter 33: pronouns", items: [
          { la: "quis, quid", en: "(after sī, nisi, nē, num) anyone, anything; someone, something" }
        ] },
        { title: "Chapter 33: describing words (adjectives)", items: [
          { la: "candidus, candida, candidum", en: "shining, bright, white; beautiful" },
          { la: "merus, mera, merum", en: "pure, undiluted" },
          { la: "suāvis, suāve", en: "sweet" }
        ] },
        { title: "Chapter 33: other words", items: [
          { la: "-ve", en: "or" },
          { la: "aut", en: "or" },
          { la: "heu", en: "ah!, alas!" },
          { la: "subitō", en: "suddenly" }
        ] },
        { title: "Chapter 33: verbs (principal parts)", items: [
          { la: "recūsō, recūsāre, recūsāvī, recūsātum", en: "to refuse" },
          { la: "trādō, trādere, trādidī, trāditum", en: "to give over, to surrender; to hand down, to transmit, to teach" }
        ] },
        { title: "Older nouns (first declension)", items: [
          { la: "agricola, agricolae", note: "m.", en: "farmer" },
          { la: "aqua, aquae", note: "f.", en: "water" },
          { la: "cēna, cēnae", note: "f.", en: "dinner" },
          { la: "cūra, cūrae", note: "f.", en: "care, attention, caution, anxiety" },
          { la: "fēmina, fēminae", note: "f.", en: "woman" },
          { la: "hōra, hōrae", note: "f.", en: "hour, time" },
          { la: "īra, īrae", note: "f.", en: "anger" },
          { la: "nauta, nautae", note: "m.", en: "sailor" },
          { la: "pecūnia, pecūniae", note: "f.", en: "money" },
          { la: "poēta, poētae", note: "m.", en: "poet" },
          { la: "porta, portae", note: "f.", en: "gate, entrance, door" },
          { la: "puella, puellae", note: "f.", en: "girl" },
          { la: "rēgīna, rēgīnae", note: "f.", en: "queen" }
        ] },
        { title: "Older nouns (second declension)", items: [
          { la: "ager, agrī", note: "m.", en: "field, farm" },
          { la: "amīcus, amīcī (m.), and amīca, amīcae (f.)", en: "friend" },
          { la: "auxilium, auxiliī", note: "n.", en: "aid, help" },
          { la: "cōnsilium, cōnsiliī", note: "n.", en: "plan, purpose, counsel, advice, judgment, wisdom" },
          { la: "equus, equī", note: "m.", en: "horse" },
          { la: "fīlius, fīliī", note: "m.", en: "son" },
          { la: "imperium, imperiī", note: "n.", en: "power to command, supreme power, authority, command, control" },
          { la: "liber, librī", note: "m.", en: "book (not <i>līber</i>, “free”)" },
          { la: "magister, magistrī (m.); magistra, magistrae (f.)", en: "teacher" },
          { la: "oculus, oculī", note: "m.", en: "eye" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" },
          { la: "servus, servī", note: "m.", en: "slave (m.)" },
          { la: "tyrannus, tyrannī", note: "m.", en: "absolute ruler, tyrant" }
        ] },
        { title: "Older nouns (third declension)", items: [
          { la: "as, assis", note: "m.", en: "an as (a small copper coin)" },
          { la: "cīvis, cīvis", note: "m./f.", en: "citizen" },
          { la: "dux, ducis", note: "m.", en: "leader, guide; commander, general" },
          { la: "fīnis, fīnis", note: "m.", en: "end, boundary, limit; purpose" },
          { la: "fūr, fūris", note: "m./f.", en: "thief" },
          { la: "hostis, hostis", note: "m.", en: "an enemy" },
          { la: "labor, labōris", note: "m.", en: "labor, work, toil; a work, production" },
          { la: "māter, mātris", note: "f.", en: "mother" },
          { la: "mīles, mīlitis", note: "m.", en: "soldier" },
          { la: "nēmō, nūllīus, nēminī, nēminem, nūllō, (or) nūllā", note: "m./f.", en: "no one, nobody (“of no one” and “from no one” are borrowed from <i>nūllus</i>)" },
          { la: "pater, patris", note: "m.", en: "father" },
          { la: "pāx, pācis", note: "f.", en: "peace" },
          { la: "rēx, rēgis", note: "m.", en: "king" },
          { la: "sōl, sōlis", note: "m.", en: "sun" },
          { la: "timor, timōris", note: "m.", en: "fear" }
        ] },
        { title: "Older nouns (not declined)", items: [
          { la: "nihil", note: "n.", en: "nothing" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "acerbus, acerba, acerbum", en: "harsh, bitter, grievous" },
          { la: "antīquus, antīqua, antīquum", en: "ancient, old-time" },
          { la: "bonus, bona, bonum", en: "good, kind" },
          { la: "celer, celeris, celere", en: "swift, quick, rapid" },
          { la: "facilis, facile", en: "easy, agreeable" },
          { la: "fortis, forte", en: "strong, brave" },
          { la: "gravis, grave", en: "heavy, weighty; serious, important; severe, grievous" },
          { la: "līber, lībera, līberum", en: "free" },
          { la: "magnus, magna, magnum", en: "large, great; important" },
          { la: "malus, mala, malum", en: "bad, wicked, evil" },
          { la: "multus, multa, multum", en: "much, many (<i>multa</i>: many things, much)" },
          { la: "parvus, parva, parvum", en: "small, little" },
          { la: "sapiēns, (gen.) sapientis", en: "(as adj.) wise, judicious; (as noun) a wise man/woman, philosopher" },
          { la: "senex, senis", note: "m.", en: "old, aged; old man" },
          { la: "vērus, vēra, vērum", en: "true, real, proper" }
        ] },
        { title: "Older pronouns", items: [
          { la: "aliquis, aliquid", en: "someone, somebody, something" },
          { la: "ego, meī", en: "I (<i>mē</i>, me; more than one: <i>nōs</i>, we)" },
          { la: "hic, haec, hoc", en: "this; the latter; he, she, it, they" },
          { la: "is, ea, id", en: "this, that; he, she, it (“his, her, its”: <i>eius</i>; “their”: <i>eōrum</i>, <i>eārum</i>)" },
          { la: "quī, quae, quod", en: "who, which, what, that" },
          { la: "quīdam, quaedam, quiddam (pron.); or quoddam (adj.)", en: "a certain one or thing, someone, something (indef. pron. and adj.); a certain, some (adj.)" },
          { la: "quisque, quidque", en: "each one, each person, each thing (<i>cuiusque</i>, <i>cuique</i>)" },
          { la: "suī", en: "himself, herself, itself, themselves (<i>sibi</i>, to himself; <i>sē</i>; <i>sēcum</i>, with himself)" },
          { la: "tū, tuī", en: "you (more than one: <i>vōs</i>)" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "(re)maneō, (re)manēre, (re)mānsī, (re)mānsum", en: "to remain, to stay, to abide, to continue" },
          { la: "alō, alere, aluī, altum", en: "to nourish, to support, to sustain, to increase; to cherish (third conjugation)" },
          { la: "āmittō, āmittere, āmīsī, āmissum", en: "to send away; to lose, to let go" },
          { la: "amō, amāre, amāvī, amātum", en: "to love, to like" },
          { la: "audiō, audīre, audīvī, audītum", en: "to hear, to listen to" },
          { la: "bibō, bibere, bibī", en: "to drink" },
          { la: "cadō, cadere, cecidī, cāsūrum", en: "to fall" },
          { la: "capiō, capere, cēpī, captum", en: "to take, to capture, to seize, to get" },
          { la: "cēnō, cēnāre, cēnāvī, cēnātum", en: "to dine" },
          { la: "currō, currere, cucurrī, cursum", en: "to run, to rush, to move quickly" },
          { la: "dīcō, dīcere, dīxī, dictum", en: "to say, to tell, to speak; to name, to call" },
          { la: "discō, discere, didicī", en: "to learn (only three principal parts)" },
          { la: "dō, dare, dedī, datum", en: "to give, to offer" },
          { la: "dormiō, dormīre, dormīvī, dormītum", en: "to sleep" },
          { la: "errō, errāre, errāvī, errātum", en: "to wander; to err, to go astray, to make a mistake" },
          { la: "faciō, facere, fēcī, factum", en: "to make, to do, to accomplish" },
          { la: "ferō, ferre, tulī, lātum", en: "to bear, to carry, to bring; to suffer, to endure, to tolerate; to say, to report" },
          { la: "fugiō, fugere, fūgī, fugitūrum", en: "to flee, to hurry away; to escape, to go into exile; to avoid, to shun" },
          { la: "gaudeō, gaudēre, gāvīsus sum", en: "to be glad, to rejoice" },
          { la: "habeō, habēre, habuī, habitum", en: "to have, to hold, to possess; to consider, to regard" },
          { la: "iubeō, iubēre, iussī, iussum", en: "to bid, to order, to command" },
          { la: "iuvō, iuvāre, iūvī, iūtum", en: "to help, to aid; to please" },
          { la: "labōrō, labōrāre, labōrāvī, labōrātum", en: "to labor, to work; to be in distress" },
          { la: "legō, legere, lēgī, lēctum", en: "to pick out, to choose, to read" },
          { la: "moneō, monēre, monuī, monitum", en: "to remind, to advise, to warn" },
          { la: "nāvigō, nāvigāre, nāvigāvī, nāvigātum", en: "to sail, to navigate" },
          { la: "possum, posse, potuī", en: "to be able, can, could, to have power" },
          { la: "pugnō, pugnāre, pugnāvī, pugnātum", en: "to fight" },
          { la: "referō, referre, rettulī, relātum", en: "to carry back, to bring back; to repeat, to answer, to report" },
          { la: "rīdeō, rīdēre, rīsī, rīsum", en: "to laugh, to laugh at" },
          { la: "rogō, rogāre, rogāvī, rogātum", en: "to ask" },
          { la: "salveō, salvēre", en: "to be well, to be in good health" },
          { la: "sciō, scīre, scīvī, scītum", en: "to know" },
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist" },
          { la: "taceō, tacēre, tacuī, tacitum", en: "to be silent, to leave unmentioned" },
          { la: "timeō, timēre, timuī", en: "to fear, to be afraid (of)" },
          { la: "valeō, valēre, valuī, valitūrum", en: "to be strong, to have power; to be well" },
          { la: "veniō, venīre, vēnī, ventum", en: "to come, to arrive" },
          { la: "videō, vidēre, vīdī, vīsum", en: "to see; to observe, to understand" },
          { la: "vincō, vincere, vīcī, victum", en: "to conquer, to overcome" },
          { la: "vīvō, vīvere, vīxī, vīctum", en: "to live" },
          { la: "vocō, vocāre, vocāvī, vocātum", en: "to call, to summon" }
        ] },
        { title: "Older little words", items: [
          { la: "bene", en: "well, satisfactorily, quite" },
          { la: "cum", en: "(conj.+ subj.) when, since, although; (conj.+ indic.) when" },
          { la: "dīves, (gen.) dīvitis or dītis", en: "rich, wealthy" },
          { la: "et", en: "and; even" },
          { la: "exercitus, exercitūs", note: "m.", en: "army" },
          { la: "ibi", en: "there" },
          { la: "in", note: "preposition (+ abl.)", en: "in, on" },
          { la: "in", note: "preposition (+ acc.)", en: "into, toward; against" },
          { la: "mālō, mālle, māluī", en: "to want (something) more, instead; to prefer" },
          { la: "nē", en: "not, in order that... not, that... not, in order not to" },
          { la: "nisi", en: "if … not, unless; except" },
          { la: "nōn", en: "not" },
          { la: "numquam", en: "never" },
          { la: "nunc", en: "now, at present" },
          { la: "pateō, patēre, patuī", en: "to be open, to lie open; to be accessible, to be evident" },
          { la: "prōmittō, prōmittere, prōmīsī, prōmissum", en: "to send forth; to promise" },
          { la: "quam", en: "(conj. after comparatives) than; (adv. before superlatives) as… as possible" },
          { la: "quidem", en: "indeed, certainly, at least, even" },
          { la: "saepe", en: "often" },
          { la: "satis", note: "n.", en: "enough, sufficient, sufficiently" },
          { la: "sē cōnferre", en: "(idiom) go to; take/betake oneself" },
          { la: "sed", en: "but" },
          { la: "semel", en: "a single time, once, once and for all, simultaneously" },
          { la: "semper", en: "always" },
          { la: "sī", en: "if" },
          { la: "sīc", en: "so, thus" },
          { la: "sine", note: "preposition (takes the ablative)", en: "without" },
          { la: "tamen", en: "nevertheless, still" },
          { la: "trāns (+acc.)", en: "across" },
          { la: "ubi", en: "where, when" },
          { la: "ut (+ subj.)", en: "in order that, so that, that, in order to, so as to, to" },
          { la: "volō, velle, voluī", en: "to wish, to want, to be willing, to will" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
