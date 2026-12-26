/*!
 * Case Detective: the case files of Wheelock's chapter 27 (8th grade, Latin II), unit "27" (2.30).
 *
 * This file is DATA ONLY. It sets window.CD_UNITS["27"] and has no other effect. The game loads it when an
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
 * CD_UNITS["27"] = {
 *   chapter: 27, grade: 8, title, bookTitle,     // bookTitle: Wheelock's own chapter title
 *   jobs:     { whole }: the genitive of the whole, chapter 15's job, defined again for this casebook. Job
 *             questions also show the ablative of comparison (chapter 26) and the ablative's jobs of chapters
 *             14 to 24, named exactly as there.
 *   method:   [{ title, text }] x3,
 *   wordList: { intro, groups: [{ title, items: [{ la, note?, en }] }] },
 *   files: [
 *     c27-limus      1  six adjectives in -lis: facilis, facilior, facillimus
 *     c27-rimus      2  the adjectives in -er: pulcher, pulchrior, pulcherrimus
 *     c27-better     3  bonus, melior, optimus; malus, peior, pessimus
 *     c27-great      4  magnus, maior, maximus; parvus, minor, minimus; multus, plūs, plūrimus
 *     c27-first      5  prior, prīmus; superus, superior, summus and suprēmus; the nouns superī and maiōrēs
 *     c27-plus       6  plūs: in the singular a noun with a genitive, in the plural an adjective
 *     c27-endings    7  the irregular comparatives decline like fortior: melius, maiōrem, peiōra
 *     c27-than       8  quam and the ablative of comparison beside the irregular forms; quam optimus
 *     c27-similis    9  similis and dissimilis with a genitive or a dative; quot
 *     c27-words     10  the chapter's nouns, adjectives and verbs
 *     c27-final     11  the chapter mixed
 *   ]
 * }
 * The irregular forms are the Notebook chart c27-irregular, the superlatives in -rimus and -limus c27-errimus,
 * plūs c27-plus.
 *
 * Words: chapters 1 to 27 of the vocabulary file only. Every lemma is a headword of that file letter for letter,
 * and prior (prior, prius), which the book's chart gives with no plain word. Every Latin card and every Latin word
 * of a text is a real form of a word of chapters 1 to 27, macrons as the book prints them.
 * Compared here: chapter 26's adjectives by rule (ūtilis and dīligēns too), and
 *   the six in -lis with -limus on the base: facilis, difficilis, similis, dissimilis, gracilis, humilis (ūtilis and
 *   fidēlis keep -issimus);
 *   the adjectives in -er with -rimus on the masculine in -er: līber, pulcher, miser, ācer, celer, asper; their
 *   comparatives stand on the base (līberior, pulchrior, miserior, ācrior, celerior, asperior);
 *   bonus, melior, optimus; magnus, maior, maximus; malus, peior, pessimus; multus, plūs, plūrimus; parvus, minor,
 *   minimus; prior, prīmus; superus, superior, summus or suprēmus.
 * Never compared here: dexter, sinister, noster, vester, alter. No adverb is compared (chapter 32).
 * Plūs: in the singular a neuter noun (plūs, plūris, no dative, plūs, plūre) with a genitive of the whole; in the
 * plural an adjective (plūrēs, plūra; plūrium; plūribus).
 * The irregular comparatives decline like fortior (meliōrem, meliōre, meliōrēs, meliōra, meliōrum, meliōribus); the
 * neuters are melius, maius, peius, minus, prius. The superlatives decline like magnus.
 * After quam, “than”, the second thing stands in the case of the first. The ablative of comparison stands only
 * where the first thing is a nominative or an accusative. Quam with a superlative is “as … as possible”.
 * Similis and dissimilis take a genitive or a dative; a question never shows both on its cards.
 * Option keys. A Latin card's key is its form, or the words it shows (latin: true). A case card is keyed by its
 * case, a job card by its job; a degree card by pos, comp, sup or none; an ending card by its ending.
 * Word: { w, r, lemma, g, t?, after?, tag? } as in data.js; r is its case, or its job key where the job is the
 * point (compar for the ablative of comparison, whole for the genitive of the whole). A preposition, an adverb,
 * quam or quot has r: null.
 * A comparative or a superlative: lemma its adjective's headword (melior and optimus: bonus; maior and maximus:
 * magnus; peior and pessimus: malus; minor and minimus: parvus; plūs, plūrēs and plūrimus: multus; superior, summus
 * and suprēmus: superus; prior: prior), g the English of this form (“better”, “best”), tag "describes X". Plūs in
 * the singular is a noun: no tag. The second thing after quam: its case, tag "after quam".
 * Tags: "subject" (the subject of a passive verb), "passive", "infinitive", "after quam", "after X" (a noun after
 * its preposition), "describes X" (an adjective beside its noun or pronoun), "with similis" and "with dissimilis"
 * (the genitive or dative that the adjective takes).
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* lemma (the headword of the vocabulary file) -> a short meaning; it never gives the job away. The older words
     say what the units of chapters 9 to 26 say. */
  var LEX = {
    "dēlectātiō": "delight, pleasure", "nepōs": "grandson", "sōl": "sun", "maiōrēs": "ancestors", "superī": "the gods",
    "dīligēns": "diligent, careful", "dissimilis": "unlike, different", "gracilis": "slender, thin",
    "humilis": "lowly, humble", "maior": "greater; older", "similis": "like, similar", "superus": "above, upper",
    "ūtilis": "useful", "quot": "how many",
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
  /* chapter 27 teaches no new job. The genitive of the whole beside plūs (plūs sapientiae) is chapter 15's job, of
     the 7th grade's casebook; the 8th grade's casebook begins at chapter 18, so the job is defined again here,
     exactly as js/units/ch15.js defines it (as js/units/ch18.js defines the ablative's jobs of chapters 14 and 15
     again) */
  var JOBS = {
    whole: { key: "whole", name: "Genitive of the whole", abbr: "Gen. whole", question: "Part of what?",
             job: "the whole of which a part or an amount is named", tag: "of what whole",
             hook: "The <b>whole</b> stands in the genitive: <i>pars urbis</i>, “part of the city”; <i>satis pecūniae</i>, “enough money”.", of: "gen" }
  };
  /* the ablative of comparison (js/units/ch26.js), the genitive of the whole (ch15.js) and the ablative's jobs of
     chapters 14 to 24 (ch14.js, ch15.js, ch18.js, ch20.js, ch22.js, ch24.js), named exactly as there, for the cards
     of a job question; a casebook that holds chapter 27 holds those chapters too */
  var EARLIER = {
    compar: { name: "Ablative of comparison", question: "Than whom? Than what?" },
    whole: { name: "Genitive of the whole", question: "Part of what?" },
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
  /* beside the genitive of the whole, the other things a form in -ae or -is can be, each named by its job
     (js/data.js's job names, as js/units/ch25.js's cards are): “Genitive” alone would be true of the whole too */
  var CASEJOB = {
    gen: { label: "Possession", sub: "Whose is it?" },
    dat: { label: "Indirect object", sub: "To or for whom?" },
    nom: { label: "Subject", sub: "Who does it?" }
  };

  /* ---------------------------------------------------------------- options */
  /* job cards: the older jobs, and beside the whole a case named by its job */
  function opts(keys) {
    return keys.map(function (k) {
      if (EARLIER[k]) { return { k: k, label: EARLIER[k].name, sub: EARLIER[k].question }; }
      return { k: k, label: CASEJOB[k].label, sub: CASEJOB[k].sub };
    });
  }
  /* the endings that make a superlative, and the comparative's: cards for “which ending?” */
  var END = {
    issimus: { label: "-issimus", sub: "on the base" },
    limus: { label: "-limus", sub: "on the base" },
    rimus: { label: "-rimus", sub: "on the masculine" },
    ior: { label: "-ior", sub: "on the base" }
  };
  function endings() { return ["issimus", "limus", "rimus", "ior"].map(function (k) { return { k: k, label: END[k].label, sub: END[k].sub }; }); }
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
  /** (2.30) an irregular form asked back to its plain word */
  function COMPFROM(form) { return "<i>" + form + "</i> is the comparative of which adjective?"; }
  function SUPFROM(form) { return "<i>" + form + "</i> is the superlative of which adjective?"; }
  /** (2.30) the ending that makes an entry's superlative */
  function SUPEND(entry) { return ENTRY(entry) + ": which ending makes its superlative?"; }
  /** (2.30) a word beside similis or dissimilis: a genitive or a dative */
  function WITH(word, adj) { word.tag = "with " + adj; return word; }
  /** (2.30) quot, “how many”: it never changes */
  function QUOT(form) { return x(form || "Quot", "quot", "how many"); }
  /** (2.30) plūs in the singular: a neuter noun, “more”, the object unless a case is given */
  function PLUS(form, role) { return { w: form || "plūs", r: role || "acc", lemma: "multus", g: "more" }; }
  /** (2.30) the same as the gap of a question whose cards are forms of multus in several degrees: the plain meaning */
  function PLUSQ(form, role) { return { w: form || "plūs", r: role || "acc", lemma: "multus", g: "much" }; }
  /** (2.30) the genitive of the whole beside plūs */
  function wh(form, lemma, extra) { return n(form, "whole", lemma, extra); }

  /* ------------------------------------------------------------------ files */
  var FILES = [
    /* ============================ FILE 1 ============================ */
    {
      id: "c27-limus", n: 1, title: "Six in -lis: Facillimus", notebook: "c27-errimus",
      blurb: "Six adjectives in -lis make the superlative with -limus.",
      briefing: [
        { mood: "wave",
          say: "Chapter 26 gave the rule, Detective: <b>-issimus</b> makes the superlative. Six adjectives in <b>-lis</b> break it: they take <b>-limus</b>." },
        { mood: "point",
          say: "<i>Facilis</i>, easy; <i>facilior</i>, easier; <i>facillimus</i>, easiest. The comparative keeps the rule. Only the superlative is odd: a double <b>l</b>." },
        { mood: "think", show: "recap",
          say: "The six: <i>facilis</i>, <i>difficilis</i>, <i>similis</i>, <i>dissimilis</i>, <i>gracilis</i>, <i>humilis</i>. Learn them as a set." },
        { mood: "search",
          say: "Every other adjective in <b>-lis</b> keeps the rule: <i>ūtilis</i>, <i>ūtilissimus</i>; <i>fidēlis</i>, <i>fidēlissimus</i>." },
        { mood: "point", point: "notebook",
          say: "<i>Facillimus, -a, -um</i> declines like <i>magnus</i> and agrees with its noun. The chart is in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "facilis, facilior, facillimus: easiest" },
          { k: "nom", text: "difficilis, difficilior, difficillimus" },
          { k: "nom", text: "similis, simillimus; dissimilis, dissimillimus" },
          { k: "nom", text: "gracilis, gracillimus; humilis, humillimus" },
          { k: "nom", text: "but ūtilis, ūtilior, ūtilissimus" }
        ]
      },
      questions: [
        { id: "c27-limus-1", type: "choice", shuffle: true,
          prompt: SUPEND("facilis, facile"),
          options: endings(), answer: "limus",
          whyNot: {
            issimus: "<b>-issimus</b> is the rule, but <i>facilis</i> is one of the six in <b>-lis</b> that break it.",
            rimus: "<b>-rimus</b> stands on a masculine in <b>-er</b>, like <i>pulcher</i>. <i>Facilis</i> has none.",
            ior: "<b>-ior</b> makes the comparative: <i>facilior</i>, easier."
          },
          clues: [
            { say: "<b>-ior</b> says “more”, not “most”.", eliminates: "ior" },
            { say: "<i>Facilis</i> does not end in <b>-er</b>.", eliminates: "rimus" }
          ],
          why: "<i>Facilis</i> is one of the six: <b>-limus</b> on the base <i>facil-</i> makes <i>facillimus</i>, “easiest”." },
        { id: "c27-limus-2", type: "choice", shuffle: true,
          prompt: SAYS("via facillima"),
          options: meanings([["pos", "the easy road"], ["comp", "the easier road"], ["sup", "the easiest road"], ["other", "the most useful road"]]), answer: "sup",
          whyNot: {
            pos: "“The easy road” is the positive: <i>via facilis</i>.",
            comp: "“Easier” is the comparative, with <b>-ior</b>: <i>via facilior</i>.",
            other: "“Most useful” is <i>ūtilissima</i>, from <i>ūtilis</i>. This word is from <i>facilis</i>, easy."
          },
          clues: [
            { say: "The word comes from <i>facilis</i>.", eliminates: "other" },
            { say: "A double <b>l</b> and <b>-ima</b>: more than the plain word.", eliminates: "pos" }
          ],
          why: "<b>-lima</b> on the base <i>facil-</i> is the superlative, feminine like <i>via</i>: “the easiest road”." },
        { id: "c27-limus-3", type: "choice", shuffle: true,
          prompt: DEGREE("difficillimus"),
          options: degrees(), answer: "sup",
          whyNot: {
            pos: "The positive is the plain word: <i>difficilis</i>, difficult.",
            comp: "The comparative has <b>-ior</b>: <i>difficilior</i>, more difficult.",
            none: "<i>Difficilis</i>, difficult, is an adjective, and this form stands on its base <i>difficil-</i>."
          },
          clues: [
            { say: "The base is <i>difficil-</i>, from the adjective <i>difficilis</i>.", eliminates: "none" },
            { say: "No <b>-ior</b> here.", eliminates: "comp" }
          ],
          why: "<b>-limus</b> on the base <i>difficil-</i>: <i>difficillimus</i>, “most difficult”. It is one of the six in <b>-lis</b>." },
        { id: "c27-limus-4", type: "choice", shuffle: true,
          prompt: SUPOF("similis, simile"),
          options: forms(["simillimus", "similior", "similis", "dissimillimus"]), answer: "simillimus",
          whyNot: {
            "similior": "<i>Similior</i> has <b>-ior</b>: the comparative, “more like”.",
            "similis": "<i>Similis</i> is the plain word, the positive.",
            "dissimillimus": "<i>Dissimillimus</i> is a superlative, but of <i>dissimilis</i>, unlike."
          },
          clues: [
            { say: "Nothing stands before the base <i>simil-</i>.", eliminates: "dissimillimus" },
            { say: "<b>-ior</b> is the comparative’s ending.", eliminates: "similior" }
          ],
          why: "<i>Similis</i> is one of the six in <b>-lis</b>: its superlative has <b>-limus</b>, “most like”." },
        { id: "c27-limus-5", type: "sentence", shuffle: true, prompt: DEG_PROMPT,
          words: [A(pr("Haec", "nom", "hic", "this"), "via"), n("via", "nom", "via"), v("est", "sum", "is"), T(P(dgq("facillima", "nom", "facilis", "via"), "."))],
          translation: "This road is <b>the easiest</b>.",
          options: degrees(), answer: "sup",
          whyNot: {
            pos: "The positive would be <i>facilis</i>, with no <b>-lima</b>.",
            comp: "The comparative would be <i>facilior</i>, “easier”.",
            none: "<i>Facillima</i> describes <i>via</i>: it is an adjective, from <i>facilis</i>."
          },
          clues: [
            { say: "It describes <i>via</i> and agrees with it.", eliminates: "none" },
            { say: "The English says “the easiest”, not “easier”.", eliminates: "comp" }
          ],
          why: "<i>Facillima</i> is the superlative of <i>facilis</i>, with <b>-lima</b>: feminine nominative, like <i>via</i>." },
        { id: "c27-limus-6", type: "choice", shuffle: true, gap: true,
          prompt: "“This work is <u>most difficult</u>.”" + GAP_PROMPT,
          words: [A(pr("Hic", "nom", "hic", "this"), "labor"), n("labor", "nom", "labor"), v("est", "sum", "is"), T(P(dgq("difficillimus", "nom", "difficilis", "labor"), "."))],
          translation: "This work is <b>most difficult</b>.",
          options: forms(["difficillimus", "difficilior", "difficilis", "difficillima"]), answer: "difficillimus",
          whyNot: {
            "difficilior": "<i>Difficilior</i> is the comparative: “more difficult”.",
            "difficilis": "<i>Difficilis</i> is the plain word: “difficult”.",
            "difficillima": "<i>Difficillima</i> is feminine. <i>Labor</i> is masculine."
          },
          clues: [
            { say: "<i>Labor</i> is masculine: <i>hic labor</i>.", eliminates: "difficillima" },
            { say: "The English says “most”.", eliminates: "difficilior" }
          ],
          why: "The superlative of <i>difficilis</i> has <b>-limus</b>, and it is masculine nominative like <i>labor</i>." },
        { id: "c27-limus-7", type: "choice", shuffle: true,
          prompt: SUPEND("ūtilis, ūtile"),
          options: endings(), answer: "issimus",
          whyNot: {
            limus: "<b>-limus</b> belongs to six adjectives only, and <i>ūtilis</i> is not one of them.",
            rimus: "<b>-rimus</b> stands on a masculine in <b>-er</b>. <i>Ūtilis</i> has none.",
            ior: "<b>-ior</b> makes the comparative: <i>ūtilior</i>, more useful."
          },
          clues: [
            { say: "The six are <i>facilis</i>, <i>difficilis</i>, <i>similis</i>, <i>dissimilis</i>, <i>gracilis</i>, <i>humilis</i>.", eliminates: "limus" },
            { say: "<b>-ior</b> says “more”, not “most”.", eliminates: "ior" }
          ],
          why: "<i>Ūtilis</i> ends in <b>-lis</b>, but it is not one of the six. It keeps the rule: <i>ūtilissimus</i>, “most useful”." },
        { id: "c27-limus-8", type: "choice", shuffle: true,
          prompt: LATIN("a more slender girl"),
          options: forms(["puella gracilior", "puella gracillima", "puella gracilis", "puellae gracilēs"]), answer: "puella gracilior",
          whyNot: {
            "puella gracillima": "<i>Gracillima</i> is the superlative: “the most slender girl”.",
            "puella gracilis": "<i>Gracilis</i> is the plain word: “a slender girl”.",
            "puellae gracilēs": "<i>Puellae gracilēs</i> is plural: “slender girls”."
          },
          clues: [
            { say: "One girl, not several.", eliminates: "puellae gracilēs" },
            { say: "“More” asks for <b>-ior</b>.", eliminates: "puella gracillima" }
          ],
          why: "The comparative of the six keeps the rule: <b>-ior</b> on the base <i>gracil-</i>, “more slender”." },
        { id: "c27-limus-9", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Puer", "nom", "puer"), n("viam", "acc", "via"), T(dg("facillimam", "acc", "facilis", "easiest", "viam")), P(v("invēnit", "inveniō", "found"), ".")],
          translation: "The boy found the <b>easiest</b> road.",
          options: meanings([["acc", "Accusative singular"], ["nom", "Nominative singular"], ["abl", "Ablative singular"], ["gen", "Genitive plural"]]), answer: "acc",
          whyNot: {
            nom: "The nominative is <i>facillima</i>, beside <i>via</i>.",
            abl: "The ablative is <i>facillimā</i>, with a long <b>-ā</b> and no <b>m</b>.",
            gen: "The genitive plural is <i>facillimārum</i>."
          },
          clues: [
            { say: "It agrees with <i>viam</i>, the thing found.", eliminates: "nom" },
            { say: "One road: the ending is singular.", eliminates: "gen" }
          ],
          why: "<i>Facillimam</i> declines like <i>magnus</i>: <b>-am</b>, accusative singular feminine, like <i>viam</i>." },
        { id: "c27-limus-10", type: "choice", shuffle: true,
          prompt: SAYS("humillimus"),
          options: meanings([["sup", "most humble"], ["comp", "more humble"], ["pos", "humble"], ["other", "most slender"]]), answer: "sup",
          whyNot: {
            comp: "“More humble” is the comparative: <i>humilior</i>.",
            pos: "“Humble” is the plain word: <i>humilis</i>.",
            other: "“Most slender” is <i>gracillimus</i>, from <i>gracilis</i>."
          },
          clues: [
            { say: "The base is <i>humil-</i>: think of “humility”.", eliminates: "other" },
            { say: "<b>-limus</b> says more than the plain word.", eliminates: "pos" }
          ],
          why: "<i>Humilis</i>, lowly or humble, is one of the six: <i>humillimus</i>, “most humble”, or “very lowly”." },
        { id: "c27-limus-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The brothers are <u>most unlike</u>.”" + GAP_PROMPT,
          words: [n("Frātrēs", "nom", "frāter"), v("sunt", "sum", "are"), T(P(dgq("dissimillimī", "nom", "dissimilis", "Frātrēs", "unlike"), "."))],
          translation: "The brothers are <b>most unlike</b>.",
          options: forms(["dissimillimī", "dissimillimus", "dissimiliōrēs", "simillimī"]), answer: "dissimillimī",
          whyNot: {
            "dissimillimus": "<i>Dissimillimus</i> is singular. <i>Frātrēs</i> is plural.",
            "dissimiliōrēs": "<i>Dissimiliōrēs</i> is the comparative: “more unlike”.",
            "simillimī": "<i>Simillimī</i> is “most like”, the opposite. “Unlike” is <i>dissimilis</i>."
          },
          clues: [
            { say: "Several brothers: the ending is plural.", eliminates: "dissimillimus" },
            { say: "<b>dis-</b> turns “like” into “unlike”.", eliminates: "simillimī" }
          ],
          why: "<i>Dissimilis</i> is one of the six: <b>-limī</b>, nominative plural masculine, like <i>frātrēs</i>." },
        { id: "c27-limus-12", type: "choice", shuffle: true,
          prompt: "Which adjective makes its superlative with <b>-limus</b>?",
          options: forms(["gracilis", "fidēlis", "ūtilis", "omnis"]), answer: "gracilis",
          whyNot: {
            "fidēlis": "<i>Fidēlis</i> keeps the rule: <i>fidēlissimus</i>, most faithful.",
            "ūtilis": "<i>Ūtilis</i> keeps the rule: <i>ūtilissimus</i>, most useful.",
            "omnis": "<i>Omnis</i>, “every, all”, is not compared, and it does not end in <b>-lis</b>."
          },
          clues: [
            { say: "“Most faithful” is <i>fidēlissimus</i>.", eliminates: "fidēlis" },
            { say: "“All” has no “more all”.", eliminates: "omnis" }
          ],
          why: "<i>Gracilis</i>, slender, is one of the six: <i>gracillimus</i>. The others keep <b>-issimus</b>." },
        { id: "c27-limus-13", type: "sentence", shuffle: true, prompt: SHADE_PROMPT,
          words: [A(pr("Illa", "nom", "ille", "that"), "fābula"), n("fābula", "nom", "fābula"), T(dgq("facillima", "nom", "facilis", "fābula")), P(v("est", "sum", "is"), ".")],
          translation: "That story is <b>very easy</b>.",
          options: meanings([["pos", "easy"], ["rather", "rather easy"], ["too", "too easy"], ["very", "very easy"]]), answer: "very",
          whyNot: {
            pos: "Plain “easy” would be <i>facilis</i>.",
            rather: "“Rather easy” would be the comparative: <i>facilior</i>.",
            too: "“Too easy” would be the comparative: <i>facilior</i>."
          },
          clues: [
            { say: "<b>-limus</b> is a superlative’s ending.", eliminates: "rather" },
            { say: "It is more than the plain word.", eliminates: "pos" }
          ],
          why: "With nothing compared, a superlative says “very”: <i>facillima</i>, “very easy”." },
        { id: "c27-limus-14", type: "choice", shuffle: true,
          prompt: LATIN("the most difficult times"),
          options: forms(["tempora difficillima", "tempus difficillimum", "tempora difficiliōra", "tempora difficilia"]), answer: "tempora difficillima",
          whyNot: {
            "tempus difficillimum": "<i>Tempus difficillimum</i> is singular: “the most difficult time”.",
            "tempora difficiliōra": "<i>Difficiliōra</i> is the comparative: “more difficult times”.",
            "tempora difficilia": "<i>Difficilia</i> is the plain word: “difficult times”."
          },
          clues: [
            { say: "“Times”: more than one.", eliminates: "tempus difficillimum" },
            { say: "“Most” is not <b>-ior</b>.", eliminates: "tempora difficiliōra" }
          ],
          why: "<i>Tempora</i> is neuter plural, so the superlative is <i>difficillima</i>: <b>-lima</b>, like <i>magna</i>." }
      ]
    },
    /* ============================ FILE 2 ============================ */
    {
      id: "c27-rimus", n: 2, title: "In -er: Pulcherrimus", notebook: "c27-errimus",
      blurb: "A masculine in -er makes its superlative with -rimus.",
      briefing: [
        { mood: "wave",
          say: "A second way to break the rule, Detective. An adjective whose masculine ends in <b>-er</b> takes <b>-rimus</b>, not <b>-issimus</b>." },
        { mood: "point",
          say: "<b>-rimus</b> stands on the masculine itself, not on the base: <i>pulcher</i>, <i>pulcherrimus</i>; <i>ācer</i>, <i>ācerrimus</i>. A double <b>r</b>." },
        { mood: "think", show: "recap",
          say: "The comparative keeps the rule: <b>-ior</b> on the base. So the <b>e</b> may drop, <i>pulchrior</i>, <i>ācrior</i>, or stay: <i>līberior</i>, <i>miserior</i>." },
        { mood: "search",
          say: "The feminine shows the base: <i>pulchra</i>, so <i>pulchr-</i>; <i>misera</i>, so <i>miser-</i>; <i>ācris</i>, so <i>ācr-</i>." },
        { mood: "point", point: "notebook",
          say: "<i>Pulcherrimus, -a, -um</i> declines like <i>magnus</i> and agrees with its noun. The chart is in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "pulcher, pulchrior, pulcherrimus" },
          { k: "nom", text: "ācer, ācrior, ācerrimus" },
          { k: "nom", text: "līber, līberior, līberrimus" },
          { k: "nom", text: "miser, miserior, miserrimus" },
          { k: "nom", text: "celer, celerrimus; asper, asperrimus" }
        ]
      },
      questions: [
        { id: "c27-rimus-1", type: "choice", shuffle: true,
          prompt: SUPEND("pulcher, pulchra, pulchrum"),
          options: endings(), answer: "rimus",
          whyNot: {
            issimus: "<b>-issimus</b> is the rule, but a masculine in <b>-er</b> like <i>pulcher</i> breaks it.",
            limus: "<b>-limus</b> belongs to six adjectives in <b>-lis</b>, like <i>facilis</i>.",
            ior: "<b>-ior</b> makes the comparative: <i>pulchrior</i>, more beautiful."
          },
          clues: [
            { say: "<i>Pulcher</i> does not end in <b>-lis</b>.", eliminates: "limus" },
            { say: "<b>-ior</b> says “more”, not “most”.", eliminates: "ior" }
          ],
          why: "The masculine <i>pulcher</i> ends in <b>-er</b>, so <b>-rimus</b> stands on it: <i>pulcherrimus</i>, “most beautiful”." },
        { id: "c27-rimus-2", type: "choice", shuffle: true,
          prompt: SAYS("puella pulcherrima"),
          options: meanings([["pos", "a beautiful girl"], ["comp", "a more beautiful girl"], ["sup", "the most beautiful girl"], ["pl", "the most beautiful girls"]]), answer: "sup",
          whyNot: {
            pos: "“A beautiful girl” is the positive: <i>puella pulchra</i>.",
            comp: "“More beautiful” is the comparative: <i>puella pulchrior</i>.",
            pl: "“Girls” would be plural: <i>puellae pulcherrimae</i>."
          },
          clues: [
            { say: "One girl: <i>puella</i>.", eliminates: "pl" },
            { say: "<b>-rima</b> is more than the plain word.", eliminates: "pos" }
          ],
          why: "<b>-rima</b> on <i>pulcher</i> is the superlative, feminine like <i>puella</i>: “the most beautiful girl”." },
        { id: "c27-rimus-3", type: "choice", shuffle: true,
          prompt: COMPOF("ācer, ācris, ācre"),
          options: forms(["ācrior", "ācerrimus", "ācris", "ācrem"]), answer: "ācrior",
          whyNot: {
            "ācerrimus": "<i>Ācerrimus</i> is the superlative: “keenest”.",
            "ācris": "<i>Ācris</i> is the plain word, feminine: “keen”.",
            "ācrem": "<i>Ācrem</i> is the plain word in the accusative."
          },
          clues: [
            { say: "A double <b>r</b> marks the superlative.", eliminates: "ācerrimus" },
            { say: "The comparative ends in <b>-ior</b>.", eliminates: "ācrem" }
          ],
          why: "<b>-ior</b> stands on the base <i>ācr-</i>, which the feminine <i>ācris</i> shows: <i>ācrior</i>, “keener”. The <b>e</b> drops." },
        { id: "c27-rimus-4", type: "choice", shuffle: true,
          prompt: SAYS("vir miserrimus"),
          options: meanings([["sup", "the most miserable man"], ["comp", "the more miserable man"], ["pos", "the miserable man"], ["other", "the freest man"]]), answer: "sup",
          whyNot: {
            comp: "“More miserable” is the comparative: <i>vir miserior</i>.",
            pos: "“The miserable man” is the positive: <i>vir miser</i>.",
            other: "“The freest man” is <i>vir līberrimus</i>, from <i>līber</i>, free."
          },
          clues: [
            { say: "The word comes from <i>miser</i>.", eliminates: "other" },
            { say: "<b>-rimus</b> is not the comparative’s <b>-ior</b>.", eliminates: "comp" }
          ],
          why: "<b>-rimus</b> on the masculine <i>miser</i>: <i>miserrimus</i>, “most miserable”." },
        { id: "c27-rimus-5", type: "sentence", shuffle: true, prompt: DEG_PROMPT,
          words: [A(pr("Hic", "nom", "hic", "this"), "populus"), n("populus", "nom", "populus"), T(dgq("līberrimus", "nom", "līber", "populus")), P(v("est", "sum", "is"), ".")],
          translation: "This people is <b>the freest</b>.",
          options: degrees(), answer: "sup",
          whyNot: {
            pos: "The positive would be <i>līber</i>, with no <b>-rimus</b>.",
            comp: "The comparative would be <i>līberior</i>, “freer”.",
            none: "<i>Līberrimus</i> describes <i>populus</i>: it is an adjective, from <i>līber</i>, free."
          },
          clues: [
            { say: "It describes <i>populus</i> and agrees with it.", eliminates: "none" },
            { say: "The English says “the freest”, not “freer”.", eliminates: "comp" }
          ],
          why: "<i>Līberrimus</i> is the superlative of <i>līber</i>: <b>-rimus</b> on the masculine in <b>-er</b>." },
        { id: "c27-rimus-6", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Dux", "nom", "dux"), n("mīlitēs", "acc", "mīles"), T(dg("ācerrimōs", "acc", "ācer", "keenest", "mīlitēs")), P(v("laudāvit", "laudō", "praised"), ".")],
          translation: "The leader praised the <b>keenest</b> soldiers.",
          options: meanings([["acc", "Accusative plural"], ["nom", "Nominative plural"], ["gen", "Genitive plural"], ["dat", "Dative plural"]]), answer: "acc",
          whyNot: {
            nom: "The nominative plural is <i>ācerrimī</i>.",
            gen: "The genitive plural is <i>ācerrimōrum</i>.",
            dat: "The dative plural is <i>ācerrimīs</i>."
          },
          clues: [
            { say: "It agrees with <i>mīlitēs</i>, the ones praised.", eliminates: "nom" },
            { say: "“Of the keenest” would end in <b>-ōrum</b>.", eliminates: "gen" }
          ],
          why: "<i>Ācerrimōs</i> declines like <i>magnus</i>: <b>-ōs</b>, accusative plural masculine, like <i>mīlitēs</i>." },
        { id: "c27-rimus-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The sister tells a <u>most beautiful</u> story.”" + GAP_PROMPT,
          words: [n("Soror", "nom", "soror"), n("fābulam", "acc", "fābula"), T(dgq("pulcherrimam", "acc", "pulcher", "fābulam")), P(v("nārrat", "nārrō", "tells"), ".")],
          translation: "The sister tells a <b>most beautiful</b> story.",
          options: forms(["pulcherrimam", "pulcherrimum", "pulchriōrem", "pulchram"]), answer: "pulcherrimam",
          whyNot: {
            "pulcherrimum": "<i>Pulcherrimum</i> is masculine or neuter. <i>Fābulam</i> is feminine.",
            "pulchriōrem": "<i>Pulchriōrem</i> is the comparative: “more beautiful”.",
            "pulchram": "<i>Pulchram</i> is the plain word: “beautiful”."
          },
          clues: [
            { say: "<i>Fābula</i> is feminine.", eliminates: "pulcherrimum" },
            { say: "“Most” is not <b>-ior</b>.", eliminates: "pulchriōrem" }
          ],
          why: "<b>-rimam</b> on <i>pulcher</i>: the superlative, feminine accusative like <i>fābulam</i>." },
        { id: "c27-rimus-8", type: "choice", shuffle: true,
          prompt: LATIN("a freer people"),
          options: forms(["populus līberior", "populus līberrimus", "populus līber", "populī līberī"]), answer: "populus līberior",
          whyNot: {
            "populus līberrimus": "<i>Līberrimus</i> is the superlative: “the freest people”.",
            "populus līber": "<i>Līber</i> is the plain word: “a free people”.",
            "populī līberī": "<i>Populī līberī</i> is plain and plural: “free peoples”."
          },
          clues: [
            { say: "One people, not several.", eliminates: "populī līberī" },
            { say: "“Freer” asks for <b>-ior</b>.", eliminates: "populus līberrimus" }
          ],
          why: "<b>-ior</b> stands on the base <i>līber-</i>, which the feminine <i>lībera</i> shows. Here the <b>e</b> stays." },
        { id: "c27-rimus-9", type: "sentence", shuffle: true, prompt: SHADE_PROMPT,
          words: [n("Mare", "nom", "mare"), T(dgq("asperrimum", "nom", "asper", "Mare", "rough")), P(v("erat", "sum", "was"), ".")],
          translation: "The sea was <b>very rough</b>.",
          options: meanings([["pos", "rough"], ["rather", "rather rough"], ["too", "too rough"], ["very", "very rough"]]), answer: "very",
          whyNot: {
            pos: "Plain “rough” would be <i>asperum</i>.",
            rather: "“Rather rough” would be the comparative: <i>asperius</i>.",
            too: "“Too rough” would be the comparative: <i>asperius</i>."
          },
          clues: [
            { say: "<b>-rimum</b> is a superlative’s ending.", eliminates: "too" },
            { say: "It is more than the plain word.", eliminates: "pos" }
          ],
          why: "With nothing compared, a superlative says “very”: <i>asperrimum</i>, “very rough”." },
        { id: "c27-rimus-10", type: "choice", shuffle: true,
          prompt: "Which adjective makes its superlative with <b>-rimus</b>?",
          options: forms(["celer", "brevis", "facilis", "fēlīx"]), answer: "celer",
          whyNot: {
            "brevis": "<i>Brevis</i> keeps the rule: <i>brevissimus</i>, shortest.",
            "facilis": "<i>Facilis</i> is one of the six in <b>-lis</b>: <i>facillimus</i>, with <b>-limus</b>.",
            "fēlīx": "<i>Fēlīx</i> keeps the rule: <i>fēlīcissimus</i>, luckiest."
          },
          clues: [
            { say: "<b>-rimus</b> needs a masculine in <b>-er</b>.", eliminates: "brevis" },
            { say: "The six in <b>-lis</b> take <b>-limus</b>.", eliminates: "facilis" }
          ],
          why: "<i>Celer</i>, swift, has a masculine in <b>-er</b>: <i>celerrimus</i>, “swiftest”." },
        { id: "c27-rimus-11", type: "sentence", shuffle: true, prompt: DEG_PROMPT,
          words: [pr("Nihil", "nom", "nihil", "nothing"), v("est", "sum", "is"), T(dgq("miserius", "nom", "miser", "Nihil")), P(cf("bellō", "bellum"), ".")],
          translation: "Nothing is <b>more miserable</b> than war.",
          options: degrees(), answer: "comp",
          whyNot: {
            pos: "The positive would be <i>miserum</i>, with no <b>-ius</b>.",
            sup: "The superlative would be <i>miserrimum</i>, with a double <b>r</b>.",
            none: "<i>Miserius</i> describes <i>nihil</i>: it is an adjective, from <i>miser</i>."
          },
          clues: [
            { say: "It describes <i>nihil</i>, a neuter word.", eliminates: "none" },
            { say: "The English says “more … than”.", eliminates: "sup" }
          ],
          why: "<i>Miserius</i> is the comparative’s neuter: <b>-ius</b> on the base <i>miser-</i>. <i>Bellō</i> is the ablative of comparison." },
        { id: "c27-rimus-12", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl is <u>more beautiful</u> than the rose.”" + GAP_PROMPT,
          words: [n("Puella", "nom", "puella"), v("est", "sum", "is"), T(dgq("pulchrior", "nom", "pulcher", "Puella")), QUAM(), P(AQ(n("rosa", "nom", "rosa")), ".")],
          translation: "The girl is <b>more beautiful</b> than the rose.",
          options: forms(["pulchrior", "pulcherrima", "pulchra", "pulchrius"]), answer: "pulchrior",
          whyNot: {
            "pulcherrima": "<i>Pulcherrima</i> is the superlative: “most beautiful”. Before <i>quam</i>, “than”, stands a comparative.",
            "pulchra": "<i>Pulchra</i> is the plain word: “beautiful”.",
            "pulchrius": "<i>Pulchrius</i> is the comparative’s neuter. <i>Puella</i> is feminine."
          },
          clues: [
            { say: "<i>Puella</i> is feminine: not <b>-ius</b>.", eliminates: "pulchrius" },
            { say: "“More … than” is not “most”.", eliminates: "pulcherrima" }
          ],
          why: "<b>-ior</b> on the base <i>pulchr-</i>, masculine and feminine alike: <i>pulchrior</i>. The <b>e</b> of <i>pulcher</i> drops." },
        { id: "c27-rimus-13", type: "choice", shuffle: true,
          prompt: SUPFROM("ācerrimus"),
          options: forms(["ācer", "acerbus", "asper", "aequus"]), answer: "ācer",
          whyNot: {
            "acerbus": "<i>Acerbus</i>, harsh, keeps the rule: <i>acerbissimus</i>.",
            "asper": "<i>Asper</i>, rough, makes <i>asperrimus</i>, with <b>sp</b>.",
            "aequus": "<i>Aequus</i>, level, keeps the rule: <i>aequissimus</i>."
          },
          clues: [
            { say: "<b>-rimus</b> stands on a masculine in <b>-er</b>.", eliminates: "acerbus" },
            { say: "This word has no <b>sp</b>.", eliminates: "asper" }
          ],
          why: "Take <b>-rimus</b> away and the masculine is left: <i>ācer</i>, keen. So <i>ācerrimus</i> is “keenest”." },
        { id: "c27-rimus-14", type: "choice", shuffle: true,
          prompt: LATIN("the swiftest ships"),
          options: forms(["nāvēs celerrimae", "nāvis celerrima", "nāvēs celeriōrēs", "nāvēs celerēs"]), answer: "nāvēs celerrimae",
          whyNot: {
            "nāvis celerrima": "<i>Nāvis celerrima</i> is singular: “the swiftest ship”.",
            "nāvēs celeriōrēs": "<i>Celeriōrēs</i> is the comparative: “swifter ships”.",
            "nāvēs celerēs": "<i>Celerēs</i> is the plain word: “swift ships”."
          },
          clues: [
            { say: "“Ships”: more than one.", eliminates: "nāvis celerrima" },
            { say: "“Swiftest” is not <b>-ior</b>.", eliminates: "nāvēs celeriōrēs" }
          ],
          why: "<i>Nāvēs</i> is feminine plural, so the superlative of <i>celer</i> is <i>celerrimae</i>: <b>-rimae</b>, like <i>magnae</i>." }
      ]
    },
    /* ============================ FILE 3 ============================ */
    {
      id: "c27-better", n: 3, title: "Good, Better, Best", notebook: "c27-irregular",
      blurb: "Bonus, melior, optimus; malus, peior, pessimus.",
      briefing: [
        { mood: "wave",
          say: "Some adjectives are too common to keep any rule, Detective. English has them too: good, <b>better</b>, <b>best</b>; bad, <b>worse</b>, <b>worst</b>." },
        { mood: "point",
          say: "Latin changes the whole word as well: <i>bonus</i>, <i>melior</i>, <i>optimus</i>. There is no <b>-ior</b> on <i>bon-</i> and no <b>-issimus</b>." },
        { mood: "think", show: "recap",
          say: "And <i>malus</i>, bad; <i>peior</i>, worse; <i>pessimus</i>, worst. Learn each trio as three words." },
        { mood: "search",
          say: "English kept them. To <b>ameliorate</b> is to make better, and an <b>optimist</b> hopes for the best. A <b>pessimist</b> expects the worst." },
        { mood: "point", point: "notebook",
          say: "<i>Melior</i> and <i>peior</i> decline like <i>fortior</i>, <i>optimus</i> and <i>pessimus</i> like <i>magnus</i>. The chart is in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "bonus, melior, optimus: good, better, best" },
          { k: "nom", text: "malus, peior, pessimus: bad, worse, worst" },
          { k: "nom", text: "melior, melius: better" },
          { k: "nom", text: "peior, peius: worse" },
          { k: "nom", text: "optimus, -a, -um; pessimus, -a, -um" }
        ]
      },
      questions: [
        { id: "c27-better-1", type: "choice", shuffle: true,
          prompt: COMPOF("bonus, bona, bonum"),
          options: forms(["melior", "peior", "optimus", "pessimus"]), answer: "melior",
          whyNot: {
            "peior": "<i>Peior</i> is “worse”, the comparative of <i>malus</i>.",
            "optimus": "<i>Optimus</i> is “best”, the superlative of <i>bonus</i>.",
            "pessimus": "<i>Pessimus</i> is “worst”, the superlative of <i>malus</i>."
          },
          clues: [
            { say: "A pessimist expects the worst, not something better.", eliminates: "pessimus" },
            { say: "A “pejorative” word makes a thing sound worse.", eliminates: "peior" }
          ],
          why: "<i>Bonus</i>, <i>melior</i>, <i>optimus</i>: good, better, best. Think of “ameliorate”, to make better." },
        { id: "c27-better-2", type: "choice", shuffle: true,
          prompt: SUPOF("malus, mala, malum"),
          options: forms(["pessimus", "peior", "optimus", "malum"]), answer: "pessimus",
          whyNot: {
            "peior": "<i>Peior</i> is the comparative: “worse”.",
            "optimus": "<i>Optimus</i> is “best”, the superlative of <i>bonus</i>.",
            "malum": "<i>Malum</i> is the plain word, neuter: “bad”."
          },
          clues: [
            { say: "An optimist hopes for the best.", eliminates: "optimus" },
            { say: "<b>-ior</b> is a comparative’s ending.", eliminates: "peior" }
          ],
          why: "<i>Malus</i>, <i>peior</i>, <i>pessimus</i>: bad, worse, worst. A pessimist expects the worst." },
        { id: "c27-better-3", type: "choice", shuffle: true,
          prompt: SAYS("melior"),
          options: meanings([["pos", "good"], ["comp", "better"], ["sup", "best"], ["other", "worse"]]), answer: "comp",
          whyNot: {
            pos: "“Good” is the plain word: <i>bonus</i>.",
            sup: "“Best” is the superlative: <i>optimus</i>.",
            other: "“Worse” is <i>peior</i>, from <i>malus</i>."
          },
          clues: [
            { say: "To “ameliorate” a thing is to improve it.", eliminates: "other" },
            { say: "<b>-ior</b> is a comparative’s ending.", eliminates: "sup" }
          ],
          why: "<i>Melior</i> is the comparative of <i>bonus</i>: “better”. The whole word changes, as in English." },
        { id: "c27-better-4", type: "choice", shuffle: true,
          prompt: COMPFROM("peior"),
          options: forms(["malus", "bonus", "parvus", "miser"]), answer: "malus",
          whyNot: {
            "bonus": "The comparative of <i>bonus</i> is <i>melior</i>, better.",
            "parvus": "The comparative of <i>parvus</i>, small, is <i>minor</i>.",
            "miser": "<i>Miser</i> keeps the rule: <i>miserior</i>, more miserable."
          },
          clues: [
            { say: "A “pejorative” word makes a thing sound worse, not better.", eliminates: "bonus" },
            { say: "<i>Miser</i> has a comparative by rule, in <b>-ior</b> on its base.", eliminates: "miser" }
          ],
          why: "<i>Peior</i>, “worse”, is the comparative of <i>malus</i>, bad. The whole word changes." },
        { id: "c27-better-5", type: "choice", shuffle: true,
          prompt: DEGREE("optimus"),
          options: degrees(), answer: "sup",
          whyNot: {
            pos: "The positive is <i>bonus</i>, good.",
            comp: "The comparative is <i>melior</i>, better.",
            none: "<i>Optimus, -a, -um</i> is an adjective: it belongs to <i>bonus</i>, good."
          },
          clues: [
            { say: "It declines like <i>magnus</i>: <i>optimus, optima, optimum</i>.", eliminates: "none" },
            { say: "An optimist hopes for the <b>best</b>.", eliminates: "comp" }
          ],
          why: "<i>Optimus</i>, “best”, is the superlative of <i>bonus</i>. It ends in <b>-imus</b>, but it does not stand on <i>bon-</i>." },
        { id: "c27-better-6", type: "sentence", shuffle: true, prompt: DEG_PROMPT,
          words: [A(pr("Hoc", "nom", "hic", "this"), "cōnsilium"), n("cōnsilium", "nom", "cōnsilium"), v("est", "sum", "is"), T(P(dgq("melius", "nom", "bonus", "cōnsilium"), "."))],
          translation: "This plan is <b>better</b>.",
          options: degrees(), answer: "comp",
          whyNot: {
            pos: "The positive would be <i>bonum</i>, “good”.",
            sup: "The superlative would be <i>optimum</i>, “best”.",
            none: "<i>Melius</i> describes <i>cōnsilium</i>: it is an adjective, the neuter of <i>melior</i>."
          },
          clues: [
            { say: "It describes <i>cōnsilium</i>, a neuter noun.", eliminates: "none" },
            { say: "The English says “better”, not “best”.", eliminates: "sup" }
          ],
          why: "<i>Melius</i> is the neuter of <i>melior</i>, as <i>fortius</i> is of <i>fortior</i>: the comparative of <i>bonus</i>." },
        { id: "c27-better-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The mother praises the <u>best</u> boy.”" + GAP_PROMPT,
          words: [n("Māter", "nom", "māter"), n("puerum", "acc", "puer"), T(dgq("optimum", "acc", "bonus", "puerum")), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The mother praises the <b>best</b> boy.",
          options: forms(["optimum", "optimus", "meliōrem", "bonum"]), answer: "optimum",
          whyNot: {
            "optimus": "<i>Optimus</i> is nominative. The boy is praised: accusative, like <i>puerum</i>.",
            "meliōrem": "<i>Meliōrem</i> is the comparative: “the better boy”.",
            "bonum": "<i>Bonum</i> is the plain word: “the good boy”."
          },
          clues: [
            { say: "It agrees with <i>puerum</i>, the one praised.", eliminates: "optimus" },
            { say: "“Best” is the highest degree.", eliminates: "meliōrem" }
          ],
          why: "<i>Optimum</i>: the superlative of <i>bonus</i>, accusative singular masculine like <i>puerum</i>." },
        { id: "c27-better-8", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Puerī", "nom", "puer"), n("tempestātem", "acc", "tempestās"), T(dg("peiōrem", "acc", "malus", "worse", "tempestātem")), P(v("timent", "timeō", "fear"), ".")],
          translation: "The boys fear a <b>worse</b> storm.",
          options: meanings([["acc", "Accusative singular"], ["nom", "Nominative singular"], ["dat", "Dative singular"], ["abl", "Ablative singular"]]), answer: "acc",
          whyNot: {
            nom: "The nominative singular is <i>peior</i>.",
            dat: "The dative singular is <i>peiōrī</i>.",
            abl: "The ablative singular is <i>peiōre</i>."
          },
          clues: [
            { say: "It agrees with <i>tempestātem</i>, the thing feared.", eliminates: "nom" },
            { say: "The dative would end in <b>-ī</b>: <i>peiōrī</i>.", eliminates: "dat" }
          ],
          why: "<i>Peior</i> declines like <i>fortior</i>: <b>-ōrem</b>, accusative singular, like <i>tempestātem</i>." },
        { id: "c27-better-9", type: "choice", shuffle: true,
          prompt: LATIN("the worst danger"),
          options: forms(["perīculum pessimum", "perīculum peius", "perīculum malum", "perīcula pessima"]), answer: "perīculum pessimum",
          whyNot: {
            "perīculum peius": "<i>Peius</i> is the comparative’s neuter: “a worse danger”.",
            "perīculum malum": "<i>Malum</i> is the plain word: “a bad danger”.",
            "perīcula pessima": "<i>Perīcula pessima</i> is plural: “the worst dangers”."
          },
          clues: [
            { say: "One danger, not several.", eliminates: "perīcula pessima" },
            { say: "“Worst” is the highest degree, not <b>-ius</b>.", eliminates: "perīculum peius" }
          ],
          why: "<i>Pessimum</i>: the superlative of <i>malus</i>, neuter singular like <i>perīculum</i>." },
        { id: "c27-better-10", type: "choice", shuffle: true,
          prompt: SAYS("fīlia optima"),
          options: meanings([["sup", "the best daughter"], ["comp", "the better daughter"], ["pos", "the good daughter"], ["other", "the worst daughter"]]), answer: "sup",
          whyNot: {
            comp: "“The better daughter” is the comparative: <i>fīlia melior</i>.",
            pos: "“The good daughter” is the positive: <i>fīlia bona</i>.",
            other: "“The worst daughter” is <i>fīlia pessima</i>, from <i>malus</i>."
          },
          clues: [
            { say: "An optimist hopes for the best.", eliminates: "other" },
            { say: "This is not the plain word <i>bona</i>.", eliminates: "pos" }
          ],
          why: "<i>Optima</i> is the superlative of <i>bonus</i>, feminine like <i>fīlia</i>: “the best daughter”." },
        { id: "c27-better-11", type: "choice", shuffle: true, gap: true,
          prompt: "“Friendship is <u>better</u> than money.”" + GAP_PROMPT,
          words: [n("Amīcitia", "nom", "amīcitia"), v("est", "sum", "is"), T(dgq("melior", "nom", "bonus", "Amīcitia")), QUAM(), P(AQ(n("pecūnia", "nom", "pecūnia")), ".")],
          translation: "Friendship is <b>better</b> than money.",
          options: forms(["melior", "melius", "optima", "bona"]), answer: "melior",
          whyNot: {
            "melius": "<i>Melius</i> is the neuter. <i>Amīcitia</i> is feminine: <i>melior</i>.",
            "optima": "<i>Optima</i> is the superlative: “best”. Before <i>quam</i>, “than”, stands a comparative.",
            "bona": "<i>Bona</i> is the plain word: “good”."
          },
          clues: [
            { say: "<i>Amīcitia</i> is feminine, not neuter.", eliminates: "melius" },
            { say: "“Better … than” is not “best”.", eliminates: "optima" }
          ],
          why: "<i>Melior</i> is masculine and feminine alike, as <i>fortior</i> is. After <i>quam</i>, <i>pecūnia</i> is nominative like <i>amīcitia</i>." },
        { id: "c27-better-12", type: "sentence", shuffle: true, prompt: SHADE_PROMPT,
          words: [n("Cēna", "nom", "cēna"), T(dgq("optima", "nom", "bonus", "Cēna")), P(v("erat", "sum", "was"), ".")],
          translation: "The dinner was <b>very good</b>.",
          options: meanings([["pos", "good"], ["rather", "rather good"], ["too", "too good"], ["very", "very good"]]), answer: "very",
          whyNot: {
            pos: "Plain “good” would be <i>bona</i>.",
            rather: "“Rather good” would be the comparative: <i>melior</i>.",
            too: "“Too good” would be the comparative: <i>melior</i>."
          },
          clues: [
            { say: "<i>Optima</i> is a superlative.", eliminates: "rather" },
            { say: "It is more than the plain word.", eliminates: "pos" }
          ],
          why: "With nothing compared, a superlative says “very”: <i>optima</i>, “very good”, or “excellent”." },
        { id: "c27-better-13", type: "choice", shuffle: true,
          prompt: LATIN("worse"),
          options: forms(["peior", "pessimus", "melior", "malus"]), answer: "peior",
          whyNot: {
            "pessimus": "<i>Pessimus</i> is “worst”, the superlative.",
            "melior": "<i>Melior</i> is “better”, the comparative of <i>bonus</i>.",
            "malus": "<i>Malus</i> is the plain word: “bad”."
          },
          clues: [
            { say: "To “ameliorate” a thing is to improve it.", eliminates: "melior" },
            { say: "“Worse” is a comparative: look for <b>-ior</b>.", eliminates: "pessimus" }
          ],
          why: "<i>Malus</i>, <i>peior</i>, <i>pessimus</i>: bad, worse, worst. English “pejorative” comes from <i>peior</i>." },
        { id: "c27-better-14", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Cōnsilia", "acc", "cōnsilium"), n("virōrum", "gen", "vir"), T(dg("optimōrum", "gen", "bonus", "best", "virōrum")), P(v("audīmus", "audiō", "we hear"), ".")],
          translation: "We hear the plans of the <b>best</b> men.",
          options: meanings([["gen", "Genitive plural"], ["acc", "Accusative singular"], ["nom", "Nominative plural"], ["dat", "Dative plural"]]), answer: "gen",
          whyNot: {
            acc: "The accusative singular is <i>optimum</i>.",
            nom: "The nominative plural is <i>optimī</i>.",
            dat: "The dative plural is <i>optimīs</i>."
          },
          clues: [
            { say: "It agrees with <i>virōrum</i>, “of the men”.", eliminates: "nom" },
            { say: "<b>-ōrum</b> is never a singular ending.", eliminates: "acc" }
          ],
          why: "<i>Optimus</i> declines like <i>magnus</i>: <b>-ōrum</b>, genitive plural masculine, like <i>virōrum</i>." }
      ]
    },
    /* ============================ FILE 4 ============================ */
    {
      id: "c27-great", n: 4, title: "Greater, Smaller, More", notebook: "c27-irregular",
      blurb: "Magnus, maior, maximus; parvus, minor, minimus; multus, plūs.",
      briefing: [
        { mood: "wave",
          say: "Three more change the whole word, Detective: <i>magnus</i>, great; <i>parvus</i>, small; <i>multus</i>, much." },
        { mood: "point",
          say: "<i>Magnus</i>, <i>maior</i>, <i>maximus</i>: great, greater, greatest. English kept <b>major</b> and <b>maximum</b>." },
        { mood: "think", show: "recap",
          say: "<i>Parvus</i>, <i>minor</i>, <i>minimus</i>: small, smaller, smallest. English kept <b>minor</b>, <b>minus</b> and <b>minimum</b>." },
        { mood: "search",
          say: "<i>Multus</i>, <i>plūs</i>, <i>plūrimus</i>: much, more, most. <i>Plūs</i> has ways of its own, and a case file of its own." },
        { mood: "point", point: "notebook",
          say: "The neuters are <i>maius</i> and <i>minus</i>. Of a person <i>maior</i> can say “older”. The chart is in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "magnus, maior, maximus: greater, greatest" },
          { k: "nom", text: "parvus, minor, minimus: smaller, smallest" },
          { k: "nom", text: "multus, plūs, plūrimus: more, most" },
          { k: "nom", text: "maior, maius; minor, minus" },
          { k: "nom", text: "frāter maior: the older brother" }
        ]
      },
      questions: [
        { id: "c27-great-1", type: "choice", shuffle: true,
          prompt: COMPOF("magnus, magna, magnum"),
          options: forms(["maior", "maximus", "melior", "minor"]), answer: "maior",
          whyNot: {
            "maximus": "<i>Maximus</i> is “greatest”, the superlative.",
            "melior": "<i>Melior</i> is “better”, the comparative of <i>bonus</i>.",
            "minor": "<i>Minor</i> is “smaller”, the comparative of <i>parvus</i>."
          },
          clues: [
            { say: "A “minor” matter is a small one.", eliminates: "minor" },
            { say: "A “maximum” is the greatest amount of all.", eliminates: "maximus" }
          ],
          why: "<i>Magnus</i>, <i>maior</i>, <i>maximus</i>: great, greater, greatest. English “major” is the same word." },
        { id: "c27-great-2", type: "choice", shuffle: true,
          prompt: SAYS("minimus"),
          options: meanings([["sup", "smallest"], ["comp", "smaller"], ["pos", "small"], ["other", "greatest"]]), answer: "sup",
          whyNot: {
            comp: "“Smaller” is the comparative: <i>minor</i>.",
            pos: "“Small” is the plain word: <i>parvus</i>.",
            other: "“Greatest” is <i>maximus</i>, from <i>magnus</i>."
          },
          clues: [
            { say: "A “minimum” is the least there can be.", eliminates: "other" },
            { say: "<b>-imus</b> is not a comparative’s ending.", eliminates: "comp" }
          ],
          why: "<i>Parvus</i>, <i>minor</i>, <i>minimus</i>: small, smaller, smallest. English “minimum” is its neuter." },
        { id: "c27-great-3", type: "choice", shuffle: true,
          prompt: SUPFROM("maximus"),
          options: forms(["magnus", "multus", "malus", "miser"]), answer: "magnus",
          whyNot: {
            "multus": "The superlative of <i>multus</i>, much, is <i>plūrimus</i>.",
            "malus": "The superlative of <i>malus</i>, bad, is <i>pessimus</i>.",
            "miser": "<i>Miser</i> makes <i>miserrimus</i>, with <b>-rimus</b>."
          },
          clues: [
            { say: "A pessimist expects the worst: that word belongs to <i>malus</i>.", eliminates: "malus" },
            { say: "A masculine in <b>-er</b> takes <b>-rimus</b>.", eliminates: "miser" }
          ],
          why: "<i>Maximus</i>, “greatest”, is the superlative of <i>magnus</i>. English “maximum” is its neuter." },
        { id: "c27-great-4", type: "choice", shuffle: true,
          prompt: COMPFROM("minor"),
          options: forms(["parvus", "magnus", "multus", "malus"]), answer: "parvus",
          whyNot: {
            "magnus": "The comparative of <i>magnus</i> is <i>maior</i>, greater.",
            "multus": "The comparative of <i>multus</i> is <i>plūs</i>, more.",
            "malus": "The comparative of <i>malus</i> is <i>peior</i>, worse."
          },
          clues: [
            { say: "A “minor” matter is not a great one.", eliminates: "magnus" },
            { say: "“Pejorative” belongs with <i>malus</i>.", eliminates: "malus" }
          ],
          why: "<i>Minor</i>, “smaller”, is the comparative of <i>parvus</i>, small. Think of “minor” and “minus”." },
        { id: "c27-great-5", type: "choice", shuffle: true,
          prompt: DEGREE("plūrimus"),
          options: degrees(), answer: "sup",
          whyNot: {
            pos: "The positive is <i>multus</i>, much.",
            comp: "The comparative is <i>plūs</i>, more.",
            none: "<i>Plūrimus, -a, -um</i> is an adjective: it belongs to <i>multus</i>, much."
          },
          clues: [
            { say: "It declines like <i>magnus</i>: <i>plūrimus, -a, -um</i>.", eliminates: "none" },
            { say: "The comparative is the short word <i>plūs</i>.", eliminates: "comp" }
          ],
          why: "<i>Plūrimus</i>, “most” or “very much”, is the superlative of <i>multus</i>." },
        { id: "c27-great-6", type: "choice", shuffle: true,
          prompt: SAYS("frāter maior"),
          options: meanings([["comp", "the older brother"], ["sup", "the oldest brother"], ["min", "the younger brother"], ["other", "the better brother"]]), answer: "comp",
          whyNot: {
            sup: "“The oldest brother” is the superlative: <i>frāter maximus</i>.",
            min: "“The younger brother” is <i>frāter minor</i>, from <i>parvus</i>.",
            other: "“The better brother” is <i>frāter melior</i>, from <i>bonus</i>."
          },
          clues: [
            { say: "<i>Maior</i> belongs to <i>magnus</i>, not to <i>bonus</i>.", eliminates: "other" },
            { say: "<b>-ior</b> compares two: it is not the highest degree.", eliminates: "sup" }
          ],
          why: "<i>Maior</i> is “greater”. Of a person it says “greater in years”: older. The <i>frāter minor</i> is the younger one." },
        { id: "c27-great-7", type: "sentence", shuffle: true, prompt: DEG_PROMPT,
          words: [A(pr("Haec", "nom", "hic", "this"), "īnsula"), n("īnsula", "nom", "īnsula"), T(dgq("minor", "nom", "parvus", "īnsula")), P(v("est", "sum", "is"), ".")],
          translation: "This island is <b>smaller</b>.",
          options: degrees(), answer: "comp",
          whyNot: {
            pos: "The positive would be <i>parva</i>, “small”.",
            sup: "The superlative would be <i>minima</i>, “smallest”.",
            none: "<i>Minor</i> describes <i>īnsula</i>: it is an adjective, from <i>parvus</i>, small."
          },
          clues: [
            { say: "It describes <i>īnsula</i> and agrees with it.", eliminates: "none" },
            { say: "The English says “smaller”, not “smallest”.", eliminates: "sup" }
          ],
          why: "<i>Minor</i> is the comparative of <i>parvus</i>, masculine and feminine alike, as <i>fortior</i> is." },
        { id: "c27-great-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The leader has the <u>greatest</u> glory.”" + GAP_PROMPT,
          words: [n("Dux", "nom", "dux"), T(dgq("maximam", "acc", "magnus", "glōriam", "great")), n("glōriam", "acc", "glōria"), P(v("habet", "habeō", "has"), ".")],
          translation: "The leader has the <b>greatest</b> glory.",
          options: forms(["maximam", "maximum", "maiōrem", "magnam"]), answer: "maximam",
          whyNot: {
            "maximum": "<i>Maximum</i> is masculine or neuter. <i>Glōriam</i> is feminine.",
            "maiōrem": "<i>Maiōrem</i> is the comparative: “greater glory”.",
            "magnam": "<i>Magnam</i> is the plain word: “great glory”."
          },
          clues: [
            { say: "<i>Glōria</i> is feminine.", eliminates: "maximum" },
            { say: "“Greatest” is the highest degree.", eliminates: "maiōrem" }
          ],
          why: "<i>Maximam</i>: the superlative of <i>magnus</i>, feminine accusative like <i>glōriam</i>." },
        { id: "c27-great-9", type: "choice", shuffle: true,
          prompt: COMPOF("multus, multa, multum"),
          options: forms(["plūs", "plūrimus", "maior", "melior"]), answer: "plūs",
          whyNot: {
            "plūrimus": "<i>Plūrimus</i> is the superlative: “most”.",
            "maior": "<i>Maior</i> is “greater”, the comparative of <i>magnus</i>.",
            "melior": "<i>Melior</i> is “better”, the comparative of <i>bonus</i>."
          },
          clues: [
            { say: "<b>-imus</b> marks a superlative.", eliminates: "plūrimus" },
            { say: "English “major” is “greater”, not “more”.", eliminates: "maior" }
          ],
          why: "<i>Multus</i>, <i>plūs</i>, <i>plūrimus</i>: much, more, most. English kept “plus”." },
        { id: "c27-great-10", type: "choice", shuffle: true,
          prompt: "<i>Maior</i> is masculine and feminine. Which is its neuter?",
          options: forms(["maius", "maiōre", "maximum", "magnum"]), answer: "maius",
          whyNot: {
            "maiōre": "<i>Maiōre</i> is the ablative singular of <i>maior</i>.",
            "maximum": "<i>Maximum</i> is the superlative’s neuter: “greatest”.",
            "magnum": "<i>Magnum</i> is the plain word’s neuter: “great”."
          },
          clues: [
            { say: "The neuter is still a comparative: “greater”.", eliminates: "maximum" },
            { say: "A comparative’s neuter ends in <b>-ius</b>.", eliminates: "maiōre" }
          ],
          why: "<i>Maior</i>, <i>maius</i>, as <i>fortior</i>, <i>fortius</i>: the comparative’s neuter has <b>-ius</b>." },
        { id: "c27-great-11", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [IN("In", "in, on"), AFTER(n("urbe", "abl", "urbs"), "in"), T(dg("maiōre", "abl", "magnus", "larger", "urbe")), P(v("vīvimus", "vīvō", "we live"), ".")],
          translation: "We live in a <b>larger</b> city.",
          options: meanings([["abl", "Ablative singular"], ["dat", "Dative singular"], ["acc", "Accusative singular"], ["nom", "Nominative singular"]]), answer: "abl",
          whyNot: {
            dat: "The dative singular is <i>maiōrī</i>.",
            acc: "The accusative singular is <i>maiōrem</i>.",
            nom: "The nominative singular is <i>maior</i>."
          },
          clues: [
            { say: "It agrees with <i>urbe</i>, after <i>in</i>.", eliminates: "nom" },
            { say: "The dative ends in <b>-ī</b>.", eliminates: "dat" }
          ],
          why: "<i>Maior</i> declines like <i>fortior</i>: the ablative singular ends in <b>-e</b>, not <b>-ī</b>. So <i>in urbe maiōre</i>." },
        { id: "c27-great-12", type: "sentence", shuffle: true, prompt: SHADE_PROMPT,
          words: [n("Perīculum", "nom", "perīculum"), T(dgq("maximum", "nom", "magnus", "Perīculum", "great")), P(v("erat", "sum", "was"), ".")],
          translation: "The danger was <b>very great</b>.",
          options: meanings([["pos", "great"], ["rather", "rather great"], ["too", "too great"], ["very", "very great"]]), answer: "very",
          whyNot: {
            pos: "Plain “great” would be <i>magnum</i>.",
            rather: "“Rather great” would be the comparative: <i>maius</i>.",
            too: "“Too great” would be the comparative: <i>maius</i>."
          },
          clues: [
            { say: "<i>Maximum</i> is a superlative.", eliminates: "too" },
            { say: "It is more than the plain word.", eliminates: "pos" }
          ],
          why: "With nothing compared, a superlative says “very”: <i>maximum</i>, “very great”." },
        { id: "c27-great-13", type: "choice", shuffle: true, gap: true,
          prompt: "“The sun is <u>larger</u> than the earth.”" + GAP_PROMPT,
          words: [n("Sōl", "nom", "sōl"), v("est", "sum", "is"), T(dgq("maior", "nom", "magnus", "Sōl", "large")), QUAM(), P(AQ(n("terra", "nom", "terra")), ".")],
          translation: "The sun is <b>larger</b> than the earth.",
          options: forms(["maior", "maius", "maximus", "magnus"]), answer: "maior",
          whyNot: {
            "maius": "<i>Maius</i> is the neuter. <i>Sōl</i> is masculine: <i>maior</i>.",
            "maximus": "<i>Maximus</i> is the superlative: “largest”. Before <i>quam</i>, “than”, stands a comparative.",
            "magnus": "<i>Magnus</i> is the plain word: “large”."
          },
          clues: [
            { say: "<i>Sōl</i> is masculine, not neuter.", eliminates: "maius" },
            { say: "“Larger … than” is not “largest”.", eliminates: "maximus" }
          ],
          why: "<i>Maior</i>, the comparative of <i>magnus</i>, is masculine like <i>sōl</i>. After <i>quam</i>, <i>terra</i> is nominative too." },
        { id: "c27-great-14", type: "choice", shuffle: true,
          prompt: LATIN("the smallest gifts"),
          options: forms(["dōna minima", "dōnum minimum", "dōna minōra", "dōna parva"]), answer: "dōna minima",
          whyNot: {
            "dōnum minimum": "<i>Dōnum minimum</i> is singular: “the smallest gift”.",
            "dōna minōra": "<i>Minōra</i> is the comparative: “smaller gifts”.",
            "dōna parva": "<i>Parva</i> is the plain word: “small gifts”."
          },
          clues: [
            { say: "“Gifts”: more than one.", eliminates: "dōnum minimum" },
            { say: "“Smallest” is the highest degree.", eliminates: "dōna minōra" }
          ],
          why: "<i>Minima</i>: the superlative of <i>parvus</i>, neuter plural like <i>dōna</i>." }
      ]
    },
    /* ============================ FILE 5 ============================ */
    {
      id: "c27-first", n: 5, title: "First, Former, Highest", notebook: "c27-irregular",
      blurb: "Prior and prīmus; superior, summus and suprēmus; two nouns.",
      briefing: [
        { mood: "wave",
          say: "Two more odd sets, Detective. One has no plain word at all: <i>prior</i>, former or earlier, and <i>prīmus</i>, first." },
        { mood: "point",
          say: "The other: <i>superus</i>, upper; <i>superior</i>, higher; and two superlatives, <i>summus</i>, highest, and <i>suprēmus</i>, highest or last." },
        { mood: "think", show: "recap",
          say: "English kept them all: <b>prior</b> and <b>prime</b>; <b>superior</b>, <b>summit</b> and <b>supreme</b>." },
        { mood: "search",
          say: "Two plurals became nouns. <i>Superī</i>, “those above”, are the gods. <i>Maiōrēs</i>, “the older ones”, are the ancestors." },
        { mood: "point", point: "notebook",
          say: "<i>Prior</i> and <i>superior</i> decline like <i>fortior</i>; their neuters are <i>prius</i> and <i>superius</i>. The chart is in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "prior, prius: former, earlier" },
          { k: "nom", text: "prīmus, -a, -um: first" },
          { k: "nom", text: "superus, superior: upper, higher" },
          { k: "nom", text: "summus, suprēmus: highest; last" },
          { k: "nom", text: "superī: the gods; maiōrēs: ancestors" }
        ]
      },
      questions: [
        { id: "c27-first-1", type: "choice", shuffle: true,
          prompt: SAYS("prior"),
          options: meanings([["comp", "former, earlier"], ["sup", "first"], ["high", "higher"], ["other", "better"]]), answer: "comp",
          whyNot: {
            sup: "“First” is the superlative: <i>prīmus</i>.",
            high: "“Higher” is <i>superior</i>, from <i>superus</i>.",
            other: "“Better” is <i>melior</i>, from <i>bonus</i>."
          },
          clues: [
            { say: "<b>-ior</b> compares two; “first” stands before all.", eliminates: "sup" },
            { say: "To “ameliorate” is to make better: another word.", eliminates: "other" }
          ],
          why: "<i>Prior</i>, “former” or “earlier”, is a comparative with no plain word below it. English kept “prior”." },
        { id: "c27-first-2", type: "choice", shuffle: true,
          prompt: "<i>Prior</i> is “former, earlier”. Which is its superlative?",
          options: forms(["prīmus", "summus", "plūrimus", "prius"]), answer: "prīmus",
          whyNot: {
            "summus": "<i>Summus</i> is “highest”, a superlative of <i>superus</i>.",
            "plūrimus": "<i>Plūrimus</i> is “most”, the superlative of <i>multus</i>.",
            "prius": "<i>Prius</i> is the neuter of <i>prior</i>: still a comparative."
          },
          clues: [
            { say: "A “summit” is the highest point.", eliminates: "summus" },
            { say: "<b>-ius</b> is a comparative’s neuter ending.", eliminates: "prius" }
          ],
          why: "<i>Prior</i>, <i>prīmus</i>: former, first. The first is the one before all the others. Think of “prime”." },
        { id: "c27-first-3", type: "choice", shuffle: true,
          prompt: SAYS("suprēmus"),
          options: meanings([["sup", "highest; last"], ["comp", "higher"], ["pos", "upper"], ["other", "first"]]), answer: "sup",
          whyNot: {
            comp: "“Higher” is the comparative: <i>superior</i>.",
            pos: "“Upper” is the plain word: <i>superus</i>.",
            other: "“First” is <i>prīmus</i>."
          },
          clues: [
            { say: "English “prime” means first: another word.", eliminates: "other" },
            { say: "No <b>-ior</b> here.", eliminates: "comp" }
          ],
          why: "<i>Suprēmus</i>, “highest” or “last”, is a superlative of <i>superus</i>. English kept “supreme”." },
        { id: "c27-first-4", type: "choice", shuffle: true,
          prompt: COMPOF("superus, supera, superum"),
          options: forms(["superior", "summus", "suprēmus", "superī"]), answer: "superior",
          whyNot: {
            "summus": "<i>Summus</i> is a superlative: “highest”.",
            "suprēmus": "<i>Suprēmus</i> is a superlative: “highest” or “last”.",
            "superī": "<i>Superī</i> is the plain word in the plural, or the noun “the gods”."
          },
          clues: [
            { say: "A “summit” is the highest point of all.", eliminates: "summus" },
            { say: "A comparative ends in <b>-ior</b>.", eliminates: "superī" }
          ],
          why: "<i>Superus</i>, <i>superior</i>: upper, higher. Here <b>-ior</b> stands on the base <i>super-</i>, by the rule." },
        { id: "c27-first-5", type: "choice", shuffle: true,
          prompt: SUPFROM("summus"),
          options: forms(["superus", "magnus", "multus", "superbus"]), answer: "superus",
          whyNot: {
            "magnus": "The superlative of <i>magnus</i> is <i>maximus</i>, greatest.",
            "multus": "The superlative of <i>multus</i> is <i>plūrimus</i>, most.",
            "superbus": "<i>Superbus</i>, proud, keeps the rule: <i>superbissimus</i>."
          },
          clues: [
            { say: "A “maximum” is the greatest: that belongs to <i>magnus</i>.", eliminates: "magnus" },
            { say: "<i>Superbus</i> takes plain <b>-issimus</b>.", eliminates: "superbus" }
          ],
          why: "<i>Summus</i>, “highest”, is a superlative of <i>superus</i>, upper. Think of a “summit”." },
        { id: "c27-first-6", type: "choice", shuffle: true,
          prompt: MEANS("superī"),
          options: meanings([["gods", "the gods"], ["anc", "the ancestors"], ["gs", "the grandsons"], ["dux", "the leaders"]]), answer: "gods",
          whyNot: {
            anc: "The ancestors are <i>maiōrēs</i>, “the older ones”.",
            gs: "Grandsons are <i>nepōtēs</i>.",
            dux: "Leaders are <i>ducēs</i>."
          },
          clues: [
            { say: "<i>Maiōrēs</i>, from <i>maior</i>, are the older ones of a family.", eliminates: "anc" },
            { say: "<i>Nepōs</i> is the word for a grandson.", eliminates: "gs" }
          ],
          why: "<i>Superī</i>, “those above”, are the gods: the masculine plural of <i>superus</i>, used as a noun." },
        { id: "c27-first-7", type: "choice", shuffle: true,
          prompt: MEANS("maiōrēs, maiōrum"),
          options: meanings([["anc", "ancestors"], ["gods", "the gods"], ["gs", "grandsons"], ["sons", "sons"]]), answer: "anc",
          whyNot: {
            gods: "The gods are <i>superī</i>, “those above”.",
            gs: "Grandsons are <i>nepōtēs</i>. They come after, not before.",
            sons: "Sons are <i>fīliī</i>."
          },
          clues: [
            { say: "<i>Maior</i> of a person says “older”.", eliminates: "gs" },
            { say: "<i>Superī</i> comes from <i>superus</i>, “above”.", eliminates: "gods" }
          ],
          why: "<i>Maiōrēs</i>, “the older ones”, are the ancestors: the plural of <i>maior</i>, used as a noun." },
        { id: "c27-first-8", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Verba", "acc", "verbum"), T(dg("priōris", "gen", "prīmus", "former", "rēgis")), n("rēgis", "gen", "rēx"), P(v("audīvimus", "audiō", "we heard"), ".")],
          translation: "We heard the words of the <b>former</b> king.",
          options: meanings([["gen", "Genitive singular"], ["nom", "Nominative singular"], ["acc", "Accusative plural"], ["dat", "Dative singular"]]), answer: "gen",
          whyNot: {
            nom: "The nominative singular is <i>prior</i>.",
            acc: "The accusative plural is <i>priōrēs</i>.",
            dat: "The dative singular is <i>priōrī</i>."
          },
          clues: [
            { say: "It agrees with <i>rēgis</i>, “of the king”.", eliminates: "nom" },
            { say: "The dative ends in <b>-ī</b>.", eliminates: "dat" }
          ],
          why: "<i>Prior</i> declines like <i>fortior</i>: <b>-ōris</b>, genitive singular, like <i>rēgis</i>." },
        { id: "c27-first-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl is reading the <u>first</u> book.”" + GAP_PROMPT,
          words: [n("Puella", "nom", "puella"), T(A(n("prīmum", "acc", "prīmus"), "librum")), n("librum", "acc", "liber"), P(v("legit", "legō", "is reading"), ".")],
          translation: "The girl is reading the <b>first</b> book.",
          options: forms(["prīmum", "priōrem", "prīmus", "summum"]), answer: "prīmum",
          whyNot: {
            "priōrem": "<i>Priōrem</i> is the comparative: “the former book”, “the earlier book”.",
            "prīmus": "<i>Prīmus</i> is nominative. The book is read: accusative, like <i>librum</i>.",
            "summum": "<i>Summum</i> is “highest”, from <i>superus</i>."
          },
          clues: [
            { say: "It agrees with <i>librum</i>, the thing read.", eliminates: "prīmus" },
            { say: "A “summit” is the highest point, not the first.", eliminates: "summum" }
          ],
          why: "<i>Prīmus, -a, -um</i>, “first”, declines like <i>magnus</i>: <i>prīmum</i>, accusative like <i>librum</i>." },
        { id: "c27-first-10", type: "sentence", shuffle: true, prompt: DEG_PROMPT,
          words: [A(pr("Hic", "nom", "hic", "this"), "locus"), n("locus", "nom", "locus"), T(dgq("superior", "nom", "superus", "locus")), P(v("est", "sum", "is"), ".")],
          translation: "This place is <b>higher</b>.",
          options: degrees(), answer: "comp",
          whyNot: {
            pos: "The positive would be <i>superus</i>, “upper”.",
            sup: "The superlative would be <i>summus</i> or <i>suprēmus</i>, “highest”.",
            none: "<i>Superior</i> describes <i>locus</i>: it is an adjective, from <i>superus</i>."
          },
          clues: [
            { say: "It describes <i>locus</i> and agrees with it.", eliminates: "none" },
            { say: "The English says “higher”, not “highest”.", eliminates: "sup" }
          ],
          why: "<i>Superior</i> has <b>-ior</b> on the base <i>super-</i>: the comparative of <i>superus</i>, “higher”." },
        { id: "c27-first-11", type: "choice", shuffle: true, gap: true,
          prompt: "“This man has the <u>highest</u> courage.”" + GAP_PROMPT,
          words: [A(pr("Hic", "nom", "hic", "this"), "vir"), n("vir", "nom", "vir"), T(dgq("summam", "acc", "superus", "virtūtem")), n("virtūtem", "acc", "virtūs"), P(v("habet", "habeō", "has"), ".")],
          translation: "This man has the <b>highest</b> courage.",
          options: forms(["summam", "summum", "superiōrem", "superam"]), answer: "summam",
          whyNot: {
            "summum": "<i>Summum</i> is masculine or neuter. <i>Virtūtem</i> is feminine.",
            "superiōrem": "<i>Superiōrem</i> is the comparative: “higher”.",
            "superam": "<i>Superam</i> is the plain word: “upper”."
          },
          clues: [
            { say: "<i>Virtūs</i> is feminine.", eliminates: "summum" },
            { say: "“Highest” is the highest degree.", eliminates: "superiōrem" }
          ],
          why: "<i>Summam</i>: a superlative of <i>superus</i>, feminine accusative like <i>virtūtem</i>." },
        { id: "c27-first-12", type: "choice", shuffle: true,
          prompt: "<i>Prior</i> is masculine and feminine. Which is its neuter?",
          options: forms(["prius", "prīmum", "priōre", "peius"]), answer: "prius",
          whyNot: {
            "prīmum": "<i>Prīmum</i> is the neuter of <i>prīmus</i>, first.",
            "priōre": "<i>Priōre</i> is the ablative singular of <i>prior</i>.",
            "peius": "<i>Peius</i> is the neuter of <i>peior</i>, worse."
          },
          clues: [
            { say: "The neuter is still a comparative: “former, earlier”.", eliminates: "prīmum" },
            { say: "“Pejorative” belongs with <i>peior</i>.", eliminates: "peius" }
          ],
          why: "<i>Prior</i>, <i>prius</i>, as <i>fortior</i>, <i>fortius</i>: the comparative’s neuter has <b>-ius</b>." },
        { id: "c27-first-13", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Cīvēs", "nom", "cīvis"), T(n("superōs", "acc", "superī")), x("semper", "semper", "always"), P(v("laudant", "laudō", "praise"), ".")],
          translation: "The citizens always praise <b>the gods</b>.",
          options: meanings([["acc", "Accusative plural"], ["nom", "Nominative plural"], ["gen", "Genitive plural"], ["dat", "Dative plural"]]), answer: "acc",
          whyNot: {
            nom: "The nominative plural is <i>superī</i>.",
            gen: "The genitive plural is <i>superōrum</i>.",
            dat: "The dative plural is <i>superīs</i>."
          },
          clues: [
            { say: "The gods are the ones praised.", eliminates: "nom" },
            { say: "No “of” in the English.", eliminates: "gen" }
          ],
          why: "<i>Superī, superōrum</i>, the gods, is a plural noun of the second declension: <b>-ōs</b> is its accusative." },
        { id: "c27-first-14", type: "choice", shuffle: true, gap: true,
          prompt: "“We praise the deeds of the <u>ancestors</u>.”" + GAP_PROMPT,
          words: [n("Facta", "acc", "factum"), T(n("maiōrum", "gen", "maiōrēs")), P(v("laudāmus", "laudō", "we praise"), ".")],
          translation: "We praise the deeds of the <b>ancestors</b>.",
          options: forms(["maiōrum", "maiōrēs", "maiōribus", "superōrum"]), answer: "maiōrum",
          whyNot: {
            "maiōrēs": "<i>Maiōrēs</i> is nominative or accusative. “Of” asks for the genitive.",
            "maiōribus": "<i>Maiōribus</i> is dative or ablative: “to” or “by the ancestors”.",
            "superōrum": "<i>Superōrum</i> is “of the gods”."
          },
          clues: [
            { say: "The gods are <i>superī</i>.", eliminates: "superōrum" },
            { say: "“Of the ancestors”: whose deeds?", eliminates: "maiōribus" }
          ],
          why: "<i>Maiōrēs, maiōrum</i>, the ancestors: <b>-um</b> is the genitive plural, “of the ancestors”." }
      ]
    },
    /* ============================ FILE 6 ============================ */
    {
      id: "c27-plus", n: 6, title: "Plūs: More", notebook: "c27-plus",
      blurb: "Singular plūs is a noun with a genitive; plūrēs an adjective.",
      briefing: [
        { mood: "wave",
          say: "<i>Plūs</i>, “more”, is the oddest word of the chapter, Detective. In the singular it is not an adjective at all: it is a neuter <b>noun</b>." },
        { mood: "point",
          say: "So Latin says “more <b>of</b> money”: <i>plūs pecūniae</i>. The noun beside it is a <b>genitive of the whole</b>, as after <i>satis</i> and <i>nihil</i>." },
        { mood: "think", show: "recap",
          say: "In the plural it is an adjective and agrees with its noun: <i>plūrēs librī</i>, more books; <i>plūra dōna</i>, more gifts." },
        { mood: "search",
          say: "Its forms: <i>plūs</i>, <i>plūris</i>, no dative, <i>plūs</i>, <i>plūre</i>. In the plural: <i>plūrēs</i>, <i>plūra</i>; <i>plūrium</i>; <i>plūribus</i>." },
        { mood: "point", point: "notebook",
          say: "The superlative <i>plūrimus</i> is a plain adjective: <i>plūrimī librī</i>, very many books. The chart of <i>plūs</i> is in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "gen", text: "plūs pecūniae: more money" },
          { k: "nom", text: "plūrēs librī: more books" },
          { k: "nom", text: "plūra dōna: more gifts" },
          { k: "gen", text: "plūrium librōrum: of more books" },
          { k: "nom", text: "plūrimī librī: very many books" }
        ]
      },
      questions: [
        { id: "c27-plus-1", type: "choice", shuffle: true,
          prompt: SAYS("plūs pecūniae"),
          options: meanings([["more", "more money"], ["much", "much money"], ["most", "very much money"], ["enough", "enough money"]]), answer: "more",
          whyNot: {
            much: "“Much money” is the plain word: <i>multa pecūnia</i>.",
            most: "“Very much money” is the superlative: <i>plūrima pecūnia</i>.",
            enough: "“Enough money” is <i>satis pecūniae</i>."
          },
          clues: [
            { say: "<i>Satis</i> is the word for “enough”.", eliminates: "enough" },
            { say: "<i>Plūs</i> is the comparative of <i>multus</i>.", eliminates: "much" }
          ],
          why: "<i>Plūs pecūniae</i> is “more of money”: more money. <i>Plūs</i> is a noun here, and <i>pecūniae</i> its genitive." },
        { id: "c27-plus-2", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Rēx", "nom", "rēx"), PLUS(), T(wh("pecūniae", "pecūnia")), P(v("habet", "habeō", "has"), ".")],
          translation: "The king has more <b>money</b>.",
          options: opts(["whole", "gen", "dat", "nom"]), answer: "whole",
          whyNot: {
            gen: "A plain genitive names an owner. Money is the whole here, and <i>plūs</i> a larger part of it.",
            dat: "A dative says “to” or “for”. Nothing is given to the money.",
            nom: "<i>Pecūniae</i> could be a nominative plural, but the subject is <i>rēx</i>."
          },
          clues: [
            { say: "The subject is <i>rēx</i>.", eliminates: "nom" },
            { say: "The money owns nothing: it is “more <b>of</b> money”.", eliminates: "gen" }
          ],
          why: "<i>Plūs</i> is a noun, “more”. The thing there is more of stands in the genitive of the whole: <i>plūs pecūniae</i>." },
        { id: "c27-plus-3", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [x("Nunc", "nunc", "now"), PLUS(), T(wh("temporis", "tempus")), P(v("habēs", "habeō", "you (sg.) have"), ".")],
          translation: "Now you (sg.) have more <b>time</b>.",
          options: meanings([["gen", "Genitive singular"], ["acc", "Accusative singular"], ["nom", "Nominative plural"], ["dat", "Dative singular"]]), answer: "gen",
          whyNot: {
            acc: "The accusative singular is <i>tempus</i>. The object here is <i>plūs</i>.",
            nom: "The nominative plural is <i>tempora</i>.",
            dat: "The dative singular is <i>temporī</i>."
          },
          clues: [
            { say: "The object of <i>habēs</i> is <i>plūs</i>.", eliminates: "acc" },
            { say: "<b>-is</b> is a singular ending of the third declension.", eliminates: "nom" }
          ],
          why: "<i>Plūs</i> is a noun, so “time” stands in the genitive of the whole: <i>plūs temporis</i>, “more of time”." },
        { id: "c27-plus-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy longs for more <u>water</u>.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), PLUS(), T(wh("aquae", "aqua")), P(v("cupit", "cupiō", "longs for"), ".")],
          translation: "The boy longs for more <b>water</b>.",
          options: forms(["aquae", "aquam", "aqua", "aquārum"]), answer: "aquae",
          whyNot: {
            "aquam": "<i>Aquam</i> is accusative. But the object here is <i>plūs</i>, and water is the whole.",
            "aqua": "<i>Aqua</i> is nominative. The subject is <i>puer</i>.",
            "aquārum": "<i>Aquārum</i> is plural: “of waters”. The water here is one thing."
          },
          clues: [
            { say: "The subject is <i>puer</i>.", eliminates: "aqua" },
            { say: "<i>Plūs</i> is a noun: “more <b>of</b> water”.", eliminates: "aquam" }
          ],
          why: "After the noun <i>plūs</i> stands a genitive of the whole: <i>plūs aquae</i>, “more of water”." },
        { id: "c27-plus-5", type: "choice", shuffle: true,
          prompt: LATIN("more books"),
          options: forms(["plūrēs librī", "plūrimī librī", "multī librī", "maior liber"]), answer: "plūrēs librī",
          whyNot: {
            "plūrimī librī": "<i>Plūrimī</i> is the superlative: “very many books”.",
            "multī librī": "<i>Multī</i> is the plain word: “many books”.",
            "maior liber": "<i>Maior liber</i> is one book: “a larger book”."
          },
          clues: [
            { say: "“Books”: more than one.", eliminates: "maior liber" },
            { say: "“More” is a comparative.", eliminates: "multī librī" }
          ],
          why: "In the plural <i>plūs</i> is an adjective: <i>plūrēs</i>, masculine nominative plural like <i>librī</i>." },
        { id: "c27-plus-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl has <u>more</u> gifts.”" + GAP_PROMPT,
          words: [n("Puella", "nom", "puella"), T(dgq("plūra", "acc", "multus", "dōna", "many")), n("dōna", "acc", "dōnum"), P(v("habet", "habeō", "has"), ".")],
          translation: "The girl has <b>more</b> gifts.",
          options: forms(["plūra", "plūrēs", "plūs", "plūrima"]), answer: "plūra",
          whyNot: {
            "plūrēs": "<i>Plūrēs</i> is masculine and feminine. <i>Dōna</i> is neuter.",
            "plūs": "<i>Plūs</i> is the singular noun. It would need a genitive: <i>plūs dōnōrum</i>.",
            "plūrima": "<i>Plūrima</i> is the superlative: “very many gifts”."
          },
          clues: [
            { say: "<i>Dōna</i> is neuter plural.", eliminates: "plūrēs" },
            { say: "“More” is a comparative, not the highest degree.", eliminates: "plūrima" }
          ],
          why: "In the plural <i>plūs</i> is an adjective. With the neuter <i>dōna</i> it is <i>plūra</i>: no <b>i</b> before the <b>-a</b>." },
        { id: "c27-plus-7", type: "choice", shuffle: true,
          prompt: "<i>Plūrēs librī</i> is “more books”. Which says “of more books”?",
          options: forms(["plūrium librōrum", "plūribus librīs", "plūrimōrum librōrum", "plūrēs librōs"]), answer: "plūrium librōrum",
          whyNot: {
            "plūribus librīs": "<i>Plūribus librīs</i> is dative or ablative: “to” or “by more books”.",
            "plūrimōrum librōrum": "<i>Plūrimōrum</i> is the superlative: “of very many books”.",
            "plūrēs librōs": "<i>Plūrēs librōs</i> is accusative: “more books” as an object."
          },
          clues: [
            { say: "“Of” asks for the genitive: <i>librōrum</i>.", eliminates: "plūrēs librōs" },
            { say: "“More” is a comparative.", eliminates: "plūrimōrum librōrum" }
          ],
          why: "The genitive plural is <i>plūrium</i>, with <b>-ium</b>. It is the one i-stem form of <i>plūs</i>." },
        { id: "c27-plus-8", type: "choice", shuffle: true,
          prompt: "The singular noun <i>plūs</i>, “more”: which is its genitive?",
          options: forms(["plūris", "plūre", "plūrium", "plūrēs"]), answer: "plūris",
          whyNot: {
            "plūre": "<i>Plūre</i> is the ablative singular.",
            "plūrium": "<i>Plūrium</i> is the genitive of the plural: “of more”.",
            "plūrēs": "<i>Plūrēs</i> is the plural adjective: nominative or accusative."
          },
          clues: [
            { say: "The third declension’s genitive singular ends in <b>-is</b>.", eliminates: "plūre" },
            { say: "<b>-ium</b> is a plural ending.", eliminates: "plūrium" }
          ],
          why: "The singular is <i>plūs</i>, <i>plūris</i>, no dative, <i>plūs</i>, <i>plūre</i>: a neuter noun of the third declension." },
        { id: "c27-plus-9", type: "choice", shuffle: true,
          prompt: SAYS("plūrimī librī"),
          options: meanings([["sup", "very many books"], ["comp", "more books"], ["pos", "many books"], ["other", "the greatest books"]]), answer: "sup",
          whyNot: {
            comp: "“More books” is the comparative: <i>plūrēs librī</i>.",
            pos: "“Many books” is the plain word: <i>multī librī</i>.",
            other: "“The greatest books” is <i>librī maximī</i>, from <i>magnus</i>."
          },
          clues: [
            { say: "A “maximum” is the greatest: another word.", eliminates: "other" },
            { say: "<b>-imī</b> is not the comparative <i>plūrēs</i>.", eliminates: "comp" }
          ],
          why: "<i>Plūrimus</i> is the superlative of <i>multus</i>: <i>plūrimī librī</i>, “very many books”, or “most books”." },
        { id: "c27-plus-10", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Dux", "nom", "dux"), T(PLUS()), wh("glōriae", "glōria"), P(v("quaerit", "quaerō", "seeks"), ".")],
          translation: "The leader seeks <b>more</b> glory.",
          options: meanings([["acc", "Accusative singular"], ["nom", "Nominative singular"], ["gen", "Genitive singular"], ["abl", "Ablative singular"]]), answer: "acc",
          whyNot: {
            nom: "<i>Plūs</i> can be nominative, but the subject here is <i>dux</i>.",
            gen: "The genitive singular is <i>plūris</i>.",
            abl: "The ablative singular is <i>plūre</i>."
          },
          clues: [
            { say: "The subject is <i>dux</i>.", eliminates: "nom" },
            { say: "It is the thing sought.", eliminates: "abl" }
          ],
          why: "<i>Plūs</i> is a neuter noun: its accusative is like its nominative. Here it is the object, and <i>glōriae</i> its genitive." },
        { id: "c27-plus-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The woman has <u>more</u> work.”" + GAP_PROMPT,
          words: [n("Fēmina", "nom", "fēmina"), T(PLUSQ()), wh("labōris", "labor"), P(v("habet", "habeō", "has"), ".")],
          translation: "The woman has <b>more</b> work.",
          options: forms(["plūs", "plūrēs", "plūra", "plūrimus"]), answer: "plūs",
          whyNot: {
            "plūrēs": "<i>Plūrēs</i> is the plural adjective: it needs a plural noun, as in <i>plūrēs librī</i>.",
            "plūra": "<i>Plūra</i> is the plural adjective’s neuter: it needs a neuter plural noun.",
            "plūrimus": "<i>Plūrimus</i> is the superlative: “very much”."
          },
          clues: [
            { say: "<i>Labōris</i> is a genitive singular: “of work”.", eliminates: "plūrēs" },
            { say: "“More” is a comparative, not the highest degree.", eliminates: "plūrimus" }
          ],
          why: "With a genitive singular stands the noun <i>plūs</i>: <i>plūs labōris</i>, “more of work”." },
        { id: "c27-plus-12", type: "sentence", shuffle: true, prompt: DEG_PROMPT,
          words: [T(dgq("Plūrēs", "nom", "multus", "puerī", "many")), n("puerī", "nom", "puer"), QUAM(), AQ(n("puellae", "nom", "puella")), P(v("veniunt", "veniō", "are coming"), ".")],
          translation: "<b>More</b> boys than girls are coming.",
          options: degrees(), answer: "comp",
          whyNot: {
            pos: "The positive would be <i>multī</i>, “many”.",
            sup: "The superlative would be <i>plūrimī</i>, “very many”.",
            none: "<i>Plūrēs</i> describes <i>puerī</i>: in the plural it is an adjective."
          },
          clues: [
            { say: "It agrees with <i>puerī</i>.", eliminates: "none" },
            { say: "The English says “more … than”.", eliminates: "sup" }
          ],
          why: "<i>Plūrēs</i> is the comparative of <i>multī</i>: “more”. After <i>quam</i>, <i>puellae</i> is nominative like <i>puerī</i>." },
        { id: "c27-plus-13", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Māter", "nom", "māter"), T(dg("plūribus", "dat", "multus", "more", "puerīs")), n("puerīs", "dat", "puer"), n("cēnam", "acc", "cēna"), P(v("dat", "dō", "gives"), ".")],
          translation: "The mother gives dinner to <b>more</b> boys.",
          options: meanings([["dat", "Dative plural"], ["gen", "Genitive plural"], ["acc", "Accusative plural"], ["nom", "Nominative singular"]]), answer: "dat",
          whyNot: {
            gen: "The genitive plural is <i>plūrium</i>.",
            acc: "The accusative plural is <i>plūrēs</i>, or <i>plūra</i> for a neuter.",
            nom: "The nominative singular is <i>plūs</i>."
          },
          clues: [
            { say: "It agrees with <i>puerīs</i>, “to the boys”.", eliminates: "acc" },
            { say: "<b>-ibus</b> is never a singular ending.", eliminates: "nom" }
          ],
          why: "<i>Plūribus</i> is the dative plural of <i>plūrēs</i>, like <i>puerīs</i>: dinner is given “to more boys”." },
        { id: "c27-plus-14", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Fīlius", "nom", "fīlius"), T(n("rēgis", "gen", "rēx")), PLUS(), wh("pecūniae", "pecūnia"), P(v("habet", "habeō", "has"), ".")],
          translation: "The <b>king’s</b> son has more money.",
          options: opts(["whole", "gen", "dat", "nom"]), answer: "gen",
          whyNot: {
            whole: "The genitive of the whole here is <i>pecūniae</i>, beside <i>plūs</i>. The king is no whole with parts.",
            dat: "The dative of <i>rēx</i> is <i>rēgī</i>.",
            nom: "The nominative is <i>rēx</i>. The subject here is <i>fīlius</i>."
          },
          clues: [
            { say: "The subject is <i>fīlius</i>.", eliminates: "nom" },
            { say: "<i>Plūs</i> has its own genitive: <i>pecūniae</i>.", eliminates: "whole" }
          ],
          why: "<i>Rēgis</i> is a plain genitive: the son belongs to the king. The genitive of the whole is <i>pecūniae</i>." }
      ]
    },
    /* ============================ FILE 7 ============================ */
    {
      id: "c27-endings", n: 7, title: "The Endings of Melior", notebook: "c27-irregular",
      blurb: "Melior declines like fortior: meliōrem, meliōra, meliōrum.",
      briefing: [
        { mood: "wave",
          say: "The odd comparatives are odd in one place only, Detective: the nominative. After that they decline exactly like <i>fortior</i>." },
        { mood: "point",
          say: "<i>Melior</i>, <i>meliōris</i>, <i>meliōrī</i>, <i>meliōrem</i>, <i>meliōre</i>. In the plural <i>meliōrēs</i>, <i>meliōrum</i>, <i>meliōribus</i>." },
        { mood: "think", show: "recap",
          say: "The neuter has <b>-ius</b> and <b>-iōra</b>: <i>melius</i>, <i>meliōra</i>. So <i>maius</i>, <i>peius</i>, <i>prius</i>. Only <i>minor</i> has <i>minus</i>, <i>minōra</i>." },
        { mood: "search",
          say: "No i-stem endings here: the ablative has <b>-e</b>, the genitive plural <b>-um</b>, the neuter plural <b>-a</b>. <i>Meliōre</i>, <i>meliōrum</i>, <i>meliōra</i>." },
        { mood: "point", point: "notebook",
          say: "The superlatives are simple: <i>optimus, -a, -um</i> and the others decline like <i>magnus</i>. The chart is in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "melior, melius: better" },
          { k: "acc", text: "meliōrem, melius; meliōrēs, meliōra" },
          { k: "abl", text: "meliōre: the ablative has -e" },
          { k: "gen", text: "meliōrum: the genitive plural has -um" },
          { k: "nom", text: "minor, minus; minōrēs, minōra" }
        ]
      },
      questions: [
        { id: "c27-endings-1", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Magister", "nom", "magister"), T(dg("meliōrēs", "acc", "bonus", "better", "librōs")), n("librōs", "acc", "liber"), P(v("quaerit", "quaerō", "seeks"), ".")],
          translation: "The teacher seeks <b>better</b> books.",
          options: meanings([["acc", "Accusative plural"], ["nom", "Nominative plural"], ["gen", "Genitive plural"], ["dat", "Dative plural"]]), answer: "acc",
          whyNot: {
            nom: "<i>Meliōrēs</i> can be nominative, but here it goes with <i>librōs</i>, the things sought.",
            gen: "The genitive plural is <i>meliōrum</i>.",
            dat: "The dative plural is <i>meliōribus</i>."
          },
          clues: [
            { say: "It agrees with <i>librōs</i>.", eliminates: "nom" },
            { say: "The dative plural would end in <b>-ibus</b>.", eliminates: "dat" }
          ],
          why: "<i>Melior</i> declines like <i>fortior</i>: <b>-ōrēs</b>, here accusative plural, like <i>librōs</i>." },
        { id: "c27-endings-2", type: "choice", shuffle: true, gap: true,
          prompt: "“We have a <u>better</u> plan.”" + GAP_PROMPT,
          words: [n("Cōnsilium", "acc", "cōnsilium"), T(dgq("melius", "acc", "bonus", "Cōnsilium")), P(v("habēmus", "habeō", "we have"), ".")],
          translation: "We have a <b>better</b> plan.",
          options: forms(["melius", "melior", "meliōrem", "optimum"]), answer: "melius",
          whyNot: {
            "melior": "<i>Melior</i> is masculine and feminine. <i>Cōnsilium</i> is neuter.",
            "meliōrem": "<i>Meliōrem</i> is masculine and feminine. A neuter’s accusative is like its nominative.",
            "optimum": "<i>Optimum</i> is the superlative: “the best plan”."
          },
          clues: [
            { say: "<i>Cōnsilium</i> is neuter.", eliminates: "meliōrem" },
            { say: "“Better” is a comparative.", eliminates: "optimum" }
          ],
          why: "The comparative’s neuter is <i>melius</i>, nominative and accusative alike, as <i>fortius</i> is." },
        { id: "c27-endings-3", type: "choice", shuffle: true,
          prompt: "<i>Peior</i> is masculine and feminine. Which is its neuter?",
          options: forms(["peius", "peiōre", "pessimum", "malum"]), answer: "peius",
          whyNot: {
            "peiōre": "<i>Peiōre</i> is the ablative singular of <i>peior</i>.",
            "pessimum": "<i>Pessimum</i> is the superlative’s neuter: “worst”.",
            "malum": "<i>Malum</i> is the plain word’s neuter: “bad”."
          },
          clues: [
            { say: "The neuter is still a comparative: “worse”.", eliminates: "pessimum" },
            { say: "A comparative’s neuter ends in <b>-ius</b>.", eliminates: "peiōre" }
          ],
          why: "<i>Peior</i>, <i>peius</i>, as <i>fortior</i>, <i>fortius</i>: the comparative’s neuter has <b>-ius</b>." },
        { id: "c27-endings-4", type: "choice", shuffle: true,
          prompt: LATIN("a smaller gift"),
          options: forms(["dōnum minus", "dōnum minimum", "dōnum parvum", "dōna minōra"]), answer: "dōnum minus",
          whyNot: {
            "dōnum minimum": "<i>Minimum</i> is the superlative: “the smallest gift”.",
            "dōnum parvum": "<i>Parvum</i> is the plain word: “a small gift”.",
            "dōna minōra": "<i>Dōna minōra</i> is plural: “smaller gifts”."
          },
          clues: [
            { say: "One gift, not several.", eliminates: "dōna minōra" },
            { say: "“Smaller” is a comparative.", eliminates: "dōnum minimum" }
          ],
          why: "The neuter of <i>minor</i> is <i>minus</i>, with no <b>i</b> before the <b>-us</b>. English kept “minus”." },
        { id: "c27-endings-5", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Dōnum", "acc", "dōnum"), n("puerō", "dat", "puer"), T(dg("minōrī", "dat", "parvus", "smaller", "puerō")), P(v("dat", "dō", "she gives"), ".")],
          translation: "She gives a gift to the <b>smaller</b> boy.",
          options: meanings([["dat", "Dative singular"], ["abl", "Ablative singular"], ["gen", "Genitive singular"], ["nom", "Nominative plural"]]), answer: "dat",
          whyNot: {
            abl: "The ablative singular is <i>minōre</i>, with <b>-e</b>.",
            gen: "The genitive singular is <i>minōris</i>.",
            nom: "The nominative plural is <i>minōrēs</i>."
          },
          clues: [
            { say: "It agrees with <i>puerō</i>, “to the boy”.", eliminates: "gen" },
            { say: "A comparative’s ablative ends in <b>-e</b>, not <b>-ī</b>.", eliminates: "abl" }
          ],
          why: "<i>Minor</i> declines like <i>fortior</i>: <b>-ōrī</b> is the dative singular, like <i>puerō</i>." },
        { id: "c27-endings-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The friends come on a <u>larger</u> ship.”" + GAP_PROMPT,
          words: [n("Amīcī", "nom", "amīcus"), n("nāve", "means", "nāvis"), T(dgq("maiōre", "abl", "magnus", "nāve", "large")), P(v("veniunt", "veniō", "come"), ".")],
          translation: "The friends come on a <b>larger</b> ship.",
          options: forms(["maiōre", "maiōrī", "maiōrem", "maximā"]), answer: "maiōre",
          whyNot: {
            "maiōrī": "<i>Maiōrī</i> is the dative. A comparative’s ablative ends in <b>-e</b>.",
            "maiōrem": "<i>Maiōrem</i> is accusative. <i>Nāve</i> is ablative.",
            "maximā": "<i>Maximā</i> is the superlative: “the largest ship”."
          },
          clues: [
            { say: "It agrees with <i>nāve</i>, an ablative.", eliminates: "maiōrem" },
            { say: "“Larger” is a comparative.", eliminates: "maximā" }
          ],
          why: "A comparative is no i-stem: its ablative singular has <b>-e</b>. So <i>nāve maiōre</i>, “by a larger ship”." },
        { id: "c27-endings-7", type: "choice", shuffle: true,
          prompt: "<i>Meliōrēs librī</i> is “better books”. Which says “of better books”?",
          options: forms(["meliōrum librōrum", "meliōribus librīs", "optimōrum librōrum", "meliōrēs librōs"]), answer: "meliōrum librōrum",
          whyNot: {
            "meliōribus librīs": "<i>Meliōribus librīs</i> is dative or ablative: “to” or “by better books”.",
            "optimōrum librōrum": "<i>Optimōrum</i> is the superlative: “of the best books”.",
            "meliōrēs librōs": "<i>Meliōrēs librōs</i> is accusative: “better books” as an object."
          },
          clues: [
            { say: "“Of” asks for the genitive: <i>librōrum</i>.", eliminates: "meliōrēs librōs" },
            { say: "“Better” is a comparative.", eliminates: "optimōrum librōrum" }
          ],
          why: "A comparative’s genitive plural has <b>-um</b>, with no <b>i</b>: <i>meliōrum</i>. Only <i>plūrium</i> has <b>-ium</b>." },
        { id: "c27-endings-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailor fears <u>worse</u> dangers.”" + GAP_PROMPT,
          words: [n("Nauta", "nom", "nauta"), T(dgq("peiōra", "acc", "malus", "perīcula")), n("perīcula", "acc", "perīculum"), P(v("timet", "timeō", "fears"), ".")],
          translation: "The sailor fears <b>worse</b> dangers.",
          options: forms(["peiōra", "peiōrēs", "peius", "pessima"]), answer: "peiōra",
          whyNot: {
            "peiōrēs": "<i>Peiōrēs</i> is masculine and feminine. <i>Perīcula</i> is neuter.",
            "peius": "<i>Peius</i> is the neuter singular. <i>Perīcula</i> is plural.",
            "pessima": "<i>Pessima</i> is the superlative: “the worst dangers”."
          },
          clues: [
            { say: "<i>Perīcula</i> is neuter plural.", eliminates: "peiōrēs" },
            { say: "“Worse” is a comparative.", eliminates: "pessima" }
          ],
          why: "The comparative’s neuter plural has <b>-a</b>, with no <b>i</b> before it: <i>peiōra</i>, like <i>fortiōra</i>." },
        { id: "c27-endings-9", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [CUM("Cum"), AFTER(n("amīcīs", "abl", "amīcus"), "cum"), T(dg("meliōribus", "abl", "bonus", "better", "amīcīs")), P(v("venit", "veniō", "he comes"), ".")],
          translation: "He comes with <b>better</b> friends.",
          options: meanings([["abl", "Ablative plural"], ["dat", "Dative plural"], ["gen", "Genitive plural"], ["acc", "Accusative plural"]]), answer: "abl",
          whyNot: {
            dat: "<i>Meliōribus</i> can be dative, but after <i>cum</i> stands an ablative.",
            gen: "The genitive plural is <i>meliōrum</i>.",
            acc: "The accusative plural is <i>meliōrēs</i>."
          },
          clues: [
            { say: "It agrees with <i>amīcīs</i>, after <i>cum</i>.", eliminates: "dat" },
            { say: "No “of” in the English.", eliminates: "gen" }
          ],
          why: "<i>Melior</i> declines like <i>fortior</i>: <b>-ōribus</b>, here ablative plural, like <i>amīcīs</i> after <i>cum</i>." },
        { id: "c27-endings-10", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Cōnsilium", "nom", "cōnsilium"), dg("prius", "nom", "prīmus", "earlier", "Cōnsilium"), T(dg("melius", "nom", "bonus", "better", "Cōnsilium")), P(v("erat", "sum", "was"), ".")],
          translation: "The earlier plan was <b>better</b>.",
          options: meanings([["nom", "Nominative singular"], ["acc", "Accusative singular"], ["gen", "Genitive singular"], ["abl", "Ablative singular"]]), answer: "nom",
          whyNot: {
            acc: "<i>Melius</i> can be accusative, but with <i>erat</i> it says what the plan was: nominative.",
            gen: "The genitive singular is <i>meliōris</i>.",
            abl: "The ablative singular is <i>meliōre</i>."
          },
          clues: [
            { say: "With <i>erat</i> it describes the subject, <i>cōnsilium</i>.", eliminates: "acc" },
            { say: "The ablative ends in <b>-e</b>.", eliminates: "abl" }
          ],
          why: "<i>Melius</i> is the neuter of <i>melior</i>, nominative like <i>cōnsilium</i>. <i>Prius</i> is the neuter of <i>prior</i>." },
        { id: "c27-endings-11", type: "choice", shuffle: true,
          prompt: LATIN("of the older brother"),
          options: forms(["frātris maiōris", "frātrī maiōrī", "frātrem maiōrem", "frātrēs maiōrēs"]), answer: "frātris maiōris",
          whyNot: {
            "frātrī maiōrī": "<i>Frātrī maiōrī</i> is dative: “to the older brother”.",
            "frātrem maiōrem": "<i>Frātrem maiōrem</i> is accusative: the older brother as an object.",
            "frātrēs maiōrēs": "<i>Frātrēs maiōrēs</i> is plural: “the older brothers”."
          },
          clues: [
            { say: "One brother, not several.", eliminates: "frātrēs maiōrēs" },
            { say: "“Of” asks for the genitive, not “to”.", eliminates: "frātrī maiōrī" }
          ],
          why: "<i>Maior</i> declines like <i>fortior</i>: the genitive singular is <i>maiōris</i>, like <i>frātris</i>." },
        { id: "c27-endings-12", type: "choice", shuffle: true,
          prompt: "The ablative of <i>fortis</i> is <i>fortī</i>. Which is the ablative singular of <i>melior</i>?",
          options: forms(["meliōre", "meliōrī", "meliōrem", "melius"]), answer: "meliōre",
          whyNot: {
            "meliōrī": "<i>Meliōrī</i> is the dative. A comparative is no i-stem: its ablative has <b>-e</b>.",
            "meliōrem": "<i>Meliōrem</i> is the accusative.",
            "melius": "<i>Melius</i> is the neuter’s nominative and accusative."
          },
          clues: [
            { say: "<b>-em</b> is an accusative ending.", eliminates: "meliōrem" },
            { say: "A comparative does not follow <i>fortis</i> here.", eliminates: "meliōrī" }
          ],
          why: "<i>Fortis</i> is an i-stem, a comparative is not: <i>meliōre</i>, <i>maiōre</i>, <i>fortiōre</i>, all with <b>-e</b>." },
        { id: "c27-endings-13", type: "choice", shuffle: true,
          prompt: SAYS("diēs priōrēs"),
          options: meanings([["comp", "the earlier days"], ["sup", "the first days"], ["other", "the better days"], ["pos", "the long days"]]), answer: "comp",
          whyNot: {
            sup: "“The first days” is <i>diēs prīmī</i>.",
            other: "“The better days” is <i>diēs meliōrēs</i>.",
            pos: "“The long days” is <i>diēs longī</i>."
          },
          clues: [
            { say: "<b>-ōrēs</b> is a comparative’s plural.", eliminates: "sup" },
            { say: "To “ameliorate” is to make better: another word.", eliminates: "other" }
          ],
          why: "<i>Priōrēs</i> is the plural of <i>prior</i>, “former, earlier”: <b>-ōrēs</b>, like <i>fortiōrēs</i>." },
        { id: "c27-endings-14", type: "choice", shuffle: true, gap: true,
          prompt: "“The daughter reads the <u>best</u> poems.”" + GAP_PROMPT,
          words: [n("Fīlia", "nom", "fīlia"), n("carmina", "acc", "carmen"), T(dgq("optima", "acc", "bonus", "carmina")), P(v("legit", "legō", "reads"), ".")],
          translation: "The daughter reads the <b>best</b> poems.",
          options: forms(["optima", "optimōs", "meliōra", "optimum"]), answer: "optima",
          whyNot: {
            "optimōs": "<i>Optimōs</i> is masculine. <i>Carmina</i> is neuter.",
            "meliōra": "<i>Meliōra</i> is the comparative: “better poems”.",
            "optimum": "<i>Optimum</i> is singular. <i>Carmina</i> is plural."
          },
          clues: [
            { say: "<i>Carmina</i> is neuter plural.", eliminates: "optimōs" },
            { say: "“Best” is the highest degree.", eliminates: "meliōra" }
          ],
          why: "The superlatives decline like <i>magnus</i>: <i>optima</i>, neuter plural accusative, like <i>carmina</i>." }
      ]
    },
    /* ============================ FILE 8 ============================ */
    {
      id: "c27-than", n: 8, title: "Better Than: Quam or Ablative", notebook: "c27-irregular",
      blurb: "Maior quam frāter or maior frātre: two ways to say “than”.",
      briefing: [
        { mood: "wave",
          say: "The odd comparatives compare as the regular ones do, Detective. “Than” is <i>quam</i>, or an ablative with no <i>quam</i>." },
        { mood: "point",
          say: "With <i>quam</i> the second one keeps the case of the first: <i>Soror est maior quam frāter</i>, “older than the brother”." },
        { mood: "think", show: "recap",
          say: "With no <i>quam</i> the second one stands in the <b>ablative</b>: <i>Soror est maior frātre</i>. The meaning is the same." },
        { mood: "search",
          say: "Before a superlative <i>quam</i> says “as … as possible”: <i>quam optimus</i>, “as good as possible”; <i>quam plūrimī</i>, “as many as possible”." },
        { mood: "point", point: "notebook",
          say: "And with nothing compared, a comparative can say “rather”, a superlative “very”. The odd forms are in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "maior quam frāter: older than the brother" },
          { k: "compar", text: "maior frātre: the same, with no quam" },
          { k: "acc", text: "meliōrem quam hunc: better than this one" },
          { k: "nom", text: "quam optimus: as good as possible" },
          { k: "nom", text: "quam plūrimī: as many as possible" }
        ]
      },
      questions: [
        { id: "c27-than-1", type: "choice", shuffle: true,
          prompt: SAYS("maior frātre"),
          options: meanings([["than", "older than the brother"], ["with", "with the older brother"], ["sup", "the oldest brother"], ["other", "the older brother"]]), answer: "than",
          whyNot: {
            "with": "“With the older brother” is <i>cum frātre maiōre</i>, with <i>cum</i>.",
            sup: "“The oldest brother” is <i>frāter maximus</i>, a superlative.",
            other: "“The older brother” is <i>frāter maior</i>: both words in one case."
          },
          clues: [
            { say: "<i>Maior</i> is a comparative, not a superlative.", eliminates: "sup" },
            { say: "<i>Maior</i> is nominative, <i>frātre</i> ablative: no pair.", eliminates: "other" }
          ],
          why: "A comparative beside an ablative, with no <i>quam</i>: <i>maior frātre</i>, “older than the brother”." },
        { id: "c27-than-2", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Pater", "nom", "pater"), v("est", "sum", "is"), dg("maior", "nom", "magnus", "older", "Pater"), T(P(cf("fīliō", "fīlius"), "."))],
          translation: "The father is older <b>than the son</b>.",
          options: opts(["compar", "means", "time", "agent"]), answer: "compar",
          whyNot: {
            means: "No tool is named. <i>Fīliō</i> is the one the father is compared with.",
            time: "<i>Fīliō</i> names no time. It is the second one compared.",
            agent: "An agent needs <i>ā</i> and a passive verb. Here the verb is <i>est</i>."
          },
          clues: [
            { say: "The verb is <i>est</i>, no passive.", eliminates: "agent" },
            { say: "A son is no time.", eliminates: "time" }
          ],
          why: "Beside a comparative with no <i>quam</i>, the ablative says “than”: <i>maior fīliō</i>, “older than the son”." },
        { id: "c27-than-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The grandson is smaller than <u>the father</u>.”" + GAP_PROMPT,
          words: [n("Nepōs", "nom", "nepōs"), v("est", "sum", "is"), dg("minor", "nom", "parvus", "smaller", "Nepōs"), T(P(cf("patre", "pater"), "."))],
          translation: "The grandson is smaller than <b>the father</b>.",
          options: forms(["patre", "pater", "patrem", "patrī"]), answer: "patre",
          whyNot: {
            "pater": "<i>Pater</i> would need <i>quam</i>: <i>minor quam pater</i>.",
            "patrem": "<i>Patrem</i> is accusative. With no <i>quam</i> the second one is ablative.",
            "patrī": "<i>Patrī</i> is dative. “Than” with no <i>quam</i> is the ablative: <i>patre</i>."
          },
          clues: [
            { say: "There is no <i>quam</i> in the sentence.", eliminates: "pater" },
            { say: "The ablative of <i>pater</i> ends in <b>-e</b>.", eliminates: "patrī" }
          ],
          why: "With no <i>quam</i> the second one compared stands in the ablative: <i>minor patre</i>, “smaller than the father”." },
        { id: "c27-than-4", type: "choice", shuffle: true, gap: true,
          prompt: "“My sister is older than <u>I</u>.”" + GAP_PROMPT,
          words: [n("Soror", "nom", "soror"), A(pr("mea", "nom", "meus", "my"), "Soror"), v("est", "sum", "is"), dg("maior", "nom", "magnus", "older", "Soror"), QUAM(), T(P(AQ(pr("ego", "nom", "ego", "I")), "."))],
          translation: "My sister is older than <b>I</b>.",
          options: forms(["ego", "mē", "mihi", "meī"]), answer: "ego",
          whyNot: {
            "mē": "<i>Mē</i> fits only with no <i>quam</i>: <i>maior mē</i>. After <i>quam</i> the case of <i>soror</i> stays.",
            "mihi": "<i>Mihi</i> is dative: “to me”.",
            "meī": "<i>Meī</i> is genitive: “of me”."
          },
          clues: [
            { say: "After <i>quam</i> the second one keeps the case of the first.", eliminates: "mē" },
            { say: "No one is given anything.", eliminates: "mihi" }
          ],
          why: "After <i>quam</i> the second one stands in the case of the first: <i>soror</i> is nominative, so <i>ego</i>." },
        { id: "c27-than-5", type: "choice", shuffle: true, gap: true,
          prompt: "“He longs for a better horse than <u>this one</u>.”" + GAP_PROMPT,
          words: [n("Equum", "acc", "equus"), dg("meliōrem", "acc", "bonus", "better", "Equum"), QUAM(), T(AQ(pr("hunc", "acc", "hic", "this one"))), P(v("cupit", "cupiō", "he longs for"), ".")],
          translation: "He longs for a better horse than <b>this one</b>.",
          options: forms(["hunc", "hic", "hōc", "huius"]), answer: "hunc",
          whyNot: {
            "hic": "<i>Hic</i> is nominative. The horse is the object, so the second one is accusative too.",
            "hōc": "<i>Hōc</i> is the ablative: it says “than” only where there is no <i>quam</i>.",
            "huius": "<i>Huius</i> is genitive: “of this one”."
          },
          clues: [
            { say: "<i>Quam</i> stands in the sentence: no ablative.", eliminates: "hōc" },
            { say: "<i>Equum</i> is the object.", eliminates: "hic" }
          ],
          why: "After <i>quam</i> the case of the first stays: <i>equum</i> is accusative, so <i>hunc</i>, “than this one”." },
        { id: "c27-than-6", type: "choice", shuffle: true,
          prompt: "<i>Sōl est maior quam terra.</i> Without <i>quam</i>, what does <i>terra</i> become?",
          options: forms(["terrā", "terra", "terram", "terrae"]), answer: "terrā",
          whyNot: {
            "terra": "<i>Terra</i>, with a short <b>a</b>, stays only after <i>quam</i>.",
            "terram": "<i>Terram</i> is accusative. With no <i>quam</i> the ablative says “than”.",
            "terrae": "<i>Terrae</i> is genitive or dative: “of the earth”, “to the earth”."
          },
          clues: [
            { say: "With no <i>quam</i> the form must change.", eliminates: "terra" },
            { say: "“Than” with no <i>quam</i> is an ablative.", eliminates: "terram" }
          ],
          why: "<i>Sōl est maior terrā</i>: with no <i>quam</i> the second thing stands in the ablative, with a long <b>ā</b>." },
        { id: "c27-than-7", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [pr("Quid", "nom", "quis", "what?"), v("est", "sum", "is"), dg("peius", "nom", "malus", "worse", "Quid"), T(P(cf("bellō", "bellum"), "?"))],
          translation: "What is worse than <b>war</b>?",
          options: meanings([["abl", "Ablative singular"], ["dat", "Dative singular"], ["nom", "Nominative singular"], ["acc", "Accusative singular"]]), answer: "abl",
          whyNot: {
            dat: "<i>Bellō</i> can be dative, but beside a comparative with no <i>quam</i> it says “than”: ablative.",
            nom: "The nominative is <i>bellum</i>.",
            acc: "The accusative is <i>bellum</i>, like the nominative."
          },
          clues: [
            { say: "The form ends in <b>-ō</b>, not <b>-um</b>.", eliminates: "acc" },
            { say: "No one is given anything here.", eliminates: "dat" }
          ],
          why: "<i>Peius</i> is a comparative and there is no <i>quam</i>: <i>bellō</i> is the ablative of comparison, “than war”." },
        { id: "c27-than-8", type: "choice", shuffle: true,
          prompt: "After <i>quam</i>, “than”, in which case does the second one stand?",
          options: meanings([["same", "the same case as the first"], ["theabl", "always the ablative"], ["thenom", "always the nominative"], ["thedat", "always the dative"]]), answer: "same",
          whyNot: {
            theabl: "The ablative says “than” only where there is no <i>quam</i>.",
            thenom: "Only if the first one is nominative. <i>Meliōrem quam hunc</i> has an accusative.",
            thedat: "Only if the first one is dative. <i>Maior quam ego</i> has a nominative."
          },
          clues: [
            { say: "With <i>quam</i> there is no ablative of comparison.", eliminates: "theabl" },
            { say: "<i>Maior quam ego</i>: a nominative.", eliminates: "thedat" }
          ],
          why: "After <i>quam</i> the second one keeps the case of the first: <i>maior quam ego</i>, <i>meliōrem quam hunc</i>." },
        { id: "c27-than-9", type: "choice", shuffle: true,
          prompt: LATIN("as many books as possible"),
          options: forms(["quam plūrimī librī", "plūrimī librī", "plūrēs librī", "quot librī"]), answer: "quam plūrimī librī",
          whyNot: {
            "plūrimī librī": "<i>Plūrimī librī</i> alone is “very many books”. “As possible” needs <i>quam</i>.",
            "plūrēs librī": "<i>Plūrēs librī</i> is “more books”: the comparative.",
            "quot librī": "<i>Quot librī</i> asks “how many books?”"
          },
          clues: [
            { say: "“As possible” needs <i>quam</i> and a superlative.", eliminates: "plūrēs librī" },
            { say: "“As many as possible” asks no question.", eliminates: "quot librī" }
          ],
          why: "<i>Quam</i> before a superlative says “as … as possible”: <i>quam plūrimī</i>, “as many as possible”." },
        { id: "c27-than-10", type: "sentence", shuffle: true, prompt: QUAM_PROMPT,
          words: [n("Labor", "nom", "labor"), v("erat", "sum", "was"), T(QUAMQ()), P(dg("minimus", "nom", "parvus", "smallest, very small", "Labor"), ".")],
          translation: "The work was <b>as</b> small <b>as possible</b>.",
          options: quams(), answer: "poss",
          whyNot: {
            than: "“Than” follows a comparative. Here a superlative comes after <i>quam</i>.",
            how: "“How” stands before a plain adjective. <i>Minimus</i> is a superlative.",
            rel: "The pronoun <i>quam</i> points back to a feminine noun. <i>Labor</i> is masculine."
          },
          clues: [
            { say: "<i>Labor</i> is masculine: no feminine noun to point back to.", eliminates: "rel" },
            { say: "No comparative stands before <i>quam</i>.", eliminates: "than" }
          ],
          why: "A superlative follows: <i>quam minimus</i>, “as small as possible”. <i>Minimus</i> is the superlative of <i>parvus</i>." },
        { id: "c27-than-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The king seeks as <u>large</u> a ship as possible.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), n("nāvem", "acc", "nāvis"), QUAMP(), T(dgq("maximam", "acc", "magnus", "nāvem", "large")), P(v("quaerit", "quaerō", "seeks"), ".")],
          translation: "The king seeks as <b>large</b> a ship as possible.",
          options: forms(["maximam", "maiōrem", "magnam", "maxima"]), answer: "maximam",
          whyNot: {
            "maiōrem": "<i>Maiōrem</i> is the comparative, and that stands before <i>quam</i>: “larger than”.",
            "magnam": "<i>Quam magnam</i> would be “how large”. “As … as possible” needs the superlative.",
            "maxima": "<i>Maxima</i> is nominative. The gap describes <i>nāvem</i>, the object."
          },
          clues: [
            { say: "“As … as possible” needs the superlative.", eliminates: "magnam" },
            { say: "<i>Nāvem</i> is the object.", eliminates: "maxima" }
          ],
          why: "<i>Quam maximam</i>: <i>quam</i> and the superlative of <i>magnus</i>, “as large as possible”, accusative like <i>nāvem</i>." },
        { id: "c27-than-12", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Mātrem", "acc", "māter"), T(n("dōnō", "means", "dōnum")), dg("meliōre", "abl", "bonus", "better", "dōnō"), P(v("dēlectat", "dēlectō", "she delights"), ".")],
          translation: "She delights her mother <b>with a</b> better <b>gift</b>.",
          options: opts(["compar", "means", "time", "agent"]), answer: "means",
          whyNot: {
            compar: "<i>Meliōre</i> describes <i>dōnō</i> itself: “a better gift”. Nothing is compared with the gift.",
            time: "A gift is no time.",
            agent: "An agent is a person, with <i>ā</i> and a passive verb."
          },
          clues: [
            { say: "<i>Meliōre</i> agrees with <i>dōnō</i>.", eliminates: "compar" },
            { say: "The verb is active.", eliminates: "agent" }
          ],
          why: "<i>Dōnō meliōre</i>, “with a better gift”: the tool she uses, an ablative of means. The comparative only describes it." },
        { id: "c27-than-13", type: "choice", shuffle: true,
          prompt: SAYS("Nihil est melius pāce."),
          options: meanings([["than", "Nothing is better than peace."], ["rev", "Peace is better than nothing."], ["very", "Nothing is very good in peace."], ["with", "Nothing good comes with peace."]]), answer: "than",
          whyNot: {
            rev: "<i>Nihil</i> is the subject, and <i>pāce</i> is the ablative: “than peace”.",
            very: "<i>Melius</i> is a comparative, “better”, and <i>pāce</i> says “than peace”.",
            "with": "There is no <i>cum</i>, and <i>melius</i> is “better”, not “good”."
          },
          clues: [
            { say: "<i>Nihil</i> is the subject.", eliminates: "rev" },
            { say: "<i>Melius</i> is a comparative.", eliminates: "very" }
          ],
          why: "<i>Melius pāce</i>: a comparative and an ablative with no <i>quam</i>, “better than peace”." },
        { id: "c27-than-14", type: "choice", shuffle: true,
          prompt: "Nothing is compared. " + SAYS("via facilior"),
          options: meanings([["rather", "a rather easy road"], ["pos", "an easy road"], ["very", "a very easy road"], ["sup", "the easiest road"]]), answer: "rather",
          whyNot: {
            pos: "“An easy road” is <i>via facilis</i>, the plain word.",
            very: "“A very easy road” is the superlative: <i>via facillima</i>.",
            sup: "“The easiest road” is <i>via facillima</i>, the superlative."
          },
          clues: [
            { say: "The plain word is <i>facilis</i>.", eliminates: "pos" },
            { say: "<b>-ior</b> is no superlative ending.", eliminates: "sup" }
          ],
          why: "With nothing compared, a comparative can say “rather” or “too”: <i>via facilior</i>, “a rather easy road”." }
      ]
    },
    /* ============================ FILE 9 ============================ */
    {
      id: "c27-similis", n: 9, title: "Like and Unlike; How Many", notebook: "c27-errimus",
      blurb: "Similis patrī or patris: like his father. Quot? How many?",
      briefing: [
        { mood: "wave",
          say: "Two words that want company, Detective: <i>similis</i>, “like”, and <i>dissimilis</i>, “unlike”. Like whom? Unlike whom?" },
        { mood: "point",
          say: "The one a person is like stands in the <b>dative</b> or the <b>genitive</b>: <i>similis patrī</i> or <i>similis patris</i>, “like his father”." },
        { mood: "think", show: "recap",
          say: "<i>Dissimilis</i> does the same: <i>dissimilis frātrī</i> or <i>dissimilis frātris</i>, “unlike her brother”. Never an ablative." },
        { mood: "search",
          say: "Both compare as you know: <i>similior</i>, <i>simillimus</i>. So <i>mātrī simillimus</i> is “very like his mother”." },
        { mood: "point", point: "notebook",
          say: "<i>Quot</i> asks “how many?” and never changes: <i>quot puerī</i>, <i>quot dōna</i>. The six in <b>-lis</b> are in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "dat", text: "similis patrī: like his father" },
          { k: "gen", text: "similis patris: the same" },
          { k: "dat", text: "dissimilis frātrī: unlike her brother" },
          { k: "nom", text: "similior, simillimus: more like, most like" },
          { k: "nom", text: "quot? how many? It never changes." }
        ]
      },
      questions: [
        { id: "c27-similis-1", type: "choice", shuffle: true,
          prompt: MEANS("similis"),
          options: meanings([["like", "like, similar"], ["easy", "easy"], ["unlike", "unlike, different"], ["useful", "useful"]]), answer: "like",
          whyNot: {
            easy: "“Easy” is <i>facilis</i>.",
            unlike: "“Unlike” is <i>dissimilis</i>, with <b>dis-</b> before it.",
            useful: "“Useful” is <i>ūtilis</i>."
          },
          clues: [
            { say: "<b>Dis-</b> turns a word around: <i>dissimilis</i>.", eliminates: "unlike" },
            { say: "English “facile” means easy.", eliminates: "easy" }
          ],
          why: "<i>Similis</i> is “like, similar”. English took “similar” and “simile” from it." },
        { id: "c27-similis-2", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Fīlius", "nom", "fīlius"), v("est", "sum", "is"), dg("similis", "nom", "similis", "like", "Fīlius"), T(P(WITH(n("patrī", "dat", "pater"), "similis"), "."))],
          translation: "The son is like <b>his father</b>.",
          options: meanings([["dat", "Dative singular"], ["abl", "Ablative singular"], ["gen", "Genitive singular"], ["nom", "Nominative plural"]]), answer: "dat",
          whyNot: {
            abl: "The ablative is <i>patre</i>. <i>Similis</i> takes no ablative.",
            gen: "The genitive is <i>patris</i>. It would fit <i>similis</i> too, but the form here is <i>patrī</i>.",
            nom: "The nominative plural is <i>patrēs</i>."
          },
          clues: [
            { say: "<i>Similis</i> takes a dative or a genitive.", eliminates: "abl" },
            { say: "The genitive of <i>pater</i> ends in <b>-is</b>.", eliminates: "gen" }
          ],
          why: "<i>Similis</i> takes the dative of the one a person is like: <i>similis patrī</i>, “like his father”." },
        { id: "c27-similis-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The daughter is like <u>her mother</u>.”" + GAP_PROMPT,
          words: [n("Fīlia", "nom", "fīlia"), v("est", "sum", "is"), dg("similis", "nom", "similis", "like", "Fīlia"), T(P(WITH(n("mātris", "gen", "māter"), "similis"), "."))],
          translation: "The daughter is like <b>her mother</b>.",
          options: forms(["mātris", "māter", "mātrem", "mātre"]), answer: "mātris",
          whyNot: {
            "māter": "<i>Māter</i> is nominative, the subject’s case. The one she is like stands in another case.",
            "mātrem": "<i>Mātrem</i> is accusative. No one does anything to the mother here.",
            "mātre": "<i>Mātre</i> is ablative. <i>Similis</i> takes a genitive or a dative, never an ablative."
          },
          clues: [
            { say: "<i>Similis</i> takes no ablative.", eliminates: "mātre" },
            { say: "The subject is <i>fīlia</i>.", eliminates: "māter" }
          ],
          why: "<i>Similis</i> takes a genitive or a dative. Of these cards only <i>mātris</i>, the genitive, fits: “like her mother”." },
        { id: "c27-similis-4", type: "choice", shuffle: true,
          prompt: "<i>Similis patrī</i> has a dative. Which other case can stand with <i>similis</i>?",
          options: meanings([["gen", "Genitive"], ["abl", "Ablative"], ["acc", "Accusative"], ["nom", "Nominative"]]), answer: "gen",
          whyNot: {
            abl: "The ablative says “than” beside a comparative. <i>Similis</i> does not take it.",
            acc: "The accusative is an object’s case. <i>Similis</i> is no verb.",
            nom: "The nominative is the subject’s case."
          },
          clues: [
            { say: "An adjective has no object.", eliminates: "acc" },
            { say: "The ablative goes with comparatives: <i>maior patre</i>.", eliminates: "abl" }
          ],
          why: "<i>Similis</i> takes a genitive or a dative: <i>similis patris</i> and <i>similis patrī</i> both say “like his father”." },
        { id: "c27-similis-5", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [A(pr("Hic", "nom", "hic", "this"), "liber"), n("liber", "nom", "liber"), v("est", "sum", "is"), dg("dissimilis", "nom", "dissimilis", "unlike", "liber"), T(P(WITH(pr("illīus", "gen", "ille", "that one"), "dissimilis"), "."))],
          translation: "This book is unlike <b>that one</b>.",
          options: meanings([["gen", "Genitive singular"], ["dat", "Dative singular"], ["nom", "Nominative singular"], ["acc", "Accusative singular"]]), answer: "gen",
          whyNot: {
            dat: "The dative is <i>illī</i>. It would fit <i>dissimilis</i> too, but the form here is <i>illīus</i>.",
            nom: "The nominative is <i>ille</i>.",
            acc: "The accusative is <i>illum</i>."
          },
          clues: [
            { say: "<b>-īus</b> is the genitive of <i>ille</i>, <i>ipse</i> and their kind.", eliminates: "dat" },
            { say: "The subject is <i>hic liber</i>.", eliminates: "nom" }
          ],
          why: "<i>Dissimilis</i> takes a genitive or a dative, as <i>similis</i> does: <i>dissimilis illīus</i>, “unlike that one”." },
        { id: "c27-similis-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The sister is unlike <u>her brother</u>.”" + GAP_PROMPT,
          words: [n("Soror", "nom", "soror"), v("est", "sum", "is"), dg("dissimilis", "nom", "dissimilis", "unlike", "Soror"), T(P(WITH(n("frātrī", "dat", "frāter"), "dissimilis"), "."))],
          translation: "The sister is unlike <b>her brother</b>.",
          options: forms(["frātrī", "frāter", "frātrem", "frātre"]), answer: "frātrī",
          whyNot: {
            "frāter": "<i>Frāter</i> is nominative, the subject’s case. The subject is <i>soror</i>.",
            "frātrem": "<i>Frātrem</i> is accusative, an object’s case. <i>Dissimilis</i> is an adjective.",
            "frātre": "<i>Frātre</i> is ablative. <i>Dissimilis</i> takes a dative or a genitive."
          },
          clues: [
            { say: "<i>Dissimilis</i> takes no ablative.", eliminates: "frātre" },
            { say: "An adjective has no object.", eliminates: "frātrem" }
          ],
          why: "<i>Dissimilis</i> takes a dative or a genitive. Of these cards only <i>frātrī</i>, the dative, fits." },
        { id: "c27-similis-7", type: "choice", shuffle: true,
          prompt: SAYS("mātrī dissimilis"),
          options: meanings([["unlike", "unlike her mother"], ["like", "like her mother"], ["diff", "difficult for her mother"], ["very", "very like her mother"]]), answer: "unlike",
          whyNot: {
            like: "“Like” is <i>similis</i>. <b>Dis-</b> turns it around.",
            diff: "“Difficult” is <i>difficilis</i>. This is <i>dissimilis</i>, from <i>similis</i>.",
            very: "“Very like” is the superlative of <i>similis</i>: <i>simillimus</i>."
          },
          clues: [
            { say: "<b>Dis-</b> turns a word around.", eliminates: "like" },
            { say: "<i>Difficilis</i> comes from <i>facilis</i>.", eliminates: "diff" }
          ],
          why: "<i>Dissimilis</i> is “unlike”: <i>mātrī dissimilis</i>, “unlike her mother”, with a dative." },
        { id: "c27-similis-8", type: "choice", shuffle: true,
          prompt: COMPOF("similis, simile"),
          options: forms(["similior", "simillimus", "dissimilior", "facilior"]), answer: "similior",
          whyNot: {
            "simillimus": "<i>Simillimus</i> is the superlative: “most like”.",
            "dissimilior": "<i>Dissimilior</i> is the comparative of <i>dissimilis</i>: “more unlike”.",
            "facilior": "<i>Facilior</i> is the comparative of <i>facilis</i>: “easier”."
          },
          clues: [
            { say: "<b>-limus</b> is a superlative’s ending.", eliminates: "simillimus" },
            { say: "The word asked has no <b>dis-</b>.", eliminates: "dissimilior" }
          ],
          why: "The comparative is regular: the base <i>simil-</i> and <b>-ior</b>. Only the superlative, <i>simillimus</i>, is odd." },
        { id: "c27-similis-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy is <u>very like</u> his mother.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), WITH(n("mātrī", "dat", "māter"), "similis"), T(dgq("simillimus", "nom", "similis", "Puer")), P(v("est", "sum", "is"), ".")],
          translation: "The boy is <b>very like</b> his mother.",
          options: forms(["simillimus", "similior", "similis", "simillimum"]), answer: "simillimus",
          whyNot: {
            "similior": "<i>Similior</i> is the comparative: “more like” or “rather like”.",
            "similis": "<i>Similis</i> is the plain word: “like”.",
            "simillimum": "<i>Simillimum</i> is accusative or neuter. The gap describes <i>puer</i>, the subject."
          },
          clues: [
            { say: "“Very” asks for the superlative.", eliminates: "similis" },
            { say: "The gap describes the subject.", eliminates: "simillimum" }
          ],
          why: "With nothing compared, the superlative says “very”: <i>mātrī simillimus</i>, “very like his mother”." },
        { id: "c27-similis-10", type: "choice", shuffle: true, gap: true,
          prompt: "“These cities are <u>like</u> those.”" + GAP_PROMPT,
          words: [A(pr("Hae", "nom", "hic", "these"), "urbēs"), n("urbēs", "nom", "urbs"), v("sunt", "sum", "are"), T(dgq("similēs", "nom", "similis", "urbēs")), P(WITH(pr("illīs", "dat", "ille", "those"), "similis"), ".")],
          translation: "These cities are <b>like</b> those.",
          options: forms(["similēs", "similis", "simile", "similium"]), answer: "similēs",
          whyNot: {
            "similis": "<i>Similis</i> is singular. <i>Urbēs</i> is plural.",
            "simile": "<i>Simile</i> is the neuter singular. <i>Urbēs</i> is feminine plural.",
            "similium": "<i>Similium</i> is genitive plural. The gap describes the subject."
          },
          clues: [
            { say: "<i>Urbēs</i> is plural.", eliminates: "similis" },
            { say: "The gap describes the subject.", eliminates: "similium" }
          ],
          why: "<i>Similis</i> declines like <i>fortis</i>: <i>similēs</i>, nominative plural, like <i>urbēs</i>. <i>Illīs</i> is its dative." },
        { id: "c27-similis-11", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Nepōtēs", "nom", "nepōs"), v("sunt", "sum", "are"), dg("similēs", "nom", "similis", "like", "Nepōtēs"), T(P(WITH(n("maiōrum", "gen", "maiōrēs"), "similis"), "."))],
          translation: "The grandsons are like <b>their ancestors</b>.",
          options: meanings([["gen", "Genitive plural"], ["dat", "Dative plural"], ["acc", "Accusative plural"], ["nom", "Nominative plural"]]), answer: "gen",
          whyNot: {
            dat: "The dative plural is <i>maiōribus</i>. It would fit too, but the form here is <i>maiōrum</i>.",
            acc: "The accusative plural is <i>maiōrēs</i>.",
            nom: "The nominative plural is <i>maiōrēs</i>."
          },
          clues: [
            { say: "The dative plural would end in <b>-ibus</b>.", eliminates: "dat" },
            { say: "<i>Maiōrēs</i> would be nominative or accusative.", eliminates: "acc" }
          ],
          why: "<i>Similis</i> takes a genitive or a dative: <i>similēs maiōrum</i>, “like their ancestors”, with a genitive plural." },
        { id: "c27-similis-12", type: "choice", shuffle: true,
          prompt: MEANS("quot"),
          options: meanings([["quot", "how many, as many as"], ["quam", "how"], ["quis", "who"], ["quid", "what"]]), answer: "quot",
          whyNot: {
            quam: "“How”, before an adjective, is <i>quam</i>: <i>Quam fortis!</i>",
            quis: "“Who” is <i>quis</i>.",
            quid: "“What” is <i>quid</i>."
          },
          clues: [
            { say: "A “quota” is a number of things, not a person.", eliminates: "quis" },
            { say: "<i>Quam fortis!</i> is “How brave!”", eliminates: "quam" }
          ],
          why: "<i>Quot</i> asks for a number: “how many?” English has “quota” and “quotient” from it." },
        { id: "c27-similis-13", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [QUOT("Quot"), T(n("librōs", "acc", "liber")), P(v("habēs", "habeō", "do you (sg.) have"), "?")],
          translation: "How many <b>books</b> do you (sg.) have?",
          options: meanings([["acc", "Accusative plural"], ["nom", "Nominative plural"], ["gen", "Genitive plural"], ["abl", "Ablative plural"]]), answer: "acc",
          whyNot: {
            nom: "The nominative plural is <i>librī</i>.",
            gen: "The genitive plural is <i>librōrum</i>. <i>Quot</i> takes no genitive: it is an adjective.",
            abl: "The ablative plural is <i>librīs</i>."
          },
          clues: [
            { say: "<i>Quot</i> goes with its noun like an adjective: no “of”.", eliminates: "gen" },
            { say: "The books are what you (sg.) have.", eliminates: "nom" }
          ],
          why: "<i>Quot</i> never changes, so the noun shows the case: <i>librōs</i>, accusative, the things you (sg.) have." },
        { id: "c27-similis-14", type: "choice", shuffle: true,
          prompt: "<i>Quot puerī</i> is “how many boys”. Which says “how many girls”?",
          options: forms(["quot puellae", "quae puellae", "multae puellae", "plūrēs puellae"]), answer: "quot puellae",
          whyNot: {
            "quae puellae": "<i>Quae puellae</i> asks “which girls?”",
            "multae puellae": "<i>Multae puellae</i> is “many girls”: no question.",
            "plūrēs puellae": "<i>Plūrēs puellae</i> is “more girls”."
          },
          clues: [
            { say: "“How many” asks for a number, not for which ones.", eliminates: "quae puellae" },
            { say: "“More” is a comparative.", eliminates: "plūrēs puellae" }
          ],
          why: "<i>Quot</i> has one form for every gender and case: <i>quot puerī</i>, <i>quot puellae</i>, <i>quot dōna</i>." }
      ]
    },
    /* ============================ FILE 10 ============================ */
    {
      id: "c27-words", n: 10, title: "Sun and Grandson: New Words",
      blurb: "Sōl, nepōs, dēlectātiō; gracilis, humilis, ūtilis; pōnō, probō.",
      briefing: [
        { mood: "wave",
          say: "A Roman family under the <i>sōl</i>, the “sun”, Detective. The <i>nepōs</i>, the “grandson”, hears of his <i>maiōrēs</i>, the “ancestors”." },
        { mood: "point",
          say: "Books are his <i>dēlectātiō</i>, his “delight”. English “delectable” is its cousin, and “solar” comes from <i>sōl</i>." },
        { mood: "think", show: "recap",
          say: "Three in <b>-lis</b>: <i>gracilis</i>, “slender”; <i>humilis</i>, “lowly, humble”; <i>ūtilis</i>, “useful”. Only <i>ūtilis</i> takes <b>-issimus</b>." },
        { mood: "point",
          say: "<i>Dīligēns</i>, “diligent, careful”, declines like <i>potēns</i>: <i>dīligentis</i>. It compares the usual way: <i>dīligentior</i>, <i>dīligentissimus</i>." },
        { mood: "search",
          say: "Two verbs: <i>pōnō, pōnere, posuī, positum</i>, “to put, place”, and <i>probō, probāre</i>, “to approve; to test”. English: position, prove." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "sōl, sōlis (sun); nepōs, nepōtis (grandson)" },
          { k: "nom", text: "dēlectātiō, -ōnis (delight, pleasure)" },
          { k: "nom", text: "gracilis (slender); humilis (lowly, humble)" },
          { k: "nom", text: "ūtilis (useful); dīligēns (diligent, careful)" },
          { k: "verb", text: "pōnō, posuī, positum (put, place)" },
          { k: "verb", text: "probō, probāre (approve; test)" }
        ]
      },
      questions: [
        { id: "c27-words-1", type: "choice", shuffle: true,
          prompt: "Which word means “sun”?",
          options: forms(["sōl", "sōlus", "somnus", "lūx"]), answer: "sōl",
          whyNot: {
            "sōlus": "<i>Sōlus</i> is “alone, only”.",
            "somnus": "<i>Somnus</i> is “sleep”.",
            "lūx": "<i>Lūx</i> is “light”. The sun gives it."
          },
          clues: [
            { say: "The sun gives <i>lūx</i>, light.", eliminates: "lūx" },
            { say: "English “solitary” comes from <i>sōlus</i>, alone.", eliminates: "sōlus" }
          ],
          why: "<i>Sōl</i>, <i>sōlis</i>, masculine: the sun. English has “solar” from it." },
        { id: "c27-words-2", type: "choice", shuffle: true,
          prompt: MEANS("nepōs"),
          options: meanings([["gs", "grandson, descendant"], ["son", "son"], ["anc", "ancestor"], ["bro", "brother"]]), answer: "gs",
          whyNot: {
            son: "A son is <i>fīlius</i>. The <i>nepōs</i> is the son’s son.",
            anc: "The ancestors are <i>maiōrēs</i>. They come before, the <i>nepōs</i> after.",
            bro: "A brother is <i>frāter</i>."
          },
          clues: [
            { say: "<i>Maiōrēs</i> are the older ones of a family.", eliminates: "anc" },
            { say: "<i>Fīlius</i> is the word for a son.", eliminates: "son" }
          ],
          why: "<i>Nepōs</i>, <i>nepōtis</i>, masculine: “grandson, descendant”. English “nepotism” comes from it." },
        { id: "c27-words-3", type: "choice", shuffle: true,
          prompt: "Which word means “delight, pleasure”?",
          options: forms(["dēlectātiō", "dēlectāre", "dīligēns", "ratiō"]), answer: "dēlectātiō",
          whyNot: {
            "dēlectāre": "<i>Dēlectāre</i> is the verb: “to delight”. The noun ends in <b>-tiō</b>.",
            "dīligēns": "<i>Dīligēns</i> is “diligent, careful”.",
            "ratiō": "<i>Ratiō</i> is “reason”."
          },
          clues: [
            { say: "A noun is asked, not a verb.", eliminates: "dēlectāre" },
            { say: "English “diligent” comes from <i>dīligēns</i>.", eliminates: "dīligēns" }
          ],
          why: "<i>Dēlectātiō</i>, <i>dēlectātiōnis</i>, feminine: “delight, pleasure, enjoyment”. English “delectable” is its cousin." },
        { id: "c27-words-4", type: "choice", shuffle: true,
          prompt: MEANS("dīligēns"),
          options: meanings([["careful", "diligent, careful"], ["wise", "wise"], ["powerful", "powerful"], ["pleasant", "pleasant"]]), answer: "careful",
          whyNot: {
            wise: "“Wise” is <i>sapiēns</i>.",
            powerful: "“Powerful” is <i>potēns</i>.",
            pleasant: "“Pleasant” is <i>iūcundus</i>."
          },
          clues: [
            { say: "<i>Sapiēns</i> gave English “sapient”, wise.", eliminates: "wise" },
            { say: "<i>Potēns</i> gave English “potent”, powerful.", eliminates: "powerful" }
          ],
          why: "<i>Dīligēns</i>, genitive <i>dīligentis</i>: “diligent, careful”. It declines like <i>potēns</i>." },
        { id: "c27-words-5", type: "choice", shuffle: true,
          prompt: "Which word means “slender, thin”?",
          options: forms(["gracilis", "humilis", "facilis", "ūtilis"]), answer: "gracilis",
          whyNot: {
            "humilis": "<i>Humilis</i> is “lowly, humble”.",
            "facilis": "<i>Facilis</i> is “easy”.",
            "ūtilis": "<i>Ūtilis</i> is “useful”."
          },
          clues: [
            { say: "English “humble” comes from <i>humilis</i>.", eliminates: "humilis" },
            { say: "English “utility” comes from <i>ūtilis</i>.", eliminates: "ūtilis" }
          ],
          why: "<i>Gracilis</i>, <i>gracile</i>: “slender, thin”. Its superlative is one of the six in <b>-limus</b>: <i>gracillimus</i>." },
        { id: "c27-words-6", type: "choice", shuffle: true,
          prompt: SUPOF("gracilis, gracile"),
          options: forms(["gracillimus", "gracilior", "humillimus", "ūtilissimus"]), answer: "gracillimus",
          whyNot: {
            "gracilior": "<i>Gracilior</i> is the comparative: “more slender”.",
            "humillimus": "<i>Humillimus</i> is the superlative of <i>humilis</i>: “lowliest”.",
            "ūtilissimus": "<i>Ūtilissimus</i> is the superlative of <i>ūtilis</i>: “most useful”."
          },
          clues: [
            { say: "<b>-ior</b> makes a comparative.", eliminates: "gracilior" },
            { say: "The base must be <i>gracil-</i>.", eliminates: "humillimus" }
          ],
          why: "<i>Gracilis</i> is one of the six in <b>-lis</b> that take <b>-limus</b> on the base: <i>gracillimus</i>, “most slender”." },
        { id: "c27-words-7", type: "choice", shuffle: true,
          prompt: MEANS("humilis"),
          options: meanings([["humble", "lowly, humble"], ["slender", "slender, thin"], ["useful", "useful"], ["like", "like, similar"]]), answer: "humble",
          whyNot: {
            slender: "“Slender, thin” is <i>gracilis</i>.",
            useful: "“Useful” is <i>ūtilis</i>.",
            like: "“Like, similar” is <i>similis</i>."
          },
          clues: [
            { say: "English “similar” comes from <i>similis</i>.", eliminates: "like" },
            { say: "A “utensil” is a useful thing: <i>ūtilis</i>.", eliminates: "useful" }
          ],
          why: "<i>Humilis</i>, <i>humile</i>: “lowly, humble”. English “humble” and “humility” come from it." },
        { id: "c27-words-8", type: "choice", shuffle: true, gap: true,
          prompt: "“A good plan is <u>useful</u>.”" + WORD_PROMPT,
          words: [n("Cōnsilium", "nom", "cōnsilium"), dg("bonum", "nom", "bonus", "good", "Cōnsilium"), v("est", "sum", "is"), T(P(dgq("ūtile", "nom", "ūtilis", "Cōnsilium"), "."))],
          translation: "A good plan is <b>useful</b>.",
          options: forms(["ūtile", "humile", "gracile", "simile"]), answer: "ūtile",
          whyNot: {
            "humile": "<i>Humile</i>, from <i>humilis</i>, is “lowly, humble”.",
            "gracile": "<i>Gracile</i>, from <i>gracilis</i>, is “slender, thin”.",
            "simile": "<i>Simile</i>, from <i>similis</i>, is “like”, and it wants a second thing to be like."
          },
          clues: [
            { say: "English “humble” comes from <i>humilis</i>.", eliminates: "humile" },
            { say: "<i>Similis</i> needs someone to be like.", eliminates: "simile" }
          ],
          why: "<i>Ūtilis</i>, neuter <i>ūtile</i>: “useful, advantageous”. English “utility” and “utensil” come from it." },
        { id: "c27-words-9", type: "choice", shuffle: true,
          prompt: SUPOF("ūtilis, ūtile"),
          options: forms(["ūtilissimus", "ūtilior", "humillimus", "facillimus"]), answer: "ūtilissimus",
          whyNot: {
            "ūtilior": "<i>Ūtilior</i> is the comparative: “more useful”.",
            "humillimus": "<i>Humillimus</i> belongs to <i>humilis</i>, one of the six in <b>-limus</b>.",
            "facillimus": "<i>Facillimus</i> belongs to <i>facilis</i>, one of the six in <b>-limus</b>."
          },
          clues: [
            { say: "<b>-ior</b> makes a comparative.", eliminates: "ūtilior" },
            { say: "The base must be <i>ūtil-</i>.", eliminates: "facillimus" }
          ],
          why: "Only six in <b>-lis</b> take <b>-limus</b>. <i>Ūtilis</i> is not among them: <i>ūtilissimus</i>, with the usual <b>-issimus</b>." },
        { id: "c27-words-10", type: "choice", shuffle: true,
          prompt: "Which word means “to put, to place”?",
          options: forms(["pōnere", "posse", "petere", "parāre"]), answer: "pōnere",
          whyNot: {
            "posse": "<i>Posse</i> is “to be able”.",
            "petere": "<i>Petere</i> is “to seek”.",
            "parāre": "<i>Parāre</i> is “to prepare”."
          },
          clues: [
            { say: "English “petition” comes from <i>petere</i>.", eliminates: "petere" },
            { say: "English “prepare” comes from <i>parāre</i>.", eliminates: "parāre" }
          ],
          why: "<i>Pōnō, pōnere, posuī, positum</i>, third conjugation: “to put, place, set”. English “position” comes from <i>positum</i>." },
        { id: "c27-words-11", type: "choice", shuffle: true,
          prompt: "<i>Pōnō, pōnere</i>: which is its perfect, “I have put”?",
          options: forms(["posuī", "potuī", "pōnēbam", "petīvī"]), answer: "posuī",
          whyNot: {
            "potuī": "<i>Potuī</i> is the perfect of <i>possum</i>: “I have been able”.",
            "pōnēbam": "<i>Pōnēbam</i> is the imperfect: “I was putting”.",
            "petīvī": "<i>Petīvī</i> is the perfect of <i>petō</i>: “I have sought”."
          },
          clues: [
            { say: "<b>-bam</b> marks an imperfect.", eliminates: "pōnēbam" },
            { say: "<i>Potuī</i> has a <b>t</b>: it belongs to <i>possum</i>.", eliminates: "potuī" }
          ],
          why: "<i>Pōnō, pōnere, posuī, positum</i>: the perfect stem is <i>posu-</i>. So <i>praepōnō</i> has <i>praeposuī</i>." },
        { id: "c27-words-12", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl <u>puts</u> the book on the table.”" + WORD_PROMPT,
          words: [n("Puella", "nom", "puella"), n("librum", "acc", "liber"), IN("in", "in, on"), AFTER(n("mēnsā", "abl", "mēnsa"), "in"), T(P(v("pōnit", "pōnō", "puts"), "."))],
          translation: "The girl <b>puts</b> the book on the table.",
          options: forms(["pōnit", "potest", "petit", "parat"]), answer: "pōnit",
          whyNot: {
            "potest": "<i>Potest</i> is “is able”, from <i>possum</i>.",
            "petit": "<i>Petit</i> is “seeks”.",
            "parat": "<i>Parat</i> is “prepares”."
          },
          clues: [
            { say: "<i>Potest</i> wants an infinitive beside it.", eliminates: "potest" },
            { say: "English “petition” comes from <i>petere</i>, to seek.", eliminates: "petit" }
          ],
          why: "<i>Pōnit</i>, from <i>pōnō, pōnere</i>: “puts, places”. The book lands <i>in mēnsā</i>, “on the table”." },
        { id: "c27-words-13", type: "choice", shuffle: true,
          prompt: "Which word means “to approve” and “to test”?",
          options: forms(["probāre", "prohibēre", "parāre", "putāre"]), answer: "probāre",
          whyNot: {
            "prohibēre": "<i>Prohibēre</i> is “to keep back, to prevent”.",
            "parāre": "<i>Parāre</i> is “to prepare”.",
            "putāre": "<i>Putāre</i> is “to think”."
          },
          clues: [
            { say: "English “prohibit” comes from <i>prohibēre</i>.", eliminates: "prohibēre" },
            { say: "English “prepare” comes from <i>parāre</i>.", eliminates: "parāre" }
          ],
          why: "<i>Probō, probāre, probāvī, probātum</i>, first conjugation: “to approve, recommend; to test”. English “prove”." },
        { id: "c27-words-14", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher <u>approves</u> the plan.”" + WORD_PROMPT,
          words: [n("Magister", "nom", "magister"), n("cōnsilium", "acc", "cōnsilium"), T(P(v("probat", "probō", "approves"), "."))],
          translation: "The teacher <b>approves</b> the plan.",
          options: forms(["probat", "prohibet", "parat", "putat"]), answer: "probat",
          whyNot: {
            "prohibet": "<i>Prohibet</i> is “keeps back, prevents”.",
            "parat": "<i>Parat</i> is “prepares”.",
            "putat": "<i>Putat</i> is “thinks”."
          },
          clues: [
            { say: "To “prohibit” a plan is not to approve it.", eliminates: "prohibet" },
            { say: "<i>Putat</i> is “thinks”.", eliminates: "putat" }
          ],
          why: "<i>Probat</i>, from <i>probō, probāre</i>: “approves”. The teacher finds the plan good." }
      ]
    },
    /* ============================ FILE 11 ============================ */
    {
      id: "c27-final", n: 11, title: "Final Files: Chapter 27", notebook: "c27-irregular",
      blurb: "The chapter, mixed.",
      briefing: [
        { mood: "wave",
          say: "The last file of chapter 27, Detective: the six in <b>-limus</b>, the ones in <b>-rimus</b>, the odd five, <i>plūs</i> and the new words." },
        { mood: "point",
          say: "First ask which plain word a form belongs to: <i>melior</i> to <i>bonus</i>, <i>peior</i> to <i>malus</i>, <i>minor</i> to <i>parvus</i>. Then read its ending." },
        { mood: "think", show: "recap",
          say: "<i>Plūs</i> in the singular is a noun and takes a <b>genitive</b>: <i>plūs pecūniae</i>. In the plural it agrees: <i>plūrēs librī</i>." },
        { mood: "point", point: "notebook",
          say: "<i>Similis</i> and <i>dissimilis</i> take a dative or a genitive. A comparative takes <i>quam</i> or an ablative. See your <b>Notebook</b>." },
        { mood: "search",
          say: "Let’s close the chapter." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "facillimus, pulcherrimus: -limus, -rimus" },
          { k: "nom", text: "bonus, melior, optimus; malus, peior, pessimus" },
          { k: "nom", text: "magnus, maior, maximus; parvus, minor, minimus" },
          { k: "whole", text: "plūs pecūniae: more money, with a genitive" },
          { k: "dat", text: "similis patrī or patris: like his father" }
        ]
      },
      questions: [
        { id: "c27-final-1", type: "choice", shuffle: true,
          prompt: DEGREE("gracilis"),
          options: degrees(), answer: "pos",
          whyNot: {
            comp: "The comparative is <i>gracilior</i>, with <b>-ior</b>.",
            sup: "The superlative is <i>gracillimus</i>, with <b>-limus</b>.",
            none: "<i>Gracilis</i> is an adjective: “slender, thin”."
          },
          clues: [
            { say: "No <b>-ior</b> stands at its end.", eliminates: "comp" },
            { say: "No <b>-limus</b> stands at its end.", eliminates: "sup" }
          ],
          why: "<i>Gracilis</i> is the plain word, the positive degree: “slender”. Then come <i>gracilior</i> and <i>gracillimus</i>." },
        { id: "c27-final-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailors seek the <u>swiftest</u> ship.”" + GAP_PROMPT,
          words: [n("Nautae", "nom", "nauta"), n("nāvem", "acc", "nāvis"), T(dgq("celerrimam", "acc", "celer", "nāvem")), P(v("quaerunt", "quaerō", "seek"), ".")],
          translation: "The sailors seek the <b>swiftest</b> ship.",
          options: forms(["celerrimam", "celeriōrem", "celerem", "celerrima"]), answer: "celerrimam",
          whyNot: {
            "celeriōrem": "<i>Celeriōrem</i> is the comparative: “a swifter ship”.",
            "celerem": "<i>Celerem</i> is the plain word: “a swift ship”.",
            "celerrima": "<i>Celerrima</i> is nominative. The gap describes <i>nāvem</i>, the object."
          },
          clues: [
            { say: "“Swiftest” is the highest degree.", eliminates: "celerem" },
            { say: "<i>Nāvem</i> is the object.", eliminates: "celerrima" }
          ],
          why: "An adjective in <b>-er</b> takes <b>-rimus</b> on the masculine: <i>celerrimus</i>. Here <i>celerrimam</i>, like <i>nāvem</i>." },
        { id: "c27-final-3", type: "choice", shuffle: true,
          prompt: LATIN("the worst storm"),
          options: forms(["tempestās pessima", "tempestās peior", "tempestās mala", "tempestās minima"]), answer: "tempestās pessima",
          whyNot: {
            "tempestās peior": "<i>Tempestās peior</i> is “a worse storm”: the comparative.",
            "tempestās mala": "<i>Tempestās mala</i> is “a bad storm”: the plain word.",
            "tempestās minima": "<i>Tempestās minima</i> is “the smallest storm”."
          },
          clues: [
            { say: "“Worst” is the highest degree of “bad”.", eliminates: "tempestās mala" },
            { say: "<i>Minima</i> belongs to <i>parvus</i>, small.", eliminates: "tempestās minima" }
          ],
          why: "<i>Malus</i>, <i>peior</i>, <i>pessimus</i>: bad, worse, worst. So <i>tempestās pessima</i>, “the worst storm”." },
        { id: "c27-final-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The sea is <u>larger</u> than the river.”" + GAP_PROMPT,
          words: [n("Mare", "nom", "mare"), v("est", "sum", "is"), T(dgq("maius", "nom", "magnus", "Mare", "large")), QUAM(), P(AQ(n("flūmen", "nom", "flūmen")), ".")],
          translation: "The sea is <b>larger</b> than the river.",
          options: forms(["maius", "maior", "maximum", "magnum"]), answer: "maius",
          whyNot: {
            "maior": "<i>Maior</i> is masculine and feminine. <i>Mare</i> is neuter.",
            "maximum": "<i>Maximum</i> is the superlative: “the largest”.",
            "magnum": "<i>Magnum</i> is the plain word: “large”."
          },
          clues: [
            { say: "<i>Mare</i> is neuter.", eliminates: "maior" },
            { say: "<i>Quam</i>, “than”, follows a comparative.", eliminates: "magnum" }
          ],
          why: "The neuter of <i>maior</i> is <i>maius</i>, like <i>fortius</i>. After <i>quam</i>, <i>flūmen</i> is nominative, like <i>mare</i>." },
        { id: "c27-final-5", type: "choice", shuffle: true,
          prompt: "<i>Parvus</i>, <i>minor</i>: which superlative completes the three?",
          options: forms(["minimus", "pessimus", "minus", "maximus"]), answer: "minimus",
          whyNot: {
            "pessimus": "<i>Pessimus</i> belongs to <i>malus</i>: bad, worse, worst.",
            "minus": "<i>Minus</i> is the neuter of <i>minor</i>: still a comparative.",
            "maximus": "<i>Maximus</i> belongs to <i>magnus</i>: large, larger, largest."
          },
          clues: [
            { say: "A superlative here ends in <b>-imus</b>.", eliminates: "minus" },
            { say: "English “maximum” is the largest, not the smallest.", eliminates: "maximus" }
          ],
          why: "<i>Parvus</i>, <i>minor</i>, <i>minimus</i>: small, smaller, smallest. English kept “minor” and “minimum”." },
        { id: "c27-final-6", type: "sentence", shuffle: true, prompt: DEG_PROMPT,
          words: [n("Pater", "nom", "pater"), n("cōnsilium", "acc", "cōnsilium"), T(dgq("optimum", "acc", "bonus", "cōnsilium")), P(v("habet", "habeō", "has"), ".")],
          translation: "The father has the <b>best</b> plan.",
          options: degrees(), answer: "sup",
          whyNot: {
            pos: "The positive is the plain word: <i>bonum</i>, good.",
            comp: "The comparative is <i>melius</i>, better.",
            none: "<i>Optimum</i> describes <i>cōnsilium</i>: it is an adjective."
          },
          clues: [
            { say: "It agrees with <i>cōnsilium</i>: an adjective.", eliminates: "none" },
            { say: "The plain word is <i>bonus</i>.", eliminates: "pos" }
          ],
          why: "<i>Bonus</i>, <i>melior</i>, <i>optimus</i>: <i>optimum</i> is the superlative, “best”. English kept “optimum”." },
        { id: "c27-final-7", type: "choice", shuffle: true,
          prompt: DEGREE("animus"),
          options: degrees(), answer: "none",
          whyNot: {
            pos: "A positive is a plain adjective. <i>Animus</i> is a noun: “soul, spirit”.",
            comp: "A comparative ends in <b>-ior</b> or <b>-ius</b>.",
            sup: "<i>Optimus</i> and <i>minimus</i> end so, but <i>animus</i> is a noun: “soul, spirit”."
          },
          clues: [
            { say: "No <b>-ior</b> here.", eliminates: "comp" },
            { say: "Not every word in <b>-imus</b> is a superlative.", eliminates: "sup" }
          ],
          why: "<i>Animus</i>, <i>animī</i>, is a noun: “soul, spirit, mind”. It only looks like <i>optimus</i> and <i>minimus</i>." },
        { id: "c27-final-8", type: "choice", shuffle: true, gap: true,
          prompt: "“He has more <u>courage</u> than money.”" + GAP_PROMPT,
          words: [PLUS("Plūs", "acc"), T(wh("virtūtis", "virtūs")), QUAM(), AQ(wh("pecūniae", "pecūnia")), P(v("habet", "habeō", "he has"), ".")],
          translation: "He has more <b>courage</b> than money.",
          options: forms(["virtūtis", "virtūtem", "virtūs", "virtūte"]), answer: "virtūtis",
          whyNot: {
            "virtūtem": "<i>Plūs</i> is the object already. What there is more of stands in the genitive.",
            "virtūs": "<i>Virtūs</i> is nominative. Beside <i>plūs</i> stands a genitive: “more of courage”.",
            "virtūte": "<i>Virtūte</i> is ablative. Beside <i>plūs</i> stands a genitive."
          },
          clues: [
            { say: "<i>Plūs</i> in the singular is a noun: “more of …”.", eliminates: "virtūtem" },
            { say: "<i>Pecūniae</i>, after <i>quam</i>, shows the case.", eliminates: "virtūte" }
          ],
          why: "<i>Plūs</i> takes a genitive of the whole: <i>plūs virtūtis</i>, “more courage”. After <i>quam</i>, <i>pecūniae</i> keeps that case." },
        { id: "c27-final-9", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [pr("Nihil", "nom", "nihil", "nothing"), v("est", "sum", "is"), dg("ūtilius", "nom", "ūtilis", "more useful", "Nihil"), T(P(cf("amīcitiā", "amīcitia"), "."))],
          translation: "Nothing is more useful <b>than friendship</b>.",
          options: opts(["compar", "means", "time", "agent"]), answer: "compar",
          whyNot: {
            means: "No tool is used. Friendship is what everything is weighed against.",
            time: "Friendship is no time.",
            agent: "An agent needs <i>ā</i> and a passive verb."
          },
          clues: [
            { say: "The verb is <i>est</i>, no passive.", eliminates: "agent" },
            { say: "<i>Ūtilius</i> is a comparative, and there is no <i>quam</i>.", eliminates: "means" }
          ],
          why: "A comparative, no <i>quam</i>, an ablative: <i>ūtilius amīcitiā</i>, “more useful than friendship”. The ablative of comparison." },
        { id: "c27-final-10", type: "choice", shuffle: true, gap: true,
          prompt: "“She gives as <u>many</u> gifts as possible.”" + GAP_PROMPT,
          words: [QUAMP("Quam"), T(dgq("plūrima", "acc", "multus", "dōna", "many")), n("dōna", "acc", "dōnum"), P(v("dat", "dō", "she gives"), ".")],
          translation: "She gives as <b>many</b> gifts as possible.",
          options: forms(["plūrima", "plūra", "multa", "plūrimōs"]), answer: "plūrima",
          whyNot: {
            "plūra": "<i>Plūra</i> is the comparative: “more gifts”. It stands before <i>quam</i>, “than”.",
            "multa": "<i>Quam multa</i> would be “how many”. “As … as possible” needs the superlative.",
            "plūrimōs": "<i>Plūrimōs</i> is masculine. <i>Dōna</i> is neuter."
          },
          clues: [
            { say: "“As … as possible” needs the superlative.", eliminates: "multa" },
            { say: "<i>Dōna</i> is neuter plural.", eliminates: "plūrimōs" }
          ],
          why: "<i>Quam</i> before a superlative: <i>quam plūrima dōna</i>, “as many gifts as possible”. <i>Plūrima</i> is neuter plural, like <i>dōna</i>." },
        { id: "c27-final-11", type: "choice", shuffle: true, gap: true,
          prompt: "“This road is unlike <u>that one</u>.”" + GAP_PROMPT,
          words: [A(pr("Haec", "nom", "hic", "this"), "via"), n("via", "nom", "via"), v("est", "sum", "is"), dg("dissimilis", "nom", "dissimilis", "unlike", "via"), T(P(WITH(pr("illī", "dat", "ille", "that one"), "dissimilis"), "."))],
          translation: "This road is unlike <b>that one</b>.",
          options: forms(["illī", "illa", "illam", "illā"]), answer: "illī",
          whyNot: {
            "illa": "<i>Illa</i>, with a short <b>a</b>, is nominative, the subject’s case.",
            "illam": "<i>Illam</i> is accusative, an object’s case. <i>Dissimilis</i> is an adjective.",
            "illā": "<i>Illā</i>, with a long <b>ā</b>, is ablative. <i>Dissimilis</i> takes a dative or a genitive."
          },
          clues: [
            { say: "<i>Dissimilis</i> takes no ablative.", eliminates: "illā" },
            { say: "An adjective has no object.", eliminates: "illam" }
          ],
          why: "<i>Dissimilis</i> takes a dative or a genitive. Of these cards only <i>illī</i>, the dative, fits: “unlike that one”." },
        { id: "c27-final-12", type: "choice", shuffle: true,
          prompt: SUPEND("dīligēns, (gen.) dīligentis"),
          options: endings(), answer: "issimus",
          whyNot: {
            limus: "<b>-limus</b> belongs to six in <b>-lis</b>, like <i>facilis</i>.",
            rimus: "<b>-rimus</b> stands on a masculine in <b>-er</b>, like <i>pulcher</i>.",
            ior: "<b>-ior</b> makes the comparative: <i>dīligentior</i>, more careful."
          },
          clues: [
            { say: "<b>-ior</b> says “more”, not “most”.", eliminates: "ior" },
            { say: "<i>Dīligēns</i> does not end in <b>-er</b>.", eliminates: "rimus" }
          ],
          why: "Most adjectives keep the rule: the base <i>dīligent-</i> and <b>-issimus</b> make <i>dīligentissimus</i>, “most careful”." },
        { id: "c27-final-13", type: "choice", shuffle: true, gap: true,
          prompt: "“We praise the <u>careful</u> girls.”" + GAP_PROMPT,
          words: [n("Puellās", "acc", "puella"), T(dgq("dīligentēs", "acc", "dīligēns", "Puellās")), P(v("laudāmus", "laudō", "we praise"), ".")],
          translation: "We praise the <b>careful</b> girls.",
          options: forms(["dīligentēs", "dīligēns", "dīligentem", "dīligentium"]), answer: "dīligentēs",
          whyNot: {
            "dīligēns": "<i>Dīligēns</i> is nominative singular. <i>Puellās</i> is accusative plural.",
            "dīligentem": "<i>Dīligentem</i> is singular. <i>Puellās</i> is plural.",
            "dīligentium": "<i>Dīligentium</i> is genitive plural: “of the careful ones”."
          },
          clues: [
            { say: "<i>Puellās</i> is plural.", eliminates: "dīligentem" },
            { say: "<i>Puellās</i> is the object.", eliminates: "dīligēns" }
          ],
          why: "<i>Dīligēns</i> declines like <i>potēns</i>: <i>dīligentēs</i>, accusative plural, like <i>puellās</i>." },
        { id: "c27-final-14", type: "choice", shuffle: true, gap: true,
          prompt: "“Books give <u>delight</u> to the boys.”" + GAP_PROMPT,
          words: [n("Librī", "nom", "liber"), n("puerīs", "dat", "puer"), T(n("dēlectātiōnem", "acc", "dēlectātiō")), P(v("dant", "dō", "give"), ".")],
          translation: "Books give <b>delight</b> to the boys.",
          options: forms(["dēlectātiōnem", "dēlectātiō", "dēlectātiōnis", "dēlectātiōne"]), answer: "dēlectātiōnem",
          whyNot: {
            "dēlectātiō": "<i>Dēlectātiō</i> is nominative. The subject is <i>librī</i>.",
            "dēlectātiōnis": "<i>Dēlectātiōnis</i> is genitive: “of delight”.",
            "dēlectātiōne": "<i>Dēlectātiōne</i> is ablative: “by delight”."
          },
          clues: [
            { say: "The delight is what the books give.", eliminates: "dēlectātiō" },
            { say: "No “of” in the English.", eliminates: "dēlectātiōnis" }
          ],
          why: "<i>Dēlectātiō</i>, <i>dēlectātiōnis</i>, feminine, third declension: the object is <i>dēlectātiōnem</i>." }
      ]
    },
  ];

  /* ------------------------------------------------------------------ export */
  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["27"] = {
    chapter: 27,
    grade: 8,
    title: "Good, better, best: <i>bonus, melior, optimus</i>",
    bookTitle: "Irregular Comparison of Adjectives",
    jobs: JOBS,
    method: [
      { title: "Know the five", text: "Good, great, bad, small and many change the whole word: melior, maior, peior, minor, plūs." },
      { title: "Mind the ending", text: "Six in -lis take -limus: facillimus. A masculine in -er takes -rimus: pulcherrimus." },
      { title: "Watch plūs", text: "Singular plūs is a noun with a genitive: plūs pecūniae, more money. The plural plūrēs is an adjective." }
    ],
    wordList: {
      intro: "Every Latin word of chapter 27, and every older word that the sentences and questions of these case files use, with its full dictionary entry.",
      groups: [
        { title: "Chapter 27: nouns", items: [
          { la: "dēlectātiō, dēlectātiōnis", note: "f.", en: "delight, pleasure, enjoyment" },
          { la: "nepōs, nepōtis", note: "m.", en: "grandson, descendant" },
          { la: "sōl, sōlis", note: "m.", en: "sun" },
          { la: "maiōrēs, maiōrum", note: "m.", en: "ancestors" },
          { la: "superī, superōrum", note: "m.", en: "the gods" }
        ] },
        { title: "Chapter 27: describing words (adjectives)", items: [
          { la: "dīligēns, (gen.) dīligentis", en: "diligent, careful" },
          { la: "dissimilis, dissimile", en: "unlike, different" },
          { la: "gracilis, gracile", en: "slender, thin" },
          { la: "humilis, humile", en: "lowly, humble" },
          { la: "maior, maius", en: "greater, older" },
          { la: "prīmus, prīma, prīmum", en: "first, foremost, chief, principal" },
          { la: "quot", en: "how many, as many as" },
          { la: "similis, simile (+ gen. or dat.)", en: "similar (to), like, resembling" },
          { la: "superus, supera, superum", en: "above, upper" },
          { la: "ūtilis, ūtile", en: "useful, advantageous" }
        ] },
        { title: "Chapter 27: verbs (principal parts)", items: [
          { la: "pōnō, pōnere, posuī, positum", en: "to put, to place, to set" },
          { la: "probō, probāre, probāvī, probātum", en: "to approve, to recommend; to test" }
        ] },
        { title: "Older nouns (first declension)", items: [
          { la: "amīcitia, amīcitiae", note: "f.", en: "friendship" },
          { la: "aqua, aquae", note: "f.", en: "water" },
          { la: "cēna, cēnae", note: "f.", en: "dinner" },
          { la: "fābula, fābulae", note: "f.", en: "story, tale; play" },
          { la: "fēmina, fēminae", note: "f.", en: "woman" },
          { la: "fīlia, fīliae", note: "f.", en: "daughter" },
          { la: "glōria, glōriae", note: "f.", en: "fame, glory" },
          { la: "īnsula, īnsulae", note: "f.", en: "island" },
          { la: "mēnsa, mēnsae", note: "f.", en: "table; dining; dish, course" },
          { la: "nauta, nautae", note: "m.", en: "sailor" },
          { la: "pecūnia, pecūniae", note: "f.", en: "money" },
          { la: "puella, puellae", note: "f.", en: "girl" },
          { la: "rosa, rosae", note: "f.", en: "rose" },
          { la: "terra, terrae", note: "f.", en: "earth, ground, land, country" },
          { la: "via, viae", note: "f.", en: "way, road, street" }
        ] },
        { title: "Older nouns (second declension)", items: [
          { la: "amīcus, amīcī (m.), and amīca, amīcae (f.)", en: "friend" },
          { la: "animus, animī", note: "m.", en: "soul, spirit, mind" },
          { la: "bellum, bellī", note: "n.", en: "war" },
          { la: "cōnsilium, cōnsiliī", note: "n.", en: "plan, purpose, counsel, advice, judgment, wisdom" },
          { la: "dōnum, dōnī", note: "n.", en: "gift, present" },
          { la: "equus, equī", note: "m.", en: "horse" },
          { la: "factum, factī", note: "n.", en: "deed, act, achievement" },
          { la: "fīlius, fīliī", note: "m.", en: "son" },
          { la: "liber, librī", note: "m.", en: "book (not <i>līber</i>, “free”)" },
          { la: "locus, locī", note: "m.", en: "place; passage in literature" },
          { la: "magister, magistrī (m.); magistra, magistrae (f.)", en: "teacher" },
          { la: "perīculum, perīculī", note: "n.", en: "danger, risk" },
          { la: "populus, populī", note: "m.", en: "the people, a people, a nation" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" },
          { la: "somnus, somnī", note: "m.", en: "sleep" },
          { la: "verbum, verbī", note: "n.", en: "word" },
          { la: "vir, virī", note: "m.", en: "man, hero" }
        ] },
        { title: "Older nouns (third declension)", items: [
          { la: "carmen, carminis", note: "n.", en: "song, poem" },
          { la: "cīvis, cīvis", note: "m./f.", en: "citizen" },
          { la: "dux, ducis", note: "m.", en: "leader, guide; commander, general" },
          { la: "flūmen, flūminis", note: "n.", en: "river" },
          { la: "frāter, frātris", note: "m.", en: "brother" },
          { la: "labor, labōris", note: "m.", en: "labor, work, toil; a work, production" },
          { la: "lūx, lūcis", note: "f.", en: "light" },
          { la: "mare, maris", note: "n.", en: "sea" },
          { la: "māter, mātris", note: "f.", en: "mother" },
          { la: "mīles, mīlitis", note: "m.", en: "soldier" },
          { la: "nāvis, nāvis", note: "f.", en: "ship, boat" },
          { la: "pater, patris", note: "m.", en: "father" },
          { la: "pāx, pācis", note: "f.", en: "peace" },
          { la: "ratiō, ratiōnis", note: "f.", en: "reckoning, account; reason, judgment, consideration; system; manner, method" },
          { la: "rēx, rēgis", note: "m.", en: "king" },
          { la: "soror, sorōris", note: "f.", en: "sister" },
          { la: "tempestās, tempestātis", note: "f.", en: "period of time, season; weather, storm" },
          { la: "tempus, temporis", note: "n.", en: "time; occasion, opportunity" },
          { la: "urbs, urbis", note: "f.", en: "city" },
          { la: "virtūs, virtūtis", note: "f.", en: "manliness, courage; excellence, character, worth, virtue" }
        ] },
        { title: "Older nouns (fifth declension)", items: [
          { la: "diēs, diēī", note: "m.", en: "day" }
        ] },
        { title: "Older nouns (not declined)", items: [
          { la: "nihil", note: "n.", en: "nothing" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "ācer, ācris, ācre", en: "sharp, keen, eager; severe, fierce" },
          { la: "acerbus, acerba, acerbum", en: "harsh, bitter, grievous" },
          { la: "aequus, aequa, aequum", en: "level, even; calm; equal, just; favorable" },
          { la: "asper, aspera, asperum", en: "rough, harsh" },
          { la: "bonus, bona, bonum", en: "good, kind" },
          { la: "brevis, breve", en: "short, small, brief" },
          { la: "celer, celeris, celere", en: "swift, quick, rapid" },
          { la: "difficilis, difficile", en: "hard, difficult, troublesome" },
          { la: "facilis, facile", en: "easy, agreeable" },
          { la: "fēlīx, (gen.) fēlīcis", en: "lucky, fortunate, happy" },
          { la: "fidēlis, fidēle", en: "faithful, loyal" },
          { la: "fortis, forte", en: "strong, brave" },
          { la: "iūcundus, iūcunda, iūcundum", en: "pleasant, delightful, agreeable, pleasing" },
          { la: "līber, lībera, līberum", en: "free" },
          { la: "longus, longa, longum", en: "long" },
          { la: "magnus, magna, magnum", en: "large, great; important" },
          { la: "malus, mala, malum", en: "bad, wicked, evil" },
          { la: "meus, mea, meum", en: "my" },
          { la: "miser, misera, miserum", en: "wretched, miserable, unfortunate" },
          { la: "multus, multa, multum", en: "much, many (<i>multa</i>: many things, much)" },
          { la: "omnis, omne", en: "every, all" },
          { la: "parvus, parva, parvum", en: "small, little" },
          { la: "potēns, (gen.) potentis", en: "able, powerful, mighty, strong" },
          { la: "pulcher, pulchra, pulchrum", en: "beautiful, handsome; fine" },
          { la: "sapiēns, (gen.) sapientis", en: "(as adj.) wise, judicious; (as noun) a wise man/woman, philosopher" },
          { la: "sōlus, sōla, sōlum", en: "alone, only; the only (<i>sōlīus</i>, <i>sōlī</i>)" },
          { la: "superbus, superba, superbum", en: "arrogant, overbearing, haughty, proud" }
        ] },
        { title: "Older pronouns", items: [
          { la: "ego, meī", en: "I (<i>mē</i>, me; more than one: <i>nōs</i>, we)" },
          { la: "hic, haec, hoc", en: "this; the latter; he, she, it, they" },
          { la: "ille, illa, illud", en: "that; the former; the famous; he, she, it, they (“of that”: <i>illīus</i>; “to that”: <i>illī</i>)" },
          { la: "ipse, ipsa, ipsum", en: "myself, yourself, himself, herself, itself; the very, the actual (<i>ipsīus</i>, <i>ipsī</i>)" },
          { la: "quis? quid?", en: "who? whose? whom? what? which?" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "audiō, audīre, audīvī, audītum", en: "to hear, to listen to" },
          { la: "cupiō, cupere, cupīvī, cupītum", en: "to desire, to wish, to long for" },
          { la: "dēlectō, dēlectāre, dēlectāvī, dēlectātum", en: "to delight, to charm, to please" },
          { la: "dō, dare, dedī, datum", en: "to give, to offer" },
          { la: "habeō, habēre, habuī, habitum", en: "to have, to hold, to possess; to consider, to regard" },
          { la: "inveniō, invenīre, invēnī, inventum", en: "to come upon, to find, to discover" },
          { la: "laudō, laudāre, laudāvī, laudātum", en: "to praise" },
          { la: "legō, legere, lēgī, lēctum", en: "to pick out, to choose, to read" },
          { la: "nārrō, nārrāre, nārrāvī, nārrātum", en: "to tell, to report, to narrate" },
          { la: "parō, parāre, parāvī, parātum", en: "to prepare, to provide; to get, to obtain" },
          { la: "petō, petere, petīvī, petītum", en: "to seek, to aim at, to beg, to beseech, to ask" },
          { la: "possum, posse, potuī", en: "to be able, can, could, to have power" },
          { la: "praepōnō, praepōnere, praeposuī, praepositum", en: "to put before, to prefer" },
          { la: "prohibeō, prohibēre, prohibuī, prohibitum", en: "to keep (back), to prevent, to hinder, to restrain, to prohibit" },
          { la: "putō, putāre, putāvī, putātum", en: "to reckon, to suppose, to judge, to think, to imagine" },
          { la: "quaerō, quaerere, quaesīvī, quaesītum", en: "to seek, to strive for, to look for; to ask, to inquire, to inquire into" },
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist" },
          { la: "timeō, timēre, timuī", en: "to fear, to be afraid (of)" },
          { la: "veniō, venīre, vēnī, ventum", en: "to come, to arrive" },
          { la: "vīvō, vīvere, vīxī, vīctum", en: "to live" }
        ] },
        { title: "Older little words", items: [
          { la: "ā / ab (+abl.)", en: "from, away from; by (<i>ab</i> before a vowel or h)" },
          { la: "cum", note: "preposition (takes the ablative)", en: "with (on the end of <i>mē</i>, <i>tē</i>, <i>sē</i>, <i>nōbīs</i>, <i>vōbīs</i>: <i>sēcum</i>)" },
          { la: "in", note: "preposition (+ abl.)", en: "in, on" },
          { la: "in", note: "preposition (+ acc.)", en: "into, toward; against" },
          { la: "nunc", en: "now, at present" },
          { la: "quam", en: "(conj. after comparatives) than; (adv. before superlatives) as… as possible" },
          { la: "satis", note: "n.", en: "enough, sufficient, sufficiently" },
          { la: "semper", en: "always" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
