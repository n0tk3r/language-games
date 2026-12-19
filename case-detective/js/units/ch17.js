/*!
 * Case Detective: the case files of Wheelock's chapter 17 (7th grade, Latin IB), unit "17" (2.20).
 *
 * This file is DATA ONLY. It sets window.CD_UNITS["17"] and has no other effect. The game loads it when a
 * player's casebook opens chapter 17 (js/courses.js lists it, with its add-ons js/units/ch17t.js and ch17l.js).
 *
 * Strings named say / right / wrong / why / prompt / translation / hook / en (of the word list) / title (of
 * the unit and of a word-list group), and the texts in whyNot, may contain the inline tags <b>, <i> and <u>
 * only. Everything else is plain text: file titles and blurbs, the method, recap items, option labels and subs,
 * a word's g and tag, a word-list note.
 *
 * Shape: the unit shape of js/units/ch11.js. Everything not listed there is as in CD_DATA (see the header of
 * js/data.js):
 *
 * CD_UNITS["17"] = {
 *   chapter: 17, grade: 7, title, bookTitle,     // bookTitle: Wheelock's own chapter title
 *   jobs:     { pred }   the predicate nominative, exactly as js/units/ch04.js and ch13.js define it; this unit
 *             asks no job: a describing word after est or sunt has the role pred and the tag "says what X is"
 *   method:   [{ title, text }] x3,
 *   (no charts of its own: the Notebook's chart of quī, quae, quod is the game's, in js/charts-cd.js; a beat of
 *   files 1 to 6 and 8 points there; no question shows a chart)
 *   wordList: { intro, groups: [{ title, items: [{ la, note?, en }] }] },
 *   files: [
 *     c17-qui        1  the forms: quī, quae, quod as subject and object; the chart's cells by name
 *     c17-ante       2  the antecedent: gender and number from it
 *     c17-case       3  the case from the relative's own clause, against the antecedent's
 *     c17-whose      4  the genitive: cuius, quōrum, quārum
 *     c17-dat        5  the dative and the ablative: cui, quibus, quō, quā
 *     c17-who        6  who or which: people and things; quam and quod beside their older meanings
 *     c17-words      7  the chapter's seventeen words
 *     c17-final      8  the chapter mixed
 *   ]
 * }
 * Every file but c17-words names the Notebook chart c17-qui (notebook: "c17-qui").
 * "Say It in English" (c17-say, file 9, add-on "17t") and "Say It in Latin" (c17-lat, file 10, add-on "17l") come
 * after these; then the "Every noun" (c17-nouns) and "Every verb" (c17-verbs) files, which the game makes.
 *
 * Words: chapters 1 to 17 of the vocabulary file only. Every lemma is a headword of that file letter for letter.
 * Every Latin card and every Latin word of a text is a real form of a word of chapters 1 to 17, macrons as the
 * book prints them; the forms of quī, quae, quod are those of the Notebook's chart c17-qui (each cell's first
 * form; cuius and cui without a long mark): quī, quae, quod, cuius, cui, quem, quam, quō, quā, quōrum, quārum,
 * quibus, quōs, quās. Levis goes like fortis, caecus like magnus, libellus like amīcus.
 * Verbs: the six tenses of the indicative active; coepī has only its perfect system ("began").
 * A sentence of two clauses is a main clause and one relative clause; the relative (or its preposition) comes
 * right after its antecedent's block; no commas.
 * The relative: its role is its OWN case in its own clause (nom, gen, dat, acc, abl), its lemma "quī", its tag
 * "points back to X" (X its antecedent as it stands in the sentence), its g the English of the form in that
 * sentence ("who", "whom", "whose", "to whom"), but "who, which, that" on the highlighted relative of a case,
 * English-card or antecedent question (a tap never gives the case, the English or the antecedent away; 2.20 round 5).
 * An antecedent question ("Which word does the highlighted quem point back to?") is a choice whose words are the
 * sentence: the relative is the target; its cards are nouns of the sentence as they stand. English cards on the
 * relative are keyed by the case they say ("who" nom, "whom" acc, "whose" gen, "to whom" dat).
 * Option keys. A Latin card's key is its form, or the words it shows (latin: true). A card that names a case has
 * the key of the case.
 * Word: { w, r, lemma, g, t?, after?, tag? } as in data.js. Tags: "describes X" (a describing word that agrees
 * with its noun X), "says what X is" (a describing word after est or sunt), "after X" (a noun after in, dē, ex,
 * ad, cum, sine), "points back to X" (a form of quī, quae, quod and its antecedent X).
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* the meaning of each noun and describing word: shown when a word is tapped, so it never tells the case.
     Chapter 17's words carry one English in a sentence (levis "light", never "easy"; caecus "blind"); chapter 16's
     keep theirs (fortis "brave" of a person, "strong" of a thing; omnis "every" with one noun, "all" with several). */
  var LEX = {
    "ager": "field, farm", "agricola": "farmer", "amīcus": "friend", "animal": "animal", "annus": "year", "aqua": "water",
    "bellum": "war", "carmen": "song, poem", "cīvis": "citizen", "caelum": "sky, heaven", "cōnsilium": "plan, advice", "cōnsul": "consul",
    "corpus": "body", "discipula": "student, pupil", "discipulus": "student, pupil", "dōnum": "gift", "factum": "deed, act", "fēmina": "woman", "fīlia": "daughter",
    "fīlius": "son", "frāter": "brother", "Italia": "Italy", "labor": "labor, work, toil", "liber": "book", "litterae": "a letter (that is sent), literature",
    "locus": "place", "magister": "teacher",
    "mare": "sea", "māter": "mother", "nauta": "sailor", "nēmō": "no one", "nōmen": "name", "officium": "duty, service", "ōtium": "leisure, peace",
    "pater": "father", "patria": "country, fatherland", "poēta": "poet", "populus": "the people, a people",
    "porta": "gate, entrance", "puella": "girl", "puer": "boy", "rēgīna": "queen", "remedium": "cure, remedy", "rēx": "king", "rosa": "rose",
    "soror": "sister", "tempestās": "storm", "tempus": "time", "urbs": "city", "verbum": "word", "via": "road, way",
    "vir": "man", "virtūs": "courage, virtue", "pāx": "peace", "laus": "praise", "hōra": "hour", "vīta": "life",
    "bonus": "good, kind", "magnus": "large, great", "multus": "much, many", "parvus": "small", "novus": "new, strange", "pulcher": "beautiful",
    "aetās": "age", "audītor": "listener", "clēmentia": "mercy", "mēns": "mind", "satura": "satire",
    "senex": "old man",
    "ācer": "keen", "brevis": "short", "celer": "swift", "difficilis": "difficult", "dulcis": "sweet",
    "facilis": "easy", "fortis": "brave", "ingēns": "huge", "omnis": "every", "potēns": "powerful",
    "iūcundus": "pleasant", "longus": "long", "hic": "this",
    "signum": "sign, signal", "doctus": "learned, skilled", "fōrma": "form, shape, beauty", "glōria": "fame, glory",
    "libellus": "little book", "caecus": "blind", "levis": "light",
    "adulēscēns": "young man, young woman", "uxor": "wife", "mōs": "habit, custom, manner", "nihil": "nothing"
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
  /** the relative quī, quae, quod: its role is its OWN case in its own clause, its gloss the English of this form
      in this sentence, its tag the antecedent as it stands (“points back to Puerum”) (2.20) */
  function REL(form, role, gloss, antecedent, extra) { return ext({ w: form, r: role, lemma: "quī", g: gloss, tag: "points back to " + antecedent }, extra); }
  /* the lemma's English, for the highlighted relative of a case, English-card or antecedent question: its gloss
     never tells the case, the English or the antecedent */
  var QUI_G = "who, which, that";
  function cap(s, capital) { return capital ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  function IN() { return x("in", "in", "in, on"); }
  function CUM(capital) { return x(cap("cum", capital), "cum", "with"); }
  function DE() { return x("dē", "dē", "about, down from"); }
  function AD() { return x("ad", "ad", "to, toward"); }
  function HODIE(capital) { return x(cap("hodiē", capital), "hodiē", "today"); }
  function NUNC(capital) { return x(cap("nunc", capital), "nunc", "now"); }
  function SAEPE(capital) { return x(cap("saepe", capital), "saepe", "often"); }
  function NON() { return x("nōn", "nōn", "not"); }
  function EX(capital) { return x(cap("ex", capital), "ex", "out of, from"); }
  function SINE() { return x("sine", "sine", "without"); }
  function ET() { return x("et", "et", "and"); }
  /** aut “or”; aut… aut “either… or” (chapter 17) */
  function AUT(capital, gloss) { return x(cap("aut", capital), "aut", gloss || "or"); }
  /** cito “quickly”, an adverb (chapter 17) */
  function CITO(capital) { return x(cap("cito", capital), "cito", "quickly"); }
  /** quoque “too”, after the word it stresses (chapter 17) */
  function QUOQUE() { return x("quoque", "quoque", "too"); }
  /** quam before a describing word: “how” in this chapter (chapter 16) */
  function QUAM(capital) { return x(cap("quam", capital), "quam", "how"); }
  /** quod “because” (chapter 11) */
  function QUOD(capital) { return x(cap("quod", capital), "quod", "because"); }

  /* ------------------------------------------------------------------- jobs */
  /* the predicate nominative of chapter 4 (js/units/ch04.js), the same in every field (as js/units/ch13.js has
     it); this unit asks no job (2.20) */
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
  /* English cards on the relative, keyed by the case each says: [case, English] (“whose” gen, “who” nom, “whom”
     acc, “to whom” dat), never two of one case on one question (2.20) */
  function english(list) { return list.map(function (p) { return { k: p[0], label: p[1] }; }); }
  var CASE_PROMPT = "What case is the highlighted word?";
  var GAP_PROMPT = " Which form fills the gap?";
  /** the antecedent question's prompt, with the relative's own form (2.20) */
  function BACK(form) { return "Which word does the highlighted <i>" + form + "</i> point back to?"; }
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
      id: "c17-qui", n: 1, title: "Who, Which: quī, quae, quod", notebook: "c17-qui",
      blurb: "Who, whom, which: one word, fourteen forms.",
      briefing: [
        { mood: "wave",
          say: "In this chapter a clause can start with a form of <i>quī, quae, quod</i> and tell about a noun: <i>puer quem laudās</i>, “the boy whom you (sg.) praise”." },
        { mood: "point",
          say: "Its gender and number come from that noun: <i>vir quī</i>, <i>fēmina quae</i>, <i>signum quod</i>. Here it is the subject or the object of its own clause." },
        { mood: "think", show: "recap",
          say: "The subject forms of one: <i>quī</i>, <i>quae</i>, <i>quod</i>. The object forms of one: <i>quem</i>, <i>quam</i>, <i>quod</i>. <i>Quod</i> is the neuter’s subject and object form." },
        { mood: "point", point: "notebook", chart: "c17-qui",
          say: "The chart of <i>quī, quae, quod</i> is in your <b>Notebook</b>: fourteen forms in thirty cells." },
        { mood: "search",
          say: "Let’s find each form, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "amīcus quī, fīlia quae, bellum quod" },
          { k: "gen", text: "cuius; quōrum, quārum" },
          { k: "dat", text: "cui; quibus" },
          { k: "acc", text: "ager quem, porta quam, verbum quod" },
          { k: "acc", text: "frātrēs quōs; quae (neuter, several)" }
        ]
      },
      questions: [
        { id: "c17-qui-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy <u>who</u> loves roses is coming.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), T(REL("quī", "nom", "who", "Puer")), n("rosās", "acc", "rosa"), v("amat", "amō", "loves"), P(v("venit", "veniō", "is coming"), ".")],
          translation: "The boy <b>who</b> loves roses is coming.",
          options: forms(["quī", "quem", "quae", "quōs"]), answer: "quī",
          whyNot: {
            "quem": "<i>Quem</i> is the masculine object form of one. In its own clause the boy loves: he is the subject.",
            "quae": "<i>Quae</i> is feminine (the subject form) or neuter plural (subject or object). <i>Puer</i> is masculine.",
            "quōs": "<i>Quōs</i> is the masculine object form of several. Here there is one boy, and he is the subject."
          },
          clues: [
            { say: "<i>Puer</i> is masculine, not feminine or neuter.", eliminates: "quae" },
            { say: "One boy: not a form only for several.", eliminates: "quōs" }
          ],
          why: "The boy loves roses: in its own clause he is the subject, masculine and one, so <b>quī</b>, “who”." },
        { id: "c17-qui-2", type: "choice", shuffle: true,
          prompt: "Which form of <i>quī, quae, quod</i> is the feminine object form of one?",
          options: forms(["quam", "quem", "quae", "quās"]), answer: "quam",
          whyNot: {
            "quem": "<i>Quem</i> is the masculine object form of one. The question asks for the feminine.",
            "quae": "<i>Quae</i> is feminine (the subject form) or neuter plural (subject or object). Neither is asked.",
            "quās": "<i>Quās</i> is the feminine object form of several. The question asks for one."
          },
          clues: [
            { say: "Feminine, not masculine.", eliminates: "quem" },
            { say: "One, not several.", eliminates: "quās" }
          ],
          why: "The feminine object form of one is <b>quam</b>, like <i>eam</i> of <i>is, ea, id</i>. The chart of <i>quī, quae, quod</i> in your Notebook shows it." },
        { id: "c17-qui-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl <u>who</u> writes the letter remains.”" + GAP_PROMPT,
          words: [n("Puella", "nom", "puella"), T(REL("quae", "nom", "who", "Puella")), n("litterās", "acc", "litterae"), v("scrībit", "scrībō", "writes"), P(v("manet", "(re)maneō", "remains"), ".")],
          translation: "The girl <b>who</b> writes the letter remains.",
          options: forms(["quae", "quī", "quam", "quās"]), answer: "quae",
          whyNot: {
            "quī": "<i>Quī</i> is the masculine subject form, of one or of several. <i>Puella</i> is feminine.",
            "quam": "<i>Quam</i> is the feminine object form of one. In its own clause the girl writes: she is the subject.",
            "quās": "<i>Quās</i> is the feminine object form of several. Here there is one girl, and she is the subject."
          },
          clues: [
            { say: "<i>Puella</i> is feminine.", eliminates: "quī" },
            { say: "One girl: not a form only for several.", eliminates: "quās" }
          ],
          why: "The girl writes the letter: in its own clause she is the subject, feminine and one, so <b>quae</b>, “who”." },
        { id: "c17-qui-4", type: "choice", shuffle: true,
          prompt: "Which form of <i>quī, quae, quod</i> is the masculine object form of several?",
          options: forms(["quōs", "quem", "quī", "quās"]), answer: "quōs",
          whyNot: {
            "quem": "<i>Quem</i> is the masculine object form of one. The question asks for several.",
            "quī": "<i>Quī</i> is the masculine subject form, of one or of several. The question asks for an object form.",
            "quās": "<i>Quās</i> is the feminine object form of several. The question asks for the masculine."
          },
          clues: [
            { say: "Several, not one.", eliminates: "quem" },
            { say: "Masculine, not feminine.", eliminates: "quās" }
          ],
          why: "The masculine object form of several is <b>quōs</b>, like <i>eōs</i> of <i>is, ea, id</i>. Its subject form is <i>quī</i>." },
        { id: "c17-qui-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The remedy <u>which</u> helps the boy is good.”" + GAP_PROMPT,
          words: [n("Remedium", "nom", "remedium"), T(REL("quod", "nom", "which", "Remedium")), n("puerum", "acc", "puer"), v("iuvat", "iuvō", "helps"), PR(n("bonum", "pred", "bonus"), "Remedium", "is"), P(v("est", "sum", "is"), ".")],
          translation: "The remedy <b>which</b> helps the boy is good.",
          options: forms(["quod", "quī", "quae", "quem"]), answer: "quod",
          whyNot: {
            "quī": "<i>Quī</i> is the masculine subject form, of one or of several. <i>Remedium</i> is neuter.",
            "quae": "<i>Quae</i> is feminine (the subject form) or neuter plural (subject or object). <i>Remedium</i> is neuter, one.",
            "quem": "<i>Quem</i> is the masculine object form of one. <i>Remedium</i> is neuter, and here it is the subject."
          },
          clues: [
            { say: "<i>Remedium</i> is neuter: not a masculine form.", eliminates: "quī" },
            { say: "One remedy: not a form for several.", eliminates: "quae" }
          ],
          why: "The remedy helps the boy: in its own clause it is the subject, neuter and one, so <b>quod</b>, “which”." },
        { id: "c17-qui-6", type: "choice", shuffle: true,
          prompt: "Which form of <i>quī, quae, quod</i> is the feminine genitive of several?",
          options: forms(["quārum", "quōrum", "cuius", "quās"]), answer: "quārum",
          whyNot: {
            "quōrum": "<i>Quōrum</i> is the genitive of several, masculine or neuter. The question asks for the feminine.",
            "cuius": "<i>Cuius</i> is the genitive of one, every gender. The question asks for several.",
            "quās": "<i>Quās</i> is the feminine object form of several. The question asks for the genitive."
          },
          clues: [
            { say: "Feminine: not masculine or neuter.", eliminates: "quōrum" },
            { say: "Several, not one.", eliminates: "cuius" }
          ],
          why: "The feminine genitive of several is <b>quārum</b>, “whose” or “of whom”, like <i>eārum</i>. Masculine and neuter have <i>quōrum</i>." },
        { id: "c17-qui-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The book <u>which</u> you (sg.) have is large.”" + GAP_PROMPT,
          words: [n("Liber", "nom", "liber"), T(REL("quem", "acc", "which", "Liber")), v("habēs", "habeō", "you (sg.) have"), PR(n("magnus", "pred", "magnus"), "Liber", "is"), P(v("est", "sum", "is"), ".")],
          translation: "The book <b>which</b> you (sg.) have is large.",
          options: forms(["quem", "quod", "quam", "quī"]), answer: "quem",
          whyNot: {
            "quod": "English says “which”, but <i>liber</i> is masculine. <i>Quod</i> is the neuter’s subject or object form of one.",
            "quam": "<i>Quam</i> is the feminine object form of one. <i>Liber</i> is masculine.",
            "quī": "<i>Quī</i> is the masculine subject form, of one or of several. The subject of <i>habēs</i> is “you (sg.)”."
          },
          clues: [
            { say: "<i>Liber</i> is masculine, though English says “which”.", eliminates: "quod" },
            { say: "The subject of <i>habēs</i> is “you (sg.)”.", eliminates: "quī" }
          ],
          why: "You have the book: it is the object, and <i>liber</i> is masculine, so <b>quem</b>. English “which” shows no gender; Latin takes the noun’s." },
        { id: "c17-qui-8", type: "choice", shuffle: true,
          prompt: "Which form of <i>quī, quae, quod</i> is the dative of one, in every gender?",
          options: forms(["cui", "quibus", "cuius", "quō"]), answer: "cui",
          whyNot: {
            "quibus": "<i>Quibus</i> is the dative or ablative of several, every gender. The question asks for one.",
            "cuius": "<i>Cuius</i> is the genitive of one, every gender: “whose”. The question asks for the dative.",
            "quō": "<i>Quō</i> is the ablative of one, masculine or neuter. The question asks for the dative, every gender."
          },
          clues: [
            { say: "One, not several.", eliminates: "quibus" },
            { say: "The dative, “to whom”: not “whose”.", eliminates: "cuius" }
          ],
          why: "The dative of one is <b>cui</b>, “to whom” or “for whom”, the same for all three genders. <i>Cuius</i> is the genitive, “whose”." },
        { id: "c17-qui-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The queen <u>whom</u> we praise is coming.”" + GAP_PROMPT,
          words: [n("Rēgīna", "nom", "rēgīna"), T(REL("quam", "acc", "whom", "Rēgīna")), v("laudāmus", "laudō", "we praise"), P(v("venit", "veniō", "is coming"), ".")],
          translation: "The queen <b>whom</b> we praise is coming.",
          options: forms(["quam", "quae", "quem", "quās"]), answer: "quam",
          whyNot: {
            "quae": "<i>Quae</i> is feminine (the subject form) or neuter plural (subject or object). We praise her: the object.",
            "quem": "<i>Quem</i> is the masculine object form of one. <i>Rēgīna</i> is feminine.",
            "quās": "<i>Quās</i> is the feminine object form of several. Here there is one queen."
          },
          clues: [
            { say: "<i>Rēgīna</i> is feminine.", eliminates: "quem" },
            { say: "One queen: not a form for several.", eliminates: "quās" }
          ],
          why: "We praise the queen: she is the object, feminine and one, so <b>quam</b>. Here <i>quam</i> is the relative, “whom”; before an adjective it can be “how”." },
        { id: "c17-qui-10", type: "choice", shuffle: true,
          prompt: "Which form of <i>quī, quae, quod</i> is the dative of several, in every gender?",
          options: forms(["quibus", "cui", "quōrum", "quōs"]), answer: "quibus",
          whyNot: {
            "cui": "<i>Cui</i> is the dative of one, every gender. The question asks for several.",
            "quōrum": "<i>Quōrum</i> is the genitive of several, masculine or neuter. The question asks for the dative.",
            "quōs": "<i>Quōs</i> is the masculine object form of several. The question asks for the dative, every gender."
          },
          clues: [
            { say: "Several, not one.", eliminates: "cui" },
            { say: "The dative, “to whom”: not “whose”.", eliminates: "quōrum" }
          ],
          why: "The dative of several is <b>quibus</b>, the same for all three genders. It is the ablative of several too: <i>dē quibus</i>, “about which”." },
        { id: "c17-qui-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The gift <u>which</u> you (sg.) send is beautiful.”" + GAP_PROMPT,
          words: [n("Dōnum", "nom", "dōnum"), T(REL("quod", "acc", "which", "Dōnum")), v("mittis", "mittō", "you (sg.) send"), PR(n("pulchrum", "pred", "pulcher"), "Dōnum", "is"), P(v("est", "sum", "is"), ".")],
          translation: "The gift <b>which</b> you (sg.) send is beautiful.",
          options: forms(["quod", "quem", "quae", "quī"]), answer: "quod",
          whyNot: {
            "quem": "<i>Quem</i> is the masculine object form of one. <i>Dōnum</i> is neuter.",
            "quae": "<i>Quae</i> is feminine (the subject form) or neuter plural (subject or object). <i>Dōnum</i> is neuter, one.",
            "quī": "<i>Quī</i> is the masculine subject form, of one or of several. <i>Dōnum</i> is neuter; you send it."
          },
          clues: [
            { say: "<i>Dōnum</i> is neuter: not a masculine form.", eliminates: "quem" },
            { say: "One gift: not a form for several.", eliminates: "quae" }
          ],
          why: "You send the gift: it is the object, neuter and one, so <b>quod</b>. The neuter of one has one form for subject and object: <i>quod</i>." },
        { id: "c17-qui-12", type: "choice", shuffle: true,
          prompt: "Which form of <i>quī, quae, quod</i> is the neuter’s object form of several?",
          options: forms(["quae", "quod", "quōs", "quās"]), answer: "quae",
          whyNot: {
            "quod": "<i>Quod</i> is the neuter’s subject or object form of one. The question asks for several.",
            "quōs": "<i>Quōs</i> is the masculine object form of several. The question asks for the neuter.",
            "quās": "<i>Quās</i> is the feminine object form of several. The question asks for the neuter."
          },
          clues: [
            { say: "Several, not one.", eliminates: "quod" },
            { say: "Neuter, not masculine.", eliminates: "quōs" }
          ],
          why: "The neuter’s object form of several is <b>quae</b>, its subject form too: <i>dōna quae</i>. <i>Quae</i> is also a feminine subject form, of one or of several." },
        { id: "c17-qui-13", type: "choice", shuffle: true, gap: true,
          prompt: "“The students <u>whom</u> you (sg.) teach are coming.”" + GAP_PROMPT,
          words: [n("Discipulī", "nom", "discipulus"), T(REL("quōs", "acc", "whom", "Discipulī")), v("docēs", "doceō", "you (sg.) teach"), P(v("veniunt", "veniō", "are coming"), ".")],
          translation: "The students <b>whom</b> you (sg.) teach are coming.",
          options: forms(["quōs", "quem", "quī", "quās"]), answer: "quōs",
          whyNot: {
            "quem": "<i>Quem</i> is the masculine object form of one. English “whom” is the same for one and several.",
            "quī": "<i>Quī</i> is the masculine subject form, of one or of several. With <i>discipulī</i>, <i>quī</i> would need <i>docent</i>.",
            "quās": "<i>Quās</i> is the feminine object form of several. <i>Discipulus</i> is masculine."
          },
          clues: [
            { say: "<i>Discipulus</i> is masculine.", eliminates: "quās" },
            { say: "Several students: not a form for one.", eliminates: "quem" }
          ],
          why: "You teach the students: they are the object, masculine and several, so <b>quōs</b>. English “whom” shows no number; Latin does." },
        { id: "c17-qui-14", type: "choice", shuffle: true,
          prompt: "Which of these forms of <i>quī, quae, quod</i> serves all three genders?",
          options: forms(["cuius", "quārum", "quem", "quā"]), answer: "cuius",
          whyNot: {
            "quārum": "<i>Quārum</i> is the feminine genitive of several: one gender. Masculine and neuter have <i>quōrum</i>.",
            "quem": "<i>Quem</i> is the masculine object form of one: one gender. The feminine has <i>quam</i>.",
            "quā": "<i>Quā</i> is the feminine ablative of one: one gender. Masculine and neuter have <i>quō</i>."
          },
          clues: [
            { say: "<i>Quem</i> has a feminine partner, <i>quam</i>.", eliminates: "quem" },
            { say: "<i>Quā</i> has a masculine partner, <i>quō</i>.", eliminates: "quā" }
          ],
          why: "<b>Cuius</b>, the genitive of one, is the same for all three genders: “whose”. So are <i>cui</i> and <i>quibus</i>." }
      ]
    },
    /* ============================ FILE 2 ============================ */
    {
      id: "c17-ante", n: 2, title: "Look Back: the Antecedent", notebook: "c17-qui",
      blurb: "Look back: quī takes its gender and number from the antecedent.",
      briefing: [
        { mood: "wave",
          say: "<i>Quī, quae, quod</i> takes its gender and number from the antecedent, the word it points back to: <i>amīcī quī</i>, <i>puellae quās</i>, <i>dōna quae</i>." },
        { mood: "point",
          say: "Find the antecedent first. Here it stands right before the relative, or with its own genitive between: <i>rosa puerī quam vidēs</i>." },
        { mood: "think", show: "recap",
          say: "English “who” and “which” show neither gender nor number; Latin does: <i>rosae quās</i>, <i>signa quae</i>, <i>oculus quem</i>." },
        { mood: "point", point: "notebook", chart: "c17-qui",
          say: "Check the gender and number on the chart of <i>quī, quae, quod</i> in your <b>Notebook</b>." },
        { mood: "search",
          say: "Let’s look back, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "annus quī, via quae" },
          { k: "nom", text: "frātrēs quī, sorōrēs quae, bella quae" },
          { k: "acc", text: "animus quem, magister quem, hōra quam" },
          { k: "acc", text: "sorōrēs quās, rēgīnae quās, dōna quae" }
        ]
      },
      questions: [
        { id: "c17-ante-1", type: "choice", shuffle: true,
          prompt: BACK("quī"),
          words: [n("Fēmina", "nom", "fēmina"), v("vocat", "vocō", "calls"), n("puerōs", "acc", "puer"), T(REL("quī", "nom", QUI_G, "puerōs")), IN(), AFTER(n("viā", "abl", "via"), "in"), P(v("currunt", "currō", "run"), ".")],
          translation: "The woman calls the boys <b>who</b> run in the road.",
          options: forms(["puerōs", "Fēmina", "viā"]), answer: "puerōs",
          whyNot: {
            "Fēmina": "<i>Fēmina</i> is feminine and one. <i>Quī</i> is masculine.",
            "viā": "<i>Viā</i> is feminine and one, and it stands inside the clause of <i>quī</i>, not before it."
          },
          clues: [
            { say: "<i>Quī</i> is masculine.", eliminates: "Fēmina" },
            { say: "Match the gender and the number of <i>quī</i>: <i>currunt</i> shows the number." }
          ],
          why: "<i>Quī</i> is masculine, and here several, as <i>currunt</i> says. The one masculine noun is <b>puerōs</b>, the boys." },
        { id: "c17-ante-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The boys <u>who</u> are coming praise the teacher.”" + GAP_PROMPT,
          words: [n("Puerī", "nom", "puer"), T(REL("quī", "nom", "who", "Puerī")), v("veniunt", "veniō", "are coming"), n("magistrum", "acc", "magister"), P(v("laudant", "laudō", "praise"), ".")],
          translation: "The boys <b>who</b> are coming praise the teacher.",
          options: forms(["quī", "quōs", "quem", "quae"]), answer: "quī",
          whyNot: {
            "quōs": "<i>Quōs</i> is the masculine object form of several. In its own clause the boys come: the subject.",
            "quem": "<i>Quem</i> is the masculine object form of one. The boys are several, and they come: the subject.",
            "quae": "<i>Quae</i> is feminine (the subject form) or neuter plural (subject or object). <i>Puer</i> is masculine."
          },
          clues: [
            { say: "<i>Puer</i> is masculine.", eliminates: "quae" },
            { say: "Several boys: not a form only for one.", eliminates: "quem" }
          ],
          why: "The boys come: the relative is the subject, masculine and several, so <b>quī</b>. <i>Quī</i> serves one and several; <i>veniunt</i> shows the number." },
        { id: "c17-ante-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The book <u>which</u> helps the students is new.”" + GAP_PROMPT,
          words: [n("Liber", "nom", "liber"), T(REL("quī", "nom", "which", "Liber")), n("discipulōs", "acc", "discipulus"), v("iuvat", "iuvō", "helps"), PR(n("novus", "pred", "novus"), "Liber", "is"), P(v("est", "sum", "is"), ".")],
          translation: "The book <b>which</b> helps the students is new.",
          options: forms(["quī", "quae", "quem", "quōs"]), answer: "quī",
          whyNot: {
            "quae": "<i>Quae</i> is feminine (the subject form) or neuter plural (subject or object). <i>Liber</i> is masculine, one.",
            "quem": "<i>Quem</i> is the masculine object form of one. In its own clause the book helps: the subject.",
            "quōs": "<i>Quōs</i> is the masculine object form of several. Here there is one book, and it is the subject."
          },
          clues: [
            { say: "<i>Liber</i> is masculine, whatever English “which” says.", eliminates: "quae" },
            { say: "One book: not a form only for several.", eliminates: "quōs" }
          ],
          why: "The book helps the students: it is the subject, and <i>liber</i> is masculine, so <b>quī</b>. English “which” shows no gender; Latin takes the noun’s." },
        { id: "c17-ante-4", type: "choice", shuffle: true,
          prompt: BACK("quem"),
          words: [n("Puella", "nom", "puella"), v("amat", "amō", "loves"), n("agrum", "acc", "ager"), T(REL("quem", "acc", QUI_G, "agrum")), n("māter", "nom", "māter"), P(v("habet", "habeō", "has"), ".")],
          translation: "The girl loves the field <b>which</b> the mother has.",
          options: forms(["agrum", "Puella", "māter"]), answer: "agrum",
          whyNot: {
            "Puella": "<i>Puella</i> is feminine. <i>Quem</i> is masculine; <i>quam</i> would point back to her.",
            "māter": "<i>Māter</i> is feminine, and it stands inside the clause of <i>quem</i>: the mother has the field."
          },
          clues: [
            { say: "<i>Quem</i> is masculine.", eliminates: "Puella" },
            { say: "Match the gender and the number of <i>quem</i>." }
          ],
          why: "<i>Quem</i> is masculine and one. The one masculine noun is <b>agrum</b>, a thing: Latin gives a field a gender, and English says “which”." },
        { id: "c17-ante-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The women <u>who</u> give water are good.”" + GAP_PROMPT,
          words: [n("Fēminae", "nom", "fēmina"), T(REL("quae", "nom", "who", "Fēminae")), n("aquam", "acc", "aqua"), v("dant", "dō", "give"), PR(n("bonae", "pred", "bonus"), "Fēminae", "are"), P(v("sunt", "sum", "are"), ".")],
          translation: "The women <b>who</b> give water are good.",
          options: forms(["quae", "quās", "quam", "quī"]), answer: "quae",
          whyNot: {
            "quās": "<i>Quās</i> is the feminine object form of several. In its own clause the women give: the subject.",
            "quam": "<i>Quam</i> is the feminine object form of one. The women are several, and they give: the subject.",
            "quī": "<i>Quī</i> is the masculine subject form, of one or of several. <i>Fēmina</i> is feminine."
          },
          clues: [
            { say: "<i>Fēmina</i> is feminine.", eliminates: "quī" },
            { say: "Several women: not a form only for one.", eliminates: "quam" }
          ],
          why: "The women give water: the relative is the subject, feminine and several, so <b>quae</b>. <i>Dant</i> shows the number; English “who” does not." },
        { id: "c17-ante-6", type: "choice", shuffle: true,
          prompt: "Which sentence says “The daughters whom you (sg.) call are dining”?",
          options: forms(["Fīliae quās vocās cēnant.", "Fīliae quam vocās cēnant.", "Fīliae quōs vocās cēnant.", "Fīliae quae vocās cēnant."]), answer: "Fīliae quās vocās cēnant.",
          whyNot: {
            "Fīliae quam vocās cēnant.": "<i>Quam</i> is the feminine object form of one. The daughters are several.",
            "Fīliae quōs vocās cēnant.": "<i>Quōs</i> is the masculine object form of several. <i>Fīlia</i> is feminine.",
            "Fīliae quae vocās cēnant.": "<i>Quae</i> is feminine (the subject form) or neuter plural (subject or object). Feminine, but the object here."
          },
          clues: [
            { say: "Several daughters: not a form for one.", eliminates: "Fīliae quam vocās cēnant." },
            { say: "<i>Fīlia</i> is feminine.", eliminates: "Fīliae quōs vocās cēnant." }
          ],
          why: "Here <i>fīliae</i> is feminine and several, and you call them: the object. So <b>quās</b>: “The daughters whom you (sg.) call are dining.”" },
        { id: "c17-ante-7", type: "choice", shuffle: true,
          prompt: BACK("quem"),
          words: [n("Fīlius", "nom", "fīlius"), n("fēminae", "gen", "fēmina"), T(REL("quem", "acc", QUI_G, "Fīlius")), v("vidēs", "videō", "you (sg.) see"), n("poētās", "acc", "poēta"), P(v("amat", "amō", "loves"), ".")],
          translation: "The woman’s son <b>whom</b> you (sg.) see loves poets.",
          options: forms(["Fīlius", "fēminae", "poētās"]), answer: "Fīlius",
          whyNot: {
            "fēminae": "<i>Fēminae</i> is the nearest noun, but feminine, whether “of the woman”, “to the woman” or “the women”.",
            "poētās": "<i>Poētās</i> is masculine, but several: <i>quōs</i> would point back to it."
          },
          clues: [
            { say: "<i>Quem</i> is masculine: not <i>fēminae</i>.", eliminates: "fēminae" },
            { say: "Match the gender and the number of <i>quem</i>." }
          ],
          why: "<i>Quem</i> is masculine and one. The nearest noun, <i>fēminae</i>, is feminine; the one masculine noun of one is <b>Fīlius</b>." },
        { id: "c17-ante-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The women <u>whom</u> we praise teach the girls.”" + GAP_PROMPT,
          words: [n("Fēminae", "nom", "fēmina"), T(REL("quās", "acc", "whom", "Fēminae")), v("laudāmus", "laudō", "we praise"), n("puellās", "acc", "puella"), P(v("docent", "doceō", "teach"), ".")],
          translation: "The women <b>whom</b> we praise teach the girls.",
          options: forms(["quās", "quam", "quōs", "quae"]), answer: "quās",
          whyNot: {
            "quam": "<i>Quam</i> is the feminine object form of one. English “whom” is the same for one and several.",
            "quōs": "<i>Quōs</i> is the masculine object form of several. <i>Fēmina</i> is feminine.",
            "quae": "<i>Quae</i> is feminine (the subject form) or neuter plural (subject or object). Feminine, but the object here."
          },
          clues: [
            { say: "<i>Fēmina</i> is feminine.", eliminates: "quōs" },
            { say: "Several women: not a form for one.", eliminates: "quam" }
          ],
          why: "We praise the women: in its own clause the relative is the object, feminine and several, so <b>quās</b>. English “whom” shows no number." },
        { id: "c17-ante-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The plans <u>which</u> save the sailors are good.”" + GAP_PROMPT,
          words: [n("Cōnsilia", "nom", "cōnsilium"), T(REL("quae", "nom", "which", "Cōnsilia")), n("nautās", "acc", "nauta"), v("servant", "servō", "save"), PR(n("bona", "pred", "bonus"), "Cōnsilia", "are"), P(v("sunt", "sum", "are"), ".")],
          translation: "The plans <b>which</b> save the sailors are good.",
          options: forms(["quae", "quī", "quōs", "quam"]), answer: "quae",
          whyNot: {
            "quī": "<i>Quī</i> is the masculine subject form, of one or of several. <i>Cōnsilium</i> is neuter.",
            "quōs": "<i>Quōs</i> is the masculine object form of several. <i>Cōnsilium</i> is neuter; the plans save.",
            "quam": "<i>Quam</i> is the feminine object form of one. The plans are several, neuter, and the subject."
          },
          clues: [
            { say: "<i>Cōnsilium</i> is neuter: not a masculine form.", eliminates: "quī" },
            { say: "Several plans: not a form only for one.", eliminates: "quam" }
          ],
          why: "The plans save the sailors: the subject, neuter and several, so <b>quae</b>. <i>Quae</i> is the neuter’s subject form of several, and its object form too." },
        { id: "c17-ante-10", type: "choice", shuffle: true,
          prompt: BACK("quās"),
          words: [n("Puer", "nom", "puer"), v("videt", "videō", "sees"), n("fīliās", "acc", "fīlia"), n("poētae", "gen", "poēta"), T(REL("quās", "acc", QUI_G, "fīliās")), P(v("iuvāmus", "iuvō", "we help"), ".")],
          translation: "The boy sees the poet’s daughters <b>whom</b> we help.",
          options: forms(["fīliās", "poētae", "Puer"]), answer: "fīliās",
          whyNot: {
            "poētae": "<i>Poētae</i>, the nearest noun, is masculine whether “of the poet”, “to the poet” or “the poets”.",
            "Puer": "<i>Puer</i> is masculine and one: <i>quem</i> would point back to it."
          },
          clues: [
            { say: "<i>Quās</i> is feminine: <i>poēta</i> is masculine.", eliminates: "poētae" },
            { say: "Match the gender and the number of <i>quās</i>." }
          ],
          why: "<i>Quās</i> is feminine and several. <i>Poētae</i> stands nearest but is masculine; the one feminine noun of several is <b>fīliās</b>." },
        { id: "c17-ante-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The road <u>which</u> we love is long.”" + GAP_PROMPT,
          words: [n("Via", "nom", "via"), T(REL("quam", "acc", "which", "Via")), v("amāmus", "amō", "we love"), PR(n("longa", "pred", "longus"), "Via", "is"), P(v("est", "sum", "is"), ".")],
          translation: "The road <b>which</b> we love is long.",
          options: forms(["quam", "quem", "quae", "quās"]), answer: "quam",
          whyNot: {
            "quem": "<i>Quem</i> is the masculine object form of one. <i>Via</i> is feminine, whatever English “which” says.",
            "quae": "<i>Quae</i> is feminine (the subject form) or neuter plural (subject or object). We love it: one, the object.",
            "quās": "<i>Quās</i> is the feminine object form of several. Here there is one road."
          },
          clues: [
            { say: "<i>Via</i> is feminine, though English says “which”.", eliminates: "quem" },
            { say: "One road: not a form for several.", eliminates: "quās" }
          ],
          why: "We love the road: it is the object, and <i>via</i> is feminine, so <b>quam</b>. English “which” shows no gender; Latin takes the noun’s." },
        { id: "c17-ante-12", type: "choice", shuffle: true,
          prompt: "Which sentence says “The place which you (sg.) see is beautiful”?",
          options: forms(["Locus quem vidēs pulcher est.", "Locus quod vidēs pulcher est.", "Locus quam vidēs pulcher est.", "Locus quōs vidēs pulcher est."]), answer: "Locus quem vidēs pulcher est.",
          whyNot: {
            "Locus quod vidēs pulcher est.": "English says “which”, but <i>locus</i> is masculine. <i>Quod</i> is the neuter’s subject or object form of one.",
            "Locus quam vidēs pulcher est.": "<i>Quam</i> is the feminine object form of one. <i>Locus</i> is masculine.",
            "Locus quōs vidēs pulcher est.": "<i>Quōs</i> is the masculine object form of several. Here there is one place."
          },
          clues: [
            { say: "<i>Locus</i> is masculine, though English says “which”.", eliminates: "Locus quod vidēs pulcher est." },
            { say: "One place: not a form for several.", eliminates: "Locus quōs vidēs pulcher est." }
          ],
          why: "<i>Locus</i> is masculine and one, and you see it: the object. So <b>quem</b>. English “which” shows no gender; Latin does." },
        { id: "c17-ante-13", type: "choice", shuffle: true,
          prompt: BACK("quam"),
          words: [n("Porta", "nom", "porta"), n("agricolae", "gen", "agricola"), T(REL("quam", "acc", QUI_G, "Porta")), v("videō", "videō", "I see"), n("agrum", "acc", "ager"), P(v("servat", "servō", "guards"), ".")],
          translation: "The farmer’s gate <b>which</b> I see guards the field.",
          options: forms(["Porta", "agricolae", "agrum"]), answer: "Porta",
          whyNot: {
            "agricolae": "<i>Agricolae</i>, the nearest noun, is masculine whether “of the farmer”, “to the farmer” or “the farmers”.",
            "agrum": "<i>Agrum</i> is masculine: <i>quem</i> would point back to it."
          },
          clues: [
            { say: "<i>Quam</i> is feminine: <i>agricola</i> is masculine.", eliminates: "agricolae" },
            { say: "Match the gender and the number of <i>quam</i>." }
          ],
          why: "<i>Quam</i> is feminine and one. <i>Agricolae</i> stands nearest but is masculine; the feminine noun is <b>Porta</b>, a thing, so English says “which”." },
        { id: "c17-ante-14", type: "choice", shuffle: true, gap: true,
          prompt: "“The words <u>which</u> the poet writes are beautiful.”" + GAP_PROMPT,
          words: [n("Verba", "nom", "verbum"), T(REL("quae", "acc", "which", "Verba")), n("poēta", "nom", "poēta"), v("scrībit", "scrībō", "writes"), PR(n("pulchra", "pred", "pulcher"), "Verba", "are"), P(v("sunt", "sum", "are"), ".")],
          translation: "The words <b>which</b> the poet writes are beautiful.",
          options: forms(["quae", "quōs", "quās", "quī"]), answer: "quae",
          whyNot: {
            "quōs": "<i>Quōs</i> is the masculine object form of several. <i>Verbum</i> is neuter.",
            "quās": "<i>Quās</i> is the feminine object form of several. <i>Verbum</i> is neuter.",
            "quī": "<i>Quī</i> is the masculine subject form, of one or of several. <i>Verbum</i> is neuter, and the poet writes."
          },
          clues: [
            { say: "<i>Verbum</i> is neuter: not a masculine form.", eliminates: "quōs" },
            { say: "The subject of <i>scrībit</i> is the poet.", eliminates: "quī" }
          ],
          why: "The poet writes the words: the object, neuter and several, so <b>quae</b>. <i>Quae</i> is the neuter’s object form of several, and its subject form too." }
      ]
    },
    /* ============================ FILE 3 ============================ */
    {
      id: "c17-case", n: 3, title: "Its Own Clause: the Case", notebook: "c17-qui",
      blurb: "Its own clause gives the case, not the antecedent.",
      briefing: [
        { mood: "wave",
          say: "Here its own clause gives the relative its case, not the antecedent, the word it points back to: <i>fēminam quae venit</i>, “the woman who is coming”." },
        { mood: "point",
          say: "Ask what the relative does in its own clause: the subject or the object of its verb? <i>Fīlius quem vocāmus</i>: we call him, the object form." },
        { mood: "think", show: "recap",
          say: "The subject forms: <i>quī, quae, quod</i>; <i>quī, quae, quae</i>. The object forms: <i>quem, quam, quod</i>; <i>quōs, quās, quae</i>." },
        { mood: "point", point: "notebook", chart: "c17-qui",
          say: "Find the subject and the object rows on the chart of <i>quī, quae, quod</i> in your <b>Notebook</b>." },
        { mood: "search",
          say: "Ask its own clause, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "amīcum quī, rēgīnae quae, fīliās quae" },
          { k: "acc", text: "agricola quem, dē librō quem, fīlia quam, dōnum quod" },
          { k: "acc", text: "virī quōs, puerīs quōs, sorōribus quās" }
        ]
      },
      questions: [
        { id: "c17-case-1", type: "choice", shuffle: true, gap: true,
          prompt: "“We praise the teacher <u>who</u> helps the boys.”" + GAP_PROMPT,
          words: [n("Magistrum", "acc", "magister"), T(REL("quī", "nom", "who", "Magistrum")), n("puerōs", "acc", "puer"), v("iuvat", "iuvō", "helps"), P(v("laudāmus", "laudō", "we praise"), ".")],
          translation: "We praise the teacher <b>who</b> helps the boys.",
          options: forms(["quī", "quem", "quae", "quōs"]), answer: "quī",
          whyNot: {
            "quem": "<i>Quem</i> is the object form, like <i>magistrum</i>. But in its own clause the teacher helps: the subject.",
            "quae": "<i>Quae</i> is feminine (the subject form) or neuter plural (subject or object). <i>Magister</i> is masculine.",
            "quōs": "<i>Quōs</i> is the masculine object form of several. One teacher, and he helps: the subject."
          },
          clues: [
            { say: "In its own clause the teacher helps the boys: the subject.", eliminates: "quem" },
            { say: "<i>Magister</i> is masculine.", eliminates: "quae" }
          ],
          why: "“Who helps”: the teacher helps, the subject, masculine and one: <b>quī</b>. <i>Magistrum</i> is the object of <i>laudāmus</i>; its case does not carry over." },
        { id: "c17-case-2", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Puerō", "dat", "puer"), T(REL("quem", "acc", QUI_G, "Puerō")), v("laudās", "laudō", "you (sg.) praise"), n("dōnum", "acc", "dōnum"), P(v("dō", "dō", "I give"), ".")],
          translation: "I give a gift to the boy <b>whom</b> you (sg.) praise.",
          options: cases(["acc", "dat", "nom", "abl"]), answer: "acc",
          whyNot: {
            dat: "<i>Puerō</i> (dative or ablative) is “to the boy” here, but its case does not carry over. The dative is <i>cui</i>.",
            nom: "The subject form would be <i>quī</i>, and the subject of <i>laudās</i> is “you (sg.)”.",
            abl: "The ablative of one would be <i>quō</i> (masculine or neuter)."
          },
          clues: [
            { say: "The subject of <i>laudās</i> is “you (sg.)”: the relative is its object.", eliminates: "nom" },
            { say: "The case of <i>puerō</i> does not carry over: the dative is <i>cui</i>.", eliminates: "dat" }
          ],
          why: "<i>Laudās</i> has its subject, “you (sg.)”, and the relative is its object: the <b>accusative</b>, <i>quem</i>. <i>Puerō</i> is “to the boy”, with <i>dō</i>." },
        { id: "c17-case-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The poet <u>whom</u> we expect is coming.”" + GAP_PROMPT,
          words: [n("Poēta", "nom", "poēta"), T(REL("quem", "acc", "whom", "Poēta")), v("exspectāmus", "exspectō", "we expect"), P(v("venit", "veniō", "is coming"), ".")],
          translation: "The poet <b>whom</b> we expect is coming.",
          options: forms(["quem", "quī", "quam", "quōs"]), answer: "quem",
          whyNot: {
            "quī": "<i>Quī</i> is the masculine subject form, of one or of several, like <i>poēta</i>. But we expect the poet: the object.",
            "quam": "<i>Quam</i> is the feminine object form of one. <i>Poēta</i> is masculine, though it ends in <b>-a</b>.",
            "quōs": "<i>Quōs</i> is the masculine object form of several. Here there is one poet."
          },
          clues: [
            { say: "The subject of <i>exspectāmus</i> is “we”: the relative is its object.", eliminates: "quī" },
            { say: "One poet: not a form for several.", eliminates: "quōs" }
          ],
          why: "“Whom we expect”: we expect the poet, the object, masculine and one: <b>quem</b>. <i>Poēta</i> is the subject of <i>venit</i>; its case does not carry over." },
        { id: "c17-case-4", type: "choice", shuffle: true, gap: true,
          prompt: "“We give water to the girl <u>who</u> is coming.”" + GAP_PROMPT,
          words: [n("Puellae", "dat", "puella"), T(REL("quae", "nom", "who", "Puellae")), v("venit", "veniō", "is coming"), n("aquam", "acc", "aqua"), P(v("damus", "dō", "we give"), ".")],
          translation: "We give water to the girl <b>who</b> is coming.",
          options: forms(["quae", "cui", "quam", "quī"]), answer: "quae",
          whyNot: {
            "cui": "<i>Cui</i> is the dative of one, every gender, like <i>puellae</i> here. But the girl comes: the subject.",
            "quam": "<i>Quam</i> is the feminine object form of one. In its own clause the girl comes: the subject.",
            "quī": "<i>Quī</i> is the masculine subject form, of one or of several. <i>Puella</i> is feminine."
          },
          clues: [
            { say: "In its own clause the girl comes: the subject.", eliminates: "cui" },
            { say: "<i>Puella</i> is feminine.", eliminates: "quī" }
          ],
          why: "“Who is coming”: the girl comes, the subject, feminine and one: <b>quae</b>. <i>Puellae</i> is “to the girl” here; its case does not carry over." },
        { id: "c17-case-5", type: "choice", shuffle: true,
          prompt: "Which sentence says “We call the sailor who is coming”?",
          options: forms(["Nautam quī venit vocāmus.", "Nautam quem venit vocāmus.", "Nauta quī venit vocāmus.", "Nauta quem venit vocāmus."]), answer: "Nautam quī venit vocāmus.",
          whyNot: {
            "Nautam quem venit vocāmus.": "<i>Quem</i> is the object form, like <i>nautam</i>. In its own clause the sailor comes: the subject, <i>quī</i>.",
            "Nauta quī venit vocāmus.": "<i>Nauta</i> is the subject form, but <i>vocāmus</i> needs its object: <i>nautam</i>.",
            "Nauta quem venit vocāmus.": "Two slips: <i>vocāmus</i> needs its object, <i>nautam</i>, and the sailor comes: the subject, <i>quī</i>."
          },
          clues: [
            { say: "<i>Vocāmus</i> needs its object: “the sailor” is <i>nautam</i>.", eliminates: "Nauta quī venit vocāmus." },
            { say: "In its own clause the sailor comes: the subject.", eliminates: "Nautam quem venit vocāmus." }
          ],
          why: "<i>Nautam</i> is the object of <i>vocāmus</i>, and in its own clause the sailor comes: <i>quī</i>. So <b>Nautam quī venit vocāmus.</b>" },
        { id: "c17-case-6", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Puellam", "acc", "puella"), T(REL("quae", "nom", QUI_G, "Puellam")), IN(), AFTER(n("viā", "abl", "via"), "in"), v("stat", "stō", "stands"), P(v("vocās", "vocō", "you (sg.) call"), ".")],
          translation: "You (sg.) call the girl <b>who</b> stands in the road.",
          options: cases(["nom", "acc", "gen", "abl"]), answer: "nom",
          whyNot: {
            acc: "<i>Puellam</i> is the object of <i>vocās</i>, and <i>quae</i> can be a neuter plural object. But the girl stands.",
            gen: "The genitive of one would be <i>cuius</i>, “whose”.",
            abl: "The feminine ablative of one would be <i>quā</i>. Here <i>viā</i> is the ablative, after <i>in</i>."
          },
          clues: [
            { say: "<i>Stat</i> has no other subject: the girl stands.", eliminates: "acc" },
            { say: "“Whose” would be <i>cuius</i>.", eliminates: "gen" }
          ],
          why: "<i>Stat</i> has no other subject: the girl stands, so <i>quae</i> is its subject, the <b>nominative</b>. <i>Puellam</i> is the object of <i>vocās</i>." },
        { id: "c17-case-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy remains in the field <u>which</u> he loves.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), IN(), AFTER(n("agrō", "abl", "ager"), "in"), T(REL("quem", "acc", "which", "agrō")), v("amat", "amō", "loves"), P(v("manet", "(re)maneō", "remains"), ".")],
          translation: "The boy remains in the field <b>which</b> he loves.",
          options: forms(["quem", "quō", "quam", "quōs"]), answer: "quem",
          whyNot: {
            "quō": "<i>Quō</i> is the ablative of one, masculine or neuter, like <i>agrō</i> after <i>in</i>. But he loves the field: the object.",
            "quam": "<i>Quam</i> is the feminine object form of one. <i>Ager</i> is masculine, though English says “which”.",
            "quōs": "<i>Quōs</i> is the masculine object form of several. Here there is one field."
          },
          clues: [
            { say: "He loves the field: the relative is the object of <i>amat</i>.", eliminates: "quō" },
            { say: "<i>Ager</i> is masculine, though English says “which”.", eliminates: "quam" }
          ],
          why: "“Which he loves”: he loves the field, the object, masculine and one: <b>quem</b>. <i>Agrō</i> is the ablative after <i>in</i>; its case does not carry over." },
        { id: "c17-case-8", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Agricolās", "acc", "agricola"), T(REL("quī", "nom", QUI_G, "Agricolās")), IN(), AFTER(n("agrō", "abl", "ager"), "in"), v("stant", "stō", "stand"), P(v("vidēmus", "videō", "we see"), ".")],
          translation: "We see the farmers <b>who</b> stand in the field.",
          options: cases(["nom", "acc", "gen", "dat"]), answer: "nom",
          whyNot: {
            acc: "<i>Agricolās</i> is the object of <i>vidēmus</i>, but its case does not carry over. The object form would be <i>quōs</i>.",
            gen: "The genitive of several would be <i>quōrum</i>, “whose”.",
            dat: "The dative of several would be <i>quibus</i>, “to whom”."
          },
          clues: [
            { say: "<i>Stant</i> has no other subject: the farmers stand.", eliminates: "acc" },
            { say: "“Whose” would be <i>quōrum</i>.", eliminates: "gen" }
          ],
          why: "<i>Stant</i> has no other subject: the farmers stand, so <i>quī</i> is its subject, the <b>nominative</b>. <i>Agricolās</i> is the object of <i>vidēmus</i>." },
        { id: "c17-case-9", type: "choice", shuffle: true, gap: true,
          prompt: "“We help the girls <u>who</u> are coming.”" + GAP_PROMPT,
          words: [n("Puellās", "acc", "puella"), T(REL("quae", "nom", "who", "Puellās")), v("veniunt", "veniō", "are coming"), P(v("iuvāmus", "iuvō", "we help"), ".")],
          translation: "We help the girls <b>who</b> are coming.",
          options: forms(["quae", "quās", "quam", "quī"]), answer: "quae",
          whyNot: {
            "quās": "<i>Quās</i> is the feminine object form of several, like <i>puellās</i>. But the girls come: the subject.",
            "quam": "<i>Quam</i> is the feminine object form of one. The girls are several, and they come: the subject.",
            "quī": "<i>Quī</i> is the masculine subject form, of one or of several. <i>Puella</i> is feminine."
          },
          clues: [
            { say: "In its own clause the girls come: the subject.", eliminates: "quās" },
            { say: "<i>Puella</i> is feminine.", eliminates: "quī" }
          ],
          why: "“Who are coming”: the girls come, the subject, feminine and several: <b>quae</b>. <i>Puellās</i> is the object of <i>iuvāmus</i>; its case does not carry over." },
        { id: "c17-case-10", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Fēminīs", "dat", "fēmina"), T(REL("quās", "acc", QUI_G, "Fēminīs")), v("vidēmus", "videō", "we see"), n("rosās", "acc", "rosa"), P(v("damus", "dō", "we give"), ".")],
          translation: "We give roses to the women <b>whom</b> we see.",
          options: cases(["acc", "dat", "nom", "gen"]), answer: "acc",
          whyNot: {
            dat: "<i>Fēminīs</i> (dative or ablative) is “to the women”, but its case does not carry over. The dative is <i>quibus</i>.",
            nom: "The subject form would be <i>quae</i>, and the subject of <i>vidēmus</i> is “we”.",
            gen: "The genitive of several would be <i>quārum</i>, “whose”."
          },
          clues: [
            { say: "The subject of <i>vidēmus</i> is “we”: the relative is its object.", eliminates: "nom" },
            { say: "The case of <i>fēminīs</i> does not carry over: the dative is <i>quibus</i>.", eliminates: "dat" }
          ],
          why: "<i>Vidēmus</i> has its subject, “we”, and the relative is its object: the <b>accusative</b>, <i>quās</i>. <i>Fēminīs</i> is “to the women”, with <i>damus</i>." },
        { id: "c17-case-11", type: "choice", shuffle: true, gap: true,
          prompt: "“We send gifts to the sailors <u>whom</u> we see.”" + GAP_PROMPT,
          words: [n("Nautīs", "dat", "nauta"), T(REL("quōs", "acc", "whom", "Nautīs")), v("vidēmus", "videō", "we see"), n("dōna", "acc", "dōnum"), P(v("mittimus", "mittō", "we send"), ".")],
          translation: "We send gifts to the sailors <b>whom</b> we see.",
          options: forms(["quōs", "quibus", "quī", "quem"]), answer: "quōs",
          whyNot: {
            "quibus": "<i>Quibus</i> is the dative or ablative of several, like <i>nautīs</i>. But we see the sailors: the object.",
            "quī": "<i>Quī</i> is the masculine subject form, of one or of several. The subject of <i>vidēmus</i> is “we”.",
            "quem": "<i>Quem</i> is the masculine object form of one. The English says “the sailors”: several."
          },
          clues: [
            { say: "We see the sailors: the relative is the object of <i>vidēmus</i>.", eliminates: "quibus" },
            { say: "Several sailors: not a form for one.", eliminates: "quem" }
          ],
          why: "“Whom we see”: we see the sailors, the object, masculine and several: <b>quōs</b>. <i>Nautīs</i> is “to the sailors” here; its case does not carry over." },
        { id: "c17-case-12", type: "choice", shuffle: true,
          prompt: "In which sentence is the relative the object, “whom”?",
          options: forms(["Puer quem vocās manet.", "Puerum quī currit videō.", "Puer quī tē laudat venit.", "Puer cuius amīcum vidēs venit."]), answer: "Puer quem vocās manet.",
          whyNot: {
            "Puerum quī currit videō.": "<i>Quī</i> is “who”, the subject of <i>currit</i>, though <i>puerum</i> is the object of <i>videō</i>.",
            "Puer quī tē laudat venit.": "<i>Quī</i> is “who” here: the boy praises you (sg.), the subject of <i>laudat</i>.",
            "Puer cuius amīcum vidēs venit.": "<i>Cuius</i> is “whose”, the genitive: you (sg.) see the boy’s friend."
          },
          clues: [
            { say: "<i>Currit</i> has no other subject: there <i>quī</i> is “who”.", eliminates: "Puerum quī currit videō." },
            { say: "<i>Cuius</i> is “whose”.", eliminates: "Puer cuius amīcum vidēs venit." }
          ],
          why: "Here “whom” is the object in its own clause. In <b>Puer quem vocās manet.</b> you (sg.) call the boy: <i>quem</i>, the object form." },
        { id: "c17-case-13", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Signum", "nom", "signum"), T(REL("quod", "acc", QUI_G, "Signum")), v("vidēmus", "videō", "we see"), PR(n("magnum", "pred", "magnus"), "Signum", "is"), P(v("est", "sum", "is"), ".")],
          translation: "The sign <b>which</b> we see is large.",
          options: cases(["acc", "nom", "gen", "dat"]), answer: "acc",
          whyNot: {
            nom: "<i>Quod</i> can be the neuter’s subject form, like <i>signum</i>. But the subject of <i>vidēmus</i> is “we”.",
            gen: "The genitive of one would be <i>cuius</i>, “whose”.",
            dat: "The dative of one would be <i>cui</i>."
          },
          clues: [
            { say: "The subject of <i>vidēmus</i> is “we”: the relative is its object.", eliminates: "nom" },
            { say: "“Whose” would be <i>cuius</i>.", eliminates: "gen" }
          ],
          why: "<i>Quod</i> is the neuter’s subject or object form of one. <i>Vidēmus</i> has its subject, “we”, so here it is the object: the <b>accusative</b>." },
        { id: "c17-case-14", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher <u>whom</u> we hear is learned.”" + GAP_PROMPT,
          words: [n("Magistra", "nom", "magister"), T(REL("quam", "acc", "whom", "Magistra")), v("audīmus", "audiō", "we hear"), PR(n("docta", "pred", "doctus"), "Magistra", "is"), P(v("est", "sum", "is"), ".")],
          translation: "The teacher <b>whom</b> we hear is learned.",
          options: forms(["quam", "quae", "quem", "quās"]), answer: "quam",
          whyNot: {
            "quae": "<i>Quae</i> is feminine (the subject form) or neuter plural (subject or object). We hear her: one, the object.",
            "quem": "<i>Quem</i> is the masculine object form of one. <i>Magistra</i> is feminine.",
            "quās": "<i>Quās</i> is the feminine object form of several. Here there is one teacher."
          },
          clues: [
            { say: "The subject of <i>audīmus</i> is “we”: the relative is its object.", eliminates: "quae" },
            { say: "<i>Magistra</i> is feminine.", eliminates: "quem" }
          ],
          why: "“Whom we hear”: we hear the teacher, the object, feminine and one: <b>quam</b>. <i>Magistra</i> is the subject of <i>est</i>; its case does not carry over." }
      ]
    },

    /* ============================ FILE 4 ============================ */
    {
      id: "c17-whose", n: 4, title: "Whose? cuius, quōrum", notebook: "c17-qui",
      blurb: "Whose? cuius for one, quōrum and quārum for several.",
      briefing: [
        { mood: "wave",
          say: "“Whose” is the genitive: <i>cuius</i> for one, the same in every gender: <i>vir cuius</i>, <i>māter cuius</i>, <i>signum cuius</i>." },
        { mood: "point",
          say: "For several: <i>quōrum</i> (masculine or neuter) and <i>quārum</i> (feminine): <i>nautae quōrum</i>, <i>fīliae quārum</i>." },
        { mood: "think", show: "recap",
          say: "Its own clause gives the case here too: in <i>rēgīna cuius fīlium vidēmus</i> we see the son, and he is the queen’s: “whose”." },
        { mood: "point", point: "notebook", chart: "c17-qui",
          say: "The genitive row of the chart of <i>quī, quae, quod</i> is in your <b>Notebook</b>." },
        { mood: "search",
          say: "Ask “whose”, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "gen", text: "amīcus cuius, soror cuius, bellum cuius" },
          { k: "gen", text: "frātrēs quōrum, rēgīnae quārum, verba quōrum" }
        ]
      },
      questions: [
        { id: "c17-whose-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The farmer <u>whose</u> fields we see is coming.”" + GAP_PROMPT,
          words: [n("Agricola", "nom", "agricola"), T(REL("cuius", "gen", "whose", "Agricola")), n("agrōs", "acc", "ager"), v("vidēmus", "videō", "we see"), P(v("venit", "veniō", "is coming"), ".")],
          translation: "The farmer <b>whose</b> fields we see is coming.",
          options: forms(["cuius", "quem", "quī", "quōrum"]), answer: "cuius",
          whyNot: {
            "quem": "<i>Quem</i> is the masculine object form of one, “whom”. We see the fields, not the farmer.",
            "quī": "<i>Quī</i> is the masculine subject form, of one or of several, “who”. The subject of <i>vidēmus</i> is “we”.",
            "quōrum": "<i>Quōrum</i> is the genitive of several, masculine or neuter. Here there is one farmer."
          },
          clues: [
            { say: "We see the fields, not the farmer: not “whom”.", eliminates: "quem" },
            { say: "One farmer: not a form for several.", eliminates: "quōrum" }
          ],
          why: "“Whose fields”: the fields are the farmer’s, the genitive of one: <b>cuius</b>. <i>Cuius</i> is the same in every gender." },
        { id: "c17-whose-2", type: "choice", shuffle: true,
          prompt: "What does the highlighted <i>cuius</i> mean here?",
          words: [n("Rēx", "nom", "rēx"), T(REL("cuius", "gen", QUI_G, "Rēx")), n("dōna", "acc", "dōnum"), v("vidēs", "videō", "you (sg.) see"), PR(n("bonus", "pred", "bonus"), "Rēx", "is"), P(v("est", "sum", "is"), ".")],
          translation: "The king <b>whose</b> gifts you (sg.) see is good.",
          options: english([["gen", "whose"], ["nom", "who"], ["acc", "whom"], ["dat", "to whom"]]), answer: "gen",
          whyNot: {
            nom: "“Who” would be <i>quī</i>, the subject form. The subject of <i>vidēs</i> is “you (sg.)”.",
            acc: "“Whom” would be <i>quem</i>, the object form. The object of <i>vidēs</i> is <i>dōna</i>.",
            dat: "“To whom” would be <i>cui</i>, the dative."
          },
          clues: [
            { say: "The subject of <i>vidēs</i> is “you (sg.)”: not “who”.", eliminates: "nom" },
            { say: "The object of <i>vidēs</i> is <i>dōna</i>.", eliminates: "acc" }
          ],
          why: "<i>Cuius</i> is the genitive of one: the gifts are the king’s. So it means <b>whose</b>." },
        { id: "c17-whose-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The woman <u>whose</u> son you (sg.) praise is coming.”" + GAP_PROMPT,
          words: [n("Fēmina", "nom", "fēmina"), T(REL("cuius", "gen", "whose", "Fēmina")), n("fīlium", "acc", "fīlius"), v("laudās", "laudō", "you (sg.) praise"), P(v("venit", "veniō", "is coming"), ".")],
          translation: "The woman <b>whose</b> son you (sg.) praise is coming.",
          options: forms(["cuius", "quārum", "quam", "quae"]), answer: "cuius",
          whyNot: {
            "quārum": "<i>Quārum</i> is the feminine genitive of several. <i>Cuius</i> serves all three genders, and here there is one woman.",
            "quam": "<i>Quam</i> is the feminine object form of one, “whom”. You (sg.) praise the son, not the woman.",
            "quae": "<i>Quae</i> is feminine (the subject form) or neuter plural (subject or object). Neither is “whose”."
          },
          clues: [
            { say: "One woman: not a form for several.", eliminates: "quārum" },
            { say: "You (sg.) praise the son, not the woman.", eliminates: "quam" }
          ],
          why: "“Whose son”: the son is the woman’s, the genitive of one: <b>cuius</b>. It does not change for the feminine." },
        { id: "c17-whose-4", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Puerum", "acc", "puer"), T(REL("cuius", "gen", QUI_G, "Puerum")), n("amīcum", "acc", "amīcus"), v("vidēs", "videō", "you (sg.) see"), P(v("laudāmus", "laudō", "we praise"), ".")],
          translation: "We praise the boy <b>whose</b> friend you (sg.) see.",
          options: cases(["gen", "acc", "nom", "dat"]), answer: "gen",
          whyNot: {
            acc: "<i>Puerum</i> is the object of <i>laudāmus</i>, but its case does not carry over. The object form would be <i>quem</i>.",
            nom: "The subject form would be <i>quī</i>, and the subject of <i>vidēs</i> is “you (sg.)”.",
            dat: "The dative of one would be <i>cui</i>, “to whom”."
          },
          clues: [
            { say: "The object of <i>vidēs</i> is <i>amīcum</i>: the friend is the boy’s.", eliminates: "acc" },
            { say: "The subject of <i>vidēs</i> is “you (sg.)”.", eliminates: "nom" }
          ],
          why: "<i>Cuius</i> is the genitive of one, every gender: you (sg.) see the boy’s friend, “whose friend”. So the <b>genitive</b>." },
        { id: "c17-whose-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The gift <u>whose</u> shape you (sg.) love is small.”" + GAP_PROMPT,
          words: [n("Dōnum", "nom", "dōnum"), T(REL("cuius", "gen", "whose", "Dōnum")), n("fōrmam", "acc", "fōrma"), v("amās", "amō", "you (sg.) love"), PR(n("parvum", "pred", "parvus"), "Dōnum", "is"), P(v("est", "sum", "is"), ".")],
          translation: "The gift <b>whose</b> shape you (sg.) love is small.",
          options: forms(["cuius", "quem", "quōrum", "quae"]), answer: "cuius",
          whyNot: {
            "quem": "<i>Quem</i> is the masculine object form of one, “whom”. <i>Dōnum</i> is neuter, and you (sg.) love its shape.",
            "quōrum": "<i>Quōrum</i> is the genitive of several, masculine or neuter. Here there is one gift.",
            "quae": "<i>Quae</i> is feminine (the subject form) or neuter plural (subject or object). <i>Dōnum</i> is neuter and one."
          },
          clues: [
            { say: "One gift: not a form for several.", eliminates: "quōrum" },
            { say: "<i>Dōnum</i> is neuter.", eliminates: "quem" }
          ],
          why: "“Whose shape”: the shape is the gift’s, the genitive of one: <b>cuius</b>, for a thing too. English can say “whose” or “of which”." },
        { id: "c17-whose-6", type: "choice", shuffle: true,
          prompt: "What does the highlighted <i>cuius</i> mean here?",
          words: [n("Puella", "nom", "puella"), T(REL("cuius", "gen", QUI_G, "Puella")), n("rosās", "acc", "rosa"), v("vidēs", "videō", "you (sg.) see"), P(v("venit", "veniō", "is coming"), ".")],
          translation: "The girl <b>whose</b> roses you (sg.) see is coming.",
          options: english([["gen", "whose"], ["nom", "who"], ["acc", "whom"], ["dat", "to whom"]]), answer: "gen",
          whyNot: {
            nom: "“Who” would be <i>quae</i> here, the subject form. The subject of <i>vidēs</i> is “you (sg.)”.",
            acc: "“Whom” would be <i>quam</i>, the object form. The object of <i>vidēs</i> is <i>rosās</i>.",
            dat: "“To whom” would be <i>cui</i>, the dative."
          },
          clues: [
            { say: "The object of <i>vidēs</i> is <i>rosās</i>.", eliminates: "acc" },
            { say: "<i>Cuius</i> is not the dative: “to whom” would be <i>cui</i>.", eliminates: "dat" }
          ],
          why: "<i>Cuius</i> is the genitive of one: the roses are the girl’s. So it means <b>whose</b>; <i>cuius</i> does not change for the feminine." },
        { id: "c17-whose-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The boys <u>whose</u> teacher you (sg.) praise come.”" + GAP_PROMPT,
          words: [n("Puerī", "nom", "puer"), T(REL("quōrum", "gen", "whose", "Puerī")), n("magistram", "acc", "magister"), v("laudās", "laudō", "you (sg.) praise"), P(v("veniunt", "veniō", "come"), ".")],
          translation: "The boys <b>whose</b> teacher you (sg.) praise come.",
          options: forms(["quōrum", "cuius", "quārum", "quōs"]), answer: "quōrum",
          whyNot: {
            "cuius": "<i>Cuius</i> is the genitive of one, every gender. The boys are several, as <i>veniunt</i> says.",
            "quārum": "<i>Quārum</i> is the feminine genitive of several. <i>Puer</i> is masculine.",
            "quōs": "<i>Quōs</i> is the masculine object form of several, “whom”. You (sg.) praise the teacher, not the boys."
          },
          clues: [
            { say: "<i>Puer</i> is masculine.", eliminates: "quārum" },
            { say: "<i>Veniunt</i> says several boys.", eliminates: "cuius" }
          ],
          why: "“Whose teacher”: the teacher is the boys’, the genitive of several, masculine: <b>quōrum</b>." },
        { id: "c17-whose-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The girls <u>whose</u> words we hear are coming.”" + GAP_PROMPT,
          words: [n("Puellae", "nom", "puella"), T(REL("quārum", "gen", "whose", "Puellae")), n("verba", "acc", "verbum"), v("audīmus", "audiō", "we hear"), P(v("veniunt", "veniō", "are coming"), ".")],
          translation: "The girls <b>whose</b> words we hear are coming.",
          options: forms(["quārum", "quōrum", "cuius", "quās"]), answer: "quārum",
          whyNot: {
            "quōrum": "<i>Quōrum</i> is the genitive of several, masculine or neuter. <i>Puella</i> is feminine.",
            "cuius": "<i>Cuius</i> is the genitive of one, every gender. The English says “the girls”: several.",
            "quās": "<i>Quās</i> is the feminine object form of several, “whom”. We hear the words, not the girls."
          },
          clues: [
            { say: "<i>Puella</i> is feminine.", eliminates: "quōrum" },
            { say: "The English says “the girls”: several.", eliminates: "cuius" }
          ],
          why: "“Whose words”: the words are the girls’, the genitive of several, feminine: <b>quārum</b>." },
        { id: "c17-whose-9", type: "choice", shuffle: true,
          prompt: "What does the highlighted <i>quōrum</i> mean here?",
          words: [n("Virī", "nom", "vir"), T(REL("quōrum", "gen", QUI_G, "Virī")), n("fīliās", "acc", "fīlia"), v("docēs", "doceō", "you (sg.) teach"), P(v("veniunt", "veniō", "come"), ".")],
          translation: "The men <b>whose</b> daughters you (sg.) teach come.",
          options: english([["gen", "whose"], ["nom", "who"], ["acc", "whom"], ["dat", "to whom"]]), answer: "gen",
          whyNot: {
            nom: "“Who” would be <i>quī</i>, the subject form. The subject of <i>docēs</i> is “you (sg.)”.",
            acc: "“Whom” would be <i>quōs</i>, the object form. The object of <i>docēs</i> is <i>fīliās</i>.",
            dat: "“To whom” would be <i>quibus</i>, the dative or ablative of several."
          },
          clues: [
            { say: "The subject of <i>docēs</i> is “you (sg.)”: not “who”.", eliminates: "nom" },
            { say: "The object of <i>docēs</i> is <i>fīliās</i>.", eliminates: "acc" }
          ],
          why: "<i>Quōrum</i> is the genitive of several, masculine or neuter: the daughters are the men’s. So it means <b>whose</b>." },
        { id: "c17-whose-10", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Fēminae", "dat", "fēmina"), T(REL("cuius", "gen", QUI_G, "Fēminae")), n("fīlium", "acc", "fīlius"), v("vidēs", "videō", "you (sg.) see"), P(v("scrībō", "scrībō", "I write"), ".")],
          translation: "I write to the woman <b>whose</b> son you (sg.) see.",
          options: cases(["gen", "dat", "nom", "acc"]), answer: "gen",
          whyNot: {
            dat: "<i>Fēminae</i> (“of the woman”, “to the woman”, “the women”) is the dative here. The dative would be <i>cui</i>.",
            nom: "The subject form would be <i>quae</i>, and the subject of <i>vidēs</i> is “you (sg.)”.",
            acc: "The object form would be <i>quam</i>, and the object of <i>vidēs</i> is <i>fīlium</i>."
          },
          clues: [
            { say: "The object of <i>vidēs</i> is <i>fīlium</i>: the son is the woman’s.", eliminates: "acc" },
            { say: "The subject of <i>vidēs</i> is “you (sg.)”.", eliminates: "nom" }
          ],
          why: "<i>Cuius</i> is the genitive of one, every gender: you (sg.) see the woman’s son, “whose son”. So the <b>genitive</b>." },
        { id: "c17-whose-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The deeds <u>whose</u> glory we love are great.”" + GAP_PROMPT,
          words: [n("Facta", "nom", "factum"), T(REL("quōrum", "gen", "whose", "Facta")), n("glōriam", "acc", "glōria"), v("amāmus", "amō", "we love"), PR(n("magna", "pred", "magnus"), "Facta", "are"), P(v("sunt", "sum", "are"), ".")],
          translation: "The deeds <b>whose</b> glory we love are great.",
          options: forms(["quōrum", "cuius", "quārum", "quae"]), answer: "quōrum",
          whyNot: {
            "cuius": "<i>Cuius</i> is the genitive of one, every gender. <i>Facta</i> are several.",
            "quārum": "<i>Quārum</i> is the feminine genitive of several. <i>Factum</i> is neuter.",
            "quae": "<i>Quae</i> is feminine (the subject form) or neuter plural (subject or object). Neither is “whose”."
          },
          clues: [
            { say: "<i>Factum</i> is neuter.", eliminates: "quārum" },
            { say: "<i>Facta</i> are several: not a form for one.", eliminates: "cuius" }
          ],
          why: "“Whose glory”: the glory is the deeds’, the genitive of several, neuter: <b>quōrum</b>, as for the masculine." },
        { id: "c17-whose-12", type: "choice", shuffle: true,
          prompt: "Which form of <i>quī, quae, quod</i> is the genitive of several, masculine or neuter?",
          options: forms(["quōrum", "quārum", "cuius", "quōs"]), answer: "quōrum",
          whyNot: {
            "quārum": "<i>Quārum</i> is the feminine genitive of several. The question asks for the masculine or neuter.",
            "cuius": "<i>Cuius</i> is the genitive of one, every gender. The question asks for several.",
            "quōs": "<i>Quōs</i> is the masculine object form of several. The question asks for the genitive."
          },
          clues: [
            { say: "<i>Quārum</i> is the feminine form.", eliminates: "quārum" },
            { say: "Several: not a form for one.", eliminates: "cuius" }
          ],
          why: "The genitive of several is <b>quōrum</b> for the masculine and the neuter, <i>quārum</i> for the feminine." }
      ]
    },

    /* ============================ FILE 5 ============================ */
    {
      id: "c17-dat", n: 5, title: "To Whom, About Which", notebook: "c17-qui",
      blurb: "To whom, about whom, in which: cui, quibus, quō, quā.",
      briefing: [
        { mood: "wave",
          say: "Here the relative is “to whom”, or stands after <i>dē</i> or <i>in</i>. Its own clause gives the case: <i>puer cui rosam dō</i>, “the boy to whom I give a rose”." },
        { mood: "point",
          say: "<i>Cui</i> is the dative of one in every gender; <i>quibus</i> is the dative or ablative of several: <i>rēgīnae dē quibus cōgitās</i>." },
        { mood: "think", show: "recap",
          say: "The ablative of one: <i>quō</i> if the antecedent, the word it points back to, is masculine or neuter, <i>quā</i> if feminine: <i>dē quō</i>, <i>in quā</i>." },
        { mood: "point", point: "notebook", chart: "c17-qui",
          say: "The dative and ablative rows are in the chart of <i>quī, quae, quod</i> in your <b>Notebook</b>." },
        { mood: "search",
          say: "Let’s go, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "dat", text: "cui (one, every gender); quibus (several)" },
          { k: "abl", text: "dē quō, in quō (m. and n.); dē quā, in quā (f.)" },
          { k: "abl", text: "dē quibus (several, every gender)" }
        ]
      },
      questions: [
        { id: "c17-dat-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The brother <u>to whom</u> I give a little book comes.”" + GAP_PROMPT,
          words: [n("Frāter", "nom", "frāter"), T(REL("cui", "dat", "to whom", "Frāter")), n("libellum", "acc", "libellus"), v("dō", "dō", "I give"), P(v("venit", "veniō", "comes"), ".")],
          translation: "The brother <b>to whom</b> I give a little book comes.",
          options: forms(["cui", "quī", "quem", "quibus"]), answer: "cui",
          whyNot: {
            "quī": "<i>Quī</i> is the masculine subject form, of one or of several, like <i>frāter</i>. The subject of <i>dō</i> is “I”.",
            "quem": "<i>Quem</i> is the masculine object form of one, “whom”. The object of <i>dō</i> is <i>libellum</i>.",
            "quibus": "<i>Quibus</i> is the dative or ablative of several, every gender. Here there is one brother."
          },
          clues: [
            { say: "The object of <i>dō</i> is <i>libellum</i>.", eliminates: "quem" },
            { say: "One brother: not a form for several.", eliminates: "quibus" }
          ],
          why: "“To whom I give”: the brother receives the book, the dative of one: <b>cui</b>. <i>Frāter</i> is the subject of <i>venit</i>; its case does not carry over." },
        { id: "c17-dat-2", type: "choice", shuffle: true, gap: true,
          prompt: "“We see the sister <u>to whom</u> I show the city.”" + GAP_PROMPT,
          words: [n("Sorōrem", "acc", "soror"), T(REL("cui", "dat", "to whom", "Sorōrem")), n("urbem", "acc", "urbs"), v("dēmōnstrō", "dēmōnstrō", "I show"), P(v("vidēmus", "videō", "we see"), ".")],
          translation: "We see the sister <b>to whom</b> I show the city.",
          options: forms(["cui", "quam", "quae", "quibus"]), answer: "cui",
          whyNot: {
            "quam": "<i>Quam</i> is the feminine object form of one, like <i>sorōrem</i>. But the object of <i>dēmōnstrō</i> is <i>urbem</i>.",
            "quae": "<i>Quae</i> is feminine (the subject form) or neuter plural (subject or object). Neither is “to whom”.",
            "quibus": "<i>Quibus</i> is the dative or ablative of several, every gender. Here there is one sister."
          },
          clues: [
            { say: "The object of <i>dēmōnstrō</i> is <i>urbem</i>: the sister receives.", eliminates: "quam" },
            { say: "One sister: not a form for several.", eliminates: "quibus" }
          ],
          why: "“To whom I show”: the sister receives, the dative of one: <b>cui</b>, the same for the feminine. <i>Sorōrem</i>’s case does not carry over." },
        { id: "c17-dat-3", type: "choice", shuffle: true, gap: true,
          prompt: "“We praise the citizens <u>to whom</u> we give books.”" + GAP_PROMPT,
          words: [n("Cīvēs", "acc", "cīvis"), T(REL("quibus", "dat", "to whom", "Cīvēs")), n("librōs", "acc", "liber"), v("damus", "dō", "we give"), P(v("laudāmus", "laudō", "we praise"), ".")],
          translation: "We praise the citizens <b>to whom</b> we give books.",
          options: forms(["quibus", "quōs", "cui", "quōrum"]), answer: "quibus",
          whyNot: {
            "quōs": "<i>Quōs</i> is the masculine object form of several, like <i>cīvēs</i> here. But the object of <i>damus</i> is <i>librōs</i>.",
            "cui": "<i>Cui</i> is the dative of one, every gender. English “to whom” serves one and several; <i>cīvēs</i> are several.",
            "quōrum": "<i>Quōrum</i> is the genitive of several, masculine or neuter, “whose”. The citizens receive the books."
          },
          clues: [
            { say: "The object of <i>damus</i> is <i>librōs</i>: the citizens receive.", eliminates: "quōs" },
            { say: "<i>Cīvēs</i> are several: not a form for one.", eliminates: "cui" }
          ],
          why: "“To whom we give”: the citizens receive, the dative of several: <b>quibus</b>, also the ablative of several. <i>Cīvēs</i> is the object here." },
        { id: "c17-dat-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The sisters about <u>whom</u> you (sg.) write come.”" + GAP_PROMPT,
          words: [n("Sorōrēs", "nom", "soror"), DE(), T(REL("quibus", "abl", "whom", "Sorōrēs")), v("scrībis", "scrībō", "you (sg.) write"), P(v("veniunt", "veniō", "come"), ".")],
          translation: "The sisters about <b>whom</b> you (sg.) write come.",
          options: forms(["quibus", "quae", "quā", "quārum"]), answer: "quibus",
          whyNot: {
            "quae": "<i>Quae</i> is feminine (the subject form) or neuter plural (subject or object). Here <i>dē</i> takes the ablative.",
            "quā": "<i>Quā</i> is the feminine ablative of one. Here there are several sisters.",
            "quārum": "<i>Quārum</i> is the feminine genitive of several, “whose”. Here <i>dē</i> takes the ablative."
          },
          clues: [
            { say: "Here <i>dē</i> takes the ablative.", eliminates: "quae" },
            { say: "Several sisters: not a form for one.", eliminates: "quā" }
          ],
          why: "“About whom”: here <i>dē</i> takes the ablative, and the sisters are several: <b>quibus</b>, the ablative of several (and the dative too)." },
        { id: "c17-dat-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The poet recites the song about <u>which</u> I think.”" + GAP_PROMPT,
          words: [n("Poēta", "nom", "poēta"), n("carmen", "acc", "carmen"), DE(), T(REL("quō", "abl", "which", "carmen")), v("cōgitō", "cōgitō", "I think"), P(v("recitat", "recitō", "recites"), ".")],
          translation: "The poet recites the song about <b>which</b> I think.",
          options: forms(["quō", "quā", "quod", "quibus"]), answer: "quō",
          whyNot: {
            "quā": "<i>Quā</i> is the feminine ablative of one. <i>Carmen</i> is neuter.",
            "quod": "<i>Quod</i> is the neuter’s subject or object form of one, like <i>carmen</i>, or “because”. After <i>dē</i>: the ablative.",
            "quibus": "<i>Quibus</i> is the dative or ablative of several, every gender. Here there is one song."
          },
          clues: [
            { say: "<i>Carmen</i> is neuter.", eliminates: "quā" },
            { say: "Here <i>dē</i> takes the ablative.", eliminates: "quod" }
          ],
          why: "“About which”: here <i>dē</i> takes the ablative, and <i>carmen</i> is neuter and one: <b>quō</b>, the ablative of one, masculine or neuter." },
        { id: "c17-dat-6", type: "choice", shuffle: true, gap: true,
          prompt: "“We love the city in <u>which</u> we live.”" + GAP_PROMPT,
          words: [n("Urbem", "acc", "urbs"), IN(), T(REL("quā", "abl", "which", "Urbem")), v("vīvimus", "vīvō", "we live"), P(v("amāmus", "amō", "we love"), ".")],
          translation: "We love the city in <b>which</b> we live.",
          options: forms(["quā", "quō", "quam", "quibus"]), answer: "quā",
          whyNot: {
            "quō": "<i>Quō</i> is the ablative of one, masculine or neuter. <i>Urbs</i> is feminine.",
            "quam": "<i>Quam</i> is the feminine object form of one, like <i>urbem</i>. <i>In</i> with it says “into”; the English says “in”.",
            "quibus": "<i>Quibus</i> is the dative or ablative of several, every gender. Here there is one city."
          },
          clues: [
            { say: "<i>Urbs</i> is feminine.", eliminates: "quō" },
            { say: "One city: not a form for several.", eliminates: "quibus" }
          ],
          why: "“In which we live”: <i>in</i> with the ablative says “in”, and <i>urbs</i> is feminine and one: <b>quā</b>." },
        { id: "c17-dat-7", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Senex", "nom", "senex"), T(REL("cui", "dat", QUI_G, "Senex")), n("carmen", "acc", "carmen"), v("recitō", "recitō", "I recite"), P(v("audit", "audiō", "listens"), ".")],
          translation: "The old man <b>to whom</b> I recite a song listens.",
          options: cases(["dat", "nom", "acc", "gen"]), answer: "dat",
          whyNot: {
            nom: "<i>Senex</i> is the subject of <i>audit</i>, but the subject of <i>recitō</i> is “I”. The subject form is <i>quī</i>.",
            acc: "The object form would be <i>quem</i>, and the object of <i>recitō</i> is <i>carmen</i>.",
            gen: "The genitive would be <i>cuius</i>, “whose”."
          },
          clues: [
            { say: "The subject of <i>recitō</i> is “I”.", eliminates: "nom" },
            { say: "The object of <i>recitō</i> is <i>carmen</i>.", eliminates: "acc" }
          ],
          why: "<i>Recitō</i> has its subject, “I”, and its object, <i>carmen</i>; the old man receives the song: the <b>dative</b>, <i>cui</i>." },
        { id: "c17-dat-8", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Puellae", "nom", "puella"), T(REL("quibus", "dat", QUI_G, "Puellae")), n("rosās", "acc", "rosa"), v("dās", "dō", "you (sg.) give"), P(v("manent", "(re)maneō", "remain"), ".")],
          translation: "The girls <b>to whom</b> you (sg.) give roses remain.",
          options: cases(["dat", "abl", "nom", "acc"]), answer: "dat",
          whyNot: {
            abl: "<i>Quibus</i> is the dative or ablative of several: the same spelling. Here the girls receive the roses.",
            nom: "<i>Puellae</i> is the subject of <i>manent</i>, but its case does not carry over. The subject form is <i>quae</i>.",
            acc: "The object form would be <i>quās</i>, and the object of <i>dās</i> is <i>rosās</i>."
          },
          clues: [
            { say: "The object of <i>dās</i> is <i>rosās</i>.", eliminates: "acc" },
            { say: "The subject of <i>dās</i> is “you (sg.)”.", eliminates: "nom" }
          ],
          why: "<i>Quibus</i> is the dative or ablative of several. Here the girls receive the roses, “to whom”: the <b>dative</b>." },
        { id: "c17-dat-9", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Māter", "nom", "māter"), DE(), T(REL("quā", "abl", QUI_G, "Māter")), v("dīcis", "dīcō", "you (sg.) speak"), P(v("venit", "veniō", "comes"), ".")],
          translation: "The mother about <b>whom</b> you (sg.) speak comes.",
          options: cases(["abl", "nom", "acc", "dat"]), answer: "abl",
          whyNot: {
            nom: "<i>Māter</i> is the subject of <i>venit</i>, but its case does not carry over. The subject form is <i>quae</i>.",
            acc: "The object form would be <i>quam</i>. Here <i>dē</i> takes the ablative.",
            dat: "The dative would be <i>cui</i>, “to whom”."
          },
          clues: [
            { say: "Here <i>dē</i> takes the ablative.", eliminates: "acc" },
            { say: "The subject of <i>dīcis</i> is “you (sg.)”.", eliminates: "nom" }
          ],
          why: "<i>Quā</i> stands after <i>dē</i>, “about”, which takes the ablative here: the <b>ablative</b>, feminine and one, like <i>māter</i>." },
        { id: "c17-dat-10", type: "choice", shuffle: true,
          prompt: "Which form of <i>quī, quae, quod</i> is the feminine ablative of one?",
          options: forms(["quā", "quō", "quam", "quibus"]), answer: "quā",
          whyNot: {
            "quō": "<i>Quō</i> is the ablative of one, masculine or neuter.",
            "quam": "<i>Quam</i> is the feminine object form of one.",
            "quibus": "<i>Quibus</i> is the dative or ablative of several, every gender."
          },
          clues: [
            { say: "<i>Quō</i> serves the masculine and the neuter.", eliminates: "quō" },
            { say: "Of one: not a form for several.", eliminates: "quibus" }
          ],
          why: "The ablative of one is <b>quā</b> for the feminine and <i>quō</i> for the masculine and the neuter." },
        { id: "c17-dat-11", type: "choice", shuffle: true,
          prompt: "In which sentence is the relative “to whom”?",
          options: forms(["Pater cui librum dās venit.", "Pater quem laudās venit.", "Pater quī librum dat venit.", "Pater cuius librum habēs venit."]), answer: "Pater cui librum dās venit.",
          whyNot: {
            "Pater quem laudās venit.": "<i>Quem</i> is “whom”, the masculine object form of one: you (sg.) praise the father.",
            "Pater quī librum dat venit.": "<i>Quī</i> is “who”, the masculine subject form, of one or of several: here the father gives.",
            "Pater cuius librum habēs venit.": "<i>Cuius</i> is “whose”, the genitive of one, every gender: you (sg.) have the father’s book."
          },
          clues: [
            { say: "<i>Quem</i> is the object form, “whom”.", eliminates: "Pater quem laudās venit." },
            { say: "<i>Cuius</i> is “whose”.", eliminates: "Pater cuius librum habēs venit." }
          ],
          why: "“To whom” is the dative, <i>cui</i>. In <b>Pater cui librum dās venit.</b> the father receives the book." },
        { id: "c17-dat-12", type: "choice", shuffle: true,
          prompt: "In which sentence is the relative “about which”?",
          options: forms(["Librum dē quō scrībis amō.", "Librum quem scrībis amō.", "Librum in quō scrībis amō.", "Librum dē quā scrībis amō."]), answer: "Librum dē quō scrībis amō.",
          whyNot: {
            "Librum quem scrībis amō.": "<i>Quem</i> is “which” here, the masculine object form of one, with no <i>dē</i>: you (sg.) write the book.",
            "Librum in quō scrībis amō.": "<i>In quō</i> is “in which”: <i>in</i>, not <i>dē</i>.",
            "Librum dē quā scrībis amō.": "<i>Quā</i> is the feminine ablative of one. <i>Liber</i> is masculine: <i>dē quō</i>."
          },
          clues: [
            { say: "“About” is <i>dē</i>.", eliminates: "Librum in quō scrībis amō." },
            { say: "<i>Liber</i> is masculine.", eliminates: "Librum dē quā scrībis amō." }
          ],
          why: "“About which” is <i>dē</i> with the ablative, and <i>liber</i> is masculine and one: <i>dē quō</i>. So <b>Librum dē quō scrībis amō.</b>" }
      ]
    },

    /* ============================ FILE 6 ============================ */
    {
      id: "c17-who", n: 6, title: "Who or Which?", notebook: "c17-qui",
      blurb: "Who for people, which for things, and Latin’s gender for both.",
      briefing: [
        { mood: "wave",
          say: "English says “who” of a person, “which” of a thing, “that” of either. The relative takes the gender of the antecedent, the word it points back to." },
        { mood: "point",
          say: "A thing can be masculine or feminine in Latin: <i>agrum quem amās</i>, <i>patriam quam laudāmus</i>. English says “which”; Latin says <i>quem</i>, <i>quam</i>." },
        { mood: "think", show: "recap",
          say: "Two old words come back: <i>quam</i> “how” before a describing word (chapter 16), <i>quod</i> “because” (chapter 11). Here they can be the relative." },
        { mood: "point", point: "notebook", chart: "c17-qui",
          say: "<i>Quae</i> has four cells, <i>quī</i> two: the chart of <i>quī, quae, quod</i> is in your <b>Notebook</b>." },
        { mood: "search",
          say: "Let’s go, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "quī, quae (who: a person, the subject)" },
          { k: "acc", text: "quem, quam (whom: a person, the object)" },
          { k: "acc", text: "liber quem, via quam, dōna quae (which: things)" },
          { k: "nom", text: "quae (the feminine subject form, of one or several)" },
          { k: "acc", text: "quae (the neuter subject or object form of several)" }
        ]
      },
      questions: [
        { id: "c17-who-1", type: "choice", shuffle: true, gap: true,
          prompt: "“We hear the old man <u>who</u> is reciting.”" + GAP_PROMPT,
          words: [v("Audīmus", "audiō", "we hear"), n("senem", "acc", "senex"), T(REL("quī", "nom", "who", "senem")), P(v("recitat", "recitō", "is reciting"), ".")],
          translation: "We hear the old man <b>who</b> is reciting.",
          options: forms(["quī", "quem", "quae", "quōs"]), answer: "quī",
          whyNot: {
            "quem": "<i>Quem</i> is the masculine object form of one, like <i>senem</i>. But here the old man recites: the subject.",
            "quae": "<i>Quae</i> is feminine (the subject form) or neuter plural (subject or object). <i>Senex</i> is masculine.",
            "quōs": "<i>Quōs</i> is the masculine object form of several. Here there is one old man, and he recites."
          },
          clues: [
            { say: "<i>Senex</i> is masculine.", eliminates: "quae" },
            { say: "One old man: not a form only for several.", eliminates: "quōs" }
          ],
          why: "“Who is reciting”: in its own clause the old man recites, the subject, and <i>senex</i> is masculine and one: <b>quī</b>. The case of <i>senem</i> does not carry over." },
        { id: "c17-who-2", type: "choice", shuffle: true, gap: true,
          prompt: "“We praise the work <u>which</u> you (pl.) love.”" + GAP_PROMPT,
          words: [n("Labōrem", "acc", "labor"), T(REL("quem", "acc", "which", "Labōrem")), v("amātis", "amō", "you (pl.) love"), P(v("laudāmus", "laudō", "we praise"), ".")],
          translation: "We praise the work <b>which</b> you (pl.) love.",
          options: forms(["quem", "quod", "quam", "quī"]), answer: "quem",
          whyNot: {
            "quod": "<i>Quod</i> is the neuter’s subject or object form of one, or “because”. <i>Labor</i>, the “which” here, is masculine.",
            "quam": "<i>Quam</i> is the feminine object form of one. <i>Labor</i> is masculine.",
            "quī": "<i>Quī</i> is the masculine subject form, of one or of several. The subject of <i>amātis</i> is “you (pl.)”."
          },
          clues: [
            { say: "English says “which” of a thing, but <i>labor</i> is masculine.", eliminates: "quod" },
            { say: "The subject of <i>amātis</i> is “you (pl.)”.", eliminates: "quī" }
          ],
          why: "“Which you (pl.) love”: the work is the object of <i>amātis</i>, and <i>labor</i> is masculine and one: <b>quem</b>. Latin gives the thing its gender." },
        { id: "c17-who-3", type: "choice", shuffle: true, gap: true,
          prompt: "“We love the peace <u>which</u> we have.”" + GAP_PROMPT,
          words: [n("Pācem", "acc", "pāx"), T(REL("quam", "acc", "which", "Pācem")), v("habēmus", "habeō", "we have"), P(v("amāmus", "amō", "we love"), ".")],
          translation: "We love the peace <b>which</b> we have.",
          options: forms(["quam", "quod", "quem", "quae"]), answer: "quam",
          whyNot: {
            "quod": "<i>Quod</i> is the neuter’s subject or object form of one, or “because”. <i>Pāx</i>, the “which” here, is feminine.",
            "quem": "<i>Quem</i> is the masculine object form of one. <i>Pāx</i> is feminine.",
            "quae": "<i>Quae</i> is feminine (the subject form) or neuter plural (subject or object). Here “we” have one peace."
          },
          clues: [
            { say: "English says “which” of a thing, but <i>pāx</i> is feminine.", eliminates: "quod" },
            { say: "The subject of <i>habēmus</i> is “we”.", eliminates: "quae" }
          ],
          why: "“Which we have”: the peace is the object of <i>habēmus</i>, and <i>pāx</i> is feminine and one: <b>quam</b>. English says “which”; Latin gives the gender." },
        { id: "c17-who-4", type: "choice", shuffle: true, gap: true,
          prompt: "“I love the songs <u>that</u> the old man recites.”" + GAP_PROMPT,
          words: [n("Carmina", "acc", "carmen"), T(REL("quae", "acc", "that", "Carmina")), n("senex", "nom", "senex"), v("recitat", "recitō", "recites"), P(v("amō", "amō", "I love"), ".")],
          translation: "I love the songs <b>that</b> the old man recites.",
          options: forms(["quae", "quōs", "quās", "quem"]), answer: "quae",
          whyNot: {
            "quōs": "<i>Quōs</i> is the masculine object form of several. <i>Carmen</i> is neuter.",
            "quās": "<i>Quās</i> is the feminine object form of several. <i>Carmen</i> is neuter.",
            "quem": "<i>Quem</i> is the masculine object form of one. <i>Carmina</i> are several, and neuter."
          },
          clues: [
            { say: "<i>Carmen</i> is neuter.", eliminates: "quōs" },
            { say: "Several songs: not a form only for one.", eliminates: "quem" }
          ],
          why: "“That” alone does not tell the form. <i>Carmina</i> are neuter and several, and the old man recites them, the object: <b>quae</b>." },
        { id: "c17-who-5", type: "choice", shuffle: true,
          prompt: "In which sentence is <i>quam</i> “whom”?",
          options: forms(["Mātrem quam amās videō.", "Quam fortis est soror tua!", "Urbem quam amās videō.", "Quam levis est hic libellus!"]), answer: "Mātrem quam amās videō.",
          whyNot: {
            "Quam fortis est soror tua!": "Here <i>quam</i> stands before a describing word, <i>fortis</i>: “how brave”.",
            "Urbem quam amās videō.": "<i>Quam</i> is the relative here too, but it points back to <i>urbem</i>, a thing: “which”.",
            "Quam levis est hic libellus!": "Here <i>quam</i> stands before a describing word, <i>levis</i>: “how light”."
          },
          clues: [
            { say: "<i>Quam</i> before a describing word is “how” here.", eliminates: "Quam fortis est soror tua!" },
            { say: "“Whom” is said of a person; a city is a thing.", eliminates: "Urbem quam amās videō." }
          ],
          why: "<i>Mātrem</i> is a person, feminine and one, right before <i>quam</i>, and <i>amās</i> lacks its object: “whom”, in <b>Mātrem quam amās videō.</b>" },
        { id: "c17-who-6", type: "choice", shuffle: true,
          prompt: "In which sentence is <i>quam</i> “how”?",
          options: forms(["Quam celer est frāter tuus!", "Sorōrem quam laudās videō.", "Virtūtem quam habēs laudō.", "Vidē uxōrem quam amat!"]), answer: "Quam celer est frāter tuus!",
          whyNot: {
            "Sorōrem quam laudās videō.": "<i>Quam</i> is the relative here, “whom”: a feminine noun, <i>sorōrem</i>, before it, and <i>laudās</i> lacks its object.",
            "Virtūtem quam habēs laudō.": "<i>Quam</i> is the relative here, “which”: <i>virtūs</i> is a feminine thing, and <i>habēs</i> lacks its object.",
            "Vidē uxōrem quam amat!": "<i>Quam</i> is the relative here, “whom”: <i>uxōrem</i> is feminine, and <i>amat</i> lacks its object."
          },
          clues: [
            { say: "A feminine noun right before <i>quam</i> can make it the relative.", eliminates: "Sorōrem quam laudās videō." },
            { say: "<i>Habēs</i> lacks its object: there <i>quam</i> is it.", eliminates: "Virtūtem quam habēs laudō." }
          ],
          why: "Here <i>quam</i> stands before a describing word, <i>celer</i>: “how”. <b>Quam celer est frāter tuus!</b> is “How swift your brother is!”" },
        { id: "c17-who-7", type: "choice", shuffle: true,
          prompt: "In which sentence is <i>quod</i> “which”?",
          options: forms(["Tempus quod venit exspectāmus.", "Frātrem laudō quod recitat.", "Senem iuvāmus quod nōs iuvat.", "Rēgem quod bonus est laudant."]), answer: "Tempus quod venit exspectāmus.",
          whyNot: {
            "Frātrem laudō quod recitat.": "Here <i>quod</i> is “because”: it follows the whole clause <i>Frātrem laudō</i>, and no neuter noun stands before it.",
            "Senem iuvāmus quod nōs iuvat.": "Here <i>quod</i> is “because”: <i>senex</i> is masculine, and <i>iuvat</i> has its object, <i>nōs</i>.",
            "Rēgem quod bonus est laudant.": "Here <i>quod</i> is “because”: <i>rēx</i> is masculine, so <i>quod</i> does not point back to it."
          },
          clues: [
            { say: "<i>Rēx</i> is masculine: there <i>quod</i> does not point back to it.", eliminates: "Rēgem quod bonus est laudant." },
            { say: "<i>Iuvat</i> has its object, <i>nōs</i>.", eliminates: "Senem iuvāmus quod nōs iuvat." }
          ],
          why: "<i>Tempus</i> is neuter and one, right before <i>quod</i>, so <i>quod</i> can be the subject of <i>venit</i>: “which”, in <b>Tempus quod venit exspectāmus.</b>" },
        { id: "c17-who-8", type: "choice", shuffle: true,
          prompt: "In which sentence is <i>quod</i> “because”?",
          options: forms(["Mātrem amāmus quod nōs docet.", "Amō carmen quod scrībis.", "Nōmen quod habēs amō.", "Verbum quod dīcis laudō."]), answer: "Mātrem amāmus quod nōs docet.",
          whyNot: {
            "Amō carmen quod scrībis.": "<i>Quod</i> is the relative here, “which”: a neuter noun, <i>carmen</i>, before it, and <i>scrībis</i> lacks its object.",
            "Nōmen quod habēs amō.": "<i>Quod</i> is the relative here, “which”: <i>nōmen</i> is neuter, and <i>habēs</i> lacks its object.",
            "Verbum quod dīcis laudō.": "<i>Quod</i> is the relative here, “which”: <i>verbum</i> is neuter, and <i>dīcis</i> lacks its object."
          },
          clues: [
            { say: "A neuter noun right before <i>quod</i> can make it the relative.", eliminates: "Nōmen quod habēs amō." },
            { say: "<i>Dīcis</i> lacks its object: there <i>quod</i> is it.", eliminates: "Verbum quod dīcis laudō." }
          ],
          why: "<i>Quod</i> follows the whole clause <i>Mātrem amāmus</i>, and <i>docet</i> has its object, <i>nōs</i>: “because”, in <b>Mātrem amāmus quod nōs docet.</b>" },
        { id: "c17-who-9", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Nōmina", "acc", "nōmen"), T(REL("quae", "nom", QUI_G, "Nōmina")), IN(), AFTER(n("libellō", "abl", "libellus"), "in"), v("sunt", "sum", "are"), P(v("amō", "amō", "I love"), ".")],
          translation: "I love the names <b>which</b> are in the little book.",
          options: cases(["nom", "acc", "gen", "abl"]), answer: "nom",
          whyNot: {
            acc: "<i>Quae</i> can be an object form, like <i>nōmina</i> here. But <i>sunt</i> takes no object: the names are its subject.",
            gen: "The genitive of several would be <i>quōrum</i>, “whose”.",
            abl: "The ablative of several would be <i>quibus</i>. Here the ablative after <i>in</i> is <i>libellō</i>."
          },
          clues: [
            { say: "<i>Sunt</i> takes no object.", eliminates: "acc" },
            { say: "The genitive of several would be <i>quōrum</i>.", eliminates: "gen" }
          ],
          why: "<i>Quae</i> points back to <i>nōmina</i>, neuter and several: the subject or object form. <i>Sunt</i> takes no object, so the subject: the <b>nominative</b>." },
        { id: "c17-who-10", type: "choice", shuffle: true,
          prompt: "Which form of <i>quī, quae, quod</i> is the feminine subject form of several?",
          options: forms(["quae", "quās", "quārum", "quī"]), answer: "quae",
          whyNot: {
            "quās": "<i>Quās</i> is the feminine object form of several.",
            "quārum": "<i>Quārum</i> is the feminine genitive of several, “whose”.",
            "quī": "<i>Quī</i> is the masculine subject form, of one or of several."
          },
          clues: [
            { say: "The feminine object form of several is <i>quās</i>.", eliminates: "quās" },
            { say: "<i>Quī</i> is masculine.", eliminates: "quī" }
          ],
          why: "The feminine subject form of several is <b>quae</b>, as of one. <i>Quae</i> is also the neuter subject or object form of several: four cells." },
        { id: "c17-who-11", type: "choice", shuffle: true, gap: true,
          prompt: "“We praise the brothers <u>who</u> sail.”" + GAP_PROMPT,
          words: [v("Laudāmus", "laudō", "we praise"), n("frātrēs", "acc", "frāter"), T(REL("quī", "nom", "who", "frātrēs")), P(v("nāvigant", "nāvigō", "sail"), ".")],
          translation: "We praise the brothers <b>who</b> sail.",
          options: forms(["quī", "quōs", "quem", "quae"]), answer: "quī",
          whyNot: {
            "quōs": "<i>Quōs</i> is the masculine object form of several, like <i>frātrēs</i> here. But the brothers sail: the subject.",
            "quem": "<i>Quem</i> is the masculine object form of one. Here there are several brothers, and they sail.",
            "quae": "<i>Quae</i> is feminine (the subject form) or neuter plural (subject or object). <i>Frāter</i> is masculine."
          },
          clues: [
            { say: "<i>Frāter</i> is masculine.", eliminates: "quae" },
            { say: "Several brothers: not a form only for one.", eliminates: "quem" }
          ],
          why: "“Who sail”: in its own clause the brothers sail, the subject; they are masculine and several: <b>quī</b>, the subject form of one or of several." },
        { id: "c17-who-12", type: "choice", shuffle: true,
          prompt: "What does the highlighted <i>quae</i> mean here?",
          words: [n("Sorōrem", "acc", "soror"), T(REL("quae", "nom", QUI_G, "Sorōrem")), v("nāvigat", "nāvigō", "is sailing"), P(v("exspectāmus", "exspectō", "we are waiting for"), ".")],
          translation: "We are waiting for the sister <b>who</b> is sailing.",
          options: english([["nom", "who"], ["acc", "whom"], ["gen", "whose"], ["dat", "to whom"]]), answer: "nom",
          whyNot: {
            acc: "<i>Sorōrem</i> is the object of <i>exspectāmus</i>, but its case does not carry over. “Whom” would be <i>quam</i>.",
            gen: "“Whose” would be <i>cuius</i>, the genitive.",
            dat: "“To whom” would be <i>cui</i>, the dative."
          },
          clues: [
            { say: "The case of <i>sorōrem</i> does not carry over: “whom” would be <i>quam</i>.", eliminates: "acc" },
            { say: "“Whose” would be <i>cuius</i>.", eliminates: "gen" }
          ],
          why: "<i>Quae</i> points back to <i>sorōrem</i>, feminine and one, and in its own clause the sister sails: the subject form. So it means <b>who</b>." },
        { id: "c17-who-13", type: "choice", shuffle: true,
          prompt: "What does the highlighted <i>quem</i> mean here?",
          words: [n("Frāter", "nom", "frāter"), T(REL("quem", "acc", QUI_G, "Frāter")), v("iuvās", "iuvō", "you (sg.) help"), P(v("venit", "veniō", "is coming"), ".")],
          translation: "The brother <b>whom</b> you (sg.) help is coming.",
          options: english([["acc", "whom"], ["nom", "who"], ["gen", "whose"], ["dat", "to whom"]]), answer: "acc",
          whyNot: {
            nom: "<i>Frāter</i> is the subject of <i>venit</i>, but its case does not carry over. “Who” would be <i>quī</i>.",
            gen: "“Whose” would be <i>cuius</i>, the genitive.",
            dat: "“To whom” would be <i>cui</i>, the dative."
          },
          clues: [
            { say: "The subject of <i>iuvās</i> is “you (sg.)”: not “who”.", eliminates: "nom" },
            { say: "“To whom” would be <i>cui</i>.", eliminates: "dat" }
          ],
          why: "<i>Quem</i> is the masculine object form of one: in its own clause you (sg.) help the brother. So it means <b>whom</b>." }
      ]
    },
    /* ============================ FILE 7 ============================ */
    {
      id: "c17-words", n: 7, title: "A Little Book, and New Words",
      blurb: "A little book, a light song, and the verbs that began it all.",
      briefing: [
        { mood: "wave",
          say: "New words: <i>libellus</i>, “little book”; <i>caecus</i>, “blind”; <i>levis</i>, “light”; <i>aut</i>, “or”; <i>cito</i>, “quickly”; <i>quoque</i>, “too”." },
        { mood: "point",
          say: "<i>Coepī</i>, “began”, has no present: for “begins” the Latin is <i>incipit</i>, from <i>incipiō</i>, “begin”." },
        { mood: "think", show: "recap",
          say: "Third parts like old ones: <i>admīsī</i> like <i>mīsī</i>, <i>neglēxī</i> like <i>intellēxī</i>, <i>incēpī</i> like <i>cēpī</i>, <i>cupīvī</i> like <i>audīvī</i>. <i>Dēlēvī</i> has no model before this chapter." },
        { mood: "point",
          say: "<i>Levis</i> goes like <i>fortis</i>: <i>levī</i>, <i>levium</i>. <i>Cupiō</i> is “desire”, <i>dēsīderō</i> “miss”: here each keeps its own English." },
        { mood: "search",
          say: "Let’s go, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "libellus (little book); caecus (blind); levis (light, like fortis)" },
          { k: "verb", text: "admīsī (I admitted); coepī (I began); cupīvī (I desired)" },
          { k: "verb", text: "dēsīderāvī (I missed); dēlēvī (I destroyed); incēpī (I began)" },
          { k: "verb", text: "nāvigāvī (I sailed); neglēxī (I neglected)" }
        ]
      },
      questions: [
        { id: "c17-words-1", type: "choice", shuffle: true,
          prompt: "Which word means “little book”?",
          options: forms(["libellus, libellī, m.", "liber, librī, m.", "littera, litterae, f.", "carmen, carminis, n."]), answer: "libellus, libellī, m.",
          whyNot: {
            "liber, librī, m.": "<i>Liber</i> is “book”. <i>Libellus</i> is its small one, “little book”.",
            "littera, litterae, f.": "<i>Littera</i> is a letter of the alphabet.",
            "carmen, carminis, n.": "<i>Carmen</i> is “song, poem”."
          },
          clues: [
            { say: "<i>Carmen</i> is a song or a poem.", eliminates: "carmen, carminis, n." },
            { say: "<i>Littera</i> is a letter of the alphabet.", eliminates: "littera, litterae, f." }
          ],
          why: "<b>Libellus</b> is <i>liber</i>’s small one: “little book”. <i>Liber</i> alone is “book”." },
        { id: "c17-words-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The citizens help the <u>blind</u> old man.”" + GAP_PROMPT,
          words: [n("Cīvēs", "nom", "cīvis"), n("senem", "acc", "senex"), T(AJ("caecum", "acc", "caecus", "senem")), P(v("iuvant", "iuvō", "help"), ".")],
          translation: "The citizens help the <b>blind</b> old man.",
          options: forms(["caecum", "doctum", "cārum", "beātum"]), answer: "caecum",
          whyNot: {
            "doctum": "<i>Doctum</i> is the same form of <i>doctus</i>, “learned”. The English says “blind”.",
            "cārum": "<i>Cārum</i> is “dear”. The English says “blind”.",
            "beātum": "<i>Beātum</i> is “happy”. The English says “blind”."
          },
          clues: [
            { say: "<i>Doctus</i> is “learned”.", eliminates: "doctum" },
            { say: "<i>Cārus</i> is “dear”.", eliminates: "cārum" }
          ],
          why: "“Blind” is <i>caecus</i>, which goes like <i>magnus</i>. It describes <i>senem</i>, masculine, one, the object: <b>caecum</b>." },
        { id: "c17-words-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The poet writes <u>light</u> songs.”" + GAP_PROMPT,
          words: [n("Poēta", "nom", "poēta"), n("carmina", "acc", "carmen"), T(AJ("levia", "acc", "levis", "carmina")), P(v("scrībit", "scrībō", "writes"), ".")],
          translation: "The poet writes <b>light</b> songs.",
          options: forms(["levia", "levēs", "leve", "brevia"]), answer: "levia",
          whyNot: {
            "levēs": "<i>Levēs</i> is the subject or object form of several, masculine or feminine. <i>Carmen</i> is neuter.",
            "leve": "<i>Leve</i> is the neuter’s subject or object form of one. Here there are several songs.",
            "brevia": "<i>Brevia</i> is the same form of <i>brevis</i>, “short”. The English says “light”."
          },
          clues: [
            { say: "<i>Carmen</i> is neuter.", eliminates: "levēs" },
            { say: "Several songs: not a form for one.", eliminates: "leve" }
          ],
          why: "“Light” is <i>levis</i>, “light, easy, slight”, which goes like <i>fortis</i>. Beside <i>carmina</i>, neuter and several, the object: <b>levia</b>, like <i>fortia</i>." },
        { id: "c17-words-4", type: "choice", shuffle: true,
          prompt: "Which words mean “either … or”?",
          options: forms(["aut … aut", "et … et", "neque … neque", "nōn sōlum … sed etiam"]), answer: "aut … aut",
          whyNot: {
            "et … et": "<i>Et … et</i> is “both … and”.",
            "neque … neque": "<i>Neque … neque</i> is “neither … nor”.",
            "nōn sōlum … sed etiam": "<i>Nōn sōlum … sed etiam</i> is “not only … but also”."
          },
          clues: [
            { say: "<i>Et … et</i> says “both … and”.", eliminates: "et … et" },
            { say: "<i>Neque</i> says “and not, nor”.", eliminates: "neque … neque" }
          ],
          why: "<b>Aut … aut</b> is “either … or”: one or the other. <i>Aut</i> alone is “or”." },
        { id: "c17-words-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The brother <u>or</u> the sister recites.”" + GAP_PROMPT,
          words: [n("Frāter", "nom", "frāter"), T(AUT()), n("soror", "nom", "soror"), P(v("recitat", "recitō", "recites"), ".")],
          translation: "The brother <b>or</b> the sister recites.",
          options: forms(["aut", "et", "neque", "sed"]), answer: "aut",
          whyNot: {
            "et": "<i>Et</i> is “and”: with it the two would recite together, <i>recitant</i>.",
            "neque": "<i>Neque</i> is “and not, nor”. The English says “or”.",
            "sed": "<i>Sed</i> is “but”. The English says “or”."
          },
          clues: [
            { say: "With <i>et</i> the two would recite together: <i>recitant</i>.", eliminates: "et" },
            { say: "<i>Sed</i> is “but”.", eliminates: "sed" }
          ],
          why: "“Or” is <b>aut</b>: one or the other recites, so <i>recitat</i> is of one." },
        { id: "c17-words-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The consuls come <u>quickly</u>.”" + GAP_PROMPT,
          words: [n("Cōnsulēs", "nom", "cōnsul"), T(CITO()), P(v("veniunt", "veniō", "come"), ".")],
          translation: "The consuls come <b>quickly</b>.",
          options: forms(["cito", "celer", "saepe", "quoque"]), answer: "cito",
          whyNot: {
            "celer": "<i>Celer</i> is “swift”, a describing word of one: it describes no word here.",
            "saepe": "<i>Saepe</i> is “often”. The English says “quickly”.",
            "quoque": "<i>Quoque</i> is “too”. The English says “quickly”."
          },
          clues: [
            { say: "<i>Saepe</i> is “often”.", eliminates: "saepe" },
            { say: "<i>Celer</i> describes a noun of one; the consuls are several.", eliminates: "celer" }
          ],
          why: "“Quickly” says how they come: <b>cito</b>. <i>Celer</i>, “swift”, describes a noun." },
        { id: "c17-words-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The mother sails <u>too</u>.”" + GAP_PROMPT,
          words: [n("Māter", "nom", "māter"), T(QUOQUE()), P(v("nāvigat", "nāvigō", "sails"), ".")],
          translation: "The mother sails <b>too</b>.",
          options: forms(["quoque", "saepe", "cito", "nunc"]), answer: "quoque",
          whyNot: {
            "saepe": "<i>Saepe</i> is “often”. The English says “too”.",
            "cito": "<i>Cito</i> is “quickly”: it says how. The English says “too”.",
            "nunc": "<i>Nunc</i> is “now”. The English says “too”."
          },
          clues: [
            { say: "<i>Cito</i> says how: “quickly”.", eliminates: "cito" },
            { say: "<i>Nunc</i> is “now”.", eliminates: "nunc" }
          ],
          why: "“Too” is <b>quoque</b>, “also, too”, here after <i>māter</i>, the word it stresses. <i>Etiam</i> is “even, also”." },
        { id: "c17-words-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The old man <u>admitted</u> the young man.”" + GAP_PROMPT,
          words: [n("Senex", "nom", "senex"), n("adulēscentem", "acc", "adulēscēns"), P(T(v("admīsit", "admittō", "admitted")), ".")],
          translation: "The old man <b>admitted</b> the young man.",
          options: forms(["admīsit", "mīsit", "āmīsit", "commīsit"]), answer: "admīsit",
          whyNot: {
            "mīsit": "<i>Mīsit</i> is “sent”, from <i>mittō</i>: the same <i>-mīsit</i> without <i>ad-</i>.",
            "āmīsit": "<i>Āmīsit</i> is “lost”, from <i>āmittō</i>.",
            "commīsit": "<i>Commīsit</i> is “entrusted”, from <i>committō</i>."
          },
          clues: [
            { say: "<i>Mittō</i> alone is “send”.", eliminates: "mīsit" },
            { say: "<i>Āmittō</i> is “lose”.", eliminates: "āmīsit" }
          ],
          why: "“Admitted”: <i>admittō</i>, “admit, let in”, makes its third part like <i>mittō</i>: <i>admīsī</i>. So the old man <b>admīsit</b>." },
        { id: "c17-words-9", type: "choice", shuffle: true,
          prompt: "Which word means “began”?",
          options: forms(["coepī, coepisse, coeptum", "capiō, capere, cēpī, captum", "cupiō, cupere, cupīvī, cupītum", "currō, currere, cucurrī, cursum"]), answer: "coepī, coepisse, coeptum",
          whyNot: {
            "capiō, capere, cēpī, captum": "<i>Capiō</i> is “take”; its third part, <i>cēpī</i>, looks alike.",
            "cupiō, cupere, cupīvī, cupītum": "<i>Cupiō</i> is “desire”: it starts alike.",
            "currō, currere, cucurrī, cursum": "<i>Currō</i> is “run”."
          },
          clues: [
            { say: "<i>Currō</i> is “run”.", eliminates: "currō, currere, cucurrī, cursum" },
            { say: "<i>Cupiō</i> is “desire”.", eliminates: "cupiō, cupere, cupīvī, cupītum" }
          ],
          why: "<b>Coepī</b> is “I began”: it has no present, so its entry starts with its third part. “Begins” is <i>incipit</i>." },
        { id: "c17-words-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The sister <u>begins</u> the work.”" + GAP_PROMPT,
          words: [n("Soror", "nom", "soror"), n("labōrem", "acc", "labor"), P(T(v("incipit", "incipiō", "begins")), ".")],
          translation: "The sister <b>begins</b> the work.",
          options: forms(["incipit", "coepit", "capit", "cupit"]), answer: "incipit",
          whyNot: {
            "coepit": "<i>Coepit</i> is “began”: <i>coepī</i> has no present, so “begins” is <i>incipit</i>.",
            "capit": "<i>Capit</i> is “takes”: <i>incipiō</i> goes like <i>capiō</i>.",
            "cupit": "<i>Cupit</i> is “desires”, an <i>-iō</i> verb like <i>capiō</i>."
          },
          clues: [
            { say: "<i>Coepit</i> is a perfect: “began”.", eliminates: "coepit" },
            { say: "<i>Capit</i> is “takes”.", eliminates: "capit" }
          ],
          why: "“Begins” is <i>incipiō</i>’s present, which goes like <i>capit</i>: <b>incipit</b>. <i>Coepī</i> has no present." },
        { id: "c17-words-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The father <u>began</u> a song.”" + GAP_PROMPT,
          words: [n("Pater", "nom", "pater"), n("carmen", "acc", "carmen"), P(T(v("incēpit", "incipiō", "began")), ".")],
          translation: "The father <b>began</b> a song.",
          options: forms(["incēpit", "cēpit", "fēcit", "iēcit"]), answer: "incēpit",
          whyNot: {
            "cēpit": "<i>Cēpit</i> is “took”, from <i>capiō</i>, <i>cēpī</i>. <i>Incipiō</i>’s third part is <i>incēpī</i>.",
            "fēcit": "<i>Fēcit</i> is “made”, from <i>faciō</i>, an <i>-iō</i> verb.",
            "iēcit": "<i>Iēcit</i> is “threw”, from <i>iaciō</i>, an <i>-iō</i> verb."
          },
          clues: [
            { say: "<i>Faciō</i> is “make”.", eliminates: "fēcit" },
            { say: "<i>Iaciō</i> is “throw”.", eliminates: "iēcit" }
          ],
          why: "“Began”: <i>incipiō</i>’s third part is <i>incēpī</i>, like <i>cēpī</i> with <i>in-</i>: <b>incēpit</b>." },
        { id: "c17-words-12", type: "choice", shuffle: true, gap: true,
          prompt: "“The wife <u>wishes</u> to sail.”" + GAP_PROMPT,
          words: [n("Uxor", "nom", "uxor"), v("nāvigāre", "nāvigō", "to sail", { tag: "infinitive" }), P(T(v("cupit", "cupiō", "wishes")), ".")],
          translation: "The wife <b>wishes</b> to sail.",
          options: forms(["cupit", "capit", "incipit", "audet"]), answer: "cupit",
          whyNot: {
            "capit": "<i>Capit</i> is “takes”: one letter away, an <i>-iō</i> verb like <i>cupiō</i>.",
            "incipit": "<i>Incipit</i> is “begins”: “begins to sail”. The English says “wishes”.",
            "audet": "<i>Audet</i> is “dares”: “dares to sail”. The English says “wishes”."
          },
          clues: [
            { say: "<i>Capit</i> is “takes”.", eliminates: "capit" },
            { say: "<i>Audet</i> is “dares”.", eliminates: "audet" }
          ],
          why: "<i>Cupiō</i> is “desire”, and before an infinitive it says “wishes to”: “wishes to sail”, <b>cupit</b>." },
        { id: "c17-words-13", type: "choice", shuffle: true, gap: true,
          prompt: "“The old man <u>misses</u> his brother.”" + GAP_PROMPT,
          words: [n("Senex", "nom", "senex"), n("frātrem", "acc", "frāter"), P(T(v("dēsīderat", "dēsīderō", "misses")), ".")],
          translation: "The old man <b>misses</b> his brother.",
          options: forms(["dēsīderat", "exspectat", "vocat", "neglegit"]), answer: "dēsīderat",
          whyNot: {
            "exspectat": "<i>Exspectat</i> is “waits for”. The English says “misses”.",
            "vocat": "<i>Vocat</i> is “calls”. The English says “misses”.",
            "neglegit": "<i>Neglegit</i> is “neglects”. The English says “misses”."
          },
          clues: [
            { say: "<i>Vocat</i> is “calls”.", eliminates: "vocat" },
            { say: "<i>Neglegit</i> is “neglects”.", eliminates: "neglegit" }
          ],
          why: "“Misses” is <i>dēsīderō</i>, “miss”: <b>dēsīderat</b>. Here it keeps that English; “desire” is <i>cupiō</i>’s." },
        { id: "c17-words-14", type: "choice", shuffle: true, gap: true,
          prompt: "“The consul <u>destroyed</u> the letter.”" + GAP_PROMPT,
          words: [n("Cōnsul", "nom", "cōnsul"), n("litterās", "acc", "litterae"), P(T(v("dēlēvit", "dēleō", "destroyed")), ".")],
          translation: "The consul <b>destroyed</b> the letter.",
          options: forms(["dēlēvit", "monuit", "dēbuit", "mānsit"]), answer: "dēlēvit",
          whyNot: {
            "monuit": "<i>Monuit</i> is “warned”. <i>Dēleō</i> goes like <i>moneō</i> in the present, but its third part is <i>dēlēvī</i>.",
            "dēbuit": "<i>Dēbuit</i> is “owed”: the same <i>dē-</i> at the start.",
            "mānsit": "<i>Mānsit</i> is “remained”, from <i>maneō</i>, <i>mānsī</i>."
          },
          clues: [
            { say: "<i>Dēbeō</i> is “owe”.", eliminates: "dēbuit" },
            { say: "<i>Maneō</i> is “remain”.", eliminates: "mānsit" }
          ],
          why: "“Destroyed” is <b>dēlēvit</b>, from <i>dēlēvī</i>, a third part with no model before this chapter. Of words on a tablet, <i>dēleō</i> is “erase, wipe out”." },
        { id: "c17-words-15", type: "choice", shuffle: true, gap: true,
          prompt: "“The young man <u>neglected</u> his duty.”" + GAP_PROMPT,
          words: [n("Adulēscēns", "nom", "adulēscēns"), n("officium", "acc", "officium"), P(T(v("neglēxit", "neglegō", "neglected")), ".")],
          translation: "The young man <b>neglected</b> his duty.",
          options: forms(["neglēxit", "intellēxit", "dīlēxit", "rēxit"]), answer: "neglēxit",
          whyNot: {
            "intellēxit": "<i>Intellēxit</i> is “understood”, from <i>intellegō</i>: the same <i>-lēxit</i>.",
            "dīlēxit": "<i>Dīlēxit</i> is “esteemed”, from <i>dīligō</i>: the same <i>-lēxit</i>.",
            "rēxit": "<i>Rēxit</i> is “ruled”, from <i>regō</i>: its third part, <i>rēxī</i>, ends alike."
          },
          clues: [
            { say: "<i>Intellegō</i> is “understand”.", eliminates: "intellēxit" },
            { say: "<i>Regō</i> is “rule”.", eliminates: "rēxit" }
          ],
          why: "“Neglected”: <i>neglegō</i>, “neglect, disregard”, has the third part <i>neglēxī</i>, like <i>intellēxī</i>: <b>neglēxit</b>." },
        { id: "c17-words-16", type: "choice", shuffle: true,
          prompt: "Which word means “sail”?",
          options: forms(["nāvigō", "neglegō", "errō", "vītō"]), answer: "nāvigō",
          whyNot: {
            "neglegō": "<i>Neglegō</i> is “neglect”: it starts with the same letter.",
            "errō": "<i>Errō</i> is “wander”.",
            "vītō": "<i>Vītō</i> is “avoid”."
          },
          clues: [
            { say: "<i>Errō</i> is “wander”.", eliminates: "errō" },
            { say: "<i>Vītō</i> is “avoid”.", eliminates: "vītō" }
          ],
          why: "<b>Nāvigō</b> is “sail, navigate”, a verb like <i>amō</i>: <i>nāvigāvī</i>, “I sailed”." },
        { id: "c17-words-17", type: "choice", shuffle: true,
          prompt: "<i>Admittō, admittere</i>: which is its third part, “I admitted”?",
          options: forms(["admīsī", "mīsī", "āmīsī", "commīsī"]), answer: "admīsī",
          whyNot: {
            "mīsī": "<i>Mīsī</i> is “I sent”, from <i>mittō</i>. It has the same root, but no <i>ad-</i> in front.",
            "āmīsī": "<i>Āmīsī</i> is “I lost”, from <i>āmittō</i>: <i>ā-</i> in front, not <i>ad-</i>.",
            "commīsī": "<i>Commīsī</i> is “I entrusted”, from <i>committō</i>: <i>com-</i> in front, not <i>ad-</i>."
          },
          clues: [
            { say: "<i>Commīsī</i> is “I entrusted”.", eliminates: "commīsī" },
            { say: "<i>Āmīsī</i> is “I lost”.", eliminates: "āmīsī" }
          ],
          why: "<i>Admittō</i> goes like <i>mittō, mīsī</i>, with <i>ad-</i> in front: <b>admīsī</b>, “I admitted”." },
        { id: "c17-words-18", type: "choice", shuffle: true,
          prompt: "<i>Cupiō, cupere</i>: which is its third part, “I desired”?",
          options: forms(["cupīvī", "cēpī", "audīvī", "incēpī"]), answer: "cupīvī",
          whyNot: {
            "cēpī": "<i>Cēpī</i> is “I took”, from <i>capiō</i>. <i>Cupiō</i> looks like <i>capiō</i>, but its third part is not like <i>cēpī</i>.",
            "audīvī": "<i>Audīvī</i> is “I heard”, from <i>audiō</i>: the same <b>-īvī</b>, but on another stem.",
            "incēpī": "<i>Incēpī</i> is “I began”, from <i>incipiō</i>, another verb like <i>capiō</i>."
          },
          clues: [
            { say: "<i>Incēpī</i> is “I began”.", eliminates: "incēpī" },
            { say: "<i>Audīvī</i> is “I heard”.", eliminates: "audīvī" }
          ],
          why: "<i>Cupiō</i> goes like <i>capiō</i> in the present, but its third part has the <b>-īvī</b> of <i>audīvī</i>: <b>cupīvī</b>, “I desired”." },
        { id: "c17-words-19", type: "choice", shuffle: true,
          prompt: "<i>Dēleō, dēlēre</i>: which is its third part, “I destroyed”?",
          options: forms(["dēlēvī", "monuī", "dēbuī", "mānsī"]), answer: "dēlēvī",
          whyNot: {
            "monuī": "<i>Monuī</i> is “I warned”, from <i>moneō</i>. <i>Dēleō</i> has the <b>-ēre</b> of <i>monēre</i>, but not the <b>-uī</b> of <i>monuī</i>.",
            "dēbuī": "<i>Dēbuī</i> is “I owed”, from <i>dēbeō</i>: it starts with <i>dē-</i> too.",
            "mānsī": "<i>Mānsī</i> is “I remained”, from <i>maneō</i>, another verb with <b>-ēre</b>."
          },
          clues: [
            { say: "<i>Mānsī</i> is “I remained”.", eliminates: "mānsī" },
            { say: "<i>Dēbuī</i> is “I owed”.", eliminates: "dēbuī" }
          ],
          why: "<i>Dēleō</i> goes like <i>moneō</i> in the present, but its stem <i>dēlē-</i> keeps its <b>ē</b> and adds <b>-vī</b>: <b>dēlēvī</b>, “I destroyed”." },
        { id: "c17-words-20", type: "choice", shuffle: true,
          prompt: "<i>Incipiō, incipere</i>: which is its third part, “I began”?",
          options: forms(["incēpī", "cēpī", "fēcī", "iēcī"]), answer: "incēpī",
          whyNot: {
            "cēpī": "<i>Cēpī</i> is “I took”, from <i>capiō</i>: it has no <i>in-</i> in front.",
            "fēcī": "<i>Fēcī</i> is “I made”, from <i>faciō</i>: the same pattern on another stem.",
            "iēcī": "<i>Iēcī</i> is “I threw”, from <i>iaciō</i>, another verb like <i>capiō</i>."
          },
          clues: [
            { say: "<i>Fēcī</i> is “I made”.", eliminates: "fēcī" },
            { say: "<i>Iēcī</i> is “I threw”.", eliminates: "iēcī" }
          ],
          why: "<i>Incipiō</i> is built on <i>capiō</i>, and its third part is <i>cēpī</i> with <i>in-</i> in front: <b>incēpī</b>, “I began”." },
        { id: "c17-words-21", type: "choice", shuffle: true,
          prompt: "<i>Neglegō, neglegere</i>: which is its third part, “I neglected”?",
          options: forms(["neglēxī", "intellēxī", "dīlēxī", "rēxī"]), answer: "neglēxī",
          whyNot: {
            "intellēxī": "<i>Intellēxī</i> is “I understood”, from <i>intellegō</i>: the same pattern on another stem.",
            "dīlēxī": "<i>Dīlēxī</i> is “I esteemed”, from <i>dīligō</i>: the same <b>-lēxī</b>, but <i>dī-</i> in front, not <i>neg-</i>.",
            "rēxī": "<i>Rēxī</i> is “I ruled”, from <i>regō</i>. It ends alike, but has no <i>negl-</i> in front."
          },
          clues: [
            { say: "<i>Rēxī</i> is “I ruled”.", eliminates: "rēxī" },
            { say: "<i>Intellēxī</i> is “I understood”.", eliminates: "intellēxī" }
          ],
          why: "<i>Neglegō</i> goes like <i>intellegō, intellēxī</i>, with the same <b>-lēxī</b> at the end: <b>neglēxī</b>, “I neglected”." }
      ]
    },
    /* ============================ FILE 8 ============================ */
    {
      id: "c17-final", n: 8, title: "Final Files: Chapter 17", notebook: "c17-qui",
      blurb: "Everything of chapter 17 in one file.",
      briefing: [
        { mood: "wave",
          say: "The last file of chapter 17. Three things to keep in mind." },
        { mood: "point", point: "notebook", chart: "c17-qui",
          say: "Find the antecedent, the word the relative points back to: it gives its gender and number. The chart of <i>quī, quae, quod</i> is in your <b>Notebook</b>." },
        { mood: "think", show: "recap",
          say: "Its own clause gives the relative its case: <i>Patrem quī venit vidēmus</i>, “We see the father who is coming.”" },
        { mood: "point",
          say: "<i>Quam</i> can be “how” or the relative, <i>quod</i> “because” or the relative: the words around them tell which." },
        { mood: "search",
          say: "Let’s go, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "quī, quae, quod (one); quī, quae, quae (several)" },
          { k: "gen", text: "cuius (one); quōrum, quārum, quōrum (several)" },
          { k: "dat", text: "cui (one); quibus (several)" },
          { k: "acc", text: "quem, quam, quod (one); quōs, quās, quae (several)" },
          { k: "abl", text: "quō, quā, quō (one); quibus (several)" }
        ]
      },
      questions: [
        { id: "c17-fin-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The brothers <u>whom</u> I praise began to sail.”" + GAP_PROMPT,
          words: [n("Frātrēs", "nom", "frāter"), T(REL("quōs", "acc", "whom", "Frātrēs")), v("laudō", "laudō", "I praise"), v("nāvigāre", "nāvigō", "to sail", { tag: "infinitive" }), P(v("coepērunt", "coepī", "began"), ".")],
          translation: "The brothers <b>whom</b> I praise began to sail.",
          options: forms(["quōs", "quī", "quem", "quās"]), answer: "quōs",
          whyNot: {
            "quī": "<i>Quī</i> is the masculine subject form, of one or of several, like <i>frātrēs</i> here. The subject of <i>laudō</i> is “I”.",
            "quem": "<i>Quem</i> is the masculine object form of one. Here there are several brothers.",
            "quās": "<i>Quās</i> is the feminine object form of several. <i>Frāter</i> is masculine."
          },
          clues: [
            { say: "<i>Frāter</i> is masculine.", eliminates: "quās" },
            { say: "Several brothers: not a form for one.", eliminates: "quem" }
          ],
          why: "“Whom I praise”: in its own clause the brothers are praised, the object, masculine and several: <b>quōs</b>. The case of <i>frātrēs</i> does not carry over." },
        { id: "c17-fin-2", type: "choice", shuffle: true, gap: true,
          prompt: "“I see the mother <u>whose</u> songs you (sg.) love.”" + GAP_PROMPT,
          words: [n("Mātrem", "acc", "māter"), T(REL("cuius", "gen", "whose", "Mātrem")), n("carmina", "acc", "carmen"), v("amās", "amō", "you (sg.) love"), P(v("videō", "videō", "I see"), ".")],
          translation: "I see the mother <b>whose</b> songs you (sg.) love.",
          options: forms(["cuius", "quam", "quārum", "cui"]), answer: "cuius",
          whyNot: {
            "quam": "<i>Quam</i> is the feminine object form of one, like <i>mātrem</i>. But here the songs are the mother’s: “whose”.",
            "quārum": "<i>Quārum</i> is the feminine genitive of several. Here there is one mother.",
            "cui": "<i>Cui</i> is the dative of one, every gender, “to whom”. The English says “whose”."
          },
          clues: [
            { say: "One mother: not a form for several.", eliminates: "quārum" },
            { say: "“To whom” would be <i>cui</i>.", eliminates: "cui" }
          ],
          why: "“Whose songs”: the songs are the mother’s, the genitive of one: <b>cuius</b>, for every gender. The case of <i>mātrem</i> does not carry over." },
        { id: "c17-fin-3", type: "choice", shuffle: true, gap: true,
          prompt: "“I praise the custom <u>which</u> you (pl.) have.”" + GAP_PROMPT,
          words: [n("Mōrem", "acc", "mōs"), T(REL("quem", "acc", "which", "Mōrem")), v("habētis", "habeō", "you (pl.) have"), P(v("laudō", "laudō", "I praise"), ".")],
          translation: "I praise the custom <b>which</b> you (pl.) have.",
          options: forms(["quem", "quod", "quam", "quōs"]), answer: "quem",
          whyNot: {
            "quod": "<i>Quod</i> is the neuter’s subject or object form of one, or “because”. <i>Mōs</i>, the “which” here, is masculine.",
            "quam": "<i>Quam</i> is the feminine object form of one. <i>Mōs</i> is masculine.",
            "quōs": "<i>Quōs</i> is the masculine object form of several. Here there is one custom."
          },
          clues: [
            { say: "English says “which” of a thing, but <i>mōs</i> is masculine.", eliminates: "quod" },
            { say: "One custom: not a form for several.", eliminates: "quōs" }
          ],
          why: "“Which you (pl.) have”: the custom is the object of <i>habētis</i>, and <i>mōs</i> is masculine and one: <b>quem</b>, though English says “which”." },
        { id: "c17-fin-4", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Frātrī", "dat", "frāter"), T(REL("quem", "acc", QUI_G, "Frātrī")), v("exspectāmus", "exspectō", "we expect"), n("rosās", "acc", "rosa"), P(v("mittō", "mittō", "I send"), ".")],
          translation: "I send roses to the brother <b>whom</b> we expect.",
          options: cases(["acc", "dat", "nom", "gen"]), answer: "acc",
          whyNot: {
            dat: "<i>Frātrī</i> is the dative, “to the brother”, but its case does not carry over. The dative is <i>cui</i>.",
            nom: "The subject form would be <i>quī</i>, and the subject of <i>exspectāmus</i> is “we”.",
            gen: "The genitive would be <i>cuius</i>, “whose”."
          },
          clues: [
            { say: "The subject of <i>exspectāmus</i> is “we”: the relative is its object.", eliminates: "nom" },
            { say: "The case of <i>frātrī</i> does not carry over: the dative is <i>cui</i>.", eliminates: "dat" }
          ],
          why: "<i>Exspectāmus</i> has its subject, “we”, and the relative is its object: the <b>accusative</b>, <i>quem</i>. <i>Frātrī</i> is “to the brother”, with <i>mittō</i>." },
        { id: "c17-fin-5", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Senex", "nom", "senex"), n("carmina", "acc", "carmen"), T(REL("quae", "acc", QUI_G, "carmina")), v("scrībit", "scrībō", "he / she / it writes"), P(v("recitat", "recitō", "recites"), ".")],
          translation: "The old man recites the songs <b>which</b> he writes.",
          options: cases(["acc", "nom", "gen", "abl"]), answer: "acc",
          whyNot: {
            nom: "<i>Quae</i> is a subject form too, but here it points back to <i>carmina</i>, several, and <i>scrībit</i> is of one.",
            gen: "The genitive of several would be <i>quōrum</i>, “whose”.",
            abl: "The ablative of several would be <i>quibus</i>."
          },
          clues: [
            { say: "<i>Scrībit</i> is of one; here <i>quae</i> is of several, like <i>carmina</i>.", eliminates: "nom" },
            { say: "The genitive of several would be <i>quōrum</i>.", eliminates: "gen" }
          ],
          why: "<i>Quae</i> points back to <i>carmina</i>, neuter and several. <i>Scrībit</i> is of one, so its subject is the old man, and <i>quae</i> its object: the <b>accusative</b>." },
        { id: "c17-fin-6", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [v("Amō", "amō", "I love"), n("cīvēs", "acc", "cīvis"), SINE(), T(REL("quibus", "abl", QUI_G, "cīvēs")), n("nihil", "acc", "nihil"), P(v("agō", "agō", "I do"), ".")],
          translation: "I love the citizens without <b>whom</b> I do nothing.",
          options: cases(["abl", "dat", "acc", "gen"]), answer: "abl",
          whyNot: {
            dat: "<i>Quibus</i> is the dative or ablative of several: the same spelling. Here <i>sine</i> takes the ablative.",
            acc: "<i>Cīvēs</i> is the object of <i>amō</i>, but its case does not carry over. The object form would be <i>quōs</i> or <i>quās</i>.",
            gen: "The genitive of several would be <i>quōrum</i> or <i>quārum</i>."
          },
          clues: [
            { say: "The case of <i>cīvēs</i> does not carry over.", eliminates: "acc" },
            { say: "The genitive of several would be <i>quōrum</i> or <i>quārum</i>.", eliminates: "gen" }
          ],
          why: "<i>Quibus</i> is the dative or ablative of several. Here it stands after <i>sine</i>, which takes the ablative: the <b>ablative</b>." },
        { id: "c17-fin-7", type: "choice", shuffle: true,
          prompt: BACK("quam"),
          words: [n("Sorōrēs", "nom", "soror"), n("urbem", "acc", "urbs"), T(REL("quam", "acc", QUI_G, "urbem")), n("rēx", "nom", "rēx"), v("regit", "regō", "rules"), P(v("amant", "amō", "love"), ".")],
          translation: "The sisters love the city <b>which</b> the king rules.",
          options: forms(["urbem", "Sorōrēs", "rēx"]), answer: "urbem",
          whyNot: {
            "Sorōrēs": "<i>Sorōrēs</i> are several. <i>Quam</i> is of one; <i>quās</i> would point back to them.",
            "rēx": "<i>Rēx</i> is masculine: <i>quem</i> would point back to it. Here the king is the subject of <i>regit</i>."
          },
          clues: [
            { say: "<i>Quam</i> is of one.", eliminates: "Sorōrēs" },
            { say: "Match the gender and the number of <i>quam</i>." }
          ],
          why: "<i>Quam</i> is feminine and one. The one noun here that is feminine and one is <b>urbem</b>, right before it: the city which the king rules." },
        { id: "c17-fin-8", type: "choice", shuffle: true,
          prompt: "In which sentence is <i>quam</i> “which”?",
          options: forms(["Artem quam docēs amāmus.", "Sorōrem quam iuvās laudō.", "Quam dulcis est pāx!", "Quam ācer est cōnsul!"]), answer: "Artem quam docēs amāmus.",
          whyNot: {
            "Sorōrem quam iuvās laudō.": "<i>Quam</i> is the relative here, but it points back to a person, <i>sorōrem</i>: “whom”.",
            "Quam dulcis est pāx!": "Here <i>quam</i> stands before a describing word, <i>dulcis</i>: “how sweet”.",
            "Quam ācer est cōnsul!": "Here <i>quam</i> stands before a describing word, <i>ācer</i>: “how keen”."
          },
          clues: [
            { say: "<i>Quam</i> before a describing word is “how” here.", eliminates: "Quam dulcis est pāx!" },
            { say: "“Which” is said of a thing; a sister is a person.", eliminates: "Sorōrem quam iuvās laudō." }
          ],
          why: "<i>Ars</i> is a feminine thing, right before <i>quam</i>, and <i>docēs</i> lacks its object: “which”, in <b>Artem quam docēs amāmus.</b>" },
        { id: "c17-fin-9", type: "choice", shuffle: true,
          prompt: "In which sentence is the relative right?",
          options: forms(["Sorōrēs quās laudās veniunt.", "Sorōrēs quam laudās veniunt.", "Sorōrēs quōs laudās veniunt.", "Sorōrēs quae laudās veniunt."]), answer: "Sorōrēs quās laudās veniunt.",
          whyNot: {
            "Sorōrēs quam laudās veniunt.": "<i>Quam</i> is the feminine object form of one. Here there are several sisters.",
            "Sorōrēs quōs laudās veniunt.": "<i>Quōs</i> is the masculine object form of several. <i>Soror</i> is feminine.",
            "Sorōrēs quae laudās veniunt.": "<i>Quae</i> is feminine (the subject form) or neuter plural (subject or object). Feminine, but the object here."
          },
          clues: [
            { say: "<i>Soror</i> is feminine.", eliminates: "Sorōrēs quōs laudās veniunt." },
            { say: "Several sisters: not a form for one.", eliminates: "Sorōrēs quam laudās veniunt." }
          ],
          why: "<i>Sorōrēs</i> are feminine and several, and in its own clause you (sg.) praise them: the object form, <i>quās</i>. So <b>Sorōrēs quās laudās veniunt.</b>" },
        { id: "c17-fin-10", type: "choice", shuffle: true,
          prompt: "What does the highlighted <i>quem</i> mean here?",
          words: [n("Senex", "nom", "senex"), T(REL("quem", "acc", QUI_G, "Senex")), v("vidēs", "videō", "you (sg.) see"), P(v("recitat", "recitō", "recites"), ".")],
          translation: "The old man <b>whom</b> you (sg.) see recites.",
          options: english([["acc", "whom"], ["nom", "who"], ["gen", "whose"], ["dat", "to whom"]]), answer: "acc",
          whyNot: {
            nom: "<i>Senex</i> is the subject of <i>recitat</i>, but its case does not carry over. “Who” would be <i>quī</i>.",
            gen: "“Whose” would be <i>cuius</i>, the genitive.",
            dat: "“To whom” would be <i>cui</i>, the dative."
          },
          clues: [
            { say: "The subject of <i>vidēs</i> is “you (sg.)”: not “who”.", eliminates: "nom" },
            { say: "“Whose” would be <i>cuius</i>.", eliminates: "gen" }
          ],
          why: "<i>Quem</i> is the masculine object form of one: in its own clause you (sg.) see the old man. So it means <b>whom</b>." },
        { id: "c17-fin-11", type: "choice", shuffle: true,
          prompt: "What does the highlighted <i>cui</i> mean here?",
          words: [n("Patrem", "acc", "pater"), T(REL("cui", "dat", QUI_G, "Patrem")), n("litterās", "acc", "litterae"), v("mittō", "mittō", "I send"), P(v("exspectō", "exspectō", "I expect"), ".")],
          translation: "I expect the father <b>to whom</b> I send a letter.",
          options: english([["dat", "to whom"], ["acc", "whom"], ["nom", "who"], ["gen", "whose"]]), answer: "dat",
          whyNot: {
            acc: "<i>Patrem</i> is the object of <i>exspectō</i>, but its case does not carry over. “Whom” would be <i>quem</i>.",
            nom: "“Who” would be <i>quī</i>, the subject form. The subject of <i>mittō</i> is “I”.",
            gen: "“Whose” would be <i>cuius</i>, the genitive."
          },
          clues: [
            { say: "The object of <i>mittō</i> is <i>litterās</i>.", eliminates: "acc" },
            { say: "The subject of <i>mittō</i> is “I”: not “who”.", eliminates: "nom" }
          ],
          why: "<i>Cui</i> is the dative of one: in its own clause the father receives the letter. So it means <b>to whom</b>." },
        { id: "c17-fin-12", type: "choice", shuffle: true,
          prompt: "Which form of <i>quī, quae, quod</i> is the neuter subject form of one?",
          options: forms(["quod", "quid", "quae", "quī"]), answer: "quod",
          whyNot: {
            "quid": "<i>Quid</i> is “what”, a question word: not a form of <i>quī, quae, quod</i>.",
            "quae": "<i>Quae</i> is feminine (the subject form) or neuter plural (subject or object). Not the neuter of one.",
            "quī": "<i>Quī</i> is the masculine subject form, of one or of several."
          },
          clues: [
            { say: "<i>Quid</i> is “what”, a question word.", eliminates: "quid" },
            { say: "<i>Quī</i> is masculine.", eliminates: "quī" }
          ],
          why: "The neuter subject form of one is <b>quod</b>, the same as its object form. Of several it is <i>quae</i>." },
        { id: "c17-fin-13", type: "choice", shuffle: true,
          prompt: "Which form of <i>quī, quae, quod</i> is the masculine ablative of one?",
          options: forms(["quō", "quā", "quem", "quibus"]), answer: "quō",
          whyNot: {
            "quā": "<i>Quā</i> is the feminine ablative of one.",
            "quem": "<i>Quem</i> is the masculine object form of one.",
            "quibus": "<i>Quibus</i> is the dative or ablative of several, every gender."
          },
          clues: [
            { say: "<i>Quā</i> is feminine.", eliminates: "quā" },
            { say: "Of one: not a form for several.", eliminates: "quibus" }
          ],
          why: "The ablative of one is <b>quō</b> for the masculine and the neuter, <i>quā</i> for the feminine." },
        { id: "c17-fin-14", type: "choice", shuffle: true, gap: true,
          prompt: "“Either the father or the mother <u>recites</u> a song.”" + GAP_PROMPT,
          words: [AUT(true, "either"), n("pater", "nom", "pater"), AUT(false, "or"), n("māter", "nom", "māter"), n("carmen", "acc", "carmen"), P(T(v("recitat", "recitō", "recites")), ".")],
          translation: "Either the father or the mother <b>recites</b> a song.",
          options: forms(["recitat", "scrībit", "audit", "laudat"]), answer: "recitat",
          whyNot: {
            "scrībit": "<i>Scrībit</i> is “writes”. The English says “recites”.",
            "audit": "<i>Audit</i> is “hears”. The English says “recites”.",
            "laudat": "<i>Laudat</i> is “praises”. The English says “recites”."
          },
          clues: [
            { say: "<i>Scrībō</i> is “write”.", eliminates: "scrībit" },
            { say: "<i>Audiō</i> is “hear”.", eliminates: "audit" }
          ],
          why: "“Recites” is <i>recitō</i>, “read aloud, recite”: <b>recitat</b>. With <i>aut … aut</i> one of the two recites, so the verb is of one." },
        { id: "c17-fin-15", type: "choice", shuffle: true,
          prompt: "What does the highlighted <i>quae</i> mean here?",
          words: [n("Mātrēs", "acc", "māter"), T(REL("quae", "nom", QUI_G, "Mātrēs")), v("recitant", "recitō", "recite"), P(v("audīmus", "audiō", "we hear"), ".")],
          translation: "We hear the mothers <b>who</b> recite.",
          options: english([["nom", "who"], ["acc", "whom"], ["gen", "whose"], ["dat", "to whom"]]), answer: "nom",
          whyNot: {
            acc: "<i>Mātrēs</i> is the object of <i>audīmus</i>, but its case does not carry over. “Whom” would be <i>quās</i>.",
            gen: "“Whose” would be <i>quārum</i>, the genitive of several.",
            dat: "“To whom” would be <i>quibus</i>, the dative of several."
          },
          clues: [
            { say: "The case of <i>mātrēs</i> does not carry over: “whom” would be <i>quās</i>.", eliminates: "acc" },
            { say: "“Whose” would be <i>quārum</i>.", eliminates: "gen" }
          ],
          why: "<i>Quae</i> points back to <i>mātrēs</i>, feminine and several, and in its own clause the mothers recite: the subject form. So it means <b>who</b>." },
        { id: "c17-fin-16", type: "choice", shuffle: true,
          prompt: "<i>Dēsīderō, dēsīderāre</i>: which is its third part, “I missed”?",
          options: forms(["dēsīderāvī", "dēmōnstrāvī", "dēlēvī", "exspectāvī"]), answer: "dēsīderāvī",
          whyNot: {
            "dēmōnstrāvī": "<i>Dēmōnstrāvī</i> is “I showed”, from <i>dēmōnstrō</i>: <i>dē-</i> and <b>-āvī</b>, but another verb.",
            "dēlēvī": "<i>Dēlēvī</i> is “I destroyed”, from <i>dēleō</i>: it starts with <i>dē-</i> too.",
            "exspectāvī": "<i>Exspectāvī</i> is “I expected”, from <i>exspectō</i>: the right <b>-āvī</b>, but on another stem."
          },
          clues: [
            { say: "<i>Dēlēvī</i> is “I destroyed”.", eliminates: "dēlēvī" },
            { say: "<i>Exspectāvī</i> is “I expected”.", eliminates: "exspectāvī" }
          ],
          why: "Read the second part: <i>dēsīderāre</i>, with <b>-āre</b>. Almost every verb of the first family has <b>-āvī</b>: <b>dēsīderāvī</b>, “I missed”." },
        { id: "c17-fin-17", type: "choice", shuffle: true,
          prompt: "<i>Nāvigō, nāvigāre</i>: which is its third part, “I sailed”?",
          options: forms(["nāvigāvī", "neglēxī", "errāvī", "vītāvī"]), answer: "nāvigāvī",
          whyNot: {
            "neglēxī": "<i>Neglēxī</i> is “I neglected”, from <i>neglegō</i>, of the third family. <i>Nāvigāre</i> has <b>-āre</b>.",
            "errāvī": "<i>Errāvī</i> is “I wandered”, from <i>errō</i>: the same <b>-āvī</b> on another stem.",
            "vītāvī": "<i>Vītāvī</i> is “I avoided”, from <i>vītō</i>: the right <b>-āvī</b>, but its stem is <i>vīt-</i>."
          },
          clues: [
            { say: "<i>Vītāvī</i> is “I avoided”.", eliminates: "vītāvī" },
            { say: "<i>Neglēxī</i> is “I neglected”.", eliminates: "neglēxī" }
          ],
          why: "<i>Nāvigō</i> goes like <i>laudō</i>: keep <i>nāvig-</i> and add <b>-āvī</b>. So <b>nāvigāvī</b>, “I sailed”." },
        { id: "c17-fin-18", type: "choice", shuffle: true,
          prompt: "<i>Recitō, recitāre</i>: which is its third part, “I recited”?",
          options: forms(["recitāvī", "rēxī", "scrīpsī", "audīvī"]), answer: "recitāvī",
          whyNot: {
            "rēxī": "<i>Rēxī</i> is “I ruled”, from <i>regō</i>, which starts alike.",
            "scrīpsī": "<i>Scrīpsī</i> is “I wrote”, from <i>scrībō</i>. The English says “recited”, not “wrote”.",
            "audīvī": "<i>Audīvī</i> is “I heard”, from <i>audiō</i>: <b>-īvī</b>, not the <b>-āvī</b> of <i>laudō</i>."
          },
          clues: [
            { say: "<i>Scrīpsī</i> is “I wrote”.", eliminates: "scrīpsī" },
            { say: "<i>Rēxī</i> is “I ruled”.", eliminates: "rēxī" }
          ],
          why: "<i>Recitāre</i> has <b>-āre</b>: <i>recitō</i> is of the first family, like <i>laudō, laudāvī</i>. So <b>recitāvī</b>, “I recited”." }
      ]
    },
  ];

  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["17"] = {
    chapter: 17,
    grade: 7,
    title: "The relative <i>quī</i>, <i>quae</i>, <i>quod</i>",
    bookTitle: "The Relative Pronoun",
    jobs: JOBS,
    method: [
      { title: "Look back", text: "Find the antecedent, the word quī, quae, quod points back to. Take its gender and its number." },
      { title: "Find its job", text: "In its own clause, is it the subject, the object, “whose”, “to whom”, or after a preposition?" },
      { title: "Pick the form", text: "Gender and number from the antecedent, the case from its own clause: fēmina quam laudās." }
    ],
    wordList: {
      intro: "Every Latin word of chapter 17, and every older word that the sentences and questions of these case files use, with its full dictionary entry.",
      groups: [
        { title: "Chapter 17: nouns", items: [
          { la: "libellus, libellī", note: "m.", en: "little book" }
        ] },
        { title: "Chapter 17: pronouns", items: [
          { la: "quī, quae, quod", en: "who, which, what, that" }
        ] },
        { title: "Chapter 17: describing words (adjectives)", items: [
          { la: "caecus, caeca, caecum", en: "blind" },
          { la: "levis, leve", en: "light, easy, slight; trivial" }
        ] },
        { title: "Chapter 17: other words", items: [
          { la: "aut", en: "or" },
          { la: "aut... aut", en: "either … or" },
          { la: "cito", en: "quickly" },
          { la: "quoque", en: "also, too" }
        ] },
        { title: "Chapter 17: verbs (principal parts)", items: [
          { la: "admittō, admittere, admīsī, admissum", en: "to receive, to admit, to let in" },
          { la: "coepī, coepisse, coeptum", en: "began" },
          { la: "cupiō, cupere, cupīvī, cupītum", en: "to desire, to wish, to long for" },
          { la: "dēsīderō, dēsīderāre, dēsīderāvī, dēsīderātum", en: "to desire, to long for, to miss" },
          { la: "dēleō, dēlēre, dēlēvī, dēlētum", en: "to destroy, to wipe out, to erase" },
          { la: "incipiō, incipere, incēpī, inceptum", en: "to begin" },
          { la: "nāvigō, nāvigāre, nāvigāvī, nāvigātum", en: "to sail, to navigate" },
          { la: "neglegō, neglegere, neglēxī, neglēctum", en: "to neglect, to disregard" },
          { la: "recitō, recitāre, recitāvī, recitātum", en: "to read aloud, to recite" }
        ] },
        { title: "Older nouns (first declension)", items: [
          { la: "agricola, agricolae", note: "m.", en: "farmer" },
          { la: "aqua, aquae", note: "f.", en: "water" },
          { la: "fēmina, fēminae", note: "f.", en: "woman" },
          { la: "fīlia, fīliae", note: "f.", en: "daughter" },
          { la: "fōrma, fōrmae", note: "f.", en: "form, shape; beauty" },
          { la: "glōria, glōriae", note: "f.", en: "fame, glory" },
          { la: "hōra, hōrae", note: "f.", en: "hour, time" },
          { la: "littera, litterae", note: "f.", en: "a letter of the alphabet" },
          { la: "litterae, litterārum", note: "f. (pl.)", en: "a letter (one that is written and sent); literature" },
          { la: "nauta, nautae", note: "m.", en: "sailor" },
          { la: "nihil", note: "n.", en: "nothing" },
          { la: "patria, patriae", note: "f.", en: "fatherland, native land, (one’s) country" },
          { la: "poēta, poētae", note: "m.", en: "poet" },
          { la: "porta, portae", note: "f.", en: "gate, entrance, door" },
          { la: "puella, puellae", note: "f.", en: "girl" },
          { la: "rēgīna, rēgīnae", note: "f.", en: "queen" },
          { la: "rosa, rosae", note: "f.", en: "rose" },
          { la: "via, viae", note: "f.", en: "way, road, street" }
        ] },
        { title: "Older nouns (second declension)", items: [
          { la: "ager, agrī", note: "m.", en: "field, farm" },
          { la: "amīcus, amīcī (m.), and amīca, amīcae (f.)", en: "friend" },
          { la: "animus, animī", note: "m.", en: "soul, spirit, mind" },
          { la: "annus, annī", note: "m.", en: "year" },
          { la: "bellum, bellī", note: "n.", en: "war" },
          { la: "cōnsilium, cōnsiliī", note: "n.", en: "plan, purpose, counsel, advice, judgment, wisdom" },
          { la: "discipulus, discipulī (m.); discipula, discipulae (f.)", en: "learner, pupil, student" },
          { la: "dōnum, dōnī", note: "n.", en: "gift, present" },
          { la: "factum, factī", note: "n.", en: "deed, act, achievement" },
          { la: "fīlius, fīliī", note: "m.", en: "son" },
          { la: "liber, librī", note: "m.", en: "book (not <i>līber</i>, “free”)" },
          { la: "locus, locī", note: "m.", en: "place; passage in literature" },
          { la: "magister, magistrī (m.); magistra, magistrae (f.)", en: "teacher" },
          { la: "oculus, oculī", note: "m.", en: "eye" },
          { la: "officium, officiī", note: "n.", en: "duty, service" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" },
          { la: "remedium, remediī", note: "n.", en: "cure, remedy" },
          { la: "signum, signī", note: "n.", en: "sign, signal, indication; seal" },
          { la: "verbum, verbī", note: "n.", en: "word" },
          { la: "vir, virī", note: "m.", en: "man, hero" }
        ] },
        { title: "Older nouns (third declension)", items: [
          { la: "adulēscēns, adulēscentis", note: "m.", en: "young man or young woman" },
          { la: "ars, artis", note: "f.", en: "art, skill, craft" },
          { la: "carmen, carminis", note: "n.", en: "song, poem" },
          { la: "cīvis, cīvis", note: "m./f.", en: "citizen" },
          { la: "cōnsul, cōnsulis", note: "m.", en: "consul" },
          { la: "frāter, frātris", note: "m.", en: "brother" },
          { la: "labor, labōris", note: "m.", en: "labor, work, toil; a work, production" },
          { la: "māter, mātris", note: "f.", en: "mother" },
          { la: "mōs, mōris", note: "m.", en: "habit, custom, manner" },
          { la: "nōmen, nōminis", note: "n.", en: "name" },
          { la: "pater, patris", note: "m.", en: "father" },
          { la: "pāx, pācis", note: "f.", en: "peace" },
          { la: "rēx, rēgis", note: "m.", en: "king" },
          { la: "soror, sorōris", note: "f.", en: "sister" },
          { la: "tempus, temporis", note: "n.", en: "time; occasion, opportunity" },
          { la: "urbs, urbis", note: "f.", en: "city" },
          { la: "uxor, uxōris", note: "f.", en: "wife" },
          { la: "virtūs, virtūtis", note: "f.", en: "manliness, courage; excellence, character, worth, virtue" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "ācer, ācris, ācre", en: "sharp, keen, eager; severe, fierce" },
          { la: "beātus, beāta, beātum", en: "happy, fortunate, blessed" },
          { la: "bonus, bona, bonum", en: "good, kind" },
          { la: "brevis, breve", en: "short, small, brief" },
          { la: "cārus, cāra, cārum", en: "dear (with a dative: <i>cārus mihi</i>, dear to me)" },
          { la: "celer, celeris, celere", en: "swift, quick, rapid" },
          { la: "doctus, docta, doctum", en: "taught, learned, skilled" },
          { la: "dulcis, dulce", en: "sweet; pleasant, agreeable" },
          { la: "fortis, forte", en: "strong, brave" },
          { la: "longus, longa, longum", en: "long" },
          { la: "magnus, magna, magnum", en: "large, great; important" },
          { la: "novus, nova, novum", en: "new; strange" },
          { la: "parvus, parva, parvum", en: "small, little" },
          { la: "pulcher, pulchra, pulchrum", en: "beautiful, handsome; fine" },
          { la: "senex, senis", note: "m.", en: "old, aged; old man" },
          { la: "tuus, tua, tuum", en: "your (one person’s)" }
        ] },
        { title: "Older pronouns", items: [
          { la: "ego, meī", en: "I (<i>mē</i>, me; more than one: <i>nōs</i>, we)" },
          { la: "hic, haec, hoc", en: "this; the latter; he, she, it, they" },
          { la: "is, ea, id", en: "this, that; he, she, it (“his, her, its”: <i>eius</i>; “their”: <i>eōrum</i>, <i>eārum</i>)" },
          { la: "quid", en: "what" },
          { la: "tū, tuī", en: "you (more than one: <i>vōs</i>)" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "(re)maneō, (re)manēre, (re)mānsī, (re)mānsum", en: "to remain, to stay, to abide, to continue" },
          { la: "agō, agere, ēgī, āctum", en: "to drive, to lead, to do, to act; to pass, to spend (life or time)" },
          { la: "āmittō, āmittere, āmīsī, āmissum", en: "to send away; to lose, to let go" },
          { la: "amō, amāre, amāvī, amātum", en: "to love, to like" },
          { la: "audeō, audēre, ausus sum", en: "to dare (it goes like <i>moneō</i>)" },
          { la: "audiō, audīre, audīvī, audītum", en: "to hear, to listen to" },
          { la: "capiō, capere, cēpī, captum", en: "to take, to capture, to seize, to get" },
          { la: "cēnō, cēnāre, cēnāvī, cēnātum", en: "to dine" },
          { la: "cōgitō, cōgitāre, cōgitāvī, cōgitātum", en: "to think, to ponder, to consider, to plan" },
          { la: "committō, committere, commīsī, commissum", en: "to entrust, to commit" },
          { la: "currō, currere, cucurrī, cursum", en: "to run, to rush, to move quickly" },
          { la: "dēbeō, dēbēre, dēbuī, dēbitum", en: "to owe; ought, must, should" },
          { la: "dēmōnstrō, dēmōnstrāre, dēmōnstrāvī, dēmōnstrātum", en: "to point out, to show, to demonstrate" },
          { la: "dīcō, dīcere, dīxī, dictum", en: "to say, to tell, to speak; to name, to call" },
          { la: "dīligō, dīligere, dīlēxī, dīlēctum", en: "to esteem, to love (third conjugation)" },
          { la: "dō, dare, dedī, datum", en: "to give, to offer" },
          { la: "doceō, docēre, docuī, doctum", en: "to teach" },
          { la: "errō, errāre, errāvī, errātum", en: "to wander; to err, to go astray, to make a mistake" },
          { la: "exspectō, exspectāre, exspectāvī, exspectātum", en: "to look for, to expect, to await" },
          { la: "faciō, facere, fēcī, factum", en: "to make, to do, to accomplish" },
          { la: "habeō, habēre, habuī, habitum", en: "to have, to hold, to possess; to consider, to regard" },
          { la: "iaciō, iacere, iēcī, iactum", en: "to throw, to hurl" },
          { la: "intellegō, intellegere, intellēxī, intellēctum", en: "to understand" },
          { la: "iuvō, iuvāre, iūvī, iūtum", en: "to help, to aid; to please" },
          { la: "laudō, laudāre, laudāvī, laudātum", en: "to praise" },
          { la: "mittō, mittere, mīsī, missum", en: "to send, to let go" },
          { la: "moneō, monēre, monuī, monitum", en: "to remind, to advise, to warn" },
          { la: "regō, regere, rēxī, rēctum", en: "to rule, to guide, to direct" },
          { la: "scrībō, scrībere, scrīpsī, scrīptum", en: "to write, to compose" },
          { la: "servō, servāre, servāvī, servātum", en: "to preserve, to save, to keep, to guard" },
          { la: "stō, stāre, stetī, statum", en: "to stand, to stand still; to stand firm (first conjugation, but the third part is <i>stetī</i>)" },
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist" },
          { la: "veniō, venīre, vēnī, ventum", en: "to come, to arrive" },
          { la: "videō, vidēre, vīdī, vīsum", en: "to see; to observe, to understand" },
          { la: "vītō, vītāre, vītāvī, vītātum", en: "to avoid, to shun" },
          { la: "vīvō, vīvere, vīxī, vīctum", en: "to live" },
          { la: "vocō, vocāre, vocāvī, vocātum", en: "to call, to summon" }
        ] },
        { title: "Older little words", items: [
          { la: "dē", note: "preposition (takes the ablative)", en: "down from, from; about, concerning" },
          { la: "et", en: "and; even" },
          { la: "et... et", en: "both … and" },
          { la: "etiam", en: "even, also" },
          { la: "in", note: "preposition (takes the ablative here)", en: "in, on" },
          { la: "neque, nec", en: "and not, nor" },
          { la: "neque... neque, (or) nec… nec", en: "neither … nor" },
          { la: "nōn sōlum… sed etiam", en: "not only … but also" },
          { la: "nunc", en: "now, at present" },
          { la: "saepe", en: "often" },
          { la: "sed", en: "but" },
          { la: "sine", note: "preposition (takes the ablative)", en: "without" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
