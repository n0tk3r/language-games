/*!
 * Case Detective: the case files of Wheelock's chapter 9 (7th grade, Latin IB), unit "9" (2.12).
 *
 * This file is DATA ONLY. It sets window.CD_UNITS["9"] and has no other effect. The game loads it when a
 * player's casebook opens chapter 9 (js/courses.js lists it, with its add-ons js/units/ch09t.js and ch09l.js).
 *
 * Strings named say / right / wrong / why / prompt / translation / hook / en (of the word list) / title (of
 * the unit and of a word-list group), and the texts in whyNot, may contain the inline tags <b>, <i> and <u>
 * only. Everything else is plain text: file titles and blurbs, the method, recap items, option labels and subs,
 * a word's g and tag, a word-list note.
 *
 * Shape: the unit shape of js/units/ch07.js and ch08.js. Everything not listed there is as in CD_DATA (see the
 * header of js/data.js):
 *
 * CD_UNITS["9"] = {
 *   chapter: 9, grade: 7, title, bookTitle,      // bookTitle: Wheelock's own chapter title
 *   jobs:     { pred }   the predicate nominative, exactly as js/units/ch04.js and ch08.js define it: this is the
 *                        first unit of grade 7, and the sentences mark their predicate words with it (no question
 *                        asks it)
 *   method:   [{ title, text }] x3,
 *   (no charts of its own: the Notebook's charts of hic, ille, iste and sōlus are the game's, in js/charts-cd.js;
 *   a beat of c9-hic points there)
 *   wordList: { intro, groups: [{ title, items: [{ la, note?, en }] }] },
 *   files: [
 *     c9-hic      1  hic, haec, hoc: the three genders, the object forms and the plural; the gender from the
 *                    noun's entry (hic agricola, hoc carmen); haec as feminine singular and neuter plural
 *     c9-ille     2  ille, illa, illud: the same, and hic (near) against ille (far)
 *     c9-odd      3  the odd endings: huius, illīus ("of"), huic, illī ("to") in every gender; illī as "those
 *                    men"; the ablatives hōc, hāc, illō, illā against hoc and illa; the plural like magnus
 *     c9-alone    4  standing alone: he, she, it, they, these things; ille … hic, the former … the latter; ille
 *                    after a name, "that famous"; iste, "that of yours"
 *     c9-solus    5  the nine words of UNUS NAUTA: -īus "of" and -ī "to" in every gender; aliud; the pairs
 *                    (alius / alter, ūllus / nūllus, uter / neuter) and the phrases aliī … aliī, nōn sōlum …
 *                    sed etiam, alter … alter
 *     c9-final    6  the chapter mixed: loca and locī, in with the accusative ("into") and the ablative ("in"),
 *                    enim, nimis, studium, morbus, and the plural forms of hic and ille
 *   ]
 * }
 * "Say It in English" (c9-say, file 7, add-on "9t") and "Say It in Latin" (c9-lat, file 8, add-on "9l") come
 * after these; then the "Every noun" file (c9-nouns), which the game makes. Chapter 9 has no new verb, so there
 * is no "Every verb" file.
 *
 * Words: chapters 1 to 9 of the vocabulary file only. Every lemma is a headword of that file letter for letter,
 * and every word-list entry is its full dictionary entry. Every Latin card and every Latin word of a text is a
 * real form of a word of chapters 1 to 9, macrons as the book prints them. Verbs: the present, imperfect and
 * future of the first, second and third conjugations, sum and possum, and the infinitive.
 * Option keys. A Latin card's key is its form, or the words it shows (latin: true). A card that names a case has
 * the key of the case.
 * Word: { w, r, lemma, g, t?, after?, tag? } as in data.js. Tags: "describes X" (a describing or pointing word
 * and its noun), "says what X is / are / were" (a predicate word and its subject), "after X" (a noun after in,
 * sine or dē). A pointing word that stands alone has the role of its own case and no tag.
 * (2.13.4) The alibis (whyNot) and case notes (why) teach the step and the rule, not the answer alone.
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* the meaning of each noun, describing word and pointing word: shown when a word is tapped, so it never tells
     the case */
  var LEX = {
    "ager": "field, farm", "agricola": "farmer", "amīcus": "friend", "bellum": "war", "carmen": "song, poem",
    "Cicerō": "Cicero", "cīvitās": "state", "cōnsilium": "plan, advice", "discipulus": "student, pupil",
    "dōnum": "gift", "fāma": "fame, reputation", "fēmina": "woman", "fīlia": "daughter", "fīlius": "son",
    "frāter": "brother", "īra": "anger", "liber": "book", "lībertās": "liberty",
    "litterae": "a letter (that is sent), literature", "loca": "places, region", "locus": "place",
    "magister": "teacher", "morbus": "sickness", "nauta": "sailor", "nōmen": "name", "pāx": "peace",
    "pecūnia": "money", "perīculum": "danger", "poēta": "poet", "populus": "people, nation", "puella": "girl",
    "puer": "boy", "rēgīna": "queen", "remedium": "cure, remedy", "rēx": "king", "rosa": "rose",
    "soror": "sister", "terra": "land, earth", "tyrannus": "tyrant", "vir": "man", "virtūs": "courage, virtue",
    "bonus": "good, kind", "magnus": "great, big", "meus": "my", "multus": "much, many", "novus": "new, strange",
    "pulcher": "beautiful",
    "hic": "this", "ille": "that", "iste": "that (of yours)",
    "alius": "other, another", "alter": "the other (of two)", "neuter": "neither", "nūllus": "no, none",
    "sōlus": "alone, only", "tōtus": "whole", "ūllus": "any", "ūnus": "one", "uter": "which (of two)"
  };

  function ext(o, extra) { if (extra) { for (var k in extra) { o[k] = extra[k]; } } return o; }
  /** noun, describing word or pointing word */
  function n(form, role, lemma, extra) { return ext({ w: form, r: role, lemma: lemma, g: LEX[lemma] }, extra); }
  /** verb, with the meaning of this exact form */
  function v(form, lemma, gloss, extra) { return ext({ w: form, r: "verb", lemma: lemma, g: gloss }, extra); }
  /** an infinitive, with its meaning (“to dine”) and its tag */
  function INF(form, lemma, gloss) { return { w: form, r: "verb", lemma: lemma, g: gloss, tag: "infinitive" }; }
  /** a word without a case of its own to find (an adverb, a little word, "not") */
  function x(form, lemma, gloss) { return { w: form, r: null, lemma: lemma, g: gloss }; }
  /** mark the highlighted target word */
  function T(word) { word.t = true; return word; }
  /** punctuation printed right after the word */
  function P(word, punct) { word.after = punct; return word; }
  /** a describing or pointing word: its label names the noun it goes with */
  function A(word, noun) { word.tag = "describes " + noun; return word; }
  /** a predicate word: its label names the subject and the verb (“says what carmen is”) */
  function PR(word, subject, be) { word.tag = "says what " + subject + " " + be; return word; }
  /** in with the ablative, “in, on” */
  function IN(capital) { return x(capital ? "In" : "in", "in", "in, on"); }
  /** in with the accusative, “into” (chapter 9) */
  function INTO() { return x("in", "in", "into"); }
  function SINE(capital) { return x(capital ? "Sine" : "sine", "sine", "without"); }
  function DE(capital) { return x(capital ? "Dē" : "dē", "dē", "down from, about"); }
  function NON() { return x("nōn", "nōn", "not"); }
  function SED() { return x("sed", "sed", "but"); }

  /* ------------------------------------------------------------------- jobs */
  /* the predicate nominative of chapter 4 (js/units/ch04.js), the same in every field */
  var JOBS = {
    pred: { key: "pred", name: "Predicate nominative", abbr: "Pred. nom.", question: "The subject is what?",
            job: "with sum, it says what the subject is; it is nominative, like the subject", tag: "says what the subject is",
            hook: "<i>Sum</i> works like an equals sign: <i>Vir est agricola</i>, the man = a farmer. Both sides are <b>nominative</b>. A describing word can stand there too: <i>Vir est bonus</i>.",
            of: "nom" }
  };

  /* ---------------------------------------------------------------- options */
  var CASE_NAME = { nom: "Nominative", gen: "Genitive", dat: "Dative", acc: "Accusative", abl: "Ablative", voc: "Vocative", pred: "Nominative" };
  /* the case alone: what case is the pointing word? */
  function cases(keys) { return keys.map(function (k) { return { k: k, label: CASE_NAME[k] }; }); }
  function forms(list) { return list.map(function (f) { return { k: f, label: f, latin: true }; }); }
  var CASE_PROMPT = "What case is the highlighted word?";
  var GAP_PROMPT = " Which form fills the gap?";

  /* ------------------------------------------------------------------ files */
  var FILES = [
    /* ============================ FILE 1 ============================ */
    {
      id: "c9-hic", n: 1, title: "This Here: hic, haec, hoc",
      blurb: "hic, haec, hoc: one word for “this”, three genders.",
      briefing: [
        { mood: "wave",
          say: "Chapter 9 brings <b>pointing words</b>. <i>Hic</i> means “this”: something near me." },
        { mood: "point", show: "recap",
          say: "It has a form for each gender: <i>hic liber</i>, <i>haec puella</i>, <i>hoc dōnum</i>. It agrees with its noun like <i>magnus</i>, and it usually stands before it." },
        { mood: "think",
          say: "The gender comes from the noun’s entry, not from its look: <i>hic poēta</i>, <i>hoc carmen</i>." },
        { mood: "point",
          say: "Object forms: <i>hunc</i>, <i>hanc</i>, <i>hoc</i>. More than one: <i>hī</i>, <i>hae</i>, <i>haec</i>; <i>hōs</i>, <i>hās</i>, <i>haec</i>. So <i>haec</i> does two jobs." },
        { mood: "search", point: "notebook", chart: "c09-hic",
          say: "The whole chart of <i>hic</i> is in your <b>Notebook</b>. Let’s point at some things!" }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "hic liber, haec puella, hoc dōnum: this book, girl, gift" },
          { k: "acc", text: "hunc librum, hanc puellam, hoc dōnum: as the object" },
          { k: "nom", text: "more than one: hī, hae, haec (these)" },
          { k: "acc", text: "more than one, as the object: hōs, hās, haec" }
        ]
      },
      questions: [
        { id: "c9-hic-1", type: "choice", shuffle: true,
          prompt: "Which is “this girl”?",
          options: forms(["haec puella", "hic puella", "hoc puella", "hae puella"]), answer: "haec puella",
          whyNot: {
            "hic puella": "<i>Hic</i> is the masculine form, as in <i>hic liber</i>. <i>Puella</i> is feminine.",
            "hoc puella": "<i>Hoc</i> is the neuter form, as in <i>hoc dōnum</i>. <i>Puella</i> is feminine.",
            "hae puella": "<i>Hae</i> is plural, “these”: <i>hae puellae</i>. One girl needs the singular."
          },
          clues: [
            { say: "<i>Puella</i> is feminine.", eliminates: "hic puella" },
            { say: "One girl: “this”, not “these”.", eliminates: "hae puella" }
          ],
          why: "<i>Puella</i> is feminine, singular, nominative, and so is <b>haec</b>: <b>haec puella</b>, “this girl”. The three genders: <i>hic</i>, <i>haec</i>, <i>hoc</i>." },
        { id: "c9-hic-2", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>This</u> farmer has many fields.”" + GAP_PROMPT,
          words: [T(A(n("Hic", "nom", "hic"), "agricola")), n("agricola", "nom", "agricola"), A(n("multōs", "acc", "multus"), "agrōs"), n("agrōs", "acc", "ager"), P(v("habet", "habeō", "has"), ".")],
          translation: "<b>This</b> farmer has many fields.",
          options: forms(["hic", "haec", "hoc", "hunc"]), answer: "hic",
          whyNot: {
            "haec": "<i>Haec</i> is feminine, or neuter plural. <i>Agricola</i> ends in <b>-a</b>, but a farmer is masculine: the entry says m.",
            "hoc": "<i>Hoc</i> is neuter, as in <i>hoc dōnum</i>. A farmer is masculine.",
            "hunc": "<i>Hunc</i> is the object form. The farmer is the subject: he has the fields."
          },
          clues: [
            { say: "Look at the entry: <i>agricola, agricolae</i>, <b>m.</b>", eliminates: "haec" },
            { say: "The farmer is the subject: he has the fields.", eliminates: "hunc" }
          ],
          why: "<i>Agricola</i> is masculine, though it ends in <b>-a</b>, so “this farmer” is <b>hic agricola</b>. A pointing word follows its noun’s gender, not its look." },
        { id: "c9-hic-3", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>This</u> song is new.”" + GAP_PROMPT,
          words: [T(A(n("Hoc", "nom", "hic"), "carmen")), n("carmen", "nom", "carmen"), PR(n("novum", "pred", "novus"), "carmen", "is"), P(v("est", "sum", "is"), ".")],
          translation: "<b>This</b> song is new.",
          options: forms(["hoc", "hic", "haec", "hunc"]), answer: "hoc",
          whyNot: {
            "hic": "<i>Hic</i> is masculine. <i>Carmen</i> is neuter: <i>carmen, carminis</i>, n.",
            "haec": "<i>Haec</i> is feminine, or neuter plural, “these”. One song is singular.",
            "hunc": "<i>Hunc</i> is the masculine object form. The song is a neuter subject."
          },
          clues: [
            { say: "<i>Carmen, carminis</i> is <b>n.</b>, neuter.", eliminates: "hic" },
            { say: "One song: singular.", eliminates: "haec" }
          ],
          why: "Look at the entry: <i>carmen, carminis</i>, n. A pointing word takes its noun’s gender: <b>hoc carmen</b>, “this song”. <i>Novum</i> is neuter too." },
        { id: "c9-hic-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher praises <u>this</u> book.”" + GAP_PROMPT,
          words: [n("Magister", "nom", "magister"), T(A(n("hunc", "acc", "hic"), "librum")), n("librum", "acc", "liber"), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The teacher praises <b>this</b> book.",
          options: forms(["hunc", "hic", "hanc", "hoc"]), answer: "hunc",
          whyNot: {
            "hic": "<i>Hic</i> is the subject form. The book gets the praise: it is the object.",
            "hanc": "<i>Hanc</i> is feminine. <i>Liber</i> is masculine.",
            "hoc": "<i>Hoc</i> is neuter. <i>Liber, librī</i> is masculine."
          },
          clues: [
            { say: "<i>Librum</i> is the object: the pointing word that goes with it is accusative too.", eliminates: "hic" },
            { say: "<i>Liber, librī</i> is <b>m.</b>", eliminates: "hanc" }
          ],
          why: "<i>Librum</i> is masculine, singular, accusative, and so is <b>hunc</b>, “this book”. Like <i>bonum</i>, <i>hunc</i> ends in <b>-m</b> for the object." },
        { id: "c9-hic-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The poet loves <u>this</u> land.”" + GAP_PROMPT,
          words: [n("Poēta", "nom", "poēta"), T(A(n("hanc", "acc", "hic"), "terram")), n("terram", "acc", "terra"), P(v("amat", "amō", "loves"), ".")],
          translation: "The poet loves <b>this</b> land.",
          options: forms(["hanc", "haec", "hunc", "hās"]), answer: "hanc",
          whyNot: {
            "haec": "With a feminine noun, <i>haec</i> is the subject form. The land is loved: it is the object.",
            "hunc": "<i>Hunc</i> is masculine. <i>Terra</i> is feminine.",
            "hās": "<i>Hās</i> is plural, “these”. One land is singular."
          },
          clues: [
            { say: "The poet loves; the land gets the action.", eliminates: "haec" },
            { say: "<i>Terram</i> is singular.", eliminates: "hās" }
          ],
          why: "<i>Terram</i> is feminine, singular, accusative, and so is <b>hanc</b>, “this land”. The poet is masculine, but <i>hanc</i> goes with the land." },
        { id: "c9-hic-6", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Rēx", "nom", "rēx"), T(A(n("hoc", "acc", "hic"), "dōnum")), n("dōnum", "acc", "dōnum"), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The king praises <b>this</b> gift.",
          options: cases(["acc", "nom", "abl", "gen"]), answer: "acc",
          whyNot: {
            nom: "<i>Hoc</i> can be the subject form too, but <i>Rēx</i> is the subject: the king praises.",
            abl: "The ablative is <i>hōc</i>, with a long ō. <i>Hoc</i> has a short o.",
            gen: "The genitive is “of”, and “of this” would be <i>huius</i>. Here the gift itself is praised."
          },
          clues: [
            { say: "The king does the praising: <i>Rēx</i> is the subject.", eliminates: "nom" },
            { say: "<i>Hoc</i> has no long mark: it is not <i>hōc</i>.", eliminates: "abl" }
          ],
          why: "<i>Hoc</i> goes with <i>dōnum</i>, the gift that is praised: <b>accusative</b>. A neuter’s object form is the same as its subject form: <i>hoc dōnum</i>." },
        { id: "c9-hic-7", type: "choice", shuffle: true,
          prompt: "Which is “these men”, as the subject?",
          options: forms(["hī virī", "hae virī", "hōs virōs", "hic vir"]), answer: "hī virī",
          whyNot: {
            "hae virī": "<i>Hae</i> is feminine, as in <i>hae puellae</i>. <i>Vir</i> is masculine.",
            "hōs virōs": "<i>Hōs virōs</i> is the object form. The subject needs the nominative.",
            "hic vir": "<i>Hic vir</i> is “this man”: one man. “These” is plural."
          },
          clues: [
            { say: "<i>Vir</i> is masculine.", eliminates: "hae virī" },
            { say: "The subject is nominative.", eliminates: "hōs virōs" }
          ],
          why: "“These men” as the subject: masculine, plural, nominative, <b>hī virī</b>. <i>Hī</i> ends in <b>-ī</b>, like <i>bonī</i>." },
        { id: "c9-hic-8", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>These</u> girls are friends.”" + GAP_PROMPT,
          words: [T(A(n("Hae", "nom", "hic"), "puellae")), n("puellae", "nom", "puella"), PR(n("amīcae", "pred", "amīcus"), "puellae", "are"), P(v("sunt", "sum", "are"), ".")],
          translation: "<b>These</b> girls are friends.",
          options: forms(["hae", "haec", "hī", "hās"]), answer: "hae",
          whyNot: {
            "haec": "<i>Haec puella</i> is one girl. Many girls need <i>hae</i>.",
            "hī": "<i>Hī</i> is masculine, as in <i>hī virī</i>. Girls are feminine.",
            "hās": "<i>Hās</i> is the object form. The girls are the subject."
          },
          clues: [
            { say: "<i>Puellae</i>: feminine and plural.", eliminates: "hī" },
            { say: "The girls are the subject.", eliminates: "hās" }
          ],
          why: "<b>Hae puellae</b>, “these girls”: feminine plural subject. <i>Haec</i>, with <b>c</b>, is one girl or neuter things." },
        { id: "c9-hic-9", type: "choice", shuffle: true,
          prompt: "Which is “these gifts”?",
          options: forms(["haec dōna", "hae dōna", "hoc dōna", "hī dōna"]), answer: "haec dōna",
          whyNot: {
            "hae dōna": "<i>Hae</i> is feminine plural, as in <i>hae puellae</i>. <i>Dōna</i> is neuter: as subject or object it takes <i>haec</i>.",
            "hoc dōna": "<i>Hoc</i> is one thing, “this”. <i>Dōna</i> is plural.",
            "hī dōna": "<i>Hī</i> is masculine. <i>Dōnum</i> is neuter."
          },
          clues: [
            { say: "<i>Dōnum, dōnī</i> is <b>n.</b>", eliminates: "hī dōna" },
            { say: "<i>Dōna</i> is plural.", eliminates: "hoc dōna" }
          ],
          why: "As subject or object, the neuter plural of <i>hic</i> is <b>haec</b>: <b>haec dōna</b>, “these gifts”. So <i>haec</i> does two jobs: <i>haec puella</i>, <i>haec dōna</i>." },
        { id: "c9-hic-10", type: "choice", shuffle: true, gap: true,
          prompt: "“We praise <u>these</u> queens.”" + GAP_PROMPT,
          words: [T(A(n("Hās", "acc", "hic"), "rēgīnās")), n("rēgīnās", "acc", "rēgīna"), P(v("laudāmus", "laudō", "we praise"), ".")],
          translation: "We praise <b>these</b> queens.",
          options: forms(["hās", "hae", "hōs", "hanc"]), answer: "hās",
          whyNot: {
            "hae": "<i>Hae</i> is the subject form. We praise: the queens are the object.",
            "hōs": "<i>Hōs</i> is masculine. Queens are feminine.",
            "hanc": "<i>Hanc</i> is one queen. <i>Rēgīnās</i> is plural."
          },
          clues: [
            { say: "<i>Laudāmus</i>: we do the praising. The queens get the action.", eliminates: "hae" },
            { say: "<i>Rēgīnās</i> is plural.", eliminates: "hanc" }
          ],
          why: "Ask who praises: we do, <i>laudāmus</i>, so the queens are the object. Feminine plural object: <b>hās rēgīnās</b>, “these queens”. <i>Hās</i> ends in <b>-ās</b>, like <i>rēgīnās</i>." }
      ]
    },

    /* ============================ FILE 2 ============================ */
    {
      id: "c9-ille", n: 2, title: "That There: ille, illa, illud",
      blurb: "ille, illa, illud: “that” one, over there.",
      briefing: [
        { mood: "wave",
          say: "<i>Ille</i> means “that”: something away from me, over there." },
        { mood: "point", show: "recap",
          say: "Three genders again: <i>ille liber</i>, <i>illa puella</i>, <i>illud dōnum</i>." },
        { mood: "think",
          say: "Apart from <i>ille</i> and <i>illud</i>, these forms look like <i>magnus</i>: <i>illum</i>, <i>illam</i>; <i>illī</i>, <i>illae</i>, <i>illa</i>; <i>illōs</i>, <i>illās</i>, <i>illa</i>." },
        { mood: "point",
          say: "The noun’s entry still decides: <i>ille nauta</i>, <i>illī nautae</i>, <i>illa virtūs</i>." },
        { mood: "search", point: "notebook", chart: "c09-ille",
          say: "<i>Hic</i> is near, <i>ille</i> is far: <i>hic liber</i>, this book here; <i>ille liber</i>, that book there. The chart of <i>ille</i> is in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "ille liber, illa puella, illud dōnum: that book, girl, gift" },
          { k: "acc", text: "illum librum, illam puellam, illud dōnum: as the object" },
          { k: "nom", text: "more than one: illī, illae, illa (those)" },
          { k: "acc", text: "more than one, as the object: illōs, illās, illa" }
        ]
      },
      questions: [
        { id: "c9-ille-1", type: "choice", shuffle: true,
          prompt: "Which is “that boy”?",
          options: forms(["ille puer", "illa puer", "illud puer", "illī puerī"]), answer: "ille puer",
          whyNot: {
            "illa puer": "<i>Illa</i> is feminine, as in <i>illa puella</i>. A boy is masculine.",
            "illud puer": "<i>Illud</i> is neuter, as in <i>illud dōnum</i>. A boy is masculine.",
            "illī puerī": "<i>Illī puerī</i> is “those boys”: more than one."
          },
          clues: [
            { say: "<i>Puer</i> is masculine.", eliminates: "illa puer" },
            { say: "One boy: singular.", eliminates: "illī puerī" }
          ],
          why: "<i>Puer</i> is masculine, singular, nominative: <b>ille puer</b>, “that boy”. The three genders: <i>ille</i>, <i>illa</i>, <i>illud</i>." },
        { id: "c9-ille-2", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>That</u> courage is great.”" + GAP_PROMPT,
          words: [T(A(n("Illa", "nom", "ille"), "virtūs")), n("virtūs", "nom", "virtūs"), PR(n("magna", "pred", "magnus"), "virtūs", "is"), P(v("est", "sum", "is"), ".")],
          translation: "<b>That</b> courage is great.",
          options: forms(["illa", "ille", "illud", "illam"]), answer: "illa",
          whyNot: {
            "ille": "<i>Ille</i> is masculine. <i>Virtūs</i> ends in <b>-ūs</b>, but it is feminine: <i>virtūs, virtūtis</i>, f.",
            "illud": "<i>Illud</i> is neuter. <i>Virtūs</i> is feminine.",
            "illam": "<i>Illam</i> is the object form. Courage is the subject here."
          },
          clues: [
            { say: "<i>Virtūs, virtūtis</i> is <b>f.</b>, whatever its ending.", eliminates: "ille" },
            { say: "Courage is the subject.", eliminates: "illam" }
          ],
          why: "<i>Virtūs</i> is feminine, so “that courage” is <b>illa virtūs</b>. <i>Magna</i> is feminine too: <i>Illa virtūs magna est</i>." },
        { id: "c9-ille-3", type: "choice", shuffle: true, gap: true,
          prompt: "“I love <u>that</u> gift.”" + GAP_PROMPT,
          words: [T(A(n("Illud", "acc", "ille"), "dōnum")), n("dōnum", "acc", "dōnum"), P(v("amō", "amō", "I love"), ".")],
          translation: "I love <b>that</b> gift.",
          options: forms(["illud", "illum", "illa", "ille"]), answer: "illud",
          whyNot: {
            "illum": "<i>Illum</i> is masculine. A neuter’s object form is its subject form: <i>illud</i>.",
            "illa": "<i>Illa</i> is feminine, or neuter plural, “those”. One gift is singular.",
            "ille": "<i>Ille</i> is the masculine subject form. <i>Dōnum</i> is neuter."
          },
          clues: [
            { say: "<i>Dōnum, dōnī</i> is <b>n.</b>", eliminates: "ille" },
            { say: "One gift: singular.", eliminates: "illa" }
          ],
          why: "A neuter has one form for subject and object: <b>illud dōnum</b>, “that gift”. Not <i>illum</i>: <b>-um</b> is <i>dōnum</i>’s ending, but <i>ille</i>’s neuter is <i>illud</i>." },
        { id: "c9-ille-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The farmer helps <u>that</u> sailor.”" + GAP_PROMPT,
          words: [n("Agricola", "nom", "agricola"), T(A(n("illum", "acc", "ille"), "nautam")), n("nautam", "acc", "nauta"), P(v("iuvat", "iuvō", "helps"), ".")],
          translation: "The farmer helps <b>that</b> sailor.",
          options: forms(["illum", "illam", "ille", "illud"]), answer: "illum",
          whyNot: {
            "illam": "<i>Nautam</i> ends in <b>-am</b>, but a sailor is masculine: <i>nauta, nautae</i>, m. <i>Illam</i> is feminine.",
            "ille": "<i>Ille</i> is the subject form. The sailor gets the help: he is the object.",
            "illud": "<i>Illud</i> is neuter. A sailor is masculine."
          },
          clues: [
            { say: "<i>Nauta, nautae</i> is <b>m.</b>", eliminates: "illam" },
            { say: "The sailor gets the help: the object.", eliminates: "ille" }
          ],
          why: "<i>Nautam</i> is masculine, singular, accusative, and so is <b>illum</b>, “that sailor”. A pointing word agrees with its noun, but need not look like it." },
        { id: "c9-ille-5", type: "choice", shuffle: true, gap: true,
          prompt: "“We see <u>that</u> queen.”" + GAP_PROMPT,
          words: [T(A(n("Illam", "acc", "ille"), "rēgīnam")), n("rēgīnam", "acc", "rēgīna"), P(v("vidēmus", "videō", "we see"), ".")],
          translation: "We see <b>that</b> queen.",
          options: forms(["illam", "illa", "illum", "illās"]), answer: "illam",
          whyNot: {
            "illa": "With a feminine noun, <i>illa</i> is the subject form. We see: the queen is the object.",
            "illum": "<i>Illum</i> is masculine. A queen is feminine.",
            "illās": "<i>Illās</i> is plural, “those”. One queen is singular."
          },
          clues: [
            { say: "<i>Vidēmus</i>: we do the seeing. The queen is seen.", eliminates: "illa" },
            { say: "<i>Rēgīnam</i> is singular.", eliminates: "illās" }
          ],
          why: "Ask who sees: we do, <i>vidēmus</i>, so the queen is the object. Feminine singular object: <b>illam rēgīnam</b>, “that queen”. Here <i>ille</i> ends like <i>magnam</i>." },
        { id: "c9-ille-6", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Those</u> sailors have money.”" + GAP_PROMPT,
          words: [T(A(n("Illī", "nom", "ille"), "nautae")), n("nautae", "nom", "nauta"), n("pecūniam", "acc", "pecūnia"), P(v("habent", "habeō", "(they) have"), ".")],
          translation: "<b>Those</b> sailors have money.",
          options: forms(["illī", "illae", "illōs", "ille"]), answer: "illī",
          whyNot: {
            "illae": "<i>Nautae</i> ends in <b>-ae</b>, but sailors are masculine. <i>Illae</i> is feminine.",
            "illōs": "<i>Illōs</i> is the object form. The sailors are the subject: they have the money.",
            "ille": "<i>Ille</i> is one sailor. <i>Habent</i> has more than one doer."
          },
          clues: [
            { say: "<i>Nauta, nautae</i> is <b>m.</b>", eliminates: "illae" },
            { say: "<i>Habent</i>: more than one subject.", eliminates: "ille" }
          ],
          why: "Masculine plural subject: <b>illī nautae</b>, “those sailors”. <i>Illī</i> ends like <i>bonī</i>, though <i>nautae</i> ends in <b>-ae</b>." },
        { id: "c9-ille-7", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Those</u> women advise the girls.”" + GAP_PROMPT,
          words: [T(A(n("Illae", "nom", "ille"), "fēminae")), n("fēminae", "nom", "fēmina"), n("puellās", "acc", "puella"), P(v("monent", "moneō", "(they) advise"), ".")],
          translation: "<b>Those</b> women advise the girls.",
          options: forms(["illae", "illa", "illī", "illās"]), answer: "illae",
          whyNot: {
            "illa": "<i>Illa</i> is one woman, or neuter things, “those things”. Here there are many women.",
            "illī": "As the subject, <i>illī</i> is masculine, as in <i>illī virī</i>. Women are feminine.",
            "illās": "<i>Illās</i> is the object form, like <i>puellās</i>. The women are the subject."
          },
          clues: [
            { say: "<i>Monent</i>: more than one woman.", eliminates: "illa" },
            { say: "The women do the advising: the subject.", eliminates: "illās" }
          ],
          why: "Ask who advises: <i>monent</i>, the women, so they are the subject. Feminine plural subject: <b>illae fēminae</b>, “those women”." },
        { id: "c9-ille-8", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Magister", "nom", "magister"), T(A(n("illa", "acc", "ille"), "nōmina")), n("nōmina", "acc", "nōmen"), P(v("scrībit", "scrībō", "writes"), ".")],
          translation: "The teacher writes <b>those</b> names.",
          options: cases(["acc", "nom", "abl", "gen"]), answer: "acc",
          whyNot: {
            nom: "<i>Illa</i> looks like <i>illa puella</i>, but it goes with <i>nōmina</i>, neuter plural, and the teacher is the subject.",
            abl: "The ablative <i>illā</i> has a long ā, and it is feminine singular. <i>Nōmina</i> is neuter plural.",
            gen: "The genitive is “of”, and “of those” would be <i>illōrum</i>. The names are what the teacher writes."
          },
          clues: [
            { say: "<i>Magister</i> is the subject: the teacher writes.", eliminates: "nom" },
            { say: "<i>Illa</i> has no long mark: it is not <i>illā</i>.", eliminates: "abl" }
          ],
          why: "<i>Illa</i> goes with <i>nōmina</i>, neuter plural: the names the teacher writes, <b>accusative</b>. Like <i>nōmina</i>, it is the same as subject and object." },
        { id: "c9-ille-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher teaches <u>those</u> pupils.”" + GAP_PROMPT,
          words: [n("Magister", "nom", "magister"), T(A(n("illōs", "acc", "ille"), "discipulōs")), n("discipulōs", "acc", "discipulus"), P(v("docet", "doceō", "teaches"), ".")],
          translation: "The teacher teaches <b>those</b> pupils.",
          options: forms(["illōs", "illī", "illās", "illum"]), answer: "illōs",
          whyNot: {
            "illī": "<i>Illī</i> is the plural subject form, or “to that”. The pupils are taught: they are the object.",
            "illās": "<i>Illās</i> is feminine. <i>Discipulōs</i> is masculine.",
            "illum": "<i>Illum</i> is one pupil. <i>Discipulōs</i> is plural."
          },
          clues: [
            { say: "The teacher teaches; the pupils get the action.", eliminates: "illī" },
            { say: "<i>Discipulōs</i> is plural.", eliminates: "illum" }
          ],
          why: "Ask who teaches: the teacher, so the pupils are the object. Masculine plural object: <b>illōs discipulōs</b>, “those pupils”. <i>Illōs</i> ends like <i>discipulōs</i>." },
        { id: "c9-ille-10", type: "choice", shuffle: true, gap: true,
          prompt: "“This man dines; <u>that</u> man thinks.”" + GAP_PROMPT,
          words: [A(n("Hic", "nom", "hic"), "vir"), n("vir", "nom", "vir"), P(v("cēnat", "cēnō", "dines"), ","), T(A(n("ille", "nom", "ille"), "vir")), n("vir", "nom", "vir"), P(v("cōgitat", "cōgitō", "thinks"), ".")],
          translation: "This man dines; <b>that</b> man thinks.",
          options: forms(["ille", "hic", "illud", "illum"]), answer: "ille",
          whyNot: {
            "hic": "<i>Hic</i> is “this”, the near man. The other man is “that”.",
            "illud": "<i>Illud</i> is neuter. <i>Vir</i> is masculine.",
            "illum": "<i>Illum</i> is the object form. <i>Vir</i> is the subject of <i>cōgitat</i>."
          },
          clues: [
            { say: "“That” man, the far one, not “this”.", eliminates: "hic" },
            { say: "<i>Vir, virī</i> is <b>m.</b>", eliminates: "illud" }
          ],
          why: "<i>Hic</i> is near, <i>ille</i> is far: <i>hic vir</i>, this man here; <b>ille vir</b>, that man there. Masculine, singular, nominative." }
      ]
    },

    /* ============================ FILE 3 ============================ */
    {
      id: "c9-odd", n: 3, title: "Odd Endings: huius, huic",
      blurb: "“Of this” and “to that”: two surprising endings.",
      briefing: [
        { mood: "wave",
          say: "Two cases of these words surprise everyone. “Of”: <i>huius</i>, <i>illīus</i>. “To”: <i>huic</i>, <i>illī</i>." },
        { mood: "point", show: "recap",
          say: "One form serves all three genders: <i>huius virī</i>, <i>huius puellae</i>, <i>huius dōnī</i>." },
        { mood: "think",
          say: "Careful: <i>illī</i> is also “those men”, the subject. The noun beside it and the verb tell which." },
        { mood: "point",
          say: "The ablatives carry a long mark: <i>hōc</i>, <i>hāc</i>, <i>illō</i>, <i>illā</i>. <i>Hoc dōnum</i> is the subject or object; <i>in hōc agrō</i> is “in this field”." },
        { mood: "search", point: "notebook", chart: "c09-hic",
          say: "The plural is easy: <i>hōrum</i>, <i>hārum</i>, <i>hīs</i>; <i>illōrum</i>, <i>illārum</i>, <i>illīs</i>, like <i>magnus</i>. Both charts are in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "gen", text: "huius, illīus: of this, of that (every gender)" },
          { k: "dat", text: "huic, illī: to this, to that (every gender)" },
          { k: "abl", text: "hōc, hāc, hōc; illō, illā, illō: by, with, from" },
          { k: "gen", text: "more than one: hōrum, hārum; illōrum, illārum" },
          { k: "dat", text: "more than one: hīs, illīs (the ablative too)" }
        ]
      },
      questions: [
        { id: "c9-odd-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The fame <u>of this</u> poet is great.”" + GAP_PROMPT,
          words: [n("Fāma", "nom", "fāma"), T(A(n("huius", "gen", "hic"), "poētae")), n("poētae", "gen", "poēta"), PR(n("magna", "pred", "magnus"), "Fāma", "is"), P(v("est", "sum", "is"), ".")],
          translation: "The fame <b>of this</b> poet is great.",
          options: forms(["huius", "huic", "hunc", "hic"]), answer: "huius",
          whyNot: {
            "huic": "<i>Huic</i> means “to this”. “Of this” is <i>huius</i>.",
            "hunc": "<i>Hunc</i> is the masculine object form. The poet owns the fame: “of this”.",
            "hic": "<i>Hic</i> is the subject form. The poet here is the owner: “of”."
          },
          clues: [
            { say: "<i>Huic</i> is “to this”, not “of this”.", eliminates: "huic" },
            { say: "The poet owns the fame: “of”.", eliminates: "hic" }
          ],
          why: "“Of this” is <b>huius</b> in every gender: <i>huius poētae</i>, “of this poet”. Not <i>huic</i>: that is “to this”." },
        { id: "c9-odd-2", type: "choice", shuffle: true, gap: true,
          prompt: "“I give a rose <u>to that</u> girl.”" + GAP_PROMPT,
          words: [T(A(n("Illī", "dat", "ille"), "puellae")), n("puellae", "dat", "puella"), n("rosam", "acc", "rosa"), P(v("dō", "dō", "I give"), ".")],
          translation: "I give a rose <b>to that</b> girl.",
          options: forms(["illī", "illae", "illīus", "illam"]), answer: "illī",
          whyNot: {
            "illae": "<i>Illae</i> copies the <b>-ae</b> of <i>puellae</i>, but <i>illae puellae</i> is “those girls”, the subject. “To that” is <i>illī</i>.",
            "illīus": "<i>Illīus</i> means “of that”. The girl receives the rose: “to”.",
            "illam": "<i>Illam</i> is the object form. The rose is the object; the girl receives it."
          },
          clues: [
            { say: "In <i>ille</i>, “to that” never ends in <b>-ae</b>.", eliminates: "illae" },
            { say: "The girl receives the rose: “to”, not “of”.", eliminates: "illīus" }
          ],
          why: "“To that” is <b>illī</b> in every gender: <i>illī puellae</i>, “to that girl”. <i>Puellae</i> ends in <b>-ae</b>, but <i>ille</i> does not copy it." },
        { id: "c9-odd-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher gives a book <u>to this</u> boy.”" + GAP_PROMPT,
          words: [n("Magister", "nom", "magister"), T(A(n("huic", "dat", "hic"), "puerō")), n("puerō", "dat", "puer"), n("librum", "acc", "liber"), P(v("dat", "dō", "gives"), ".")],
          translation: "The teacher gives a book <b>to this</b> boy.",
          options: forms(["huic", "huius", "hōc", "hunc"]), answer: "huic",
          whyNot: {
            "huius": "<i>Huius</i> means “of this”. The boy receives the book: “to”.",
            "hōc": "<i>Hōc</i> means “by, with, from this”. “To this” is <i>huic</i>.",
            "hunc": "<i>Hunc</i> is the object form. The book is the object."
          },
          clues: [
            { say: "The boy receives the book: “to”, not “of”.", eliminates: "huius" },
            { say: "The book gets the action, not the boy.", eliminates: "hunc" }
          ],
          why: "“To this” is <b>huic</b> in every gender: <i>huic puerō</i>, “to this boy”. <i>Puerō</i> ends in <b>-ō</b>, but <i>hic</i> has its own ending." },
        { id: "c9-odd-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The daughter <u>of that</u> woman is my friend.”" + GAP_PROMPT,
          words: [n("Fīlia", "nom", "fīlia"), T(A(n("illīus", "gen", "ille"), "fēminae")), n("fēminae", "gen", "fēmina"), PR(n("amīca", "pred", "amīcus"), "Fīlia", "is"), A(n("mea", "pred", "meus"), "amīca"), P(v("est", "sum", "is"), ".")],
          translation: "The daughter <b>of that</b> woman is my friend.",
          options: forms(["illīus", "illae", "illī", "illārum"]), answer: "illīus",
          whyNot: {
            "illae": "<i>Illae</i> copies the <b>-ae</b> of <i>fēminae</i>. In <i>ille</i>, “of that” is <i>illīus</i>.",
            "illī": "<i>Illī</i> means “to that”. Here the woman is the owner: “of”.",
            "illārum": "<i>Illārum</i> is plural, “of those women”. Here there is one woman."
          },
          clues: [
            { say: "In <i>ille</i>, “of” never ends in <b>-ae</b>.", eliminates: "illae" },
            { say: "One woman: singular.", eliminates: "illārum" }
          ],
          why: "“Of that” is <b>illīus</b> in every gender: <i>illīus fēminae</i>, “of that woman”. The <b>-īus</b> ending is <i>ille</i>’s own, not <i>magnus</i>’s." },
        { id: "c9-odd-5", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [T(A(n("Illī", "nom", "ille"), "virī")), n("virī", "nom", "vir"), n("agrōs", "acc", "ager"), P(v("habent", "habeō", "(they) have"), ".")],
          translation: "<b>Those</b> men have fields.",
          options: cases(["nom", "dat", "gen", "acc"]), answer: "nom",
          whyNot: {
            dat: "<i>Illī</i> can be “to that one”, but <i>virī</i> is not dative, and <i>habent</i> needs a plural subject.",
            gen: "<i>Illī</i> is never “of”: that is <i>illīus</i>.",
            acc: "The object form would be <i>illōs</i>. The fields are the object."
          },
          clues: [
            { say: "<i>Habent</i> needs a subject of more than one.", eliminates: "dat" },
            { say: "“Of that” is <i>illīus</i>.", eliminates: "gen" }
          ],
          why: "<i>Illī</i> goes with <i>virī</i>: masculine, plural, <b>nominative</b>, the subject of <i>habent</i>. <i>Illī</i> can also be “to that”: the noun and the verb tell which." },
        { id: "c9-odd-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The danger <u>of that</u> war is great.”" + GAP_PROMPT,
          words: [n("Perīculum", "nom", "perīculum"), T(A(n("illīus", "gen", "ille"), "bellī")), n("bellī", "gen", "bellum"), PR(n("magnum", "pred", "magnus"), "Perīculum", "is"), P(v("est", "sum", "is"), ".")],
          translation: "The danger <b>of that</b> war is great.",
          options: forms(["illīus", "illī", "illud", "illō"]), answer: "illīus",
          whyNot: {
            "illī": "<i>Magnī</i> would have <b>-ī</b> here, but in <i>ille</i> an <b>-ī</b> is “to”, or “those”. “Of that” is <i>illīus</i>.",
            "illud": "<i>Illud</i> is the subject or object form, “that”. The war is the owner: “of”.",
            "illō": "<i>Illō</i> means “by, with, from that”. The danger belongs to the war: “of”."
          },
          clues: [
            { say: "In <i>ille</i>, “of that” ends in <b>-īus</b>, not <b>-ī</b>.", eliminates: "illī" },
            { say: "The danger belongs to the war: “of”.", eliminates: "illud" }
          ],
          why: "“Of that” is <b>illīus</b> in every gender: <i>illīus bellī</i>, “of that war”. <i>Bellī</i> ends in <b>-ī</b>; <i>ille</i> does not copy it." },
        { id: "c9-odd-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The girls are in <u>this</u> field.”" + GAP_PROMPT,
          words: [n("Puellae", "nom", "puella"), IN(), T(A(n("hōc", "abl", "hic"), "agrō")), n("agrō", "abl", "ager", { tag: "after in" }), P(v("sunt", "sum", "are"), ".")],
          translation: "The girls are in <b>this</b> field.",
          options: forms(["hōc", "hoc", "hāc", "huic"]), answer: "hōc",
          whyNot: {
            "hoc": "<i>Hoc</i>, with a short o, is the neuter subject or object form. After <i>in</i>, “in”, comes the ablative <i>hōc</i>.",
            "hāc": "<i>Hāc</i> is feminine. <i>Ager</i> is masculine.",
            "huic": "<i>Huic</i> means “to this”. Here <i>in</i> means “in”, and that <i>in</i> takes the ablative."
          },
          clues: [
            { say: "<i>In</i>, “in”, takes the ablative: look for the long mark.", eliminates: "hoc" },
            { say: "<i>Ager, agrī</i> is <b>m.</b>", eliminates: "hāc" }
          ],
          why: "<i>In</i>, “in”, takes the ablative: <b>in hōc agrō</b>, “in this field”. The long mark matters: <i>hōc</i> is the ablative, <i>hoc</i> the neuter subject or object." },
        { id: "c9-odd-8", type: "choice", shuffle: true, gap: true,
          prompt: "“There are many roses in <u>this</u> land.”" + GAP_PROMPT,
          words: [IN(true), T(A(n("hāc", "abl", "hic"), "terrā")), n("terrā", "abl", "terra", { tag: "after in" }), A(n("multae", "nom", "multus"), "rosae"), n("rosae", "nom", "rosa"), P(v("sunt", "sum", "are"), ".")],
          translation: "There are many roses in <b>this</b> land.",
          options: forms(["hāc", "haec", "hanc", "hōc"]), answer: "hāc",
          whyNot: {
            "haec": "With a feminine noun, <i>haec</i> is the subject form. After <i>in</i>, “in”, comes the ablative.",
            "hanc": "<i>Hanc</i> is the object form. <i>In</i> with it would mean “into”.",
            "hōc": "<i>Hōc</i> is masculine or neuter. <i>Terra</i> is feminine."
          },
          clues: [
            { say: "<i>In</i>, “in”, takes the ablative.", eliminates: "haec" },
            { say: "<i>Terra</i> is feminine.", eliminates: "hōc" }
          ],
          why: "<i>In</i>, “in”, takes the ablative: <b>in hāc terrā</b>, “in this land”. The feminine ablative <i>hāc</i> has a long ā, like <i>terrā</i>." },
        { id: "c9-odd-9", type: "choice", shuffle: true, gap: true,
          prompt: "“We cannot dine without <u>that</u> money.”" + GAP_PROMPT,
          words: [SINE(true), T(A(n("illā", "abl", "ille"), "pecūniā")), n("pecūniā", "abl", "pecūnia", { tag: "after sine" }), INF("cēnāre", "cēnō", "to dine"), NON(), P(v("possumus", "possum", "we can"), ".")],
          translation: "We cannot dine without <b>that</b> money.",
          options: forms(["illā", "illa", "illam", "illō"]), answer: "illā",
          whyNot: {
            "illa": "<i>Illa</i>, with a short a, is a feminine subject or a neuter plural. <i>Sine</i> takes the ablative, <i>illā</i>.",
            "illam": "<i>Illam</i> is the object form. <i>Sine</i> takes the ablative.",
            "illō": "<i>Illō</i> is masculine or neuter. <i>Pecūnia</i> is feminine."
          },
          clues: [
            { say: "<i>Sine</i> takes the ablative: look for the long mark.", eliminates: "illa" },
            { say: "<i>Pecūnia</i> is feminine.", eliminates: "illō" }
          ],
          why: "<i>Sine</i>, “without”, takes the ablative: <b>sine illā pecūniā</b>. Read the last vowel: the long ā of <i>illā</i> marks the ablative; <i>illa</i> has a short a." },
        { id: "c9-odd-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher gives books <u>to those</u> pupils.”" + GAP_PROMPT,
          words: [n("Magister", "nom", "magister"), T(A(n("illīs", "dat", "ille"), "discipulīs")), n("discipulīs", "dat", "discipulus"), n("librōs", "acc", "liber"), P(v("dat", "dō", "gives"), ".")],
          translation: "The teacher gives books <b>to those</b> pupils.",
          options: forms(["illīs", "illī", "illōs", "illōrum"]), answer: "illīs",
          whyNot: {
            "illī": "<i>Illī</i> is “to that” for one pupil, or “those” as the subject. <i>Discipulīs</i> is “to” more than one.",
            "illōs": "<i>Illōs</i> is the object form. The books are the object.",
            "illōrum": "<i>Illōrum</i> means “of those”. The pupils receive the books: “to”."
          },
          clues: [
            { say: "Many pupils receive: the plural.", eliminates: "illī" },
            { say: "The books get the action, not the pupils.", eliminates: "illōs" }
          ],
          why: "“To those” is <b>illīs</b>, like <i>magnīs</i>: <i>illīs discipulīs</i>, “to those pupils”. Only the singular has the odd endings." }
      ]
    },

    /* ============================ FILE 4 ============================ */
    {
      id: "c9-alone", n: 4, title: "Standing Alone: He, She, It",
      blurb: "Take the noun away and hic and ille stand alone: he, she, it, they.",
      briefing: [
        { mood: "wave",
          say: "Take the noun away, and a pointing word stands alone. <i>Hic</i>: this man, or just “he”. <i>Haec</i>: this woman, “she”. <i>Hoc</i>: this thing, “it”." },
        { mood: "point", show: "recap",
          say: "The gender and the number say who is meant: <i>illī</i>, those men, “they”; <i>illae</i>, those women; <i>haec</i> or <i>illa</i> as a neuter plural, “these things”, “those things”." },
        { mood: "think",
          say: "Two people named? <i>Ille</i> is the former, the first one. <i>Hic</i> is the latter, the nearer one." },
        { mood: "point",
          say: "<i>Ille</i> after a name is a compliment: <i>Cicerō ille</i>, that famous Cicero." },
        { mood: "search", point: "notebook", chart: "c09-iste",
          say: "One more pointing word: <i>iste, ista, istud</i>, “that of yours”. It goes like <i>ille</i> (<i>istīus</i>, <i>istī</i>), and it can sound scornful. Its chart is in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "hic he (this man), haec she (this woman), hoc it (this thing)" },
          { k: "acc", text: "hunc him, hanc her (as the object)" },
          { k: "nom", text: "haec, illa (neuter plural): these things, those things" },
          { k: "nom", text: "ille … hic: the former … the latter" },
          { k: "nom", text: "iste: that of yours (it goes like ille)" }
        ]
      },
      questions: [
        { id: "c9-alone-1", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>She</u> (this woman) is my sister.”" + GAP_PROMPT,
          words: [T(n("Haec", "nom", "hic")), v("est", "sum", "is"), PR(n("soror", "pred", "soror"), "she", "is"), P(A(n("mea", "pred", "meus"), "soror"), ".")],
          translation: "<b>She</b> (this woman) is my sister.",
          options: forms(["haec", "hic", "hoc", "hae"]), answer: "haec",
          whyNot: {
            "hic": "<i>Hic</i> alone is “he”, this man. Here a woman is meant: my sister.",
            "hoc": "<i>Hoc</i> alone is “it”, this thing. Here a woman is meant: my sister.",
            "hae": "<i>Hae</i> is “these women”: more than one. <i>Est</i> has one subject."
          },
          clues: [
            { say: "A woman is meant: feminine.", eliminates: "hic" },
            { say: "<i>Est</i>: one subject.", eliminates: "hae" }
          ],
          why: "With no noun, <b>haec</b> means “this woman”, “she”. <i>Hic</i> is “he”, <i>hoc</i> is “it”: the gender says who is meant." },
        { id: "c9-alone-2", type: "choice", shuffle: true, gap: true,
          prompt: "“I see <u>him</u> (that man).”" + GAP_PROMPT,
          words: [T(n("Illum", "acc", "ille")), P(v("videō", "videō", "I see"), ".")],
          translation: "I see <b>him</b> (that man).",
          options: forms(["illum", "illam", "illud", "ille"]), answer: "illum",
          whyNot: {
            "illam": "<i>Illam</i> alone is “her”, that woman. Here a man is meant: “him”.",
            "illud": "<i>Illud</i> alone is “it”, that thing. Here a man is meant: “him”.",
            "ille": "<i>Ille</i> is the subject form, “he”. Here he is seen: the object."
          },
          clues: [
            { say: "A man is meant: masculine.", eliminates: "illam" },
            { say: "He is seen: the object.", eliminates: "ille" }
          ],
          why: "With no noun, <b>illum</b> means “that man”, “him”: masculine, singular, accusative, the object of <i>videō</i>." },
        { id: "c9-alone-3", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Cicerō", "nom", "Cicerō"), T(n("haec", "acc", "hic")), P(v("scrībit", "scrībō", "writes"), ".")],
          translation: "Cicero writes <b>these things</b>.",
          options: cases(["acc", "nom", "abl", "gen"]), answer: "acc",
          whyNot: {
            nom: "<i>Haec</i> can be “she”, but Cicero is the subject: he writes these things.",
            abl: "The ablative would be <i>hāc</i> or <i>hīs</i>, with a long mark. <i>Haec</i> is what Cicero writes.",
            gen: "“Of these” would be <i>hōrum</i> or <i>hārum</i>. <i>Haec</i> is what Cicero writes, not an owner."
          },
          clues: [
            { say: "<i>Cicerō</i> is the subject: he writes.", eliminates: "nom" },
            { say: "The ablative has a long mark: <i>hāc</i>, <i>hīs</i>.", eliminates: "abl" }
          ],
          why: "With no noun, neuter plural <i>haec</i> means “these things”: here what Cicero writes, the <b>accusative</b>. The same form can be “she”: the sentence tells." },
        { id: "c9-alone-4", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>They</u> (those men) will stay in the field.”" + GAP_PROMPT,
          words: [T(n("Illī", "nom", "ille")), IN(), n("agrō", "abl", "ager", { tag: "after in" }), P(v("remanēbunt", "(re)maneō", "(they) will stay"), ".")],
          translation: "<b>They</b> (those men) will stay in the field.",
          options: forms(["illī", "illae", "illa", "illōs"]), answer: "illī",
          whyNot: {
            "illae": "<i>Illae</i> alone is “those women”. Here men are meant.",
            "illa": "<i>Illa</i> as a plural is “those things”, neuter. Here men are meant.",
            "illōs": "<i>Illōs</i> is the object form. The men are the subject: they stay."
          },
          clues: [
            { say: "Men are meant: masculine.", eliminates: "illae" },
            { say: "They stay: the subject.", eliminates: "illōs" }
          ],
          why: "With no noun, <b>illī</b> means “those men”, “they”: masculine, plural, nominative, the subject of <i>remanēbunt</i>." },
        { id: "c9-alone-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl loves roses, but the boy does not love <u>them</u>.”" + GAP_PROMPT,
          words: [n("Puella", "nom", "puella"), n("rosās", "acc", "rosa"), P(v("amat", "amō", "loves"), ","), SED(), n("puer", "nom", "puer"), T(n("illās", "acc", "ille")), NON(), P(v("amat", "amō", "loves"), ".")],
          translation: "The girl loves roses, but the boy does not love <b>them</b>.",
          options: forms(["illās", "illōs", "illa", "illae"]), answer: "illās",
          whyNot: {
            "illōs": "<i>Illōs</i> is masculine. The roses are feminine: <i>rosa, rosae</i>, f.",
            "illa": "<i>Illa</i> as a plural is neuter, “those things”. Roses are feminine.",
            "illae": "<i>Illae</i> is the subject form. Here the roses are the object."
          },
          clues: [
            { say: "“Them” means the roses: <i>rosa</i> is feminine.", eliminates: "illōs" },
            { say: "The boy does the loving: “them” is the object.", eliminates: "illae" }
          ],
          why: "“Them” stands for <i>rosās</i>: feminine plural. “Them” gets the action: <b>illās</b>." },
        { id: "c9-alone-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The king praises the poet: <u>the latter</u> writes songs.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), n("poētam", "acc", "poēta"), P(v("laudat", "laudō", "praises"), ":"), T(n("hic", "nom", "hic")), n("carmina", "acc", "carmen"), P(v("scrībit", "scrībō", "writes"), ".")],
          translation: "The king praises the poet: <b>the latter</b> writes songs.",
          options: forms(["hic", "ille", "hunc", "hī"]), answer: "hic",
          whyNot: {
            "ille": "<i>Ille</i> is “the former”, the first one named: the king.",
            "hunc": "<i>Hunc</i> is the object form. The latter writes: he is the subject.",
            "hī": "<i>Hī</i> is “these men”. <i>Scrībit</i> has one doer."
          },
          clues: [
            { say: "“The latter” is the nearer one, named last.", eliminates: "ille" },
            { say: "<i>Scrībit</i>: one doer.", eliminates: "hī" }
          ],
          why: "<i>Ille … hic</i>: “the former … the latter”. <b>Hic</b> points to the nearer word, the last one named: the poet writes songs." },
        { id: "c9-alone-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl loves the queen: <u>the former</u> is kind.”" + GAP_PROMPT,
          words: [n("Puella", "nom", "puella"), n("rēgīnam", "acc", "rēgīna"), P(v("amat", "amō", "loves"), ":"), T(n("illa", "nom", "ille")), PR(n("bona", "pred", "bonus"), "the former", "is"), P(v("est", "sum", "is"), ".")],
          translation: "The girl loves the queen: <b>the former</b> is kind.",
          options: forms(["illa", "haec", "ille", "illam"]), answer: "illa",
          whyNot: {
            "haec": "<i>Haec</i> is “the latter”, the one named last: the queen.",
            "ille": "<i>Ille</i> is masculine. The former is the girl.",
            "illam": "<i>Illam</i> is the object form. The former is the subject of <i>est</i>."
          },
          clues: [
            { say: "“The former” is the first one named: the girl.", eliminates: "haec" },
            { say: "The girl is feminine.", eliminates: "ille" }
          ],
          why: "<i>Ille</i> points to the first one named, “the former”: the girl, so feminine <b>illa</b>." },
        { id: "c9-alone-8", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>That famous</u> Cicero writes many books.”" + GAP_PROMPT,
          words: [n("Cicerō", "nom", "Cicerō"), T(A(n("ille", "nom", "ille"), "Cicerō")), A(n("multōs", "acc", "multus"), "librōs"), n("librōs", "acc", "liber"), P(v("scrībit", "scrībō", "writes"), ".")],
          translation: "<b>That famous</b> Cicero writes many books.",
          options: forms(["ille", "iste", "illum", "illud"]), answer: "ille",
          whyNot: {
            "iste": "<i>Iste</i> is “that … of yours”, and it often sounds scornful. After a name, <i>ille</i> praises.",
            "illum": "<i>Illum</i> is the object form. Cicero is the subject.",
            "illud": "<i>Illud</i> is neuter. Cicero is a man."
          },
          clues: [
            { say: "Praise after a name is <i>ille</i>; <i>iste</i> often sounds scornful.", eliminates: "iste" },
            { say: "Cicero is the subject.", eliminates: "illum" }
          ],
          why: "<i>Ille</i> after a name means “that famous”: <b>Cicerō ille</b>, “that famous Cicero”. <i>Iste</i> would sound scornful." },
        { id: "c9-alone-9", type: "choice", shuffle: true, gap: true,
          prompt: "“I do not praise <u>that</u> plan <u>of yours</u>.”" + GAP_PROMPT,
          words: [T(A(n("Istud", "acc", "iste"), "cōnsilium")), n("cōnsilium", "acc", "cōnsilium"), NON(), P(v("laudō", "laudō", "I praise"), ".")],
          translation: "I do not praise <b>that</b> plan <b>of yours</b>.",
          options: forms(["istud", "istum", "ista", "hoc"]), answer: "istud",
          whyNot: {
            "istum": "<i>Istum</i> is masculine. <i>Cōnsilium</i> is neuter, and like <i>illud</i> the neuter is <i>istud</i>.",
            "ista": "<i>Ista</i> is feminine, or neuter plural. One plan is singular.",
            "hoc": "<i>Hoc</i> is “this plan”, near me. “That plan of yours” is near you: <i>iste</i>."
          },
          clues: [
            { say: "<i>Cōnsilium, cōnsiliī</i> is <b>n.</b>", eliminates: "istum" },
            { say: "“Of yours” points to you, not to me.", eliminates: "hoc" }
          ],
          why: "<i>Iste</i> points to something near you, “that … of yours”, and it goes like <i>ille</i>: <b>istud cōnsilium</b>. It can sound scornful: here the plan is not praised." },
        { id: "c9-alone-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The anger <u>of that</u> tyrant <u>of yours</u> frightens the people.”" + GAP_PROMPT,
          words: [n("Īra", "nom", "īra"), T(A(n("istīus", "gen", "iste"), "tyrannī")), n("tyrannī", "gen", "tyrannus"), n("populum", "acc", "populus"), P(v("terret", "terreō", "frightens"), ".")],
          translation: "The anger <b>of that</b> tyrant <b>of yours</b> frightens the people.",
          options: forms(["istīus", "istī", "istum", "istōrum"]), answer: "istīus",
          whyNot: {
            "istī": "<i>Istī</i> means “to that”, or “those” as the subject. “Of that” is <i>istīus</i>, like <i>illīus</i>.",
            "istum": "<i>Istum</i> is the object form. The people are the object.",
            "istōrum": "<i>Istōrum</i> is plural, “of those tyrants”. Here there is one tyrant."
          },
          clues: [
            { say: "In <i>iste</i>, “of that” ends in <b>-īus</b>, as in <i>illīus</i>.", eliminates: "istī" },
            { say: "One tyrant: singular.", eliminates: "istōrum" }
          ],
          why: "<i>Iste</i> goes like <i>ille</i>: “of that” is <b>istīus</b> in every gender. <i>Istīus tyrannī</i>, “of that tyrant of yours”." }
      ]
    },

    /* ============================ FILE 5 ============================ */
    {
      id: "c9-solus", n: 5, title: "UNUS NAUTA: The Nine",
      blurb: "Nine words like magnus, with two odd endings: -īus and -ī.",
      briefing: [
        { mood: "wave",
          say: "Nine describing words look like <i>magnus</i>, but two of their endings are <i>ille</i>’s: “of” in <b>-īus</b>, “to” in <b>-ī</b>, in every gender." },
        { mood: "point", show: "recap",
          say: "<i>Sōlus</i>: <i>sōlīus</i>, of … alone; <i>sōlī</i>, to … alone. Everything else is <i>magnus</i>: <i>sōlum</i>, <i>sōlam</i>, <i>sōlō</i>, <i>sōlā</i>, and the whole plural." },
        { mood: "think", point: "notebook", chart: "c09-solus",
          say: "The nine spell UNUS NAUTA: <i>ūnus, nūllus, ūllus, sōlus, neuter, alius, uter, tōtus, alter</i>. The chart of <i>sōlus</i> is in your <b>Notebook</b>." },
        { mood: "point",
          say: "Mind the pairs: <i>alius</i> another, <i>alter</i> the other of two; <i>ūllus</i> any, <i>nūllus</i> no; <i>uter</i> which of two, <i>neuter</i> neither." },
        { mood: "search",
          say: "<i>Alius</i> has <i>aliud</i>, like <i>illud</i>, and borrows <i>alterīus</i> for “of another”. Three phrases: <i>aliī … aliī</i>, some … others; <i>alter … alter</i>, the one … the other; <i>nōn sōlum … sed etiam</i>, not only … but also." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "gen", text: "-īus: tōtīus patriae, of the whole country (every gender)" },
          { k: "dat", text: "-ī: ūnī puellae, to one girl (every gender)" },
          { k: "nom", text: "ūnus one, nūllus no, ūllus any, sōlus alone, neuter neither" },
          { k: "nom", text: "alius another, uter which (of two), tōtus whole, alter the other" }
        ]
      },
      questions: [
        { id: "c9-solus-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The courage <u>of the whole</u> state is great.”" + GAP_PROMPT,
          words: [n("Virtūs", "nom", "virtūs"), T(A(n("tōtīus", "gen", "tōtus"), "cīvitātis")), n("cīvitātis", "gen", "cīvitās"), PR(n("magna", "pred", "magnus"), "Virtūs", "is"), P(v("est", "sum", "is"), ".")],
          translation: "The courage <b>of the whole</b> state is great.",
          options: forms(["tōtīus", "tōtae", "tōtī", "tōtam"]), answer: "tōtīus",
          whyNot: {
            "tōtae": "<i>Magnae</i> would be right for “of”, but <i>tōtus</i> is one of the nine: “of” is <i>tōtīus</i>.",
            "tōtī": "<i>Tōtī</i> is “to the whole”, in every gender, or a masculine plural subject. The state owns the courage: “of”.",
            "tōtam": "<i>Tōtam</i> is the object form. The state owns the courage: “of”."
          },
          clues: [
            { say: "In the singular the nine have <b>-īus</b> for “of”, in every gender.", eliminates: "tōtae" },
            { say: "The state is the owner: “of”, not “to”.", eliminates: "tōtī" }
          ],
          why: "<i>Tōtus</i> is one of the nine: in the singular “of” is <b>tōtīus</b> in every gender, <i>tōtīus cīvitātis</i>. “To” is <i>tōtī</i>, and the rest goes like <i>magnus</i>." },
        { id: "c9-solus-2", type: "choice", shuffle: true, gap: true,
          prompt: "“I give the book <u>to one</u> girl.”" + GAP_PROMPT,
          words: [T(A(n("Ūnī", "dat", "ūnus"), "puellae")), n("puellae", "dat", "puella"), n("librum", "acc", "liber"), P(v("dō", "dō", "I give"), ".")],
          translation: "I give the book <b>to one</b> girl.",
          options: forms(["ūnī", "ūnae", "ūnīus", "ūnam"]), answer: "ūnī",
          whyNot: {
            "ūnae": "<i>Ūnae</i> copies <i>magnae</i>, but in the singular the nine have <b>-ī</b> for “to”, in every gender.",
            "ūnīus": "<i>Ūnīus</i> means “of one”. The girl receives the book: “to”.",
            "ūnam": "<i>Ūnam</i> is the object form. The book is the object."
          },
          clues: [
            { say: "In the singular of the nine, “to” ends in <b>-ī</b>, not <b>-ae</b>.", eliminates: "ūnae" },
            { say: "The girl receives: “to”, not “of”.", eliminates: "ūnīus" }
          ],
          why: "<i>Ūnus</i> is one of the nine: “to one” is <b>ūnī</b> in every gender, <i>ūnī puellae</i>. <i>Puellae</i> ends in <b>-ae</b>; <i>ūnus</i> does not copy it." },
        { id: "c9-solus-3", type: "choice", shuffle: true, gap: true,
          prompt: "“We give money <u>to no</u> tyrant.”" + GAP_PROMPT,
          words: [T(A(n("Nūllī", "dat", "nūllus"), "tyrannō")), n("tyrannō", "dat", "tyrannus"), n("pecūniam", "acc", "pecūnia"), P(v("damus", "dō", "we give"), ".")],
          translation: "We give money <b>to no</b> tyrant.",
          options: forms(["nūllī", "nūllō", "nūllīus", "nūllum"]), answer: "nūllī",
          whyNot: {
            "nūllō": "<i>Magnō</i> would be “to”, but in the nine <b>-ō</b> is only “by, with, from”. “To” is <i>nūllī</i>.",
            "nūllīus": "<i>Nūllīus</i> means “of no”. The tyrant would receive the money: “to”.",
            "nūllum": "<i>Nūllum</i> is the object form. The money is the object."
          },
          clues: [
            { say: "In the singular of the nine, “to” ends in <b>-ī</b>.", eliminates: "nūllō" },
            { say: "The tyrant would receive: “to”, not “of”.", eliminates: "nūllīus" }
          ],
          why: "“To no tyrant” is <b>nūllī tyrannō</b>: in the singular the nine have <b>-ī</b> for “to”, in every gender. <i>Nūllō tyrannō</i> could only be “by, with, from no tyrant”." },
        { id: "c9-solus-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The dangers <u>of another</u> war were great.”" + GAP_PROMPT,
          words: [n("Perīcula", "nom", "perīculum"), T(A(n("alterīus", "gen", "alter"), "bellī")), n("bellī", "gen", "bellum"), PR(n("magna", "pred", "magnus"), "Perīcula", "were"), P(v("erant", "sum", "were"), ".")],
          translation: "The dangers <b>of another</b> war were great.",
          options: forms(["alterīus", "aliī", "aliud", "aliō"]), answer: "alterīus",
          whyNot: {
            "aliī": "<i>Aliī</i> is “to another”, or “others” as the subject. “Of another” borrows <i>alterīus</i>.",
            "aliud": "<i>Aliud</i> is the subject or object form, “another”. The dangers belong to the war: “of”.",
            "aliō": "<i>Aliō</i> means “by, with, from another”. The dangers belong to the war: “of”."
          },
          clues: [
            { say: "In the singular the nine have <b>-īus</b> for “of”.", eliminates: "aliī" },
            { say: "The dangers belong to the war: “of”.", eliminates: "aliud" }
          ],
          why: "In the singular the nine have <b>-īus</b> for “of”, and <i>alius</i> borrows it from <i>alter</i>: <b>alterīus</b>, “of another” or “of the other”." },
        { id: "c9-solus-5", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Neither</u> brother has money.”" + GAP_PROMPT,
          words: [T(A(n("Neuter", "nom", "neuter"), "frāter")), n("frāter", "nom", "frāter"), n("pecūniam", "acc", "pecūnia"), P(v("habet", "habeō", "has"), ".")],
          translation: "<b>Neither</b> brother has money.",
          options: forms(["neuter", "uter", "nūllus", "alter"]), answer: "neuter",
          whyNot: {
            "uter": "<i>Uter</i> asks “which of the two?”. This sentence asks nothing: it says “neither”.",
            "nūllus": "<i>Nūllus</i> is “no”, “not any”. When there are two, Latin says <i>neuter</i>, “neither”.",
            "alter": "<i>Alter</i> is “the other” of two. The English says “neither”: not one of the two."
          },
          clues: [
            { say: "This is a statement, not a question.", eliminates: "uter" },
            { say: "Of two, “neither” has its own word.", eliminates: "nūllus" }
          ],
          why: "<b>Neuter</b> means “neither” of two: <i>neuter frāter</i>, “neither brother”. <i>Uter</i>, without the <b>ne-</b>, asks “which of the two?”." },
        { id: "c9-solus-6", type: "choice", shuffle: true, gap: true,
          prompt: "“I see <u>another</u> danger.”" + GAP_PROMPT,
          words: [T(A(n("Aliud", "acc", "alius"), "perīculum")), n("perīculum", "acc", "perīculum"), P(v("videō", "videō", "I see"), ".")],
          translation: "I see <b>another</b> danger.",
          options: forms(["aliud", "alium", "alia", "alius"]), answer: "aliud",
          whyNot: {
            "alium": "<i>Alium</i> is masculine. <i>Perīculum</i> is neuter, and <i>alius</i> has the neuter <i>aliud</i>, like <i>illud</i>.",
            "alia": "<i>Alia</i> is feminine, or neuter plural. One danger is singular.",
            "alius": "<i>Alius</i> is the masculine subject form. <i>Perīculum</i> is neuter."
          },
          clues: [
            { say: "<i>Perīculum, perīculī</i> is <b>n.</b>", eliminates: "alius" },
            { say: "One danger: singular.", eliminates: "alia" }
          ],
          why: "<i>Alius</i> has the neuter <b>aliud</b>, like <i>illud</i>: <i>aliud perīculum</i>, “another danger”, as subject or object." },
        { id: "c9-solus-7", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Aliī", "nom", "alius"), n("rēgem", "acc", "rēx"), P(v("laudant", "laudō", "(they) praise"), ","), T(n("aliī", "nom", "alius")), P(v("culpant", "culpō", "(they) blame"), ".")],
          translation: "Some praise the king, <b>others</b> blame (him).",
          options: cases(["nom", "dat", "gen", "acc"]), answer: "nom",
          whyNot: {
            dat: "<i>Aliī</i> can be “to another”, but <i>culpant</i> needs its doers: “others blame”.",
            gen: "“Of another” borrows <i>alterīus</i>; “of others” is <i>aliōrum</i>.",
            acc: "The object form would be <i>aliōs</i>. Here the others do the blaming."
          },
          clues: [
            { say: "<i>Culpant</i> needs a subject of more than one.", eliminates: "dat" },
            { say: "The object form would be <i>aliōs</i>.", eliminates: "acc" }
          ],
          why: "<i>Aliī … aliī</i> means “some … others”: both are subjects, <b>nominative</b> plural. The Latin leaves “him” unsaid: the king is understood." },
        { id: "c9-solus-8", type: "choice", shuffle: true,
          prompt: "Which pair means “not only … but also”?",
          options: forms(["nōn sōlum … sed etiam", "et … et", "aliī … aliī", "alter … alter"]), answer: "nōn sōlum … sed etiam",
          whyNot: {
            "et … et": "<i>Et … et</i> means “both … and”. Look for <i>sōlum</i>, “only”, in the pair.",
            "aliī … aliī": "<i>Aliī … aliī</i> means “some … others”. Look for <i>sōlum</i>, “only”, in the pair.",
            "alter … alter": "<i>Alter … alter</i> means “the one … the other”. Look for <i>sōlum</i>, “only”, in the pair."
          },
          clues: [
            { say: "“Both … and” is <i>et … et</i>.", eliminates: "et … et" },
            { say: "“Some … others” is <i>aliī … aliī</i>.", eliminates: "aliī … aliī" }
          ],
          why: "<b>nōn sōlum … sed etiam</b>: “not only … but also”. <i>Sōlum</i>, “only”, comes from <i>sōlus</i>, “alone”." },
        { id: "c9-solus-9", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [T(A(n("Tōtī", "dat", "tōtus"), "populō")), n("populō", "dat", "populus"), n("pācem", "acc", "pāx"), P(v("dabit", "dō", "he will give"), ".")],
          translation: "He will give peace <b>to the whole</b> people.",
          options: cases(["dat", "nom", "gen", "abl"]), answer: "dat",
          whyNot: {
            nom: "<i>Tōtī</i> can be “whole” for a plural subject, but <i>populō</i> is dative singular and <i>dabit</i> has one doer.",
            gen: "“Of the whole” would be <i>tōtīus</i>. The people receive peace: “to”.",
            abl: "The ablative would be <i>tōtō</i>. The people receive peace: “to”."
          },
          clues: [
            { say: "<i>Populō</i> is singular, and the people receive.", eliminates: "nom" },
            { say: "In the singular of the nine, “of” ends in <b>-īus</b>.", eliminates: "gen" }
          ],
          why: "<i>Tōtī</i> goes with <i>populō</i>, the people who receive peace: <b>dative</b>. In the singular the nine have <b>-ī</b> for “to”, in every gender." },
        { id: "c9-solus-10", type: "choice", shuffle: true,
          prompt: "<i>sōlus, sōla, sōlum</i>: which form is “of … alone”, in every gender?",
          options: forms(["sōlīus", "sōlī", "sōlae", "sōlōrum"]), answer: "sōlīus",
          whyNot: {
            "sōlī": "With <i>magnus</i>, <b>-ī</b> can be “of”. In the nine, <i>sōlī</i> is “to … alone”, or a plural subject.",
            "sōlae": "<i>Sōlae</i> copies <i>magnae</i>. In the singular the nine have <b>-īus</b> for “of”, in every gender.",
            "sōlōrum": "<i>Sōlōrum</i> is plural: “of … alone” for more than one."
          },
          clues: [
            { say: "In the singular of the nine, “of” ends in <b>-īus</b>.", eliminates: "sōlae" },
            { say: "One form for all genders: the singular.", eliminates: "sōlōrum" }
          ],
          why: "In the singular the nine have <b>-īus</b> for “of”, in every gender: <b>sōlīus</b>. And <b>-ī</b> for “to”: <i>sōlī</i>. The rest of <i>sōlus</i> goes like <i>magnus</i>." }
      ]
    },

    /* ============================ FILE 6 ============================ */
    {
      id: "c9-final", n: 6, title: "Final Files: Chapter 9",
      blurb: "This, that, the nine, and the chapter’s small words, mixed.",
      briefing: [
        { mood: "wave",
          say: "The last case of chapter 9: <i>hic</i>, <i>ille</i>, the nine, and the chapter’s small words, all mixed." },
        { mood: "point",
          say: "<i>Locus</i> has two plurals: <i>loca</i>, neuter, “places”, and <i>locī</i>, masculine, “passages in a book”." },
        { mood: "think", show: "recap",
          say: "<i>In</i> with the accusative is “into”: <i>in agrum</i>. With the ablative it is “in”: <i>in agrō</i>." },
        { mood: "search",
          say: "<i>Enim</i>, “for”, never stands first: it is the second word. <i>Nimis</i> is “too much”. Fifteen questions: take your time!" }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "acc", text: "in agrum: into the field" },
          { k: "abl", text: "in agrō: in the field" },
          { k: "gen", text: "hōrum, hārum, illōrum, illārum: of these, of those" },
          { k: "dat", text: "hīs, illīs: to these, to those" }
        ]
      },
      questions: [
        { id: "c9-fin-1", type: "choice", shuffle: true, gap: true,
          prompt: "“These <u>places</u> are beautiful.”" + GAP_PROMPT,
          words: [A(n("Haec", "nom", "hic"), "loca"), T(n("loca", "nom", "loca")), PR(n("pulchra", "pred", "pulcher"), "loca", "are"), P(v("sunt", "sum", "are"), ".")],
          translation: "These <b>places</b> are beautiful.",
          options: forms(["loca", "locī", "locōs", "locus"]), answer: "loca",
          whyNot: {
            "locī": "<i>Locī</i>, masculine, are passages in a book: <i>hī locī</i>. Places are neuter: <i>loca</i>.",
            "locōs": "<i>Locōs</i> is the object form. The places are the subject.",
            "locus": "<i>Locus</i> is one place. <i>Haec</i> and <i>sunt</i> are plural."
          },
          clues: [
            { say: "<i>Haec</i> here is neuter plural.", eliminates: "locī" },
            { say: "<i>Sunt</i>: more than one.", eliminates: "locus" }
          ],
          why: "<i>Locus</i> has two plurals: <b>loca</b>, neuter, “places”, and <i>locī</i>, masculine, “passages in a book”. <i>Haec</i> and <i>pulchra</i> are neuter plural: <i>loca</i>." },
        { id: "c9-fin-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The farmer leads the boys into <u>that</u> field.”" + GAP_PROMPT,
          words: [n("Agricola", "nom", "agricola"), n("puerōs", "acc", "puer"), INTO(), T(A(n("illum", "acc", "ille"), "agrum")), n("agrum", "acc", "ager", { tag: "after in" }), P(v("dūcit", "dūcō", "leads"), ".")],
          translation: "The farmer leads the boys into <b>that</b> field.",
          options: forms(["illum", "illō", "illud", "ille"]), answer: "illum",
          whyNot: {
            "illō": "<i>Illō</i> is ablative: <i>in illō agrō</i>, “in that field”. “Into” takes the accusative, like <i>agrum</i>.",
            "illud": "<i>Illud</i> is neuter. <i>Ager</i> is masculine.",
            "ille": "<i>Ille</i> is the subject form. <i>In</i>, “into”, takes the accusative."
          },
          clues: [
            { say: "“Into” takes the accusative: <i>agrum</i>.", eliminates: "illō" },
            { say: "<i>Ager, agrī</i> is <b>m.</b>", eliminates: "illud" }
          ],
          why: "<i>In</i> with the accusative means “into”: <b>in illum agrum</b>, “into that field”. With the ablative it means “in”: <i>in illō agrō</i>." },
        { id: "c9-fin-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailors will stay in <u>that</u> place.”" + GAP_PROMPT,
          words: [n("Nautae", "nom", "nauta"), IN(), T(A(n("illō", "abl", "ille"), "locō")), n("locō", "abl", "locus", { tag: "after in" }), P(v("remanēbunt", "(re)maneō", "(they) will stay"), ".")],
          translation: "The sailors will stay in <b>that</b> place.",
          options: forms(["illō", "illum", "illā", "illud"]), answer: "illō",
          whyNot: {
            "illum": "<i>In illum locum</i> would be “into that place”. Staying is “in”: the ablative.",
            "illā": "<i>Illā</i> is feminine. <i>Locus</i> is masculine.",
            "illud": "<i>Illud</i> is neuter, and it is not the ablative. <i>Locus</i> is masculine."
          },
          clues: [
            { say: "They stay: “in”, the ablative.", eliminates: "illum" },
            { say: "<i>Locus, locī</i> is <b>m.</b>", eliminates: "illā" }
          ],
          why: "<i>In</i> with the ablative means “in”: <b>in illō locō</b>, “in that place”. <i>Illō</i> goes like <i>magnō</i>." },
        { id: "c9-fin-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl is well, <u>for</u> she has a good friend.”" + GAP_PROMPT,
          words: [n("Puella", "nom", "puella"), P(v("valet", "valeō", "is well"), ":"), n("amīcam", "acc", "amīcus"), T(x("enim", "enim", "for")), A(n("bonam", "acc", "bonus"), "amīcam"), P(v("habet", "habeō", "has"), ".")],
          translation: "The girl is well, <b>for</b> she has a good friend.",
          options: forms(["enim", "igitur", "tamen", "sed"]), answer: "enim",
          whyNot: {
            "igitur": "<i>Igitur</i> means “therefore”: it gives a result. Here the second part gives a reason.",
            "tamen": "<i>Tamen</i> means “nevertheless”. Here the second part gives the reason the girl is well.",
            "sed": "<i>Sed</i> means “but”, and it stands first in its part. The English says “for”, and the gap is second in its part."
          },
          clues: [
            { say: "“Therefore” is <i>igitur</i>.", eliminates: "igitur" },
            { say: "<i>Sed</i>, “but”, always stands first.", eliminates: "sed" }
          ],
          why: "<b>Enim</b> means “for”: it gives the reason. It never stands first: it is the second word of its part of the sentence, <i>amīcam enim</i>." },
        { id: "c9-fin-5", type: "choice", shuffle: true, gap: true,
          prompt: "“You (sg.) think <u>too much</u> about money.”" + GAP_PROMPT,
          words: [DE(true), n("pecūniā", "abl", "pecūnia", { tag: "after dē" }), T(x("nimis", "nimis", "too much")), P(v("cōgitās", "cōgitō", "you (sg.) think"), ".")],
          translation: "You (sg.) think <b>too much</b> about money.",
          options: forms(["nimis", "satis", "numquam", "semper"]), answer: "nimis",
          whyNot: {
            "satis": "<i>Satis</i> means “enough”: not too much.",
            "numquam": "<i>Numquam</i> means “never”. The English says how much you think: “too much”.",
            "semper": "<i>Semper</i> means “always”. The English says how much you think: “too much”."
          },
          clues: [
            { say: "“Enough” is <i>satis</i>.", eliminates: "satis" },
            { say: "“Never” is <i>numquam</i>.", eliminates: "numquam" }
          ],
          why: "<b>Nimis</b> means “too much”, “too”. Your book gives another form too: <i>nimium</i>, with the same meaning." },
        { id: "c9-fin-6", type: "choice", shuffle: true,
          prompt: "Which word means “eagerness, zeal, study”?",
          options: forms(["studium", "cōnsilium", "officium", "ōtium"]), answer: "studium",
          whyNot: {
            "cōnsilium": "<i>Cōnsilium</i> means “plan, advice”. Look for the word English “study” comes from.",
            "officium": "<i>Officium</i> means “duty, service”. Look for the word English “study” comes from.",
            "ōtium": "<i>Ōtium</i> means “leisure, peace”. Look for the word English “study” comes from."
          },
          clues: [
            { say: "“Plan” is <i>cōnsilium</i>.", eliminates: "cōnsilium" },
            { say: "“Leisure” is <i>ōtium</i>.", eliminates: "ōtium" }
          ],
          why: "<b>Studium</b>, <i>studiī</i>, n., means “eagerness, zeal, study”. English “study” and “studio” come from it." },
        { id: "c9-fin-7", type: "choice", shuffle: true, gap: true,
          prompt: "“We do not have a remedy <u>for these</u> sicknesses.”" + GAP_PROMPT,
          words: [n("Remedium", "acc", "remedium"), T(A(n("hōrum", "gen", "hic"), "morbōrum")), n("morbōrum", "gen", "morbus"), NON(), P(v("habēmus", "habeō", "we have"), ".")],
          translation: "We do not have a remedy <b>for these</b> sicknesses.",
          options: forms(["hōrum", "hārum", "hōs", "huius"]), answer: "hōrum",
          whyNot: {
            "hārum": "<i>Hārum</i> is feminine. <i>Morbus</i> is masculine.",
            "hōs": "<i>Hōs</i> is the object form. The remedy is the object.",
            "huius": "<i>Huius</i> is one sickness. <i>Morbōrum</i> is plural."
          },
          clues: [
            { say: "<i>Morbus, morbī</i> is <b>m.</b>", eliminates: "hārum" },
            { say: "<i>Morbōrum</i> is plural.", eliminates: "huius" }
          ],
          why: "Latin says “a remedy of these sicknesses”: masculine genitive plural, <b>hōrum morbōrum</b>. The genitive plural ends like <i>magnus</i>: <i>hōrum</i>, <i>hārum</i>." },
        { id: "c9-fin-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The king gives liberty <u>to these</u> men.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), T(A(n("hīs", "dat", "hic"), "virīs")), n("virīs", "dat", "vir"), n("lībertātem", "acc", "lībertās"), P(v("dat", "dō", "gives"), ".")],
          translation: "The king gives liberty <b>to these</b> men.",
          options: forms(["hīs", "hī", "hōs", "huic"]), answer: "hīs",
          whyNot: {
            "hī": "<i>Hī</i> is the subject form. The king is the subject.",
            "hōs": "<i>Hōs</i> is the object form. Liberty is the object.",
            "huic": "<i>Huic</i> is “to this”, one man. <i>Virīs</i> is plural."
          },
          clues: [
            { say: "The men receive: “to”.", eliminates: "hī" },
            { say: "<i>Virīs</i> is plural.", eliminates: "huic" }
          ],
          why: "“To these” is <b>hīs</b>, like <i>magnīs</i>: <i>hīs virīs</i>, “to these men”. <i>Hīs</i> is the same in every gender." },
        { id: "c9-fin-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The roses <u>of these</u> girls are beautiful.”" + GAP_PROMPT,
          words: [n("Rosae", "nom", "rosa"), T(A(n("hārum", "gen", "hic"), "puellārum")), n("puellārum", "gen", "puella"), PR(n("pulchrae", "pred", "pulcher"), "Rosae", "are"), P(v("sunt", "sum", "are"), ".")],
          translation: "The roses <b>of these</b> girls are beautiful.",
          options: forms(["hārum", "hōrum", "hās", "huius"]), answer: "hārum",
          whyNot: {
            "hōrum": "<i>Hōrum</i> is masculine or neuter. <i>Puella</i> is feminine.",
            "hās": "<i>Hās</i> is the object form. The girls own the roses: “of”.",
            "huius": "<i>Huius</i> is one girl. <i>Puellārum</i> is plural."
          },
          clues: [
            { say: "Girls are feminine.", eliminates: "hōrum" },
            { say: "<i>Puellārum</i> is plural.", eliminates: "huius" }
          ],
          why: "Look at <i>puellārum</i>: feminine genitive plural. Its pointing word agrees: <b>hārum</b>." },
        { id: "c9-fin-10", type: "choice", shuffle: true,
          prompt: "Which is “of those writers”?",
          options: forms(["illōrum scrīptōrum", "illārum scrīptōrum", "illōs scrīptōrēs", "illīus scrīptōris"]), answer: "illōrum scrīptōrum",
          whyNot: {
            "illārum scrīptōrum": "<i>Illārum</i> is feminine. <i>Scrīptor</i> is masculine.",
            "illōs scrīptōrēs": "<i>Illōs scrīptōrēs</i> is the object form, “those writers”. The prompt asks for “of”.",
            "illīus scrīptōris": "<i>Illīus scrīptōris</i> is one writer, “of that writer”."
          },
          clues: [
            { say: "<i>Scrīptor, scrīptōris</i> is <b>m.</b>", eliminates: "illārum scrīptōrum" },
            { say: "“Writers”: more than one.", eliminates: "illīus scrīptōris" }
          ],
          why: "Masculine genitive plural: <b>illōrum scrīptōrum</b>. <i>Illōrum</i> goes like <i>magnōrum</i>, and <i>scrīptōrum</i> is third declension." },
        { id: "c9-fin-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The fame <u>of those</u> women is great.”" + GAP_PROMPT,
          words: [n("Fāma", "nom", "fāma"), T(A(n("illārum", "gen", "ille"), "fēminārum")), n("fēminārum", "gen", "fēmina"), PR(n("magna", "pred", "magnus"), "Fāma", "is"), P(v("est", "sum", "is"), ".")],
          translation: "The fame <b>of those</b> women is great.",
          options: forms(["illārum", "illōrum", "illās", "illīus"]), answer: "illārum",
          whyNot: {
            "illōrum": "<i>Illōrum</i> is masculine or neuter. Women are feminine.",
            "illās": "<i>Illās</i> is the object form. The women here are the owners: “of”.",
            "illīus": "<i>Illīus</i> is one woman, “of that”. <i>Fēminārum</i> is plural."
          },
          clues: [
            { say: "Women are feminine.", eliminates: "illōrum" },
            { say: "<i>Fēminārum</i> is plural.", eliminates: "illīus" }
          ],
          why: "Feminine genitive plural: <b>illārum fēminārum</b>, “of those women”. Only the singular has the odd <i>illīus</i>." },
        { id: "c9-fin-12", type: "choice", shuffle: true, gap: true,
          prompt: "“The queen calls <u>these</u> sons.”" + GAP_PROMPT,
          words: [n("Rēgīna", "nom", "rēgīna"), T(A(n("hōs", "acc", "hic"), "fīliōs")), n("fīliōs", "acc", "fīlius"), P(v("vocat", "vocō", "calls"), ".")],
          translation: "The queen calls <b>these</b> sons.",
          options: forms(["hōs", "hī", "hās", "hunc"]), answer: "hōs",
          whyNot: {
            "hī": "<i>Hī</i> is the subject form. The queen is the subject; the sons are called.",
            "hās": "<i>Hās</i> is feminine. Sons are masculine.",
            "hunc": "<i>Hunc</i> is one son. <i>Fīliōs</i> is plural."
          },
          clues: [
            { say: "The queen calls; the sons are called.", eliminates: "hī" },
            { say: "<i>Fīliōs</i> is plural.", eliminates: "hunc" }
          ],
          why: "Ask who calls: the queen, so the sons are the object. Masculine plural object: <b>hōs fīliōs</b>, “these sons”. <i>Hōs</i> ends like <i>fīliōs</i>." },
        { id: "c9-fin-13", type: "choice", shuffle: true, gap: true,
          prompt: "“Do you (sg.) have <u>any</u> money?”" + GAP_PROMPT,
          words: [v("Habēsne", "habeō", "do you (sg.) have?"), T(A(n("ūllam", "acc", "ūllus"), "pecūniam")), P(n("pecūniam", "acc", "pecūnia"), "?")],
          translation: "Do you (sg.) have <b>any</b> money?",
          options: forms(["ūllam", "nūllam", "ūlla", "ūllīus"]), answer: "ūllam",
          whyNot: {
            "nūllam": "<i>Nūllam</i> means “no”: the opposite of “any”.",
            "ūlla": "With a feminine noun, <i>ūlla</i> is the subject form. The money is the object of <i>habēs</i>.",
            "ūllīus": "<i>Ūllīus</i> means “of any”. The money is the object of <i>habēs</i>."
          },
          clues: [
            { say: "“No” is <i>nūllus</i>; “any” is <i>ūllus</i>.", eliminates: "nūllam" },
            { say: "The money is the object.", eliminates: "ūlla" }
          ],
          why: "<b>Ūllus</b> means “any”, <i>nūllus</i> “no”. <i>Ūllam pecūniam</i>: feminine accusative, like <i>magnam</i>. The <b>-ne</b> asks the question." },
        { id: "c9-fin-14", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Which</u> brother (of the two) is writing the letter?”" + GAP_PROMPT,
          words: [T(A(n("Uter", "nom", "uter"), "frāter")), n("frāter", "nom", "frāter"), n("litterās", "acc", "litterae"), P(v("scrībit", "scrībō", "is writing"), "?")],
          translation: "<b>Which</b> brother (of the two) is writing the letter?",
          options: forms(["uter", "neuter", "alter", "utra"]), answer: "uter",
          whyNot: {
            "neuter": "<i>Neuter</i> means “neither”. It does not ask.",
            "alter": "<i>Alter</i> means “the other” of two. It does not ask.",
            "utra": "<i>Utra</i> is feminine. <i>Frāter</i> is masculine."
          },
          clues: [
            { say: "This is a question: which one?", eliminates: "neuter" },
            { say: "<i>Frāter</i> is masculine.", eliminates: "utra" }
          ],
          why: "<b>Uter</b> asks “which of the two?”: <i>uter frāter</i>. Put <b>ne-</b> before it and it says “neither”: <i>neuter</i>." },
        { id: "c9-fin-15", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [T(A(n("Alterī", "dat", "alter"), "fīliō")), n("fīliō", "dat", "fīlius"), n("agrum", "acc", "ager"), P(v("dat", "dō", "he gives"), ","), n("alterī", "dat", "alter"), P(n("pecūniam", "acc", "pecūnia"), ".")],
          translation: "<b>To one</b> son he gives a field, to the other money.",
          options: cases(["dat", "nom", "gen", "acc"]), answer: "dat",
          whyNot: {
            nom: "<i>Alterī</i> could be “the others”, but <i>fīliō</i> is dative singular, and <i>dat</i> has one doer.",
            gen: "“Of the other” would be <i>alterīus</i>. The son receives the field: “to”.",
            acc: "The object form would be <i>alterum</i>. The field is the object."
          },
          clues: [
            { say: "<i>Fīliō</i> is singular, and the son receives.", eliminates: "nom" },
            { say: "In the singular of the nine, “of” ends in <b>-īus</b>.", eliminates: "gen" }
          ],
          why: "<i>Alter … alter</i>: “the one … the other”. <i>Alterī</i> goes with <i>fīliō</i>, the son who receives the field: <b>dative</b>, with the <b>-ī</b> of the nine." }
      ]
    }
  ];

  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["9"] = {
    chapter: 9,
    grade: 7,
    title: "This and that: <i>hic</i>, <i>ille</i>, <i>iste</i>",
    bookTitle: "Demonstratives Hic, Ille, Iste; Special -īus Adjectives",
    jobs: JOBS,
    method: [
      { title: "Find its noun", text: "A pointing word agrees with its noun in gender, number and case. The noun’s entry gives the gender: hic poēta, illa virtūs, hoc carmen." },
      { title: "No noun?", text: "hic he, haec she, hoc it, hī they, haec these things. Two people named: ille … hic, the former … the latter." },
      { title: "Odd endings", text: "In the singular -ius or -īus is “of” (huius, illīus, tōtīus); huic and -ī are “to” (illī, ūnī), in every gender." }
    ],
    /* the Notebook's word list: every word of chapter 9, and every older word of the sentences and questions */
    wordList: {
      intro: "Every Latin word of chapter 9, and every older word that the sentences and questions of these case files use, with its full dictionary entry. For a noun: the word, its genitive, its gender (m. = masculine, f. = feminine, n. = neuter) and its meaning. For a describing or pointing word: its three forms. For a verb: its principal parts. For a little word like in or sine: the case it takes.",
      groups: [
        { title: "Chapter 9: nouns", items: [
          { la: "locus, locī", note: "m.", en: "place; passage in literature" },
          { la: "loca, locōrum (n., pl.)", en: "places, region (the plural of <i>locus</i> for places)" },
          { la: "locī, locōrum (m., pl.)", en: "passages in literature (the plural of <i>locus</i> for passages in a book)" },
          { la: "morbus, morbī", note: "m.", en: "disease, sickness" },
          { la: "studium, studiī", note: "n.", en: "eagerness, zeal, pursuit, study" }
        ] },
        { title: "Chapter 9: this and that", items: [
          { la: "hic, haec, hoc", en: "this; the latter; he, she, it, they (“of this”: <i>huius</i>; “to this”: <i>huic</i>)" },
          { la: "ille, illa, illud", en: "that; the former; the famous; he, she, it, they (“of that”: <i>illīus</i>; “to that”: <i>illī</i>)" },
          { la: "iste, ista, istud", en: "that of yours, that; such (as you have, as you speak of); that despicable, that wretched (it goes like <i>ille</i>)" }
        ] },
        { title: "Chapter 9: the nine -īus words and their phrases", items: [
          { la: "alius, alia, aliud", en: "other, another (“of another” borrows <i>alterīus</i>)" },
          { la: "aliī... aliī", en: "some … others" },
          { la: "alter, altera, alterum", en: "the other (of two), second (<i>alterīus</i>, <i>alterī</i>)" },
          { la: "neuter, neutra, neutrum", en: "not either, neither (<i>neutrīus</i>, <i>neutrī</i>)" },
          { la: "nūllus, nūlla, nūllum", en: "not any, no, none (<i>nūllīus</i>, <i>nūllī</i>)" },
          { la: "sōlus, sōla, sōlum", en: "alone, only; the only (<i>sōlīus</i>, <i>sōlī</i>)" },
          { la: "nōn sōlum… sed etiam", en: "not only … but also" },
          { la: "tōtus, tōta, tōtum", en: "whole, entire (<i>tōtīus</i>, <i>tōtī</i>)" },
          { la: "ūllus, ūlla, ūllum", en: "any (<i>ūllīus</i>, <i>ūllī</i>)" },
          { la: "ūnus, ūna, ūnum", en: "one, single, alone (<i>ūnīus</i>, <i>ūnī</i>)" },
          { la: "uter, utra, utrum", en: "either, which (of two) (<i>utrīus</i>, <i>utrī</i>)" }
        ] },
        { title: "Chapter 9: small words", items: [
          { la: "enim", en: "for, in fact, truly (never the first word: it stands second)" },
          { la: "in", note: "preposition (takes the accusative here)", en: "into, toward; against" },
          { la: "nimis (or nimium)", en: "too, too much, excessively; exceedingly, very" }
        ] },
        { title: "Older nouns (first declension)", items: [
          { la: "agricola, agricolae", note: "m.", en: "farmer" },
          { la: "fāma, fāmae", note: "f.", en: "rumor, report; fame, reputation" },
          { la: "fēmina, fēminae", note: "f.", en: "woman" },
          { la: "fīlia, fīliae", note: "f.", en: "daughter" },
          { la: "īra, īrae", note: "f.", en: "anger" },
          { la: "litterae, litterārum", note: "f. (pl.)", en: "a letter (one that is written and sent); literature" },
          { la: "nauta, nautae", note: "m.", en: "sailor" },
          { la: "pecūnia, pecūniae", note: "f.", en: "money" },
          { la: "poēta, poētae", note: "m.", en: "poet" },
          { la: "puella, puellae", note: "f.", en: "girl" },
          { la: "rēgīna, rēgīnae", note: "f.", en: "queen" },
          { la: "rosa, rosae", note: "f.", en: "rose" },
          { la: "terra, terrae", note: "f.", en: "earth, ground, land, country" }
        ] },
        { title: "Older nouns (second declension)", items: [
          { la: "ager, agrī", note: "m.", en: "field, farm" },
          { la: "amīcus, amīcī (m.), and amīca, amīcae (f.)", en: "friend" },
          { la: "bellum, bellī", note: "n.", en: "war" },
          { la: "cōnsilium, cōnsiliī", note: "n.", en: "plan, purpose, counsel, advice, judgment, wisdom" },
          { la: "discipulus, discipulī (m.); discipula, discipulae (f.)", en: "learner, pupil, student" },
          { la: "dōnum, dōnī", note: "n.", en: "gift, present" },
          { la: "fīlius, fīliī", note: "m.", en: "son" },
          { la: "liber, librī", note: "m.", en: "book (not <i>līber</i>, “free”)" },
          { la: "magister, magistrī (m.); magistra, magistrae (f.)", en: "teacher" },
          { la: "officium, officiī", note: "n.", en: "duty, service" },
          { la: "ōtium, ōtiī", note: "n.", en: "leisure, peace" },
          { la: "perīculum, perīculī", note: "n.", en: "danger, risk" },
          { la: "populus, populī", note: "m.", en: "the people, a people, a nation" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" },
          { la: "remedium, remediī", note: "n.", en: "cure, remedy" },
          { la: "tyrannus, tyrannī", note: "m.", en: "absolute ruler, tyrant" },
          { la: "vir, virī", note: "m.", en: "man, hero" }
        ] },
        { title: "Older nouns (third declension)", items: [
          { la: "carmen, carminis", note: "n.", en: "song, poem" },
          { la: "Cicerō, Cicerōnis", note: "m.", en: "Cicero, the Roman writer" },
          { la: "cīvitās, cīvitātis", note: "f.", en: "state, citizenship" },
          { la: "frāter, frātris", note: "m.", en: "brother" },
          { la: "lībertās, lībertātis", note: "f.", en: "liberty" },
          { la: "nōmen, nōminis", note: "n.", en: "name" },
          { la: "pāx, pācis", note: "f.", en: "peace" },
          { la: "rēx, rēgis", note: "m.", en: "king" },
          { la: "scrīptor, scrīptōris", note: "m.", en: "writer, author" },
          { la: "soror, sorōris", note: "f.", en: "sister" },
          { la: "virtūs, virtūtis", note: "f.", en: "manliness, courage; excellence, character, worth, virtue" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "bonus, bona, bonum", en: "good, kind" },
          { la: "magnus, magna, magnum", en: "large, great; important" },
          { la: "meus, mea, meum", en: "my" },
          { la: "multus, multa, multum", en: "much, many" },
          { la: "novus, nova, novum", en: "new; strange" },
          { la: "pulcher, pulchra, pulchrum", en: "beautiful, handsome; fine" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "amō, amāre, amāvī, amātum", en: "to love, to like" },
          { la: "cēnō, cēnāre, cēnāvī, cēnātum", en: "to dine" },
          { la: "cōgitō, cōgitāre, cōgitāvī, cōgitātum", en: "to think, to ponder, to consider, to plan" },
          { la: "culpō, culpāre, culpāvī, culpātum", en: "to blame, to censure" },
          { la: "dō, dare, dedī, datum", en: "to give, to offer" },
          { la: "doceō, docēre, docuī, doctum", en: "to teach" },
          { la: "dūcō, dūcere, dūxī, ductum", en: "to lead; to consider, to regard; to prolong" },
          { la: "habeō, habēre, habuī, habitum", en: "to have, to hold, to possess; to consider, to regard" },
          { la: "iuvō, iuvāre, iūvī, iūtum", en: "to help, to aid; to please" },
          { la: "laudō, laudāre, laudāvī, laudātum", en: "to praise" },
          { la: "moneō, monēre, monuī, monitum", en: "to remind, to advise, to warn" },
          { la: "possum, posse, potuī", en: "to be able, can, could, to have power" },
          { la: "(re)maneō, (re)manēre, (re)mānsī, (re)mānsum", en: "to remain, to stay, to abide, to continue" },
          { la: "scrībō, scrībere, scrīpsī, scrīptum", en: "to write, to compose" },
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist" },
          { la: "terreō, terrēre, terruī, territum", en: "to frighten, to terrify" },
          { la: "valeō, valēre, valuī, valitūrum", en: "to be strong, to have power; to be well" },
          { la: "videō, vidēre, vīdī, vīsum", en: "to see; to observe, to understand" },
          { la: "vocō, vocāre, vocāvī, vocātum", en: "to call, to summon" }
        ] },
        { title: "Older little words", items: [
          { la: "dē", note: "preposition (takes the ablative)", en: "down from, from; about, concerning" },
          { la: "et", en: "and; even" },
          { la: "et... et", en: "both … and" },
          { la: "igitur", en: "therefore, consequently" },
          { la: "in", note: "preposition (takes the ablative here)", en: "in, on" },
          { la: "-ne", en: "added to the first word of a sentence, it makes a question" },
          { la: "nōn", en: "not" },
          { la: "numquam", en: "never" },
          { la: "satis", note: "n.", en: "enough, sufficient, sufficiently" },
          { la: "sed", en: "but" },
          { la: "semper", en: "always" },
          { la: "sine", note: "preposition (takes the ablative)", en: "without" },
          { la: "tamen", en: "nevertheless, still" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
