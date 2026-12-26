/*!
 * Case Detective: the case files of Wheelock's chapter 26 (8th grade, Latin II), unit "26" (2.29).
 *
 * This file is DATA ONLY. It sets window.CD_UNITS["26"] and has no other effect. The game loads it when an
 * 8th grade casebook opens (js/courses.js lists it).
 *
 * Strings named say / right / wrong / why / prompt / translation / hook / en (of the word list) / title (of
 * the unit and of a word-list group), and the texts in whyNot, may contain the inline tags <b>, <i> and <u>
 * only. Everything else is plain text: file titles and blurbs, the method, recap items, option labels and subs,
 * a word's g and tag, a word-list note.
 *
 * Shape: the unit shape of js/units/ch11.js. Everything not listed there is as in CD_DATA (see the header of
 * js/data.js):
 *
 * CD_UNITS["26"] = {
 *   chapter: 26, grade: 8, title, bookTitle,     // bookTitle: Wheelock's own chapter title
 *   jobs:     one job of the ablative (of: "abl"): the ablative of comparison (compar). Job questions also show
 *             the ablative's jobs of chapters 14 to 24, named exactly as there.
 *   method:   [{ title, text }] x3,
 *   wordList: { intro, groups: [{ title, items: [{ la, note?, en }] }] },
 *   files: [
 *     c26-degrees    1  the three degrees: cārus, cārior, cārissimus, and what each says
 *     c26-build      2  making them: the base with -ior, -ius; the base with -issimus, -a, -um
 *     c26-fortior    3  the comparative's own endings: fortior, fortius; fortiōre, fortiōrum, fortiōra
 *     c26-agree      4  both agree with their nouns in case, number and gender; the superlative like magnus
 *     c26-rather     5  nothing compared: rather, too (comparative); very (superlative)
 *     c26-quam       6  quam, “than”: the same case after it as before it
 *     c26-possible   7  quam with a superlative, “as … as possible”; the four words quam
 *     c26-than       8  the ablative of comparison, among the ablative's other jobs
 *     c26-words      9  the chapter's nouns, prae, tantum, invītō
 *     c26-certain   10  quīdam, and the chapter's adjectives
 *     c26-final     11  the chapter mixed
 *   ]
 * }
 * The degrees are the Notebook chart c26-comparison, the comparative's endings c26-fortior, quīdam c26-quidam.
 *
 * Words: chapters 1 to 26 of the vocabulary file only. Every lemma is a headword of that file letter for letter.
 * Every Latin card and every Latin word of a text is a real form of a word of chapters 1 to 26, macrons as the
 * book prints them. A comparative and a superlative are made by rule on the base (the genitive singular less its
 * ending): the base with -ior (neuter -ius), declined fortior, fortius, fortiōris, fortiōrī, fortiōrem, fortiōre;
 * fortiōrēs, fortiōra, fortiōrum, fortiōribus; the base with -issimus, -a, -um, declined like magnus.
 * Compared here, and only these: acerbus, aequus, antīquus, avārus, beātus, brevis, cārus, certus, clārus, doctus,
 * dulcis, fēlīx, ferōx, fidēlis, fortis, fortūnātus, gravis, hūmānus, incertus, iūcundus, levis, longus, plēnus,
 * potēns, pudīcus, sānus, sapiēns, stultus, superbus, trīstis, turpis, urbānus, vērus.
 * Never compared here: the adjectives in -er (līber, pulcher, miser, ācer, celer, asper, dexter, sinister), facilis
 * and difficilis, and bonus, magnus, malus, multus, parvus: their comparison is chapter 27's. No adverb is compared
 * (chapter 32).
 * After quam, “than”, the second thing stands in the case of the first. The ablative of comparison stands only
 * where the first thing is a nominative or an accusative. With nothing compared the English of a comparative is
 * “rather” or “too”, of a superlative “very”; quam with a superlative is “as … as possible”.
 * Option keys. A Latin card's key is its form, or the words it shows (latin: true). A case card is keyed by its
 * case, a job card by its job; a degree card by pos, comp, sup or none; a card for quam by than, poss, how or rel.
 * Word: { w, r, lemma, g, t?, after?, tag? } as in data.js; r is its case, or its job key where the job is the
 * point (compar for the ablative of comparison). A preposition, an adverb or quam has r: null.
 * A comparative or a superlative: lemma its adjective's headword, g the English of this form (“braver”,
 * “bravest”), tag "describes X". The second thing after quam: its case, tag "after quam".
 * Tags: "subject" (the subject of a passive verb), "passive", "infinitive", "after quam", "after prae" (a noun
 * after its preposition), "describes X" (an adjective beside its noun or pronoun).
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* lemma (the headword of the vocabulary file) -> a short meaning; it never gives the job away. The older words
     say what the units of chapters 9 to 25 say. */
  var LEX = {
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
    "bonus": "good", "magnus": "big, great", "meus": "my", "tuus": "your (sg.)", "noster": "our",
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
  /** a noun or an adjective in its case (or, where the job is the point, its job key) */
  function n(form, role, lemma, extra) { return ext({ w: form, r: role, lemma: lemma, g: LEX[lemma] }, extra); }
  /** a pronoun in its case, with the English of this form */
  function pr(form, role, lemma, gloss, extra) { return ext({ w: form, r: role, lemma: lemma, g: gloss }, extra); }
  /** a verb form with the English of this form in this sentence */
  function v(form, lemma, gloss, extra) { return ext({ w: form, r: "verb", lemma: lemma, g: gloss }, extra); }
  /** a passive verb form: its label says so */
  function pv(form, lemma, gloss) { return v(form, lemma, gloss, { tag: "passive" }); }
  /** an infinitive of one word: its English is “to …” */
  function inf(form, lemma, gloss) { return v(form, lemma, gloss, { tag: "infinitive" }); }
  /** (2.29) a comparative or a superlative beside its noun: r is its case (its noun's), its lemma the adjective's
      headword, its gloss the English of this form (“braver”, “bravest”, “too long”); its label names its noun */
  function dg(form, role, lemma, gloss, noun) { return { w: form, r: role, lemma: lemma, g: gloss, tag: "describes " + noun }; }
  /** (2.29) the second thing compared, after quam: it stands in the case of the first */
  /** the highlighted comparative or superlative of a question whose cards are the degrees or the English shades:
      a tap on a word shows its meaning, so its gloss is the plain adjective's and does not hand over the answer;
      plain: the one of the adjective's meanings that the question's English uses, where that is not the first */
  function dgq(form, role, lemma, noun, plain) { return { w: form, r: role, lemma: lemma, g: plain || LEX[lemma], tag: "describes " + noun }; }
  function AQ(word) { word.tag = "after quam"; return word; }
  /** (2.29) the ablative of comparison: the second thing compared, with no quam */
  function cf(form, lemma, extra) { return n(form, "compar", lemma, extra); }
  /** a little word with no job of its own: a preposition, an adverb, nōn */
  function x(form, lemma, gloss) { return { w: form, r: null, lemma: lemma, g: gloss }; }
  /** (2.29) quam after a comparative */
  function QUAM() { return x("quam", "quam", "than"); }
  /** (2.29) quam before a superlative */
  function QUAMP(form) { return x(form || "quam", "quam", "as … as possible"); }
  /** quam the adverb of chapter 16 */
  function QUAMH(form) { return x(form || "Quam", "quam", "how"); }
  /** the highlighted quam of a question on what quam means: its gloss names all four words quam, the relative
      pronoun's too, so that a tap on it does not hand over the answer */
  function QUAMQ(form) { return x(form || "quam", "quam", "than; as … as possible; how; whom, which"); }
  function PRAE(form) { return x(form || "prae", "prae", "in front of, before"); }
  function TANTUM(form) { return x(form || "tantum", "tantum", "only"); }
  function AB(form) { return x(form, "ā / ab", "from, away from; by"); }
  function EX(form) { return x(form, "ex", "out of, from"); }   /* the vocabulary file's "ex (or) ē": lemma "ex" */
  function CUM(form) { return x(form || "cum", "cum", "with"); }
  function IN(form, gloss) { return x(form || "in", "in", gloss || "in, on; into"); }
  function AD(form) { return x(form || "ad", "ad", "to, toward"); }
  function NON(form) { return x(form || "nōn", "nōn", "not"); }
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

  /* ------------------------------------------------------------------- jobs */
  var JOBS = {
    compar: { key: "compar", name: "Ablative of comparison", abbr: "Abl. compar.", question: "Than whom? Than what?",
              job: "the second thing compared, after a comparative, with no quam: an ablative", tag: "than this",
              hook: "After a <b>comparative</b> the thing it is compared with can stand in the <b>ablative</b>, with no <i>quam</i>: <i>clārior lūce</i>, “brighter than light”. The first thing compared is a nominative or an accusative.", of: "abl" }
  };
  /* the ablative's jobs of chapters 14 to 24 (js/units/ch14.js, ch15.js, ch18.js, ch20.js, ch22.js, ch24.js), named
     exactly as there, for the cards of a job question; a casebook that holds chapter 26 holds those chapters too */
  var EARLIER = {
    means: { name: "Ablative of means", question: "By what? With what?" },
    manner: { name: "Ablative of manner", question: "How?" },
    accomp: { name: "Ablative of accompaniment", question: "With whom?" },
    time: { name: "Ablative of time when or within which", question: "When? Within what time?" },
    agent: { name: "Ablative of personal agent", question: "By whom?" },
    from: { name: "Ablative of place from which", question: "From where?" },
    sep: { name: "Ablative of separation", question: "From what? From whom?" },
    where: { name: "Ablative of place where", question: "Where?" },
    abs: { name: "Ablative absolute", question: "With what going on?" }
  };

  /* ---------------------------------------------------------------- options */
  /* job cards: the ablative of comparison beside the older jobs of the ablative */
  function opts(keys) {
    return keys.map(function (k) {
      if (JOBS[k]) { return { k: k, label: JOBS[k].name, sub: JOBS[k].question }; }
      return { k: k, label: EARLIER[k].name, sub: EARLIER[k].question };
    });
  }
  function forms(list) { return list.map(function (f) { return { k: f, label: f, latin: true }; }); }
  /* cards in plain words, each with its key: [key, label] (js/units/ch14.js's meanings()) */
  function meanings(list) { return list.map(function (p) { return { k: p[0], label: p[1] }; }); }
  /* the three degrees of an adjective, and a fourth card for a look-alike that is no adjective at all */
  var DEG = {
    pos: { label: "Positive", sub: "the plain adjective" },
    comp: { label: "Comparative", sub: "more, -er" },
    sup: { label: "Superlative", sub: "most, -est" },
    none: { label: "Not an adjective", sub: "it has no degree" }
  };
  function degrees() { return ["pos", "comp", "sup", "none"].map(function (k) { return { k: k, label: DEG[k].label, sub: DEG[k].sub }; }); }
  /* the four words quam: after a comparative, before a superlative, the adverb of chapter 16, the relative
     pronoun of chapter 17 */
  var QUAMS = {
    than: { label: "than", sub: "after a comparative" },
    poss: { label: "as … as possible", sub: "before a superlative" },
    how: { label: "how", sub: "an adverb: how brave!" },
    rel: { label: "whom, which", sub: "a form of quī" }
  };
  function quams() { return ["than", "poss", "how", "rel"].map(function (k) { return { k: k, label: QUAMS[k].label, sub: QUAMS[k].sub }; }); }
  var CASES4 = { nom: "Nominative", gen: "Genitive", dat: "Dative", acc: "Accusative", abl: "Ablative" };
  var CASE_PROMPT = "What case is the highlighted word?";
  var JOB_PROMPT = "What job does the highlighted word do?";
  var GAP_PROMPT = " Which form fills the gap?";
  var WORD_PROMPT = " Which word fills the gap?";
  var QUAM_PROMPT = "What does <i>quam</i> mean in this sentence?";
  var DEG_PROMPT = "Which degree is the highlighted word?";
  var SHADE_PROMPT = "Nothing is compared here. Which English fits the highlighted word?";
  /** an adjective's form by its degree */
  function DEGREE(form) { return "Which degree is <i>" + form + "</i>?"; }
  /** a Latin sentence or phrase put into English */
  function SAYS(phrase) { return "What does <i>" + phrase + "</i> say?"; }
  /** a word's meaning, asked of the word as the word list gives it (the form the shared checker counts as a word question) */
  function MEANS(word) { return "What does <i>" + word + "</i> mean?"; }
  /** an English sentence put into Latin */
  function LATIN(en) { return "Which is Latin for “" + en + "”?"; }
  /** an adjective's entry in a prompt: the Latin in italics, the note “(gen.)” of a one-ending adjective outside them */
  function ENTRY(entry) { return "<i>" + entry.replace(", (gen.) ", "</i>, (gen.) <i>") + "</i>"; }
  /** the comparative or the superlative of an entry */
  function COMPOF(entry) { return ENTRY(entry) + ": which is its comparative?"; }
  function SUPOF(entry) { return ENTRY(entry) + ": which is its superlative?"; }

  /* ------------------------------------------------------------------ files */
  var FILES = [
    /* ============================ FILE 1 ============================ */
    {
      id: "c26-degrees", n: 1, title: "Dear, Dearer, Dearest", notebook: "c26-comparison",
      blurb: "Three degrees of one adjective: cārus, cārior, cārissimus.",
      briefing: [
        { mood: "wave",
          say: "A new kind of clue, Detective: <b>how much</b>. An adjective has three degrees: <i>cārus</i>, dear; <i>cārior</i>, dearer; <i>cārissimus</i>, dearest." },
        { mood: "point",
          say: "The plain word is the <b>positive</b>. The <b>comparative</b> has <b>-ior</b>, neuter <b>-ius</b>: “more” or “-er”. It sets one beside one other." },
        { mood: "think", show: "recap",
          say: "The <b>superlative</b> has <b>-issimus, -a, -um</b>: “most” or “-est”. It sets one above all the rest." },
        { mood: "search",
          say: "Look-alikes: <i>capior</i> is a verb, “I am taken”, and <i>medius</i> is a plain adjective. A degree stands on an <b>adjective’s</b> base: <i>cār-</i>, <i>fort-</i>." },
        { mood: "point", point: "notebook",
          say: "English has two ways as well: braver or more famous, bravest or most famous. The chart is in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "cārus, cāra, cārum: dear (positive)" },
          { k: "nom", text: "cārior, cārius: dearer (comparative)" },
          { k: "nom", text: "cārissimus, -a, -um: dearest (superlative)" },
          { k: "nom", text: "fortis, fortior, fortissimus" },
          { k: "nom", text: "longus, longior, longissimus" }
        ]
      },
      questions: [
        { id: "c26-degrees-1", type: "choice", shuffle: true,
          prompt: SAYS("cārior"),
          options: meanings([["pos", "dear"], ["comp", "dearer"], ["sup", "dearest"], ["other", "brighter"]]), answer: "comp",
          whyNot: {
            pos: "Plain “dear” is the positive: <i>cārus</i>, with no <b>-ior</b>.",
            sup: "“Dearest” is the superlative, with <b>-issimus</b>: <i>cārissimus</i>.",
            other: "“Brighter” is <i>clārior</i>, from <i>clārus</i>. This word has no <b>l</b>: <i>cārus</i>, dear."
          },
          clues: [
            { say: "The base is <i>cār-</i>, from <i>cārus</i>: mind the spelling.", eliminates: "other" },
            { say: "<b>-ior</b> stands on the base: this is not the plain word.", eliminates: "pos" }
          ],
          why: "<b>-ior</b> on the base <i>cār-</i> makes the comparative: <i>cārior</i>, “dearer”. It sets one beside one other." },
        { id: "c26-degrees-2", type: "choice", shuffle: true,
          prompt: DEGREE("longissimus"),
          options: degrees(), answer: "sup",
          whyNot: {
            pos: "The positive is the plain word: <i>longus</i>, long.",
            comp: "The comparative has <b>-ior</b>: <i>longior</i>, longer.",
            none: "<i>Longus</i>, long, is an adjective, and this form stands on its base <i>long-</i>."
          },
          clues: [
            { say: "The base is <i>long-</i>, from the adjective <i>longus</i>.", eliminates: "none" },
            { say: "No <b>-ior</b> here.", eliminates: "comp" }
          ],
          why: "<b>-issimus</b> on the base <i>long-</i> makes the superlative: <i>longissimus</i>, “longest”. It sets one above all the rest." },
        { id: "c26-degrees-3", type: "choice", shuffle: true,
          prompt: SAYS("vir beātissimus"),
          options: meanings([["pos", "the happy man"], ["comp", "the happier man"], ["sup", "the happiest man"], ["pl", "the happy men"]]), answer: "sup",
          whyNot: {
            pos: "“The happy man” is the positive: <i>vir beātus</i>.",
            comp: "“Happier” is the comparative, with <b>-ior</b>: <i>vir beātior</i>.",
            pl: "“The happy men” is plural and positive: <i>virī beātī</i>. Here there is one man."
          },
          clues: [
            { say: "<i>Vir</i> is one man.", eliminates: "pl" },
            { say: "<b>-issimus</b> is more than the plain <i>beātus</i>.", eliminates: "pos" }
          ],
          why: "<i>Beātissimus</i> is the superlative of <i>beātus</i>: “the happiest man”, one set above all the others." },
        { id: "c26-degrees-4", type: "choice", shuffle: true,
          prompt: DEGREE("dulcius"),
          options: degrees(), answer: "comp",
          whyNot: {
            pos: "The positive neuter is <i>dulce</i>, sweet.",
            sup: "The superlative has <b>-issim-</b>: <i>dulcissimum</i>, sweetest.",
            none: "It stands on <i>dulc-</i>, the base of the adjective <i>dulcis</i>, sweet."
          },
          clues: [
            { say: "<i>Dulcis</i>, sweet, is an adjective.", eliminates: "none" },
            { say: "No <b>-issim-</b> here.", eliminates: "sup" }
          ],
          why: "<b>-ius</b> is the neuter of <b>-ior</b>: <i>dulcior</i>, <i>dulcius</i>, “sweeter”. A comparative." },
        { id: "c26-degrees-5", type: "sentence", shuffle: true, prompt: DEG_PROMPT,
          words: [n("Rēgīna", "nom", "rēgīna"), T(dgq("beātissima", "nom", "beātus", "Rēgīna")), P(v("rīdet", "rīdeō", "is laughing"), ".")],
          translation: "The <b>happiest</b> queen is laughing.",
          options: degrees(), answer: "sup",
          whyNot: {
            pos: "The positive would be <i>beāta</i>, happy.",
            comp: "The comparative would be <i>beātior</i>, happier.",
            none: "It describes <i>rēgīna</i> and stands on the base of <i>beātus</i>: an adjective."
          },
          clues: [
            { say: "It describes the queen, as an adjective does.", eliminates: "none" },
            { say: "The plain word is <i>beāta</i>. This one has more.", eliminates: "pos" }
          ],
          why: "<i>Beātissima</i>: <b>-issima</b> on the base <i>beāt-</i>, feminine like <i>rēgīna</i>. The superlative, “happiest”." },
        { id: "c26-degrees-6", type: "choice", shuffle: true,
          prompt: SAYS("fēmina sapientior"),
          options: meanings([["pos", "the wise woman"], ["comp", "the wiser woman"], ["sup", "the wisest woman"], ["pl", "the wise women"]]), answer: "comp",
          whyNot: {
            pos: "“The wise woman” is the positive: <i>fēmina sapiēns</i>.",
            sup: "“Wisest” is the superlative: <i>fēmina sapientissima</i>.",
            pl: "“The wise women” is plural: <i>fēminae sapientēs</i>. Here there is one woman."
          },
          clues: [
            { say: "<i>Fēmina</i> is one woman.", eliminates: "pl" },
            { say: "No <b>-issim-</b> here.", eliminates: "sup" }
          ],
          why: "<i>Sapientior</i>: <b>-ior</b> on the base <i>sapient-</i>. The comparative, “wiser”: one woman beside one other." },
        { id: "c26-degrees-7", type: "choice", shuffle: true,
          prompt: DEGREE("medius"),
          options: degrees(), answer: "pos",
          whyNot: {
            comp: "A neuter comparative adds <b>-ius</b> to a base. Here the base itself ends in <b>i</b>: <i>medi-</i>, with <b>-us</b>.",
            sup: "A superlative has <b>-issimus</b>.",
            none: "<i>Medius, media, medium</i> is an adjective: “middle”."
          },
          clues: [
            { say: "<i>Medius, media, medium</i>: “middle”, an adjective.", eliminates: "none" },
            { say: "No <b>-issim-</b> here.", eliminates: "sup" }
          ],
          why: "<i>Medius</i> is a plain adjective, “middle”: the base <i>medi-</i> with <b>-us</b>, like <i>magnus</i>. Positive." },
        { id: "c26-degrees-8", type: "choice", shuffle: true,
          prompt: LATIN("a more ancient city"),
          options: forms(["urbs antīquior", "urbs antīqua", "urbs antīquissima", "urbēs antīquae"]), answer: "urbs antīquior",
          whyNot: {
            "urbs antīqua": "<i>Urbs antīqua</i> is the positive: “an ancient city”.",
            "urbs antīquissima": "<i>Urbs antīquissima</i> is the superlative: “the most ancient city”.",
            "urbēs antīquae": "<i>Urbēs antīquae</i> is plural and positive: “ancient cities”."
          },
          clues: [
            { say: "One city, not several.", eliminates: "urbēs antīquae" },
            { say: "“More ancient” is more than plain “ancient”.", eliminates: "urbs antīqua" }
          ],
          why: "“More” is the comparative: the base <i>antīqu-</i> with <b>-ior</b>. English says “more ancient”, not “ancienter”." },
        { id: "c26-degrees-9", type: "sentence", shuffle: true, prompt: DEG_PROMPT,
          words: [n("Frāter", "nom", "frāter"), T(dgq("fortior", "nom", "fortis", "Frāter")), P(v("venit", "veniō", "is coming"), ".")],
          translation: "The <b>braver</b> brother is coming.",
          options: degrees(), answer: "comp",
          whyNot: {
            pos: "The positive would be <i>fortis</i>, brave.",
            sup: "The superlative would be <i>fortissimus</i>, bravest.",
            none: "It describes <i>frāter</i> and stands on <i>fort-</i>, the base of the adjective <i>fortis</i>."
          },
          clues: [
            { say: "It describes the brother, as an adjective does.", eliminates: "none" },
            { say: "No <b>-issim-</b> here.", eliminates: "sup" }
          ],
          why: "<i>Fortior</i>: <b>-ior</b> on the base <i>fort-</i>. The comparative, “braver”: one brother beside the other." },
        { id: "c26-degrees-10", type: "choice", shuffle: true,
          prompt: DEGREE("capior"),
          options: degrees(), answer: "none",
          whyNot: {
            pos: "A positive is a plain adjective. <i>Capior</i> is a form of the verb <i>capiō</i>.",
            comp: "<b>-ior</b> makes a comparative on an adjective’s base. <i>Capi-</i> is a verb’s stem: <i>capiō</i>, take.",
            sup: "A superlative has <b>-issimus</b>."
          },
          clues: [
            { say: "No <b>-issim-</b> here.", eliminates: "sup" },
            { say: "A plain adjective ends like <i>magnus</i> or <i>fortis</i>, not in <b>-or</b>.", eliminates: "pos" }
          ],
          why: "<i>Capior</i> is a verb: “I am taken”, the passive of <i>capiō</i>. A comparative needs an adjective’s base, like <i>cār-</i> in <i>cārior</i>." },
        { id: "c26-degrees-11", type: "choice", shuffle: true,
          prompt: SAYS("lūx clārissima"),
          options: meanings([["pos", "a bright light"], ["comp", "a brighter light"], ["sup", "the brightest light"], ["other", "the dearest light"]]), answer: "sup",
          whyNot: {
            pos: "“A bright light” is the positive: <i>lūx clāra</i>.",
            comp: "“Brighter” is the comparative: <i>lūx clārior</i>.",
            other: "“Dearest” is <i>cārissima</i>, from <i>cārus</i>. This word has an <b>l</b>: <i>clārus</i>, bright."
          },
          clues: [
            { say: "The base is <i>clār-</i>, from <i>clārus</i>: mind the spelling.", eliminates: "other" },
            { say: "<b>-issima</b> is more than the plain <i>clāra</i>.", eliminates: "pos" }
          ],
          why: "<i>Clārissima</i> is the superlative of <i>clārus</i>, feminine like <i>lūx</i>: “the brightest light”." },
        { id: "c26-degrees-12", type: "sentence", shuffle: true, prompt: DEG_PROMPT,
          words: [n("Nox", "nom", "nox"), T(A(n("longa", "nom", "longus"), "Nox")), P(v("est", "sum", "is"), ".")],
          translation: "The night is <b>long</b>.",
          options: degrees(), answer: "pos",
          whyNot: {
            comp: "The comparative would be <i>longior</i>, longer.",
            sup: "The superlative would be <i>longissima</i>, longest.",
            none: "<i>Longa</i> describes <i>nox</i>: an adjective, “long”."
          },
          clues: [
            { say: "It describes the night, as an adjective does.", eliminates: "none" },
            { say: "No <b>-ior</b> here.", eliminates: "comp" }
          ],
          why: "<i>Longa</i> is the plain word, with nothing added to its base <i>long-</i>: the positive, “long”." },
        { id: "c26-degrees-13", type: "choice", shuffle: true,
          prompt: SAYS("tempus incertissimum"),
          options: meanings([["pos", "an uncertain time"], ["comp", "a more uncertain time"], ["sup", "a most uncertain time"], ["other", "a most certain time"]]), answer: "sup",
          whyNot: {
            pos: "“An uncertain time” is the positive: <i>tempus incertum</i>.",
            comp: "“More uncertain” is the comparative: <i>tempus incertius</i>.",
            other: "“Certain” is <i>certus</i>. <i>In-</i> turns it around: <i>incertus</i>, uncertain."
          },
          clues: [
            { say: "<i>In-</i> at the front says “not”.", eliminates: "other" },
            { say: "The comparative’s neuter ends in <b>-ius</b>. This word does not.", eliminates: "comp" }
          ],
          why: "<i>Incertissimum</i> is the superlative of <i>incertus</i>, neuter like <i>tempus</i>: “a most uncertain time”." },
        { id: "c26-degrees-14", type: "choice", shuffle: true,
          prompt: DEGREE("clāriōrem"),
          options: degrees(), answer: "comp",
          whyNot: {
            pos: "The positive accusative is <i>clārum</i> or <i>clāram</i>.",
            sup: "The superlative has <b>-issim-</b>: <i>clārissimum</i>.",
            none: "It stands on <i>clār-</i>, the base of the adjective <i>clārus</i>."
          },
          clues: [
            { say: "<i>Clārus</i>, bright or famous, is an adjective.", eliminates: "none" },
            { say: "No <b>-issim-</b> here.", eliminates: "sup" }
          ],
          why: "<b>-iōr-</b> before the ending is the comparative’s mark: <i>clārior</i>, <i>clāriōrem</i>, “brighter” or “more famous”." }
      ]
    },
    /* ============================ FILE 2 ============================ */
    {
      id: "c26-build", n: 2, title: "On the Base: -ior, -issimus", notebook: "c26-comparison",
      blurb: "Find the base, add -ior or -issimus: fēlīx, fēlīcior.",
      briefing: [
        { mood: "wave",
          say: "Now you make them yourself, Detective. First find the <b>base</b>: the genitive singular less its ending. <i>Cārus, cārī</i>: the base is <i>cār-</i>." },
        { mood: "search",
          say: "A third declension word hides its base in the genitive: <i>fēlīx, fēlīcis</i> gives <i>fēlīc-</i>; <i>potēns, potentis</i> gives <i>potent-</i>." },
        { mood: "think", show: "recap",
          say: "Comparative: the base with <b>-ior</b>, neuter <b>-ius</b>. <i>Cārior, cārius</i>; <i>fortior, fortius</i>; <i>fēlīcior, fēlīcius</i>." },
        { mood: "point",
          say: "Superlative: the base with <b>-issimus, -issima, -issimum</b>. <i>Cārissimus</i>, <i>fortissimus</i>, <i>fēlīcissimus</i>." },
        { mood: "point", point: "notebook",
          say: "One recipe, whatever the declension of the plain word. The chart is in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "gen", text: "cārus, cārī: base cār-" },
          { k: "gen", text: "fortis, fortis: base fort-" },
          { k: "gen", text: "fēlīx, fēlīcis: base fēlīc-" },
          { k: "nom", text: "base + -ior, -ius: fēlīcior, fēlīcius" },
          { k: "nom", text: "base + -issimus, -a, -um: fēlīcissimus" }
        ]
      },
      questions: [
        { id: "c26-build-1", type: "choice", shuffle: true,
          prompt: COMPOF("cārus, cāra, cārum"),
          options: forms(["cārior", "cārissimus", "cārī", "cārōrum"]), answer: "cārior",
          whyNot: {
            "cārissimus": "<i>Cārissimus</i> has <b>-issimus</b>: the superlative, “dearest”.",
            "cārī": "<i>Cārī</i> is the genitive of the plain word. It shows the base: <i>cār-</i>.",
            "cārōrum": "<i>Cārōrum</i> is the genitive plural of the plain word."
          },
          clues: [
            { say: "<b>-ōrum</b> is a case ending of the plain word.", eliminates: "cārōrum" },
            { say: "<b>-issimus</b> says “most”.", eliminates: "cārissimus" }
          ],
          why: "The genitive <i>cārī</i> gives the base <i>cār-</i>. With <b>-ior</b>: the comparative, “dearer”." },
        { id: "c26-build-2", type: "choice", shuffle: true,
          prompt: SUPOF("longus, longa, longum"),
          options: forms(["longissimus", "longior", "longius", "longīs"]), answer: "longissimus",
          whyNot: {
            "longior": "<i>Longior</i> has <b>-ior</b>: the comparative, “longer”.",
            "longius": "<i>Longius</i> is the comparative’s neuter: “longer”.",
            "longīs": "<i>Longīs</i> is a case form of the plain word: dative or ablative plural."
          },
          clues: [
            { say: "<b>-īs</b> is a case ending of the plain word.", eliminates: "longīs" },
            { say: "<b>-ior</b> says “more”, not “most”.", eliminates: "longior" }
          ],
          why: "Base <i>long-</i> with <b>-issimus</b>: the superlative, “longest”. It declines like <i>magnus</i>." },
        { id: "c26-build-3", type: "choice", shuffle: true,
          prompt: COMPOF("fortis, forte"),
          options: forms(["fortior", "fortissimus", "fortium", "fortī"]), answer: "fortior",
          whyNot: {
            "fortissimus": "<i>Fortissimus</i> has <b>-issimus</b>: the superlative, “bravest”.",
            "fortium": "<i>Fortium</i> is the genitive plural of the plain word: “of the brave”.",
            "fortī": "<i>Fortī</i> is a case form of the plain word: dative or ablative singular."
          },
          clues: [
            { say: "<b>-ium</b> is a case ending of the plain word.", eliminates: "fortium" },
            { say: "<b>-issimus</b> says “most”.", eliminates: "fortissimus" }
          ],
          why: "The genitive <i>fortis</i>, less <b>-is</b>, gives the base <i>fort-</i>. With <b>-ior</b>: the comparative, “braver”." },
        { id: "c26-build-4", type: "choice", shuffle: true,
          prompt: COMPOF("fēlīx, (gen.) fēlīcis"),
          options: forms(["fēlīcior", "fēlīcissimus", "fēlīcis", "fēlīcium"]), answer: "fēlīcior",
          whyNot: {
            "fēlīcissimus": "<i>Fēlīcissimus</i> has <b>-issimus</b>: the superlative, “luckiest”.",
            "fēlīcis": "<i>Fēlīcis</i> is the genitive of the plain word. It shows the base: <i>fēlīc-</i>.",
            "fēlīcium": "<i>Fēlīcium</i> is the genitive plural of the plain word."
          },
          clues: [
            { say: "The genitive only shows you the base.", eliminates: "fēlīcis" },
            { say: "<b>-issimus</b> says “most”.", eliminates: "fēlīcissimus" }
          ],
          why: "The base is in the genitive: <i>fēlīcis</i> gives <i>fēlīc-</i>, with a <b>c</b>. With <b>-ior</b>: “luckier, happier”." },
        { id: "c26-build-5", type: "choice", shuffle: true,
          prompt: SUPOF("potēns, (gen.) potentis"),
          options: forms(["potentissimus", "potentior", "potentis", "potentēs"]), answer: "potentissimus",
          whyNot: {
            "potentior": "<i>Potentior</i> has <b>-ior</b>: the comparative, “more powerful”.",
            "potentis": "<i>Potentis</i> is the genitive of the plain word. It shows the base: <i>potent-</i>.",
            "potentēs": "<i>Potentēs</i> is a plural of the plain word: “powerful ones”."
          },
          clues: [
            { say: "The genitive only shows you the base.", eliminates: "potentis" },
            { say: "<b>-ior</b> says “more”, not “most”.", eliminates: "potentior" }
          ],
          why: "<i>Potentis</i> gives the base <i>potent-</i>. With <b>-issimus</b>: the superlative, “most powerful”." },
        { id: "c26-build-6", type: "choice", shuffle: true,
          prompt: "<i>Brevior</i> is masculine and feminine. Which is its neuter?",
          options: forms(["brevius", "breve", "brevissimum", "breviōrem"]), answer: "brevius",
          whyNot: {
            "breve": "<i>Breve</i> is the neuter of the plain word: “short”.",
            "brevissimum": "<i>Brevissimum</i> is the neuter of the superlative: “shortest”.",
            "breviōrem": "<i>Breviōrem</i> is the comparative’s accusative, masculine or feminine."
          },
          clues: [
            { say: "<b>-em</b> is not a neuter ending.", eliminates: "breviōrem" },
            { say: "Keep the degree: “shorter”, not “shortest”.", eliminates: "brevissimum" }
          ],
          why: "The comparative has two nominatives: <b>-ior</b> for masculine and feminine, <b>-ius</b> for the neuter. “Shorter”." },
        { id: "c26-build-7", type: "choice", shuffle: true,
          prompt: "<i>Trīstior</i> is the comparative of which word?",
          options: forms(["trīstis", "turpis", "tertius", "trēs"]), answer: "trīstis",
          whyNot: {
            "turpis": "<i>Turpis</i>, “ugly; shameful”, has the base <i>turp-</i>: its comparative is <i>turpior</i>.",
            "tertius": "<i>Tertius</i> is “third”. Its base is <i>terti-</i>, and it has no comparative.",
            "trēs": "<i>Trēs</i> is the number “three”. It has no comparative."
          },
          clues: [
            { say: "Take off <b>-ior</b>: the base has an <b>s</b> in it.", eliminates: "turpis" },
            { say: "<i>Trēs</i> is the number three.", eliminates: "trēs" }
          ],
          why: "Take off <b>-ior</b> and the base is left: <i>trīst-</i>. The word is “sad”, and <i>trīstior</i> is “sadder”." },
        { id: "c26-build-8", type: "choice", shuffle: true,
          prompt: "<i>Ferōcissimus</i> is the superlative of which word?",
          options: forms(["ferōx", "fortis", "fēlīx", "fidēlis"]), answer: "ferōx",
          whyNot: {
            "fortis": "The superlative of <i>fortis</i> is <i>fortissimus</i>, on the base <i>fort-</i>.",
            "fēlīx": "The superlative of <i>fēlīx</i> is <i>fēlīcissimus</i>, on the base <i>fēlīc-</i>.",
            "fidēlis": "The superlative of <i>fidēlis</i> is <i>fidēlissimus</i>, on the base <i>fidēl-</i>."
          },
          clues: [
            { say: "The base ends in <b>c</b>, not in <b>t</b>.", eliminates: "fortis" },
            { say: "The base ends in <b>c</b>, not in <b>l</b>.", eliminates: "fidēlis" }
          ],
          why: "Take off <b>-issimus</b>: <i>ferōc-</i>, the base in the genitive <i>ferōcis</i>. “Fierce”, and so “fiercest”." },
        { id: "c26-build-9", type: "choice", shuffle: true,
          prompt: SUPOF("turpis, turpe"),
          options: forms(["turpissimus", "turpior", "turpius", "turpī"]), answer: "turpissimus",
          whyNot: {
            "turpior": "<i>Turpior</i> has <b>-ior</b>: the comparative, “uglier, more shameful”.",
            "turpius": "<i>Turpius</i> is the comparative’s neuter.",
            "turpī": "<i>Turpī</i> is a case form of the plain word: dative or ablative singular."
          },
          clues: [
            { say: "<b>-ī</b> is a case ending of the plain word.", eliminates: "turpī" },
            { say: "<b>-ius</b> is the neuter of <b>-ior</b>.", eliminates: "turpius" }
          ],
          why: "Base <i>turp-</i> with <b>-issimus</b>: the superlative, “ugliest” or “most shameful”." },
        { id: "c26-build-10", type: "choice", shuffle: true,
          prompt: COMPOF("superbus, superba, superbum"),
          options: forms(["superbior", "superbissimus", "superbī", "superbōrum"]), answer: "superbior",
          whyNot: {
            "superbissimus": "<i>Superbissimus</i> has <b>-issimus</b>: the superlative, “proudest”.",
            "superbī": "<i>Superbī</i> is the genitive of the plain word. It shows the base: <i>superb-</i>.",
            "superbōrum": "<i>Superbōrum</i> is the genitive plural of the plain word."
          },
          clues: [
            { say: "<b>-ōrum</b> is a case ending of the plain word.", eliminates: "superbōrum" },
            { say: "<b>-issimus</b> says “most”.", eliminates: "superbissimus" }
          ],
          why: "Base <i>superb-</i> with <b>-ior</b>: the comparative, “prouder, more arrogant”." },
        { id: "c26-build-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>braver</u> daughter is working.”" + GAP_PROMPT,
          words: [n("Fīlia", "nom", "fīlia"), T(dgq("fortior", "nom", "fortis", "Fīlia")), P(v("labōrat", "labōrō", "is working"), ".")],
          translation: "The <b>braver</b> daughter is working.",
          options: forms(["fortior", "fortius", "fortiōra", "fortis"]), answer: "fortior",
          whyNot: {
            "fortius": "<i>Fortius</i> is the neuter. <i>Fīlia</i> is feminine.",
            "fortiōra": "<i>Fortiōra</i> is a neuter plural. <i>Fīlia</i> is one daughter.",
            "fortis": "<i>Fortis</i> is the plain word: “brave”, not “braver”."
          },
          clues: [
            { say: "<i>Fīlia</i> is not neuter.", eliminates: "fortius" },
            { say: "“Braver” is more than plain “brave”.", eliminates: "fortis" }
          ],
          why: "<b>-ior</b> serves masculine and feminine alike: <i>frāter fortior</i>, <i>fīlia fortior</i>. Only the neuter has <b>-ius</b>." },
        { id: "c26-build-12", type: "choice", shuffle: true,
          prompt: LATIN("wisest"),
          options: forms(["sapientissimus", "sapientior", "sapiēns", "sapientia"]), answer: "sapientissimus",
          whyNot: {
            "sapientior": "<i>Sapientior</i> has <b>-ior</b>: the comparative, “wiser”.",
            "sapiēns": "<i>Sapiēns</i> is the plain word: “wise”.",
            "sapientia": "<i>Sapientia</i> is a noun: “wisdom”."
          },
          clues: [
            { say: "A noun has no degree.", eliminates: "sapientia" },
            { say: "“Wisest” is more than plain “wise”.", eliminates: "sapiēns" }
          ],
          why: "The genitive <i>sapientis</i> gives the base <i>sapient-</i>. With <b>-issimus</b>: the superlative, “wisest”." },
        { id: "c26-build-13", type: "choice", shuffle: true,
          prompt: LATIN("more modest"),
          options: forms(["pudīcior", "pudīcissimus", "pudīcus", "potentior"]), answer: "pudīcior",
          whyNot: {
            "pudīcissimus": "<i>Pudīcissimus</i> has <b>-issimus</b>: the superlative, “most modest”.",
            "pudīcus": "<i>Pudīcus</i> is the plain word: “modest”.",
            "potentior": "<i>Potentior</i> comes from <i>potēns</i>: “more powerful”."
          },
          clues: [
            { say: "<i>Potēns</i> is “powerful”.", eliminates: "potentior" },
            { say: "“More” is not “most”.", eliminates: "pudīcissimus" }
          ],
          why: "<i>Pudīcus, pudīcī</i>: the base is <i>pudīc-</i>. With <b>-ior</b>: the comparative, “more modest”." },
        { id: "c26-build-14", type: "choice", shuffle: true,
          prompt: "<i>Urbānissimus</i> is masculine. Which is its neuter?",
          options: forms(["urbānissimum", "urbānius", "urbānum", "urbānissimam"]), answer: "urbānissimum",
          whyNot: {
            "urbānius": "<i>Urbānius</i> is the neuter of the comparative: “more elegant”.",
            "urbānum": "<i>Urbānum</i> is the neuter of the plain word.",
            "urbānissimam": "<i>Urbānissimam</i> is feminine: an accusative."
          },
          clues: [
            { say: "<b>-am</b> is a feminine ending.", eliminates: "urbānissimam" },
            { say: "Keep the degree: <b>-issim-</b> stays.", eliminates: "urbānum" }
          ],
          why: "The superlative declines like <i>magnus, magna, magnum</i>: <i>urbānissimus, urbānissima</i>, and the neuter in <b>-um</b>." }
      ]
    },
    /* ============================ FILE 3 ============================ */
    {
      id: "c26-fortior", n: 3, title: "The Endings of Fortior", notebook: "c26-fortior",
      blurb: "The comparative’s endings: fortiōre, fortiōrum, fortiōra.",
      briefing: [
        { mood: "wave",
          say: "A comparative takes case endings too, Detective, and <b>-iōr-</b> stands before every one: <i>fortiōris, fortiōrī, fortiōrem, fortiōre</i>." },
        { mood: "point",
          say: "It is third declension, but not an i-stem. Its ablative singular ends in <b>-e</b>: <i>fortiōre</i>. The plain word has <i>fortī</i>." },
        { mood: "think", show: "recap",
          say: "Genitive plural in <b>-um</b>: <i>fortiōrum</i>, where the plain word has <i>fortium</i>. Neuter plural in <b>-a</b>: <i>fortiōra</i>, not <i>fortia</i>." },
        { mood: "search",
          say: "The neuter singular is <i>fortius</i>, nominative and accusative alike. In every other case it goes like the masculine." },
        { mood: "point", point: "notebook",
          say: "Think of a noun like <i>labor, labōris</i>: the same endings. The whole chart is in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "fortior, fortius; fortiōrēs, fortiōra" },
          { k: "gen", text: "fortiōris; fortiōrum (not -ium)" },
          { k: "dat", text: "fortiōrī; fortiōribus" },
          { k: "acc", text: "fortiōrem, fortius; fortiōrēs, fortiōra" },
          { k: "abl", text: "fortiōre (not -ī); fortiōribus" }
        ]
      },
      questions: [
        { id: "c26-fortior-1", type: "choice", shuffle: true,
          prompt: "<i>fortior, fortius</i>: which is its ablative singular?",
          options: forms(["fortiōre", "fortiōrī", "fortī", "fortiōrem"]), answer: "fortiōre",
          whyNot: {
            "fortiōrī": "<i>Fortiōrī</i> is the dative. The comparative is no i-stem: its ablative ends in <b>-e</b>.",
            "fortī": "<i>Fortī</i> is the ablative of the plain word <i>fortis</i>: no <b>-iōr-</b> in it.",
            "fortiōrem": "<i>Fortiōrem</i> is the accusative, masculine or feminine."
          },
          clues: [
            { say: "A comparative keeps <b>-iōr-</b> before its ending.", eliminates: "fortī" },
            { say: "<b>-em</b> is the accusative.", eliminates: "fortiōrem" }
          ],
          why: "The comparative is third declension but no i-stem: ablative singular in <b>-e</b>. Only the plain word has <i>fortī</i>." },
        { id: "c26-fortior-2", type: "choice", shuffle: true,
          prompt: "<i>fortior, fortius</i>: which is its genitive plural?",
          options: forms(["fortiōrum", "fortium", "fortiōribus", "fortiōris"]), answer: "fortiōrum",
          whyNot: {
            "fortium": "<i>Fortium</i> is the genitive plural of the plain word <i>fortis</i>, an i-stem.",
            "fortiōribus": "<i>Fortiōribus</i> is the dative or ablative plural.",
            "fortiōris": "<i>Fortiōris</i> is the genitive singular."
          },
          clues: [
            { say: "A comparative keeps <b>-iōr-</b> before its ending.", eliminates: "fortium" },
            { say: "<b>-is</b> is singular.", eliminates: "fortiōris" }
          ],
          why: "No i-stem: the genitive plural ends in <b>-um</b>, not <b>-ium</b>. “Of the braver ones”." },
        { id: "c26-fortior-3", type: "choice", shuffle: true,
          prompt: "<i>fortior, fortius</i>: which is its neuter plural, nominative?",
          options: forms(["fortiōra", "fortia", "fortiōrēs", "fortius"]), answer: "fortiōra",
          whyNot: {
            "fortia": "<i>Fortia</i> is the neuter plural of the plain word <i>fortis</i>, an i-stem.",
            "fortiōrēs": "<i>Fortiōrēs</i> is the plural for masculine and feminine.",
            "fortius": "<i>Fortius</i> is the neuter singular."
          },
          clues: [
            { say: "A comparative keeps <b>-iōr-</b> before its ending.", eliminates: "fortia" },
            { say: "<b>-ius</b> is one thing, not several.", eliminates: "fortius" }
          ],
          why: "No i-stem: the neuter plural ends in <b>-a</b>, not <b>-ia</b>: <i>cōnsilia fortiōra</i>, “braver plans”." },
        { id: "c26-fortior-4", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Librum", "acc", "liber"), T(dg("longiōrem", "acc", "longus", "longer", "Librum")), P(v("legō", "legō", "I am reading"), ".")],
          translation: "I am reading a <b>longer</b> book.",
          options: meanings([["acc", "Accusative singular"], ["nom", "Nominative singular"], ["abl", "Ablative singular"], ["gen", "Genitive plural"]]), answer: "acc",
          whyNot: {
            nom: "The nominative is <i>longior</i>. <b>-em</b> marks the accusative.",
            abl: "The ablative is <i>longiōre</i>, in <b>-e</b>.",
            gen: "The genitive plural is <i>longiōrum</i>."
          },
          clues: [
            { say: "It goes with <i>librum</i>, one book.", eliminates: "gen" },
            { say: "The book is what I read: it gets the action.", eliminates: "nom" }
          ],
          why: "<i>Longiōrem</i> agrees with <i>librum</i>: accusative singular masculine. <b>-iōr-</b>, then the third declension’s <b>-em</b>." },
        { id: "c26-fortior-5", type: "choice", shuffle: true, gap: true,
          prompt: "“She comes with a <u>more faithful</u> friend.”" + GAP_PROMPT,
          words: [CUM("Cum"), n("amīcō", "accomp", "amīcus"), T(dgq("fidēliōre", "abl", "fidēlis", "amīcō")), P(v("venit", "veniō", "she comes"), ".")],
          translation: "She comes with a <b>more faithful</b> friend.",
          options: forms(["fidēliōre", "fidēliōrī", "fidēlī", "fidēliōrem"]), answer: "fidēliōre",
          whyNot: {
            "fidēliōrī": "<i>Fidēliōrī</i> is the dative. After <i>cum</i> comes an ablative, and the comparative’s ends in <b>-e</b>.",
            "fidēlī": "<i>Fidēlī</i> is the plain word: “faithful”, not “more faithful”.",
            "fidēliōrem": "<i>Fidēliōrem</i> is accusative. <i>Amīcō</i>, after <i>cum</i>, is ablative."
          },
          clues: [
            { say: "“More faithful” needs <b>-iōr-</b>.", eliminates: "fidēlī" },
            { say: "<i>Cum</i> takes the ablative.", eliminates: "fidēliōrem" }
          ],
          why: "<i>Amīcō</i> is ablative after <i>cum</i>, so the comparative is too, and its ablative ends in <b>-e</b>. No i-stem." },
        { id: "c26-fortior-6", type: "choice", shuffle: true,
          prompt: "<i>clārior, clārius</i>: which is its dative singular?",
          options: forms(["clāriōrī", "clāriōre", "clārō", "clāriōris"]), answer: "clāriōrī",
          whyNot: {
            "clāriōre": "<i>Clāriōre</i> is the ablative: the comparative’s ablative ends in <b>-e</b>.",
            "clārō": "<i>Clārō</i> is the plain word <i>clārus</i>: no <b>-iōr-</b> in it.",
            "clāriōris": "<i>Clāriōris</i> is the genitive singular."
          },
          clues: [
            { say: "A comparative keeps <b>-iōr-</b> before its ending.", eliminates: "clārō" },
            { say: "<b>-is</b> is the genitive.", eliminates: "clāriōris" }
          ],
          why: "Dative singular in <b>-ī</b>, as in the third declension: <i>rēgī</i>, <i>labōrī</i>. The ablative is the one in <b>-e</b>." },
        { id: "c26-fortior-7", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Carmen", "acc", "carmen"), T(dg("dulcius", "acc", "dulcis", "sweeter", "Carmen")), P(v("audiō", "audiō", "I hear"), ".")],
          translation: "I hear a <b>sweeter</b> song.",
          options: meanings([["acc", "Accusative singular"], ["nom", "Nominative singular"], ["gen", "Genitive singular"], ["abl", "Ablative singular"]]), answer: "acc",
          whyNot: {
            nom: "<i>Dulcius</i> can be a nominative, but here the song is what I hear: the object.",
            gen: "The genitive is <i>dulciōris</i>.",
            abl: "The ablative is <i>dulciōre</i>."
          },
          clues: [
            { say: "The verb is <i>audiō</i>: “I” is its subject.", eliminates: "nom" },
            { say: "No <b>-iōr-</b> here: this is the form in <b>-ius</b>.", eliminates: "gen" }
          ],
          why: "The neuter <b>-ius</b> is nominative and accusative alike. <i>Carmen dulcius</i> is what I hear: accusative, like every object." },
        { id: "c26-fortior-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>braver</u> soldiers remain.”" + GAP_PROMPT,
          words: [n("Mīlitēs", "nom", "mīles"), T(dgq("fortiōrēs", "nom", "fortis", "Mīlitēs")), P(v("manent", "(re)maneō", "remain"), ".")],
          translation: "The <b>braver</b> soldiers remain.",
          options: forms(["fortiōrēs", "fortiōra", "fortēs", "fortiōris"]), answer: "fortiōrēs",
          whyNot: {
            "fortiōra": "<i>Fortiōra</i> is the neuter plural. <i>Mīlitēs</i> is masculine.",
            "fortēs": "<i>Fortēs</i> is the plain word: “brave”, not “braver”.",
            "fortiōris": "<i>Fortiōris</i> is the genitive singular, and the soldiers are the subject."
          },
          clues: [
            { say: "“Braver” needs <b>-iōr-</b>.", eliminates: "fortēs" },
            { say: "<i>Mīlitēs</i> is not neuter.", eliminates: "fortiōra" }
          ],
          why: "<i>Mīlitēs</i> is nominative plural masculine, and the comparative matches it: <b>-iōr-</b> with the third declension’s <b>-ēs</b>." },
        { id: "c26-fortior-9", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Dōna", "acc", "dōnum"), n("puerīs", "dat", "puer"), T(dg("fēlīciōribus", "dat", "fēlīx", "luckier", "puerīs")), P(v("dat", "dō", "she gives"), ".")],
          translation: "She gives gifts to the <b>luckier</b> boys.",
          options: meanings([["dat", "Dative plural"], ["abl", "Ablative plural"], ["gen", "Genitive plural"], ["acc", "Accusative plural"]]), answer: "dat",
          whyNot: {
            abl: "The form could be ablative, but the boys receive the gifts: <i>puerīs</i> is dative here.",
            gen: "The genitive plural is <i>fēlīciōrum</i>.",
            acc: "The accusative plural is <i>fēlīciōrēs</i>."
          },
          clues: [
            { say: "<b>-ibus</b> is not the ending <b>-um</b>.", eliminates: "gen" },
            { say: "It goes with <i>puerīs</i>: who receives the gifts?", eliminates: "abl" }
          ],
          why: "<b>-iōribus</b> serves the dative and the ablative plural. The boys receive the gifts, so <i>puerīs fēlīciōribus</i> is dative." },
        { id: "c26-fortior-10", type: "choice", shuffle: true,
          prompt: "<i>brevior, brevius</i>: which is its genitive singular?",
          options: forms(["breviōris", "brevis", "breviōrēs", "breviōrī"]), answer: "breviōris",
          whyNot: {
            "brevis": "<i>Brevis</i> is the plain word: no <b>-iōr-</b> in it.",
            "breviōrēs": "<i>Breviōrēs</i> is plural: nominative or accusative.",
            "breviōrī": "<i>Breviōrī</i> is the dative singular."
          },
          clues: [
            { say: "A comparative keeps <b>-iōr-</b> before its ending.", eliminates: "brevis" },
            { say: "<b>-ēs</b> is plural.", eliminates: "breviōrēs" }
          ],
          why: "Genitive singular in <b>-is</b>, as in the third declension: “of the shorter one”. One form for all three genders." },
        { id: "c26-fortior-11", type: "choice", shuffle: true, gap: true,
          prompt: "“We have <u>more certain</u> plans.”" + GAP_PROMPT,
          words: [n("Cōnsilia", "acc", "cōnsilium"), T(dgq("certiōra", "acc", "certus", "Cōnsilia", "certain")), P(v("habēmus", "habeō", "we have"), ".")],
          translation: "We have <b>more certain</b> plans.",
          options: forms(["certiōra", "certiōrēs", "certa", "certius"]), answer: "certiōra",
          whyNot: {
            "certiōrēs": "<i>Certiōrēs</i> is masculine or feminine. <i>Cōnsilia</i> is neuter.",
            "certa": "<i>Certa</i> is the plain word: “certain”, not “more certain”.",
            "certius": "<i>Certius</i> is the neuter singular. <i>Cōnsilia</i> is plural."
          },
          clues: [
            { say: "<i>Cōnsilia</i> is neuter.", eliminates: "certiōrēs" },
            { say: "<i>Cōnsilia</i> is more than one plan.", eliminates: "certius" }
          ],
          why: "Neuter plural in <b>-a</b>, not <b>-ia</b>: the comparative is no i-stem. It matches <i>cōnsilia</i>." },
        { id: "c26-fortior-12", type: "choice", shuffle: true,
          prompt: "Which of these is <b>not</b> a form of the comparative <i>fortior</i>?",
          options: forms(["fortium", "fortiōrum", "fortius", "fortiōra"]), answer: "fortium",
          whyNot: {
            "fortiōrum": "<i>Fortiōrum</i> is the comparative’s genitive plural.",
            "fortius": "<i>Fortius</i> is the comparative’s neuter singular.",
            "fortiōra": "<i>Fortiōra</i> is the comparative’s neuter plural."
          },
          clues: [
            { say: "<b>-ius</b> is the comparative’s neuter singular.", eliminates: "fortius" },
            { say: "<b>-iōr-</b> is the comparative’s mark.", eliminates: "fortiōra" }
          ],
          why: "It is the plain word’s genitive plural, an i-stem: “of the brave”. The comparative’s genitive plural is <i>fortiōrum</i>." },
        { id: "c26-fortior-13", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Nōmina", "acc", "nōmen"), n("virōrum", "gen", "vir"), T(dg("fortiōrum", "gen", "fortis", "braver", "virōrum")), P(v("sciō", "sciō", "I know"), ".")],
          translation: "I know the names of the <b>braver</b> men.",
          options: meanings([["gen", "Genitive plural"], ["acc", "Accusative singular"], ["nom", "Nominative singular"], ["dat", "Dative plural"]]), answer: "gen",
          whyNot: {
            acc: "The accusative singular is <i>fortiōrem</i>, or <i>fortius</i> for a neuter.",
            nom: "The nominative is <i>fortior</i>, neuter <i>fortius</i>.",
            dat: "The dative plural is <i>fortiōribus</i>."
          },
          clues: [
            { say: "It goes with <i>virōrum</i>.", eliminates: "nom" },
            { say: "After <b>-iōr-</b> stands <b>-um</b>, not <b>-ibus</b>.", eliminates: "dat" }
          ],
          why: "<i>Fortiōrum</i> agrees with <i>virōrum</i>: genitive plural. The comparative has <b>-um</b> where the plain word has <i>fortium</i>." },
        { id: "c26-fortior-14", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [x("Dē", "dē", "about"), AFTER(n("rēbus", "abl", "rēs"), "dē"), T(dg("graviōribus", "abl", "gravis", "more serious", "rēbus")), P(v("dīcit", "dīcō", "he speaks"), ".")],
          translation: "He speaks about <b>more serious</b> matters.",
          options: meanings([["abl", "Ablative plural"], ["dat", "Dative plural"], ["acc", "Accusative plural"], ["gen", "Genitive plural"]]), answer: "abl",
          whyNot: {
            dat: "The form could be dative, but <i>dē</i> takes the ablative: <i>rēbus</i> is ablative here.",
            acc: "The accusative plural is <i>graviōrēs</i>, neuter <i>graviōra</i>.",
            gen: "The genitive plural is <i>graviōrum</i>."
          },
          clues: [
            { say: "<b>-ibus</b> is not the ending <b>-um</b>.", eliminates: "gen" },
            { say: "It goes with <i>rēbus</i>, after <i>dē</i>.", eliminates: "dat" }
          ],
          why: "<b>-iōribus</b> serves the dative and the ablative plural. After <i>dē</i> it is ablative, like <i>rēbus</i>." }
      ]
    },
    /* ============================ FILE 4 ============================ */
    {
      id: "c26-agree", n: 4, title: "A Match in Three Ways", notebook: "c26-fortior",
      blurb: "Both degrees agree with their noun: case, number, gender.",
      briefing: [
        { mood: "wave",
          say: "A degree is still an adjective, Detective. It agrees with its noun in <b>case, number and gender</b>, just as <i>fortis</i> and <i>magnus</i> do." },
        { mood: "point",
          say: "The superlative is the easy one: it declines like <i>magnus, magna, magnum</i>. <i>Rēx fortissimus</i>, <i>rēgīna fortissima</i>, <i>dōnum cārissimum</i>." },
        { mood: "think", show: "recap",
          say: "The comparative has its own endings, one set for masculine and feminine: <i>rēx fortior</i>, <i>rēgīna fortior</i>. The neuter: <i>dōnum cārius</i>." },
        { mood: "search",
          say: "The endings need not look alike: <i>nautam fortiōrem</i>, <i>nauta fortissimus</i>. Match case, number and gender, not letters." },
        { mood: "point", point: "notebook",
          say: "Ask the noun three things: which case, how many, which gender. Then pick the form. Both charts are in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "rēx fortior, rēgīna fortior, dōnum cārius" },
          { k: "nom", text: "rēx fortissimus, rēgīna fortissima" },
          { k: "acc", text: "nautam fortiōrem; urbem clārissimam" },
          { k: "abl", text: "cum amīcō fidēliōre; in urbe clārissimā" },
          { k: "gen", text: "virōrum fortiōrum; amīcōrum cārissimōrum" }
        ]
      },
      questions: [
        { id: "c26-agree-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>most powerful</u> king rules.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), T(dgq("potentissimus", "nom", "potēns", "Rēx")), P(v("regit", "regō", "rules"), ".")],
          translation: "The <b>most powerful</b> king rules.",
          options: forms(["potentissimus", "potentissimum", "potentissima", "potentior"]), answer: "potentissimus",
          whyNot: {
            "potentissimum": "<i>Potentissimum</i> is neuter, or an accusative. <i>Rēx</i> is the subject, and masculine.",
            "potentissima": "<i>Potentissima</i> is feminine. <i>Rēx</i> is masculine.",
            "potentior": "<i>Potentior</i> is the comparative: “more powerful”."
          },
          clues: [
            { say: "“Most” is not “more”.", eliminates: "potentior" },
            { say: "<i>Rēx</i> is masculine.", eliminates: "potentissima" }
          ],
          why: "<i>Rēx</i> is nominative singular masculine, so the superlative ends like <i>magnus</i>: <b>-issimus</b>." },
        { id: "c26-agree-2", type: "choice", shuffle: true, gap: true,
          prompt: "“I see the <u>most famous</u> city.”" + GAP_PROMPT,
          words: [n("Urbem", "acc", "urbs"), T(dgq("clārissimam", "acc", "clārus", "Urbem", "famous")), P(v("videō", "videō", "I see"), ".")],
          translation: "I see the <b>most famous</b> city.",
          options: forms(["clārissimam", "clārissimum", "clārissima", "clāriōrem"]), answer: "clārissimam",
          whyNot: {
            "clārissimum": "<i>Clārissimum</i> is masculine or neuter. <i>Urbem</i> is feminine.",
            "clārissima": "<i>Clārissima</i> is nominative. <i>Urbem</i> is accusative: the city is what I see.",
            "clāriōrem": "<i>Clāriōrem</i> is the comparative: “more famous”."
          },
          clues: [
            { say: "<i>Urbs</i> is feminine.", eliminates: "clārissimum" },
            { say: "“Most” is not “more”.", eliminates: "clāriōrem" }
          ],
          why: "<i>Urbem</i> is accusative singular feminine, so: <b>-issimam</b>, like <i>magnam</i>. Case, number and gender match, not the letters." },
        { id: "c26-agree-3", type: "choice", shuffle: true,
          prompt: "Which noun can <i>fortiōrī</i> describe?",
          options: forms(["nautae", "nautam", "nautā", "nautīs"]), answer: "nautae",
          whyNot: {
            "nautam": "<i>Nautam</i> is accusative: beside it stands <i>fortiōrem</i>.",
            "nautā": "<i>Nautā</i> is ablative: beside it stands <i>fortiōre</i>, in <b>-e</b>.",
            "nautīs": "<i>Nautīs</i> is plural: beside it stands <i>fortiōribus</i>."
          },
          clues: [
            { say: "<b>-ī</b> is the comparative’s dative singular.", eliminates: "nautā" },
            { say: "One sailor, not several.", eliminates: "nautīs" }
          ],
          why: "<i>Fortiōrī</i> is dative singular, and this form of <i>nauta</i> can be too: “to the braver sailor”. Case and number match, not letters." },
        { id: "c26-agree-4", type: "choice", shuffle: true, gap: true,
          prompt: "“This gift is <u>dearer</u>.”" + GAP_PROMPT,
          words: [A(pr("Hoc", "nom", "hic", "this"), "dōnum"), n("dōnum", "nom", "dōnum"), T(dgq("cārius", "nom", "cārus", "dōnum")), P(v("est", "sum", "is"), ".")],
          translation: "This gift is <b>dearer</b>.",
          options: forms(["cārius", "cārior", "cārum", "cārissimum"]), answer: "cārius",
          whyNot: {
            "cārior": "<i>Cārior</i> is masculine or feminine. <i>Dōnum</i> is neuter.",
            "cārum": "<i>Cārum</i> is the plain word: “dear”, not “dearer”.",
            "cārissimum": "<i>Cārissimum</i> is the superlative: “dearest”."
          },
          clues: [
            { say: "<i>Dōnum</i> is neuter.", eliminates: "cārior" },
            { say: "“Dearer”, not “dearest”.", eliminates: "cārissimum" }
          ],
          why: "<i>Dōnum</i> is neuter, so the comparative takes <b>-ius</b>, its one neuter form for the subject and the object." },
        { id: "c26-agree-5", type: "choice", shuffle: true, gap: true,
          prompt: "“She stays in the <u>most ancient</u> city.”" + GAP_PROMPT,
          words: [IN("In", "in, on"), AFTER(n("urbe", "abl", "urbs"), "in"), T(dgq("antīquissimā", "abl", "antīquus", "urbe")), P(v("manet", "(re)maneō", "she stays"), ".")],
          translation: "She stays in the <b>most ancient</b> city.",
          options: forms(["antīquissimā", "antīquissimō", "antīquissimam", "antīquiōre"]), answer: "antīquissimā",
          whyNot: {
            "antīquissimō": "<i>Antīquissimō</i> is masculine or neuter. <i>Urbe</i> is feminine.",
            "antīquissimam": "<i>Antīquissimam</i> is accusative. <i>Urbe</i>, after <i>in</i>, is ablative.",
            "antīquiōre": "<i>Antīquiōre</i> is the comparative: “more ancient”."
          },
          clues: [
            { say: "<i>Urbs</i> is feminine.", eliminates: "antīquissimō" },
            { say: "“Most” is not “more”.", eliminates: "antīquiōre" }
          ],
          why: "<i>Urbe</i> is ablative singular feminine, so the superlative is too: <b>-issimā</b>, like <i>magnā</i>." },
        { id: "c26-agree-6", type: "choice", shuffle: true, gap: true,
          prompt: "“I praise the <u>braver</u> sailor.”" + GAP_PROMPT,
          words: [n("Nautam", "acc", "nauta"), T(dg("fortiōrem", "acc", "fortis", "braver", "Nautam")), P(v("laudō", "laudō", "I praise"), ".")],
          translation: "I praise the <b>braver</b> sailor.",
          options: forms(["fortiōrem", "fortius", "fortior", "fortiōre"]), answer: "fortiōrem",
          whyNot: {
            "fortius": "<i>Fortius</i> is the neuter. <i>Nautam</i> is masculine.",
            "fortior": "<i>Fortior</i> is nominative. <i>Nautam</i> is accusative: the sailor is the one I praise.",
            "fortiōre": "<i>Fortiōre</i> is ablative. <i>Nautam</i> is accusative."
          },
          clues: [
            { say: "A sailor is not neuter.", eliminates: "fortius" },
            { say: "<i>Nautam</i> gets the action.", eliminates: "fortior" }
          ],
          why: "<i>Nautam</i> is accusative singular masculine: <b>-iōrem</b>. The two endings need not look alike." },
        { id: "c26-agree-7", type: "choice", shuffle: true, gap: true,
          prompt: "“I love the gifts of the <u>dearest</u> friends.”" + GAP_PROMPT,
          words: [n("Dōna", "acc", "dōnum"), n("amīcōrum", "gen", "amīcus"), T(dgq("cārissimōrum", "gen", "cārus", "amīcōrum")), P(v("amō", "amō", "I love"), ".")],
          translation: "I love the gifts of the <b>dearest</b> friends.",
          options: forms(["cārissimōrum", "cārissimārum", "cārissimōs", "cāriōrum"]), answer: "cārissimōrum",
          whyNot: {
            "cārissimārum": "<i>Cārissimārum</i> is feminine. <i>Amīcōrum</i> is masculine.",
            "cārissimōs": "<i>Cārissimōs</i> is accusative. <i>Amīcōrum</i> is genitive: “of the friends”.",
            "cāriōrum": "<i>Cāriōrum</i> is the comparative: “of the dearer ones”."
          },
          clues: [
            { say: "“Dearest”, not “dearer”.", eliminates: "cāriōrum" },
            { say: "<i>Amīcōrum</i> is “of the friends”: genitive.", eliminates: "cārissimōs" }
          ],
          why: "<i>Amīcōrum</i> is genitive plural masculine, and the superlative matches it like <i>magnōrum</i>: <b>-issimōrum</b>." },
        { id: "c26-agree-8", type: "choice", shuffle: true,
          prompt: "Which noun can <i>dulciōra</i> describe?",
          options: forms(["carmina", "carmen", "carminis", "carminum"]), answer: "carmina",
          whyNot: {
            "carmen": "<i>Carmen</i> is one song: beside it stands <i>dulcius</i>.",
            "carminis": "<i>Carminis</i> is genitive singular: beside it stands <i>dulciōris</i>.",
            "carminum": "<i>Carminum</i> is genitive plural: beside it stands <i>dulciōrum</i>."
          },
          clues: [
            { say: "<b>-iōra</b> is plural.", eliminates: "carmen" },
            { say: "<b>-iōra</b> is nominative or accusative.", eliminates: "carminis" }
          ],
          why: "<i>Dulciōra</i> is the neuter plural, nominative or accusative, and so is this form of <i>carmen</i>: “sweeter songs”." },
        { id: "c26-agree-9", type: "choice", shuffle: true, gap: true,
          prompt: "“He came with the <u>most faithful</u> soldiers.”" + GAP_PROMPT,
          words: [CUM("Cum"), n("mīlitibus", "accomp", "mīles"), T(dgq("fidēlissimīs", "abl", "fidēlis", "mīlitibus")), P(v("vēnit", "veniō", "he came"), ".")],
          translation: "He came with the <b>most faithful</b> soldiers.",
          options: forms(["fidēlissimīs", "fidēlissimōs", "fidēlissimī", "fidēliōribus"]), answer: "fidēlissimīs",
          whyNot: {
            "fidēlissimōs": "<i>Fidēlissimōs</i> is accusative. <i>Mīlitibus</i>, after <i>cum</i>, is ablative.",
            "fidēlissimī": "<i>Fidēlissimī</i> is nominative plural, or genitive singular. After <i>cum</i> comes an ablative.",
            "fidēliōribus": "<i>Fidēliōribus</i> is the comparative: “more faithful”."
          },
          clues: [
            { say: "<i>Cum</i> takes the ablative.", eliminates: "fidēlissimōs" },
            { say: "“Most” is not “more”.", eliminates: "fidēliōribus" }
          ],
          why: "<i>Mīlitibus</i> is ablative plural. The superlative’s ablative plural is <b>-issimīs</b>, like <i>magnīs</i>: the endings need not look alike." },
        { id: "c26-agree-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>sweetest</u> songs delight us.”" + GAP_PROMPT,
          words: [n("Carmina", "nom", "carmen"), T(dgq("dulcissima", "nom", "dulcis", "Carmina")), pr("nōs", "acc", "ego", "us"), P(v("dēlectant", "dēlectō", "delight"), ".")],
          translation: "The <b>sweetest</b> songs delight us.",
          options: forms(["dulcissima", "dulcissimae", "dulcissimum", "dulciōra"]), answer: "dulcissima",
          whyNot: {
            "dulcissimae": "<i>Dulcissimae</i> is feminine. <i>Carmina</i> is neuter plural.",
            "dulcissimum": "<i>Dulcissimum</i> is singular. <i>Carmina</i> is plural.",
            "dulciōra": "<i>Dulciōra</i> is the comparative: “sweeter”."
          },
          clues: [
            { say: "<i>Carmina</i> is more than one song.", eliminates: "dulcissimum" },
            { say: "“Sweetest”, not “sweeter”.", eliminates: "dulciōra" }
          ],
          why: "<i>Carmina</i> is neuter plural, so the superlative ends like <i>magna</i>: <b>-issima</b>." },
        { id: "c26-agree-11", type: "choice", shuffle: true, gap: true,
          prompt: "“She praises the plans of the <u>wiser</u> leader.”" + GAP_PROMPT,
          words: [n("Cōnsilia", "acc", "cōnsilium"), n("ducis", "gen", "dux"), T(dgq("sapientiōris", "gen", "sapiēns", "ducis")), P(v("laudat", "laudō", "she praises"), ".")],
          translation: "She praises the plans of the <b>wiser</b> leader.",
          options: forms(["sapientiōris", "sapientiōrī", "sapientis", "sapientiōrēs"]), answer: "sapientiōris",
          whyNot: {
            "sapientiōrī": "<i>Sapientiōrī</i> is dative. <i>Ducis</i> is genitive: “of the leader”.",
            "sapientis": "<i>Sapientis</i> is the plain word: “wise”, not “wiser”.",
            "sapientiōrēs": "<i>Sapientiōrēs</i> is plural. <i>Ducis</i> is one leader."
          },
          clues: [
            { say: "“Wiser” needs <b>-iōr-</b>.", eliminates: "sapientis" },
            { say: "One leader, not several.", eliminates: "sapientiōrēs" }
          ],
          why: "<i>Ducis</i> is genitive singular, and the comparative’s genitive ends in <b>-is</b> as well: <b>-iōris</b>." },
        { id: "c26-agree-12", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>bravest</u> sailor is sailing.”" + GAP_PROMPT,
          words: [n("Nauta", "nom", "nauta"), T(dgq("fortissimus", "nom", "fortis", "Nauta")), P(v("nāvigat", "nāvigō", "is sailing"), ".")],
          translation: "The <b>bravest</b> sailor is sailing.",
          options: forms(["fortissimus", "fortissima", "fortissimum", "fortior"]), answer: "fortissimus",
          whyNot: {
            "fortissima": "<i>Nauta</i> ends in <b>-a</b> but is masculine: the superlative takes <b>-us</b>, not <b>-a</b>.",
            "fortissimum": "<i>Fortissimum</i> is accusative or neuter. <i>Nauta</i> is the subject.",
            "fortior": "<i>Fortior</i> is the comparative: “braver”."
          },
          clues: [
            { say: "A sailor is masculine, whatever the ending of <i>nauta</i>.", eliminates: "fortissima" },
            { say: "“Bravest”, not “braver”.", eliminates: "fortior" }
          ],
          why: "<i>Nauta</i> is nominative singular masculine: <b>-issimus</b>. Agree in gender, do not rhyme." },
        { id: "c26-agree-13", type: "choice", shuffle: true, gap: true,
          prompt: "“We praise the <u>most learned</u> teachers.”" + GAP_PROMPT,
          words: [n("Magistrōs", "acc", "magister"), T(dgq("doctissimōs", "acc", "doctus", "Magistrōs")), P(v("laudāmus", "laudō", "we praise"), ".")],
          translation: "We praise the <b>most learned</b> teachers.",
          options: forms(["doctissimōs", "doctissimī", "doctissimīs", "doctiōrēs"]), answer: "doctissimōs",
          whyNot: {
            "doctissimī": "<i>Doctissimī</i> is nominative. <i>Magistrōs</i> is accusative: the teachers get the praise.",
            "doctissimīs": "<i>Doctissimīs</i> is dative or ablative. <i>Magistrōs</i> is accusative.",
            "doctiōrēs": "<i>Doctiōrēs</i> is the comparative: “more learned”."
          },
          clues: [
            { say: "The teachers get the action.", eliminates: "doctissimī" },
            { say: "“Most” is not “more”.", eliminates: "doctiōrēs" }
          ],
          why: "<i>Magistrōs</i> is accusative plural masculine, and the superlative matches it like <i>magnōs</i>: <b>-issimōs</b>." },
        { id: "c26-agree-14", type: "choice", shuffle: true, gap: true,
          prompt: "“He gives a book to the <u>happiest</u> boy.”" + GAP_PROMPT,
          words: [n("Puerō", "dat", "puer"), T(dgq("beātissimō", "dat", "beātus", "Puerō")), n("librum", "acc", "liber"), P(v("dat", "dō", "he gives"), ".")],
          translation: "He gives a book to the <b>happiest</b> boy.",
          options: forms(["beātissimō", "beātissimōs", "beātissimī", "beātiōrī"]), answer: "beātissimō",
          whyNot: {
            "beātissimōs": "<i>Beātissimōs</i> is accusative plural. <i>Puerō</i> is dative: one boy receives the book.",
            "beātissimī": "<i>Beātissimī</i> is genitive singular, or nominative plural. <i>Puerō</i> is dative.",
            "beātiōrī": "<i>Beātiōrī</i> is the comparative: “happier”."
          },
          clues: [
            { say: "One boy receives the book.", eliminates: "beātissimōs" },
            { say: "“Happiest”, not “happier”.", eliminates: "beātiōrī" }
          ],
          why: "<i>Puerō</i> is dative singular masculine, so the superlative ends like <i>magnō</i>: <b>-issimō</b>." }
      ]
    },
    /* ============================ FILE 5 ============================ */
    {
      id: "c26-rather", n: 5, title: "Rather, Too, Very", notebook: "c26-comparison",
      blurb: "Nothing compared: rather long, too long, very long.",
      briefing: [
        { mood: "wave",
          say: "Sometimes nothing is compared at all, Detective. Then a comparative says more than <b>usual</b>: <i>lūx clārior</i>, “a <b>rather</b> bright light”." },
        { mood: "point",
          say: "Or it says more than is <b>good</b>: <i>cēna brevior</i>, “<b>too</b> short a dinner”. The story around it tells you which." },
        { mood: "think", show: "recap",
          say: "A superlative with nothing compared says <b>very</b>: <i>cēna brevissima</i>, “a very short dinner”." },
        { mood: "search",
          say: "So look around first. Is a second thing named? Then “-er” or “-est”. Is none named? Then “rather”, “too” or “very” may fit better." },
        { mood: "point", point: "notebook",
          say: "One Latin form, several English ways. The note under the chart in your <b>Notebook</b> lists them." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "lūx clārior: a rather bright light" },
          { k: "nom", text: "cēna brevior: too short a dinner" },
          { k: "nom", text: "cēna brevissima: a very short dinner" },
          { k: "nom", text: "fortior: braver, rather brave, too brave" },
          { k: "nom", text: "fortissimus: bravest, very brave" }
        ]
      },
      questions: [
        { id: "c26-rather-1", type: "choice", shuffle: true,
          prompt: "Nothing is compared. " + SAYS("lūx clārior"),
          options: meanings([["pos", "a bright light"], ["rather", "a rather bright light"], ["very", "a very bright light"], ["sup", "the brightest light"]]), answer: "rather",
          whyNot: {
            pos: "“A bright light” is the positive: <i>lūx clāra</i>.",
            very: "“Very bright” is a way to say the superlative: <i>lūx clārissima</i>.",
            sup: "“The brightest” is the superlative: <i>lūx clārissima</i>."
          },
          clues: [
            { say: "<b>-ior</b> is not the plain word.", eliminates: "pos" },
            { say: "No <b>-issim-</b> here: it is not “the brightest”.", eliminates: "sup" }
          ],
          why: "With nothing to compare it to, a comparative can say “rather”: more than usual. <i>Lūx clārior</i>, “a rather bright light”." },
        { id: "c26-rather-2", type: "choice", shuffle: true,
          prompt: "Nothing is compared. " + SAYS("Cēna erat brevior."),
          options: meanings([["pos", "The dinner was short."], ["too", "The dinner was too short."], ["very", "The dinner was very short."], ["sup", "The dinner was the shortest."]]), answer: "too",
          whyNot: {
            pos: "Plain “short” is the positive: <i>brevis</i>.",
            very: "“Very short” is a way to say the superlative: <i>brevissima</i>.",
            sup: "“The shortest” is the superlative: <i>brevissima</i>."
          },
          clues: [
            { say: "<b>-ior</b> is not the plain word.", eliminates: "pos" },
            { say: "No <b>-issim-</b> here.", eliminates: "sup" }
          ],
          why: "With nothing to compare it to, a comparative can say “too”: more than is good. <i>Cēna brevior</i>, “too short a dinner”." },
        { id: "c26-rather-3", type: "choice", shuffle: true,
          prompt: "Nothing is compared. " + SAYS("Nox erat longissima."),
          options: meanings([["pos", "The night was long."], ["rather", "The night was rather long."], ["too", "The night was too long."], ["very", "The night was very long."]]), answer: "very",
          whyNot: {
            pos: "Plain “long” is the positive: <i>longa</i>.",
            rather: "“Rather long” is a way to say the comparative: <i>longior</i>.",
            too: "“Too long” is a way to say the comparative: <i>longior</i>."
          },
          clues: [
            { say: "<b>-issima</b> is not the plain word.", eliminates: "pos" },
            { say: "“Too” goes with <b>-ior</b>.", eliminates: "too" }
          ],
          why: "With nothing to compare it to, a superlative can say “very”: <i>nox longissima</i>, “a very long night”." },
        { id: "c26-rather-4", type: "choice", shuffle: true,
          prompt: LATIN("The law is too harsh."),
          options: forms(["Lēx acerbior est.", "Lēx acerba est.", "Lēx acerbissima est.", "Lēgēs acerbae sunt."]), answer: "Lēx acerbior est.",
          whyNot: {
            "Lēx acerba est.": "<i>Acerba</i> is the plain word: “The law is harsh.”",
            "Lēx acerbissima est.": "<i>Acerbissima</i> is the superlative: “The law is very harsh.”",
            "Lēgēs acerbae sunt.": "That is plural and plain: “The laws are harsh.”"
          },
          clues: [
            { say: "One law, not several.", eliminates: "Lēgēs acerbae sunt." },
            { say: "“Too harsh” is more than plain “harsh”.", eliminates: "Lēx acerba est." }
          ],
          why: "“Too” is more than is good, and the comparative says it: <i>acerbior</i>, “too harsh” or “rather harsh”." },
        { id: "c26-rather-5", type: "choice", shuffle: true,
          prompt: LATIN("Sleep is very sweet."),
          options: forms(["Somnus dulcissimus est.", "Somnus dulcior est.", "Somnus dulcis est.", "Somnī dulcēs sunt."]), answer: "Somnus dulcissimus est.",
          whyNot: {
            "Somnus dulcior est.": "<i>Dulcior</i> is the comparative: “rather sweet” or “too sweet”.",
            "Somnus dulcis est.": "<i>Dulcis</i> is the plain word: “Sleep is sweet.”",
            "Somnī dulcēs sunt.": "That is plural and plain, with no “very”."
          },
          clues: [
            { say: "<i>Somnus</i> is singular here.", eliminates: "Somnī dulcēs sunt." },
            { say: "“Very sweet” is more than plain “sweet”.", eliminates: "Somnus dulcis est." }
          ],
          why: "With nothing compared, “very” is the superlative’s word: <i>dulcissimus</i>, masculine like <i>somnus</i>." },
        { id: "c26-rather-6", type: "sentence", shuffle: true, prompt: SHADE_PROMPT,
          words: [n("Magister", "nom", "magister"), T(dgq("doctissimus", "nom", "doctus", "Magister")), P(v("est", "sum", "is"), ".")],
          translation: "The teacher is <b>very learned</b>.",
          options: meanings([["pos", "learned"], ["rather", "rather learned"], ["too", "too learned"], ["very", "very learned"]]), answer: "very",
          whyNot: {
            pos: "Plain “learned” is the positive: <i>doctus</i>.",
            rather: "“Rather” goes with the comparative: <i>doctior</i>.",
            too: "“Too” goes with the comparative: <i>doctior</i>."
          },
          clues: [
            { say: "<b>-issimus</b> is not the plain word.", eliminates: "pos" },
            { say: "“Too” goes with <b>-ior</b>.", eliminates: "too" }
          ],
          why: "<i>Doctissimus</i> is a superlative. No others are named, so English says “very learned”: more than usual." },
        { id: "c26-rather-7", type: "sentence", shuffle: true, prompt: SHADE_PROMPT,
          words: [A(pr("Illa", "nom", "ille", "that"), "fābula"), n("fābula", "nom", "fābula"), v("est", "sum", "is"), T(P(dgq("longior", "nom", "longus", "fābula"), "."))],
          translation: "That story is <b>too long</b>.",
          options: meanings([["pos", "long"], ["too", "too long"], ["very", "very long"], ["sup", "the longest"]]), answer: "too",
          whyNot: {
            pos: "Plain “long” is the positive: <i>longus</i>.",
            very: "“Very long” is a way to say the superlative: <i>longissimus</i>.",
            sup: "“The longest” is the superlative: <i>longissimus</i>."
          },
          clues: [
            { say: "<b>-ior</b> is not the plain word.", eliminates: "pos" },
            { say: "No <b>-issim-</b> here.", eliminates: "sup" }
          ],
          why: "<i>Longior</i> is a comparative with nothing beside it to compare: “too long”, more than is good, or “rather long”." },
        { id: "c26-rather-8", type: "choice", shuffle: true,
          prompt: SAYS("fortissimus omnium"),
          options: meanings([["sup", "the bravest of all"], ["very", "very brave"], ["rather", "rather brave"], ["comp", "braver than all"]]), answer: "sup",
          whyNot: {
            very: "“Very brave” fits where no others are named. Here <i>omnium</i>, “of all”, names them.",
            rather: "“Rather” goes with the comparative: <i>fortior</i>.",
            comp: "“Braver than” needs the comparative: <i>fortior</i>."
          },
          clues: [
            { say: "<i>Omnium</i> is “of all”.", eliminates: "very" },
            { say: "<b>-issimus</b> is the superlative.", eliminates: "rather" }
          ],
          why: "<i>Omnium</i>, “of all”, names the others, so here the superlative truly compares: “the bravest of all”." },
        { id: "c26-rather-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The soldier is <u>rather brave</u>.”" + GAP_PROMPT,
          words: [n("Mīles", "nom", "mīles"), T(dgq("fortior", "nom", "fortis", "Mīles")), P(v("est", "sum", "is"), ".")],
          translation: "The soldier is <b>rather brave</b>.",
          options: forms(["fortior", "fortis", "fortissimus", "fortiōrem"]), answer: "fortior",
          whyNot: {
            "fortis": "<i>Fortis</i> is the plain word: “brave”, with no “rather”.",
            "fortissimus": "<i>Fortissimus</i> is the superlative: “very brave” or “bravest”.",
            "fortiōrem": "<i>Fortiōrem</i> is accusative. The gap describes the subject, <i>mīles</i>."
          },
          clues: [
            { say: "“Rather brave” is more than plain “brave”.", eliminates: "fortis" },
            { say: "The gap describes the subject.", eliminates: "fortiōrem" }
          ],
          why: "“Rather” is the comparative’s word where nothing is compared: more than usual. <b>-ior</b>, nominative like <i>mīles</i>." },
        { id: "c26-rather-10", type: "choice", shuffle: true,
          prompt: "Nothing is compared. " + SAYS("fēmina sapientissima"),
          options: meanings([["pos", "a wise woman"], ["rather", "a rather wise woman"], ["comp", "a wiser woman"], ["very", "a very wise woman"]]), answer: "very",
          whyNot: {
            pos: "“A wise woman” is the positive: <i>fēmina sapiēns</i>.",
            rather: "“Rather wise” is a way to say the comparative: <i>sapientior</i>.",
            comp: "“Wiser” is the comparative: <i>fēmina sapientior</i>."
          },
          clues: [
            { say: "<b>-issima</b> is not the plain word.", eliminates: "pos" },
            { say: "No <b>-ior</b> here.", eliminates: "comp" }
          ],
          why: "<i>Sapientissima</i> is a superlative. Set against what is usual, not against others, it says “a very wise woman”." },
        { id: "c26-rather-11", type: "choice", shuffle: true,
          prompt: "Which of these can <i>Liber longior est</i> <b>not</b> say?",
          options: meanings([["very", "The book is very long."], ["comp", "The book is longer."], ["rather", "The book is rather long."], ["too", "The book is too long."]]), answer: "very",
          whyNot: {
            comp: "It can say that: “longer” is the comparative’s first meaning.",
            rather: "It can say that: with nothing compared, a comparative may say “rather”.",
            too: "It can say that: with nothing compared, a comparative may say “too”."
          },
          clues: [
            { say: "<b>-ior</b> says “more”: “longer” is fine.", eliminates: "comp" },
            { say: "“Too long” is more than is good: still “more”.", eliminates: "too" }
          ],
          why: "“Very” belongs to the superlative: <i>longissimus</i>. A comparative says “longer”, “rather long” or “too long”." },
        { id: "c26-rather-12", type: "choice", shuffle: true,
          prompt: LATIN("a very famous poet"),
          options: forms(["poēta clārissimus", "poēta clārior", "poēta clārus", "poētae clārī"]), answer: "poēta clārissimus",
          whyNot: {
            "poēta clārior": "<i>Clārior</i> is the comparative: “a rather famous poet” or “a more famous poet”.",
            "poēta clārus": "<i>Clārus</i> is the plain word: “a famous poet”.",
            "poētae clārī": "That is plural and plain: “famous poets”."
          },
          clues: [
            { say: "One poet, not several.", eliminates: "poētae clārī" },
            { say: "“Very famous” is more than plain “famous”.", eliminates: "poēta clārus" }
          ],
          why: "With nothing compared, “very” is the superlative’s word: <i>clārissimus</i>, masculine like <i>poēta</i>." },
        { id: "c26-rather-13", type: "sentence", shuffle: true, prompt: SHADE_PROMPT,
          words: [n("Labor", "nom", "labor"), v("erat", "sum", "was"), T(P(dgq("gravior", "nom", "gravis", "Labor"), "."))],
          translation: "The work was <b>rather heavy</b>.",
          options: meanings([["pos", "heavy"], ["rather", "rather heavy"], ["very", "very heavy"], ["sup", "the heaviest"]]), answer: "rather",
          whyNot: {
            pos: "Plain “heavy” is the positive: <i>gravis</i>.",
            very: "“Very heavy” is a way to say the superlative: <i>gravissimus</i>.",
            sup: "“The heaviest” is the superlative: <i>gravissimus</i>."
          },
          clues: [
            { say: "<b>-ior</b> is not the plain word.", eliminates: "pos" },
            { say: "No <b>-issim-</b> here.", eliminates: "sup" }
          ],
          why: "<i>Gravior</i> is a comparative with nothing beside it to compare: “rather heavy”, more than usual." },
        { id: "c26-rather-14", type: "choice", shuffle: true,
          prompt: "Nothing is compared. " + SAYS("Hoc est turpissimum."),
          options: meanings([["pos", "This is shameful."], ["rather", "This is rather shameful."], ["comp", "This is more shameful."], ["most", "This is most shameful."]]), answer: "most",
          whyNot: {
            pos: "Plain “shameful” is the positive: <i>turpe</i>.",
            rather: "“Rather” is a way to say the comparative: <i>turpius</i>.",
            comp: "“More shameful” is the comparative: <i>turpius</i>."
          },
          clues: [
            { say: "<b>-issimum</b> is not the plain word.", eliminates: "pos" },
            { say: "The comparative’s neuter ends in <b>-ius</b>.", eliminates: "comp" }
          ],
          why: "<i>Turpissimum</i> is a superlative, neuter like <i>hoc</i>. With nothing compared: “most shameful”, that is, “very shameful”." }
      ]
    },
    /* ============================ FILE 6 ============================ */
    {
      id: "c26-quam", n: 6, title: "Quam: Than, and the Same Case", notebook: "c26-quam",
      blurb: "Quam, “than”: both sides stand in the same case.",
      briefing: [
        { mood: "wave",
          say: "Two things weighed against each other, Detective. After a comparative the little word <i>quam</i> means “<b>than</b>”." },
        { mood: "point",
          say: "<i>Quam</i> has no case and gives none. The second thing simply takes the <b>same case</b> as the first." },
        { mood: "think", show: "recap",
          say: "<i>Hī librī sunt clāriōrēs quam illī</i>: “These books are more famous than those.” Both sides are nominative." },
        { mood: "search",
          say: "In a statement both turn accusative: <i>Putat tē fortiōrem quam mē esse</i>, “He thinks that you are braver than I.”" },
        { mood: "point", point: "notebook",
          say: "So find the first thing, read its case, and give the word after <i>quam</i> the same. The pattern is in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "librī clāriōrēs quam illī: both nominative" },
          { k: "acc", text: "tē fortiōrem quam mē: both accusative" },
          { k: "dat", text: "virō sapientiōrī quam rēgī: both dative" },
          { k: "nom", text: "fortior quam ego: braver than I" },
          { k: "nom", text: "quam: than, after a comparative; no case" }
        ]
      },
      questions: [
        { id: "c26-quam-1", type: "choice", shuffle: true,
          prompt: SAYS("clārior quam rēx"),
          options: meanings([["than", "more famous than the king"], ["as", "as famous as the king"], ["sup", "the most famous king"], ["rather", "a rather famous king"]]), answer: "than",
          whyNot: {
            as: "“As … as” is not what <i>quam</i> says after a comparative. It says “than”.",
            sup: "“The most famous king” would be <i>rēx clārissimus</i>, with no <i>quam</i>.",
            rather: "“Rather” fits where nothing is compared. Here <i>quam rēx</i> names a second thing."
          },
          clues: [
            { say: "<b>-ior</b> is the comparative, not the superlative.", eliminates: "sup" },
            { say: "<i>Quam rēx</i> names a second thing: something is compared.", eliminates: "rather" }
          ],
          why: "<i>Clārior</i> is “more famous”, and after a comparative <i>quam</i> is “than”: “more famous than the king”." },
        { id: "c26-quam-2", type: "sentence", shuffle: true, prompt: QUAM_PROMPT,
          words: [A(pr("Hī", "nom", "hic", "these"), "librī"), n("librī", "nom", "liber"), v("sunt", "sum", "are"), dg("clāriōrēs", "nom", "clārus", "more famous", "librī"), T(QUAMQ()), P(AQ(pr("illī", "nom", "ille", "those")), ".")],
          translation: "These books are more famous <b>than</b> those.",
          options: quams(), answer: "than",
          whyNot: {
            poss: "“As … as possible” needs a superlative right after <i>quam</i>. Here <i>illī</i> follows.",
            how: "<i>Quam</i> is “how” before a plain adjective. Here it follows a comparative.",
            rel: "The pronoun <i>quam</i> points back to a feminine noun. No such noun stands before it here."
          },
          clues: [
            { say: "The word before <i>quam</i> is a comparative: <i>clāriōrēs</i>.", eliminates: "how" },
            { say: "After <i>quam</i> comes a pronoun, not a superlative.", eliminates: "poss" }
          ],
          why: "After a comparative, <i>quam</i> is “than”. It joins the two things compared: <i>hī librī</i> and <i>illī</i>." },
        { id: "c26-quam-3", type: "choice", shuffle: true,
          prompt: SAYS("Lūx est clārior quam nox."),
          options: meanings([["than", "Light is brighter than night."], ["turn", "Night is brighter than light."], ["as", "Light is as bright as night."], ["very", "The light is very bright."]]), answer: "than",
          whyNot: {
            turn: "That turns it around. <i>Lūx</i> is the subject, and <i>nox</i> follows <i>quam</i>, “than”.",
            as: "“As … as” is not what <i>quam</i> says after a comparative. It says “than”.",
            very: "“Very bright” would be <i>clārissima</i>, and it leaves out <i>quam nox</i>."
          },
          clues: [
            { say: "<b>-ior</b> is not the superlative.", eliminates: "very" },
            { say: "The subject is <i>lūx</i>: it comes first in English too.", eliminates: "turn" }
          ],
          why: "<i>Clārior</i> is “brighter”, and <i>quam</i> after it is “than”: light, the subject, is brighter than night." },
        { id: "c26-quam-4", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [A(pr("Haec", "nom", "hic", "this"), "fābula"), n("fābula", "nom", "fābula"), v("est", "sum", "is"), dg("trīstior", "nom", "trīstis", "sadder", "fābula"), QUAM(), T(P(AQ(pr("illa", "nom", "ille", "that one")), "."))],
          translation: "This story is sadder than <b>that one</b>.",
          options: meanings([["nom", "Nominative singular"], ["acc", "Accusative singular"], ["dat", "Dative singular"], ["abl", "Ablative singular"]]), answer: "nom",
          whyNot: {
            acc: "The accusative is <i>illam</i>. And the first thing compared, <i>fābula</i>, is no accusative.",
            dat: "The dative is <i>illī</i>.",
            abl: "The ablative is <i>illā</i>, with a long <b>-ā</b>. After <i>quam</i> the case copies the first thing."
          },
          clues: [
            { say: "The dative of <i>illa</i> is <i>illī</i>.", eliminates: "dat" },
            { say: "The first thing compared is <i>haec fābula</i>, the subject.", eliminates: "acc" }
          ],
          why: "After <i>quam</i> the second thing takes the case of the first. <i>Haec fābula</i> is nominative, so <i>illa</i> is too." },
        { id: "c26-quam-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailor is braver than <u>the soldier</u>.”" + GAP_PROMPT,
          words: [n("Nauta", "nom", "nauta"), v("est", "sum", "is"), dg("fortior", "nom", "fortis", "braver", "Nauta"), QUAM(), T(P(AQ(n("mīles", "nom", "mīles")), "."))],
          translation: "The sailor is braver than <b>the soldier</b>.",
          options: forms(["mīles", "mīlitem", "mīlitī", "mīlitis"]), answer: "mīles",
          whyNot: {
            "mīlitem": "<i>Mīlitem</i> is accusative. The first thing compared, <i>nauta</i>, is nominative.",
            "mīlitī": "<i>Mīlitī</i> is dative: “to the soldier”. <i>Quam</i> asks for the case of <i>nauta</i>.",
            "mīlitis": "<i>Mīlitis</i> is genitive: “of the soldier”. <i>Quam</i> asks for the case of <i>nauta</i>."
          },
          clues: [
            { say: "No “of” in the English.", eliminates: "mīlitis" },
            { say: "No “to” in the English.", eliminates: "mīlitī" }
          ],
          why: "<i>Nauta</i> is the subject, nominative. After <i>quam</i> the second thing matches it: <i>mīles</i>, nominative too." },
        { id: "c26-quam-6", type: "choice", shuffle: true, gap: true,
          prompt: "“You are braver than <u>I</u>.”" + GAP_PROMPT,
          words: [pr("Tū", "nom", "tū", "you (sg.)"), v("es", "sum", "you (sg.) are"), dg("fortior", "nom", "fortis", "braver", "Tū"), QUAM(), T(P(AQ(pr("ego", "nom", "ego", "I")), "."))],
          translation: "You are braver than <b>I</b>.",
          options: forms(["ego", "mē", "mihi", "meī"]), answer: "ego",
          whyNot: {
            "mē": "<i>Mē</i> is accusative or ablative. The first thing compared, <i>tū</i>, is nominative.",
            "mihi": "<i>Mihi</i> is dative: “to me”. <i>Quam</i> asks for the case of <i>tū</i>.",
            "meī": "<i>Meī</i> is genitive: “of me”. <i>Quam</i> asks for the case of <i>tū</i>."
          },
          clues: [
            { say: "No “of” in the English.", eliminates: "meī" },
            { say: "No “to” in the English.", eliminates: "mihi" }
          ],
          why: "<i>Tū</i> is the subject, nominative. After <i>quam</i> the second thing matches it: <i>ego</i>. “Than I am.”" },
        { id: "c26-quam-7", type: "choice", shuffle: true, gap: true,
          prompt: "“This road is <u>longer</u> than that one.”" + GAP_PROMPT,
          words: [A(pr("Haec", "nom", "hic", "this"), "via"), n("via", "nom", "via"), v("est", "sum", "is"), T(dgq("longior", "nom", "longus", "via")), QUAM(), P(AQ(pr("illa", "nom", "ille", "that one")), ".")],
          translation: "This road is <b>longer</b> than that one.",
          options: forms(["longior", "longiōrem", "longius", "longissima"]), answer: "longior",
          whyNot: {
            "longiōrem": "<i>Longiōrem</i> is accusative. The gap describes the subject, <i>via</i>.",
            "longius": "<i>Longius</i> is neuter. <i>Via</i> is feminine: <i>longior</i>.",
            "longissima": "<i>Longissima</i> is the superlative, “longest”. “Longer than” needs the comparative."
          },
          clues: [
            { say: "“Longer” is <b>-ior</b>, not <b>-issima</b>.", eliminates: "longissima" },
            { say: "<i>Via</i> is feminine.", eliminates: "longius" }
          ],
          why: "“Longer than” is the comparative before <i>quam</i>: <i>longior</i>, nominative and feminine like <i>via</i>." },
        { id: "c26-quam-8", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Puerī", "nom", "puer"), v("sunt", "sum", "are"), dg("fēlīciōrēs", "nom", "fēlīx", "happier", "Puerī"), QUAM(), T(P(AQ(n("rēgēs", "nom", "rēx")), "."))],
          translation: "The boys are happier than <b>kings</b>.",
          options: meanings([["nom", "Nominative plural"], ["acc", "Accusative plural"], ["gen", "Genitive singular"], ["dat", "Dative plural"]]), answer: "nom",
          whyNot: {
            acc: "<i>Rēgēs</i> can be accusative, but the first thing compared, <i>puerī</i>, is nominative.",
            gen: "The genitive singular is <i>rēgis</i>.",
            dat: "The dative plural is <i>rēgibus</i>."
          },
          clues: [
            { say: "The genitive singular is <i>rēgis</i>.", eliminates: "gen" },
            { say: "The first thing compared is <i>puerī</i>, the subject.", eliminates: "acc" }
          ],
          why: "<b>-ēs</b> is nominative and accusative alike. After <i>quam</i> the case matches the first thing: <i>puerī</i>, nominative." },
        { id: "c26-quam-9", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Urbem", "acc", "urbs"), dg("antīquiōrem", "acc", "antīquus", "more ancient", "Urbem"), QUAM(), T(AQ(n("Rōmam", "acc", "Rōma"))), P(v("vīdī", "videō", "I saw"), ".")],
          translation: "I saw a city more ancient than <b>Rome</b>.",
          options: meanings([["acc", "Accusative singular"], ["nom", "Nominative singular"], ["dat", "Dative singular"], ["abl", "Ablative singular"]]), answer: "acc",
          whyNot: {
            nom: "The nominative is <i>Rōma</i>. The first thing compared, <i>urbem</i>, is an object.",
            dat: "The dative is <i>Rōmae</i>.",
            abl: "The ablative is <i>Rōmā</i>. After <i>quam</i> the case copies the first thing compared."
          },
          clues: [
            { say: "<b>-am</b> is not the dative’s ending.", eliminates: "dat" },
            { say: "The first thing compared is <i>urbem</i>, the object of <i>vīdī</i>.", eliminates: "nom" }
          ],
          why: "<i>Urbem</i> is accusative, the object of <i>vīdī</i>. After <i>quam</i> the second thing matches it: <i>Rōmam</i>." },
        { id: "c26-quam-10", type: "choice", shuffle: true, gap: true,
          prompt: "“I heard a sweeter song than <u>this one</u>.”" + GAP_PROMPT,
          words: [n("Carmen", "acc", "carmen"), dg("dulcius", "acc", "dulcis", "sweeter", "Carmen"), QUAM(), T(AQ(pr("hoc", "acc", "hic", "this one"))), P(v("audīvī", "audiō", "I heard"), ".")],
          translation: "I heard a sweeter song than <b>this one</b>.",
          options: forms(["hoc", "hunc", "huic", "huius"]), answer: "hoc",
          whyNot: {
            "hunc": "<i>Hunc</i> is masculine. The first thing compared, <i>carmen</i>, is neuter: <i>hoc</i>.",
            "huic": "<i>Huic</i> is dative: “to this one”. <i>Quam</i> asks for the case of <i>carmen</i>.",
            "huius": "<i>Huius</i> is genitive: “of this one”. <i>Quam</i> asks for the case of <i>carmen</i>."
          },
          clues: [
            { say: "No “of” in the English.", eliminates: "huius" },
            { say: "No “to” in the English.", eliminates: "huic" }
          ],
          why: "<i>Carmen</i> is the object, accusative and neuter. After <i>quam</i> the second thing matches it: <i>hoc</i>." },
        { id: "c26-quam-11", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [v("Crēdō", "crēdō", "I trust"), n("virō", "dat", "vir"), dg("sapientiōrī", "dat", "sapiēns", "wiser", "virō"), QUAM(), T(P(AQ(n("rēgī", "dat", "rēx")), "."))],
          translation: "I trust a man wiser than <b>the king</b>.",
          options: meanings([["dat", "Dative singular"], ["nom", "Nominative singular"], ["acc", "Accusative singular"], ["abl", "Ablative singular"]]), answer: "dat",
          whyNot: {
            nom: "The nominative is <i>rēx</i>. The first thing compared, <i>virō</i>, is a dative.",
            acc: "The accusative is <i>rēgem</i>.",
            abl: "The ablative is <i>rēge</i>. After <i>quam</i> the case copies the first thing compared."
          },
          clues: [
            { say: "The accusative of <i>rēx</i> is <i>rēgem</i>.", eliminates: "acc" },
            { say: "The verb is <i>crēdō</i>: “I” am its subject.", eliminates: "nom" }
          ],
          why: "<i>Crēdō</i> takes a dative: <i>virō sapientiōrī</i>. After <i>quam</i> the second thing matches it: <i>rēgī</i>, dative." },
        { id: "c26-quam-12", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [v("Putat", "putō", "he thinks"), pr("tē", "asubj", "tū", "you (sg.)"), dg("fortiōrem", "acc", "fortis", "braver", "tē"), QUAM(), T(AQ(pr("mē", "acc", "ego", "I, me"))), P(inf("esse", "sum", "to be"), ".")],
          translation: "He thinks that you are braver than <b>I</b>.",
          options: meanings([["acc", "Accusative"], ["nom", "Nominative"], ["dat", "Dative"], ["abl", "Ablative"]]), answer: "acc",
          whyNot: {
            nom: "The nominative is <i>ego</i>. In a statement the first thing, <i>tē</i>, is accusative.",
            dat: "The dative is <i>mihi</i>.",
            abl: "<i>Mē</i> can be ablative, but after <i>quam</i> it copies <i>tē</i>, the infinitive’s subject."
          },
          clues: [
            { say: "The dative of <i>ego</i> is <i>mihi</i>.", eliminates: "dat" },
            { say: "The first thing compared is <i>tē</i>, the infinitive’s subject.", eliminates: "nom" }
          ],
          why: "<i>Tū es fortior quam ego</i>, but in a statement the subject turns accusative, and so does its partner: <i>tē … quam mē</i>." },
        { id: "c26-quam-13", type: "choice", shuffle: true, gap: true,
          prompt: "“He says that this man is braver than <u>that one</u>.”" + GAP_PROMPT,
          words: [v("Ait", "ait", "he says"), pr("hunc", "asubj", "hic", "this man"), dg("fortiōrem", "acc", "fortis", "braver", "hunc"), QUAM(), T(AQ(pr("illum", "acc", "ille", "that one"))), P(inf("esse", "sum", "to be"), ".")],
          translation: "He says that this man is braver than <b>that one</b>.",
          options: forms(["illum", "ille", "illī", "illud"]), answer: "illum",
          whyNot: {
            "ille": "<i>Ille</i> is nominative. In a statement the first thing, <i>hunc</i>, is accusative.",
            "illī": "<i>Illī</i> is dative: “to that one”. <i>Quam</i> asks for the case of <i>hunc</i>.",
            "illud": "<i>Illud</i> is neuter: “that thing”. Like <i>hunc</i>, the gap is masculine."
          },
          clues: [
            { say: "<i>Hunc</i> is masculine. So is the gap.", eliminates: "illud" },
            { say: "<i>Hunc</i> is no nominative. Neither is the gap.", eliminates: "ille" }
          ],
          why: "<i>Hunc</i> is accusative, the infinitive’s subject. After <i>quam</i> the second thing matches it: <i>illum</i>." },
        { id: "c26-quam-14", type: "choice", shuffle: true,
          prompt: "Which is <b>always</b> true of <i>quam</i>, “than”?",
          options: meanings([["same", "Both sides share one case."], ["nomf", "A nominative follows it."], ["datf", "A dative follows it."], ["ablf", "An ablative follows it."]]), answer: "same",
          whyNot: {
            nomf: "Only when the first thing compared is nominative. <i>Quam</i> gives no case of its own.",
            datf: "Only when the first thing compared is dative. <i>Quam</i> gives no case of its own.",
            ablf: "Only when the first thing compared is ablative. <i>Quam</i> gives no case of its own."
          },
          clues: [
            { say: "<i>Ait hunc fortiōrem quam illum esse</i>: no nominative there.", eliminates: "nomf" },
            { say: "<i>Lūx clārior est quam nox</i>: no dative there.", eliminates: "datf" }
          ],
          why: "<i>Quam</i> has no case to give. The second thing takes the case of the first: nominative, accusative, dative, whatever it is." }
      ]
    },
    /* ============================ FILE 7 ============================ */
    {
      id: "c26-possible", n: 7, title: "As … As Possible: Quam Again", notebook: "c26-quam",
      blurb: "Quam fortissimus, as brave as possible; and quam four ways.",
      briefing: [
        { mood: "wave",
          say: "One little word, four jobs, Detective. You know <i>quam</i>, “than”. Now it meets a superlative." },
        { mood: "point",
          say: "Before a superlative, <i>quam</i> says “<b>as … as possible</b>”: <i>quam fortissimus</i>, “as brave as possible”." },
        { mood: "think", show: "recap",
          say: "<i>Vir quam iūcundissimus</i> is “as pleasant a man as possible”. The superlative still matches its noun." },
        { mood: "search",
          say: "Two old friends look the same. <i>Quam fortis!</i> is “<b>how</b> brave!” And after a feminine noun <i>quam</i> can be “whom” or “which”." },
        { mood: "point", point: "notebook",
          say: "So read its neighbors: a comparative before it, a superlative or a plain adjective after it, or a verb of its own. See your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "fortior quam: braver than" },
          { k: "nom", text: "quam fortissimus: as brave as possible" },
          { k: "nom", text: "quam fortis! how brave!" },
          { k: "acc", text: "urbs quam videō: the city which I see" },
          { k: "nom", text: "quam + superlative: as … as possible" }
        ]
      },
      questions: [
        { id: "c26-possible-1", type: "choice", shuffle: true,
          prompt: SAYS("quam fortissimus"),
          options: meanings([["poss", "as brave as possible"], ["how", "how brave!"], ["than", "braver than"], ["sup", "the bravest"]]), answer: "poss",
          whyNot: {
            how: "“How brave!” is <i>quam fortis</i>, with the plain adjective.",
            than: "“Braver than” is <i>fortior quam</i>: a comparative, and <i>quam</i> after it.",
            sup: "“The bravest” is <i>fortissimus</i> alone. <i>Quam</i> before it adds “as … as possible”."
          },
          clues: [
            { say: "<b>-issimus</b> is a superlative, not a comparative.", eliminates: "than" },
            { say: "<i>Quam</i> stands before it: more than plain “bravest”.", eliminates: "sup" }
          ],
          why: "Before a superlative <i>quam</i> says “as … as possible”: <i>quam fortissimus</i>, “as brave as possible”." },
        { id: "c26-possible-2", type: "choice", shuffle: true,
          prompt: LATIN("as long as possible"),
          options: forms(["quam longissimus", "quam longus", "longior quam", "longissimus"]), answer: "quam longissimus",
          whyNot: {
            "quam longus": "<i>Quam longus</i> is “how long”: the plain adjective after <i>quam</i>.",
            "longior quam": "<i>Longior quam</i> is “longer than”: a comparative, and <i>quam</i> after it.",
            "longissimus": "<i>Longissimus</i> alone is “longest” or “very long”. “As possible” needs <i>quam</i>."
          },
          clues: [
            { say: "“As possible” needs <i>quam</i>.", eliminates: "longissimus" },
            { say: "“As … as possible” is no “than”.", eliminates: "longior quam" }
          ],
          why: "<i>Quam</i> before a superlative says “as … as possible”: <i>quam longissimus</i>, “as long as possible”." },
        { id: "c26-possible-3", type: "sentence", shuffle: true, prompt: QUAM_PROMPT,
          words: [n("Amīcus", "nom", "amīcus"), v("erat", "sum", "was"), T(QUAMQ()), P(dg("iūcundissimus", "nom", "iūcundus", "most pleasant", "Amīcus"), ".")],
          translation: "The friend was <b>as</b> pleasant <b>as possible</b>.",
          options: quams(), answer: "poss",
          whyNot: {
            than: "“Than” follows a comparative. Here a superlative comes after <i>quam</i>.",
            how: "“How” stands before a plain adjective. <i>Iūcundissimus</i> is a superlative.",
            rel: "The pronoun <i>quam</i> points back to a feminine noun. <i>Amīcus</i> is masculine."
          },
          clues: [
            { say: "<i>Amīcus</i> is masculine: no feminine noun to point back to.", eliminates: "rel" },
            { say: "No comparative stands before <i>quam</i>.", eliminates: "than" }
          ],
          why: "A superlative follows: <i>quam iūcundissimus</i>, “as pleasant as possible”." },
        { id: "c26-possible-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The dinner was as <u>short</u> as possible.”" + GAP_PROMPT,
          words: [n("Cēna", "nom", "cēna"), v("erat", "sum", "was"), QUAMP(), T(P(dgq("brevissima", "nom", "brevis", "Cēna"), "."))],
          translation: "The dinner was as <b>short</b> as possible.",
          options: forms(["brevissima", "brevior", "brevis", "brevissimam"]), answer: "brevissima",
          whyNot: {
            "brevior": "<i>Brevior</i> is the comparative, and that stands before <i>quam</i>: “shorter than”.",
            "brevis": "<i>Quam brevis</i> would be “how short”. “As … as possible” needs the superlative.",
            "brevissimam": "<i>Brevissimam</i> is accusative. The gap describes the subject, <i>cēna</i>."
          },
          clues: [
            { say: "“As … as possible” needs the superlative.", eliminates: "brevis" },
            { say: "The gap describes the subject.", eliminates: "brevissimam" }
          ],
          why: "After <i>quam</i>, “as … as possible” is the superlative: <i>brevissima</i>, nominative and feminine like <i>cēna</i>." },
        { id: "c26-possible-5", type: "choice", shuffle: true,
          prompt: SAYS("Via est quam longissima."),
          options: meanings([["poss", "The road is as long as possible."], ["how", "How long the road is!"], ["sup", "The road is the longest."], ["than", "The road is longer than that."]]), answer: "poss",
          whyNot: {
            how: "“How long!” is <i>Quam longa est via!</i>, with the plain adjective.",
            sup: "<i>Longissima</i> alone would say that. <i>Quam</i> before it adds “as … as possible”.",
            than: "“Longer than” is the comparative, with <i>quam</i> after it: <i>longior quam</i>."
          },
          clues: [
            { say: "<b>-issima</b> is not the comparative.", eliminates: "than" },
            { say: "A superlative follows <i>quam</i>, not a plain adjective.", eliminates: "how" }
          ],
          why: "<i>Quam</i> stands before the superlative <i>longissima</i>: “as long as possible”." },
        { id: "c26-possible-6", type: "choice", shuffle: true, gap: true,
          prompt: "“She invites as <u>famous</u> a poet as possible.”" + GAP_PROMPT,
          words: [n("Poētam", "acc", "poēta"), QUAMP(), T(dgq("clārissimum", "acc", "clārus", "Poētam", "famous")), P(v("invītat", "invītō", "she invites"), ".")],
          translation: "She invites as <b>famous</b> a poet as possible.",
          options: forms(["clārissimum", "clārissimus", "clārissimam", "clāriōrem"]), answer: "clārissimum",
          whyNot: {
            "clārissimus": "<i>Clārissimus</i> is nominative. The gap describes <i>poētam</i>, the object.",
            "clārissimam": "<i>Clārissimam</i> is feminine. <i>Poēta</i> is masculine, for all its <b>-a</b>.",
            "clāriōrem": "<i>Clāriōrem</i> is the comparative. “As … as possible” needs the superlative after <i>quam</i>."
          },
          clues: [
            { say: "<i>Poētam</i> is the object: no nominative fits.", eliminates: "clārissimus" },
            { say: "“As … as possible” needs the superlative.", eliminates: "clāriōrem" }
          ],
          why: "After <i>quam</i>, the superlative: <i>clārissimum</i>, accusative and masculine like <i>poētam</i>." },
        { id: "c26-possible-7", type: "sentence", shuffle: true, prompt: QUAM_PROMPT,
          words: [T(QUAMQ("Quam")), A(n("clāra", "nom", "clārus"), "lūx"), v("est", "sum", "is"), P(n("lūx", "nom", "lūx"), "!")],
          translation: "<b>How</b> bright the light is!",
          options: quams(), answer: "how",
          whyNot: {
            than: "“Than” follows a comparative. <i>Clāra</i> is the plain word.",
            poss: "“As … as possible” needs a superlative. <i>Clāra</i> is the plain word.",
            rel: "The pronoun <i>quam</i> points back to a feminine noun. Here it is the first word."
          },
          clues: [
            { say: "<i>Quam</i> is the first word: nothing to point back to.", eliminates: "rel" },
            { say: "<i>Clāra</i> has no <b>-issim-</b>.", eliminates: "poss" }
          ],
          why: "Before a plain adjective <i>quam</i> is “how”: <i>Quam clāra!</i>, “How bright!” (chapter 16)." },
        { id: "c26-possible-8", type: "choice", shuffle: true,
          prompt: LATIN("How brave the soldier is!"),
          options: forms(["Quam fortis est mīles!", "Mīles est quam fortissimus.", "Mīles est fortior quam nauta.", "Mīles est fortissimus."]), answer: "Quam fortis est mīles!",
          whyNot: {
            "Mīles est quam fortissimus.": "That is “The soldier is as brave as possible”: <i>quam</i> before a superlative.",
            "Mīles est fortior quam nauta.": "That is “The soldier is braver than the sailor”: <i>quam</i> after a comparative.",
            "Mīles est fortissimus.": "That is “The soldier is very brave”, with no “how”."
          },
          clues: [
            { say: "“How” is not “than”.", eliminates: "Mīles est fortior quam nauta." },
            { say: "“How” needs <i>quam</i>.", eliminates: "Mīles est fortissimus." }
          ],
          why: "“How” before a plain adjective is <i>quam</i>: <i>Quam fortis est mīles!</i>" },
        { id: "c26-possible-9", type: "sentence", shuffle: true, prompt: QUAM_PROMPT,
          words: [n("Fābula", "nom", "fābula"), T(QUAMQ()), v("nārrat", "nārrō", "he tells"), A(n("trīstis", "nom", "trīstis"), "Fābula"), P(v("est", "sum", "is"), ".")],
          translation: "The story <b>which</b> he tells is sad.",
          options: quams(), answer: "rel",
          whyNot: {
            than: "“Than” follows a comparative. No comparative stands before <i>quam</i> here.",
            poss: "“As … as possible” needs a superlative after <i>quam</i>. A verb follows here.",
            how: "“How” stands before an adjective. Here <i>quam</i> has a verb of its own: <i>nārrat</i>."
          },
          clues: [
            { say: "The word after <i>quam</i> is a verb, not a superlative.", eliminates: "poss" },
            { say: "No comparative stands before <i>quam</i>.", eliminates: "than" }
          ],
          why: "<i>Quam</i> points back to <i>fābula</i>, feminine, and is the object of <i>nārrat</i>: “the story which he tells” (chapter 17)." },
        { id: "c26-possible-10", type: "sentence", shuffle: true, prompt: QUAM_PROMPT,
          words: [n("Flūmen", "nom", "flūmen"), v("est", "sum", "is"), dg("longius", "nom", "longus", "longer", "Flūmen"), T(QUAMQ()), P(AQ(n("via", "nom", "via")), ".")],
          translation: "The river is longer <b>than</b> the road.",
          options: quams(), answer: "than",
          whyNot: {
            poss: "“As … as possible” needs a superlative after <i>quam</i>. Here a noun follows.",
            how: "“How” stands before a plain adjective. Here <i>quam</i> follows a comparative.",
            rel: "The pronoun <i>quam</i> points back to a feminine noun. <i>Flūmen</i> is neuter."
          },
          clues: [
            { say: "<i>Longius</i>, before <i>quam</i>, is a comparative.", eliminates: "how" },
            { say: "A noun follows <i>quam</i>, not a superlative.", eliminates: "poss" }
          ],
          why: "After the comparative <i>longius</i>, <i>quam</i> is “than”, and <i>via</i> matches <i>flūmen</i>: nominative." },
        { id: "c26-possible-11", type: "choice", shuffle: true,
          prompt: "<i>Quam</i> says “as … as possible” before which kind of word?",
          options: meanings([["sup", "a superlative"], ["comp", "a comparative"], ["pos", "a plain adjective"], ["noun", "a feminine noun"]]), answer: "sup",
          whyNot: {
            comp: "Beside a comparative <i>quam</i> is “than”, and it comes after: <i>fortior quam</i>.",
            pos: "Before a plain adjective <i>quam</i> is “how”: <i>quam fortis!</i>",
            noun: "Beside a feminine noun <i>quam</i> can be the pronoun “whom, which”, and it comes after."
          },
          clues: [
            { say: "<i>Quam fortis!</i> is “How brave!”", eliminates: "pos" },
            { say: "<i>Fortior quam</i> is “braver than”.", eliminates: "comp" }
          ],
          why: "<i>Quam fortissimus</i>, “as brave as possible”: the superlative comes right after <i>quam</i>." },
        { id: "c26-possible-12", type: "sentence", shuffle: true, prompt: QUAM_PROMPT,
          words: [n("Puer", "nom", "puer"), T(QUAMQ()), dg("fortissimus", "nom", "fortis", "bravest, very brave", "Puer"), inf("esse", "sum", "to be"), P(v("cupit", "cupiō", "wishes"), ".")],
          translation: "The boy wishes to be <b>as</b> brave <b>as possible</b>.",
          options: quams(), answer: "poss",
          whyNot: {
            than: "“Than” follows a comparative. Here a superlative comes after <i>quam</i>.",
            how: "“How” stands before a plain adjective. <i>Fortissimus</i> is a superlative.",
            rel: "The pronoun <i>quam</i> points back to a feminine noun. <i>Puer</i> is masculine."
          },
          clues: [
            { say: "<i>Puer</i> is masculine: no feminine noun to point back to.", eliminates: "rel" },
            { say: "<b>-issimus</b> is no plain adjective.", eliminates: "how" }
          ],
          why: "A superlative follows: <i>quam fortissimus</i>, “as brave as possible”." },
        { id: "c26-possible-13", type: "sentence", shuffle: true, prompt: QUAM_PROMPT,
          words: [T(QUAMQ("Quam")), A(n("longa", "nom", "longus"), "nox"), v("est", "sum", "is"), A(pr("haec", "nom", "hic", "this"), "nox"), P(n("nox", "nom", "nox"), "!")],
          translation: "<b>How</b> long this night is!",
          options: quams(), answer: "how",
          whyNot: {
            than: "“Than” follows a comparative. <i>Longa</i> is the plain word.",
            poss: "“As … as possible” needs a superlative. <i>Longa</i> is the plain word.",
            rel: "The pronoun <i>quam</i> points back to a noun. Here it is the first word."
          },
          clues: [
            { say: "<i>Quam</i> is the first word: nothing to point back to.", eliminates: "rel" },
            { say: "<i>Longa</i> has no <b>-ior</b>.", eliminates: "than" }
          ],
          why: "Before the plain adjective <i>longa</i>, <i>quam</i> is “how”: “How long this night is!”" },
        { id: "c26-possible-14", type: "sentence", shuffle: true, prompt: QUAM_PROMPT,
          words: [n("Urbs", "nom", "urbs"), T(QUAMQ()), v("vīdī", "videō", "I saw"), dg("clārior", "nom", "clārus", "more famous", "Urbs"), P(v("est", "sum", "is"), ".")],
          translation: "The city <b>which</b> I saw is more famous.",
          options: quams(), answer: "rel",
          whyNot: {
            than: "“Than” comes after its comparative. Here <i>quam</i> stands before <i>clārior</i>.",
            poss: "“As … as possible” needs a superlative right after <i>quam</i>. A verb follows here.",
            how: "“How” stands right before an adjective. Here <i>quam</i> has a verb of its own: <i>vīdī</i>."
          },
          clues: [
            { say: "The word after <i>quam</i> is a verb, not a superlative.", eliminates: "poss" },
            { say: "“Than” comes after a comparative, not before it.", eliminates: "than" }
          ],
          why: "<i>Quam</i> points back to <i>urbs</i>, feminine, and is the object of <i>vīdī</i>: “the city which I saw”." }
      ]
    },
    /* ============================ FILE 8 ============================ */
    {
      id: "c26-than", n: 8, title: "Than, With No Quam", notebook: "c26-quam",
      blurb: "Clārior lūce: the ablative of comparison, with no quam.",
      briefing: [
        { mood: "wave",
          say: "<i>Quam</i> can stay home, Detective. Latin has a second way to say “than”: an ablative, all by itself." },
        { mood: "point",
          say: "<i>Cōnsilia tua sunt clāriōra lūce</i>: “Your plans are clearer than light.” No <i>quam</i>, and <i>lūce</i> is ablative." },
        { mood: "think", show: "recap",
          say: "It works when the first thing is a nominative or an accusative. With <i>quam</i>: the same case. Without: the <b>ablative</b>." },
        { mood: "search",
          say: "But the ablative has many jobs. <i>Prīmā lūce</i> is “at dawn”: time. Ask what is weighed against what." },
        { mood: "point", point: "notebook",
          say: "A comparative, no <i>quam</i>, an ablative that does not match it: the <b>ablative of comparison</b>. It is in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "compar", text: "clārior lūce: brighter than light" },
          { k: "nom", text: "clārior quam lūx: the same, with quam" },
          { k: "time", text: "prīmā lūce: at dawn" },
          { k: "means", text: "cōnsiliō servat: he saves by a plan" },
          { k: "agent", text: "ā mīlite laudātur: praised by a soldier" }
        ]
      },
      questions: [
        { id: "c26-than-1", type: "choice", shuffle: true,
          prompt: SAYS("clārior lūce"),
          options: meanings([["than", "brighter than light"], ["with", "with a brighter light"], ["rather", "a rather bright light"], ["sup", "the brightest light"]]), answer: "than",
          whyNot: {
            "with": "“With a brighter light” would be <i>clāriōre lūce</i>: both words ablative.",
            rather: "“A rather bright light” is <i>lūx clārior</i>, both nominative. Here <i>lūce</i> is ablative.",
            sup: "“The brightest light” is <i>lūx clārissima</i>."
          },
          clues: [
            { say: "<b>-ior</b> is not the superlative.", eliminates: "sup" },
            { say: "<i>Clārior</i> is nominative, <i>lūce</i> ablative: they do not match.", eliminates: "rather" }
          ],
          why: "A comparative, and beside it an ablative that does not match it: the ablative of comparison, “brighter than light”." },
        { id: "c26-than-2", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Cōnsilia", "nom", "cōnsilium"), A(pr("tua", "nom", "tuus", "your"), "Cōnsilia"), v("sunt", "sum", "are"), dg("clāriōra", "nom", "clārus", "clearer", "Cōnsilia"), T(P(cf("lūce", "lūx"), "."))],
          translation: "Your plans are clearer <b>than light</b>.",
          options: opts(["compar", "means", "time", "agent"]), answer: "compar",
          whyNot: {
            means: "Light is no tool here. The plans are weighed against it: clearer than light.",
            time: "<i>Lūce</i> can tell the time, as in <i>prīmā lūce</i>. Here a comparative stands before it.",
            agent: "A personal agent is a person, with <i>ā</i> or <i>ab</i> and a passive verb."
          },
          clues: [
            { say: "No <i>ā</i> or <i>ab</i>, and no passive verb.", eliminates: "agent" },
            { say: "The word before it is a comparative: <i>clāriōra</i>.", eliminates: "time" }
          ],
          why: "After the comparative <i>clāriōra</i>, with no <i>quam</i>, the ablative names the second thing: “than light”." },
        { id: "c26-than-3", type: "choice", shuffle: true, gap: true,
          prompt: "“No one is braver than <u>Caesar</u>.”" + GAP_PROMPT,
          words: [pr("Nēmō", "nom", "nēmō", "no one"), v("est", "sum", "is"), dg("fortior", "nom", "fortis", "braver", "Nēmō"), T(P(cf("Caesare", "Caesar"), "."))],
          translation: "No one is braver than <b>Caesar</b>.",
          options: forms(["Caesare", "Caesar", "Caesarem", "Caesaris"]), answer: "Caesare",
          whyNot: {
            "Caesar": "<i>Caesar</i>, nominative, would need <i>quam</i> before it: <i>quam Caesar</i>.",
            "Caesarem": "<i>Caesarem</i> is accusative. With no <i>quam</i>, the second thing is an ablative.",
            "Caesaris": "<i>Caesaris</i> is genitive: “of Caesar”."
          },
          clues: [
            { say: "No “of” in the English.", eliminates: "Caesaris" },
            { say: "There is no <i>quam</i> in the sentence.", eliminates: "Caesar" }
          ],
          why: "With no <i>quam</i>, the second thing compared is an ablative: <i>Caesare</i>, “than Caesar”." },
        { id: "c26-than-4", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [pr("Quis", "nom", "quis", "who?"), v("erat", "sum", "was"), dg("clārior", "nom", "clārus", "more famous", "Quis"), T(P(cf("Cicerōne", "Cicerō"), "?"))],
          translation: "Who was more famous than <b>Cicero</b>?",
          options: meanings([["abl", "Ablative singular"], ["nom", "Nominative singular"], ["acc", "Accusative singular"], ["dat", "Dative singular"]]), answer: "abl",
          whyNot: {
            nom: "The nominative is <i>Cicerō</i>, and it would need <i>quam</i> before it.",
            acc: "The accusative is <i>Cicerōnem</i>.",
            dat: "The dative is <i>Cicerōnī</i>."
          },
          clues: [
            { say: "The dative ends in <b>-ī</b>: <i>Cicerōnī</i>.", eliminates: "dat" },
            { say: "No <i>quam</i> stands before it.", eliminates: "nom" }
          ],
          why: "<b>-e</b> is the third declension’s ablative. With no <i>quam</i>, the second thing compared is an ablative: “than Cicero”." },
        { id: "c26-than-5", type: "choice", shuffle: true,
          prompt: "<i>Nauta est fortior quam mīles.</i> Without <i>quam</i>, what does <i>mīles</i> become?",
          options: forms(["mīlite", "mīles", "mīlitem", "mīlitī"]), answer: "mīlite",
          whyNot: {
            "mīles": "<i>Mīles</i> stays nominative only after <i>quam</i>. Without it, the ablative.",
            "mīlitem": "<i>Mīlitem</i> is accusative. Without <i>quam</i> the second thing is an ablative.",
            "mīlitī": "<i>Mīlitī</i> is dative. Without <i>quam</i> the second thing is an ablative."
          },
          clues: [
            { say: "The dative says “to the soldier”.", eliminates: "mīlitī" },
            { say: "Without <i>quam</i> the case must change.", eliminates: "mīles" }
          ],
          why: "<i>Nauta est fortior mīlite</i>: with no <i>quam</i>, the second thing compared is an ablative." },
        { id: "c26-than-6", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Mīles", "nom", "mīles"), T(n("prīmā lūce", "time", "prīmā lūce")), P(v("vēnit", "veniō", "came"), ".")],
          translation: "<b>At dawn</b> the soldier came.",
          options: opts(["compar", "means", "time", "agent"]), answer: "time",
          whyNot: {
            compar: "A comparison needs a comparative. No word here ends in <b>-ior</b> or <b>-ius</b>.",
            means: "Light is no tool here. <i>Prīmā lūce</i> tells when he came.",
            agent: "A personal agent is a person, with <i>ā</i> or <i>ab</i> and a passive verb."
          },
          clues: [
            { say: "No comparative in this sentence.", eliminates: "compar" },
            { say: "No <i>ā</i> or <i>ab</i>, and no passive verb.", eliminates: "agent" }
          ],
          why: "<i>Prīmā lūce</i>, “at first light”, is “at dawn”: an ablative with no preposition that tells when. Time when." },
        { id: "c26-than-7", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [v("Vīdī", "videō", "I have seen"), pr("paucōs", "acc", "paucī", "few men"), dg("fēlīciōrēs", "acc", "fēlīx", "happier", "paucōs"), T(cf("patre", "pater")), P(A(pr("tuō", "compar", "tuus", "your"), "patre"), ".")],
          translation: "I have seen few men happier <b>than your father</b>.",
          options: opts(["compar", "means", "agent", "accomp"]), answer: "compar",
          whyNot: {
            means: "A father is no tool. The few are weighed against him: happier than your father.",
            agent: "A personal agent needs <i>ā</i> or <i>ab</i> and a passive verb. <i>Vīdī</i> is active.",
            accomp: "“With your father” would need <i>cum</i>."
          },
          clues: [
            { say: "No <i>cum</i> here.", eliminates: "accomp" },
            { say: "<i>Vīdī</i> is active, and there is no <i>ā</i>.", eliminates: "agent" }
          ],
          why: "After the comparative <i>fēlīciōrēs</i>, with no <i>quam</i>, the ablative names the second thing: “than your father”." },
        { id: "c26-than-8", type: "choice", shuffle: true, gap: true,
          prompt: "“I have never read a book longer than <u>that one</u>.”" + GAP_PROMPT,
          words: [n("Librum", "acc", "liber"), dg("longiōrem", "acc", "longus", "longer", "Librum"), T(pr("illō", "compar", "ille", "that one")), x("numquam", "numquam", "never"), P(v("lēgī", "legō", "I have read"), ".")],
          translation: "I have never read a book longer than <b>that one</b>.",
          options: forms(["illō", "illum", "ille", "illīus"]), answer: "illō",
          whyNot: {
            "illum": "<i>Illum</i> would need <i>quam</i>: <i>quam illum</i>. With no <i>quam</i>, the ablative.",
            "ille": "<i>Ille</i> is nominative. The book is an object here, and there is no <i>quam</i>.",
            "illīus": "<i>Illīus</i> is genitive: “of that one”."
          },
          clues: [
            { say: "No “of” in the English.", eliminates: "illīus" },
            { say: "There is no <i>quam</i> in the sentence.", eliminates: "illum" }
          ],
          why: "The first thing, <i>librum</i>, is accusative. With no <i>quam</i>, the second is an ablative: <i>illō</i>, “than that one”." },
        { id: "c26-than-9", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Dux", "nom", "dux"), n("urbem", "acc", "urbs"), T(n("cōnsiliō", "means", "cōnsilium")), dg("certiōre", "abl", "certus", "surer", "cōnsiliō"), P(v("servat", "servō", "saves"), ".")],
          translation: "The leader saves the city <b>by a surer plan</b>.",
          options: opts(["compar", "means", "time", "agent"]), answer: "means",
          whyNot: {
            compar: "<i>Certiōre</i> is a comparative, but it describes the plan itself. Nothing is weighed against it.",
            time: "A plan is no time. It is what he saves the city with.",
            agent: "A personal agent is a person, with <i>ā</i> or <i>ab</i> and a passive verb."
          },
          clues: [
            { say: "No <i>ā</i> or <i>ab</i>, and no passive verb.", eliminates: "agent" },
            { say: "<i>Certiōre</i> describes the plan. Nothing is weighed against it.", eliminates: "compar" }
          ],
          why: "The plan is the tool: “by a surer plan”, an ablative of means. The comparative <i>certiōre</i> only describes it." },
        { id: "c26-than-10", type: "choice", shuffle: true,
          prompt: "<i>Lūx est clārior nocte.</i> With <i>quam</i>, what does <i>nocte</i> become?",
          options: forms(["nox", "noctem", "noctis", "nocte"]), answer: "nox",
          whyNot: {
            "noctem": "<i>Noctem</i> is accusative. After <i>quam</i> the case copies the first thing: <i>lūx</i>, nominative.",
            "noctis": "<i>Noctis</i> is genitive: “of the night”.",
            "nocte": "<i>Nocte</i> is the ablative, and that goes without <i>quam</i>. After <i>quam</i>: the case of <i>lūx</i>."
          },
          clues: [
            { say: "The genitive says “of the night”.", eliminates: "noctis" },
            { say: "With <i>quam</i> the ablative is gone.", eliminates: "nocte" }
          ],
          why: "<i>Lūx est clārior quam nox</i>: after <i>quam</i> the second thing takes the case of the first, here nominative." },
        { id: "c26-than-11", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [S(n("Rēx", "nom", "rēx")), AB("ā"), T(AFTER(n("mīlite", "agent", "mīles"), "ā")), dg("fortiōre", "agent", "fortis", "braver", "mīlite"), P(pv("laudātur", "laudō", "is praised"), ".")],
          translation: "The king is praised <b>by a braver soldier</b>.",
          options: opts(["compar", "agent", "means", "accomp"]), answer: "agent",
          whyNot: {
            compar: "<i>Fortiōre</i> is a comparative, but it describes <i>mīlite</i>. With <i>ā</i>, the soldier is the doer.",
            means: "A soldier is a person, and <i>ā</i> stands before him: an agent, not a tool.",
            accomp: "“With a soldier” would need <i>cum</i>."
          },
          clues: [
            { say: "No <i>cum</i> here.", eliminates: "accomp" },
            { say: "<i>Ā</i> stands before a person, and the verb is passive.", eliminates: "means" }
          ],
          why: "<i>Ā</i> with a person beside a passive verb: the doer, an ablative of personal agent. <i>Fortiōre</i> only describes him." },
        { id: "c26-than-12", type: "choice", shuffle: true,
          prompt: "With no <i>quam</i>, the second thing compared stands in which case?",
          options: meanings([["abl", "Ablative"], ["nom", "Nominative"], ["acc", "Accusative"], ["dat", "Dative"]]), answer: "abl",
          whyNot: {
            nom: "A nominative there would need <i>quam</i>: <i>fortior quam Caesar</i>.",
            acc: "An accusative there would need <i>quam</i>: <i>fortiōrem quam Caesarem</i>.",
            dat: "A dative says “to” or “for”. “Than” with no <i>quam</i> is an ablative."
          },
          clues: [
            { say: "<i>Clārior lūce</i>, “brighter than light”: <i>lūce</i> is no nominative.", eliminates: "nom" },
            { say: "The dative of <i>lūx</i> would be <i>lūcī</i>.", eliminates: "dat" }
          ],
          why: "<i>Clārior lūce</i>, <i>fortior Caesare</i>: with no <i>quam</i>, the ablative of comparison." },
        { id: "c26-than-13", type: "choice", shuffle: true,
          prompt: SAYS("Nēmō est fēlīcior mē."),
          options: meanings([["than", "No one is happier than I."], ["with", "No one is happy with me."], ["obj", "No one makes me happier."], ["very", "No one is very happy."]]), answer: "than",
          whyNot: {
            "with": "“With me” is <i>mēcum</i>.",
            obj: "There is no “makes” here: <i>est</i> is “is”. <i>Mē</i> is the ablative of comparison.",
            very: "“Very happy” would be <i>fēlīcissimus</i>, and it leaves out <i>mē</i>."
          },
          clues: [
            { say: "<b>-ior</b> is not the superlative.", eliminates: "very" },
            { say: "“With me” is one word: <i>mēcum</i>.", eliminates: "with" }
          ],
          why: "<i>Mē</i> is ablative here: after the comparative <i>fēlīcior</i>, with no <i>quam</i>, “than I”." },
        { id: "c26-than-14", type: "choice", shuffle: true, gap: true,
          prompt: "“What is sweeter than <u>sleep</u>?”" + GAP_PROMPT,
          words: [pr("Quid", "nom", "quis", "what?"), v("est", "sum", "is"), T(cf("somnō", "somnus")), P(dg("dulcius", "nom", "dulcis", "sweeter", "Quid"), "?")],
          translation: "What is sweeter than <b>sleep</b>?",
          options: forms(["somnō", "somnus", "somnum", "somnī"]), answer: "somnō",
          whyNot: {
            "somnus": "<i>Somnus</i>, nominative, would need <i>quam</i> before it: <i>quam somnus</i>.",
            "somnum": "<i>Somnum</i> is accusative. With no <i>quam</i>, the second thing is an ablative.",
            "somnī": "<i>Somnī</i> is genitive: “of sleep”."
          },
          clues: [
            { say: "No “of” in the English.", eliminates: "somnī" },
            { say: "There is no <i>quam</i> in the sentence.", eliminates: "somnus" }
          ],
          why: "With no <i>quam</i>, the ablative: <i>somnō</i>. It often stands before its comparative: <i>somnō dulcius</i>." }
      ]
    },
    /* ============================ FILE 9 ============================ */
    {
      id: "c26-words", n: 9, title: "Dinner, Law, Light: New Words",
      blurb: "Cēna, forum, lēx, līmen, lūx, mēnsa, nox, somnus; prae, tantum.",
      briefing: [
        { mood: "wave",
          say: "A Roman evening, Detective. The <i>cēna</i>, “dinner”, stands on the <i>mēnsa</i>, “table”. Its sweet end is the <i>mēnsa secunda</i>: dessert." },
        { mood: "point",
          say: "You <i>invītās</i>, “invite”, your friends, and they cross the <i>līmen</i>, <i>līminis</i>: the “threshold”, as in “preliminary”." },
        { mood: "think", show: "recap",
          say: "Three short words, three stems: <i>lēx, lēgis</i>, “law”; <i>lūx, lūcis</i>, “light”; <i>nox, noctis</i>, “night”. English: legal, lucid, nocturnal." },
        { mood: "point",
          say: "<i>Prae</i>, “in front of”, takes an <b>ablative</b>: <i>prae portā</i>. As a prefix: <i>praepōnere</i>, “to put before”; <i>praeclārus</i>, “especially famous”." },
        { mood: "search",
          say: "<i>Prīmā lūce</i>, “at dawn”, the <i>forum</i> wakes from <i>somnus</i>, “sleep”. One word more: <i>tantum</i>, “only”." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "cēna (dinner); mēnsa (table)" },
          { k: "nom", text: "lēx, lēgis (law); lūx, lūcis (light)" },
          { k: "nom", text: "nox, noctis (night); somnus (sleep)" },
          { k: "nom", text: "forum (marketplace); līmen (threshold)" },
          { k: "abl", text: "prae + ablative (in front of)" },
          { k: "time", text: "prīmā lūce (at dawn, at daybreak)" }
        ]
      },
      questions: [
        { id: "c26-words-1", type: "choice", shuffle: true,
          prompt: "Which word means “dinner”?",
          options: forms(["cēna", "mēnsa", "forum", "somnus"]), answer: "cēna",
          whyNot: {
            "mēnsa": "<i>Mēnsa</i> is the “table” the dinner stands on.",
            "forum": "<i>Forum</i> is the “marketplace”.",
            "somnus": "<i>Somnus</i> is “sleep”: English “insomnia” is sleep that will not come."
          },
          clues: [
            { say: "English “insomnia” is not about food.", eliminates: "somnus" },
            { say: "A forum is a place in the city.", eliminates: "forum" }
          ],
          why: "<i>Cēna, cēnae</i>, feminine: “dinner”, the main meal of a Roman day." },
        { id: "c26-words-2", type: "choice", shuffle: true, gap: true,
          prompt: "“We are coming to the <u>marketplace</u>.”" + WORD_PROMPT,
          words: [AD("Ad"), T(AFTER(n("forum", "acc", "forum"), "Ad")), P(v("venīmus", "veniō", "we are coming"), ".")],
          translation: "We are coming to the <b>marketplace</b>.",
          options: forms(["forum", "līmen", "cēnam", "mēnsam"]), answer: "forum",
          whyNot: {
            "līmen": "<i>Līmen</i> is the “threshold” of a door.",
            "cēnam": "<i>Cēnam</i> is “dinner”: <i>ad cēnam</i>, “to dinner”.",
            "mēnsam": "<i>Mēnsam</i> is “table”: <i>ad mēnsam</i>, “to the table”."
          },
          clues: [
            { say: "A dinner is no place to buy and sell.", eliminates: "cēnam" },
            { say: "English “preliminary” comes from <i>līmen</i>, “threshold”.", eliminates: "līmen" }
          ],
          why: "<i>Forum, forī</i>, neuter: the “marketplace”, the open square at the heart of a Roman town." },
        { id: "c26-words-3", type: "choice", shuffle: true,
          prompt: "Which word means “threshold”?",
          options: forms(["līmen", "lūx", "lēx", "nox"]), answer: "līmen",
          whyNot: {
            "lūx": "<i>Lūx</i> is “light”: English “lucid”.",
            "lēx": "<i>Lēx</i> is “law”: English “legal”.",
            "nox": "<i>Nox</i> is “night”: English “nocturnal”."
          },
          clues: [
            { say: "English “legal” comes from <i>lēx</i>.", eliminates: "lēx" },
            { say: "English “nocturnal” comes from <i>nox</i>.", eliminates: "nox" }
          ],
          why: "<i>Līmen, līminis</i>, neuter: the “threshold” of a door. English “preliminary”: before the threshold." },
        { id: "c26-words-4", type: "choice", shuffle: true,
          prompt: "Which word means “night”?",
          options: forms(["nox", "somnus", "hōra", "lūx"]), answer: "nox",
          whyNot: {
            "somnus": "<i>Somnus</i> is “sleep”: what the night is for.",
            "hōra": "<i>Hōra</i> is “hour”.",
            "lūx": "<i>Lūx</i> is “light”: what the night lacks."
          },
          clues: [
            { say: "<i>Lūx</i> is “light”: English “lucid”.", eliminates: "lūx" },
            { say: "English “hour” comes from <i>hōra</i>.", eliminates: "hōra" }
          ],
          why: "<i>Nox, noctis</i>, feminine: “night”. English “nocturnal”: of the night." },
        { id: "c26-words-5", type: "choice", shuffle: true,
          prompt: "Which word means “law”?",
          options: forms(["lēx", "lūx", "nox", "rēx"]), answer: "lēx",
          whyNot: {
            "lūx": "<i>Lūx, lūcis</i> is “light”: English “lucid”.",
            "nox": "<i>Nox, noctis</i> is “night”: English “nocturnal”.",
            "rēx": "<i>Rēx, rēgis</i> is “king”: English “regal”."
          },
          clues: [
            { say: "English “regal” comes from <i>rēx</i>.", eliminates: "rēx" },
            { say: "English “lucid” comes from <i>lūx</i>.", eliminates: "lūx" }
          ],
          why: "<i>Lēx, lēgis</i>, feminine: “law”. English “legal” and “legislator” keep its stem, <b>lēg-</b>." },
        { id: "c26-words-6", type: "choice", shuffle: true, gap: true,
          prompt: "“Without <u>light</u> we see nothing.”" + WORD_PROMPT,
          words: [x("Sine", "sine", "without"), T(AFTER(n("lūce", "abl", "lūx"), "Sine")), n("nihil", "acc", "nihil"), P(v("vidēmus", "videō", "we see"), ".")],
          translation: "Without <b>light</b> we see nothing.",
          options: forms(["lūce", "lēge", "nocte", "rēge"]), answer: "lūce",
          whyNot: {
            "lēge": "<i>Lēge</i> is from <i>lēx</i>, “law”: English “legal”.",
            "nocte": "<i>Nocte</i> is from <i>nox</i>, “night”: English “nocturnal”.",
            "rēge": "<i>Rēge</i> is from <i>rēx</i>, “king”: English “regal”."
          },
          clues: [
            { say: "English “regal” comes from <i>rēx</i>, “king”.", eliminates: "rēge" },
            { say: "English “nocturnal” comes from <i>nox</i>.", eliminates: "nocte" }
          ],
          why: "<i>Lūx, lūcis</i>, feminine: “light”. English “lucid” keeps its stem, <b>lūc-</b>." },
        { id: "c26-words-7", type: "choice", shuffle: true,
          prompt: MEANS("mēnsa"),
          options: meanings([["table", "table; a course of a meal"], ["mind", "mind"], ["dinner", "dinner"], ["hand", "hand"]]), answer: "table",
          whyNot: {
            mind: "“Mind” is <i>mēns, mentis</i>: a look-alike of the third declension.",
            dinner: "“Dinner” is <i>cēna</i>. It stands on the <i>mēnsa</i>.",
            hand: "“Hand” is <i>manus</i>."
          },
          clues: [
            { say: "“Hand” is <i>manus</i>: English “manual”.", eliminates: "hand" },
            { say: "“Mind” is <i>mēns</i>: English “mental”.", eliminates: "mind" }
          ],
          why: "<i>Mēnsa, mēnsae</i>, feminine: “table”, and so what is served on it, a “dish” or “course”." },
        { id: "c26-words-8", type: "choice", shuffle: true,
          prompt: "A Roman dinner ends with the “second table”: dessert. Which is it?",
          options: forms(["mēnsa secunda", "cēna secunda", "mēnsa prīma", "lūx prīma"]), answer: "mēnsa secunda",
          whyNot: {
            "cēna secunda": "That would be a second dinner. The term is made with <i>mēnsa</i>, “table” and so “course”.",
            "mēnsa prīma": "That would be the first course. Dessert comes second.",
            "lūx prīma": "<i>Lūx prīma</i> is “first light”: dawn."
          },
          clues: [
            { say: "<i>Lūx</i> is “light”.", eliminates: "lūx prīma" },
            { say: "<i>Prīma</i> is “first”, not “second”.", eliminates: "mēnsa prīma" }
          ],
          why: "<i>Mēnsa</i> is “table” and so a “course”. The <i>mēnsa secunda</i>, the second course, was fruit and sweets: dessert." },
        { id: "c26-words-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The soldier stands <u>in front of</u> the gate.”" + WORD_PROMPT,
          words: [n("Mīles", "nom", "mīles"), T(PRAE()), AFTER(n("portā", "abl", "porta"), "prae"), P(v("stat", "stō", "stands"), ".")],
          translation: "The soldier stands <b>in front of</b> the gate.",
          options: forms(["prae", "post", "sub", "cum"]), answer: "prae",
          whyNot: {
            "post": "<i>Post</i> is “behind” or “after”, and it takes an accusative.",
            "sub": "<i>Sub</i> is “under”.",
            "cum": "<i>Cum</i> is “with”."
          },
          clues: [
            { say: "<i>Portā</i> is ablative, and <i>post</i> takes an accusative.", eliminates: "post" },
            { say: "He does not stand under the gate.", eliminates: "sub" }
          ],
          why: "<i>Prae</i> with an ablative: “in front of, before”. <i>Prae portā</i>, “in front of the gate”." },
        { id: "c26-words-10", type: "choice", shuffle: true,
          prompt: MEANS("somnus"),
          options: meanings([["sleep", "sleep"], ["dream", "dream"], ["night", "night"], ["dinner", "dinner"]]), answer: "sleep",
          whyNot: {
            dream: "A dream comes in sleep. <i>Somnus</i> is the sleep itself.",
            night: "“Night” is <i>nox</i>.",
            dinner: "“Dinner” is <i>cēna</i>."
          },
          clues: [
            { say: "“Dinner” is <i>cēna</i>.", eliminates: "dinner" },
            { say: "“Night” is <i>nox</i>: English “nocturnal”.", eliminates: "night" }
          ],
          why: "<i>Somnus, somnī</i>, masculine: “sleep”. English “insomnia”: no sleep." },
        { id: "c26-words-11", type: "choice", shuffle: true, gap: true,
          prompt: "“I have <u>only</u> one book.”" + WORD_PROMPT,
          words: [A(n("Ūnum", "acc", "ūnus"), "librum"), T(x("tantum", "tantum", "only")), n("librum", "acc", "liber"), P(v("habeō", "habeō", "I have"), ".")],
          translation: "I have <b>only</b> one book.",
          options: forms(["tantum", "tamen", "tum", "semper"]), answer: "tantum",
          whyNot: {
            "tamen": "<i>Tamen</i> is “nevertheless”.",
            "tum": "<i>Tum</i> is “then”.",
            "semper": "<i>Semper</i> is “always”."
          },
          clues: [
            { say: "<i>Semper</i> is “always”.", eliminates: "semper" },
            { say: "<i>Tum</i> tells when: “then”.", eliminates: "tum" }
          ],
          why: "<i>Tantum</i> is “only”. It never changes, and it likes to stand after the word it limits: <i>ūnum tantum</i>." },
        { id: "c26-words-12", type: "choice", shuffle: true,
          prompt: "Which word means “to invite” or “to entertain”?",
          options: forms(["invītāre", "invenīre", "vītāre", "iuvāre"]), answer: "invītāre",
          whyNot: {
            "invenīre": "<i>Invenīre</i> is “to find”: English “invent”.",
            "vītāre": "<i>Vītāre</i> is “to avoid”: no <b>in-</b>.",
            "iuvāre": "<i>Iuvāre</i> is “to help”."
          },
          clues: [
            { say: "English “invent” comes from <i>invenīre</i>.", eliminates: "invenīre" },
            { say: "<i>Iuvāre</i> is “to help”.", eliminates: "iuvāre" }
          ],
          why: "<i>Invītō, invītāre, invītāvī, invītātum</i>, first conjugation: “to entertain, invite, summon”. English “invite”." },
        { id: "c26-words-13", type: "choice", shuffle: true,
          prompt: "Which word means “especially famous, remarkable”?",
          options: forms(["praeclārus", "clārus", "cārus", "superbus"]), answer: "praeclārus",
          whyNot: {
            "clārus": "<i>Clārus</i> is plain “famous”. <i>Prae-</i> makes it stronger.",
            "cārus": "<i>Cārus</i> is “dear”.",
            "superbus": "<i>Superbus</i> is “proud” or “arrogant”."
          },
          clues: [
            { say: "<i>Cārus</i> is “dear”.", eliminates: "cārus" },
            { say: "“Especially” asks for more than plain <i>clārus</i>.", eliminates: "clārus" }
          ],
          why: "<i>Prae-</i> as a prefix can strengthen a word: <i>praeclārus</i>, more than <i>clārus</i>, “especially famous, remarkable”." },
        { id: "c26-words-14", type: "choice", shuffle: true,
          prompt: "Which word means “to put before” and so “to prefer”?",
          options: forms(["praepōnere", "invītāre", "vītāre", "parāre"]), answer: "praepōnere",
          whyNot: {
            "invītāre": "<i>Invītāre</i> is “to invite”.",
            "vītāre": "<i>Vītāre</i> is “to avoid”.",
            "parāre": "<i>Parāre</i> is “to prepare”."
          },
          clues: [
            { say: "<i>Invītāre</i> is “to invite”.", eliminates: "invītāre" },
            { say: "<i>Parāre</i> is “to prepare”.", eliminates: "parāre" }
          ],
          why: "<i>Prae</i>, “before”, as a prefix: <i>praepōnere</i>, “to put before”, and so “to prefer”. English “preposition”." },
        { id: "c26-words-15", type: "choice", shuffle: true,
          prompt: MEANS("prīmā lūce"),
          options: meanings([["dawn", "at dawn, at daybreak"], ["than", "than the first light"], ["law", "by the first law"], ["night", "on the first night"]]), answer: "dawn",
          whyNot: {
            than: "No comparative stands here, so <i>lūce</i> is no “than”. It tells when.",
            law: "“Law” is <i>lēx</i>: that would be <i>prīmā lēge</i>.",
            night: "“Night” is <i>nox</i>: that would be <i>prīmā nocte</i>."
          },
          clues: [
            { say: "<i>Lūce</i> is from <i>lūx</i>, not <i>lēx</i>.", eliminates: "law" },
            { say: "<i>Lūx</i> is “light”, not “night”.", eliminates: "night" }
          ],
          why: "<i>Prīmā lūce</i>, “at first light”: an ablative that tells when. English says “at dawn” or “at daybreak”." }
      ]
    },
    /* ============================ FILE 10 ============================ */
    {
      id: "c26-certain", n: 10, title: "A Certain Someone: Quīdam", notebook: "c26-quidam",
      blurb: "Quīdam, a certain one; and five new words to describe.",
      briefing: [
        { mood: "wave",
          say: "Someone is at the door, Detective, but who? Latin says <i>quīdam</i>, “a certain one”, “someone”, when it will not give the name." },
        { mood: "point",
          say: "It is <i>quī, quae, quod</i> with <b>-dam</b> on the end: <i>quīdam, quaedam</i>; <i>cuiusdam, cuidam</i>. Beside a noun: “a certain poet”." },
        { mood: "think", show: "recap",
          say: "Two things to watch. Before <b>-dam</b>, <b>m</b> turns to <b>n</b>: <i>quendam, quandam</i>. And the neuter: <i>quiddam</i> alone, <i>quoddam</i> beside a noun." },
        { mood: "point",
          say: "Five words to describe: <i>pudīcus</i> “modest”, <i>superbus</i> “proud”, <i>trīstis</i> “sad”, <i>turpis</i> “ugly, shameful”, <i>urbānus</i> “of the city”." },
        { mood: "search", point: "notebook",
          say: "<i>Urbānus</i> comes from <i>urbs</i>: city manners are “urbane”. <i>Trīstis</i> and <i>turpis</i> go like <i>fortis</i>. <i>Quīdam</i> is in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "quīdam, quaedam, quiddam (alone); quoddam" },
          { k: "gen", text: "cuiusdam; dative cuidam" },
          { k: "acc", text: "quendam, quandam: m turns to n before d" },
          { k: "nom", text: "pudīcus (modest); superbus (proud)" },
          { k: "nom", text: "trīstis (sad); turpis (ugly); urbānus (urban)" }
        ]
      },
      questions: [
        { id: "c26-certain-1", type: "choice", shuffle: true,
          prompt: MEANS("quīdam"),
          options: meanings([["certain", "a certain one, someone"], ["each", "each one"], ["same", "the same one"], ["who", "who?"]]), answer: "certain",
          whyNot: {
            each: "“Each one” is <i>quisque</i>.",
            same: "“The same” is <i>īdem</i>: it ends in <b>-dem</b>, not <b>-dam</b>.",
            who: "“Who?” is <i>quis</i>. <i>Quīdam</i> asks nothing."
          },
          clues: [
            { say: "<i>Quīdam</i> asks no question.", eliminates: "who" },
            { say: "“The same” is <i>īdem</i>, with <b>-dem</b>.", eliminates: "same" }
          ],
          why: "<i>Quīdam</i>: “a certain one”, “someone”. The speaker has someone in mind and does not say who." },
        { id: "c26-certain-2", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>A certain</u> poet is coming to dinner.”" + GAP_PROMPT,
          words: [T(A(pr("Quīdam", "nom", "quīdam", "a certain"), "poēta")), n("poēta", "nom", "poēta"), AD(), AFTER(n("cēnam", "acc", "cēna"), "ad"), P(v("venit", "veniō", "is coming"), ".")],
          translation: "<b>A certain</b> poet is coming to dinner.",
          options: forms(["Quīdam", "Quaedam", "Quoddam", "Quendam"]), answer: "Quīdam",
          whyNot: {
            "Quaedam": "<i>Quaedam</i> is feminine. <i>Poēta</i> is masculine, for all its <b>-a</b>.",
            "Quoddam": "<i>Quoddam</i> is neuter. <i>Poēta</i> is masculine.",
            "Quendam": "<i>Quendam</i> is accusative. The poet is the subject."
          },
          clues: [
            { say: "The poet comes: he is the subject.", eliminates: "Quendam" },
            { say: "A poet is no neuter thing.", eliminates: "Quoddam" }
          ],
          why: "<i>Poēta</i> is masculine and the subject: <i>quīdam poēta</i>, “a certain poet”." },
        { id: "c26-certain-3", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>A certain</u> woman invites us.”" + GAP_PROMPT,
          words: [T(A(pr("Quaedam", "nom", "quīdam", "a certain"), "fēmina")), n("fēmina", "nom", "fēmina"), pr("nōs", "acc", "ego", "us"), P(v("invītat", "invītō", "invites"), ".")],
          translation: "<b>A certain</b> woman invites us.",
          options: forms(["Quaedam", "Quīdam", "Quandam", "Quoddam"]), answer: "Quaedam",
          whyNot: {
            "Quīdam": "<i>Quīdam</i> is masculine. <i>Fēmina</i> is feminine: <i>quaedam</i>.",
            "Quandam": "<i>Quandam</i> is accusative. The woman is the subject.",
            "Quoddam": "<i>Quoddam</i> is neuter. <i>Fēmina</i> is feminine."
          },
          clues: [
            { say: "The woman invites: she is the subject.", eliminates: "Quandam" },
            { say: "A woman is no neuter thing.", eliminates: "Quoddam" }
          ],
          why: "<i>Fēmina</i> is feminine and the subject: <i>quaedam fēmina</i>, like <i>quae</i> with <b>-dam</b>." },
        { id: "c26-certain-4", type: "choice", shuffle: true, gap: true,
          prompt: "“He gives <u>a certain</u> gift.”" + GAP_PROMPT,
          words: [T(A(pr("Quoddam", "acc", "quīdam", "a certain"), "dōnum")), n("dōnum", "acc", "dōnum"), P(v("dat", "dō", "he gives"), ".")],
          translation: "He gives <b>a certain</b> gift.",
          options: forms(["Quoddam", "Quiddam", "Quendam", "Quaedam"]), answer: "Quoddam",
          whyNot: {
            "Quiddam": "<i>Quiddam</i> is the pronoun, standing alone: “a certain thing”. Beside a noun: <i>quoddam</i>.",
            "Quendam": "<i>Quendam</i> is masculine. <i>Dōnum</i> is neuter.",
            "Quaedam": "<i>Quaedam</i> is feminine, or a neuter plural. <i>Dōnum</i> is one neuter thing."
          },
          clues: [
            { say: "<i>Dōnum</i> is neuter.", eliminates: "Quendam" },
            { say: "A noun stands beside the gap.", eliminates: "Quiddam" }
          ],
          why: "Beside a neuter noun the form is <i>quoddam</i>, like <i>quod</i>: <i>quoddam dōnum</i>, “a certain gift”." },
        { id: "c26-certain-5", type: "choice", shuffle: true, gap: true,
          prompt: "“I see <u>a certain thing</u>.”" + GAP_PROMPT,
          words: [T(pr("Quiddam", "acc", "quīdam", "a certain thing")), P(v("videō", "videō", "I see"), ".")],
          translation: "I see <b>a certain thing</b>.",
          options: forms(["Quiddam", "Quoddam", "Quīdam", "Quendam"]), answer: "Quiddam",
          whyNot: {
            "Quoddam": "<i>Quoddam</i> needs a noun beside it. Standing alone, the neuter is <i>quiddam</i>.",
            "Quīdam": "<i>Quīdam</i> is masculine and nominative: “a certain man”.",
            "Quendam": "<i>Quendam</i> is masculine: “a certain man”, as an object."
          },
          clues: [
            { say: "A thing, not a man.", eliminates: "Quendam" },
            { say: "No noun stands beside the gap.", eliminates: "Quoddam" }
          ],
          why: "Alone, with no noun, the neuter is <i>quiddam</i>: “a certain thing”, “something”." },
        { id: "c26-certain-6", type: "choice", shuffle: true, gap: true,
          prompt: "“I praise <u>a certain</u> poet.”" + GAP_PROMPT,
          words: [T(A(pr("Quendam", "acc", "quīdam", "a certain"), "poētam")), n("poētam", "acc", "poēta"), P(v("laudō", "laudō", "I praise"), ".")],
          translation: "I praise <b>a certain</b> poet.",
          options: forms(["Quendam", "Quandam", "Quīdam", "Quōdam"]), answer: "Quendam",
          whyNot: {
            "Quandam": "<i>Quandam</i> is feminine. <i>Poēta</i> is masculine, for all its <b>-a</b>.",
            "Quīdam": "<i>Quīdam</i> is nominative. The poet is the object here.",
            "Quōdam": "<i>Quōdam</i> is ablative. The poet is the object: accusative."
          },
          clues: [
            { say: "<i>Poētam</i> is the object.", eliminates: "Quīdam" },
            { say: "<i>Poēta</i> is masculine.", eliminates: "Quandam" }
          ],
          why: "The accusative of <i>quī</i> is <i>quem</i>. Before <b>-dam</b> its <b>m</b> turns to <b>n</b>: <i>quendam</i>." },
        { id: "c26-certain-7", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Librum", "acc", "liber"), T(A(pr("cuiusdam", "gen", "quīdam", "a certain"), "poētae")), n("poētae", "gen", "poēta"), P(v("legō", "legō", "I am reading"), ".")],
          translation: "I am reading the book <b>of a certain</b> poet.",
          options: meanings([["gen", "Genitive singular"], ["dat", "Dative singular"], ["nom", "Nominative singular"], ["acc", "Accusative singular"]]), answer: "gen",
          whyNot: {
            dat: "The dative is <i>cuidam</i>.",
            nom: "The nominative is <i>quīdam</i>.",
            acc: "The accusative is <i>quendam</i>."
          },
          clues: [
            { say: "The accusative is <i>quendam</i>.", eliminates: "acc" },
            { say: "The dative is <i>cuidam</i>.", eliminates: "dat" }
          ],
          why: "<i>Cuius</i> with <b>-dam</b>: the genitive, “of a certain”. It matches <i>poētae</i>: whose book." },
        { id: "c26-certain-8", type: "choice", shuffle: true, gap: true,
          prompt: "“She gives a gift to <u>a certain</u> friend.”" + GAP_PROMPT,
          words: [T(A(pr("Cuidam", "dat", "quīdam", "a certain"), "amīcō")), n("amīcō", "dat", "amīcus"), n("dōnum", "acc", "dōnum"), P(v("dat", "dō", "she gives"), ".")],
          translation: "She gives a gift to <b>a certain</b> friend.",
          options: forms(["Cuidam", "Cuiusdam", "Quendam", "Quīdam"]), answer: "Cuidam",
          whyNot: {
            "Cuiusdam": "<i>Cuiusdam</i> is genitive: “of a certain”.",
            "Quendam": "<i>Quendam</i> is accusative. The friend receives: a dative.",
            "Quīdam": "<i>Quīdam</i> is nominative. The friend is not the one who gives."
          },
          clues: [
            { say: "No “of” in the English.", eliminates: "Cuiusdam" },
            { say: "“To a friend”: he receives.", eliminates: "Quendam" }
          ],
          why: "<i>Cui</i> with <b>-dam</b>: the dative, “to a certain”. It matches <i>amīcō</i>, who receives the gift." },
        { id: "c26-certain-9", type: "choice", shuffle: true,
          prompt: "Which word means “proud” or “arrogant”?",
          options: forms(["superbus", "pudīcus", "urbānus", "trīstis"]), answer: "superbus",
          whyNot: {
            "pudīcus": "<i>Pudīcus</i> is “modest”: nearly the opposite.",
            "urbānus": "<i>Urbānus</i> is “of the city”, and so “elegant”.",
            "trīstis": "<i>Trīstis</i> is “sad” or “grim”."
          },
          clues: [
            { say: "<i>Urbānus</i> has <i>urbs</i>, “city”, in it.", eliminates: "urbānus" },
            { say: "<i>Trīstis</i> is “sad”.", eliminates: "trīstis" }
          ],
          why: "<i>Superbus</i>: “proud, arrogant”. Rome’s last king was called Tarquin the Proud: in Latin, <i>Superbus</i>." },
        { id: "c26-certain-10", type: "choice", shuffle: true,
          prompt: MEANS("turpis"),
          options: meanings([["ugly", "ugly; shameful"], ["sad", "sad; grim"], ["brave", "brave"], ["short", "short"]]), answer: "ugly",
          whyNot: {
            sad: "“Sad” is <i>trīstis</i>, another word in <b>-is</b>.",
            brave: "“Brave” is <i>fortis</i>.",
            short: "“Short” is <i>brevis</i>."
          },
          clues: [
            { say: "“Brave” is <i>fortis</i>.", eliminates: "brave" },
            { say: "“Short” is <i>brevis</i>: English “brief”.", eliminates: "short" }
          ],
          why: "<i>Turpis, turpe</i>: “ugly” to look at, or “shameful” to do. It goes like <i>fortis</i>." },
        { id: "c26-certain-11", type: "choice", shuffle: true,
          prompt: "Which word means “of the city” or “elegant”?",
          options: forms(["urbānus", "hūmānus", "antīquus", "pudīcus"]), answer: "urbānus",
          whyNot: {
            "hūmānus": "<i>Hūmānus</i> is “human” or “kind”: it comes from <i>homō</i>.",
            "antīquus": "<i>Antīquus</i> is “ancient”.",
            "pudīcus": "<i>Pudīcus</i> is “modest”."
          },
          clues: [
            { say: "<i>Antīquus</i> is “ancient”: English “antique”.", eliminates: "antīquus" },
            { say: "<i>Hūmānus</i> comes from <i>homō</i>, not from <i>urbs</i>.", eliminates: "hūmānus" }
          ],
          why: "<i>Urbānus</i> comes from <i>urbs</i>, “city”: “of the city, urban”, and so “urbane, elegant”." },
        { id: "c26-certain-12", type: "choice", shuffle: true, gap: true,
          prompt: "“Nothing is <u>sadder</u> than this story.”" + GAP_PROMPT,
          words: [pr("Nihil", "nom", "nihil", "nothing"), v("est", "sum", "is"), T(dgq("trīstius", "nom", "trīstis", "Nihil", "sad")), A(pr("hāc", "compar", "hic", "this"), "fābulā"), P(cf("fābulā", "fābula"), ".")],
          translation: "Nothing is <b>sadder</b> than this story.",
          options: forms(["trīstius", "trīstior", "trīstissimum", "trīstiōrem"]), answer: "trīstius",
          whyNot: {
            "trīstior": "<i>Trīstior</i> is masculine or feminine. <i>Nihil</i> is neuter: <i>trīstius</i>.",
            "trīstissimum": "<i>Trīstissimum</i> is the superlative. “Sadder than” needs the comparative.",
            "trīstiōrem": "<i>Trīstiōrem</i> is accusative. The gap describes the subject, <i>nihil</i>."
          },
          clues: [
            { say: "“Sadder” is the comparative, not the superlative.", eliminates: "trīstissimum" },
            { say: "<i>Nihil</i> is neuter.", eliminates: "trīstior" }
          ],
          why: "<i>Nihil</i> is neuter, so the comparative ends in <b>-ius</b>: <i>trīstius</i>. <i>Hāc fābulā</i>: the ablative of comparison." },
        { id: "c26-certain-13", type: "choice", shuffle: true,
          prompt: MEANS("pudīcus"),
          options: meanings([["modest", "modest"], ["proud", "proud, arrogant"], ["city", "of the city"], ["shame", "shameful"]]), answer: "modest",
          whyNot: {
            proud: "“Proud, arrogant” is <i>superbus</i>: nearly the opposite.",
            city: "“Of the city” is <i>urbānus</i>.",
            shame: "“Shameful” is <i>turpis</i>. <i>Pudīcus</i> is the one with a sense of shame: modest."
          },
          clues: [
            { say: "“Of the city” is <i>urbānus</i>, from <i>urbs</i>.", eliminates: "city" },
            { say: "“Proud” is <i>superbus</i>.", eliminates: "proud" }
          ],
          why: "<i>Pudīcus, pudīca, pudīcum</i>: “modest”. English “impudent”, not modest at all, grows from the same root." },
        { id: "c26-certain-14", type: "choice", shuffle: true,
          prompt: "Which word means “sad”?",
          options: forms(["trīstis", "turpis", "superbus", "pudīcus"]), answer: "trīstis",
          whyNot: {
            "turpis": "<i>Turpis</i> is “ugly” or “shameful”.",
            "superbus": "<i>Superbus</i> is “proud” or “arrogant”.",
            "pudīcus": "<i>Pudīcus</i> is “modest”."
          },
          clues: [
            { say: "<i>Superbus</i> is “proud”: English “superb”.", eliminates: "superbus" },
            { say: "<i>Turpis</i> is “shameful”: English “turpitude”.", eliminates: "turpis" }
          ],
          why: "<i>Trīstis, trīste</i>: “sad, sorrowful”. French and Spanish still say “triste”." }
      ]
    },
    /* ============================ FILE 11 ============================ */
    {
      id: "c26-final", n: 11, title: "Final Files: Chapter 26", notebook: "c26-comparison",
      blurb: "The chapter, mixed.",
      briefing: [
        { mood: "wave",
          say: "The last file of chapter 26, Detective: the three degrees, <i>quam</i>, the ablative of comparison, <i>quīdam</i> and the new words." },
        { mood: "point",
          say: "First read the ending: <b>-ior, -ius</b> is the comparative, <b>-issimus</b> the superlative. Then find the noun it matches." },
        { mood: "think", show: "recap",
          say: "Is a second thing named? After <i>quam</i> it takes the <b>same case</b> as the first. With no <i>quam</i> it is an <b>ablative</b>." },
        { mood: "point", point: "notebook",
          say: "No second thing? Then “rather”, “too” or “very” may fit. <i>Quam</i> before a superlative: “as … as possible”. See your <b>Notebook</b>." },
        { mood: "search",
          say: "Let’s close the chapter." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "fortior, fortius; fortissimus, -a, -um" },
          { k: "nom", text: "fortior quam ego: the same case after quam" },
          { k: "compar", text: "fortior mē: the ablative, with no quam" },
          { k: "nom", text: "quam fortissimus: as brave as possible" },
          { k: "nom", text: "quīdam, quaedam, quiddam: a certain one" }
        ]
      },
      questions: [
        { id: "c26-final-1", type: "sentence", shuffle: true, prompt: DEG_PROMPT,
          words: [n("Poēta", "nom", "poēta"), n("carmen", "acc", "carmen"), T(dgq("dulcissimum", "acc", "dulcis", "carmen")), P(v("scrīpsit", "scrībō", "wrote"), ".")],
          translation: "The poet wrote a <b>very sweet</b> song.",
          options: degrees(), answer: "sup",
          whyNot: {
            pos: "The plain word would be <i>dulce</i>.",
            comp: "The comparative’s neuter ends in <b>-ius</b>: <i>dulcius</i>.",
            none: "It describes <i>carmen</i>: an adjective, with <b>-issim-</b> on its base."
          },
          clues: [
            { say: "It describes <i>carmen</i>: it is an adjective.", eliminates: "none" },
            { say: "The comparative’s neuter is <i>dulcius</i>.", eliminates: "comp" }
          ],
          why: "<b>-issim-</b> on the base <b>dulc-</b>: the superlative, neuter like <i>carmen</i>. “The sweetest” or “a very sweet” song." },
        { id: "c26-final-2", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Librōs", "acc", "liber"), dg("clāriōrēs", "acc", "clārus", "more famous", "Librōs"), QUAM(), T(AQ(pr("hōs", "acc", "hic", "these"))), P(v("lēgī", "legō", "I have read"), ".")],
          translation: "I have read books more famous than <b>these</b>.",
          options: meanings([["acc", "Accusative plural"], ["nom", "Nominative plural"], ["gen", "Genitive plural"], ["abl", "Ablative plural"]]), answer: "acc",
          whyNot: {
            nom: "The nominative is <i>hī</i>. The first thing compared, <i>librōs</i>, is an object.",
            gen: "The genitive is <i>hōrum</i>.",
            abl: "The ablative is <i>hīs</i>, and it would stand with no <i>quam</i>."
          },
          clues: [
            { say: "The genitive plural is <i>hōrum</i>.", eliminates: "gen" },
            { say: "The first thing compared is <i>librōs</i>, the object of <i>lēgī</i>.", eliminates: "nom" }
          ],
          why: "<i>Librōs</i> is accusative, the object of <i>lēgī</i>. After <i>quam</i> the second thing matches it: <i>hōs</i>." },
        { id: "c26-final-3", type: "choice", shuffle: true, gap: true,
          prompt: "“This law is more ancient than <u>the city</u>.”" + GAP_PROMPT,
          words: [A(pr("Haec", "nom", "hic", "this"), "lēx"), n("lēx", "nom", "lēx"), v("est", "sum", "is"), dg("antīquior", "nom", "antīquus", "more ancient", "lēx"), T(P(cf("urbe", "urbs"), "."))],
          translation: "This law is more ancient than <b>the city</b>.",
          options: forms(["urbe", "urbs", "urbem", "urbis"]), answer: "urbe",
          whyNot: {
            "urbs": "<i>Urbs</i>, nominative, would need <i>quam</i> before it: <i>quam urbs</i>.",
            "urbem": "<i>Urbem</i> is accusative. With no <i>quam</i>, the second thing is an ablative.",
            "urbis": "<i>Urbis</i> is genitive: “of the city”."
          },
          clues: [
            { say: "No “of” in the English.", eliminates: "urbis" },
            { say: "There is no <i>quam</i> in the sentence.", eliminates: "urbs" }
          ],
          why: "With no <i>quam</i>, the second thing compared is an ablative: <i>urbe</i>, “than the city”." },
        { id: "c26-final-4", type: "sentence", shuffle: true, prompt: QUAM_PROMPT,
          words: [n("Amīcōs", "acc", "amīcus"), T(QUAMQ()), dg("fidēlissimōs", "acc", "fidēlis", "most faithful", "Amīcōs"), P(v("habet", "habeō", "he has"), ".")],
          translation: "He has friends <b>as</b> faithful <b>as possible</b>.",
          options: quams(), answer: "poss",
          whyNot: {
            than: "“Than” follows a comparative. Here a superlative comes after <i>quam</i>.",
            how: "“How” stands before a plain adjective. <i>Fidēlissimōs</i> is a superlative.",
            rel: "The pronoun <i>quam</i> points back to one feminine noun. <i>Amīcōs</i> is masculine and plural."
          },
          clues: [
            { say: "<i>Amīcōs</i> is masculine and plural: <i>quam</i> cannot point back to it.", eliminates: "rel" },
            { say: "No comparative stands before <i>quam</i>.", eliminates: "than" }
          ],
          why: "A superlative follows: <i>quam fidēlissimōs</i>, “as faithful as possible”, accusative like <i>amīcōs</i>." },
        { id: "c26-final-5", type: "sentence", shuffle: true, prompt: SHADE_PROMPT,
          words: [A(pr("Hic", "nom", "hic", "this"), "poēta"), n("poēta", "nom", "poēta"), v("est", "sum", "is"), T(P(dgq("superbior", "nom", "superbus", "poēta", "proud"), "."))],
          translation: "This poet is <b>too proud</b>.",
          options: meanings([["pos", "proud"], ["too", "too proud"], ["very", "very proud"], ["sup", "the proudest"]]), answer: "too",
          whyNot: {
            pos: "Plain “proud” is the positive: <i>superbus</i>.",
            very: "“Very proud” is a way to say the superlative: <i>superbissimus</i>.",
            sup: "“The proudest” is the superlative: <i>superbissimus</i>."
          },
          clues: [
            { say: "<b>-ior</b> is not the plain word.", eliminates: "pos" },
            { say: "No <b>-issim-</b> here.", eliminates: "sup" }
          ],
          why: "<i>Superbior</i> is a comparative with nothing beside it to compare: “too proud”, more than is good." },
        { id: "c26-final-6", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [v("Putō", "putō", "I think"), pr("tē", "asubj", "tū", "you (sg.)"), dg("fēlīciōrem", "acc", "fēlīx", "happier", "tē"), T(cf("rēge", "rēx")), P(inf("esse", "sum", "to be"), ".")],
          translation: "I think that you are happier <b>than a king</b>.",
          options: opts(["compar", "agent", "means", "time"]), answer: "compar",
          whyNot: {
            agent: "A personal agent needs <i>ā</i> or <i>ab</i> and a passive verb.",
            means: "A king is no tool. You are weighed against him: happier than a king.",
            time: "A king is a person, not a time."
          },
          clues: [
            { say: "No <i>ā</i> or <i>ab</i>, and no passive verb.", eliminates: "agent" },
            { say: "A king is a person, not a time.", eliminates: "time" }
          ],
          why: "After the comparative <i>fēlīciōrem</i>, with no <i>quam</i>, the ablative names the second thing: “than a king”." },
        { id: "c26-final-7", type: "choice", shuffle: true, gap: true,
          prompt: "“We praise <u>a certain</u> woman.”" + GAP_PROMPT,
          words: [T(A(pr("Quandam", "acc", "quīdam", "a certain"), "fēminam")), n("fēminam", "acc", "fēmina"), P(v("laudāmus", "laudō", "we praise"), ".")],
          translation: "We praise <b>a certain</b> woman.",
          options: forms(["Quandam", "Quendam", "Quaedam", "Quādam"]), answer: "Quandam",
          whyNot: {
            "Quendam": "<i>Quendam</i> is masculine. <i>Fēminam</i> is feminine: <i>quandam</i>.",
            "Quaedam": "<i>Quaedam</i> is nominative. The woman is the object here.",
            "Quādam": "<i>Quādam</i> is ablative. The woman is the object: accusative."
          },
          clues: [
            { say: "<i>Fēminam</i> is the object.", eliminates: "Quaedam" },
            { say: "<i>Fēmina</i> is feminine.", eliminates: "Quendam" }
          ],
          why: "The accusative of <i>quae</i> is <i>quam</i>. Before <b>-dam</b> its <b>m</b> turns to <b>n</b>: <i>quandam</i>." },
        { id: "c26-final-8", type: "choice", shuffle: true,
          prompt: LATIN("Sleep is as short as possible."),
          options: forms(["Somnus est quam brevissimus.", "Somnus est brevior quam nox.", "Quam brevis est somnus!", "Somnus est brevissimus."]), answer: "Somnus est quam brevissimus.",
          whyNot: {
            "Somnus est brevior quam nox.": "That is “Sleep is shorter than the night”: <i>quam</i> after a comparative.",
            "Quam brevis est somnus!": "That is “How short sleep is!”: <i>quam</i> before a plain adjective.",
            "Somnus est brevissimus.": "That is “Sleep is very short”, with no “as possible”."
          },
          clues: [
            { say: "“As possible” needs <i>quam</i>.", eliminates: "Somnus est brevissimus." },
            { say: "“As … as possible” is no “than”.", eliminates: "Somnus est brevior quam nox." }
          ],
          why: "<i>Quam</i> before a superlative says “as … as possible”: <i>quam brevissimus</i>, masculine like <i>somnus</i>." },
        { id: "c26-final-9", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Mēnsa", "nom", "mēnsa"), PRAE(), T(AFTER(n("līmine", "abl", "līmen"), "prae")), P(v("stat", "stō", "stands"), ".")],
          translation: "A table stands in front of the <b>threshold</b>.",
          options: meanings([["abl", "Ablative singular"], ["acc", "Accusative singular"], ["dat", "Dative singular"], ["gen", "Genitive singular"]]), answer: "abl",
          whyNot: {
            acc: "The accusative is <i>līmen</i>. And <i>prae</i> takes an ablative.",
            dat: "The dative is <i>līminī</i>.",
            gen: "The genitive is <i>līminis</i>."
          },
          clues: [
            { say: "The genitive is <i>līminis</i>.", eliminates: "gen" },
            { say: "A neuter’s accusative is like its nominative: <i>līmen</i>.", eliminates: "acc" }
          ],
          why: "<i>Prae</i>, “in front of”, takes an ablative: <i>līmine</i>, on the stem <b>līmin-</b>." },
        { id: "c26-final-10", type: "sentence", shuffle: true, prompt: QUAM_PROMPT,
          words: [T(QUAMQ("Quam")), A(n("turpe", "nom", "turpis"), "factum"), v("est", "sum", "is"), A(pr("hoc", "nom", "hic", "this"), "factum"), P(n("factum", "nom", "factum"), "!")],
          translation: "<b>How</b> shameful this deed is!",
          options: quams(), answer: "how",
          whyNot: {
            than: "“Than” follows a comparative. <i>Turpe</i> is the plain word.",
            poss: "“As … as possible” needs a superlative. <i>Turpe</i> is the plain word.",
            rel: "The pronoun <i>quam</i> points back to a noun. Here it is the first word."
          },
          clues: [
            { say: "<i>Quam</i> is the first word: nothing to point back to.", eliminates: "rel" },
            { say: "<i>Turpe</i> is no comparative: that would be <i>turpius</i>.", eliminates: "than" }
          ],
          why: "Before the plain adjective <i>turpe</i>, <i>quam</i> is “how”: “How shameful this deed is!”" },
        { id: "c26-final-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The poet praises the <u>most elegant</u> women.”" + GAP_PROMPT,
          words: [n("Poēta", "nom", "poēta"), n("fēminās", "acc", "fēmina"), T(dgq("urbānissimās", "acc", "urbānus", "fēminās", "elegant")), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The poet praises the <b>most elegant</b> women.",
          options: forms(["urbānissimās", "urbānissimōs", "urbāniōrēs", "urbānissimae"]), answer: "urbānissimās",
          whyNot: {
            "urbānissimōs": "<i>Urbānissimōs</i> is masculine. <i>Fēminās</i> is feminine.",
            "urbāniōrēs": "<i>Urbāniōrēs</i> is the comparative: “more elegant”. “Most elegant” is the superlative.",
            "urbānissimae": "<i>Urbānissimae</i> is no accusative. The women are the object of <i>laudat</i>."
          },
          clues: [
            { say: "“Most” is <b>-issim-</b>, not <b>-ior-</b>.", eliminates: "urbāniōrēs" },
            { say: "<i>Fēminās</i> is feminine.", eliminates: "urbānissimōs" }
          ],
          why: "The superlative goes like <i>magnus</i>: accusative plural feminine, <i>urbānissimās</i>, like <i>fēminās</i>." },
        { id: "c26-final-12", type: "choice", shuffle: true, gap: true,
          prompt: "“He thinks that he is wiser than <u>you (sg.)</u>.”" + GAP_PROMPT,
          words: [v("Putat", "putō", "he thinks"), pr("sē", "asubj", "suī", "he, himself"), dg("sapientiōrem", "acc", "sapiēns", "wiser", "sē"), QUAM(), T(AQ(pr("tē", "acc", "tū", "you (sg.)"))), P(inf("esse", "sum", "to be"), ".")],
          translation: "He thinks that he is wiser than <b>you</b>.",
          options: forms(["tē", "tū", "tibi", "tuī"]), answer: "tē",
          whyNot: {
            "tū": "<i>Tū</i> is nominative. In a statement the first thing, <i>sē</i>, is accusative: <i>quam tē</i>.",
            "tibi": "<i>Tibi</i> is dative: “to you”. <i>Quam</i> asks for the case of <i>sē</i>.",
            "tuī": "<i>Tuī</i> is genitive: “of you”. <i>Quam</i> asks for the case of <i>sē</i>."
          },
          clues: [
            { say: "No “of” in the English.", eliminates: "tuī" },
            { say: "No “to” in the English.", eliminates: "tibi" }
          ],
          why: "<i>Sē</i> is accusative, the infinitive’s subject. After <i>quam</i> the second thing matches it: <i>tē</i>." },
        { id: "c26-final-13", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Verba", "acc", "verbum"), n("rēgum", "gen", "rēx"), T(dg("superbissimōrum", "gen", "superbus", "very proud", "rēgum")), P(v("audiō", "audiō", "I hear"), ".")],
          translation: "I hear the words of <b>very proud</b> kings.",
          options: meanings([["gen", "Genitive plural"], ["acc", "Accusative plural"], ["nom", "Nominative plural"], ["dat", "Dative plural"]]), answer: "gen",
          whyNot: {
            acc: "The accusative plural is <i>superbissimōs</i>.",
            nom: "The nominative plural is <i>superbissimī</i>.",
            dat: "The dative plural is <i>superbissimīs</i>."
          },
          clues: [
            { say: "<b>-ōs</b> is the accusative plural’s ending.", eliminates: "acc" },
            { say: "It matches <i>rēgum</i>: whose words?", eliminates: "nom" }
          ],
          why: "<b>-ōrum</b> is the genitive plural. The superlative goes like <i>magnus</i>, and it matches <i>rēgum</i>: “of very proud kings”." },
        { id: "c26-final-14", type: "sentence", shuffle: true, prompt: DEG_PROMPT,
          words: [AB("Ā"), AFTER(n("magistrō", "agent", "magister"), "ā"), T(P(pv("audior", "audiō", "I am heard"), "."))],
          translation: "<b>I am heard</b> by the teacher.",
          options: degrees(), answer: "none",
          whyNot: {
            pos: "A plain adjective would describe a noun. <i>Audior</i> is a verb: “I am heard”.",
            comp: "<b>-ior</b> looks like a comparative, but this is <i>audiō</i> with the passive ending <b>-r</b>.",
            sup: "A superlative has <b>-issim-</b>."
          },
          clues: [
            { say: "A superlative has <b>-issim-</b>.", eliminates: "sup" },
            { say: "Is there a noun for it to describe? <i>Magistrō</i> follows <i>ā</i>.", eliminates: "pos" }
          ],
          why: "<i>Audior</i> is <i>audiō</i> with <b>-r</b>: “I am heard”, a passive verb. Not every <b>-ior</b> is a comparative." }
      ]
    }
  ];

  /* ------------------------------------------------------------------ export */
  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["26"] = {
    chapter: 26,
    grade: 8,
    title: "Braver, bravest: <i>fortior, fortissimus</i>",
    bookTitle: "Comparison of Adjectives; Ablative of Comparison",
    jobs: JOBS,
    method: [
      { title: "Spot the degree", text: "On the base, -ior or -ius says “more”: fortior, braver. And -issimus says “most”: fortissimus, bravest." },
      { title: "Match the noun", text: "Both agree with their noun. The comparative has its own endings: fortiōre, fortiōrum, fortiōra." },
      { title: "Find the “than”", text: "After a comparative look for quam with the same case, or for an ablative alone: clārior lūce." }
    ],
    wordList: {
      intro: "Every Latin word of chapter 26, and every older word that the sentences and questions of these case files use, with its full dictionary entry.",
      groups: [
        { title: "Chapter 26: nouns", items: [
          { la: "cēna, cēnae", note: "f.", en: "dinner" },
          { la: "forum, forī", note: "n.", en: "marketplace, forum" },
          { la: "lēx, lēgis", note: "f.", en: "law, statute" },
          { la: "līmen, līminis", note: "n.", en: "threshold" },
          { la: "lūx, lūcis", note: "f.", en: "light" },
          { la: "prīmā lūce", en: "at dawn, at daybreak" },
          { la: "mēnsa, mēnsae", note: "f.", en: "table; dining; dish, course" },
          { la: "mēnsa secunda", note: "f.", en: "dessert" },
          { la: "nox, noctis", note: "f.", en: "night" },
          { la: "somnus, somnī", note: "m.", en: "sleep" }
        ] },
        { title: "Chapter 26: pronouns", items: [
          { la: "quīdam, quaedam, quiddam (pron.); or quoddam (adj.)", en: "a certain one or thing, someone, something (indef. pron. and adj.); a certain, some (adj.)" }
        ] },
        { title: "Chapter 26: describing words (adjectives)", items: [
          { la: "quoddam (adj.)", en: "a certain, some" },
          { la: "pudīcus, pudīca, pudīcum", en: "modest, chaste" },
          { la: "superbus, superba, superbum", en: "arrogant, overbearing, haughty, proud" },
          { la: "trīstis, trīste", en: "sad, sorrowful; joyless, grim, severe" },
          { la: "turpis, turpe", en: "ugly; shameful, base, disgraceful" },
          { la: "urbānus, urbāna, urbānum", en: "of the city, urban; urbane, elegant" },
          { la: "praeclārus, praeclāra, praeclārum", en: "especially famous, remarkable" }
        ] },
        { title: "Chapter 26: other words", items: [
          { la: "prae (prep.+ abl.)", en: "in front of, before" },
          { la: "quam", en: "(conj. after comparatives) than; (adv. before superlatives) as… as possible" },
          { la: "tantum", en: "only" }
        ] },
        { title: "Chapter 26: verbs (principal parts)", items: [
          { la: "invītō, invītāre, invītāvī, invītātum", en: "to entertain, to invite, to summon" },
          { la: "praepōnō, praepōnere, praeposuī, praepositum", en: "to put before, to prefer" }
        ] },
        { title: "Older nouns (first declension)", items: [
          { la: "fābula, fābulae", note: "f.", en: "story, tale; play" },
          { la: "fēmina, fēminae", note: "f.", en: "woman" },
          { la: "fīlia, fīliae", note: "f.", en: "daughter" },
          { la: "hōra, hōrae", note: "f.", en: "hour, time" },
          { la: "nauta, nautae", note: "m.", en: "sailor" },
          { la: "poēta, poētae", note: "m.", en: "poet" },
          { la: "porta, portae", note: "f.", en: "gate, entrance, door" },
          { la: "rēgīna, rēgīnae", note: "f.", en: "queen" },
          { la: "Rōma, Rōmae", note: "f.", en: "Rome" },
          { la: "via, viae", note: "f.", en: "way, road, street" }
        ] },
        { title: "Older nouns (second declension)", items: [
          { la: "amīcus, amīcī (m.), and amīca, amīcae (f.)", en: "friend" },
          { la: "cōnsilium, cōnsiliī", note: "n.", en: "plan, purpose, counsel, advice, judgment, wisdom" },
          { la: "dōnum, dōnī", note: "n.", en: "gift, present" },
          { la: "factum, factī", note: "n.", en: "deed, act, achievement" },
          { la: "liber, librī", note: "m.", en: "book (not <i>līber</i>, “free”)" },
          { la: "magister, magistrī (m.); magistra, magistrae (f.)", en: "teacher" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" },
          { la: "verbum, verbī", note: "n.", en: "word" },
          { la: "vir, virī", note: "m.", en: "man, hero" }
        ] },
        { title: "Older nouns (third declension)", items: [
          { la: "Caesar, Caesaris", note: "m.", en: "Caesar" },
          { la: "carmen, carminis", note: "n.", en: "song, poem" },
          { la: "Cicerō, Cicerōnis", note: "m.", en: "Cicero, the Roman writer" },
          { la: "dux, ducis", note: "m.", en: "leader, guide; commander, general" },
          { la: "flūmen, flūminis", note: "n.", en: "river" },
          { la: "frāter, frātris", note: "m.", en: "brother" },
          { la: "homō, hominis", note: "m.", en: "human being, man" },
          { la: "labor, labōris", note: "m.", en: "labor, work, toil; a work, production" },
          { la: "mēns, mentis", note: "f.", en: "mind, thought, intention" },
          { la: "mīles, mīlitis", note: "m.", en: "soldier" },
          { la: "nēmō, nūllīus, nēminī, nēminem, nūllō, (or) nūllā", note: "m./f.", en: "no one, nobody (“of no one” and “from no one” are borrowed from <i>nūllus</i>)" },
          { la: "nōmen, nōminis", note: "n.", en: "name" },
          { la: "pater, patris", note: "m.", en: "father" },
          { la: "rēx, rēgis", note: "m.", en: "king" },
          { la: "tempus, temporis", note: "n.", en: "time; occasion, opportunity" },
          { la: "urbs, urbis", note: "f.", en: "city" }
        ] },
        { title: "Older nouns (fourth declension)", items: [
          { la: "manus, manūs", note: "f.", en: "hand; handwriting; band" }
        ] },
        { title: "Older nouns (fifth declension)", items: [
          { la: "rēs, reī", note: "f.", en: "thing, matter, property, business, affair" }
        ] },
        { title: "Older nouns (not declined)", items: [
          { la: "nihil", note: "n.", en: "nothing" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "acerbus, acerba, acerbum", en: "harsh, bitter, grievous" },
          { la: "antīquus, antīqua, antīquum", en: "ancient, old-time" },
          { la: "beātus, beāta, beātum", en: "happy, fortunate, blessed" },
          { la: "brevis, breve", en: "short, small, brief" },
          { la: "cārus, cāra, cārum", en: "dear (with a dative: <i>cārus mihi</i>, dear to me)" },
          { la: "certus, certa, certum", en: "definite, sure, certain, reliable" },
          { la: "clārus, clāra, clārum", en: "clear, bright; renowned, famous, illustrious, distinguished" },
          { la: "doctus, docta, doctum", en: "taught, learned, skilled" },
          { la: "dulcis, dulce", en: "sweet; pleasant, agreeable" },
          { la: "fēlīx, (gen.) fēlīcis", en: "lucky, fortunate, happy" },
          { la: "ferōx, (gen.) ferōcis", en: "fierce, savage" },
          { la: "fidēlis, fidēle", en: "faithful, loyal" },
          { la: "fortis, forte", en: "strong, brave" },
          { la: "gravis, grave", en: "heavy, weighty; serious, important; severe, grievous" },
          { la: "hūmānus, hūmāna, hūmānum", en: "pertaining to man, human; humane, kind; refined, cultivated" },
          { la: "incertus, incerta, incertum (in-certus)", en: "uncertain, unsure, doubtful" },
          { la: "iūcundus, iūcunda, iūcundum", en: "pleasant, delightful, agreeable, pleasing" },
          { la: "longus, longa, longum", en: "long" },
          { la: "magnus, magna, magnum", en: "large, great; important" },
          { la: "medius, media, medium", en: "middle (of)" },
          { la: "omnis, omne", en: "every, all" },
          { la: "paucī, paucae, pauca", en: "(usually pl.) few, a few" },
          { la: "potēns, (gen.) potentis", en: "able, powerful, mighty, strong" },
          { la: "prīmus, prīma, prīmum", en: "first" },
          { la: "sapiēns, (gen.) sapientis", en: "(as adj.) wise, judicious; (as noun) a wise man/woman, philosopher" },
          { la: "secundus, secunda, secundum; (or) alter, altera, alterum", en: "second" },
          { la: "tertius", en: "third" },
          { la: "trēs, tria", en: "three (III)" },
          { la: "tuus, tua, tuum", en: "your (one person’s)" },
          { la: "ūnus, ūna, ūnum", en: "one (I)" }
        ] },
        { title: "Older pronouns", items: [
          { la: "ego, meī", en: "I (<i>mē</i>, me; more than one: <i>nōs</i>, we)" },
          { la: "hic, haec, hoc", en: "this; the latter; he, she, it, they" },
          { la: "īdem, eadem, idem", en: "the same (<i>is, ea, id</i> with <b>-dem</b>: <i>eiusdem</i>, <i>eīdem</i>, <i>eundem</i>)" },
          { la: "ille, illa, illud", en: "that; the former; the famous; he, she, it, they (“of that”: <i>illīus</i>; “to that”: <i>illī</i>)" },
          { la: "quī, quae, quod", en: "who, which, what, that" },
          { la: "quis? quid?", en: "who? whose? whom? what? which?" },
          { la: "quisque, quidque", en: "each one, each person, each thing (<i>cuiusque</i>, <i>cuique</i>)" },
          { la: "suī", en: "himself, herself, itself, themselves (<i>sibi</i>, to himself; <i>sē</i>; <i>sēcum</i>, with himself)" },
          { la: "tū, tuī", en: "you (more than one: <i>vōs</i>)" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "(re)maneō, (re)manēre, (re)mānsī, (re)mānsum", en: "to remain, to stay, to abide, to continue" },
          { la: "ait, aiunt", note: "it has few other forms", en: "he / she says, they say, assert" },
          { la: "amō, amāre, amāvī, amātum", en: "to love, to like" },
          { la: "audiō, audīre, audīvī, audītum", en: "to hear, to listen to" },
          { la: "capiō, capere, cēpī, captum", en: "to take, to capture, to seize, to get" },
          { la: "crēdō, crēdere, crēdidī, crēditum", en: "to believe, to trust (+acc. or dat.)" },
          { la: "cupiō, cupere, cupīvī, cupītum", en: "to desire, to wish, to long for" },
          { la: "dēlectō, dēlectāre, dēlectāvī, dēlectātum", en: "to delight, to charm, to please" },
          { la: "dīcō, dīcere, dīxī, dictum", en: "to say, to tell, to speak; to name, to call" },
          { la: "dō, dare, dedī, datum", en: "to give, to offer" },
          { la: "habeō, habēre, habuī, habitum", en: "to have, to hold, to possess; to consider, to regard" },
          { la: "inveniō, invenīre, invēnī, inventum", en: "to come upon, to find, to discover" },
          { la: "iuvō, iuvāre, iūvī, iūtum", en: "to help, to aid; to please" },
          { la: "labōrō, labōrāre, labōrāvī, labōrātum", en: "to labor, to work; to be in distress" },
          { la: "laudō, laudāre, laudāvī, laudātum", en: "to praise" },
          { la: "legō, legere, lēgī, lēctum", en: "to pick out, to choose, to read" },
          { la: "nārrō, nārrāre, nārrāvī, nārrātum", en: "to tell, to report, to narrate" },
          { la: "nāvigō, nāvigāre, nāvigāvī, nāvigātum", en: "to sail, to navigate" },
          { la: "parō, parāre, parāvī, parātum", en: "to prepare, to provide; to get, to obtain" },
          { la: "putō, putāre, putāvī, putātum", en: "to reckon, to suppose, to judge, to think, to imagine" },
          { la: "regō, regere, rēxī, rēctum", en: "to rule, to guide, to direct" },
          { la: "rīdeō, rīdēre, rīsī, rīsum", en: "to laugh, to laugh at" },
          { la: "sciō, scīre, scīvī, scītum", en: "to know" },
          { la: "scrībō, scrībere, scrīpsī, scrīptum", en: "to write, to compose" },
          { la: "servō, servāre, servāvī, servātum", en: "to preserve, to save, to keep, to guard" },
          { la: "stō, stāre, stetī, statum", en: "to stand, to stand still; to stand firm (first conjugation, but the third part is <i>stetī</i>)" },
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist" },
          { la: "veniō, venīre, vēnī, ventum", en: "to come, to arrive" },
          { la: "videō, vidēre, vīdī, vīsum", en: "to see; to observe, to understand" },
          { la: "vītō, vītāre, vītāvī, vītātum", en: "to avoid, to shun" }
        ] },
        { title: "Older little words", items: [
          { la: "ā / ab (+abl.)", en: "from, away from; by (<i>ab</i> before a vowel or h)" },
          { la: "ad", note: "preposition (takes the accusative)", en: "to, up to, near to" },
          { la: "cum", note: "preposition (takes the ablative)", en: "with (on the end of <i>mē</i>, <i>tē</i>, <i>sē</i>, <i>nōbīs</i>, <i>vōbīs</i>: <i>sēcum</i>)" },
          { la: "dē", note: "preposition (takes the ablative)", en: "down from, from; about, concerning" },
          { la: "in", note: "preposition (+ abl.)", en: "in, on" },
          { la: "in", note: "preposition (+ acc.)", en: "into, toward; against" },
          { la: "numquam", en: "never" },
          { la: "post (+acc.)", en: "after, behind" },
          { la: "semper", en: "always" },
          { la: "sine", note: "preposition (takes the ablative)", en: "without" },
          { la: "sub (+abl., with verbs of rest)", en: "under, up under, close to (the foot of): staying there" },
          { la: "sub (+acc., with verbs of motion)", en: "under, up under, close to (the foot of): moving there" },
          { la: "tamen", en: "nevertheless, still" },
          { la: "tum", en: "then, at that time" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
