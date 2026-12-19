/*!
 * Case Detective: the case files of Wheelock's chapter 16 (7th grade, Latin IB), unit "16" (2.19).
 *
 * This file is DATA ONLY. It sets window.CD_UNITS["16"] and has no other effect. The game loads it when a
 * player's casebook opens chapter 16 (js/courses.js lists it, with its add-ons js/units/ch16t.js and ch16l.js).
 *
 * Strings named say / right / wrong / why / prompt / translation / hook / en (of the word list) / title (of
 * the unit and of a word-list group), and the texts in whyNot, may contain the inline tags <b>, <i> and <u>
 * only. Everything else is plain text: file titles and blurbs, the method, recap items, option labels and subs,
 * a word's g and tag, a word-list note.
 *
 * Shape: the unit shape of js/units/ch11.js. Everything not listed there is as in CD_DATA (see the header of
 * js/data.js):
 *
 * CD_UNITS["16"] = {
 *   chapter: 16, grade: 7, title, bookTitle,     // bookTitle: Wheelock's own chapter title
 *   jobs:     { pred }   the predicate nominative, exactly as js/units/ch04.js and ch13.js define it; this unit
 *             asks no job: a describing word after est or sunt has the role pred and the tag "says what X is"
 *   method:   [{ title, text }] x3,
 *   (no charts of its own: the Notebook's charts of fortis, ācer and potēns are the game's, in js/charts-cd.js;
 *   a beat of files 1, 3, 4, 5 and 8 points there; no question shows a chart)
 *   wordList: { intro, groups: [{ title, items: [{ la, note?, en }] }] },
 *   files: [
 *     c16-fortis     1  two endings: fortis, forte; every form of fortis
 *     c16-match      2  agreement with nouns of every declension, both ways
 *     c16-acer       3  three endings: ācer, ācris, ācre; celer, celeris, celere
 *     c16-potens     4  one ending: potēns, ingēns; the base from the genitive
 *     c16-i          5  the i-stem's three signs beside nouns that lack them
 *     c16-use        6  with sum; alone as a noun (omnēs, omnia); quam "how"
 *     c16-words      7  the chapter's twenty words
 *     c16-final      8  the chapter mixed
 *   ]
 * }
 * c16-fortis, c16-i and c16-final name the Notebook chart c16-fortis, c16-acer the chart c16-acer, c16-potens the
 * chart c16-potens (notebook: "<chart id>").
 * "Say It in English" (c16-say, file 9, add-on "16t") and "Say It in Latin" (c16-lat, file 10, add-on "16l") come
 * after these; then the "Every noun" (c16-nouns) and "Every verb" (c16-verbs) files, which the game makes.
 *
 * Words: chapters 1 to 16 of the vocabulary file only. Every lemma is a headword of that file letter for letter.
 * Every Latin card and every Latin word of a text is a real form of a word of chapters 1 to 16, macrons as the
 * book prints them; the forms of fortis (brevis, difficilis, dulcis, facilis, omnis), ācer and celer, potēns and
 * ingēns are those of the Notebook's charts (each cell's first form); iūcundus and longus go like magnus.
 * Verbs: the six tenses of the indicative active.
 * A "describe" question is a choice whose words are the sentence: the describing word is the target, with its
 * case as its role and the tag "describes X"; its cards are nouns of the sentence as they stand. A "Which noun
 * fits?" question is a gap question whose gap is the noun beside a given describing word.
 * Option keys. A Latin card's key is its form, or the words it shows (latin: true). A card that names a case has
 * the key of the case.
 * Word: { w, r, lemma, g, t?, after?, tag? } as in data.js. Tags: "describes X" (a describing word that agrees
 * with its noun X), "says what X is" (a describing word after est or sunt), "after X" (a noun after in, dē, ex,
 * ad, cum, sine).
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* the meaning of each noun and describing word: shown when a word is tapped, so it never tells the case.
     Chapter 16's words carry one English in a sentence (fortis "brave" of a person, "strong" of a thing; ācer
     "keen" of a mind or a student, "fierce" of a war or a storm; omnis "every" with one noun, "all" with several):
     a sentence that needs the other English gives it to the word itself. */
  var LEX = {
    "ager": "field, farm", "agricola": "farmer", "amīcus": "friend", "animal": "animal", "annus": "year",
    "bellum": "war", "carmen": "song, poem", "cīvis": "citizen", "caelum": "sky, heaven", "cōnsilium": "plan, advice", "cōnsul": "consul",
    "corpus": "body", "discipula": "student, pupil", "discipulus": "student, pupil", "dōnum": "gift", "factum": "deed, act", "fēmina": "woman", "fīlia": "daughter",
    "fīlius": "son", "frāter": "brother", "Italia": "Italy", "labor": "labor, work, toil", "liber": "book", "magister": "teacher",
    "mare": "sea", "māter": "mother", "nauta": "sailor", "nēmō": "no one", "nōmen": "name", "officium": "duty, service", "ōtium": "leisure, peace",
    "pater": "father", "patria": "country, fatherland", "poēta": "poet", "populus": "the people, a people",
    "porta": "gate, entrance", "puella": "girl", "puer": "boy", "rēgīna": "queen", "remedium": "cure, remedy", "rēx": "king", "rosa": "rose",
    "soror": "sister", "tempestās": "storm", "tempus": "time", "urbs": "city", "verbum": "word", "via": "road, way",
    "vir": "man", "virtūs": "courage, virtue", "pāx": "peace", "laus": "praise", "hōra": "hour", "vīta": "life",
    "bonus": "good, kind", "magnus": "large, great", "multus": "much, many", "parvus": "small",
    "aetās": "age", "audītor": "listener", "clēmentia": "mercy", "mēns": "mind", "satura": "satire",
    "senex": "old man",
    "ācer": "keen", "brevis": "short", "celer": "swift", "difficilis": "difficult", "dulcis": "sweet",
    "facilis": "easy", "fortis": "brave", "ingēns": "huge", "omnis": "every", "potēns": "powerful",
    "iūcundus": "pleasant", "longus": "long", "hic": "this"
  };

  function ext(o, extra) { if (extra) { for (var k in extra) { o[k] = extra[k]; } } return o; }
  /** noun or describing word, with the meaning of its entry */
  function n(form, role, lemma, extra) { return ext({ w: form, r: role, lemma: lemma, g: LEX[lemma] }, extra); }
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
  /** a predicate word: its label names the subject and the verb (“says what Cōnsilium is”) */
  function PR(word, subject, be) { word.tag = "says what " + subject + " " + be; return word; }
  /** after a little word that takes a case (“after cum”) */
  function AFTER(word, little) { word.tag = "after " + little; return word; }
  /** a describing word beside its noun: its role is its case, its tag names the noun as it stands */
  function AJ(form, role, lemma, noun, extra) { return A(n(form, role, lemma, extra), noun); }
  /* the other English of fortis, ācer and omnis, given to the word where the sentence needs it */
  var STRONG = { g: "strong" }, FIERCE = { g: "fierce" }, ALL = { g: "all" };
  function cap(s, capital) { return capital ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  function IN() { return x("in", "in", "in, on"); }
  function CUM(capital) { return x(cap("cum", capital), "cum", "with"); }
  function DE() { return x("dē", "dē", "about, down from"); }
  function AD() { return x("ad", "ad", "to, toward"); }
  /** ā / ab (chapter 14): no “by” here, the passive is chapter 18's */
  function AB(form) { return x(form, "ā / ab", "away from, from"); }
  function HODIE(capital) { return x(cap("hodiē", capital), "hodiē", "today"); }
  function NUNC(capital) { return x(cap("nunc", capital), "nunc", "now"); }
  function NON() { return x("nōn", "nōn", "not"); }
  function EX(capital) { return x(cap("ex", capital), "ex", "out of, from"); }
  function SINE() { return x("sine", "sine", "without"); }
  function ET() { return x("et", "et", "and"); }
  /** quam before a describing word: “how” in this chapter */
  function QUAM(capital) { return x(cap("quam", capital), "quam", "how"); }

  /* ------------------------------------------------------------------- jobs */
  /* the predicate nominative of chapter 4 (js/units/ch04.js), the same in every field (as js/units/ch13.js has
     it); this unit asks no job (2.19) */
  var JOBS = {
    pred: { key: "pred", name: "Predicate nominative", abbr: "Pred. nom.", question: "The subject is what?",
            job: "with sum, it says what the subject is; it is nominative, like the subject", tag: "says what the subject is",
            hook: "<i>Sum</i> works like an equals sign: <i>Vir est agricola</i>, the man = a farmer. Both sides are <b>nominative</b>. A describing word can stand there too: <i>Vir est bonus</i>.",
            of: "nom" }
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
  /* the case options of js/units/ch15.js, kept the same (no job question in this unit) */
  var CASE_OPTS = {
    nom: { label: "Nominative", sub: "The subject" },
    acc: { label: "Accusative", sub: "The direct object" },
    dat: { label: "Dative", sub: "To or for whom?" }
  };

  /* ------------------------------------------------------------------ files */
  var FILES = [
    /* ============================ FILE 1 ============================ */
    {
      id: "c16-fortis", n: 1, title: "Two Endings: fortis, forte", notebook: "c16-fortis",
      blurb: "fortis for a masculine or feminine noun, forte for a neuter.",
      briefing: [
        { mood: "wave",
          say: "<i>Fortis</i>, “brave” or “strong”, has two subject forms: <i>fortis</i> with a masculine or feminine noun, <i>forte</i> with a neuter: <i>puer fortis</i>, <i>remedium forte</i>." },
        { mood: "point",
          say: "The neuter has its own forms only as subject and object: <i>forte</i> for one, <i>fortia</i> for several. In the other cases one form serves all three genders." },
        { mood: "think", show: "recap",
          say: "Adjectives like <i>fortis</i> keep an i: <b>-ī</b> in the ablative singular, <b>-ium</b> in the genitive plural, <b>-ia</b> as the neuter’s plural subject and object." },
        { mood: "point", point: "notebook", chart: "c16-fortis",
          say: "<i>Brevis</i>, <i>facilis</i> and <i>dulcis</i> go the same way. The chart of <i>fortis</i> is in your <b>Notebook</b>." },
        { mood: "search",
          say: "Let’s find each form, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "puer fortis, puella fortis, remedium forte; fortēs, fortia" },
          { k: "gen", text: "fortis; fortium" },
          { k: "dat", text: "fortī; fortibus (the ablative too)" },
          { k: "acc", text: "fortem, forte; fortēs, fortia" }
        ]
      },
      questions: [
        { id: "c16-fort-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>brave</u> woman comes with her daughter.”" + GAP_PROMPT,
          words: [n("Fēmina", "nom", "fēmina"), T(AJ("fortis", "nom", "fortis", "Fēmina")), CUM(), AFTER(n("fīliā", "abl", "fīlia"), "cum"), P(v("venit", "veniō", "comes"), ".")],
          translation: "The <b>brave</b> woman comes with her daughter.",
          options: forms(["fortis", "fortem", "fortēs", "forte"]), answer: "fortis",
          whyNot: {
            "fortem": "<i>Fortem</i> is the object form. <i>Fēmina</i> is the subject: the woman comes.",
            "fortēs": "<i>Fortēs</i> is the subject or object form of several. Here there is one woman.",
            "forte": "<i>Forte</i> is the neuter’s subject or object form. <i>Fēmina</i> is feminine."
          },
          clues: [
            { say: "One woman: not a form for several.", eliminates: "fortēs" },
            { say: "<i>Fēmina</i> is feminine, not neuter.", eliminates: "forte" }
          ],
          why: "The woman comes: <i>fēmina</i> is the subject, feminine, one, so <b>fortis</b>. <i>Fortis</i> serves a masculine or a feminine subject; a neuter subject takes <i>forte</i>." },
        { id: "c16-fort-2", type: "choice", shuffle: true,
          prompt: "Which form of <i>fortis</i> is the object form of one, masculine or feminine?",
          options: forms(["fortem", "forte", "fortēs", "fortium"]), answer: "fortem",
          whyNot: {
            "forte": "<i>Forte</i> is the neuter’s subject or object form. The question asks for the masculine or feminine.",
            "fortēs": "<i>Fortēs</i> is the subject or object form of several. The question asks for one.",
            "fortium": "<i>Fortium</i> is the genitive plural, “of” several. The question asks for the object form of one."
          },
          clues: [
            { say: "One, not several.", eliminates: "fortēs" },
            { say: "Masculine or feminine, not neuter.", eliminates: "forte" }
          ],
          why: "The object form of one, masculine or feminine, is <b>fortem</b>; the neuter’s is <i>forte</i>. The chart of <i>fortis</i> in your Notebook shows both." },
        { id: "c16-fort-3", type: "choice", shuffle: true, gap: true,
          prompt: "“We give a <u>strong</u> remedy to the sailors.”" + GAP_PROMPT,
          words: [n("Nautīs", "dat", "nauta"), n("remedium", "acc", "remedium"), T(AJ("forte", "acc", "fortis", "remedium", STRONG)), P(v("damus", "dō", "we give"), ".")],
          translation: "We give a <b>strong</b> remedy to the sailors.",
          options: forms(["forte", "fortis", "fortem", "fortia"]), answer: "forte",
          whyNot: {
            "fortis": "<i>Fortis</i> is a masculine or feminine subject form, or “of”. <i>Remedium</i> is neuter; the English has no “of”.",
            "fortem": "<i>Fortem</i> is the object form for a masculine or feminine noun. <i>Remedium</i> is neuter.",
            "fortia": "<i>Fortia</i> is the neuter’s subject or object form for several. Here there is one remedy."
          },
          clues: [
            { say: "One remedy: not a form for several.", eliminates: "fortia" },
            { say: "<i>Remedium</i> is neuter: not a masculine or feminine object form.", eliminates: "fortem" }
          ],
          why: "We give a remedy: <i>remedium</i> is the object, neuter, one, so <b>forte</b>. The neuter’s object form is the same as its subject form." },
        { id: "c16-fort-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The queen gives a gift to the <u>brave</u> boy.”" + GAP_PROMPT,
          words: [n("Rēgīna", "nom", "rēgīna"), n("puerō", "dat", "puer"), T(AJ("fortī", "dat", "fortis", "puerō")), n("dōnum", "acc", "dōnum"), P(v("dat", "dō", "gives"), ".")],
          translation: "The queen gives a gift to the <b>brave</b> boy.",
          options: forms(["fortī", "fortibus", "fortem", "fortium"]), answer: "fortī",
          whyNot: {
            "fortibus": "<i>Fortibus</i> is the dative or ablative of several. Here there is one boy.",
            "fortem": "<i>Fortem</i> is an object form. The object is <i>dōnum</i>, a neuter; the boy receives it.",
            "fortium": "<i>Fortium</i> is the genitive plural, “of” several. The English says “to the brave boy”."
          },
          clues: [
            { say: "One boy: not a form for several.", eliminates: "fortibus" },
            { say: "The gift is the object, not the boy.", eliminates: "fortem" }
          ],
          why: "“To the brave boy”: <i>puerō</i> is dative, masculine, one, so <b>fortī</b>. <i>Fortī</i> is the dative and the ablative of one, in every gender." },
        { id: "c16-fort-5", type: "choice", shuffle: true, gap: true,
          prompt: "“A <u>short</u> road leads to the fields.”" + GAP_PROMPT,
          words: [n("Via", "nom", "via"), T(AJ("brevis", "nom", "brevis", "Via")), AD(), AFTER(n("agrōs", "acc", "ager"), "ad"), P(v("dūcit", "dūcō", "leads"), ".")],
          translation: "A <b>short</b> road leads to the fields.",
          options: forms(["brevis", "brevem", "breve", "brevī"]), answer: "brevis",
          whyNot: {
            "brevem": "<i>Brevem</i> is the object form. <i>Via</i> is the subject: the road leads.",
            "breve": "<i>Breve</i> is the neuter’s subject or object form. <i>Via</i> is feminine.",
            "brevī": "<i>Brevī</i> is the dative or ablative of one. <i>Via</i> is the subject."
          },
          clues: [
            { say: "<i>Via</i> is feminine.", eliminates: "breve" },
            { say: "The road is the subject: it leads.", eliminates: "brevem" }
          ],
          why: "The road leads: <i>via</i> is the subject, feminine, one, so <b>brevis</b>. <i>Brevis</i> goes like <i>fortis</i>; a neuter subject takes <i>breve</i>." },
        { id: "c16-fort-6", type: "choice", shuffle: true,
          prompt: "Which form of <i>fortis</i> is the genitive plural?",
          options: forms(["fortium", "fortibus", "fortis", "fortēs"]), answer: "fortium",
          whyNot: {
            "fortibus": "<i>Fortibus</i> is the dative or ablative plural, “to” or “with” several.",
            "fortis": "<i>Fortis</i> is the genitive of one, or a subject form of one. The question asks for several.",
            "fortēs": "<i>Fortēs</i> is the subject or object form of several, not the genitive."
          },
          clues: [
            { say: "Plural: not a form of one.", eliminates: "fortis" },
            { say: "<i>Fortibus</i> is “to” or “with” several.", eliminates: "fortibus" }
          ],
          why: "Adjectives like <i>fortis</i> have <b>-ium</b> in the genitive plural, in every gender: <b>fortium</b>. The chart of <i>fortis</i> in your Notebook shows it." },
        { id: "c16-fort-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The boys praise the words <u>of the brave</u> poet.”" + GAP_PROMPT,
          words: [n("Puerī", "nom", "puer"), n("verba", "acc", "verbum"), n("poētae", "gen", "poēta"), T(AJ("fortis", "gen", "fortis", "poētae")), P(v("laudant", "laudō", "praise"), ".")],
          translation: "The boys praise the words <b>of the brave</b> poet.",
          options: forms(["fortis", "fortibus", "fortium", "fortem"]), answer: "fortis",
          whyNot: {
            "fortibus": "<i>Fortibus</i> is the dative or ablative of several. The English says “of”, and one poet.",
            "fortium": "<i>Fortium</i> is the genitive plural, “of” several. There is one poet.",
            "fortem": "<i>Fortem</i> is an object form. The object is <i>verba</i>, a neuter plural; the English says “of the brave poet”."
          },
          clues: [
            { say: "“Of the brave poet”: one poet.", eliminates: "fortium" },
            { say: "The object is <i>verba</i>.", eliminates: "fortem" }
          ],
          why: "“Of the brave poet”: <i>poētae</i> is genitive, so <b>fortis</b>, the genitive of one in every gender. It is a subject form too; the English settles which." },
        { id: "c16-fort-8", type: "choice", shuffle: true, gap: true,
          prompt: "“Today you (sg.) have an <u>easy</u> duty.”" + GAP_PROMPT,
          words: [HODIE(true), n("officium", "acc", "officium"), T(AJ("facile", "acc", "facilis", "officium")), P(v("habēs", "habeō", "you (sg.) have"), ".")],
          translation: "Today you (sg.) have an <b>easy</b> duty.",
          options: forms(["facile", "facilis", "facilem", "facilia"]), answer: "facile",
          whyNot: {
            "facilis": "<i>Facilis</i> is a masculine or feminine subject form, or “of”. <i>Officium</i> is neuter; the English has no “of”.",
            "facilem": "<i>Facilem</i> is the object form for a masculine or feminine noun. <i>Officium</i> is neuter.",
            "facilia": "<i>Facilia</i> is the neuter’s subject or object form for several. Here there is one duty."
          },
          clues: [
            { say: "One duty: not a form for several.", eliminates: "facilia" },
            { say: "<i>Officium</i> is neuter: not a masculine or feminine object form.", eliminates: "facilem" }
          ],
          why: "You (sg.) have a duty: <i>officium</i> is the object, neuter, one, so <b>facile</b>, as <i>forte</i>. <i>Facilis</i> goes like <i>fortis</i>." },
        { id: "c16-fort-9", type: "choice", shuffle: true,
          prompt: "Which form of <i>fortis</i> is the neuter’s subject form for several?",
          options: forms(["fortia", "fortēs", "forte", "fortium"]), answer: "fortia",
          whyNot: {
            "fortēs": "<i>Fortēs</i> is the masculine or feminine form for several, subject or object, not the neuter’s.",
            "forte": "<i>Forte</i> is the neuter’s subject or object form for one. The question asks for several.",
            "fortium": "<i>Fortium</i> is the genitive plural, “of” several. The question asks for the subject form."
          },
          clues: [
            { say: "Several, not one.", eliminates: "forte" },
            { say: "The neuter, not the masculine or feminine.", eliminates: "fortēs" }
          ],
          why: "The neuter’s subject form for several is <b>fortia</b>, with <b>-ia</b>; its object form is the same. The chart of <i>fortis</i> in your Notebook shows it." },
        { id: "c16-fort-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The poet writes <u>sweet</u> words.”" + GAP_PROMPT,
          words: [n("Poēta", "nom", "poēta"), n("verba", "acc", "verbum"), T(AJ("dulcia", "acc", "dulcis", "verba")), P(v("scrībit", "scrībō", "writes"), ".")],
          translation: "The poet writes <b>sweet</b> words.",
          options: forms(["dulcia", "dulcēs", "dulce", "dulcium"]), answer: "dulcia",
          whyNot: {
            "dulcēs": "<i>Dulcēs</i> is the masculine or feminine form for several, subject or object. <i>Verbum</i> is neuter.",
            "dulce": "<i>Dulce</i> is the neuter’s subject or object form for one. <i>Verba</i> are several.",
            "dulcium": "<i>Dulcium</i> is the genitive plural, “of” several. The English has no “of”."
          },
          clues: [
            { say: "Several words: not a form for one.", eliminates: "dulce" },
            { say: "<i>Verbum</i> is neuter.", eliminates: "dulcēs" }
          ],
          why: "The poet writes words: <i>verba</i> is the object, neuter, several, so <b>dulcia</b>, as <i>fortia</i>: the neuter’s subject and object form for several." },
        { id: "c16-fort-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailor dines with his <u>brave</u> sons.”" + GAP_PROMPT,
          words: [n("Nauta", "nom", "nauta"), CUM(), AFTER(n("fīliīs", "abl", "fīlius"), "cum"), T(AJ("fortibus", "abl", "fortis", "fīliīs")), P(v("cēnat", "cēnō", "dines"), ".")],
          translation: "The sailor dines with his <b>brave</b> sons.",
          options: forms(["fortibus", "fortī", "fortēs", "fortium"]), answer: "fortibus",
          whyNot: {
            "fortī": "<i>Fortī</i> is the dative or ablative of one. <i>Fīliīs</i> are several.",
            "fortēs": "<i>Fortēs</i> is the subject or object form of several. After <i>cum</i> comes the ablative.",
            "fortium": "<i>Fortium</i> is the genitive plural, “of” several. The English has no “of”."
          },
          clues: [
            { say: "<i>Fīliīs</i> are several.", eliminates: "fortī" },
            { say: "After <i>cum</i>, the ablative.", eliminates: "fortēs" }
          ],
          why: "“With his brave sons”: <i>fīliīs</i> is ablative and plural after <i>cum</i>, so <b>fortibus</b>. <i>Fortibus</i> is the dative and the ablative of several." },
        { id: "c16-fort-12", type: "choice", shuffle: true,
          prompt: "Which form of <i>fortis</i> is the ablative singular?",
          options: forms(["fortī", "forte", "fortibus", "fortium"]), answer: "fortī",
          whyNot: {
            "forte": "<i>Forte</i> is the neuter’s subject or object form. Adjectives like <i>fortis</i> have <b>-ī</b> in the ablative singular.",
            "fortibus": "<i>Fortibus</i> is the dative or ablative plural. The question asks for one.",
            "fortium": "<i>Fortium</i> is the genitive plural, “of” several. The question asks for the ablative of one."
          },
          clues: [
            { say: "Singular: not a form for several.", eliminates: "fortibus" },
            { say: "<i>Forte</i> is the neuter’s subject and object form.", eliminates: "forte" }
          ],
          why: "Adjectives like <i>fortis</i> have <b>-ī</b> in the ablative singular, in every gender: <b>fortī</b>. The chart of <i>fortis</i> in your Notebook shows it." },
        { id: "c16-fort-13", type: "choice", shuffle: true, gap: true,
          prompt: "“We give a gift to the <u>brave</u> students.”" + GAP_PROMPT,
          words: [n("Discipulīs", "dat", "discipulus"), T(AJ("fortibus", "dat", "fortis", "Discipulīs")), n("dōnum", "acc", "dōnum"), P(v("damus", "dō", "we give"), ".")],
          translation: "We give a gift to the <b>brave</b> students.",
          options: forms(["fortibus", "fortī", "fortēs", "fortium"]), answer: "fortibus",
          whyNot: {
            "fortī": "<i>Fortī</i> is the dative or ablative of one. <i>Discipulīs</i> are several.",
            "fortēs": "<i>Fortēs</i> is a subject or object form. We are the subject, <i>dōnum</i> the object; the students receive it.",
            "fortium": "<i>Fortium</i> is the genitive plural, “of” several. The English says “to the brave students”."
          },
          clues: [
            { say: "<i>Discipulīs</i> are several.", eliminates: "fortī" },
            { say: "The gift is the object, not the students.", eliminates: "fortēs" }
          ],
          why: "“To the brave students”: <i>discipulīs</i> is dative and plural, so <b>fortibus</b>. <i>Fortibus</i> is the dative and the ablative of several, in every gender." },
        { id: "c16-fort-14", type: "choice", shuffle: true, gap: true,
          prompt: "“The queen praises the <u>brave</u> men.”" + GAP_PROMPT,
          words: [n("Rēgīna", "nom", "rēgīna"), n("virōs", "acc", "vir"), T(AJ("fortēs", "acc", "fortis", "virōs")), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The queen praises the <b>brave</b> men.",
          options: forms(["fortēs", "fortem", "fortia", "fortibus"]), answer: "fortēs",
          whyNot: {
            "fortem": "<i>Fortem</i> is the object form of one. <i>Virōs</i> are several.",
            "fortia": "<i>Fortia</i> is the neuter’s subject or object form for several. <i>Vir</i> is masculine.",
            "fortibus": "<i>Fortibus</i> is the dative or ablative of several. The men are the object: she praises them."
          },
          clues: [
            { say: "<i>Virōs</i> are several.", eliminates: "fortem" },
            { say: "<i>Vir</i> is masculine.", eliminates: "fortia" }
          ],
          why: "The queen praises the men: <i>virōs</i> is the object, masculine, several, so <b>fortēs</b>, the masculine or feminine subject and object form of several." }
      ]
    },
    /* ============================ FILE 2 ============================ */
    {
      id: "c16-match", n: 2, title: "Agree, Don’t Rhyme",
      blurb: "The same gender, number and case, not the same sound.",
      briefing: [
        { mood: "wave",
          say: "An adjective takes its noun’s gender, number and case. The endings need not look alike: <i>puerī fortēs</i>, <i>nauta fortis</i>, <i>bellum breve</i>." },
        { mood: "point",
          say: "Find the noun first and ask: masculine, feminine or neuter? One or several? Which case?" },
        { mood: "think", show: "recap",
          say: "It works both ways: <i>rēx bonus</i>, <i>virtūs magna</i>. An adjective like <i>magnus</i> keeps its own endings beside a noun of the third declension." },
        { mood: "point",
          say: "Sometimes you find the noun from the adjective: <i>fortī</i> needs a dative or ablative of one." },
        { mood: "search",
          say: "Let’s match them, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "puerī fortēs; nauta fortis" },
          { k: "acc", text: "bellum breve; puellās fortēs" },
          { k: "abl", text: "cum amīcō fortī" },
          { k: "nom", text: "rēx bonus, virtūs magna" }
        ]
      },
      questions: [
        { id: "c16-match-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>brave</u> boys help the farmer.”" + GAP_PROMPT,
          words: [n("Puerī", "nom", "puer"), T(AJ("fortēs", "nom", "fortis", "Puerī")), n("agricolam", "acc", "agricola"), P(v("iuvant", "iuvō", "help"), ".")],
          translation: "The <b>brave</b> boys help the farmer.",
          options: forms(["fortēs", "fortī", "fortia", "fortium"]), answer: "fortēs",
          whyNot: {
            "fortī": "<i>Fortī</i> rhymes with <i>puerī</i>, but it is the dative or ablative of one. The boys are several, the subject.",
            "fortia": "<i>Fortia</i> is the neuter’s subject or object form for several. <i>Puer</i> is masculine.",
            "fortium": "<i>Fortium</i> is the genitive plural, “of” several. The English has no “of”."
          },
          clues: [
            { say: "<i>Puer</i> is masculine.", eliminates: "fortia" },
            { say: "The boys are the subject.", eliminates: "fortī" }
          ],
          why: "The boys help: <i>puerī</i> is masculine, several, the subject form, so <b>fortēs</b>. Agree, don’t rhyme: the endings need not look alike." },
        { id: "c16-match-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The queen expects a <u>short</u> war.”" + GAP_PROMPT,
          words: [n("Rēgīna", "nom", "rēgīna"), n("bellum", "acc", "bellum"), T(AJ("breve", "acc", "brevis", "bellum")), P(v("exspectat", "exspectō", "expects"), ".")],
          translation: "The queen expects a <b>short</b> war.",
          options: forms(["breve", "brevem", "brevia", "brevī"]), answer: "breve",
          whyNot: {
            "brevem": "<i>Brevem</i> rhymes with <i>bellum</i>, but it is a masculine or feminine object form. <i>Bellum</i> is neuter.",
            "brevia": "<i>Brevia</i> is the neuter’s subject or object form for several. Here there is one war.",
            "brevī": "<i>Brevī</i> is the dative or ablative of one. The war is the object: she expects it."
          },
          clues: [
            { say: "One war: not a form for several.", eliminates: "brevia" },
            { say: "<i>Bellum</i> is neuter.", eliminates: "brevem" }
          ],
          why: "She expects a war: <i>bellum</i> is the object, neuter, one, so <b>breve</b>. The neuter’s object form is its subject form. Agree, don’t rhyme." },
        { id: "c16-match-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl comes with her <u>brave</u> friend.”" + GAP_PROMPT,
          words: [n("Puella", "nom", "puella"), CUM(), AFTER(n("amīcō", "abl", "amīcus"), "cum"), T(AJ("fortī", "abl", "fortis", "amīcō")), P(v("venit", "veniō", "comes"), ".")],
          translation: "The girl comes with her <b>brave</b> friend.",
          options: forms(["fortī", "forte", "fortem", "fortibus"]), answer: "fortī",
          whyNot: {
            "forte": "<i>Forte</i> is the neuter’s subject or object form. Adjectives like <i>fortis</i> have <b>-ī</b> in the ablative singular.",
            "fortem": "<i>Fortem</i> is the object form. After <i>cum</i> comes the ablative.",
            "fortibus": "<i>Fortibus</i> is the dative or ablative of several. Here there is one friend."
          },
          clues: [
            { say: "One friend: not a form for several.", eliminates: "fortibus" },
            { say: "After <i>cum</i>, the ablative.", eliminates: "fortem" }
          ],
          why: "<i>Amīcō</i> is ablative after <i>cum</i>, masculine, one: <b>fortī</b>. <i>Amīcō</i> ends in <b>-ō</b>, <i>fortī</i> in <b>-ī</b>: agree, don’t rhyme." },
        { id: "c16-match-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>brave</u> sailor loves his country.”" + GAP_PROMPT,
          words: [n("Nauta", "nom", "nauta"), T(AJ("fortis", "nom", "fortis", "Nauta")), n("patriam", "acc", "patria"), P(v("amat", "amō", "loves"), ".")],
          translation: "The <b>brave</b> sailor loves his country.",
          options: forms(["fortis", "fortia", "forte", "fortēs"]), answer: "fortis",
          whyNot: {
            "fortia": "<i>Fortia</i> ends in <b>-a</b> like <i>nauta</i>, but it is a neuter form for several, subject or object. One sailor here.",
            "forte": "<i>Forte</i> is the neuter’s subject or object form. <i>Nauta</i> is masculine, though it ends in <b>-a</b>.",
            "fortēs": "<i>Fortēs</i> is the subject or object form of several. Here there is one sailor."
          },
          clues: [
            { say: "One sailor: not a form for several.", eliminates: "fortēs" },
            { say: "<i>Nauta</i> is masculine.", eliminates: "forte" }
          ],
          why: "The sailor loves: <i>nauta</i> is the subject, one, so <b>fortis</b>, which serves a masculine and a feminine alike. Agree, don’t rhyme." },
        { id: "c16-match-5", type: "choice", shuffle: true, gap: true,
          prompt: "“Today we praise the <u>brave</u> girls.”" + GAP_PROMPT,
          words: [HODIE(true), n("puellās", "acc", "puella"), T(AJ("fortēs", "acc", "fortis", "puellās")), P(v("laudāmus", "laudō", "we praise"), ".")],
          translation: "Today we praise the <b>brave</b> girls.",
          options: forms(["fortēs", "fortis", "fortem", "fortia"]), answer: "fortēs",
          whyNot: {
            "fortis": "<i>Fortis</i> ends in <b>-s</b> like <i>puellās</i>, but is a subject form of one, or “of”. <i>Puellās</i> is the object; no “of”.",
            "fortem": "<i>Fortem</i> is the object form of one. <i>Puellās</i> are several.",
            "fortia": "<i>Fortia</i> is the neuter’s subject or object form for several. <i>Puella</i> is feminine."
          },
          clues: [
            { say: "<i>Puella</i> is feminine.", eliminates: "fortia" },
            { say: "<i>Puellās</i> are several.", eliminates: "fortem" }
          ],
          why: "We praise the girls: <i>puellās</i> is the object, feminine, several, so <b>fortēs</b>. <i>Puellās</i> ends in <b>-ās</b>, <i>fortēs</i> in <b>-ēs</b>: agree, don’t rhyme." },
        { id: "c16-match-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The king avoids <u>difficult</u> wars.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), n("bella", "acc", "bellum"), T(AJ("difficilia", "acc", "difficilis", "bella")), P(v("vītat", "vītō", "avoids"), ".")],
          translation: "The king avoids <b>difficult</b> wars.",
          options: forms(["difficilia", "difficilēs", "difficile", "difficilium"]), answer: "difficilia",
          whyNot: {
            "difficilēs": "<i>Difficilēs</i> is the masculine or feminine form for several, subject or object. <i>Bellum</i> is neuter.",
            "difficile": "<i>Difficile</i> is the neuter’s subject or object form for one. <i>Bella</i> are several.",
            "difficilium": "<i>Difficilium</i> is the genitive plural, “of” several. The English has no “of”."
          },
          clues: [
            { say: "Several wars: not a form for one.", eliminates: "difficile" },
            { say: "<i>Bellum</i> is neuter.", eliminates: "difficilēs" }
          ],
          why: "The king avoids wars: <i>bella</i> is the object, neuter, several, so <b>difficilia</b>. <i>Bella</i> ends in <b>-a</b>, <i>difficilia</i> in <b>-ia</b>: agree, don’t rhyme." },
        { id: "c16-match-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The woman gives a book to the brave <u>student</u>.”" + GAP_PROMPT,
          words: [n("Fēmina", "nom", "fēmina"), T(n("discipulō", "dat", "discipulus")), AJ("fortī", "dat", "fortis", "discipulō"), n("librum", "acc", "liber"), P(v("dat", "dō", "gives"), ".")],
          translation: "The woman gives a book to the brave <b>student</b>.",
          options: forms(["discipulō", "discipulī", "discipulum", "discipulīs"]), answer: "discipulō",
          whyNot: {
            "discipulī": "<i>Discipulī</i> rhymes with <i>fortī</i>, but it is “of the student” or “the students”. Here <i>fortī</i> is “to” one.",
            "discipulum": "<i>Discipulum</i> is the object form. The object is <i>librum</i>; the student receives it.",
            "discipulīs": "<i>Discipulīs</i> is the dative or ablative of several. <i>Fortī</i> is one."
          },
          clues: [
            { say: "The object is <i>librum</i>.", eliminates: "discipulum" },
            { say: "<i>Fortī</i> is one, not several.", eliminates: "discipulīs" }
          ],
          why: "<i>Fortī</i> is the dative or ablative of one, and the English says “to the student”: <b>discipulō</b>, dative, one. Agree, don’t rhyme." },
        { id: "c16-match-8", type: "choice", shuffle: true, gap: true,
          prompt: "“We praise the gift of the brave <u>girl</u>.”" + GAP_PROMPT,
          words: [n("Dōnum", "acc", "dōnum"), T(n("puellae", "gen", "puella")), AJ("fortis", "gen", "fortis", "puellae"), P(v("laudāmus", "laudō", "we praise"), ".")],
          translation: "We praise the gift of the brave <b>girl</b>.",
          options: forms(["puellae", "puellīs", "puellam", "puella"]), answer: "puellae",
          whyNot: {
            "puellīs": "<i>Puellīs</i> rhymes with <i>fortis</i>, but it is “to the girls” or “with the girls”. Here <i>fortis</i> is “of” one.",
            "puellam": "<i>Puellam</i> is the object form. The object is <i>dōnum</i>, the gift.",
            "puella": "<i>Puella</i> is the subject form. The English says “of the girl”, and the subject is “we”."
          },
          clues: [
            { say: "The object is <i>dōnum</i>.", eliminates: "puellam" },
            { say: "The English says “of the girl”.", eliminates: "puella" }
          ],
          why: "Here <i>fortis</i> is “of” one, and the English says “of the girl”: <b>puellae</b>, genitive, feminine, one. Agree, don’t rhyme." },
        { id: "c16-match-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The mother hears the words of her brave <u>sons</u>.”" + GAP_PROMPT,
          words: [n("Māter", "nom", "māter"), n("verba", "acc", "verbum"), T(n("fīliōrum", "gen", "fīlius")), AJ("fortium", "gen", "fortis", "fīliōrum"), P(v("audit", "audiō", "hears"), ".")],
          translation: "The mother hears the words of her brave <b>sons</b>.",
          options: forms(["fīliōrum", "fīlium", "fīliīs", "fīliī"]), answer: "fīliōrum",
          whyNot: {
            "fīlium": "<i>Fīlium</i> rhymes with <i>fortium</i>, but it is the object form of one son. The object is <i>verba</i>.",
            "fīliīs": "<i>Fīliīs</i> is the dative or ablative of several. <i>Fortium</i> is “of” several.",
            "fīliī": "<i>Fīliī</i> is “of the son”, or “the sons” as the subject. <i>Fortium</i> is “of” several."
          },
          clues: [
            { say: "The object is <i>verba</i>.", eliminates: "fīlium" },
            { say: "<i>Fortium</i> is “of” several.", eliminates: "fīliī" }
          ],
          why: "<i>Fortium</i> is the genitive plural, “of” several, and the English says “of her sons”: <b>fīliōrum</b>. Agree, don’t rhyme." },
        { id: "c16-match-10", type: "choice", shuffle: true,
          prompt: "Which word does the highlighted <i>dulcem</i> describe?",
          words: [n("Rēgīna", "nom", "rēgīna"), n("fīliō", "dat", "fīlius"), n("magistrī", "gen", "magister"), T(AJ("dulcem", "acc", "dulcis", "rosam")), n("rosam", "acc", "rosa"), P(v("dat", "dō", "gives"), ".")],
          translation: "The queen gives the teacher’s son a <b>sweet</b> rose.",
          options: forms(["rosam", "Rēgīna", "fīliō", "magistrī"]), answer: "rosam",
          whyNot: {
            "Rēgīna": "<i>Rēgīna</i> is the subject form, feminine, one. Beside it the adjective would be <i>dulcis</i>.",
            "fīliō": "<i>Fīliō</i> is the dative or ablative of one. Beside it the adjective would be <i>dulcī</i>.",
            "magistrī": "<i>Magistrī</i> is “of the teacher”, or the subject form of several: then <i>dulcis</i> or <i>dulcēs</i>."
          },
          clues: [
            { say: "<i>Dulcem</i> is an object form: not the subject.", eliminates: "Rēgīna" },
            { say: "<i>Fīliō</i> is the dative or ablative.", eliminates: "fīliō" }
          ],
          why: "<i>Dulcem</i> is the object form of one, masculine or feminine. The one noun with all three is <b>rosam</b>: feminine, one, the object." },
        { id: "c16-match-11", type: "choice", shuffle: true,
          prompt: "Which word does the highlighted <i>fortēs</i> describe?",
          words: [n("Nautae", "nom", "nauta"), T(AJ("fortēs", "nom", "fortis", "Nautae")), n("fīliō", "dat", "fīlius"), n("rēgis", "gen", "rēx"), n("librum", "acc", "liber"), P(v("dant", "dō", "give"), ".")],
          translation: "The <b>brave</b> sailors give the king’s son a book.",
          options: forms(["Nautae", "fīliō", "rēgis", "librum"]), answer: "Nautae",
          whyNot: {
            "fīliō": "<i>Fīliō</i> is the dative or ablative of one. Beside it the adjective would be <i>fortī</i>.",
            "rēgis": "<i>Rēgis</i> is “of the king”, the genitive of one. Beside it the adjective would be <i>fortis</i>.",
            "librum": "<i>Librum</i> is the object form of one. Beside it the adjective would be <i>fortem</i>."
          },
          clues: [
            { say: "<i>Fortēs</i> is plural, and <i>librum</i> is one book.", eliminates: "librum" },
            { say: "<i>Rēgis</i> is “of the king”: one.", eliminates: "rēgis" }
          ],
          why: "<i>Fortēs</i> is the subject or object form of several, masculine or feminine. The one noun that fits is <b>nautae</b>, the subject: “the brave sailors”." },
        { id: "c16-match-12", type: "choice", shuffle: true,
          prompt: "Which word does the highlighted <i>facilem</i> describe?",
          words: [n("Fīliae", "nom", "fīlia"), n("viam", "acc", "via"), T(AJ("facilem", "acc", "facilis", "viam")), n("puerō", "dat", "puer"), P(v("dēmōnstrant", "dēmōnstrō", "show"), ".")],
          translation: "The daughters show the boy an <b>easy</b> road.",
          options: forms(["viam", "Fīliae", "puerō"]), answer: "viam",
          whyNot: {
            "Fīliae": "<i>Fīliae</i> is the subject form of several, or “of” or “to” one daughter: then <i>facilēs</i>, <i>facilis</i> or <i>facilī</i>.",
            "puerō": "<i>Puerō</i> is the dative or ablative of one. Beside it the adjective would be <i>facilī</i>."
          },
          clues: [
            { say: "<i>Facilem</i> is an object form; <i>puerō</i> is not.", eliminates: "puerō" },
            { say: "Partners share gender, number and case. Which noun is an object form too?" }
          ],
          why: "<i>Facilem</i> is the object form of one, masculine or feminine. The one noun with all three is <b>viam</b>: feminine, one, the object." },
        { id: "c16-match-13", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>good</u> king rules the country.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), T(AJ("bonus", "nom", "bonus", "Rēx")), n("patriam", "acc", "patria"), P(v("regit", "regō", "rules"), ".")],
          translation: "The <b>good</b> king rules the country.",
          options: forms(["bonus", "bonum", "bona", "bonī"]), answer: "bonus",
          whyNot: {
            "bonum": "<i>Bonum</i> is the masculine object form, or the neuter’s subject or object form. <i>Rēx</i> is a masculine subject.",
            "bona": "<i>Bona</i> is the feminine subject form, or the neuter’s form for several. <i>Rēx</i> is masculine and one.",
            "bonī": "<i>Bonī</i> is “of” one, or the subject form of several. Here there is one king, the subject."
          },
          clues: [
            { say: "<i>Rēx</i> is masculine.", eliminates: "bona" },
            { say: "One king: not a form for several, and no “of”.", eliminates: "bonī" }
          ],
          why: "The king rules: <i>rēx</i> is the subject, masculine, one, so <b>bonus</b>. An adjective like <i>magnus</i> keeps its own endings beside a noun of the third declension." },
        { id: "c16-match-14", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Great</u> courage helps the sailors.”" + GAP_PROMPT,
          words: [n("Virtūs", "nom", "virtūs"), T(AJ("magna", "nom", "magnus", "Virtūs")), n("nautās", "acc", "nauta"), P(v("iuvat", "iuvō", "helps"), ".")],
          translation: "<b>Great</b> courage helps the sailors.",
          options: forms(["magna", "magnus", "magnum", "magnam"]), answer: "magna",
          whyNot: {
            "magnus": "<i>Magnus</i> ends like <i>virtūs</i>, but it is masculine, and <i>virtūs</i> is feminine.",
            "magnum": "<i>Magnum</i> is the masculine object form, or the neuter’s subject or object form. <i>Virtūs</i> is feminine.",
            "magnam": "<i>Magnam</i> is the feminine object form. <i>Virtūs</i> is the subject: courage helps."
          },
          clues: [
            { say: "<i>Virtūs</i> is feminine.", eliminates: "magnus" },
            { say: "Courage is the subject: it helps.", eliminates: "magnam" }
          ],
          why: "Courage helps: <i>virtūs</i> is the subject, feminine, one, so <b>magna</b>. An adjective like <i>magnus</i> keeps its own endings beside a noun of the third declension." }
      ]
    },
    /* ============================ FILE 3 ============================ */
    {
      id: "c16-acer", n: 3, title: "Three Endings: ācer, celer", notebook: "c16-acer",
      blurb: "ācer, ācris, ācre: three only in the subject form.",
      briefing: [
        { mood: "wave",
          say: "<i>Ācer</i> has three subject forms of one: <i>ācer</i> with a masculine, <i>ācris</i> with a feminine, <i>ācre</i> with a neuter. So does <i>celer</i>, “swift”." },
        { mood: "think", show: "recap",
          say: "Only the subject form of one has three. In its other forms <i>ācer</i> goes like <i>fortis</i>: <i>ācrem</i>, <i>ācrī</i>, <i>ācrēs</i>, <i>ācria</i>, <i>ācrium</i>." },
        { mood: "point",
          say: "Mind the base. <i>Ācer</i> drops its e (<i>ācr-</i>: <i>ācrem</i>); <i>celer</i> keeps it (<i>celer-</i>: <i>celerem</i>). The feminine shows which." },
        { mood: "point", point: "notebook", chart: "c16-acer",
          say: "The chart of <i>ācer</i> is in your <b>Notebook</b>." },
        { mood: "search",
          say: "Let’s find the right one of three, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "discipulus ācer, tempestās ācris, bellum ācre" },
          { k: "nom", text: "puer celer, puella celeris, animal celere" },
          { k: "acc", text: "ācrem, celerem" },
          { k: "dat", text: "ācrī (the ablative too)" },
          { k: "gen", text: "ācris; ācrium" }
        ]
      },
      questions: [
        { id: "c16-acer-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>keen</u> student loves books.”" + GAP_PROMPT,
          words: [n("Discipulus", "nom", "discipulus"), T(AJ("ācer", "nom", "ācer", "Discipulus")), n("librōs", "acc", "liber"), P(v("amat", "amō", "loves"), ".")],
          translation: "The <b>keen</b> student loves books.",
          options: forms(["ācer", "ācris", "ācre", "ācrem"]), answer: "ācer",
          whyNot: {
            "ācris": "<i>Ācris</i> is the feminine subject form, or “of”. <i>Discipulus</i> is masculine; the English has no “of”.",
            "ācre": "<i>Ācre</i> is the neuter’s subject or object form. <i>Discipulus</i> is masculine.",
            "ācrem": "<i>Ācrem</i> is the object form. <i>Discipulus</i> is the subject: the student loves."
          },
          clues: [
            { say: "<i>Discipulus</i> is masculine, not neuter.", eliminates: "ācre" },
            { say: "The student is the subject: he loves books.", eliminates: "ācrem" }
          ],
          why: "<i>Discipulus</i> is masculine, and the student is the subject: <b>ācer</b>, the masculine of the three subject forms <i>ācer</i>, <i>ācris</i>, <i>ācre</i>." },
        { id: "c16-acer-2", type: "choice", shuffle: true, gap: true,
          prompt: "“A <u>fierce</u> storm frightens the sailors.”" + GAP_PROMPT,
          words: [n("Tempestās", "nom", "tempestās"), T(AJ("ācris", "nom", "ācer", "Tempestās", FIERCE)), n("nautās", "acc", "nauta"), P(v("terret", "terreō", "frightens"), ".")],
          translation: "A <b>fierce</b> storm frightens the sailors.",
          options: forms(["ācris", "ācer", "ācre", "ācrem"]), answer: "ācris",
          whyNot: {
            "ācer": "<i>Ācer</i> is the masculine subject form. <i>Tempestās</i> is feminine.",
            "ācre": "<i>Ācre</i> is the neuter’s subject or object form. <i>Tempestās</i> is feminine.",
            "ācrem": "<i>Ācrem</i> is the object form. <i>Tempestās</i> is the subject: the storm frightens."
          },
          clues: [
            { say: "The storm is the subject: not the object form.", eliminates: "ācrem" },
            { say: "<i>Tempestās</i> is feminine: not the masculine <i>ācer</i>.", eliminates: "ācer" }
          ],
          why: "<i>Tempestās</i> is feminine, and the storm is the subject: <b>ācris</b>, the feminine of the three subject forms. Here <i>ācer</i> is “fierce”." },
        { id: "c16-acer-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailors fear a <u>fierce</u> war.”" + GAP_PROMPT,
          words: [n("Nautae", "nom", "nauta"), n("bellum", "acc", "bellum"), T(AJ("ācre", "acc", "ācer", "bellum", FIERCE)), P(v("timent", "timeō", "fear"), ".")],
          translation: "The sailors fear a <b>fierce</b> war.",
          options: forms(["ācre", "ācrem", "ācer", "ācria"]), answer: "ācre",
          whyNot: {
            "ācrem": "<i>Ācrem</i> rhymes with <i>bellum</i>, but it is the object form of a masculine or feminine noun. <i>Bellum</i> is neuter.",
            "ācer": "<i>Ācer</i> is the masculine subject form. <i>Bellum</i> is neuter, and here it is the object.",
            "ācria": "<i>Ācria</i> is the neuter’s subject or object form for several. Here there is one war."
          },
          clues: [
            { say: "One war: not a form for several.", eliminates: "ācria" },
            { say: "<i>Bellum</i> is neuter: not a masculine or feminine object form.", eliminates: "ācrem" }
          ],
          why: "The sailors fear a war: <i>bellum</i> is the object, neuter, one, so <b>ācre</b>. The neuter’s object form is the same as its subject form." },
        { id: "c16-acer-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>swift</u> boy runs to the gate.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), T(AJ("celer", "nom", "celer", "Puer")), AD(), AFTER(n("portam", "acc", "porta"), "ad"), P(v("currit", "currō", "runs"), ".")],
          translation: "The <b>swift</b> boy runs to the gate.",
          options: forms(["celer", "celeris", "celere", "celerēs"]), answer: "celer",
          whyNot: {
            "celeris": "<i>Celeris</i> is the feminine subject form, or “of”. <i>Puer</i> is masculine; the English has no “of”.",
            "celere": "<i>Celere</i> is the neuter’s subject or object form. <i>Puer</i> is masculine.",
            "celerēs": "<i>Celerēs</i> is the subject or object form of several. Here there is one boy."
          },
          clues: [
            { say: "One boy: not a form for several.", eliminates: "celerēs" },
            { say: "<i>Puer</i> is masculine, not neuter.", eliminates: "celere" }
          ],
          why: "<i>Puer</i> is masculine, and the boy is the subject: <b>celer</b>, the masculine of the three subject forms <i>celer</i>, <i>celeris</i>, <i>celere</i>." },
        { id: "c16-acer-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>swift</u> girl runs with her friends.”" + GAP_PROMPT,
          words: [n("Puella", "nom", "puella"), T(AJ("celeris", "nom", "celer", "Puella")), CUM(), AFTER(n("amīcīs", "abl", "amīcus"), "cum"), P(v("currit", "currō", "runs"), ".")],
          translation: "The <b>swift</b> girl runs with her friends.",
          options: forms(["celeris", "celer", "celere", "celerem"]), answer: "celeris",
          whyNot: {
            "celer": "<i>Celer</i> is the masculine subject form. <i>Puella</i> is feminine.",
            "celere": "<i>Celere</i> is the neuter’s subject or object form. <i>Puella</i> is feminine.",
            "celerem": "<i>Celerem</i> is the object form. <i>Puella</i> is the subject: the girl runs."
          },
          clues: [
            { say: "The girl is the subject: not the object form.", eliminates: "celerem" },
            { say: "<i>Puella</i> is feminine: not the masculine <i>celer</i>.", eliminates: "celer" }
          ],
          why: "<i>Puella</i> is feminine, and the girl is the subject: <b>celeris</b>, the feminine of the three subject forms. It keeps the e of <i>celer</i>." },
        { id: "c16-acer-6", type: "choice", shuffle: true, gap: true,
          prompt: "“A <u>swift</u> animal runs in the field.”" + GAP_PROMPT,
          words: [n("Animal", "nom", "animal"), T(AJ("celere", "nom", "celer", "Animal")), IN(), AFTER(n("agrō", "abl", "ager"), "in"), P(v("currit", "currō", "runs"), ".")],
          translation: "A <b>swift</b> animal runs in the field.",
          options: forms(["celere", "celer", "celerem", "celeria"]), answer: "celere",
          whyNot: {
            "celer": "<i>Celer</i> is the masculine subject form. <i>Animal</i> is neuter.",
            "celerem": "<i>Celerem</i> is the object form of a masculine or feminine noun. <i>Animal</i> is neuter, and the subject.",
            "celeria": "<i>Celeria</i> is the neuter’s subject or object form for several. Here there is one animal."
          },
          clues: [
            { say: "One animal: not a form for several.", eliminates: "celeria" },
            { say: "<i>Animal</i> is neuter: not the masculine <i>celer</i>.", eliminates: "celer" }
          ],
          why: "<i>Animal</i> is neuter, and the animal is the subject: <b>celere</b>, the neuter of the three subject forms, as <i>forte</i> is for <i>fortis</i>." },
        { id: "c16-acer-7", type: "choice", shuffle: true,
          prompt: "<i>Ācrem</i> is a form of which word?",
          options: forms(["ācer, ācris, ācre", "ager, agrī, m.", "celer, celeris, celere", "acerbus, acerba, acerbum"]), answer: "ācer, ācris, ācre",
          whyNot: {
            "ager, agrī, m.": "<i>Ager</i>, “field”, is a noun: its object form is <i>agrum</i>, not <i>ācrem</i>.",
            "celer, celeris, celere": "<i>Celer</i> keeps its e: its object form is <i>celerem</i>.",
            "acerbus, acerba, acerbum": "<i>Acerbus</i>, “harsh”, goes like <i>magnus</i>: its masculine object form is <i>acerbum</i>."
          },
          clues: [
            { say: "<i>Ager</i> is a noun, “field”: its object form is <i>agrum</i>.", eliminates: "ager, agrī, m." },
            { say: "<i>Acerbus</i> goes like <i>magnus</i>.", eliminates: "acerbus, acerba, acerbum" }
          ],
          why: "<i>Ācrem</i> is <i>ācr-</i> + <b>-em</b>: <i>ācer</i> drops its e, as <i>pulcher</i> does, and the feminine <i>ācris</i> shows it. So <b>ācer, ācris, ācre</b>." },
        { id: "c16-acer-8", type: "choice", shuffle: true,
          prompt: "<i>Celerem</i> is a form of which word?",
          options: forms(["celer, celeris, celere", "ācer, ācris, ācre", "miser, misera, miserum", "pulcher, pulchra, pulchrum"]), answer: "celer, celeris, celere",
          whyNot: {
            "ācer, ācris, ācre": "<i>Ācer</i> drops its e: its object form is <i>ācrem</i>, not <i>celerem</i>.",
            "miser, misera, miserum": "<i>Miser</i> keeps its e, but it goes like <i>magnus</i>: its masculine object form is <i>miserum</i>.",
            "pulcher, pulchra, pulchrum": "<i>Pulcher</i> drops its e and goes like <i>magnus</i>: its masculine object form is <i>pulchrum</i>."
          },
          clues: [
            { say: "<i>Pulcher</i> drops its e: <i>pulchra</i>.", eliminates: "pulcher, pulchra, pulchrum" },
            { say: "<i>Miser</i> goes like <i>magnus</i>: <i>miserum</i>.", eliminates: "miser, misera, miserum" }
          ],
          why: "<i>Celerem</i> is <i>celer-</i> + <b>-em</b>: <i>celer</i> keeps its e, as <i>līber</i> does, and the feminine <i>celeris</i> shows it. So <b>celer, celeris, celere</b>." },
        { id: "c16-acer-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher thinks about the <u>keen</u> student.”" + GAP_PROMPT,
          words: [n("Magister", "nom", "magister"), DE(), AFTER(n("discipulā", "abl", "discipulus"), "dē"), T(AJ("ācrī", "abl", "ācer", "discipulā")), P(v("cōgitat", "cōgitō", "thinks"), ".")],
          translation: "The teacher thinks about the <b>keen</b> student.",
          options: forms(["ācrī", "ācre", "ācrem", "ācris"]), answer: "ācrī",
          whyNot: {
            "ācre": "<i>Ācre</i> is the neuter’s subject or object form. Adjectives like <i>fortis</i> have <b>-ī</b> in the ablative singular.",
            "ācrem": "<i>Ācrem</i> is the object form. Here <i>dē</i> takes the ablative.",
            "ācris": "<i>Ācris</i> is the feminine subject form, or “of”. Here <i>dē</i> takes the ablative; the English has no “of”."
          },
          clues: [
            { say: "After <i>dē</i>, the ablative: not the object form.", eliminates: "ācrem" },
            { say: "The English has no “of”, and the teacher is the subject.", eliminates: "ācris" }
          ],
          why: "“About the keen student”: <i>discipulā</i> is ablative after <i>dē</i>, so <b>ācrī</b>. In its other forms <i>ācer</i> goes like <i>fortis</i>: <b>-ī</b>." },
        { id: "c16-acer-10", type: "choice", shuffle: true, gap: true,
          prompt: "“I praise the work <u>of the keen</u> students.”" + GAP_PROMPT,
          words: [n("Labōrem", "acc", "labor"), n("discipulōrum", "gen", "discipulus"), T(AJ("ācrium", "gen", "ācer", "discipulōrum")), P(v("laudō", "laudō", "I praise"), ".")],
          translation: "I praise the work <b>of the keen</b> students.",
          options: forms(["ācrium", "ācrēs", "ācris", "ācribus"]), answer: "ācrium",
          whyNot: {
            "ācrēs": "<i>Ācrēs</i> is the subject or object form of several. The English says “of the keen students”.",
            "ācris": "<i>Ācris</i> is the genitive of one, or the feminine subject form. <i>Discipulōrum</i> is “of” several.",
            "ācribus": "<i>Ācribus</i> is the dative or ablative of several. The English says “of”."
          },
          clues: [
            { say: "Several students: not a form of one.", eliminates: "ācris" },
            { say: "“Of the keen students”: not “to” or “with”.", eliminates: "ācribus" }
          ],
          why: "“Of the keen students”: <i>discipulōrum</i> is genitive plural, so <b>ācrium</b>, as <i>fortium</i>. The noun has <b>-ōrum</b>, the adjective <b>-ium</b>." },
        { id: "c16-acer-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>swift</u> sailors come to the gate.”" + GAP_PROMPT,
          words: [n("Nautae", "nom", "nauta"), T(AJ("celerēs", "nom", "celer", "Nautae")), AD(), AFTER(n("portam", "acc", "porta"), "ad"), P(v("veniunt", "veniō", "come"), ".")],
          translation: "The <b>swift</b> sailors come to the gate.",
          options: forms(["celerēs", "celer", "celere", "celeribus"]), answer: "celerēs",
          whyNot: {
            "celer": "<i>Celer</i> is the masculine subject form of one. <i>Nautae</i> are several.",
            "celere": "<i>Celere</i> is the neuter’s subject or object form for one. <i>Nautae</i> are several sailors.",
            "celeribus": "<i>Celeribus</i> is the dative or ablative of several. The sailors are the subject: they come."
          },
          clues: [
            { say: "<i>Celer</i> is a form for one; the sailors are several.", eliminates: "celer" },
            { say: "The sailors are the subject: not the dative or ablative.", eliminates: "celeribus" }
          ],
          why: "The sailors come: <i>nautae</i> is the subject, masculine, several, so <b>celerēs</b>. <i>Nauta</i> is masculine, though it ends in <b>-a</b>." },
        { id: "c16-acer-12", type: "choice", shuffle: true,
          prompt: "Which form of <i>ācer</i> is the neuter’s subject form for several?",
          options: forms(["ācria", "ācrēs", "ācre", "ācrium"]), answer: "ācria",
          whyNot: {
            "ācrēs": "<i>Ācrēs</i> is the masculine or feminine form for several, subject or object, not the neuter’s.",
            "ācre": "<i>Ācre</i> is the neuter’s subject or object form for one. The question asks for several.",
            "ācrium": "<i>Ācrium</i> is the genitive plural, “of” several. The question asks for the subject form."
          },
          clues: [
            { say: "Several, not one.", eliminates: "ācre" },
            { say: "The neuter, not the masculine or feminine.", eliminates: "ācrēs" }
          ],
          why: "The neuter’s subject form for several is <b>ācria</b>, with <b>-ia</b>, as <i>fortia</i>; its object form is the same. The chart of <i>ācer</i> in your Notebook shows it." }
      ]
    },
    /* ============================ FILE 4 ============================ */
    {
      id: "c16-potens", n: 4, title: "One Ending: potēns, ingēns", notebook: "c16-potens",
      blurb: "One subject form in the singular; the genitive shows the base.",
      briefing: [
        { mood: "wave",
          say: "<i>Potēns</i>, “powerful”, and <i>ingēns</i>, “huge”, have one singular subject form for all genders: <i>rēx potēns</i>, <i>rēgīna potēns</i>, <i>remedium potēns</i>." },
        { mood: "think", show: "recap",
          say: "The genitive shows the base: <i>potēns, potentis</i>, base <i>potent-</i>: <i>potentem</i>, <i>potentī</i>, <i>potentēs</i>. So <i>ingēns, ingentis</i>: <i>ingent-</i>." },
        { mood: "point",
          say: "A neuter’s object form is its subject form: <i>Perīculum ingēns vītāmus</i>, “We avoid a huge danger.”" },
        { mood: "point", point: "notebook", chart: "c16-potens",
          say: "The other forms go like <i>fortis</i>. The chart is in your <b>Notebook</b>." },
        { mood: "search",
          say: "Find the base, then the ending, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "rēx potēns, rēgīna potēns, remedium potēns" },
          { k: "gen", text: "potentis (the base potent-)" },
          { k: "acc", text: "potentem; dōnum ingēns" },
          { k: "dat", text: "ingentī (the ablative too)" },
          { k: "nom", text: "potentēs, ingentia" }
        ]
      },
      questions: [
        { id: "c16-pot-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>powerful</u> king remains in Italy.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), T(AJ("potēns", "nom", "potēns", "Rēx")), IN(), AFTER(n("Italiā", "abl", "Italia"), "in"), P(v("manet", "(re)maneō", "remains"), ".")],
          translation: "The <b>powerful</b> king remains in Italy.",
          options: forms(["potēns", "potentem", "potentis", "potentēs"]), answer: "potēns",
          whyNot: {
            "potentem": "<i>Potentem</i> is the object form. <i>Rēx</i> is the subject: the king remains.",
            "potentis": "<i>Potentis</i> is the genitive, “of the powerful”. The English has no “of”.",
            "potentēs": "<i>Potentēs</i> is the subject or object form of several. Here there is one king."
          },
          clues: [
            { say: "One king: not a form for several.", eliminates: "potentēs" },
            { say: "The English has no “of”.", eliminates: "potentis" }
          ],
          why: "The king is the subject, one: <b>potēns</b>. In the singular it is the one subject form for all three genders: <i>rēx potēns</i>, <i>rēgīna potēns</i>, <i>remedium potēns</i>." },
        { id: "c16-pot-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The poet praises the <u>powerful</u> queens.”" + GAP_PROMPT,
          words: [n("Poēta", "nom", "poēta"), n("rēgīnās", "acc", "rēgīna"), T(AJ("potentēs", "acc", "potēns", "rēgīnās")), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The poet praises the <b>powerful</b> queens.",
          options: forms(["potentēs", "potentem", "potentia", "potentibus"]), answer: "potentēs",
          whyNot: {
            "potentem": "<i>Potentem</i> is the object form of one. <i>Rēgīnās</i> are several.",
            "potentia": "<i>Potentia</i> is the neuter’s subject or object form for several. <i>Rēgīna</i> is feminine.",
            "potentibus": "<i>Potentibus</i> is the dative or ablative of several. The queens are the object: the poet praises them."
          },
          clues: [
            { say: "Several queens: not a form for one.", eliminates: "potentem" },
            { say: "<i>Rēgīna</i> is feminine, not neuter.", eliminates: "potentia" }
          ],
          why: "The poet praises the queens: <i>rēgīnās</i> is the object, feminine, several. The base is <i>potent-</i>, from <i>potentis</i>: <b>potentēs</b>." },
        { id: "c16-pot-3", type: "choice", shuffle: true, gap: true,
          prompt: "“A <u>powerful</u> remedy helps the sailors.”" + GAP_PROMPT,
          words: [n("Remedium", "nom", "remedium"), T(AJ("potēns", "nom", "potēns", "Remedium")), n("nautās", "acc", "nauta"), P(v("iuvat", "iuvō", "helps"), ".")],
          translation: "A <b>powerful</b> remedy helps the sailors.",
          options: forms(["potēns", "potentem", "potentia", "potentis"]), answer: "potēns",
          whyNot: {
            "potentem": "<i>Potentem</i> is the object form of a masculine or feminine noun. <i>Remedium</i> is neuter, and the subject.",
            "potentia": "<i>Potentia</i> is the neuter’s subject or object form for several. Here there is one remedy.",
            "potentis": "<i>Potentis</i> is the genitive, “of the powerful”. The English has no “of”."
          },
          clues: [
            { say: "One remedy: not a form for several.", eliminates: "potentia" },
            { say: "The English has no “of”.", eliminates: "potentis" }
          ],
          why: "The remedy is the subject, neuter, one: <b>potēns</b>. In the singular, <i>potēns</i> has one subject form for all three genders: <i>remedium potēns</i>, <i>rēx potēns</i>." },
        { id: "c16-pot-4", type: "choice", shuffle: true,
          prompt: "<i>Potentem</i> is a form of which word?",
          options: forms(["potēns, potentis", "pars, partis", "ingēns, ingentis", "adulēscēns, adulēscentis"]), answer: "potēns, potentis",
          whyNot: {
            "pars, partis": "<i>Pars, partis</i>, “part”, is a noun with the base <i>part-</i>: its object form is <i>partem</i>.",
            "ingēns, ingentis": "<i>Ingēns, ingentis</i>, “huge”, has the base <i>ingent-</i>: its object form is <i>ingentem</i>.",
            "adulēscēns, adulēscentis": "<i>Adulēscēns</i>, “young man or woman”, is a noun with the base <i>adulēscent-</i>: <i>adulēscentem</i>."
          },
          clues: [
            { say: "<i>Partem</i> is the object form of <i>pars</i>.", eliminates: "pars, partis" },
            { say: "<i>Ingentem</i> is the object form of <i>ingēns</i>.", eliminates: "ingēns, ingentis" }
          ],
          why: "The genitive shows the base: <i>potentis</i>, base <i>potent-</i>. <i>Potent-</i> + <b>-em</b> is <i>potentem</i>, so <b>potēns, potentis</b>." },
        { id: "c16-pot-5", type: "choice", shuffle: true,
          prompt: "The entry of “huge” is <i>ingēns</i>, (gen.) ___. Which form fills the gap?",
          options: forms(["ingentis", "ingēns", "ingentem", "ingentium"]), answer: "ingentis",
          whyNot: {
            "ingēns": "<i>Ingēns</i> is the subject form of every gender, and the neuter’s object form. The entry gives the genitive.",
            "ingentem": "<i>Ingentem</i> is the object form of one, masculine or feminine. The entry gives the genitive.",
            "ingentium": "<i>Ingentium</i> is the genitive plural. The entry gives the genitive of one."
          },
          clues: [
            { say: "The entry gives the genitive, not the object form.", eliminates: "ingentem" },
            { say: "The genitive of one, not of several.", eliminates: "ingentium" }
          ],
          why: "<i>Ingēns</i> does not show its base, so the entry gives the genitive: <i>ingēns</i>, (gen.) <b>ingentis</b>. Take off <b>-is</b> and the base is left: <i>ingent-</i>." },
        { id: "c16-pot-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The boys have a <u>huge</u> gift.”" + GAP_PROMPT,
          words: [n("Puerī", "nom", "puer"), n("dōnum", "acc", "dōnum"), T(AJ("ingēns", "acc", "ingēns", "dōnum")), P(v("habent", "habeō", "have"), ".")],
          translation: "The boys have a <b>huge</b> gift.",
          options: forms(["ingēns", "ingentem", "ingentia", "ingentī"]), answer: "ingēns",
          whyNot: {
            "ingentem": "<i>Ingentem</i> is the object form of a masculine or feminine noun. <i>Dōnum</i> is neuter.",
            "ingentia": "<i>Ingentia</i> is the neuter’s subject or object form for several. Here there is one gift.",
            "ingentī": "<i>Ingentī</i> is the dative or ablative of one. The gift is the object: the boys have it."
          },
          clues: [
            { say: "One gift: not a form for several.", eliminates: "ingentia" },
            { say: "The gift is the object: not the dative or ablative.", eliminates: "ingentī" }
          ],
          why: "The boys have a gift: <i>dōnum</i> is the object, neuter, one. A neuter’s object form is its subject form: <b>ingēns</b>, as <i>dōnum</i> stays <i>dōnum</i>." },
        { id: "c16-pot-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The king gives <u>huge</u> gifts to the citizens.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), n("cīvibus", "dat", "cīvis"), n("dōna", "acc", "dōnum"), T(AJ("ingentia", "acc", "ingēns", "dōna")), P(v("dat", "dō", "gives"), ".")],
          translation: "The king gives <b>huge</b> gifts to the citizens.",
          options: forms(["ingentia", "ingentēs", "ingentem", "ingentium"]), answer: "ingentia",
          whyNot: {
            "ingentēs": "<i>Ingentēs</i> is the masculine or feminine form for several, subject or object. <i>Dōnum</i> is neuter.",
            "ingentem": "<i>Ingentem</i> is the object form of one, masculine or feminine. <i>Dōna</i> are several, and neuter.",
            "ingentium": "<i>Ingentium</i> is the genitive plural, “of” several. The English has no “of”."
          },
          clues: [
            { say: "<i>Dōna</i> are several: not a form for one.", eliminates: "ingentem" },
            { say: "<i>Dōnum</i> is neuter.", eliminates: "ingentēs" }
          ],
          why: "The king gives gifts: <i>dōna</i> is the object, neuter, several. The base <i>ingent-</i>, from <i>ingentis</i>, takes <b>-ia</b>, as <i>fortia</i>: <b>ingentia</b>." },
        { id: "c16-pot-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>powerful</u> queen avoids wars.”" + GAP_PROMPT,
          words: [n("Rēgīna", "nom", "rēgīna"), T(AJ("potēns", "nom", "potēns", "Rēgīna")), n("bella", "acc", "bellum"), P(v("vītat", "vītō", "avoids"), ".")],
          translation: "The <b>powerful</b> queen avoids wars.",
          options: forms(["potēns", "potentem", "potentis", "potentēs"]), answer: "potēns",
          whyNot: {
            "potentem": "<i>Potentem</i> is the object form. <i>Rēgīna</i> is the subject: the queen avoids.",
            "potentis": "<i>Potentis</i> is the genitive, “of the powerful”. The English has no “of”.",
            "potentēs": "<i>Potentēs</i> is the subject or object form of several. Here there is one queen."
          },
          clues: [
            { say: "One queen: not a form for several.", eliminates: "potentēs" },
            { say: "The queen is the subject: not the object form.", eliminates: "potentem" }
          ],
          why: "The queen is the subject, feminine, one: <b>potēns</b>, the same form as in <i>rēx potēns</i>. In the singular its one subject form serves all three genders." },
        { id: "c16-pot-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailors see the <u>huge</u> sky.”" + GAP_PROMPT,
          words: [n("Nautae", "nom", "nauta"), n("caelum", "acc", "caelum"), T(AJ("ingēns", "acc", "ingēns", "caelum")), P(v("vident", "videō", "see"), ".")],
          translation: "The sailors see the <b>huge</b> sky.",
          options: forms(["ingēns", "ingentem", "ingentia", "ingentium"]), answer: "ingēns",
          whyNot: {
            "ingentem": "<i>Ingentem</i> is the object form of a masculine or feminine noun. <i>Caelum</i> is neuter.",
            "ingentia": "<i>Ingentia</i> is the neuter’s subject or object form for several. Here there is one sky.",
            "ingentium": "<i>Ingentium</i> is the genitive plural, “of” several. The English has no “of”."
          },
          clues: [
            { say: "One sky: not a form for several.", eliminates: "ingentia" },
            { say: "The English has no “of”.", eliminates: "ingentium" }
          ],
          why: "The sailors see the sky: <i>caelum</i> is the object, neuter, one. A neuter’s object form is its subject form: <b>ingēns</b>, not <i>ingentem</i>." },
        { id: "c16-pot-10", type: "choice", shuffle: true, gap: true,
          prompt: "“We see the fields <u>of the powerful</u> men.”" + GAP_PROMPT,
          words: [n("Agrōs", "acc", "ager"), n("virōrum", "gen", "vir"), T(AJ("potentium", "gen", "potēns", "virōrum")), P(v("vidēmus", "videō", "we see"), ".")],
          translation: "We see the fields <b>of the powerful</b> men.",
          options: forms(["potentium", "potentis", "potentibus", "potentia"]), answer: "potentium",
          whyNot: {
            "potentis": "<i>Potentis</i> is the genitive of one. <i>Virōrum</i> is “of” several men.",
            "potentibus": "<i>Potentibus</i> is the dative or ablative of several. The English says “of”.",
            "potentia": "<i>Potentia</i> is the neuter’s subject or object form for several. <i>Vir</i> is masculine."
          },
          clues: [
            { say: "Several men: not a form of one.", eliminates: "potentis" },
            { say: "“Of the powerful men”: not “to” or “with”.", eliminates: "potentibus" }
          ],
          why: "“Of the powerful men”: <i>virōrum</i> is genitive plural. The base <i>potent-</i>, from <i>potentis</i>, takes <b>-ium</b>: <b>potentium</b>." },
        { id: "c16-pot-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The farmer remains in the <u>huge</u> field.”" + GAP_PROMPT,
          words: [n("Agricola", "nom", "agricola"), IN(), AFTER(n("agrō", "abl", "ager"), "in"), T(AJ("ingentī", "abl", "ingēns", "agrō")), P(v("manet", "(re)maneō", "remains"), ".")],
          translation: "The farmer remains in the <b>huge</b> field.",
          options: forms(["ingentī", "ingentem", "ingentibus", "ingentis"]), answer: "ingentī",
          whyNot: {
            "ingentem": "<i>Ingentem</i> is the object form. Here <i>in</i> takes the ablative.",
            "ingentibus": "<i>Ingentibus</i> is the dative or ablative of several. Here there is one field.",
            "ingentis": "<i>Ingentis</i> is the genitive, “of”. The English says “in the huge field”."
          },
          clues: [
            { say: "One field: not a form for several.", eliminates: "ingentibus" },
            { say: "Here <i>in</i> takes the ablative: not the object form.", eliminates: "ingentem" }
          ],
          why: "“In the huge field”: <i>agrō</i> is ablative after <i>in</i>. The base <i>ingent-</i>, from <i>ingentis</i>, takes <b>-ī</b>, as <i>fortī</i>: <b>ingentī</b>." },
        { id: "c16-pot-12", type: "choice", shuffle: true,
          prompt: "Which form of <i>potēns</i> is the object form of one, masculine or feminine?",
          options: forms(["potentem", "potēns", "potentēs", "potentī"]), answer: "potentem",
          whyNot: {
            "potēns": "<i>Potēns</i> is the subject form of every gender, and the neuter’s object form. Neither is asked.",
            "potentēs": "<i>Potentēs</i> is the subject or object form of several. The question asks for one.",
            "potentī": "<i>Potentī</i> is the dative or ablative of one. The question asks for the object form."
          },
          clues: [
            { say: "One, not several.", eliminates: "potentēs" },
            { say: "The object form, not the dative or ablative.", eliminates: "potentī" }
          ],
          why: "The genitive <i>potentis</i> shows the base <i>potent-</i>. With <b>-em</b> it is the object form of one, masculine or feminine: <b>potentem</b>." }
      ]
    },
    /* ============================ FILE 5 ============================ */
    {
      id: "c16-i", n: 5, title: "Keep the i: fortī, fortium", notebook: "c16-fortis",
      blurb: "fortī, fortium, fortia: the adjective keeps its i.",
      briefing: [
        { mood: "wave",
          say: "Adjectives like <i>fortis</i> keep an i in three places: ablative singular <i>fortī</i>, genitive plural <i>fortium</i>, neuter plural subject and object <i>fortia</i>." },
        { mood: "point",
          say: "Beside a noun that has no i there, the adjective still has it: <i>cum cīve fortī</i>, <i>rēgum fortium</i>, <i>tempora brevia</i>." },
        { mood: "think", show: "recap",
          say: "So the endings need not look alike: <i>cīve</i> has <b>-e</b>, <i>fortī</i> has <b>-ī</b>. <i>Mare</i> has the i too: <i>in marī ingentī</i>." },
        { mood: "point", point: "notebook", chart: "c16-fortis",
          say: "The chart in your <b>Notebook</b> shows every form of <i>fortis</i>." },
        { mood: "search",
          say: "Let’s keep the i, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "abl", text: "cum cīve fortī; in marī ingentī" },
          { k: "gen", text: "rēgum fortium (of the brave kings)" },
          { k: "nom", text: "tempora brevia, bella ācria (the object form too)" }
        ]
      },
      questions: [
        { id: "c16-i-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The consuls come with a <u>brave</u> citizen.”" + GAP_PROMPT,
          words: [n("Cōnsulēs", "nom", "cōnsul"), CUM(), AFTER(n("cīve", "abl", "cīvis"), "cum"), T(AJ("fortī", "abl", "fortis", "cīve")), P(v("veniunt", "veniō", "come"), ".")],
          translation: "The consuls come with a <b>brave</b> citizen.",
          options: forms(["fortī", "forte", "fortem", "fortis"]), answer: "fortī",
          whyNot: {
            "forte": "<i>Forte</i> is the neuter’s subject or object form. Adjectives like <i>fortis</i> have <b>-ī</b> in the ablative singular.",
            "fortem": "<i>Fortem</i> is the object form. After <i>cum</i> comes the ablative.",
            "fortis": "<i>Fortis</i> is a subject form of one, or “of”. The subject is <i>cōnsulēs</i>, several; the English has no “of”."
          },
          clues: [
            { say: "After <i>cum</i>, the ablative: not the object form.", eliminates: "fortem" },
            { say: "<i>Forte</i> rhymes with <i>cīve</i>, but it is the neuter’s subject or object form.", eliminates: "forte" }
          ],
          why: "“With a brave citizen”: <i>cīve</i> is ablative after <i>cum</i>. The noun has its own <b>-e</b>; the adjective goes like <i>fortis</i>: <b>fortī</b>." },
        { id: "c16-i-2", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Poēta", "nom", "poēta"), DE(), AFTER(n("cīve", "abl", "cīvis"), "dē"), T(AJ("fortī", "abl", "fortis", "cīve")), P(v("scrībit", "scrībō", "writes"), ".")],
          translation: "The poet writes about the <b>brave</b> citizen.",
          options: cases(["abl", "dat", "acc", "nom"]), answer: "abl",
          whyNot: {
            dat: "<i>Fortī</i> is the dative or the ablative: the same spelling. Here it goes with <i>cīve</i>, after <i>dē</i>.",
            acc: "The object form would be <i>fortem</i>. Here it is <i>fortī</i>, after <i>dē</i>.",
            nom: "The subject form would be <i>fortis</i>, and <i>poēta</i> is the subject."
          },
          clues: [
            { say: "<i>Poēta</i> is the subject.", eliminates: "nom" },
            { say: "<i>Fortem</i> would be the object form.", eliminates: "acc" }
          ],
          why: "<i>Fortī</i> is the dative or the ablative. After <i>dē</i>, “about”, it is the <b>ablative</b>, like <i>cīve</i>." },
        { id: "c16-i-3", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Poēta", "nom", "poēta"), n("cīvī", "dat", "cīvis"), T(AJ("fortī", "dat", "fortis", "cīvī")), n("carmen", "acc", "carmen"), P(v("scrībit", "scrībō", "writes"), ".")],
          translation: "The poet writes a song for the <b>brave</b> citizen.",
          options: cases(["dat", "abl", "acc", "gen"]), answer: "dat",
          whyNot: {
            abl: "<i>Fortī</i> can be ablative, but <i>cīvī</i> is dative: in the chart <i>cīvis</i> has <i>cīve</i> in the ablative.",
            acc: "The object form would be <i>fortem</i>, and <i>carmen</i> is the object.",
            gen: "The genitive would be <i>fortis</i>, “of”."
          },
          clues: [
            { say: "<i>Carmen</i> is the object.", eliminates: "acc" },
            { say: "“Of” would be <i>fortis</i>.", eliminates: "gen" }
          ],
          why: "Here <i>cīvī</i> and <i>fortī</i> both end in <b>-ī</b>, and the song is for the citizen: the <b>dative</b>. In the chart the ablative is <i>cīve fortī</i>." },
        { id: "c16-i-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The poet praises the deeds <u>of the brave</u> kings.”" + GAP_PROMPT,
          words: [n("Poēta", "nom", "poēta"), n("facta", "acc", "factum"), n("rēgum", "gen", "rēx"), T(AJ("fortium", "gen", "fortis", "rēgum")), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The poet praises the deeds <b>of the brave</b> kings.",
          options: forms(["fortium", "fortibus", "fortēs", "fortī"]), answer: "fortium",
          whyNot: {
            "fortibus": "<i>Fortibus</i> is the dative or ablative of several. The English says “of”.",
            "fortēs": "<i>Fortēs</i> is the subject or object form of several. The object is <i>facta</i>, and the English says “of”.",
            "fortī": "<i>Fortī</i> is the dative or ablative of one. The kings are several, and the English says “of”."
          },
          clues: [
            { say: "Several kings: not a form of one.", eliminates: "fortī" },
            { say: "“Of the brave kings”: not “to” or “with”.", eliminates: "fortibus" }
          ],
          why: "“Of the brave kings”: <i>rēgum</i> is genitive plural. The noun has <b>-um</b>, but the adjective goes like <i>fortis</i>: <b>fortium</b>." },
        { id: "c16-i-5", type: "choice", shuffle: true,
          prompt: "“The names <u>of the brave</u> kings”: <i>nōmina rēgum fort-</i>. Which ending?",
          options: forms(["-ium", "-um", "-ibus", "-ēs"]), answer: "-ium",
          whyNot: {
            "-um": "<b>-um</b> is the ending of <i>rēgum</i>: <i>rēx</i> is no i-stem. <i>Fortis</i> is one: <b>-ium</b>.",
            "-ibus": "<i>Fortibus</i>, with <b>-ibus</b>, is the dative or ablative of several. The English says “of”.",
            "-ēs": "<i>Fortēs</i>, with <b>-ēs</b>, is the subject or object form of several. The English says “of”."
          },
          clues: [
            { say: "Here “of” is the genitive, not “to” or “with”.", eliminates: "-ibus" },
            { say: "The English says “of”: not the subject or object form.", eliminates: "-ēs" }
          ],
          why: "“Of the brave kings” is the genitive plural. <i>Rēx</i> is no i-stem (<i>rēgum</i>), but <i>fortis</i> is: <i>fort-</i> + <b>-ium</b> = <i>fortium</i>." },
        { id: "c16-i-6", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Clēmentia", "nom", "clēmentia"), n("rēgum", "gen", "rēx"), T(AJ("fortium", "gen", "fortis", "rēgum")), PR(n("magna", "pred", "magnus"), "Clēmentia", "is"), P(v("est", "sum", "is"), ".")],
          translation: "The mercy of the <b>brave</b> kings is great.",
          options: cases(["gen", "acc", "nom", "dat"]), answer: "gen",
          whyNot: {
            acc: "<i>Fortium</i> is the genitive plural, not an object form like <i>dōnum</i>. Here the object form would be <i>fortēs</i>.",
            nom: "The subject form would be <i>fortēs</i>, and <i>clēmentia</i> is the subject.",
            dat: "The dative would be <i>fortibus</i>, “to” the brave."
          },
          clues: [
            { say: "<i>Clēmentia</i> is the subject.", eliminates: "nom" },
            { say: "“To” the brave would be <i>fortibus</i>.", eliminates: "dat" }
          ],
          why: "<i>Fortium</i> goes with <i>rēgum</i>, “of the kings”: the <b>genitive</b> plural. <i>Rēgum</i> has <b>-um</b>, the adjective <b>-ium</b>." },
        { id: "c16-i-7", type: "choice", shuffle: true, gap: true,
          prompt: "“No one loves <u>fierce</u> wars.”" + GAP_PROMPT,
          words: [n("Nēmō", "nom", "nēmō"), n("bella", "acc", "bellum"), T(AJ("ācria", "acc", "ācer", "bella", FIERCE)), P(v("amat", "amō", "loves"), ".")],
          translation: "No one loves <b>fierce</b> wars.",
          options: forms(["ācria", "ācrēs", "ācre", "ācrium"]), answer: "ācria",
          whyNot: {
            "ācrēs": "<i>Ācrēs</i> is the masculine or feminine form for several, subject or object. <i>Bellum</i> is neuter.",
            "ācre": "<i>Ācre</i> is the neuter’s subject or object form for one. <i>Bella</i> are several.",
            "ācrium": "<i>Ācrium</i> is the genitive plural, “of” several. The English has no “of”."
          },
          clues: [
            { say: "Several wars: not a form for one.", eliminates: "ācre" },
            { say: "<i>Bellum</i> is neuter.", eliminates: "ācrēs" }
          ],
          why: "No one loves wars: <i>bella</i> is the object, neuter, several. The noun has <b>-a</b>; the adjective, like <i>fortis</i>, has <b>-ia</b>: <b>ācria</b>." },
        { id: "c16-i-8", type: "choice", shuffle: true,
          prompt: "“The times of leisure are <u>short</u>”: <i>tempora ōtiī sunt brev-</i>. Which ending?",
          options: forms(["-ia", "-a", "-ēs", "-e"]), answer: "-ia",
          whyNot: {
            "-a": "<b>-a</b> is the ending of <i>tempora</i>: <i>tempus</i> is no i-stem. <i>Brevis</i> is one: <b>-ia</b>.",
            "-ēs": "<i>Brevēs</i>, with <b>-ēs</b>, is masculine or feminine, subject or object of several. <i>Tempus</i> is neuter.",
            "-e": "<i>Breve</i>, with <b>-e</b>, is the neuter’s subject or object form for one. <i>Tempora</i> are several."
          },
          clues: [
            { say: "<i>Tempus</i> is neuter.", eliminates: "-ēs" },
            { say: "<i>Tempora</i> are several.", eliminates: "-e" }
          ],
          why: "<i>Tempora</i> is the subject, neuter, several, and with <i>sunt</i> the adjective agrees: <i>brev-</i> + <b>-ia</b> = <i>brevia</i>." },
        { id: "c16-i-9", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Audītor", "nom", "audītor"), n("carmina", "acc", "carmen"), T(AJ("brevia", "acc", "brevis", "carmina")), P(v("amat", "amō", "loves"), ".")],
          translation: "The listener loves <b>short</b> songs.",
          options: cases(["acc", "nom", "gen", "abl"]), answer: "acc",
          whyNot: {
            nom: "<i>Brevia</i> is the neuter’s subject or object form. The subject is <i>audītor</i>, one, as <i>amat</i> shows.",
            gen: "The genitive plural would be <i>brevium</i>.",
            abl: "The ablative plural would be <i>brevibus</i>."
          },
          clues: [
            { say: "“Of” would be <i>brevium</i>.", eliminates: "gen" },
            { say: "<i>Audītor</i> is the subject, one.", eliminates: "nom" }
          ],
          why: "<i>Brevia</i> goes with <i>carmina</i>, the songs the listener loves: the <b>accusative</b>. A neuter’s object form is its subject form." },
        { id: "c16-i-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailors wander on the <u>huge</u> sea.”" + GAP_PROMPT,
          words: [n("Nautae", "nom", "nauta"), IN(), AFTER(n("marī", "abl", "mare"), "in"), T(AJ("ingentī", "abl", "ingēns", "marī")), P(v("errant", "errō", "wander"), ".")],
          translation: "The sailors wander on the <b>huge</b> sea.",
          options: forms(["ingentī", "ingēns", "ingentem", "ingentium"]), answer: "ingentī",
          whyNot: {
            "ingēns": "<i>Ingēns</i> is the subject form of every gender, and the neuter’s object form. Here <i>in</i> takes the ablative.",
            "ingentem": "<i>Ingentem</i> is the object form of a masculine or feminine noun. <i>Mare</i> is neuter.",
            "ingentium": "<i>Ingentium</i> is the genitive plural, “of” several. Here there is one sea."
          },
          clues: [
            { say: "One sea: not a form for several.", eliminates: "ingentium" },
            { say: "<i>Mare</i> is neuter: not a masculine or feminine form.", eliminates: "ingentem" }
          ],
          why: "“On the huge sea”: <i>marī</i> is ablative after <i>in</i>. Adjectives like <i>fortis</i> have <b>-ī</b> in the ablative singular: <b>ingentī</b>. <i>Mare</i>, a neuter i-stem, has it too." },
        { id: "c16-i-11", type: "choice", shuffle: true,
          prompt: "Which noun has <b>-ī</b> in the ablative singular in its chart, as <i>fortis</i> has <i>fortī</i>?",
          options: forms(["mare, maris", "cīvis, cīvis", "urbs, urbis", "rēx, rēgis"]), answer: "mare, maris",
          whyNot: {
            "cīvis, cīvis": "<i>Cīvis</i> is an i-stem, but in the chart its ablative is <i>cīve</i>.",
            "urbs, urbis": "<i>Urbs</i> is an i-stem, but in the chart its ablative is <i>urbe</i>.",
            "rēx, rēgis": "<i>Rēx</i> is no i-stem: its ablative is <i>rēge</i>."
          },
          clues: [
            { say: "<i>Rēx</i> is no i-stem: <i>rēge</i>.", eliminates: "rēx, rēgis" },
            { say: "<i>Urbs</i> has <i>urbe</i> in the chart.", eliminates: "urbs, urbis" }
          ],
          why: "<i>Mare</i>, a neuter i-stem, has <b>-ī</b> in the ablative: <i>in marī</i>, like <i>fortī</i>. So <b>mare, maris</b>." },
        { id: "c16-i-12", type: "choice", shuffle: true,
          prompt: "Which noun has <b>-ium</b> in the genitive plural, as <i>fortis</i> has <i>fortium</i>?",
          options: forms(["urbs, urbis", "rēx, rēgis", "tempus, temporis", "nōmen, nōminis"]), answer: "urbs, urbis",
          whyNot: {
            "rēx, rēgis": "<i>Rēx</i> is no i-stem: its genitive plural is <i>rēgum</i>.",
            "tempus, temporis": "<i>Tempus</i> is no i-stem: its genitive plural is <i>temporum</i>.",
            "nōmen, nōminis": "<i>Nōmen</i> is no i-stem: its genitive plural is <i>nōminum</i>."
          },
          clues: [
            { say: "<i>Rēx</i> has <i>rēgum</i>.", eliminates: "rēx, rēgis" },
            { say: "<i>Tempus</i> has <i>temporum</i>.", eliminates: "tempus, temporis" }
          ],
          why: "<i>Urbs</i> is an i-stem: its genitive plural is <i>urbium</i>, with <b>-ium</b>, as <i>fortium</i>. So <b>urbs, urbis</b>." },
        { id: "c16-i-13", type: "choice", shuffle: true,
          prompt: "Adjectives like <i>fortis</i>: which ending marks the neuter plural, subject or object?",
          options: forms(["-ia", "-a", "-ium", "-ī"]), answer: "-ia",
          whyNot: {
            "-a": "<b>-a</b> ends <i>puella</i>, one girl, and nouns like <i>tempora</i>. Adjectives like <i>fortis</i> have <b>-ia</b>: <i>fortia</i>.",
            "-ium": "<i>Fortium</i>, with <b>-ium</b>, is the genitive plural, “of” several. It is no subject or object form.",
            "-ī": "<i>Fortī</i>, with <b>-ī</b>, is the dative or ablative of one. It is not several."
          },
          clues: [
            { say: "“Of several” is <i>fortium</i>: not the subject or object form.", eliminates: "-ium" },
            { say: "<i>Fortī</i> is one, “to” or “with”: not several.", eliminates: "-ī" }
          ],
          why: "<b>-ia</b> is the neuter plural of adjectives like <i>fortis</i>, subject or object: <i>tempora brevia</i>, <i>bella ācria</i>. The nouns have <b>-a</b>." }
      ]
    },
    /* ============================ FILE 6 ============================ */
    {
      id: "c16-use", n: 6, title: "With est, and Alone: omnēs",
      blurb: "With est it describes the subject; alone, omnēs is everyone.",
      briefing: [
        { mood: "wave",
          say: "With <i>est</i> or <i>sunt</i> the adjective describes the subject and takes its gender, number and case: <i>Puella est fortis.</i> <i>Bella sunt difficilia.</i>" },
        { mood: "point",
          say: "Match the subject, not the noun nearest to the adjective: <i>Amīcī cōnsulis sunt fortēs</i>, “The consul’s friends are brave.”" },
        { mood: "think", show: "recap",
          say: "Alone, an adjective can stand for people or things: <i>omnēs</i>, “everyone”; <i>omnia</i>, “everything”; <i>fortēs</i>, “the brave”." },
        { mood: "point",
          say: "Here <i>omnis</i> with one noun is “every”: <i>omnis puer</i>. With several, “all”: <i>omnēs puerī</i>. And here <i>quam</i> before an adjective is “how”: <i>Quam fortis!</i>" },
        { mood: "search",
          say: "Let’s find the subject, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "puella est fortis; bella sunt difficilia (as the subject)" },
          { k: "nom", text: "omnēs (everyone); omnia (everything); fortēs (the brave)" },
          { k: "nom", text: "omnis puer (every boy); omnēs puerī (all the boys)" },
          { k: "nom", text: "quam fortis (how brave)" }
        ]
      },
      questions: [
        { id: "c16-use-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The old man’s name is <u>short</u>.”" + GAP_PROMPT,
          words: [n("Nōmen", "nom", "nōmen"), n("senis", "gen", "senex"), v("est", "sum", "is"), P(T(PR(n("breve", "pred", "brevis"), "Nōmen", "is")), ".")],
          translation: "The old man’s name is <b>short</b>.",
          options: forms(["breve", "brevis", "brevem", "brevia"]), answer: "breve",
          whyNot: {
            "brevis": "<i>Brevis</i>: a masculine or feminine subject form, or “of”, like <i>senis</i>. The short one is <i>nōmen</i>, neuter.",
            "brevem": "<i>Brevem</i> is an object form. With <i>est</i> the adjective describes the subject, <i>nōmen</i>.",
            "brevia": "<i>Brevia</i> is the neuter’s subject or object form for several. <i>Nōmen</i> is one, and the verb is <i>est</i>."
          },
          clues: [
            { say: "With <i>est</i>, the adjective describes the subject: no object form.", eliminates: "brevem" },
            { say: "<i>Nōmen</i> is one: <i>est</i>, not <i>sunt</i>.", eliminates: "brevia" }
          ],
          why: "The name is short. With <i>est</i> the adjective takes the subject’s gender, number and case: <i>nōmen</i>, neuter, one, not <i>senis</i>: <b>breve</b>." },
        { id: "c16-use-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The mothers of the citizens are <u>brave</u>.”" + GAP_PROMPT,
          words: [n("Mātrēs", "nom", "māter"), n("cīvium", "gen", "cīvis"), v("sunt", "sum", "are"), P(T(PR(n("fortēs", "pred", "fortis"), "Mātrēs", "are")), ".")],
          translation: "The mothers of the citizens are <b>brave</b>.",
          options: forms(["fortēs", "fortium", "fortis", "fortia"]), answer: "fortēs",
          whyNot: {
            "fortium": "<i>Fortium</i> would match <i>cīvium</i>, “of”. But the brave ones are the mothers, the subject.",
            "fortis": "<i>Fortis</i> is a subject form of one, or “of” one. The mothers are several; so are the citizens.",
            "fortia": "<i>Fortia</i> is the neuter’s subject or object form for several. Mothers are feminine."
          },
          clues: [
            { say: "Mothers are feminine: not the neuter’s form.", eliminates: "fortia" },
            { say: "The brave ones are the mothers, the subject: not “of”.", eliminates: "fortium" }
          ],
          why: "The mothers are brave. With <i>sunt</i> the adjective goes with the subject, <i>mātrēs</i>, not the nearest noun, <i>cīvium</i>: feminine, several, <b>fortēs</b>." },
        { id: "c16-use-3", type: "choice", shuffle: true, gap: true,
          prompt: "“Your (sg.) mind is <u>keen</u>.”" + GAP_PROMPT,
          words: [n("Mēns", "nom", "mēns"), A(pr("tua", "nom", "tuus", "your (sg.)"), "Mēns"), v("est", "sum", "is"), P(T(PR(n("ācris", "pred", "ācer"), "Mēns", "is")), ".")],
          translation: "Your (sg.) mind is <b>keen</b>.",
          options: forms(["ācris", "ācer", "ācrī", "ācrem"]), answer: "ācris",
          whyNot: {
            "ācer": "<i>Ācer</i> is the masculine subject form, and <i>mēns</i> is feminine.",
            "ācrī": "<i>Ācrī</i> is the dative or the ablative. With <i>est</i> the adjective takes the subject’s case.",
            "ācrem": "<i>Ācrem</i> is an object form. With <i>est</i> the adjective describes the subject, <i>mēns</i>."
          },
          clues: [
            { say: "<i>Mēns</i> is feminine: not the masculine form.", eliminates: "ācer" },
            { say: "With <i>est</i>, the subject’s case: not the object form.", eliminates: "ācrem" }
          ],
          why: "Your (sg.) mind is keen: <i>mēns</i> is the subject, feminine, one. With <i>est</i> the adjective takes its gender, number and case: <b>ācris</b>." },
        { id: "c16-use-4", type: "choice", shuffle: true, gap: true,
          prompt: "“Our songs are <u>sweet</u>.”" + GAP_PROMPT,
          words: [n("Carmina", "nom", "carmen"), A(pr("nostra", "nom", "noster", "our"), "Carmina"), v("sunt", "sum", "are"), P(T(PR(n("dulcia", "pred", "dulcis"), "Carmina", "are")), ".")],
          translation: "Our songs are <b>sweet</b>.",
          options: forms(["dulcia", "dulcēs", "dulce", "dulcium"]), answer: "dulcia",
          whyNot: {
            "dulcēs": "<i>Dulcēs</i> is a masculine or feminine form of several, subject or object. <i>Carmina</i> is neuter.",
            "dulce": "<i>Dulce</i> is the neuter’s form for one, subject or object. <i>Carmina</i> is several.",
            "dulcium": "<i>Dulcium</i> is “of sweet ones”, the genitive plural. With <i>sunt</i>, the subject’s case."
          },
          clues: [
            { say: "<i>Carmina</i> is several: not a form of one.", eliminates: "dulce" },
            { say: "No “of” here: the songs themselves are sweet.", eliminates: "dulcium" }
          ],
          why: "The songs are sweet: <i>carmina</i>, the subject, is neuter and several. With <i>sunt</i> the adjective takes the same: <b>dulcia</b>." },
        { id: "c16-use-5", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Everyone</u> praises the brave citizen.”" + GAP_PROMPT,
          words: [T(n("Omnēs", "nom", "omnis", { g: "everyone" })), n("cīvem", "acc", "cīvis"), AJ("fortem", "acc", "fortis", "cīvem"), P(v("laudant", "laudō", "praise"), ".")],
          translation: "<b>Everyone</b> praises the brave citizen.",
          options: forms(["Omnēs", "Omnia", "Omnis", "Omnibus"]), answer: "Omnēs",
          whyNot: {
            "Omnia": "<i>Omnia</i>, subject or object form, is “everything”: things. Here people do the praising.",
            "Omnis": "<i>Omnis</i> is a subject form of one, “every”, or “of every”. <i>Laudant</i> says several, and no “of” here.",
            "Omnibus": "<i>Omnibus</i> is “to all” or “with all”, the dative or ablative. Here everyone is the subject."
          },
          clues: [
            { say: "People praise here, not things.", eliminates: "Omnia" },
            { say: "<i>Laudant</i> is plural: the subject is several.", eliminates: "Omnis" }
          ],
          why: "“Everyone” is people, several: <b>omnēs</b>, so the verb is plural, <i>laudant</i>. English says “everyone praises”; Latin says “all praise”." },
        { id: "c16-use-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The old man sees <u>everything</u>.”" + GAP_PROMPT,
          words: [n("Senex", "nom", "senex"), T(n("omnia", "acc", "omnis", { g: "everything" })), P(v("videt", "videō", "sees"), ".")],
          translation: "The old man sees <b>everything</b>.",
          options: forms(["omnia", "omnēs", "omnium", "omnibus"]), answer: "omnia",
          whyNot: {
            "omnēs": "<i>Omnēs</i>, subject or object form of several, is “everyone”: people. The old man sees things.",
            "omnium": "<i>Omnium</i> is “of all”, the genitive plural. The old man sees them: the object.",
            "omnibus": "<i>Omnibus</i> is “to all” or “with all”, the dative or ablative. They are seen: the object."
          },
          clues: [
            { say: "“Everything” is things, not people.", eliminates: "omnēs" },
            { say: "No “of” in the English.", eliminates: "omnium" }
          ],
          why: "“Everything” is the object, and things: the neuter plural <b>omnia</b>. Alone, <i>omnēs</i> is people, <i>omnia</i> things." },
        { id: "c16-use-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher praises <u>the brave</u>.”" + GAP_PROMPT,
          words: [n("Magistra", "nom", "magister"), T(n("fortēs", "acc", "fortis", { g: "the brave" })), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The teacher praises <b>the brave</b>.",
          options: forms(["fortēs", "fortem", "fortia", "fortium"]), answer: "fortēs",
          whyNot: {
            "fortem": "<i>Fortem</i> is the object form of one: one brave person. “The brave” are many.",
            "fortia": "<i>Fortia</i> is the neuter plural, subject or object: brave things. The brave here are people.",
            "fortium": "<i>Fortium</i> is “of the brave”, the genitive plural. The brave are praised: the object."
          },
          clues: [
            { say: "“The brave” are several people.", eliminates: "fortem" },
            { say: "People, not things: not the neuter.", eliminates: "fortia" }
          ],
          why: "“The brave” are people, several, and the object of <i>laudat</i>: <b>fortēs</b>. Here the adjective stands alone for the people." },
        { id: "c16-use-8", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Every</u> citizen loves peace.”" + GAP_PROMPT,
          words: [T(AJ("Omnis", "nom", "omnis", "cīvis")), n("cīvis", "nom", "cīvis"), n("pācem", "acc", "pāx"), P(v("amat", "amō", "loves"), ".")],
          translation: "<b>Every</b> citizen loves peace.",
          options: forms(["Omnis", "Omnēs", "Omnia", "Omnī"]), answer: "Omnis",
          whyNot: {
            "Omnēs": "<i>Omnēs</i> is “all”, several, subject or object form: it would need <i>cīvēs</i> and <i>amant</i>.",
            "Omnia": "<i>Omnia</i>, subject or object form, is “everything”: things, neuter. Here one citizen loves.",
            "Omnī": "<i>Omnī</i> is the dative or ablative of one. <i>Cīvis</i> is the subject."
          },
          clues: [
            { say: "One citizen: <i>cīvis</i> and <i>amat</i>.", eliminates: "Omnēs" },
            { say: "The citizen is the subject: not the dative or ablative.", eliminates: "Omnī" }
          ],
          why: "“Every citizen”: <i>cīvis</i> is one, the subject. Here <i>omnis</i> with one noun is “every”: <b>omnis</b> <i>cīvis</i>, as <i>omnis puer</i>." },
        { id: "c16-use-9", type: "choice", shuffle: true,
          prompt: "Which sentence means “The listener hears everything”?",
          options: forms(["Audītor omnia audit.", "Audītor omnēs audit.", "Omnis audītor audit.", "Audītor verba omnium audit."]), answer: "Audītor omnia audit.",
          whyNot: {
            "Audītor omnēs audit.": "“The listener hears everyone”: alone, <i>omnēs</i> is people, not things.",
            "Omnis audītor audit.": "“Every listener hears”: here <i>omnis</i> is “every”, with <i>audītor</i>, and no word says “everything”.",
            "Audītor verba omnium audit.": "“The listener hears the words of all”: <i>omnium</i> is “of all”. The English has no “of”."
          },
          clues: [
            { say: "“Everything” is things, not people.", eliminates: "Audītor omnēs audit." },
            { say: "No “of” in the English.", eliminates: "Audītor verba omnium audit." }
          ],
          why: "Alone, the neuter plural <b>omnia</b> is things: “everything”. Here it is the object of <i>audit</i>: “The listener hears everything.”" },
        { id: "c16-use-10", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>How</u> huge the sea is!”" + GAP_PROMPT,
          words: [T(QUAM(true)), PR(n("ingēns", "pred", "ingēns"), "mare", "is"), v("est", "sum", "is"), P(n("mare", "nom", "mare"), "!")],
          translation: "<b>How</b> huge the sea is!",
          options: forms(["Quam", "Quārē", "Ubi", "Quid"]), answer: "Quam",
          whyNot: {
            "Quārē": "<i>Quārē</i> means “why”: “Why is the sea huge?” The English says how.",
            "Ubi": "<i>Ubi</i> means “where” or “when”. The English says how.",
            "Quid": "<i>Quid</i> means “what”. The English says how."
          },
          clues: [
            { say: "“Why” is <i>quārē</i>.", eliminates: "Quārē" },
            { say: "“What” is <i>quid</i>.", eliminates: "Quid" }
          ],
          why: "“How huge!”: in this chapter <i>quam</i> before an adjective is “how”: <b>Quam</b> <i>ingēns est mare!</i>" },
        { id: "c16-use-11", type: "choice", shuffle: true,
          prompt: "Which question means “How brave are the sailors?”",
          options: forms(["Quam fortēs sunt nautae?", "Quārē fortēs sunt nautae?", "Ubi sunt nautae fortēs?", "Quandō fortēs sunt nautae?"]), answer: "Quam fortēs sunt nautae?",
          whyNot: {
            "Quārē fortēs sunt nautae?": "<i>Quārē</i> asks “why”: “Why are the sailors brave?” Here <i>quam</i> before an adjective is “how”.",
            "Ubi sunt nautae fortēs?": "<i>Ubi</i> asks “where” or “when”: “Where are the brave sailors?” The English asks how brave.",
            "Quandō fortēs sunt nautae?": "<i>Quandō</i> asks “when”: “When are the sailors brave?” The English asks how brave."
          },
          clues: [
            { say: "<i>Quārē</i> is “why”.", eliminates: "Quārē fortēs sunt nautae?" },
            { say: "<i>Ubi</i> asks “where” or “when”.", eliminates: "Ubi sunt nautae fortēs?" }
          ],
          why: "Here <i>quam</i> stands before the adjective <i>fortēs</i>: “how brave”. With <i>sunt</i>, <i>fortēs</i> says what <i>nautae</i> are." },
        { id: "c16-use-12", type: "choice", shuffle: true, gap: true,
          prompt: "“Today everything is <u>easy</u>.”" + GAP_PROMPT,
          words: [HODIE(true), n("omnia", "nom", "omnis", { g: "everything" }), v("sunt", "sum", "are"), P(T(PR(n("facilia", "pred", "facilis"), "omnia", "are")), ".")],
          translation: "Today everything is <b>easy</b>.",
          options: forms(["facilia", "facile", "facilēs", "facilis"]), answer: "facilia",
          whyNot: {
            "facile": "<i>Facile</i> is the neuter’s form for one, subject or object. <i>Omnia</i> is several: <i>sunt</i>.",
            "facilēs": "<i>Facilēs</i> is a masculine or feminine form of several, subject or object. <i>Omnia</i> is things, neuter.",
            "facilis": "<i>Facilis</i> is a subject form of one, or “of”. <i>Omnia</i> is several, and no “of” here."
          },
          clues: [
            { say: "<i>Omnia</i> is several: the verb is <i>sunt</i>.", eliminates: "facile" },
            { say: "<i>Omnia</i> is things: neuter.", eliminates: "facilēs" }
          ],
          why: "English says “everything is”, one; Latin says <i>omnia sunt</i>, several things. So the neuter plural: <b>facilia</b>." }
      ]
    },
    /* ============================ FILE 7 ============================ */
    {
      id: "c16-words", n: 7, title: "A Keen Mind, and New Words",
      blurb: "A keen mind, a listener, an old man, and regō.",
      briefing: [
        { mood: "wave",
          say: "New nouns: <i>aetās</i>, “age, life”; <i>audītor</i>, “listener”; <i>clēmentia</i>, “mercy”; <i>mēns</i>, “mind”; <i>satura</i>, “satire”; <i>senex</i>, “old man”." },
        { mood: "point",
          say: "<i>Mēns, mentis</i> goes like <i>urbs</i>: <i>mentium</i>, “of the minds”." },
        { mood: "think", show: "recap",
          say: "Not every new adjective goes like <i>fortis</i>: <i>iūcundus</i>, “pleasant”, and <i>longus</i>, “long”, go like <i>magnus</i>." },
        { mood: "point",
          say: "<i>Regō, regere, rēxī</i>, “rule”, is of the family of <i>rēx</i>: <i>rēx urbem regit</i>." },
        { mood: "search",
          say: "Let’s learn the new words, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "aetās (age); audītor (listener); clēmentia (mercy)" },
          { k: "nom", text: "mēns, mentis (mind); satura (satire); senex (old man)" },
          { k: "gen", text: "mentium (of the minds)" },
          { k: "nom", text: "iūcundus, longus (pleasant, long: like magnus)" },
          { k: "verb", text: "rēxī (I ruled)" }
        ]
      },
      questions: [
        { id: "c16-words-1", type: "choice", shuffle: true,
          prompt: "Which word means “age” or “period of life”?",
          options: forms(["aetās, aetātis", "cīvitās, cīvitātis", "vēritās, vēritātis", "voluptās, voluptātis"]), answer: "aetās, aetātis",
          whyNot: {
            "cīvitās, cīvitātis": "<i>Cīvitās, cīvitātis</i> means “state”: it looks alike, but it is another word.",
            "vēritās, vēritātis": "<i>Vēritās, vēritātis</i> means “truth”.",
            "voluptās, voluptātis": "<i>Voluptās, voluptātis</i> means “pleasure”."
          },
          clues: [
            { say: "“State” is <i>cīvitās</i>.", eliminates: "cīvitās, cīvitātis" },
            { say: "“Truth” is <i>vēritās</i>.", eliminates: "vēritās, vēritātis" }
          ],
          why: "<b>Aetās, aetātis</b> is “age”, a time of life. Words in <i>-tās</i> look alike: learn each with its meaning." },
        { id: "c16-words-2", type: "choice", shuffle: true,
          prompt: "Which word means “listener”?",
          options: forms(["audītor", "scrīptor", "auris", "carmen"]), answer: "audītor",
          whyNot: {
            "scrīptor": "<i>Scrīptor</i> is “writer”, from <i>scrībō</i>: the same <i>-tor</i> names the one who writes.",
            "auris": "<i>Auris</i> is “ear”. It hears, but it is no person.",
            "carmen": "<i>Carmen</i> is “song”: what a listener hears."
          },
          clues: [
            { say: "A listener is a person: not an ear.", eliminates: "auris" },
            { say: "<i>Scrīptor</i> comes from <i>scrībō</i>, “write”.", eliminates: "scrīptor" }
          ],
          why: "<b>Audītor</b> comes from <i>audiō</i>, “hear”, and <i>-tor</i> names the one who does it: a listener, as a <i>scrīptor</i> is a writer." },
        { id: "c16-words-3", type: "choice", shuffle: true,
          prompt: "Which word means “mercy” or “gentleness”?",
          options: forms(["clēmentia", "sententia", "patientia", "sapientia"]), answer: "clēmentia",
          whyNot: {
            "sententia": "<i>Sententia</i> means “opinion”: it looks alike, but it is another word.",
            "patientia": "<i>Patientia</i> means “patience”.",
            "sapientia": "<i>Sapientia</i> means “wisdom”."
          },
          clues: [
            { say: "“Wisdom” is <i>sapientia</i>.", eliminates: "sapientia" },
            { say: "“Patience” is <i>patientia</i>.", eliminates: "patientia" }
          ],
          why: "<b>Clēmentia</b> is “mercy”, “gentleness”. The four words look alike; the meaning tells them apart." },
        { id: "c16-words-4", type: "choice", shuffle: true,
          prompt: "Which word means “mind” or “thought”?",
          options: forms(["mēns, mentis", "mōs, mōris", "pars, partis", "ars, artis"]), answer: "mēns, mentis",
          whyNot: {
            "mōs, mōris": "<i>Mōs, mōris</i> means “habit” or “custom”: short and alike, but another word.",
            "pars, partis": "<i>Pars, partis</i> means “part”.",
            "ars, artis": "<i>Ars, artis</i> means “art” or “skill”."
          },
          clues: [
            { say: "“Part” is <i>pars</i>.", eliminates: "pars, partis" },
            { say: "“Habit, custom” is <i>mōs</i>.", eliminates: "mōs, mōris" }
          ],
          why: "<b>Mēns, mentis</b> is “mind”, “thought”. It goes like <i>urbs</i>: <i>mentium</i>, “of the minds”." },
        { id: "c16-words-5", type: "choice", shuffle: true,
          prompt: "“Philosophy is the care <u>of minds</u>”: <i>philosophia est cūra ment-</i>. Which ending?",
          options: forms(["-ium", "-um", "-is", "-ēs"]), answer: "-ium",
          whyNot: {
            "-um": "<b>-um</b> is the genitive plural of nouns like <i>rēx</i>: <i>rēgum</i>. <i>Mēns</i> goes like <i>urbs</i>.",
            "-is": "<i>Mentis</i>, with <b>-is</b>, is the genitive of one, “of the mind”. The English says “of minds”.",
            "-ēs": "<i>Mentēs</i>, with <b>-ēs</b>, is the subject or object form of several. The English says “of”."
          },
          clues: [
            { say: "“Of minds” is several: not “of the mind”.", eliminates: "-is" },
            { say: "The English says “of”: not the subject or object form.", eliminates: "-ēs" }
          ],
          why: "“Of minds”: the genitive plural. <i>Mēns, mentis</i> goes like <i>urbs</i>, <i>urbium</i>: <b>-ium</b>, <i>mentium</i>." },
        { id: "c16-words-6", type: "choice", shuffle: true,
          prompt: "Which word means “satire”?",
          options: forms(["satura", "nātūra", "cūra", "fāma"]), answer: "satura",
          whyNot: {
            "nātūra": "<i>Nātūra</i> means “nature”: it looks alike, but it is another word.",
            "cūra": "<i>Cūra</i> means “care”.",
            "fāma": "<i>Fāma</i> means “rumor” or “fame”."
          },
          clues: [
            { say: "“Nature” is <i>nātūra</i>.", eliminates: "nātūra" },
            { say: "“Care” is <i>cūra</i>.", eliminates: "cūra" }
          ],
          why: "<b>Satura</b> is “satire”: a poem that laughs at people’s faults." },
        { id: "c16-words-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>old man</u> teaches the students.”" + GAP_PROMPT,
          words: [T(n("Senex", "nom", "senex")), n("discipulōs", "acc", "discipulus"), P(v("docet", "doceō", "teaches"), ".")],
          translation: "The <b>old man</b> teaches the students.",
          options: forms(["Senex", "Senectūs", "Adulēscēns", "Puer"]), answer: "Senex",
          whyNot: {
            "Senectūs": "<i>Senectūs</i> is “old age”: a time of life, not a person.",
            "Adulēscēns": "<i>Adulēscēns</i> is “a young man or woman”. The English says old man.",
            "Puer": "<i>Puer</i> is “a boy”. The English says old man."
          },
          clues: [
            { say: "A person teaches: not a time of life.", eliminates: "Senectūs" },
            { say: "Not a boy: an old man.", eliminates: "Puer" }
          ],
          why: "“The old man” is <b>senex</b>, a person; <i>senectūs</i> is old age, a time of life. Here <i>senex</i> is the subject." },
        { id: "c16-words-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The student has a <u>keen</u> mind.”" + GAP_PROMPT,
          words: [n("Discipula", "nom", "discipulus"), n("mentem", "acc", "mēns"), T(AJ("ācrem", "acc", "ācer", "mentem")), P(v("habet", "habeō", "has"), ".")],
          translation: "The student has a <b>keen</b> mind.",
          options: forms(["ācrem", "agrum", "celerem", "dulcem"]), answer: "ācrem",
          whyNot: {
            "agrum": "<i>Agrum</i> is “field”, the object form of <i>ager</i>, a noun. <i>Ager</i> and <i>ācer</i> differ by one letter.",
            "celerem": "<i>Celerem</i> is “swift”: the same case, but the English says keen.",
            "dulcem": "<i>Dulcem</i> is “sweet”: the same case, but the English says keen."
          },
          clues: [
            { say: "<i>Agrum</i> is a field, a noun.", eliminates: "agrum" },
            { say: "“Swift” is <i>celer</i>.", eliminates: "celerem" }
          ],
          why: "“Keen” is <i>ācer</i>, base <i>ācr-</i>; <i>mentem</i> is feminine, the object: <b>ācrem</b>. Not <i>ager</i>, “field”." },
        { id: "c16-words-9", type: "choice", shuffle: true,
          prompt: "Which word means “difficult”?",
          options: forms(["difficilis", "facilis", "ingēns", "celer"]), answer: "difficilis",
          whyNot: {
            "facilis": "<i>Facilis</i> is “easy”: without <i>dif-</i> it is the opposite.",
            "ingēns": "<i>Ingēns</i> is “huge”.",
            "celer": "<i>Celer</i> is “swift”."
          },
          clues: [
            { say: "“Huge” is <i>ingēns</i>.", eliminates: "ingēns" },
            { say: "“Swift” is <i>celer</i>.", eliminates: "celer" }
          ],
          why: "<b>Difficilis</b> is “difficult”: <i>facilis</i>, “easy”, with <i>dif-</i> in front, “not easy”." },
        { id: "c16-words-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The hour is <u>short</u>.”" + GAP_PROMPT,
          words: [n("Hōra", "nom", "hōra"), v("est", "sum", "is"), P(T(PR(n("brevis", "pred", "brevis"), "Hōra", "is")), ".")],
          translation: "The hour is <b>short</b>.",
          options: forms(["brevis", "longa", "dulcis", "celeris"]), answer: "brevis",
          whyNot: {
            "longa": "<i>Longa</i> is “long”: the opposite. <i>Longus</i> goes like <i>magnus</i>: <i>longa</i> with a feminine noun.",
            "dulcis": "<i>Dulcis</i> is “sweet”: a feminine subject form, or the genitive. The English says short.",
            "celeris": "<i>Celeris</i> is “swift”: <i>celer</i>’s feminine subject form, or its genitive. The English says short."
          },
          clues: [
            { say: "“Long” is the opposite of short.", eliminates: "longa" },
            { say: "“Sweet” is <i>dulcis</i>.", eliminates: "dulcis" }
          ],
          why: "“Short” is <b>brevis</b>: feminine, one, like <i>hōra</i>. <i>Longus</i> goes like <i>magnus</i>: <i>longa</i>. Each card fits <i>hōra</i>; the meaning settles it." },
        { id: "c16-words-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The farmer’s life is <u>pleasant</u>.”" + GAP_PROMPT,
          words: [n("Vīta", "nom", "vīta"), n("agricolae", "gen", "agricola"), v("est", "sum", "is"), P(T(PR(n("iūcunda", "pred", "iūcundus"), "Vīta", "is")), ".")],
          translation: "The farmer’s life is <b>pleasant</b>.",
          options: forms(["iūcunda", "longa", "difficilis", "celeris"]), answer: "iūcunda",
          whyNot: {
            "longa": "<i>Longa</i> is “long”: it goes like <i>magnus</i> too, but the English says pleasant.",
            "difficilis": "<i>Difficilis</i> is “difficult”: a feminine subject form, or the genitive. The English says pleasant.",
            "celeris": "<i>Celeris</i> is “swift”: <i>celer</i>’s feminine subject form, or its genitive. The English says pleasant."
          },
          clues: [
            { say: "“Swift” is <i>celer</i>.", eliminates: "celeris" },
            { say: "“Difficult” is <i>difficilis</i>.", eliminates: "difficilis" }
          ],
          why: "“Pleasant” is <i>iūcundus</i>. It goes like <i>magnus</i>: with <i>vīta</i>, feminine, one, the subject, <b>iūcunda</b>." },
        { id: "c16-words-12", type: "choice", shuffle: true, gap: true,
          prompt: "“The old man thinks about a <u>long</u> life.”" + GAP_PROMPT,
          words: [n("Senex", "nom", "senex"), DE(), AFTER(n("vītā", "abl", "vīta"), "dē"), T(AJ("longā", "abl", "longus", "vītā")), P(v("cōgitat", "cōgitō", "thinks"), ".")],
          translation: "The old man thinks about a <b>long</b> life.",
          options: forms(["longā", "longī", "brevī", "brevem"]), answer: "longā",
          whyNot: {
            "longī": "<b>-ī</b> is the ablative of adjectives like <i>fortis</i>. <i>Longus</i> goes like <i>magnus</i>: <i>longī</i> is “of a long”, or several.",
            "brevī": "<i>Brevī</i>, the dative or ablative of <i>brevis</i>, is “short”. The English says long.",
            "brevem": "<i>Brevem</i> is “short”, and an object form. After <i>dē</i> comes the ablative."
          },
          clues: [
            { say: "After <i>dē</i>, the ablative: not the object form.", eliminates: "brevem" },
            { say: "The English says long, not short.", eliminates: "brevī" }
          ],
          why: "“About a long life”: <i>vītā</i> is ablative after <i>dē</i>. <i>Longus</i> goes like <i>magnus</i>, not like <i>fortis</i>: <b>longā</b>, as <i>vītā</i>." },
        { id: "c16-words-13", type: "choice", shuffle: true,
          prompt: "<i>Regō, regere</i>: which is its third part, “I ruled”?",
          options: forms(["rēxī", "rēgī", "dīxī", "dūxī"]), answer: "rēxī",
          whyNot: {
            "rēgī": "<i>Rēgī</i> is “to the king”, the dative of <i>rēx</i>: a noun, not a verb.",
            "dīxī": "<i>Dīxī</i> is “I said”, of <i>dīcō</i>: the same <i>-xī</i> on another verb.",
            "dūxī": "<i>Dūxī</i> is “I led”, of <i>dūcō</i>."
          },
          clues: [
            { say: "<i>Rēgī</i> is a form of the noun <i>rēx</i>.", eliminates: "rēgī" },
            { say: "“I said” is <i>dīxī</i>.", eliminates: "dīxī" }
          ],
          why: "<i>Regō, regere</i>, third part <b>rēxī</b>, “I ruled”. Mind the long marks: <i>regit</i>, “he / she / it rules”; <i>rēgis</i>, “of the king”." },
        { id: "c16-words-14", type: "choice", shuffle: true,
          prompt: "Which word means “brave” or “strong”?",
          options: forms(["fortis", "ācer", "celer", "dulcis"]), answer: "fortis",
          whyNot: {
            "ācer": "<i>Ācer</i> is “keen” of a mind, “fierce” of a war.",
            "celer": "<i>Celer</i> is “swift”.",
            "dulcis": "<i>Dulcis</i> is “sweet”."
          },
          clues: [
            { say: "“Swift” is <i>celer</i>.", eliminates: "celer" },
            { say: "“Sweet” is <i>dulcis</i>.", eliminates: "dulcis" }
          ],
          why: "<b>Fortis</b> is “brave” of a person, “strong” of a thing: <i>vir fortis</i>, <i>corpus forte</i>." },
        { id: "c16-words-15", type: "choice", shuffle: true, gap: true,
          prompt: "“The mother’s words are <u>sweet</u>.”" + GAP_PROMPT,
          words: [n("Verba", "nom", "verbum"), n("mātris", "gen", "māter"), v("sunt", "sum", "are"), P(T(PR(n("dulcia", "pred", "dulcis"), "Verba", "are")), ".")],
          translation: "The mother’s words are <b>sweet</b>.",
          options: forms(["dulcia", "fortia", "brevia", "facilia"]), answer: "dulcia",
          whyNot: {
            "fortia": "<i>Fortia</i>, “strong”, is the same form: the neuter plural, subject or object. The English says sweet.",
            "brevia": "<i>Brevia</i> is “short”: the same form, but the English says sweet.",
            "facilia": "<i>Facilia</i> is “easy”: the same form, but the English says sweet."
          },
          clues: [
            { say: "“Strong” is <i>fortia</i> here.", eliminates: "fortia" },
            { say: "“Easy” is <i>facilia</i> here.", eliminates: "facilia" }
          ],
          why: "“Sweet” is <i>dulcis</i>. With <i>sunt</i> it takes the case of <i>verba</i>, neuter, several: <b>dulcia</b>. Each card has that form; the meaning settles it." },
        { id: "c16-words-16", type: "choice", shuffle: true,
          prompt: "Which word means “powerful”?",
          options: forms(["potēns", "ingēns", "adulēscēns", "omnis"]), answer: "potēns",
          whyNot: {
            "ingēns": "<i>Ingēns</i> is “huge”: the same <i>-ēns</i>, but another word.",
            "adulēscēns": "<i>Adulēscēns</i> is “a young man or woman”: the same <i>-ēns</i>, and a noun.",
            "omnis": "<i>Omnis</i> means “every” or “all”: another word."
          },
          clues: [
            { say: "“Huge” is <i>ingēns</i>.", eliminates: "ingēns" },
            { say: "<i>Adulēscēns</i> is a person, a noun.", eliminates: "adulēscēns" }
          ],
          why: "<b>Potēns</b> is “powerful”: <i>rēx potēns</i>. Its base is in the genitive: <i>potentis</i>." }
      ]
    },
    /* ============================ FILE 8 ============================ */
    {
      id: "c16-final", n: 8, title: "Final Files: Chapter 16", notebook: "c16-fortis",
      blurb: "Everything of chapter 16 in one file.",
      briefing: [
        { mood: "wave",
          say: "The last file of chapter 16. Three things to keep in mind." },
        { mood: "point", point: "notebook", chart: "c16-fortis",
          say: "The adjective takes its noun’s gender, number and case. The endings need not look alike: <i>puerī fortēs</i>, <i>cum cīve fortī</i>." },
        { mood: "think", show: "recap",
          say: "Adjectives like <i>fortis</i> keep the i: <i>fortī</i>, <i>fortium</i>, <i>fortia</i>. The neuter has <i>forte</i> and <i>fortia</i>." },
        { mood: "point",
          say: "In the singular, <i>ingēns</i> and <i>potēns</i> have one subject form for every gender, and the neuter’s object form is the same: <i>mare ingēns</i>." },
        { mood: "search",
          say: "Let’s close the case of chapter 16, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "abl", text: "cum cīve fortī" },
          { k: "gen", text: "rēgum fortium" },
          { k: "nom", text: "forte, fortia; mare ingēns (the object form too)" },
          { k: "nom", text: "omnēs (everyone); omnia (everything)" }
        ]
      },
      questions: [
        { id: "c16-fin-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The sister learns from her <u>brave</u> brother.”" + GAP_PROMPT,
          words: [n("Soror", "nom", "soror"), AB("ā"), AFTER(n("frātre", "abl", "frāter"), "ā"), T(AJ("fortī", "abl", "fortis", "frātre")), P(v("discit", "discō", "learns"), ".")],
          translation: "The sister learns from her <b>brave</b> brother.",
          options: forms(["fortī", "forte", "fortem", "fortibus"]), answer: "fortī",
          whyNot: {
            "forte": "<i>Forte</i> rhymes with <i>frātre</i>, but it is the neuter’s subject or object form. The ablative is <i>fortī</i>.",
            "fortem": "<i>Fortem</i> is an object form. After <i>ā</i> comes the ablative.",
            "fortibus": "<i>Fortibus</i> is the dative or ablative of several. One brother."
          },
          clues: [
            { say: "After <i>ā</i>, the ablative: not the object form.", eliminates: "fortem" },
            { say: "One brother: not a form of several.", eliminates: "fortibus" }
          ],
          why: "“From her brave brother”: <i>frātre</i> is ablative after <i>ā</i>. The noun has <b>-e</b>; adjectives like <i>fortis</i> have <b>-ī</b>: <b>fortī</b>." },
        { id: "c16-fin-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The farmers do not love the <u>huge</u> sea.”" + GAP_PROMPT,
          words: [n("Agricolae", "nom", "agricola"), n("mare", "acc", "mare"), T(AJ("ingēns", "acc", "ingēns", "mare")), NON(), P(v("amant", "amō", "love"), ".")],
          translation: "The farmers do not love the <b>huge</b> sea.",
          options: forms(["ingēns", "ingentem", "ingentia", "ingentium"]), answer: "ingēns",
          whyNot: {
            "ingentem": "<i>Ingentem</i> is the object form of a masculine or feminine noun. <i>Mare</i> is neuter.",
            "ingentia": "<i>Ingentia</i> is the neuter plural, subject or object. <i>Mare</i> is one.",
            "ingentium": "<i>Ingentium</i> is the genitive plural, “of huge …”. <i>Mare</i> is one, and the object."
          },
          clues: [
            { say: "<i>Mare</i> is one: not the plural.", eliminates: "ingentia" },
            { say: "No “of” in the English.", eliminates: "ingentium" }
          ],
          why: "“The huge sea” is the object: <i>mare</i>, neuter, one. In the singular <i>ingēns</i> is the subject form of every gender, and the neuter’s object form: <b>ingēns</b>." },
        { id: "c16-fin-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The city is not strong without a powerful <u>king</u>.”" + GAP_PROMPT,
          words: [x("Sine", "sine", "without"), T(AFTER(n("rēge", "abl", "rēx"), "sine")), AJ("potentī", "abl", "potēns", "rēge"), n("urbs", "nom", "urbs"), NON(), P(v("valet", "valeō", "is strong"), ".")],
          translation: "The city is not strong without a powerful <b>king</b>.",
          options: forms(["rēge", "rēgī", "rēgem", "rēgum"]), answer: "rēge",
          whyNot: {
            "rēgī": "<i>Rēgī</i> rhymes with <i>potentī</i>, but it is “to the king”, the dative. After <i>sine</i> comes the ablative.",
            "rēgem": "<i>Rēgem</i> is the object form. After <i>sine</i> comes the ablative.",
            "rēgum": "<i>Rēgum</i> is “of the kings”, several. <i>Potentī</i> is one."
          },
          clues: [
            { say: "After <i>sine</i>, the ablative: not the object form.", eliminates: "rēgem" },
            { say: "<i>Potentī</i> is one: not “of the kings”.", eliminates: "rēgum" }
          ],
          why: "“Without a king”: <i>sine</i> takes the ablative, and <i>rēx</i> has <b>rēge</b> there. Here <i>potentī</i> is the ablative of <i>potēns</i>: the endings differ." },
        { id: "c16-fin-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The king hears about the brave <u>citizens</u>.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), DE(), T(AFTER(n("cīvibus", "abl", "cīvis"), "dē")), AJ("fortibus", "abl", "fortis", "cīvibus"), P(v("audit", "audiō", "hears"), ".")],
          translation: "The king hears about the brave <b>citizens</b>.",
          options: forms(["cīvibus", "cīvium", "cīvēs", "cīve"]), answer: "cīvibus",
          whyNot: {
            "cīvium": "<i>Cīvium</i> is “of the citizens”, the genitive plural. <i>Fortibus</i> is the dative or ablative.",
            "cīvēs": "<i>Cīvēs</i> is the subject or object form of several. After <i>dē</i> comes the ablative.",
            "cīve": "<i>Cīve</i> is the ablative of one. <i>Fortibus</i> is several."
          },
          clues: [
            { say: "After <i>dē</i>, the ablative: not the subject or object form.", eliminates: "cīvēs" },
            { say: "<i>Fortibus</i> is several: not one citizen.", eliminates: "cīve" }
          ],
          why: "“About the citizens”: <i>dē</i> takes the ablative, and <i>fortibus</i> is several: <b>cīvibus</b>. Here noun and adjective rhyme; the case settles it, not the rhyme." },
        { id: "c16-fin-5", type: "choice", shuffle: true,
          prompt: "Which word does the highlighted <i>ingentī</i> describe?",
          words: [n("Cōnsul", "nom", "cōnsul"), n("nōmen", "acc", "nōmen"), n("fīliī", "gen", "fīlius"), T(AJ("ingentī", "dat", "ingēns", "urbī")), n("urbī", "dat", "urbs"), P(v("dat", "dō", "gives"), ".")],
          translation: "The consul gives the <b>huge</b> city his son’s name.",
          options: forms(["urbī", "Cōnsul", "nōmen", "fīliī"]), answer: "urbī",
          whyNot: {
            "Cōnsul": "<i>Cōnsul</i> is the subject form: that would be <i>ingēns</i>.",
            "nōmen": "<i>Nōmen</i> is the neuter’s subject or object form: that would be <i>ingēns</i>.",
            "fīliī": "<i>Fīliī</i> is “of the son”, or the subject form of several: that would be <i>ingentis</i> or <i>ingentēs</i>."
          },
          clues: [
            { say: "<i>Cōnsul</i> is the subject: its adjective would be <i>ingēns</i>.", eliminates: "Cōnsul" },
            { say: "“Of the son” would want <i>ingentis</i>.", eliminates: "fīliī" }
          ],
          why: "<i>Ingentī</i> is dative or ablative, one. Of the nouns here, <b>urbī</b> is that: “to the huge city”, the dative." },
        { id: "c16-fin-6", type: "choice", shuffle: true,
          prompt: "Which word does the highlighted <i>ācrī</i> describe?",
          words: [n("Fīlius", "nom", "fīlius"), n("senis", "gen", "senex"), T(AJ("ācrī", "dat", "ācer", "discipulō")), n("discipulō", "dat", "discipulus"), n("librōs", "acc", "liber"), P(v("dat", "dō", "gives"), ".")],
          translation: "The old man’s son gives the <b>keen</b> student books.",
          options: forms(["discipulō", "Fīlius", "senis", "librōs"]), answer: "discipulō",
          whyNot: {
            "Fīlius": "<i>Fīlius</i> is the subject form: that would be <i>ācer</i>.",
            "senis": "<i>Senis</i> is “of the old man”, the genitive: that would be <i>ācris</i>.",
            "librōs": "<i>Librōs</i> is the object form of several: that would be <i>ācrēs</i>."
          },
          clues: [
            { say: "<i>Fīlius</i> is the subject: that would be <i>ācer</i>.", eliminates: "Fīlius" },
            { say: "<i>Librōs</i> is several, and <i>ācrī</i> is one.", eliminates: "librōs" }
          ],
          why: "<i>Ācrī</i> is dative or ablative, one. Of the nouns here, <b>discipulō</b> is that: “to the keen student”, the dative." },
        { id: "c16-fin-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy writes about a <u>short</u> war.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), DE(), AFTER(n("bellō", "abl", "bellum"), "dē"), T(AJ("brevī", "abl", "brevis", "bellō")), P(v("scrībit", "scrībō", "writes"), ".")],
          translation: "The boy writes about a <b>short</b> war.",
          options: forms(["brevī", "breve", "brevem", "brevibus"]), answer: "brevī",
          whyNot: {
            "breve": "<i>Breve</i> is the neuter’s subject or object form, as <i>bellum</i> is. After <i>dē</i> comes the ablative.",
            "brevem": "<i>Brevem</i> is the object form of a masculine or feminine noun. After <i>dē</i> comes the ablative.",
            "brevibus": "<i>Brevibus</i> is the dative or ablative of several. One war."
          },
          clues: [
            { say: "One war: not a form of several.", eliminates: "brevibus" },
            { say: "<i>Bellum</i> is neuter: not the masculine or feminine object form.", eliminates: "brevem" }
          ],
          why: "“About a short war”: <i>bellō</i> is ablative after <i>dē</i>. The noun has <b>-ō</b>; adjectives like <i>brevis</i> have <b>-ī</b> there: <b>brevī</b>." },
        { id: "c16-fin-8", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Fīliam", "acc", "fīlia"), n("cīvis", "gen", "cīvis"), T(AJ("fortis", "gen", "fortis", "cīvis")), P(v("vidēmus", "videō", "we see"), ".")],
          translation: "We see the daughter of the <b>brave</b> citizen.",
          options: cases(["gen", "nom", "acc", "abl"]), answer: "gen",
          whyNot: {
            nom: "<i>Fortis</i> can be a subject form, but “we” is the subject, in <i>vidēmus</i>, and <i>cīvis</i> here is “of”.",
            acc: "The object form would be <i>fortem</i>, and <i>fīliam</i> is the object.",
            abl: "The ablative would be <i>fortī</i>."
          },
          clues: [
            { say: "<i>Fīliam</i> is the object; its adjective would be <i>fortem</i>.", eliminates: "acc" },
            { say: "The ablative would be <i>fortī</i>.", eliminates: "abl" }
          ],
          why: "<i>Fortis</i> is a subject form of one, or the genitive. Here it goes with <i>cīvis</i>, “of the citizen”: the <b>genitive</b>." },
        { id: "c16-fin-9", type: "choice", shuffle: true, gap: true,
          prompt: "“This book is <u>easy</u>.”" + GAP_PROMPT,
          words: [AJ("Hic", "nom", "hic", "liber"), n("liber", "nom", "liber"), v("est", "sum", "is"), P(T(PR(n("facilis", "pred", "facilis"), "liber", "is")), ".")],
          translation: "This book is <b>easy</b>.",
          options: forms(["facilis", "difficilis", "brevis", "dulcis"]), answer: "facilis",
          whyNot: {
            "difficilis": "<i>Difficilis</i>, a subject form of one or a genitive, is “difficult”: the opposite. The English says easy.",
            "brevis": "<i>Brevis</i>, a subject form of one or a genitive, is “short”. The English says easy.",
            "dulcis": "<i>Dulcis</i>, a subject form of one or a genitive, is “sweet”. The English says easy."
          },
          clues: [
            { say: "“Short” is <i>brevis</i>.", eliminates: "brevis" },
            { say: "“Sweet” is <i>dulcis</i>.", eliminates: "dulcis" }
          ],
          why: "“Easy” is <i>facilis</i>. With <i>est</i> it says what <i>liber</i> is: masculine, one, the subject, <b>facilis</b>. <i>Difficilis</i> is the opposite." },
        { id: "c16-fin-10", type: "choice", shuffle: true,
          prompt: "“The sailors’ bodies are <u>strong</u>”: <i>corpora nautārum sunt fort-</i>. Which ending?",
          options: forms(["-ia", "-ium", "-a", "-is"]), answer: "-ia",
          whyNot: {
            "-ium": "<b>-ium</b> would match <i>nautārum</i>, “of”, the nearest noun. But the strong things are the bodies, the subject.",
            "-a": "<b>-a</b> ends <i>corpora</i>, a noun with no i there. Adjectives like <i>fortis</i> keep the i.",
            "-is": "<b>-is</b> makes a subject form of one, or the genitive. The bodies are several, and no “of” is asked."
          },
          clues: [
            { say: "<i>Corpora</i> is several: not a form of one.", eliminates: "-is" },
            { say: "The bodies are strong, not “of”: match the subject.", eliminates: "-ium" }
          ],
          why: "“The bodies are strong”: with <i>sunt</i>, match <i>corpora</i>, neuter, several. Adjectives like <i>fortis</i> keep the i: <b>-ia</b>, <i>fortia</i>." },
        { id: "c16-fin-11", type: "choice", shuffle: true,
          prompt: "“The praise <u>of all</u> the listeners”: <i>laudem omn- audītōrum</i>. Which ending?",
          options: forms(["-ium", "-um", "-ēs", "-ibus"]), answer: "-ium",
          whyNot: {
            "-um": "<b>-um</b> ends <i>audītōrum</i>: <i>audītor</i> has no i there. <i>Omnis</i> goes like <i>fortis</i> and keeps it.",
            "-ēs": "<b>-ēs</b> makes the subject or object form of several. The English says “of”.",
            "-ibus": "<b>-ibus</b> makes the dative or ablative of several. The English says “of”."
          },
          clues: [
            { say: "The English says “of”: not the subject or object form.", eliminates: "-ēs" },
            { say: "No “to” or “with” here.", eliminates: "-ibus" }
          ],
          why: "“Of all the listeners”: the genitive plural, like <i>audītōrum</i>. <i>Omnis</i> goes like <i>fortis</i>: <b>-ium</b>, <i>omnium</i>." },
        { id: "c16-fin-12", type: "choice", shuffle: true,
          prompt: "Which word means “swift”?",
          options: forms(["celer, celeris, celere", "ācer, ācris, ācre", "brevis, breve", "dulcis, dulce"]), answer: "celer, celeris, celere",
          whyNot: {
            "ācer, ācris, ācre": "<i>Ācer</i> is “keen” or “fierce”: three subject forms too, and it looks alike.",
            "brevis, breve": "<i>Brevis</i> is “short”.",
            "dulcis, dulce": "<i>Dulcis</i> is “sweet”."
          },
          clues: [
            { say: "“Short” is <i>brevis</i>.", eliminates: "brevis, breve" },
            { say: "“Sweet” is <i>dulcis</i>.", eliminates: "dulcis, dulce" }
          ],
          why: "<b>Celer, celeris, celere</b> is “swift”. It keeps its e: <i>celeris</i>, not like <i>ācris</i>." },
        { id: "c16-fin-13", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Everyone</u> hears the song.”" + GAP_PROMPT,
          words: [T(n("Omnēs", "nom", "omnis", { g: "everyone" })), n("carmen", "acc", "carmen"), P(v("audiunt", "audiō", "hear"), ".")],
          translation: "<b>Everyone</b> hears the song.",
          options: forms(["Omnēs", "Omnia", "Omnium", "Omnis"]), answer: "Omnēs",
          whyNot: {
            "Omnia": "<i>Omnia</i>, subject or object form of several, is things: “everything”. The English says everyone.",
            "Omnium": "<i>Omnium</i> is “of all”, the genitive plural. Everyone hears: the subject, with no “of”.",
            "Omnis": "<i>Omnis</i> is the subject form of one, or “of every”. <i>Audiunt</i> wants several: everyone."
          },
          clues: [
            { say: "<i>Omnia</i> would be things.", eliminates: "Omnia" },
            { say: "<i>Audiunt</i> is several: not the subject form of one.", eliminates: "Omnis" }
          ],
          why: "“Everyone” is people, several, the subject: <b>omnēs</b>, masculine or feminine, standing alone. So the verb is plural: <i>audiunt</i>." },
        { id: "c16-fin-14", type: "choice", shuffle: true,
          prompt: "Which word means “huge”?",
          options: forms(["ingēns", "potēns", "longus", "facilis"]), answer: "ingēns",
          whyNot: {
            "potēns": "<i>Potēns</i> is “powerful”: the same <i>-ēns</i>, but another word.",
            "longus": "<i>Longus</i> is “long”.",
            "facilis": "<i>Facilis</i> is “easy”."
          },
          clues: [
            { say: "<i>Longus</i> is “long”.", eliminates: "longus" },
            { say: "<i>Facilis</i> is “easy”.", eliminates: "facilis" }
          ],
          why: "<b>Ingēns</b> is “huge”: <i>mare ingēns</i>, “the huge sea”." },
        { id: "c16-fin-15", type: "choice", shuffle: true,
          prompt: "Which form of <i>fortis</i> goes with <i>corpus</i>, “a strong body”, as its subject?",
          options: forms(["forte", "fortis", "fortem", "fortia"]), answer: "forte",
          whyNot: {
            "fortis": "<i>Fortis</i> is a masculine or feminine subject form, or the genitive. <i>Corpus</i> is neuter, and the subject.",
            "fortem": "<i>Fortem</i> is the object form of a masculine or feminine noun.",
            "fortia": "<i>Fortia</i> is the neuter plural, subject or object. <i>Corpus</i> is one."
          },
          clues: [
            { say: "One body: not the plural.", eliminates: "fortia" },
            { say: "As its subject: not an object form.", eliminates: "fortem" }
          ],
          why: "<i>Corpus</i> is neuter, one, the subject. Adjectives like <i>fortis</i> have two subject forms: <i>fortis</i> for masculine and feminine, <b>forte</b> for the neuter." }
      ]
    },
  ];

  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["16"] = {
    chapter: 16,
    grade: 7,
    title: "Adjectives like <i>fortis</i>, <i>ācer</i> and <i>potēns</i>",
    bookTitle: "Third Declension Adjectives",
    jobs: JOBS,
    method: [
      { title: "Find its noun", text: "An adjective describes a noun. Find the noun and take its gender, number and case." },
      { title: "Match the noun", text: "Give the adjective the same three. The endings need not look alike: puella fortis, puerī fortēs." },
      { title: "Keep the i", text: "Adjectives like fortis: ablative singular -ī, genitive plural -ium, neuter plural subject and object -ia." }
    ],
    wordList: {
      intro: "Every Latin word of chapter 16, and every older word that the sentences and questions of these case files use, with its full dictionary entry.",
      groups: [
        { title: "Chapter 16: nouns", items: [
          { la: "aetās, aetātis", note: "f.", en: "period of life, life, age, an age, time" },
          { la: "audītor, audītōris", note: "m.", en: "hearer, listener, member of an audience" },
          { la: "clēmentia, clēmentiae", note: "f.", en: "mildness, gentleness, mercy" },
          { la: "mēns, mentis", note: "f.", en: "mind, thought, intention" },
          { la: "satura, saturae", note: "f.", en: "satire" },
          { la: "senex, senis", note: "m.", en: "old, aged; old man" }
        ] },
        { title: "Chapter 16: describing words (adjectives)", items: [
          { la: "ācer, ācris, ācre", en: "sharp, keen, eager; severe, fierce" },
          { la: "brevis, breve", en: "short, small, brief" },
          { la: "celer, celeris, celere", en: "swift, quick, rapid" },
          { la: "difficilis, difficile", en: "hard, difficult, troublesome" },
          { la: "dulcis, dulce", en: "sweet; pleasant, agreeable" },
          { la: "facilis, facile", en: "easy, agreeable" },
          { la: "fortis, forte", en: "strong, brave" },
          { la: "ingēns, (gen.) ingentis", en: "huge" },
          { la: "iūcundus, iūcunda, iūcundum", en: "pleasant, delightful, agreeable, pleasing" },
          { la: "longus, longa, longum", en: "long" },
          { la: "omnis, omne", en: "every, all" },
          { la: "potēns, (gen.) potentis", en: "able, powerful, mighty, strong" }
        ] },
        { title: "Chapter 16: other words", items: [
          { la: "quam", en: "how" }
        ] },
        { title: "Chapter 16: verbs (principal parts)", items: [
          { la: "regō, regere, rēxī, rēctum", en: "to rule, to guide, to direct" }
        ] },
        { title: "Older nouns (first declension)", items: [
          { la: "agricola, agricolae", note: "m.", en: "farmer" },
          { la: "cūra, cūrae", note: "f.", en: "care, attention, caution, anxiety" },
          { la: "fāma, fāmae", note: "f.", en: "rumor, report; fame, reputation" },
          { la: "fēmina, fēminae", note: "f.", en: "woman" },
          { la: "fīlia, fīliae", note: "f.", en: "daughter" },
          { la: "hōra, hōrae", note: "f.", en: "hour, time" },
          { la: "Italia, Italiae", note: "f.", en: "Italy" },
          { la: "nātūra, nātūrae", note: "f.", en: "nature" },
          { la: "nauta, nautae", note: "m.", en: "sailor" },
          { la: "patientia, patientiae", note: "f.", en: "suffering; patience, endurance" },
          { la: "patria, patriae", note: "f.", en: "fatherland, native land, (one’s) country" },
          { la: "philosophia, philosophiae", note: "f.", en: "philosophy" },
          { la: "poēta, poētae", note: "m.", en: "poet" },
          { la: "porta, portae", note: "f.", en: "gate, entrance, door" },
          { la: "puella, puellae", note: "f.", en: "girl" },
          { la: "rēgīna, rēgīnae", note: "f.", en: "queen" },
          { la: "rosa, rosae", note: "f.", en: "rose" },
          { la: "sapientia, sapientiae", note: "f.", en: "wisdom" },
          { la: "sententia, sententiae", note: "f.", en: "feeling, thought, opinion, vote, sentence" },
          { la: "via, viae", note: "f.", en: "way, road, street" },
          { la: "vīta, vītae", note: "f.", en: "life; mode of life" }
        ] },
        { title: "Older nouns (second declension)", items: [
          { la: "ager, agrī", note: "m.", en: "field, farm" },
          { la: "amīcus, amīcī (m.), and amīca, amīcae (f.)", en: "friend" },
          { la: "bellum, bellī", note: "n.", en: "war" },
          { la: "caelum, caelī", note: "n.", en: "sky, heaven" },
          { la: "discipulus, discipulī (m.); discipula, discipulae (f.)", en: "learner, pupil, student" },
          { la: "dōnum, dōnī", note: "n.", en: "gift, present" },
          { la: "factum, factī", note: "n.", en: "deed, act, achievement" },
          { la: "fīlius, fīliī", note: "m.", en: "son" },
          { la: "liber, librī", note: "m.", en: "book (not <i>līber</i>, “free”)" },
          { la: "magister, magistrī (m.); magistra, magistrae (f.)", en: "teacher" },
          { la: "officium, officiī", note: "n.", en: "duty, service" },
          { la: "ōtium, ōtiī", note: "n.", en: "leisure, peace" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" },
          { la: "remedium, remediī", note: "n.", en: "cure, remedy" },
          { la: "verbum, verbī", note: "n.", en: "word" },
          { la: "vir, virī", note: "m.", en: "man, hero" }
        ] },
        { title: "Older nouns (third declension)", items: [
          { la: "adulēscēns, adulēscentis", note: "m.", en: "young man or young woman" },
          { la: "animal, animālis", note: "n.", en: "a living creature, animal" },
          { la: "ars, artis", note: "f.", en: "art, skill, craft" },
          { la: "auris, auris", note: "f.", en: "ear" },
          { la: "carmen, carminis", note: "n.", en: "song, poem" },
          { la: "cīvis, cīvis", note: "m./f.", en: "citizen" },
          { la: "cīvitās, cīvitātis", note: "f.", en: "state, citizenship" },
          { la: "cōnsul, cōnsulis", note: "m.", en: "consul" },
          { la: "corpus, corporis", note: "n.", en: "body" },
          { la: "frāter, frātris", note: "m.", en: "brother" },
          { la: "labor, labōris", note: "m.", en: "labor, work, toil; a work, production" },
          { la: "laus, laudis", note: "f.", en: "praise, glory, fame" },
          { la: "mare, maris", note: "n.", en: "sea" },
          { la: "māter, mātris", note: "f.", en: "mother" },
          { la: "mōs, mōris", note: "m.", en: "habit, custom, manner" },
          { la: "nēmō, nūllīus, nēminī, nēminem, nūllō, (or) nūllā", note: "m./f.", en: "no one, nobody (“of no one” and “from no one” are borrowed from <i>nūllus</i>)" },
          { la: "nōmen, nōminis", note: "n.", en: "name" },
          { la: "pars, partis", note: "f.", en: "part, share; direction" },
          { la: "pāx, pācis", note: "f.", en: "peace" },
          { la: "rēx, rēgis", note: "m.", en: "king" },
          { la: "scrīptor, scrīptōris", note: "m.", en: "writer, author" },
          { la: "senectūs, senectūtis", note: "f.", en: "old age" },
          { la: "soror, sorōris", note: "f.", en: "sister" },
          { la: "tempestās, tempestātis", note: "f.", en: "period of time, season; weather, storm" },
          { la: "tempus, temporis", note: "n.", en: "time; occasion, opportunity" },
          { la: "urbs, urbis", note: "f.", en: "city" },
          { la: "vēritās, vēritātis", note: "f.", en: "truth" },
          { la: "virtūs, virtūtis", note: "f.", en: "manliness, courage; excellence, character, worth, virtue" },
          { la: "voluptās, voluptātis", note: "f.", en: "pleasure" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "acerbus, acerba, acerbum", en: "harsh, bitter, grievous" },
          { la: "bonus, bona, bonum", en: "good, kind" },
          { la: "līber, lībera, līberum", en: "free" },
          { la: "magnus, magna, magnum", en: "large, great; important" },
          { la: "miser, misera, miserum", en: "wretched, miserable, unfortunate" },
          { la: "noster, nostra, nostrum", en: "our, ours" },
          { la: "pulcher, pulchra, pulchrum", en: "beautiful, handsome; fine" },
          { la: "tuus, tua, tuum", en: "your (one person’s)" }
        ] },
        { title: "Older pronouns", items: [
          { la: "hic, haec, hoc", en: "this; the latter; he, she, it, they" },
          { la: "quid", en: "what" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "(re)maneō, (re)manēre, (re)mānsī, (re)mānsum", en: "to remain, to stay, to abide, to continue" },
          { la: "amō, amāre, amāvī, amātum", en: "to love, to like" },
          { la: "audiō, audīre, audīvī, audītum", en: "to hear, to listen to" },
          { la: "cēnō, cēnāre, cēnāvī, cēnātum", en: "to dine" },
          { la: "cōgitō, cōgitāre, cōgitāvī, cōgitātum", en: "to think, to ponder, to consider, to plan" },
          { la: "currō, currere, cucurrī, cursum", en: "to run, to rush, to move quickly" },
          { la: "dēmōnstrō, dēmōnstrāre, dēmōnstrāvī, dēmōnstrātum", en: "to point out, to show, to demonstrate" },
          { la: "dīcō, dīcere, dīxī, dictum", en: "to say, to tell, to speak; to name, to call" },
          { la: "discō, discere, didicī", en: "to learn (only three principal parts)" },
          { la: "dō, dare, dedī, datum", en: "to give, to offer" },
          { la: "doceō, docēre, docuī, doctum", en: "to teach" },
          { la: "dūcō, dūcere, dūxī, ductum", en: "to lead; to consider, to regard; to prolong" },
          { la: "errō, errāre, errāvī, errātum", en: "to wander; to err, to go astray, to make a mistake" },
          { la: "exspectō, exspectāre, exspectāvī, exspectātum", en: "to look for, to expect, to await" },
          { la: "habeō, habēre, habuī, habitum", en: "to have, to hold, to possess; to consider, to regard" },
          { la: "iuvō, iuvāre, iūvī, iūtum", en: "to help, to aid; to please" },
          { la: "laudō, laudāre, laudāvī, laudātum", en: "to praise" },
          { la: "scrībō, scrībere, scrīpsī, scrīptum", en: "to write, to compose" },
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist" },
          { la: "terreō, terrēre, terruī, territum", en: "to frighten, to terrify" },
          { la: "timeō, timēre, timuī", en: "to fear, to be afraid (of)" },
          { la: "valeō, valēre, valuī, valitūrum", en: "to be strong, to have power; to be well" },
          { la: "veniō, venīre, vēnī, ventum", en: "to come, to arrive" },
          { la: "videō, vidēre, vīdī, vīsum", en: "to see; to observe, to understand" },
          { la: "vītō, vītāre, vītāvī, vītātum", en: "to avoid, to shun" }
        ] },
        { title: "Older little words", items: [
          { la: "ā / ab (+abl.)", en: "from, away from; by (<i>ab</i> before a vowel or h)" },
          { la: "ad", note: "preposition (takes the accusative)", en: "to, up to, near to" },
          { la: "cum", note: "preposition (takes the ablative)", en: "with (on the end of <i>mē</i>, <i>tē</i>, <i>sē</i>, <i>nōbīs</i>, <i>vōbīs</i>: <i>sēcum</i>)" },
          { la: "dē", note: "preposition (takes the ablative)", en: "down from, from; about, concerning" },
          { la: "hodiē", en: "today" },
          { la: "in", note: "preposition (takes the ablative here)", en: "in, on" },
          { la: "nōn", en: "not" },
          { la: "quandō", en: "when" },
          { la: "quārē", en: "because of which thing; therefore, wherefore, why" },
          { la: "sine", note: "preposition (takes the ablative)", en: "without" },
          { la: "ubi", en: "where, when" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
