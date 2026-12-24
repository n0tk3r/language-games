/*!
 * Case Detective: the case files of Wheelock's chapter 18 (8th grade, Latin II), unit "18" (2.21).
 *
 * This file is DATA ONLY. It sets window.CD_UNITS["18"] and has no other effect. The game loads it when an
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
 * CD_UNITS["18"] = {
 *   chapter: 18, grade: 8, title, bookTitle,     // bookTitle: Wheelock's own chapter title
 *   jobs:     five jobs of the ablative (of: "abl"), under Wheelock's names: personal agent (chapter 18),
 *             means, accompaniment and manner (chapter 14), time (chapter 15); js/units/ch14.js and ch15.js share
 *             them field for field
 *   method:   [{ title, text }] x3,
 *   charts:   the declensions an 8th grader already knows, for the Notebook, in Wheelock's layout: d1 porta;
 *             d2 amīcus, puer, ager, dōnum (with magnus); d3 rēx, corpus; d3i cīvis, urbs, mare
 *   wordList: { intro, groups: [{ title, items: [{ la, note?, en }] }] },
 *   files: [
 *     c18-pass       1  the passive and its present: laudor, laudāris, laudātur ...
 *     c18-impf       2  the imperfect passive: laudābar ...
 *     c18-fut        3  the future passive: laudābor, laudāberis ...
 *     c18-inf        4  the present passive infinitive: laudārī, monērī
 *     c18-agent      5  the agent (ā / ab and a person) against the means (a thing, no preposition)
 *     c18-uses       6  the five jobs of the ablative
 *     c18-words      7  the chapter's sixteen words
 *     c18-mixed      8  the chapter mixed
 *   ]
 * }
 * Files 1, 4, 5 and 8 name the Notebook chart c18-present-passive, file 2 c18-imperfect-passive, file 3
 * c18-future-passive (notebook: ...); files 6 and 7 name none.
 *
 * Words: chapters 1 to 18 of the vocabulary file only. Every lemma is a headword of that file letter for letter.
 * Every Latin card and every Latin word of a text is a real form of a word of chapters 1 to 18, macrons as the
 * book prints them. The passive: only of the first and second conjugations (and videor), only in the present,
 * imperfect and future and the present infinitive, each form built on the present stem as the Notebook's charts
 * build laudō's and moneō's.
 * A passive verb: pv(form, lemma, gloss), its lemma the active verb's headword, its gloss the English of that
 * form in that sentence ("is praised", "was being praised", "will be praised"); videor's forms pv(form, "videor",
 * gloss). The passive infinitive: v(form, lemma, "to be praised", { tag: "infinitive" }).
 * A chart question: chart(title, list, gap, { caption, tense, verb }), tense "prespass", "impfpass" or "futpass",
 * verb the id of the active verb in js/verbs.js.
 * A job question: type "sentence", prompt JOB_PROMPT, the highlighted word's role its job key, options opts([...]).
 * Option keys. A Latin card's key is its form, or the words it shows (latin: true). A job card's key is the job's
 * or the case's.
 * Word: { w, r, lemma, g, t?, after?, tag? } as in data.js; r may be a job key. A preposition has r: null. Tags:
 * "subject" (the subject of a passive verb), "passive" (a passive verb), "infinitive", "describes X" (a
 * describing word that agrees with its noun X).
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* lemma (the headword of the vocabulary file) -> a short meaning; it never gives the job away. One English for
     one word in a sentence (plan 1.2): lūdus "game" (or "school", given where the sentence asks), clārus "famous"
     of a person ("bright" or "clear" of a thing, given where the sentence asks) */
  var LEX = {
    "ager": "field", "amīcus": "friend", "amor": "love", "animus": "mind, spirit", "annus": "year",
    "bonus": "good", "Caesar": "Caesar", "carmen": "song, poem", "Cicerō": "Cicero", "cīvis": "citizen",
    "cīvitās": "state", "cōnsul": "consul", "cūra": "care", "discipulus": "student", "dōnum": "gift",
    "fīlia": "daughter", "fīlius": "son", "frāter": "brother", "hōra": "hour", "hostēs": "the enemy",
    "īra": "anger", "is": "this, that; he, she, it", "laus": "praise", "liber": "book",
    "lībertās": "liberty, freedom", "litterae": "a letter (a message)", "lūdus": "game",
    "magister": "teacher", "magnus": "big, great", "māter": "mother", "noster": "our", "pater": "father",
    "paucī": "few, a few", "pecūnia": "money", "philosophia": "philosophy", "poēta": "poet", "prīmus": "first",
    "puella": "girl", "puer": "boy", "rēgīna": "queen", "rēx": "king", "sapientia": "wisdom",
    "studium": "eagerness, zeal", "tempus": "time", "tyrannus": "tyrant", "ūnus": "one", "urbs": "city",
    "verbum": "word", "virtūs": "courage, virtue",
    "flūmen": "river", "genus": "kind", "hostis": "an enemy", "probitās": "honesty", "scientia": "knowledge",
    "clārus": "famous", "mortālis": "mortal",
    "porta": "gate, entrance", "meus": "my", "malus": "bad", "nauta": "sailor", "via": "road, way",
    "agricola": "farmer", "aqua": "water", "terra": "earth, land", "soror": "sister", "deus": "god",
    "nōmen": "name", "cōnsilium": "plan, advice", "pāx": "peace", "patria": "country, fatherland",
    "populus": "the people, a people", "vir": "man", "fēmina": "woman", "homō": "human being, man",
    "rosa": "rose", "fāma": "fame, reputation", "glōria": "fame, glory", "novus": "new, strange",
    "multus": "much, many", "parvus": "small", "tuus": "your (sg.)", "fortis": "brave", "omnis": "every",
    "mare": "sea", "remedium": "cure, remedy", "libellus": "little book", "nēmō": "no one", "senex": "old man", "uxor": "wife"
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
  function AD() { return x("ad", "ad", "to, toward"); }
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
  function forms(list) { return list.map(function (f) { return { k: f, label: f, latin: true }; }); }
  var GAP_PROMPT = " Which form fills the gap?";
  /* (2.21) a chart of one verb in one tense, one row empty, as js/units/ch12.js makes it; extra: its caption (the
     title as plain text), its tense ("prespass", "impfpass", "futpass") and the active verb's id in js/verbs.js */
  var WHO = { "1s": "I", "2s": "you (sg.)", "3s": "he / she / it", "1p": "we", "2p": "you (pl.)", "3p": "they" };
  var ROW = { "1s": "1st person singular", "2s": "2nd person singular", "3s": "3rd person singular", "1p": "1st person plural", "2p": "2nd person plural", "3p": "3rd person plural" };
  function chart(title, list, gap, extra) {
    return ext({ title: title, rows: ["1s", "2s", "3s", "1p", "2p", "3p"].map(function (p, i) {
      var r = { p: p, who: WHO[p], label: ROW[p], form: list[i] };
      if (p === gap) { r.gap = true; }
      return r;
    }) }, extra);
  }

  /* ------------------------------------------------------------------- jobs */
  var JOBS = {
    agent: { key: "agent", name: "Ablative of personal agent", abbr: "Abl. agent", question: "By whom?",
             job: "the person who does the action of a passive verb (ā or ab + the ablative)", tag: "by whom",
             hook: "A passive verb hides its doer in the ablative, after <b>ā</b> or <b>ab</b>: <i>ā poētā</i>, “by the poet”. A person who does it gets <b>ā</b> or <b>ab</b>; a tool gets none.", of: "abl" },
    means: { key: "means", name: "Ablative of means", abbr: "Abl. means", question: "By what? With what?",
             job: "the thing used to do the action (no preposition)", tag: "by what",
             hook: "The <b>tool</b>: a thing, and never a preposition. <i>Pecūniā</i>, “with money”; <i>verbīs</i>, “by words”.", of: "abl" },
    manner: { key: "manner", name: "Ablative of manner", abbr: "Abl. manner", question: "How?",
              job: "how the action is done (cum + a word like care; with an adjective, cum may drop out)", tag: "how",
              hook: "<b>How</b> it is done: <i>cum cūrā</i>, “with care”. With an adjective, <i>cum</i> may drop out: <i>magnā cūrā</i> or <i>magnā cum cūrā</i>.", of: "abl" },
    accomp: { key: "accomp", name: "Ablative of accompaniment", abbr: "Abl. accomp.", question: "With whom?",
              job: "the person who goes along with someone (cum + the ablative)", tag: "with whom",
              hook: "A <b>companion</b>: <i>cum</i> + a person. <i>Cum amīcīs</i>, “with friends”.", of: "abl" },
    time: { key: "time", name: "Ablative of time when or within which", abbr: "Abl. time", question: "When? Within what time?",
            job: "when something happens, or within what time (no preposition)", tag: "when",
            hook: "A <b>time</b> word with no preposition: <i>eō tempore</i>, “at that time”; <i>ūnā hōrā</i>, “within one hour”.", of: "abl" }
  };

  /* ---------------------------------------------------------------- options */
  /* a case that is not the answer, as the confusion it stands for */
  var CASE_OPTS = {
    nom: { label: "Nominative", sub: "The subject" },
    acc: { label: "Accusative", sub: "The direct object" },
    dat: { label: "Dative", sub: "To or for whom?" }
  };
  function opts(keys) {
    return keys.map(function (k) { return JOBS[k] ? { k: k, label: JOBS[k].name, sub: JOBS[k].question } : { k: k, label: CASE_OPTS[k].label, sub: CASE_OPTS[k].sub }; });
  }
  var JOB_PROMPT = "What job does the highlighted word do?";

  /* ----------------------------------------------------------------- charts */
  var CHARTS = [
    { id: "d1", chapter: 2, title: "1st declension",
      note: "Review from chapter 2. The ablative singular is a long <b>-ā</b>: <i>portā</i>. The plural <b>-īs</b> is dative or ablative.",
      models: [
        { word: "porta", meaning: "gate", gender: "f",
          forms: { nom: ["port|a", "port|ae"], gen: ["port|ae", "port|ārum"], dat: ["port|ae", "port|īs"], acc: ["port|am", "port|ās"], abl: ["port|ā", "port|īs"], voc: ["port|a", "port|ae"] } }
      ] },
    { id: "d2", chapter: 3, title: "2nd declension",
      note: "Review from chapters 3 and 4. The ablative is <b>-ō</b> in the singular and <b>-īs</b> in the plural. <i>Dōnum</i> is neuter: its nominative and accusative are alike, and an adjective with it is neuter too: <i>magnum dōnum</i>.",
      models: [
        { word: "amīcus", meaning: "friend", gender: "m",
          forms: { nom: ["amīc|us", "amīc|ī"], gen: ["amīc|ī", "amīc|ōrum"], dat: ["amīc|ō", "amīc|īs"], acc: ["amīc|um", "amīc|ōs"], abl: ["amīc|ō", "amīc|īs"], voc: ["amīc|e", "amīc|ī"] } },
        { word: "puer", meaning: "boy", gender: "m",
          forms: { nom: ["puer|", "puer|ī"], gen: ["puer|ī", "puer|ōrum"], dat: ["puer|ō", "puer|īs"], acc: ["puer|um", "puer|ōs"], abl: ["puer|ō", "puer|īs"], voc: ["puer|", "puer|ī"] } },
        { word: "ager", meaning: "field", gender: "m",
          forms: { nom: ["ager|", "agr|ī"], gen: ["agr|ī", "agr|ōrum"], dat: ["agr|ō", "agr|īs"], acc: ["agr|um", "agr|ōs"], abl: ["agr|ō", "agr|īs"], voc: ["ager|", "agr|ī"] } },
        { word: "dōnum", meaning: "gift", gender: "n",
          forms: { nom: ["dōn|um", "dōn|a"], gen: ["dōn|ī", "dōn|ōrum"], dat: ["dōn|ō", "dōn|īs"], acc: ["dōn|um", "dōn|a"], abl: ["dōn|ō", "dōn|īs"], voc: ["dōn|um", "dōn|a"] } }
      ],
      adjective: { word: "magnus", meaning: "big, great", gender: "m",
        forms: { nom: ["magn|us", "magn|ī"], gen: ["magn|ī", "magn|ōrum"], dat: ["magn|ō", "magn|īs"], acc: ["magn|um", "magn|ōs"], abl: ["magn|ō", "magn|īs"], voc: ["magn|e", "magn|ī"] } } },
    { id: "d3", chapter: 7, title: "3rd declension",
      note: "Review from chapter 7. The ablative is <b>-e</b> in the singular and <b>-ibus</b> in the plural: <i>rēge</i>, <i>rēgibus</i>. A neuter like <i>corpus</i> has <b>-a</b> in the nominative and accusative plural.",
      models: [
        { word: "rēx", meaning: "king", gender: "m",
          forms: { nom: ["rēx|", "rēg|ēs"], gen: ["rēg|is", "rēg|um"], dat: ["rēg|ī", "rēg|ibus"], acc: ["rēg|em", "rēg|ēs"], abl: ["rēg|e", "rēg|ibus"], voc: ["rēx|", "rēg|ēs"] } },
        { word: "corpus", meaning: "body", gender: "n",
          forms: { nom: ["corpus|", "corpor|a"], gen: ["corpor|is", "corpor|um"], dat: ["corpor|ī", "corpor|ibus"], acc: ["corpus|", "corpor|a"], abl: ["corpor|e", "corpor|ibus"], voc: ["corpus|", "corpor|a"] } }
      ] },
    { id: "d3i", chapter: 14, title: "3rd declension i-stems",
      note: "Review from chapter 14. I-stems have <b>-ium</b> in the genitive plural. A neuter like <i>mare</i> also has <b>-ī</b> in the ablative singular and <b>-ia</b> in the nominative and accusative plural. <i>Cīvis</i> can be masculine or feminine.",
      models: [
        { word: "cīvis", meaning: "m./f., citizen",
          forms: { nom: ["cīv|is", "cīv|ēs"], gen: ["cīv|is", "cīv|ium"], dat: ["cīv|ī", "cīv|ibus"], acc: ["cīv|em", "cīv|ēs"], abl: ["cīv|e", "cīv|ibus"], voc: ["cīv|is", "cīv|ēs"] } },
        { word: "urbs", meaning: "city", gender: "f",
          forms: { nom: ["urbs|", "urb|ēs"], gen: ["urb|is", "urb|ium"], dat: ["urb|ī", "urb|ibus"], acc: ["urb|em", "urb|ēs"], abl: ["urb|e", "urb|ibus"], voc: ["urbs|", "urb|ēs"] } },
        { word: "mare", meaning: "sea", gender: "n",
          forms: { nom: ["mar|e", "mar|ia"], gen: ["mar|is", "mar|ium"], dat: ["mar|ī", "mar|ibus"], acc: ["mar|e", "mar|ia"], abl: ["mar|ī", "mar|ibus"], voc: ["mar|e", "mar|ia"] } }
      ] }
  ];

  /* ------------------------------------------------------------------ files */
  var FILES = [
    /* ============================ FILE 1 ============================ */
    {
      id: "c18-pass", n: 1, title: "Done To: the Passive, laudor", notebook: "c18-present-passive",
      blurb: "Laudat: praises. Laudātur: is praised.",
      briefing: [
        { mood: "wave",
          say: "In this chapter the subject can receive the action: that is the <b>passive</b>. <i>Laudat</i>, “he / she / it praises”; <i>laudātur</i>, “he / she / it is praised”." },
        { mood: "point",
          say: "Here the passive has its own endings: <b>-or</b> (<b>-r</b>), <b>-ris</b>, <b>-tur</b>, <b>-mur</b>, <b>-minī</b>, <b>-ntur</b>. The active has <b>-ō</b> (<b>-m</b>), <b>-s</b>, <b>-t</b>, <b>-mus</b>, <b>-tis</b>, <b>-nt</b>." },
        { mood: "think", show: "recap",
          say: "The present passive: <i>laudor, laudāris, laudātur, laudāmur, laudāminī, laudantur</i>. <i>Moneor</i> keeps the e of <i>moneō</i>." },
        { mood: "point", point: "notebook", chart: "c18-present-passive",
          say: "The chart of <i>laudō</i> and <i>moneō</i> in the present passive is in your <b>Notebook</b>." },
        { mood: "search",
          say: "Let’s find each form, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "laudor, moneor “I am praised, warned”" },
          { k: "verb", text: "laudāris, monēris “you (sg.) are …”" },
          { k: "verb", text: "laudātur, monētur “he / she / it is …”" },
          { k: "verb", text: "laudāmur, monēmur “we are …”" },
          { k: "verb", text: "laudāminī, monēminī “you (pl.) are …”" },
          { k: "verb", text: "laudantur, monentur “they are …”" }
        ]
      },
      questions: [
        { id: "c18-pass-1", type: "choice", shuffle: true,
          prompt: "Which sentence says “The son is loved”?",
          options: forms(["Fīlius amātur.", "Fīlius amat.", "Fīlium amat.", "Fīliī amantur."]), answer: "Fīlius amātur.",
          whyNot: {
            "Fīlius amat.": "<i>Amat</i> ends in <b>-t</b>: the active, “the son loves”. Here the son does the loving; he is not loved.",
            "Fīlium amat.": "<i>Fīlium</i> is the object form: “he / she / it loves the son”. The son is not the subject there.",
            "Fīliī amantur.": "<i>Fīliī</i> is the subject form of several or “of the son”; either way <i>amantur</i>, <b>-ntur</b>, says “they”."
          },
          clues: [
            { say: "One son: not a verb that says “they”.", eliminates: "Fīliī amantur." },
            { say: "The son is the subject: <i>fīlius</i>, not the object form.", eliminates: "Fīlium amat." }
          ],
          why: "<i>Fīlium amat</i>: “he / she / it loves the son”. Make the son the subject and the verb passive: <b>Fīlius amātur</b>, “The son is loved.”" },
        { id: "c18-pass-2", type: "choice", shuffle: true, gap: true,
          prompt: "“I <u>am called</u> to the gate.”" + GAP_PROMPT,
          words: [x("Ad", "ad", "to, toward"), n("portam", "acc", "porta", { tag: "after ad" }), T(P(pv("vocor", "vocō", "I am called"), "."))],
          translation: "I <b>am called</b> to the gate.",
          options: forms(["vocor", "vocō", "vocāris", "vocābar"]), answer: "vocor",
          whyNot: {
            "vocō": "<i>Vocō</i> ends in <b>-ō</b>: the active, “I call”. Here I do not call; I am called.",
            "vocāris": "<i>Vocāris</i> ends in <b>-ris</b>: “you (sg.) are called”. The English says “I”.",
            "vocābar": "<i>Vocābar</i> has <b>-r</b> after the tense sign <i>-ba-</i>: the imperfect, “I was being called”."
          },
          clues: [
            { say: "The English says “I”: not a form for “you (sg.)”.", eliminates: "vocāris" },
            { say: "“Am called”, not “was being called”: no tense sign <i>-ba-</i>.", eliminates: "vocābar" }
          ],
          why: "“I am called”: I receive the action, so the passive. In the present, “I” ends in <b>-or</b>: <b>vocor</b>, beside the active <i>vocō</i>." },
        { id: "c18-pass-3", type: "choice", shuffle: true,
          prompt: "Which form means “I am taught”?",
          options: forms(["doceor", "doceō", "docētur", "docet"]), answer: "doceor",
          whyNot: {
            "doceō": "<i>Doceō</i> ends in <b>-ō</b>: the active, “I teach”. The English says “I am taught”.",
            "docētur": "<i>Docētur</i> ends in <b>-tur</b>: “he / she / it is taught”. The English says “I”.",
            "docet": "<i>Docet</i> ends in <b>-t</b>: the active, “he / she / it teaches”. The English says “I am taught”."
          },
          clues: [
            { say: "“I”, not “he / she / it”: no <b>-tur</b>.", eliminates: "docētur" },
            { say: "“I am taught”: the passive, not the active “I teach”.", eliminates: "doceō" }
          ],
          why: "“I” in the present passive ends in <b>-or</b>. <b>Doceor</b> keeps the e of <i>doceō</i>, as <i>moneor</i> keeps the e of <i>moneō</i>." },
        { id: "c18-pass-4", type: "choice", shuffle: true, gap: true,
          prompt: "“You (sg.) <u>are moved</u> by my words.”" + GAP_PROMPT,
          words: [n("Verbīs", "means", "verbum"), A(n("meīs", "abl", "meus"), "Verbīs"), T(P(pv("movēris", "moveō", "you (sg.) are moved"), "."))],
          translation: "You (sg.) <b>are moved</b> by my words.",
          options: forms(["movēris", "movēs", "movēbāris", "movēberis"]), answer: "movēris",
          whyNot: {
            "movēs": "<i>Movēs</i> ends in <b>-s</b>: the active, “you (sg.) move”. Here you receive the action.",
            "movēbāris": "<i>Movēbāris</i> has the tense sign <i>-bā-</i>: the imperfect, “you (sg.) were being moved”.",
            "movēberis": "<i>Movēberis</i> has the tense sign <i>-be-</i>: the future, “you (sg.) will be moved”."
          },
          clues: [
            { say: "“Are moved”, not “will be moved”: no tense sign <i>-be-</i>.", eliminates: "movēberis" },
            { say: "You receive the action here: the passive.", eliminates: "movēs" }
          ],
          why: "“You (sg.) are moved”: the present passive. Here “you (sg.)” ends in <b>-ris</b> with no tense sign: <b>movēris</b>, as <i>monēris</i>." },
        { id: "c18-pass-5", type: "choice", shuffle: true,
          prompt: "Which form fills the empty row of this chart of <i>appellō, appellāre</i>, “name”?",
          chart: chart("The <b>present passive</b> of <i>appellō</i>", ["appellor", "appellāris", "appellātur", "appellāmur", "appellāminī", "appellantur"], "2s",
            { caption: "The present passive of appellō", tense: "prespass", verb: "ch14-appello" }),
          options: forms(["appellāris", "appellās", "appellābāris", "appellāberis"]), answer: "appellāris",
          whyNot: {
            "appellās": "<i>Appellās</i> ends in <b>-s</b>: the active, “you (sg.) name”. Every row of this chart is passive.",
            "appellābāris": "<i>Appellābāris</i> has the tense sign <i>-bā-</i>: the imperfect, “you (sg.) were being named”.",
            "appellāberis": "<i>Appellāberis</i> has the tense sign <i>-be-</i>: the future, “you (sg.) will be named”."
          },
          clues: [
            { say: "The other rows end in <b>-or</b>, <b>-tur</b>, <b>-mur</b>: the passive.", eliminates: "appellās" },
            { say: "No row of the chart has a tense sign like <i>-bā-</i>.", eliminates: "appellābāris" }
          ],
          why: "The chart is the present passive: no tense sign, and “you (sg.)” ends in <b>-ris</b>: <b>appellāris</b>, “you (sg.) are named”, as <i>laudāris</i>." },
        { id: "c18-pass-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The bad word <u>is erased</u>.”" + GAP_PROMPT,
          words: [S(n("Verbum", "nom", "verbum")), A(n("malum", "nom", "malus"), "Verbum"), T(P(pv("dēlētur", "dēleō", "is erased"), "."))],
          translation: "The bad word <b>is erased</b>.",
          options: forms(["dēlētur", "dēlet", "dēlentur", "dēlēbitur"]), answer: "dēlētur",
          whyNot: {
            "dēlet": "<i>Verbum</i> is the subject or object form; under either job <i>dēlet</i>, <b>-t</b>, is active: “erases”.",
            "dēlentur": "<i>Dēlentur</i> ends in <b>-ntur</b>: “they are erased”. The English has one bad word.",
            "dēlēbitur": "<i>Dēlēbitur</i> has the tense sign <i>-bi-</i>: the future, “will be erased”. The English says “is”."
          },
          clues: [
            { say: "One bad word: not a form that says “they”.", eliminates: "dēlentur" },
            { say: "“Is erased”, not “will be erased”: no tense sign <i>-bi-</i>.", eliminates: "dēlēbitur" }
          ],
          why: "“Is erased”: the word receives the action, so the passive, with <b>-tur</b>: <b>dēlētur</b>. <i>Dēleō</i> is “destroy, wipe out, erase”." },
        { id: "c18-pass-7", type: "choice", shuffle: true,
          prompt: "Which form means “I am missed”?",
          options: forms(["dēsīderor", "dēsīderō", "dēsīderābar", "dēsīderābor"]), answer: "dēsīderor",
          whyNot: {
            "dēsīderō": "<i>Dēsīderō</i> ends in <b>-ō</b>: the active, “I miss”. The English says “I am missed”.",
            "dēsīderābar": "<i>Dēsīderābar</i> has <b>-r</b> after the tense sign <i>-ba-</i>: the imperfect, “I was being missed”.",
            "dēsīderābor": "<i>Dēsīderābor</i> has <b>-r</b> after the tense sign <i>-bo-</i>: the future, “I will be missed”."
          },
          clues: [
            { say: "“Am missed” is now: no tense sign <i>-ba-</i>.", eliminates: "dēsīderābar" },
            { say: "The passive, not the active “I miss”.", eliminates: "dēsīderō" }
          ],
          why: "In the present passive, “I” ends in <b>-or</b> where the active has <b>-ō</b>: <b>dēsīderor</b>, “I am missed”. After a tense sign it is <b>-r</b>: <i>dēsīderābar</i>." },
        { id: "c18-pass-8", type: "choice", shuffle: true, gap: true,
          prompt: "“We <u>are taught</u> well today.”" + GAP_PROMPT,
          words: [HODIE(true), BENE(), T(P(pv("docēmur", "doceō", "we are taught"), "."))],
          translation: "We <b>are taught</b> well today.",
          options: forms(["docēmur", "docēmus", "docēbimur", "docēbimus"]), answer: "docēmur",
          whyNot: {
            "docēmus": "<i>Docēmus</i> ends in <b>-mus</b>: the active, “we teach”. Here we receive the teaching.",
            "docēbimur": "<i>Docēbimur</i> has the tense sign <i>-bi-</i>: the future, “we will be taught”. The English says “are”.",
            "docēbimus": "<i>Docēbimus</i> has <i>-bi-</i> and <b>-mus</b>: the future active, “we will teach”. Here we are taught now."
          },
          clues: [
            { say: "“Are taught”, not “will be taught”: no tense sign <i>-bi-</i>.", eliminates: "docēbimur" },
            { say: "We receive the action: the passive.", eliminates: "docēmus" }
          ],
          why: "“We are taught”: the present passive. “We” there ends in <b>-mur</b>, where the active has <b>-mus</b>: <b>docēmur</b>." },
        { id: "c18-pass-9", type: "choice", shuffle: true,
          prompt: "Which form means “we are saved”?",
          options: forms(["servāmur", "servāmus", "servābimur", "servābimus"]), answer: "servāmur",
          whyNot: {
            "servāmus": "<i>Servāmus</i> ends in <b>-mus</b>: the active, “we save”. The English says “we are saved”.",
            "servābimur": "<i>Servābimur</i> has the tense sign <i>-bi-</i>: the future, “we will be saved”.",
            "servābimus": "<i>Servābimus</i> has <i>-bi-</i> and <b>-mus</b>: the future active, “we will save”."
          },
          clues: [
            { say: "“Are saved” is now: no tense sign <i>-bi-</i>.", eliminates: "servābimur" },
            { say: "“We are saved”, not “we save”: the passive.", eliminates: "servāmus" }
          ],
          why: "“We” in the present passive ends in <b>-mur</b> on the present stem, with no tense sign: <b>servāmur</b>, “we are saved”." },
        { id: "c18-pass-10", type: "choice", shuffle: true, gap: true,
          prompt: "“You (pl.) <u>are</u> often <u>helped</u>.”" + GAP_PROMPT,
          words: [S(pr("Vōs", "nom", "tū", "you (pl.)")), SAEPE(), T(P(pv("iuvāminī", "iuvō", "you (pl.) are helped"), "."))],
          translation: "You (pl.) <b>are</b> often <b>helped</b>.",
          options: forms(["iuvāminī", "iuvātis", "iuvāmur", "iuvābāminī"]), answer: "iuvāminī",
          whyNot: {
            "iuvātis": "<i>Iuvātis</i> ends in <b>-tis</b>: the active, “you (pl.) help”. Here you receive the help.",
            "iuvāmur": "<i>Iuvāmur</i> ends in <b>-mur</b>: “we are helped”. <i>Vōs</i> is “you (pl.)”.",
            "iuvābāminī": "<i>Iuvābāminī</i> has the tense sign <i>-bā-</i>: the imperfect, “you (pl.) were being helped”."
          },
          clues: [
            { say: "<i>Vōs</i> is “you (pl.)”, not “we”.", eliminates: "iuvāmur" },
            { say: "“Are helped” is now: no tense sign <i>-bā-</i>.", eliminates: "iuvābāminī" }
          ],
          why: "“You (pl.) are helped”: the present passive. “You (pl.)” there ends in <b>-minī</b>: <b>iuvāminī</b>, beside the active <i>iuvātis</i>." },
        { id: "c18-pass-11", type: "choice", shuffle: true,
          prompt: "Which form fills the empty row of this chart of <i>teneō, tenēre</i>, “hold”?",
          chart: chart("The <b>present passive</b> of <i>teneō</i>", ["teneor", "tenēris", "tenētur", "tenēmur", "tenēminī", "tenentur"], "2p",
            { caption: "The present passive of teneō", tense: "prespass", verb: "ch14-teneo" }),
          options: forms(["tenēminī", "tenētis", "tenēbāminī", "tenēbiminī"]), answer: "tenēminī",
          whyNot: {
            "tenētis": "<i>Tenētis</i> ends in <b>-tis</b>: the active, “you (pl.) hold”. Every row of this chart is passive.",
            "tenēbāminī": "<i>Tenēbāminī</i> has the tense sign <i>-bā-</i>: the imperfect, “you (pl.) were being held”.",
            "tenēbiminī": "<i>Tenēbiminī</i> has the tense sign <i>-bi-</i>: the future, “you (pl.) will be held”."
          },
          clues: [
            { say: "The other rows end in <b>-or</b>, <b>-tur</b>, <b>-mur</b>: the passive.", eliminates: "tenētis" },
            { say: "No row of the chart has a tense sign like <i>-bi-</i>.", eliminates: "tenēbiminī" }
          ],
          why: "The chart is the present passive of <i>teneō</i>: no tense sign. “You (pl.)” ends in <b>-minī</b>: <b>tenēminī</b>, “you (pl.) are held”, as <i>monēminī</i>." },
        { id: "c18-pass-12", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailors <u>are expected</u> today.”" + GAP_PROMPT,
          words: [S(n("Nautae", "nom", "nauta")), HODIE(), T(P(pv("exspectantur", "exspectō", "are expected"), "."))],
          translation: "The sailors <b>are expected</b> today.",
          options: forms(["exspectantur", "exspectant", "exspectābunt", "exspectābuntur"]), answer: "exspectantur",
          whyNot: {
            "exspectant": "<i>Exspectant</i> ends in <b>-nt</b>: the active, “they expect”. The sailors would do the expecting.",
            "exspectābunt": "<i>Exspectābunt</i> has <i>-bu-</i> and <b>-nt</b>: the future active, “they will expect”.",
            "exspectābuntur": "<i>Exspectābuntur</i> has the tense sign <i>-bu-</i>: the future, “they will be expected”."
          },
          clues: [
            { say: "The sailors receive the action: a passive ending, not <b>-nt</b>.", eliminates: "exspectant" },
            { say: "“Are expected” is now: no tense sign <i>-bu-</i>.", eliminates: "exspectābuntur" }
          ],
          why: "“The sailors are expected”: they receive the action, so the passive. “They” ends in <b>-ntur</b>: <b>exspectantur</b>, beside the active <i>exspectant</i>." },
        { id: "c18-pass-13", type: "choice", shuffle: true,
          prompt: "Which form means “they are feared”?",
          options: forms(["timentur", "timent", "timētur", "timet"]), answer: "timentur",
          whyNot: {
            "timent": "<i>Timent</i> ends in <b>-nt</b>: the active, “they fear”. The English says “they are feared”.",
            "timētur": "<i>Timētur</i> ends in <b>-tur</b>: “he / she / it is feared”. The English says “they”.",
            "timet": "<i>Timet</i> ends in <b>-t</b>: the active, “he / she / it fears”. The English says “they are feared”."
          },
          clues: [
            { say: "“They”, not “he / she / it”.", eliminates: "timētur" },
            { say: "“Are feared”: the passive, not “they fear”.", eliminates: "timent" }
          ],
          why: "“They” in the present passive ends in <b>-ntur</b>, with a short e before it: <b>timentur</b>, beside the active <i>timent</i>." },
        { id: "c18-pass-14", type: "choice", shuffle: true,
          prompt: "Which sentence says “The boys are frightened”?",
          options: forms(["Puerī terrentur.", "Puerī terrent.", "Puerōs terrent.", "Puer terrētur."]), answer: "Puerī terrentur.",
          whyNot: {
            "Puerī terrent.": "<i>Puerī</i> is the subject form of several or “of the boy”; under either job <i>terrent</i>, <b>-nt</b>, is active.",
            "Puerōs terrent.": "<i>Puerōs</i> is the object form: “they frighten the boys”. The boys should be the subject.",
            "Puer terrētur.": "<i>Puer</i> and <i>terrētur</i>, <b>-tur</b>, are one: “the boy is frightened”. The English says boys."
          },
          clues: [
            { say: "Several boys: not a sentence about one.", eliminates: "Puer terrētur." },
            { say: "The boys are the subject, not the object form.", eliminates: "Puerōs terrent." }
          ],
          why: "<i>Puerōs terrent</i>: they frighten the boys. Make the boys the subject and the verb passive: <b>Puerī terrentur</b>, “The boys are frightened.”" }
      ]
    },
    /* ============================ FILE 2 ============================ */
    {
      id: "c18-impf", n: 2, title: "Was Being Praised: laudābar", notebook: "c18-imperfect-passive",
      blurb: "Laudābat: was praising. Laudābātur: was being praised.",
      briefing: [
        { mood: "wave",
          say: "The imperfect has a <b>passive</b> too: what was being done to the subject, or used to be done to it." },
        { mood: "point",
          say: "The tense sign <i>-bā-</i> and the passive endings: <i>laudābātur</i>, “he / she / it was being praised” or “used to be praised”." },
        { mood: "think", show: "recap",
          say: "<i>Laudābar, laudābāris, laudābātur, laudābāmur, laudābāminī, laudābantur</i>. “I” ends in <b>-r</b> after the tense sign: <i>laudābar</i>, <i>monēbar</i>." },
        { mood: "point", point: "notebook", chart: "c18-imperfect-passive",
          say: "The chart is in your <b>Notebook</b>. Mind “you (sg.)”: <i>laudāris</i> now, <i>laudābāris</i> then." },
        { mood: "search",
          say: "Let’s find each form, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "laudābar, monēbar “I was being praised, warned”" },
          { k: "verb", text: "laudābāris, monēbāris “you (sg.) were being …”" },
          { k: "verb", text: "laudābātur, monēbātur “he / she / it was being …”" },
          { k: "verb", text: "laudābāmur, monēbāmur “we were being …”" },
          { k: "verb", text: "laudābāminī, monēbāminī “you (pl.) were being …”" },
          { k: "verb", text: "laudābantur, monēbantur “they used to be …”" }
        ]
      },
      questions: [
        { id: "c18-impf-1", type: "choice", shuffle: true,
          prompt: "Which sentence says “The way was being shown”?",
          options: forms(["Via dēmōnstrābātur.", "Via dēmōnstrātur.", "Via dēmōnstrābitur.", "Via dēmōnstrābat."]), answer: "Via dēmōnstrābātur.",
          whyNot: {
            "Via dēmōnstrātur.": "<i>Dēmōnstrātur</i> has no tense sign: the present, “the way is shown”.",
            "Via dēmōnstrābitur.": "<i>Dēmōnstrābitur</i> has the tense sign <i>-bi-</i>: the future, “the way will be shown”.",
            "Via dēmōnstrābat.": "<i>Dēmōnstrābat</i> ends in <b>-t</b>: the active, “the way was showing”. <i>Via</i> is the subject form, the doer."
          },
          clues: [
            { say: "The way receives the action: a passive ending, not the active <b>-t</b>.", eliminates: "Via dēmōnstrābat." },
            { say: "“Was being”: the tense sign <i>-bā-</i>, not the future’s <i>-bi-</i>.", eliminates: "Via dēmōnstrābitur." }
          ],
          why: "The tense sign <i>-bā-</i> says “was being”, and <b>-tur</b> is passive: <b>Via dēmōnstrābātur</b>, “The way was being shown.”" },
        { id: "c18-impf-2", type: "choice", shuffle: true, gap: true,
          prompt: "“I <u>was being waited for</u> in the field.”" + GAP_PROMPT,
          words: [IN(true), n("agrō", "abl", "ager", { tag: "after in" }), T(P(pv("exspectābar", "exspectō", "I was being waited for"), "."))],
          translation: "I <b>was being waited for</b> in the field.",
          options: forms(["exspectābar", "exspectābam", "exspectābor", "exspectābātur"]), answer: "exspectābar",
          whyNot: {
            "exspectābam": "<i>Exspectābam</i> ends in <b>-m</b>: the active, “I was waiting for”. Here I receive the action.",
            "exspectābor": "<i>Exspectābor</i> has the tense sign <i>-bo-</i>: the future, “I will be waited for”.",
            "exspectābātur": "<i>Exspectābātur</i> ends in <b>-tur</b>: “he / she / it was being waited for”. The English says “I”."
          },
          clues: [
            { say: "The English says “I”: not a form for “he / she / it”.", eliminates: "exspectābātur" },
            { say: "“Was being”, not “will be”: no tense sign <i>-bo-</i>.", eliminates: "exspectābor" }
          ],
          why: "“I was being waited for”: the imperfect passive. “I” ends in <b>-r</b> after the tense sign: <b>exspectābar</b>, not the active <i>exspectābam</i>." },
        { id: "c18-impf-3", type: "choice", shuffle: true, gap: true,
          prompt: "“You (sg.) <u>used to be frightened</u> by bad rumors.”" + GAP_PROMPT,
          words: [n("Fāmīs", "means", "fāma", { g: "rumor, report" }), A(n("malīs", "abl", "malus"), "Fāmīs"), T(P(pv("terrēbāris", "terreō", "you (sg.) used to be frightened"), "."))],
          translation: "You (sg.) <b>used to be frightened</b> by bad rumors.",
          options: forms(["terrēbāris", "terrēbās", "terrēris", "terrēberis"]), answer: "terrēbāris",
          whyNot: {
            "terrēbās": "<i>Terrēbās</i> ends in <b>-s</b>: the active, “you (sg.) used to frighten”. Here you receive the action.",
            "terrēris": "<i>Terrēris</i> has no tense sign: the present, “you (sg.) are frightened”.",
            "terrēberis": "<i>Terrēberis</i> has the tense sign <i>-be-</i>: the future, “you (sg.) will be frightened”."
          },
          clues: [
            { say: "“Used to be” is past: not the future’s <i>-be-</i>.", eliminates: "terrēberis" },
            { say: "You receive the action: a passive ending, not <b>-s</b>.", eliminates: "terrēbās" }
          ],
          why: "“You (sg.)” in the passive: <i>terrēris</i> now, <b>terrēbāris</b> then, <i>terrēberis</i> to come. “Used to be” is the imperfect: <b>terrēbāris</b>." },
        { id: "c18-impf-4", type: "choice", shuffle: true,
          prompt: "Which form fills the empty row of this chart of <i>amō, amāre</i>, “love”?",
          chart: chart("The <b>imperfect passive</b> of <i>amō</i>", ["amābar", "amābāris", "amābātur", "amābāmur", "amābāminī", "amābantur"], "2s",
            { caption: "The imperfect passive of amō", tense: "impfpass", verb: "ch01-amo" }),
          options: forms(["amābāris", "amābās", "amāris", "amāberis"]), answer: "amābāris",
          whyNot: {
            "amābās": "<i>Amābās</i> ends in <b>-s</b>: the active, “you (sg.) used to love”. Every row of this chart is passive.",
            "amāris": "<i>Amāris</i> has no tense sign: the present, “you (sg.) are loved”. This chart is the imperfect.",
            "amāberis": "<i>Amāberis</i> has the tense sign <i>-be-</i>: the future, “you (sg.) will be loved”."
          },
          clues: [
            { say: "The other rows end in <b>-r</b>, <b>-tur</b>, <b>-mur</b>: the passive.", eliminates: "amābās" },
            { say: "Every other row has the tense sign <i>-bā-</i> or <i>-ba-</i>.", eliminates: "amāris" }
          ],
          why: "The chart is the imperfect passive: the tense sign <i>-bā-</i>, and “you (sg.)” ends in <b>-ris</b>: <b>amābāris</b>, “you (sg.) were being loved”." },
        { id: "c18-impf-5", type: "choice", shuffle: true, gap: true,
          prompt: "“Long ago the sea <u>used to be feared</u>.”" + GAP_PROMPT,
          words: [x("Ōlim", "ōlim", "long ago"), S(n("mare", "nom", "mare")), T(P(pv("timēbātur", "timeō", "used to be feared"), "."))],
          translation: "Long ago the sea <b>used to be feared</b>.",
          options: forms(["timēbātur", "timēbat", "timēbantur", "timētur"]), answer: "timēbātur",
          whyNot: {
            "timēbat": "<i>Mare</i> is the subject or object form; under either job <i>timēbat</i>, <b>-t</b>, is active: “was fearing”.",
            "timēbantur": "<i>Timēbantur</i> ends in <b>-ntur</b>: “they were being feared”. <i>Mare</i> is one sea.",
            "timētur": "<i>Timētur</i> has no tense sign: the present, “is feared”. The English says “used to be”."
          },
          clues: [
            { say: "One sea: not a verb that says “they”.", eliminates: "timēbantur" },
            { say: "“Used to be”, not “is”: the tense sign <i>-bā-</i>.", eliminates: "timētur" }
          ],
          why: "“Used to be feared”: the imperfect passive. The tense sign <i>-bā-</i> and <b>-tur</b> for the one sea: <b>timēbātur</b>." },
        { id: "c18-impf-6", type: "choice", shuffle: true,
          prompt: "Which form means “we were being helped”?",
          options: forms(["iuvābāmur", "iuvābāmus", "iuvābimur", "iuvābimus"]), answer: "iuvābāmur",
          whyNot: {
            "iuvābāmus": "<i>Iuvābāmus</i> ends in <b>-mus</b>: the active, “we were helping”. The English says “we were being helped”.",
            "iuvābimur": "<i>Iuvābimur</i> has the tense sign <i>-bi-</i>: the future, “we will be helped”.",
            "iuvābimus": "<i>Iuvābimus</i> has <i>-bi-</i> and <b>-mus</b>: the future active, “we will help”."
          },
          clues: [
            { say: "“Were being helped”: the passive, not the active “were helping”.", eliminates: "iuvābāmus" },
            { say: "“Were being”: the tense sign <i>-bā-</i>, not <i>-bi-</i>.", eliminates: "iuvābimur" }
          ],
          why: "The tense sign <i>-bā-</i> says “were being”, and <b>-mur</b> says “we”, passive: <b>iuvābāmur</b>." },
        { id: "c18-impf-7", type: "choice", shuffle: true,
          prompt: "Which form means “you (pl.) were being taught”?",
          options: forms(["docēbāminī", "docēbāmur", "docēbātis", "docēbāmus"]), answer: "docēbāminī",
          whyNot: {
            "docēbāmur": "<i>Docēbāmur</i> ends in <b>-mur</b>: “we were being taught”. The English says “you (pl.)”.",
            "docēbātis": "<i>Docēbātis</i> ends in <b>-tis</b>: the active, “you (pl.) were teaching”.",
            "docēbāmus": "<i>Docēbāmus</i> ends in <b>-mus</b>: the active, “we were teaching”. The English says “you (pl.)”."
          },
          clues: [
            { say: "“You (pl.)”, not “we”: no <b>-mur</b>.", eliminates: "docēbāmur" },
            { say: "“Were being taught”: the passive, not the active “were teaching”.", eliminates: "docēbātis" }
          ],
          why: "The tense sign <i>-bā-</i> says “were being”, and <b>-minī</b> says “you (pl.)”, passive: <b>docēbāminī</b>." },
        { id: "c18-impf-8", type: "choice", shuffle: true, gap: true,
          prompt: "“You (pl.) <u>used to be called</u> to the teacher.”" + GAP_PROMPT,
          words: [x("Ad", "ad", "to, toward"), n("magistrum", "acc", "magister", { tag: "after ad" }), T(P(pv("vocābāminī", "vocō", "you (pl.) used to be called"), "."))],
          translation: "You (pl.) <b>used to be called</b> to the teacher.",
          options: forms(["vocābāminī", "vocābātis", "vocābāmur", "vocābāmus"]), answer: "vocābāminī",
          whyNot: {
            "vocābātis": "<i>Vocābātis</i> ends in <b>-tis</b>: the active, “you (pl.) used to call”. Here you receive the action.",
            "vocābāmur": "<i>Vocābāmur</i> ends in <b>-mur</b>: “we used to be called”. The English says “you (pl.)”.",
            "vocābāmus": "<i>Vocābāmus</i> ends in <b>-mus</b>: the active, “we used to call”. The English says “you (pl.)”."
          },
          clues: [
            { say: "The English says “you (pl.)”: not a form for “we”.", eliminates: "vocābāmur" },
            { say: "You (pl.) receive the action: a passive ending, not <b>-tis</b>.", eliminates: "vocābātis" }
          ],
          why: "“You (pl.) used to be called”: the imperfect passive, <i>-bā-</i> and <b>-minī</b>: <b>vocābāminī</b>, beside the active <i>vocābātis</i>." },
        { id: "c18-impf-9", type: "choice", shuffle: true,
          prompt: "Which form fills the empty row of this chart of <i>teneō, tenēre</i>, “hold”?",
          chart: chart("The <b>imperfect passive</b> of <i>teneō</i>", ["tenēbar", "tenēbāris", "tenēbātur", "tenēbāmur", "tenēbāminī", "tenēbantur"], "1s",
            { caption: "The imperfect passive of teneō", tense: "impfpass", verb: "ch14-teneo" }),
          options: forms(["tenēbar", "tenēbam", "teneor", "tenēbor"]), answer: "tenēbar",
          whyNot: {
            "tenēbam": "<i>Tenēbam</i> ends in <b>-m</b>: the active, “I was holding”. Every row of this chart is passive.",
            "teneor": "<i>Teneor</i> has no tense sign: the present, “I am held”. This chart is the imperfect.",
            "tenēbor": "<i>Tenēbor</i> has the tense sign <i>-bo-</i>: the future, “I will be held”."
          },
          clues: [
            { say: "The other rows end in <b>-ris</b>, <b>-tur</b>, <b>-mur</b>: the passive.", eliminates: "tenēbam" },
            { say: "The other rows have the tense sign <i>-bā-</i> or <i>-ba-</i>, not <i>-bo-</i>.", eliminates: "tenēbor" }
          ],
          why: "“I” in the imperfect passive is <b>-r</b> after the tense sign: <b>tenēbar</b>, “I was being held”, as <i>monēbar</i>. The active is <i>tenēbam</i>." },
        { id: "c18-impf-10", type: "choice", shuffle: true,
          prompt: "Which form means “we were being moved”?",
          options: forms(["movēbāmur", "movēbāmus", "movēbimur", "movēbimus"]), answer: "movēbāmur",
          whyNot: {
            "movēbāmus": "<i>Movēbāmus</i> ends in <b>-mus</b>: the active, “we were moving”.",
            "movēbimur": "<i>Movēbimur</i> has the tense sign <i>-bi-</i>: the future, “we will be moved”.",
            "movēbimus": "<i>Movēbimus</i> has <i>-bi-</i> and <b>-mus</b>: the future active, “we will move”."
          },
          clues: [
            { say: "“Were being moved”: a passive ending, not <b>-mus</b>.", eliminates: "movēbāmus" },
            { say: "“Were being”: <i>-bā-</i>, not the future’s <i>-bi-</i>.", eliminates: "movēbimur" }
          ],
          why: "One letter tells <i>-bāmur</i> from <i>-bimur</i>: <i>-bā-</i> “were being”, <i>-bi-</i> “will be”. With <b>-mur</b> for “we”: <b>movēbāmur</b>." },
        { id: "c18-impf-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The daughters <u>used to be taught</u> well.”" + GAP_PROMPT,
          words: [S(n("Fīliae", "nom", "fīlia")), BENE(), T(P(pv("docēbantur", "doceō", "used to be taught"), "."))],
          translation: "The daughters <b>used to be taught</b> well.",
          options: forms(["docēbantur", "docēbant", "docēbunt", "docēbuntur"]), answer: "docēbantur",
          whyNot: {
            "docēbant": "<i>Docēbant</i> ends in <b>-nt</b>: the active, “they used to teach”. Here the daughters receive the teaching.",
            "docēbunt": "<i>Docēbunt</i> has <i>-bu-</i> and <b>-nt</b>: the future active, “they will teach”.",
            "docēbuntur": "<i>Docēbuntur</i> has the tense sign <i>-bu-</i>: the future, “they will be taught”."
          },
          clues: [
            { say: "The daughters receive the teaching: a passive ending, not <b>-nt</b>.", eliminates: "docēbant" },
            { say: "“Used to be”, not “will be”: <i>-ba-</i>, not <i>-bu-</i>.", eliminates: "docēbuntur" }
          ],
          why: "“Used to be taught”: the imperfect passive. “They” is <b>-ntur</b> after the tense sign: <b>docēbantur</b>, as <i>monēbantur</i>." },
        { id: "c18-impf-12", type: "choice", shuffle: true,
          prompt: "Which sentence says “The poems used to be recited”?",
          options: forms(["Carmina recitābantur.", "Carmina recitantur.", "Carmina recitābuntur.", "Carmina recitābant."]), answer: "Carmina recitābantur.",
          whyNot: {
            "Carmina recitantur.": "<i>Recitantur</i> has no tense sign: the present, “the poems are recited”.",
            "Carmina recitābuntur.": "<i>Recitābuntur</i> has the tense sign <i>-bu-</i>: the future, “the poems will be recited”.",
            "Carmina recitābant.": "<i>Carmina</i> is the subject or object form; under either job <i>recitābant</i>, <b>-nt</b>, is active."
          },
          clues: [
            { say: "“Used to be”: the tense sign <i>-ba-</i>, not <i>-bu-</i>.", eliminates: "Carmina recitābuntur." },
            { say: "The poems receive the action: a passive ending, not <b>-nt</b>.", eliminates: "Carmina recitābant." }
          ],
          why: "<b>-ntur</b> says the poems receive the action, and the tense sign says “used to be”: <b>Carmina recitābantur</b>, “The poems used to be recited.”" }
      ]
    },
    /* ============================ FILE 3 ============================ */
    {
      id: "c18-fut", n: 3, title: "Will Be Praised: laudābor", notebook: "c18-future-passive",
      blurb: "Laudābit: will praise. Laudābitur: will be praised.",
      briefing: [
        { mood: "wave",
          say: "The future <b>passive</b> says what will be done to the subject: <i>laudābitur</i>, “he / she / it will be praised”." },
        { mood: "point",
          say: "Here its tense sign is <i>-bi-</i>: it shows as <i>-bo-</i> in “I”, <i>-be-</i> in “you (sg.)”, <i>-bu-</i> in “they”: <i>laudābor</i>, <i>laudāberis</i>, <i>laudābuntur</i>." },
        { mood: "think", show: "recap",
          say: "<i>Laudābor, laudāberis, laudābitur, laudābimur, laudābiminī, laudābuntur</i>; <i>monēbor</i> … <i>monēbuntur</i>." },
        { mood: "point", point: "notebook", chart: "c18-future-passive",
          say: "The chart is in your <b>Notebook</b>. Mind “you (sg.)”: <i>laudāris</i>, <i>laudābāris</i>, <i>laudāberis</i>." },
        { mood: "search",
          say: "Let’s find each form, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "laudābor, monēbor “I will be praised, warned”" },
          { k: "verb", text: "laudāberis, monēberis “you (sg.) will be …”" },
          { k: "verb", text: "laudābitur, monēbitur “he / she / it will be …”" },
          { k: "verb", text: "laudābimur, monēbimur “we will be …”" },
          { k: "verb", text: "laudābiminī, monēbiminī “you (pl.) will be …”" },
          { k: "verb", text: "laudābuntur, monēbuntur “they will be …”" }
        ]
      },
      questions: [
        { id: "c18-fut-1", type: "choice", shuffle: true, gap: true,
          prompt: "“Tomorrow I <u>will be helped</u> by a cure.”" + GAP_PROMPT,
          words: [x("Crās", "crās", "tomorrow"), n("remediō", "means", "remedium"), T(P(pv("iuvābor", "iuvō", "I will be helped"), "."))],
          translation: "Tomorrow I <b>will be helped</b> by a cure.",
          options: forms(["iuvābor", "iuvābō", "iuvābar", "iuvābitur"]), answer: "iuvābor",
          whyNot: {
            "iuvābō": "<i>Iuvābō</i> ends in <b>-ō</b>: the active, “I will help”. Here I receive the help.",
            "iuvābar": "<i>Iuvābar</i> has the tense sign <i>-ba-</i>: the imperfect, “I was being helped”.",
            "iuvābitur": "<i>Iuvābitur</i> ends in <b>-tur</b>: “he / she / it will be helped”. The English says “I”."
          },
          clues: [
            { say: "The English says “I”: not a form for “he / she / it”.", eliminates: "iuvābitur" },
            { say: "“Will be”, not “was being”: <i>-bo-</i>, not <i>-ba-</i>.", eliminates: "iuvābar" }
          ],
          why: "“I will be helped”: the future passive. “I” ends in <b>-r</b> after the tense sign <i>-bo-</i>: <b>iuvābor</b>, beside the active <i>iuvābō</i>." },
        { id: "c18-fut-2", type: "choice", shuffle: true, gap: true,
          prompt: "“You (sg.) <u>will be taught</u> in the city.”" + GAP_PROMPT,
          words: [IN(true), n("urbe", "abl", "urbs", { tag: "after in" }), T(P(pv("docēberis", "doceō", "you (sg.) will be taught"), "."))],
          translation: "You (sg.) <b>will be taught</b> in the city.",
          options: forms(["docēberis", "docēbis", "docēris", "docēbāris"]), answer: "docēberis",
          whyNot: {
            "docēbis": "<i>Docēbis</i> ends in <b>-s</b>: the active future, “you (sg.) will teach”. Here you receive the teaching.",
            "docēris": "<i>Docēris</i> has no tense sign: the present, “you (sg.) are taught”.",
            "docēbāris": "<i>Docēbāris</i> has the tense sign <i>-bā-</i>: the imperfect, “you (sg.) were being taught”."
          },
          clues: [
            { say: "“Will be taught”: not the present, which has no tense sign.", eliminates: "docēris" },
            { say: "You receive the action: a passive ending, not <b>-s</b>.", eliminates: "docēbis" }
          ],
          why: "“You (sg.)” in the passive: <i>docēris</i> now, <i>docēbāris</i> then, <b>docēberis</b> to come, with <i>-be-</i> for “will be”." },
        { id: "c18-fut-3", type: "choice", shuffle: true,
          prompt: "Which form fills the empty row of this chart of <i>vocō, vocāre</i>, “call”?",
          chart: chart("The <b>future passive</b> of <i>vocō</i>", ["vocābor", "vocāberis", "vocābitur", "vocābimur", "vocābiminī", "vocābuntur"], "2s",
            { caption: "The future passive of vocō", tense: "futpass", verb: "ch01-voco" }),
          options: forms(["vocāberis", "vocāris", "vocābāris", "vocābis"]), answer: "vocāberis",
          whyNot: {
            "vocāris": "<i>Vocāris</i> has no tense sign: the present, “you (sg.) are called”. This chart is the future.",
            "vocābāris": "<i>Vocābāris</i> has the tense sign <i>-bā-</i>: the imperfect, “you (sg.) were being called”.",
            "vocābis": "<i>Vocābis</i> ends in <b>-s</b>: the active future, “you (sg.) will call”. Every row of this chart is passive."
          },
          clues: [
            { say: "The other rows end in <b>-r</b>, <b>-tur</b>, <b>-mur</b>: the passive.", eliminates: "vocābis" },
            { say: "The other rows have the future’s <i>-bo-</i>, <i>-bi-</i>, <i>-bu-</i>, not <i>-bā-</i>.", eliminates: "vocābāris" }
          ],
          why: "Here the future passive’s tense sign shows as <i>-be-</i> in “you (sg.)”: <b>vocāberis</b>, “you (sg.) will be called”, as <i>laudāberis</i>." },
        { id: "c18-fut-4", type: "choice", shuffle: true, gap: true,
          prompt: "“Tomorrow a new state <u>will be created</u>.”" + GAP_PROMPT,
          words: [x("Crās", "crās", "tomorrow"), S(n("cīvitās", "nom", "cīvitās")), A(n("nova", "nom", "novus"), "cīvitās"), T(P(pv("creābitur", "creō", "will be created"), "."))],
          translation: "Tomorrow a new state <b>will be created</b>.",
          options: forms(["creābitur", "creābit", "creābuntur", "creātur"]), answer: "creābitur",
          whyNot: {
            "creābit": "<i>Creābit</i> ends in <b>-t</b>: the active, “will create”. <i>Cīvitās</i> is the subject form: the state would create.",
            "creābuntur": "<i>Creābuntur</i> ends in <b>-ntur</b>: “they will be created”. <i>Cīvitās</i> is one state.",
            "creātur": "<i>Creātur</i> has no tense sign: the present, “is created”. The English says “will be”."
          },
          clues: [
            { say: "One state: not a verb that says “they”.", eliminates: "creābuntur" },
            { say: "“Will be”, not “is”: the tense sign <i>-bi-</i>.", eliminates: "creātur" }
          ],
          why: "“Will be created”: the future passive. The tense sign <i>-bi-</i> and <b>-tur</b> for the one state: <b>creābitur</b>." },
        { id: "c18-fut-5", type: "choice", shuffle: true, gap: true,
          prompt: "“I <u>will</u> not <u>be frightened</u>.”" + GAP_PROMPT,
          words: [S(pr("Ego", "nom", "ego", "I")), NON(), T(P(pv("terrēbor", "terreō", "I will be frightened"), "."))],
          translation: "I <b>will</b> not <b>be frightened</b>.",
          options: forms(["terrēbor", "terrēbō", "terrēbar", "terreor"]), answer: "terrēbor",
          whyNot: {
            "terrēbō": "<i>Terrēbō</i> ends in <b>-ō</b>: the active, “I will frighten”. Here I receive the action.",
            "terrēbar": "<i>Terrēbar</i> has the tense sign <i>-ba-</i>: the imperfect, “I was being frightened”.",
            "terreor": "<i>Terreor</i> has no tense sign: the present, “I am frightened”. The English says “will”."
          },
          clues: [
            { say: "“Will be”: the future’s <i>-bo-</i>, not <i>-ba-</i>.", eliminates: "terrēbar" },
            { say: "I receive the action: the passive <b>-r</b>, not the active <b>-ō</b>.", eliminates: "terrēbō" }
          ],
          why: "“I will be frightened”: the future passive. “I” is <b>-r</b> after the tense sign <i>-bo-</i>: <b>terrēbor</b>; <i>terreor</i> is “I am frightened”." },
        { id: "c18-fut-6", type: "choice", shuffle: true, gap: true,
          prompt: "“We <u>will be saved</u> by your (sg.) advice.”" + GAP_PROMPT,
          words: [n("Cōnsiliō", "means", "cōnsilium"), A(n("tuō", "abl", "tuus"), "Cōnsiliō"), T(P(pv("servābimur", "servō", "we will be saved"), "."))],
          translation: "We <b>will be saved</b> by your (sg.) advice.",
          options: forms(["servābimur", "servābimus", "servābāmur", "servābāmus"]), answer: "servābimur",
          whyNot: {
            "servābimus": "<i>Servābimus</i> ends in <b>-mus</b>: the active, “we will save”. Here we are saved.",
            "servābāmur": "<i>Servābāmur</i> has the tense sign <i>-bā-</i>: the imperfect, “we were being saved”.",
            "servābāmus": "<i>Servābāmus</i> has <i>-bā-</i> and <b>-mus</b>: the imperfect active, “we were saving”."
          },
          clues: [
            { say: "“Will be saved”: a passive ending, not <b>-mus</b>.", eliminates: "servābimus" },
            { say: "“Will be”: <i>-bi-</i>, not <i>-bā-</i>. One letter tells them apart.", eliminates: "servābāmur" }
          ],
          why: "One letter tells <b>servābimur</b>, “we will be saved”, from <i>servābāmur</i>, “we were being saved”: here <i>-bi-</i> is the future’s tense sign." },
        { id: "c18-fut-7", type: "choice", shuffle: true, gap: true,
          prompt: "“You (pl.) <u>will be moved</u> by this little book.”" + GAP_PROMPT,
          words: [A(pr("Hōc", "abl", "hic", "this"), "libellō"), n("libellō", "means", "libellus"), T(P(pv("movēbiminī", "moveō", "you (pl.) will be moved"), "."))],
          translation: "You (pl.) <b>will be moved</b> by this little book.",
          options: forms(["movēbiminī", "movēbitis", "movēbāminī", "movēbimur"]), answer: "movēbiminī",
          whyNot: {
            "movēbitis": "<i>Movēbitis</i> ends in <b>-tis</b>: the active, “you (pl.) will move”. Here you receive the action.",
            "movēbāminī": "<i>Movēbāminī</i> has the tense sign <i>-bā-</i>: the imperfect, “you (pl.) were being moved”.",
            "movēbimur": "<i>Movēbimur</i> ends in <b>-mur</b>: “we will be moved”. The English says “you (pl.)”."
          },
          clues: [
            { say: "The English says “you (pl.)”: not a form for “we”.", eliminates: "movēbimur" },
            { say: "“Will be”: the future’s <i>-bi-</i>, not <i>-bā-</i>.", eliminates: "movēbāminī" }
          ],
          why: "“You (pl.) will be moved”: the future passive, <i>-bi-</i> and <b>-minī</b>: <b>movēbiminī</b>, as <i>monēbiminī</i>." },
        { id: "c18-fut-8", type: "choice", shuffle: true,
          prompt: "Which form fills the empty row of this chart of <i>timeō, timēre</i>, “fear”?",
          chart: chart("The <b>future passive</b> of <i>timeō</i>", ["timēbor", "timēberis", "timēbitur", "timēbimur", "timēbiminī", "timēbuntur"], "3p",
            { caption: "The future passive of timeō", tense: "futpass", verb: "ch15-timeo" }),
          options: forms(["timēbuntur", "timēbantur", "timēbunt", "timentur"]), answer: "timēbuntur",
          whyNot: {
            "timēbantur": "<i>Timēbantur</i> has the tense sign <i>-ba-</i>: the imperfect, “they were being feared”.",
            "timēbunt": "<i>Timēbunt</i> ends in <b>-nt</b>: the active future, “they will fear”. Every row of this chart is passive.",
            "timentur": "<i>Timentur</i> has no tense sign: the present, “they are feared”. This chart is the future."
          },
          clues: [
            { say: "The other rows end in <b>-r</b>, <b>-ris</b>, <b>-tur</b>: the passive.", eliminates: "timēbunt" },
            { say: "The other rows have the future’s <i>-bo-</i>, <i>-be-</i>, <i>-bi-</i>, not <i>-ba-</i>.", eliminates: "timēbantur" }
          ],
          why: "In “they” the future’s tense sign here shows as <i>-bu-</i>: <b>timēbuntur</b>, “they will be feared”. One letter tells it from <i>timēbantur</i>." },
        { id: "c18-fut-9", type: "choice", shuffle: true,
          prompt: "Which form means “we will be taught”?",
          options: forms(["docēbimur", "docēbāmur", "docēbāmus", "docēbimus"]), answer: "docēbimur",
          whyNot: {
            "docēbāmur": "<i>Docēbāmur</i> has the tense sign <i>-bā-</i>: the imperfect, “we were being taught”.",
            "docēbāmus": "<i>Docēbāmus</i> has <i>-bā-</i> and <b>-mus</b>: the imperfect active, “we were teaching”.",
            "docēbimus": "<i>Docēbimus</i> ends in <b>-mus</b>: the active, “we will teach”."
          },
          clues: [
            { say: "“Will be”: <i>-bi-</i>, not <i>-bā-</i>.", eliminates: "docēbāmur" },
            { say: "“We will be taught”: the passive, not the active “we will teach”.", eliminates: "docēbimus" }
          ],
          why: "Here the future’s tense sign <i>-bi-</i> says “will be”, and <b>-mur</b> says “we”: <b>docēbimur</b>. One letter tells it from <i>docēbāmur</i>." },
        { id: "c18-fut-10", type: "choice", shuffle: true,
          prompt: "Which form means “they will be loved”?",
          options: forms(["amābuntur", "amābantur", "amābunt", "amābant"]), answer: "amābuntur",
          whyNot: {
            "amābantur": "<i>Amābantur</i> has the tense sign <i>-ba-</i>: the imperfect, “they were being loved”.",
            "amābunt": "<i>Amābunt</i> ends in <b>-nt</b>: the active, “they will love”.",
            "amābant": "<i>Amābant</i> has <i>-ba-</i> and <b>-nt</b>: the imperfect active, “they used to love”."
          },
          clues: [
            { say: "“They will be loved”: a passive ending, not <b>-nt</b>.", eliminates: "amābunt" },
            { say: "“Will be”: <i>-bu-</i>, not the imperfect’s <i>-ba-</i>.", eliminates: "amābantur" }
          ],
          why: "In “they” the future’s tense sign here shows as <i>-bu-</i>, with <b>-ntur</b>: <b>amābuntur</b>, “they will be loved”." },
        { id: "c18-fut-11", type: "choice", shuffle: true,
          prompt: "Which form means “you (sg.) are expected”?",
          options: forms(["exspectāris", "exspectāberis", "exspectābāris", "exspectābis"]), answer: "exspectāris",
          whyNot: {
            "exspectāberis": "<i>Exspectāberis</i> has the tense sign <i>-be-</i>: the future, “you (sg.) will be expected”.",
            "exspectābāris": "<i>Exspectābāris</i> has the tense sign <i>-bā-</i>: the imperfect, “you (sg.) were being expected”.",
            "exspectābis": "<i>Exspectābis</i> ends in <b>-s</b>: the active future, “you (sg.) will expect”."
          },
          clues: [
            { say: "“Are expected”: the present, with no tense sign like <i>-be-</i>.", eliminates: "exspectāberis" },
            { say: "“Are”, not “were being”: no <i>-bā-</i>.", eliminates: "exspectābāris" }
          ],
          why: "“You (sg.)” in the passive: <b>exspectāris</b> now, <i>exspectābāris</i> then, <i>exspectāberis</i> to come." },
        { id: "c18-fut-12", type: "choice", shuffle: true,
          prompt: "Which form means “you (sg.) were being moved”?",
          options: forms(["movēbāris", "movēris", "movēberis", "movēbis"]), answer: "movēbāris",
          whyNot: {
            "movēris": "<i>Movēris</i> has no tense sign: the present, “you (sg.) are moved”.",
            "movēberis": "<i>Movēberis</i> has the tense sign <i>-be-</i>: the future, “you (sg.) will be moved”.",
            "movēbis": "<i>Movēbis</i> ends in <b>-s</b>: the active future, “you (sg.) will move”."
          },
          clues: [
            { say: "“Were being”: a tense sign, so not the present.", eliminates: "movēris" },
            { say: "“Were being”, not “will be”: <i>-bā-</i>, not <i>-be-</i>.", eliminates: "movēberis" }
          ],
          why: "“You (sg.)” in the passive: <i>movēris</i> now, <b>movēbāris</b> then, <i>movēberis</i> to come." },
        { id: "c18-fut-13", type: "choice", shuffle: true,
          prompt: "Which sentence says “The book will be held”?",
          options: forms(["Liber tenēbitur.", "Liber tenētur.", "Liber tenēbātur.", "Liber tenēbit."]), answer: "Liber tenēbitur.",
          whyNot: {
            "Liber tenētur.": "<i>Tenētur</i> has no tense sign: the present, “the book is held”.",
            "Liber tenēbātur.": "<i>Tenēbātur</i> has the tense sign <i>-bā-</i>: the imperfect, “the book was being held”.",
            "Liber tenēbit.": "<i>Tenēbit</i> ends in <b>-t</b>: the active, “the book will hold”. <i>Liber</i> is the subject form, the doer."
          },
          clues: [
            { say: "The book receives the action: a passive ending, not <b>-t</b>.", eliminates: "Liber tenēbit." },
            { say: "“Will be”: the future’s <i>-bi-</i>, not <i>-bā-</i>.", eliminates: "Liber tenēbātur." }
          ],
          why: "The tense sign <i>-bi-</i> says “will be”, and <b>-tur</b> is passive: <b>Liber tenēbitur</b>, “The book will be held.”" },
        { id: "c18-fut-14", type: "choice", shuffle: true,
          prompt: "Which sentence says “You (pl.) will be missed”?",
          options: forms(["Vōs dēsīderābiminī.", "Vōs dēsīderāminī.", "Vōs dēsīderābāminī.", "Vōs dēsīderābitis."]), answer: "Vōs dēsīderābiminī.",
          whyNot: {
            "Vōs dēsīderāminī.": "<i>Dēsīderāminī</i> has no tense sign: the present, “you (pl.) are missed”.",
            "Vōs dēsīderābāminī.": "<i>Dēsīderābāminī</i> has the tense sign <i>-bā-</i>: the imperfect, “you (pl.) were being missed”.",
            "Vōs dēsīderābitis.": "<i>Dēsīderābitis</i> ends in <b>-tis</b>: the active, “you (pl.) will miss”."
          },
          clues: [
            { say: "“Will be missed”: the passive <b>-minī</b>, not the active <b>-tis</b>.", eliminates: "Vōs dēsīderābitis." },
            { say: "“Will be”: a tense sign, so not the present.", eliminates: "Vōs dēsīderāminī." }
          ],
          why: "Here the future’s tense sign <i>-bi-</i> and the passive <b>-minī</b>: <b>Vōs dēsīderābiminī</b>, “You (pl.) will be missed.”" }
      ]
    },
    /* ============================ FILE 4 ============================ */
    {
      id: "c18-inf", n: 4, title: "To Be Praised: laudārī", notebook: "c18-present-passive",
      blurb: "Laudāre: to praise. Laudārī: to be praised.",
      briefing: [
        { mood: "wave",
          say: "The <b>passive</b> has an infinitive too: <i>laudārī</i>, “to be praised”; <i>monērī</i>, “to be warned”." },
        { mood: "point",
          say: "Here the active infinitive’s last <i>-e</i> becomes <i>-ī</i>: <i>laudāre</i>, <i>laudārī</i>; <i>monēre</i>, <i>monērī</i>." },
        { mood: "think", show: "recap",
          say: "It stands where the active infinitive stands: with <i>possum</i>, <i>dēbeō</i> and <i>cupiō</i>. <i>Laudārī cupit</i>, “he / she / it wishes to be praised”." },
        { mood: "point", point: "notebook", chart: "c18-present-passive",
          say: "It is the last line of the present passive chart in your <b>Notebook</b>. Mind <i>laudāris</i>, “you (sg.) are praised”." },
        { mood: "search",
          say: "Let’s find each form, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "laudārī “to be praised” (laudāre “to praise”)" },
          { k: "verb", text: "laudāris “you (sg.) are praised”" },
          { k: "verb", text: "monērī “to be warned” (monēre “to warn”)" },
          { k: "verb", text: "monēris “you (sg.) are warned”" }
        ]
      },
      questions: [
        { id: "c18-inf-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The poem <u>can be recited</u> today.”" + GAP_PROMPT,
          words: [S(n("Carmen", "nom", "carmen")), HODIE(), T(v("recitārī", "recitō", "to be recited", { tag: "infinitive" })), P(v("potest", "possum", "can"), ".")],
          translation: "The poem <b>can be recited</b> today.",
          options: forms(["recitārī", "recitāre", "recitātur", "recitābitur"]), answer: "recitārī",
          whyNot: {
            "recitāre": "<i>Carmen</i> is the subject or object form; under either job <i>recitāre</i> is the active “to recite”.",
            "recitātur": "<i>Recitātur</i> is a verb of its own, “is recited”. With <i>potest</i> an infinitive stands.",
            "recitābitur": "<i>Recitābitur</i> is a verb of its own, the future: “will be recited”. With <i>potest</i> an infinitive stands."
          },
          clues: [
            { say: "<i>Potest</i>, “can”, takes an infinitive: not a verb with a person of its own.", eliminates: "recitātur" },
            { say: "The poem receives the action: the passive infinitive, not the active.", eliminates: "recitāre" }
          ],
          why: "Here the active infinitive’s last <i>-e</i> becomes <i>-ī</i>: <i>recitāre</i>, <b>recitārī</b>, “to be recited”. With <i>potest</i>: “can be recited”." },
        { id: "c18-inf-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The girls <u>ought to be taught</u> well.”" + GAP_PROMPT,
          words: [S(n("Puellae", "nom", "puella")), BENE(), T(v("docērī", "doceō", "to be taught", { tag: "infinitive" })), P(v("dēbent", "dēbeō", "ought"), ".")],
          translation: "The girls <b>ought to be taught</b> well.",
          options: forms(["docērī", "docēre", "docēris", "docentur"]), answer: "docērī",
          whyNot: {
            "docēre": "<i>Docēre</i> is the active infinitive, “to teach”: the girls would do the teaching. Here they are taught.",
            "docēris": "<i>Docēris</i> is a verb of its own, “you (sg.) are taught”, not “to be taught”.",
            "docentur": "<i>Docentur</i> is a verb of its own, “they are taught”. With <i>dēbent</i> an infinitive stands."
          },
          clues: [
            { say: "<i>Dēbent</i>, “ought”, takes an infinitive: not <b>-ntur</b>.", eliminates: "docentur" },
            { say: "The girls receive the teaching: the passive infinitive.", eliminates: "docēre" }
          ],
          why: "“To be taught”: the active <i>docēre</i> with <i>-ī</i> for its last <i>-e</i>, <b>docērī</b>. With <i>dēbent</i>: “ought to be taught”." },
        { id: "c18-inf-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailors <u>wish to be saved</u>.”" + GAP_PROMPT,
          words: [S(n("Nautae", "nom", "nauta")), T(v("servārī", "servō", "to be saved", { tag: "infinitive" })), P(v("cupiunt", "cupiō", "wish"), ".")],
          translation: "The sailors <b>wish to be saved</b>.",
          options: forms(["servārī", "servāre", "servāris", "servantur"]), answer: "servārī",
          whyNot: {
            "servāre": "<i>Servāre</i> is the active infinitive, “to save”: the sailors would do the saving.",
            "servāris": "<i>Servāris</i> is a verb of its own, “you (sg.) are saved”, not “to be saved”.",
            "servantur": "<i>Servantur</i> is a verb of its own, “they are saved”. With <i>cupiunt</i> an infinitive stands."
          },
          clues: [
            { say: "<i>Cupiunt</i>, “wish”, takes an infinitive: not <b>-ris</b>.", eliminates: "servāris" },
            { say: "The sailors are saved: the passive infinitive, not the active.", eliminates: "servāre" }
          ],
          why: "“To be saved”: <i>servāre</i> with <i>-ī</i> for its last <i>-e</i>, <b>servārī</b>. It stands with <i>cupiunt</i>, as an active infinitive would." },
        { id: "c18-inf-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The gate <u>can be moved</u>.”" + GAP_PROMPT,
          words: [S(n("Porta", "nom", "porta")), T(v("movērī", "moveō", "to be moved", { tag: "infinitive" })), P(v("potest", "possum", "can"), ".")],
          translation: "The gate <b>can be moved</b>.",
          options: forms(["movērī", "movēre", "movētur", "movēris"]), answer: "movērī",
          whyNot: {
            "movēre": "<i>Movēre</i> is the active infinitive, “to move”: the gate would move something.",
            "movētur": "<i>Movētur</i> is a verb of its own, “is moved”. With <i>potest</i> an infinitive stands.",
            "movēris": "<i>Movēris</i> is a verb of its own, “you (sg.) are moved”, not “to be moved”."
          },
          clues: [
            { say: "<i>Potest</i>, “can”, takes an infinitive: not <b>-tur</b>.", eliminates: "movētur" },
            { say: "The gate is moved: the passive infinitive.", eliminates: "movēre" }
          ],
          why: "“To be moved”: <i>movēre</i> with <i>-ī</i> for its last <i>-e</i>, <b>movērī</b>. With <i>potest</i>: “can be moved”." },
        { id: "c18-inf-5", type: "choice", shuffle: true, gap: true,
          prompt: "“No one <u>wishes to be frightened</u>.”" + GAP_PROMPT,
          words: [S(n("Nēmō", "nom", "nēmō")), T(v("terrērī", "terreō", "to be frightened", { tag: "infinitive" })), P(v("cupit", "cupiō", "wishes"), ".")],
          translation: "No one <b>wishes to be frightened</b>.",
          options: forms(["terrērī", "terrēre", "terrētur", "terrēris"]), answer: "terrērī",
          whyNot: {
            "terrēre": "<i>Terrēre</i> is the active infinitive, “to frighten”: “no one wishes to frighten” is another sentence.",
            "terrētur": "<i>Terrētur</i> is a verb of its own, “is frightened”. With <i>cupit</i> an infinitive stands.",
            "terrēris": "<i>Terrēris</i> is a verb of its own, “you (sg.) are frightened”, not “to be frightened”."
          },
          clues: [
            { say: "<i>Cupit</i>, “wishes”, takes an infinitive: not <b>-tur</b>.", eliminates: "terrētur" },
            { say: "“To be frightened”: the passive infinitive, not the active.", eliminates: "terrēre" }
          ],
          why: "“To be frightened”: <i>terrēre</i> with <i>-ī</i> for its last <i>-e</i>, <b>terrērī</b>, the infinitive beside <i>cupit</i>." },
        { id: "c18-inf-6", type: "choice", shuffle: true,
          prompt: "Which form means “to be called”?",
          options: forms(["vocārī", "vocāre", "vocāris", "vocātur"]), answer: "vocārī",
          whyNot: {
            "vocāre": "<i>Vocāre</i> is the active infinitive, “to call”. The English says “to be called”.",
            "vocāris": "<i>Vocāris</i> ends in <b>-ris</b>: “you (sg.) are called”, a verb of its own.",
            "vocātur": "<i>Vocātur</i> ends in <b>-tur</b>: “he / she / it is called”."
          },
          clues: [
            { say: "“To be”: an infinitive, not a form with a person like <b>-tur</b>.", eliminates: "vocātur" },
            { say: "“To be called”: the passive, not the active “to call”.", eliminates: "vocāre" }
          ],
          why: "The passive infinitive here has <i>-ī</i> for the active’s last <i>-e</i>: <b>vocārī</b>, “to be called”. Here <i>vocāre</i> is the active “to call”." },
        { id: "c18-inf-7", type: "choice", shuffle: true,
          prompt: "Which form means “to be feared”?",
          options: forms(["timērī", "timēre", "timēris", "timētur"]), answer: "timērī",
          whyNot: {
            "timēre": "<i>Timēre</i> is the active infinitive, “to fear”. The English says “to be feared”.",
            "timēris": "<i>Timēris</i> ends in <b>-ris</b>: “you (sg.) are feared”, a verb of its own.",
            "timētur": "<i>Timētur</i> ends in <b>-tur</b>: “he / she / it is feared”."
          },
          clues: [
            { say: "“To be”: an infinitive, not a form with a person like <b>-tur</b>.", eliminates: "timētur" },
            { say: "<i>Timēris</i>, with <b>-ris</b>, is “you (sg.) are feared”: a person, not “to be”.", eliminates: "timēris" }
          ],
          why: "The active <i>timēre</i> with <i>-ī</i> for its last <i>-e</i>: <b>timērī</b>, “to be feared”. Here <i>timēre</i> is the active “to fear”." },
        { id: "c18-inf-8", type: "choice", shuffle: true,
          prompt: "Which form means “you (sg.) are held”?",
          options: forms(["tenēris", "tenērī", "tenēs", "tenēberis"]), answer: "tenēris",
          whyNot: {
            "tenērī": "<i>Tenērī</i> is the passive infinitive, “to be held”: it ends in <i>-ī</i>, not <b>-ris</b>.",
            "tenēs": "<i>Tenēs</i> ends in <b>-s</b>: the active, “you (sg.) hold”.",
            "tenēberis": "<i>Tenēberis</i> has the tense sign <i>-be-</i>: the future, “you (sg.) will be held”."
          },
          clues: [
            { say: "“Are held”: the present, no tense sign like <i>-be-</i>.", eliminates: "tenēberis" },
            { say: "“You (sg.) are”: a person, so not the infinitive “to be held”.", eliminates: "tenērī" }
          ],
          why: "<i>Tenērī</i> and <b>tenēris</b> differ at the end: <i>-ī</i> “to be held”, <b>-ris</b> “you (sg.) are held”." },
        { id: "c18-inf-9", type: "choice", shuffle: true,
          prompt: "Which form of <i>amō</i> is the passive infinitive?",
          options: forms(["amārī", "amāre", "amāris", "amantur"]), answer: "amārī",
          whyNot: {
            "amāre": "<i>Amāre</i> is the active infinitive, “to love”.",
            "amāris": "<i>Amāris</i> ends in <b>-ris</b>: “you (sg.) are loved”, a verb with a person.",
            "amantur": "<i>Amantur</i> ends in <b>-ntur</b>: “they are loved”, a verb with a person."
          },
          clues: [
            { say: "An infinitive has no person: not <b>-ntur</b>.", eliminates: "amantur" },
            { say: "The passive infinitive: not the active “to love”.", eliminates: "amāre" }
          ],
          why: "The active <i>amāre</i> with <i>-ī</i> for its last <i>-e</i>: <b>amārī</b>, “to be loved”. Here <i>amāre</i> is the active “to love”." },
        { id: "c18-inf-10", type: "choice", shuffle: true,
          prompt: "Which sentence says “The girl wishes to be helped”?",
          options: forms(["Puella iuvārī cupit.", "Puella iuvāre cupit.", "Puellam iuvāre cupit.", "Puella iuvātur."]), answer: "Puella iuvārī cupit.",
          whyNot: {
            "Puella iuvāre cupit.": "<i>Iuvāre</i> is the active infinitive: “the girl wishes to help”.",
            "Puellam iuvāre cupit.": "<i>Puellam</i> is the object form: “he / she / it wishes to help the girl”. The girl does not wish.",
            "Puella iuvātur.": "<i>Iuvātur</i> is passive, but nothing here says “wishes”: “the girl is helped”."
          },
          clues: [
            { say: "The girl wishes: <i>cupit</i> must stand.", eliminates: "Puella iuvātur." },
            { say: "The girl is the subject: <i>puella</i>, not the object form.", eliminates: "Puellam iuvāre cupit." }
          ],
          why: "<i>Cupit</i> “wishes”, with the passive infinitive <i>iuvārī</i> “to be helped”: <b>Puella iuvārī cupit</b>, “The girl wishes to be helped.”" }
      ]
    },
    /* ============================ FILE 5 ============================ */
    {
      id: "c18-agent", n: 5, title: "By Whom or by What?", notebook: "c18-present-passive",
      blurb: "Ā rēgīnā: by the queen. Litterīs: by a letter. Person or thing?",
      briefing: [
        { mood: "wave",
          say: "Beside a passive verb, an ablative can tell who or what does the action: the <b>agent</b>, the person by whom it is done, or the <b>means</b>." },
        { mood: "point",
          say: "Here the agent is <i>ā</i> or <i>ab</i> and a person in the ablative, beside a passive verb: <i>Fēmina ā rēgīnā monētur</i>, “The woman is warned by the queen.”" },
        { mood: "think", show: "recap",
          say: "The means is a thing in the ablative with no preposition: <i>Fēmina litterīs monētur</i>, “The woman is warned by a letter.” English says “by” for both." },
        { mood: "point", point: "notebook", chart: "c18-present-passive",
          say: "The present passive is in your <b>Notebook</b>: its endings are <b>-or</b>, <b>-ris</b>, <b>-tur</b>, <b>-mur</b>, <b>-minī</b>, <b>-ntur</b>. <i>Ab</i> before a vowel or h." },
        { mood: "search",
          say: "Let’s find each job, Detective, and say a sentence in the passive or the active." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "agent", text: "ā rēgīnā monētur, ab amīcō docētur “by the queen, by a friend”" },
          { k: "means", text: "litterīs monētur, librō docētur “by a letter, with a book”" }
        ]
      },
      questions: [
        { id: "c18-agent-1", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [S(n("Puer", "nom", "puer")), AB("ā"), T(n("magistrō", "agent", "magister")), P(pv("laudātur", "laudō", "is praised"), ".")],
          translation: "The boy is praised <b>by the teacher</b>.",
          options: opts(["agent", "means", "accomp", "nom"]), answer: "agent",
          whyNot: {
            means: "The means is a thing, with no preposition. A teacher is a person, and <i>ā</i> stands before him.",
            accomp: "That would be <i>cum magistrō</i>, “with the teacher”. Here <i>ā</i> stands, and the teacher praises.",
            nom: "The subject is <i>Puer</i>. <i>Magistrō</i> is the dative or ablative of one; after <i>ā</i> it is the ablative."
          },
          clues: [
            { say: "<i>Laudātur</i> ends in <b>-tur</b>: passive. The subject is <i>Puer</i>, who is praised.", eliminates: "nom" },
            { say: "<i>Ā</i> stands before <i>magistrō</i>, not <i>cum</i>.", eliminates: "accomp" }
          ],
          why: "<i>Laudātur</i> ends in <b>-tur</b>: passive. <i>Ā</i> and a person, the teacher, say by whom it is done: the <b>agent</b>." },
        { id: "c18-agent-2", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [S(n("Puer", "nom", "puer")), T(n("verbīs", "means", "verbum")), n("magistrī", "gen", "magister"), P(pv("terrētur", "terreō", "is frightened"), ".")],
          translation: "The boy is frightened <b>by the teacher’s words</b>.",
          options: opts(["means", "agent", "accomp", "dat"]), answer: "means",
          whyNot: {
            agent: "Here the agent would be <i>ā</i> or <i>ab</i> and a person. No <i>ā</i> stands here; <i>magistrī</i> only says whose words.",
            accomp: "That needs <i>cum</i> and a person. No <i>cum</i> stands here, and words are not people.",
            dat: "<i>Verbīs</i> is the dative or ablative of several, but nothing is given to the words: the ablative here."
          },
          clues: [
            { say: "Nothing is given to anyone here.", eliminates: "dat" },
            { say: "No <i>ā</i> or <i>ab</i> stands before <i>verbīs</i>. Are words a person or a thing?", eliminates: "agent" }
          ],
          why: "<i>Terrētur</i> ends in <b>-tur</b>: passive. Words are a thing, with no preposition: the <b>means</b>. <i>Magistrī</i> only says whose." },
        { id: "c18-agent-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The father is loved <u>by</u> his daughter.”" + GAP_PROMPT,
          words: [S(n("Pater", "nom", "pater")), T(AB("ā")), n("fīliā", "agent", "fīlia"), P(pv("amātur", "amō", "is loved"), ".")],
          translation: "The father is loved <b>by</b> his daughter.",
          options: forms(["ā", "cum", "in", "sine"]), answer: "ā",
          whyNot: {
            "cum": "<i>Cum</i> is “with”: the father would be loved together with his daughter, by someone else.",
            "in": "<i>In</i> is “in, on”: no place is named here.",
            "sine": "<i>Sine</i> is “without”. The English says “by”."
          },
          clues: [
            { say: "“By” a person, beside a passive verb: not “with”.", eliminates: "cum" },
            { say: "No place is named here.", eliminates: "in" }
          ],
          why: "“By his daughter”: the agent, <b>ā</b> and a person in the ablative. Here <b>ā</b> stands before a consonant: <i>ā fīliā</i>." },
        { id: "c18-agent-4", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [S(n("Cīvitās", "nom", "cīvitās")), T(n("sapientiā", "means", "sapientia")), P(pv("servābātur", "servō", "was being saved"), ".")],
          translation: "The state was being saved <b>by wisdom</b>.",
          options: opts(["means", "agent", "nom", "accomp"]), answer: "means",
          whyNot: {
            agent: "Wisdom is a thing, and no <i>ā</i> or <i>ab</i> stands before it.",
            nom: "The subject is <i>Cīvitās</i>. The subject form is <i>sapientia</i>, short a; <i>sapientiā</i>, long ā, is the ablative.",
            accomp: "That needs <i>cum</i> and a person. No <i>cum</i> stands here, and wisdom is not a person."
          },
          clues: [
            { say: "<i>Cīvitās</i> is the subject; <i>sapientiā</i> ends in a long ā.", eliminates: "nom" },
            { say: "No <i>ā</i> or <i>ab</i> before it: is wisdom a person or a thing?", eliminates: "agent" }
          ],
          why: "<i>Servābātur</i> ends in <b>-tur</b>, after the tense sign <i>-bā-</i>: passive. Wisdom is a thing, with no preposition: the <b>means</b>." },
        { id: "c18-agent-5", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [S(n("Urbs", "nom", "urbs")), AB("ā"), T(n("cīvibus", "agent", "cīvis")), P(pv("amātur", "amō", "is loved"), ".")],
          translation: "The city is loved <b>by the citizens</b>.",
          options: opts(["agent", "means", "dat", "accomp"]), answer: "agent",
          whyNot: {
            means: "The means is a thing, with no preposition. Citizens are people, and <i>ā</i> stands before them.",
            dat: "<i>Cīvibus</i> is the dative or ablative of several; after <i>ā</i> it is the ablative, and nothing is given to them.",
            accomp: "That would be <i>cum cīvibus</i>, “with the citizens”. Here <i>ā</i> stands: the citizens love."
          },
          clues: [
            { say: "Nothing is given to the citizens; <i>ā</i> takes the ablative.", eliminates: "dat" },
            { say: "<i>Ā</i> stands before <i>cīvibus</i>, not <i>cum</i>.", eliminates: "accomp" }
          ],
          why: "<i>Amātur</i> ends in <b>-tur</b>: passive. <i>Cīvibus</i> is the dative or ablative of several; after <i>ā</i> only the ablative stands: people, the <b>agent</b>." },
        { id: "c18-agent-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The old man is helped <u>by</u> his wife.”" + GAP_PROMPT,
          words: [S(n("Senex", "nom", "senex")), T(AB("ab")), n("uxōre", "agent", "uxor"), P(pv("iuvātur", "iuvō", "is helped"), ".")],
          translation: "The old man is helped <b>by</b> his wife.",
          options: forms(["ab", "ā", "cum", "in"]), answer: "ab",
          whyNot: {
            "ā": "Before a vowel or h the form is <i>ab</i>: <i>uxōre</i> begins with u.",
            "cum": "<i>Cum</i> is “with”: both would be helped together, by someone else.",
            "in": "<i>In</i> is “in, on”: no place is named here."
          },
          clues: [
            { say: "<i>Uxōre</i> begins with a vowel.", eliminates: "ā" },
            { say: "“By” a person, beside a passive verb: not “with”.", eliminates: "cum" }
          ],
          why: "“By his wife”: the agent. Before a vowel or h it is <b>ab</b>, as in <i>ab uxōre</i>." },
        { id: "c18-agent-7", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [S(n("Lībertās", "nom", "lībertās")), T(n("pecūniā", "means", "pecūnia")), NON(), P(pv("servātur", "servō", "is saved"), ".")],
          translation: "Liberty is not saved <b>by money</b>.",
          options: opts(["means", "agent", "nom", "accomp"]), answer: "means",
          whyNot: {
            agent: "Money is a thing, and no <i>ā</i> or <i>ab</i> stands before it.",
            nom: "The subject is <i>Lībertās</i>. The subject form is <i>pecūnia</i>, short a; <i>pecūniā</i>, long ā, is the ablative.",
            accomp: "That needs <i>cum</i> and a person. No <i>cum</i> stands here, and money is not a person."
          },
          clues: [
            { say: "<i>Lībertās</i> is the subject; <i>pecūniā</i> ends in a long ā.", eliminates: "nom" },
            { say: "No <i>ā</i> or <i>ab</i> before it: is money a person or a thing?", eliminates: "agent" }
          ],
          why: "<i>Servātur</i> ends in <b>-tur</b>: passive. Money is a thing, with no preposition: the <b>means</b>." },
        { id: "c18-agent-8", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [AB("Ā"), T(n("tyrannō", "agent", "tyrannus")), P(pv("terreor", "terreō", "I am frightened"), ".")],
          translation: "I am frightened <b>by the tyrant</b>.",
          options: opts(["agent", "dat", "means", "accomp"]), answer: "agent",
          whyNot: {
            dat: "<i>Tyrannō</i> is the dative or ablative of one; after <i>ā</i> it is the ablative, and nothing is given to him.",
            means: "The means is a thing, with no preposition. A tyrant is a person, and <i>ā</i> stands before him.",
            accomp: "That would be <i>cum tyrannō</i>, “with the tyrant”. Here <i>ā</i> stands: the tyrant frightens."
          },
          clues: [
            { say: "Nothing is given to the tyrant; <i>ā</i> takes the ablative.", eliminates: "dat" },
            { say: "<i>Ā</i> stands before <i>tyrannō</i>, not <i>cum</i>.", eliminates: "accomp" }
          ],
          why: "<i>Terreor</i> ends in <b>-or</b>: passive. <i>Tyrannō</i> is the dative or ablative of one; after <i>ā</i> only the ablative stands: a person, the <b>agent</b>." },
        { id: "c18-agent-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The brother is praised by his <u>sisters</u>.”" + GAP_PROMPT,
          words: [S(n("Frāter", "nom", "frāter")), AB("ā"), T(n("sorōribus", "agent", "soror")), P(pv("laudātur", "laudō", "is praised"), ".")],
          translation: "The brother is praised by his <b>sisters</b>.",
          options: forms(["sorōribus", "sorōrēs", "sorōre", "sorōrem"]), answer: "sorōribus",
          whyNot: {
            "sorōrēs": "<i>Sorōrēs</i> is the subject or object form of several. After <i>ā</i> comes the ablative; the subject is <i>Frāter</i>.",
            "sorōre": "<i>Sorōre</i> is the ablative of one, “by his sister”. The English says “sisters”.",
            "sorōrem": "<i>Sorōrem</i> is the object form of one. <i>Ā</i> takes the ablative, and the English says “sisters”."
          },
          clues: [
            { say: "The English says “sisters”: several.", eliminates: "sorōre" },
            { say: "After <i>ā</i> comes the ablative, not the object form.", eliminates: "sorōrem" }
          ],
          why: "<b>Sorōribus</b> is the dative or ablative of several; after <i>ā</i> it is the ablative: the agent, “by his sisters”." },
        { id: "c18-agent-10", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [S(n("Carmina", "nom", "carmen")), AB("ā"), T(n("puellīs", "agent", "puella")), P(pv("amantur", "amō", "are loved"), ".")],
          translation: "The poems are loved <b>by the girls</b>.",
          options: opts(["agent", "dat", "means", "accomp"]), answer: "agent",
          whyNot: {
            dat: "<i>Puellīs</i> is the dative or ablative of several; after <i>ā</i> it is the ablative, and nothing is given to them.",
            means: "The means is a thing, with no preposition. Girls are people, and <i>ā</i> stands before them.",
            accomp: "That would be <i>cum puellīs</i>, “with the girls”. Here <i>ā</i> stands: the girls love."
          },
          clues: [
            { say: "Nothing is given to the girls; <i>ā</i> takes the ablative.", eliminates: "dat" },
            { say: "<i>Ā</i> stands before <i>puellīs</i>, not <i>cum</i>.", eliminates: "accomp" }
          ],
          why: "<i>Amantur</i> ends in <b>-ntur</b>: passive. <i>Ā</i> and people, the girls, say by whom: the <b>agent</b>." },
        { id: "c18-agent-11", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [AB("Ā"), n("magistrō", "agent", "magister"), T(n("cōnsiliō", "means", "cōnsilium")), P(pv("iuvāmur", "iuvō", "we are helped"), ".")],
          translation: "We are helped <b>with advice</b> by the teacher.",
          options: opts(["means", "agent", "dat", "accomp"]), answer: "means",
          whyNot: {
            agent: "The agent here is <i>ā magistrō</i>, the teacher. Advice is a thing, with no preposition.",
            dat: "<i>Cōnsiliō</i> is the dative or ablative of one, but nothing is given to the advice: the ablative here.",
            accomp: "That needs <i>cum</i> and a person. No <i>cum</i> stands here, and advice is not a person."
          },
          clues: [
            { say: "<i>Ā</i> stands before <i>magistrō</i>, not before <i>cōnsiliō</i>.", eliminates: "agent" },
            { say: "Nothing is given to the advice.", eliminates: "dat" }
          ],
          why: "<i>Iuvāmur</i> ends in <b>-mur</b>: passive. Two ablatives: <i>ā magistrō</i>, a person, the agent; <i>cōnsiliō</i>, a thing with no preposition, the <b>means</b>." },
        { id: "c18-agent-12", type: "choice", shuffle: true, gap: true,
          prompt: "“The citizens are moved <u>by words</u>.”" + GAP_PROMPT,
          words: [S(n("Cīvēs", "nom", "cīvis")), T(n("verbīs", "means", "verbum")), P(pv("moventur", "moveō", "are moved"), ".")],
          translation: "The citizens are moved <b>by words</b>.",
          options: forms(["verbīs", "verba", "dōnīs", "verbō"]), answer: "verbīs",
          whyNot: {
            "verba": "<i>Verba</i> is the subject or object form of several. The subject is <i>Cīvēs</i>; the means is ablative.",
            "dōnīs": "<i>Dōnīs</i> is the dative or ablative of several, “by gifts”: a means too, but the English says “words”.",
            "verbō": "<i>Verbō</i> is the dative or ablative of one, “by a word”. The English says “words”."
          },
          clues: [
            { say: "The English says “words”: several.", eliminates: "verbō" },
            { say: "“Words”, not “gifts”.", eliminates: "dōnīs" }
          ],
          why: "“By words”: a thing, the means, so the ablative with no preposition. Several words: <b>verbīs</b>, not <i>verbō</i>. <i>Cīvēs</i> is the subject of <i>moventur</i>." },
        { id: "c18-agent-13", type: "choice", shuffle: true,
          prompt: "Which sentence says the king is praised <b>by</b> his mother?",
          options: forms(["Rēx ā mātre laudātur.", "Māter ā rēge venit.", "Rēx mātrem laudat.", "Māter ā rēge laudātur."]), answer: "Rēx ā mātre laudātur.",
          whyNot: {
            "Māter ā rēge venit.": "<i>Venit</i> is active, a verb of coming: the mother comes from the king.",
            "Rēx mātrem laudat.": "<i>Laudat</i> is active: the king praises his mother.",
            "Māter ā rēge laudātur.": "Turned round: the mother is praised by the king."
          },
          clues: [
            { say: "The king receives the praise: a passive verb.", eliminates: "Rēx mātrem laudat." },
            { say: "The king is the subject: <i>rēx</i>, not <i>māter</i>.", eliminates: "Māter ā rēge laudātur." }
          ],
          why: "The king receives the action: the subject of the passive <i>laudātur</i>. Beside it <i>ā mātre</i> is “by his mother”; beside <i>venit</i>, <i>ā rēge</i> is “from the king”." },
        { id: "c18-agent-14", type: "choice", shuffle: true,
          prompt: "Which sentence says the citizen is praised <b>by</b> the consul?",
          options: forms(["Cīvis ā cōnsule laudātur.", "Cīvis cum cōnsule laudātur.", "Cōnsul ā cīve laudātur.", "Cōnsul cīve laudātur."]), answer: "Cīvis ā cōnsule laudātur.",
          whyNot: {
            "Cīvis cum cōnsule laudātur.": "<i>Cum</i> and a person is “with”: the citizen is praised together with the consul, by someone else.",
            "Cōnsul ā cīve laudātur.": "Turned round: the consul is praised by the citizen.",
            "Cōnsul cīve laudātur.": "Turned round: the consul is praised. Here the agent, a person, stands after <i>ā</i> or <i>ab</i>; <i>cīve</i> has no <i>ā</i>."
          },
          clues: [
            { say: "The citizen is praised: the consul is not the subject.", eliminates: "Cōnsul ā cīve laudātur." },
            { say: "“By” the consul: not <i>cum</i>, “with”.", eliminates: "Cīvis cum cōnsule laudātur." }
          ],
          why: "The citizen receives the action: the subject of the passive <i>laudātur</i>. The consul does it: the agent, after <i>ā</i>, <i>ā cōnsule</i>. <i>Cum</i> is “with”." },
        { id: "c18-agent-15", type: "choice", shuffle: true,
          prompt: "<i>Discipulus magistrum iuvat.</i> Which sentence says the same in the <b>passive</b>?",
          options: forms(["Magister ā discipulō iuvātur.", "Discipulus magistrō iuvātur.", "Magister discipulō iuvātur.", "Magister ā discipulō iuvat."]), answer: "Magister ā discipulō iuvātur.",
          whyNot: {
            "Discipulus magistrō iuvātur.": "Turned round, and <i>magistrō</i> has no <i>ā</i>: the student is helped. Here the teacher receives the help.",
            "Magister discipulō iuvātur.": "<i>Discipulō</i> is the dative or ablative of one, with no <i>ā</i>. Here the agent, a person, stands after <i>ā</i> or <i>ab</i>.",
            "Magister ā discipulō iuvat.": "<i>Iuvat</i> is still active, “he / she / it helps”. Here the passive verb ends in <b>-tur</b>: <i>iuvātur</i>."
          },
          clues: [
            { say: "The one who is helped, <i>magistrum</i>, becomes the subject: <i>Magister</i>.", eliminates: "Discipulus magistrō iuvātur." },
            { say: "Here the passive verb ends in <b>-tur</b>.", eliminates: "Magister ā discipulō iuvat." }
          ],
          why: "The object <i>magistrum</i> becomes the subject <i>Magister</i>; the doer, <i>discipulus</i>, becomes the agent after <i>ā</i>, <i>ā discipulō</i>; <i>iuvat</i> becomes <i>iuvātur</i>." },
        { id: "c18-agent-16", type: "choice", shuffle: true,
          prompt: "<i>Rēx ā cīvibus timēbātur.</i> Which sentence says the same in the <b>active</b>?",
          options: forms(["Cīvēs rēgem timēbant.", "Cīvēs rēgem timēbat.", "Rēx cīvēs timēbat.", "Cīvēs rēgem timēbunt."]), answer: "Cīvēs rēgem timēbant.",
          whyNot: {
            "Cīvēs rēgem timēbat.": "<i>Timēbat</i> is “he / she / it was fearing”, one. <i>Cīvēs</i>, the subject or object form, is the subject: several.",
            "Rēx cīvēs timēbat.": "Turned round: the king was fearing the citizens. <i>Cīvēs</i>, the subject or object form, is its object.",
            "Cīvēs rēgem timēbunt.": "<i>Timēbunt</i> has the tense sign <i>-bu-</i>: the future, “they will fear”. <i>Timēbātur</i> has <i>-bā-</i>."
          },
          clues: [
            { say: "<i>Timēbātur</i> has the tense sign <i>-bā-</i>: keep it.", eliminates: "Cīvēs rēgem timēbunt." },
            { say: "<i>Ā cīvibus</i> names who fears: <i>Cīvēs</i> is the subject.", eliminates: "Rēx cīvēs timēbat." }
          ],
          why: "The agent <i>ā cīvibus</i> becomes the subject <i>Cīvēs</i>, and <i>Rēx</i> the object <i>rēgem</i>. The verb keeps <i>-bā-</i> and takes <b>-nt</b> for several: <i>timēbant</i>." }
      ]
    },
    /* ============================ FILE 6 ============================ */
    {
      id: "c18-uses", n: 6, title: "Five Ablative Jobs",
      blurb: "Five jobs of one case: by whom, by what, with whom, how, when.",
      briefing: [
        { mood: "wave",
          say: "In this file the ablative has five jobs: the <b>agent</b>, the <b>means</b>, <b>accompaniment</b>, <b>manner</b> and <b>time</b>." },
        { mood: "point",
          say: "Here a passive verb with <i>ā</i> or <i>ab</i> and a person has the agent, “by”: <i>ā magistrō monētur</i>, “he / she / it is warned by the teacher”." },
        { mood: "think", show: "recap",
          say: "<i>Cum</i> and a person: accompaniment. A word like care, with <i>cum</i> or an adjective: manner, “how”. A thing alone: the means. A time word alone: the time." },
        { mood: "point",
          say: "English says “with” or “by” for several of them: ask whether the word is a person, a thing, a feeling or a time." },
        { mood: "search",
          say: "Let’s sort the five jobs, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "agent", text: "ā / ab + a person, a passive verb: ā magistrō monētur" },
          { k: "means", text: "a thing alone: pecūniā" },
          { k: "accomp", text: "cum + a person: cum patre" },
          { k: "manner", text: "a way or a feeling, with cum: cum amōre" },
          { k: "time", text: "a time word alone: multīs annīs" }
        ]
      },
      questions: [
        { id: "c18-uses-1", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [CUM("Cum"), T(n("frātre", "accomp", "frāter")), AD(), n("lūdum", "acc", "lūdus", { tag: "after ad", g: "school" }), P(v("veniō", "veniō", "I come"), ".")],
          translation: "I come to school <b>with my brother</b>.",
          options: opts(["accomp", "agent", "manner", "means"]), answer: "accomp",
          whyNot: {
            agent: "Here the agent would be <i>ā</i> or <i>ab</i> and a person, beside a passive verb. But <i>cum</i> stands; <i>veniō</i> is active.",
            manner: "<i>Cum</i> and a person, a brother: accompaniment. Manner is a word like care, with <i>cum</i> or an adjective.",
            means: "The means is a thing, with no preposition. A brother is a person, and <i>cum</i> stands before him."
          },
          clues: [
            { say: "<i>Veniō</i> ends in <b>-ō</b>: active. No passive verb here, so no agent.", eliminates: "agent" },
            { say: "A preposition, <i>Cum</i>, stands here: the means has none.", eliminates: "means" }
          ],
          why: "After <i>Cum</i> comes <i>frātre</i>, a brother: a person who goes along. <i>Cum</i> and a person is <b>accompaniment</b>, “with my brother”." },
        { id: "c18-uses-2", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [S(n("Deī", "nom", "deus")), AB("ā"), T(n("mortālibus", "agent", "mortālis")), P(pv("laudantur", "laudō", "are praised"), ".")],
          translation: "The gods are praised <b>by mortals</b>.",
          options: opts(["agent", "means", "accomp", "manner"]), answer: "agent",
          whyNot: {
            means: "The means is a thing, with no preposition. Mortals are people, and <i>ā</i> stands before them.",
            accomp: "That would be <i>cum mortālibus</i>, “with mortals”. Here <i>ā</i> stands: mortals praise the gods.",
            manner: "No word of care or feeling here: <i>mortālibus</i> names who does the praising."
          },
          clues: [
            { say: "<i>Ā</i> stands before <i>mortālibus</i>, not <i>cum</i>.", eliminates: "accomp" },
            { say: "Mortals are people, not a way of doing things.", eliminates: "manner" }
          ],
          why: "<i>Laudantur</i> ends in <b>-ntur</b>: passive. After <i>ā</i>, <i>mortālibus</i> (dative or ablative of several) is ablative: people, the <b>agent</b>." },
        { id: "c18-uses-3", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [S(n("Magister", "nom", "magister")), A(n("magnā", "abl", "magnus"), "cūrā"), CUM(), T(n("cūrā", "manner", "cūra")), P(v("recitat", "recitō", "recites"), ".")],
          translation: "The teacher recites <b>with great care</b>.",
          options: opts(["manner", "accomp", "means", "time"]), answer: "manner",
          whyNot: {
            accomp: "Accompaniment is <i>cum</i> and a person. Care is not a person: it tells how.",
            means: "The means has no <i>cum</i>. Here <i>cum</i> and a word like care say how: “with great care”.",
            time: "<i>Cūra</i>, “care”, is no time word. It tells how he recites, not when."
          },
          clues: [
            { say: "Is care a person who comes along? No.", eliminates: "accomp" },
            { say: "A preposition, <i>cum</i>, stands before <i>cūrā</i>: the means has none.", eliminates: "means" }
          ],
          why: "After <i>cum</i> comes <i>cūrā</i>, care: not a person but a way of doing things. It tells how: <b>manner</b>." },
        { id: "c18-uses-4", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [A(n("Ūnā", "abl", "ūnus"), "hōrā"), T(n("hōrā", "time", "hōra")), n("urbem", "acc", "urbs"), P(v("vidēbimus", "videō", "we will see"), ".")],
          translation: "<b>Within one hour</b> we will see the city.",
          options: opts(["time", "means", "manner", "accomp"]), answer: "time",
          whyNot: {
            means: "The means is a tool, a thing used. An hour is a time: it tells within what time we will see the city.",
            manner: "No <i>cum</i> and no feeling: <i>hōrā</i> says within what time, not how.",
            accomp: "Accompaniment needs <i>cum</i> and a person. No <i>cum</i> stands here, and an hour is not a person."
          },
          clues: [
            { say: "No <i>cum</i> in this sentence: nobody comes along.", eliminates: "accomp" },
            { say: "<i>Hōra</i> means “hour”. Is an hour a tool, or a stretch of time?", eliminates: "means" }
          ],
          why: "<i>Hōrā</i> is a time word. A time word in the ablative, with no preposition, tells when or within what time: the <b>time</b>." },
        { id: "c18-uses-5", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [S(n("Hostēs", "nom", "hostēs")), T(n("flūmine", "means", "flūmen")), P(pv("tenentur", "teneō", "are held back"), ".")],
          translation: "The enemy is held back <b>by the river</b>.",
          options: opts(["means", "agent", "time", "accomp"]), answer: "means",
          whyNot: {
            agent: "A river is a thing, and no <i>ā</i> or <i>ab</i> stands before it. English says “by” for both jobs.",
            time: "<i>Flūmen</i>, “river”, is no time word.",
            accomp: "No <i>cum</i> stands here, and a river is not a person."
          },
          clues: [
            { say: "<i>Flūmen</i> means “river”: no time word.", eliminates: "time" },
            { say: "No <i>ā</i> or <i>ab</i> before <i>flūmine</i>. Is a river a person or a thing?", eliminates: "agent" }
          ],
          why: "<i>Tenentur</i> ends in <b>-ntur</b>: passive. A river is a thing, with no preposition: the <b>means</b>, though English says “by”." },
        { id: "c18-uses-6", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [S(n("Māter", "nom", "māter")), CUM(), T(n("fīliā", "accomp", "fīlia")), P(pv("vocātur", "vocō", "is called"), ".")],
          translation: "The mother is called <b>with her daughter</b>.",
          options: opts(["accomp", "agent", "manner", "means"]), answer: "accomp",
          whyNot: {
            agent: "“By her daughter” would be <i>ā fīliā</i>. Here <i>cum</i> stands, “with”: both are called.",
            manner: "<i>Cum</i> and a person is accompaniment; manner is a word like care, with <i>cum</i> or an adjective.",
            means: "The means is a thing, with no preposition. A daughter is a person, and <i>cum</i> stands before her."
          },
          clues: [
            { say: "<i>Cum</i> stands before <i>fīliā</i>, not <i>ā</i>.", eliminates: "agent" },
            { say: "A daughter is a person, not a way of doing things.", eliminates: "manner" }
          ],
          why: "<i>Vocātur</i> ends in <b>-tur</b>: passive. But <i>cum</i> and a person is “with” beside it too: both are called, <b>accompaniment</b>." },
        { id: "c18-uses-7", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [S(n("Rēx", "nom", "rēx")), n("verba", "acc", "verbum"), n("cōnsulis", "gen", "cōnsul"), CUM(), T(n("īrā", "manner", "īra")), P(v("audit", "audiō", "hears"), ".")],
          translation: "The king hears the consul’s words <b>with anger</b>.",
          options: opts(["manner", "accomp", "means", "time"]), answer: "manner",
          whyNot: {
            accomp: "Anger is a feeling, not a person who comes along: it tells how the king hears.",
            means: "<i>Cum</i> and a feeling tell how he hears, not with what tool.",
            time: "<i>Īra</i>, “anger”, is no time word: it tells how, not when."
          },
          clues: [
            { say: "<i>Īra</i> means “anger”, a feeling. Is a feeling a person?", eliminates: "accomp" },
            { say: "No time word here: no hour, no year.", eliminates: "time" }
          ],
          why: "After <i>cum</i> comes <i>īrā</i>, anger: a feeling, not a person. <i>Cum</i> and a feeling tell how: <b>manner</b>." },
        { id: "c18-uses-8", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [S(n("Cōnsul", "nom", "cōnsul")), AB("ab"), T(n("amīcīs", "agent", "amīcus")), P(pv("exspectātur", "exspectō", "is expected"), ".")],
          translation: "The consul is expected <b>by his friends</b>.",
          options: opts(["agent", "accomp", "means", "time"]), answer: "agent",
          whyNot: {
            accomp: "That would be <i>cum amīcīs</i>, “with his friends”. Here <i>ab</i> stands: the friends expect him.",
            means: "The means is a thing, with no preposition. Friends are people, and <i>ab</i> stands before them.",
            time: "<i>Amīcīs</i>, “friends”, is no time word."
          },
          clues: [
            { say: "<i>Amīcīs</i> names people: no time word.", eliminates: "time" },
            { say: "<i>Ab</i> stands before <i>amīcīs</i>, not <i>cum</i>.", eliminates: "accomp" }
          ],
          why: "<i>Exspectātur</i> ends in <b>-tur</b>: passive. <i>Ab</i> and people, the friends, say by whom: the <b>agent</b>." },
        { id: "c18-uses-9", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [A(n("Eō", "abl", "is", { g: "that" }), "tempore"), T(n("tempore", "time", "tempus")), S(n("Cicerō", "nom", "Cicerō")), n("cōnsul", "nom", "cōnsul", { tag: "predicate nominative" }), P(v("erat", "sum", "was"), ".")],
          translation: "<b>At that time</b> Cicero was consul.",
          options: opts(["time", "means", "manner", "accomp"]), answer: "time",
          whyNot: {
            means: "The means is a tool, a thing used. <i>Tempus</i> means “time”: it tells when Cicero was consul.",
            manner: "No <i>cum</i> and no feeling: <i>eō tempore</i> says when, not how.",
            accomp: "Accompaniment needs <i>cum</i> and a person. No <i>cum</i> stands here, and a time is not a person."
          },
          clues: [
            { say: "Is there a <i>cum</i>? No: nobody comes along with Cicero.", eliminates: "accomp" },
            { say: "<i>Tempus, temporis</i> means “time”. Can a time be a tool?", eliminates: "means" }
          ],
          why: "<i>Tempore</i> is a time word. A time word in the ablative, with no preposition, tells when: the <b>time</b>, “at that time”." },
        { id: "c18-uses-10", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Animōs", "acc", "animus"), T(n("librīs", "means", "liber")), A(n("bonīs", "abl", "bonus"), "librīs"), P(v("alimus", "alō", "we nourish"), ".")],
          translation: "We nourish our minds <b>with good books</b>.",
          options: opts(["means", "agent", "manner", "accomp"]), answer: "means",
          whyNot: {
            agent: "Books are things, no <i>ā</i> or <i>ab</i> stands before them, and <i>alimus</i> is active.",
            manner: "No <i>cum</i> and no feeling: books are a tool we use.",
            accomp: "No <i>cum</i> stands here, and books are not people."
          },
          clues: [
            { say: "No <i>cum</i> anywhere: nobody comes along.", eliminates: "accomp" },
            { say: "<i>Alimus</i> ends in <b>-mus</b>: active, “we nourish”.", eliminates: "agent" }
          ],
          why: "<i>Librīs</i>, books, is the tool we feed our minds with: a thing in the ablative, with no preposition, the <b>means</b>." },
        { id: "c18-uses-11", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [S(n("Lūdus", "nom", "lūdus", { g: "game" })), AB("ā"), T(n("discipulīs", "agent", "discipulus")), P(pv("amātur", "amō", "is loved"), ".")],
          translation: "The game is loved <b>by the students</b>.",
          options: opts(["agent", "means", "manner", "accomp"]), answer: "agent",
          whyNot: {
            means: "The means is a thing, with no preposition. Students are people, and <i>ā</i> stands before them.",
            manner: "No <i>cum</i> and no feeling: <i>discipulīs</i> names who loves the game.",
            accomp: "That would be <i>cum discipulīs</i>, “with the students”. Here <i>ā</i> stands: the students love it."
          },
          clues: [
            { say: "<i>Ā</i> stands before <i>discipulīs</i>, not <i>cum</i>.", eliminates: "accomp" },
            { say: "Students are people, not a way of doing things.", eliminates: "manner" }
          ],
          why: "<i>Amātur</i> ends in <b>-tur</b>: passive. <i>Ā</i> and people, the students, say by whom: the <b>agent</b>." },
        { id: "c18-uses-12", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [S(n("Discipulī", "nom", "discipulus")), A(n("magnō", "abl", "magnus"), "studiō"), T(n("studiō", "manner", "studium")), P(v("discunt", "discō", "learn"), ".")],
          translation: "Students learn <b>with great eagerness</b>.",
          options: opts(["manner", "means", "accomp", "time"]), answer: "manner",
          whyNot: {
            means: "Eagerness is a way of doing it, not a tool. With an adjective like <i>magnō</i>, <i>cum</i> may drop out.",
            accomp: "No <i>cum</i> stands here, and eagerness is not a person.",
            time: "<i>Studium</i>, “eagerness”, is no time word: it tells how, not when."
          },
          clues: [
            { say: "<i>Studium</i> means “eagerness, zeal”. Is that a time?", eliminates: "time" },
            { say: "Eagerness is a feeling, not a person.", eliminates: "accomp" }
          ],
          why: "<i>Studiō</i>, eagerness, tells how they learn: <b>manner</b>. With an adjective, <i>magnō</i>, <i>cum</i> may drop out." }
      ]
    },
    /* ============================ FILE 7 ============================ */
    {
      id: "c18-words", n: 7, title: "Rivers, Games and New Words",
      blurb: "A clear river, a famous father, and a verb that only seems.",
      briefing: [
        { mood: "wave",
          say: "New: <i>flūmen</i>, “river”; <i>genus</i>, “kind”; <i>hostis</i>, “an enemy”; <i>hostēs</i>, “the enemy”; <i>lūdus</i>, “game, school”; <i>probitās</i>, “honesty”; <i>scientia</i>, “knowledge”." },
        { mood: "point",
          say: "More: <i>clārus</i>, “famous, bright”; <i>mortālis</i>, “mortal”; <i>cūr</i>, “why”; <i>deinde</i>, “next, then”; <i>fluō</i>, “flow”; <i>legō</i>, “read”; <i>misceō</i>, “mix”; <i>moveō</i>, “move”." },
        { mood: "think", show: "recap",
          say: "<i>Videor</i> is the passive of <i>videō</i>: <i>vidētur</i>, “seems” or “is seen”. <i>Fluō</i> and <i>legō</i> are of the third conjugation: here they stay active." },
        { mood: "point",
          say: "<i>Flūmen</i> goes like <i>nōmen</i> (<i>flūminis</i>); <i>genus</i> like <i>corpus</i> (<i>generis</i>); <i>hostis</i> like <i>cīvis</i>, an i-stem." },
        { mood: "search",
          say: "Let’s go, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "flūmen, flūminis “river”; genus, generis “kind”" },
          { k: "nom", text: "hostis “enemy”; lūdus “game, school”" },
          { k: "nom", text: "probitās “honesty”; scientia “knowledge”" },
          { k: "nom", text: "clārus “famous, bright”; mortālis “mortal”" },
          { k: "verb", text: "fluō “flow”; legō “read, choose”; misceō “mix”; moveō “move”" },
          { k: "verb", text: "videor “seem, be seen”" }
        ]
      },
      questions: [
        { id: "c18-words-1", type: "choice", shuffle: true, gap: true,
          prompt: "“We see the <u>river</u> today.”" + GAP_PROMPT,
          words: [T(n("Flūmen", "acc", "flūmen")), HODIE(), P(v("vidēmus", "videō", "we see"), ".")],
          translation: "We see the <b>river</b> today.",
          options: forms(["Flūmen", "Nōmen", "Carmen", "Genus"]), answer: "Flūmen",
          whyNot: {
            "Nōmen": "<i>Nōmen</i> is “name”. <i>Flūmen</i> goes like it: <i>flūminis</i> like <i>nōminis</i>.",
            "Carmen": "<i>Carmen</i> is “song, poem”.",
            "Genus": "<i>Genus</i> is “kind”."
          },
          clues: [
            { say: "<i>Carmen</i> is “song, poem”.", eliminates: "Carmen" },
            { say: "<i>Genus</i> is “kind”.", eliminates: "Genus" }
          ],
          why: "“River” is <b>flūmen</b>, <i>flūminis</i>: it goes like <i>nōmen</i>, with the stem <i>flūmin-</i>. Here it is the object of <i>vidēmus</i>." },
        { id: "c18-words-2", type: "choice", shuffle: true,
          prompt: "Which word means “kind, type, sort”?",
          options: forms(["genus, generis, n.", "corpus, corporis, n.", "tempus, temporis, n.", "lūdus, lūdī, m."]), answer: "genus, generis, n.",
          whyNot: {
            "corpus, corporis, n.": "<i>Corpus</i> is “body”: a neuter of the third declension like <i>genus</i>, <i>corporis</i> like <i>generis</i>.",
            "tempus, temporis, n.": "<i>Tempus</i> is “time”: the same <i>-us</i> of the third declension.",
            "lūdus, lūdī, m.": "<i>Lūdus</i> is “game, school”: an <i>-us</i> word of the second declension, <i>lūdī</i>. <i>Genus</i> has <i>generis</i>."
          },
          clues: [
            { say: "<i>Corpus</i> is “body”.", eliminates: "corpus, corporis, n." },
            { say: "<i>Lūdus</i> is “game, school”.", eliminates: "lūdus, lūdī, m." }
          ],
          why: "<b>Genus</b>, <i>generis</i>, “kind”: a neuter of the third declension like <i>corpus</i> and <i>tempus</i>, not of the second like <i>lūdus</i>." },
        { id: "c18-words-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The city fears the anger <u>of the enemies</u>.”" + GAP_PROMPT,
          words: [S(n("Urbs", "nom", "urbs")), n("īram", "acc", "īra"), T(n("hostium", "gen", "hostis")), P(v("timet", "timeō", "fears"), ".")],
          translation: "The city fears the anger <b>of the enemies</b>.",
          options: forms(["hostium", "hostis", "hostēs", "cīvium"]), answer: "hostium",
          whyNot: {
            "hostis": "<i>Hostis</i> is the subject form of one, or “of an enemy”, one. The English says “enemies”, several.",
            "hostēs": "<i>Hostēs</i> is the subject or object form of several: no “of”.",
            "cīvium": "<i>Cīvium</i> is “of the citizens”: <b>-ium</b> as in <i>hostium</i>, but the English says “enemies”."
          },
          clues: [
            { say: "The English says “of”: not a subject or object form.", eliminates: "hostēs" },
            { say: "“Enemies”, not “citizens”.", eliminates: "cīvium" }
          ],
          why: "“Of the enemies”: the genitive of several. <i>Hostis</i> is an i-stem like <i>cīvis</i>, so it has <b>-ium</b>: <b>hostium</b>, as <i>cīvium</i>." },
        { id: "c18-words-4", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>The enemy</u> desires peace.”" + GAP_PROMPT,
          words: [T(S(n("Hostēs", "nom", "hostēs"))), n("pācem", "acc", "pāx"), P(v("cupiunt", "cupiō", "desire"), ".")],
          translation: "<b>The enemy</b> desires peace.",
          options: forms(["Hostēs", "Hostis", "Cīvēs", "Puerī"]), answer: "Hostēs",
          whyNot: {
            "Hostis": "<i>Hostis</i> is “an enemy”, one, or “of an enemy”. <i>Cupiunt</i> is plural, and a genitive is no subject.",
            "Cīvēs": "<i>Cīvēs</i>, the subject or object form of several, is “citizens”. The English says “the enemy”.",
            "Puerī": "<i>Puerī</i> is “boys”, the subject form of several, or “of the boy”. The English says “the enemy”."
          },
          clues: [
            { say: "<i>Cupiunt</i> ends in <b>-nt</b>: several.", eliminates: "Hostis" },
            { say: "“The enemy”, not “citizens”.", eliminates: "Cīvēs" }
          ],
          why: "<b>Hostēs</b> is “the enemy”: several in Latin, so its verb ends in <b>-nt</b>, <i>cupiunt</i>, though English says “desires”." },
        { id: "c18-words-5", type: "choice", shuffle: true, gap: true,
          prompt: "“We learn in <u>school</u>.”" + GAP_PROMPT,
          words: [IN(true), T(n("lūdō", "abl", "lūdus", { tag: "after in", g: "school" })), P(v("discimus", "discō", "we learn"), ".")],
          translation: "We learn in <b>school</b>.",
          options: forms(["lūdō", "agrō", "caelō", "librō"]), answer: "lūdō",
          whyNot: {
            "agrō": "<i>Agrō</i> is the dative or ablative of “field”; after <i>in</i>, the ablative: “in the field”.",
            "caelō": "<i>Caelō</i> is the dative or ablative of “sky”; after <i>in</i>: “in the sky”.",
            "librō": "<i>Librō</i> is the dative or ablative of “book”; after <i>in</i>: “in the book”."
          },
          clues: [
            { say: "“School”, not “sky”.", eliminates: "caelō" },
            { say: "“School”, not “field”.", eliminates: "agrō" }
          ],
          why: "<b>Lūdus</b> is “school” here, and “game” elsewhere. After <i>in</i>, the ablative: <b>lūdō</b>, “in school”." },
        { id: "c18-words-6", type: "choice", shuffle: true,
          prompt: "Which word means “honesty”?",
          options: forms(["probitās, probitātis, f.", "vēritās, vēritātis, f.", "lībertās, lībertātis, f.", "cīvitās, cīvitātis, f."]), answer: "probitās, probitātis, f.",
          whyNot: {
            "vēritās, vēritātis, f.": "<i>Vēritās</i> is “truth”: the same <i>-tās</i>, another word.",
            "lībertās, lībertātis, f.": "<i>Lībertās</i> is “liberty”.",
            "cīvitās, cīvitātis, f.": "<i>Cīvitās</i> is “state”."
          },
          clues: [
            { say: "<i>Lībertās</i> is “liberty”.", eliminates: "lībertās, lībertātis, f." },
            { say: "<i>Cīvitās</i> is “state”.", eliminates: "cīvitās, cīvitātis, f." }
          ],
          why: "<b>Probitās</b>, <i>probitātis</i>, “honesty”: it goes like <i>vēritās</i>, “truth”, with the same <i>-tās</i>." },
        { id: "c18-words-7", type: "choice", shuffle: true,
          prompt: "Which word means “knowledge”?",
          options: forms(["scientia, scientiae, f.", "sapientia, sapientiae, f.", "philosophia, philosophiae, f.", "nātūra, nātūrae, f."]), answer: "scientia, scientiae, f.",
          whyNot: {
            "sapientia, sapientiae, f.": "<i>Sapientia</i> is “wisdom”: a look-alike, with <i>sapient-</i>, not <i>scient-</i>.",
            "philosophia, philosophiae, f.": "<i>Philosophia</i> is “philosophy”.",
            "nātūra, nātūrae, f.": "<i>Nātūra</i> is “nature”."
          },
          clues: [
            { say: "<i>Nātūra</i> is “nature”.", eliminates: "nātūra, nātūrae, f." },
            { say: "<i>Philosophia</i> is “philosophy”.", eliminates: "philosophia, philosophiae, f." }
          ],
          why: "<b>Scientia</b> is “knowledge”, knowing; <i>sapientia</i> is “wisdom”, being wise. Look for <i>scient-</i>." },
        { id: "c18-words-8", type: "choice", shuffle: true, gap: true,
          prompt: "“Your (sg.) father is <u>famous</u>.”" + GAP_PROMPT,
          words: [S(n("Pater", "nom", "pater")), A(n("tuus", "nom", "tuus", { g: "your (sg.)" }), "Pater"), T(A(n("clārus", "nom", "clārus", { g: "famous" }), "Pater")), P(v("est", "sum", "is"), ".")],
          translation: "Your (sg.) father is <b>famous</b>.",
          options: forms(["clārus", "cārus", "beātus", "doctus"]), answer: "clārus",
          whyNot: {
            "cārus": "<i>Cārus</i> is “dear”: a look-alike with no l.",
            "beātus": "<i>Beātus</i> is “happy”.",
            "doctus": "<i>Doctus</i> is “learned”."
          },
          clues: [
            { say: "<i>Beātus</i> is “happy”.", eliminates: "beātus" },
            { say: "<i>Doctus</i> is “learned”.", eliminates: "doctus" }
          ],
          why: "<b>Clārus</b> is “famous” of a person, and “clear, bright” of a thing, as a clear river. Not <i>cārus</i>, “dear”." },
        { id: "c18-words-9", type: "choice", shuffle: true,
          prompt: "Which word means “mortal”?",
          options: forms(["mortālis, mortāle", "fortis, forte", "omnis, omne", "levis, leve"]), answer: "mortālis, mortāle",
          whyNot: {
            "fortis, forte": "<i>Fortis</i> is “strong, brave”: <i>mortālis</i> goes like it.",
            "omnis, omne": "<i>Omnis</i> is “every, all”.",
            "levis, leve": "<i>Levis</i> is “light”."
          },
          clues: [
            { say: "<i>Omnis</i> is “every, all”.", eliminates: "omnis, omne" },
            { say: "<i>Levis</i> is “light”.", eliminates: "levis, leve" }
          ],
          why: "<b>Mortālis</b>, “mortal”, goes like <i>fortis</i>. People are mortal; the gods are not." },
        { id: "c18-words-10", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Why</u> are the citizens warned?”" + GAP_PROMPT,
          words: [T(x("Cūr", "cūr", "why")), S(n("cīvēs", "nom", "cīvis")), P(pv("monentur", "moneō", "are warned"), "?")],
          translation: "<b>Why</b> are the citizens warned?",
          options: forms(["Cūr", "Ubi", "Nunc", "Saepe"]), answer: "Cūr",
          whyNot: {
            "Ubi": "<i>Ubi</i> asks “where”, not “why”.",
            "Nunc": "<i>Nunc</i> is “now”.",
            "Saepe": "<i>Saepe</i> is “often”."
          },
          clues: [
            { say: "<i>Nunc</i> is “now”.", eliminates: "Nunc" },
            { say: "<i>Saepe</i> is “often”.", eliminates: "Saepe" }
          ],
          why: "<b>Cūr</b> asks “why”: <i>Cūr cīvēs monentur?</i> “Why are the citizens warned?”" },
        { id: "c18-words-11", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Next</u> my sister is called.”" + GAP_PROMPT,
          words: [T(x("Deinde", "deinde", "next, then")), S(n("soror", "nom", "soror")), P(pv("vocātur", "vocō", "is called"), ".")],
          translation: "<b>Next</b> my sister is called.",
          options: forms(["Deinde", "Semper", "Numquam", "Hodiē"]), answer: "Deinde",
          whyNot: {
            "Semper": "<i>Semper</i> is “always”, not “next”.",
            "Numquam": "<i>Numquam</i> is “never”.",
            "Hodiē": "<i>Hodiē</i> is “today”."
          },
          clues: [
            { say: "<i>Hodiē</i> is “today”.", eliminates: "Hodiē" },
            { say: "<i>Numquam</i> is “never”.", eliminates: "Numquam" }
          ],
          why: "<b>Deinde</b> is “next, then”: it tells what comes after. <i>Deinde soror vocātur</i>, “Next my sister is called.”" },
        { id: "c18-words-12", type: "choice", shuffle: true, gap: true,
          prompt: "“The rivers <u>flow</u> through the fields.”" + GAP_PROMPT,
          words: [S(n("Flūmina", "nom", "flūmen")), x("per", "per", "through"), n("agrōs", "acc", "ager", { tag: "after per" }), T(P(v("fluunt", "fluō", "flow"), "."))],
          translation: "The rivers <b>flow</b> through the fields.",
          options: forms(["fluunt", "manent", "flūxērunt", "fluit"]), answer: "fluunt",
          whyNot: {
            "manent": "<i>Manent</i> is “they stay”, from <i>maneō</i>.",
            "flūxērunt": "<i>Flūxērunt</i> is the perfect, “they flowed”: <i>flūxī</i> with x, as <i>dūxī</i>.",
            "fluit": "<i>Fluit</i> is “he / she / it flows”, one. <i>Flūmina</i> are several."
          },
          clues: [
            { say: "<i>Flūmina</i> are several.", eliminates: "fluit" },
            { say: "“Flow”, now: not the perfect.", eliminates: "flūxērunt" }
          ],
          why: "<i>Fluō</i>, “flow”, is of the third conjugation: <b>fluunt</b>, “they flow”. It takes no object, so it has no passive here." },
        { id: "c18-words-13", type: "choice", shuffle: true, gap: true,
          prompt: "“My brother <u>is reading</u> the book.”" + GAP_PROMPT,
          words: [S(n("Frāter", "nom", "frāter")), n("librum", "acc", "liber"), T(P(v("legit", "legō", "is reading"), "."))],
          translation: "My brother <b>is reading</b> the book.",
          options: forms(["legit", "lēgit", "legunt", "legēbat"]), answer: "legit",
          whyNot: {
            "lēgit": "<i>Lēgit</i>, long ē, is the perfect: “he / she / it read, has read”. The long mark is the only difference.",
            "legunt": "<i>Legunt</i> is “they are reading”. <i>Frāter</i> is one.",
            "legēbat": "<i>Legēbat</i> is the imperfect, “he / she / it was reading”, with <i>-ēba-</i>."
          },
          clues: [
            { say: "<i>Frāter</i> is one.", eliminates: "legunt" },
            { say: "“Is reading”, now: not “was reading”.", eliminates: "legēbat" }
          ],
          why: "<b>Legit</b>, short e, is “is reading”; <i>lēgit</i>, long ē, is the perfect, “has read”. <i>Legō</i> is of the third conjugation." },
        { id: "c18-words-14", type: "choice", shuffle: true, gap: true,
          prompt: "“The earth <u>is mixed</u> with water.”" + GAP_PROMPT,
          words: [S(n("Terra", "nom", "terra")), n("aquā", "means", "aqua"), T(P(pv("miscētur", "misceō", "is mixed"), "."))],
          translation: "The earth <b>is mixed</b> with water.",
          options: forms(["miscētur", "miscet", "movētur", "miscēbitur"]), answer: "miscētur",
          whyNot: {
            "miscet": "<i>Miscet</i> is active, “he / she / it mixes”. Here the earth receives the action.",
            "movētur": "<i>Movētur</i> is “he / she / it is moved”, from <i>moveō</i>: a look-alike.",
            "miscēbitur": "<i>Miscēbitur</i> has the tense sign <i>-bi-</i>: the future, “he / she / it will be mixed”."
          },
          clues: [
            { say: "“Is mixed”, now: no tense sign <i>-bi-</i>.", eliminates: "miscēbitur" },
            { say: "The earth receives the action: a passive verb.", eliminates: "miscet" }
          ],
          why: "<b>Miscētur</b> goes like <i>monētur</i>: <i>misceō</i> is of the second conjugation, and <b>-tur</b> makes it passive, “is mixed”." },
        { id: "c18-words-15", type: "choice", shuffle: true, gap: true,
          prompt: "“The mother <u>is moved</u> by the poem.”" + GAP_PROMPT,
          words: [S(n("Māter", "nom", "māter")), n("carmine", "means", "carmen"), T(P(pv("movētur", "moveō", "is moved"), "."))],
          translation: "The mother <b>is moved</b> by the poem.",
          options: forms(["movētur", "movet", "monētur", "movēbātur"]), answer: "movētur",
          whyNot: {
            "movet": "<i>Movet</i> is active, “he / she / it moves”. Here the mother receives the action.",
            "monētur": "<i>Monētur</i> is “he / she / it is warned”, from <i>moneō</i>: one letter away.",
            "movēbātur": "<i>Movēbātur</i> has the tense sign <i>-bā-</i>: “he / she / it was being moved”."
          },
          clues: [
            { say: "“Is moved”, now: no tense sign <i>-bā-</i>.", eliminates: "movēbātur" },
            { say: "The mother receives the action: a passive verb.", eliminates: "movet" }
          ],
          why: "<b>Movētur</b> goes like <i>monētur</i>: <i>moveō</i> is of the second conjugation. The poem is a thing, with no preposition: the means." },
        { id: "c18-words-16", type: "choice", shuffle: true, gap: true,
          prompt: "“The old man <u>seems</u> happy today.”" + GAP_PROMPT,
          words: [S(n("Senex", "nom", "senex")), HODIE(), A(n("beātus", "nom", "beātus", { g: "happy" }), "Senex"), T(P(pv("vidētur", "videor", "seems"), "."))],
          translation: "The old man <b>seems</b> happy today.",
          options: forms(["vidētur", "videt", "videntur", "vidēmur"]), answer: "vidētur",
          whyNot: {
            "videt": "<i>Videt</i> is the active of <i>videō</i>, “he / she / it sees”. Here the old man does not see: he seems.",
            "videntur": "<i>Videntur</i> is “they seem” or “they are seen”. <i>Senex</i> is one.",
            "vidēmur": "<i>Vidēmur</i> is “we seem” or “we are seen”. <i>Senex</i> is one, “he”."
          },
          clues: [
            { say: "<i>Senex</i> is one.", eliminates: "videntur" },
            { say: "One other person, “he”: not “we”.", eliminates: "vidēmur" }
          ],
          why: "<b>Vidētur</b>, the passive of <i>videō</i>: here the English says “seems”, of one. With <i>ā</i> and a person it is “is seen by”." },
        { id: "c18-words-17", type: "choice", shuffle: true,
          prompt: "<i>Videor</i>: which is its second part, “to seem”?",
          options: forms(["vidērī", "vidēre", "vidēris", "monērī"]), answer: "vidērī",
          whyNot: {
            "vidēre": "<i>Vidēre</i>, with <i>-e</i>, is the active “to see”: the second part of <i>videō</i>.",
            "vidēris": "<i>Vidēris</i>, with <b>-ris</b>, is “you (sg.) seem” or “you (sg.) are seen”: a person, not “to”.",
            "monērī": "<i>Monērī</i> is “to be warned”, the passive infinitive of <i>moneō</i>: another verb."
          },
          clues: [
            { say: "The second part is the infinitive, “to ___”: no person.", eliminates: "vidēris" },
            { say: "<i>Videor</i> is the passive of <i>videō</i>: its infinitive has <i>-ī</i>, not <i>-e</i>.", eliminates: "vidēre" }
          ],
          why: "<i>Videor, vidērī</i>: the second part is the passive infinitive <b>vidērī</b>, “to seem”, with <i>-ī</i> where the active <i>vidēre</i>, “to see”, has <i>-e</i>." }
      ]
    },
    /* ============================ FILE 8 ============================ */
    {
      id: "c18-mixed", n: 8, title: "Final Files: Chapter 18", notebook: "c18-present-passive",
      blurb: "Is praised, was being praised, will be praised: and by whom?",
      briefing: [
        { mood: "wave",
          say: "The last file of chapter 18: the passive in three tenses, its infinitive, the agent, and the third parts of four new verbs." },
        { mood: "point",
          say: "Watch the second singular: <i>monēris</i>, “you (sg.) are warned”; <i>monēbāris</i>, “were being warned”; <i>monēberis</i>, “will be warned”." },
        { mood: "think", show: "recap",
          say: "In the passive, <i>-bā-</i> says “was being”; <i>-bi-</i> (<i>-bo-</i>, <i>-be-</i>, <i>-bu-</i>) says “will be”. <i>Ā</i> or <i>ab</i> and a person beside a passive verb is the agent, “by”." },
        { mood: "point", point: "notebook", chart: "c18-present-passive",
          say: "The present passive and its infinitive, <i>monērī</i>, “to be warned”, are in your <b>Notebook</b>." },
        { mood: "search",
          say: "Let’s close the case, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "present: moneor, monēris, monētur" },
          { k: "verb", text: "imperfect: monēbar, monēbāris, monēbātur" },
          { k: "verb", text: "future: monēbor, monēberis, monēbitur" },
          { k: "verb", text: "infinitive: monērī “to be warned”" },
          { k: "agent", text: "ā rēgīnā “by the queen”" }
        ]
      },
      questions: [
        { id: "c18-mixed-1", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [S(n("Puerī", "nom", "puer")), AB("ā"), T(n("mātre", "agent", "māter")), P(pv("docentur", "doceō", "are taught"), ".")],
          translation: "The boys are taught <b>by their mother</b>.",
          options: opts(["agent", "accomp", "means", "time"]), answer: "agent",
          whyNot: {
            accomp: "That would be <i>cum mātre</i>, “with their mother”. Here <i>ā</i> stands: the mother teaches.",
            means: "The means is a thing, with no preposition. A mother is a person, and <i>ā</i> stands before her.",
            time: "<i>Māter</i>, “mother”, is no time word."
          },
          clues: [
            { say: "<i>Mātre</i> names a person: no time word.", eliminates: "time" },
            { say: "<i>Ā</i> stands before <i>mātre</i>, not <i>cum</i>.", eliminates: "accomp" }
          ],
          why: "<i>Docentur</i> ends in <b>-ntur</b>: passive. <i>Ā</i> and a person, the mother, say by whom: the <b>agent</b>." },
        { id: "c18-mixed-2", type: "choice", shuffle: true, gap: true,
          prompt: "“You (sg.) <u>will be helped</u> by the citizens.”" + GAP_PROMPT,
          words: [AB("Ā"), n("cīvibus", "agent", "cīvis"), T(P(pv("iuvāberis", "iuvō", "you (sg.) will be helped"), "."))],
          translation: "You (sg.) <b>will be helped</b> by the citizens.",
          options: forms(["iuvāberis", "iuvāris", "iuvābāris", "iuvābis"]), answer: "iuvāberis",
          whyNot: {
            "iuvāris": "<i>Iuvāris</i> has no tense sign: the present, “you (sg.) are helped”.",
            "iuvābāris": "<i>Iuvābāris</i> has the tense sign <i>-bā-</i>: “you (sg.) were being helped”.",
            "iuvābis": "<i>Iuvābis</i> ends in <b>-s</b>: the active, “you (sg.) will help”."
          },
          clues: [
            { say: "“Will be”, not “were being”: no tense sign <i>-bā-</i>.", eliminates: "iuvābāris" },
            { say: "You receive the help: a passive form.", eliminates: "iuvābis" }
          ],
          why: "“Will be helped”: the future passive. The tense sign <i>-be-</i> and the ending <b>-ris</b>: <b>iuvāberis</b>." },
        { id: "c18-mixed-3", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [S(n("Carmina", "nom", "carmen")), A(n("magnā", "abl", "magnus"), "laude"), CUM(), T(n("laude", "manner", "laus")), P(pv("recitantur", "recitō", "are recited"), ".")],
          translation: "Poems are recited <b>with great praise</b>.",
          options: opts(["manner", "agent", "means", "accomp"]), answer: "manner",
          whyNot: {
            agent: "Praise is not a person, and no <i>ā</i> or <i>ab</i> stands before it.",
            means: "<i>Cum</i> and an adjective: how they are recited, not with what tool.",
            accomp: "<i>Cum</i> stands here, but praise is not a person."
          },
          clues: [
            { say: "Is praise a person? No.", eliminates: "accomp" },
            { say: "No <i>ā</i> or <i>ab</i> before <i>laude</i>.", eliminates: "agent" }
          ],
          why: "<i>Recitantur</i> ends in <b>-ntur</b>: passive. But <i>magnā cum laude</i> tells how they are recited: <b>manner</b>." },
        { id: "c18-mixed-4", type: "choice", shuffle: true,
          prompt: "Which form fills the empty row of this chart of <i>terreō, terrēre</i>, “frighten”?",
          chart: chart("The <b>imperfect passive</b> of <i>terreō</i>", ["terrēbar", "terrēbāris", "terrēbātur", "terrēbāmur", "terrēbāminī", "terrēbantur"], "1p",
            { caption: "The imperfect passive of terreō", tense: "impfpass", verb: "ch01-terreo" }),
          options: forms(["terrēbāmur", "terrēbimur", "terrēmur", "terrēbāmus"]), answer: "terrēbāmur",
          whyNot: {
            "terrēbimur": "<i>Terrēbimur</i> has the tense sign <i>-bi-</i>: the future, “we will be frightened”.",
            "terrēmur": "<i>Terrēmur</i> has no tense sign: the present, “we are frightened”.",
            "terrēbāmus": "<i>Terrēbāmus</i> ends in <b>-mus</b>: the active, “we were frightening”."
          },
          clues: [
            { say: "The chart is the imperfect: <i>-bā-</i>, not the future’s <i>-bi-</i>.", eliminates: "terrēbimur" },
            { say: "Every row is passive: <b>-r</b>, <b>-ris</b>, <b>-tur</b>.", eliminates: "terrēbāmus" }
          ],
          why: "The empty row is “we”: the tense sign <i>-bā-</i> and the ending <b>-mur</b>, <b>terrēbāmur</b>, “we were being frightened”." },
        { id: "c18-mixed-5", type: "choice", shuffle: true,
          prompt: "<i>Fluō, fluere</i>: which is its third part, “I flowed”?",
          options: forms(["flūxī", "dūxī", "flūxit", "fluit"]), answer: "flūxī",
          whyNot: {
            "dūxī": "<i>Dūxī</i> is “I led”, from <i>dūcō</i>: the same <i>-xī</i> on another stem.",
            "flūxit": "<i>Flūxit</i> is “he / she / it flowed”. The third part is the form for “I”, in <b>-ī</b>.",
            "fluit": "<i>Fluit</i> is “he / she / it flows”: the present, not a third part."
          },
          clues: [
            { say: "The third part is a perfect: not the present.", eliminates: "fluit" },
            { say: "The third part is the form for “I”.", eliminates: "flūxit" }
          ],
          why: "<i>Fluō</i> has <b>flūxī</b>, “I flowed”, with x as in <i>dūxī</i>." },
        { id: "c18-mixed-6", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [A(n("Paucīs", "abl", "paucī"), "annīs"), T(n("annīs", "time", "annus")), P(pv("laudāberis", "laudō", "you (sg.) will be praised"), ".")],
          translation: "<b>In a few years</b> you (sg.) will be praised.",
          options: opts(["time", "means", "agent", "manner"]), answer: "time",
          whyNot: {
            means: "Years are a time, not a tool.",
            agent: "No <i>ā</i> or <i>ab</i> stands here, and years are not people.",
            manner: "No <i>cum</i> and no feeling: <i>annīs</i> says when."
          },
          clues: [
            { say: "No <i>ā</i> or <i>ab</i> before <i>annīs</i>.", eliminates: "agent" },
            { say: "Years are not a feeling or a way of doing things.", eliminates: "manner" }
          ],
          why: "<i>Annīs</i> is a time word. A time word in the ablative, with no preposition, tells when: the <b>time</b>, “in a few years”." },
        { id: "c18-mixed-7", type: "choice", shuffle: true, gap: true,
          prompt: "“You (sg.) <u>are seen</u> by your sister.”" + GAP_PROMPT,
          words: [AB("Ā"), n("sorōre", "agent", "soror"), T(P(pv("vidēris", "videor", "you (sg.) are seen"), "."))],
          translation: "You (sg.) <b>are seen</b> by your sister.",
          options: forms(["vidēris", "vidēberis", "vidēbāris", "vidēs"]), answer: "vidēris",
          whyNot: {
            "vidēberis": "<i>Vidēberis</i> has the tense sign <i>-be-</i>: the future, “you (sg.) will be seen” or “will seem”.",
            "vidēbāris": "<i>Vidēbāris</i> has the tense sign <i>-bā-</i>: “you (sg.) were being seen” or “used to seem”.",
            "vidēs": "<i>Vidēs</i> is the active of <i>videō</i>, “you (sg.) see”. Here you are seen."
          },
          clues: [
            { say: "“Are seen”, now: no tense sign <i>-be-</i>.", eliminates: "vidēberis" },
            { say: "You receive the action: a passive form.", eliminates: "vidēs" }
          ],
          why: "<b>Vidēris</b>, with <b>-ris</b> and no tense sign, is the present. With <i>ā</i> and a person, <i>ā sorōre</i>, it is “are seen by”." },
        { id: "c18-mixed-8", type: "choice", shuffle: true,
          prompt: "Which form means “they will be saved”?",
          options: forms(["servābuntur", "servābantur", "servābimur", "servābunt"]), answer: "servābuntur",
          whyNot: {
            "servābantur": "<i>Servābantur</i> has the tense sign <i>-ba-</i>: “they were being saved”.",
            "servābimur": "<i>Servābimur</i> ends in <b>-mur</b>: “we will be saved”.",
            "servābunt": "<i>Servābunt</i> ends in <b>-nt</b>: the active, “they will save”."
          },
          clues: [
            { say: "“They”, not “we”.", eliminates: "servābimur" },
            { say: "“Will be saved”: a passive form.", eliminates: "servābunt" }
          ],
          why: "“They will be saved”: the tense sign <i>-bu-</i> and the ending <b>-ntur</b>, <b>servābuntur</b>. <i>-ba-</i> would say “were being”." },
        { id: "c18-mixed-9", type: "choice", shuffle: true,
          prompt: "<i>Legō, legere</i>: which is its third part, “I chose”?",
          options: forms(["lēgī", "ēgī", "lēgērunt", "legit"]), answer: "lēgī",
          whyNot: {
            "ēgī": "<i>Ēgī</i> is “I drove, did”, from <i>agō</i>: the same long vowel, another verb.",
            "lēgērunt": "<i>Lēgērunt</i> is “they chose”. The third part is the form for “I”, in <b>-ī</b>.",
            "legit": "<i>Legit</i>, short e, is the present, “he / she / it chooses”. The perfect <i>lēgit</i> has a long ē."
          },
          clues: [
            { say: "The third part is the form for “I”.", eliminates: "lēgērunt" },
            { say: "The third part is a perfect: not the present.", eliminates: "legit" }
          ],
          why: "<i>Legō</i> has <b>lēgī</b>, “I chose”: the long ē of the perfect, as <i>agō</i> has <i>ēgī</i>." },
        { id: "c18-mixed-10", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [S(n("Philosophia", "nom", "philosophia")), AB("ā"), T(n("Cicerōne", "agent", "Cicerō")), P(pv("amātur", "amō", "is loved"), ".")],
          translation: "Philosophy is loved <b>by Cicero</b>.",
          options: opts(["agent", "time", "means", "accomp"]), answer: "agent",
          whyNot: {
            time: "Cicero is a person, not a time.",
            means: "The means is a thing, with no preposition. Cicero is a person, after <i>ā</i>.",
            accomp: "That would be <i>cum Cicerōne</i>, “with Cicero”. Here <i>ā</i> stands: Cicero loves it."
          },
          clues: [
            { say: "Cicero is a person: no time word.", eliminates: "time" },
            { say: "<i>Ā</i> stands before <i>Cicerōne</i>, not <i>cum</i>.", eliminates: "accomp" }
          ],
          why: "<i>Amātur</i> ends in <b>-tur</b>: passive. <i>Ā</i> and a person, Cicero, say by whom: the <b>agent</b>." },
        { id: "c18-mixed-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The king wishes <u>to be loved</u> by the people.”" + GAP_PROMPT,
          words: [S(n("Rēx", "nom", "rēx")), AB("ā"), n("populō", "agent", "populus"), T(v("amārī", "amō", "to be loved", { tag: "infinitive" })), P(v("cupit", "cupiō", "wishes"), ".")],
          translation: "The king wishes <b>to be loved</b> by the people.",
          options: forms(["amārī", "amāre", "amāris", "amātur"]), answer: "amārī",
          whyNot: {
            "amāre": "<i>Amāre</i> is the active infinitive, “to love”. The king wishes to receive the love.",
            "amāris": "<i>Amāris</i> ends in <b>-ris</b>: “you (sg.) are loved”.",
            "amātur": "<i>Amātur</i> is “he / she / it is loved”. <i>Cupit</i> already says “he / she / it wishes”."
          },
          clues: [
            { say: "<i>Cupit</i> already says “he / she / it wishes”: the gap needs an infinitive.", eliminates: "amātur" },
            { say: "“To be loved”: not a form for “you (sg.)”.", eliminates: "amāris" }
          ],
          why: "Beside <i>cupit</i>, “wishes”, the passive infinitive: <b>amārī</b>, “to be loved”, with <b>-ī</b>. <i>Amāre</i> is “to love”." },
        { id: "c18-mixed-12", type: "choice", shuffle: true,
          prompt: "Which sentence says the sister is praised <b>by</b> her father?",
          options: forms(["Soror ā patre laudātur.", "Soror cum patre laudātur.", "Soror ā patre venit.", "Soror patrem laudat."]), answer: "Soror ā patre laudātur.",
          whyNot: {
            "Soror cum patre laudātur.": "<i>Cum</i> and a person is “with”: both are praised, by someone else.",
            "Soror ā patre venit.": "<i>Venit</i> is active, a verb of coming: there <i>ā patre</i> is “from her father”.",
            "Soror patrem laudat.": "<i>Laudat</i> is active: the sister praises her father."
          },
          clues: [
            { say: "The sister receives the praise: a passive verb.", eliminates: "Soror patrem laudat." },
            { say: "“By” her father: not <i>cum</i>, “with”.", eliminates: "Soror cum patre laudātur." }
          ],
          why: "The sister receives the action: the subject of the passive <i>laudātur</i>. Her father does it, after <i>ā</i>; beside <i>venit</i>, <i>ā patre</i> is “from her father”." },
        { id: "c18-mixed-13", type: "choice", shuffle: true,
          prompt: "<i>Misceō, miscēre</i>: which is its third part, “I mixed”?",
          options: forms(["miscuī", "docuī", "miscuit", "miscet"]), answer: "miscuī",
          whyNot: {
            "docuī": "<i>Docuī</i> is “I taught”, from <i>doceō</i>: the same <i>-uī</i>, another verb.",
            "miscuit": "<i>Miscuit</i> is “he / she / it mixed”. The third part is the form for “I”, in <b>-ī</b>.",
            "miscet": "<i>Miscet</i> is “he / she / it mixes”: the present."
          },
          clues: [
            { say: "The third part is a perfect: not the present.", eliminates: "miscet" },
            { say: "The third part is the form for “I”.", eliminates: "miscuit" }
          ],
          why: "<i>Misceō</i> has <b>miscuī</b>, “I mixed”, with <i>-uī</i> as <i>doceō</i> has <i>docuī</i>." },
        { id: "c18-mixed-14", type: "choice", shuffle: true, gap: true,
          prompt: "“Why do you (pl.) <u>seem</u> miserable?”" + GAP_PROMPT,
          words: [x("Cūr", "cūr", "why"), n("miserī", "nom", "miser", { g: "miserable" }), T(P(pv("vidēminī", "videor", "you (pl.) seem"), "?"))],
          translation: "Why do you (pl.) <b>seem</b> miserable?",
          options: forms(["vidēminī", "vidētis", "vidēmur", "vidēbiminī"]), answer: "vidēminī",
          whyNot: {
            "vidētis": "<i>Vidētis</i> is the active of <i>videō</i>, “you (pl.) see”. The English says “seem”: a passive form.",
            "vidēmur": "<i>Vidēmur</i> is “we seem” or “we are seen”. The English says “you (pl.)”.",
            "vidēbiminī": "<i>Vidēbiminī</i> has the tense sign <i>-bi-</i>: “you (pl.) will seem” or “will be seen”."
          },
          clues: [
            { say: "The English says “you (pl.)”: not “we”.", eliminates: "vidēmur" },
            { say: "“Seem”, now: no tense sign <i>-bi-</i>.", eliminates: "vidēbiminī" }
          ],
          why: "<b>Vidēminī</b>, with <b>-minī</b>, is the passive of <i>videō</i>. Beside a describing word, <i>miserī</i>, it can mean “you (pl.) seem”." },
        { id: "c18-mixed-15", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [AB("Ab"), n("amīcīs", "agent", "amīcus"), T(n("pecūniā", "means", "pecūnia")), P(pv("iuvor", "iuvō", "I am helped"), ".")],
          translation: "I am helped <b>with money</b> by friends.",
          options: opts(["means", "agent", "manner", "time"]), answer: "means",
          whyNot: {
            agent: "The agent here is <i>ab amīcīs</i>, the friends. Money is a thing, with no preposition.",
            manner: "No <i>cum</i> and no feeling: money is the tool.",
            time: "<i>Pecūnia</i>, “money”, is no time word."
          },
          clues: [
            { say: "<i>Pecūnia</i> means “money”: no time word.", eliminates: "time" },
            { say: "<i>Ab</i> stands before <i>amīcīs</i>, not before <i>pecūniā</i>.", eliminates: "agent" }
          ],
          why: "<i>Iuvor</i> ends in <b>-or</b>: passive. Two ablatives: <i>ab amīcīs</i>, people, the agent; <i>pecūniā</i>, a thing with no preposition, the <b>means</b>." },
        { id: "c18-mixed-16", type: "choice", shuffle: true,
          prompt: "<i>Moveō, movēre</i>: which is its third part, “I moved”?",
          options: forms(["mōvī", "mōvērunt", "monuī", "movet"]), answer: "mōvī",
          whyNot: {
            "mōvērunt": "<i>Mōvērunt</i> is “they moved”. The third part is the form for “I”, in <b>-ī</b>.",
            "monuī": "<i>Monuī</i> is “I warned”. <i>Moveō</i> goes like <i>moneō</i> in the present, but its third part is <i>mōvī</i>.",
            "movet": "<i>Movet</i>, short o, is the present, “he / she / it moves”."
          },
          clues: [
            { say: "The third part is a perfect: not the present.", eliminates: "movet" },
            { say: "The third part is the form for “I”.", eliminates: "mōvērunt" }
          ],
          why: "<i>Moveō</i> has <b>mōvī</b>, “I moved”, with a long ō: not <i>monuī</i>, though <i>moveō</i> goes like <i>moneō</i> in the present." }
      ]
    },
  ];

  /* ------------------------------------------------------------------ export */
  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["18"] = {
    chapter: 18,
    grade: 8,
    title: "The passive: <i>laudor</i>, <i>laudābar</i>, <i>laudābor</i>; ablative of agent",
    bookTitle: "First and Second Conjugations: Present System Passive; Ablative of Agent",
    jobs: JOBS,
    method: [
      { title: "Active or not?", text: "Here, a verb in -or (-r), -ris, -tur, -mur, -minī, -ntur: the passive. The subject receives the action: laudātur." },
      { title: "Which tense?", text: "In the passive, -bā-: “was being” or “used to be”. -bo-, -bi-, -be-, -bu-: “will be”. Here, neither: “is”, “to be”." },
      { title: "By whom?", text: "Beside a passive verb, ā or ab and a person: the agent, “by”. A tool with no preposition, “by” or “with”: the means." }
    ],
    charts: CHARTS,
    wordList: {
      intro: "Every Latin word of chapter 18, and every older word that the sentences and questions of these case files use, with its full dictionary entry.",
      groups: [
        { title: "Chapter 18: nouns", items: [
          { la: "flūmen, flūminis", note: "n.", en: "river" },
          { la: "genus, generis", note: "n.", en: "origin; kind, type, sort, class" },
          { la: "hostis, hostis", note: "m.", en: "an enemy" },
          { la: "hostēs, hostium, m. (pl.)", en: "the enemy" },
          { la: "lūdus, lūdī", note: "m.", en: "game, sport; school" },
          { la: "probitās, probitātis", note: "f.", en: "uprightness, honesty" },
          { la: "scientia, scientiae", note: "f.", en: "knowledge" }
        ] },
        { title: "Chapter 18: describing words (adjectives)", items: [
          { la: "clārus, clāra, clārum", en: "clear, bright; renowned, famous, illustrious, distinguished" },
          { la: "mortālis, mortāle", en: "mortal" }
        ] },
        { title: "Chapter 18: other words", items: [
          { la: "cūr", en: "why" },
          { la: "deinde", en: "thereupon, next, then" }
        ] },
        { title: "Chapter 18: verbs (principal parts)", items: [
          { la: "fluō, fluere, flūxī, flūxum", en: "to flow" },
          { la: "legō, legere, lēgī, lēctum", en: "to pick out, to choose, to read" },
          { la: "misceō, miscēre, miscuī, mixtum", en: "to mix, to stir up, to disturb" },
          { la: "moveō, movēre, mōvī, mōtum", en: "to move, to arouse, to affect" },
          { la: "videor, vidērī, vīsus sum", en: "to be seen, to seem, to appear" }
        ] },
        { title: "Older nouns (first declension)", items: [
          { la: "aqua, aquae", note: "f.", en: "water" },
          { la: "cūra, cūrae", note: "f.", en: "care, attention, caution, anxiety" },
          { la: "fāma, fāmae", note: "f.", en: "rumor, report; fame, reputation" },
          { la: "fēmina, fēminae", note: "f.", en: "woman" },
          { la: "fīlia, fīliae", note: "f.", en: "daughter" },
          { la: "hōra, hōrae", note: "f.", en: "hour, time" },
          { la: "īra, īrae", note: "f.", en: "anger" },
          { la: "littera, litterae", note: "f.", en: "a letter of the alphabet" },
          { la: "litterae, litterārum", note: "f. (pl.)", en: "a letter (one that is written and sent); literature" },
          { la: "nātūra, nātūrae", note: "f.", en: "nature" },
          { la: "nauta, nautae", note: "m.", en: "sailor" },
          { la: "pecūnia, pecūniae", note: "f.", en: "money" },
          { la: "philosophia, philosophiae", note: "f.", en: "philosophy" },
          { la: "porta, portae", note: "f.", en: "gate, entrance, door" },
          { la: "puella, puellae", note: "f.", en: "girl" },
          { la: "rēgīna, rēgīnae", note: "f.", en: "queen" },
          { la: "sapientia, sapientiae", note: "f.", en: "wisdom" },
          { la: "terra, terrae", note: "f.", en: "earth, ground, land, country" },
          { la: "via, viae", note: "f.", en: "way, road, street" }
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
          { la: "dōnum, dōnī", note: "n.", en: "gift, present" },
          { la: "fīlius, fīliī", note: "m.", en: "son" },
          { la: "libellus, libellī", note: "m.", en: "little book" },
          { la: "liber, librī", note: "m.", en: "book (not <i>līber</i>, “free”)" },
          { la: "magister, magistrī (m.); magistra, magistrae (f.)", en: "teacher" },
          { la: "populus, populī", note: "m.", en: "the people, a people, a nation" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" },
          { la: "remedium, remediī", note: "n.", en: "cure, remedy" },
          { la: "studium, studiī", note: "n.", en: "eagerness, zeal, pursuit, study" },
          { la: "tyrannus, tyrannī", note: "m.", en: "absolute ruler, tyrant" },
          { la: "verbum, verbī", note: "n.", en: "word" }
        ] },
        { title: "Older nouns (third declension)", items: [
          { la: "amor, amōris", note: "m.", en: "love" },
          { la: "carmen, carminis", note: "n.", en: "song, poem" },
          { la: "Cicerō, Cicerōnis", note: "m.", en: "Cicero, the Roman writer" },
          { la: "cīvis, cīvis", note: "m./f.", en: "citizen" },
          { la: "cīvitās, cīvitātis", note: "f.", en: "state, citizenship" },
          { la: "cōnsul, cōnsulis", note: "m.", en: "consul" },
          { la: "corpus, corporis", note: "n.", en: "body" },
          { la: "frāter, frātris", note: "m.", en: "brother" },
          { la: "laus, laudis", note: "f.", en: "praise, glory, fame" },
          { la: "lībertās, lībertātis", note: "f.", en: "liberty" },
          { la: "mare, maris", note: "n.", en: "sea" },
          { la: "māter, mātris", note: "f.", en: "mother" },
          { la: "nēmō, nūllīus, nēminī, nēminem, nūllō, (or) nūllā", note: "m./f.", en: "no one, nobody (“of no one” and “from no one” are borrowed from <i>nūllus</i>)" },
          { la: "nōmen, nōminis", note: "n.", en: "name" },
          { la: "pater, patris", note: "m.", en: "father" },
          { la: "pāx, pācis", note: "f.", en: "peace" },
          { la: "rēx, rēgis", note: "m.", en: "king" },
          { la: "soror, sorōris", note: "f.", en: "sister" },
          { la: "tempus, temporis", note: "n.", en: "time; occasion, opportunity" },
          { la: "urbs, urbis", note: "f.", en: "city" },
          { la: "uxor, uxōris", note: "f.", en: "wife" },
          { la: "vēritās, vēritātis", note: "f.", en: "truth" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "beātus, beāta, beātum", en: "happy, fortunate, blessed" },
          { la: "bonus, bona, bonum", en: "good, kind" },
          { la: "cārus, cāra, cārum", en: "dear (with a dative: <i>cārus mihi</i>, dear to me)" },
          { la: "doctus, docta, doctum", en: "taught, learned, skilled" },
          { la: "fortis, forte", en: "strong, brave" },
          { la: "levis, leve", en: "light, easy, slight; trivial" },
          { la: "magnus, magna, magnum", en: "large, great; important" },
          { la: "malus, mala, malum", en: "bad, wicked, evil" },
          { la: "meus, mea, meum", en: "my" },
          { la: "miser, misera, miserum", en: "wretched, miserable, unfortunate" },
          { la: "multus, multa, multum", en: "much, many (<i>multa</i>: many things, much)" },
          { la: "novus, nova, novum", en: "new; strange" },
          { la: "omnis, omne", en: "every, all" },
          { la: "paucī, paucae, pauca", en: "(usually pl.) few, a few" },
          { la: "senex, senis", note: "m.", en: "old, aged; old man" },
          { la: "tuus, tua, tuum", en: "your (one person’s)" },
          { la: "ūnus, ūna, ūnum", en: "one (I)" }
        ] },
        { title: "Older pronouns", items: [
          { la: "ego, meī", en: "I (<i>mē</i>, me; more than one: <i>nōs</i>, we)" },
          { la: "hic, haec, hoc", en: "this; the latter; he, she, it, they" },
          { la: "is, ea, id", en: "this, that; he, she, it (“his, her, its”: <i>eius</i>; “their”: <i>eōrum</i>, <i>eārum</i>)" },
          { la: "tū, tuī", en: "you (more than one: <i>vōs</i>)" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "(re)maneō, (re)manēre, (re)mānsī, (re)mānsum", en: "to remain, to stay, to abide, to continue" },
          { la: "agō, agere, ēgī, āctum", en: "to drive, to lead, to do, to act; to pass, to spend (life or time)" },
          { la: "alō, alere, aluī, altum", en: "to nourish, to support, to sustain, to increase; to cherish (third conjugation)" },
          { la: "amō, amāre, amāvī, amātum", en: "to love, to like" },
          { la: "appellō, appellāre, appellāvī, appellātum", en: "to call (by a name), to name, to address (as)" },
          { la: "audiō, audīre, audīvī, audītum", en: "to hear, to listen to" },
          { la: "creō, creāre, creāvī, creātum", en: "to create" },
          { la: "cupiō, cupere, cupīvī, cupītum", en: "to desire, to wish, to long for" },
          { la: "dēbeō, dēbēre, dēbuī, dēbitum", en: "to owe; ought, must, should" },
          { la: "dēleō, dēlēre, dēlēvī, dēlētum", en: "to destroy, to wipe out, to erase" },
          { la: "dēmōnstrō, dēmōnstrāre, dēmōnstrāvī, dēmōnstrātum", en: "to point out, to show, to demonstrate" },
          { la: "dēsīderō, dēsīderāre, dēsīderāvī, dēsīderātum", en: "to desire, to long for, to miss" },
          { la: "discō, discere, didicī", en: "to learn (only three principal parts)" },
          { la: "doceō, docēre, docuī, doctum", en: "to teach" },
          { la: "dūcō, dūcere, dūxī, ductum", en: "to lead; to consider, to regard; to prolong" },
          { la: "exspectō, exspectāre, exspectāvī, exspectātum", en: "to look for, to expect, to await" },
          { la: "iuvō, iuvāre, iūvī, iūtum", en: "to help, to aid; to please" },
          { la: "laudō, laudāre, laudāvī, laudātum", en: "to praise" },
          { la: "moneō, monēre, monuī, monitum", en: "to remind, to advise, to warn" },
          { la: "possum, posse, potuī", en: "to be able, can, could, to have power" },
          { la: "recitō, recitāre, recitāvī, recitātum", en: "to read aloud, to recite" },
          { la: "servō, servāre, servāvī, servātum", en: "to preserve, to save, to keep, to guard" },
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist" },
          { la: "teneō, tenēre, tenuī, tentum", en: "to hold, to keep, to possess, to restrain" },
          { la: "terreō, terrēre, terruī, territum", en: "to frighten, to terrify" },
          { la: "timeō, timēre, timuī", en: "to fear, to be afraid (of)" },
          { la: "veniō, venīre, vēnī, ventum", en: "to come, to arrive" },
          { la: "videō, vidēre, vīdī, vīsum", en: "to see; to observe, to understand" },
          { la: "vocō, vocāre, vocāvī, vocātum", en: "to call, to summon" }
        ] },
        { title: "Older little words", items: [
          { la: "ā / ab (+abl.)", en: "from, away from; by (<i>ab</i> before a vowel or h)" },
          { la: "ad", note: "preposition (takes the accusative)", en: "to, up to, near to" },
          { la: "bene", en: "well, satisfactorily, quite" },
          { la: "crās", en: "tomorrow" },
          { la: "cum", note: "preposition (takes the ablative)", en: "with (on the end of <i>mē</i>, <i>tē</i>, <i>sē</i>, <i>nōbīs</i>, <i>vōbīs</i>: <i>sēcum</i>)" },
          { la: "hodiē", en: "today" },
          { la: "in", note: "preposition (takes the ablative here)", en: "in, on" },
          { la: "nōn", en: "not" },
          { la: "numquam", en: "never" },
          { la: "nunc", en: "now, at present" },
          { la: "ōlim", en: "once (upon a time), long ago, formerly; some day, in the future" },
          { la: "per (+acc.)", en: "through; (with a reflexive pronoun) by: <i>per sē</i>, by himself (it takes the accusative)" },
          { la: "saepe", en: "often" },
          { la: "semper", en: "always" },
          { la: "sine", note: "preposition (takes the ablative)", en: "without" },
          { la: "ubi", en: "where, when" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
