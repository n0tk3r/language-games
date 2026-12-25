/*!
 * Case Detective: the case files of Wheelock's chapter 25 (8th grade, Latin II), unit "25" (2.28).
 *
 * This file is DATA ONLY. It sets window.CD_UNITS["25"] and has no other effect. The game loads it when an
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
 * CD_UNITS["25"] = {
 *   chapter: 25, grade: 8, title, bookTitle,     // bookTitle: Wheelock's own chapter title
 *   jobs:     one job of the accusative (of: "acc"): the subject of an infinitive (asubj) in an indirect statement.
 *             One question also uses the ablative's jobs of chapters 14 and 18 (agent, means, manner, accomp).
 *   method:   [{ title, text }] x3,
 *   wordList: { intro, groups: [{ title, items: [{ la, note?, en }] }] },
 *   files: [
 *     c25-said       1  indirect statement: an accusative and a present infinitive, with no word for “that”
 *     c25-self       2  the subject of the infinitive: sē (the speaker) or eum, eam, eōs (another); mē, tē, nōs, vōs
 *     c25-before     3  the perfect active infinitive: vēnisse, before the main verb
 *     c25-after      4  the future active infinitive: ventūrum esse, after the main verb
 *     c25-pass       5  the passive infinitives: laudārī, laudātum esse
 *     c25-five       6  the five infinitives side by side, in every conjugation
 *     c25-then       7  after a past main verb: was coming, had come, would come
 *     c25-heads      8  the verbs that open an indirect statement: saying, knowing, thinking, perceiving
 *     c25-words      9  the chapter's noun, adjectives and adverbs
 *     c25-deeds     10  the chapter's verbs
 *     c25-final     11  the chapter mixed
 *   ]
 * }
 * The infinitives are the Notebook charts c25-infinitives-1 (laudō, moneō) and c25-infinitives-2 (agō, audiō,
 * capiō); indirect statement is the Notebook chart c25-statement.
 *
 * Words: chapters 1 to 25 of the vocabulary file only. Every lemma is a headword of that file letter for letter.
 * Every Latin card and every Latin word of a text is a real form of a word of chapters 1 to 25, macrons as the
 * book prints them. An infinitive is made by rule from its verb's entry: the present active is the second part;
 * the present passive ends in -rī (laudārī, monērī, audīrī) or, in the third conjugation, in -ī (agī, capī); the
 * perfect active is the third part less -ī with -isse; the perfect passive is the fourth part with esse; the
 * future active is the participle in -ūrus with esse. The passive infinitive of faciō and of patefaciō is a later
 * chapter's and is never here.
 * In an indirect statement the subject of the infinitive is always there, in the accusative, and it comes before the
 * infinitive's own object; that object is a thing, so no sentence can be read two ways. The English keeps “that”.
 * After a past main verb it says was (present infinitive), had (perfect) and would (future).
 * Option keys. A Latin card's key is its form, or the words it shows (latin: true). A case card is keyed by its
 * case, a job card by its job; a time card by same, before, after or none; an infinitive's name by ipa, ipp, ifa,
 * ifp or iua (present active, present passive, perfect active, perfect passive, future active).
 * Word: { w, r, lemma, g, t?, after?, tag? } as in data.js; r is its case, or its job key where the job is the
 * point (asubj for the subject of an infinitive). A preposition or an adverb has r: null.
 * An infinitive: r "verb", tag "infinitive", g “to …”. The participle of laudātum esse and of ventūrum esse is a
 * word of its own: r "acc" beside an accusative subject, lemma its verb's headword, tag "describes X".
 * Tags: "subject" (the subject of a passive verb), "passive", "infinitive", "after ad" (a noun after its
 * preposition), "describes X" (an adjective or a participle beside its noun or pronoun).
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* lemma (the headword of the vocabulary file) -> a short meaning; it never gives the job away. The older words
     say what the units of chapters 9 to 24 say. */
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
    "spēs": "hope", "fidēs": "trust, loyalty, promise", "iūdex": "judge", "senātus": "senate", "beneficium": "kindness",
    "familia": "household, family", "memoria": "memory", "brevis": "short, brief", "lingua": "tongue, language", "ferōx": "fierce, savage", "fidēlis": "faithful, loyal", "geminus": "twin",
    "sapiēns": "wise", "ultimus": "farthest, last", "suī": "himself, herself, itself, themselves",
    "ipse": "himself, herself, itself; the very", "vērus": "true", "falsus": "false"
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
  /** a participle beside its noun: r is its case (its noun's), its lemma the verb's headword, its gloss the
      English of this form (“praising”, “praised”, “about to praise”); its label names its noun */
  function pc(form, role, lemma, gloss, noun) { return { w: form, r: role, lemma: lemma, g: gloss, tag: "describes " + noun }; }
  /** (2.28) the subject of an infinitive in an indirect statement: an accusative whose job is the point */
  function sa(form, lemma, extra) { return n(form, "asubj", lemma, extra); }
  /** (2.28) a pronoun as the subject of an infinitive: sē, eum, eam, eōs, eās, mē, tē, nōs, vōs */
  function sp(form, lemma, gloss, extra) { return pr(form, "asubj", lemma, gloss, extra); }
  /** (2.28) an infinitive of one word (venīre, vēnisse, laudārī): its English is “to …” */
  function inf(form, lemma, gloss) { return v(form, lemma, gloss, { tag: "infinitive" }); }
  /** (2.28) esse beside a participle (laudātum esse, ventūrum esse): the two words make one infinitive */
  function ESSE() { return v("esse", "sum", "to be", { tag: "infinitive" }); }
  /** (2.28) the participle of laudātum esse or ventūrum esse: accusative, like the subject it describes */
  function ip(form, lemma, gloss, noun) { return pc(form, "acc", lemma, gloss, noun); }
  /** a little word with no job of its own: a preposition, an adverb, nōn */
  function x(form, lemma, gloss) { return { w: form, r: null, lemma: lemma, g: gloss }; }
  function AB(form) { return x(form, "ā / ab", "from, away from; by"); }
  function EX(form) { return x(form, "ex", "out of, from"); }   /* the vocabulary file's "ex (or) ē": lemma "ex" */
  function DE(form) { return x(form, "dē", "down from, from; about"); }
  function CUM(form) { return x(form || "cum", "cum", "with"); }
  function IN(form, gloss) { return x(form || "in", "in", gloss || "in, on; into"); }
  function AD(form) { return x(form || "ad", "ad", "to, toward"); }
  function NON() { return x("nōn", "nōn", "not"); }
  function HIC() { return x("hīc", "hīc", "here"); }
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
    asubj: { key: "asubj", name: "Subject of an infinitive", abbr: "Subj. of inf.", question: "Who or what, after “that”?",
             job: "the subject of an infinitive after a verb of saying, thinking, knowing or perceiving: an accusative", tag: "the infinitive’s subject",
             hook: "After a verb of saying, thinking, knowing or perceiving, the subject is an <b>accusative</b> and its verb an <b>infinitive</b>: <i>Dīcit puellam venīre</i>, “He says that the girl is coming”. Latin has no word for “that” here.", of: "acc" }
  };
  /* the older jobs of the cases, as cards beside the subject of an infinitive: each is keyed by its case */
  var CASEJOB = {
    acc: { label: "Direct object", sub: "What gets the action?" },
    nom: { label: "Subject of the main verb", sub: "Who does it?" },
    dat: { label: "Indirect object", sub: "To or for whom?" }
  };

  /* the ablative's jobs of chapters 14 and 18 (js/units/ch18.js), named exactly as there, for the cards of a job
     question on the agent of a passive infinitive; a casebook that holds chapter 25 holds those chapters as well */
  var EARLIER = {
    agent: { name: "Ablative of personal agent", question: "By whom?" },
    means: { name: "Ablative of means", question: "By what? With what?" },
    manner: { name: "Ablative of manner", question: "How?" },
    accomp: { name: "Ablative of accompaniment", question: "With whom?" }
  };

  /* ---------------------------------------------------------------- options */
  function opts(keys) {
    return keys.map(function (k) {
      if (JOBS[k]) { return { k: k, label: JOBS[k].name, sub: JOBS[k].question }; }
      if (EARLIER[k]) { return { k: k, label: EARLIER[k].name, sub: EARLIER[k].question }; }
      return { k: k, label: CASEJOB[k].label, sub: CASEJOB[k].sub };
    });
  }
  /* the four cards of a job question in this chapter */
  function jobs4() { return opts(["asubj", "acc", "nom", "dat"]); }
  function forms(list) { return list.map(function (f) { return { k: f, label: f, latin: true }; }); }
  /* cards in plain words, each with its key: [key, label] (js/units/ch14.js's meanings()) */
  function meanings(list) { return list.map(function (p) { return { k: p[0], label: p[1] }; }); }
  /* an infinitive's time, counted from the main verb (chapter 23's cards for a participle) */
  var TIME = { same: "Same time as the main verb", before: "Before the main verb", after: "After the main verb", none: "It names no time" };
  function times() { return ["same", "before", "after", "none"].map(function (k) { return { k: k, label: TIME[k] }; }); }
  /* the five infinitives by name: a question shows four of them */
  var INF = { ipa: "Present active infinitive", ipp: "Present passive infinitive", ifa: "Perfect active infinitive",
              ifp: "Perfect passive infinitive", iua: "Future active infinitive" };
  function infs(keys) { return keys.map(function (k) { return { k: k, label: INF[k] }; }); }
  var CASE_PROMPT = "What case is the highlighted word?";
  var JOB_PROMPT = "What job does the highlighted word do?";
  var GAP_PROMPT = " Which form fills the gap?";
  var WORD_PROMPT = " Which word fills the gap?";
  var TIME_PROMPT = "When does the highlighted infinitive’s action happen?";
  /** the time of an infinitive of two words (ventūram esse, laudātum esse) */
  function TIMEOF(phrase) { return "When does <i>" + phrase + "</i> happen, counted from the main verb?"; }
  /** a Latin sentence or phrase put into English */
  function SAYS(phrase) { return "What does <i>" + phrase + "</i> say?"; }
  /** an English sentence put into Latin */
  function LATIN(en) { return "Which is Latin for “" + en + "”?"; }
  /** an infinitive by its name */
  function WHICH(form) { return "Which infinitive is <i>" + form + "</i>?"; }

  /* ------------------------------------------------------------------ files */
  var FILES = [
    /* ============================ FILE 1 ============================ */
    {
      id: "c25-said", n: 1, title: "Says That: Dīcit Eam Venīre", notebook: "c25-statement",
      blurb: "An accusative and an infinitive, with no word for “that”.",
      briefing: [
        { mood: "wave",
          say: "A new construction, Detective: <b>indirect statement</b>. <i>Puella venit</i>, “The girl is coming.” Now someone reports it: “He says that the girl is coming.”" },
        { mood: "point",
          say: "Latin has <b>no word</b> for “that” here. The subject goes into the <b>accusative</b> and the verb into the <b>infinitive</b>: <i>Dīcit puellam venīre</i>." },
        { mood: "think", show: "recap",
          say: "It hangs on a verb of <b>saying, thinking, knowing or perceiving</b>: <i>dīcit, putat, scit, videt, audit</i>. English adds “that”." },
        { mood: "search", point: "notebook",
          say: "Find the head verb first, then the accusative subject and its infinitive. Your <b>Notebook</b> shows the pattern." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "dīcit, putat, scit, videt: the head verb" },
          { k: "acc", text: "puellam: the subject, in the accusative" },
          { k: "verb", text: "venīre: its verb, an infinitive" },
          { k: "verb", text: "no Latin word for “that”" },
          { k: "acc", text: "Dīcit puellam venīre: that the girl is coming" }
        ]
      },
      questions: [
        { id: "c25-said-1", type: "choice", shuffle: true,
          prompt: SAYS("Dīcit puellam venīre"),
          options: meanings([["stmt", "He says that the girl is coming"], ["girl", "The girl says that he is coming"], ["order", "He tells the girl to come"], ["past", "He said that the girl had come"]]), answer: "stmt",
          whyNot: {
            girl: "<i>Puellam</i> is accusative: she does the coming, not the saying. <i>Dīcit</i> has its own “he”.",
            order: "<i>Dīcit</i> reports: “says <b>that</b>”. The girl is the subject of <i>venīre</i>, not someone spoken to.",
            past: "<i>Dīcit</i> is present, “says”, and <i>venīre</i> happens at the same time: “is coming”."
          },
          clues: [
            { say: "<i>Dīcit</i> is present: “says”.", eliminates: "past" },
            { say: "<i>Puellam</i> is accusative: it cannot be the one who says.", eliminates: "girl" }
          ],
          why: "No word for “that”: the subject <i>puellam</i> is accusative, its verb <i>venīre</i> an infinitive. “He says <b>that</b> the girl is coming.”" },
        { id: "c25-said-2", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [v("Putat", "putō", "he thinks"), T(sa("amīcum", "amīcus")), P(inf("labōrāre", "labōrō", "to work"), ".")],
          translation: "He thinks that <b>the friend</b> is working.",
          options: jobs4(), answer: "asubj",
          whyNot: {
            acc: "A direct object gets an action. The friend <b>does</b> one: he works. He is the subject of <i>labōrāre</i>.",
            nom: "The subject of <i>putat</i> is “he”, inside the verb. A nominative would be <i>amīcus</i>.",
            dat: "An indirect object is dative: <i>amīcō</i>. <i>Amīcum</i> is accusative."
          },
          clues: [
            { say: "<i>Amīcum</i> ends in <b>-um</b>: accusative, not dative.", eliminates: "dat" },
            { say: "Who is working here?", eliminates: "acc" }
          ],
          why: "After <i>putat</i> the subject of the infinitive is accusative: <i>amīcum labōrāre</i>, “that the friend is working”." },
        { id: "c25-said-3", type: "choice", shuffle: true, gap: true,
          prompt: "“She says that <u>the boys</u> are running.”" + GAP_PROMPT,
          words: [v("Dīcit", "dīcō", "she says"), T(sa("puerōs", "puer")), P(inf("currere", "currō", "to run"), ".")],
          translation: "She says that <b>the boys</b> are running.",
          options: forms(["puerōs", "puerī", "puerīs", "puerum"]), answer: "puerōs",
          whyNot: {
            "puerī": "<i>Puerī</i> is nominative. Beside an infinitive the subject is accusative.",
            "puerīs": "<i>Puerīs</i> is dative or ablative. The subject of an infinitive is accusative.",
            "puerum": "<i>Puerum</i> is one boy. Here several run: <b>-ōs</b>."
          },
          clues: [
            { say: "More than one boy is running.", eliminates: "puerum" },
            { say: "A nominative needs a verb with a person, like <i>currunt</i>.", eliminates: "puerī" }
          ],
          why: "<i>Puerōs currere</i>: the subject in the accusative plural, the verb in the infinitive. “She says that the boys are running.”" },
        { id: "c25-said-4", type: "choice", shuffle: true, gap: true,
          prompt: "“I know that the king <u>is coming</u>.”" + GAP_PROMPT,
          words: [v("Sciō", "sciō", "I know"), sa("rēgem", "rēx"), T(P(inf("venīre", "veniō", "to come"), "."))],
          translation: "I know that the king <b>is coming</b>.",
          options: forms(["venīre", "venit", "veniēns", "venī"]), answer: "venīre",
          whyNot: {
            "venit": "<i>Venit</i> has a person of its own: “he comes”. Beside an accusative subject the verb is an infinitive.",
            "veniēns": "<i>Veniēns</i> is a participle, “coming”, and nominative. The statement needs an infinitive.",
            "venī": "<i>Venī</i> is an order: “Come!” A statement after <i>sciō</i> needs an infinitive."
          },
          clues: [
            { say: "No one is given an order here.", eliminates: "venī" },
            { say: "The subject <i>rēgem</i> is accusative: no verb with a person fits it.", eliminates: "venit" }
          ],
          why: "<i>Rēgem</i> is the accusative subject, so its verb is an infinitive. “I know that the king is coming.” Latin adds no word for “that”." },
        { id: "c25-said-5", type: "choice", shuffle: true,
          prompt: LATIN("They see that the ship is coming"),
          options: forms(["Vident nāvem venīre.", "Vident nāvis venīre.", "Vident nāvem venit.", "Vident nāvis venit."]), answer: "Vident nāvem venīre.",
          whyNot: {
            "Vident nāvis venīre.": "<i>Nāvis</i> is nominative. The subject of the infinitive has to be accusative: <i>nāvem</i>.",
            "Vident nāvem venit.": "<i>Venit</i> has a person. After the accusative subject the verb is an infinitive: <i>venīre</i>.",
            "Vident nāvis venit.": "These are two sentences side by side: “They see. The ship comes.” Nothing hangs on <i>vident</i>."
          },
          clues: [
            { say: "The subject of an infinitive is accusative.", eliminates: "Vident nāvis venīre." },
            { say: "The verb of the statement has no person of its own.", eliminates: "Vident nāvem venit." }
          ],
          why: "<i>Nāvem</i> is accusative and <i>venīre</i> an infinitive: together, “that the ship is coming”, hung on <i>vident</i>." },
        { id: "c25-said-6", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [v("Scīmus", "sciō", "we know"), T(sa("cīvēs", "cīvis")), P(inf("timēre", "timeō", "to be afraid"), ".")],
          translation: "We know that <b>the citizens</b> are afraid.",
          options: meanings([["acc", "Accusative plural"], ["nom", "Nominative plural"], ["gen", "Genitive singular"], ["dat", "Dative plural"]]), answer: "acc",
          whyNot: {
            nom: "<i>Cīvēs</i> can be nominative, but no verb here says “they”: <i>timēre</i> is an infinitive.",
            gen: "The genitive singular is <i>cīvis</i>, with a short <b>-is</b>.",
            dat: "The dative plural is <i>cīvibus</i>."
          },
          clues: [
            { say: "<b>-ēs</b> is no dative ending.", eliminates: "dat" },
            { say: "<i>Scīmus</i> says “we”. Nothing is left for a nominative to do.", eliminates: "nom" }
          ],
          why: "<b>-ēs</b> is nominative or accusative plural. As the subject of the infinitive <i>timēre</i>, <i>cīvēs</i> is accusative." },
        { id: "c25-said-7", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [v("Dīcit", "dīcō", "he says"), sa("puerum", "puer"), T(n("librum", "acc", "liber")), P(inf("legere", "legō", "to read"), ".")],
          translation: "He says that the boy is reading <b>a book</b>.",
          options: jobs4(), answer: "acc",
          whyNot: {
            asubj: "The subject of <i>legere</i> is <i>puerum</i>, which comes first. A book reads nothing: it gets read.",
            nom: "The main verb is <i>dīcit</i>, and “he” does the saying. A nominative would be <i>liber</i>.",
            dat: "The dative is <i>librō</i>. <i>Librum</i> is accusative."
          },
          clues: [
            { say: "<i>Librum</i> ends in <b>-um</b>: accusative, not dative.", eliminates: "dat" },
            { say: "Who reads, and what gets read?", eliminates: "asubj" }
          ],
          why: "An infinitive keeps its own object. <i>Puerum</i> does the reading and <i>librum</i> gets it: “that the boy is reading a book”." },
        { id: "c25-said-8", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [T(n("Magister", "nom", "magister")), v("putat", "putō", "thinks"), sa("puerōs", "puer"), P(inf("discere", "discō", "to learn"), ".")],
          translation: "<b>The teacher</b> thinks that the boys are learning.",
          options: jobs4(), answer: "nom",
          whyNot: {
            asubj: "The subject of the infinitive <i>discere</i> is <i>puerōs</i>, accusative. <i>Magister</i> is nominative: he thinks.",
            acc: "A direct object is accusative: <i>magistrum</i>. <i>Magister</i> is nominative.",
            dat: "The dative is <i>magistrō</i>. <i>Magister</i> is nominative."
          },
          clues: [
            { say: "<i>Magister</i> is no dative: that is <i>magistrō</i>.", eliminates: "dat" },
            { say: "The infinitive <i>discere</i> has its own subject, in the accusative.", eliminates: "asubj" }
          ],
          why: "Two subjects: <i>magister</i>, nominative, does the thinking; <i>puerōs</i>, accusative, does the learning." },
        { id: "c25-said-9", type: "choice", shuffle: true,
          prompt: SAYS("Crēdō tē valēre"),
          options: meanings([["stmt", "I believe that you (sg.) are well"], ["both", "I believe you (sg.) and am well"], ["order", "I believe you (sg.): be well!"], ["turn", "You (sg.) believe that I am well"]]), answer: "stmt",
          whyNot: {
            both: "<i>Valēre</i> is an infinitive: it cannot say “I am well”. Its subject is <i>tē</i>.",
            order: "An order would be <i>valē</i>. <i>Valēre</i> is the infinitive of the statement.",
            turn: "<i>Crēdō</i> ends in <b>-ō</b>: “I” believe. <i>Tē</i> is the subject of <i>valēre</i>."
          },
          clues: [
            { say: "<i>Crēdō</i>: the one who believes is “I”.", eliminates: "turn" },
            { say: "<i>Valēre</i> has no person of its own.", eliminates: "both" }
          ],
          why: "<i>Tē</i> is accusative, the subject of <i>valēre</i>: “I believe <b>that</b> you (sg.) are well.” A pronoun can be the subject too." },
        { id: "c25-said-10", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [v("Putat", "putō", "he thinks"), sa("puellam", "puella"), T(A(n("bonam", "acc", "bonus"), "puellam")), P(inf("esse", "sum", "to be"), ".")],
          translation: "He thinks that the girl is <b>good</b>.",
          options: meanings([["acc", "Accusative singular"], ["nom", "Nominative singular"], ["abl", "Ablative singular"], ["gen", "Genitive singular"]]), answer: "acc",
          whyNot: {
            nom: "With <i>est</i> it would be <i>bona</i>. Here it describes <i>puellam</i>, the accusative subject of <i>esse</i>.",
            abl: "The ablative is <i>bonā</i>, with a long <b>-ā</b>.",
            gen: "The genitive is <i>bonae</i>."
          },
          clues: [
            { say: "<i>Bonam</i> ends in <b>-am</b>, like <i>puellam</i>.", eliminates: "abl" },
            { say: "The word it describes is not nominative here.", eliminates: "nom" }
          ],
          why: "A word that describes the subject of the infinitive agrees with it: <i>puellam bonam esse</i>, “that the girl is good”." },
        { id: "c25-said-11", type: "choice", shuffle: true,
          prompt: "<i>Nautae nūntiant nāvem venīre.</i> Which word names the subject of <i>venīre</i>?",
          options: forms(["nāvem", "Nautae", "nūntiant", "venīre"]), answer: "nāvem",
          whyNot: {
            "Nautae": "<i>Nautae</i> is nominative, the subject of <i>nūntiant</i>: the sailors do the reporting.",
            "nūntiant": "<i>Nūntiant</i> is the main verb: “they report”.",
            "venīre": "<i>Venīre</i> is the action itself, “to come”. Its subject stands before it, in the accusative."
          },
          clues: [
            { say: "The subject of an infinitive is a noun or a pronoun.", eliminates: "nūntiant" },
            { say: "It is accusative, not nominative.", eliminates: "Nautae" }
          ],
          why: "<i>Nāvem</i> is accusative, the subject of <i>venīre</i>: “The sailors report that the ship is coming.”" },
        { id: "c25-said-12", type: "choice", shuffle: true,
          prompt: SAYS("Sentit tempestātem venīre"),
          options: meanings([["stmt", "He senses that a storm is coming"], ["both", "He senses a storm and comes"], ["past", "He sensed that a storm had come"], ["many", "They sense that a storm is coming"]]), answer: "stmt",
          whyNot: {
            both: "<i>Venīre</i> is an infinitive: it cannot say “he comes”. Its subject is <i>tempestātem</i>.",
            past: "<i>Sentit</i> is present, “senses”, and <i>venīre</i> happens at the same time.",
            many: "<i>Sentit</i> is one person: <b>-t</b>. “They sense” is <i>sentiunt</i>."
          },
          clues: [
            { say: "<i>Sentit</i> ends in <b>-t</b>: one person.", eliminates: "many" },
            { say: "<i>Sentit</i> is present.", eliminates: "past" }
          ],
          why: "A verb of perceiving can head a statement too: <i>tempestātem venīre</i>, “that a storm is coming”." },
        { id: "c25-said-13", type: "choice", shuffle: true, gap: true,
          prompt: "“We believe that the sailors are <u>brave</u>.”" + GAP_PROMPT,
          words: [v("Crēdimus", "crēdō", "we believe"), sa("nautās", "nauta"), T(A(n("fortēs", "acc", "fortis"), "nautās")), P(inf("esse", "sum", "to be"), ".")],
          translation: "We believe that the sailors are <b>brave</b>.",
          options: forms(["fortēs", "fortis", "fortia", "fortem"]), answer: "fortēs",
          whyNot: {
            "fortis": "<i>Fortis</i> is singular. <i>Nautās</i> is several sailors.",
            "fortia": "<i>Fortia</i> is neuter. A sailor, <i>nauta</i>, is masculine.",
            "fortem": "<i>Fortem</i> is accusative, but singular. <i>Nautās</i> is plural."
          },
          clues: [
            { say: "<i>Nauta</i> is no neuter word.", eliminates: "fortia" },
            { say: "<i>Nautās</i>: more than one sailor.", eliminates: "fortem" }
          ],
          why: "<i>Fortēs</i> describes <i>nautās</i>, the accusative subject of <i>esse</i>: accusative plural masculine, <b>-ēs</b>." },
        { id: "c25-said-14", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Māter", "nom", "māter"), v("videt", "videō", "sees"), T(sa("fīlium", "fīlius")), P(inf("currere", "currō", "to run"), ".")],
          translation: "The mother sees that <b>her son</b> is running.",
          options: jobs4(), answer: "asubj",
          whyNot: {
            acc: "She does see him, but he is doing something: running. He is the subject of the infinitive <i>currere</i>.",
            nom: "The subject of <i>videt</i> is <i>māter</i>. <i>Fīlium</i> is accusative.",
            dat: "The dative is <i>fīliō</i>. <i>Fīlium</i> is accusative."
          },
          clues: [
            { say: "<i>Māter</i> is the one who sees.", eliminates: "nom" },
            { say: "An infinitive follows: who does it?", eliminates: "acc" }
          ],
          why: "After <i>videt</i>, <i>fīlium currere</i> is a statement: “that her son is running”. <i>Fīlium</i> is the subject of the infinitive." }
      ]
    },
    /* ============================ FILE 2 ============================ */
    {
      id: "c25-self", n: 2, title: "Himself or Another: Sē, Eum", notebook: "c25-statement",
      blurb: "Who does the infinitive: the speaker, or someone else?",
      briefing: [
        { mood: "wave",
          say: "“The boy says that he is coming.” Which “he”: the boy himself, or another? English does not tell, Detective. Latin does." },
        { mood: "point",
          say: "The speaker himself is <b>sē</b>: <i>Puer dīcit sē venīre</i>. Another person is <b>eum</b>, <b>eam</b>, <b>eōs</b> or <b>eās</b>: <i>Puer dīcit eum venīre</i>." },
        { mood: "think", show: "recap",
          say: "<i>Sē</i> never changes: one or many, he or she. It always points back to the subject of the main verb: <i>Puellae dīcunt sē venīre</i>." },
        { mood: "search",
          say: "The infinitive’s subject is never left out. With “I”, “you” and “we” it is <i>mē</i>, <i>tē</i>, <i>nōs</i>, <i>vōs</i>: <i>Sciō mē errāre</i>, “I know that I am mistaken.”" }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "acc", text: "sē: the subject of the main verb again" },
          { k: "acc", text: "eum, eam: he, she (someone else)" },
          { k: "acc", text: "eōs, eās: they (other people)" },
          { k: "acc", text: "mē, tē: I, you (sg.); nōs, vōs: we, you (pl.)" },
          { k: "verb", text: "an infinitive’s subject is never left out" }
        ]
      },
      questions: [
        { id: "c25-self-1", type: "choice", shuffle: true,
          prompt: "<i>Puer dīcit sē venīre.</i> Who is coming?",
          options: meanings([["back", "The boy himself"], ["other", "Another boy or man"], ["woman", "A girl or woman"], ["several", "Several other people"]]), answer: "back",
          whyNot: {
            other: "Another boy or man would be <i>eum</i>. <i>Sē</i> points back to the subject, <i>puer</i>.",
            woman: "A girl or woman would be <i>eam</i>. <i>Sē</i> points back to the subject, <i>puer</i>.",
            several: "Several others would be <i>eōs</i> or <i>eās</i>. <i>Sē</i> is the one who speaks."
          },
          clues: [
            { say: "One person speaks, and <i>sē</i> is that person again.", eliminates: "several" },
            { say: "<i>Sē</i> is never a word for someone else.", eliminates: "other" }
          ],
          why: "<i>Sē</i> is the subject of the main verb again: the boy says that he <b>himself</b> is coming." },
        { id: "c25-self-2", type: "choice", shuffle: true,
          prompt: "<i>Rēgīna putat eam valēre.</i> Who is well?",
          options: meanings([["other", "Another woman or girl"], ["back", "The queen herself"], ["man", "A man or boy"], ["several", "Several other people"]]), answer: "other",
          whyNot: {
            back: "The queen herself would be <i>sē</i>. <i>Eam</i> is someone else.",
            man: "A man or boy would be <i>eum</i>. <i>Eam</i> is feminine.",
            several: "Several others would be <i>eōs</i> or <i>eās</i>. <i>Eam</i> is one person."
          },
          clues: [
            { say: "<i>Eam</i> ends in <b>-am</b>: one person, feminine.", eliminates: "man" },
            { say: "The word that points back to the subject is <i>sē</i>.", eliminates: "back" }
          ],
          why: "<i>Eam</i> is “she”, a woman or girl who is <b>not</b> the queen: “The queen thinks that she (another) is well.”" },
        { id: "c25-self-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl knows that <u>she</u> (herself) is mistaken.”" + WORD_PROMPT,
          words: [n("Puella", "nom", "puella"), v("scit", "sciō", "knows"), T(sp("sē", "suī", "she, herself")), P(inf("errāre", "errō", "to be mistaken"), ".")],
          translation: "The girl knows that <b>she</b> (herself) is mistaken.",
          options: forms(["sē", "eam", "ea", "sibi"]), answer: "sē",
          whyNot: {
            "eam": "<i>Eam</i> would be another woman or girl, not the one who knows.",
            "ea": "<i>Ea</i> is nominative. The subject of an infinitive is accusative.",
            "sibi": "<i>Sibi</i> is the dative, “to herself”. The subject of an infinitive is accusative."
          },
          clues: [
            { say: "A nominative cannot be the subject of an infinitive.", eliminates: "ea" },
            { say: "The same girl knows and is mistaken.", eliminates: "eam" }
          ],
          why: "The girl knows it about herself: <i>sē</i>, the accusative that points back to the subject." },
        { id: "c25-self-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The mother senses that <u>he</u> (her son) is afraid.”" + WORD_PROMPT,
          words: [n("Māter", "nom", "māter"), v("sentit", "sentiō", "senses"), T(sp("eum", "is", "he, him")), P(inf("timēre", "timeō", "to be afraid"), ".")],
          translation: "The mother senses that <b>he</b> (her son) is afraid.",
          options: forms(["eum", "sē", "is", "eī"]), answer: "eum",
          whyNot: {
            "sē": "<i>Sē</i> would be the mother herself. Her son is another person.",
            "is": "<i>Is</i> is nominative. The subject of an infinitive is accusative.",
            "eī": "<i>Eī</i> is dative, “to him”, or a nominative plural. The subject of an infinitive is accusative."
          },
          clues: [
            { say: "A nominative cannot be the subject of an infinitive.", eliminates: "is" },
            { say: "The one who is afraid is not the one who senses it.", eliminates: "sē" }
          ],
          why: "Her son is someone else, one person, masculine: <i>eum</i>. <i>Sē</i> would point back to the mother." },
        { id: "c25-self-5", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Nautae", "nom", "nauta"), v("dīcunt", "dīcō", "say"), T(sp("sē", "suī", "they, themselves")), P(inf("nāvigāre", "nāvigō", "to sail"), ".")],
          translation: "The sailors say that <b>they</b> are sailing.",
          options: jobs4(), answer: "asubj",
          whyNot: {
            acc: "The sailors do not “say themselves”. <i>Sē</i> does the sailing: it is the subject of <i>nāvigāre</i>.",
            nom: "<i>Sē</i> has no nominative. The subject of <i>dīcunt</i> is <i>nautae</i>.",
            dat: "The dative is <i>sibi</i>. <i>Sē</i> is accusative here."
          },
          clues: [
            { say: "“To themselves” would be <i>sibi</i>.", eliminates: "dat" },
            { say: "An infinitive follows: who does it?", eliminates: "acc" }
          ],
          why: "<i>Sē</i> points back to <i>nautae</i> and does the infinitive’s action: “that they (themselves) are sailing”." },
        { id: "c25-self-6", type: "choice", shuffle: true,
          prompt: SAYS("Sentiō mē valēre"),
          options: meanings([["mine", "I feel that I am well"], ["third", "He feels that I am well"], ["order", "Feel well, like me!"], ["second", "I feel that you (sg.) are well"]]), answer: "mine",
          whyNot: {
            third: "<i>Sentiō</i> ends in <b>-ō</b>: “I” feel.",
            order: "No order here: <i>sentiō</i> is “I feel”, and <i>mē</i> is the subject of <i>valēre</i>.",
            second: "“You (sg.)” would be <i>tē</i>. <i>Mē</i> is “I”, the subject of <i>valēre</i>."
          },
          clues: [
            { say: "<i>Sentiō</i>: the one who feels is “I”.", eliminates: "third" },
            { say: "<i>Mē</i> is the first person, not the second.", eliminates: "second" }
          ],
          why: "English says “I” twice. Latin says it in the verb, <i>sentiō</i>, and then as the accusative subject, <i>mē</i>." },
        { id: "c25-self-7", type: "choice", shuffle: true, gap: true,
          prompt: "“You (pl.) know that <u>we</u> are working.”" + WORD_PROMPT,
          words: [v("Scītis", "sciō", "you (pl.) know"), T(sp("nōs", "ego", "we, us")), P(inf("labōrāre", "labōrō", "to work"), ".")],
          translation: "You (pl.) know that <b>we</b> are working.",
          options: forms(["nōs", "vōs", "sē", "nōbīs"]), answer: "nōs",
          whyNot: {
            "vōs": "<i>Vōs</i> is “you (pl.)”. The ones who work here are “we”.",
            "sē": "<i>Sē</i> points back to a subject that is “he”, “she” or “they”. Here the subject is “you (pl.)”.",
            "nōbīs": "<i>Nōbīs</i> is dative or ablative. The subject of an infinitive is accusative."
          },
          clues: [
            { say: "The subject of an infinitive is accusative.", eliminates: "nōbīs" },
            { say: "The ones who know are not the ones who work.", eliminates: "vōs" }
          ],
          why: "“We” as the subject of an infinitive is the accusative <i>nōs</i>: <i>Scītis nōs labōrāre</i>." },
        { id: "c25-self-8", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [v("Videō", "videō", "I see"), T(sp("tē", "tū", "you (sg.)")), P(inf("rīdēre", "rīdeō", "to laugh"), ".")],
          translation: "I see that <b>you (sg.)</b> are laughing.",
          options: meanings([["acc", "Accusative singular"], ["abl", "Ablative singular"], ["nom", "Nominative singular"], ["dat", "Dative singular"]]), answer: "acc",
          whyNot: {
            abl: "<i>Tē</i> can be ablative, but nothing here asks for one. It does the infinitive’s action.",
            nom: "The nominative is <i>tū</i>.",
            dat: "The dative is <i>tibi</i>."
          },
          clues: [
            { say: "“To you (sg.)” would be <i>tibi</i>.", eliminates: "dat" },
            { say: "An infinitive follows, and it needs a subject.", eliminates: "abl" }
          ],
          why: "<i>Tē</i> is accusative or ablative. As the subject of the infinitive <i>rīdēre</i> it is accusative." },
        { id: "c25-self-9", type: "choice", shuffle: true,
          prompt: LATIN("The girls say that they (themselves) are running"),
          options: forms(["Puellae dīcunt sē currere.", "Puellae dīcunt eās currere.", "Puellae dīcunt currere.", "Puellae dīcunt sē currunt."]), answer: "Puellae dīcunt sē currere.",
          whyNot: {
            "Puellae dīcunt eās currere.": "<i>Eās</i> would be other women or girls, not the girls who speak.",
            "Puellae dīcunt currere.": "The infinitive’s subject cannot be left out: Latin needs <i>sē</i> here.",
            "Puellae dīcunt sē currunt.": "<i>Currunt</i> has a person. Beside the subject <i>sē</i> the verb is an infinitive."
          },
          clues: [
            { say: "In a statement an infinitive always has its subject beside it.", eliminates: "Puellae dīcunt currere." },
            { say: "The girls speak about themselves.", eliminates: "Puellae dīcunt eās currere." }
          ],
          why: "<i>Sē</i> points back to <i>puellae</i>, and the verb is the infinitive <i>currere</i>: “that they (themselves) are running”." },
        { id: "c25-self-10", type: "choice", shuffle: true,
          prompt: "<i>Fēminae dīcunt eās labōrāre.</i> Who is working?",
          options: meanings([["other", "Other women or girls"], ["back", "The women who speak"], ["men", "Other men or boys"], ["single", "One other woman"]]), answer: "other",
          whyNot: {
            back: "The speakers themselves would be <i>sē</i>.",
            men: "Men or boys would be <i>eōs</i>. <i>Eās</i> is feminine.",
            single: "One woman would be <i>eam</i>. <i>Eās</i> is plural."
          },
          clues: [
            { say: "<i>Eās</i> ends in <b>-ās</b>: feminine.", eliminates: "men" },
            { say: "<b>-ās</b> is a plural ending.", eliminates: "single" }
          ],
          why: "<i>Eās</i> is “they”, women or girls who are <b>not</b> the speakers. It is feminine and plural, the subject of <i>labōrāre</i>." },
        { id: "c25-self-11", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Magister", "nom", "magister"), v("scit", "sciō", "knows"), T(sp("eōs", "is", "they, them")), P(inf("discere", "discō", "to learn"), ".")],
          translation: "The teacher knows that <b>they</b> are learning.",
          options: jobs4(), answer: "asubj",
          whyNot: {
            acc: "He does not “know them” here: they are doing something. <i>Eōs</i> is the subject of <i>discere</i>.",
            nom: "The nominative is <i>eī</i>. The subject of <i>scit</i> is <i>magister</i>.",
            dat: "The dative is <i>eīs</i>. <i>Eōs</i> is accusative."
          },
          clues: [
            { say: "<i>Magister</i> is the one who knows.", eliminates: "nom" },
            { say: "Who is learning?", eliminates: "acc" }
          ],
          why: "<i>Eōs discere</i>: “that they are learning”. <i>Eōs</i>, accusative, does the infinitive’s action." },
        { id: "c25-self-12", type: "choice", shuffle: true, gap: true,
          prompt: "“The men think that <u>they</u> (themselves) are free.”" + WORD_PROMPT,
          words: [n("Virī", "nom", "vir"), v("putant", "putō", "think"), T(sp("sē", "suī", "they, themselves")), A(n("līberōs", "acc", "līber"), "sē"), P(inf("esse", "sum", "to be"), ".")],
          translation: "The men think that <b>they</b> (themselves) are free.",
          options: forms(["sē", "eōs", "eī", "sibi"]), answer: "sē",
          whyNot: {
            "eōs": "<i>Eōs</i> would be other men, not the men who think it.",
            "eī": "<i>Eī</i> is nominative plural, or a dative. The subject of an infinitive is accusative.",
            "sibi": "<i>Sibi</i> is the dative, “to themselves”. The subject of an infinitive is accusative."
          },
          clues: [
            { say: "The men think it about themselves.", eliminates: "eōs" },
            { say: "<i>Līberōs</i> is accusative, and so is the word it describes.", eliminates: "eī" }
          ],
          why: "<i>Sē</i> is the same for one or many. Here it is plural: <i>līberōs</i>, which describes it, shows that." },
        { id: "c25-self-13", type: "choice", shuffle: true,
          prompt: SAYS("Audīmus vōs venīre"),
          options: meanings([["stmt", "We hear that you (pl.) are coming"], ["turn", "You (pl.) hear that we are coming"], ["both", "We hear you (pl.) and come"], ["single", "We hear that you (sg.) are coming"]]), answer: "stmt",
          whyNot: {
            turn: "<i>Audīmus</i> ends in <b>-mus</b>: “we” hear. <i>Vōs</i> is the subject of <i>venīre</i>.",
            both: "<i>Venīre</i> is an infinitive: it cannot say “we come”. Its subject is <i>vōs</i>.",
            single: "One person would be <i>tē</i>. <i>Vōs</i> is “you (pl.)”."
          },
          clues: [
            { say: "<b>-mus</b>: the ones who hear are “we”.", eliminates: "turn" },
            { say: "<i>Vōs</i> is more than one person.", eliminates: "single" }
          ],
          why: "<i>Vōs</i> is accusative here, the subject of <i>venīre</i>: “We hear <b>that</b> you (pl.) are coming.”" },
        { id: "c25-self-14", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [v("Putō", "putō", "I think"), T(sp("hoc", "hic", "this")), A(n("vērum", "acc", "vērus"), "hoc"), P(inf("esse", "sum", "to be"), ".")],
          translation: "I think that <b>this</b> is true.",
          options: meanings([["acc", "Accusative singular"], ["nom", "Nominative singular"], ["abl", "Ablative singular"], ["gen", "Genitive singular"]]), answer: "acc",
          whyNot: {
            nom: "<i>Hoc</i> can be nominative, but no verb with a person follows: <i>esse</i> is an infinitive.",
            abl: "The ablative is <i>hōc</i>, with a long <b>ō</b>.",
            gen: "The genitive is <i>huius</i>."
          },
          clues: [
            { say: "The <b>o</b> of <i>hoc</i> is short here.", eliminates: "abl" },
            { say: "<i>Putō</i> says “I”. Nothing is left for a nominative to do.", eliminates: "nom" }
          ],
          why: "A thing can be the subject too: <i>hoc</i>, neuter accusative, with <i>vērum</i> agreeing. “I think that this is true.”" }
      ]
    },
    /* ============================ FILE 3 ============================ */
    {
      id: "c25-before", n: 3, title: "Already Done: Vēnisse", notebook: "c25-infinitives-1",
      blurb: "The perfect active infinitive: -isse, before the main verb.",
      briefing: [
        { mood: "wave",
          say: "So far the statement happened at the <b>same time</b> as the saying: <i>Dīcit puellam venīre</i>, “is coming”. What if she came <b>before</b>?" },
        { mood: "point",
          say: "Then Latin uses the <b>perfect infinitive</b>: <i>Dīcit puellam vēnisse</i>, “He says that the girl <b>came</b>”, or “has come”." },
        { mood: "think", show: "recap",
          say: "It is easy to build: the third principal part, less <b>-ī</b>, plus <b>-isse</b>. <i>Laudāvī</i> gives <i>laudāvisse</i>, <i>vēnī</i> gives <i>vēnisse</i>, <i>fuī</i> gives <i>fuisse</i>." },
        { mood: "search", point: "notebook",
          say: "By itself it says “to have praised”, “to have come”. Every verb takes the same <b>-isse</b>. Your <b>Notebook</b> has the whole chart." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "laudāvī, laudāvisse: to have praised" },
          { k: "verb", text: "monuī, monuisse; ēgī, ēgisse" },
          { k: "verb", text: "audīvī, audīvisse; cēpī, cēpisse" },
          { k: "verb", text: "fuī, fuisse: to have been" },
          { k: "verb", text: "-isse: before the main verb" }
        ]
      },
      questions: [
        { id: "c25-before-1", type: "choice", shuffle: true,
          prompt: SAYS("laudāvisse"),
          options: meanings([["have", "to have praised"], ["plain", "to praise"], ["been", "to have been praised"], ["about", "to be about to praise"]]), answer: "have",
          whyNot: {
            plain: "“To praise” is <i>laudāre</i>, the present infinitive.",
            been: "“To have been praised” is passive. <b>-isse</b> on the third part is active.",
            about: "“To be about to praise” looks ahead. <b>-isse</b> looks back."
          },
          clues: [
            { say: "The stem <i>laudāv-</i> is the perfect’s: it looks back.", eliminates: "about" },
            { say: "<b>-isse</b> is an active ending.", eliminates: "been" }
          ],
          why: "<i>Laudāvisse</i>: the third part <i>laudāvī</i>, less <b>-ī</b>, plus <b>-isse</b>. The perfect active infinitive, “to have praised”." },
        { id: "c25-before-2", type: "choice", shuffle: true,
          prompt: "Which is the perfect active infinitive of <i>moneō, monēre, monuī, monitum</i>?",
          options: forms(["monuisse", "monēre", "monērī", "monuistī"]), answer: "monuisse",
          whyNot: {
            "monēre": "<i>Monēre</i> is the present active infinitive: “to warn”.",
            "monērī": "<i>Monērī</i> is the present passive infinitive: “to be warned”.",
            "monuistī": "<i>Monuistī</i> has a person: “you (sg.) warned”. An infinitive has none."
          },
          clues: [
            { say: "It is built on the third part, <i>monuī</i>.", eliminates: "monēre" },
            { say: "An infinitive names no person.", eliminates: "monuistī" }
          ],
          why: "<i>Monuī</i>, less <b>-ī</b>, plus <b>-isse</b>: <i>monuisse</i>, “to have warned”." },
        { id: "c25-before-3", type: "choice", shuffle: true,
          prompt: "Which form of <i>agō, agere, ēgī, āctum</i> says “to have done”?",
          options: forms(["ēgisse", "ēgī", "agī", "ēgistis"]), answer: "ēgisse",
          whyNot: {
            "ēgī": "<i>Ēgī</i> is the third part itself: “I did”. The infinitive adds <b>-isse</b> to its stem.",
            "agī": "<i>Agī</i> is the present passive infinitive: “to be done”.",
            "ēgistis": "<i>Ēgistis</i> has a person: “you (pl.) did”. An infinitive has none."
          },
          clues: [
            { say: "“To have done” names no person.", eliminates: "ēgistis" },
            { say: "The stem you need is <i>ēg-</i>, with a long <b>ē</b>.", eliminates: "agī" }
          ],
          why: "<i>Ēgī</i>, less <b>-ī</b>, plus <b>-isse</b>: <i>ēgisse</i>. The third part gives the stem, as in every perfect form." },
        { id: "c25-before-4", type: "sentence", shuffle: true, prompt: TIME_PROMPT,
          words: [v("Dīcit", "dīcō", "he says"), sa("puellam", "puella"), T(P(inf("vēnisse", "veniō", "to have come"), "."))],
          translation: "He says that the girl <b>came</b>.",
          options: times(), answer: "before",
          whyNot: {
            same: "At the same time would be the present infinitive: <i>venīre</i>, “is coming”.",
            after: "A coming that has not happened yet needs the future infinitive, with <b>-ūrum esse</b>.",
            none: "An infinitive’s tense always sets its time, counted from the main verb."
          },
          clues: [
            { say: "The perfect stem <i>vēn-</i> looks back. It does not look ahead.", eliminates: "after" },
            { say: "The present infinitive would be <i>venīre</i>.", eliminates: "same" }
          ],
          why: "The perfect infinitive <i>vēnisse</i> is <b>before</b> the main verb: she came first, and now he says so." },
        { id: "c25-before-5", type: "choice", shuffle: true,
          prompt: SAYS("Scit eās discessisse"),
          options: meanings([["went", "He knows that they went away"], ["going", "He knows that they are going away"], ["later", "He knows that they will go away"], ["knew", "He knew that they had gone away"]]), answer: "went",
          whyNot: {
            going: "“Are going away” would be the present infinitive, <i>discēdere</i>.",
            later: "“Will go away” needs the future infinitive, <i>discessūrās esse</i>.",
            knew: "<i>Scit</i> is present: “knows”. “Knew” would be <i>scīvit</i>."
          },
          clues: [
            { say: "<i>Scit</i> is a present.", eliminates: "knew" },
            { say: "<b>-isse</b> looks back from the main verb.", eliminates: "later" }
          ],
          why: "<i>Discessisse</i>, from <i>discessī</i>: the perfect infinitive. The going came before the knowing: “that they went away”." },
        { id: "c25-before-6", type: "choice", shuffle: true, gap: true,
          prompt: "“I think that the students <u>learned</u> much.”" + GAP_PROMPT,
          words: [v("Putō", "putō", "I think"), sa("discipulōs", "discipulus"), n("multa", "acc", "multus"), T(P(inf("didicisse", "discō", "to have learned"), "."))],
          translation: "I think that the students <b>learned</b> much.",
          options: forms(["didicisse", "discere", "didicērunt", "discī"]), answer: "didicisse",
          whyNot: {
            "discere": "<i>Discere</i> is the present infinitive: “are learning”, at the same time as <i>putō</i>.",
            "didicērunt": "<i>Didicērunt</i> has a person: “they learned”. Beside the accusative subject the verb is an infinitive.",
            "discī": "<i>Discī</i> is the present passive infinitive, “to be learned”. The students did the learning."
          },
          clues: [
            { say: "The subject <i>discipulōs</i> is accusative: no verb with a person fits it.", eliminates: "didicērunt" },
            { say: "The learning is over.", eliminates: "discere" }
          ],
          why: "<i>Discō, discere, didicī</i>: the third part, less <b>-ī</b>, plus <b>-isse</b> is <i>didicisse</i>, “to have learned”." },
        { id: "c25-before-7", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [v("Dīcunt", "dīcō", "they say"), T(sp("eum", "is", "he, him")), n("librum", "acc", "liber"), P(inf("scrīpsisse", "scrībō", "to have written"), ".")],
          translation: "They say that <b>he</b> has written a book.",
          options: jobs4(), answer: "asubj",
          whyNot: {
            acc: "The object of <i>scrīpsisse</i> is <i>librum</i>: the book got written. <i>Eum</i> did the writing.",
            nom: "The nominative is <i>is</i>. The subject of <i>dīcunt</i> is “they”, inside the verb.",
            dat: "The dative is <i>eī</i>. <i>Eum</i> is accusative."
          },
          clues: [
            { say: "“To him” would be <i>eī</i>.", eliminates: "dat" },
            { say: "Who wrote, and what got written?", eliminates: "acc" }
          ],
          why: "The subject stays accusative whatever the infinitive’s tense: <i>eum scrīpsisse</i>, “that he has written”." },
        { id: "c25-before-8", type: "choice", shuffle: true,
          prompt: WHICH("fuisse"),
          options: infs(["ifa", "ipa", "ifp", "iua"]), answer: "ifa",
          whyNot: {
            ipa: "The present infinitive of <i>sum</i> is <i>esse</i>.",
            ifp: "<i>Sum</i> has no passive. <i>Fuisse</i> is its third part, <i>fuī</i>, with <b>-isse</b>.",
            iua: "The future infinitive of <i>sum</i> is <i>futūrum esse</i>."
          },
          clues: [
            { say: "<i>Sum, esse, fuī</i>: which part do you see?", eliminates: "ipa" },
            { say: "“To be” has no passive.", eliminates: "ifp" }
          ],
          why: "<i>Fuī</i>, less <b>-ī</b>, plus <b>-isse</b>: <i>fuisse</i>, “to have been”, the perfect active infinitive of <i>sum</i>." },
        { id: "c25-before-9", type: "sentence", shuffle: true, prompt: TIME_PROMPT,
          words: [v("Crēdō", "crēdō", "I believe"), sp("tē", "tū", "you (sg.)"), A(n("fortem", "acc", "fortis"), "tē"), T(P(inf("fuisse", "sum", "to have been"), "."))],
          translation: "I believe that you (sg.) <b>were</b> brave.",
          options: times(), answer: "before",
          whyNot: {
            same: "At the same time would be <i>esse</i>: “that you (sg.) are brave”.",
            after: "Later would be <i>futūrum esse</i>: “that you (sg.) will be brave”.",
            none: "An infinitive’s tense always sets its time, counted from the main verb."
          },
          clues: [
            { say: "<i>Fuisse</i> comes from <i>fuī</i>, “I was”.", eliminates: "same" },
            { say: "A perfect looks back. It does not look ahead.", eliminates: "after" }
          ],
          why: "<i>Fuisse</i> is the perfect infinitive of <i>sum</i>: the being brave came <b>before</b> the believing. “That you (sg.) were brave.”" },
        { id: "c25-before-10", type: "choice", shuffle: true, gap: true,
          prompt: "“She says that the boy <u>ran</u>.”" + GAP_PROMPT,
          words: [v("Dīcit", "dīcō", "she says"), sa("puerum", "puer"), T(P(inf("cucurrisse", "currō", "to have run"), "."))],
          translation: "She says that the boy <b>ran</b>.",
          options: forms(["cucurrisse", "currere", "cucurrit", "currēns"]), answer: "cucurrisse",
          whyNot: {
            "currere": "<i>Currere</i> is the present infinitive: “is running”, at the same time as <i>dīcit</i>.",
            "cucurrit": "<i>Cucurrit</i> has a person: “he ran”. Beside the accusative subject the verb is an infinitive.",
            "currēns": "<i>Currēns</i> is a participle, “running”, and nominative. The statement needs an infinitive."
          },
          clues: [
            { say: "The running is over.", eliminates: "currere" },
            { say: "The subject <i>puerum</i> is accusative: no verb with a person fits it.", eliminates: "cucurrit" }
          ],
          why: "<i>Currō, currere, cucurrī</i>: the third part repeats its first sound. With <b>-isse</b>: <i>cucurrisse</i>, “to have run”." },
        { id: "c25-before-11", type: "choice", shuffle: true,
          prompt: LATIN("I know that the king saw the city"),
          options: forms(["Sciō rēgem urbem vīdisse.", "Sciō rēgem urbem vidēre.", "Sciō rēx urbem vīdit.", "Sciō rēgem urbem vīdit."]), answer: "Sciō rēgem urbem vīdisse.",
          whyNot: {
            "Sciō rēgem urbem vidēre.": "<i>Vidēre</i> is the present infinitive: “sees”, at the same time as <i>sciō</i>.",
            "Sciō rēx urbem vīdit.": "A nominative and a verb with a person make a new sentence, not a statement hung on <i>sciō</i>.",
            "Sciō rēgem urbem vīdit.": "<i>Vīdit</i> has a person. Beside the accusative subject the verb is an infinitive."
          },
          clues: [
            { say: "The subject of the statement is accusative.", eliminates: "Sciō rēx urbem vīdit." },
            { say: "“Saw” is over before “I know”.", eliminates: "Sciō rēgem urbem vidēre." }
          ],
          why: "<i>Rēgem</i> is the accusative subject, <i>urbem</i> the object, and <i>vīdisse</i>, from <i>vīdī</i>, the perfect infinitive: “saw”." },
        { id: "c25-before-12", type: "choice", shuffle: true,
          prompt: "<i>Cēpisse</i> is built on which part of <i>capiō, capere, cēpī, captum</i>?",
          options: forms(["cēpī", "capiō", "capere", "captum"]), answer: "cēpī",
          whyNot: {
            "capiō": "The first part gives the present: <i>capiō</i>, “I take”.",
            "capere": "The second part is the present infinitive itself: “to take”.",
            "captum": "The fourth part gives the participle and the perfect passive: <i>captus</i>."
          },
          clues: [
            { say: "Look at the vowel: a long <b>ē</b>, not an <b>a</b>.", eliminates: "capere" },
            { say: "No <b>t</b> stands in <i>cēpisse</i>.", eliminates: "captum" }
          ],
          why: "The third part: <i>cēpī</i>, less <b>-ī</b>, plus <b>-isse</b>. <i>Cēpisse</i>, “to have taken”." },
        { id: "c25-before-13", type: "choice", shuffle: true, gap: true,
          prompt: "“We believe that you (pl.) <u>did</u> this.”" + GAP_PROMPT,
          words: [v("Crēdimus", "crēdō", "we believe"), sp("vōs", "tū", "you (pl.)"), pr("hoc", "acc", "hic", "this"), T(P(inf("fēcisse", "faciō", "to have done"), "."))],
          translation: "We believe that you (pl.) <b>did</b> this.",
          options: forms(["fēcisse", "facere", "fēcistis", "factum"]), answer: "fēcisse",
          whyNot: {
            "facere": "<i>Facere</i> is the present infinitive: “are doing”, at the same time as <i>crēdimus</i>.",
            "fēcistis": "<i>Fēcistis</i> has a person: “you (pl.) did”. Beside the subject <i>vōs</i> the verb is an infinitive.",
            "factum": "<i>Factum</i> is the fourth part, a participle: “done”. “To have done” is the third part with <b>-isse</b>."
          },
          clues: [
            { say: "The doing is over.", eliminates: "facere" },
            { say: "The subject <i>vōs</i> is accusative here: no verb with a person fits it.", eliminates: "fēcistis" }
          ],
          why: "<i>Faciō, facere, fēcī</i>: the third part with <b>-isse</b> is <i>fēcisse</i>. “We believe that you (pl.) did this.”" },
        { id: "c25-before-14", type: "sentence", shuffle: true, prompt: TIME_PROMPT,
          words: [v("Audiō", "audiō", "I hear"), sa("puellās", "puella"), T(P(inf("rīdēre", "rīdeō", "to laugh"), "."))],
          translation: "I hear that the girls <b>are laughing</b>.",
          options: times(), answer: "same",
          whyNot: {
            before: "Before would be the perfect infinitive: <i>rīsisse</i>, “laughed”.",
            after: "Later needs the future infinitive, with <b>-ūrās esse</b>.",
            none: "An infinitive’s tense always sets its time, counted from the main verb."
          },
          clues: [
            { say: "No <b>-isse</b> here.", eliminates: "before" },
            { say: "<i>Rīdēre</i> is the second part of <i>rīdeō</i>: a present.", eliminates: "after" }
          ],
          why: "The present infinitive <i>rīdēre</i> happens at the <b>same time</b> as <i>audiō</i>: they are laughing as I hear it." }
      ]
    },
    /* ============================ FILE 4 ============================ */
    {
      id: "c25-after", n: 4, title: "Still to Come: Ventūrum Esse", notebook: "c25-infinitives-1",
      blurb: "The future active infinitive: -ūrus with esse.",
      briefing: [
        { mood: "wave",
          say: "Before, at the same time, and now <b>after</b>: “He says that the girl <b>will come</b>.” For that Latin needs a future infinitive, Detective." },
        { mood: "point",
          say: "Take chapter 23’s participle in <b>-ūrus</b>, “about to”, and add <i>esse</i>: <i>ventūrus esse</i>, “to be about to come”." },
        { mood: "think", show: "recap",
          say: "The participle agrees with the accusative subject: <i>puerum ventūrum esse</i>, <i>puellam ventūram esse</i>, <i>puerōs ventūrōs esse</i>." },
        { mood: "search", point: "notebook",
          say: "Hoping looks ahead, so <i>spērō</i> likes this infinitive: <i>Spērō tē ventūrum esse</i>. Your <b>Notebook</b> lists all the forms." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "laudātūrus esse: to be about to praise" },
          { k: "acc", text: "-ūrum, -ūram: one subject, he or she" },
          { k: "acc", text: "-ūrōs, -ūrās: several subjects" },
          { k: "verb", text: "futūrum esse: the future infinitive of sum" },
          { k: "verb", text: "-ūrum esse: after the main verb" }
        ]
      },
      questions: [
        { id: "c25-after-1", type: "choice", shuffle: true,
          prompt: SAYS("laudātūrus esse"),
          options: meanings([["about", "to be about to praise"], ["been", "to have been praised"], ["have", "to have praised"], ["must", "to have to be praised"]]), answer: "about",
          whyNot: {
            been: "“To have been praised” is <i>laudātus esse</i>, with no <b>-ūr-</b>.",
            have: "“To have praised” is <i>laudāvisse</i>, on the third part.",
            must: "“Has to be praised” is the <b>-ndus</b> form with <i>sum</i>: <i>laudandus est</i>."
          },
          clues: [
            { say: "<b>-ūr-</b> looks ahead, not back.", eliminates: "have" },
            { say: "<b>-ūrus</b> is active: this one will do the praising.", eliminates: "been" }
          ],
          why: "The participle in <b>-ūrus</b> with <i>esse</i> is the future active infinitive: “to be about to praise”, “to be going to praise”." },
        { id: "c25-after-2", type: "sentence", shuffle: true, prompt: TIMEOF("ventūram esse"),
          words: [v("Scit", "sciō", "he knows"), sa("rēgīnam", "rēgīna"), T(ip("ventūram", "veniō", "about to come", "rēgīnam")), P(ESSE(), ".")],
          translation: "He knows that the queen <b>will come</b>.",
          options: times(), answer: "after",
          whyNot: {
            same: "At the same time would be the present infinitive: <i>venīre</i>, “is coming”.",
            before: "Before would be the perfect infinitive: <i>vēnisse</i>, “came”.",
            none: "An infinitive’s tense always sets its time, counted from the main verb."
          },
          clues: [
            { say: "<b>-ūr-</b> means “about to”.", eliminates: "before" },
            { say: "The present infinitive would be <i>venīre</i>.", eliminates: "same" }
          ],
          why: "The future infinitive <i>ventūram esse</i> is <b>after</b> the main verb: he knows it now, and she will come later." },
        { id: "c25-after-3", type: "choice", shuffle: true, gap: true,
          prompt: "“I hope that the boys <u>will come</u>.”" + GAP_PROMPT,
          words: [v("Spērō", "spērō", "I hope"), sa("puerōs", "puer"), T(ip("ventūrōs", "veniō", "about to come", "puerōs")), P(ESSE(), ".")],
          translation: "I hope that the boys <b>will come</b>.",
          options: forms(["ventūrōs", "ventūrum", "ventūrī", "ventūrās"]), answer: "ventūrōs",
          whyNot: {
            "ventūrum": "<i>Ventūrum</i> is singular. <i>Puerōs</i> is several boys.",
            "ventūrī": "<i>Ventūrī</i> is nominative. The subject <i>puerōs</i> is accusative, and the participle agrees.",
            "ventūrās": "<i>Ventūrās</i> is feminine. <i>Puerōs</i> is masculine."
          },
          clues: [
            { say: "More than one boy will come.", eliminates: "ventūrum" },
            { say: "The participle takes the case of the subject.", eliminates: "ventūrī" }
          ],
          why: "The participle agrees with the subject <i>puerōs</i>: accusative plural masculine, <b>-ōs</b>. With <i>esse</i>: “will come”." },
        { id: "c25-after-4", type: "choice", shuffle: true,
          prompt: "Which is the future active infinitive of <i>moneō, monēre, monuī, monitum</i>?",
          options: forms(["monitūrus esse", "monitus esse", "monuisse", "monērī"]), answer: "monitūrus esse",
          whyNot: {
            "monitus esse": "<i>Monitus esse</i> has no <b>-ūr-</b>: it is the perfect passive infinitive, “to have been warned”.",
            "monuisse": "<i>Monuisse</i> is the perfect active infinitive: “to have warned”.",
            "monērī": "<i>Monērī</i> is the present passive infinitive: “to be warned”."
          },
          clues: [
            { say: "The future infinitive has two words.", eliminates: "monuisse" },
            { say: "Look for <b>-ūr-</b>.", eliminates: "monitus esse" }
          ],
          why: "The fourth part <i>monitum</i> gives <i>monitūrus</i>, “about to warn”. With <i>esse</i>: the future active infinitive." },
        { id: "c25-after-5", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [v("Crēdit", "crēdō", "he believes"), sa("amīcum", "amīcus"), T(ip("ventūrum", "veniō", "about to come", "amīcum")), P(ESSE(), ".")],
          translation: "He believes that the friend <b>will come</b>.",
          options: meanings([["acc", "Accusative singular"], ["nom", "Nominative singular"], ["gen", "Genitive plural"], ["abl", "Ablative singular"]]), answer: "acc",
          whyNot: {
            nom: "<b>-um</b> is nominative only for a neuter. <i>Amīcum</i> is masculine, and accusative.",
            gen: "The genitive plural is <i>ventūrōrum</i>.",
            abl: "The ablative is <i>ventūrō</i>."
          },
          clues: [
            { say: "It ends like <i>amīcum</i>, the word it describes.", eliminates: "abl" },
            { say: "A friend, <i>amīcus</i>, is no neuter word.", eliminates: "nom" }
          ],
          why: "<i>Ventūrum</i> agrees with the subject <i>amīcum</i>: accusative singular masculine. The two words <i>ventūrum esse</i> are one infinitive." },
        { id: "c25-after-6", type: "choice", shuffle: true,
          prompt: LATIN("She says that she (herself) will come"),
          options: forms(["Dīcit sē ventūram esse.", "Dīcit sē ventūrum esse.", "Dīcit eam ventūram esse.", "Dīcit sē venīre."]), answer: "Dīcit sē ventūram esse.",
          whyNot: {
            "Dīcit sē ventūrum esse.": "<i>Ventūrum</i> is masculine. She speaks about herself: <b>-am</b>.",
            "Dīcit eam ventūram esse.": "<i>Eam</i> would be another woman or girl, not the one who speaks.",
            "Dīcit sē venīre.": "<i>Venīre</i> is the present infinitive: “is coming”, not “will come”."
          },
          clues: [
            { say: "“Will come” has not happened yet.", eliminates: "Dīcit sē venīre." },
            { say: "She speaks about herself.", eliminates: "Dīcit eam ventūram esse." }
          ],
          why: "<i>Sē</i> has one form for he and she. The participle shows which: <i>ventūram</i>, feminine, for a woman or girl." },
        { id: "c25-after-7", type: "choice", shuffle: true,
          prompt: SAYS("Putat nāvem ventūram esse"),
          options: meanings([["will", "He thinks that the ship will come"], ["came", "He thinks that the ship came"], ["coming", "He thinks that the ship is coming"], ["must", "He thinks that the ship must come"]]), answer: "will",
          whyNot: {
            came: "“Came” would be the perfect infinitive: <i>vēnisse</i>.",
            coming: "“Is coming” would be the present infinitive: <i>venīre</i>.",
            must: "“Must” is the job of the <b>-ndus</b> form. <b>-ūr-</b> only looks ahead."
          },
          clues: [
            { say: "<b>-ūr-</b>: about to, not yet.", eliminates: "came" },
            { say: "The present infinitive is one word.", eliminates: "coming" }
          ],
          why: "<i>Ventūram esse</i> is the future infinitive: after the thinking. <i>Ventūram</i> agrees with <i>nāvem</i>, a feminine word." },
        { id: "c25-after-8", type: "choice", shuffle: true, gap: true,
          prompt: "“We believe that he <u>will be</u> faithful.”" + GAP_PROMPT,
          words: [v("Crēdimus", "crēdō", "we believe"), sp("eum", "is", "he, him"), A(n("fidēlem", "acc", "fidēlis"), "eum"), T(ip("futūrum", "sum", "about to be", "eum")), P(ESSE(), ".")],
          translation: "We believe that he <b>will be</b> faithful.",
          options: forms(["futūrum", "futūram", "futūrus", "futūrōs"]), answer: "futūrum",
          whyNot: {
            "futūram": "<i>Futūram</i> is feminine. <i>Eum</i> is masculine.",
            "futūrus": "<i>Futūrus</i> is nominative. The subject <i>eum</i> is accusative, and the participle agrees.",
            "futūrōs": "<i>Futūrōs</i> is plural. <i>Eum</i> is one person."
          },
          clues: [
            { say: "<i>Eum</i> is one man or boy.", eliminates: "futūrōs" },
            { say: "The participle takes the case of the subject.", eliminates: "futūrus" }
          ],
          why: "The future infinitive of <i>sum</i> is <i>futūrum esse</i>, “to be about to be”. <i>Futūrum</i> agrees with <i>eum</i>." },
        { id: "c25-after-9", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [v("Dīcit", "dīcō", "he says"), sp("sē", "suī", "he, himself"), T(n("librum", "acc", "liber")), ip("lēctūrum", "legō", "about to read", "sē"), P(ESSE(), ".")],
          translation: "He says that he will read <b>the book</b>.",
          options: jobs4(), answer: "acc",
          whyNot: {
            asubj: "The subject is <i>sē</i>: he himself will read. The book gets read.",
            nom: "The nominative is <i>liber</i>. The subject of <i>dīcit</i> is “he”, inside the verb.",
            dat: "The dative is <i>librō</i>. <i>Librum</i> is accusative."
          },
          clues: [
            { say: "<i>Librum</i> ends in <b>-um</b>: accusative, not dative.", eliminates: "dat" },
            { say: "Who will read, and what will be read?", eliminates: "asubj" }
          ],
          why: "Two accusatives, two jobs: <i>sē</i> does the reading, <i>librum</i> gets it. <i>Lēctūrum</i> agrees with <i>sē</i>, the subject." },
        { id: "c25-after-10", type: "choice", shuffle: true,
          prompt: WHICH("factūrum esse"),
          options: infs(["iua", "ifp", "ifa", "ipp"]), answer: "iua",
          whyNot: {
            ifp: "The perfect passive is <i>factum esse</i>, with no <b>-ūr-</b>.",
            ifa: "The perfect active is <i>fēcisse</i>, one word on the third part.",
            ipp: "A present passive infinitive is one word, with no <i>esse</i>."
          },
          clues: [
            { say: "<b>-ūr-</b> looks ahead.", eliminates: "ifa" },
            { say: "A participle in <b>-ūrus</b> is active.", eliminates: "ifp" }
          ],
          why: "<i>Faciō, facere, fēcī, factum</i>: the fourth part gives <i>factūrus</i>, and with <i>esse</i> the future active infinitive, “to be about to do”." },
        { id: "c25-after-11", type: "choice", shuffle: true, gap: true,
          prompt: "“They say that the women <u>will work</u>.”" + GAP_PROMPT,
          words: [v("Dīcunt", "dīcō", "they say"), sa("fēminās", "fēmina"), T(ip("labōrātūrās", "labōrō", "about to work", "fēminās")), P(ESSE(), ".")],
          translation: "They say that the women <b>will work</b>.",
          options: forms(["labōrātūrās", "labōrātūrōs", "labōrātūram", "labōrātūrae"]), answer: "labōrātūrās",
          whyNot: {
            "labōrātūrōs": "<i>Labōrātūrōs</i> is masculine. <i>Fēminās</i> is feminine.",
            "labōrātūram": "<i>Labōrātūram</i> is singular. <i>Fēminās</i> is several women.",
            "labōrātūrae": "<i>Labōrātūrae</i> is nominative plural. The subject <i>fēminās</i> is accusative, and the participle agrees."
          },
          clues: [
            { say: "More than one woman will work.", eliminates: "labōrātūram" },
            { say: "The participle takes the case of the subject.", eliminates: "labōrātūrae" }
          ],
          why: "The participle agrees with the subject <i>fēminās</i>: accusative plural feminine, <b>-ās</b>. With <i>esse</i>: “will work”." },
        { id: "c25-after-12", type: "choice", shuffle: true,
          prompt: SAYS("Spērat eōs remānsūrōs esse"),
          options: meanings([["will", "He hopes that they will stay"], ["stayed", "He hopes that they stayed"], ["staying", "He hopes that they are staying"], ["turn", "They hope that he will stay"]]), answer: "will",
          whyNot: {
            stayed: "“Stayed” would be the perfect infinitive: <i>remānsisse</i>.",
            staying: "“Are staying” would be the present infinitive: <i>remanēre</i>.",
            turn: "<i>Spērat</i> is one person: “he hopes”. <i>Eōs</i> is the accusative subject of the infinitive."
          },
          clues: [
            { say: "<b>-t</b>: one person hopes.", eliminates: "turn" },
            { say: "<b>-ūr-</b>: about to, not yet.", eliminates: "stayed" }
          ],
          why: "What you hope for is still to come, so <i>spērō</i> often has the future infinitive: <i>remānsūrōs esse</i>, “will stay”." },
        { id: "c25-after-13", type: "choice", shuffle: true, gap: true,
          prompt: "“I know that he <u>will praise</u> the book.”" + GAP_PROMPT,
          words: [v("Sciō", "sciō", "I know"), sp("eum", "is", "he, him"), n("librum", "acc", "liber"), T(ip("laudātūrum", "laudō", "about to praise", "eum")), P(ESSE(), ".")],
          translation: "I know that he <b>will praise</b> the book.",
          options: forms(["laudātūrum", "laudātum", "laudātūram", "laudandum"]), answer: "laudātūrum",
          whyNot: {
            "laudātum": "<i>Laudātum esse</i> is “to have been praised”: passive and past. It has no <b>-ūr-</b>.",
            "laudātūram": "<i>Laudātūram</i> is feminine. The subject <i>eum</i> is masculine.",
            "laudandum": "<i>Laudandum</i> is the <b>-ndus</b> form: “has to be praised”."
          },
          clues: [
            { say: "<i>Eum</i> is a man or boy.", eliminates: "laudātūram" },
            { say: "“Will praise” is active and still to come.", eliminates: "laudātum" }
          ],
          why: "<i>Laudātūrum</i> agrees with the subject <i>eum</i>, not with the object <i>librum</i>: he is the one about to praise." },
        { id: "c25-after-14", type: "sentence", shuffle: true, prompt: TIMEOF("discessūrās esse"),
          words: [v("Nūntiant", "nūntiō", "they report"), sa("nāvēs", "nāvis"), T(ip("discessūrās", "discēdō", "about to depart", "nāvēs")), P(ESSE(), ".")],
          translation: "They report that the ships <b>will depart</b>.",
          options: times(), answer: "after",
          whyNot: {
            same: "At the same time would be the present infinitive: <i>discēdere</i>, “are departing”.",
            before: "Before would be the perfect infinitive: <i>discessisse</i>, “departed”.",
            none: "An infinitive’s tense always sets its time, counted from the main verb."
          },
          clues: [
            { say: "The present infinitive is one word.", eliminates: "same" },
            { say: "<b>-ūr-</b> looks ahead, not back.", eliminates: "before" }
          ],
          why: "<i>Discessūrās esse</i> is the future infinitive: the departing comes <b>after</b> the report. <i>Discessūrās</i> agrees with <i>nāvēs</i>." }
      ]
    },
    /* ============================ FILE 5 ============================ */
    {
      id: "c25-pass", n: 5, title: "Being Praised: Laudārī", notebook: "c25-infinitives-1",
      blurb: "The passive infinitives: -rī or -ī, and -tus with esse.",
      briefing: [
        { mood: "wave",
          say: "A statement can be passive too: “He says that the girl <b>is being praised</b>.” The infinitive turns passive, and you know that one already." },
        { mood: "point",
          say: "Chapters 18 and 21 gave it: <i>laudārī, monērī, audīrī</i>, and in the third conjugation just <b>-ī</b>: <i>agī, capī</i>. So: <i>Dīcit puellam laudārī</i>." },
        { mood: "think", show: "recap",
          say: "For “was praised” take the fourth part with <i>esse</i>: <i>laudātus esse</i>, “to have been praised”. The participle agrees: <i>puellam laudātam esse</i>." },
        { mood: "search", point: "notebook",
          say: "Now the subject of the infinitive <b>gets</b> the action, and it is still accusative. Your <b>Notebook</b> shows both passive infinitives." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "laudārī, monērī, audīrī: to be praised …" },
          { k: "verb", text: "agī, capī: third conjugation, just -ī" },
          { k: "verb", text: "laudātus esse: to have been praised" },
          { k: "acc", text: "-tum, -tam, -tōs, -tās, -ta: like the subject" },
          { k: "verb", text: "-rī: the same time; -tum esse: before" }
        ]
      },
      questions: [
        { id: "c25-pass-1", type: "choice", shuffle: true,
          prompt: SAYS("laudārī"),
          options: meanings([["being", "to be praised"], ["plain", "to praise"], ["been", "to have been praised"], ["did", "I praised"]]), answer: "being",
          whyNot: {
            plain: "“To praise” is <i>laudāre</i>, with <b>-re</b>. <b>-rī</b> is passive.",
            been: "“To have been praised” has two words: <i>laudātus esse</i>.",
            did: "“I praised” is <i>laudāvī</i>, with a <b>v</b>: the third part."
          },
          clues: [
            { say: "No <b>v</b> stands in this word.", eliminates: "did" },
            { say: "It ends in <b>-rī</b>, not in <b>-re</b>.", eliminates: "plain" }
          ],
          why: "<b>-rī</b> for <b>-re</b> makes the present infinitive passive: <i>laudāre</i>, “to praise”; <i>laudārī</i>, “to be praised”." },
        { id: "c25-pass-2", type: "choice", shuffle: true,
          prompt: "Which is the present passive infinitive of <i>capiō, capere, cēpī, captum</i>?",
          options: forms(["capī", "capere", "cēpī", "captus esse"]), answer: "capī",
          whyNot: {
            "capere": "<i>Capere</i> is the present active infinitive: “to take”.",
            "cēpī": "<i>Cēpī</i> is the third part, “I took”: a long <b>ē</b>, and a person.",
            "captus esse": "<i>Captus esse</i> is the perfect passive infinitive: “to have been taken”."
          },
          clues: [
            { say: "The present passive infinitive is one word.", eliminates: "captus esse" },
            { say: "It keeps the <b>a</b> of the present: <i>cap-</i>.", eliminates: "cēpī" }
          ],
          why: "In the third conjugation the whole <b>-ere</b> gives way to <b>-ī</b>: <i>capere</i>, “to take”; <i>capī</i>, “to be taken”." },
        { id: "c25-pass-3", type: "choice", shuffle: true,
          prompt: SAYS("Dīcit puellam laudārī"),
          options: meanings([["being", "He says that the girl is praised"], ["act", "He says that the girl praises"], ["was", "He says that the girl was praised"], ["will", "He says that the girl will praise"]]), answer: "being",
          whyNot: {
            act: "“Praises” would be <i>laudāre</i>. <b>-rī</b> is passive: the girl gets the praise.",
            was: "“Was praised” would be the perfect passive infinitive: <i>laudātam esse</i>.",
            will: "“Will praise” would be <i>laudātūram esse</i>: active, and still to come."
          },
          clues: [
            { say: "<b>-rī</b> is passive.", eliminates: "act" },
            { say: "<i>Laudārī</i> is a present infinitive: same time as <i>dīcit</i>.", eliminates: "was" }
          ],
          why: "<i>Puellam</i> is still the accusative subject, but of a passive infinitive: she <b>gets</b> the praise. “That the girl is praised.”" },
        { id: "c25-pass-4", type: "choice", shuffle: true, gap: true,
          prompt: "“We see that the boys <u>are being taught</u>.”" + GAP_PROMPT,
          words: [v("Vidēmus", "videō", "we see"), sa("puerōs", "puer"), T(P(inf("docērī", "doceō", "to be taught"), "."))],
          translation: "We see that the boys <b>are being taught</b>.",
          options: forms(["docērī", "docēre", "doctōs", "docentur"]), answer: "docērī",
          whyNot: {
            "docēre": "<i>Docēre</i> is active: the boys would be teaching someone.",
            "doctōs": "<i>Doctōs</i> needs <i>esse</i>, and then it is over: “were taught”.",
            "docentur": "<i>Docentur</i> has a person: “they are being taught”. Beside the accusative subject the verb is an infinitive."
          },
          clues: [
            { say: "The boys get the teaching.", eliminates: "docēre" },
            { say: "The subject <i>puerōs</i> is accusative: no verb with a person fits it.", eliminates: "docentur" }
          ],
          why: "<i>Docērī</i>, “to be taught”: the present passive infinitive, at the same time as <i>vidēmus</i>." },
        { id: "c25-pass-5", type: "choice", shuffle: true,
          prompt: SAYS("audītus esse"),
          options: meanings([["been", "to have been heard"], ["being", "to be heard"], ["about", "to be about to hear"], ["have", "to have heard"]]), answer: "been",
          whyNot: {
            being: "“To be heard” is one word: <i>audīrī</i>.",
            about: "“To be about to hear” has <b>-ūr-</b>: <i>audītūrus esse</i>.",
            have: "“To have heard” is active: <i>audīvisse</i>, on the third part."
          },
          clues: [
            { say: "No <b>-ūr-</b> here.", eliminates: "about" },
            { say: "<i>Audītus</i> is the perfect passive participle: “heard”.", eliminates: "have" }
          ],
          why: "The fourth part as a participle, with <i>esse</i>: <i>audītus esse</i>, the perfect passive infinitive, “to have been heard”." },
        { id: "c25-pass-6", type: "choice", shuffle: true, gap: true,
          prompt: "“I think that the girl <u>was praised</u>.”" + GAP_PROMPT,
          words: [v("Putō", "putō", "I think"), sa("puellam", "puella"), T(ip("laudātam", "laudō", "praised", "puellam")), P(ESSE(), ".")],
          translation: "I think that the girl <b>was praised</b>.",
          options: forms(["laudātam", "laudātum", "laudāta", "laudātūram"]), answer: "laudātam",
          whyNot: {
            "laudātum": "<i>Laudātum</i> is masculine or neuter. <i>Puellam</i> is feminine: <b>-am</b>.",
            "laudāta": "<i>Laudāta</i> is nominative. The subject <i>puellam</i> is accusative, and the participle agrees.",
            "laudātūram": "<i>Laudātūram esse</i> is active and still to come: “will praise”."
          },
          clues: [
            { say: "“Was praised” is over: no <b>-ūr-</b>.", eliminates: "laudātūram" },
            { say: "The participle takes the case of the subject.", eliminates: "laudāta" }
          ],
          why: "The participle agrees with the subject <i>puellam</i>: accusative singular feminine. <i>Laudātam esse</i>, “was praised”." },
        { id: "c25-pass-7", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [v("Scīmus", "sciō", "we know"), T(sa("dōnum", "dōnum")), ip("acceptum", "accipiō", "received", "dōnum"), P(ESSE(), ".")],
          translation: "We know that <b>the gift</b> was received.",
          options: jobs4(), answer: "asubj",
          whyNot: {
            acc: "With a passive verb the subject gets the action. <i>Dōnum</i> is the subject of <i>acceptum esse</i>.",
            nom: "<i>Dōnum</i> can be nominative, but the subject of <i>scīmus</i> is “we”, and the verb beside it is an infinitive.",
            dat: "The dative is <i>dōnō</i>."
          },
          clues: [
            { say: "<b>-um</b> is no dative ending.", eliminates: "dat" },
            { say: "<i>Scīmus</i> says “we”. Nothing is left for a nominative to do.", eliminates: "nom" }
          ],
          why: "<i>Dōnum acceptum esse</i>: “that the gift was received”. The subject of a passive infinitive is accusative too." },
        { id: "c25-pass-8", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [v("Audiō", "audiō", "I hear"), sa("dōna", "dōnum"), T(ip("data", "dō", "given", "dōna")), P(ESSE(), ".")],
          translation: "I hear that gifts <b>were given</b>.",
          options: meanings([["acc", "Accusative plural"], ["nom", "Nominative plural"], ["abl", "Ablative singular"], ["gen", "Genitive plural"]]), answer: "acc",
          whyNot: {
            nom: "<i>Data</i> can be nominative, but its noun <i>dōna</i> is the accusative subject of the infinitive.",
            abl: "The ablative singular is <i>datō</i> or <i>datā</i>.",
            gen: "The genitive plural is <i>datōrum</i>."
          },
          clues: [
            { say: "The <b>-a</b> is short: no ablative.", eliminates: "abl" },
            { say: "<i>Audiō</i> says “I”. Nothing is left for a nominative to do.", eliminates: "nom" }
          ],
          why: "<i>Data</i> agrees with <i>dōna</i>, neuter plural. As the subject of <i>data esse</i>, <i>dōna</i> is accusative, and so is its participle." },
        { id: "c25-pass-9", type: "sentence", shuffle: true, prompt: TIMEOF("scrīptum esse"),
          words: [v("Dīcunt", "dīcō", "they say"), sa("librum", "liber"), T(ip("scrīptum", "scrībō", "written", "librum")), P(ESSE(), ".")],
          translation: "They say that the book <b>was written</b>.",
          options: times(), answer: "before",
          whyNot: {
            same: "At the same time would be the present passive infinitive: <i>scrībī</i>, “is being written”.",
            after: "<i>Scrīptum</i> is a perfect participle: the writing is over, not still to come.",
            none: "An infinitive’s tense always sets its time, counted from the main verb."
          },
          clues: [
            { say: "A perfect participle looks back.", eliminates: "after" },
            { say: "The present passive infinitive is one word.", eliminates: "same" }
          ],
          why: "The perfect passive infinitive <i>scrīptum esse</i> is <b>before</b> the main verb: first the book was written, now they say so." },
        { id: "c25-pass-10", type: "choice", shuffle: true,
          prompt: LATIN("I know that the boys were warned"),
          options: forms(["Sciō puerōs monitōs esse.", "Sciō puerōs monērī.", "Sciō puerōs monuisse.", "Sciō puerī monitī sunt."]), answer: "Sciō puerōs monitōs esse.",
          whyNot: {
            "Sciō puerōs monērī.": "<i>Monērī</i> is the present passive infinitive: “are being warned”.",
            "Sciō puerōs monuisse.": "<i>Monuisse</i> is active: “that the boys warned” someone.",
            "Sciō puerī monitī sunt.": "A nominative and <i>sunt</i> make a new sentence, not a statement hung on <i>sciō</i>."
          },
          clues: [
            { say: "The boys got the warning.", eliminates: "Sciō puerōs monuisse." },
            { say: "The warning is over.", eliminates: "Sciō puerōs monērī." }
          ],
          why: "<i>Monitōs esse</i>, the perfect passive infinitive. <i>Monitōs</i> agrees with the subject <i>puerōs</i>: accusative plural masculine." },
        { id: "c25-pass-11", type: "choice", shuffle: true,
          prompt: WHICH("audīrī"),
          options: infs(["ipp", "ipa", "ifp", "ifa"]), answer: "ipp",
          whyNot: {
            ipa: "The present active is <i>audīre</i>, with <b>-re</b>.",
            ifp: "The perfect passive has two words: <i>audītus esse</i>.",
            ifa: "The perfect active is <i>audīvisse</i>, with <b>-isse</b>."
          },
          clues: [
            { say: "No <b>-isse</b> here.", eliminates: "ifa" },
            { say: "One word, with no <i>esse</i>.", eliminates: "ifp" }
          ],
          why: "<b>-rī</b> for <b>-re</b>: <i>audīre</i>, “to hear”; <i>audīrī</i>, “to be heard”. The present passive infinitive." },
        { id: "c25-pass-12", type: "choice", shuffle: true, gap: true,
          prompt: "“He thinks that the book <u>is being read</u>.”" + GAP_PROMPT,
          words: [v("Putat", "putō", "he thinks"), sa("librum", "liber"), T(P(inf("legī", "legō", "to be read"), "."))],
          translation: "He thinks that the book <b>is being read</b>.",
          options: forms(["legī", "legere", "lēctum", "lēgī"]), answer: "legī",
          whyNot: {
            "legere": "<i>Legere</i> is active: the book would be reading something.",
            "lēctum": "<i>Lēctum</i> needs <i>esse</i>, and then it is over: “was read”.",
            "lēgī": "<i>Lēgī</i>, with a long <b>ē</b>, is the third part: “I read”. The infinitive has a short <b>e</b>."
          },
          clues: [
            { say: "The book gets the reading.", eliminates: "legere" },
            { say: "The reading goes on now, so the stem is the present’s: a short <b>e</b>.", eliminates: "lēgī" }
          ],
          why: "<i>Legere</i>, “to read”; <i>legī</i>, “to be read”. Only the long <b>ē</b> of <i>lēgī</i>, “I read”, keeps the two apart." },
        { id: "c25-pass-13", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [v("Dīcit", "dīcō", "he says"), sa("urbem", "urbs"), AB("ā"), T(n("cīvibus", "agent", "cīvis")), P(inf("amārī", "amō", "to be loved"), ".")],
          translation: "He says that the city is loved <b>by the citizens</b>.",
          options: opts(["agent", "means", "manner", "accomp"]), answer: "agent",
          whyNot: {
            means: "A tool or a thing has no <i>ā</i>. The people who love the city have <i>ā</i> or <i>ab</i>.",
            manner: "Manner tells how, with <i>cum</i> or an adjective. <i>Ā cīvibus</i> tells who does it.",
            accomp: "“Together with” is <i>cum</i>. <i>Ā</i> beside a passive verb names the ones who do it."
          },
          clues: [
            { say: "No <i>cum</i> here.", eliminates: "accomp" },
            { say: "<i>Cīvēs</i> are people, and <i>ā</i> stands before them.", eliminates: "means" }
          ],
          why: "A passive infinitive keeps its agent: <i>ā cīvibus</i>, “by the citizens”, the ablative of personal agent with <i>ā</i>." },
        { id: "c25-pass-14", type: "sentence", shuffle: true, prompt: TIME_PROMPT,
          words: [v("Sentiō", "sentiō", "I sense"), sp("mē", "ego", "I, me"), T(P(inf("laudārī", "laudō", "to be praised"), "."))],
          translation: "I sense that I <b>am being praised</b>.",
          options: times(), answer: "same",
          whyNot: {
            before: "Before would be the perfect passive infinitive: <i>laudātum esse</i>, “was praised”.",
            after: "<i>Laudārī</i> is a present infinitive: it does not look ahead.",
            none: "An infinitive’s tense always sets its time, counted from the main verb."
          },
          clues: [
            { say: "One word, with no <i>esse</i>.", eliminates: "before" },
            { say: "No <b>-ūr-</b> here.", eliminates: "after" }
          ],
          why: "The present passive infinitive <i>laudārī</i> happens at the <b>same time</b> as <i>sentiō</i>: “that I am being praised”." }
      ]
    },
    /* ============================ FILE 6 ============================ */
    {
      id: "c25-five", n: 6, title: "Five Infinitives Side by Side", notebook: "c25-infinitives-2",
      blurb: "Three active, two passive: every conjugation.",
      briefing: [
        { mood: "wave",
          say: "Time to line them up, Detective. A verb like <i>laudō</i> has <b>five</b> infinitives you need: three active and two passive." },
        { mood: "point",
          say: "Active: <i>laudāre</i>, “to praise”; <i>laudāvisse</i>, “to have praised”; <i>laudātūrus esse</i>, “to be about to praise”." },
        { mood: "think", show: "recap",
          say: "Passive: <i>laudārī</i>, “to be praised”; <i>laudātus esse</i>, “to have been praised”. The second, third and fourth parts build all five." },
        { mood: "search",
          say: "The book’s chart shows a sixth, the future passive: <i>laudātum īrī</i>, “to be about to be praised”. It is rare: know it when you see it." },
        { mood: "point", point: "notebook",
          say: "Watch the look-alikes: <i>laudātum esse</i> is passive and over; <i>laudātūrum esse</i>, with <b>-ūr-</b>, is active and still to come. Your <b>Notebook</b> has both charts." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "laudāre, agere: to praise, to do" },
          { k: "verb", text: "laudāvisse, ēgisse: to have praised, done" },
          { k: "verb", text: "laudātūrus esse: to be about to praise" },
          { k: "verb", text: "laudārī, agī: to be praised, to be done" },
          { k: "verb", text: "laudātus esse: to have been praised" }
        ]
      },
      questions: [
        { id: "c25-five-1", type: "choice", shuffle: true,
          prompt: WHICH("captus esse"),
          options: infs(["ifp", "iua", "ipp", "ifa"]), answer: "ifp",
          whyNot: {
            iua: "The future active has <b>-ūr-</b>: <i>captūrus esse</i>.",
            ipp: "The present passive is one word: <i>capī</i>.",
            ifa: "The perfect active is one word on the third part: <i>cēpisse</i>."
          },
          clues: [
            { say: "No <b>-ūr-</b> here.", eliminates: "iua" },
            { say: "<i>Captus</i> is a participle: “taken”.", eliminates: "ifa" }
          ],
          why: "The fourth part as a participle, with <i>esse</i>: <i>captus esse</i>, “to have been taken”, the perfect passive infinitive." },
        { id: "c25-five-2", type: "choice", shuffle: true,
          prompt: WHICH("dīcere"),
          options: infs(["ipa", "ipp", "ifa", "iua"]), answer: "ipa",
          whyNot: {
            ipp: "The present passive of the third conjugation ends in <b>-ī</b>: <i>dīcī</i>.",
            ifa: "The perfect active is <i>dīxisse</i>, on the third part.",
            iua: "The future active has two words: <i>dictūrus esse</i>."
          },
          clues: [
            { say: "One word, with no <i>esse</i>.", eliminates: "iua" },
            { say: "It ends in <b>-re</b>.", eliminates: "ipp" }
          ],
          why: "<i>Dīcere</i> is the second part of <i>dīcō</i>: the present active infinitive, “to say”." },
        { id: "c25-five-3", type: "choice", shuffle: true,
          prompt: "Which infinitive of <i>audiō, audīre, audīvī, audītum</i> is passive?",
          options: forms(["audītus esse", "audītūrus esse", "audīvisse", "audīre"]), answer: "audītus esse",
          whyNot: {
            "audītūrus esse": "<b>-ūrus</b> is active: “to be about to hear”.",
            "audīvisse": "<b>-isse</b> on the third part is active: “to have heard”.",
            "audīre": "<b>-re</b> is active: “to hear”. The passive would be <i>audīrī</i>."
          },
          clues: [
            { say: "The passive one has a perfect passive participle.", eliminates: "audīvisse" },
            { say: "<b>-ūr-</b> marks an active participle.", eliminates: "audītūrus esse" }
          ],
          why: "<i>Audītus esse</i>, “to have been heard”: the participle <i>audītus</i> is passive. The other three are active." },
        { id: "c25-five-4", type: "choice", shuffle: true,
          prompt: "<i>mittō, mittere, mīsī, missum</i>: which infinitive says “to be sent”?",
          options: forms(["mittī", "mittere", "mīsisse", "missus esse"]), answer: "mittī",
          whyNot: {
            "mittere": "<i>Mittere</i> is active: “to send”.",
            "mīsisse": "<i>Mīsisse</i> is the perfect active: “to have sent”.",
            "missus esse": "<i>Missus esse</i> is the perfect passive: “to have been sent”."
          },
          clues: [
            { say: "“To be sent” is going on now: a present.", eliminates: "missus esse" },
            { say: "It is passive: no <b>-re</b>.", eliminates: "mittere" }
          ],
          why: "Third conjugation: <b>-ere</b> gives way to <b>-ī</b>. <i>Mittere</i>, “to send”; <i>mittī</i>, “to be sent”." },
        { id: "c25-five-5", type: "choice", shuffle: true,
          prompt: "Which form of <i>veniō, venīre, vēnī, ventum</i> says “to have come”?",
          options: forms(["vēnisse", "venīre", "ventūrus esse", "vēnistī"]), answer: "vēnisse",
          whyNot: {
            "venīre": "<i>Venīre</i> is the present infinitive: “to come”.",
            "ventūrus esse": "<i>Ventūrus esse</i> looks ahead: “to be about to come”.",
            "vēnistī": "<i>Vēnistī</i> has a person: “you (sg.) came”. An infinitive has none."
          },
          clues: [
            { say: "“To have come” names no person.", eliminates: "vēnistī" },
            { say: "It looks back, so it stands on the third part.", eliminates: "venīre" }
          ],
          why: "<i>Vēnī</i>, less <b>-ī</b>, plus <b>-isse</b>: <i>vēnisse</i>, the perfect active infinitive." },
        { id: "c25-five-6", type: "choice", shuffle: true,
          prompt: SAYS("laudātum īrī"),
          options: meanings([["rare", "to be about to be praised"], ["been", "to have been praised"], ["about", "to be about to praise"], ["being", "to be praised"]]), answer: "rare",
          whyNot: {
            been: "“To have been praised” is <i>laudātum esse</i>, with <i>esse</i>.",
            about: "“To be about to praise” is active: <i>laudātūrum esse</i>, with <b>-ūr-</b>.",
            being: "“To be praised” is one word: <i>laudārī</i>."
          },
          clues: [
            { say: "Two words, and the second is not <i>esse</i>.", eliminates: "been" },
            { say: "No <b>-ūr-</b> here.", eliminates: "about" }
          ],
          why: "The rare sixth infinitive, the future passive: <i>laudātum īrī</i>, “to be about to be praised”. Know it when you see it." },
        { id: "c25-five-7", type: "choice", shuffle: true, gap: true,
          prompt: "“I believe that the letter <u>was sent</u>.”" + GAP_PROMPT,
          words: [v("Crēdō", "crēdō", "I believe"), sa("litterās", "littera", { g: "a letter (a message)" }), T(ip("missās", "mittō", "sent", "litterās")), P(ESSE(), ".")],
          translation: "I believe that the letter <b>was sent</b>.",
          options: forms(["missās", "missūrās", "missa", "missōs"]), answer: "missās",
          whyNot: {
            "missūrās": "<i>Missūrās esse</i> is active and still to come: “will send”.",
            "missa": "<i>Missa</i> does not agree: <i>litterās</i> is accusative plural feminine, <b>-ās</b>.",
            "missōs": "<i>Missōs</i> is masculine. <i>Litterae</i> is a feminine word."
          },
          clues: [
            { say: "The sending is over: no <b>-ūr-</b>.", eliminates: "missūrās" },
            { say: "<i>Litterae</i>, a letter, is feminine.", eliminates: "missōs" }
          ],
          why: "One letter is the plural <i>litterae</i>, so the participle is plural too: <i>litterās missās esse</i>, “that the letter was sent”." },
        { id: "c25-five-8", type: "sentence", shuffle: true, prompt: TIME_PROMPT,
          words: [n("Puella", "nom", "puella"), v("dīcit", "dīcō", "says"), sp("sē", "suī", "she, herself"), inf("currere", "currō", "to run"), T(P(inf("posse", "possum", "to be able"), "."))],
          translation: "The girl says that she <b>can</b> run.",
          options: times(), answer: "same",
          whyNot: {
            before: "Before would be <i>potuisse</i>: “could”, “was able”.",
            after: "<i>Possum</i> has no future infinitive. <i>Posse</i> is its present.",
            none: "An infinitive’s tense always sets its time, counted from the main verb."
          },
          clues: [
            { say: "<i>Possum, posse, potuī</i>: which part?", eliminates: "before" },
            { say: "<i>Posse</i> is the second part of <i>possum</i>.", eliminates: "after" }
          ],
          why: "<i>Posse</i>, “to be able”, is the present infinitive of <i>possum</i>: same time as <i>dīcit</i>. <i>Currere</i> completes it." },
        { id: "c25-five-9", type: "choice", shuffle: true,
          prompt: "Which is the perfect infinitive of <i>possum, posse, potuī</i>?",
          options: forms(["potuisse", "posse", "potuistī", "potuerat"]), answer: "potuisse",
          whyNot: {
            "posse": "<i>Posse</i> is the present infinitive: “to be able”.",
            "potuistī": "<i>Potuistī</i> has a person: “you (sg.) were able”.",
            "potuerat": "<i>Potuerat</i> has a person too: “he had been able”."
          },
          clues: [
            { say: "It stands on the third part, <i>potuī</i>.", eliminates: "posse" },
            { say: "An infinitive names no person.", eliminates: "potuistī" }
          ],
          why: "<i>Potuī</i>, less <b>-ī</b>, plus <b>-isse</b>: <i>potuisse</i>, “to have been able”. The rule holds for every verb." },
        { id: "c25-five-10", type: "choice", shuffle: true,
          prompt: "In which sentence is the sailing still to come?",
          options: forms(["Dīcunt nautam nāvigātūrum esse.", "Dīcunt nautam nāvigāre.", "Dīcunt nautam nāvigāvisse.", "Dīxērunt nautam nāvigāvisse."]), answer: "Dīcunt nautam nāvigātūrum esse.",
          whyNot: {
            "Dīcunt nautam nāvigāre.": "<i>Nāvigāre</i> is the present infinitive: he is sailing as they speak.",
            "Dīcunt nautam nāvigāvisse.": "<i>Nāvigāvisse</i> is the perfect infinitive: he sailed before.",
            "Dīxērunt nautam nāvigāvisse.": "<b>-isse</b> is before the main verb, whatever its tense: “They said that he had sailed.”"
          },
          clues: [
            { say: "<b>-isse</b> looks back.", eliminates: "Dīcunt nautam nāvigāvisse." },
            { say: "Look for <b>-ūr-</b>.", eliminates: "Dīcunt nautam nāvigāre." }
          ],
          why: "<i>Nāvigātūrum esse</i>, the future infinitive: after the main verb. “They say that the sailor will sail.”" },
        { id: "c25-five-11", type: "choice", shuffle: true,
          prompt: "<i>dūcō, dūcere, dūxī, ductum</i>: which infinitive says “to have been led”?",
          options: forms(["ductus esse", "dūxisse", "dūcī", "ductūrus esse"]), answer: "ductus esse",
          whyNot: {
            "dūxisse": "<i>Dūxisse</i> is active: “to have led”.",
            "dūcī": "<i>Dūcī</i> is the present passive: “to be led”.",
            "ductūrus esse": "<i>Ductūrus esse</i> is active and looks ahead: “to be about to lead”."
          },
          clues: [
            { say: "No <b>-ūr-</b> in a passive infinitive.", eliminates: "ductūrus esse" },
            { say: "It is over, so the present will not do.", eliminates: "dūcī" }
          ],
          why: "The fourth part as a participle, with <i>esse</i>: <i>ductus esse</i>, the perfect passive infinitive." },
        { id: "c25-five-12", type: "choice", shuffle: true, gap: true,
          prompt: "“They report that the boys <u>were found</u>.”" + GAP_PROMPT,
          words: [v("Nūntiant", "nūntiō", "they report"), sa("puerōs", "puer"), T(ip("inventōs", "inveniō", "found", "puerōs")), P(ESSE(), ".")],
          translation: "They report that the boys <b>were found</b>.",
          options: forms(["inventōs", "inventī", "inventūrōs", "inventum"]), answer: "inventōs",
          whyNot: {
            "inventī": "<i>Inventī</i> is nominative. The subject <i>puerōs</i> is accusative, and the participle agrees.",
            "inventūrōs": "<i>Inventūrōs esse</i> is active and still to come: “will find”.",
            "inventum": "<i>Inventum</i> is singular. <i>Puerōs</i> is several boys."
          },
          clues: [
            { say: "More than one boy was found.", eliminates: "inventum" },
            { say: "The finding is over: no <b>-ūr-</b>.", eliminates: "inventūrōs" }
          ],
          why: "<i>Inventōs esse</i>, the perfect passive infinitive. The participle agrees with <i>puerōs</i>: accusative plural masculine." },
        { id: "c25-five-13", type: "choice", shuffle: true,
          prompt: "Which part of <i>laudō, laudāre, laudāvī, laudātum</i> builds <i>laudātūrus esse</i>?",
          options: forms(["laudātum", "laudāvī", "laudāre", "laudō"]), answer: "laudātum",
          whyNot: {
            "laudāvī": "The third part builds the perfect active infinitive: <i>laudāvisse</i>.",
            "laudāre": "The second part is the present active infinitive itself.",
            "laudō": "The first part is the present: “I praise”."
          },
          clues: [
            { say: "No <b>v</b> stands in <i>laudātūrus</i>.", eliminates: "laudāvī" },
            { say: "Look for the <b>t</b>.", eliminates: "laudāre" }
          ],
          why: "The fourth part: <i>laudātum</i> gives <i>laudātus</i> and <i>laudātūrus</i>. The perfect passive and the future active infinitive both start there." },
        { id: "c25-five-14", type: "sentence", shuffle: true, prompt: TIME_PROMPT,
          words: [v("Scit", "sciō", "he knows"), sp("mē", "ego", "I, me"), n("dōnum", "acc", "dōnum"), T(P(inf("accipere", "accipiō", "to receive"), "."))],
          translation: "He knows that I <b>am receiving</b> a gift.",
          options: times(), answer: "same",
          whyNot: {
            before: "Before would be <i>accēpisse</i>: “received”.",
            after: "Later would be <i>acceptūrum esse</i>, with <b>-ūr-</b>.",
            none: "An infinitive’s tense always sets its time, counted from the main verb."
          },
          clues: [
            { say: "No <b>-isse</b> here.", eliminates: "before" },
            { say: "One word, with no <i>esse</i>.", eliminates: "after" }
          ],
          why: "<i>Accipere</i> is the second part of <i>accipiō</i>: the present infinitive, at the <b>same time</b> as <i>scit</i>." }
      ]
    },
    /* ============================ FILE 7 ============================ */
    {
      id: "c25-then", n: 7, title: "Said That: Dīxit Eam Venīre", notebook: "c25-statement",
      blurb: "After a past main verb: was, had, would.",
      briefing: [
        { mood: "wave",
          say: "A twist, Detective. So far the head verb was a present: <i>dīcit</i>, “he says”. What if he <b>said</b> it yesterday: <i>dīxit</i>?" },
        { mood: "point",
          say: "In Latin the infinitive stays as it is: <i>Dīxit eam venīre</i>. A present infinitive is the <b>same time</b> as the main verb, whenever that is." },
        { mood: "think", show: "recap",
          say: "English is the one that changes. After a past main verb: <i>venīre</i>, “was coming”; <i>vēnisse</i>, “had come”; <i>ventūram esse</i>, “would come”." },
        { mood: "search",
          say: "After a future main verb nothing shifts: <i>Dīcet eam venīre</i>, “He will say that she is coming.”" },
        { mood: "point", point: "notebook",
          say: "So always count from the main verb: same time, before, after. Your <b>Notebook</b> sets <i>dīcit</i> and <i>dīxit</i> side by side." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "dīxit eam venīre: that she was coming" },
          { k: "verb", text: "dīxit eam vēnisse: that she had come" },
          { k: "verb", text: "dīxit eam ventūram esse: she would come" },
          { k: "verb", text: "dīcet eam venīre: that she is coming" },
          { k: "verb", text: "the infinitive counts from the main verb" }
        ]
      },
      questions: [
        { id: "c25-then-1", type: "sentence", shuffle: true, prompt: TIME_PROMPT,
          words: [n("Magister", "nom", "magister"), v("dīxit", "dīcō", "said"), sa("puerōs", "puer"), T(P(inf("labōrāre", "labōrō", "to work"), "."))],
          translation: "The teacher said that the boys <b>were working</b>.",
          options: times(), answer: "same",
          whyNot: {
            before: "Before would be <i>labōrāvisse</i>: “had worked”.",
            after: "Later would be <i>labōrātūrōs esse</i>: “would work”.",
            none: "An infinitive’s tense always sets its time, counted from the main verb."
          },
          clues: [
            { say: "No <b>-isse</b> here.", eliminates: "before" },
            { say: "One word, with no <i>esse</i>.", eliminates: "after" }
          ],
          why: "<i>Labōrāre</i> is a present infinitive: the <b>same time</b> as <i>dīxit</i>. He said it then, and they were working then." },
        { id: "c25-then-2", type: "choice", shuffle: true,
          prompt: SAYS("Putāvī eam discessisse"),
          options: meanings([["gone", "I thought that she had gone away"], ["going", "I thought that she was going away"], ["would", "I thought that she would go away"], ["thinks", "I think that she went away"]]), answer: "gone",
          whyNot: {
            going: "“Was going away” would be the present infinitive, <i>discēdere</i>.",
            would: "“Would go away” needs the future infinitive, <i>discessūram esse</i>.",
            thinks: "<i>Putāvī</i> is a perfect: “I thought”. “I think” would be <i>putō</i>."
          },
          clues: [
            { say: "<i>Putāvī</i> has the <b>-v-</b> of the perfect.", eliminates: "thinks" },
            { say: "<b>-isse</b> looks back from the main verb.", eliminates: "would" }
          ],
          why: "<i>Discessisse</i> is before <i>putāvī</i>, and <i>putāvī</i> is past itself: English steps back to “had gone away”." },
        { id: "c25-then-3", type: "choice", shuffle: true, gap: true,
          prompt: "“We saw that the family <u>was dining</u>.”" + GAP_PROMPT,
          words: [v("Vīdimus", "videō", "we saw"), sa("familiam", "familia"), T(P(inf("cēnāre", "cēnō", "to dine"), "."))],
          translation: "We saw that the family <b>was dining</b>.",
          options: forms(["cēnāre", "cēnāvisse", "cēnābat", "cēnat"]), answer: "cēnāre",
          whyNot: {
            "cēnāvisse": "<i>Cēnāvisse</i> is before the seeing: “had dined”.",
            "cēnābat": "<i>Cēnābat</i> has a person. After <i>vīdimus</i> the statement needs an infinitive.",
            "cēnat": "<i>Cēnat</i>, “dines”, has a person. The statement needs an infinitive."
          },
          clues: [
            { say: "A statement after <i>vīdimus</i> has no verb with a person.", eliminates: "cēnābat" },
            { say: "The dining goes on as we look.", eliminates: "cēnāvisse" }
          ],
          why: "The same time as the main verb: the present infinitive, <i>cēnāre</i>. After the past <i>vīdimus</i> English says “was dining”." },
        { id: "c25-then-4", type: "choice", shuffle: true,
          prompt: LATIN("He said that he (himself) would write this"),
          options: forms(["Dīxit sē hoc scrīptūrum esse.", "Dīxit sē hoc scrīpsisse.", "Dīxit sē hoc scrībere.", "Dīcit sē hoc scrīptūrum esse."]), answer: "Dīxit sē hoc scrīptūrum esse.",
          whyNot: {
            "Dīxit sē hoc scrīpsisse.": "<i>Scrīpsisse</i> is before the saying: “had written”.",
            "Dīxit sē hoc scrībere.": "<i>Scrībere</i> is the same time as the saying: “was writing”.",
            "Dīcit sē hoc scrīptūrum esse.": "<i>Dīcit</i> is a present: “He says that he will write this.”"
          },
          clues: [
            { say: "“Said” is past: look at the main verb.", eliminates: "Dīcit sē hoc scrīptūrum esse." },
            { say: "“Would” looks ahead from the saying.", eliminates: "Dīxit sē hoc scrīpsisse." }
          ],
          why: "After the saying: the future infinitive, <i>scrīptūrum esse</i>. English “would” after “said” is Latin’s plain <b>-ūrum esse</b>." },
        { id: "c25-then-5", type: "sentence", shuffle: true, prompt: TIMEOF("servātam esse"),
          words: [v("Nūntiāvit", "nūntiō", "he reported"), sa("urbem", "urbs"), T(ip("servātam", "servō", "saved", "urbem")), P(ESSE(), ".")],
          translation: "He reported that the city <b>had been saved</b>.",
          options: times(), answer: "before",
          whyNot: {
            same: "At the same time would be one word, <i>servārī</i>: “was being saved”.",
            after: "<i>Servātam</i> is a perfect participle: the saving was over, not still to come.",
            none: "An infinitive’s tense always sets its time, counted from the main verb."
          },
          clues: [
            { say: "<i>Servātam</i> is a perfect participle: it looks back.", eliminates: "after" },
            { say: "At the same time would take one word, in <b>-rī</b>.", eliminates: "same" }
          ],
          why: "The perfect passive infinitive is <b>before</b> the main verb, and <i>nūntiāvit</i> is past itself: “had been saved”." },
        { id: "c25-then-6", type: "choice", shuffle: true,
          prompt: SAYS("Vīdit sē vocārī"),
          options: meanings([["called", "He saw that he was being called"], ["over", "He saw that he had been called"], ["active", "He saw that he was calling"], ["sees", "He sees that he is being called"]]), answer: "called",
          whyNot: {
            over: "“Had been called” is the perfect passive infinitive: <i>vocātum esse</i>.",
            active: "“Was calling” is active: <i>vocāre</i>. The ending <b>-rī</b> is passive.",
            sees: "<i>Vīdit</i> is a perfect: “saw”. “Sees” would be <i>videt</i>."
          },
          clues: [
            { say: "<i>Vīdit</i>, with long <b>ī</b>, is the perfect of <i>videō</i>.", eliminates: "sees" },
            { say: "<b>-rī</b> is the passive of <b>-re</b>.", eliminates: "active" }
          ],
          why: "<i>Vocārī</i>, a present passive infinitive, is the same time as <i>vīdit</i>. After a past main verb English says “was being …”." },
        { id: "c25-then-7", type: "sentence", shuffle: true, prompt: TIME_PROMPT,
          words: [n("Magister", "nom", "magister"), v("dīcet", "dīcō", "will say"), sp("tē", "tū", "you (sg.)"), T(P(inf("discere", "discō", "to learn"), "."))],
          translation: "The teacher will say that you (sg.) <b>learn</b>.",
          options: times(), answer: "same",
          whyNot: {
            before: "Before would be <i>didicisse</i>: “learned”.",
            after: "A later time needs two words, in <b>-ūrum esse</b>. <i>Discere</i> is one, in <b>-re</b>.",
            none: "An infinitive’s tense always sets its time, counted from the main verb."
          },
          clues: [
            { say: "No <b>-isse</b> here.", eliminates: "before" },
            { say: "<i>Discere</i> is the second part of <i>discō</i>.", eliminates: "after" }
          ],
          why: "A present infinitive is the <b>same time</b> as the main verb, whenever that is: when he says it, you are learning." },
        { id: "c25-then-8", type: "choice", shuffle: true,
          prompt: SAYS("Sciet nōs vēnisse"),
          options: meanings([["arrived", "He will know that we have come"], ["coming", "He will know that we are coming"], ["later", "He will know that we will come"], ["knew", "He knew that we had come"]]), answer: "arrived",
          whyNot: {
            coming: "“Are coming” would be the present infinitive, <i>venīre</i>.",
            later: "“Will come” needs the future infinitive, <i>ventūrōs esse</i>.",
            knew: "<i>Sciet</i> is a future: “will know”. “Knew” would be <i>scīvit</i>."
          },
          clues: [
            { say: "<i>Sciet</i>, with <b>-e-</b>, is the future of <i>sciō</i>.", eliminates: "knew" },
            { say: "<b>-isse</b> looks back from the main verb.", eliminates: "later" }
          ],
          why: "<i>Vēnisse</i> is before <i>sciet</i>: first we come, then he will know it. No “had” here: the main verb is not past." },
        { id: "c25-then-9", type: "sentence", shuffle: true, prompt: TIMEOF("ventūrās esse"),
          words: [v("Nūntiābit", "nūntiō", "he will report"), sp("eās", "is", "they, them"), T(ip("ventūrās", "veniō", "about to come", "eās")), P(ESSE(), ".")],
          translation: "He will report that they <b>will come</b>.",
          options: times(), answer: "after",
          whyNot: {
            same: "At the same time would be the present infinitive: <i>venīre</i>, “are coming”.",
            before: "Before would be the perfect infinitive: <i>vēnisse</i>, “have come”.",
            none: "An infinitive’s tense always sets its time, counted from the main verb."
          },
          clues: [
            { say: "<b>-ūr-</b> means “about to”.", eliminates: "before" },
            { say: "The present infinitive would be one word.", eliminates: "same" }
          ],
          why: "The future infinitive is <b>after</b> the main verb, even a future one: first he will report, and later still they will come." },
        { id: "c25-then-10", type: "choice", shuffle: true,
          prompt: "“He said that she had come.” Which infinitive is “had come” in Latin?",
          options: infs(["ifa", "ipa", "iua", "ifp"]), answer: "ifa",
          whyNot: {
            ipa: "The present infinitive would be the same time as “said”: “was coming”.",
            iua: "The future infinitive would be after “said”: “would come”.",
            ifp: "“Had come” is something she did: active. The passive would be “had been …”."
          },
          clues: [
            { say: "The coming is before the saying.", eliminates: "iua" },
            { say: "“Had come” is something she did.", eliminates: "ifp" }
          ],
          why: "Before the main verb: the perfect infinitive. Latin has one for “came”, “has come” and “had come”: <i>vēnisse</i>." },
        { id: "c25-then-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl said that she <u>had seen</u> the ship.”" + GAP_PROMPT,
          words: [n("Puella", "nom", "puella"), v("dīxit", "dīcō", "said"), sp("sē", "suī", "she, herself"), n("nāvem", "acc", "nāvis"), T(P(inf("vīdisse", "videō", "to have seen"), "."))],
          translation: "The girl said that she <b>had seen</b> the ship.",
          options: forms(["vīdisse", "vidēre", "vīderat", "vīdit"]), answer: "vīdisse",
          whyNot: {
            "vidēre": "<i>Vidēre</i> would put the seeing at the same time as the saying.",
            "vīderat": "<i>Vīderat</i>, “had seen”, has a person. The statement needs an infinitive.",
            "vīdit": "<i>Vīdit</i> has a person. After <i>dīxit</i> the statement needs an infinitive."
          },
          clues: [
            { say: "After <i>dīxit</i> the statement has no verb with a person.", eliminates: "vīderat" },
            { say: "The seeing came before the saying.", eliminates: "vidēre" }
          ],
          why: "Before the main verb: the perfect infinitive, <i>vīdisse</i>. English “had seen” after “said” is Latin’s one perfect infinitive." },
        { id: "c25-then-12", type: "sentence", shuffle: true, prompt: TIMEOF("lēctūram esse"),
          words: [v("Putāvit", "putō", "he thought"), sp("eam", "is", "she, her"), n("librum", "acc", "liber"), T(ip("lēctūram", "legō", "about to read", "eam")), P(ESSE(), ".")],
          translation: "He thought that she <b>would read</b> the book.",
          options: times(), answer: "after",
          whyNot: {
            same: "At the same time would be the present infinitive: <i>legere</i>, “was reading”.",
            before: "Before would be the perfect infinitive: <i>lēgisse</i>, “had read”.",
            none: "An infinitive’s tense always sets its time, counted from the main verb."
          },
          clues: [
            { say: "<i>Lēctūram</i> is a future participle.", eliminates: "before" },
            { say: "<i>Legere</i> alone would be the same time.", eliminates: "same" }
          ],
          why: "The future infinitive is <b>after</b> the main verb. Seen from the past <i>putāvit</i>, English says “would read”." },
        { id: "c25-then-13", type: "choice", shuffle: true,
          prompt: LATIN("I heard that you (pl.) were coming"),
          options: forms(["Audīvī vōs venīre.", "Audīvī vōs vēnisse.", "Audīvī vōs ventūrōs esse.", "Audīvī vōs veniēbātis."]), answer: "Audīvī vōs venīre.",
          whyNot: {
            "Audīvī vōs vēnisse.": "<i>Vēnisse</i> is before the hearing: “had come”.",
            "Audīvī vōs ventūrōs esse.": "<i>Ventūrōs esse</i> is after the hearing: “would come”.",
            "Audīvī vōs veniēbātis.": "<i>Veniēbātis</i> has a person. After <i>audīvī</i> the statement needs an infinitive."
          },
          clues: [
            { say: "A statement after <i>audīvī</i> has no verb with a person.", eliminates: "Audīvī vōs veniēbātis." },
            { say: "“Were coming” is the same time as “heard”.", eliminates: "Audīvī vōs vēnisse." }
          ],
          why: "The same time as the main verb: the <b>present</b> infinitive, even where English says “were coming”. <i>Audīvī vōs venīre.</i>" },
        { id: "c25-then-14", type: "sentence", shuffle: true, prompt: TIME_PROMPT,
          words: [v("Sēnsit", "sentiō", "she felt"), sp("sē", "suī", "she, herself"), AB("ab"), n("omnibus", "agent", "omnis", { g: "all, everyone" }), T(P(inf("amārī", "amō", "to be loved"), "."))],
          translation: "She felt that she <b>was loved</b> by all.",
          options: times(), answer: "same",
          whyNot: {
            before: "Before would be <i>amātam esse</i>: “had been loved”.",
            after: "<i>Amārī</i> is a present infinitive, in <b>-rī</b>: nothing here looks ahead.",
            none: "An infinitive’s tense always sets its time, counted from the main verb."
          },
          clues: [
            { say: "One word in <b>-rī</b>: a present passive infinitive.", eliminates: "before" },
            { say: "No <b>-ūr-</b> here.", eliminates: "after" }
          ],
          why: "<i>Amārī</i>, a present passive infinitive: the <b>same time</b> as <i>sēnsit</i>. Both are past, so English says “was loved”." }
      ]
    },
    /* ============================ FILE 8 ============================ */
    {
      id: "c25-heads", n: 8, title: "Say, Know, Think, Perceive", notebook: "c25-statement",
      blurb: "Four kinds of verb can carry a “that”.",
      briefing: [
        { mood: "wave",
          say: "Which verbs can carry a “that”, Detective? Four kinds: verbs of <b>saying</b>, <b>knowing</b>, <b>thinking</b>, and <b>perceiving or feeling</b>." },
        { mood: "point",
          say: "Saying: <i>dīcō, nūntiō, nārrō, scrībō, doceō, ostendō, moneō</i>. Knowing: <i>sciō, intellegō, discō</i>, and <i>memoriā teneō</i>, “I remember”." },
        { mood: "think", show: "recap",
          say: "Thinking: <i>putō, crēdō, cōgitō, spērō</i>. Perceiving and feeling: <i>videō, audiō, sentiō</i>, and <i>gaudeō</i>, “I am glad”." },
        { mood: "search",
          say: "Two to watch. <i>Negō</i> is “I say that … <b>not</b>”: <i>Negat sē venīre</i>, “He says that he is not coming.” <i>Iubeō</i>, “I order”, keeps a plain “to”." },
        { mood: "point", point: "notebook",
          say: "A head verb can still take a plain object: <i>Puellam videt</i>, “He sees the girl.” No infinitive, no statement. Your <b>Notebook</b> has the pattern." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "saying: dīcō, negō, nūntiō, nārrō, scrībō" },
          { k: "verb", text: "knowing: sciō, nesciō, intellegō, discō" },
          { k: "verb", text: "thinking: putō, crēdō, cōgitō, spērō" },
          { k: "verb", text: "perceiving: videō, audiō, sentiō, gaudeō" },
          { k: "verb", text: "negō: I say that … not; iubeō: I order … to" }
        ]
      },
      questions: [
        { id: "c25-heads-1", type: "choice", shuffle: true,
          prompt: "<i>Nārrō, scrībō, nūntiō</i>: what kind of verbs are these?",
          options: meanings([["speech", "Verbs of saying"], ["knowledge", "Verbs of knowing"], ["thought", "Verbs of thinking"], ["senses", "Verbs of perceiving and feeling"]]), answer: "speech",
          whyNot: {
            knowledge: "Verbs of knowing are <i>sciō, nesciō, intellegō, discō</i>.",
            thought: "Verbs of thinking are <i>putō, crēdō, cōgitō, spērō</i>.",
            senses: "Verbs of perceiving and feeling are <i>videō, audiō, sentiō, gaudeō</i>."
          },
          clues: [
            { say: "To tell, to write, to report: each passes words on.", eliminates: "senses" },
            { say: "None of them means “know” or “learn”.", eliminates: "knowledge" }
          ],
          why: "<i>Nārrō</i> “tell”, <i>scrībō</i> “write”, <i>nūntiō</i> “report”: verbs of saying. Each can head an indirect statement." },
        { id: "c25-heads-2", type: "choice", shuffle: true,
          prompt: "<i>Nauta nārrat sē īnsulam vīdisse.</i> Which word is the head verb?",
          options: forms(["nārrat", "vīdisse", "Nauta", "īnsulam"]), answer: "nārrat",
          whyNot: {
            "vīdisse": "<i>Vīdisse</i> is the infinitive inside the statement: what he tells.",
            "Nauta": "<i>Nauta</i> is the subject of the head verb: the one who tells.",
            "īnsulam": "<i>Īnsulam</i> is the object of <i>vīdisse</i>: what he saw."
          },
          clues: [
            { say: "The head verb has a person: “he …”.", eliminates: "vīdisse" },
            { say: "A head verb is a verb.", eliminates: "Nauta" }
          ],
          why: "<i>Nārrat</i>, “he tells”: a verb of saying. The statement <i>sē īnsulam vīdisse</i>, “that he saw an island”, hangs on it." },
        { id: "c25-heads-3", type: "choice", shuffle: true,
          prompt: SAYS("Negat sē hoc fēcisse"),
          options: meanings([["denies", "He says that he did not do this"], ["silent", "He does not say that he did this"], ["will", "He says that he will not do this"], ["other", "He says that she did not do this"]]), answer: "denies",
          whyNot: {
            silent: "He does say something: <i>negat</i> is “says that … not”.",
            will: "“Will not do” would be the future infinitive, <i>factūrum esse</i>.",
            other: "<i>Sē</i> is the one who speaks. “She” would be <i>eam</i>."
          },
          clues: [
            { say: "<i>Fēcisse</i> is a perfect infinitive.", eliminates: "will" },
            { say: "<i>Sē</i> points back to the one who speaks.", eliminates: "other" }
          ],
          why: "<i>Negō</i> carries its own “not”: “He says that he did <b>not</b> do this”, or “He denies that he did this.”" },
        { id: "c25-heads-4", type: "choice", shuffle: true,
          prompt: LATIN("He says that the boys are not coming"),
          options: forms(["Negat puerōs venīre.", "Negat puerōs vēnisse.", "Nescit puerōs venīre.", "Negant puerum venīre."]), answer: "Negat puerōs venīre.",
          whyNot: {
            "Negat puerōs vēnisse.": "<i>Vēnisse</i> is before the saying: “that the boys did not come”.",
            "Nescit puerōs venīre.": "<i>Nescit</i> is “he does not know”: nobody says anything.",
            "Negant puerum venīre.": "<i>Negant</i> is “they say that … not”, and <i>puerum</i> is one boy."
          },
          clues: [
            { say: "One person speaks, of several boys.", eliminates: "Negant puerum venīre." },
            { say: "“Are not coming” is the same time as “says”.", eliminates: "Negat puerōs vēnisse." }
          ],
          why: "<i>Negat</i>, “he says that … not”, with the present infinitive <i>venīre</i>: “He says that the boys are not coming.”" },
        { id: "c25-heads-5", type: "choice", shuffle: true,
          prompt: SAYS("Intellegō eum errāre"),
          options: meanings([["stmt", "I understand that he is mistaken"], ["self", "I understand that I am mistaken"], ["past", "I understood that he was mistaken"], ["object", "I understand him and am mistaken"]]), answer: "stmt",
          whyNot: {
            self: "“I” as the subject of the infinitive would be <i>mē</i>. <i>Eum</i> is “he”.",
            past: "<i>Intellegō</i> is a present. “I understood” would be <i>intellēxī</i>.",
            object: "<i>Errāre</i> is an infinitive: <i>eum</i> is its subject, and the two make a statement."
          },
          clues: [
            { say: "The perfect would have <b>-lēx-</b>: <i>intellēxī</i>.", eliminates: "past" },
            { say: "<i>Eum</i> is one man or boy.", eliminates: "self" }
          ],
          why: "<i>Intellegō</i>, “understand”, is a verb of knowing: it heads the statement <i>eum errāre</i>, “that he is mistaken”." },
        { id: "c25-heads-6", type: "choice", shuffle: true,
          prompt: "In which sentence is <i>rēgem</i> a plain direct object?",
          options: forms(["Rēgem laudant.", "Rēgem venīre dīcunt.", "Putant rēgem valēre.", "Audiunt rēgem discēdere."]), answer: "Rēgem laudant.",
          whyNot: {
            "Rēgem venīre dīcunt.": "<i>Venīre</i> is an infinitive, and <i>rēgem</i> is its subject: “that the king is coming”.",
            "Putant rēgem valēre.": "<i>Valēre</i> is an infinitive, and <i>rēgem</i> is its subject: “that the king is well”.",
            "Audiunt rēgem discēdere.": "<i>Discēdere</i> is an infinitive, and <i>rēgem</i> is its subject: “that the king is going away”."
          },
          clues: [
            { say: "<i>Valēre</i> is an infinitive: someone “is well”.", eliminates: "Putant rēgem valēre." },
            { say: "<i>Discēdere</i> is an infinitive: someone “is going away”.", eliminates: "Audiunt rēgem discēdere." }
          ],
          why: "<i>Rēgem laudant</i>, “They praise the king”: no infinitive, so no statement. <i>Rēgem</i> simply gets the action." },
        { id: "c25-heads-7", type: "choice", shuffle: true,
          prompt: SAYS("Iubet puerōs venīre"),
          options: meanings([["command", "He orders the boys to come"], ["stmt", "He says that the boys are coming"], ["turn", "The boys order him to come"], ["past", "He ordered the boys to come"]]), answer: "command",
          whyNot: {
            stmt: "<i>Iubet</i> is “he orders”, not “he says”: English keeps a plain “to”.",
            turn: "<i>Iubet</i> is singular, “he orders”, and <i>puerōs</i> is accusative: the boys are told.",
            past: "<i>Iubet</i> is a present. “Ordered” would be <i>iussit</i>."
          },
          clues: [
            { say: "<i>Iubet</i> is a present: <i>iubeō, iubēre, iussī</i>.", eliminates: "past" },
            { say: "<i>Puerōs</i> is accusative: the boys are told.", eliminates: "turn" }
          ],
          why: "<i>Iubeō</i> takes an accusative and an infinitive too, but it reports nothing: “He orders the boys <b>to</b> come.”" },
        { id: "c25-heads-8", type: "sentence", shuffle: true, prompt: TIME_PROMPT,
          words: [v("Gaudeō", "gaudeō", "I am glad"), sp("tē", "tū", "you (sg.)"), T(P(inf("vēnisse", "veniō", "to have come"), "."))],
          translation: "I am glad that you (sg.) <b>have come</b>.",
          options: times(), answer: "before",
          whyNot: {
            same: "At the same time would be <i>venīre</i>: “that you (sg.) are coming”.",
            after: "Later would be a future infinitive, with <b>-ūr-</b>: “that you (sg.) will come”.",
            none: "An infinitive’s tense always sets its time, counted from the main verb."
          },
          clues: [
            { say: "<b>-isse</b> looks back.", eliminates: "after" },
            { say: "<i>Vēnisse</i> stands on the third part, <i>vēnī</i>.", eliminates: "same" }
          ],
          why: "<i>Gaudeō</i>, “I am glad”, is a verb of feeling: it heads a statement too. <i>Vēnisse</i> is <b>before</b> it: you came, and now I am glad." },
        { id: "c25-heads-9", type: "choice", shuffle: true, gap: true,
          prompt: "“I remember that she <u>said</u> this.”" + GAP_PROMPT,
          words: [n("Memoriā", "means", "memoria"), v("teneō", "teneō", "I hold"), sp("eam", "is", "she, her"), pr("hoc", "acc", "hic", "this"), T(P(inf("dīxisse", "dīcō", "to have said"), "."))],
          translation: "I remember that she <b>said</b> this.",
          options: forms(["dīxisse", "dīcere", "dīxit", "dīcit"]), answer: "dīxisse",
          whyNot: {
            "dīcere": "<i>Dīcere</i> would be the same time as the remembering: “that she is saying this”.",
            "dīxit": "<i>Dīxit</i> has a person. After <i>memoriā teneō</i> the statement needs an infinitive.",
            "dīcit": "<i>Dīcit</i> has a person, and it is a present. The statement needs an infinitive."
          },
          clues: [
            { say: "The statement has no verb with a person.", eliminates: "dīxit" },
            { say: "She said it earlier.", eliminates: "dīcere" }
          ],
          why: "<i>Memoriā teneō</i>, “I hold in memory”, is “I remember”: a verb of knowing. What she said came before: <i>dīxisse</i>." },
        { id: "c25-heads-10", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Magister", "nom", "magister"), v("docet", "doceō", "teaches"), T(sa("vītam", "vīta")), A(n("brevem", "acc", "brevis"), "vītam"), P(inf("esse", "sum", "to be"), ".")],
          translation: "The teacher teaches that <b>life</b> is short.",
          options: jobs4(), answer: "asubj",
          whyNot: {
            acc: "He does not teach life: he teaches <b>that</b> life is short. <i>Vītam</i> belongs to <i>esse</i>.",
            nom: "The subject of the main verb <i>docet</i> is <i>magister</i>, in the nominative.",
            dat: "<i>Vītam</i> is accusative, <b>-am</b>. The dative would be <i>vītae</i>."
          },
          clues: [
            { say: "<i>Vītam</i> ends in <b>-am</b>.", eliminates: "dat" },
            { say: "<i>Docet</i> already has its subject: <i>magister</i>.", eliminates: "nom" }
          ],
          why: "<i>Doceō</i> can head a statement: “teaches that …”. <i>Vītam</i> is the subject of the infinitive <i>esse</i>, so it is accusative." },
        { id: "c25-heads-11", type: "choice", shuffle: true, gap: true,
          prompt: "“They show that they are <u>faithful</u>.”" + GAP_PROMPT,
          words: [v("Ostendunt", "ostendō", "they show"), sp("sē", "suī", "they, themselves"), T(A(n("fidēlēs", "acc", "fidēlis"), "sē")), P(inf("esse", "sum", "to be"), ".")],
          translation: "They show that they are <b>faithful</b>.",
          options: forms(["fidēlēs", "fidēlis", "fidēlem", "fidēlia"]), answer: "fidēlēs",
          whyNot: {
            "fidēlis": "<i>Fidēlis</i> is nominative singular. Here it describes <i>sē</i>: accusative, and several people.",
            "fidēlem": "<i>Fidēlem</i> is singular. <i>Ostendunt</i> is “they”, so <i>sē</i> is several people.",
            "fidēlia": "<i>Fidēlia</i> is neuter. People take the masculine and feminine form: <i>fidēlēs</i>."
          },
          clues: [
            { say: "<i>Ostendunt</i>: more than one person.", eliminates: "fidēlem" },
            { say: "It describes people, not things.", eliminates: "fidēlia" }
          ],
          why: "<i>Sē</i> looks the same for one and for many. The main verb <i>ostendunt</i> shows it is many here: <i>sē fidēlēs esse</i>." },
        { id: "c25-heads-12", type: "choice", shuffle: true,
          prompt: SAYS("Monet viam longam esse"),
          options: meanings([["stmt", "He warns that the road is long"], ["past", "He warned that the road was long"], ["gone", "He warns that the road was long"], ["turn", "The long road warns him"]]), answer: "stmt",
          whyNot: {
            past: "<i>Monet</i> is a present. “Warned” would be <i>monuit</i>.",
            gone: "“Was long” would be the perfect infinitive, <i>fuisse</i>. <i>Esse</i> is a present.",
            turn: "<i>Viam longam</i> is accusative: it cannot be the subject of <i>monet</i>."
          },
          clues: [
            { say: "<i>Monet</i> is a present: <i>moneō, monēre, monuī</i>.", eliminates: "past" },
            { say: "<i>Esse</i> is the same time as <i>monet</i>.", eliminates: "gone" }
          ],
          why: "<i>Moneō</i>, “warn”, can head a statement too: <i>viam longam esse</i>, “that the road is long”." },
        { id: "c25-heads-13", type: "choice", shuffle: true,
          prompt: "Which of these verbs cannot head an indirect statement?",
          options: forms(["currit", "putat", "nārrat", "sentit"]), answer: "currit",
          whyNot: {
            "putat": "<i>Putat</i>, “he thinks”, is a verb of thinking: it can carry a “that”.",
            "nārrat": "<i>Nārrat</i>, “he tells”, is a verb of saying: it can carry a “that”.",
            "sentit": "<i>Sentit</i>, “he feels”, is a verb of perceiving: it can carry a “that”."
          },
          clues: [
            { say: "You can think that something is so.", eliminates: "putat" },
            { say: "You can tell that something is so.", eliminates: "nārrat" }
          ],
          why: "<i>Currit</i>, “he runs”: nobody “runs that” anything. A head verb says, thinks, knows or perceives." },
        { id: "c25-heads-14", type: "choice", shuffle: true,
          prompt: "<i>Cōgitō, crēdō, putō, spērō</i>: what kind of verbs are these?",
          options: meanings([["thought", "Verbs of thinking"], ["speech", "Verbs of saying"], ["knowledge", "Verbs of knowing"], ["senses", "Verbs of perceiving and feeling"]]), answer: "thought",
          whyNot: {
            speech: "Verbs of saying are <i>dīcō, negō, nūntiō, nārrō, scrībō</i>.",
            knowledge: "Verbs of knowing are <i>sciō, nesciō, intellegō, discō</i>.",
            senses: "Verbs of perceiving and feeling are <i>videō, audiō, sentiō, gaudeō</i>."
          },
          clues: [
            { say: "None of them passes words on to anyone.", eliminates: "speech" },
            { say: "To believe is not yet to know.", eliminates: "knowledge" }
          ],
          why: "<i>Cōgitō</i> “think”, <i>crēdō</i> “believe”, <i>putō</i> “suppose”, <i>spērō</i> “hope”: verbs of thinking. Each can head a statement." }
      ]
    },
    /* ============================ FILE 9 ============================ */
    {
      id: "c25-words", n: 9, title: "Tongues, Twins, New Words",
      blurb: "One noun, five words to describe, two small words.",
      briefing: [
        { mood: "wave",
          say: "New words for the casebook, Detective. <i>Lingua</i> is “tongue” and so “language”: English “linguist” and “bilingual” come from it." },
        { mood: "point",
          say: "Five words to describe: <i>ferōx</i> “fierce”, <i>fidēlis</i> “faithful”, <i>geminus</i> “twin”, <i>sapiēns</i> “wise”, <i>ultimus</i> “farthest” or “last”." },
        { mood: "think", show: "recap",
          say: "<i>Ferōx, ferōcis</i> and <i>sapiēns, sapientis</i> have one nominative for all three genders, like <i>potēns</i>. The genitive shows the stem." },
        { mood: "point",
          say: "<i>Sapiēns</i> standing alone is a person: “a wise man”, “a philosopher”. <i>Geminī</i>, “the Twins”, is a sign in the night sky." },
        { mood: "search",
          say: "Two small words: <i>dehinc</i>, “then, next”, and <i>hīc</i>, “here”. Mind the long <b>ī</b>: <i>hic</i> with a short i is “this”." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "lingua, linguae, f. (tongue; language)" },
          { k: "nom", text: "ferōx, ferōcis (fierce); fidēlis (faithful)" },
          { k: "nom", text: "sapiēns, sapientis (wise; a wise man)" },
          { k: "nom", text: "geminus (twin); ultimus (farthest, last)" },
          { k: "nom", text: "dehinc (then, next); hīc (here)" }
        ]
      },
      questions: [
        { id: "c25-words-1", type: "choice", shuffle: true,
          prompt: "Which word means “tongue” or “language”?",
          options: forms(["lingua", "littera", "laus", "liber"]), answer: "lingua",
          whyNot: {
            "littera": "<i>Littera</i> is a letter of the alphabet; <i>litterae</i>, a letter you send.",
            "laus": "<i>Laus, laudis</i> is “praise”.",
            "liber": "<i>Liber, librī</i> is “book”."
          },
          clues: [
            { say: "English “literal” comes from the word for a letter.", eliminates: "littera" },
            { say: "English “library” comes from the word for a book.", eliminates: "liber" }
          ],
          why: "<b>Lingua, linguae</b>, f., is “tongue” and “language”. English “linguist” and “bilingual” come from it." },
        { id: "c25-words-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The boys are learning a new <u>language</u>.”" + GAP_PROMPT,
          words: [n("Puerī", "nom", "puer"), T(n("linguam", "acc", "lingua")), A(n("novam", "acc", "novus"), "linguam"), P(v("discunt", "discō", "are learning"), ".")],
          translation: "The boys are learning a new <b>language</b>.",
          options: forms(["linguam", "lingua", "linguae", "linguās"]), answer: "linguam",
          whyNot: {
            "lingua": "<i>Lingua</i> is the subject form. The language is learned: an object is needed.",
            "linguae": "<i>Linguae</i> is “of the language” or “to the language”, not an object.",
            "linguās": "<i>Linguās</i> is several languages. <i>Novam</i> is singular: one language."
          },
          clues: [
            { say: "<i>Novam</i> describes it: one, and accusative.", eliminates: "linguās" },
            { say: "The language is what they learn.", eliminates: "lingua" }
          ],
          why: "<b>Lingua</b> is a first-declension noun: the object is <b>linguam</b>, and <i>novam</i> agrees with it." },
        { id: "c25-words-3", type: "choice", shuffle: true,
          prompt: "Which word means “fierce, savage”?",
          options: forms(["ferōx", "fēlīx", "fortis", "fidēlis"]), answer: "ferōx",
          whyNot: {
            "fēlīx": "<i>Fēlīx, fēlīcis</i> is “lucky, happy” (chapter 22).",
            "fortis": "<i>Fortis</i> is “strong, brave”.",
            "fidēlis": "<i>Fidēlis</i> is “faithful, loyal”."
          },
          clues: [
            { say: "English “felicity” is happiness.", eliminates: "fēlīx" },
            { say: "English “fidelity” is faithfulness.", eliminates: "fidēlis" }
          ],
          why: "<b>Ferōx, ferōcis</b> is “fierce, savage”: English “ferocious”. One nominative serves all three genders." },
        { id: "c25-words-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The citizens fear the <u>fierce</u> king.”" + GAP_PROMPT,
          words: [n("Cīvēs", "nom", "cīvis"), n("rēgem", "acc", "rēx"), T(A(n("ferōcem", "acc", "ferōx"), "rēgem")), P(v("timent", "timeō", "fear"), ".")],
          translation: "The citizens fear the <b>fierce</b> king.",
          options: forms(["ferōcem", "ferōx", "ferōcis", "ferōcī"]), answer: "ferōcem",
          whyNot: {
            "ferōx": "<i>Ferōx</i> is the nominative. It describes <i>rēgem</i>, the object: accusative.",
            "ferōcis": "<i>Ferōcis</i> is the genitive: “of the fierce …”.",
            "ferōcī": "<i>Ferōcī</i> is dative or ablative. <i>Rēgem</i> is accusative: <b>-em</b>."
          },
          clues: [
            { say: "<i>Rēgem</i> ends in <b>-em</b>: accusative.", eliminates: "ferōcī" },
            { say: "It describes the object, <i>rēgem</i>.", eliminates: "ferōx" }
          ],
          why: "The stem is <b>ferōc-</b>: accusative singular <b>ferōcem</b>, agreeing with <i>rēgem</i>." },
        { id: "c25-words-5", type: "choice", shuffle: true, gap: true,
          prompt: "“A <u>faithful</u> friend always stays.”" + WORD_PROMPT,
          words: [n("Amīcus", "nom", "amīcus"), T(A(n("fidēlis", "nom", "fidēlis"), "Amīcus")), x("semper", "semper", "always"), P(v("manet", "(re)maneō", "stays"), ".")],
          translation: "A <b>faithful</b> friend always stays.",
          options: forms(["fidēlis", "fēlīx", "ferōx", "facilis"]), answer: "fidēlis",
          whyNot: {
            "fēlīx": "<i>Fēlīx</i> is “lucky, happy”.",
            "ferōx": "<i>Ferōx</i> is “fierce”: the sentence says “faithful”.",
            "facilis": "<i>Facilis</i> is “easy” (chapter 16)."
          },
          clues: [
            { say: "English “facility” comes from the word for easy.", eliminates: "facilis" },
            { say: "English “ferocious” comes from the word for fierce.", eliminates: "ferōx" }
          ],
          why: "<b>Fidēlis, fidēle</b> is “faithful, loyal”, from <i>fidēs</i>, “faith”. It goes like <i>omnis, omne</i>." },
        { id: "c25-words-6", type: "choice", shuffle: true,
          prompt: "Which word means “twin”?",
          options: forms(["geminus", "genus", "gēns", "gravis"]), answer: "geminus",
          whyNot: {
            "genus": "<i>Genus, generis</i> is “kind, sort” (chapter 18).",
            "gēns": "<i>Gēns, gentis</i> is “clan, nation” (chapter 21).",
            "gravis": "<i>Gravis</i> is “heavy, serious”."
          },
          clues: [
            { say: "English “gravity” comes from the word for heavy.", eliminates: "gravis" },
            { say: "English “generic” comes from the word for a kind.", eliminates: "genus" }
          ],
          why: "<b>Geminus, -a, -um</b> is “twin”. <i>Geminī</i>, “the Twins”, are two bright stars and a sign of the zodiac." },
        { id: "c25-words-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>twin</u> boys came to the city.”" + GAP_PROMPT,
          words: [n("Puerī", "nom", "puer"), T(A(n("geminī", "nom", "geminus"), "Puerī")), AD(), n("urbem", "acc", "urbs", { tag: "after ad" }), P(v("vēnērunt", "veniō", "came"), ".")],
          translation: "The <b>twin</b> boys came to the city.",
          options: forms(["geminī", "geminōs", "geminus", "geminae"]), answer: "geminī",
          whyNot: {
            "geminōs": "<i>Geminōs</i> is the object form. The boys come: they are the subject.",
            "geminus": "<i>Geminus</i> is one twin. <i>Puerī</i> is plural.",
            "geminae": "<i>Geminae</i> is feminine: twin sisters. <i>Puerī</i> are masculine."
          },
          clues: [
            { say: "<i>Puerī</i> is more than one.", eliminates: "geminus" },
            { say: "Boys are masculine.", eliminates: "geminae" }
          ],
          why: "<b>Geminus</b> goes like <i>bonus</i>: nominative plural masculine <b>geminī</b>, agreeing with <i>puerī</i>." },
        { id: "c25-words-8", type: "choice", shuffle: true,
          prompt: "Which word means “wise”?",
          options: forms(["sapiēns", "sapientia", "potēns", "senex"]), answer: "sapiēns",
          whyNot: {
            "sapientia": "<i>Sapientia</i> is the noun: “wisdom”.",
            "potēns": "<i>Potēns, potentis</i> is “powerful”.",
            "senex": "<i>Senex, senis</i> is “old” or “old man”: not always wise."
          },
          clues: [
            { say: "English “potent” is powerful.", eliminates: "potēns" },
            { say: "English “senior” comes from the word for old.", eliminates: "senex" }
          ],
          why: "<b>Sapiēns, sapientis</b> is “wise”. Standing alone it is a person: “a wise man”, “a philosopher”. <i>Sapientia</i> is “wisdom”." },
        { id: "c25-words-9", type: "sentence", shuffle: true,
          prompt: "What is the highlighted <i>Sapiēns</i> in this sentence?",
          words: [T(n("Sapiēns", "nom", "sapiēns", { g: "a wise man" })), n("pauca", "acc", "paucī", { g: "few things" }), P(v("dīcit", "dīcō", "says"), ".")],
          translation: "<b>A wise man</b> says few things.",
          options: meanings([["sage", "A person: “a wise man”"], ["descr", "An adjective describing pauca"], ["thing", "A thing: “wisdom”"], ["how", "An adverb: “wisely”"]]), answer: "sage",
          whyNot: {
            descr: "<i>Pauca</i> is neuter plural. <i>Sapiēns</i> is singular: it stands alone.",
            thing: "“Wisdom” is the noun <i>sapientia</i>.",
            how: "<i>Sapiēns</i> is no adverb: it is the subject of <i>dīcit</i>, a nominative."
          },
          clues: [
            { say: "“Wisdom” is <i>sapientia</i>.", eliminates: "thing" },
            { say: "<i>Pauca</i> is plural; <i>sapiēns</i> is singular.", eliminates: "descr" }
          ],
          why: "An adjective with no noun can stand for a person: <i>sapiēns</i>, “a wise man”, “a philosopher”. Here he is the subject of <i>dīcit</i>." },
        { id: "c25-words-10", type: "choice", shuffle: true, gap: true,
          prompt: "“We hear the words of a <u>wise</u> man.”" + GAP_PROMPT,
          words: [n("Verba", "acc", "verbum"), n("virī", "gen", "vir"), T(A(n("sapientis", "gen", "sapiēns"), "virī")), P(v("audīmus", "audiō", "we hear"), ".")],
          translation: "We hear the words of a <b>wise</b> man.",
          options: forms(["sapientis", "sapiēns", "sapientem", "sapientī"]), answer: "sapientis",
          whyNot: {
            "sapiēns": "<i>Sapiēns</i> is the nominative. It describes <i>virī</i>, “of a man”: genitive.",
            "sapientem": "<i>Sapientem</i> is accusative. <i>Virī</i> is genitive, and the adjective agrees.",
            "sapientī": "<i>Sapientī</i> is dative or ablative. <i>Virī</i> is genitive."
          },
          clues: [
            { say: "“Of a wise man”: the man is no object here.", eliminates: "sapientem" },
            { say: "The stem is <b>sapient-</b>.", eliminates: "sapiēns" }
          ],
          why: "The stem is <b>sapient-</b>: genitive <b>sapientis</b>, agreeing with <i>virī</i>, “of a wise man”." },
        { id: "c25-words-11", type: "choice", shuffle: true,
          prompt: "Which word means “farthest” or “last”?",
          options: forms(["ultimus", "prīmus", "medius", "novus"]), answer: "ultimus",
          whyNot: {
            "prīmus": "<i>Prīmus</i> is “first”: the other end of the line.",
            "medius": "<i>Medius</i> is “middle”.",
            "novus": "<i>Novus</i> is “new”."
          },
          clues: [
            { say: "English “primary” comes from the word for first.", eliminates: "prīmus" },
            { say: "English “novel” comes from the word for new.", eliminates: "novus" }
          ],
          why: "<b>Ultimus, -a, -um</b> is “farthest” and “last”: English “ultimate”. It goes like <i>bonus</i>." },
        { id: "c25-words-12", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailors came to the <u>farthest</u> island.”" + GAP_PROMPT,
          words: [n("Nautae", "nom", "nauta"), AD(), n("īnsulam", "acc", "īnsula", { tag: "after ad" }), T(A(n("ultimam", "acc", "ultimus"), "īnsulam")), P(v("vēnērunt", "veniō", "came"), ".")],
          translation: "The sailors came to the <b>farthest</b> island.",
          options: forms(["ultimam", "ultima", "ultimum", "ultimās"]), answer: "ultimam",
          whyNot: {
            "ultima": "<i>Ultima</i> is the subject form. After <i>ad</i> the island is accusative: <i>īnsulam</i>.",
            "ultimum": "<i>Ultimum</i> is masculine or neuter. <i>Īnsula</i> is feminine.",
            "ultimās": "<i>Ultimās</i> is plural. <i>Īnsulam</i> is one island."
          },
          clues: [
            { say: "<i>Īnsula</i> is feminine.", eliminates: "ultimum" },
            { say: "One island.", eliminates: "ultimās" }
          ],
          why: "<b>Ultimus</b> agrees with its noun: <i>ad īnsulam ultimam</i>, accusative singular feminine, “to the farthest island”." },
        { id: "c25-words-13", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Here</u> the boys are working.”" + WORD_PROMPT,
          words: [T(x("Hīc", "hīc", "here")), n("puerī", "nom", "puer"), P(v("labōrant", "labōrō", "are working"), ".")],
          translation: "<b>Here</b> the boys are working.",
          options: forms(["Hīc", "Hic", "Ibi", "Tum"]), answer: "Hīc",
          whyNot: {
            "Hic": "<i>Hic</i> with a short <b>i</b> is “this”. “Here” has a long <b>ī</b>: <i>hīc</i>.",
            "Ibi": "<i>Ibi</i> is “there”: the other place.",
            "Tum": "<i>Tum</i> is “then”: a time, not a place."
          },
          clues: [
            { say: "“Here”, not “there”.", eliminates: "Ibi" },
            { say: "A place, not a time.", eliminates: "Tum" }
          ],
          why: "<b>Hīc</b>, with a long <b>ī</b>, is the adverb “here”. <i>Hic</i> with a short i is “this”." },
        { id: "c25-words-14", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Next</u> the teacher praised the girls.”" + WORD_PROMPT,
          words: [T(x("Dehinc", "dehinc", "then, next")), n("magister", "nom", "magister"), n("puellās", "acc", "puella"), P(v("laudāvit", "laudō", "praised"), ".")],
          translation: "<b>Next</b> the teacher praised the girls.",
          options: forms(["Dehinc", "Hīc", "Nunc", "Semper"]), answer: "Dehinc",
          whyNot: {
            "Hīc": "<i>Hīc</i> is “here”: a place.",
            "Nunc": "<i>Nunc</i> is “now”.",
            "Semper": "<i>Semper</i> is “always”."
          },
          clues: [
            { say: "A step in time, not a place.", eliminates: "Hīc" },
            { say: "It happened once, after something else.", eliminates: "Semper" }
          ],
          why: "<b>Dehinc</b> is “then, next”: word for word, “from here on”. It tells what comes after." }
      ]
    },
    /* ============================ FILE 10 ============================ */
    {
      id: "c25-deeds", n: 10, title: "Think, Hope, Deny: New Verbs",
      blurb: "Ten verbs to learn.",
      briefing: [
        { mood: "wave",
          say: "Ten verbs today, Detective, and most can head a statement: <i>putō</i> “think”, <i>crēdō</i> “believe”, <i>spērō</i> “hope”, <i>nūntiō</i> “report”." },
        { mood: "point",
          say: "<i>Negō</i> is “deny”, “say that … not”. <i>Nesciō</i> is <i>ne-</i> and <i>sciō</i>: “not know”. Both carry their own “not”." },
        { mood: "think", show: "recap",
          say: "<i>Ait</i>, “he says”, and <i>aiunt</i>, “they say”, are nearly all there is of that verb. <i>Iaceō, iacēre, iacuī</i> is “lie”, as on the ground." },
        { mood: "point",
          say: "<i>Patefaciō</i> is <i>faciō</i> with <i>pate-</i>: “make open, open”. <i>Suscipiō</i> is <i>capiō</i> with <i>sub</i>: “undertake”." },
        { mood: "search",
          say: "<i>Putō, negō, nūntiō, spērō</i> go like <i>laudō</i>; <i>nesciō</i> like <i>audiō</i>. One part to learn: <i>crēdō, crēdere, <b>crēdidī</b>, crēditum</i>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "putō (think); crēdō, crēdidī (believe)" },
          { k: "verb", text: "spērō (hope); nūntiō (announce, report)" },
          { k: "verb", text: "negō (deny); nesciō (not know); ait (he says)" },
          { k: "verb", text: "iaceō, iacuī (lie); suscipiō (undertake)" },
          { k: "verb", text: "patefaciō, patefēcī, patefactum (open)" }
        ]
      },
      questions: [
        { id: "c25-deeds-1", type: "choice", shuffle: true,
          prompt: "Which verb is “think, suppose”?",
          options: forms(["putō", "petō", "parō", "pellō"]), answer: "putō",
          whyNot: {
            "petō": "<i>Petō</i> is “seek, ask” (chapter 23).",
            "parō": "<i>Parō</i> is “prepare” (chapter 19).",
            "pellō": "<i>Pellō</i> is “push, drive out” (chapter 24)."
          },
          clues: [
            { say: "English “prepare” comes from <i>parō</i>.", eliminates: "parō" },
            { say: "English “petition” comes from <i>petō</i>.", eliminates: "petō" }
          ],
          why: "<b>Putō, putāre, putāvī, putātum</b>: “reckon, suppose, think”. English “compute” and “reputation” come from it." },
        { id: "c25-deeds-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The citizens <u>hope for</u> peace.”" + WORD_PROMPT,
          words: [n("Cīvēs", "nom", "cīvis"), n("pācem", "acc", "pāx"), T(P(v("spērant", "spērō", "hope for"), "."))],
          translation: "The citizens <b>hope for</b> peace.",
          options: forms(["spērant", "superant", "servant", "sentiunt"]), answer: "spērant",
          whyNot: {
            "superant": "<i>Superant</i> is “they overcome”, from <i>superō</i>.",
            "servant": "<i>Servant</i> is “they save, they keep”, from <i>servō</i>.",
            "sentiunt": "<i>Sentiunt</i> is “they feel”, from <i>sentiō</i>."
          },
          clues: [
            { say: "English “conserve” comes from the word for keep.", eliminates: "servant" },
            { say: "English “sense” comes from the word for feel.", eliminates: "sentiunt" }
          ],
          why: "<b>Spērō, spērāre, spērāvī, spērātum</b>: “hope, hope for”. With an accusative: <i>pācem spērant</i>. It can also head a statement." },
        { id: "c25-deeds-3", type: "choice", shuffle: true,
          prompt: "Which verb is “believe, trust”?",
          options: forms(["crēdō", "creō", "cernō", "currō"]), answer: "crēdō",
          whyNot: {
            "creō": "<i>Creō</i> is “create” (chapter 12).",
            "cernō": "<i>Cernō</i> is “distinguish, perceive” (chapter 22).",
            "currō": "<i>Currō</i> is “run”."
          },
          clues: [
            { say: "English “create” comes from <i>creō</i>.", eliminates: "creō" },
            { say: "English “current” comes from the word for run.", eliminates: "currō" }
          ],
          why: "<b>Crēdō, crēdere, crēdidī, crēditum</b> is “believe, trust”. English “credit” and “creed” come from it." },
        { id: "c25-deeds-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The mother <u>believed</u> that her son was well.”" + GAP_PROMPT,
          words: [n("Māter", "nom", "māter"), T(v("crēdidit", "crēdō", "believed")), sa("fīlium", "fīlius"), P(inf("valēre", "valeō", "to be well"), ".")],
          translation: "The mother <b>believed</b> that her son was well.",
          options: forms(["crēdidit", "crēdit", "crēdet", "crēdere"]), answer: "crēdidit",
          whyNot: {
            "crēdit": "<i>Crēdit</i> is the present: “believes”.",
            "crēdet": "<i>Crēdet</i> is the future: “will believe”.",
            "crēdere": "<i>Crēdere</i> is the infinitive. The head verb needs a person."
          },
          clues: [
            { say: "“Believed” is past.", eliminates: "crēdet" },
            { say: "The perfect has <b>-did-</b>, as <i>dō</i> has <i>dedī</i>.", eliminates: "crēdit" }
          ],
          why: "<b>Crēdidit</b>, the perfect of <i>crēdō</i>: “she believed”. It heads the statement <i>fīlium valēre</i>, “that her son was well”." },
        { id: "c25-deeds-5", type: "choice", shuffle: true,
          prompt: "Which verb is “deny, say that … not”?",
          options: forms(["negō", "nesciō", "neglegō", "nārrō"]), answer: "negō",
          whyNot: {
            "nesciō": "<i>Nesciō</i> is “not know”.",
            "neglegō": "<i>Neglegō</i> is “neglect, disregard” (chapter 17).",
            "nārrō": "<i>Nārrō</i> is “tell, report” (chapter 24)."
          },
          clues: [
            { say: "English “neglect” comes from <i>neglegō</i>.", eliminates: "neglegō" },
            { say: "English “narrate” comes from <i>nārrō</i>.", eliminates: "nārrō" }
          ],
          why: "<b>Negō, negāre, negāvī, negātum</b> is “deny, say that … not”. English “negative” comes from it." },
        { id: "c25-deeds-6", type: "choice", shuffle: true, gap: true,
          prompt: "“They <u>do not know</u> that we are here.”" + WORD_PROMPT,
          words: [T(v("Nesciunt", "nesciō", "they do not know")), sp("nōs", "ego", "we, us"), HIC(), P(inf("esse", "sum", "to be"), ".")],
          translation: "They <b>do not know</b> that we are here.",
          options: forms(["Nesciunt", "Negant", "Nescit", "Sciunt"]), answer: "Nesciunt",
          whyNot: {
            "Negant": "<i>Negant</i> is “they say that … not”: “They say that we are not here.”",
            "Nescit": "<i>Nescit</i> is one person. “They” is plural.",
            "Sciunt": "<i>Sciunt</i> is “they know”. <i>Ne-</i> in front makes it “not know”."
          },
          clues: [
            { say: "Nobody speaks here: they simply have no idea.", eliminates: "Negant" },
            { say: "<i>Ne-</i> turns “know” into “not know”.", eliminates: "Sciunt" }
          ],
          why: "<b>Nesciō</b> is <i>ne-</i> and <i>sciō</i>: “not know”. It goes like <i>audiō</i>: <i>nesciunt</i>, “they do not know”." },
        { id: "c25-deeds-7", type: "choice", shuffle: true,
          prompt: SAYS("aiunt"),
          options: meanings([["plural", "they say"], ["single", "he says"], ["deny", "they deny"], ["hear", "they hear"]]), answer: "plural",
          whyNot: {
            single: "“He says” is <i>ait</i>. The ending <b>-unt</b> is “they”.",
            deny: "“They deny” is <i>negant</i>.",
            hear: "“They hear” is <i>audiunt</i>: mind the look-alike."
          },
          clues: [
            { say: "<b>-unt</b> is the ending for “they”.", eliminates: "single" },
            { say: "<i>Audiunt</i> has a <b>d</b>.", eliminates: "hear" }
          ],
          why: "<b>Ait</b>, “he says”, and <b>aiunt</b>, “they say”: nearly all there is of this verb. <i>Aiunt</i> often brings in a saying." },
        { id: "c25-deeds-8", type: "sentence", shuffle: true, prompt: TIME_PROMPT,
          words: [v("Aiunt", "ait", "they say"), sa("rēgem", "rēx"), A(n("sapientem", "acc", "sapiēns"), "rēgem"), T(P(inf("fuisse", "sum", "to have been"), "."))],
          translation: "They say that the king <b>was</b> wise.",
          options: times(), answer: "before",
          whyNot: {
            same: "At the same time would be <i>esse</i>: “that the king is wise”.",
            after: "Later would be <i>futūrum esse</i>: “that the king will be wise”.",
            none: "An infinitive’s tense always sets its time, counted from the main verb."
          },
          clues: [
            { say: "<i>Fuisse</i> stands on the third part, <i>fuī</i>.", eliminates: "same" },
            { say: "<b>-isse</b> looks back.", eliminates: "after" }
          ],
          why: "<i>Aiunt</i>, “they say”, heads the statement. <i>Fuisse</i>, the perfect infinitive of <i>sum</i>, is <b>before</b> it: “was wise”." },
        { id: "c25-deeds-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy <u>will report</u> everything to his mother.”" + WORD_PROMPT,
          words: [n("Puer", "nom", "puer"), n("mātrī", "dat", "māter"), n("omnia", "acc", "omnis", { g: "everything" }), T(P(v("nūntiābit", "nūntiō", "will report"), "."))],
          translation: "The boy <b>will report</b> everything to his mother.",
          options: forms(["nūntiābit", "negābit", "nesciet", "nāvigābit"]), answer: "nūntiābit",
          whyNot: {
            "negābit": "<i>Negābit</i> is “will deny”, from <i>negō</i>.",
            "nesciet": "<i>Nesciet</i> is “will not know”, from <i>nesciō</i>.",
            "nāvigābit": "<i>Nāvigābit</i> is “will sail”, from <i>nāvigō</i>."
          },
          clues: [
            { say: "English “navigate” comes from the word for sail.", eliminates: "nāvigābit" },
            { say: "English “negative” comes from the word for deny.", eliminates: "negābit" }
          ],
          why: "<b>Nūntiō</b>, “announce, report”, goes like <i>laudō</i>: future <b>nūntiābit</b>. English “announce” comes from it." },
        { id: "c25-deeds-10", type: "choice", shuffle: true,
          prompt: "Which verb is “lie”, as on the ground?",
          options: forms(["iaceō", "iaciō", "iubeō", "iungō"]), answer: "iaceō",
          whyNot: {
            "iaciō": "<i>Iaciō</i>, with an <b>i</b>, is “throw” (chapter 15).",
            "iubeō": "<i>Iubeō</i> is “order, command”.",
            "iungō": "<i>Iungō</i> is “join”."
          },
          clues: [
            { say: "English “join” comes from <i>iungō</i>.", eliminates: "iungō" },
            { say: "The one that throws has <b>-iō</b>.", eliminates: "iaciō" }
          ],
          why: "<b>Iaceō, iacēre, iacuī</b> is “lie”: second conjugation, like <i>moneō</i>. <i>Iaciō, iacere</i> is “throw”." },
        { id: "c25-deeds-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The books <u>are lying</u> in the road.”" + GAP_PROMPT,
          words: [n("Librī", "nom", "liber"), IN("in", "in, on"), n("viā", "abl", "via", { tag: "after in" }), T(P(v("iacent", "iaceō", "are lying"), "."))],
          translation: "The books <b>are lying</b> in the road.",
          options: forms(["iacent", "iaciunt", "iacet", "iacēre"]), answer: "iacent",
          whyNot: {
            "iaciunt": "<i>Iaciunt</i> is “they throw”, from <i>iaciō</i>.",
            "iacet": "<i>Iacet</i> is one thing. <i>Librī</i> is plural.",
            "iacēre": "<i>Iacēre</i> is the infinitive: “to lie”. The sentence needs a verb with a person."
          },
          clues: [
            { say: "<i>Librī</i> is more than one.", eliminates: "iacet" },
            { say: "Books throw nothing.", eliminates: "iaciunt" }
          ],
          why: "<b>Iacent</b>, “they lie”: second conjugation, like <i>monent</i>. The look-alike <i>iaciunt</i> is “they throw”." },
        { id: "c25-deeds-12", type: "choice", shuffle: true,
          prompt: "What does <i>patefaciō</i> mean?",
          options: meanings([["opens", "to make open, to open"], ["plain", "to make, to do"], ["shuts", "to shut, to close"], ["hides", "to hide, to cover"]]), answer: "opens",
          whyNot: {
            plain: "“To make, to do” is <i>faciō</i> alone. <i>Pate-</i> adds something.",
            shuts: "The other way round: <i>patefaciō</i> undoes what was shut.",
            hides: "The other way round: <i>patefaciō</i> lays bare what was hidden."
          },
          clues: [
            { say: "It is built on <i>faciō</i>, and <i>pate-</i> adds something.", eliminates: "plain" },
            { say: "It can also mean “disclose”: bring to light.", eliminates: "hides" }
          ],
          why: "<b>Patefaciō, patefacere, patefēcī, patefactum</b>: “make open, open; disclose”. Its parts follow <i>faciō, fēcī, factum</i>." },
        { id: "c25-deeds-13", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy <u>opened</u> the gate.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), n("portam", "acc", "porta"), T(P(v("patefēcit", "patefaciō", "opened"), "."))],
          translation: "The boy <b>opened</b> the gate.",
          options: forms(["patefēcit", "patefacit", "patefaciet", "patefacere"]), answer: "patefēcit",
          whyNot: {
            "patefacit": "<i>Patefacit</i> is the present: “opens”.",
            "patefaciet": "<i>Patefaciet</i> is the future: “will open”.",
            "patefacere": "<i>Patefacere</i> is the infinitive: “to open”."
          },
          clues: [
            { say: "“Opened” is past.", eliminates: "patefaciet" },
            { say: "<i>Faciō</i> has the perfect <i>fēcī</i>.", eliminates: "patefacit" }
          ],
          why: "<b>Patefēcit</b>: the perfect follows <i>faciō, fēcī</i>. “The boy opened the gate.”" },
        { id: "c25-deeds-14", type: "choice", shuffle: true,
          prompt: "Which verb is “undertake”?",
          options: forms(["suscipiō", "accipiō", "incipiō", "recipiō"]), answer: "suscipiō",
          whyNot: {
            "accipiō": "<i>Accipiō</i> is “receive, accept” (chapter 24).",
            "incipiō": "<i>Incipiō</i> is “begin” (chapter 17).",
            "recipiō": "<i>Recipiō</i> is “take back, regain” (chapter 24)."
          },
          clues: [
            { say: "<i>Re-</i> says “back”.", eliminates: "recipiō" },
            { say: "English “accept” comes from <i>accipiō</i>.", eliminates: "accipiō" }
          ],
          why: "<b>Suscipiō, suscipere, suscēpī, susceptum</b>: <i>capiō</i> with <i>sub</i>, “take up from below”, so “undertake”." }
      ]
    },
    /* ============================ FILE 11 ============================ */
    {
      id: "c25-final", n: 11, title: "Final Files: Chapter 25", notebook: "c25-infinitives-1",
      blurb: "The chapter, mixed.",
      briefing: [
        { mood: "wave",
          say: "The last file of chapter 25, Detective: the five infinitives, the indirect statement, and the new words." },
        { mood: "point",
          say: "First find the <b>head</b>: a verb of saying, knowing, thinking or perceiving. Then the <b>accusative subject</b> and its <b>infinitive</b>. English adds “that”." },
        { mood: "think", show: "recap",
          say: "Then set the time, counted from the head verb: a present infinitive is the <b>same time</b>, a perfect <b>before</b>, a future <b>after</b>." },
        { mood: "point", point: "notebook",
          say: "<i>Sē</i> is the speaker again; <i>eum</i> and <i>eam</i> are someone else. All five infinitives are in your <b>Notebook</b>." },
        { mood: "search",
          say: "Let’s close the chapter." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "dīcit, putat, scit, sentit: the head" },
          { k: "acc", text: "accusative subject + infinitive: “that …”" },
          { k: "verb", text: "venīre same time, vēnisse before" },
          { k: "verb", text: "ventūrum esse: after the head verb" },
          { k: "acc", text: "sē: the speaker; eum, eam: someone else" }
        ]
      },
      questions: [
        { id: "c25-final-1", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Amīcus", "nom", "amīcus"), v("scrībit", "scrībō", "writes"), T(sp("sē", "suī", "he, himself")), P(inf("valēre", "valeō", "to be well"), ".")],
          translation: "A friend writes that <b>he</b> is well.",
          options: jobs4(), answer: "asubj",
          whyNot: {
            acc: "Nothing is done to him: <i>sē</i> is the one who is well, the subject of <i>valēre</i>.",
            nom: "The subject of the main verb <i>scrībit</i> is <i>amīcus</i>.",
            dat: "The dative of this word is <i>sibi</i>."
          },
          clues: [
            { say: "<i>Scrībit</i> already has its subject: <i>amīcus</i>.", eliminates: "nom" },
            { say: "The dative would be <i>sibi</i>.", eliminates: "dat" }
          ],
          why: "<i>Sē</i> is the subject of the infinitive <i>valēre</i>, and it points back to <i>amīcus</i>: he writes about himself." },
        { id: "c25-final-2", type: "sentence", shuffle: true, prompt: TIME_PROMPT,
          words: [v("Nārrat", "nārrō", "he reports"), sp("sē", "suī", "he, himself"), n("Rōmam", "acc", "Rōma"), T(P(inf("vīdisse", "videō", "to have seen"), "."))],
          translation: "He reports that he <b>saw</b> Rome.",
          options: times(), answer: "before",
          whyNot: {
            same: "At the same time would be <i>vidēre</i>: “that he sees Rome”.",
            after: "Later would be <i>vīsūrum esse</i>: “that he will see Rome”.",
            none: "An infinitive’s tense always sets its time, counted from the main verb."
          },
          clues: [
            { say: "<b>-isse</b> looks back.", eliminates: "after" },
            { say: "<i>Vīdisse</i> stands on the third part, <i>vīdī</i>.", eliminates: "same" }
          ],
          why: "<i>Vīdisse</i>, the perfect infinitive, is <b>before</b> <i>nārrat</i>: he saw Rome once, and now he tells of it." },
        { id: "c25-final-3", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [v("Cōgitat", "cōgitō", "he thinks"), sp("sē", "suī", "he, himself"), T(A(n("sapientem", "acc", "sapiēns"), "sē")), P(inf("esse", "sum", "to be"), ".")],
          translation: "He thinks that he is <b>wise</b>.",
          options: meanings([["acc", "Accusative singular"], ["nom", "Nominative singular"], ["gen", "Genitive singular"], ["abl", "Ablative singular"]]), answer: "acc",
          whyNot: {
            nom: "The nominative is <i>sapiēns</i>. Inside the statement the adjective agrees with <i>sē</i>, an accusative.",
            gen: "The genitive is <i>sapientis</i>.",
            abl: "The ablative ends in <b>-ī</b> or <b>-e</b>, not in <b>-em</b>."
          },
          clues: [
            { say: "<b>-em</b> on the stem <b>sapient-</b>.", eliminates: "gen" },
            { say: "It describes <i>sē</i>, the subject of <i>esse</i>.", eliminates: "nom" }
          ],
          why: "<i>Sapientem</i> describes <i>sē</i>, the accusative subject of <i>esse</i>, so it is accusative too: “that he is wise”." },
        { id: "c25-final-4", type: "sentence", shuffle: true, prompt: TIMEOF("ventūrum esse"),
          words: [n("Rēx", "nom", "rēx"), v("prōnūntiat", "prōnūntiō", "proclaims"), sp("sē", "suī", "he, himself"), T(ip("ventūrum", "veniō", "about to come", "sē")), P(ESSE(), ".")],
          translation: "The king proclaims that he <b>will come</b>.",
          options: times(), answer: "after",
          whyNot: {
            same: "At the same time would be <i>venīre</i>: “that he is coming”.",
            before: "Before would be <i>vēnisse</i>: “that he came”.",
            none: "An infinitive’s tense always sets its time, counted from the main verb."
          },
          clues: [
            { say: "<b>-ūr-</b> means “about to”.", eliminates: "before" },
            { say: "<i>Venīre</i> alone would be the same time.", eliminates: "same" }
          ],
          why: "<i>Prōnūntiō</i>, “proclaim”, is a verb of saying. The future infinitive <i>ventūrum esse</i> is <b>after</b> it: “will come”." },
        { id: "c25-final-5", type: "choice", shuffle: true, gap: true,
          prompt: "“He showed that the gift <u>had been sent</u>.”" + GAP_PROMPT,
          words: [v("Dēmōnstrāvit", "dēmōnstrō", "he showed"), sa("dōnum", "dōnum"), T(ip("missum", "mittō", "sent", "dōnum")), P(ESSE(), ".")],
          translation: "He showed that the gift <b>had been sent</b>.",
          options: forms(["missum", "missūrum", "missam", "missōs"]), answer: "missum",
          whyNot: {
            "missūrum": "<i>Missūrum esse</i> is active and still to come: “would send”.",
            "missam": "<i>Missam</i> is feminine. <i>Dōnum</i> is neuter: <i>missum</i>.",
            "missōs": "<i>Missōs</i> is plural. <i>Dōnum</i> is one gift."
          },
          clues: [
            { say: "The sending was over: no <b>-ūr-</b>.", eliminates: "missūrum" },
            { say: "One gift.", eliminates: "missōs" }
          ],
          why: "<i>Missum esse</i>, the perfect passive infinitive, is before the past <i>dēmōnstrāvit</i>: “had been sent”. <i>Missum</i> agrees with <i>dōnum</i>." },
        { id: "c25-final-6", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [T(n("Puerī", "nom", "puer")), v("discunt", "discō", "learn"), sa("Rōmam", "Rōma"), P(inf("valuisse", "valeō", "to have been strong"), ".")],
          translation: "<b>The boys</b> learn that Rome was strong.",
          options: jobs4(), answer: "nom",
          whyNot: {
            asubj: "The subject of the infinitive <i>valuisse</i> is <i>Rōmam</i>, in the accusative.",
            acc: "<i>Puerī</i> is nominative plural. The boys do the learning.",
            dat: "The dative plural would be <i>puerīs</i>."
          },
          clues: [
            { say: "<i>Puerī</i> is nominative: they learn.", eliminates: "acc" },
            { say: "An infinitive’s subject is accusative.", eliminates: "asubj" }
          ],
          why: "<i>Puerī</i> is the subject of the head verb <i>discunt</i>. What they learn is the statement <i>Rōmam valuisse</i>." },
        { id: "c25-final-7", type: "choice", shuffle: true, gap: true,
          prompt: "“I perceive that the boys <u>are learning</u> well.”" + GAP_PROMPT,
          words: [v("Cernō", "cernō", "I perceive"), sa("puerōs", "puer"), x("bene", "bene", "well"), T(P(inf("discere", "discō", "to learn"), "."))],
          translation: "I perceive that the boys <b>are learning</b> well.",
          options: forms(["discere", "didicisse", "discunt", "discī"]), answer: "discere",
          whyNot: {
            "didicisse": "<i>Didicisse</i> is before the perceiving: “have learned”.",
            "discunt": "<i>Discunt</i> has a person. After <i>cernō</i> the statement needs an infinitive.",
            "discī": "<i>Discī</i> is passive: “to be learned”. The boys do the learning."
          },
          clues: [
            { say: "The statement has no verb with a person.", eliminates: "discunt" },
            { say: "The boys do the learning: active.", eliminates: "discī" }
          ],
          why: "<i>Cernō</i>, “perceive”, heads the statement. The same time as the main verb, and active: the present active infinitive <i>discere</i>." },
        { id: "c25-final-8", type: "sentence", shuffle: true,
          prompt: "What does the highlighted <i>Habēmus</i> mean in this sentence?",
          words: [T(v("Habēmus", "habeō", "we hold, we consider")), sa("pācem", "pāx"), A(n("bonam", "acc", "bonus"), "pācem"), P(inf("esse", "sum", "to be"), ".")],
          translation: "<b>We hold</b> that peace is good.",
          options: meanings([["judge", "we hold, we consider"], ["own", "we own, we have"], ["past", "we held, we considered"], ["must", "we have to"]]), answer: "judge",
          whyNot: {
            own: "With a statement after it, <i>habeō</i> is not “own”: nobody owns “that peace is good”.",
            past: "<i>Habēmus</i> is a present. “We held” would be <i>habuimus</i>.",
            must: "“Have to” is the <b>-ndus</b> form with <i>sum</i> (chapter 24), not <i>habeō</i>."
          },
          clues: [
            { say: "<i>Habēmus</i> is a present.", eliminates: "past" },
            { say: "A statement follows: <i>pācem bonam esse</i>.", eliminates: "own" }
          ],
          why: "With a statement, <i>habeō</i> is a verb of thinking: “hold, consider”. “We hold that peace is good.”" },
        { id: "c25-final-9", type: "choice", shuffle: true,
          prompt: SAYS("Negāvit sē id vīdisse"),
          options: meanings([["denied", "He denied that he had seen it"], ["present", "He denies that he saw it"], ["would", "He denied that he would see it"], ["said", "He said that he had seen it"]]), answer: "denied",
          whyNot: {
            present: "<i>Negāvit</i> is a perfect. The present would be <i>negat</i>.",
            would: "“Would see” needs the future infinitive, <i>vīsūrum esse</i>.",
            said: "<i>Negō</i> carries a “not”: he said that he had <b>not</b> seen it."
          },
          clues: [
            { say: "<i>Negāvit</i> has the <b>-v-</b> of the perfect.", eliminates: "present" },
            { say: "<i>Negō</i> is not <i>dīcō</i>: it says “no”.", eliminates: "said" }
          ],
          why: "<i>Vīdisse</i> is before the past <i>negāvit</i>: “had seen”. And <i>negō</i> brings the “not”: “He said that he had not seen it.”" },
        { id: "c25-final-10", type: "choice", shuffle: true,
          prompt: LATIN("The girl thinks that he will come"),
          options: forms(["Puella putat eum ventūrum esse.", "Puella putat sē ventūram esse.", "Puella putat eum vēnisse.", "Puella putat eam ventūram esse."]), answer: "Puella putat eum ventūrum esse.",
          whyNot: {
            "Puella putat sē ventūram esse.": "<i>Sē</i> would be the girl herself: “that she will come”.",
            "Puella putat eum vēnisse.": "<i>Vēnisse</i> is before the thinking: “that he came”.",
            "Puella putat eam ventūram esse.": "<i>Eam</i> is “she”, another woman or girl. “He” is <i>eum</i>."
          },
          clues: [
            { say: "“He” is someone else, and one man or boy.", eliminates: "Puella putat sē ventūram esse." },
            { say: "“Will come” has not happened yet.", eliminates: "Puella putat eum vēnisse." }
          ],
          why: "<i>Eum</i> for “he”, someone else, and the future infinitive <i>ventūrum esse</i>, agreeing with <i>eum</i>." },
        { id: "c25-final-11", type: "choice", shuffle: true,
          prompt: SAYS("Sciō librum legendum esse"),
          options: meanings([["must", "I know that the book must be read"], ["was", "I know that the book was read"], ["is", "I know that the book is read"], ["will", "I know that he will read the book"]]), answer: "must",
          whyNot: {
            was: "“Was read” would be the perfect passive infinitive: <i>lēctum esse</i>.",
            is: "“Is read” would be the present passive infinitive: <i>legī</i>.",
            will: "“Will read” would be <i>lēctūrum esse</i>, with <b>-ūr-</b>. This form has <b>-nd-</b>."
          },
          clues: [
            { say: "The present passive infinitive is one word.", eliminates: "is" },
            { say: "<i>Lēctum</i> is the fourth part. This is <i>legendum</i>.", eliminates: "was" }
          ],
          why: "<i>Legendum esse</i> is chapter 24’s <b>-ndus</b> form with <i>esse</i>: the book “has to be read”, “must be read”. <i>Legendum</i> agrees with <i>librum</i>." },
        { id: "c25-final-12", type: "choice", shuffle: true, gap: true,
          prompt: "“The twins <u>undertook</u> a great labor.”" + GAP_PROMPT,
          words: [n("Geminī", "nom", "geminus", { g: "the twins" }), A(n("magnum", "acc", "magnus"), "labōrem"), n("labōrem", "acc", "labor"), T(P(v("suscēpērunt", "suscipiō", "undertook"), "."))],
          translation: "The twins <b>undertook</b> a great labor.",
          options: forms(["suscēpērunt", "suscipiunt", "suscēpit", "suscipient"]), answer: "suscēpērunt",
          whyNot: {
            "suscipiunt": "<i>Suscipiunt</i> is the present: “undertake”.",
            "suscēpit": "<i>Suscēpit</i> is one person. <i>Geminī</i> is plural.",
            "suscipient": "<i>Suscipient</i> is the future: “will undertake”."
          },
          clues: [
            { say: "The twins are two.", eliminates: "suscēpit" },
            { say: "“Undertook” is past: look for <b>-cēp-</b>.", eliminates: "suscipiunt" }
          ],
          why: "<b>Suscēpērunt</b>: the perfect of <i>suscipiō</i> follows <i>capiō, cēpī</i>. <i>Geminī</i> alone is “the twins”." },
        { id: "c25-final-13", type: "choice", shuffle: true,
          prompt: "<i>Sciō puellās librōs lēgisse.</i> Which word is the subject of <i>lēgisse</i>?",
          options: forms(["puellās", "librōs", "Sciō", "lēgisse"]), answer: "puellās",
          whyNot: {
            "librōs": "<i>Librōs</i> is the object of <i>lēgisse</i>: books do not read. The subject stands first.",
            "Sciō": "<i>Sciō</i> is the head verb: “I know”.",
            "lēgisse": "<i>Lēgisse</i> is the infinitive itself."
          },
          clues: [
            { say: "Who can read?", eliminates: "librōs" },
            { say: "The subject of an infinitive is an accusative.", eliminates: "Sciō" }
          ],
          why: "Two accusatives: <i>puellās</i>, the subject, stands first, and <i>librōs</i> is what they read. “I know that the girls have read the books.”" },
        { id: "c25-final-14", type: "sentence", shuffle: true, prompt: TIME_PROMPT,
          words: [n("Nautae", "nom", "nauta"), v("dīxērunt", "dīcō", "said"), sp("sē", "suī", "they, themselves"), A(n("fortēs", "acc", "fortis"), "sē"), T(P(inf("esse", "sum", "to be"), "."))],
          translation: "The sailors said that they <b>were</b> brave.",
          options: times(), answer: "same",
          whyNot: {
            before: "Before would be <i>fuisse</i>: “had been”.",
            after: "Later would be <i>futūrōs esse</i>: “would be”.",
            none: "An infinitive’s tense always sets its time, counted from the main verb."
          },
          clues: [
            { say: "<i>Esse</i> is the present infinitive of <i>sum</i>.", eliminates: "before" },
            { say: "No <b>-ūr-</b> here.", eliminates: "after" }
          ],
          why: "<i>Esse</i> is a present infinitive: the <b>same time</b> as <i>dīxērunt</i>. Both are past, so English says “were”." }
      ]
    },
  ];

  /* ------------------------------------------------------------------ export */
  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["25"] = {
    chapter: 25,
    grade: 8,
    title: "He says that…: <i>dīcit eam venīre</i>",
    bookTitle: "Infinitives; Indirect Statement",
    jobs: JOBS,
    method: [
      { title: "Find the head", text: "A verb of saying, thinking, knowing or perceiving heads the statement: dīcit, putat, scit, videt." },
      { title: "Find the pair", text: "No word for “that”. The subject is an accusative and its verb an infinitive: puellam venīre." },
      { title: "Set the time", text: "Count from the head verb: -re, -rī the same time; -isse, -tum esse before; -ūrum esse after." }
    ],
    wordList: {
      intro: "Every Latin word of chapter 25, and every older word that the sentences and questions of these case files use, with its full dictionary entry.",
      groups: [
        { title: "Chapter 25: nouns", items: [
          { la: "lingua, linguae", note: "f.", en: "tongue; language" }
        ] },
        { title: "Chapter 25: describing words (adjectives)", items: [
          { la: "ferōx, (gen.) ferōcis", en: "fierce, savage" },
          { la: "fidēlis, fidēle", en: "faithful, loyal" },
          { la: "geminus, gemina, geminum", en: "twin" },
          { la: "sapiēns, (gen.) sapientis", en: "(as adj.) wise, judicious; (as noun) a wise man/woman, philosopher" },
          { la: "ultimus, ultima, ultimum", en: "farthest, extreme; last, final" }
        ] },
        { title: "Chapter 25: other words", items: [
          { la: "dehinc", en: "then, next" },
          { la: "hīc", en: "here" }
        ] },
        { title: "Chapter 25: verbs (principal parts)", items: [
          { la: "ait, aiunt", note: "it has few other forms", en: "he / she says, they say, assert" },
          { la: "crēdō, crēdere, crēdidī, crēditum", en: "to believe, to trust (+acc. or dat.)" },
          { la: "iaceō, iacēre, iacuī", en: "to lie; to lie prostrate; to lie dead" },
          { la: "negō, negāre, negāvī, negātum", en: "to deny, to say that … not" },
          { la: "nesciō, nescīre, nescīvī, nescītum", en: "not to know, to be ignorant" },
          { la: "nūntiō, nūntiāre, nūntiāvī, nūntiātum", en: "to announce, to report, to relate" },
          { la: "patefaciō, patefacere, patefēcī, patefactum", en: "to make open, to open; to disclose, to expose" },
          { la: "putō, putāre, putāvī, putātum", en: "to reckon, to suppose, to judge, to think, to imagine" },
          { la: "spērō, spērāre, spērāvī, spērātum", en: "to hope for, to hope (that)" },
          { la: "suscipiō, suscipere, suscēpī, susceptum", en: "to undertake" }
        ] },
        { title: "Older nouns (first declension)", items: [
          { la: "familia, familiae", note: "f.", en: "household, family" },
          { la: "fēmina, fēminae", note: "f.", en: "woman" },
          { la: "īnsula, īnsulae", note: "f.", en: "island" },
          { la: "littera, litterae", note: "f.", en: "a letter of the alphabet" },
          { la: "litterae, litterārum", note: "f. (pl.)", en: "a letter (one that is written and sent); literature" },
          { la: "memoria, memoriae", note: "f.", en: "memory, recollection" },
          { la: "nauta, nautae", note: "m.", en: "sailor" },
          { la: "porta, portae", note: "f.", en: "gate, entrance, door" },
          { la: "puella, puellae", note: "f.", en: "girl" },
          { la: "rēgīna, rēgīnae", note: "f.", en: "queen" },
          { la: "Rōma, Rōmae", note: "f.", en: "Rome" },
          { la: "sapientia, sapientiae", note: "f.", en: "wisdom" },
          { la: "via, viae", note: "f.", en: "way, road, street" },
          { la: "vīta, vītae", note: "f.", en: "life; mode of life" }
        ] },
        { title: "Older nouns (second declension)", items: [
          { la: "amīcus, amīcī (m.), and amīca, amīcae (f.)", en: "friend" },
          { la: "discipulus, discipulī (m.); discipula, discipulae (f.)", en: "learner, pupil, student" },
          { la: "dōnum, dōnī", note: "n.", en: "gift, present" },
          { la: "fīlius, fīliī", note: "m.", en: "son" },
          { la: "liber, librī", note: "m.", en: "book (not <i>līber</i>, “free”)" },
          { la: "magister, magistrī (m.); magistra, magistrae (f.)", en: "teacher" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" },
          { la: "verbum, verbī", note: "n.", en: "word" },
          { la: "vir, virī", note: "m.", en: "man, hero" }
        ] },
        { title: "Older nouns (third declension)", items: [
          { la: "cīvis, cīvis", note: "m./f.", en: "citizen" },
          { la: "gēns, gentis", note: "f.", en: "clan, race, nation, people" },
          { la: "genus, generis", note: "n.", en: "origin; kind, type, sort, class" },
          { la: "labor, labōris", note: "m.", en: "labor, work, toil; a work, production" },
          { la: "laus, laudis", note: "f.", en: "praise, glory, fame" },
          { la: "māter, mātris", note: "f.", en: "mother" },
          { la: "nāvis, nāvis", note: "f.", en: "ship, boat" },
          { la: "pāx, pācis", note: "f.", en: "peace" },
          { la: "rēx, rēgis", note: "m.", en: "king" },
          { la: "tempestās, tempestātis", note: "f.", en: "period of time, season; weather, storm" },
          { la: "urbs, urbis", note: "f.", en: "city" }
        ] },
        { title: "Older nouns (fifth declension)", items: [
          { la: "fidēs, fideī", note: "f.", en: "faith, trust, trustworthiness, fidelity; promise, guarantee, protection" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "bonus, bona, bonum", en: "good, kind" },
          { la: "brevis, breve", en: "short, small, brief" },
          { la: "facilis, facile", en: "easy, agreeable" },
          { la: "fēlīx, (gen.) fēlīcis", en: "lucky, fortunate, happy" },
          { la: "fortis, forte", en: "strong, brave" },
          { la: "gravis, grave", en: "heavy, weighty; serious, important; severe, grievous" },
          { la: "līber, lībera, līberum", en: "free" },
          { la: "longus, longa, longum", en: "long" },
          { la: "magnus, magna, magnum", en: "large, great; important" },
          { la: "medius, media, medium", en: "middle (of)" },
          { la: "multus, multa, multum", en: "much, many (<i>multa</i>: many things, much)" },
          { la: "novus, nova, novum", en: "new; strange" },
          { la: "omnis, omne", en: "every, all" },
          { la: "paucī, paucae, pauca", en: "(usually pl.) few, a few" },
          { la: "potēns, (gen.) potentis", en: "able, powerful, mighty, strong" },
          { la: "prīmus, prīma, prīmum", en: "first" },
          { la: "senex, senis", note: "m.", en: "old, aged; old man" },
          { la: "vērus, vēra, vērum", en: "true, real, proper" }
        ] },
        { title: "Older pronouns", items: [
          { la: "ego, meī", en: "I (<i>mē</i>, me; more than one: <i>nōs</i>, we)" },
          { la: "hic, haec, hoc", en: "this; the latter; he, she, it, they" },
          { la: "is, ea, id", en: "this, that; he, she, it (“his, her, its”: <i>eius</i>; “their”: <i>eōrum</i>, <i>eārum</i>)" },
          { la: "suī", en: "himself, herself, itself, themselves (<i>sibi</i>, to himself; <i>sē</i>; <i>sēcum</i>, with himself)" },
          { la: "tū, tuī", en: "you (more than one: <i>vōs</i>)" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "(re)maneō, (re)manēre, (re)mānsī, (re)mānsum", en: "to remain, to stay, to abide, to continue" },
          { la: "accipiō, accipere, accēpī, acceptum", en: "to take (to oneself), to receive, to accept" },
          { la: "agō, agere, ēgī, āctum", en: "to drive, to lead, to do, to act; to pass, to spend (life or time)" },
          { la: "amō, amāre, amāvī, amātum", en: "to love, to like" },
          { la: "audiō, audīre, audīvī, audītum", en: "to hear, to listen to" },
          { la: "capiō, capere, cēpī, captum", en: "to take, to capture, to seize, to get" },
          { la: "cēnō, cēnāre, cēnāvī, cēnātum", en: "to dine" },
          { la: "cernō, cernere, crēvī, crētum", en: "to distinguish, to discern, to perceive" },
          { la: "cōgitō, cōgitāre, cōgitāvī, cōgitātum", en: "to think, to ponder, to consider, to plan" },
          { la: "creō, creāre, creāvī, creātum", en: "to create" },
          { la: "currō, currere, cucurrī, cursum", en: "to run, to rush, to move quickly" },
          { la: "dēmōnstrō, dēmōnstrāre, dēmōnstrāvī, dēmōnstrātum", en: "to point out, to show, to demonstrate" },
          { la: "dīcō, dīcere, dīxī, dictum", en: "to say, to tell, to speak; to name, to call" },
          { la: "discēdō, discēdere, discessī, discessum", en: "to go away, to depart" },
          { la: "discō, discere, didicī", en: "to learn (only three principal parts)" },
          { la: "dō, dare, dedī, datum", en: "to give, to offer" },
          { la: "doceō, docēre, docuī, doctum", en: "to teach" },
          { la: "dūcō, dūcere, dūxī, ductum", en: "to lead; to consider, to regard; to prolong" },
          { la: "errō, errāre, errāvī, errātum", en: "to wander; to err, to go astray, to make a mistake" },
          { la: "faciō, facere, fēcī, factum", en: "to make, to do, to accomplish" },
          { la: "gaudeō, gaudēre, gāvīsus sum", en: "to be glad, to rejoice" },
          { la: "habeō, habēre, habuī, habitum", en: "to have, to hold, to possess; to consider, to regard" },
          { la: "iaciō, iacere, iēcī, iactum", en: "to throw, to hurl" },
          { la: "incipiō, incipere, incēpī, inceptum", en: "to begin" },
          { la: "intellegō, intellegere, intellēxī, intellēctum", en: "to understand" },
          { la: "inveniō, invenīre, invēnī, inventum", en: "to come upon, to find, to discover" },
          { la: "iubeō, iubēre, iussī, iussum", en: "to bid, to order, to command" },
          { la: "iungō, iungere, iūnxī, iūnctum", en: "to join (third conjugation)" },
          { la: "labōrō, labōrāre, labōrāvī, labōrātum", en: "to labor, to work; to be in distress" },
          { la: "laudō, laudāre, laudāvī, laudātum", en: "to praise" },
          { la: "legō, legere, lēgī, lēctum", en: "to pick out, to choose, to read" },
          { la: "mittō, mittere, mīsī, missum", en: "to send, to let go" },
          { la: "moneō, monēre, monuī, monitum", en: "to remind, to advise, to warn" },
          { la: "nārrō, nārrāre, nārrāvī, nārrātum", en: "to tell, to report, to narrate" },
          { la: "nāvigō, nāvigāre, nāvigāvī, nāvigātum", en: "to sail, to navigate" },
          { la: "neglegō, neglegere, neglēxī, neglēctum", en: "to neglect, to disregard" },
          { la: "ostendō, ostendere, ostendī, ostentum", en: "to exhibit, to show, to display" },
          { la: "parō, parāre, parāvī, parātum", en: "to prepare, to provide; to get, to obtain" },
          { la: "pellō, pellere, pepulī, pulsum", en: "to strike, to push; to drive out, to banish" },
          { la: "petō, petere, petīvī, petītum", en: "to seek, to aim at, to beg, to beseech, to ask" },
          { la: "possum, posse, potuī", en: "to be able, can, could, to have power" },
          { la: "prōnūntiō, prōnūntiāre, prōnūntiāvī, prōnūntiātum", en: "to proclaim, to announce; to declaim; to pronounce" },
          { la: "recipiō, recipere, recēpī, receptum", en: "to take back, to regain; to admit, to receive" },
          { la: "rīdeō, rīdēre, rīsī, rīsum", en: "to laugh, to laugh at" },
          { la: "sciō, scīre, scīvī, scītum", en: "to know" },
          { la: "scrībō, scrībere, scrīpsī, scrīptum", en: "to write, to compose" },
          { la: "sentiō, sentīre, sēnsī, sēnsum", en: "to feel, to perceive, to think, to experience, to sense" },
          { la: "servō, servāre, servāvī, servātum", en: "to preserve, to save, to keep, to guard" },
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist" },
          { la: "superō, superāre, superāvī, superātum", en: "to be above, to have the upper hand, to surpass; to overcome, to conquer" },
          { la: "teneō, tenēre, tenuī, tentum", en: "to hold, to keep, to possess, to restrain" },
          { la: "timeō, timēre, timuī", en: "to fear, to be afraid (of)" },
          { la: "valeō, valēre, valuī, valitūrum", en: "to be strong, to have power; to be well" },
          { la: "veniō, venīre, vēnī, ventum", en: "to come, to arrive" },
          { la: "videō, vidēre, vīdī, vīsum", en: "to see; to observe, to understand" },
          { la: "vocō, vocāre, vocāvī, vocātum", en: "to call, to summon" }
        ] },
        { title: "Older little words", items: [
          { la: "ā / ab (+abl.)", en: "from, away from; by (<i>ab</i> before a vowel or h)" },
          { la: "ad", note: "preposition (takes the accusative)", en: "to, up to, near to" },
          { la: "bene", en: "well, satisfactorily, quite" },
          { la: "cum", note: "preposition (takes the ablative)", en: "with (on the end of <i>mē</i>, <i>tē</i>, <i>sē</i>, <i>nōbīs</i>, <i>vōbīs</i>: <i>sēcum</i>)" },
          { la: "ibi", en: "there" },
          { la: "in", note: "preposition (+ abl.)", en: "in, on" },
          { la: "in", note: "preposition (+ acc.)", en: "into, toward; against" },
          { la: "nunc", en: "now, at present" },
          { la: "semper", en: "always" },
          { la: "sub (+abl., with verbs of rest)", en: "under, up under, close to (the foot of): staying there" },
          { la: "sub (+acc., with verbs of motion)", en: "under, up under, close to (the foot of): moving there" },
          { la: "tum", en: "then, at that time" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
