/*!
 * Case Detective: the case files of Wheelock's chapter 22 (8th grade, Latin II), version 1.
 *
 * This file is DATA ONLY. It sets window.CD_UNITS["22"] and has no other effect. The game loads it when
 * an 8th grade casebook opens (js/courses.js lists it). The shapes are those of js/data.js (see its header)
 * and of the unit shape in the build brief.
 *
 * What it adds:
 *   jobs      one more job of the ablative (of: "abl"), under Wheelock's name: place where. The files also
 *             use the five jobs of js/units/ch18.js and the two of js/units/ch20.js; a casebook that holds
 *             chapter 22 always holds both.
 *   method    the three steps of the detective method for this chapter's files
 *   charts    d5: rēs and diēs, in Wheelock's layout (chapter = where the book brings them in)
 *   wordList  every Latin word of the files (and the chart nouns), with its full dictionary entry
 *   files     c22-fifth "Fifth Declension Lab" (rēs, diēs, spēs, fidēs; -ēs three ways; -eī and -ēī; -ē;
 *             with a training case on -ēs),
 *             c22-where "Where? From Where?" (in + the ablative, place where; in + the accusative, “into”;
 *             ā/ab, dē, ex + the ablative, place from which),
 *             c22-final "Final Files: Chapter 22" (fifth-declension nouns among all eight ablative jobs)
 *
 * Words: only chapters 1 to 22 of the vocabulary file.
 *
 * The suspects of -ēs: an option key is a case, so the nominative singular and the nominative plural of
 * -ēs share one card, "Nominative" (the thing or things as subject); the sentence decides the number. The
 * other card is the genitive singular, which -ūs can be in the fourth declension and -ēs never is.
 *
 * Strings named say / prompt / translation / why / hook / note / intro / en, the texts in whyNot and the
 * clues may contain the inline tags <b>, <i> and <u> only. Everything else is plain text.
 * Word: { w, r, lemma, g, t?, after?, tag? } as in data.js; r may be a job key. A preposition has r: null.
 * (2.13.4) The alibis (whyNot) and case notes (why) teach the step and the rule, not the answer alone.
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* lemma (the headword of the vocabulary file) -> a short meaning; it never gives the job away */
  var LEX = {
    "ager": "field", "agricola": "farmer", "amīcus": "friend", "carmen": "song, poem", "casa": "house, cottage",
    "cīvis": "citizen", "diēs": "day", "fēmina": "woman", "fidēs": "faith, trust", "fīnis": "end",
    "is": "this, that; he, she, it", "liber": "book", "longus": "long", "lūdus": "school; game",
    "magnus": "big, great", "manus": "hand", "medius": "middle (of)", "metus": "fear", "mōns": "mountain",
    "multus": "much, many", "noster": "our", "novus": "new", "nōmen": "name", "paucī": "few, a few",
    "poēta": "poet", "puella": "girl", "puer": "boy", "rēs": "thing, matter", "soror": "sister",
    "spēs": "hope", "urbs": "city"
  };

  function ext(o, extra) { if (extra) { for (var k in extra) { o[k] = extra[k]; } } return o; }
  /** noun, adjective or pronoun */
  function n(form, role, lemma, extra) { return ext({ w: form, r: role, lemma: lemma, g: LEX[lemma] }, extra); }
  /** verb, with the meaning of this exact form */
  function v(form, lemma, gloss, extra) { return ext({ w: form, r: "verb", lemma: lemma, g: gloss }, extra); }
  /** a passive verb: its label says so */
  function pv(form, lemma, gloss) { return v(form, lemma, gloss, { tag: "passive" }); }
  /** a little word with no job of its own: a preposition, nōn */
  function x(form, lemma, gloss) { return { w: form, r: null, lemma: lemma, g: gloss }; }
  function AB(form) { return x(form, "ā / ab", "from, away from; by"); }
  function CUM(form) { return x(form || "cum", "cum", "with"); }
  function EX(form) { return x(form, "ex", "out of, from"); }
  function DE(form) { return x(form, "dē", "down from, from; about"); }
  /** in: its meaning is the same before both cases, so it never tells which case comes next */
  function IN(form) { return x(form || "in", "in", "in, on; into"); }
  function NON() { return x("nōn", "nōn", "not"); }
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
    where: { key: "where", name: "Ablative of place where", abbr: "Abl. place where", question: "Where?",
             job: "the place where someone or something is, or where something happens (in + the ablative)", tag: "where",
             hook: "<b>In</b> + the ablative tells <b>where</b>: <i>in urbe</i>, “in the city”; <i>in monte</i>, “on the mountain”. With the accusative, <i>in</i> usually means “<b>into</b>”: <i>in urbem</i>, “into the city”.", of: "abl" }
  };
  /* the jobs of chapters 18 and 20 (js/units/ch18.js, ch20.js), named exactly as there, for the options */
  var EARLIER = {
    agent: { name: "Ablative of personal agent", question: "By whom?" },
    means: { name: "Ablative of means", question: "By what? With what?" },
    manner: { name: "Ablative of manner", question: "How?" },
    accomp: { name: "Ablative of accompaniment", question: "With whom?" },
    time: { name: "Ablative of time when or within which", question: "When? Within what time?" },
    from: { name: "Ablative of place from which", question: "From where?" },
    sep: { name: "Ablative of separation", question: "From what? From whom?" }
  };
  /* a case that is not a job: in + the accusative, “into” */
  var CASE_OPTS = {
    acc: { label: "Accusative", sub: "Into what place?" }
  };

  /* ---------------------------------------------------------------- options */
  function opts(keys) {
    return keys.map(function (k) {
      if (CASE_OPTS[k]) { return { k: k, label: CASE_OPTS[k].label, sub: CASE_OPTS[k].sub }; }
      var j = JOBS[k] || EARLIER[k];
      return { k: k, label: j.name, sub: j.question };
    });
  }
  function forms(list) { return list.map(function (f) { return { k: f, label: f, latin: true }; }); }
  /** the three suspects of the ending -ēs (see the head of this file) */
  function esSuspects(one, many) {
    return [
      { k: "gen", label: "Genitive singular", sub: "of the " + one },
      { k: "nom", label: "Nominative", sub: "the " + one + " or " + many + " (subject)" },
      { k: "acc", label: "Accusative plural", sub: "the " + many + " (direct object)" }
    ];
  }
  var JOB_PROMPT = "What job does the highlighted word do?";
  var ES_PROMPT = "Which case is the highlighted <b>-ēs</b> word?";

  /* ----------------------------------------------------------------- charts */
  var CHARTS = [
    { id: "d5", chapter: 22, title: "5th declension",
      note: "New in chapter 22. Every ending has an <b>e</b>. Most nouns are feminine, like <i>rēs</i>, but <i>diēs</i>, “day”, is masculine. After a vowel the e of <b>-ēī</b> is long (<i>diēī</i>); after a consonant it is short (<i>reī</i>). Watch <b>-ēs</b>: nominative singular, or nominative and accusative plural.",
      models: [
        { word: "rēs", meaning: "thing", gender: "f",
          forms: { nom: ["r|ēs", "r|ēs"], gen: ["r|eī", "r|ērum"], dat: ["r|eī", "r|ēbus"], acc: ["r|em", "r|ēs"], abl: ["r|ē", "r|ēbus"], voc: ["r|ēs", "r|ēs"] } },
        { word: "diēs", meaning: "day", gender: "m",
          forms: { nom: ["di|ēs", "di|ēs"], gen: ["di|ēī", "di|ērum"], dat: ["di|ēī", "di|ēbus"], acc: ["di|em", "di|ēs"], abl: ["di|ē", "di|ēbus"], voc: ["di|ēs", "di|ēs"] } }
      ] }
  ];

  /* -------------------------------------------------------------- word list */
  /* every Latin word of the sentences below and the nouns of the chart, with the dictionary entry of the
     vocabulary file (a noun with its genitive and gender, a verb with its principal parts) */
  var WORDS = {
    intro: "Every Latin word from the sentences in these case files, with its full dictionary entry. For a noun: the word, its genitive, its gender (m., f., n.) and its meaning. For a verb: its principal parts.",
    groups: [
      { title: "Nouns (fifth declension)", items: [
        { la: "diēs, diēī", note: "m.", en: "day (<i>diēs</i> is masculine)" },
        { la: "fidēs, fideī", note: "f.", en: "faith, trust, trustworthiness, fidelity; promise, guarantee, protection" },
        { la: "rēs, reī", note: "f.", en: "thing, matter, property, business, affair" },
        { la: "spēs, speī", note: "f.", en: "hope" }
      ] },
      { title: "Other nouns", items: [
        { la: "ager, agrī", note: "m.", en: "field, farm" },
        { la: "agricola, agricolae", note: "m.", en: "farmer" },
        { la: "amīcus, amīcī (m.), and amīca, amīcae (f.)", en: "friend" },
        { la: "carmen, carminis", note: "n.", en: "song, poem" },
        { la: "casa, casae", note: "f.", en: "house, cottage, hut" },
        { la: "cīvis, cīvis", note: "m./f.", en: "citizen" },
        { la: "fēmina, fēminae", note: "f.", en: "woman" },
        { la: "fīnis, fīnis", note: "m.", en: "end, boundary, limit; purpose" },
        { la: "liber, librī", note: "m.", en: "book" },
        { la: "lūdus, lūdī", note: "m.", en: "game, sport; school" },
        { la: "manus, manūs", note: "f.", en: "hand; handwriting; band" },
        { la: "metus, metūs", note: "m.", en: "fear, dread, anxiety" },
        { la: "mōns, montis", note: "m.", en: "mountain" },
        { la: "nōmen, nōminis", note: "n.", en: "name" },
        { la: "poēta, poētae", note: "m.", en: "poet" },
        { la: "puella, puellae", note: "f.", en: "girl" },
        { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" },
        { la: "soror, sorōris", note: "f.", en: "sister" },
        { la: "urbs, urbis", note: "f.", en: "city" }
      ] },
      { title: "Verbs (principal parts; <i>careō</i> takes the ablative of separation)", items: [
        { la: "amō, amāre, amāvī, amātum", en: "to love, like" },
        { la: "careō, carēre, caruī, caritūrum (+abl. of separation)", en: "to be without, be deprived of, want, lack; to be free from" },
        { la: "cēnō, cēnāre, cēnāvī, cēnātum", en: "to dine" },
        { la: "cōgitō, cōgitāre, cōgitāvī, cōgitātum", en: "to think, ponder, consider, plan" },
        { la: "currō, currere, cucurrī, cursum", en: "to run, rush, move quickly" },
        { la: "dēlectō, dēlectāre, dēlectāvī, dēlectātum", en: "to delight, charm, please" },
        { la: "discēdō, discēdere, discessī, discessum", en: "to go away, depart" },
        { la: "exspectō, exspectāre, exspectāvī, exspectātum", en: "to look for, expect, await" },
        { la: "inveniō, invenīre, invēnī, inventum", en: "to come upon, find, discover" },
        { la: "labōrō, labōrāre, labōrāvī, labōrātum", en: "to labor; to be in distress" },
        { la: "legō, legere, lēgī, lēctum", en: "to pick out, choose; to read" },
        { la: "līberō, līberāre, līberāvī, līberātum", en: "to free, liberate" },
        { la: "scrībō, scrībere, scrīpsī, scrīptum", en: "to write, compose" },
        { la: "servō, servāre, servāvī, servātum", en: "to preserve, save, keep, guard" },
        { la: "sum, esse, fuī, futūrum", en: "to be, exist" },
        { la: "veniō, venīre, vēnī, ventum", en: "to come, arrive" },
        { la: "videō, vidēre, vīdī, vīsum", en: "to see; to observe, understand" }
      ] },
      { title: "Other words", items: [
        { la: "ā / ab (+abl.)", en: "from, away from; by" },
        { la: "cum", note: "preposition (takes the ablative)", en: "with" },
        { la: "dē", note: "preposition (takes the ablative)", en: "down from, from; concerning, about" },
        { la: "ex (or) ē", note: "preposition (takes the ablative)", en: "out of, from, from within; by reason of, on account of" },
        { la: "in", note: "preposition", en: "in, on (with the ablative); into, toward, against (with the accusative)" },
        { la: "is, ea, id", en: "this, that; he, she, it" },
        { la: "longus, longa, longum", en: "long" },
        { la: "magnus, magna, magnum", en: "large, great; important" },
        { la: "medius, media, medium", en: "middle (of): <i>mediō diē</i>, “at midday”" },
        { la: "multus, multa, multum", en: "much, many" },
        { la: "noster, nostra, nostrum", en: "our, ours" },
        { la: "novus, nova, novum", en: "new, strange" },
        { la: "nōn", en: "not" },
        { la: "paucī, paucae, pauca", en: "(usually plural) few, a few" }
      ] }
    ]
  };

  /* ----------------------------------------------------------------- method */
  var METHOD = [
    { title: "Find the verb", text: "Is someone staying in a place, moving into it, or going away from it? Is the verb passive?" },
    { title: "Look in front", text: "in, ā or ab, dē, ex, cum, or nothing? in + ablative says where; in + accusative mostly says into." },
    { title: "Read the ending", text: "Fifth declension: -ē is ablative, -em accusative, -eī or -ēī genitive or dative. -ēs needs the sentence." }
  ];

  /* ------------------------------------------------------------------ files */
  var FILES = [
    /* ============================ FILE 1 ============================ */
    {
      id: "c22-fifth", n: 1, title: "Fifth Declension Lab",
      blurb: "Crack the endings with an e: rēs, reī, rē.",
      briefing: [
        { mood: "search", say: "New declension, new fingerprints! The <b>fifth declension</b> is the <b>e</b> declension: every ending has an e in it. Here is the chart from your book.", show: "chart" },
        { mood: "point", say: "It has only a few nouns, but you will meet them everywhere: <i>rēs</i>, “thing”, <i>diēs</i>, “day”, <i>spēs</i>, “hope”, and <i>fidēs</i>, “faith”. Most are feminine. <i>Diēs</i> is masculine." },
        { mood: "think", say: "The sneakiest ending is <b>-ēs</b>. <i>Rēs</i> can be one thing as subject, many things as subject, or many things as direct object. Only the sentence can tell you which.", show: "recap" },
        { mood: "point", say: "Two more fingerprints, back in the chart: <b>-eī</b> is the genitive or dative singular, with a long ē after a vowel (<i>diēī</i>), and a lone <b>-ē</b> is the ablative singular.", show: "chart" },
        { mood: "search", say: "The Midday Knitter leaves a Latin tag on every scarf. To read her tags, use the chart in your <b>Notebook</b>. First, watch my method on a training case.", point: "notebook" }
      ],
      recap: {
        kind: "endings",
        items: [
          { ending: "-ēs", k: "nom", number: "singular", example: "rēs", meaning: "the thing (subject)", hook: "One thing, and it does something." },
          { ending: "-ēs", k: "nom", number: "plural", example: "rēs", meaning: "the things (subject)", hook: "The same word! A plural verb tells you." },
          { ending: "-ēs", k: "acc", number: "plural", example: "rēs", meaning: "the things (direct object)", hook: "The same word again, now getting the action." }
        ]
      },
      training: {
        id: "c22-fifth-training",
        title: "Training case: the three-way -ēs",
        words: [
          n("Fēmina", "nom", "fēmina"),
          A(n("multās", "acc", "multus"), "rēs"),
          T(n("rēs", "acc", "rēs")),
          P(v("videt", "videō", "sees"), ".")
        ],
        translation: "The woman sees <b>many things</b>.",
        suspects: esSuspects("thing", "things"),
        steps: [
          { id: "meet", kind: "say", mood: "point",
            say: "Our mystery word is <b>rēs</b>. Its <b>-ēs</b> can be one thing or many things as subject, so one card says <b>nominative</b>. It can also be many things as <b>direct object</b>." },
          { id: "chart", kind: "pick", mood: "think", eliminates: "gen",
            say: "The genitive card is a trick from chapter 20, where <b>-ūs</b> can be genitive. Look at the chart: can <b>-ēs</b> be genitive?",
            choices: [{ label: "No, the genitive is reī", correct: true }, { label: "Yes, just like -ūs" }],
            right: "Right! The genitive singular is <i>reī</i>. In the fifth declension, <b>-ēs</b> is never genitive. One suspect ruled out!",
            wrong: "Look at the chart again: the genitive singular is <i>reī</i>, with <b>-eī</b>. Only the fourth declension’s <b>-ūs</b> can be genitive." },
          { id: "verb", kind: "tap", mood: "search", target: 3, reveal: [3],
            say: "Rule one: <b>find the verb first.</b> Tap the verb in the sentence.",
            right: "<b>videt</b>, “sees”. Good eye!",
            wrong: "That one is not the verb. The verb is the action word, and in Latin it usually comes last." },
          { id: "doer", kind: "tap", mood: "point", target: 0, reveal: [0],
            say: "<i>Videt</i> ends in <b>-t</b>, so just one person sees. Tap the one who sees.",
            right: "<b>Fēmina</b>, the woman. She is the subject: nominative.",
            wrong: "Look for the plain <b>-a</b> ending. That is the nominative singular." },
          { id: "subject", kind: "pick", mood: "think", eliminates: "nom",
            say: "<i>Fēmina</i> has the subject’s job. Can <i>rēs</i> be the subject as well?",
            choices: [{ label: "No, that job is taken", correct: true }, { label: "Yes, it can" }],
            right: "Right. <i>Videt</i> has one subject, and it is the woman. So <i>rēs</i> is not nominative. Another suspect ruled out!",
            wrong: "<i>Videt</i> has just one subject, and that is <i>Fēmina</i>. Two subjects would need <i>et</i> and the verb <i>vident</i>." },
          { id: "partner", kind: "tap", mood: "search", target: 1, reveal: [1],
            say: "One more fingerprint. Which word describes <i>rēs</i>? Tap it.",
            right: "<b>multās</b>, “many”: feminine, accusative and plural, just like <i>rēs</i> here.",
            wrong: "Look for a describing word with the ending <b>-ās</b>." },
          { id: "verdict", kind: "answer", mood: "proud", answer: "acc", reveal: [2],
            say: "Only one suspect is left. What is <b>rēs</b> doing?",
            right: "Case closed! <b>rēs</b> is accusative plural: the woman sees <b>many things</b>.",
            wrong: "That suspect has been ruled out. Pick the one still standing." }
        ],
        outro: { mood: "proud", say: "That is my method for <b>-ēs</b>: check the chart, find the verb and its subject, then look at the words that go with it. Now you try!" }
      },
      questions: [
        { id: "c22-fifth-1", type: "choice", shuffle: true, gap: true,
          prompt: "How do you say “the name <b>of the thing</b>”?",
          words: [n("nōmen", null, "nōmen"), T(n("reī", "gen", "rēs"))],
          translation: "the name <b>of the thing</b>",
          options: forms(["reī", "rēs", "rē", "rērum"]), answer: "reī",
          whyNot: {
            "rēs": "<i>Rēs</i> is the subject, or the direct object plural. It never means “<b>of</b> the thing”.",
            "rē": "<i>Rē</i> is ablative singular: “by” or “with the thing”. You need “<b>of</b> the thing”.",
            "rērum": "<i>Rērum</i> is genitive, but plural: “of the <b>things</b>”. Here there is one thing."
          },
          clues: [
            { say: "“Of” means <b>whose</b>: the genitive. In the fifth declension a lone <b>-ē</b> is the ablative singular, “by” or “with the thing”.", eliminates: "rē" },
            { say: "<b>-ērum</b> is the genitive <b>plural</b>, “of the things”. One thing needs the singular.", eliminates: "rērum" }
          ],
          why: "“Of” asks for the genitive, and one thing for the singular. In the fifth declension that is <b>-eī</b>, its e short after a consonant like r: <b>reī</b>, “of the thing”." },
        { id: "c22-fifth-2", type: "choice", shuffle: true,
          prompt: "Which one is the <b>genitive singular</b> of <i>spēs</i>, “hope”?",
          options: forms(["speī", "spēs", "spē", "spem"]), answer: "speī",
          whyNot: {
            "spēs": "<i>Spēs</i> is nominative, one hope or many, or accusative plural. It is never genitive.",
            "spē": "<i>Spē</i> is ablative singular: “by” or “with hope”. You need the genitive, “<b>of</b> hope”.",
            spem: "<i>Spem</i> is accusative singular: hope as <b>direct object</b>. You need the genitive, “<b>of</b> hope”."
          },
          clues: [
            { say: "<b>-em</b> is the direct object’s ending, just as in <i>rem</i> and <i>diem</i>.", eliminates: "spem" },
            { say: "A lone <b>-ē</b> is the ablative singular, like <i>rē</i> and <i>diē</i>.", eliminates: "spē" }
          ],
          why: "Look for <b>-eī</b>, the fifth declension’s genitive singular: <b>speī</b>, “of hope”. After a consonant like p its e is short; after a vowel it is long: <i>diēī</i>." },
        { id: "c22-fifth-3", type: "choice", shuffle: false, prompt: ES_PROMPT,
          words: [T(n("Spēs", "nom", "spēs")), A(n("nostra", "nom", "noster"), "Spēs"), A(n("magna", "nom", "magnus"), "Spēs"), P(v("est", "sum", "is"), ".")],
          translation: "<b>Our hope</b> is great.",
          options: esSuspects("hope", "hopes"), answer: "nom",
          whyNot: {
            gen: "The genitive of <i>spēs</i> is <i>speī</i>. In the fifth declension, <b>-ēs</b> is never genitive.",
            acc: "The accusative plural is hopes that <b>get the action</b>. But <i>est</i>, “is”, takes no direct object."
          },
          clues: [
            { say: "Check the chart: the genitive singular ends in <b>-eī</b>, not <b>-ēs</b>.", eliminates: "gen" },
            { say: "The verb is <b>est</b>, “is”. It needs a subject, and it is singular: one hope." }
          ],
          why: "Find the verb: <i>est</i>, “is”, is singular and needs a subject. So the <b>-ēs</b> word is one hope as subject: <b>Spēs</b>, nominative singular." },
        { id: "c22-fifth-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The things are <u>new</u>.” Which form is “new”?",
          words: [n("Rēs", "nom", "rēs"), T(A(n("novae", "nom", "novus"), "Rēs")), P(v("sunt", "sum", "are"), ".")],
          translation: "The things are <b>new</b>.",
          options: forms(["novae", "nova", "novās", "novī"]), answer: "novae",
          whyNot: {
            nova: "As a feminine, <i>nova</i> is singular: <b>one</b> thing. <i>Sunt</i> is plural, so <i>Rēs</i> means “the things” here.",
            "novās": "<i>Novās</i> goes with things as direct object. <i>Sunt</i> has no direct object: <i>Rēs</i> is the subject.",
            "novī": "As a plural, <i>novī</i> is masculine. <i>Rēs</i> is feminine, so its describing word is feminine too."
          },
          clues: [
            { say: "The verb is <b>sunt</b>, “are”: plural. So <i>Rēs</i> is more than one thing.", eliminates: "nova" },
            { say: "<i>Rēs</i> is <b>feminine</b>, like most fifth-declension nouns. So is its describing word.", eliminates: "novī" }
          ],
          why: "Find the verb: <i>sunt</i> is plural, so <i>Rēs</i> is “the things”, nominative plural. A describing word copies its noun’s gender, number and case: <b>novae</b>, “new”." },
        { id: "c22-fifth-5", type: "choice", shuffle: false, prompt: ES_PROMPT,
          words: [n("Agricola", "nom", "agricola"), T(n("diēs", "acc", "diēs")), A(n("longōs", "acc", "longus"), "diēs"), P(v("amat", "amō", "loves"), ".")],
          translation: "The farmer loves <b>long days</b>.",
          options: esSuspects("day", "days"), answer: "acc",
          whyNot: {
            gen: "The genitive of <i>diēs</i> is <i>diēī</i>. In the fifth declension, <b>-ēs</b> is never genitive.",
            nom: "<i>Amat</i> ends in <b>-t</b>: one subject, and that is <i>Agricola</i>. So <i>diēs</i> is not the subject."
          },
          clues: [
            { say: "Who loves? <i>Agricola</i>. <i>Amat</i> has one subject, and that job is taken.", eliminates: "nom" },
            { say: "Look at <i>longōs</i>, which goes with <i>diēs</i>. <b>-ōs</b> is masculine, accusative and plural." }
          ],
          why: "In the fifth declension <b>-ēs</b> can be subject or direct object. Find the subject: <i>Agricola</i>. The days get the action: <b>diēs</b>, accusative plural." },
        { id: "c22-fifth-6", type: "choice", shuffle: true,
          prompt: "Which one is <b>ablative singular</b>?",
          options: forms(["rē", "rēs", "rem", "reī"]), answer: "rē",
          whyNot: {
            "rēs": "<i>Rēs</i> is nominative, one thing or many, or accusative plural. It is never ablative.",
            rem: "<i>Rem</i> is accusative singular: the thing as <b>direct object</b>. The ablative has no m after the e.",
            "reī": "<i>Reī</i> is genitive or dative singular: “<b>of</b>” or “<b>to</b> the thing”. The ablative has no ī after the e."
          },
          clues: [
            { say: "<b>-em</b> is the direct object’s ending, just as in <i>diem</i>.", eliminates: "rem" },
            { say: "<b>-eī</b> means “of” or “to”, like <b>-ēī</b> in <i>diēī</i>: genitive or dative.", eliminates: "reī" }
          ],
          why: "Read the last letters. In the fifth declension a lone <b>-ē</b> is the ablative singular: <b>rē</b>, “by” or “with the thing”. <i>Diē</i> works the same way." },
        { id: "c22-fifth-7", type: "choice", shuffle: false, prompt: ES_PROMPT,
          words: [T(n("Diēs", "nom", "diēs")), A(n("longī", "nom", "longus"), "Diēs"), P(v("sunt", "sum", "are"), ".")],
          translation: "<b>The days</b> are long.",
          options: esSuspects("day", "days"), answer: "nom",
          whyNot: {
            gen: "The genitive of <i>diēs</i> is <i>diēī</i>. And <i>sunt</i> needs a subject: the days.",
            acc: "The accusative plural is days that <b>get the action</b>. But <i>sunt</i>, “are”, takes no direct object."
          },
          clues: [
            { say: "<i>Sunt</i> is not an action that lands on anything, so there is no direct object.", eliminates: "acc" },
            { say: "The verb is <b>sunt</b>, “are”. It is plural, so look for a plural subject." }
          ],
          why: "Find the verb: <i>sunt</i> is plural and needs a plural subject: <b>Diēs</b>, “the days”, nominative plural. <i>Longī</i> agrees with it." },
        { id: "c22-fifth-8", type: "choice", shuffle: true, gap: true,
          prompt: "“A friend keeps <u>faith</u>.” Which form is “faith”?",
          words: [n("Amīcus", "nom", "amīcus"), T(n("fidem", "acc", "fidēs")), P(v("servat", "servō", "keeps"), ".")],
          translation: "A friend keeps <b>faith</b>.",
          options: forms(["fidem", "fidēs", "fideī", "fidē"]), answer: "fidem",
          whyNot: {
            "fidēs": "<i>Fidēs</i> ends in <b>-ēs</b>: here it would be the subject. But the friend is the subject, and faith is what he keeps.",
            "fideī": "<i>Fideī</i> means “of faith” or “to faith”. Here faith is what the friend keeps.",
            "fidē": "<i>Fidē</i> is ablative: “by” or “with faith”. The friend keeps it: a direct object."
          },
          clues: [
            { say: "Nothing here belongs to faith, and nothing is given <b>to</b> it. So not <b>-eī</b>.", eliminates: "fideī" },
            { say: "Faith is not a tool or a way here: the friend <b>keeps</b> it. So not the ablative.", eliminates: "fidē" }
          ],
          why: "Ask what the friend keeps: faith, the direct object. In the fifth declension the accusative singular ends in <b>-em</b>, like <i>rem</i> and <i>diem</i>: <b>fidem</b>." },
        { id: "c22-fifth-9", type: "choice", shuffle: true,
          prompt: "Which case and number is the highlighted <b>-ēbus</b> word?",
          words: [n("Puella", "nom", "puella"), DE("dē"), T(n("rēbus", "abl", "rēs", { tag: "after dē" })), A(n("novīs", "abl", "novus"), "rēbus"), P(v("cōgitat", "cōgitō", "thinks"), ".")],
          translation: "The girl thinks <b>about new things</b>.",
          options: [
            { k: "abl", label: "Ablative plural", sub: "the things (after dē)" },
            { k: "dat", label: "Dative plural", sub: "to or for the things" },
            { k: "acc", label: "Accusative plural", sub: "the things (direct object)" }
          ], answer: "abl",
          whyNot: {
            dat: "<b>-ēbus</b> can be dative, but nothing is given to the things. And <i>dē</i> takes the ablative.",
            acc: "The accusative plural of <i>rēs</i> is <i>rēs</i>. <b>-ēbus</b> is only dative or ablative."
          },
          clues: [
            { say: "The accusative plural is <i>rēs</i>, the same as the nominative. <b>-ēbus</b> is only dative or ablative.", eliminates: "acc" },
            { say: "Look at the little word right before it: <i>dē</i>, “about”. Which case does <i>dē</i> take?" }
          ],
          why: "Look at the little word in front: <i>dē</i>, “about”, takes the ablative. <b>-ēbus</b> is dative or ablative plural, so <b>rēbus</b> is ablative plural here." },
        { id: "c22-fifth-10", type: "choice", shuffle: true,
          prompt: "Which case and number is the highlighted <b>-ēī</b> word?",
          words: [n("Fīnem", "acc", "fīnis"), T(n("diēī", "gen", "diēs")), P(v("exspectāmus", "exspectō", "we wait for"), ".")],
          translation: "We wait for the end <b>of the day</b>.",
          options: [
            { k: "gen", label: "Genitive singular", sub: "of the day" },
            { k: "dat", label: "Dative singular", sub: "to or for the day" },
            { k: "abl", label: "Ablative singular", sub: "on the day" }
          ], answer: "gen",
          whyNot: {
            dat: "<b>-ēī</b> can be dative, but <i>exspectāmus</i> is not a giving verb. Nobody receives anything.",
            abl: "The ablative singular is <i>diē</i>, with a lone <b>-ē</b>. This word ends in <b>-ēī</b>."
          },
          clues: [
            { say: "The ablative singular is <i>diē</i>: just <b>-ē</b>, with no ī after it.", eliminates: "abl" },
            { say: "<i>Exspectāmus</i>, “we wait for”, is not a giving verb. Does anyone receive anything?" }
          ],
          why: "<b>-ēī</b> is genitive or dative singular. Nobody gives anything here, so <b>diēī</b> tells whose end it is: genitive, “of the day”." }
      ]
    },
    /* ============================ FILE 2 ============================ */
    {
      id: "c22-where", n: 2, title: "Where? From Where?",
      blurb: "In a place, into a place, or away from it? Read the little word and the ending.",
      briefing: [
        { mood: "think", say: "Chapter 22 adds one more ablative job: the <b>ablative of place where</b>. A new scarf turns up somewhere every day at noon. To follow the Midday Knitter, we must know <b>where</b>." },
        { mood: "point", say: "<b>Where?</b> <b>In</b> + the ablative tells where someone or something <b>is</b>: in a place, or on it.",
          lesson: { k: "where", words: [n("Cīvēs", "nom", "cīvis"), IN(), T(n("urbe", "where", "urbs")), P(v("labōrant", "labōrō", "(they) work"), ".")],
            translation: "The citizens work <b>in the city</b>." } },
        { mood: "think", say: "Careful, detective! With the <b>accusative</b>, <i>in</i> usually means “<b>into</b>”: someone is moving in. The ending tells you which.",
          lesson: { k: "acc", words: [n("Cīvēs", "nom", "cīvis"), IN(), T(n("urbem", "acc", "urbs", { tag: "after in" })), P(v("veniunt", "veniō", "(they) come"), ".")],
            translation: "The citizens come <b>into the city</b>." } },
        { mood: "search", say: "And remember chapter 20: <b>ā</b>/<b>ab</b>, <b>dē</b> and <b>ex</b> + the ablative tell <b>from where</b>. So look at the little word first, then at the ending.", show: "recap" }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "where", text: "Where? In + ablative: in a place." },
          { k: "acc", text: "Into what place? In + accusative: moving in." },
          { k: "from", text: "From where? Ā/ab, dē, ex: moving away." }
        ]
      },
      questions: [
        { id: "c22-where-1", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Fēmina", "nom", "fēmina"), IN(), T(n("urbe", "where", "urbs")), P(v("cēnat", "cēnō", "dines"), ".")],
          translation: "The woman dines <b>in the city</b>.",
          options: opts(["where", "from", "acc", "means"]), answer: "where",
          whyNot: {
            from: "Here place from which would need <i>ā</i>/<i>ab</i>, <i>dē</i> or <i>ex</i>. But the word is <i>in</i>: she stays in the city.",
            acc: "“Into the city” would be <i>in urbem</i>, accusative. <i>Urbe</i> ends in <b>-e</b>: ablative.",
            means: "Means is a tool, with <b>no</b> preposition. Here <i>in</i> stands in front of a place."
          },
          clues: [
            { say: "The little word is <b>in</b>, not <i>ā</i>/<i>ab</i>, <i>dē</i> or <i>ex</i>. Nobody leaves the city.", eliminates: "from" },
            { say: "<i>Urbe</i> ends in <b>-e</b>, the ablative. “Into the city” would need the accusative, <i>urbem</i>.", eliminates: "acc" }
          ],
          why: "Look in front: <i>in</i>. Then read the ending: <i>urbe</i> is ablative. <i>In</i> + the ablative tells <b>where</b>: the <b>ablative of place where</b>." },
        { id: "c22-where-2", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Puerī", "nom", "puer"), IN(), T(n("agrum", "acc", "ager", { tag: "after in" })), P(v("currunt", "currō", "(they) run"), ".")],
          translation: "The boys run <b>into the field</b>.",
          options: opts(["acc", "where", "from", "means"]), answer: "acc",
          whyNot: {
            where: "“In the field” would be <i>in agrō</i>, ablative. <i>Agrum</i> ends in <b>-um</b>: the boys run <b>into</b> it.",
            from: "Here place from which would need <i>ā</i>/<i>ab</i>, <i>dē</i> or <i>ex</i>. The boys run into the field, not away.",
            means: "Means is a tool, with no preposition. A field is a place, after <i>in</i>."
          },
          clues: [
            { say: "<i>Agrum</i> ends in <b>-um</b>, the accusative. “In the field” would be <i>agrō</i>.", eliminates: "where" },
            { say: "A preposition, <b>in</b>, stands in front of <i>agrum</i>. Means never has one.", eliminates: "means" }
          ],
          why: "Look in front: <i>in</i>. Then read the ending: <i>agrum</i> is <b>accusative</b>. With a verb of motion, <i>in</i> + the accusative means “into”." },
        { id: "c22-where-3", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Puerī", "nom", "puer"), EX("ex"), T(n("lūdō", "from", "lūdus")), IN(), n("urbem", "acc", "urbs", { tag: "after in" }), P(v("vēnērunt", "veniō", "(they) came"), ".")],
          translation: "The boys came <b>from school</b> into the city.",
          options: opts(["from", "where", "acc", "sep"]), answer: "from",
          whyNot: {
            where: "Place where tells where someone <b>is</b>. Here <i>ex</i> stands before <i>lūdō</i>: they <b>leave</b> the school.",
            acc: "<i>Lūdō</i> ends in <b>-ō</b>: ablative, not accusative. The accusative is <i>urbem</i>, after <i>in</i>.",
            sep: "Separation goes with freeing or lacking. <i>Vēnērunt</i>, “they came”, is <b>motion</b> from a place."
          },
          clues: [
            { say: "The little word before <i>lūdō</i> is <b>ex</b>, “out of”, not <i>in</i>.", eliminates: "where" },
            { say: "<i>Vēnērunt</i>, “they came”, is not a verb of freeing or lacking.", eliminates: "sep" }
          ],
          why: "Look in front: <i>ex</i>, with <i>vēnērunt</i>, a verb of motion. <i>Ex</i> + the ablative <i>lūdō</i> tells where from: the <b>ablative of place from which</b>." },
        { id: "c22-where-4", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Puellae", "nom", "puella"), AB("ā"), n("casā", "from", "casa"), IN(), T(n("urbem", "acc", "urbs", { tag: "after in" })), P(v("currunt", "currō", "(they) run"), ".")],
          translation: "The girls run from the house <b>into the city</b>.",
          options: opts(["acc", "where", "from", "time"]), answer: "acc",
          whyNot: {
            where: "“In the city” would be <i>in urbe</i>, ablative. <i>Urbem</i> ends in <b>-em</b>: they run <b>into</b> it.",
            from: "They run away from the house, <i>ā casā</i>. <i>Urbem</i> is where they go <b>to</b>.",
            time: "A city is not a time, like an hour or a day. It is a place, after <i>in</i>."
          },
          clues: [
            { say: "<i>Urbem</i> ends in <b>-em</b>, the accusative. “In the city” would be <i>urbe</i>.", eliminates: "where" },
            { say: "Is a city a time, like a day or an hour?", eliminates: "time" }
          ],
          why: "Read the ending after <i>in</i>: <i>urbem</i> is <b>accusative</b>. With a verb of motion, <i>in</i> + the accusative means “into”. They left <i>ā casā</i>." },
        { id: "c22-where-5", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Puella", "nom", "puella"), IN(), T(n("casā", "where", "casa")), P(v("legit", "legō", "reads"), ".")],
          translation: "The girl reads <b>in the house</b>.",
          options: opts(["where", "acc", "from", "means"]), answer: "where",
          whyNot: {
            acc: "“Into the house” would be <i>in casam</i>. <i>Casā</i> ends in a long <b>-ā</b>: ablative.",
            from: "Here place from which would need <i>ā</i>/<i>ab</i>, <i>dē</i> or <i>ex</i>. The girl stays in the house and reads.",
            means: "Means is a tool, with no preposition. A house is a place, after <i>in</i>."
          },
          clues: [
            { say: "<i>Casā</i> ends in a long <b>-ā</b>, the ablative. “Into the house” would be <i>casam</i>.", eliminates: "acc" },
            { say: "The little word is <b>in</b>, not <i>ā</i>/<i>ab</i>, <i>dē</i> or <i>ex</i>.", eliminates: "from" }
          ],
          why: "Look in front: <i>in</i>. Then read the ending: <i>casā</i>, with a long -ā, is ablative. <i>In</i> + the ablative tells where: the <b>ablative of place where</b>." },
        { id: "c22-where-6", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Poēta", "nom", "poēta"), IN(), T(n("monte", "where", "mōns")), n("carmina", "acc", "carmen"), P(v("scrībit", "scrībō", "writes"), ".")],
          translation: "The poet writes poems <b>on the mountain</b>.",
          options: opts(["where", "from", "acc", "means"]), answer: "where",
          whyNot: {
            from: "“Down from the mountain” would be <i>dē monte</i>. Here the word is <i>in</i>: the poet stays on it.",
            acc: "<i>Monte</i> ends in <b>-e</b>: ablative. The accusative is <i>carmina</i>, the poems he writes.",
            means: "Means is a tool, with no preposition. A mountain is a place, after <i>in</i>."
          },
          clues: [
            { say: "The little word is <b>in</b>, not <i>dē</i>. The poet is not coming down.", eliminates: "from" },
            { say: "A preposition, <b>in</b>, stands before <i>monte</i>. Means never has one.", eliminates: "means" }
          ],
          why: "Read the ending after <i>in</i>: <i>monte</i> is ablative. <i>In</i> + the ablative means “in” or “<b>on</b>”: “on the mountain”, the <b>ablative of place where</b>." },
        { id: "c22-where-7", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Puer", "nom", "puer"), IN(), T(n("casam", "acc", "casa", { tag: "after in" })), P(v("currit", "currō", "runs"), ".")],
          translation: "The boy runs <b>into the house</b>.",
          options: opts(["acc", "where", "from", "sep"]), answer: "acc",
          whyNot: {
            where: "“In the house” would be <i>in casā</i>, ablative. <i>Casam</i> ends in <b>-am</b>: he runs <b>into</b> it.",
            from: "Here place from which would need <i>ā</i>/<i>ab</i>, <i>dē</i> or <i>ex</i>. The boy runs into the house, not away.",
            sep: "Separation goes with freeing or lacking. Running into a house is <b>motion</b> into a place."
          },
          clues: [
            { say: "<i>Casam</i> ends in <b>-am</b>, the accusative. “In the house” would be <i>casā</i>.", eliminates: "where" },
            { say: "<i>Currit</i>, “runs”, is not a verb of freeing or lacking.", eliminates: "sep" }
          ],
          why: "Read the ending after <i>in</i>: <i>casam</i> is <b>accusative</b>. With a verb of motion, <i>in</i> + the accusative means “into”: he runs into the house." },
        { id: "c22-where-8", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [A(n("Eō", "abl", "is"), "diē"), n("diē", "time", "diēs"), n("puerī", "nom", "puer"), IN(), T(n("lūdō", "where", "lūdus")), P(v("erant", "sum", "were"), ".")],
          translation: "On that day the boys were <b>at school</b>.",
          options: opts(["where", "time", "from", "acc"]), answer: "where",
          whyNot: {
            time: "The time words are <i>Eō diē</i>, “on that day”. A school is a place, after <i>in</i>.",
            from: "Here place from which would need <i>ā</i>/<i>ab</i>, <i>dē</i> or <i>ex</i>. The boys are at school, not leaving it.",
            acc: "<i>Lūdō</i> ends in <b>-ō</b>: ablative. “Into the school” would be <i>in lūdum</i>."
          },
          clues: [
            { say: "The time is told by <i>Eō diē</i>, “on that day”. Is a school a time?", eliminates: "time" },
            { say: "<i>Lūdō</i> ends in <b>-ō</b>, the ablative. “Into the school” would be <i>lūdum</i>.", eliminates: "acc" }
          ],
          why: "Look in front: <i>in</i>, and <i>lūdō</i> is ablative. <i>In</i> + the ablative tells where: the <b>ablative of place where</b>. <i>Eō diē</i> tells when." },
        { id: "c22-where-9", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [DE("Dē"), T(n("monte", "from", "mōns")), IN(), n("agrōs", "acc", "ager", { tag: "after in" }), P(v("currunt", "currō", "(they) run"), ".")],
          translation: "They run <b>down from the mountain</b> into the fields.",
          options: opts(["from", "where", "acc", "sep"]), answer: "from",
          whyNot: {
            where: "Place where tells where someone <b>is</b>. Here <i>Dē</i>, “down from”, stands before <i>monte</i>: they leave it.",
            acc: "<i>Monte</i> ends in <b>-e</b>: ablative. The accusative is <i>agrōs</i>, after <i>in</i>.",
            sep: "Separation goes with freeing or lacking. Running down a mountain is <b>motion</b> from a place."
          },
          clues: [
            { say: "The little word before <i>monte</i> is <b>Dē</b>, “down from”, not <i>in</i>.", eliminates: "where" },
            { say: "<i>Monte</i> ends in <b>-e</b>, the ablative. The accusative would be <i>montem</i>.", eliminates: "acc" }
          ],
          why: "<i>Dē</i>, “down from”, with a verb of motion: <i>Dē monte</i> tells where from, the <b>ablative of place from which</b>." },
        { id: "c22-where-10", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Agricola", "nom", "agricola"), IN(), T(n("agrō", "where", "ager")), n("manibus", "means", "manus"), P(v("labōrat", "labōrō", "works"), ".")],
          translation: "The farmer works <b>in the field</b> with his hands.",
          options: opts(["where", "means", "from", "acc"]), answer: "where",
          whyNot: {
            means: "His tools are <i>manibus</i>, his hands, with no preposition. The field is a place, after <i>in</i>.",
            from: "Here place from which would need <i>ā</i>/<i>ab</i>, <i>dē</i> or <i>ex</i>. The farmer stays in the field.",
            acc: "<i>Agrō</i> ends in <b>-ō</b>: ablative. “Into the field” would be <i>in agrum</i>."
          },
          clues: [
            { say: "The tool is <i>manibus</i>, with no preposition. <i>Agrō</i> has <b>in</b> in front of it.", eliminates: "means" },
            { say: "<i>Agrō</i> ends in <b>-ō</b>, the ablative. “Into the field” would be <i>agrum</i>.", eliminates: "acc" }
          ],
          why: "Two ablatives: look in front. <i>Manibus</i> has no preposition: a tool. <i>In agrō</i> tells where: the <b>ablative of place where</b>." }
      ]
    },
    /* ============================ FILE 3 ============================ */
    {
      id: "c22-final", n: 3, title: "Final Files: Chapter 22",
      blurb: "Eight ablative jobs, and a fifth-declension noun in every sentence.",
      briefing: [
        { mood: "wave", say: "Last file, detective. Eight ablative jobs now, and a fifth-declension noun in every sentence." },
        { mood: "think", say: "The Midday Knitter’s tags say <i>Mediō diē</i>, “at midday”. That is an ablative of time when, and <i>diē</i> is fifth declension!" },
        { mood: "search", say: "Find the verb first: is it passive? Is someone moving, staying, or being set free? Then look in front of the ablative: <b>in</b>, <b>ā</b>, <b>ab</b>, <b>dē</b>, <b>ex</b>, <b>cum</b>, or nothing at all?", show: "recap" },
        { mood: "proud", say: "Solve these and all eight ablative jobs are yours. Let’s go!" }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "agent", text: "By whom?" },
          { k: "means", text: "By what?" },
          { k: "accomp", text: "With whom?" },
          { k: "manner", text: "How?" },
          { k: "time", text: "When?" },
          { k: "from", text: "From where?" },
          { k: "sep", text: "From what?" },
          { k: "where", text: "Where?" }
        ]
      },
      questions: [
        { id: "c22-final-1", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [A(n("Mediō", "abl", "medius"), "diē"), T(n("diē", "time", "diēs")), n("puerī", "nom", "puer"), P(v("cēnant", "cēnō", "(they) dine"), ".")],
          translation: "<b>At midday</b> the boys dine.",
          options: opts(["time", "means", "where", "manner"]), answer: "time",
          whyNot: {
            means: "Means is a <b>tool</b>. A day is not a tool: it tells <b>when</b> the boys dine.",
            where: "Place where needs a <b>place</b>, like <i>in urbe</i>. <i>Diē</i> has no preposition, and a day is a time.",
            manner: "Manner tells <b>how</b>, like “with care”. Midday tells <b>when</b>."
          },
          clues: [
            { say: "No <i>in</i> stands before <i>diē</i>, and a day is not a place.", eliminates: "where" },
            { say: "<i>Diēs</i> means “day”. Is a day a tool?", eliminates: "means" }
          ],
          why: "Ask what the phrase tells. <i>Mediō diē</i>, “at midday”, tells <b>when</b>. A time, with no preposition: the <b>ablative of time when</b>." },
        { id: "c22-final-2", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [T(n("Rēbus", "means", "rēs")), A(n("novīs", "abl", "novus"), "Rēbus"), n("puerōs", "acc", "puer"), P(v("dēlectat", "dēlectō", "(she) delights"), ".")],
          translation: "<b>With new things</b> she delights the boys.",
          options: opts(["means", "manner", "accomp", "sep"]), answer: "means",
          whyNot: {
            manner: "Manner tells <b>how</b>, like “with care”. New things are what she uses: her <b>tools</b>.",
            accomp: "Accompaniment needs <i>cum</i> and a <b>person</b>. Things are not people, and there is no <i>cum</i>.",
            sep: "Separation goes with freeing or lacking. <i>Dēlectat</i>, “delights”, is neither."
          },
          clues: [
            { say: "No <i>cum</i>, and things are not people. Nobody keeps her company.", eliminates: "accomp" },
            { say: "<i>Dēlectat</i>, “delights”, is not a verb of freeing or lacking.", eliminates: "sep" }
          ],
          why: "Ask what the new things are: something she uses, a <b>tool</b>. A tool with no preposition is the <b>ablative of means</b>: <i>Rēbus</i>, “with things”." },
        { id: "c22-final-3", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [A(n("Magnā", "abl", "magnus"), "spē"), CUM(), T(n("spē", "manner", "spēs")), n("diem", "acc", "diēs"), P(v("exspectant", "exspectō", "(they) wait for"), ".")],
          translation: "They wait for the day <b>with great hope</b>.",
          options: opts(["manner", "means", "accomp", "time"]), answer: "manner",
          whyNot: {
            means: "Means has <b>no</b> preposition, and here <i>cum</i> stands before <i>spē</i>.",
            accomp: "Accompaniment is <i>cum</i> + a <b>person</b>. Hope is not a person: it tells <b>how</b> they wait.",
            time: "The day is what they wait for, <i>diem</i>. <i>Spē</i> tells <b>how</b> they wait, not when."
          },
          clues: [
            { say: "There is a <b>cum</b>, so it cannot be means: means never has one.", eliminates: "means" },
            { say: "<i>Cum</i> + a person would be a companion. Is hope a person?", eliminates: "accomp" }
          ],
          why: "Look in front: <i>cum</i>. Is hope a person? No: <i>Magnā cum spē</i> tells <b>how</b> they wait. <i>Cum</i> with a way is the <b>ablative of manner</b>." },
        { id: "c22-final-4", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Puer", "nom", "puer"), T(n("spē", "sep", "spēs")), NON(), P(v("caret", "careō", "lacks, is without"), ".")],
          translation: "The boy is not <b>without hope</b>.",
          options: opts(["sep", "means", "manner", "from"]), answer: "sep",
          whyNot: {
            means: "Hope is not a tool here. <i>Careō</i>, “lack, be without”, takes the ablative of separation.",
            manner: "Manner tells <b>how</b> someone does something, often with <i>cum</i>. Here no <i>cum</i>, no adjective.",
            from: "Here place from which would need a <b>place</b> and <i>ā</i>/<i>ab</i>, <i>dē</i> or <i>ex</i>. Hope is not a place."
          },
          clues: [
            { say: "No <i>ā</i>/<i>ab</i>, <i>dē</i> or <i>ex</i>, and hope is not a place.", eliminates: "from" },
            { say: "There is no <i>cum</i>, and no adjective goes with <i>spē</i>: it is not a way of doing something.", eliminates: "manner" }
          ],
          why: "<i>Careō</i>, “lack, be without”: without what? Without hope, a <b>thing</b>, so no preposition. <b>Spē</b> is the <b>ablative of separation</b>." },
        { id: "c22-final-5", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [AB("Ab"), T(n("amīcīs", "agent", "amīcus")), S(n("fidēs", "nom", "fidēs")), P(pv("servātur", "servō", "is kept"), ".")],
          translation: "Faith is kept <b>by friends</b>.",
          options: opts(["agent", "accomp", "means", "from"]), answer: "agent",
          whyNot: {
            accomp: "Accompaniment needs <i>cum</i>. Here the word is <i>Ab</i>, and the verb is passive.",
            means: "Means is a <b>thing</b>, with no preposition. Friends are people, after <i>Ab</i>.",
            from: "Place from which is a <b>place</b> someone leaves. Friends are people, and nobody moves."
          },
          clues: [
            { say: "The little word is <b>Ab</b>, not <i>cum</i>. Nobody keeps anyone company here.", eliminates: "accomp" },
            { say: "Friends are <b>people</b>, not a place, and nobody moves away from them.", eliminates: "from" }
          ],
          why: "Find the verb: <i>servātur</i>, “is kept”, is passive. <i>Ā</i> or <i>ab</i> + a person with a passive verb says who does it: the <b>ablative of personal agent</b>." },
        { id: "c22-final-6", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [CUM("Cum"), T(n("sorōre", "accomp", "soror")), n("diem", "acc", "diēs"), P(v("exspectō", "exspectō", "I wait for"), ".")],
          translation: "I wait for the day <b>with my sister</b>.",
          options: opts(["accomp", "manner", "agent", "where"]), answer: "accomp",
          whyNot: {
            manner: "Manner is <i>cum</i> + a <b>way</b>, like care or hope. A sister is a person who waits with me.",
            agent: "An agent needs a <b>passive</b> verb and <i>ā</i> or <i>ab</i>. <i>Exspectō</i> is active.",
            where: "Place where needs a <b>place</b>, like <i>in urbe</i>. A sister is a person, after <i>Cum</i>."
          },
          clues: [
            { say: "<i>Exspectō</i>, “I wait for”, is active. No passive verb, no agent.", eliminates: "agent" },
            { say: "The little word is <b>Cum</b>, not <i>in</i>. And a sister is not a place.", eliminates: "where" }
          ],
          why: "<i>Cum</i> + a person: with whom do I wait? With my sister: the <b>ablative of accompaniment</b>." },
        { id: "c22-final-7", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [A(n("Eō", "abl", "is"), "diē"), n("diē", "time", "diēs"), EX("ex"), T(n("urbe", "from", "urbs")), P(v("discessērunt", "discēdō", "(they) went away"), ".")],
          translation: "On that day they went away <b>from the city</b>.",
          options: opts(["from", "where", "time", "sep"]), answer: "from",
          whyNot: {
            where: "Place where tells where someone <b>is</b>. Here <i>ex</i>, “out of”, stands before <i>urbe</i>: they <b>leave</b>.",
            time: "The time is <i>Eō diē</i>, “on that day”. A city is a place, after <i>ex</i>.",
            sep: "Separation goes with freeing or lacking. Going away is <b>motion</b> from a place."
          },
          clues: [
            { say: "The little word before <i>urbe</i> is <b>ex</b>, not <i>in</i>.", eliminates: "where" },
            { say: "<i>Discessērunt</i>, “they went away”, is not a verb of freeing or lacking.", eliminates: "sep" }
          ],
          why: "Find the verb: <i>discessērunt</i>, “they went away”, is motion. <i>Ex</i> + the ablative <i>urbe</i> tells where from: the <b>ablative of place from which</b>." },
        { id: "c22-final-8", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [A(n("Multās", "acc", "multus"), "rēs"), n("rēs", "acc", "rēs"), IN(), T(n("casā", "where", "casa")), P(v("invēnit", "inveniō", "(she) found"), ".")],
          translation: "She found many things <b>in the house</b>.",
          options: opts(["where", "from", "means", "time"]), answer: "where",
          whyNot: {
            from: "Here place from which would need <i>ā</i>/<i>ab</i>, <i>dē</i> or <i>ex</i>. She finds the things in the house.",
            means: "Means is a tool, with no preposition. A house is a place, after <i>in</i>.",
            time: "A house is not a time, like a day or an hour. It is a place."
          },
          clues: [
            { say: "A preposition, <b>in</b>, stands before <i>casā</i>. Means never has one.", eliminates: "means" },
            { say: "Is a house a time, like a day or an hour?", eliminates: "time" }
          ],
          why: "Look in front: <i>in</i>. Then read the ending: <i>casā</i> is ablative. <i>In</i> + the ablative tells where: the <b>ablative of place where</b>." },
        { id: "c22-final-9", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [A(n("Paucīs", "abl", "paucī"), "diēbus"), T(n("diēbus", "time", "diēs")), n("librum", "acc", "liber"), P(v("scrīpsit", "scrībō", "(he) wrote"), ".")],
          translation: "<b>Within a few days</b> he wrote a book.",
          options: opts(["time", "means", "manner", "where"]), answer: "time",
          whyNot: {
            means: "Means is a <b>tool</b>. Days are not a tool: they tell <b>within what time</b>.",
            manner: "Manner is a <b>way</b> of doing something, like care. <i>Paucīs diēbus</i> tells <b>within what time</b>.",
            where: "Place where needs a <b>place</b>, like <i>in urbe</i>. Days are a time, with no preposition."
          },
          clues: [
            { say: "No <i>in</i> stands before <i>diēbus</i>, and days are not a place.", eliminates: "where" },
            { say: "<i>Diēs</i> means “day”. Is a day a tool?", eliminates: "means" }
          ],
          why: "<i>Paucīs diēbus</i>, “within a few days”, is a <b>time</b> phrase with no preposition: the <b>ablative of time within which</b>." },
        { id: "c22-final-10", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Spēs", "nom", "spēs"), A(n("nova", "nom", "novus"), "Spēs"), n("cīvēs", "acc", "cīvis"), T(n("metū", "sep", "metus")), P(v("līberat", "līberō", "frees"), ".")],
          translation: "New hope frees the citizens <b>from fear</b>.",
          options: opts(["sep", "means", "from", "agent"]), answer: "sep",
          whyNot: {
            means: "Fear is not a tool: the citizens are freed <b>from</b> it. <i>Līberat</i> takes separation.",
            from: "Here place from which would need a <b>place</b> and a preposition. Fear is not a place.",
            agent: "An agent needs a passive verb and <i>ā</i> or <i>ab</i>. <i>Līberat</i> is active."
          },
          clues: [
            { say: "<i>Līberat</i>, “frees”, is active, and there is no <i>ā</i> or <i>ab</i>.", eliminates: "agent" },
            { say: "Fear is not a place, and no <i>ā</i>/<i>ab</i>, <i>dē</i> or <i>ex</i> stands in front of it.", eliminates: "from" }
          ],
          why: "<i>Līberat</i> is a verb of <b>freeing</b>. From what? From fear, a <b>thing</b>, with no preposition: the <b>ablative of separation</b>." }
      ]
    }
  ];

  /* ------------------------------------------------------------------ export */
  (root.CD_UNITS = root.CD_UNITS || {})["22"] = {
    chapter: 22, grade: 8,
    title: "Fifth declension; ablative of place where",
    bookTitle: "Fifth Declension; Ablative of Place Where and Summary of Ablative Uses",
    jobs: JOBS,
    method: METHOD,
    charts: CHARTS,
    wordList: WORDS,
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
