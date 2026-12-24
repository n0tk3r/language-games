/*!
 * Case Detective: the case files of Wheelock's chapter 22 (8th grade, Latin II), unit "22" (2.25).
 *
 * This file is DATA ONLY. It sets window.CD_UNITS["22"] and has no other effect. The game loads it when an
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
 * CD_UNITS["22"] = {
 *   chapter: 22, grade: 8, title, bookTitle,     // bookTitle: Wheelock's own chapter title
 *   jobs:     two jobs of the ablative (of: "abl"): place where (where) and the ablative after a number (number).
 *             The files also use the jobs of chapters 18 (agent, means, manner, accomp, time) and 20 (from, sep);
 *             a casebook that holds chapter 22 holds those chapters as well.
 *   method:   [{ title, text }] x3,
 *   wordList: { intro, groups: [{ title, items: [{ la, note?, en }] }] },
 *   files: [
 *     c22-fifth      1  the fifth declension: rēs, reī, f.
 *     c22-days       2  diēs, diēī, masculine: an adjective agrees with it; time when; medius
 *     c22-hope       3  spēs, fidēs and rēs pūblica, whose two words both change
 *     c22-like       4  the fifth declension against the third and the others
 *     c22-where      5  the ablative of place where: in, sub; the accusative of motion; ultrā; medius
 *     c22-jobs       6  the ablative's nine jobs side by side
 *     c22-words      7  the chapter's words
 *     c22-final      8  the chapter mixed
 *   ]
 * }
 * No charts of its own: the fifth declension is the Notebook chart c22-res-dies, the ablative's jobs the Notebook
 * chart c22-ablatives. No chart question (a noun's forms are asked by name).
 *
 * Words: chapters 1 to 22 of the vocabulary file only. Every lemma is a headword of that file letter for letter.
 * Every Latin card and every Latin word of a text is a real form of a word of chapters 1 to 22, macrons as the
 * book prints them. spēs and fidēs in the singular only.
 * Option keys. A Latin card's key is its form, or the words it shows (latin: true). A case card is keyed by its
 * case (its label names case and number: "Genitive singular"); a job card by its job key.
 * Word: { w, r, lemma, g, t?, after?, tag? } as in data.js; r is its case, or its job key where the job is the
 * point. A preposition has r: null. Tags: "subject" (the subject of a passive verb), "passive", "after in" (the
 * accusative of motion), "after ultrā", "describes X".
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* lemma (the headword of the vocabulary file) -> a short meaning; it never gives the job away. One English for one
     word in a sentence: rēs "thing" (or "matter", "affair", given where the sentence asks), fidēs "trust" (or "loyalty",
     "promise"), rēs pūblica "state" (or "republic") */
  var LEX = {
    "rēs": "thing, matter, affair", "diēs": "day", "spēs": "hope", "fidēs": "trust, loyalty, promise", "rēs pūblica": "state, republic",
    "ferrum": "iron, sword", "ignis": "fire", "modus": "way, manner; limit",
    "aequus": "level, calm, just", "fēlīx": "lucky, happy", "incertus": "uncertain", "Latīnus": "Latin", "medius": "middle, the middle of",
    "ager": "field", "agricola": "farmer", "amīcitia": "friendship", "amīcus": "friend", "animal": "animal", "animus": "mind, spirit",
    "annus": "year", "adulēscēns": "young man", "aqua": "water", "auctor": "author", "bonus": "good", "brevis": "short", "carmen": "song, poem",
    "casa": "cottage, house", "causa": "reason, cause", "certus": "sure, certain", "cīvis": "citizen", "cīvitās": "state",
    "cōnsilium": "plan", "cōnsul": "consul", "discipulus": "student", "duo": "two", "facilis": "easy", "fāma": "fame, rumor", "fēmina": "woman", "fīlius": "son",
    "fīnis": "end, limit", "flūmen": "river", "frāter": "brother", "Graecia": "Greece", "hūmānus": "human", "is": "this, that; he, she, it",
    "iūdex": "judge", "liber": "book", "līber": "free", "littera": "letter", "locus": "place", "longus": "long", "magister": "teacher",
    "magnus": "big, great", "manus": "hand", "mare": "sea", "māter": "mother", "medicus": "doctor", "memoria": "memory", "metus": "fear",
    "mōns": "mountain", "morbus": "illness", "multus": "much, many", "nauta": "sailor", "nāvis": "ship", "nōmen": "name", "ego": "I",
    "noster": "our", "novus": "new, strange", "patria": "country, fatherland", "numerus": "number", "omnis": "every, all", "parvus": "small", "pater": "father",
    "paucī": "few, a few", "poēta": "poet", "populus": "the people, a people", "prīmus": "first", "prīncipium": "beginning",
    "puella": "girl", "puer": "boy", "rēx": "king", "salūs": "health, safety", "senātus": "senate", "senex": "old man", "scrīptor": "writer, author", "signum": "sign, signal", "soror": "sister",
    "studium": "eagerness, zeal", "terra": "earth, land", "tertius": "third", "trēs": "three", "tyrannus": "tyrant", "ūnus": "one",
    "urbs": "city", "verbum": "word", "vir": "man", "virtūs": "courage, virtue"
  };

  function ext(o, extra) { if (extra) { for (var k in extra) { o[k] = extra[k]; } } return o; }
  /** noun, adjective or pronoun */
  function n(form, role, lemma, extra) { return ext({ w: form, r: role, lemma: lemma, g: LEX[lemma] }, extra); }
  /** verb, with the meaning of this exact form */
  function v(form, lemma, gloss, extra) { return ext({ w: form, r: "verb", lemma: lemma, g: gloss }, extra); }
  /** a passive verb of the present system: its label says so */
  function pv(form, lemma, gloss) { return v(form, lemma, gloss, { tag: "passive" }); }
  /** a little word with no job of its own: a preposition, an adverb, nōn */
  function x(form, lemma, gloss) { return { w: form, r: null, lemma: lemma, g: gloss }; }
  function AB(form) { return x(form, "ā / ab", "from, away from; by"); }
  function EX(form) { return x(form, "ex", "out of, from; of (after a number)"); }   /* the vocabulary file's "ex (or) ē": lemma "ex" */
  function DE(form) { return x(form, "dē", "down from, from; about; of (after a number)"); }
  function CUM(form) { return x(form || "cum", "cum", "with"); }
  function IN(form, gloss) { return x(form || "in", "in", gloss || "in, on; into"); }
  function SUB(form) { return x(form || "sub", "sub", "under"); }
  function ULTRA(form) { return x(form || "ultrā", "ultrā", "beyond"); }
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
  /* place where: key, name, abbreviation and question as version 1 had them; sub beside in. number: chapter 15's
     ablative after a number, which had no job card before */
  var JOBS = {
    where: { key: "where", name: "Ablative of place where", abbr: "Abl. place where", question: "Where?",
             job: "the place where someone or something is, or where something happens (in or sub + the ablative)", tag: "where",
             hook: "<b>In</b> or <b>sub</b> + the ablative tells <b>where</b>: <i>in patriā</i>, “in the fatherland”; <i>sub caelō</i>, “under the sky”. With the accusative someone moves there: <i>in patriam</i>, “<b>into</b> the fatherland”.", of: "abl" },
    number: { key: "number", name: "Ablative after a number", abbr: "Abl. number", question: "One of whom? Of what?",
              job: "the group that a number is counted out of (ex or dē + the ablative)", tag: "of what group",
              hook: "After a number, “of” is <i>ex</i> or <i>dē</i>: <i>ūnus ex puerīs</i>, “one of the boys”. <i>Mīlia</i>, “thousands”, takes the genitive.", of: "abl" }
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

  /* ---------------------------------------------------------------- options */
  /* the accusative after in or sub, as a job question's card (version 1's "Into what place?", now for sub too) */
  var CASE_OPTS = {
    acc: { label: "Accusative", sub: "Moving to what place?" }
  };
  function opts(keys) {
    return keys.map(function (k) { var j = JOBS[k] || EARLIER[k]; return j ? { k: k, label: j.name, sub: j.question } : { k: k, label: CASE_OPTS[k].label, sub: CASE_OPTS[k].sub }; });
  }
  function forms(list) { return list.map(function (f) { return { k: f, label: f, latin: true }; }); }
  /* a case and number in plain words, keyed by the case: [key, label] (js/units/ch14.js's meanings()) */
  function meanings(list) { return list.map(function (p) { return { k: p[0], label: p[1] }; }); }
  var CASE_PROMPT = "What case is the highlighted word?";
  var JOB_PROMPT = "What job does the highlighted word do?";
  var GAP_PROMPT = " Which form fills the gap?";

  /* ------------------------------------------------------------------ files */
  var FILES = [
    /* ============================ FILE 1 ============================ */
    {
      id: "c22-fifth", n: 1, title: "The E Declension: rēs", notebook: "c22-res-dies",
      blurb: "One ending, -ēs, and three jobs.",
      briefing: [
        { mood: "wave",
          say: "The last declension, Detective! The <b>fifth</b>: <i>rēs, reī</i>, f., “thing, matter, affair”. Every ending holds an <b>e</b>." },
        { mood: "point",
          say: "<b>-ēs</b> has three jobs: the subject form of one, <i>spēs</i>, “the hope”, and the subject AND object form of several. Ask the verb and the adjective." },
        { mood: "think", show: "recap",
          say: "<b>-eī</b> is “of” and “to / for” one: one form, two jobs. On these nouns a long <b>-ē</b> alone is “with / by”, and it stands after <i>dē</i> or <i>in</i>." },
        { mood: "point", point: "notebook", chart: "c22-res-dies",
          say: "The chart of <i>rēs</i> is in your <b>Notebook</b>, beside <i>diēs</i>, “day” (file 2). <b>-ēbus</b> is the dative AND the ablative plural." },
        { mood: "search",
          say: "Let’s look at each form of <i>rēs</i>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "spēs “the hope” (subject)" },
          { k: "gen", text: "speī “of the hope”, “to / for the hope”" },
          { k: "acc", text: "spem “the hope” (object)" },
          { k: "abl", text: "spē “with / by the hope”" },
          { k: "gen", text: "-ērum “of”; -ēbus “to / for”, “with / by”" }
        ]
      },
      questions: [
        { id: "c22-fifth-1", type: "choice", shuffle: true, gap: true,
          prompt: "How do you say “the name <u>of the thing</u>”?",
          words: [n("nōmen", "nom", "nōmen"), T(n("reī", "gen", "rēs"))],
          translation: "the name <b>of the thing</b>",
          options: forms(["reī", "rem", "rē", "rērum"]), answer: "reī",
          whyNot: {
            "rem": "<i>Rem</i> ends in <b>-em</b>: the object form of one. No verb here takes an object.",
            "rē": "<i>Rē</i> ends in a lone long <b>-ē</b>: the ablative, “with / by the thing”.",
            "rērum": "<i>Rērum</i> ends in <b>-ērum</b>: “of the things”, several. The English says one thing."
          },
          clues: [
            { say: "No verb here takes an object: not the <b>-em</b> form.", eliminates: "rem" },
            { say: "“Of the thing”: one thing, not several.", eliminates: "rērum" }
          ],
          why: "“Of the thing” is the genitive: <i>rēs, <b>reī</b></i>. An entry in <b>-ēs, -eī</b> tells you that a noun is fifth declension." },
        { id: "c22-fifth-2", type: "choice", shuffle: true,
          prompt: "Which form of <i>rēs</i> is the accusative singular?",
          options: forms(["rem", "rē", "rērum", "rēbus"]), answer: "rem",
          whyNot: {
            "rē": "<i>Rē</i> has no <b>-m</b>: it is the ablative singular.",
            "rērum": "<i>Rērum</i> has an <b>m</b> too, but it is the genitive plural: “of the things”.",
            "rēbus": "<i>Rēbus</i> is the dative or the ablative plural."
          },
          clues: [
            { say: "<b>-ēbus</b> is “to / for” or “with / by” several.", eliminates: "rēbus" },
            { say: "“Of” is not the job of an object: no <b>-um</b>.", eliminates: "rērum" }
          ],
          why: "<b>Rem</b> ends in <b>-m</b>, as <i>puellam</i> and <i>urbem</i> do: the object form of one. The <i>e</i> is short before <b>-m</b>." },
        { id: "c22-fifth-3", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [T(n("Rēs", "nom", "rēs")), A(n("facilis", "nom", "facilis"), "Rēs"), P(v("est", "sum", "is"), ".")],
          translation: "<b>The matter</b> is easy.",
          options: meanings([["nom", "Nominative singular"], ["acc", "Accusative plural"], ["gen", "Genitive singular"], ["abl", "Ablative singular"]]), answer: "nom",
          whyNot: {
            acc: "<i>Est</i> takes no object. As an object <i>rēs</i> would be several: “the matters”.",
            gen: "“Of the matter” is <i>reī</i>.",
            abl: "The ablative singular is <i>rē</i>, with no s."
          },
          clues: [
            { say: "<i>Est</i> never takes an object.", eliminates: "acc" },
            { say: "“Of the matter” ends in <b>-eī</b>.", eliminates: "gen" }
          ],
          why: "<i>Est</i> is singular, so <i>rēs</i> is one matter: the subject, <b>nominative singular</b>. With <i>sunt</i> it would be “the matters”." },
        { id: "c22-fifth-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher shows <u>the thing</u> well.”" + GAP_PROMPT,
          words: [n("Magister", "nom", "magister"), T(n("rem", "acc", "rēs")), x("bene", "bene", "well"), P(v("dēmōnstrat", "dēmōnstrō", "shows"), ".")],
          translation: "The teacher shows <b>the thing</b> well.",
          options: forms(["rem", "rēs", "reī", "rē"]), answer: "rem",
          whyNot: {
            "rēs": "As an object <i>rēs</i> is “the things”, several. The teacher shows one.",
            "reī": "<i>Reī</i> is “of the thing” or “to / for the thing”.",
            "rē": "<i>Rē</i> is the ablative, “with / by the thing”. The <b>-m</b> of the object is missing."
          },
          clues: [
            { say: "What does the teacher show? One thing: not the plural.", eliminates: "rēs" },
            { say: "No “of” and no “to” in the English.", eliminates: "reī" }
          ],
          why: "The teacher does the showing; the thing is shown: the direct object, <b>rem</b>. Like <i>urbem</i>, it ends in <b>-em</b>." },
        { id: "c22-fifth-5", type: "choice", shuffle: true, gap: true,
          prompt: "“We prepare a place <u>for the thing</u>.”" + GAP_PROMPT,
          words: [n("Locum", "acc", "locus"), T(n("reī", "dat", "rēs")), P(v("parāmus", "parō", "we prepare"), ".")],
          translation: "We prepare a place <b>for the thing</b>.",
          options: forms(["reī", "rē", "rem", "rēbus"]), answer: "reī",
          whyNot: {
            "rē": "<i>Rē</i> is the ablative: “with / by the thing”, not “for” it.",
            "rem": "<i>Rem</i> is an object. We prepare a <b>place</b>: <i>locum</i> is the object here.",
            "rēbus": "<i>Rēbus</i> is “for the <b>things</b>”, several."
          },
          clues: [
            { say: "The object is here already: <i>locum</i>.", eliminates: "rem" },
            { say: "One thing, not several.", eliminates: "rēbus" }
          ],
          why: "“For the thing” is the dative: <b>reī</b>. The genitive has the same letters; here nobody owns anything, and something is <b>for</b> the thing." },
        { id: "c22-fifth-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The senate thinks about <u>the affair</u>.”" + GAP_PROMPT,
          words: [n("Senātus", "nom", "senātus"), DE("dē"), T(n("rē", "abl", "rēs", { tag: "after dē" })), P(v("cōgitat", "cōgitō", "thinks"), ".")],
          translation: "The senate thinks <b>about the affair</b>.",
          options: forms(["rē", "rem", "reī", "rēbus"]), answer: "rē",
          whyNot: {
            "rem": "<i>Rem</i> is the accusative. <i>Dē</i> takes the ablative, never the accusative.",
            "reī": "<i>Reī</i> is the genitive or the dative. Neither stands after <i>dē</i>.",
            "rēbus": "<i>Dē rēbus</i> is “about the affair<b>s</b>”, several."
          },
          clues: [
            { say: "<i>Dē</i> takes the ablative: no <b>-m</b> here.", eliminates: "rem" },
            { say: "One affair, not several.", eliminates: "rēbus" }
          ],
          why: "<i>Dē</i> takes the ablative, and the ablative singular of <i>rēs</i> is <b>rē</b>: a long <b>-ē</b> with nothing after it." },
        { id: "c22-fifth-7", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [T(n("Rēs", "nom", "rēs")), A(n("novae", "nom", "novus"), "Rēs"), n("senem", "acc", "senex"), P(v("terrent", "terreō", "frighten"), ".")],
          translation: "<b>New things</b> frighten the old man.",
          options: meanings([["nom", "Nominative plural"], ["acc", "Accusative plural"], ["gen", "Genitive singular"], ["dat", "Dative singular"]]), answer: "nom",
          whyNot: {
            acc: "The object is here already: <i>senem</i>, the old man. And “new” as an object would be <i>novās</i>.",
            gen: "“Of the new thing” would be <i>reī novae</i>.",
            dat: "“To the new thing” would be <i>reī novae</i>."
          },
          clues: [
            { say: "Who is frightened? <i>Senem</i> is the object.", eliminates: "acc" },
            { say: "“Of the thing” ends in <b>-eī</b>.", eliminates: "gen" }
          ],
          why: "<i>Terrent</i> is plural and <i>senem</i> is its object, so <i>rēs novae</i> does the frightening: <b>nominative plural</b>." },
        { id: "c22-fifth-8", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Puella", "nom", "puella"), T(n("rēs", "acc", "rēs")), A(n("parvās", "acc", "parvus"), "rēs"), P(v("amat", "amō", "loves"), ".")],
          translation: "The girl loves <b>small things</b>.",
          options: meanings([["acc", "Accusative plural"], ["nom", "Nominative singular"], ["gen", "Genitive singular"], ["dat", "Dative plural"]]), answer: "acc",
          whyNot: {
            nom: "The subject is <i>puella</i>. And “a small thing” would be <i>rēs parva</i>.",
            gen: "“Of a small thing” is <i>reī parvae</i>.",
            dat: "“To / for small things” is <i>rēbus parvīs</i>."
          },
          clues: [
            { say: "The girl is the subject.", eliminates: "nom" },
            { say: "“To / for things” ends in <b>-ēbus</b>.", eliminates: "dat" }
          ],
          why: "What does the girl love? <i>Rēs parvās</i>: the direct object, <b>accusative plural</b>. <i>Parvās</i> shows it: it can only be an object form." },
        { id: "c22-fifth-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The number <u>of the things</u> is great.”" + GAP_PROMPT,
          words: [n("Numerus", "nom", "numerus"), T(n("rērum", "gen", "rēs")), A(n("magnus", "nom", "magnus"), "Numerus"), P(v("est", "sum", "is"), ".")],
          translation: "The number <b>of the things</b> is great.",
          options: forms(["rērum", "reī", "rem", "rēbus"]), answer: "rērum",
          whyNot: {
            "reī": "<i>Reī</i> is “of the thing”: one. A number counts several.",
            "rem": "<i>Rem</i> is the object form of one. <i>Est</i> takes no object.",
            "rēbus": "<i>Rēbus</i> is “to / for the things” or “with / by the things”, not “of” them."
          },
          clues: [
            { say: "<i>Est</i> takes no object.", eliminates: "rem" },
            { say: "“Of the things”: several.", eliminates: "reī" }
          ],
          why: "“Of the things” is the genitive plural: <b>rērum</b>. Every declension’s ends in <b>-um</b>; the fifth has <b>-ērum</b>, as the first has <b>-ārum</b>." },
        { id: "c22-fifth-10", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Poēta", "nom", "poēta"), T(n("rēbus", "dat", "rēs")), n("nōmina", "acc", "nōmen"), P(v("dat", "dō", "gives"), ".")],
          translation: "The poet gives names <b>to the things</b>.",
          options: meanings([["dat", "Dative plural"], ["abl", "Ablative plural"], ["acc", "Accusative plural"], ["gen", "Genitive plural"]]), answer: "dat",
          whyNot: {
            abl: "The form could be, but the English says “to”: the things receive something.",
            acc: "The object is <i>nōmina</i>, the names. “The things” as an object is <i>rēs</i>.",
            gen: "“Of the things” is <i>rērum</i>."
          },
          clues: [
            { say: "What does the poet give? <i>Nōmina</i>: the object.", eliminates: "acc" },
            { say: "“Of the things” ends in <b>-ērum</b>.", eliminates: "gen" }
          ],
          why: "The names are given <b>to</b> the things: the <b>dative plural</b>. The ablative plural has the same letters, as in every declension." },
        { id: "c22-fifth-11", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Māter", "nom", "māter"), DE("dē"), T(n("rēbus", "abl", "rēs", { tag: "after dē" })), A(n("hūmānīs", "abl", "hūmānus"), "rēbus"), P(v("scrībit", "scrībō", "writes"), ".")],
          translation: "The mother writes <b>about human affairs</b>.",
          options: meanings([["abl", "Ablative plural"], ["dat", "Dative plural"], ["acc", "Accusative plural"], ["nom", "Nominative plural"]]), answer: "abl",
          whyNot: {
            dat: "The form could be, but <i>dē</i> stands before it, and <i>dē</i> never takes the dative.",
            acc: "The accusative plural is <i>rēs</i>, and <i>dē</i> does not take it.",
            nom: "The mother is the subject. “The affairs” as a subject is <i>rēs</i>."
          },
          clues: [
            { say: "The mother does the writing.", eliminates: "nom" },
            { say: "<i>Dē</i> never takes the dative.", eliminates: "dat" }
          ],
          why: "<i>Dē</i>, “about”, takes the ablative: <i>dē rēbus</i>, <b>ablative plural</b>. The preposition tells it from the dative." },
        { id: "c22-fifth-12", type: "choice", shuffle: true,
          prompt: "What does <i>Rēs gravēs nōs movent</i> mean?",
          options: [
            { k: "pres.3p", label: "Serious matters move us." },
            { k: "pres.3s", label: "A serious matter moves us." },
            { k: "pres.1p", label: "We move serious matters." },
            { k: "pres.3p/moveo", label: "They move our serious matters." }
          ], answer: "pres.3p",
          whyNot: {
            "pres.3s": "One serious matter would be <i>rēs gravis</i>, with the verb <i>movet</i>.",
            "pres.1p": "“We move” is <i>movēmus</i>. <i>Movent</i> has <b>-nt</b>: they do it.",
            "pres.3p/moveo": "“Our” would be <i>nostrās</i>. <i>Nōs</i> is “we” or “us”."
          },
          clues: [
            { say: "Look at the verb: <b>-nt</b> is not “we”.", eliminates: "pres.1p" },
            { say: "<i>Nōs</i> is “we” or “us”, not “our”.", eliminates: "pres.3p/moveo" }
          ],
          why: "<i>Movent</i> and <i>gravēs</i> are plural, so <i>rēs</i> is “matters”. They do the moving; <i>nōs</i>, “us”, is the object." },
        { id: "c22-fifth-13", type: "choice", shuffle: true, gap: true,
          prompt: "“The things are <u>certain</u>.”" + GAP_PROMPT,
          words: [n("Rēs", "nom", "rēs"), T(A(n("certae", "nom", "certus"), "Rēs")), P(v("sunt", "sum", "are"), ".")],
          translation: "The things are <b>certain</b>.",
          options: forms(["certae", "certa", "certī", "certās"]), answer: "certae",
          whyNot: {
            "certa": "<i>Certa</i> is feminine singular, or neuter plural. <i>Rēs sunt</i>: feminine plural.",
            "certī": "<i>Certī</i> is masculine plural here. <i>Rēs</i> is feminine.",
            "certās": "<i>Certās</i> is an object form. <i>Sunt</i> takes no object."
          },
          clues: [
            { say: "<i>Sunt</i> takes no object.", eliminates: "certās" },
            { say: "<i>Rēs, reī</i> is feminine.", eliminates: "certī" }
          ],
          why: "<i>Rēs</i> is feminine, and <i>sunt</i> says plural: <b>certae</b>. The adjective often tells you what <i>rēs</i> hides." },
        { id: "c22-fifth-14", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Causam", "acc", "causa"), T(n("reī", "gen", "rēs")), P(v("scīmus", "sciō", "we know"), ".")],
          translation: "We know the cause <b>of the affair</b>.",
          options: meanings([["gen", "Genitive singular"], ["dat", "Dative singular"], ["nom", "Nominative plural"], ["abl", "Ablative singular"]]), answer: "gen",
          whyNot: {
            dat: "The form could be, but the English says “of the affair”: whose cause?",
            nom: "The subject is “we”, in <i>scīmus</i>. The nominative plural is <i>rēs</i>.",
            abl: "The ablative singular is <i>rē</i>, with no i."
          },
          clues: [
            { say: "The subject is in the verb: “we”.", eliminates: "nom" },
            { say: "The ablative has no i: <i>rē</i>.", eliminates: "abl" }
          ],
          why: "<i>Reī</i> goes with <i>causam</i>: the cause <b>of the affair</b>, <b>genitive singular</b>. The dative has the same letters: “to / for the affair”." }
      ] },
    /* ============================ FILE 2 ============================ */
    {
      id: "c22-days", n: 2, title: "Long Days: diēs Is Masculine", notebook: "c22-res-dies",
      blurb: "A good day is bonus, not bona.",
      briefing: [
        { mood: "wave",
          say: "<i>Diēs</i>, “day”, goes like <i>rēs</i>, with one surprise: it is <b>masculine</b>. A good day is <i>diēs bonus</i>, a good hope <i>spēs bona</i>." },
        { mood: "point",
          say: "In its <b>-ēī</b> the <b>e</b> is long, because a vowel stands before it. After a consonant it is short: <i>speī</i>, “of the hope”." },
        { mood: "think", show: "recap",
          say: "A bare ablative of a time word says <b>when</b>: <i>eō annō</i>, “in that year”. <i>Medius</i> is “the middle of”: <i>mediam urbem</i>, “the middle of the city”." },
        { mood: "point", point: "notebook", chart: "c22-res-dies",
          say: "<i>Diēs</i> is the second column of the chart in your <b>Notebook</b>." },
        { mood: "search",
          say: "Watch the adjectives, Detective: they show the gender." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "diēs bonus “a good day”: masculine" },
          { k: "nom", text: "spēs bona “a good hope”: feminine" },
          { k: "abl", text: "eō annō “in that year”: when" },
          { k: "acc", text: "mediam urbem “the middle of the city”" }
        ]
      },
      questions: [
        { id: "c22-days-1", type: "choice", shuffle: true, gap: true,
          prompt: "How do you say “the end <u>of the day</u>”?",
          words: [n("fīnis", "nom", "fīnis"), T(n("diēī", "gen", "diēs"))],
          translation: "the end <b>of the day</b>",
          options: forms(["diēī", "diem", "diē", "diērum"]), answer: "diēī",
          whyNot: {
            "diem": "<i>Diem</i> is the object form of one. No verb here takes an object.",
            "diē": "<i>Diē</i> is the ablative: “on the day”, not “of” it.",
            "diērum": "<i>Diērum</i> is “of the days”, several. The English says one day."
          },
          clues: [
            { say: "No verb here takes an object.", eliminates: "diem" },
            { say: "One day, not several.", eliminates: "diērum" }
          ],
          why: "“Of the day” is the genitive singular: <i>diēs, <b>diēī</b></i>. Say three syllables: <i>di-ē-ī</i>. Its middle <i>e</i> is long." },
        { id: "c22-days-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The day is <u>long</u>.”" + GAP_PROMPT,
          words: [n("Diēs", "nom", "diēs"), T(A(n("longus", "nom", "longus"), "Diēs")), P(v("est", "sum", "is"), ".")],
          translation: "The day is <b>long</b>.",
          options: forms(["longus", "longa", "longum", "longī"]), answer: "longus",
          whyNot: {
            "longa": "<i>Longa</i> is feminine: <i>rēs longa</i>. <i>Diēs</i> is masculine.",
            "longum": "<i>Longum</i> is neuter here, and <i>diēs</i> is masculine.",
            "longī": "<i>Longī</i> is for several days: <i>diēs longī sunt</i>."
          },
          clues: [
            { say: "<i>Est</i>: one day, not several.", eliminates: "longī" },
            { say: "The entry says <i>diēs, diēī</i>, m.: not neuter.", eliminates: "longum" }
          ],
          why: "<i>Diēs</i> is masculine, so the day is <b>longus</b>. The other nouns of the fifth declension here are feminine: <i>rēs longa</i>." },
        { id: "c22-days-3", type: "choice", shuffle: true, gap: true,
          prompt: "“We are waiting for <u>a happy day</u>.”" + GAP_PROMPT,
          words: [T(n("Diem", "acc", "diēs")), A(n("fēlīcem", "acc", "fēlīx"), "Diem"), P(v("exspectāmus", "exspectō", "we are waiting for"), ".")],
          translation: "We are waiting for <b>a happy day</b>.",
          options: forms(["Diem", "Diēs", "Diē", "Diēī"]), answer: "Diem",
          whyNot: {
            "Diēs": "<i>Fēlīcem</i> ends in <b>-em</b>: one, the object. <i>Diēs</i> as an object is several days.",
            "Diē": "<i>Diē</i> is the ablative: “on the day”. We wait <b>for</b> it: in Latin, a direct object.",
            "Diēī": "<i>Diēī</i> is “of the day” or “to / for the day”. <i>Exspectō</i> takes a direct object."
          },
          clues: [
            { say: "<i>Fēlīcem</i> is singular: not the form for several days.", eliminates: "Diēs" },
            { say: "<i>Exspectō</i> takes a direct object, no dative.", eliminates: "Diēī" }
          ],
          why: "English says “wait <b>for</b>”; <i>exspectō</i> has the “for” inside and takes a direct object: <b>diem</b>, as <i>fēlīcem</i> shows." },
        { id: "c22-days-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl came <u>on that day</u>.”" + GAP_PROMPT,
          words: [A(n("Eō", "abl", "is"), "diē"), T(n("diē", "time", "diēs")), n("puella", "nom", "puella"), P(v("vēnit", "veniō", "came"), ".")],
          translation: "The girl came <b>on that day</b>.",
          options: forms(["diē", "diem", "diēs", "diēbus"]), answer: "diē",
          whyNot: {
            "diem": "“That day” as an object would be <i>eum diem</i>. <i>Eō</i> is ablative.",
            "diēs": "<i>Eō</i> does not agree with <i>diēs</i>. “That day” as the subject is <i>is diēs</i>.",
            "diēbus": "<i>Diēbus</i> is plural: <i>eīs diēbus</i>, “in those days”."
          },
          clues: [
            { say: "The girl is the subject, not the day.", eliminates: "diēs" },
            { say: "One day: “that”, not “those”.", eliminates: "diēbus" }
          ],
          why: "The ablative of a time word, with no preposition, says <b>when</b>: <i>eō <b>diē</b></i>, “on that day”. English adds “on”." },
        { id: "c22-days-5", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [T(n("Diēs", "nom", "diēs")), A(n("noster", "nom", "noster"), "Diēs"), v("est", "sum", "is"), P(A(n("brevis", "nom", "brevis"), "Diēs"), ".")],
          translation: "<b>Our day</b> is short.",
          options: meanings([["nom", "Nominative singular"], ["acc", "Accusative plural"], ["gen", "Genitive singular"], ["abl", "Ablative singular"]]), answer: "nom",
          whyNot: {
            acc: "<i>Est</i> takes no object, and “our days” as an object is <i>diēs nostrōs</i>.",
            gen: "“Of our day” is <i>diēī nostrī</i>.",
            abl: "“On our day” is <i>diē nostrō</i>, with no s."
          },
          clues: [
            { say: "<i>Est</i> never takes an object.", eliminates: "acc" },
            { say: "“Of the day” ends in <b>-ēī</b>.", eliminates: "gen" }
          ],
          why: "<i>Est</i> and <i>noster</i> are singular: one day, the subject, <b>nominative singular</b>. <i>Noster</i> is masculine, as <i>diēs</i> is." },
        { id: "c22-days-6", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Agricola", "nom", "agricola"), T(n("diēs", "acc", "diēs")), A(n("longōs", "acc", "longus"), "diēs"), P(v("amat", "amō", "loves"), ".")],
          translation: "The farmer loves <b>long days</b>.",
          options: meanings([["acc", "Accusative plural"], ["nom", "Nominative singular"], ["gen", "Genitive singular"], ["dat", "Dative plural"]]), answer: "acc",
          whyNot: {
            nom: "The farmer is the subject. And “a long day” as the subject is <i>diēs longus</i>.",
            gen: "“Of a long day” is <i>diēī longī</i>.",
            dat: "“To / for long days” is <i>diēbus longīs</i>."
          },
          clues: [
            { say: "The farmer does the loving.", eliminates: "nom" },
            { say: "“To / for the days” ends in <b>-ēbus</b>.", eliminates: "dat" }
          ],
          why: "<i>Longōs</i> settles it: it can only be the object form of several. So <i>diēs</i> is <b>accusative plural</b>: what the farmer loves." },
        { id: "c22-days-7", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [T(n("Diēs", "nom", "diēs")), A(n("longī", "nom", "longus"), "Diēs"), n("puerōs", "acc", "puer"), P(v("dēlectant", "dēlectō", "delight"), ".")],
          translation: "<b>Long days</b> delight the boys.",
          options: meanings([["nom", "Nominative plural"], ["acc", "Accusative plural"], ["gen", "Genitive singular"], ["dat", "Dative singular"]]), answer: "nom",
          whyNot: {
            acc: "The object is <i>puerōs</i>. “Long days” as an object is <i>diēs longōs</i>.",
            gen: "“Of a long day” is <i>diēī longī</i>. <i>Longī</i> alone could be genitive; <i>diēs</i> cannot.",
            dat: "“To / for a long day” is <i>diēī longō</i>."
          },
          clues: [
            { say: "The object is here: <i>puerōs</i>.", eliminates: "acc" },
            { say: "The verb is plural and needs a subject: what delights the boys?", eliminates: "gen" }
          ],
          why: "<i>Dēlectant</i> is plural, and <i>puerōs</i> is its object. The long days do the delighting: <b>nominative plural</b>." },
        { id: "c22-days-8", type: "choice", shuffle: true, gap: true,
          prompt: "How do you say “the memory <u>of the days</u>”?",
          words: [n("memoria", "nom", "memoria"), T(n("diērum", "gen", "diēs"))],
          translation: "the memory <b>of the days</b>",
          options: forms(["diērum", "diēī", "diēs", "diēbus"]), answer: "diērum",
          whyNot: {
            "diēī": "<i>Diēī</i> is “of the day”: one.",
            "diēs": "<i>Diēs</i> is “the days” as the subject or the object. “Of” needs the genitive.",
            "diēbus": "<i>Diēbus</i> is “to / for the days” or “on the days”, not “of” them."
          },
          clues: [
            { say: "“Of the days”: several.", eliminates: "diēī" },
            { say: "“The memory” is the main word; the days are neither subject nor object.", eliminates: "diēs" }
          ],
          why: "“Of the days” is the genitive plural: <b>diērum</b>. Compare <i>rosārum</i> and <i>puerōrum</i>: a vowel and <b>-rum</b>." },
        { id: "c22-days-9", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Within a few days</u> we will see the city.”" + GAP_PROMPT,
          words: [A(n("Paucīs", "abl", "paucī"), "diēbus"), T(n("diēbus", "time", "diēs")), n("urbem", "acc", "urbs"), P(v("vidēbimus", "videō", "we will see"), ".")],
          translation: "<b>Within a few days</b> we will see the city.",
          options: forms(["diēbus", "diēs", "diērum", "diē"]), answer: "diēbus",
          whyNot: {
            "diēs": "<i>Paucīs</i> does not agree with <i>diēs</i>. The city is what we will see, not the days.",
            "diērum": "<i>Diērum</i> is “of the days”. <i>Paucīs</i> is not genitive.",
            "diē": "<i>Diē</i> is one day. <i>Paucīs</i> is plural."
          },
          clues: [
            { say: "A few: several days, not one.", eliminates: "diē" },
            { say: "No “of” in the English.", eliminates: "diērum" }
          ],
          why: "The bare ablative of a time word says when, and also <b>within</b> what time: <i>paucīs <b>diēbus</b></i>." },
        { id: "c22-days-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The poet wrote a poem <u>for the lucky day</u>.”" + GAP_PROMPT,
          words: [n("Poēta", "nom", "poēta"), T(n("diēī", "dat", "diēs")), A(n("fēlīcī", "dat", "fēlīx"), "diēī"), n("carmen", "acc", "carmen"), P(v("scrīpsit", "scrībō", "wrote"), ".")],
          translation: "The poet wrote a poem <b>for the lucky day</b>.",
          options: forms(["diēī", "diēs", "diem", "diēbus"]), answer: "diēī",
          whyNot: {
            "diēs": "The subject is <i>poēta</i>. And <i>fēlīcī</i> does not agree with <i>diēs</i>.",
            "diem": "The object is <i>carmen</i>, the poem. And <i>fēlīcī</i> does not agree with <i>diem</i>.",
            "diēbus": "<i>Diēbus</i> is several days, and <i>fēlīcī</i> is singular."
          },
          clues: [
            { say: "The poet wrote a poem: the object is here.", eliminates: "diem" },
            { say: "<i>Fēlīcī</i> goes with one day.", eliminates: "diēbus" }
          ],
          why: "“For the day” is the dative: <b>diēī</b>. <i>Fēlīcī</i> is dative too. It has one form for all three genders." },
        { id: "c22-days-11", type: "choice", shuffle: true,
          prompt: "Which form of <i>diēs</i> is the dative plural?",
          options: forms(["diēbus", "diērum", "diēs", "diēī"]), answer: "diēbus",
          whyNot: {
            "diērum": "<i>Diērum</i> is the genitive plural: “of the days”.",
            "diēs": "<i>Diēs</i> is the nominative or the accusative plural, or the nominative singular.",
            "diēī": "<i>Diēī</i> can be dative, but singular: “to / for the day”."
          },
          clues: [
            { say: "Plural: not “to / for <b>the day</b>”.", eliminates: "diēī" },
            { say: "The genitive plural ends in <b>-ērum</b>.", eliminates: "diērum" }
          ],
          why: "<b>Diēbus</b>, “to / for the days”: the ending <b>-ēbus</b>, close to <b>-ibus</b> in <i>urbibus</i>. It is the ablative plural too." },
        { id: "c22-days-12", type: "choice", shuffle: true,
          prompt: "Which form of <i>diēs</i> can be genitive <b>and</b> dative?",
          options: forms(["diēī", "diēbus", "diē", "diērum"]), answer: "diēī",
          whyNot: {
            "diēbus": "<i>Diēbus</i> has two jobs too, but dative and <b>ablative</b>, of several.",
            "diē": "<i>Diē</i> is the ablative alone: “on the day”.",
            "diērum": "<i>Diērum</i> is the genitive alone: “of the days”."
          },
          clues: [
            { say: "<b>-ērum</b> is “of” several, and nothing else.", eliminates: "diērum" },
            { say: "“On the day” is one job, and neither of these two.", eliminates: "diē" }
          ],
          why: "<b>Diēī</b> is “of the day” and “to / for the day”. Its <i>e</i> is long, as a vowel stands before it; in <i>reī</i> and <i>speī</i> it is short." },
        { id: "c22-days-13", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>In the middle of</u> the day the farmer dines.”" + GAP_PROMPT,
          words: [T(A(n("Mediō", "abl", "medius"), "diē")), n("diē", "time", "diēs"), n("agricola", "nom", "agricola"), P(v("cēnat", "cēnō", "dines"), ".")],
          translation: "<b>In the middle of the day</b> the farmer dines.",
          options: forms(["Mediō", "Mediā", "Medium", "Mediī"]), answer: "Mediō",
          whyNot: {
            "Mediā": "<i>Mediā</i> is feminine. <i>Diēs</i> is masculine.",
            "Medium": "<i>Medium</i> is an object form, or neuter. <i>Diē</i> is ablative.",
            "Mediī": "<i>Mediī</i> is “of the middle”, or several. Latin says “on the <b>middle day</b>”: the two words agree."
          },
          clues: [
            { say: "<i>Diē</i> ends in a long <b>-ē</b>: ablative, no object.", eliminates: "Medium" },
            { say: "The entry says <i>diēs, diēī</i>, m.: not feminine.", eliminates: "Mediā" }
          ],
          why: "<i>Medius</i> agrees with its noun: <i><b>mediō</b> diē</i>, word for word “on the middle day”. English says “in the middle <b>of</b> the day”." },
        { id: "c22-days-14", type: "choice", shuffle: true, gap: true,
          prompt: "“Everyone praises the <u>first</u> day.”" + GAP_PROMPT,
          words: [T(A(n("Prīmum", "acc", "prīmus"), "diem")), n("diem", "acc", "diēs"), n("omnēs", "nom", "omnis", { g: "everyone, all" }), P(v("laudant", "laudō", "praise"), ".")],
          translation: "Everyone praises <b>the first day</b>.",
          options: forms(["Prīmum", "Prīmam", "Prīmus", "Prīmō"]), answer: "Prīmum",
          whyNot: {
            "Prīmam": "<i>Prīmam</i> is feminine: <i>prīmam rem</i>. <i>Diēs</i> is masculine.",
            "Prīmus": "<i>Prīmus</i> is the subject form. <i>Diem</i> is the object here.",
            "Prīmō": "<i>Prīmō diē</i> would be “on the first day”. <i>Diem</i> is accusative."
          },
          clues: [
            { say: "<i>Diem</i>, with <b>-m</b>, is the object, not the subject.", eliminates: "Prīmus" },
            { say: "The day is praised, not the time when.", eliminates: "Prīmō" }
          ],
          why: "<i>Diem</i> is accusative, singular and masculine; so is <b>prīmum</b>. The endings differ, <b>-um</b> and <b>-em</b>, and they still agree." }
      ] },
    /* ============================ FILE 3 ============================ */
    {
      id: "c22-hope", n: 3, title: "Hope, Trust, the Republic", notebook: "c22-res-dies",
      blurb: "Rēs pūblica: two words, and both change.",
      briefing: [
        { mood: "wave",
          say: "Three more nouns of the fifth: <i>spēs</i> “hope”, <i>fidēs</i> “trust, loyalty, promise”, and <i>rēs pūblica</i> “the state, the republic”." },
        { mood: "point",
          say: "<i>Rēs pūblica</i> is word for word “the public thing”. It is two words, and <b>both</b> change: <i>rēs</i> as you know it, <i>pūblica</i> like <i>magna</i>." },
        { mood: "think", show: "recap",
          say: "So put <i>magna</i> beside <i>rēs</i> and say each form aloud. Then do the same with <i>pūblica</i>." },
        { mood: "point", point: "notebook", chart: "c22-res-dies",
          say: "<i>Spēs</i> and <i>fidēs</i> take the endings of <i>rēs</i> in your <b>Notebook</b>. We ask them in the singular." },
        { mood: "search",
          say: "Hope, trust and a republic to guard. Let’s go, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "rēs magna “a great thing” (subject)" },
          { k: "gen", text: "reī magnae “of”, “to / for a great thing”" },
          { k: "acc", text: "rem magnam “a great thing” (object)" },
          { k: "abl", text: "rē magnā “with / by a great thing”" },
          { k: "gen", text: "rērum magnārum “of great things”" }
        ]
      },
      questions: [
        { id: "c22-hope-1", type: "choice", shuffle: true, gap: true,
          prompt: "“A good friend keeps <u>a promise</u>.”" + GAP_PROMPT,
          words: [n("Amīcus", "nom", "amīcus"), A(n("bonus", "nom", "bonus"), "Amīcus"), T(n("fidem", "acc", "fidēs", { g: "promise" })), P(v("servat", "servō", "keeps"), ".")],
          translation: "A good friend keeps <b>a promise</b>.",
          options: forms(["fidem", "fidēs", "fideī", "fidē"]), answer: "fidem",
          whyNot: {
            "fidēs": "<i>Fidēs</i> is the subject form. The friend is the subject here.",
            "fideī": "<i>Fideī</i> is “of a promise” or “to / for a promise”.",
            "fidē": "<i>Fidē</i> is “with / by a promise”. It has no <b>-m</b>, so it is no object."
          },
          clues: [
            { say: "The friend does the keeping: he is the subject.", eliminates: "fidēs" },
            { say: "No “of” and no “to” in the English.", eliminates: "fideī" }
          ],
          why: "What does a good friend keep? <b>Fidem</b>, the direct object. <i>Fidem servāre</i> is “to keep a promise” or “to keep faith”." },
        { id: "c22-hope-2", type: "choice", shuffle: true, gap: true,
          prompt: "How do you say “the beginning <u>of hope</u>”?",
          words: [n("prīncipium", "nom", "prīncipium"), T(n("speī", "gen", "spēs"))],
          translation: "the beginning <b>of hope</b>",
          options: forms(["speī", "spem", "spē", "spēs"]), answer: "speī",
          whyNot: {
            "spem": "<i>Spem</i> is the object form. No verb here takes an object.",
            "spē": "<i>Spē</i> is “with / by hope”, not “of” it.",
            "spēs": "<i>Spēs</i> is “hope” as the subject. “Of” needs the genitive."
          },
          clues: [
            { say: "No verb here takes an object.", eliminates: "spem" },
            { say: "“Of”: not the first form of the entry, <i>spēs</i>.", eliminates: "spēs" }
          ],
          why: "“Of hope” is the genitive: <i>spēs, <b>speī</b></i>. After the consonant <i>p</i> the <i>e</i> is short." },
        { id: "c22-hope-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The poem gives <u>hope</u> to the people.”" + GAP_PROMPT,
          words: [n("Carmen", "nom", "carmen"), n("populō", "dat", "populus"), T(n("spem", "acc", "spēs")), P(v("dat", "dō", "gives"), ".")],
          translation: "The poem gives <b>hope</b> to the people.",
          options: forms(["spem", "spēs", "speī", "spē"]), answer: "spem",
          whyNot: {
            "spēs": "<i>Spēs</i> is the subject form, or “hopes” as the object. The poem gives <b>hope</b>: one, in <b>-em</b>.",
            "speī": "<i>Speī</i> can be “to hope”, but the people receive: <i>populō</i>.",
            "spē": "<i>Spē</i> is “with / by hope”. What is given is the object."
          },
          clues: [
            { say: "Who receives? The people: <i>populō</i>.", eliminates: "speī" },
            { say: "The poem is the subject.", eliminates: "spēs" }
          ],
          why: "The poem gives something <b>to</b> the people: <i>populō</i> is the dative, and what is given is the object, <b>spem</b>." },
        { id: "c22-hope-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The old man lives with <u>hope</u>.”" + GAP_PROMPT,
          words: [n("Senex", "nom", "senex"), CUM(), T(n("spē", "manner", "spēs")), P(v("vīvit", "vīvō", "lives"), ".")],
          translation: "The old man lives <b>with hope</b>.",
          options: forms(["spē", "spem", "speī", "spēs"]), answer: "spē",
          whyNot: {
            "spem": "<i>Spem</i> is the accusative. <i>Cum</i> takes the ablative.",
            "speī": "<i>Speī</i> is the genitive or the dative. <i>Cum</i> takes neither.",
            "spēs": "<i>Spēs</i> is the subject form. The old man is the subject."
          },
          clues: [
            { say: "The old man is the subject.", eliminates: "spēs" },
            { say: "<i>Cum</i> never takes the accusative.", eliminates: "spem" }
          ],
          why: "<i>Cum</i> takes the ablative: <i>cum <b>spē</b></i>, “with hope”. It tells <b>how</b> he lives: the ablative of manner." },
        { id: "c22-hope-5", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Hope</u> does not leave the men.”" + GAP_PROMPT,
          words: [T(n("Spēs", "nom", "spēs")), n("virōs", "acc", "vir"), NON(), P(v("relinquit", "relinquō", "leaves"), ".")],
          translation: "<b>Hope</b> does not leave the men.",
          options: forms(["Spēs", "Spem", "Spē", "Speī"]), answer: "Spēs",
          whyNot: {
            "Spem": "<i>Spem</i> is an object. The men are the object here: <i>virōs</i>.",
            "Spē": "<i>Spē</i> is “with / by hope”. Then who does not leave them?",
            "Speī": "<i>Speī</i> is “of hope” or “to / for hope”."
          },
          clues: [
            { say: "The object is here: <i>virōs</i>.", eliminates: "Spem" },
            { say: "No “of” and no “to” in the English.", eliminates: "Speī" }
          ],
          why: "Hope is the subject: <b>spēs</b>. The long <b>-ēs</b> is singular here, as <i>relinquit</i> shows." },
        { id: "c22-hope-6", type: "choice", shuffle: true, gap: true,
          prompt: "“Friendship gives a place <u>to loyalty</u>.”" + GAP_PROMPT,
          words: [n("Amīcitia", "nom", "amīcitia"), T(n("fideī", "dat", "fidēs", { g: "loyalty" })), n("locum", "acc", "locus"), P(v("dat", "dō", "gives"), ".")],
          translation: "Friendship gives a place <b>to loyalty</b>.",
          options: forms(["fideī", "fidem", "fidē", "fidēs"]), answer: "fideī",
          whyNot: {
            "fidem": "<i>Fidem</i> is an object. Friendship gives a <b>place</b>: <i>locum</i>.",
            "fidē": "<i>Fidē</i> is “with / by loyalty”, not “to” it.",
            "fidēs": "<i>Fidēs</i> is the subject form. Friendship does the giving."
          },
          clues: [
            { say: "What is given? A place: the object is here.", eliminates: "fidem" },
            { say: "Friendship is the subject.", eliminates: "fidēs" }
          ],
          why: "Loyalty receives the place: the dative, <b>fideī</b>. In the genitive it has the same letters." },
        { id: "c22-hope-7", type: "choice", shuffle: true, gap: true,
          prompt: "“Without <u>trust</u> a state is not strong.”" + GAP_PROMPT,
          words: [x("Sine", "sine", "without"), T(n("fidē", "abl", "fidēs", { tag: "after sine", g: "trust" })), n("cīvitās", "nom", "cīvitās", { g: "state" }), NON(), P(v("valet", "valeō", "is strong"), ".")],
          translation: "Without <b>trust</b> a state is not strong.",
          options: forms(["fidē", "fidem", "fideī", "fidēs"]), answer: "fidē",
          whyNot: {
            "fidem": "<i>Fidem</i> is the accusative. <i>Sine</i> takes the ablative.",
            "fideī": "<i>Fideī</i> is the genitive or the dative. <i>Sine</i> takes neither.",
            "fidēs": "<i>Fidēs</i> is the subject form. The state is the subject."
          },
          clues: [
            { say: "The subject is the state: <i>cīvitās</i>.", eliminates: "fidēs" },
            { say: "<i>Sine</i> takes no form in <b>-m</b>.", eliminates: "fidem" }
          ],
          why: "<i>Sine</i>, “without”, takes the ablative: <i>sine <b>fidē</b></i>. A lone long <b>-ē</b>, as in <i>rē</i>." },
        { id: "c22-hope-8", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>The state</u> is free.”" + GAP_PROMPT,
          words: [T(n("Rēs pūblica", "nom", "rēs pūblica")), v("est", "sum", "is"), P(A(n("lībera", "nom", "līber"), "Rēs pūblica"), ".")],
          translation: "<b>The state</b> is free.",
          options: forms(["Rēs pūblica", "Rem pūblicam", "Reī pūblicae", "Rē pūblicā"]), answer: "Rēs pūblica",
          whyNot: {
            "Rem pūblicam": "<b>-em</b> and <b>-am</b>: an object. <i>Est</i> takes none.",
            "Reī pūblicae": "<b>-eī</b> and <b>-ae</b>: “of the state” or “to / for the state”.",
            "Rē pūblicā": "Long <b>-ē</b> and long <b>-ā</b>: “with / by the state”."
          },
          clues: [
            { say: "<i>Est</i> takes no object.", eliminates: "Rem pūblicam" },
            { say: "No “of” and no “to” in the English.", eliminates: "Reī pūblicae" }
          ],
          why: "The state is the subject: <b>rēs pūblica</b>, both words in the nominative. <i>Rēs</i> is feminine, so <i>pūblica</i> and <i>lībera</i>." },
        { id: "c22-hope-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The consuls preserve <u>the state</u>.”" + GAP_PROMPT,
          words: [n("Cōnsulēs", "nom", "cōnsul"), T(n("rem pūblicam", "acc", "rēs pūblica")), P(v("cōnservant", "cōnservō", "preserve"), ".")],
          translation: "The consuls preserve <b>the state</b>.",
          options: forms(["rem pūblicam", "rēs pūblica", "rē pūblicā", "reī pūblicae"]), answer: "rem pūblicam",
          whyNot: {
            "rēs pūblica": "<i>Rēs pūblica</i> is the subject form. The consuls do the preserving.",
            "rē pūblicā": "Without <b>-m</b> it is the ablative: “with / by the state”.",
            "reī pūblicae": "“Of the state” or “to / for the state”. We need the object."
          },
          clues: [
            { say: "The consuls are the subject.", eliminates: "rēs pūblica" },
            { say: "No “of” and no “to” in the English.", eliminates: "reī pūblicae" }
          ],
          why: "One state is the object, so both words end in <b>-m</b>: <b>rem pūblicam</b>, as <i>rem magnam</i>." },
        { id: "c22-hope-10", type: "choice", shuffle: true, gap: true,
          prompt: "How do you say “the safety <u>of the state</u>”?",
          words: [n("salūs", "nom", "salūs", { g: "safety" }), T(n("reī pūblicae", "gen", "rēs pūblica"))],
          translation: "the safety <b>of the state</b>",
          options: forms(["reī pūblicae", "rem pūblicam", "rēs pūblicae", "rērum pūblicārum"]), answer: "reī pūblicae",
          whyNot: {
            "rem pūblicam": "Two <b>-m</b>s: the object form. No verb here takes an object.",
            "rēs pūblicae": "<i>Rēs</i> with <i>pūblicae</i> is “the states”: the subject form of several.",
            "rērum pūblicārum": "“Of the states”: several. The English says one."
          },
          clues: [
            { say: "No verb here takes an object.", eliminates: "rem pūblicam" },
            { say: "One state, not several: not <b>-ērum</b> and <b>-ārum</b>.", eliminates: "rērum pūblicārum" }
          ],
          why: "“Of the state”: <i>rēs</i> becomes <i>reī</i>, <i>pūblica</i> becomes <i>pūblicae</i>: <b>reī pūblicae</b>. Look at <b>both</b> words." },
        { id: "c22-hope-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The man gave his books <u>to the state</u>.”" + GAP_PROMPT,
          words: [n("Vir", "nom", "vir"), n("librōs", "acc", "liber"), T(n("reī pūblicae", "dat", "rēs pūblica")), P(v("dedit", "dō", "gave"), ".")],
          translation: "The man gave his books <b>to the state</b>.",
          options: forms(["reī pūblicae", "rē pūblicā", "rem pūblicam", "rēbus pūblicīs"]), answer: "reī pūblicae",
          whyNot: {
            "rē pūblicā": "Long <b>-ē</b> and <b>-ā</b>: “with / by the state”.",
            "rem pūblicam": "The object is here already: <i>librōs</i>, his books.",
            "rēbus pūblicīs": "“To / for the state<b>s</b>”: several."
          },
          clues: [
            { say: "What did he give? <i>Librōs</i>: the object is here.", eliminates: "rem pūblicam" },
            { say: "One state, not several.", eliminates: "rēbus pūblicīs" }
          ],
          why: "The state receives the books: the dative, <b>reī pūblicae</b>. It has the same letters as the genitive, as <i>puellae</i> has." },
        { id: "c22-hope-12", type: "choice", shuffle: true, gap: true,
          prompt: "“We often think about <u>the state</u>.”" + GAP_PROMPT,
          words: [DE("Dē"), T(n("rē pūblicā", "abl", "rēs pūblica", { tag: "after dē" })), x("saepe", "saepe", "often"), P(v("cōgitāmus", "cōgitō", "we think"), ".")],
          translation: "We often think <b>about the state</b>.",
          options: forms(["rē pūblicā", "rem pūblicam", "reī pūblicae", "rēbus pūblicīs"]), answer: "rē pūblicā",
          whyNot: {
            "rem pūblicam": "The accusative. <i>Dē</i> takes the ablative.",
            "reī pūblicae": "The genitive or the dative. <i>Dē</i> takes neither.",
            "rēbus pūblicīs": "<i>Dē rēbus pūblicīs</i> is “about the states”: several."
          },
          clues: [
            { say: "<i>Dē</i> takes no form in <b>-m</b>.", eliminates: "rem pūblicam" },
            { say: "One state, not several.", eliminates: "rēbus pūblicīs" }
          ],
          why: "<i>Dē</i>, “about”, takes the ablative: <i>dē <b>rē pūblicā</b></i>. Cicero gave a book of his this name: <i>Dē Rē Pūblicā</i>." },
        { id: "c22-hope-13", type: "choice", shuffle: true,
          prompt: "Which form of <i>rēs pūblica</i> is the genitive plural?",
          options: forms(["rērum pūblicārum", "reī pūblicae", "rēbus pūblicīs", "rēs pūblicās"]), answer: "rērum pūblicārum",
          whyNot: {
            "reī pūblicae": "That is the genitive (and dative) <b>singular</b>: “of the state”.",
            "rēbus pūblicīs": "That is the dative and ablative plural.",
            "rēs pūblicās": "That is the accusative plural: “the states” as the object."
          },
          clues: [
            { say: "Plural: not “of <b>the state</b>”.", eliminates: "reī pūblicae" },
            { say: "<b>-ēbus</b> and <b>-īs</b> are “to / for” or “with / by” several.", eliminates: "rēbus pūblicīs" }
          ],
          why: "<b>Rērum</b> has the fifth declension’s ending, <b>pūblicārum</b> the first’s: “of the states”. Two <b>-rum</b>s side by side." },
        { id: "c22-hope-14", type: "choice", shuffle: true, gap: true,
          prompt: "“The poet loves free <u>republics</u>.”" + GAP_PROMPT,
          words: [n("Poēta", "nom", "poēta"), T(n("rēs pūblicās", "acc", "rēs pūblica", { g: "republic" })), A(n("līberās", "acc", "līber"), "rēs pūblicās"), P(v("amat", "amō", "loves"), ".")],
          translation: "The poet loves free <b>republics</b>.",
          options: forms(["rēs pūblicās", "rēs pūblicae", "rēs pūblica", "rem pūblicam"]), answer: "rēs pūblicās",
          whyNot: {
            "rēs pūblicae": "<i>Pūblicae</i> makes it the subject. The poet is the subject.",
            "rēs pūblica": "One republic, as the subject. <i>Līberās</i> is plural.",
            "rem pūblicam": "One republic. The English says several, and so does <i>līberās</i>."
          },
          clues: [
            { say: "Several republics: not the form in <b>-m</b>.", eliminates: "rem pūblicam" },
            { say: "The poet is the subject.", eliminates: "rēs pūblicae" }
          ],
          why: "<i>Rēs</i> alone could be three things. The second word tells: <i>pūblic<b>ās</b></i>, like <i>līber<b>ās</b></i>, is the object form of several." },
        { id: "c22-hope-15", type: "choice", shuffle: true, gap: true,
          prompt: "How do you say “a sign <u>of loyalty</u>”?",
          words: [n("signum", "nom", "signum"), T(n("fideī", "gen", "fidēs", { g: "loyalty" }))],
          translation: "a sign <b>of loyalty</b>",
          options: forms(["fideī", "fidem", "fidē", "fidēs"]), answer: "fideī",
          whyNot: {
            "fidem": "<i>Fidem</i> is the object form. No verb here takes an object.",
            "fidē": "<i>Fidē</i> is “with / by loyalty”, not “of” it.",
            "fidēs": "<i>Fidēs</i> is “loyalty” as the subject. “Of” needs the genitive."
          },
          clues: [
            { say: "No verb here takes an object.", eliminates: "fidem" },
            { say: "“Of”: not the first form of the entry, <i>fidēs</i>.", eliminates: "fidēs" }
          ],
          why: "“Of loyalty” is the genitive: <i>fidēs, <b>fideī</b></i>. The same form is “to / for loyalty”: the words around it decide." },
        { id: "c22-hope-16", type: "choice", shuffle: true, gap: true,
          prompt: "“The writer writes about <u>republics</u>.”" + GAP_PROMPT,
          words: [n("Scrīptor", "nom", "scrīptor"), DE("dē"), T(n("rēbus pūblicīs", "abl", "rēs pūblica", { tag: "after dē", g: "republic" })), P(v("scrībit", "scrībō", "writes"), ".")],
          translation: "The writer writes <b>about republics</b>.",
          options: forms(["rēbus pūblicīs", "rē pūblicā", "rērum pūblicārum", "rēs pūblicās"]), answer: "rēbus pūblicīs",
          whyNot: {
            "rē pūblicā": "One republic. The English says several.",
            "rērum pūblicārum": "“Of the republics”: the genitive. <i>Dē</i> takes the ablative.",
            "rēs pūblicās": "The accusative. <i>Dē</i> takes the ablative."
          },
          clues: [
            { say: "Several republics, not one.", eliminates: "rē pūblicā" },
            { say: "<i>Dē</i> never takes the accusative.", eliminates: "rēs pūblicās" }
          ],
          why: "After <i>dē</i> the ablative, and several: <b>rēbus</b> with the fifth declension’s ending, <b>pūblicīs</b> with the first’s." },
        { id: "c22-hope-17", type: "choice", shuffle: true, gap: true,
          prompt: "“Courage gives fame <u>to republics</u>.”" + GAP_PROMPT,
          words: [n("Virtūs", "nom", "virtūs"), T(n("rēbus pūblicīs", "dat", "rēs pūblica", { g: "republic" })), n("fāmam", "acc", "fāma"), P(v("dat", "dō", "gives"), ".")],
          translation: "Courage gives fame <b>to republics</b>.",
          options: forms(["rēbus pūblicīs", "reī pūblicae", "rērum pūblicārum", "rēs pūblicās"]), answer: "rēbus pūblicīs",
          whyNot: {
            "reī pūblicae": "“To the republic”: only one. The English says several.",
            "rērum pūblicārum": "“Of the republics”. The English says who gets the fame.",
            "rēs pūblicās": "The object is here already: <i>fāmam</i>, fame."
          },
          clues: [
            { say: "What does courage give? <i>Fāmam</i>: the object is here.", eliminates: "rēs pūblicās" },
            { say: "Several republics, not one.", eliminates: "reī pūblicae" }
          ],
          why: "Several republics receive fame: the dative plural, <b>-ēbus</b> and <b>-īs</b>. After <i>dē</i> the same letters are the ablative." }
      ] },
    /* ============================ FILE 4 ============================ */
    {
      id: "c22-like", n: 4, title: "Look-Alikes: rēs or mātrēs?", notebook: "c22-res-dies",
      blurb: "The genitive gives each noun away.",
      briefing: [
        { mood: "wave",
          say: "Some forms only <b>look</b> like <i>rēs</i>, Detective: <i>patrēs</i>. The entry gives them away: <i>pater, patris</i> is third declension, <i>rēs, reī</i> fifth." },
        { mood: "point",
          say: "On a third declension noun <b>-ēs</b> is mostly several: <i>sorōrēs</i>, “sisters”. On a fifth declension noun it can be one." },
        { mood: "think", show: "recap",
          say: "The fifth keeps its <b>e</b> where the third has an <b>i</b> or a short <b>e</b>. Compare the endings of the five declensions." },
        { mood: "point", point: "notebook", chart: "c22-res-dies",
          say: "The chart of <i>rēs</i> is in your <b>Notebook</b>, and the charts of the older declensions are there too." },
        { mood: "search",
          say: "Which is the real fifth? Let’s see." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "gen", text: "“of” one: -ae, -ī, -is, -ūs, -eī" },
          { k: "gen", text: "“of” several: -ārum, -ōrum, -um, -uum, -ērum" },
          { k: "dat", text: "“to / for” several: -īs, -ibus, -ēbus" },
          { k: "abl", text: "“with / by” one: third -e, fifth long -ē" }
        ]
      },
      questions: [
        { id: "c22-like-1", type: "choice", shuffle: true,
          prompt: "Which noun is of the fifth declension?",
          options: forms(["spēs, speī", "nāvis, nāvis", "rēx, rēgis", "metus, metūs"]), answer: "spēs, speī",
          whyNot: {
            "nāvis, nāvis": "Its genitive ends in <b>-is</b>: third declension.",
            "rēx, rēgis": "Its genitive ends in <b>-is</b>: third declension, though it begins like <i>rēs</i>.",
            "metus, metūs": "Its genitive ends in <b>-ūs</b>: fourth declension."
          },
          clues: [
            { say: "Look at the second word of each entry: <b>-ūs</b> is the fourth.", eliminates: "metus, metūs" },
            { say: "<i>Rēx</i> begins like <i>rēs</i>. Look at its genitive.", eliminates: "rēx, rēgis" }
          ],
          why: "The genitive names the declension: <i>sp<b>eī</b></i> has the <b>-eī</b> of the fifth. Never sort a noun by its first form alone." },
        { id: "c22-like-2", type: "choice", shuffle: true,
          prompt: "Which noun takes the endings of <i>rēs</i>?",
          options: forms(["fidēs, fideī", "nūbēs, nūbis", "cīvis, cīvis", "mēns, mentis"]), answer: "fidēs, fideī",
          whyNot: {
            "nūbēs, nūbis": "It ends in <b>-ēs</b> too, but its genitive ends in <b>-is</b>: third declension.",
            "cīvis, cīvis": "Its genitive ends in <b>-is</b>: third declension.",
            "mēns, mentis": "Its genitive ends in <b>-is</b>: third declension."
          },
          clues: [
            { say: "<i>Cīvis</i> does not end in <b>-ēs</b>, as <i>rēs</i> does.", eliminates: "cīvis, cīvis" },
            { say: "<i>Mēns</i> has no <b>-ēs</b> and no <b>-eī</b>.", eliminates: "mēns, mentis" }
          ],
          why: "<i>Fidēs</i> and <i>nūbēs</i> look alike. The genitives do not: <b>fideī</b> goes like <i>reī</i>, <i>nūbis</i> like <i>urbis</i>." },
        { id: "c22-like-3", type: "choice", shuffle: true,
          prompt: "Which sentence is about <b>one</b> person or thing?",
          options: forms(["Fidēs manet.", "Mātrēs cēnant.", "Urbēs valent.", "Hostēs fugiunt."]), answer: "Fidēs manet.",
          whyNot: {
            "Mātrēs cēnant.": "<i>Mātrēs</i>, “mothers”: several, as <i>cēnant</i> shows.",
            "Urbēs valent.": "<i>Urbēs</i>, “cities”: several, as <i>valent</i> shows.",
            "Hostēs fugiunt.": "<i>Hostēs</i>, “the enemy”, is plural in Latin, as <i>fugiunt</i> shows."
          },
          clues: [
            { say: "One city is <i>urbs</i>.", eliminates: "Urbēs valent." },
            { say: "One mother is <i>māter</i>.", eliminates: "Mātrēs cēnant." }
          ],
          why: "All four subjects end in <b>-ēs</b>. Only <i>man<b>et</b></i> is singular: <i>fidēs</i> is fifth declension, and one: “Trust remains.”" },
        { id: "c22-like-4", type: "choice", shuffle: true,
          prompt: "Which form comes from <i>rēs, reī</i>?",
          options: forms(["rēbus", "rēgibus", "nāvibus", "manibus"]), answer: "rēbus",
          whyNot: {
            "rēgibus": "<i>Rēgibus</i> comes from <i>rēx, rēgis</i>: “to / for” or “with / by the kings”.",
            "nāvibus": "<i>Nāvibus</i> comes from <i>nāvis</i>, “ship”.",
            "manibus": "<i>Manibus</i> comes from <i>manus</i>, “hand”, of the fourth declension."
          },
          clues: [
            { say: "A <b>g</b> in the middle: that is the king.", eliminates: "rēgibus" },
            { say: "<i>Man-</i> is “hand”.", eliminates: "manibus" }
          ],
          why: "The third and fourth declensions have <b>-ibus</b>. The fifth keeps its <b>ē</b>: <i>r<b>ēbus</b></i>, “to / for the things” or “with / by the things”." },
        { id: "c22-like-5", type: "choice", shuffle: true,
          prompt: "Which form means “of the day”?",
          options: forms(["diēī", "deī", "deōrum", "diē"]), answer: "diēī",
          whyNot: {
            "deī": "<i>Deī</i> comes from <i>deus</i>: “of the god”.",
            "deōrum": "<i>Deōrum</i> comes from <i>deus</i>: “of the gods”.",
            "diē": "<i>Diē</i> is the right noun, but the ablative: “on the day”."
          },
          clues: [
            { say: "<b>-ōrum</b> is second declension, and several.", eliminates: "deōrum" },
            { say: "“Of” one ends in <b>-ī</b> here, not in <b>-ē</b>.", eliminates: "diē" }
          ],
          why: "Here <i>di-</i> is the day, <i>de-</i> the god. <b>Diēī</b> has three syllables, <i>deī</i> two." },
        { id: "c22-like-6", type: "choice", shuffle: true,
          prompt: "Which genitive plural is of the fifth declension?",
          options: forms(["diērum", "rosārum", "annōrum", "frūctuum"]), answer: "diērum",
          whyNot: {
            "rosārum": "<b>-ārum</b> is the first declension: “of the roses”.",
            "annōrum": "<b>-ōrum</b> is the second declension: “of the years”.",
            "frūctuum": "<b>-uum</b> is the fourth declension: “of the fruits”."
          },
          clues: [
            { say: "Two <b>u</b>s: that is the fourth declension.", eliminates: "frūctuum" },
            { say: "<b>-ārum</b> goes with <i>rosa</i>.", eliminates: "rosārum" }
          ],
          why: "The ending tells: <b>-ārum</b> is the first declension, <b>-ōrum</b> the second, <b>-uum</b> the fourth, and <b>-ērum</b> the fifth: <i>di<b>ērum</b></i>." },
        { id: "c22-like-7", type: "choice", shuffle: true,
          prompt: "Which word is an ablative singular of the <b>fifth</b> declension?",
          options: forms(["spē", "urbe", "bene", "mare"]), answer: "spē",
          whyNot: {
            "urbe": "<i>Urbe</i> is an ablative, but of <i>urbs, urbis</i>, third declension: its <b>-e</b> is short.",
            "bene": "<i>Bene</i> is “well”. It has no case at all.",
            "mare": "<i>Mare</i>, “sea”, is the subject or object form. Its ablative is <i>marī</i>."
          },
          clues: [
            { say: "One of them is the adverb “well”.", eliminates: "bene" },
            { say: "<i>Urbe</i> comes from <i>urbs, urbis</i>: third declension.", eliminates: "urbe" }
          ],
          why: "The fifth declension’s ablative has a <b>long</b> <b>-ē</b>: <i>sp<b>ē</b></i>, “with / by hope”. The <b>-e</b> of <i>urb<b>e</b></i>, third declension, is short." },
        { id: "c22-like-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The judge knows <u>the matter</u>.”" + GAP_PROMPT,
          words: [n("Iūdex", "nom", "iūdex"), T(n("rem", "acc", "rēs", { g: "matter" })), P(v("scit", "sciō", "knows"), ".")],
          translation: "The judge knows <b>the matter</b>.",
          options: forms(["rem", "rēgem", "rēs", "reī"]), answer: "rem",
          whyNot: {
            "rēgem": "<i>Rēgem</i> comes from <i>rēx</i>: “the king”.",
            "rēs": "As an object <i>rēs</i> is “the matters”, several.",
            "reī": "<i>Reī</i> is “of the matter” or “to / for the matter”."
          },
          clues: [
            { say: "A <b>g</b> in the middle: that is the king.", eliminates: "rēgem" },
            { say: "No “of” and no “to” in the English.", eliminates: "reī" }
          ],
          why: "Both <i>rem</i> and <i>rēgem</i> end in <b>-em</b>. The rest of the word tells: <i>r-</i> is the thing, <i>rēg-</i> the king." },
        { id: "c22-like-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailor shows the ship <u>to the king</u>.”" + GAP_PROMPT,
          words: [n("Nauta", "nom", "nauta"), T(n("rēgī", "dat", "rēx")), n("nāvem", "acc", "nāvis"), P(v("dēmōnstrat", "dēmōnstrō", "shows"), ".")],
          translation: "The sailor shows the ship <b>to the king</b>.",
          options: forms(["rēgī", "reī", "rēgis", "rēge"]), answer: "rēgī",
          whyNot: {
            "reī": "<i>Reī</i> comes from <i>rēs</i>: “to / for the thing”.",
            "rēgis": "<i>Rēgis</i> is “of the king”.",
            "rēge": "<i>Rēge</i> is “with / by the king”: the ablative, a short <b>-e</b>."
          },
          clues: [
            { say: "The king is <i>rēg-</i>, with a <b>g</b>.", eliminates: "reī" },
            { say: "“To” him, not “of” him.", eliminates: "rēgis" }
          ],
          why: "<i>Rēx, rēgis</i> is third declension: its dative is <b>rēgī</b>. The thing has no <b>g</b>: <i>reī</i>." },
        { id: "c22-like-10", type: "choice", shuffle: true,
          prompt: "Which means “long days”?",
          options: forms(["diēs longī", "diēs longus", "nāvēs longae", "rēs longae"]), answer: "diēs longī",
          whyNot: {
            "diēs longus": "<i>Longus</i> is singular: “a long day”.",
            "nāvēs longae": "<i>Nāvēs</i> are “ships”, third declension and feminine.",
            "rēs longae": "<i>Rēs</i> are “things” or “affairs”."
          },
          clues: [
            { say: "<i>Nāvis</i> is a ship.", eliminates: "nāvēs longae" },
            { say: "Days: several. Look at the adjective.", eliminates: "diēs longus" }
          ],
          why: "<i>Diēs</i> can be one day or several. The adjective tells: <i>longus</i> one, <b>longī</b> several, and masculine, as <i>diēs</i> is." },
        { id: "c22-like-11", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Magister", "nom", "magister"), T(n("mōrēs", "acc", "mōs", { g: "habits" })), A(n("bonōs", "acc", "bonus"), "mōrēs"), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The teacher praises <b>good habits</b>.",
          options: meanings([["acc", "Accusative plural"], ["nom", "Nominative singular"], ["gen", "Genitive singular"], ["abl", "Ablative singular"]]), answer: "acc",
          whyNot: {
            nom: "“A habit” as the subject is <i>mōs</i>. And the teacher is the subject here.",
            gen: "“Of a habit” is <i>mōris</i>.",
            abl: "“With / by a habit” is <i>mōre</i>, with no s."
          },
          clues: [
            { say: "Who does the praising? The teacher.", eliminates: "nom" },
            { say: "“Of a habit” ends in <b>-is</b>.", eliminates: "gen" }
          ],
          why: "<i>Mōs, mōris</i> is third declension: <i>mōrēs</i> is several, never one. As the object here it is <b>accusative plural</b>, like <i>bonōs</i>." },
        { id: "c22-like-12", type: "choice", shuffle: true,
          prompt: "<i>Hodiē</i>, “today”, grew from <i>hōc</i> and a form of <i>diēs</i>. Which form?",
          options: [
            { k: "abl", label: "diē, “on the day”" },
            { k: "acc", label: "diem, “the day” (object)" },
            { k: "gen", label: "diēī, “of the day”" },
            { k: "nom", label: "diēs, “the day” (subject)" }
          ], answer: "abl",
          whyNot: {
            acc: "<i>Diem</i> has an <b>m</b>. There is none in <i>hodiē</i>.",
            gen: "<i>Diēī</i> ends in <b>-ī</b>. <i>Hodiē</i> does not.",
            nom: "<i>Diēs</i> ends in <b>-s</b>. <i>Hodiē</i> does not."
          },
          clues: [
            { say: "“Today” says when: not the object.", eliminates: "acc" },
            { say: "There is no s in <i>hodiē</i>.", eliminates: "nom" }
          ],
          why: "<i>Hōc <b>diē</b></i>, “on this day”, became <i>hodiē</i>: the ablative of time when, in a word you have known since chapter 3." }
      ] },
    /* ============================ FILE 5 ============================ */
    {
      id: "c22-where", n: 5, title: "Where? In, Sub, Ultrā",
      blurb: "In the city, or into the city?",
      briefing: [
        { mood: "wave",
          say: "<b>Where</b> is it? <i>In</i> or <i>sub</i> with the <b>ablative</b>: <i>in patriā</i>, “in the fatherland”; <i>sub caelō</i>, “under the sky”: place where." },
        { mood: "point",
          say: "When someone <b>moves</b> to the place, the accusative: <i>in patriam</i>, “into the fatherland”. Look at the verb, then at the ending." },
        { mood: "think", show: "recap",
          say: "New: <i>ultrā</i>, “beyond”. It takes the accusative, whether anyone moves or not: <i>ultrā viam</i>, “beyond the road”." },
        { mood: "point",
          say: "New: <i>medius</i>, “the middle of”. It agrees with its noun: <i>in mediō caelō</i>, “in the middle of the sky”." },
        { mood: "search",
          say: "Staying or moving? Let’s track them down, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "where", text: "in patriā “in the fatherland”" },
          { k: "acc", text: "in patriam “into the fatherland”: moving" },
          { k: "where", text: "sub caelō “under the sky”" },
          { k: "acc", text: "ultrā viam “beyond the road”" },
          { k: "where", text: "in mediō caelō “in the middle of the sky”" }
        ]
      },
      questions: [
        { id: "c22-where-1", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Fēmina", "nom", "fēmina"), IN(), T(n("urbe", "where", "urbs")), P(v("cēnat", "cēnō", "dines"), ".")],
          translation: "The woman dines <b>in the city</b>.",
          options: opts(["where", "acc", "from", "means"]), answer: "where",
          whyNot: {
            acc: "“Into the city” would be <i>in urbem</i>. <i>Urbe</i> ends in <b>-e</b>: ablative.",
            from: "Place from which needs <i>ā</i>, <i>ab</i>, <i>dē</i> or <i>ex</i>, and someone moving away.",
            means: "A city is a place, after <i>in</i>. Means is a tool, with no preposition."
          },
          clues: [
            { say: "<i>Urbe</i> ends in <b>-e</b>: no accusative.", eliminates: "acc" },
            { say: "Nobody moves away: she dines there.", eliminates: "from" }
          ],
          why: "Where does she dine? <i>In</i> with the ablative, beside a verb of staying or doing: <b>place where</b>." },
        { id: "c22-where-2", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Puerī", "nom", "puer"), IN(), T(n("agrum", "acc", "ager", { tag: "after in" })), P(v("currunt", "currō", "run"), ".")],
          translation: "The boys run <b>into the field</b>.",
          options: opts(["acc", "where", "from", "means"]), answer: "acc",
          whyNot: {
            where: "“In the field” would be <i>in agrō</i>. <i>Agrum</i> ends in <b>-um</b>: they run <b>into</b> it.",
            from: "“Out of the field” would be <i>ex agrō</i>. They run into it, not away.",
            means: "A field is a place, after <i>in</i>. Means is a tool, with no preposition."
          },
          clues: [
            { say: "They are not in the field yet.", eliminates: "where" },
            { say: "They are not leaving: <i>in</i>, not <i>ex</i>.", eliminates: "from" }
          ],
          why: "<i>Currunt</i> is a verb of motion, and <i>agrum</i> is <b>accusative</b>: <i>in</i> with the accusative is “<b>into</b>”." },
        { id: "c22-where-3", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Nautae", "nom", "nauta"), EX("ex"), T(n("nāve", "from", "nāvis")), IN(), n("aquam", "acc", "aqua", { tag: "after in" }), P(v("cadunt", "cadō", "fall"), ".")],
          translation: "Sailors fall <b>out of the ship</b> into the water.",
          options: opts(["from", "where", "acc", "sep"]), answer: "from",
          whyNot: {
            where: "Place where stands after <i>in</i> or <i>sub</i>. <i>Ex</i> is “out of”.",
            acc: "<i>Nāve</i> ends in <b>-e</b>: ablative. The accusative here is <i>aquam</i>.",
            sep: "Separation stands beside freeing, lacking or keeping away. Here the sailors <b>move</b>."
          },
          clues: [
            { say: "<i>Ex</i> is “out of”, not “in”.", eliminates: "where" },
            { say: "<i>Nāve</i> has no <b>-m</b>.", eliminates: "acc" }
          ],
          why: "They move out of one place, <i>ex nāve</i>, into another, <i>in aquam</i>. The first is <b>place from which</b>." },
        { id: "c22-where-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The mother works in <u>the cottage</u>.”" + GAP_PROMPT,
          words: [n("Māter", "nom", "māter"), IN(), T(n("casā", "where", "casa", { g: "cottage" })), P(v("labōrat", "labōrō", "works"), ".")],
          translation: "The mother works <b>in the cottage</b>.",
          options: forms(["casā", "casam", "casae", "casīs"]), answer: "casā",
          whyNot: {
            "casam": "<i>In casam</i> is “<b>into</b> the cottage”. She is there already.",
            "casae": "<i>Casae</i> is “of” or “to / for the cottage”, or several cottages. None of these stands after <i>in</i>.",
            "casīs": "<i>In casīs</i> is “in the cottages”: several."
          },
          clues: [
            { say: "She is not moving into it.", eliminates: "casam" },
            { say: "One cottage.", eliminates: "casīs" }
          ],
          why: "Working is no motion: <i>in</i> takes the ablative, <b>casā</b>. The long <b>-ā</b> says “in”; <b>-am</b> would say “into”." },
        { id: "c22-where-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The farmer is coming into <u>the city</u>.”" + GAP_PROMPT,
          words: [n("Agricola", "nom", "agricola"), IN(), T(n("urbem", "acc", "urbs", { tag: "after in" })), P(v("venit", "veniō", "is coming"), ".")],
          translation: "The farmer is coming <b>into the city</b>.",
          options: forms(["urbem", "urbe", "urbis", "urbī"]), answer: "urbem",
          whyNot: {
            "urbe": "<i>In urbe</i> is “<b>in</b> the city”: he would be there already.",
            "urbis": "<i>Urbis</i> is “of the city”. It never stands after <i>in</i>.",
            "urbī": "<i>Urbī</i> is the dative. English “to a place” is no dative in Latin."
          },
          clues: [
            { say: "The dative never stands after <i>in</i>.", eliminates: "urbī" },
            { say: "He is still moving: not “in” it yet.", eliminates: "urbe" }
          ],
          why: "<i>Venit</i> is a verb of motion: <i>in</i> with the accusative, <i>in <b>urbem</b></i>, “into the city”." },
        { id: "c22-where-6", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Ferrum", "nom", "ferrum", { g: "iron" }), SUB(), T(n("terrā", "where", "terra", { g: "ground" })), P(v("est", "sum", "is"), ".")],
          translation: "The iron is <b>under the ground</b>.",
          options: opts(["where", "from", "acc", "manner"]), answer: "where",
          whyNot: {
            from: "Place from which needs <i>ā</i>, <i>ab</i>, <i>dē</i> or <i>ex</i>. <i>Sub</i> is “under”.",
            acc: "The accusative would be <i>terram</i>. <i>Terrā</i> ends in a long <b>-ā</b>: ablative.",
            manner: "Manner says <b>how</b>: with care, with praise. The ground is a place."
          },
          clues: [
            { say: "The ground is a place. It does not tell how.", eliminates: "manner" },
            { say: "<i>Est</i>: nothing moves away.", eliminates: "from" }
          ],
          why: "<i>Sub</i>, “under”, with the ablative says where something lies: <b>place where</b>, as <i>in</i> does." },
        { id: "c22-where-7", type: "choice", shuffle: true, gap: true,
          prompt: "“Many animals live under <u>the water</u>.”" + GAP_PROMPT,
          words: [A(n("Multa", "nom", "multus"), "animālia"), n("animālia", "nom", "animal"), SUB(), T(n("aquā", "where", "aqua")), P(v("vīvunt", "vīvō", "live"), ".")],
          translation: "Many animals live <b>under the water</b>.",
          options: forms(["aquā", "aquam", "aquae", "aquārum"]), answer: "aquā",
          whyNot: {
            "aquam": "<i>Sub aquam</i> would say that they are moving there. They live there.",
            "aquae": "<i>Aquae</i> is “of” or “to / for the water”, or “the waters”. None of these stands after <i>sub</i>.",
            "aquārum": "<i>Aquārum</i> is “of the waters”. It never stands after <i>sub</i>."
          },
          clues: [
            { say: "They stay there: no motion.", eliminates: "aquam" },
            { say: "No “of” in the English.", eliminates: "aquārum" }
          ],
          why: "Living somewhere is no motion: <i>sub</i> takes the ablative, <b>aquā</b>. <i>In</i> works in the same way." },
        { id: "c22-where-8", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Animal", "nom", "animal"), SUB(), T(n("casam", "acc", "casa", { tag: "after sub" })), P(v("fugit", "fugiō", "flees"), ".")],
          translation: "The animal flees <b>under the house</b>.",
          options: opts(["acc", "where", "from", "agent"]), answer: "acc",
          whyNot: {
            where: "Place where would be <i>sub casā</i>: the animal would be under it already.",
            from: "The animal does flee, but <b>to</b> a place: <i>sub</i> is “under”, not “from”.",
            agent: "The agent is a person after <i>ā</i> or <i>ab</i>, beside a passive verb."
          },
          clues: [
            { say: "A house is no person.", eliminates: "agent" },
            { say: "It is not under the house yet.", eliminates: "where" }
          ],
          why: "The animal is moving there: <i>sub</i> with the <b>accusative</b>, <i>sub casam</i>. Once it is there, it is <i>sub casā</i>." },
        { id: "c22-where-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The city is beyond <u>the river</u>.”" + GAP_PROMPT,
          words: [n("Urbs", "nom", "urbs"), ULTRA(), T(n("flūmen", "acc", "flūmen", { tag: "after ultrā" })), P(v("est", "sum", "is"), ".")],
          translation: "The city is <b>beyond the river</b>.",
          options: forms(["flūmen", "flūmine", "flūminis", "flūminī"]), answer: "flūmen",
          whyNot: {
            "flūmine": "The ablative goes with <i>in</i> and <i>sub</i>. <i>Ultrā</i> takes the accusative.",
            "flūminis": "<i>Flūminis</i> is “of the river”. <i>Ultrā</i> never takes it.",
            "flūminī": "<i>Flūminī</i> is “to / for the river”. <i>Ultrā</i> never takes it."
          },
          clues: [
            { say: "No “of” in the English.", eliminates: "flūminis" },
            { say: "<i>Ultrā</i> takes the case that <i>trāns</i> and <i>per</i> take.", eliminates: "flūmine" }
          ],
          why: "<i>Ultrā</i>, “beyond”, takes the accusative, even where nothing moves. <i>Flūmen</i> is neuter: its object form is its subject form." },
        { id: "c22-where-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The field is <u>beyond</u> the mountains.” Which word fills the gap?",
          words: [n("Ager", "nom", "ager"), T(x("ultrā", "ultrā", "beyond")), n("montēs", "acc", "mōns", { tag: "after ultrā" }), P(v("est", "sum", "is"), ".")],
          translation: "The field is <b>beyond</b> the mountains.",
          options: forms(["ultrā", "in", "sub", "ante"]), answer: "ultrā",
          whyNot: {
            "in": "<i>In</i> is “in, on” or “into”. The field is on the other side.",
            "sub": "<i>Sub</i> is “under”. The field is on the other side.",
            "ante": "<i>Ante</i> is “before, in front of”: this side of the mountains."
          },
          clues: [
            { say: "The field does not lie under the mountains.", eliminates: "sub" },
            { say: "It is not in front of them.", eliminates: "ante" }
          ],
          why: "<b>Ultrā</b> with the accusative is “beyond, on the other side of”. English has it in “ultraviolet”: beyond violet." },
        { id: "c22-where-11", type: "choice", shuffle: true, gap: true,
          prompt: "“We stand in <u>the middle of</u> the city.”" + GAP_PROMPT,
          words: [IN("In"), T(A(n("mediā", "where", "medius"), "urbe")), n("urbe", "where", "urbs"), P(v("stāmus", "stō", "we stand"), ".")],
          translation: "We stand <b>in the middle of the city</b>.",
          options: forms(["mediā", "mediam", "mediō", "mediae"]), answer: "mediā",
          whyNot: {
            "mediam": "<i>Mediam</i> is accusative. <i>Urbe</i> is ablative: we stand there.",
            "mediō": "<i>Mediō</i> is masculine or neuter. <i>Urbs</i> is feminine.",
            "mediae": "Latin has no “of” here: “the middle of the city” is <i>media urbs</i>."
          },
          clues: [
            { say: "<i>Urbs, urbis</i> is feminine.", eliminates: "mediō" },
            { say: "We stand there: no motion, no <b>-am</b>.", eliminates: "mediam" }
          ],
          why: "<i>Medius</i> is an adjective: it agrees with <i>urbe</i>, ablative and feminine: <i>in <b>mediā</b> urbe</i>, “in the middle of the city”." },
        { id: "c22-where-12", type: "choice", shuffle: true,
          prompt: "Which words mean “in the middle of the road”?",
          options: forms(["in mediā viā", "in mediam viam", "ex mediā viā", "in mediā vītā"]), answer: "in mediā viā",
          whyNot: {
            "in mediam viam": "<b>-am</b> twice: the accusative, “<b>into</b> the middle of the road”.",
            "ex mediā viā": "<i>Ex</i> is “out of”: “out of the middle of the road”.",
            "in mediā vītā": "<i>Vītā</i> is from <i>vīta</i>, “life”: “in the middle of life”."
          },
          clues: [
            { say: "<i>Vīta</i> is “life”. “Road” is <i>via</i>.", eliminates: "in mediā vītā" },
            { say: "<i>Ex</i> is “out of”.", eliminates: "ex mediā viā" }
          ],
          why: "<i>In</i> with two long <b>-ā</b>s: the ablative, so “in”. <i>Mediā</i> agrees with <i>viā</i>: “the middle <b>of</b> the road”." },
        { id: "c22-where-13", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Cīvēs", "nom", "cīvis"), IN(), T(n("agrīs", "where", "ager")), P(v("labōrant", "labōrō", "work"), ".")],
          translation: "The citizens work <b>in the fields</b>.",
          options: opts(["where", "acc", "time", "means"]), answer: "where",
          whyNot: {
            acc: "“Into the fields” would be <i>in agrōs</i>, beside a verb of motion.",
            time: "A field is a place, not a time. “On that day” would be <i>eō diē</i>, with no <i>in</i>.",
            means: "The fields are not their tool: they work <b>in</b> them."
          },
          clues: [
            { say: "<i>Labōrant</i> is no motion.", eliminates: "acc" },
            { say: "A field is no time word.", eliminates: "time" }
          ],
          why: "Where do they work? <i>In agrīs</i>: the ablative plural after <i>in</i>, <b>place where</b>." },
        { id: "c22-where-14", type: "choice", shuffle: true,
          prompt: "Which sentence says that someone goes <b>into</b> the water?",
          options: forms(["Puer in aquam currit.", "Puer in aquā stat.", "Puer ex aquā venit.", "Puer sub aquā est."]), answer: "Puer in aquam currit.",
          whyNot: {
            "Puer in aquā stat.": "He is <b>in</b> the water already: a long <b>-ā</b>, and no motion.",
            "Puer ex aquā venit.": "<i>Ex</i>: he comes <b>out of</b> the water.",
            "Puer sub aquā est.": "<i>Sub</i>: he is <b>under</b> the water already."
          },
          clues: [
            { say: "One of them is coming out: <i>ex</i>.", eliminates: "Puer ex aquā venit." },
            { say: "“Into” needs a verb of motion: not <i>stat</i>.", eliminates: "Puer in aquā stat." }
          ],
          why: "“Into” needs two signs: a verb of motion, <i>currit</i>, and the accusative after <i>in</i>: <i>in aqu<b>am</b></i>." },
        { id: "c22-where-15", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Poēta", "nom", "poēta"), IN("in", "on"), T(n("monte", "where", "mōns")), n("carmina", "acc", "carmen"), P(v("scrībit", "scrībō", "writes"), ".")],
          translation: "The poet writes poems <b>on the mountain</b>.",
          options: opts(["where", "from", "acc", "manner"]), answer: "where",
          whyNot: {
            from: "“Down from the mountain” would be <i>dē monte</i>. The poet stays there.",
            acc: "<i>Monte</i> ends in <b>-e</b>: ablative. The accusative here is <i>carmina</i>.",
            manner: "Manner says how the poet writes, for example with care. A mountain is a place."
          },
          clues: [
            { say: "A mountain is a place, not a way of writing.", eliminates: "manner" },
            { say: "The poet does not leave: no <i>dē</i>, no <i>ex</i>.", eliminates: "from" }
          ],
          why: "<i>In</i> with the ablative can be “<b>on</b>” too: <i>in monte</i>. It still says where: <b>place where</b>." },
        { id: "c22-where-16", type: "choice", shuffle: true, gap: true,
          prompt: "“The ship is in the middle of <u>the sea</u>.”" + GAP_PROMPT,
          words: [n("Nāvis", "nom", "nāvis"), IN(), A(n("mediō", "where", "medius"), "marī"), T(n("marī", "where", "mare")), P(v("est", "sum", "is"), ".")],
          translation: "The ship is <b>in the middle of the sea</b>.",
          options: forms(["marī", "mare", "maribus", "maria"]), answer: "marī",
          whyNot: {
            "mare": "<i>In mare</i> would be “into the sea”, and <i>mediō</i> does not agree with it.",
            "maribus": "<i>Maribus</i> is the ablative, but of several seas: <i>in mediīs maribus</i>.",
            "maria": "<i>Maria</i> is several seas, and no ablative."
          },
          clues: [
            { say: "One sea: no <b>-ibus</b>.", eliminates: "maribus" },
            { say: "The ship is not moving into it.", eliminates: "mare" }
          ],
          why: "<i>Mediō</i> and its noun agree: ablative and neuter. The ablative of <i>mare</i> is <b>marī</b>: <i>in mediō marī</i>." }
      ] },
    /* ============================ FILE 6 ============================ */
    {
      id: "c22-jobs", n: 6, title: "The Ablative’s Nine Jobs", notebook: "c22-ablatives",
      blurb: "One case, nine jobs. Look in front.",
      briefing: [
        { mood: "wave",
          say: "You know eight jobs of the ablative, Detective. <b>Place where</b> makes nine. Here they stand side by side." },
        { mood: "point",
          say: "One is easy to miss. After a number like <i>trēs</i>, “of” is <i>ex</i> or <i>dē</i>: <i>trēs ex fēminīs</i>, “three of the women”. Nobody leaves the group." },
        { mood: "think", show: "recap",
          say: "One sign can have two jobs. <i>Cum</i>: with a person, or how. <i>Ā</i>: by a person, or away from a place. What kind of noun follows?" },
        { mood: "point", point: "notebook", chart: "c22-ablatives",
          say: "All nine stand in one table in your <b>Notebook</b>, each with its question and an example." },
        { mood: "search",
          say: "Is there a preposition? What kind of noun is it? Begin!" }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "where", text: "in, sub: where" },
          { k: "agent", text: "ā / ab: a person, by whom; a place, from where" },
          { k: "number", text: "ex, dē: from where; after a number, of whom" },
          { k: "accomp", text: "cum: a person, with whom; else how" },
          { k: "means", text: "no preposition: by what, when, or from what" }
        ]
      },
      questions: [
        { id: "c22-jobs-1", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [S(n("Puella", "nom", "puella")), AB("ā"), T(n("mātre", "agent", "māter")), P(pv("docētur", "doceō", "is taught"), ".")],
          translation: "The girl is taught <b>by her mother</b>.",
          options: opts(["agent", "from", "sep", "accomp"]), answer: "agent",
          whyNot: {
            from: "A mother is no place, and nobody moves. <i>Docētur</i> is passive.",
            sep: "Nobody is freed or kept away. <i>Docētur</i> is “is taught”.",
            accomp: "“With her mother” would be <i>cum mātre</i>."
          },
          clues: [
            { say: "“With” someone is <i>cum</i>, not <i>ā</i>.", eliminates: "accomp" },
            { say: "Nobody moves away from a place.", eliminates: "from" }
          ],
          why: "<i>Docētur</i> is passive, and <i>ā</i> stands before a person: she does the teaching. That is the <b>agent</b>." },
        { id: "c22-jobs-2", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Frāter", "nom", "frāter"), AB("ab"), T(n("agrō", "from", "ager")), P(v("venit", "veniō", "is coming"), ".")],
          translation: "The brother is coming <b>from the field</b>.",
          options: opts(["from", "agent", "where", "sep"]), answer: "from",
          whyNot: {
            agent: "A field is no person, and <i>venit</i> is active.",
            where: "“In the field” would be <i>in agrō</i>. He is coming <b>away</b> from it.",
            sep: "Separation stands beside freeing, lacking or keeping away. <i>Venit</i> is motion."
          },
          clues: [
            { say: "A field can do nothing: it is no person.", eliminates: "agent" },
            { say: "He is no longer in the field.", eliminates: "where" }
          ],
          why: "<i>Ab</i> with a place, beside a verb of motion: from <b>where</b>? The brother moves away from the field: <b>place from which</b>." },
        { id: "c22-jobs-3", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Discipulus", "nom", "discipulus"), CUM(), T(n("studiō", "manner", "studium", { g: "eagerness, zeal" })), P(v("legit", "legō", "reads"), ".")],
          translation: "The student reads <b>with eagerness</b>.",
          options: opts(["manner", "accomp", "means", "where"]), answer: "manner",
          whyNot: {
            accomp: "Eagerness is no person who comes along.",
            means: "Eagerness is no tool, and means has no <i>cum</i>.",
            where: "Eagerness is no place, and there is no <i>in</i>."
          },
          clues: [
            { say: "Eagerness is no place.", eliminates: "where" },
            { say: "Eagerness is no person.", eliminates: "accomp" }
          ],
          why: "<b>How</b> does the student read? <i>Cum</i> with a feeling or a way of acting: the ablative of <b>manner</b>." },
        { id: "c22-jobs-4", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Puer", "nom", "puer"), CUM(), T(n("patre", "accomp", "pater")), P(v("nāvigat", "nāvigō", "sails"), ".")],
          translation: "The boy sails <b>with his father</b>.",
          options: opts(["accomp", "manner", "agent", "means"]), answer: "accomp",
          whyNot: {
            manner: "A father is a person, not a way of sailing.",
            agent: "The agent stands after <i>ā</i> or <i>ab</i>, beside a passive verb.",
            means: "A father is no tool, and means has no <i>cum</i>."
          },
          clues: [
            { say: "<i>Nāvigat</i> is active, and there is no <i>ā</i>.", eliminates: "agent" },
            { say: "A father is no tool or ship.", eliminates: "means" }
          ],
          why: "<i>Cum</i> can tell how, as in “with care”. Here it stands before a person: with <b>whom</b>? The ablative of <b>accompaniment</b>." },
        { id: "c22-jobs-5", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Nauta", "nom", "nauta"), n("nāvem", "acc", "nāvis"), T(n("manibus", "means", "manus")), P(v("movet", "moveō", "moves"), ".")],
          translation: "The sailor moves the ship <b>with his hands</b>.",
          options: opts(["means", "accomp", "manner", "time"]), answer: "means",
          whyNot: {
            accomp: "Hands are no company, and “with” someone would be <i>cum</i>.",
            manner: "Hands are things, not a feeling or a way of acting.",
            time: "Hands say nothing about when."
          },
          clues: [
            { say: "It does not say when.", eliminates: "time" },
            { say: "“With” a person would need <i>cum</i>.", eliminates: "accomp" }
          ],
          why: "The hands are his tool, a thing, with no preposition: by or with <b>what</b>? The ablative of <b>means</b>." },
        { id: "c22-jobs-6", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [A(n("Tertiō", "abl", "tertius"), "annō"), T(n("annō", "time", "annus")), n("nāvis", "nom", "nāvis"), P(v("vēnit", "veniō", "came"), ".")],
          translation: "<b>In the third year</b> the ship came.",
          options: opts(["time", "where", "means", "number"]), answer: "time",
          whyNot: {
            where: "A year is no place, and there is no <i>in</i> or <i>sub</i> in the Latin.",
            means: "A year is no tool.",
            number: "<i>Tertiō</i> is “third”, an adjective. And there is no <i>ex</i> or <i>dē</i> after it."
          },
          clues: [
            { say: "No <i>ex</i>, no <i>dē</i>: nothing is counted out of a group.", eliminates: "number" },
            { say: "A year is no place.", eliminates: "where" }
          ],
          why: "<i>Annō</i> is a time word, with no preposition: <b>when</b>? English says “in” the year; Latin needs no word for it." },
        { id: "c22-jobs-7", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Ūnus", "nom", "ūnus"), EX("ex"), T(n("poētīs", "number", "poēta")), NON(), P(v("vēnit", "veniō", "came"), ".")],
          translation: "One <b>of the poets</b> did not come.",
          options: opts(["number", "from", "sep", "accomp"]), answer: "number",
          whyNot: {
            from: "Poets are no place. <i>Ex</i> does not say where he came from: it follows <i>ūnus</i>.",
            sep: "Nobody is freed or kept away from the poets.",
            accomp: "“With the poets” would be <i>cum poētīs</i>."
          },
          clues: [
            { say: "“With” would be <i>cum</i>.", eliminates: "accomp" },
            { say: "What stands before <i>ex</i>? No verb of freeing.", eliminates: "sep" }
          ],
          why: "After a number like <i>ūnus</i>, “of” the group is <i>ex</i> or <i>dē</i> with the ablative: <i>ūnus ex poētīs</i>. Here nobody moves out of a place." },
        { id: "c22-jobs-8", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Duae", "nom", "duo"), DE("dē"), T(n("nāvibus", "number", "nāvis")), A(n("novae", "nom", "novus"), "Duae"), P(v("sunt", "sum", "are"), ".")],
          translation: "Two <b>of the ships</b> are new.",
          options: opts(["number", "from", "where", "means"]), answer: "number",
          whyNot: {
            from: "Nothing comes down from the ships: <i>sunt</i> is no motion.",
            where: "“On the ships” would be <i>in nāvibus</i>.",
            means: "Means has no preposition, and nothing is done here."
          },
          clues: [
            { say: "<i>Sunt</i>: nothing moves.", eliminates: "from" },
            { say: "“In” or “on” would be <i>in</i>.", eliminates: "where" }
          ],
          why: "<i>Duae</i> is a number: two <b>of</b> the group. <i>Dē nāvibus</i> names the group they belong to." },
        { id: "c22-jobs-9", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Medicus", "nom", "medicus"), n("puerum", "acc", "puer"), T(n("morbō", "sep", "morbus")), P(v("līberat", "līberō", "frees"), ".")],
          translation: "The doctor frees the boy <b>from illness</b>.",
          options: opts(["sep", "means", "from", "agent"]), answer: "sep",
          whyNot: {
            means: "Illness is no tool of the doctor. The boy is freed <b>from</b> it.",
            from: "Illness is no place, and nobody moves away.",
            agent: "<i>Līberat</i> is active, and illness is no person."
          },
          clues: [
            { say: "The doctor acts: <i>līberat</i> is active.", eliminates: "agent" },
            { say: "Nobody walks out of a place.", eliminates: "from" }
          ],
          why: "<i>Līberō</i> is a verb of freeing: from <b>what</b>? A thing stands beside it with no preposition: <b>separation</b>." },
        { id: "c22-jobs-10", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Nāvēs", "nom", "nāvis"), IN(), T(n("flūmine", "where", "flūmen")), P(v("stant", "stō", "stand"), ".")],
          translation: "The ships stand <b>in the river</b>.",
          options: opts(["where", "from", "time", "means"]), answer: "where",
          whyNot: {
            from: "“Out of the river” would be <i>ex flūmine</i>. The ships stand still.",
            time: "A river is no time word.",
            means: "The river is not a tool, and means has no preposition."
          },
          clues: [
            { say: "It does not say when.", eliminates: "time" },
            { say: "<i>Stant</i>: the ships do not move away.", eliminates: "from" }
          ],
          why: "<i>In</i> with the ablative, beside a verb of standing still: <b>where</b>? The ablative of place where, job nine." },
        { id: "c22-jobs-11", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Urbs", "nom", "urbs"), SUB(), T(n("monte", "where", "mōns")), P(v("est", "sum", "is"), ".")],
          translation: "The city is <b>at the foot of the mountain</b>.",
          options: opts(["where", "from", "accomp", "sep"]), answer: "where",
          whyNot: {
            from: "“Down from the mountain” would be <i>dē monte</i>, with a verb of motion.",
            accomp: "A mountain is no companion, and there is no <i>cum</i>.",
            sep: "Nobody is freed or kept away. <i>Est</i> is only “is”."
          },
          clues: [
            { say: "No <i>cum</i> here.", eliminates: "accomp" },
            { say: "<i>Est</i>: the city does not move.", eliminates: "from" }
          ],
          why: "<i>Sub monte</i>, “under the mountain”: at its foot. <i>Sub</i> with the ablative says <b>where</b>, just as <i>in</i> does." },
        { id: "c22-jobs-12", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Senex", "nom", "senex"), A(n("aequō", "abl", "aequus", { g: "calm" }), "animō"), T(n("animō", "manner", "animus", { g: "mind" })), P(v("labōrat", "labōrō", "works"), ".")],
          translation: "The old man works <b>with a calm mind</b>.",
          options: opts(["manner", "means", "accomp", "time"]), answer: "manner",
          whyNot: {
            means: "He does not use his mind as a tool here: “calm” tells <b>how</b> he works.",
            accomp: "A calm mind is no person who comes along.",
            time: "A mind is no time word."
          },
          clues: [
            { say: "It does not say when.", eliminates: "time" },
            { say: "It is not a companion.", eliminates: "accomp" }
          ],
          why: "<b>How</b> does he work? With an adjective beside the noun, <i>cum</i> may drop out: <i>aequō animō</i>. It is still <b>manner</b>." },
        { id: "c22-jobs-13", type: "choice", shuffle: true,
          prompt: "Which sentence tells <b>by what means</b> she writes?",
          options: forms(["Puella manū scrībit.", "Puella cum cūrā scrībit.", "Puella in casā scrībit.", "Puella cum mātre scrībit."]), answer: "Puella manū scrībit.",
          whyNot: {
            "Puella cum cūrā scrībit.": "<i>Cum cūrā</i>, “with care”, tells <b>how</b> she writes: manner.",
            "Puella in casā scrībit.": "<i>In casā</i> tells <b>where</b> she writes.",
            "Puella cum mātre scrībit.": "<i>Cum mātre</i> tells <b>with whom</b> she writes."
          },
          clues: [
            { say: "A person beside <i>cum</i> is company.", eliminates: "Puella cum mātre scrībit." },
            { say: "<i>In</i> tells where.", eliminates: "Puella in casā scrībit." }
          ],
          why: "<i>Manū</i>, “by hand”: a thing she uses, with no preposition: the ablative of <b>means</b>." },
        { id: "c22-jobs-14", type: "choice", shuffle: true,
          prompt: "Which sentence tells <b>when</b> they work?",
          options: forms(["Prīmā hōrā labōrant.", "Cum amīcīs labōrant.", "In viā labōrant.", "Cum cūrā labōrant."]), answer: "Prīmā hōrā labōrant.",
          whyNot: {
            "Cum amīcīs labōrant.": "<i>Cum amīcīs</i> tells <b>with whom</b> they work.",
            "In viā labōrant.": "<i>In viā</i> tells <b>where</b> they work.",
            "Cum cūrā labōrant.": "<i>Cum cūrā</i>, “with care”, tells <b>how</b> they work."
          },
          clues: [
            { say: "<i>In</i> with a place: where.", eliminates: "In viā labōrant." },
            { say: "Friends are company.", eliminates: "Cum amīcīs labōrant." }
          ],
          why: "<i>Prīmā hōrā</i>, “at the first hour”: a time word in the ablative, with no preposition: <b>time when</b>." },
        { id: "c22-jobs-15", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher moves the students <u>with words</u>.” What fills the gap?",
          words: [n("Magister", "nom", "magister"), n("discipulōs", "acc", "discipulus"), T(n("verbīs", "means", "verbum")), P(v("movet", "moveō", "moves"), ".")],
          translation: "The teacher moves the students <b>with words</b>.",
          options: forms(["verbīs", "cum verbīs", "ā verbīs", "verba"]), answer: "verbīs",
          whyNot: {
            "cum verbīs": "<i>Cum</i> is “with” a person who comes along, or how. Words are his tool here.",
            "ā verbīs": "<i>Ā verbīs</i> is “away from the words”.",
            "verba": "<i>Verba</i> is “words” as the subject or the object: no “with” or “by”."
          },
          clues: [
            { say: "He moves the students, not the words.", eliminates: "verba" },
            { say: "Nothing moves away from the words.", eliminates: "ā verbīs" }
          ],
          why: "Words are the tool he uses: the ablative of <b>means</b> stands alone. English needs “with” or “by”; Latin needs the ending." },
        { id: "c22-jobs-16", type: "choice", shuffle: true, gap: true,
          prompt: "“The country is defended <u>by the citizens</u>.” What fills the gap?",
          words: [S(n("Patria", "nom", "patria")), T(n("ā cīvibus", "agent", "cīvis", { g: "ā, by; cīvis, citizen" })), P(pv("dēfenditur", "dēfendō", "is defended"), ".")],
          translation: "The country is defended <b>by the citizens</b>.",
          options: forms(["ā cīvibus", "cīvibus", "cum cīvibus", "sine cīvibus"]), answer: "ā cīvibus",
          whyNot: {
            "cīvibus": "Alone it is “for the citizens”, or a tool. Citizens are persons: “by” them needs <i>ā</i>.",
            "cum cīvibus": "<i>Cum cīvibus</i> is “together <b>with</b> the citizens”, not “by” them.",
            "sine cīvibus": "<i>Sine cīvibus</i> is “<b>without</b> the citizens”."
          },
          clues: [
            { say: "“By”, not “with”.", eliminates: "cum cīvibus" },
            { say: "“By”, not “without”.", eliminates: "sine cīvibus" }
          ],
          why: "The citizens are persons, and <i>dēfenditur</i> is passive: the <b>agent</b>, with <i>ā</i> or <i>ab</i>. A thing would stand alone: means." }
      ] },
    /* ============================ FILE 7 ============================ */
    {
      id: "c22-words", n: 7, title: "Fire, Iron and New Words",
      blurb: "Once, immediately, beyond: twenty new words.",
      briefing: [
        { mood: "wave",
          say: "New nouns: <i>ferrum</i> “iron”, <i>ignis</i> “fire”, <i>modus</i> “way, limit”, beside <i>rēs, diēs, spēs, fidēs</i> and <i>rēs pūblica</i>." },
        { mood: "point",
          say: "New adjectives: <i>aequus</i> “level, calm, just”; <i>fēlīx</i> “lucky, happy”; <i>incertus</i> “uncertain”; <i>Latīnus</i> “Latin”; <i>medius</i> “middle”." },
        { mood: "think", show: "recap",
          say: "New verbs: <i>cernō</i> “perceive”; <i>ēripiō</i> “snatch away, rescue”; <i>tollō</i> “lift, take away”. Look at the odd parts of <i>tollō</i>." },
        { mood: "point",
          say: "<i>Inquit</i>, “he / she says” or “said”, stands <b>inside</b> the speaker’s words: <i>“Pāx,” inquit, “bona est.”</i>" },
        { mood: "search",
          say: "And three small ones: <i>quondam</i> “once”, <i>prōtinus</i> “immediately”, <i>ultrā</i> “beyond”. Let’s learn them, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "ferrum (iron); ignis (fire); modus (way)" },
          { k: "nom", text: "aequus (just); fēlīx (lucky)" },
          { k: "verb", text: "cernō, crēvī, crētum (perceive)" },
          { k: "verb", text: "ēripiō, ēripuī, ēreptum (rescue)" },
          { k: "verb", text: "tollō, sustulī, sublātum (lift)" }
        ]
      },
      questions: [
        { id: "c22-words-1", type: "choice", shuffle: true,
          prompt: "Which word means “iron”?",
          options: forms(["ferrum", "factum", "flūmen", "frūctus"]), answer: "ferrum",
          whyNot: {
            "factum": "<i>Factum</i> is “deed, act”.",
            "flūmen": "<i>Flūmen</i> is “river”.",
            "frūctus": "<i>Frūctus</i> is “fruit”."
          },
          clues: [
            { say: "<i>Flūmen</i> flows: it is the river.", eliminates: "flūmen" },
            { say: "<i>Frūctus</i> grows: it is “fruit”.", eliminates: "frūctus" }
          ],
          why: "<b>Ferrum, ferrī</b>, n., is “iron”, and a thing made of iron, a “sword”. The chemical symbol for iron, Fe, comes from it." },
        { id: "c22-words-2", type: "choice", shuffle: true, gap: true,
          prompt: "“We see <u>a fire</u> on the mountain.” Which word fills the gap?",
          words: [T(n("Ignem", "acc", "ignis")), IN("in", "on"), n("monte", "where", "mōns"), P(v("vidēmus", "videō", "we see"), ".")],
          translation: "We see <b>a fire</b> on the mountain.",
          options: forms(["Ignem", "Urbem", "Hominem", "Nūbem"]), answer: "Ignem",
          whyNot: {
            "Urbem": "<i>Urbs</i> is “city”.",
            "Hominem": "<i>Homō</i> is “human being, man”.",
            "Nūbem": "<i>Nūbēs</i> is “cloud”."
          },
          clues: [
            { say: "It is no person.", eliminates: "Hominem" },
            { say: "It is not a city.", eliminates: "Urbem" }
          ],
          why: "<b>Ignis, ignis</b>, m., is “fire”: English “ignite” comes from it. It is an i-stem like <i>cīvis</i>: “of the fires” is <i>ignium</i>." },
        { id: "c22-words-3", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>In that way</u> the boy helps his friends.” Which word fills the gap?",
          words: [A(n("Eō", "abl", "is"), "modō"), T(n("modō", "manner", "modus")), n("puer", "nom", "puer"), n("amīcōs", "acc", "amīcus"), P(v("iuvat", "iuvō", "helps"), ".")],
          translation: "<b>In that way</b> the boy helps his friends.",
          options: forms(["modō", "annō", "diē", "tempore"]), answer: "modō",
          whyNot: {
            "annō": "<i>Eō annō</i> is “in that year”: when, not how.",
            "diē": "<i>Eō diē</i> is “on that day”: when, not how.",
            "tempore": "<i>Eō tempore</i> is “at that time”: when, not how."
          },
          clues: [
            { say: "How, not when: no day.", eliminates: "diē" },
            { say: "How, not when: no year.", eliminates: "annō" }
          ],
          why: "<b>Modus, modī</b>, m., is “way, manner”, and also “measure, limit”. <i>Eō modō</i> tells <b>how</b>: the ablative of manner." },
        { id: "c22-words-4", type: "choice", shuffle: true,
          prompt: "Which word means “trust, loyalty”?",
          options: forms(["fidēs", "spēs", "rēs", "diēs"]), answer: "fidēs",
          whyNot: {
            "spēs": "<i>Spēs</i> is “hope”.",
            "rēs": "<i>Rēs</i> is “thing, matter, affair”.",
            "diēs": "<i>Diēs</i> is “day”."
          },
          clues: [
            { say: "<i>Diēs</i> is “day”.", eliminates: "diēs" },
            { say: "<i>Rēs</i> is “thing”.", eliminates: "rēs" }
          ],
          why: "<b>Fidēs, fideī</b>, f., is “trust, loyalty, faith”, and a “promise”. English “fidelity” comes from it." },
        { id: "c22-words-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The young man has great <u>hope</u>.” Which word fills the gap?",
          words: [n("Adulēscēns", "nom", "adulēscēns"), A(n("magnam", "acc", "magnus"), "spem"), T(n("spem", "acc", "spēs")), P(v("habet", "habeō", "has"), ".")],
          translation: "The young man has great <b>hope</b>.",
          options: forms(["spem", "fidem", "rem", "mentem"]), answer: "spem",
          whyNot: {
            "fidem": "<i>Fidēs</i> is “trust, loyalty”.",
            "rem": "<i>Rēs</i> is “thing, affair”.",
            "mentem": "<i>Mēns</i> is “mind”."
          },
          clues: [
            { say: "<i>Mēns</i> is “mind”.", eliminates: "mentem" },
            { say: "<i>Fidēs</i> is “trust”.", eliminates: "fidem" }
          ],
          why: "<b>Spēs, speī</b>, f., is “hope”. English “despair” grew from the same root: to have no hope left." },
        { id: "c22-words-6", type: "choice", shuffle: true,
          prompt: "Which word means “thing, matter, affair”?",
          options: forms(["rēs", "rēx", "gēns", "ars"]), answer: "rēs",
          whyNot: {
            "rēx": "<i>Rēx</i> is “king”.",
            "gēns": "<i>Gēns</i> is “clan, nation”.",
            "ars": "<i>Ars</i> is “art, skill”."
          },
          clues: [
            { say: "<i>Rēx</i>, with an <b>x</b>, is the king.", eliminates: "rēx" },
            { say: "<i>Ars</i> is “art”.", eliminates: "ars" }
          ],
          why: "<b>Rēs, reī</b>, f., is almost anything: “thing, matter, affair, business”. English “real” comes from it." },
        { id: "c22-words-7", type: "choice", shuffle: true,
          prompt: "Which of these means “the state, the republic”?",
          options: forms(["rēs pūblica", "rēs", "vulgus", "senātus"]), answer: "rēs pūblica",
          whyNot: {
            "rēs": "<i>Rēs</i> alone is “thing, matter, affair”. The state needs both words.",
            "vulgus": "<i>Vulgus</i> is “the common people, the crowd”.",
            "senātus": "<i>Senātus</i> is “the senate”: one part of the state."
          },
          clues: [
            { say: "<i>Senātus</i> is the senate.", eliminates: "senātus" },
            { say: "<i>Vulgus</i> is the crowd.", eliminates: "vulgus" }
          ],
          why: "Word for word “the public thing”: what belongs to all the citizens, <b>the state</b>. English “republic” is this very word." },
        { id: "c22-words-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The first <u>day</u> was good.” Which word fills the gap?",
          words: [A(n("Prīmus", "nom", "prīmus"), "diēs"), T(n("diēs", "nom", "diēs")), A(n("bonus", "nom", "bonus"), "diēs"), P(v("erat", "sum", "was"), ".")],
          translation: "The first <b>day</b> was good.",
          options: forms(["diēs", "annus", "liber", "modus"]), answer: "diēs",
          whyNot: {
            "annus": "<i>Annus</i> is “year”.",
            "liber": "<i>Liber</i> is “book”.",
            "modus": "<i>Modus</i> is “way, manner”."
          },
          clues: [
            { say: "<i>Liber</i> is “book”.", eliminates: "liber" },
            { say: "<i>Annus</i> is “year”.", eliminates: "annus" }
          ],
          why: "<b>Diēs, diēī</b>, m., is “day”. It hides in <i>hodiē</i>, “today”, and in English “diary”: a book with a page for each day." },
        { id: "c22-words-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The judge is <u>just</u>.” Which word fills the gap?",
          words: [n("Iūdex", "nom", "iūdex"), T(A(n("aequus", "nom", "aequus", { g: "just" }), "Iūdex")), P(v("est", "sum", "is"), ".")],
          translation: "The judge is <b>just</b>.",
          options: forms(["aequus", "ācer", "avārus", "acerbus"]), answer: "aequus",
          whyNot: {
            "ācer": "<i>Ācer</i> is “sharp, keen, fierce”.",
            "avārus": "<i>Avārus</i> is “greedy”.",
            "acerbus": "<i>Acerbus</i> is “harsh, bitter”."
          },
          clues: [
            { say: "<i>Avārus</i> is “greedy”.", eliminates: "avārus" },
            { say: "<i>Acerbus</i> is “harsh”.", eliminates: "acerbus" }
          ],
          why: "<b>Aequus, aequa, aequum</b> is “level, even”; so a road is level, a mind calm, a judge just. English “equal” comes from it." },
        { id: "c22-words-10", type: "choice", shuffle: true,
          prompt: "“Lucky, happy” has one subject form for all three genders. Which entry is it?",
          options: forms(["fēlīx, (gen.) fēlīcis", "ingēns, (gen.) ingentis", "ācer, ācris, ācre", "fortis, forte"]), answer: "fēlīx, (gen.) fēlīcis",
          whyNot: {
            "ingēns, (gen.) ingentis": "One subject form for all three too, but it means “huge”.",
            "ācer, ācris, ācre": "Three forms, one for each gender: “sharp, keen”.",
            "fortis, forte": "Two forms, <i>forte</i> for the neuter: “strong, brave”."
          },
          clues: [
            { say: "<i>Ācer</i> has three forms: one for each gender.", eliminates: "ācer, ācris, ācre" },
            { say: "<i>Fortis</i> is “brave”.", eliminates: "fortis, forte" }
          ],
          why: "<b>Fēlīx</b> goes like <i>potēns</i>: one nominative for all, so the entry gives the genitive, <i>fēlīcis</i>. <i>Puer fēlīx, rēs fēlīx</i>." },
        { id: "c22-words-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The plan is <u>uncertain</u>.” Which word fills the gap?",
          words: [n("Cōnsilium", "nom", "cōnsilium"), T(A(n("incertum", "nom", "incertus"), "Cōnsilium")), P(v("est", "sum", "is"), ".")],
          translation: "The plan is <b>uncertain</b>.",
          options: forms(["incertum", "certum", "difficile", "commūne"]), answer: "incertum",
          whyNot: {
            "certum": "<i>Certum</i> is the opposite: “certain, sure”.",
            "difficile": "<i>Difficile</i> is “difficult”.",
            "commūne": "<i>Commūne</i> is “common, shared”."
          },
          clues: [
            { say: "<i>Difficile</i> is “difficult”.", eliminates: "difficile" },
            { say: "<i>Commūne</i> is “shared”.", eliminates: "commūne" }
          ],
          why: "<b>Incertus, incerta, incertum</b>: <i>in-</i>, “not”, and <i>certus</i>, “certain”. English “uncertain” is built in the same way." },
        { id: "c22-words-12", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl reads <u>Latin</u> books.” Which word fills the gap?",
          words: [n("Puella", "nom", "puella"), n("librōs", "acc", "liber"), T(A(n("Latīnōs", "acc", "Latīnus"), "librōs")), P(v("legit", "legō", "reads"), ".")],
          translation: "The girl reads <b>Latin</b> books.",
          options: forms(["Latīnōs", "Graecōs", "longōs", "antīquōs"]), answer: "Latīnōs",
          whyNot: {
            "Graecōs": "<i>Graecus</i> is “Greek”.",
            "longōs": "<i>Longus</i> is “long”.",
            "antīquōs": "<i>Antīquus</i> is “old, ancient”."
          },
          clues: [
            { say: "Not Greek books.", eliminates: "Graecōs" },
            { say: "The English says nothing about how old they are.", eliminates: "antīquōs" }
          ],
          why: "<b>Latīnus, Latīna, Latīnum</b> is “Latin”: <i>librī Latīnī</i>, <i>litterae Latīnae</i>, <i>verba Latīna</i>." },
        { id: "c22-words-13", type: "choice", shuffle: true,
          prompt: "Which word means “middle, the middle of”?",
          options: forms(["medius", "medicus", "mundus", "meus"]), answer: "medius",
          whyNot: {
            "medicus": "<i>Medicus</i> is “doctor”.",
            "mundus": "<i>Mundus</i> is “world”.",
            "meus": "<i>Meus</i> is “my”."
          },
          clues: [
            { say: "<i>Medicus</i> has medicine: the doctor.", eliminates: "medicus" },
            { say: "<i>Meus</i> is “my”.", eliminates: "meus" }
          ],
          why: "<b>Medius, media, medium</b> is “middle”. Beside a noun it is “the middle <b>of</b>”: <i>medius diēs</i>, “the middle of the day”. English “medium” is this word." },
        { id: "c22-words-14", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Once</u> the city was small.” Which word fills the gap?",
          words: [T(x("Quondam", "quondam", "once, formerly")), n("urbs", "nom", "urbs"), A(n("parva", "nom", "parvus"), "urbs"), P(v("erat", "sum", "was"), ".")],
          translation: "<b>Once</b> the city was small.",
          options: forms(["Quondam", "Semper", "Numquam", "Iterum"]), answer: "Quondam",
          whyNot: {
            "Semper": "<i>Semper</i> is “always”.",
            "Numquam": "<i>Numquam</i> is “never”.",
            "Iterum": "<i>Iterum</i> is “again, a second time”."
          },
          clues: [
            { say: "<i>Semper</i> is “always”.", eliminates: "Semper" },
            { say: "<i>Numquam</i> is “never”.", eliminates: "Numquam" }
          ],
          why: "<b>Quondam</b> is “once, formerly”: a time that is over. It is an adverb: it never changes its ending." },
        { id: "c22-words-15", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>On the other side of</u> the sea is Greece.” Which word fills the gap?",
          words: [T(x("Ultrā", "ultrā", "on the other side of, beyond")), n("mare", "acc", "mare", { tag: "after ultrā" }), n("Graecia", "nom", "Graecia"), P(v("est", "sum", "is"), ".")],
          translation: "<b>On the other side of</b> the sea is Greece.",
          options: forms(["Ultrā", "Propter", "Contrā", "Inter"]), answer: "Ultrā",
          whyNot: {
            "Propter": "<i>Propter</i> is “because of”.",
            "Contrā": "<i>Contrā</i> is “against”.",
            "Inter": "<i>Inter</i> is “between, among”."
          },
          clues: [
            { say: "<i>Inter</i> is “between”: that takes two things.", eliminates: "Inter" },
            { say: "<i>Propter</i> gives a reason, not a place.", eliminates: "Propter" }
          ],
          why: "<b>Ultrā</b> is “on the other side of, beyond”. All four words here take the accusative; the meaning decides." },
        { id: "c22-words-16", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailors come <u>immediately</u>.” Which word fills the gap?",
          words: [n("Nautae", "nom", "nauta"), T(x("prōtinus", "prōtinus", "immediately")), P(v("veniunt", "veniō", "come"), ".")],
          translation: "The sailors come <b>immediately</b>.",
          options: forms(["prōtinus", "saepe", "iterum", "numquam"]), answer: "prōtinus",
          whyNot: {
            "saepe": "<i>Saepe</i> is “often”.",
            "iterum": "<i>Iterum</i> is “again”.",
            "numquam": "<i>Numquam</i> is “never”."
          },
          clues: [
            { say: "<i>Saepe</i> is “often”.", eliminates: "saepe" },
            { say: "<i>Iterum</i> is “again”.", eliminates: "iterum" }
          ],
          why: "<b>Prōtinus</b> is “immediately”: at once, with no waiting. It ends in <b>-us</b>, but it is an adverb and never changes." },
        { id: "c22-words-17", type: "choice", shuffle: true, gap: true,
          prompt: "“From the mountain they <u>perceive</u> the sea.” Which word fills the gap?",
          words: [EX("Ē"), n("monte", "from", "mōns"), n("mare", "acc", "mare"), T(P(v("cernunt", "cernō", "they perceive"), "."))],
          translation: "From the mountain they <b>perceive</b> the sea.",
          options: forms(["cernunt", "currunt", "cupiunt", "creant"]), answer: "cernunt",
          whyNot: {
            "currunt": "<i>Currunt</i> is “they run”.",
            "cupiunt": "<i>Cupiunt</i> is “they desire”.",
            "creant": "<i>Creant</i> is “they create”."
          },
          clues: [
            { say: "<i>Currō</i> is “run”.", eliminates: "currunt" },
            { say: "<i>Cupiō</i> is “desire”.", eliminates: "cupiunt" }
          ],
          why: "<b>Cernō, cernere, crēvī, crētum</b> is “perceive, distinguish”: to see something and tell what it is." },
        { id: "c22-words-18", type: "choice", shuffle: true, gap: true,
          prompt: "“The father <u>rescued</u> his son from the river.” Which word fills the gap?",
          words: [n("Pater", "nom", "pater"), n("fīlium", "acc", "fīlius"), EX("ē"), n("flūmine", "from", "flūmen"), T(P(v("ēripuit", "ēripiō", "rescued"), "."))],
          translation: "The father <b>rescued</b> his son from the river.",
          options: forms(["ēripuit", "ēiēcit", "invēnit", "relīquit"]), answer: "ēripuit",
          whyNot: {
            "ēiēcit": "<i>Ēiēcit</i> is “he / she / it threw out”.",
            "invēnit": "<i>Invēnit</i> is “he / she / it found”.",
            "relīquit": "<i>Relīquit</i> is “he / she / it left”."
          },
          clues: [
            { say: "He did not leave him there.", eliminates: "relīquit" },
            { say: "“Found” is <i>invēnit</i>.", eliminates: "invēnit" }
          ],
          why: "<b>Ēripiō, ēripere, ēripuī, ēreptum</b>: <i>ē</i>, “out”, and <i>rapiō</i>, “snatch”: “snatch away”, and so “rescue”." },
        { id: "c22-words-19", type: "choice", shuffle: true, gap: true,
          prompt: "“Hope,” <u>says</u> the father, “helps us.” Which word fills the gap?",
          words: [P(n("“Spēs", "nom", "spēs"), ",”"), T(v("inquit", "inquit", "says")), P(n("pater", "nom", "pater"), ","), n("“nōs", "acc", "ego", { g: "us" }), P(v("iuvat", "iuvō", "helps"), ".”")],
          translation: "‘Hope,’ <b>says</b> the father, ‘helps us.’",
          options: forms(["inquit", "incipit", "iacit", "iubet"]), answer: "inquit",
          whyNot: {
            "incipit": "<i>Incipit</i> is “begins”.",
            "iacit": "<i>Iacit</i> is “throws”.",
            "iubet": "<i>Iubet</i> is “orders”. It does not stand inside somebody’s words."
          },
          clues: [
            { say: "<i>Iaciō</i> is “throw”.", eliminates: "iacit" },
            { say: "<i>Incipiō</i> is “begin”.", eliminates: "incipit" }
          ],
          why: "<b>Inquit</b> is “he / she says” or “said”. It stands after the first word or words of the speaker, never before them." },
        { id: "c22-words-20", type: "choice", shuffle: true,
          prompt: "Which entry is “lift, take away”?",
          options: forms(["tollō, tollere, sustulī, sublātum", "trahō, trahere, trāxī, tractum", "tangō, tangere, tetigī, tāctum", "teneō, tenēre, tenuī, tentum"]), answer: "tollō, tollere, sustulī, sublātum",
          whyNot: {
            "trahō, trahere, trāxī, tractum": "<i>Trahō</i> is “draw, drag”.",
            "tangō, tangere, tetigī, tāctum": "<i>Tangō</i> is “touch”.",
            "teneō, tenēre, tenuī, tentum": "<i>Teneō</i> is “hold, keep”."
          },
          clues: [
            { say: "<i>Teneō</i> is “hold”.", eliminates: "teneō, tenēre, tenuī, tentum" },
            { say: "<i>Tangō</i> is “touch”.", eliminates: "tangō, tangere, tetigī, tāctum" }
          ],
          why: "<b>Tollō</b> has two parts that look like another verb: <b>sustulī</b>, “I lifted”, and <b>sublātum</b>. Learn all four together." }
      ] },
    /* ============================ FILE 8 ============================ */
    {
      id: "c22-final", n: 8, title: "Final Files: Chapter 22", notebook: "c22-res-dies",
      blurb: "Things, days, hope, and where it all was.",
      briefing: [
        { mood: "wave",
          say: "The last file of chapter 22, Detective: the fifth declension, “in” against “into”, and some of the ablative’s jobs." },
        { mood: "point",
          say: "At <b>-ēs</b>, ask the verb and the adjective: one or several? Doing it, or having it done?" },
        { mood: "think", show: "recap",
          say: "At a preposition, ask: staying or moving? And what follows it: a place, a person, or a group after a number?" },
        { mood: "point", point: "notebook", chart: "c22-res-dies",
          say: "The chart of <i>rēs</i> and <i>diēs</i> is in your <b>Notebook</b>." },
        { mood: "search",
          say: "Let’s close the chapter." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "gen", text: "-ēs, -eī: the fifth; -ēs, -is: the third" },
          { k: "where", text: "in agrō “in the field”: where" },
          { k: "acc", text: "in agrum “into the field”: moving" },
          { k: "acc", text: "ultrā “beyond”: with the accusative" }
        ]
      },
      questions: [
        { id: "c22-final-1", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [T(n("Fidēs", "nom", "fidēs", { g: "loyalty" })), n("populī", "gen", "populus"), A(n("magna", "nom", "magnus"), "Fidēs"), P(v("est", "sum", "is"), ".")],
          translation: "<b>The loyalty</b> of the people is great.",
          options: meanings([["nom", "Nominative singular"], ["acc", "Accusative singular"], ["gen", "Genitive singular"], ["abl", "Ablative singular"]]), answer: "nom",
          whyNot: {
            acc: "The accusative singular is <i>fidem</i>, and <i>est</i> takes no object.",
            gen: "“Of the loyalty” is <i>fideī</i>. The genitive here is <i>populī</i>.",
            abl: "The ablative singular is <i>fidē</i>, with no s."
          },
          clues: [
            { say: "“Of the people” is the genitive: that is <i>populī</i>.", eliminates: "gen" },
            { say: "The accusative singular has an <b>m</b>.", eliminates: "acc" }
          ],
          why: "<i>Est</i> and <i>magna</i> are singular and need a subject: <i>fidēs</i>, <b>nominative singular</b>. Its <b>-ēs</b> is no plural." },
        { id: "c22-final-2", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Tyrannus", "nom", "tyrannus"), A(n("omnēs", "acc", "omnis", { g: "all" }), "rēs"), T(n("rēs", "acc", "rēs")), P(v("tollit", "tollō", "takes away"), ".")],
          translation: "The tyrant takes away <b>all things</b>.",
          options: meanings([["acc", "Accusative plural"], ["nom", "Nominative plural"], ["gen", "Genitive singular"], ["dat", "Dative plural"]]), answer: "acc",
          whyNot: {
            nom: "The tyrant is the subject: <i>tollit</i> is singular.",
            gen: "“Of a thing” is <i>reī</i>.",
            dat: "“To / for the things” is <i>rēbus</i>."
          },
          clues: [
            { say: "<i>Tollit</i> is singular: the things do not do it.", eliminates: "nom" },
            { say: "“To / for the things” ends in <b>-ēbus</b>.", eliminates: "dat" }
          ],
          why: "The tyrant takes; the things are taken: the direct object, <b>accusative plural</b>. <i>Omnēs</i> says that they are several." },
        { id: "c22-final-3", type: "choice", shuffle: true,
          prompt: "Which form of <i>spēs</i> is the dative singular?",
          options: forms(["speī", "spē", "spem", "spēs"]), answer: "speī",
          whyNot: {
            "spē": "<i>Spē</i> is the ablative: “with / by hope”.",
            "spem": "<i>Spem</i> is the accusative: hope as the object.",
            "spēs": "<i>Spēs</i> is the nominative: hope as the subject."
          },
          clues: [
            { say: "The object form of one ends in <b>-m</b>.", eliminates: "spem" },
            { say: "The first word of the entry is the nominative.", eliminates: "spēs" }
          ],
          why: "The dative singular ends in <b>-eī</b>, as in <i>reī</i>: <b>speī</b>, “to / for hope”. It is the genitive too, “of hope”." },
        { id: "c22-final-4", type: "choice", shuffle: true, gap: true,
          prompt: "“Once <u>the republics</u> were strong.”" + GAP_PROMPT,
          words: [x("Quondam", "quondam", "once, formerly"), T(n("rēs pūblicae", "nom", "rēs pūblica", { g: "republic" })), P(v("valēbant", "valeō", "were strong"), ".")],
          translation: "Once <b>the republics</b> were strong.",
          options: forms(["rēs pūblicae", "rēs pūblica", "rēs pūblicās", "rērum pūblicārum"]), answer: "rēs pūblicae",
          whyNot: {
            "rēs pūblica": "One republic. <i>Valēbant</i> is plural.",
            "rēs pūblicās": "<b>-ās</b>: the object form. The republics are the subject.",
            "rērum pūblicārum": "“Of the republics”. The verb needs a subject."
          },
          clues: [
            { say: "<i>Valēbant</i>: several, not one.", eliminates: "rēs pūblica" },
            { say: "No “of” in the English.", eliminates: "rērum pūblicārum" }
          ],
          why: "Several republics, and the subject: <b>rēs pūblicae</b>. <i>Rēs</i> keeps its letters; <i>pūblicae</i> tells the plural." },
        { id: "c22-final-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The king is the author <u>of many things</u>.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), A(n("multārum", "gen", "multus"), "rērum"), T(n("rērum", "gen", "rēs")), n("auctor", "nom", "auctor"), P(v("est", "sum", "is"), ".")],
          translation: "The king is the author <b>of many things</b>.",
          options: forms(["rērum", "rēgum", "rēbus", "reī"]), answer: "rērum",
          whyNot: {
            "rēgum": "<i>Rēgum</i> is “of the kings”, from <i>rēx</i>.",
            "rēbus": "<i>Rēbus</i> is “to / for the things” or “with / by the things”.",
            "reī": "<i>Reī</i> is one thing, and <i>multārum</i> is plural."
          },
          clues: [
            { say: "A <b>g</b> in the middle: those are kings.", eliminates: "rēgum" },
            { say: "Many things: several.", eliminates: "reī" }
          ],
          why: "“Of many things”: genitive plural, <i>mult<b>ārum</b> r<b>ērum</b></i>. The adjective shows the case, the number and the gender." },
        { id: "c22-final-6", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [T(n("Diēs", "nom", "diēs")), A(n("fēlīcēs", "nom", "fēlīx"), "Diēs"), P(v("veniunt", "veniō", "are coming"), ".")],
          translation: "<b>Happy days</b> are coming.",
          options: meanings([["nom", "Nominative plural"], ["acc", "Accusative plural"], ["gen", "Genitive singular"], ["abl", "Ablative plural"]]), answer: "nom",
          whyNot: {
            acc: "The form could be, but <i>veniunt</i> takes no object. What is coming? The days.",
            gen: "“Of a happy day” is <i>diēī fēlīcis</i>.",
            abl: "“On happy days” is <i>diēbus fēlīcibus</i>."
          },
          clues: [
            { say: "“They are coming” has no object.", eliminates: "acc" },
            { say: "“On the days” ends in <b>-ēbus</b>.", eliminates: "abl" }
          ],
          why: "<i>Veniunt</i> is plural and needs a subject: the days are coming, <b>nominative plural</b>. One day would have <i>venit</i>." },
        { id: "c22-final-7", type: "choice", shuffle: true, gap: true,
          prompt: "“They are waiting for the end of the <u>first</u> day.”" + GAP_PROMPT,
          words: [n("Fīnem", "acc", "fīnis"), T(A(n("prīmī", "gen", "prīmus"), "diēī")), n("diēī", "gen", "diēs"), P(v("exspectant", "exspectō", "they are waiting for"), ".")],
          translation: "They are waiting for the end <b>of the first day</b>.",
          options: forms(["prīmī", "prīmae", "prīmōrum", "prīmus"]), answer: "prīmī",
          whyNot: {
            "prīmae": "<i>Prīmae</i> is feminine. <i>Diēs</i> is masculine.",
            "prīmōrum": "<i>Prīmōrum</i> is plural, “of the first” ones. <i>Diēī</i> is one day.",
            "prīmus": "<i>Prīmus</i> is the subject form. <i>Diēī</i> is no subject form."
          },
          clues: [
            { say: "“Of” the first day: not the subject form.", eliminates: "prīmus" },
            { say: "<i>Diēs, diēī</i> is masculine.", eliminates: "prīmae" }
          ],
          why: "<i>Diēī</i> is “of the day”, genitive and masculine: so is <b>prīmī</b>. <i>Prīmae</i> would suit <i>reī</i>, “of the first thing”." },
        { id: "c22-final-8", type: "choice", shuffle: true,
          prompt: "Which form means “of the king”?",
          options: forms(["rēgis", "reī", "rērum", "rēgī"]), answer: "rēgis",
          whyNot: {
            "reī": "<i>Reī</i> is “of the thing”, from <i>rēs</i>.",
            "rērum": "<i>Rērum</i> is “of the things”, from <i>rēs</i>.",
            "rēgī": "<i>Rēgī</i> is the king, but “to / for” him."
          },
          clues: [
            { say: "The king has a <b>g</b>: <i>rēg-</i>.", eliminates: "reī" },
            { say: "“Of” one is <b>-is</b> in the third declension, not <b>-ī</b>.", eliminates: "rēgī" }
          ],
          why: "<i>Rēx, <b>rēgis</b></i> is third declension. <i>Rēs, reī</i> is fifth, and has no <b>g</b> anywhere." },
        { id: "c22-final-9", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Nauta", "nom", "nauta"), IN("in", "on"), T(n("nāve", "where", "nāvis")), n("carmen", "acc", "carmen"), P(v("recitat", "recitō", "recites"), ".")],
          translation: "The sailor recites a poem <b>on the ship</b>.",
          options: opts(["where", "from", "accomp", "means"]), answer: "where",
          whyNot: {
            from: "“Out of the ship” would be <i>ex nāve</i>. He stays there.",
            accomp: "“With” would be <i>cum</i>, beside a person.",
            means: "The ship is no tool for reciting, and means has no preposition."
          },
          clues: [
            { say: "No <i>cum</i> here.", eliminates: "accomp" },
            { say: "He does not leave: <i>in</i>, not <i>ex</i>.", eliminates: "from" }
          ],
          why: "Where does he recite? <i>In</i> with the ablative, “on the ship”: <b>place where</b>." },
        { id: "c22-final-10", type: "choice", shuffle: true, gap: true,
          prompt: "“They send letters into <u>the cities</u>.”" + GAP_PROMPT,
          words: [n("Litterās", "acc", "littera", { g: "letters" }), IN(), T(n("urbēs", "acc", "urbs", { tag: "after in" })), P(v("mittunt", "mittō", "they send"), ".")],
          translation: "They send letters <b>into the cities</b>.",
          options: forms(["urbēs", "urbibus", "urbium", "urbem"]), answer: "urbēs",
          whyNot: {
            "urbibus": "<i>In urbibus</i> is “<b>in</b> the cities”: where, with no motion.",
            "urbium": "<i>Urbium</i> is “of the cities”. It never stands after <i>in</i>.",
            "urbem": "<i>Urbem</i> is one city."
          },
          clues: [
            { say: "Several cities.", eliminates: "urbem" },
            { say: "No “of” in the English.", eliminates: "urbium" }
          ],
          why: "Sending is motion: <i>in</i> with the accusative, <i>in <b>urbēs</b></i>, “into the cities”." },
        { id: "c22-final-11", type: "choice", shuffle: true, gap: true,
          prompt: "“Beyond <u>the mountains</u> they found a river.”" + GAP_PROMPT,
          words: [ULTRA("Ultrā"), T(n("montēs", "acc", "mōns", { tag: "after ultrā" })), n("flūmen", "acc", "flūmen"), P(v("invēnērunt", "inveniō", "they found"), ".")],
          translation: "<b>Beyond the mountains</b> they found a river.",
          options: forms(["montēs", "montibus", "montium", "monte"]), answer: "montēs",
          whyNot: {
            "montibus": "The ablative. <i>Ultrā</i> takes the accusative, moving or not.",
            "montium": "<i>Montium</i> is “of the mountains”. <i>Ultrā</i> never takes it.",
            "monte": "The ablative, and only one mountain."
          },
          clues: [
            { say: "Several mountains.", eliminates: "monte" },
            { say: "No “of” in the English.", eliminates: "montium" }
          ],
          why: "<i>Ultrā</i> takes the accusative: <i>ultrā <b>montēs</b></i>. “Where?” does not always mean the ablative: ask the preposition." },
        { id: "c22-final-12", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Trēs", "nom", "trēs"), EX("ex"), T(n("nautīs", "number", "nauta")), ULTRA(), n("mare", "acc", "mare", { tag: "after ultrā" }), P(v("nāvigant", "nāvigō", "sail"), ".")],
          translation: "Three <b>of the sailors</b> sail beyond the sea.",
          options: opts(["number", "from", "agent", "where"]), answer: "number",
          whyNot: {
            from: "They do sail away, but not out of the sailors: <i>ex</i> belongs to <i>trēs</i>.",
            agent: "The agent stands after <i>ā</i> or <i>ab</i>, beside a passive verb.",
            where: "Where they sail is <i>ultrā mare</i>. Sailors are no place."
          },
          clues: [
            { say: "<i>Nāvigant</i> is active.", eliminates: "agent" },
            { say: "Sailors are no place.", eliminates: "where" }
          ],
          why: "<i>Trēs</i> is a number: three <b>of</b> the sailors. After such a number, “of” is <i>ex</i> or <i>dē</i> with the ablative." },
        { id: "c22-final-13", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Cōnsul", "nom", "cōnsul"), n("rem pūblicam", "acc", "rēs pūblica"), T(n("metū", "sep", "metus")), P(v("līberāvit", "līberō", "freed"), ".")],
          translation: "The consul freed the state <b>from fear</b>.",
          options: opts(["sep", "means", "manner", "from"]), answer: "sep",
          whyNot: {
            means: "Fear is no tool. The state is free <b>from</b> it now.",
            manner: "Fear does not tell how he did it: it is what the state lost.",
            from: "Fear is no place, and nobody moves away."
          },
          clues: [
            { say: "Fear is no place.", eliminates: "from" },
            { say: "Fear was no help to the consul: no tool.", eliminates: "means" }
          ],
          why: "Beside <i>līberō</i>, “free”, the ablative says from <b>what</b>: <b>separation</b>. Here it needs no preposition." },
        { id: "c22-final-14", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy <u>lifted</u> the iron.” Which form fills the gap?",
          words: [n("Puer", "nom", "puer"), n("ferrum", "acc", "ferrum", { g: "iron" }), T(P(v("sustulit", "tollō", "lifted"), "."))],
          translation: "The boy <b>lifted</b> the iron.",
          options: forms(["sustulit", "tetigit", "trāxit", "tollit"]), answer: "sustulit",
          whyNot: {
            "tetigit": "<i>Tetigit</i> is “touched”, from <i>tangō</i>.",
            "trāxit": "<i>Trāxit</i> is “dragged”, from <i>trahō</i>.",
            "tollit": "<i>Tollit</i> is the right verb, but the present: “lifts”."
          },
          clues: [
            { say: "The boy did more than touch it.", eliminates: "tetigit" },
            { say: "“Lifted”: it is over. Not the present.", eliminates: "tollit" }
          ],
          why: "<i>Tollō, tollere, <b>sustulī</b>, sublātum</i>: the third part looks like another verb, but <b>sustulit</b> is “he / she / it lifted”." },
        { id: "c22-final-15", type: "choice", shuffle: true, gap: true,
          prompt: "“The king stands in the middle of <u>the ship</u>.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), IN(), A(n("mediā", "where", "medius"), "nāve"), T(n("nāve", "where", "nāvis")), P(v("stat", "stō", "stands"), ".")],
          translation: "The king stands <b>in the middle of the ship</b>.",
          options: forms(["nāve", "nāvis", "nāvem", "nāvibus"]), answer: "nāve",
          whyNot: {
            "nāvis": "“Of the ship” is English. Latin says “in the <b>middle ship</b>”.",
            "nāvem": "<i>Mediā</i> is ablative and does not agree with <i>nāvem</i>.",
            "nāvibus": "Several ships. <i>Mediā</i> is singular."
          },
          clues: [
            { say: "One ship.", eliminates: "nāvibus" },
            { say: "He stands there: no motion, no <b>-m</b>.", eliminates: "nāvem" }
          ],
          why: "<i>Medius</i> holds the “of”: <i>in mediā <b>nāve</b></i>. The noun takes the case that <i>in</i> asks for." },
        { id: "c22-final-16", type: "choice", shuffle: true,
          prompt: "What does <i>Spē et fidē vincimus</i> mean?",
          options: [
            { k: "pres.1p", label: "We conquer by hope and loyalty." },
            { k: "pres.3p", label: "Hope and loyalty conquer us." },
            { k: "pres.1p/vinco", label: "We conquer hope and loyalty." },
            { k: "pres.3p/vinco", label: "They conquer by hope and loyalty." }
          ], answer: "pres.1p",
          whyNot: {
            "pres.3p": "“Hope and loyalty” as the subject would be <i>spēs et fidēs</i>.",
            "pres.1p/vinco": "As the object they would be <i>spem et fidem</i>.",
            "pres.3p/vinco": "“They conquer” is <i>vincunt</i>."
          },
          clues: [
            { say: "The verb ends in <b>-mus</b>: “we”.", eliminates: "pres.3p/vinco" },
            { say: "No <b>-m</b> on hope or loyalty: no object.", eliminates: "pres.1p/vinco" }
          ],
          why: "Two long <b>-ē</b>s: the ablative, with no preposition: <b>by</b> hope and <b>by</b> loyalty, the ablative of means." }
      ] }
  ];

  /* ------------------------------------------------------------------ export */
  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["22"] = {
    chapter: 22,
    grade: 8,
    title: "Fifth declension; place where; the ablative’s jobs",
    bookTitle: "Fifth Declension; Ablative of Place Where and Summary of Ablative Uses",
    jobs: JOBS,
    method: [
      { title: "Find the verb", text: "Is someone staying in a place, moving to it, or leaving it? Is the verb passive? Is something freed?" },
      { title: "Look in front", text: "in, sub, ultrā, ā / ab, dē, ē / ex, cum, nothing? What follows: place, person, thing, time? Before ex, dē: a number?" },
      { title: "Read the ending", text: "Fifth declension: -ē is ablative, -em accusative, -eī genitive or dative. At -ēs, ask the sentence." }
    ],
    wordList: {
      intro: "Every Latin word of chapter 22, and every older word that the sentences and questions of these case files use, with its full dictionary entry.",
      groups: [
        { title: "Chapter 22: nouns", items: [
          { la: "diēs, diēī", note: "m.", en: "day" },
          { la: "ferrum, ferrī", note: "n.", en: "iron; sword" },
          { la: "fidēs, fideī", note: "f.", en: "faith, trust, trustworthiness, fidelity; promise, guarantee, protection" },
          { la: "ignis, ignis", note: "m.", en: "fire" },
          { la: "modus, modī", note: "m.", en: "measure, bound, limit; manner, method, mode, way" },
          { la: "rēs, reī", note: "f.", en: "thing, matter, property, business, affair" },
          { la: "rēs pūblica, reī pūblicae", note: "f.", en: "state, commonwealth, republic" },
          { la: "spēs, speī", note: "f.", en: "hope" }
        ] },
        { title: "Chapter 22: describing words (adjectives)", items: [
          { la: "aequus, aequa, aequum", en: "level, even; calm; equal, just; favorable" },
          { la: "fēlīx, (gen.) fēlīcis", en: "lucky, fortunate, happy" },
          { la: "incertus, incerta, incertum (in-certus)", en: "uncertain, unsure, doubtful" },
          { la: "Latīnus, Latīna, Latīnum", en: "Latin" },
          { la: "medius, media, medium", en: "middle (of)" }
        ] },
        { title: "Chapter 22: other words", items: [
          { la: "quondam", en: "formerly, once" },
          { la: "ultrā", note: "adverb; preposition (+ acc.)", en: "on the other side of, beyond" },
          { la: "prōtinus", en: "immediately" }
        ] },
        { title: "Chapter 22: verbs (principal parts)", items: [
          { la: "cernō, cernere, crēvī, crētum", en: "to distinguish, to discern, to perceive" },
          { la: "ēripiō, ēripere, ēripuī, ēreptum", en: "to snatch away, to take away; to rescue" },
          { la: "inquit", note: "one form for “says” and “said”", en: "he / she says, he / she said" },
          { la: "tollō, tollere, sustulī, sublātum", en: "to raise, to lift up; to take away, to remove, to destroy" }
        ] },
        { title: "Older nouns (first declension)", items: [
          { la: "agricola, agricolae", note: "m.", en: "farmer" },
          { la: "amīcitia, amīcitiae", note: "f.", en: "friendship" },
          { la: "aqua, aquae", note: "f.", en: "water" },
          { la: "casa, casae", note: "f.", en: "house, cottage, hut" },
          { la: "causa, causae", note: "f.", en: "cause, reason; case, situation" },
          { la: "cūra, cūrae", note: "f.", en: "care, attention, caution, anxiety" },
          { la: "fāma, fāmae", note: "f.", en: "rumor, report; fame, reputation" },
          { la: "fēmina, fēminae", note: "f.", en: "woman" },
          { la: "Graecia, Graeciae", note: "f.", en: "Greece" },
          { la: "hōra, hōrae", note: "f.", en: "hour, time" },
          { la: "littera, litterae", note: "f.", en: "a letter of the alphabet" },
          { la: "litterae, litterārum", note: "f. (pl.)", en: "a letter (one that is written and sent); literature" },
          { la: "memoria, memoriae", note: "f.", en: "memory, recollection" },
          { la: "nauta, nautae", note: "m.", en: "sailor" },
          { la: "patria, patriae", note: "f.", en: "fatherland, native land, (one’s) country" },
          { la: "poēta, poētae", note: "m.", en: "poet" },
          { la: "puella, puellae", note: "f.", en: "girl" },
          { la: "rosa, rosae", note: "f.", en: "rose" },
          { la: "terra, terrae", note: "f.", en: "earth, ground, land, country" },
          { la: "via, viae", note: "f.", en: "way, road, street" },
          { la: "vīta, vītae", note: "f.", en: "life; mode of life" }
        ] },
        { title: "Older nouns (second declension)", items: [
          { la: "ager, agrī", note: "m.", en: "field, farm" },
          { la: "amīcus, amīcī (m.), and amīca, amīcae (f.)", en: "friend" },
          { la: "animus, animī", note: "m.", en: "soul, spirit, mind" },
          { la: "annus, annī", note: "m.", en: "year" },
          { la: "caelum, caelī", note: "n.", en: "sky, heaven" },
          { la: "cōnsilium, cōnsiliī", note: "n.", en: "plan, purpose, counsel, advice, judgment, wisdom" },
          { la: "deus, deī (m.); dea, deae (f.)", en: "god (m.); goddess (f.)" },
          { la: "discipulus, discipulī (m.); discipula, discipulae (f.)", en: "learner, pupil, student" },
          { la: "factum, factī", note: "n.", en: "deed, act, achievement" },
          { la: "fīlius, fīliī", note: "m.", en: "son" },
          { la: "liber, librī", note: "m.", en: "book (not <i>līber</i>, “free”)" },
          { la: "locus, locī", note: "m.", en: "place; passage in literature" },
          { la: "magister, magistrī (m.); magistra, magistrae (f.)", en: "teacher" },
          { la: "medicus, medicī (m.); or medica, medicae (f.)", en: "doctor, physician" },
          { la: "morbus, morbī", note: "m.", en: "disease, sickness" },
          { la: "mundus, mundī", note: "m.", en: "world, universe" },
          { la: "numerus, numerī", note: "m.", en: "number" },
          { la: "populus, populī", note: "m.", en: "the people, a people, a nation" },
          { la: "prīncipium, prīncipiī", note: "n.", en: "beginning" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" },
          { la: "signum, signī", note: "n.", en: "sign, signal, indication; seal" },
          { la: "studium, studiī", note: "n.", en: "eagerness, zeal, pursuit, study" },
          { la: "tyrannus, tyrannī", note: "m.", en: "absolute ruler, tyrant" },
          { la: "verbum, verbī", note: "n.", en: "word" },
          { la: "vir, virī", note: "m.", en: "man, hero" },
          { la: "vulgus, vulgī", note: "n. (sometimes m.)", en: "the common people, mob, rabble" }
        ] },
        { title: "Older nouns (third declension)", items: [
          { la: "adulēscēns, adulēscentis", note: "m.", en: "young man or young woman" },
          { la: "animal, animālis", note: "n.", en: "a living creature, animal" },
          { la: "ars, artis", note: "f.", en: "art, skill, craft" },
          { la: "auctor, auctōris", note: "m.", en: "increaser, author, originator" },
          { la: "carmen, carminis", note: "n.", en: "song, poem" },
          { la: "cīvis, cīvis", note: "m./f.", en: "citizen" },
          { la: "cīvitās, cīvitātis", note: "f.", en: "state, citizenship" },
          { la: "cōnsul, cōnsulis", note: "m.", en: "consul" },
          { la: "fīnis, fīnis", note: "m.", en: "end, boundary, limit; purpose" },
          { la: "flūmen, flūminis", note: "n.", en: "river" },
          { la: "frāter, frātris", note: "m.", en: "brother" },
          { la: "gēns, gentis", note: "f.", en: "clan, race, nation, people" },
          { la: "homō, hominis", note: "m.", en: "human being, man" },
          { la: "hostēs, hostium, m. (pl.)", en: "the enemy" },
          { la: "hostis, hostis", note: "m.", en: "an enemy" },
          { la: "iūdex, iūdicis", note: "m.", en: "judge, juror" },
          { la: "mare, maris", note: "n.", en: "sea" },
          { la: "māter, mātris", note: "f.", en: "mother" },
          { la: "mēns, mentis", note: "f.", en: "mind, thought, intention" },
          { la: "mōns, montis", note: "m.", en: "mountain" },
          { la: "mōs, mōris", note: "m.", en: "habit, custom, manner" },
          { la: "nāvis, nāvis", note: "f.", en: "ship, boat" },
          { la: "nōmen, nōminis", note: "n.", en: "name" },
          { la: "nūbēs, nūbis", note: "f.", en: "cloud" },
          { la: "pater, patris", note: "m.", en: "father" },
          { la: "pāx, pācis", note: "f.", en: "peace" },
          { la: "rēx, rēgis", note: "m.", en: "king" },
          { la: "salūs, salūtis", note: "f.", en: "health, safety; greeting" },
          { la: "scrīptor, scrīptōris", note: "m.", en: "writer, author" },
          { la: "soror, sorōris", note: "f.", en: "sister" },
          { la: "tempus, temporis", note: "n.", en: "time; occasion, opportunity" },
          { la: "urbs, urbis", note: "f.", en: "city" },
          { la: "virtūs, virtūtis", note: "f.", en: "manliness, courage; excellence, character, worth, virtue" }
        ] },
        { title: "Older nouns (fourth declension)", items: [
          { la: "frūctus, frūctūs", note: "m.", en: "fruit" },
          { la: "manus, manūs", note: "f.", en: "hand; handwriting; band" },
          { la: "metus, metūs", note: "m.", en: "fear, dread, anxiety" },
          { la: "senātus, senātūs", note: "m.", en: "senate" },
          { la: "sēnsus, sēnsūs", note: "m.", en: "feeling, sense" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "ācer, ācris, ācre", en: "sharp, keen, eager; severe, fierce" },
          { la: "acerbus, acerba, acerbum", en: "harsh, bitter, grievous" },
          { la: "antīquus, antīqua, antīquum", en: "ancient, old-time" },
          { la: "avārus, avāra, avārum", en: "greedy, avaricious" },
          { la: "bonus, bona, bonum", en: "good, kind" },
          { la: "brevis, breve", en: "short, small, brief" },
          { la: "certus, certa, certum", en: "definite, sure, certain, reliable" },
          { la: "commūnis, commūne", en: "common, general, of/for the community" },
          { la: "difficilis, difficile", en: "hard, difficult, troublesome" },
          { la: "duo, duae, duo", en: "two (II)" },
          { la: "facilis, facile", en: "easy, agreeable" },
          { la: "fortis, forte", en: "strong, brave" },
          { la: "Graecus, Graeca, Graecum", en: "Greek" },
          { la: "gravis, grave", en: "heavy, weighty; serious, important; severe, grievous" },
          { la: "hūmānus, hūmāna, hūmānum", en: "pertaining to man, human; humane, kind; refined, cultivated" },
          { la: "ingēns, (gen.) ingentis", en: "huge" },
          { la: "līber, lībera, līberum", en: "free" },
          { la: "longus, longa, longum", en: "long" },
          { la: "magnus, magna, magnum", en: "large, great; important" },
          { la: "meus, mea, meum", en: "my" },
          { la: "multus, multa, multum", en: "much, many (<i>multa</i>: many things, much)" },
          { la: "noster, nostra, nostrum", en: "our, ours" },
          { la: "novus, nova, novum", en: "new; strange" },
          { la: "omnis, omne", en: "every, all" },
          { la: "parvus, parva, parvum", en: "small, little" },
          { la: "paucī, paucae, pauca", en: "(usually pl.) few, a few" },
          { la: "potēns, (gen.) potentis", en: "able, powerful, mighty, strong" },
          { la: "prīmus, prīma, prīmum", en: "first" },
          { la: "senex, senis", note: "m.", en: "old, aged; old man" },
          { la: "tertius", en: "third" },
          { la: "trēs, tria", en: "three (III)" },
          { la: "ūnus, ūna, ūnum", en: "one (I)" }
        ] },
        { title: "Older pronouns", items: [
          { la: "ego, meī", en: "I (<i>mē</i>, me; more than one: <i>nōs</i>, we)" },
          { la: "is, ea, id", en: "this, that; he, she, it (“his, her, its”: <i>eius</i>; “their”: <i>eōrum</i>, <i>eārum</i>)" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "(re)maneō, (re)manēre, (re)mānsī, (re)mānsum", en: "to remain, to stay, to abide, to continue" },
          { la: "amō, amāre, amāvī, amātum", en: "to love, to like" },
          { la: "cadō, cadere, cecidī, cāsūrum", en: "to fall" },
          { la: "cēnō, cēnāre, cēnāvī, cēnātum", en: "to dine" },
          { la: "cōgitō, cōgitāre, cōgitāvī, cōgitātum", en: "to think, to ponder, to consider, to plan" },
          { la: "cōnservō, cōnservāre, cōnservāvī, cōnservātum", en: "preserve, conserve, maintain" },
          { la: "creō, creāre, creāvī, creātum", en: "to create" },
          { la: "cupiō, cupere, cupīvī, cupītum", en: "to desire, to wish, to long for" },
          { la: "currō, currere, cucurrī, cursum", en: "to run, to rush, to move quickly" },
          { la: "dēfendō, dēfendere, dēfendī, dēfēnsum", en: "to ward off; to defend, to protect" },
          { la: "dēlectō, dēlectāre, dēlectāvī, dēlectātum", en: "to delight, to charm, to please" },
          { la: "dēmōnstrō, dēmōnstrāre, dēmōnstrāvī, dēmōnstrātum", en: "to point out, to show, to demonstrate" },
          { la: "dō, dare, dedī, datum", en: "to give, to offer" },
          { la: "doceō, docēre, docuī, doctum", en: "to teach" },
          { la: "ēiciō, ēicere, ēiēcī, ēiectum", en: "to throw out, to drive out" },
          { la: "exspectō, exspectāre, exspectāvī, exspectātum", en: "to look for, to expect, to await" },
          { la: "faciō, facere, fēcī, factum", en: "to make, to do, to accomplish" },
          { la: "fugiō, fugere, fūgī, fugitūrum", en: "to flee, to hurry away; to escape, to go into exile; to avoid, to shun" },
          { la: "habeō, habēre, habuī, habitum", en: "to have, to hold, to possess; to consider, to regard" },
          { la: "iaciō, iacere, iēcī, iactum", en: "to throw, to hurl" },
          { la: "incipiō, incipere, incēpī, inceptum", en: "to begin" },
          { la: "inveniō, invenīre, invēnī, inventum", en: "to come upon, to find, to discover" },
          { la: "iubeō, iubēre, iussī, iussum", en: "to bid, to order, to command" },
          { la: "iuvō, iuvāre, iūvī, iūtum", en: "to help, to aid; to please" },
          { la: "labōrō, labōrāre, labōrāvī, labōrātum", en: "to labor, to work; to be in distress" },
          { la: "laudō, laudāre, laudāvī, laudātum", en: "to praise" },
          { la: "legō, legere, lēgī, lēctum", en: "to pick out, to choose, to read" },
          { la: "līberō, līberāre, līberāvī, līberātum", en: "to free, to liberate" },
          { la: "mittō, mittere, mīsī, missum", en: "to send, to let go" },
          { la: "moveō, movēre, mōvī, mōtum", en: "to move, to arouse, to affect" },
          { la: "nāvigō, nāvigāre, nāvigāvī, nāvigātum", en: "to sail, to navigate" },
          { la: "parō, parāre, parāvī, parātum", en: "to prepare, to provide; to get, to obtain" },
          { la: "rapiō, rapere, rapuī, raptum", en: "to seize, to snatch, to carry away" },
          { la: "recitō, recitāre, recitāvī, recitātum", en: "to read aloud, to recite" },
          { la: "relinquō, relinquere, relīquī, relictum", en: "to leave behind, to leave, to abandon, to desert" },
          { la: "sciō, scīre, scīvī, scītum", en: "to know" },
          { la: "scrībō, scrībere, scrīpsī, scrīptum", en: "to write, to compose" },
          { la: "servō, servāre, servāvī, servātum", en: "to preserve, to save, to keep, to guard" },
          { la: "stō, stāre, stetī, statum", en: "to stand, to stand still; to stand firm (first conjugation, but the third part is <i>stetī</i>)" },
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist" },
          { la: "tangō, tangere, tetigī, tāctum", en: "to touch" },
          { la: "teneō, tenēre, tenuī, tentum", en: "to hold, to keep, to possess, to restrain" },
          { la: "terreō, terrēre, terruī, territum", en: "to frighten, to terrify" },
          { la: "trahō, trahere, trāxī, tractum", en: "to draw (pull), to drag; to derive, to acquire" },
          { la: "valeō, valēre, valuī, valitūrum", en: "to be strong, to have power; to be well" },
          { la: "veniō, venīre, vēnī, ventum", en: "to come, to arrive" },
          { la: "videō, vidēre, vīdī, vīsum", en: "to see; to observe, to understand" },
          { la: "vincō, vincere, vīcī, victum", en: "to conquer, to overcome" },
          { la: "vīvō, vīvere, vīxī, vīctum", en: "to live" }
        ] },
        { title: "Older little words", items: [
          { la: "ā / ab (+abl.)", en: "from, away from; by (<i>ab</i> before a vowel or h)" },
          { la: "ante (+acc.)", en: "before, in front of (a preposition: it takes the accusative)" },
          { la: "bene", en: "well, satisfactorily, quite" },
          { la: "contrā (prep + acc.)", en: "against" },
          { la: "cum", note: "preposition (takes the ablative)", en: "with (on the end of <i>mē</i>, <i>tē</i>, <i>sē</i>, <i>nōbīs</i>, <i>vōbīs</i>: <i>sēcum</i>)" },
          { la: "dē", note: "preposition (takes the ablative)", en: "down from, from; about, concerning" },
          { la: "et", en: "and; even" },
          { la: "ex (or) ē", note: "preposition (takes the ablative)", en: "out of, from, from within; by reason of, on account of" },
          { la: "hodiē", en: "today" },
          { la: "in", note: "preposition (+ abl.)", en: "in, on" },
          { la: "in", note: "preposition (+ acc.)", en: "into, toward; against" },
          { la: "inter (+acc.)", en: "between, among" },
          { la: "iterum", en: "again, a second time" },
          { la: "nōn", en: "not" },
          { la: "numquam", en: "never" },
          { la: "per (+acc.)", en: "through; (with a reflexive pronoun) by: <i>per sē</i>, by himself (it takes the accusative)" },
          { la: "propter", note: "preposition (takes the accusative)", en: "because of, on account of" },
          { la: "saepe", en: "often" },
          { la: "semper", en: "always" },
          { la: "sine", note: "preposition (takes the ablative)", en: "without" },
          { la: "sub (+abl., with verbs of rest)", en: "under, up under, close to (the foot of): staying there" },
          { la: "sub (+acc., with verbs of motion)", en: "under, up under, close to (the foot of): moving there" },
          { la: "trāns (+acc.)", en: "across" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
