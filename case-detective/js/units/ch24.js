/*!
 * Case Detective: the case files of Wheelock's chapter 24 (8th grade, Latin II), unit "24" (2.27).
 *
 * This file is DATA ONLY. It sets window.CD_UNITS["24"] and has no other effect. The game loads it when an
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
 * CD_UNITS["24"] = {
 *   chapter: 24, grade: 8, title, bookTitle,     // bookTitle: Wheelock's own chapter title
 *   jobs:     one job of the ablative (of: "abl"), the ablative absolute (abs), and one of the dative (of: "dat"),
 *             the dative of agent (dagent), under Wheelock's names. The files also use the ablative's jobs of
 *             chapters 18, 20 and 22 (agent, means, manner, accomp, time, from, where); a casebook that holds
 *             chapter 24 holds those chapters as well.
 *   method:   [{ title, text }] x3,
 *   wordList: { intro, groups: [{ title, items: [{ la, note?, en }] }] },
 *   files: [
 *     c24-abs        1  the ablative absolute with a perfect passive participle: urbe vīsā
 *     c24-same       2  the ablative absolute with a present participle: rēge dīcente
 *     c24-duce       3  the ablative absolute with no participle: Caesare duce, marī asperō
 *     c24-when       4  an ablative absolute said in English as a clause: when, since, although
 *     c24-loose      5  absolute or not: its noun has no other job in the sentence
 *     c24-must       6  the passive periphrastic: -ndus with sum, what has to be done
 *     c24-agent      7  the dative of agent: mihi, by me
 *     c24-was        8  had to, will have to: the tenses and persons of sum beside -ndus
 *     c24-words      9  the chapter's nouns and small words
 *     c24-deeds     10  the chapter's verbs
 *     c24-final     11  the chapter mixed
 *   ]
 * }
 * The passive periphrastic is the Notebook chart c24-periphrastic (laudandus sum, eram, erō).
 *
 * Words: chapters 1 to 24 of the vocabulary file only. Every lemma is a headword of that file letter for letter.
 * Every Latin card and every Latin word of a text is a real form of a word of chapters 1 to 24, macrons as the
 * book prints them. A participle is made by rule from its verb's entry, as in chapter 23; the ablative singular of
 * the present participle is -e (an ablative absolute never has -ī).
 * An ablative absolute's noun has no other job in its sentence: it is never the subject or the object of the main
 * verb. With -ndus and sum the doer is a dative; a verb that takes a dative of its own (dō, dīcō, nārrō, mittō,
 * ostendō, committō) never has a dative beside its -ndus form here, so no dative can be read two ways.
 * Option keys. A Latin card's key is its form, or the words it shows (latin: true). A case card is keyed by its
 * case, a job card by its job; a time card by same, before, after or none.
 * Word: { w, r, lemma, g, t?, after?, tag? } as in data.js; r is its case, or its job key where the job is the
 * point (abs for both words of an ablative absolute, dagent for a dative of agent). A preposition has r: null.
 * A participle: lemma its verb's headword, g the English of this form, tag "describes X".
 * Tags: "subject" (the subject of a passive verb), "passive", "perfect passive", "after ad" (a noun after its
 * preposition), "describes X" (an adjective, a participle, and the second word of an ablative absolute that
 * has no participle: duce in Caesare duce).
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* lemma (the headword of the vocabulary file) -> a short meaning; it never gives the job away. The older words
     say what the units of chapters 9 to 23 say. */
  var LEX = {
    "Carthāgō": "Carthage", "fābula": "story", "imperātor": "general, commander", "imperium": "command, power",
    "perfugium": "refuge, shelter", "servus": "slave", "serva": "slave", "sōlācium": "comfort", "vulnus": "wound",
    "ager": "field", "agricola": "farmer", "amīcus": "friend", "animal": "animal", "aqua": "water", "arx": "citadel",
    "bonus": "good", "Caesar": "Caesar", "caelum": "sky, heaven", "carmen": "song, poem", "casa": "cottage, house",
    "certus": "sure, certain", "Cicerō": "Cicero", "cīvis": "citizen", "clārus": "clear, bright; famous",
    "cōnsilium": "plan", "cōnsul": "consul", "cūra": "care", "diēs": "day", "discipulus": "student",
    "discipula": "student, pupil", "dōnum": "gift", "dux": "leader", "ego": "I", "equus": "horse", "fēmina": "woman",
    "fenestra": "window", "fīlia": "daughter", "fīlius": "son", "flūmen": "river", "frāter": "brother", "hic": "this",
    "ignis": "fire", "ille": "that", "īra": "anger", "pulcher": "beautiful", "suus": "his own, her own, its own, their own", "incertus": "uncertain", "īnsula": "island", "is": "this, that; he, she, it",
    "labor": "labor, work, toil", "liber": "book", "līber": "free", "littera": "letter",
    "litterae": "a letter (a message)", "lītus": "shore", "longus": "long", "magister": "teacher",
    "magnus": "big, great", "manus": "hand", "mare": "sea", "māter": "mother", "medicus": "doctor", "metus": "fear",
    "meus": "my", "mīles": "soldier", "mōns": "mountain", "multus": "much, many", "nauta": "sailor", "nāvis": "ship",
    "nēmō": "no one", "nihil": "nothing", "nōmen": "name", "noster": "our", "novus": "new, strange", "oculus": "eye",
    "omnis": "every, all", "ōrātor": "speaker", "parvus": "small", "pater": "father",
    "patria": "country, fatherland", "pāx": "peace", "perīculum": "danger, risk", "poēta": "poet",
    "populus": "the people, a people", "porta": "gate, entrance", "prīmus": "first", "puella": "girl", "puer": "boy", "rēgīna": "queen",
    "rēs": "thing, matter, affair", "rēx": "king", "Rōma": "Rome", "rosa": "rose", "sacerdōs": "priest", "salvus": "safe, sound",
    "senex": "old man", "signum": "sign, signal", "soror": "sister", "tempestās": "storm", "tempus": "time",
    "terra": "earth, land", "tū": "you (sg.)", "turba": "crowd", "tuus": "your (sg.)", "urbs": "city",
    "verbum": "word", "vēritās": "truth", "via": "road, way", "vir": "man", "asper": "rough, harsh",
    "aequus": "level, calm, just", "amīcitia": "friendship", "officium": "duty, service", "cārus": "dear",
    "fēlīx": "lucky, happy", "fortis": "brave", "hōra": "hour", "hostis": "an enemy", "lībertās": "liberty, freedom",
    "nōs": "we", "vōs": "you (pl.)", "pecūnia": "money", "salūs": "health, safety", "studium": "eagerness, zeal",
    "virtūs": "courage, virtue", "vīta": "life", "sapientia": "wisdom", "glōria": "fame, glory", "lūdus": "game",
    "spēs": "hope", "fidēs": "trust, loyalty, promise", "iūdex": "judge", "senātus": "senate", "beneficium": "kindness"
  };

  /* ------------------------------------------------------------------ words */
  function ext(o, extra) { if (extra) { for (var k in extra) { o[k] = extra[k]; } } return o; }
  /** a noun, an adjective or a pronoun in its case (or, where the job is the point, its job key) */
  function n(form, role, lemma, extra) { return ext({ w: form, r: role, lemma: lemma, g: LEX[lemma] }, extra); }
  /** a verb form with the English of this form in this sentence */
  function v(form, lemma, gloss, extra) { return ext({ w: form, r: "verb", lemma: lemma, g: gloss }, extra); }
  /** a passive verb form: its label says so */
  function pv(form, lemma, gloss) { return v(form, lemma, gloss, { tag: "passive" }); }
  /** a participle beside its noun: r is its case (its noun's), its lemma the verb's headword, its gloss the
      English of this form (“praising”, “praised”, “about to praise”, “to be praised”); its label names its noun */
  function pc(form, role, lemma, gloss, noun) { return { w: form, r: role, lemma: lemma, g: gloss, tag: "describes " + noun }; }
  /** (2.27) the noun or pronoun of an ablative absolute: its job is the pair's */
  function an(form, lemma, extra) { return n(form, "abs", lemma, extra); }
  /** (2.27) the participle of an ablative absolute, beside its noun */
  function ap(form, lemma, gloss, noun) { return pc(form, "abs", lemma, gloss, noun); }
  /** (2.27) the second noun or the adjective of an ablative absolute that has no participle (Caesare duce,
      marī asperō): it says what the first noun is, so its label names that noun as an adjective's does */
  function aw(form, lemma, noun, extra) { return A(n(form, "abs", lemma, extra), noun); }
  /** (2.27) -ndus beside a form of sum: nominative, like the subject it describes */
  function nd(form, lemma, gloss, noun) { return pc(form, "nom", lemma, gloss, noun); }
  /** (2.27) the dative of agent beside -ndus and sum */
  function da(form, lemma, extra) { return n(form, "dagent", lemma, extra); }
  /** a little word with no job of its own: a preposition, an adverb, nōn */
  function x(form, lemma, gloss) { return { w: form, r: null, lemma: lemma, g: gloss }; }
  function AB(form) { return x(form, "ā / ab", "from, away from; by"); }
  function EX(form) { return x(form, "ex", "out of, from"); }   /* the vocabulary file's "ex (or) ē": lemma "ex" */
  function DE(form) { return x(form, "dē", "down from, from; about"); }
  function CUM(form) { return x(form || "cum", "cum", "with"); }
  function IN(form, gloss) { return x(form || "in", "in", gloss || "in, on; into"); }
  function AD(form) { return x(form || "ad", "ad", "to, toward"); }
  function NON() { return x("nōn", "nōn", "not"); }
  function TAMEN() { return x("tamen", "tamen", "nevertheless, still"); }
  /** the subject of a passive verb: it gets the action, so its label does not say “who does it” */
  function S(word) { word.tag = "subject"; return word; }
  /** an adjective: its label names the noun it goes with */
  function A(word, noun) { word.tag = "describes " + noun; return word; }
  /** mark the highlighted target word */
  function T(word) { word.t = true; return word; }
  /** punctuation printed right after the word */
  function P(word, punct) { word.after = punct; return word; }

  /* ------------------------------------------------------------------- jobs */
  var JOBS = {
    abs: { key: "abs", name: "Ablative absolute", abbr: "Abl. absolute", question: "With what going on?",
           job: "a noun and a participle (or a second noun, or an adjective) in the ablative, set apart from the rest of the sentence: when, since or although", tag: "set apart",
           hook: "A noun and a participle, both <b>ablative</b>, with no preposition and no other job: <i>urbe vīsā</i>, “when the city had been seen”. English says <b>when</b>, <b>since</b> or <b>although</b>.", of: "abl" },
    dagent: { key: "dagent", name: "Dative of agent", abbr: "Dat. agent", question: "Who has to do it?",
              job: "the person who has to do it, beside -ndus and a form of sum", tag: "who has to do it",
              hook: "With <b>-ndus</b> and <i>sum</i> the doer is a <b>dative</b>, with no <i>ā</i>: <i>liber mihi legendus est</i>, “the book has to be read by me”: “I have to read the book”.", of: "dat" }
  };
  /* the ablative's jobs of chapters 18, 20 and 22 (js/units/ch18.js, ch20.js, ch22.js), named exactly as there, for the
     cards of a job question */
  var EARLIER = {
    agent: { name: "Ablative of personal agent", question: "By whom?" },
    means: { name: "Ablative of means", question: "By what? With what?" },
    manner: { name: "Ablative of manner", question: "How?" },
    accomp: { name: "Ablative of accompaniment", question: "With whom?" },
    time: { name: "Ablative of time when or within which", question: "When? Within what time?" },
    from: { name: "Ablative of place from which", question: "From where?" },
    where: { name: "Ablative of place where", question: "Where?" }
  };
  /* a dative's older jobs, as cards beside the dative of agent */
  var DATIVE = { dat: { label: "Indirect object", sub: "To or for whom?" } };

  /* ---------------------------------------------------------------- options */
  function opts(keys) {
    return keys.map(function (k) {
      if (JOBS[k]) { return { k: k, label: JOBS[k].name, sub: JOBS[k].question }; }
      if (DATIVE[k]) { return { k: k, label: DATIVE[k].label, sub: DATIVE[k].sub }; }
      return { k: k, label: EARLIER[k].name, sub: EARLIER[k].question };
    });
  }
  function forms(list) { return list.map(function (f) { return { k: f, label: f, latin: true }; }); }
  /* cards in plain words, each with its key: [key, label] (js/units/ch14.js's meanings()) */
  function meanings(list) { return list.map(function (p) { return { k: p[0], label: p[1] }; }); }
  /* a participle's time, counted from the main verb (chapter 23's cards) */
  var TIME = { same: "Same time as the main verb", before: "Before the main verb", after: "After the main verb", none: "It names no time" };
  function times() { return ["same", "before", "after", "none"].map(function (k) { return { k: k, label: TIME[k] }; }); }
  var CASE_PROMPT = "What case is the highlighted word?";
  var JOB_PROMPT = "What job does the highlighted word do?";
  var GAP_PROMPT = " Which form fills the gap?";
  var WORD_PROMPT = " Which word fills the gap?";
  var TIME_PROMPT = "When does the highlighted participle’s action happen?";
  /** an ablative absolute put into an English clause: the cards differ in one thing each */
  function CLAUSE(phrase) { return "Which clause puts <i>" + phrase + "</i> into English here?"; }
  /** -ndus with sum put into English */
  function MUST(phrase) { return "What does <i>" + phrase + "</i> say?"; }

  /* ------------------------------------------------------------------ files */
  var FILES = [
    /* ============================ FILE 1 ============================ */
    {
      id: "c24-abs", n: 1, title: "Set Apart: Urbe Vīsā", notebook: "c24-absolute",
      blurb: "A noun and its participle, both ablative.",
      briefing: [
        { mood: "wave",
          say: "A new construction, Detective: the <b>ablative absolute</b>. <i>Rōmā vīsā, virī gaudēbant</i>: “When Rome had been seen, the men were glad.”" },
        { mood: "point",
          say: "Two words, both <b>ablative</b>: a noun and a participle that agrees with it. Word for word, <i>Rōmā vīsā</i> is “with Rome having been seen”." },
        { mood: "think", show: "recap",
          say: "No preposition ties the pair to the sentence, and commas often set it apart. The perfect participle tells what had <b>already</b> happened." },
        { mood: "search", point: "notebook",
          say: "First find the pair: which noun, which participle, both ablative? Then read the rest. Your <b>Notebook</b> shows each kind of pair." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "abl", text: "Rōmā vīsā: with Rome having been seen" },
          { k: "abl", text: "dōnō datō: with the gift having been given" },
          { k: "abl", text: "litterīs missīs: several, both in -īs" },
          { k: "abl", text: "no preposition; commas set the pair apart" },
          { k: "verb", text: "-tus, -sus: it happened before the main verb" }
        ]
      },
      questions: [
        { id: "c24-abs-1", type: "choice", shuffle: true,
          prompt: "Which pair is an ablative absolute: a noun and a participle, both ablative?",
          options: forms(["urbe vīsā", "urbem vīsam", "urbs vīsa", "urbis vīsae"]), answer: "urbe vīsā",
          whyNot: {
            "urbem vīsam": "<b>-em</b> and <b>-am</b> are accusative: “the city that was seen”, as an object.",
            "urbs vīsa": "<i>Urbs vīsa</i> is nominative: a subject with its participle. The short <b>-a</b> is not ablative.",
            "urbis vīsae": "<b>-is</b> and <b>-ae</b> are genitive here: “of the city that was seen”."
          },
          clues: [
            { say: "A subject form is nominative, not ablative.", eliminates: "urbs vīsa" },
            { say: "<b>-em</b> and <b>-am</b> mark an object.", eliminates: "urbem vīsam" }
          ],
          why: "<i>Urbe</i> and <i>vīsā</i> are both ablative, singular, feminine. Together, word for word: “with the city having been seen”." },
        { id: "c24-abs-2", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [an("Rōmā", "Rōma"), P(T(ap("vīsā", "videō", "having been seen", "Rōmā")), ","), n("virī", "nom", "vir"), P(v("gaudēbant", "gaudeō", "were glad"), ".")],
          translation: "When Rome had been <b>seen</b>, the men were glad.",
          options: meanings([["abl", "Ablative singular"], ["nom", "Nominative singular"], ["acc", "Accusative plural"], ["dat", "Dative singular"]]), answer: "abl",
          whyNot: {
            nom: "The nominative is <i>vīsa</i>, with a short <b>-a</b>. The long <b>-ā</b> is ablative.",
            acc: "A neuter plural <i>vīsa</i> has a short <b>-a</b> too, and no neuter noun stands here.",
            dat: "The dative singular feminine is <i>vīsae</i>."
          },
          clues: [
            { say: "Look at the mark over the last letter: <b>-ā</b>.", eliminates: "nom" },
            { say: "Its noun is <i>Rōmā</i>: one city.", eliminates: "acc" }
          ],
          why: "<b>Vīsā</b> agrees with <i>Rōmā</i>: ablative singular feminine. The pair stands apart: “when Rome had been seen”." },
        { id: "c24-abs-3", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [T(an("Signō", "signum")), P(ap("datō", "dō", "having been given", "Signō"), ","), n("nautae", "nom", "nauta"), P(v("nāvigāvērunt", "nāvigō", "sailed"), ".")],
          translation: "After <b>the signal</b> was given, the sailors sailed.",
          options: opts(["abs", "means", "agent", "time"]), answer: "abs",
          whyNot: {
            means: "A tool helps the subject do the deed. This pair stands apart: it tells what came first.",
            agent: "An agent is a person after <i>ā</i> or <i>ab</i>, beside a passive verb. A signal is a thing.",
            time: "Time when is a time word alone: <i>hōrā</i>, <i>diē</i>. Here the participle sets the time."
          },
          clues: [
            { say: "No <i>ā</i> or <i>ab</i> stands in front, and a signal is no person.", eliminates: "agent" },
            { say: "<i>Signum</i> is no word for a time.", eliminates: "time" }
          ],
          why: "<b>Signō</b> and <i>datō</i> are a pair, both ablative, set apart by the comma: an ablative absolute. “After the signal was given.”" },
        { id: "c24-abs-4", type: "choice", shuffle: true, gap: true,
          prompt: "“After the gift was <u>received</u>, the boy was glad.”" + GAP_PROMPT,
          words: [an("Dōnō", "dōnum"), P(T(ap("acceptō", "accipiō", "having been received", "Dōnō")), ","), n("puer", "nom", "puer"), P(v("gaudēbat", "gaudeō", "was glad"), ".")],
          translation: "After the gift was <b>received</b>, the boy was glad.",
          options: forms(["acceptō", "acceptā", "acceptīs", "acceptum"]), answer: "acceptō",
          whyNot: {
            "acceptā": "<i>Acceptā</i> is ablative, but feminine. <i>Dōnum</i> is neuter: <b>-ō</b>.",
            "acceptīs": "<i>Acceptīs</i> is ablative, but plural. <i>Dōnō</i> is one gift: <b>-ō</b>.",
            "acceptum": "<i>Acceptum</i> is nominative or accusative. Its noun, <i>dōnō</i>, is ablative."
          },
          clues: [
            { say: "<i>Dōnō</i> is ablative: its participle is too.", eliminates: "acceptum" },
            { say: "<i>Dōnum</i> is a neuter word.", eliminates: "acceptā" }
          ],
          why: "The participle agrees with <i>dōnō</i>: ablative singular neuter, <b>-ō</b>. The gift was received first; then he was glad." },
        { id: "c24-abs-5", type: "choice", shuffle: true,
          prompt: "Word for word, what does <i>fābulā nārrātā</i> say?",
          options: meanings([["pass", "with the story having been told"], ["act", "having told the story"], ["now", "with the story telling"], ["about", "with the story about to be told"]]), answer: "pass",
          whyNot: {
            act: "<i>Nārrātā</i> is passive: the story is told. The pair does not say who told it.",
            now: "A story tells nothing. And “-ing” would be <b>-ns</b>, <b>-nte</b>.",
            about: "What is still to come has <b>-nd-</b> or <b>-ūr-</b>. <b>-tā</b> is the perfect participle: done."
          },
          clues: [
            { say: "The perfect participle is passive.", eliminates: "act" },
            { say: "No <b>-nd-</b> here: nothing is still to come.", eliminates: "about" }
          ],
          why: "<i>Nārrātā</i> is the perfect passive participle, ablative like <i>fābulā</i>: “with the story <b>having been told</b>”." },
        { id: "c24-abs-6", type: "sentence", shuffle: true, prompt: TIME_PROMPT,
          words: [an("Fābulā", "fābula"), P(T(ap("nārrātā", "nārrō", "having been told", "Fābulā")), ","), n("omnēs", "nom", "omnis", { g: "all, everyone" }), P(v("rīsērunt", "rīdeō", "laughed"), ".")],
          translation: "When the story had been <b>told</b>, everyone laughed.",
          options: times(), answer: "before",
          whyNot: {
            same: "The same time needs a present participle, with <b>-nt-</b>. <b>-tā</b> is the perfect participle.",
            after: "Later would show <b>-ūr-</b> or <b>-nd-</b>. <b>-tā</b> is the perfect participle.",
            none: "Every participle names a time. It is counted from the main verb: here <i>rīsērunt</i>."
          },
          clues: [
            { say: "No <b>-nt-</b>: it is not going on meanwhile.", eliminates: "same" },
            { say: "A participle always names a time.", eliminates: "none" }
          ],
          why: "<b>-tā</b> is the perfect participle: the telling was over before the main verb, <i>rīsērunt</i>. First the story, then the laughing." },
        { id: "c24-abs-7", type: "choice", shuffle: true, gap: true,
          prompt: "“After the letter was <u>read</u>, the mother was glad.”" + GAP_PROMPT,
          words: [an("Litterīs", "litterae"), P(T(ap("lēctīs", "legō", "having been read", "Litterīs")), ","), n("māter", "nom", "māter"), P(v("gaudēbat", "gaudeō", "was glad"), ".")],
          translation: "After the letter was <b>read</b>, the mother was glad.",
          options: forms(["lēctīs", "lēctā", "lēctae", "lēctās"]), answer: "lēctīs",
          whyNot: {
            "lēctā": "<i>Lēctā</i> is singular. <i>Litterīs</i>, “a letter” that is sent, is a plural word.",
            "lēctae": "<i>Lēctae</i> is nominative plural: a subject form. The pair is ablative.",
            "lēctās": "<i>Lēctās</i> is accusative plural. <i>Litterīs</i> is ablative: <b>-īs</b>."
          },
          clues: [
            { say: "<i>Litterīs</i> is a plural word, though the letter is one.", eliminates: "lēctā" },
            { say: "A subject form does not agree with <b>-īs</b>.", eliminates: "lēctae" }
          ],
          why: "The participle agrees with <i>litterīs</i>: ablative plural feminine. Both words of the pair end in <b>-īs</b>." },
        { id: "c24-abs-8", type: "choice", shuffle: true, gap: true,
          prompt: "“After the <u>words</u> were heard, the king laughed.”" + GAP_PROMPT,
          words: [T(an("Verbīs", "verbum")), P(ap("audītīs", "audiō", "having been heard", "Verbīs"), ","), n("rēx", "nom", "rēx"), P(v("rīsit", "rīdeō", "laughed"), ".")],
          translation: "After the <b>words</b> were heard, the king laughed.",
          options: forms(["Verbīs", "Verba", "Verbō", "Verbōrum"]), answer: "Verbīs",
          whyNot: {
            "Verba": "<i>Verba</i> is nominative or accusative. <i>Audītīs</i> is ablative, so its noun is too.",
            "Verbō": "<i>Verbō</i> is one word. <i>Audītīs</i> is plural: several words were heard.",
            "Verbōrum": "<i>Verbōrum</i> is “of the words”: a genitive cannot pair with <i>audītīs</i>."
          },
          clues: [
            { say: "<i>Audītīs</i> is plural.", eliminates: "Verbō" },
            { say: "<i>Audītīs</i> is ablative, and so is its noun.", eliminates: "Verba" }
          ],
          why: "The noun agrees with <i>audītīs</i>: ablative plural neuter. Noun and participle share one case, one number, one gender." },
        { id: "c24-abs-9", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [an("Pāce", "pāx"), P(ap("factā", "faciō", "having been made", "Pāce"), ","), T(n("mīlitēs", "nom", "mīles")), P(v("discessērunt", "discēdō", "went away"), ".")],
          translation: "After peace was made, <b>the soldiers</b> went away.",
          options: meanings([["nom", "Nominative plural"], ["acc", "Accusative plural"], ["abl", "Ablative plural"], ["gen", "Genitive singular"]]), answer: "nom",
          whyNot: {
            acc: "<i>Mīlitēs</i> can be accusative, but <i>discessērunt</i> takes no object. It needs a subject.",
            abl: "The ablative plural is <i>mīlitibus</i>. The pair set apart is <i>pāce factā</i>.",
            gen: "The genitive singular is <i>mīlitis</i>."
          },
          clues: [
            { say: "The pair set apart is <i>pāce factā</i>, not this word.", eliminates: "abl" },
            { say: "<i>Discessērunt</i>, “went away”, has no object.", eliminates: "acc" }
          ],
          why: "<b>Mīlitēs</b> is the subject of <i>discessērunt</i>. The pair <i>pāce factā</i> stands apart: its noun has no other job in the sentence." },
        { id: "c24-abs-10", type: "choice", shuffle: true,
          prompt: "Which sentence has an ablative absolute?",
          options: forms(["Signō vīsō, nautae vēnērunt.", "Signum vīsum nautās terret.", "Nautae signum vīsum laudant.", "Nautae dē signō vīsō dīcunt."]), answer: "Signō vīsō, nautae vēnērunt.",
          whyNot: {
            "Signum vīsum nautās terret.": "<i>Signum vīsum</i> is the subject of <i>terret</i>: nominative, not ablative.",
            "Nautae signum vīsum laudant.": "<i>Signum vīsum</i> is the object of <i>laudant</i>: accusative.",
            "Nautae dē signō vīsō dīcunt.": "After <i>dē</i> the ablative has a job: “about the signal”. An absolute has no preposition."
          },
          clues: [
            { say: "After a preposition a pair is not set apart.", eliminates: "Nautae dē signō vīsō dīcunt." },
            { say: "The pair must be ablative, not the verb’s object.", eliminates: "Nautae signum vīsum laudant." }
          ],
          why: "<i>Signō vīsō</i>: two ablatives with no preposition, set apart by a comma. “After the signal was seen, the sailors came.”" },
        { id: "c24-abs-11", type: "choice", shuffle: true, gap: true,
          prompt: "“After anger was <u>driven away</u>, the men laughed.”" + GAP_PROMPT,
          words: [an("Īrā", "īra"), P(T(ap("pulsā", "pellō", "having been driven away", "Īrā")), ","), n("virī", "nom", "vir"), P(v("rīsērunt", "rīdeō", "laughed"), ".")],
          translation: "After anger was <b>driven away</b>, the men laughed.",
          options: forms(["pulsā", "pulsa", "pulsō", "pulsam"]), answer: "pulsā",
          whyNot: {
            "pulsa": "<i>Pulsa</i> has a short <b>-a</b>: nominative. The ablative has the long <b>-ā</b>, like <i>īrā</i>.",
            "pulsō": "<i>Pulsō</i> is masculine or neuter. <i>Īra</i> is feminine: <b>-ā</b>.",
            "pulsam": "<i>Pulsam</i> is accusative. <i>Īrā</i>, with its long <b>-ā</b>, is ablative."
          },
          clues: [
            { say: "<i>Īra</i> is a feminine word.", eliminates: "pulsō" },
            { say: "<i>Īrā</i> has a long <b>-ā</b>: no object form.", eliminates: "pulsam" }
          ],
          why: "The participle agrees with <i>īrā</i>: ablative singular feminine, both with a long <b>-ā</b>. <i>Pulsum</i> is the fourth part of <i>pellō</i>." },
        { id: "c24-abs-12", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [T(an("Hīs", "hic", { g: "these (things)" })), P(ap("audītīs", "audiō", "having been heard", "Hīs"), ","), n("puerī", "nom", "puer"), P(v("vēnērunt", "veniō", "came"), ".")],
          translation: "After <b>these things</b> were heard, the boys came.",
          options: meanings([["abl", "Ablative plural"], ["dat", "Dative plural"], ["nom", "Nominative plural"], ["acc", "Accusative plural"]]), answer: "abl",
          whyNot: {
            dat: "<i>Hīs</i> can be dative, but nothing here is given “to these”. Beside <i>audītīs</i> it is ablative.",
            nom: "The nominative plural is <i>hī</i>, <i>hae</i> or <i>haec</i>.",
            acc: "The accusative plural is <i>hōs</i>, <i>hās</i> or <i>haec</i>."
          },
          clues: [
            { say: "The subject form for several is <i>hī</i>, <i>hae</i> or <i>haec</i>.", eliminates: "nom" },
            { say: "Object forms: <i>hōs</i>, <i>hās</i>, <i>haec</i>.", eliminates: "acc" }
          ],
          why: "<b>Hīs</b>, “these things”, is dative or ablative in form. Beside <i>audītīs</i> and set apart by the comma, it is ablative." },
        { id: "c24-abs-13", type: "choice", shuffle: true,
          prompt: "Which is Latin for “After the book was read, the boy went away”?",
          options: forms(["Librō lēctō, puer discessit.", "Liber lēctus, puer discessit.", "Librī lēctī, puer discessit.", "Librō lēctā, puer discessit."]), answer: "Librō lēctō, puer discessit.",
          whyNot: {
            "Liber lēctus, puer discessit.": "<i>Liber lēctus</i> is nominative. The pair that stands apart is ablative.",
            "Librī lēctī, puer discessit.": "<i>Librī lēctī</i> is “of the book”, or several books as a subject. One book, ablative: <b>-ō</b>.",
            "Librō lēctā, puer discessit.": "<i>Liber</i> is masculine: its participle ends in <b>-ō</b>, not <b>-ā</b>."
          },
          clues: [
            { say: "The pair is not the subject: no nominative.", eliminates: "Liber lēctus, puer discessit." },
            { say: "<i>Liber</i> is a masculine word.", eliminates: "Librō lēctā, puer discessit." }
          ],
          why: "<i>Librō lēctō</i>: noun and participle, both ablative singular masculine. The boy, <i>puer</i>, is the subject of <i>discessit</i>." }
      ]
    },
    /* ============================ FILE 2 ============================ */
    {
      id: "c24-same", n: 2, title: "Meanwhile: Patre Nārrante", notebook: "c24-absolute",
      blurb: "The present participle in the pair: at the same time.",
      briefing: [
        { mood: "wave",
          say: "The pair can hold a <b>present</b> participle too. <i>Patre fābulam nārrante, rīsimus</i>: “While father was telling a story, we laughed.”" },
        { mood: "point",
          say: "The ablative singular of <b>-ns</b> ends in <b>-nte</b>: <i>nārrāns</i>, <i>nārrante</i>. Several: <b>-ntibus</b>, as in <i>puerīs rīdentibus</i>." },
        { mood: "think", show: "recap",
          say: "Now both things happen at the <b>same time</b>, and the pair’s noun is the doer: father tells. Word for word: “with father telling a story”." },
        { mood: "search",
          say: "English says “while” or “as”. Is the main verb past? Then “was telling”. Is it present? Then “is telling”." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "abl", text: "patre nārrante: with father telling" },
          { k: "abl", text: "-ns, -nte: one; -ntibus: several" },
          { k: "verb", text: "-nt-: the same time as the main verb" },
          { k: "nom", text: "the pair’s noun is the doer: father tells" },
          { k: "acc", text: "fābulam: the participle keeps its object" }
        ]
      },
      questions: [
        { id: "c24-same-1", type: "choice", shuffle: true,
          prompt: "Which pair is an ablative absolute with a present participle?",
          options: forms(["patre nārrante", "pater nārrāns", "patrem nārrantem", "fābulā nārrātā"]), answer: "patre nārrante",
          whyNot: {
            "pater nārrāns": "<i>Pater nārrāns</i> is nominative: a subject, “father, telling”. The pair is ablative.",
            "patrem nārrantem": "<b>-em</b> and <b>-ntem</b> are accusative: an object, not a pair set apart.",
            "fābulā nārrātā": "An ablative absolute, but <i>nārrātā</i> is the perfect participle. The present has <b>-nt-</b>."
          },
          clues: [
            { say: "The present participle shows <b>-nt-</b>.", eliminates: "fābulā nārrātā" },
            { say: "<b>-ns</b> alone is a subject form.", eliminates: "pater nārrāns" }
          ],
          why: "<i>Patre</i> and <i>nārrante</i> are both ablative singular. <b>-nt-</b> marks the present participle: “with father telling”." },
        { id: "c24-same-2", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [an("Rēge", "rēx"), P(T(ap("dīcente", "dīcō", "speaking", "Rēge")), ","), n("nēmō", "nom", "nēmō"), P(v("rīdēbat", "rīdeō", "was laughing"), ".")],
          translation: "As the king was <b>speaking</b>, no one was laughing.",
          options: meanings([["abl", "Ablative singular"], ["nom", "Nominative singular"], ["dat", "Dative singular"], ["acc", "Accusative singular"]]), answer: "abl",
          whyNot: {
            nom: "The nominative is <i>dīcēns</i>, with <b>-ns</b>.",
            dat: "The dative is <i>dīcentī</i>: “to the one speaking”.",
            acc: "The accusative is <i>dīcentem</i>, with <b>-ntem</b>."
          },
          clues: [
            { say: "A subject form would end in <b>-ns</b>.", eliminates: "nom" },
            { say: "An object form would end in <b>-ntem</b>.", eliminates: "acc" }
          ],
          why: "<b>Dīcente</b> agrees with <i>rēge</i>: ablative singular. The pair stands apart: “as the king was speaking”." },
        { id: "c24-same-3", type: "sentence", shuffle: true, prompt: TIME_PROMPT,
          words: [an("Magistrō", "magister"), P(T(ap("docente", "doceō", "teaching", "Magistrō")), ","), n("puerī", "nom", "puer"), P(v("audiunt", "audiō", "listen"), ".")],
          translation: "While the teacher <b>teaches</b>, the boys listen.",
          options: times(), answer: "same",
          whyNot: {
            before: "Earlier takes a perfect participle, like <i>vīsā</i>. <b>-nt-</b> is the present participle.",
            after: "Later would show <b>-ūr-</b> or <b>-nd-</b>. <b>-nt-</b> is the present participle.",
            none: "Every participle names a time. It is counted from the main verb: here <i>audiunt</i>."
          },
          clues: [
            { say: "The perfect participle of <i>doceō</i> is <i>doctus</i>.", eliminates: "before" },
            { say: "A participle always names a time.", eliminates: "none" }
          ],
          why: "<b>-nt-</b> is the present participle: the teaching goes on at the same time as the main verb, <i>audiunt</i>." },
        { id: "c24-same-4", type: "choice", shuffle: true,
          prompt: "Word for word, what does <i>duce vocante</i> say?",
          options: meanings([["act", "with the leader calling"], ["pass", "with the leader called"], ["obj", "calling the leader"], ["about", "with the leader about to call"]]), answer: "act",
          whyNot: {
            pass: "“Called” would be <i>vocātō</i>, the perfect participle. <b>-nt-</b> is active: the leader calls.",
            obj: "No one else calls the leader: <i>duce</i> is the doer of <i>vocante</i>.",
            about: "“About to” shows <b>-ūr-</b>: <i>vocātūrō</i>. <b>-nt-</b> is the present participle."
          },
          clues: [
            { say: "<b>-nt-</b> is active: its noun does the deed.", eliminates: "pass" },
            { say: "No <b>-ūr-</b> here.", eliminates: "about" }
          ],
          why: "<i>Vocante</i> is the present active participle, ablative like <i>duce</i>: “with the leader <b>calling</b>”." },
        { id: "c24-same-5", type: "choice", shuffle: true, gap: true,
          prompt: "“While the girl was <u>laughing</u>, mother went away.”" + GAP_PROMPT,
          words: [an("Puellā", "puella"), P(T(ap("rīdente", "rīdeō", "laughing", "Puellā")), ","), n("māter", "nom", "māter"), P(v("discessit", "discēdō", "went away"), ".")],
          translation: "While the girl was <b>laughing</b>, mother went away.",
          options: forms(["rīdente", "rīdēns", "rīdentem", "rīdentibus"]), answer: "rīdente",
          whyNot: {
            "rīdēns": "<i>Rīdēns</i> is nominative: it would describe <i>māter</i>, and <i>puellā</i> would stand alone.",
            "rīdentem": "<i>Rīdentem</i> is accusative. <i>Puellā</i>, with its long <b>-ā</b>, is ablative.",
            "rīdentibus": "<i>Rīdentibus</i> is plural. One girl: <b>-nte</b>."
          },
          clues: [
            { say: "<i>Puellā</i> is one girl.", eliminates: "rīdentibus" },
            { say: "<i>Puellā</i> has a long <b>-ā</b>: no object form.", eliminates: "rīdentem" }
          ],
          why: "The participle agrees with <i>puellā</i>: ablative singular, <b>-nte</b>. The same ending serves all three genders." },
        { id: "c24-same-6", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [T(an("Tē", "tū")), P(ap("rīdente", "rīdeō", "laughing", "Tē"), ","), n("omnēs", "nom", "omnis", { g: "all, everyone" }), P(v("rīdent", "rīdeō", "laugh"), ".")],
          translation: "When <b>you</b> laugh, everyone laughs.",
          options: meanings([["abl", "Ablative singular"], ["acc", "Accusative singular"], ["nom", "Nominative singular"], ["dat", "Dative singular"]]), answer: "abl",
          whyNot: {
            acc: "<i>Tē</i> can be accusative, but its partner <i>rīdente</i> is ablative. The two words of a pair share one case.",
            nom: "The nominative is <i>tū</i>.",
            dat: "The dative is <i>tibi</i>: “to you”."
          },
          clues: [
            { say: "The subject form is <i>tū</i>.", eliminates: "nom" },
            { say: "“To you” is <i>tibi</i>.", eliminates: "dat" }
          ],
          why: "<b>Tē</b> is accusative or ablative in form. Paired with <i>rīdente</i> and set apart, it is ablative: “with you laughing”." },
        { id: "c24-same-7", type: "sentence", shuffle: true, prompt: CLAUSE("Patre fābulam nārrante"),
          words: [an("Patre", "pater"), n("fābulam", "acc", "fābula"), P(T(ap("nārrante", "nārrō", "telling", "Patre")), ","), P(v("rīsimus", "rīdeō", "we laughed"), ".")],
          translation: "<b>As father was telling a story</b>, we laughed.",
          options: meanings([["was", "as father was telling a story"], ["after", "after father had told a story"], ["now", "as father is telling a story"], ["we", "as we told father a story"]]), answer: "was",
          whyNot: {
            after: "“Had told” is earlier: that takes a perfect participle. <b>-nt-</b> is the same time as <i>rīsimus</i>.",
            now: "The main verb, <i>rīsimus</i>, is past. At the same time as a past verb: “was telling”.",
            we: "The teller is the pair’s noun, <i>patre</i>. <i>Fābulam</i> is the object of <i>nārrante</i>."
          },
          clues: [
            { say: "<b>-nt-</b>: the same time as the main verb, not earlier.", eliminates: "after" },
            { say: "<i>Rīsimus</i> is past: “we laughed”.", eliminates: "now" }
          ],
          why: "<i>Nārrante</i> happens at the same time as <i>rīsimus</i>, a past verb: “as father <b>was telling</b> a story”." },
        { id: "c24-same-8", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [an("Rēge", "rēx"), T(n("dōna", "acc", "dōnum")), P(ap("dante", "dō", "giving", "Rēge"), ","), n("cīvēs", "nom", "cīvis"), P(v("gaudēbant", "gaudeō", "were glad"), ".")],
          translation: "As the king gave <b>gifts</b>, the citizens were glad.",
          options: meanings([["acc", "Accusative plural"], ["nom", "Nominative plural"], ["abl", "Ablative plural"], ["dat", "Dative plural"]]), answer: "acc",
          whyNot: {
            nom: "<i>Dōna</i> can be nominative, but the subject of <i>gaudēbant</i> is <i>cīvēs</i>. The king gives the gifts.",
            abl: "The ablative plural is <i>dōnīs</i>. Only <i>rēge</i> and <i>dante</i> make the pair.",
            dat: "A dative names who receives, and it would be <i>dōnīs</i>. <i>Dōna</i> is what the king gives."
          },
          clues: [
            { say: "The pair is <i>rēge dante</i>. This word is not in it.", eliminates: "abl" },
            { say: "The subject of <i>gaudēbant</i> is <i>cīvēs</i>.", eliminates: "nom" }
          ],
          why: "<b>Dōna</b> is the object of the participle <i>dante</i>: the king is giving gifts. A participle keeps its object, even in the pair." },
        { id: "c24-same-9", type: "choice", shuffle: true, gap: true,
          prompt: "“As their <u>sister</u> came, the boys were glad.”" + GAP_PROMPT,
          words: [T(an("Sorōre", "soror")), P(ap("veniente", "veniō", "coming", "Sorōre"), ","), n("puerī", "nom", "puer"), P(v("gaudēbant", "gaudeō", "were glad"), ".")],
          translation: "As their <b>sister</b> came, the boys were glad.",
          options: forms(["Sorōre", "Soror", "Sorōrem", "Sorōrī"]), answer: "Sorōre",
          whyNot: {
            "Soror": "<i>Soror</i> is nominative. <i>Veniente</i> is ablative, so its noun is too: <b>-e</b>.",
            "Sorōrem": "<i>Sorōrem</i> is accusative: an object. <i>Veniente</i> is ablative.",
            "Sorōrī": "<i>Sorōrī</i> is dative: “to the sister”. <i>Veniente</i> is ablative, and its noun is too."
          },
          clues: [
            { say: "The subject of <i>gaudēbant</i> is <i>puerī</i>.", eliminates: "Soror" },
            { say: "Nothing here is given “to the sister”.", eliminates: "Sorōrī" }
          ],
          why: "The noun agrees with <i>veniente</i>: ablative singular. The sister is the one coming, and the pair stands apart." },
        { id: "c24-same-10", type: "choice", shuffle: true, gap: true,
          prompt: "“While the boys were <u>laughing</u>, father came.”" + GAP_PROMPT,
          words: [an("Puerīs", "puer"), P(T(ap("rīdentibus", "rīdeō", "laughing", "Puerīs")), ","), n("pater", "nom", "pater"), P(v("vēnit", "veniō", "came"), ".")],
          translation: "While the boys were <b>laughing</b>, father came.",
          options: forms(["rīdentibus", "rīdente", "rīdentēs", "rīdentium"]), answer: "rīdentibus",
          whyNot: {
            "rīdente": "<i>Rīdente</i> is singular. <i>Puerīs</i> is several boys: <b>-ntibus</b>.",
            "rīdentēs": "<i>Rīdentēs</i> is nominative or accusative. <i>Puerīs</i> is ablative here.",
            "rīdentium": "<i>Rīdentium</i> is genitive: “of those laughing”."
          },
          clues: [
            { say: "<i>Puerīs</i> is plural.", eliminates: "rīdente" },
            { say: "A subject form does not agree with <b>-īs</b>.", eliminates: "rīdentēs" }
          ],
          why: "The participle agrees with <i>puerīs</i>: ablative plural, <b>-ntibus</b>. The boys are the ones laughing." },
        { id: "c24-same-11", type: "choice", shuffle: true,
          prompt: "Which is Latin for “While the boy was reading, mother came”?",
          options: forms(["Puerō legente, māter vēnit.", "Puerō lēctō, māter vēnit.", "Puer legēns, māter vēnit.", "Puerum legentem, māter vēnit."]), answer: "Puerō legente, māter vēnit.",
          whyNot: {
            "Puerō lēctō, māter vēnit.": "<i>Lēctō</i> is the perfect participle, and passive: “with the boy having been read”.",
            "Puer legēns, māter vēnit.": "<i>Puer legēns</i> is nominative. The pair that stands apart is ablative.",
            "Puerum legentem, māter vēnit.": "<b>-um</b> and <b>-ntem</b> are accusative: an object, and <i>vēnit</i> takes none."
          },
          clues: [
            { say: "The boy reads: the participle is active, with <b>-nt-</b>.", eliminates: "Puerō lēctō, māter vēnit." },
            { say: "The pair is not the subject: no nominative.", eliminates: "Puer legēns, māter vēnit." }
          ],
          why: "<i>Puerō legente</i>: noun and present participle, both ablative singular. The boy reads; <i>māter</i> is the subject of <i>vēnit</i>." },
        { id: "c24-same-12", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [T(an("Mātre", "māter")), n("dōnum", "acc", "dōnum"), P(ap("quaerente", "quaerō", "looking for", "Mātre"), ","), n("puer", "nom", "puer"), P(v("rīsit", "rīdeō", "laughed"), ".")],
          translation: "As <b>mother</b> looked for the gift, the boy laughed.",
          options: opts(["abs", "agent", "accomp", "means"]), answer: "abs",
          whyNot: {
            agent: "An agent needs <i>ā</i> or <i>ab</i> and a passive verb. <i>Quaerente</i> is active: mother is searching.",
            accomp: "“With mother” as company needs <i>cum</i>: <i>cum mātre</i>.",
            means: "A means is a thing used. Mother is a person, and the doer of <i>quaerente</i>."
          },
          clues: [
            { say: "No <i>ā</i> or <i>ab</i> stands before <i>mātre</i>.", eliminates: "agent" },
            { say: "No <i>cum</i> stands before <i>mātre</i>.", eliminates: "accomp" }
          ],
          why: "<b>Mātre</b> and <i>quaerente</i> are a pair, both ablative, set apart by the comma. <i>Dōnum</i> is the object of <i>quaerente</i>." },
        { id: "c24-same-13", type: "sentence", shuffle: true, prompt: CLAUSE("Duce vocante"),
          words: [an("Duce", "dux"), P(T(ap("vocante", "vocō", "calling", "Duce")), ","), n("mīlitēs", "nom", "mīles"), P(v("veniunt", "veniō", "come"), ".")],
          translation: "<b>As the leader calls</b>, the soldiers come.",
          options: meanings([["calls", "as the leader calls"], ["called", "as the leader called"], ["after", "after the leader has called"], ["pass", "as the leader is called"]]), answer: "calls",
          whyNot: {
            called: "The main verb, <i>veniunt</i>, is present. At the same time as a present verb: “calls”.",
            after: "Earlier takes a perfect participle. <b>-nt-</b> is the same time as <i>veniunt</i>.",
            pass: "<i>Vocante</i> is active: the leader calls. “Is called” is passive."
          },
          clues: [
            { say: "<i>Veniunt</i> is present: “they come”.", eliminates: "called" },
            { say: "<b>-nt-</b> is active: its noun does the deed.", eliminates: "pass" }
          ],
          why: "<i>Vocante</i> happens at the same time as <i>veniunt</i>, a present verb: “as the leader <b>calls</b>”." },
        { id: "c24-same-14", type: "choice", shuffle: true,
          prompt: "Which pair tells what goes on at the same time as the main verb?",
          options: forms(["sorōre legente", "litterīs lēctīs", "signō datō", "verbīs audītīs"]), answer: "sorōre legente",
          whyNot: {
            "litterīs lēctīs": "<i>Lēctīs</i> is a perfect participle: the reading was over before the main verb.",
            "signō datō": "<i>Datō</i> is a perfect participle: the signal had already been given.",
            "verbīs audītīs": "<i>Audītīs</i> is a perfect participle: the words had already been heard."
          },
          clues: [
            { say: "<b>-tō</b> is a perfect participle: already done.", eliminates: "signō datō" },
            { say: "<b>-tīs</b> here is a perfect participle too.", eliminates: "verbīs audītīs" }
          ],
          why: "<i>Legente</i> has <b>-nt-</b>, the present participle: “with the sister reading”. The other three are already done." },
        { id: "c24-same-15", type: "choice", shuffle: true,
          prompt: "Which ablative absolute makes the king the one who praises?",
          options: forms(["rēge laudante", "rēge laudātō", "rēgem laudāns", "rēx laudātus"]), answer: "rēge laudante",
          whyNot: {
            "rēge laudātō": "<i>Laudātō</i> is passive: here the king is the one praised.",
            "rēgem laudāns": "Here someone else praises the king: <i>rēgem</i> is the object. And nothing is ablative.",
            "rēx laudātus": "Nominative and passive: “the king, having been praised”. Not a pair set apart."
          },
          clues: [
            { say: "The perfect participle is passive.", eliminates: "rēge laudātō" },
            { say: "An ablative absolute holds no nominative.", eliminates: "rēx laudātus" }
          ],
          why: "<b>-nt-</b> is active: “with the king praising”. <b>-tō</b> is passive: “with the king having been praised”." }
      ]
    },
    /* ============================ FILE 3 ============================ */
    {
      id: "c24-duce", n: 3, title: "No Participle: Caesare Duce", notebook: "c24-absolute",
      blurb: "Two nouns, or a noun and an adjective, with no participle.",
      briefing: [
        { mood: "wave",
          say: "Latin has no participle for “being”. So two ablatives can stand apart alone: <i>Caesare duce</i>, “with Caesar being leader”." },
        { mood: "point",
          say: "A noun and an adjective work the same way: <i>marī asperō</i>, “with the sea being rough”. Both words are ablative, as before." },
        { mood: "think", show: "recap",
          say: "English adds the missing verb: “<b>when</b> Caesar <b>was</b> leader”, “<b>since</b> the sea <b>is</b> rough”. The time is the main verb’s time." },
        { mood: "search",
          say: "The Romans named each year this way, by its consuls: <i>Cicerōne cōnsule</i>, “when Cicero was consul”." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "abl", text: "Caesare duce: with Caesar being leader" },
          { k: "abl", text: "marī asperō: with the sea being rough" },
          { k: "abl", text: "mē duce: with me as guide" },
          { k: "verb", text: "no “being” in Latin: English adds was or is" },
          { k: "abl", text: "Cicerōne cōnsule: when Cicero was consul" }
        ]
      },
      questions: [
        { id: "c24-duce-1", type: "choice", shuffle: true,
          prompt: "Which pair is an ablative absolute with no participle in it?",
          options: forms(["Caesare duce", "Caesare ductō", "Caesar dux", "Caesarem ducem"]), answer: "Caesare duce",
          whyNot: {
            "Caesare ductō": "<i>Ductō</i> is a participle, from <i>dūcō</i>: “led”. <i>Duce</i> is the noun <i>dux</i>, “leader”.",
            "Caesar dux": "<i>Caesar dux</i> is nominative: “Caesar the leader”, as a subject.",
            "Caesarem ducem": "<b>-em</b> twice: accusative, “Caesar the leader”, as an object."
          },
          clues: [
            { say: "<i>Ductō</i> comes from the verb <i>dūcō</i>.", eliminates: "Caesare ductō" },
            { say: "The pair must be ablative, not a subject.", eliminates: "Caesar dux" }
          ],
          why: "<i>Caesare</i> and <i>duce</i> are two nouns, both ablative: “with Caesar being leader”. Latin leaves “being” unsaid." },
        { id: "c24-duce-2", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [an("Caesare", "Caesar"), P(T(aw("duce", "dux", "Caesare")), ","), n("nihil", "acc", "nihil"), P(v("timēbimus", "timeō", "we will fear"), ".")],
          translation: "With Caesar as <b>leader</b>, we will fear nothing.",
          options: meanings([["abl", "Ablative singular"], ["nom", "Nominative singular"], ["dat", "Dative singular"], ["acc", "Accusative singular"]]), answer: "abl",
          whyNot: {
            nom: "The nominative is <i>dux</i>. The subject here is “we”, inside <i>timēbimus</i>.",
            dat: "The dative is <i>ducī</i>: “to the leader”.",
            acc: "The accusative is <i>ducem</i>. The object of <i>timēbimus</i> is <i>nihil</i>."
          },
          clues: [
            { say: "The subject is “we”, inside <i>timēbimus</i>.", eliminates: "nom" },
            { say: "The object of <i>timēbimus</i> is <i>nihil</i>.", eliminates: "acc" }
          ],
          why: "<b>Duce</b> is ablative, like <i>Caesare</i> beside it. The two nouns stand apart: “with Caesar being leader”." },
        { id: "c24-duce-3", type: "choice", shuffle: true,
          prompt: "Word for word, what does <i>Caesare duce</i> say?",
          options: meanings([["being", "with Caesar being leader"], ["led", "with Caesar having been led"], ["whose", "with the leader of Caesar"], ["forhim", "for Caesar the leader"]]), answer: "being",
          whyNot: {
            led: "“Led” would be the participle <i>ductō</i>. <i>Duce</i> is the noun <i>dux</i>, “leader”.",
            whose: "“Of Caesar” would be <i>Caesaris</i>. Both words are ablative: they name one man.",
            forhim: "“For Caesar” would be dative: <i>Caesarī ducī</i>. Both words here end in <b>-e</b>."
          },
          clues: [
            { say: "<i>Duce</i> is a noun, not a verb form.", eliminates: "led" },
            { say: "“Of Caesar” would end in <b>-is</b>.", eliminates: "whose" }
          ],
          why: "Two ablatives that name one man: “with Caesar <b>being</b> leader”. Latin has no participle for “being”, so none stands here." },
        { id: "c24-duce-4", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [T(an("Marī", "mare")), P(aw("asperō", "asper", "Marī"), ","), n("nautae", "nom", "nauta"), P(v("manent", "(re)maneō", "stay"), ".")],
          translation: "Since <b>the sea</b> is rough, the sailors stay.",
          options: opts(["abs", "where", "means", "from"]), answer: "abs",
          whyNot: {
            where: "Place where takes <i>in</i>: <i>in marī</i>. Here no preposition stands.",
            means: "The sea is no tool in the sailors’ hands. The pair tells how things stand: the sea is rough.",
            from: "Place from which takes <i>ā</i>, <i>dē</i> or <i>ex</i>. Here no preposition stands."
          },
          clues: [
            { say: "No <i>in</i> stands before <i>marī</i>.", eliminates: "where" },
            { say: "No <i>ā</i>, <i>dē</i> or <i>ex</i> stands in front.", eliminates: "from" }
          ],
          why: "<b>Marī</b> and <i>asperō</i> are a pair, both ablative, set apart: “with the sea being rough”. A noun and an adjective, no participle." },
        { id: "c24-duce-5", type: "choice", shuffle: true, gap: true,
          prompt: "“With the king <u>unsure</u>, the citizens were afraid.”" + GAP_PROMPT,
          words: [an("Rēge", "rēx"), P(T(aw("incertō", "incertus", "Rēge", { g: "uncertain, unsure" })), ","), n("cīvēs", "nom", "cīvis"), P(v("timēbant", "timeō", "were afraid"), ".")],
          translation: "With the king <b>unsure</b>, the citizens were afraid.",
          options: forms(["incertō", "incertus", "incertā", "incertum"]), answer: "incertō",
          whyNot: {
            "incertus": "<i>Incertus</i> is nominative. Its noun, <i>rēge</i>, is ablative: <b>-ō</b>.",
            "incertā": "<i>Incertā</i> is feminine. <i>Rēx</i> is masculine: <b>-ō</b>.",
            "incertum": "<i>Incertum</i> is accusative, or neuter. <i>Rēge</i> is ablative and masculine."
          },
          clues: [
            { say: "<i>Rēx</i> is a masculine word.", eliminates: "incertā" },
            { say: "<i>Rēge</i> is ablative: its adjective is too.", eliminates: "incertus" }
          ],
          why: "The adjective agrees with <i>rēge</i>: ablative singular masculine, <b>-ō</b>. “With the king being unsure”: no participle needed." },
        { id: "c24-duce-6", type: "sentence", shuffle: true, prompt: CLAUSE("Cicerōne cōnsule"),
          words: [an("Cicerōne", "Cicerō"), P(T(aw("cōnsule", "cōnsul", "Cicerōne")), ","), n("urbs", "nom", "urbs"), A(n("salva", "nom", "salvus"), "urbs"), P(v("erat", "sum", "was"), ".")],
          translation: "<b>When Cicero was consul</b>, the city was safe.",
          options: meanings([["when", "when Cicero was consul"], ["is", "when Cicero is consul"], ["by", "by Cicero the consul"], ["after", "after Cicero had been consul"]]), answer: "when",
          whyNot: {
            is: "The main verb, <i>erat</i>, is past. At the same time as a past verb: “was consul”.",
            by: "“By” a person takes <i>ā</i> or <i>ab</i> and a passive verb. Neither stands here.",
            after: "With no participle the pair is at the same time as the main verb, not earlier."
          },
          clues: [
            { say: "<i>Erat</i> is past: “was”.", eliminates: "is" },
            { say: "No <i>ā</i> or <i>ab</i> stands in front.", eliminates: "by" }
          ],
          why: "The Romans named a year by its consuls. <i>Cicerōne cōnsule</i>: “<b>when Cicero was consul</b>”. English adds the “was”." },
        { id: "c24-duce-7", type: "choice", shuffle: true, gap: true,
          prompt: "“With me as <u>guide</u>, you (pl.) will find the way.”" + GAP_PROMPT,
          words: [an("Mē", "ego", { g: "me" }), P(T(aw("duce", "dux", "Mē", { g: "leader, guide" })), ","), n("viam", "acc", "via"), P(v("inveniētis", "inveniō", "you (pl.) will find"), ".")],
          translation: "With me as <b>guide</b>, you (pl.) will find the way.",
          options: forms(["duce", "dux", "ducem", "ducī"]), answer: "duce",
          whyNot: {
            "dux": "<i>Dux</i> is nominative. Its partner <i>mē</i> is no subject form: the pair is ablative.",
            "ducem": "<i>Ducem</i> is accusative, but <i>inveniētis</i> has its object already: <i>viam</i>.",
            "ducī": "<i>Ducī</i> is dative: “to the guide”. The pair with <i>mē</i> is ablative: <b>-e</b>."
          },
          clues: [
            { say: "The subject is “you (pl.)”, inside <i>inveniētis</i>.", eliminates: "dux" },
            { say: "The object of <i>inveniētis</i> is <i>viam</i>.", eliminates: "ducem" }
          ],
          why: "<i>Mē duce</i>: a pronoun and a noun, both ablative. “With me being guide”: Latin leaves “being” unsaid." },
        { id: "c24-duce-8", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [an("Tē", "tū"), P(T(aw("magistrō", "magister", "Tē")), ","), n("multa", "acc", "multus", { g: "many things" }), P(v("discimus", "discō", "we learn"), ".")],
          translation: "With you as <b>teacher</b>, we learn many things.",
          options: meanings([["abl", "Ablative singular"], ["dat", "Dative singular"], ["nom", "Nominative singular"], ["acc", "Accusative singular"]]), answer: "abl",
          whyNot: {
            dat: "<i>Magistrō</i> alone could be dative. But its partner <i>tē</i> cannot: “to you” is <i>tibi</i>.",
            nom: "The nominative is <i>magister</i>. The subject is “we”, inside <i>discimus</i>.",
            acc: "The accusative is <i>magistrum</i>. The object here is <i>multa</i>, “many things”."
          },
          clues: [
            { say: "The subject is “we”, inside <i>discimus</i>.", eliminates: "nom" },
            { say: "The object of <i>discimus</i> is <i>multa</i>.", eliminates: "acc" }
          ],
          why: "<b>Magistrō</b> is dative or ablative in form. Paired with <i>tē</i> and set apart, it is ablative: “with you being teacher”." },
        { id: "c24-duce-9", type: "choice", shuffle: true,
          prompt: "Which is Latin for “When Cicero was consul, there was peace”?",
          options: forms(["Cicerōne cōnsule, pāx erat.", "Cicerō cōnsul, pāx erat.", "Cicerōnem cōnsulem, pāx erat.", "Cicerōnis cōnsulis, pāx erat."]), answer: "Cicerōne cōnsule, pāx erat.",
          whyNot: {
            "Cicerō cōnsul, pāx erat.": "<i>Cicerō cōnsul</i> is nominative. The pair that stands apart is ablative.",
            "Cicerōnem cōnsulem, pāx erat.": "<b>-em</b> twice is accusative: an object, and <i>erat</i> takes none.",
            "Cicerōnis cōnsulis, pāx erat.": "<b>-is</b> twice is genitive: “of Cicero the consul”."
          },
          clues: [
            { say: "The pair is not the subject: no nominative.", eliminates: "Cicerō cōnsul, pāx erat." },
            { say: "<i>Erat</i> takes no object.", eliminates: "Cicerōnem cōnsulem, pāx erat." }
          ],
          why: "<i>Cicerōne cōnsule</i>: two nouns, both ablative, with no participle. The subject of <i>erat</i> is <i>pāx</i>." },
        { id: "c24-duce-10", type: "choice", shuffle: true,
          prompt: "Why does <i>Caesare duce</i> have no participle?",
          options: meanings([["sum", "Latin has no participle “being”"], ["hid", "Its participle hides in a noun"], ["vform", "The second word is a verb form"], ["never", "A noun never takes a participle"]]), answer: "sum",
          whyNot: {
            hid: "<i>Duce</i> is the plain noun <i>dux</i>, “leader”, in the ablative. Nothing hides in it.",
            vform: "<i>Duce</i> is a noun: <i>dux</i>, <i>ducis</i>. The verb’s participles are <i>dūcente</i> and <i>ductō</i>.",
            never: "Nouns take participles all the time: <i>rēge dīcente</i>, <i>signō datō</i>."
          },
          clues: [
            { say: "<i>Dux</i>, <i>ducis</i> is a noun of the third declension.", eliminates: "vform" },
            { say: "Think of <i>signō datō</i>: a noun with a participle.", eliminates: "never" }
          ],
          why: "<i>Sum</i> has no present participle, so Latin cannot say “being”. Two ablatives alone do the work: “with Caesar being leader”." },
        { id: "c24-duce-11", type: "choice", shuffle: true, gap: true,
          prompt: "“Since the sailors are <u>brave</u>, we fear nothing.”" + GAP_PROMPT,
          words: [an("Nautīs", "nauta"), P(T(aw("fortibus", "fortis", "Nautīs")), ","), n("nihil", "acc", "nihil"), P(v("timēmus", "timeō", "we fear"), ".")],
          translation: "Since the sailors are <b>brave</b>, we fear nothing.",
          options: forms(["fortibus", "fortēs", "fortī", "fortium"]), answer: "fortibus",
          whyNot: {
            "fortēs": "<i>Fortēs</i> is nominative or accusative. <i>Nautīs</i> is ablative: <b>-ibus</b>.",
            "fortī": "<i>Fortī</i> is singular. <i>Nautīs</i> is several sailors.",
            "fortium": "<i>Fortium</i> is genitive: “of the brave”."
          },
          clues: [
            { say: "<i>Nautīs</i> is plural.", eliminates: "fortī" },
            { say: "A subject form does not agree with <b>-īs</b>.", eliminates: "fortēs" }
          ],
          why: "The adjective agrees with <i>nautīs</i>: ablative plural, <b>-ibus</b>. “With the sailors being brave”: a noun and an adjective." },
        { id: "c24-duce-12", type: "choice", shuffle: true,
          prompt: "Which sentence sets a pair apart as an ablative absolute?",
          options: forms(["Viā asperā, equī manent.", "Equī in viā asperā manent.", "Equī viam asperam timent.", "Via aspera equōs terret."]), answer: "Viā asperā, equī manent.",
          whyNot: {
            "Equī in viā asperā manent.": "After <i>in</i> the ablative has a job: place where. An absolute has no preposition.",
            "Equī viam asperam timent.": "<i>Viam asperam</i> is the object of <i>timent</i>: accusative.",
            "Via aspera equōs terret.": "<i>Via aspera</i> is the subject of <i>terret</i>: nominative, with a short <b>-a</b>."
          },
          clues: [
            { say: "After a preposition a pair is not set apart.", eliminates: "Equī in viā asperā manent." },
            { say: "The pair must be ablative, not the subject.", eliminates: "Via aspera equōs terret." }
          ],
          why: "<i>Viā asperā</i>: two ablatives with no preposition, set apart by a comma. “Since the road is rough, the horses stay.”" },
        { id: "c24-duce-13", type: "sentence", shuffle: true, prompt: CLAUSE("Patre salvō"),
          words: [an("Patre", "pater"), P(T(aw("salvō", "salvus", "Patre")), ","), n("fīliae", "nom", "fīlia"), P(v("gaudēbant", "gaudeō", "were glad"), ".")],
          translation: "<b>Since father was safe</b>, the daughters were glad.",
          options: meanings([["was", "since father was safe"], ["is", "since father is safe"], ["saved", "after father had saved them"], ["for", "for the safe father"]]), answer: "was",
          whyNot: {
            is: "<i>Gaudēbant</i> is past. At the same time as a past verb: “was safe”.",
            saved: "<i>Salvō</i> is an adjective, “safe”. No one is saved here, and father does no deed.",
            for: "“For” would be dative: <i>patrī</i>. <i>Patre</i> can only be ablative."
          },
          clues: [
            { say: "<i>Gaudēbant</i> is past: “were glad”.", eliminates: "is" },
            { say: "“For father” would be <i>patrī</i>.", eliminates: "for" }
          ],
          why: "<i>Patre salvō</i>, “with father being safe”, at the same time as <i>gaudēbant</i>: “since father <b>was</b> safe”." }
      ]
    },
    /* ============================ FILE 4 ============================ */
    {
      id: "c24-when", n: 4, title: "When, Since or Although?", notebook: "c24-absolute",
      blurb: "The pair becomes an English clause.",
      briefing: [
        { mood: "wave",
          say: "“With the signal having been given” is not good English, Detective. Make a clause: <i>signō datō</i>, “<b>when</b> the signal had been given”." },
        { mood: "point",
          say: "The sense chooses the first word: <b>when</b> or <b>after</b>, <b>since</b>, <b>although</b>, even <b>if</b>. <i>Tamen</i>, “nevertheless”, points to <b>although</b>." },
        { mood: "think", show: "recap",
          say: "The time comes from the main verb. Beside a past verb, <i>datō</i> is “<b>had been</b> given” and <i>dante</i> is “<b>was</b> giving”." },
        { mood: "search",
          say: "Three checks: who does it? Is it active or passive? Is it the same time, or before? Pick the clause that keeps all three." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "signō datō: when the signal had been given" },
          { k: "verb", text: "duce vocante: as the leader was calling" },
          { k: "verb", text: "a reason: since; a plain time: when, after" },
          { k: "verb", text: "tamen in the sentence: although" },
          { k: "verb", text: "tē duce: if, or since, you are our leader" }
        ]
      },
      questions: [
        { id: "c24-when-1", type: "sentence", shuffle: true, prompt: CLAUSE("Terrā vīsā"),
          words: [an("Terrā", "terra"), P(T(ap("vīsā", "videō", "having been seen", "Terrā")), ","), n("nautae", "nom", "nauta"), P(v("gaudēbant", "gaudeō", "were glad"), ".")],
          translation: "<b>When land had been seen</b>, the sailors were glad.",
          options: meanings([["had", "when land had been seen"], ["act", "when land had seen them"], ["same", "while land was being seen"], ["will", "when land will be seen"]]), answer: "had",
          whyNot: {
            act: "<i>Vīsā</i> is passive: the land is seen. It sees no one.",
            same: "At the same time needs <b>-nt-</b>. <i>Vīsā</i> is the perfect participle: the seeing was over.",
            will: "The main verb, <i>gaudēbant</i>, is past, and <i>vīsā</i> lies before it: “had been seen”."
          },
          clues: [
            { say: "The perfect participle is passive.", eliminates: "act" },
            { say: "<i>Gaudēbant</i> is past: “were glad”.", eliminates: "will" }
          ],
          why: "<i>Vīsā</i> is perfect and passive, before <i>gaudēbant</i>, a past verb: “when land <b>had been</b> seen”." },
        { id: "c24-when-2", type: "sentence", shuffle: true, prompt: CLAUSE("Mātre vocante"),
          words: [an("Mātre", "māter"), P(T(ap("vocante", "vocō", "calling", "Mātre")), ","), n("puer", "nom", "puer"), TAMEN(), P(v("manet", "(re)maneō", "stays"), ".")],
          translation: "<b>Although his mother is calling</b>, the boy stays.",
          options: meanings([["alt", "although his mother is calling"], ["bec", "because his mother is calling"], ["past", "although his mother was calling"], ["who", "although he is calling his mother"]]), answer: "alt",
          whyNot: {
            bec: "<i>Tamen</i>, “nevertheless”, shows a clash: she calls, and still he stays. That is “although”.",
            past: "The main verb, <i>manet</i>, is present. At the same time: “is calling”.",
            who: "The caller is the pair’s noun: <i>mātre</i>. The boy is the subject of <i>manet</i>."
          },
          clues: [
            { say: "<i>Tamen</i> means “nevertheless”.", eliminates: "bec" },
            { say: "<i>Manet</i> is present: “stays”.", eliminates: "past" }
          ],
          why: "Mother calls, and the boy stays all the same: <i>tamen</i> points to “<b>although</b>”. <i>Vocante</i> is at the same time as <i>manet</i>." },
        { id: "c24-when-3", type: "choice", shuffle: true,
          prompt: "<i>Marī asperō, nautae tamen nāvigant.</i> Which word points to “although”?",
          options: forms(["tamen", "asperō", "nāvigant", "Marī"]), answer: "tamen",
          whyNot: {
            "asperō": "<i>Asperō</i> tells how the sea is: rough. By itself it gives no hint of a clash.",
            "nāvigant": "<i>Nāvigant</i> is the main verb: what the sailors do.",
            "Marī": "<i>Marī</i> is the pair’s noun: the sea."
          },
          clues: [
            { say: "The main verb only tells what the sailors do.", eliminates: "nāvigant" },
            { say: "A noun gives no hint of a clash.", eliminates: "Marī" }
          ],
          why: "<i>Tamen</i>, “nevertheless”: the sea is rough, and still they sail. With <i>tamen</i> in the main clause, say “although”." },
        { id: "c24-when-4", type: "sentence", shuffle: true, prompt: CLAUSE("Viā longā"),
          words: [an("Viā", "via"), P(T(aw("longā", "longus", "Viā")), ","), NON(), P(v("veniēmus", "veniō", "we will come"), ".")],
          translation: "<b>Since the road is long</b>, we will not come.",
          options: meanings([["since", "since the road is long"], ["alt", "although the road is long"], ["past", "since the road was long"], ["made", "since the road has been made long"]]), answer: "since",
          whyNot: {
            alt: "No clash here: a long road is a good reason not to come. And no <i>tamen</i> stands in the sentence.",
            past: "The main verb, <i>veniēmus</i>, is future. The pair is at the same time: the road “is” long.",
            made: "<i>Longā</i> is an adjective, not a participle. Nothing has been done to the road."
          },
          clues: [
            { say: "No <i>tamen</i>: nothing clashes.", eliminates: "alt" },
            { say: "<i>Longā</i> is an adjective: no deed is done.", eliminates: "made" }
          ],
          why: "The long road is the reason: “<b>since</b> the road is long, we will not come”. The sense chooses the word." },
        { id: "c24-when-5", type: "sentence", shuffle: true, prompt: CLAUSE("Perīculō vīsō"),
          words: [an("Perīculō", "perīculum"), P(T(ap("vīsō", "videō", "having been seen", "Perīculō")), ","), n("puer", "nom", "puer"), TAMEN(), P(v("mānsit", "(re)maneō", "stayed"), ".")],
          translation: "<b>Although danger had been seen</b>, the boy stayed.",
          options: meanings([["alt", "although danger had been seen"], ["bec", "because danger had been seen"], ["act", "although danger had seen him"], ["same", "although danger was being seen"]]), answer: "alt",
          whyNot: {
            bec: "<i>Tamen</i> shows a clash: danger was seen, and still he stayed. That is “although”.",
            act: "<i>Vīsō</i> is passive: the danger is seen. It sees no one.",
            same: "At the same time needs <b>-nt-</b>. <i>Vīsō</i> is the perfect participle: “had been seen”."
          },
          clues: [
            { say: "A clash: he stayed all the same.", eliminates: "bec" },
            { say: "The perfect participle is passive.", eliminates: "act" }
          ],
          why: "Danger had been seen, and the boy stayed all the same: <i>tamen</i> points to “<b>although</b>”. <i>Vīsō</i> lies before <i>mānsit</i>." },
        { id: "c24-when-6", type: "sentence", shuffle: true, prompt: CLAUSE("Urbe servātā"),
          words: [an("Urbe", "urbs"), P(T(ap("servātā", "servō", "having been saved", "Urbe")), ","), n("omnēs", "nom", "omnis", { g: "all, everyone" }), P(v("gaudent", "gaudeō", "are glad"), ".")],
          translation: "<b>Since the city has been saved</b>, all are glad.",
          options: meanings([["has", "since the city has been saved"], ["act", "since the city has saved them"], ["will", "since the city will be saved"], ["alt", "although the city has been saved"]]), answer: "has",
          whyNot: {
            act: "<i>Servātā</i> is passive: the city is saved. It saves no one.",
            will: "<i>Servātā</i> is the perfect participle: the saving is over. What is to come has <b>-nd-</b>.",
            alt: "No clash here: a city saved is a good reason to be glad. And no <i>tamen</i> stands here."
          },
          clues: [
            { say: "A saved city and joy do not clash.", eliminates: "alt" },
            { say: "The perfect participle: already done.", eliminates: "will" }
          ],
          why: "The saved city is the reason for the gladness: “<b>since</b>”. Beside a present verb, <i>servātā</i> is “has been saved”." },
        { id: "c24-when-7", type: "sentence", shuffle: true, prompt: CLAUSE("Litterīs acceptīs"),
          words: [an("Litterīs", "litterae"), P(T(ap("acceptīs", "accipiō", "having been received", "Litterīs")), ","), n("māter", "nom", "māter"), P(v("rīsit", "rīdeō", "laughed"), ".")],
          translation: "<b>After the letter was received</b>, mother laughed.",
          options: meanings([["was", "after the letter was received"], ["same", "as the letter was being received"], ["act", "after the letter received her"], ["send", "after the letter was sent"]]), answer: "was",
          whyNot: {
            same: "At the same time needs <b>-nt-</b>. <i>Acceptīs</i> is the perfect participle: it was over.",
            act: "<i>Acceptīs</i> is passive: the letter is received. Mother is the one who gets it.",
            send: "“Sent” would be <i>missīs</i>. <i>Acceptīs</i> is from <i>accipiō</i>, “receive”."
          },
          clues: [
            { say: "<i>Accipiō</i> means “receive”, not “send”.", eliminates: "send" },
            { say: "The perfect participle is passive.", eliminates: "act" }
          ],
          why: "<i>Acceptīs</i> is perfect and passive, before <i>rīsit</i>: “after the letter <b>was received</b>”. <i>Litterae</i>, a plural form, is one letter." },
        { id: "c24-when-8", type: "choice", shuffle: true,
          prompt: "Which is Latin for “Although the signal was given, no one came”?",
          options: forms(["Signō datō, nēmō tamen vēnit.", "Signum datum, nēmō tamen vēnit.", "Signō dante, nēmō tamen vēnit.", "Signī datī, nēmō tamen vēnit."]), answer: "Signō datō, nēmō tamen vēnit.",
          whyNot: {
            "Signum datum, nēmō tamen vēnit.": "<i>Signum datum</i> is nominative or accusative. The pair that stands apart is ablative.",
            "Signō dante, nēmō tamen vēnit.": "<i>Dante</i> is active: “with the signal giving”. The signal is given: <i>datō</i>.",
            "Signī datī, nēmō tamen vēnit.": "<b>-ī</b> twice is genitive here: “of the given signal”."
          },
          clues: [
            { say: "The signal is given: a passive participle.", eliminates: "Signō dante, nēmō tamen vēnit." },
            { say: "The pair must be ablative: <b>-ō</b>.", eliminates: "Signī datī, nēmō tamen vēnit." }
          ],
          why: "<i>Signō datō</i> is the ablative absolute; <i>tamen</i> in the main clause gives the sense “although”." },
        { id: "c24-when-9", type: "sentence", shuffle: true, prompt: CLAUSE("Tē duce"),
          words: [an("Tē", "tū"), P(T(aw("duce", "dux", "Tē")), ","), x("bene", "bene", "well"), P(v("vīvēmus", "vīvō", "we will live"), ".")],
          translation: "<b>If you are our leader</b>, we will live well.",
          options: meanings([["if", "if you are our leader"], ["alt", "although you are our leader"], ["were", "if you had been our leader"], ["us", "if we are your leaders"]]), answer: "if",
          whyNot: {
            alt: "No clash here: a good leader is a reason to live well. And no <i>tamen</i> stands here.",
            were: "With no participle the pair is at the same time as the main verb, <i>vīvēmus</i>.",
            us: "The leader is <i>tē</i>, “you”. “We” is the subject, inside <i>vīvēmus</i>."
          },
          clues: [
            { say: "No <i>tamen</i>: nothing clashes.", eliminates: "alt" },
            { say: "<i>Tē</i> is “you”: the leader.", eliminates: "us" }
          ],
          why: "A pair can also give a condition: “<b>if</b> you are our leader, we will live well”. “Since you are our leader” fits as well." },
        { id: "c24-when-10", type: "sentence", shuffle: true, prompt: CLAUSE("Labōre factō"),
          words: [an("Labōre", "labor"), P(T(ap("factō", "faciō", "having been done", "Labōre")), ","), n("puerī", "nom", "puer"), P(v("discessērunt", "discēdō", "went away"), ".")],
          translation: "<b>After the work was done</b>, the boys went away.",
          options: meanings([["after", "after the work was done"], ["before", "before the work was done"], ["while", "while the work was being done"], ["alt", "although the work was done"]]), answer: "after",
          whyNot: {
            before: "The perfect participle comes first: the work was done, and then the boys went away.",
            "while": "At the same time needs <b>-nt-</b>. <i>Factō</i> is the perfect participle: it was over.",
            alt: "No clash: work done is a good reason to go. And no <i>tamen</i> stands in the sentence."
          },
          clues: [
            { say: "The perfect participle comes first.", eliminates: "before" },
            { say: "No <i>tamen</i>: nothing clashes.", eliminates: "alt" }
          ],
          why: "<i>Factō</i> is the perfect participle: the work was finished first. “<b>After</b> the work was done, the boys went away.”" },
        { id: "c24-when-11", type: "sentence", shuffle: true, prompt: CLAUSE("Duce timente"),
          words: [an("Duce", "dux"), P(T(ap("timente", "timeō", "fearing", "Duce")), ","), n("mīlitēs", "nom", "mīles"), P(v("timent", "timeō", "fear"), ".")],
          translation: "<b>Since the leader fears</b>, the soldiers fear.",
          options: meanings([["since", "since the leader fears"], ["alt", "although the leader fears"], ["past", "since the leader feared"], ["obj", "since they fear the leader"]]), answer: "since",
          whyNot: {
            alt: "No clash: a leader’s fear spreads to the soldiers. And no <i>tamen</i> stands in the sentence.",
            past: "The main verb, <i>timent</i>, is present. At the same time: “fears”.",
            obj: "<i>Duce</i> is the doer of <i>timente</i>: the leader is the one who fears."
          },
          clues: [
            { say: "<i>Timent</i> is present.", eliminates: "past" },
            { say: "<b>-nt-</b> is active: its noun does the deed.", eliminates: "obj" }
          ],
          why: "The leader’s fear is the reason for the soldiers’ fear: “<b>since</b> the leader fears”. Same time as <i>timent</i>." },
        { id: "c24-when-12", type: "sentence", shuffle: true, prompt: CLAUSE("Rēge bonō"),
          words: [an("Rēge", "rēx"), P(T(aw("bonō", "bonus", "Rēge")), ","), n("urbs", "nom", "urbs"), A(n("fēlīx", "nom", "fēlīx"), "urbs"), P(v("erat", "sum", "was"), ".")],
          translation: "<b>Since the king was good</b>, the city was happy.",
          options: meanings([["since", "since the king was good"], ["alt", "although the king was good"], ["is", "since the king is good"], ["made", "after the king was made good"]]), answer: "since",
          whyNot: {
            alt: "No clash: a good king is a reason for a happy city. And no <i>tamen</i> stands here.",
            is: "The main verb, <i>erat</i>, is past. At the same time: “was good”.",
            made: "<i>Bonō</i> is an adjective, not a participle. Nothing is done to the king."
          },
          clues: [
            { say: "<i>Erat</i> is past: “was”.", eliminates: "is" },
            { say: "<i>Bonō</i> is an adjective: no deed is done.", eliminates: "made" }
          ],
          why: "The good king is the reason: “<b>since</b> the king was good, the city was happy”." },
        { id: "c24-when-13", type: "sentence", shuffle: true, prompt: CLAUSE("Tē duce"),
          words: [an("Tē", "tū"), P(T(aw("duce", "dux", "Tē", { g: "leader, guide" })), ","), TAMEN(), P(v("timēbam", "timeō", "I was afraid"), ".")],
          translation: "<b>Although you were my guide</b>, I was afraid.",
          options: meanings([["alt", "although you were my guide"], ["bec", "because you were my guide"], ["are", "although you are my guide"], ["me", "although I was your guide"]]), answer: "alt",
          whyNot: {
            bec: "<i>Tamen</i> shows a clash: a guide was there, and still I was afraid. That is “although”.",
            are: "The main verb, <i>timēbam</i>, is past. At the same time: “were”.",
            me: "The guide is <i>tē</i>, “you”. “I” is the subject, inside <i>timēbam</i>."
          },
          clues: [
            { say: "<i>Timēbam</i> is past: “I was afraid”.", eliminates: "are" },
            { say: "<i>Tē</i> is “you”: the guide.", eliminates: "me" }
          ],
          why: "The same pair, <i>tē duce</i>, now beside <i>tamen</i>: “<b>although</b> you were my guide”. The main clause chooses the sense." }
      ]
    },
    /* ============================ FILE 5 ============================ */
    {
      id: "c24-loose", n: 5, title: "Set Apart or Attached?", notebook: "c24-absolute",
      blurb: "Not every ablative with a participle is absolute.",
      briefing: [
        { mood: "wave",
          say: "“Absolute” comes from the Latin for “set loose”. The pair is tied to no word of the main clause: its noun is neither subject nor object there." },
        { mood: "point",
          say: "When the noun does have a job there, the participle simply attaches to it. <i>Puella vocāta vēnit</i>: “The girl, having been called, came.”" },
        { mood: "think", show: "recap",
          say: "An ablative with a job of its own is no absolute either: one held by a preposition, <i>in urbe servātā</i>, or a means, an agent, a time." },
        { mood: "search",
          say: "The test: take the pair out. Is the rest still a whole sentence? And does no preposition hold the pair? Then it is set apart." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "abl", text: "signō datō, vēnērunt: set apart" },
          { k: "nom", text: "puella vocāta vēnit: attached to the subject" },
          { k: "acc", text: "puellam vocātam videō: attached to the object" },
          { k: "where", text: "in urbe servātā: held by in, place where" },
          { k: "agent", text: "ā mātre laudātus: ā with the agent" }
        ]
      },
      questions: [
        { id: "c24-loose-1", type: "choice", shuffle: true,
          prompt: "In which sentence is the girl’s pair an ablative absolute?",
          options: forms(["Puellā vocātā, māter vēnit.", "Puella vocāta ad mātrem vēnit.", "Māter puellam vocātam videt.", "Māter dē puellā vocātā dīcit."]), answer: "Puellā vocātā, māter vēnit.",
          whyNot: {
            "Puella vocāta ad mātrem vēnit.": "<i>Puella vocāta</i> is the subject of <i>vēnit</i>: nominative, attached, not set apart.",
            "Māter puellam vocātam videt.": "<i>Puellam vocātam</i> is the object of <i>videt</i>: accusative, attached.",
            "Māter dē puellā vocātā dīcit.": "Ablative, but held by <i>dē</i>: “about the girl who was called”. A preposition ties it in."
          },
          clues: [
            { say: "A pair set apart is ablative, with no preposition.", eliminates: "Māter dē puellā vocātā dīcit." },
            { say: "The subject of the verb is never set apart.", eliminates: "Puella vocāta ad mātrem vēnit." }
          ],
          why: "<i>Puellā vocātā</i> is ablative with no preposition, and the girl has no other job: <i>māter</i> is the subject of <i>vēnit</i>." },
        { id: "c24-loose-2", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [P(n("Nauta", "nom", "nauta"), ","), T(n("signō", "means", "signum")), P(pc("monitus", "nom", "moneō", "warned", "Nauta"), ","), P(v("mānsit", "(re)maneō", "stayed"), ".")],
          translation: "The sailor, warned <b>by the signal</b>, stayed.",
          options: opts(["means", "abs", "agent", "time"]), answer: "means",
          whyNot: {
            abs: "No pair: <i>monitus</i> is nominative and describes <i>nauta</i>. <i>Signō</i> stands alone, as the tool.",
            agent: "An agent is a person after <i>ā</i> or <i>ab</i>. A signal is a thing.",
            time: "<i>Signum</i> is no word for a time."
          },
          clues: [
            { say: "<i>Monitus</i> ends in <b>-us</b>: it describes <i>nauta</i>, not <i>signō</i>.", eliminates: "abs" },
            { say: "A signal is a thing, not a person.", eliminates: "agent" }
          ],
          why: "<b>Signō</b> is the means: the signal warned the sailor. The participle <i>monitus</i> agrees with <i>nauta</i>, so no pair is set apart." },
        { id: "c24-loose-3", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [P(n("Puer", "nom", "puer"), ","), AB("ā"), T(n("mātre", "agent", "māter")), P(pc("laudātus", "nom", "laudō", "praised", "Puer"), ","), P(v("rīdet", "rīdeō", "laughs"), ".")],
          translation: "The boy, praised <b>by his mother</b>, laughs.",
          options: opts(["agent", "abs", "means", "accomp"]), answer: "agent",
          whyNot: {
            abs: "No pair: <i>laudātus</i> is nominative and describes <i>puer</i>. And <i>ā</i> holds <i>mātre</i>.",
            means: "A means is a thing, with no preposition. Mother is a person, after <i>ā</i>.",
            accomp: "Company takes <i>cum</i>. Here the preposition is <i>ā</i>, beside a passive participle."
          },
          clues: [
            { say: "<i>Laudātus</i> ends in <b>-us</b>: it describes <i>puer</i>.", eliminates: "abs" },
            { say: "No <i>cum</i> stands in the sentence.", eliminates: "accomp" }
          ],
          why: "<b>Mātre</b> after <i>ā</i>, beside the passive <i>laudātus</i>, is the agent: mother praised. The participle is attached to <i>puer</i>." },
        { id: "c24-loose-4", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Cīvēs", "nom", "cīvis"), IN(), T(n("urbe", "where", "urbs")), pc("servātā", "abl", "servō", "saved", "urbe"), P(v("manent", "(re)maneō", "stay"), ".")],
          translation: "The citizens stay <b>in the saved city</b>.",
          options: opts(["where", "abs", "means", "time"]), answer: "where",
          whyNot: {
            abs: "<i>Urbe servātā</i> looks like a pair set apart, but <i>in</i> holds it: “in the saved city”.",
            means: "A means has no preposition. Here <i>in</i> stands before <i>urbe</i>: the place.",
            time: "<i>Urbs</i> is no word for a time. And <i>in</i> with the ablative gives the place."
          },
          clues: [
            { say: "<i>In</i> stands before <i>urbe</i>.", eliminates: "abs" },
            { say: "A city is a place, not a time.", eliminates: "time" }
          ],
          why: "<b>Urbe</b> after <i>in</i> is the place where. The participle <i>servātā</i> just describes it: “in the saved city”. Not set apart." },
        { id: "c24-loose-5", type: "choice", shuffle: true,
          prompt: "Why is there no ablative absolute in <i>Puella vocāta vēnit</i>?",
          options: meanings([["subj", "Its noun is the verb’s subject"], ["notime", "Its participle names no time"], ["prep", "A preposition holds the pair"], ["three", "An absolute needs three words"]]), answer: "subj",
          whyNot: {
            notime: "<i>Vocāta</i> does name a time: before <i>vēnit</i>. That is not what keeps the pair attached.",
            prep: "No preposition stands in <i>Puella vocāta vēnit</i>.",
            three: "Two words are enough for an absolute: <i>signō datō</i>."
          },
          clues: [
            { say: "Think of <i>signō datō</i>: two words.", eliminates: "three" },
            { say: "Look for a preposition: there is none.", eliminates: "prep" }
          ],
          why: "The girl is the one who came: subject of <i>vēnit</i>, nominative. A noun with a job in the main clause is never set apart." },
        { id: "c24-loose-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy, having been <u>called</u>, came to father.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), T(pc("vocātus", "nom", "vocō", "having been called", "Puer")), AD(), n("patrem", "acc", "pater", { tag: "after ad" }), P(v("vēnit", "veniō", "came"), ".")],
          translation: "The boy, having been <b>called</b>, came to father.",
          options: forms(["vocātus", "vocātō", "vocātum", "vocātī"]), answer: "vocātus",
          whyNot: {
            "vocātō": "<i>Vocātō</i> is ablative. But <i>puer</i> is the subject, nominative: its participle is too.",
            "vocātum": "<i>Vocātum</i> is accusative. <i>Puer</i> is the subject: nominative.",
            "vocātī": "<i>Vocātī</i> is plural, or genitive. One boy, the subject: <b>-us</b>."
          },
          clues: [
            { say: "<i>Puer</i> is the subject of <i>vēnit</i>.", eliminates: "vocātum" },
            { say: "<i>Puer</i> is one boy.", eliminates: "vocātī" }
          ],
          why: "The boy is the one who came, so nothing is set apart: the participle attaches to <i>puer</i> in the nominative, <b>-us</b>." },
        { id: "c24-loose-7", type: "choice", shuffle: true, gap: true,
          prompt: "“After the boy was <u>called</u>, his father went away.”" + GAP_PROMPT,
          words: [an("Puerō", "puer"), P(T(ap("vocātō", "vocō", "having been called", "Puerō")), ","), n("pater", "nom", "pater"), P(v("discessit", "discēdō", "went away"), ".")],
          translation: "After the boy was <b>called</b>, his father went away.",
          options: forms(["vocātō", "vocātus", "vocātum", "vocātā"]), answer: "vocātō",
          whyNot: {
            "vocātus": "<i>Vocātus</i> is nominative: it would describe <i>pater</i>, and <i>puerō</i> would stand alone.",
            "vocātum": "<i>Vocātum</i> is accusative. <i>Puerō</i> is ablative: <b>-ō</b>.",
            "vocātā": "<i>Vocātā</i> is feminine. <i>Puer</i> is masculine: <b>-ō</b>."
          },
          clues: [
            { say: "<i>Puer</i> is a masculine word.", eliminates: "vocātā" },
            { say: "<i>Puerō</i> is no object form.", eliminates: "vocātum" }
          ],
          why: "Here the father is the subject, so the boy’s pair is set apart: <i>puerō vocātō</i>, both ablative." },
        { id: "c24-loose-8", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [A(n("Prīmā", "abl", "prīmus"), "hōrā"), T(n("hōrā", "time", "hōra")), n("nautae", "nom", "nauta"), P(v("nāvigāvērunt", "nāvigō", "sailed"), ".")],
          translation: "<b>At the first hour</b> the sailors sailed.",
          options: opts(["time", "abs", "means", "where"]), answer: "time",
          whyNot: {
            abs: "<i>Prīmā hōrā</i> looks like <i>marī asperō</i>, but an hour answers “when?” by itself: time when.",
            means: "An hour is no tool. It tells when the sailors sailed.",
            where: "Place where takes <i>in</i>, and an hour is no place."
          },
          clues: [
            { say: "An hour is no tool in the sailors’ hands.", eliminates: "means" },
            { say: "No <i>in</i> stands here, and an hour is no place.", eliminates: "where" }
          ],
          why: "<b>Hōrā</b> is the ablative of time when: “at the first hour”. A time word needs no participle and is no pair set apart." },
        { id: "c24-loose-9", type: "choice", shuffle: true,
          prompt: "Which is Latin for “Mother praises the gift that was received”?",
          options: forms(["Māter dōnum acceptum laudat.", "Dōnō acceptō, māter dōnum laudat.", "Māter dōnō acceptō laudat.", "Māter dōnum accepta laudat."]), answer: "Māter dōnum acceptum laudat.",
          whyNot: {
            "Dōnō acceptō, māter dōnum laudat.": "Latin does not set the gift apart and then name it again as the object. It attaches the participle.",
            "Māter dōnō acceptō laudat.": "Set apart, the gift cannot be what she praises: <i>laudat</i> is left with no object.",
            "Māter dōnum accepta laudat.": "<i>Accepta</i> would describe <i>māter</i>: then mother is the one received."
          },
          clues: [
            { say: "The gift is praised: it is the object of <i>laudat</i>.", eliminates: "Māter dōnō acceptō laudat." },
            { say: "The gift is the thing received, not mother.", eliminates: "Māter dōnum accepta laudat." }
          ],
          why: "The gift is the object of <i>laudat</i>, so the participle attaches to it in the accusative: <i>dōnum acceptum</i>." },
        { id: "c24-loose-10", type: "choice", shuffle: true,
          prompt: "Which is Latin for “After the king was praised, the citizens stayed”?",
          options: forms(["Rēge laudātō, cīvēs mānsērunt.", "Rēx laudātus cīvēs mānsērunt.", "Rēgem laudātum cīvēs mānsērunt.", "Ā rēge laudātī cīvēs mānsērunt."]), answer: "Rēge laudātō, cīvēs mānsērunt.",
          whyNot: {
            "Rēx laudātus cīvēs mānsērunt.": "<i>Rēx laudātus</i> is nominative, but the verb is plural and its subject is <i>cīvēs</i>.",
            "Rēgem laudātum cīvēs mānsērunt.": "<i>Rēgem laudātum</i> is accusative, and <i>mānsērunt</i> takes no object.",
            "Ā rēge laudātī cīvēs mānsērunt.": "Here the citizens are the ones praised, by the king: <i>ā rēge</i> is the agent."
          },
          clues: [
            { say: "<i>Mānsērunt</i> takes no object.", eliminates: "Rēgem laudātum cīvēs mānsērunt." },
            { say: "The king is praised, not the citizens.", eliminates: "Ā rēge laudātī cīvēs mānsērunt." }
          ],
          why: "The king has no job in the main clause: its subject is <i>cīvēs</i>. So his pair is set apart: <i>rēge laudātō</i>." },
        { id: "c24-loose-11", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Puer", "nom", "puer"), CUM(), T(n("amīcō", "accomp", "amīcus")), pc("rīdente", "abl", "rīdeō", "laughing", "amīcō"), P(v("vēnit", "veniō", "came"), ".")],
          translation: "The boy came <b>with a laughing friend</b>.",
          options: opts(["accomp", "abs", "agent", "means"]), answer: "accomp",
          whyNot: {
            abs: "<i>Amīcō rīdente</i> looks like a pair set apart, but <i>cum</i> holds it: “with a laughing friend”.",
            agent: "An agent stands after <i>ā</i> or <i>ab</i>, beside a passive verb. Here <i>cum</i> stands.",
            means: "A means is a thing, with no preposition. A friend is a person, after <i>cum</i>."
          },
          clues: [
            { say: "<i>Cum</i> stands before <i>amīcō</i>.", eliminates: "abs" },
            { say: "No <i>ā</i> or <i>ab</i> stands here.", eliminates: "agent" }
          ],
          why: "<b>Amīcō</b> after <i>cum</i> is the company: “with a friend”. The participle <i>rīdente</i> just describes the friend. Not set apart." },
        { id: "c24-loose-12", type: "choice", shuffle: true,
          prompt: "Which is good Latin for “The sailors, when they had been called, came”?",
          options: forms(["Nautae vocātī vēnērunt.", "Nautīs vocātīs, nautae vēnērunt.", "Nautīs vocātīs vēnērunt.", "Nautās vocātōs vēnērunt."]), answer: "Nautae vocātī vēnērunt.",
          whyNot: {
            "Nautīs vocātīs, nautae vēnērunt.": "Latin does not set a noun apart and then use it again as the subject. It attaches the participle.",
            "Nautīs vocātīs vēnērunt.": "Set apart, the sailors cannot be the ones who came: then others came.",
            "Nautās vocātōs vēnērunt.": "<b>-ās</b> and <b>-ōs</b> are accusative, and <i>vēnērunt</i> takes no object."
          },
          clues: [
            { say: "<i>Vēnērunt</i> takes no object.", eliminates: "Nautās vocātōs vēnērunt." },
            { say: "Latin does not name the same sailors twice.", eliminates: "Nautīs vocātīs, nautae vēnērunt." }
          ],
          why: "The sailors are the ones who came, so they are the subject: <i>nautae vocātī</i>, nominative, with the participle attached." },
        { id: "c24-loose-13", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [an("Signō", "signum"), AB("ā"), T(n("rēge", "agent", "rēx")), P(ap("datō", "dō", "having been given", "Signō"), ","), P(v("labōrāvī", "labōrō", "I worked"), ".")],
          translation: "With the signal given <b>by the king</b>, I worked.",
          options: opts(["agent", "abs", "means", "from"]), answer: "agent",
          whyNot: {
            abs: "The pair set apart is <i>signō datō</i>. <i>Rēge</i> stands after <i>ā</i>: it names who gave the signal.",
            means: "A means is a thing, with no preposition. The king is a person, after <i>ā</i>.",
            from: "No one moves away from the king here. Beside the passive <i>datō</i>, <i>ā</i> names the doer."
          },
          clues: [
            { say: "The pair set apart is <i>signō datō</i>.", eliminates: "abs" },
            { say: "A king is a person, not a tool.", eliminates: "means" }
          ],
          why: "<b>Rēge</b> after <i>ā</i> is the agent of the passive <i>datō</i>: the king gave the signal. An absolute can hold an agent inside it." }
      ]
    },
    /* ============================ FILE 6 ============================ */
    {
      id: "c24-must", n: 6, title: "Has to Be Done: Legendus Est", notebook: "c24-periphrastic",
      blurb: "The -ndus form with sum: what must be done.",
      briefing: [
        { mood: "wave",
          say: "Chapter 23’s <b>-ndus</b> form, “to be praised”, takes a new job, Detective. With <i>sum</i> it says what <b>has to be done</b>, what <b>must be done</b>." },
        { mood: "point",
          say: "<i>Liber legendus est</i>: “The book has to be read.” The <b>-ndus</b> form and a form of <i>sum</i> make one verb: the <b>passive periphrastic</b>." },
        { mood: "think", show: "recap",
          say: "The <b>-ndus</b> form agrees with the subject, like an adjective: <i>fābula nārranda est</i>, <i>dōna accipienda sunt</i>." },
        { mood: "search",
          say: "Keep three look-alikes apart: <i>legendus est</i>, has to be read; <i>lēctus est</i>, has been read; <i>legitur</i>, is being read." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "legendus est: has to be read, must be read" },
          { k: "nom", text: "-ndus, -nda, -ndum: agrees with the subject" },
          { k: "verb", text: "lēctus est: has been read (done already)" },
          { k: "verb", text: "legitur: is being read (going on now)" },
          { k: "verb", text: "legētur: will be read (no “has to”)" }
        ]
      },
      questions: [
        { id: "c24-must-1", type: "choice", shuffle: true,
          prompt: MUST("Liber legendus est"),
          options: meanings([["must", "The book has to be read"], ["been", "The book has been read"], ["willhave", "The book will have been read"], ["willbe", "The book will be read"]]), answer: "must",
          whyNot: {
            been: "“Has been read” is <i>lēctus est</i>, with the perfect participle. <b>-nd-</b> is still to be done.",
            willhave: "“Will have been read” is <i>lēctus erit</i>, with the perfect participle.",
            willbe: "“Will be read” is <i>legētur</i>. With <b>-ndus</b> and <i>est</i>, someone has to do it."
          },
          clues: [
            { say: "The perfect participle would be <i>lēctus</i>.", eliminates: "been" },
            { say: "<b>-nd-</b> says more than a plain future.", eliminates: "willbe" }
          ],
          why: "The <b>-ndus</b> form with <i>est</i> says what has to be done: “The book <b>has to be</b> read”, or “must be read”." },
        { id: "c24-must-2", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [S(n("Fābula", "nom", "fābula")), T(nd("nārranda", "nārrō", "to be told", "Fābula")), P(v("est", "sum", "is"), ".")],
          translation: "The story has <b>to be told</b>.",
          options: meanings([["nom", "Nominative singular"], ["abl", "Ablative singular"], ["acc", "Accusative plural"], ["gen", "Genitive singular"]]), answer: "nom",
          whyNot: {
            abl: "The ablative has a long <b>-ā</b>: <i>nārrandā</i>. Here the <b>-a</b> is short.",
            acc: "A neuter plural <i>nārranda</i> exists, but its noun here is <i>fābula</i>: one story, feminine.",
            gen: "The genitive would be <i>nārrandae</i>, like <i>fābulae</i>."
          },
          clues: [
            { say: "The verb is <i>est</i>: one thing.", eliminates: "acc" },
            { say: "Look at the last letter: a short <b>-a</b>.", eliminates: "abl" }
          ],
          why: "<b>Nārranda</b> agrees with the subject <i>fābula</i>: nominative singular feminine. “The story has to be told.”" },
        { id: "c24-must-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The gifts have <u>to be received</u>.”" + GAP_PROMPT,
          words: [S(n("Dōna", "nom", "dōnum")), T(nd("accipienda", "accipiō", "to be received", "Dōna")), P(v("sunt", "sum", "are"), ".")],
          translation: "The gifts have <b>to be received</b>.",
          options: forms(["accipienda", "accipiendum", "accipiendae", "accipiendī"]), answer: "accipienda",
          whyNot: {
            "accipiendum": "<i>Accipiendum</i> is singular. <i>Dōna</i> is several gifts, with <i>sunt</i>.",
            "accipiendae": "<i>Accipiendae</i> is feminine. <i>Dōnum</i> is neuter: plural <b>-a</b>.",
            "accipiendī": "<i>Accipiendī</i> is masculine. <i>Dōnum</i> is neuter: plural <b>-a</b>."
          },
          clues: [
            { say: "<i>Sunt</i>: more than one.", eliminates: "accipiendum" },
            { say: "<i>Dōnum</i> is no feminine word.", eliminates: "accipiendae" }
          ],
          why: "The <b>-ndus</b> form agrees with <i>dōna</i>: nominative plural neuter, <b>-a</b>. It keeps the <b>i</b> of <i>accipiō</i>: <i>accipiendus</i>." },
        { id: "c24-must-4", type: "choice", shuffle: true,
          prompt: "Which form of <i>legō</i> says that a book “has to be read”?",
          options: forms(["legendus", "lēctus", "legēns", "lēctūrus"]), answer: "legendus",
          whyNot: {
            "lēctus": "<i>Lēctus</i> is the perfect participle: “having been read”. Done already.",
            "legēns": "<i>Legēns</i> is the present participle: “reading”. Active, and a book reads nothing.",
            "lēctūrus": "<i>Lēctūrus</i> is the future active participle: “about to read”. A book reads nothing."
          },
          clues: [
            { say: "A book is read: the form must be passive.", eliminates: "legēns" },
            { say: "It is still to be done: not the perfect.", eliminates: "lēctus" }
          ],
          why: "<b>-nd-</b> marks what is to be done: <i>legendus</i>, “to be read”. With <i>est</i>: “has to be read”." },
        { id: "c24-must-5", type: "choice", shuffle: true,
          prompt: "Which is Latin for “The city has to be saved”?",
          options: forms(["Urbs servanda est.", "Urbs servāta est.", "Urbs servātur.", "Urbs servābitur."]), answer: "Urbs servanda est.",
          whyNot: {
            "Urbs servāta est.": "<i>Servāta est</i> is the perfect passive: “has been saved”. It is done already.",
            "Urbs servātur.": "<i>Servātur</i> is the present passive: “is being saved”.",
            "Urbs servābitur.": "<i>Servābitur</i> is the future passive: “will be saved”. No “has to” in it."
          },
          clues: [
            { say: "“Has to be” needs <b>-nd-</b> with a form of <i>sum</i>.", eliminates: "Urbs servātur." },
            { say: "The saving is not done yet.", eliminates: "Urbs servāta est." }
          ],
          why: "<i>Servanda est</i>: the <b>-ndus</b> form, feminine like <i>urbs</i>, with <i>est</i>. “The city has to be saved.”" },
        { id: "c24-must-6", type: "sentence", shuffle: true, prompt: MUST("mittendae sunt"),
          words: [S(n("Litterae", "nom", "litterae")), T(nd("mittendae", "mittō", "to be sent", "Litterae")), P(v("sunt", "sum", "are"), ".")],
          translation: "The letter <b>has to be sent</b>.",
          options: meanings([["must", "has to be sent"], ["been", "has been sent"], ["being", "is being sent"], ["act", "must send something"]]), answer: "must",
          whyNot: {
            been: "“Has been sent” is <i>missae sunt</i>, with the perfect participle.",
            being: "“Is being sent” is one word: <i>mittuntur</i>.",
            act: "<b>-ndus</b> is passive: the letter is sent. It sends nothing."
          },
          clues: [
            { say: "The perfect participle would be <i>missae</i>.", eliminates: "been" },
            { say: "<b>-ndus</b> is passive.", eliminates: "act" }
          ],
          why: "<i>Mittendae sunt</i>: the <b>-ndus</b> form with <i>sunt</i>, plural because <i>litterae</i> is a plural form. “The letter has to be sent.”" },
        { id: "c24-must-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The boys have <u>to be warned</u>.”" + GAP_PROMPT,
          words: [S(n("Puerī", "nom", "puer")), T(nd("monendī", "moneō", "to be warned", "Puerī")), P(v("sunt", "sum", "are"), ".")],
          translation: "The boys have <b>to be warned</b>.",
          options: forms(["monendī", "monendus", "monitī", "monentēs"]), answer: "monendī",
          whyNot: {
            "monendus": "<i>Monendus</i> is singular. <i>Puerī</i> is several boys, with <i>sunt</i>.",
            "monitī": "<i>Monitī sunt</i> is the perfect passive: “have been warned”. Done already.",
            "monentēs": "<i>Monentēs</i> is the present participle: “warning”. Active."
          },
          clues: [
            { say: "<i>Sunt</i>: more than one.", eliminates: "monendus" },
            { say: "The warning is still to come.", eliminates: "monitī" }
          ],
          why: "<b>-nd-</b> with <i>sunt</i>: “have to be warned”. The form agrees with <i>puerī</i>: nominative plural masculine, <b>-ī</b>." },
        { id: "c24-must-8", type: "choice", shuffle: true, gap: true,
          prompt: "“This has <u>to be done</u>.”" + GAP_PROMPT,
          words: [S(n("Hoc", "nom", "hic", { g: "this (thing)" })), T(nd("faciendum", "faciō", "to be done", "Hoc")), P(v("est", "sum", "is"), ".")],
          translation: "This has <b>to be done</b>.",
          options: forms(["faciendum", "faciendus", "factum", "facienda"]), answer: "faciendum",
          whyNot: {
            "faciendus": "<i>Faciendus</i> is masculine. <i>Hoc</i> is neuter: <b>-um</b>.",
            "factum": "<i>Factum est</i> is the perfect passive: “has been done”.",
            "facienda": "<i>Facienda</i> is feminine, or plural. <i>Hoc</i> is one neuter thing: <b>-um</b>."
          },
          clues: [
            { say: "<i>Hoc</i> is neuter.", eliminates: "faciendus" },
            { say: "It is not done yet.", eliminates: "factum" }
          ],
          why: "The <b>-ndus</b> form agrees with <i>hoc</i>: nominative singular neuter, <b>-um</b>. “This has to be done.”" },
        { id: "c24-must-9", type: "choice", shuffle: true,
          prompt: "Which sentence says “Peace will be sought”, with no “has to”?",
          options: forms(["Pāx petētur.", "Pāx petenda est.", "Pāx petīta est.", "Pāx petitur."]), answer: "Pāx petētur.",
          whyNot: {
            "Pāx petenda est.": "<i>Petenda est</i> says more: peace <b>has to</b> be sought.",
            "Pāx petīta est.": "<i>Petīta est</i> is the perfect passive: “has been sought”.",
            "Pāx petitur.": "<i>Petitur</i> is the present passive: “is being sought”."
          },
          clues: [
            { say: "<b>-nd-</b> always brings a “has to”.", eliminates: "Pāx petenda est." },
            { say: "The future passive of <i>petō</i> shows <b>-ē-</b>.", eliminates: "Pāx petitur." }
          ],
          why: "<i>Petētur</i> is the plain future passive: “will be sought”. Only <b>-ndus</b> with <i>sum</i> adds the “has to”." },
        { id: "c24-must-10", type: "sentence", shuffle: true, prompt: MUST("quaerenda est"),
          words: [S(n("Vēritās", "nom", "vēritās")), T(nd("quaerenda", "quaerō", "to be looked for", "Vēritās")), P(v("est", "sum", "is"), ".")],
          translation: "Truth <b>must be looked for</b>.",
          options: meanings([["must", "must be looked for"], ["been", "has been looked for"], ["act", "must look for it"], ["able", "can be looked for"]]), answer: "must",
          whyNot: {
            been: "“Has been looked for” is <i>quaesīta est</i>, with the perfect participle.",
            act: "<b>-ndus</b> is passive: truth is looked for. It looks for nothing.",
            able: "<b>-ndus</b> with <i>est</i> speaks of duty, not of what is possible."
          },
          clues: [
            { say: "The perfect participle would be <i>quaesīta</i>.", eliminates: "been" },
            { say: "<b>-ndus</b> is passive.", eliminates: "act" }
          ],
          why: "<i>Quaerenda est</i>: “must be looked for”, or “has to be looked for”. Both say the same duty." },
        { id: "c24-must-11", type: "choice", shuffle: true,
          prompt: "Which of these is the passive periphrastic?",
          options: forms(["laudanda est", "laudāta est", "laudātūra est", "laudātur"]), answer: "laudanda est",
          whyNot: {
            "laudāta est": "<i>Laudāta est</i> is the perfect passive: “she has been praised”.",
            "laudātūra est": "<i>Laudātūra</i> is the future active participle: “she is about to praise”. Not passive.",
            "laudātur": "<i>Laudātur</i> is one word: the present passive, “she is being praised”."
          },
          clues: [
            { say: "“Periphrastic” means made of more than one word.", eliminates: "laudātur" },
            { say: "<b>-ūr-</b> is active.", eliminates: "laudātūra est" }
          ],
          why: "<b>-ndus</b> with <i>sum</i> is the passive periphrastic: <i>laudanda est</i>, “she has to be praised”." },
        { id: "c24-must-12", type: "choice", shuffle: true, gap: true,
          prompt: "“The words have <u>to be heard</u>.”" + GAP_PROMPT,
          words: [S(n("Verba", "nom", "verbum")), T(nd("audienda", "audiō", "to be heard", "Verba")), P(v("sunt", "sum", "are"), ".")],
          translation: "The words have <b>to be heard</b>.",
          options: forms(["audienda", "audīta", "audiendae", "audientia"]), answer: "audienda",
          whyNot: {
            "audīta": "<i>Audīta sunt</i> is the perfect passive: “have been heard”.",
            "audiendae": "<i>Audiendae</i> is feminine. <i>Verbum</i> is neuter: plural <b>-a</b>.",
            "audientia": "<i>Audientia</i> is the present participle: “hearing”. Active, and words hear nothing."
          },
          clues: [
            { say: "<i>Verbum</i> is no feminine word.", eliminates: "audiendae" },
            { say: "Words are heard: a passive form.", eliminates: "audientia" }
          ],
          why: "<b>-nd-</b> with <i>sunt</i>: “have to be heard”. A fourth-conjugation verb shows <b>-ie-</b> before it: <i>audiendus</i>." },
        { id: "c24-must-13", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [T(S(n("Cūrae", "nom", "cūra"))), nd("pellendae", "pellō", "to be driven away", "Cūrae"), P(v("sunt", "sum", "are"), ".")],
          translation: "<b>Cares</b> have to be driven away.",
          options: meanings([["nom", "Nominative plural"], ["gen", "Genitive singular"], ["dat", "Dative singular"], ["abl", "Ablative plural"]]), answer: "nom",
          whyNot: {
            gen: "<i>Cūrae</i> can be genitive, but <i>sunt</i> needs a plural subject: the cares themselves.",
            dat: "<i>Cūrae</i> can be dative, but then <i>sunt</i> has no subject.",
            abl: "The ablative plural is <i>cūrīs</i>."
          },
          clues: [
            { say: "<i>Sunt</i> needs a subject: more than one.", eliminates: "gen" },
            { say: "The ablative plural ends in <b>-īs</b>.", eliminates: "abl" }
          ],
          why: "<b>Cūrae</b> is the subject of <i>pellendae sunt</i>: nominative plural. “Cares have to be driven away.”" },
        { id: "c24-must-14", type: "choice", shuffle: true,
          prompt: "Which is Latin for “The books have to be sent”?",
          options: forms(["Librī mittendī sunt.", "Librī mittendī est.", "Librī missī sunt.", "Liber mittendus est."]), answer: "Librī mittendī sunt.",
          whyNot: {
            "Librī mittendī est.": "<i>Librī</i> is plural: its verb is <i>sunt</i>, not <i>est</i>.",
            "Librī missī sunt.": "<i>Missī sunt</i> is the perfect passive: “have been sent”.",
            "Liber mittendus est.": "That is one book: “The book has to be sent”."
          },
          clues: [
            { say: "Several books take a plural verb.", eliminates: "Librī mittendī est." },
            { say: "The sending is still to be done.", eliminates: "Librī missī sunt." }
          ],
          why: "<i>Librī mittendī sunt</i>: the <b>-ndus</b> form and <i>sunt</i> both agree with the plural <i>librī</i>." }
      ]
    },
    /* ============================ FILE 7 ============================ */
    {
      id: "c24-agent", n: 7, notebook: "c24-periphrastic", title: "Who Has to Do It? The Dative",
      blurb: "The doer beside -ndus and sum stands in the dative.",
      briefing: [
        { mood: "wave",
          say: "Who has to do it, Detective? With <b>-ndus</b> and <i>sum</i>, Latin names that person in the <b>dative</b>: <i>liber mihi legendus est</i>." },
        { mood: "point",
          say: "Word for word: “The book has to be read <b>by me</b>.” Good English turns it around: “<b>I</b> have to read the book.”" },
        { mood: "think", show: "recap",
          say: "An ordinary passive keeps <i>ā</i> with the ablative: <i>liber ā mē legitur</i>. Only the <b>-ndus</b> form with <i>sum</i> takes this <b>dative of agent</b>." },
        { mood: "search",
          say: "So find the nominative: that is what has to be read, done or saved. Then find the dative: that is who has to do it." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "dat", text: "mihi legendus est: I have to read it" },
          { k: "dat", text: "the doer beside -ndus and sum: dative" },
          { k: "agent", text: "ā mē legitur: an ordinary passive, ā + abl." },
          { k: "nom", text: "the nominative: the thing to be read" },
          { k: "dat", text: "mihi, tibi, nōbīs, vōbīs; puerō, rēgī" }
        ]
      },
      questions: [
        { id: "c24-agent-1", type: "choice", shuffle: true,
          prompt: "In <i>Liber mihi legendus est</i>, which word tells who has to do the reading?",
          options: forms(["mihi", "Liber", "legendus", "est"]), answer: "mihi",
          whyNot: {
            "Liber": "<i>Liber</i> is the subject: the thing that has to be read.",
            "legendus": "<i>Legendus</i> says what has to be done: “to be read”.",
            "est": "<i>Est</i> is the verb’s second half. It goes with <i>liber</i>, not with the reader."
          },
          clues: [
            { say: "The book is read; it does not read.", eliminates: "Liber" },
            { say: "Look for a person.", eliminates: "est" }
          ],
          why: "<i>Mihi</i> is the dative of agent: “by me”. “The book has to be read by me”, that is, “I have to read the book.”" },
        { id: "c24-agent-2", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [S(n("Labor", "nom", "labor")), T(da("tibi", "tū")), nd("faciendus", "faciō", "to be done", "Labor"), P(v("est", "sum", "is"), ".")],
          translation: "<b>You (sg.)</b> have to do the work.",
          options: opts(["dagent", "dat", "agent", "means"]), answer: "dagent",
          whyNot: {
            dat: "Nothing is given or told “to you” here. Beside <b>-ndus</b> and <i>est</i>, the dative names the doer.",
            agent: "The ablative agent is <i>ā tē</i>, with an ordinary passive. <i>Tibi</i> is dative.",
            means: "A means is a thing, in the ablative. <i>Tibi</i> is a person, in the dative."
          },
          clues: [
            { say: "<i>Tibi</i> is no ablative: that would be <i>tē</i>.", eliminates: "agent" },
            { say: "No tool is named: <i>tibi</i> is a person.", eliminates: "means" }
          ],
          why: "<b>Tibi</b> is the dative of agent: the one who has to do it. “The work has to be done by you”: “You have to do the work.”" },
        { id: "c24-agent-3", type: "choice", shuffle: true,
          prompt: MUST("Puer mātrī vocandus est"),
          options: meanings([["m", "Mother has to call the boy"], ["b", "The boy has to call his mother"], ["called", "Mother has called the boy"], ["calling", "Mother is calling the boy"]]), answer: "m",
          whyNot: {
            b: "<i>Puer</i> is nominative: the one to be called. The caller is the dative, <i>mātrī</i>.",
            called: "“Has called” would be a perfect. <b>-ndus</b> with <i>est</i> is a duty still to be done.",
            calling: "“Is calling” is a plain present. <b>-ndus</b> with <i>est</i> says “has to”."
          },
          clues: [
            { say: "<i>Puer</i> is nominative: the one to be called.", eliminates: "b" },
            { say: "<b>-nd-</b>: a duty, not done yet.", eliminates: "called" }
          ],
          why: "Word for word: “The boy has to be called <b>by mother</b>.” The dative <i>mātrī</i> names the doer: “Mother has to call the boy.”" },
        { id: "c24-agent-4", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>I</u> have to help mother.”" + GAP_PROMPT,
          words: [S(n("Māter", "nom", "māter")), T(da("mihi", "ego", { g: "I, me" })), nd("iuvanda", "iuvō", "to be helped", "Māter"), P(v("est", "sum", "is"), ".")],
          translation: "<b>I</b> have to help mother.",
          options: forms(["mihi", "ā mē", "mē", "ego"]), answer: "mihi",
          whyNot: {
            "ā mē": "<i>Ā mē</i> is the agent of an ordinary passive: <i>māter ā mē iuvātur</i>. With <b>-nda</b>: dative.",
            "mē": "<i>Mē</i> is accusative or ablative. The doer beside <b>-ndus</b> and <i>est</i> is dative.",
            "ego": "<i>Ego</i> is nominative, but the subject here is <i>māter</i>: <i>iuvanda</i> agrees with it."
          },
          clues: [
            { say: "<i>Iuvanda</i> agrees with <i>māter</i>: that is the subject.", eliminates: "ego" },
            { say: "With <b>-ndus</b> and <i>sum</i>, no <i>ā</i> is used.", eliminates: "ā mē" }
          ],
          why: "The doer beside <b>-ndus</b> and <i>est</i> stands in the dative: <i>mihi</i>. “Mother has to be helped by me.”" },
        { id: "c24-agent-5", type: "choice", shuffle: true,
          prompt: "Which is Latin for “The horse is being led by the boy”?",
          options: forms(["Equus ā puerō dūcitur.", "Equus puerō dūcitur.", "Equus puerō dūcendus est.", "Equus ā puerō dūcendus est."]), answer: "Equus ā puerō dūcitur.",
          whyNot: {
            "Equus puerō dūcitur.": "An ordinary passive names its doer after <i>ā</i>: <i>ā puerō</i>.",
            "Equus puerō dūcendus est.": "That says more: “The boy <b>has to</b> lead the horse.”",
            "Equus ā puerō dūcendus est.": "“Is being led” is the plain present passive, <i>dūcitur</i>. And beside <b>-ndus</b> the doer is dative."
          },
          clues: [
            { say: "“Is being led” has no “has to” in it.", eliminates: "Equus puerō dūcendus est." },
            { say: "An ordinary passive takes <i>ā</i> with its doer.", eliminates: "Equus puerō dūcitur." }
          ],
          why: "An ordinary passive, <i>dūcitur</i>, names its doer with <i>ā</i> and the ablative: <i>ā puerō</i>. Only <b>-ndus</b> with <i>sum</i> takes the dative." },
        { id: "c24-agent-6", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [S(n("Carmen", "nom", "carmen")), T(da("puerō", "puer")), nd("legendum", "legō", "to be read", "Carmen"), P(v("est", "sum", "is"), ".")],
          translation: "<b>The boy</b> has to read the poem.",
          options: meanings([["dat", "Dative singular"], ["abl", "Ablative singular"], ["nom", "Nominative singular"], ["gen", "Genitive singular"]]), answer: "dat",
          whyNot: {
            abl: "<i>Puerō</i> can be ablative, but a doer in the ablative needs <i>ā</i>. Beside <b>-ndus</b> it is dative.",
            nom: "The nominative is <i>puer</i>. The subject here is <i>carmen</i>.",
            gen: "The genitive is <i>puerī</i>."
          },
          clues: [
            { say: "No <i>ā</i> stands before <i>puerō</i>.", eliminates: "abl" },
            { say: "The subject is <i>carmen</i>.", eliminates: "nom" }
          ],
          why: "<b>Puerō</b> is dative or ablative in form. Beside <i>legendum est</i>, with no <i>ā</i>, it is the dative of agent: the boy has to read." },
        { id: "c24-agent-7", type: "choice", shuffle: true,
          prompt: "Which is Latin for “We have to save the ship”?",
          options: forms(["Nāvis nōbīs servanda est.", "Nāvis ā nōbīs servanda est.", "Nāvis nōbīs servāta est.", "Nāvis nōs servanda est."]), answer: "Nāvis nōbīs servanda est.",
          whyNot: {
            "Nāvis ā nōbīs servanda est.": "Beside <b>-ndus</b> and <i>est</i> the doer is dative, with no <i>ā</i>: <i>nōbīs</i> alone.",
            "Nāvis nōbīs servāta est.": "<i>Servāta est</i> is the perfect passive: “has been saved”. No “have to” in it.",
            "Nāvis nōs servanda est.": "<i>Nōs</i> is nominative or accusative. The doer beside <b>-ndus</b> is dative: <i>nōbīs</i>."
          },
          clues: [
            { say: "The saving is still to be done: <b>-nd-</b>.", eliminates: "Nāvis nōbīs servāta est." },
            { say: "The doer beside <b>-ndus</b> takes no preposition.", eliminates: "Nāvis ā nōbīs servanda est." }
          ],
          why: "<i>Nāvis</i> is the subject, <i>servanda est</i> the duty, <i>nōbīs</i> the dative of agent: “The ship has to be saved by us.”" },
        { id: "c24-agent-8", type: "choice", shuffle: true,
          prompt: "<i>Mīlitēs imperātōrī laudandī sunt.</i> Who has to do the praising?",
          options: meanings([["general", "The general"], ["sol", "The soldiers"], ["none", "No one is named"], ["we", "We do"]]), answer: "general",
          whyNot: {
            sol: "<i>Mīlitēs</i> is nominative: the soldiers are the ones to be praised.",
            none: "The doer is named: the dative <i>imperātōrī</i>.",
            we: "“We” would be <i>nōbīs</i>. The dative here is <i>imperātōrī</i>."
          },
          clues: [
            { say: "<i>Laudandī</i> agrees with <i>mīlitēs</i>: they are praised.", eliminates: "sol" },
            { say: "A dative stands in the sentence.", eliminates: "none" }
          ],
          why: "<i>Imperātōrī</i> is the dative of agent: “The soldiers have to be praised by the general”, “The general has to praise the soldiers.”" },
        { id: "c24-agent-9", type: "sentence", shuffle: true,
          prompt: "What does the highlighted <i>nōbīs</i> tell?",
          words: [S(n("Via", "nom", "via")), T(n("nōbīs", "dat", "ego", { g: "we, us" })), AB("ā"), n("duce", "agent", "dux"), P(pv("ostenditur", "ostendō", "is shown"), ".")],
          translation: "The way is shown <b>to us</b> by the leader.",
          options: meanings([["tow", "To whom the way is shown"], ["doe", "Who has to show the way"], ["byw", "By whom the way is shown"], ["whs", "Whose way it is"]]), answer: "tow",
          whyNot: {
            "doe": "<i>Ostenditur</i> is an ordinary passive: its <b>nd</b> is in the stem, <b>ostend-</b>. “Has to be shown”: <i>ostendenda est</i>.",
            "byw": "The one who shows it is <i>ā duce</i>: <i>ā</i> and an ablative, “by the leader”.",
            "whs": "“Our way” would be <i>via nostra</i>. <i>Nōbīs</i> is “to us”."
          },
          clues: [
            { say: "<i>Ā duce</i> names the one who shows it.", eliminates: "byw" },
            { say: "<i>Ostenditur</i> is an ordinary passive in <b>-tur</b>: no duty.", eliminates: "doe" }
          ],
          why: "<b>Nōbīs</b> is a plain dative: “to us”. <i>Ostenditur</i> is an ordinary passive: its doer is <i>ā duce</i>. A dative is the doer only beside <b>-ndus</b> and <i>sum</i>." },
        { id: "c24-agent-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>citizens</u> have to listen to the king.”" + GAP_PROMPT,
          words: [S(n("Rēx", "nom", "rēx")), T(da("cīvibus", "cīvis")), nd("audiendus", "audiō", "to be heard", "Rēx"), P(v("est", "sum", "is"), ".")],
          translation: "The <b>citizens</b> have to listen to the king.",
          options: forms(["cīvibus", "cīvēs", "cīvium", "cīve"]), answer: "cīvibus",
          whyNot: {
            "cīvēs": "<i>Cīvēs</i> is nominative or accusative. The subject is <i>rēx</i>; the doers stand in the dative.",
            "cīvium": "<i>Cīvium</i> is genitive: “of the citizens”.",
            "cīve": "<i>Cīve</i> is ablative, and one citizen. The doers are several, in the dative: <b>-ibus</b>."
          },
          clues: [
            { say: "The subject is <i>rēx</i>: <i>audiendus</i> agrees with it.", eliminates: "cīvēs" },
            { say: "Several citizens: a plural form.", eliminates: "cīve" }
          ],
          why: "The doers beside <b>-ndus</b> and <i>est</i> stand in the dative: <i>cīvibus</i>. “The king has to be heard by the citizens.”" },
        { id: "c24-agent-11", type: "choice", shuffle: true,
          prompt: MUST("Officium vōbīs faciendum est"),
          options: meanings([["yp", "You (pl.) have to do your duty"], ["we", "We have to do our duty"], ["did", "You (pl.) have done your duty"], ["for", "Duty is done for you (pl.)"]]), answer: "yp",
          whyNot: {
            we: "“We” would be <i>nōbīs</i>. <i>Vōbīs</i> is “you (pl.)”.",
            did: "“Have done” is a perfect. <b>-ndus</b> with <i>est</i> is a duty still to be done.",
            "for": "“Is done” is an ordinary passive. <b>-ndus</b> with <i>est</i> says “has to be done”, and its dative is the doer."
          },
          clues: [
            { say: "<i>Vōbīs</i>: “you (pl.)”.", eliminates: "we" },
            { say: "<b>-nd-</b>: a duty, not done yet.", eliminates: "did" }
          ],
          why: "Word for word: “Duty has to be done <b>by you (pl.)</b>.” In good English: “You (pl.) have to do your duty.”" },
        { id: "c24-agent-12", type: "choice", shuffle: true, gap: true,
          prompt: "“The farmers have <u>to lead</u> the horses.”" + GAP_PROMPT,
          words: [S(n("Equī", "nom", "equus")), da("agricolīs", "agricola"), T(nd("dūcendī", "dūcō", "to be led", "Equī")), P(v("sunt", "sum", "are"), ".")],
          translation: "The farmers have <b>to lead</b> the horses.",
          options: forms(["dūcendī", "dūcendīs", "dūcendus", "dūcendōs"]), answer: "dūcendī",
          whyNot: {
            "dūcendīs": "<i>Dūcendīs</i> would agree with <i>agricolīs</i>. The form agrees with the subject, <i>equī</i>.",
            "dūcendus": "<i>Dūcendus</i> is singular. The subject, <i>equī</i>, is plural.",
            "dūcendōs": "<i>Dūcendōs</i> is accusative. The subject, <i>equī</i>, is nominative."
          },
          clues: [
            { say: "The horses are the ones to be led.", eliminates: "dūcendīs" },
            { say: "<i>Sunt</i>: a plural subject.", eliminates: "dūcendus" }
          ],
          why: "The <b>-ndus</b> form agrees with the subject, <i>equī</i>, not with the doers. <i>Agricolīs</i> is the dative of agent." },
        { id: "c24-agent-13", type: "choice", shuffle: true,
          prompt: "<i>Hoc faciendum est.</i> Who has to do it?",
          options: meanings([["open", "No one is named"], ["this", "“This” has to do it"], ["you", "You (sg.)"], ["he", "He / she / it"]]), answer: "open",
          whyNot: {
            "this": "<i>Hoc</i>, “this”, is the thing to be done, not the doer.",
            you: "“You (sg.)” would be the dative <i>tibi</i>. No dative stands here.",
            he: "<i>Est</i> goes with <i>hoc</i>, the thing to be done. A doer would stand in the dative."
          },
          clues: [
            { say: "Look for a dative: there is none.", eliminates: "you" },
            { say: "<i>Hoc</i> is the thing to be done.", eliminates: "this" }
          ],
          why: "With no dative, the doer is left open: “This has to be done.” Add <i>mihi</i>, and it is “I have to do this.”" },
        { id: "c24-agent-14", type: "choice", shuffle: true,
          prompt: "Which is Latin for “The king has to receive the gift”?",
          options: forms(["Dōnum rēgī accipiendum est.", "Rēx dōnō accipiendus est.", "Dōnum rēx accipiendum est.", "Dōnum ā rēge accipitur."]), answer: "Dōnum rēgī accipiendum est.",
          whyNot: {
            "Rēx dōnō accipiendus est.": "That turns it around: “The gift has to receive the king.”",
            "Dōnum rēx accipiendum est.": "Two nominatives: <i>rēx</i> must be dative, <i>rēgī</i>, to name the doer.",
            "Dōnum ā rēge accipitur.": "An ordinary passive: “The gift is being received by the king.” No “has to” in it."
          },
          clues: [
            { say: "The gift is the thing received: the nominative.", eliminates: "Rēx dōnō accipiendus est." },
            { say: "“Has to” needs <b>-nd-</b>.", eliminates: "Dōnum ā rēge accipitur." }
          ],
          why: "English subject, Latin dative: “the king has to” becomes <i>rēgī</i>. The gift, the thing received, is the nominative." }
      ]
    },
    /* ============================ FILE 8 ============================ */
    {
      id: "c24-was", n: 8, title: "Had To, Will Have To", notebook: "c24-periphrastic",
      blurb: "The duty in the past and the future, in all six persons.",
      briefing: [
        { mood: "wave",
          say: "The duty can lie in the past or in the future, Detective. Only <i>sum</i> changes: <i>legendus est</i>, <i>legendus erat</i>, <i>legendus erit</i>." },
        { mood: "point",
          say: "<i>Erat</i>: “<b>had to be</b> read”. <i>Erit</i>: “<b>will have to be</b> read”. The <b>-ndus</b> form stays as it is." },
        { mood: "think", show: "recap",
          say: "And <i>sum</i> has all six persons: <i>monendus sum</i>, “I have to be warned”; <i>monendī erāmus</i>, “we had to be warned”." },
        { mood: "search", point: "notebook",
          say: "Read the form of <i>sum</i> for the time and the person. Read the <b>-ndus</b> ending for one or several. Your <b>Notebook</b> has the whole chart." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "legendus est: has to be read" },
          { k: "verb", text: "legendus erat: had to be read" },
          { k: "verb", text: "legendus erit: will have to be read" },
          { k: "verb", text: "monendus sum: I have to be warned" },
          { k: "verb", text: "monendī erāmus: we had to be warned" }
        ]
      },
      questions: [
        { id: "c24-was-1", type: "choice", shuffle: true,
          prompt: MUST("Liber legendus erat"),
          options: meanings([["had", "The book had to be read"], ["has", "The book has to be read"], ["will", "The book will have to be read"], ["hadbeen", "The book had been read"]]), answer: "had",
          whyNot: {
            has: "“Has to be” is <i>legendus est</i>. <i>Erat</i> is past: “had to be”.",
            will: "“Will have to be” is <i>legendus erit</i>. <i>Erat</i> is past.",
            hadbeen: "“Had been read” is <i>lēctus erat</i>, with the perfect participle. <b>-nd-</b> was still to be done."
          },
          clues: [
            { say: "<i>Erat</i> is a past form of <i>sum</i>.", eliminates: "will" },
            { say: "The perfect participle would be <i>lēctus</i>.", eliminates: "hadbeen" }
          ],
          why: "<i>Erat</i> puts the duty in the past: “The book <b>had to be</b> read.” The <b>-ndus</b> form does not change." },
        { id: "c24-was-2", type: "choice", shuffle: true, gap: true,
          prompt: "“We <u>will have</u> to save the city.”" + GAP_PROMPT,
          words: [S(n("Urbs", "nom", "urbs")), da("nōbīs", "ego", { g: "we, us" }), nd("servanda", "servō", "to be saved", "Urbs"), P(T(v("erit", "sum", "will be")), ".")],
          translation: "We <b>will have</b> to save the city.",
          options: forms(["erit", "erat", "est", "erunt"]), answer: "erit",
          whyNot: {
            "erat": "<i>Erat</i> is past: “we had to save the city”.",
            "est": "<i>Est</i> is present: “we have to save the city”.",
            "erunt": "<i>Erunt</i> is plural. The subject, <i>urbs</i>, is one city."
          },
          clues: [
            { say: "“Will” looks ahead: a future form of <i>sum</i>.", eliminates: "erat" },
            { say: "<i>Urbs</i> is one city.", eliminates: "erunt" }
          ],
          why: "<i>Erit</i>, the future of <i>sum</i>, puts the duty ahead: “The city <b>will have to be</b> saved by us.”" },
        { id: "c24-was-3", type: "choice", shuffle: true,
          prompt: "A girl says: “I have to be warned.” Which is her Latin?",
          options: forms(["Monenda sum.", "Monendus sum.", "Monendae sumus.", "Monita sum."]), answer: "Monenda sum.",
          whyNot: {
            "Monendus sum.": "<i>Monendus</i> is masculine: a boy would say that. A girl says <i>monenda</i>.",
            "Monendae sumus.": "<i>Monendae sumus</i> is “we have to be warned”: several girls.",
            "Monita sum.": "<i>Monita sum</i> is the perfect passive: “I have been warned”."
          },
          clues: [
            { say: "“I”: one person, and <i>sum</i>.", eliminates: "Monendae sumus." },
            { say: "The warning is still to come: <b>-nd-</b>.", eliminates: "Monita sum." }
          ],
          why: "The <b>-ndus</b> form agrees with the speaker: a girl says <i>monenda sum</i>, a boy <i>monendus sum</i>." },
        { id: "c24-was-4", type: "choice", shuffle: true, gap: true,
          prompt: "“You (sg.) <u>have</u> to be praised.”" + GAP_PROMPT,
          words: [S(n("Tū", "nom", "tū")), nd("laudanda", "laudō", "to be praised", "Tū"), P(T(v("es", "sum", "you (sg.) are")), ".")],
          translation: "You (sg.) <b>have</b> to be praised.",
          options: forms(["es", "est", "sum", "eris"]), answer: "es",
          whyNot: {
            "est": "<i>Est</i> is “he / she / it is”. With <i>tū</i> the form is <i>es</i>.",
            "sum": "<i>Sum</i> is “I am”. With <i>tū</i> the form is <i>es</i>.",
            "eris": "<i>Eris</i> is future: “you (sg.) will have to be praised”."
          },
          clues: [
            { say: "<i>Tū</i> is “you (sg.)”.", eliminates: "sum" },
            { say: "“Have to”: the duty is now.", eliminates: "eris" }
          ],
          why: "<i>Es</i> is the present of <i>sum</i> for <i>tū</i>. <i>Laudanda</i> shows that a girl or a woman is spoken to." },
        { id: "c24-was-5", type: "choice", shuffle: true,
          prompt: "Which is Latin for “We have to be called”?",
          options: forms(["Vocandī sumus.", "Vocandī estis.", "Vocandus sum.", "Vocātī sumus."]), answer: "Vocandī sumus.",
          whyNot: {
            "Vocandī estis.": "<i>Estis</i> is “you (pl.) are”: “you (pl.) have to be called”.",
            "Vocandus sum.": "That is one person: “I have to be called.”",
            "Vocātī sumus.": "<i>Vocātī sumus</i> is the perfect passive: “we have been called”."
          },
          clues: [
            { say: "“We” is more than one person.", eliminates: "Vocandus sum." },
            { say: "The calling is still to come: <b>-nd-</b>.", eliminates: "Vocātī sumus." }
          ],
          why: "<i>Vocandī sumus</i>: the plural <b>-ī</b> and <i>sumus</i>, “we are”. “We have to be called.”" },
        { id: "c24-was-6", type: "choice", shuffle: true,
          prompt: MUST("Docendī estis"),
          options: meanings([["yp", "You (pl.) have to be taught"], ["we", "We have to be taught"], ["been", "You (pl.) have been taught"], ["ys", "You (sg.) have to be taught"]]), answer: "yp",
          whyNot: {
            we: "“We” would be <i>docendī sumus</i>. <i>Estis</i> is “you (pl.) are”.",
            been: "“Have been taught” is <i>doctī estis</i>, with the perfect participle.",
            ys: "One person would be <i>docendus es</i>. <b>-ī</b> and <i>estis</i> are plural."
          },
          clues: [
            { say: "<i>Estis</i> is no form for “we”.", eliminates: "we" },
            { say: "<b>-ī</b> and <i>estis</i>: more than one.", eliminates: "ys" }
          ],
          why: "<i>Estis</i> is “you (pl.) are”, and <b>-ī</b> is plural: “You (pl.) <b>have to be</b> taught.”" },
        { id: "c24-was-7", type: "choice", shuffle: true, gap: true,
          prompt: "“I <u>had</u> to be helped.”" + GAP_PROMPT,
          words: [S(n("Ego", "nom", "ego")), nd("iuvandus", "iuvō", "to be helped", "Ego"), P(T(v("eram", "sum", "I was")), ".")],
          translation: "I <b>had</b> to be helped.",
          options: forms(["eram", "erō", "sum", "erat"]), answer: "eram",
          whyNot: {
            "erō": "<i>Erō</i> is future: “I will have to be helped”.",
            "sum": "<i>Sum</i> is present: “I have to be helped”.",
            "erat": "<i>Erat</i> is “he / she / it was”. With <i>ego</i> the form is <i>eram</i>."
          },
          clues: [
            { say: "“Had to”: a past form of <i>sum</i>.", eliminates: "erō" },
            { say: "<i>Ego</i> is “I”.", eliminates: "erat" }
          ],
          why: "<i>Eram</i>, “I was”, puts the duty in the past: “I <b>had to be</b> helped.”" },
        { id: "c24-was-8", type: "choice", shuffle: true,
          prompt: MUST("Vocandus erās"),
          options: meanings([["had", "You (sg.) had to be called"], ["has", "You (sg.) have to be called"], ["will", "You (sg.) will have to be called"], ["he", "He had to be called"]]), answer: "had",
          whyNot: {
            has: "“Have to be” is <i>vocandus es</i>. <i>Erās</i> is past.",
            will: "“Will have to be” is <i>vocandus eris</i>. <i>Erās</i> is past.",
            he: "“He had to be called” is <i>vocandus erat</i>. <i>Erās</i> is “you (sg.) were”."
          },
          clues: [
            { say: "<i>Erās</i>: “you (sg.) were”.", eliminates: "he" },
            { say: "<i>Erās</i> is a past form.", eliminates: "will" }
          ],
          why: "<i>Erās</i>, “you (sg.) were”, puts the duty in the past: “You (sg.) <b>had to be</b> called.”" },
        { id: "c24-was-9", type: "choice", shuffle: true,
          prompt: "Which is Latin for “We had to be warned”?",
          options: forms(["Monendī erāmus.", "Monendī erimus.", "Monendī sumus.", "Monitī erāmus."]), answer: "Monendī erāmus.",
          whyNot: {
            "Monendī erimus.": "<i>Erimus</i> is future: “we will have to be warned”.",
            "Monendī sumus.": "<i>Sumus</i> is present: “we have to be warned”.",
            "Monitī erāmus.": "<i>Monitī erāmus</i> is the pluperfect passive: “we had been warned”."
          },
          clues: [
            { say: "“Had to” needs a past form of <i>sum</i>.", eliminates: "Monendī erimus." },
            { say: "The warning was still to come: <b>-nd-</b>.", eliminates: "Monitī erāmus." }
          ],
          why: "<i>Erāmus</i>, “we were”, with the <b>-ndus</b> form: “We <b>had to be</b> warned.”" },
        { id: "c24-was-10", type: "choice", shuffle: true, gap: true,
          prompt: "“You (pl.) <u>had</u> to be saved.”" + GAP_PROMPT,
          words: [S(n("Vōs", "nom", "tū", { g: "you (pl.)" })), nd("servandī", "servō", "to be saved", "Vōs"), P(T(v("erātis", "sum", "you (pl.) were")), ".")],
          translation: "You (pl.) <b>had</b> to be saved.",
          options: forms(["erātis", "eritis", "estis", "erant"]), answer: "erātis",
          whyNot: {
            "eritis": "<i>Eritis</i> is future: “you (pl.) will have to be saved”.",
            "estis": "<i>Estis</i> is present: “you (pl.) have to be saved”.",
            "erant": "<i>Erant</i> is “they were”. With <i>vōs</i> the form is <i>erātis</i>."
          },
          clues: [
            { say: "“Had to”: a past form of <i>sum</i>.", eliminates: "eritis" },
            { say: "<i>Vōs</i> is “you (pl.)”.", eliminates: "erant" }
          ],
          why: "<i>Erātis</i>, “you (pl.) were”, puts the duty in the past: “You (pl.) <b>had to be</b> saved.”" },
        { id: "c24-was-11", type: "sentence", shuffle: true, prompt: MUST("servandae erant"),
          words: [S(n("Nāvēs", "nom", "nāvis")), da("nautīs", "nauta"), T(nd("servandae", "servō", "to be saved", "Nāvēs")), P(v("erant", "sum", "were"), ".")],
          translation: "The ships <b>had to be saved</b> by the sailors.",
          options: meanings([["had", "had to be saved"], ["has", "have to be saved"], ["hadbeen", "had been saved"], ["will", "will have to be saved"]]), answer: "had",
          whyNot: {
            has: "“Have to be” is <i>servandae sunt</i>. <i>Erant</i> is past.",
            hadbeen: "“Had been saved” is <i>servātae erant</i>, with the perfect participle.",
            will: "“Will have to be” is <i>servandae erunt</i>. <i>Erant</i> is past."
          },
          clues: [
            { say: "<i>Erant</i> is a past form of <i>sum</i>.", eliminates: "will" },
            { say: "The perfect participle would be <i>servātae</i>.", eliminates: "hadbeen" }
          ],
          why: "<i>Erant</i> puts the duty in the past: “had to be saved”. The doers are in the dative: the sailors had to save the ships." },
        { id: "c24-was-12", type: "choice", shuffle: true,
          prompt: MUST("Audiendus erō"),
          options: meanings([["will", "I will have to be heard"], ["had", "I had to be heard"], ["plain", "I will be heard"], ["willhave", "I will have been heard"]]), answer: "will",
          whyNot: {
            had: "“Had to be” is <i>audiendus eram</i>. <i>Erō</i> is future.",
            plain: "“I will be heard” is one word, <i>audiar</i>, with no “have to” in it.",
            willhave: "“Will have been heard” is <i>audītus erō</i>, with the perfect participle."
          },
          clues: [
            { say: "<i>Erō</i> is a future form of <i>sum</i>.", eliminates: "had" },
            { say: "The perfect participle would be <i>audītus</i>.", eliminates: "willhave" }
          ],
          why: "<i>Erō</i>, “I will be”, puts the duty ahead: “I <b>will have to be</b> heard.”" },
        { id: "c24-was-13", type: "choice", shuffle: true, gap: true,
          prompt: "“You (sg.) <u>will have</u> to be warned.”" + GAP_PROMPT,
          words: [S(n("Tū", "nom", "tū")), nd("monendus", "moneō", "to be warned", "Tū"), P(T(v("eris", "sum", "you (sg.) will be")), ".")],
          translation: "You (sg.) <b>will have</b> to be warned.",
          options: forms(["eris", "erās", "es", "erit"]), answer: "eris",
          whyNot: {
            "erās": "<i>Erās</i> is past: “you (sg.) had to be warned”.",
            "es": "<i>Es</i> is present: “you (sg.) have to be warned”.",
            "erit": "<i>Erit</i> is “he / she / it will be”. With <i>tū</i> the form is <i>eris</i>."
          },
          clues: [
            { say: "“Will”: a future form of <i>sum</i>.", eliminates: "erās" },
            { say: "<i>Tū</i> is “you (sg.)”.", eliminates: "erit" }
          ],
          why: "<i>Eris</i>, “you (sg.) will be”, puts the duty ahead: “You (sg.) <b>will have to be</b> warned.”" },
        { id: "c24-was-14", type: "choice", shuffle: true,
          prompt: "Which is Latin for “We will have to be helped”?",
          options: forms(["Iuvandī erimus.", "Iuvandī erāmus.", "Iuvandī eritis.", "Iuvābimur."]), answer: "Iuvandī erimus.",
          whyNot: {
            "Iuvandī erāmus.": "<i>Erāmus</i> is past: “we had to be helped”.",
            "Iuvandī eritis.": "<i>Eritis</i> is “you (pl.) will be”: “you (pl.) will have to be helped”.",
            "Iuvābimur.": "<i>Iuvābimur</i> is the plain future passive: “we will be helped”. No “have to” in it."
          },
          clues: [
            { say: "“Have to” needs <b>-nd-</b>.", eliminates: "Iuvābimur." },
            { say: "“Will” looks ahead, not back.", eliminates: "Iuvandī erāmus." }
          ],
          why: "<i>Erimus</i>, “we will be”, with the <b>-ndus</b> form: “We <b>will have to be</b> helped.”" },
        { id: "c24-was-15", type: "choice", shuffle: true,
          prompt: MUST("Dūcendī eritis"),
          options: meanings([["fp", "You (pl.) will have to be led"], ["ip", "You (pl.) had to be led"], ["sg", "You (sg.) will have to be led"], ["plain", "You (pl.) will be led"]]), answer: "fp",
          whyNot: {
            ip: "“Had to be” is <i>dūcendī erātis</i>. <i>Eritis</i> is future.",
            sg: "One person would be <i>dūcendus eris</i>. <b>-ī</b> and <i>eritis</i> are plural.",
            plain: "“You (pl.) will be led” is one word, <i>dūcēminī</i>, with no “have to” in it."
          },
          clues: [
            { say: "<i>Eritis</i> is a future form of <i>sum</i>.", eliminates: "ip" },
            { say: "<b>-ī</b> and <i>eritis</i>: more than one.", eliminates: "sg" }
          ],
          why: "<i>Eritis</i>, “you (pl.) will be”, with the plural <b>-ī</b>: “You (pl.) <b>will have to be</b> led.”" },
        { id: "c24-was-16", type: "choice", shuffle: true, gap: true,
          prompt: "“The gifts <u>will have</u> to be sent.”" + GAP_PROMPT,
          words: [S(n("Dōna", "nom", "dōnum")), nd("mittenda", "mittō", "to be sent", "Dōna"), P(T(v("erunt", "sum", "will be")), ".")],
          translation: "The gifts <b>will have</b> to be sent.",
          options: forms(["erunt", "erant", "sunt", "erit"]), answer: "erunt",
          whyNot: {
            "erant": "<i>Erant</i> is past: “had to be sent”.",
            "sunt": "<i>Sunt</i> is present: “have to be sent”.",
            "erit": "<i>Erit</i> is singular. <i>Dōna</i> is several gifts."
          },
          clues: [
            { say: "“Will”: a future form of <i>sum</i>.", eliminates: "erant" },
            { say: "<i>Dōna</i> is plural.", eliminates: "erit" }
          ],
          why: "<i>Erunt</i>, “they will be”, puts the duty ahead: “The gifts <b>will have to be</b> sent.”" }
      ]
    },
    /* ============================ FILE 9 ============================ */
    {
      id: "c24-words", n: 9, title: "Generals, Stories, New Words",
      blurb: "Nine nouns and three small words.",
      briefing: [
        { mood: "wave",
          say: "New words for the casebook, Detective: <i>fābula</i> “story”, <i>imperātor</i> “general”, <i>imperium</i> “command, power”, <i>vulnus</i> “wound”." },
        { mood: "point",
          say: "<i>Perfugium</i> is “refuge, shelter”, <i>sōlācium</i> “comfort”. <i>Vulnus, vulneris</i> is neuter and hides its stem, like <i>corpus, corporis</i>." },
        { mood: "think", show: "recap",
          say: "<i>Carthāgō, Carthāginis</i>, feminine, is Carthage, a great sea city in North Africa. <i>Servus</i> is “slave”; a woman is a <i>serva</i>." },
        { mood: "point",
          say: "<i>Posteā</i> is “afterwards”. <i>Ut</i> with an indicative verb is “as” or “when”: <i>ut dīxī</i>, “as I said”; <i>ut vēnit</i>, “when he came”." },
        { mood: "search",
          say: "<i>Re-</i> in front of a verb says “back” or “again”: <i>recipiō</i>, “take back”; <i>revertō</i>, “turn back”. Before a vowel it is <i>red-</i>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "imperātor, imperātōris (general)" },
          { k: "nom", text: "imperium (command); perfugium (shelter)" },
          { k: "nom", text: "vulnus, vulneris, neuter (wound)" },
          { k: "nom", text: "Carthāgō, Carthāginis, f. (Carthage)" },
          { k: "nom", text: "posteā (afterwards); ut (as, when)" }
        ]
      },
      questions: [
        { id: "c24-words-1", type: "choice", shuffle: true,
          prompt: "Which word means “wound”?",
          options: forms(["vulnus", "vulgus", "virtūs", "vīta"]), answer: "vulnus",
          whyNot: {
            "vulgus": "<i>Vulgus</i> is “the common people” (chapter 21): a <b>g</b> where the wound has an <b>n</b>.",
            "virtūs": "<i>Virtūs, virtūtis</i> is “courage, virtue”.",
            "vīta": "<i>Vīta</i> is “life”."
          },
          clues: [
            { say: "English “vulgar” comes from the word for the crowd.", eliminates: "vulgus" },
            { say: "English “vital” comes from the word for life.", eliminates: "vīta" }
          ],
          why: "<b>Vulnus, vulneris</b>, n., is “wound”. English “vulnerable” means “open to a wound”. The stem is <b>vulner-</b>." },
        { id: "c24-words-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The doctor sees the soldiers’ <u>wounds</u>.”" + GAP_PROMPT,
          words: [n("Medicus", "nom", "medicus"), T(n("vulnera", "acc", "vulnus")), n("mīlitum", "gen", "mīles"), P(v("videt", "videō", "sees"), ".")],
          translation: "The doctor sees the soldiers’ <b>wounds</b>.",
          options: forms(["vulnera", "vulnus", "vulneris", "vulnerum"]), answer: "vulnera",
          whyNot: {
            "vulnus": "<i>Vulnus</i> is one wound. The soldiers have more than one.",
            "vulneris": "<i>Vulneris</i> is “of the wound”: the genitive singular.",
            "vulnerum": "<i>Vulnerum</i> is “of the wounds”. The wounds are seen: an object is needed."
          },
          clues: [
            { say: "More than one wound is seen.", eliminates: "vulnus" },
            { say: "The wounds are the object, not “of the wounds”.", eliminates: "vulnerum" }
          ],
          why: "<b>Vulnus</b> is neuter: its plural subject and object end in <b>-a</b> on the stem <b>vulner-</b>: <b>vulnera</b>, like <i>corpora</i>." },
        { id: "c24-words-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>general</u> gave the soldiers a signal.”" + WORD_PROMPT,
          words: [T(n("Imperātor", "nom", "imperātor")), n("mīlitibus", "dat", "mīles"), n("signum", "acc", "signum"), P(v("dedit", "dō", "gave"), ".")],
          translation: "The <b>general</b> gave the soldiers a signal.",
          options: forms(["Imperātor", "Imperium", "Imperātōrem", "Imperātōris"]), answer: "Imperātor",
          whyNot: {
            "Imperium": "<i>Imperium</i> is “command, power”: what a general holds, not the general.",
            "Imperātōrem": "<i>Imperātōrem</i> is the object form. The general gives: he is the subject.",
            "Imperātōris": "<i>Imperātōris</i> is “of the general”: the genitive."
          },
          clues: [
            { say: "A person gives the signal, not a power.", eliminates: "Imperium" },
            { say: "The general does the giving: the subject.", eliminates: "Imperātōrem" }
          ],
          why: "<b>Imperātor, imperātōris</b>, m., is “general, commander”. English “emperor” comes from it. The one who gives is the subject." },
        { id: "c24-words-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The king holds great <u>power</u>.”" + WORD_PROMPT,
          words: [n("Rēx", "nom", "rēx"), A(n("magnum", "acc", "magnus"), "imperium"), T(n("imperium", "acc", "imperium")), P(v("tenet", "teneō", "holds"), ".")],
          translation: "The king holds great <b>power</b>.",
          options: forms(["imperium", "imperātōrem", "imperiō", "imperiī"]), answer: "imperium",
          whyNot: {
            "imperātōrem": "<i>Imperātōrem</i> is the general: the person who holds the power, not the power.",
            "imperiō": "<i>Imperiō</i> is dative or ablative. What the king holds is the object: the accusative.",
            "imperiī": "<i>Imperiī</i> is “of power”: the genitive."
          },
          clues: [
            { say: "The power itself is asked for, not a person.", eliminates: "imperātōrem" },
            { say: "What the king holds is the object.", eliminates: "imperiō" }
          ],
          why: "<b>Imperium</b>, n., is “command, power”: English “empire” comes from it. As an object beside <i>magnum</i>: <b>imperium</b>." },
        { id: "c24-words-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailor looks for <u>shelter</u> on the island.”" + WORD_PROMPT,
          words: [n("Nauta", "nom", "nauta"), T(n("perfugium", "acc", "perfugium")), IN(), n("īnsulā", "where", "īnsula"), P(v("quaerit", "quaerō", "looks for"), ".")],
          translation: "The sailor looks for <b>shelter</b> on the island.",
          options: forms(["perfugium", "sōlācium", "perīculum", "officium"]), answer: "perfugium",
          whyNot: {
            "sōlācium": "<i>Sōlācium</i> is “comfort, relief”. The word asked for is “shelter”.",
            "perīculum": "<i>Perīculum</i> is “danger”: what the sailor wants to get away from.",
            "officium": "<i>Officium</i> is “duty, service”."
          },
          clues: [
            { say: "Danger is what a shelter keeps out.", eliminates: "perīculum" },
            { say: "A duty is no place to be safe in.", eliminates: "officium" }
          ],
          why: "<b>Perfugium</b>, n., is “refuge, shelter”: <i>per</i> with <i>fugiō</i>, the place one flees to. English “refuge” is its cousin." },
        { id: "c24-words-6", type: "choice", shuffle: true, gap: true,
          prompt: "“Books give the old man <u>comfort</u>.”" + WORD_PROMPT,
          words: [n("Librī", "nom", "liber"), n("senī", "dat", "senex"), T(n("sōlācium", "acc", "sōlācium")), P(v("dant", "dō", "give"), ".")],
          translation: "Books give the old man <b>comfort</b>.",
          options: forms(["sōlācium", "perfugium", "cōnsilium", "vulnus"]), answer: "sōlācium",
          whyNot: {
            "perfugium": "<i>Perfugium</i> is “refuge, shelter”: a place to flee to.",
            "cōnsilium": "<i>Cōnsilium</i> is “plan, advice” (chapter 4).",
            "vulnus": "<i>Vulnus</i> is “wound”: the opposite of a comfort."
          },
          clues: [
            { say: "A wound is no gift.", eliminates: "vulnus" },
            { say: "English “counsel” comes from the word for advice.", eliminates: "cōnsilium" }
          ],
          why: "<b>Sōlācium</b>, n., is “comfort, relief”. English “solace” and “console” are its cousins." },
        { id: "c24-words-7", type: "choice", shuffle: true, gap: true,
          prompt: "“Mother tells the boys a <u>story</u>.”" + WORD_PROMPT,
          words: [n("Māter", "nom", "māter"), n("puerīs", "dat", "puer"), T(n("fābulam", "acc", "fābula")), P(v("nārrat", "nārrō", "tells"), ".")],
          translation: "Mother tells the boys a <b>story</b>.",
          options: forms(["fābulam", "fāmam", "fōrmam", "fēminam"]), answer: "fābulam",
          whyNot: {
            "fāmam": "<i>Fāma</i> is “rumor, fame”. A story has <b>-bul-</b> in the middle: <i>fābula</i>.",
            "fōrmam": "<i>Fōrma</i> is “shape, beauty”.",
            "fēminam": "<i>Fēmina</i> is “woman”."
          },
          clues: [
            { say: "English “fame” comes from <i>fāma</i>.", eliminates: "fāmam" },
            { say: "English “form” comes from <i>fōrma</i>.", eliminates: "fōrmam" }
          ],
          why: "<b>Fābula</b> is “story, tale”, and also a play on the stage. English “fable” and “fabulous” come from it." },
        { id: "c24-words-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The ships <u>of Carthage</u> were many.”" + GAP_PROMPT,
          words: [n("Nāvēs", "nom", "nāvis"), T(n("Carthāginis", "gen", "Carthāgō")), A(n("multae", "nom", "multus"), "Nāvēs"), P(v("erant", "sum", "were"), ".")],
          translation: "The ships <b>of Carthage</b> were many.",
          options: forms(["Carthāginis", "Carthāgō", "Carthāginem", "Carthāginī"]), answer: "Carthāginis",
          whyNot: {
            "Carthāgō": "<i>Carthāgō</i> is the subject form: “Carthage”. Here the ships belong to it.",
            "Carthāginem": "<i>Carthāginem</i> is the object form. Nothing is done to Carthage here.",
            "Carthāginī": "<i>Carthāginī</i> is the dative: “to or for Carthage”."
          },
          clues: [
            { say: "The ships are the subject already.", eliminates: "Carthāgō" },
            { say: "Nothing is given to Carthage here.", eliminates: "Carthāginī" }
          ],
          why: "<b>Carthāgō, Carthāginis</b>, f.: the stem is <b>Carthāgin-</b>. Carthage was a great sea city in North Africa." },
        { id: "c24-words-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>slave</u> teaches the boys well.”" + WORD_PROMPT,
          words: [T(n("Servus", "nom", "servus")), n("puerōs", "acc", "puer"), x("bene", "bene", "well"), P(v("docet", "doceō", "teaches"), ".")],
          translation: "The <b>slave</b> teaches the boys well.",
          options: forms(["Servus", "Servat", "Servum", "Servī"]), answer: "Servus",
          whyNot: {
            "Servat": "<i>Servat</i> is a verb: “he / she / it saves”, from <i>servō</i>. The sentence has its verb: <i>docet</i>.",
            "Servum": "<i>Servum</i> is the object form. The slave teaches: he is the subject.",
            "Servī": "<i>Servī</i> is “of the slave” or “the slaves”. <i>Docet</i> has one subject."
          },
          clues: [
            { say: "The sentence has its verb already.", eliminates: "Servat" },
            { say: "One person teaches.", eliminates: "Servī" }
          ],
          why: "<b>Servus</b> is “slave” (a man); a woman is a <i>serva</i>. Mind the look-alike verb <i>servō</i>, “I save, keep”." },
        { id: "c24-words-10", type: "sentence", shuffle: true,
          prompt: "What is the highlighted <i>Serva</i> in this sentence?",
          words: [T(n("Serva", "nom", "serva")), n("puellīs", "dat", "puella"), n("carmen", "acc", "carmen"), P(v("legit", "legō", "reads"), ".")],
          translation: "<b>The slave</b> reads the girls a poem.",
          options: meanings([["slw", "A woman who is a slave"], ["cmd", "A command: “Save!”"], ["slm", "A man who is a slave"], ["sfe", "The word for “safe”"]]), answer: "slw",
          whyNot: {
            "cmd": "The command “save!” is <i>servā</i>, with a long <b>ā</b>, from <i>servō</i>. The verb here is <i>legit</i>.",
            "slm": "A man is a <i>servus</i>. The ending <b>-a</b> names a woman, as in <i>amīca</i> and <i>fīlia</i>.",
            "sfe": "“Safe” is <i>salva</i>, with an <b>l</b>. <i>Serva</i> is a noun."
          },
          clues: [
            { say: "The sentence has its verb: <i>legit</i>.", eliminates: "cmd" },
            { say: "“Safe” has an <b>l</b>: <i>salvus</i>.", eliminates: "sfe" }
          ],
          why: "<b>Serva</b> is a woman who is a slave: <i>servus</i> with the feminine ending, like <i>amīcus</i> and <i>amīca</i>." },
        { id: "c24-words-11", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Afterwards</u> the boys laughed.”" + WORD_PROMPT,
          words: [T(x("Posteā", "posteā", "afterwards")), n("puerī", "nom", "puer"), P(v("rīsērunt", "rīdeō", "laughed"), ".")],
          translation: "<b>Afterwards</b> the boys laughed.",
          options: forms(["Posteā", "Ante", "Post", "Numquam"]), answer: "Posteā",
          whyNot: {
            "Ante": "<i>Ante</i> is the opposite: “before, previously”.",
            "Post": "<i>Post</i> by itself wants a noun: <i>post bellum</i>, “after the war”. The adverb is longer.",
            "Numquam": "<i>Numquam</i> is “never”."
          },
          clues: [
            { say: "<i>Ante</i> is “before”.", eliminates: "Ante" },
            { say: "The boys did laugh.", eliminates: "Numquam" }
          ],
          why: "<b>Posteā</b> is “afterwards”: <i>post</i>, “after”, is inside it. An adverb: it stands by itself and needs no noun." },
        { id: "c24-words-12", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>As</u> you (sg.) see, the city is safe.”" + WORD_PROMPT,
          words: [T(x("Ut", "ut", "as, just as, when")), P(v("vidēs", "videō", "you (sg.) see"), ","), n("urbs", "nom", "urbs"), A(n("salva", "nom", "salvus"), "urbs"), P(v("est", "sum", "is"), ".")],
          translation: "<b>As</b> you (sg.) see, the city is safe.",
          options: forms(["Ut", "Et", "Aut", "Sī"]), answer: "Ut",
          whyNot: {
            "Et": "<i>Et</i> is “and”: it joins two equal things.",
            "Aut": "<i>Aut</i> is “or”.",
            "Sī": "<i>Sī</i> is “if”. Nothing is in doubt here: you do see."
          },
          clues: [
            { say: "“If” would put the seeing in doubt.", eliminates: "Sī" },
            { say: "“Or” offers a choice. There is none here.", eliminates: "Aut" }
          ],
          why: "<b>Ut</b> with an indicative verb is “as”: <i>ut vidēs</i>, “as you (sg.) see”; <i>ut dīxī</i>, “as I said”." },
        { id: "c24-words-13", type: "sentence", shuffle: true,
          prompt: "What does the highlighted <i>Ut</i> mean in this sentence?",
          words: [T(x("Ut", "ut", "as, just as, when")), n("dux", "nom", "dux"), P(v("vēnit", "veniō", "came"), ","), n("mīlitēs", "nom", "mīles"), P(v("stetērunt", "stō", "stood"), ".")],
          translation: "<b>When</b> the leader came, the soldiers stood.",
          options: meanings([["wh", "When"], ["cif", "If"], ["cand", "And"], ["cbut", "But"]]), answer: "wh",
          whyNot: {
            "cif": "“If” is <i>sī</i>. The leader did come: nothing is in doubt.",
            "cand": "“And” is <i>et</i>, with an <b>e</b>. <i>Ut</i> ties the first clause to the second as its time.",
            "cbut": "“But” is <i>sed</i> or <i>at</i>. <i>Ut</i> begins with a <b>u</b>."
          },
          clues: [
            { say: "The leader did come: no doubt here.", eliminates: "cif" },
            { say: "<i>Et</i> has an <b>e</b>.", eliminates: "cand" }
          ],
          why: "<b>Ut</b> with a past indicative often says the time: <i>Ut dux vēnit</i>, “When the leader came”. With <i>dīxī</i> or <i>vidēs</i> it is “as”." },
        { id: "c24-words-14", type: "choice", shuffle: true,
          prompt: "<i>Capiō</i> is “take”. With <i>re-</i> in front it is <i>recipiō</i>. What does it mean?",
          options: meanings([["tkb", "Take back"], ["tko", "Take out"], ["tkt", "Take to oneself, receive"], ["tkn", "Not take"]]), answer: "tkb",
          whyNot: {
            "tko": "“Take out” is <i>excipiō</i>: <i>ex</i> is “out of”.",
            "tkt": "“Take to oneself, receive” is <i>accipiō</i>: <i>ad</i> is “to”.",
            "tkn": "<i>Re-</i> does not say “not”. It says “back” or “again”."
          },
          clues: [
            { say: "<i>Ex</i> is “out of”: that is another verb.", eliminates: "tko" },
            { say: "<i>Re-</i> never says “not”.", eliminates: "tkn" }
          ],
          why: "<b>Re-</b> (before a vowel <b>red-</b>) means “back” or “again”: <b>recipiō</b>, “take back”; <i>revertō</i>, “turn back”." }
      ]
    },
    /* ============================ FILE 10 ============================ */
    {
      id: "c24-deeds", n: 10, title: "Take, Drive, Tell: New Verbs",
      blurb: "Eight verbs to learn.",
      briefing: [
        { mood: "wave",
          say: "Eight new verbs, Detective. Three are <i>capiō</i> with something in front: <i>accipiō</i> “receive”, <i>excipiō</i> “take out”, <i>recipiō</i> “take back”." },
        { mood: "point",
          say: "In a compound <i>cap-</i> becomes <i>-cip-</i> and <i>captum</i> becomes <i>-ceptum</i>: <i>accipiō, accēpī, acceptum</i>. English keeps it: accept, except." },
        { mood: "think", show: "recap",
          say: "<i>Pellō, pepulī, pulsum</i> is “push, drive”. <i>Expellō, expulī, expulsum</i> is “drive out”: the compound drops the doubled <i>pe-</i>." },
        { mood: "point",
          say: "<i>Nārrō</i>, “tell”, goes like <i>laudō</i>. <i>Quaerō, quaesīvī, quaesītum</i> is “look for, ask”: English “question” comes from its fourth part." },
        { mood: "search",
          say: "<i>Rīdeō, rīdēre, rīsī, rīsum</i> is “laugh”. It goes like <i>moneō</i>: <i>rīdet</i>, “laughs”; <i>rīdēbit</i>, “will laugh”. Let’s put the verbs to work." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "accipiō, accēpī, acceptum (receive)" },
          { k: "verb", text: "excipiō (take out); recipiō (take back)" },
          { k: "verb", text: "pellō, pepulī, pulsum; expellō, expulī" },
          { k: "verb", text: "quaerō, quaesīvī, quaesītum (look for)" },
          { k: "verb", text: "nārrō (tell); rīdeō, rīsī (laugh)" }
        ]
      },
      questions: [
        { id: "c24-deeds-1", type: "choice", shuffle: true,
          prompt: "Which verb is “receive, accept”?",
          options: forms(["accipiō, accipere", "excipiō, excipere", "recipiō, recipere", "capiō, capere"]), answer: "accipiō, accipere",
          whyNot: {
            "excipiō, excipere": "<i>Excipiō</i> is “take out”: <i>ex</i>, “out of”, with <i>capiō</i>.",
            "recipiō, recipere": "<i>Recipiō</i> is “take back”: <i>re-</i>, “back”, with <i>capiō</i>.",
            "capiō, capere": "<i>Capiō</i> alone is “take, seize”. “Receive” has <i>ad</i>, “to”, in front of it."
          },
          clues: [
            { say: "<i>Ex</i> is “out of”.", eliminates: "excipiō, excipere" },
            { say: "<i>Re-</i> is “back”.", eliminates: "recipiō, recipere" }
          ],
          why: "<b>Accipiō</b> is <i>ad</i> with <i>capiō</i>: “take to oneself, receive, accept”. Before <b>c</b> the <b>d</b> of <i>ad</i> becomes <b>c</b>." },
        { id: "c24-deeds-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl <u>received</u> a beautiful gift.”" + GAP_PROMPT,
          words: [n("Puella", "nom", "puella"), n("dōnum", "acc", "dōnum"), A(n("pulchrum", "acc", "pulcher"), "dōnum"), P(T(v("accēpit", "accipiō", "received")), ".")],
          translation: "The girl <b>received</b> a beautiful gift.",
          options: forms(["accēpit", "accipit", "accipiet", "incēpit"]), answer: "accēpit",
          whyNot: {
            "accipit": "<i>Accipit</i> is the present: “receives”. The perfect changes the stem to <b>-cēp-</b>.",
            "accipiet": "<i>Accipiet</i> is the future: “will receive”.",
            "incēpit": "<i>Incēpit</i> is “began”, from <i>incipiō</i>."
          },
          clues: [
            { say: "The gift has already come.", eliminates: "accipiet" },
            { say: "Nothing begins here: a gift comes to her.", eliminates: "incēpit" }
          ],
          why: "<b>Accipiō, accipere, accēpī, acceptum</b>: the perfect stem is <b>accēp-</b>, as <i>capiō</i> has <i>cēpī</i>. <b>Accēpit</b>: “received”." },
        { id: "c24-deeds-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailors <u>take</u> the boy <u>out</u> of the water.”" + WORD_PROMPT,
          words: [n("Nautae", "nom", "nauta"), n("puerum", "acc", "puer"), EX("ex"), n("aquā", "from", "aqua"), P(T(v("excipiunt", "excipiō", "take out")), ".")],
          translation: "The sailors <b>take</b> the boy <b>out</b> of the water.",
          options: forms(["excipiunt", "accipiunt", "recipiunt", "expellunt"]), answer: "excipiunt",
          whyNot: {
            "accipiunt": "<i>Accipiunt</i> is “they receive”: <i>ad</i>, “to”, is in it.",
            "recipiunt": "<i>Recipiunt</i> is “they take back”: <i>re-</i> is “back”.",
            "expellunt": "<i>Expellunt</i> is “they drive out”, from <i>pellō</i>: a push, not a helping hand."
          },
          clues: [
            { say: "<i>Re-</i> says “back”.", eliminates: "recipiunt" },
            { say: "The sailors help the boy: they do not drive him.", eliminates: "expellunt" }
          ],
          why: "<b>Excipiō</b> is <i>ex</i>, “out of”, with <i>capiō</i>: “take out”. English “except” is what is taken out of a rule." },
        { id: "c24-deeds-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy <u>takes back</u> his own book.”" + WORD_PROMPT,
          words: [n("Puer", "nom", "puer"), n("librum", "acc", "liber"), A(n("suum", "acc", "suus"), "librum"), P(T(v("recipit", "recipiō", "takes back")), ".")],
          translation: "The boy <b>takes back</b> his own book.",
          options: forms(["recipit", "accipit", "excipit", "relinquit"]), answer: "recipit",
          whyNot: {
            "accipit": "<i>Accipit</i> is “receives”: something new comes to him. The book was his before.",
            "excipit": "<i>Excipit</i> is “takes out”.",
            "relinquit": "<i>Relinquit</i> is “leaves behind”, from <i>relinquō</i>: the opposite."
          },
          clues: [
            { say: "The book was his before.", eliminates: "accipit" },
            { say: "He does not leave the book.", eliminates: "relinquit" }
          ],
          why: "<b>Recipiō</b> is <i>re-</i>, “back”, with <i>capiō</i>: “take back, get back”. Its parts: <i>recipere, recēpī, receptum</i>." },
        { id: "c24-deeds-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The good song <u>drove away</u> the cares.”" + GAP_PROMPT,
          words: [n("Carmen", "nom", "carmen"), A(n("bonum", "nom", "bonus"), "Carmen"), n("cūrās", "acc", "cūra"), P(T(v("pepulit", "pellō", "drove away")), ".")],
          translation: "The good song <b>drove away</b> the cares.",
          options: forms(["pepulit", "pellit", "pellet", "petīvit"]), answer: "pepulit",
          whyNot: {
            "pellit": "<i>Pellit</i> is the present: “drives away”. The perfect doubles its first sound: <b>pe-pul-</b>.",
            "pellet": "<i>Pellet</i> is the future: “will drive away”.",
            "petīvit": "<i>Petīvit</i> is “sought”, from <i>petō</i>."
          },
          clues: [
            { say: "The cares are gone already.", eliminates: "pellet" },
            { say: "The song did not seek the cares.", eliminates: "petīvit" }
          ],
          why: "<b>Pellō, pellere, pepulī, pulsum</b>: the perfect doubles its first sound, as <i>dō</i> has <i>dedī</i>. <b>Pepulit</b>: “drove away”." },
        { id: "c24-deeds-6", type: "choice", shuffle: true,
          prompt: "<i>Pellō</i> has the perfect <i>pepulī</i>. Which is the perfect of <i>expellō</i>?",
          options: forms(["expulī", "expellī", "expulsī", "expulsum"]), answer: "expulī",
          whyNot: {
            "expellī": "<i>Expellī</i> is “to be driven out”: the passive of the second part, with the present stem.",
            "expulsī": "<i>Expulsī</i> is the participle: “(men) driven out”. It has the <b>s</b> of the fourth part.",
            "expulsum": "<i>Expulsum</i> is the fourth part."
          },
          clues: [
            { say: "The fourth part ends in <b>-um</b>.", eliminates: "expulsum" },
            { say: "A participle has the <b>s</b> of the fourth part.", eliminates: "expulsī" }
          ],
          why: "<b>Expellō, expellere, expulī, expulsum</b>: the compound drops the doubling of <i>pepulī</i>. <b>Expulī</b>: “I drove out”." },
        { id: "c24-deeds-7", type: "choice", shuffle: true, gap: true,
          prompt: "“With fear <u>driven out</u>, the citizens live well.”" + GAP_PROMPT,
          words: [an("Metū", "metus"), P(T(ap("expulsō", "expellō", "driven out", "Metū")), ","), n("cīvēs", "nom", "cīvis"), x("bene", "bene", "well"), P(v("vīvunt", "vīvō", "live"), ".")],
          translation: "With fear <b>driven out</b>, the citizens live well.",
          options: forms(["expulsō", "expulsā", "expulsum", "expulsūrō"]), answer: "expulsō",
          whyNot: {
            "expulsā": "<i>Expulsā</i> is the feminine ablative. <i>Metus, metūs</i> is masculine.",
            "expulsum": "<i>Expulsum</i> is nominative or accusative. Its noun <i>metū</i> is ablative.",
            "expulsūrō": "<i>Expulsūrō</i> is “about to drive out”: active, and still to come. The fear is gone."
          },
          clues: [
            { say: "<i>Metus, metūs</i> is masculine.", eliminates: "expulsā" },
            { say: "The fear is gone already.", eliminates: "expulsūrō" }
          ],
          why: "An ablative absolute: <i>metū</i> and <b>expulsō</b>, both ablative, masculine, singular. The participle keeps its own ending beside a noun in <i>-ū</i>." },
        { id: "c24-deeds-8", type: "choice", shuffle: true, gap: true,
          prompt: "“Father <u>will tell</u> the story tomorrow.”" + GAP_PROMPT,
          words: [n("Pater", "nom", "pater"), n("fābulam", "acc", "fābula"), x("crās", "crās", "tomorrow"), P(T(v("nārrābit", "nārrō", "will tell")), ".")],
          translation: "Father <b>will tell</b> the story tomorrow.",
          options: forms(["nārrābit", "nārrat", "nārrāvit", "nārrābat"]), answer: "nārrābit",
          whyNot: {
            "nārrat": "<i>Nārrat</i> is the present: “tells”. Tomorrow is still to come.",
            "nārrāvit": "<i>Nārrāvit</i> is the perfect: “told”.",
            "nārrābat": "<i>Nārrābat</i> is the imperfect: “was telling”. Its sign is <b>-bā-</b>; the future has <b>-bi-</b>."
          },
          clues: [
            { say: "Tomorrow is still to come: not a past tense.", eliminates: "nārrāvit" },
            { say: "<b>-bā-</b> is the sign of “was telling”.", eliminates: "nārrābat" }
          ],
          why: "<b>Nārrō</b> (1), “tell”, goes like <i>laudō</i>: its future has <b>-bi-</b>: <b>nārrābit</b>, “will tell”. English “narrate” comes from it." },
        { id: "c24-deeds-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy <u>looked for</u> the book in the field.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), n("librum", "acc", "liber"), IN(), n("agrō", "where", "ager"), P(T(v("quaesīvit", "quaerō", "looked for")), ".")],
          translation: "The boy <b>looked for</b> the book in the field.",
          options: forms(["quaesīvit", "quaerit", "quaeret", "quaesītum"]), answer: "quaesīvit",
          whyNot: {
            "quaerit": "<i>Quaerit</i> is the present: “looks for”. The perfect turns <b>r</b> into <b>s</b>: <b>quaes-</b>.",
            "quaeret": "<i>Quaeret</i> is the future: “will look for”.",
            "quaesītum": "<i>Quaesītum</i> is the fourth part. The sentence needs a verb with a person: “he looked for”."
          },
          clues: [
            { say: "The search is over: a past tense.", eliminates: "quaeret" },
            { say: "The verb needs a personal ending.", eliminates: "quaesītum" }
          ],
          why: "<b>Quaerō, quaerere, quaesīvī, quaesītum</b>: the perfect turns <b>r</b> into <b>s</b>. English “quest” and “question” come from it." },
        { id: "c24-deeds-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The boys <u>are laughing</u> in the road.”" + WORD_PROMPT,
          words: [n("Puerī", "nom", "puer"), IN(), n("viā", "where", "via"), P(T(v("rīdent", "rīdeō", "are laughing")), ".")],
          translation: "The boys <b>are laughing</b> in the road.",
          options: forms(["rīdent", "vident", "rīdēbunt", "rīsērunt"]), answer: "rīdent",
          whyNot: {
            "vident": "<i>Vident</i> is “they see”, from <i>videō</i>: a <b>v</b> where laughing has an <b>r</b>.",
            "rīdēbunt": "<i>Rīdēbunt</i> is the future: “they will laugh”.",
            "rīsērunt": "<i>Rīsērunt</i> is the perfect: “they laughed”."
          },
          clues: [
            { say: "Seeing begins with a <b>v</b>.", eliminates: "vident" },
            { say: "They are laughing now.", eliminates: "rīsērunt" }
          ],
          why: "<b>Rīdeō, rīdēre, rīsī, rīsum</b>, “laugh”: second conjugation, like <i>videō</i>. English “ridiculous” comes from it." },
        { id: "c24-deeds-11", type: "choice", shuffle: true, gap: true,
          prompt: "“Then the old man <u>laughed</u>.”" + GAP_PROMPT,
          words: [x("Tum", "tum", "then"), n("senex", "nom", "senex"), P(T(v("rīsit", "rīdeō", "laughed")), ".")],
          translation: "Then the old man <b>laughed</b>.",
          options: forms(["rīsit", "rīdet", "rīdēbit", "rēxit"]), answer: "rīsit",
          whyNot: {
            "rīdet": "<i>Rīdet</i> is the present: “laughs”.",
            "rīdēbit": "<i>Rīdēbit</i> is the future: “will laugh”.",
            "rēxit": "<i>Rēxit</i> is “ruled”, from <i>regō</i>."
          },
          clues: [
            { say: "“Laughed” is over and done: no future.", eliminates: "rīdēbit" },
            { say: "Ruling comes from <i>regō</i>.", eliminates: "rēxit" }
          ],
          why: "<b>Rīdeō, rīdēre, rīsī, rīsum</b>: the perfect stem is <b>rīs-</b>, so <b>rīsit</b> is “laughed”. The <b>d</b> of <i>rīdeō</i> is gone." },
        { id: "c24-deeds-12", type: "choice", shuffle: true,
          prompt: "<i>Pellō</i> is “push, drive”. Which is its fourth part?",
          options: forms(["pulsum", "pepulī", "pellere", "pellī"]), answer: "pulsum",
          whyNot: {
            "pepulī": "<i>Pepulī</i> is the third part: “I drove”.",
            "pellere": "<i>Pellere</i> is the second part: “to drive”.",
            "pellī": "<i>Pellī</i> is “to be driven”: the passive of the second part."
          },
          clues: [
            { say: "The second part ends in <b>-re</b>.", eliminates: "pellere" },
            { say: "The third part says “I drove”.", eliminates: "pepulī" }
          ],
          why: "<b>Pellō, pellere, pepulī, pulsum</b>. The fourth part gives <i>pulsus</i>, “driven”, and English “pulse”, “repulse” and “expulsion”." },
        { id: "c24-deeds-13", type: "choice", shuffle: true,
          prompt: "Which verb is “look for, ask”?",
          options: forms(["quaerō, quaerere", "nārrō, nārrāre", "pellō, pellere", "rīdeō, rīdēre"]), answer: "quaerō, quaerere",
          whyNot: {
            "nārrō, nārrāre": "<i>Nārrō</i> is “tell”.",
            "pellō, pellere": "<i>Pellō</i> is “push, drive”.",
            "rīdeō, rīdēre": "<i>Rīdeō</i> is “laugh”."
          },
          clues: [
            { say: "English “narrate” is telling.", eliminates: "nārrō, nārrāre" },
            { say: "English “ridiculous” is something to laugh at.", eliminates: "rīdeō, rīdēre" }
          ],
          why: "<b>Quaerō, quaerere, quaesīvī, quaesītum</b>: “look for, seek”, and also “ask”. English “query” and “inquire” come from it." }
      ]
    },
    /* ============================ FILE 11 ============================ */
    {
      id: "c24-final", n: 11, title: "Final Files: Chapter 24", notebook: "c24-periphrastic",
      blurb: "The chapter, mixed.",
      briefing: [
        { mood: "wave",
          say: "The last file of chapter 24, Detective: the ablative absolute, the <b>-ndus</b> form with <i>sum</i>, the dative of agent, and the new words." },
        { mood: "point",
          say: "A noun and a participle in the ablative, with no other job: an ablative absolute. English says <b>when</b>, <b>since</b> or <b>although</b>." },
        { mood: "think", show: "recap",
          say: "<b>-ndus</b> with <i>sum</i> says what has to be done. The one who has to do it stands in the <b>dative</b>, with no <i>ā</i>." },
        { mood: "point", point: "notebook",
          say: "The whole chart of <i>laudandus sum</i> is in your <b>Notebook</b>." },
        { mood: "search",
          say: "Let’s close the chapter." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "abl", text: "signō datō: set apart, no other job" },
          { k: "verb", text: "when, since, although (with tamen)" },
          { k: "verb", text: "legendus est: has to be read" },
          { k: "verb", text: "erat: had to be; erit: will have to be" },
          { k: "dat", text: "mihi legendus est: I have to read it" }
        ]
      },
      questions: [
        { id: "c24-final-1", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [T(an("Imperātōre", "imperātor")), P(ap("veniente", "veniō", "coming", "Imperātōre"), ","), n("mīlitēs", "nom", "mīles"), P(v("stant", "stō", "stand"), ".")],
          translation: "As <b>the general</b> comes, the soldiers stand.",
          options: opts(["abs", "agent", "accomp", "means"]), answer: "abs",
          whyNot: {
            agent: "An agent stands after <i>ā</i> or <i>ab</i> beside a passive verb. <i>Stant</i> is active, and no <i>ā</i> is here.",
            accomp: "Accompaniment has <i>cum</i>: <i>cum imperātōre</i>. No <i>cum</i> stands here.",
            means: "A means is a thing used to do the deed. A general is a person, and the coming is his own deed."
          },
          clues: [
            { say: "No <i>cum</i> is in the sentence.", eliminates: "accomp" },
            { say: "The general is a person, not a tool.", eliminates: "means" }
          ],
          why: "<b>Imperātōre</b> and <i>veniente</i> are a pair in the ablative, set apart by the comma: an ablative absolute. The general does the coming." },
        { id: "c24-final-2", type: "choice", shuffle: true, gap: true,
          prompt: "“With the wound <u>seen</u>, the doctor is called.”" + GAP_PROMPT,
          words: [an("Vulnere", "vulnus"), P(T(ap("vīsō", "videō", "seen", "Vulnere")), ","), S(n("medicus", "nom", "medicus")), P(pv("vocātur", "vocō", "is called"), ".")],
          translation: "With the wound <b>seen</b>, the doctor is called.",
          options: forms(["vīsō", "vidente", "vīsum", "vīsā"]), answer: "vīsō",
          whyNot: {
            "vidente": "<i>Vidente</i> is “seeing”: active. A wound does not see: it is seen.",
            "vīsum": "<i>Vīsum</i> is nominative or accusative. Its noun <i>vulnere</i> is ablative.",
            "vīsā": "<i>Vīsā</i> is feminine. <i>Vulnus</i> is neuter: its ablative partner ends in <b>-ō</b>."
          },
          clues: [
            { say: "A wound does not see.", eliminates: "vidente" },
            { say: "<i>Vulnus, vulneris</i> is neuter.", eliminates: "vīsā" }
          ],
          why: "<i>Vulnere</i> is ablative, neuter, singular, so its participle is <b>vīsō</b>. The endings need not rhyme: third declension beside second." },
        { id: "c24-final-3", type: "sentence", shuffle: true, prompt: MUST("quaerendum erit"),
          words: [S(n("Perfugium", "nom", "perfugium")), da("nautīs", "nauta"), T(nd("quaerendum", "quaerō", "to be looked for", "Perfugium")), P(v("erit", "sum", "will be"), ".")],
          translation: "The sailors <b>will have to look for</b> shelter.",
          options: meanings([["kfut", "will have to be looked for"], ["kpast", "had to be looked for"], ["kpres", "has to be looked for"], ["kplain", "will be looked for"]]), answer: "kfut",
          whyNot: {
            kpast: "“Had to” is <i>erat</i>. <i>Erit</i> looks to the future.",
            kpres: "“Has to” is <i>est</i>. <i>Erit</i> is “will be”.",
            kplain: "“Will be looked for” is the plain future passive, <i>quaerētur</i>. <b>-ndum</b> adds the duty."
          },
          clues: [
            { say: "<i>Erit</i> is “will be”: not the past.", eliminates: "kpast" },
            { say: "<b>-ndum</b> with <i>sum</i> always carries a duty.", eliminates: "kplain" }
          ],
          why: "<i>Quaerendum</i> with <b>erit</b>: the duty lies in the future. “Shelter <b>will have to be</b> looked for by the sailors.”" },
        { id: "c24-final-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>general</u> has to save the citizens.”" + GAP_PROMPT,
          words: [S(n("Cīvēs", "nom", "cīvis")), T(da("imperātōrī", "imperātor")), nd("servandī", "servō", "to be saved", "Cīvēs"), P(v("sunt", "sum", "are"), ".")],
          translation: "The <b>general</b> has to save the citizens.",
          options: forms(["imperātōrī", "ab imperātōre", "imperātōrem", "imperātor"]), answer: "imperātōrī",
          whyNot: {
            "ab imperātōre": "<i>Ab</i> with the ablative names the doer of an ordinary passive. Beside <b>-ndī sunt</b> the doer is dative.",
            "imperātōrem": "<i>Imperātōrem</i> is accusative. The doer beside <b>-ndī sunt</b> is dative.",
            "imperātor": "<i>Imperātor</i> is nominative, but the subject is <i>cīvēs</i>: the ones to be saved."
          },
          clues: [
            { say: "The subject is <i>cīvēs</i>.", eliminates: "imperātor" },
            { say: "<i>Servandī sunt</i> is no ordinary passive.", eliminates: "ab imperātōre" }
          ],
          why: "Beside <i>servandī sunt</i> the one who has to act is a <b>dative of agent</b>: <b>imperātōrī</b>. “The citizens have to be saved by the general.”" },
        { id: "c24-final-5", type: "sentence", shuffle: true, prompt: CLAUSE("Sōlāciō datō"),
          words: [an("Sōlāciō", "sōlācium"), P(T(ap("datō", "dō", "having been given", "Sōlāciō")), ","), n("puer", "nom", "puer"), TAMEN(), P(v("timet", "timeō", "is afraid"), ".")],
          translation: "<b>Although comfort was given</b>, the boy is afraid.",
          options: meanings([["alt", "although comfort was given"], ["bec", "because comfort was given"], ["cif", "if comfort is given"], ["act", "although he gave comfort"]]), answer: "alt",
          whyNot: {
            bec: "<i>Tamen</i> shows a clash: comfort was given, and still the boy is afraid. That is “although”.",
            cif: "The comfort was given: <i>datō</i> is a perfect participle, over and done. Nothing is in doubt.",
            act: "<i>Datō</i> is passive: the comfort was given to the boy. He did not give it."
          },
          clues: [
            { say: "A clash: he is afraid all the same.", eliminates: "bec" },
            { say: "<i>Datō</i> is passive: the comfort is given.", eliminates: "act" }
          ],
          why: "Comfort was given, and the boy is afraid all the same: <i>tamen</i> points to “<b>although</b>”. <i>Datō</i> is passive and lies before <i>timet</i>." },
        { id: "c24-final-6", type: "choice", shuffle: true, gap: true,
          prompt: "“Afterwards the king <u>accepted</u> the gifts.”" + WORD_PROMPT,
          words: [x("Posteā", "posteā", "afterwards"), n("rēx", "nom", "rēx"), n("dōna", "acc", "dōnum"), P(T(v("accēpit", "accipiō", "accepted")), ".")],
          translation: "Afterwards the king <b>accepted</b> the gifts.",
          options: forms(["accēpit", "excēpit", "recēpit", "expulit"]), answer: "accēpit",
          whyNot: {
            "excēpit": "<i>Excēpit</i> is “took out”: <i>ex</i>, “out of”, with <i>capiō</i>.",
            "recēpit": "<i>Recēpit</i> is “took back”: <i>re-</i> says “back”.",
            "expulit": "<i>Expulit</i> is “drove out”, from <i>expellō</i>."
          },
          clues: [
            { say: "<i>Re-</i> says “back”.", eliminates: "recēpit" },
            { say: "Nothing is driven out here.", eliminates: "expulit" }
          ],
          why: "<b>Accēpit</b>, “accepted”, is the perfect of <i>accipiō</i>, “receive, accept”: <i>ad</i> with <i>capiō</i>. <i>Posteā</i> is “afterwards”." },
        { id: "c24-final-7", type: "choice", shuffle: true, gap: true,
          prompt: "“With you <u>as my friend</u>, I fear nothing.”" + GAP_PROMPT,
          words: [an("Tē", "tū"), P(T(aw("amīcō", "amīcus", "Tē")), ","), n("nihil", "acc", "nihil"), P(v("timeō", "timeō", "I fear"), ".")],
          translation: "With you <b>as my friend</b>, I fear nothing.",
          options: forms(["amīcō", "amīcus", "amīcum", "amīcī"]), answer: "amīcō",
          whyNot: {
            "amīcus": "<i>Amīcus</i> is nominative. Beside the ablative <i>tē</i>, the second noun is ablative too.",
            "amīcum": "<i>Amīcum</i> is accusative: an object. The object here is <i>nihil</i>.",
            "amīcī": "<i>Amīcī</i> is “of the friend” or “friends”. The pair needs the ablative."
          },
          clues: [
            { say: "The object is <i>nihil</i> already.", eliminates: "amīcum" },
            { say: "One friend: <i>tē</i> is one person.", eliminates: "amīcī" }
          ],
          why: "No participle: Latin has no “being”. <i>Tē</i> and <b>amīcō</b>, both ablative, are the pair: “with you (being) my friend”." },
        { id: "c24-final-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy, <u>taken out</u> of the water, laughs.”" + GAP_PROMPT,
          words: [P(n("Puer", "nom", "puer"), ","), EX("ex"), n("aquā", "from", "aqua"), P(T(pc("exceptus", "nom", "excipiō", "taken out", "Puer")), ","), P(v("rīdet", "rīdeō", "laughs"), ".")],
          translation: "The boy, <b>taken out</b> of the water, laughs.",
          options: forms(["exceptus", "exceptō", "exceptum", "excipiēns"]), answer: "exceptus",
          whyNot: {
            "exceptō": "<i>Exceptō</i> is ablative masculine. <i>Aquā</i> is held by <i>ex</i>, and the one taken out is the subject.",
            "exceptum": "<i>Exceptum</i> is accusative or neuter. <i>Puer</i> is nominative and masculine.",
            "excipiēns": "<i>Excipiēns</i> is “taking out”: active. The boy is taken out."
          },
          clues: [
            { say: "The boy does not take anyone out.", eliminates: "excipiēns" },
            { say: "<i>Aquā</i> is feminine and held by <i>ex</i>.", eliminates: "exceptō" }
          ],
          why: "<b>Exceptus</b> describes <i>puer</i>, the subject: nominative. A noun with a job in the main sentence cannot form an ablative absolute." },
        { id: "c24-final-9", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [S(n("Vulnus", "nom", "vulnus")), T(da("medicō", "medicus")), nd("videndum", "videō", "to be seen", "Vulnus"), P(v("est", "sum", "is"), ".")],
          translation: "<b>The doctor</b> has to see the wound.",
          options: opts(["dagent", "dat", "agent", "means"]), answer: "dagent",
          whyNot: {
            dat: "An indirect object gets something: it stands beside giving, telling, showing. Here the doctor must act.",
            agent: "The ablative of agent has <i>ā</i> or <i>ab</i> and an ordinary passive. Beside <b>-ndum est</b> the doer is dative.",
            means: "A means is a thing used. A doctor is a person, and no ordinary passive is here."
          },
          clues: [
            { say: "No <i>ā</i> or <i>ab</i> stands before <i>medicō</i>.", eliminates: "agent" },
            { say: "Nothing is given or told to the doctor.", eliminates: "dat" }
          ],
          why: "Beside <i>videndum est</i> the one who has to act stands in the dative with no preposition: <b>medicō</b> is a dative of agent." },
        { id: "c24-final-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The stories <u>had to be</u> told.”" + GAP_PROMPT,
          words: [S(n("Fābulae", "nom", "fābula")), nd("nārrandae", "nārrō", "to be told", "Fābulae"), P(T(v("erant", "sum", "were")), ".")],
          translation: "The stories <b>had to be</b> told.",
          options: forms(["erant", "erat", "sunt", "erunt"]), answer: "erant",
          whyNot: {
            "erat": "<i>Erat</i> is singular. <i>Fābulae</i> and <i>nārrandae</i> are plural.",
            "sunt": "<i>Sunt</i> is the present: “have to be told”.",
            "erunt": "<i>Erunt</i> is the future: “will have to be told”."
          },
          clues: [
            { say: "<i>Fābulae</i> is plural.", eliminates: "erat" },
            { say: "“Had to” looks back.", eliminates: "erunt" }
          ],
          why: "“Had to be” is the imperfect of <i>sum</i>, and the subject <i>fābulae</i> is plural: <b>erant</b>. “The stories had to be told.”" },
        { id: "c24-final-11", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [S(n("Fābula", "nom", "fābula")), AB("ā"), T(n("sene", "agent", "senex")), P(pv("nārrātur", "nārrō", "is told"), ".")],
          translation: "The story is told <b>by the old man</b>.",
          options: opts(["agent", "dagent", "abs", "means"]), answer: "agent",
          whyNot: {
            dagent: "A dative of agent stands beside <b>-ndus</b> and <i>sum</i>, with no preposition. Here: <i>ā</i> and an ordinary passive.",
            abs: "An ablative absolute has a partner word and no preposition. <i>Sene</i> stands after <i>ā</i>.",
            means: "A means is a thing, with no preposition. An old man is a person, after <i>ā</i>."
          },
          clues: [
            { say: "<i>Ā</i> stands in front of <i>sene</i>.", eliminates: "abs" },
            { say: "An old man is a person.", eliminates: "means" }
          ],
          why: "<i>Ā</i> with the ablative of a person beside an ordinary passive: an ablative of personal agent. “The story is told <b>by the old man</b>.”" },
        { id: "c24-final-12", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [T(an("Carthāgine", "Carthāgō")), P(ap("vīsā", "videō", "having been seen", "Carthāgine"), ","), n("nautae", "nom", "nauta"), P(v("gaudent", "gaudeō", "are glad"), ".")],
          translation: "With <b>Carthage</b> seen, the sailors are glad.",
          options: meanings([["abl", "Ablative"], ["nom", "Nominative"], ["dat", "Dative"], ["gen", "Genitive"]]), answer: "abl",
          whyNot: {
            nom: "The nominative is <i>Carthāgō</i>. The stem <b>Carthāgin-</b> with <b>-e</b> is another case.",
            dat: "The dative is <i>Carthāginī</i>.",
            gen: "The genitive is <i>Carthāginis</i>."
          },
          clues: [
            { say: "The nominative ends in <b>-ō</b>: <i>Carthāgō</i>.", eliminates: "nom" },
            { say: "The dative ends in <b>-ī</b>.", eliminates: "dat" }
          ],
          why: "<b>Carthāgine</b> is the ablative of <i>Carthāgō, Carthāginis</i>. With <i>vīsā</i> it forms an ablative absolute: “with Carthage seen”." },
        { id: "c24-final-13", type: "choice", shuffle: true,
          prompt: "Which is Latin for “We have to drive out fear”?",
          options: forms(["Metus nōbīs expellendus est.", "Metus ā nōbīs expellitur.", "Metus nōbīs expulsus est.", "Metum expellēmus."]), answer: "Metus nōbīs expellendus est.",
          whyNot: {
            "Metus ā nōbīs expellitur.": "<i>Expellitur</i> is an ordinary passive: “Fear is being driven out by us.” No duty is in it.",
            "Metus nōbīs expulsus est.": "<i>Expulsus est</i> is the perfect passive: “has been driven out”. The duty needs <b>-nd-</b>.",
            "Metum expellēmus.": "<i>Expellēmus</i> is “we will drive out”: a plain future, with no duty in it."
          },
          clues: [
            { say: "“Has been driven out” is over and done.", eliminates: "Metus nōbīs expulsus est." },
            { say: "“Will drive out” is not “have to drive out”.", eliminates: "Metum expellēmus." }
          ],
          why: "<b>Expellendus est</b>, “has to be driven out”, with the dative of agent <i>nōbīs</i>: “Fear has to be driven out by us.”" },
        { id: "c24-final-14", type: "sentence", shuffle: true, prompt: CLAUSE("Imperiō acceptō"),
          words: [an("Imperiō", "imperium"), P(T(ap("acceptō", "accipiō", "having been received", "Imperiō")), ","), n("rēx", "nom", "rēx"), P(v("vēnit", "veniō", "came"), ".")],
          translation: "<b>After the command was received</b>, the king came.",
          options: meanings([["after", "after the command was received"], ["before", "before the command was received"], ["general", "after the general was received"], ["giv", "after the command was given"]]), answer: "after",
          whyNot: {
            before: "The perfect participle comes first: the command was received, and then the king came.",
            general: "The general is the <i>imperātor</i>. <i>Imperium</i> is the command he holds.",
            giv: "“Given” is <i>datō</i>. <i>Acceptō</i> is from <i>accipiō</i>: “received”."
          },
          clues: [
            { say: "The perfect participle comes first.", eliminates: "before" },
            { say: "<i>Imperium</i> is a thing, not a person.", eliminates: "general" }
          ],
          why: "<i>Imperiō acceptō</i>: “with the command received”. The perfect participle lies before <i>vēnit</i>: “<b>after</b> the command was received”." },
        { id: "c24-final-15", type: "choice", shuffle: true,
          prompt: "Which sentence holds an ablative absolute?",
          options: forms(["Sene nārrante, puerī audiunt.", "Senex nārrāns puerōs videt.", "Puerī senem nārrantem audiunt.", "Puerī ā sene laudantur."]), answer: "Sene nārrante, puerī audiunt.",
          whyNot: {
            "Senex nārrāns puerōs videt.": "<i>Nārrāns</i> describes <i>senex</i>, the subject: nominative. Nothing is set apart.",
            "Puerī senem nārrantem audiunt.": "<i>Nārrantem</i> describes <i>senem</i>, the object: accusative.",
            "Puerī ā sene laudantur.": "<i>Ā sene</i> is an agent beside a passive verb: a preposition holds the ablative."
          },
          clues: [
            { say: "A preposition holds its noun: no absolute.", eliminates: "Puerī ā sene laudantur." },
            { say: "A pair in the nominative is not set apart.", eliminates: "Senex nārrāns puerōs videt." }
          ],
          why: "<b>Sene nārrante</b>: a noun and a participle, both ablative, with no preposition and no other job. “While the old man tells, the boys listen.”" },
        { id: "c24-final-16", type: "choice", shuffle: true, gap: true,
          prompt: "“With the work done, the story <u>has to be told</u>.”" + GAP_PROMPT,
          words: [an("Labōre", "labor"), P(ap("factō", "faciō", "having been done", "Labōre"), ","), S(n("fābula", "nom", "fābula")), T(nd("nārranda", "nārrō", "to be told", "fābula")), P(v("est", "sum", "is"), ".")],
          translation: "With the work done, the story <b>has to be told</b>.",
          options: forms(["nārranda", "nārrāta", "nārrandā", "nārrandum"]), answer: "nārranda",
          whyNot: {
            "nārrāta": "<i>Nārrāta est</i> is “has been told”: done already. The duty needs <b>-nd-</b>.",
            "nārrandā": "<i>Nārrandā</i>, with a long <b>ā</b>, is ablative. Beside <i>est</i> the form agrees with <i>fābula</i>: nominative.",
            "nārrandum": "<i>Nārrandum</i> is neuter. <i>Fābula</i> is feminine: <b>-a</b>."
          },
          clues: [
            { say: "The story is still to be told.", eliminates: "nārrāta" },
            { say: "<i>Fābula</i> is the subject: nominative.", eliminates: "nārrandā" }
          ],
          why: "Two things from this chapter: <i>labōre factō</i>, an ablative absolute, and <b>nārranda</b> <i>est</i>, “has to be told”, agreeing with <i>fābula</i>." }
      ]
    },
  ];

  /* ------------------------------------------------------------------ export */
  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["24"] = {
    chapter: 24,
    grade: 8,
    title: "Set apart and to be done: <i>urbe vīsā</i>, <i>agendum est</i>",
    bookTitle: "Ablative Absolute; Passive Periphrastic; Dative of Agent",
    jobs: JOBS,
    method: [
      { title: "Find the pair", text: "A noun and a participle, both ablative, no preposition, often between commas: an ablative absolute." },
      { title: "Set the time", text: "-tus happened before the main verb, -ns at the same time. English says when, since or although." },
      { title: "Hear the must", text: "-ndus with a form of sum: it has to be done. The doer is a dative: mihi, “by me”." }
    ],
    wordList: {
      intro: "Every Latin word of chapter 24, and every older word that the sentences and questions of these case files use, with its full dictionary entry.",
      groups: [
        { title: "Chapter 24: nouns", items: [
          { la: "Carthāgō, Carthāginis", note: "f.", en: "Carthage" },
          { la: "fābula, fābulae", note: "f.", en: "story, tale; play" },
          { la: "imperātor, imperātōris", note: "m.", en: "general, commander-in-chief, emperor" },
          { la: "imperium, imperiī", note: "n.", en: "power to command, supreme power, authority, command, control" },
          { la: "perfugium, perfugiī", note: "n.", en: "refuge, shelter" },
          { la: "servus, servī", note: "m.", en: "slave (m.)" },
          { la: "serva, servae", note: "f.", en: "slave (f.)" },
          { la: "sōlācium, sōlāciī", note: "n.", en: "comfort, relief" },
          { la: "vulnus, vulneris", note: "n.", en: "wound" }
        ] },
        { title: "Chapter 24: other words", items: [
          { la: "re-, red-", note: "prefix (red- before a vowel)", en: "again, back" },
          { la: "ut (+ indic.)", en: "as, just as, when" },
          { la: "posteā", en: "afterwards" }
        ] },
        { title: "Chapter 24: verbs (principal parts)", items: [
          { la: "accipiō, accipere, accēpī, acceptum", en: "to take (to oneself), to receive, to accept" },
          { la: "excipiō, excipere, excēpī, exceptum", en: "to take out, to except; to take, to receive, to capture" },
          { la: "recipiō, recipere, recēpī, receptum", en: "to take back, to regain; to admit, to receive" },
          { la: "pellō, pellere, pepulī, pulsum", en: "to strike, to push; to drive out, to banish" },
          { la: "expellō, expellere, expulī, expulsum", en: "to drive out, to expel, to banish" },
          { la: "nārrō, nārrāre, nārrāvī, nārrātum", en: "to tell, to report, to narrate" },
          { la: "quaerō, quaerere, quaesīvī, quaesītum", en: "to seek, to strive for, to look for; to ask, to inquire, to inquire into" },
          { la: "rīdeō, rīdēre, rīsī, rīsum", en: "to laugh, to laugh at" }
        ] },
        { title: "Older nouns (first declension)", items: [
          { la: "agricola, agricolae", note: "m.", en: "farmer" },
          { la: "aqua, aquae", note: "f.", en: "water" },
          { la: "cūra, cūrae", note: "f.", en: "care, attention, caution, anxiety" },
          { la: "fāma, fāmae", note: "f.", en: "rumor, report; fame, reputation" },
          { la: "fēmina, fēminae", note: "f.", en: "woman" },
          { la: "fīlia, fīliae", note: "f.", en: "daughter" },
          { la: "fōrma, fōrmae", note: "f.", en: "form, shape; beauty" },
          { la: "hōra, hōrae", note: "f.", en: "hour, time" },
          { la: "īnsula, īnsulae", note: "f.", en: "island" },
          { la: "īra, īrae", note: "f.", en: "anger" },
          { la: "litterae, litterārum", note: "f. (pl.)", en: "a letter (one that is written and sent); literature" },
          { la: "nauta, nautae", note: "m.", en: "sailor" },
          { la: "puella, puellae", note: "f.", en: "girl" },
          { la: "Rōma, Rōmae", note: "f.", en: "Rome" },
          { la: "terra, terrae", note: "f.", en: "earth, ground, land, country" },
          { la: "via, viae", note: "f.", en: "way, road, street" },
          { la: "vīta, vītae", note: "f.", en: "life; mode of life" }
        ] },
        { title: "Older nouns (second declension)", items: [
          { la: "ager, agrī", note: "m.", en: "field, farm" },
          { la: "amīcus, amīcī (m.), and amīca, amīcae (f.)", en: "friend" },
          { la: "bellum, bellī", note: "n.", en: "war" },
          { la: "cōnsilium, cōnsiliī", note: "n.", en: "plan, purpose, counsel, advice, judgment, wisdom" },
          { la: "dōnum, dōnī", note: "n.", en: "gift, present" },
          { la: "equus, equī", note: "m.", en: "horse" },
          { la: "liber, librī", note: "m.", en: "book (not <i>līber</i>, “free”)" },
          { la: "magister, magistrī (m.); magistra, magistrae (f.)", en: "teacher" },
          { la: "medicus, medicī (m.); or medica, medicae (f.)", en: "doctor, physician" },
          { la: "officium, officiī", note: "n.", en: "duty, service" },
          { la: "perīculum, perīculī", note: "n.", en: "danger, risk" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" },
          { la: "signum, signī", note: "n.", en: "sign, signal, indication; seal" },
          { la: "verbum, verbī", note: "n.", en: "word" },
          { la: "vir, virī", note: "m.", en: "man, hero" },
          { la: "vulgus, vulgī", note: "n. (sometimes m.)", en: "the common people, mob, rabble" }
        ] },
        { title: "Older nouns (third declension)", items: [
          { la: "Caesar, Caesaris", note: "m.", en: "Caesar" },
          { la: "carmen, carminis", note: "n.", en: "song, poem" },
          { la: "Cicerō, Cicerōnis", note: "m.", en: "Cicero, the Roman writer" },
          { la: "cīvis, cīvis", note: "m./f.", en: "citizen" },
          { la: "cōnsul, cōnsulis", note: "m.", en: "consul" },
          { la: "corpus, corporis", note: "n.", en: "body" },
          { la: "dux, ducis", note: "m.", en: "leader, guide; commander, general" },
          { la: "labor, labōris", note: "m.", en: "labor, work, toil; a work, production" },
          { la: "mare, maris", note: "n.", en: "sea" },
          { la: "māter, mātris", note: "f.", en: "mother" },
          { la: "mīles, mīlitis", note: "m.", en: "soldier" },
          { la: "nāvis, nāvis", note: "f.", en: "ship, boat" },
          { la: "nēmō, nūllīus, nēminī, nēminem, nūllō, (or) nūllā", note: "m./f.", en: "no one, nobody (“of no one” and “from no one” are borrowed from <i>nūllus</i>)" },
          { la: "pater, patris", note: "m.", en: "father" },
          { la: "pāx, pācis", note: "f.", en: "peace" },
          { la: "rēx, rēgis", note: "m.", en: "king" },
          { la: "soror, sorōris", note: "f.", en: "sister" },
          { la: "urbs, urbis", note: "f.", en: "city" },
          { la: "vēritās, vēritātis", note: "f.", en: "truth" },
          { la: "virtūs, virtūtis", note: "f.", en: "manliness, courage; excellence, character, worth, virtue" }
        ] },
        { title: "Older nouns (fourth declension)", items: [
          { la: "metus, metūs", note: "m.", en: "fear, dread, anxiety" }
        ] },
        { title: "Older nouns (fifth declension)", items: [
          { la: "diēs, diēī", note: "m.", en: "day" }
        ] },
        { title: "Older nouns (not declined)", items: [
          { la: "nihil", note: "n.", en: "nothing" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "asper, aspera, asperum", en: "rough, harsh" },
          { la: "bonus, bona, bonum", en: "good, kind" },
          { la: "fēlīx, (gen.) fēlīcis", en: "lucky, fortunate, happy" },
          { la: "fortis, forte", en: "strong, brave" },
          { la: "incertus, incerta, incertum (in-certus)", en: "uncertain, unsure, doubtful" },
          { la: "longus, longa, longum", en: "long" },
          { la: "magnus, magna, magnum", en: "large, great; important" },
          { la: "multus, multa, multum", en: "much, many (<i>multa</i>: many things, much)" },
          { la: "noster, nostra, nostrum", en: "our, ours" },
          { la: "omnis, omne", en: "every, all" },
          { la: "prīmus, prīma, prīmum", en: "first" },
          { la: "pulcher, pulchra, pulchrum", en: "beautiful, handsome; fine" },
          { la: "salvus, salva, salvum", en: "safe, sound" },
          { la: "senex, senis", note: "m.", en: "old, aged; old man" },
          { la: "suus, sua, suum", en: "his own, her own, its own, their own" }
        ] },
        { title: "Older pronouns", items: [
          { la: "ego, meī", en: "I (<i>mē</i>, me; more than one: <i>nōs</i>, we)" },
          { la: "hic, haec, hoc", en: "this; the latter; he, she, it, they" },
          { la: "tū, tuī", en: "you (more than one: <i>vōs</i>)" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "(re)maneō, (re)manēre, (re)mānsī, (re)mānsum", en: "to remain, to stay, to abide, to continue" },
          { la: "agō, agere, ēgī, āctum", en: "to drive, to lead, to do, to act; to pass, to spend (life or time)" },
          { la: "audiō, audīre, audīvī, audītum", en: "to hear, to listen to" },
          { la: "capiō, capere, cēpī, captum", en: "to take, to capture, to seize, to get" },
          { la: "dīcō, dīcere, dīxī, dictum", en: "to say, to tell, to speak; to name, to call" },
          { la: "discēdō, discēdere, discessī, discessum", en: "to go away, to depart" },
          { la: "discō, discere, didicī", en: "to learn (only three principal parts)" },
          { la: "dō, dare, dedī, datum", en: "to give, to offer" },
          { la: "doceō, docēre, docuī, doctum", en: "to teach" },
          { la: "dūcō, dūcere, dūxī, ductum", en: "to lead; to consider, to regard; to prolong" },
          { la: "faciō, facere, fēcī, factum", en: "to make, to do, to accomplish" },
          { la: "fugiō, fugere, fūgī, fugitūrum", en: "to flee, to hurry away; to escape, to go into exile; to avoid, to shun" },
          { la: "gaudeō, gaudēre, gāvīsus sum", en: "to be glad, to rejoice" },
          { la: "incipiō, incipere, incēpī, inceptum", en: "to begin" },
          { la: "inveniō, invenīre, invēnī, inventum", en: "to come upon, to find, to discover" },
          { la: "iuvō, iuvāre, iūvī, iūtum", en: "to help, to aid; to please" },
          { la: "labōrō, labōrāre, labōrāvī, labōrātum", en: "to labor, to work; to be in distress" },
          { la: "laudō, laudāre, laudāvī, laudātum", en: "to praise" },
          { la: "legō, legere, lēgī, lēctum", en: "to pick out, to choose, to read" },
          { la: "mittō, mittere, mīsī, missum", en: "to send, to let go" },
          { la: "moneō, monēre, monuī, monitum", en: "to remind, to advise, to warn" },
          { la: "nāvigō, nāvigāre, nāvigāvī, nāvigātum", en: "to sail, to navigate" },
          { la: "ostendō, ostendere, ostendī, ostentum", en: "to exhibit, to show, to display" },
          { la: "petō, petere, petīvī, petītum", en: "to seek, to aim at, to beg, to beseech, to ask" },
          { la: "regō, regere, rēxī, rēctum", en: "to rule, to guide, to direct" },
          { la: "relinquō, relinquere, relīquī, relictum", en: "to leave behind, to leave, to abandon, to desert" },
          { la: "revertō, revertere, revertī, reversum", en: "to turn back" },
          { la: "servō, servāre, servāvī, servātum", en: "to preserve, to save, to keep, to guard" },
          { la: "stō, stāre, stetī, statum", en: "to stand, to stand still; to stand firm (first conjugation, but the third part is <i>stetī</i>)" },
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist" },
          { la: "teneō, tenēre, tenuī, tentum", en: "to hold, to keep, to possess, to restrain" },
          { la: "terreō, terrēre, terruī, territum", en: "to frighten, to terrify" },
          { la: "timeō, timēre, timuī", en: "to fear, to be afraid (of)" },
          { la: "veniō, venīre, vēnī, ventum", en: "to come, to arrive" },
          { la: "videō, vidēre, vīdī, vīsum", en: "to see; to observe, to understand" },
          { la: "vīvō, vīvere, vīxī, vīctum", en: "to live" },
          { la: "vocō, vocāre, vocāvī, vocātum", en: "to call, to summon" }
        ] },
        { title: "Older little words", items: [
          { la: "ā / ab (+abl.)", en: "from, away from; by (<i>ab</i> before a vowel or h)" },
          { la: "ad", note: "preposition (takes the accusative)", en: "to, up to, near to" },
          { la: "ante (+acc.)", en: "before, in front of (a preposition: it takes the accusative)" },
          { la: "ante (adv.)", en: "before, previously" },
          { la: "at", en: "but; but, mind you; but, you say" },
          { la: "aut", en: "or" },
          { la: "bene", en: "well, satisfactorily, quite" },
          { la: "crās", en: "tomorrow" },
          { la: "cum", note: "preposition (takes the ablative)", en: "with (on the end of <i>mē</i>, <i>tē</i>, <i>sē</i>, <i>nōbīs</i>, <i>vōbīs</i>: <i>sēcum</i>)" },
          { la: "dē", note: "preposition (takes the ablative)", en: "down from, from; about, concerning" },
          { la: "et", en: "and; even" },
          { la: "ex (or) ē", note: "preposition (takes the ablative)", en: "out of, from, from within; by reason of, on account of" },
          { la: "in", note: "preposition (+ abl.)", en: "in, on" },
          { la: "in", note: "preposition (+ acc.)", en: "into, toward; against" },
          { la: "nōn", en: "not" },
          { la: "numquam", en: "never" },
          { la: "per (+acc.)", en: "through; (with a reflexive pronoun) by: <i>per sē</i>, by himself (it takes the accusative)" },
          { la: "post (+acc.)", en: "after, behind" },
          { la: "sed", en: "but" },
          { la: "sī", en: "if" },
          { la: "tamen", en: "nevertheless, still" },
          { la: "tum", en: "then, at that time" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
