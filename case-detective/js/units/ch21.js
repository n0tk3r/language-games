/*!
 * Case Detective: the case files of Wheelock's chapter 21 (8th grade, Latin II), unit "21" (2.24).
 *
 * This file is DATA ONLY. It sets window.CD_UNITS["21"] and has no other effect. The game loads it when an
 * 8th grade casebook opens (js/courses.js lists it).
 *
 * Strings named say / right / wrong / why / prompt / translation / hook / en (of the word list) / title (of
 * the unit and of a word-list group), and the texts in whyNot, may contain the inline tags <b>, <i> and <u>
 * only. Everything else is plain text: file titles and blurbs, the method, recap items, option labels and subs,
 * a word's g and tag, a word-list note.
 *
 * Shape: the unit shape of js/units/ch18.js, with no jobs and no charts of its own (the Notebook's three charts of
 * this chapter are in js/charts-cd.js):
 *
 * CD_UNITS["21"] = {
 *   chapter: 21, grade: 8, title, bookTitle,     // bookTitle: Wheelock's own chapter title
 *   method:   [{ title, text }] x3,
 *   wordList: { intro, groups: [{ title, items: [{ la, note?, en }] }] },
 *   files: [
 *     c21-pass       1  the present passive: agor, audior, capior
 *     c21-impf       2  the imperfect passive: agēbar, audiēbar, capiēbar
 *     c21-fut        3  the future passive: agar, agēris; ageris beside agēris
 *     c21-inf        4  the present passive infinitive: agī, audīrī, capī
 *     c21-four       5  the four families side by side: -ētur, present or future?
 *     c21-when       6  the present system beside the perfect passive; the agent
 *     c21-words      7  the new nouns, causā after a genitive
 *     c21-deeds      8  the seven new verbs, asper, atque (ac), iterum
 *     c21-final      9  the chapter mixed; a synopsis in the passive
 *   ]
 * }
 * Files 1, 4, 6 and 9 name the Notebook chart c21-present-passive, file 2 c21-imperfect-passive, files 3 and 5
 * c21-future-passive (notebook: ...); files 7 and 8 name none.
 *
 * Words: chapters 1 to 21 of the vocabulary file only. Every lemma is a headword of that file letter for letter.
 * Every Latin card and every Latin word of a text is a real form of a word of chapters 1 to 21, macrons as the
 * book prints them. The passive of the present system: every conjugation now; faciō never (its passive is a later
 * chapter's).
 * A passive verb: pv(form, lemma, gloss), its lemma the active verb's headword, its gloss the English of that
 * form in that sentence ("is sent", "was being sent", "will be sent"). A perfect passive: ppv(...), one word of the
 * sentence ("missa est"). A passive infinitive: inf(form, lemma, "to be sent").
 * A chart question: chart(title, list, gap, { caption, tense, verb }), tense "prespass", "impfpass" or "futpass",
 * verb the id of the active verb in js/verbs.js.
 * Option keys. A Latin card's key is its form, or the words it shows (latin: true).
 * Word: { w, r, lemma, g, t?, after?, tag? } as in data.js. A preposition has r: null. Tags: "subject" (the subject
 * of a passive verb), "passive", "perfect passive", "infinitive", "describes X" (a describing word that agrees with
 * its noun X).
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* lemma (the headword of the vocabulary file) -> a short meaning; it never gives the job away. One English for
     one word in a sentence: where the sentence asks another meaning, its word gives its own g */
  var LEX = {
    /* chapter 21 */
    "casa": "cottage, house", "causa": "reason, cause", "fenestra": "window", "fīnis": "end, limit",
    "fīnēs": "territory", "gēns": "clan, nation", "mundus": "world", "nāvis": "ship", "salūs": "health, safety",
    "Trōia": "Troy", "vīcīnus": "neighbor", "vīcīna": "neighbor", "vulgus": "the common people",
    "asper": "rough, harsh",
    /* chapters 1 to 20, for these files */
    "vēritās": "truth",
    /* chapters 1 to 20 */
    "ager": "field", "amīcus": "friend", "amor": "love", "animus": "mind, spirit", "annus": "year", "bonus": "good",
    "Caesar": "Caesar", "carmen": "song, poem", "Cicerō": "Cicero", "cīvis": "citizen", "cīvitās": "state",
    "cōnsul": "consul", "cūra": "care", "discipulus": "student", "dōnum": "gift", "fīlia": "daughter",
    "fīlius": "son", "frāter": "brother", "hōra": "hour", "hostēs": "the enemy", "īra": "anger",
    "is": "this, that; he, she, it", "laus": "praise", "liber": "book", "lībertās": "liberty, freedom",
    "litterae": "a letter (a message)", "lūdus": "game", "magister": "teacher", "magnus": "big, great",
    "māter": "mother", "noster": "our", "pater": "father", "paucī": "few, a few", "pecūnia": "money",
    "philosophia": "philosophy", "poēta": "poet", "prīmus": "first", "puella": "girl", "puer": "boy",
    "rēgīna": "queen", "rēx": "king", "sapientia": "wisdom", "studium": "eagerness, zeal", "tempus": "time",
    "tyrannus": "tyrant", "ūnus": "one", "urbs": "city", "verbum": "word", "virtūs": "courage, virtue",
    "flūmen": "river", "genus": "kind", "hostis": "an enemy", "probitās": "honesty", "scientia": "knowledge",
    "clārus": "famous", "mortālis": "mortal", "porta": "gate, entrance", "meus": "my", "malus": "bad",
    "nauta": "sailor", "via": "road, way", "agricola": "farmer", "aqua": "water", "terra": "earth, land",
    "soror": "sister", "deus": "god", "nōmen": "name", "cōnsilium": "plan, advice", "pāx": "peace",
    "patria": "country, fatherland", "populus": "the people, a people", "vir": "man", "fēmina": "woman",
    "homō": "human being, man", "rosa": "rose", "fāma": "fame, reputation", "glōria": "fame, glory",
    "novus": "new, strange", "multus": "much, many", "parvus": "small", "tuus": "your (sg.)", "fortis": "brave",
    "omnis": "every", "mare": "sea", "remedium": "cure, remedy", "libellus": "little book", "nēmō": "no one",
    "senex": "old man", "uxor": "wife", "argūmentum": "proof", "auctor": "author", "beneficium": "kindness",
    "familia": "family", "Graecia": "Greece", "iūdex": "judge", "iūdicium": "judgment, decision", "scelus": "crime",
    "certus": "sure, certain", "gravis": "heavy", "immortālis": "immortal", "cārus": "dear", "medicus": "doctor",
    "Graecus": "Greek", "vērus": "true", "hic": "this", "coniūrātī": "conspirators", "cornū": "horn",
    "frūctus": "fruit", "genū": "knee", "manus": "hand", "metus": "fear", "mōns": "mountain", "senātus": "senate",
    "sēnsus": "feeling", "servitūs": "servitude", "spīritus": "spirit", "versus": "line of verse",
    "commūnis": "common, shared", "dexter": "right, right-hand", "sinister": "left, left-hand",
    "cōpia": "supply, abundance", "corpus": "body", "culpa": "blame, fault", "dulcis": "sweet", "Italia": "Italy",
    "nihil": "nothing", "fōrma": "shape, form, beauty", "pulcher": "beautiful", "longus": "long",
    "vīs": "force, power", "ego": "I", "caelum": "sky, heaven", "animal": "animal", "nūbēs": "cloud",
    "bellum": "war"
  };

  function ext(o, extra) { if (extra) { for (var k in extra) { o[k] = extra[k]; } } return o; }
  /** noun, adjective or pronoun */
  function n(form, role, lemma, extra) { return ext({ w: form, r: role, lemma: lemma, g: LEX[lemma] }, extra); }
  /** verb, with the meaning of this exact form */
  function v(form, lemma, gloss, extra) { return ext({ w: form, r: "verb", lemma: lemma, g: gloss }, extra); }
  /** a passive verb of the present system (chapter 18): its label says so */
  function pv(form, lemma, gloss) { return v(form, lemma, gloss, { tag: "passive" }); }
  /** (2.22) the perfect passive system: the participle and its form of sum as ONE word (laudātus est), its lemma the
      active verb's headword, its gloss the English of this form in this sentence ("was praised", "has been praised",
      "had been praised", "will have been praised") */
  function ppv(form, lemma, gloss) { return v(form, lemma, gloss, { tag: "perfect passive" }); }
  /** (2.24) a passive infinitive ("to be sent"), its lemma the active verb's headword */
  function inf(form, lemma, gloss) { return v(form, lemma, gloss, { tag: "infinitive" }); }
  /** (2.22) the participle alone, where it is asked (the agreement gaps): its gloss the participle's English ("praised");
      the form of sum beside it is its own word, v("est", "sum", "was") */
  function pt(form, lemma, gloss) { return v(form, lemma, gloss, { tag: "participle" }); }
  /** a little word with no job of its own: a preposition, nōn */
  function x(form, lemma, gloss) { return { w: form, r: null, lemma: lemma, g: gloss }; }
  function AB(form) { return x(form, "ā / ab", "from, away from; by"); }
  function CUM(form) { return x(form || "cum", "cum", "with"); }
  function EX(form) { return x(form, "ex", "out of, from"); }   /* the vocabulary file's "ex (or) ē": lemma "ex", as js/units/ch20.js */
  function DE(form) { return x(form, "dē", "down from, from; about"); }
  function AD(form) { return x(form || "ad", "ad", "to, toward"); }
  function NON() { return x("nōn", "nōn", "not"); }
  /** the subject of a passive verb: it gets the action, so its label does not say “who does it” */
  function S(word) { word.tag = "subject"; return word; }
  /** an adjective: its label names the noun it goes with */
  function A(word, noun) { word.tag = "describes " + noun; return word; }
  /** mark the highlighted target word */
  function T(word) { word.t = true; return word; }
  /** punctuation printed right after the word */
  function P(word, punct) { word.after = punct; return word; }

  /* (2.21) the small functions of js/units/ch17.js that these files use */
  /** a pronoun's form with the English of this form */
  function pr(form, role, lemma, gloss, extra) { return ext({ w: form, r: role, lemma: lemma, g: gloss }, extra); }
  function cap(s, capital) { return capital ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  function HODIE(capital) { return x(cap("hodiē", capital), "hodiē", "today"); }
  function SAEPE(capital) { return x(cap("saepe", capital), "saepe", "often"); }
  function BENE(capital) { return x(cap("bene", capital), "bene", "well"); }
  function IN(capital) { return x(cap("in", capital), "in", "in, on"); }
  /* the time words of these files: heri (chapter 5), crās (chapter 5), iam (chapter 19: “already” here) */
  function HERI(capital) { return x(cap("heri", capital), "heri", "yesterday"); }
  function CRAS(capital) { return x(cap("crās", capital), "crās", "tomorrow"); }
  function IAM(capital, gloss) { return x(cap("iam", capital), "iam", gloss || "already"); }
  function forms(list) { return list.map(function (f) { return { k: f, label: f, latin: true }; }); }
  /** English cards ("What does ... mean?"): [key, label] each, as js/units/ch12.js */
  function meanings(list) { return list.map(function (p) { return { k: p[0], label: p[1] }; }); }
  var GAP_PROMPT = " Which form fills the gap?";
  /* (2.21) a chart of one verb in one tense, one row empty, as js/units/ch12.js makes it; extra: its caption (the
     title as plain text), its tense ("prespass", "impfpass", "futpass" in this unit) and the active verb's id in
     js/verbs.js */
  var WHO = { "1s": "I", "2s": "you (sg.)", "3s": "he / she / it", "1p": "we", "2p": "you (pl.)", "3p": "they" };
  var ROW = { "1s": "1st person singular", "2s": "2nd person singular", "3s": "3rd person singular", "1p": "1st person plural", "2p": "2nd person plural", "3p": "3rd person plural" };
  function chart(title, list, gap, extra) {
    return ext({ title: title, rows: ["1s", "2s", "3s", "1p", "2p", "3p"].map(function (p, i) {
      var r = { p: p, who: WHO[p], label: ROW[p], form: list[i] };
      if (p === gap) { r.gap = true; }
      return r;
    }) }, extra);
  }

  /* a synopsis, as js/units/ch12.js makes it (2.15), of a passive here (2.24): one person of one verb through the six
     tenses in the book's order, one row empty; list: the six forms in that order */
  var SYN = ["pres", "fut", "impf", "perf", "futp", "plup"];
  var TENSE_LOW = { pres: "present", impf: "imperfect", fut: "future", perf: "perfect", plup: "pluperfect", futp: "future perfect" };
  function synopsis(title, person, list, gap, extra) {
    return ext({ title: title, synopsis: person, rows: SYN.map(function (k, i) {
      var r = { p: k, who: TENSE_LOW[k], label: TENSE_LOW[k] + " tense", form: list[i] };
      if (k === gap) { r.gap = true; }
      return r;
    }) }, extra);
  }

  /* ------------------------------------------------------------------ files */
  var FILES = [
    /* ============================ FILE 1 ============================ */
    {
      id: "c21-pass", n: 1, title: "Is Sent, Is Heard: mittitur", notebook: "c21-present-passive",
      blurb: "Mittit: sends. Mittitur: is sent.",
      briefing: [
        { mood: "wave",
          say: "You know the <b>passive</b> endings: <i>-r, -ris, -tur, -mur, -minī, -ntur</i>. Now <i>agō</i>, <i>audiō</i> and <i>capiō</i> take them too." },
        { mood: "point",
          say: "Only the letter before the ending is new: <i>agitur</i> has a short <i>-i-</i>, <i>audītur</i> a long one. <i>Capitur</i> goes like <i>agitur</i>." },
        { mood: "think", show: "recap",
          say: "Mind “you (sg.)”: <i>agis</i> becomes <i>ageris</i>. And “they”: <i>aguntur</i>, but <i>audiuntur</i>; a verb like <i>capiō</i> has <i>-iu-</i> too." },
        { mood: "point", point: "notebook", chart: "c21-present-passive",
          say: "The three verbs stand side by side in your <b>Notebook</b>." },
        { mood: "search",
          say: "Let’s see who receives the action, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "agor, audior “I am driven, heard”" },
          { k: "verb", text: "ageris, audīris “you (sg.) are …”" },
          { k: "verb", text: "agitur, audītur “he / she / it is …”" },
          { k: "verb", text: "aguntur, audiuntur “they are …”" }
        ]
      },
      questions: [
        { id: "c21-pass-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The book <u>is being written</u> by the poet.”" + GAP_PROMPT,
          words: [S(n("Liber", "nom", "liber")), AB("ā"), n("poētā", "agent", "poēta"), T(P(pv("scrībitur", "scrībō", "is being written"), "."))],
          translation: "The book <b>is being written</b> by the poet.",
          options: forms(["scrībitur", "scrībit", "scrībuntur", "scrībēbātur"]), answer: "scrībitur",
          whyNot: {
            "scrībit": "<i>Scrībit</i> ends in <b>-t</b>: the active, “he / she / it writes”. A book writes nothing.",
            "scrībuntur": "<i>Scrībuntur</i> ends in <b>-ntur</b>: “they are written”. Here there is one book.",
            "scrībēbātur": "<i>Scrībēbātur</i> has the tense sign <i>-ēbā-</i>: the imperfect, “was being written”."
          },
          clues: [
            { say: "The book receives the action: a passive ending, not <b>-t</b>.", eliminates: "scrībit" },
            { say: "“Is being”, not “was being”: no tense sign <i>-ēbā-</i>.", eliminates: "scrībēbātur" }
          ],
          why: "The endings are the ones you know. In the present, the third conjugation has a short <i>-i-</i> before <b>-tur</b>: <b>scrībitur</b>, “is written, is being written”." },
        { id: "c21-pass-2", type: "choice", shuffle: true,
          prompt: "Which form means “I am being sent”?",
          options: forms(["mittor", "mittō", "mittitur", "mittēbar"]), answer: "mittor",
          whyNot: {
            "mittō": "<i>Mittō</i> ends in <b>-ō</b>: the active, “I send”. Here somebody sends me.",
            "mittitur": "<i>Mittitur</i> ends in <b>-tur</b>: “he / she / it is sent”. The English says “I”.",
            "mittēbar": "<i>Mittēbar</i> has the tense sign <i>-ēba-</i>: the imperfect, “I was being sent”."
          },
          clues: [
            { say: "The English says “I”: not an ending for “he / she / it”.", eliminates: "mittitur" },
            { say: "“Am being”, not “was being”: no tense sign <i>-ēba-</i>.", eliminates: "mittēbar" }
          ],
          why: "In the present passive, “I” is the active form and an <b>-r</b>: <i>mittō</i>, “I send”; <b>mittor</b>, “I am sent, I am being sent”." },
        { id: "c21-pass-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The truth <u>is known</u> by everyone.”" + GAP_PROMPT,
          words: [S(n("Vēritās", "nom", "vēritās")), AB("ab"), n("omnibus", "agent", "omnis", { g: "everyone" }), T(P(pv("scītur", "sciō", "is known"), "."))],
          translation: "The truth <b>is known</b> by everyone.",
          options: forms(["scītur", "scit", "sciuntur", "sciēbātur"]), answer: "scītur",
          whyNot: {
            "scit": "<i>Scit</i> ends in <b>-t</b>: the active, “he / she / it knows”. Here everyone knows the truth.",
            "sciuntur": "<i>Sciuntur</i> ends in <b>-ntur</b>: “they are known”. The truth is one thing.",
            "sciēbātur": "<i>Sciēbātur</i> has the tense sign <i>-iēbā-</i>: the imperfect, “used to be known”."
          },
          clues: [
            { say: "The truth does not know: it is known. Not the active <b>-t</b>.", eliminates: "scit" },
            { say: "The truth is one thing: not an ending for “they”.", eliminates: "sciuntur" }
          ],
          why: "<i>Sciō, scīre</i> is of the fourth conjugation: before <b>-tur</b> its <i>-ī-</i> is long again: active <i>scit</i>, passive <b>scītur</b>, “is known”." },
        { id: "c21-pass-4", type: "choice", shuffle: true,
          prompt: "Which form fills the empty row of this chart of <i>dūcō, dūcere</i>, “lead”?",
          chart: chart("The <b>present passive</b> of <i>dūcō</i>", ["dūcor", "dūceris", "dūcitur", "dūcimur", "dūciminī", "dūcuntur"], "2s",
            { caption: "The present passive of dūcō", tense: "prespass", verb: "ch08-duco" }),
          options: forms(["dūceris", "dūcis", "dūcēbāris", "dūcitis"]), answer: "dūceris",
          whyNot: {
            "dūcis": "<i>Dūcis</i> ends in <b>-s</b>: the active, “you (sg.) lead”. Every row of this chart is passive.",
            "dūcēbāris": "<i>Dūcēbāris</i> has the tense sign <i>-ēbā-</i>: the imperfect. This chart is the present.",
            "dūcitis": "<i>Dūcitis</i> ends in <b>-tis</b>: the active, “you (pl.) lead”. This row is one person’s."
          },
          clues: [
            { say: "No other row has the tense sign <i>-ēbā-</i>: the chart is the present.", eliminates: "dūcēbāris" },
            { say: "The row says “you (sg.)”: not an ending for “you (pl.)”.", eliminates: "dūcitis" }
          ],
          why: "In the present, the third conjugation has a short <i>-e-</i> before <b>-ris</b>: active <i>dūcis</i>, passive <b>dūceris</b>, “you (sg.) are led”, as <i>ageris</i>." },
        { id: "c21-pass-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The roses <u>are thrown</u> by the girls.”" + GAP_PROMPT,
          words: [S(n("Rosae", "nom", "rosa")), AB("ā"), n("puellīs", "agent", "puella"), T(P(pv("iaciuntur", "iaciō", "are thrown"), "."))],
          translation: "The roses <b>are thrown</b> by the girls.",
          options: forms(["iaciuntur", "iaciunt", "iacitur", "iaciēbantur"]), answer: "iaciuntur",
          whyNot: {
            "iaciunt": "<i>Iaciunt</i> ends in <b>-nt</b>: the active, “they throw”. The roses are thrown.",
            "iacitur": "<i>Iacitur</i> ends in <b>-tur</b>: “he / she / it is thrown”. The roses are several.",
            "iaciēbantur": "<i>Iaciēbantur</i> has the tense sign <i>-iēba-</i>: the imperfect, “were being thrown”."
          },
          clues: [
            { say: "The roses are several: not an ending for “he / she / it”.", eliminates: "iacitur" },
            { say: "The girls throw, the roses do not: not the active <b>-nt</b>.", eliminates: "iaciunt" }
          ],
          why: "A verb like <i>capiō</i> keeps its <i>-i-</i> in “they”: <i>iaciunt</i>, <b>iaciuntur</b>, “are thrown”. <i>Agō</i> has no <i>-i-</i> there: <i>aguntur</i>." },
        { id: "c21-pass-6", type: "choice", shuffle: true,
          prompt: "The rogue hears: “You (sg.) are being caught!” Which form of <i>capiō</i> is it?",
          options: forms(["caperis", "capis", "capitur", "capiēbāris"]), answer: "caperis",
          whyNot: {
            "capis": "<i>Capis</i> ends in <b>-s</b>: the active, “you (sg.) catch”. The rogue catches nobody.",
            "capitur": "<i>Capitur</i> ends in <b>-tur</b>: “he / she / it is caught”. The English says “you (sg.)”.",
            "capiēbāris": "<i>Capiēbāris</i> has the tense sign <i>-iēbā-</i>: the imperfect, “you (sg.) were being caught”."
          },
          clues: [
            { say: "“Are being”, not “were being”: no tense sign <i>-iēbā-</i>.", eliminates: "capiēbāris" },
            { say: "The rogue receives the action: not the active <b>-s</b>.", eliminates: "capis" }
          ],
          why: "Verbs like <i>capiō</i> change here as the third conjugation does: active <i>capis</i>, passive <b>caperis</b>, with a short <i>-e-</i> before <b>-ris</b>." },
        { id: "c21-pass-7", type: "choice", shuffle: true, gap: true,
          prompt: "“You (sg.) <u>are found</u> by your friends.”" + GAP_PROMPT,
          words: [AB("Ab"), n("amīcīs", "agent", "amīcus"), A(n("tuīs", "agent", "tuus"), "amīcīs"), T(P(pv("invenīris", "inveniō", "you (sg.) are found"), "."))],
          translation: "You (sg.) <b>are found</b> by your friends.",
          options: forms(["invenīris", "invenīs", "invenītur", "inveniēbāris"]), answer: "invenīris",
          whyNot: {
            "invenīs": "<i>Invenīs</i> ends in <b>-s</b>: the active, “you (sg.) find”. Here your friends find you.",
            "invenītur": "<i>Invenītur</i> ends in <b>-tur</b>: “he / she / it is found”. The English says “you (sg.)”.",
            "inveniēbāris": "<i>Inveniēbāris</i> has the tense sign <i>-iēbā-</i>: the imperfect, “you (sg.) were being found”."
          },
          clues: [
            { say: "The English says “you (sg.)”: not an ending for “he / she / it”.", eliminates: "invenītur" },
            { say: "“Are found”, not “were being found”: no tense sign <i>-iēbā-</i>.", eliminates: "inveniēbāris" }
          ],
          why: "In the present, the fourth conjugation keeps its long <i>-ī-</i> in “you (sg.)”: active <i>invenīs</i>, passive <b>invenīris</b>. No <i>-e-</i> here: that is <i>ageris</i>." },
        { id: "c21-pass-8", type: "choice", shuffle: true,
          prompt: "Which form means “we are being left behind”?",
          options: forms(["relinquimur", "relinquimus", "relinquuntur", "relinquēbāmur"]), answer: "relinquimur",
          whyNot: {
            "relinquimus": "<i>Relinquimus</i> ends in <b>-mus</b>: the active, “we leave behind”. Here somebody leaves us.",
            "relinquuntur": "<i>Relinquuntur</i> ends in <b>-ntur</b>: “they are left behind”. The English says “we”.",
            "relinquēbāmur": "<i>Relinquēbāmur</i> has the tense sign <i>-ēbā-</i>: the imperfect, “we were being left behind”."
          },
          clues: [
            { say: "We do not leave anyone: we receive the action. Not <b>-mus</b>.", eliminates: "relinquimus" },
            { say: "The English says “we”: not an ending for “they”.", eliminates: "relinquuntur" }
          ],
          why: "“We” in the passive is <b>-mur</b>. In the present, the third conjugation has a short <i>-i-</i> before it: <b>relinquimur</b>, beside the active <i>relinquimus</i>." },
        { id: "c21-pass-9", type: "choice", shuffle: true,
          prompt: "“We call and <u>are heard</u>.” Which form of <i>audiō</i> is “we are heard”?",
          options: forms(["audīmur", "audīmus", "audīminī", "audiēbāmur"]), answer: "audīmur",
          whyNot: {
            "audīmus": "<i>Audīmus</i> ends in <b>-mus</b>: the active, “we hear”. Here others hear us.",
            "audīminī": "<i>Audīminī</i> ends in <b>-minī</b>: “you (pl.) are heard”. The English says “we”.",
            "audiēbāmur": "<i>Audiēbāmur</i> has the tense sign <i>-iēbā-</i>: the imperfect, “we were being heard”."
          },
          clues: [
            { say: "“Are heard”, not “were being heard”: no tense sign <i>-iēbā-</i>.", eliminates: "audiēbāmur" },
            { say: "Others hear us: the passive, not the active <b>-mus</b>.", eliminates: "audīmus" }
          ],
          why: "In the present, the fourth conjugation keeps its long <i>-ī-</i> before <b>-mur</b>: <b>audīmur</b>, “we are heard”. The active is <i>audīmus</i>, “we hear”." },
        { id: "c21-pass-10", type: "choice", shuffle: true,
          prompt: "Which form fills the empty row of this chart of <i>sentiō, sentīre</i>, “feel”?",
          chart: chart("The <b>present passive</b> of <i>sentiō</i>", ["sentior", "sentīris", "sentītur", "sentīmur", "sentīminī", "sentiuntur"], "3p",
            { caption: "The present passive of sentiō", tense: "prespass", verb: "ch11-sentio" }),
          options: forms(["sentiuntur", "sentiunt", "sentiēbantur", "sentītis"]), answer: "sentiuntur",
          whyNot: {
            "sentiunt": "<i>Sentiunt</i> ends in <b>-nt</b>: the active, “they feel”. Every row of this chart is passive.",
            "sentiēbantur": "<i>Sentiēbantur</i> has the tense sign <i>-iēba-</i>: the imperfect. This chart is the present.",
            "sentītis": "<i>Sentītis</i> ends in <b>-tis</b>: the active, “you (pl.) feel”. This row says “they”."
          },
          clues: [
            { say: "The row says “they”: not an ending for “you (pl.)”.", eliminates: "sentītis" },
            { say: "The other rows end in <b>-r</b>, <b>-ris</b>, <b>-tur</b>: the passive, not <b>-nt</b>.", eliminates: "sentiunt" }
          ],
          why: "In the present, the fourth conjugation has <i>-iu-</i> in “they”: active <i>sentiunt</i>, passive <b>sentiuntur</b>, “they are felt”, as <i>audiuntur</i>." },
        { id: "c21-pass-11", type: "choice", shuffle: true, gap: true,
          prompt: "“I <u>am being thrown out</u> of the cottage!”" + GAP_PROMPT,
          words: [EX("Ex"), n("casā", "from", "casa"), T(P(pv("ēicior", "ēiciō", "I am being thrown out"), "!"))],
          translation: "I <b>am being thrown out</b> of the cottage!",
          options: forms(["ēicior", "ēiciō", "ēicitur", "ēiciēbar"]), answer: "ēicior",
          whyNot: {
            "ēiciō": "<i>Ēiciō</i> ends in <b>-ō</b>: the active, “I throw out”. Here somebody throws me out.",
            "ēicitur": "<i>Ēicitur</i> ends in <b>-tur</b>: “he / she / it is thrown out”. The English says “I”.",
            "ēiciēbar": "<i>Ēiciēbar</i> has the tense sign <i>-iēba-</i>: the imperfect, “I was being thrown out”."
          },
          clues: [
            { say: "“Am being”, not “was being”: no tense sign <i>-iēba-</i>.", eliminates: "ēiciēbar" },
            { say: "I receive the action: a passive ending, not <b>-ō</b>.", eliminates: "ēiciō" }
          ],
          why: "“I” is the active and an <b>-r</b>, here too: <i>ēiciō</i>, “I throw out”; <b>ēicior</b>, “I am thrown out”, as <i>capior</i>." },
        { id: "c21-pass-12", type: "choice", shuffle: true,
          prompt: "Which sentence says “The book is being snatched by the conspirators”?",
          options: forms(["Liber ā coniūrātīs rapitur.", "Liber ā coniūrātīs rapiēbātur.", "Librī ā coniūrātīs rapiuntur.", "Liber coniūrātōs rapit."]), answer: "Liber ā coniūrātīs rapitur.",
          whyNot: {
            "Liber ā coniūrātīs rapiēbātur.": "<i>Rapiēbātur</i> has the tense sign <i>-iēbā-</i>: “was being snatched”. This happens now.",
            "Librī ā coniūrātīs rapiuntur.": "<i>Librī rapiuntur</i>: “the books are being snatched”. The English says one book.",
            "Liber coniūrātōs rapit.": "<i>Rapit</i> is active: “The book snatches the conspirators.” The wrong way round."
          },
          clues: [
            { say: "One book, not several.", eliminates: "Librī ā coniūrātīs rapiuntur." },
            { say: "The book does nothing here: its verb is passive.", eliminates: "Liber coniūrātōs rapit." }
          ],
          why: "<i>Rapiō</i> goes like <i>capiō</i>: active <i>rapit</i>, “snatches”; passive <b>rapitur</b>, “is snatched, is being snatched”. The doers stand after <i>ā</i>." },
        { id: "c21-pass-13", type: "choice", shuffle: true,
          prompt: "Which sentence says that the father loves his daughters?",
          options: forms(["Fīliae ā patre dīliguntur.", "Fīliae patrem dīligunt.", "Pater ā fīliābus dīligitur.", "Fīlia patrem dīligit."]), answer: "Fīliae ā patre dīliguntur.",
          whyNot: {
            "Fīliae patrem dīligunt.": "The verb is active: “The daughters love their father.” Here the father does the loving.",
            "Pater ā fīliābus dīligitur.": "“The father is loved by his daughters”: here the father receives the love.",
            "Fīlia patrem dīligit.": "“The daughter loves her father”: one daughter, and she does the loving."
          },
          clues: [
            { say: "The daughters are several: not <i>fīlia</i>.", eliminates: "Fīlia patrem dīligit." },
            { say: "Who receives the love here? Not the father.", eliminates: "Pater ā fīliābus dīligitur." }
          ],
          why: "<b>Fīliae ā patre dīliguntur</b>: “The daughters are loved by their father.” The one who does it stands after <i>ā</i>; those who receive it are the subject." },
        { id: "c21-pass-14", type: "choice", shuffle: true, gap: true,
          prompt: "“Many books <u>are being read</u> in Greece.”" + GAP_PROMPT,
          words: [A(n("Multī", "nom", "multus"), "librī"), S(n("librī", "nom", "liber")), IN(), n("Graeciā", "abl", "Graecia", { tag: "after in" }), T(P(pv("leguntur", "legō", "are being read"), "."))],
          translation: "Many books <b>are being read</b> in Greece.",
          options: forms(["leguntur", "legunt", "legitur", "legēbantur"]), answer: "leguntur",
          whyNot: {
            "legunt": "<i>Legunt</i> ends in <b>-nt</b>: the active, “they read”. Books do not read.",
            "legitur": "<i>Legitur</i> ends in <b>-tur</b>: “he / she / it is read”. The books are many.",
            "legēbantur": "<i>Legēbantur</i> has the tense sign <i>-ēba-</i>: the imperfect, “were being read”."
          },
          clues: [
            { say: "The books are many: not an ending for “he / she / it”.", eliminates: "legitur" },
            { say: "“Are being”, not “were being”: no tense sign <i>-ēba-</i>.", eliminates: "legēbantur" }
          ],
          why: "In the present, the third conjugation has <i>-u-</i> in “they”, with no <i>-i-</i> before it: active <i>legunt</i>, passive <b>leguntur</b>, “are read, are being read”." },
        { id: "c21-pass-15", type: "choice", shuffle: true,
          prompt: "<i>Capiunt</i>, “they take”: which form is the <b>passive</b> of the same person and tense?",
          options: forms(["capiuntur", "capientur", "capiēbantur", "capiminī"]), answer: "capiuntur",
          whyNot: {
            "capientur": "<i>Capientur</i> has <i>-ie-</i>: the future, “they will be taken”. <i>Capiunt</i> is now.",
            "capiēbantur": "<i>Capiēbantur</i> has the tense sign <i>-iēba-</i>: the imperfect, “they were being taken”.",
            "capiminī": "<i>Capiminī</i> ends in <b>-minī</b>: “you (pl.) are being taken”. <i>Capiunt</i> is “they”."
          },
          clues: [
            { say: "Keep the person: “they”, not “you (pl.)”.", eliminates: "capiminī" },
            { say: "Keep the tense: now, so no tense sign <i>-iēba-</i>.", eliminates: "capiēbantur" }
          ],
          why: "Keep the person and the tense, and change the ending: <b>-nt</b> becomes <b>-ntur</b>. <i>Capiunt</i>, “they take”; <b>capiuntur</b>, “they are taken”." }
      ]
    },
    /* ============================ FILE 2 ============================ */
    {
      id: "c21-impf", n: 2, title: "Was Being Sent: mittēbātur", notebook: "c21-imperfect-passive",
      blurb: "Mittēbat: was sending. Mittēbātur: was being sent.",
      briefing: [
        { mood: "wave",
          say: "The imperfect <b>passive</b> has no surprise: the tense sign you know, then a passive ending. <i>Agēbat</i>, “was driving”; <i>agēbātur</i>, “was being driven”." },
        { mood: "point",
          say: "The third conjugation has <i>-ēba-</i>: <i>agēbātur</i>. The fourth, and verbs like <i>capiō</i>, have <i>-iēba-</i>: <i>audiēbātur</i>, <i>capiēbātur</i>." },
        { mood: "think", show: "recap",
          say: "In English: “was being driven” or “used to be driven”. A plain “was driven” is the perfect’s." },
        { mood: "point", point: "notebook", chart: "c21-imperfect-passive",
          say: "The chart is in your <b>Notebook</b>." },
        { mood: "search",
          say: "Let’s see what was going on, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "agēbar “I was being driven”" },
          { k: "verb", text: "agēbāris “you (sg.) were being driven”" },
          { k: "verb", text: "agēbātur “he / she / it was being …”" },
          { k: "verb", text: "agēbantur “they were being driven”" }
        ]
      },
      questions: [
        { id: "c21-impf-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The truth <u>was being neglected</u> by many.”" + GAP_PROMPT,
          words: [S(n("Vēritās", "nom", "vēritās")), AB("ā"), n("multīs", "agent", "multus", { g: "many people" }), T(P(pv("neglegēbātur", "neglegō", "was being neglected"), "."))],
          translation: "The truth <b>was being neglected</b> by many.",
          options: forms(["neglegēbātur", "neglegēbat", "neglegēbantur", "neglegitur"]), answer: "neglegēbātur",
          whyNot: {
            "neglegēbat": "<i>Neglegēbat</i> ends in <b>-t</b>: the active, “was neglecting”. The truth neglects nobody.",
            "neglegēbantur": "<i>Neglegēbantur</i> ends in <b>-ntur</b>: “they were being neglected”. The truth is one thing.",
            "neglegitur": "<i>Neglegitur</i> has no tense sign <i>-ēbā-</i>: the present, “is neglected”."
          },
          clues: [
            { say: "“Was being”, not “is being”: look for the tense sign <i>-ēbā-</i>.", eliminates: "neglegitur" },
            { say: "Many people do it; the truth receives it: a passive ending.", eliminates: "neglegēbat" }
          ],
          why: "The tense sign <i>-ēbā-</i>, then <b>-tur</b>: <b>neglegēbātur</b>, “was being neglected”. The active <i>neglegēbat</i> has the same sign, but ends in <b>-t</b>." },
        { id: "c21-impf-2", type: "choice", shuffle: true,
          prompt: "Which form means “I was being led”?",
          options: forms(["dūcēbar", "dūcēbam", "dūcor", "dūcēbāris"]), answer: "dūcēbar",
          whyNot: {
            "dūcēbam": "<i>Dūcēbam</i> ends in <b>-m</b>: the active, “I was leading”. Here somebody leads me.",
            "dūcor": "<i>Dūcor</i> has no tense sign <i>-ēba-</i>: the present, “I am being led”.",
            "dūcēbāris": "<i>Dūcēbāris</i> ends in <b>-ris</b>: “you (sg.) were being led”. The English says “I”."
          },
          clues: [
            { say: "The English says “I”: not an ending for “you (sg.)”.", eliminates: "dūcēbāris" },
            { say: "“Was being led”: somebody else leads. Not the active <b>-m</b>.", eliminates: "dūcēbam" }
          ],
          why: "In the imperfect, “I” is <b>-m</b> in the active and <b>-r</b> in the passive: <i>dūcēbam</i>, “I was leading”; <b>dūcēbar</b>, “I was being led”." },
        { id: "c21-impf-3", type: "choice", shuffle: true, gap: true,
          prompt: "“A beautiful rose <u>used to be found</u> there.”" + GAP_PROMPT,
          words: [S(n("Rosa", "nom", "rosa")), A(n("pulchra", "nom", "pulcher"), "Rosa"), x("ibi", "ibi", "there"), T(P(pv("inveniēbātur", "inveniō", "used to be found"), "."))],
          translation: "A beautiful rose <b>used to be found</b> there.",
          options: forms(["inveniēbātur", "inveniēbat", "invenītur", "inveniēbantur"]), answer: "inveniēbātur",
          whyNot: {
            "inveniēbat": "<i>Inveniēbat</i> ends in <b>-t</b>: the active, “used to find”. A rose finds nothing.",
            "invenītur": "<i>Invenītur</i> has no tense sign <i>-iēbā-</i>: the present, “is found”.",
            "inveniēbantur": "<i>Inveniēbantur</i> ends in <b>-ntur</b>: “they used to be found”. Here there is one rose."
          },
          clues: [
            { say: "There is one rose: not an ending for “they”.", eliminates: "inveniēbantur" },
            { say: "“Used to be”: the past, with the tense sign <i>-iēbā-</i>.", eliminates: "invenītur" }
          ],
          why: "The fourth conjugation has <i>-iēbā-</i>: <b>inveniēbātur</b>, “was being found” or “used to be found”. Both are the imperfect." },
        { id: "c21-impf-4", type: "choice", shuffle: true,
          prompt: "Which form fills the empty row of this chart of <i>relinquō, relinquere</i>, “leave”?",
          chart: chart("The <b>imperfect passive</b> of <i>relinquō</i>", ["relinquēbar", "relinquēbāris", "relinquēbātur", "relinquēbāmur", "relinquēbāminī", "relinquēbantur"], "1p",
            { caption: "The imperfect passive of relinquō", tense: "impfpass", verb: "ch21-relinquo" }),
          options: forms(["relinquēbāmur", "relinquēbāmus", "relinquimur", "relinquēbātis"]), answer: "relinquēbāmur",
          whyNot: {
            "relinquēbāmus": "<i>Relinquēbāmus</i> ends in <b>-mus</b>: the active. Every row of this chart is passive.",
            "relinquimur": "<i>Relinquimur</i> has no tense sign <i>-ēbā-</i>: the present. This chart is the imperfect.",
            "relinquēbātis": "<i>Relinquēbātis</i> ends in <b>-tis</b>: the active, “you (pl.) were leaving behind”."
          },
          clues: [
            { say: "Every other row has the tense sign <i>-ēba-</i> or <i>-ēbā-</i>.", eliminates: "relinquimur" },
            { say: "The row says “we”: not an ending for “you (pl.)”.", eliminates: "relinquēbātis" }
          ],
          why: "“We” is <b>-mus</b> in the active, <b>-mur</b> in the passive: <i>relinquēbāmus</i>, <b>relinquēbāmur</b>, “we were being left behind”." },
        { id: "c21-impf-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The gifts <u>were being snatched</u> by the boys.”" + GAP_PROMPT,
          words: [S(n("Dōna", "nom", "dōnum")), AB("ā"), n("puerīs", "agent", "puer"), T(P(pv("rapiēbantur", "rapiō", "were being snatched"), "."))],
          translation: "The gifts <b>were being snatched</b> by the boys.",
          options: forms(["rapiēbantur", "rapiēbant", "rapiuntur", "rapiēbātur"]), answer: "rapiēbantur",
          whyNot: {
            "rapiēbant": "<i>Rapiēbant</i> ends in <b>-nt</b>: “they were snatching the gifts”. The English says “were being snatched”.",
            "rapiuntur": "<i>Rapiuntur</i> has no tense sign <i>-iēba-</i>: the present, “are being snatched”.",
            "rapiēbātur": "<i>Rapiēbātur</i> ends in <b>-tur</b>: “it was being snatched”. <i>Dōna</i> is plural, “gifts”."
          },
          clues: [
            { say: "<i>Dōna</i> is the plural of <i>dōnum</i>: the verb says “they”.", eliminates: "rapiēbātur" },
            { say: "“Were being”, not “are being”: look for <i>-iēba-</i>.", eliminates: "rapiuntur" }
          ],
          why: "<i>Rapiō</i> goes like <i>capiō</i>: <i>-iēba-</i> and <b>-ntur</b>: <b>rapiēbantur</b>, “were being snatched”. A neuter plural in <i>-a</i> takes a plural verb." },
        { id: "c21-impf-6", type: "choice", shuffle: true,
          prompt: "Which form means “you (sg.) were being loved”?",
          options: forms(["dīligēbāris", "dīligēbās", "dīligeris", "dīligēbātur"]), answer: "dīligēbāris",
          whyNot: {
            "dīligēbās": "<i>Dīligēbās</i> ends in a lone <b>-s</b>: the active, “you (sg.) used to love”. Here others love you.",
            "dīligeris": "<i>Dīligeris</i> has no tense sign <i>-ēbā-</i>: the present, “you (sg.) are being loved”.",
            "dīligēbātur": "<i>Dīligēbātur</i> ends in <b>-tur</b>: “he / she / it was being loved”."
          },
          clues: [
            { say: "“Were being”, not “are being”: look for <i>-ēbā-</i>.", eliminates: "dīligeris" },
            { say: "The English says “you (sg.)”, not “he”, “she” or “it”.", eliminates: "dīligēbātur" }
          ],
          why: "Here “you (sg.)” in the passive is <b>-ris</b>: active <i>dīligēbās</i>, passive <b>dīligēbāris</b>, with the same <i>-ēbā-</i>." },
        { id: "c21-impf-7", type: "choice", shuffle: true, gap: true,
          prompt: "“I <u>was being heard</u> by my sister.”" + GAP_PROMPT,
          words: [AB("Ā"), n("sorōre", "agent", "soror"), A(n("meā", "agent", "meus"), "sorōre"), T(P(pv("audiēbar", "audiō", "I was being heard"), "."))],
          translation: "I <b>was being heard</b> by my sister.",
          options: forms(["audiēbar", "audiēbam", "audior", "audiēbātur"]), answer: "audiēbar",
          whyNot: {
            "audiēbam": "<i>Audiēbam</i> ends in <b>-m</b>: the active, “I was hearing”. Here my sister hears me.",
            "audior": "<i>Audior</i> has no tense sign <i>-iēba-</i>: the present, “I am being heard”.",
            "audiēbātur": "<i>Audiēbātur</i> ends in <b>-tur</b>: “he / she / it was being heard”. The English says “I”."
          },
          clues: [
            { say: "“Was being”, not “am being”: look for <i>-iēba-</i>.", eliminates: "audior" },
            { say: "The English says “I”: not an ending for “he / she / it”.", eliminates: "audiēbātur" }
          ],
          why: "<i>-iēba-</i>, then <b>-r</b> for “I”: <b>audiēbar</b>, “I was being heard”. My sister does it, so she stands after <i>ā</i>." },
        { id: "c21-impf-8", type: "choice", shuffle: true, gap: true,
          prompt: "“Roses <u>used to be sent</u> to the queen.”" + GAP_PROMPT,
          words: [S(n("Rosae", "nom", "rosa")), AD(), n("rēgīnam", "acc", "rēgīna", { tag: "after ad" }), T(P(pv("mittēbantur", "mittō", "used to be sent"), "."))],
          translation: "Roses <b>used to be sent</b> to the queen.",
          options: forms(["mittēbantur", "mittēbant", "mittuntur", "mittēbātur"]), answer: "mittēbantur",
          whyNot: {
            "mittēbant": "<i>Mittēbant</i> ends in <b>-nt</b>: the active, “they used to send”. Roses send nothing.",
            "mittuntur": "<i>Mittuntur</i> has no tense sign <i>-ēba-</i>: the present, “are sent”.",
            "mittēbātur": "<i>Mittēbātur</i> ends in <b>-tur</b>: “he / she / it used to be sent”. The roses are several."
          },
          clues: [
            { say: "The roses are several: not an ending for “he / she / it”.", eliminates: "mittēbātur" },
            { say: "The roses receive the action: not the active <b>-nt</b>.", eliminates: "mittēbant" }
          ],
          why: "“Used to be sent” is the imperfect: <i>-ēba-</i> and <b>-ntur</b>, <b>mittēbantur</b>. It went on for some time, or again and again." },
        { id: "c21-impf-9", type: "choice", shuffle: true,
          prompt: "Which form fills the empty row of this chart of <i>sentiō, sentīre</i>, “feel”?",
          chart: chart("The <b>imperfect passive</b> of <i>sentiō</i>", ["sentiēbar", "sentiēbāris", "sentiēbātur", "sentiēbāmur", "sentiēbāminī", "sentiēbantur"], "2p",
            { caption: "The imperfect passive of sentiō", tense: "impfpass", verb: "ch11-sentio" }),
          options: forms(["sentiēbāminī", "sentiēbātis", "sentīminī", "sentiēbāmus"]), answer: "sentiēbāminī",
          whyNot: {
            "sentiēbātis": "<i>Sentiēbātis</i> ends in <b>-tis</b>: the active. Every row of this chart is passive.",
            "sentīminī": "<i>Sentīminī</i> has no tense sign <i>-iēbā-</i>: the present. This chart is the imperfect.",
            "sentiēbāmus": "<i>Sentiēbāmus</i> ends in <b>-mus</b>: the active, “we were feeling”."
          },
          clues: [
            { say: "The row says “you (pl.)”: not an ending for “we”.", eliminates: "sentiēbāmus" },
            { say: "Every other row has <i>-iēba-</i> or <i>-iēbā-</i> before its ending.", eliminates: "sentīminī" }
          ],
          why: "“You (pl.)” is <b>-tis</b> in the active and <b>-minī</b> in the passive: <i>sentiēbātis</i>, “you (pl.) were feeling”; <b>sentiēbāminī</b>, with the same <i>-iēbā-</i>." },
        { id: "c21-impf-10", type: "choice", shuffle: true, gap: true,
          prompt: "“Songs <u>used to be heard</u> in our city.”" + GAP_PROMPT,
          words: [S(n("Carmina", "nom", "carmen")), IN(), n("urbe", "abl", "urbs", { tag: "after in" }), A(n("nostrā", "abl", "noster"), "urbe"), T(P(pv("audiēbantur", "audiō", "used to be heard"), "."))],
          translation: "Songs <b>used to be heard</b> in our city.",
          options: forms(["audiēbantur", "audiēbant", "audiuntur", "audiēbāminī"]), answer: "audiēbantur",
          whyNot: {
            "audiēbant": "<i>Audiēbant</i> ends in <b>-nt</b>: “they used to hear songs”. The English says “used to be heard”.",
            "audiuntur": "<i>Audiuntur</i> has no tense sign <i>-iēba-</i>: the present, “are heard”.",
            "audiēbāminī": "<i>Audiēbāminī</i> ends in <b>-minī</b>: “you (pl.) used to be heard”. The songs are “they”."
          },
          clues: [
            { say: "The songs are “they”: not an ending for “you (pl.)”.", eliminates: "audiēbāminī" },
            { say: "“Used to be”, not “are”: look for <i>-iēba-</i>.", eliminates: "audiuntur" }
          ],
          why: "<i>Carmina</i> is a neuter plural, so the verb says “they”: <i>-iēba-</i> and <b>-ntur</b>, <b>audiēbantur</b>, “used to be heard”." },
        { id: "c21-impf-11", type: "choice", shuffle: true,
          prompt: "The rogues say: “We were being caught!” Which form of <i>capiō</i> is it?",
          options: forms(["capiēbāmur", "capiēbāmus", "capimur", "capiēbantur"]), answer: "capiēbāmur",
          whyNot: {
            "capiēbāmus": "<i>Capiēbāmus</i> ends in <b>-mus</b>: the active, “we were catching”. The rogues catch nobody.",
            "capimur": "<i>Capimur</i> has no tense sign <i>-iēbā-</i>: the present, “we are being caught”.",
            "capiēbantur": "<i>Capiēbantur</i> ends in <b>-ntur</b>: “they were being caught”. The rogues say “we”."
          },
          clues: [
            { say: "The rogues speak of themselves: “we”, not “they”.", eliminates: "capiēbantur" },
            { say: "The rogues catch nobody: not the active <b>-mus</b>.", eliminates: "capiēbāmus" }
          ],
          why: "Verbs like <i>capiō</i> have <i>-iēbā-</i> as the fourth conjugation does: active <i>capiēbāmus</i>, passive <b>capiēbāmur</b>." },
        { id: "c21-impf-12", type: "choice", shuffle: true,
          prompt: "Which sentence says “Peace used to be desired by the citizens”?",
          options: forms(["Pāx ā cīvibus cupiēbātur.", "Pāx ā cīvibus cupitur.", "Pāx ā cīve cupiēbātur.", "Pāx cīvēs cupiēbat."]), answer: "Pāx ā cīvibus cupiēbātur.",
          whyNot: {
            "Pāx ā cīvibus cupitur.": "<i>Cupitur</i> has no tense sign <i>-iēbā-</i>: “Peace is desired by the citizens.”",
            "Pāx ā cīve cupiēbātur.": "<i>Ā cīve</i> is one person: “by the citizen”. The English says “by the citizens”.",
            "Pāx cīvēs cupiēbat.": "<i>Cupiēbat</i> is active: “Peace used to desire the citizens.” The wrong way round."
          },
          clues: [
            { say: "“Used to be”: the verb needs its tense sign <i>-iēbā-</i>.", eliminates: "Pāx ā cīvibus cupitur." },
            { say: "“By the citizens”: several people after <i>ā</i>.", eliminates: "Pāx ā cīve cupiēbātur." }
          ],
          why: "The tense sign <i>-iēbā-</i> and <b>-tur</b>: <b>cupiēbātur</b>, “used to be desired”. The doers, several, stand after <i>ā</i>: <i>ā cīvibus</i>." }
      ]
    },
    /* ============================ FILE 3 ============================ */
    {
      id: "c21-fut", n: 3, title: "Will Be Sent: the Long Ē", notebook: "c21-future-passive",
      blurb: "Ageris: you (sg.) are driven. Agēris: you (sg.) will be.",
      briefing: [
        { mood: "wave",
          say: "The future of <i>agō</i>, <i>audiō</i> and <i>capiō</i> has no <i>-bi-</i>. Its sign is a vowel: <i>agētur</i>, “he / she / it <b>will be</b> driven”." },
        { mood: "point",
          say: "“I” ends in <b>-ar</b>: <i>agar</i>, <i>audiar</i>. The other persons have an <i>-ē-</i>, short only before <b>-ntur</b>: <i>agentur</i>." },
        { mood: "think", show: "recap",
          say: "Look at the long mark: <i>ageris</i>, “you (sg.) <b>are</b> driven”; <i>agēris</i>, “you (sg.) <b>will be</b> driven”." },
        { mood: "point", point: "notebook", chart: "c21-future-passive",
          say: "The chart is in your <b>Notebook</b>." },
        { mood: "search",
          say: "Let’s see what will be done, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "agar “I will be driven”" },
          { k: "verb", text: "agēris “you (sg.) will be driven”" },
          { k: "verb", text: "agētur “he / she / it will be driven”" },
          { k: "verb", text: "agentur “they will be driven”" }
        ]
      },
      questions: [
        { id: "c21-fut-1", type: "choice", shuffle: true, gap: true,
          prompt: "“Tomorrow the truth <u>will be told</u>.”" + GAP_PROMPT,
          words: [CRAS(true), S(n("vēritās", "nom", "vēritās")), T(P(pv("dīcētur", "dīcō", "will be told"), "."))],
          translation: "Tomorrow the truth <b>will be told</b>.",
          options: forms(["dīcētur", "dīcet", "dīcitur", "dīcentur"]), answer: "dīcētur",
          whyNot: {
            "dīcet": "<i>Dīcet</i> ends in <b>-t</b>: the active, “he / she / it will tell”. The truth tells nothing.",
            "dīcitur": "<i>Dīcitur</i> has a short <i>-i-</i>: the present, “is told”. Tomorrow is still to come.",
            "dīcentur": "<i>Dīcentur</i> ends in <b>-ntur</b>: “they will be told”. The truth is one thing."
          },
          clues: [
            { say: "Tomorrow: look for the future’s <i>-ē-</i>, not <i>-i-</i>.", eliminates: "dīcitur" },
            { say: "The truth is one thing: not an ending for “they”.", eliminates: "dīcentur" }
          ],
          why: "In the third conjugation a long <i>-ē-</i> before <b>-tur</b> says “will be”: present <i>dīcitur</i>, future <b>dīcētur</b>. No <i>-bi-</i> here." },
        { id: "c21-fut-2", type: "choice", shuffle: true,
          prompt: "Which form means “I will be led”?",
          options: forms(["dūcar", "dūcam", "dūcor", "dūcēbar"]), answer: "dūcar",
          whyNot: {
            "dūcam": "<i>Dūcam</i> ends in <b>-m</b>: the active, “I will lead”. Here others lead me.",
            "dūcor": "<i>Dūcor</i> ends in <b>-or</b>: the present, “I am led”. The English says “will be”.",
            "dūcēbar": "<i>Dūcēbar</i> has the tense sign <i>-ēba-</i>: the imperfect, “I was being led”."
          },
          clues: [
            { say: "“Will be”, not “was being”: no tense sign <i>-ēba-</i>.", eliminates: "dūcēbar" },
            { say: "Somebody else will lead: not the active <b>-m</b>.", eliminates: "dūcam" }
          ],
          why: "The active <i>dūcam</i>, “I will lead”, changes its <b>-m</b> to <b>-r</b>: <b>dūcar</b>, “I will be led”. Here <i>-a-</i> stands only in “I”." },
        { id: "c21-fut-3", type: "choice", shuffle: true, gap: true,
          prompt: "“Your (sg.) name <u>will be known</u> tomorrow.”" + GAP_PROMPT,
          words: [S(n("Nōmen", "nom", "nōmen")), A(n("tuum", "nom", "tuus"), "Nōmen"), CRAS(), T(P(pv("sciētur", "sciō", "will be known"), "."))],
          translation: "Your (sg.) name <b>will be known</b> tomorrow.",
          options: forms(["sciētur", "sciet", "scītur", "sciēbātur"]), answer: "sciētur",
          whyNot: {
            "sciet": "<i>Sciet</i> ends in <b>-t</b>: “he / she / it will know your (sg.) name”. The English says “will be known”.",
            "scītur": "<i>Scītur</i> has the present’s long <i>-ī-</i>: “is known”. Tomorrow is still to come.",
            "sciēbātur": "<i>Sciēbātur</i> has the tense sign <i>-iēbā-</i>: the imperfect, “used to be known”."
          },
          clues: [
            { say: "Tomorrow is not the past: no tense sign <i>-iēbā-</i>.", eliminates: "sciēbātur" },
            { say: "The name receives the action: a passive ending.", eliminates: "sciet" }
          ],
          why: "In the future, the fourth conjugation has <i>-iē-</i> before <b>-tur</b>: present <i>scītur</i>, “is known”; future <b>sciētur</b>, “will be known”." },
        { id: "c21-fut-4", type: "choice", shuffle: true,
          prompt: "Which form means “it will be thrown”?",
          options: forms(["iaciētur", "iacitur", "vocābitur", "iaciēbātur"]), answer: "iaciētur",
          whyNot: {
            "iacitur": "<i>Iacitur</i> has a short <i>-i-</i> and no future sign: the present, “it is thrown”.",
            "vocābitur": "<i>Vocābitur</i> is future, but of <i>vocō</i>: “it will be called”. Its <i>-bi-</i> is not for <i>iaciō</i>.",
            "iaciēbātur": "<i>Iaciēbātur</i> has the tense sign <i>-iēbā-</i>: the imperfect, “it was being thrown”."
          },
          clues: [
            { say: "“Thrown”: look for a form of <i>iaciō</i>.", eliminates: "vocābitur" },
            { say: "“Will be”, not “was being”: no tense sign <i>-iēbā-</i>.", eliminates: "iaciēbātur" }
          ],
          why: "The first two conjugations say “will be” with <i>-bi-</i>: <i>vocābitur</i>. The others use <i>-ē-</i>, here after <i>-i-</i>: <b>iaciētur</b>." },
        { id: "c21-fut-5", type: "choice", shuffle: true,
          prompt: "Is the <i>e</i> long or short? Which form means “you (sg.) <u>will be sent</u>”?",
          options: forms(["mittēris", "mitteris", "mittēs", "mittēbāris"]), answer: "mittēris",
          whyNot: {
            "mitteris": "<i>Mitteris</i> has a short <i>-e-</i>: the present, “you (sg.) are sent”.",
            "mittēs": "<i>Mittēs</i> ends in a lone <b>-s</b>: the active, “you (sg.) will send”. Here others send you.",
            "mittēbāris": "<i>Mittēbāris</i> has the tense sign <i>-ēbā-</i>: the imperfect, “you (sg.) were being sent”."
          },
          clues: [
            { say: "“Sent”, by someone else: not the active <b>-s</b>.", eliminates: "mittēs" },
            { say: "“Will be”: here the future’s sign is a long vowel.", eliminates: "mitteris" }
          ],
          why: "One long mark tells them apart: <i>mitteris</i>, short, “you (sg.) are sent”; <b>mittēris</b>, long, “you (sg.) will be sent”." },
        { id: "c21-fut-6", type: "choice", shuffle: true, gap: true,
          prompt: "Is the <i>e</i> long or short? “Now you (sg.) <u>are loved</u> by all.”" + GAP_PROMPT,
          words: [x("Nunc", "nunc", "now"), AB("ab"), n("omnibus", "agent", "omnis", { g: "all, everyone" }), T(P(pv("dīligeris", "dīligō", "you (sg.) are loved"), "."))],
          translation: "Now you (sg.) <b>are loved</b> by all.",
          options: forms(["dīligeris", "dīligēris", "dīligis", "dīligēbāris"]), answer: "dīligeris",
          whyNot: {
            "dīligēris": "<i>Dīligēris</i> has a long <i>-ē-</i>: the future, “you (sg.) will be loved”. This is now.",
            "dīligis": "<i>Dīligis</i> ends in a lone <b>-s</b>: the active, “you (sg.) love”. Here all love you.",
            "dīligēbāris": "<i>Dīligēbāris</i> has the tense sign <i>-ēbā-</i>: the imperfect, “you (sg.) were being loved”."
          },
          clues: [
            { say: "Everyone loves you: the passive, not the active <b>-s</b>.", eliminates: "dīligis" },
            { say: "<i>Nunc</i>, “now”: not the past with <i>-ēbā-</i>.", eliminates: "dīligēbāris" }
          ],
          why: "Here a short <i>-e-</i> before <b>-ris</b> is the present: <b>dīligeris</b>, “you (sg.) are loved”. The long one is the future: <i>dīligēris</i>." },
        { id: "c21-fut-7", type: "choice", shuffle: true,
          prompt: "Which form fills the empty row of this chart of <i>sentiō, sentīre</i>, “feel”?",
          chart: chart("The <b>future passive</b> of <i>sentiō</i>", ["sentiar", "sentiēris", "sentiētur", "sentiēmur", "sentiēminī", "sentientur"], "1s",
            { caption: "The future passive of sentiō", tense: "futpass", verb: "ch11-sentio" }),
          options: forms(["sentiar", "sentiam", "sentior", "sentiēbar"]), answer: "sentiar",
          whyNot: {
            "sentiam": "<i>Sentiam</i> ends in <b>-m</b>: the active, “I will feel”. Every row of this chart is passive.",
            "sentior": "<i>Sentior</i> ends in <b>-or</b>: the present. This chart is the future.",
            "sentiēbar": "<i>Sentiēbar</i> has the tense sign <i>-iēba-</i>: the imperfect. This chart is the future."
          },
          clues: [
            { say: "No other row has the tense sign <i>-ba-</i> or <i>-bā-</i>.", eliminates: "sentiēbar" },
            { say: "The other rows end in <b>-ris</b>, <b>-tur</b>, <b>-mur</b>: the passive, not <b>-m</b>.", eliminates: "sentiam" }
          ],
          why: "The future has <i>-ē-</i> in the other rows (short in <i>sentientur</i>), but “I” has <b>-ar</b>: <b>sentiar</b>, beside the active <i>sentiam</i>, “I will feel”." },
        { id: "c21-fut-8", type: "choice", shuffle: true,
          prompt: "Which form fills the empty row of this chart of <i>regō, regere</i>, “rule”?",
          chart: chart("The <b>future passive</b> of <i>regō</i>", ["regar", "regēris", "regētur", "regēmur", "regēminī", "regentur"], "2s",
            { caption: "The future passive of regō", tense: "futpass", verb: "ch16-rego" }),
          options: forms(["regēris", "regēs", "regēbāris", "regētis"]), answer: "regēris",
          whyNot: {
            "regēs": "<i>Regēs</i> ends in <b>-s</b>: the active, “you (sg.) will rule”. Every row of this chart is passive.",
            "regēbāris": "<i>Regēbāris</i> has the tense sign <i>-ēbā-</i>: the imperfect. This chart is the future.",
            "regētis": "<i>Regētis</i> ends in <b>-tis</b>: the active, “you (pl.) will rule”. This row is one person’s."
          },
          clues: [
            { say: "The row says “you (sg.)”: not an ending for “you (pl.)”.", eliminates: "regētis" },
            { say: "No other row has the tense sign <i>-ēbā-</i>.", eliminates: "regēbāris" }
          ],
          why: "The long <i>-ē-</i> of the future, then <b>-ris</b>: <b>regēris</b>, “you (sg.) will be ruled”. With a short <i>-e-</i> it would be the present." },
        { id: "c21-fut-9", type: "choice", shuffle: true, gap: true,
          prompt: "“We <u>will be left behind</u> by the sailors!”" + GAP_PROMPT,
          words: [AB("Ā"), n("nautīs", "agent", "nauta"), T(P(pv("relinquēmur", "relinquō", "we will be left behind"), "!"))],
          translation: "We <b>will be left behind</b> by the sailors!",
          options: forms(["relinquēmur", "relinquēmus", "relinquimur", "relinquentur"]), answer: "relinquēmur",
          whyNot: {
            "relinquēmus": "<i>Relinquēmus</i> ends in <b>-mus</b>: the active, “we will leave behind”. The sailors leave.",
            "relinquimur": "<i>Relinquimur</i> has a short <i>-i-</i>: the present, “we are being left behind”.",
            "relinquentur": "<i>Relinquentur</i> ends in <b>-ntur</b>: “they will be left behind”. The English says “we”."
          },
          clues: [
            { say: "The English says “we”: not an ending for “they”.", eliminates: "relinquentur" },
            { say: "The sailors do it; we receive it: not the active <b>-mus</b>.", eliminates: "relinquēmus" }
          ],
          why: "One vowel tells the tense: present <i>relinquimur</i>, “we are left behind”; future <b>relinquēmur</b>, “we will be left behind”." },
        { id: "c21-fut-10", type: "choice", shuffle: true,
          prompt: "Which form means “you (pl.) will be defended”?",
          options: forms(["dēfendēminī", "dēfendētis", "dēfendiminī", "dēfendēmur"]), answer: "dēfendēminī",
          whyNot: {
            "dēfendētis": "<i>Dēfendētis</i> ends in <b>-tis</b>: the active, “you (pl.) will defend”. Here others defend you.",
            "dēfendiminī": "<i>Dēfendiminī</i> has a short <i>-i-</i>: the present, “you (pl.) are defended”.",
            "dēfendēmur": "<i>Dēfendēmur</i> ends in <b>-mur</b>: “we will be defended”. The English says “you (pl.)”."
          },
          clues: [
            { say: "“Will be”: look for <i>-ē-</i> before the ending, not <i>-i-</i>.", eliminates: "dēfendiminī" },
            { say: "The English says “you (pl.)”: not an ending for “we”.", eliminates: "dēfendēmur" }
          ],
          why: "“You (pl.)” in the passive is <b>-minī</b>. After the future’s <i>-ē-</i>: <b>dēfendēminī</b>, “you (pl.) will be defended”." },
        { id: "c21-fut-11", type: "choice", shuffle: true, gap: true,
          prompt: "“Many books <u>will be written</u> about Troy.”" + GAP_PROMPT,
          words: [A(n("Multī", "nom", "multus"), "librī"), S(n("librī", "nom", "liber")), DE("dē"), n("Trōiā", "abl", "Trōia", { tag: "after dē" }), T(P(pv("scrībentur", "scrībō", "will be written"), "."))],
          translation: "Many books <b>will be written</b> about Troy.",
          options: forms(["scrībentur", "scrībent", "scrībuntur", "scrībētur"]), answer: "scrībentur",
          whyNot: {
            "scrībent": "<i>Scrībent</i> ends in <b>-nt</b>: the active, “they will write”. Books write nothing.",
            "scrībuntur": "<i>Scrībuntur</i> has <i>-u-</i>: the present, “are written”. Look for the future’s <i>-e-</i>.",
            "scrībētur": "<i>Scrībētur</i> ends in <b>-tur</b>: “he / she / it will be written”. The books are many."
          },
          clues: [
            { say: "Many books: not an ending for “he / she / it”.", eliminates: "scrībētur" },
            { say: "“Will be written”, not “are written”: not the present’s <i>-u-</i>.", eliminates: "scrībuntur" }
          ],
          why: "Here “they” has <i>-u-</i> in the present and <i>-e-</i> in the future: <i>scrībuntur</i>, <b>scrībentur</b>. Before <b>-ntur</b> the <i>-e-</i> is short." },
        { id: "c21-fut-12", type: "choice", shuffle: true,
          prompt: "Which form means “you (sg.) will be heard”?",
          options: forms(["audiēris", "audiēs", "audīris", "audiētur"]), answer: "audiēris",
          whyNot: {
            "audiēs": "<i>Audiēs</i> ends in a lone <b>-s</b>: the active, “you (sg.) will hear”. Here others hear you.",
            "audīris": "<i>Audīris</i> has the present’s long <i>-ī-</i>: “you (sg.) are heard”.",
            "audiētur": "<i>Audiētur</i> ends in <b>-tur</b>: “he / she / it will be heard”. The English says “you (sg.)”."
          },
          clues: [
            { say: "The English says “you (sg.)”, not “he”, “she” or “it”.", eliminates: "audiētur" },
            { say: "Others will hear you: not the active <b>-s</b>.", eliminates: "audiēs" }
          ],
          why: "In the fourth conjugation the letters show the tense: present <i>audīris</i>, “you (sg.) are heard”; future <b>audiēris</b>, with <i>-iē-</i>." },
        { id: "c21-fut-13", type: "choice", shuffle: true, gap: true,
          prompt: "“The rogues <u>will be found</u> in the cottage.”" + GAP_PROMPT,
          words: [S(n("Coniūrātī", "nom", "coniūrātī", { g: "conspirators, rogues" })), IN(), n("casā", "abl", "casa", { tag: "after in" }), T(P(pv("invenientur", "inveniō", "will be found"), "."))],
          translation: "The rogues <b>will be found</b> in the cottage.",
          options: forms(["invenientur", "invenient", "inveniuntur", "inveniēminī"]), answer: "invenientur",
          whyNot: {
            "invenient": "<i>Invenient</i> ends in <b>-nt</b>: the active, “they will find”. Here the rogues are found.",
            "inveniuntur": "<i>Inveniuntur</i> has <i>-iu-</i>: the present, “they are found”.",
            "inveniēminī": "<i>Inveniēminī</i> ends in <b>-minī</b>: “you (pl.) will be found”. The rogues are “they”."
          },
          clues: [
            { say: "The rogues are “they”: not an ending for “you (pl.)”.", eliminates: "inveniēminī" },
            { say: "“Will be”, not “are”: not the present’s <i>-iu-</i>.", eliminates: "inveniuntur" }
          ],
          why: "The fourth conjugation: present <i>inveniuntur</i>, future <b>invenientur</b>. The <i>-e-</i> of “will be” is short before <b>-ntur</b>." },
        { id: "c21-fut-14", type: "choice", shuffle: true, gap: true,
          prompt: "A rogue: “Tomorrow I <u>will be caught</u> by them!”" + GAP_PROMPT,
          words: [CRAS(true), AB("ab"), n("eīs", "agent", "is", { g: "them" }), T(P(pv("capiar", "capiō", "I will be caught"), "!"))],
          translation: "Tomorrow I <b>will be caught</b> by them!",
          options: forms(["capiar", "capiam", "capior", "capiētur"]), answer: "capiar",
          whyNot: {
            "capiam": "<i>Capiam</i> ends in <b>-m</b>: the active, “I will catch”. Here they catch me.",
            "capior": "<i>Capior</i> ends in <b>-or</b>: the present, “I am being caught”. Tomorrow is to come.",
            "capiētur": "<i>Capiētur</i> ends in <b>-tur</b>: “he / she / it will be caught”. The rogue says “I”."
          },
          clues: [
            { say: "The rogue says “I”: not an ending for “he / she / it”.", eliminates: "capiētur" },
            { say: "“Will be”, tomorrow: not the present in <b>-or</b>.", eliminates: "capior" }
          ],
          why: "Here “I” has <i>-a-</i> in the future: active <i>capiam</i>, passive <b>capiar</b>, “I will be caught”." },
        { id: "c21-fut-15", type: "choice", shuffle: true,
          prompt: "“You (sg.) will be thrown out!” Which form of <i>ēiciō, ēicere</i> is it?",
          options: forms(["ēiciēris", "ēiciēs", "ēiceris", "ēiciēbāris"]), answer: "ēiciēris",
          whyNot: {
            "ēiciēs": "<i>Ēiciēs</i> ends in a lone <b>-s</b>: the active, “you (sg.) will throw out”. Here others do it.",
            "ēiceris": "<i>Ēiceris</i> has only a short <i>-e-</i>: the present, “you (sg.) are being thrown out”.",
            "ēiciēbāris": "<i>Ēiciēbāris</i> has the tense sign <i>-iēbā-</i>: the imperfect, “you (sg.) were being thrown out”."
          },
          clues: [
            { say: "“Will be”, not “were being”: no tense sign <i>-iēbā-</i>.", eliminates: "ēiciēbāris" },
            { say: "You receive the action: the passive, not the active <b>-s</b>.", eliminates: "ēiciēs" }
          ],
          why: "Verbs like <i>capiō</i> show the future plainly: present <i>ēiceris</i>, future <b>ēiciēris</b>, with <i>-iē-</i>." },
        { id: "c21-fut-16", type: "choice", shuffle: true,
          prompt: "Which sentence says “The fruits will be snatched tomorrow”?",
          options: forms(["Frūctūs crās rapientur.", "Frūctūs hodiē rapiuntur.", "Frūctus crās rapiētur.", "Frūctūs crās rapient."]), answer: "Frūctūs crās rapientur.",
          whyNot: {
            "Frūctūs hodiē rapiuntur.": "<i>Hodiē rapiuntur</i>: “are being snatched today”. The English says “tomorrow”.",
            "Frūctus crās rapiētur.": "<i>Rapiētur</i> ends in <b>-tur</b>: one fruit “will be snatched”. The fruits are several.",
            "Frūctūs crās rapient.": "<i>Rapient</i> is active: “They will snatch the fruits tomorrow.”"
          },
          clues: [
            { say: "The fruits are several: the verb ends in <b>-nt</b> or <b>-ntur</b>.", eliminates: "Frūctus crās rapiētur." },
            { say: "“Tomorrow”: <i>crās</i>, not <i>hodiē</i>.", eliminates: "Frūctūs hodiē rapiuntur." }
          ],
          why: "The fruits receive the action, and it is still to come: <b>rapientur</b>, with the future’s <i>-e-</i> and <b>-ntur</b>, beside the present <i>rapiuntur</i>." }
      ]
    },
    /* ============================ FILE 4 ============================ */
    {
      id: "c21-inf", n: 4, title: "To Be Sent: mittī, audīrī", notebook: "c21-present-passive",
      blurb: "Agere: to drive. Agī: to be driven, with no r.",
      briefing: [
        { mood: "wave",
          say: "<i>Agere</i> is “to drive”. “To <b>be</b> driven” is shorter: <i>agī</i>. The third conjugation has no r there." },
        { mood: "point",
          say: "Verbs like <i>capiō</i> do the same: <i>capere, capī</i>. The fourth conjugation keeps its r: <i>audīre, audīrī</i>." },
        { mood: "think", show: "recap",
          say: "The first two you know: <i>laudāre, laudārī</i>; <i>monēre, monērī</i>. They keep their r as well." },
        { mood: "point", point: "notebook", chart: "c21-present-passive",
          say: "The three new ones stand under the present in your <b>Notebook</b>." },
        { mood: "search",
          say: "Let’s find “to be …”, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "agere “to drive”, agī “to be driven”" },
          { k: "verb", text: "capere “to take”, capī “to be taken”" },
          { k: "verb", text: "audīre “to hear”, audīrī “to be heard”" }
        ]
      },
      questions: [
        { id: "c21-inf-1", type: "choice", shuffle: true,
          prompt: "Which form means “to be sent”?",
          options: forms(["mittī", "mittere", "mīsī", "mittit"]), answer: "mittī",
          whyNot: {
            "mittere": "<i>Mittere</i> ends in <b>-ere</b>: the active, “to send”. Here somebody else sends.",
            "mīsī": "<i>Mīsī</i> is the perfect, on the stem <i>mīs-</i>: “I sent, I have sent”.",
            "mittit": "<i>Mittit</i> ends in <b>-t</b>: “he / she / it sends”. It names a person."
          },
          clues: [
            { say: "“To be sent” names no person: not an ending for “he / she / it”.", eliminates: "mittit" },
            { say: "The passive infinitive stands on the present stem, <i>mitt-</i>.", eliminates: "mīsī" }
          ],
          why: "In the third conjugation the active <b>-ere</b> gives way to a long <b>-ī</b>: <i>mittere</i>, “to send”; <b>mittī</b>, “to be sent”." },
        { id: "c21-inf-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The book can <u>be written</u> today.”" + GAP_PROMPT,
          words: [S(n("Liber", "nom", "liber")), HODIE(), T(inf("scrībī", "scrībō", "to be written")), P(v("potest", "possum", "can"), ".")],
          translation: "The book can <b>be written</b> today.",
          options: forms(["scrībī", "scrībere", "scrīpsī", "scrībitur"]), answer: "scrībī",
          whyNot: {
            "scrībere": "<i>Scrībere</i> ends in <b>-ere</b>: the active, “to write”. A book cannot write.",
            "scrīpsī": "<i>Scrīpsī</i> is the perfect, “I wrote”. With <i>potest</i> we need “to be written”.",
            "scrībitur": "<i>Scrībitur</i> is a verb of its own, “is written”. With <i>potest</i> an infinitive stands."
          },
          clues: [
            { say: "<i>Potest</i>, “can”, takes an infinitive: no personal ending.", eliminates: "scrībitur" },
            { say: "The book receives the action: not the active <b>-ere</b>.", eliminates: "scrībere" }
          ],
          why: "<i>Potest</i>, “can”, takes an infinitive, and the book is written: the passive one, <b>scrībī</b>, “to be written”." },
        { id: "c21-inf-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The truth ought <u>to be known</u>.”" + GAP_PROMPT,
          words: [S(n("Vēritās", "nom", "vēritās")), T(inf("scīrī", "sciō", "to be known")), P(v("dēbet", "dēbeō", "ought"), ".")],
          translation: "The truth ought <b>to be known</b>.",
          options: forms(["scīrī", "scīre", "scīvī", "scītur"]), answer: "scīrī",
          whyNot: {
            "scīre": "<i>Scīre</i> ends in <b>-re</b>: the active, “to know”. The truth knows nothing.",
            "scīvī": "<i>Scīvī</i> is the perfect, “I knew, I have known”. With <i>dēbet</i> we need “to be known”.",
            "scītur": "<i>Scītur</i> is a verb of its own, “is known”. With <i>dēbet</i> an infinitive stands."
          },
          clues: [
            { say: "The present stem is <i>scī-</i>; <i>scīv-</i> is the perfect’s.", eliminates: "scīvī" },
            { say: "“To be known”: the passive, not the active <b>-re</b>.", eliminates: "scīre" }
          ],
          why: "The fourth conjugation keeps its r: active <i>scīre</i>, “to know”; passive <b>scīrī</b>, “to be known”, as <i>audīrī</i>." },
        { id: "c21-inf-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The boys wish <u>to be led</u> by their mother.”" + GAP_PROMPT,
          words: [S(n("Puerī", "nom", "puer")), AB("ā"), n("mātre", "agent", "māter"), T(inf("dūcī", "dūcō", "to be led")), P(v("cupiunt", "cupiō", "wish"), ".")],
          translation: "The boys wish <b>to be led</b> by their mother.",
          options: forms(["dūcī", "dūcere", "dūxī", "dūcuntur"]), answer: "dūcī",
          whyNot: {
            "dūcere": "<i>Dūcere</i> ends in <b>-ere</b>: the active, “to lead”. Here the mother leads.",
            "dūxī": "<i>Dūxī</i> is the perfect, on the stem <i>dūx-</i>: “I led, I have led”. It is no infinitive.",
            "dūcuntur": "<i>Dūcuntur</i> means “they are led”. With <i>cupiunt</i> an infinitive stands."
          },
          clues: [
            { say: "<i>Cupiunt</i>, “wish”, is the verb for “they”; “to be led” names no person.", eliminates: "dūcuntur" },
            { say: "The present stem is <i>dūc-</i>; <i>dūx-</i> is the perfect’s.", eliminates: "dūxī" }
          ],
          why: "“To lead” is <i>dūcere</i>; “to be led” has no r: <b>dūcī</b>. The mother does it, so she stands after <i>ā</i>." },
        { id: "c21-inf-5", type: "choice", shuffle: true,
          prompt: "Which form means “to be found”?",
          options: forms(["invenīrī", "invenīre", "invēnī", "invenītur"]), answer: "invenīrī",
          whyNot: {
            "invenīre": "<i>Invenīre</i> ends in <b>-re</b>: the active, “to find”. The English says “to <b>be</b> found”.",
            "invēnī": "<i>Invēnī</i> is the perfect, on the stem <i>invēn-</i>: “I found, I have found”.",
            "invenītur": "<i>Invenītur</i> ends in <b>-tur</b>: “he / she / it is found”. It names a person."
          },
          clues: [
            { say: "“To be found” names no person: not <b>-tur</b>.", eliminates: "invenītur" },
            { say: "Find the passive: “to be found”, not “to find”.", eliminates: "invenīre" }
          ],
          why: "Fourth conjugation: the active’s <b>-re</b> becomes <b>-rī</b>. <i>Invenīre</i>, “to find”; <b>invenīrī</b>, “to be found”." },
        { id: "c21-inf-6", type: "choice", shuffle: true,
          prompt: "Which form is the <b>passive infinitive</b> of <i>rapiō, rapere</i>, “snatch”?",
          options: forms(["rapī", "rapere", "rapuī", "rapitur"]), answer: "rapī",
          whyNot: {
            "rapere": "<i>Rapere</i> is the active infinitive, “to snatch”. The passive ends in <b>-ī</b>.",
            "rapuī": "<i>Rapuī</i> is the perfect, “I snatched”: the entry’s third part.",
            "rapitur": "<i>Rapitur</i> means “he / she / it is snatched”: it is passive, but no infinitive."
          },
          clues: [
            { say: "An infinitive names no person: not a form in <b>-tur</b>.", eliminates: "rapitur" },
            { say: "The entry’s second part is the <b>active</b> infinitive.", eliminates: "rapere" }
          ],
          why: "Verbs like <i>capiō</i> go with the third conjugation here: <i>rapere</i>, “to snatch”; <b>rapī</b>, “to be snatched”, with one <i>-ī</i>." },
        { id: "c21-inf-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The roses ought not <u>to be thrown</u>.”" + GAP_PROMPT,
          words: [S(n("Rosae", "nom", "rosa")), T(inf("iacī", "iaciō", "to be thrown")), NON(), P(v("dēbent", "dēbeō", "ought"), ".")],
          translation: "The roses ought not <b>to be thrown</b>.",
          options: forms(["iacī", "iacere", "iēcī", "iaciuntur"]), answer: "iacī",
          whyNot: {
            "iacere": "<i>Iacere</i> ends in <b>-ere</b>: the active, “to throw”. The roses throw nothing.",
            "iēcī": "<i>Iēcī</i> is the perfect, on the stem <i>iēc-</i>: “I threw, I have thrown”.",
            "iaciuntur": "<i>Iaciuntur</i> means “they are thrown”. With <i>dēbent</i> an infinitive stands."
          },
          clues: [
            { say: "The passive infinitive stands on <i>iac-</i>, not on the perfect’s <i>iēc-</i>.", eliminates: "iēcī" },
            { say: "<i>Dēbent</i>, “ought”, takes an infinitive, not a form for “they”.", eliminates: "iaciuntur" }
          ],
          why: "<i>Dēbent</i>, “ought”, takes an infinitive. The roses receive the action: <b>iacī</b>, “to be thrown”, beside the active <i>iacere</i>." },
        { id: "c21-inf-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The king orders the ship <u>to be left behind</u>.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), n("nāvem", "acc", "nāvis"), T(inf("relinquī", "relinquō", "to be left behind")), P(v("iubet", "iubeō", "orders"), ".")],
          translation: "The king orders the ship <b>to be left behind</b>.",
          options: forms(["relinquī", "relinquere", "relīquī", "relinquitur"]), answer: "relinquī",
          whyNot: {
            "relinquere": "<i>Relinquere</i> is the active, “to leave behind”. The English says “to be left behind”.",
            "relīquī": "<i>Relīquī</i> is the perfect, on the stem <i>relīqu-</i>, with no n: “I left behind”.",
            "relinquitur": "<i>Relinquitur</i> means “is left behind”. With <i>iubet</i> an infinitive stands."
          },
          clues: [
            { say: "The perfect has lost the n of <i>relinqu-</i>.", eliminates: "relīquī" },
            { say: "The ship does not leave anyone: not the active <b>-ere</b>.", eliminates: "relinquere" }
          ],
          why: "<i>Iubet</i>, “orders”, works as in English: “orders the ship <b>to be</b> left behind”, <b>relinquī</b>, the passive of <i>relinquere</i>." },
        { id: "c21-inf-9", type: "choice", shuffle: true,
          prompt: "Which form of <i>contineō, continēre</i> means “to be contained”?",
          options: forms(["continērī", "continēre", "continuī", "continētur"]), answer: "continērī",
          whyNot: {
            "continēre": "<i>Continēre</i> ends in <b>-re</b>: the active, “to contain”. The English says “to <b>be</b> contained”.",
            "continuī": "<i>Continuī</i> ends in a long <i>-ī</i>, but it is the perfect: “I contained”.",
            "continētur": "<i>Continētur</i> ends in <b>-tur</b>: “he / she / it is contained”. It is no infinitive."
          },
          clues: [
            { say: "The present stem is <i>continē-</i>; <i>continu-</i> is the perfect’s.", eliminates: "continuī" },
            { say: "“To be contained” names no person: not <b>-tur</b>.", eliminates: "continētur" }
          ],
          why: "<i>Contineō</i> is of the second conjugation, so it keeps its r: <i>continēre</i>, <b>continērī</b>, as <i>monēre, monērī</i>." },
        { id: "c21-inf-10", type: "choice", shuffle: true,
          prompt: "Which sentence says “The horns can be touched”?",
          options: forms(["Cornua tangī possunt.", "Cornua tangere possunt.", "Cornū tangī potest.", "Cornua tanguntur."]), answer: "Cornua tangī possunt.",
          whyNot: {
            "Cornua tangere possunt.": "<i>Tangere</i> is active: “They can touch the horns.”",
            "Cornū tangī potest.": "<i>Cornū</i> and <i>potest</i> are singular: “The horn can be touched.”",
            "Cornua tanguntur.": "<i>Tanguntur</i> says “are touched”; nothing here says “can”."
          },
          clues: [
            { say: "“Can” is a form of <i>possum</i>.", eliminates: "Cornua tanguntur." },
            { say: "The horns are several: <i>possunt</i>, not <i>potest</i>.", eliminates: "Cornū tangī potest." }
          ],
          why: "“To touch” is <i>tangere</i>, “to be touched” is <b>tangī</b>, with no r. With <i>possunt</i>, “can”: “can be touched”." }
      ]
    },
    /* ============================ FILE 5 ============================ */
    {
      id: "c21-four", n: 5, title: "Four Families, One Passive", notebook: "c21-future-passive",
      blurb: "-ētur: is, or will be? Ask the verb’s family.",
      briefing: [
        { mood: "wave",
          say: "Four families, one set of endings. What stands before the ending tells the tense, and each family has its own way." },
        { mood: "point",
          say: "<i>Docētur</i>, “<b>is</b> taught”; <i>regētur</i>, “<b>will be</b> ruled”. The same <i>-ētur</i>, but two tenses." },
        { mood: "think", show: "recap",
          say: "Ask the entry’s second part. <i>Docēre</i>: the <i>-ē-</i> is the verb’s own, so the present. <i>Regere</i>, short: the <i>-ē-</i> is the future’s." },
        { mood: "point", point: "notebook", chart: "c21-future-passive",
          say: "The new futures are in your <b>Notebook</b>." },
        { mood: "search",
          say: "Let’s ask each verb for its family, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "1st: laudātur “is”, laudābitur “will be”" },
          { k: "verb", text: "2nd: docētur “is”, docēbitur “will be”" },
          { k: "verb", text: "3rd: regitur “is”, regētur “will be”" },
          { k: "verb", text: "4th: audītur “is”, audiētur “will be”" },
          { k: "verb", text: "like capiō: capitur “is”, capiētur “will be”" }
        ]
      },
      questions: [
        { id: "c21-four-1", type: "choice", shuffle: true,
          prompt: "Which form of <i>moveō, movēre</i> means “it is being moved”?",
          options: forms(["movētur", "movēbitur", "movet", "movēbātur"]), answer: "movētur",
          whyNot: {
            "movēbitur": "<i>Movēbitur</i> has the tense sign <i>-bi-</i>: the future, “it will be moved”.",
            "movet": "<i>Movet</i> ends in <b>-t</b>: the active, “he / she / it moves”.",
            "movēbātur": "<i>Movēbātur</i> has the tense sign <i>-bā-</i>: the imperfect, “it was being moved”."
          },
          clues: [
            { say: "“Is being”, not “was being”: no tense sign <i>-bā-</i>.", eliminates: "movēbātur" },
            { say: "“Is being”, not “will be”: no tense sign <i>-bi-</i>.", eliminates: "movēbitur" }
          ],
          why: "The second part is <i>movēre</i>, second conjugation: the <i>-ē-</i> is the verb’s own. So <b>movētur</b> is the present, “is moved, is being moved”." },
        { id: "c21-four-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The horn <u>will be touched</u> by the boy.” (<i>tangō, tangere</i>)" + GAP_PROMPT,
          words: [S(n("Cornū", "nom", "cornū")), AB("ā"), n("puerō", "agent", "puer"), T(P(pv("tangētur", "tangō", "will be touched"), "."))],
          translation: "The horn <b>will be touched</b> by the boy.",
          options: forms(["tangētur", "tangitur", "tanget", "tangēbātur"]), answer: "tangētur",
          whyNot: {
            "tangitur": "<i>Tangitur</i> has a short <i>-i-</i>: the present, “is touched”.",
            "tanget": "<i>Tanget</i> ends in <b>-t</b>: the active, “he / she / it will touch”. The boy touches.",
            "tangēbātur": "<i>Tangēbātur</i> has the tense sign <i>-ēbā-</i>: the imperfect, “was being touched”."
          },
          clues: [
            { say: "“Will be”, not “was being”: no tense sign <i>-ēbā-</i>.", eliminates: "tangēbātur" },
            { say: "The horn receives the action: a passive ending, not <b>-t</b>.", eliminates: "tanget" }
          ],
          why: "<i>Tangere</i> has a short <i>-e-</i>: third conjugation. There <i>-ē-</i> before <b>-tur</b> is the future: <b>tangētur</b>, “will be touched”." },
        { id: "c21-four-3", type: "choice", shuffle: true,
          prompt: "All four end in <b>-ētur</b>. Which one is the <b>present</b>, “is …”?",
          options: forms(["continētur", "relinquētur", "mittētur", "rapiētur"]), answer: "continētur",
          whyNot: {
            "relinquētur": "<i>Relinquō, relinquere</i>: third conjugation. Its <i>-ē-</i> is the future’s: “will be left behind”.",
            "mittētur": "<i>Mittō, mittere</i>: third conjugation. Its <i>-ē-</i> is the future’s: “will be sent”.",
            "rapiētur": "<i>Rapiō, rapere</i>, like <i>capiō</i>: <i>-iē-</i> is the future’s: “will be snatched”."
          },
          clues: [
            { say: "The second part <i>mittere</i> has a short <i>-e-</i>.", eliminates: "mittētur" },
            { say: "<i>Rapiō</i> goes like <i>capiō</i>: its <i>-iētur</i> is the future.", eliminates: "rapiētur" }
          ],
          why: "<i>Contineō, continēre</i> is of the second conjugation: the <i>-ē-</i> is its own. So <b>continētur</b> is the present, “is contained”." },
        { id: "c21-four-4", type: "choice", shuffle: true,
          prompt: "All four end in <b>-entur</b>. Which one is the <b>future</b>, “will be …”?",
          options: forms(["legentur", "iubentur", "moventur", "docentur"]), answer: "legentur",
          whyNot: {
            "iubentur": "<i>Iubeō, iubēre</i>: second conjugation. The present: “they are ordered”.",
            "moventur": "<i>Moveō, movēre</i>: second conjugation. The present: “they are moved”.",
            "docentur": "<i>Doceō, docēre</i>: second conjugation. The present: “they are taught”."
          },
          clues: [
            { say: "The second part <i>iubēre</i> has a long <i>-ē-</i>: its own.", eliminates: "iubentur" },
            { say: "A verb in <i>-eō</i> makes its future with <i>-bu-</i>: <i>docēbuntur</i>.", eliminates: "docentur" }
          ],
          why: "<i>Legō, legere</i> is of the third conjugation: present <i>leguntur</i>, future <b>legentur</b>, “they will be read”. In the others <i>-e-</i> is the verb’s own." },
        { id: "c21-four-5", type: "choice", shuffle: true, gap: true,
          prompt: "“You (sg.) <u>are ordered</u> by the teacher to write.”" + GAP_PROMPT,
          words: [AB("Ā"), n("magistrō", "agent", "magister"), v("scrībere", "scrībō", "to write", { tag: "infinitive" }), T(P(pv("iubēris", "iubeō", "you (sg.) are ordered"), "."))],
          translation: "You (sg.) <b>are ordered</b> by the teacher to write.",
          options: forms(["iubēris", "iubēberis", "iubēs", "iubēbāris"]), answer: "iubēris",
          whyNot: {
            "iubēberis": "<i>Iubēberis</i> has <i>-be-</i> after <i>iubē-</i>: the future, “you (sg.) will be ordered”.",
            "iubēs": "<i>Iubēs</i> ends in a lone <b>-s</b>: the active, “you (sg.) order”. Here the teacher orders.",
            "iubēbāris": "<i>Iubēbāris</i> has the tense sign <i>-bā-</i>: the imperfect, “you (sg.) were being ordered”."
          },
          clues: [
            { say: "“Are”, not “will be”: no <i>-be-</i> after <i>iubē-</i>.", eliminates: "iubēberis" },
            { say: "The teacher orders and you receive it: a passive ending.", eliminates: "iubēs" }
          ],
          why: "<i>Iubēre</i> is of the second conjugation, so <b>iubēris</b> is the present, “you (sg.) are ordered”. In the third, <i>-ēris</i> is the future: <i>dūcēris</i>." },
        { id: "c21-four-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The doctor <u>will be called</u> tomorrow.”" + GAP_PROMPT,
          words: [S(n("Medicus", "nom", "medicus")), CRAS(), T(P(pv("vocābitur", "vocō", "will be called"), "."))],
          translation: "The doctor <b>will be called</b> tomorrow.",
          options: forms(["vocābitur", "vocātur", "vocābit", "mittētur"]), answer: "vocābitur",
          whyNot: {
            "vocātur": "<i>Vocātur</i> has no tense sign <i>-bi-</i>: the present, “is called”.",
            "vocābit": "<i>Vocābit</i> ends in <b>-t</b>: the active, “he / she / it will call”.",
            "mittētur": "<i>Mittētur</i> is a future too, but of <i>mittō</i>: “will be sent”."
          },
          clues: [
            { say: "“Called”: look for a form of <i>vocō</i>.", eliminates: "mittētur" },
            { say: "Somebody will call the doctor: a passive ending, not <b>-t</b>.", eliminates: "vocābit" }
          ],
          why: "The first conjugation says “will be” with <i>-bi-</i>: <b>vocābitur</b>. The third says it with <i>-ē-</i>: <i>mittētur</i>." },
        { id: "c21-four-7", type: "choice", shuffle: true,
          prompt: "Which sentence says “The ships will be moved”?",
          options: forms(["Nāvēs movēbuntur.", "Nāvēs moventur.", "Nāvis movēbitur.", "Nāvēs movēbunt."]), answer: "Nāvēs movēbuntur.",
          whyNot: {
            "Nāvēs moventur.": "<i>Moventur</i> has no tense sign <i>-bu-</i>: the present, “The ships are being moved.”",
            "Nāvis movēbitur.": "<i>Nāvis</i> is one ship: “The ship will be moved.”",
            "Nāvēs movēbunt.": "<i>Movēbunt</i> is active: “They will move the ships”, or the ships will move something."
          },
          clues: [
            { say: "The ships are several: <i>nāvēs</i>.", eliminates: "Nāvis movēbitur." },
            { say: "<i>Movēre</i> has its own <i>-ē-</i>: here <i>-entur</i> is the present.", eliminates: "Nāvēs moventur." }
          ],
          why: "Second conjugation: present <i>moventur</i>, “are moved”; future <b>movēbuntur</b>, “will be moved”, with <i>-bu-</i> before <b>-ntur</b>." },
        { id: "c21-four-8", type: "choice", shuffle: true,
          prompt: "Which form of <i>mittō, mittere</i> means “you (pl.) are being sent”?",
          options: forms(["mittiminī", "mittēminī", "mittitis", "mittimur"]), answer: "mittiminī",
          whyNot: {
            "mittēminī": "<i>Mittēminī</i> has the future’s <i>-ē-</i>: “you (pl.) will be sent”.",
            "mittitis": "<i>Mittitis</i> ends in <b>-tis</b>: the active, “you (pl.) send”.",
            "mittimur": "<i>Mittimur</i> ends in <b>-mur</b>: “we are being sent”."
          },
          clues: [
            { say: "The English says “you (pl.)”: not an ending for “we”.", eliminates: "mittimur" },
            { say: "“Are being”, not “will be”: not the future’s long <i>-ē-</i>.", eliminates: "mittēminī" }
          ],
          why: "Third conjugation: a short <i>-i-</i> is the present, a long <i>-ē-</i> the future: <b>mittiminī</b>, “you (pl.) are sent”; <i>mittēminī</i>, “you (pl.) will be sent”." },
        { id: "c21-four-9", type: "choice", shuffle: true, gap: true,
          prompt: "“I <u>am being heard</u> by my mother.”" + GAP_PROMPT,
          words: [AB("Ā"), n("mātre", "agent", "māter"), A(n("meā", "agent", "meus"), "mātre"), T(P(pv("audior", "audiō", "I am being heard"), "."))],
          translation: "I <b>am being heard</b> by my mother.",
          options: forms(["audior", "audiō", "audiar", "audītur"]), answer: "audior",
          whyNot: {
            "audiō": "<i>Audiō</i> ends in <b>-ō</b>: the active, “I hear”. Here my mother hears me.",
            "audiar": "<i>Audiar</i> ends in <b>-ar</b>: the future, “I will be heard”.",
            "audītur": "<i>Audītur</i> ends in <b>-tur</b>: “he / she / it is being heard”. The English says “I”."
          },
          clues: [
            { say: "“Am being”, not “will be”: not the future’s <b>-ar</b>.", eliminates: "audiar" },
            { say: "The English says “I”: not an ending for “he / she / it”.", eliminates: "audītur" }
          ],
          why: "Fourth conjugation: “I” has <b>-or</b> in the present, <b>-ar</b> in the future: <b>audior</b>, “I am heard”; <i>audiar</i>, “I will be heard”." },
        { id: "c21-four-10", type: "choice", shuffle: true,
          prompt: "Which form fills the empty row of this chart of <i>ēiciō, ēicere</i>, “throw out”?",
          chart: chart("The <b>present passive</b> of <i>ēiciō</i>", ["ēicior", "ēiceris", "ēicitur", "ēicimur", "ēiciminī", "ēiciuntur"], "1p",
            { caption: "The present passive of ēiciō", tense: "prespass", verb: "ch15-eicio" }),
          options: forms(["ēicimur", "ēicimus", "ēiciēmur", "ēiciēbāmur"]), answer: "ēicimur",
          whyNot: {
            "ēicimus": "<i>Ēicimus</i> ends in <b>-mus</b>: the active. Every row of this chart is passive.",
            "ēiciēmur": "<i>Ēiciēmur</i> has <i>-iē-</i>: the future, “we will be thrown out”.",
            "ēiciēbāmur": "<i>Ēiciēbāmur</i> has the tense sign <i>-iēbā-</i>: the imperfect."
          },
          clues: [
            { say: "No other row has the tense sign <i>-iēbā-</i>.", eliminates: "ēiciēbāmur" },
            { say: "The other rows have a short vowel before the ending: the present.", eliminates: "ēiciēmur" }
          ],
          why: "A verb like <i>capiō</i> has a short <i>-i-</i> before <b>-mur</b>: <b>ēicimur</b>, “we are being thrown out”. With <i>-iē-</i> it would be the future." },
        { id: "c21-four-11", type: "choice", shuffle: true,
          prompt: "Which form means “you (pl.) used to be defended”?",
          options: forms(["dēfendēbāminī", "dēfendēbātis", "dēfendēminī", "dēfendiminī"]), answer: "dēfendēbāminī",
          whyNot: {
            "dēfendēbātis": "<i>Dēfendēbātis</i> ends in <b>-tis</b>: the active, “you (pl.) used to defend”.",
            "dēfendēminī": "<i>Dēfendēminī</i> has only a long <i>-ē-</i>: the future, “you (pl.) will be defended”.",
            "dēfendiminī": "<i>Dēfendiminī</i> has a short <i>-i-</i>: the present, “you (pl.) are defended”."
          },
          clues: [
            { say: "“Used to be”: it is not still to come.", eliminates: "dēfendēminī" },
            { say: "Others defend you: not the active <b>-tis</b>.", eliminates: "dēfendēbātis" }
          ],
          why: "Three tenses of one verb: <i>dēfendiminī</i> now, <b>dēfendēbāminī</b> then, <i>dēfendēminī</i> to come." },
        { id: "c21-four-12", type: "choice", shuffle: true, gap: true,
          prompt: "“You (sg.) <u>were being heard</u> by everyone.”" + GAP_PROMPT,
          words: [AB("Ab"), n("omnibus", "agent", "omnis", { g: "everyone" }), T(P(pv("audiēbāris", "audiō", "you (sg.) were being heard"), "."))],
          translation: "You (sg.) <b>were being heard</b> by everyone.",
          options: forms(["audiēbāris", "audiēbās", "audīris", "audiēris"]), answer: "audiēbāris",
          whyNot: {
            "audiēbās": "<i>Audiēbās</i> ends in a lone <b>-s</b>: the active, “you (sg.) were hearing”.",
            "audīris": "<i>Audīris</i> has the present’s <i>-ī-</i>: “you (sg.) are being heard”.",
            "audiēris": "<i>Audiēris</i> has <i>-iē-</i> with no <i>b</i>: the future, “you (sg.) will be heard”."
          },
          clues: [
            { say: "“Were being”: it is not still to come.", eliminates: "audiēris" },
            { say: "Everyone heard you: a passive ending.", eliminates: "audiēbās" }
          ],
          why: "Fourth conjugation, three tenses: <i>audīris</i> now, <b>audiēbāris</b> then, <i>audiēris</i> to come. The imperfect has <i>-iēbā-</i>." },
        { id: "c21-four-13", type: "choice", shuffle: true,
          prompt: "“You (sg.) were being caught!” Which form of <i>capiō, capere</i> is it?",
          options: forms(["capiēbāris", "caperis", "capiēris", "capiēbās"]), answer: "capiēbāris",
          whyNot: {
            "caperis": "<i>Caperis</i> has a short <i>-e-</i>: the present, “you (sg.) are being caught”.",
            "capiēris": "<i>Capiēris</i> has <i>-iē-</i> with no <i>b</i>: the future, “you (sg.) will be caught”.",
            "capiēbās": "<i>Capiēbās</i> ends in a lone <b>-s</b>: the active, “you (sg.) were catching”."
          },
          clues: [
            { say: "“Were being”, not “are being”: look for <i>-iēbā-</i>.", eliminates: "caperis" },
            { say: "“Were”, not “will be”: the tense sign has a <i>b</i>.", eliminates: "capiēris" }
          ],
          why: "Three tenses of <i>capiō</i>: <i>caperis</i> now, <b>capiēbāris</b> then, <i>capiēris</i> to come. Each ends in the passive <b>-ris</b>." },
        { id: "c21-four-14", type: "choice", shuffle: true, gap: true,
          prompt: "“Tomorrow you (pl.) <u>will be found</u> by friends.”" + GAP_PROMPT,
          words: [CRAS(true), AB("ab"), n("amīcīs", "agent", "amīcus"), T(P(pv("inveniēminī", "inveniō", "you (pl.) will be found"), "."))],
          translation: "Tomorrow you (pl.) <b>will be found</b> by friends.",
          options: forms(["inveniēminī", "inveniētis", "invenīminī", "inveniēbāminī"]), answer: "inveniēminī",
          whyNot: {
            "inveniētis": "<i>Inveniētis</i> ends in <b>-tis</b>: the active, “you (pl.) will find”.",
            "invenīminī": "<i>Invenīminī</i> has the present’s <i>-ī-</i>: “you (pl.) are being found”.",
            "inveniēbāminī": "<i>Inveniēbāminī</i> has the tense sign <i>-iēbā-</i>: the imperfect, “you (pl.) were being found”."
          },
          clues: [
            { say: "Tomorrow is not the past: no <i>-iēbā-</i>.", eliminates: "inveniēbāminī" },
            { say: "“Will be”: the future’s <i>-iē-</i>, not the present’s <i>-ī-</i>.", eliminates: "invenīminī" }
          ],
          why: "Fourth conjugation: present <i>invenīminī</i>, future <b>inveniēminī</b>, “you (pl.) will be found”. <i>Crās</i>, “tomorrow”, fits." },
        { id: "c21-four-15", type: "choice", shuffle: true,
          prompt: "What does <i>dūcētur</i> mean?",
          options: meanings([["futpass.3s", "he / she / it will be led"], ["prespass.3s", "he / she / it is being led"], ["fut.3s", "he / she / it will lead"], ["futpass.3p", "they will be led"]]), answer: "futpass.3s",
          whyNot: {
            "prespass.3s": "“Is being led” is <i>dūcitur</i>. In a verb like <i>dūcō, dūcere</i> the long <i>-ē-</i> is the future.",
            "fut.3s": "“Will lead” is active: <i>dūcet</i>, with <b>-t</b>. The ending <b>-tur</b> is passive.",
            "futpass.3p": "“They will be led” is <i>dūcentur</i>, with <b>-ntur</b>."
          },
          clues: [
            { say: "<b>-tur</b> is “he / she / it”, not “they”.", eliminates: "futpass.3p" },
            { say: "<b>-tur</b> is passive: somebody else leads him, her or it.", eliminates: "fut.3s" }
          ],
          why: "<i>Dūcō, dūcere</i> is third: its long <i>-ē-</i> says the future, and <b>-tur</b> the passive “he / she / it”. So “he / she / it <b>will be led</b>”." },
        { id: "c21-four-16", type: "choice", shuffle: true,
          prompt: "What does <i>monētur</i> mean?",
          options: meanings([["prespass.3s", "he / she / it is being warned"], ["futpass.3s", "he / she / it will be warned"], ["pres.3s", "he / she / it warns"], ["impfpass.3s", "he / she / it was being warned"]]), answer: "prespass.3s",
          whyNot: {
            "futpass.3s": "“Will be warned” is <i>monēbitur</i>, with <i>-bi-</i>. In <i>moneō, monēre</i> the <i>-ē-</i> is the verb’s own.",
            "pres.3s": "“Warns” is active: <i>monet</i>, with <b>-t</b>. The ending <b>-tur</b> is passive.",
            "impfpass.3s": "“Was being warned” is <i>monēbātur</i>, with the tense sign <i>-bā-</i>."
          },
          clues: [
            { say: "<b>-tur</b> is passive: the warning comes to him, her or it.", eliminates: "pres.3s" },
            { say: "There is no tense sign <i>-bā-</i>.", eliminates: "impfpass.3s" }
          ],
          why: "<i>Moneō, monēre</i> is second: the <i>-ē-</i> is the verb’s own, so <i>-ētur</i> is now: “he / she / it <b>is warned, is being warned</b>”." }
      ]
    },
    /* ============================ FILE 6 ============================ */
    {
      id: "c21-when", n: 6, title: "Is Sent or Was Sent?", notebook: "c21-present-passive",
      blurb: "Ductus est: two words, and they look back.",
      briefing: [
        { mood: "wave",
          say: "Count the words, Detective. <i>Dūcitur</i> is one word: “<b>is</b> led”. <i>Ductus est</i> is two: “<b>was</b> led”." },
        { mood: "point",
          say: "Beside <i>ductus</i>, <i>est</i> does not mean “is”. The two words together say “was led” or “has been led”." },
        { mood: "think", show: "recap",
          say: "A one-word passive is present, imperfect or future: look before its ending. Two words with <i>est</i>, <i>sunt</i> or <i>sumus</i> are the perfect passive." },
        { mood: "point", point: "notebook", chart: "c21-present-passive",
          say: "The one-word forms are in your <b>Notebook</b>. And <i>ā</i> or <i>ab</i> still tells you <b>by whom</b>." },
        { mood: "search",
          say: "New: <i>casa</i> “cottage”, <i>fenestra</i> “window”. Now, is it going on, or is it over? Let’s find out." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "dūcitur, one word: “is led”" },
          { k: "verb", text: "dūcēbātur, one word: “was being led”" },
          { k: "verb", text: "ductus est, two words: “was led”" },
          { k: "abl", text: "ā patre: “by the father”" }
        ]
      },
      questions: [
        { id: "c21-when-1", type: "choice", shuffle: true, gap: true,
          prompt: "“Yesterday the ship <u>was sent</u> by the king.”" + GAP_PROMPT,
          words: [HERI(true), S(n("nāvis", "nom", "nāvis")), AB("ā"), n("rēge", "agent", "rēx"), T(P(ppv("missa est", "mittō", "was sent"), "."))],
          translation: "Yesterday the ship <b>was sent</b> by the king.",
          options: forms(["missa est", "missus est", "mittitur", "mīsit"]), answer: "missa est",
          whyNot: {
            "missus est": "<i>Missus est</i> is for a masculine noun. <i>Nāvis</i> is feminine.",
            "mittitur": "<i>Mittitur</i> is one word, the present: “is sent, is being sent”.",
            "mīsit": "<i>Mīsit</i> is active: “he / she / it sent”. The king sent; the ship did not."
          },
          clues: [
            { say: "The ship received the action: not an active form.", eliminates: "mīsit" },
            { say: "<i>Nāvis</i> is feminine: not a participle in <i>-us</i>.", eliminates: "missus est" }
          ],
          why: "“Was sent” is the perfect passive: a participle and a form of <i>sum</i>. <i>Nāvis</i> is feminine, so <b>missa est</b>. <i>Mittitur</i> is “is sent”." },
        { id: "c21-when-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The books <u>were left behind</u> in the cottage.”" + GAP_PROMPT,
          words: [S(n("Librī", "nom", "liber")), IN(), n("casā", "abl", "casa", { tag: "after in", g: "cottage" }), T(P(ppv("relictī sunt", "relinquō", "were left behind"), "."))],
          translation: "The books <b>were left behind</b> in the cottage.",
          options: forms(["relictī sunt", "relinquuntur", "relinquentur", "relīquērunt"]), answer: "relictī sunt",
          whyNot: {
            "relinquuntur": "<i>Relinquuntur</i> is one word, the present: “are left behind”.",
            "relinquentur": "<i>Relinquentur</i> has <i>-e-</i> before <b>-ntur</b>: the future, “will be left behind”.",
            "relīquērunt": "<i>Relīquērunt</i> is active: “they left behind”. Somebody left the books."
          },
          clues: [
            { say: "“Were”, not “will be”: not the future.", eliminates: "relinquentur" },
            { say: "The books did not leave anything: a passive form.", eliminates: "relīquērunt" }
          ],
          why: "Beside <i>relictī</i>, <i>sunt</i> does not say “are”: <b>relictī sunt</b> is “were left behind, have been left behind”. “Are left behind” is one word, <i>relinquuntur</i>." },
        { id: "c21-when-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The boys <u>are being sent</u> to the city.”" + GAP_PROMPT,
          words: [S(n("Puerī", "nom", "puer")), AD(), n("urbem", "acc", "urbs", { tag: "after ad" }), T(P(pv("mittuntur", "mittō", "are being sent"), "."))],
          translation: "The boys <b>are being sent</b> to the city.",
          options: forms(["mittuntur", "missī sunt", "mittunt", "mittentur"]), answer: "mittuntur",
          whyNot: {
            "missī sunt": "<i>Missī sunt</i> looks back: “were sent, have been sent”. It is over.",
            "mittunt": "<i>Mittunt</i> ends in <b>-nt</b>: the active, “they send”.",
            "mittentur": "<i>Mittentur</i> has <i>-e-</i> before <b>-ntur</b>: the future, “they will be sent”."
          },
          clues: [
            { say: "“Are being”, not “will be”: not the future.", eliminates: "mittentur" },
            { say: "Somebody sends the boys: a passive form.", eliminates: "mittunt" }
          ],
          why: "“Are being sent” is going on now: one word, <b>mittuntur</b>. <i>Missī sunt</i> has <i>sunt</i>, but it means “were sent”." },
        { id: "c21-when-4", type: "choice", shuffle: true,
          prompt: "“The gift <u>has been found</u>”: <i>Dōnum …</i> Which form of <i>inveniō</i> is it?",
          options: forms(["inventum est", "inventus est", "invenītur", "inveniētur"]), answer: "inventum est",
          whyNot: {
            "inventus est": "<i>Inventus est</i> is for a masculine noun. <i>Dōnum</i> is neuter.",
            "invenītur": "<i>Invenītur</i> is one word, the present: “is found, is being found”.",
            "inveniētur": "<i>Inveniētur</i> has <i>-iē-</i>: the future, “will be found”."
          },
          clues: [
            { say: "“Has been found” is over: not the future.", eliminates: "inveniētur" },
            { say: "“Has been”, not “is”: Latin needs two words.", eliminates: "invenītur" }
          ],
          why: "“Has been found” is the perfect passive, two words. Its participle agrees with <i>dōnum</i>, a neuter: <b>inventum est</b>." },
        { id: "c21-when-5", type: "choice", shuffle: true,
          prompt: "Which sentence says “The windows have been touched”?",
          options: forms(["Fenestrae tāctae sunt.", "Fenestrae tanguntur.", "Fenestrae tangēbantur.", "Fenestra tācta est."]), answer: "Fenestrae tāctae sunt.",
          whyNot: {
            "Fenestrae tanguntur.": "<i>Tanguntur</i> is the present: “The windows are being touched.”",
            "Fenestrae tangēbantur.": "<i>Tangēbantur</i> has the tense sign <i>-ēba-</i>: “The windows were being touched.”",
            "Fenestra tācta est.": "<i>Fenestra</i> is one window: “The window has been touched.”"
          },
          clues: [
            { say: "The windows are several: not <i>-a</i> with <i>est</i>.", eliminates: "Fenestra tācta est." },
            { say: "“Have been”, not “are being”.", eliminates: "Fenestrae tanguntur." }
          ],
          why: "<b>Tāctae sunt</b>, two words, looks back: “were touched, have been touched”. The one-word forms say “are being” and “were being”." },
        { id: "c21-when-6", type: "choice", shuffle: true,
          prompt: "Which form of <i>agō</i> means “you (sg.) <u>will be driven</u>”?",
          options: forms(["agēris", "ēgeris", "agēs", "ēgistī"]), answer: "agēris",
          whyNot: {
            "ēgeris": "<i>Ēgeris</i> stands on the perfect stem <i>ēg-</i>: “you (sg.) will have driven”.",
            "agēs": "<i>Agēs</i> ends in a lone <b>-s</b>: the active, “you (sg.) will drive”.",
            "ēgistī": "<i>Ēgistī</i> is the active perfect: “you (sg.) drove, you have driven”."
          },
          clues: [
            { say: "“Will be”, not “drove”: not the perfect.", eliminates: "ēgistī" },
            { say: "Somebody else drives: a passive ending.", eliminates: "agēs" }
          ],
          why: "Look at the stem. <i>Ag-</i> is the present’s: with the future’s <i>-ē-</i> and <b>-ris</b> it makes <b>agēris</b>. <i>Ēg-</i> is the perfect’s, and it is active." },
        { id: "c21-when-7", type: "choice", shuffle: true, gap: true,
          prompt: "“You (pl.) <u>are</u> always <u>heard</u> by the gods.”" + GAP_PROMPT,
          words: [AB("Ā"), n("deīs", "agent", "deus"), x("semper", "semper", "always"), T(P(pv("audīminī", "audiō", "you (pl.) are heard"), "."))],
          translation: "You (pl.) <b>are</b> always <b>heard</b> by the gods.",
          options: forms(["audīminī", "audiēminī", "audītis", "audīmur"]), answer: "audīminī",
          whyNot: {
            "audiēminī": "<i>Audiēminī</i> has <i>-iē-</i>: the future, “you (pl.) will be heard”.",
            "audītis": "<i>Audītis</i> ends in <b>-tis</b>: the active, “you (pl.) hear”.",
            "audīmur": "<i>Audīmur</i> ends in <b>-mur</b>: “we are heard”. The English says “you (pl.)”."
          },
          clues: [
            { say: "The English says “you (pl.)”: not an ending for “we”.", eliminates: "audīmur" },
            { say: "“Are”, not “will be”: no <i>-iē-</i>.", eliminates: "audiēminī" }
          ],
          why: "Fourth conjugation, present: the verb’s own <i>-ī-</i> and then <b>-minī</b>: <b>audīminī</b>, “you (pl.) are heard”." },
        { id: "c21-when-8", type: "choice", shuffle: true,
          prompt: "Which form says to several rogues, “You (pl.) are being caught”?",
          options: forms(["capiminī", "capiēminī", "capitis", "capimur"]), answer: "capiminī",
          whyNot: {
            "capiēminī": "<i>Capiēminī</i> has <i>-iē-</i>: the future, “you (pl.) will be caught”.",
            "capitis": "<i>Capitis</i> ends in <b>-tis</b>: the active, “you (pl.) catch”.",
            "capimur": "<i>Capimur</i> ends in <b>-mur</b>: “we are being caught”. The rogues say that!"
          },
          clues: [
            { say: "The rogues do not catch anyone: not the active.", eliminates: "capitis" },
            { say: "“Are being”, not “will be”: no <i>-iē-</i>.", eliminates: "capiēminī" }
          ],
          why: "The present of a verb like <i>capiō</i> has a short <i>-i-</i> before <b>-minī</b>: <b>capiminī</b>, “you (pl.) are being caught”." },
        { id: "c21-when-9", type: "choice", shuffle: true, gap: true,
          prompt: "“We <u>were being heard</u> by our friends.”" + GAP_PROMPT,
          words: [AB("Ab"), n("amīcīs", "agent", "amīcus"), A(n("nostrīs", "agent", "noster"), "amīcīs"), T(P(pv("audiēbāmur", "audiō", "we were being heard"), "."))],
          translation: "We <b>were being heard</b> by our friends.",
          options: forms(["audiēbāmur", "audiēbāmus", "audīmur", "audītī sumus"]), answer: "audiēbāmur",
          whyNot: {
            "audiēbāmus": "<i>Audiēbāmus</i> ends in <b>-mus</b>: the active, “we were hearing”.",
            "audīmur": "<i>Audīmur</i> has no tense sign: the present, “we are being heard”.",
            "audītī sumus": "<i>Audītī sumus</i> is two words, the perfect: “we were heard, we have been heard”."
          },
          clues: [
            { say: "“Were being heard” went on for a while: not the perfect’s two words.", eliminates: "audītī sumus" },
            { say: "“Were being”, not “are being”: the tense sign is <i>-iēbā-</i>.", eliminates: "audīmur" }
          ],
          why: "“Were being heard” is the imperfect: <i>-iēbā-</i> and then the passive <b>-mur</b>, <b>audiēbāmur</b>. “We were heard”, all done, is <i>audītī sumus</i>." },
        { id: "c21-when-10", type: "choice", shuffle: true, gap: true,
          prompt: "A rogue: “I <u>was being caught</u> by the consul, but I fled.”" + GAP_PROMPT,
          words: [AB("Ā"), n("cōnsule", "agent", "cōnsul"), T(P(pv("capiēbar", "capiō", "I was being caught"), ",")), x("sed", "sed", "but"), P(v("fūgī", "fugiō", "I fled"), ".")],
          translation: "I <b>was being caught</b> by the consul, but I fled.",
          options: forms(["capiēbar", "capiēbam", "capior", "capiar"]), answer: "capiēbar",
          whyNot: {
            "capiēbam": "<i>Capiēbam</i> ends in <b>-m</b>: the active, “I was catching”.",
            "capior": "<i>Capior</i> ends in <b>-or</b>: the present, “I am being caught”.",
            "capiar": "<i>Capiar</i> has <b>-ar</b>, with no <i>-iēba-</i>: the future, “I will be caught”."
          },
          clues: [
            { say: "“Was being”, not “will be”: look for a tense sign with a <i>b</i>.", eliminates: "capiar" },
            { say: "“Was”, not “am”: not the present’s <b>-or</b>.", eliminates: "capior" }
          ],
          why: "<i>-iēba-</i> and then <b>-r</b>, “I”: <b>capiēbar</b>. The imperfect tells what was going on when the rogue fled, <i>fūgī</i>." },
        { id: "c21-when-11", type: "choice", shuffle: true,
          prompt: "Which sentence says “We will not be caught”?",
          options: forms(["Nōn capiēmur.", "Nōn capiēmus.", "Nōn capimur.", "Nōn capientur."]), answer: "Nōn capiēmur.",
          whyNot: {
            "Nōn capiēmus.": "<i>Capiēmus</i> ends in <b>-mus</b>, the active: “We will not catch.”",
            "Nōn capimur.": "<i>Capimur</i> has a short <i>-i-</i>, the present: “We are not being caught.”",
            "Nōn capientur.": "<i>Capientur</i> ends in <b>-ntur</b>, “they”: “They will not be caught.”"
          },
          clues: [
            { say: "“We”: not the ending for “they”.", eliminates: "Nōn capientur." },
            { say: "“Will be”, not “are being”: the future has <i>-iē-</i>.", eliminates: "Nōn capimur." }
          ],
          why: "Verbs like <i>capiō</i> say “will be” with <i>-iē-</i>, and “we” receive the action: <b>-mur</b>. So <b>capiēmur</b>." },
        { id: "c21-when-12", type: "choice", shuffle: true, gap: true,
          prompt: "“My name is known <u>by the neighbor</u>.”" + GAP_PROMPT,
          words: [S(n("Nōmen", "nom", "nōmen")), A(n("meum", "nom", "meus"), "nōmen"), AB("ā"), T(n("vīcīnā", "agent", "vīcīna")), P(pv("scītur", "sciō", "is known"), ".")],
          translation: "My name is known <b>by the neighbor</b>.",
          options: forms(["vīcīnā", "vīcīnam", "vīcīnae", "vīcīnīs"]), answer: "vīcīnā",
          whyNot: {
            "vīcīnam": "<i>Vīcīnam</i> is the accusative, the direct object. A passive verb has none.",
            "vīcīnae": "<i>Vīcīnae</i> is “of / to the neighbor” or “the neighbors”. After <i>ā</i> stands the ablative.",
            "vīcīnīs": "<i>Vīcīnīs</i> is plural: “by the neighbors”."
          },
          clues: [
            { say: "<i>Ā</i> takes the ablative: not the form in <b>-am</b>.", eliminates: "vīcīnam" },
            { say: "The English says one neighbor.", eliminates: "vīcīnīs" }
          ],
          why: "The person by whom something is done stands in the ablative after <i>ā</i> or <i>ab</i>: <b>ā vīcīnā</b>, “by the neighbor” (a woman or a girl)." },
        { id: "c21-when-13", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>window</u> is being touched by the boy.” Which word fills the gap?",
          words: [AB("Ā"), n("puerō", "agent", "puer"), T(S(n("fenestra", "nom", "fenestra"))), P(pv("tangitur", "tangō", "is being touched"), ".")],
          translation: "The <b>window</b> is being touched by the boy.",
          options: forms(["fenestra", "porta", "rosa", "casa"]), answer: "fenestra",
          whyNot: {
            "porta": "<i>Porta</i> is a gate or an entrance.",
            "rosa": "<i>Rosa</i> is a rose.",
            "casa": "<i>Casa</i> is a house or a cottage. A window is only one part of it."
          },
          clues: [
            { say: "It is no flower.", eliminates: "rosa" },
            { say: "You look through it; you do not walk in through it.", eliminates: "porta" }
          ],
          why: "<b>Fenestra, fenestrae</b>, feminine, is “window”. It receives the action, so it is the subject of <i>tangitur</i>." },
        { id: "c21-when-14", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>cottage</u> has been left by the farmer.” Which word fills the gap?",
          words: [AB("Ab"), n("agricolā", "agent", "agricola"), T(S(n("casa", "nom", "casa", { g: "cottage" }))), P(ppv("relicta est", "relinquō", "has been left"), ".")],
          translation: "The <b>cottage</b> has been left by the farmer.",
          options: forms(["casa", "terra", "via", "fenestra"]), answer: "casa",
          whyNot: {
            "terra": "<i>Terra</i> is earth or land.",
            "via": "<i>Via</i> is a road or a way.",
            "fenestra": "<i>Fenestra</i> is a window: a cottage has some."
          },
          clues: [
            { say: "It is a place to live in, not a place to travel on.", eliminates: "via" },
            { say: "It is built by people: not the land itself.", eliminates: "terra" }
          ],
          why: "<b>Casa, casae</b>, “house, cottage, hut”, is feminine: so <i>relicta est</i> has <i>-a</i>. Two words, so “has been left”." }
      ]
    },
    /* ============================ FILE 7 ============================ */
    {
      id: "c21-words", n: 7, title: "Ships, Nations and New Words",
      blurb: "Ships, nations, Troy, and the neighbors.",
      briefing: [
        { mood: "wave",
          say: "New: <i>causa</i> “reason, cause”; <i>fīnis</i> “end”; <i>fīnēs</i> “territory”; <i>gēns</i> “clan, nation”; <i>mundus</i> “world”; <i>nāvis</i> “ship”; <i>salūs</i> “health”." },
        { mood: "point",
          say: "More: <i>Trōia</i> “Troy”; <i>vīcīnus, vīcīna</i> “neighbor”; <i>vulgus</i> “the common people”." },
        { mood: "think", show: "recap",
          say: "<i>Vulgus</i> ends in <i>-us</i>, but it is usually neuter, and only singular: <i>vulgus rēgem laudat</i>, “the common people praise the king”." },
        { mood: "point",
          say: "After a genitive, <i>causā</i> says “for the sake of”: <i>urbis causā</i>, “for the sake of the city”. The genitive comes first." },
        { mood: "search",
          say: "Let’s learn each word, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "fīnis (end); fīnēs (territory); gēns (clan)" },
          { k: "nom", text: "mundus (world); nāvis (ship); salūs (health)" },
          { k: "gen", text: "urbis causā (for the sake of the city)" },
          { k: "nom", text: "vulgus, n. (the common people): only singular" }
        ]
      },
      questions: [
        { id: "c21-words-1", type: "choice", shuffle: true,
          prompt: "Which word means “reason”?",
          options: forms(["causa", "casa", "cūra", "culpa"]), answer: "causa",
          whyNot: {
            "casa": "<i>Casa</i>, with no <i>u</i>, is “house, cottage”.",
            "cūra": "<i>Cūra</i> is “care, attention”.",
            "culpa": "<i>Culpa</i> is “fault, blame”."
          },
          clues: [
            { say: "<i>Cūra</i> is “care”.", eliminates: "cūra" },
            { say: "<i>Culpa</i> is “fault”.", eliminates: "culpa" }
          ],
          why: "<b>Causa, causae</b>, f., is “reason, cause”, and also a “case”, such as a judge’s or a detective’s. Without the <i>u</i>, <i>casa</i> is “cottage”." },
        { id: "c21-words-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The mother comes for the sake of <u>her son</u>.”" + GAP_PROMPT,
          words: [n("Māter", "nom", "māter"), T(n("fīliī", "gen", "fīlius")), n("causā", "abl", "causa", { g: "for the sake", tag: "with the genitive before it" }), P(v("venit", "veniō", "comes"), ".")],
          translation: "The mother comes for the sake of <b>her son</b>.",
          options: forms(["fīliī", "fīliō", "fīlium", "fīlius"]), answer: "fīliī",
          whyNot: {
            "fīliō": "<i>Fīliō</i> is “to / for the son” or “by / with the son”. We need “<b>of</b> her son”.",
            "fīlium": "<i>Fīlium</i> is the direct object. <i>Venit</i>, “comes”, takes none.",
            "fīlius": "<i>Fīlius</i> is the subject form. Here the mother comes."
          },
          clues: [
            { say: "The mother comes: she is the subject.", eliminates: "fīlius" },
            { say: "“Comes” has no direct object.", eliminates: "fīlium" }
          ],
          why: "<i>Causā</i> says “for the sake”; “<b>of</b> her son” is the genitive, and it stands first: <b>fīliī</b> <i>causā</i>." },
        { id: "c21-words-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>end</u> of the poem is beautiful.” Which word fills the gap?",
          words: [n("Carminis", "gen", "carmen"), T(n("fīnis", "nom", "fīnis")), v("est", "sum", "is"), P(A(n("pulcher", "nom", "pulcher"), "fīnis"), ".")],
          translation: "The <b>end</b> of the poem is beautiful.",
          options: forms(["fīnis", "auctor", "versus", "sēnsus"]), answer: "fīnis",
          whyNot: {
            "auctor": "<i>Auctor</i> is the author, the person who wrote it.",
            "versus": "<i>Versus</i> is one line of verse: it can stand anywhere in the poem.",
            "sēnsus": "<i>Sēnsus</i> is “feeling, sense”."
          },
          clues: [
            { say: "It is no person.", eliminates: "auctor" },
            { say: "<i>Sēnsus</i> is “feeling”.", eliminates: "sēnsus" }
          ],
          why: "<b>Fīnis, fīnis</b>, m., is “end, limit”: English “final” and “finish” come from it. It is masculine, so <i>pulcher</i>." },
        { id: "c21-words-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The king rules a large <u>territory</u>.” Which word fills the gap?",
          words: [n("Rēx", "nom", "rēx"), A(n("magnōs", "acc", "magnus", { g: "large" }), "fīnēs"), T(n("fīnēs", "acc", "fīnēs")), P(v("regit", "regō", "rules"), ".")],
          translation: "The king rules a large <b>territory</b>.",
          options: forms(["fīnēs", "fīnem", "montēs", "populōs"]), answer: "fīnēs",
          whyNot: {
            "fīnem": "<i>Fīnem</i> is one “end” or “limit”. And <i>magnōs</i> is plural.",
            "montēs": "<i>Montēs</i> are mountains.",
            "populōs": "<i>Populōs</i> is “peoples”: those who live there, not the land."
          },
          clues: [
            { say: "<i>Magnōs</i> is plural: its noun is plural too.", eliminates: "fīnem" },
            { say: "<i>Mōns</i> is “mountain”.", eliminates: "montēs" }
          ],
          why: "One <i>fīnis</i> is a limit. All the limits together, <b>fīnēs</b>, are “boundaries”, and so the land inside them: “territory”." },
        { id: "c21-words-5", type: "choice", shuffle: true,
          prompt: "Which word means “clan, nation”?",
          options: forms(["gēns, gentis, f.", "genus, generis, n.", "mēns, mentis, f.", "genū, genūs, n."]), answer: "gēns, gentis, f.",
          whyNot: {
            "genus, generis, n.": "<i>Genus</i> is “kind, type”.",
            "mēns, mentis, f.": "<i>Mēns</i> is “mind”: it goes like the word we need.",
            "genū, genūs, n.": "<i>Genū</i> is “knee”."
          },
          clues: [
            { say: "<i>Genū</i> is “knee”.", eliminates: "genū, genūs, n." },
            { say: "<i>Mēns</i> is “mind”.", eliminates: "mēns, mentis, f." }
          ],
          why: "<b>Gēns, gentis</b>, f., is “clan, nation, people”: an i-stem like <i>mēns</i>, so “of the nations” is <i>gentium</i>." },
        { id: "c21-words-6", type: "choice", shuffle: true, gap: true,
          prompt: "“There are many nations in the <u>world</u>.” Which word fills the gap?",
          words: [IN(true), T(n("mundō", "abl", "mundus", { tag: "after in" })), v("sunt", "sum", "are"), A(n("multae", "nom", "multus"), "gentēs"), P(n("gentēs", "nom", "gēns", { g: "nations" }), ".")],
          translation: "There are many nations in the <b>world</b>.",
          options: forms(["mundō", "monte", "agrō", "casā"]), answer: "mundō",
          whyNot: {
            "monte": "<i>Mōns</i> is “mountain”: “on the mountain”.",
            "agrō": "<i>Ager</i> is “field”: “in the field”.",
            "casā": "<i>Casa</i> is “cottage”: “in the cottage”."
          },
          clues: [
            { say: "Many nations do not fit in a cottage.", eliminates: "casā" },
            { say: "<i>Mōns</i> is “mountain”.", eliminates: "monte" }
          ],
          why: "<b>Mundus, mundī</b>, m., is “world, universe”. After <i>in</i>, “in”, stands the ablative: <i>in</i> <b>mundō</b>." },
        { id: "c21-words-7", type: "choice", shuffle: true,
          prompt: "Which form means “of the ships”?",
          options: forms(["nāvium", "nāvis", "nāvibus", "nautārum"]), answer: "nāvium",
          whyNot: {
            "nāvis": "<i>Nāvis</i> is one ship: “the ship” or “of the ship”.",
            "nāvibus": "<i>Nāvibus</i> is “to / for the ships” or “by / with the ships”: no “of”.",
            "nautārum": "<i>Nautārum</i> is “of the sailors”, from <i>nauta</i>."
          },
          clues: [
            { say: "<i>Nauta</i> is “sailor”.", eliminates: "nautārum" },
            { say: "Several ships: not the singular.", eliminates: "nāvis" }
          ],
          why: "<b>Nāvis, nāvis</b>, f., “ship”, is an i-stem like <i>cīvis</i>: “of the ships” has <b>-ium</b>, <b>nāvium</b>. English “navy” comes from it." },
        { id: "c21-words-8", type: "choice", shuffle: true,
          prompt: "Which word means “health, safety”?",
          options: forms(["salūs, salūtis, f.", "virtūs, virtūtis, f.", "laus, laudis, f.", "servitūs, servitūtis, f."]), answer: "salūs, salūtis, f.",
          whyNot: {
            "virtūs, virtūtis, f.": "<i>Virtūs</i> is “courage, virtue”.",
            "laus, laudis, f.": "<i>Laus</i> is “praise”.",
            "servitūs, servitūtis, f.": "<i>Servitūs</i> is “servitude”."
          },
          clues: [
            { say: "<i>Laus</i> is “praise”.", eliminates: "laus, laudis, f." },
            { say: "<i>Servitūs</i> is “servitude”.", eliminates: "servitūs, servitūtis, f." }
          ],
          why: "<b>Salūs, salūtis</b>, f., “health, safety”, goes like <i>virtūs, virtūtis</i>. It is also the “greeting” that wishes you health." },
        { id: "c21-words-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The poet wrote a poem about <u>Troy</u>.”" + GAP_PROMPT,
          words: [n("Poēta", "nom", "poēta"), DE("dē"), T(n("Trōiā", "abl", "Trōia", { tag: "after dē" })), n("carmen", "acc", "carmen"), P(v("scrīpsit", "scrībō", "wrote"), ".")],
          translation: "The poet wrote a poem about <b>Troy</b>.",
          options: forms(["Trōiā", "Trōiam", "Trōiae", "Graeciā"]), answer: "Trōiā",
          whyNot: {
            "Trōiam": "<i>Trōiam</i> is the accusative, the direct object. The poet wrote the poem, not Troy.",
            "Trōiae": "<i>Trōiae</i> is “of Troy” or “to / for Troy”. <i>Dē</i> takes the ablative.",
            "Graeciā": "<i>Graecia</i> is Greece."
          },
          clues: [
            { say: "<i>Dē</i> takes the ablative: not the form in <b>-am</b>.", eliminates: "Trōiam" },
            { say: "<i>Graecia</i> is Greece.", eliminates: "Graeciā" }
          ],
          why: "<b>Trōia, Trōiae</b>, f., is Troy, the city of Homer’s and Vergil’s poems. After <i>dē</i>, “about”, stands the ablative." },
        { id: "c21-words-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The common people <u>love</u> games.”" + GAP_PROMPT,
          words: [n("Vulgus", "nom", "vulgus"), n("lūdōs", "acc", "lūdus", { g: "games" }), T(P(v("amat", "amō", "love"), "."))],
          translation: "The common people <b>love</b> games.",
          options: forms(["amat", "amant", "amās", "amātur"]), answer: "amat",
          whyNot: {
            "amant": "<i>Amant</i> wants a plural subject. <i>Vulgus</i> is singular.",
            "amās": "<i>Amās</i> is “you (sg.) love”.",
            "amātur": "<i>Amātur</i> is passive: “is loved”."
          },
          clues: [
            { say: "The people love; they are not loved.", eliminates: "amātur" },
            { say: "Nobody says “you” here.", eliminates: "amās" }
          ],
          why: "English counts many people. Latin <i>vulgus</i> is singular, so <b>amat</b>. And it is neuter, though it ends in <b>-us</b>: <i>magnum vulgus</i>." },
        { id: "c21-words-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The king comes <u>for the sake</u> of peace.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), n("pācis", "gen", "pāx"), T(n("causā", "abl", "causa", { g: "for the sake", tag: "with the genitive before it" })), P(v("venit", "veniō", "comes"), ".")],
          translation: "The king comes <b>for the sake</b> of peace.",
          options: forms(["causā", "causa", "causam", "causae"]), answer: "causā",
          whyNot: {
            "causa": "<i>Causa</i>, with a short <i>-a</i>, is the subject form, “a reason”. Here the king comes.",
            "causam": "<i>Causam</i> is the direct object. <i>Venit</i>, “comes”, takes none.",
            "causae": "<i>Causae</i> is “of / to / for a reason”, or “reasons”. “For the sake” is the ablative, with a long <i>-ā</i>."
          },
          clues: [
            { say: "“Comes” has no direct object.", eliminates: "causam" },
            { say: "The king comes: he is the subject.", eliminates: "causa" }
          ],
          why: "“For the sake of” is the ablative of <i>causa</i>, with a long <i>-ā</i>: <b>causā</b>. The genitive stands before it: <i>pācis causā</i>." },
        { id: "c21-words-12", type: "choice", shuffle: true, gap: true,
          prompt: "“The health of my son is <u>good</u>.”" + GAP_PROMPT,
          words: [n("Salūs", "nom", "salūs"), n("fīliī", "gen", "fīlius"), A(n("meī", "gen", "meus"), "fīliī"), v("est", "sum", "is"), T(P(A(n("bona", "nom", "bonus"), "Salūs"), "."))],
          translation: "The health of my son is <b>good</b>.",
          options: forms(["bona", "bonus", "bonum", "bonae"]), answer: "bona",
          whyNot: {
            "bonus": "<i>Bonus</i> is masculine: it would go with <i>fīlius</i>. <i>Salūs</i>, the health, is feminine.",
            "bonum": "<i>Bonum</i> is neuter, or the direct object form. <i>Salūs</i> is a feminine subject.",
            "bonae": "<i>Bonae</i> is a plural, or “of / to / for the good”. The health is one, and the subject."
          },
          clues: [
            { say: "The health is one: not a plural.", eliminates: "bonae" },
            { say: "<i>Salūs, salūtis</i> is not neuter.", eliminates: "bonum" }
          ],
          why: "What is good? The health: <b>salūs, salūtis</b>, f., feminine like <i>virtūs</i>. So <b>bona</b>. <i>Fīliī meī</i> only says whose health it is." },
        { id: "c21-words-13", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>whole</u> crowd is being heard.”" + GAP_PROMPT,
          words: [T(A(n("Tōtum", "nom", "tōtus", { g: "whole" }), "vulgus")), S(n("vulgus", "nom", "vulgus", { g: "the common people, crowd" })), P(pv("audītur", "audiō", "is being heard"), ".")],
          translation: "The <b>whole</b> crowd is being heard.",
          options: forms(["tōtum", "tōta", "tōtī", "tōtō"]), answer: "tōtum",
          whyNot: {
            "tōta": "<i>Tōta</i> is feminine, or a neuter plural. <i>Vulgus</i> is neither.",
            "tōtī": "<i>Tōtī</i> is a masculine plural, or “to / for the whole”. <i>Audītur</i> is singular.",
            "tōtō": "<i>Tōtō</i> is the ablative: “by / with / in the whole”. Here the crowd is the subject."
          },
          clues: [
            { say: "The crowd is the subject: not the ablative.", eliminates: "tōtō" },
            { say: "<i>Audītur</i> is singular: its subject is one.", eliminates: "tōtī" }
          ],
          why: "<b>Vulgus, vulgī</b> ends in <i>-us</i>, but it is usually <b>neuter</b>, and it has no plural: <i>tōtum vulgus audītur</i>." },
        { id: "c21-words-14", type: "choice", shuffle: true,
          prompt: "Which word means “the common people”?",
          options: forms(["vulgus, vulgī, n.", "mundus, mundī, m.", "genus, generis, n.", "versus, versūs, m."]), answer: "vulgus, vulgī, n.",
          whyNot: {
            "mundus, mundī, m.": "<i>Mundus</i> is “world, universe”.",
            "genus, generis, n.": "<i>Genus</i> is “kind, type”.",
            "versus, versūs, m.": "<i>Versus</i> is a “line of verse”."
          },
          clues: [
            { say: "<i>Genus</i> is “kind, type”.", eliminates: "genus, generis, n." },
            { say: "<i>Versus</i> is a “line of verse”.", eliminates: "versus, versūs, m." }
          ],
          why: "<b>Vulgus, vulgī</b>, n. (sometimes m.), is “the common people, mob, rabble”. The English word “vulgar” comes from it." },
        { id: "c21-words-15", type: "choice", shuffle: true,
          prompt: "Which word means “neighbor”?",
          options: forms(["vīcīna", "victōria", "vīta", "via"]), answer: "vīcīna",
          whyNot: {
            "victōria": "<i>Victōria</i> is “victory”.",
            "vīta": "<i>Vīta</i> is “life”.",
            "via": "<i>Via</i> is “road, way”."
          },
          clues: [
            { say: "<i>Via</i> is “road, way”.", eliminates: "via" },
            { say: "<i>Vīta</i> is “life”.", eliminates: "vīta" }
          ],
          why: "<b>Vīcīna, vīcīnae</b>, f., is a neighbor who is a woman; a man is <b>vīcīnus, vīcīnī</b>, m. English “vicinity” comes from them." }
      ]
    },
    /* ============================ FILE 8 ============================ */
    {
      id: "c21-deeds", n: 8, title: "Touch, Leave, Know: New Verbs",
      blurb: "Seven new verbs, a rough road, and “again”.",
      briefing: [
        { mood: "wave",
          say: "The verbs: <i>contineō</i> “contain”; <i>iubeō</i> “order”; <i>labōrō</i> “work”; <i>rapiō</i> “snatch”; <i>relinquō</i> “leave”; <i>sciō</i> “know”; <i>tangō</i> “touch”." },
        { mood: "point",
          say: "More: <i>asper</i> “rough, harsh”; <i>atque</i>, or short <i>ac</i>, “and also”; <i>iterum</i> “again”." },
        { mood: "think", show: "recap",
          say: "Learn four parts: <i>relinquō, relinquere, relīquī, relictum</i>. The third makes <i>relīquit</i>, “he / she / it left”; the fourth <i>relictus est</i>, “he was left”." },
        { mood: "point",
          say: "<i>Iubeō</i> takes the person and an infinitive, as English does: <i>nautam manēre iubet</i>, “he / she / it orders the sailor to stay”." },
        { mood: "search",
          say: "Let’s find the right part, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "tangō: tetigī (touched), tāctum" },
          { k: "verb", text: "relinquō: relīquī (left), relictum" },
          { k: "verb", text: "rapiō: rapuī (snatched), raptum" },
          { k: "verb", text: "iubeō: iussī (ordered), iussum" },
          { k: "verb", text: "sciō: scīvī (knew), scītum" }
        ]
      },
      questions: [
        { id: "c21-deeds-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The road to the mountain is <u>rough</u>.”" + GAP_PROMPT,
          words: [n("Via", "nom", "via"), AD(), n("montem", "acc", "mōns", { tag: "after ad" }), v("est", "sum", "is"), T(P(A(n("aspera", "nom", "asper"), "Via"), "."))],
          translation: "The road to the mountain is <b>rough</b>.",
          options: forms(["aspera", "asper", "dextra", "pulchra"]), answer: "aspera",
          whyNot: {
            "asper": "<i>Asper</i> is masculine. <i>Via</i>, “road”, is feminine.",
            "dextra": "<i>Dextra</i> is “right, right-hand”, from <i>dexter</i>.",
            "pulchra": "<i>Pulchra</i> is “beautiful”."
          },
          clues: [
            { say: "<i>Pulchra</i> is “beautiful”.", eliminates: "pulchra" },
            { say: "<i>Dexter</i> is “right-hand”.", eliminates: "dextra" }
          ],
          why: "<i>Asper, aspera, asperum</i>, “rough, harsh”, keeps its <i>e</i>, as <i>līber, lībera</i> does: <b>aspera</b>. <i>Dexter, dextra</i> drops it." },
        { id: "c21-deeds-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The city is large <u>and also</u> beautiful.” Which word fills the gap?",
          words: [n("Urbs", "nom", "urbs"), v("est", "sum", "is"), A(n("magna", "nom", "magnus", { g: "large" }), "Urbs"), T(x("atque", "atque", "and also")), P(A(n("pulchra", "nom", "pulcher"), "Urbs"), ".")],
          translation: "The city is large <b>and also</b> beautiful.",
          options: forms(["atque", "aut", "sed", "neque"]), answer: "atque",
          whyNot: {
            "aut": "<i>Aut</i> is “or”.",
            "sed": "<i>Sed</i> is “but”.",
            "neque": "<i>Neque</i> is “and not, nor”: then the city would not be beautiful."
          },
          clues: [
            { say: "<i>Aut</i> is “or”: here both are true.", eliminates: "aut" },
            { say: "<i>Neque</i> is “and not”.", eliminates: "neque" }
          ],
          why: "<b>Atque</b> is “and also, and even”: it joins more strongly than <i>et</i>. Before a consonant it is often short: <i>ac</i>." },
        { id: "c21-deeds-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl is reading the letter <u>again</u>.” Which word fills the gap?",
          words: [n("Puella", "nom", "puella"), n("litterās", "acc", "litterae"), T(x("iterum", "iterum", "again")), P(v("legit", "legō", "is reading"), ".")],
          translation: "The girl is reading the letter <b>again</b>.",
          options: forms(["iterum", "etiam", "semper", "numquam"]), answer: "iterum",
          whyNot: {
            "etiam": "<i>Etiam</i> is “even, also”.",
            "semper": "<i>Semper</i> is “always”.",
            "numquam": "<i>Numquam</i> is “never”."
          },
          clues: [
            { say: "<i>Numquam</i> is “never”.", eliminates: "numquam" },
            { say: "<i>Semper</i> is “always”.", eliminates: "semper" }
          ],
          why: "<b>Iterum</b> is “again, a second time”. It is an adverb: it goes with the verb and never changes its ending." },
        { id: "c21-deeds-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl <u>touched</u> the water with her hand.”" + GAP_PROMPT,
          words: [n("Puella", "nom", "puella"), n("aquam", "acc", "aqua"), n("manū", "means", "manus"), T(P(v("tetigit", "tangō", "touched"), "."))],
          translation: "The girl <b>touched</b> the water with her hand.",
          options: forms(["tetigit", "timuit", "tenuit", "tangit"]), answer: "tetigit",
          whyNot: {
            "timuit": "<i>Timuit</i> is “he / she / it feared”, from <i>timeō</i>.",
            "tenuit": "<i>Tenuit</i> is “he / she / it held”, from <i>teneō</i>.",
            "tangit": "<i>Tangit</i> is the present: “he / she / it touches”."
          },
          clues: [
            { say: "“Touched”, not “touches”.", eliminates: "tangit" },
            { say: "<i>Timeō</i> is “fear”.", eliminates: "timuit" }
          ],
          why: "<i>Tangō, tangere</i>, <b>tetigī</b>, <i>tāctum</i>, “touch”: the perfect doubles its beginning, <i>te-tig-</i>, and loses the <i>n</i>." },
        { id: "c21-deeds-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailors <u>left</u> the ship.”" + GAP_PROMPT,
          words: [n("Nautae", "nom", "nauta"), n("nāvem", "acc", "nāvis"), T(P(v("relīquērunt", "relinquō", "left"), "."))],
          translation: "The sailors <b>left</b> the ship.",
          options: forms(["relīquērunt", "relinquunt", "rēxērunt", "mīsērunt"]), answer: "relīquērunt",
          whyNot: {
            "relinquunt": "<i>Relinquunt</i> is the present: “they leave, they are leaving”.",
            "rēxērunt": "<i>Rēxērunt</i> is “they guided, they ruled”, from <i>regō</i>.",
            "mīsērunt": "<i>Mīsērunt</i> is “they sent”, from <i>mittō</i>."
          },
          clues: [
            { say: "“Left” is over: not the present.", eliminates: "relinquunt" },
            { say: "<i>Mittō</i> is “send”.", eliminates: "mīsērunt" }
          ],
          why: "<i>Relinquō, relinquere</i>, <b>relīquī</b>, <i>relictum</i>, “leave behind, leave”: only the present system has the <i>n</i>." },
        { id: "c21-deeds-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher <u>ordered</u> the boys to read.”" + GAP_PROMPT,
          words: [n("Magister", "nom", "magister"), n("puerōs", "acc", "puer"), v("legere", "legō", "to read", { tag: "infinitive" }), T(P(v("iussit", "iubeō", "ordered"), "."))],
          translation: "The teacher <b>ordered</b> the boys to read.",
          options: forms(["iussit", "iubet", "iūnxit", "mīsit"]), answer: "iussit",
          whyNot: {
            "iubet": "<i>Iubet</i> is the present: “he / she / it orders”.",
            "iūnxit": "<i>Iūnxit</i> is “he / she / it joined”, from <i>iungō</i>.",
            "mīsit": "<i>Mīsit</i> is “he / she / it sent”, from <i>mittō</i>."
          },
          clues: [
            { say: "<i>Iungō</i> is “join”.", eliminates: "iūnxit" },
            { say: "“Ordered”, not “orders”.", eliminates: "iubet" }
          ],
          why: "<i>Iubeō, iubēre</i>, <b>iussī</b>, <i>iussum</i>, “order”. As in English, it takes the person and an infinitive: <i>puerōs legere</i>." },
        { id: "c21-deeds-7", type: "choice", shuffle: true, gap: true,
          prompt: "“My book <u>was snatched</u> by the neighbor.”" + GAP_PROMPT,
          words: [S(n("Liber", "nom", "liber")), A(n("meus", "nom", "meus"), "Liber"), AB("ā"), n("vīcīnō", "agent", "vīcīnus"), T(P(ppv("raptus est", "rapiō", "was snatched"), "."))],
          translation: "My book <b>was snatched</b> by the neighbor.",
          options: forms(["raptus est", "rapitur", "rapuit", "relictus est"]), answer: "raptus est",
          whyNot: {
            "rapitur": "<i>Rapitur</i> is the present: “is snatched”.",
            "rapuit": "<i>Rapuit</i> is active: “he / she / it snatched”. The book did not snatch.",
            "relictus est": "<i>Relictus est</i> is “was left behind”, from <i>relinquō</i>."
          },
          clues: [
            { say: "The neighbor did not leave the book, but took it.", eliminates: "relictus est" },
            { say: "“Was snatched”, not “is snatched”.", eliminates: "rapitur" }
          ],
          why: "<i>Rapiō, rapere, rapuī</i>, <b>raptum</b>, “snatch, carry away”: the fourth part makes the perfect passive, <b>raptus est</b>." },
        { id: "c21-deeds-8", type: "choice", shuffle: true, gap: true,
          prompt: "“They always <u>knew</u> the truth.”" + GAP_PROMPT,
          words: [x("Semper", "semper", "always"), n("vēritātem", "acc", "vēritās"), T(P(v("scīvērunt", "sciō", "they knew"), "."))],
          translation: "They always <b>knew</b> the truth.",
          options: forms(["scīvērunt", "sciunt", "scrīpsērunt", "sēnsērunt"]), answer: "scīvērunt",
          whyNot: {
            "sciunt": "<i>Sciunt</i> is the present: “they know”.",
            "scrīpsērunt": "<i>Scrīpsērunt</i> is “they wrote”, from <i>scrībō</i>.",
            "sēnsērunt": "<i>Sēnsērunt</i> is “they felt”, from <i>sentiō</i>."
          },
          clues: [
            { say: "“Knew”, not “know”.", eliminates: "sciunt" },
            { say: "<i>Scrībō</i> is “write”.", eliminates: "scrīpsērunt" }
          ],
          why: "<i>Sciō, scīre</i>, <b>scīvī</b>, <i>scītum</i>, “know”: fourth conjugation, as <i>audiō, audīre, audīvī, audītum</i>. English “science” comes from it." },
        { id: "c21-deeds-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The little book <u>contained</u> many poems.”" + GAP_PROMPT,
          words: [n("Libellus", "nom", "libellus"), A(n("multa", "acc", "multus"), "carmina"), n("carmina", "acc", "carmen"), T(P(v("continuit", "contineō", "contained"), "."))],
          translation: "The little book <b>contained</b> many poems.",
          options: forms(["continuit", "continet", "continētur", "timuit"]), answer: "continuit",
          whyNot: {
            "continet": "<i>Continet</i> is the present: “he / she / it contains”.",
            "continētur": "<i>Continētur</i> is passive: “is contained”. The book contains the poems.",
            "timuit": "<i>Timuit</i> is “he / she / it feared”, from <i>timeō</i>."
          },
          clues: [
            { say: "A book does not fear its poems.", eliminates: "timuit" },
            { say: "“Contained”, not “contains”.", eliminates: "continet" }
          ],
          why: "<i>Contineō, continēre</i>, <b>continuī</b>, <i>contentum</i>, “hold together, contain”: it is <i>teneō, tenuī</i>, “hold”, with <i>con-</i>, “together”." },
        { id: "c21-deeds-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The farmers <u>worked</u> with their sons.”" + GAP_PROMPT,
          words: [n("Agricolae", "nom", "agricola"), CUM(), n("fīliīs", "accomp", "fīlius"), T(P(v("labōrāvērunt", "labōrō", "worked"), "."))],
          translation: "The farmers <b>worked</b> with their sons.",
          options: forms(["labōrāvērunt", "laudāvērunt", "labōrant", "labōrābunt"]), answer: "labōrāvērunt",
          whyNot: {
            "laudāvērunt": "<i>Laudāvērunt</i> is “they praised”, from <i>laudō</i>.",
            "labōrant": "<i>Labōrant</i> is the present: “they work”.",
            "labōrābunt": "<i>Labōrābunt</i> has the tense sign <i>-bu-</i>: the future, “they will work”."
          },
          clues: [
            { say: "“Worked”, not “will work”.", eliminates: "labōrābunt" },
            { say: "<i>Laudō</i> is “praise”.", eliminates: "laudāvērunt" }
          ],
          why: "<i>Labōrō, labōrāre</i>, <b>labōrāvī</b>, <i>labōrātum</i>, “work”, goes like <i>laudō</i>. English “laboratory” comes from it." },
        { id: "c21-deeds-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The end of the road is <u>rough</u>.”" + GAP_PROMPT,
          words: [n("Fīnis", "nom", "fīnis"), n("viae", "gen", "via"), v("est", "sum", "is"), T(P(A(n("asper", "nom", "asper", { g: "rough" }), "Fīnis"), "."))],
          translation: "The end of the road is <b>rough</b>.",
          options: forms(["asper", "aspera", "asperum", "asperōs"]), answer: "asper",
          whyNot: {
            "aspera": "<i>Aspera</i> is feminine: it would go with <i>via</i>. Here the <b>end</b> is rough.",
            "asperum": "<i>Asperum</i> is neuter, or the direct object form. <i>Fīnis</i> is a masculine subject.",
            "asperōs": "<i>Asperōs</i> is a plural, and the direct object form. The end is one, and the subject."
          },
          clues: [
            { say: "The end is one: not a plural.", eliminates: "asperōs" },
            { say: "<i>Fīnis, fīnis</i> is not neuter.", eliminates: "asperum" }
          ],
          why: "What is rough? The end: <b>fīnis, fīnis</b>, m., masculine. So <b>asper</b>. <i>Viae</i>, “of the road”, only says the end of what." },
        { id: "c21-deeds-12", type: "choice", shuffle: true, gap: true,
          prompt: "“The king loves peace <u>and also</u> freedom.” Which word fills the gap?",
          words: [n("Rēx", "nom", "rēx"), n("pācem", "acc", "pāx"), T(x("ac", "atque", "and also")), n("lībertātem", "acc", "lībertās", { g: "freedom" }), P(v("amat", "amō", "loves"), ".")],
          translation: "The king loves peace <b>and also</b> freedom.",
          options: forms(["ac", "at", "ad", "ab"]), answer: "ac",
          whyNot: {
            "at": "<i>At</i> is “but”: a stronger word than <i>sed</i>.",
            "ad": "<i>Ad</i> is “to, toward”. Here the king loves two things.",
            "ab": "<i>Ab</i> is “from” or “by”, and takes the ablative: <i>lībertāte</i>."
          },
          clues: [
            { say: "<i>Ab</i> is “from” or “by”.", eliminates: "ab" },
            { say: "<i>Ad</i> is “to” or “toward”.", eliminates: "ad" }
          ],
          why: "<b>Ac</b> is the short form of <i>atque</i>, “and also”. It stands only before a consonant, as here before <i>lībertātem</i>." },
        { id: "c21-deeds-13", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy <u>has been ordered</u> by his mother to read.”" + GAP_PROMPT,
          words: [S(n("Puer", "nom", "puer")), AB("ā"), n("mātre", "agent", "māter"), v("legere", "legō", "to read", { tag: "infinitive" }), T(P(ppv("iussus est", "iubeō", "has been ordered"), "."))],
          translation: "The boy <b>has been ordered</b> by his mother to read.",
          options: forms(["iussus est", "iubētur", "iussit", "iussī sunt"]), answer: "iussus est",
          whyNot: {
            "iubētur": "<i>Iubētur</i> is one word, the present: “is ordered, is being ordered”.",
            "iussit": "<i>Iussit</i> is active: “he / she / it ordered”. The boy gave no order.",
            "iussī sunt": "<i>Iussī sunt</i> is several: “they have been ordered”. The boy is one."
          },
          clues: [
            { say: "One boy: not a form with <i>sunt</i>.", eliminates: "iussī sunt" },
            { say: "The order came to the boy: not an active form.", eliminates: "iussit" }
          ],
          why: "<i>Iubeō, iubēre, iussī</i>, <b>iussum</b>: the fourth part makes <b>iussus est</b>, “has been ordered”. What to do is an infinitive: <i>legere</i>." },
        { id: "c21-deeds-14", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy <u>snatched</u> the roses.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), n("rosās", "acc", "rosa"), T(P(v("rapuit", "rapiō", "snatched"), "."))],
          translation: "The boy <b>snatched</b> the roses.",
          options: forms(["rapuit", "rapit", "rapiet", "rapuērunt"]), answer: "rapuit",
          whyNot: {
            "rapit": "<i>Rapit</i> is the present: “he / she / it snatches”.",
            "rapiet": "<i>Rapiet</i> is the future: “he / she / it will snatch”.",
            "rapuērunt": "<i>Rapuērunt</i> is “they snatched”: several people. Here one boy did it."
          },
          clues: [
            { say: "“Snatched” is over: not the future.", eliminates: "rapiet" },
            { say: "One boy: not a form for “they”.", eliminates: "rapuērunt" }
          ],
          why: "<i>Rapiō, rapere</i>, <b>rapuī</b>, <i>raptum</i>, “snatch, seize”: the perfect has <i>-u-</i>, as <i>tenuī</i> has. So <b>rapuit</b>, “he snatched”." }
      ]
    },
    /* ============================ FILE 9 ============================ */
    {
      id: "c21-final", n: 9, title: "Final Files: Chapter 21", notebook: "c21-present-passive",
      blurb: "Every ending, three tenses, and some rogues.",
      briefing: [
        { mood: "wave",
          say: "The last file of chapter 21, Detective. The rogues have a plan, and every ending is a clue." },
        { mood: "point",
          say: "First the ending: <b>who</b>? Then the letters before it: now, then, or still to come?" },
        { mood: "think", show: "recap",
          say: "At <i>-ētur</i>, ask the verb’s family: in the second conjugation “is …”, in the third “will be …”." },
        { mood: "point", point: "notebook", chart: "c21-present-passive",
          say: "The three new charts are in your <b>Notebook</b>." },
        { mood: "search",
          say: "Let’s close the chapter." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "-ēbā-, -iēbā-: “was being”" },
          { k: "verb", text: "agar, agētur: “will be driven”" },
          { k: "verb", text: "mittī, invenīrī: “to be sent, to be found”" },
          { k: "verb", text: "ductus est, two words: “was led”" }
        ]
      },
      questions: [
        { id: "c21-final-1", type: "choice", shuffle: true, gap: true,
          prompt: "A rogue: “Our plans <u>are known</u> by the consul!”" + GAP_PROMPT,
          words: [S(n("Cōnsilia", "nom", "cōnsilium", { g: "plans" })), A(n("nostra", "nom", "noster"), "Cōnsilia"), AB("ā"), n("cōnsule", "agent", "cōnsul"), T(P(pv("sciuntur", "sciō", "are known"), "!"))],
          translation: "Our plans <b>are known</b> by the consul!",
          options: forms(["sciuntur", "sciunt", "scientur", "sciēbantur"]), answer: "sciuntur",
          whyNot: {
            "sciunt": "<i>Sciunt</i> ends in <b>-nt</b>: the active, “they know”. Plans know nothing.",
            "scientur": "<i>Scientur</i> has <i>-ie-</i>: the future, “will be known”.",
            "sciēbantur": "<i>Sciēbantur</i> has the tense sign <i>-iēba-</i>: “were being known, used to be known”."
          },
          clues: [
            { say: "The consul knows; the plans are known: a passive ending.", eliminates: "sciunt" },
            { say: "“Are”, not “will be”.", eliminates: "scientur" }
          ],
          why: "Fourth conjugation, present, “they”: <i>-iu-</i> and then <b>-ntur</b>, <b>sciuntur</b>. <i>Cōnsilia</i> is a neuter plural." },
        { id: "c21-final-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The city <u>used to be ruled</u> by a queen.”" + GAP_PROMPT,
          words: [S(n("Urbs", "nom", "urbs")), AB("ā"), n("rēgīnā", "agent", "rēgīna"), T(P(pv("regēbātur", "regō", "used to be ruled"), "."))],
          translation: "The city <b>used to be ruled</b> by a queen.",
          options: forms(["regēbātur", "regēbat", "regitur", "regētur"]), answer: "regēbātur",
          whyNot: {
            "regēbat": "<i>Regēbat</i> ends in <b>-t</b>: the active, “he / she / it used to rule”.",
            "regitur": "<i>Regitur</i> has a short <i>-i-</i>: the present, “is ruled”.",
            "regētur": "<i>Regētur</i> has only a long <i>-ē-</i>: the future, “will be ruled”."
          },
          clues: [
            { say: "The city does not rule: not the active <b>-t</b>.", eliminates: "regēbat" },
            { say: "“Used to be” is past: not the future.", eliminates: "regētur" }
          ],
          why: "“Used to be ruled” is the imperfect: <i>-ēbā-</i> and then <b>-tur</b>, <b>regēbātur</b>. Without <i>-bā-</i> it would be the future, <i>regētur</i>." },
        { id: "c21-final-3", type: "choice", shuffle: true,
          prompt: "Which form fills the empty row of this chart of <i>inveniō, invenīre</i>, “find”?",
          chart: chart("The <b>future passive</b> of <i>inveniō</i>", ["inveniar", "inveniēris", "inveniētur", "inveniēmur", "inveniēminī", "invenientur"], "3s",
            { caption: "The future passive of inveniō", tense: "futpass", verb: "ch10-invenio" }),
          options: forms(["inveniētur", "inveniet", "invenītur", "inveniēbātur"]), answer: "inveniētur",
          whyNot: {
            "inveniet": "<i>Inveniet</i> ends in <b>-t</b>: the active. Every row of this chart is passive.",
            "invenītur": "<i>Invenītur</i> has the present’s <i>-ī-</i>: “is found”.",
            "inveniēbātur": "<i>Inveniēbātur</i> has the tense sign <i>-iēbā-</i>: the imperfect."
          },
          clues: [
            { say: "No other row has a <i>b</i>.", eliminates: "inveniēbātur" },
            { say: "The row above ends in <b>-ris</b>: every ending here is passive.", eliminates: "inveniet" }
          ],
          why: "After <b>-ar</b> for “I”, the future has <i>-iē-</i>, short only in “they”: <b>inveniētur</b>, “he / she / it will be found”." },
        { id: "c21-final-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy <u>is being taught</u> by his sister.” (<i>doceō, docēre</i>)" + GAP_PROMPT,
          words: [S(n("Puer", "nom", "puer")), AB("ā"), n("sorōre", "agent", "soror"), T(P(pv("docētur", "doceō", "is being taught"), "."))],
          translation: "The boy <b>is being taught</b> by his sister.",
          options: forms(["docētur", "docēbitur", "docet", "docēbātur"]), answer: "docētur",
          whyNot: {
            "docēbitur": "<i>Docēbitur</i> has the tense sign <i>-bi-</i>: the future, “will be taught”.",
            "docet": "<i>Docet</i> ends in <b>-t</b>: the active, “he / she / it teaches”.",
            "docēbātur": "<i>Docēbātur</i> has the tense sign <i>-bā-</i>: “was being taught”."
          },
          clues: [
            { say: "“Is being”, not “was being”.", eliminates: "docēbātur" },
            { say: "His sister teaches: the boy receives it.", eliminates: "docet" }
          ],
          why: "<i>Docēre</i> has a long <i>-ē-</i> of its own: second conjugation. So <b>docētur</b> is the present, and “will be taught” needs <i>-bi-</i>." },
        { id: "c21-final-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The conspirators cannot <u>be caught</u>.”" + GAP_PROMPT,
          words: [S(n("Coniūrātī", "nom", "coniūrātī")), T(inf("capī", "capiō", "to be caught")), NON(), P(v("possunt", "possum", "can"), ".")],
          translation: "The conspirators cannot <b>be caught</b>.",
          options: forms(["capī", "capere", "cēpī", "capiuntur"]), answer: "capī",
          whyNot: {
            "capere": "<i>Capere</i> is the active infinitive, “to catch”. The rogues catch nobody.",
            "cēpī": "<i>Cēpī</i> is the perfect, on the stem <i>cēp-</i>: “I caught”.",
            "capiuntur": "<i>Capiuntur</i> is “they are being caught”. <i>Possunt</i> takes an infinitive."
          },
          clues: [
            { say: "<i>Possunt</i>, “can”, takes an infinitive: no personal ending.", eliminates: "capiuntur" },
            { say: "“Be caught”, not “catch”.", eliminates: "capere" }
          ],
          why: "<i>Capere</i>, “to catch”; <b>capī</b>, “to be caught”: a verb like <i>capiō</i> puts just <i>-ī</i> on its stem, as <i>mittō</i> does: <i>mittī</i>." },
        { id: "c21-final-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The poem is being written <u>by hand</u>.” Which words fill the gap?",
          words: [S(n("Carmen", "nom", "carmen")), T(n("manū", "means", "manus")), P(pv("scrībitur", "scrībō", "is being written"), ".")],
          translation: "The poem is being written <b>by hand</b>.",
          options: forms(["manū", "ā manū", "manum", "manus"]), answer: "manū",
          whyNot: {
            "ā manū": "Here <i>ā</i> would name the <b>person</b> who does it. A hand is only the tool.",
            "manum": "<i>Manum</i> is the accusative, the direct object. A passive verb has none.",
            "manus": "<i>Manus</i> is the subject form. The poem is the subject here."
          },
          clues: [
            { say: "The subject is there already: <i>carmen</i>.", eliminates: "manus" },
            { say: "“By” a thing: the ablative.", eliminates: "manum" }
          ],
          why: "By whom? <i>Ā</i> or <i>ab</i> with the ablative. With what? The ablative alone: <b>manū</b>, “by hand”." },
        { id: "c21-final-7", type: "choice", shuffle: true,
          prompt: "“You (pl.) were being thrown out!” Which form of <i>ēiciō, ēicere</i> is it?",
          options: forms(["ēiciēbāminī", "ēiciēbātis", "ēiciminī", "ēiciēminī"]), answer: "ēiciēbāminī",
          whyNot: {
            "ēiciēbātis": "<i>Ēiciēbātis</i> ends in <b>-tis</b>: the active, “you (pl.) were throwing out”.",
            "ēiciminī": "<i>Ēiciminī</i> has a short <i>-i-</i>: the present, “you (pl.) are being thrown out”.",
            "ēiciēminī": "<i>Ēiciēminī</i> has <i>-iē-</i> with no <i>b</i>: the future, “you (pl.) will be thrown out”."
          },
          clues: [
            { say: "“Were being”: it is not still to come.", eliminates: "ēiciēminī" },
            { say: "Somebody else throws you out: a passive ending.", eliminates: "ēiciēbātis" }
          ],
          why: "Verbs like <i>capiō</i> have <i>-iēbā-</i> in the imperfect, and “you (pl.)” is <b>-minī</b>: <b>ēiciēbāminī</b>." },
        { id: "c21-final-8", type: "choice", shuffle: true, gap: true,
          prompt: "“Tomorrow you (sg.) <u>will be led</u> to the queen.” Which form? Look at the <i>e</i>.",
          words: [CRAS(true), AD(), n("rēgīnam", "acc", "rēgīna", { tag: "after ad" }), T(P(pv("dūcēris", "dūcō", "you (sg.) will be led"), "."))],
          translation: "Tomorrow you (sg.) <b>will be led</b> to the queen.",
          options: forms(["dūcēris", "dūceris", "dūcēs", "dūcēbāris"]), answer: "dūcēris",
          whyNot: {
            "dūceris": "Short <i>e</i>: the present, “you (sg.) are led”. The <i>ū</i> is long on every card: look at the <i>e</i>.",
            "dūcēs": "<i>Dūcēs</i> ends in a lone <b>-s</b>: the active, “you (sg.) will lead”.",
            "dūcēbāris": "<i>Dūcēbāris</i> has the tense sign <i>-ēbā-</i>: “you (sg.) were being led”."
          },
          clues: [
            { say: "<i>Crās</i>, “tomorrow”, is not the past.", eliminates: "dūcēbāris" },
            { say: "Others lead you: a passive ending.", eliminates: "dūcēs" }
          ],
          why: "Short <i>e</i>, now; long <i>ē</i>, still to come: <i>dūceris</i>, “you (sg.) are led”; <b>dūcēris</b>, “you (sg.) will be led”." },
        { id: "c21-final-9", type: "choice", shuffle: true,
          prompt: "Which of these comes from a verb that goes like <i>capiō</i>?",
          options: forms(["rapiuntur", "mittuntur", "tanguntur", "relinquuntur"]), answer: "rapiuntur",
          whyNot: {
            "mittuntur": "<i>Mittuntur</i> is from <i>mittō, mittere</i>: third conjugation, no <i>i</i> before the <i>u</i>.",
            "tanguntur": "<i>Tanguntur</i> is from <i>tangō, tangere</i>: third conjugation, no <i>i</i> before the <i>u</i>.",
            "relinquuntur": "<i>Relinquuntur</i> is from <i>relinquō, relinquere</i>: third conjugation, no <i>i</i> before the <i>u</i>."
          },
          clues: [
            { say: "The entry of <i>mittō</i> begins <i>mittō, mittere</i>: no <i>i</i> before the <i>-ō</i>.", eliminates: "mittuntur" },
            { say: "<i>Tangō, tangere</i> has no <i>i</i> before the <i>-ō</i> either.", eliminates: "tanguntur" }
          ],
          why: "<i>Rapiō, rapere</i> ends in <i>-iō</i>, like <i>capiō</i>: its “they” has <i>-iu-</i>, <b>rapiuntur</b>, “they are snatched”, like <i>capiuntur</i>." },
        { id: "c21-final-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The sea can <u>be heard</u> from the cottage.”" + GAP_PROMPT,
          words: [S(n("Mare", "nom", "mare")), EX("ex"), n("casā", "abl", "casa", { tag: "after ex", g: "cottage" }), T(inf("audīrī", "audiō", "to be heard")), P(v("potest", "possum", "can"), ".")],
          translation: "The sea can <b>be heard</b> from the cottage.",
          options: forms(["audīrī", "audīre", "audīvī", "audītur"]), answer: "audīrī",
          whyNot: {
            "audīre": "<i>Audīre</i> ends in <b>-re</b>: the active, “to hear”. The sea does not hear.",
            "audīvī": "<i>Audīvī</i> is the perfect: “I heard, I have heard”.",
            "audītur": "<i>Audītur</i> is “is heard”. <i>Potest</i> takes an infinitive."
          },
          clues: [
            { say: "<i>Potest</i>, “can”, takes an infinitive: no personal ending.", eliminates: "audītur" },
            { say: "“Be heard”, not “hear”.", eliminates: "audīre" }
          ],
          why: "The fourth conjugation keeps its r in the passive infinitive: <i>audīre</i>, “to hear”; <b>audīrī</b>, “to be heard”." },
        { id: "c21-final-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The doctor is called for the sake <u>of health</u>.”" + GAP_PROMPT,
          words: [S(n("Medicus", "nom", "medicus")), T(n("salūtis", "gen", "salūs", { g: "health" })), n("causā", "abl", "causa", { g: "for the sake", tag: "with the genitive before it" }), P(pv("vocātur", "vocō", "is called"), ".")],
          translation: "The doctor is called for the sake <b>of health</b>.",
          options: forms(["salūtis", "salūtem", "salūtī", "salūte"]), answer: "salūtis",
          whyNot: {
            "salūtem": "<i>Salūtem</i> is the accusative, the direct object. A passive verb has none.",
            "salūtī": "<i>Salūtī</i> is the dative, “to / for health”. Beside <i>causā</i> we need “of”.",
            "salūte": "<i>Salūte</i> is the ablative, “by / with health”. Beside <i>causā</i> we need “of”."
          },
          clues: [
            { say: "“Is called” is passive: no direct object.", eliminates: "salūtem" },
            { say: "“<b>Of</b> health”, not “by” or “with health”: not the ablative.", eliminates: "salūte" }
          ],
          why: "Before <i>causā</i>, “for the sake”, stands a genitive, “<b>of</b> health”: <b>salūtis</b> <i>causā</i>." },
        { id: "c21-final-12", type: "choice", shuffle: true,
          prompt: "All four end in <b>-ētur</b>. Which one is the <b>future</b>, “will be …”?",
          options: forms(["scrībētur", "tenētur", "vidētur", "monētur"]), answer: "scrībētur",
          whyNot: {
            "tenētur": "<i>Teneō, tenēre</i>: second conjugation. The present: “is held”.",
            "vidētur": "<i>Videō, vidēre</i>: second conjugation. The present: “is seen, seems”.",
            "monētur": "<i>Moneō, monēre</i>: second conjugation. The present: “is warned”."
          },
          clues: [
            { say: "<i>Monēre</i> has a long <i>-ē-</i> of its own.", eliminates: "monētur" },
            { say: "A verb in <i>-eō</i> makes its future with <i>-bi-</i>: <i>tenēbitur</i>.", eliminates: "tenētur" }
          ],
          why: "<i>Scrībō, scrībere</i> is of the third conjugation: <i>scrībitur</i>, “is written”; <b>scrībētur</b>, “will be written”." },
        { id: "c21-final-13", type: "choice", shuffle: true, gap: true,
          prompt: "“Today we <u>will be heard</u> by the judge.”" + GAP_PROMPT,
          words: [HODIE(true), AB("ā"), n("iūdice", "agent", "iūdex"), T(P(pv("audiēmur", "audiō", "we will be heard"), "."))],
          translation: "Today we <b>will be heard</b> by the judge.",
          options: forms(["audiēmur", "audiēmus", "audīmur", "audientur"]), answer: "audiēmur",
          whyNot: {
            "audiēmus": "<i>Audiēmus</i> ends in <b>-mus</b>: the active, “we will hear”.",
            "audīmur": "<i>Audīmur</i> has the present’s <i>-ī-</i>: “we are heard”.",
            "audientur": "<i>Audientur</i> ends in <b>-ntur</b>: “they will be heard”."
          },
          clues: [
            { say: "The English says “we”, not “they”.", eliminates: "audientur" },
            { say: "“Will be”: the future’s <i>-iē-</i>.", eliminates: "audīmur" }
          ],
          why: "<i>-iē-</i>, “will”, and then <b>-mur</b>, “we”, receiving the action: <b>audiēmur</b>, “we will be heard”." },
        { id: "c21-final-14", type: "choice", shuffle: true, gap: true,
          prompt: "“The queen orders <u>the boys</u> to come.”" + GAP_PROMPT,
          words: [n("Rēgīna", "nom", "rēgīna"), T(n("puerōs", "acc", "puer")), v("venīre", "veniō", "to come", { tag: "infinitive" }), P(v("iubet", "iubeō", "orders"), ".")],
          translation: "The queen orders <b>the boys</b> to come.",
          options: forms(["puerōs", "puerī", "puerīs", "puerum"]), answer: "puerōs",
          whyNot: {
            "puerī": "<i>Puerī</i> is “the boys” as a subject, or “of the boy”. The queen is the subject.",
            "puerīs": "<i>Puerīs</i> is “to / for the boys” or “by / with the boys”. <i>Iubeō</i> takes the accusative.",
            "puerum": "<i>Puerum</i> is one boy."
          },
          clues: [
            { say: "The English says “boys”, several.", eliminates: "puerum" },
            { say: "The queen gives the order: she is the subject.", eliminates: "puerī" }
          ],
          why: "<i>Iubeō</i> works as in English: orders <b>whom</b>? The accusative, <b>puerōs</b>. To do what? The infinitive, <i>venīre</i>." },
        { id: "c21-final-15", type: "choice", shuffle: true,
          prompt: "Which sentence says to several rogues, “You (pl.) will be caught tomorrow”?",
          options: forms(["Crās capiēminī.", "Crās capiētis.", "Hodiē capiminī.", "Crās capiēmur."]), answer: "Crās capiēminī.",
          whyNot: {
            "Crās capiētis.": "<i>Capiētis</i> ends in <b>-tis</b>, the active: “Tomorrow you (pl.) will catch.”",
            "Hodiē capiminī.": "<i>Hodiē</i> is “today”, and <i>capiminī</i> is “you (pl.) are being caught”.",
            "Crās capiēmur.": "<i>Capiēmur</i> ends in <b>-mur</b>, “we”. That is what the rogues say."
          },
          clues: [
            { say: "“Tomorrow” is <i>crās</i>.", eliminates: "Hodiē capiminī." },
            { say: "“You (pl.)”, not “we”.", eliminates: "Crās capiēmur." }
          ],
          why: "<i>-iē-</i>, “will”, and then <b>-minī</b>, “you (pl.)”, receiving the action: <b>capiēminī</b>." },
        { id: "c21-final-16", type: "choice", shuffle: true,
          prompt: "A synopsis of <i>mittō</i> in the <b>passive</b>, “he”: which form fills the empty row?",
          chart: synopsis("A synopsis of <i>mittō</i>, passive: he", "3s", ["mittitur", "mittētur", "mittēbātur", "missus est", "missus erit", "missus erat"], "fut",
            { caption: "A synopsis of mittō in the passive: he", verb: "ch11-mitto" }),
          options: forms(["mittētur", "mittet", "mittentur", "mittēmur"]), answer: "mittētur",
          whyNot: {
            "mittet": "<i>Mittet</i> ends in <b>-t</b>: the active, “he will send”. Every row is passive.",
            "mittentur": "<i>Mittentur</i> ends in <b>-ntur</b>: “they will be sent”. Every row is “he”.",
            "mittēmur": "<i>Mittēmur</i> ends in <b>-mur</b>: “we will be sent”. Every row is “he”."
          },
          clues: [
            { say: "Every row is “he”: not “we”.", eliminates: "mittēmur" },
            { say: "Every row is passive: he does no sending.", eliminates: "mittet" }
          ],
          why: "The empty row is the future: a long <i>-ē-</i>, then <b>-tur</b>. So <b>mittētur</b>, “he will be sent”. The last three rows are <i>missus</i> with a form of <i>sum</i>." },
        { id: "c21-final-17", type: "choice", shuffle: true,
          prompt: "<i>Māter fīlium dūcit.</i> Which sentence says the same in the <b>passive</b>?",
          options: forms(["Fīlius ā mātre dūcitur.", "Māter ā fīliō dūcitur.", "Fīlius mātrem dūcit.", "Fīlius ā mātre dūcētur."]), answer: "Fīlius ā mātre dūcitur.",
          whyNot: {
            "Māter ā fīliō dūcitur.": "Turned round: “the mother is led by her son”. Here the mother leads.",
            "Fīlius mātrem dūcit.": "Turned round, and still active: “the son leads his mother”.",
            "Fīlius ā mātre dūcētur.": "<i>Dūcētur</i> has the future’s <i>-ē-</i>: “will be led”. <i>Dūcit</i> is now."
          },
          clues: [
            { say: "The one who is led, <i>fīlium</i>, becomes the subject: <i>Fīlius</i>.", eliminates: "Māter ā fīliō dūcitur." },
            { say: "Keep the tense: <i>dūcit</i> is now.", eliminates: "Fīlius ā mātre dūcētur." }
          ],
          why: "The object becomes the subject, <i>Fīlius</i>; the doer becomes the agent, <i>ā mātre</i>: <b>Fīlius ā mātre dūcitur</b>, “The son is led by his mother.”" },
        { id: "c21-final-18", type: "choice", shuffle: true, gap: true,
          prompt: "“The rogues <u>have been caught</u> by the consul.”" + GAP_PROMPT,
          words: [S(n("Coniūrātī", "nom", "coniūrātī", { g: "conspirators, rogues" })), AB("ā"), n("cōnsule", "agent", "cōnsul"), T(P(ppv("captī sunt", "capiō", "have been caught"), "."))],
          translation: "The rogues <b>have been caught</b> by the consul.",
          options: forms(["captī sunt", "captus est", "capiuntur", "cēpērunt"]), answer: "captī sunt",
          whyNot: {
            "captus est": "<i>Captus est</i> is one rogue: “he has been caught”. <i>Coniūrātī</i> are several.",
            "capiuntur": "<i>Capiuntur</i> is one word, the present: “are being caught”.",
            "cēpērunt": "<i>Cēpērunt</i> is active: “they caught”. The consul caught them."
          },
          clues: [
            { say: "The rogues are several: not a form with <i>est</i>.", eliminates: "captus est" },
            { say: "The rogues caught nobody.", eliminates: "cēpērunt" }
          ],
          why: "Two words that look back: <b>captī sunt</b>, “were caught, have been caught”. Case closed, Detective!" }
      ]
    }
  ];

  /* ------------------------------------------------------------------ export */
  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["21"] = {
    chapter: 21,
    grade: 8,
    title: "The passive in every family: <i>agor</i>, <i>audior</i>, <i>capior</i>",
    bookTitle: "Third and Fourth Conjugations: Present System Passive",
    method: [
      { title: "Who?", text: "Read a verb’s ending first. Here -r, -ris, -tur, -mur, -minī, -ntur: the passive. The subject receives the action." },
      { title: "Which tense?", text: "Look before the ending. -ba-: “was being”. -bi-, -be-, -bu-, or here -ar, -ē- (-entur): “will be”. Neither: “is”." },
      { title: "Which family?", text: "Is -ētur “is” or “will be”? Ask the entry’s second part: movēre, movētur “is”; mittere, mittētur “will be”." }
    ],
    wordList: {
      intro: "Every Latin word of chapter 21, and every older word that the sentences and questions of these case files use, with its full dictionary entry.",
      groups: [
        { title: "Chapter 21: nouns", items: [
          { la: "casa, casae", note: "f.", en: "house, cottage, hut" },
          { la: "causa, causae", note: "f.", en: "cause, reason; case, situation" },
          { la: "causā", note: "after a genitive", en: "for the sake of, on account of" },
          { la: "fenestra, fenestrae", note: "f.", en: "window" },
          { la: "fīnis, fīnis", note: "m.", en: "end, boundary, limit; purpose" },
          { la: "fīnēs, fīnium", note: "m. (pl.)", en: "boundaries, territory" },
          { la: "gēns, gentis", note: "f.", en: "clan, race, nation, people" },
          { la: "mundus, mundī", note: "m.", en: "world, universe" },
          { la: "nāvis, nāvis", note: "f.", en: "ship, boat" },
          { la: "salūs, salūtis", note: "f.", en: "health, safety; greeting" },
          { la: "Trōia, Trōiae", note: "f.", en: "Troy" },
          { la: "vīcīnus, vīcīnī", note: "m.", en: "neighbor (m.)" },
          { la: "vīcīna, vīcīnae", note: "f.", en: "neighbor (f.)" },
          { la: "vulgus, vulgī", note: "n. (sometimes m.)", en: "the common people, mob, rabble" }
        ] },
        { title: "Chapter 21: describing words (adjectives)", items: [
          { la: "asper, aspera, asperum", en: "rough, harsh" }
        ] },
        { title: "Chapter 21: other words", items: [
          { la: "atque (or ac)", en: "and also, and even, and in fact" },
          { la: "iterum", en: "again, a second time" }
        ] },
        { title: "Chapter 21: verbs (principal parts)", items: [
          { la: "contineō, continēre, continuī, contentum", en: "to hold together, to contain, to keep, to enclose, to restrain" },
          { la: "iubeō, iubēre, iussī, iussum", en: "to bid, to order, to command" },
          { la: "labōrō, labōrāre, labōrāvī, labōrātum", en: "to labor, to work; to be in distress" },
          { la: "rapiō, rapere, rapuī, raptum", en: "to seize, to snatch, to carry away" },
          { la: "relinquō, relinquere, relīquī, relictum", en: "to leave behind, to leave, to abandon, to desert" },
          { la: "sciō, scīre, scīvī, scītum", en: "to know" },
          { la: "tangō, tangere, tetigī, tāctum", en: "to touch" }
        ] },
        { title: "Older nouns (first declension)", items: [
          { la: "agricola, agricolae", note: "m.", en: "farmer" },
          { la: "aqua, aquae", note: "f.", en: "water" },
          { la: "culpa, culpae", note: "f.", en: "blame, fault" },
          { la: "cūra, cūrae", note: "f.", en: "care, attention, caution, anxiety" },
          { la: "fīlia, fīliae", note: "f.", en: "daughter" },
          { la: "Graecia, Graeciae", note: "f.", en: "Greece" },
          { la: "litterae, litterārum", note: "f. (pl.)", en: "a letter (one that is written and sent); literature" },
          { la: "nauta, nautae", note: "m.", en: "sailor" },
          { la: "poēta, poētae", note: "m.", en: "poet" },
          { la: "porta, portae", note: "f.", en: "gate, entrance, door" },
          { la: "puella, puellae", note: "f.", en: "girl" },
          { la: "rēgīna, rēgīnae", note: "f.", en: "queen" },
          { la: "rosa, rosae", note: "f.", en: "rose" },
          { la: "terra, terrae", note: "f.", en: "earth, ground, land, country" },
          { la: "via, viae", note: "f.", en: "way, road, street" },
          { la: "victōria, victōriae", note: "f.", en: "victory" },
          { la: "vīta, vītae", note: "f.", en: "life; mode of life" }
        ] },
        { title: "Older nouns (second declension)", items: [
          { la: "ager, agrī", note: "m.", en: "field, farm" },
          { la: "amīcus, amīcī (m.), and amīca, amīcae (f.)", en: "friend" },
          { la: "coniūrātī, coniūrātōrum", note: "m. (pl.)", en: "conspirators" },
          { la: "cōnsilium, cōnsiliī", note: "n.", en: "plan, purpose, counsel, advice, judgment, wisdom" },
          { la: "deus, deī (m.); dea, deae (f.)", en: "god (m.); goddess (f.)" },
          { la: "dōnum, dōnī", note: "n.", en: "gift, present" },
          { la: "fīlius, fīliī", note: "m.", en: "son" },
          { la: "libellus, libellī", note: "m.", en: "little book" },
          { la: "liber, librī", note: "m.", en: "book (not <i>līber</i>, “free”)" },
          { la: "lūdus, lūdī", note: "m.", en: "game, sport; school" },
          { la: "magister, magistrī (m.); magistra, magistrae (f.)", en: "teacher" },
          { la: "medicus, medicī (m.); or medica, medicae (f.)", en: "doctor, physician" },
          { la: "populus, populī", note: "m.", en: "the people, a people, a nation" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" }
        ] },
        { title: "Older nouns (third declension)", items: [
          { la: "auctor, auctōris", note: "m.", en: "increaser, author, originator" },
          { la: "carmen, carminis", note: "n.", en: "song, poem" },
          { la: "cīvis, cīvis", note: "m./f.", en: "citizen" },
          { la: "cōnsul, cōnsulis", note: "m.", en: "consul" },
          { la: "genus, generis", note: "n.", en: "origin; kind, type, sort, class" },
          { la: "iūdex, iūdicis", note: "m.", en: "judge, juror" },
          { la: "laus, laudis", note: "f.", en: "praise, glory, fame" },
          { la: "lībertās, lībertātis", note: "f.", en: "liberty" },
          { la: "mare, maris", note: "n.", en: "sea" },
          { la: "māter, mātris", note: "f.", en: "mother" },
          { la: "mēns, mentis", note: "f.", en: "mind, thought, intention" },
          { la: "mōns, montis", note: "m.", en: "mountain" },
          { la: "nōmen, nōminis", note: "n.", en: "name" },
          { la: "pater, patris", note: "m.", en: "father" },
          { la: "pāx, pācis", note: "f.", en: "peace" },
          { la: "rēx, rēgis", note: "m.", en: "king" },
          { la: "servitūs, servitūtis", note: "f.", en: "servitude, slavery" },
          { la: "soror, sorōris", note: "f.", en: "sister" },
          { la: "urbs, urbis", note: "f.", en: "city" },
          { la: "vēritās, vēritātis", note: "f.", en: "truth" },
          { la: "virtūs, virtūtis", note: "f.", en: "manliness, courage; excellence, character, worth, virtue" }
        ] },
        { title: "Older nouns (fourth declension)", items: [
          { la: "cornū, cornūs", note: "n.", en: "horn" },
          { la: "frūctus, frūctūs", note: "m.", en: "fruit" },
          { la: "genū, genūs", note: "n.", en: "knee" },
          { la: "manus, manūs", note: "f.", en: "hand; handwriting; band" },
          { la: "sēnsus, sēnsūs", note: "m.", en: "feeling, sense" },
          { la: "versus, versūs", note: "m.", en: "line of verse" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "bonus, bona, bonum", en: "good, kind" },
          { la: "dexter, dextra, dextrum", en: "right, right-hand" },
          { la: "līber, lībera, līberum", en: "free" },
          { la: "magnus, magna, magnum", en: "large, great; important" },
          { la: "meus, mea, meum", en: "my" },
          { la: "multus, multa, multum", en: "much, many (<i>multa</i>: many things, much)" },
          { la: "noster, nostra, nostrum", en: "our, ours" },
          { la: "omnis, omne", en: "every, all" },
          { la: "pulcher, pulchra, pulchrum", en: "beautiful, handsome; fine" },
          { la: "tōtus, tōta, tōtum", en: "whole, entire (<i>tōtīus</i>, <i>tōtī</i>)" },
          { la: "tuus, tua, tuum", en: "your (one person’s)" }
        ] },
        { title: "Older pronouns", items: [
          { la: "is, ea, id", en: "this, that; he, she, it (“his, her, its”: <i>eius</i>; “their”: <i>eōrum</i>, <i>eārum</i>)" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "(re)maneō, (re)manēre, (re)mānsī, (re)mānsum", en: "to remain, to stay, to abide, to continue" },
          { la: "agō, agere, ēgī, āctum", en: "to drive, to lead, to do, to act; to pass, to spend (life or time)" },
          { la: "amō, amāre, amāvī, amātum", en: "to love, to like" },
          { la: "audiō, audīre, audīvī, audītum", en: "to hear, to listen to" },
          { la: "capiō, capere, cēpī, captum", en: "to take, to capture, to seize, to get" },
          { la: "cupiō, cupere, cupīvī, cupītum", en: "to desire, to wish, to long for" },
          { la: "dēbeō, dēbēre, dēbuī, dēbitum", en: "to owe; ought, must, should" },
          { la: "dēfendō, dēfendere, dēfendī, dēfēnsum", en: "to ward off; to defend, to protect" },
          { la: "dīcō, dīcere, dīxī, dictum", en: "to say, to tell, to speak; to name, to call" },
          { la: "dīligō, dīligere, dīlēxī, dīlēctum", en: "to esteem, to love (third conjugation)" },
          { la: "doceō, docēre, docuī, doctum", en: "to teach" },
          { la: "dūcō, dūcere, dūxī, ductum", en: "to lead; to consider, to regard; to prolong" },
          { la: "ēiciō, ēicere, ēiēcī, ēiectum", en: "to throw out, to drive out" },
          { la: "fugiō, fugere, fūgī, fugitūrum", en: "to flee, to hurry away; to escape, to go into exile; to avoid, to shun" },
          { la: "iaciō, iacere, iēcī, iactum", en: "to throw, to hurl" },
          { la: "inveniō, invenīre, invēnī, inventum", en: "to come upon, to find, to discover" },
          { la: "iungō, iungere, iūnxī, iūnctum", en: "to join (third conjugation)" },
          { la: "laudō, laudāre, laudāvī, laudātum", en: "to praise" },
          { la: "legō, legere, lēgī, lēctum", en: "to pick out, to choose, to read" },
          { la: "mittō, mittere, mīsī, missum", en: "to send, to let go" },
          { la: "moneō, monēre, monuī, monitum", en: "to remind, to advise, to warn" },
          { la: "moveō, movēre, mōvī, mōtum", en: "to move, to arouse, to affect" },
          { la: "neglegō, neglegere, neglēxī, neglēctum", en: "to neglect, to disregard" },
          { la: "possum, posse, potuī", en: "to be able, can, could, to have power" },
          { la: "regō, regere, rēxī, rēctum", en: "to rule, to guide, to direct" },
          { la: "scrībō, scrībere, scrīpsī, scrīptum", en: "to write, to compose" },
          { la: "sentiō, sentīre, sēnsī, sēnsum", en: "to feel, to perceive, to think, to experience, to sense" },
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist" },
          { la: "teneō, tenēre, tenuī, tentum", en: "to hold, to keep, to possess, to restrain" },
          { la: "timeō, timēre, timuī", en: "to fear, to be afraid (of)" },
          { la: "veniō, venīre, vēnī, ventum", en: "to come, to arrive" },
          { la: "videō, vidēre, vīdī, vīsum", en: "to see; to observe, to understand" },
          { la: "videor, vidērī, vīsus sum", en: "to be seen, to seem, to appear" },
          { la: "vocō, vocāre, vocāvī, vocātum", en: "to call, to summon" }
        ] },
        { title: "Older little words", items: [
          { la: "ā / ab (+abl.)", en: "from, away from; by (<i>ab</i> before a vowel or h)" },
          { la: "ad", note: "preposition (takes the accusative)", en: "to, up to, near to" },
          { la: "at", en: "but; but, mind you; but, you say" },
          { la: "aut", en: "or" },
          { la: "crās", en: "tomorrow" },
          { la: "cum", note: "preposition (takes the ablative)", en: "with (on the end of <i>mē</i>, <i>tē</i>, <i>sē</i>, <i>nōbīs</i>, <i>vōbīs</i>: <i>sēcum</i>)" },
          { la: "dē", note: "preposition (takes the ablative)", en: "down from, from; about, concerning" },
          { la: "et", en: "and; even" },
          { la: "etiam", en: "even, also" },
          { la: "ex (or) ē", note: "preposition (takes the ablative)", en: "out of, from, from within; by reason of, on account of" },
          { la: "heri", en: "yesterday" },
          { la: "hodiē", en: "today" },
          { la: "ibi", en: "there" },
          { la: "in", note: "preposition (+ abl.)", en: "in, on" },
          { la: "neque, nec", en: "and not, nor" },
          { la: "nōn", en: "not" },
          { la: "numquam", en: "never" },
          { la: "nunc", en: "now, at present" },
          { la: "sed", en: "but" },
          { la: "semper", en: "always" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
