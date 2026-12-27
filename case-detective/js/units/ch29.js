/*
 * Case Detective: chapter 29 of Wheelock's Latin (7th edition), the second chapter of 9th grade (Latin III).  (2.32)
 * Imperfect Subjunctive; Present and Imperfect Subjunctive of Sum and Possum; Result Clauses.
 *
 * Thirteen case files, fourteen questions each:
 *     c29-recipe     1  the imperfect subjunctive: the infinitive with an ending (laudārem, monērem)
 *     c29-third      2  the same recipe on agere, audīre and capere
 *     c29-passive    3  the passive endings on the same infinitive (laudārer, monērer)
 *     c29-driven     4  agerer, audīrer, caperer
 *     c29-tense      5  present or imperfect subjunctive, and the forms that look like them
 *     c29-sum        6  sim and essem
 *     c29-possum     7  possim and possem
 *     c29-might      8  a purpose after a past verb: the imperfect subjunctive, "might"
 *     c29-result     9  the result clause: tam, ita, sīc, tantus … ut, "so … that"
 *     c29-not       10  a result's "not": ut … nōn, nēmō, nihil, numquam; nē stays with the purpose
 *     c29-which     11  purpose or result?
 *     c29-words     12  the chapter's words
 *     c29-final     13  everything together
 *
 * The imperfect subjunctive, by the book's recipe: the present active infinitive with the personal endings
 * (laudāre + m: laudārem; agere + t: ageret), in the passive with the passive endings on the same infinitive
 * (laudārer, agerer). The e before the ending is long except before -m, -t, -nt, -r and -ntur. It is the Notebook's
 * charts of the chapter. Sum and possum: sim, sīs, sit, sīmus, sītis, sint and possim …; essem … and possem … by the
 * same recipe from esse and posse.
 *
 * The clause's tense follows the main verb: the present subjunctive after a present or a future, the imperfect
 * subjunctive after a past tense (the perfect, the imperfect, the pluperfect). The book names this in chapter 30;
 * here it is only shown. English: a purpose after a past verb is "to help" or "so that he might help"; a result is
 * a plain statement, "so … that he helped", "so … that he helps".
 *
 * A result clause: ut with a subjunctive after a sign word in the main clause (tam with an adjective or an adverb,
 * ita and sīc with a verb, ita with an adjective or an adverb too; tantus, -a, -um with its noun). Its "not" is nōn
 * (ut … nōn; also nēmō, nihil, numquam), never nē. In these files a sign word stands before every result clause and
 * before no purpose clause, and a purpose clause never has nōn.
 *
 * Never here: the perfect and the pluperfect subjunctive (chapter 30), an indirect question (30), a cum clause (31),
 * a deponent verb (34), ferō, volō, eō, fīō, the passive of faciō or of videō (videor, "seem").
 *
 * The cards: a form card (Latin); a card that names a form ps (present subjunctive), is (imperfect subjunctive), pi,
 * ii, fi, pf, im or in; a person card 1s to 3p; a use card purp, res, juss or fact; a card for what ut means (purp,
 * res, as, than); cards in plain words with keys of their own.
 * Tags: "subjunctive" and "passive subjunctive" (either tense), "imperative", "passive", "infinitive", "subject" (the
 * subject of a passive verb), "describes X", "after X". Words carry case keys only (nom … voc, verb): the unit has no
 * jobs.
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* lemma (the headword of the vocabulary file) -> a short meaning; it never gives the job away. The older words
     say what the units of chapters 9 to 27 say. */
  var LEX = {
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
    "in": { label: "Infinitive" }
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
    fact: { label: "A fact", sub: "no subjunctive" }
  };
  function uses() { return pick(USE, ["purp", "res", "juss", "fact"]); }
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

  /* ------------------------------------------------------------------ files */
  var FILES = [
    /* ============================ FILE 1 ============================ */
    {
      id: "c29-recipe", n: 1, title: "Infinitive Plus Ending", notebook: "c29-impf-active-1",
      blurb: "The imperfect subjunctive: an infinitive with an ending.",
      briefing: [
        { mood: "wave",
          say: "A new tense of the subjunctive, and the easiest: the <b>imperfect</b>. Take the infinitive and add an ending: <i>laudāre</i> + <b>-m</b> is <i>laudārem</i>." },
        { mood: "point", show: "recap",
          say: "The endings are the ones you know: <b>-m</b>, <b>-s</b>, <b>-t</b>, <b>-mus</b>, <b>-tis</b>, <b>-nt</b>. So <i>laudāret</i>, <i>laudārēmus</i>, <i>laudārent</i>." },
        { mood: "think",
          say: "The second conjugation does the same: <i>monēre</i> gives <i>monērem</i>, <i>monērēs</i>, <i>monēret</i>. The whole infinitive is always inside." },
        { mood: "search", point: "notebook",
          say: "<i>Laudābat</i> is a plain fact in the past, and <i>laudet</i> is the present subjunctive. Look for the infinitive. See the <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "laudāre + m: laudārem" },
          { k: "verb", text: "laudārem, laudārēs, laudāret" },
          { k: "verb", text: "laudārēmus, laudārētis, laudārent" },
          { k: "verb", text: "monērem, monērēs, monēret" },
          { k: "verb", text: "laudābat: a fact; laudāret: subjunctive" }
        ]
      },
      questions: [
        { id: "c29-recipe-1", type: "choice", shuffle: true,
          prompt: INSIDE("laudārem"),
          options: forms(["laudāre", "laudārī", "laudāvisse", "laudā"]), answer: "laudāre",
          whyNot: {
            "laudārī": "<i>Laudārī</i> is the passive infinitive, “to be praised”. The recipe takes the active one.",
            "laudāvisse": "<i>Laudāvisse</i> is the perfect infinitive, “to have praised”. It is not inside this form.",
            "laudā": "<i>Laudā</i> is the order “praise!”. The form holds more: the whole infinitive."
          },
          clues: [
            { say: "The passive infinitive ends in <b>-rī</b>.", eliminates: "laudārī" },
            { say: "No <b>-visse</b> stands in this word.", eliminates: "laudāvisse" }
          ],
          why: "<i>Laudāre</i> + <b>-m</b>: <i>laudārem</i>. The imperfect subjunctive is the present active infinitive with a personal ending." },
        { id: "c29-recipe-2", type: "choice", shuffle: true,
          prompt: BUILD("moneō, monēre", "he / she / it"),
          options: forms(["monēret", "moneat", "monēbat", "monet"]), answer: "monēret",
          whyNot: {
            "moneat": "<i>Moneat</i> is the present subjunctive, with <b>-ea-</b>. The imperfect holds the whole infinitive.",
            "monēbat": "<i>Monēbat</i> is the imperfect indicative, a fact: “he was warning”. Its sign is <b>-bā-</b>.",
            "monet": "<i>Monet</i> is the present indicative: “he warns”. No infinitive is inside."
          },
          clues: [
            { say: "<b>-bā-</b> marks the imperfect of a plain fact.", eliminates: "monēbat" },
            { say: "<b>-ea-</b> marks the present subjunctive.", eliminates: "moneat" }
          ],
          why: "<i>Monēre</i> + <b>-t</b>: <i>monēret</i>. The infinitive stays whole, and <b>-t</b> says “he / she / it”." },
        { id: "c29-recipe-3", type: "choice", shuffle: true,
          prompt: WHOIS("laudārēs"),
          options: persons(["2s", "3s", "2p", "1s"]), answer: "2s",
          whyNot: {
            "3s": "“He / she / it” ends in <b>-t</b>: <i>laudāret</i>.",
            "2p": "“You (pl.)” ends in <b>-tis</b>: <i>laudārētis</i>.",
            "1s": "“I” ends in <b>-m</b>: <i>laudārem</i>."
          },
          clues: [
            { say: "<b>-s</b> names one person, not several.", eliminates: "2p" },
            { say: "The word does not end in <b>-m</b>.", eliminates: "1s" }
          ],
          why: "<i>Laudāre</i> + <b>-s</b>: <i>laudārēs</i>, “you (sg.)”. The <b>e</b> of the infinitive grows long before <b>-s</b>." },
        { id: "c29-recipe-4", type: "choice", shuffle: true,
          prompt: WHATIS("monērem"),
          options: tms(["is", "ps", "ii", "in"]), answer: "is",
          whyNot: {
            ps: "The present subjunctive of <i>monēre</i> is <i>moneam</i>, with <b>-ea-</b>.",
            ii: "The imperfect indicative is <i>monēbam</i>, with <b>-bā-</b>.",
            "in": "The infinitive is <i>monēre</i> alone. Here an ending follows it: <b>-m</b>."
          },
          clues: [
            { say: "No <b>-bā-</b> stands in this word.", eliminates: "ii" },
            { say: "An infinitive has no personal ending.", eliminates: "in" }
          ],
          why: "<i>Monēre</i> + <b>-m</b>: the imperfect subjunctive, “I”. The whole infinitive is inside." },
        { id: "c29-recipe-5", type: "choice", shuffle: true,
          prompt: IMPFOF("laudēmus"),
          options: forms(["laudārēmus", "laudābāmus", "laudāmus", "laudāvimus"]), answer: "laudārēmus",
          whyNot: {
            "laudābāmus": "<i>Laudābāmus</i> is the imperfect indicative, a fact: “we were praising”.",
            "laudāmus": "<i>Laudāmus</i> is the present indicative: “we praise”.",
            "laudāvimus": "<i>Laudāvimus</i> is the perfect indicative: “we praised”."
          },
          clues: [
            { say: "<b>-bā-</b> marks a plain fact in the past.", eliminates: "laudābāmus" },
            { say: "<b>-v-</b> marks the perfect.", eliminates: "laudāvimus" }
          ],
          why: "Same person, new tense: <i>laudāre</i> + <b>-mus</b> is <i>laudārēmus</i>. The present was <i>laudēmus</i>, with <b>e</b> for <b>a</b>." },
        { id: "c29-recipe-6", type: "choice", shuffle: true,
          prompt: BUILD("habeō, habēre", "you (pl.)"),
          options: forms(["habērētis", "habeātis", "habēbātis", "habētis"]), answer: "habērētis",
          whyNot: {
            "habeātis": "<i>Habeātis</i> is the present subjunctive, with <b>-ea-</b>.",
            "habēbātis": "<i>Habēbātis</i> is the imperfect indicative: “you (pl.) used to have”.",
            "habētis": "<i>Habētis</i> is the present indicative: “you (pl.) have”."
          },
          clues: [
            { say: "<b>-ea-</b> marks the present subjunctive.", eliminates: "habeātis" },
            { say: "<b>-bā-</b> marks a plain fact in the past.", eliminates: "habēbātis" }
          ],
          why: "<i>Habēre</i> + <b>-tis</b>: <i>habērētis</i>. The <b>e</b> of the infinitive is long before <b>-tis</b>." },
        { id: "c29-recipe-7", type: "choice", shuffle: true,
          prompt: ISIMPF,
          options: forms(["vocārent", "vocant", "vocent", "vocābant"]), answer: "vocārent",
          whyNot: {
            "vocant": "<i>Vocant</i> is the present indicative: “they call”.",
            "vocent": "<i>Vocent</i> is the present subjunctive: <b>e</b> for <b>a</b>.",
            "vocābant": "<i>Vocābant</i> is the imperfect indicative: “they were calling”."
          },
          clues: [
            { say: "<b>-bā-</b> marks a plain fact in the past.", eliminates: "vocābant" },
            { say: "The present subjunctive of <i>vocāre</i> has <b>e</b> for <b>a</b>.", eliminates: "vocent" }
          ],
          why: "<i>Vocāre</i> + <b>-nt</b>: <i>vocārent</i>. Only this card holds the whole infinitive." },
        { id: "c29-recipe-8", type: "choice", shuffle: true,
          prompt: WHOIS("timērēmus"),
          options: persons(["1p", "3p", "2p", "1s"]), answer: "1p",
          whyNot: {
            "3p": "“They” ends in <b>-nt</b>: <i>timērent</i>.",
            "2p": "“You (pl.)” ends in <b>-tis</b>: <i>timērētis</i>.",
            "1s": "“I” ends in <b>-m</b>: <i>timērem</i>."
          },
          clues: [
            { say: "The word does not end in <b>-nt</b>.", eliminates: "3p" },
            { say: "<b>-mus</b> names more than one person.", eliminates: "1s" }
          ],
          why: "<i>Timēre</i> + <b>-mus</b>: <i>timērēmus</i>, “we”. The endings are those of every active tense." },
        { id: "c29-recipe-9", type: "choice", shuffle: true,
          prompt: INSIDE("docērēs"),
          options: forms(["docēre", "docērī", "docuisse", "docē"]), answer: "docēre",
          whyNot: {
            "docērī": "<i>Docērī</i> is the passive infinitive, “to be taught”. The recipe takes the active one.",
            "docuisse": "<i>Docuisse</i> is the perfect infinitive, “to have taught”.",
            "docē": "<i>Docē</i> is the order “teach!”. The form holds more: the whole infinitive."
          },
          clues: [
            { say: "The passive infinitive ends in <b>-rī</b>.", eliminates: "docērī" },
            { say: "A perfect infinitive ends in <b>-isse</b>.", eliminates: "docuisse" }
          ],
          why: "<i>Docēre</i> + <b>-s</b>: <i>docērēs</i>, “you (sg.)”. Take off the ending and the infinitive is left." },
        { id: "c29-recipe-10", type: "choice", shuffle: true,
          prompt: BUILD("dō, dare", "he / she / it"),
          options: forms(["daret", "det", "dabat", "dat"]), answer: "daret",
          whyNot: {
            "det": "<i>Det</i> is the present subjunctive: <b>e</b> for <b>a</b>.",
            "dabat": "<i>Dabat</i> is the imperfect indicative: “he was giving”.",
            "dat": "<i>Dat</i> is the present indicative: “he gives”."
          },
          clues: [
            { say: "<b>-bā-</b> marks a plain fact in the past.", eliminates: "dabat" },
            { say: "The present subjunctive of the first conjugation has <b>e</b>.", eliminates: "det" }
          ],
          why: "<i>Dare</i> + <b>-t</b>: <i>daret</i>. The <b>a</b> of <i>dare</i> is short, and it stays short." },
        { id: "c29-recipe-11", type: "choice", shuffle: true,
          prompt: WHATIS("servārētis"),
          options: tms(["is", "ps", "ii", "pi"]), answer: "is",
          whyNot: {
            ps: "The present subjunctive is <i>servētis</i>: <b>e</b> for <b>a</b>, and no <b>-r-</b>.",
            ii: "The imperfect indicative is <i>servābātis</i>, with <b>-bā-</b>.",
            pi: "The present indicative is <i>servātis</i>: “you (pl.) save”."
          },
          clues: [
            { say: "No <b>-bā-</b> stands in this word.", eliminates: "ii" },
            { say: "The present indicative would be shorter: <i>servātis</i>.", eliminates: "pi" }
          ],
          why: "<i>Servāre</i> + <b>-tis</b>: the imperfect subjunctive, “you (pl.)”." },
        { id: "c29-recipe-12", type: "choice", shuffle: true,
          prompt: IMPFOF("teneant"),
          options: forms(["tenērent", "tenēbant", "tenent", "tenuērunt"]), answer: "tenērent",
          whyNot: {
            "tenēbant": "<i>Tenēbant</i> is the imperfect indicative, a fact: “they were holding”.",
            "tenent": "<i>Tenent</i> is the present indicative: “they hold”.",
            "tenuērunt": "<i>Tenuērunt</i> is the perfect indicative: “they held”."
          },
          clues: [
            { say: "<b>-bā-</b> marks a plain fact in the past.", eliminates: "tenēbant" },
            { say: "<b>-ērunt</b> ends a perfect.", eliminates: "tenuērunt" }
          ],
          why: "<i>Tenēre</i> + <b>-nt</b>: <i>tenērent</i>. The present subjunctive was <i>teneant</i>, with <b>-ea-</b>." },
        { id: "c29-recipe-13", type: "choice", shuffle: true,
          prompt: WHATIS("laudābat"),
          options: tms(["ii", "is", "ps", "pf"]), answer: "ii",
          whyNot: {
            is: "The imperfect subjunctive holds the infinitive: <i>laudāret</i>.",
            ps: "The present subjunctive is <i>laudet</i>: <b>e</b> for <b>a</b>.",
            pf: "The perfect is <i>laudāvit</i>, with <b>-v-</b>."
          },
          clues: [
            { say: "No whole infinitive, <i>laudāre</i>, stands in this word.", eliminates: "is" },
            { say: "A perfect would end in <b>-āvit</b>.", eliminates: "pf" }
          ],
          why: "<b>-bā-</b> is the sign of the imperfect indicative: <i>laudābat</i>, “he was praising”, a plain fact." },
        { id: "c29-recipe-14", type: "choice", shuffle: true,
          prompt: ISIMPF,
          options: forms(["cōgitārem", "cōgitāre", "cōgitem", "cōgitābam"]), answer: "cōgitārem",
          whyNot: {
            "cōgitāre": "<i>Cōgitāre</i> is the infinitive alone, “to think”. It has no ending yet.",
            "cōgitem": "<i>Cōgitem</i> is the present subjunctive: <b>e</b> for <b>a</b>.",
            "cōgitābam": "<i>Cōgitābam</i> is the imperfect indicative: “I was thinking”."
          },
          clues: [
            { say: "An infinitive names no person.", eliminates: "cōgitāre" },
            { say: "<b>-bā-</b> marks a plain fact in the past.", eliminates: "cōgitābam" }
          ],
          why: "<i>Cōgitāre</i> + <b>-m</b>: <i>cōgitārem</i>, “I”. The infinitive needs its ending to be the subjunctive." }
      ]
    },
    /* ============================ FILE 2 ============================ */
    {
      id: "c29-third", n: 2, title: "Agerem, Audīrem, Caperem", notebook: "c29-impf-active-2",
      blurb: "The same recipe on agere, audīre and capere.",
      briefing: [
        { mood: "wave",
          say: "The recipe never changes. <i>Agere</i> + <b>-m</b>: <i>agerem</i>. <i>Audīre</i> + <b>-m</b>: <i>audīrem</i>. <i>Capere</i> + <b>-m</b>: <i>caperem</i>." },
        { mood: "point", show: "recap",
          say: "No vowel to choose this time, no “we fear a liar”. The infinitive brings its own: <i>ageret</i>, <i>audīret</i>, <i>caperet</i>." },
        { mood: "think",
          say: "Watch the future: <i>aget</i>, “he will drive”, is one <b>-er-</b> short of <i>ageret</i>. And <i>capiet</i> has an <b>i</b> that <i>caperet</i> does not." },
        { mood: "search", point: "notebook",
          say: "The present subjunctive has its vowel: <i>agat</i>, <i>audiat</i>, <i>capiat</i>. The imperfect has the infinitive. See the <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "agerem, agerēs, ageret" },
          { k: "verb", text: "audīrem, audīrēs, audīret" },
          { k: "verb", text: "caperem, caperēs, caperet" },
          { k: "verb", text: "aget: the future; ageret: subjunctive" },
          { k: "verb", text: "capiat: present; caperet: imperfect" }
        ]
      },
      questions: [
        { id: "c29-third-1", type: "choice", shuffle: true,
          prompt: INSIDE("agerem"),
          options: forms(["agere", "agī", "ēgisse", "age"]), answer: "agere",
          whyNot: {
            "agī": "<i>Agī</i> is the passive infinitive, “to be driven”. The recipe takes the active one.",
            "ēgisse": "<i>Ēgisse</i> is the perfect infinitive, “to have driven”. It is not inside this form.",
            "age": "<i>Age</i> is the order “drive!”. The form holds more: the whole infinitive."
          },
          clues: [
            { say: "The passive infinitive of the third conjugation ends in <b>-ī</b>.", eliminates: "agī" },
            { say: "A perfect infinitive ends in <b>-isse</b>.", eliminates: "ēgisse" }
          ],
          why: "<i>Agere</i> + <b>-m</b>: <i>agerem</i>. The third conjugation follows the same recipe: its infinitive with an ending." },
        { id: "c29-third-2", type: "choice", shuffle: true,
          prompt: BUILD("audiō, audīre", "I"),
          options: forms(["audīrem", "audiam", "audiēbam", "audiō"]), answer: "audīrem",
          whyNot: {
            "audiam": "<i>Audiam</i> has <b>-ia-</b>: it is the present subjunctive, and the future too.",
            "audiēbam": "<i>Audiēbam</i> is the imperfect indicative, with <b>-iēbā-</b>: “I was hearing”.",
            "audiō": "<i>Audiō</i> is the present indicative: “I hear”."
          },
          clues: [
            { say: "<b>-ia-</b> does not stand in the imperfect.", eliminates: "audiam" },
            { say: "<b>-iēbā-</b> marks a plain fact in the past.", eliminates: "audiēbam" }
          ],
          why: "<i>Audīre</i> + <b>-m</b>: <i>audīrem</i>. The whole infinitive is inside, with its long <b>ī</b>." },
        { id: "c29-third-3", type: "choice", shuffle: true,
          prompt: BUILD("capiō, capere", "we"),
          options: forms(["caperēmus", "capiāmus", "capiēmus", "capiēbāmus"]), answer: "caperēmus",
          whyNot: {
            "capiāmus": "<i>Capiāmus</i> is the present subjunctive, with <b>-ia-</b>.",
            "capiēmus": "<i>Capiēmus</i> is the future: “we will take”.",
            "capiēbāmus": "<i>Capiēbāmus</i> is the imperfect indicative: “we were taking”."
          },
          clues: [
            { say: "<b>-ia-</b> marks the present subjunctive.", eliminates: "capiāmus" },
            { say: "<b>-iēbā-</b> marks a plain fact in the past.", eliminates: "capiēbāmus" }
          ],
          why: "<i>Capere</i> + <b>-mus</b>: <i>caperēmus</i>. The infinitive has no <b>i</b>, so the form has none." },
        { id: "c29-third-4", type: "choice", shuffle: true,
          prompt: WHATIS("mitteret"),
          options: tms(["is", "fi", "ps", "pi"]), answer: "is",
          whyNot: {
            fi: "The future is <i>mittet</i>, with no <b>-er-</b> before the ending.",
            ps: "The present subjunctive is <i>mittat</i>, with <b>-a-</b>.",
            pi: "The present indicative is <i>mittit</i>: “he sends”."
          },
          clues: [
            { say: "A future of this verb would be shorter: <i>mittet</i>.", eliminates: "fi" },
            { say: "The present subjunctive of the third conjugation has <b>-a-</b>.", eliminates: "ps" }
          ],
          why: "<i>Mittere</i> + <b>-t</b>: the imperfect subjunctive. <i>Mittet</i>, without the <b>-er-</b>, is the future." },
        { id: "c29-third-5", type: "choice", shuffle: true,
          prompt: WHOIS("venīrētis"),
          options: persons(["2p", "2s", "3p", "1p"]), answer: "2p",
          whyNot: {
            "2s": "“You (sg.)” ends in <b>-s</b>: <i>venīrēs</i>.",
            "3p": "“They” ends in <b>-nt</b>: <i>venīrent</i>.",
            "1p": "“We” ends in <b>-mus</b>: <i>venīrēmus</i>."
          },
          clues: [
            { say: "<b>-tis</b> speaks to more than one person.", eliminates: "2s" },
            { say: "The word does not end in <b>-nt</b>.", eliminates: "3p" }
          ],
          why: "<i>Venīre</i> + <b>-tis</b>: <i>venīrētis</i>, “you (pl.)”." },
        { id: "c29-third-6", type: "choice", shuffle: true,
          prompt: IMPFOF("faciant"),
          options: forms(["facerent", "faciēbant", "facient", "faciunt"]), answer: "facerent",
          whyNot: {
            "faciēbant": "<i>Faciēbant</i> is the imperfect indicative, a fact: “they were making”.",
            "facient": "<i>Facient</i> is the future: “they will make”.",
            "faciunt": "<i>Faciunt</i> is the present indicative: “they make”."
          },
          clues: [
            { say: "<b>-iēbā-</b> marks a plain fact in the past.", eliminates: "faciēbant" },
            { say: "<b>-ie-</b> before the ending marks this verb’s future.", eliminates: "facient" }
          ],
          why: "<i>Facere</i> + <b>-nt</b>: <i>facerent</i>. The <b>i</b> of <i>faciant</i> is gone, since the infinitive has none." },
        { id: "c29-third-7", type: "choice", shuffle: true,
          prompt: ISIMPF,
          options: forms(["dūcerēs", "dūcēs", "dūcās", "dūcēbās"]), answer: "dūcerēs",
          whyNot: {
            "dūcēs": "<i>Dūcēs</i> is the future: “you (sg.) will lead”. It has no <b>-er-</b>.",
            "dūcās": "<i>Dūcās</i> is the present subjunctive, with <b>-ā-</b>.",
            "dūcēbās": "<i>Dūcēbās</i> is the imperfect indicative, a fact: “you (sg.) were leading”."
          },
          clues: [
            { say: "The present subjunctive of the third conjugation has <b>-a-</b>.", eliminates: "dūcās" },
            { say: "The future <i>dūcēs</i> has no whole infinitive inside.", eliminates: "dūcēs" }
          ],
          why: "<i>Dūcere</i> + <b>-s</b>: <i>dūcerēs</i>. It is one <b>-er-</b> apart from the future <i>dūcēs</i>." },
        { id: "c29-third-8", type: "choice", shuffle: true,
          prompt: WHATIS("sentiat"),
          options: tms(["ps", "is", "fi", "pi"]), answer: "ps",
          whyNot: {
            is: "The imperfect subjunctive holds the infinitive: <i>sentīret</i>.",
            fi: "The future is <i>sentiet</i>, with <b>-ie-</b>: “he will feel”.",
            pi: "The present indicative is <i>sentit</i>: “he feels”."
          },
          clues: [
            { say: "No whole infinitive, <i>sentīre</i>, stands in this word.", eliminates: "is" },
            { say: "The future of this verb has <b>-ie-</b>, not <b>-ia-</b>.", eliminates: "fi" }
          ],
          why: "<i>Sentiat</i> has the <b>-ia-</b> of “we fear a liar”: the present subjunctive. With the infinitive inside it is <i>sentīret</i>." },
        { id: "c29-third-9", type: "choice", shuffle: true,
          prompt: INSIDE("acciperētis"),
          options: forms(["accipere", "accipī", "accēpisse", "accipe"]), answer: "accipere",
          whyNot: {
            "accipī": "<i>Accipī</i> is the passive infinitive, “to be received”. The recipe takes the active one.",
            "accēpisse": "<i>Accēpisse</i> is the perfect infinitive, “to have received”.",
            "accipe": "<i>Accipe</i> is the order “receive!”. The form holds more: the whole infinitive."
          },
          clues: [
            { say: "A perfect infinitive ends in <b>-isse</b>.", eliminates: "accēpisse" },
            { say: "The passive infinitive of this conjugation ends in <b>-ī</b>.", eliminates: "accipī" }
          ],
          why: "<i>Accipere</i> + <b>-tis</b>: <i>acciperētis</i>, “you (pl.)”." },
        { id: "c29-third-10", type: "choice", shuffle: true,
          prompt: BUILD("scrībō, scrībere", "they"),
          options: forms(["scrīberent", "scrībant", "scrībent", "scrībēbant"]), answer: "scrīberent",
          whyNot: {
            "scrībant": "<i>Scrībant</i> is the present subjunctive, with <b>-a-</b>.",
            "scrībent": "<i>Scrībent</i> is the future: “they will write”.",
            "scrībēbant": "<i>Scrībēbant</i> is the imperfect indicative: “they were writing”."
          },
          clues: [
            { say: "<b>-bā-</b> marks a plain fact in the past.", eliminates: "scrībēbant" },
            { say: "The future <i>scrībent</i> has no <b>-er-</b>.", eliminates: "scrībent" }
          ],
          why: "<i>Scrībere</i> + <b>-nt</b>: <i>scrīberent</i>, “they”." },
        { id: "c29-third-11", type: "choice", shuffle: true,
          prompt: WHOIS("scīrēs"),
          options: persons(["2s", "3s", "1s", "2p"]), answer: "2s",
          whyNot: {
            "3s": "“He / she / it” ends in <b>-t</b>: <i>scīret</i>.",
            "1s": "“I” ends in <b>-m</b>: <i>scīrem</i>.",
            "2p": "“You (pl.)” ends in <b>-tis</b>: <i>scīrētis</i>."
          },
          clues: [
            { say: "<b>-s</b> names one person, not several.", eliminates: "2p" },
            { say: "The word does not end in <b>-t</b>.", eliminates: "3s" }
          ],
          why: "<i>Scīre</i> + <b>-s</b>: <i>scīrēs</i>, “you (sg.)”." },
        { id: "c29-third-12", type: "choice", shuffle: true,
          prompt: IMPFOF("capiās"),
          options: forms(["caperēs", "capiēbās", "capiēs", "capis"]), answer: "caperēs",
          whyNot: {
            "capiēbās": "<i>Capiēbās</i> is the imperfect indicative: “you (sg.) were taking”.",
            "capiēs": "<i>Capiēs</i> is the future: “you (sg.) will take”.",
            "capis": "<i>Capis</i> is the present indicative: “you (sg.) take”."
          },
          clues: [
            { say: "<b>-iēbā-</b> marks a plain fact in the past.", eliminates: "capiēbās" },
            { say: "<b>-iē-</b> before the ending marks this verb’s future.", eliminates: "capiēs" }
          ],
          why: "<i>Capere</i> + <b>-s</b>: <i>caperēs</i>. The present <i>capiās</i> has <b>-ia-</b>; the imperfect has the infinitive." },
        { id: "c29-third-13", type: "choice", shuffle: true,
          prompt: WHATIS("aget"),
          options: tms(["fi", "is", "ps", "pi"]), answer: "fi",
          whyNot: {
            is: "The imperfect subjunctive holds the infinitive: <i>ageret</i>.",
            ps: "The present subjunctive is <i>agat</i>, with <b>-a-</b>.",
            pi: "The present indicative is <i>agit</i>, with <b>-i-</b>."
          },
          clues: [
            { say: "No whole infinitive, <i>agere</i>, stands in this word.", eliminates: "is" },
            { say: "The present subjunctive of the third conjugation has <b>-a-</b>.", eliminates: "ps" }
          ],
          why: "<i>Aget</i>, “he will drive”: the future of the third conjugation has <b>-e-</b>. With <b>-er-</b> it is <i>ageret</i>." },
        { id: "c29-third-14", type: "choice", shuffle: true,
          prompt: ISIMPF,
          options: forms(["invenīrēmus", "inveniēmus", "inveniāmus", "inveniēbāmus"]), answer: "invenīrēmus",
          whyNot: {
            "inveniēmus": "<i>Inveniēmus</i> is the future: “we will find”.",
            "inveniāmus": "<i>Inveniāmus</i> is the present subjunctive, with <b>-ia-</b>.",
            "inveniēbāmus": "<i>Inveniēbāmus</i> is the imperfect indicative, a fact: “we were finding”."
          },
          clues: [
            { say: "<b>-ia-</b> marks the present subjunctive.", eliminates: "inveniāmus" },
            { say: "<b>-iē-</b> before the ending marks this verb’s future.", eliminates: "inveniēmus" }
          ],
          why: "<i>Invenīre</i> + <b>-mus</b>: <i>invenīrēmus</i>. Only this card holds the whole infinitive." }
      ]
    },
    /* ============================ FILE 3 ============================ */
    {
      id: "c29-passive", n: 3, title: "Laudārer and Monērer", notebook: "c29-impf-passive-1",
      blurb: "The passive endings go on the same infinitive.",
      briefing: [
        { mood: "wave",
          say: "For the passive, keep the infinitive and trade the endings: <b>-r</b>, <b>-ris</b>, <b>-tur</b>, <b>-mur</b>, <b>-minī</b>, <b>-ntur</b>. <i>Laudāre</i> + <b>-r</b>: <i>laudārer</i>." },
        { mood: "point", show: "recap",
          say: "<i>Laudārer, laudārēris, laudārētur, laudārēmur, laudārēminī, laudārentur</i>. And from <i>monēre</i>: <i>monērer, monērēris, monērētur</i>." },
        { mood: "think",
          say: "It is the <b>active</b> infinitive every time. <i>Laudārī</i>, “to be praised”, is not used: it names no person and takes no ending." },
        { mood: "search", point: "notebook",
          say: "Look at what comes before the ending. <i>Laudātur</i> is a fact, <i>laudētur</i> the present subjunctive, <i>laudārētur</i> the imperfect. See the <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "laudāre + r: laudārer" },
          { k: "verb", text: "laudārer, laudārēris, laudārētur" },
          { k: "verb", text: "laudārēmur, laudārēminī, laudārentur" },
          { k: "verb", text: "monērer, monērēris, monērētur" },
          { k: "verb", text: "laudārī: the infinitive, no person" }
        ]
      },
      questions: [
        { id: "c29-passive-1", type: "choice", shuffle: true,
          prompt: INSIDE("laudārer"),
          options: forms(["laudāre", "laudārī", "laudāvisse", "laudā"]), answer: "laudāre",
          whyNot: {
            "laudārī": "<i>Laudārī</i> is the passive infinitive, “to be praised”. Even here the recipe takes the active one.",
            "laudāvisse": "<i>Laudāvisse</i> is the perfect infinitive, “to have praised”. It is not inside this form.",
            "laudā": "<i>Laudā</i> is the order “praise!”. The form holds more: the whole infinitive."
          },
          clues: [
            { say: "The form does not end in <b>-ī</b>: look before the <b>-r</b>.", eliminates: "laudārī" },
            { say: "No <b>-visse</b> stands in this word.", eliminates: "laudāvisse" }
          ],
          why: "<i>Laudāre</i> + <b>-r</b>: <i>laudārer</i>, “I”. The passive puts its endings on the same active infinitive." },
        { id: "c29-passive-2", type: "choice", shuffle: true,
          prompt: BUILDP("moneō, monēre", "he / she / it"),
          options: forms(["monērētur", "moneātur", "monēbātur", "monētur"]), answer: "monērētur",
          whyNot: {
            "moneātur": "<i>Moneātur</i> is the present subjunctive passive, with <b>-ea-</b>.",
            "monēbātur": "<i>Monēbātur</i> is the imperfect indicative: “he was being warned”.",
            "monētur": "<i>Monētur</i> is the present indicative: “he is warned”."
          },
          clues: [
            { say: "<b>-ea-</b> marks the present subjunctive.", eliminates: "moneātur" },
            { say: "<b>-bā-</b> marks a plain fact in the past.", eliminates: "monēbātur" }
          ],
          why: "<i>Monēre</i> + <b>-tur</b>: <i>monērētur</i>. The <b>e</b> of the infinitive is long before <b>-tur</b>." },
        { id: "c29-passive-3", type: "choice", shuffle: true,
          prompt: WHOIS("vocārēris"),
          options: persons(["2s", "3s", "2p", "1s"]), answer: "2s",
          whyNot: {
            "3s": "“He / she / it” ends in <b>-tur</b>: <i>vocārētur</i>.",
            "2p": "“You (pl.)” ends in <b>-minī</b>: <i>vocārēminī</i>.",
            "1s": "“I” ends in <b>-r</b>: <i>vocārer</i>."
          },
          clues: [
            { say: "<b>-ris</b> speaks to one person.", eliminates: "2p" },
            { say: "The word does not end in <b>-tur</b>.", eliminates: "3s" }
          ],
          why: "<i>Vocāre</i> + <b>-ris</b>: <i>vocārēris</i>, “you (sg.)”, in the passive." },
        { id: "c29-passive-4", type: "choice", shuffle: true,
          prompt: WHATIS("docērēmur"),
          options: tms(["is", "ps", "ii", "pi"]), answer: "is",
          whyNot: {
            ps: "The present subjunctive is <i>doceāmur</i>, with <b>-ea-</b>.",
            ii: "The imperfect indicative is <i>docēbāmur</i>, with <b>-bā-</b>.",
            pi: "The present indicative is <i>docēmur</i>: “we are taught”."
          },
          clues: [
            { say: "No <b>-bā-</b> stands in this word.", eliminates: "ii" },
            { say: "The present indicative would be shorter: <i>docēmur</i>.", eliminates: "pi" }
          ],
          why: "<i>Docēre</i> + <b>-mur</b>: the imperfect subjunctive, “we”, in the passive." },
        { id: "c29-passive-5", type: "choice", shuffle: true,
          prompt: IMPFOF("amentur"),
          options: forms(["amārentur", "amābantur", "amantur", "amābuntur"]), answer: "amārentur",
          whyNot: {
            "amābantur": "<i>Amābantur</i> is the imperfect indicative, a fact: “they were loved”.",
            "amantur": "<i>Amantur</i> is the present indicative: “they are loved”.",
            "amābuntur": "<i>Amābuntur</i> is the future: “they will be loved”."
          },
          clues: [
            { say: "<b>-bā-</b> marks a plain fact in the past.", eliminates: "amābantur" },
            { say: "<b>-bu-</b> marks a future here.", eliminates: "amābuntur" }
          ],
          why: "<i>Amāre</i> + <b>-ntur</b>: <i>amārentur</i>. The present was <i>amentur</i>, with <b>e</b> for <b>a</b>." },
        { id: "c29-passive-6", type: "choice", shuffle: true,
          prompt: BUILDP("teneō, tenēre", "you (pl.)"),
          options: forms(["tenērēminī", "teneāminī", "tenēbāminī", "tenēminī"]), answer: "tenērēminī",
          whyNot: {
            "teneāminī": "<i>Teneāminī</i> is the present subjunctive passive, with <b>-ea-</b>.",
            "tenēbāminī": "<i>Tenēbāminī</i> is the imperfect indicative: “you (pl.) were held”.",
            "tenēminī": "<i>Tenēminī</i> is the present indicative: “you (pl.) are held”."
          },
          clues: [
            { say: "<b>-ea-</b> marks the present subjunctive.", eliminates: "teneāminī" },
            { say: "<b>-bā-</b> marks a plain fact in the past.", eliminates: "tenēbāminī" }
          ],
          why: "<i>Tenēre</i> + <b>-minī</b>: <i>tenērēminī</i>, “you (pl.)”, in the passive." },
        { id: "c29-passive-7", type: "choice", shuffle: true,
          prompt: ISIMPF,
          options: forms(["iuvārētur", "iuvātur", "iuvētur", "iuvābitur"]), answer: "iuvārētur",
          whyNot: {
            "iuvātur": "<i>Iuvātur</i> is the present indicative: “he is helped”.",
            "iuvētur": "<i>Iuvētur</i> is the present subjunctive: <b>e</b> for <b>a</b>.",
            "iuvābitur": "<i>Iuvābitur</i> is the future: “he will be helped”."
          },
          clues: [
            { say: "<b>-bi-</b> marks a future.", eliminates: "iuvābitur" },
            { say: "The present subjunctive of <i>iuvāre</i> has <b>e</b> for <b>a</b>.", eliminates: "iuvētur" }
          ],
          why: "<i>Iuvāre</i> + <b>-tur</b>: <i>iuvārētur</i>. Only this card holds the whole infinitive." },
        { id: "c29-passive-8", type: "choice", shuffle: true,
          prompt: WHOIS("monērer"),
          options: persons(["1s", "3s", "2s", "1p"]), answer: "1s",
          whyNot: {
            "3s": "“He / she / it” ends in <b>-tur</b>: <i>monērētur</i>.",
            "2s": "“You (sg.)” ends in <b>-ris</b>: <i>monērēris</i>.",
            "1p": "“We” ends in <b>-mur</b>: <i>monērēmur</i>."
          },
          clues: [
            { say: "The word does not end in <b>-ris</b>.", eliminates: "2s" },
            { say: "<b>-r</b> alone names one person.", eliminates: "1p" }
          ],
          why: "<i>Monēre</i> + <b>-r</b>: <i>monērer</i>, “I”, in the passive. The active is <i>monērem</i>." },
        { id: "c29-passive-9", type: "choice", shuffle: true,
          prompt: PASSOF("laudārēmus"),
          options: forms(["laudārēmur", "laudāmur", "laudēmur", "laudābāmur"]), answer: "laudārēmur",
          whyNot: {
            "laudāmur": "<i>Laudāmur</i> is the present indicative: “we are praised”.",
            "laudēmur": "<i>Laudēmur</i> is the present subjunctive passive: <b>e</b> for <b>a</b>.",
            "laudābāmur": "<i>Laudābāmur</i> is the imperfect indicative: “we were being praised”."
          },
          clues: [
            { say: "<b>-bā-</b> marks a plain fact in the past.", eliminates: "laudābāmur" },
            { say: "The present subjunctive has <b>e</b> for <b>a</b>, and no infinitive.", eliminates: "laudēmur" }
          ],
          why: "Only the ending changes: <b>-mus</b> becomes <b>-mur</b>. <i>Laudārēmus</i>, <i>laudārēmur</i>." },
        { id: "c29-passive-10", type: "choice", shuffle: true,
          prompt: BUILDP("terreō, terrēre", "you (sg.)"),
          options: forms(["terrērēris", "terreāris", "terrēbāris", "terrēris"]), answer: "terrērēris",
          whyNot: {
            "terreāris": "<i>Terreāris</i> is the present subjunctive passive, with <b>-ea-</b>.",
            "terrēbāris": "<i>Terrēbāris</i> is the imperfect indicative: “you (sg.) were frightened”.",
            "terrēris": "<i>Terrēris</i> is the present indicative: “you (sg.) are frightened”."
          },
          clues: [
            { say: "<b>-ea-</b> marks the present subjunctive.", eliminates: "terreāris" },
            { say: "The present indicative would be shorter: <i>terrēris</i>.", eliminates: "terrēris" }
          ],
          why: "<i>Terrēre</i> + <b>-ris</b>: <i>terrērēris</i>. First the whole infinitive, then the ending." },
        { id: "c29-passive-11", type: "choice", shuffle: true,
          prompt: WHATIS("laudārī"),
          options: tms(["in", "is", "ps", "im"]), answer: "in",
          whyNot: {
            is: "The imperfect subjunctive passive is <i>laudārer</i>: the active infinitive with <b>-r</b>.",
            ps: "The present subjunctive passive is <i>lauder</i>: <b>e</b> for <b>a</b>.",
            im: "The order is <i>laudā</i>, “praise!”."
          },
          clues: [
            { say: "No personal ending stands on this word.", eliminates: "is" },
            { say: "An order would be much shorter.", eliminates: "im" }
          ],
          why: "<i>Laudārī</i> is the passive infinitive, “to be praised”. It looks like <i>laudārer</i>, but it names no person." },
        { id: "c29-passive-12", type: "choice", shuffle: true,
          prompt: IMPFOF("moneantur"),
          options: forms(["monērentur", "monēbantur", "monentur", "monēbuntur"]), answer: "monērentur",
          whyNot: {
            "monēbantur": "<i>Monēbantur</i> is the imperfect indicative, a fact: “they were being warned”.",
            "monentur": "<i>Monentur</i> is the present indicative: “they are warned”.",
            "monēbuntur": "<i>Monēbuntur</i> is the future: “they will be warned”."
          },
          clues: [
            { say: "<b>-bā-</b> marks a plain fact in the past.", eliminates: "monēbantur" },
            { say: "<b>-bu-</b> marks a future here.", eliminates: "monēbuntur" }
          ],
          why: "<i>Monēre</i> + <b>-ntur</b>: <i>monērentur</i>. The present was <i>moneantur</i>, with <b>-ea-</b>." },
        { id: "c29-passive-13", type: "choice", shuffle: true,
          prompt: BUILDP("vocō, vocāre", "you (pl.)"),
          options: forms(["vocārēminī", "vocēminī", "vocābāminī", "vocāminī"]), answer: "vocārēminī",
          whyNot: {
            "vocēminī": "<i>Vocēminī</i> is the present subjunctive passive: <b>e</b> for <b>a</b>.",
            "vocābāminī": "<i>Vocābāminī</i> is the imperfect indicative: “you (pl.) were being called”.",
            "vocāminī": "<i>Vocāminī</i> is the present indicative: “you (pl.) are called”."
          },
          clues: [
            { say: "<b>-bā-</b> marks a plain fact in the past.", eliminates: "vocābāminī" },
            { say: "The present subjunctive of <i>vocāre</i> has <b>e</b> for <b>a</b>.", eliminates: "vocēminī" }
          ],
          why: "<i>Vocāre</i> + <b>-minī</b>: <i>vocārēminī</i>, “you (pl.)”, in the passive." },
        { id: "c29-passive-14", type: "choice", shuffle: true,
          prompt: ISIMPF,
          options: forms(["servārer", "servārī", "server", "servābar"]), answer: "servārer",
          whyNot: {
            "servārī": "<i>Servārī</i> is the passive infinitive, “to be saved”. It names no person.",
            "server": "<i>Server</i> is the present subjunctive passive: <b>e</b> for <b>a</b>.",
            "servābar": "<i>Servābar</i> is the imperfect indicative: “I was being saved”."
          },
          clues: [
            { say: "An infinitive names no person.", eliminates: "servārī" },
            { say: "<b>-bā-</b> marks a plain fact in the past.", eliminates: "servābar" }
          ],
          why: "<i>Servāre</i> + <b>-r</b>: <i>servārer</i>, “I”. It is one letter apart from the infinitive <i>servārī</i>." }
      ]
    },
    /* ============================ FILE 4 ============================ */
    {
      id: "c29-driven", n: 4, title: "Agerer, Audīrer, Caperer", notebook: "c29-impf-passive-2",
      blurb: "The passive of the third and fourth conjugations.",
      briefing: [
        { mood: "wave",
          say: "One more turn of the same recipe: the active infinitive with a passive ending. <i>Agere</i> + <b>-r</b>: <i>agerer</i>. <i>Audīre</i> + <b>-r</b>: <i>audīrer</i>." },
        { mood: "point", show: "recap",
          say: "<i>Agerer, agerēris, agerētur, agerēmur, agerēminī, agerentur</i>. So too <i>audīrētur</i> and <i>caperētur</i>." },
        { mood: "think",
          say: "Three words one sound apart: <i>ageris</i>, “you (sg.) are driven”; <i>agēris</i>, “you (sg.) will be driven”; <i>agerēris</i>, the imperfect subjunctive." },
        { mood: "search", point: "notebook",
          say: "The passive infinitives <i>agī</i>, <i>audīrī</i> and <i>capī</i> take no endings. Look for <i>agere</i>, <i>audīre</i>, <i>capere</i>. See the <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "agerer, agerēris, agerētur" },
          { k: "verb", text: "agerēmur, agerēminī, agerentur" },
          { k: "verb", text: "audīrer, audīrēris, audīrētur" },
          { k: "verb", text: "caperer, caperēris, caperētur" },
          { k: "verb", text: "ageris, agēris, agerēris: three forms" }
        ]
      },
      questions: [
        { id: "c29-driven-1", type: "choice", shuffle: true,
          prompt: INSIDE("mitterer"),
          options: forms(["mittere", "mittī", "mīsisse", "mitte"]), answer: "mittere",
          whyNot: {
            "mittī": "<i>Mittī</i> is the passive infinitive, “to be sent”. Even here the recipe takes the active one.",
            "mīsisse": "<i>Mīsisse</i> is the perfect infinitive, “to have sent”. It is not inside this form.",
            "mitte": "<i>Mitte</i> is the order “send!”. The form holds more: the whole infinitive."
          },
          clues: [
            { say: "A perfect infinitive ends in <b>-isse</b>.", eliminates: "mīsisse" },
            { say: "The passive infinitive <i>mittī</i> has no <b>-er-</b>.", eliminates: "mittī" }
          ],
          why: "<i>Mittere</i> + <b>-r</b>: <i>mitterer</i>, “I”, in the passive. The endings go on the active infinitive." },
        { id: "c29-driven-2", type: "choice", shuffle: true,
          prompt: BUILDP("audiō, audīre", "you (sg.)"),
          options: forms(["audīrēris", "audiāris", "audiēris", "audiēbāris"]), answer: "audīrēris",
          whyNot: {
            "audiāris": "<i>Audiāris</i> is the present subjunctive passive, with <b>-ia-</b>.",
            "audiēris": "<i>Audiēris</i> is the future: “you (sg.) will be heard”.",
            "audiēbāris": "<i>Audiēbāris</i> is the imperfect indicative, a fact: “you (sg.) were being heard”."
          },
          clues: [
            { say: "<b>-ia-</b> marks the present subjunctive.", eliminates: "audiāris" },
            { say: "<b>-iē-</b> before the ending marks this verb’s future.", eliminates: "audiēris" }
          ],
          why: "<i>Audīre</i> + <b>-ris</b>: <i>audīrēris</i>. The whole infinitive, then the passive ending." },
        { id: "c29-driven-3", type: "choice", shuffle: true,
          prompt: BUILDP("capiō, capere", "they"),
          options: forms(["caperentur", "capiantur", "capientur", "capiēbantur"]), answer: "caperentur",
          whyNot: {
            "capiantur": "<i>Capiantur</i> is the present subjunctive passive, with <b>-ia-</b>.",
            "capientur": "<i>Capientur</i> is the future: “they will be caught”.",
            "capiēbantur": "<i>Capiēbantur</i> is the imperfect indicative, a fact: “they were being caught”."
          },
          clues: [
            { say: "<b>-ia-</b> marks the present subjunctive.", eliminates: "capiantur" },
            { say: "<b>-ie-</b> before the ending marks this verb’s future.", eliminates: "capientur" }
          ],
          why: "<i>Capere</i> + <b>-ntur</b>: <i>caperentur</i>. The infinitive has no <b>i</b>, so the form has none." },
        { id: "c29-driven-4", type: "choice", shuffle: true,
          prompt: WHATIS("agerēris"),
          options: tms(["is", "fi", "ps", "pi"]), answer: "is",
          whyNot: {
            fi: "The future is <i>agēris</i>, “you (sg.) will be driven”: no <b>-er-</b> before the long <b>ē</b>.",
            ps: "The present subjunctive is <i>agāris</i>, with <b>-ā-</b>.",
            pi: "The present indicative is <i>ageris</i>, “you (sg.) are driven”: one syllable shorter."
          },
          clues: [
            { say: "The present subjunctive of the third conjugation has <b>-a-</b>.", eliminates: "ps" },
            { say: "Count the syllables: <i>ageris</i> has three, this word four.", eliminates: "pi" }
          ],
          why: "<i>Agere</i> + <b>-ris</b>: <i>agerēris</i>, the imperfect subjunctive. <i>Ageris</i> is a fact now, <i>agēris</i> the future." },
        { id: "c29-driven-5", type: "choice", shuffle: true,
          prompt: WHOIS("audīrēminī"),
          options: persons(["2p", "2s", "3p", "1p"]), answer: "2p",
          whyNot: {
            "2s": "“You (sg.)” ends in <b>-ris</b>: <i>audīrēris</i>.",
            "3p": "“They” ends in <b>-ntur</b>: <i>audīrentur</i>.",
            "1p": "“We” ends in <b>-mur</b>: <i>audīrēmur</i>."
          },
          clues: [
            { say: "<b>-minī</b> speaks to more than one person.", eliminates: "2s" },
            { say: "The word does not end in <b>-ntur</b>.", eliminates: "3p" }
          ],
          why: "<i>Audīre</i> + <b>-minī</b>: <i>audīrēminī</i>, “you (pl.)”, in the passive." },
        { id: "c29-driven-6", type: "choice", shuffle: true,
          prompt: IMPFOF("capiātur"),
          options: forms(["caperētur", "capiēbātur", "capiētur", "capitur"]), answer: "caperētur",
          whyNot: {
            "capiēbātur": "<i>Capiēbātur</i> is the imperfect indicative, a fact: “he was being caught”.",
            "capiētur": "<i>Capiētur</i> is the future: “he will be caught”.",
            "capitur": "<i>Capitur</i> is the present indicative: “he is caught”."
          },
          clues: [
            { say: "<b>-iēbā-</b> marks a plain fact in the past.", eliminates: "capiēbātur" },
            { say: "<b>-iē-</b> before the ending marks this verb’s future.", eliminates: "capiētur" }
          ],
          why: "<i>Capere</i> + <b>-tur</b>: <i>caperētur</i>. The present <i>capiātur</i> has <b>-ia-</b>; the imperfect has the infinitive." },
        { id: "c29-driven-7", type: "choice", shuffle: true,
          prompt: ISIMPF,
          options: forms(["mitterēmur", "mittēmur", "mittāmur", "mittēbāmur"]), answer: "mitterēmur",
          whyNot: {
            "mittēmur": "<i>Mittēmur</i> is the future: “we will be sent”. It has no <b>-er-</b>.",
            "mittāmur": "<i>Mittāmur</i> is the present subjunctive passive, with <b>-ā-</b>.",
            "mittēbāmur": "<i>Mittēbāmur</i> is the imperfect indicative, a fact: “we were being sent”."
          },
          clues: [
            { say: "The present subjunctive of the third conjugation has <b>-a-</b>.", eliminates: "mittāmur" },
            { say: "The future <i>mittēmur</i> has no whole infinitive inside.", eliminates: "mittēmur" }
          ],
          why: "<i>Mittere</i> + <b>-mur</b>: <i>mitterēmur</i>. It is one <b>-er-</b> apart from the future <i>mittēmur</i>." },
        { id: "c29-driven-8", type: "choice", shuffle: true,
          prompt: PASSOF("audīrem"),
          options: forms(["audīrer", "audīrī", "audiar", "audiēbar"]), answer: "audīrer",
          whyNot: {
            "audīrī": "<i>Audīrī</i> is the passive infinitive, “to be heard”. It names no person.",
            "audiar": "<i>Audiar</i> has <b>-ia-</b>: it is the present subjunctive passive, and the future too.",
            "audiēbar": "<i>Audiēbar</i> is the imperfect indicative, a fact: “I was being heard”."
          },
          clues: [
            { say: "An infinitive names no person.", eliminates: "audīrī" },
            { say: "<b>-ia-</b> does not stand in the imperfect.", eliminates: "audiar" }
          ],
          why: "Only the ending changes: <b>-m</b> becomes <b>-r</b>. <i>Audīrem</i>, <i>audīrer</i>." },
        { id: "c29-driven-9", type: "choice", shuffle: true,
          prompt: WHOIS("caperēmur"),
          options: persons(["1p", "3p", "2p", "1s"]), answer: "1p",
          whyNot: {
            "3p": "“They” ends in <b>-ntur</b>: <i>caperentur</i>.",
            "2p": "“You (pl.)” ends in <b>-minī</b>: <i>caperēminī</i>.",
            "1s": "“I” ends in <b>-r</b>: <i>caperer</i>."
          },
          clues: [
            { say: "The word does not end in <b>-ntur</b>.", eliminates: "3p" },
            { say: "<b>-mur</b> names more than one person.", eliminates: "1s" }
          ],
          why: "<i>Capere</i> + <b>-mur</b>: <i>caperēmur</i>, “we”, in the passive." },
        { id: "c29-driven-10", type: "choice", shuffle: true,
          prompt: BUILDP("dūcō, dūcere", "they"),
          options: forms(["dūcerentur", "dūcantur", "dūcentur", "dūcēbantur"]), answer: "dūcerentur",
          whyNot: {
            "dūcantur": "<i>Dūcantur</i> is the present subjunctive passive, with <b>-a-</b>.",
            "dūcentur": "<i>Dūcentur</i> is the future: “they will be led”.",
            "dūcēbantur": "<i>Dūcēbantur</i> is the imperfect indicative, a fact: “they were being led”."
          },
          clues: [
            { say: "The future <i>dūcentur</i> has no <b>-er-</b>.", eliminates: "dūcentur" },
            { say: "The present subjunctive of the third conjugation has <b>-a-</b>.", eliminates: "dūcantur" }
          ],
          why: "<i>Dūcere</i> + <b>-ntur</b>: <i>dūcerentur</i>, “they”, in the passive." },
        { id: "c29-driven-11", type: "choice", shuffle: true,
          prompt: WHATIS("inveniēris"),
          options: tms(["is", "ps", "fi", "pi"]), answer: "fi",
          whyNot: {
            is: "The imperfect subjunctive holds the infinitive: <i>invenīrēris</i>.",
            ps: "The present subjunctive is <i>inveniāris</i>, with <b>-ia-</b>.",
            pi: "The present indicative is <i>invenīris</i>: “you (sg.) are found”."
          },
          clues: [
            { say: "No whole infinitive, <i>invenīre</i>, stands in this word.", eliminates: "is" },
            { say: "No <b>-ia-</b> stands in this word.", eliminates: "ps" }
          ],
          why: "<i>Inveniēris</i>, “you (sg.) will be found”: the future has <b>-iē-</b>. With the infinitive inside it is <i>invenīrēris</i>." },
        { id: "c29-driven-12", type: "choice", shuffle: true,
          prompt: IMPFOF("accipiāris"),
          options: forms(["acciperēris", "accipiēbāris", "accipiēris", "acciperis"]), answer: "acciperēris",
          whyNot: {
            "accipiēbāris": "<i>Accipiēbāris</i> is the imperfect indicative: “you (sg.) were being received”.",
            "accipiēris": "<i>Accipiēris</i> is the future: “you (sg.) will be received”.",
            "acciperis": "<i>Acciperis</i> is the present indicative: “you (sg.) are received”. It is one syllable shorter."
          },
          clues: [
            { say: "<b>-iēbā-</b> marks a plain fact in the past.", eliminates: "accipiēbāris" },
            { say: "<b>-iē-</b> before the ending marks this verb’s future.", eliminates: "accipiēris" }
          ],
          why: "<i>Accipere</i> + <b>-ris</b>: <i>acciperēris</i>. The long <b>ē</b> before <b>-ris</b> sets it apart from <i>acciperis</i>." },
        { id: "c29-driven-13", type: "choice", shuffle: true,
          prompt: BUILDP("regō, regere", "he / she / it"),
          options: forms(["regerētur", "regātur", "regētur", "regēbātur"]), answer: "regerētur",
          whyNot: {
            "regātur": "<i>Regātur</i> is the present subjunctive passive, with <b>-ā-</b>.",
            "regētur": "<i>Regētur</i> is the future: “he will be ruled”.",
            "regēbātur": "<i>Regēbātur</i> is the imperfect indicative, a fact: “he was being ruled”."
          },
          clues: [
            { say: "The future <i>regētur</i> has no <b>-er-</b>.", eliminates: "regētur" },
            { say: "The present subjunctive of the third conjugation has <b>-a-</b>.", eliminates: "regātur" }
          ],
          why: "<i>Regere</i> + <b>-tur</b>: <i>regerētur</i>. The whole infinitive, then the passive ending." },
        { id: "c29-driven-14", type: "choice", shuffle: true,
          prompt: ISIMPF,
          options: forms(["caperer", "capī", "capiar", "capiēbar"]), answer: "caperer",
          whyNot: {
            "capī": "<i>Capī</i> is the passive infinitive, “to be caught”. It names no person.",
            "capiar": "<i>Capiar</i> has <b>-ia-</b>: it is the present subjunctive passive, and the future too.",
            "capiēbar": "<i>Capiēbar</i> is the imperfect indicative, a fact: “I was being caught”."
          },
          clues: [
            { say: "An infinitive names no person.", eliminates: "capī" },
            { say: "<b>-ia-</b> does not stand in the imperfect.", eliminates: "capiar" }
          ],
          why: "<i>Capere</i> + <b>-r</b>: <i>caperer</i>, “I”, in the passive. The active infinitive is inside, not <i>capī</i>." }
      ]
    },
    /* ============================ FILE 5 ============================ */
    {
      id: "c29-tense", n: 5, title: "Laudet or Laudāret?", notebook: "c29-impf-active-1",
      blurb: "Two tenses of the subjunctive, and what looks like them.",
      briefing: [
        { mood: "wave",
          say: "Now the subjunctive has two tenses. The present has its vowel: <i>laudet</i>, <i>moneat</i>, <i>agat</i>, <i>audiat</i>. The imperfect has its infinitive: <i>laudāret</i>, <i>ageret</i>." },
        { mood: "point", show: "recap",
          say: "Three look-alikes wait for you: the infinitive alone (<i>laudāre</i>), the imperfect indicative (<i>laudābat</i>) and the future (<i>aget</i>, <i>audiet</i>)." },
        { mood: "think",
          say: "Ask two things. Is a whole infinitive inside? Does a personal ending follow it? Two times yes: the imperfect subjunctive." },
        { mood: "search", point: "notebook",
          say: "The passive works the same way: <i>laudētur</i> is present, <i>laudārētur</i> imperfect. The charts are in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "laudet: present subjunctive" },
          { k: "verb", text: "laudāret: imperfect subjunctive" },
          { k: "verb", text: "laudābat: imperfect indicative" },
          { k: "verb", text: "laudāre: the infinitive alone" },
          { k: "verb", text: "aget: the future; ageret: subjunctive" }
        ]
      },
      questions: [
        { id: "c29-tense-1", type: "choice", shuffle: true,
          prompt: WHATIS("laudet"),
          options: tms(["ps", "is", "pi", "fi"]), answer: "ps",
          whyNot: {
            is: "The imperfect subjunctive holds the infinitive: <i>laudāret</i>.",
            pi: "The present indicative keeps its <b>a</b>: <i>laudat</i>.",
            fi: "The future has <b>-bi-</b>: <i>laudābit</i>."
          },
          clues: [
            { say: "No whole infinitive, <i>laudāre</i>, stands in this word.", eliminates: "is" },
            { say: "No <b>-bi-</b> stands in this word.", eliminates: "fi" }
          ],
          why: "First conjugation, <b>e</b> for <b>a</b>: <i>laudet</i> is the present subjunctive. With the infinitive inside it is <i>laudāret</i>." },
        { id: "c29-tense-2", type: "choice", shuffle: true,
          prompt: WHATIS("acciperem"),
          options: tms(["is", "ps", "ii", "in"]), answer: "is",
          whyNot: {
            ps: "The present subjunctive is <i>accipiam</i>, with <b>-ia-</b>.",
            ii: "The imperfect indicative is <i>accipiēbam</i>, with <b>-iēbā-</b>.",
            "in": "The infinitive is <i>accipere</i> alone. Here an ending follows it: <b>-m</b>."
          },
          clues: [
            { say: "No <b>-iēbā-</b> stands in this word.", eliminates: "ii" },
            { say: "An infinitive has no personal ending.", eliminates: "in" }
          ],
          why: "<i>Accipere</i> + <b>-m</b>: the imperfect subjunctive, “I”. The whole infinitive is inside." },
        { id: "c29-tense-3", type: "choice", shuffle: true,
          prompt: ISPRES,
          options: forms(["audiant", "audīrent", "audiunt", "audient"]), answer: "audiant",
          whyNot: {
            "audīrent": "<i>Audīrent</i> holds the infinitive <i>audīre</i>: it is the imperfect subjunctive.",
            "audiunt": "<i>Audiunt</i> is the present indicative: “they hear”.",
            "audient": "<i>Audient</i> is the future: “they will hear”."
          },
          clues: [
            { say: "A whole infinitive inside marks the imperfect.", eliminates: "audīrent" },
            { say: "<b>-ie-</b> before the ending marks this verb’s future.", eliminates: "audient" }
          ],
          why: "<b>-ia-</b> is the fourth conjugation’s vowel in “we fear a liar”: <i>audiant</i> is the present subjunctive." },
        { id: "c29-tense-4", type: "choice", shuffle: true,
          prompt: ISIMPF,
          options: forms(["venīrent", "veniant", "venient", "veniēbant"]), answer: "venīrent",
          whyNot: {
            "veniant": "<i>Veniant</i> is the present subjunctive, with <b>-ia-</b>.",
            "venient": "<i>Venient</i> is the future: “they will come”.",
            "veniēbant": "<i>Veniēbant</i> is the imperfect indicative, a fact: “they were coming”."
          },
          clues: [
            { say: "<b>-ia-</b> marks the present subjunctive.", eliminates: "veniant" },
            { say: "<b>-ie-</b> before the ending marks this verb’s future.", eliminates: "venient" }
          ],
          why: "<i>Venīre</i> + <b>-nt</b>: <i>venīrent</i>. Only this card holds the whole infinitive." },
        { id: "c29-tense-5", type: "choice", shuffle: true,
          prompt: IMPFOF("legātis"),
          options: forms(["legerētis", "legēbātis", "legētis", "legitis"]), answer: "legerētis",
          whyNot: {
            "legēbātis": "<i>Legēbātis</i> is the imperfect indicative, a fact: “you (pl.) were reading”.",
            "legētis": "<i>Legētis</i> is the future: “you (pl.) will read”.",
            "legitis": "<i>Legitis</i> is the present indicative: “you (pl.) read”."
          },
          clues: [
            { say: "<b>-bā-</b> marks a plain fact in the past.", eliminates: "legēbātis" },
            { say: "The future <i>legētis</i> has no <b>-er-</b>.", eliminates: "legētis" }
          ],
          why: "<i>Legere</i> + <b>-tis</b>: <i>legerētis</i>. The present subjunctive was <i>legātis</i>, with <b>-ā-</b>." },
        { id: "c29-tense-6", type: "choice", shuffle: true,
          prompt: PRESOF("caperet"),
          options: forms(["capiat", "capit", "capiet", "capiēbat"]), answer: "capiat",
          whyNot: {
            "capit": "<i>Capit</i> is the present indicative, a fact: “he takes”.",
            "capiet": "<i>Capiet</i> is the future: “he will take”.",
            "capiēbat": "<i>Capiēbat</i> is the imperfect indicative: “he was taking”."
          },
          clues: [
            { say: "<b>-iēbā-</b> marks a plain fact in the past.", eliminates: "capiēbat" },
            { say: "The plain fact <i>capit</i> has no <b>a</b>.", eliminates: "capit" }
          ],
          why: "We fear a liar: the <b>-iō</b> verbs take <b>-ia-</b>. <i>Capiat</i> is the present, <i>caperet</i> the imperfect." },
        { id: "c29-tense-7", type: "choice", shuffle: true,
          prompt: WHATIS("faciāmus"),
          options: tms(["ps", "is", "fi", "pi"]), answer: "ps",
          whyNot: {
            is: "The imperfect subjunctive holds the infinitive: <i>facerēmus</i>.",
            fi: "The future is <i>faciēmus</i>, with <b>-iē-</b>: “we will make”.",
            pi: "The present indicative is <i>facimus</i>: “we make”."
          },
          clues: [
            { say: "No whole infinitive, <i>facere</i>, stands in this word.", eliminates: "is" },
            { say: "The future of this verb has <b>-iē-</b>, not <b>-iā-</b>.", eliminates: "fi" }
          ],
          why: "<i>Faciāmus</i> has the <b>-ia-</b> of “we fear a liar”: the present subjunctive. The imperfect is <i>facerēmus</i>." },
        { id: "c29-tense-8", type: "choice", shuffle: true,
          prompt: WHOIS("fugeret"),
          options: persons(["3s", "1s", "3p", "2s"]), answer: "3s",
          whyNot: {
            "1s": "“I” ends in <b>-m</b>: <i>fugerem</i>.",
            "3p": "“They” ends in <b>-nt</b>: <i>fugerent</i>.",
            "2s": "“You (sg.)” ends in <b>-s</b>: <i>fugerēs</i>."
          },
          clues: [
            { say: "The word does not end in <b>-nt</b>.", eliminates: "3p" },
            { say: "The word does not end in <b>-m</b>.", eliminates: "1s" }
          ],
          why: "<i>Fugere</i> + <b>-t</b>: <i>fugeret</i>, “he / she / it”." },
        { id: "c29-tense-9", type: "choice", shuffle: true,
          prompt: WHATIS("monēre"),
          options: tms(["in", "is", "ps", "pi"]), answer: "in",
          whyNot: {
            is: "The imperfect subjunctive needs an ending on it: <i>monērem</i>, <i>monēret</i>.",
            ps: "The present subjunctive has <b>-ea-</b> and a person: <i>moneat</i>.",
            pi: "The present indicative has a person: <i>monet</i>, “he warns”."
          },
          clues: [
            { say: "No personal ending stands on this word.", eliminates: "is" },
            { say: "The word has no <b>-ea-</b>.", eliminates: "ps" }
          ],
          why: "<i>Monēre</i>, “to warn”, is the infinitive alone. Add an ending and it becomes the imperfect subjunctive." },
        { id: "c29-tense-10", type: "choice", shuffle: true,
          prompt: PASSOF("audīrēmus"),
          options: forms(["audīrēmur", "audiēbāmur", "audiāmur", "audiēmur"]), answer: "audīrēmur",
          whyNot: {
            "audiēbāmur": "<i>Audiēbāmur</i> is the imperfect indicative, a fact: “we were being heard”.",
            "audiāmur": "<i>Audiāmur</i> is the present subjunctive passive, with <b>-ia-</b>.",
            "audiēmur": "<i>Audiēmur</i> is the future: “we will be heard”."
          },
          clues: [
            { say: "<b>-ia-</b> marks the present subjunctive.", eliminates: "audiāmur" },
            { say: "<b>-iē-</b> before the ending marks this verb’s future.", eliminates: "audiēmur" }
          ],
          why: "Only the ending changes: <b>-mus</b> becomes <b>-mur</b>. <i>Audīrēmus</i>, <i>audīrēmur</i>." },
        { id: "c29-tense-11", type: "choice", shuffle: true,
          prompt: ISIMPF,
          options: forms(["mitterēminī", "mittēbāminī", "mittāminī", "mittēminī"]), answer: "mitterēminī",
          whyNot: {
            "mittēbāminī": "<i>Mittēbāminī</i> is the imperfect indicative, a fact: “you (pl.) were being sent”.",
            "mittāminī": "<i>Mittāminī</i> is the present subjunctive passive, with <b>-ā-</b>.",
            "mittēminī": "<i>Mittēminī</i> is the future: “you (pl.) will be sent”."
          },
          clues: [
            { say: "The present subjunctive of the third conjugation has <b>-a-</b>.", eliminates: "mittāminī" },
            { say: "The future <i>mittēminī</i> has no <b>-er-</b>.", eliminates: "mittēminī" }
          ],
          why: "<i>Mittere</i> + <b>-minī</b>: <i>mitterēminī</i>, “you (pl.)”, in the passive." },
        { id: "c29-tense-12", type: "choice", shuffle: true,
          prompt: WHATIS("audientur"),
          options: tms(["is", "ps", "fi", "pi"]), answer: "fi",
          whyNot: {
            is: "The imperfect subjunctive holds the infinitive: <i>audīrentur</i>.",
            ps: "The present subjunctive is <i>audiantur</i>, with <b>-ia-</b>.",
            pi: "The present indicative is <i>audiuntur</i>: “they are heard”."
          },
          clues: [
            { say: "No whole infinitive, <i>audīre</i>, stands in this word.", eliminates: "is" },
            { say: "No <b>-ia-</b> stands in this word.", eliminates: "ps" }
          ],
          why: "<i>Audientur</i>, “they will be heard”: the future of the fourth conjugation has <b>-ie-</b>. The imperfect subjunctive is <i>audīrentur</i>." },
        { id: "c29-tense-13", type: "choice", shuffle: true,
          prompt: WHOIS("caperēminī"),
          options: persons(["2p", "2s", "1p", "3p"]), answer: "2p",
          whyNot: {
            "2s": "“You (sg.)” ends in <b>-ris</b>: <i>caperēris</i>.",
            "1p": "“We” ends in <b>-mur</b>: <i>caperēmur</i>.",
            "3p": "“They” ends in <b>-ntur</b>: <i>caperentur</i>."
          },
          clues: [
            { say: "<b>-minī</b> speaks to more than one person.", eliminates: "2s" },
            { say: "The word does not end in <b>-mur</b>.", eliminates: "1p" }
          ],
          why: "<i>Capere</i> + <b>-minī</b>: <i>caperēminī</i>, “you (pl.)”, in the passive." },
        { id: "c29-tense-14", type: "choice", shuffle: true,
          prompt: "<i>Laudet</i> and <i>laudāret</i>: what sets them apart?",
          options: meanings([["tense", "The tense"], ["mood", "The mood"], ["person", "The person"], ["voice", "Active and passive"]]), answer: "tense",
          whyNot: {
            mood: "Both are subjunctive. The indicative would be <i>laudat</i> or <i>laudābat</i>.",
            person: "Both end in <b>-t</b>: “he / she / it”.",
            voice: "Both are active. The passives are <i>laudētur</i> and <i>laudārētur</i>."
          },
          clues: [
            { say: "Both words end in <b>-t</b>.", eliminates: "person" },
            { say: "Neither word ends in <b>-tur</b>.", eliminates: "voice" }
          ],
          why: "<i>Laudet</i> is the present subjunctive, <i>laudāret</i> the imperfect. The mood, the person and the voice are the same." }
      ]
    },
    /* ============================ FILE 6 ============================ */
    {
      id: "c29-sum", n: 6, title: "Sim and Essem", notebook: "c29-sum",
      blurb: "The two subjunctives of sum: sim and essem.",
      briefing: [
        { mood: "wave",
          say: "<i>Sum</i> goes its own way in the present subjunctive: <i>sim</i>, <i>sīs</i>, <i>sit</i>, <i>sīmus</i>, <i>sītis</i>, <i>sint</i>. Its vowel is <b>i</b> in every form." },
        { mood: "point", show: "recap",
          say: "The imperfect follows the recipe. The infinitive is <i>esse</i>: <i>essem</i>, <i>essēs</i>, <i>esset</i>, <i>essēmus</i>, <i>essētis</i>, <i>essent</i>." },
        { mood: "think",
          say: "Keep them apart from the facts: <i>est</i> and <i>sit</i>, <i>sunt</i> and <i>sint</i>, <i>erat</i> and <i>esset</i>. And <i>erit</i>, “he will be”, is the future." },
        { mood: "search", point: "notebook",
          say: "<i>Sit</i> as a main verb is a jussive: <i>Sit pāx!</i>, “Let there be peace!” After <i>ut</i> it tells a purpose. See the <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "sim, sīs, sit, sīmus, sītis, sint" },
          { k: "verb", text: "esse + m: essem" },
          { k: "verb", text: "essem, essēs, esset" },
          { k: "verb", text: "essēmus, essētis, essent" },
          { k: "verb", text: "est: a fact; sit: subjunctive" }
        ]
      },
      questions: [
        { id: "c29-sum-1", type: "choice", shuffle: true,
          prompt: BUILDS("sum, esse", "he / she / it"),
          options: forms(["sit", "est", "erit", "esset"]), answer: "sit",
          whyNot: {
            "est": "<i>Est</i> is the present indicative, a fact: “he is”.",
            "erit": "<i>Erit</i> is the future: “he will be”.",
            "esset": "<i>Esset</i> is the imperfect subjunctive: <i>esse</i> + <b>-t</b>."
          },
          clues: [
            { say: "A whole infinitive inside marks the imperfect.", eliminates: "esset" },
            { say: "The future of <i>sum</i> begins with <b>er-</b>.", eliminates: "erit" }
          ],
          why: "<i>Sim, sīs, sit</i>: the present subjunctive of <i>sum</i> has <b>i</b>. <i>Sit</i> is “he / she / it”." },
        { id: "c29-sum-2", type: "choice", shuffle: true,
          prompt: WHOIS("sīmus"),
          options: persons(["1p", "1s", "3p", "2p"]), answer: "1p",
          whyNot: {
            "1s": "“I” is <i>sim</i>, with <b>-m</b>.",
            "3p": "“They” is <i>sint</i>, with <b>-nt</b>.",
            "2p": "“You (pl.)” is <i>sītis</i>, with <b>-tis</b>."
          },
          clues: [
            { say: "The word does not end in <b>-nt</b>.", eliminates: "3p" },
            { say: "The word does not end in <b>-tis</b>.", eliminates: "2p" }
          ],
          why: "<b>-mus</b> says “we”: <i>sīmus</i>. As a main verb it is a jussive: “let us be”." },
        { id: "c29-sum-3", type: "choice", shuffle: true,
          prompt: WHATIS("sint"),
          options: tms(["ps", "pi", "fi", "is"]), answer: "ps",
          whyNot: {
            pi: "The present indicative is <i>sunt</i>: “they are”.",
            fi: "The future is <i>erunt</i>: “they will be”.",
            is: "The imperfect subjunctive is <i>essent</i>, with <i>esse</i> inside."
          },
          clues: [
            { say: "No <i>esse</i> stands inside this word.", eliminates: "is" },
            { say: "The future of <i>sum</i> begins with <b>er-</b>.", eliminates: "fi" }
          ],
          why: "<i>Sunt</i> is the fact, <i>sint</i> the subjunctive: one letter apart. The <b>i</b> marks the present subjunctive of <i>sum</i>." },
        { id: "c29-sum-4", type: "choice", shuffle: true,
          prompt: BUILDS("sum, esse", "you (sg.)"),
          options: forms(["sīs", "es", "eris", "essēs"]), answer: "sīs",
          whyNot: {
            "es": "<i>Es</i> is the present indicative, a fact: “you (sg.) are”.",
            "eris": "<i>Eris</i> is the future: “you (sg.) will be”.",
            "essēs": "<i>Essēs</i> is the imperfect subjunctive: <i>esse</i> + <b>-s</b>."
          },
          clues: [
            { say: "A whole infinitive inside marks the imperfect.", eliminates: "essēs" },
            { say: "The future of <i>sum</i> begins with <b>er-</b>.", eliminates: "eris" }
          ],
          why: "<i>Sim, sīs, sit</i>: “you (sg.)” puts <b>-s</b> on the long <b>ī</b>." },
        { id: "c29-sum-5", type: "choice", shuffle: true,
          prompt: BUILD("sum, esse", "I"),
          options: forms(["essem", "sim", "eram", "erō"]), answer: "essem",
          whyNot: {
            "sim": "<i>Sim</i> is the present subjunctive.",
            "eram": "<i>Eram</i> is the imperfect indicative, a fact: “I was”.",
            "erō": "<i>Erō</i> is the future: “I will be”."
          },
          clues: [
            { say: "<b>-ō</b> on <b>er-</b> is the future of <i>sum</i>.", eliminates: "erō" },
            { say: "The fact “I was” has <b>-a-</b> before its ending.", eliminates: "eram" }
          ],
          why: "<i>Esse</i> + <b>-m</b>: the imperfect subjunctive. Even <i>sum</i> follows the recipe here." },
        { id: "c29-sum-6", type: "choice", shuffle: true,
          prompt: INSIDE("essēmus"),
          options: forms(["esse", "fuisse", "posse", "es"]), answer: "esse",
          whyNot: {
            "fuisse": "<i>Fuisse</i> is the perfect infinitive, “to have been”. It is not inside this form.",
            "posse": "<i>Posse</i>, “to be able”, is inside <i>possēmus</i>, not here.",
            "es": "<i>Es</i> is a whole form: “you (sg.) are”. The recipe starts from the infinitive."
          },
          clues: [
            { say: "No <b>fu-</b> stands in this word.", eliminates: "fuisse" },
            { say: "No <b>poss-</b> stands in this word.", eliminates: "posse" }
          ],
          why: "The infinitive of <i>sum</i> with <b>-mus</b>: <i>essēmus</i>. Its last <b>e</b> grows long before <b>-mus</b>." },
        { id: "c29-sum-7", type: "choice", shuffle: true,
          prompt: WHOIS("essētis"),
          options: persons(["2p", "2s", "3s", "1p"]), answer: "2p",
          whyNot: {
            "2s": "“You (sg.)” ends in <b>-s</b>: <i>essēs</i>.",
            "3s": "“He / she / it” ends in <b>-t</b>: <i>esset</i>.",
            "1p": "“We” ends in <b>-mus</b>: <i>essēmus</i>."
          },
          clues: [
            { say: "The word does not end in <b>-mus</b>.", eliminates: "1p" },
            { say: "<b>-tis</b> speaks to more than one person.", eliminates: "2s" }
          ],
          why: "<i>Esse</i> + <b>-tis</b>: <i>essētis</i>, “you (pl.)”." },
        { id: "c29-sum-8", type: "choice", shuffle: true,
          prompt: IMPFOF("sit"),
          options: forms(["esset", "erat", "erit", "est"]), answer: "esset",
          whyNot: {
            "erat": "<i>Erat</i> is the imperfect indicative, a fact: “he was”.",
            "erit": "<i>Erit</i> is the future: “he will be”.",
            "est": "<i>Est</i> is the present indicative: “he is”."
          },
          clues: [
            { say: "The fact “he was” has <b>-a-</b> before its ending.", eliminates: "erat" },
            { say: "<b>-it</b> on <b>er-</b> is the future of <i>sum</i>.", eliminates: "erit" }
          ],
          why: "<i>Esse</i> + <b>-t</b>. The present subjunctive is <i>sit</i>; the imperfect holds the infinitive." },
        { id: "c29-sum-9", type: "choice", shuffle: true,
          prompt: PRESOF("essem"),
          options: forms(["sim", "sum", "eram", "erō"]), answer: "sim",
          whyNot: {
            "sum": "<i>Sum</i> is the present indicative, a fact: “I am”.",
            "eram": "<i>Eram</i> is the imperfect indicative: “I was”.",
            "erō": "<i>Erō</i> is the future: “I will be”."
          },
          clues: [
            { say: "The fact “I am” has <b>u</b>.", eliminates: "sum" },
            { say: "<b>-ō</b> on <b>er-</b> is the future of <i>sum</i>.", eliminates: "erō" }
          ],
          why: "The present subjunctive of <i>sum</i> has <b>i</b>. Both forms end in <b>-m</b>: “I”." },
        { id: "c29-sum-10", type: "choice", shuffle: true,
          prompt: ISIMPF,
          options: forms(["essent", "erant", "erunt", "sint"]), answer: "essent",
          whyNot: {
            "erant": "<i>Erant</i> is the imperfect indicative, a fact: “they were”.",
            "erunt": "<i>Erunt</i> is the future: “they will be”.",
            "sint": "<i>Sint</i> is the present subjunctive."
          },
          clues: [
            { say: "The present subjunctive of <i>sum</i> has <b>i</b>.", eliminates: "sint" },
            { say: "<b>-unt</b> on <b>er-</b> is the future of <i>sum</i>.", eliminates: "erunt" }
          ],
          why: "<i>Esse</i> + <b>-nt</b>: only this card holds the whole infinitive." },
        { id: "c29-sum-11", type: "choice", shuffle: true,
          prompt: WHATIS("essēs"),
          options: tms(["is", "ps", "ii", "fi"]), answer: "is",
          whyNot: {
            ps: "The present subjunctive is <i>sīs</i>.",
            ii: "The imperfect indicative is <i>erās</i>: “you (sg.) were”.",
            fi: "The future is <i>eris</i>: “you (sg.) will be”."
          },
          clues: [
            { say: "The imperfect indicative of <i>sum</i> has <b>erā-</b>.", eliminates: "ii" },
            { say: "The present subjunctive of <i>sum</i> has <b>i</b>.", eliminates: "ps" }
          ],
          why: "<i>Esse</i> + <b>-s</b>: the imperfect subjunctive, “you (sg.)”." },
        { id: "c29-sum-12", type: "choice", shuffle: true,
          prompt: BUILDS("sum, esse", "you (pl.)"),
          options: forms(["sītis", "estis", "eritis", "essētis"]), answer: "sītis",
          whyNot: {
            "estis": "<i>Estis</i> is the present indicative, a fact: “you (pl.) are”.",
            "eritis": "<i>Eritis</i> is the future: “you (pl.) will be”.",
            "essētis": "<i>Essētis</i> is the imperfect subjunctive: <i>esse</i> + <b>-tis</b>."
          },
          clues: [
            { say: "A whole infinitive inside marks the imperfect.", eliminates: "essētis" },
            { say: "The future of <i>sum</i> begins with <b>er-</b>.", eliminates: "eritis" }
          ],
          why: "<i>Sīmus, sītis, sint</i>: the plural keeps the <b>i</b>. <b>-tis</b> says “you (pl.)”." },
        { id: "c29-sum-13", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [T(vq("Sīmus", "sum", "be", "subjunctive")), P(n("fortēs", "nom", "fortis"), ".")],
          translation: "<b>Let us be</b> brave.",
          options: meanings([["let", "let us be"], ["fact", "we are"], ["will", "we will be"], ["were", "we were"]]), answer: "let",
          whyNot: {
            fact: "“We are” is <i>sumus</i>, the indicative.",
            will: "“We will be” is <i>erimus</i>, the future.",
            were: "“We were” is <i>erāmus</i>, the imperfect indicative."
          },
          clues: [
            { say: "The fact would be <i>sumus</i>, with <b>u</b>.", eliminates: "fact" },
            { say: "No <b>er-</b> begins this verb.", eliminates: "will" }
          ],
          why: "<i>Sīmus</i> is the present subjunctive of <i>sum</i>. As the main verb it is a jussive: “<b>let us be</b>”." },
        { id: "c29-sum-14", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [v("Labōrat", "labōrō", "he works"), UT(), n("fēlīx", "nom", "fēlīx"), T(P(vq("sit", "sum", "be", "subjunctive"), "."))],
          translation: "He works <b>to be</b> happy.",
          options: meanings([["to", "to be"], ["fact", "he is"], ["will", "he will be"], ["let", "let him be"]]), answer: "to",
          whyNot: {
            fact: "“He is” is <i>est</i>, the indicative.",
            will: "“He will be” is <i>erit</i>, the future.",
            let: "As a main verb <i>sit</i> would say “let him be”. Here it follows <i>ut</i>."
          },
          clues: [
            { say: "The fact would be <i>est</i>.", eliminates: "fact" },
            { say: "The main verb is <i>labōrat</i>.", eliminates: "let" }
          ],
          why: "<i>Ut</i> with the subjunctive <i>sit</i> gives the purpose of his work: “<b>to be</b> happy”, “so that he may be happy”." }
      ]
    },
    /* ============================ FILE 7 ============================ */
    {
      id: "c29-possum", n: 7, title: "Possim and Possem", notebook: "c29-possum",
      blurb: "The two subjunctives of possum: possim and possem.",
      briefing: [
        { mood: "wave",
          say: "<i>Possum</i> rides on <i>sum</i>. Present subjunctive: <i>possim</i>, <i>possīs</i>, <i>possit</i>, <i>possīmus</i>, <i>possītis</i>, <i>possint</i>." },
        { mood: "point", show: "recap",
          say: "The imperfect follows the recipe with <i>posse</i>: <i>possem</i>, <i>possēs</i>, <i>posset</i>, <i>possēmus</i>, <i>possētis</i>, <i>possent</i>." },
        { mood: "think",
          say: "The facts look different: <i>potest</i>, <i>poterat</i>, <i>poterit</i>. But watch <i>possum</i> and <i>possim</i>, <i>possunt</i> and <i>possint</i>: one letter apart." },
        { mood: "search", point: "notebook",
          say: "An infinitive still completes it: <i>ut discere possit</i>, “so that he can learn”. English “can” does not show the mood. See the <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "possim, possīs, possit" },
          { k: "verb", text: "possīmus, possītis, possint" },
          { k: "verb", text: "posse + m: possem, possēs, posset" },
          { k: "verb", text: "possēmus, possētis, possent" },
          { k: "verb", text: "possunt: a fact; possint: subjunctive" }
        ]
      },
      questions: [
        { id: "c29-possum-1", type: "choice", shuffle: true,
          prompt: BUILDS("possum, posse", "he / she / it"),
          options: forms(["possit", "potest", "poterit", "posset"]), answer: "possit",
          whyNot: {
            "potest": "<i>Potest</i> is the present indicative, a fact: “he can”.",
            "poterit": "<i>Poterit</i> is the future: “he will be able”.",
            "posset": "<i>Posset</i> is the imperfect subjunctive: <i>posse</i> + <b>-t</b>."
          },
          clues: [
            { say: "A whole infinitive inside marks the imperfect.", eliminates: "posset" },
            { say: "The future of <i>possum</i> has <b>-eri-</b>.", eliminates: "poterit" }
          ],
          why: "<i>Sit</i> with <b>pos-</b> before it. The present subjunctive of <i>possum</i> rides on that of <i>sum</i>." },
        { id: "c29-possum-2", type: "choice", shuffle: true,
          prompt: WHOIS("possītis"),
          options: persons(["2p", "2s", "1p", "3p"]), answer: "2p",
          whyNot: {
            "2s": "“You (sg.)” is <i>possīs</i>, with <b>-s</b>.",
            "1p": "“We” is <i>possīmus</i>, with <b>-mus</b>.",
            "3p": "“They” is <i>possint</i>, with <b>-nt</b>."
          },
          clues: [
            { say: "The word does not end in <b>-mus</b>.", eliminates: "1p" },
            { say: "<b>-tis</b> speaks to more than one person.", eliminates: "2s" }
          ],
          why: "<b>-tis</b> says “you (pl.)”: <i>possītis</i>, the present subjunctive of <i>possum</i>." },
        { id: "c29-possum-3", type: "choice", shuffle: true,
          prompt: WHATIS("possint"),
          options: tms(["ps", "pi", "fi", "is"]), answer: "ps",
          whyNot: {
            pi: "The present indicative is <i>possunt</i>: “they can”.",
            fi: "The future is <i>poterunt</i>: “they will be able”.",
            is: "The imperfect subjunctive is <i>possent</i>, with <i>posse</i> inside."
          },
          clues: [
            { say: "No <i>posse</i> stands inside this word.", eliminates: "is" },
            { say: "The future of <i>possum</i> begins with <b>poter-</b>.", eliminates: "fi" }
          ],
          why: "<i>Possunt</i> is the fact, <i>possint</i> the subjunctive: one letter apart, as with <i>sunt</i> and <i>sint</i>." },
        { id: "c29-possum-4", type: "choice", shuffle: true,
          prompt: BUILDS("possum, posse", "I"),
          options: forms(["possim", "possum", "poterō", "possem"]), answer: "possim",
          whyNot: {
            "possum": "<i>Possum</i> is the present indicative, a fact: “I can”.",
            "poterō": "<i>Poterō</i> is the future: “I will be able”.",
            "possem": "<i>Possem</i> is the imperfect subjunctive: <i>posse</i> + <b>-m</b>."
          },
          clues: [
            { say: "A whole infinitive inside marks the imperfect.", eliminates: "possem" },
            { say: "The fact “I can” has <b>u</b>.", eliminates: "possum" }
          ],
          why: "<i>Sum</i> gives <i>sim</i>, so <i>possum</i> gives <i>possim</i>: the <b>i</b> marks the present subjunctive." },
        { id: "c29-possum-5", type: "choice", shuffle: true,
          prompt: BUILD("possum, posse", "we"),
          options: forms(["possēmus", "possīmus", "poterāmus", "poterimus"]), answer: "possēmus",
          whyNot: {
            "possīmus": "<i>Possīmus</i> is the present subjunctive, with <b>ī</b>.",
            "poterāmus": "<i>Poterāmus</i> is the imperfect indicative, a fact: “we were able”.",
            "poterimus": "<i>Poterimus</i> is the future: “we will be able”."
          },
          clues: [
            { say: "<b>-erā-</b> marks a plain fact in the past.", eliminates: "poterāmus" },
            { say: "The future of <i>possum</i> has <b>-eri-</b>.", eliminates: "poterimus" }
          ],
          why: "<i>Posse</i> + <b>-mus</b>. The last <b>e</b> of the infinitive grows long before <b>-mus</b>." },
        { id: "c29-possum-6", type: "choice", shuffle: true,
          prompt: INSIDE("possem"),
          options: forms(["posse", "potuisse", "esse", "potes"]), answer: "posse",
          whyNot: {
            "potuisse": "<i>Potuisse</i> is the perfect infinitive, “to have been able”. It is not inside this form.",
            "esse": "<i>Esse</i> is inside <i>essem</i>. Here the infinitive is that of <i>possum</i>.",
            "potes": "<i>Potes</i> is a whole form: “you (sg.) can”. The recipe starts from the infinitive."
          },
          clues: [
            { say: "No <b>potu-</b> stands in this word.", eliminates: "potuisse" },
            { say: "The word begins with <b>p</b>, and so does its infinitive.", eliminates: "esse" }
          ],
          why: "The infinitive of <i>possum</i> with <b>-m</b>: <i>possem</i>, the imperfect subjunctive, “I”." },
        { id: "c29-possum-7", type: "choice", shuffle: true,
          prompt: WHOIS("possent"),
          options: persons(["3p", "3s", "1p", "2p"]), answer: "3p",
          whyNot: {
            "3s": "“He / she / it” ends in <b>-t</b> alone: <i>posset</i>.",
            "1p": "“We” ends in <b>-mus</b>: <i>possēmus</i>.",
            "2p": "“You (pl.)” ends in <b>-tis</b>: <i>possētis</i>."
          },
          clues: [
            { say: "The word does not end in <b>-mus</b>.", eliminates: "1p" },
            { say: "The word does not end in <b>-tis</b>.", eliminates: "2p" }
          ],
          why: "<i>Posse</i> + <b>-nt</b>: <i>possent</i>, “they”." },
        { id: "c29-possum-8", type: "choice", shuffle: true,
          prompt: ISPRES,
          options: forms(["possīs", "possēs", "potes", "poteris"]), answer: "possīs",
          whyNot: {
            "possēs": "<i>Possēs</i> holds the infinitive <i>posse</i>: it is the imperfect subjunctive.",
            "potes": "<i>Potes</i> is the present indicative, a fact: “you (sg.) can”.",
            "poteris": "<i>Poteris</i> is the future: “you (sg.) will be able”."
          },
          clues: [
            { say: "A whole infinitive inside marks the imperfect.", eliminates: "possēs" },
            { say: "The future of <i>possum</i> has <b>-eri-</b>.", eliminates: "poteris" }
          ],
          why: "<i>Sīs</i> with <b>pos-</b> before it: the present subjunctive of <i>possum</i>, “you (sg.)”." },
        { id: "c29-possum-9", type: "choice", shuffle: true,
          prompt: IMPFOF("possītis"),
          options: forms(["possētis", "poterātis", "poteritis", "potestis"]), answer: "possētis",
          whyNot: {
            "poterātis": "<i>Poterātis</i> is the imperfect indicative, a fact: “you (pl.) were able”.",
            "poteritis": "<i>Poteritis</i> is the future: “you (pl.) will be able”.",
            "potestis": "<i>Potestis</i> is the present indicative: “you (pl.) can”."
          },
          clues: [
            { say: "<b>-erā-</b> marks a plain fact in the past.", eliminates: "poterātis" },
            { say: "The future of <i>possum</i> has <b>-eri-</b>.", eliminates: "poteritis" }
          ],
          why: "<i>Posse</i> + <b>-tis</b>. The present subjunctive was <i>possītis</i>, with <b>ī</b>." },
        { id: "c29-possum-10", type: "choice", shuffle: true,
          prompt: ISIMPF,
          options: forms(["posset", "possit", "poterat", "poterit"]), answer: "posset",
          whyNot: {
            "possit": "<i>Possit</i> is the present subjunctive, with <b>i</b>.",
            "poterat": "<i>Poterat</i> is the imperfect indicative, a fact: “he was able”.",
            "poterit": "<i>Poterit</i> is the future: “he will be able”."
          },
          clues: [
            { say: "<b>-era-</b> marks a plain fact in the past.", eliminates: "poterat" },
            { say: "The future of <i>possum</i> has <b>-eri-</b>.", eliminates: "poterit" }
          ],
          why: "<i>Posse</i> + <b>-t</b>: only this card holds the whole infinitive." },
        { id: "c29-possum-11", type: "choice", shuffle: true,
          prompt: WHATIS("possēs"),
          options: tms(["is", "ps", "ii", "fi"]), answer: "is",
          whyNot: {
            ps: "The present subjunctive is <i>possīs</i>, with <b>ī</b>.",
            ii: "The imperfect indicative is <i>poterās</i>: “you (sg.) were able”.",
            fi: "The future is <i>poteris</i>: “you (sg.) will be able”."
          },
          clues: [
            { say: "The imperfect indicative of <i>possum</i> has <b>-erā-</b>.", eliminates: "ii" },
            { say: "The present subjunctive of <i>possum</i> has <b>ī</b>, not <b>ē</b>.", eliminates: "ps" }
          ],
          why: "<i>Posse</i> + <b>-s</b>: the imperfect subjunctive, “you (sg.)”." },
        { id: "c29-possum-12", type: "choice", shuffle: true, gap: true,
          prompt: "“He works so that he <u>can</u> learn.”" + GAP_PROMPT,
          words: [v("Labōrat", "labōrō", "he works"), UT(), inf("discere", "discō", "to learn"), T(P(sv("possit", "possum", "he can"), "."))],
          translation: "He works so that he <b>can</b> learn.",
          options: forms(["possit", "potest", "poterit", "posse"]), answer: "possit",
          whyNot: {
            "potest": "After <i>ut</i> of purpose the verb is subjunctive, not the fact <i>potest</i>.",
            "poterit": "<i>Poterit</i> is the future, a fact: “he will be able”.",
            "posse": "<i>Posse</i> is the infinitive. The clause needs a verb with a person."
          },
          clues: [
            { say: "The clause needs a verb with a person.", eliminates: "posse" },
            { say: "The future of <i>possum</i> has <b>-eri-</b>.", eliminates: "poterit" }
          ],
          why: "Purpose is <i>ut</i> with the subjunctive: <i>ut discere possit</i>. English “can” does not show the mood; Latin does." },
        { id: "c29-possum-13", type: "sentence", shuffle: true, prompt: MOOD_PROMPT,
          words: [v("Venīmus", "veniō", "we come"), UT(), pr("vōs", "acc", "tū", "you (pl.)"), inf("iuvāre", "iuvō", "to help"), T(P(sv("possīmus", "possum", "can"), "."))],
          translation: "We come so that <b>we can</b> help you (pl.).",
          options: moods(), answer: "subj",
          whyNot: {
            ind: "The indicative is <i>possumus</i>, with <b>u</b>.",
            imp: "An order speaks to “you”. This verb ends in <b>-mus</b>: “we”.",
            inf: "The infinitive here is <i>iuvāre</i>. This verb has a person."
          },
          clues: [
            { say: "The verb ends in <b>-mus</b>: it has a person.", eliminates: "inf" },
            { say: "The verb follows <i>ut</i> of purpose.", eliminates: "ind" }
          ],
          why: "<i>Possīmus</i> is the present subjunctive of <i>possum</i>: <i>ut</i> gives the purpose, and <i>iuvāre</i> completes the verb." },
        { id: "c29-possum-14", type: "sentence", shuffle: true, prompt: MOOD_PROMPT,
          words: [v("Manent", "(re)maneō", "they stay"), UT(), pr("tē", "acc", "tū", "you (sg.)"), T(inf("audīre", "audiō", "hear")), P(sv("possint", "possum", "they can"), ".")],
          translation: "They stay so that they can <b>hear</b> you (sg.).",
          options: moods(), answer: "inf",
          whyNot: {
            subj: "The subjunctive of the clause is <i>possint</i>. This word completes it.",
            ind: "An indicative has a person: <i>audiunt</i>, “they hear”.",
            imp: "The order is <i>audī</i>, “hear!”."
          },
          clues: [
            { say: "No personal ending stands on this word.", eliminates: "ind" },
            { say: "The verb with <i>ut</i> is <i>possint</i>.", eliminates: "subj" }
          ],
          why: "<i>Possum</i> needs an infinitive to complete it: <i>audīre possint</i>, “they can hear”. Only <i>possint</i> is subjunctive." }
      ]
    },
    /* ============================ FILE 8 ============================ */
    {
      id: "c29-might", n: 8, title: "So That He Might", notebook: "c29-impf-active-1",
      blurb: "A purpose after a past verb takes the imperfect.",
      briefing: [
        { mood: "wave",
          say: "A purpose clause keeps step with its main verb. <i>Labōrat ut discat</i>: “He works to learn.” <i>Labōrāvit ut disceret</i>: “He worked to learn.”" },
        { mood: "point", show: "recap",
          say: "After a <b>past</b> main verb the clause takes the <b>imperfect</b> subjunctive. English can say “might”: “so that he might learn”." },
        { mood: "think",
          say: "So read the main verb first. Present or future: <i>discat</i>. Imperfect, perfect or pluperfect: <i>disceret</i>." },
        { mood: "search", point: "notebook",
          say: "<i>Nē</i> keeps step too: <i>Discessit nē id audīret</i>, “He went away so as not to hear it.” The forms are in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "labōrat ut discat: he works to learn" },
          { k: "verb", text: "labōrāvit ut disceret: he worked to learn" },
          { k: "verb", text: "present or future: present subjunctive" },
          { k: "verb", text: "past main verb: imperfect subjunctive" },
          { k: "verb", text: "nē + imperfect: so that … might not" }
        ]
      },
      questions: [
        { id: "c29-might-1", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [v("Vēnērunt", "veniō", "they came"), UT(), n("amīcum", "acc", "amīcus"), T(P(vq("iuvārent", "iuvō", "help", "subjunctive"), "."))],
          translation: "They came <b>to help</b> a friend.",
          options: meanings([["to", "to help"], ["was", "they were helping"], ["had", "they had helped"], ["now", "they help"]]), answer: "to",
          whyNot: {
            was: "“They were helping” is <i>iuvābant</i>, the indicative, with <b>-bā-</b>.",
            had: "“They had helped” is <i>iūverant</i>, a fact.",
            now: "“They help” is <i>iuvant</i>."
          },
          clues: [
            { say: "No <b>-bā-</b> stands in this verb.", eliminates: "was" },
            { say: "<i>Iuvāre</i> is inside, so this is no present.", eliminates: "now" }
          ],
          why: "<i>Ut</i> with the subjunctive gives the purpose: “<b>to help</b>”. <i>Vēnērunt</i> is past, so the subjunctive is imperfect." },
        { id: "c29-might-2", type: "choice", shuffle: true,
          prompt: "<i>Mīsit librum ut legerem.</i> Why is <i>legerem</i> imperfect?",
          options: meanings([["past", "The main verb is past"], ["first", "The subject is “I”"], ["third", "It is third conjugation"], ["purpose", "Every purpose clause has it"]]), answer: "past",
          whyNot: {
            first: "The person changes only the ending: <i>legam</i> and <i>legerem</i> both say “I”.",
            third: "Every conjugation has both tenses: <i>legam</i> and <i>legerem</i>.",
            purpose: "After a present main verb the clause has the present: <i>Mittit librum ut legam</i>."
          },
          clues: [
            { say: "<i>Legam</i> would say “I” too.", eliminates: "first" },
            { say: "<i>Mittit librum ut legam</i> is a purpose too.", eliminates: "purpose" }
          ],
          why: "<i>Mīsit</i>, “he sent”, is past. After a past main verb a purpose clause takes the imperfect subjunctive: “so that I might read”." },
        { id: "c29-might-3", type: "choice", shuffle: true,
          prompt: "<i>… ut lūnam vidērent.</i> Which main verb fits?",
          options: forms(["Mānsērunt", "Manent", "Manēbunt", "Manēte"]), answer: "Mānsērunt",
          whyNot: {
            "Manent": "<i>Manent</i> is present. After it the clause would have <i>videant</i>.",
            "Manēbunt": "<i>Manēbunt</i> is future. After it the clause would have <i>videant</i>.",
            "Manēte": "<i>Manēte</i> is an order for now. After it the clause would have <i>videātis</i>."
          },
          clues: [
            { say: "<b>-bu-</b> marks the future.", eliminates: "Manēbunt" },
            { say: "An order speaks of now, not of the past.", eliminates: "Manēte" }
          ],
          why: "<i>Vidērent</i> is imperfect, so the main verb is past: “They stayed to see the moon.”" },
        { id: "c29-might-4", type: "choice", shuffle: true, gap: true,
          prompt: "“He worked <u>to learn</u> many things.”" + GAP_PROMPT,
          words: [v("Labōrāvit", "labōrō", "he worked"), UT(), pr("multa", "acc", "multus", "many things"), T(P(sv("disceret", "discō", "he might learn"), "."))],
          translation: "He worked <b>to learn</b> many things.",
          options: forms(["disceret", "discat", "discēbat", "discere"]), answer: "disceret",
          whyNot: {
            "discat": "<i>Discat</i> is the present subjunctive. It follows a present main verb, not <i>labōrāvit</i>.",
            "discēbat": "<i>Discēbat</i> is a fact: “he was learning”. A purpose needs the subjunctive.",
            "discere": "English says “to learn”, but Latin prose does not use the infinitive for a purpose."
          },
          clues: [
            { say: "The main verb, <i>labōrāvit</i>, is past.", eliminates: "discat" },
            { say: "The infinitive cannot tell a purpose.", eliminates: "discere" }
          ],
          why: "<i>Labōrāvit</i> is past, so the purpose takes the imperfect subjunctive: the infinitive of <i>discō</i> with <b>-t</b>." },
        { id: "c29-might-5", type: "choice", shuffle: true,
          prompt: "<i>Currit ut videat.</i> After <i>cucurrit</i>, which form replaces <i>videat</i>?",
          options: forms(["vidēret", "videat", "vidēbit", "vīdit"]), answer: "vidēret",
          whyNot: {
            "videat": "<i>Videat</i> is the present subjunctive. It stays only after a present or future main verb.",
            "vidēbit": "<i>Vidēbit</i> is the future indicative, a fact: “he will see”.",
            "vīdit": "<i>Vīdit</i> is the perfect indicative, a fact: “he saw”. A purpose needs the subjunctive."
          },
          clues: [
            { say: "<i>Cucurrit</i>, “he ran”, is past.", eliminates: "videat" },
            { say: "<b>-bi-</b> marks the future.", eliminates: "vidēbit" }
          ],
          why: "<i>Cucurrit ut vidēret</i>: “He ran to see.” The main verb moved into the past, and the subjunctive followed it." },
        { id: "c29-might-6", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Librōs", "acc", "liber"), v("dedit", "dō", "he gave"), UT(), T(n("puer", "nom", "puer")), P(sv("legeret", "legō", "might read"), ".")],
          translation: "He gave books so that <b>the boy</b> might read.",
          options: meanings([["nom", "Nominative singular"], ["acc", "Accusative singular"], ["voc", "Vocative singular"], ["gen", "Genitive singular"]]), answer: "nom",
          whyNot: {
            acc: "The accusative is <i>puerum</i>. The direct object of <i>dedit</i> is <i>librōs</i>.",
            voc: "No one is spoken to: no comma sets <i>puer</i> apart.",
            gen: "The genitive is <i>puerī</i>."
          },
          clues: [
            { say: "A second-declension genitive singular ends in <b>-ī</b>.", eliminates: "gen" },
            { say: "The accusative here would end in <b>-um</b>.", eliminates: "acc" }
          ],
          why: "The clause has its own subject: <i>puer</i> is the one who reads. “So that the boy might read.”" },
        { id: "c29-might-7", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [v("Discessit", "discēdō", "he went away"), NEP(), pr("id", "acc", "is", "it"), T(P(vq("audīret", "audiō", "hear", "subjunctive"), "."))],
          translation: "He went away so that he <b>might</b> not <b>hear</b> it.",
          options: meanings([["might", "he might hear"], ["was", "he was hearing"], ["now", "he hears"], ["had", "he had heard"]]), answer: "might",
          whyNot: {
            was: "“He was hearing” is <i>audiēbat</i>, the indicative, with <b>-iēbā-</b>.",
            now: "“He hears” is <i>audit</i>.",
            had: "“He had heard” is <i>audīverat</i>, a fact."
          },
          clues: [
            { say: "No <b>-iēbā-</b> stands in this verb.", eliminates: "was" },
            { say: "<i>Audīre</i> is inside, so this is no present.", eliminates: "now" }
          ],
          why: "<i>Nē</i> with the imperfect subjunctive, after the past <i>discessit</i>: “so that he <b>might</b> not <b>hear</b>”, “so as not to hear”." },
        { id: "c29-might-8", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [v("Surrēxērunt", "surgō", "they got up"), UT(), T(P(vq("audīrentur", "audiō", "hear", "passive subjunctive"), "."))],
          translation: "They got up <b>to be heard</b>.",
          options: meanings([["tobe", "to be heard"], ["to", "to hear"], ["were", "they were heard"], ["are", "they are heard"]]), answer: "tobe",
          whyNot: {
            to: "“To hear” would be active: <i>ut audīrent</i>. This verb ends in <b>-ntur</b>.",
            were: "“They were heard” is a fact: <i>audītī sunt</i>.",
            are: "“They are heard” is <i>audiuntur</i>, the present indicative."
          },
          clues: [
            { say: "<b>-ntur</b> is a passive ending.", eliminates: "to" },
            { say: "<i>Audīre</i> is inside, so this is no present.", eliminates: "are" }
          ],
          why: "<i>Audīre</i> + <b>-ntur</b>: the imperfect subjunctive passive after the past <i>surrēxērunt</i>. “So that they might be heard.”" },
        { id: "c29-might-9", type: "choice", shuffle: true,
          prompt: LATIN("He stayed so that he might see the king"),
          options: forms(["Mānsit ut rēgem vidēret", "Mānsit ut rēgem videat", "Mānsit ut rēgem vidēbat", "Mānsit rēgem vidēre"]), answer: "Mānsit ut rēgem vidēret",
          whyNot: {
            "Mānsit ut rēgem videat": "<i>Videat</i> is the present subjunctive: it follows a present main verb. <i>Mānsit</i> is past.",
            "Mānsit ut rēgem vidēbat": "After <i>ut</i> of purpose the verb is subjunctive, not the fact <i>vidēbat</i>.",
            "Mānsit rēgem vidēre": "Latin prose does not use the infinitive for a purpose."
          },
          clues: [
            { say: "The infinitive cannot tell a purpose.", eliminates: "Mānsit rēgem vidēre" },
            { say: "<b>-bā-</b> marks a plain fact in the past.", eliminates: "Mānsit ut rēgem vidēbat" }
          ],
          why: "“Stayed” is past and “might” shows the purpose: <i>ut</i> with the imperfect subjunctive, <i>vidēret</i>." },
        { id: "c29-might-10", type: "choice", shuffle: true, gap: true,
          prompt: "“They get up <u>to see</u> the stars.”" + GAP_PROMPT,
          words: [v("Surgunt", "surgō", "they get up"), UT(), n("sīdera", "acc", "sīdus"), T(P(sv("videant", "videō", "they may see"), "."))],
          translation: "They get up <b>to see</b> the stars.",
          options: forms(["videant", "vidērent", "vident", "vidēre"]), answer: "videant",
          whyNot: {
            "vidērent": "<i>Vidērent</i> is imperfect: it follows a past main verb. <i>Surgunt</i> is present.",
            "vident": "<i>Vident</i> is a fact: “they see”. A purpose needs the subjunctive.",
            "vidēre": "Latin prose does not use the infinitive for a purpose."
          },
          clues: [
            { say: "The main verb, <i>surgunt</i>, is present.", eliminates: "vidērent" },
            { say: "The infinitive cannot tell a purpose.", eliminates: "vidēre" }
          ],
          why: "Present main verb, present subjunctive: second conjugation with <b>ea</b>. The tense follows the main verb." },
        { id: "c29-might-11", type: "choice", shuffle: true, gap: true,
          prompt: "“He stayed so that he <u>could</u> see you (sg.).”" + GAP_PROMPT,
          words: [v("Mānsit", "(re)maneō", "he stayed"), UT(), pr("tē", "acc", "tū", "you (sg.)"), inf("vidēre", "videō", "to see"), T(P(sv("posset", "possum", "he could"), "."))],
          translation: "He stayed so that he <b>could</b> see you (sg.).",
          options: forms(["posset", "possit", "poterat", "posse"]), answer: "posset",
          whyNot: {
            "possit": "<i>Possit</i> is the present subjunctive: it follows a present main verb. <i>Mānsit</i> is past.",
            "poterat": "<i>Poterat</i> is a fact: “he was able”. After <i>ut</i> of purpose the verb is subjunctive.",
            "posse": "<i>Posse</i> is the infinitive. The clause needs a verb with a person."
          },
          clues: [
            { say: "The clause needs a verb with a person.", eliminates: "posse" },
            { say: "<b>-era-</b> marks a plain fact in the past.", eliminates: "poterat" }
          ],
          why: "Past main verb, imperfect subjunctive: the infinitive of <i>possum</i> with <b>-t</b>. English says “could”." },
        { id: "c29-might-12", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [v("Fūgērunt", "fugiō", "they fled"), UT(), pr("salvī", "nom", "salvus", "safe"), T(P(vq("essent", "sum", "be", "subjunctive"), "."))],
          translation: "They fled <b>to be</b> safe.",
          options: meanings([["to", "to be"], ["were", "they were"], ["are", "they are"], ["will", "they will be"]]), answer: "to",
          whyNot: {
            were: "“They were” is <i>erant</i>, the indicative.",
            are: "“They are” is <i>sunt</i>.",
            will: "“They will be” is <i>erunt</i>, the future."
          },
          clues: [
            { say: "The fact would be <i>erant</i>.", eliminates: "were" },
            { say: "The future of <i>sum</i> begins with <b>er-</b>.", eliminates: "will" }
          ],
          why: "<i>Esse</i> + <b>-nt</b> after the past <i>fūgērunt</i>: the purpose, “<b>to be</b> safe”, “so that they might be safe”." },
        { id: "c29-might-13", type: "sentence", shuffle: true, prompt: MOOD_PROMPT,
          words: [pr("Litterās", "acc", "littera", "a letter"), v("mīsit", "mittō", "he sent"), UT(), n("cīvēs", "acc", "cīvis"), T(P(sv("monēret", "moneō", "warn"), "."))],
          translation: "He sent a letter <b>to warn</b> the citizens.",
          options: moods(), answer: "subj",
          whyNot: {
            ind: "The indicative would be a fact: <i>monēbat</i> or <i>monuit</i>.",
            inf: "The infinitive is <i>monēre</i> alone. Here <b>-t</b> follows it.",
            imp: "The order is <i>monē</i>, “warn!”."
          },
          clues: [
            { say: "The word ends in <b>-t</b>: it has a person.", eliminates: "inf" },
            { say: "The verb follows <i>ut</i> of purpose.", eliminates: "ind" }
          ],
          why: "<i>Monēre</i> + <b>-t</b>: the imperfect subjunctive, after <i>ut</i> and the past <i>mīsit</i>. “So that he might warn.”" },
        { id: "c29-might-14", type: "choice", shuffle: true, gap: true,
          prompt: "“They ran <u>so as not to be caught</u>.”" + GAP_PROMPT,
          words: [v("Cucurrērunt", "currō", "they ran"), NEP(), T(P(spv("caperentur", "capiō", "they might be caught"), "."))],
          translation: "They ran <b>so as not to be caught</b>.",
          options: forms(["caperentur", "capiantur", "capiēbantur", "capī"]), answer: "caperentur",
          whyNot: {
            "capiantur": "<i>Capiantur</i> is the present subjunctive: it follows a present main verb.",
            "capiēbantur": "<i>Capiēbantur</i> is a fact: “they were being caught”.",
            "capī": "Latin prose does not use the infinitive for a purpose."
          },
          clues: [
            { say: "After <i>nē</i> the verb needs a person.", eliminates: "capī" },
            { say: "<b>-iēbā-</b> marks a plain fact in the past.", eliminates: "capiēbantur" }
          ],
          why: "Negative purpose after a past verb: <i>nē</i> and the imperfect subjunctive, <i>capere</i> + <b>-ntur</b>." }
      ]
    },
    /* ============================ FILE 9 ============================ */
    {
      id: "c29-result", n: 9, title: "So … That: Result", notebook: "c29-impf-active-2",
      blurb: "Tam, ita, sīc, tantus … ut: what comes of it.",
      briefing: [
        { mood: "wave",
          say: "A result clause tells what comes of something. <i>Tam fortis est ut hoc faciat</i>: “He is so brave that he does this.”" },
        { mood: "point", show: "recap",
          say: "It has <i>ut</i> and the subjunctive, like a purpose. But a <b>sign word</b> comes first: <i>tam</i>, <i>ita</i>, <i>sīc</i>, “so”, or <i>tantus</i>, “so great”." },
        { mood: "think",
          say: "<i>Tam</i> goes with an adjective or adverb, <i>sīc</i> mostly with a verb, <i>ita</i> with any of them. <i>Tantus</i> is an adjective and describes a noun." },
        { mood: "search", point: "notebook",
          say: "English says “so … that” and then a plain fact: “that he does”, “that he did”. The tense keeps step with the main verb. See the <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "tam fortis ut …: so brave that …" },
          { k: "verb", text: "ita, sīc + verb: so, in such a way" },
          { k: "verb", text: "tantus, -a, -um: so great" },
          { k: "verb", text: "sign word + ut + subjunctive: result" },
          { k: "verb", text: "past main verb: imperfect subjunctive" }
        ]
      },
      questions: [
        { id: "c29-result-1", type: "choice", shuffle: true,
          prompt: "<i>Tam fortis est ut hoc faciat.</i> What does the clause with <i>ut</i> tell?",
          options: meanings([["result", "What comes of it: a result"], ["purpose", "What he wants: a purpose"], ["when", "When he is brave"], ["order", "An order to him"]]), answer: "result",
          whyNot: {
            purpose: "A purpose has no sign word. Here <i>tam</i>, “so”, points to the clause.",
            when: "A time would be a word like <i>nunc</i> or <i>hodiē</i>.",
            order: "An order would be an imperative. <i>Faciat</i> follows <i>ut</i>."
          },
          clues: [
            { say: "No word of time stands in the sentence.", eliminates: "when" },
            { say: "<i>Tam</i>, “so”, stands before the adjective.", eliminates: "purpose" }
          ],
          why: "<i>Tam … ut</i>: “so … that”. The clause tells the result of his being so brave: “that he does this”." },
        { id: "c29-result-2", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [TAM("Tam"), n("doctus", "nom", "doctus"), v("erat", "sum", "he was"), UTR(), pr("omnia", "acc", "omnis", "everything"), T(P(vq("scīret", "sciō", "know", "subjunctive"), "."))],
          translation: "He was so learned that <b>he knew</b> everything.",
          options: meanings([["knew", "he knew"], ["to", "to know"], ["knows", "he knows"], ["let", "let him know"]]), answer: "knew",
          whyNot: {
            to: "“To know” would be a purpose. After <i>tam</i> the clause tells a result, a plain fact in English.",
            knows: "“He knows” would be the present, <i>sciat</i>, after a present main verb.",
            let: "“Let him know” would be a main verb. This verb follows <i>ut</i>."
          },
          clues: [
            { say: "The main verb, <i>erat</i>, is past.", eliminates: "knows" },
            { say: "<i>Tam</i> announces a result, not a purpose.", eliminates: "to" }
          ],
          why: "A result clause is subjunctive in Latin, but English states it as a fact: “so learned that <b>he knew</b> everything”." },
        { id: "c29-result-3", type: "choice", shuffle: true, gap: true,
          prompt: "“He lived <u>in such a way</u> that all loved him.”" + WORD_PROMPT,
          words: [T(SIC("Sīc")), v("vīxit", "vīvō", "he lived"), UTR(), n("omnēs", "nom", "omnis"), pr("eum", "acc", "is", "him"), P(sv("amārent", "amō", "loved"), ".")],
          translation: "He lived <b>in such a way</b> that all loved him.",
          options: forms(["Sīc", "Tam", "Tantus", "Nē"]), answer: "Sīc",
          whyNot: {
            "Tam": "<i>Tam</i>, “so”, goes with an adjective or adverb: <i>tam fortis</i>.",
            "Tantus": "<i>Tantus</i> is an adjective, “so great”. It needs a noun to describe.",
            "Nē": "<i>Nē</i> opens a negative purpose. It is no sign word."
          },
          clues: [
            { say: "A verb follows the gap: <i>vīxit</i>.", eliminates: "Tam" },
            { say: "The gap has no noun to describe.", eliminates: "Tantus" }
          ],
          why: "<i>Sīc</i>, “so, in such a way”, goes with a verb and announces the result: <i>Sīc vīxit ut …</i>" },
        { id: "c29-result-4", type: "choice", shuffle: true,
          prompt: "A result clause is coming. Which word signals it?",
          options: forms(["ita", "nē", "quam", "sed"]), answer: "ita",
          whyNot: {
            "nē": "<i>Nē</i> opens a negative purpose clause: “so that … not”.",
            "quam": "<i>Quam</i> says “than” or “how”. It does not announce a result.",
            "sed": "<i>Sed</i> is “but”: it joins two statements."
          },
          clues: [
            { say: "“Than” compares two things.", eliminates: "quam" },
            { say: "“But” only joins two statements.", eliminates: "sed" }
          ],
          why: "<i>Ita</i>, “so, thus”, is a sign word, like <i>tam</i>, <i>sīc</i> and <i>tantus</i>. After it <i>ut</i> brings the result." },
        { id: "c29-result-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The dinner was <u>so great</u> that all stayed.”" + WORD_PROMPT,
          words: [T(A(pr("Tanta", "nom", "tantus", "so great"), "cēna")), v("erat", "sum", "was"), n("cēna", "nom", "cēna"), UTR(), n("omnēs", "nom", "omnis"), P(sv("manērent", "(re)maneō", "stayed"), ".")],
          translation: "The dinner was <b>so great</b> that all stayed.",
          options: forms(["Tanta", "Tantus", "Tantum", "Tam"]), answer: "Tanta",
          whyNot: {
            "Tantus": "<i>Tantus</i> is masculine. <i>Cēna</i> is feminine.",
            "Tantum": "<i>Tantum</i> is neuter. <i>Cēna</i> is feminine.",
            "Tam": "<i>Tam</i>, “so”, goes with an adjective or adverb: <i>tam bona</i>. It cannot describe <i>cēna</i>."
          },
          clues: [
            { say: "<i>Tantus</i> goes with a masculine noun.", eliminates: "Tantus" },
            { say: "No adjective follows the gap for <i>tam</i> to go with.", eliminates: "Tam" }
          ],
          why: "<i>Tanta</i> agrees with <i>cēna</i>, the subject: nominative singular feminine. It is the sign word: “so great that …”." },
        { id: "c29-result-6", type: "choice", shuffle: true, gap: true,
          prompt: "“He is so brave that he <u>can</u> stay.”" + GAP_PROMPT,
          words: [TAM("Tam"), n("fortis", "nom", "fortis"), v("est", "sum", "he is"), UTR(), inf("manēre", "(re)maneō", "to stay"), T(P(sv("possit", "possum", "he can"), "."))],
          translation: "He is so brave that he <b>can</b> stay.",
          options: forms(["possit", "posset", "potest", "posse"]), answer: "possit",
          whyNot: {
            "posset": "<i>Posset</i> is imperfect: it follows a past main verb. <i>Est</i> is present.",
            "potest": "After a sign word and <i>ut</i> the verb is subjunctive, not the fact <i>potest</i>.",
            "posse": "<i>Posse</i> is the infinitive. The clause needs a verb with a person."
          },
          clues: [
            { say: "The clause needs a verb with a person.", eliminates: "posse" },
            { say: "The main verb, <i>est</i>, is present.", eliminates: "posset" }
          ],
          why: "<i>Tam … ut</i> with the subjunctive: a result. Present main verb, present subjunctive of <i>possum</i>." },
        { id: "c29-result-7", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [pr("Tanta", "acc", "tantus", "so much"), v("fēcit", "faciō", "he did"), UTR(), n("urbem", "acc", "urbs"), T(P(vq("servāret", "servō", "save", "subjunctive"), "."))],
          translation: "He did so much that <b>he saved</b> the city.",
          options: meanings([["saved", "he saved"], ["to", "to save"], ["saves", "he saves"], ["was", "he was saved"]]), answer: "saved",
          whyNot: {
            to: "“To save” would be a purpose. <i>Tanta</i> announces a result: what came of it.",
            saves: "“He saves” would be the present, <i>servet</i>, after a present main verb.",
            was: "“He was saved” would be passive: <i>servārētur</i>."
          },
          clues: [
            { say: "The verb ends in <b>-t</b>, not in <b>-tur</b>.", eliminates: "was" },
            { say: "The main verb, <i>fēcit</i>, is past.", eliminates: "saves" }
          ],
          why: "<i>Tanta … ut</i>: “such great things that”, or “so much that”. The result is a fact in English: “that <b>he saved</b> the city”." },
        { id: "c29-result-8", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [TAM("Tam"), x("bene", "bene", "well"), v("scrīpsit", "scrībō", "he wrote"), UTR(), T(P(vq("laudārētur", "laudō", "praise", "passive subjunctive"), "."))],
          translation: "He wrote so well that <b>he was praised</b>.",
          options: meanings([["was", "he was praised"], ["act", "he praised"], ["to", "to be praised"], ["is", "he is praised"]]), answer: "was",
          whyNot: {
            act: "“He praised” would be active: <i>laudāret</i>. This verb ends in <b>-tur</b>.",
            to: "“To be praised” would be a purpose. <i>Tam</i> announces a result.",
            is: "“He is praised” would be the present, <i>laudētur</i>, after a present main verb."
          },
          clues: [
            { say: "<b>-tur</b> is a passive ending.", eliminates: "act" },
            { say: "The main verb, <i>scrīpsit</i>, is past.", eliminates: "is" }
          ],
          why: "<i>Laudāre</i> + <b>-tur</b>: the imperfect subjunctive passive in a result clause. English states the fact: “that <b>he was praised</b>”." },
        { id: "c29-result-9", type: "choice", shuffle: true,
          prompt: LATIN("He is so good that all love him"),
          options: forms(["Tam bonus est ut omnēs eum ament", "Tam bonus est ut omnēs eum amant", "Tam bonus est nē omnēs eum ament", "Tam bonus est omnēs eum amāre"]), answer: "Tam bonus est ut omnēs eum ament",
          whyNot: {
            "Tam bonus est ut omnēs eum amant": "After the sign word and <i>ut</i> the result is in the subjunctive: <i>ament</i>, not <i>amant</i>.",
            "Tam bonus est nē omnēs eum ament": "<i>Nē</i> opens a negative purpose. A result clause opens with <i>ut</i>.",
            "Tam bonus est omnēs eum amāre": "A result clause needs <i>ut</i> and a verb with a person, not an infinitive."
          },
          clues: [
            { say: "<i>Nē</i> opens a negative purpose, not a result.", eliminates: "Tam bonus est nē omnēs eum ament" },
            { say: "The clause needs a verb with a person.", eliminates: "Tam bonus est omnēs eum amāre" }
          ],
          why: "<i>Tam … ut</i> with the subjunctive: first conjugation, <b>e</b> for <b>a</b>. English says “love”, a plain fact." },
        { id: "c29-result-10", type: "choice", shuffle: true, gap: true,
          prompt: "“He spoke in such a way that all <u>were silent</u>.”" + GAP_PROMPT,
          words: [SIC("Sīc"), v("dīxit", "dīcō", "he spoke"), UTR(), n("omnēs", "nom", "omnis"), T(P(sv("tacērent", "taceō", "were silent"), "."))],
          translation: "He spoke in such a way that all <b>were silent</b>.",
          options: forms(["tacērent", "taceant", "tacēbant", "tacēre"]), answer: "tacērent",
          whyNot: {
            "taceant": "<i>Taceant</i> is the present subjunctive: it follows a present main verb. <i>Dīxit</i> is past.",
            "tacēbant": "After a sign word and <i>ut</i> the verb is subjunctive, not the fact <i>tacēbant</i>.",
            "tacēre": "<i>Tacēre</i> is the infinitive. The clause needs a verb with a person."
          },
          clues: [
            { say: "The main verb, <i>dīxit</i>, is past.", eliminates: "taceant" },
            { say: "<b>-bā-</b> marks a plain fact in the past.", eliminates: "tacēbant" }
          ],
          why: "<i>Sīc … ut</i>: a result. Past main verb, so the imperfect subjunctive: the infinitive of <i>taceō</i> with <b>-nt</b>." },
        { id: "c29-result-11", type: "sentence", shuffle: true, prompt: MOOD_PROMPT,
          words: [ITA("Ita"), v("labōrat", "labōrō", "he works"), UTR(), n("omnēs", "nom", "omnis"), pr("eum", "acc", "is", "him"), T(P(sv("laudent", "laudō", "praise"), "."))],
          translation: "He works in such a way that all <b>praise</b> him.",
          options: moods(), answer: "subj",
          whyNot: {
            ind: "The indicative is <i>laudant</i>. After <i>ita … ut</i> the result is in the subjunctive.",
            imp: "An order speaks to “you”. This verb ends in <b>-nt</b>: “they”.",
            inf: "The infinitive is <i>laudāre</i>. This verb has a person."
          },
          clues: [
            { say: "The verb ends in <b>-nt</b>: it has a person.", eliminates: "inf" },
            { say: "First conjugation, yet the vowel is <b>e</b>.", eliminates: "ind" }
          ],
          why: "<i>Laudent</i> is the present subjunctive: <b>e</b> for <b>a</b>. Latin puts a result in the subjunctive; English says “praise”." },
        { id: "c29-result-12", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [ITA("Ita"), v("vīvit", "vīvō", "he lives"), UTR(), n("fēlīx", "nom", "fēlīx"), T(P(vq("sit", "sum", "be", "subjunctive"), "."))],
          translation: "He lives in such a way that <b>he is</b> happy.",
          options: meanings([["now", "he is"], ["to", "to be"], ["let", "let him be"], ["will", "he will be"]]), answer: "now",
          whyNot: {
            to: "“To be” would be a purpose. <i>Ita</i> announces a result: what comes of it.",
            let: "“Let him be” would be a main verb. Here <i>sit</i> follows <i>ut</i>.",
            will: "“He will be” is <i>erit</i>, the future."
          },
          clues: [
            { say: "The future of <i>sum</i> begins with <b>er-</b>.", eliminates: "will" },
            { say: "<i>Ita</i> announces a result, not a purpose.", eliminates: "to" }
          ],
          why: "<i>Ita … ut</i> with <i>sit</i>: a result. English states it as a fact: “that <b>he is</b> happy”." },
        { id: "c29-result-13", type: "choice", shuffle: true,
          prompt: "<i>… clārus erat ut omnēs eum audīrent.</i> Which word fits?",
          options: forms(["Tam", "Tantus", "Nē", "Quam"]), answer: "Tam",
          whyNot: {
            "Tantus": "<i>Tantus</i> is itself an adjective, “so great”. It does not go with <i>clārus</i>.",
            "Nē": "<i>Nē</i> opens a negative purpose. It is no sign word.",
            "Quam": "<i>Quam</i> says “than” or “how”. The clause with <i>ut</i> needs a sign word before it."
          },
          clues: [
            { say: "An adjective follows the gap already.", eliminates: "Tantus" },
            { say: "“Than” compares two things.", eliminates: "Quam" }
          ],
          why: "<i>Tam</i>, “so”, goes with an adjective: <i>tam clārus … ut</i>, “so famous that all heard him”." },
        { id: "c29-result-14", type: "sentence", shuffle: true, prompt: UT_PROMPT,
          words: [TAM("Tam"), x("bene", "bene", "well"), v("docet", "doceō", "he teaches"), T(UTQ()), n("omnēs", "nom", "omnis"), P(sv("discant", "discō", "learn"), ".")],
          translation: "He teaches so well <b>that</b> all learn.",
          options: uts(), answer: "res",
          whyNot: {
            purp: "“So that, to” gives a purpose. Here <i>tam</i> comes first and announces a result.",
            as: "<i>Ut</i> as “as, when” takes the indicative. <i>Discant</i> is subjunctive.",
            than: "“Than” is <i>quam</i>, after a comparative."
          },
          clues: [
            { say: "<i>Discant</i> is subjunctive.", eliminates: "as" },
            { say: "<i>Tam</i>, “so”, stands in the main clause.", eliminates: "purp" }
          ],
          why: "After the sign word <i>tam</i>, <i>ut</i> with the subjunctive is “<b>that</b>”: “so well that all learn”." }
      ]
    },
    /* ============================ FILE 10 ============================ */
    {
      id: "c29-not", n: 10, title: "Ut Nōn, Not Nē", notebook: "c29-impf-passive-1",
      blurb: "A result says “not” with ut nōn; a purpose with nē.",
      briefing: [
        { mood: "wave",
          say: "A purpose says “not” with <i>nē</i>: <i>Tacuit nē errāret</i>, “He was silent so as not to make a mistake.” It has no <i>ut</i> at all." },
        { mood: "point", show: "recap",
          say: "A result keeps its <i>ut</i> and adds a “not” word: <i>ut nōn</i>, <i>ut nēmō</i>, <i>ut nihil</i>, <i>ut numquam</i>." },
        { mood: "think",
          say: "<i>Tam fortis erat ut nihil timēret</i>: “He was so brave that he feared nothing.” The sign word and <i>ut</i> stay; only the “not” word is new." },
        { mood: "search", point: "notebook",
          say: "So <i>nē</i> alone tells you: a purpose. <i>Ut</i> with a “not” word after a sign word: a result. The forms are in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "purpose: nē, so that … not" },
          { k: "verb", text: "result: ut nōn, that … not" },
          { k: "verb", text: "ut nēmō: that no one" },
          { k: "verb", text: "ut nihil: that … nothing" },
          { k: "verb", text: "ut numquam: that … never" }
        ]
      },
      questions: [
        { id: "c29-not-1", type: "choice", shuffle: true,
          prompt: "<i>ut nōn</i>, <i>ut nēmō</i>, <i>ut nihil</i>: which clause do they open?",
          options: meanings([["result", "A result clause"], ["purpose", "A purpose clause"], ["main", "A jussive"], ["indirect", "An indirect statement"]]), answer: "result",
          whyNot: {
            purpose: "A purpose says “not” with <i>nē</i> and has no <i>ut</i> beside it.",
            main: "A jussive is a main verb: it has no <i>ut</i>.",
            indirect: "An indirect statement has an accusative and an infinitive, no <i>ut</i>."
          },
          clues: [
            { say: "A jussive stands in the main clause.", eliminates: "main" },
            { say: "A negative purpose opens with <i>nē</i>.", eliminates: "purpose" }
          ],
          why: "A result clause keeps <i>ut</i> and adds its “not” word: <i>ut nōn</i>, <i>ut nēmō</i>, <i>ut nihil</i>, <i>ut numquam</i>." },
        { id: "c29-not-2", type: "choice", shuffle: true, gap: true,
          prompt: "“He was so brave that he did <u>not</u> yield.”" + WORD_PROMPT,
          words: [TAM("Tam"), n("fortis", "nom", "fortis"), v("erat", "sum", "he was"), UTR(), T(NON()), P(sv("cēderet", "cēdō", "he yielded"), ".")],
          translation: "He was so brave that he did <b>not</b> yield.",
          options: forms(["nōn", "nē", "nihil", "nēmō"]), answer: "nōn",
          whyNot: {
            "nē": "<i>Nē</i> belongs to a purpose and stands without <i>ut</i>. A result says <i>ut … nōn</i>.",
            "nihil": "<i>Nihil</i> is “nothing”. The English says “not”.",
            "nēmō": "<i>Nēmō</i> is “no one”. The one who did not yield is “he”."
          },
          clues: [
            { say: "<i>Tam</i> and <i>ut</i> stand in the sentence: a result.", eliminates: "nē" },
            { say: "“No one” would be a new subject.", eliminates: "nēmō" }
          ],
          why: "After <i>tam … ut</i> the clause is a result, and a result says “not” with <i>nōn</i>." },
        { id: "c29-not-3", type: "choice", shuffle: true, gap: true,
          prompt: "“He was silent so as <u>not</u> to make a mistake.”" + WORD_PROMPT,
          words: [v("Tacuit", "taceō", "he was silent"), T(NEP()), P(sv("errāret", "errō", "he might make a mistake"), ".")],
          translation: "He was silent so as <b>not</b> to make a mistake.",
          options: forms(["nē", "ut nōn", "nōn", "ut"]), answer: "nē",
          whyNot: {
            "ut nōn": "<i>Ut … nōn</i> belongs to a result. A purpose says “not” with one word.",
            "nōn": "A clause needs its opener. <i>Nōn</i> alone does not open one.",
            "ut": "<i>Ut</i> alone would say he was silent in order to make a mistake."
          },
          clues: [
            { say: "No sign word stands before the gap: a purpose.", eliminates: "ut nōn" },
            { say: "The English says “not”.", eliminates: "ut" }
          ],
          why: "A negative purpose: <i>nē</i> and the subjunctive. <i>Tacuit</i> is past, so <i>errāret</i> is imperfect." },
        { id: "c29-not-4", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [TAM("Tam"), pr("beātus", "nom", "beātus", "happy"), v("erat", "sum", "he was"), UTR(), T(n("nihil", "acc", "nihil")), P(sv("cuperet", "cupiō", "he desired"), ".")],
          translation: "He was so happy that he desired <b>nothing</b>.",
          options: meanings([["acc", "Accusative"], ["nom", "Nominative"], ["abl", "Ablative"], ["dat", "Dative"]]), answer: "acc",
          whyNot: {
            nom: "The one who desires is “he”, in the <b>-t</b> of <i>cuperet</i>.",
            abl: "An ablative would tell how or with what. <i>Nihil</i> is what he desired.",
            dat: "A dative would be “to” or “for” someone."
          },
          clues: [
            { say: "The subject of <i>cuperet</i> is “he”.", eliminates: "nom" },
            { say: "No one receives anything here.", eliminates: "dat" }
          ],
          why: "<i>Nihil</i> is the direct object of <i>cuperet</i>, and the “not” word of the result: <i>ut nihil</i>, “that … nothing”." },
        { id: "c29-not-5", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [TAM("Tam"), n("dūrus", "nom", "dūrus"), v("est", "sum", "he is"), UTR(), T(n("nēmō", "nom", "nēmō")), P(sv("maneat", "(re)maneō", "stays"), ".")],
          translation: "He is so harsh that <b>no one</b> stays.",
          options: meanings([["nom", "Nominative"], ["acc", "Accusative"], ["dat", "Dative"], ["abl", "Ablative"]]), answer: "nom",
          whyNot: {
            acc: "The accusative is <i>nēminem</i>.",
            dat: "The dative is <i>nēminī</i>.",
            abl: "The ablative is <i>nūllō</i>."
          },
          clues: [
            { say: "The accusative would end in <b>-em</b>.", eliminates: "acc" },
            { say: "The dative would end in <b>-ī</b>.", eliminates: "dat" }
          ],
          why: "The result clause has its own subject: <i>nēmō</i> is the one who stays. <i>Ut nēmō</i>: “that no one”." },
        { id: "c29-not-6", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [TAM("Tam"), x("bene", "bene", "well"), v("dīxit", "dīcō", "he spoke"), UTR(), n("nēmō", "nom", "nēmō"), T(P(vq("rīdēret", "rīdeō", "laugh", "subjunctive"), "."))],
          translation: "He spoke so well that no one <b>laughed</b>.",
          options: meanings([["did", "laughed"], ["to", "to laugh"], ["does", "laughs"], ["had", "had laughed"]]), answer: "did",
          whyNot: {
            to: "“To laugh” would be a purpose. <i>Tam</i> announces a result.",
            does: "“Laughs” would be the present, <i>rīdeat</i>, after a present main verb.",
            had: "“Had laughed” would be a pluperfect: <i>rīserat</i>."
          },
          clues: [
            { say: "The main verb, <i>dīxit</i>, is past.", eliminates: "does" },
            { say: "<i>Tam</i> announces a result, not a purpose.", eliminates: "to" }
          ],
          why: "<i>Rīdēre</i> + <b>-t</b>: the imperfect subjunctive in a result. English states the fact: “that no one <b>laughed</b>”." },
        { id: "c29-not-7", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [SIC("Sīc"), v("vīvit", "vīvō", "he lives"), UTR(), x("numquam", "numquam", "never"), T(P(vq("culpētur", "culpō", "blame", "passive subjunctive"), "."))],
          translation: "He lives in such a way that he <b>is</b> never <b>blamed</b>.",
          options: meanings([["now", "he is blamed"], ["act", "he blames"], ["to", "to be blamed"], ["was", "he was blamed"]]), answer: "now",
          whyNot: {
            act: "“He blames” would be active: <i>culpet</i>. This verb ends in <b>-tur</b>.",
            to: "“To be blamed” would be a purpose. <i>Sīc</i> announces a result.",
            was: "“He was blamed” would be the imperfect, <i>culpārētur</i>, after a past main verb."
          },
          clues: [
            { say: "<b>-tur</b> is a passive ending.", eliminates: "act" },
            { say: "The main verb, <i>vīvit</i>, is present.", eliminates: "was" }
          ],
          why: "<i>Ut numquam</i>: “that … never”. <i>Culpētur</i> is the present subjunctive passive: <b>e</b> for <b>a</b>, then <b>-tur</b>." },
        { id: "c29-not-8", type: "choice", shuffle: true, gap: true,
          prompt: "“It is so small that it <u>is</u> not <u>found</u>.”" + GAP_PROMPT,
          words: [TAM("Tam"), pr("parva", "nom", "parvus", "small"), v("est", "sum", "it is"), UTR(), NON(), T(P(spv("inveniātur", "inveniō", "it is found"), "."))],
          translation: "It is so small that it <b>is</b> not <b>found</b>.",
          options: forms(["inveniātur", "invenīrētur", "invenītur", "invenīrī"]), answer: "inveniātur",
          whyNot: {
            "invenīrētur": "<i>Invenīrētur</i> is imperfect: it follows a past main verb. <i>Est</i> is present.",
            "invenītur": "After a sign word and <i>ut</i> the verb is subjunctive, not the fact <i>invenītur</i>.",
            "invenīrī": "<i>Invenīrī</i> is the passive infinitive. The clause needs a verb with a person."
          },
          clues: [
            { say: "The main verb, <i>est</i>, is present.", eliminates: "invenīrētur" },
            { say: "The clause needs a verb with a person.", eliminates: "invenīrī" }
          ],
          why: "<i>Tam … ut nōn</i>: a negative result. Present main verb, so the present subjunctive passive, with <b>ia</b>." },
        { id: "c29-not-9", type: "choice", shuffle: true,
          prompt: "How does a result clause say “that no one”?",
          options: forms(["ut nēmō", "nē", "ut nōn", "nē … quidem"]), answer: "ut nēmō",
          whyNot: {
            "nē": "<i>Nē</i> belongs to a purpose: “so that … not”.",
            "ut nōn": "<i>Ut nōn</i> is “that … not”. “No one” is another word.",
            "nē … quidem": "<i>Nē … quidem</i> is “not even”: it puts weight on one word."
          },
          clues: [
            { say: "A result clause keeps its <i>ut</i>.", eliminates: "nē" },
            { say: "“Not even” stresses one word.", eliminates: "nē … quidem" }
          ],
          why: "The result keeps <i>ut</i>, and “no one” is <i>nēmō</i>: <i>Tam dūrus est ut nēmō maneat</i>." },
        { id: "c29-not-10", type: "choice", shuffle: true,
          prompt: LATIN("He is so brave that he never flees"),
          options: forms(["Tam fortis est ut numquam fugiat", "Tam fortis est ut numquam fugit", "Tam fortis est nē fugiat", "Tam fortis est numquam fugere"]), answer: "Tam fortis est ut numquam fugiat",
          whyNot: {
            "Tam fortis est ut numquam fugit": "After the sign word and <i>ut</i> the result is in the subjunctive: <i>fugiat</i>, not <i>fugit</i>.",
            "Tam fortis est nē fugiat": "<i>Nē</i> gives a negative purpose. After <i>tam</i> comes a result: <i>ut numquam</i>.",
            "Tam fortis est numquam fugere": "A result clause needs <i>ut</i> and a verb with a person, not an infinitive."
          },
          clues: [
            { say: "<i>Nē</i> opens a negative purpose, not a result.", eliminates: "Tam fortis est nē fugiat" },
            { say: "The clause needs a verb with a person.", eliminates: "Tam fortis est numquam fugere" }
          ],
          why: "<i>Tam … ut numquam</i> with the subjunctive: an <b>-iō</b> verb takes <b>-ia-</b>. English says “flees”, a plain fact." },
        { id: "c29-not-11", type: "choice", shuffle: true,
          prompt: "Which sentence gives a <b>purpose</b>?",
          options: forms(["Fugit nē capiātur", "Tam celer est ut nōn capiātur", "Sīc fugit ut nōn capiātur", "Nōn capitur"]), answer: "Fugit nē capiātur",
          whyNot: {
            "Tam celer est ut nōn capiātur": "<i>Tam … ut nōn</i>: “so swift that he is not caught”. That is a result.",
            "Sīc fugit ut nōn capiātur": "<i>Sīc … ut nōn</i>: a result, what comes of his fleeing so.",
            "Nōn capitur": "“He is not caught” is a plain fact: it has no clause at all."
          },
          clues: [
            { say: "<i>Tam</i> announces a result.", eliminates: "Tam celer est ut nōn capiātur" },
            { say: "<i>Sīc</i> announces a result.", eliminates: "Sīc fugit ut nōn capiātur" }
          ],
          why: "<i>Nē</i> with the subjunctive and no sign word: “He flees so as not to be caught.” That is what he is after." },
        { id: "c29-not-12", type: "sentence", shuffle: true, prompt: UT_PROMPT,
          words: [A(pr("Tanta", "nom", "tantus", "so great"), "pāx"), v("est", "sum", "is"), n("pāx", "nom", "pāx"), T(UTQ()), n("nēmō", "nom", "nēmō"), P(sv("timeat", "timeō", "is afraid"), ".")],
          translation: "The peace is so great <b>that</b> no one is afraid.",
          options: uts(), answer: "res",
          whyNot: {
            purp: "A purpose has no sign word, and it would say “not” with <i>nē</i>.",
            as: "<i>Ut</i> as “as, when” takes the indicative. <i>Timeat</i> is subjunctive.",
            than: "“Than” is <i>quam</i>, after a comparative."
          },
          clues: [
            { say: "<i>Timeat</i> is subjunctive.", eliminates: "as" },
            { say: "<i>Tanta</i>, “so great”, stands in the main clause.", eliminates: "purp" }
          ],
          why: "<i>Tanta … ut nēmō</i>: “so great <b>that</b> no one”. The sign word and the “not” word both tell you: a result." },
        { id: "c29-not-13", type: "choice", shuffle: true,
          prompt: "<i>Tam bonus est ut nēmō discēdat.</i> After <i>erat</i>, which form replaces <i>discēdat</i>?",
          options: forms(["discēderet", "discēdat", "discēdet", "discessit"]), answer: "discēderet",
          whyNot: {
            "discēdat": "<i>Discēdat</i> is the present subjunctive. It stays only after a present or future main verb.",
            "discēdet": "<i>Discēdet</i> is the future indicative, a fact.",
            "discessit": "<i>Discessit</i> is the perfect indicative, a fact. The result stays in the subjunctive."
          },
          clues: [
            { say: "<i>Erat</i>, “he was”, is past.", eliminates: "discēdat" },
            { say: "The future has no whole infinitive inside.", eliminates: "discēdet" }
          ],
          why: "A result keeps step with its main verb too: <i>Tam bonus erat ut nēmō discēderet</i>, “so good that no one went away”." },
        { id: "c29-not-14", type: "choice", shuffle: true, gap: true,
          prompt: "“He speaks in such a way that no one <u>hears</u>.”" + GAP_PROMPT,
          words: [ITA("Ita"), v("dīcit", "dīcō", "he speaks"), UTR(), n("nēmō", "nom", "nēmō"), T(P(sv("audiat", "audiō", "hears"), "."))],
          translation: "He speaks in such a way that no one <b>hears</b>.",
          options: forms(["audiat", "audīret", "audit", "audīre"]), answer: "audiat",
          whyNot: {
            "audīret": "<i>Audīret</i> is imperfect: it follows a past main verb. <i>Dīcit</i> is present.",
            "audit": "After a sign word and <i>ut</i> the verb is subjunctive, not the fact <i>audit</i>.",
            "audīre": "<i>Audīre</i> is the infinitive. The clause needs a verb with a person."
          },
          clues: [
            { say: "The main verb, <i>dīcit</i>, is present.", eliminates: "audīret" },
            { say: "The clause needs a verb with a person.", eliminates: "audīre" }
          ],
          why: "<i>Ita … ut nēmō</i>: a result. Present main verb, so the present subjunctive: the fourth conjugation takes <b>-ia-</b>." }
      ]
    },
    /* ============================ FILE 11 ============================ */
    {
      id: "c29-which", n: 11, title: "Purpose or Result?", notebook: "c29-impf-active-1",
      blurb: "Ut and a subjunctive: what he is after, or what came of it?",
      briefing: [
        { mood: "wave",
          say: "Two clauses, one look: <i>ut</i> and a subjunctive. A purpose tells what someone is after. A result tells what came of it." },
        { mood: "point", show: "recap",
          say: "Three checks. A sign word, <i>tam</i>, <i>ita</i>, <i>sīc</i>, <i>tantus</i>: a result. <i>Nē</i>: a purpose. <i>Ut</i> with <i>nōn</i>, <i>nēmō</i>, <i>nihil</i>: a result." },
        { mood: "think",
          say: "English shows it too. A purpose: “to see”, “so that he might see”. A result: “so … that he saw”, a plain fact." },
        { mood: "search", point: "notebook",
          say: "And <i>ut</i> with an indicative is neither: it means “as” or “when”. <i>Ut dīxit, ita fēcit</i>: “As he said, so he did.” See the <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "sign word + ut: result" },
          { k: "verb", text: "ut alone + subjunctive: purpose" },
          { k: "verb", text: "nē: purpose; ut nōn: result" },
          { k: "verb", text: "purpose: to …, so that … might" },
          { k: "verb", text: "ut + indicative: as, when" }
        ]
      },
      questions: [
        { id: "c29-which-1", type: "choice", shuffle: true,
          prompt: "“He worked so well <u>that he learned much</u>.” What does the clause tell?",
          options: meanings([["result", "A result"], ["purpose", "A purpose"], ["order", "An order"], ["question", "A question"]]), answer: "result",
          whyNot: {
            purpose: "A purpose would be “to learn much”, “so that he might learn much”: what he was after.",
            order: "An order speaks to someone: “Learn much!”",
            question: "A question asks. This clause states what happened."
          },
          clues: [
            { say: "No one is spoken to.", eliminates: "order" },
            { say: "“So well” comes first and points to the clause.", eliminates: "purpose" }
          ],
          why: "“So … that” with a plain fact is a result: it tells what came of his working so well." },
        { id: "c29-which-2", type: "choice", shuffle: true,
          prompt: "<i>Tam bene labōrāvit ut multa disceret.</i> What makes the clause a result?",
          options: meanings([["sign", "The sign word tam"], ["tense", "The imperfect subjunctive"], ["ut", "The word ut"], ["obj", "The object multa"]]), answer: "sign",
          whyNot: {
            tense: "A purpose after a past verb has the imperfect subjunctive too.",
            ut: "<i>Ut</i> opens a purpose clause as well.",
            obj: "An object can stand in either clause."
          },
          clues: [
            { say: "<i>Labōrāvit ut multa disceret</i> is a purpose.", eliminates: "tense" },
            { say: "A purpose clause opens with <i>ut</i> too.", eliminates: "ut" }
          ],
          why: "Take <i>tam</i> away and it is a purpose: “He worked well to learn much.” With <i>tam</i> it is a result: “so well that he learned much”." },
        { id: "c29-which-3", type: "sentence", shuffle: true, prompt: USE_PROMPT,
          words: [n("Librum", "acc", "liber"), v("scrīpsit", "scrībō", "he wrote"), UT(), n("puerōs", "acc", "puer"), T(P(sv("docēret", "doceō", "teach"), "."))],
          translation: "He wrote a book <b>to teach</b> the boys.",
          options: uses(), answer: "purp",
          whyNot: {
            res: "A result needs a sign word, like <i>tam</i> or <i>sīc</i>, before <i>ut</i>. None stands here.",
            juss: "A jussive is the main verb. This verb follows <i>ut</i>.",
            fact: "A fact would be the indicative: <i>docēbat</i> or <i>docuit</i>."
          },
          clues: [
            { say: "The main verb is <i>scrīpsit</i>.", eliminates: "juss" },
            { say: "No sign word stands before <i>ut</i>.", eliminates: "res" }
          ],
          why: "<i>Ut</i> and the subjunctive with no sign word: the purpose of his writing. “<b>To teach</b>”, “so that he might teach”." },
        { id: "c29-which-4", type: "sentence", shuffle: true, prompt: USE_PROMPT,
          words: [ITA("Ita"), v("docuit", "doceō", "he taught"), UTR(), n("omnēs", "nom", "omnis"), T(P(sv("intellegerent", "intellegō", "understand"), "."))],
          translation: "He taught in such a way that all <b>understood</b>.",
          options: uses(), answer: "res",
          whyNot: {
            purp: "A purpose has no sign word. Here <i>ita</i> comes first and points to the clause.",
            juss: "A jussive is the main verb. This verb follows <i>ut</i>.",
            fact: "A fact would be the indicative: <i>intellegēbant</i>. Latin puts a result in the subjunctive."
          },
          clues: [
            { say: "The main verb is <i>docuit</i>.", eliminates: "juss" },
            { say: "<i>Ita</i> stands before <i>ut</i>.", eliminates: "purp" }
          ],
          why: "<i>Ita … ut</i> with the subjunctive: a result. English states it as a fact: “that all <b>understood</b>”." },
        { id: "c29-which-5", type: "sentence", shuffle: true, prompt: USE_PROMPT,
          words: [n("Puerī", "nom", "puer"), T(P(sv("surgant", "surgō", "get up"), "."))],
          translation: "<b>Let</b> the boys <b>get up</b>.",
          options: uses(), answer: "juss",
          whyNot: {
            purp: "A purpose clause follows <i>ut</i> or <i>nē</i>. This is the only verb of the sentence.",
            res: "A result clause follows a sign word and <i>ut</i>. Neither stands here.",
            fact: "The fact would be <i>surgunt</i>, “the boys get up”."
          },
          clues: [
            { say: "No <i>ut</i> stands in the sentence.", eliminates: "purp" },
            { say: "The fact would have <b>-u-</b>: <i>surgunt</i>.", eliminates: "fact" }
          ],
          why: "A subjunctive as the main verb is a jussive: “<b>Let</b> the boys <b>get up</b>.” Third conjugation: <b>a</b>." },
        { id: "c29-which-6", type: "sentence", shuffle: true, prompt: USE_PROMPT,
          words: [UTAS("Ut"), n("magister", "nom", "magister"), T(P(v("dīcit", "dīcō", "speak"), ",")), n("omnēs", "nom", "omnis"), P(v("tacent", "taceō", "are silent"), ".")],
          translation: "When the teacher <b>speaks</b>, all are silent.",
          options: uses(), answer: "fact",
          whyNot: {
            purp: "A purpose would have a subjunctive after <i>ut</i>: <i>dīcat</i>.",
            res: "A result needs a sign word and a subjunctive. <i>Dīcit</i> is indicative.",
            juss: "A jussive is a subjunctive as the main verb: <i>dīcat</i>, “let him speak”."
          },
          clues: [
            { say: "<i>Dīcit</i> is indicative: third conjugation with <b>-i-</b>.", eliminates: "purp" },
            { say: "No sign word stands in the sentence.", eliminates: "res" }
          ],
          why: "<i>Ut</i> with the indicative means “as” or “when”. <i>Dīcit</i> is a plain fact: “when the teacher <b>speaks</b>”." },
        { id: "c29-which-7", type: "sentence", shuffle: true, prompt: UT_PROMPT,
          words: [v("Tacent", "taceō", "they are silent"), T(UTQ()), P(sv("audiant", "audiō", "they may hear"), ".")],
          translation: "They are silent <b>so that</b> they may hear.",
          options: uts(), answer: "purp",
          whyNot: {
            res: "“That” of a result needs a sign word before it. None stands here.",
            as: "<i>Ut</i> as “as, when” takes the indicative. <i>Audiant</i> is subjunctive.",
            than: "“Than” is <i>quam</i>, after a comparative."
          },
          clues: [
            { say: "<i>Audiant</i> is subjunctive.", eliminates: "as" },
            { say: "No sign word stands before <i>ut</i>.", eliminates: "res" }
          ],
          why: "<i>Ut</i> with the subjunctive and no sign word gives a purpose: “<b>so that</b> they may hear”, “to hear”." },
        { id: "c29-which-8", type: "sentence", shuffle: true, prompt: UT_PROMPT,
          words: [T(UTQ("Ut")), P(v("dīxit", "dīcō", "he said"), ","), ITA("ita"), P(v("fēcit", "faciō", "he did"), ".")],
          translation: "<b>As</b> he said, so he did.",
          options: uts(), answer: "as",
          whyNot: {
            purp: "A purpose has a subjunctive after <i>ut</i>. <i>Dīxit</i> is indicative.",
            res: "A result has a subjunctive, and its sign word comes before <i>ut</i>.",
            than: "“Than” is <i>quam</i>, after a comparative."
          },
          clues: [
            { say: "<i>Dīxit</i> is indicative.", eliminates: "purp" },
            { say: "No comparative stands in the sentence.", eliminates: "than" }
          ],
          why: "<i>Ut</i> with the indicative: “<b>as</b>” or “when”. <i>Ut … ita</i>: “as … so”." },
        { id: "c29-which-9", type: "choice", shuffle: true, gap: true,
          prompt: "“When the stars <u>arise</u>, all go away.”" + GAP_PROMPT,
          words: [UTAS("Ut"), n("sīdera", "nom", "sīdus"), T(P(v("surgunt", "surgō", "arise"), ",")), n("omnēs", "nom", "omnis"), P(v("discēdunt", "discēdō", "go away"), ".")],
          translation: "When the stars <b>arise</b>, all go away.",
          options: forms(["surgunt", "surgant", "surgerent", "surgere"]), answer: "surgunt",
          whyNot: {
            "surgant": "<i>Surgant</i> is subjunctive. <i>Ut</i> with it would give a purpose, and the English says “when”.",
            "surgerent": "<i>Surgerent</i> is the imperfect subjunctive. <i>Ut</i> as “when” takes the indicative.",
            "surgere": "<i>Surgere</i> is the infinitive. The clause needs a verb with a person."
          },
          clues: [
            { say: "“When” tells a plain fact, not a purpose.", eliminates: "surgant" },
            { say: "The clause needs a verb with a person.", eliminates: "surgere" }
          ],
          why: "<i>Ut</i> with the indicative means “as” or “when”: a plain fact, so <i>surgunt</i>. No purpose and no result stands here." },
        { id: "c29-which-10", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [v("Cucurrit", "currō", "he ran"), UT(), n("nāvem", "acc", "nāvis"), T(P(vq("vidēret", "videō", "see", "subjunctive"), "."))],
          translation: "He ran <b>to see</b> the ship.",
          options: meanings([["to", "to see"], ["saw", "he saw"], ["sees", "he sees"], ["let", "let him see"]]), answer: "to",
          whyNot: {
            saw: "“That he saw” would be a result, and a result has a sign word before <i>ut</i>.",
            sees: "“He sees” is <i>videt</i>, the present indicative.",
            let: "“Let him see” would be a main verb. This verb follows <i>ut</i>."
          },
          clues: [
            { say: "No sign word stands before <i>ut</i>.", eliminates: "saw" },
            { say: "The main verb is <i>cucurrit</i>.", eliminates: "let" }
          ],
          why: "<i>Ut</i> with no sign word gives the purpose of his running: “<b>to see</b>”, “so that he might see”." },
        { id: "c29-which-11", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [TAM("Tam"), n("celer", "nom", "celer"), v("erat", "sum", "he was"), UTR(), n("nāvem", "acc", "nāvis"), T(P(vq("vidēret", "videō", "see", "subjunctive"), "."))],
          translation: "He was so swift that <b>he saw</b> the ship.",
          options: meanings([["saw", "he saw"], ["to", "to see"], ["sees", "he sees"], ["let", "let him see"]]), answer: "saw",
          whyNot: {
            to: "“To see” would be a purpose. <i>Tam</i> announces a result: what came of it.",
            sees: "“He sees” would be the present, <i>videat</i>, after a present main verb.",
            let: "“Let him see” would be a main verb. This verb follows <i>ut</i>."
          },
          clues: [
            { say: "<i>Tam</i> announces a result, not a purpose.", eliminates: "to" },
            { say: "The main verb, <i>erat</i>, is past.", eliminates: "sees" }
          ],
          why: "The same <i>ut … vidēret</i>, but <i>tam</i> comes first: a result. English states the fact: “that <b>he saw</b> the ship”." },
        { id: "c29-which-12", type: "sentence", shuffle: true, prompt: USE_PROMPT,
          words: [v("Tacent", "taceō", "they are silent"), NEP(), n("puerum", "acc", "puer"), T(P(sv("terreant", "terreō", "frighten"), "."))],
          translation: "They are silent so as not <b>to frighten</b> the boy.",
          options: uses(), answer: "purp",
          whyNot: {
            res: "A result says “not” with <i>ut … nōn</i> after a sign word. Here <i>nē</i> stands alone.",
            juss: "A jussive is the main verb. Here the main verb is <i>tacent</i>.",
            fact: "A fact would be the indicative: <i>terrent</i>."
          },
          clues: [
            { say: "The main verb is <i>tacent</i>.", eliminates: "juss" },
            { say: "No sign word and no <i>ut</i> stand here.", eliminates: "res" }
          ],
          why: "<i>Nē</i> with the subjunctive is a negative purpose: “so as not <b>to frighten</b>”, “so that they may not frighten”." },
        { id: "c29-which-13", type: "choice", shuffle: true,
          prompt: "What does a result clause have that a purpose clause lacks?",
          options: meanings([["sign", "A sign word before it"], ["ut", "The word ut"], ["subj", "A subjunctive verb"], ["tense", "A tense set by the main verb"]]), answer: "sign",
          whyNot: {
            ut: "Both open with <i>ut</i>. Only a negative purpose trades it for <i>nē</i>.",
            subj: "Both have a subjunctive verb.",
            tense: "Both keep step with the main verb: present or imperfect subjunctive."
          },
          clues: [
            { say: "<i>Manet ut videat</i> is a purpose.", eliminates: "ut" },
            { say: "A purpose after a past verb has the imperfect too.", eliminates: "tense" }
          ],
          why: "<i>Tam</i>, <i>ita</i>, <i>sīc</i> or <i>tantus</i> in the main clause announces a result. A purpose clause has no such word." },
        { id: "c29-which-14", type: "choice", shuffle: true,
          prompt: LATIN("He spoke so that all might hear"),
          options: forms(["Dīxit ut omnēs audīrent", "Sīc dīxit ut omnēs audīrent", "Dīxit ut omnēs audiunt", "Dīxit omnēs audīre"]), answer: "Dīxit ut omnēs audīrent",
          whyNot: {
            "Sīc dīxit ut omnēs audīrent": "With <i>sīc</i> it is a result: “He spoke in such a way that all heard.”",
            "Dīxit ut omnēs audiunt": "After <i>ut</i> of purpose the verb is subjunctive, and after a past verb imperfect.",
            "Dīxit omnēs audīre": "That is an indirect statement: “He said that all were hearing.”"
          },
          clues: [
            { say: "A sign word would announce a result.", eliminates: "Sīc dīxit ut omnēs audīrent" },
            { say: "An accusative and an infinitive report a statement.", eliminates: "Dīxit omnēs audīre" }
          ],
          why: "“So that … might” is a purpose: <i>ut</i> and the imperfect subjunctive after the past <i>dīxit</i>, with no sign word." }
      ]
    },
    /* ============================ FILE 12 ============================ */
    {
      id: "c29-words", n: 12, title: "Walls and Stars: New Words",
      blurb: "Moenia, sīdus, nāta, ōsculum; dignus, dūrus; condō, molliō.",
      briefing: [
        { mood: "wave",
          say: "Night on the <i>moenia</i>, the “walls of the city”, Detective. Each <i>sīdus</i> above is a “star” or a whole “constellation”." },
        { mood: "point",
          say: "A <i>nāta</i> is a “daughter”, an <i>ōsculum</i> a “kiss”. <i>Fātum</i> is “fate”, and <i>ingenium</i> one’s “nature” or “innate talent”." },
        { mood: "think", show: "recap",
          say: "<i>Dignus</i>, “worthy”, takes an ablative: <i>dignus laude</i>, “worthy of praise”. <i>Dūrus</i> is “hard, harsh”; <i>tantus</i>, “so great”." },
        { mood: "point",
          say: "Small words: <i>dēnique</i>, “at last”; <i>vērō</i>, “in truth”; <i>tamquam</i>, “as if”; <i>quidem</i>, “indeed”; <i>nē … quidem</i>, “not even”." },
        { mood: "search",
          say: "Six verbs: <i>condō</i>, “found, establish”; <i>contendō</i>, “strive; hasten”; <i>molliō</i>, “soften”; <i>pugnō</i>, “fight”; <i>respondeō</i>, “answer”; <i>surgō</i>, “get up”." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "moenia (city walls); sīdus (star)" },
          { k: "nom", text: "nāta (daughter); ōsculum (kiss)" },
          { k: "nom", text: "fātum (fate); ingenium (talent)" },
          { k: "nom", text: "dignus + abl. (worthy of); dūrus (hard)" },
          { k: "verb", text: "condō (found); contendō (strive; hasten)" },
          { k: "verb", text: "molliō (soften); respondeō (answer)" }
        ]
      },
      questions: [
        { id: "c29-words-1", type: "choice", shuffle: true,
          prompt: "Which word means “daughter”?",
          options: forms(["nāta", "māter", "soror", "uxor"]), answer: "nāta",
          whyNot: {
            "māter": "<i>Māter</i> is “mother”.",
            "soror": "<i>Soror</i> is “sister”.",
            "uxor": "<i>Uxor</i> is “wife”."
          },
          clues: [
            { say: "English “maternal” comes from <i>māter</i>.", eliminates: "māter" },
            { say: "English “sorority” comes from <i>soror</i>.", eliminates: "soror" }
          ],
          why: "<i>Nāta, nātae</i> is a “daughter”, like <i>fīlia</i>. English “native” is a cousin." },
        { id: "c29-words-2", type: "choice", shuffle: true,
          prompt: MEANS("moenia"),
          options: meanings([["walls", "walls of a city"], ["gates", "gates, entrances"], ["roads", "ways, roads, streets"], ["lands", "lands, countries"]]), answer: "walls",
          whyNot: {
            gates: "“Gates” are <i>portae</i>.",
            roads: "“Ways, roads” are <i>viae</i>.",
            lands: "“Lands” are <i>terrae</i>."
          },
          clues: [
            { say: "<i>Viae</i> are “roads”.", eliminates: "roads" },
            { say: "<i>Terrae</i> are “lands”.", eliminates: "lands" }
          ],
          why: "<i>Moenia, moenium</i> is always plural: the “walls of a city”." },
        { id: "c29-words-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The mother gives her daughter <u>a kiss</u>.”" + WORD_PROMPT,
          words: [n("Māter", "nom", "māter"), n("nātae", "dat", "nāta"), T(n("ōsculum", "acc", "ōsculum")), P(v("dat", "dō", "gives"), ".")],
          translation: "The mother gives her daughter <b>a kiss</b>.",
          options: forms(["ōsculum", "fātum", "ingenium", "sīdus"]), answer: "ōsculum",
          whyNot: {
            "fātum": "<i>Fātum</i> is “fate”.",
            "ingenium": "<i>Ingenium</i> is “nature” or “innate talent”.",
            "sīdus": "<i>Sīdus</i> is a “star” or “constellation”."
          },
          clues: [
            { say: "English “fate” comes from <i>fātum</i>.", eliminates: "fātum" },
            { say: "English “ingenious” comes from <i>ingenium</i>.", eliminates: "ingenium" }
          ],
          why: "<i>Ōsculum, ōsculī</i> is a “kiss”: here the direct object of <i>dat</i>." },
        { id: "c29-words-4", type: "choice", shuffle: true,
          prompt: MEANS("sīdus"),
          options: meanings([["star", "constellation, star"], ["moon", "moon"], ["sky", "sky, heaven"], ["evening", "evening, evening star"]]), answer: "star",
          whyNot: {
            moon: "“Moon” is <i>lūna</i>.",
            sky: "“Sky” is <i>caelum</i>.",
            evening: "“Evening”, and the evening star, is <i>vesper</i>."
          },
          clues: [
            { say: "<i>Lūna</i> is the “moon”.", eliminates: "moon" },
            { say: "<i>Vesper</i> is “evening”.", eliminates: "evening" }
          ],
          why: "<i>Sīdus, sīderis</i> is a “constellation” or a “star”. Its plural is <i>sīdera</i>." },
        { id: "c29-words-5", type: "choice", shuffle: true,
          prompt: "Which word means “fate”?",
          options: forms(["fātum", "fāma", "factum", "fortūna"]), answer: "fātum",
          whyNot: {
            "fāma": "<i>Fāma</i> is “rumor” or “fame”.",
            "factum": "<i>Factum</i> is a “deed”.",
            "fortūna": "<i>Fortūna</i> is “fortune” or “luck”."
          },
          clues: [
            { say: "English “fame” comes from <i>fāma</i>.", eliminates: "fāma" },
            { say: "English “fact” comes from <i>factum</i>.", eliminates: "factum" }
          ],
          why: "<i>Fātum, fātī</i> is “fate”. The English word comes straight from it." },
        { id: "c29-words-6", type: "choice", shuffle: true,
          prompt: MEANS("ingenium"),
          options: meanings([["talent", "nature, innate talent"], ["plan", "plan, advice"], ["judgment", "judgment, decision"], ["zeal", "eagerness, zeal, study"]]), answer: "talent",
          whyNot: {
            plan: "“Plan, advice” is <i>cōnsilium</i>.",
            judgment: "“Judgment” is <i>iūdicium</i>.",
            zeal: "“Eagerness, zeal, study” is <i>studium</i>."
          },
          clues: [
            { say: "<i>Cōnsilium</i> is a “plan”.", eliminates: "plan" },
            { say: "<i>Studium</i> is “zeal” or “study”.", eliminates: "zeal" }
          ],
          why: "<i>Ingenium, ingeniī</i> is one’s “nature” or “innate talent”. English “ingenious” comes from it." },
        { id: "c29-words-7", type: "choice", shuffle: true,
          prompt: "Which word means “worthy”?",
          options: forms(["dignus", "dūrus", "doctus", "dulcis"]), answer: "dignus",
          whyNot: {
            "dūrus": "<i>Dūrus</i> is “hard” or “harsh”.",
            "doctus": "<i>Doctus</i> is “learned”.",
            "dulcis": "<i>Dulcis</i> is “sweet”."
          },
          clues: [
            { say: "English “durable” comes from <i>dūrus</i>.", eliminates: "dūrus" },
            { say: "English “doctor” is a cousin of <i>doctus</i>.", eliminates: "doctus" }
          ],
          why: "<i>Dignus, digna, dignum</i> is “worthy”. It takes an ablative: <i>dignus laude</i>, “worthy of praise”." },
        { id: "c29-words-8", type: "choice", shuffle: true,
          prompt: MEANS("dūrus"),
          options: meanings([["hard", "hard, harsh"], ["sure", "sure, certain"], ["dear", "dear"], ["famous", "clear, bright; famous"]]), answer: "hard",
          whyNot: {
            sure: "“Sure, certain” is <i>certus</i>.",
            dear: "“Dear” is <i>cārus</i>.",
            famous: "“Clear, bright; famous” is <i>clārus</i>."
          },
          clues: [
            { say: "<i>Cārus</i> is “dear”.", eliminates: "dear" },
            { say: "<i>Clārus</i> is “famous”.", eliminates: "famous" }
          ],
          why: "<i>Dūrus, dūra, dūrum</i> is “hard” or “harsh”. English “durable” and “endure” come from it." },
        { id: "c29-words-9", type: "choice", shuffle: true,
          prompt: "Which word means “at last, finally”?",
          options: forms(["dēnique", "deinde", "semper", "numquam"]), answer: "dēnique",
          whyNot: {
            "deinde": "<i>Deinde</i> is “then, next”.",
            "semper": "<i>Semper</i> is “always”.",
            "numquam": "<i>Numquam</i> is “never”."
          },
          clues: [
            { say: "<i>Semper</i> is “always”.", eliminates: "semper" },
            { say: "<i>Numquam</i> is “never”.", eliminates: "numquam" }
          ],
          why: "<i>Dēnique</i> is “at last, finally”: it brings the last point of a list." },
        { id: "c29-words-10", type: "choice", shuffle: true,
          prompt: MEANS("vērō"),
          options: meanings([["truth", "in truth, indeed"], ["now", "now, at present"], ["then", "then, at that time"], ["often", "often"]]), answer: "truth",
          whyNot: {
            now: "“Now” is <i>nunc</i>.",
            then: "“Then” is <i>tum</i>.",
            often: "“Often” is <i>saepe</i>."
          },
          clues: [
            { say: "<i>Nunc</i> is “now”.", eliminates: "now" },
            { say: "<i>Tum</i> is “then”.", eliminates: "then" }
          ],
          why: "<i>Vērō</i> is “in truth, indeed”, and sometimes “however”. It comes from <i>vērus</i>, “true”." },
        { id: "c29-words-11", type: "choice", shuffle: true,
          prompt: "Which word means “as it were, as if”?",
          options: forms(["tamquam", "tam", "tantus", "vērō"]), answer: "tamquam",
          whyNot: {
            "tam": "<i>Tam</i> alone is “so”: <i>tam bonus</i>, “so good”.",
            "tantus": "<i>Tantus</i> is “so large, so great”.",
            "vērō": "<i>Vērō</i> is “in truth, indeed”."
          },
          clues: [
            { say: "<i>Tantus</i> is “so great”.", eliminates: "tantus" },
            { say: "<i>Vērō</i> is “in truth, indeed”.", eliminates: "vērō" }
          ],
          why: "<i>Tamquam</i> is “as it were, as if”: <i>Magister mihi tamquam pater est</i>, “The teacher is, as it were, a father to me.”" },
        { id: "c29-words-12", type: "choice", shuffle: true, gap: true,
          prompt: "“The king <u>founded</u> the city.”" + WORD_PROMPT,
          words: [n("Rēx", "nom", "rēx"), n("urbem", "acc", "urbs"), T(P(v("condidit", "condō", "founded"), "."))],
          translation: "The king <b>founded</b> the city.",
          options: forms(["condidit", "contendit", "respondit", "surrēxit"]), answer: "condidit",
          whyNot: {
            "contendit": "<i>Contendit</i> is “he strove” or “he hastened”.",
            "respondit": "<i>Respondit</i> is “he answered”.",
            "surrēxit": "<i>Surrēxit</i> is “he got up”."
          },
          clues: [
            { say: "English “respond” comes from <i>respondeō</i>.", eliminates: "respondit" },
            { say: "English “contend” comes from <i>contendō</i>.", eliminates: "contendit" }
          ],
          why: "<i>Condō, condere, condidī, conditum</i>: “put together, store”, and so “found, establish”." },
        { id: "c29-words-13", type: "choice", shuffle: true, gap: true,
          prompt: "“Words <u>soften</u> anger.”" + WORD_PROMPT,
          words: [n("Verba", "nom", "verbum"), pr("īram", "acc", "īra", "anger"), T(P(v("molliunt", "molliō", "soften"), "."))],
          translation: "Words <b>soften</b> anger.",
          options: forms(["molliunt", "pugnant", "respondent", "surgunt"]), answer: "molliunt",
          whyNot: {
            "pugnant": "<i>Pugnant</i> is “they fight”.",
            "respondent": "<i>Respondent</i> is “they answer”.",
            "surgunt": "<i>Surgunt</i> is “they get up”."
          },
          clues: [
            { say: "English “surge” comes from <i>surgō</i>.", eliminates: "surgunt" },
            { say: "English “pugnacious” comes from <i>pugnō</i>.", eliminates: "pugnant" }
          ],
          why: "<i>Molliō, mollīre</i>: “soften, make calm”. English “mollify” comes from it." },
        { id: "c29-words-14", type: "choice", shuffle: true, gap: true,
          prompt: "“The daughter <u>answers</u> her mother.”" + WORD_PROMPT,
          words: [n("Nāta", "nom", "nāta"), n("mātrī", "dat", "māter"), T(P(v("respondet", "respondeō", "answers"), "."))],
          translation: "The daughter <b>answers</b> her mother.",
          options: forms(["respondet", "contendit", "surgit", "pugnat"]), answer: "respondet",
          whyNot: {
            "contendit": "<i>Contendit</i> is “she strives” or “she hastens”.",
            "surgit": "<i>Surgit</i> is “she gets up”.",
            "pugnat": "<i>Pugnat</i> is “she fights”."
          },
          clues: [
            { say: "English “contend” comes from <i>contendō</i>.", eliminates: "contendit" },
            { say: "English “surge” comes from <i>surgō</i>.", eliminates: "surgit" }
          ],
          why: "<i>Respondeō, respondēre, respondī, respōnsum</i>: “answer”. The one answered stands in the dative: <i>mātrī</i>." }
      ]
    },
    /* ============================ FILE 13 ============================ */
    {
      id: "c29-final", n: 13, title: "Final Files: Chapter 29", notebook: "c29-impf-active-1",
      blurb: "The chapter, mixed.",
      briefing: [
        { mood: "wave",
          say: "The last file of chapter 29, Detective: a new tense of the subjunctive, and the clause that tells a result." },
        { mood: "point",
          say: "The imperfect subjunctive is the infinitive with an ending: <i>laudārem</i>, <i>monērēs</i>, <i>ageret</i>, <i>audīrēmur</i>. So are <i>essem</i> and <i>possem</i>." },
        { mood: "think", show: "recap",
          say: "A clause keeps step with its main verb. Present or future: <i>ut discat</i>. Past: <i>ut disceret</i>, “so that he might learn”." },
        { mood: "point", point: "notebook",
          say: "A sign word, <i>tam</i>, <i>ita</i>, <i>sīc</i>, <i>tantus</i>, announces a result: “so … that”. It says “not” with <i>ut nōn</i>. Your <b>Notebook</b> has the charts." },
        { mood: "search",
          say: "Let’s close the chapter." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "infinitive + ending: laudārem, agerem" },
          { k: "verb", text: "sim, sīs, sit; essem; possim; possem" },
          { k: "verb", text: "past main verb: imperfect subjunctive" },
          { k: "verb", text: "tam, ita, sīc, tantus + ut: result" },
          { k: "verb", text: "nē: purpose; ut nōn: result" }
        ]
      },
      questions: [
        { id: "c29-final-1", type: "choice", shuffle: true,
          prompt: BUILD("condō, condere", "we"),
          options: forms(["conderēmus", "condāmus", "condēbāmus", "condēmus"]), answer: "conderēmus",
          whyNot: {
            "condāmus": "<i>Condāmus</i> is the present subjunctive, with <b>-ā-</b>.",
            "condēbāmus": "<i>Condēbāmus</i> is the imperfect indicative, a fact: “we were founding”.",
            "condēmus": "<i>Condēmus</i> is the future: “we will found”."
          },
          clues: [
            { say: "<b>-bā-</b> marks a plain fact in the past.", eliminates: "condēbāmus" },
            { say: "The present subjunctive of the third conjugation has <b>-a-</b>.", eliminates: "condāmus" }
          ],
          why: "<i>Condere</i> + <b>-mus</b>: <i>conderēmus</i>. The infinitive stays whole, and <b>-mus</b> says “we”." },
        { id: "c29-final-2", type: "choice", shuffle: true,
          prompt: BUILDP("molliō, mollīre", "he / she / it"),
          options: forms(["mollīrētur", "molliātur", "molliēbātur", "molliētur"]), answer: "mollīrētur",
          whyNot: {
            "molliātur": "<i>Molliātur</i> is the present subjunctive passive, with <b>-ia-</b>.",
            "molliēbātur": "<i>Molliēbātur</i> is the imperfect indicative, a fact: “it was being softened”.",
            "molliētur": "<i>Molliētur</i> is the future: “it will be softened”."
          },
          clues: [
            { say: "<b>-ia-</b> marks the present subjunctive.", eliminates: "molliātur" },
            { say: "<b>-iēbā-</b> marks a plain fact in the past.", eliminates: "molliēbātur" }
          ],
          why: "<i>Mollīre</i> + <b>-tur</b>: <i>mollīrētur</i>. The whole infinitive, then the passive ending." },
        { id: "c29-final-3", type: "choice", shuffle: true, gap: true,
          prompt: "“At last the boy <u>gets up</u>.”" + WORD_PROMPT,
          words: [x("Dēnique", "dēnique", "at last"), n("puer", "nom", "puer"), T(P(v("surgit", "surgō", "gets up"), "."))],
          translation: "At last the boy <b>gets up</b>.",
          options: forms(["surgit", "pugnat", "respondet", "contendit"]), answer: "surgit",
          whyNot: {
            "pugnat": "<i>Pugnat</i> is “he fights”.",
            "respondet": "<i>Respondet</i> is “he answers”.",
            "contendit": "<i>Contendit</i> is “he strives” or “he hastens”."
          },
          clues: [
            { say: "<i>Pugnāre</i> is “to fight”.", eliminates: "pugnat" },
            { say: "<i>Respondēre</i> is “to answer”.", eliminates: "respondet" }
          ],
          why: "<i>Surgō, surgere, surrēxī, surrēctum</i>: “get up, arise”. <i>Surgit</i>: “he gets up”." },
        { id: "c29-final-4", type: "choice", shuffle: true,
          prompt: IMPFOF("respondeat"),
          options: forms(["respondēret", "respondēbat", "respondēbit", "respondet"]), answer: "respondēret",
          whyNot: {
            "respondēbat": "<i>Respondēbat</i> is the imperfect indicative, a fact: “he was answering”.",
            "respondēbit": "<i>Respondēbit</i> is the future: “he will answer”.",
            "respondet": "<i>Respondet</i> is the present indicative: “he answers”."
          },
          clues: [
            { say: "<b>-bā-</b> marks a plain fact in the past.", eliminates: "respondēbat" },
            { say: "<b>-bi-</b> marks the future.", eliminates: "respondēbit" }
          ],
          why: "<i>Respondēre</i> + <b>-t</b>. The present subjunctive was <i>respondeat</i>, with <b>-ea-</b>." },
        { id: "c29-final-5", type: "choice", shuffle: true,
          prompt: "Which word means “to fight”?",
          options: forms(["pugnāre", "surgere", "respondēre", "mollīre"]), answer: "pugnāre",
          whyNot: {
            "surgere": "<i>Surgere</i> is “to get up”.",
            "respondēre": "<i>Respondēre</i> is “to answer”.",
            "mollīre": "<i>Mollīre</i> is “to soften”."
          },
          clues: [
            { say: "English “respond” comes from <i>respondeō</i>.", eliminates: "respondēre" },
            { say: "English “surge” comes from <i>surgō</i>.", eliminates: "surgere" }
          ],
          why: "<i>Pugnō, pugnāre, pugnāvī, pugnātum</i>: “fight”. English “pugnacious” comes from it." },
        { id: "c29-final-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The daughters <u>hasten</u> to the walls.”" + WORD_PROMPT,
          words: [n("Nātae", "nom", "nāta"), x("ad", "ad", "to"), AFTER(n("moenia", "acc", "moenia"), "ad"), T(P(v("contendunt", "contendō", "hasten"), "."))],
          translation: "The daughters <b>hasten</b> to the walls.",
          options: forms(["contendunt", "condunt", "respondent", "surgunt"]), answer: "contendunt",
          whyNot: {
            "condunt": "<i>Condunt</i> is “they found” or “they store”.",
            "respondent": "<i>Respondent</i> is “they answer”.",
            "surgunt": "<i>Surgunt</i> is “they get up”."
          },
          clues: [
            { say: "English “respond” comes from <i>respondeō</i>.", eliminates: "respondent" },
            { say: "English “surge” comes from <i>surgō</i>.", eliminates: "surgunt" }
          ],
          why: "<i>Contendō, contendere</i>: “strive, struggle”, and toward a place “hasten”. English “contend” comes from it." },
        { id: "c29-final-7", type: "choice", shuffle: true,
          prompt: SAYS("Nē nāta quidem respondet"),
          options: meanings([["even", "Not even the daughter answers"], ["let", "Let the daughter not answer"], ["indeed", "The daughter certainly answers"], ["never", "The daughter never answers"]]), answer: "even",
          whyNot: {
            let: "A negative jussive has a subjunctive: <i>Nē nāta respondeat</i>.",
            indeed: "<i>Quidem</i> alone is “indeed, certainly”. With <i>nē</i> before it the pair says “not even”.",
            never: "“Never” is <i>numquam</i>."
          },
          clues: [
            { say: "<i>Respondet</i> is indicative: a fact.", eliminates: "let" },
            { say: "<i>Numquam</i> is “never”.", eliminates: "never" }
          ],
          why: "<i>Nē … quidem</i>: “not even”. The word that matters stands between the two: <i>nē nāta quidem</i>." },
        { id: "c29-final-8", type: "choice", shuffle: true,
          prompt: MEANS("quidem"),
          options: meanings([["indeed", "indeed, certainly"], ["certain", "a certain one or thing"], ["also", "also, too"], ["because", "because"]]), answer: "indeed",
          whyNot: {
            certain: "“A certain one or thing” is <i>quīdam</i>.",
            also: "“Also, too” is <i>quoque</i>.",
            because: "“Because” is <i>quod</i>."
          },
          clues: [
            { say: "<i>Quoque</i> is “also”.", eliminates: "also" },
            { say: "<i>Quod</i> is “because”.", eliminates: "because" }
          ],
          why: "<i>Quidem</i> is “indeed, certainly, at least”. It follows the word it stresses, and <i>nē … quidem</i> is “not even”." },
        { id: "c29-final-9", type: "choice", shuffle: true,
          prompt: LATIN("so … as"),
          options: forms(["tam … quam", "tam … ut", "nē … quidem", "tamquam"]), answer: "tam … quam",
          whyNot: {
            "tam … ut": "<i>Tam … ut</i> is “so … that”: it brings a result clause.",
            "nē … quidem": "<i>Nē … quidem</i> is “not even”.",
            "tamquam": "<i>Tamquam</i>, one word, is “as it were, as if”."
          },
          clues: [
            { say: "A result clause follows <i>ut</i>.", eliminates: "tam … ut" },
            { say: "“Not even” has <i>nē</i> in it.", eliminates: "nē … quidem" }
          ],
          why: "<i>Tam … quam</i>: “so … as”. <i>Nihil est tam dulce quam lībertās</i>: “Nothing is so sweet as freedom.”" },
        { id: "c29-final-10", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [sv("Sīmus", "sum", "let us be"), T(pr("laude", "abl", "laus", "praise")), P(pr("dignī", "nom", "dignus", "worthy of"), ".")],
          translation: "Let us be worthy <b>of praise</b>.",
          options: meanings([["abl", "Ablative"], ["gen", "Genitive"], ["dat", "Dative"], ["acc", "Accusative"]]), answer: "abl",
          whyNot: {
            gen: "English says “of praise”, but <i>dignus</i> takes the ablative. The genitive is <i>laudis</i>.",
            dat: "The dative is <i>laudī</i>.",
            acc: "The accusative is <i>laudem</i>."
          },
          clues: [
            { say: "The accusative would end in <b>-em</b>.", eliminates: "acc" },
            { say: "The dative would end in <b>-ī</b>.", eliminates: "dat" }
          ],
          why: "<i>Dignus</i> takes an ablative: <i>laude dignī</i>, “worthy of praise”. <i>Sīmus</i> is a jussive: “let us be”." },
        { id: "c29-final-11", type: "choice", shuffle: true, gap: true,
          prompt: "“He founded a city <u>to save</u> the citizens.”" + GAP_PROMPT,
          words: [n("Urbem", "acc", "urbs"), v("condidit", "condō", "he founded"), UT(), n("cīvēs", "acc", "cīvis"), T(P(sv("servāret", "servō", "he might save"), "."))],
          translation: "He founded a city <b>to save</b> the citizens.",
          options: forms(["servāret", "servet", "servābat", "servāre"]), answer: "servāret",
          whyNot: {
            "servet": "<i>Servet</i> is the present subjunctive: it follows a present main verb. <i>Condidit</i> is past.",
            "servābat": "<i>Servābat</i> is a fact: “he was saving”. A purpose needs the subjunctive.",
            "servāre": "English says “to save”, but Latin prose does not use the infinitive for a purpose."
          },
          clues: [
            { say: "The main verb, <i>condidit</i>, is past.", eliminates: "servet" },
            { say: "The infinitive cannot tell a purpose.", eliminates: "servāre" }
          ],
          why: "Past main verb, so the purpose takes the imperfect subjunctive: the infinitive of <i>servō</i> with <b>-t</b>." },
        { id: "c29-final-12", type: "sentence", shuffle: true, prompt: USE_PROMPT,
          words: [A(pr("Tanta", "nom", "tantus", "so great"), "īra"), v("erat", "sum", "was"), pr("īra", "nom", "īra", "anger"), UTR(), n("nēmō", "nom", "nēmō"), T(P(sv("respondēret", "respondeō", "answer"), "."))],
          translation: "The anger was so great that no one <b>answered</b>.",
          options: uses(), answer: "res",
          whyNot: {
            purp: "A purpose has no sign word, and it says “not” with <i>nē</i>, not with <i>ut nēmō</i>.",
            juss: "A jussive is the main verb. This verb follows <i>ut</i>.",
            fact: "A fact would be the indicative: <i>respondēbat</i>. Latin puts a result in the subjunctive."
          },
          clues: [
            { say: "The main verb is <i>erat</i>.", eliminates: "juss" },
            { say: "<i>Tanta</i> stands before <i>ut</i>.", eliminates: "purp" }
          ],
          why: "<i>Tanta … ut nēmō</i>: the sign word and the “not” word both tell you. A result: “that no one <b>answered</b>”." },
        { id: "c29-final-13", type: "choice", shuffle: true, gap: true,
          prompt: "“He was so hardy that he <u>could</u> stay.”" + GAP_PROMPT,
          words: [TAM("Tam"), pr("dūrus", "nom", "dūrus", "hardy"), v("erat", "sum", "he was"), UTR(), inf("manēre", "(re)maneō", "to stay"), T(P(sv("posset", "possum", "he could"), "."))],
          translation: "He was so hardy that he <b>could</b> stay.",
          options: forms(["posset", "possit", "poterat", "possent"]), answer: "posset",
          whyNot: {
            "possit": "<i>Possit</i> is the present subjunctive: it follows a present main verb. <i>Erat</i> is past.",
            "poterat": "After a sign word and <i>ut</i> the verb is subjunctive, not the fact <i>poterat</i>.",
            "possent": "<i>Possent</i> says “they”. The one who could stay is “he”."
          },
          clues: [
            { say: "The main verb, <i>erat</i>, is past.", eliminates: "possit" },
            { say: "The subject is one person: “he”.", eliminates: "possent" }
          ],
          why: "<i>Tam … ut</i>: a result. Past main verb, so the imperfect subjunctive of <i>possum</i>: its infinitive with <b>-t</b>." },
        { id: "c29-final-14", type: "sentence", shuffle: true, prompt: USE_PROMPT,
          words: [x("Dēnique", "dēnique", "at last"), T(P(sv("respondeāmus", "respondeō", "answer"), "."))],
          translation: "At last, <b>let us answer</b>.",
          options: uses(), answer: "juss",
          whyNot: {
            purp: "A purpose clause follows <i>ut</i> or <i>nē</i>. This is the only verb of the sentence.",
            res: "A result clause follows a sign word and <i>ut</i>. Neither stands here.",
            fact: "The fact would be <i>respondēmus</i>, “we answer”."
          },
          clues: [
            { say: "No <i>ut</i> stands in the sentence.", eliminates: "purp" },
            { say: "The fact would have <b>-ē-</b> alone: <i>respondēmus</i>.", eliminates: "fact" }
          ],
          why: "A subjunctive as the main verb is a jussive: “<b>let us answer</b>”. Second conjugation: <b>ea</b>." }
      ]
    }
  ];

  /* ------------------------------------------------------------------ export */
  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["29"] = {
    chapter: 29,
    grade: 9,
    title: "Might, so … that: <i>laudāret</i>, <i>tam … ut</i>",
    bookTitle: "Imperfect Subjunctive; Present and Imperfect Subjunctive of Sum and Possum; Result Clauses",
    method: [
      { title: "An infinitive?", text: "An infinitive with an ending is the imperfect subjunctive: laudāre + t, laudāret; esse + t, esset." },
      { title: "Past main verb?", text: "After a past verb the clause has the imperfect: vēnit ut iuvāret, he came to help, so that he might help." },
      { title: "A sign word?", text: "Tam, ita, sīc or tantus before ut tells a result: so … that. A result says “not” with nōn, never nē." }
    ],
    wordList: {
      intro: "Every Latin word of chapter 29, and every older word that the sentences and questions of these case files use, with its full dictionary entry.",
      groups: [
        { title: "Chapter 29: nouns", items: [
          { la: "fātum, fātī", note: "n.", en: "fate; death" },
          { la: "ingenium, ingeniī", note: "n.", en: "nature, innate talent" },
          { la: "moenia, moenium", note: "n.", en: "(pl.) walls of a city" },
          { la: "nāta, nātae", note: "f.", en: "daughter" },
          { la: "ōsculum, ōsculī", note: "n.", en: "kiss" },
          { la: "sīdus, sīderis", note: "n.", en: "constellation, star" }
        ] },
        { title: "Chapter 29: describing words (adjectives)", items: [
          { la: "dignus, digna, dignum (+ abl.)", en: "worthy, worthy (of)" },
          { la: "dūrus, dūra, dūrum", en: "hard, harsh, rough, stern, unfeeling, hardy, difficult" },
          { la: "tantus, tanta, tantum", en: "so large, so great, of such a size" }
        ] },
        { title: "Chapter 29: other words", items: [
          { la: "dēnique", en: "at last, finally, lastly" },
          { la: "ita", en: "so, thus" },
          { la: "quidem", en: "indeed, certainly, at least, even" },
          { la: "nē... quidem", en: "not... even" },
          { la: "sīc", en: "so, thus" },
          { la: "tam", en: "so, to such a degree" },
          { la: "tamquam", en: "as it were, as if, so to speak" },
          { la: "tam... quam", en: "so... as" },
          { la: "vērō", en: "in truth, indeed, to be sure, however" }
        ] },
        { title: "Chapter 29: verbs (principal parts)", items: [
          { la: "condō, condere, condidī, conditum", en: "to put together, to put into, to store; to found, to establish" },
          { la: "contendō, contendere, contendī, contentum", en: "to strive, to struggle, to contend; to hasten" },
          { la: "molliō, mollīre, mollīvī, mollītum", en: "to soften; to make calm" },
          { la: "pugnō, pugnāre, pugnāvī, pugnātum", en: "to fight" },
          { la: "respondeō, respondēre, respondī, respōnsum", en: "to answer" },
          { la: "surgō, surgere, surrēxī, surrēctum", en: "to get up, to arise" }
        ] },
        { title: "Older nouns (first declension)", items: [
          { la: "cēna, cēnae", note: "f.", en: "dinner" },
          { la: "fāma, fāmae", note: "f.", en: "rumor, report; fame, reputation" },
          { la: "fīlia, fīliae", note: "f.", en: "daughter" },
          { la: "fortūna, fortūnae", note: "f.", en: "fortune, luck" },
          { la: "īra, īrae", note: "f.", en: "anger" },
          { la: "littera, litterae", note: "f.", en: "a letter of the alphabet" },
          { la: "litterae, litterārum", note: "f. (pl.)", en: "a letter (one that is written and sent); literature" },
          { la: "lūna, lūnae", note: "f.", en: "moon" },
          { la: "porta, portae", note: "f.", en: "gate, entrance, door" },
          { la: "terra, terrae", note: "f.", en: "earth, ground, land, country" },
          { la: "via, viae", note: "f.", en: "way, road, street" }
        ] },
        { title: "Older nouns (second declension)", items: [
          { la: "amīcus, amīcī (m.), and amīca, amīcae (f.)", en: "friend" },
          { la: "caelum, caelī", note: "n.", en: "sky, heaven" },
          { la: "cōnsilium, cōnsiliī", note: "n.", en: "plan, purpose, counsel, advice, judgment, wisdom" },
          { la: "iūdicium, iūdiciī", note: "n.", en: "judgment, decision, opinion; trial" },
          { la: "liber, librī", note: "m.", en: "book (not <i>līber</i>, “free”)" },
          { la: "magister, magistrī (m.); magistra, magistrae (f.)", en: "teacher" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" },
          { la: "studium, studiī", note: "n.", en: "eagerness, zeal, pursuit, study" },
          { la: "verbum, verbī", note: "n.", en: "word" }
        ] },
        { title: "Older nouns (third declension)", items: [
          { la: "cīvis, cīvis", note: "m./f.", en: "citizen" },
          { la: "laus, laudis", note: "f.", en: "praise, glory, fame" },
          { la: "lībertās, lībertātis", note: "f.", en: "liberty" },
          { la: "māter, mātris", note: "f.", en: "mother" },
          { la: "nāvis, nāvis", note: "f.", en: "ship, boat" },
          { la: "nēmō, nūllīus, nēminī, nēminem, nūllō, (or) nūllā", note: "m./f.", en: "no one, nobody (“of no one” and “from no one” are borrowed from <i>nūllus</i>)" },
          { la: "pater, patris", note: "m.", en: "father" },
          { la: "pāx, pācis", note: "f.", en: "peace" },
          { la: "rēx, rēgis", note: "m.", en: "king" },
          { la: "soror, sorōris", note: "f.", en: "sister" },
          { la: "urbs, urbis", note: "f.", en: "city" },
          { la: "uxor, uxōris", note: "f.", en: "wife" },
          { la: "vesper, vesperis (or vesperī)", note: "m.", en: "evening, evening star" }
        ] },
        { title: "Older nouns (not declined)", items: [
          { la: "nihil", note: "n.", en: "nothing" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "beātus, beāta, beātum", en: "happy, fortunate, blessed" },
          { la: "bonus, bona, bonum", en: "good, kind" },
          { la: "cārus, cāra, cārum", en: "dear (with a dative: <i>cārus mihi</i>, dear to me)" },
          { la: "celer, celeris, celere", en: "swift, quick, rapid" },
          { la: "certus, certa, certum", en: "definite, sure, certain, reliable" },
          { la: "clārus, clāra, clārum", en: "clear, bright; renowned, famous, illustrious, distinguished" },
          { la: "doctus, docta, doctum", en: "taught, learned, skilled" },
          { la: "dulcis, dulce", en: "sweet; pleasant, agreeable" },
          { la: "fēlīx, (gen.) fēlīcis", en: "lucky, fortunate, happy" },
          { la: "fortis, forte", en: "strong, brave" },
          { la: "multus, multa, multum", en: "much, many (<i>multa</i>: many things, much)" },
          { la: "omnis, omne", en: "every, all" },
          { la: "parvus, parva, parvum", en: "small, little" },
          { la: "salvus, salva, salvum", en: "safe, sound" },
          { la: "vērus, vēra, vērum", en: "true, real, proper" }
        ] },
        { title: "Older pronouns", items: [
          { la: "ego, meī", en: "I (<i>mē</i>, me; more than one: <i>nōs</i>, we)" },
          { la: "is, ea, id", en: "this, that; he, she, it (“his, her, its”: <i>eius</i>; “their”: <i>eōrum</i>, <i>eārum</i>)" },
          { la: "quī, quae, quod", en: "who, which, what, that" },
          { la: "quīdam, quaedam, quiddam (pron.); or quoddam (adj.)", en: "a certain one or thing, someone, something (indef. pron. and adj.); a certain, some (adj.)" },
          { la: "tū, tuī", en: "you (more than one: <i>vōs</i>)" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "(re)maneō, (re)manēre, (re)mānsī, (re)mānsum", en: "to remain, to stay, to abide, to continue" },
          { la: "accipiō, accipere, accēpī, acceptum", en: "to take (to oneself), to receive, to accept" },
          { la: "agō, agere, ēgī, āctum", en: "to drive, to lead, to do, to act; to pass, to spend (life or time)" },
          { la: "amō, amāre, amāvī, amātum", en: "to love, to like" },
          { la: "audiō, audīre, audīvī, audītum", en: "to hear, to listen to" },
          { la: "capiō, capere, cēpī, captum", en: "to take, to capture, to seize, to get" },
          { la: "cēdō, cēdere, cessī, cessum", en: "to go, to withdraw, to yield to, to grant, to submit" },
          { la: "cōgitō, cōgitāre, cōgitāvī, cōgitātum", en: "to think, to ponder, to consider, to plan" },
          { la: "culpō, culpāre, culpāvī, culpātum", en: "to blame, to censure" },
          { la: "cupiō, cupere, cupīvī, cupītum", en: "to desire, to wish, to long for" },
          { la: "currō, currere, cucurrī, cursum", en: "to run, to rush, to move quickly" },
          { la: "dīcō, dīcere, dīxī, dictum", en: "to say, to tell, to speak; to name, to call" },
          { la: "discēdō, discēdere, discessī, discessum", en: "to go away, to depart" },
          { la: "discō, discere, didicī", en: "to learn (only three principal parts)" },
          { la: "dō, dare, dedī, datum", en: "to give, to offer" },
          { la: "doceō, docēre, docuī, doctum", en: "to teach" },
          { la: "dūcō, dūcere, dūxī, ductum", en: "to lead; to consider, to regard; to prolong" },
          { la: "errō, errāre, errāvī, errātum", en: "to wander; to err, to go astray, to make a mistake" },
          { la: "faciō, facere, fēcī, factum", en: "to make, to do, to accomplish" },
          { la: "fugiō, fugere, fūgī, fugitūrum", en: "to flee, to hurry away; to escape, to go into exile; to avoid, to shun" },
          { la: "habeō, habēre, habuī, habitum", en: "to have, to hold, to possess; to consider, to regard" },
          { la: "intellegō, intellegere, intellēxī, intellēctum", en: "to understand" },
          { la: "inveniō, invenīre, invēnī, inventum", en: "to come upon, to find, to discover" },
          { la: "iuvō, iuvāre, iūvī, iūtum", en: "to help, to aid; to please" },
          { la: "labōrō, labōrāre, labōrāvī, labōrātum", en: "to labor, to work; to be in distress" },
          { la: "laudō, laudāre, laudāvī, laudātum", en: "to praise" },
          { la: "legō, legere, lēgī, lēctum", en: "to pick out, to choose, to read" },
          { la: "mittō, mittere, mīsī, missum", en: "to send, to let go" },
          { la: "moneō, monēre, monuī, monitum", en: "to remind, to advise, to warn" },
          { la: "possum, posse, potuī", en: "to be able, can, could, to have power" },
          { la: "regō, regere, rēxī, rēctum", en: "to rule, to guide, to direct" },
          { la: "rīdeō, rīdēre, rīsī, rīsum", en: "to laugh, to laugh at" },
          { la: "sciō, scīre, scīvī, scītum", en: "to know" },
          { la: "scrībō, scrībere, scrīpsī, scrīptum", en: "to write, to compose" },
          { la: "sentiō, sentīre, sēnsī, sēnsum", en: "to feel, to perceive, to think, to experience, to sense" },
          { la: "servō, servāre, servāvī, servātum", en: "to preserve, to save, to keep, to guard" },
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist" },
          { la: "taceō, tacēre, tacuī, tacitum", en: "to be silent, to leave unmentioned" },
          { la: "teneō, tenēre, tenuī, tentum", en: "to hold, to keep, to possess, to restrain" },
          { la: "terreō, terrēre, terruī, territum", en: "to frighten, to terrify" },
          { la: "timeō, timēre, timuī", en: "to fear, to be afraid (of)" },
          { la: "veniō, venīre, vēnī, ventum", en: "to come, to arrive" },
          { la: "videō, vidēre, vīdī, vīsum", en: "to see; to observe, to understand" },
          { la: "vīvō, vīvere, vīxī, vīctum", en: "to live" },
          { la: "vocō, vocāre, vocāvī, vocātum", en: "to call, to summon" }
        ] },
        { title: "Older little words", items: [
          { la: "ad", note: "preposition (takes the accusative)", en: "to, up to, near to" },
          { la: "bene", en: "well, satisfactorily, quite" },
          { la: "deinde", en: "thereupon, next, then" },
          { la: "hodiē", en: "today" },
          { la: "in", note: "preposition (+ abl.)", en: "in, on" },
          { la: "in", note: "preposition (+ acc.)", en: "into, toward; against" },
          { la: "nē", en: "not, in order that... not, that... not, in order not to" },
          { la: "nōn", en: "not" },
          { la: "numquam", en: "never" },
          { la: "nunc", en: "now, at present" },
          { la: "quam", en: "(conj. after comparatives) than; (adv. before superlatives) as… as possible" },
          { la: "quoque", en: "also, too" },
          { la: "saepe", en: "often" },
          { la: "sed", en: "but" },
          { la: "semper", en: "always" },
          { la: "tum", en: "then, at that time" },
          { la: "ut (+ subj.)", en: "in order that, so that, that, in order to, so as to, to" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
