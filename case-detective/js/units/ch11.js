/*!
 * Case Detective: the case files of Wheelock's chapter 11 (7th grade, Latin IB), unit "11" (2.14).
 *
 * This file is DATA ONLY. It sets window.CD_UNITS["11"] and has no other effect. The game loads it when a
 * player's casebook opens chapter 11 (js/courses.js lists it, with its add-ons js/units/ch11t.js and ch11l.js).
 *
 * Strings named say / right / wrong / why / prompt / translation / hook / en (of the word list) / title (of
 * the unit and of a word-list group), and the texts in whyNot, may contain the inline tags <b>, <i> and <u>
 * only. Everything else is plain text: file titles and blurbs, the method, recap items, option labels and subs,
 * a word's g and tag, a word-list note.
 *
 * Shape: the unit shape of js/units/ch09.js. Everything not listed there is as in CD_DATA (see the header of
 * js/data.js):
 *
 * CD_UNITS["11"] = {
 *   chapter: 11, grade: 7, title, bookTitle,     // bookTitle: Wheelock's own chapter title
 *   jobs:     { pred }   the predicate nominative, exactly as js/units/ch04.js and ch09.js define it
 *   method:   [{ title, text }] x3,
 *   (no charts of its own: the Notebook's charts of ego and tū, is and īdem are the game's, in js/charts-cd.js;
 *   a beat of each file points there)
 *   wordList: { intro, groups: [{ title, items: [{ la, note?, en }] }] },
 *   files: [
 *     c11-ego-tu     1  ego and tū: every case of the singular; ego and tū as subjects for stress; mēcum, tēcum;
 *                       meī and tuī never "my", "your"
 *     c11-nos        2  nōs and vōs: every case; nōbīscum; nostrum, vestrum for a part of the group (ūnus nostrum)
 *                       and nostrī for a feeling toward us (timor nostrī); "our" is noster
 *     c11-is-ea-id   3  is, ea, id standing alone: he, she, it, they, them; "it" by the noun's gender; is before a
 *                       noun, "that"
 *     c11-eius       4  eius "his, her, its", eōrum and eārum "their": they follow the owner; eī "to him, to her";
 *                       eīs "to them"; cum eō, cum eīs (notebook: the chart of is, ea, id)
 *     c11-idem       5  īdem, eadem, idem in the singular: īdem against idem; m to n before -dem (eundem, eandem)
 *     c11-same       6  the plural of īdem; idem and eadem alone, "the same thing", "the same things" (notebook:
 *                       the chart of īdem)
 *     c11-words      7  nēmō (nēminem, nēminī, nūllīus), neque … neque, bene, quod, autem, cārus and amīcus with a
 *                       dative, caput, the families of the three new verbs
 *     c11-final      8  the chapter mixed
 *   ]
 * }
 * A file may name the Notebook chart of its rounds (notebook: "<chart id>", 2.14): c11-eius and c11-same, whose
 * charts are not the chapter's first.
 * "Say It in English" (c11-say, file 9, add-on "11t") and "Say It in Latin" (c11-lat, file 10, add-on "11l") come
 * after these; then the "Every noun" (c11-nouns) and "Every verb" (c11-verbs) files, which the game makes.
 *
 * Words: chapters 1 to 11 of the vocabulary file only. Every lemma is a headword of that file letter for letter,
 * and every word-list entry is its full dictionary entry. Every Latin card and every Latin word of a text is a
 * real form of a word of chapters 1 to 11, macrons as the book prints them; the forms of ego, tū, is and īdem are
 * those of the Notebook's charts (eī, eīs, eīdem, eīsdem; nostrum and vestrum, and nostrī and vestrī once each).
 * Two real words wrongly joined stand as a wrong card only as cum mē, cum nōbīs (the right card is mēcum, nōbīscum).
 * nōs and vōs are forms of the book's entries ego and tū (their lemma); mēcum, tēcum, nōbīscum and vōbīscum are one
 * word each, of ego and tū; nūllīus and nūllō are forms of nēmō; nec is a form of the entry neque, nec.
 * Option keys. A Latin card's key is its form, or the words it shows (latin: true). A card that names a case has
 * the key of the case.
 * Word: { w, r, lemma, g, t?, after?, tag? } as in data.js. A pronoun's g is the English of its own form where the
 * entry's would mislead ("to me", "with us", "his, her, its"). Tags: "describes X" (a describing word, or is or
 * īdem before a noun, and its noun), "says what X is / are" (a predicate word and its subject), "infinitive",
 * "after X" (a noun or pronoun after in, sine, dē, cum, ad). A pronoun that stands alone has the role of its own
 * case and no tag; eius, eōrum and eārum are genitives.
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* the meaning of each noun, describing word and pronoun: shown when a word is tapped, so it never tells the
     case (a pronoun's form may carry its own English, see the head of this file) */
  var LEX = {
    "ager": "field, farm", "agricola": "farmer", "amīcus": "friend", "amor": "love", "caput": "head", "carmen": "song, poem",
    "cōnsilium": "plan, advice", "cōnsul": "consul", "culpa": "fault, blame", "discipulus": "student, pupil",
    "dōnum": "gift", "fēmina": "woman", "fīlia": "daughter", "fīlius": "son", "frāter": "brother",
    "liber": "book", "nihil": "nothing", "litterae": "a letter (that is sent), literature", "locus": "place", "magister": "teacher",
    "nōmen": "name", "pāx": "peace", "patria": "country, fatherland", "pecūnia": "money", "perīculum": "danger",
    "poēta": "poet", "puella": "girl", "puer": "boy", "rēgīna": "queen", "rēx": "king", "rosa": "rose",
    "soror": "sister", "terra": "land, earth", "timor": "fear", "vēritās": "truth", "via": "road, way",
    "vir": "man", "virtūs": "courage, virtue",
    "beātus": "happy", "bonus": "good, kind", "cārus": "dear", "magnus": "great, big", "meus": "my",
    "multus": "much, many", "noster": "our", "novus": "new, strange", "pulcher": "beautiful", "tuus": "your",
    "ūnus": "one",
    "ego": "I", "tū": "you (sg.)", "is": "he, she, it; this, that", "īdem": "the same", "nēmō": "no one"
  };
  /* amīcus, amīca, amīcum, the describing word of chapter 11: a second entry beside the noun amīcus, "friend" */
  var FRIENDLY = "friendly";

  function ext(o, extra) { if (extra) { for (var k in extra) { o[k] = extra[k]; } } return o; }
  /** noun, describing word or pronoun, with the meaning of its entry */
  function n(form, role, lemma, extra) { return ext({ w: form, r: role, lemma: lemma, g: LEX[lemma] }, extra); }
  /** a pronoun's form with the English of this form (“to me”, “with us”, “his, her, its”) */
  function pr(form, role, lemma, gloss, extra) { return ext({ w: form, r: role, lemma: lemma, g: gloss }, extra); }
  /** verb, with the meaning of this exact form */
  function v(form, lemma, gloss, extra) { return ext({ w: form, r: "verb", lemma: lemma, g: gloss }, extra); }
  /** an infinitive, with its meaning (“to conquer”) and its tag */
  function INF(form, lemma, gloss) { return { w: form, r: "verb", lemma: lemma, g: gloss, tag: "infinitive" }; }
  /** a word without a case of its own to find (an adverb, a little word, "not") */
  function x(form, lemma, gloss) { return { w: form, r: null, lemma: lemma, g: gloss }; }
  /** mark the highlighted target word */
  function T(word) { word.t = true; return word; }
  /** punctuation printed right after the word */
  function P(word, punct) { word.after = punct; return word; }
  /** a describing or pointing word: its label names the noun it goes with */
  function A(word, noun) { word.tag = "describes " + noun; return word; }
  /** a predicate word: its label names the subject and the verb (“says what Patria is”) */
  function PR(word, subject, be) { word.tag = "says what " + subject + " " + be; return word; }
  /** after a little word that takes a case (“after cum”) */
  function AFTER(word, little) { word.tag = "after " + little; return word; }
  function cap(s, capital) { return capital ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  function AD() { return x("ad", "ad", "to, up to, near to"); }
  function IN(capital) { return x(cap("in", capital), "in", "in, on"); }
  function CUM(capital) { return x(cap("cum", capital), "cum", "with"); }
  function SINE(capital) { return x(cap("sine", capital), "sine", "without"); }
  function DE(capital) { return x(cap("dē", capital), "dē", "about, down from"); }
  function CRAS(capital) { return x(cap("crās", capital), "crās", "tomorrow"); }
  function HODIE(capital) { return x(cap("hodiē", capital), "hodiē", "today"); }
  function SAEPE(capital) { return x(cap("saepe", capital), "saepe", "often"); }
  function SEMPER(capital) { return x(cap("semper", capital), "semper", "always"); }
  function BENE(capital) { return x(cap("bene", capital), "bene", "well"); }
  function NON() { return x("nōn", "nōn", "not"); }
  function ET() { return x("et", "et", "and"); }
  function NEC(capital) { return x(cap("nec", capital), "neque", "and not, nor; nec … nec, neither … nor"); }
  function NEQUE(capital) { return x(cap("neque", capital), "neque", "and not, nor; neque … neque, neither … nor"); }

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
  /* the case alone: what case is the pronoun? */
  function cases(keys) { return keys.map(function (k) { return { k: k, label: CASE_NAME[k] }; }); }
  function forms(list) { return list.map(function (f) { return { k: f, label: f, latin: true }; }); }
  var CASE_PROMPT = "What case is the highlighted word?";
  var GAP_PROMPT = " Which form fills the gap?";

  /* ------------------------------------------------------------------ files */
  var FILES = [
    /* ============================ FILE 1 ============================ */
    {
      id: "c11-ego-tu", n: 1, title: "I and You: ego, tū",
      blurb: "ego and tū: “I” and “you” have cases too.",
      briefing: [
        { mood: "wave",
          say: "Chapter 11 brings the words that stand in for people. First <i>ego</i>, “I”, and <i>tū</i>, “you (sg.)”." },
        { mood: "point", show: "recap",
          say: "They have cases like a noun: <i>ego, meī, mihi, mē, mē</i>; <i>tū, tuī, tibi, tē, tē</i>." },
        { mood: "think",
          say: "A Latin verb already says who acts: <i>laudō</i>, “I praise”. So <i>ego</i> and <i>tū</i> as subjects are for stress: <i>Ego laudō</i>, “I am the one who praises.”" },
        { mood: "point",
          say: "“With me” is one word, with <i>cum</i> on the end: <i>mēcum</i>. “With you (sg.)”: <i>tēcum</i>." },
        { mood: "search", point: "notebook", chart: "c11-ego-tu",
          say: "<i>Meī</i>, “of me”, and <i>tuī</i>, “of you (sg.)”, are not used for owning: “my” and “your” are still <i>meus</i> and <i>tuus</i>. The chart is in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "ego, tū: I, you (sg.)" },
          { k: "gen", text: "meī, tuī: of me, of you (sg.); not my, your" },
          { k: "dat", text: "mihi, tibi: to me, to you (sg.)" },
          { k: "acc", text: "mē, tē: me, you (sg.), as the object" },
          { k: "abl", text: "mē, tē: sine mē, without me; mēcum, tēcum, with me, with you (sg.)" }
        ]
      },
      questions: [
        { id: "c11-ego-1", type: "choice", shuffle: true,
          prompt: "Which sentence stresses the “I” in “<u>I</u> praise the consul”?",
          options: forms(["Ego cōnsulem laudō.", "Cōnsulem laudō.", "Mē cōnsul laudat.", "Tū cōnsulem laudās."]), answer: "Ego cōnsulem laudō.",
          whyNot: {
            "Cōnsulem laudō.": "This says “I praise the consul” too, but without stress: the <b>-ō</b> alone says “I”.",
            "Mē cōnsul laudat.": "<i>Mē</i> is the object: “The consul praises me.” In the English, I do the praising.",
            "Tū cōnsulem laudās.": "<i>Tū</i> and the <b>-s</b> of <i>laudās</i> say “you (sg.)”: “You (sg.) praise the consul.” The stress belongs on “I”."
          },
          clues: [
            { say: "The consul is praised: he is not the one who praises.", eliminates: "Mē cōnsul laudat." },
            { say: "The stress falls on “I”, not on “you (sg.)”.", eliminates: "Tū cōnsulem laudās." }
          ],
          why: "Read the ending: <i>laudō</i> says “I praise”. <i>Ego</i> as the subject only adds stress: <b>Ego cōnsulem laudō</b>, “I am the one who praises the consul.”" },
        { id: "c11-ego-2", type: "choice", shuffle: true, gap: true,
          prompt: "“I write; <u>you</u> (sg.) listen.”" + GAP_PROMPT,
          words: [n("Ego", "nom", "ego"), P(v("scrībō", "scrībō", "I write"), ";"), T(n("tū", "nom", "tū")), P(v("audīs", "audiō", "you (sg.) listen"), ".")],
          translation: "I write; <b>you</b> (sg.) listen.",
          options: forms(["tū", "tē", "tibi", "vōs"]), answer: "tū",
          whyNot: {
            "tē": "<i>Tē</i> is “you (sg.)” as the object, or after a word like <i>sine</i>. Here you do the listening: the subject.",
            "tibi": "<i>Tibi</i> is “to you (sg.)”, the dative: you receive something. Here you do the listening: the subject.",
            "vōs": "<i>Vōs</i> is “you (pl.)”, more than one. <i>Audīs</i> has one doer: <b>-s</b>."
          },
          clues: [
            { say: "You do the listening: the subject.", eliminates: "tē" },
            { say: "<i>Audīs</i>: one listener.", eliminates: "vōs" }
          ],
          why: "Ask who listens: you (sg.), the subject. The subject form is <b>tū</b>. <i>Audīs</i> already says “you (sg.) listen”; <i>tū</i> adds the contrast with <i>ego</i>." },
        { id: "c11-ego-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher gives <u>me</u> a book.”" + GAP_PROMPT,
          words: [n("Magister", "nom", "magister"), T(pr("mihi", "dat", "ego", "to me")), n("librum", "acc", "liber"), P(v("dat", "dō", "gives"), ".")],
          translation: "The teacher gives <b>me</b> a book.",
          options: forms(["mihi", "mē", "meī", "ego"]), answer: "mihi",
          whyNot: {
            "mē": "<i>Mē</i> is “me” as the object, or after a word like <i>sine</i>. But the book is the object; I only receive it.",
            "meī": "<i>Meī</i> is “of me”, a genitive. Nothing here is “of me”: I receive the book, “to me”.",
            "ego": "<i>Ego</i> is the subject form. The teacher is the subject."
          },
          clues: [
            { say: "The book is given, and I receive it: “to me”.", eliminates: "mē" },
            { say: "The teacher is the subject.", eliminates: "ego" }
          ],
          why: "Ask who receives the book: I do. The one who receives takes the dative, and the dative of <i>ego</i> is <b>mihi</b>, “to me”." },
        { id: "c11-ego-4", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Rēgīna", "nom", "rēgīna"), T(pr("mē", "acc", "ego", "me")), SAEPE(), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The queen often praises <b>me</b>.",
          options: cases(["acc", "abl", "dat", "nom"]), answer: "acc",
          whyNot: {
            abl: "<i>Mē</i> is the ablative too, but no word like <i>sine</i> stands before it, and <i>laudat</i> needs an object.",
            dat: "The dative, “to me”, would be <i>mihi</i>. The form here is <i>mē</i>: I am the one praised.",
            nom: "The subject form is <i>ego</i>. The queen is the subject."
          },
          clues: [
            { say: "<i>Laudat</i> needs an object: who is praised?", eliminates: "abl" },
            { say: "“To me” is <i>mihi</i>.", eliminates: "dat" }
          ],
          why: "Ask whom the queen praises: me, the object, so <b>accusative</b>. After a word like <i>sine</i> the same <i>mē</i> is the ablative: the sentence tells which." },
        { id: "c11-ego-5", type: "choice", shuffle: true, gap: true,
          prompt: "“Tomorrow I will give <u>you</u> (sg.) the money.”" + GAP_PROMPT,
          words: [CRAS(true), T(pr("tibi", "dat", "tū", "to you (sg.)")), n("pecūniam", "acc", "pecūnia"), P(v("dabō", "dō", "I will give"), ".")],
          translation: "Tomorrow I will give <b>you</b> (sg.) the money.",
          options: forms(["tibi", "tē", "tuī", "tū"]), answer: "tibi",
          whyNot: {
            "tē": "<i>Tē</i> is “you (sg.)” as the object, or after a word like <i>sine</i>. But the money is the object; you receive it.",
            "tuī": "<i>Tuī</i> is “of you (sg.)”, a genitive, as in “love for you”. Here you receive the money: “to you”.",
            "tū": "<i>Tū</i> is the subject form. <i>Dabō</i> says “I”: I am the subject."
          },
          clues: [
            { say: "The money is given, and you receive it.", eliminates: "tē" },
            { say: "<i>Dabō</i>: I give, so I am the subject.", eliminates: "tū" }
          ],
          why: "Ask who receives the money: you. The one who receives takes the dative: <b>tibi</b>, “to you (sg.)”, like <i>mihi</i>." },
        { id: "c11-ego-6", type: "choice", shuffle: true, gap: true,
          prompt: "“We hear <u>you</u> (sg.) well.”" + GAP_PROMPT,
          words: [T(pr("Tē", "acc", "tū", "you (sg.)")), BENE(), P(v("audīmus", "audiō", "we hear"), ".")],
          translation: "We hear <b>you</b> (sg.) well.",
          options: forms(["tē", "tibi", "tū", "vōs"]), answer: "tē",
          whyNot: {
            "tibi": "<i>Tibi</i> means “to you (sg.)”. You are the one heard: the object.",
            "tū": "<i>Tū</i> is the subject form. <i>Audīmus</i> says “we”: we are the subject.",
            "vōs": "<i>Vōs</i> is “you (pl.)”, more than one. The English says (sg.)."
          },
          clues: [
            { say: "<i>Audīmus</i>: we hear, and you are heard.", eliminates: "tū" },
            { say: "One person: (sg.).", eliminates: "vōs" }
          ],
          why: "Ask who is heard: you (sg.). The one heard is the object, the accusative: <b>tē</b>. <i>Bene</i> is new: “well”." },
        { id: "c11-ego-7", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [SINE(true), T(AFTER(pr("tē", "abl", "tū", "you (sg.)"), "sine")), PR(n("beātus", "pred", "beātus"), "I", "am"), NON(), P(v("sum", "sum", "I am"), ".")],
          translation: "Without <b>you</b> (sg.) I am not happy.",
          options: cases(["abl", "acc", "dat", "gen"]), answer: "abl",
          whyNot: {
            acc: "<i>Tē</i> is the object form too, but <i>sine</i> takes the ablative.",
            dat: "The dative, “to you (sg.)”, would be <i>tibi</i>. The form here is <i>tē</i>, after <i>sine</i>.",
            gen: "The genitive, “of you (sg.)”, would be <i>tuī</i>. The form here is <i>tē</i>, after <i>sine</i>."
          },
          clues: [
            { say: "<i>Sine</i>, “without”, takes the ablative.", eliminates: "acc" },
            { say: "“To you (sg.)” is <i>tibi</i>.", eliminates: "dat" }
          ],
          why: "Look at the word in front: <i>sine</i>, “without”, takes the <b>ablative</b>: <i>sine tē</i>. <i>Tē</i> is accusative or ablative; that little word tells which." },
        { id: "c11-ego-8", type: "choice", shuffle: true, gap: true,
          prompt: "“Come <u>with me</u>, friend!”" + GAP_PROMPT,
          words: [v("Venī", "veniō", "come!"), T(P(pr("mēcum", "abl", "ego", "with me"), ",")), P(n("amīce", "voc", "amīcus"), "!")],
          translation: "Come <b>with me</b>, friend!",
          options: forms(["mēcum", "cum mē", "tēcum", "mihi"]), answer: "mēcum",
          whyNot: {
            "cum mē": "With <i>mē</i>, <i>cum</i> goes on the end: one word, <i>mēcum</i>.",
            "tēcum": "<i>Tēcum</i> is “with you (sg.)”. The English says “with me”.",
            "mihi": "<i>Mihi</i> is “to me”, the dative. “With me” needs <i>cum</i>."
          },
          clues: [
            { say: "With <i>mē</i>, <i>tē</i>, <i>nōbīs</i>, <i>vōbīs</i>, <i>cum</i> goes on the end.", eliminates: "cum mē" },
            { say: "“With me”, not “with you (sg.)”.", eliminates: "tēcum" }
          ],
          why: "Find “with”: that is <i>cum</i>. With <i>mē</i>, <i>tē</i>, <i>nōbīs</i> and <i>vōbīs</i>, <i>cum</i> goes on the end: <b>mēcum</b>, “with me”." },
        { id: "c11-ego-9", type: "choice", shuffle: true,
          prompt: "The chart of <i>ego</i>: nominative <i>ego</i>, genitive ___, dative <i>mihi</i>. Which is the genitive?",
          options: forms(["meī", "meus", "mē", "tuī"]), answer: "meī",
          whyNot: {
            "meus": "<i>Meus</i> is “my”, a describing word. The chart has <i>meī</i>, “of me”.",
            "mē": "<i>Mē</i> is the accusative and the ablative. The gap asks for the genitive, “of me”.",
            "tuī": "<i>Tuī</i> is the genitive of <i>tū</i>, “of you (sg.)”. This is the chart of <i>ego</i>."
          },
          clues: [
            { say: "“My” is a describing word, <i>meus, mea, meum</i>: it is not in this chart.", eliminates: "meus" },
            { say: "This is the chart of <i>ego</i>, not of <i>tū</i>.", eliminates: "tuī" }
          ],
          why: "The genitive is “of me”, the second form of the chart: <i>ego, meī, mihi, mē, mē</i>. So <b>meī</b>. “My” is <i>meus</i>, which agrees with the thing owned." },
        { id: "c11-ego-10", type: "choice", shuffle: true,
          prompt: "The book’s entry for “you” is <i>tū</i> and its genitive. Which form is the genitive?",
          options: forms(["tuī", "tuus", "tibi", "tē"]), answer: "tuī",
          whyNot: {
            "tuus": "<i>Tuus</i> is “your”, a describing word. The entry is <i>tū, tuī</i>.",
            "tibi": "<i>Tibi</i> is the dative, “to you (sg.)”. The book’s entry gives the genitive, “of you”.",
            "tē": "<i>Tē</i> is the accusative and the ablative. The entry gives the genitive, “of you (sg.)”."
          },
          clues: [
            { say: "“Your” is a describing word, <i>tuus, tua, tuum</i>.", eliminates: "tuus" },
            { say: "<i>Tibi</i> is “to you (sg.)”.", eliminates: "tibi" }
          ],
          why: "The genitive is “of you (sg.)”, the second form: <i>tū, tuī, tibi, tē, tē</i>. So <b>tuī</b>. Like <i>meī</i>, it is not used for owning: “your” is <i>tuus</i>." },
        { id: "c11-ego-11", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>My</u> brother is coming with me.”" + GAP_PROMPT,
          words: [n("Frāter", "nom", "frāter"), T(A(n("meus", "nom", "meus"), "Frāter")), pr("mēcum", "abl", "ego", "with me"), P(v("venit", "veniō", "is coming"), ".")],
          translation: "<b>My</b> brother is coming with me.",
          options: forms(["meus", "meī", "mihi", "mē"]), answer: "meus",
          whyNot: {
            "meī": "Latin does not use <i>meī</i>, “of me”, for owning. “My” is the describing word <i>meus</i>.",
            "mihi": "<i>Mihi</i> is “to me”, the dative. Nothing is given here: “my” says whose brother it is.",
            "mē": "<i>Mē</i> is “me”, the object, or after a word like <i>sine</i>. It does not say who owns."
          },
          clues: [
            { say: "“My” is the describing word, not the genitive <i>meī</i>.", eliminates: "meī" },
            { say: "<i>Mihi</i> is “to me”.", eliminates: "mihi" }
          ],
          why: "Find the thing owned: <i>frāter</i>. “My” is the describing word, and it agrees with the thing owned: masculine, nominative, <b>meus</b>." },
        { id: "c11-ego-12", type: "choice", shuffle: true, gap: true,
          prompt: "“Love <u>for you</u> (sg.) is great (others love you).”" + GAP_PROMPT,
          words: [n("Amor", "nom", "amor"), T(pr("tuī", "gen", "tū", "of you (sg.), for you (sg.)")), PR(n("magnus", "pred", "magnus"), "Amor", "is"), P(v("est", "sum", "is"), ".")],
          translation: "Love <b>for you</b> (sg.) is great (others love you).",
          options: forms(["tuī", "tuus", "tē", "tū"]), answer: "tuī",
          whyNot: {
            "tuus": "<i>Amor tuus</i> is “your love”, the love you feel. Here others love you.",
            "tē": "<i>Tē</i> is “you (sg.)” as the object, or after a word like <i>sine</i>. Here the word goes with a noun, <i>amor</i>.",
            "tū": "<i>Tū</i> is “you (sg.)” as the subject. The subject here is <i>amor</i>."
          },
          clues: [
            { say: "Others love you: it is not your own love.", eliminates: "tuus" },
            { say: "The subject is <i>amor</i>, not “you (sg.)”.", eliminates: "tū" }
          ],
          why: "Ask who feels it: others, toward you. A feeling toward you takes the genitive <b>tuī</b>: <i>amor tuī</i>, “love for you (sg.)”. <i>Amor tuus</i> is your own love." }
      ]
    },

    /* ============================ FILE 2 ============================ */
    {
      id: "c11-nos", n: 2, title: "More Than One: nōs, vōs",
      blurb: "nōs and vōs: “we”, “us”, and “you” when you are many.",
      briefing: [
        { mood: "wave",
          say: "More than one: <i>nōs</i>, “we”, and <i>vōs</i>, “you (pl.)”." },
        { mood: "point", show: "recap",
          say: "<i>nōs, nostrum, nōbīs, nōs, nōbīs</i>; <i>vōs, vestrum, vōbīs, vōs, vōbīs</i>." },
        { mood: "think",
          say: "Two pairs look alike: <i>nōs</i> is “we” and “us”; <i>nōbīs</i> is “to us” and “from us”. The rest of the sentence tells." },
        { mood: "point",
          say: "<i>Cum</i> goes on the end again: <i>nōbīscum</i>, <i>vōbīscum</i>." },
        { mood: "search", point: "notebook", chart: "c11-ego-tu",
          say: "“One of us” is <i>ūnus nostrum</i>. And “our” is still the describing word <i>noster</i>. The chart is in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "nōs, vōs: we, you (pl.)" },
          { k: "gen", text: "nostrum, vestrum: ūnus nostrum, one of us" },
          { k: "gen", text: "nostrī, vestrī: timor nostrī, fear of us" },
          { k: "dat", text: "nōbīs, vōbīs: to us, to you (pl.)" },
          { k: "acc", text: "nōs, vōs: us, you (pl.), as the object" },
          { k: "abl", text: "nōbīs, vōbīs: nōbīscum, vōbīscum, with us, with you (pl.)" }
        ]
      },
      questions: [
        { id: "c11-nos-1", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>We</u> remain; you (pl.) flee.”" + GAP_PROMPT,
          words: [T(pr("Nōs", "nom", "ego", "we")), P(v("manēmus", "(re)maneō", "we remain"), ";"), pr("vōs", "nom", "tū", "you (pl.)"), P(v("fugitis", "fugiō", "you (pl.) flee"), ".")],
          translation: "<b>We</b> remain; you (pl.) flee.",
          options: forms(["nōs", "nōbīs", "nostrum", "ego"]), answer: "nōs",
          whyNot: {
            "nōbīs": "<i>Nōbīs</i> means “to us” or “from us”. Here we do the remaining: the subject.",
            "nostrum": "<i>Nostrum</i> means “of us”, as in <i>ūnus nostrum</i>. Here we are the subject.",
            "ego": "<i>Ego</i> is one person, “I”. <i>Manēmus</i> says “we”: <b>-mus</b>."
          },
          clues: [
            { say: "<i>Manēmus</i> ends in <b>-mus</b>: “we”.", eliminates: "ego" },
            { say: "We are the ones who remain: the subject.", eliminates: "nōbīs" }
          ],
          why: "Ask who remains: we, the subject: <b>nōs</b>. <i>Manēmus</i> already says “we”; <i>nōs</i> adds the contrast with <i>vōs</i>: we remain, but you (pl.) flee." },
        { id: "c11-nos-2", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>You</u> (pl.) will come; we will remain.”" + GAP_PROMPT,
          words: [T(pr("Vōs", "nom", "tū", "you (pl.)")), P(v("veniētis", "veniō", "you (pl.) will come"), ";"), pr("nōs", "nom", "ego", "we"), P(v("manēbimus", "(re)maneō", "we will remain"), ".")],
          translation: "<b>You</b> (pl.) will come; we will remain.",
          options: forms(["vōs", "vōbīs", "tū", "vestrum"]), answer: "vōs",
          whyNot: {
            "vōbīs": "<i>Vōbīs</i> means “to you (pl.)” or “from you (pl.)”. Here you do the coming: the subject.",
            "tū": "<i>Tū</i> is one person. <i>Veniētis</i> ends in <b>-tis</b>: more than one.",
            "vestrum": "<i>Vestrum</i> means “of you (pl.)”, as in <i>nēmō vestrum</i>. Here you are the subject."
          },
          clues: [
            { say: "<i>Veniētis</i>: <b>-tis</b> is “you (pl.)”, more than one.", eliminates: "tū" },
            { say: "You do the coming: the subject.", eliminates: "vōbīs" }
          ],
          why: "Ask who comes: you (pl.), the subject: <b>vōs</b>. <i>Veniētis</i> already says it with <b>-tis</b>; <i>vōs</i> adds the contrast with <i>nōs</i>." },
        { id: "c11-nos-3", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Magister", "nom", "magister"), T(pr("nōs", "acc", "ego", "we, us")), BENE(), P(v("docet", "doceō", "teaches"), ".")],
          translation: "The teacher teaches <b>us</b> well.",
          options: cases(["acc", "nom", "dat", "abl"]), answer: "acc",
          whyNot: {
            nom: "<i>Nōs</i> is “we” too, but <i>docet</i> has one doer, the teacher.",
            dat: "The dative, “to us”, would be <i>nōbīs</i>. The form here is <i>nōs</i>.",
            abl: "The ablative would be <i>nōbīs</i>, as in <i>sine nōbīs</i>. The form here is <i>nōs</i>."
          },
          clues: [
            { say: "<i>Docet</i> has one doer: the teacher.", eliminates: "nom" },
            { say: "<i>Nōbīs</i> is the dative and the ablative.", eliminates: "dat" }
          ],
          why: "Ask who is taught: us, the object, so <b>accusative</b>. <i>Nōs</i> is “we” or “us”: <i>docet</i> already has its subject, the teacher." },
        { id: "c11-nos-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The consul is calling <u>you</u> (pl.).”" + GAP_PROMPT,
          words: [n("Cōnsul", "nom", "cōnsul"), T(pr("vōs", "acc", "tū", "you (pl.)")), P(v("vocat", "vocō", "is calling"), ".")],
          translation: "The consul is calling <b>you</b> (pl.).",
          options: forms(["vōs", "vōbīs", "tē", "vestrum"]), answer: "vōs",
          whyNot: {
            "vōbīs": "<i>Vōbīs</i> means “to you (pl.)”. You are the ones called: the object.",
            "tē": "<i>Tē</i> is one person. The English says (pl.).",
            "vestrum": "<i>Vestrum</i> means “of you (pl.)”, as in <i>nēmō vestrum</i>. Here you are called: the object."
          },
          clues: [
            { say: "More than one: (pl.).", eliminates: "tē" },
            { say: "You are called: the object.", eliminates: "vōbīs" }
          ],
          why: "Ask who is called: you (pl.), the object. <b>Vōs</b> is both the subject and the object form. <i>Cōnsul</i> is new: one of the two leaders of Rome." },
        { id: "c11-nos-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The king gives <u>us</u> peace.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), T(pr("nōbīs", "dat", "ego", "to us")), n("pācem", "acc", "pāx"), P(v("dat", "dō", "gives"), ".")],
          translation: "The king gives <b>us</b> peace.",
          options: forms(["nōbīs", "nōs", "nostrum", "mihi"]), answer: "nōbīs",
          whyNot: {
            "nōs": "<i>Nōs</i> is “we”, or “us” as the object. Here peace is the object; we receive it.",
            "nostrum": "<i>Nostrum</i> means “of us”, as in <i>ūnus nostrum</i>. Here we receive the peace: “to us”.",
            "mihi": "<i>Mihi</i> is “to me”: one person. The English says “us”, more than one."
          },
          clues: [
            { say: "Peace is given, and we receive it: “to us”.", eliminates: "nōs" },
            { say: "“Us”: more than one.", eliminates: "mihi" }
          ],
          why: "Ask who receives the peace: we do. The one who receives takes the dative: <b>nōbīs</b>, “to us”." },
        { id: "c11-nos-6", type: "choice", shuffle: true, gap: true,
          prompt: "“I am telling <u>you</u> (pl.) the truth.”" + GAP_PROMPT,
          words: [T(pr("Vōbīs", "dat", "tū", "to you (pl.)")), n("vēritātem", "acc", "vēritās"), P(v("dīcō", "dīcō", "I am telling"), ".")],
          translation: "I am telling <b>you</b> (pl.) the truth.",
          options: forms(["vōbīs", "vōs", "vestrum", "tibi"]), answer: "vōbīs",
          whyNot: {
            "vōs": "<i>Vōs</i> is “you (pl.)” as the subject or the object. But the truth is the object; you receive it.",
            "vestrum": "<i>Vestrum</i> means “of you (pl.)”, as in <i>nēmō vestrum</i>. Here the truth is told to you.",
            "tibi": "<i>Tibi</i> is “to you (sg.)”, one person. The English says (pl.)."
          },
          clues: [
            { say: "The truth is told; you receive it: “to you (pl.)”.", eliminates: "vōs" },
            { say: "More than one: (pl.).", eliminates: "tibi" }
          ],
          why: "Ask who receives the truth: you (pl.). The one who receives takes the dative: <b>vōbīs</b>, “to you (pl.)”. The truth, <i>vēritātem</i>, is the object." },
        { id: "c11-nos-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The poets are dining <u>with us</u> today.”" + GAP_PROMPT,
          words: [n("Poētae", "nom", "poēta"), HODIE(), T(pr("nōbīscum", "abl", "ego", "with us")), P(v("cēnant", "cēnō", "are dining"), ".")],
          translation: "The poets are dining <b>with us</b> today.",
          options: forms(["nōbīscum", "cum nōbīs", "vōbīscum", "nōbīs"]), answer: "nōbīscum",
          whyNot: {
            "cum nōbīs": "With <i>nōbīs</i>, <i>cum</i> goes on the end: <i>nōbīscum</i>.",
            "vōbīscum": "<i>Vōbīscum</i> is “with you (pl.)”. The English says “with us”.",
            "nōbīs": "<i>Nōbīs</i> alone is “to us” or “from us”. “With us” needs <i>cum</i> on the end."
          },
          clues: [
            { say: "With <i>nōbīs</i>, <i>cum</i> goes on the end.", eliminates: "cum nōbīs" },
            { say: "“With us”, not “with you (pl.)”.", eliminates: "vōbīscum" }
          ],
          why: "Find “with”: that is <i>cum</i>. With <i>mē</i>, <i>tē</i>, <i>nōbīs</i> and <i>vōbīs</i>, <i>cum</i> goes on the end: <b>nōbīscum</b>, “with us”." },
        { id: "c11-nos-8", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [SINE(true), T(AFTER(pr("vōbīs", "abl", "tū", "you (pl.)"), "sine")), INF("vincere", "vincō", "to conquer"), NON(), P(v("possumus", "possum", "we can"), ".")],
          translation: "We cannot conquer without <b>you</b> (pl.).",
          options: cases(["abl", "dat", "acc", "gen"]), answer: "abl",
          whyNot: {
            dat: "<i>Vōbīs</i> is the dative too, but <i>sine</i> takes the ablative.",
            acc: "The accusative, the object form, would be <i>vōs</i>. The form here is <i>vōbīs</i>, after <i>sine</i>.",
            gen: "The genitive, “of you (pl.)”, would be <i>vestrum</i> or <i>vestrī</i>. Here <i>sine</i> stands in front."
          },
          clues: [
            { say: "<i>Sine</i> takes the ablative.", eliminates: "dat" },
            { say: "The object form is <i>vōs</i>.", eliminates: "acc" }
          ],
          why: "Look at the word in front: <i>sine</i>, “without”, takes the <b>ablative</b>: <i>sine vōbīs</i>. <i>Vōbīs</i> is dative or ablative; <i>sine</i> tells which." },
        { id: "c11-nos-9", type: "choice", shuffle: true, gap: true,
          prompt: "“One <u>of us</u> will find the road.”" + GAP_PROMPT,
          words: [n("Ūnus", "nom", "ūnus"), T(pr("nostrum", "gen", "ego", "of us")), n("viam", "acc", "via"), P(v("inveniet", "inveniō", "will find"), ".")],
          translation: "One <b>of us</b> will find the road.",
          options: forms(["nostrum", "noster", "nōs", "nōbīs"]), answer: "nostrum",
          whyNot: {
            "noster": "<i>Noster</i> is “our”, a describing word. “One of us” needs the genitive <i>nostrum</i>.",
            "nōs": "<i>Nōs</i> is “we” or “us”, the subject or the object. Here “us” is the group that <i>ūnus</i> comes from.",
            "nōbīs": "<i>Nōbīs</i> means “to us” or “from us”. Here “us” is a group: “one of us”."
          },
          clues: [
            { say: "“Our” is a describing word; here we need “of us”.", eliminates: "noster" },
            { say: "<i>Ūnus</i> is the subject: “us” is the group it comes from.", eliminates: "nōs" }
          ],
          why: "Ask: one taken from which group? Us. A part of a group takes the genitive <b>nostrum</b>: <i>ūnus nostrum</i>, “one of us”. “Our” is <i>noster</i>." },
        { id: "c11-nos-10", type: "choice", shuffle: true, gap: true,
          prompt: "“No one <u>of you</u> (pl.) is mistaken.”" + GAP_PROMPT,
          words: [n("Nēmō", "nom", "nēmō"), T(pr("vestrum", "gen", "tū", "of you (pl.)")), P(v("errat", "errō", "is mistaken"), ".")],
          translation: "No one <b>of you</b> (pl.) is mistaken.",
          options: forms(["vestrum", "vester", "vōs", "vōbīs"]), answer: "vestrum",
          whyNot: {
            "vester": "<i>Vester</i> is “your”, a describing word. “Of you (pl.)” here is <i>vestrum</i>.",
            "vōs": "<i>Vōs</i> is “you (pl.)”, the subject or the object. Here “you” is the group that no one comes from.",
            "vōbīs": "<i>Vōbīs</i> means “to you (pl.)” or “from you (pl.)”. Here “you” is a group: “no one of you”."
          },
          clues: [
            { say: "“Your” is a describing word; we need “of you (pl.)”.", eliminates: "vester" },
            { say: "<i>Nēmō</i> is the subject; “you (pl.)” is the group.", eliminates: "vōs" }
          ],
          why: "Ask: no one from which group? You (pl.). A part of a group takes the genitive <b>vestrum</b>, like <i>ūnus nostrum</i>. <i>Nēmō</i> is new: “no one”." },
        { id: "c11-nos-11", type: "choice", shuffle: true, gap: true,
          prompt: "“Fear <u>of us</u> is great (others fear us).”" + GAP_PROMPT,
          words: [n("Timor", "nom", "timor"), T(pr("nostrī", "gen", "ego", "of us")), PR(n("magnus", "pred", "magnus"), "Timor", "is"), P(v("est", "sum", "is"), ".")],
          translation: "Fear <b>of us</b> is great (others fear us).",
          options: forms(["nostrī", "nostrum", "noster", "nōs"]), answer: "nostrī",
          whyNot: {
            "nostrum": "<i>Nostrum</i> names a group that a part is taken from: <i>ūnus nostrum</i>. A fear of us is <i>nostrī</i>.",
            "noster": "<i>Timor noster</i> is “our fear”, the fear we feel. Here others fear us.",
            "nōs": "<i>Nōs</i> is “we” or “us”, the subject or the object. Here “of us” goes with the noun <i>timor</i>."
          },
          clues: [
            { say: "No part is taken from a group here: no “one of us”.", eliminates: "nostrum" },
            { say: "Others fear us: it is not our own fear.", eliminates: "noster" }
          ],
          why: "Ask who fears: others, toward us. A feeling toward us takes <b>nostrī</b>: <i>timor nostrī</i>. A part of a group takes <i>nostrum</i>; <i>timor noster</i> is our own fear." },
        { id: "c11-nos-12", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Our</u> country is beautiful.”" + GAP_PROMPT,
          words: [n("Patria", "nom", "patria"), T(A(n("nostra", "nom", "noster"), "Patria")), PR(n("pulchra", "pred", "pulcher"), "Patria", "is"), P(v("est", "sum", "is"), ".")],
          translation: "<b>Our</b> country is beautiful.",
          options: forms(["nostra", "nostrum", "nostrī", "nōs"]), answer: "nostra",
          whyNot: {
            "nostrum": "As “of us”, <i>nostrum</i> never says who owns. As a form of <i>noster</i> it is not feminine.",
            "nostrī": "As “of us”, <i>nostrī</i> never says who owns. As a form of <i>noster</i> it does not fit <i>patria</i>.",
            "nōs": "<i>Nōs</i> is “we” or “us”. “Our” is a describing word that agrees with <i>patria</i>."
          },
          clues: [
            { say: "“Our” is a describing word that agrees with <i>patria</i>.", eliminates: "nōs" },
            { say: "<i>Patria</i> is feminine: look for <b>-a</b>.", eliminates: "nostrum" }
          ],
          why: "Find the thing owned: <i>patria</i>, feminine. “Our” is <i>noster</i>, which agrees with it: <b>nostra</b>. The genitives <i>nostrum</i>, <i>nostrī</i> never say who owns." }
      ]
    },

    /* ============================ FILE 3 ============================ */
    {
      id: "c11-is-ea-id", n: 3, title: "He, She, It: is, ea, id",
      blurb: "is, ea, id: he, she, it, and they.",
      briefing: [
        { mood: "wave",
          say: "For “he, she, it” Latin has <i>is, ea, id</i>." },
        { mood: "point", show: "recap",
          say: "Subject forms: <i>is</i> he, <i>ea</i> she, <i>id</i> it. Object forms: <i>eum</i> him, <i>eam</i> her, <i>id</i> it." },
        { mood: "think",
          say: "More than one: <i>eī, eae, ea</i>, “they”; <i>eōs, eās, ea</i>, “them”. Apart from <i>is</i> and <i>id</i>, these endings are the ones of <i>magnus</i>." },
        { mood: "point",
          say: "“It” follows the Latin noun: a rose is <i>eam</i>, a book <i>eum</i>, a gift <i>id</i>." },
        { mood: "search", point: "notebook", chart: "c11-is-ea-id",
          say: "Before a noun the same word points, more softly than <i>hic</i> and <i>ille</i>: <i>is liber</i>, “this book” or “that book”. The chart is in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "is, ea, id: he, she, it" },
          { k: "acc", text: "eum, eam, id: him, her, it" },
          { k: "nom", text: "more than one: eī, eae, ea: they" },
          { k: "acc", text: "more than one: eōs, eās, ea: them" }
        ]
      },
      questions: [
        { id: "c11-is-1", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>He</u> gives me a book.”" + GAP_PROMPT,
          words: [T(pr("Is", "nom", "is", "he")), pr("mihi", "dat", "ego", "to me"), n("librum", "acc", "liber"), P(v("dat", "dō", "gives"), ".")],
          translation: "<b>He</b> gives me a book.",
          options: forms(["is", "ea", "id", "eum"]), answer: "is",
          whyNot: {
            "ea": "<i>Ea</i> is “she”, or “those things”. The English says “he”: a man.",
            "id": "<i>Id</i> is “it”, neuter: a thing. The English says “he”: a man.",
            "eum": "<i>Eum</i> is the object form, “him”. Here he does the giving."
          },
          clues: [
            { say: "A man is meant: “he”.", eliminates: "ea" },
            { say: "He gives: the subject.", eliminates: "eum" }
          ],
          why: "Ask who gives: “he”, a man, the subject. Masculine and nominative: <b>is</b>. The gender says who: <i>is</i> he, <i>ea</i> she, <i>id</i> it." },
        { id: "c11-is-2", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>That</u> woman is my sister.”" + GAP_PROMPT,
          words: [T(A(pr("Ea", "nom", "is", "this, that"), "fēmina")), n("fēmina", "nom", "fēmina"), PR(n("soror", "pred", "soror"), "fēmina", "is"), A(n("mea", "pred", "meus"), "soror"), P(v("est", "sum", "is"), ".")],
          translation: "<b>That</b> woman is my sister.",
          options: forms(["ea", "is", "id", "eam"]), answer: "ea",
          whyNot: {
            "is": "<i>Is</i> is masculine. <i>Fēmina</i> is feminine.",
            "id": "<i>Id</i> is neuter, as in <i>id dōnum</i>. <i>Fēmina</i> is feminine.",
            "eam": "<i>Eam</i> is the object form. The woman is the subject."
          },
          clues: [
            { say: "<i>Fēmina</i> is feminine.", eliminates: "is" },
            { say: "The woman is the subject of <i>est</i>.", eliminates: "eam" }
          ],
          why: "Find the noun: <i>fēmina</i>, feminine, the subject. Before a noun, <i>is, ea, id</i> means “this” or “that” and agrees with it: <b>ea fēmina</b>, “that woman”." },
        { id: "c11-is-3", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>That</u> plan is good.”" + GAP_PROMPT,
          words: [T(A(pr("Id", "nom", "is", "this, that"), "cōnsilium")), n("cōnsilium", "nom", "cōnsilium"), PR(n("bonum", "pred", "bonus"), "cōnsilium", "is"), P(v("est", "sum", "is"), ".")],
          translation: "<b>That</b> plan is good.",
          options: forms(["id", "is", "ea", "eum"]), answer: "id",
          whyNot: {
            "is": "<i>Is</i> is masculine. <i>Cōnsilium</i> is neuter: <i>cōnsilium, cōnsiliī</i>, n.",
            "ea": "<i>Ea</i> is feminine, or neuter plural, “those things”. One plan is singular.",
            "eum": "<i>Eum</i> is the masculine object form. The plan is neuter and the subject."
          },
          clues: [
            { say: "<i>Cōnsilium, cōnsiliī</i> is <b>n.</b>", eliminates: "is" },
            { say: "One plan: singular.", eliminates: "ea" }
          ],
          why: "Read the entry: <i>cōnsilium</i> is neuter (n.). Before it, “that” is <b>id</b>: <i>id cōnsilium</i>. Like <i>illud</i>, <i>id</i> is the subject or the object form." },
        { id: "c11-is-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The queen is calling <u>him</u>.”" + GAP_PROMPT,
          words: [n("Rēgīna", "nom", "rēgīna"), T(pr("eum", "acc", "is", "him")), P(v("vocat", "vocō", "is calling"), ".")],
          translation: "The queen is calling <b>him</b>.",
          options: forms(["eum", "eam", "id", "is"]), answer: "eum",
          whyNot: {
            "eam": "<i>Eam</i> is “her”, feminine. The English says “him”: a man.",
            "id": "<i>Id</i> is “it”, neuter. The English says “him”: a man.",
            "is": "<i>Is</i> is the subject form, “he”. The queen is the subject."
          },
          clues: [
            { say: "A man is meant: “him”.", eliminates: "eam" },
            { say: "The queen calls, and he is called.", eliminates: "is" }
          ],
          why: "Ask who is called: him, a man, the object. The masculine object form is <b>eum</b>, with <b>-um</b> like <i>magnum</i>." },
        { id: "c11-is-5", type: "choice", shuffle: true, gap: true,
          prompt: "“I see the rose and praise <u>it</u>.”" + GAP_PROMPT,
          words: [n("Rosam", "acc", "rosa"), v("videō", "videō", "I see"), ET(), T(pr("eam", "acc", "is", "her, it")), P(v("laudō", "laudō", "I praise"), ".")],
          translation: "I see the rose and praise <b>it</b>.",
          options: forms(["eam", "id", "eum", "ea"]), answer: "eam",
          whyNot: {
            "id": "In English it is “it”, but <i>rosa</i> is feminine, so Latin says <i>eam</i>.",
            "eum": "<i>Eum</i> is masculine, as for <i>liber</i>. <i>Rosa</i> is feminine.",
            "ea": "As “she”, <i>ea</i> is the subject form. The rose is praised: the object."
          },
          clues: [
            { say: "“It” stands for <i>rosam</i>, and <i>rosa</i> is feminine.", eliminates: "id" },
            { say: "The rose is praised: the object.", eliminates: "ea" }
          ],
          why: "Find the noun “it” stands for: <i>rosam</i>, feminine. “It” follows the Latin noun’s gender: here the feminine object form, <b>eam</b>. A book would be <i>eum</i>." },
        { id: "c11-is-6", type: "choice", shuffle: true, gap: true,
          prompt: "“I do not understand <u>it</u> (that thing).”" + GAP_PROMPT,
          words: [T(pr("Id", "acc", "is", "it")), NON(), P(v("intellegō", "intellegō", "I understand"), ".")],
          translation: "I do not understand <b>it</b> (that thing).",
          options: forms(["id", "eum", "eam", "is"]), answer: "id",
          whyNot: {
            "eum": "<i>Eum</i> is “him”, or a masculine thing. No noun is named here: just “that thing”.",
            "eam": "<i>Eam</i> is “her”, or a feminine thing. No noun is named here: just “that thing”.",
            "is": "<i>Is</i> is the subject form, “he”. <i>Intellegō</i> says “I”."
          },
          clues: [
            { say: "A thing, and no noun named: neuter.", eliminates: "eum" },
            { say: "<i>Intellegō</i>: I understand. “It” is the object.", eliminates: "is" }
          ],
          why: "Look for the noun “it” stands for: none. A thing with no noun is neuter: <b>id</b>, the same as subject or object. <i>Intellegō</i> is new: “I understand”." },
        { id: "c11-is-7", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>They</u> (those men) are coming with us.”" + GAP_PROMPT,
          words: [T(pr("Eī", "nom", "is", "they")), pr("nōbīscum", "abl", "ego", "with us"), P(v("veniunt", "veniō", "are coming"), ".")],
          translation: "<b>They</b> (those men) are coming with us.",
          options: forms(["eī", "eae", "ea", "eōs"]), answer: "eī",
          whyNot: {
            "eae": "<i>Eae</i> is “they”, those women. Here men are meant.",
            "ea": "<i>Ea</i> is “those things”, or “she”. Here men are meant.",
            "eōs": "<i>Eōs</i> is the object form, “them”. The men are the subject."
          },
          clues: [
            { say: "Men are meant: masculine.", eliminates: "eae" },
            { say: "They come: the subject.", eliminates: "eōs" }
          ],
          why: "Ask who comes: those men, the subject. Masculine plural subject: <b>eī</b>, like <i>bonī</i>. Women would be <i>eae</i>, things <i>ea</i>." },
        { id: "c11-is-8", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>They</u> (those women) are sending a letter.”" + GAP_PROMPT,
          words: [T(pr("Eae", "nom", "is", "they")), n("litterās", "acc", "litterae"), P(v("mittunt", "mittō", "are sending"), ".")],
          translation: "<b>They</b> (those women) are sending a letter.",
          options: forms(["eae", "eī", "ea", "eās"]), answer: "eae",
          whyNot: {
            "eī": "As “they”, <i>eī</i> means those men. Here women are meant.",
            "ea": "<i>Ea</i> is “she”, one woman, or “those things”. Here the doers are women, more than one.",
            "eās": "<i>Eās</i> is the object form, “them”. The women are the subject."
          },
          clues: [
            { say: "Women are meant: feminine.", eliminates: "eī" },
            { say: "They send: the subject.", eliminates: "eās" }
          ],
          why: "Ask who sends: those women, the subject. Feminine plural subject: <b>eae</b>, like <i>bonae</i>. <i>Mittunt</i> is new: “they send”." },
        { id: "c11-is-9", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Cōnsul", "nom", "cōnsul"), T(pr("ea", "acc", "is", "those things")), P(v("dīcit", "dīcō", "says"), ".")],
          translation: "The consul says <b>those things</b>.",
          options: cases(["acc", "nom", "abl", "gen"]), answer: "acc",
          whyNot: {
            nom: "<i>Ea</i> can be “she”, but the consul is the subject: he says those things.",
            abl: "The ablative would be <i>eā</i>, with a long ā, or <i>eīs</i>. This <i>ea</i> has a short a.",
            gen: "“Of them” would be <i>eōrum</i>; “of her”, <i>eius</i>. No “of” is in the English."
          },
          clues: [
            { say: "<i>Cōnsul</i> is the subject: he says.", eliminates: "nom" },
            { say: "<i>Ea</i> has no long mark: it is not <i>eā</i>.", eliminates: "abl" }
          ],
          why: "Ask what the consul says: “those things”, the object, so <b>accusative</b>. With no noun, <i>ea</i> can be neuter plural, “those things”, or “she”." },
        { id: "c11-is-10", type: "choice", shuffle: true, gap: true,
          prompt: "“I will send <u>them</u> (the boys) to you (sg.).”" + GAP_PROMPT,
          words: [T(pr("Eōs", "acc", "is", "them")), AD(), AFTER(pr("tē", "acc", "tū", "you (sg.)"), "ad"), P(v("mittam", "mittō", "I will send"), ".")],
          translation: "I will send <b>them</b> (the boys) to you (sg.).",
          options: forms(["eōs", "eās", "ea", "eī"]), answer: "eōs",
          whyNot: {
            "eās": "<i>Eās</i> is “them” for women or girls. Boys are masculine.",
            "ea": "<i>Ea</i> as “them” is for things: neuter. Boys are masculine.",
            "eī": "As “they”, <i>eī</i> is the subject form. <i>Mittam</i> says “I”: the boys are the object."
          },
          clues: [
            { say: "Boys are meant: masculine.", eliminates: "eās" },
            { say: "I send, and the boys are sent: the object.", eliminates: "eī" }
          ],
          why: "Ask who is sent: the boys, the object. Masculine plural object: <b>eōs</b>, like <i>bonōs</i>. <i>Mittam</i> is “I will send”, like <i>agam</i>." },
        { id: "c11-is-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The girls are coming; I hear <u>them</u>.”" + GAP_PROMPT,
          words: [n("Puellae", "nom", "puella"), P(v("veniunt", "veniō", "are coming"), ";"), T(pr("eās", "acc", "is", "them")), P(v("audiō", "audiō", "I hear"), ".")],
          translation: "The girls are coming; I hear <b>them</b>.",
          options: forms(["eās", "eōs", "ea", "eae"]), answer: "eās",
          whyNot: {
            "eōs": "<i>Eōs</i> is masculine. The girls are feminine.",
            "ea": "<i>Ea</i> as “them” is neuter, for things. “Them” here means the girls.",
            "eae": "<i>Eae</i> is the subject form. I hear: the girls are the object."
          },
          clues: [
            { say: "“Them” means the girls: feminine.", eliminates: "eōs" },
            { say: "I hear them: the object.", eliminates: "eae" }
          ],
          why: "Find who “them” is: <i>puellae</i>, feminine. “Them” takes that noun’s gender; as the object it is <b>eās</b>, like <i>bonās</i>." }
      ]
    },

    /* ============================ FILE 4 ============================ */
    {
      id: "c11-eius", n: 4, title: "His, Her, Their: eius, eōrum", notebook: "c11-is-ea-id",
      blurb: "eius is his, her and its; eōrum and eārum are their.",
      briefing: [
        { mood: "wave",
          say: "For now, “his”, “her” and “its” for an owner are all one word: <i>eius</i>, the genitive of <i>is, ea, id</i>." },
        { mood: "point", show: "recap",
          say: "<i>Eius</i> means “of him, of her, of it”, so it never changes with the thing owned: <i>liber eius</i>, <i>fīlia eius</i>, <i>fīliās eius</i>." },
        { mood: "think",
          say: "“Their” is <i>eōrum</i> for men or a mixed group, <i>eārum</i> for women. The owners decide." },
        { mood: "point",
          say: "“To him” and “to her” are both <i>eī</i>. Careful: <i>eī</i> is also “they”. “To them” is <i>eīs</i>." },
        { mood: "search", point: "notebook", chart: "c11-is-ea-id",
          say: "With these words <i>cum</i> stands in front as usual: <i>cum eō</i>, <i>cum eā</i>, <i>cum eīs</i>. The chart of <i>is</i> is in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "gen", text: "eius: his, her, its (one owner)" },
          { k: "gen", text: "eōrum, eārum: their (the owners decide)" },
          { k: "dat", text: "eī: to him, to her; eīs: to them" },
          { k: "abl", text: "eō, eā, eīs: cum eō, with him; cum eīs, with them" }
        ]
      },
      questions: [
        { id: "c11-eius-1", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>His</u> book is good.”" + GAP_PROMPT,
          words: [n("Liber", "nom", "liber"), T(pr("eius", "gen", "is", "his, her, its")), PR(n("bonus", "pred", "bonus"), "Liber", "is"), P(v("est", "sum", "is"), ".")],
          translation: "<b>His</b> book is good.",
          options: forms(["eius", "eum", "eī", "eōrum"]), answer: "eius",
          whyNot: {
            "eum": "<i>Eum</i> is “him”, the object form. Here he owns the book: “of him”.",
            "eī": "<i>Eī</i> is “to him, to her, to it”, or “they”. “His” says who owns: “of him”.",
            "eōrum": "<i>Eōrum</i> is “their”: more than one owner."
          },
          clues: [
            { say: "One owner: “his”.", eliminates: "eōrum" },
            { say: "“His” says who owns: the genitive, “of him”.", eliminates: "eum" }
          ],
          why: "Ask whose book: his, one owner. Here “his” is the genitive of <i>is</i>: <b>eius</b>, “of him”, after the thing owned: <i>liber eius</i>." },
        { id: "c11-eius-2", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Her</u> brother is a consul.”" + GAP_PROMPT,
          words: [n("Frāter", "nom", "frāter"), T(pr("eius", "gen", "is", "his, her, its")), PR(n("cōnsul", "pred", "cōnsul"), "Frāter", "is"), P(v("est", "sum", "is"), ".")],
          translation: "<b>Her</b> brother is a consul.",
          options: forms(["eius", "eam", "eae", "eā"]), answer: "eius",
          whyNot: {
            "eam": "<i>Eam</i> is “her” as the object, as in “I see her”. Here she is the owner.",
            "eae": "One <i>eius</i> serves every gender. <i>Eae</i> is “they”, those women.",
            "eā": "<i>Eā</i> is the ablative, as in <i>cum eā</i>, “with her”. Here she owns the brother."
          },
          clues: [
            { say: "She owns: not “I see her”, but “her brother”.", eliminates: "eam" },
            { say: "<i>Eius</i> serves “his”, “her” and “its”.", eliminates: "eae" }
          ],
          why: "Ask whose brother: hers, one owner. The genitive <b>eius</b> serves “his”, “her” and “its”: <i>frāter eius</i>. The story tells whose." },
        { id: "c11-eius-3", type: "choice", shuffle: true, gap: true,
          prompt: "“I praise <u>his</u> daughters.”" + GAP_PROMPT,
          words: [n("Fīliās", "acc", "fīlia"), T(pr("eius", "gen", "is", "his, her, its")), P(v("laudō", "laudō", "I praise"), ".")],
          translation: "I praise <b>his</b> daughters.",
          options: forms(["eius", "eās", "eārum", "eam"]), answer: "eius",
          whyNot: {
            "eās": "<i>Eās</i> copies <i>fīliās</i>, but <i>eās</i> is “them”. Here “his” means “of him”: <i>eius</i>.",
            "eārum": "<i>Eārum</i> is “their”, of women. Here one man owns.",
            "eam": "<i>Eam</i> is “her”, the object form. Here a man owns: “his”."
          },
          clues: [
            { say: "<i>Eius</i> never copies the thing owned.", eliminates: "eās" },
            { say: "One owner, a man: “his”.", eliminates: "eārum" }
          ],
          why: "Ask who owns: one man, “his”. <b>Eius</b> follows the owner, not the daughters: <i>fīliās eius</i>. <i>Meus</i> agrees with the thing owned: <i>fīliās meās</i>." },
        { id: "c11-eius-4", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Their</u> books are new (the girls’ books).”" + GAP_PROMPT,
          words: [n("Librī", "nom", "liber"), T(pr("eārum", "gen", "is", "their")), PR(n("novī", "pred", "novus"), "Librī", "are"), P(v("sunt", "sum", "are"), ".")],
          translation: "<b>Their</b> books are new (the girls’ books).",
          options: forms(["eārum", "eōrum", "eius", "eās"]), answer: "eārum",
          whyNot: {
            "eōrum": "<i>Eōrum</i> is masculine like <i>librī</i>, but the owners decide, and they are girls: <i>eārum</i>.",
            "eius": "<i>Eius</i> is “his, her, its”: one owner. The girls are more than one.",
            "eās": "<i>Eās</i> is “them”, the object form. The girls own the books: “of them”."
          },
          clues: [
            { say: "The owners decide: girls, feminine.", eliminates: "eōrum" },
            { say: "More than one owner: “their”.", eliminates: "eius" }
          ],
          why: "Ask who owns: the girls, feminine, more than one. Feminine owners take <b>eārum</b>, “of them”, like <i>puellārum</i>. The owners decide, not <i>librī</i>." },
        { id: "c11-eius-5", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Their</u> friend (the boys’) will come tomorrow.”" + GAP_PROMPT,
          words: [n("Amīca", "nom", "amīcus"), T(pr("eōrum", "gen", "is", "their")), CRAS(), P(v("veniet", "veniō", "will come"), ".")],
          translation: "<b>Their</b> friend (the boys’) will come tomorrow.",
          options: forms(["eōrum", "eārum", "eius", "eōs"]), answer: "eōrum",
          whyNot: {
            "eārum": "<i>Eārum</i> is feminine like <i>amīca</i>, but the owners decide, and they are boys: <i>eōrum</i>.",
            "eius": "<i>Eius</i> is “his, her, its”: one owner. The boys are more than one.",
            "eōs": "<i>Eōs</i> is “them”, the object form. The boys own the friend: “of them”."
          },
          clues: [
            { say: "The owners decide: boys, masculine.", eliminates: "eārum" },
            { say: "More than one owner: “their”.", eliminates: "eius" }
          ],
          why: "Ask who owns: the boys, masculine, more than one: <b>eōrum</b>, “of them”, like <i>puerōrum</i>. The friend is a girl, but the owners decide." },
        { id: "c11-eius-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher gives <u>her</u> a book.”" + GAP_PROMPT,
          words: [n("Magistra", "nom", "magister"), T(pr("eī", "dat", "is", "to him, to her")), n("librum", "acc", "liber"), P(v("dat", "dō", "gives"), ".")],
          translation: "The teacher gives <b>her</b> a book.",
          options: forms(["eī", "eam", "eius", "eae"]), answer: "eī",
          whyNot: {
            "eam": "<i>Eam</i> is the object form. Here the book is the object; she receives it.",
            "eius": "<i>Eius</i> means “of her”: “her” as an owner. Here she receives the book.",
            "eae": "“To her” has no <b>-ae</b>: <i>eī</i> serves every gender. <i>Eae</i> is “they”."
          },
          clues: [
            { say: "The book is given, and she receives it: “to her”.", eliminates: "eam" },
            { say: "In <i>is</i>, “to” never ends in <b>-ae</b>.", eliminates: "eae" }
          ],
          why: "Ask who receives the book: she does. The one who receives takes the dative: <b>eī</b>, “to her”, the same for him, her and it." },
        { id: "c11-eius-7", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [T(pr("Eī", "dat", "is", "to him, to her; they")), n("vēritātem", "acc", "vēritās"), P(v("dīcimus", "dīcō", "we tell"), ".")],
          translation: "We tell <b>him</b> the truth.",
          options: cases(["dat", "nom", "acc", "gen"]), answer: "dat",
          whyNot: {
            nom: "<i>Eī</i> can be “they”, but <i>dīcimus</i> says “we”: we are the subject.",
            acc: "The object form would be <i>eum</i>. The truth is the object.",
            gen: "The genitive, “of him”, would be <i>eius</i>. The form here is <i>eī</i>."
          },
          clues: [
            { say: "<i>Dīcimus</i>: we tell. “They” cannot be the subject.", eliminates: "nom" },
            { say: "“Of him” is <i>eius</i>.", eliminates: "gen" }
          ],
          why: "Ask who receives the truth: he does, so <b>dative</b>, “to him”. <i>Eī</i> can also be “they”, but <i>dīcimus</i> says “we”: not the subject." },
        { id: "c11-eius-8", type: "choice", shuffle: true, gap: true,
          prompt: "“I am coming with <u>him</u>.”" + GAP_PROMPT,
          words: [CUM(true), T(AFTER(pr("eō", "abl", "is", "him, it"), "cum")), P(v("veniō", "veniō", "I am coming"), ".")],
          translation: "I am coming with <b>him</b>.",
          options: forms(["eō", "eum", "eā", "eī"]), answer: "eō",
          whyNot: {
            "eum": "<i>Eum</i> is the object form. <i>Cum</i> takes the ablative.",
            "eā": "<i>Eā</i> is feminine: “with her”. The English says “him”.",
            "eī": "<i>Eī</i> is “to him, to her”, or “they”. After <i>cum</i> comes the ablative."
          },
          clues: [
            { say: "<i>Cum</i> takes the ablative.", eliminates: "eum" },
            { say: "A man is meant: “him”.", eliminates: "eā" }
          ],
          why: "Look at <i>cum</i>: it takes the ablative: <b>cum eō</b>, “with him”. With <i>is, ea, id</i>, <i>cum</i> stands in front; <i>mē</i>, <i>tē</i>, <i>nōbīs</i> and <i>vōbīs</i> take it on the end." },
        { id: "c11-eius-9", type: "choice", shuffle: true, gap: true,
          prompt: "“Many farmers live in <u>that</u> land.”" + GAP_PROMPT,
          words: [A(n("Multī", "nom", "multus"), "agricolae"), n("agricolae", "nom", "agricola"), IN(), T(A(pr("eā", "abl", "is", "this, that"), "terrā")), AFTER(n("terrā", "abl", "terra"), "in"), P(v("vīvunt", "vīvō", "live"), ".")],
          translation: "Many farmers live in <b>that</b> land.",
          options: forms(["eā", "ea", "eam", "eō"]), answer: "eā",
          whyNot: {
            "ea": "<i>Ea</i>, with a short a, is not the ablative. After <i>in</i>, “in”, comes the ablative <i>eā</i>.",
            "eam": "<i>Eam</i> is the object form. <i>In</i> with it would mean “into”.",
            "eō": "<i>Eō</i> is masculine or neuter. <i>Terra</i> is feminine."
          },
          clues: [
            { say: "<i>In</i>, “in”, takes the ablative: look for the long mark.", eliminates: "ea" },
            { say: "<i>Terra</i> is feminine.", eliminates: "eō" }
          ],
          why: "Look at <i>in</i>: meaning “in”, it takes the ablative, and <i>terra</i> is feminine: <b>in eā terrā</b>. The long ā of <i>eā</i> marks the ablative." },
        { id: "c11-eius-10", type: "choice", shuffle: true, gap: true,
          prompt: "“I will send <u>them</u> a letter.”" + GAP_PROMPT,
          words: [T(pr("Eīs", "dat", "is", "to them")), n("litterās", "acc", "litterae"), P(v("mittam", "mittō", "I will send"), ".")],
          translation: "I will send <b>them</b> a letter.",
          options: forms(["eīs", "eōs", "eōrum", "eī"]), answer: "eīs",
          whyNot: {
            "eōs": "<i>Eōs</i> is the object form. Here the letter is the object; they receive it.",
            "eōrum": "<i>Eōrum</i> means “their”, “of them”. Here they receive the letter: “to them”.",
            "eī": "<i>Eī</i> is “to him, to her”: one person. Or it is “they”."
          },
          clues: [
            { say: "The letter is sent, and they receive it: “to them”.", eliminates: "eōs" },
            { say: "“Them”: more than one.", eliminates: "eī" }
          ],
          why: "Ask who receives the letter: they do, more than one. “To them” is the dative plural: <b>eīs</b>, the same in every gender, like <i>magnīs</i>." },
        { id: "c11-eius-11", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [CUM(true), T(AFTER(pr("eīs", "abl", "is", "them"), "cum")), IN(), AFTER(n("agrō", "abl", "ager"), "in"), P(v("manēmus", "(re)maneō", "we remain"), ".")],
          translation: "We remain in the field with <b>them</b>.",
          options: cases(["abl", "dat", "acc", "gen"]), answer: "abl",
          whyNot: {
            dat: "<i>Eīs</i> is the dative too, but <i>cum</i> takes the ablative.",
            acc: "The accusative, the object form, would be <i>eōs</i> or <i>eās</i>. Here <i>cum</i> stands in front.",
            gen: "The genitive, “of them”, would be <i>eōrum</i> or <i>eārum</i>. Here <i>cum</i> stands in front."
          },
          clues: [
            { say: "<i>Cum</i> takes the ablative.", eliminates: "dat" },
            { say: "The object form is <i>eōs</i> or <i>eās</i>.", eliminates: "acc" }
          ],
          why: "Look at the word in front: <i>cum</i> takes the <b>ablative</b>: <i>cum eīs</i>, “with them”. <i>Eīs</i> is dative or ablative; <i>cum</i> tells which." }
      ]
    },

    /* ============================ FILE 5 ============================ */
    {
      id: "c11-idem", n: 5, title: "The Same: īdem, eadem, idem",
      blurb: "īdem, eadem, idem: is, ea, id with -dem on the end.",
      briefing: [
        { mood: "wave",
          say: "Put <b>-dem</b> on <i>is, ea, id</i> and you get “the same”: <i>īdem, eadem, idem</i>." },
        { mood: "point", show: "recap",
          say: "Mind the first letter: <i>īdem</i> with a long ī is masculine, <i>idem</i> with a short i is neuter." },
        { mood: "think",
          say: "The first part still changes like <i>is</i>: <i>eiusdem</i>, <i>eīdem</i>, <i>eōdem</i>, <i>eādem</i>." },
        { mood: "point",
          say: "And before <b>-dem</b>, m becomes n: <i>eundem</i>, <i>eandem</i>." },
        { mood: "search", point: "notebook", chart: "c11-idem",
          say: "The whole chart of <i>īdem</i> is in your <b>Notebook</b>. Let’s find the same things!" }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "īdem, eadem, idem: the same" },
          { k: "gen", text: "eiusdem: of the same (every gender)" },
          { k: "dat", text: "eīdem: to the same (every gender)" },
          { k: "acc", text: "eundem, eandem, idem: as the object" },
          { k: "abl", text: "eōdem, eādem, eōdem: in eōdem locō, in the same place" }
        ]
      },
      questions: [
        { id: "c11-idem-1", type: "choice", shuffle: true,
          prompt: "Which is “the same man”, as the subject?",
          options: forms(["īdem vir", "idem vir", "eadem vir", "eundem virum"]), answer: "īdem vir",
          whyNot: {
            "idem vir": "<i>Idem</i>, with a short i, is neuter, as in <i>idem nōmen</i>. <i>Vir</i> is masculine.",
            "eadem vir": "<i>Eadem</i> is feminine, as in <i>eadem puella</i>, or neuter plural. <i>Vir</i> is masculine, one man.",
            "eundem virum": "<i>Eundem virum</i> is the object form. The subject needs the nominative."
          },
          clues: [
            { say: "The masculine subject form has a long ī.", eliminates: "idem vir" },
            { say: "The subject is nominative.", eliminates: "eundem virum" }
          ],
          why: "Read the noun: <i>vir</i>, masculine, the subject. The masculine subject form has a long ī: <b>īdem vir</b>. <i>Idem</i>, with a short i, is neuter." },
        { id: "c11-idem-2", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>The same</u> girl is coming today.”" + GAP_PROMPT,
          words: [T(A(pr("Eadem", "nom", "īdem", "the same"), "puella")), n("puella", "nom", "puella"), HODIE(), P(v("venit", "veniō", "is coming"), ".")],
          translation: "<b>The same</b> girl is coming today.",
          options: forms(["eadem", "īdem", "idem", "eandem"]), answer: "eadem",
          whyNot: {
            "īdem": "<i>Īdem</i> is masculine. <i>Puella</i> is feminine.",
            "idem": "<i>Idem</i>, with a short i, is neuter. <i>Puella</i> is feminine.",
            "eandem": "<i>Eandem</i> is the object form. The girl is the subject."
          },
          clues: [
            { say: "<i>Puella</i> is feminine.", eliminates: "īdem" },
            { say: "The girl comes: the subject.", eliminates: "eandem" }
          ],
          why: "Find the noun: <i>puella</i>, feminine, the subject. Take “she”, <i>ea</i>, and add <b>-dem</b>: <b>eadem puella</b>. The first part changes like <i>is</i>; <b>-dem</b> stays." },
        { id: "c11-idem-3", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>The same</u> danger frightens us.”" + GAP_PROMPT,
          words: [T(A(pr("Idem", "nom", "īdem", "the same"), "perīculum")), n("perīculum", "nom", "perīculum"), pr("nōs", "acc", "ego", "us"), P(v("terret", "terreō", "frightens"), ".")],
          translation: "<b>The same</b> danger frightens us.",
          options: forms(["idem", "īdem", "eadem", "eundem"]), answer: "idem",
          whyNot: {
            "īdem": "<i>Īdem</i>, with a long ī, is masculine. <i>Perīculum</i> is neuter.",
            "eadem": "<i>Eadem</i> is feminine, or neuter plural. <i>Perīculum</i> is neuter, and one danger is singular.",
            "eundem": "<i>Eundem</i> is the masculine object form. <i>Perīculum</i> is neuter and the subject."
          },
          clues: [
            { say: "<i>Perīculum, perīculī</i> is <b>n.</b>", eliminates: "īdem" },
            { say: "One danger: singular.", eliminates: "eadem" }
          ],
          why: "Read the entry: <i>perīculum</i> is neuter (n.), and the subject. Neuter takes a short i, like <i>id</i>: <b>idem perīculum</b>. <i>Īdem</i> is masculine." },
        { id: "c11-idem-4", type: "choice", shuffle: true, gap: true,
          prompt: "“I see <u>the same</u> boy.”" + GAP_PROMPT,
          words: [T(A(pr("Eundem", "acc", "īdem", "the same"), "puerum")), n("puerum", "acc", "puer"), P(v("videō", "videō", "I see"), ".")],
          translation: "I see <b>the same</b> boy.",
          options: forms(["eundem", "eandem", "idem", "īdem"]), answer: "eundem",
          whyNot: {
            "eandem": "<i>Eandem</i> is feminine. <i>Puer</i> is masculine.",
            "idem": "<i>Idem</i>, with a short i, is neuter. <i>Puer</i> is masculine.",
            "īdem": "<i>Īdem</i> is the subject form. The boy is seen: the object."
          },
          clues: [
            { say: "<i>Puer</i> is masculine.", eliminates: "eandem" },
            { say: "I see the boy: the object.", eliminates: "īdem" }
          ],
          why: "Find the noun: <i>puerum</i>, masculine object. Take <i>eum</i> and add <b>-dem</b>; before <b>-dem</b>, m becomes n: <b>eundem puerum</b>, “the same boy”." },
        { id: "c11-idem-5", type: "choice", shuffle: true, gap: true,
          prompt: "“We love <u>the same</u> country.”" + GAP_PROMPT,
          words: [T(A(pr("Eandem", "acc", "īdem", "the same"), "patriam")), n("patriam", "acc", "patria"), P(v("amāmus", "amō", "we love"), ".")],
          translation: "We love <b>the same</b> country.",
          options: forms(["eandem", "eundem", "eadem", "eādem"]), answer: "eandem",
          whyNot: {
            "eundem": "<i>Eundem</i> is masculine. <i>Patria</i> is feminine.",
            "eadem": "With a singular feminine noun, <i>eadem</i> is the subject form. But we love: the country is the object.",
            "eādem": "<i>Eādem</i>, with a long ā, is the ablative: “with, from the same”. Here the country is the object."
          },
          clues: [
            { say: "<i>Patria</i> is feminine.", eliminates: "eundem" },
            { say: "We do the loving: the country is the object.", eliminates: "eadem" }
          ],
          why: "Find the noun: <i>patriam</i>, feminine object. Take <i>eam</i> and add <b>-dem</b>; m becomes n: <b>eandem patriam</b>, “the same country”." },
        { id: "c11-idem-6", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [T(A(pr("Idem", "acc", "īdem", "the same"), "nōmen")), n("nōmen", "acc", "nōmen"), P(v("habēmus", "habeō", "we have"), ".")],
          translation: "We have <b>the same</b> name.",
          options: cases(["acc", "nom", "abl", "gen"]), answer: "acc",
          whyNot: {
            nom: "<i>Idem</i> is the subject form too, but <i>habēmus</i> says “we” and needs an object.",
            abl: "The ablative would be <i>eōdem</i>: <i>in eōdem locō</i>, “in the same place”. The form here is <i>idem</i>.",
            gen: "The genitive, “of the same”, would be <i>eiusdem</i>. The form here is <i>idem</i>."
          },
          clues: [
            { say: "<i>Habēmus</i>: we have. What do we have?", eliminates: "nom" },
            { say: "The ablative would be <i>eōdem</i>.", eliminates: "abl" }
          ],
          why: "Ask what we have: the same name, the object, so <b>accusative</b>. A neuter has one form for subject and object: <i>idem nōmen</i>." },
        { id: "c11-idem-7", type: "choice", shuffle: true, gap: true,
          prompt: "“They are sons <u>of the same</u> king.”" + GAP_PROMPT,
          words: [PR(n("Fīliī", "pred", "fīlius"), "they", "are"), T(A(pr("eiusdem", "gen", "īdem", "of the same"), "rēgis")), n("rēgis", "gen", "rēx"), P(v("sunt", "sum", "(they) are"), ".")],
          translation: "They are sons <b>of the same</b> king.",
          options: forms(["eiusdem", "eīdem", "eundem", "eōrundem"]), answer: "eiusdem",
          whyNot: {
            "eīdem": "<i>Eīdem</i> means “to the same”, or “the same men”. Here the king is the father: “of the same”.",
            "eundem": "<i>Eundem</i> is the masculine object form. Here the king is the father: “of”.",
            "eōrundem": "<i>Eōrundem</i> is plural, “of the same kings”. Here there is one king."
          },
          clues: [
            { say: "The king is the father: “of”.", eliminates: "eīdem" },
            { say: "One king: singular.", eliminates: "eōrundem" }
          ],
          why: "Ask how the king fits: the sons are his, so “of”, the genitive. <i>Eius</i> + <b>-dem</b>: <b>eiusdem rēgis</b>, “of the same king”, in every gender." },
        { id: "c11-idem-8", type: "choice", shuffle: true, gap: true,
          prompt: "“I give a rose <u>to the same</u> girl.”" + GAP_PROMPT,
          words: [T(A(pr("Eīdem", "dat", "īdem", "to the same"), "puellae")), n("puellae", "dat", "puella"), n("rosam", "acc", "rosa"), P(v("dō", "dō", "I give"), ".")],
          translation: "I give a rose <b>to the same</b> girl.",
          options: forms(["eīdem", "eaedem", "eiusdem", "eandem"]), answer: "eīdem",
          whyNot: {
            "eaedem": "<i>Eaedem</i> copies <i>puellae</i>, but it is “the same women”. “To the same” is <i>eīdem</i>.",
            "eiusdem": "<i>Eiusdem</i> means “of the same”. The girl receives the rose: “to”.",
            "eandem": "<i>Eandem</i> would go with <i>rosam</i>: “the same rose”. The gap goes with <i>puellae</i>."
          },
          clues: [
            { say: "In <i>īdem</i>, “to” never ends in <b>-ae</b>.", eliminates: "eaedem" },
            { say: "The girl receives the rose: “to”, not “of”.", eliminates: "eiusdem" }
          ],
          why: "Ask who receives the rose: the girl, so the dative. The dative singular of <i>īdem</i> is <b>eīdem</b> in every gender, like <i>eī</i>: <i>eīdem puellae</i>." },
        { id: "c11-idem-9", type: "choice", shuffle: true, gap: true,
          prompt: "“We live in <u>the same</u> place.”" + GAP_PROMPT,
          words: [IN(true), T(A(pr("eōdem", "abl", "īdem", "the same"), "locō")), AFTER(n("locō", "abl", "locus"), "in"), P(v("vīvimus", "vīvō", "we live"), ".")],
          translation: "We live in <b>the same</b> place.",
          options: forms(["eōdem", "eundem", "eādem", "idem"]), answer: "eōdem",
          whyNot: {
            "eundem": "<i>Eundem</i> is the object form. <i>In</i> with it would mean “into”.",
            "eādem": "<i>Eādem</i> is feminine. <i>Locus</i> is masculine.",
            "idem": "<i>Idem</i> is the neuter subject or object form. After <i>in</i>, “in”, comes the ablative."
          },
          clues: [
            { say: "<i>In</i>, “in”, takes the ablative.", eliminates: "eundem" },
            { say: "<i>Locus, locī</i> is <b>m.</b>", eliminates: "eādem" }
          ],
          why: "Look at <i>in</i>: meaning “in”, it takes the ablative. <i>Locus</i> is masculine: <i>eō</i> + <b>-dem</b>, <b>in eōdem locō</b>, “in the same place”." },
        { id: "c11-idem-10", type: "choice", shuffle: true, gap: true,
          prompt: "“She comes with <u>the same</u> friend.”" + GAP_PROMPT,
          words: [CUM(true), T(A(pr("eādem", "abl", "īdem", "the same"), "amīcā")), AFTER(n("amīcā", "abl", "amīcus"), "cum"), P(v("venit", "veniō", "she comes"), ".")],
          translation: "She comes with <b>the same</b> friend.",
          options: forms(["eādem", "eadem", "eandem", "eōdem"]), answer: "eādem",
          whyNot: {
            "eadem": "<i>Eadem</i>, with a short a, is the feminine subject form, or neuter plural. <i>Cum</i> takes the ablative.",
            "eandem": "<i>Eandem</i> is the object form. <i>Cum</i> takes the ablative.",
            "eōdem": "<i>Eōdem</i> is masculine or neuter. <i>Amīca</i> is feminine."
          },
          clues: [
            { say: "<i>Cum</i> takes the ablative: look for the long mark.", eliminates: "eadem" },
            { say: "<i>Amīcā</i> is feminine.", eliminates: "eōdem" }
          ],
          why: "Look at <i>cum</i>: it takes the ablative, and <i>amīcā</i> is feminine: <b>cum eādem amīcā</b>. The long ā marks the ablative: <i>eādem</i>, not <i>eadem</i>." }
      ]
    },

    /* ============================ FILE 6 ============================ */
    {
      id: "c11-same", n: 6, title: "The Same Ones: eīdem, eaedem", notebook: "c11-idem",
      blurb: "More than one of the same: eīdem, eaedem, eadem.",
      briefing: [
        { mood: "wave",
          say: "The plural of <i>īdem</i> is the plural of <i>is</i> with <b>-dem</b>: <i>eīdem, eaedem, eadem</i>." },
        { mood: "point", show: "recap",
          say: "Object forms: <i>eōsdem, eāsdem, eadem</i>. “To” and “with, from”: <i>eīsdem</i>." },
        { mood: "think",
          say: "m becomes n again: <i>eōrundem</i>, <i>eārundem</i>, “of the same”." },
        { mood: "point",
          say: "With no noun, <i>idem</i> is “the same thing” and neuter <i>eadem</i> “the same things”." },
        { mood: "search", point: "notebook", chart: "c11-idem",
          say: "<i>Eīdem</i> does two jobs, like <i>eī</i>: “the same men”, or “to the same”. The chart of <i>īdem</i> is in your <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "eīdem, eaedem, eadem: the same (more than one)" },
          { k: "gen", text: "eōrundem, eārundem: of the same" },
          { k: "dat", text: "eīsdem: to the same (the ablative too)" },
          { k: "acc", text: "eōsdem, eāsdem, eadem: as the object" },
          { k: "acc", text: "with no noun: idem, the same thing; neuter eadem, the same things" }
        ]
      },
      questions: [
        { id: "c11-same-1", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [T(A(pr("Eīdem", "nom", "īdem", "the same"), "virī")), n("virī", "nom", "vir"), SEMPER(), P(v("errant", "errō", "are mistaken"), ".")],
          translation: "<b>The same</b> men are always mistaken.",
          options: cases(["nom", "dat", "acc", "gen"]), answer: "nom",
          whyNot: {
            dat: "<i>Eīdem</i> can be “to the same”, but it goes with <i>virī</i>, the subject of <i>errant</i>.",
            acc: "The accusative, the object form, would be <i>eōsdem</i>. The form here is <i>eīdem</i>.",
            gen: "The genitive, “of the same men”, would be <i>eōrundem</i>. The form here is <i>eīdem</i>."
          },
          clues: [
            { say: "<i>Errant</i> needs a subject of more than one: <i>virī</i>.", eliminates: "dat" },
            { say: "“Of the same men” would be <i>eōrundem</i>.", eliminates: "gen" }
          ],
          why: "Find the noun it goes with: <i>virī</i>, masculine plural, subject of <i>errant</i>: <b>nominative</b>. <i>Eīdem</i> can also be “to the same”: the noun tells which." },
        { id: "c11-same-2", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>The same</u> girls are coming with us.”" + GAP_PROMPT,
          words: [T(A(pr("Eaedem", "nom", "īdem", "the same"), "puellae")), n("puellae", "nom", "puella"), pr("nōbīscum", "abl", "ego", "with us"), P(v("veniunt", "veniō", "are coming"), ".")],
          translation: "<b>The same</b> girls are coming with us.",
          options: forms(["eaedem", "eīdem", "eadem", "eāsdem"]), answer: "eaedem",
          whyNot: {
            "eīdem": "<i>Eīdem</i> is “the same men”, or “to the same”. Girls are feminine and the subject.",
            "eadem": "<i>Eadem</i> is one girl, or neuter things. <i>Puellae</i> is feminine and plural.",
            "eāsdem": "<i>Eāsdem</i> is the object form. The girls are the subject."
          },
          clues: [
            { say: "<i>Puellae</i>: feminine and plural.", eliminates: "eīdem" },
            { say: "The girls come: the subject.", eliminates: "eāsdem" }
          ],
          why: "Find the noun: <i>puellae</i>, feminine plural, the subject. Take <i>eae</i> and add <b>-dem</b>: <b>eaedem puellae</b>, “the same girls”." },
        { id: "c11-same-3", type: "choice", shuffle: true, gap: true,
          prompt: "“You (sg.) always say <u>the same things</u>.”" + GAP_PROMPT,
          words: [SEMPER(true), T(pr("eadem", "acc", "īdem", "the same things")), P(v("dīcis", "dīcō", "you (sg.) say"), ".")],
          translation: "You (sg.) always say <b>the same things</b>.",
          options: forms(["eadem", "idem", "eaedem", "eāsdem"]), answer: "eadem",
          whyNot: {
            "idem": "<i>Idem</i> alone is “the same thing”: one thing. The English says “things”.",
            "eaedem": "<i>Eaedem</i> is “the same women”, the subject form. Things are meant, and they are the object.",
            "eāsdem": "<i>Eāsdem</i> is “the same women” as the object. Things are meant, not women."
          },
          clues: [
            { say: "“Things”: more than one.", eliminates: "idem" },
            { say: "Things are meant, not women.", eliminates: "eaedem" }
          ],
          why: "Ask what is said: things, more than one, and no noun. Alone, neuter plural <b>eadem</b> is “the same things”, as <i>ea</i> is “those things”." },
        { id: "c11-same-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher praises <u>the same</u> pupils.”" + GAP_PROMPT,
          words: [n("Magister", "nom", "magister"), T(A(pr("eōsdem", "acc", "īdem", "the same"), "discipulōs")), n("discipulōs", "acc", "discipulus"), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The teacher praises <b>the same</b> pupils.",
          options: forms(["eōsdem", "eīdem", "eāsdem", "eundem"]), answer: "eōsdem",
          whyNot: {
            "eīdem": "<i>Eīdem</i> is “the same men” as the subject, or “to the same”. The pupils are praised: the object.",
            "eāsdem": "<i>Eāsdem</i> is feminine. <i>Discipulōs</i> is masculine.",
            "eundem": "<i>Eundem</i> is one pupil. <i>Discipulōs</i> is plural."
          },
          clues: [
            { say: "The teacher praises, and the pupils are praised.", eliminates: "eīdem" },
            { say: "<i>Discipulōs</i> is plural.", eliminates: "eundem" }
          ],
          why: "Find the noun: <i>discipulōs</i>, masculine plural object. Take <i>eōs</i> and add <b>-dem</b>: <b>eōsdem discipulōs</b>, “the same pupils”." },
        { id: "c11-same-5", type: "choice", shuffle: true, gap: true,
          prompt: "“We love <u>the same</u> roses.”" + GAP_PROMPT,
          words: [T(A(pr("Eāsdem", "acc", "īdem", "the same"), "rosās")), n("rosās", "acc", "rosa"), P(v("amāmus", "amō", "we love"), ".")],
          translation: "We love <b>the same</b> roses.",
          options: forms(["eāsdem", "eōsdem", "eaedem", "eandem"]), answer: "eāsdem",
          whyNot: {
            "eōsdem": "<i>Eōsdem</i> is masculine. <i>Rosa</i> is feminine.",
            "eaedem": "<i>Eaedem</i> is the subject form. We love: the roses are the object.",
            "eandem": "<i>Eandem</i> is one rose. <i>Rosās</i> is plural."
          },
          clues: [
            { say: "<i>Rosa</i> is feminine.", eliminates: "eōsdem" },
            { say: "<i>Rosās</i> is plural.", eliminates: "eandem" }
          ],
          why: "Find the noun: <i>rosās</i>, feminine plural object. Take <i>eās</i> and add <b>-dem</b>: <b>eāsdem rosās</b>, “the same roses”." },
        { id: "c11-same-6", type: "choice", shuffle: true, gap: true,
          prompt: "“We praise the songs <u>of the same</u> poets.”" + GAP_PROMPT,
          words: [n("Carmina", "acc", "carmen"), T(A(pr("eōrundem", "gen", "īdem", "of the same"), "poētārum")), n("poētārum", "gen", "poēta"), P(v("laudāmus", "laudō", "we praise"), ".")],
          translation: "We praise the songs <b>of the same</b> poets.",
          options: forms(["eōrundem", "eārundem", "eōsdem", "eiusdem"]), answer: "eōrundem",
          whyNot: {
            "eārundem": "<i>Poētārum</i> ends like <i>puellārum</i>, but poets are masculine: <i>eōrundem</i>.",
            "eōsdem": "<i>Eōsdem</i> is the object form. The poets own the songs: “of”.",
            "eiusdem": "<i>Eiusdem</i> is “of the same” for one. <i>Poētārum</i> is plural."
          },
          clues: [
            { say: "<i>Poēta, poētae</i> is <b>m.</b>", eliminates: "eārundem" },
            { say: "<i>Poētārum</i> is plural.", eliminates: "eiusdem" }
          ],
          why: "Read the entry, not the <b>-a</b>: <i>poēta, poētae</i> is m. <i>Eōrum</i> + <b>-dem</b>, with m turned to n: <b>eōrundem</b>, “of the same”." },
        { id: "c11-same-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The daughters <u>of the same</u> women are coming.”" + GAP_PROMPT,
          words: [n("Fīliae", "nom", "fīlia"), T(A(pr("eārundem", "gen", "īdem", "of the same"), "fēminārum")), n("fēminārum", "gen", "fēmina"), P(v("veniunt", "veniō", "are coming"), ".")],
          translation: "The daughters <b>of the same</b> women are coming.",
          options: forms(["eārundem", "eōrundem", "eāsdem", "eiusdem"]), answer: "eārundem",
          whyNot: {
            "eōrundem": "<i>Eōrundem</i> is masculine or neuter. Women are feminine.",
            "eāsdem": "<i>Eāsdem</i> is the object form. The women are the mothers: “of”.",
            "eiusdem": "<i>Eiusdem</i> is “of the same” for one. <i>Fēminārum</i> is plural."
          },
          clues: [
            { say: "Women are feminine.", eliminates: "eōrundem" },
            { say: "<i>Fēminārum</i> is plural.", eliminates: "eiusdem" }
          ],
          why: "Ask how the women fit: the daughters are theirs, so “of”, plural, feminine. <i>Eārum</i> + <b>-dem</b>, m becomes n: <b>eārundem</b>, “of the same”." },
        { id: "c11-same-8", type: "choice", shuffle: true, gap: true,
          prompt: "“We give gifts <u>to the same</u> friends.”" + GAP_PROMPT,
          words: [T(A(pr("Eīsdem", "dat", "īdem", "to the same"), "amīcīs")), n("amīcīs", "dat", "amīcus"), n("dōna", "acc", "dōnum"), P(v("damus", "dō", "we give"), ".")],
          translation: "We give gifts <b>to the same</b> friends.",
          options: forms(["eīsdem", "eīdem", "eōsdem", "eōrundem"]), answer: "eīsdem",
          whyNot: {
            "eīdem": "<i>Eīdem</i> is “to the same” for one, or “the same men” as the subject. <i>Amīcīs</i> is plural, and they receive.",
            "eōsdem": "<i>Eōsdem</i> is the object form. The gifts are the object.",
            "eōrundem": "<i>Eōrundem</i> means “of the same”. The friends receive the gifts: “to”."
          },
          clues: [
            { say: "More than one friend receives: “to”, plural.", eliminates: "eīdem" },
            { say: "The gifts get the action, not the friends.", eliminates: "eōsdem" }
          ],
          why: "Ask who receives the gifts: the friends, more than one, so dative plural. Like <i>eīs</i>, it is <b>eīsdem</b> in every gender: <i>eīsdem amīcīs</i>." },
        { id: "c11-same-9", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [CUM(true), T(A(pr("eīsdem", "abl", "īdem", "the same"), "amīcīs")), AFTER(n("amīcīs", "abl", "amīcus"), "cum"), P(v("cēnāmus", "cēnō", "we dine"), ".")],
          translation: "We dine with <b>the same</b> friends.",
          options: cases(["abl", "dat", "acc", "gen"]), answer: "abl",
          whyNot: {
            dat: "<i>Eīsdem</i> is the dative too, but <i>cum</i> takes the ablative.",
            acc: "The accusative, the object form, would be <i>eōsdem</i>. Here <i>cum</i> stands in front.",
            gen: "The genitive, “of the same”, would be <i>eōrundem</i>. Here <i>cum</i> stands in front."
          },
          clues: [
            { say: "<i>Cum</i> takes the ablative.", eliminates: "dat" },
            { say: "The object form is <i>eōsdem</i>.", eliminates: "acc" }
          ],
          why: "Look at the word in front: <i>cum</i> takes the <b>ablative</b>: <i>cum eīsdem amīcīs</i>. <i>Eīsdem</i> is dative or ablative; <i>cum</i> tells which." },
        { id: "c11-same-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The consul says <u>the same thing</u>.”" + GAP_PROMPT,
          words: [n("Cōnsul", "nom", "cōnsul"), T(pr("idem", "acc", "īdem", "the same thing")), P(v("dīcit", "dīcō", "says"), ".")],
          translation: "The consul says <b>the same thing</b>.",
          options: forms(["idem", "īdem", "eadem", "eundem"]), answer: "idem",
          whyNot: {
            "īdem": "With a long ī, <i>īdem</i> would go with <i>cōnsul</i>, “the same consul”, and <i>dīcit</i> would have no object.",
            "eadem": "Alone as the object, <i>eadem</i> is “the same things”, more than one. The English says “thing”.",
            "eundem": "<i>Eundem</i> is “the same man”, as the object. A thing is meant: neuter."
          },
          clues: [
            { say: "<i>Īdem</i>, with a long ī first, is masculine; a thing is neuter.", eliminates: "īdem" },
            { say: "One thing: singular.", eliminates: "eadem" }
          ],
          why: "Ask what is said: one thing, and no noun. Alone, neuter <b>idem</b> means “the same thing”, here the object of <i>dīcit</i>. <i>Īdem</i> is masculine." }
      ]
    },

    /* ============================ FILE 7 ============================ */
    {
      id: "c11-words", n: 7, title: "No One and Nor: New Words",
      blurb: "nēmō, neque, quod, autem: small words that turn a sentence.",
      briefing: [
        { mood: "wave",
          say: "<i>Nēmō</i> is “no one”. It goes its own way: <i>nēminem</i>, <i>nēminī</i>. But “of no one” is <i>nūllīus</i> and “from no one” <i>nūllō</i>, borrowed from <i>nūllus</i>." },
        { mood: "point",
          say: "<i>Neque</i>, or <i>nec</i>, is “and not”. Twice it is “neither … nor”: <i>neque puer neque puella</i>." },
        { mood: "think", show: "recap",
          say: "<i>Quod</i> is “because”. <i>Autem</i>, “however”, never stands first: it is the second word, like <i>enim</i>." },
        { mood: "point",
          say: "Two describing words like a dative beside them: <i>cārus mihi</i>, “dear to me”; <i>amīcus mihi</i>, “friendly to me”." },
        { mood: "search",
          say: "Three new verbs: <i>intellegō</i> and <i>mittō</i> are third family; <i>sentiō, sentīre</i> is fourth. And <i>caput</i>, “head”, is neuter: <i>caput, capitis</i>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "nēmō: no one; neque … neque: neither … nor" },
          { k: "nom", text: "puella autem manet: autem is the second word" },
          { k: "acc", text: "nēminem: no one, as the object" },
          { k: "dat", text: "nēminī: to no one; cārus mihi: dear to me" },
          { k: "gen", text: "nūllīus: of no one (borrowed from nūllus)" },
          { k: "abl", text: "nūllō: from, with, about no one" }
        ]
      },
      questions: [
        { id: "c11-words-1", type: "choice", shuffle: true, gap: true,
          prompt: "“I see <u>no one</u> in the field.”" + GAP_PROMPT,
          words: [T(pr("Nēminem", "acc", "nēmō", "no one")), IN(), AFTER(n("agrō", "abl", "ager"), "in"), P(v("videō", "videō", "I see"), ".")],
          translation: "I see <b>no one</b> in the field.",
          options: forms(["nēminem", "nēmō", "nēminī", "nihil"]), answer: "nēminem",
          whyNot: {
            "nēmō": "<i>Nēmō</i> is the subject form. <i>Videō</i> says “I”: no one is seen.",
            "nēminī": "<i>Nēminī</i> means “to no one”, the dative. Here no one is seen: the object.",
            "nihil": "<i>Nihil</i> is “nothing”: a thing, not a person. The English says “no one”."
          },
          clues: [
            { say: "No one is seen: the object.", eliminates: "nēmō" },
            { say: "A person is meant, not a thing.", eliminates: "nihil" }
          ],
          why: "Ask who is seen: no one, the object. The object form of <i>nēmō</i> is <b>nēminem</b>. Latin needs no <i>nōn</i> beside it: <i>nēminem videō</i>." },
        { id: "c11-words-2", type: "choice", shuffle: true, gap: true,
          prompt: "“I give the money <u>to no one</u>.”" + GAP_PROMPT,
          words: [n("Pecūniam", "acc", "pecūnia"), T(pr("nēminī", "dat", "nēmō", "to no one")), P(v("dō", "dō", "I give"), ".")],
          translation: "I give the money <b>to no one</b>.",
          options: forms(["nēminī", "nēminem", "nēmō", "nūllīus"]), answer: "nēminī",
          whyNot: {
            "nēminem": "<i>Nēminem</i> is the object form. The money is the object; no one receives it.",
            "nēmō": "<i>Nēmō</i> is the subject form. <i>Dō</i> says “I”.",
            "nūllīus": "<i>Nūllīus</i> means “of no one”. Here no one receives the money: “to”."
          },
          clues: [
            { say: "The money is the object: “to no one”.", eliminates: "nēminem" },
            { say: "<i>Dō</i>: I give, so I am the subject.", eliminates: "nēmō" }
          ],
          why: "Ask who receives the money: no one. The one who receives takes the dative: <b>nēminī</b>, “to no one”." },
        { id: "c11-words-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The fault is <u>no one’s</u>.”" + GAP_PROMPT,
          words: [n("Culpa", "nom", "culpa"), T(pr("nūllīus", "gen", "nēmō", "of no one")), P(v("est", "sum", "is"), ".")],
          translation: "The fault is <b>no one’s</b>.",
          options: forms(["nūllīus", "nēmō", "nūllō", "nēminem"]), answer: "nūllīus",
          whyNot: {
            "nēmō": "<i>Nēmō</i> is the subject form, “no one”. “No one’s” is “of no one”.",
            "nūllō": "<i>Nūllō</i> is the other borrowed form: “from, with, about no one”. “No one’s” means “of no one”.",
            "nēminem": "<i>Nēminem</i> is the object form. “No one’s” says whose: “of no one”."
          },
          clues: [
            { say: "“No one’s” is “of no one”, not plain “no one”.", eliminates: "nēmō" },
            { say: "“From no one” is <i>nūllō</i>.", eliminates: "nūllō" }
          ],
          why: "Turn “no one’s” into “of no one”: the genitive. <i>Nēmō</i> borrows it from <i>nūllus</i>: <b>nūllīus</b>, with the <b>-īus</b> of the nine." },
        { id: "c11-words-4", type: "choice", shuffle: true,
          prompt: "Which sentence says “<u>Neither</u> the boy <u>nor</u> the girl is coming”?",
          options: forms(["Neque puer neque puella venit.", "Et puer et puella veniunt.", "Nōn puer sed puella venit.", "Puer venit quod puella venit."]), answer: "Neque puer neque puella venit.",
          whyNot: {
            "Et puer et puella veniunt.": "<i>Et … et</i> is “both … and”: “Both the boy and the girl are coming.” Here neither comes.",
            "Nōn puer sed puella venit.": "<i>Sed</i> is “but”: “Not the boy but the girl is coming.” Here neither comes.",
            "Puer venit quod puella venit.": "<i>Quod</i> is “because”: “The boy is coming because the girl is coming.” Here neither comes."
          },
          clues: [
            { say: "“Both … and” is <i>et … et</i>: the opposite.", eliminates: "Et puer et puella veniunt." },
            { say: "Neither one is coming: not even the girl.", eliminates: "Nōn puer sed puella venit." }
          ],
          why: "Find the pair: “neither … nor” is <b>neque … neque</b>. Short form: <i>nec … nec</i>." },
        { id: "c11-words-5", type: "choice", shuffle: true, gap: true,
          prompt: "“You (pl.) write <u>well</u>.”" + GAP_PROMPT,
          words: [T(BENE(true)), P(v("scrībitis", "scrībō", "you (pl.) write"), ".")],
          translation: "You (pl.) write <b>well</b>.",
          options: forms(["bene", "saepe", "semper", "satis"]), answer: "bene",
          whyNot: {
            "saepe": "<i>Saepe</i> means “often”: how many times. The English asks how: “well”.",
            "semper": "<i>Semper</i> means “always”: when. The English asks how: “well”.",
            "satis": "<i>Satis</i> means “enough”: how much. The English asks how: “well”."
          },
          clues: [
            { say: "“Often” is <i>saepe</i>.", eliminates: "saepe" },
            { say: "“Always” is <i>semper</i>.", eliminates: "semper" }
          ],
          why: "Ask what the gap tells: how you (pl.) write. “Well” is <b>bene</b>: <i>bene scrībitis</i>, “you (pl.) write well”." },
        { id: "c11-words-6", type: "choice", shuffle: true, gap: true,
          prompt: "“I remain <u>because</u> you (sg.) are coming.”" + GAP_PROMPT,
          words: [v("Maneō", "(re)maneō", "I remain"), T(x("quod", "quod", "because")), P(v("venīs", "veniō", "you (sg.) are coming"), ".")],
          translation: "I remain <b>because</b> you (sg.) are coming.",
          options: forms(["quod", "sī", "sed", "neque"]), answer: "quod",
          whyNot: {
            "sī": "<i>Sī</i> means “if”: it sets a condition. Here a reason is given: “because”.",
            "sed": "<i>Sed</i> means “but”: it sets two things against each other. Here a reason is given.",
            "neque": "<i>Neque</i> means “and not”. Nothing is denied here: a reason is given."
          },
          clues: [
            { say: "A reason is given: “because”, not “if”.", eliminates: "sī" },
            { say: "Nothing is denied here: no “and not”.", eliminates: "neque" }
          ],
          why: "Ask what the second part does: it gives a reason. Here “because” is <b>quod</b>: <i>Maneō quod venīs</i>." },
        { id: "c11-words-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl, <u>however</u>, remains.”" + GAP_PROMPT,
          words: [n("Puella", "nom", "puella"), T(x("autem", "autem", "however")), P(v("manet", "(re)maneō", "remains"), ".")],
          translation: "The girl, <b>however</b>, remains.",
          options: forms(["autem", "enim", "etiam", "igitur"]), answer: "autem",
          whyNot: {
            "enim": "<i>Enim</i> means “for”: a reason follows. “However” sets one thing against another.",
            "etiam": "<i>Etiam</i> means “also, even”. The English says “however”.",
            "igitur": "<i>Igitur</i> means “therefore”: a result follows. The English says “however”."
          },
          clues: [
            { say: "“For” is <i>enim</i>.", eliminates: "enim" },
            { say: "“Even, also” is <i>etiam</i>.", eliminates: "etiam" }
          ],
          why: "Find the English word: “however” is <b>autem</b>. It never stands first; it is the second word, like <i>enim</i>: <i>Puella autem manet</i>." },
        { id: "c11-words-8", type: "choice", shuffle: true, gap: true,
          prompt: "“My daughter is dear <u>to me</u>.”" + GAP_PROMPT,
          words: [n("Fīlia", "nom", "fīlia"), A(n("mea", "nom", "meus"), "Fīlia"), T(pr("mihi", "dat", "ego", "to me")), PR(n("cāra", "pred", "cārus"), "Fīlia", "is"), P(v("est", "sum", "is"), ".")],
          translation: "My daughter is dear <b>to me</b>.",
          options: forms(["mihi", "mē", "meī", "ego"]), answer: "mihi",
          whyNot: {
            "mē": "<i>Mē</i> is “me”, the object, or after a word like <i>sine</i>. <i>Cārus</i> takes the dative, “dear to”: <i>mihi</i>.",
            "meī": "<i>Meī</i> means “of me”, a genitive. <i>Cārus</i> takes “to me”, the dative.",
            "ego": "<i>Ego</i> is the subject form. The daughter is the subject."
          },
          clues: [
            { say: "<i>Cārus</i>, “dear”, takes the dative: “dear to me”.", eliminates: "mē" },
            { say: "The daughter is the subject.", eliminates: "ego" }
          ],
          why: "Find the describing word: <i>cāra</i>, “dear”. <i>Cārus</i> likes a dative beside it: <i>cāra</i> <b>mihi</b>, “dear to me”." },
        { id: "c11-words-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The consul is <u>friendly</u> to us.”" + GAP_PROMPT,
          words: [n("Cōnsul", "nom", "cōnsul"), pr("nōbīs", "dat", "ego", "to us"), T(PR(pr("amīcus", "pred", "amīcus", FRIENDLY), "Cōnsul", "is")), P(v("est", "sum", "is"), ".")],
          translation: "The consul is <b>friendly</b> to us.",
          options: forms(["amīcus", "amīcum", "amīca", "amīcī"]), answer: "amīcus",
          whyNot: {
            "amīcum": "<i>Amīcum</i> is the object form. With <i>est</i>, a word that describes the subject is nominative too.",
            "amīca": "<i>Amīca</i> is feminine. A consul is masculine.",
            "amīcī": "<i>Amīcī</i> is more than one, or “of a friend”. The consul is one man, the subject."
          },
          clues: [
            { say: "With <i>est</i>, the word that describes the subject is nominative.", eliminates: "amīcum" },
            { say: "The consul is a man: masculine.", eliminates: "amīca" }
          ],
          why: "Find what it describes: <i>cōnsul</i>, masculine, subject. As a describing word, <b>amīcus</b> is “friendly” and likes a dative: <i>amīcus nōbīs</i>." },
        { id: "c11-words-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy has a <u>big</u> head.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), n("caput", "acc", "caput"), T(A(n("magnum", "acc", "magnus"), "caput")), P(v("habet", "habeō", "has"), ".")],
          translation: "The boy has a <b>big</b> head.",
          options: forms(["magnum", "magnus", "magnam", "magnī"]), answer: "magnum",
          whyNot: {
            "magnus": "<i>Magnus</i> is masculine, the subject form. <i>Caput</i> is neuter, and here it is the object: <i>magnum</i>.",
            "magnam": "<i>Magnam</i> is feminine. <i>Caput</i> is neuter.",
            "magnī": "<i>Magnī</i> is “of a big …”, or more than one. One head is meant, the object."
          },
          clues: [
            { say: "<i>Caput, capitis</i> is <b>n.</b>", eliminates: "magnam" },
            { say: "One head: singular.", eliminates: "magnī" }
          ],
          why: "Read the entry: <i>caput, capitis</i> is neuter (n.). The describing word copies it: neuter <b>magnum</b>, one form for subject and object." },
        { id: "c11-words-11", type: "choice", shuffle: true,
          prompt: "Which new verb is in the <b>fourth</b> family, like <i>audiō</i>?",
          options: forms(["sentiō, sentīre", "mittō, mittere", "intellegō, intellegere", "capiō, capere"]), answer: "sentiō, sentīre",
          whyNot: {
            "mittō, mittere": "<i>Mittere</i> has a short e: the third family, like <i>agere</i>.",
            "intellegō, intellegere": "<i>Intellegere</i> has a short e: the third family.",
            "capiō, capere": "<i>Capiō</i> ends in <b>-iō</b> like <i>sentiō</i>, but <i>capere</i> has a short e: the third family."
          },
          clues: [
            { say: "<i>Capiō</i> ends in <b>-iō</b> too, but look at <i>capere</i>.", eliminates: "capiō, capere" },
            { say: "<b>-ere</b>, with a short e, is the third family.", eliminates: "mittō, mittere" }
          ],
          why: "Read the infinitive: <b>sentīre</b> ends in <b>-īre</b>, long ī, like <i>audīre</i>: fourth family. <i>Mittere</i>, <i>intellegere</i> have a short e: third." },
        { id: "c11-words-12", type: "choice", shuffle: true,
          prompt: "Which are the principal parts of <i>sentiō</i>, “feel”?",
          options: forms(["sentiō, sentīre, sēnsī, sēnsum", "sentiō, sentīre, sentiam, sēnsum", "sentiō, sentīs, sentit", "sentīre, sentiō, sēnsī, sēnsum"]), answer: "sentiō, sentīre, sēnsī, sēnsum",
          whyNot: {
            "sentiō, sentīre, sentiam, sēnsum": "<i>Sentiam</i>, “I will feel”, is the future, not a principal part.",
            "sentiō, sentīs, sentit": "Those are three forms of the present. <i>Sentiō</i> has four principal parts.",
            "sentīre, sentiō, sēnsī, sēnsum": "First comes the “I” form, <i>sentiō</i>, then the infinitive, <i>sentīre</i>."
          },
          clues: [
            { say: "The principal parts start with the “I” form, then the infinitive.", eliminates: "sentīre, sentiō, sēnsī, sēnsum" },
            { say: "<i>Sentiō</i> has four principal parts, not three.", eliminates: "sentiō, sentīs, sentit" }
          ],
          why: "Check the order: the “I” form, the infinitive, then two new parts: <b>sentiō, sentīre, sēnsī, sēnsum</b>." },
        { id: "c11-words-13", type: "choice", shuffle: true,
          prompt: "Which two principal parts of <i>intellegō</i> follow <i>intellegere</i>?",
          options: forms(["intellēxī, intellēctum", "intellegam, intellēctum", "intellegis, intellegit", "intellēctum, intellēxī"]), answer: "intellēxī, intellēctum",
          whyNot: {
            "intellegam, intellēctum": "<i>Intellegam</i>, “I will understand”, is the future, not a principal part.",
            "intellegis, intellegit": "Those are two forms of the present: “you (sg.) understand”, “he / she / it understands”.",
            "intellēctum, intellēxī": "The other way round: the third part is <i>intellēxī</i>, the fourth <i>intellēctum</i>."
          },
          clues: [
            { say: "The third and fourth parts are new words to learn, not forms of the present.", eliminates: "intellegis, intellegit" },
            { say: "The third part ends in <b>-ī</b>, the fourth in <b>-um</b>.", eliminates: "intellēctum, intellēxī" }
          ],
          why: "Read the endings: the third part ends in <b>-ī</b>, the fourth in <b>-um</b>: <b>intellēxī, intellēctum</b>. Neither is a present or a future form." }
      ]
    },

    /* ============================ FILE 8 ============================ */
    {
      id: "c11-final", n: 8, title: "Final Files: Chapter 11",
      blurb: "I, you, he, she, the same, and no one: the chapter mixed.",
      briefing: [
        { mood: "wave",
          say: "Detective, here is the whole of chapter 11 in one case: <i>ego</i>, <i>tū</i>, <i>is</i> and <i>īdem</i>." },
        { mood: "point",
          say: "Three charts: <i>ego</i> and <i>tū</i> for “I” and “you (sg.)”, with <i>nōs</i> and <i>vōs</i>; <i>is, ea, id</i> for “he, she, it”; <i>īdem</i> for “the same”." },
        { mood: "think", show: "recap",
          say: "<i>Mēcum</i>, but <i>cum eō</i>. <i>Eius</i> follows the owner; <i>meus</i> agrees with the thing owned." },
        { mood: "point", point: "notebook", chart: "c11-ego-tu",
          say: "<i>Īdem</i> with a long ī is masculine, <i>idem</i> neuter. Every chart of the chapter is in your <b>Notebook</b>." },
        { mood: "search",
          say: "Fifteen questions. Take your time, and ask the Inspector when you need a hint." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "abl", text: "mēcum, tēcum, nōbīscum, vōbīscum; but cum eō, cum eīs" },
          { k: "gen", text: "eius: his, her, its; eōrum, eārum: their" },
          { k: "gen", text: "ūnus nostrum, one of us; timor nostrī, fear of us" },
          { k: "nom", text: "īdem (masculine), idem (neuter): the same" }
        ]
      },
      questions: [
        { id: "c11-fin-1", type: "choice", shuffle: true, gap: true,
          prompt: "“Your sister is dining <u>with you</u> (sg.).”" + GAP_PROMPT,
          words: [n("Soror", "nom", "soror"), A(n("tua", "nom", "tuus"), "Soror"), T(pr("tēcum", "abl", "tū", "with you (sg.)")), P(v("cēnat", "cēnō", "is dining"), ".")],
          translation: "Your sister is dining <b>with you</b> (sg.).",
          options: forms(["tēcum", "cum tē", "mēcum", "tibi"]), answer: "tēcum",
          whyNot: {
            "cum tē": "With <i>tē</i>, <i>cum</i> goes on the end: <i>tēcum</i>.",
            "mēcum": "<i>Mēcum</i> is “with me”. The English says “with you (sg.)”.",
            "tibi": "<i>Tibi</i> means “to you (sg.)”, the dative. “With you (sg.)” needs <i>cum</i>."
          },
          clues: [
            { say: "With <i>tē</i>, <i>cum</i> goes on the end.", eliminates: "cum tē" },
            { say: "“With you (sg.)”, not “with me”.", eliminates: "mēcum" }
          ],
          why: "Find “with”: that is <i>cum</i>. With <i>mē</i>, <i>tē</i>, <i>nōbīs</i> and <i>vōbīs</i>, <i>cum</i> goes on the end: <b>tēcum</b>, “with you (sg.)”." },
        { id: "c11-fin-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The consul will come <u>with you</u> (pl.).”" + GAP_PROMPT,
          words: [n("Cōnsul", "nom", "cōnsul"), T(pr("vōbīscum", "abl", "tū", "with you (pl.)")), P(v("veniet", "veniō", "will come"), ".")],
          translation: "The consul will come <b>with you</b> (pl.).",
          options: forms(["vōbīscum", "cum vōbīs", "nōbīscum", "vōbīs"]), answer: "vōbīscum",
          whyNot: {
            "cum vōbīs": "With <i>vōbīs</i>, <i>cum</i> goes on the end: <i>vōbīscum</i>.",
            "nōbīscum": "<i>Nōbīscum</i> is “with us”. The English says “with you (pl.)”.",
            "vōbīs": "<i>Vōbīs</i> alone is “to you (pl.)” or “from you (pl.)”. “With you (pl.)” needs <i>cum</i> on the end."
          },
          clues: [
            { say: "With <i>vōbīs</i>, <i>cum</i> goes on the end.", eliminates: "cum vōbīs" },
            { say: "“With you (pl.)”, not “with us”.", eliminates: "nōbīscum" }
          ],
          why: "“With you (pl.)” is <i>vōbīs</i> with <i>cum</i> on the end: <b>vōbīscum</b>. <i>Mē</i>, <i>tē</i>, <i>nōbīs</i>, <i>vōbīs</i> do this; with <i>is</i> it is <i>cum eō</i>." },
        { id: "c11-fin-3", type: "choice", shuffle: true,
          prompt: "<i>vōs</i> has two genitives. Which one goes with a feeling toward you, like <i>timor nostrī</i>?",
          options: forms(["vestrī", "vestrum", "vester", "vōbīs"]), answer: "vestrī",
          whyNot: {
            "vestrum": "<i>Vestrum</i> is for a part of the group: <i>nēmō vestrum</i>, “no one of you (pl.)”.",
            "vester": "<i>Vester</i> is “your”, a describing word. The question asks for a genitive of <i>vōs</i>.",
            "vōbīs": "<i>Vōbīs</i> is the dative and the ablative. The question asks for a genitive."
          },
          clues: [
            { say: "<i>Vestrum</i> is for a part of a group: <i>nēmō vestrum</i>.", eliminates: "vestrum" },
            { say: "“Your” is not a genitive: it is a describing word.", eliminates: "vester" }
          ],
          why: "Ask what kind of “of you (pl.)” it is: a feeling toward you. That takes <b>vestrī</b>: <i>amor vestrī</i>, “love for you (pl.)”. A part of a group takes <i>vestrum</i>." },
        { id: "c11-fin-4", type: "choice", shuffle: true, gap: true,
          prompt: "“We praise <u>her</u> courage.”" + GAP_PROMPT,
          words: [n("Virtūtem", "acc", "virtūs"), T(pr("eius", "gen", "is", "his, her, its")), P(v("laudāmus", "laudō", "we praise"), ".")],
          translation: "We praise <b>her</b> courage.",
          options: forms(["eius", "eam", "eā", "eārum"]), answer: "eius",
          whyNot: {
            "eam": "Beside <i>virtūtem</i>, <i>eam</i> would be “that courage”. Here she owns the courage.",
            "eā": "<i>Eā</i> is the ablative: “with her”, “from her”. Here she owns the courage.",
            "eārum": "<i>Eārum</i> is “their”, of women: more than one owner."
          },
          clues: [
            { say: "She owns the courage: “of her”.", eliminates: "eam" },
            { say: "One owner: not “their”.", eliminates: "eārum" }
          ],
          why: "Ask whose courage: hers, one owner. The genitive <b>eius</b>, “of her”, follows the owner and never copies the thing owned: <i>virtūtem eius</i>." },
        { id: "c11-fin-5", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [T(pr("Eī", "nom", "is", "they; to him, to her")), NEC(), n("carmina", "acc", "carmen"), NEC(), n("rosās", "acc", "rosa"), P(v("amant", "amō", "love"), ".")],
          translation: "<b>They</b> love neither songs nor roses.",
          options: cases(["nom", "dat", "acc", "gen"]), answer: "nom",
          whyNot: {
            dat: "<i>Eī</i> can be “to him”, but nothing is given or told to anyone here. Here <i>eī</i> is “they”: they love.",
            acc: "The accusative, the object form, would be <i>eōs</i>. The objects here are the songs and roses.",
            gen: "The genitive, “of them”, would be <i>eōrum</i>. The form here is <i>eī</i>."
          },
          clues: [
            { say: "Nothing is given or told to anyone here: no “to”.", eliminates: "dat" },
            { say: "The object form is <i>eōs</i>.", eliminates: "acc" }
          ],
          why: "Ask who loves: “they”, the subject of <i>amant</i>: <b>nominative</b>. <i>Eī</i> is “they” for men, and also “to him, to her, to it”." },
        { id: "c11-fin-6", type: "choice", shuffle: true, gap: true,
          prompt: "“I have a book, and I will give <u>it</u> to you (sg.).”" + GAP_PROMPT,
          words: [n("Librum", "acc", "liber"), v("habeō", "habeō", "I have"), ET(), T(pr("eum", "acc", "is", "him, it")), pr("tibi", "dat", "tū", "to you (sg.)"), P(v("dabō", "dō", "I will give"), ".")],
          translation: "I have a book, and I will give <b>it</b> to you (sg.).",
          options: forms(["eum", "id", "eam", "is"]), answer: "eum",
          whyNot: {
            "id": "<i>Id</i> is “it” for a neuter noun. <i>Liber</i> is masculine, so Latin says <i>eum</i>.",
            "eam": "<i>Eam</i> is feminine. <i>Liber</i> is masculine.",
            "is": "<i>Is</i> is the subject form. The book is given: the object."
          },
          clues: [
            { say: "“It” stands for <i>librum</i>, and <i>liber</i> is masculine.", eliminates: "id" },
            { say: "The book is given: the object.", eliminates: "is" }
          ],
          why: "Find the noun “it” stands for: <i>librum</i>, masculine. “It” follows the Latin noun’s gender: the masculine object form, <b>eum</b>." },
        { id: "c11-fin-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The sons <u>of that</u> woman are good.”" + GAP_PROMPT,
          words: [n("Fīliī", "nom", "fīlius"), T(A(pr("eius", "gen", "is", "of this, of that"), "fēminae")), n("fēminae", "gen", "fēmina"), PR(n("bonī", "pred", "bonus"), "Fīliī", "are"), P(v("sunt", "sum", "are"), ".")],
          translation: "The sons <b>of that</b> woman are good.",
          options: forms(["eius", "eae", "eī", "eārum"]), answer: "eius",
          whyNot: {
            "eae": "<i>Eae</i> copies <i>fēminae</i>, but <i>eae</i> is “they”, those women. “Of that” is <i>eius</i>.",
            "eī": "Beside <i>fēminae</i>, <i>eī</i> would be “to that woman”. The sons belong to the woman: “of”.",
            "eārum": "<i>Eārum</i> is plural, “of those women”. Here there is one woman."
          },
          clues: [
            { say: "In <i>is</i>, “of” never ends in <b>-ae</b>.", eliminates: "eae" },
            { say: "One woman: singular.", eliminates: "eārum" }
          ],
          why: "Ask how the woman fits: the sons are hers, so “of”, the genitive. Before a noun, <b>eius</b> is “of that” in every gender: <i>eius fēminae</i>." },
        { id: "c11-fin-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The poet writes about <u>no one</u>.”" + GAP_PROMPT,
          words: [n("Poēta", "nom", "poēta"), DE(), T(AFTER(pr("nūllō", "abl", "nēmō", "no one"), "dē")), P(v("scrībit", "scrībō", "writes"), ".")],
          translation: "The poet writes about <b>no one</b>.",
          options: forms(["nūllō", "nēminem", "nēminī", "nūllīus"]), answer: "nūllō",
          whyNot: {
            "nēminem": "<i>Nēminem</i> is the object form. <i>Dē</i> takes the ablative, and <i>nēmō</i> borrows it: <i>nūllō</i>.",
            "nēminī": "<i>Nēminī</i> means “to no one”, the dative. <i>Dē</i> takes the ablative.",
            "nūllīus": "<i>Nūllīus</i> means “of no one”. <i>Dē</i>, “about”, takes the ablative."
          },
          clues: [
            { say: "<i>Dē</i> takes the ablative.", eliminates: "nēminem" },
            { say: "“About”, not “to”: no dative.", eliminates: "nēminī" }
          ],
          why: "Look at the word in front: <i>dē</i>, “about”, takes the ablative. <i>Nēmō</i> borrows it from <i>nūllus</i>: <b>dē nūllō</b>, “about no one”." },
        { id: "c11-fin-9", type: "choice", shuffle: true, gap: true,
          prompt: "“He says nothing about <u>me</u>.”" + GAP_PROMPT,
          words: [DE(true), T(AFTER(pr("mē", "abl", "ego", "me"), "dē")), n("nihil", "acc", "nihil"), P(v("dīcit", "dīcō", "he says"), ".")],
          translation: "He says nothing about <b>me</b>.",
          options: forms(["mē", "mihi", "ego", "meī"]), answer: "mē",
          whyNot: {
            "mihi": "<i>Mihi</i> is “to me”. <i>Dē</i> takes the ablative.",
            "ego": "<i>Ego</i> is the subject form. He does the saying, and <i>dē</i> needs the ablative.",
            "meī": "<i>Meī</i> means “of me”. <i>Dē</i>, “about”, takes the ablative."
          },
          clues: [
            { say: "<i>Dē</i> takes the ablative.", eliminates: "mihi" },
            { say: "He says it: he is the subject, not I.", eliminates: "ego" }
          ],
          why: "Look at the word in front: <i>dē</i>, “about”, takes the ablative: <b>dē mē</b>. <i>Mē</i> is ablative or accusative; <i>dē</i> tells which." },
        { id: "c11-fin-10", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Even</u> the consul is mistaken.”" + GAP_PROMPT,
          words: [T(x("Etiam", "etiam", "even, also")), n("cōnsul", "nom", "cōnsul"), P(v("errat", "errō", "is mistaken"), ".")],
          translation: "<b>Even</b> the consul is mistaken.",
          options: forms(["etiam", "autem", "enim", "neque"]), answer: "etiam",
          whyNot: {
            "autem": "<i>Autem</i> means “however”, and it never stands first.",
            "enim": "<i>Enim</i> means “for”, and it never stands first.",
            "neque": "<i>Neque</i> means “and not”, “nor”. Nothing is denied: the consul is mistaken."
          },
          clues: [
            { say: "<i>Autem</i> never stands first.", eliminates: "autem" },
            { say: "“For” is <i>enim</i>.", eliminates: "enim" }
          ],
          why: "Find the English word: “even” is <b>etiam</b>, “even, also”: <i>etiam cōnsul errat</i>. Unlike <i>autem</i> and <i>enim</i>, it can stand first." },
        { id: "c11-fin-11", type: "choice", shuffle: true,
          prompt: "Which are the principal parts of <i>mittō</i>, “send”?",
          options: forms(["mittō, mittere, mīsī, missum", "mittō, mittere, mittam, missum", "mittō, mittis, mittit", "mittere, mittō, mīsī, missum"]), answer: "mittō, mittere, mīsī, missum",
          whyNot: {
            "mittō, mittere, mittam, missum": "<i>Mittam</i>, “I will send”, is the future, not a principal part.",
            "mittō, mittis, mittit": "Those are three forms of the present. <i>Mittō</i> has four principal parts.",
            "mittere, mittō, mīsī, missum": "First comes the “I” form, <i>mittō</i>, then the infinitive, <i>mittere</i>."
          },
          clues: [
            { say: "The principal parts start with the “I” form, then the infinitive.", eliminates: "mittere, mittō, mīsī, missum" },
            { say: "<i>Mittō</i> has four principal parts, not three.", eliminates: "mittō, mittis, mittit" }
          ],
          why: "Check the order: the “I” form, the infinitive, then two new parts: <b>mittō, mittere, mīsī, missum</b>." },
        { id: "c11-fin-12", type: "choice", shuffle: true, gap: true,
          prompt: "“They <u>understand</u> the truth.”" + GAP_PROMPT,
          words: [n("Vēritātem", "acc", "vēritās"), T(P(v("intellegunt", "intellegō", "(they) understand"), "."))],
          translation: "They <b>understand</b> the truth.",
          options: forms(["intellegunt", "intellegent", "intellegit", "mittunt"]), answer: "intellegunt",
          whyNot: {
            "intellegent": "<i>Intellegent</i>, with <b>-ent</b>, is the future: “they will understand”. The present has <b>-unt</b>.",
            "intellegit": "<i>Intellegit</i> ends in a lone <b>-t</b>: “he / she / it understands”. The English says “they”.",
            "mittunt": "<i>Mittunt</i> means “they send”. The English says “understand”."
          },
          clues: [
            { say: "“Understand” is the present: <b>-unt</b>, not <b>-ent</b>.", eliminates: "intellegent" },
            { say: "“They”: <b>-nt</b>.", eliminates: "intellegit" }
          ],
          why: "Read the entry: <i>intellegō, intellegere</i>, third family, like <i>agō</i>. In its present, “they” ends in <b>-unt</b>: <b>intellegunt</b>, “they understand”." },
        { id: "c11-fin-13", type: "choice", shuffle: true, gap: true,
          prompt: "“They <u>feel</u> great fear.”" + GAP_PROMPT,
          words: [A(n("Magnum", "acc", "magnus"), "timōrem"), n("timōrem", "acc", "timor"), T(P(v("sentiunt", "sentiō", "(they) feel"), "."))],
          translation: "They <b>feel</b> great fear.",
          options: forms(["sentiunt", "sentient", "sentit", "sentītis"]), answer: "sentiunt",
          whyNot: {
            "sentient": "<i>Sentient</i>, with <b>-ient</b>, is the future: “they will feel”. The present has <b>-iunt</b>.",
            "sentit": "<i>Sentit</i> is one person: “he / she / it feels”. The English says “they”.",
            "sentītis": "<i>Sentītis</i> is “you (pl.) feel”: <b>-tis</b>. The English says “they”."
          },
          clues: [
            { say: "In the present, the fourth family has <b>-iunt</b>.", eliminates: "sentient" },
            { say: "<b>-nt</b> means “they”.", eliminates: "sentit" }
          ],
          why: "Read the entry: <i>sentiō, sentīre</i>, fourth family, like <i>audiō</i>. In its present, “they” ends in <b>-iunt</b>: <b>sentiunt</b>, “they feel”." },
        { id: "c11-fin-14", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>The same</u> consul will come tomorrow.”" + GAP_PROMPT,
          words: [T(A(pr("Īdem", "nom", "īdem", "the same"), "cōnsul")), n("cōnsul", "nom", "cōnsul"), CRAS(), P(v("veniet", "veniō", "will come"), ".")],
          translation: "<b>The same</b> consul will come tomorrow.",
          options: forms(["īdem", "idem", "eundem", "eadem"]), answer: "īdem",
          whyNot: {
            "idem": "<i>Idem</i>, with a short i, is neuter. <i>Cōnsul</i> is masculine.",
            "eundem": "<i>Eundem</i> is the object form. The consul is the subject.",
            "eadem": "<i>Eadem</i> is feminine, or neuter plural. <i>Cōnsul</i> is masculine, one man."
          },
          clues: [
            { say: "The masculine subject form has a long ī.", eliminates: "idem" },
            { say: "The consul comes: the subject.", eliminates: "eundem" }
          ],
          why: "Find the noun: <i>cōnsul</i>, masculine, the subject. The masculine subject form has a long ī: <b>īdem cōnsul</b>, “the same consul”. <i>Idem</i> is neuter." },
        { id: "c11-fin-15", type: "choice", shuffle: true,
          prompt: "Which word means “head”?",
          options: forms(["caput", "corpus", "cōnsul", "carmen"]), answer: "caput",
          whyNot: {
            "corpus": "<i>Corpus</i> means “body”: the whole, not the head on top.",
            "cōnsul": "<i>Cōnsul</i> means “consul”, one of Rome’s two leaders: a person, not a part of one.",
            "carmen": "<i>Carmen</i> means “song, poem”: something sung, not a part of the body."
          },
          clues: [
            { say: "<i>Corpus</i> is the whole body.", eliminates: "corpus" },
            { say: "<i>Carmen</i> is a song.", eliminates: "carmen" }
          ],
          why: "<b>caput, capitis</b>, n.: “head”. Like <i>corpus</i> and <i>carmen</i>, it is a neuter noun of the third declension: <i>caput magnum</i>." }
      ]
    }
  ];

  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["11"] = {
    chapter: 11,
    grade: 7,
    title: "I, you, he, she, it: <i>ego</i>, <i>tū</i>, <i>is</i>",
    bookTitle: "Personal Pronouns Ego, Tū, and Is; Demonstratives Is and Īdem",
    jobs: JOBS,
    method: [
      { title: "Who is it?", text: "ego and nōs speak; tū and vōs are spoken to; is, ea, id are spoken about. A verb’s ending already names its subject." },
      { title: "Read its case", text: "As with a noun: mihi to me, mē me, mēcum with me; eī to him or to her, eum him, eam her." },
      { title: "Whose is it?", text: "meus, tuus, noster, vester agree with the thing owned; eius, eōrum, eārum follow the owner, not the thing owned." }
    ],
    /* the Notebook's word list: every word of chapter 11, and every older word of the sentences and questions */
    wordList: {
      intro: "Every Latin word of chapter 11, and every older word that the sentences and questions of these case files use, with its full dictionary entry. For a noun: the word, its genitive, its gender (m. = masculine, f. = feminine, n. = neuter) and its meaning. For a describing word: its three forms. For a verb: its principal parts. For a little word like in or cum: the case it takes.",
      groups: [
        { title: "Chapter 11: nouns", items: [
          { la: "caput, capitis", note: "n.", en: "head, leader; beginning; life; heading; chapter" },
          { la: "cōnsul, cōnsulis", note: "m.", en: "consul" },
          { la: "nēmō, nūllīus, nēminī, nēminem, nūllō, (or) nūllā", note: "m./f.", en: "no one, nobody (“of no one” and “from no one” are borrowed from <i>nūllus</i>)" }
        ] },
        { title: "Chapter 11: I, you, he, she, it", items: [
          { la: "ego, meī", en: "I (more than one: <i>nōs</i>, we)" },
          { la: "tū, tuī", en: "you (more than one: <i>vōs</i>)" },
          { la: "is, ea, id", en: "this, that; he, she, it (“his, her, its”: <i>eius</i>; “their”: <i>eōrum</i>, <i>eārum</i>)" }
        ] },
        { title: "Chapter 11: the same", items: [
          { la: "īdem, eadem, idem", en: "the same (<i>is, ea, id</i> with <b>-dem</b>: <i>eiusdem</i>, <i>eīdem</i>, <i>eundem</i>)" }
        ] },
        { title: "Chapter 11: describing words", items: [
          { la: "amīcus, amīca, amīcum", en: "friendly (with a dative: <i>amīcus mihi</i>, friendly to me)" },
          { la: "cārus, cāra, cārum", en: "dear (with a dative: <i>cārus mihi</i>, dear to me)" }
        ] },
        { title: "Chapter 11: small words", items: [
          { la: "quod", en: "because" },
          { la: "neque, nec", en: "and not, nor" },
          { la: "neque... neque, (or) nec… nec", en: "neither … nor" },
          { la: "autem", en: "however, moreover (never the first word: it stands second)" },
          { la: "bene", en: "well, satisfactorily, quite" },
          { la: "etiam", en: "even, also" }
        ] },
        { title: "Chapter 11: verbs", items: [
          { la: "intellegō, intellegere, intellēxī, intellēctum", en: "to understand (third conjugation)" },
          { la: "mittō, mittere, mīsī, missum", en: "to send, to let go (third conjugation)" },
          { la: "sentiō, sentīre, sēnsī, sēnsum", en: "to feel, to perceive, to think, to experience, to sense (fourth conjugation)" }
        ] },
        { title: "Older nouns (first declension)", items: [
          { la: "agricola, agricolae", note: "m.", en: "farmer" },
          { la: "culpa, culpae", note: "f.", en: "blame, fault" },
          { la: "fēmina, fēminae", note: "f.", en: "woman" },
          { la: "fīlia, fīliae", note: "f.", en: "daughter" },
          { la: "litterae, litterārum", note: "f. (pl.)", en: "a letter (one that is written and sent); literature" },
          { la: "patria, patriae", note: "f.", en: "fatherland, native land, (one’s) country" },
          { la: "pecūnia, pecūniae", note: "f.", en: "money" },
          { la: "poēta, poētae", note: "m.", en: "poet" },
          { la: "puella, puellae", note: "f.", en: "girl" },
          { la: "rēgīna, rēgīnae", note: "f.", en: "queen" },
          { la: "rosa, rosae", note: "f.", en: "rose" },
          { la: "terra, terrae", note: "f.", en: "earth, ground, land, country" },
          { la: "via, viae", note: "f.", en: "way, road, street" }
        ] },
        { title: "Older nouns (second declension)", items: [
          { la: "ager, agrī", note: "m.", en: "field, farm" },
          { la: "amīcus, amīcī (m.), and amīca, amīcae (f.)", en: "friend" },
          { la: "cōnsilium, cōnsiliī", note: "n.", en: "plan, purpose, counsel, advice, judgment, wisdom" },
          { la: "discipulus, discipulī (m.); discipula, discipulae (f.)", en: "learner, pupil, student" },
          { la: "dōnum, dōnī", note: "n.", en: "gift, present" },
          { la: "fīlius, fīliī", note: "m.", en: "son" },
          { la: "liber, librī", note: "m.", en: "book (not <i>līber</i>, “free”)" },
          { la: "locus, locī", note: "m.", en: "place; passage in literature" },
          { la: "magister, magistrī (m.); magistra, magistrae (f.)", en: "teacher" },
          { la: "nihil", note: "n.", en: "nothing" },
          { la: "perīculum, perīculī", note: "n.", en: "danger, risk" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" },
          { la: "vir, virī", note: "m.", en: "man, hero" }
        ] },
        { title: "Older nouns (third declension)", items: [
          { la: "amor, amōris", note: "m.", en: "love" },
          { la: "carmen, carminis", note: "n.", en: "song, poem" },
          { la: "corpus, corporis", note: "n.", en: "body" },
          { la: "frāter, frātris", note: "m.", en: "brother" },
          { la: "nōmen, nōminis", note: "n.", en: "name" },
          { la: "pāx, pācis", note: "f.", en: "peace" },
          { la: "rēx, rēgis", note: "m.", en: "king" },
          { la: "soror, sorōris", note: "f.", en: "sister" },
          { la: "timor, timōris", note: "m.", en: "fear" },
          { la: "vēritās, vēritātis", note: "f.", en: "truth" },
          { la: "virtūs, virtūtis", note: "f.", en: "manliness, courage; excellence, character, worth, virtue" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "beātus, beāta, beātum", en: "happy, fortunate, blessed" },
          { la: "bonus, bona, bonum", en: "good, kind" },
          { la: "magnus, magna, magnum", en: "large, great; important" },
          { la: "meus, mea, meum", en: "my" },
          { la: "multus, multa, multum", en: "much, many" },
          { la: "noster, nostra, nostrum", en: "our, ours" },
          { la: "novus, nova, novum", en: "new; strange" },
          { la: "nūllus, nūlla, nūllum", en: "not any, no, none (<i>nūllīus</i>, <i>nūllī</i>)" },
          { la: "pulcher, pulchra, pulchrum", en: "beautiful, handsome; fine" },
          { la: "tuus, tua, tuum", en: "your (one person’s)" },
          { la: "ūnus, ūna, ūnum", en: "one, single, alone (<i>ūnīus</i>, <i>ūnī</i>)" },
          { la: "vester, vestra, vestrum", en: "your, yours (more than one person’s)" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "agō, agere, ēgī, āctum", en: "to drive, to lead, to do, to act; to pass, to spend (life or time)" },
          { la: "amō, amāre, amāvī, amātum", en: "to love, to like" },
          { la: "audiō, audīre, audīvī, audītum", en: "to hear, to listen to (fourth conjugation)" },
          { la: "capiō, capere, cēpī, captum", en: "to take, to capture, to seize, to get (third conjugation, with an i: <i>capiō</i>, <i>capiunt</i>)" },
          { la: "cēnō, cēnāre, cēnāvī, cēnātum", en: "to dine" },
          { la: "dīcō, dīcere, dīxī, dictum", en: "to say, to tell, to speak; to name, to call" },
          { la: "dō, dare, dedī, datum", en: "to give, to offer" },
          { la: "doceō, docēre, docuī, doctum", en: "to teach" },
          { la: "errō, errāre, errāvī, errātum", en: "to wander; to err, to go astray, to make a mistake" },
          { la: "fugiō, fugere, fūgī, fugitūrum", en: "to flee, to hurry away; to escape, to go into exile; to avoid, to shun" },
          { la: "habeō, habēre, habuī, habitum", en: "to have, to hold, to possess; to consider, to regard" },
          { la: "inveniō, invenīre, invēnī, inventum", en: "to come upon, to find, to discover" },
          { la: "laudō, laudāre, laudāvī, laudātum", en: "to praise" },
          { la: "possum, posse, potuī", en: "to be able, can, could, to have power" },
          { la: "(re)maneō, (re)manēre, (re)mānsī, (re)mānsum", en: "to remain, to stay, to abide, to continue" },
          { la: "scrībō, scrībere, scrīpsī, scrīptum", en: "to write, to compose" },
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist" },
          { la: "terreō, terrēre, terruī, territum", en: "to frighten, to terrify" },
          { la: "veniō, venīre, vēnī, ventum", en: "to come, to arrive" },
          { la: "videō, vidēre, vīdī, vīsum", en: "to see; to observe, to understand" },
          { la: "vincō, vincere, vīcī, victum", en: "to conquer, to overcome" },
          { la: "vīvō, vīvere, vīxī, vīctum", en: "to live" },
          { la: "vocō, vocāre, vocāvī, vocātum", en: "to call, to summon" }
        ] },
        { title: "Older little words", items: [
          { la: "ad", note: "preposition (takes the accusative)", en: "to, up to, near to" },
          { la: "crās", en: "tomorrow" },
          { la: "cum", note: "preposition (takes the ablative)", en: "with (on the end of <i>mē</i>, <i>tē</i>, <i>nōbīs</i>, <i>vōbīs</i>: <i>mēcum</i>)" },
          { la: "dē", note: "preposition (takes the ablative)", en: "down from, from; about, concerning" },
          { la: "enim", en: "for, in fact, truly (never the first word: it stands second)" },
          { la: "et", en: "and; even" },
          { la: "et... et", en: "both … and" },
          { la: "hodiē", en: "today" },
          { la: "igitur", en: "therefore, consequently" },
          { la: "in", note: "preposition (takes the ablative here)", en: "in, on" },
          { la: "nōn", en: "not" },
          { la: "saepe", en: "often" },
          { la: "satis", note: "n.", en: "enough, sufficient, sufficiently" },
          { la: "sed", en: "but" },
          { la: "semper", en: "always" },
          { la: "sī", en: "if" },
          { la: "sine", note: "preposition (takes the ablative)", en: "without" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
