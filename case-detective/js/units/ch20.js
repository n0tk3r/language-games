/*!
 * Case Detective: the case files of Wheelock's chapter 20 (8th grade, Latin II), unit "20" (2.23).
 *
 * This file is DATA ONLY. It sets window.CD_UNITS["20"] and has no other effect. The game loads it when an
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
 * CD_UNITS["20"] = {
 *   chapter: 20, grade: 8, title, bookTitle,     // bookTitle: Wheelock's own chapter title
 *   jobs:     two jobs of the ablative (of: "abl"), under Wheelock's names: place from which (from) and
 *             separation (sep). The files also use the five jobs of chapter 18 (js/units/ch18.js: agent, means,
 *             manner, accomp, time); a casebook that holds chapter 20 holds chapter 18 as well.
 *   method:   [{ title, text }] x3,
 *   wordList: { intro, groups: [{ title, items: [{ la, note?, en }] }] },
 *   files: [
 *     c20-fourth     1  the fourth declension: frūctus, frūctūs, m.
 *     c20-cornu      2  the neuters in -ū: cornū, genū
 *     c20-manus      3  manus is feminine: an adjective agrees with it
 *     c20-like       4  the fourth declension against the second and the third
 *     c20-place      5  the ablative of place from which: ā / ab, dē, ē / ex
 *     c20-from       6  the ablative of separation; the three jobs of ā / ab
 *     c20-words      7  the chapter's words
 *     c20-final      8  the chapter mixed
 *   ]
 * }
 * No charts of its own: the fourth declension is the Notebook chart c20-fructus-cornu (files 1 to 4 and 8 name it,
 * notebook: ...); files 5 to 7 name none. No chart question (a noun's forms are asked by name).
 *
 * Words: chapters 1 to 20 of the vocabulary file only. Every lemma is a headword of that file letter for letter.
 * Every Latin card and every Latin word of a text is a real form of a word of chapters 1 to 20, macrons as the
 * book prints them. The present-system passive only of the first and second conjugations (chapter 18); the
 * perfect passive (chapter 19) of any verb that takes an object; ōdī only in its perfect forms, present in meaning.
 * Option keys. A Latin card's key is its form, or the words it shows (latin: true). A case card is keyed by its
 * case (its label names case and number: "Genitive singular"); a job card by its job key.
 * Word: { w, r, lemma, g, t?, after?, tag? } as in data.js; r is its case, or its job key where the job is the
 * point. A preposition has r: null. Tags: "subject" (the subject of a passive verb), "passive", "perfect passive",
 * "describes X".
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* lemma (the headword of the vocabulary file) -> a short meaning; it never gives the job away. One English for
     one word in a sentence (plan 1.3): spīritus "spirit", versus "line of verse", manus "hand" (or "band", given
     where the sentence asks), sēnsus "feeling", careō "lack" or "be free from" (in the verb's gloss) */
  var LEX = {
    "coniūrātī": "conspirators", "cornū": "horn", "frūctus": "fruit", "genū": "knee", "manus": "hand",
    "metus": "fear", "mōns": "mountain", "senātus": "senate", "sēnsus": "feeling", "servitūs": "servitude",
    "spīritus": "spirit", "versus": "line of verse", "commūnis": "common, shared", "dexter": "right, right-hand",
    "sinister": "left, left-hand",
    "agricola": "farmer", "amīcus": "friend", "bonus": "good", "carmen": "song, poem", "cīvis": "citizen",
    "cōpia": "supply, abundance", "corpus": "body", "culpa": "blame, fault", "cūra": "care", "dulcis": "sweet",
    "fāma": "fame, reputation", "Graecia": "Greece", "hōra": "hour", "hostēs": "the enemy", "Italia": "Italy",
    "liber": "book", "magister": "teacher", "magnus": "big, great", "nōmen": "name", "patria": "country, fatherland",
    "poēta": "poet", "porta": "gate", "puella": "girl", "puer": "boy", "soror": "sister", "tyrannus": "tyrant",
    "urbs": "city", "verbum": "word", "virtūs": "courage, virtue", "ager": "field", "annus": "year",
    "populus": "the people, a people", "senex": "old man", "is": "this, that; he, she, it", "meus": "my",
    "parvus": "small",
    "nihil": "nothing", "fōrma": "shape, form, beauty", "pulcher": "beautiful", "longus": "long",
    "rosa": "rose", "vīs": "force, power", "tuus": "your",
    "discipulus": "student", "cōnsilium": "plan", "fīlius": "son", "lūdus": "game", "ego": "I",
    "nauta": "sailor", "mare": "sea", "prīmus": "first", "pater": "father", "aqua": "water", "via": "road, way",
    "caelum": "sky, heaven", "homō": "human being, man", "Caesar": "Caesar", "animal": "animal", "māter": "mother",
    "fīlia": "daughter", "rēx": "king", "nūbēs": "cloud", "bellum": "war", "cōnsul": "consul",
    "paucī": "few, a few"
  };

  function ext(o, extra) { if (extra) { for (var k in extra) { o[k] = extra[k]; } } return o; }
  /** noun, adjective or pronoun */
  function n(form, role, lemma, extra) { return ext({ w: form, r: role, lemma: lemma, g: LEX[lemma] }, extra); }
  /** verb, with the meaning of this exact form */
  function v(form, lemma, gloss, extra) { return ext({ w: form, r: "verb", lemma: lemma, g: gloss }, extra); }
  /** a passive verb of the present system (chapter 18): its label says so */
  function pv(form, lemma, gloss) { return v(form, lemma, gloss, { tag: "passive" }); }
  /** the perfect passive (chapter 19): participle and form of sum as ONE word, lemma the active verb's headword */
  function ppv(form, lemma, gloss) { return v(form, lemma, gloss, { tag: "perfect passive" }); }
  /** a little word with no job of its own: a preposition, nōn */
  function x(form, lemma, gloss) { return { w: form, r: null, lemma: lemma, g: gloss }; }
  function AB(form) { return x(form, "ā / ab", "from, away from; by"); }
  function EX(form) { return x(form, "ex", "out of, from"); }   /* the vocabulary file's "ex (or) ē": lemma "ex", as js/units */
  function DE(form) { return x(form, "dē", "down from, from; about"); }
  function CUM(form) { return x(form || "cum", "cum", "with"); }
  function IN(form, gloss) { return x(form || "in", "in", gloss || "in, on"); }
  /** the subject of a passive verb: it gets the action, so its label does not say “who does it” */
  function S(word) { word.tag = "subject"; return word; }
  /** an adjective: its label names the noun it goes with */
  function A(word, noun) { word.tag = "describes " + noun; return word; }
  /** mark the highlighted target word */
  function T(word) { word.t = true; return word; }
  /** punctuation printed right after the word */
  function P(word, punct) { word.after = punct; return word; }

  /* ------------------------------------------------------------------- jobs */
  /* keys, names, abbreviations and questions as version 1 (js/units/ch22.js names them); the texts as the plan's D3 */
  var JOBS = {
    from: { key: "from", name: "Ablative of place from which", abbr: "Abl. place from", question: "From where?",
            job: "the place something moves away from (ā/ab, dē or ē/ex + the ablative)", tag: "from where",
            hook: "Motion <b>away</b> from a <b>place</b>, after <i>ā</i>/<i>ab</i>, <i>dē</i> or <i>ē</i>/<i>ex</i>: <i>ex urbe</i>, “out of the city”; <i>dē monte</i>, “down from the mountain”.", of: "abl" },
    sep: { key: "sep", name: "Ablative of separation", abbr: "Abl. sep.", question: "From what? From whom?",
           job: "what someone is freed from, kept from or lacks (a thing: often no preposition; a person: ā or ab)", tag: "from what or whom",
           hook: "Freeing, keeping away, lacking: <i>līberō</i>, <i>prohibeō</i>, <i>careō</i>. Here a <b>thing</b> often has no preposition: <i>metū līberāre</i>, “to free from fear”. A <b>person</b> usually takes <i>ā</i> or <i>ab</i>.", of: "abl" }
  };
  /* the jobs of chapter 18 (js/units/ch18.js), named exactly as there, for the options */
  var EARLIER = {
    agent: { name: "Ablative of personal agent", question: "By whom?" },
    means: { name: "Ablative of means", question: "By what? With what?" },
    manner: { name: "Ablative of manner", question: "How?" },
    accomp: { name: "Ablative of accompaniment", question: "With whom?" },
    time: { name: "Ablative of time when or within which", question: "When? Within what time?" }
  };

  /* ---------------------------------------------------------------- options */
  /* a case as a job question's slip card (js/units/ch18.js's CASE_OPTS, as the old file has them: D13) */
  var CASE_OPTS = {
    nom: { label: "Nominative", sub: "The subject" },
    acc: { label: "Accusative", sub: "The direct object" },
    dat: { label: "Dative", sub: "To or for whom?" }
  };
  function opts(keys) {
    return keys.map(function (k) { var j = JOBS[k] || EARLIER[k]; return j ? { k: k, label: j.name, sub: j.question } : { k: k, label: CASE_OPTS[k].label, sub: CASE_OPTS[k].sub }; });
  }
  function forms(list) { return list.map(function (f) { return { k: f, label: f, latin: true }; }); }
  /* a case and number in plain words, keyed by the case: [key, label] (js/units/ch14.js's meanings()) */
  function meanings(list) { return list.map(function (p) { return { k: p[0], label: p[1] }; }); }
  /** the four suspects of the ending -ūs (frūctūs), keyed by case (version 1's, with "Ablative singular") */
  function usSuspects() {
    return [
      { k: "gen", label: "Genitive singular", sub: "of the fruit" },
      { k: "nom", label: "Nominative plural", sub: "the fruits (subject)" },
      { k: "acc", label: "Accusative plural", sub: "the fruits (direct object)" },
      { k: "abl", label: "Ablative singular", sub: "with / by the fruit" }
    ];
  }
  var CASE_PROMPT = "What case is the highlighted word?";
  var JOB_PROMPT = "What job does the highlighted word do?";
  var GAP_PROMPT = " Which form fills the gap?";

  /* ------------------------------------------------------------------ files */
  var FILES = [
    /* ============================ FILE 1 ============================ */
    {
      id: "c20-fourth", n: 1, title: "Fourth Declension: frūctus", notebook: "c20-fructus-cornu",
      blurb: "Frūctūs: of the fruit, or the fruits?",
      briefing: [
        { mood: "wave",
          say: "In this chapter: the <b>fourth declension</b>, nouns whose genitive ends in <b>-ūs</b>: <i>frūctus, frūctūs</i>, m., “fruit”. Almost every ending holds a <b>u</b>." },
        { mood: "point",
          say: "Here <b>-ūs</b> has three jobs: <i>sēnsūs</i> is “of the feeling”, or “the feelings” as the subject or the object. The verb and the words around it tell which." },
        { mood: "think", show: "recap",
          say: "On <i>sēnsus</i> the short <b>-us</b> is the subject form of one; a lone long <b>-ū</b> is “with / by”: <i>sēnsū</i>; <b>-uī</b> “to / for”: <i>sēnsuī</i>; <b>-uum</b> “of” several." },
        { mood: "point", point: "notebook", chart: "c20-fructus-cornu",
          say: "The chart in your <b>Notebook</b> gives <i>frūctus</i> in every case. <b>-ibus</b> is the dative AND the ablative plural." },
        { mood: "search",
          say: "Let’s find each form, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "sēnsus “the feeling” (subject)" },
          { k: "gen", text: "sēnsūs “of the feeling”; plural “the feelings”" },
          { k: "dat", text: "sēnsuī “to / for the feeling”" },
          { k: "acc", text: "sēnsum “the feeling” (object)" },
          { k: "abl", text: "sēnsū “with / by the feeling”" },
          { k: "gen", text: "sēnsuum “of the feelings”" },
          { k: "dat", text: "sēnsibus “to / for the feelings”, “with / by the feelings”" }
        ]
      },
      questions: [
        { id: "c20-fourth-1", type: "choice", shuffle: true, gap: true,
          prompt: "How do you say “the fame <u>of the senate</u>”?",
          words: [n("fāma", "nom", "fāma"), T(n("senātūs", "gen", "senātus"))],
          translation: "the fame <b>of the senate</b>",
          options: forms(["senātūs", "senātum", "senātū", "senātuum"]), answer: "senātūs",
          whyNot: {
            "senātum": "<i>Senātum</i> ends in <b>-um</b>: the object form of one. No verb here takes an object.",
            "senātū": "<i>Senātū</i> ends in a lone long <b>-ū</b>: the ablative, “with / by the senate”.",
            "senātuum": "<i>Senātuum</i> ends in <b>-uum</b>: “of the senates”, several. The English says one senate."
          },
          clues: [
            { say: "No verb here takes an object: not the <b>-um</b> form.", eliminates: "senātum" },
            { say: "“Of the senate”: one senate, not several.", eliminates: "senātuum" }
          ],
          why: "“Of the senate” is the genitive: <i>senātus, <b>senātūs</b></i>, as <i>frūctūs</i>. Mind the long mark: <i>senātus</i>, short, is the subject form." },
        { id: "c20-fourth-2", type: "choice", shuffle: true,
          prompt: "Which case and number is <i>frūctuum</i>?",
          options: meanings([["gen", "Genitive plural"], ["acc", "Accusative singular"], ["nom", "Nominative plural"], ["dat", "Dative plural"]]), answer: "gen",
          whyNot: {
            acc: "The accusative singular is <i>frūctum</i>, <b>-um</b> with one u. <i>Frūctuum</i> has two.",
            nom: "The nominative plural is <i>frūctūs</i>, the fruits as the subject.",
            dat: "The dative plural is <i>frūctibus</i>, which is also the ablative plural."
          },
          clues: [
            { say: "Count the u’s: <b>-uum</b> has two, <b>-um</b> one.", eliminates: "acc" },
            { say: "The dative plural ends in <b>-ibus</b>.", eliminates: "dat" }
          ],
          why: "<i>Frūctuum</i> ends in <b>-uum</b>: “of the fruits”, the <b>genitive plural</b>. Like <b>-ōrum</b> and the <b>-um</b> of <i>rēgum</i>, it says “of” several." },
        { id: "c20-fourth-3", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [T(n("Frūctūs", "nom", "frūctus")), v("sunt", "sum", "are"), P(A(n("dulcēs", "nom", "dulcis"), "Frūctūs"), ".")],
          translation: "<b>The fruits</b> are sweet.",
          options: usSuspects(), answer: "nom",
          whyNot: {
            gen: "“Of the fruit” would leave <i>sunt</i> with no subject, and <i>sunt</i> is plural.",
            acc: "<i>Sunt</i> takes no object: there is nothing here for an object to be.",
            abl: "The ablative singular is <i>frūctū</i>: a lone long <b>-ū</b>, with no s."
          },
          clues: [
            { say: "<i>Sunt</i> never takes an object.", eliminates: "acc" },
            { say: "The ablative singular is <i>frūctū</i>, with no s.", eliminates: "abl" }
          ],
          why: "<i>Sunt</i> is plural and needs a plural subject: <i>frūctūs</i>, <b>nominative plural</b>. Not <i>frūctus</i>, short: that is one fruit." },
        { id: "c20-fourth-4", type: "choice", shuffle: true,
          prompt: "Which noun is of the fourth declension?",
          options: forms(["versus, versūs", "amīcus, amīcī", "corpus, corporis", "virtūs, virtūtis"]), answer: "versus, versūs",
          whyNot: {
            "amīcus, amīcī": "The genitive <i>amīcī</i> ends in <b>-ī</b>: the second declension. The <b>-us</b> alone does not tell.",
            "corpus, corporis": "The genitive <i>corporis</i> ends in <b>-is</b>: the third declension, a neuter in -us.",
            "virtūs, virtūtis": "<i>Virtūs</i> ends in -ūs, but its genitive <i>virtūtis</i> ends in <b>-is</b>: the third declension."
          },
          clues: [
            { say: "Look at the second word of each entry: the genitive.", eliminates: "amīcus, amīcī" },
            { say: "A genitive in <b>-is</b> is the third declension.", eliminates: "corpus, corporis" }
          ],
          why: "The genitive tells the declension. <i>Versus, <b>versūs</b></i>: a genitive in <b>-ūs</b> is the fourth declension, as <i>frūctūs</i>." },
        { id: "c20-fourth-5", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Agricola", "nom", "agricola"), T(n("frūctūs", "acc", "frūctus")), n("cīvibus", "dat", "cīvis"), P(v("dat", "dō", "gives"), ".")],
          translation: "The farmer gives <b>fruits</b> to the citizens.",
          options: usSuspects(), answer: "acc",
          whyNot: {
            nom: "The subject is <i>Agricola</i>, and <i>dat</i> is singular: the fruits are what is given.",
            gen: "“Of the fruit” would leave <i>dat</i> with nothing given.",
            abl: "The ablative singular is <i>frūctū</i>: a lone long <b>-ū</b>, with no s."
          },
          clues: [
            { say: "<i>Agricola</i> is the subject of <i>dat</i>.", eliminates: "nom" },
            { say: "The ablative singular is <i>frūctū</i>, with no s.", eliminates: "abl" }
          ],
          why: "<i>Dat</i> needs an object: what is given. <i>Frūctūs</i> is the <b>accusative plural</b> here. Of one it would be <i>frūctum</i>." },
        { id: "c20-fourth-6", type: "choice", shuffle: true,
          prompt: "Which form is the ablative singular of <i>frūctus</i>?",
          options: forms(["frūctū", "frūctuī", "frūctum", "frūctūs"]), answer: "frūctū",
          whyNot: {
            "frūctuī": "<i>Frūctuī</i> ends in <b>-uī</b>: the dative, “to / for the fruit”.",
            "frūctum": "<i>Frūctum</i> ends in <b>-um</b>: the accusative singular, the object form of one.",
            "frūctūs": "<i>Frūctūs</i> is “of the fruit”, or the fruits as subject or object. None of these is “with / by”."
          },
          clues: [
            { say: "Here <b>-um</b> is the object form of one.", eliminates: "frūctum" },
            { say: "“To / for the fruit” ends in <b>-uī</b>.", eliminates: "frūctuī" }
          ],
          why: "Here the ablative singular is a lone long <b>-ū</b>: <b>frūctū</b>, “with / by the fruit”. The dative adds an ī: <i>frūctuī</i>." },
        { id: "c20-fourth-7", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Cōpia", "nom", "cōpia"), T(n("frūctūs", "gen", "frūctus")), A(n("magna", "nom", "magnus"), "Cōpia"), P(v("est", "sum", "is"), ".")],
          translation: "The supply <b>of fruit</b> is great.",
          options: usSuspects(), answer: "gen",
          whyNot: {
            nom: "<i>Est</i> is singular, and its subject is <i>Cōpia</i>, the supply.",
            acc: "<i>Est</i> takes no object: there is nothing here for an object to be.",
            abl: "The ablative singular is <i>frūctū</i>: a lone long <b>-ū</b>, with no s."
          },
          clues: [
            { say: "<i>Est</i> never takes an object.", eliminates: "acc" },
            { say: "<i>Cōpia</i> is the subject of <i>est</i>.", eliminates: "nom" }
          ],
          why: "<i>Cōpia</i> is the subject; <i>frūctūs</i> tells what the supply is of: the <b>genitive singular</b>, “of fruit”." },
        { id: "c20-fourth-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The poet recites <u>lines of verse</u>.”" + GAP_PROMPT,
          words: [n("Poēta", "nom", "poēta"), T(n("versūs", "acc", "versus")), P(v("recitat", "recitō", "recites"), ".")],
          translation: "The poet recites <b>lines of verse</b>.",
          options: forms(["versūs", "versum", "versuum", "versibus"]), answer: "versūs",
          whyNot: {
            "versum": "<i>Versum</i> ends in <b>-um</b>: one line, as the object. The English says lines.",
            "versuum": "<i>Versuum</i> ends in <b>-uum</b>: “of the lines of verse”. <i>Recitat</i> needs an object.",
            "versibus": "<i>Versibus</i> is dative AND ablative plural: “to / for” or “with / by” lines. <i>Recitat</i> wants an object."
          },
          clues: [
            { say: "Several lines, not one: not <b>-um</b>.", eliminates: "versum" },
            { say: "<i>Recitat</i> needs an object, not “of”.", eliminates: "versuum" }
          ],
          why: "The lines are the object of <i>recitat</i>, and there are several: the accusative plural <b>versūs</b>, as <i>frūctūs</i>." },
        { id: "c20-fourth-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher writes a poem <u>for the fruit</u>.”" + GAP_PROMPT,
          words: [n("Magistra", "nom", "magister"), T(n("frūctuī", "dat", "frūctus")), n("carmen", "acc", "carmen"), P(v("scrībit", "scrībō", "writes"), ".")],
          translation: "The teacher writes a poem <b>for the fruit</b>.",
          options: forms(["frūctuī", "frūctū", "frūctum", "frūctibus"]), answer: "frūctuī",
          whyNot: {
            "frūctū": "<i>Frūctū</i>, a lone long <b>-ū</b>, is the ablative: “with / by the fruit”.",
            "frūctum": "<i>Frūctum</i> is the object form of one. The object here is <i>carmen</i>, the poem.",
            "frūctibus": "<i>Frūctibus</i> is the dative AND the ablative plural: several fruits. The English says one."
          },
          clues: [
            { say: "<i>Carmen</i> is the object: not the <b>-um</b> form.", eliminates: "frūctum" },
            { say: "“For the fruit”: one fruit, not several.", eliminates: "frūctibus" }
          ],
          why: "The fruit gets the poem: the dative singular <b>frūctuī</b>, ending in <b>-uī</b>. On <i>frūctus</i> a lone long <b>-ū</b> is the ablative." },
        { id: "c20-fourth-10", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [S(n("Puerī", "nom", "puer")), T(n("frūctibus", "abl", "frūctus")), P(pv("satiantur", "satiō", "(they) are satisfied"), ".")],
          translation: "The boys are satisfied <b>with fruits</b>.",
          options: meanings([["abl", "Ablative plural"], ["dat", "Dative plural"], ["acc", "Accusative plural"], ["gen", "Genitive plural"]]), answer: "abl",
          whyNot: {
            dat: "<i>Frūctibus</i> is dative AND ablative plural. Nothing is given to the fruits: the boys are filled with them.",
            acc: "The accusative plural is <i>frūctūs</i>. A passive verb like <i>satiantur</i> takes no object.",
            gen: "The genitive plural is <i>frūctuum</i>, “of the fruits”."
          },
          clues: [
            { say: "“Of the fruits” would be <i>frūctuum</i>.", eliminates: "gen" },
            { say: "<i>Satiantur</i> is passive: it takes no object.", eliminates: "acc" }
          ],
          why: "<b>-ibus</b> is the dative AND the ablative plural. Here the boys are satisfied “with” fruits: the <b>ablative</b>." },
        { id: "c20-fourth-11", type: "choice", shuffle: true,
          prompt: "Which form is the accusative singular of <i>spīritus</i>, “spirit”?",
          options: forms(["spīritum", "spīritūs", "spīrituī", "spīritū"]), answer: "spīritum",
          whyNot: {
            "spīritūs": "<i>Spīritūs</i> is “of the spirit”, or spirits as subject or object: never one spirit as the object.",
            "spīrituī": "<i>Spīrituī</i> ends in <b>-uī</b>: the dative, “to / for the spirit”.",
            "spīritū": "<i>Spīritū</i>, a lone long <b>-ū</b>, is the ablative: “with / by the spirit”."
          },
          clues: [
            { say: "“To / for the spirit” ends in <b>-uī</b>.", eliminates: "spīrituī" },
            { say: "“With / by the spirit” is a lone long <b>-ū</b>.", eliminates: "spīritū" }
          ],
          why: "Here the object form of one ends in <b>-um</b>: <b>spīritum</b>, as <i>frūctum</i>. The long <b>-ūs</b> is an object only of several." },
        { id: "c20-fourth-12", type: "choice", shuffle: true,
          prompt: "Which form is the dative singular of <i>senātus</i>?",
          options: forms(["senātuī", "senātū", "senātum", "senātibus"]), answer: "senātuī",
          whyNot: {
            "senātū": "<i>Senātū</i>, a lone long <b>-ū</b>, is the ablative: “with / by the senate”.",
            "senātum": "<i>Senātum</i> ends in <b>-um</b>: the object form of one.",
            "senātibus": "<i>Senātibus</i> is the dative AND the ablative plural: “to / for” or “with / by” several senates."
          },
          clues: [
            { say: "<b>-ibus</b> is a plural ending.", eliminates: "senātibus" },
            { say: "Here <b>-um</b> is the object form of one.", eliminates: "senātum" }
          ],
          why: "Here the dative singular ends in <b>-uī</b>: <b>senātuī</b>, “to / for the senate”, as <i>frūctuī</i>." },
        { id: "c20-fourth-13", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl gives names <u>to the fruits</u>.”" + GAP_PROMPT,
          words: [n("Puella", "nom", "puella"), T(n("frūctibus", "dat", "frūctus")), n("nōmina", "acc", "nōmen"), P(v("dat", "dō", "gives"), ".")],
          translation: "The girl gives names <b>to the fruits</b>.",
          options: forms(["frūctibus", "frūctuī", "frūctūs", "frūctuum"]), answer: "frūctibus",
          whyNot: {
            "frūctuī": "<i>Frūctuī</i> is “to the fruit”, one. The English says fruits, several.",
            "frūctūs": "<i>Frūctūs</i> is “of the fruit”, or the fruits as subject or object. <i>Puella</i> is the subject, <i>nōmina</i> the object.",
            "frūctuum": "<i>Frūctuum</i> ends in <b>-uum</b>: “of the fruits”, not “to”."
          },
          clues: [
            { say: "“To the fruits”: several, so not <b>-uī</b>.", eliminates: "frūctuī" },
            { say: "“To”, not “of”: not <b>-uum</b>.", eliminates: "frūctuum" }
          ],
          why: "The fruits get the names: the dative plural <b>frūctibus</b>. The same form is the ablative plural; here the sentence asks “to”." },
        { id: "c20-fourth-14", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher has a book <u>of lines of verse</u>.”" + GAP_PROMPT,
          words: [n("Magister", "nom", "magister"), n("librum", "acc", "liber"), T(n("versuum", "gen", "versus")), P(v("habet", "habeō", "has"), ".")],
          translation: "The teacher has a book <b>of lines of verse</b>.",
          options: forms(["versuum", "versūs", "versuī", "versum"]), answer: "versuum",
          whyNot: {
            "versūs": "<i>Versūs</i> is “of the line”, or lines as subject or object. <i>Magister</i> is the subject, <i>librum</i> the object.",
            "versuī": "<i>Versuī</i> ends in <b>-uī</b>: the dative, “to / for the line”.",
            "versum": "<i>Versum</i> is the object form of one. The object here is <i>librum</i>."
          },
          clues: [
            { say: "<i>Librum</i> is the object: not the <b>-um</b> form.", eliminates: "versum" },
            { say: "“Of”, not “to / for”: not <b>-uī</b>.", eliminates: "versuī" }
          ],
          why: "“Of the lines”, several: the genitive plural <b>versuum</b>, with <b>-uum</b>, as <i>frūctuum</i>." }
      ]
    },
    /* ============================ FILE 2 ============================ */
    {
      id: "c20-cornu", n: 2, title: "Horns and Knees: cornū, genū", notebook: "c20-fructus-cornu",
      blurb: "Cornū: one form, four cases.",
      briefing: [
        { mood: "wave",
          say: "In this chapter a few nouns of the fourth declension are <b>neuter</b> and end in <b>-ū</b>: <i>cornū, cornūs</i>, n., “horn”; <i>genū, genūs</i>, n., “knee”." },
        { mood: "point",
          say: "In <i>cornū</i> and <i>genū</i>, <b>-ū</b> has four jobs: the subject, “to / for”, the object and “with / by” of one. <b>-ūs</b> is “of” one, never a plural." },
        { mood: "think", show: "recap",
          say: "As in every neuter, the subject and object forms are one. Several end in <b>-a</b>: <b>-ua</b>, subject or object. <b>-uum</b> is “of” several." },
        { mood: "point", point: "notebook", chart: "c20-fructus-cornu",
          say: "The second column of the chart in your <b>Notebook</b> gives <i>cornū</i>. <b>-ibus</b> is the dative AND the ablative plural." },
        { mood: "search",
          say: "Let’s find each form, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "-ū “the ___”, one (subject or object)" },
          { k: "dat", text: "-ū “to / for the ___”, one" },
          { k: "abl", text: "-ū “with / by the ___”, one" },
          { k: "gen", text: "-ūs “of the ___”, one" },
          { k: "nom", text: "-ua “the ___s” (subject or object)" },
          { k: "gen", text: "-uum “of the ___s”" },
          { k: "dat", text: "-ibus “to / for the ___s”, “with / by the ___s”" }
        ]
      },
      questions: [
        { id: "c20-cornu-1", type: "choice", shuffle: true,
          prompt: "Which form is the nominative plural of <i>cornū</i>, “horn”?",
          options: forms(["cornua", "cornūs", "cornū", "cornuum"]), answer: "cornua",
          whyNot: {
            "cornūs": "<i>Cornūs</i> is the genitive singular, “of the horn”. In <i>cornū</i> the <b>-ūs</b> is never a plural.",
            "cornū": "<i>Cornū</i> is the subject, “to / for”, object and “with / by” form of one horn.",
            "cornuum": "<i>Cornuum</i> ends in <b>-uum</b>: “of the horns”."
          },
          clues: [
            { say: "<b>-uum</b> says “of” several.", eliminates: "cornuum" },
            { say: "A lone <b>-ū</b> is always one horn.", eliminates: "cornū" }
          ],
          why: "<i>Cornū</i> is neuter: its subject form of several ends in <b>-a</b>, <b>cornua</b>, as <i>nōmina</i>." },
        { id: "c20-cornu-2", type: "choice", shuffle: true,
          prompt: "Which form is the genitive singular of <i>cornū</i>?",
          options: forms(["cornūs", "cornū", "cornua", "cornibus"]), answer: "cornūs",
          whyNot: {
            "cornū": "<i>Cornū</i> is the subject, “to / for”, object and “with / by” form. None of its four jobs is “of the horn”.",
            "cornua": "<i>Cornua</i> is the subject or object form of several: “horns”.",
            "cornibus": "<i>Cornibus</i> is the dative AND the ablative plural: “to / for” or “with / by the horns”."
          },
          clues: [
            { say: "<b>-ibus</b> is a plural ending.", eliminates: "cornibus" },
            { say: "Here <b>-a</b> is the neuter of several.", eliminates: "cornua" }
          ],
          why: "“Of the horn” is <b>cornūs</b>: <i>cornū, <b>cornūs</b></i>, n. Here <b>-ūs</b> is “of” one, never a plural." },
        { id: "c20-cornu-3", type: "choice", shuffle: true,
          prompt: "Which form is the genitive plural of <i>cornū</i>?",
          options: forms(["cornuum", "cornūs", "cornua", "cornibus"]), answer: "cornuum",
          whyNot: {
            "cornūs": "<i>Cornūs</i> is “of the horn”: one horn, never a plural.",
            "cornua": "<i>Cornua</i> is “horns” as the subject or the object.",
            "cornibus": "<i>Cornibus</i> is the dative AND the ablative plural: “to / for” or “with / by the horns”."
          },
          clues: [
            { say: "<i>Cornūs</i> is always one horn.", eliminates: "cornūs" },
            { say: "<b>-ibus</b> is “to” or “with”, not “of”.", eliminates: "cornibus" }
          ],
          why: "“Of the horns” ends in <b>-uum</b>: <b>cornuum</b>, as <i>frūctuum</i>." },
        { id: "c20-cornu-4", type: "choice", shuffle: true,
          prompt: "Which form is the dative and the ablative plural of <i>genū</i>?",
          options: forms(["genibus", "genū", "genua", "genuum"]), answer: "genibus",
          whyNot: {
            "genū": "<i>Genū</i> is the subject, “to / for”, object and “with / by” form of one knee.",
            "genua": "<i>Genua</i> is “knees” as the subject or object: never “to” or “with”.",
            "genuum": "<i>Genuum</i> ends in <b>-uum</b>: “of the knees”."
          },
          clues: [
            { say: "A lone <b>-ū</b> is one knee.", eliminates: "genū" },
            { say: "<b>-uum</b> says “of”.", eliminates: "genuum" }
          ],
          why: "<b>Genibus</b> is one form with two jobs: “to / for the knees” and “with / by the knees”, as <i>frūctibus</i>." },
        { id: "c20-cornu-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The boys hear <u>the horns</u>.”" + GAP_PROMPT,
          words: [n("Puerī", "nom", "puer"), T(n("cornua", "acc", "cornū")), P(v("audiunt", "audiō", "hear"), ".")],
          translation: "The boys hear <b>the horns</b>.",
          options: forms(["cornua", "cornū", "cornūs", "cornibus"]), answer: "cornua",
          whyNot: {
            "cornū": "<i>Cornū</i> is subject, “to”, object or “with”, but always one horn. The English says horns.",
            "cornūs": "<i>Cornūs</i> is “of the horn”: one horn, never a plural.",
            "cornibus": "<i>Cornibus</i> is “to / for” or “with / by the horns”. <i>Audiunt</i> needs its object."
          },
          clues: [
            { say: "Several horns: not a lone <b>-ū</b>.", eliminates: "cornū" },
            { say: "<i>Cornūs</i> is always one horn.", eliminates: "cornūs" }
          ],
          why: "The horns are the object, and several: <b>cornua</b>. A neuter’s object form is its subject form, <b>-a</b> for several." },
        { id: "c20-cornu-6", type: "choice", shuffle: true, gap: true,
          prompt: "“There is nothing in <u>the horn</u>.”" + GAP_PROMPT,
          words: [n("Nihil", "nom", "nihil"), IN(), T(n("cornū", "abl", "cornū", { tag: "after in" })), P(v("est", "sum", "is"), ".")],
          translation: "There is nothing <b>in the horn</b>.",
          options: forms(["cornū", "cornua", "cornūs", "cornibus"]), answer: "cornū",
          whyNot: {
            "cornua": "<i>Cornua</i> is “horns”, subject or object. <i>In</i> with an object form is “into”, and the English says one horn.",
            "cornūs": "<i>Cornūs</i> is “of the horn”. <i>In</i> never takes the genitive.",
            "cornibus": "<i>In cornibus</i> is “in the horns”: several. The English says one horn."
          },
          clues: [
            { say: "<i>In</i> takes no genitive.", eliminates: "cornūs" },
            { say: "One horn: not <b>-ibus</b>.", eliminates: "cornibus" }
          ],
          why: "<i>Est</i>: nothing moves, so <i>in</i> takes the ablative, <b>cornū</b>. The same <b>-ū</b> is also the subject, “to / for” and object form." },
        { id: "c20-cornu-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl’s <u>knees</u> are small.”" + GAP_PROMPT,
          words: [T(n("Genua", "nom", "genū")), n("puellae", "gen", "puella"), A(n("parva", "nom", "parvus"), "Genua"), P(v("sunt", "sum", "are"), ".")],
          translation: "The girl’s <b>knees</b> are small.",
          options: forms(["genua", "genū", "genūs", "genibus"]), answer: "genua",
          whyNot: {
            "genū": "<i>Genū</i> has four jobs, but always one knee. <i>Sunt</i> and <i>parva</i> say several.",
            "genūs": "<i>Genūs</i> is “of the knee”: the sentence would have no subject.",
            "genibus": "<i>Genibus</i> is “to / for” or “with / by the knees”. A subject is neither."
          },
          clues: [
            { say: "<i>Sunt</i> is plural: not one knee.", eliminates: "genū" },
            { say: "The subject is never <b>-ibus</b>.", eliminates: "genibus" }
          ],
          why: "<i>Sunt</i> needs a subject of several: <b>genua</b>, neuter plural, with <i>parva</i>." },
        { id: "c20-cornu-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The shape <u>of the horn</u> is beautiful.”" + GAP_PROMPT,
          words: [n("Fōrma", "nom", "fōrma"), T(n("cornūs", "gen", "cornū")), A(n("pulchra", "nom", "pulcher"), "Fōrma"), P(v("est", "sum", "is"), ".")],
          translation: "The shape <b>of the horn</b> is beautiful.",
          options: forms(["cornūs", "cornū", "cornua", "cornuum"]), answer: "cornūs",
          whyNot: {
            "cornū": "<i>Cornū</i> is subject, “to / for”, object or “with / by”. None of its four jobs is “of the horn”.",
            "cornua": "<i>Cornua</i> is “horns”, subject or object. <i>Est</i> is singular and takes no object.",
            "cornuum": "<i>Cornuum</i> is “of the horns”, several. The English says one horn."
          },
          clues: [
            { say: "One horn, not several: not <b>-uum</b>.", eliminates: "cornuum" },
            { say: "<i>Est</i> is singular, and its subject is <i>Fōrma</i>.", eliminates: "cornua" }
          ],
          why: "<i>Fōrma</i> is the subject; “of the horn” is the genitive, <b>cornūs</b>. Here <b>-ūs</b> is one horn." },
        { id: "c20-cornu-9", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [T(n("Cornū", "nom", "cornū")), n("puerī", "gen", "puer"), A(n("longum", "nom", "longus"), "Cornū"), P(v("est", "sum", "is"), ".")],
          translation: "The boy’s <b>horn</b> is long.",
          options: meanings([["nom", "Nominative singular"], ["dat", "Dative singular"], ["acc", "Accusative singular"], ["abl", "Ablative singular"]]), answer: "nom",
          whyNot: {
            dat: "<i>Cornū</i> can be “to / for the horn”, but nothing is given to it, and <i>est</i> needs a subject.",
            acc: "<i>Cornū</i> can be the object form, but <i>est</i> takes no object.",
            abl: "<i>Cornū</i> can be “with / by the horn”, but nothing is done with it here."
          },
          clues: [
            { say: "<i>Est</i> never takes an object.", eliminates: "acc" },
            { say: "Nothing is given here.", eliminates: "dat" }
          ],
          why: "<i>Est</i> needs a subject, and <i>puerī</i> only says whose: <i>cornū</i> is the <b>nominative</b>. The same <b>-ū</b> has three more jobs." },
        { id: "c20-cornu-10", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Liber", "nom", "liber"), IN("in", "in, on"), T(n("genū", "abl", "genū", { tag: "after in" })), n("magistrī", "gen", "magister"), P(v("est", "sum", "is"), ".")],
          translation: "The book is on the teacher’s <b>knee</b>.",
          options: meanings([["abl", "Ablative singular"], ["nom", "Nominative singular"], ["acc", "Accusative singular"], ["dat", "Dative singular"]]), answer: "abl",
          whyNot: {
            nom: "<i>Genū</i> can be the subject form, but the subject here is <i>Liber</i>.",
            acc: "<i>Genū</i> can be the object form, but <i>in</i> with it would be “into”, a motion. <i>Est</i> says where the book is.",
            dat: "<i>Genū</i> can be “to / for the knee”, but nothing is given to it here."
          },
          clues: [
            { say: "<i>Liber</i> is the subject of <i>est</i>.", eliminates: "nom" },
            { say: "Nothing is given to the knee.", eliminates: "dat" }
          ],
          why: "<i>Est</i>: nothing moves. So <i>in genū</i> is “on the knee”, the <b>ablative</b>. The same <b>-ū</b> has three more jobs." },
        { id: "c20-cornu-11", type: "choice", shuffle: true,
          prompt: "Which form is a neuter plural?",
          options: forms(["cornua", "frūctūs", "cornūs", "manūs"]), answer: "cornua",
          whyNot: {
            "frūctūs": "<i>Frūctūs</i> is “of the fruit”, or fruits as subject or object. <i>Frūctus</i> is masculine.",
            "cornūs": "<i>Cornūs</i> is the genitive singular of <i>cornū</i>: “of the horn”, one.",
            "manūs": "<i>Manūs</i> is “of the hand”, or hands as subject or object. <i>Manus</i> is feminine."
          },
          clues: [
            { say: "<i>Cornūs</i> is one horn: “of the horn”.", eliminates: "cornūs" },
            { say: "<i>Manus, manūs</i> is feminine.", eliminates: "manūs" }
          ],
          why: "Every neuter ends in <b>-a</b> when several are subject or object: <b>cornua</b>, as <i>nōmina</i>. <b>-ūs</b> is no neuter plural." },
        { id: "c20-cornu-12", type: "choice", shuffle: true,
          prompt: "Which form can be the subject, the object, the dative and the ablative singular?",
          options: forms(["cornū", "cornūs", "cornua", "frūctū"]), answer: "cornū",
          whyNot: {
            "cornūs": "<i>Cornūs</i> is only the genitive singular, “of the horn”.",
            "cornua": "<i>Cornua</i> is the subject and object form of several: never one, never “to” or “with”.",
            "frūctū": "<i>Frūctū</i> is only the ablative, “with / by the fruit”. Its subject form is <i>frūctus</i>."
          },
          clues: [
            { say: "Here <b>-a</b> is several.", eliminates: "cornua" },
            { say: "<i>Frūctus</i> is masculine: its <b>-ū</b> has one job.", eliminates: "frūctū" }
          ],
          why: "In the neuter <i>cornū</i>, the lone <b>-ū</b> has four jobs: subject, “to / for”, object and “with / by” of one. Not <i>cornūs</i>, “of the horn”." }
      ]
    },
    /* ============================ FILE 3 ============================ */
    {
      id: "c20-manus", n: 3, title: "The Hand Is Feminine: manus", notebook: "c20-fructus-cornu",
      blurb: "Manus is feminine: dextra manus.",
      briefing: [
        { mood: "wave",
          say: "In this chapter <i>manus, manūs</i>, f., “hand”, is of the fourth declension and <b>feminine</b>. Most nouns in <b>-us</b> of this declension are masculine." },
        { mood: "point",
          say: "An adjective agrees with its noun in gender, number and case, not in letters: a feminine noun in <b>-us</b> takes a feminine adjective." },
        { mood: "think", show: "recap",
          say: "An adjective like <i>longus</i> keeps its own endings: feminine <b>-a, -ae, -am, -ā</b>; masculine <b>-us, -ī, -ō, -um</b>; neuter <b>-um</b>, and <b>-a</b> for several." },
        { mood: "point", point: "notebook", chart: "c20-fructus-cornu",
          say: "The chart in your <b>Notebook</b> gives the noun’s endings; the adjective’s are its own, as <i>longus, longa, longum</i>." },
        { mood: "search",
          say: "Let’s match each adjective, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "feminine, one: -a, -ae, -am, -ā (longa, longae, longam, longā)" },
          { k: "nom", text: "masculine, one: -us, -ī, -ō, -um (longus, longī, longō, longum)" },
          { k: "nom", text: "neuter: -um (one), -a (several: longa)" },
          { k: "nom", text: "like fortis: -is, -ī, -em (one), -ēs, -ium, -ibus (several)" }
        ]
      },
      questions: [
        { id: "c20-manus-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy writes with his right <u>hand</u>.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), A(n("dextrā", "abl", "dexter"), "manū"), T(n("manū", "abl", "manus")), P(v("scrībit", "scrībō", "writes"), ".")],
          translation: "The boy writes <b>with his right hand</b>.",
          options: forms(["manū", "manum", "manūs", "manibus"]), answer: "manū",
          whyNot: {
            "manum": "<i>Manum</i> ends in <b>-um</b>: the object form. <i>Scrībit</i> has no object here, and <i>dextrā</i> is ablative.",
            "manūs": "<i>Manūs</i> is “of the hand”, or hands as subject or object. <i>Dextrā</i> is one, “with”.",
            "manibus": "<i>Manibus</i> is “to / for” or “with / by the hands”: several. <i>Dextrā</i> is singular."
          },
          clues: [
            { say: "One hand: not <b>-ibus</b>.", eliminates: "manibus" },
            { say: "<i>Scrībit</i> has no object here.", eliminates: "manum" }
          ],
          why: "“With his hand”: the ablative singular <b>manū</b>, a lone long <b>-ū</b>. <i>Dextrā</i>, feminine, agrees with it." },
        { id: "c20-manus-2", type: "choice", shuffle: true, gap: true,
          prompt: "“A <u>kind</u> hand helps the girl.”" + GAP_PROMPT,
          words: [n("Manus", "nom", "manus"), T(A(n("bona", "nom", "bonus", { g: "good, kind" }), "Manus")), n("puellam", "acc", "puella"), P(v("iuvat", "iuvō", "helps"), ".")],
          translation: "A <b>kind</b> hand helps the girl.",
          options: forms(["bona", "bonus", "bonum", "bonae"]), answer: "bona",
          whyNot: {
            "bonus": "<i>Bonus</i> is the masculine subject form. <i>Manus</i> is feminine, though it ends in <b>-us</b>.",
            "bonum": "<i>Bonum</i> is the neuter, or the masculine object form. <i>Manus</i> is feminine and the subject.",
            "bonae": "<i>Bonae</i> is the feminine “of” or “to” one, or the subject of several. <i>Manus</i> is one, the subject."
          },
          clues: [
            { say: "<i>Manus, manūs</i> is feminine.", eliminates: "bonus" },
            { say: "One hand, the subject.", eliminates: "bonae" }
          ],
          why: "<i>Manus</i> is feminine, one, the subject: <b>bona</b>. The adjective takes its own feminine ending, not the noun’s <b>-us</b>." },
        { id: "c20-manus-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl holds a book in her <u>right</u> hand.”" + GAP_PROMPT,
          words: [n("Puella", "nom", "puella"), n("librum", "acc", "liber"), IN(), T(A(n("dextrā", "abl", "dexter"), "manū")), n("manū", "abl", "manus", { tag: "after in" }), P(v("tenet", "teneō", "holds"), ".")],
          translation: "The girl holds a book in her <b>right</b> hand.",
          options: forms(["dextrā", "dextrō", "dextram", "dextrae"]), answer: "dextrā",
          whyNot: {
            "dextrō": "<i>Dextrō</i> is the masculine or neuter “to” or “with”. <i>Manū</i> is feminine, though it ends in <b>-ū</b>.",
            "dextram": "<i>Dextram</i> is the feminine object form: with <i>in</i> it would be “into”, and <i>manū</i> is ablative.",
            "dextrae": "<i>Dextrae</i> is the feminine “of” or “to” one, or the subject of several. <i>Manū</i> is ablative."
          },
          clues: [
            { say: "<i>Manus</i> is feminine.", eliminates: "dextrō" },
            { say: "Nothing moves into the hand.", eliminates: "dextram" }
          ],
          why: "<i>In manū</i>: the hand is feminine, one, ablative. So <b>dextrā</b>, as <i>pulchrā</i>." },
        { id: "c20-manus-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The power of the <u>left</u> hand is great.”" + GAP_PROMPT,
          words: [n("Vīs", "nom", "vīs"), n("manūs", "gen", "manus"), T(A(n("sinistrae", "gen", "sinister"), "manūs")), A(n("magna", "nom", "magnus"), "Vīs"), P(v("est", "sum", "is"), ".")],
          translation: "The power of the <b>left</b> hand is great.",
          options: forms(["sinistrae", "sinistrī", "sinistram", "sinistrā"]), answer: "sinistrae",
          whyNot: {
            "sinistrī": "<i>Sinistrī</i> is the masculine or neuter “of” one, or the masculine of several. <i>Manus</i> is feminine.",
            "sinistram": "<i>Sinistram</i> is the feminine object form. <i>Est</i> takes no object, and <i>manūs</i> is “of the hand”.",
            "sinistrā": "<i>Sinistrā</i> is the feminine ablative, “with the left”. <i>Manūs</i> here is “of the hand”."
          },
          clues: [
            { say: "<i>Est</i> never takes an object.", eliminates: "sinistram" },
            { say: "<i>Manus</i> is feminine.", eliminates: "sinistrī" }
          ],
          why: "<i>Vīs</i> is the subject; <i>manūs</i> is “of the hand”, feminine: <b>sinistrae</b>, as <i>pulchrae</i>." },
        { id: "c20-manus-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl loves the <u>small</u> fruit.”" + GAP_PROMPT,
          words: [n("Puella", "nom", "puella"), n("frūctum", "acc", "frūctus"), T(A(n("parvum", "acc", "parvus"), "frūctum")), P(v("amat", "amō", "loves"), ".")],
          translation: "The girl loves the <b>small</b> fruit.",
          options: forms(["parvum", "parvam", "parvō", "parvōs"]), answer: "parvum",
          whyNot: {
            "parvam": "<i>Parvam</i> is the feminine object form, as if <i>frūctus</i> were like <i>manus</i>. <i>Frūctus, frūctūs</i> is masculine.",
            "parvō": "<i>Parvō</i> is the masculine or neuter “to” or “with”. <i>Frūctum</i> is the object form.",
            "parvōs": "<i>Parvōs</i> is the masculine object form of several. <i>Frūctum</i> is one."
          },
          clues: [
            { say: "One fruit: not <b>-ōs</b>.", eliminates: "parvōs" },
            { say: "<i>Frūctus, frūctūs</i> is masculine.", eliminates: "parvam" }
          ],
          why: "<i>Frūctum</i> is masculine, one, the object: <b>parvum</b>. Here the letters match, as they often do." },
        { id: "c20-manus-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl waits with <u>great</u> fear.”" + GAP_PROMPT,
          words: [n("Puella", "nom", "puella"), T(A(n("magnō", "abl", "magnus"), "metū")), n("metū", "abl", "metus"), P(v("exspectat", "exspectō", "waits"), ".")],
          translation: "The girl waits with <b>great</b> fear.",
          options: forms(["magnō", "magnā", "magnum", "magnī"]), answer: "magnō",
          whyNot: {
            "magnā": "<i>Magnā</i> is the feminine ablative, as if every noun in <b>-us</b> were like <i>manus</i>. <i>Metus</i> is masculine.",
            "magnum": "<i>Magnum</i> is an object form, or the neuter subject. <i>Metū</i> is the ablative, “with fear”.",
            "magnī": "<i>Magnī</i> is the masculine “of” one, or the subject of several. <i>Metū</i> is one, ablative."
          },
          clues: [
            { say: "<i>Metus, metūs</i> is masculine.", eliminates: "magnā" },
            { say: "“With fear”: no object form.", eliminates: "magnum" }
          ],
          why: "<i>Metū</i> is masculine, one, ablative: <b>magnō</b>. The noun ends in <b>-ū</b>, its adjective in <b>-ō</b>." },
        { id: "c20-manus-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy sees <u>large</u> horns.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), n("cornua", "acc", "cornū"), T(A(n("magna", "acc", "magnus", { g: "large, great" }), "cornua")), P(v("videt", "videō", "sees"), ".")],
          translation: "The boy sees <b>large</b> horns.",
          options: forms(["magna", "magnōs", "magnum", "magnās"]), answer: "magna",
          whyNot: {
            "magnōs": "<i>Magnōs</i> is the masculine object form of several. <i>Cornū, cornūs</i> is neuter.",
            "magnum": "<i>Magnum</i> is the neuter of one, or the masculine object form. <i>Cornua</i> are several.",
            "magnās": "<i>Magnās</i> is the feminine object form of several. <i>Cornū</i> is neuter."
          },
          clues: [
            { say: "Several horns: not <b>-um</b>.", eliminates: "magnum" },
            { say: "<i>Cornū</i> is neuter, not feminine.", eliminates: "magnās" }
          ],
          why: "<i>Cornua</i> are neuter and several: <b>magna</b>, as every neuter plural." },
        { id: "c20-manus-8", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>A band</u> of poets writes a poem.”" + GAP_PROMPT,
          words: [T(n("Manus", "nom", "manus", { g: "band" })), n("poētārum", "gen", "poēta"), n("carmen", "acc", "carmen"), P(v("scrībit", "scrībō", "writes"), ".")],
          translation: "<b>A band</b> of poets writes a poem.",
          options: forms(["manus", "manum", "manuī", "manū"]), answer: "manus",
          whyNot: {
            "manum": "<i>Manum</i> is the object form. The object here is <i>carmen</i>, and <i>scrībit</i> needs a subject.",
            "manuī": "<i>Manuī</i> ends in <b>-uī</b>: “to / for a band”.",
            "manū": "<i>Manū</i>, a lone long <b>-ū</b>, is “with / by a band”, or “by hand”."
          },
          clues: [
            { say: "<i>Carmen</i> is the object.", eliminates: "manum" },
            { say: "“To / for a band” ends in <b>-uī</b>.", eliminates: "manuī" }
          ],
          why: "<i>Scrībit</i> needs a subject: <b>manus</b>. <i>Manus</i> is “hand”, and also a band of people: here the poets’ band." },
        { id: "c20-manus-9", type: "choice", shuffle: true,
          prompt: "Which noun goes with <i>bona</i>?",
          options: forms(["manus", "frūctus", "metus", "cornū"]), answer: "manus",
          whyNot: {
            "frūctus": "<i>Frūctus, frūctūs</i> is masculine, as most nouns in <b>-us</b> of this declension: <i>frūctus bonus</i>.",
            "metus": "<i>Metus, metūs</i> is masculine: <i>metus bonus</i>.",
            "cornū": "<i>Cornū, cornūs</i> is neuter and one: <i>cornū bonum</i>. <i>Bona</i> is neuter only of several."
          },
          clues: [
            { say: "<i>Cornū</i> is one, and neuter.", eliminates: "cornū" },
            { say: "<i>Metus, metūs</i> is masculine.", eliminates: "metus" }
          ],
          why: "<i>Bona</i> is the feminine subject form of one. <i>Manus, manūs</i> is <b>feminine</b>: <i>manus bona</i>." },
        { id: "c20-manus-10", type: "choice", shuffle: true,
          prompt: "Which form of <i>sinister</i> goes with <i>manum</i>?",
          options: forms(["sinistram", "sinistrum", "sinistrā", "sinistrae"]), answer: "sinistram",
          whyNot: {
            "sinistrum": "<i>Sinistrum</i> copies the <b>-um</b>, but it is masculine or neuter. <i>Manus</i> is feminine.",
            "sinistrā": "<i>Sinistrā</i> is the feminine ablative, “with the left”. <i>Manum</i> is the object form.",
            "sinistrae": "<i>Sinistrae</i> is the feminine “of” or “to” one, or the subject of several. <i>Manum</i> is the object."
          },
          clues: [
            { say: "<i>Manus</i> is feminine.", eliminates: "sinistrum" },
            { say: "<i>Manum</i> is the object form, not “with”.", eliminates: "sinistrā" }
          ],
          why: "<i>Manum</i> is feminine, one, the object: <b>sinistram</b>, as <i>pulchram</i>. The letters <b>-um</b> do not decide." },
        { id: "c20-manus-11", type: "choice", shuffle: true,
          prompt: "Which sentence is right Latin?",
          options: forms(["Manus mea parva est.", "Manus meus parvus est.", "Manus meum parvum est.", "Manum meam parvam est."]), answer: "Manus mea parva est.",
          whyNot: {
            "Manus meus parvus est.": "<i>Meus</i> and <i>parvus</i> are masculine. <i>Manus</i> is feminine, though it ends in <b>-us</b>.",
            "Manus meum parvum est.": "<i>Meum parvum</i> is the neuter, as for a noun in <b>-ū</b>. <i>Manus</i> is feminine.",
            "Manum meam parvam est.": "<i>Manum</i> is the object form. <i>Est</i> takes no object: the subject is <i>manus</i>."
          },
          clues: [
            { say: "<i>Est</i> needs a subject, not an object.", eliminates: "Manum meam parvam est." },
            { say: "<i>Manus</i> is not neuter.", eliminates: "Manus meum parvum est." }
          ],
          why: "<i>Manus</i> is feminine, one, the subject: <b>mea parva</b>. “My hand is small.”" },
        { id: "c20-manus-12", type: "choice", shuffle: true,
          prompt: "Which sentence is right Latin?",
          options: forms(["Cornū tuum magnum est.", "Cornū tuus magnus est.", "Cornū tua magna est.", "Cornua tuum magnum est."]), answer: "Cornū tuum magnum est.",
          whyNot: {
            "Cornū tuus magnus est.": "<i>Tuus magnus</i> is masculine. <i>Cornū, cornūs</i> is neuter.",
            "Cornū tua magna est.": "<i>Tua magna</i> is the feminine of one, or the neuter of several. <i>Cornū</i> is neuter and one.",
            "Cornua tuum magnum est.": "<i>Cornua</i> is several, “horns”. <i>Tuum</i>, <i>magnum</i> and <i>est</i> are of one."
          },
          clues: [
            { say: "<i>Est</i> is one: one horn.", eliminates: "Cornua tuum magnum est." },
            { say: "<i>Cornū</i> is not masculine.", eliminates: "Cornū tuus magnus est." }
          ],
          why: "<i>Cornū</i> is neuter, one, the subject: <b>tuum magnum</b>. “Your horn is large.”" }
      ]
    },
    /* ============================ FILE 4 ============================ */
    {
      id: "c20-like", n: 4, title: "Fourth or Second? -ūs or -ī", notebook: "c20-fructus-cornu",
      blurb: "Frūctus or amīcus? The genitive tells.",
      briefing: [
        { mood: "wave",
          say: "Here three declensions have nouns in <b>-us</b>: <i>numerus, numerī</i> (the second), <i>frūctus, frūctūs</i> (the fourth), <i>tempus, temporis</i> (the third, a neuter)." },
        { mood: "point",
          say: "The dictionary entry’s <b>genitive</b> tells them apart: <b>-ī</b> for the second, <b>-ūs</b> for the fourth, <b>-is</b> for the third. The subject form alone does not." },
        { mood: "think", show: "recap",
          say: "The ending <b>-ūs</b> is also the subject form of a few nouns of the third declension, whose entry reads <b>-ūs, -ūtis</b>: their genitive is <b>-ūtis</b>." },
        { mood: "point", point: "notebook", chart: "c20-fructus-cornu",
          say: "The chart in your <b>Notebook</b> gives <i>frūctus</i>: its genitive <i>frūctūs</i> is the sign of the fourth declension." },
        { mood: "search",
          say: "Let’s sort each noun, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "gen", text: "numerus, numerī, m.: the second (-ī)" },
          { k: "gen", text: "manus, manūs, f.: the fourth (-ūs)" },
          { k: "gen", text: "tempus, temporis, n.: the third (-is)" },
          { k: "gen", text: "an entry in -ūs, -ūtis: the third" },
          { k: "acc", text: "-um, the object form of one: numerum (second), manum (fourth)" }
        ]
      },
      questions: [
        { id: "c20-like-1", type: "choice", shuffle: true,
          prompt: "Which noun goes like <i>frūctus</i>?",
          options: forms(["senātus, senātūs", "animus, animī", "corpus, corporis", "virtūs, virtūtis"]), answer: "senātus, senātūs",
          whyNot: {
            "animus, animī": "The genitive <i>animī</i> ends in <b>-ī</b>: the second declension.",
            "corpus, corporis": "The genitive <i>corporis</i> ends in <b>-is</b>: the third declension, a neuter in -us.",
            "virtūs, virtūtis": "<i>Virtūs</i> is the subject form; its genitive <i>virtūtis</i> ends in <b>-is</b>: the third declension."
          },
          clues: [
            { say: "Look at the genitive, the second word.", eliminates: "animus, animī" },
            { say: "A genitive in <b>-is</b> is the third declension.", eliminates: "corpus, corporis" }
          ],
          why: "<i>Senātus, <b>senātūs</b></i>: a genitive in <b>-ūs</b>, as <i>frūctūs</i>. The fourth declension." },
        { id: "c20-like-2", type: "choice", shuffle: true,
          prompt: "Which noun goes like <i>frūctus</i>?",
          options: forms(["versus, versūs", "populus, populī", "scelus, sceleris", "senectūs, senectūtis"]), answer: "versus, versūs",
          whyNot: {
            "populus, populī": "The genitive <i>populī</i> ends in <b>-ī</b>: the second declension.",
            "scelus, sceleris": "The genitive <i>sceleris</i> ends in <b>-is</b>: the third declension, a neuter in -us.",
            "senectūs, senectūtis": "<i>Senectūs</i> is the subject form; its genitive <i>senectūtis</i> ends in <b>-is</b>: the third declension."
          },
          clues: [
            { say: "A genitive in <b>-ī</b> is the second declension.", eliminates: "populus, populī" },
            { say: "<b>-ūtis</b> is a genitive of the third declension.", eliminates: "senectūs, senectūtis" }
          ],
          why: "<i>Versus, <b>versūs</b></i>: a genitive in <b>-ūs</b>, as <i>frūctūs</i>. The fourth declension." },
        { id: "c20-like-3", type: "choice", shuffle: true,
          prompt: "Which noun goes like <i>amīcus</i>?",
          options: forms(["oculus, oculī", "metus, metūs", "senectūs, senectūtis", "genus, generis"]), answer: "oculus, oculī",
          whyNot: {
            "metus, metūs": "The genitive <i>metūs</i> ends in <b>-ūs</b>: the fourth declension, as <i>frūctūs</i>.",
            "senectūs, senectūtis": "<i>Senectūs</i> is the subject form; its genitive <i>senectūtis</i> ends in <b>-is</b>: the third.",
            "genus, generis": "The genitive <i>generis</i> ends in <b>-is</b>: the third declension, a neuter in -us."
          },
          clues: [
            { say: "<i>Amīcī</i> ends in <b>-ī</b>, not <b>-ūs</b>.", eliminates: "metus, metūs" },
            { say: "A genitive in <b>-is</b> is the third declension.", eliminates: "genus, generis" }
          ],
          why: "<i>Amīcus, amīcī</i>: the genitive in <b>-ī</b>, the second declension. So too <i>oculus, <b>oculī</b></i>." },
        { id: "c20-like-4", type: "choice", shuffle: true,
          prompt: "Which form is the ablative singular of <i>spīritus</i>?",
          options: forms(["spīritū", "spīritūs", "spīrituī", "spīrituum"]), answer: "spīritū",
          whyNot: {
            "spīritūs": "<i>Spīritūs</i> is “of the spirit”, or spirits as subject or object. None of these is “with / by”.",
            "spīrituī": "<i>Spīrituī</i> ends in <b>-uī</b>: the dative, “to / for the spirit”.",
            "spīrituum": "<i>Spīrituum</i> ends in <b>-uum</b>: “of the spirits”, several."
          },
          clues: [
            { say: "<b>-uum</b> says “of” several.", eliminates: "spīrituum" },
            { say: "“To / for the spirit” ends in <b>-uī</b>.", eliminates: "spīrituī" }
          ],
          why: "Here the ablative singular is a lone long <b>-ū</b>: <b>spīritū</b>, “with / by the spirit”, as <i>frūctū</i>." },
        { id: "c20-like-5", type: "choice", shuffle: true,
          prompt: "Which form is the genitive singular of <i>metus</i>?",
          options: forms(["metūs", "metuī", "metū", "metum"]), answer: "metūs",
          whyNot: {
            "metuī": "<i>Metuī</i> ends in <b>-uī</b>: the dative, “to / for fear”.",
            "metū": "<i>Metū</i>, a lone long <b>-ū</b>, is the ablative: “with / by fear”.",
            "metum": "<i>Metum</i> ends in <b>-um</b>: the object form, as <i>amīcum</i> in the second declension."
          },
          clues: [
            { say: "Here <b>-um</b> is the object form of one.", eliminates: "metum" },
            { say: "“To / for fear” ends in <b>-uī</b>.", eliminates: "metuī" }
          ],
          why: "<i>Metus, <b>metūs</b></i>: the genitive in <b>-ūs</b>, as <i>frūctūs</i>. The second declension would have <b>-ī</b>." },
        { id: "c20-like-6", type: "choice", shuffle: true,
          prompt: "Which form is the nominative plural of <i>versus</i>?",
          options: forms(["versūs", "versuī", "versū", "versibus"]), answer: "versūs",
          whyNot: {
            "versuī": "<i>Versuī</i> ends in <b>-uī</b>: the dative, “to / for the line of verse”.",
            "versū": "<i>Versū</i>, a lone long <b>-ū</b>, is the ablative: “with / by the line”.",
            "versibus": "<i>Versibus</i> is the dative AND the ablative plural. A subject is neither."
          },
          clues: [
            { say: "A subject never ends in <b>-ibus</b>.", eliminates: "versibus" },
            { say: "On <i>versus</i>, a lone long <b>-ū</b> is “with / by”.", eliminates: "versū" }
          ],
          why: "The lines as the subject: <b>versūs</b>, with <b>-ūs</b>, as <i>frūctūs</i>. The second declension has <b>-ī</b> here." },
        { id: "c20-like-7", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [T(S(n("Virtūs", "nom", "virtūs"))), n("poētae", "gen", "poēta"), P(pv("laudātur", "laudō", "is praised"), ".")],
          translation: "The poet’s <b>courage</b> is praised.",
          options: meanings([["nom", "Nominative singular"], ["gen", "Genitive singular"], ["acc", "Accusative singular"], ["abl", "Ablative singular"]]), answer: "nom",
          whyNot: {
            gen: "<i>Virtūs, virtūtis</i> is of the third declension: its genitive is <i>virtūtis</i>. “Of the poet” is <i>poētae</i>.",
            acc: "The accusative is <i>virtūtem</i>. A passive verb takes no object.",
            abl: "The ablative is <i>virtūte</i>."
          },
          clues: [
            { say: "<i>Laudātur</i> is passive: it takes no object.", eliminates: "acc" },
            { say: "The ablative would be <i>virtūte</i>.", eliminates: "abl" }
          ],
          why: "<i>Laudātur</i> needs a subject, and <i>poētae</i> only says whose: <i>virtūs</i> is the <b>nominative</b>. Its <b>-ūs</b> is no genitive." },
        { id: "c20-like-8", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [T(n("Frūctus", "nom", "frūctus")), n("agricolam", "acc", "agricola"), P(v("dēlectat", "dēlectō", "delights"), ".")],
          translation: "<b>The fruit</b> delights the farmer.",
          options: meanings([["nom", "Nominative singular"], ["gen", "Genitive singular"], ["acc", "Accusative plural"], ["abl", "Ablative singular"]]), answer: "nom",
          whyNot: {
            gen: "The genitive is <i>frūctūs</i>, with a long <b>ū</b>. The short <b>-us</b> is the subject form of one.",
            acc: "The accusative plural is <i>frūctūs</i> too. The object here is <i>agricolam</i>.",
            abl: "The ablative singular is <i>frūctū</i>: a lone long <b>-ū</b>, with no s."
          },
          clues: [
            { say: "<i>Agricolam</i> is the object.", eliminates: "acc" },
            { say: "The ablative singular is <i>frūctū</i>, with no s.", eliminates: "abl" }
          ],
          why: "<i>Dēlectat</i> needs a subject: <i>frūctus</i>, short <b>-us</b>, the <b>nominative singular</b>. The long <b>-ūs</b> is another form." },
        { id: "c20-like-9", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Discipulī", "nom", "discipulus"), x("dē", "dē", "about"), T(n("senātū", "abl", "senātus", { tag: "after dē" })), P(v("legunt", "legō", "read"), ".")],
          translation: "The students read about <b>the senate</b>.",
          options: meanings([["abl", "Ablative singular"], ["gen", "Genitive singular"], ["nom", "Nominative plural"], ["acc", "Accusative plural"]]), answer: "abl",
          whyNot: {
            gen: "The genitive is <i>senātūs</i>, with an s. <i>Dē</i> takes the ablative.",
            nom: "The nominative plural is <i>senātūs</i>. The subject is <i>Discipulī</i>.",
            acc: "The accusative plural is <i>senātūs</i>. <i>Dē</i> takes the ablative."
          },
          clues: [
            { say: "<i>Discipulī</i> is the subject.", eliminates: "nom" },
            { say: "<i>Senātū</i> has no s.", eliminates: "gen" }
          ],
          why: "Here a lone long <b>-ū</b> with no s is the <b>ablative singular</b>: <i>dē senātū</i>, “about the senate”." },
        { id: "c20-like-10", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Cōnsilium", "nom", "cōnsilium"), T(n("senātūs", "gen", "senātus")), n("nōs", "acc", "ego", { g: "us" }), P(v("iuvat", "iuvō", "helps"), ".")],
          translation: "The <b>senate’s</b> plan helps us.",
          options: meanings([["gen", "Genitive singular"], ["nom", "Nominative plural"], ["acc", "Accusative plural"], ["abl", "Ablative singular"]]), answer: "gen",
          whyNot: {
            nom: "<i>Iuvat</i> is singular, and its subject is <i>Cōnsilium</i>.",
            acc: "The object of <i>iuvat</i> is <i>nōs</i>, already there.",
            abl: "The ablative singular is <i>senātū</i>: a lone long <b>-ū</b>, with no s."
          },
          clues: [
            { say: "<i>Nōs</i> is the object of <i>iuvat</i>.", eliminates: "acc" },
            { say: "The ablative singular is <i>senātū</i>, with no s.", eliminates: "abl" }
          ],
          why: "<i>Cōnsilium</i> is the subject and <i>nōs</i> the object. <i>Senātūs</i> says whose plan: the <b>genitive singular</b>." },
        { id: "c20-like-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy sees his friend and <u>the fruit</u>.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), n("amīcum", "acc", "amīcus"), x("et", "et", "and"), T(n("frūctum", "acc", "frūctus")), P(v("videt", "videō", "sees"), ".")],
          translation: "The boy sees his friend and <b>the fruit</b>.",
          options: forms(["frūctum", "frūctuī", "frūctū", "frūctuum"]), answer: "frūctum",
          whyNot: {
            "frūctuī": "<i>Frūctuī</i> ends in <b>-uī</b>: the dative, “to / for the fruit”.",
            "frūctū": "<i>Frūctū</i>, a lone long <b>-ū</b>, is the ablative: “with / by the fruit”.",
            "frūctuum": "<i>Frūctuum</i> is “of the fruits”. <i>Videt</i> needs its object."
          },
          clues: [
            { say: "One fruit, not “of the fruits”.", eliminates: "frūctuum" },
            { say: "“To / for the fruit” ends in <b>-uī</b>.", eliminates: "frūctuī" }
          ],
          why: "The fruit is an object of <i>videt</i>: <b>frūctum</b>. Here <b>-um</b> is the object form of one, as <i>amīcum</i> in the second declension." },
        { id: "c20-like-12", type: "choice", shuffle: true, gap: true,
          prompt: "“The son loves <u>the game</u> and the fruit.”" + GAP_PROMPT,
          words: [n("Fīlius", "nom", "fīlius"), T(n("lūdum", "acc", "lūdus")), x("et", "et", "and"), n("frūctum", "acc", "frūctus"), P(v("amat", "amō", "loves"), ".")],
          translation: "The son loves <b>the game</b> and the fruit.",
          options: forms(["lūdum", "lūdī", "lūdō", "lūdōs"]), answer: "lūdum",
          whyNot: {
            "lūdī": "<i>Lūdī</i> is “of the game”, or the subject form of several. The subject is <i>Fīlius</i>.",
            "lūdō": "<i>Lūdō</i> is “to / for” or “with / by the game”. <i>Amat</i> needs an object: the game.",
            "lūdōs": "<i>Lūdōs</i> is the object form of several: “games”. The English says one game."
          },
          clues: [
            { say: "One game: not <b>-ōs</b>.", eliminates: "lūdōs" },
            { say: "<i>Fīlius</i> is the subject.", eliminates: "lūdī" }
          ],
          why: "<i>Lūdus, lūdī</i> is of the second declension: its object form of one is <b>lūdum</b>. <i>Frūctum</i> has the same <b>-um</b>." }
      ]
    },
    /* ============================ FILE 5 ============================ */
    {
      id: "c20-place", n: 5, title: "From Where? ex urbe",
      blurb: "Out of, away from, down from: where did they come from?",
      briefing: [
        { mood: "wave",
          say: "This file asks <b>place from which</b>: the place something moves away from, beside a verb of motion like <i>discēdō</i>, <i>veniō</i> or <i>currō</i>." },
        { mood: "point",
          say: "Here <i>ā</i> or <i>ab</i> says “away from”, <i>dē</i> “down from”, <i>ē</i> or <i>ex</i> “out of”, each with the ablative: <i>ā portā currit</i>, “he / she / it runs away from the gate”." },
        { mood: "think", show: "recap",
          say: "<i>Ab</i> and <i>ex</i> stand before a vowel or <b>h</b>, and before consonants too; <i>ā</i> and <i>ē</i> stand only before a consonant." },
        { mood: "point",
          say: "Beside a verb of motion a time, or <i>cum</i> and a person, is no place from which. Beside a verb of writing, <i>dē</i> says “about”." },
        { mood: "search",
          say: "Let’s find where they came from, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "from", text: "motion + ā / ab “away from”, dē “down from”, ē / ex “out of”" },
          { k: "from", text: "ā portā currit; ex flūmine venit" },
          { k: "from", text: "before a vowel or h: ab, ex" },
          { k: "from", text: "dē beside a verb of writing or speaking: “about”" },
          { k: "time", text: "a time word alone: eō tempore" }
        ]
      },
      questions: [
        { id: "c20-place-1", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Nautae", "nom", "nauta"), AB("ab"), T(n("Italiā", "from", "Italia")), P(v("nāvigant", "nāvigō", "sail"), ".")],
          translation: "The sailors sail <b>away from Italy</b>.",
          options: opts(["from", "agent", "means", "time"]), answer: "from",
          whyNot: {
            agent: "<i>Nāvigant</i> is active, and Italy is no person. The agent is <i>ā</i> or <i>ab</i> and a person beside a passive verb.",
            means: "Italy is the place they leave, not a tool they sail with.",
            time: "<i>Italia</i> names a place, not a time."
          },
          clues: [
            { say: "<i>Italia</i> is a place, not a time.", eliminates: "time" },
            { say: "<i>Nāvigant</i> is active, and Italy is no person.", eliminates: "agent" }
          ],
          why: "<i>Nāvigant</i> is a verb of motion, and <i>ab</i> says “away from”: <i>ab Italiā</i>, <b>place from which</b>. <i>Ab</i> stands before a vowel." },
        { id: "c20-place-2", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Agricolae", "nom", "agricola"), DE("dē"), T(n("monte", "from", "mōns")), P(v("veniunt", "veniō", "come"), ".")],
          translation: "The farmers come <b>down from the mountain</b>.",
          options: opts(["from", "means", "accomp", "time"]), answer: "from",
          whyNot: {
            means: "A mountain is the place they come down from, not a tool.",
            accomp: "No <i>cum</i> stands here, and a mountain is not a person.",
            time: "<i>Mōns</i> names a place, not a time."
          },
          clues: [
            { say: "No <i>cum</i> stands before <i>monte</i>.", eliminates: "accomp" },
            { say: "A mountain is a place, not a time.", eliminates: "time" }
          ],
          why: "<i>Veniunt</i> is a verb of motion, and <i>dē</i> says “down from”: <i>dē monte</i>, <b>place from which</b>." },
        { id: "c20-place-3", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Puella", "nom", "puella"), EX("ex"), T(n("marī", "from", "mare")), P(v("venit", "veniō", "comes"), ".")],
          translation: "The girl comes <b>out of the sea</b>.",
          options: opts(["from", "time", "dat", "means"]), answer: "from",
          whyNot: {
            time: "The sea is a place, not a time.",
            dat: "<i>Marī</i> is the dative or the ablative of one. After <i>ex</i> it is the ablative, and nothing is given to the sea.",
            means: "The sea is the place she leaves, not a tool."
          },
          clues: [
            { say: "<i>Ex</i> takes the ablative.", eliminates: "dat" },
            { say: "The sea is a place, not a time.", eliminates: "time" }
          ],
          why: "<i>Venit</i> is a verb of motion, and <i>ex</i> says “out of”: <i>ex marī</i>, <b>place from which</b>." },
        { id: "c20-place-4", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Discipulī", "nom", "discipulus"), EX("ē"), T(n("lūdō", "from", "lūdus", { g: "school" })), P(v("currunt", "currō", "run"), ".")],
          translation: "The students run <b>out of the school</b>.",
          options: opts(["from", "time", "accomp", "means"]), answer: "from",
          whyNot: {
            time: "A school is a place, not a time.",
            accomp: "No <i>cum</i> stands here, and a school is not a person.",
            means: "A school is the place they leave, not a tool they run with."
          },
          clues: [
            { say: "No <i>cum</i> stands before <i>lūdō</i>.", eliminates: "accomp" },
            { say: "A school is a place, not a time.", eliminates: "time" }
          ],
          why: "<i>Currunt</i> is a verb of motion, and <i>ē</i> says “out of”: <b>place from which</b>. <i>Ē</i> stands before a consonant; <i>ex</i> would be right too." },
        { id: "c20-place-5", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [A(n("Prīmā", "abl", "prīmus"), "hōrā"), T(n("hōrā", "time", "hōra")), n("amīcī", "nom", "amīcus"), P(v("discessērunt", "discēdō", "went away"), ".")],
          translation: "<b>At the first hour</b> the friends went away.",
          options: opts(["time", "from", "means", "accomp"]), answer: "time",
          whyNot: {
            from: "<i>Discessērunt</i> is a verb of motion, but <i>hōrā</i> is a time, and no <i>ā</i>, <i>dē</i>, <i>ē</i> or <i>ex</i> stands before it.",
            means: "An hour is a time, not a tool.",
            accomp: "No <i>cum</i> stands here, and an hour is no person."
          },
          clues: [
            { say: "No <i>cum</i> stands before <i>hōrā</i>.", eliminates: "accomp" },
            { say: "No <i>ā</i>, <i>dē</i>, <i>ē</i> or <i>ex</i> stands before <i>hōrā</i>.", eliminates: "from" }
          ],
          why: "<i>Hōrā</i> names a time, with no preposition: “at the first hour”, <b>time when</b>. A verb of motion does not make every ablative a place." },
        { id: "c20-place-6", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [CUM("Cum"), T(n("patre", "accomp", "pater")), EX("ē"), n("Graeciā", "from", "Graecia"), P(v("vēnit", "veniō", "(he / she / it) came"), ".")],
          translation: "He / she / it came from Greece <b>with the father</b>.",
          options: opts(["accomp", "from", "agent", "means"]), answer: "accomp",
          whyNot: {
            from: "The place he / she / it came from is <i>ē Graeciā</i>. <i>Patre</i> is a person after <i>cum</i>, who comes along.",
            agent: "<i>Vēnit</i> is active. The agent is <i>ā</i> or <i>ab</i> and a person beside a passive verb.",
            means: "A father is a person after <i>cum</i>, not a tool."
          },
          clues: [
            { say: "<i>Vēnit</i> is active: no agent.", eliminates: "agent" },
            { say: "A father is a person, not a tool.", eliminates: "means" }
          ],
          why: "<i>Cum</i> and a person: the father comes along, <b>accompaniment</b>. The place from which is <i>ē Graeciā</i>." },
        { id: "c20-place-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The boys run <u>out of</u> the water.”" + GAP_PROMPT,
          words: [n("Puerī", "nom", "puer"), T(EX("ex")), n("aquā", "from", "aqua"), P(v("currunt", "currō", "run"), ".")],
          translation: "The boys run <b>out of</b> the water.",
          options: forms(["ex", "ē", "ad", "cum"]), answer: "ex",
          whyNot: {
            "ē": "<i>Ē</i> stands only before a consonant. <i>Aquā</i> begins with a vowel, so the form is <i>ex</i>.",
            "ad": "<i>Ad</i> is “to”, and it takes the accusative, <i>aquam</i>.",
            "cum": "<i>Cum</i> is “with”: nobody comes along with the water."
          },
          clues: [
            { say: "<i>Ad</i> takes the accusative.", eliminates: "ad" },
            { say: "<i>Aquā</i> begins with a vowel.", eliminates: "ē" }
          ],
          why: "“Out of” is <i>ē</i> or <i>ex</i>. Before a vowel or <b>h</b> only <b>ex</b>: <i>ex aquā</i>." },
        { id: "c20-place-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The old man goes away <u>from</u> the road.”" + GAP_PROMPT,
          words: [n("Senex", "nom", "senex"), T(AB("ā")), n("viā", "from", "via"), P(v("discēdit", "discēdō", "goes away"), ".")],
          translation: "The old man goes away <b>from</b> the road.",
          options: forms(["ā", "ad", "per", "cum"]), answer: "ā",
          whyNot: {
            "ad": "<i>Ad</i> is “to”, and it takes the accusative, <i>viam</i>.",
            "per": "<i>Per</i> is “through”, and it takes the accusative, <i>viam</i>.",
            "cum": "<i>Cum viā</i> would be “with the road”, but he leaves it."
          },
          clues: [
            { say: "<i>Per</i> takes the accusative.", eliminates: "per" },
            { say: "<i>Ad</i> takes the accusative.", eliminates: "ad" }
          ],
          why: "<i>Discēdit</i> is a verb of motion: <b>ā</b> <i>viā</i>, “away from the road”. Before a consonant <i>ab</i> is right too." },
        { id: "c20-place-9", type: "choice", shuffle: true, gap: true,
          prompt: "“Water falls <u>down from</u> the sky.”" + GAP_PROMPT,
          words: [n("Aqua", "nom", "aqua"), T(DE("dē")), n("caelō", "from", "caelum"), P(v("cadit", "cadō", "falls"), ".")],
          translation: "Water falls <b>down from</b> the sky.",
          options: forms(["dē", "ad", "post", "cum"]), answer: "dē",
          whyNot: {
            "ad": "<i>Ad</i> is “to, toward”, and it takes the accusative, <i>caelum</i>.",
            "post": "<i>Post</i> is “after, behind”, and it takes the accusative, <i>caelum</i>.",
            "cum": "<i>Cum</i> is “with”: nothing comes along with the sky."
          },
          clues: [
            { say: "<i>Post</i> takes the accusative.", eliminates: "post" },
            { say: "<i>Ad</i> takes the accusative.", eliminates: "ad" }
          ],
          why: "<i>Cadit</i> is a verb of motion, and the water comes down: <b>dē</b> <i>caelō</i>, “down from the sky”." },
        { id: "c20-place-10", type: "choice", shuffle: true,
          prompt: "Which sentence says “They came out of the field”?",
          options: forms(["Ex agrō vēnērunt.", "In agrum vēnērunt.", "Ad agrum vēnērunt.", "In agrō semper mānsērunt."]), answer: "Ex agrō vēnērunt.",
          whyNot: {
            "In agrum vēnērunt.": "<i>In</i> with the accusative is “into”: they came into the field.",
            "Ad agrum vēnērunt.": "<i>Ad</i> with the accusative is “to”: they came to the field.",
            "In agrō semper mānsērunt.": "<i>In</i> with the ablative says where: they always stayed in the field."
          },
          clues: [
            { say: "<i>Mānsērunt</i> says they stayed.", eliminates: "In agrō semper mānsērunt." },
            { say: "<i>Ad</i> is “to”, not “out of”.", eliminates: "Ad agrum vēnērunt." }
          ],
          why: "<i>Ex</i> and the ablative beside <i>vēnērunt</i>, a verb of motion: <b>ex agrō</b>, “out of the field”." },
        { id: "c20-place-11", type: "choice", shuffle: true,
          prompt: "Which sentence says he / she / it goes away from his / her country?",
          options: forms(["Ā patriā discēdit.", "Dē patriā scrībit.", "In patriā manet.", "Ad patriam venit."]), answer: "Ā patriā discēdit.",
          whyNot: {
            "Dē patriā scrībit.": "<i>Scrībit</i> is a verb of writing, so <i>dē</i> is “about”: he / she / it writes about the country.",
            "In patriā manet.": "<i>In</i> with the ablative says where: he / she / it stays in the country.",
            "Ad patriam venit.": "<i>Ad</i> with the accusative: he / she / it comes to the country."
          },
          clues: [
            { say: "<i>Manet</i> says he / she / it stays.", eliminates: "In patriā manet." },
            { say: "<i>Ad</i> is “to”, not “away from”.", eliminates: "Ad patriam venit." }
          ],
          why: "<i>Discēdit</i> is a verb of motion, and <i>ā</i> says “away from”: <b>ā patriā</b>, place from which." },
        { id: "c20-place-12", type: "choice", shuffle: true,
          prompt: "Which sentence says “The teacher writes about the mountain”?",
          options: forms(["Magistra dē monte scrībit.", "Magistra dē monte currit.", "Magistra in monte scrībit.", "Magistra montem videt."]), answer: "Magistra dē monte scrībit.",
          whyNot: {
            "Magistra dē monte currit.": "<i>Currit</i> is a verb of motion, so <i>dē</i> is “down from”: the teacher runs down from the mountain.",
            "Magistra in monte scrībit.": "<i>In</i> with the ablative says where: the teacher writes on the mountain.",
            "Magistra montem videt.": "<i>Montem</i> is the object form: the teacher sees the mountain."
          },
          clues: [
            { say: "<i>Videt</i> is “sees”, not “writes”.", eliminates: "Magistra montem videt." },
            { say: "<i>Currit</i> is “runs”, not “writes”.", eliminates: "Magistra dē monte currit." }
          ],
          why: "Beside <i>scrībit</i>, a verb of writing, <i>dē</i> is “about”: <b>dē monte scrībit</b>. Beside a verb of motion it is “down from”." }
      ]
    },
    /* ============================ FILE 6 ============================ */
    {
      id: "c20-from", n: 6, title: "From What? Free from Fear",
      blurb: "Ā or ab: by, from, or away from?",
      briefing: [
        { mood: "wave",
          say: "This file asks <b>separation</b>: what someone is freed from, kept from or lacks, beside <i>līberō</i>, <i>careō</i> or <i>prohibeō</i>. Nobody moves." },
        { mood: "point",
          say: "Here a <b>thing</b> often has no preposition: <i>cūrā līberat</i>, “he / she / it frees from care”. A <b>person</b> usually takes <i>ā</i> or <i>ab</i>." },
        { mood: "think", show: "recap",
          say: "<i>Ā</i> / <i>ab</i> has three jobs: the agent, “by” (a passive verb and a person); place from which, “away from” (motion); separation, “from”." },
        { mood: "point",
          say: "<i>Careō</i> takes the ablative with no preposition. English says “from” for separation and place from which: ask whether anyone moves." },
        { mood: "search",
          say: "Let’s sort each “from”, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "sep", text: "līberō, careō, prohibeō, no motion: cūrā līberat" },
          { k: "sep", text: "vitiīs caret; ā rēge līberat" },
          { k: "agent", text: "ā / ab + a person, a passive verb: ā rēgīnā laudātur" },
          { k: "from", text: "a verb of motion: ex flūmine venit" },
          { k: "means", text: "a thing, no preposition, the tool: pecūniā iuvat" }
        ]
      },
      questions: [
        { id: "c20-from-1", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [AB("Ab"), T(n("urbe", "from", "urbs")), n("cīvēs", "nom", "cīvis"), P(v("discēdunt", "discēdō", "go away"), ".")],
          translation: "The citizens go away <b>from the city</b>.",
          options: opts(["from", "sep", "agent", "means"]), answer: "from",
          whyNot: {
            sep: "<i>Discēdunt</i> is a verb of motion. Separation stands beside freeing, lacking or keeping away.",
            agent: "<i>Discēdunt</i> is active, and a city is no person. The agent is a person beside a passive verb.",
            means: "A city is the place they leave, not a tool."
          },
          clues: [
            { say: "<i>Discēdunt</i> is active, and a city is no person.", eliminates: "agent" },
            { say: "The citizens move: <i>discēdunt</i>, “go away”.", eliminates: "sep" }
          ],
          why: "<i>Discēdunt</i> is a verb of motion: <i>ab urbe</i>, “away from the city”, <b>place from which</b>." },
        { id: "c20-from-2", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Caesar", "nom", "Caesar"), n("cīvēs", "acc", "cīvis"), AB("ā"), T(n("tyrannō", "sep", "tyrannus")), P(v("līberāvit", "līberō", "freed"), ".")],
          translation: "Caesar freed the citizens <b>from the tyrant</b>.",
          options: opts(["sep", "agent", "from", "means"]), answer: "sep",
          whyNot: {
            agent: "<i>Līberāvit</i> is active: Caesar does the freeing. The agent stands beside a passive verb.",
            from: "<i>Līberāvit</i> is a verb of freeing: nobody moves away from a place, and a tyrant is a person.",
            means: "A tyrant is a person after <i>ā</i>, not a tool."
          },
          clues: [
            { say: "<i>Līberāvit</i> is active: Caesar frees.", eliminates: "agent" },
            { say: "A tyrant is a person, not a tool.", eliminates: "means" }
          ],
          why: "<i>Līberāvit</i> is a verb of freeing: what the citizens are freed from is <b>separation</b>. Here a person takes <i>ā</i>: <i>ā tyrannō</i>." },
        { id: "c20-from-3", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [AB("Ab"), T(n("agricolīs", "agent", "agricola")), S(n("poēta", "nom", "poēta")), P(pv("iuvātur", "iuvō", "is helped"), ".")],
          translation: "The poet is helped <b>by the farmers</b>.",
          options: opts(["agent", "from", "sep", "means"]), answer: "agent",
          whyNot: {
            from: "<i>Iuvātur</i> is no verb of motion: nobody goes away from the farmers.",
            sep: "<i>Iuvātur</i> is no verb of freeing or keeping away. Beside a passive verb, <i>ab</i> and a person is the agent.",
            means: "Farmers are people, after <i>ab</i>. The means is a thing with no preposition."
          },
          clues: [
            { say: "Farmers are people, not tools.", eliminates: "means" },
            { say: "Nobody moves: <i>iuvātur</i> is “is helped”.", eliminates: "from" }
          ],
          why: "<i>Iuvātur</i> ends in <b>-tur</b>: passive. <i>Ab</i> and a person say by whom: the <b>agent</b>." },
        { id: "c20-from-4", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Hominēs", "nom", "homō", { g: "human beings, people" }), A(n("bonī", "nom", "bonus"), "Hominēs"), T(n("culpā", "sep", "culpa")), P(v("carent", "careō", "are free from"), ".")],
          translation: "Good people are <b>free from blame</b>.",
          options: opts(["sep", "means", "from", "agent"]), answer: "sep",
          whyNot: {
            means: "Nobody does anything with blame. <i>Carent</i>, “are free from”, takes what they are without.",
            from: "<i>Carent</i> is no verb of motion: nobody goes anywhere.",
            agent: "No <i>ā</i> or <i>ab</i> stands here, blame is no person, and <i>carent</i> is active."
          },
          clues: [
            { say: "No <i>ā</i> or <i>ab</i>, and <i>carent</i> is active.", eliminates: "agent" },
            { say: "Nobody goes anywhere.", eliminates: "from" }
          ],
          why: "<i>Careō</i> takes the ablative with no preposition: <i>culpā carent</i>, “are free from blame”, <b>separation</b>." },
        { id: "c20-from-5", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Cīvēs", "acc", "cīvis"), T(n("carminibus", "means", "carmen")), P(v("dēlectat", "dēlectō", "(he / she / it) delights"), ".")],
          translation: "He / she / it delights the citizens <b>with songs</b>.",
          options: opts(["means", "sep", "dat", "agent"]), answer: "means",
          whyNot: {
            sep: "<i>Dēlectat</i> is no verb of freeing, lacking or keeping away. The songs are the tool.",
            dat: "<i>Carminibus</i> is the dative or the ablative of several. Nothing is given to the songs.",
            agent: "No <i>ā</i> or <i>ab</i> stands here, songs are things, and <i>dēlectat</i> is active."
          },
          clues: [
            { say: "Nothing is given to the songs.", eliminates: "dat" },
            { say: "No <i>ā</i> or <i>ab</i>, and <i>dēlectat</i> is active.", eliminates: "agent" }
          ],
          why: "<i>Dēlectat</i> is no verb of freeing: the bare ablative <i>carminibus</i> is the tool he / she / it delights with, the <b>means</b>." },
        { id: "c20-from-6", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Verbīs", "means", "verbum"), n("puerum", "acc", "puer"), T(n("metū", "sep", "metus")), P(v("līberat", "līberō", "(he / she / it) frees"), ".")],
          translation: "By words he / she / it frees the boy <b>from fear</b>.",
          options: opts(["sep", "means", "from", "agent"]), answer: "sep",
          whyNot: {
            means: "The means here is <i>verbīs</i>, the words. <i>Metū</i> is what the boy is freed from.",
            from: "<i>Līberat</i> is no verb of motion: nobody goes anywhere.",
            agent: "No <i>ā</i> or <i>ab</i> stands here, fear is no person, and <i>līberat</i> is active."
          },
          clues: [
            { say: "Nobody goes anywhere.", eliminates: "from" },
            { say: "The tool here is <i>verbīs</i>.", eliminates: "means" }
          ],
          why: "<i>Līberat</i> is a verb of freeing: <i>metū</i>, a thing with no preposition, is what he is freed from: <b>separation</b>." },
        { id: "c20-from-7", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [DE("Dē"), T(n("monte", "from", "mōns")), n("puerī", "nom", "puer"), P(v("currunt", "currō", "run"), ".")],
          translation: "The boys run <b>down from the mountain</b>.",
          options: opts(["from", "sep", "means", "agent"]), answer: "from",
          whyNot: {
            sep: "<i>Currunt</i> is a verb of motion. Separation stands beside freeing, lacking or keeping away.",
            means: "A mountain is the place they leave, not a tool.",
            agent: "<i>Currunt</i> is active, and a mountain is no person."
          },
          clues: [
            { say: "<i>Currunt</i> is active, and a mountain is no person.", eliminates: "agent" },
            { say: "A mountain is a place, not a tool.", eliminates: "means" }
          ],
          why: "<i>Currunt</i> is a verb of motion: <i>dē monte</i>, “down from the mountain”, <b>place from which</b>." },
        { id: "c20-from-8", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [AB("Ā"), T(n("cīvibus", "agent", "cīvis")), S(n("Caesar", "nom", "Caesar")), P(pv("laudātur", "laudō", "is praised"), ".")],
          translation: "Caesar is praised <b>by the citizens</b>.",
          options: opts(["agent", "from", "sep", "means"]), answer: "agent",
          whyNot: {
            from: "<i>Laudātur</i> is no verb of motion: nobody goes away from the citizens.",
            sep: "<i>Laudātur</i> is no verb of freeing, lacking or keeping away.",
            means: "Citizens are people, after <i>ā</i>. The means is a thing with no preposition."
          },
          clues: [
            { say: "Citizens are people, not tools.", eliminates: "means" },
            { say: "Nobody moves: <i>laudātur</i> is “is praised”.", eliminates: "from" }
          ],
          why: "<i>Laudātur</i> ends in <b>-tur</b>: passive. <i>Ā</i> and a person say by whom: the <b>agent</b>." },
        { id: "c20-from-9", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [EX("Ex"), T(n("Graeciā", "from", "Graecia")), IN("in", "into"), n("Italiam", "acc", "Italia", { tag: "after in" }), P(v("nāvigāvit", "nāvigō", "(he / she / it) sailed"), ".")],
          translation: "He / she / it sailed <b>from Greece</b> to Italy.",
          options: opts(["from", "sep", "agent", "means"]), answer: "from",
          whyNot: {
            sep: "<i>Nāvigāvit</i> is a verb of motion. Separation stands beside freeing, lacking or keeping away.",
            agent: "<i>Nāvigāvit</i> is active, and Greece is no person.",
            means: "Greece is a place, not a tool."
          },
          clues: [
            { say: "Greece is a place, not a tool.", eliminates: "means" },
            { say: "<i>Nāvigāvit</i> is active, and Greece is no person.", eliminates: "agent" }
          ],
          why: "<i>Nāvigāvit</i> is a verb of motion: <i>ex Graeciā</i>, “from Greece”, <b>place from which</b>." },
        { id: "c20-from-10", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Agricola", "nom", "agricola"), n("puerōs", "acc", "puer"), T(n("viā", "sep", "via")), P(v("prohibet", "prohibeō", "(he / she / it) keeps"), ".")],
          translation: "The farmer keeps the boys <b>from the road</b>.",
          options: opts(["sep", "means", "from", "agent"]), answer: "sep",
          whyNot: {
            means: "The road is no tool the farmer keeps them back with: it is what the boys are kept from.",
            from: "<i>Prohibet</i> is no verb of motion: the boys stay off the road and go nowhere.",
            agent: "No <i>ā</i> or <i>ab</i> stands here, the road is no person, and <i>prohibet</i> is active."
          },
          clues: [
            { say: "The boys go nowhere: no motion.", eliminates: "from" },
            { say: "No <i>ā</i> or <i>ab</i>, and <i>prohibet</i> is active.", eliminates: "agent" }
          ],
          why: "<i>Prohibet</i> is “keeps (from)”: <i>viā</i>, a thing with no preposition, is what the boys are kept from: <b>separation</b>." },
        { id: "c20-from-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl is free <u>from fear</u>.”" + GAP_PROMPT,
          words: [n("Puella", "nom", "puella"), T(n("metū", "sep", "metus")), P(v("caret", "careō", "is free from"), ".")],
          translation: "The girl is free <b>from fear</b>.",
          options: forms(["metū", "metum", "metūs", "metuī"]), answer: "metū",
          whyNot: {
            "metum": "<i>Metum</i> is the object form. <i>Careō</i> takes the ablative, never an object.",
            "metūs": "<i>Metūs</i> is “of fear”, or the subject or object form of several. <i>Careō</i> takes the ablative.",
            "metuī": "<i>Metuī</i> is the dative, “to / for fear”. <i>Careō</i> takes the ablative."
          },
          clues: [
            { say: "<i>Careō</i> takes no object.", eliminates: "metum" },
            { say: "<i>Metuī</i> is the dative, “to / for fear”.", eliminates: "metuī" }
          ],
          why: "<i>Careō</i> takes the ablative: <b>metū</b>, a lone long <b>-ū</b>. “Free from fear” is separation." },
        { id: "c20-from-12", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Hostēs", "acc", "hostēs"), AB("ab"), T(n("urbe", "sep", "urbs")), P(v("prohibet", "prohibeō", "(he / she / it) keeps"), ".")],
          translation: "He / she / it keeps the enemy <b>from the city</b>.",
          options: opts(["sep", "from", "agent", "means"]), answer: "sep",
          whyNot: {
            from: "<i>Prohibet</i> is a verb of keeping away, not of motion: the enemy is kept from the city and goes nowhere.",
            agent: "<i>Prohibet</i> is active: he / she / it does the keeping. The agent stands beside a passive verb.",
            means: "The city is what the enemy is kept from, not the tool."
          },
          clues: [
            { say: "<i>Prohibet</i> is active.", eliminates: "agent" },
            { say: "The city is no tool.", eliminates: "means" }
          ],
          why: "<i>Prohibet</i> is a verb of keeping away: nobody moves. <i>Ab urbe</i> says what they are kept from: <b>separation</b>." },
        { id: "c20-from-13", type: "choice", shuffle: true, gap: true,
          prompt: "“He / she / it keeps the animals <u>from</u> friends.”" + GAP_PROMPT,
          words: [n("Animālia", "acc", "animal"), T(AB("ab")), n("amīcīs", "sep", "amīcus"), P(v("prohibet", "prohibeō", "(he / she / it) keeps"), ".")],
          translation: "He / she / it keeps the animals <b>from</b> friends.",
          options: forms(["ab", "ā", "ad", "post"]), answer: "ab",
          whyNot: {
            "ā": "<i>Ā</i> stands only before a consonant. <i>Amīcīs</i> begins with a vowel, so the form is <i>ab</i>.",
            "ad": "<i>Ad</i> is “to”, and it takes the accusative, <i>amīcōs</i>.",
            "post": "<i>Post</i> is “after, behind”, and it takes the accusative, <i>amīcōs</i>."
          },
          clues: [
            { say: "<i>Post</i> takes the accusative.", eliminates: "post" },
            { say: "<i>Amīcīs</i> begins with a vowel.", eliminates: "ā" }
          ],
          why: "Kept from a person: <i>ā</i> or <i>ab</i>. Before a vowel only <b>ab</b>: <i>ab amīcīs</i>." },
        { id: "c20-from-14", type: "choice", shuffle: true,
          prompt: "In which sentence does <i>ā</i> mean “by”?",
          options: forms(["Ā mātre fīlia amātur.", "Ā lūdō fīlia currit.", "Cīvēs ā tyrannō līberat.", "Ā portā coniūrātōs prohibet."]), answer: "Ā mātre fīlia amātur.",
          whyNot: {
            "Ā lūdō fīlia currit.": "<i>Currit</i> is a verb of motion: <i>ā lūdō</i> is “away from the school”.",
            "Cīvēs ā tyrannō līberat.": "<i>Līberat</i> is an active verb of freeing: <i>ā tyrannō</i> is “from the tyrant”.",
            "Ā portā coniūrātōs prohibet.": "<i>Prohibet</i> is an active verb of keeping away: <i>ā portā</i> is “from the gate”."
          },
          clues: [
            { say: "<i>Currit</i> is a verb of motion.", eliminates: "Ā lūdō fīlia currit." },
            { say: "<i>Prohibet</i> is active.", eliminates: "Ā portā coniūrātōs prohibet." }
          ],
          why: "<i>Amātur</i> ends in <b>-tur</b>: passive. <i>Ā</i> and a person, the mother, say by whom: <b>ā mātre</b>, “by the mother”." }
      ]
    },
    /* ============================ FILE 7 ============================ */
    {
      id: "c20-words", n: 7, title: "Conspirators and New Words",
      blurb: "Conspirators, spirit, and a verb perfect in form.",
      briefing: [
        { mood: "wave",
          say: "New: <i>coniūrātī</i> “conspirators” (plural only), <i>genū</i> “knee”, <i>metus</i> “fear”, <i>mōns</i> “mountain”, <i>sēnsus</i> “feeling”, <i>spīritus</i> “spirit”." },
        { mood: "point",
          say: "More: <i>versus</i> “line of verse”; <i>servitūs</i> “servitude”; <i>commūnis</i> “common”; <i>dexter</i> “right”; <i>sinister</i> “left”; <i>careō</i> “lack, be free from”." },
        { mood: "think", show: "recap",
          say: "<i>Dēfendō</i> “defend”; <i>discēdō</i> “go away”; <i>prohibeō</i> “keep (from)”; <i>prōnūntiō</i> “announce”. <i>Ōdī</i> is perfect in form, present in meaning: “I hate”." },
        { mood: "point",
          say: "<i>Mōns</i> is an i-stem; <i>commūnis</i> goes like <i>fortis</i>; <i>dexter</i> and <i>sinister</i> like <i>pulcher</i>, the <b>e</b> goes: <i>dextra</i>." },
        { mood: "search",
          say: "Let’s learn each word, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "genū, genūs (knee); metus, metūs (fear)" },
          { k: "nom", text: "sēnsus, sēnsūs (feeling); spīritus, spīritūs (breath)" },
          { k: "nom", text: "versus, versūs (line of verse); mōns, montis (mountain)" },
          { k: "verb", text: "careō (lack); prohibeō (keep from); ōdī (I hate)" }
        ]
      },
      questions: [
        { id: "c20-words-1", type: "choice", shuffle: true,
          prompt: "Which sentence says “The conspirators go away”?",
          options: forms(["Coniūrātī discēdunt.", "Amīcī discēdunt.", "Coniūrātī veniunt.", "Coniūrātī discessērunt."]), answer: "Coniūrātī discēdunt.",
          whyNot: {
            "Amīcī discēdunt.": "<i>Amīcī</i> are “friends”. The English says conspirators.",
            "Coniūrātī veniunt.": "<i>Veniunt</i> is “they come”. The English says go away.",
            "Coniūrātī discessērunt.": "<i>Discessērunt</i> is the perfect: “went away”. The English says go away, now."
          },
          clues: [
            { say: "<i>Amīcī</i> are friends.", eliminates: "Amīcī discēdunt." },
            { say: "<i>Veniunt</i> is “they come”.", eliminates: "Coniūrātī veniunt." }
          ],
          why: "<i>Coniūrātī</i> is plural only, so its verb is plural. Now, not then: <b>discēdunt</b>, “go away” (<i>discēdō</i>, perfect <i>discessī</i>)." },
        { id: "c20-words-2", type: "choice", shuffle: true,
          prompt: "Which word means “knee”?",
          options: forms(["genū", "genus", "cornū", "manus"]), answer: "genū",
          whyNot: {
            "genus": "<i>Genus, generis</i> is “kind, type”: a neuter of the third declension.",
            "cornū": "<i>Cornū</i> is “horn”. It goes like <i>genū</i>.",
            "manus": "<i>Manus</i> is “hand”: a feminine noun of the fourth declension."
          },
          clues: [
            { say: "<i>Cornū</i> is “horn”.", eliminates: "cornū" },
            { say: "<i>Manus</i> is “hand”.", eliminates: "manus" }
          ],
          why: "<b>Genū</b>, <i>genūs</i>, n., “knee”, goes like <i>cornū</i>. Mind the lone long <b>-ū</b>: <i>genus, generis</i> is “kind”." },
        { id: "c20-words-3", type: "choice", shuffle: true,
          prompt: "Which word means “fear”?",
          options: forms(["metus", "mōs", "mēns", "sēnsus"]), answer: "metus",
          whyNot: {
            "mōs": "<i>Mōs, mōris</i> is “habit, custom”.",
            "mēns": "<i>Mēns, mentis</i> is “mind”.",
            "sēnsus": "<i>Sēnsus</i> is “feeling, sense”: a word of this chapter."
          },
          clues: [
            { say: "<i>Mēns</i> is “mind”.", eliminates: "mēns" },
            { say: "<i>Mōs</i> is “habit, custom”.", eliminates: "mōs" }
          ],
          why: "<b>Metus</b>, <i>metūs</i>, m., “fear”, is of the fourth declension: its genitive ends in <b>-ūs</b>." },
        { id: "c20-words-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The fields <u>of the mountains</u> are beautiful.”" + GAP_PROMPT,
          words: [n("Agrī", "nom", "ager"), T(n("montium", "gen", "mōns")), v("sunt", "sum", "are"), P(A(n("pulchrī", "nom", "pulcher"), "Agrī"), ".")],
          translation: "The fields <b>of the mountains</b> are beautiful.",
          options: forms(["montium", "montis", "montēs", "montibus"]), answer: "montium",
          whyNot: {
            "montis": "<i>Montis</i> is “of the mountain”, one. The English says mountains.",
            "montēs": "<i>Montēs</i> is the subject or object form of several: no “of”.",
            "montibus": "<i>Montibus</i> is “to / for” or “with / from the mountains”: no “of”."
          },
          clues: [
            { say: "Several mountains: not <i>montis</i>.", eliminates: "montis" },
            { say: "“Of”: not <b>-ibus</b>.", eliminates: "montibus" }
          ],
          why: "<i>Mōns, montis</i> is an i-stem: “of the mountains” is <b>montium</b>, with <b>-ium</b>, as <i>cīvium</i>." },
        { id: "c20-words-5", type: "choice", shuffle: true,
          prompt: "Which word means “feeling, sense”?",
          options: forms(["sēnsus", "spīritus", "versus", "senātus"]), answer: "sēnsus",
          whyNot: {
            "spīritus": "<i>Spīritus</i> is “breath, spirit”.",
            "versus": "<i>Versus</i> is “line of verse”.",
            "senātus": "<i>Senātus</i> is “senate”."
          },
          clues: [
            { say: "<i>Senātus</i> is “senate”.", eliminates: "senātus" },
            { say: "<i>Versus</i> is “line of verse”.", eliminates: "versus" }
          ],
          why: "<b>Sēnsus</b>, <i>sēnsūs</i>, m., is “feeling” or “sense”: English “sense” comes from it." },
        { id: "c20-words-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy runs with great <u>spirit</u>.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), A(n("magnō", "abl", "magnus"), "spīritū"), T(n("spīritū", "abl", "spīritus")), P(v("currit", "currō", "runs"), ".")],
          translation: "The boy runs with great <b>spirit</b>.",
          options: forms(["spīritū", "versū", "metū", "frūctū"]), answer: "spīritū",
          whyNot: {
            "versū": "“With a great line of verse”: <i>versus</i> is “line of verse”.",
            "metū": "“With great fear”: <i>metus</i> is “fear”.",
            "frūctū": "“With a great fruit”: <i>frūctus</i> is “fruit”."
          },
          clues: [
            { say: "<i>Frūctus</i> is “fruit”.", eliminates: "frūctū" },
            { say: "<i>Metus</i> is “fear”.", eliminates: "metū" }
          ],
          why: "<i>Spīritus</i> is “breath” and, as here, “spirit”: <b>spīritū</b>, a lone long <b>-ū</b>, “with spirit”." },
        { id: "c20-words-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The student reads <u>a line of verse</u>.”" + GAP_PROMPT,
          words: [n("Discipulus", "nom", "discipulus"), T(n("versum", "acc", "versus")), P(v("legit", "legō", "reads"), ".")],
          translation: "The student reads <b>a line of verse</b>.",
          options: forms(["versum", "frūctum", "spīritum", "metum"]), answer: "versum",
          whyNot: {
            "frūctum": "“The fruit”: <i>frūctus</i> is “fruit”.",
            "spīritum": "“The spirit”: <i>spīritus</i> is “spirit”.",
            "metum": "“Fear”: <i>metus</i> is “fear”."
          },
          clues: [
            { say: "<i>Frūctus</i> is “fruit”.", eliminates: "frūctum" },
            { say: "<i>Metus</i> is “fear”.", eliminates: "metum" }
          ],
          why: "<i>Versus</i> is “line of verse”. Its object form of one is <b>versum</b>, as <i>frūctum</i>." },
        { id: "c20-words-8", type: "choice", shuffle: true,
          prompt: "Which word means “servitude”?",
          options: forms(["servitūs", "virtūs", "metus", "lībertās"]), answer: "servitūs",
          whyNot: {
            "virtūs": "<i>Virtūs</i> is “courage”. It goes like <i>servitūs</i>: <i>virtūtis</i>.",
            "metus": "<i>Metus</i> is “fear”: a word of this chapter.",
            "lībertās": "<i>Lībertās</i> is “liberty”: the opposite of servitude."
          },
          clues: [
            { say: "<i>Metus</i> is “fear”.", eliminates: "metus" },
            { say: "<i>Lībertās</i> is “liberty”.", eliminates: "lībertās" }
          ],
          why: "<b>Servitūs</b>, <i>servitūtis</i>, f., “servitude”, goes like <i>virtūs, virtūtis</i>." },
        { id: "c20-words-9", type: "choice", shuffle: true,
          prompt: "Which word means “common, shared”?",
          options: forms(["commūnis", "omnis", "fortis", "dexter"]), answer: "commūnis",
          whyNot: {
            "omnis": "<i>Omnis</i> is “every, all”. It goes like <i>commūnis</i>.",
            "fortis": "<i>Fortis</i> is “strong, brave”.",
            "dexter": "<i>Dexter</i> is “right”: a word of this chapter."
          },
          clues: [
            { say: "<i>Fortis</i> is “strong, brave”.", eliminates: "fortis" },
            { say: "<i>Dexter</i> is “right”.", eliminates: "dexter" }
          ],
          why: "<b>Commūnis</b>, <i>commūne</i>, “common, shared”, goes like <i>fortis</i> and <i>omnis</i>." },
        { id: "c20-words-10", type: "choice", shuffle: true, gap: true,
          prompt: "“I see the <u>right-hand</u> gate.”" + GAP_PROMPT,
          words: [n("Portam", "acc", "porta"), T(A(n("dextram", "acc", "dexter"), "Portam")), P(v("videō", "videō", "I see"), ".")],
          translation: "I see the <b>right-hand</b> gate.",
          options: forms(["dextram", "sinistram", "dextrum", "dextrae"]), answer: "dextram",
          whyNot: {
            "sinistram": "<i>Sinistram</i> is “left”. The English says right-hand.",
            "dextrum": "<i>Dextrum</i> is masculine or neuter. <i>Porta</i> is feminine.",
            "dextrae": "<i>Dextrae</i> is “of” or “to” the right one, or the subject of several. <i>Portam</i> is the object."
          },
          clues: [
            { say: "<i>Sinistra</i> is “left”.", eliminates: "sinistram" },
            { say: "<i>Porta</i> is feminine.", eliminates: "dextrum" }
          ],
          why: "<i>Dexter</i> is “right, right-hand”; it drops the <b>e</b>: <i>dextra</i>. With <i>portam</i>, feminine and the object: <b>dextram</b>." },
        { id: "c20-words-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>left</u> road is long.”" + GAP_PROMPT,
          words: [n("Via", "nom", "via"), T(A(n("sinistra", "nom", "sinister"), "Via")), A(n("longa", "nom", "longus"), "Via"), P(v("est", "sum", "is"), ".")],
          translation: "The <b>left</b> road is long.",
          options: forms(["sinistra", "dextra", "sinister", "sinistrum"]), answer: "sinistra",
          whyNot: {
            "dextra": "<i>Dextra</i> is “right”. The English says left.",
            "sinister": "<i>Sinister</i> is the masculine subject form. <i>Via</i> is feminine.",
            "sinistrum": "<i>Sinistrum</i> is masculine or neuter. <i>Via</i> is feminine and the subject."
          },
          clues: [
            { say: "<i>Dexter</i> is “right”.", eliminates: "dextra" },
            { say: "<i>Via</i> is feminine.", eliminates: "sinister" }
          ],
          why: "<i>Sinister</i> is “left”: with <i>via</i>, feminine and the subject, <b>sinistra</b>. English “sinister” comes from its old sense, “ill-omened”." },
        { id: "c20-words-12", type: "choice", shuffle: true, gap: true,
          prompt: "“The sky <u>is without</u> clouds.”" + GAP_PROMPT,
          words: [n("Caelum", "nom", "caelum"), n("nūbibus", "sep", "nūbēs"), T(P(v("caret", "careō", "is without"), "."))],
          translation: "The sky <b>is without</b> clouds.",
          options: forms(["caret", "carent", "caruit", "habet"]), answer: "caret",
          whyNot: {
            "carent": "<i>Carent</i> is “they are without”. <i>Caelum</i> is one.",
            "caruit": "<i>Caruit</i> is the perfect, “was without”. The English says is, now.",
            "habet": "<i>Habet</i> is “has”, and it takes an object, <i>nūbēs</i>."
          },
          clues: [
            { say: "One sky: not <b>-nt</b>.", eliminates: "carent" },
            { say: "Now, not then.", eliminates: "caruit" }
          ],
          why: "<i>Careō</i>, “lack, be without”, takes the ablative: <i>nūbibus</i> <b>caret</b>, “is without clouds”." },
        { id: "c20-words-13", type: "choice", shuffle: true, gap: true,
          prompt: "“The citizens <u>defend</u> the gate.”" + GAP_PROMPT,
          words: [n("Cīvēs", "nom", "cīvis"), n("portam", "acc", "porta"), T(P(v("dēfendunt", "dēfendō", "defend"), "."))],
          translation: "The citizens <b>defend</b> the gate.",
          options: forms(["dēfendunt", "dēfendit", "discēdunt", "dēfendērunt"]), answer: "dēfendunt",
          whyNot: {
            "dēfendit": "<i>Dēfendit</i> is “he / she / it defends”. <i>Cīvēs</i> are several.",
            "discēdunt": "<i>Discēdunt</i> is “they go away”, from <i>discēdō</i>.",
            "dēfendērunt": "<i>Dēfendērunt</i> is the perfect, “they defended”. The English says defend, now."
          },
          clues: [
            { say: "Several citizens: <b>-nt</b>.", eliminates: "dēfendit" },
            { say: "Now, not then.", eliminates: "dēfendērunt" }
          ],
          why: "<i>Dēfendō</i> is “defend”, and of a thing “ward off”. The citizens are several: <b>dēfendunt</b>." },
        { id: "c20-words-14", type: "choice", shuffle: true, gap: true,
          prompt: "“The farmers <u>hate</u> war.”" + GAP_PROMPT,
          words: [n("Agricolae", "nom", "agricola"), n("bellum", "acc", "bellum"), T(P(v("ōdērunt", "ōdī", "hate"), "."))],
          translation: "The farmers <b>hate</b> war.",
          options: forms(["ōdērunt", "ōdit", "timent", "amant"]), answer: "ōdērunt",
          whyNot: {
            "ōdit": "<i>Ōdit</i> is “he / she / it hates”. <i>Agricolae</i> are several.",
            "timent": "<i>Timent</i> is “they fear”, from <i>timeō</i>.",
            "amant": "<i>Amant</i> is “they love”. The English says hate."
          },
          clues: [
            { say: "Several farmers: not <i>ōdit</i>.", eliminates: "ōdit" },
            { say: "<i>Amant</i> is “they love”.", eliminates: "amant" }
          ],
          why: "<i>Ōdī</i> is perfect in form, present in meaning: <b>ōdērunt</b> is “they hate”, never “they hated”." },
        { id: "c20-words-15", type: "choice", shuffle: true, gap: true,
          prompt: "“He / she / it <u>keeps</u> conspirators off the fields.”" + GAP_PROMPT,
          words: [n("Coniūrātōs", "acc", "coniūrātī"), n("agrīs", "sep", "ager"), T(P(v("prohibet", "prohibeō", "keeps"), "."))],
          translation: "He / she / it <b>keeps</b> conspirators off the fields.",
          options: forms(["prohibet", "prohibent", "līberat", "dēfendit"]), answer: "prohibet",
          whyNot: {
            "prohibent": "<i>Prohibent</i> is “they keep”. The English says he / she / it.",
            "līberat": "<i>Līberat</i> is “frees”. The English says keeps.",
            "dēfendit": "<i>Dēfendit</i> is “defends”. The English says keeps."
          },
          clues: [
            { say: "One subject: not <b>-nt</b>.", eliminates: "prohibent" },
            { say: "<i>Līberat</i> is “frees”.", eliminates: "līberat" }
          ],
          why: "<i>Prohibeō</i> is “keep (from)”, and a thing often has no preposition: <i>agrīs</i> <b>prohibet</b>." },
        { id: "c20-words-16", type: "choice", shuffle: true, gap: true,
          prompt: "“The consul <u>announces</u> the names.”" + GAP_PROMPT,
          words: [n("Cōnsul", "nom", "cōnsul"), n("nōmina", "acc", "nōmen"), T(P(v("prōnūntiat", "prōnūntiō", "announces"), "."))],
          translation: "The consul <b>announces</b> the names.",
          options: forms(["prōnūntiat", "prōnūntiant", "prōnūntiāvit", "laudat"]), answer: "prōnūntiat",
          whyNot: {
            "prōnūntiant": "<i>Prōnūntiant</i> is “they announce”. <i>Cōnsul</i> is one.",
            "prōnūntiāvit": "<i>Prōnūntiāvit</i> is the perfect, “announced”. The English says announces, now.",
            "laudat": "<i>Laudat</i> is “praises”. The English says announces."
          },
          clues: [
            { say: "One consul: not <b>-nt</b>.", eliminates: "prōnūntiant" },
            { say: "Now, not then.", eliminates: "prōnūntiāvit" }
          ],
          why: "<i>Prōnūntiō</i> is “announce”, and it goes like <i>laudō</i>: <b>prōnūntiat</b>." }
      ]
    },
    /* ============================ FILE 8 ============================ */
    {
      id: "c20-final", n: 8, title: "Final Files: Chapter 20", notebook: "c20-fructus-cornu",
      blurb: "By whom, with what, from where, from what: and a horn or two.",
      briefing: [
        { mood: "wave",
          say: "The last file of chapter 20: the fourth declension, place from which, separation, and the seven ablative jobs you know." },
        { mood: "point",
          say: "Here <b>-ūs</b> can be “of the …” or the subject or object form of several; <b>-ua</b> is the subject and object form of several: <i>genua</i>, “knees”." },
        { mood: "think", show: "recap",
          say: "A passive verb and a person: the agent. A verb of motion: place from which. Freeing, lacking, keeping away: separation." },
        { mood: "point", point: "notebook", chart: "c20-fructus-cornu",
          say: "The fourth declension is in your <b>Notebook</b>: <i>frūctus</i>, masculine, and <i>cornū</i>, neuter." },
        { mood: "search",
          say: "Let’s close the last cases, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "agent", text: "ā / ab + a person, a passive verb: ā rēge laudātur" },
          { k: "means", text: "a thing alone, the tool: verbīs monet" },
          { k: "from", text: "a verb of motion + ā / ab, dē, ē / ex: dē monte venit" },
          { k: "sep", text: "freeing, lacking, keeping away: vitiīs caret" }
        ]
      },
      questions: [
        { id: "c20-final-1", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [AB("Ā"), T(n("cīvibus", "sep", "cīvis")), n("hostēs", "acc", "hostēs"), P(v("prohibet", "prohibeō", "(he / she / it) keeps"), ".")],
          translation: "He / she / it keeps the enemy <b>from the citizens</b>.",
          options: opts(["sep", "agent", "from", "accomp"]), answer: "sep",
          whyNot: {
            agent: "<i>Prohibet</i> is active: he / she / it does the keeping. The agent stands beside a passive verb.",
            from: "<i>Prohibet</i> is no verb of motion: nobody goes away. The enemy is kept from the citizens.",
            accomp: "That would be <i>cum cīvibus</i>, “with the citizens”."
          },
          clues: [
            { say: "No <i>cum</i> stands here.", eliminates: "accomp" },
            { say: "<i>Prohibet</i> is active.", eliminates: "agent" }
          ],
          why: "<i>Prohibet</i> is a verb of keeping away, and active: <i>ā</i> and a person say from whom, <b>separation</b>." },
        { id: "c20-final-2", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Poēta", "nom", "poēta"), n("versūs", "acc", "versus"), CUM("cum"), T(n("cūrā", "manner", "cūra")), P(v("scrīpsit", "scrībō", "wrote"), ".")],
          translation: "The poet wrote lines of verse <b>with care</b>.",
          options: opts(["manner", "means", "accomp", "sep"]), answer: "manner",
          whyNot: {
            means: "<i>Cum</i> and a word like care say how he wrote, not with what tool.",
            accomp: "Care is not a person.",
            sep: "<i>Scrīpsit</i> is no verb of freeing, lacking or keeping away."
          },
          clues: [
            { say: "Care is not a person.", eliminates: "accomp" },
            { say: "<i>Scrīpsit</i> frees nobody.", eliminates: "sep" }
          ],
          why: "<i>Cum</i> and a word like care say how it was done: <i>cum cūrā</i>, <b>manner</b>." },
        { id: "c20-final-3", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [AB("Ā"), T(n("senātū", "agent", "senātus")), S(n("populus", "nom", "populus")), P(pv("monētur", "moneō", "is warned"), ".")],
          translation: "The people are warned <b>by the senate</b>.",
          options: opts(["agent", "from", "sep", "means"]), answer: "agent",
          whyNot: {
            from: "<i>Monētur</i> is no verb of motion: nobody goes away from the senate.",
            sep: "<i>Monētur</i> is no verb of freeing, lacking or keeping away.",
            means: "The senate is a body of persons after <i>ā</i>. The means is a thing with no preposition."
          },
          clues: [
            { say: "Nobody moves: <i>monētur</i> is “is warned”.", eliminates: "from" },
            { say: "The senate is made of persons.", eliminates: "means" }
          ],
          why: "<i>Monētur</i> ends in <b>-tur</b>: passive. <i>Senātū</i> is a body of persons, so <i>ā senātū</i> is the <b>agent</b>." },
        { id: "c20-final-4", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [EX("Ex"), T(n("agrīs", "from", "ager")), n("agricolae", "nom", "agricola"), P(v("vēnērunt", "veniō", "came"), ".")],
          translation: "The farmers came <b>from the fields</b>.",
          options: opts(["from", "sep", "agent", "means"]), answer: "from",
          whyNot: {
            sep: "<i>Vēnērunt</i> is a verb of motion. Separation stands beside freeing, lacking or keeping away.",
            agent: "<i>Vēnērunt</i> is active, and fields are no person.",
            means: "Fields are the place they leave, not a tool."
          },
          clues: [
            { say: "<i>Vēnērunt</i> is active, and fields are no person.", eliminates: "agent" },
            { say: "Fields are a place, not a tool.", eliminates: "means" }
          ],
          why: "<i>Vēnērunt</i> is a verb of motion: <i>ex agrīs</i>, “from the fields”, <b>place from which</b>." },
        { id: "c20-final-5", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [A(n("Paucīs", "abl", "paucī"), "hōrīs"), T(n("hōrīs", "time", "hōra")), n("carmen", "acc", "carmen"), P(v("lēgit", "legō", "did read"), ".")],
          translation: "<b>In a few hours</b> he / she / it read the poem.",
          options: opts(["time", "means", "manner", "agent"]), answer: "time",
          whyNot: {
            means: "Hours are a time, not a tool.",
            manner: "Hours are a time, not a way or a feeling: <i>paucīs hōrīs</i> says within what time.",
            agent: "No <i>ā</i> or <i>ab</i> stands here, and hours are not people."
          },
          clues: [
            { say: "No <i>ā</i> or <i>ab</i>, and hours are not people.", eliminates: "agent" },
            { say: "Hours are not a tool.", eliminates: "means" }
          ],
          why: "<i>Hōrīs</i> names a time, with no preposition: “in a few hours”, <b>time within which</b>." },
        { id: "c20-final-6", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Frūctum", "acc", "frūctus"), A(n("sinistrā", "abl", "sinister"), "manū"), T(n("manū", "means", "manus")), P(v("capit", "capiō", "(he / she / it) takes"), ".")],
          translation: "He / she / it takes fruit <b>with the left hand</b>.",
          options: opts(["means", "manner", "sep", "from"]), answer: "means",
          whyNot: {
            manner: "A hand is the tool the fruit is taken with, not a way or a feeling, though an adjective stands with it.",
            sep: "<i>Capit</i> is no verb of freeing, lacking or keeping away.",
            from: "No motion away: a hand is no place he / she / it leaves."
          },
          clues: [
            { say: "<i>Capit</i> frees nobody.", eliminates: "sep" },
            { say: "Nobody leaves a place here.", eliminates: "from" }
          ],
          why: "A hand is a tool: <i>sinistrā manū</i>, “with the left hand”, the <b>means</b>. An adjective does not make it manner." },
        { id: "c20-final-7", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Nauta", "nom", "nauta"), T(n("metū", "sep", "metus")), n("maris", "gen", "mare"), P(v("caret", "careō", "is free from"), ".")],
          translation: "The sailor is <b>free from fear</b> of the sea.",
          options: opts(["sep", "means", "manner", "from"]), answer: "sep",
          whyNot: {
            means: "Nobody is free from fear by using it. <i>Caret</i> takes what one is without.",
            manner: "No <i>cum</i> and no adjective stand with <i>metū</i>: <i>maris</i> only says of what.",
            from: "<i>Caret</i> is no verb of motion: nobody goes anywhere."
          },
          clues: [
            { say: "Nobody goes anywhere.", eliminates: "from" },
            { say: "No <i>cum</i> and no adjective with <i>metū</i>.", eliminates: "manner" }
          ],
          why: "<i>Caret</i> takes the ablative: <i>metū</i> is the fear one is free from, <b>separation</b>. <i>Maris</i> says of what." },
        { id: "c20-final-8", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [CUM("Cum"), T(n("sorōre", "accomp", "soror")), IN("in", "into"), n("Italiam", "acc", "Italia", { tag: "after in" }), P(v("nāvigāvī", "nāvigō", "I sailed"), ".")],
          translation: "I sailed to Italy <b>with my sister</b>.",
          options: opts(["accomp", "agent", "manner", "from"]), answer: "accomp",
          whyNot: {
            agent: "<i>Nāvigāvī</i> is active. The agent is <i>ā</i> or <i>ab</i> and a person beside a passive verb.",
            manner: "<i>Cum</i> and a person is accompaniment. Manner is a word like care, with <i>cum</i> or an adjective.",
            from: "A sister is a person who comes along, not a place left: <i>in Italiam</i> says where to."
          },
          clues: [
            { say: "<i>Nāvigāvī</i> is active: no agent.", eliminates: "agent" },
            { say: "A sister is a person, not a place.", eliminates: "from" }
          ],
          why: "<i>Cum</i> and a person who comes along: <i>cum sorōre</i>, <b>accompaniment</b>." },
        { id: "c20-final-9", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [A(n("Eō", "abl", "is", { g: "that" }), "annō"), T(n("annō", "time", "annus")), n("cīvēs", "nom", "cīvis"), P(v("discessērunt", "discēdō", "went away"), ".")],
          translation: "<b>In that year</b> the citizens went away.",
          options: opts(["time", "from", "means", "sep"]), answer: "time",
          whyNot: {
            from: "<i>Discessērunt</i> is a verb of motion, but <i>annō</i> is a time, and no <i>ā</i>, <i>dē</i>, <i>ē</i> or <i>ex</i> stands before it.",
            means: "A year is a time, not a tool.",
            sep: "<i>Discēdō</i> is no verb of freeing, lacking or keeping away."
          },
          clues: [
            { say: "A year is not a tool.", eliminates: "means" },
            { say: "No <i>ā</i>, <i>dē</i>, <i>ē</i> or <i>ex</i> before <i>annō</i>.", eliminates: "from" }
          ],
          why: "<i>Annō</i> names a time, with no preposition: “in that year”, <b>time when</b>." },
        { id: "c20-final-10", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [AB("Ā"), T(n("portā", "from", "porta")), n("puer", "nom", "puer"), P(v("cucurrit", "currō", "ran"), ".")],
          translation: "The boy ran <b>away from the gate</b>.",
          options: opts(["from", "agent", "sep", "time"]), answer: "from",
          whyNot: {
            agent: "<i>Cucurrit</i> is active, and a gate is no person. The agent is a person beside a passive verb.",
            sep: "<i>Cucurrit</i> is a verb of motion. Separation stands beside freeing, lacking or keeping away.",
            time: "A gate is a place, not a time."
          },
          clues: [
            { say: "A gate is a place, not a time.", eliminates: "time" },
            { say: "<i>Cucurrit</i> is active, and a gate is no person.", eliminates: "agent" }
          ],
          why: "<i>Cucurrit</i> is a verb of motion: <i>ā portā</i>, “away from the gate”, <b>place from which</b>." },
        { id: "c20-final-11", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Discipulī", "nom", "discipulus"), T(n("versūs", "acc", "versus")), A(n("bonōs", "acc", "bonus"), "versūs"), P(v("legunt", "legō", "read"), ".")],
          translation: "The students read good <b>lines of verse</b>.",
          options: meanings([["gen", "Genitive singular"], ["nom", "Nominative plural"], ["acc", "Accusative plural"], ["abl", "Ablative singular"]]), answer: "acc",
          whyNot: {
            gen: "“Of the line of verse”: no noun here is “of” it, and <i>bonōs</i> is the object form of several.",
            nom: "The subject of <i>legunt</i> is <i>Discipulī</i>.",
            abl: "The ablative singular is <i>versū</i>, a lone long <b>-ū</b>."
          },
          clues: [
            { say: "<i>Discipulī</i> is the subject.", eliminates: "nom" },
            { say: "The ablative singular is <i>versū</i>, with no s.", eliminates: "abl" }
          ],
          why: "<i>Legunt</i> needs an object, and <i>bonōs</i> agrees: <i>versūs</i> is the <b>accusative plural</b>. Its <b>-ūs</b> has three jobs." },
        { id: "c20-final-12", type: "choice", shuffle: true,
          prompt: "Which form is the dative and the ablative plural of <i>cornū</i>?",
          options: forms(["cornibus", "cornūs", "cornua", "cornū"]), answer: "cornibus",
          whyNot: {
            "cornūs": "<i>Cornūs</i> is the genitive singular, “of the horn”: never a plural.",
            "cornua": "<i>Cornua</i> is “horns” as subject or object: never “to” or “with”.",
            "cornū": "<i>Cornū</i> is the subject, “to / for”, object and “with / by” form of one horn."
          },
          clues: [
            { say: "A lone <b>-ū</b> is one horn.", eliminates: "cornū" },
            { say: "<i>Cornūs</i> is always one horn.", eliminates: "cornūs" }
          ],
          why: "<b>Cornibus</b> is one form with two jobs: “to / for the horns” and “with / by the horns”. <i>Cornua</i>, <b>-ua</b>, is subject or object." },
        { id: "c20-final-13", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl has a <u>small</u> hand.”" + GAP_PROMPT,
          words: [n("Puella", "nom", "puella"), n("manum", "acc", "manus"), T(A(n("parvam", "acc", "parvus"), "manum")), P(v("habet", "habeō", "has"), ".")],
          translation: "The girl has a <b>small</b> hand.",
          options: forms(["parvam", "parvum", "parvā", "parvās"]), answer: "parvam",
          whyNot: {
            "parvum": "<i>Parvum</i> is masculine or neuter. <i>Manus</i> is feminine, though <i>manum</i> ends in <b>-um</b>.",
            "parvā": "<i>Parvā</i> is “with / by / from a small …”. <i>Manum</i> is the object, so its adjective takes <b>-am</b>.",
            "parvās": "<i>Parvās</i> is the feminine object form of several. The English says one hand."
          },
          clues: [
            { say: "One hand: not <b>-ās</b>.", eliminates: "parvās" },
            { say: "<i>Manus</i> is feminine.", eliminates: "parvum" }
          ],
          why: "<i>Manus</i> is feminine: <i>manum</i>, the object form of one, takes <b>parvam</b>. The endings differ." },
        { id: "c20-final-14", type: "choice", shuffle: true,
          prompt: "Which noun goes like <i>corpus, corporis</i>?",
          options: forms(["scelus, sceleris", "frūctus, frūctūs", "virtūs, virtūtis", "lūdus, lūdī"]), answer: "scelus, sceleris",
          whyNot: {
            "frūctus, frūctūs": "The genitive <i>frūctūs</i> ends in <b>-ūs</b>: the fourth declension.",
            "virtūs, virtūtis": "<i>Virtūs</i> is of the third, but feminine: its genitive is <i>virtūtis</i>.",
            "lūdus, lūdī": "The genitive <i>lūdī</i> ends in <b>-ī</b>: the second declension."
          },
          clues: [
            { say: "A genitive in <b>-ī</b> is the second declension.", eliminates: "lūdus, lūdī" },
            { say: "A genitive in <b>-ūs</b> is the fourth declension.", eliminates: "frūctus, frūctūs" }
          ],
          why: "<i>Corpus, corporis</i> and <b>scelus, sceleris</b> are neuters of the third declension in <b>-us</b>: genitive <b>-oris</b>, <b>-eris</b>." },
        { id: "c20-final-15", type: "choice", shuffle: true, gap: true,
          prompt: "“The poet comes <u>out of</u> Italy.”" + GAP_PROMPT,
          words: [n("Poēta", "nom", "poēta"), T(EX("ex")), n("Italiā", "from", "Italia"), P(v("venit", "veniō", "comes"), ".")],
          translation: "The poet comes <b>out of</b> Italy.",
          options: forms(["ex", "ē", "ad", "cum"]), answer: "ex",
          whyNot: {
            "ē": "<i>Ē</i> stands only before a consonant. <i>Italiā</i> begins with a vowel, so the form is <i>ex</i>.",
            "ad": "<i>Ad</i> is “to”, and it takes the accusative, <i>Italiam</i>.",
            "cum": "<i>Cum</i> is “with”: nobody comes along here."
          },
          clues: [
            { say: "<i>Ad</i> takes the accusative.", eliminates: "ad" },
            { say: "<i>Italiā</i> begins with a vowel.", eliminates: "ē" }
          ],
          why: "“Out of” is <i>ē</i> or <i>ex</i>. Before a vowel only <b>ex</b>: <i>ex Italiā</i>." },
        { id: "c20-final-16", type: "choice", shuffle: true,
          prompt: "Which sentence says “The poet is free from care”?",
          options: forms(["Poēta cūrā caret.", "Poēta cūram caret.", "Poēta cūram habet.", "Poētae cūrā carent."]), answer: "Poēta cūrā caret.",
          whyNot: {
            "Poēta cūram caret.": "<i>Cūram</i> is the object form. <i>Careō</i> takes the ablative, never an object.",
            "Poēta cūram habet.": "“The poet has care”: <i>habet</i>, not <i>caret</i>.",
            "Poētae cūrā carent.": "“The poets are free from care”: several poets."
          },
          clues: [
            { say: "One poet: not <b>-nt</b>.", eliminates: "Poētae cūrā carent." },
            { say: "<i>Habet</i> is “has”.", eliminates: "Poēta cūram habet." }
          ],
          why: "<i>Careō</i> takes the ablative: <b>cūrā caret</b>, “is free from care”." }
      ]
    },
  ];

  /* ------------------------------------------------------------------ export */
  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["20"] = {
    chapter: 20,
    grade: 8,
    title: "Fourth declension; place from which; separation",
    bookTitle: "Fourth Declension; Ablatives of Place from Which and Separation",
    jobs: JOBS,
    method: [
      { title: "A u ending?", text: "A genitive in -ūs: the fourth declension. Its -ūs can be “of the fruit”, or the fruits as subject or object." },
      { title: "Moving away?", text: "Going, running, sailing away: ā/ab, dē or ē/ex and a place say from where." },
      { title: "Freed? Lacking?", text: "līberō, careō, prohibeō: from what? A thing often has no ā/ab; a person usually takes ā or ab. Passive + person: by." }
    ],
    wordList: {
      intro: "Every Latin word of chapter 20, and every older word that the sentences and questions of these case files use, with its full dictionary entry.",
      groups: [
        { title: "Chapter 20: nouns", items: [
          { la: "coniūrātī, coniūrātōrum", note: "m. (pl.)", en: "conspirators" },
          { la: "cornū, cornūs", note: "n.", en: "horn" },
          { la: "frūctus, frūctūs", note: "m.", en: "fruit" },
          { la: "genū, genūs", note: "n.", en: "knee" },
          { la: "manus, manūs", note: "f.", en: "hand; handwriting; band" },
          { la: "metus, metūs", note: "m.", en: "fear, dread, anxiety" },
          { la: "mōns, montis", note: "m.", en: "mountain" },
          { la: "senātus, senātūs", note: "m.", en: "senate" },
          { la: "sēnsus, sēnsūs", note: "m.", en: "feeling, sense" },
          { la: "servitūs, servitūtis", note: "f.", en: "servitude, slavery" },
          { la: "spīritus, spīritūs", note: "m.", en: "breath, breathing; spirit, soul" },
          { la: "versus, versūs", note: "m.", en: "line of verse" }
        ] },
        { title: "Chapter 20: describing words (adjectives)", items: [
          { la: "commūnis, commūne", en: "common, general, of/for the community" },
          { la: "dexter, dextra, dextrum", en: "right, right-hand" },
          { la: "sinister, sinistra, sinistrum", en: "left, left-hand; harmful, ill-omened" }
        ] },
        { title: "Chapter 20: verbs (principal parts)", items: [
          { la: "careō, carēre, caruī, caritūrum (+abl. of separation)", en: "to be without, to be deprived of, to want, to lack; to be free from" },
          { la: "dēfendō, dēfendere, dēfendī, dēfēnsum", en: "to ward off; to defend, to protect" },
          { la: "discēdō, discēdere, discessī, discessum", en: "to go away, to depart" },
          { la: "ōdī, ōdisse, ōsūrum (defective verb)", en: "hate" },
          { la: "prohibeō, prohibēre, prohibuī, prohibitum", en: "to keep (back), to prevent, to hinder, to restrain, to prohibit" },
          { la: "prōnūntiō, prōnūntiāre, prōnūntiāvī, prōnūntiātum", en: "to proclaim, to announce; to declaim; to pronounce" }
        ] },
        { title: "Older nouns (first declension)", items: [
          { la: "agricola, agricolae", note: "m.", en: "farmer" },
          { la: "aqua, aquae", note: "f.", en: "water" },
          { la: "cōpia, cōpiae", note: "f.", en: "abundance, supply" },
          { la: "culpa, culpae", note: "f.", en: "blame, fault" },
          { la: "cūra, cūrae", note: "f.", en: "care, attention, caution, anxiety" },
          { la: "fāma, fāmae", note: "f.", en: "rumor, report; fame, reputation" },
          { la: "fīlia, fīliae", note: "f.", en: "daughter" },
          { la: "fōrma, fōrmae", note: "f.", en: "form, shape; beauty" },
          { la: "Graecia, Graeciae", note: "f.", en: "Greece" },
          { la: "hōra, hōrae", note: "f.", en: "hour, time" },
          { la: "Italia, Italiae", note: "f.", en: "Italy" },
          { la: "nauta, nautae", note: "m.", en: "sailor" },
          { la: "nihil", note: "n.", en: "nothing" },
          { la: "patria, patriae", note: "f.", en: "fatherland, native land, (one’s) country" },
          { la: "pecūnia, pecūniae", note: "f.", en: "money" },
          { la: "poēta, poētae", note: "m.", en: "poet" },
          { la: "porta, portae", note: "f.", en: "gate, entrance, door" },
          { la: "puella, puellae", note: "f.", en: "girl" },
          { la: "rēgīna, rēgīnae", note: "f.", en: "queen" },
          { la: "via, viae", note: "f.", en: "way, road, street" }
        ] },
        { title: "Older nouns (second declension)", items: [
          { la: "ager, agrī", note: "m.", en: "field, farm" },
          { la: "amīcus, amīcī (m.), and amīca, amīcae (f.)", en: "friend" },
          { la: "animus, animī", note: "m.", en: "soul, spirit, mind" },
          { la: "annus, annī", note: "m.", en: "year" },
          { la: "bellum, bellī", note: "n.", en: "war" },
          { la: "caelum, caelī", note: "n.", en: "sky, heaven" },
          { la: "cōnsilium, cōnsiliī", note: "n.", en: "plan, purpose, counsel, advice, judgment, wisdom" },
          { la: "discipulus, discipulī (m.); discipula, discipulae (f.)", en: "learner, pupil, student" },
          { la: "fīlius, fīliī", note: "m.", en: "son" },
          { la: "liber, librī", note: "m.", en: "book (not <i>līber</i>, “free”)" },
          { la: "lūdus, lūdī", note: "m.", en: "game, sport; school" },
          { la: "magister, magistrī (m.); magistra, magistrae (f.)", en: "teacher" },
          { la: "oculus, oculī", note: "m.", en: "eye" },
          { la: "populus, populī", note: "m.", en: "the people, a people, a nation" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" },
          { la: "studium, studiī", note: "n.", en: "eagerness, zeal, pursuit, study" },
          { la: "tyrannus, tyrannī", note: "m.", en: "absolute ruler, tyrant" },
          { la: "verbum, verbī", note: "n.", en: "word" },
          { la: "vitium, vitiī", note: "n.", en: "fault, crime, vice" }
        ] },
        { title: "Older nouns (third declension)", items: [
          { la: "animal, animālis", note: "n.", en: "a living creature, animal" },
          { la: "Caesar, Caesaris", note: "m.", en: "Caesar" },
          { la: "carmen, carminis", note: "n.", en: "song, poem" },
          { la: "cīvis, cīvis", note: "m./f.", en: "citizen" },
          { la: "cōnsul, cōnsulis", note: "m.", en: "consul" },
          { la: "corpus, corporis", note: "n.", en: "body" },
          { la: "flūmen, flūminis", note: "n.", en: "river" },
          { la: "genus, generis", note: "n.", en: "origin; kind, type, sort, class" },
          { la: "homō, hominis", note: "m.", en: "human being, man" },
          { la: "hostēs, hostium, m. (pl.)", en: "the enemy" },
          { la: "lībertās, lībertātis", note: "f.", en: "liberty" },
          { la: "mare, maris", note: "n.", en: "sea" },
          { la: "māter, mātris", note: "f.", en: "mother" },
          { la: "mēns, mentis", note: "f.", en: "mind, thought, intention" },
          { la: "mōs, mōris", note: "m.", en: "habit, custom, manner" },
          { la: "nōmen, nōminis", note: "n.", en: "name" },
          { la: "nūbēs, nūbis", note: "f.", en: "cloud" },
          { la: "pater, patris", note: "m.", en: "father" },
          { la: "rēx, rēgis", note: "m.", en: "king" },
          { la: "scelus, sceleris", note: "n.", en: "evil deed, crime, sin, wickedness" },
          { la: "senectūs, senectūtis", note: "f.", en: "old age" },
          { la: "soror, sorōris", note: "f.", en: "sister" },
          { la: "tempus, temporis", note: "n.", en: "time; occasion, opportunity" },
          { la: "urbs, urbis", note: "f.", en: "city" },
          { la: "virtūs, virtūtis", note: "f.", en: "manliness, courage; excellence, character, worth, virtue" },
          { la: "vīs, vīs", note: "f.", en: "force, power; violence" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "bonus, bona, bonum", en: "good, kind" },
          { la: "dulcis, dulce", en: "sweet; pleasant, agreeable" },
          { la: "fortis, forte", en: "strong, brave" },
          { la: "līber, lībera, līberum", en: "free" },
          { la: "longus, longa, longum", en: "long" },
          { la: "magnus, magna, magnum", en: "large, great; important" },
          { la: "meus, mea, meum", en: "my" },
          { la: "omnis, omne", en: "every, all" },
          { la: "parvus, parva, parvum", en: "small, little" },
          { la: "paucī, paucae, pauca", en: "(usually pl.) few, a few" },
          { la: "prīmus, prīma, prīmum", en: "first" },
          { la: "pulcher, pulchra, pulchrum", en: "beautiful, handsome; fine" },
          { la: "senex, senis", note: "m.", en: "old, aged; old man" },
          { la: "tuus, tua, tuum", en: "your (one person’s)" }
        ] },
        { title: "Older pronouns", items: [
          { la: "ego, meī", en: "I (<i>mē</i>, me; more than one: <i>nōs</i>, we)" },
          { la: "is, ea, id", en: "this, that; he, she, it (“his, her, its”: <i>eius</i>; “their”: <i>eōrum</i>, <i>eārum</i>)" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "(re)maneō, (re)manēre, (re)mānsī, (re)mānsum", en: "to remain, to stay, to abide, to continue" },
          { la: "amō, amāre, amāvī, amātum", en: "to love, to like" },
          { la: "audiō, audīre, audīvī, audītum", en: "to hear, to listen to" },
          { la: "cadō, cadere, cecidī, cāsūrum", en: "to fall" },
          { la: "capiō, capere, cēpī, captum", en: "to take, to capture, to seize, to get" },
          { la: "culpō, culpāre, culpāvī, culpātum", en: "to blame, to censure" },
          { la: "currō, currere, cucurrī, cursum", en: "to run, to rush, to move quickly" },
          { la: "dēlectō, dēlectāre, dēlectāvī, dēlectātum", en: "to delight, to charm, to please" },
          { la: "dō, dare, dedī, datum", en: "to give, to offer" },
          { la: "exspectō, exspectāre, exspectāvī, exspectātum", en: "to look for, to expect, to await" },
          { la: "fugiō, fugere, fūgī, fugitūrum", en: "to flee, to hurry away; to escape, to go into exile; to avoid, to shun" },
          { la: "habeō, habēre, habuī, habitum", en: "to have, to hold, to possess; to consider, to regard" },
          { la: "iuvō, iuvāre, iūvī, iūtum", en: "to help, to aid; to please" },
          { la: "laudō, laudāre, laudāvī, laudātum", en: "to praise" },
          { la: "legō, legere, lēgī, lēctum", en: "to pick out, to choose, to read" },
          { la: "līberō, līberāre, līberāvī, līberātum", en: "to free, to liberate" },
          { la: "moneō, monēre, monuī, monitum", en: "to remind, to advise, to warn" },
          { la: "nāvigō, nāvigāre, nāvigāvī, nāvigātum", en: "to sail, to navigate" },
          { la: "recitō, recitāre, recitāvī, recitātum", en: "to read aloud, to recite" },
          { la: "satiō, satiāre, satiāvī, satiātum", en: "satisfy, sate" },
          { la: "scrībō, scrībere, scrīpsī, scrīptum", en: "to write, to compose" },
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist" },
          { la: "teneō, tenēre, tenuī, tentum", en: "to hold, to keep, to possess, to restrain" },
          { la: "timeō, timēre, timuī", en: "to fear, to be afraid (of)" },
          { la: "veniō, venīre, vēnī, ventum", en: "to come, to arrive" },
          { la: "videō, vidēre, vīdī, vīsum", en: "to see; to observe, to understand" }
        ] },
        { title: "Older little words", items: [
          { la: "ā / ab (+abl.)", en: "from, away from; by (<i>ab</i> before a vowel or h)" },
          { la: "cum", note: "preposition (takes the ablative)", en: "with (on the end of <i>mē</i>, <i>tē</i>, <i>sē</i>, <i>nōbīs</i>, <i>vōbīs</i>: <i>sēcum</i>)" },
          { la: "dē", note: "preposition (takes the ablative)", en: "down from, from; about, concerning" },
          { la: "et", en: "and; even" },
          { la: "ex (or) ē", note: "preposition (takes the ablative)", en: "out of, from, from within; by reason of, on account of" },
          { la: "in", note: "preposition (+ abl.)", en: "in, on" },
          { la: "in", note: "preposition (+ acc.)", en: "into, toward; against" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
