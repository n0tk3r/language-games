/*!
 * Case Detective: the case files of Wheelock's chapter 13 (7th grade, Latin IB), unit "13" (2.16).
 *
 * This file is DATA ONLY. It sets window.CD_UNITS["13"] and has no other effect. The game loads it when a
 * player's casebook opens chapter 13 (js/courses.js lists it, with its add-ons js/units/ch13t.js and ch13l.js).
 *
 * Strings named say / right / wrong / why / prompt / translation / hook / en (of the word list) / title (of
 * the unit and of a word-list group), and the texts in whyNot, may contain the inline tags <b>, <i> and <u>
 * only. Everything else is plain text: file titles and blurbs, the method, recap items, option labels and subs,
 * a word's g and tag, a word-list note.
 *
 * Shape: the unit shape of js/units/ch11.js. Everything not listed there is as in CD_DATA (see the header of
 * js/data.js):
 *
 * CD_UNITS["13"] = {
 *   chapter: 13, grade: 7, title, bookTitle,     // bookTitle: Wheelock's own chapter title
 *   jobs:     { pred }   the predicate nominative, exactly as js/units/ch04.js and ch11.js define it
 *   method:   [{ title, text }] x3,
 *   (no charts of its own: the Notebook's charts of the reflexive pronouns, suus, ipse and quisque are the
 *   game's, in js/charts-cd.js; a beat of each file points there)
 *   wordList: { intro, groups: [{ title, items: [{ la, note?, en }] }] },
 *   files: [
 *     c13-se         1  sē and sibi point back to the subject: himself, herself, themselves; suī, "of himself";
 *                       sēcum; no nominative; sē against eum
 *     c13-me-te      2  mē, tē, nōs, vōs, mihi, tibi, vōbīs as reflexives: the subject decides; nōbīscum
 *     c13-suus       3  suus, sua, suum: his own, her own, their own; it agrees with the thing owned
 *     c13-eius       4  suus against eius, eōrum, eārum: the subject's own, or another's
 *     c13-ipse       5  ipse, ipsa, ipsum: the king himself; ipsīus, ipsī; the neuter ipsum
 *     c13-ipse-se    6  ipse (stress) against sē (the object); ipse against īdem; ego ipse, vōs ipsī
 *     c13-words      7  quisque, quidque, cuiusque, cuique; dīvitiae (plural), ante, per, nam, ōlim; the four
 *                       new verbs alō, dīligō, iungō, stō
 *     c13-final      8  the chapter mixed
 *   ]
 * }
 * Each file names the Notebook chart of its rounds (notebook: "<chart id>", 2.14).
 * "Say It in English" (c13-say, file 9, add-on "13t") and "Say It in Latin" (c13-lat, file 10, add-on "13l") come
 * after these; then the "Every noun" (c13-nouns) and "Every verb" (c13-verbs) files, which the game makes.
 *
 * Words: chapters 1 to 13 of the vocabulary file only. Every lemma is a headword of that file letter for letter,
 * and every word-list entry is its full dictionary entry. Every Latin card and every Latin word of a text is a
 * real form of a word of chapters 1 to 13, macrons as the book prints them; the forms of suī, suus, ipse and
 * quisque are those of the Notebook's charts (each cell's first form: sē, never its second form), and those of
 * ego, tū, is and īdem those of chapter 11's. sē, sibi, suī (of himself) and sēcum are forms of the book's entry
 * suī; sēcum, mēcum, nōbīscum are one word each. Two real words wrongly joined stand as a wrong card only as
 * cum sē, cum nōbīs, cum eā (the right card is sēcum, nōbīscum). Verbs: the six tenses of the indicative active,
 * built as chapter 12's file builds them; a principal part beyond the second only inside an entry or in a question
 * on that verb's principal parts.
 * Option keys. A Latin card's key is its form, or the words it shows (latin: true). A card that names a case has
 * the key of the case.
 * Word: { w, r, lemma, g, t?, after?, tag? } as in data.js. A pronoun's g is the English of its own form where the
 * entry's would mislead ("to himself, to herself, to themselves", "of ... himself"). Tags: "describes X" (suus,
 * ipse, a describing word, and their noun or pronoun), "says what X is / are", "after X" (a noun or pronoun after
 * in, dē, cum, prō, ante, per). A pronoun that stands alone has the role of its own case and no tag; eius, eōrum
 * and eārum are genitives.
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* the meaning of each noun, describing word and pronoun: shown when a word is tapped, so it never tells the
     case (a pronoun's form may carry its own English, see the head of this file) */
  var LEX = {
    "ager": "field, farm", "agricola": "farmer", "amīcus": "friend", "Asia": "Asia", "Caesar": "Caesar",
    "carmen": "song, poem", "Cicerō": "Cicero", "cōnsilium": "plan, advice", "cōnsul": "consul",
    "discipulus": "student, pupil", "dīvitiae": "riches, wealth", "dōnum": "gift", "factum": "deed, act",
    "fāma": "rumor, report; fame", "fēmina": "woman", "fīlia": "daughter", "fīlius": "son", "frāter": "brother",
    "laus": "praise", "liber": "book", "litterae": "a letter (that is sent), literature", "locus": "place",
    "magister": "teacher", "māter": "mother", "medicus": "doctor", "nōmen": "name", "pater": "father",
    "patria": "country, fatherland", "pecūnia": "money", "poēta": "poet", "porta": "gate", "puella": "girl",
    "puer": "boy", "rēgīna": "queen", "rēx": "king", "signum": "sign, signal", "terra": "land, earth",
    "vēritās": "truth", "vir": "man",
    "beātus": "happy", "bonus": "good, kind", "doctus": "learned, skilled", "parvus": "small", "suus": "his own, her own, its own, their own",
    "ego": "I", "tū": "you (sg.)", "is": "he, she, it; this, that", "īdem": "the same",
    "ipse": "himself, herself, itself; the very", "quisque": "each one", "nihil": "nothing"
  };

  function ext(o, extra) { if (extra) { for (var k in extra) { o[k] = extra[k]; } } return o; }
  /** noun, describing word or pronoun, with the meaning of its entry */
  function n(form, role, lemma, extra) { return ext({ w: form, r: role, lemma: lemma, g: LEX[lemma] }, extra); }
  /** a pronoun's form with the English of this form (“to himself”, “with us”, “his, her, its”) */
  function pr(form, role, lemma, gloss, extra) { return ext({ w: form, r: role, lemma: lemma, g: gloss }, extra); }
  /** verb, with the meaning of this exact form */
  function v(form, lemma, gloss, extra) { return ext({ w: form, r: "verb", lemma: lemma, g: gloss }, extra); }
  /** a word without a case of its own to find (an adverb, a little word, "not") */
  function x(form, lemma, gloss) { return { w: form, r: null, lemma: lemma, g: gloss }; }
  /** mark the highlighted target word */
  function T(word) { word.t = true; return word; }
  /** punctuation printed right after the word */
  function P(word, punct) { word.after = punct; return word; }
  /** a describing or pointing word, suus or ipse: its label names the noun or pronoun it goes with */
  function A(word, noun) { word.tag = "describes " + noun; return word; }
  /** a predicate word: its label names the subject and the verb (“says what Cōnsilium is”) */
  function PR(word, subject, be) { word.tag = "says what " + subject + " " + be; return word; }
  /** after a little word that takes a case (“after per”) */
  function AFTER(word, little) { word.tag = "after " + little; return word; }
  function cap(s, capital) { return capital ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  function IN() { return x("in", "in", "in, on"); }
  function CUM(capital) { return x(cap("cum", capital), "cum", "with"); }
  function DE() { return x("dē", "dē", "about, down from"); }
  function PRO() { return x("prō", "prō", "for, on behalf of; in front of"); }
  /** ante and per with the accusative (chapter 13) */
  function ANTE() { return x("ante", "ante", "before, in front of"); }
  function PER(capital) { return x(cap("per", capital), "per", "through; (with sē) by"); }
  function SEMPER(capital) { return x(cap("semper", capital), "semper", "always"); }
  function NUMQUAM(capital) { return x(cap("numquam", capital), "numquam", "never"); }
  function HODIE(capital) { return x(cap("hodiē", capital), "hodiē", "today"); }
  function NIMIS(capital) { return x(cap("nimis", capital), "nimis", "too, too much"); }
  function NON() { return x("nōn", "nōn", "not"); }
  function ET() { return x("et", "et", "and"); }

  /* the English of the pronouns' forms (a tap shows it) */
  var SE = "himself, herself, itself, themselves";
  var SIBI = "to himself, to herself, to themselves";
  var IPSE_PL = "themselves; the very";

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
      id: "c13-se", n: 1, title: "Himself, Herself: sē", notebook: "c13-reflexive",
      blurb: "When the doer does it to himself: sē.",
      briefing: [
        { mood: "wave",
          say: "Chapter 11 gave you “him”, “her” and “them”: <i>eum</i>, <i>eam</i>, <i>eōs</i>. But what if the doer does it to himself?" },
        { mood: "point",
          say: "Then Latin says <i>sē</i>: <i>Magister sē laudat</i>, “The teacher praises himself.”" },
        { mood: "think", show: "recap",
          say: "One small set serves he, she, it and they: <i>suī, sibi, sē, sē</i>. <i>Sē laudant</i>: “They praise themselves.”" },
        { mood: "point", point: "notebook", chart: "c13-reflexive",
          say: "It has no subject form: it always points back to the subject. The chart is in your <b>Notebook</b>." },
        { mood: "search",
          say: "Who does it to whom? Let’s find out, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "gen", text: "suī: of himself, of herself, of themselves" },
          { k: "dat", text: "sibi: to himself, for herself, to themselves" },
          { k: "acc", text: "sē: himself, herself, themselves (the object)" },
          { k: "abl", text: "dē sē: about himself; sēcum: with himself" },
          { k: "nom", text: "no subject form: sē points back to the subject" }
        ]
      },
      questions: [
        { id: "c13-se-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy praises <u>himself</u>.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), T(pr("sē", "acc", "suī", SE)), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The boy praises <b>himself</b>.",
          options: forms(["sē", "eum", "sibi", "is"]), answer: "sē",
          whyNot: {
            "eum": "<i>Eum</i> is “him”: another person, not the boy himself.",
            "sibi": "<i>Sibi</i> is “to himself”. Here he is the one praised: the object.",
            "is": "After <i>puer</i>, <i>is</i> points: “that boy praises”. Then the praise has no object."
          },
          clues: [
            { say: "The boy praises himself, not another person.", eliminates: "eum" },
            { say: "He is praised: the object, not “to himself”.", eliminates: "sibi" }
          ],
          why: "Ask: is the one praised the same as the subject? Yes, the boy: <b>sē</b>, “himself”. <i>Sē</i> points back to the subject; another person is <i>eum</i>." },
        { id: "c13-se-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The woman blames <u>herself</u>.”" + GAP_PROMPT,
          words: [n("Fēmina", "nom", "fēmina"), T(pr("sē", "acc", "suī", SE)), P(v("culpat", "culpō", "blames"), ".")],
          translation: "The woman blames <b>herself</b>.",
          options: forms(["sē", "eam", "ea", "sibi"]), answer: "sē",
          whyNot: {
            "eam": "<i>Eam</i> is “her”: another woman. Here the one blamed is the woman herself, the subject.",
            "ea": "After <i>fēmina</i>, <i>ea</i> points: “that woman blames”. Then the blame has no object.",
            "sibi": "<i>Sibi</i> is “to herself”. She is the one blamed: the object."
          },
          clues: [
            { say: "She blames herself, not another woman.", eliminates: "eam" },
            { say: "She is blamed: the object, not “to herself”.", eliminates: "sibi" }
          ],
          why: "Ask: is the one blamed the same as the subject? Yes, the woman: <b>sē</b>, “herself”. The same <i>sē</i> is “himself” for a man." },
        { id: "c13-se-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The poets always praise <u>themselves</u>.”" + GAP_PROMPT,
          words: [n("Poētae", "nom", "poēta"), T(pr("sē", "acc", "suī", SE)), SEMPER(), P(v("laudant", "laudō", "praise"), ".")],
          translation: "The poets always praise <b>themselves</b>.",
          options: forms(["sē", "eōs", "eī", "sibi"]), answer: "sē",
          whyNot: {
            "eōs": "<i>Eōs</i> is “them”: other people, not the poets.",
            "eī": "After <i>poētae</i>, <i>eī</i> points: “those poets praise”. Then the praise has no object.",
            "sibi": "<i>Sibi</i> is “to themselves”. They are the ones praised: the object."
          },
          clues: [
            { say: "The poets praise themselves, not other people.", eliminates: "eōs" },
            { say: "“Themselves” is the object, not “they”.", eliminates: "eī" }
          ],
          why: "Ask: are the ones praised the subject? Yes, the poets themselves: <b>sē</b>. The same <i>sē</i> serves one and many: “himself” or “themselves”." },
        { id: "c13-se-4", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Rēx", "nom", "rēx"), T(pr("sē", "acc", "suī", SE)), NUMQUAM(), P(v("culpat", "culpō", "blames"), ".")],
          translation: "The king never blames <b>himself</b>.",
          options: cases(["acc", "nom", "dat", "abl"]), answer: "acc",
          whyNot: {
            nom: "<i>Sē</i> has no nominative: it is never the subject. The king is.",
            dat: "The dative is <i>sibi</i>, “to himself”. Here nothing is given: the king is the one blamed.",
            abl: "<i>Sē</i> is the ablative after a little word like <i>dē</i>, or with <i>cum</i> joined on: <i>sēcum</i>. None stands here."
          },
          clues: [
            { say: "<i>Sē</i> is never the subject.", eliminates: "nom" },
            { say: "“To himself” would be <i>sibi</i>.", eliminates: "dat" }
          ],
          why: "Ask who is blamed: the king himself, so <i>sē</i> gets the action. The one who gets the action is the object: the <b>accusative</b>." },
        { id: "c13-se-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The consul gives the praise <u>to himself</u>.”" + GAP_PROMPT,
          words: [n("Cōnsul", "nom", "cōnsul"), n("laudem", "acc", "laus"), T(pr("sibi", "dat", "suī", SIBI)), P(v("dat", "dō", "gives"), ".")],
          translation: "The consul gives the praise <b>to himself</b>.",
          options: forms(["sibi", "eī", "sē", "suī"]), answer: "sibi",
          whyNot: {
            "eī": "<i>Eī</i> is “to him”: another person. Here the consul gives the praise to himself, the subject.",
            "sē": "<i>Sē</i> is “himself” as the object. Here the praise is the object.",
            "suī": "<i>Suī</i> is “of himself”, the genitive. The English says “to himself”: one who receives."
          },
          clues: [
            { say: "He gives it to himself, not to another person.", eliminates: "eī" },
            { say: "The praise is the object: “to himself”.", eliminates: "sē" }
          ],
          why: "Ask who receives the praise: the consul himself. One who receives is in the dative, and the dative of <i>suī</i> is <b>sibi</b>, “to himself”." },
        { id: "c13-se-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The boys save the money <u>for themselves</u>.”" + GAP_PROMPT,
          words: [n("Puerī", "nom", "puer"), n("pecūniam", "acc", "pecūnia"), T(pr("sibi", "dat", "suī", SIBI)), P(v("servant", "servō", "save"), ".")],
          translation: "The boys save the money <b>for themselves</b>.",
          options: forms(["sibi", "eīs", "sē", "eōrum"]), answer: "sibi",
          whyNot: {
            "eīs": "<i>Eīs</i> is “for them”: other people. Here the boys save it for themselves, the subject.",
            "sē": "<i>Sē</i> is “themselves” as the object. The money is the object.",
            "eōrum": "<i>Eōrum</i> is “their”, of other people. The English says “for themselves”: the dative."
          },
          clues: [
            { say: "For themselves, not for other people.", eliminates: "eīs" },
            { say: "The money is the object: “for themselves”.", eliminates: "sē" }
          ],
          why: "Ask for whom: for the boys themselves, the subject. Here “for” is the dative, and the dative is <b>sibi</b> for one and for many." },
        { id: "c13-se-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher says nothing about <u>himself</u>.”" + GAP_PROMPT,
          words: [n("Magister", "nom", "magister"), DE(), T(AFTER(pr("sē", "abl", "suī", SE), "dē")), n("nihil", "acc", "nihil"), P(v("dīcit", "dīcō", "says"), ".")],
          translation: "The teacher says nothing about <b>himself</b>.",
          options: forms(["sē", "eō", "sibi", "eum"]), answer: "sē",
          whyNot: {
            "eō": "<i>Dē eō</i> is “about him”: another person. Here the teacher speaks about himself, the subject.",
            "sibi": "<i>Sibi</i> is the dative. <i>Dē</i> takes the ablative, and the ablative is <i>sē</i>.",
            "eum": "<i>Eum</i> is “him”: another person. And <i>dē</i> takes the ablative."
          },
          clues: [
            { say: "About himself, not about another person.", eliminates: "eō" },
            { say: "<i>Dē</i> takes the ablative, not the dative.", eliminates: "sibi" }
          ],
          why: "Ask who “himself” is: the teacher, the subject, so a form of <i>suī</i>. <i>Dē</i> takes the ablative, and the ablative of <i>suī</i> is <b>sē</b>: <i>dē sē</i>." },
        { id: "c13-se-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The queen leads the boys <u>with her</u> (with herself).”" + GAP_PROMPT,
          words: [n("Rēgīna", "nom", "rēgīna"), n("puerōs", "acc", "puer"), T(pr("sēcum", "abl", "suī", "with himself, with herself, with themselves")), P(v("dūcit", "dūcō", "leads"), ".")],
          translation: "The queen leads the boys <b>with her</b>.",
          options: forms(["sēcum", "cum eā", "cum sē", "sibi"]), answer: "sēcum",
          whyNot: {
            "cum eā": "<i>Cum eā</i> is “with her”: another woman. Here the queen takes the boys with herself, the subject.",
            "cum sē": "Latin joins them: <i>cum</i> goes on the end, as in <i>mēcum</i>.",
            "sibi": "<i>Sibi</i> is “to herself”. The English says “with her”: that needs <i>cum</i>."
          },
          clues: [
            { say: "With herself, not with another woman.", eliminates: "cum eā" },
            { say: "Think of <i>mēcum</i>: <i>cum</i> goes on the end.", eliminates: "cum sē" }
          ],
          why: "Ask whom “her” means: the queen, the subject, so <i>sē</i>. <i>Cum</i> goes on its end: <b>sēcum</b>, one word, like <i>mēcum</i> and <i>tēcum</i>." },
        { id: "c13-se-9", type: "choice", shuffle: true,
          prompt: "<i>suī, sibi, sē, sē</i>: which case does the reflexive pronoun <b>not</b> have?",
          options: cases(["nom", "gen", "dat", "abl"]), answer: "nom",
          whyNot: {
            gen: "It has a genitive: <i>suī</i>, “of himself”.",
            dat: "It has a dative: <i>sibi</i>, “to himself”.",
            abl: "It has an ablative: <i>sē</i>, as in <i>dē sē</i>."
          },
          clues: [
            { say: "<i>Sibi</i> is “to himself”: the dative.", eliminates: "dat" },
            { say: "<i>Dē sē</i>: <i>sē</i> is the ablative too.", eliminates: "abl" }
          ],
          why: "Match the forms: <i>suī</i> genitive, <i>sibi</i> dative, <i>sē</i> accusative and ablative. It points back to the subject, so it is never the subject: no <b>nominative</b>." },
        { id: "c13-se-10", type: "choice", shuffle: true,
          prompt: "Which form means “of himself”, as in <i>amor ___</i>, “love of himself”?",
          options: forms(["suī", "sibi", "sē", "eius"]), answer: "suī",
          whyNot: {
            "sibi": "<i>Sibi</i> is “to himself”, the dative. “Of himself” asks for the genitive.",
            "sē": "<i>Sē</i> is “himself” as the object, or after a little word. “Of himself” asks for the genitive.",
            "eius": "<i>Eius</i> is “of him”: another person. In <i>amor suī</i> he loves himself, not someone else."
          },
          clues: [
            { say: "“To himself” is <i>sibi</i>.", eliminates: "sibi" },
            { say: "Love of himself, not of another person.", eliminates: "eius" }
          ],
          why: "Here “of” asks for the genitive, and the reflexive’s genitive is <b>suī</b>, used with a feeling: <i>amor suī</i>. This <i>suī</i> never means “his own”." },
        { id: "c13-se-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher praises <u>him</u> (the boy).”" + GAP_PROMPT,
          words: [n("Magister", "nom", "magister"), T(pr("eum", "acc", "is", "him")), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The teacher praises <b>him</b> (the boy).",
          options: forms(["eum", "sē", "eī", "is"]), answer: "eum",
          whyNot: {
            "sē": "<i>Sē</i> would point back to the teacher: “The teacher praises himself.”",
            "eī": "<i>Eī</i> is “to him”, or “they”. The boy is the one praised: the object.",
            "is": "After <i>magister</i>, <i>is</i> points: “that teacher praises”. Then the praise has no object."
          },
          clues: [
            { say: "The boy is meant, not the teacher himself.", eliminates: "sē" },
            { say: "The boy is praised: the object.", eliminates: "is" }
          ],
          why: "Ask: is the one praised the subject? No, it is the boy, someone else: <b>eum</b>, “him”, the object. <i>Sē</i> would be the teacher himself." }
      ]
    },

    /* ============================ FILE 2 ============================ */
    {
      id: "c13-me-te", n: 2, title: "Myself, Yourself: mē, tē", notebook: "c13-reflexive",
      blurb: "I, you, we: the pronoun you know points back by itself.",
      briefing: [
        { mood: "wave",
          say: "“I praise myself”, “I love my own country”: for these, Latin needs no new word." },
        { mood: "point",
          say: "<i>Mē laudō</i>: <i>mē</i> is “me” and “myself”. <i>Tē laudās</i>: “you (sg.) praise yourself”." },
        { mood: "think", show: "recap",
          say: "The subject decides: I, <i>mē</i>; you (sg.), <i>tē</i>; we, <i>nōs</i>; you (pl.), <i>vōs</i>; he, she, they, <i>sē</i>." },
        { mood: "point", point: "notebook", chart: "c13-reflexive",
          say: "Only the third person has a set of its own, <i>suī, sibi, sē</i>. The chart is in your <b>Notebook</b>." },
        { mood: "search",
          say: "Read the verb’s ending first: it tells you who the subject is." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "acc", text: "mē laudō: I praise myself" },
          { k: "acc", text: "tē laudās: you (sg.) praise yourself" },
          { k: "acc", text: "sē laudat: he praises himself, she praises herself" },
          { k: "acc", text: "nōs laudāmus: we praise ourselves" },
          { k: "acc", text: "vōs laudātis: you (pl.) praise yourselves" },
          { k: "acc", text: "sē laudant: they praise themselves" }
        ]
      },
      questions: [
        { id: "c13-me-1", type: "choice", shuffle: true, gap: true,
          prompt: "“I never praise <u>myself</u>.”" + GAP_PROMPT,
          words: [NUMQUAM(true), T(pr("mē", "acc", "ego", "me, myself")), P(v("laudō", "laudō", "I praise"), ".")],
          translation: "I never praise <b>myself</b>.",
          options: forms(["mē", "sē", "ego", "mihi"]), answer: "mē",
          whyNot: {
            "sē": "<i>Sē</i> is for he, she, it and they. With “I” it is <i>mē</i>.",
            "ego": "<i>Ego</i> is the subject form, “I”. <i>Laudō</i> already says “I”.",
            "mihi": "<i>Mihi</i> is “to myself”. Here I am the one praised: the object."
          },
          clues: [
            { say: "<i>Laudō</i>: the subject is I, not he or they.", eliminates: "sē" },
            { say: "“Myself” is the object, not the subject form.", eliminates: "ego" }
          ],
          why: "Read the verb: <i>laudō</i>, “I”. With “I” the reflexive is the pronoun you know: <b>mē</b>, “myself”. <i>Sē</i> is only for the third person." },
        { id: "c13-me-2", type: "choice", shuffle: true, gap: true,
          prompt: "“You (sg.) blame <u>yourself</u> too much.”" + GAP_PROMPT,
          words: [NIMIS(true), T(pr("tē", "acc", "tū", "you, yourself")), P(v("culpās", "culpō", "you (sg.) blame"), ".")],
          translation: "You (sg.) blame <b>yourself</b> too much.",
          options: forms(["tē", "sē", "tū", "vōs"]), answer: "tē",
          whyNot: {
            "sē": "<i>Sē</i> is for he, she, it and they. With “you (sg.)” it is <i>tē</i>.",
            "tū": "<i>Tū</i> is the subject form, “you (sg.)”. Here the gap is the one blamed: the object.",
            "vōs": "<i>Vōs</i> is more than one, “yourselves”. <i>Culpās</i> is one person."
          },
          clues: [
            { say: "<i>Culpās</i>: the subject is you (sg.), not he.", eliminates: "sē" },
            { say: "<i>Culpās</i> is one person, not more than one.", eliminates: "vōs" }
          ],
          why: "Read the verb: <i>culpās</i>, “you (sg.)”. With “you (sg.)” the reflexive is the pronoun you know: <b>tē</b>, “yourself”." },
        { id: "c13-me-3", type: "choice", shuffle: true, gap: true,
          prompt: "“We always praise <u>ourselves</u>.”" + GAP_PROMPT,
          words: [SEMPER(true), T(pr("nōs", "acc", "ego", "us, ourselves")), P(v("laudāmus", "laudō", "we praise"), ".")],
          translation: "We always praise <b>ourselves</b>.",
          options: forms(["nōs", "sē", "nōbīs", "vōs"]), answer: "nōs",
          whyNot: {
            "sē": "<i>Sē</i> is for he, she, it and they. With “we” it is <i>nōs</i>.",
            "nōbīs": "<i>Nōbīs</i> is “to ourselves”, the dative. Here we are the ones praised: the object.",
            "vōs": "<i>Vōs</i> is “yourselves”, for “you (pl.)”. <i>Laudāmus</i> says “we”."
          },
          clues: [
            { say: "<i>Laudāmus</i>: we, not they.", eliminates: "sē" },
            { say: "<i>Laudāmus</i> says we, not you (pl.).", eliminates: "vōs" }
          ],
          why: "Read the verb: <i>laudāmus</i>, “we”. With “we” the reflexive is the pronoun you know: <b>nōs</b>, “ourselves”. <i>Sē</i> is only for the third person." },
        { id: "c13-me-4", type: "choice", shuffle: true, gap: true,
          prompt: "“Today you (pl.) are helping <u>yourselves</u>.”" + GAP_PROMPT,
          words: [HODIE(true), T(pr("vōs", "acc", "tū", "you (pl.), yourselves")), P(v("iuvātis", "iuvō", "you (pl.) are helping"), ".")],
          translation: "Today you (pl.) are helping <b>yourselves</b>.",
          options: forms(["vōs", "sē", "vōbīs", "tē"]), answer: "vōs",
          whyNot: {
            "sē": "<i>Sē</i> is for he, she, it and they. With “you (pl.)” it is <i>vōs</i>.",
            "vōbīs": "<i>Vōbīs</i> is “to yourselves”. <i>Iuvō</i> takes the object form.",
            "tē": "<i>Tē</i> is one person. <i>Iuvātis</i> is more than one."
          },
          clues: [
            { say: "<i>Iuvātis</i>: you (pl.), not they.", eliminates: "sē" },
            { say: "<i>Iuvātis</i> is more than one person.", eliminates: "tē" }
          ],
          why: "Read the verb: <i>iuvātis</i>, “you (pl.)”. With “you (pl.)” the reflexive is <b>vōs</b>, “yourselves”, and <i>iuvō</i> takes an object." },
        { id: "c13-me-5", type: "choice", shuffle: true, gap: true,
          prompt: "“I give a gift <u>to myself</u>.”" + GAP_PROMPT,
          words: [n("Dōnum", "acc", "dōnum"), T(pr("mihi", "dat", "ego", "to me, to myself")), P(v("dō", "dō", "I give"), ".")],
          translation: "I give a gift <b>to myself</b>.",
          options: forms(["mihi", "sibi", "mē", "meī"]), answer: "mihi",
          whyNot: {
            "sibi": "<i>Sibi</i> is for he, she and they. With “I” it is <i>mihi</i>.",
            "mē": "<i>Mē</i> is “myself” as the object. The gift is the object.",
            "meī": "<i>Meī</i> is “of myself”, the genitive. The English says “to myself”: one who receives."
          },
          clues: [
            { say: "<i>Dō</i>: the subject is I.", eliminates: "sibi" },
            { say: "The gift is the object: “to myself”.", eliminates: "mē" }
          ],
          why: "Read the verb: <i>dō</i>, “I”. One who receives is in the dative: with “I” that is <b>mihi</b>, “to myself”. <i>Sibi</i> is only for the third person." },
        { id: "c13-me-6", type: "choice", shuffle: true, gap: true,
          prompt: "“You (sg.) write a letter <u>to yourself</u>.”" + GAP_PROMPT,
          words: [n("Litterās", "acc", "litterae"), T(pr("tibi", "dat", "tū", "to you, to yourself")), P(v("scrībis", "scrībō", "you (sg.) write"), ".")],
          translation: "You (sg.) write a letter <b>to yourself</b>.",
          options: forms(["tibi", "sibi", "tē", "tuī"]), answer: "tibi",
          whyNot: {
            "sibi": "<i>Sibi</i> is for he, she and they. With “you (sg.)” it is <i>tibi</i>.",
            "tē": "<i>Tē</i> is “yourself” as the object. The letter is the object.",
            "tuī": "<i>Tuī</i> is “of yourself”, the genitive. The English says “to yourself”: one who receives."
          },
          clues: [
            { say: "<i>Scrībis</i>: you (sg.) write, not he.", eliminates: "sibi" },
            { say: "The letter is the object: “to yourself”.", eliminates: "tē" }
          ],
          why: "Read the verb: <i>scrībis</i>, “you (sg.)”. One who receives is in the dative: with “you (sg.)” that is <b>tibi</b>, “to yourself”." },
        { id: "c13-me-7", type: "choice", shuffle: true, gap: true,
          prompt: "“You (pl.) give the praise <u>to yourselves</u>.”" + GAP_PROMPT,
          words: [n("Laudem", "acc", "laus"), T(pr("vōbīs", "dat", "tū", "to you (pl.), to yourselves")), P(v("datis", "dō", "you (pl.) give"), ".")],
          translation: "You (pl.) give the praise <b>to yourselves</b>.",
          options: forms(["vōbīs", "sibi", "vōs", "tibi"]), answer: "vōbīs",
          whyNot: {
            "sibi": "<i>Sibi</i> is for he, she and they. With “you (pl.)” it is <i>vōbīs</i>.",
            "vōs": "<i>Vōs</i> is “yourselves” as the object. The praise is the object.",
            "tibi": "<i>Tibi</i> is one person. <i>Datis</i> is more than one."
          },
          clues: [
            { say: "<i>Datis</i>: you (pl.), not they.", eliminates: "sibi" },
            { say: "<i>Datis</i> is more than one person.", eliminates: "tibi" }
          ],
          why: "Read the verb: <i>datis</i>, “you (pl.)”. One who receives is in the dative: with “you (pl.)” that is <b>vōbīs</b>, “to yourselves”." },
        { id: "c13-me-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The boys teach <u>themselves</u>.”" + GAP_PROMPT,
          words: [n("Puerī", "nom", "puer"), T(pr("sē", "acc", "suī", SE)), P(v("docent", "doceō", "teach"), ".")],
          translation: "The boys teach <b>themselves</b>.",
          options: forms(["sē", "nōs", "vōs", "eōs"]), answer: "sē",
          whyNot: {
            "nōs": "<i>Puerī nōs docent</i> is “The boys teach us.” “Ourselves” goes with “we”.",
            "vōs": "<i>Puerī vōs docent</i> is “The boys teach you (pl.).” “Yourselves” goes with “you (pl.)”.",
            "eōs": "<i>Eōs</i> is “them”: other people. Here the ones taught are the boys themselves, the subject."
          },
          clues: [
            { say: "<i>Docent</i>: they teach, not we.", eliminates: "nōs" },
            { say: "The boys themselves, not other people.", eliminates: "eōs" }
          ],
          why: "Read the verb: <i>docent</i>, “they”, the boys. For he, she, it and they the reflexive is <b>sē</b>; <i>nōs</i> is for “we”, <i>vōs</i> for “you (pl.)”." },
        { id: "c13-me-9", type: "choice", shuffle: true, gap: true,
          prompt: "“We have the book <u>with us</u>.”" + GAP_PROMPT,
          words: [n("Librum", "acc", "liber"), T(pr("nōbīscum", "abl", "ego", "with us, with ourselves")), P(v("habēmus", "habeō", "we have"), ".")],
          translation: "We have the book <b>with us</b>.",
          options: forms(["nōbīscum", "sēcum", "vōbīscum", "cum nōbīs"]), answer: "nōbīscum",
          whyNot: {
            "sēcum": "<i>Sēcum</i> is “with himself, with themselves”: for he, she and they. <i>Habēmus</i> says “we”.",
            "vōbīscum": "<i>Vōbīscum</i> is “with you (pl.)”. <i>Habēmus</i> says “we”: “with us”.",
            "cum nōbīs": "Latin joins them: <i>cum</i> goes on the end, <i>nōbīscum</i>."
          },
          clues: [
            { say: "<i>Habēmus</i>: we have, so “with us”.", eliminates: "sēcum" },
            { say: "<i>Cum</i> goes on the end, as in <i>mēcum</i>.", eliminates: "cum nōbīs" }
          ],
          why: "Read the verb: <i>habēmus</i>, “we”, so “us” after <i>cum</i> is <i>nōbīs</i>. <i>Cum</i> goes on its end: <b>nōbīscum</b>, one word, like <i>mēcum</i>." },
        { id: "c13-me-10", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [T(pr("Tē", "acc", "tū", "you, yourself")), NON(), P(v("intellegis", "intellegō", "you (sg.) understand"), ".")],
          translation: "You (sg.) do not understand <b>yourself</b>.",
          options: cases(["acc", "abl", "nom", "dat"]), answer: "acc",
          whyNot: {
            abl: "<i>Tē</i> is the ablative after a little word like <i>dē</i>, or with <i>cum</i> joined on: <i>tēcum</i>. None stands here.",
            nom: "The subject form is <i>tū</i>. Here <i>tē</i> is the one understood, not the one who understands.",
            dat: "The dative is <i>tibi</i>, “to yourself”. Nothing is given here: <i>tē</i> is the one understood."
          },
          clues: [
            { say: "The subject form is <i>tū</i>.", eliminates: "nom" },
            { say: "“To yourself” would be <i>tibi</i>.", eliminates: "dat" }
          ],
          why: "Ask what is not understood: “yourself”. The one who gets the action is the object, the <b>accusative</b>: <i>tē</i>, “yourself”." },
        /* (2.16) the coverage list: "my own" and "our own" with "I" and "we" are meus and noster (the plan's G7) */
        { id: "c13-me-11", type: "choice", shuffle: true, gap: true,
          prompt: "“I love <u>my own</u> country.”" + GAP_PROMPT,
          words: [n("Patriam", "acc", "patria"), T(A(pr("meam", "acc", "meus", "my, my own"), "Patriam")), P(v("amō", "amō", "I love"), ".")],
          translation: "I love <b>my own</b> country.",
          options: forms(["meam", "suam", "meī", "eius"]), answer: "meam",
          whyNot: {
            "suam": "<i>Suam</i> is “his own, her own”: only for he, she, it and they. <i>Amō</i> says “I”.",
            "meī": "<i>Meī</i> of <i>ego</i> is “of me”, not “my”. <i>Meī</i> of <i>meus</i> does not fit <i>patriam</i>.",
            "eius": "<i>Eius</i> is “his, her”: another person’s. Here the country is my own."
          },
          clues: [
            { say: "<i>Amō</i>: the subject is I, not he or she.", eliminates: "suam" },
            { say: "My own country, not another person’s.", eliminates: "eius" }
          ],
          why: "Read the verb: <i>amō</i>, “I”. With “I”, “my own” is <i>meus</i>, and it agrees with <i>patriam</i>: <b>meam</b>." },
        { id: "c13-me-12", type: "choice", shuffle: true, gap: true,
          prompt: "“We love <u>our own</u> country.”" + GAP_PROMPT,
          words: [n("Patriam", "acc", "patria"), T(A(pr("nostram", "acc", "noster", "our, our own"), "Patriam")), P(v("amāmus", "amō", "we love"), ".")],
          translation: "We love <b>our own</b> country.",
          options: forms(["nostram", "suam", "nostrī", "eōrum"]), answer: "nostram",
          whyNot: {
            "suam": "<i>Suam</i> is “his own, their own”: only for he, she, it and they. <i>Amāmus</i> says “we”.",
            "nostrī": "<i>Nostrī</i> of <i>nōs</i> is “of us”, not “our”. <i>Nostrī</i> of <i>noster</i> does not fit <i>patriam</i>.",
            "eōrum": "<i>Eōrum</i> is “their”: other people’s. Here the country is our own."
          },
          clues: [
            { say: "<i>Amāmus</i>: the subject is we, not they.", eliminates: "suam" },
            { say: "Our own country, not other people’s.", eliminates: "eōrum" }
          ],
          why: "Read the verb: <i>amāmus</i>, “we”. With “we”, “our own” is <i>noster</i>, and it agrees with <i>patriam</i>: <b>nostram</b>. <i>Suus</i> is only for the third person." }
      ]
    },

    /* ============================ FILE 3 ============================ */
    {
      id: "c13-suus", n: 3, title: "His Own, Her Own: suus", notebook: "c13-suus",
      blurb: "suus points back to the subject and agrees with the thing.",
      briefing: [
        { mood: "wave",
          say: "<i>Meus</i> is “my”, <i>tuus</i> “your”. For “his own, her own, their own” Latin has <i>suus, sua, suum</i>." },
        { mood: "point",
          say: "It points back to the subject: <i>Rēx fīlium suum laudat</i>, “The king praises his own son.”" },
        { mood: "think", show: "recap",
          say: "It goes like <i>magnus</i> and agrees with the thing owned, not with the owner: the queen praises <i>fīlium suum</i>, her own son." },
        { mood: "point", point: "notebook", chart: "c13-suus",
          say: "One owner or many, the word is the same: <i>librum suum</i> is “his own book” or “their own book”. The chart is in your <b>Notebook</b>." },
        { mood: "search",
          say: "Find the thing owned, then match it, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "acc", text: "fīlium suum, fīliam suam, dōnum suum: as the object" },
          { k: "acc", text: "more than one: fīliōs suōs, fīliās suās, dōna sua" },
          { k: "dat", text: "frātrī suō, amīcae suae: to his own, to her own" },
          { k: "abl", text: "in patriā suā: in his own country" }
        ]
      },
      questions: [
        { id: "c13-suus-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The king praises <u>his own</u> daughter.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), n("fīliam", "acc", "fīlia"), T(A(pr("suam", "acc", "suus", "his own, her own, their own"), "fīliam")), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The king praises <b>his own</b> daughter.",
          options: forms(["suam", "suum", "sua", "suās"]), answer: "suam",
          whyNot: {
            "suum": "<i>Suum</i> is masculine or neuter. It agrees with <i>fīliam</i>, a feminine word, not with the king.",
            "sua": "<i>Sua</i> is the feminine subject form, or neuter plural. <i>Fīliam</i> is one daughter, the object.",
            "suās": "<i>Suās</i> is feminine plural: more than one daughter. <i>Fīliam</i> is one."
          },
          clues: [
            { say: "<i>Fīliam</i> is feminine, though the king is a man.", eliminates: "suum" },
            { say: "One daughter.", eliminates: "suās" }
          ],
          why: "Find the thing owned: <i>fīliam</i>, one feminine object. <i>Suus</i> agrees with it: <b>suam</b>. Its English follows the subject: the king, so “his own”." },
        { id: "c13-suus-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl loves <u>her own</u> father.”" + GAP_PROMPT,
          words: [n("Puella", "nom", "puella"), n("patrem", "acc", "pater"), T(A(n("suum", "acc", "suus"), "patrem")), P(v("amat", "amō", "loves"), ".")],
          translation: "The girl loves <b>her own</b> father.",
          options: forms(["suum", "suam", "suus", "suō"]), answer: "suum",
          whyNot: {
            "suam": "<i>Suam</i> is feminine, like the girl. <i>Suus</i> agrees with <i>patrem</i>, not with her.",
            "suus": "<i>Suus</i> is the subject form. The father is loved: the object.",
            "suō": "<i>Suō</i> is the dative or ablative: “to” or “with her own”. The father is loved: the object."
          },
          clues: [
            { say: "<i>Patrem</i> is masculine, though the girl is not.", eliminates: "suam" },
            { say: "The father is loved: the object.", eliminates: "suus" }
          ],
          why: "Find the thing owned: <i>patrem</i>, a masculine object. <i>Suus</i> agrees with it, not with the owner: <b>suum</b>. The subject is a girl, so “her own”." },
        { id: "c13-suus-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The poet praises <u>his own</u> poem.”" + GAP_PROMPT,
          words: [n("Poēta", "nom", "poēta"), n("carmen", "acc", "carmen"), T(A(n("suum", "acc", "suus"), "carmen")), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The poet praises <b>his own</b> poem.",
          options: forms(["suum", "suus", "suam", "suō"]), answer: "suum",
          whyNot: {
            "suus": "<i>Carmen</i> is neuter and the object: not <i>suus</i>, the masculine subject form.",
            "suam": "<i>Suam</i> is feminine. <i>Carmen</i> is neuter.",
            "suō": "<i>Suō</i> is “to” or “with his own”. The poem is praised: the object."
          },
          clues: [
            { say: "<i>Carmen, carminis</i> is <b>n.</b>", eliminates: "suam" },
            { say: "The poem is praised: the object, not “to” or “with”.", eliminates: "suō" }
          ],
          why: "Find the thing owned: <i>carmen</i>, neuter, the object. <i>Suus</i> agrees with it: <b>suum</b>. A neuter’s subject and object forms are always alike." },
        { id: "c13-suus-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The mother calls <u>her own</u> sons.”" + GAP_PROMPT,
          words: [n("Māter", "nom", "māter"), n("fīliōs", "acc", "fīlius"), T(A(n("suōs", "acc", "suus"), "fīliōs")), P(v("vocat", "vocō", "calls"), ".")],
          translation: "The mother calls <b>her own</b> sons.",
          options: forms(["suōs", "suās", "suum", "suī"]), answer: "suōs",
          whyNot: {
            "suās": "<i>Suās</i> is feminine. <i>Fīliōs</i> is masculine, though the mother is not.",
            "suum": "<i>Suum</i> is one: “her own son”. <i>Fīliōs</i>, with <b>-ōs</b>, is more than one.",
            "suī": "<i>Suī</i> is the masculine plural subject form, or “of her own”. The sons are called: the object."
          },
          clues: [
            { say: "<i>Fīliōs</i> is masculine.", eliminates: "suās" },
            { say: "More than one son.", eliminates: "suum" }
          ],
          why: "Find the thing owned: <i>fīliōs</i>, masculine plural, the object. <i>Suus</i> agrees with it, like <i>bonōs</i>: <b>suōs</b>. The mother’s gender does not count." },
        { id: "c13-suus-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The farmer loves <u>his own</u> daughters.”" + GAP_PROMPT,
          words: [n("Agricola", "nom", "agricola"), n("fīliās", "acc", "fīlia"), T(A(n("suās", "acc", "suus"), "fīliās")), P(v("amat", "amō", "loves"), ".")],
          translation: "The farmer loves <b>his own</b> daughters.",
          options: forms(["suās", "suōs", "suam", "suae"]), answer: "suās",
          whyNot: {
            "suōs": "<i>Suōs</i> is masculine. <i>Fīliās</i> is feminine, though the farmer is a man.",
            "suam": "<i>Suam</i> is one: “his own daughter”. <i>Fīliās</i>, with <b>-ās</b>, is more than one.",
            "suae": "<i>Suae</i> is “of” or “to his own”, or the feminine plural subject form. The daughters are loved: the object."
          },
          clues: [
            { say: "<i>Fīliās</i> is feminine.", eliminates: "suōs" },
            { say: "More than one daughter.", eliminates: "suam" }
          ],
          why: "Find the thing owned: <i>fīliās</i>, feminine plural, the object: <b>suās</b>, like <i>bonās</i>. The owner, a man, does not change the ending." },
        { id: "c13-suus-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The girls save <u>their own</u> gifts.”" + GAP_PROMPT,
          words: [n("Puellae", "nom", "puella"), n("dōna", "acc", "dōnum"), T(A(n("sua", "acc", "suus"), "dōna")), P(v("servant", "servō", "save"), ".")],
          translation: "The girls save <b>their own</b> gifts.",
          options: forms(["sua", "suās", "suum", "suae"]), answer: "sua",
          whyNot: {
            "suās": "<i>Suās</i> is feminine. <i>Dōna</i> is neuter, though the girls are not.",
            "suum": "<i>Suum</i> is one: “their own gift”. <i>Dōna</i>, with <b>-a</b>, is more than one.",
            "suae": "<i>Suae</i> would agree with <i>puellae</i>. It agrees with <i>dōna</i>, not with the girls."
          },
          clues: [
            { say: "<i>Dōnum, dōnī</i> is <b>n.</b>", eliminates: "suās" },
            { say: "More than one gift.", eliminates: "suum" }
          ],
          why: "Find the thing owned: <i>dōna</i>, neuter plural. <i>Suus</i> agrees with it, not with the girls who own them: <b>sua</b>, like <i>magna</i>." },
        { id: "c13-suus-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy gives a book to <u>his own</u> brother.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), n("frātrī", "dat", "frāter"), T(A(n("suō", "dat", "suus"), "frātrī")), n("librum", "acc", "liber"), P(v("dat", "dō", "gives"), ".")],
          translation: "The boy gives a book to <b>his own</b> brother.",
          options: forms(["suō", "suīs", "suae", "suī"]), answer: "suō",
          whyNot: {
            "suīs": "<i>Suīs</i> is plural: “to his own brothers”. <i>Frātrī</i> is one brother.",
            "suae": "<i>Suae</i> is feminine. <i>Frāter</i> is masculine.",
            "suī": "<i>Suī</i> is “of his own”, or the masculine plural subject form. The brother receives the book: the dative."
          },
          clues: [
            { say: "One brother.", eliminates: "suīs" },
            { say: "<i>Frāter</i> is masculine.", eliminates: "suae" }
          ],
          why: "Find the thing owned: <i>frātrī</i>, masculine dative, “to the brother”. <i>Suus</i> agrees with it, not with <i>librum</i>: <b>suō</b>, “to his own”." },
        { id: "c13-suus-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The king praises the book of <u>his own</u> pupil.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), n("librum", "acc", "liber"), n("discipulī", "gen", "discipulus"), T(A(n("suī", "gen", "suus"), "discipulī")), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The king praises the book of <b>his own</b> pupil.",
          options: forms(["suī", "suō", "suum", "suus"]), answer: "suī",
          whyNot: {
            "suō": "<i>Suō</i> is “to” or “with his own”: it does not agree with <i>discipulī</i>.",
            "suum": "<i>Suum</i> would agree with <i>librum</i>: “his own book”. Here the pupil is his own.",
            "suus": "<i>Suus</i> is the subject form. The word it describes is <i>discipulī</i>, “of the pupil”: the genitive."
          },
          clues: [
            { say: "“Of his own pupil”, not “to”.", eliminates: "suō" },
            { say: "The pupil is his own, not the book.", eliminates: "suum" }
          ],
          why: "Find the thing owned: the pupil, <i>discipulī</i>, genitive, “of the pupil”. <b>Suī</b> agrees with it: this <i>suī</i> is a form of <i>suus</i>, “of his own”." },
        { id: "c13-suus-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The queen gives a gift to <u>her own</u> friend.”" + GAP_PROMPT,
          words: [n("Rēgīna", "nom", "rēgīna"), n("amīcae", "dat", "amīcus"), T(A(n("suae", "dat", "suus"), "amīcae")), n("dōnum", "acc", "dōnum"), P(v("dat", "dō", "gives"), ".")],
          translation: "The queen gives a gift to <b>her own</b> friend.",
          options: forms(["suae", "suam", "suā", "suō"]), answer: "suae",
          whyNot: {
            "suam": "<i>Suam</i> is the object form. The gift is the object.",
            "suā": "<i>Suā</i> is the ablative, used after a little word like <i>in</i> or <i>cum</i>. No such word stands here.",
            "suō": "<i>Suō</i> is masculine or neuter. <i>Amīcae</i> is feminine."
          },
          clues: [
            { say: "The gift is the object; the friend receives it.", eliminates: "suam" },
            { say: "<i>Amīcae</i> is feminine: a girl or a woman.", eliminates: "suō" }
          ],
          why: "Find the thing owned: <i>amīcae</i>, the friend who receives, feminine dative. <i>Suus</i> agrees with it: <b>suae</b>, like <i>bonae</i>." },
        { id: "c13-suus-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The poet lives in <u>his own</u> country.”" + GAP_PROMPT,
          words: [n("Poēta", "nom", "poēta"), IN(), AFTER(n("patriā", "abl", "patria"), "in"), T(A(n("suā", "abl", "suus"), "patriā")), P(v("vīvit", "vīvō", "lives"), ".")],
          translation: "The poet lives in <b>his own</b> country.",
          options: forms(["suā", "suae", "suam", "suō"]), answer: "suā",
          whyNot: {
            "suae": "<i>Suae</i> is “of” or “to his own”, or the feminine plural subject form. After <i>in</i>, “in”, comes the ablative.",
            "suam": "<i>In</i> with the object form means “into”. Here it is “in”: the ablative.",
            "suō": "<i>Suō</i> is masculine or neuter. <i>Patria</i> is feminine, though the poet is a man."
          },
          clues: [
            { say: "<i>Patria</i> is feminine.", eliminates: "suō" },
            { say: "“In” a place: <i>in</i> with the ablative.", eliminates: "suam" }
          ],
          why: "Find the thing owned: <i>patriā</i>, feminine, after <i>in</i> meaning “in”, so ablative. <i>Suus</i> agrees with it: <b>suā</b>, with a long ā, like <i>magnā</i>." },
        { id: "c13-suus-11", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Puerī", "nom", "puer"), CUM(), AFTER(n("amīcīs", "abl", "amīcus"), "cum"), T(A(n("suīs", "abl", "suus"), "amīcīs")), P(v("veniunt", "veniō", "come"), ".")],
          translation: "The boys come with <b>their own</b> friends.",
          options: cases(["abl", "dat", "acc", "gen"]), answer: "abl",
          whyNot: {
            dat: "<i>Suīs</i> is the dative too, but <i>cum</i> takes the ablative.",
            acc: "The object form would be <i>suōs</i>. <i>Suīs</i> stands after <i>cum</i>, with <i>amīcīs</i>.",
            gen: "“Of their own” would be <i>suōrum</i>. The English says “with their own”: <i>cum</i>."
          },
          clues: [
            { say: "<i>Cum</i> takes the ablative.", eliminates: "dat" },
            { say: "The object form is <i>suōs</i>.", eliminates: "acc" }
          ],
          why: "Find the word <i>suīs</i> agrees with: <i>amīcīs</i>, after <i>cum</i>. <i>Cum</i> takes the <b>ablative</b>; the dative looks the same, so <i>cum</i> tells which." },
        { id: "c13-suus-12", type: "choice", shuffle: true, gap: true,
          prompt: "“The boys love <u>their own</u> father.”" + GAP_PROMPT,
          words: [n("Puerī", "nom", "puer"), n("patrem", "acc", "pater"), T(A(n("suum", "acc", "suus"), "patrem")), P(v("amant", "amō", "love"), ".")],
          translation: "The boys love <b>their own</b> father.",
          options: forms(["suum", "suōs", "suī", "suam"]), answer: "suum",
          whyNot: {
            "suōs": "<i>Suōs</i> is more than one: “their own fathers”. They have one father.",
            "suī": "<i>Suī</i> would agree with <i>puerī</i>. It agrees with <i>patrem</i>, not with the boys.",
            "suam": "<i>Suam</i> is feminine. <i>Pater</i> is masculine."
          },
          clues: [
            { say: "One father, though many boys.", eliminates: "suōs" },
            { say: "<i>Pater</i> is masculine.", eliminates: "suam" }
          ],
          why: "Find the thing owned: <i>patrem</i>, one father, the object: <b>suum</b>. <i>Suus</i> agrees with the thing owned, so the number of owners never changes it." }
      ]
    },

    /* ============================ FILE 4 ============================ */
    {
      id: "c13-eius", n: 4, title: "His Own or His? suus, eius", notebook: "c13-suus",
      blurb: "English says his. Latin asks: his own, or someone else’s?",
      briefing: [
        { mood: "wave",
          say: "English “his” hides two meanings." },
        { mood: "point",
          say: "<i>Rēx fīlium suum laudat</i>: his own son. <i>Rēx fīlium eius laudat</i>: the son of another man." },
        { mood: "think", show: "recap",
          say: "<i>Suus</i>: the owner is the subject. <i>Eius, eōrum, eārum</i>: the owner is someone else." },
        { mood: "point", point: "notebook", chart: "c13-suus",
          say: "<i>Eius</i> never changes with the thing owned; <i>suus</i> always does. The chart of <i>suus</i> is in your <b>Notebook</b>." },
        { mood: "search",
          say: "Ask “whose?” The subject’s own? Then it is <i>suus</i>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "acc", text: "librum suum: his own book (suus agrees with the thing)" },
          { k: "gen", text: "librum eius: his book, another man’s (eius does not agree)" },
          { k: "gen", text: "eōrum: their, other men’s; eārum: their, other women’s" },
          { k: "gen", text: "subject I, you or we: his is eius, never suus" }
        ]
      },
      questions: [
        { id: "c13-eius-1", type: "choice", shuffle: true, gap: true,
          prompt: "“Cicero praises <u>his own</u> book.”" + GAP_PROMPT,
          words: [n("Cicerō", "nom", "Cicerō"), n("librum", "acc", "liber"), T(A(n("suum", "acc", "suus"), "librum")), P(v("laudat", "laudō", "praises"), ".")],
          translation: "Cicero praises <b>his own</b> book.",
          options: forms(["suum", "eius", "sē", "eum"]), answer: "suum",
          whyNot: {
            "eius": "<i>Eius</i> is “his”, another man’s: the book would not be Cicero’s.",
            "sē": "<i>Sē</i> is “himself”: then Cicero would praise himself.",
            "eum": "After <i>librum</i>, <i>eum</i> points: “that book”. The English says “his own book”."
          },
          clues: [
            { say: "The book is Cicero’s own, and Cicero is the subject.", eliminates: "eius" },
            { say: "A word that goes with <i>librum</i>: “his own book”.", eliminates: "sē" }
          ],
          why: "The owner is the subject, Cicero: <b>suum</b>, “his own”. It agrees with <i>librum</i>, a masculine object." },
        { id: "c13-eius-2", type: "choice", shuffle: true, gap: true,
          prompt: "“Cicero praises <u>his</u> (the poet’s) book.”" + GAP_PROMPT,
          words: [n("Cicerō", "nom", "Cicerō"), n("librum", "acc", "liber"), T(pr("eius", "gen", "is", "his, her, its")), P(v("laudat", "laudō", "praises"), ".")],
          translation: "Cicero praises <b>his</b> (the poet’s) book.",
          options: forms(["eius", "suum", "eum", "suī"]), answer: "eius",
          whyNot: {
            "suum": "<i>Suum</i> would be “his own”, Cicero’s book. The book is the poet’s.",
            "eum": "After <i>librum</i>, <i>eum</i> points: “that book”. “His” as an owner is <i>eius</i>.",
            "suī": "<i>Suī</i> is “of himself”, or a form of <i>suus</i>: both point back to Cicero."
          },
          clues: [
            { say: "The book is the poet’s, not Cicero’s own.", eliminates: "suum" },
            { say: "“His” says who owns: not the object form “him”.", eliminates: "eum" }
          ],
          why: "The owner is someone else, the poet: <b>eius</b>, “his”, the genitive of <i>is</i>. <i>Suus</i> points only to the subject." },
        { id: "c13-eius-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The girls love <u>their own</u> mother.”" + GAP_PROMPT,
          words: [n("Puellae", "nom", "puella"), n("mātrem", "acc", "māter"), T(A(pr("suam", "acc", "suus", "his own, her own, their own"), "mātrem")), P(v("amant", "amō", "love"), ".")],
          translation: "The girls love <b>their own</b> mother.",
          options: forms(["suam", "eārum", "suās", "eam"]), answer: "suam",
          whyNot: {
            "eārum": "<i>Eārum</i> is “their”, of other girls: the mother would not be theirs.",
            "suās": "<i>Suās</i> is more than one: their own mothers. They have one mother.",
            "eam": "After <i>mātrem</i>, <i>eam</i> points: “that mother”. The English says “their own”."
          },
          clues: [
            { say: "The mother is their own, and the girls are the subject.", eliminates: "eārum" },
            { say: "One mother, though many girls.", eliminates: "suās" }
          ],
          why: "The owners are the subject: <b>suam</b>, “their own”, feminine like <i>mātrem</i>. <i>Eārum</i> would be other girls." },
        { id: "c13-eius-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The girls love <u>their</u> (the boys’) mother.”" + GAP_PROMPT,
          words: [n("Puellae", "nom", "puella"), n("mātrem", "acc", "māter"), T(pr("eōrum", "gen", "is", "their")), P(v("amant", "amō", "love"), ".")],
          translation: "The girls love <b>their</b> (the boys’) mother.",
          options: forms(["eōrum", "suam", "eārum", "eius"]), answer: "eōrum",
          whyNot: {
            "suam": "<i>Suam</i> would be “their own”, the girls’ mother. She is the boys’ mother.",
            "eārum": "<i>Eārum</i> is “their” for feminine owners. The owners here are boys: masculine.",
            "eius": "<i>Eius</i> is “his, her, its”: <b>one</b> owner. Here the owners are the boys, more than one."
          },
          clues: [
            { say: "The owners are the boys, not the girls.", eliminates: "suam" },
            { say: "Boys own her: masculine.", eliminates: "eārum" }
          ],
          why: "The owners are other people, the boys: <b>eōrum</b>, “their”. The owners decide its gender, not the mother." },
        { id: "c13-eius-5", type: "choice", shuffle: true,
          prompt: "Which sentence says that the consul praises <u>his own</u> deeds?",
          options: forms(["Cōnsul facta sua laudat.", "Cōnsul facta eius laudat.", "Cōnsul facta eōrum laudat.", "Cōnsul factum suum laudat."]), answer: "Cōnsul facta sua laudat.",
          whyNot: {
            "Cōnsul facta eius laudat.": "<i>Eius</i>: “The consul praises his deeds”, another man’s.",
            "Cōnsul facta eōrum laudat.": "<i>Eōrum</i>: “The consul praises their deeds”, other people’s.",
            "Cōnsul factum suum laudat.": "<i>Factum suum</i> is <b>one</b> deed, “his own deed”. The question says “deeds”, more than one: <i>facta</i>."
          },
          clues: [
            { say: "His own, not another man’s.", eliminates: "Cōnsul facta eius laudat." },
            { say: "More than one deed.", eliminates: "Cōnsul factum suum laudat." }
          ],
          why: "Ask whose: the consul’s own, so <i>suus</i>. <i>Facta</i>, “deeds”, is neuter plural: <b>facta sua</b>, as in <i>facta magna</i>. <i>Factum, factī</i> is new: “deed”." },
        { id: "c13-eius-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The mother gives a book to <u>her own</u> daughter.”" + GAP_PROMPT,
          words: [n("Māter", "nom", "māter"), n("fīliae", "dat", "fīlia"), T(A(n("suae", "dat", "suus"), "fīliae")), n("librum", "acc", "liber"), P(v("dat", "dō", "gives"), ".")],
          translation: "The mother gives a book to <b>her own</b> daughter.",
          options: forms(["suae", "eius", "suam", "sibi"]), answer: "suae",
          whyNot: {
            "eius": "<i>Eius</i> is “her”, another woman’s: the daughter would not be the mother’s.",
            "suam": "<i>Suam</i> is the object form, but the object is <i>librum</i>. <i>Fīliae</i> is “to the daughter”: the dative.",
            "sibi": "<i>Sibi</i> is “to herself”, a word of its own. “Her own daughter” needs a word that agrees with <i>fīliae</i>."
          },
          clues: [
            { say: "Her own daughter, and the mother is the subject.", eliminates: "eius" },
            { say: "The book is the object; the daughter receives it.", eliminates: "suam" }
          ],
          why: "<i>Fīliae</i> is dative, “to the daughter”, and she is the mother’s own: <b>suae</b>, like <i>bonae</i>." },
        { id: "c13-eius-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The poet praises the queen and <u>her</u> (the queen’s) fame.”" + GAP_PROMPT,
          words: [n("Poēta", "nom", "poēta"), n("rēgīnam", "acc", "rēgīna"), ET(), n("fāmam", "acc", "fāma"), T(pr("eius", "gen", "is", "his, her, its")), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The poet praises the queen and <b>her</b> fame.",
          options: forms(["eius", "suam", "eam", "eārum"]), answer: "eius",
          whyNot: {
            "suam": "<i>Suam</i> would be “his own”: the poet’s fame. The fame is the queen’s.",
            "eam": "After a noun, <i>eam</i> points: <i>fāmam eam</i>, “that fame”. “Her” as an owner is <i>eius</i>.",
            "eārum": "<i>Eārum</i> is “their”: <b>more than one</b> owner. Here one woman owns the fame: the queen."
          },
          clues: [
            { say: "The fame is the queen’s, and the poet is the subject.", eliminates: "suam" },
            { say: "One owner, the queen.", eliminates: "eārum" }
          ],
          why: "The queen is not the subject, so “her” is <b>eius</b>. <i>Suam</i> could only point back to the poet." },
        { id: "c13-eius-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy calls <u>his own</u> friends.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), n("amīcōs", "acc", "amīcus"), T(A(n("suōs", "acc", "suus"), "amīcōs")), P(v("vocat", "vocō", "calls"), ".")],
          translation: "The boy calls <b>his own</b> friends.",
          options: forms(["suōs", "eius", "eōrum", "suum"]), answer: "suōs",
          whyNot: {
            "eius": "<i>Eius</i> is “his”, another person’s: the friends would not be the boy’s own.",
            "eōrum": "<i>Eōrum</i> is “their”, other people’s. Here one boy owns the friends, and he is the subject.",
            "suum": "<i>Suum</i> is one: “his own friend”. <i>Amīcōs</i> is more than one."
          },
          clues: [
            { say: "His own: the owner is the subject, the boy.", eliminates: "eius" },
            { say: "<i>Amīcōs</i> is more than one.", eliminates: "suum" }
          ],
          why: "<i>Suōs</i> points back to the subject and agrees with <i>amīcōs</i>: <b>amīcōs suōs</b>, his own friends." },
        { id: "c13-eius-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy calls <u>his</u> (another boy’s) friends.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), n("amīcōs", "acc", "amīcus"), T(pr("eius", "gen", "is", "his, her, its")), P(v("vocat", "vocō", "calls"), ".")],
          translation: "The boy calls <b>his</b> (another boy’s) friends.",
          options: forms(["eius", "suōs", "eōrum", "eum"]), answer: "eius",
          whyNot: {
            "suōs": "<i>Suōs</i> would be “his own”: the boy’s own friends. They are another boy’s.",
            "eōrum": "<i>Eōrum</i> is “their”: <b>more than one</b> owner. The friends belong to one other boy.",
            "eum": "<i>Eum</i> is “him”, the object form: not “his”. “His” as an owner is <i>eius</i>."
          },
          clues: [
            { say: "The friends are another boy’s, not the boy’s own.", eliminates: "suōs" },
            { say: "One owner, another boy.", eliminates: "eōrum" }
          ],
          why: "Another boy owns the friends: <b>eius</b>. <i>Eius</i> never points back to the subject, and it never changes with the thing owned." },
        { id: "c13-eius-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The farmers love <u>their own</u> fields.”" + GAP_PROMPT,
          words: [n("Agricolae", "nom", "agricola"), n("agrōs", "acc", "ager"), T(A(n("suōs", "acc", "suus"), "agrōs")), P(v("amant", "amō", "love"), ".")],
          translation: "The farmers love <b>their own</b> fields.",
          options: forms(["suōs", "eōrum", "suum", "sē"]), answer: "suōs",
          whyNot: {
            "eōrum": "<i>Eōrum</i> is “their”, other people’s. The English says “their own”: the owners are the subject.",
            "suum": "<i>Suum</i> is singular: one field. <i>Suus</i> agrees with the thing owned, <i>agrōs</i>: many fields.",
            "sē": "<i>Sē</i> is “themselves”: they would love themselves."
          },
          clues: [
            { say: "Their own fields, and the farmers are the subject.", eliminates: "eōrum" },
            { say: "More than one field.", eliminates: "suum" }
          ],
          why: "The owners are the subject: <b>suōs</b>. It agrees with <i>agrōs</i>, a masculine plural object, not with <i>agricolae</i>." },
        { id: "c13-eius-11", type: "choice", shuffle: true, gap: true,
          prompt: "“I praise <u>his</u> book.”" + GAP_PROMPT,
          words: [n("Librum", "acc", "liber"), T(pr("eius", "gen", "is", "his, her, its")), P(v("laudō", "laudō", "I praise"), ".")],
          translation: "I praise <b>his</b> book.",
          options: forms(["eius", "suum", "meum", "eum"]), answer: "eius",
          whyNot: {
            "suum": "<i>Suus</i> points back to the subject, and the subject is I: <i>suum</i> cannot be “his”.",
            "meum": "<i>Meum</i> is “my”: the book would be mine. The English says “his”, another person’s.",
            "eum": "After <i>librum</i>, <i>eum</i> points: “that book”. “His” as an owner is <i>eius</i>."
          },
          clues: [
            { say: "<i>Laudō</i>: the subject is I, so no <i>suus</i>.", eliminates: "suum" },
            { say: "“His”, not “my”.", eliminates: "meum" }
          ],
          why: "With “I” as the subject, “his” can only be <b>eius</b>. <i>Suus</i> is for a third person’s own things." }
      ]
    },

    /* ============================ FILE 5 ============================ */
    {
      id: "c13-ipse", n: 5, title: "The King Himself: ipse", notebook: "c13-ipse",
      blurb: "ipse stresses a word: the king himself.",
      briefing: [
        { mood: "wave",
          say: "“The king himself is coming!” Here “himself” is no object: it stresses the king." },
        { mood: "point",
          say: "Latin says <i>Rēx ipse venit</i>. <i>Ipse, ipsa, ipsum</i> agrees with the word it stresses." },
        { mood: "think", show: "recap",
          say: "It goes like <i>ille</i>: <i>ipsīus</i> and <i>ipsī</i> for every gender. But the neuter is <i>ipsum</i>." },
        { mood: "point", point: "notebook", chart: "c13-ipse",
          say: "It can stand with a pronoun, <i>ego ipse</i>, “I myself”, or alone: <i>ipse vēnit</i>, “he himself came”. The chart is in your <b>Notebook</b>." },
        { mood: "search",
          say: "Find the word it stresses, then match it." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "ipse, ipsa, ipsum: himself, herself, itself" },
          { k: "gen", text: "ipsīus: of … himself (every gender)" },
          { k: "dat", text: "ipsī: to … himself (every gender)" },
          { k: "acc", text: "ipsum, ipsam, ipsum: as the object" },
          { k: "abl", text: "ipsō, ipsā, ipsō: cum rēge ipsō, with the king himself" }
        ]
      },
      questions: [
        { id: "c13-ipse-1", type: "choice", shuffle: true,
          prompt: "Which is “the king himself”, as the subject?",
          options: forms(["rēx ipse", "rēx ipsum", "rēx ipsa", "rēgem ipsum"]), answer: "rēx ipse",
          whyNot: {
            "rēx ipsum": "<i>Ipsum</i> is the neuter, or the masculine object form. The king is the subject.",
            "rēx ipsa": "<i>Ipsa</i> is feminine (<i>rēgīna ipsa</i>), or neuter plural. <i>Rēx</i> is one man: masculine.",
            "rēgem ipsum": "<i>Rēgem ipsum</i> is the object form: “I see the king himself.”"
          },
          clues: [
            { say: "A king is masculine.", eliminates: "rēx ipsa" },
            { say: "The subject is nominative.", eliminates: "rēgem ipsum" }
          ],
          why: "“The king himself” as the subject: <b>rēx ipse</b>, both masculine nominative. <i>Ipse</i> ends in <b>-e</b>, like <i>ille</i>." },
        { id: "c13-ipse-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The queen <u>herself</u> is coming.”" + GAP_PROMPT,
          words: [n("Rēgīna", "nom", "rēgīna"), T(A(pr("ipsa", "nom", "ipse", "herself; the very"), "Rēgīna")), P(v("venit", "veniō", "is coming"), ".")],
          translation: "The queen <b>herself</b> is coming.",
          options: forms(["ipsa", "ipse", "ipsam", "sē"]), answer: "ipsa",
          whyNot: {
            "ipse": "<i>Ipse</i> is masculine. <i>Rēgīna</i> is feminine.",
            "ipsam": "<i>Ipsam</i> is the object form. The queen is the subject.",
            "sē": "<i>Sē</i> is “herself” as an object. Nothing is done to the queen: “herself” only stresses her."
          },
          clues: [
            { say: "<i>Rēgīna</i> is feminine.", eliminates: "ipse" },
            { say: "The queen comes: the subject.", eliminates: "ipsam" }
          ],
          why: "“Herself” stresses the queen: <b>ipsa</b>, feminine nominative like <i>rēgīna</i>. Leave it out and the sentence still stands." },
        { id: "c13-ipse-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The plan <u>itself</u> is good.”" + GAP_PROMPT,
          words: [n("Cōnsilium", "nom", "cōnsilium"), T(A(pr("ipsum", "nom", "ipse", "itself; the very"), "Cōnsilium")), PR(n("bonum", "pred", "bonus"), "Cōnsilium", "is"), P(v("est", "sum", "is"), ".")],
          translation: "The plan <b>itself</b> is good.",
          options: forms(["ipsum", "ipse", "ipsa", "ipsō"]), answer: "ipsum",
          whyNot: {
            "ipse": "<i>Ipse</i> is masculine. <i>Cōnsilium</i> is neuter.",
            "ipsa": "<i>Ipsa</i> is feminine, or neuter <b>plural</b>. <i>Cōnsilium</i> is one plan: neuter singular.",
            "ipsō": "<i>Ipsō</i> is the ablative: “by”, “with” or “from”. <i>Cōnsilium</i> is the subject: nominative."
          },
          clues: [
            { say: "<i>Cōnsilium, cōnsiliī</i> is <b>n.</b>", eliminates: "ipse" },
            { say: "One plan, the subject.", eliminates: "ipsa" }
          ],
          why: "<i>Cōnsilium</i> is neuter: <b>ipsum</b>. Here <i>ipse</i> is not like <i>ille</i>, whose neuter is <i>illud</i>." },
        { id: "c13-ipse-4", type: "choice", shuffle: true, gap: true,
          prompt: "“I saw the consul <u>himself</u>.”" + GAP_PROMPT,
          words: [n("Cōnsulem", "acc", "cōnsul"), T(A(pr("ipsum", "acc", "ipse", "himself; the very"), "Cōnsulem")), P(v("vīdī", "videō", "I saw"), ".")],
          translation: "I saw the consul <b>himself</b>.",
          options: forms(["ipsum", "ipse", "ipsam", "sē"]), answer: "ipsum",
          whyNot: {
            "ipse": "<i>Ipse</i> would stress “I”: “I myself saw the consul.” The English stresses the consul.",
            "ipsam": "<i>Ipsam</i> is feminine. A consul is a man.",
            "sē": "<i>Sē</i> points back to the subject, and with “I” there is no <i>sē</i>."
          },
          clues: [
            { say: "“Himself” stands beside the consul, not beside “I”.", eliminates: "ipse" },
            { say: "The consul is a man.", eliminates: "ipsam" }
          ],
          why: "<i>Ipse</i> agrees with the word it stresses: <i>cōnsulem</i>, a masculine object, so <b>ipsum</b>." },
        { id: "c13-ipse-5", type: "choice", shuffle: true, gap: true,
          prompt: "“We heard the queen <u>herself</u>.”" + GAP_PROMPT,
          words: [n("Rēgīnam", "acc", "rēgīna"), T(A(pr("ipsam", "acc", "ipse", "herself; the very"), "Rēgīnam")), P(v("audīvimus", "audiō", "we heard"), ".")],
          translation: "We heard the queen <b>herself</b>.",
          options: forms(["ipsam", "ipsum", "ipsa", "ipsās"]), answer: "ipsam",
          whyNot: {
            "ipsum": "<i>Ipsum</i> is masculine or neuter. <i>Rēgīna</i> is feminine.",
            "ipsa": "<i>Ipsa</i> is the feminine subject form, or neuter plural. <i>Rēgīnam</i> is one woman, the object.",
            "ipsās": "<i>Ipsās</i> is feminine, but <b>more than one</b>. <i>Rēgīnam</i> is one queen."
          },
          clues: [
            { say: "<i>Rēgīna</i> is feminine.", eliminates: "ipsum" },
            { say: "One queen.", eliminates: "ipsās" }
          ],
          why: "Find the word it stresses: <i>Rēgīnam</i>, feminine, one, the object. <i>Ipse</i> copies its gender, number and case: <b>ipsam</b>, like <i>illam</i>." },
        { id: "c13-ipse-6", type: "choice", shuffle: true, gap: true,
          prompt: "“I have the book of the teacher <u>himself</u>.”" + GAP_PROMPT,
          words: [n("Librum", "acc", "liber"), n("magistrī", "gen", "magister"), T(A(pr("ipsīus", "gen", "ipse", "of … himself, herself, itself"), "magistrī")), P(v("habeō", "habeō", "I have"), ".")],
          translation: "I have the book of the teacher <b>himself</b>.",
          options: forms(["ipsīus", "ipsī", "ipsum", "ipsō"]), answer: "ipsīus",
          whyNot: {
            "ipsī": "<i>Ipsī</i> is “to”, or the masculine plural subject form. “Of” is <i>ipsīus</i>: <i>ipse</i> goes like <i>ille</i>, not <i>magnus</i>.",
            "ipsum": "<i>Ipsum</i> would stress <i>librum</i>: “the book itself”. The English stresses the teacher.",
            "ipsō": "<i>Ipsō</i> is the ablative: “by”, “with” or “from”. <i>Magistrī</i> is “of the teacher”: the genitive."
          },
          clues: [
            { say: "“Of the teacher himself”: like <i>illīus</i>.", eliminates: "ipsī" },
            { say: "“Himself” stands beside the teacher, not the book.", eliminates: "ipsum" }
          ],
          why: "<i>Magistrī</i> is genitive: <b>ipsīus</b>, with a long ī, like <i>illīus</i>. It serves every gender." },
        { id: "c13-ipse-7", type: "choice", shuffle: true, gap: true,
          prompt: "“I gave the letter to the consul <u>himself</u>.”" + GAP_PROMPT,
          words: [n("Litterās", "acc", "litterae"), n("cōnsulī", "dat", "cōnsul"), T(A(pr("ipsī", "dat", "ipse", "to … himself, herself, itself"), "cōnsulī")), P(v("dedī", "dō", "I gave"), ".")],
          translation: "I gave the letter to the consul <b>himself</b>.",
          options: forms(["ipsī", "ipsō", "ipsīus", "ipsum"]), answer: "ipsī",
          whyNot: {
            "ipsō": "The dative of <i>ipse</i> is <i>ipsī</i>, like <i>illī</i>: not <i>ipsō</i>, like <i>magnō</i>.",
            "ipsīus": "<i>Ipsīus</i> is “of”, the genitive. “To the consul” is the dative, <i>cōnsulī</i>.",
            "ipsum": "<i>Ipsum</i> is the neuter, or the masculine object form. “To the consul” is the dative: <i>cōnsulī</i>."
          },
          clues: [
            { say: "<i>Ipse</i> goes like <i>ille</i>: “to that” is <i>illī</i>.", eliminates: "ipsō" },
            { say: "“To the consul himself”, not “of”.", eliminates: "ipsīus" }
          ],
          why: "<i>Cōnsulī</i> is dative, “to the consul”: <b>ipsī</b>, like <i>illī</i>, in every gender." },
        { id: "c13-ipse-8", type: "choice", shuffle: true, gap: true,
          prompt: "“We came with Caesar <u>himself</u>.”" + GAP_PROMPT,
          words: [CUM(true), AFTER(n("Caesare", "abl", "Caesar"), "cum"), T(A(pr("ipsō", "abl", "ipse", "himself; the very"), "Caesare")), P(v("vēnimus", "veniō", "we came"), ".")],
          translation: "We came with Caesar <b>himself</b>.",
          options: forms(["ipsō", "ipsī", "ipsum", "ipsā"]), answer: "ipsō",
          whyNot: {
            "ipsī": "<i>Ipsī</i> is “to”, or the masculine plural subject form: “we ourselves”. After <i>cum</i> comes the ablative.",
            "ipsum": "<i>Ipsum</i> is the neuter, or the masculine object form. <i>Cum</i> takes the ablative.",
            "ipsā": "<i>Ipsā</i> is feminine. Caesar is a man."
          },
          clues: [
            { say: "<i>Cum</i> takes the ablative.", eliminates: "ipsum" },
            { say: "Caesar is a man.", eliminates: "ipsā" }
          ],
          why: "Find the word it stresses: <i>Caesare</i>, one man, ablative after <i>cum</i>. <i>Ipse</i> copies its gender, number and case: <b>ipsō</b>, like <i>illō</i>." },
        { id: "c13-ipse-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy lives in Asia <u>itself</u>.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), IN(), AFTER(n("Asiā", "abl", "Asia"), "in"), T(A(pr("ipsā", "abl", "ipse", "itself; the very"), "Asiā")), P(v("vīvit", "vīvō", "lives"), ".")],
          translation: "The boy lives in Asia <b>itself</b>.",
          options: forms(["ipsā", "ipsae", "ipsō", "ipsam"]), answer: "ipsā",
          whyNot: {
            "ipsae": "<i>Ipsae</i> is the feminine plural subject form. <i>Asiā</i> is one place, ablative after <i>in</i>.",
            "ipsō": "<i>Ipsō</i> is masculine or neuter. <i>Asia</i> is feminine.",
            "ipsam": "<i>In</i> with the object form means “into”. Here it is “in”: the ablative."
          },
          clues: [
            { say: "<i>Asia</i> is feminine.", eliminates: "ipsō" },
            { say: "“In” a place: the ablative.", eliminates: "ipsam" }
          ],
          why: "<i>In Asiā</i>, “in Asia”, is ablative: <b>ipsā</b>, with a long ā, like <i>illā</i>. Short <i>ipsa</i> is the feminine subject form, or neuter plural." },
        { id: "c13-ipse-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The boys <u>themselves</u> made the gifts.”" + GAP_PROMPT,
          words: [n("Puerī", "nom", "puer"), T(A(pr("ipsī", "nom", "ipse", IPSE_PL), "Puerī")), n("dōna", "acc", "dōnum"), P(v("fēcērunt", "faciō", "made"), ".")],
          translation: "The boys <b>themselves</b> made the gifts.",
          options: forms(["ipsī", "ipsōs", "ipsae", "sē"]), answer: "ipsī",
          whyNot: {
            "ipsōs": "<i>Ipsōs</i> is the object form. The boys are the subject.",
            "ipsae": "<i>Ipsae</i> is feminine plural, as with <i>puellae</i>. <i>Puerī</i> are boys: masculine.",
            "sē": "<i>Sē</i> is “themselves” as the object. Here the gifts are the object."
          },
          clues: [
            { say: "The boys make: the subject.", eliminates: "ipsōs" },
            { say: "Boys: masculine.", eliminates: "ipsae" }
          ],
          why: "<i>Puerī</i> is masculine plural, the subject: <b>ipsī</b>, “themselves”, like <i>illī</i>. It only stresses the boys." },
        { id: "c13-ipse-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The girls <u>themselves</u> wrote the songs.”" + GAP_PROMPT,
          words: [n("Puellae", "nom", "puella"), T(A(pr("ipsae", "nom", "ipse", IPSE_PL), "Puellae")), n("carmina", "acc", "carmen"), P(v("scrīpsērunt", "scrībō", "wrote"), ".")],
          translation: "The girls <b>themselves</b> wrote the songs.",
          options: forms(["ipsae", "ipsī", "ipsās", "ipsa"]), answer: "ipsae",
          whyNot: {
            "ipsī": "As a subject, <i>ipsī</i> is masculine plural: boys or men. <i>Puellae</i> is feminine: <b>-ae</b>.",
            "ipsās": "<i>Ipsās</i> is the object form. The girls are the subject.",
            "ipsa": "<i>Ipsa</i> is the feminine subject form of one, or neuter plural: “the songs themselves”. <i>Puellae</i> are many."
          },
          clues: [
            { say: "Girls: feminine.", eliminates: "ipsī" },
            { say: "The girls write: the subject.", eliminates: "ipsās" }
          ],
          why: "Find the word it stresses: <i>Puellae</i>, feminine plural, the subject. <i>Ipse</i> copies its gender, number and case: <b>ipsae</b>, like <i>illae</i>." },
        { id: "c13-ipse-12", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher praised the boys <u>themselves</u>.”" + GAP_PROMPT,
          words: [n("Magister", "nom", "magister"), n("puerōs", "acc", "puer"), T(A(pr("ipsōs", "acc", "ipse", IPSE_PL), "puerōs")), P(v("laudāvit", "laudō", "praised"), ".")],
          translation: "The teacher praised the boys <b>themselves</b>.",
          options: forms(["ipsōs", "ipsī", "ipsās", "sē"]), answer: "ipsōs",
          whyNot: {
            "ipsī": "<i>Ipsī</i> is the masculine plural subject form, or “to”. The boys are praised: the object.",
            "ipsās": "<i>Ipsās</i> is feminine plural, as with <i>puellās</i>. <i>Puerōs</i> are boys: masculine.",
            "sē": "<i>Sē</i> would point back to the teacher: “praised himself”."
          },
          clues: [
            { say: "The boys are praised: the object.", eliminates: "ipsī" },
            { say: "Boys: masculine.", eliminates: "ipsās" }
          ],
          why: "Find the word it stresses: <i>puerōs</i>, masculine plural, the object. <i>Ipse</i> copies its gender, number and case: <b>ipsōs</b>, like <i>illōs</i>." }
      ]
    },

    /* ============================ FILE 6 ============================ */
    {
      id: "c13-ipse-se", n: 6, title: "Himself Twice: ipse or sē?", notebook: "c13-ipse",
      blurb: "Stress or object? English says himself for both.",
      briefing: [
        { mood: "wave",
          say: "English says “himself” for two different jobs." },
        { mood: "point",
          say: "Stress: <i>Cōnsul ipse venit</i>, “The consul himself comes.” Take <i>ipse</i> out and the sentence still stands." },
        { mood: "think", show: "recap",
          say: "Object: <i>Cōnsul sē laudat</i>, “The consul praises himself.” Take <i>sē</i> out and the praise has no object." },
        { mood: "point", point: "notebook", chart: "c13-ipse",
          say: "Both at once: <i>Cōnsul ipse sē laudat</i>. The chart of <i>ipse</i> is in your <b>Notebook</b>." },
        { mood: "search",
          say: "Ask: can I leave it out? Then it is <i>ipse</i>, not <i>sē</i>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "stresses a word, can be left out: ipse" },
          { k: "acc", text: "the object, points back to the subject: sē" },
          { k: "nom", text: "the same one as before: īdem" }
        ]
      },
      questions: [
        { id: "c13-two-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The poet <u>himself</u> praises the poem.”" + GAP_PROMPT,
          words: [n("Poēta", "nom", "poēta"), T(A(pr("ipse", "nom", "ipse", "himself; the very"), "Poēta")), n("carmen", "acc", "carmen"), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The poet <b>himself</b> praises the poem.",
          options: forms(["ipse", "sē", "ipsum", "suus"]), answer: "ipse",
          whyNot: {
            "sē": "<i>Sē</i> would be the object, but the object here is <i>carmen</i>.",
            "ipsum": "<i>Ipsum</i> would stress <i>carmen</i>: “the poem itself”. The English stresses the poet.",
            "suus": "<i>Suus</i> is “his own”, and needs a thing owned. The English says “himself”, beside the poet."
          },
          clues: [
            { say: "The poem is the object already.", eliminates: "sē" },
            { say: "“Himself” stands beside the poet.", eliminates: "ipsum" }
          ],
          why: "“Himself” stresses the poet, the subject: <b>ipse</b>. Leave it out and <i>Poēta carmen laudat</i> still stands." },
        { id: "c13-two-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The poet praises <u>himself</u>.”" + GAP_PROMPT,
          words: [n("Poēta", "nom", "poēta"), T(pr("sē", "acc", "suī", SE)), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The poet praises <b>himself</b>.",
          options: forms(["sē", "ipse", "eum", "sibi"]), answer: "sē",
          whyNot: {
            "ipse": "<i>Poēta ipse laudat</i> is “The poet himself praises”: the praise would have no object.",
            "eum": "<i>Eum</i> is “him”, another man. The English says “himself”: the one praised is the subject.",
            "sibi": "<i>Sibi</i> is “to himself”: nothing is given here. The poet is the one praised: the object."
          },
          clues: [
            { say: "The poet praises someone: an object is needed.", eliminates: "ipse" },
            { say: "He praises himself, not another man.", eliminates: "eum" }
          ],
          why: "Take “himself” out: the poet praises no one. So it is the object, and it points back to the subject, the poet: <b>sē</b>." },
        { id: "c13-two-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The women <u>themselves</u> said it.”" + GAP_PROMPT,
          words: [n("Fēminae", "nom", "fēmina"), T(A(pr("ipsae", "nom", "ipse", IPSE_PL), "Fēminae")), pr("id", "acc", "is", "it"), P(v("dīxērunt", "dīcō", "said"), ".")],
          translation: "The women <b>themselves</b> said it.",
          options: forms(["ipsae", "sē", "ipsās", "ipsī"]), answer: "ipsae",
          whyNot: {
            "sē": "<i>Sē</i> would be the object, but the object here is <i>id</i>.",
            "ipsās": "<i>Ipsās</i> is the object form. The women are the subject.",
            "ipsī": "As a subject, <i>ipsī</i> is masculine plural. <i>Fēminae</i> are women: feminine."
          },
          clues: [
            { say: "<i>Id</i> is the object already.", eliminates: "sē" },
            { say: "Women: feminine.", eliminates: "ipsī" }
          ],
          why: "“Themselves” stresses the women, the subject: <b>ipsae</b>. Take it out and <i>Fēminae id dīxērunt</i> still stands." },
        { id: "c13-two-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The women blame <u>themselves</u>.”" + GAP_PROMPT,
          words: [n("Fēminae", "nom", "fēmina"), T(pr("sē", "acc", "suī", SE)), P(v("culpant", "culpō", "blame"), ".")],
          translation: "The women blame <b>themselves</b>.",
          options: forms(["sē", "ipsae", "eās", "sibi"]), answer: "sē",
          whyNot: {
            "ipsae": "<i>Fēminae ipsae culpant</i> is “The women themselves blame”: the blame would have no object.",
            "eās": "<i>Eās</i> is “them”: other women. The English says “themselves”: the ones blamed are the subject.",
            "sibi": "<i>Sibi</i> is “to themselves”: nothing is given here. The women are the ones blamed: the object."
          },
          clues: [
            { say: "They blame someone: an object is needed.", eliminates: "ipsae" },
            { say: "They blame themselves, not other women.", eliminates: "eās" }
          ],
          why: "“Themselves” is the object here, and it points back to the women: <b>sē</b>, the same for one and for many." },
        { id: "c13-two-5", type: "choice", shuffle: true,
          prompt: "<i>Rēx ipse sē laudat.</i> Which word says whom the king praises?",
          options: forms(["sē", "ipse", "rēx", "laudat"]), answer: "sē",
          whyNot: {
            "ipse": "<i>Ipse</i> agrees with <i>Rēx</i> and only stresses him. Take it out and the king still praises <i>sē</i>.",
            "rēx": "<i>Rēx</i> is the one who praises, the subject.",
            "laudat": "<i>Laudat</i> is the verb, “praises”: what the king does, not whom he praises."
          },
          clues: [
            { say: "<i>Ipse</i> agrees with <i>rēx</i>: it stresses him.", eliminates: "ipse" },
            { say: "<i>Rēx</i> is the subject.", eliminates: "rēx" }
          ],
          why: "<b>Sē</b> is the object: the king praises himself. <i>Ipse</i> only stresses him: “The king himself praises himself.”" },
        { id: "c13-two-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The consul <u>himself</u> came.”" + GAP_PROMPT,
          words: [n("Cōnsul", "nom", "cōnsul"), T(A(pr("ipse", "nom", "ipse", "himself; the very"), "Cōnsul")), P(v("vēnit", "veniō", "came"), ".")],
          translation: "The consul <b>himself</b> came.",
          options: forms(["ipse", "īdem", "sē", "ipsum"]), answer: "ipse",
          whyNot: {
            "īdem": "<i>Cōnsul īdem</i> is “the same consul”: “The same consul came.”",
            "sē": "<i>Sē</i> is never the subject; in <i>sē laudat</i> it is the object. Nothing is done to the consul here.",
            "ipsum": "<i>Ipsum</i> is the neuter, or the masculine object form. The consul is a man, and the subject."
          },
          clues: [
            { say: "“The same” is <i>īdem</i>, not “himself”.", eliminates: "īdem" },
            { say: "The consul comes: the subject.", eliminates: "ipsum" }
          ],
          why: "<i>Ipse</i> stresses the consul: <b>cōnsul ipse</b>, “the consul himself”. <i>Vēnit</i>, with a long ē, is the perfect, “came”." },
        { id: "c13-two-7", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>The same</u> teacher taught us.”" + GAP_PROMPT,
          words: [T(A(pr("Īdem", "nom", "īdem", "the same"), "magister")), n("magister", "nom", "magister"), pr("nōs", "acc", "ego", "us"), P(v("docuit", "doceō", "taught"), ".")],
          translation: "<b>The same</b> teacher taught us.",
          options: forms(["īdem", "ipse", "eadem", "sē"]), answer: "īdem",
          whyNot: {
            "ipse": "<i>Ipse magister</i> is “the teacher himself”, not “the same teacher”.",
            "eadem": "<i>Eadem</i> is feminine. <i>Magister</i> is masculine.",
            "sē": "<i>Sē</i> has no subject form. The gap goes with <i>magister</i>, the subject."
          },
          clues: [
            { say: "“The same” is <i>īdem</i>; “himself” is <i>ipse</i>.", eliminates: "ipse" },
            { say: "<i>Magister</i> is masculine.", eliminates: "eadem" }
          ],
          why: "“The same” is <b>īdem</b>. <i>Magister</i> is masculine, so the masculine form, with a long ī. <i>Ipse</i> means “himself”." },
        { id: "c13-two-8", type: "choice", shuffle: true, gap: true,
          prompt: "“I <u>myself</u> saw the sign.”" + GAP_PROMPT,
          words: [pr("Ego", "nom", "ego", "I"), T(A(pr("ipse", "nom", "ipse", "myself, himself; the very"), "Ego")), n("signum", "acc", "signum"), P(v("vīdī", "videō", "I saw"), ".")],
          translation: "I <b>myself</b> saw the sign.",
          options: forms(["ipse", "mē", "ipsum", "ipsī"]), answer: "ipse",
          whyNot: {
            "mē": "<i>Mē</i> is “me, myself” as an object. Here “myself” only stresses “I”.",
            "ipsum": "<i>Ipsum</i> would stress <i>signum</i>: “the sign itself”. The English stresses “I”.",
            "ipsī": "As a subject, <i>ipsī</i> is more than one: “we ourselves”. <i>Ego</i> is one person."
          },
          clues: [
            { say: "“Myself” stands beside “I”, not beside the sign.", eliminates: "ipsum" },
            { say: "One person, I.", eliminates: "ipsī" }
          ],
          why: "“Myself” stresses <i>ego</i>: <b>ipse</b>, the subject form. <i>Signum, signī</i> is new: “sign”." },
        { id: "c13-two-9", type: "choice", shuffle: true, gap: true,
          prompt: "“You (pl.) <u>yourselves</u> told the truth.”" + GAP_PROMPT,
          words: [pr("Vōs", "nom", "tū", "you (pl.)"), T(A(pr("ipsī", "nom", "ipse", "yourselves, themselves; the very"), "Vōs")), n("vēritātem", "acc", "vēritās"), P(v("dīxistis", "dīcō", "you (pl.) told"), ".")],
          translation: "You (pl.) <b>yourselves</b> told the truth.",
          options: forms(["ipsī", "sē", "ipsōs", "ipse"]), answer: "ipsī",
          whyNot: {
            "sē": "<i>Sē</i> points back only to he, she, it or they, never to <i>vōs</i>. Here “yourselves” only stresses.",
            "ipsōs": "<i>Ipsōs</i> is the object form. <i>Vōs</i>, “you (pl.)”, is the subject.",
            "ipse": "<i>Ipse</i> is one person. <i>Vōs</i> is more than one."
          },
          clues: [
            { say: "<i>Vōs</i> is the subject: the subject form.", eliminates: "ipsōs" },
            { say: "<i>Vōs</i> is more than one.", eliminates: "ipse" }
          ],
          why: "“Yourselves” stresses <i>vōs</i>, the subject: <b>ipsī</b>, the masculine nominative plural. For a group of women it would be <i>ipsae</i>." },
        { id: "c13-two-10", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Patrēs", "nom", "pater"), n("puerōrum", "gen", "puer"), T(A(pr("ipsōrum", "gen", "ipse", "of … themselves"), "puerōrum")), P(v("vēnērunt", "veniō", "came"), ".")],
          translation: "The fathers of the boys <b>themselves</b> came.",
          options: cases(["gen", "nom", "acc", "dat"]), answer: "gen",
          whyNot: {
            nom: "The nominative would be <i>ipsī</i>. This word ends in <b>-ōrum</b> and stands with <i>puerōrum</i>, “of the boys”.",
            acc: "The accusative would be <i>ipsōs</i>. This word ends in <b>-ōrum</b>, “of”, like <i>puerōrum</i>.",
            dat: "The dative would be <i>ipsīs</i>, “to”. This word ends in <b>-ōrum</b>, “of”, like <i>puerōrum</i>."
          },
          clues: [
            { say: "The subject form, “the fathers themselves”, would be <i>ipsī</i>.", eliminates: "nom" },
            { say: "<i>Ipsōs</i> is the object form.", eliminates: "acc" }
          ],
          why: "<i>Ipsōrum</i> agrees with <i>puerōrum</i>, “of the boys”: the <b>genitive</b> plural, like <i>illōrum</i>." }
      ]
    },

    /* ============================ FILE 7 ============================ */
    {
      id: "c13-words", n: 7, title: "Each One, and the New Words", notebook: "c13-quisque",
      blurb: "quisque, each one; riches, nam, ōlim and four new verbs.",
      briefing: [
        { mood: "wave",
          say: "Now the chapter’s new words, Detective." },
        { mood: "point", point: "notebook", chart: "c13-quisque",
          say: "<i>Quisque</i> is “each one”, and the <b>-que</b> stays on every form: <i>cuiusque</i>, <i>cuique</i>. A thing is <i>quidque</i>. The chart is in your <b>Notebook</b>." },
        { mood: "think", show: "recap",
          say: "<i>Dīvitiae</i>, “riches”, is always plural. <i>Ante</i> and <i>per</i> take the accusative. <i>Nam</i>, “for”, starts its clause." },
        { mood: "point",
          say: "Four verbs: <i>alō</i>, <i>dīligō</i> and <i>iungō</i> go like <i>agō</i>; <i>stō</i> goes like <i>laudō</i>, but its third part is <i>stetī</i>." },
        { mood: "search",
          say: "Let’s look at each one of them." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "quisque: each one; quidque: each thing" },
          { k: "gen", text: "cuiusque: of each one" },
          { k: "dat", text: "cuique: to each one" },
          { k: "nom", text: "dīvitiae sunt: riches are (always plural)" },
          { k: "acc", text: "ante portam, per agrum: the accusative" }
        ]
      },
      questions: [
        { id: "c13-words-1", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Each one</u> loves his own country.”" + GAP_PROMPT,
          words: [T(pr("Quisque", "nom", "quisque", "each one")), n("patriam", "acc", "patria"), A(pr("suam", "acc", "suus", "his own, her own, their own"), "patriam"), P(v("amat", "amō", "loves"), ".")],
          translation: "<b>Each one</b> loves his own country.",
          options: forms(["quisque", "quidque", "cuique", "nēmō"]), answer: "quisque",
          whyNot: {
            "quidque": "<i>Quidque</i> is “each thing”. A person loves a country.",
            "cuique": "<i>Cuique</i> is the dative, “to each one”. Here each one does the loving: the subject.",
            "nēmō": "<i>Nēmō</i> is “no one”: “No one loves his own country.” The English says “each one”."
          },
          clues: [
            { say: "A person loves: not a thing.", eliminates: "quidque" },
            { say: "Each one is the subject, not “to each one”.", eliminates: "cuique" }
          ],
          why: "Ask who loves: each one, a person, as the subject. That form is <b>quisque</b> (a thing would be <i>quidque</i>), and its verb is singular: <i>amat</i>." },
        { id: "c13-words-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher gives a book <u>to each one</u>.”" + GAP_PROMPT,
          words: [n("Magister", "nom", "magister"), T(pr("cuique", "dat", "quisque", "to each one")), n("librum", "acc", "liber"), P(v("dat", "dō", "gives"), ".")],
          translation: "The teacher gives a book <b>to each one</b>.",
          options: forms(["cuique", "quisque", "cuiusque", "quidque"]), answer: "cuique",
          whyNot: {
            "quisque": "<i>Quisque</i> is the subject form. The teacher is the subject.",
            "cuiusque": "<i>Cuiusque</i> is the genitive, “of each one”. The English says “to each one”: the one who receives.",
            "quidque": "<i>Quidque</i> is “each thing”. Here a person receives the book: “to each one”."
          },
          clues: [
            { say: "The teacher gives: he is the subject.", eliminates: "quisque" },
            { say: "“To each one”, not “of”.", eliminates: "cuiusque" }
          ],
          why: "Ask who receives the book: each one. The one who receives is the dative: <b>cuique</b>, “to each one”. The <b>-que</b> stays on every form." },
        { id: "c13-words-3", type: "choice", shuffle: true, gap: true,
          prompt: "“We heard the name <u>of each one</u>.”" + GAP_PROMPT,
          words: [n("Nōmen", "acc", "nōmen"), T(pr("cuiusque", "gen", "quisque", "of each one")), P(v("audīvimus", "audiō", "we heard"), ".")],
          translation: "We heard the name <b>of each one</b>.",
          options: forms(["cuiusque", "cuique", "quisque", "eius"]), answer: "cuiusque",
          whyNot: {
            "cuique": "<i>Cuique</i> is the dative, “to each one”. Here the name belongs to each one: “of”.",
            "quisque": "<i>Quisque</i> is the subject form. <i>Audīvimus</i> says “we”.",
            "eius": "<i>Eius</i> is “his, her”: one person, not each one."
          },
          clues: [
            { say: "“Of each one”, not “to”.", eliminates: "cuique" },
            { say: "<i>Audīvimus</i>: we are the subject.", eliminates: "quisque" }
          ],
          why: "Ask whose name: of each one. “Of” is the genitive: <b>cuiusque</b>. The <b>-que</b> stays on the end of every form, as in <i>cuique</i>." },
        { id: "c13-words-4", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Each thing</u> has its own place.”" + GAP_PROMPT,
          words: [T(pr("Quidque", "nom", "quisque", "each thing")), n("locum", "acc", "locus"), A(n("suum", "acc", "suus"), "locum"), P(v("habet", "habeō", "has"), ".")],
          translation: "<b>Each thing</b> has its own place.",
          options: forms(["quidque", "quisque", "cuique", "nihil"]), answer: "quidque",
          whyNot: {
            "quisque": "<i>Quisque</i> is “each one”, a person. Here things are meant.",
            "cuique": "<i>Cuique</i> is the dative, “to each one”. Here each thing is the subject: it has a place.",
            "nihil": "<i>Nihil</i> is “nothing”: “Nothing has its own place.” The English says “each thing”."
          },
          clues: [
            { say: "Things, not people.", eliminates: "quisque" },
            { say: "Each thing is the subject.", eliminates: "cuique" }
          ],
          why: "Ask what has its own place: each thing, not a person. For a thing the form is <b>quidque</b>; for a person it is <i>quisque</i>." },
        { id: "c13-words-5", type: "choice", shuffle: true, gap: true,
          prompt: "“Riches <u>do not make</u> a man happy.”" + GAP_PROMPT,
          words: [n("Dīvitiae", "nom", "dīvitiae"), n("virum", "acc", "vir"), A(n("beātum", "acc", "beātus"), "virum"), NON(), T(P(v("faciunt", "faciō", "make"), "."))],
          translation: "Riches <b>do not make</b> a man happy.",
          options: forms(["faciunt", "facit", "fēcērunt", "facis"]), answer: "faciunt",
          whyNot: {
            "facit": "<i>Facit</i> is “he / she / it makes”: one doer. <i>Dīvitiae</i> is always plural, so its verb is plural too.",
            "fēcērunt": "<i>Fēcērunt</i> is “they made”: done. The English says “do not make”, now.",
            "facis": "<i>Facis</i> is “you (sg.) make”. No one is spoken to here: the subject is <i>Dīvitiae</i>, “riches”."
          },
          clues: [
            { say: "<i>Dīvitiae</i> is plural.", eliminates: "facit" },
            { say: "“Do not make”, now: not done.", eliminates: "fēcērunt" }
          ],
          why: "Find the subject: <i>Dīvitiae</i>, “riches”. It is always plural, and so is its verb: “they” ends in <b>-nt</b>, so <b>faciunt</b>." },
        { id: "c13-words-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The boys stand in front of <u>the gate</u>.”" + GAP_PROMPT,
          words: [n("Puerī", "nom", "puer"), ANTE(), T(AFTER(n("portam", "acc", "porta"), "ante")), P(v("stant", "stō", "stand"), ".")],
          translation: "The boys stand in front of <b>the gate</b>.",
          options: forms(["portam", "portā", "portae", "portās"]), answer: "portam",
          whyNot: {
            "portā": "<i>Portā</i>, with a long <b>-ā</b>, is the ablative. Here <i>ante</i> takes the accusative.",
            "portae": "<i>Portae</i> is “of the gate”, “to the gate” or “the gates”. Here <i>ante</i> takes the accusative.",
            "portās": "<i>Portās</i> is the accusative plural: more than one gate. The English says “the gate”, one."
          },
          clues: [
            { say: "<i>Ante</i> takes the accusative, not the ablative.", eliminates: "portā" },
            { say: "One gate.", eliminates: "portās" }
          ],
          why: "Read the word before the gap: <i>ante</i>, “in front of”. With a noun after it, it takes the accusative: one gate, <b>portam</b>." },
        { id: "c13-words-7", type: "choice", shuffle: true, gap: true,
          prompt: "“We come through <u>the field</u>.”" + GAP_PROMPT,
          words: [PER(true), T(AFTER(n("agrum", "acc", "ager"), "per")), P(v("venīmus", "veniō", "we come"), ".")],
          translation: "We come through <b>the field</b>.",
          options: forms(["agrum", "agrō", "agrī", "ager"]), answer: "agrum",
          whyNot: {
            "agrō": "<i>Agrō</i> is the dative or the ablative. <i>Per</i>, “through”, takes the accusative.",
            "agrī": "<i>Agrī</i> is “of the field” or “the fields”. <i>Per</i> takes the accusative.",
            "ager": "<i>Ager</i> is the subject form. <i>Venīmus</i> says “we”."
          },
          clues: [
            { say: "<i>Per</i> takes the accusative.", eliminates: "agrō" },
            { say: "<i>Venīmus</i>: we are the subject.", eliminates: "ager" }
          ],
          why: "Read the word before the gap: <i>Per</i>, “through”. It takes the accusative, and <i>ager</i> drops its e there: <b>agrum</b>." },
        { id: "c13-words-8", type: "choice", shuffle: true, gap: true,
          prompt: "“I praise him, <u>for</u> he is good.”" + GAP_PROMPT,
          words: [pr("Eum", "acc", "is", "him"), P(v("laudō", "laudō", "I praise"), ","), T(x("nam", "nam", "for")), PR(n("bonus", "pred", "bonus"), "he", "is"), P(v("est", "sum", "is"), ".")],
          translation: "I praise him, <b>for</b> he is good.",
          options: forms(["nam", "enim", "sed", "sī"]), answer: "nam",
          whyNot: {
            "enim": "<i>Enim</i> means “for” too, but it never stands first in its clause: <i>bonus enim est</i>.",
            "sed": "<i>Sed</i> means “but”. Here the second part does not go against the first: it gives the reason.",
            "sī": "<i>Sī</i> means “if”: “I praise him if he is good.” The English says “for”: a reason."
          },
          clues: [
            { say: "<i>Sed</i> is “but”.", eliminates: "sed" },
            { say: "<i>Enim</i> never stands first.", eliminates: "enim" }
          ],
          why: "The gap starts a reason: “for”, as in “because”. <b>Nam</b> stands first in its clause; <i>enim</i>, also “for”, never stands first." },
        { id: "c13-words-9", type: "choice", shuffle: true,
          prompt: "Which word means “once, long ago; some day”?",
          options: forms(["ōlim", "nūper", "diū", "numquam"]), answer: "ōlim",
          whyNot: {
            "nūper": "<i>Nūper</i> means “recently”: only a short time ago, not long ago.",
            "diū": "<i>Diū</i> means “for a long time”: it says how long, not when.",
            "numquam": "<i>Numquam</i> means “never”: at no time at all."
          },
          clues: [
            { say: "<i>Nūper</i> is “recently”.", eliminates: "nūper" },
            { say: "<i>Diū</i> is “for a long time”.", eliminates: "diū" }
          ],
          why: "<b>Ōlim</b> is a time far from now: with a past verb “once, long ago”; with a future one, “some day”. <i>Nūper</i> is “recently”; <i>diū</i> says how long." },
        { id: "c13-words-10", type: "choice", shuffle: true,
          prompt: "<i>stō, stāre, ___, statum</i>: which is the third part?",
          options: forms(["stetī", "stābō", "stābam", "dedī"]), answer: "stetī",
          whyNot: {
            "stābō": "<i>Stābō</i> is “I will stand”: <b>-bō</b> is the future here. The third part is the perfect, “I stood”.",
            "stābam": "<i>Stābam</i> is “I was standing”: <b>-ba-</b> is the imperfect sign. The third part is the perfect.",
            "dedī": "<i>Dedī</i> is the third part of <i>dō</i>, another odd one of the first family. The verb here is <i>stō</i>."
          },
          clues: [
            { say: "Here <b>-bō</b> is the future.", eliminates: "stābō" },
            { say: "<i>Dedī</i> belongs to <i>dō</i>.", eliminates: "dedī" }
          ],
          why: "Almost every first-family verb has <b>-āvī</b>, but <i>stō, stāre, stetī, statum</i> has <b>stetī</b>, “I stood”. Like <i>dedī</i>, it doubles its beginning." },
        { id: "c13-words-11", type: "choice", shuffle: true,
          prompt: "Which new verb is in the <b>first</b> family, like <i>laudō</i>?",
          options: forms(["stō, stāre", "alō, alere", "dīligō, dīligere", "iungō, iungere"]), answer: "stō, stāre",
          whyNot: {
            "alō, alere": "<i>Alere</i> ends in <b>-ere</b> with a short e: the third family, like <i>agere</i>. The first has <b>-āre</b>.",
            "dīligō, dīligere": "<i>Dīligere</i> ends in <b>-ere</b> with a short e: the third family. The first family has <b>-āre</b>.",
            "iungō, iungere": "<i>Iungere</i> has a short e: the third family, like <i>agere</i>. Look for <b>-āre</b>, as in <i>laudāre</i>."
          },
          clues: [
            { say: "<b>-ere</b>, with a short e, is the third family.", eliminates: "alō, alere" },
            { say: "<i>Iungō, iungere</i> goes like <i>agō</i>.", eliminates: "iungō, iungere" }
          ],
          why: "Read the second part, the infinitive: <b>stāre</b> ends in <b>-āre</b>, like <i>laudāre</i>: the first family. <b>-ere</b> with a short e is the third." },
        { id: "c13-words-12", type: "choice", shuffle: true,
          prompt: "Which form means “they joined”?",
          options: forms(["iūnxērunt", "iungunt", "dīlēxērunt", "aluērunt"]), answer: "iūnxērunt",
          whyNot: {
            "iungunt": "<i>Iungunt</i> is “they join”, now. “Joined” is done: it is built on the third part, <i>iūnxī</i>.",
            "dīlēxērunt": "<i>Dīlēxērunt</i> is “they esteemed”, from <i>dīligō</i>. “Join” is <i>iungō</i>, third part <i>iūnxī</i>.",
            "aluērunt": "<i>Aluērunt</i> is “they nourished”, from <i>alō</i>. “Join” is <i>iungō</i>: look for <b>iūnx-</b>."
          },
          clues: [
            { say: "“Joined” is done: not <i>iungunt</i>.", eliminates: "iungunt" },
            { say: "<i>Aluērunt</i> comes from <i>alō</i>, “nourish”.", eliminates: "aluērunt" }
          ],
          why: "Take the third part, <i>iūnxī</i>, and put the perfect’s “they”, <b>-ērunt</b>, on its stem <b>iūnx-</b>: <b>iūnxērunt</b>, “they joined”." },
        /* (2.16) the coverage list: the third part of the other three new verbs, as words-10 asks stō's */
        { id: "c13-words-13", type: "choice", shuffle: true,
          prompt: "<i>alō, alere, ___, altum</i>: which is the third part?",
          options: forms(["aluī", "alēbam", "alam", "alō"]), answer: "aluī",
          whyNot: {
            "alēbam": "<i>Alēbam</i> has <b>-ēba-</b>, the imperfect sign: “I was nourishing”. The third part is the perfect.",
            "alam": "<i>Alam</i> is “I will nourish”: <b>-am</b> is the future here. The third part is the perfect.",
            "alō": "<i>Alō</i> is the first part, “I nourish”. It already stands at the front."
          },
          clues: [
            { say: "<b>-ēba-</b> is the imperfect sign.", eliminates: "alēbam" },
            { say: "<i>Alō</i> is the first part: it is already there.", eliminates: "alō" }
          ],
          why: "The third part is the perfect, “I nourished, I have nourished”: <i>alō, alere,</i> <b>aluī</b>. It ends in <b>-uī</b>, as <i>monuī</i> does." },
        { id: "c13-words-14", type: "choice", shuffle: true,
          prompt: "<i>dīligō, dīligere, ___, dīlēctum</i>: which is the third part?",
          options: forms(["dīlēxī", "dīxī", "dīligēbam", "dīligam"]), answer: "dīlēxī",
          whyNot: {
            "dīxī": "<i>Dīxī</i>, “I said”, is the third part of <i>dīcō</i>, “say”. Look for <i>dīl-</i>, as in <i>dīligō</i>.",
            "dīligēbam": "<i>Dīligēbam</i> has <b>-ēba-</b>, the imperfect sign: “I was esteeming”. The third part is the perfect.",
            "dīligam": "<i>Dīligam</i> is “I will esteem”: <b>-am</b> is the future here. The third part is the perfect."
          },
          clues: [
            { say: "<i>Dīxī</i> belongs to <i>dīcō</i>, “say”.", eliminates: "dīxī" },
            { say: "<b>-ēba-</b> is the imperfect sign.", eliminates: "dīligēbam" }
          ],
          why: "The third part is the perfect, “I esteemed, I have esteemed”: <b>dīlēxī</b>. It keeps <i>dīl-</i> and ends in <b>-ēxī</b>, with a long ē." },
        { id: "c13-words-15", type: "choice", shuffle: true,
          prompt: "<i>iungō, iungere, ___, iūnctum</i>: which is the third part?",
          options: forms(["iūnxī", "iungēbam", "iungam", "iungō"]), answer: "iūnxī",
          whyNot: {
            "iungēbam": "<i>Iungēbam</i> has <b>-ēba-</b>, the imperfect sign: “I was joining”. The third part is the perfect.",
            "iungam": "<i>Iungam</i> is “I will join”: <b>-am</b> is the future here. The third part is the perfect.",
            "iungō": "<i>Iungō</i> is the first part, “I join”. It already stands at the front."
          },
          clues: [
            { say: "<b>-ēba-</b> is the imperfect sign.", eliminates: "iungēbam" },
            { say: "<i>Iungō</i> is the first part: it is already there.", eliminates: "iungō" }
          ],
          why: "The third part is the perfect, “I joined, I have joined”: <b>iūnxī</b>. It ends in <b>-xī</b>, and its u is long: <i>iūnx-</i>." },
        /* (2.16) the coverage list: per- as a prefix (Wheelock's word list; the file's question on per is c13-words-7);
           perdoctus is named in this question only */
        { id: "c13-words-16", type: "choice", shuffle: true,
          prompt: "<i>Per-</i> on the front of a describing word can add “very”. Which is “very learned”?",
          options: forms(["perdoctus", "doctus", "per", "fortūnātus"]), answer: "perdoctus",
          whyNot: {
            "doctus": "<i>Doctus</i> is “learned”, but nothing in front of it adds “very”.",
            "per": "<i>Per</i> alone is a word of its own, “through”. On the front of a describing word it can add “very”.",
            "fortūnātus": "<i>Fortūnātus</i> is “lucky, fortunate”: another word, with no <i>per-</i> in front."
          },
          clues: [
            { say: "<i>Per</i> alone is “through”.", eliminates: "per" },
            { say: "“Learned” is <i>doctus</i>.", eliminates: "fortūnātus" }
          ],
          why: "Find <i>doctus</i>, “learned”, and put <i>per-</i> on its front, as the question says: <b>perdoctus</b>, “very learned”. <i>Per</i> alone is “through”." }
      ]
    },

    /* ============================ FILE 8 ============================ */
    {
      id: "c13-final", n: 8, title: "Final Files: Chapter 13",
      blurb: "sē, suus and eius, ipse, quisque: the whole chapter mixed.",
      briefing: [
        { mood: "wave",
          say: "Detective, here is the whole of chapter 13 in one case." },
        { mood: "think", show: "recap",
          say: "Three questions solve most of it. Does it point back to the subject? Is it the object, or only stress? Whose is it?" },
        { mood: "point", point: "notebook", chart: "c13-reflexive",
          say: "<i>Sē</i> points back to the subject; <i>ipse</i> stresses; <i>suus</i> is the subject’s own; <i>eius</i> is another’s. The charts are in your <b>Notebook</b>." },
        { mood: "point",
          say: "Read the verb first: its ending tells you the subject." },
        { mood: "search",
          say: "Fifteen questions. Take your time, and ask the Inspector when you need a hint." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "acc", text: "himself, pointing back to the subject: sē" },
          { k: "nom", text: "himself as stress: ipse" },
          { k: "acc", text: "his, her, their own: suus (it agrees with the thing owned)" },
          { k: "gen", text: "another’s (his, her, its): eius" },
          { k: "nom", text: "each one: quisque" }
        ]
      },
      questions: [
        { id: "c13-fin-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The boys saved <u>themselves</u>.”" + GAP_PROMPT,
          words: [n("Puerī", "nom", "puer"), T(pr("sē", "acc", "suī", SE)), P(v("servāvērunt", "servō", "saved"), ".")],
          translation: "The boys saved <b>themselves</b>.",
          options: forms(["sē", "eōs", "ipsī", "sibi"]), answer: "sē",
          whyNot: {
            "eōs": "<i>Eōs</i> is “them”: other people. Here the ones saved are the boys, the subject itself.",
            "ipsī": "<i>Puerī ipsī servāvērunt</i> is “The boys themselves saved”: no object.",
            "sibi": "<i>Sibi</i> is the dative, “to” or “for themselves”. Here they are the ones saved: the object."
          },
          clues: [
            { say: "They saved themselves, not other people.", eliminates: "eōs" },
            { say: "Someone is saved: an object is needed.", eliminates: "ipsī" }
          ],
          why: "Ask whom the boys saved: themselves, the subject. With “he”, “she”, “it” or “they” as the subject, the object that points back is <b>sē</b>." },
        { id: "c13-fin-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy made the gift by <u>himself</u>.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), n("dōnum", "acc", "dōnum"), PER(), T(AFTER(pr("sē", "acc", "suī", SE), "per")), P(v("fēcit", "faciō", "made"), ".")],
          translation: "The boy made the gift by <b>himself</b>.",
          options: forms(["sē", "eum", "sibi", "ipse"]), answer: "sē",
          whyNot: {
            "eum": "<i>Per eum</i> is “through him”: another person. The boy did it alone, so the word points back to him.",
            "sibi": "<i>Per</i> takes the accusative, and that is <i>sē</i>, not the dative <i>sibi</i>.",
            "ipse": "<i>Ipse</i> would stress the boy and leave <i>per</i> with no word."
          },
          clues: [
            { say: "<i>Per</i> takes the accusative.", eliminates: "sibi" },
            { say: "By himself, not through another person.", eliminates: "eum" }
          ],
          why: "Read the word before the gap: <i>per</i> takes the accusative. The gap points back to the boy, the subject: <b>sē</b>. <i>Per sē</i> is “by himself”." },
        { id: "c13-fin-3", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Puellae", "nom", "puella"), PRO(), T(AFTER(pr("sē", "abl", "suī", SE), "prō")), P(v("dīcunt", "dīcō", "speak"), ".")],
          translation: "The girls speak for <b>themselves</b>.",
          options: cases(["abl", "acc", "dat", "gen"]), answer: "abl",
          whyNot: {
            acc: "<i>Sē</i> is the accusative too, but <i>prō</i> takes the ablative.",
            dat: "The dative would be <i>sibi</i>, “to themselves”. The word here is <i>sē</i>, after <i>prō</i>.",
            gen: "The genitive would be <i>suī</i>, “of themselves”. The word here is <i>sē</i>, after <i>prō</i>."
          },
          clues: [
            { say: "<i>Prō</i> takes the ablative.", eliminates: "acc" },
            { say: "“To themselves” would be <i>sibi</i>.", eliminates: "dat" }
          ],
          why: "<i>Prō</i>, “for, on behalf of”, takes the ablative: <i>prō</i> <b>sē</b>. The accusative looks the same; <i>prō</i> tells which." },
        { id: "c13-fin-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The doctor helped <u>his own</u> father.”" + GAP_PROMPT,
          words: [n("Medicus", "nom", "medicus"), n("patrem", "acc", "pater"), T(A(n("suum", "acc", "suus"), "patrem")), P(v("iūvit", "iuvō", "helped"), ".")],
          translation: "The doctor helped <b>his own</b> father.",
          options: forms(["suum", "eius", "suam", "sē"]), answer: "suum",
          whyNot: {
            "eius": "<i>Eius</i> is “his”, another man’s: the father would not be the doctor’s own.",
            "suam": "<i>Suam</i> is feminine. <i>Suus</i> agrees with the thing owned, <i>patrem</i>, which is masculine.",
            "sē": "<i>Sē</i> is “himself”: then the doctor would help himself."
          },
          clues: [
            { say: "His own father, and the doctor is the subject.", eliminates: "eius" },
            { say: "<i>Pater</i> is masculine.", eliminates: "suam" }
          ],
          why: "Ask whose father: the doctor’s, the subject’s own, so <i>suus</i>. It agrees with the thing owned, <i>patrem</i>, a masculine object: <b>suum</b>." },
        { id: "c13-fin-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The doctor helped <u>her</u> (the girl’s) father.”" + GAP_PROMPT,
          words: [n("Medicus", "nom", "medicus"), n("patrem", "acc", "pater"), T(pr("eius", "gen", "is", "his, her, its")), P(v("iūvit", "iuvō", "helped"), ".")],
          translation: "The doctor helped <b>her</b> (the girl’s) father.",
          options: forms(["eius", "suum", "eam", "eārum"]), answer: "eius",
          whyNot: {
            "suum": "<i>Suum</i> would be “his own”, the doctor’s father. He is the girl’s father.",
            "eam": "<i>Eam</i> is “her”, the object form: not “her” as an owner.",
            "eārum": "<i>Eārum</i> is “their”, of more than one woman. Here one girl is the owner."
          },
          clues: [
            { say: "The father is the girl’s, not the doctor’s own.", eliminates: "suum" },
            { say: "One owner, the girl.", eliminates: "eārum" }
          ],
          why: "Ask whose father: the girl’s, not the doctor’s. One owner who is not the subject is <b>eius</b>: “his”, “her” or “its”." },
        { id: "c13-fin-6", type: "choice", shuffle: true, gap: true,
          prompt: "“They save the gifts of <u>their own</u> friends.”" + GAP_PROMPT,
          words: [n("Dōna", "acc", "dōnum"), n("amīcōrum", "gen", "amīcus"), T(A(n("suōrum", "gen", "suus"), "amīcōrum")), P(v("servant", "servō", "(they) save"), ".")],
          translation: "They save the gifts of <b>their own</b> friends.",
          options: forms(["suōrum", "suōs", "eōrum", "suīs"]), answer: "suōrum",
          whyNot: {
            "suōs": "<i>Suōs</i> is the object form. “Of their own friends” is the genitive, like <i>amīcōrum</i>.",
            "eōrum": "<i>Eōrum</i> is “their”, other people’s; after <i>amīcōrum</i> it reads “of those friends”.",
            "suīs": "<i>Suīs</i> is “to” or “with their own”. The English says “of their own friends”: the genitive."
          },
          clues: [
            { say: "The friends are their own: no other people are meant.", eliminates: "eōrum" },
            { say: "“Of their own friends”, not “to” or “with”.", eliminates: "suīs" }
          ],
          why: "“Their own” points back to the subject, so <i>suus</i>. Find its noun: <i>amīcōrum</i>, genitive plural. So <b>suōrum</b>, like <i>bonōrum</i>." },
        { id: "c13-fin-7", type: "choice", shuffle: true, gap: true,
          prompt: "“We praise the songs of the girls <u>themselves</u>.”" + GAP_PROMPT,
          words: [n("Carmina", "acc", "carmen"), n("puellārum", "gen", "puella"), T(A(pr("ipsārum", "gen", "ipse", "of … themselves"), "puellārum")), P(v("laudāmus", "laudō", "we praise"), ".")],
          translation: "We praise the songs of the girls <b>themselves</b>.",
          options: forms(["ipsārum", "ipsōrum", "ipsās", "ipsae"]), answer: "ipsārum",
          whyNot: {
            "ipsōrum": "<i>Ipsōrum</i> is masculine. The girls are feminine.",
            "ipsās": "<i>Ipsās</i> is the object form. The word stressed here is <i>puellārum</i>, “of the girls”: the genitive.",
            "ipsae": "<i>Ipsae</i> would be “we ourselves”, women. The English stresses the girls."
          },
          clues: [
            { say: "Girls: feminine.", eliminates: "ipsōrum" },
            { say: "“Of the girls themselves”: the genitive.", eliminates: "ipsās" }
          ],
          why: "Find the word it stresses: <i>puellārum</i>, feminine genitive plural. <i>Ipse</i> agrees in gender, number and case: <b>ipsārum</b>, like <i>illārum</i>." },
        { id: "c13-fin-8", type: "choice", shuffle: true, gap: true,
          prompt: "“I gave gifts to the boys <u>themselves</u>.”" + GAP_PROMPT,
          words: [n("Puerīs", "dat", "puer"), T(A(pr("ipsīs", "dat", "ipse", "to … themselves"), "Puerīs")), n("dōna", "acc", "dōnum"), P(v("dedī", "dō", "I gave"), ".")],
          translation: "I gave gifts to the boys <b>themselves</b>.",
          options: forms(["ipsīs", "ipsōs", "ipsī", "sibi"]), answer: "ipsīs",
          whyNot: {
            "ipsōs": "<i>Ipsōs</i> is the object form. The gifts are the object.",
            "ipsī": "<i>Ipsī</i> is “to” one person, or the masculine plural subject form. <i>Puerīs</i> is “to the boys”.",
            "sibi": "<i>Sibi</i> is “to himself, to themselves”, and never goes with “I”."
          },
          clues: [
            { say: "The gifts are the object; the boys receive them.", eliminates: "ipsōs" },
            { say: "More than one boy receives them.", eliminates: "ipsī" }
          ],
          why: "Find the word it stresses: <i>Puerīs</i>, dative plural, “to the boys”. <i>Ipse</i> agrees with it: <b>ipsīs</b>, like <i>illīs</i>." },
        { id: "c13-fin-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The gifts <u>themselves</u> are small.”" + GAP_PROMPT,
          words: [n("Dōna", "nom", "dōnum"), T(A(pr("ipsa", "nom", "ipse", IPSE_PL), "Dōna")), PR(n("parva", "pred", "parvus"), "Dōna", "are"), P(v("sunt", "sum", "are"), ".")],
          translation: "The gifts <b>themselves</b> are small.",
          options: forms(["ipsa", "ipsae", "ipsum", "ipsī"]), answer: "ipsa",
          whyNot: {
            "ipsae": "<i>Ipsae</i> is feminine. <i>Dōna</i> is neuter.",
            "ipsum": "<i>Ipsum</i> is singular. <i>Dōna</i> is the plural of <i>dōnum</i>: more than one gift.",
            "ipsī": "<i>Ipsī</i> is the masculine plural subject form, or “to” one person. <i>Dōna</i> is neuter, and the subject."
          },
          clues: [
            { say: "<i>Dōnum, dōnī</i> is <b>n.</b>", eliminates: "ipsae" },
            { say: "More than one gift.", eliminates: "ipsum" }
          ],
          why: "Find the word it stresses: <i>Dōna</i>, neuter plural, the subject. A neuter subject in the plural ends in <b>-a</b>: <b>ipsa</b>, like <i>illa</i>." },
        { id: "c13-fin-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher called the girls <u>themselves</u>.”" + GAP_PROMPT,
          words: [n("Magistra", "nom", "magister"), n("puellās", "acc", "puella"), T(A(pr("ipsās", "acc", "ipse", IPSE_PL), "puellās")), P(v("vocāvit", "vocō", "called"), ".")],
          translation: "The teacher called the girls <b>themselves</b>.",
          options: forms(["ipsās", "ipsōs", "ipsae", "sē"]), answer: "ipsās",
          whyNot: {
            "ipsōs": "<i>Ipsōs</i> is masculine. The girls are feminine.",
            "ipsae": "<i>Ipsae</i> is the subject form. The girls are called: the object.",
            "sē": "<i>Sē</i> would point back to the teacher: “called herself”. The English stresses the girls."
          },
          clues: [
            { say: "Girls: feminine.", eliminates: "ipsōs" },
            { say: "The girls are called: the object.", eliminates: "ipsae" }
          ],
          why: "Find the word it stresses: <i>puellās</i>, feminine accusative plural. <i>Ipse</i> agrees in gender, number and case: <b>ipsās</b>, like <i>illās</i>." },
        { id: "c13-fin-11", type: "choice", shuffle: true, gap: true,
          prompt: "“Caesar <u>himself</u> wrote the letter.”" + GAP_PROMPT,
          words: [n("Caesar", "nom", "Caesar"), T(A(pr("ipse", "nom", "ipse", "himself; the very"), "Caesar")), n("litterās", "acc", "litterae"), P(v("scrīpsit", "scrībō", "wrote"), ".")],
          translation: "Caesar <b>himself</b> wrote the letter.",
          options: forms(["ipse", "sē", "sibi", "ipsum"]), answer: "ipse",
          whyNot: {
            "sē": "<i>Sē</i> would be the object, but the object here is <i>litterās</i>.",
            "sibi": "<i>Caesar sibi litterās scrīpsit</i> is “Caesar wrote a letter to himself.”",
            "ipsum": "<i>Ipsum</i> is the neuter, or the masculine object form. <i>Caesar</i> is a man, and the subject."
          },
          clues: [
            { say: "The letter is the object already.", eliminates: "sē" },
            { say: "“Himself” stresses Caesar, the subject.", eliminates: "ipsum" }
          ],
          why: "“Himself” stresses Caesar, the subject: <b>ipse</b>. Leave it out and the sentence still stands." },
        { id: "c13-fin-12", type: "choice", shuffle: true,
          prompt: "Which word means “lucky, fortunate”?",
          options: forms(["fortūnātus", "doctus", "avārus", "acerbus"]), answer: "fortūnātus",
          whyNot: {
            "doctus": "<i>Doctus</i> means “learned, skilled”: it comes from <i>doceō</i>, “teach”.",
            "avārus": "<i>Avārus</i> means “greedy”: wanting more, not lucky.",
            "acerbus": "<i>Acerbus</i> means “harsh, bitter”: not lucky."
          },
          clues: [
            { say: "<i>Doctus</i> is “learned”.", eliminates: "doctus" },
            { say: "<i>Avārus</i> is “greedy”.", eliminates: "avārus" }
          ],
          why: "<b>Fortūnātus</b> means “lucky, fortunate”: it is built on <i>fortūna</i>, fortune." },
        { id: "c13-fin-13", type: "choice", shuffle: true, gap: true,
          prompt: "“The land <u>nourishes</u> the farmers.”" + GAP_PROMPT,
          words: [n("Terra", "nom", "terra"), n("agricolās", "acc", "agricola"), T(P(v("alit", "alō", "nourishes"), "."))],
          translation: "The land <b>nourishes</b> the farmers.",
          options: forms(["alit", "alet", "aluit", "alunt"]), answer: "alit",
          whyNot: {
            "alet": "<i>Alet</i>, with <b>-e-</b>, is the future: “will nourish”. The English says “nourishes”, now.",
            "aluit": "<i>Aluit</i>, on the third part’s stem <b>alu-</b>, is “nourished”: done. The English says “nourishes”, now.",
            "alunt": "<i>Alunt</i> is “they nourish”. <i>Terra</i> is one."
          },
          clues: [
            { say: "One land: not “they”.", eliminates: "alunt" },
            { say: "<b>-et</b> is the future in this family.", eliminates: "alet" }
          ],
          why: "Find the subject: <i>Terra</i>, one, and the time: now. <i>Alō</i> goes like <i>agō</i>: <b>alit</b>, “nourishes”, like <i>agit</i>; <i>alet</i> is the future." },
        { id: "c13-fin-14", type: "choice", shuffle: true, gap: true,
          prompt: "“The mother <u>loved</u> her own sons.”" + GAP_PROMPT,
          words: [n("Māter", "nom", "māter"), n("fīliōs", "acc", "fīlius"), A(n("suōs", "acc", "suus"), "fīliōs"), T(P(v("dīlēxit", "dīligō", "loved"), "."))],
          translation: "The mother <b>loved</b> her own sons.",
          options: forms(["dīlēxit", "dīligit", "dīliget", "dīxit"]), answer: "dīlēxit",
          whyNot: {
            "dīligit": "<i>Dīligit</i> is “loves”, now. “Loved” is done: it is built on the third part, <i>dīlēxī</i>.",
            "dīliget": "<i>Dīliget</i>, with <b>-e-</b>, is the future, “will love”. The English says “loved”: done.",
            "dīxit": "<i>Dīxit</i> is “said”, from <i>dīcō</i>: it only looks like <i>dīlēxit</i>."
          },
          clues: [
            { say: "“Loved” is done: not now.", eliminates: "dīligit" },
            { say: "<i>Dīxit</i> comes from <i>dīcō</i>, “say”.", eliminates: "dīxit" }
          ],
          why: "“Loved” is done, the perfect: take the third part, <i>dīlēxī</i>, and put <b>-it</b> on <b>dīlēx-</b>: <b>dīlēxit</b>. With a family, <i>dīligō</i> is “love”." },
        { id: "c13-fin-15", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>learned</u> woman teaches us.”" + GAP_PROMPT,
          words: [n("Fēmina", "nom", "fēmina"), T(A(n("docta", "nom", "doctus"), "Fēmina")), pr("nōs", "acc", "ego", "us"), P(v("docet", "doceō", "teaches"), ".")],
          translation: "The <b>learned</b> woman teaches us.",
          options: forms(["docta", "doctus", "doctam", "doctae"]), answer: "docta",
          whyNot: {
            "doctus": "<i>Doctus</i> is masculine. <i>Fēmina</i> is feminine.",
            "doctam": "<i>Doctam</i> is the object form. The woman is the subject.",
            "doctae": "<i>Doctae</i> is “of” or “to” one woman, or more than one. <i>Fēmina</i> is one woman, the subject."
          },
          clues: [
            { say: "<i>Fēmina</i> is feminine.", eliminates: "doctus" },
            { say: "The woman teaches: the subject.", eliminates: "doctam" }
          ],
          why: "Find its noun: <i>Fēmina</i>, feminine, one, the subject. An adjective copies its noun’s gender, number and case: <b>docta</b>, like <i>magna</i>." }
      ]
    }
  ];

  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["13"] = {
    chapter: 13,
    grade: 7,
    title: "Himself and his own: <i>sē</i>, <i>suus</i>, <i>ipse</i>",
    bookTitle: "Reflexive Pronouns and Possessives; Intensive Pronoun",
    jobs: JOBS,
    method: [
      { title: "Who acts?", text: "Find the subject: the verb’s ending tells you who acts." },
      { title: "Points back?", text: "Back to the subject: sē, sibi; his, her, their own: suus. Someone else: eum, eius." },
      { title: "Stress only?", text: "sē is never the subject; ipse only stresses, and you can leave it out." }
    ],
    /* the Notebook's word list: every word of chapter 13, and every older word of the sentences and questions */
    wordList: {
      intro: "Every Latin word of chapter 13, and every older word that the sentences and questions of these case files use, with its full dictionary entry. For a noun: the word, its genitive, its gender (m. = masculine, f. = feminine, n. = neuter) and its meaning. For a describing word: its three forms. For a verb: its principal parts. For a little word like ante or per: the case it takes.",
      groups: [
        { title: "Chapter 13: himself, his own, each one", items: [
          { la: "suī", en: "himself, herself, itself, themselves (<i>sibi</i>, to himself; <i>sē</i>; <i>sēcum</i>, with himself)" },
          { la: "suus, sua, suum", en: "his own, her own, its own, their own" },
          { la: "ipse, ipsa, ipsum", en: "myself, yourself, himself, herself, itself; the very, the actual (<i>ipsīus</i>, <i>ipsī</i>)" },
          { la: "quisque, quidque", en: "each one, each person, each thing (<i>cuiusque</i>, <i>cuique</i>)" }
        ] },
        { title: "Chapter 13: nouns", items: [
          { la: "dīvitiae, dīvitiārum", note: "f. (pl.)", en: "riches, wealth (always plural)" },
          { la: "factum, factī", note: "n.", en: "deed, act, achievement" },
          { la: "signum, signī", note: "n.", en: "sign, signal, indication; seal" }
        ] },
        { title: "Chapter 13: other words", items: [
          { la: "doctus, docta, doctum", en: "taught, learned, skilled" },
          { la: "fortūnātus, fortūnāta, fortūnātum", en: "lucky, fortunate, happy" },
          { la: "nam", en: "for (it stands first in its clause)" },
          { la: "ante (+acc.)", en: "before, in front of (a preposition: it takes the accusative)" },
          { la: "ante (adv.)", en: "before, previously" },
          { la: "per (+acc.)", en: "through; (with a reflexive pronoun) by: <i>per sē</i>, by himself (it takes the accusative)" },
          { la: "per- (prefix)", en: "through, through and through; thoroughly, completely, very" },
          { la: "ōlim", en: "once (upon a time), long ago, formerly; some day, in the future" }
        ] },
        { title: "Chapter 13: verbs (principal parts)", items: [
          { la: "alō, alere, aluī, altum", en: "to nourish, to support, to sustain, to increase; to cherish (third conjugation)" },
          { la: "dīligō, dīligere, dīlēxī, dīlēctum", en: "to esteem, to love (third conjugation)" },
          { la: "iungō, iungere, iūnxī, iūnctum", en: "to join (third conjugation)" },
          { la: "stō, stāre, stetī, statum", en: "to stand, to stand still; to stand firm (first conjugation, but the third part is <i>stetī</i>)" }
        ] },
        { title: "Older pronouns", items: [
          { la: "ego, meī", en: "I (<i>mē</i>, me; more than one: <i>nōs</i>, we)" },
          { la: "tū, tuī", en: "you (more than one: <i>vōs</i>)" },
          { la: "is, ea, id", en: "this, that; he, she, it (“his, her, its”: <i>eius</i>; “their”: <i>eōrum</i>, <i>eārum</i>)" },
          { la: "īdem, eadem, idem", en: "the same (<i>is, ea, id</i> with <b>-dem</b>: <i>eiusdem</i>, <i>eīdem</i>, <i>eundem</i>)" },
          { la: "hic, haec, hoc", en: "this; the latter; he, she, it, they" },
          { la: "ille, illa, illud", en: "that; the former; the famous; he, she, it, they (“of that”: <i>illīus</i>; “to that”: <i>illī</i>)" },
          { la: "nēmō, nūllīus, nēminī, nēminem, nūllō, (or) nūllā", note: "m./f.", en: "no one, nobody (“of no one” and “from no one” are borrowed from <i>nūllus</i>)" }
        ] },
        { title: "Older nouns (first declension)", items: [
          { la: "agricola, agricolae", note: "m.", en: "farmer" },
          { la: "Asia, Asiae", note: "f.", en: "Asia (Minor)" },
          { la: "fāma, fāmae", note: "f.", en: "rumor, report; fame, reputation" },
          { la: "fēmina, fēminae", note: "f.", en: "woman" },
          { la: "fīlia, fīliae", note: "f.", en: "daughter" },
          { la: "fortūna, fortūnae", note: "f.", en: "fortune, luck" },
          { la: "litterae, litterārum", note: "f. (pl.)", en: "a letter (one that is written and sent); literature" },
          { la: "patria, patriae", note: "f.", en: "fatherland, native land, (one’s) country" },
          { la: "pecūnia, pecūniae", note: "f.", en: "money" },
          { la: "poēta, poētae", note: "m.", en: "poet" },
          { la: "porta, portae", note: "f.", en: "gate, entrance, door" },
          { la: "puella, puellae", note: "f.", en: "girl" },
          { la: "rēgīna, rēgīnae", note: "f.", en: "queen" },
          { la: "terra, terrae", note: "f.", en: "earth, ground, land, country" }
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
          { la: "medicus, medicī (m.); or medica, medicae (f.)", en: "doctor, physician" },
          { la: "nihil", note: "n.", en: "nothing" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" },
          { la: "vir, virī", note: "m.", en: "man, hero" }
        ] },
        { title: "Older nouns (third declension)", items: [
          { la: "amor, amōris", note: "m.", en: "love" },
          { la: "Caesar, Caesaris", note: "m.", en: "Caesar" },
          { la: "carmen, carminis", note: "n.", en: "song, poem" },
          { la: "Cicerō, Cicerōnis", note: "m.", en: "Cicero, the Roman writer" },
          { la: "cōnsul, cōnsulis", note: "m.", en: "consul" },
          { la: "frāter, frātris", note: "m.", en: "brother" },
          { la: "laus, laudis", note: "f.", en: "praise, glory, fame" },
          { la: "māter, mātris", note: "f.", en: "mother" },
          { la: "nōmen, nōminis", note: "n.", en: "name" },
          { la: "pater, patris", note: "m.", en: "father" },
          { la: "rēx, rēgis", note: "m.", en: "king" },
          { la: "vēritās, vēritātis", note: "f.", en: "truth" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "acerbus, acerba, acerbum", en: "harsh, bitter, grievous" },
          { la: "avārus, avāra, avārum", en: "greedy, avaricious" },
          { la: "beātus, beāta, beātum", en: "happy, fortunate, blessed" },
          { la: "bonus, bona, bonum", en: "good, kind" },
          { la: "magnus, magna, magnum", en: "large, great; important" },
          { la: "meus, mea, meum", en: "my" },
          { la: "noster, nostra, nostrum", en: "our, ours" },
          { la: "parvus, parva, parvum", en: "small, little" },
          { la: "tuus, tua, tuum", en: "your (one person’s)" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "agō, agere, ēgī, āctum", en: "to drive, to lead, to do, to act; to pass, to spend (life or time)" },
          { la: "amō, amāre, amāvī, amātum", en: "to love, to like" },
          { la: "audiō, audīre, audīvī, audītum", en: "to hear, to listen to" },
          { la: "culpō, culpāre, culpāvī, culpātum", en: "to blame, to censure" },
          { la: "dīcō, dīcere, dīxī, dictum", en: "to say, to tell, to speak; to name, to call" },
          { la: "dō, dare, dedī, datum", en: "to give, to offer" },
          { la: "doceō, docēre, docuī, doctum", en: "to teach" },
          { la: "dūcō, dūcere, dūxī, ductum", en: "to lead; to consider, to regard; to prolong" },
          { la: "faciō, facere, fēcī, factum", en: "to make, to do, to accomplish" },
          { la: "habeō, habēre, habuī, habitum", en: "to have, to hold, to possess; to consider, to regard" },
          { la: "intellegō, intellegere, intellēxī, intellēctum", en: "to understand" },
          { la: "iuvō, iuvāre, iūvī, iūtum", en: "to help, to aid; to please" },
          { la: "laudō, laudāre, laudāvī, laudātum", en: "to praise" },
          { la: "scrībō, scrībere, scrīpsī, scrīptum", en: "to write, to compose" },
          { la: "servō, servāre, servāvī, servātum", en: "to preserve, to save, to keep, to guard" },
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist" },
          { la: "veniō, venīre, vēnī, ventum", en: "to come, to arrive" },
          { la: "videō, vidēre, vīdī, vīsum", en: "to see; to observe, to understand" },
          { la: "vīvō, vīvere, vīxī, vīctum", en: "to live" },
          { la: "vocō, vocāre, vocāvī, vocātum", en: "to call, to summon" }
        ] },
        { title: "Older little words", items: [
          { la: "cum", note: "preposition (takes the ablative)", en: "with (on the end of <i>mē</i>, <i>tē</i>, <i>sē</i>, <i>nōbīs</i>, <i>vōbīs</i>: <i>sēcum</i>)" },
          { la: "dē", note: "preposition (takes the ablative)", en: "down from, from; about, concerning" },
          { la: "diū", en: "long, for a long time" },
          { la: "enim", en: "for, in fact, truly (never the first word: it stands second)" },
          { la: "et", en: "and; even" },
          { la: "hodiē", en: "today" },
          { la: "in", note: "preposition (takes the ablative here)", en: "in, on" },
          { la: "nimis (or nimium)", en: "too, too much, excessively; exceedingly, very" },
          { la: "nōn", en: "not" },
          { la: "numquam", en: "never" },
          { la: "nūper", en: "recently" },
          { la: "prō (+abl.)", en: "in front of, before, on behalf of, for the sake of, in return for, instead of, for, as (a preposition: it takes the ablative)" },
          { la: "sed", en: "but" },
          { la: "semper", en: "always" },
          { la: "sī", en: "if" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
