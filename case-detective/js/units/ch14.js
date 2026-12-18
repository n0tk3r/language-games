/*!
 * Case Detective: the case files of Wheelock's chapter 14 (7th grade, Latin IB), unit "14" (2.17).
 *
 * This file is DATA ONLY. It sets window.CD_UNITS["14"] and has no other effect. The game loads it when a
 * player's casebook opens chapter 14 (js/courses.js lists it, with its add-ons js/units/ch14t.js and ch14l.js).
 *
 * Strings named say / right / wrong / why / prompt / translation / hook / en (of the word list) / title (of
 * the unit and of a word-list group), and the texts in whyNot, may contain the inline tags <b>, <i> and <u>
 * only. Everything else is plain text: file titles and blurbs, the method, recap items, option labels and subs,
 * a word's g and tag, a word-list note.
 *
 * Shape: the unit shape of js/units/ch11.js. Everything not listed there is as in CD_DATA (see the header of
 * js/data.js):
 *
 * CD_UNITS["14"] = {
 *   chapter: 14, grade: 7, title, bookTitle,     // bookTitle: Wheelock's own chapter title
 *   jobs:     { pred, means, manner, accomp }   pred exactly as js/units/ch04.js and ch11.js define it; means,
 *             manner and accomp exactly as js/units/ch18.js defines them (every field), so that a player who has
 *             both chapters sees one text
 *   method:   [{ title, text }] x3,
 *   (no charts of its own: the Notebook's charts of the i-stem nouns are the game's, in js/charts-cd.js; a beat
 *   of a file points there)
 *   wordList: { intro, groups: [{ title, items: [{ la, note?, en }] }] },
 *   files: [
 *     c14-civis      1  cīvis and urbs: like rēx, but -ium in the genitive plural; the ablative keeps -e
 *     c14-kinds      2  which nouns are i-stems: the two tests (nūbēs, auris; pars, ars); iūs, pater keep -um
 *     c14-mare       3  the neuter i-stems mare and animal: -ī, -ia, -ium; an adjective keeps its own endings
 *     c14-vis        4  vīs, vim, vī "force"; vīrēs, vīrium, vīribus "strength"; against vir, virī
 *     c14-means      5  the ablative of means: the tool, with no preposition
 *     c14-cum        6  cum + a person (accompaniment) and cum + a word like care (manner)
 *     c14-words      7  ā / ab, trāns, and the chapter's words and five verbs
 *     c14-final      8  the chapter mixed
 *   ]
 * }
 * Each file but c14-means, c14-cum and c14-words names the Notebook chart of its rounds (notebook: "<chart id>").
 * "Say It in English" (c14-say, file 9, add-on "14t") and "Say It in Latin" (c14-lat, file 10, add-on "14l") come
 * after these; then the "Every noun" (c14-nouns) and "Every verb" (c14-verbs) files, which the game makes.
 *
 * Words: chapters 1 to 14 of the vocabulary file only. Every lemma is a headword of that file letter for letter,
 * and every word-list entry is its full dictionary entry. Every Latin card and every Latin word of a text is a
 * real form of a word of chapters 1 to 14, macrons as the book prints them; the forms of cīvis, urbs, mare,
 * animal, nūbēs, pars, iūs, vīs and vir are those of the Notebook's charts (each cell's first form), ars and auris
 * go as cīvis and urbs, and every other noun of the third declension as chapter 7's charts. vīrēs, vīrium,
 * vīribus are forms of the entry vīs (their English is "strength"). Verbs: the six tenses of the indicative
 * active, built as chapter 12's file builds them; a principal part beyond the second only inside an entry or in
 * a question on that verb's principal parts. Two wrong phrases stand as wrong cards because they are the
 * chapter's traps: a tool with cum (cum oculīs), and a companion or a manner word without it (patre, cūrā).
 * Option keys. A Latin card's key is its form, or the words it shows (latin: true). A card that names a case has
 * the key of the case; a card that names a job has the job's key (opts(), as in js/units/ch18.js).
 * Word: { w, r, lemma, g, t?, after?, tag? } as in data.js. An ablative that does one of the three jobs has the
 * job's key as its role (means, accomp, manner), as js/units/ch18.js tags them; the little word in front of it
 * (cum) is a word of its own with no role. Other tags: "describes X" (a describing word), "says what X is",
 * "after X" (a noun after in, dē, ā / ab, ad, trāns).
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* the meaning of each noun and describing word: shown when a word is tapped, so it never tells the case */
  var LEX = {
    "ager": "field, farm", "agricola": "farmer", "amīcus": "friend", "animal": "animal, living creature",
    "aqua": "water", "ars": "art, skill", "auris": "ear", "Caesar": "Caesar", "Cicerō": "Cicero",
    "cīvis": "citizen", "cōnsul": "consul", "cūra": "care, attention", "dōnum": "gift", "fāma": "rumor, report; fame",
    "fīlia": "daughter", "fīlius": "son", "fōrma": "form, shape", "iūs": "right, law", "liber": "book",
    "litterae": "a letter (that is sent), literature", "magister": "teacher", "mare": "sea", "māter": "mother",
    "medicus": "doctor", "morbus": "disease, sickness", "nauta": "sailor", "nōmen": "name", "nūbēs": "cloud",
    "oculus": "eye", "pars": "part, share", "pater": "father", "patria": "country, fatherland",
    "perīculum": "danger, risk", "pāx": "peace", "poēta": "poet", "porta": "gate", "puella": "girl",
    "puer": "boy", "rēgīna": "queen", "rēx": "king", "Rōma": "Rome", "sapientia": "wisdom", "signum": "sign, signal",
    "soror": "sister", "studium": "eagerness, zeal, study", "timor": "fear", "turba": "crowd", "tyrannus": "tyrant",
    "urbs": "city", "verbum": "word", "vir": "man", "virtūs": "courage, virtue", "vīs": "force, power",
    "bonus": "good, kind", "magnus": "large, great", "multus": "much, many", "noster": "our",
    "novus": "new", "is": "he, she, it; this, that"
  };

  function ext(o, extra) { if (extra) { for (var k in extra) { o[k] = extra[k]; } } return o; }
  /** noun or describing word, with the meaning of its entry */
  function n(form, role, lemma, extra) { return ext({ w: form, r: role, lemma: lemma, g: LEX[lemma] }, extra); }
  /** the plural of vīs: its own English, “strength” */
  function VR(form, role, extra) { return ext({ w: form, r: role, lemma: "vīs", g: "strength" }, extra); }
  /** a pronoun's form with the English of this form */
  function pr(form, role, lemma, gloss, extra) { return ext({ w: form, r: role, lemma: lemma, g: gloss }, extra); }
  /** verb, with the meaning of this exact form */
  function v(form, lemma, gloss, extra) { return ext({ w: form, r: "verb", lemma: lemma, g: gloss }, extra); }
  /** a word without a case of its own to find (an adverb, a little word, "not") */
  function x(form, lemma, gloss) { return { w: form, r: null, lemma: lemma, g: gloss }; }
  /** mark the highlighted target word */
  function T(word) { word.t = true; return word; }
  /** punctuation printed right after the word */
  function P(word, punct) { word.after = punct; return word; }
  /** a describing word: its label names the noun it goes with */
  function A(word, noun) { word.tag = "describes " + noun; return word; }
  /** a predicate word: its label names the subject and the verb (“says what Cicerō is”) */
  function PR(word, subject, be) { word.tag = "says what " + subject + " " + be; return word; }
  /** after a little word that takes a case (“after dē”) */
  function AFTER(word, little) { word.tag = "after " + little; return word; }
  function cap(s, capital) { return capital ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  function IN() { return x("in", "in", "in, on"); }
  function CUM(capital) { return x(cap("cum", capital), "cum", "with"); }
  function DE() { return x("dē", "dē", "about, down from"); }
  function AD() { return x("ad", "ad", "to, toward"); }
  /** ā / ab and trāns (chapter 14): no “by” here, the passive is chapter 18's */
  function AB(form) { return x(form, "ā / ab", "away from, from"); }
  function TRANS() { return x("trāns", "trāns", "across"); }
  function HODIE(capital) { return x(cap("hodiē", capital), "hodiē", "today"); }
  function NUNC(capital) { return x(cap("nunc", capital), "nunc", "now"); }
  function HERI(capital) { return x(cap("heri", capital), "heri", "yesterday"); }
  function NON() { return x("nōn", "nōn", "not"); }

  /* ------------------------------------------------------------------- jobs */
  /* pred: the predicate nominative of chapter 4 (js/units/ch04.js), the same in every field.
     means, manner, accomp: the three jobs of the ablative of js/units/ch18.js, the same in every field (2.17) */
  var JOBS = {
    pred: { key: "pred", name: "Predicate nominative", abbr: "Pred. nom.", question: "The subject is what?",
            job: "with sum, it says what the subject is; it is nominative, like the subject", tag: "says what the subject is",
            hook: "<i>Sum</i> works like an equals sign: <i>Vir est agricola</i>, the man = a farmer. Both sides are <b>nominative</b>. A describing word can stand there too: <i>Vir est bonus</i>.",
            of: "nom" },
    means: { key: "means", name: "Ablative of means", abbr: "Abl. means", question: "By what? With what?",
             job: "the thing used to do the action (no preposition)", tag: "by what",
             hook: "The <b>tool</b>: a thing, and never a preposition. <i>Pecūniā</i>, “with money”; <i>verbīs</i>, “by words”.", of: "abl" },
    manner: { key: "manner", name: "Ablative of manner", abbr: "Abl. manner", question: "How?",
              job: "how the action is done (cum + a word like care; with an adjective, cum may drop out)", tag: "how",
              hook: "<b>How</b> it is done: <i>cum cūrā</i>, “with care”. With an adjective, <i>cum</i> may drop out: <i>magnā cūrā</i> or <i>magnā cum cūrā</i>.", of: "abl" },
    accomp: { key: "accomp", name: "Ablative of accompaniment", abbr: "Abl. accomp.", question: "With whom?",
              job: "the person who goes along with someone (cum + the ablative)", tag: "with whom",
              hook: "A <b>companion</b>: <i>cum</i> + a person. <i>Cum amīcīs</i>, “with friends”.", of: "abl" }
  };

  /* ---------------------------------------------------------------- options */
  var CASE_NAME = { nom: "Nominative", gen: "Genitive", dat: "Dative", acc: "Accusative", abl: "Ablative", voc: "Vocative", pred: "Nominative" };
  /* the case alone: what case is the noun? */
  function cases(keys) { return keys.map(function (k) { return { k: k, label: CASE_NAME[k] }; }); }
  function forms(list) { return list.map(function (f) { return { k: f, label: f, latin: true }; }); }
  /* a meaning in plain words: [key, label] */
  function meanings(list) { return list.map(function (p) { return { k: p[0], label: p[1] }; }); }
  var CASE_PROMPT = "What case is the highlighted word?";
  var GAP_PROMPT = " Which form fills the gap?";
  /* the job question of js/units/ch18.js (2.17): a case that is not the answer, as the confusion it stands for */
  var CASE_OPTS = {
    nom: { label: "Nominative", sub: "The subject" },
    acc: { label: "Accusative", sub: "The direct object" },
    dat: { label: "Dative", sub: "To or for whom?" }
  };
  function opts(keys) {
    return keys.map(function (k) { return JOBS[k] ? { k: k, label: JOBS[k].name, sub: JOBS[k].question } : { k: k, label: CASE_OPTS[k].label, sub: CASE_OPTS[k].sub }; });
  }
  var JOB_PROMPT = "What job does the highlighted word do?";

  /* ------------------------------------------------------------------ files */
  var FILES = [
    /* ============================ FILE 1 ============================ */
    {
      id: "c14-civis", n: 1, title: "Many Citizens: cīvium", notebook: "c14-civis-urbs",
      blurb: "Citizens and cities: like rēx, but -ium.",
      briefing: [
        { mood: "wave",
          say: "You know <i>rēx</i>: <i>rēgem</i>, <i>rēge</i>, <i>rēgēs</i>, and “of the kings”, <i>rēgum</i>." },
        { mood: "point",
          say: "Some nouns of the third declension have an <b>i</b> in the stem. In <i>cīvis</i>, “citizen”, it shows in one place: <i>cīvium</i>, “of the citizens”." },
        { mood: "think", show: "recap",
          say: "<i>Urbs</i>, “city”, does the same: <i>urbium</i>. Everything else goes like <i>rēx</i>: <i>cīvem</i>, <i>cīve</i>, <i>cīvēs</i>, <i>cīvibus</i>." },
        { mood: "point", point: "notebook", chart: "c14-civis-urbs",
          say: "The chart shows both nouns. It is in your <b>Notebook</b>." },
        { mood: "search",
          say: "Let’s find the citizens, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "cīvis, urbs; plural cīvēs, urbēs" },
          { k: "gen", text: "cīvis, urbis; plural cīvium, urbium (-ium)" },
          { k: "dat", text: "cīvī, urbī: to the citizen, to the city" },
          { k: "abl", text: "cīve, urbe (-e): cum cīve, in urbe" }
        ]
      },
      questions: [
        { id: "c14-civ-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The king praises the courage <u>of the citizens</u>.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), n("virtūtem", "acc", "virtūs"), T(n("cīvium", "gen", "cīvis")), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The king praises the courage <b>of the citizens</b>.",
          options: forms(["cīvium", "cīvis", "cīvēs", "cīvibus"]), answer: "cīvium",
          whyNot: {
            "cīvis": "<i>Cīvis</i> is one citizen: the subject, or “of the citizen”. Here <i>Rēx</i> is the subject, and there are many.",
            "cīvēs": "<i>Cīvēs</i> is the subject or object form, “the citizens”. Here <i>Rēx</i> acts, and <i>virtūtem</i> is the object.",
            "cīvibus": "<i>Cīvibus</i> is “to the citizens”, or the ablative, as in <i>cum cīvibus</i>. The English says “of”."
          },
          clues: [
            { say: "“Of the citizens”: more than one.", eliminates: "cīvis" },
            { say: "<i>Cīvēs</i> would be a subject or an object.", eliminates: "cīvēs" }
          ],
          why: "Read the English: “of” many is the genitive plural. An i-stem like <i>cīvis</i> has <b>-ium</b> there: <b>cīvium</b>, not -um as in <i>rēgum</i>." },
        { id: "c14-civ-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The gates <u>of the cities</u> are large.”" + GAP_PROMPT,
          words: [n("Portae", "nom", "porta"), T(n("urbium", "gen", "urbs")), PR(n("magnae", "pred", "magnus"), "Portae", "are"), P(v("sunt", "sum", "are"), ".")],
          translation: "The gates <b>of the cities</b> are large.",
          options: forms(["urbium", "urbis", "urbēs", "urbibus"]), answer: "urbium",
          whyNot: {
            "urbis": "<i>Urbis</i> is “of the city”: one city. The English says “of the cities”, more than one.",
            "urbēs": "<i>Urbēs</i> is the subject or object form, “the cities”. Here <i>Portae</i> is the subject, and <i>sunt</i> has no object.",
            "urbibus": "<i>Urbibus</i> is the dative or ablative: “to the cities”, or “in the cities” after <i>in</i>. The English says “of”."
          },
          clues: [
            { say: "“Of the cities”: more than one.", eliminates: "urbis" },
            { say: "“Of” is the genitive: not “to” or “in”.", eliminates: "urbibus" }
          ],
          why: "Read the English: “of the cities” is the genitive plural. <i>Urbs, urbis</i> is an i-stem, so its genitive plural has <b>-ium</b>: <b>urbium</b>." },
        { id: "c14-civ-3", type: "choice", shuffle: true,
          prompt: "<i>Cīvis</i> has an i in its stem. Which ending makes “of the citizens”?",
          options: forms(["-ium", "-um", "-ōrum", "-ibus"]), answer: "-ium",
          whyNot: {
            "-um": "In the third declension <b>-um</b> is “of” many for nouns with no i in the stem: <i>rēgum</i>. <i>Cīvis</i> has the i: <b>-ium</b>.",
            "-ōrum": "<b>-ōrum</b> is “of” many in the second declension: <i>amīcōrum</i>. <i>Cīvis</i> is of the third, like <i>rēx</i>.",
            "-ibus": "<i>Cīvibus</i>, with <b>-ibus</b>, is “to the citizens”, or the ablative, as in <i>cum cīvibus</i>. The question asks “of”."
          },
          clues: [
            { say: "<b>-ōrum</b> belongs to the second declension.", eliminates: "-ōrum" },
            { say: "“Of” is the genitive, not “to” or “for”.", eliminates: "-ibus" }
          ],
          why: "In the genitive plural an i-stem keeps its i: <i>cīv-</i> + <b>-ium</b> = <i>cīvium</i>. Without the i, as in <i>rēgum</i>, it is -um." },
        { id: "c14-civ-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The king calls <u>the citizen</u>.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), T(n("cīvem", "acc", "cīvis")), P(v("vocat", "vocō", "calls"), ".")],
          translation: "The king calls <b>the citizen</b>.",
          options: forms(["cīvem", "cīvis", "cīvī", "cīve"]), answer: "cīvem",
          whyNot: {
            "cīvis": "<i>Cīvis</i> is the subject form, or “of the citizen”. Here <i>Rēx</i> is the subject, and the citizen is called.",
            "cīvī": "<i>Cīvī</i> is the dative, “to the citizen”. Nothing is given here: the citizen is the one called.",
            "cīve": "<i>Cīve</i> is the ablative, as in <i>cum cīve</i>. The one called is the object: the accusative."
          },
          clues: [
            { say: "The king calls: <i>Rēx</i> is the subject.", eliminates: "cīvis" },
            { say: "Nothing is given to the citizen.", eliminates: "cīvī" }
          ],
          why: "The citizen is the one called: the object, the accusative. <i>Cīvis</i> goes like <i>rēx</i> here: <i>rēgem</i>, <b>cīvem</b>." },
        { id: "c14-civ-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy comes with <u>the citizen</u>.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), CUM(), T(n("cīve", "accomp", "cīvis")), P(v("venit", "veniō", "comes"), ".")],
          translation: "The boy comes with <b>the citizen</b>.",
          options: forms(["cīve", "cīvem", "cīvis", "cīvēs"]), answer: "cīve",
          whyNot: {
            "cīvem": "<i>Cīvem</i> is the object form. Here <i>cum</i>, “with”, takes the ablative: <i>cum cīve</i>.",
            "cīvis": "<i>Cīvis</i> is the subject form, or “of the citizen”. Neither fits: here <i>cum</i>, “with”, takes the ablative.",
            "cīvēs": "<i>Cīvēs</i> is the plural’s subject or object form, “the citizens”. Here it is one citizen, after <i>cum</i>."
          },
          clues: [
            { say: "Here <i>cum</i> takes the ablative, not the object form.", eliminates: "cīvem" },
            { say: "One citizen: not the plural.", eliminates: "cīvēs" }
          ],
          why: "Look before the gap: here <i>cum</i>, “with”, takes the ablative. <i>Cīvis</i> has <b>-e</b> there, as <i>rēx</i> does (<i>rēge</i>): <i>cum</i> <b>cīve</b>." },
        { id: "c14-civ-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The consul gives a gift <u>to the citizen</u>.”" + GAP_PROMPT,
          words: [n("Cōnsul", "nom", "cōnsul"), T(n("cīvī", "dat", "cīvis")), n("dōnum", "acc", "dōnum"), P(v("dat", "dō", "gives"), ".")],
          translation: "The consul gives a gift <b>to the citizen</b>.",
          options: forms(["cīvī", "cīve", "cīvem", "cīvis"]), answer: "cīvī",
          whyNot: {
            "cīve": "<i>Cīve</i> is the ablative, as in <i>cum cīve</i>. “To the citizen” is the dative.",
            "cīvem": "<i>Cīvem</i> is the object form. The gift, <i>dōnum</i>, is the object here.",
            "cīvis": "<i>Cīvis</i> is the subject form, or “of the citizen”. The consul is the subject, and the English says “to”."
          },
          clues: [
            { say: "<i>Dōnum</i>, the gift, is the object.", eliminates: "cīvem" },
            { say: "“To the citizen”: not the ablative.", eliminates: "cīve" }
          ],
          why: "The citizen receives the gift: the dative. <i>Cīvis</i> goes like <i>rēx</i> here: <i>rēgī</i>, <b>cīvī</b>. The ablative keeps -e: <i>cīve</i>." },
        { id: "c14-civ-7", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Virtūs", "nom", "virtūs"), T(n("cīvis", "gen", "cīvis")), n("patriam", "acc", "patria"), P(v("servat", "servō", "saves"), ".")],
          translation: "<b>The citizen’s</b> courage saves the country.",
          options: cases(["gen", "nom", "dat", "acc"]), answer: "gen",
          whyNot: {
            nom: "<i>Cīvis</i> is also the subject form, but here <i>Virtūs</i> is the subject: courage saves.",
            dat: "The dative is <i>cīvī</i>, “to the citizen”. <i>Cīvis</i> does not end in -ī.",
            acc: "The accusative is <i>cīvem</i>. The object here is <i>patriam</i>, the country."
          },
          clues: [
            { say: "The object is <i>patriam</i>.", eliminates: "acc" },
            { say: "<i>Virtūs</i> is the subject of <i>servat</i>.", eliminates: "nom" }
          ],
          why: "<i>Cīvis</i> has two jobs: the subject, or “of the citizen”. <i>Virtūs</i> is the subject, so here it tells whose courage: the <b>genitive</b>." },
        { id: "c14-civ-8", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Cicerō", "nom", "Cicerō"), A(n("bonus", "pred", "bonus"), "cīvis"), T(PR(n("cīvis", "pred", "cīvis"), "Cicerō", "is")), P(v("est", "sum", "is"), ".")],
          translation: "Cicero is a good <b>citizen</b>.",
          options: cases(["nom", "gen", "acc", "abl"]), answer: "nom",
          whyNot: {
            gen: "<i>Cīvis</i> can be “of the citizen”, but here it says what Cicero is, and <i>bonus</i>, a subject form, goes with it.",
            acc: "<i>Est</i> has no object: it works like an equals sign. The accusative would be <i>cīvem</i>.",
            abl: "The ablative is <i>cīve</i>, with <b>-e</b>. <i>Cīvis</i> ends in -is."
          },
          clues: [
            { say: "<i>Est</i> takes no object.", eliminates: "acc" },
            { say: "<i>Bonus</i> goes with <i>cīvis</i>, and <i>bonus</i> is a subject form.", eliminates: "gen" }
          ],
          why: "With <i>est</i>, <i>cīvis</i> says what Cicero is: Cicero = a good citizen. Both sides are <b>nominative</b>, and so is <i>bonus</i>." },
        { id: "c14-civ-9", type: "choice", shuffle: true, gap: true,
          prompt: "“Today <u>the citizens</u> save the city.”" + GAP_PROMPT,
          words: [HODIE(true), T(n("cīvēs", "nom", "cīvis")), n("urbem", "acc", "urbs"), P(v("servant", "servō", "save"), ".")],
          translation: "Today <b>the citizens</b> save the city.",
          options: forms(["cīvēs", "cīvis", "cīvium", "cīvibus"]), answer: "cīvēs",
          whyNot: {
            "cīvis": "<i>Cīvis</i> is one citizen: the subject, or “of the citizen”. <i>Servant</i> ends in <b>-nt</b>: more than one saves.",
            "cīvium": "<i>Cīvium</i> is “of the citizens”. Here the citizens are the ones who save: the subject.",
            "cīvibus": "<i>Cīvibus</i> is “to the citizens”, or the ablative, as in <i>cum cīvibus</i>. They are the ones who save."
          },
          clues: [
            { say: "<i>Servant</i> is plural: more than one.", eliminates: "cīvis" },
            { say: "The citizens do the saving: not “of”.", eliminates: "cīvium" }
          ],
          why: "Read the verb’s ending: <i>servant</i>, <b>-nt</b>, “they save”: a plural subject. The plural’s subject form is <b>cīvēs</b>; <i>urbem</i> is the object." },
        { id: "c14-civ-10", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Tyrannus", "nom", "tyrannus"), T(n("cīvēs", "acc", "cīvis")), P(v("terret", "terreō", "frightens"), ".")],
          translation: "The tyrant frightens <b>the citizens</b>.",
          options: cases(["acc", "nom", "gen", "dat"]), answer: "acc",
          whyNot: {
            nom: "<i>Cīvēs</i> can be a subject, but <i>terret</i> is singular: the tyrant frightens. The citizens are frightened.",
            gen: "The genitive is <i>cīvium</i>, “of the citizens”. The English has no “of”: the citizens are frightened.",
            dat: "The dative is <i>cīvibus</i>, “to the citizens”. Nothing is given here."
          },
          clues: [
            { say: "<i>Terret</i> is singular, and its subject is <i>Tyrannus</i>.", eliminates: "nom" },
            { say: "“Of the citizens” would be <i>cīvium</i>.", eliminates: "gen" }
          ],
          why: "<i>Cīvēs</i> is the subject or the object form. The tyrant acts, so the citizens get the action: the <b>accusative</b>." },
        { id: "c14-civ-11", type: "choice", shuffle: true, gap: true,
          prompt: "“Caesar gives peace <u>to the citizens</u>.”" + GAP_PROMPT,
          words: [n("Caesar", "nom", "Caesar"), T(n("cīvibus", "dat", "cīvis")), n("pācem", "acc", "pāx"), P(v("dat", "dō", "gives"), ".")],
          translation: "Caesar gives peace <b>to the citizens</b>.",
          options: forms(["cīvibus", "cīvium", "cīvēs", "cīvī"]), answer: "cīvibus",
          whyNot: {
            "cīvium": "<i>Cīvium</i> is “of the citizens”. They receive the peace: “to the citizens”.",
            "cīvēs": "<i>Cīvēs</i> is the subject or object form. Caesar is the subject, and <i>pācem</i> is the object.",
            "cīvī": "<i>Cīvī</i> is “to the citizen”: one. The English says “the citizens”, more than one."
          },
          clues: [
            { say: "<i>Pācem</i> is the object.", eliminates: "cīvēs" },
            { say: "More than one citizen.", eliminates: "cīvī" }
          ],
          why: "The citizens receive the peace: the dative plural, <b>cīvibus</b>. Here <b>-ibus</b> is “to”; after <i>cum</i> or <i>dē</i> it is the ablative." },
        { id: "c14-civ-12", type: "choice", shuffle: true, gap: true,
          prompt: "“The citizens love <u>the city</u>.”" + GAP_PROMPT,
          words: [n("Cīvēs", "nom", "cīvis"), T(n("urbem", "acc", "urbs")), P(v("amant", "amō", "love"), ".")],
          translation: "The citizens love <b>the city</b>.",
          options: forms(["urbem", "urbs", "urbe", "urbī"]), answer: "urbem",
          whyNot: {
            "urbs": "<i>Urbs</i> is the subject form. The citizens are the subject; the city is loved.",
            "urbe": "<i>Urbe</i> is the ablative, as in <i>in urbe</i>. The city is the object here.",
            "urbī": "<i>Urbī</i> is the dative, “to the city”. Nothing is given here."
          },
          clues: [
            { say: "<i>Cīvēs</i> is the subject.", eliminates: "urbs" },
            { say: "Nothing is given to the city.", eliminates: "urbī" }
          ],
          why: "The city is the one loved: the object, the accusative. <i>Urbs</i> goes like <i>rēx</i> here: <i>rēgem</i>, <b>urbem</b>." },
        { id: "c14-civ-13", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Cicerō", "nom", "Cicerō"), n("cīvēs", "acc", "cīvis"), T(n("urbis", "gen", "urbs")), P(v("laudat", "laudō", "praises"), ".")],
          translation: "Cicero praises the citizens <b>of the city</b>.",
          options: cases(["gen", "nom", "acc", "dat"]), answer: "gen",
          whyNot: {
            nom: "The nominative is <i>urbs</i>. The subject here is <i>Cicerō</i>.",
            acc: "The accusative is <i>urbem</i>. The object here is <i>cīvēs</i>.",
            dat: "The dative is <i>urbī</i>, “to the city”. Nothing is given here."
          },
          clues: [
            { say: "<i>Cicerō</i> is the subject.", eliminates: "nom" },
            { say: "The dative would be <i>urbī</i>.", eliminates: "dat" }
          ],
          why: "Read the entry <i>urbs, urbis</i>: its second form, <b>urbis</b>, is the genitive, “of the city”. It tells which citizens." }
      ]
    },
    /* ============================ FILE 2 ============================ */
    {
      id: "c14-kinds", n: 2, title: "I-Stem or Not?", notebook: "c14-nubes-pars-ius",
      blurb: "Two tests tell which nouns get -ium.",
      briefing: [
        { mood: "wave",
          say: "Which nouns get <i>-ium</i>? Read the entry: there are two tests." },
        { mood: "point",
          say: "Test one: the same number of syllables, and the first form ends in <b>-is</b> or <b>-ēs</b>: <i>cīvis, cīvis</i>; <i>nūbēs, nūbis</i>. So <i>nūbium</i>." },
        { mood: "think", show: "recap",
          say: "Test two: one syllable, and two consonants before <b>-is</b>: <i>urbs, urbis</i>; <i>pars, partis</i>. So <i>partium</i>." },
        { mood: "point", point: "notebook", chart: "c14-nubes-pars-ius",
          say: "<i>Iūs, iūris</i> has one consonant there: <i>iūrum</i>. The chart in your <b>Notebook</b> sets the three side by side." },
        { mood: "search",
          say: "Read each entry and test it, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "gen", text: "Test one: same syllables, -is or -ēs: cīvis, nūbēs, auris" },
          { k: "gen", text: "Test two: one syllable, two consonants: urbs, ars, pars" },
          { k: "gen", text: "Most others keep -um: rēgum, patrum, iūrum" }
        ]
      },
      questions: [
        { id: "c14-kind-1", type: "choice", shuffle: true,
          prompt: "Which of these nouns has <i>-ium</i> in the genitive plural?",
          options: forms(["nūbēs, nūbis", "rēx, rēgis", "homō, hominis", "soror, sorōris"]), answer: "nūbēs, nūbis",
          whyNot: {
            "rēx, rēgis": "<i>Rēx, rēgis</i> has only one consonant, <b>g</b>, before -is, and its syllables differ: <i>rēgum</i>.",
            "homō, hominis": "<i>Homō, hominis</i>: two syllables, then three, and no -is at first. So <i>hominum</i>.",
            "soror, sorōris": "<i>Soror, sorōris</i>: two syllables, then three. So <i>sorōrum</i>, with plain -um."
          },
          clues: [
            { say: "<i>Rēx, rēgis</i> has one consonant before -is.", eliminates: "rēx, rēgis" },
            { say: "<i>Homō, hominis</i>: the syllables differ.", eliminates: "homō, hominis" }
          ],
          why: "Test one: <i>nūbēs, nūbis</i> has two syllables both times, and the first ends in <b>-ēs</b>. So it is an i-stem: <b>nūbium</b>." },
        { id: "c14-kind-2", type: "choice", shuffle: true,
          prompt: "Which of these has <i>-ium</i> in the genitive plural?",
          options: forms(["pars, partis", "pater, patris", "labor, labōris", "virtūs, virtūtis"]), answer: "pars, partis",
          whyNot: {
            "pater, patris": "<i>Pater, patris</i> has two syllables both times, but the first ends in -er, not -is or -ēs: <i>patrum</i>.",
            "labor, labōris": "<i>Labor, labōris</i>: two syllables, then three. So <i>labōrum</i>, with plain -um.",
            "virtūs, virtūtis": "<i>Virtūs, virtūtis</i>: two syllables, then three, and one consonant before -is: <i>virtūtum</i>."
          },
          clues: [
            { say: "<i>Pater</i> ends in -er, not -is or -ēs.", eliminates: "pater, patris" },
            { say: "<i>Labor, labōris</i>: the syllables differ.", eliminates: "labor, labōris" }
          ],
          why: "Test two: <i>pars</i> has one syllable, and two consonants, <b>rt</b>, stand before -is in <i>partis</i>. So it is an i-stem: <b>partium</b>." },
        { id: "c14-kind-3", type: "choice", shuffle: true,
          prompt: "Which of these is NOT an i-stem? Its genitive plural has plain <i>-um</i>.",
          options: forms(["iūs, iūris", "ars, artis", "urbs, urbis", "mors, mortis"]), answer: "iūs, iūris",
          whyNot: {
            "ars, artis": "<i>Ars, artis</i>: one syllable, and two consonants, <b>rt</b>, before -is. An i-stem: <i>artium</i>.",
            "urbs, urbis": "<i>Urbs, urbis</i>: one syllable, and two consonants, <b>rb</b>, before -is. An i-stem: <i>urbium</i>.",
            "mors, mortis": "<i>Mors, mortis</i>: one syllable, and two consonants, <b>rt</b>, before -is. An i-stem: <i>mortium</i>."
          },
          clues: [
            { say: "<i>Urbs</i> gives <i>urbium</i>.", eliminates: "urbs, urbis" },
            { say: "<i>Ars, artis</i> has two consonants before -is.", eliminates: "ars, artis" }
          ],
          why: "<i>Iūs, iūris</i>: one syllable, then two, so not test one; one consonant, <b>r</b>, before -is, so not test two. Plain -um: <b>iūrum</b>." },
        { id: "c14-kind-4", type: "choice", shuffle: true, gap: true,
          prompt: "“We see the shapes <u>of the clouds</u>.”" + GAP_PROMPT,
          words: [n("Fōrmās", "acc", "fōrma"), T(n("nūbium", "gen", "nūbēs")), P(v("vidēmus", "videō", "we see"), ".")],
          translation: "We see the shapes <b>of the clouds</b>.",
          options: forms(["nūbium", "nūbis", "nūbēs", "nūbibus"]), answer: "nūbium",
          whyNot: {
            "nūbis": "<i>Nūbis</i> is “of the cloud”: one. The English says “of the clouds”, more than one.",
            "nūbēs": "<i>Nūbēs</i>: one cloud as subject, or clouds as subject or object. <i>Vidēmus</i> is “we see”; <i>Fōrmās</i> is the object.",
            "nūbibus": "<i>Nūbibus</i> is the dative or ablative: “to the clouds”, “with the clouds”. The English says “of”."
          },
          clues: [
            { say: "More than one cloud.", eliminates: "nūbis" },
            { say: "<i>Fōrmās</i> is the object.", eliminates: "nūbēs" }
          ],
          why: "“Of the clouds” is the genitive plural. <i>Nūbēs, nūbis</i> passes test one (two syllables both times, and <b>-ēs</b>): <b>nūbium</b>." },
        { id: "c14-kind-5", type: "choice", shuffle: true, gap: true,
          prompt: "“Cicero praises the study <u>of the arts</u>.”" + GAP_PROMPT,
          words: [n("Cicerō", "nom", "Cicerō"), n("studium", "acc", "studium"), T(n("artium", "gen", "ars")), P(v("laudat", "laudō", "praises"), ".")],
          translation: "Cicero praises the study <b>of the arts</b>.",
          options: forms(["artium", "artis", "artēs", "artibus"]), answer: "artium",
          whyNot: {
            "artis": "<i>Artis</i> is “of the art”: one. The English says “of the arts”, more than one.",
            "artēs": "<i>Artēs</i> is the subject or object form. <i>Cicerō</i> is the subject, and <i>studium</i> the object.",
            "artibus": "<i>Artibus</i> is the dative or ablative: “to the arts”, “by the arts”. The English says “of”."
          },
          clues: [
            { say: "More than one art.", eliminates: "artis" },
            { say: "“Of” is not “to” or “by”.", eliminates: "artibus" }
          ],
          why: "“Of the arts” is the genitive plural. <i>Ars, artis</i> passes test two (one syllable, and <b>rt</b> before -is): <b>artium</b>." },
        { id: "c14-kind-6", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Caesar", "nom", "Caesar"), A(n("magnam", "acc", "magnus"), "partem"), T(n("partem", "acc", "pars")), n("urbis", "gen", "urbs"), P(v("tenet", "teneō", "holds"), ".")],
          translation: "Caesar holds a large <b>part</b> of the city.",
          options: cases(["acc", "nom", "gen", "abl"]), answer: "acc",
          whyNot: {
            nom: "The nominative is <i>pars</i>. The subject here is <i>Caesar</i>.",
            gen: "The genitive is <i>partis</i>. Here <i>urbis</i> is the genitive: “of the city”.",
            abl: "The ablative is <i>parte</i>, with <b>-e</b>. <i>Partem</i> ends in <b>-em</b>."
          },
          clues: [
            { say: "<i>Caesar</i> is the subject.", eliminates: "nom" },
            { say: "“Of the city” is <i>urbis</i>.", eliminates: "gen" }
          ],
          why: "Caesar holds it: the part is the object, the <b>accusative</b>. <i>Partem</i> ends in <b>-em</b>, like <i>rēgem</i>, and <i>magnam</i> agrees." },
        { id: "c14-kind-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The names <u>of the parts</u> are new.”" + GAP_PROMPT,
          words: [n("Nōmina", "nom", "nōmen"), T(n("partium", "gen", "pars")), PR(n("nova", "pred", "novus"), "Nōmina", "are"), P(v("sunt", "sum", "are"), ".")],
          translation: "The names <b>of the parts</b> are new.",
          options: forms(["partium", "partis", "partēs", "partibus"]), answer: "partium",
          whyNot: {
            "partis": "<i>Partis</i> is “of the part”: one. The English says “of the parts”, more than one.",
            "partēs": "<i>Partēs</i> is the subject or object form. <i>Nōmina</i> is the subject, and <i>sunt</i> has no object.",
            "partibus": "<i>Partibus</i> is the dative or ablative: “to the parts”, “with the parts”. The English says “of”."
          },
          clues: [
            { say: "More than one part.", eliminates: "partis" },
            { say: "<i>Nōmina</i> is the subject.", eliminates: "partēs" }
          ],
          why: "“Of the parts” is the genitive plural. <i>Pars, partis</i> passes test two (one syllable, and <b>rt</b> before -is): <b>partium</b>." },
        { id: "c14-kind-8", type: "choice", shuffle: true,
          prompt: "<i>Auris, auris</i>, “ear”, passes test one. Which form means “of the ears”?",
          options: forms(["aurium", "auris", "aurēs", "auribus"]), answer: "aurium",
          whyNot: {
            "auris": "<i>Auris</i> is one ear: the subject form, or “of the ear”. The question asks “of the ears”.",
            "aurēs": "<i>Aurēs</i> is the subject or object form, “the ears”. The question asks “of”.",
            "auribus": "<i>Auribus</i> is the dative or ablative: “to the ears”, “with the ears”. The question asks “of”."
          },
          clues: [
            { say: "More than one ear.", eliminates: "auris" },
            { say: "“Of” is not “to” or “with”.", eliminates: "auribus" }
          ],
          why: "<i>Auris, auris</i> passes test one, so its genitive plural has the i: <b>aurium</b>, “of the ears”." },
        { id: "c14-kind-9", type: "choice", shuffle: true,
          prompt: "<i>Iūs, iūris</i>, “right”, is not an i-stem. Which form means “of the rights”?",
          options: forms(["iūrum", "iūris", "iūra", "iūribus"]), answer: "iūrum",
          whyNot: {
            "iūris": "<i>Iūris</i> is “of the right”: one. The question asks “of the rights”.",
            "iūra": "<i>Iūra</i> is the subject or object form, “the rights”. The question asks “of”.",
            "iūribus": "<i>Iūribus</i> is the dative or ablative: “to the rights”, “by the rights”. The question asks “of”."
          },
          clues: [
            { say: "More than one right.", eliminates: "iūris" },
            { say: "<i>Iūra</i> is a subject or an object.", eliminates: "iūra" }
          ],
          why: "<i>Iūs, iūris</i>: one syllable, then two (not test one), and one consonant, <b>r</b>, before -is (not test two). So <b>iūrum</b>, plain -um." },
        { id: "c14-kind-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The consul guards <u>the rights</u> of the citizens.”" + GAP_PROMPT,
          words: [n("Cōnsul", "nom", "cōnsul"), T(n("iūra", "acc", "iūs")), n("cīvium", "gen", "cīvis"), P(v("servat", "servō", "guards"), ".")],
          translation: "The consul guards <b>the rights</b> of the citizens.",
          options: forms(["iūra", "iūs", "iūrum", "iūre"]), answer: "iūra",
          whyNot: {
            "iūs": "<i>Iūs</i> is one right, as subject or object. The English says “the rights”, more than one.",
            "iūrum": "<i>Iūrum</i> is “of the rights”. The rights are guarded: the object.",
            "iūre": "<i>Iūre</i> is the ablative singular: one right. The rights are the object here."
          },
          clues: [
            { say: "More than one right.", eliminates: "iūs" },
            { say: "The rights are guarded: not “of”.", eliminates: "iūrum" }
          ],
          why: "The rights are the object, plural. <i>Iūs</i> is neuter, so its plural object form ends in <b>-a</b>: <b>iūra</b>, as <i>nōmina</i> does." },
        { id: "c14-kind-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The boys praise the courage <u>of their fathers</u>.”" + GAP_PROMPT,
          words: [n("Puerī", "nom", "puer"), n("virtūtem", "acc", "virtūs"), T(n("patrum", "gen", "pater")), P(v("laudant", "laudō", "praise"), ".")],
          translation: "The boys praise the courage <b>of their fathers</b>.",
          options: forms(["patrum", "patris", "patrēs", "patribus"]), answer: "patrum",
          whyNot: {
            "patris": "<i>Patris</i> is “of the father”: one. The English says “of their fathers”, more than one.",
            "patrēs": "<i>Patrēs</i> is the subject or object form. <i>Puerī</i> is the subject, and <i>virtūtem</i> the object.",
            "patribus": "<i>Patribus</i> is “to the fathers”, or the ablative, as in <i>cum patribus</i>. The English says “of”."
          },
          clues: [
            { say: "More than one father.", eliminates: "patris" },
            { say: "“Of” is not “to” or “for”.", eliminates: "patribus" }
          ],
          why: "<i>Pater, patris</i> has the syllables, but no -is or -ēs at first: no i-stem. So “of the fathers” is <b>patrum</b>, with plain -um." },
        { id: "c14-kind-12", type: "choice", shuffle: true,
          prompt: "Test one: the same number of syllables, and <i>-is</i> or <i>-ēs</i>. Which of these passes it?",
          options: forms(["auris, auris", "ōs, ōris", "laus, laudis", "mōs, mōris"]), answer: "auris, auris",
          whyNot: {
            "ōs, ōris": "<i>Ōs, ōris</i>: one syllable, then two. And one consonant before -is fails test two: <i>ōrum</i>.",
            "laus, laudis": "<i>Laus, laudis</i>: one syllable, then two, and one consonant before -is: <i>laudum</i>.",
            "mōs, mōris": "<i>Mōs, mōris</i>: one syllable, then two, and one consonant before -is: <i>mōrum</i>."
          },
          clues: [
            { say: "<i>Ōs, ōris</i>: one syllable, then two.", eliminates: "ōs, ōris" },
            { say: "<i>Mōs, mōris</i>: one syllable, then two.", eliminates: "mōs, mōris" }
          ],
          why: "<i>Auris, auris</i> has two syllables both times, and the first ends in <b>-is</b>: it passes test one. So <i>aurium</i>." }
      ]
    },
    /* ============================ FILE 3 ============================ */
    {
      id: "c14-mare", n: 3, title: "The Sea: marī, maria", notebook: "c14-mare-animal",
      blurb: "Neuter i-stems: in marī, maria, marium.",
      briefing: [
        { mood: "wave",
          say: "Neuter nouns in <b>-e</b> and <b>-al</b> are i-stems too: <i>mare</i>, “sea”; <i>animal</i>, “animal”." },
        { mood: "point",
          say: "The i shows in three places. In the ablative: <i>in marī</i>, “on the sea”." },
        { mood: "think", show: "recap",
          say: "In the plural: <i>maria</i>, “seas”; <i>animālia</i>, “animals”; and <i>animālium</i>, “of the animals”." },
        { mood: "point", point: "notebook", chart: "c14-mare-animal",
          say: "Like every neuter, the subject and object forms are alike: <i>mare</i>, <i>maria</i>. The chart is in your <b>Notebook</b>." },
        { mood: "search",
          say: "Out to sea, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "abl", text: "in marī, dē animālī (-ī)" },
          { k: "nom", text: "maria, animālia (-ia)" },
          { k: "gen", text: "marium, animālium (-ium)" }
        ]
      },
      questions: [
        { id: "c14-mare-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailor comes from <u>the sea</u>.”" + GAP_PROMPT,
          words: [n("Nauta", "nom", "nauta"), AB("ā"), T(AFTER(n("marī", "abl", "mare"), "ā")), P(v("venit", "veniō", "comes"), ".")],
          translation: "The sailor comes from <b>the sea</b>.",
          options: forms(["marī", "mare", "maris", "maria"]), answer: "marī",
          whyNot: {
            "mare": "<i>Mare</i> is the subject or object form. After <i>ā</i> comes the ablative, and <i>mare</i> has <b>-ī</b> there.",
            "maris": "<i>Maris</i> is “of the sea”. After <i>ā</i>, “from”, comes the ablative.",
            "maria": "<i>Maria</i> is the plural’s subject or object form, “seas”. Here it is one sea, after <i>ā</i>."
          },
          clues: [
            { say: "<i>Ā</i> takes the ablative, not the subject or object form.", eliminates: "mare" },
            { say: "One sea: not the plural.", eliminates: "maria" }
          ],
          why: "Look before the gap: <i>ā</i>, “away from”, takes the ablative. A neuter in -e like <i>mare</i> has <b>-ī</b> there: <b>marī</b>, not -e as in <i>cīve</i>." },
        { id: "c14-mare-2", type: "choice", shuffle: true, gap: true,
          prompt: "“Many <u>animals</u> live in the sea.”" + GAP_PROMPT,
          words: [A(n("Multa", "nom", "multus"), "animālia"), T(n("animālia", "nom", "animal")), IN(), AFTER(n("marī", "abl", "mare"), "in"), P(v("vīvunt", "vīvō", "live"), ".")],
          translation: "Many <b>animals</b> live in the sea.",
          options: forms(["animālia", "animal", "animālium", "animālibus"]), answer: "animālia",
          whyNot: {
            "animal": "<i>Animal</i> is one animal. <i>Multa</i> and <i>vīvunt</i> are plural: many live.",
            "animālium": "<i>Animālium</i> is “of the animals”. Here the animals are the ones who live: the subject.",
            "animālibus": "<i>Animālibus</i> is “to the animals”, or the ablative, as in <i>cum animālibus</i>. They are the subject here."
          },
          clues: [
            { say: "<i>Vīvunt</i> is plural.", eliminates: "animal" },
            { say: "The animals do the living: not “of”.", eliminates: "animālium" }
          ],
          why: "The animals are the subject, more than one. A neuter i-stem has <b>-ia</b> there: <b>animālia</b>, and <i>Multa</i> agrees." },
        { id: "c14-mare-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailors see many <u>seas</u>.”" + GAP_PROMPT,
          words: [n("Nautae", "nom", "nauta"), A(n("multa", "acc", "multus"), "maria"), T(n("maria", "acc", "mare")), P(v("vident", "videō", "see"), ".")],
          translation: "The sailors see many <b>seas</b>.",
          options: forms(["maria", "mare", "marium", "maribus"]), answer: "maria",
          whyNot: {
            "mare": "<i>Mare</i> is one sea. <i>Multa</i> is plural: many seas.",
            "marium": "<i>Marium</i> is “of the seas”. The seas are what the sailors see: the object.",
            "maribus": "<i>Maribus</i> is the dative or ablative: “to the seas”, or “on the seas” after <i>in</i>. Here they are the object."
          },
          clues: [
            { say: "<i>Multa</i> is plural.", eliminates: "mare" },
            { say: "The seas are seen: not “of”.", eliminates: "marium" }
          ],
          why: "The seas are the object, more than one. A neuter i-stem ends in <b>-ia</b> there: <b>maria</b>, and <i>multa</i> agrees." },
        { id: "c14-mare-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailor avoids the dangers <u>of the seas</u>.”" + GAP_PROMPT,
          words: [n("Nauta", "nom", "nauta"), n("perīcula", "acc", "perīculum"), T(n("marium", "gen", "mare")), P(v("vītat", "vītō", "avoids"), ".")],
          translation: "The sailor avoids the dangers <b>of the seas</b>.",
          options: forms(["marium", "maris", "maria", "maribus"]), answer: "marium",
          whyNot: {
            "maris": "<i>Maris</i> is “of the sea”: one. The English says “of the seas”, more than one.",
            "maria": "<i>Maria</i> is the subject or object form. The object here is <i>perīcula</i>.",
            "maribus": "<i>Maribus</i> is the dative or ablative: “to the seas”, or “on the seas” after <i>in</i>. The English says “of”."
          },
          clues: [
            { say: "More than one sea.", eliminates: "maris" },
            { say: "<i>Perīcula</i> is the object.", eliminates: "maria" }
          ],
          why: "“Of the seas” is the genitive plural. Neuter nouns in -e and -al, like <i>mare</i>, are i-stems: <b>marium</b>, with <b>-ium</b>." },
        { id: "c14-mare-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The poet writes about <u>the animal</u>.”" + GAP_PROMPT,
          words: [n("Poēta", "nom", "poēta"), DE(), T(AFTER(n("animālī", "abl", "animal"), "dē")), P(v("scrībit", "scrībō", "writes"), ".")],
          translation: "The poet writes about <b>the animal</b>.",
          options: forms(["animālī", "animal", "animālis", "animālia"]), answer: "animālī",
          whyNot: {
            "animal": "<i>Animal</i> is the subject or object form. After <i>dē</i> comes the ablative, and <i>animal</i> has <b>-ī</b> there.",
            "animālis": "<i>Animālis</i> is “of the animal”. After <i>dē</i>, “about”, comes the ablative.",
            "animālia": "<i>Animālia</i> is the plural’s subject or object form, “animals”. Here it is one animal, after <i>dē</i>."
          },
          clues: [
            { say: "<i>Dē</i> takes the ablative.", eliminates: "animal" },
            { say: "One animal.", eliminates: "animālia" }
          ],
          why: "Look before the gap: <i>dē</i>, “about”, takes the ablative. A neuter in -al like <i>animal</i> has <b>-ī</b> there: <b>animālī</b>, not -e." },
        { id: "c14-mare-6", type: "choice", shuffle: true, gap: true,
          prompt: "“We learn the names <u>of the animals</u>.”" + GAP_PROMPT,
          words: [n("Nōmina", "acc", "nōmen"), T(n("animālium", "gen", "animal")), P(v("discimus", "discō", "we learn"), ".")],
          translation: "We learn the names <b>of the animals</b>.",
          options: forms(["animālium", "animālis", "animālia", "animālibus"]), answer: "animālium",
          whyNot: {
            "animālis": "<i>Animālis</i> is “of the animal”: one. The English says “of the animals”, more than one.",
            "animālia": "<i>Animālia</i> is the subject or object form. The object here is <i>Nōmina</i>.",
            "animālibus": "<i>Animālibus</i> is “to the animals”, or the ablative, as in <i>cum animālibus</i>. The English says “of”."
          },
          clues: [
            { say: "More than one animal.", eliminates: "animālis" },
            { say: "<i>Nōmina</i> is the object.", eliminates: "animālia" }
          ],
          why: "“Of the animals” is the genitive plural. <i>Animal</i> is a neuter in -al, so an i-stem: <b>animālium</b>, with <b>-ium</b>." },
        { id: "c14-mare-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy gives water <u>to the animals</u>.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), T(n("animālibus", "dat", "animal")), n("aquam", "acc", "aqua"), P(v("dat", "dō", "gives"), ".")],
          translation: "The boy gives water <b>to the animals</b>.",
          options: forms(["animālibus", "animālia", "animālium", "animālī"]), answer: "animālibus",
          whyNot: {
            "animālia": "<i>Animālia</i> is the subject or object form. The water, <i>aquam</i>, is the object.",
            "animālium": "<i>Animālium</i> is “of the animals”. They receive the water: “to the animals”.",
            "animālī": "<i>Animālī</i> is one animal: “to the animal”, or the ablative after <i>dē</i>. The English says “animals”."
          },
          clues: [
            { say: "<i>Aquam</i> is the object.", eliminates: "animālia" },
            { say: "More than one animal.", eliminates: "animālī" }
          ],
          why: "The animals receive the water: the dative plural, <b>animālibus</b>. Here <b>-ibus</b> is “to”, as in <i>cīvibus</i>." },
        { id: "c14-mare-8", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [T(n("Mare", "nom", "mare")), n("nautās", "acc", "nauta"), NON(), P(v("terret", "terreō", "frightens"), ".")],
          translation: "<b>The sea</b> does not frighten the sailors.",
          options: cases(["nom", "acc", "abl", "gen"]), answer: "nom",
          whyNot: {
            acc: "<i>Mare</i> is also the object form, but here <i>nautās</i> is the object, and <i>terret</i> needs a subject.",
            abl: "The ablative is <i>marī</i>, with <b>-ī</b>. The word here is <i>mare</i>, and the sea does the frightening.",
            gen: "The genitive is <i>maris</i>, “of the sea”. The word here is <i>mare</i>, with no -is."
          },
          clues: [
            { say: "<i>Nautās</i> is the object.", eliminates: "acc" },
            { say: "The ablative would be <i>marī</i>.", eliminates: "abl" }
          ],
          why: "A neuter’s subject and object forms are alike: <i>mare</i>. <i>Nautās</i> is the object, so the sea frightens: the <b>nominative</b>." },
        { id: "c14-mare-9", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Puella", "nom", "puella"), T(n("mare", "acc", "mare")), P(v("amat", "amō", "loves"), ".")],
          translation: "The girl loves <b>the sea</b>.",
          options: cases(["acc", "nom", "abl", "dat"]), answer: "acc",
          whyNot: {
            nom: "<i>Mare</i> is also the subject form, but here <i>Puella</i> is the subject: the girl loves.",
            abl: "The ablative is <i>marī</i>, with <b>-ī</b>. The word here is <i>mare</i>: the sea is the one loved.",
            dat: "The dative is <i>marī</i> too, “to the sea”. Nothing is given here."
          },
          clues: [
            { say: "<i>Puella</i> is the subject.", eliminates: "nom" },
            { say: "The ablative would be <i>marī</i>.", eliminates: "abl" }
          ],
          why: "A neuter’s subject and object forms are alike. <i>Puella</i> loves, so the sea is loved: the <b>accusative</b>." },
        { id: "c14-mare-10", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Aqua", "nom", "aqua"), T(n("maris", "gen", "mare")), PR(n("bona", "pred", "bonus"), "Aqua", "is"), NON(), P(v("est", "sum", "is"), ".")],
          translation: "The water <b>of the sea</b> is not good.",
          options: cases(["gen", "nom", "dat", "acc"]), answer: "gen",
          whyNot: {
            nom: "The nominative is <i>mare</i>. The subject here is <i>Aqua</i>.",
            dat: "The dative is <i>marī</i>, “to the sea”. The word here is <i>maris</i>, and nothing is given.",
            acc: "The accusative is <i>mare</i>. <i>Est</i> has no object."
          },
          clues: [
            { say: "<i>Aqua</i> is the subject.", eliminates: "nom" },
            { say: "<i>Est</i> takes no object.", eliminates: "acc" }
          ],
          why: "Look at the entry <i>mare, maris</i>: its second form, <b>maris</b>, is the genitive, “of the sea”. It tells which water." },
        { id: "c14-mare-11", type: "choice", shuffle: true,
          prompt: "Which of these neuter nouns has <i>-ia</i> in the plural?",
          options: forms(["animal, animālis", "corpus, corporis", "nōmen, nōminis", "tempus, temporis"]), answer: "animal, animālis",
          whyNot: {
            "corpus, corporis": "<i>Corpus, corporis</i> is neuter, but no i-stem: its plural is <i>corpora</i>, with plain -a.",
            "nōmen, nōminis": "<i>Nōmen, nōminis</i> is neuter, but no i-stem: its plural is <i>nōmina</i>, with plain -a.",
            "tempus, temporis": "<i>Tempus, temporis</i> is neuter, but no i-stem: its plural is <i>tempora</i>, with plain -a."
          },
          clues: [
            { say: "<i>Corpus</i> makes <i>corpora</i>.", eliminates: "corpus, corporis" },
            { say: "<i>Nōmen</i> makes <i>nōmina</i>.", eliminates: "nōmen, nōminis" }
          ],
          why: "Neuters in <b>-e</b>, <b>-al</b> and <b>-ar</b> are i-stems: <i>animal</i> makes <b>animālia</b>. <i>Corpus</i>, <i>nōmen</i>, <i>tempus</i> keep plain -a." },
        { id: "c14-mare-12", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailors love the <u>great</u> sea.”" + GAP_PROMPT,
          words: [n("Nautae", "nom", "nauta"), T(A(n("magnum", "acc", "magnus"), "mare")), n("mare", "acc", "mare"), P(v("amant", "amō", "love"), ".")],
          translation: "The sailors love the <b>great</b> sea.",
          options: forms(["magnum", "magnam", "magnus", "magnō"]), answer: "magnum",
          whyNot: {
            "magnam": "<i>Magnam</i> goes with a feminine noun, as in <i>magnam partem</i>. <i>Mare</i> is neuter.",
            "magnus": "<i>Magnus</i> is the masculine subject form. <i>Mare</i> is neuter, and here it is the object.",
            "magnō": "<i>Magnō</i> is the dative or ablative: “to the great sea”, or “on” it after <i>in</i>. Here the sea is the object."
          },
          clues: [
            { say: "<i>Mare</i> is neuter, not feminine.", eliminates: "magnam" },
            { say: "The sea is the object, not the subject.", eliminates: "magnus" }
          ],
          why: "<i>Mare</i> is neuter, and here it is the object. A describing word keeps its own endings: <b>magnum</b> mare, as in <i>magnum dōnum</i>." }
      ]
    },
    /* ============================ FILE 4 ============================ */
    {
      id: "c14-vis", n: 4, title: "Force or Men? vīs, vir", notebook: "c14-vis-vir",
      blurb: "vīs, vim, vī; and vīrēs, strength.",
      briefing: [
        { mood: "wave",
          say: "<i>Vīs</i>, “force, power”, is feminine, short and odd: <i>vīs</i>, <i>vim</i>, <i>vī</i>." },
        { mood: "point",
          say: "Its plural means “strength”: <i>vīrēs</i>, <i>vīrium</i>, <i>vīribus</i>." },
        { mood: "think", show: "recap",
          say: "Do not mix it up with <i>vir</i>, “man”: <i>virī</i> are men, <i>vīrēs</i> is strength." },
        { mood: "point", point: "notebook", chart: "c14-vis-vir",
          say: "The chart in your <b>Notebook</b> sets the two side by side." },
        { mood: "search",
          say: "Force or men? Let’s see, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "vīs, force; vīrēs, strength (long ī)" },
          { k: "nom", text: "vir, man; virī, men (short i)" },
          { k: "acc", text: "vim, force; virum, the man" },
          { k: "abl", text: "vī, by force; vīribus, by strength" },
          { k: "gen", text: "vīrium, of strength; virōrum, of the men" }
        ]
      },
      questions: [
        { id: "c14-vis-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The tyrant holds the city <u>by force</u>.”" + GAP_PROMPT,
          words: [n("Tyrannus", "nom", "tyrannus"), n("urbem", "acc", "urbs"), T(n("vī", "means", "vīs")), P(v("tenet", "teneō", "holds"), ".")],
          translation: "The tyrant holds the city <b>by force</b>.",
          options: forms(["vī", "vim", "virō", "vīs"]), answer: "vī",
          whyNot: {
            "vim": "<i>Vim</i> is the object form, “force”. The object here is <i>urbem</i>: force is his tool, “by force”.",
            "virō": "<i>Virō</i> is “to the man”, or the ablative of <i>vir</i>, as in <i>cum virō</i>. The English says “by force”.",
            "vīs": "<i>Vīs</i> is the subject form, or “of force”. The tyrant is the subject, and the English says “by force”."
          },
          clues: [
            { say: "<i>Urbem</i> is the object.", eliminates: "vim" },
            { say: "<i>Vir</i> is a man: not force.", eliminates: "virō" }
          ],
          why: "Ask “by what?”: by force, his tool. A tool stands in the ablative with no preposition. <i>Vīs</i> has a short ablative: <b>vī</b>, with no -e." },
        { id: "c14-vis-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The king has great <u>power</u>.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), A(n("magnam", "acc", "magnus"), "vim"), T(n("vim", "acc", "vīs")), P(v("habet", "habeō", "has"), ".")],
          translation: "The king has great <b>power</b>.",
          options: forms(["vim", "vī", "virum", "vīs"]), answer: "vim",
          whyNot: {
            "vī": "<i>Vī</i> is the ablative, “by force”, or the dative. Here the power is what the king has: the object.",
            "virum": "<i>Virum</i> is “the man”, the object form of <i>vir</i>. The English says “power”, and <i>magnam</i> is feminine.",
            "vīs": "<i>Vīs</i> is the subject form, or “of power”. <i>Rēx</i> is the subject; the power is the object."
          },
          clues: [
            { say: "<i>Magnam</i> is feminine, and <i>vir</i> is a man.", eliminates: "virum" },
            { say: "<i>Rēx</i> is the subject.", eliminates: "vīs" }
          ],
          why: "Ask what the king has: power, the object. <i>Vīs</i> has an odd object form, <b>vim</b>, with no -em, and feminine <i>magnam</i> agrees." },
        { id: "c14-vis-3", type: "choice", shuffle: true, gap: true,
          prompt: "“Now the sailors’ <u>strength</u> is great.”" + GAP_PROMPT,
          words: [NUNC(true), T(VR("vīrēs", "nom")), n("nautārum", "gen", "nauta"), PR(n("magnae", "pred", "magnus"), "vīrēs", "are"), P(v("sunt", "sum", "are"), ".")],
          translation: "Now the sailors’ <b>strength</b> is great.",
          options: forms(["vīrēs", "virī", "vīs", "vīrium"]), answer: "vīrēs",
          whyNot: {
            "virī": "<i>Virī</i> comes from <i>vir</i>: “the men”, or “of the man”. The English says “strength”.",
            "vīs": "<i>Vīs</i> is one, “force”: the subject, or “of force”. <i>Sunt</i> and <i>magnae</i> are plural.",
            "vīrium": "<i>Vīrium</i> is “of strength”. Here the strength is the subject of <i>sunt</i>."
          },
          clues: [
            { say: "<i>Virī</i> are men.", eliminates: "virī" },
            { say: "<i>Sunt</i> is plural.", eliminates: "vīs" }
          ],
          why: "Ask what is great: the strength, the subject of <i>sunt</i>. The plural of <i>vīs</i> means “strength”: <b>vīrēs</b>, with a long ī." },
        { id: "c14-vis-4", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Puer", "nom", "puer"), T(VR("vīrēs", "acc")), n("virī", "gen", "vir"), P(v("habet", "habeō", "has"), ".")],
          translation: "The boy has the <b>strength</b> of a man.",
          options: cases(["acc", "nom", "gen", "abl"]), answer: "acc",
          whyNot: {
            nom: "<i>Vīrēs</i> can be a subject, but <i>habet</i> is singular, and <i>Puer</i> is the one who has.",
            gen: "“Of strength” would be <i>vīrium</i>. Here <i>virī</i> is the genitive, “of a man”, and the boy has the strength.",
            abl: "The ablative would be <i>vīribus</i>, “by strength”. Here the strength is what the boy has: the object."
          },
          clues: [
            { say: "<i>Habet</i> is singular, and <i>Puer</i> is its subject.", eliminates: "nom" },
            { say: "“Of a man” is <i>virī</i>.", eliminates: "gen" }
          ],
          why: "Ask what the boy has: the strength. <i>Vīrēs</i> is the subject or object form, and <i>Puer</i> is the subject: the <b>accusative</b>." },
        { id: "c14-vis-5", type: "choice", shuffle: true, gap: true,
          prompt: "“I praise the courage <u>of the men</u>.”" + GAP_PROMPT,
          words: [n("Virtūtem", "acc", "virtūs"), T(n("virōrum", "gen", "vir")), P(v("laudō", "laudō", "I praise"), ".")],
          translation: "I praise the courage <b>of the men</b>.",
          options: forms(["virōrum", "vīrium", "virī", "vīrēs"]), answer: "virōrum",
          whyNot: {
            "vīrium": "<i>Vīrium</i> is “of strength”, from <i>vīs</i>. The English says “of the men”.",
            "virī": "<i>Virī</i> is “of the man”, one, or “the men” as the subject. The English says “of the men”.",
            "vīrēs": "<i>Vīrēs</i> is “strength”, as subject or object. The object here is <i>Virtūtem</i>."
          },
          clues: [
            { say: "<i>Vīrium</i> comes from <i>vīs</i>: strength.", eliminates: "vīrium" },
            { say: "<i>Virtūtem</i> is the object.", eliminates: "vīrēs" }
          ],
          why: "“Of the men” is the genitive plural of <i>vir</i>: <b>virōrum</b>, as <i>puerōrum</i> goes. <i>Vīrium</i> is “of strength”." },
        { id: "c14-vis-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailor overcomes dangers <u>by his strength</u>.”" + GAP_PROMPT,
          words: [n("Nauta", "nom", "nauta"), n("perīcula", "acc", "perīculum"), T(VR("vīribus", "means")), P(v("superat", "superō", "overcomes"), ".")],
          translation: "The sailor overcomes dangers <b>by his strength</b>.",
          options: forms(["vīribus", "virīs", "vīrēs", "vīrium"]), answer: "vīribus",
          whyNot: {
            "virīs": "<i>Virīs</i> is “to the men”, or the ablative of <i>vir</i>, as in <i>cum virīs</i>. The English says “by his strength”.",
            "vīrēs": "<i>Vīrēs</i> is “strength” as the subject or object. <i>Nauta</i> is the subject, and <i>perīcula</i> the object.",
            "vīrium": "<i>Vīrium</i> is “of strength”. The English says “by his strength”: the tool."
          },
          clues: [
            { say: "<i>Virīs</i> comes from <i>vir</i>, man.", eliminates: "virīs" },
            { say: "<i>Perīcula</i> is the object.", eliminates: "vīrēs" }
          ],
          why: "Ask “by what?”: his strength, a tool. A tool stands in the ablative with no preposition: <b>vīribus</b>, with a long ī." },
        { id: "c14-vis-7", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [NUNC(true), T(n("vīs", "nom", "vīs")), n("maris", "gen", "mare"), n("nautās", "acc", "nauta"), P(v("terret", "terreō", "frightens"), ".")],
          translation: "Now <b>the force</b> of the sea frightens the sailors.",
          options: cases(["nom", "gen", "acc", "abl"]), answer: "nom",
          whyNot: {
            gen: "<i>Vīs</i> can be “of force”, but here <i>maris</i> is the genitive, and <i>terret</i> needs a subject.",
            acc: "The accusative is <i>vim</i>. The object here is <i>nautās</i>.",
            abl: "The ablative would be <i>vī</i>, “by force”. Here the force does the frightening: the subject of <i>terret</i>."
          },
          clues: [
            { say: "<i>Nautās</i> is the object.", eliminates: "acc" },
            { say: "The ablative would be <i>vī</i>.", eliminates: "abl" }
          ],
          why: "Ask who frightens the sailors: the force. <i>Vīs</i> is the subject or “of force”, and <i>maris</i> is already “of the sea”: the <b>nominative</b>." },
        { id: "c14-vis-8", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Poēta", "nom", "poēta"), T(n("vim", "acc", "vīs")), n("verbōrum", "gen", "verbum"), P(v("intellegit", "intellegō", "understands"), ".")],
          translation: "The poet understands <b>the power</b> of words.",
          options: cases(["acc", "nom", "abl", "gen"]), answer: "acc",
          whyNot: {
            nom: "The nominative is <i>vīs</i>. The subject here is <i>Poēta</i>.",
            abl: "The ablative would be <i>vī</i>, “by force”. Here the power is what the poet understands: the object.",
            gen: "The genitive of <i>vīs</i> is <i>vīs</i>. Here <i>verbōrum</i> is the genitive: “of words”."
          },
          clues: [
            { say: "<i>Poēta</i> is the subject.", eliminates: "nom" },
            { say: "“Of words” is <i>verbōrum</i>.", eliminates: "gen" }
          ],
          why: "Ask what the poet understands: the power, the object. <b>Vim</b> is the <b>accusative</b> of <i>vīs</i>, with no -em." },
        { id: "c14-vis-9", type: "choice", shuffle: true,
          prompt: "Which word means “strength”?",
          options: forms(["vīrēs", "virī", "vītae", "viae"]), answer: "vīrēs",
          whyNot: {
            "virī": "<i>Virī</i> is “men” or “of the man”: <i>vir, virī</i>, with a short i. <i>Vīrēs</i> has a long ī.",
            "vītae": "<i>Vītae</i> is a form of <i>vīta</i>, “life”. “Strength” is the plural of <i>vīs</i>: <i>vīrēs</i>.",
            "viae": "<i>Viae</i> is a form of <i>via</i>, “road”. “Strength” is the plural of <i>vīs</i>: <i>vīrēs</i>."
          },
          clues: [
            { say: "<i>Virī</i>, with a short i, is from <i>vir</i>, “man”.", eliminates: "virī" },
            { say: "<i>Viae</i> is from <i>via</i>, “road”.", eliminates: "viae" }
          ],
          why: "Start from <i>vīs</i>, “force, power”: its plural <b>vīrēs</b>, with the same long ī, means “strength”. <i>Virī</i>, with a short i, is “men” or “of the man”." },
        { id: "c14-vis-10", type: "choice", shuffle: true, gap: true,
          prompt: "“Today <u>the men</u> hold the city’s gate.”" + GAP_PROMPT,
          words: [HODIE(true), T(n("virī", "nom", "vir")), n("portam", "acc", "porta"), n("urbis", "gen", "urbs"), P(v("tenent", "teneō", "hold"), ".")],
          translation: "Today <b>the men</b> hold the city’s gate.",
          options: forms(["virī", "vīrēs", "vīs", "virōs"]), answer: "virī",
          whyNot: {
            "vīrēs": "<i>Vīrēs</i> is “strength”, from <i>vīs</i>. The English says “the men”.",
            "vīs": "<i>Vīs</i> is “force”: the subject, or “of force”. The English says “the men”.",
            "virōs": "<i>Virōs</i> is the object form. The men hold the gate: they are the subject."
          },
          clues: [
            { say: "The men hold: the subject.", eliminates: "virōs" },
            { say: "“Strength” is <i>vīrēs</i>.", eliminates: "vīrēs" }
          ],
          why: "Ask who holds the gate: the men, the subject of <i>tenent</i>. More than one man as the subject is <b>virī</b>, from <i>vir</i>, with a short i." },
        { id: "c14-vis-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailor has <u>great</u> strength.”" + GAP_PROMPT,
          words: [n("Nauta", "nom", "nauta"), T(A(n("magnās", "acc", "magnus"), "vīrēs")), VR("vīrēs", "acc"), P(v("habet", "habeō", "has"), ".")],
          translation: "The sailor has <b>great</b> strength.",
          options: forms(["magnās", "magnōs", "magnam", "magnae"]), answer: "magnās",
          whyNot: {
            "magnōs": "<i>Magnōs</i> is masculine, as in <i>magnōs virōs</i>. <i>Vīrēs</i> is feminine.",
            "magnam": "<i>Magnam</i> is singular, as in <i>magnam vim</i>. <i>Vīrēs</i> is plural.",
            "magnae": "<i>Magnae</i> is a plural subject form, or “of” or “to” one great thing. Here <i>vīrēs</i> is the object."
          },
          clues: [
            { say: "<i>Vīrēs</i> is feminine.", eliminates: "magnōs" },
            { say: "<i>Vīrēs</i> is plural.", eliminates: "magnam" }
          ],
          why: "<i>Vīrēs</i> is feminine, plural, and the object here. A describing word keeps its own endings: <b>magnās</b> vīrēs, as in <i>magnās portās</i>." }
      ]
    },
    /* ============================ FILE 5 ============================ */
    {
      id: "c14-means", n: 5, title: "With What? The Tool",
      blurb: "The tool stands alone in the ablative.",
      briefing: [
        { mood: "wave",
          say: "“The boy sees the clouds with his eyes.” The eyes are his <b>tool</b>." },
        { mood: "point",
          say: "Latin puts the tool in the ablative, alone: <i>Puer oculīs nūbēs videt.</i> No preposition." },
        { mood: "think", show: "recap",
          say: "English says “with” or “by”; Latin lets the ending say it: <i>verbīs</i>, “with words, by words”." },
        { mood: "point",
          say: "Ask “with what?” This job is the <b>ablative of means</b>." },
        { mood: "search",
          say: "Find the tools, and mind the companions, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "means", text: "The tool: ablative, no preposition" },
          { k: "means", text: "oculīs, with the eyes; litterīs, by a letter; arte, by skill" },
          { k: "accomp", text: "A companion keeps cum: cum amīcō" }
        ]
      },
      questions: [
        { id: "c14-means-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy sees the clouds <u>with his eyes</u>.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), T(n("oculīs", "means", "oculus")), n("nūbēs", "acc", "nūbēs"), P(v("videt", "videō", "sees"), ".")],
          translation: "The boy sees the clouds <b>with his eyes</b>.",
          options: forms(["oculīs", "cum oculīs", "oculōs", "oculī"]), answer: "oculīs",
          whyNot: {
            "cum oculīs": "A tool takes no <i>cum</i>: <i>cum</i> is for a companion, or for how. The eyes are what he sees with.",
            "oculōs": "<i>Oculōs</i> is the object form. The object here is <i>nūbēs</i>, the clouds.",
            "oculī": "<i>Oculī</i> is the subject form, “the eyes”, or “of the eye”. <i>Puer</i> is the subject."
          },
          clues: [
            { say: "<i>Nūbēs</i> is the object.", eliminates: "oculōs" },
            { say: "A tool takes no <i>cum</i> in front.", eliminates: "cum oculīs" }
          ],
          why: "Ask “with what does he see?”: his eyes, a tool. Latin puts a tool in the ablative with no preposition: <b>oculīs</b>, “with his eyes”." },
        { id: "c14-means-2", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Verba", "acc", "verbum"), n("magistrī", "gen", "magister"), T(n("auribus", "means", "auris")), P(v("audīmus", "audiō", "we hear"), ".")],
          translation: "We hear the teacher’s words <b>with our ears</b>.",
          options: cases(["abl", "dat", "acc", "gen"]), answer: "abl",
          whyNot: {
            dat: "<i>Auribus</i> can be the dative, but nothing is given to the ears: they are the tool we hear with.",
            acc: "The accusative is <i>aurēs</i>. The object here is <i>Verba</i>.",
            gen: "The genitive is <i>aurium</i>, “of the ears”. Here <i>magistrī</i> is the genitive."
          },
          clues: [
            { say: "<i>Verba</i> is the object.", eliminates: "acc" },
            { say: "Nothing is given to the ears.", eliminates: "dat" }
          ],
          why: "<i>Auribus</i> is the dative or ablative. The ears are the tool we hear with: the <b>ablative</b>, with no preposition." },
        { id: "c14-means-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The consul warns the king <u>by a letter</u>.”" + GAP_PROMPT,
          words: [n("Cōnsul", "nom", "cōnsul"), n("rēgem", "acc", "rēx"), T(n("litterīs", "means", "litterae")), P(v("monet", "moneō", "warns"), ".")],
          translation: "The consul warns the king <b>by a letter</b>.",
          options: forms(["litterīs", "cum litterīs", "litterās", "litterae"]), answer: "litterīs",
          whyNot: {
            "cum litterīs": "A tool takes no <i>cum</i>. The letter is what he warns with, not a companion.",
            "litterās": "<i>Litterās</i> is the object form. The object here is <i>rēgem</i>, the king.",
            "litterae": "<i>Litterae</i> is the subject form, “a letter”. <i>Cōnsul</i> is the subject here."
          },
          clues: [
            { say: "<i>Rēgem</i> is the object.", eliminates: "litterās" },
            { say: "A tool takes no <i>cum</i>.", eliminates: "cum litterīs" }
          ],
          why: "Ask “by what does he warn?”: a letter, his tool. A tool stands in the ablative with no preposition: <b>litterīs</b>, “by a letter”." },
        { id: "c14-means-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The tyrant holds the citizens <u>by fear</u>.”" + GAP_PROMPT,
          words: [n("Tyrannus", "nom", "tyrannus"), n("cīvēs", "acc", "cīvis"), T(n("timōre", "means", "timor")), P(v("tenet", "teneō", "holds"), ".")],
          translation: "The tyrant holds the citizens <b>by fear</b>.",
          options: forms(["timōre", "cum timōre", "timōrem", "timor"]), answer: "timōre",
          whyNot: {
            "cum timōre": "<i>Cum timōre</i> tells how someone acts: afraid. Here fear is the tyrant’s tool, and a tool takes no <i>cum</i>.",
            "timōrem": "<i>Timōrem</i> is the object form. The object here is <i>cīvēs</i>.",
            "timor": "<i>Timor</i> is the subject form. <i>Tyrannus</i> is the subject."
          },
          clues: [
            { say: "<i>Cīvēs</i> is the object.", eliminates: "timōrem" },
            { say: "<i>Tyrannus</i> is the subject.", eliminates: "timor" }
          ],
          why: "Ask “by what does he hold them?”: by fear. A tool may be a feeling, and it stands in the ablative with no preposition: <b>timōre</b>." },
        { id: "c14-means-5", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Magister", "nom", "magister"), n("puerōs", "acc", "puer"), T(n("librīs", "means", "liber")), P(v("docet", "doceō", "teaches"), ".")],
          translation: "The teacher teaches the boys <b>with books</b>.",
          options: opts(["means", "accomp", "manner", "dat"]), answer: "means",
          whyNot: {
            accomp: "Accompaniment needs <i>cum</i> and a person. Books are not companions, and no <i>cum</i> stands here.",
            manner: "Manner tells how: <i>cum</i>, or an adjective, beside a word like care. Here there is neither.",
            dat: "<b>-īs</b> can be dative, “to the books”, but nothing is given to the books. They are what he teaches with."
          },
          clues: [
            { say: "Is anything given to the books? No.", eliminates: "dat" },
            { say: "No <i>cum</i>, and books are not people.", eliminates: "accomp" }
          ],
          why: "Ask “with what does he teach?”: books, things he uses, and no <i>cum</i> stands here. A <b>tool</b> in the ablative is the <b>ablative of means</b>." },
        { id: "c14-means-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The farmer saves the fields <u>with water</u>.”" + GAP_PROMPT,
          words: [n("Agricola", "nom", "agricola"), n("agrōs", "acc", "ager"), T(n("aquā", "means", "aqua")), P(v("servat", "servō", "saves"), ".")],
          translation: "The farmer saves the fields <b>with water</b>.",
          options: forms(["aquā", "aquam", "aquae", "aquās"]), answer: "aquā",
          whyNot: {
            "aquam": "<i>Aquam</i> is the object form. The object here is <i>agrōs</i>, the fields.",
            "aquae": "<i>Aquae</i> is “of the water” or “to the water”, or a plural subject. The English says “with water”.",
            "aquās": "<i>Aquās</i> is the plural’s object form. The object here is <i>agrōs</i>."
          },
          clues: [
            { say: "<i>Agrōs</i> is the object.", eliminates: "aquam" },
            { say: "“With water”: not “of” or “to”.", eliminates: "aquae" }
          ],
          why: "Ask “with what?”: water, his tool. A tool stands in the ablative with no preposition. A first declension ablative singular has a long <b>-ā</b>: <b>aquā</b>." },
        { id: "c14-means-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The farmer comes <u>with his son</u>.”" + GAP_PROMPT,
          words: [n("Agricola", "nom", "agricola"), T(n("cum fīliō", "accomp", "fīlius")), P(v("venit", "veniō", "comes"), ".")],
          translation: "The farmer comes <b>with his son</b>.",
          options: forms(["cum fīliō", "fīliō", "fīlium", "fīliī"]), answer: "cum fīliō",
          whyNot: {
            "fīliō": "Alone, <i>fīliō</i> is the dative, “for his son”, or a bare ablative, for a tool. A companion needs <i>cum</i>.",
            "fīlium": "<i>Fīlium</i> is the object form. <i>Venit</i>, “comes”, has no object.",
            "fīliī": "<i>Fīliī</i> is “of the son”, or “the sons” as the subject. The English says “with his son”."
          },
          clues: [
            { say: "<i>Venit</i> takes no object.", eliminates: "fīlium" },
            { say: "A son who comes along is a companion: he needs <i>cum</i>.", eliminates: "fīliō" }
          ],
          why: "The son goes along with the farmer: a companion. A companion takes <i>cum</i> + the ablative: <b>cum fīliō</b>." },
        { id: "c14-means-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The poet changes minds <u>with words</u>.”" + GAP_PROMPT,
          words: [n("Poēta", "nom", "poēta"), n("animōs", "acc", "animus", { g: "mind" }), T(n("verbīs", "means", "verbum")), P(v("mūtat", "mūtō", "changes"), ".")],
          translation: "The poet changes minds <b>with words</b>.",
          options: forms(["verbīs", "verba", "verbōrum", "verbum"]), answer: "verbīs",
          whyNot: {
            "verba": "<i>Verba</i> is the subject or object form. <i>Poēta</i> is the subject, and <i>animōs</i> the object.",
            "verbōrum": "<i>Verbōrum</i> is “of words”. The English says “with words”: the tool.",
            "verbum": "<i>Verbum</i> is ONE word, as subject or object. The English says “words”, and <i>animōs</i> is the object."
          },
          clues: [
            { say: "<i>Animōs</i> is the object.", eliminates: "verba" },
            { say: "More than one word.", eliminates: "verbum" }
          ],
          why: "Ask “with what?”: words, his tool. A tool stands in the ablative with no preposition. <i>Verbum</i> is of the second declension: <b>verbīs</b>." },
        { id: "c14-means-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The daughter dines <u>with her sister</u>.”" + GAP_PROMPT,
          words: [n("Fīlia", "nom", "fīlia"), T(n("cum sorōre", "accomp", "soror")), P(v("cēnat", "cēnō", "dines"), ".")],
          translation: "The daughter dines <b>with her sister</b>.",
          options: forms(["cum sorōre", "sorōre", "sorōrem", "sorōrī"]), answer: "cum sorōre",
          whyNot: {
            "sorōre": "A sister who dines along is a companion: she needs <i>cum</i>. Alone, <i>sorōre</i> would read as a tool.",
            "sorōrem": "<i>Sorōrem</i> is the object form. <i>Cēnat</i>, “dines”, has no object.",
            "sorōrī": "<i>Sorōrī</i> is the dative, “to her sister” or “for her sister”. The English says “with her sister”."
          },
          clues: [
            { say: "<i>Cēnat</i> takes no object.", eliminates: "sorōrem" },
            { say: "“With”, not “to” or “for”.", eliminates: "sorōrī" }
          ],
          why: "The sister is a companion: a person who dines along. A companion takes <i>cum</i> + the ablative: <b>cum sorōre</b>." },
        { id: "c14-means-10", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Medicus", "nom", "medicus"), n("morbum", "acc", "morbus"), T(n("arte", "means", "ars")), P(v("vincit", "vincō", "conquers"), ".")],
          translation: "The doctor conquers the sickness <b>by skill</b>.",
          options: cases(["abl", "acc", "dat", "nom"]), answer: "abl",
          whyNot: {
            acc: "The accusative is <i>artem</i>. The object here is <i>morbum</i>.",
            dat: "The dative would be <i>artī</i>, “to skill”. <i>Arte</i> ends in <b>-e</b>, and nothing is given to the skill.",
            nom: "The nominative is <i>ars</i>. The subject here is <i>Medicus</i>."
          },
          clues: [
            { say: "<i>Morbum</i> is the object.", eliminates: "acc" },
            { say: "<i>Medicus</i> is the subject.", eliminates: "nom" }
          ],
          why: "Read the ending: <i>arte</i> has <b>-e</b>, the ablative of <i>ars</i>. Skill is the doctor’s tool, with no preposition: the <b>ablative</b> of means." },
        { id: "c14-means-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The citizens call him by a new <u>name</u>.”" + GAP_PROMPT,
          words: [n("Cīvēs", "nom", "cīvis"), pr("eum", "acc", "is", "him"), A(n("novō", "abl", "novus"), "nōmine"), T(n("nōmine", "means", "nōmen")), P(v("appellant", "appellō", "call (by a name)"), ".")],
          translation: "The citizens call him by a new <b>name</b>.",
          options: forms(["nōmine", "nōmen", "nōminis", "nōminī"]), answer: "nōmine",
          whyNot: {
            "nōmen": "<i>Nōmen</i> is the subject or object form. <i>Novō</i> beside it is dative or ablative, and <i>eum</i> is the object.",
            "nōminis": "<i>Nōminis</i> is “of a name”. The English says “by a new name”.",
            "nōminī": "<i>Nōminī</i> is the dative, “to a name”. Nothing is given to the name: it is the tool."
          },
          clues: [
            { say: "“By a name”: not “of”.", eliminates: "nōminis" },
            { say: "<i>Novō</i> is no subject or object form.", eliminates: "nōmen" }
          ],
          why: "The name is the tool they call him by: the ablative, with no preposition. <b>Nōmine</b> ends in <b>-e</b>, and <i>novō</i> agrees." },
        { id: "c14-means-12", type: "choice", shuffle: true,
          prompt: "<i>Rēx amīcōs dōnīs tenet.</i> What does <i>dōnīs</i>, “with gifts”, tell?",
          options: meanings([["means", "The tool: with what he holds them"], ["accomp", "A companion: with whom"], ["gen", "The owner: whose friends"], ["dat", "The receiver: to the gifts"]]), answer: "means",
          whyNot: {
            accomp: "A companion needs <i>cum</i> and a person. Gifts are things, and no <i>cum</i> stands here.",
            gen: "“Whose friends” would be a genitive, as in <i>amīcōs rēgis</i>. <i>Dōnīs</i> ends in <b>-īs</b>, no genitive.",
            dat: "<b>-īs</b> can be the dative, but nothing is given to the gifts: they are what he holds his friends with."
          },
          clues: [
            { say: "No <i>cum</i>, and gifts are not people.", eliminates: "accomp" },
            { say: "Nothing is given to the gifts.", eliminates: "dat" }
          ],
          why: "<i>Dōnīs</i> is the ablative with no preposition, and gifts are things. A thing used to do the action is the <b>tool</b>, the ablative of means." }
      ]
    },
    /* ============================ FILE 6 ============================ */
    {
      id: "c14-cum", n: 6, title: "With Whom? And How? cum",
      blurb: "A companion and a way of doing it: both take cum.",
      briefing: [
        { mood: "wave",
          say: "A companion takes <i>cum</i>: <i>cum</i> + a person. <i>Puella cum patre venit</i>, “The girl comes with her father.”" },
        { mood: "point",
          say: "How a thing is done takes <i>cum</i> too: <i>cum cūrā</i>, “with care”." },
        { mood: "think", show: "recap",
          say: "Beside an adjective, <i>cum</i> may drop out or stand in the middle: <i>magnā cūrā</i>, <i>magnā cum cūrā</i>, “with great care”." },
        { mood: "point",
          say: "So: a tool, no <i>cum</i>; a companion, <i>cum</i> + a person; how, <i>cum</i> + a word like care." },
        { mood: "search",
          say: "With whom, and how? Let’s find out, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "accomp", text: "cum patre: with whom (accompaniment)" },
          { k: "manner", text: "cum cūrā, magnā cūrā: how (manner)" },
          { k: "means", text: "oculīs: with what (means)" }
        ]
      },
      questions: [
        { id: "c14-cum-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl comes <u>with her father</u>.”" + GAP_PROMPT,
          words: [n("Puella", "nom", "puella"), T(n("cum patre", "accomp", "pater")), P(v("venit", "veniō", "comes"), ".")],
          translation: "The girl comes <b>with her father</b>.",
          options: forms(["cum patre", "patre", "patrem", "patrī"]), answer: "cum patre",
          whyNot: {
            "patre": "A father who comes along is a companion: he needs <i>cum</i>. Alone, <i>patre</i> would read as a tool.",
            "patrem": "<i>Patrem</i> is the object form. <i>Venit</i>, “comes”, has no object.",
            "patrī": "<i>Patrī</i> is the dative, “to her father” or “for her father”. The English says “with her father”."
          },
          clues: [
            { say: "<i>Venit</i> takes no object.", eliminates: "patrem" },
            { say: "A companion needs <i>cum</i>.", eliminates: "patre" }
          ],
          why: "The father goes along with the girl: a companion. A companion takes <i>cum</i> + the ablative: <b>cum patre</b>." },
        { id: "c14-cum-2", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Medicus", "nom", "medicus"), CUM(), T(n("amīcō", "accomp", "amīcus")), P(v("vīvit", "vīvō", "lives"), ".")],
          translation: "The doctor lives <b>with his friend</b>.",
          options: cases(["abl", "dat", "acc", "nom"]), answer: "abl",
          whyNot: {
            dat: "<i>Amīcō</i> can be the dative, but after <i>cum</i> it is the ablative.",
            acc: "The accusative is <i>amīcum</i>. Here <i>cum</i> takes the ablative, and <i>vīvit</i> has no object.",
            nom: "The nominative is <i>amīcus</i>. The subject here is <i>Medicus</i>."
          },
          clues: [
            { say: "<i>Medicus</i> is the subject.", eliminates: "nom" },
            { say: "After <i>cum</i>, <b>-ō</b> is not the dative.", eliminates: "dat" }
          ],
          why: "Here <i>cum</i> takes the ablative: <b>cum amīcō</b>, “with his friend”. A friend who lives along is a companion." },
        { id: "c14-cum-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The doctor writes the letter <u>with care</u>.”" + GAP_PROMPT,
          words: [n("Medicus", "nom", "medicus"), n("litterās", "acc", "litterae"), T(n("cum cūrā", "manner", "cūra")), P(v("scrībit", "scrībō", "writes"), ".")],
          translation: "The doctor writes the letter <b>with care</b>.",
          options: forms(["cum cūrā", "cūrā", "cūram", "cūrae"]), answer: "cum cūrā",
          whyNot: {
            "cūrā": "With no adjective beside it, a manner word keeps <i>cum</i>. Alone, <i>cūrā</i> would read as a tool.",
            "cūram": "<i>Cūram</i> is the object form. The object here is <i>litterās</i>.",
            "cūrae": "<i>Cūrae</i> is “of care” or “to care”, or a plural subject. The English says “with care”."
          },
          clues: [
            { say: "<i>Litterās</i> is the object.", eliminates: "cūram" },
            { say: "No adjective stands beside it, so <i>cum</i> stays.", eliminates: "cūrā" }
          ],
          why: "Care tells how he writes: manner. With no adjective, manner takes <i>cum</i> + the ablative: <b>cum cūrā</b>." },
        { id: "c14-cum-4", type: "choice", shuffle: true,
          prompt: "<i>Agricola magnā cūrā agrōs servat.</i> What does <i>magnā cūrā</i> tell?",
          options: meanings([["manner", "How he does it"], ["accomp", "With whom he does it"], ["means", "With what tool he does it"], ["gen", "Whose fields they are"]]), answer: "manner",
          whyNot: {
            accomp: "A companion is a person, with <i>cum</i>. Care is not a person.",
            means: "A tool is what he uses, like water. Care tells how he guards them; beside <i>magnā</i>, manner may drop <i>cum</i>.",
            gen: "“Whose fields” would be a genitive, like <i>agricolae</i>. <i>Magnā cūrā</i> ends in a long <b>-ā</b>: the ablative."
          },
          clues: [
            { say: "Care is not a person.", eliminates: "accomp" },
            { say: "A long <b>-ā</b> is no genitive.", eliminates: "gen" }
          ],
          why: "Care tells <b>how</b> he guards them: manner. Beside the adjective <i>magnā</i>, <i>cum</i> may drop out: <i>magnā cūrā</i>, “with great care”." },
        { id: "c14-cum-5", type: "choice", shuffle: true,
          prompt: "<i>Magnā cum cūrā</i>, “with great care”. Which of these says the same?",
          options: forms(["magnā cūrā", "magnam cūram", "magnae cūrae", "cum cūrā"]), answer: "magnā cūrā",
          whyNot: {
            "magnam cūram": "<i>Magnam cūram</i> is the object form: “great care” as the object. Manner is in the ablative.",
            "magnae cūrae": "<i>Magnae cūrae</i> is “of great care”, “to great care”, or a plural subject. Manner is in the ablative.",
            "cum cūrā": "<i>Cum cūrā</i> is “with care”: the adjective, “great”, is gone."
          },
          clues: [
            { say: "Manner stands in the ablative, not the object form.", eliminates: "magnam cūram" },
            { say: "“Great” must stay.", eliminates: "cum cūrā" }
          ],
          why: "Beside an adjective, <i>cum</i> may drop out of manner: <b>magnā cūrā</b> says the same as <i>magnā cum cūrā</i>, “with great care”." },
        { id: "c14-cum-6", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Puer", "nom", "puer"), CUM(), T(n("amīcīs", "accomp", "amīcus")), P(v("currit", "currō", "runs"), ".")],
          translation: "The boy runs <b>with his friends</b>.",
          options: opts(["accomp", "means", "manner", "nom"]), answer: "accomp",
          whyNot: {
            means: "Means is a <b>tool</b>, with no preposition. Here <i>cum</i> stands in front, and friends are not tools.",
            manner: "Manner is a way of doing it, like care. Friends are people, not a way of running.",
            nom: "The nominative is the subject: here <i>Puer</i>. <i>Amīcīs</i>, after <i>cum</i>, is ablative."
          },
          clues: [
            { say: "<i>Puer</i> is the subject.", eliminates: "nom" },
            { say: "There is a <b>cum</b>: means never has one.", eliminates: "means" }
          ],
          why: "Read the word after <i>cum</i>: friends, people. <i>Cum</i> + a person who goes along is the <b>ablative of accompaniment</b>." },
        { id: "c14-cum-7", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Cīvis", "nom", "cīvis"), CUM(), T(n("virtūte", "manner", "virtūs")), n("urbem", "acc", "urbs"), P(v("servat", "servō", "guards"), ".")],
          translation: "The citizen guards the city <b>with courage</b>.",
          options: opts(["manner", "accomp", "means", "acc"]), answer: "manner",
          whyNot: {
            accomp: "Accompaniment needs a <b>person</b> after <i>cum</i>. Courage is not a person.",
            means: "Means is a <b>tool</b>, with no preposition. Here <i>cum</i> stands before <i>virtūte</i>.",
            acc: "The accusative is the direct object: here <i>urbem</i>. <i>Virtūte</i>, after <i>cum</i>, is ablative."
          },
          clues: [
            { say: "<i>Urbem</i> is the object.", eliminates: "acc" },
            { say: "Courage is not a person.", eliminates: "accomp" }
          ],
          why: "Courage tells <b>how</b> he guards the city. <i>Cum</i> + a word like courage or care is the <b>ablative of manner</b>." },
        { id: "c14-cum-8", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Magister", "nom", "magister"), n("puerum", "acc", "puer"), T(n("verbīs", "means", "verbum")), P(v("monet", "moneō", "warns"), ".")],
          translation: "The teacher warns the boy <b>with words</b>.",
          options: opts(["means", "accomp", "manner", "dat"]), answer: "means",
          whyNot: {
            accomp: "Accompaniment needs <i>cum</i> and a person. There is no <i>cum</i>, and words are not people.",
            manner: "Manner needs <i>cum</i>, or an adjective beside it. Here there is neither: words are what he warns with.",
            dat: "<b>-īs</b> can be the dative, but nothing is given to the words. They are what he warns with."
          },
          clues: [
            { say: "Nothing is given to the words.", eliminates: "dat" },
            { say: "There is no <b>cum</b> here.", eliminates: "accomp" }
          ],
          why: "No preposition stands before <i>verbīs</i>, and words are things he uses. A <b>tool</b> in the ablative is the <b>ablative of means</b>." },
        { id: "c14-cum-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailor warns his friends <u>with a signal</u>.”" + GAP_PROMPT,
          words: [n("Nauta", "nom", "nauta"), n("amīcōs", "acc", "amīcus"), T(n("signō", "means", "signum")), P(v("monet", "moneō", "warns"), ".")],
          translation: "The sailor warns his friends <b>with a signal</b>.",
          options: forms(["signō", "cum signō", "signum", "signī"]), answer: "signō",
          whyNot: {
            "cum signō": "A tool takes no <i>cum</i>. The signal is what he warns with: the tool here.",
            "signum": "<i>Signum</i> is the subject or object form. <i>Nauta</i> is the subject, and <i>amīcōs</i> the object.",
            "signī": "<i>Signī</i> is “of the signal”, or a plural subject. The English says “with a signal”."
          },
          clues: [
            { say: "<i>Amīcōs</i> is the object.", eliminates: "signum" },
            { say: "“With a signal”: not “of”.", eliminates: "signī" }
          ],
          why: "Ask “with what does he warn them?”: a signal, his tool. A tool stands in the ablative with no preposition and no <i>cum</i>: <b>signō</b>." },
        { id: "c14-cum-10", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Puerī", "nom", "puer"), n("magistrum", "acc", "magister"), CUM(), T(n("studiō", "manner", "studium")), P(v("audiunt", "audiō", "listen to"), ".")],
          translation: "The boys listen to the teacher <b>with eagerness</b>.",
          options: cases(["abl", "dat", "acc", "nom"]), answer: "abl",
          whyNot: {
            dat: "<i>Studiō</i> can be the dative, but here <i>cum</i> takes the ablative.",
            acc: "The accusative is <i>studium</i>. The object here is <i>magistrum</i>.",
            nom: "The nominative is <i>studium</i> too. The subject here is <i>Puerī</i>."
          },
          clues: [
            { say: "<i>Magistrum</i> is the object.", eliminates: "acc" },
            { say: "After <i>cum</i>, <b>-ō</b> is not the dative.", eliminates: "dat" }
          ],
          why: "Here <i>cum</i> takes the ablative: <b>cum studiō</b>, “with eagerness”. It tells how they listen: manner." },
        { id: "c14-cum-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The queen comes <u>with many friends</u>.”" + GAP_PROMPT,
          words: [n("Rēgīna", "nom", "rēgīna"), T(n("cum multīs amīcīs", "accomp", "amīcus")), P(v("venit", "veniō", "comes"), ".")],
          translation: "The queen comes <b>with many friends</b>.",
          options: forms(["cum multīs amīcīs", "multīs amīcīs", "multōs amīcōs", "multī amīcī"]), answer: "cum multīs amīcīs",
          whyNot: {
            "multīs amīcīs": "A companion keeps <i>cum</i>. Without it, <i>multīs amīcīs</i> reads “for many friends”, or as a tool.",
            "multōs amīcōs": "<i>Multōs amīcōs</i> is the object form. <i>Venit</i>, “comes”, has no object.",
            "multī amīcī": "<i>Multī amīcī</i> is the subject form, “many friends”. The queen is the subject."
          },
          clues: [
            { say: "<i>Venit</i> takes no object.", eliminates: "multōs amīcōs" },
            { say: "<i>Rēgīna</i> is the subject.", eliminates: "multī amīcī" }
          ],
          why: "Friends who come along are companions. A companion keeps <i>cum</i>, even beside an adjective: <b>cum multīs amīcīs</b>." },
        { id: "c14-cum-12", type: "choice", shuffle: true,
          prompt: "Which word can say “with …” alone, with no <i>cum</i>?",
          options: forms(["oculīs", "patre", "fīliō", "cīvibus"]), answer: "oculīs",
          whyNot: {
            "patre": "<i>Patre</i> is the ablative of <i>pater</i>, a person. A person who goes along is a companion and keeps <i>cum</i>.",
            "fīliō": "<i>Fīliō</i> is “to the son”, or the ablative, as in <i>cum fīliō</i>: a son who goes along keeps <i>cum</i>.",
            "cīvibus": "<i>Cīvibus</i> is dative or ablative. “To the citizens” has no “with”; “with the citizens” is <i>cum cīvibus</i>."
          },
          clues: [
            { say: "A companion keeps <i>cum</i>.", eliminates: "patre" },
            { say: "A son who goes along keeps <i>cum</i>.", eliminates: "fīliō" }
          ],
          why: "Ask: a thing or a person? A thing used as a tool stands alone in the ablative: <b>oculīs</b>, “with the eyes”. A companion keeps <i>cum</i>." }
      ]
    },
    /* ============================ FILE 7 ============================ */
    {
      id: "c14-words", n: 7, title: "Away From, Across, New Words",
      blurb: "ā and ab, trāns, and the chapter’s words.",
      briefing: [
        { mood: "wave",
          say: "<i>Ā</i> and <i>ab</i> mean “away from”, and the ablative follows: <i>ab urbe</i>, “away from the city”." },
        { mood: "point",
          say: "Before a vowel or h it is always <i>ab</i>: <i>ab agrō</i>. Before a consonant, mostly <i>ā</i>: <i>ā portā</i>." },
        { mood: "think", show: "recap",
          say: "<i>Trāns</i>, “across”, takes the accusative: <i>trāns mare</i>." },
        { mood: "point",
          say: "Five verbs: <i>appellō</i>, “name, call by a name”; <i>currō</i>, “run”: <i>cucurrī</i>; <i>mūtō</i>, “change”; <i>teneō</i>, “hold”: <i>tenuī</i>; <i>vītō</i>, “avoid”." },
        { mood: "search",
          say: "Let’s try the new words, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "abl", text: "ā portā, ab urbe: away from (+ ablative)" },
          { k: "acc", text: "trāns mare: across (+ accusative)" },
          { k: "verb", text: "cucurrī, I ran; tenuī, I held" }
        ]
      },
      questions: [
        { id: "c14-words-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy runs <u>away from</u> his friend.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), T(AB("ab")), AFTER(n("amīcō", "abl", "amīcus"), "ab"), P(v("currit", "currō", "runs"), ".")],
          translation: "The boy runs <b>away from</b> his friend.",
          options: forms(["ab", "ā", "ad", "trāns"]), answer: "ab",
          whyNot: {
            "ā": "<i>Ā</i> means “away from” too, but only before a consonant: <i>ā portā</i>. <i>Amīcō</i> begins with a vowel, so <i>ab</i>.",
            "ad": "<i>Ad</i> is “to, toward”, and it takes the accusative, <i>amīcum</i>. He runs away from his friend.",
            "trāns": "<i>Trāns</i> is “across”, and it takes the accusative, <i>amīcum</i>. <i>Amīcō</i> is not that form."
          },
          clues: [
            { say: "<i>Amīcō</i> begins with a vowel.", eliminates: "ā" },
            { say: "He runs away, not toward his friend.", eliminates: "ad" }
          ],
          why: "“Away from” is <i>ā</i> or <i>ab</i> + the ablative. Look at the next word’s first letter: before a vowel or h it is always <b>ab</b>: <i>ab amīcō</i>." },
        { id: "c14-words-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The girls come <u>away from</u> the gate.”" + GAP_PROMPT,
          words: [n("Puellae", "nom", "puella"), T(AB("ā")), AFTER(n("portā", "abl", "porta"), "ā"), P(v("veniunt", "veniō", "come"), ".")],
          translation: "The girls come <b>away from</b> the gate.",
          options: forms(["ā", "ad", "trāns", "sine"]), answer: "ā",
          whyNot: {
            "ad": "<i>Ad</i> is “to, toward”, and it takes the accusative, <i>portam</i>. They come away from the gate.",
            "trāns": "<i>Trāns</i> is “across”, with the accusative, <i>portam</i>. <i>Portā</i> is ablative.",
            "sine": "<i>Sine</i> is “without”, and it takes the ablative too. But the English says “away from”, not “without”."
          },
          clues: [
            { say: "They come away from the gate, not toward it.", eliminates: "ad" },
            { say: "“Without” would be <i>sine</i>.", eliminates: "sine" }
          ],
          why: "“Away from” is <i>ā</i> or <i>ab</i> + the ablative. Look at the next word’s first letter: before a consonant, like the p of <i>portā</i>, mostly <b>ā</b>." },
        { id: "c14-words-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The citizens flee away from <u>the city</u>.”" + GAP_PROMPT,
          words: [n("Cīvēs", "nom", "cīvis"), AB("ab"), T(AFTER(n("urbe", "abl", "urbs"), "ab")), P(v("fugiunt", "fugiō", "flee"), ".")],
          translation: "The citizens flee away from <b>the city</b>.",
          options: forms(["urbe", "urbem", "urbī", "urbis"]), answer: "urbe",
          whyNot: {
            "urbem": "<i>Urbem</i> is the object form. <i>Ab</i> takes the ablative: <i>ab urbe</i>.",
            "urbī": "<i>Urbī</i> is the dative, “to the city”. After <i>ab</i> comes the ablative, and <i>urbs</i> keeps <b>-e</b> there.",
            "urbis": "<i>Urbis</i> is “of the city”. After <i>ab</i> comes the ablative."
          },
          clues: [
            { say: "<i>Ab</i> takes the ablative, not the object form.", eliminates: "urbem" },
            { say: "Not “of the city”.", eliminates: "urbis" }
          ],
          why: "After <i>ab</i>, “away from”, put the ablative. <i>Urbs</i> is an i-stem, but not a neuter: like <i>rēx</i>, it keeps <b>-e</b> there: <b>ab urbe</b>." },
        { id: "c14-words-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailors flee across <u>the sea</u>.”" + GAP_PROMPT,
          words: [n("Nautae", "nom", "nauta"), TRANS(), T(AFTER(n("mare", "acc", "mare"), "trāns")), P(v("fugiunt", "fugiō", "flee"), ".")],
          translation: "The sailors flee across <b>the sea</b>.",
          options: forms(["mare", "marī", "maris", "maria"]), answer: "mare",
          whyNot: {
            "marī": "<i>Marī</i> is the dative or ablative: “to the sea”, or “from the sea” after <i>ā</i>. <i>Trāns</i> takes the accusative.",
            "maris": "<i>Maris</i> is “of the sea”. <i>Trāns</i> takes the accusative.",
            "maria": "<i>Maria</i> is “the seas”: plural. The English says “the sea”, one."
          },
          clues: [
            { say: "<i>Trāns</i> takes the accusative.", eliminates: "marī" },
            { say: "One sea.", eliminates: "maria" }
          ],
          why: "<i>Trāns</i>, “across”, takes the accusative. A neuter’s object form is like its subject form: <b>trāns mare</b>." },
        { id: "c14-words-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy runs <u>across</u> the field.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), T(TRANS()), AFTER(n("agrum", "acc", "ager"), "trāns"), P(v("currit", "currō", "runs"), ".")],
          translation: "The boy runs <b>across</b> the field.",
          options: forms(["trāns", "ab", "sine", "cum"]), answer: "trāns",
          whyNot: {
            "ab": "<i>Ab</i> is “away from”, and it takes the ablative. <i>Agrum</i> is accusative.",
            "sine": "<i>Sine</i> is “without”, with the ablative. <i>Agrum</i> is accusative.",
            "cum": "<i>Cum</i> is “with”, with the ablative. <i>Agrum</i> is accusative, and he runs across it."
          },
          clues: [
            { say: "<i>Agrum</i> is accusative.", eliminates: "ab" },
            { say: "“Across”, not “with”.", eliminates: "cum" }
          ],
          why: "Read the case of the next word: <i>agrum</i> is accusative. Of these four, only <i>trāns</i>, “across”, takes the accusative: <b>trāns agrum</b>." },
        { id: "c14-words-6", type: "choice", shuffle: true,
          prompt: "Which word means “crowd”?",
          options: forms(["turba", "nūbēs", "urbs", "aqua"]), answer: "turba",
          whyNot: {
            "nūbēs": "<i>Nūbēs, nūbis</i> is “cloud”. A crowd is many people together: <i>turba</i>.",
            "urbs": "<i>Urbs, urbis</i> is “city”: a place, not the people in it. A crowd is many people together: <i>turba</i>.",
            "aqua": "<i>Aqua</i> is “water”. A crowd is many people together: <i>turba</i>."
          },
          clues: [
            { say: "<i>Nūbēs</i> is “cloud”.", eliminates: "nūbēs" },
            { say: "<i>Aqua</i> is “water”.", eliminates: "aqua" }
          ],
          why: "<i>Turba, turbae</i> is a <b>crowd</b>: many people together. Think of “disturb”: a crowd stirs things up. It goes like <i>porta</i>." },
        { id: "c14-words-7", type: "choice", shuffle: true,
          prompt: "Which word means “mouth” or “face”?",
          options: forms(["ōs, ōris", "auris, auris", "oculus, oculī", "hōra, hōrae"]), answer: "ōs, ōris",
          whyNot: {
            "auris, auris": "<i>Auris, auris</i> is “ear”: what you hear with. <i>Ōs</i> is what you speak with.",
            "oculus, oculī": "<i>Oculus, oculī</i> is “eye”: what you see with. <i>Ōs</i> is what you speak with.",
            "hōra, hōrae": "<i>Hōra, hōrae</i> is “hour”, with an h. <i>Ōs</i> is what you speak with."
          },
          clues: [
            { say: "<i>Auris</i> is “ear”.", eliminates: "auris, auris" },
            { say: "<i>Oculus</i> is “eye”.", eliminates: "oculus, oculī" }
          ],
          why: "<i>Ōs, ōris</i>, n., is the <b>mouth</b>, and so the <b>face</b>: think of “oral”, said by mouth. Do not mix it up with <i>auris</i>, “ear”." },
        { id: "c14-words-8", type: "choice", shuffle: true,
          prompt: "Which word means “right” or “law”?",
          options: forms(["iūs, iūris", "ars, artis", "pars, partis", "vīs, vīs"]), answer: "iūs, iūris",
          whyNot: {
            "ars, artis": "<i>Ars, artis</i> is “art, skill”. A right or a law is <i>iūs, iūris</i>.",
            "pars, partis": "<i>Pars, partis</i> is “part”. A right or a law is <i>iūs, iūris</i>.",
            "vīs, vīs": "<i>Vīs</i> is “force, power”. A right or a law is <i>iūs, iūris</i>."
          },
          clues: [
            { say: "<i>Pars</i> is “part”.", eliminates: "pars, partis" },
            { say: "<i>Vīs</i> is “force”.", eliminates: "vīs, vīs" }
          ],
          why: "<i>Iūs, iūris</i>, n., is a <b>right</b> or a <b>law</b>: think of “jury” and “justice”. <i>Iūra cīvium</i> are the rights of the citizens." },
        { id: "c14-words-9", type: "choice", shuffle: true,
          prompt: "Which word means “death”?",
          options: forms(["mors, mortis", "mora, morae", "mōs, mōris", "pars, partis"]), answer: "mors, mortis",
          whyNot: {
            "mora, morae": "<i>Mora, morae</i> is “delay”. It looks like <i>mors</i>, but it is another word.",
            "mōs, mōris": "<i>Mōs, mōris</i> is “habit”, with a long ō and no <b>t</b>. <i>Mors, mortis</i> has <b>rt</b>.",
            "pars, partis": "<i>Pars, partis</i> is “part”. It goes like <i>mors, mortis</i>, but its meaning differs."
          },
          clues: [
            { say: "<i>Mora</i> is “delay”.", eliminates: "mora, morae" },
            { say: "<i>Mōs</i> is “habit”.", eliminates: "mōs, mōris" }
          ],
          why: "<i>Mors, mortis</i>, f., is <b>death</b>: think of “mortal”. Like <i>pars</i>, it is an i-stem: one syllable, and two consonants before the -is." },
        { id: "c14-words-10", type: "choice", shuffle: true,
          prompt: "What does <i>vītat</i> mean?",
          options: meanings([["pres.3s", "he / she / it avoids"], ["pres.3s/vivo", "he / she / it lives"], ["pres.3s/muto", "he / she / it changes"], ["pres.3s/voco", "he / she / it calls"]]), answer: "pres.3s",
          whyNot: {
            "pres.3s/vivo": "“He / she / it lives” is <i>vīvit</i>, with <b>-v-</b>. <i>Vītat</i> has <b>-t-</b>.",
            "pres.3s/muto": "“He / she / it changes” is <i>mūtat</i>, from <i>mūtō</i>. <i>Vītat</i> comes from another verb: <i>vītō</i>, “avoid”.",
            "pres.3s/voco": "“He / she / it calls” is <i>vocat</i>, from <i>vocō</i>. <i>Vītat</i> comes from another verb: <i>vītō</i>, “avoid”."
          },
          clues: [
            { say: "“Lives” is <i>vīvit</i>.", eliminates: "pres.3s/vivo" },
            { say: "“Changes” is <i>mūtat</i>.", eliminates: "pres.3s/muto" }
          ],
          why: "Find the verb: <i>vītō, vītāre</i>, “avoid”. Its <b>-t</b> is “he / she / it”: <b>vītat</b>, “he / she / it avoids”. Not <i>vīvit</i>, nor <i>vīta</i>, “life”." },
        { id: "c14-words-11", type: "choice", shuffle: true,
          prompt: "What does <i>mūtat</i> mean?",
          options: meanings([["pres.3s", "he / she / it changes"], ["pres.3s/moneo", "he / she / it warns"], ["pres.3s/mitto", "he / she / it sends"], ["pres.3s/teneo", "he / she / it holds"]]), answer: "pres.3s",
          whyNot: {
            "pres.3s/moneo": "“He / she / it warns” is <i>monet</i>, from <i>moneō</i>, with <b>-et</b>. <i>Mūtat</i> has <b>-at</b>: <i>mūtō</i>, “change”.",
            "pres.3s/mitto": "“He / she / it sends” is <i>mittit</i>, from <i>mittō</i>, with <b>-it</b>. <i>Mūtat</i> has <b>-at</b>: <i>mūtō</i>, “change”.",
            "pres.3s/teneo": "“He / she / it holds” is <i>tenet</i>, from <i>teneō</i>, with <b>-et</b>. <i>Mūtat</i> has <b>-at</b>: <i>mūtō</i>, “change”."
          },
          clues: [
            { say: "“Warns” is <i>monet</i>.", eliminates: "pres.3s/moneo" },
            { say: "“Holds” is <i>tenet</i>.", eliminates: "pres.3s/teneo" }
          ],
          why: "Find the verb: <i>mūtō, mūtāre</i>, “change”, as in “mutate”. Its <b>-t</b> is “he / she / it”: <b>mūtat</b>, “he / she / it changes”, like <i>laudat</i>." },
        { id: "c14-words-12", type: "choice", shuffle: true,
          prompt: "<i>Currō, currere</i>: which is its third part, “I ran”?",
          options: forms(["cucurrī", "cecidī", "cēpī", "creāvī"]), answer: "cucurrī",
          whyNot: {
            "cecidī": "<i>Cecidī</i> is “I fell”, from <i>cadō</i>. It doubles its first syllable too, but the verb here is <i>currō</i>.",
            "cēpī": "<i>Cēpī</i> is “I took”, from <i>capiō</i>. A third part of <i>currō</i> keeps its <b>-curr-</b>.",
            "creāvī": "<i>Creāvī</i> is “I created”, from <i>creō</i>: <b>-āvī</b> shows the first family. <i>Currō, currere</i> is third family."
          },
          clues: [
            { say: "<i>Cēpī</i> belongs to <i>capiō</i>.", eliminates: "cēpī" },
            { say: "<i>Cecidī</i> belongs to <i>cadō</i>.", eliminates: "cecidī" }
          ],
          why: "<i>Currō, currere,</i> <b>cucurrī</b>: the third part doubles its first syllable, as <i>dedī</i> and <i>stetī</i> do. It means “I ran”." },
        { id: "c14-words-13", type: "choice", shuffle: true,
          prompt: "<i>Teneō, tenēre</i>: which is its third part, “I held”?",
          options: forms(["tenuī", "terruī", "trāxī", "tolerāvī"]), answer: "tenuī",
          whyNot: {
            "terruī": "<i>Terruī</i> is “I frightened”, from <i>terreō</i>. It has the same <b>-uī</b>, but its stem is <b>terr-</b>, not <b>ten-</b>.",
            "trāxī": "<i>Trāxī</i> is “I dragged”, from <i>trahō</i>. The third part of <i>teneō</i> keeps its stem <b>ten-</b>.",
            "tolerāvī": "<i>Tolerāvī</i> is “I endured”, from <i>tolerō</i>: <b>-āvī</b> shows the first family. <i>Teneō</i> is second family."
          },
          clues: [
            { say: "<i>Trāxī</i> belongs to <i>trahō</i>.", eliminates: "trāxī" },
            { say: "<i>Terruī</i> belongs to <i>terreō</i>.", eliminates: "terruī" }
          ],
          why: "Keep the stem <b>ten-</b> and add <b>-uī</b>, as <i>moneō</i> gives <i>monuī</i>: <i>teneō, tenēre,</i> <b>tenuī</b>, “I held”." },
        { id: "c14-words-14", type: "choice", shuffle: true, gap: true,
          prompt: "“The citizens <u>call</u> Cicero father.”" + GAP_PROMPT,
          words: [n("Cīvēs", "nom", "cīvis"), n("Cicerōnem", "acc", "Cicerō"), n("patrem", "acc", "pater"), T(P(v("appellant", "appellō", "call (by a name)"), "."))],
          translation: "The citizens <b>call</b> Cicero father.",
          options: forms(["appellant", "appellat", "appellābant", "mūtant"]), answer: "appellant",
          whyNot: {
            "appellat": "<i>Appellat</i> has a lone <b>-t</b>: one doer, “he / she / it calls Cicero father”. <i>Cīvēs</i> is plural.",
            "appellābant": "<i>Appellābant</i> has <b>-ba-</b>: “they were calling him father”. The English says “call”, now.",
            "mūtant": "<i>Mūtant</i> has the right <b>-nt</b>, but it is “they change”. The English says “call”, with a name beside it."
          },
          clues: [
            { say: "<i>Cīvēs</i> is plural.", eliminates: "appellat" },
            { say: "<b>-ba-</b> is the imperfect sign.", eliminates: "appellābant" }
          ],
          why: "<i>Appellō</i> calls someone by a name. Find the doer, <i>cīvēs</i>: more than one, so <b>-nt</b>. The time is now: <b>appellant</b>, “they call Cicero father”." },
        { id: "c14-words-15", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Rōma", "nom", "Rōma"), T(PR(n("urbs", "pred", "urbs"), "Rōma", "is")), A(n("magna", "pred", "magnus"), "urbs"), P(v("est", "sum", "is"), ".")],
          translation: "Rome is a great <b>city</b>.",
          options: cases(["nom", "acc", "gen", "abl"]), answer: "nom",
          whyNot: {
            acc: "<i>Est</i> has no object: <i>urbs</i> says what Rome is. The accusative would be <i>urbem</i>.",
            gen: "The genitive would be <i>urbis</i>, “of the city”. Here <i>urbs</i> says what Rome is, with <i>est</i>.",
            abl: "The ablative would be <i>urbe</i>, with <b>-e</b>. <i>Urbs</i> is the subject form, here beside <i>est</i>."
          },
          clues: [
            { say: "<i>Est</i> takes no object.", eliminates: "acc" },
            { say: "“Of the city” would be <i>urbis</i>.", eliminates: "gen" }
          ],
          why: "With <i>est</i>, <i>urbs</i> says what Rome is: Rome = a great city. Both sides are <b>nominative</b>." },
        { id: "c14-words-16", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Caesar", "nom", "Caesar"), T(n("Rōmam", "acc", "Rōma")), P(v("amat", "amō", "loves"), ".")],
          translation: "Caesar loves <b>Rome</b>.",
          options: cases(["acc", "nom", "gen", "abl"]), answer: "acc",
          whyNot: {
            nom: "The nominative is <i>Rōma</i>. The subject here is <i>Caesar</i>.",
            gen: "The genitive would be <i>Rōmae</i>, “of Rome”. <i>Rōmam</i> ends in <b>-am</b>: Rome itself is what Caesar loves.",
            abl: "The ablative would be <i>Rōmā</i>, with a long <b>-ā</b>. <i>Rōmam</i> ends in <b>-am</b>: what Caesar loves."
          },
          clues: [
            { say: "<i>Caesar</i> is the subject.", eliminates: "nom" },
            { say: "“Of Rome” would be <i>Rōmae</i>.", eliminates: "gen" }
          ],
          why: "Caesar loves Rome: Rome is the object. <b>Rōmam</b> ends in <b>-am</b>, the <b>accusative</b>, like <i>portam</i>." },
        { id: "c14-words-17", type: "choice", shuffle: true,
          prompt: "<i>Appellō, appellāre</i>: which is its third part, “I named”?",
          options: forms(["appellāvī", "amāvī", "aluī", "āmīsī"]), answer: "appellāvī",
          whyNot: {
            "amāvī": "<i>Amāvī</i> is “I loved”, from <i>amō</i>. It has the same <b>-āvī</b>, but its stem is <b>am-</b>, not <b>appell-</b>.",
            "aluī": "<i>Aluī</i> is “I nourished”, from <i>alō</i>. A third part of <i>appellō</i> keeps its <b>appell-</b>.",
            "āmīsī": "<i>Āmīsī</i> is “I lost”, from <i>āmittō</i>. The verb here is <i>appellō</i>: its stem is <b>appell-</b>."
          },
          clues: [
            { say: "<i>Āmīsī</i> belongs to <i>āmittō</i>.", eliminates: "āmīsī" },
            { say: "<i>Aluī</i> belongs to <i>alō</i>.", eliminates: "aluī" }
          ],
          why: "<i>Appellō</i> goes like <i>laudō</i>: <i>appellō, appellāre,</i> <b>appellāvī</b>, “I named”. Almost every verb of the first family has <b>-āvī</b>." },
        { id: "c14-words-18", type: "choice", shuffle: true,
          prompt: "<i>Mūtō, mūtāre</i>: which is its third part, “I changed”?",
          options: forms(["mūtāvī", "monuī", "mīsī", "mānsī"]), answer: "mūtāvī",
          whyNot: {
            "monuī": "<i>Monuī</i> is “I warned”, from <i>moneō</i>, second family. <i>Mūtō, mūtāre</i> is first family: <b>-āvī</b>.",
            "mīsī": "<i>Mīsī</i> is “I sent”, from <i>mittō</i>. A third part of <i>mūtō</i> keeps its <b>mūt-</b>.",
            "mānsī": "<i>Mānsī</i> is “I remained”, from <i>maneō</i>. The verb here is <i>mūtō</i>: its stem is <b>mūt-</b>."
          },
          clues: [
            { say: "<i>Mīsī</i> belongs to <i>mittō</i>.", eliminates: "mīsī" },
            { say: "<i>Mānsī</i> belongs to <i>maneō</i>.", eliminates: "mānsī" }
          ],
          why: "Keep the stem <b>mūt-</b> and add <b>-āvī</b>, as <i>laudō</i> gives <i>laudāvī</i>: <i>mūtō, mūtāre,</i> <b>mūtāvī</b>, “I changed”." },
        { id: "c14-words-19", type: "choice", shuffle: true,
          prompt: "<i>Vītō, vītāre</i>: which is its third part, “I avoided”?",
          options: forms(["vītāvī", "vīxī", "vīdī", "vocāvī"]), answer: "vītāvī",
          whyNot: {
            "vīxī": "<i>Vīxī</i> is “I lived”, from <i>vīvō</i>, which looks like <i>vītō</i>. A third part of <i>vītō</i> keeps its <b>vīt-</b>.",
            "vīdī": "<i>Vīdī</i> is “I saw”, from <i>videō</i>. The verb here is <i>vītō</i>: its stem is <b>vīt-</b>.",
            "vocāvī": "<i>Vocāvī</i> is “I called”, from <i>vocō</i>. It has the same <b>-āvī</b>, but its stem is <b>voc-</b>, not <b>vīt-</b>."
          },
          clues: [
            { say: "<i>Vīdī</i> belongs to <i>videō</i>.", eliminates: "vīdī" },
            { say: "<i>Vīxī</i> belongs to <i>vīvō</i>.", eliminates: "vīxī" }
          ],
          why: "<i>Vītō</i> goes like <i>laudō</i>: <i>vītō, vītāre,</i> <b>vītāvī</b>, “I avoided”. Its stem <b>vīt-</b> stays, and <b>-āvī</b> is added, as in <i>laudāvī</i>." }
      ]
    },
    /* ============================ FILE 8 ============================ */
    {
      id: "c14-final", n: 8, title: "Final Files: Chapter 14", notebook: "c14-civis-urbs",
      blurb: "Everything of chapter 14 in one file.",
      briefing: [
        { mood: "wave",
          say: "The last file of chapter 14. Two things to keep in mind." },
        { mood: "point", point: "notebook", chart: "c14-civis-urbs",
          say: "I-stems: <i>cīvium</i>, <i>urbium</i>; the neuters <i>in marī</i>, <i>maria</i>, <i>marium</i>. The charts are in your <b>Notebook</b>." },
        { mood: "think", show: "recap",
          say: "“With” has three jobs: a tool, no <i>cum</i>; a companion, <i>cum</i> + a person; how, <i>cum</i> + a word like care. An adjective lets that <i>cum</i> drop: <i>magnā cūrā</i>." },
        { mood: "search",
          say: "Fifteen questions. Take your time, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "gen", text: "plural cīvium, urbium, marium (-ium)" },
          { k: "means", text: "a tool: no cum" },
          { k: "accomp", text: "a companion: cum + a person" },
          { k: "manner", text: "how: cum cūrā, magnā cūrā" },
          { k: "nom", text: "vīrēs, strength; virī, men" }
        ]
      },
      questions: [
        { id: "c14-fin-1", type: "choice", shuffle: true, gap: true,
          prompt: "“Caesar conquered many <u>cities</u>.”" + GAP_PROMPT,
          words: [n("Caesar", "nom", "Caesar"), A(n("multās", "acc", "multus"), "urbēs"), T(n("urbēs", "acc", "urbs")), P(v("vīcit", "vincō", "conquered"), ".")],
          translation: "Caesar conquered many <b>cities</b>.",
          options: forms(["urbēs", "urbium", "urbem", "urbibus"]), answer: "urbēs",
          whyNot: {
            "urbium": "<i>Urbium</i> is “of the cities”. The cities are what Caesar conquered: the object.",
            "urbem": "<i>Urbem</i> is one city. <i>Multās</i> is plural: many cities.",
            "urbibus": "<i>Urbibus</i> is dative or ablative: “to the cities”, or “in the cities” after <i>in</i>. Here they are the object."
          },
          clues: [
            { say: "<i>Multās</i> is plural.", eliminates: "urbem" },
            { say: "The cities are conquered: not “of”.", eliminates: "urbium" }
          ],
          why: "Ask what Caesar conquered: the cities, the object, more than one. That is <b>urbēs</b>, like the subject form. <i>Multās</i> agrees." },
        { id: "c14-fin-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The king gives peace <u>to the city</u>.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), T(n("urbī", "dat", "urbs")), n("pācem", "acc", "pāx"), P(v("dat", "dō", "gives"), ".")],
          translation: "The king gives peace <b>to the city</b>.",
          options: forms(["urbī", "urbe", "urbem", "urbis"]), answer: "urbī",
          whyNot: {
            "urbe": "<i>Urbe</i> is the ablative, as in <i>in urbe</i>. “To the city” is the dative.",
            "urbem": "<i>Urbem</i> is the object form. The object here is <i>pācem</i>, the peace.",
            "urbis": "<i>Urbis</i> is “of the city”. The city receives the peace: “to the city”."
          },
          clues: [
            { say: "<i>Pācem</i> is the object.", eliminates: "urbem" },
            { say: "“To”, not “of”.", eliminates: "urbis" }
          ],
          why: "Ask who receives the peace: the city, so the dative, <b>urbī</b>, “to the city”. <i>Urbs</i> keeps <b>-e</b> in the ablative: <i>in urbe</i>, <i>ab urbe</i>." },
        { id: "c14-fin-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The king thinks about <u>the citizens</u>.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), DE(), T(AFTER(n("cīvibus", "abl", "cīvis"), "dē")), P(v("cōgitat", "cōgitō", "thinks"), ".")],
          translation: "The king thinks about <b>the citizens</b>.",
          options: forms(["cīvibus", "cīvēs", "cīvium", "cīve"]), answer: "cīvibus",
          whyNot: {
            "cīvēs": "<i>Cīvēs</i> is the subject or object form. <i>Dē</i> takes the ablative.",
            "cīvium": "<i>Cīvium</i> is “of the citizens”. After <i>dē</i>, “about”, comes the ablative.",
            "cīve": "<i>Cīve</i> is the ablative of ONE citizen. The English says “the citizens”."
          },
          clues: [
            { say: "<i>Dē</i> takes the ablative.", eliminates: "cīvēs" },
            { say: "More than one citizen.", eliminates: "cīve" }
          ],
          why: "<i>Dē</i>, “about”, takes the ablative. In the plural the dative and ablative are alike: <b>dē cīvibus</b>." },
        { id: "c14-fin-4", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [T(n("Urbēs", "nom", "urbs")), A(n("magnae", "nom", "magnus"), "Urbēs"), A(n("multōs", "acc", "multus"), "cīvēs"), n("cīvēs", "acc", "cīvis"), P(v("habent", "habeō", "have"), ".")],
          translation: "Great <b>cities</b> have many citizens.",
          options: cases(["nom", "acc", "gen", "abl"]), answer: "nom",
          whyNot: {
            acc: "<i>Urbēs</i> can be an object, but here <i>multōs cīvēs</i> is the object, and <i>habent</i> needs a subject.",
            gen: "The genitive would be <i>urbium</i>, “of the cities”. <i>Urbēs</i> ends in <b>-ēs</b>: the subject or object form.",
            abl: "The ablative would be <i>urbibus</i>, “in the cities” after <i>in</i>. <i>Urbēs</i>, in <b>-ēs</b>, is the subject or object form."
          },
          clues: [
            { say: "<i>Multōs cīvēs</i> is the object.", eliminates: "acc" },
            { say: "“Of the cities” would be <i>urbium</i>.", eliminates: "gen" }
          ],
          why: "<i>Urbēs</i> is the subject or object form. <i>Multōs cīvēs</i> is the object, so the cities have them: the <b>nominative</b>." },
        /* (2.17) errant, not errāvērunt: a sentence keeps to the length of chapters 11 to 13 */
        { id: "c14-fin-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailors wander on many <u>seas</u>.”" + GAP_PROMPT,
          words: [n("Nautae", "nom", "nauta"), IN(), A(n("multīs", "abl", "multus"), "maribus"), T(AFTER(n("maribus", "abl", "mare"), "in")), P(v("errant", "errō", "wander"), ".")],
          translation: "The sailors wander on many <b>seas</b>.",
          options: forms(["maribus", "maria", "marium", "marī"]), answer: "maribus",
          whyNot: {
            "maria": "<i>Maria</i> is the subject or object form. After <i>in</i>, “on”, comes the ablative.",
            "marium": "<i>Marium</i> is “of the seas”. After <i>in</i> comes the ablative.",
            "marī": "<i>Marī</i> is ONE sea: “to the sea”, or “on the sea” after <i>in</i>. <i>Multīs</i> is plural."
          },
          clues: [
            { say: "<i>In</i>, “on”, takes the ablative.", eliminates: "maria" },
            { say: "<i>Multīs</i> is plural.", eliminates: "marī" }
          ],
          why: "<i>In</i>, “on”, takes the ablative here, and <i>multīs</i> is plural: <b>maribus</b>, “on many seas”." },
        { id: "c14-fin-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The fame <u>of our strength</u> is great.”" + GAP_PROMPT,
          words: [n("Fāma", "nom", "fāma"), T(VR("vīrium", "gen")), A(n("nostrārum", "gen", "noster"), "vīrium"), PR(n("magna", "pred", "magnus"), "Fāma", "is"), P(v("est", "sum", "is"), ".")],
          translation: "The fame <b>of our strength</b> is great.",
          options: forms(["vīrium", "virōrum", "vīrēs", "vīribus"]), answer: "vīrium",
          whyNot: {
            "virōrum": "<i>Virōrum</i> is “of the men”, from <i>vir</i>. And <i>nostrārum</i> is feminine, like <i>vīrēs</i>.",
            "vīrēs": "<i>Vīrēs</i> is the subject or object form. <i>Fāma</i> is the subject, and <i>est</i> has no object.",
            "vīribus": "<i>Vīribus</i> is the dative or ablative: “to our strength”, “by our strength”. The English says “of”."
          },
          clues: [
            { say: "<i>Nostrārum</i> is feminine.", eliminates: "virōrum" },
            { say: "<i>Fāma</i> is the subject.", eliminates: "vīrēs" }
          ],
          why: "“Of our strength” is the genitive plural of <i>vīrēs</i>: <b>vīrium</b>, with the i. <i>Nostrārum</i> agrees." },
        { id: "c14-fin-7", type: "choice", shuffle: true,
          prompt: "After <i>in</i> or <i>dē</i>, which of these nouns ends in <i>-ī</i>?",
          options: forms(["animal, animālis", "cīvis, cīvis", "urbs, urbis", "nūbēs, nūbis"]), answer: "animal, animālis",
          whyNot: {
            "cīvis, cīvis": "<i>Cīvis</i> is an i-stem, but not neuter: after <i>dē</i> it keeps <b>-e</b>, <i>dē cīve</i>.",
            "urbs, urbis": "<i>Urbs</i> is an i-stem, but not neuter: after <i>in</i> it keeps <b>-e</b>, <i>in urbe</i>.",
            "nūbēs, nūbis": "<i>Nūbēs</i> is an i-stem, but not neuter: after <i>dē</i> it keeps <b>-e</b>, <i>dē nūbe</i>."
          },
          clues: [
            { say: "<i>In urbe</i>: <b>-e</b>.", eliminates: "urbs, urbis" },
            { say: "<i>Dē cīve</i>: <b>-e</b>.", eliminates: "cīvis, cīvis" }
          ],
          why: "Look for the neuter: <i>animal</i>. A neuter i-stem in -e or -al has <b>-ī</b> in the ablative: <i>dē animālī</i>. The others here keep <b>-e</b>." },
        { id: "c14-fin-8", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Cōnsul", "nom", "cōnsul"), CUM(), T(n("rēgīnā", "accomp", "rēgīna")), P(v("venit", "veniō", "comes"), ".")],
          translation: "The consul comes <b>with the queen</b>.",
          options: opts(["accomp", "manner", "means", "nom"]), answer: "accomp",
          whyNot: {
            manner: "Manner is a way of doing it, like care. The queen is a person, not a way of coming.",
            means: "Means is a <b>tool</b>, with no preposition. Here <i>cum</i> stands in front.",
            nom: "The nominative is the subject: here <i>Cōnsul</i>. <i>Rēgīnā</i>, after <i>cum</i>, is ablative."
          },
          clues: [
            { say: "<i>Cōnsul</i> is the subject.", eliminates: "nom" },
            { say: "There is a <b>cum</b>: means never has one.", eliminates: "means" }
          ],
          why: "The queen is a person who comes along. <i>Cum</i> + a person is the <b>ablative of accompaniment</b>: “with the queen”." },
        { id: "c14-fin-9", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Medicus", "nom", "medicus"), n("puerum", "acc", "puer"), T(n("aquā", "means", "aqua")), P(v("iuvat", "iuvō", "helps"), ".")],
          translation: "The doctor helps the boy <b>with water</b>.",
          options: opts(["means", "accomp", "manner", "dat"]), answer: "means",
          whyNot: {
            accomp: "Accompaniment needs <i>cum</i> and a person. There is no <i>cum</i>, and water is not a person.",
            manner: "Manner needs <i>cum</i>, or an adjective beside it. Water is the thing he helps with.",
            dat: "The dative is <i>aquae</i>, “to the water”. <i>Aquā</i>, with a long <b>-ā</b>, is ablative: water receives nothing."
          },
          clues: [
            { say: "<i>Aquā</i> has a long <b>-ā</b>: no dative.", eliminates: "dat" },
            { say: "No <i>cum</i>, and water is not a person.", eliminates: "accomp" }
          ],
          why: "No preposition and no adjective stand with <i>aquā</i>, and water is a thing: a <b>tool</b>. A tool in the ablative is the <b>ablative of means</b>." },
        { id: "c14-fin-10", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Cicerō", "nom", "Cicerō"), A(n("magnā", "abl", "magnus"), "sapientiā"), CUM(), T(n("sapientiā", "manner", "sapientia")), P(v("dīcit", "dīcō", "speaks"), ".")],
          translation: "Cicero speaks <b>with great wisdom</b>.",
          options: opts(["manner", "accomp", "means", "nom"]), answer: "manner",
          whyNot: {
            accomp: "Accompaniment needs a <b>person</b> after <i>cum</i>. Wisdom is not a person.",
            means: "Means is a <b>tool</b>, with no preposition. Here <i>cum</i> stands before <i>sapientiā</i>.",
            nom: "The nominative is the subject: here <i>Cicerō</i>. <i>Sapientiā</i>, with a long <b>-ā</b>, is ablative."
          },
          clues: [
            { say: "<i>Cicerō</i> is the subject.", eliminates: "nom" },
            { say: "Wisdom is not a person.", eliminates: "accomp" }
          ],
          why: "Wisdom tells <b>how</b> Cicero speaks. <i>Magnā cum sapientiā</i>, with <i>cum</i> in the middle, is the <b>ablative of manner</b>." },
        { id: "c14-fin-11", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Māter", "nom", "māter"), n("fīlium", "acc", "fīlius"), A(n("magnā", "abl", "magnus"), "cūrā"), T(n("cūrā", "manner", "cūra")), P(v("docet", "doceō", "teaches"), ".")],
          translation: "The mother teaches her son <b>with great care</b>.",
          options: opts(["manner", "means", "accomp", "acc"]), answer: "manner",
          whyNot: {
            means: "No <i>cum</i> stands here, but <i>magnā</i> lets it drop: care tells how. It is not a thing she uses.",
            accomp: "Accompaniment needs <i>cum</i> and a person. Care is not a person, and no <i>cum</i> stands here.",
            acc: "The accusative is the direct object: here <i>fīlium</i>. <i>Cūrā</i>, with a long <b>-ā</b>, is ablative."
          },
          clues: [
            { say: "<i>Fīlium</i> is the object.", eliminates: "acc" },
            { say: "Care is not a person.", eliminates: "accomp" }
          ],
          why: "Care tells <b>how</b> she teaches. Beside <i>magnā</i>, <i>cum</i> may drop out: <i>magnā cūrā</i> is the <b>ablative of manner</b>." },
        { id: "c14-fin-12", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher speaks about the <u>great</u> sea.”" + GAP_PROMPT,
          words: [n("Magister", "nom", "magister"), DE(), T(A(n("magnō", "abl", "magnus"), "marī")), AFTER(n("marī", "abl", "mare"), "dē"), P(v("dīcit", "dīcō", "speaks"), ".")],
          translation: "The teacher speaks about the <b>great</b> sea.",
          options: forms(["magnō", "magnī", "magnum", "magnā"]), answer: "magnō",
          whyNot: {
            "magnī": "<i>Marī</i> ends in -ī, but a describing word keeps its own endings. <i>Magnī</i> is “of great”, or a plural subject.",
            "magnum": "<i>Magnum</i> is the subject or object form beside <i>mare</i>. After <i>dē</i> comes the ablative.",
            "magnā": "<i>Magnā</i> is feminine, as in <i>magnā cūrā</i>. <i>Mare</i> is neuter."
          },
          clues: [
            { say: "<i>Mare</i> is neuter, not feminine.", eliminates: "magnā" },
            { say: "<i>Dē</i> takes the ablative.", eliminates: "magnum" }
          ],
          why: "After <i>dē</i>, the ablative. <i>Marī</i> has the i-stem’s <b>-ī</b>, but <i>magnus</i> keeps its own: <b>dē magnō marī</b>." },
        { id: "c14-fin-13", type: "choice", shuffle: true, gap: true,
          prompt: "“A crowd <u>of citizens</u> runs to the gate.”" + GAP_PROMPT,
          words: [n("Turba", "nom", "turba"), T(n("cīvium", "gen", "cīvis")), AD(), AFTER(n("portam", "acc", "porta"), "ad"), P(v("currit", "currō", "runs"), ".")],
          translation: "A crowd <b>of citizens</b> runs to the gate.",
          options: forms(["cīvium", "cīvis", "cīvēs", "cīvibus"]), answer: "cīvium",
          whyNot: {
            "cīvis": "<i>Cīvis</i> is “of the citizen”, one, or a subject form. The English says “of citizens”, more than one.",
            "cīvēs": "<i>Cīvēs</i> is the subject or object form. <i>Turba</i> is the subject, and <i>currit</i> has no object.",
            "cīvibus": "<i>Cīvibus</i> is the dative or ablative: “to citizens”, or “with citizens” after <i>cum</i>. The English says “of”."
          },
          clues: [
            { say: "More than one citizen.", eliminates: "cīvis" },
            { say: "<i>Turba</i> is the subject.", eliminates: "cīvēs" }
          ],
          why: "“Of citizens”, more than one, is the genitive plural. <i>Cīvis</i> is an i-stem: <b>cīvium</b>, with the i." },
        { id: "c14-fin-14", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailors <u>call</u> the sea their country.”" + GAP_PROMPT,
          words: [n("Nautae", "nom", "nauta"), n("mare", "acc", "mare"), n("patriam", "acc", "patria"), T(P(v("appellant", "appellō", "call (by a name)"), "."))],
          translation: "The sailors <b>call</b> the sea their country.",
          options: forms(["appellant", "appellat", "appellāvērunt", "vītant"]), answer: "appellant",
          whyNot: {
            "appellat": "<i>Appellat</i> has a lone <b>-t</b>: one doer, “he / she / it calls the sea their country”. <i>Nautae</i> is plural.",
            "appellāvērunt": "<i>Appellāvērunt</i> is “they called the sea their country”, the perfect. The English says “call”, now.",
            "vītant": "<i>Vītant</i> has the right <b>-nt</b>, but it is “they avoid”. The English says “call”, with a name beside it."
          },
          clues: [
            { say: "<i>Nautae</i> is plural.", eliminates: "appellat" },
            { say: "The English says “call”, not “called”.", eliminates: "appellāvērunt" }
          ],
          why: "<i>Appellō</i> calls a thing by a name: the sea, “their country”. The sailors are plural, and it is now: <b>appellant</b>." },
        { id: "c14-fin-15", type: "choice", shuffle: true, gap: true,
          prompt: "“Yesterday the girl <u>ran</u> away from the field.”" + GAP_PROMPT,
          words: [HERI(true), n("puella", "nom", "puella"), AB("ab"), AFTER(n("agrō", "abl", "ager"), "ab"), T(P(v("cucurrit", "currō", "ran"), "."))],
          translation: "Yesterday the girl <b>ran</b> away from the field.",
          options: forms(["cucurrit", "currit", "curret", "cucurrerat"]), answer: "cucurrit",
          whyNot: {
            "currit": "<i>Currit</i> is “she runs”, now. <i>Heri</i>, “yesterday”, asks for the past.",
            "curret": "<i>Curret</i> is “she will run”: <b>-et</b> is the future here. <i>Heri</i> asks for the past.",
            "cucurrerat": "<i>Cucurrerat</i> is “she had run”, before another past act. The English says “ran”."
          },
          clues: [
            { say: "<i>Heri</i> means “yesterday”: not now.", eliminates: "currit" },
            { say: "<i>Curret</i> is the future.", eliminates: "curret" }
          ],
          why: "“Ran” is the perfect: the third part, <i>cucurrī</i>, with <b>-it</b> on its stem: <b>cucurrit</b>, “she ran”." }
      ]
    }
  ];

  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["14"] = {
    chapter: 14,
    grade: 7,
    title: "Cities and seas: <i>-ium</i>; three kinds of “with”",
    bookTitle: "I-Stem Nouns of the Third Declension; Ablatives of Means, Accompaniment, and Manner",
    jobs: JOBS,
    method: [
      { title: "The ablative", text: "Find the ablative: -ā, -ō, -e, -ī; -īs, -ibus." },
      { title: "Is cum there?", text: "No preposition, and a thing: the tool. But a word like care beside an adjective tells how: magnā cūrā." },
      { title: "Person or way?", text: "cum + a person: with whom; cum + a word like care: how." }
    ],
    /* the Notebook's word list: every word of chapter 14, and every older word of the sentences and questions */
    wordList: {
      intro: "Every Latin word of chapter 14, and every older word that the sentences and questions of these case files use, with its full dictionary entry. For a noun: the word, its genitive, its gender (m. = masculine, f. = feminine, n. = neuter) and its meaning. For a describing word: its three forms. For a verb: its principal parts. For a little word like ā / ab or trāns: the case it takes.",
      groups: [
        { title: "Chapter 14: nouns", items: [
          { la: "animal, animālis", note: "n.", en: "a living creature, animal" },
          { la: "aqua, aquae", note: "f.", en: "water" },
          { la: "ars, artis", note: "f.", en: "art, skill, craft" },
          { la: "auris, auris", note: "f.", en: "ear" },
          { la: "cīvis, cīvis", note: "m./f.", en: "citizen" },
          { la: "iūs, iūris", note: "n.", en: "right, justice, law" },
          { la: "mare, maris", note: "n.", en: "sea" },
          { la: "mors, mortis", note: "f.", en: "death" },
          { la: "nūbēs, nūbis", note: "f.", en: "cloud" },
          { la: "ōs, ōris", note: "n.", en: "mouth, face" },
          { la: "pars, partis", note: "f.", en: "part, share; direction" },
          { la: "Rōma, Rōmae", note: "f.", en: "Rome" },
          { la: "turba, turbae", note: "f.", en: "uproar; disturbance; mob, crowd, multitude" },
          { la: "urbs, urbis", note: "f.", en: "city" },
          { la: "vīs, vīs", note: "f.", en: "force, power; violence" },
          { la: "vīrēs, vīrium", note: "f. (pl.)", en: "strength" }
        ] },
        { title: "Chapter 14: other words", items: [
          { la: "ā / ab (+abl.)", en: "from, away from; by (<i>ab</i> before a vowel or h)" },
          { la: "trāns (+acc.)", en: "across" }
        ] },
        { title: "Chapter 14: verbs (principal parts)", items: [
          { la: "appellō, appellāre, appellāvī, appellātum", en: "to call (by a name), to name, to address (as)" },
          { la: "currō, currere, cucurrī, cursum", en: "to run, to rush, to move quickly" },
          { la: "mūtō, mūtāre, mūtāvī, mūtātum", en: "to change, to alter, to exchange" },
          { la: "teneō, tenēre, tenuī, tentum", en: "to hold, to keep, to possess, to restrain" },
          { la: "vītō, vītāre, vītāvī, vītātum", en: "to avoid, to shun" }
        ] },
        { title: "Older nouns (first declension)", items: [
          { la: "agricola, agricolae", note: "m.", en: "farmer" },
          { la: "cūra, cūrae", note: "f.", en: "care, attention, caution, anxiety" },
          { la: "fāma, fāmae", note: "f.", en: "rumor, report; fame, reputation" },
          { la: "fīlia, fīliae", note: "f.", en: "daughter" },
          { la: "fōrma, fōrmae", note: "f.", en: "form, shape; beauty" },
          { la: "hōra, hōrae", note: "f.", en: "hour, time" },
          { la: "litterae, litterārum", note: "f. (pl.)", en: "a letter (one that is written and sent); literature" },
          { la: "mora, morae", note: "f.", en: "delay" },
          { la: "nauta, nautae", note: "m.", en: "sailor" },
          { la: "patria, patriae", note: "f.", en: "fatherland, native land, (one’s) country" },
          { la: "poēta, poētae", note: "m.", en: "poet" },
          { la: "porta, portae", note: "f.", en: "gate, entrance, door" },
          { la: "puella, puellae", note: "f.", en: "girl" },
          { la: "rēgīna, rēgīnae", note: "f.", en: "queen" },
          { la: "sapientia, sapientiae", note: "f.", en: "wisdom" },
          { la: "via, viae", note: "f.", en: "way, road, street" },
          { la: "vīta, vītae", note: "f.", en: "life; mode of life" }
        ] },
        { title: "Older nouns (second declension)", items: [
          { la: "ager, agrī", note: "m.", en: "field, farm" },
          { la: "amīcus, amīcī (m.), and amīca, amīcae (f.)", en: "friend" },
          { la: "animus, animī", note: "m.", en: "soul, spirit, mind" },
          { la: "dōnum, dōnī", note: "n.", en: "gift, present" },
          { la: "fīlius, fīliī", note: "m.", en: "son" },
          { la: "liber, librī", note: "m.", en: "book (not <i>līber</i>, “free”)" },
          { la: "magister, magistrī (m.); magistra, magistrae (f.)", en: "teacher" },
          { la: "medicus, medicī (m.); or medica, medicae (f.)", en: "doctor, physician" },
          { la: "morbus, morbī", note: "m.", en: "disease, sickness" },
          { la: "oculus, oculī", note: "m.", en: "eye" },
          { la: "perīculum, perīculī", note: "n.", en: "danger, risk" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" },
          { la: "signum, signī", note: "n.", en: "sign, signal, indication; seal" },
          { la: "studium, studiī", note: "n.", en: "eagerness, zeal, pursuit, study" },
          { la: "tyrannus, tyrannī", note: "m.", en: "absolute ruler, tyrant" },
          { la: "verbum, verbī", note: "n.", en: "word" },
          { la: "vir, virī", note: "m.", en: "man, hero" }
        ] },
        { title: "Older nouns (third declension)", items: [
          { la: "Caesar, Caesaris", note: "m.", en: "Caesar" },
          { la: "Cicerō, Cicerōnis", note: "m.", en: "Cicero, the Roman writer" },
          { la: "cōnsul, cōnsulis", note: "m.", en: "consul" },
          { la: "corpus, corporis", note: "n.", en: "body" },
          { la: "homō, hominis", note: "m.", en: "human being, man" },
          { la: "labor, labōris", note: "m.", en: "labor, work, toil; a work, production" },
          { la: "laus, laudis", note: "f.", en: "praise, glory, fame" },
          { la: "māter, mātris", note: "f.", en: "mother" },
          { la: "mōs, mōris", note: "m.", en: "habit, custom, manner" },
          { la: "nōmen, nōminis", note: "n.", en: "name" },
          { la: "pater, patris", note: "m.", en: "father" },
          { la: "pāx, pācis", note: "f.", en: "peace" },
          { la: "rēx, rēgis", note: "m.", en: "king" },
          { la: "soror, sorōris", note: "f.", en: "sister" },
          { la: "tempus, temporis", note: "n.", en: "time; occasion, opportunity" },
          { la: "timor, timōris", note: "m.", en: "fear" },
          { la: "virtūs, virtūtis", note: "f.", en: "manliness, courage; excellence, character, worth, virtue" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "bonus, bona, bonum", en: "good, kind" },
          { la: "magnus, magna, magnum", en: "large, great; important" },
          { la: "multus, multa, multum", en: "much, many (<i>multa</i>: many things, much)" },
          { la: "noster, nostra, nostrum", en: "our, ours" },
          { la: "novus, nova, novum", en: "new; strange" }
        ] },
        { title: "Older pronouns", items: [
          { la: "is, ea, id", en: "this, that; he, she, it (“his, her, its”: <i>eius</i>; “their”: <i>eōrum</i>, <i>eārum</i>)" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "amō, amāre, amāvī, amātum", en: "to love, to like" },
          { la: "audiō, audīre, audīvī, audītum", en: "to hear, to listen to" },
          { la: "cadō, cadere, cecidī, cāsūrum", en: "to fall" },
          { la: "capiō, capere, cēpī, captum", en: "to take, to capture, to seize, to get" },
          { la: "cēnō, cēnāre, cēnāvī, cēnātum", en: "to dine" },
          { la: "cōgitō, cōgitāre, cōgitāvī, cōgitātum", en: "to think, to ponder, to consider, to plan" },
          { la: "creō, creāre, creāvī, creātum", en: "to create" },
          { la: "dīcō, dīcere, dīxī, dictum", en: "to say, to tell, to speak; to name, to call" },
          { la: "discō, discere, didicī", en: "to learn (only three principal parts)" },
          { la: "dō, dare, dedī, datum", en: "to give, to offer" },
          { la: "doceō, docēre, docuī, doctum", en: "to teach" },
          { la: "errō, errāre, errāvī, errātum", en: "to wander; to err, to go astray, to make a mistake" },
          { la: "fugiō, fugere, fūgī, fugitūrum", en: "to flee, to hurry away; to escape, to go into exile; to avoid, to shun" },
          { la: "habeō, habēre, habuī, habitum", en: "to have, to hold, to possess; to consider, to regard" },
          { la: "intellegō, intellegere, intellēxī, intellēctum", en: "to understand" },
          { la: "iuvō, iuvāre, iūvī, iūtum", en: "to help, to aid; to please" },
          { la: "laudō, laudāre, laudāvī, laudātum", en: "to praise" },
          { la: "mittō, mittere, mīsī, missum", en: "to send, to let go" },
          { la: "moneō, monēre, monuī, monitum", en: "to remind, to advise, to warn" },
          { la: "scrībō, scrībere, scrīpsī, scrīptum", en: "to write, to compose" },
          { la: "servō, servāre, servāvī, servātum", en: "to preserve, to save, to keep, to guard" },
          { la: "stō, stāre, stetī, statum", en: "to stand, to stand still; to stand firm (first conjugation, but the third part is <i>stetī</i>)" },
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist" },
          { la: "superō, superāre, superāvī, superātum", en: "to be above, to have the upper hand, to surpass; to overcome, to conquer" },
          { la: "terreō, terrēre, terruī, territum", en: "to frighten, to terrify" },
          { la: "tolerō, tolerāre, tolerāvī, tolerātum", en: "to bear, to endure" },
          { la: "trahō, trahere, trāxī, tractum", en: "to draw (pull), to drag; to derive, to acquire" },
          { la: "veniō, venīre, vēnī, ventum", en: "to come, to arrive" },
          { la: "videō, vidēre, vīdī, vīsum", en: "to see; to observe, to understand" },
          { la: "vincō, vincere, vīcī, victum", en: "to conquer, to overcome" },
          { la: "vīvō, vīvere, vīxī, vīctum", en: "to live" },
          { la: "vocō, vocāre, vocāvī, vocātum", en: "to call, to summon" }
        ] },
        { title: "Older little words", items: [
          { la: "ad", note: "preposition (takes the accusative)", en: "to, up to, near to" },
          { la: "cum", note: "preposition (takes the ablative)", en: "with (on the end of <i>mē</i>, <i>tē</i>, <i>sē</i>, <i>nōbīs</i>, <i>vōbīs</i>: <i>sēcum</i>)" },
          { la: "dē", note: "preposition (takes the ablative)", en: "down from, from; about, concerning" },
          { la: "heri", en: "yesterday" },
          { la: "hodiē", en: "today" },
          { la: "in", note: "preposition (takes the ablative here)", en: "in, on" },
          { la: "nōn", en: "not" },
          { la: "nunc", en: "now, at present" },
          { la: "sine", note: "preposition (takes the ablative)", en: "without" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
