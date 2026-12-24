/*!
 * Case Detective: the case files of Wheelock's chapter 23 (8th grade, Latin II), unit "23" (2.26).
 *
 * This file is DATA ONLY. It sets window.CD_UNITS["23"] and has no other effect. The game loads it when an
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
 * CD_UNITS["23"] = {
 *   chapter: 23, grade: 8, title, bookTitle,     // bookTitle: Wheelock's own chapter title
 *   method:   [{ title, text }] x3,
 *   wordList: { intro, groups: [{ title, items: [{ la, note?, en }] }] },
 *   files: [
 *     c23-pres       1  the present active participle: laudāns, laudantis, and how it is declined
 *     c23-perf       2  the perfect passive participle beside its noun: laudātus, -a, -um
 *     c23-fut        3  the two future participles: laudātūrus and laudandus
 *     c23-four       4  the four participles of one verb, and the two stems they are made on
 *     c23-agree      5  a participle agrees with its noun: whose deed is it?
 *     c23-time       6  the participle's time is counted from the main verb
 *     c23-clause     7  a participle's phrase said in English as a clause
 *     c23-words      8  the chapter's nouns and small words
 *     c23-deeds      9  the chapter's verbs
 *     c23-final     10  the chapter mixed
 *   ]
 * }
 * No job of its own and no chart of its own: the four participles are the Notebook charts c23-participles-1 and
 * c23-participles-2, the declension of the present participle the Notebook chart c23-laudans. The files use the
 * ablative's jobs of chapters 18, 20 and 22 (agent, means, accomp, from, where); a casebook that holds chapter 23
 * holds those chapters as well.
 *
 * Words: chapters 1 to 23 of the vocabulary file only. Every lemma is a headword of that file letter for letter.
 * Every Latin card and every Latin word of a text is a real form of a word of chapters 1 to 23, macrons as the
 * book prints them. A participle is made by rule from its verb's entry: -ns, -ntis and -ndus on the present stem,
 * -tus (-sus) and -ūrus on the fourth part. The ablative singular of the present participle is -e here.
 * A participle always describes a noun that has a job of its own in the sentence (no noun and participle alone
 * in the ablative: that is chapter 24's); the future passive participle never stands with a form of sum.
 * Option keys. A Latin card's key is its form, or the words it shows (latin: true). A case card is keyed by its
 * case; a card that names a participle by ppa, ppp, fap or fpp; a time card by same, before, after or none.
 * Word: { w, r, lemma, g, t?, after?, tag? } as in data.js; r is its case, or its job key where the job is the
 * point. A preposition has r: null. A participle: r is its case (its noun's), lemma its verb's headword, g the
 * English of this form (“praising”, “praised”, “about to praise”, “to be praised”), tag "describes X".
 * Tags: "subject" (the subject of a passive verb), "passive", "perfect passive", "after ad" (a noun after its
 * preposition), "describes X", "used as a noun" (a participle that stands for the people who do the deed).
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* lemma (the headword of the vocabulary file) -> a short meaning; it never gives the job away. The older words
     say what the units of chapters 9 to 22 say. */
  var LEX = {
    "arx": "citadel", "dux": "leader", "equus": "horse", "hasta": "spear", "īnsula": "island", "lītus": "shore",
    "ignis": "fire", "nēmō": "no one",
    "mīles": "soldier", "ōrātor": "speaker", "sacerdōs": "priest", "magnanimus": "great-hearted, brave",
    "aliquis": "someone, something", "quisquis": "whoever, whatever",
    "ager": "field", "agricola": "farmer", "amīcus": "friend", "animal": "animal", "aqua": "water", "bonus": "good",
    "caelum": "sky, heaven", "carmen": "song, poem", "casa": "cottage, house", "cīvis": "citizen", "cōnsilium": "plan",
    "cūra": "care", "diēs": "day", "discipulus": "student", "dōnum": "gift", "fēmina": "woman", "fenestra": "window",
    "fīlia": "daughter", "fīlius": "son", "flūmen": "river", "frāter": "brother", "hic": "this", "ille": "that",
    "is": "this, that; he, she, it", "labor": "labor, work, toil", "liber": "book", "littera": "letter", "longus": "long",
    "magister": "teacher", "magnus": "big, great", "manus": "hand", "mare": "sea", "māter": "mother", "metus": "fear",
    "mōns": "mountain", "multus": "much, many", "nauta": "sailor", "nāvis": "ship", "nōmen": "name", "noster": "our",
    "novus": "new, strange", "oculus": "eye", "omnis": "every, all", "parvus": "small", "pater": "father",
    "patria": "country, fatherland", "pāx": "peace", "perīculum": "danger, risk", "poēta": "poet",
    "populus": "the people, a people", "porta": "gate, entrance", "puella": "girl", "puer": "boy", "rēgīna": "queen",
    "rēx": "king", "rosa": "rose", "senex": "old man", "signum": "sign, signal", "soror": "sister", "tempestās": "storm",
    "terra": "earth, land", "urbs": "city", "verbum": "word", "vēritās": "truth", "via": "road, way", "vir": "man"
  };

  /* ------------------------------------------------------------------ words */
  function ext(o, extra) { if (extra) { for (var k in extra) { o[k] = extra[k]; } } return o; }
  /** a noun, an adjective or a pronoun in its case (or, where the job is the point, its job key) */
  function n(form, role, lemma, extra) { return ext({ w: form, r: role, lemma: lemma, g: LEX[lemma] }, extra); }
  /** a verb form with the English of this form in this sentence */
  function v(form, lemma, gloss, extra) { return ext({ w: form, r: "verb", lemma: lemma, g: gloss }, extra); }
  /** a passive verb form: its label says so */
  function pv(form, lemma, gloss) { return v(form, lemma, gloss, { tag: "passive" }); }
  /** (2.26) a participle beside its noun: r is its case (its noun's), its lemma the verb's headword, its gloss the
      English of this form (“praising”, “praised”, “about to praise”, “to be praised”); its label names its noun */
  function pc(form, role, lemma, gloss, noun) { return { w: form, r: role, lemma: lemma, g: gloss, tag: "describes " + noun }; }
  /** (2.26) a participle that stands alone for the people who do the deed (legentēs, “those reading”) */
  function pn(form, role, lemma, gloss) { return { w: form, r: role, lemma: lemma, g: gloss, tag: "used as a noun" }; }
  /** a little word with no job of its own: a preposition, an adverb, nōn */
  function x(form, lemma, gloss) { return { w: form, r: null, lemma: lemma, g: gloss }; }
  function AB(form) { return x(form, "ā / ab", "from, away from; by"); }
  function EX(form) { return x(form, "ex", "out of, from"); }   /* the vocabulary file's "ex (or) ē": lemma "ex" */
  function DE(form) { return x(form, "dē", "down from, from; about"); }
  function CUM(form) { return x(form || "cum", "cum", "with"); }
  function IN(form, gloss) { return x(form || "in", "in", gloss || "in, on; into"); }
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

  /* ---------------------------------------------------------------- options */
  /* the ablative's jobs of chapters 18, 20 and 22 (js/units/ch18.js, ch20.js, ch22.js), named exactly as there, for the
     cards of a job question: a participle keeps its agent, its means and its place */
  var EARLIER = {
    agent: { name: "Ablative of personal agent", question: "By whom?" },
    means: { name: "Ablative of means", question: "By what? With what?" },
    manner: { name: "Ablative of manner", question: "How?" },
    accomp: { name: "Ablative of accompaniment", question: "With whom?" },
    from: { name: "Ablative of place from which", question: "From where?" },
    where: { name: "Ablative of place where", question: "Where?" }
  };
  function opts(keys) { return keys.map(function (k) { return { k: k, label: EARLIER[k].name, sub: EARLIER[k].question }; }); }
  function forms(list) { return list.map(function (f) { return { k: f, label: f, latin: true }; }); }
  /* cards in plain words, each with its key: [key, label] (js/units/ch14.js's meanings()) */
  function meanings(list) { return list.map(function (p) { return { k: p[0], label: p[1] }; }); }
  /* (2.26) the four participles by name, in the book's order; a question shows all four */
  var PTC = { ppa: "Present active participle", ppp: "Perfect passive participle", fap: "Future active participle", fpp: "Future passive participle" };
  function ptc(keys) { return (keys || ["ppa", "ppp", "fap", "fpp"]).map(function (k) { return { k: k, label: PTC[k] }; }); }
  /* (2.26) a participle's time, counted from the main verb */
  var TIME = { same: "Same time as the main verb", before: "Before the main verb", after: "After the main verb", none: "It names no time" };
  function times() { return ["same", "before", "after", "none"].map(function (k) { return { k: k, label: TIME[k] }; }); }
  var CASE_PROMPT = "What case is the highlighted word?";
  var JOB_PROMPT = "What job does the highlighted word do?";
  var GAP_PROMPT = " Which form fills the gap?";
  var WORD_PROMPT = " Which word fills the gap?";
  var TIME_PROMPT = "When does the highlighted participle’s action happen?";
  /** (2.26) a participle's phrase put into an English clause: the cards differ in one thing each */
  function CLAUSE(phrase) { return "Which clause puts <i>" + phrase + "</i> into English here?"; }

  /* ------------------------------------------------------------------ files */
  var FILES = [
    /* ============================ FILE 1 ============================ */
    {
      id: "c23-pres", n: 1, title: "Praising: -ns, -ntis", notebook: "c23-laudans",
      blurb: "laudāns, “praising”: who is doing it?",
      briefing: [
        { mood: "wave",
          say: "A new kind of word, Detective: the <b>participle</b>. It is made from a verb and works as an adjective: <i>puella vocāns</i>, “the calling girl”." },
        { mood: "point",
          say: "The <b>present active</b> one: the present stem + <b>-ns</b>. <i>Laudāns</i>, “praising”; <i>monēns</i>; <i>agēns</i>. <b>-iēns</b> for <i>audiō</i> and <i>capiō</i>." },
        { mood: "think", show: "recap",
          say: "It is declined like <i>potēns</i>, but its ablative singular usually has <b>-e</b>: <i>vocāns, vocantis, vocante</i>. The vowel is long before <b>-ns</b>, short before <b>-nt-</b>." },
        { mood: "point", point: "notebook", chart: "c23-laudans",
          say: "The chart of <i>laudāns</i> is in your <b>Notebook</b>. In the nominative singular one form, <b>-ns</b>, serves all three genders." },
        { mood: "search",
          say: "A participle has the case of its noun. Let’s find out who is doing what." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "vocāns “calling”; several: vocantēs" },
          { k: "gen", text: "vocantis “of”; several: vocantium" },
          { k: "dat", text: "vocantī “to / for”; several: vocantibus" },
          { k: "acc", text: "vocantem; several: vocantēs" },
          { k: "abl", text: "vocante, vocantibus: after cum, ā, dē, in" }
        ]
      },
      questions: [
        { id: "c23-pres-1", type: "choice", shuffle: true,
          prompt: "Which form is the present active participle of <i>laudō</i>, “praising”?",
          options: forms(["laudāns", "laudātus", "laudātūrus", "laudandus"]), answer: "laudāns",
          whyNot: {
            "laudātus": "<i>Laudātus</i> is made on the fourth part, <i>laudātum</i>: “praised” (file 2).",
            "laudātūrus": "<i>Laudātūrus</i> has <b>-ūr-</b>: “about to praise” (file 3). Not yet praising.",
            "laudandus": "<i>Laudandus</i> has <b>-nd-</b>: “to be praised” (file 3). “-ing” is <b>-ns</b>."
          },
          clues: [
            { say: "“Praising” is going on now: no <b>-ūr-</b>, the mark of what is to come.", eliminates: "laudātūrus" },
            { say: "<b>-ndus</b> is “to be praised”, not “praising”.", eliminates: "laudandus" }
          ],
          why: "The present stem <i>laudā-</i> + <b>-ns</b>: <b>laudāns</b>, “praising”. The vowel is long before <b>-ns</b>." },
        { id: "c23-pres-2", type: "choice", shuffle: true,
          prompt: "What does <i>monēns</i> say?",
          options: meanings([["ppa", "warning"], ["ppp", "warned"], ["fap", "about to warn"], ["fpp", "to be warned"]]), answer: "ppa",
          whyNot: {
            ppp: "“Warned” is <i>monitus</i>, made on the fourth part. Its noun gets the warning.",
            fap: "“About to warn” is <i>monitūrus</i>. It has <b>-ūr-</b>, the mark of what is to come.",
            fpp: "“To be warned” is <i>monendus</i>: <b>-nd-</b>, not <b>-ns</b>."
          },
          clues: [
            { say: "<b>-ns</b> is active: its noun does the deed.", eliminates: "ppp" },
            { say: "<b>-ns</b> is present: the deed is going on.", eliminates: "fap" }
          ],
          why: "<i>Monē-</i> + <b>-ns</b>: <i>monēns</i>, “warning”. The one it describes is doing the warning at the time the sentence speaks of." },
        { id: "c23-pres-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The soldier comes <u>leading</u> a horse.”" + GAP_PROMPT,
          words: [P(n("Mīles", "nom", "mīles"), ","), n("equum", "acc", "equus"), P(T(pc("agēns", "nom", "agō", "leading", "Mīles")), ","), P(v("venit", "veniō", "comes"), ".")],
          translation: "The soldier comes <b>leading</b> a horse.",
          options: forms(["agēns", "agentem", "agentēs", "āctus"]), answer: "agēns",
          whyNot: {
            "agentem": "<i>Agentem</i> is the object form. The one leading is the soldier, the subject: <b>-ns</b>.",
            "agentēs": "<i>Agentēs</i> is for several. <i>Mīles</i> is one soldier.",
            "āctus": "<i>Āctus</i> is “led”: then someone would lead the soldier. He does the leading."
          },
          clues: [
            { say: "One soldier: not the form for several.", eliminates: "agentēs" },
            { say: "The soldier leads the horse: he is not led.", eliminates: "āctus" }
          ],
          why: "<i>Mīles</i> is the subject, so its participle is nominative: <b>agēns</b>, “leading”. It keeps its own object, <i>equum</i>." },
        { id: "c23-pres-4", type: "choice", shuffle: true,
          prompt: "Which form is the present active participle of <i>audiō</i>, “hearing”?",
          options: forms(["audiēns", "audēns", "audītus", "audiendus"]), answer: "audiēns",
          whyNot: {
            "audēns": "<i>Audēns</i> is “daring”, from <i>audeō, audēre</i>. <i>Audiō</i> keeps its <b>i</b>.",
            "audītus": "<i>Audītus</i> is “heard”, made on the fourth part, <i>audītum</i>.",
            "audiendus": "<i>Audiendus</i> has <b>-nd-</b>: “to be heard”. “Hearing” is the <b>-ns</b> form."
          },
          clues: [
            { say: "<i>Audiō</i> is fourth conjugation: its <b>i</b> stays before <b>-ēns</b>.", eliminates: "audēns" },
            { say: "“Hearing” is active. The fourth part gives “heard”.", eliminates: "audītus" }
          ],
          why: "Fourth conjugation and <i>-iō</i> verbs have <b>-iēns</b>: <b>audiēns</b>, “hearing”; <i>capiēns</i>, “taking”. Without the <i>i</i>, <i>audēns</i> is “daring”." },
        { id: "c23-pres-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy, <u>taking</u> the gift, is glad.”" + GAP_PROMPT,
          words: [P(n("Puer", "nom", "puer"), ","), n("dōnum", "acc", "dōnum"), P(T(pc("capiēns", "nom", "capiō", "taking", "Puer")), ","), P(v("gaudet", "gaudeō", "is glad"), ".")],
          translation: "The boy, <b>taking</b> the gift, is glad.",
          options: forms(["capiēns", "captus", "captūrus", "capientem"]), answer: "capiēns",
          whyNot: {
            "captus": "<i>Captus</i> is “taken”: then the boy would be taken. He takes the gift.",
            "captūrus": "<i>Captūrus</i> is “about to take”. The English says that he is taking it now.",
            "capientem": "<i>Capientem</i> is the object form. <i>Puer</i> is the subject: <b>-ns</b>."
          },
          clues: [
            { say: "The boy does the taking: not “taken”.", eliminates: "captus" },
            { say: "<i>Puer</i> is the subject: no object form in <b>-em</b>.", eliminates: "capientem" }
          ],
          why: "<i>Capiō</i> is an <i>-iō</i> verb: <b>capiēns</b>, with its <b>i</b>. It agrees with <i>puer</i>, and <i>dōnum</i> is its object." },
        { id: "c23-pres-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>running</u> animal comes to the water.”" + GAP_PROMPT,
          words: [n("Animal", "nom", "animal"), T(pc("currēns", "nom", "currō", "running", "Animal")), AD(), n("aquam", "acc", "aqua", { tag: "after ad" }), P(v("venit", "veniō", "comes"), ".")],
          translation: "The <b>running</b> animal comes to the water.",
          options: forms(["currēns", "currentem", "currentia", "currente"]), answer: "currēns",
          whyNot: {
            "currentem": "<i>Currentem</i> is a masculine or feminine object form. <i>Animal</i> is the subject.",
            "currentia": "<i>Currentia</i> is neuter, but plural: several animals. Here one animal comes.",
            "currente": "<i>Currente</i> is the ablative, as after <i>cum</i>. <i>Animal</i> is the subject."
          },
          clues: [
            { say: "One animal comes (<i>venit</i>): not a plural form.", eliminates: "currentia" },
            { say: "<i>Animal</i> is the subject, not an object.", eliminates: "currentem" }
          ],
          why: "In the nominative singular <b>-ns</b> serves all three genders: <i>puer currēns</i>, <i>puella currēns</i>, <i>animal <b>currēns</b></i>." },
        { id: "c23-pres-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailor sees the girl <u>coming</u>.”" + GAP_PROMPT,
          words: [n("Nauta", "nom", "nauta"), n("puellam", "acc", "puella"), T(pc("venientem", "acc", "veniō", "coming", "puellam")), P(v("videt", "videō", "sees"), ".")],
          translation: "The sailor sees the girl <b>coming</b>.",
          options: forms(["venientem", "veniēns", "venientis", "venientēs"]), answer: "venientem",
          whyNot: {
            "veniēns": "<i>Veniēns</i> would describe <i>nauta</i>, the subject: then the sailor is coming.",
            "venientis": "<i>Venientis</i> is “of the one coming”. <i>Puellam</i> is an object: <b>-ntem</b>.",
            "venientēs": "<i>Venientēs</i> is for several. One girl is coming."
          },
          clues: [
            { say: "Who is coming? The girl, and <i>puellam</i> is the object.", eliminates: "veniēns" },
            { say: "One girl: not the form for several.", eliminates: "venientēs" }
          ],
          why: "A participle takes the case of its noun. <i>Puellam</i> is accusative, so <b>venientem</b>: <i>venient-</i> + <b>-em</b>, like <i>potentem</i>." },
        { id: "c23-pres-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The son of the <u>working</u> farmer is running.”" + GAP_PROMPT,
          words: [n("Fīlius", "nom", "fīlius"), n("agricolae", "gen", "agricola"), T(pc("labōrantis", "gen", "labōrō", "working", "agricolae")), P(v("currit", "currō", "is running"), ".")],
          translation: "The son of the <b>working</b> farmer is running.",
          options: forms(["labōrantis", "labōrāns", "labōrantem", "labōrantēs"]), answer: "labōrantis",
          whyNot: {
            "labōrāns": "<i>Labōrāns</i> would describe <i>fīlius</i>, the subject: then the son is working.",
            "labōrantem": "<i>Labōrantem</i> is the object form. <i>Agricolae</i> is “of the farmer”: genitive.",
            "labōrantēs": "<i>Labōrantēs</i> is for several, subject or object. One farmer is working."
          },
          clues: [
            { say: "The farmer is working, not his son.", eliminates: "labōrāns" },
            { say: "“Of the farmer”: no object form in <b>-em</b>.", eliminates: "labōrantem" }
          ],
          why: "<i>Agricolae</i> is genitive, “of the farmer”, so its participle is too: <b>labōrantis</b>. The <b>a</b> is short before <b>-nt-</b>." },
        { id: "c23-pres-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The leader gives the <u>standing</u> soldier a spear.”" + GAP_PROMPT,
          words: [n("Dux", "nom", "dux"), n("mīlitī", "dat", "mīles"), T(pc("stantī", "dat", "stō", "standing", "mīlitī")), n("hastam", "acc", "hasta"), P(v("dat", "dō", "gives"), ".")],
          translation: "The leader gives the <b>standing</b> soldier a spear.",
          options: forms(["stantī", "stantis", "stantem", "stāns"]), answer: "stantī",
          whyNot: {
            "stantis": "<i>Stantis</i> is “of the one standing”. <i>Mīlitī</i> is the receiver: dative.",
            "stantem": "<i>Stantem</i> is the object form. The soldier is the receiver here: <i>mīlitī</i>, dative.",
            "stāns": "<i>Stāns</i> would describe <i>dux</i>, the subject: then the leader is standing."
          },
          clues: [
            { say: "Who is standing? The soldier, not the leader.", eliminates: "stāns" },
            { say: "<i>Mīlitī</i> ends in <b>-ī</b>: “to the soldier”, not “of”.", eliminates: "stantis" }
          ],
          why: "<i>Mīlitī</i> is dative, so its participle is too: <b>stantī</b>. Noun and participle share one ending here, <b>-ī</b>." },
        { id: "c23-pres-10", type: "choice", shuffle: true, gap: true,
          prompt: "“We hear about the sailor <u>awaiting</u> a gift.”" + GAP_PROMPT,
          words: [DE("Dē"), n("nautā", "abl", "nauta", { tag: "after dē" }), n("dōnum", "acc", "dōnum"), T(pc("exspectante", "abl", "exspectō", "awaiting", "nautā")), P(v("audīmus", "audiō", "we hear"), ".")],
          translation: "We hear about the sailor <b>awaiting</b> a gift.",
          options: forms(["exspectante", "exspectantem", "exspectāns", "exspectantis"]), answer: "exspectante",
          whyNot: {
            "exspectantem": "<i>Exspectantem</i> is the object form. After <i>dē</i> comes the ablative: <i>nautā</i>.",
            "exspectāns": "<i>Exspectāns</i> is a subject form for one, or goes with <i>dōnum</i>. The sailor waits: <i>nautā</i>, ablative.",
            "exspectantis": "<i>Exspectantis</i> is “of the one waiting”. <i>Nautā</i> is ablative, after <i>dē</i>."
          },
          clues: [
            { say: "The sailor is waiting, and he is not the subject.", eliminates: "exspectāns" },
            { say: "<i>Dē</i> takes the ablative: no <b>-em</b>.", eliminates: "exspectantem" }
          ],
          why: "<i>Dē nautā</i> is ablative, so the participle is too: <b>exspectante</b>. With an object of its own, here <i>dōnum</i>, its ablative singular has <b>-e</b>." },
        { id: "c23-pres-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailors, <u>seeing</u> the island, are glad.”" + GAP_PROMPT,
          words: [P(n("Nautae", "nom", "nauta"), ","), n("īnsulam", "acc", "īnsula"), P(T(pc("videntēs", "nom", "videō", "seeing", "Nautae")), ","), P(v("gaudent", "gaudeō", "are glad"), ".")],
          translation: "The sailors, <b>seeing</b> the island, are glad.",
          options: forms(["videntēs", "vidēns", "videntem", "videntium"]), answer: "videntēs",
          whyNot: {
            "vidēns": "<i>Vidēns</i> is for one. The sailors are several: <i>gaudent</i>.",
            "videntem": "<i>Videntem</i> is the object form of one. The sailors are the subject, and several.",
            "videntium": "<i>Videntium</i> is “of those seeing”: the genitive plural."
          },
          clues: [
            { say: "<i>Gaudent</i>: several are glad, and they do the seeing.", eliminates: "vidēns" },
            { say: "The sailors are the subject: no <b>-em</b>.", eliminates: "videntem" }
          ],
          why: "<i>Nautae</i> is nominative plural, so <b>videntēs</b>. <b>-ntēs</b> is also the object form of several: the sentence tells which." },
        { id: "c23-pres-12", type: "choice", shuffle: true, gap: true,
          prompt: "“The father hears his daughters <u>reading</u>.”" + GAP_PROMPT,
          words: [n("Pater", "nom", "pater"), n("fīliās", "acc", "fīlia"), T(pc("legentēs", "acc", "legō", "reading", "fīliās")), P(v("audit", "audiō", "hears"), ".")],
          translation: "The father hears his daughters <b>reading</b>.",
          options: forms(["legentēs", "legentem", "legēns", "legentibus"]), answer: "legentēs",
          whyNot: {
            "legentem": "<i>Legentem</i> is for one. <i>Fīliās</i> is several daughters.",
            "legēns": "<i>Legēns</i> would describe <i>pater</i>, the subject: then the father is reading.",
            "legentibus": "<i>Legentibus</i> is the dative or ablative of several. <i>Fīliās</i> is an object: accusative."
          },
          clues: [
            { say: "The daughters read, and <i>fīliās</i> is the object.", eliminates: "legēns" },
            { say: "Several daughters: not the form for one.", eliminates: "legentem" }
          ],
          why: "<i>Fīliās</i> is accusative plural, so <b>legentēs</b>: the same form as the nominative plural. Here it is an object, beside <i>fīliās</i>." },
        { id: "c23-pres-13", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy sees the animals <u>fleeing</u>.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), n("animālia", "acc", "animal"), T(pc("fugientia", "acc", "fugiō", "fleeing", "animālia")), P(v("videt", "videō", "sees"), ".")],
          translation: "The boy sees the animals <b>fleeing</b>.",
          options: forms(["fugientia", "fugientēs", "fugientem", "fugiēns"]), answer: "fugientia",
          whyNot: {
            "fugientēs": "<i>Fugientēs</i> is for several, masculine or feminine. <i>Animālia</i> is neuter: <b>-ntia</b>.",
            "fugientem": "<i>Fugientem</i> is for one, masculine or feminine. <i>Animālia</i> is neuter and several.",
            "fugiēns": "<i>Fugiēns</i> is for one. With <i>puer</i> it would say that the boy is fleeing."
          },
          clues: [
            { say: "The animals flee, not the boy.", eliminates: "fugiēns" },
            { say: "<i>Animālia</i> is neuter plural: it ends in <b>-ia</b>.", eliminates: "fugientēs" }
          ],
          why: "As a subject or object, a neuter plural ends in <b>-a</b>: <i>animālia</i>, <i>omnia</i>, and <b>fugientia</b>, with <b>-ia</b>. <i>Fugiō</i> keeps its <b>i</b>: <i>fugient-</i>." },
        { id: "c23-pres-14", type: "choice", shuffle: true, gap: true,
          prompt: "“I know the names of the <u>remaining</u> boys.”" + GAP_PROMPT,
          words: [n("Nōmina", "acc", "nōmen"), n("puerōrum", "gen", "puer"), T(pc("manentium", "gen", "(re)maneō", "remaining", "puerōrum")), P(v("sciō", "sciō", "I know"), ".")],
          translation: "I know the names of the <b>remaining</b> boys.",
          options: forms(["manentium", "manentis", "manentēs", "manentibus"]), answer: "manentium",
          whyNot: {
            "manentis": "<i>Manentis</i> is “of the one remaining”. <i>Puerōrum</i> is several boys.",
            "manentēs": "<i>Manentēs</i> is the subject or object form of several. <i>Puerōrum</i> is “of the boys”.",
            "manentibus": "<i>Manentibus</i> is the dative or ablative of several. “Of” is the genitive."
          },
          clues: [
            { say: "<i>Puerōrum</i>: “of” several boys, not of one.", eliminates: "manentis" },
            { say: "“Of the boys” is no subject and no object.", eliminates: "manentēs" }
          ],
          why: "<i>Puerōrum</i> is genitive plural, so <b>manentium</b>. A participle is an i-stem here: <b>-ium</b>, as in <i>omnium</i>." }
      ] },
    /* ============================ FILE 2 ============================ */
    {
      id: "c23-perf", n: 2, title: "Praised: -tus, -a, -um", notebook: "c23-participles-1",
      blurb: "laudātus, “praised”: who received it?",
      briefing: [
        { mood: "wave",
          say: "You know this one already, Detective. The <b>fourth part</b>, <i>laudātum</i>, gives <i>laudātus, -a, -um</i>, “praised”: the perfect passive participle." },
        { mood: "point",
          say: "In chapter 19 it stood with <i>sum</i>: <i>laudātus est</i>. Now it stands alone beside its noun: <i>puer servātus</i>, “the saved boy”." },
        { mood: "think", show: "recap",
          say: "It is <b>passive</b>: its noun did not do the deed, it received it. And it is <b>perfect</b>: the deed was done before." },
        { mood: "point", point: "notebook", chart: "c23-participles-1",
          say: "It goes like <i>magnus, -a, -um</i>. The <b>Notebook</b> has the participles of <i>laudō</i> and <i>moneō</i> side by side." },
        { mood: "search",
          say: "It keeps what a passive verb has: <i>ā patre servātus</i>, “saved by his father”. Who received what?" }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "servātus “saved”: he was saved" },
          { k: "nom", text: "servāta: she; servātum: it" },
          { k: "acc", text: "servātum, servātam: object forms" },
          { k: "abl", text: "ā patre servātus “saved by his father”" }
        ]
      },
      questions: [
        { id: "c23-perf-1", type: "choice", shuffle: true,
          prompt: "Which form is the perfect passive participle of <i>laudō</i>, “praised”?",
          options: forms(["laudātus", "laudāns", "laudātūrus", "laudāvī"]), answer: "laudātus",
          whyNot: {
            "laudāns": "<i>Laudāns</i> has <b>-ns</b>: “praising”, the present active participle (file 1).",
            "laudātūrus": "<i>Laudātūrus</i> is two letters longer: “about to praise” (file 3).",
            "laudāvī": "<i>Laudāvī</i> is the third part: “I praised”, a verb with its person, not a participle."
          },
          clues: [
            { say: "“Praised” is done already: no <b>-ns</b>.", eliminates: "laudāns" },
            { say: "A participle has no person: not “I praised”.", eliminates: "laudāvī" }
          ],
          why: "The fourth part, <i>laudātum</i>, with <b>-us, -a, -um</b>: <b>laudātus</b>, “praised”. In chapter 19 it stood with <i>sum</i>: <i>laudātus est</i>." },
        { id: "c23-perf-2", type: "choice", shuffle: true,
          prompt: "What does <i>monitus</i> say?",
          options: meanings([["ppp", "warned"], ["ppa", "warning"], ["act", "having warned"], ["fap", "about to warn"]]), answer: "ppp",
          whyNot: {
            ppa: "“Warning” is <i>monēns</i>, with <b>-ns</b>. <i>Monitus</i> is made on the fourth part.",
            act: "Latin has no participle for “having warned”. <i>Monitus</i> is passive: its noun was warned.",
            fap: "“About to warn” is <i>monitūrus</i>, two letters longer: <b>-ūr-</b>."
          },
          clues: [
            { say: "No <b>-ns</b> here: not “warning”.", eliminates: "ppa" },
            { say: "The fourth part with <b>-us</b> is passive: the noun gets the deed.", eliminates: "act" }
          ],
          why: "<i>Monitum</i>, the fourth part of <i>moneō</i>, gives <i>monitus, -a, -um</i>: “warned”. It is passive, and the deed is already done." },
        { id: "c23-perf-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>praised</u> girl works well.”" + GAP_PROMPT,
          words: [n("Puella", "nom", "puella"), T(pc("laudāta", "nom", "laudō", "praised", "Puella")), x("bene", "bene", "well"), P(v("labōrat", "labōrō", "works"), ".")],
          translation: "The <b>praised</b> girl works well.",
          options: forms(["laudāta", "laudātus", "laudātum", "laudātae"]), answer: "laudāta",
          whyNot: {
            "laudātus": "<i>Laudātus</i> is masculine: <i>puer laudātus</i>. <i>Puella</i> is feminine: <b>-a</b>.",
            "laudātum": "<i>Laudātum</i> is neuter, or an object form. <i>Puella</i> is feminine and the subject.",
            "laudātae": "<i>Laudātae</i> is for several girls, or “of / to” one. One girl works: <i>labōrat</i>."
          },
          clues: [
            { say: "<i>Puella</i> is feminine: not <b>-us</b>.", eliminates: "laudātus" },
            { say: "One girl works (<i>labōrat</i>).", eliminates: "laudātae" }
          ],
          why: "The participle agrees with its noun like <i>bona</i>: <i>puella <b>laudāta</b></i>, “the praised girl”. She was praised first; now she works well." },
        { id: "c23-perf-4", type: "choice", shuffle: true,
          prompt: "<i>Missum</i> is a subject form here. Which noun can it describe?",
          options: forms(["dōnum", "puer", "puella", "nautae"]), answer: "dōnum",
          whyNot: {
            "puer": "A boy who was sent is <i>puer missus</i>: <b>-us</b> for a masculine noun.",
            "puella": "A girl who was sent is <i>puella missa</i>: <b>-a</b> for a feminine noun.",
            "nautae": "Sailors who were sent are <i>nautae missī</i>: several, and masculine."
          },
          clues: [
            { say: "<b>-um</b> as a subject form is neuter.", eliminates: "puella" },
            { say: "One was sent, not several.", eliminates: "nautae" }
          ],
          why: "The participle goes like <i>magnus, -a, -um</i>: <i>missus</i>, <i>missa</i>, <i>missum</i>. A neuter noun takes <b>-um</b>: <i>dōnum missum</i>, “the gift that was sent”." },
        { id: "c23-perf-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The horse, <u>driven</u> by the boy, runs.”" + GAP_PROMPT,
          words: [P(n("Equus", "nom", "equus"), ","), AB("ā"), n("puerō", "agent", "puer"), P(T(pc("āctus", "nom", "agō", "driven", "Equus")), ","), P(v("currit", "currō", "runs"), ".")],
          translation: "The horse, <b>driven</b> by the boy, runs.",
          options: forms(["āctus", "agēns", "āctūrus", "ācta"]), answer: "āctus",
          whyNot: {
            "agēns": "<i>Agēns</i> is “driving”: active. <i>Ā puerō</i>, “by the boy”, shows that the horse is driven.",
            "āctūrus": "<i>Āctūrus</i> is “about to drive”. The horse does not drive: it is driven.",
            "ācta": "<i>Ācta</i> is feminine. <i>Equus</i> is masculine: <b>-us</b>."
          },
          clues: [
            { say: "<i>Ā puerō</i>: someone else does the driving.", eliminates: "agēns" },
            { say: "<i>Equus</i> is masculine.", eliminates: "ācta" }
          ],
          why: "The fourth part of <i>agō</i> is <i>āctum</i>, so “driven” is <b>āctus</b>, with <b>-us</b> for <i>equus</i>. The stem changes: <i>ag-</i>, but <i>āct-</i>." },
        { id: "c23-perf-6", type: "sentence", shuffle: true,
          prompt: "Who sent whom?",
          words: [P(n("Nauta", "nom", "nauta"), ","), AB("ā"), n("rēge", "agent", "rēx"), P(T(pc("missus", "nom", "mittō", "sent", "Nauta")), ","), P(v("venit", "veniō", "comes"), ".")],
          translation: "The sailor, <b>sent</b> by the king, comes.",
          options: meanings([["pass", "The king sent the sailor."], ["act", "The sailor sent the king."], ["now", "The king is sending the sailor."], ["will", "The sailor will send the king."]]), answer: "pass",
          whyNot: {
            act: "<i>Missus</i> is passive: the sailor was sent. The sender stands after <i>ā</i>: <i>ā rēge</i>.",
            now: "<i>Missus</i> is perfect: the sending was done before the sailor comes.",
            will: "“Will send” looks ahead, and it is active. <i>Missus</i>: already sent, by the king."
          },
          clues: [
            { say: "<i>Ā rēge</i>: “by the king”. The king did it.", eliminates: "act" },
            { say: "The fourth part, <i>missum</i>: a deed already done.", eliminates: "now" }
          ],
          why: "<i>Missus</i>, “sent”, describes <i>nauta</i>: he received the sending. A participle keeps its agent: <i>ā rēge</i>, “by the king”." },
        { id: "c23-perf-7", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [P(n("Rēgīna", "nom", "rēgīna"), ","), T(n("carmine", "means", "carmen")), P(pc("dēlectāta", "nom", "dēlectō", "delighted", "Rēgīna"), ","), P(v("manet", "(re)maneō", "stays"), ".")],
          translation: "The queen, delighted <b>by the song</b>, stays.",
          options: opts(["means", "agent", "manner", "accomp"]), answer: "means",
          whyNot: {
            agent: "An agent is a person and stands after <i>ā / ab</i>: <i>ā poētā</i>. A song is a thing.",
            manner: "Manner tells how a thing is done: <i>magnā cum cūrā</i>. The song is what delights her.",
            accomp: "Accompaniment has <i>cum</i>: <i>cum poētā</i>. No <i>cum</i> stands before <i>carmine</i>."
          },
          clues: [
            { say: "A song is a thing, not a person.", eliminates: "agent" },
            { say: "No <i>cum</i> stands before <i>carmine</i>.", eliminates: "accomp" }
          ],
          why: "A participle keeps the ablatives of a passive verb. <i>Carmine</i>, a thing with no preposition, is the <b>means</b>: delighted “by the song”." },
        { id: "c23-perf-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The gift <u>taken</u> by the girl remains.”" + GAP_PROMPT,
          words: [n("Dōnum", "nom", "dōnum"), AB("ā"), n("puellā", "agent", "puella"), T(pc("captum", "nom", "capiō", "taken", "Dōnum")), P(v("manet", "(re)maneō", "remains"), ".")],
          translation: "The gift <b>taken</b> by the girl remains.",
          options: forms(["captum", "captus", "capta", "captī"]), answer: "captum",
          whyNot: {
            "captus": "<i>Captus</i> is masculine. <i>Dōnum</i> is neuter: <b>-um</b>.",
            "capta": "<i>Capta</i> would go with <i>puella</i> (here <i>puellā</i>, ablative) or with several gifts. One gift: <b>-um</b>.",
            "captī": "<i>Captī</i> is for several, or “of the one taken”. One gift: <b>-um</b>."
          },
          clues: [
            { say: "What was taken? The gift, and <i>dōnum</i> is neuter.", eliminates: "captus" },
            { say: "The girl took it: she was not taken.", eliminates: "capta" }
          ],
          why: "A participle takes the gender of its noun: <i>dōnum <b>captum</b></i>, neuter. <i>Ā puellā</i> tells who took it." },
        { id: "c23-perf-9", type: "choice", shuffle: true, gap: true,
          prompt: "“We praise the song <u>heard</u> today.”" + GAP_PROMPT,
          words: [n("Carmen", "acc", "carmen"), x("hodiē", "hodiē", "today"), T(pc("audītum", "acc", "audiō", "heard", "Carmen")), P(v("laudāmus", "laudō", "we praise"), ".")],
          translation: "We praise the song <b>heard</b> today.",
          options: forms(["audītum", "audītus", "audītam", "audiēns"]), answer: "audītum",
          whyNot: {
            "audītus": "<i>Audītus</i> is masculine. <i>Carmen</i> is neuter: <b>-um</b>.",
            "audītam": "<i>Audītam</i> is the object form of a feminine noun. <i>Carmen</i> is neuter.",
            "audiēns": "<i>Audiēns</i> is “hearing”. A song does not hear: it is heard."
          },
          clues: [
            { say: "A song is heard: it does not hear.", eliminates: "audiēns" },
            { say: "<i>Carmen, carminis</i> is neuter.", eliminates: "audītam" }
          ],
          why: "<i>Carmen</i> is neuter and the object: <b>audītum</b>, from the fourth part of <i>audiō</i>. A neuter’s subject and object forms are the same." },
        { id: "c23-perf-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The king praises the well <u>brought-up</u> boy.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), n("puerum", "acc", "puer"), x("bene", "bene", "well"), T(pc("ēducātum", "acc", "ēducō", "brought up", "puerum")), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The king praises the well <b>brought-up</b> boy.",
          options: forms(["ēducātum", "ēducātus", "ēducātam", "ēducantem"]), answer: "ēducātum",
          whyNot: {
            "ēducātus": "<i>Ēducātus</i> would describe <i>rēx</i>, the subject. The boy was brought up: <i>puerum</i>.",
            "ēducātam": "<i>Ēducātam</i> describes a girl or a woman as object. <i>Puerum</i> is masculine: <b>-um</b>.",
            "ēducantem": "<i>Ēducantem</i> is “bringing up”: active. A boy is brought up by others."
          },
          clues: [
            { say: "The boy was brought up, and <i>puerum</i> is the object.", eliminates: "ēducātus" },
            { say: "<i>Puerum</i> is masculine.", eliminates: "ēducātam" }
          ],
          why: "<i>Puerum</i> is accusative masculine, so <b>ēducātum</b>: <i>ēducō, ēducāre</i> goes like <i>laudō</i>. The participle keeps its adverb, <i>bene</i>." },
        { id: "c23-perf-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailors, <u>called</u> by the leader, come.”" + GAP_PROMPT,
          words: [P(n("Nautae", "nom", "nauta"), ","), AB("ā"), n("duce", "agent", "dux"), P(T(pc("vocātī", "nom", "vocō", "called", "Nautae")), ","), P(v("veniunt", "veniō", "come"), ".")],
          translation: "The sailors, <b>called</b> by the leader, come.",
          options: forms(["vocātī", "vocātae", "vocātus", "vocātōs"]), answer: "vocātī",
          whyNot: {
            "vocātae": "<i>Nautae</i> ends like a feminine noun, but a sailor is masculine: <b>-ī</b>.",
            "vocātus": "<i>Vocātus</i> is for one. Several sailors come: <i>veniunt</i>.",
            "vocātōs": "<i>Vocātōs</i> is the object form. The sailors are the subject here."
          },
          clues: [
            { say: "<i>Veniunt</i>: several come. Not the form for one.", eliminates: "vocātus" },
            { say: "The sailors are the subject: no object form.", eliminates: "vocātōs" }
          ],
          why: "<i>Nauta</i> is masculine though it ends in <b>-a</b>: <i>nautae <b>vocātī</b></i>, as in <i>nautae bonī</i>. The participle shows the gender." },
        { id: "c23-perf-12", type: "choice", shuffle: true,
          prompt: "“Having praised her son, the mother went away.” Which form is “having praised”?",
          options: forms(["laudātus", "laudāns", "laudātūrus"]).concat(meanings([["none", "Latin has no such participle"]])), answer: "none",
          whyNot: {
            "laudātus": "<i>Laudātus</i> is “having BEEN praised”: passive. The mother did the praising.",
            "laudāns": "<i>Laudāns</i> is “praising”, at the same time as the main verb. Here the praising came first.",
            "laudātūrus": "<i>Laudātūrus</i> is “about to praise”: the praising would come later."
          },
          clues: [
            { say: "The mother did the praising: not a passive form.", eliminates: "laudātus" },
            { say: "She praised first, then went: not “while praising”.", eliminates: "laudāns" }
          ],
          why: "A verb like <i>laudō</i> has no perfect ACTIVE participle, and no present PASSIVE one, “being praised”. For “having praised” Latin says it another way." }
      ] },
    /* ============================ FILE 3 ============================ */
    {
      id: "c23-fut", n: 3, title: "About To: -tūrus, -ndus", notebook: "c23-participles-2",
      blurb: "laudātūrus, laudandus: two that look ahead.",
      briefing: [
        { mood: "wave",
          say: "Two participles look ahead, Detective. One is active: <i>laudātūrus</i>, “about to praise”. One is passive: <i>laudandus</i>, “to be praised”." },
        { mood: "point",
          say: "<b>-ūrus</b> stands on the fourth part: <i>datum</i>, <i>datūrus</i>, “about to give”. It is <i>datus</i> with <b>-ūr-</b> inside: the deed is still to come." },
        { mood: "think", show: "recap",
          say: "<b>-ndus</b> stands on the present stem, like <b>-ns</b>: <i>dāns</i>, <i>dandus</i>. But <b>-nt-</b> is active, “giving”, and <b>-nd-</b> is passive, “to be given”." },
        { mood: "point", point: "notebook", chart: "c23-participles-2",
          say: "Both go like <i>magnus, -a, -um</i>. The <b>Notebook</b> has all four participles of <i>agō</i>, <i>audiō</i> and <i>capiō</i>." },
        { mood: "search",
          say: "Even <i>sum</i> has one of them. Let’s see who is about to do what, and what is still to be done." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "datūrus “about to give”: active" },
          { k: "verb", text: "dandus “to be given”: passive" },
          { k: "verb", text: "datum + -ūr-: datūrus, -a, -um" },
          { k: "verb", text: "dāns, dantis, but dandus: -nt-, -nd-" }
        ]
      },
      questions: [
        { id: "c23-fut-1", type: "choice", shuffle: true,
          prompt: "Which form is the future active participle of <i>laudō</i>, “about to praise”?",
          options: forms(["laudātūrus", "laudātus", "laudandus", "laudāns"]), answer: "laudātūrus",
          whyNot: {
            "laudātus": "<i>Laudātus</i> is “praised”: the deed is done. With <b>-ūr-</b> it is still to come.",
            "laudandus": "<i>Laudandus</i> looks ahead too, but it is passive: “to be praised”.",
            "laudāns": "<i>Laudāns</i> is “praising”: going on now, not about to begin."
          },
          clues: [
            { say: "“About to”: the deed is not done yet.", eliminates: "laudātus" },
            { say: "The one about to praise does it: active.", eliminates: "laudandus" }
          ],
          why: "The fourth part <i>laudātum</i> without <b>-um</b>, plus <b>-ūrus</b>: <b>laudātūrus</b>, “about to praise”. It is active: its noun will do the deed." },
        { id: "c23-fut-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The mother, <u>about to warn</u> her son, comes.”" + GAP_PROMPT,
          words: [P(n("Māter", "nom", "māter"), ","), n("fīlium", "acc", "fīlius"), P(T(pc("monitūra", "nom", "moneō", "about to warn", "Māter")), ","), P(v("venit", "veniō", "comes"), ".")],
          translation: "The mother, <b>about to warn</b> her son, comes.",
          options: forms(["monitūra", "monitūrus", "monita", "monēns"]), answer: "monitūra",
          whyNot: {
            "monitūrus": "<i>Monitūrus</i> is masculine. <i>Māter</i> is feminine: <b>-ūra</b>.",
            "monita": "<i>Monita</i> is “warned”: then the mother would get the warning. She gives it.",
            "monēns": "<i>Monēns</i> is “warning”, already going on. She is only about to warn him."
          },
          clues: [
            { say: "<i>Māter</i> is feminine: not <b>-us</b>.", eliminates: "monitūrus" },
            { say: "The mother gives the warning: not “warned”.", eliminates: "monita" }
          ],
          why: "<i>Monitum</i> gives <i>monitūrus, -a, -um</i>. <i>Māter</i> is feminine, so <b>monitūra</b>; <i>fīlium</i> is the participle’s own object." },
        { id: "c23-fut-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The leader, <u>about to lead</u> the soldiers, waits.”" + GAP_PROMPT,
          words: [P(n("Dux", "nom", "dux"), ","), n("mīlitēs", "acc", "mīles"), P(T(pc("āctūrus", "nom", "agō", "about to lead", "Dux")), ","), P(v("exspectat", "exspectō", "waits"), ".")],
          translation: "The leader, <b>about to lead</b> the soldiers, waits.",
          options: forms(["āctūrus", "āctus", "agēns", "agendus"]), answer: "āctūrus",
          whyNot: {
            "āctus": "<i>Āctus</i> is “led”: passive, and done. The leader will do the leading.",
            "agēns": "<i>Agēns</i> is “leading”, at the same time. He is waiting: the leading is still to come.",
            "agendus": "<i>Agendus</i> is “to be led”: passive. The leader is not led: he leads."
          },
          clues: [
            { say: "He waits: the leading has not begun.", eliminates: "agēns" },
            { say: "The leader leads the soldiers: he is not led.", eliminates: "āctus" }
          ],
          why: "<i>Āctum</i>, the fourth part of <i>agō</i>, gives <b>āctūrus</b>, “about to lead”. Like every active participle it keeps its object: <i>mīlitēs</i>." },
        { id: "c23-fut-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailors, <u>about to hear</u> the leader, stay.”" + GAP_PROMPT,
          words: [P(n("Nautae", "nom", "nauta"), ","), n("ducem", "acc", "dux"), P(T(pc("audītūrī", "nom", "audiō", "about to hear", "Nautae")), ","), P(v("manent", "(re)maneō", "stay"), ".")],
          translation: "The sailors, <b>about to hear</b> the leader, stay.",
          options: forms(["audītūrī", "audītūrus", "audītī", "audītūrōs"]), answer: "audītūrī",
          whyNot: {
            "audītūrus": "<i>Audītūrus</i> is for one. Several sailors stay: <i>manent</i>.",
            "audītī": "<i>Audītī</i> is “heard”: the sailors would be heard. They are about to hear the leader.",
            "audītūrōs": "<i>Audītūrōs</i> is the object form. The sailors are the subject: <b>-ī</b>."
          },
          clues: [
            { say: "<i>Manent</i>: several stay. Not the form for one.", eliminates: "audītūrus" },
            { say: "The sailors are the subject: no object form.", eliminates: "audītūrōs" }
          ],
          why: "<i>Nautae</i> is nominative plural and masculine, so <b>audītūrī</b>. The future active participle goes like <i>magnus</i>: <b>-ūrus, -ūra, -ūrum</b>." },
        { id: "c23-fut-5", type: "choice", shuffle: true,
          prompt: "Which form is the future active participle of <i>capiō</i>, “about to take”?",
          options: forms(["captūrus", "captus", "capiēns", "capiendus"]), answer: "captūrus",
          whyNot: {
            "captus": "<i>Captus</i> is “taken”: the perfect passive participle.",
            "capiēns": "<i>Capiēns</i> is “taking”: the present active participle, with <b>-ns</b>.",
            "capiendus": "<i>Capiendus</i> has <b>-nd-</b>: “to be taken”, passive."
          },
          clues: [
            { say: "It is made on the fourth part, <i>captum</i>: no <b>-ns</b>.", eliminates: "capiēns" },
            { say: "“About to take” is active. <b>-ndus</b> is passive.", eliminates: "capiendus" }
          ],
          why: "<i>Captum</i> gives <b>captūrus</b>: the fourth part’s stem <i>capt-</i> + <b>-ūrus</b>. No <i>i</i> here: the <i>i</i> of <i>capiō</i> belongs to the present stem." },
        { id: "c23-fut-6", type: "choice", shuffle: true,
          prompt: "What does <i>missūrus</i> say?",
          options: meanings([["fap", "about to send"], ["ppp", "sent"], ["ppa", "sending"], ["fpp", "to be sent"]]), answer: "fap",
          whyNot: {
            ppp: "“Sent” is <i>missus</i>. <i>Missūrus</i> has two letters more, <b>-ūr-</b>: not yet done.",
            ppa: "“Sending” is <i>mittēns</i>, on the present stem, with <b>-ns</b>.",
            fpp: "“To be sent” is <i>mittendus</i>: passive, with <b>-nd-</b>."
          },
          clues: [
            { say: "<b>-ūr-</b> looks ahead: the deed is not done.", eliminates: "ppp" },
            { say: "<b>-ūrus</b> is active: its noun will do the deed.", eliminates: "fpp" }
          ],
          why: "<i>Missus</i>, “sent”; <i>missūrus</i>, “about to send”. Two letters, <b>-ūr-</b>, turn a finished passive deed into an active one that is still to come." },
        { id: "c23-fut-7", type: "choice", shuffle: true,
          prompt: "<i>Sum</i> has one participle only. Which form is it?",
          options: forms(["futūrus", "erit", "fuerat", "esse"]), answer: "futūrus",
          whyNot: {
            "erit": "<i>Erit</i> is “he / she / it will be”: a verb with its person, not a participle.",
            "fuerat": "<i>Fuerat</i> is “he / she / it had been”: a verb with its person.",
            "esse": "<i>Esse</i> is “to be”: the infinitive. A participle is declined like an adjective."
          },
          clues: [
            { say: "A participle has case endings: <i>esse</i> has none.", eliminates: "esse" },
            { say: "It looks ahead, but it has no person.", eliminates: "erit" }
          ],
          why: "The fourth part of <i>sum</i> is <i>futūrum</i>: <b>futūrus, -a, -um</b>, “about to be”. English “future” comes from it. <i>Sum</i> has no other participle." },
        { id: "c23-fut-8", type: "choice", shuffle: true,
          prompt: "Which form is the future passive participle of <i>laudō</i>, “to be praised”?",
          options: forms(["laudandus", "laudantis", "laudātus", "laudātūrus"]), answer: "laudandus",
          whyNot: {
            "laudantis": "<i>Laudantis</i> has <b>-nt-</b>: “of the one praising”, active. One letter apart: <b>-nd-</b>.",
            "laudātus": "<i>Laudātus</i> is “praised”: passive, but already done.",
            "laudātūrus": "<i>Laudātūrus</i> looks ahead, but it is active: “about to praise”."
          },
          clues: [
            { say: "<b>t</b> or <b>d</b>? “To be praised” is not “praising”.", eliminates: "laudantis" },
            { say: "The praising is still to come: not “praised”.", eliminates: "laudātus" }
          ],
          why: "The present stem of <i>laudō</i>, its vowel short here, + <b>-ndus</b>: <b>laudandus</b>, “to be praised”. In a participle <b>-nt-</b> is active, <b>-nd-</b> passive." },
        { id: "c23-fut-9", type: "choice", shuffle: true,
          prompt: "<i>Monēns</i> is “warning”. Which form is “to be warned”?",
          options: forms(["monendus", "monentem", "monitus", "monitūrus"]), answer: "monendus",
          whyNot: {
            "monentem": "<i>Monentem</i> is <i>monēns</i> as an object: still “warning”, with <b>-nt-</b>.",
            "monitus": "<i>Monitus</i> is “warned”: the warning has been given already.",
            "monitūrus": "<i>Monitūrus</i> is “about to warn”: active. “To be warned” is passive."
          },
          clues: [
            { say: "“To be warned”: the warning is still to come.", eliminates: "monitus" },
            { say: "In a participle <b>-nt-</b> is always active: “warning”.", eliminates: "monentem" }
          ],
          why: "Same stem, another ending: <i>monēns, monentis</i>, “warning”; <b>monendus, -a, -um</b>, “to be warned”. The <i>e</i> is short before <b>-nd-</b>." },
        { id: "c23-fut-10", type: "choice", shuffle: true,
          prompt: "English borrowed a Latin participle for “things to be done”. Which one?",
          options: forms(["agenda", "ācta", "agentia", "āctūra"]), answer: "agenda",
          whyNot: {
            "ācta": "<i>Ācta</i> is “things done”: perfect passive. English “acts” comes from it.",
            "agentia": "<i>Agentia</i> is “doing”: active, with <b>-nt-</b>. English “agent” comes from <i>agēns</i>.",
            "āctūra": "<i>Āctūra</i> is “about to do”: active, with <b>-ūr-</b>."
          },
          clues: [
            { say: "“To be done” is passive. An <b>-nt-</b> participle is active.", eliminates: "agentia" },
            { say: "Still to be done: not “done” already.", eliminates: "ācta" }
          ],
          why: "<b>Agenda</b> is the neuter plural of <i>agendus</i>, “to be done”: the present stem of <i>agō</i> + <b>-nd-</b>. An agenda lists what is to be done." },
        { id: "c23-fut-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The poet writes a song <u>to be heard</u>.”" + GAP_PROMPT,
          words: [n("Poēta", "nom", "poēta"), n("carmen", "acc", "carmen"), T(pc("audiendum", "acc", "audiō", "to be heard", "carmen")), P(v("scrībit", "scrībō", "writes"), ".")],
          translation: "The poet writes a song <b>to be heard</b>.",
          options: forms(["audiendum", "audītum", "audītūrum", "audientem"]), answer: "audiendum",
          whyNot: {
            "audītum": "<i>Audītum</i> is “heard”: already heard. He is still writing it.",
            "audītūrum": "<i>Audītūrum</i> is “about to hear”: active. A song does not hear.",
            "audientem": "<i>Audientem</i> is “hearing”, and not neuter. A song does not hear."
          },
          clues: [
            { say: "He is still writing: nobody has heard it yet.", eliminates: "audītum" },
            { say: "A song is heard: it does not hear.", eliminates: "audītūrum" }
          ],
          why: "<i>Carmen</i> is neuter and the object, so <b>audiendum</b>: “to be heard”, passive and still to come. <i>Audiō</i> keeps its <b>i</b> before <b>-endum</b>." },
        { id: "c23-fut-12", type: "choice", shuffle: true,
          prompt: "Which form is the future passive participle of <i>capiō</i>, “to be taken”?",
          options: forms(["capiendus", "capiēns", "captus", "captūrus"]), answer: "capiendus",
          whyNot: {
            "capiēns": "<i>Capiēns</i> is “taking”: active, with <b>-ns</b>.",
            "captus": "<i>Captus</i> is “taken”: passive, but already done.",
            "captūrus": "<i>Captūrus</i> is “about to take”: it looks ahead, but it is active."
          },
          clues: [
            { say: "“To be taken” is still to come: not “taken”.", eliminates: "captus" },
            { say: "It keeps the <b>i</b> of the present stem.", eliminates: "captūrus" }
          ],
          why: "The present stem with its <i>i</i>, + <b>-endus</b>: <b>capiendus</b>, “to be taken”. <b>-ns</b> and <b>-ndus</b> share one stem; <b>-tus</b> and <b>-tūrus</b> share another." },
        { id: "c23-fut-13", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher gives the boy a book <u>to be read</u>.”" + GAP_PROMPT,
          words: [n("Magister", "nom", "magister"), n("puerō", "dat", "puer"), n("librum", "acc", "liber"), T(pc("legendum", "acc", "legō", "to be read", "librum")), P(v("dat", "dō", "gives"), ".")],
          translation: "The teacher gives the boy a book <b>to be read</b>.",
          options: forms(["legendum", "lēctum", "lēctūrum", "legentem"]), answer: "legendum",
          whyNot: {
            "lēctum": "<i>Lēctum</i> is “read”: already read. The boy still has to read it.",
            "lēctūrum": "<i>Lēctūrum</i> is “about to read”: active. A book does not read.",
            "legentem": "<i>Legentem</i> is “reading”: active, with <b>-nt-</b>. The book is to BE read."
          },
          clues: [
            { say: "The book is read by the boy: passive.", eliminates: "legentem" },
            { say: "The reading is still to come.", eliminates: "lēctum" }
          ],
          why: "<i>Librum</i> is accusative masculine, so <b>legendum</b>: “to be read”. The <b>-ndus</b> participle is passive and looks ahead." },
        { id: "c23-fut-14", type: "choice", shuffle: true,
          prompt: "The name Amanda is a Latin participle of <i>amō</i>. What does it say?",
          options: meanings([["fpp", "to be loved"], ["ppa", "loving"], ["ppp", "loved"], ["fap", "about to love"]]), answer: "fpp",
          whyNot: {
            ppa: "“Loving” is <i>amāns</i>, with <b>-ns</b> and <b>-nt-</b>. Amanda has <b>-nd-</b>.",
            ppp: "“Loved” is <i>amāta</i>, on the fourth part. Amanda has <b>-nd-</b>.",
            fap: "“About to love” is <i>amātūra</i>, with <b>-ūr-</b>. Amanda has <b>-nd-</b>: passive."
          },
          clues: [
            { say: "A participle with <b>-nd-</b> is passive: she does not do the loving.", eliminates: "ppa" },
            { say: "Its <b>-nd-</b> looks ahead: not done already.", eliminates: "ppp" }
          ],
          why: "Amanda is the feminine of <i>amandus</i>: “to be loved”, a girl worthy of love. The present stem of <i>amō</i> + <b>-nd-</b> + <b>-a</b>." }
      ] },
    /* ============================ FILE 4 ============================ */
    {
      id: "c23-four", n: 4, title: "Four Participles, Two Stems", notebook: "c23-participles-2",
      blurb: "One verb, four participles.",
      briefing: [
        { mood: "wave",
          say: "Now all four side by side, Detective. A verb that takes an object has <b>four participles</b>: two active, two passive." },
        { mood: "point",
          say: "Two stems make them. The present stem: <i>vocāns</i>, <i>vocandus</i>. The fourth part: <i>vocātus</i>, <i>vocātūrus</i>. Each stem makes one active, one passive." },
        { mood: "think", show: "recap",
          say: "Three marks tell them apart: <b>-nt-</b> (or <b>-ns</b>) is present active, <b>-ūr-</b> future active, <b>-nd-</b> future passive. No mark: perfect passive." },
        { mood: "point", point: "notebook", chart: "c23-participles-2",
          say: "In the <b>Notebook</b>: <i>agō</i>, <i>audiō</i> and <i>capiō</i> with all four. Read down a column and say the four out loud." },
        { mood: "search",
          say: "A verb like <i>laudō</i> has no “being praised” and no “having praised”: only these four. Name each one you meet." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "vocāns “calling”: present active" },
          { k: "verb", text: "vocātus “called”: perfect passive" },
          { k: "verb", text: "vocātūrus “about to call”: future active" },
          { k: "verb", text: "vocandus “to be called”: future passive" }
        ]
      },
      questions: [
        { id: "c23-four-1", type: "choice", shuffle: true,
          prompt: "What is <i>laudātūra</i>?",
          options: ptc(), answer: "fap",
          whyNot: {
            ppa: "A present active participle has <b>-ns</b> or <b>-nt-</b>: <i>laudāns, laudantem</i>.",
            ppp: "The perfect passive participle is <i>laudāta</i>: no <b>-ūr-</b>.",
            fpp: "A future passive participle has <b>-nd-</b>: <i>laudanda</i>."
          },
          clues: [
            { say: "No <b>-nd-</b> in this word.", eliminates: "fpp" },
            { say: "No <b>-ns</b> and no <b>-nt-</b>.", eliminates: "ppa" }
          ],
          why: "<b>-ūr-</b> marks the future active participle: <i>laudātūra</i>, “about to praise”, said of a woman or a girl, or of several neuter things." },
        { id: "c23-four-2", type: "choice", shuffle: true,
          prompt: "What is <i>monendōs</i>?",
          options: ptc(), answer: "fpp",
          whyNot: {
            ppa: "A present active participle has <b>-nt-</b>: <i>monentēs</i>, “warning”.",
            ppp: "The perfect passive participle is on the fourth part: <i>monitōs</i>, “warned”.",
            fap: "A future active participle has <b>-ūr-</b>: <i>monitūrōs</i>, “about to warn”."
          },
          clues: [
            { say: "<b>d</b>, not <b>t</b>: this is not <b>-nt-</b>.", eliminates: "ppa" },
            { say: "No <b>-ūr-</b> in this word.", eliminates: "fap" }
          ],
          why: "<b>-nd-</b> marks the future passive participle: <i>monendōs</i>, “to be warned”, the object form of several men or boys." },
        { id: "c23-four-3", type: "choice", shuffle: true,
          prompt: "Which two participles of <i>agō</i> are made on the fourth part, <i>āctum</i>?",
          options: forms(["āctus, āctūrus", "agēns, agendus", "agēns, āctus", "āctūrus, agendus"]), answer: "āctus, āctūrus",
          whyNot: {
            "agēns, agendus": "<i>Agēns</i> and <i>agendus</i> both show <i>ag-</i>: the present stem.",
            "agēns, āctus": "<i>Āctus</i> is right, but <i>agēns</i> shows <i>ag-</i>, the present stem.",
            "āctūrus, agendus": "<i>Āctūrus</i> is right, but <i>agendus</i> shows <i>ag-</i>, the present stem."
          },
          clues: [
            { say: "<i>Āctum</i> has <b>ct</b>: <i>agēns</i> and <i>agendus</i> have none.", eliminates: "agēns, agendus" },
            { say: "<b>-nd-</b> stands on the present stem.", eliminates: "āctūrus, agendus" }
          ],
          why: "The fourth part makes the perfect passive and the future active: <b>āctus</b>, <b>āctūrus</b>. The present stem makes the other two: <i>agēns</i>, <i>agendus</i>." },
        { id: "c23-four-4", type: "choice", shuffle: true,
          prompt: "<i>mittō, mittere, mīsī, missum</i>: which two participles are made on the present stem?",
          options: forms(["mittēns, mittendus", "missus, missūrus", "mittēns, missus", "mittendus, missūrus"]), answer: "mittēns, mittendus",
          whyNot: {
            "missus, missūrus": "<i>Missus</i> and <i>missūrus</i> show <i>miss-</i>: the fourth part, <i>missum</i>.",
            "mittēns, missus": "<i>Mittēns</i> is right, but <i>missus</i> is made on the fourth part, <i>missum</i>.",
            "mittendus, missūrus": "<i>Mittendus</i> is right, but <i>missūrus</i> is made on the fourth part, <i>missum</i>."
          },
          clues: [
            { say: "The present stem is <i>mitt-</i>, from <i>mittere</i>.", eliminates: "missus, missūrus" },
            { say: "<b>-ūr-</b> always stands on the fourth part.", eliminates: "mittendus, missūrus" }
          ],
          why: "The second part, <i>mittere</i>, gives the present stem: <b>mittēns</b>, “sending”, and <b>mittendus</b>, “to be sent”. <i>Missus</i> and <i>missūrus</i> come from <i>missum</i>." },
        { id: "c23-four-5", type: "choice", shuffle: true,
          prompt: "What is <i>āctī</i>?",
          options: ptc(), answer: "ppp",
          whyNot: {
            ppa: "The present active participle of <i>agō</i> is <i>agēns, agentis</i>: present stem, <b>-nt-</b>.",
            fap: "The future active participle has <b>-ūr-</b>: <i>āctūrī</i>.",
            fpp: "The future passive participle is on the present stem: <i>agendī</i>, with <b>-nd-</b>."
          },
          clues: [
            { say: "<i>Āct-</i> is the fourth part’s stem, not the present stem.", eliminates: "ppa" },
            { say: "No <b>-ūr-</b> in this word.", eliminates: "fap" }
          ],
          why: "The fourth part with no mark added is the perfect passive participle: <i>āctī</i>, “driven” or “done”, of several, or “of the one driven”." },
        { id: "c23-four-6", type: "choice", shuffle: true,
          prompt: "<i>videō, vidēre, vīdī, vīsum</i>: which form is its perfect passive participle, “seen”?",
          options: forms(["vīsus", "vidēns", "vīsūrus", "videndus"]), answer: "vīsus",
          whyNot: {
            "vidēns": "<i>Vidēns</i> is “seeing”: the present active participle, on the present stem.",
            "vīsūrus": "<i>Vīsūrus</i> is “about to see”: the future active, with <b>-ūr-</b>.",
            "videndus": "<i>Videndus</i> is “to be seen”: the future passive, with <b>-nd-</b>."
          },
          clues: [
            { say: "“Seen” is done: it comes from the fourth part, <i>vīsum</i>.", eliminates: "vidēns" },
            { say: "No <b>-ūr-</b>: nothing is still to come.", eliminates: "vīsūrus" }
          ],
          why: "Not every fourth part ends in <b>-tum</b>: <i>vīsum</i>, <i>missum</i>, <i>cursum</i>. So “seen” is <b>vīsus</b>, and “about to see” has <b>-ūr-</b> after the same <i>vīs-</i>." },
        { id: "c23-four-7", type: "choice", shuffle: true,
          prompt: "Which two participles of <i>videō</i> are active?",
          options: forms(["vidēns, vīsūrus", "vīsus, videndus", "vidēns, vīsus", "vīsūrus, videndus"]), answer: "vidēns, vīsūrus",
          whyNot: {
            "vīsus, videndus": "Those are the two passive ones: “seen” and “to be seen”.",
            "vidēns, vīsus": "<i>Vidēns</i> is active, but <i>vīsus</i> is passive: “seen”.",
            "vīsūrus, videndus": "<i>Vīsūrus</i> is active, but <i>videndus</i> is passive: “to be seen”."
          },
          clues: [
            { say: "<b>-ndus</b> is passive: “to be seen”.", eliminates: "vīsūrus, videndus" },
            { say: "The fourth part alone is passive: “seen”.", eliminates: "vidēns, vīsus" }
          ],
          why: "Each stem makes one active and one passive participle. Active: <b>vidēns</b>, “seeing”, and <b>vīsūrus</b>, “about to see”. Passive: <i>vīsus</i>, <i>videndus</i>." },
        { id: "c23-four-8", type: "choice", shuffle: true,
          prompt: "<b>-ūr-</b> or <b>-ōr-</b>? Which form of <i>dūcō</i> says “about to lead”?",
          options: forms(["ductūrum", "ductōrum", "ductum", "dūcentem"]), answer: "ductūrum",
          whyNot: {
            "ductōrum": "<i>Ductōrum</i> ends in <b>-ōrum</b>, the genitive plural: “of those led”. The mark is <b>-ūr-</b>.",
            "ductum": "<i>Ductum</i> is “led”, or the fourth part itself: no mark, so not future.",
            "dūcentem": "<i>Dūcentem</i> has <b>-nt-</b>: “leading”, going on at the same time."
          },
          clues: [
            { say: "<b>-ōrum</b> is an ending you know: “of” several.", eliminates: "ductōrum" },
            { say: "“About to”: still to come, so not <b>-nt-</b>.", eliminates: "dūcentem" }
          ],
          why: "The future active participle has a long <b>ū</b>: <b>ductūrum</b>, the object form of <i>ductūrus</i>. <i>Ductōrum</i>, with <b>ō</b>, is <i>ductus</i> in the genitive plural." },
        { id: "c23-four-9", type: "choice", shuffle: true,
          prompt: "What is <i>audientem</i>?",
          options: ptc(), answer: "ppa",
          whyNot: {
            ppp: "The perfect passive participle is on the fourth part: <i>audītum</i>, “heard”.",
            fap: "A future active participle has <b>-ūr-</b>: <i>audītūrum</i>.",
            fpp: "A future passive participle has <b>-nd-</b>: <i>audiendum</i>. Here stands <b>-nt-</b>."
          },
          clues: [
            { say: "<b>t</b>, not <b>d</b>: this is not <b>-nd-</b>.", eliminates: "fpp" },
            { say: "No <b>-ūr-</b> in this word.", eliminates: "fap" }
          ],
          why: "<b>-nt-</b> marks the present active participle: <i>audiēns, audientis</i>. <i>Audientem</i> is “hearing”, the object form for one, masculine or feminine." },
        { id: "c23-four-10", type: "choice", shuffle: true,
          prompt: "“Letters <u>to be written</u>”: which form of <i>scrībō</i> goes with <i>litterās</i>?",
          options: forms(["scrībendās", "scrībentēs", "scrīptās", "scrīptūrās"]), answer: "scrībendās",
          whyNot: {
            "scrībentēs": "<i>Scrībentēs</i> has <b>-nt-</b>: “writing”, active. Letters do not write.",
            "scrīptās": "<i>Scrīptās</i> is “written”: already done. These are still to be written.",
            "scrīptūrās": "<i>Scrīptūrās</i> is “about to write”: active. Letters do not write."
          },
          clues: [
            { say: "Letters are written: passive. An <b>-nt-</b> participle is active.", eliminates: "scrībentēs" },
            { say: "They are not written yet.", eliminates: "scrīptās" }
          ],
          why: "<i>Litterās</i> is feminine plural and an object, so <b>scrībendās</b>: present stem, <b>-nd-</b>, then <b>-ās</b>. Passive, and still to come." },
        { id: "c23-four-11", type: "choice", shuffle: true,
          prompt: "What is <i>captam</i>?",
          options: ptc(), answer: "ppp",
          whyNot: {
            ppa: "The present active participle is on the present stem: <i>capientem</i>, with <b>-nt-</b>.",
            fap: "A future active participle has <b>-ūr-</b>: <i>captūram</i>.",
            fpp: "A future passive participle has <b>-nd-</b>: <i>capiendam</i>."
          },
          clues: [
            { say: "No <b>-nt-</b> and no <b>-nd-</b>.", eliminates: "fpp" },
            { say: "No <b>-ūr-</b> in this word.", eliminates: "fap" }
          ],
          why: "<i>Capt-</i>, from the fourth part, with no mark added: the perfect passive participle. <i>Captam</i> is “taken”, the object form of a feminine noun." },
        { id: "c23-four-12", type: "choice", shuffle: true,
          prompt: "“About to send”, said of several women as the subject: which form of <i>mittō</i>?",
          options: forms(["missūrae", "missae", "mittentēs", "mittendae"]), answer: "missūrae",
          whyNot: {
            "missae": "<i>Missae</i> is “sent”: passive, and done. No <b>-ūr-</b>.",
            "mittentēs": "<i>Mittentēs</i> is “sending”: going on at the same time, with <b>-nt-</b>.",
            "mittendae": "<i>Mittendae</i> is “to be sent”: passive, with <b>-nd-</b>."
          },
          clues: [
            { say: "The women will send: active, not “sent”.", eliminates: "missae" },
            { say: "Still to come: not <b>-nt-</b>, which is going on.", eliminates: "mittentēs" }
          ],
          why: "<i>Missum</i> without <b>-um</b>, + <b>-ūr-</b> + <b>-ae</b>: <b>missūrae</b>, “about to send”. It goes like <i>magnae</i>: nominative plural feminine." },
        { id: "c23-four-13", type: "choice", shuffle: true,
          prompt: "Which of these is NOT made on the present stem of <i>scrībō</i>?",
          options: forms(["scrīptūrus", "scrībēns", "scrībendus", "scrībēbat"]), answer: "scrīptūrus",
          whyNot: {
            "scrībēns": "<i>Scrībēns</i>, “writing”, shows <i>scrīb-</i>: the present stem.",
            "scrībendus": "<i>Scrībendus</i>, “to be written”, shows <i>scrīb-</i>: the present stem.",
            "scrībēbat": "<i>Scrībēbat</i>, “was writing”, is the imperfect: made on the present stem too."
          },
          clues: [
            { say: "<b>-ns</b> stands on the present stem.", eliminates: "scrībēns" },
            { say: "The imperfect, <b>-ēbat</b>, is on the present stem.", eliminates: "scrībēbat" }
          ],
          why: "<b>Scrīptūrus</b>, “about to write”, shows <i>scrīpt-</i>: the fourth part, <i>scrīptum</i>. The present stem makes the present, imperfect and future, <b>-ns</b> and <b>-ndus</b>." },
        { id: "c23-four-14", type: "choice", shuffle: true,
          prompt: "A verb like <i>laudō</i> has four participles. Which of these does it NOT have?",
          options: meanings([["prpass", "Present passive: “being praised”"], ["ppa", "Present active: “praising”"], ["ppp", "Perfect passive: “praised”"], ["fap", "Future active: “about to praise”"]]), answer: "prpass",
          whyNot: {
            ppa: "Latin has it: <i>laudāns</i>, “praising”, with <b>-ns</b>.",
            ppp: "Latin has it: <i>laudātus</i>, “praised”, from the fourth part.",
            fap: "Latin has it: <i>laudātūrus</i>, “about to praise”, with <b>-ūr-</b>."
          },
          clues: [
            { say: "<b>-ns</b> is the present ACTIVE participle.", eliminates: "ppa" },
            { say: "The fourth part gives a PASSIVE participle.", eliminates: "ppp" }
          ],
          why: "In a verb like <i>laudō</i> the present participle is only active and the perfect one only passive: no “being praised”, no “having praised”." }
      ] },
    /* ============================ FILE 5 ============================ */
    {
      id: "c23-agree", n: 5, title: "Whose Deed? Agreement", notebook: "c23-laudans",
      blurb: "The ending points to its noun.",
      briefing: [
        { mood: "wave",
          say: "Whose deed is it, Detective? A participle has the <b>gender, number and case</b> of its noun. Its ending points to that noun: doer or receiver." },
        { mood: "point",
          say: "<i>Puella puerum vocāns videt</i>: the girl is calling. <i>Puella puerum vocantem videt</i>: the boy is calling. One ending changes the story." },
        { mood: "think", show: "recap",
          say: "So do not take the nearest noun. Ask the participle three things: which case? how many? which gender? Then find the noun that fits." },
        { mood: "point", point: "notebook", chart: "c23-laudans",
          say: "<b>-ntēs</b> is a subject form and an object form, and so is a neuter <b>-ns</b>. The chart is in your <b>Notebook</b>. The sentence decides." },
        { mood: "search",
          say: "A participle can even stand alone, as a noun: <i>vocantēs</i>, “those who are calling”. Let’s match each participle to its noun." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "puer vocāns videt: he calls and sees" },
          { k: "acc", text: "puerum vocantem videt: sees him calling" },
          { k: "nom", text: "puerī vocantēs vident: they call" },
          { k: "acc", text: "puerōs vocantēs videt: sees them calling" }
        ]
      },
      questions: [
        { id: "c23-agree-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>running</u> girl sees the boy.”" + GAP_PROMPT,
          words: [n("Puella", "nom", "puella"), n("puerum", "acc", "puer"), T(pc("currēns", "nom", "currō", "running", "Puella")), P(v("videt", "videō", "sees"), ".")],
          translation: "The <b>running</b> girl sees the boy.",
          options: forms(["currēns", "currentem", "currentēs", "currentis"]), answer: "currēns",
          whyNot: {
            "currentem": "<i>Currentem</i> is an object form: then the boy would be running, not the girl.",
            "currentēs": "<i>Currentēs</i> is for several. One girl is running.",
            "currentis": "<i>Currentis</i> is “of the one running”. The girl is the subject: nominative."
          },
          clues: [
            { say: "The girl runs, and <i>puella</i> is the subject.", eliminates: "currentem" },
            { say: "One girl: not the form for several.", eliminates: "currentēs" }
          ],
          why: "<b>Currēns</b> stands beside <i>puerum</i>, but it is nominative, so it describes <i>puella</i>. The ending decides, not the place in the sentence." },
        { id: "c23-agree-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy sees the <u>running</u> girl.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), n("puellam", "acc", "puella"), T(pc("currentem", "acc", "currō", "running", "puellam")), P(v("videt", "videō", "sees"), ".")],
          translation: "The boy sees the <b>running</b> girl.",
          options: forms(["currentem", "currēns", "currentēs", "currente"]), answer: "currentem",
          whyNot: {
            "currēns": "<i>Currēns</i> is nominative: then the boy would be running, not the girl.",
            "currentēs": "<i>Currentēs</i> is for several. One girl is running.",
            "currente": "<i>Currente</i> is the ablative. <i>Puellam</i> is the object: accusative."
          },
          clues: [
            { say: "The girl runs, and <i>puellam</i> is the object.", eliminates: "currēns" },
            { say: "No noun here is ablative, so the participle is not.", eliminates: "currente" }
          ],
          why: "The girl is running, and <i>puellam</i> is accusative, so <b>currentem</b>. With <i>currēns</i> the boy would run: one ending, another story." },
        { id: "c23-agree-3", type: "choice", shuffle: true,
          prompt: "Which word does the highlighted <i>veniēns</i> describe?",
          words: [n("Dux", "nom", "dux"), n("fīliō", "dat", "fīlius"), n("rēgis", "gen", "rēx"), T(pc("veniēns", "nom", "veniō", "coming", "Dux")), n("librum", "acc", "liber"), P(v("dat", "dō", "gives"), ".")],
          translation: "<b>Coming</b>, the leader gives the king’s son a book.",
          options: forms(["Dux", "fīliō", "rēgis", "librum"]), answer: "Dux",
          whyNot: {
            "fīliō": "<i>Fīliō</i> is dative. Beside it the participle would be <i>venientī</i>.",
            "rēgis": "<i>Rēgis</i> stands next to it, but it is genitive: beside it, <i>venientis</i>.",
            "librum": "<i>Librum</i> is the object. Beside it the participle would be <i>venientem</i>."
          },
          clues: [
            { say: "The nearest word is not always the noun.", eliminates: "rēgis" },
            { say: "A book is an object here, and it does not come.", eliminates: "librum" }
          ],
          why: "<i>Veniēns</i> is nominative singular. The one nominative noun is <b>Dux</b>: the leader is coming, though two words stand between." },
        { id: "c23-agree-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The poet, <u>sent</u> to the city, comes.”" + GAP_PROMPT,
          words: [P(n("Poēta", "nom", "poēta"), ","), AD(), n("urbem", "acc", "urbs", { tag: "after ad" }), P(T(pc("missus", "nom", "mittō", "sent", "Poēta")), ","), P(v("venit", "veniō", "comes"), ".")],
          translation: "The poet, <b>sent</b> to the city, comes.",
          options: forms(["missus", "missa", "missam", "missum"]), answer: "missus",
          whyNot: {
            "missa": "<i>Poēta</i> ends in <b>-a</b>, but a poet is masculine: <i>poēta missus</i>, like <i>poēta bonus</i>.",
            "missam": "<i>Missam</i> would describe <i>urbem</i>: a city that was sent. The poet was sent.",
            "missum": "<i>Missum</i> is neuter, or an object form. <i>Poēta</i> is masculine and the subject."
          },
          clues: [
            { say: "Who was sent? The poet, the subject.", eliminates: "missam" },
            { say: "A poet is masculine, whatever his ending.", eliminates: "missa" }
          ],
          why: "Agree, don’t rhyme: <i>poēta</i> is masculine, so <b>missus</b>. <i>Nauta</i> and <i>agricola</i> behave the same way." },
        { id: "c23-agree-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy reads books <u>written</u> by the poet.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), n("librōs", "acc", "liber"), AB("ā"), n("poētā", "agent", "poēta"), T(pc("scrīptōs", "acc", "scrībō", "written", "librōs")), P(v("legit", "legō", "reads"), ".")],
          translation: "The boy reads books <b>written</b> by the poet.",
          options: forms(["scrīptōs", "scrīptus", "scrīptī", "scrīptum"]), answer: "scrīptōs",
          whyNot: {
            "scrīptus": "<i>Scrīptus</i> would describe <i>puer</i>. Books are written, not boys.",
            "scrīptī": "<i>Scrīptī</i> is a subject form of several. <i>Librōs</i> is the object: <b>-ōs</b>.",
            "scrīptum": "<i>Scrīptum</i> is for one. <i>Librōs</i>: several books."
          },
          clues: [
            { say: "What was written? The books: <i>librōs</i>, an object.", eliminates: "scrīptus" },
            { say: "Several books: not the form for one.", eliminates: "scrīptum" }
          ],
          why: "<i>Librōs</i> is accusative plural masculine, so <b>scrīptōs</b>. The participle keeps its agent: <i>ā poētā</i>, “by the poet”." },
        { id: "c23-agree-6", type: "choice", shuffle: true,
          prompt: "Which word does the highlighted <i>labōrantī</i> describe?",
          words: [n("Rēx", "nom", "rēx"), n("fīliō", "dat", "fīlius"), n("virī", "gen", "vir"), T(pc("labōrantī", "dat", "labōrō", "working", "fīliō")), n("dōnum", "acc", "dōnum"), P(v("dat", "dō", "gives"), ".")],
          translation: "The king gives the man’s <b>working</b> son a gift.",
          options: forms(["fīliō", "Rēx", "virī", "dōnum"]), answer: "fīliō",
          whyNot: {
            "Rēx": "<i>Rēx</i> is the subject. Beside it the participle would be <i>labōrāns</i>.",
            "virī": "<i>Virī</i> stands next to it, but it is “of the man”: beside it, <i>labōrantis</i>.",
            "dōnum": "<i>Dōnum</i> is the object, and neuter. Beside it the participle would be <i>labōrāns</i>."
          },
          clues: [
            { say: "<b>-ī</b> here is a “to / for” ending: not a subject.", eliminates: "Rēx" },
            { say: "The nearest word is not always the noun.", eliminates: "virī" }
          ],
          why: "<i>Labōrantī</i> is dative singular. The one dative noun is <b>fīliō</b>: the son is working, and the gift is for him." },
        { id: "c23-agree-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The boys, <u>hearing</u> the teacher, stay.”" + GAP_PROMPT,
          words: [P(n("Puerī", "nom", "puer"), ","), n("magistrum", "acc", "magister"), P(T(pc("audientēs", "nom", "audiō", "hearing", "Puerī")), ","), P(v("manent", "(re)maneō", "stay"), ".")],
          translation: "The boys, <b>hearing</b> the teacher, stay.",
          options: forms(["audientēs", "audientem", "audiēns", "audītī"]), answer: "audientēs",
          whyNot: {
            "audientem": "<i>Audientem</i> would describe <i>magistrum</i>: then the teacher is hearing.",
            "audiēns": "<i>Audiēns</i> is for one. Several boys stay: <i>manent</i>.",
            "audītī": "<i>Audītī</i> is “heard”: passive. It could not take the object <i>magistrum</i>."
          },
          clues: [
            { say: "The boys do the hearing, and they are the subject.", eliminates: "audientem" },
            { say: "<i>Manent</i>: several stay.", eliminates: "audiēns" }
          ],
          why: "<i>Puerī</i> is nominative plural, so <b>audientēs</b>, and <i>magistrum</i> is its object. Here <b>-ntēs</b> is a subject form." },
        { id: "c23-agree-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The king praises soldiers <u>guarding</u> the citadel.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), n("mīlitēs", "acc", "mīles"), n("arcem", "acc", "arx"), T(pc("servantēs", "acc", "servō", "guarding", "mīlitēs")), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The king praises soldiers <b>guarding</b> the citadel.",
          options: forms(["servantēs", "servāns", "servantem", "servātōs"]), answer: "servantēs",
          whyNot: {
            "servāns": "<i>Servāns</i> would describe <i>rēx</i>: then the king is guarding the citadel.",
            "servantem": "<i>Servantem</i> is for one. <i>Mīlitēs</i>: several soldiers.",
            "servātōs": "<i>Servātōs</i> is “guarded”: passive. The soldiers do the guarding, and <i>arcem</i> is its object."
          },
          clues: [
            { say: "The soldiers guard, and <i>mīlitēs</i> is the object.", eliminates: "servāns" },
            { say: "Several soldiers: not the form for one.", eliminates: "servantem" }
          ],
          why: "<i>Mīlitēs</i> is accusative plural, so <b>servantēs</b>. Here <b>-ntēs</b> is an object form: the same letters as the subject form, another job." },
        { id: "c23-agree-9", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Māter", "nom", "māter"), n("fīliōs", "acc", "fīlius"), T(pc("venientēs", "acc", "veniō", "coming", "fīliōs")), P(v("videt", "videō", "sees"), ".")],
          translation: "The mother sees her sons <b>coming</b>.",
          options: meanings([["acc", "Accusative plural"], ["nom", "Nominative plural"], ["gen", "Genitive singular"], ["abl", "Ablative plural"]]), answer: "acc",
          whyNot: {
            nom: "<b>-ntēs</b> can be nominative, but the subject here is one: <i>māter</i>, with <i>videt</i>.",
            gen: "The genitive singular is <i>venientis</i>, with a short <b>-is</b>.",
            abl: "The ablative plural is <i>venientibus</i>."
          },
          clues: [
            { say: "<i>Videt</i>: one subject. <b>-ntēs</b> is for several.", eliminates: "nom" },
            { say: "<b>-ēs</b>, not <b>-is</b>.", eliminates: "gen" }
          ],
          why: "<i>Venientēs</i> agrees with <i>fīliōs</i>, the object: accusative plural. <b>-ntēs</b> is nominative or accusative; the subject, <i>māter</i>, is only one." },
        { id: "c23-agree-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The boys see the animal <u>fleeing</u>.”" + GAP_PROMPT,
          words: [n("Puerī", "nom", "puer"), n("animal", "acc", "animal"), T(pc("fugiēns", "acc", "fugiō", "fleeing", "animal")), P(v("vident", "videō", "see"), ".")],
          translation: "The boys see the animal <b>fleeing</b>.",
          options: forms(["fugiēns", "fugientem", "fugientēs", "fugientia"]), answer: "fugiēns",
          whyNot: {
            "fugientem": "<i>Fugientem</i> is a masculine or feminine object form. <i>Animal</i> is neuter.",
            "fugientēs": "<i>Fugientēs</i> would describe <i>puerī</i>: then the boys are fleeing.",
            "fugientia": "<i>Fugientia</i> is neuter, but plural. One animal is fleeing."
          },
          clues: [
            { say: "<i>Animal</i> is neuter: its object form is its subject form.", eliminates: "fugientem" },
            { say: "The animal flees, not the boys.", eliminates: "fugientēs" }
          ],
          why: "A neuter object looks like a neuter subject: <i>animal</i>, and <b>fugiēns</b> too. Only masculine and feminine objects take <b>-ntem</b>." },
        { id: "c23-agree-11", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [P(n("Dux", "nom", "dux"), ","), n("hastam", "acc", "hasta"), P(T(pc("tenēns", "nom", "teneō", "holding", "Dux")), ","), P(v("stat", "stō", "stands"), ".")],
          translation: "The leader, <b>holding</b> a spear, stands.",
          options: meanings([["nom", "Nominative singular"], ["acc", "Accusative singular"], ["gen", "Genitive singular"], ["abl", "Ablative singular"]]), answer: "nom",
          whyNot: {
            acc: "<b>-ns</b> is an object form only beside a neuter noun. <i>Hastam</i> is feminine: beside it, <i>tenentem</i>.",
            gen: "The genitive is <i>tenentis</i>: “of the one holding”.",
            abl: "The ablative is <i>tenente</i>. <i>Dux</i> is the subject: nominative."
          },
          clues: [
            { say: "The leader holds the spear: the spear holds nothing.", eliminates: "acc" },
            { say: "No <b>-is</b> here.", eliminates: "gen" }
          ],
          why: "<i>Tenēns</i> describes <i>dux</i>, the subject: nominative singular. <i>Hastam</i> is the participle’s own object, not its noun." },
        { id: "c23-agree-12", type: "choice", shuffle: true,
          prompt: "Which word does the highlighted <i>āmissum</i> describe?",
          words: [n("Vir", "nom", "vir"), n("ducī", "dat", "dux"), n("equum", "acc", "equus"), n("rēgis", "gen", "rēx"), T(pc("āmissum", "acc", "āmittō", "lost", "equum")), P(v("dat", "dō", "gives"), ".")],
          translation: "A man gives the leader the king’s <b>lost</b> horse.",
          options: forms(["equum", "Vir", "ducī", "rēgis"]), answer: "equum",
          whyNot: {
            "Vir": "<i>Vir</i> is the subject. Beside it the participle would be <i>āmissus</i>.",
            "ducī": "<i>Ducī</i> is dative. Beside it the participle would be <i>āmissō</i>.",
            "rēgis": "<i>Rēgis</i> stands next to it, but it is genitive: beside it, <i>āmissī</i>."
          },
          clues: [
            { say: "<b>-um</b> is an object form here: not the subject.", eliminates: "Vir" },
            { say: "The nearest word is not always the noun.", eliminates: "rēgis" }
          ],
          why: "<i>Āmissum</i> is accusative singular masculine. The one such noun is <b>equum</b>: the horse was lost. The king only owns it." },
        { id: "c23-agree-13", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Puer", "nom", "puer"), CUM(), n("amīcīs", "accomp", "amīcus"), T(pc("labōrantibus", "abl", "labōrō", "working", "amīcīs")), P(v("manet", "(re)maneō", "stays"), ".")],
          translation: "The boy stays with his <b>working</b> friends.",
          options: meanings([["abl", "Ablative plural"], ["dat", "Dative plural"], ["gen", "Genitive plural"], ["acc", "Accusative plural"]]), answer: "abl",
          whyNot: {
            dat: "<b>-ntibus</b> can be dative, but <i>cum</i> stands in front: it takes the ablative.",
            gen: "The genitive plural is <i>labōrantium</i>: “of those working”.",
            acc: "The accusative plural is <i>labōrantēs</i>."
          },
          clues: [
            { say: "<i>Cum</i> takes the ablative.", eliminates: "dat" },
            { say: "<b>-ibus</b>, not <b>-ium</b>.", eliminates: "gen" }
          ],
          why: "<i>Labōrantibus</i> agrees with <i>amīcīs</i>, after <i>cum</i>: ablative plural. <b>-ntibus</b> is dative or ablative; the preposition tells which." },
        { id: "c23-agree-14", type: "sentence", shuffle: true,
          prompt: "No noun stands beside <i>legentēs</i>. What does it say here?",
          words: [n("Rēx", "nom", "rēx"), T(pn("legentēs", "acc", "legō", "those reading")), x("semper", "semper", "always"), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The king always praises <b>those who are reading</b>.",
          options: meanings([["noun", "those who are reading"], ["pass", "those who are read"], ["about", "those about to read"], ["they", "they are reading"]]), answer: "noun",
          whyNot: {
            pass: "In a participle <b>-nt-</b> is active: they read. “Read” by someone would be <i>lēctōs</i>.",
            about: "“About to read” has <b>-ūr-</b>: <i>lēctūrōs</i>.",
            they: "The verb here is <i>laudat</i>. <i>Legentēs</i> has no person: it is a participle, an object."
          },
          clues: [
            { say: "In a participle <b>-nt-</b> is always active.", eliminates: "pass" },
            { say: "<i>Laudat</i> is the verb. A participle has no person.", eliminates: "they" }
          ],
          why: "Like any adjective, a participle can stand alone as a noun: <i>bonī</i>, “good men”; <i>legentēs</i>, “those who are reading”. Here it is the object of <i>laudat</i>." }
      ] },
    /* ============================ FILE 6 ============================ */
    {
      id: "c23-time", n: 6, title: "Before, During, After", notebook: "c23-participles-1",
      blurb: "-ns at the same time, -tus before, -ūrus after.",
      briefing: [
        { mood: "wave",
          say: "A participle’s time is not “now” or “then”, Detective. It is measured by the <b>main verb</b>: the same time, before it, or after it." },
        { mood: "point",
          say: "The <b>present</b> participle: the same time. <i>Vocāns venit</i>, “she comes calling”. <i>Vocāns veniēbat</i>, “she was coming, calling”." },
        { mood: "think", show: "recap",
          say: "The <b>perfect</b>: before. <i>Vocāta venit</i>: first she was called, then she comes. The <b>future</b>: after. <i>Vocātūra venit</i>: she comes, about to call." },
        { mood: "point", point: "notebook", chart: "c23-participles-1",
          say: "The <b>Notebook</b> has the participles with their English. Read each one against the main verb, never alone." },
        { mood: "search",
          say: "So find the main verb first: it has the person ending. Then ask the participle: same time, before, or after?" }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "vocāns: the same time as the main verb" },
          { k: "verb", text: "vocātus: before the main verb" },
          { k: "verb", text: "vocātūrus: after the main verb" },
          { k: "verb", text: "the main verb has the person ending" }
        ]
      },
      questions: [
        { id: "c23-time-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy, <u>seeing</u> his father, runs.”" + GAP_PROMPT,
          words: [P(n("Puer", "nom", "puer"), ","), n("patrem", "acc", "pater"), P(T(pc("vidēns", "nom", "videō", "seeing", "Puer")), ","), P(v("currit", "currō", "runs"), ".")],
          translation: "The boy, <b>seeing</b> his father, runs.",
          options: forms(["vidēns", "vīsus", "vīsūrus", "videndus"]), answer: "vidēns",
          whyNot: {
            "vīsus": "<i>Vīsus</i> is “seen”: passive and earlier. Then the boy is seen, and <i>patrem</i> has no job.",
            "vīsūrus": "<i>Vīsūrus</i> is “about to see”: later than the running.",
            "videndus": "<i>Videndus</i> is “to be seen”: passive, and still to come."
          },
          clues: [
            { say: "He sees while he runs: no <b>-ūr-</b>.", eliminates: "vīsūrus" },
            { say: "The boy does the seeing: active.", eliminates: "vīsus" }
          ],
          why: "He sees and runs at the same time, and he does the seeing: the present active participle, <b>vidēns</b>. Its object is <i>patrem</i>." },
        { id: "c23-time-2", type: "sentence", shuffle: true, prompt: TIME_PROMPT,
          words: [P(n("Vir", "nom", "vir"), ","), IN(), n("agrō", "where", "ager"), P(T(pc("stāns", "nom", "stō", "standing", "Vir")), ","), n("puerum", "acc", "puer"), P(v("vocat", "vocō", "calls"), ".")],
          translation: "The man, <b>standing</b> in the field, calls a boy.",
          options: times(), answer: "same",
          whyNot: {
            before: "Earlier is the perfect participle, with <b>-tus</b>. This one ends in <b>-ns</b>.",
            after: "Later would show <b>-ūr-</b>: “about to stand”.",
            none: "Every participle names a time. It is measured by the main verb: here <i>vocat</i>."
          },
          clues: [
            { say: "No <b>-ūr-</b>: nothing is still to come.", eliminates: "after" },
            { say: "A participle always names a time.", eliminates: "none" }
          ],
          why: "<b>-ns</b> is the present participle: he is standing there while he calls. Same time as the main verb, <i>vocat</i>." },
        { id: "c23-time-3", type: "choice", shuffle: true, gap: true,
          prompt: "“I read a book <u>given</u> by my father.”" + GAP_PROMPT,
          words: [n("Librum", "acc", "liber"), AB("ā"), n("patre", "agent", "pater"), T(pc("datum", "acc", "dō", "given", "Librum")), P(v("legō", "legō", "I read"), ".")],
          translation: "I read a book <b>given</b> by my father.",
          options: forms(["datum", "dantem", "datūrum", "dandum"]), answer: "datum",
          whyNot: {
            "dantem": "<i>Dantem</i> is “giving”: active. A book gives nothing.",
            "datūrum": "<i>Datūrum</i> is “about to give”: active. A book gives nothing.",
            "dandum": "<i>Dandum</i> is “to be given”: not given yet. Then I could not read it."
          },
          clues: [
            { say: "The book is given by someone: passive.", eliminates: "dantem" },
            { say: "I read it now, so the giving is done.", eliminates: "dandum" }
          ],
          why: "First my father gave it, then I read it: earlier than the main verb, and passive. That is the perfect participle, <b>datum</b>, an object form like <i>librum</i>." },
        { id: "c23-time-4", type: "sentence", shuffle: true, prompt: TIME_PROMPT,
          words: [P(n("Puella", "nom", "puella"), ","), AB("ā"), n("mātre", "agent", "māter"), P(T(pc("vocāta", "nom", "vocō", "called", "Puella")), ","), P(v("vēnit", "veniō", "came"), ".")],
          translation: "The girl, <b>called</b> by her mother, came.",
          options: times(), answer: "before",
          whyNot: {
            same: "The same time is the present participle, and that one is active: <i>vocāns</i>, “calling”.",
            after: "Later has <b>-ūr-</b>: <i>vocātūra</i>, “about to call”.",
            none: "Every participle names a time. It is measured by the main verb: here <i>vēnit</i>."
          },
          clues: [
            { say: "No <b>-ūr-</b>: nothing is still to come.", eliminates: "after" },
            { say: "No <b>-ns</b>: not the same time.", eliminates: "same" }
          ],
          why: "<i>Vocāta</i> is the perfect participle: first her mother called her, then she came. <i>Vēnit</i> is past, and the calling is earlier still." },
        { id: "c23-time-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The poet, <u>about to read</u> a poem, stands.”" + GAP_PROMPT,
          words: [P(n("Poēta", "nom", "poēta"), ","), n("carmen", "acc", "carmen"), P(T(pc("lēctūrus", "nom", "legō", "about to read", "Poēta")), ","), P(v("stat", "stō", "stands"), ".")],
          translation: "The poet, <b>about to read</b> a poem, stands.",
          options: forms(["lēctūrus", "legēns", "lēctus", "legendus"]), answer: "lēctūrus",
          whyNot: {
            "legēns": "<i>Legēns</i> is “reading”: at the same time. He has not begun yet.",
            "lēctus": "<i>Lēctus</i> is “read”: passive. The poet reads; nobody reads him.",
            "legendus": "<i>Legendus</i> is “to be read”: passive. The poet does the reading."
          },
          clues: [
            { say: "He has not begun: not the same time.", eliminates: "legēns" },
            { say: "The poet reads: active. <b>-ndus</b> is passive.", eliminates: "legendus" }
          ],
          why: "The reading is still to come, and the poet does it: the future active participle, <b>lēctūrus</b>, from <i>lēctum</i> with <b>-ūr-</b>." },
        { id: "c23-time-6", type: "sentence", shuffle: true, prompt: TIME_PROMPT,
          words: [P(n("Rēx", "nom", "rēx"), ","), n("puerōs", "acc", "puer"), P(T(pc("monitūrus", "nom", "moneō", "about to warn", "Rēx")), ","), P(v("veniet", "veniō", "will come"), ".")],
          translation: "The king, <b>about to warn</b> the boys, will come.",
          options: times(), answer: "after",
          whyNot: {
            same: "The same time is the present participle: <i>monēns</i>, “warning”.",
            before: "Earlier is the perfect participle: <i>monitus</i>, “warned”. Here <b>-ūr-</b> is added.",
            none: "Every participle names a time. It is measured by the main verb: here <i>veniet</i>."
          },
          clues: [
            { say: "No <b>-ns</b>: not the same time.", eliminates: "same" },
            { say: "A participle always names a time.", eliminates: "none" }
          ],
          why: "<b>-ūr-</b> marks the future participle: first he will come, then he warns. <i>Veniet</i> is future, and the warning is later still." },
        { id: "c23-time-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The mother, <u>calling</u> her son, was standing.”" + GAP_PROMPT,
          words: [P(n("Māter", "nom", "māter"), ","), n("fīlium", "acc", "fīlius"), P(T(pc("vocāns", "nom", "vocō", "calling", "Māter")), ","), P(v("stābat", "stō", "was standing"), ".")],
          translation: "The mother, <b>calling</b> her son, was standing.",
          options: forms(["vocāns", "vocāta", "vocātūra", "vocanda"]), answer: "vocāns",
          whyNot: {
            "vocāta": "<i>Vocāta</i> is “called”: then someone called her, before she stood.",
            "vocātūra": "<i>Vocātūra</i> is “about to call”: later than her standing.",
            "vocanda": "<i>Vocanda</i> is “to be called”: passive. The mother does the calling."
          },
          clues: [
            { say: "She calls: active. <i>Fīlium</i> is its object.", eliminates: "vocāta" },
            { say: "She calls while she stands.", eliminates: "vocātūra" }
          ],
          why: "<i>Stābat</i> is past, yet the participle stays present: <b>vocāns</b>. “Present” means the same time as the main verb, not “now”." },
        { id: "c23-time-8", type: "choice", shuffle: true, gap: true,
          prompt: "“Soldiers <u>praised</u> by the leader will be glad.”" + GAP_PROMPT,
          words: [n("Mīlitēs", "nom", "mīles"), AB("ā"), n("duce", "agent", "dux"), T(pc("laudātī", "nom", "laudō", "praised", "Mīlitēs")), P(v("gaudēbunt", "gaudeō", "will be glad"), ".")],
          translation: "Soldiers <b>praised</b> by the leader will be glad.",
          options: forms(["laudātī", "laudantēs", "laudātūrī", "laudandī"]), answer: "laudātī",
          whyNot: {
            "laudantēs": "<i>Laudantēs</i> is “praising”: active. Then the soldiers praise, and <i>ā duce</i> has no job.",
            "laudātūrī": "<i>Laudātūrī</i> is “about to praise”: active. The soldiers get the praise.",
            "laudandī": "<i>Laudandī</i> is “to be praised”: still to come. The praise comes first here."
          },
          clues: [
            { say: "<i>Ā duce</i>, “by the leader”: passive.", eliminates: "laudantēs" },
            { say: "First the praise, then the gladness.", eliminates: "laudandī" }
          ],
          why: "<i>Gaudēbunt</i> is future, yet the participle is perfect: <b>laudātī</b>. The praise comes before the gladness, whenever that is." },
        { id: "c23-time-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The queen, <u>about to hear</u> a song, was coming.”" + GAP_PROMPT,
          words: [P(n("Rēgīna", "nom", "rēgīna"), ","), n("carmen", "acc", "carmen"), P(T(pc("audītūra", "nom", "audiō", "about to hear", "Rēgīna")), ","), P(v("veniēbat", "veniō", "was coming"), ".")],
          translation: "The queen, <b>about to hear</b> a song, was coming.",
          options: forms(["audītūra", "audiēns", "audīta", "audienda"]), answer: "audītūra",
          whyNot: {
            "audiēns": "<i>Audiēns</i> is “hearing”: at the same time as her coming. She has not heard it yet.",
            "audīta": "<i>Audīta</i> is “heard”: passive. Then the queen was heard, and <i>carmen</i> has no job.",
            "audienda": "<i>Audienda</i> is “to be heard”: passive. The queen does the hearing."
          },
          clues: [
            { say: "The queen hears: active. <i>Carmen</i> is its object.", eliminates: "audīta" },
            { say: "She has not heard it yet: not the same time.", eliminates: "audiēns" }
          ],
          why: "<i>Veniēbat</i> is past, and the hearing came after it: the future participle, <b>audītūra</b>. “Future” means later than the main verb." },
        { id: "c23-time-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy, called by his father, <u>comes</u>.”" + GAP_PROMPT,
          words: [P(n("Puer", "nom", "puer"), ","), AB("ā"), n("patre", "agent", "pater"), P(pc("vocātus", "nom", "vocō", "called", "Puer"), ","), P(T(v("venit", "veniō", "comes")), ".")],
          translation: "The boy, called by his father, <b>comes</b>.",
          options: forms(["venit", "veniēns", "ventūrus", "venīre"]), answer: "venit",
          whyNot: {
            "veniēns": "<i>Veniēns</i> is a participle: “coming”. Then no word says that he comes.",
            "ventūrus": "<i>Ventūrus</i> is a participle: “about to come”. A sentence needs a verb with a person.",
            "venīre": "<i>Venīre</i> is “to come”: the infinitive has no person ending."
          },
          clues: [
            { say: "A sentence needs a verb with a person ending.", eliminates: "veniēns" },
            { say: "“To come” has no person.", eliminates: "venīre" }
          ],
          why: "A participle only describes: <i>vocātus</i> tells about the boy. The main verb has the person ending: <b>venit</b>, “he comes”." },
        { id: "c23-time-11", type: "choice", shuffle: true,
          prompt: "<i>Veniō</i> takes no object, so it has two participles only. Which says “about to come”?",
          options: forms(["ventūrus", "veniēns", "veniet", "vēnit"]), answer: "ventūrus",
          whyNot: {
            "veniēns": "<i>Veniēns</i> is the other one: “coming”, at the same time as the main verb.",
            "veniet": "<i>Veniet</i> is the future tense, “he / she / it will come”: a verb with a person, not a participle.",
            "vēnit": "<i>Vēnit</i> is the perfect tense, “he / she / it came”: a verb with a person, not a participle."
          },
          clues: [
            { say: "A participle has no person ending: no <b>-t</b>.", eliminates: "veniet" },
            { say: "<b>-ns</b> is the same time, not “about to”.", eliminates: "veniēns" }
          ],
          why: "The fourth part, <i>ventum</i>, with <b>-ūr-</b>: <b>ventūrus</b>, “about to come”. Verbs that take no object keep both active participles." },
        { id: "c23-time-12", type: "sentence", shuffle: true,
          prompt: "What is the highlighted <i>librum</i> doing in this sentence?",
          words: [P(n("Puella", "nom", "puella"), ","), T(n("librum", "acc", "liber")), P(pc("legēns", "nom", "legō", "reading", "Puella"), ","), P(v("manet", "(re)maneō", "stays"), ".")],
          translation: "The girl, reading <b>a book</b>, stays.",
          options: meanings([["optc", "Object of the participle"], ["overb", "Object of the main verb"], ["subj", "Subject of the main verb"], ["desc", "It describes the girl"]]), answer: "optc",
          whyNot: {
            overb: "<i>Manet</i>, “stays”, takes no object: nobody “stays a book”.",
            subj: "The subject is <i>puella</i>, nominative. <i>Librum</i> is accusative.",
            desc: "<i>Legēns</i> describes the girl. <i>Librum</i> is a noun, and it is accusative."
          },
          clues: [
            { say: "<b>-um</b> here is an object form.", eliminates: "subj" },
            { say: "“Stays” takes no object.", eliminates: "overb" }
          ],
          why: "A participle is still a verb: it keeps its object. She is reading what? <i>Librum</i>. The phrase <i>librum legēns</i> stands between the commas." }
      ] },
    /* ============================ FILE 7 ============================ */
    {
      id: "c23-clause", n: 7, title: "Phrases Into Clauses",
      blurb: "When, since, although.",
      briefing: [
        { mood: "wave",
          say: "English likes a clause where Latin has a participle, Detective. <i>Puella, patrem vidēns, gaudet</i>: “<b>When she sees</b> her father, the girl is glad.”" },
        { mood: "point",
          say: "The clause can begin with <b>when</b>, <b>since</b>, <b>although</b> or <b>who</b>: the sense chooses. <i>Tamen</i>, “nevertheless”, points to <b>although</b>." },
        { mood: "think", show: "recap",
          say: "Its time comes from the main verb. Beside <i>gaudēbat</i>, a past verb, <i>vidēns</i> is “when she <b>saw</b>”, and <i>vīsa</i> is “when she <b>had been</b> seen”." },
        { mood: "search",
          say: "Three checks: who does it? Is it active or passive? Is it the same time, before, or after? Pick the clause that keeps all three." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "vidēns gaudet: when she sees" },
          { k: "verb", text: "vidēns gaudēbat: when she saw" },
          { k: "verb", text: "vīsa gaudēbat: when she had been seen" },
          { k: "verb", text: "vīsūra: since she is, or was, about to see" },
          { k: "verb", text: "tamen in the sentence: although" }
        ]
      },
      questions: [
        { id: "c23-clause-1", type: "sentence", shuffle: true, prompt: CLAUSE("patrem vidēns"),
          words: [P(n("Puella", "nom", "puella"), ","), n("patrem", "acc", "pater"), P(T(pc("vidēns", "nom", "videō", "seeing", "Puella")), ","), P(v("gaudēbat", "gaudeō", "was glad"), ".")],
          translation: "<b>When she saw her father</b>, the girl was glad.",
          options: meanings([["saw", "when she saw her father"], ["sees", "when she sees her father"], ["had", "when she had seen her father"], ["who", "when her father saw her"]]), answer: "saw",
          whyNot: {
            sees: "The main verb, <i>gaudēbat</i>, is past. A present participle shares its time: “saw”.",
            had: "“Had seen” is earlier than the gladness. <b>-ns</b> says the same time.",
            who: "<i>Vidēns</i> is nominative, like <i>puella</i>: she does the seeing. <i>Patrem</i> is its object."
          },
          clues: [
            { say: "<i>Gaudēbat</i> is past, so the seeing is past too.", eliminates: "sees" },
            { say: "<i>Patrem</i> is an object: he is the one seen.", eliminates: "who" }
          ],
          why: "A present participle shares the time of its main verb. <i>Gaudēbat</i> is past, so English says “when she <b>saw</b>”." },
        { id: "c23-clause-2", type: "sentence", shuffle: true, prompt: CLAUSE("carmen scrībēns"),
          words: [P(n("Poēta", "nom", "poēta"), ","), n("carmen", "acc", "carmen"), P(T(pc("scrībēns", "nom", "scrībō", "writing", "Poēta")), ","), P(v("gaudet", "gaudeō", "is glad"), ".")],
          translation: "<b>When he writes a song</b>, the poet is glad.",
          options: meanings([["now", "when he writes a song"], ["past", "when he was writing a song"], ["about", "when he is about to write a song"], ["pass", "when the song is written"]]), answer: "now",
          whyNot: {
            past: "The main verb, <i>gaudet</i>, is present. A present participle shares its time: “writes”.",
            about: "“About to write” would be <i>scrīptūrus</i>, with <b>-ūr-</b>.",
            pass: "<i>Scrībēns</i> is active and nominative: the poet writes. <i>Carmen</i> is its object."
          },
          clues: [
            { say: "<i>Gaudet</i> is present, so the writing is too.", eliminates: "past" },
            { say: "No <b>-ūr-</b>: nothing is still to come.", eliminates: "about" }
          ],
          why: "The same participle, another main verb: beside the present <i>gaudet</i>, <i>scrībēns</i> is “when he <b>writes</b>”." },
        { id: "c23-clause-3", type: "sentence", shuffle: true, prompt: CLAUSE("currentem"),
          words: [n("Māter", "nom", "māter"), n("fīlium", "acc", "fīlius"), T(pc("currentem", "acc", "currō", "running", "fīlium")), P(v("vīdit", "videō", "saw"), ".")],
          translation: "The mother saw her son <b>as he was running</b>.",
          options: meanings([["he", "as he was running"], ["now", "as he is running"], ["she", "as she was running"], ["bef", "after he had run"]]), answer: "he",
          whyNot: {
            now: "The main verb, <i>vīdit</i>, is past. The running shares its time: “was running”.",
            she: "<i>Currentem</i> is accusative, like <i>fīlium</i>. For the mother it would be <i>currēns</i>.",
            bef: "<b>-nt-</b> is the same time. Latin has no participle for “having run”."
          },
          clues: [
            { say: "<b>-ntem</b> is an object form, like <i>fīlium</i>.", eliminates: "she" },
            { say: "<i>Vīdit</i> is past, so the running is past too.", eliminates: "now" }
          ],
          why: "Two checks: <i>currentem</i> agrees with <i>fīlium</i>, so he runs; and it shares the time of <i>vīdit</i>, so “he <b>was</b> running”." },
        { id: "c23-clause-4", type: "sentence", shuffle: true, prompt: CLAUSE("vocātī"),
          words: [n("Puerī", "nom", "puer"), T(pc("vocātī", "nom", "vocō", "called", "Puerī")), x("tum", "tum", "then"), P(v("vēnērunt", "veniō", "came"), ".")],
          translation: "<b>When they had been called</b>, the boys then came.",
          options: meanings([["had", "when they had been called"], ["act", "when they had called"], ["same", "when they were calling"], ["will", "when they will be called"]]), answer: "had",
          whyNot: {
            act: "<i>Vocātī</i> is passive: someone called them. They did not call.",
            same: "“Calling” would be <i>vocantēs</i>, with <b>-nt-</b>.",
            will: "“Will be called” looks forward. A perfect participle is earlier than its verb."
          },
          clues: [
            { say: "No <b>-nt-</b>: they are not calling.", eliminates: "same" },
            { say: "The perfect participle of <i>vocō</i> is passive.", eliminates: "act" }
          ],
          why: "A perfect participle is earlier than its main verb. <i>Vēnērunt</i> is past, so English steps back once more: “when they <b>had been</b> called”." },
        { id: "c23-clause-5", type: "sentence", shuffle: true, prompt: CLAUSE("servātus"),
          words: [n("Vir", "nom", "vir"), T(pc("servātus", "nom", "servō", "saved", "Vir")), x("nunc", "nunc", "now"), P(v("valet", "valeō", "is well"), ".")],
          translation: "<b>Since he has been saved</b>, the man is now well.",
          options: meanings([["has", "since he has been saved"], ["act", "since he is saving"], ["about", "since he is about to save"], ["will", "since he will be saved"]]), answer: "has",
          whyNot: {
            act: "“Saving” would be <i>servāns</i>: active, with <b>-ns</b>. <i>Servātus</i> is passive.",
            about: "“About to save” would be <i>servātūrus</i>, with <b>-ūr-</b>.",
            will: "“Will be saved” looks forward. A perfect participle is earlier than its verb."
          },
          clues: [
            { say: "No <b>-ūr-</b>: nothing is still to come.", eliminates: "about" },
            { say: "He is well now: the saving is done.", eliminates: "will" }
          ],
          why: "The saving came first, and it was done to him: “since he <b>has been</b> saved”. Beside a present verb, <i>valet</i>, English says “has been”." },
        { id: "c23-clause-6", type: "sentence", shuffle: true, prompt: CLAUSE("laudāta"),
          words: [n("Rēgīna", "nom", "rēgīna"), T(pc("laudāta", "nom", "laudō", "praised", "Rēgīna")), P(v("discessit", "discēdō", "went away"), ".")],
          translation: "<b>When she had been praised</b>, the queen went away.",
          options: meanings([["had", "when she had been praised"], ["act", "when she had praised"], ["nd", "when she was to be praised"], ["pl", "when they had been praised"]]), answer: "had",
          whyNot: {
            act: "<i>Laudāta</i> is passive: someone praised her. She did not praise.",
            nd: "“To be praised” would be <i>laudanda</i>, with <b>-nd-</b>: still to come.",
            pl: "One queen went away: <i>discessit</i>. <i>Laudāta</i> agrees with <i>rēgīna</i>."
          },
          clues: [
            { say: "No <b>-nd-</b>: the praise is not still to come.", eliminates: "nd" },
            { say: "<i>Discessit</i>: one person went away.", eliminates: "pl" }
          ],
          why: "First the praise, then the going: a perfect participle beside a past verb is “when she <b>had been</b> praised”." },
        { id: "c23-clause-7", type: "sentence", shuffle: true, prompt: CLAUSE("nāvigātūrus"),
          words: [n("Nauta", "nom", "nauta"), T(pc("nāvigātūrus", "nom", "nāvigō", "about to sail", "Nauta")), P(v("exspectāvit", "exspectō", "waited"), ".")],
          translation: "<b>Since he was about to sail</b>, the sailor waited.",
          options: meanings([["about", "since he was about to sail"], ["same", "since he was sailing"], ["bef", "since he had sailed"], ["pl", "since they were about to sail"]]), answer: "about",
          whyNot: {
            same: "“Was sailing” is the same time: <i>nāvigāns</i>. Here stands <b>-ūr-</b>.",
            bef: "“Had sailed” is earlier. <b>-ūr-</b> looks forward from the main verb.",
            pl: "<i>Nāvigātūrus</i> is singular, like <i>nauta</i>: one sailor."
          },
          clues: [
            { say: "<b>-ūr-</b> looks forward: he has not sailed yet.", eliminates: "bef" },
            { say: "<i>Exspectāvit</i>: one person waited.", eliminates: "pl" }
          ],
          why: "A future participle is later than its main verb. <i>Exspectāvit</i> is past, so English says “he <b>was</b> about to sail”." },
        { id: "c23-clause-8", type: "sentence", shuffle: true, prompt: CLAUSE("cursūrus"),
          words: [n("Puer", "nom", "puer"), T(pc("cursūrus", "nom", "currō", "about to run", "Puer")), x("nunc", "nunc", "now"), P(v("stat", "stō", "stands"), ".")],
          translation: "<b>Since he is about to run</b>, the boy now stands.",
          options: meanings([["about", "since he is about to run"], ["same", "since he is running"], ["bef", "since he has run"], ["was", "since he was about to run"]]), answer: "about",
          whyNot: {
            same: "“Is running” is the same time: <i>currēns</i>. A boy who stands is not running.",
            bef: "“Has run” is earlier. <b>-ūr-</b> looks forward from the main verb.",
            was: "“Was” needs a past main verb. <i>Stat</i> is present: he <b>is</b> about to run."
          },
          clues: [
            { say: "<b>-ūr-</b> looks forward: he has not run yet.", eliminates: "bef" },
            { say: "<i>Stat</i> is present.", eliminates: "was" }
          ],
          why: "<i>Cursum</i> with <b>-ūr-</b>: <i>cursūrus</i>, “about to run”. Beside the present <i>stat</i>, the clause is “since he <b>is</b> about to run”." },
        { id: "c23-clause-9", type: "sentence", shuffle: true, prompt: CLAUSE("fīlium amāns"),
          words: [P(n("Māter", "nom", "māter"), ","), n("fīlium", "acc", "fīlius"), P(T(pc("amāns", "nom", "amō", "loving", "Māter")), ","), P(v("manet", "(re)maneō", "stays"), ".")],
          translation: "<b>Since she loves her son</b>, the mother stays.",
          options: meanings([["now", "since she loves her son"], ["past", "since she loved her son"], ["who", "since her son loves her"], ["will", "since she will love her son"]]), answer: "now",
          whyNot: {
            past: "The main verb, <i>manet</i>, is present. A present participle shares its time: “loves”.",
            who: "<i>Amāns</i> is nominative, like <i>māter</i>: she loves. <i>Fīlium</i> is its object.",
            will: "“Will love” looks forward. <b>-ns</b> says the same time as <i>manet</i>."
          },
          clues: [
            { say: "<i>Fīlium</i> is an object: he is the one loved.", eliminates: "who" },
            { say: "<i>Manet</i> is present, so the loving is too.", eliminates: "past" }
          ],
          why: "The phrase gives the reason she stays, so English can say “<b>since</b>”. The time is that of <i>manet</i>: “she loves”." },
        { id: "c23-clause-10", type: "sentence", shuffle: true, prompt: CLAUSE("magistrum audiēns"),
          words: [P(n("Puer", "nom", "puer"), ","), n("magistrum", "acc", "magister"), P(T(pc("audiēns", "nom", "audiō", "hearing", "Puer")), ","), P(v("didicit", "discō", "learned"), ".")],
          translation: "<b>Since he heard the teacher</b>, the boy learned.",
          options: meanings([["same", "since he heard the teacher"], ["now", "since he hears the teacher"], ["who", "since the teacher heard him"], ["had", "since he had heard the teacher"]]), answer: "same",
          whyNot: {
            now: "The main verb, <i>didicit</i>, is past. A present participle shares its time: “heard”.",
            who: "<i>Audiēns</i> is nominative, like <i>puer</i>: he hears. <i>Magistrum</i> is its object.",
            had: "“Had heard” is earlier than the learning. <b>-ns</b> says the same time."
          },
          clues: [
            { say: "<i>Magistrum</i> is the one heard: an object.", eliminates: "who" },
            { say: "<i>Didicit</i> is past, so the hearing is past too.", eliminates: "now" }
          ],
          why: "He learned because he listened: “<b>since</b>”. And <i>didicit</i> is past, so the present participle is “he <b>heard</b>”." },
        { id: "c23-clause-11", type: "sentence", shuffle: true, prompt: CLAUSE("monitus"),
          words: [n("Puer", "nom", "puer"), T(pc("monitus", "nom", "moneō", "warned", "Puer")), x("tamen", "tamen", "nevertheless"), P(v("cucurrit", "currō", "ran"), ".")],
          translation: "<b>Although he had been warned</b>, the boy ran.",
          options: meanings([["alt", "although he had been warned"], ["bec", "because he had been warned"], ["act", "although he had warned"], ["about", "although he was about to warn"]]), answer: "alt",
          whyNot: {
            bec: "<i>Tamen</i>, “nevertheless”, shows a contrast: he ran in spite of the warning.",
            act: "<i>Monitus</i> is passive: someone warned him. He warned nobody.",
            about: "“About to warn” would be <i>monitūrus</i>, with <b>-ūr-</b>, and active."
          },
          clues: [
            { say: "<i>Tamen</i> means “nevertheless”.", eliminates: "bec" },
            { say: "No <b>-ūr-</b>: nothing is still to come.", eliminates: "about" }
          ],
          why: "<i>Tamen</i> in the main clause is the signal: the warning did not stop him. So the phrase is “<b>although</b> he had been warned”." },
        { id: "c23-clause-12", type: "sentence", shuffle: true, prompt: CLAUSE("mare timēns"),
          words: [P(n("Nauta", "nom", "nauta"), ","), n("mare", "acc", "mare"), P(T(pc("timēns", "nom", "timeō", "fearing", "Nauta")), ","), x("tamen", "tamen", "nevertheless"), P(v("nāvigat", "nāvigō", "sails"), ".")],
          translation: "<b>Although he fears the sea</b>, the sailor sails.",
          options: meanings([["alt", "although he fears the sea"], ["bec", "because he fears the sea"], ["past", "although he feared the sea"], ["who", "although the sea fears him"]]), answer: "alt",
          whyNot: {
            bec: "<i>Tamen</i>, “nevertheless”, shows a contrast: fear is no reason to sail.",
            past: "The main verb, <i>nāvigat</i>, is present. A present participle shares its time: “fears”.",
            who: "<i>Timēns</i> agrees with <i>nauta</i>: he fears. <i>Mare</i> is its object."
          },
          clues: [
            { say: "<i>Tamen</i> means “nevertheless”.", eliminates: "bec" },
            { say: "<i>Nāvigat</i> is present, so the fear is too.", eliminates: "past" }
          ],
          why: "He fears the sea and sails all the same: <i>tamen</i> marks the contrast, so “<b>although</b>”. The time is that of <i>nāvigat</i>." },
        { id: "c23-clause-13", type: "sentence", shuffle: true, prompt: CLAUSE("ā rēge missum"),
          words: [n("Dōnum", "acc", "dōnum"), AB("ā"), n("rēge", "agent", "rēx"), T(pc("missum", "acc", "mittō", "sent", "Dōnum")), P(v("teneō", "teneō", "I hold"), ".")],
          translation: "I hold the gift <b>which was sent by the king</b>.",
          options: meanings([["was", "which was sent by the king"], ["nd", "which is to be sent by the king"], ["who", "who was sent by the king"], ["act", "which the king is sending"]]), answer: "was",
          whyNot: {
            nd: "“To be sent” would be <i>mittendum</i>, with <b>-nd-</b>. I hold it already.",
            who: "<i>Missum</i> is neuter, like <i>dōnum</i>: a thing, so “which”. For me it would be <i>missus</i> or <i>missa</i>.",
            act: "“Is sending” is the same time. <i>Missum</i> is earlier: the sending is done."
          },
          clues: [
            { say: "<i>Missum</i> agrees with <i>dōnum</i>, a thing.", eliminates: "who" },
            { say: "I hold it now: the sending is done.", eliminates: "nd" }
          ],
          why: "A participle that tells which gift is meant becomes a “<b>which</b>” clause. <i>Missum</i> is perfect and passive: “which was sent”." },
        { id: "c23-clause-14", type: "sentence", shuffle: true, prompt: CLAUSE("discentēs"),
          words: [n("Magister", "nom", "magister"), n("puerōs", "acc", "puer"), T(pc("discentēs", "acc", "discō", "learning", "puerōs")), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The teacher praises the boys <b>who are learning</b>.",
          options: meanings([["are", "who are learning"], ["were", "who were learning"], ["one", "who is learning"], ["pass", "who have been taught"]]), answer: "are",
          whyNot: {
            were: "The main verb, <i>laudat</i>, is present. A present participle shares its time: “are”.",
            one: "Then the teacher would be learning: <i>discēns</i>. <i>Discentēs</i> is plural, like <i>puerōs</i>.",
            pass: "In a participle <b>-nt-</b> is active: the boys learn. “Taught” would be <i>doctōs</i>, from <i>doceō</i>."
          },
          clues: [
            { say: "<b>-ntēs</b> is for several: the boys.", eliminates: "one" },
            { say: "<i>Laudat</i> is present, so the learning is too.", eliminates: "were" }
          ],
          why: "A participle that tells which boys are meant becomes a “<b>who</b>” clause: <i>discentēs</i> agrees with <i>puerōs</i>, and its time is that of <i>laudat</i>." }
      ] },
    /* ============================ FILE 8 ============================ */
    {
      id: "c23-words", n: 8, title: "Soldiers, Shores, New Words",
      blurb: "Nine nouns and four other words.",
      briefing: [
        { mood: "wave",
          say: "New words for the casebook, Detective: <i>mīles</i> “soldier”, <i>dux</i> “leader”, <i>arx</i> “citadel”, <i>hasta</i> “spear”, <i>equus</i> “horse”." },
        { mood: "point",
          say: "More nouns: <i>īnsula</i> “island”, <i>lītus</i> “shore”, <i>ōrātor</i> “speaker”, <i>sacerdōs</i> “priest”. <i>Lītus, lītoris</i> is neuter, like <i>corpus</i>." },
        { mood: "think", show: "recap",
          say: "Five hide their stem: <i>mīles, mīlitis</i>; <i>dux, ducis</i>; <i>arx, arcis</i>; <i>sacerdōs, sacerdōtis</i>; <i>lītus, lītoris</i>. Learn both forms." },
        { mood: "point",
          say: "<i>Aliquis</i> is “someone”, <i>aliquid</i> “something”. <i>Quisquis</i> is “whoever”. <i>Magnanimus</i>, “great-hearted”, is <i>magnus</i> with <i>animus</i>." },
        { mood: "search",
          say: "<i>Umquam</i>, “ever”, lives in questions and after a negative. Mind the look-alikes: <i>equus</i> and <i>aequus</i>, <i>arx</i> and <i>ars</i>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "mīles, mīlitis (soldier); dux, ducis (leader)" },
          { k: "nom", text: "arx, arcis (citadel); hasta (spear)" },
          { k: "nom", text: "lītus, lītoris, neuter (shore)" },
          { k: "nom", text: "sacerdōs, sacerdōtis (priest)" },
          { k: "nom", text: "aliquis (someone); quisquis (whoever)" }
        ]
      },
      questions: [
        { id: "c23-words-1", type: "choice", shuffle: true,
          prompt: "Which word means “soldier”?",
          options: forms(["mīles", "mīlle", "mōns", "mēns"]), answer: "mīles",
          whyNot: {
            "mīlle": "<i>Mīlle</i> is “a thousand” (chapter 15). The soldier has one <b>l</b>: <i>mīles, mīlitis</i>.",
            "mōns": "<i>Mōns, montis</i> is “mountain”.",
            "mēns": "<i>Mēns, mentis</i> is “mind”."
          },
          clues: [
            { say: "English “mountain” comes from <i>mōns</i>.", eliminates: "mōns" },
            { say: "A “mile” was a thousand paces: <i>mīlle</i>.", eliminates: "mīlle" }
          ],
          why: "<b>Mīles, mīlitis</b>, m., is “soldier”. The stem <i>mīlit-</i> shows in every form but the first: <i>mīlitem</i>, <i>mīlitēs</i>, and in English “military”." },
        { id: "c23-words-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The soldiers hear the <u>leader</u> well.”" + WORD_PROMPT,
          words: [n("Mīlitēs", "nom", "mīles"), T(n("ducem", "acc", "dux")), x("bene", "bene", "well"), P(v("audiunt", "audiō", "hear"), ".")],
          translation: "The soldiers hear the <b>leader</b> well.",
          options: forms(["ducem", "dux", "ducis", "dūcit"]), answer: "ducem",
          whyNot: {
            "dux": "<i>Dux</i> is the subject form. The leader is heard: he is the object.",
            "ducis": "<i>Ducis</i> is “of the leader”: the genitive.",
            "dūcit": "<i>Dūcit</i> is a verb: “he / she / it leads”, from <i>dūcō</i>. The sentence has its verb: <i>audiunt</i>."
          },
          clues: [
            { say: "The sentence has its verb already.", eliminates: "dūcit" },
            { say: "The leader is heard: not the subject.", eliminates: "dux" }
          ],
          why: "<b>Dux, ducis</b>, m., “leader”, is the noun beside the verb <i>dūcō</i>, “I lead”. As an object: <b>ducem</b>." },
        { id: "c23-words-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The soldiers guard the gates <u>of the citadels</u>.”" + WORD_PROMPT,
          words: [n("Mīlitēs", "nom", "mīles"), n("portās", "acc", "porta"), T(n("arcium", "gen", "arx")), P(v("servant", "servō", "guard"), ".")],
          translation: "The soldiers guard the gates <b>of the citadels</b>.",
          options: forms(["arcium", "artium", "urbium", "partium"]), answer: "arcium",
          whyNot: {
            "artium": "<i>Artium</i> is from <i>ars, artis</i>, “art, skill”, with <b>t</b>. The citadel has <b>c</b>: <i>arx, arcis</i>.",
            "urbium": "<i>Urbium</i> is “of the cities”, from <i>urbs</i>.",
            "partium": "<i>Partium</i> is “of the parts”, from <i>pars</i>."
          },
          clues: [
            { say: "<i>Arx</i> is <i>arc-</i> + <b>s</b>: the stem has a <b>c</b>.", eliminates: "artium" },
            { say: "A citadel stands inside a city: it is not the city.", eliminates: "urbium" }
          ],
          why: "<b>Arx, arcis</b>, f., is “citadel”. Its stem ends in two consonants, as in <i>urbs</i> and <i>ars</i>, so “of the citadels” has <b>-ium</b>: <b>arcium</b>." },
        { id: "c23-words-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The soldier holds a long <u>spear</u>.”" + WORD_PROMPT,
          words: [n("Mīles", "nom", "mīles"), T(n("hastam", "acc", "hasta")), A(n("longam", "acc", "longus"), "hastam"), P(v("tenet", "teneō", "holds"), ".")],
          translation: "The soldier holds a long <b>spear</b>.",
          options: forms(["hastam", "hōram", "portam", "fāmam"]), answer: "hastam",
          whyNot: {
            "hōram": "<i>Hōram</i> is “hour”, from <i>hōra</i>.",
            "portam": "<i>Portam</i> is “gate”, from <i>porta</i>.",
            "fāmam": "<i>Fāmam</i> is “report, fame”, from <i>fāma</i>."
          },
          clues: [
            { say: "Nobody holds an hour in the hand.", eliminates: "hōram" },
            { say: "A gate is too big to hold.", eliminates: "portam" }
          ],
          why: "<b>Hasta, hastae</b>, f., is “spear”: first declension, so the object form is <b>hastam</b>, and its adjective is <i>longam</i>." },
        { id: "c23-words-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy leads the <u>horse</u> to the water.”" + WORD_PROMPT,
          words: [n("Puer", "nom", "puer"), T(n("equum", "acc", "equus")), AD(), n("aquam", "acc", "aqua", { tag: "after ad" }), P(v("dūcit", "dūcō", "leads"), ".")],
          translation: "The boy leads the <b>horse</b> to the water.",
          options: forms(["equum", "aequum", "agrum", "annum"]), answer: "equum",
          whyNot: {
            "aequum": "<i>Aequum</i>, with <b>ae</b>, is the adjective “level, fair” (chapter 22). The horse has a plain <b>e</b>.",
            "agrum": "<i>Agrum</i> is “field”, from <i>ager</i>.",
            "annum": "<i>Annum</i> is “year”, from <i>annus</i>."
          },
          clues: [
            { say: "“Equal” comes from <i>aequus</i>, not from the animal.", eliminates: "aequum" },
            { say: "Nobody leads a year to the water.", eliminates: "annum" }
          ],
          why: "<b>Equus, equī</b>, m., is “horse”: second declension, so the object form is <b>equum</b>. English “equestrian” keeps the plain <i>e</i>." },
        { id: "c23-words-6", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Nautae", "nom", "nauta"), T(n("lītus", "acc", "lītus")), A(n("longum", "acc", "longus"), "lītus"), P(v("vident", "videō", "see"), ".")],
          translation: "The sailors see <b>a long shore</b>.",
          options: meanings([["acc", "Accusative"], ["nom", "Nominative"], ["gen", "Genitive"], ["abl", "Ablative"]]), answer: "acc",
          whyNot: {
            nom: "<b>-us</b> looks like a subject, but <i>vident</i> is plural: the sailors see. <i>Lītus</i> is what they see.",
            gen: "The genitive is <i>lītoris</i>: “of the shore”.",
            abl: "The ablative is <i>lītore</i>."
          },
          clues: [
            { say: "<i>Vident</i>: several see. <i>Lītus</i> is one.", eliminates: "nom" },
            { say: "No <b>-is</b> here.", eliminates: "gen" }
          ],
          why: "<b>Lītus, lītoris</b> is neuter, like <i>corpus</i> and <i>tempus</i>: its object form is its subject form. The neuter <i>longum</i> shows it." },
        { id: "c23-words-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailors live <u>on an island</u>.”" + WORD_PROMPT,
          words: [n("Nautae", "nom", "nauta"), IN(), T(n("īnsulā", "where", "īnsula")), P(v("vīvunt", "vīvō", "live"), ".")],
          translation: "The sailors live <b>on an island</b>.",
          options: forms(["īnsulā", "īnsulam", "lītore", "īnsula"]), answer: "īnsulā",
          whyNot: {
            "īnsulam": "<i>In</i> with the accusative is “into, onto”: someone moves there. They live there already.",
            "lītore": "<i>In lītore</i> is “on the shore”, from <i>lītus</i>. An island is <i>īnsula</i>.",
            "īnsula": "<i>Īnsula</i>, with a short <b>-a</b>, is the subject form. After <i>in</i>, “on”, comes the ablative."
          },
          clues: [
            { say: "They live there: nobody moves onto it.", eliminates: "īnsulam" },
            { say: "After <i>in</i> a noun is never a subject.", eliminates: "īnsula" }
          ],
          why: "<b>Īnsula, īnsulae</b>, f., is “island”. <i>In</i> with the ablative tells where: <b>in īnsulā</b>, with a long <b>-ā</b>." },
        { id: "c23-words-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The king gives a gift <u>to the priest</u>.”" + WORD_PROMPT,
          words: [n("Rēx", "nom", "rēx"), T(n("sacerdōtī", "dat", "sacerdōs")), n("dōnum", "acc", "dōnum"), P(v("dat", "dō", "gives"), ".")],
          translation: "The king gives a gift <b>to the priest</b>.",
          options: forms(["sacerdōtī", "sacerdōtem", "mīlitī", "sacerdōte"]), answer: "sacerdōtī",
          whyNot: {
            "sacerdōtem": "<i>Sacerdōtem</i> is the object form. The gift is the object; the priest receives it.",
            "mīlitī": "<i>Mīlitī</i> is “to the soldier”, from <i>mīles</i>. A priest is <i>sacerdōs</i>.",
            "sacerdōte": "<i>Sacerdōte</i> is the ablative: after <i>ā</i> or <i>cum</i>, not “to”."
          },
          clues: [
            { say: "The gift is the object already.", eliminates: "sacerdōtem" },
            { say: "The ablative never says “to”.", eliminates: "sacerdōte" }
          ],
          why: "<b>Sacerdōs, sacerdōtis</b>, m., is “priest”. “To the priest” is the dative: stem <i>sacerdōt-</i> + <b>-ī</b>." },
        { id: "c23-words-9", type: "choice", shuffle: true, gap: true,
          prompt: "“We hear the words <u>of the speaker</u>.”" + WORD_PROMPT,
          words: [n("Verba", "acc", "verbum"), T(n("ōrātōris", "gen", "ōrātor")), P(v("audīmus", "audiō", "we hear"), ".")],
          translation: "We hear the words <b>of the speaker</b>.",
          options: forms(["ōrātōris", "auctōris", "labōris", "amōris"]), answer: "ōrātōris",
          whyNot: {
            "auctōris": "<i>Auctōris</i> is “of the author”, from <i>auctor</i>.",
            "labōris": "<i>Labōris</i> is “of the work”, from <i>labor</i>.",
            "amōris": "<i>Amōris</i> is “of love”, from <i>amor</i>."
          },
          clues: [
            { say: "Work has no words.", eliminates: "labōris" },
            { say: "An author writes. Who speaks?", eliminates: "auctōris" }
          ],
          why: "<b>Ōrātor, ōrātōris</b>, m., is “speaker”: English “orator” and “oration”. The genitive adds <b>-is</b> to the stem <i>ōrātōr-</i>." },
        { id: "c23-words-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>great-hearted</u> leader praises the soldiers.”" + WORD_PROMPT,
          words: [n("Dux", "nom", "dux"), T(A(n("magnanimus", "nom", "magnanimus"), "Dux")), n("mīlitēs", "acc", "mīles"), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The <b>great-hearted</b> leader praises the soldiers.",
          options: forms(["magnanimus", "magnus", "malus", "multus"]), answer: "magnanimus",
          whyNot: {
            "magnus": "<i>Magnus</i> is “great, large”: only half of the word. The heart is missing.",
            "malus": "<i>Malus</i> is “bad”.",
            "multus": "<i>Multus</i> is “much”; with several, “many”."
          },
          clues: [
            { say: "A bad leader would not be called so.", eliminates: "malus" },
            { say: "The word holds <i>animus</i>, “spirit”.", eliminates: "magnus" }
          ],
          why: "<b>Magnanimus</b> is <i>magnus</i> + <i>animus</i>: “great-spirited”, so “great-hearted, brave”. English: “magnanimous”." },
        { id: "c23-words-11", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Someone</u> is calling the boy now.”" + WORD_PROMPT,
          words: [T(n("Aliquis", "nom", "aliquis")), n("puerum", "acc", "puer"), x("nunc", "nunc", "now"), P(v("vocat", "vocō", "is calling"), ".")],
          translation: "<b>Someone</b> is calling the boy now.",
          options: forms(["Aliquis", "Aliquid", "Quisquis", "Quis"]), answer: "Aliquis",
          whyNot: {
            "Aliquid": "<i>Aliquid</i> is “something”: a thing. A person is calling.",
            "Quisquis": "<i>Quisquis</i> is “whoever”: it needs a second verb. “Whoever calls, …”",
            "Quis": "<i>Quis</i> asks a question: “Who is calling?” This sentence tells."
          },
          clues: [
            { say: "A person calls: not a thing.", eliminates: "Aliquid" },
            { say: "The sentence ends with a period.", eliminates: "Quis" }
          ],
          why: "<b>Aliquis</b> is “someone”: a person the speaker cannot name. It goes like <i>quis</i> with <i>ali-</i> in front." },
        { id: "c23-words-12", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl sees <u>something</u> in the water.”" + WORD_PROMPT,
          words: [n("Puella", "nom", "puella"), T(n("aliquid", "acc", "aliquis")), IN(), n("aquā", "where", "aqua"), P(v("videt", "videō", "sees"), ".")],
          translation: "The girl sees <b>something</b> in the water.",
          options: forms(["aliquid", "aliquis", "aliquem", "quidquid"]), answer: "aliquid",
          whyNot: {
            "aliquis": "<i>Aliquis</i> is “someone”, and a subject form. The girl is the subject.",
            "aliquem": "<i>Aliquem</i> is “someone” as an object: a person. She sees a thing.",
            "quidquid": "<i>Quidquid</i> is “whatever”: it needs a second verb."
          },
          clues: [
            { say: "A thing, not a person.", eliminates: "aliquem" },
            { say: "The girl is the subject already.", eliminates: "aliquis" }
          ],
          why: "<b>Aliquid</b> is “something”: neuter, so the object form is the subject form. <i>Aliquis</i>, <i>aliquem</i> are for a person." },
        { id: "c23-words-13", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Whoever</u> works learns.”" + WORD_PROMPT,
          words: [T(n("Quisquis", "nom", "quisquis")), P(v("labōrat", "labōrō", "works"), ","), P(v("discit", "discō", "learns"), ".")],
          translation: "<b>Whoever</b> works learns.",
          options: forms(["Quisquis", "Aliquis", "Quis", "Quidquid"]), answer: "Quisquis",
          whyNot: {
            "Aliquis": "<i>Aliquis</i> is “someone”: one person. “Whoever” is every person who works.",
            "Quis": "<i>Quis</i> asks a question: “Who works?” This sentence tells.",
            "Quidquid": "<i>Quidquid</i> is “whatever”: a thing. A thing does not work or learn."
          },
          clues: [
            { say: "The sentence ends with a period.", eliminates: "Quis" },
            { say: "People work and learn: not a thing.", eliminates: "Quidquid" }
          ],
          why: "<b>Quisquis</b> is <i>quis</i> said twice: “whoever”. It joins two verbs: whoever <i>labōrat</i> also <i>discit</i>. For a thing: <i>quidquid</i>." },
        { id: "c23-words-14", type: "choice", shuffle: true, gap: true,
          prompt: "“Who has <u>ever</u> seen the king?”" + WORD_PROMPT,
          words: [n("Quis", "nom", "quis", { g: "who?" }), T(x("umquam", "umquam", "ever")), n("rēgem", "acc", "rēx"), P(v("vīdit", "videō", "has seen"), "?")],
          translation: "Who has <b>ever</b> seen the king?",
          options: forms(["umquam", "numquam", "semper", "saepe"]), answer: "umquam",
          whyNot: {
            "numquam": "<i>Numquam</i> is “never”, “not ever”: the <b>n</b> in front says “not”.",
            "semper": "<i>Semper</i> is “always”.",
            "saepe": "<i>Saepe</i> is “often”."
          },
          clues: [
            { say: "“Never” has an <b>n</b> in front, in both languages.", eliminates: "numquam" },
            { say: "“Always” is not “ever”.", eliminates: "semper" }
          ],
          why: "<b>Umquam</b> is “ever”. It stands in questions, as here, and after a negative: <i>nec umquam</i>, “and not ever”." }
      ] },
    /* ============================ FILE 9 ============================ */
    {
      id: "c23-deeds", n: 9, title: "Turn, Press, Seek: New Verbs",
      blurb: "Nine verbs to learn.",
      briefing: [
        { mood: "wave",
          say: "Nine new verbs, Detective. Three turn: <i>vertō</i> “turn”, <i>āvertō</i> “turn away”, <i>revertō</i> “turn back”. Fourth parts: <i>versum</i>, <i>āversum</i>, <i>reversum</i>." },
        { mood: "point",
          say: "Two press: <i>premō, pressī, pressum</i> “press”, and <i>opprimō, oppressī, oppressum</i> “overwhelm”. In the compound, <i>prem-</i> becomes <i>-prim-</i>." },
        { mood: "think", show: "recap",
          say: "<i>Petō, petīvī, petītum</i> is “seek, ask for”. <i>Ostendō</i> is “show”. <i>Ēducō, ēducāre</i>, “bring up”, is first conjugation: it is not <i>dūcō</i>." },
        { mood: "point",
          say: "<i>Gaudeō, gaudēre</i> is “be glad, rejoice”. In this chapter you meet its present, imperfect and future, and <i>gaudēns</i>, “rejoicing”." },
        { mood: "search",
          say: "<i>Vertit</i> is “turns” and “turned”: one form for both. Another word in the sentence tells which. Let’s put the verbs to work." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "vertō, vertī, versum (turn)" },
          { k: "verb", text: "premō, pressī, pressum (press)" },
          { k: "verb", text: "opprimō, oppressī, oppressum (overwhelm)" },
          { k: "verb", text: "petō, petīvī, petītum (seek)" },
          { k: "verb", text: "ēducō, ēducāre (bring up); gaudeō (be glad)" }
        ]
      },
      questions: [
        { id: "c23-deeds-1", type: "choice", shuffle: true,
          prompt: "Which entry is “bring up, educate”?",
          options: forms(["ēducō, ēducāre, ēducāvī, ēducātum", "dūcō, dūcere, dūxī, ductum", "doceō, docēre, docuī, doctum", "dīcō, dīcere, dīxī, dictum"]), answer: "ēducō, ēducāre, ēducāvī, ēducātum",
          whyNot: {
            "dūcō, dūcere, dūxī, ductum": "<i>Dūcō</i> is “lead”: third conjugation. <i>Ēducō, ēducāre</i> is first, and its <b>u</b> is short.",
            "doceō, docēre, docuī, doctum": "<i>Doceō</i> is “teach”. Bringing a child up is <i>ēducō</i>.",
            "dīcō, dīcere, dīxī, dictum": "<i>Dīcō</i> is “say, tell”."
          },
          clues: [
            { say: "Saying is not bringing up.", eliminates: "dīcō, dīcere, dīxī, dictum" },
            { say: "Leading is not bringing up.", eliminates: "dūcō, dūcere, dūxī, ductum" }
          ],
          why: "<b>Ēducō, ēducāre</b> goes like <i>laudō</i>: <i>ēducat</i>, <i>ēducāvit</i>, <i>ēducātus</i>. English “educate” comes from its fourth part." },
        { id: "c23-deeds-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl, well <u>brought up</u>, works.”" + GAP_PROMPT,
          words: [P(n("Puella", "nom", "puella"), ","), x("bene", "bene", "well"), P(T(pc("ēducāta", "nom", "ēducō", "brought up", "Puella")), ","), P(v("labōrat", "labōrō", "works"), ".")],
          translation: "The girl, well <b>brought up</b>, works.",
          options: forms(["ēducāta", "ēducāns", "ēducātūra", "ēducanda"]), answer: "ēducāta",
          whyNot: {
            "ēducāns": "<i>Ēducāns</i> is “bringing up”: active. Then the girl brings someone up.",
            "ēducātūra": "<i>Ēducātūra</i> is “about to bring up”: active, and still to come.",
            "ēducanda": "<i>Ēducanda</i> is “to be brought up”: still to come. Hers is done."
          },
          clues: [
            { say: "Others brought her up: passive.", eliminates: "ēducāns" },
            { say: "It is done: no <b>-nd-</b>.", eliminates: "ēducanda" }
          ],
          why: "The fourth part, <i>ēducātum</i>, gives the perfect passive participle: <b>ēducāta</b>, “brought up”, feminine like <i>puella</i>." },
        { id: "c23-deeds-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The king, hearing the song, <u>was glad</u>.”" + WORD_PROMPT,
          words: [P(n("Rēx", "nom", "rēx"), ","), n("carmen", "acc", "carmen"), P(pc("audiēns", "nom", "audiō", "hearing", "Rēx"), ","), P(T(v("gaudēbat", "gaudeō", "was glad")), ".")],
          translation: "The king, hearing the song, <b>was glad</b>.",
          options: forms(["gaudēbat", "audēbat", "audiēbat", "habēbat"]), answer: "gaudēbat",
          whyNot: {
            "audēbat": "<i>Audēbat</i> is “was daring”, from <i>audeō</i>. Being glad begins with <b>g</b>.",
            "audiēbat": "<i>Audiēbat</i> is “was hearing”. <i>Audiēns</i> says that already.",
            "habēbat": "<i>Habēbat</i> is “had”, from <i>habeō</i>."
          },
          clues: [
            { say: "The hearing is in <i>audiēns</i> already.", eliminates: "audiēbat" },
            { say: "“Had” says nothing of gladness.", eliminates: "habēbat" }
          ],
          why: "<b>Gaudeō, gaudēre</b> is “be glad, rejoice”: second conjugation, so the imperfect is <b>gaudēbat</b>. One letter apart from <i>audeō</i>, “dare”." },
        { id: "c23-deeds-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The boys run to the shore <u>rejoicing</u>.”" + GAP_PROMPT,
          words: [n("Puerī", "nom", "puer"), T(pc("gaudentēs", "nom", "gaudeō", "rejoicing", "Puerī")), AD(), n("lītus", "acc", "lītus", { tag: "after ad" }), P(v("currunt", "currō", "run"), ".")],
          translation: "The boys run to the shore <b>rejoicing</b>.",
          options: forms(["gaudentēs", "gaudēns", "gaudentem", "gaudentium"]), answer: "gaudentēs",
          whyNot: {
            "gaudēns": "<i>Gaudēns</i> is for one. Several boys run: <i>currunt</i>.",
            "gaudentem": "<i>Gaudentem</i> is the object form of one. The boys are the subject.",
            "gaudentium": "<i>Gaudentium</i> is “of those rejoicing”: the genitive."
          },
          clues: [
            { say: "<i>Currunt</i>: several run.", eliminates: "gaudēns" },
            { say: "The boys are the subject.", eliminates: "gaudentem" }
          ],
          why: "The participle of <i>gaudeō</i> is <i>gaudēns, gaudentis</i>, “rejoicing”. With <i>puerī</i>, nominative plural: <b>gaudentēs</b>." },
        { id: "c23-deeds-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher <u>shows</u> the boys a book.”" + WORD_PROMPT,
          words: [n("Magister", "nom", "magister"), n("puerīs", "dat", "puer"), n("librum", "acc", "liber"), P(T(v("ostendit", "ostendō", "shows")), ".")],
          translation: "The teacher <b>shows</b> the boys a book.",
          options: forms(["ostendit", "dēfendit", "dīcit", "dūcit"]), answer: "ostendit",
          whyNot: {
            "dēfendit": "<i>Dēfendit</i> is “defends”: the same ending, another verb.",
            "dīcit": "<i>Dīcit</i> is “says”.",
            "dūcit": "<i>Dūcit</i> is “leads”."
          },
          clues: [
            { say: "A book is not led anywhere.", eliminates: "dūcit" },
            { say: "Nobody defends a book to boys.", eliminates: "dēfendit" }
          ],
          why: "<b>Ostendō, ostendere, ostendī, ostentum</b> is “show, display”. The ones it is shown to stand in the dative: <i>puerīs</i>." },
        { id: "c23-deeds-6", type: "choice", shuffle: true, gap: true,
          prompt: "“Then the sailor <u>sought</u> the shore.”" + WORD_PROMPT,
          words: [x("Tum", "tum", "then"), n("nauta", "nom", "nauta"), n("lītus", "acc", "lītus"), P(T(v("petīvit", "petō", "sought")), ".")],
          translation: "Then the sailor <b>sought</b> the shore.",
          options: forms(["petīvit", "potuit", "parāvit", "pressit"]), answer: "petīvit",
          whyNot: {
            "potuit": "<i>Potuit</i> is “was able”, from <i>possum</i>.",
            "parāvit": "<i>Parāvit</i> is “prepared”, from <i>parō</i>.",
            "pressit": "<i>Pressit</i> is “pressed”, from <i>premō</i>."
          },
          clues: [
            { say: "“Was able” needs an infinitive beside it.", eliminates: "potuit" },
            { say: "Nobody presses a shore.", eliminates: "pressit" }
          ],
          why: "<b>Petō, petere, petīvī, petītum</b> is “seek, aim at, ask for”. Its perfect has <b>-īv-</b>, like <i>audīvī</i>: <b>petīvit</b>." },
        { id: "c23-deeds-7", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailors, <u>seeking</u> peace, come.”" + GAP_PROMPT,
          words: [P(n("Nautae", "nom", "nauta"), ","), n("pācem", "acc", "pāx"), P(T(pc("petentēs", "nom", "petō", "seeking", "Nautae")), ","), P(v("veniunt", "veniō", "come"), ".")],
          translation: "The sailors, <b>seeking</b> peace, come.",
          options: forms(["petentēs", "petītī", "petītūrī", "petendī"]), answer: "petentēs",
          whyNot: {
            "petītī": "<i>Petītī</i> is “sought”: passive. The sailors seek; nobody seeks them.",
            "petītūrī": "<i>Petītūrī</i> is “about to seek”: later. They seek while they come.",
            "petendī": "<i>Petendī</i> is “to be sought”: passive. The sailors do the seeking."
          },
          clues: [
            { say: "They seek while they come: no <b>-ūr-</b>.", eliminates: "petītūrī" },
            { say: "The sailors seek: active.", eliminates: "petītī" }
          ],
          why: "They seek and come at the same time, and they do the seeking: the present participle, <b>petentēs</b>. Its object is <i>pācem</i>." },
        { id: "c23-deeds-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The mother <u>pressed</u> her son’s hand.”" + GAP_PROMPT,
          words: [n("Māter", "nom", "māter"), n("manum", "acc", "manus"), n("fīliī", "gen", "fīlius"), P(T(v("pressit", "premō", "pressed")), ".")],
          translation: "The mother <b>pressed</b> her son’s hand.",
          options: forms(["pressit", "premit", "premet", "oppressit"]), answer: "pressit",
          whyNot: {
            "premit": "<i>Premit</i> is “presses”: the present. The English says “pressed”.",
            "premet": "<i>Premet</i> is “will press”: the future.",
            "oppressit": "<i>Oppressit</i> is “overwhelmed”, from <i>opprimō</i>. A hand is only pressed."
          },
          clues: [
            { say: "<b>-et</b> is the future of this verb.", eliminates: "premet" },
            { say: "A hand is pressed, not overwhelmed.", eliminates: "oppressit" }
          ],
          why: "<b>Premō, premere, pressī, pressum</b>: the perfect stem is <i>press-</i>, so “she pressed” is <b>pressit</b>. English “press” comes from it." },
        { id: "c23-deeds-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The king, <u>overwhelmed</u> by cares, stays.”" + GAP_PROMPT,
          words: [P(n("Rēx", "nom", "rēx"), ","), n("cūrīs", "means", "cūra"), P(T(pc("oppressus", "nom", "opprimō", "overwhelmed", "Rēx")), ","), P(v("manet", "(re)maneō", "stays"), ".")],
          translation: "The king, <b>overwhelmed</b> by cares, stays.",
          options: forms(["oppressus", "opprimēns", "oppressūrus", "opprimendus"]), answer: "oppressus",
          whyNot: {
            "opprimēns": "<i>Opprimēns</i> is “overwhelming”: active. The cares do that, not the king.",
            "oppressūrus": "<i>Oppressūrus</i> is “about to overwhelm”: active. The cares do that.",
            "opprimendus": "<i>Opprimendus</i> is “to be overwhelmed”: still to come. The cares are on him already."
          },
          clues: [
            { say: "The cares overwhelm him: passive.", eliminates: "opprimēns" },
            { say: "It has happened: no <b>-nd-</b>.", eliminates: "opprimendus" }
          ],
          why: "In the compound, <i>prem-</i> becomes <i>-prim-</i>, but the fourth part keeps <i>-pressum</i>: <b>oppressus</b>. <i>Cūrīs</i> tells by what." },
        { id: "c23-deeds-10", type: "choice", shuffle: true, gap: true,
          prompt: "“Work does not <u>overwhelm</u> the man.”" + WORD_PROMPT,
          words: [n("Labor", "nom", "labor"), n("virum", "acc", "vir"), NON(), P(T(v("opprimit", "opprimō", "overwhelms")), ".")],
          translation: "Work does not <b>overwhelm</b> the man.",
          options: forms(["opprimit", "ostendit", "āvertit", "ēducat"]), answer: "opprimit",
          whyNot: {
            "ostendit": "<i>Ostendit</i> is “shows”.",
            "āvertit": "<i>Āvertit</i> is “turns away”.",
            "ēducat": "<i>Ēducat</i> is “brings up”."
          },
          clues: [
            { say: "Turning has <i>vert-</i> in it.", eliminates: "āvertit" },
            { say: "Work brings nobody up.", eliminates: "ēducat" }
          ],
          why: "<b>Opprimō, opprimere, oppressī, oppressum</b> is “overwhelm, overpower”. English “oppress” comes from its fourth part." },
        { id: "c23-deeds-11", type: "sentence", shuffle: true,
          prompt: "<i>Vertit</i> is “turns” or “turned”. Which is it in this sentence?",
          words: [x("Heri", "heri", "yesterday"), n("nauta", "nom", "nauta"), n("nāvem", "acc", "nāvis"), P(T(v("vertit", "vertō", "turned")), ".")],
          translation: "Yesterday the sailor <b>turned</b> the ship.",
          options: meanings([["perf", "Perfect: “turned”"], ["pres", "Present: “turns”"], ["fut", "Future: “will turn”"], ["impf", "Imperfect: “was turning”"]]), answer: "perf",
          whyNot: {
            pres: "<i>Heri</i>, “yesterday”, sets the time: the turning is over.",
            fut: "The future is <i>vertet</i>, with <b>e</b>.",
            impf: "The imperfect is <i>vertēbat</i>, with <b>-bā-</b>."
          },
          clues: [
            { say: "No <b>-bā-</b> in this form.", eliminates: "impf" },
            { say: "<b>-it</b>, not <b>-et</b>.", eliminates: "fut" }
          ],
          why: "<i>Vertō, vertere, vertī, versum</i>: the perfect stem is the present stem, so <i>vertit</i> is both. <i>Heri</i> decides: “turned”." },
        { id: "c23-deeds-12", type: "choice", shuffle: true, gap: true,
          prompt: "“The ship, <u>turned</u> toward the island, sails.”" + GAP_PROMPT,
          words: [P(n("Nāvis", "nom", "nāvis"), ","), AD(), n("īnsulam", "acc", "īnsula", { tag: "after ad" }), P(T(pc("versa", "nom", "vertō", "turned", "Nāvis")), ","), P(v("nāvigat", "nāvigō", "sails"), ".")],
          translation: "The ship, <b>turned</b> toward the island, sails.",
          options: forms(["versa", "vertēns", "versūra", "vertenda"]), answer: "versa",
          whyNot: {
            "vertēns": "<i>Vertēns</i> is “turning” something: active. A ship is turned by its sailors.",
            "versūra": "<i>Versūra</i> is “about to turn” something: active, and still to come.",
            "vertenda": "<i>Vertenda</i> is “to be turned”: still to come. It points there already."
          },
          clues: [
            { say: "Someone turned the ship: passive.", eliminates: "vertēns" },
            { say: "It points there already: no <b>-nd-</b>.", eliminates: "vertenda" }
          ],
          why: "The fourth part of <i>vertō</i> is <i>versum</i>, so “turned” is <b>versa</b>, feminine like <i>nāvis</i>. English “reverse” keeps it." },
        { id: "c23-deeds-13", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy <u>turns away</u> his eyes from the fire.”" + WORD_PROMPT,
          words: [n("Puer", "nom", "puer"), n("oculōs", "acc", "oculus"), AB("ab"), n("igne", "abl", "ignis", { tag: "after ab" }), P(T(v("āvertit", "āvertō", "turns away")), ".")],
          translation: "The boy <b>turns away</b> his eyes from the fire.",
          options: forms(["āvertit", "revertit", "ostendit", "opprimit"]), answer: "āvertit",
          whyNot: {
            "revertit": "<i>Revertit</i> is “turned back”: <i>re-</i> is “back”. “Away” is <i>ā-</i>.",
            "ostendit": "<i>Ostendit</i> is “shows”.",
            "opprimit": "<i>Opprimit</i> is “overwhelms”."
          },
          clues: [
            { say: "“Away”, not “back”.", eliminates: "revertit" },
            { say: "He does not show his eyes.", eliminates: "ostendit" }
          ],
          why: "<b>Āvertō</b> is <i>vertō</i> with <i>ā</i>, “away”: “turn away”, English “avert”. From what? <i>Ab igne</i>." },
        { id: "c23-deeds-14", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailors <u>turned back</u> to the shore.”" + WORD_PROMPT,
          words: [n("Nautae", "nom", "nauta"), AD(), n("lītus", "acc", "lītus", { tag: "after ad" }), P(T(v("revertērunt", "revertō", "turned back")), ".")],
          translation: "The sailors <b>turned back</b> to the shore.",
          options: forms(["revertērunt", "āvertērunt", "ostendērunt", "pressērunt"]), answer: "revertērunt",
          whyNot: {
            "āvertērunt": "<i>Āvertērunt</i> is “turned away”: <i>ā-</i> is “away”. “Back” is <i>re-</i>.",
            "ostendērunt": "<i>Ostendērunt</i> is “showed”.",
            "pressērunt": "<i>Pressērunt</i> is “pressed”."
          },
          clues: [
            { say: "“Back”, not “away”.", eliminates: "āvertērunt" },
            { say: "Nobody presses “to the shore”.", eliminates: "pressērunt" }
          ],
          why: "<b>Revertō</b> is <i>vertō</i> with <i>re-</i>, “back”: “turn back”. Its perfect is <i>revertī</i>, so “they turned back” is <b>revertērunt</b>." },
        { id: "c23-deeds-15", type: "choice", shuffle: true,
          prompt: "Which entry is “be glad, rejoice”?",
          options: forms(["gaudeō, gaudēre, gāvīsus sum", "audeō, audēre, ausus sum", "audiō, audīre, audīvī, audītum", "valeō, valēre, valuī, valitūrum"]), answer: "gaudeō, gaudēre, gāvīsus sum",
          whyNot: {
            "audeō, audēre, ausus sum": "<i>Audeō</i> is “dare”. “Be glad” is <i>gaudeō</i>. Both have a third part of two words.",
            "audiō, audīre, audīvī, audītum": "<i>Audiō</i> is “hear”: fourth conjugation.",
            "valeō, valēre, valuī, valitūrum": "<i>Valeō</i> is “be strong, be well”. Being glad is <i>gaudeō</i>."
          },
          clues: [
            { say: "Hearing is not being glad.", eliminates: "audiō, audīre, audīvī, audītum" },
            { say: "Being well is not being glad.", eliminates: "valeō, valēre, valuī, valitūrum" }
          ],
          why: "<b>Gaudeō, gaudēre, gāvīsus sum</b>: three parts. The third is two words, “I was glad”. <i>Audeō, audēre, ausus sum</i>, “dare”, is built the same way." }
      ] },
    /* ============================ FILE 10 ============================ */
    {
      id: "c23-final", n: 10, title: "Final Files: Chapter 23", notebook: "c23-participles-2",
      blurb: "The chapter, mixed.",
      briefing: [
        { mood: "wave",
          say: "The last file of chapter 23, Detective: four participles, the nouns they agree with, their time, and the clauses English makes of them." },
        { mood: "point",
          say: "At a participle, read its mark: <b>-ns, -nt-</b> present active; no mark, perfect passive; <b>-ūr-</b> future active; <b>-nd-</b> future passive." },
        { mood: "think", show: "recap",
          say: "Then find its noun by the ending, not by the place. Then set its time against the main verb: same, before, or after." },
        { mood: "point", point: "notebook", chart: "c23-participles-2",
          say: "The four participles of <i>agō</i>, <i>audiō</i> and <i>capiō</i> are in your <b>Notebook</b>." },
        { mood: "search",
          say: "Let’s close the chapter." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "-ns: active, the same time" },
          { k: "verb", text: "-tus, -sus: passive, before" },
          { k: "verb", text: "-ūrus: active, after" },
          { k: "verb", text: "-ndus: passive, “to be …”" },
          { k: "verb", text: "its noun: same case, number, gender" }
        ]
      },
      questions: [
        { id: "c23-final-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The speaker, <u>praising</u> the leader, stands.”" + GAP_PROMPT,
          words: [P(n("Ōrātor", "nom", "ōrātor"), ","), n("ducem", "acc", "dux"), P(T(pc("laudāns", "nom", "laudō", "praising", "Ōrātor")), ","), P(v("stat", "stō", "stands"), ".")],
          translation: "The speaker, <b>praising</b> the leader, stands.",
          options: forms(["laudāns", "laudātus", "laudātūrus", "laudandus"]), answer: "laudāns",
          whyNot: {
            "laudātus": "<i>Laudātus</i> is “praised”: passive. Then the speaker is praised, and <i>ducem</i> has no job.",
            "laudātūrus": "<i>Laudātūrus</i> is “about to praise”: later. He praises while he stands.",
            "laudandus": "<i>Laudandus</i> is “to be praised”: passive, and still to come."
          },
          clues: [
            { say: "He praises while he stands: no <b>-ūr-</b>.", eliminates: "laudātūrus" },
            { say: "The speaker does the praising: active.", eliminates: "laudātus" }
          ],
          why: "Active, and at the same time as <i>stat</i>: the present participle, <b>laudāns</b>. Its object is <i>ducem</i>." },
        { id: "c23-final-2", type: "choice", shuffle: true,
          prompt: "Which word does the highlighted <i>petēns</i> describe?",
          words: [n("Vir", "nom", "vir"), n("equum", "acc", "equus"), n("ducis", "gen", "dux"), n("aquam", "acc", "aqua"), T(pc("petēns", "nom", "petō", "seeking", "Vir")), P(v("videt", "videō", "sees"), ".")],
          translation: "<b>Seeking</b> water, the man sees the leader’s horse.",
          options: forms(["Vir", "equum", "ducis", "aquam"]), answer: "Vir",
          whyNot: {
            "equum": "<i>Equum</i> is the object. For a horse seeking water the form would be <i>petentem</i>.",
            "ducis": "<i>Ducis</i> is genitive. Beside it the participle would be <i>petentis</i>.",
            "aquam": "<i>Aquam</i> is what he seeks: the object of <i>petēns</i>, not its noun."
          },
          clues: [
            { say: "<b>-ns</b> here is a subject form.", eliminates: "equum" },
            { say: "Water is what is sought.", eliminates: "aquam" }
          ],
          why: "<i>Petēns</i> is nominative, so it describes the subject, <b>Vir</b>: the man seeks water. The horse stands nearer, but it would need <i>petentem</i>." },
        { id: "c23-final-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The citadel, <u>saved</u> by the soldiers, remains.”" + GAP_PROMPT,
          words: [P(n("Arx", "nom", "arx"), ","), AB("ā"), n("mīlitibus", "agent", "mīles"), P(T(pc("servāta", "nom", "servō", "saved", "Arx")), ","), P(v("manet", "(re)maneō", "remains"), ".")],
          translation: "The citadel, <b>saved</b> by the soldiers, remains.",
          options: forms(["servāta", "servāns", "servātūra", "servanda"]), answer: "servāta",
          whyNot: {
            "servāns": "<i>Servāns</i> is “saving”: active. Then the citadel saves, and <i>ā mīlitibus</i> has no job.",
            "servātūra": "<i>Servātūra</i> is “about to save”: active. The soldiers did the saving.",
            "servanda": "<i>Servanda</i> is “to be saved”: still to come. The soldiers have done it."
          },
          clues: [
            { say: "<i>Ā mīlitibus</i>, “by the soldiers”: passive.", eliminates: "servāns" },
            { say: "The saving is done: no <b>-nd-</b>.", eliminates: "servanda" }
          ],
          why: "Passive, and done before <i>manet</i>: the perfect participle, <b>servāta</b>, feminine like <i>arx</i>. The agent is <i>ā mīlitibus</i>." },
        { id: "c23-final-4", type: "sentence", shuffle: true, prompt: CLAUSE("lītus videntēs"),
          words: [P(n("Nautae", "nom", "nauta"), ","), n("lītus", "acc", "lītus"), P(T(pc("videntēs", "nom", "videō", "seeing", "Nautae")), ","), P(v("gaudēbant", "gaudeō", "were glad"), ".")],
          translation: "<b>When they saw the shore</b>, the sailors were glad.",
          options: meanings([["saw", "when they saw the shore"], ["see", "when they see the shore"], ["had", "when they had seen the shore"], ["bef", "before they saw the shore"]]), answer: "saw",
          whyNot: {
            see: "The main verb, <i>gaudēbant</i>, is past. A present participle shares its time: “saw”.",
            had: "“Had seen” is earlier than the gladness. <b>-nt-</b> says the same time.",
            bef: "“Before” puts the gladness first. <b>-nt-</b> says the same time."
          },
          clues: [
            { say: "<i>Gaudēbant</i> is past, so the seeing is past too.", eliminates: "see" },
            { say: "They are glad at the sight, not before it.", eliminates: "bef" }
          ],
          why: "A present participle shares the time of its main verb. <i>Gaudēbant</i> is past, so the clause is “when they <b>saw</b> the shore”." },
        { id: "c23-final-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The priest, <u>about to give</u> a gift, comes.”" + GAP_PROMPT,
          words: [P(n("Sacerdōs", "nom", "sacerdōs"), ","), n("dōnum", "acc", "dōnum"), P(T(pc("datūrus", "nom", "dō", "about to give", "Sacerdōs")), ","), P(v("venit", "veniō", "comes"), ".")],
          translation: "The priest, <b>about to give</b> a gift, comes.",
          options: forms(["datūrus", "dāns", "datus", "dandus"]), answer: "datūrus",
          whyNot: {
            "dāns": "<i>Dāns</i> is “giving”: at the same time. He has not given it yet.",
            "datus": "<i>Datus</i> is “given”: passive. Then the priest is given, and <i>dōnum</i> has no job.",
            "dandus": "<i>Dandus</i> is “to be given”: passive. The priest does the giving."
          },
          clues: [
            { say: "He has not given it yet: not the same time.", eliminates: "dāns" },
            { say: "The priest gives: active. <i>Dōnum</i> is its object.", eliminates: "datus" }
          ],
          why: "Active, and later than <i>venit</i>: the future active participle, <b>datūrus</b>, from <i>datum</i> with <b>-ūr-</b>." },
        { id: "c23-final-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The soldiers stand <u>on the shore</u>.”" + WORD_PROMPT,
          words: [n("Mīlitēs", "nom", "mīles"), IN(), T(n("lītore", "where", "lītus")), P(v("stant", "stō", "stand"), ".")],
          translation: "The soldiers stand <b>on the shore</b>.",
          options: forms(["lītore", "īnsulā", "arce", "hastā"]), answer: "lītore",
          whyNot: {
            "īnsulā": "<i>In īnsulā</i> is “on the island”.",
            "arce": "<i>In arce</i> is “in the citadel”.",
            "hastā": "<i>Hastā</i> is from <i>hasta</i>, “spear”. Nobody stands on one."
          },
          clues: [
            { say: "Nobody stands on a spear.", eliminates: "hastā" },
            { say: "A citadel is a stronghold, not a coast.", eliminates: "arce" }
          ],
          why: "<i>Lītus, lītoris</i>, n., is “shore”. Its stem is <i>lītor-</i>, so after <i>in</i>, “on”, the ablative is <b>lītore</b>." },
        { id: "c23-final-7", type: "sentence", shuffle: true, prompt: TIME_PROMPT,
          words: [P(n("Dux", "nom", "dux"), ","), AB("ā"), n("rēge", "agent", "rēx"), P(T(pc("laudātus", "nom", "laudō", "praised", "Dux")), ","), P(v("discessit", "discēdō", "went away"), ".")],
          translation: "The leader, <b>praised</b> by the king, went away.",
          options: times(), answer: "before",
          whyNot: {
            same: "The same time is the present participle, and that one is active: <i>laudāns</i>, “praising”.",
            after: "Later has <b>-ūr-</b>: <i>laudātūrus</i>, “about to praise”.",
            none: "Every participle names a time. It is measured by the main verb: here <i>discessit</i>."
          },
          clues: [
            { say: "No <b>-ūr-</b>: nothing is still to come.", eliminates: "after" },
            { say: "No <b>-ns</b>: not the same time.", eliminates: "same" }
          ],
          why: "<i>Laudātus</i> is the perfect participle: first the king praised him, then he went away. Earlier than <i>discessit</i>." },
        { id: "c23-final-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The soldier holds a horse <u>to be led</u>.”" + GAP_PROMPT,
          words: [n("Mīles", "nom", "mīles"), n("equum", "acc", "equus"), T(pc("dūcendum", "acc", "dūcō", "to be led", "equum")), P(v("tenet", "teneō", "holds"), ".")],
          translation: "The soldier holds a horse <b>to be led</b>.",
          options: forms(["dūcendum", "dūcentem", "ductum", "ductūrum"]), answer: "dūcendum",
          whyNot: {
            "dūcentem": "<i>Dūcentem</i> is “leading”: active. Then the horse leads someone.",
            "ductum": "<i>Ductum</i> is “led”: done already. This horse is still to be led.",
            "ductūrum": "<i>Ductūrum</i> is “about to lead”: active. Then the horse leads someone."
          },
          clues: [
            { say: "The horse is led: passive. An <b>-nt-</b> participle is active.", eliminates: "dūcentem" },
            { say: "It has not been led yet.", eliminates: "ductum" }
          ],
          why: "Passive, and still to come: the future passive participle. Present stem + <b>-nd-</b>: <b>dūcendum</b>, an object form like <i>equum</i>." },
        { id: "c23-final-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The leader sees the horses <u>running</u>.”" + GAP_PROMPT,
          words: [n("Dux", "nom", "dux"), n("equōs", "acc", "equus"), T(pc("currentēs", "acc", "currō", "running", "equōs")), P(v("videt", "videō", "sees"), ".")],
          translation: "The leader sees the horses <b>running</b>.",
          options: forms(["currentēs", "currēns", "currentem", "currentibus"]), answer: "currentēs",
          whyNot: {
            "currēns": "<i>Currēns</i> is nominative: then the leader is running, not the horses.",
            "currentem": "<i>Currentem</i> is for one. <i>Equōs</i>: several horses.",
            "currentibus": "<i>Currentibus</i> is dative or ablative. <i>Equōs</i> is the object: accusative."
          },
          clues: [
            { say: "The horses run, and <i>equōs</i> is the object.", eliminates: "currēns" },
            { say: "Several horses: not the form for one.", eliminates: "currentem" }
          ],
          why: "<i>Equōs</i> is accusative plural, so <b>currentēs</b>. The same letters could be a subject form, but <i>videt</i> has one subject: <i>dux</i>." },
        { id: "c23-final-10", type: "sentence", shuffle: true, prompt: CLAUSE("laudātus"),
          words: [n("Ōrātor", "nom", "ōrātor"), T(pc("laudātus", "nom", "laudō", "praised", "Ōrātor")), P(v("gaudet", "gaudeō", "is glad"), ".")],
          translation: "<b>Since he has been praised</b>, the speaker is glad.",
          options: meanings([["has", "since he has been praised"], ["act", "since he is praising"], ["will", "since he will be praised"], ["pl", "since they have been praised"]]), answer: "has",
          whyNot: {
            act: "“Praising” would be <i>laudāns</i>: active, with <b>-ns</b>. <i>Laudātus</i> is passive.",
            will: "“Will be praised” looks forward. A perfect participle is earlier than its verb.",
            pl: "<i>Laudātus</i> is singular, like <i>ōrātor</i>: one speaker. <i>Gaudet</i> is singular too."
          },
          clues: [
            { say: "<i>Gaudet</i>: one person is glad.", eliminates: "pl" },
            { say: "He is glad now: the praise came first.", eliminates: "will" }
          ],
          why: "The praise came first and gives the reason: “<b>since</b> he has been praised”. Beside a present verb, English says “has been”." },
        { id: "c23-final-11", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Whatever</u> you (sg.) say, I hear.”" + WORD_PROMPT,
          words: [T(n("Quidquid", "acc", "quisquis")), P(v("dīcis", "dīcō", "you (sg.) say"), ","), P(v("audiō", "audiō", "I hear"), ".")],
          translation: "<b>Whatever</b> you (sg.) say, I hear.",
          options: forms(["Quidquid", "Quisquis", "Aliquid", "Quid"]), answer: "Quidquid",
          whyNot: {
            "Quisquis": "<i>Quisquis</i> is “whoever”: a person. What someone says is a thing.",
            "Aliquid": "<i>Aliquid</i> is “something”. It cannot join the two verbs.",
            "Quid": "<i>Quid</i> asks a question: “What do you (sg.) say?” This sentence tells."
          },
          clues: [
            { say: "A thing is said, not a person.", eliminates: "Quisquis" },
            { say: "The sentence ends with a period.", eliminates: "Quid" }
          ],
          why: "<b>Quidquid</b> is <i>quid</i> said twice: “whatever”. It is the object of <i>dīcis</i> and joins the two verbs." },
        { id: "c23-final-12", type: "choice", shuffle: true, gap: true,
          prompt: "“They seek the island <u>shown</u> by the leader.”" + GAP_PROMPT,
          words: [n("Īnsulam", "acc", "īnsula"), AB("ā"), n("duce", "agent", "dux"), T(pc("ostentam", "acc", "ostendō", "shown", "Īnsulam")), P(v("petunt", "petō", "they seek"), ".")],
          translation: "They seek the island <b>shown</b> by the leader.",
          options: forms(["ostentam", "ostentum", "ostenta", "ostentōs"]), answer: "ostentam",
          whyNot: {
            "ostentum": "<i>Ostentum</i> is masculine or neuter. <i>Īnsulam</i> is feminine.",
            "ostenta": "<i>Ostenta</i> is a feminine subject form, or neuter plural. One island, the object: <i>īnsulam</i>.",
            "ostentōs": "<i>Ostentōs</i> is masculine, and for several. One island was shown."
          },
          clues: [
            { say: "<i>Īnsulam</i> is an object form.", eliminates: "ostenta" },
            { say: "An island is feminine: <i>īnsula, -ae</i>.", eliminates: "ostentum" }
          ],
          why: "The participle takes the case, number and gender of <i>īnsulam</i>: accusative, one, feminine. So <b>ostentam</b>, from <i>ostentum</i>." },
        { id: "c23-final-13", type: "choice", shuffle: true, gap: true,
          prompt: "“The soldiers, <u>about to guard</u> the citadel, come.”" + GAP_PROMPT,
          words: [P(n("Mīlitēs", "nom", "mīles"), ","), n("arcem", "acc", "arx"), P(T(pc("servātūrī", "nom", "servō", "about to guard", "Mīlitēs")), ","), P(v("veniunt", "veniō", "come"), ".")],
          translation: "The soldiers, <b>about to guard</b> the citadel, come.",
          options: forms(["servātūrī", "servantēs", "servātī", "servandī"]), answer: "servātūrī",
          whyNot: {
            "servantēs": "<i>Servantēs</i> is “guarding”: at the same time. They are still on their way.",
            "servātī": "<i>Servātī</i> is “guarded”: passive. Then <i>arcem</i> has no job.",
            "servandī": "<i>Servandī</i> is “to be guarded”: passive. The soldiers do the guarding."
          },
          clues: [
            { say: "They are still coming: not the same time.", eliminates: "servantēs" },
            { say: "The soldiers guard: active.", eliminates: "servātī" }
          ],
          why: "Active, and later than <i>veniunt</i>: the future active participle. <i>Servātum</i> with <b>-ūr-</b>, plural like <i>mīlitēs</i>: <b>servātūrī</b>." },
        { id: "c23-final-14", type: "sentence", shuffle: true, prompt: CLAUSE("vocātus"),
          words: [n("Mīles", "nom", "mīles"), T(pc("vocātus", "nom", "vocō", "called", "Mīles")), x("tamen", "tamen", "nevertheless"), P(v("manet", "(re)maneō", "stays"), ".")],
          translation: "<b>Although he has been called</b>, the soldier stays.",
          options: meanings([["alt", "although he has been called"], ["bec", "because he has been called"], ["act", "although he is calling"], ["about", "although he is about to call"]]), answer: "alt",
          whyNot: {
            bec: "<i>Tamen</i>, “nevertheless”, shows a contrast: a call is no reason to stay.",
            act: "“Calling” would be <i>vocāns</i>: active, with <b>-ns</b>. <i>Vocātus</i> is passive.",
            about: "“About to call” would be <i>vocātūrus</i>, with <b>-ūr-</b>, and active."
          },
          clues: [
            { say: "<i>Tamen</i> means “nevertheless”.", eliminates: "bec" },
            { say: "No <b>-ūr-</b>: nothing is still to come.", eliminates: "about" }
          ],
          why: "<i>Tamen</i> in the main clause is the signal: he was called, and stays all the same. So “<b>although</b> he has been called”." },
        { id: "c23-final-15", type: "choice", shuffle: true, gap: true,
          prompt: "“The leader <u>turned</u> his horse toward the citadel.”" + WORD_PROMPT,
          words: [n("Dux", "nom", "dux"), n("equum", "acc", "equus"), AD(), n("arcem", "acc", "arx", { tag: "after ad" }), P(T(v("vertit", "vertō", "turned")), ".")],
          translation: "The leader <b>turned</b> his horse toward the citadel.",
          options: forms(["vertit", "pressit", "petīvit", "ostendit"]), answer: "vertit",
          whyNot: {
            "pressit": "<i>Pressit</i> is “pressed”, from <i>premō</i>.",
            "petīvit": "<i>Petīvit</i> is “sought”, from <i>petō</i>.",
            "ostendit": "<i>Ostendit</i> is “showed”, from <i>ostendō</i>."
          },
          clues: [
            { say: "A horse is not sought “toward” a place.", eliminates: "petīvit" },
            { say: "“Showed” is not “turned”.", eliminates: "ostendit" }
          ],
          why: "<b>Vertō, vertere, vertī, versum</b> is “turn”. Its perfect, <i>vertit</i>, looks like its present: the English “turned” tells which." },
        { id: "c23-final-16", type: "choice", shuffle: true, gap: true,
          prompt: "“No one has <u>ever</u> found the citadel.”" + WORD_PROMPT,
          words: [n("Nēmō", "nom", "nēmō"), T(x("umquam", "umquam", "ever")), n("arcem", "acc", "arx"), P(v("invēnit", "inveniō", "has found"), ".")],
          translation: "No one has <b>ever</b> found the citadel.",
          options: forms(["umquam", "numquam", "semper", "saepe"]), answer: "umquam",
          whyNot: {
            "numquam": "<i>Nēmō</i> is negative already. With <i>numquam</i>, “never”, the two would cancel.",
            "semper": "<i>Semper</i> is “always”.",
            "saepe": "<i>Saepe</i> is “often”."
          },
          clues: [
            { say: "“No one” says the “not” already.", eliminates: "numquam" },
            { say: "“Often” is not “ever”.", eliminates: "saepe" }
          ],
          why: "<b>Umquam</b>, “ever”, stands after a negative, here <i>nēmō</i>, and in questions. <i>Numquam</i> is “never”: “not ever” in one word." }
      ] }
  ];

  /* ------------------------------------------------------------------ export */
  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["23"] = {
    chapter: 23,
    grade: 8,
    title: "The four participles: <i>agēns</i>, <i>āctus</i>, <i>āctūrus</i>, <i>agendus</i>",
    bookTitle: "Participles",
    method: [
      { title: "Find it", text: "-ns, -ntis: doing. -tus or -sus: done. -ūrus: about to do. -ndus: to be done. It is made from a verb." },
      { title: "Find its noun", text: "A participle has its noun’s gender, number and case. Which noun is it about? The ending tells you." },
      { title: "Set the time", text: "Count from the main verb: -ns is at the same time, -tus before it, -ūrus after it." }
    ],
    wordList: {
      intro: "Every Latin word of chapter 23, and every older word that the sentences and questions of these case files use, with its full dictionary entry.",
      groups: [
        { title: "Chapter 23: nouns", items: [
          { la: "arx, arcis", note: "f.", en: "citadel, stronghold" },
          { la: "dux, ducis", note: "m.", en: "leader, guide; commander, general" },
          { la: "equus, equī", note: "m.", en: "horse" },
          { la: "hasta, hastae", note: "f.", en: "spear" },
          { la: "īnsula, īnsulae", note: "f.", en: "island" },
          { la: "lītus, lītoris", note: "n.", en: "shore, coast, shoreline" },
          { la: "mīles, mīlitis", note: "m.", en: "soldier" },
          { la: "ōrātor, ōrātōris", note: "m.", en: "orator, speaker" },
          { la: "sacerdōs, sacerdōtis", note: "m.", en: "priest" }
        ] },
        { title: "Chapter 23: pronouns", items: [
          { la: "aliquis, aliquid", en: "someone, somebody, something" },
          { la: "quisquis, quidquid", en: "whoever, whatever" }
        ] },
        { title: "Chapter 23: describing words (adjectives)", items: [
          { la: "magnanimus, magnanima, magnanimum", en: "great-hearted, brave, magnanimous" }
        ] },
        { title: "Chapter 23: other words", items: [
          { la: "umquam", en: "ever, at any time" }
        ] },
        { title: "Chapter 23: verbs (principal parts)", items: [
          { la: "ēducō, ēducāre, ēducāvī, ēducātum", en: "to bring up, to educate" },
          { la: "gaudeō, gaudēre, gāvīsus sum", en: "to be glad, to rejoice" },
          { la: "ostendō, ostendere, ostendī, ostentum", en: "to exhibit, to show, to display" },
          { la: "petō, petere, petīvī, petītum", en: "to seek, to aim at, to beg, to beseech, to ask" },
          { la: "premō, premere, pressī, pressum", en: "to press; to press hard, to pursue" },
          { la: "opprimō, opprimere, oppressī, oppressum", en: "to suppress, to overwhelm, to overpower, to check" },
          { la: "vertō, vertere, vertī, versum", en: "to turn; to change" },
          { la: "āvertō, āvertere, āvertī, āversum", en: "to turn away, to avert" },
          { la: "revertō, revertere, revertī, reversum", en: "to turn back" }
        ] },
        { title: "Older nouns (first declension)", items: [
          { la: "agricola, agricolae", note: "m.", en: "farmer" },
          { la: "aqua, aquae", note: "f.", en: "water" },
          { la: "cūra, cūrae", note: "f.", en: "care, attention, caution, anxiety" },
          { la: "fāma, fāmae", note: "f.", en: "rumor, report; fame, reputation" },
          { la: "fīlia, fīliae", note: "f.", en: "daughter" },
          { la: "hōra, hōrae", note: "f.", en: "hour, time" },
          { la: "littera, litterae", note: "f.", en: "a letter of the alphabet" },
          { la: "litterae, litterārum", note: "f. (pl.)", en: "a letter (one that is written and sent); literature" },
          { la: "nauta, nautae", note: "m.", en: "sailor" },
          { la: "poēta, poētae", note: "m.", en: "poet" },
          { la: "porta, portae", note: "f.", en: "gate, entrance, door" },
          { la: "puella, puellae", note: "f.", en: "girl" },
          { la: "rēgīna, rēgīnae", note: "f.", en: "queen" }
        ] },
        { title: "Older nouns (second declension)", items: [
          { la: "ager, agrī", note: "m.", en: "field, farm" },
          { la: "amīcus, amīcī (m.), and amīca, amīcae (f.)", en: "friend" },
          { la: "animus, animī", note: "m.", en: "soul, spirit, mind" },
          { la: "annus, annī", note: "m.", en: "year" },
          { la: "dōnum, dōnī", note: "n.", en: "gift, present" },
          { la: "fīlius, fīliī", note: "m.", en: "son" },
          { la: "liber, librī", note: "m.", en: "book (not <i>līber</i>, “free”)" },
          { la: "magister, magistrī (m.); magistra, magistrae (f.)", en: "teacher" },
          { la: "oculus, oculī", note: "m.", en: "eye" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" },
          { la: "verbum, verbī", note: "n.", en: "word" },
          { la: "vir, virī", note: "m.", en: "man, hero" }
        ] },
        { title: "Older nouns (third declension)", items: [
          { la: "amor, amōris", note: "m.", en: "love" },
          { la: "animal, animālis", note: "n.", en: "a living creature, animal" },
          { la: "ars, artis", note: "f.", en: "art, skill, craft" },
          { la: "auctor, auctōris", note: "m.", en: "increaser, author, originator" },
          { la: "carmen, carminis", note: "n.", en: "song, poem" },
          { la: "corpus, corporis", note: "n.", en: "body" },
          { la: "ignis, ignis", note: "m.", en: "fire" },
          { la: "labor, labōris", note: "m.", en: "labor, work, toil; a work, production" },
          { la: "mare, maris", note: "n.", en: "sea" },
          { la: "māter, mātris", note: "f.", en: "mother" },
          { la: "mēns, mentis", note: "f.", en: "mind, thought, intention" },
          { la: "mōns, montis", note: "m.", en: "mountain" },
          { la: "nāvis, nāvis", note: "f.", en: "ship, boat" },
          { la: "nēmō, nūllīus, nēminī, nēminem, nūllō, (or) nūllā", note: "m./f.", en: "no one, nobody (“of no one” and “from no one” are borrowed from <i>nūllus</i>)" },
          { la: "nōmen, nōminis", note: "n.", en: "name" },
          { la: "pars, partis", note: "f.", en: "part, share; direction" },
          { la: "pater, patris", note: "m.", en: "father" },
          { la: "pāx, pācis", note: "f.", en: "peace" },
          { la: "rēx, rēgis", note: "m.", en: "king" },
          { la: "tempus, temporis", note: "n.", en: "time; occasion, opportunity" },
          { la: "urbs, urbis", note: "f.", en: "city" }
        ] },
        { title: "Older nouns (fourth declension)", items: [
          { la: "manus, manūs", note: "f.", en: "hand; handwriting; band" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "aequus, aequa, aequum", en: "level, even; calm; equal, just; favorable" },
          { la: "bonus, bona, bonum", en: "good, kind" },
          { la: "doctus, docta, doctum", en: "taught, learned, skilled" },
          { la: "longus, longa, longum", en: "long" },
          { la: "magnus, magna, magnum", en: "large, great; important" },
          { la: "malus, mala, malum", en: "bad, wicked, evil" },
          { la: "mīlle", note: "indecl. adj.", en: "a thousand (M)" },
          { la: "multus, multa, multum", en: "much, many (<i>multa</i>: many things, much)" },
          { la: "omnis, omne", en: "every, all" },
          { la: "potēns, (gen.) potentis", en: "able, powerful, mighty, strong" }
        ] },
        { title: "Older pronouns", items: [
          { la: "quis? quid?", en: "who? whose? whom? what? which?" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "(re)maneō, (re)manēre, (re)mānsī, (re)mānsum", en: "to remain, to stay, to abide, to continue" },
          { la: "agō, agere, ēgī, āctum", en: "to drive, to lead, to do, to act; to pass, to spend (life or time)" },
          { la: "āmittō, āmittere, āmīsī, āmissum", en: "to send away; to lose, to let go" },
          { la: "amō, amāre, amāvī, amātum", en: "to love, to like" },
          { la: "audeō, audēre, ausus sum", en: "to dare (its present, imperfect and future go like <i>moneō</i>)" },
          { la: "audiō, audīre, audīvī, audītum", en: "to hear, to listen to" },
          { la: "capiō, capere, cēpī, captum", en: "to take, to capture, to seize, to get" },
          { la: "currō, currere, cucurrī, cursum", en: "to run, to rush, to move quickly" },
          { la: "dēfendō, dēfendere, dēfendī, dēfēnsum", en: "to ward off; to defend, to protect" },
          { la: "dēlectō, dēlectāre, dēlectāvī, dēlectātum", en: "to delight, to charm, to please" },
          { la: "dīcō, dīcere, dīxī, dictum", en: "to say, to tell, to speak; to name, to call" },
          { la: "discēdō, discēdere, discessī, discessum", en: "to go away, to depart" },
          { la: "discō, discere, didicī", en: "to learn (only three principal parts)" },
          { la: "dō, dare, dedī, datum", en: "to give, to offer" },
          { la: "doceō, docēre, docuī, doctum", en: "to teach" },
          { la: "dūcō, dūcere, dūxī, ductum", en: "to lead; to consider, to regard; to prolong" },
          { la: "exspectō, exspectāre, exspectāvī, exspectātum", en: "to look for, to expect, to await" },
          { la: "fugiō, fugere, fūgī, fugitūrum", en: "to flee, to hurry away; to escape, to go into exile; to avoid, to shun" },
          { la: "habeō, habēre, habuī, habitum", en: "to have, to hold, to possess; to consider, to regard" },
          { la: "inveniō, invenīre, invēnī, inventum", en: "to come upon, to find, to discover" },
          { la: "labōrō, labōrāre, labōrāvī, labōrātum", en: "to labor, to work; to be in distress" },
          { la: "laudō, laudāre, laudāvī, laudātum", en: "to praise" },
          { la: "legō, legere, lēgī, lēctum", en: "to pick out, to choose, to read" },
          { la: "mittō, mittere, mīsī, missum", en: "to send, to let go" },
          { la: "moneō, monēre, monuī, monitum", en: "to remind, to advise, to warn" },
          { la: "nāvigō, nāvigāre, nāvigāvī, nāvigātum", en: "to sail, to navigate" },
          { la: "parō, parāre, parāvī, parātum", en: "to prepare, to provide; to get, to obtain" },
          { la: "possum, posse, potuī", en: "to be able, can, could, to have power" },
          { la: "sciō, scīre, scīvī, scītum", en: "to know" },
          { la: "scrībō, scrībere, scrīpsī, scrīptum", en: "to write, to compose" },
          { la: "servō, servāre, servāvī, servātum", en: "to preserve, to save, to keep, to guard" },
          { la: "stō, stāre, stetī, statum", en: "to stand, to stand still; to stand firm (first conjugation, but the third part is <i>stetī</i>)" },
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist" },
          { la: "teneō, tenēre, tenuī, tentum", en: "to hold, to keep, to possess, to restrain" },
          { la: "timeō, timēre, timuī", en: "to fear, to be afraid (of)" },
          { la: "valeō, valēre, valuī, valitūrum", en: "to be strong, to have power; to be well" },
          { la: "veniō, venīre, vēnī, ventum", en: "to come, to arrive" },
          { la: "videō, vidēre, vīdī, vīsum", en: "to see; to observe, to understand" },
          { la: "vīvō, vīvere, vīxī, vīctum", en: "to live" },
          { la: "vocō, vocāre, vocāvī, vocātum", en: "to call, to summon" }
        ] },
        { title: "Older little words", items: [
          { la: "ā / ab (+abl.)", en: "from, away from; by (<i>ab</i> before a vowel or h)" },
          { la: "ad", note: "preposition (takes the accusative)", en: "to, up to, near to" },
          { la: "bene", en: "well, satisfactorily, quite" },
          { la: "cum", note: "preposition (takes the ablative)", en: "with (on the end of <i>mē</i>, <i>tē</i>, <i>sē</i>, <i>nōbīs</i>, <i>vōbīs</i>: <i>sēcum</i>)" },
          { la: "dē", note: "preposition (takes the ablative)", en: "down from, from; about, concerning" },
          { la: "heri", en: "yesterday" },
          { la: "hodiē", en: "today" },
          { la: "in", note: "preposition (+ abl.)", en: "in, on" },
          { la: "in", note: "preposition (+ acc.)", en: "into, toward; against" },
          { la: "nōn", en: "not" },
          { la: "numquam", en: "never" },
          { la: "nunc", en: "now, at present" },
          { la: "saepe", en: "often" },
          { la: "semper", en: "always" },
          { la: "tamen", en: "nevertheless, still" },
          { la: "tum", en: "then, at that time" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
