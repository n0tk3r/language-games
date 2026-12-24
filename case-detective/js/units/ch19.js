/*!
 * Case Detective: the case files of Wheelock's chapter 19 (8th grade, Latin II), unit "19" (2.22).
 *
 * This file is DATA ONLY. It sets window.CD_UNITS["19"] and has no other effect. The game loads it when an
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
 * CD_UNITS["19"] = {
 *   chapter: 19, grade: 8, title, bookTitle,     // bookTitle: Wheelock's own chapter title
 *   method:   [{ title, text }] x3,
 *   wordList: { intro, groups: [{ title, items: [{ la, note?, en }] }] },
 *   files: [
 *     c19-pass       1  the perfect passive: laudātus sum, laudātus es, laudātus est ...
 *     c19-agree      2  the participle agrees with the subject: laudātus, laudāta, laudātum ...
 *     c19-plup       3  the pluperfect and the future perfect passive: laudātus eram, laudātus erō
 *     c19-parts      4  the fourth part of the third, third -iō and fourth conjugations: āctus, captus, audītus
 *     c19-quis       5  the interrogative pronoun quis, quid
 *     c19-which      6  the interrogative adjective quī? quae? quod?
 *     c19-words      7  the chapter's words
 *     c19-final      8  the chapter mixed
 *   ]
 * }
 * No jobs and no charts of its own (a casebook of grade 8 opens with chapter 18's declension charts). Files 1 to 4
 * and 8 name the Notebook chart c19-perfect-passive, file 5 c19-quis-quid, file 6 c19-qui-adj (notebook: ...);
 * file 7 names none.
 *
 * Words: chapters 1 to 19 of the vocabulary file only. Every lemma is a headword of that file letter for letter.
 * Every Latin card and every Latin word of a text is a real form of a word of chapters 1 to 19, macrons as the
 * book prints them. The perfect passive system: the participle, from the verb's own fourth part, with a form of
 * sum (laudātus sum, laudātus eram, laudātus erō), only of a verb that takes an object; no perfect passive
 * infinitive, no participle alone beside a noun; the present-system passive only of the first and second
 * conjugations (chapter 18).
 * The perfect passive in a sentence is ONE word of two: ppv(form, lemma, gloss), tag "perfect passive", its lemma
 * the active verb's headword, its gloss the English of that form in that sentence ("was praised" or "has been
 * praised", "had been praised", "will have been praised"; with its person where no subject word stands). Where the
 * participle alone is asked, it is its own word, pt(form, lemma, "praised") (tag "participle"), and the form of sum
 * its own word, v("est", "sum", "was"). The present-system passive: pv(form, lemma, gloss), tag "passive".
 * The interrogative pronoun: qs(form, role, gloss), lemma "quis", its gloss by its case ("who?", "what?", "whose?",
 * "to whom?", "whom?", "by whom?"). The interrogative adjective: qa(form, role, gloss, noun), lemma "quī?", tag
 * "describes X" (X its noun as it stands). The relative: REL(form, role, gloss, antecedent), lemma "quī", as
 * js/units/ch17.js tags it.
 * A chart question: chart(title, list, gap, { caption, tense, verb }), tense "perfpass", "pluppass" or "futppass",
 * verb the id of the active verb in js/verbs.js; its rows the masculine forms.
 * Option keys. A Latin card's key is its form, or the words it shows (latin: true). An English card on the
 * interrogative pronoun is keyed by the case its English says.
 * Word: { w, r, lemma, g, t?, after?, tag? } as in data.js. A preposition has r: null. Tags: "subject" (the subject
 * of a passive verb), "passive", "perfect passive", "participle", "describes X", "points back to X".
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* lemma (the headword of the vocabulary file) -> a short meaning; it never gives the job away. One English for
     one word in a sentence (plan 1.2): gravis "heavy" (or "serious, important", given where the sentence asks),
     iam "already" (or "now"), nisi "except", lūdus "game" (or "school"), clārus "famous" of a person */
  var LEX = {
    "argūmentum": "proof", "auctor": "author", "beneficium": "kindness", "familia": "family", "Graecia": "Greece",
    "iūdex": "judge", "iūdicium": "judgment, decision", "scelus": "crime", "certus": "sure, certain", "gravis": "heavy",
    "immortālis": "immortal", "cārus": "dear",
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
    "mare": "sea", "remedium": "cure, remedy", "libellus": "little book", "nēmō": "no one", "senex": "old man", "uxor": "wife",
    "medicus": "doctor", "Graecus": "Greek", "vērus": "true",
    "hic": "this"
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
  /** (2.22) the participle alone, where it is asked (the agreement gaps): its gloss the participle's English ("praised");
      the form of sum beside it is its own word, v("est", "sum", "was") */
  function pt(form, lemma, gloss) { return v(form, lemma, gloss, { tag: "participle" }); }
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
  /* (2.22) the time words of these files: heri (chapter 5), crās (chapter 5), iam (chapter 19: “already” here) */
  function HERI(capital) { return x(cap("heri", capital), "heri", "yesterday"); }
  function CRAS(capital) { return x(cap("crās", capital), "crās", "tomorrow"); }
  function IAM(capital, gloss) { return x(cap("iam", capital), "iam", gloss || "already"); }
  /** the relative quī, quae, quod, as js/units/ch17.js: its role is its OWN case in its own clause, its gloss the
      English of this form in this sentence, its tag the antecedent as it stands (“points back to Puerum”) */
  function REL(form, role, gloss, antecedent, extra) { return ext({ w: form, r: role, lemma: "quī", g: gloss, tag: "points back to " + antecedent }, extra); }
  /** (2.22) the interrogative pronoun quis, quid: it stands alone; its role is its case, its gloss the English of this
      form ("who?", "what?", "whose?", "to whom?", "whom?", "by whom?") */
  function qs(form, role, gloss, extra) { return pr(form, role, "quis", gloss, extra); }
  /** (2.22) the interrogative adjective quī? quae? quod?: it goes with a noun and agrees with it; its role is its case,
      its gloss "which?" or "what?", its tag the noun as it stands (“describes librum”) */
  function qa(form, role, gloss, noun, extra) { return A(pr(form, role, "quī?", gloss, extra), noun); }
  function forms(list) { return list.map(function (f) { return { k: f, label: f, latin: true }; }); }
  /* English cards on the interrogative pronoun, keyed by the case each says: [case, English] (“whose?” gen, “who?”
     nom, “whom?” acc, “to whom?” dat), never two of one case on one question, as js/units/ch17.js keys them */
  function english(list) { return list.map(function (p) { return { k: p[0], label: p[1] }; }); }
  var GAP_PROMPT = " Which form fills the gap?";
  /* (2.21) a chart of one verb in one tense, one row empty, as js/units/ch12.js makes it; extra: its caption (the
     title as plain text), its tense ("perfpass", "pluppass", "futppass" in this unit) and the active verb's id in
     js/verbs.js; every row the masculine form (2.22) */
  var WHO = { "1s": "I", "2s": "you (sg.)", "3s": "he / she / it", "1p": "we", "2p": "you (pl.)", "3p": "they" };
  var ROW = { "1s": "1st person singular", "2s": "2nd person singular", "3s": "3rd person singular", "1p": "1st person plural", "2p": "2nd person plural", "3p": "3rd person plural" };
  function chart(title, list, gap, extra) {
    return ext({ title: title, rows: ["1s", "2s", "3s", "1p", "2p", "3p"].map(function (p, i) {
      var r = { p: p, who: WHO[p], label: ROW[p], form: list[i] };
      if (p === gap) { r.gap = true; }
      return r;
    }) }, extra);
  }

  /* ------------------------------------------------------------------ files */
  var FILES = [
    /* ============================ FILE 1 ============================ */
    {
      id: "c19-pass", n: 1, title: "Was Praised: laudātus est", notebook: "c19-perfect-passive",
      blurb: "Laudātur: is praised. Laudātus est: was praised.",
      briefing: [
        { mood: "wave",
          say: "In this chapter the <b>participle</b>, made from the fourth part, stands with a form of <i>sum</i>: <i>vir laudātus est</i>, “the man was praised” or “has been praised”." },
        { mood: "point",
          say: "Here <i>est</i> beside the participle says “was” or “has been”: <i>vir laudātur</i>, “the man is praised”; <i>vir laudātus est</i>, “the man was praised”." },
        { mood: "think", show: "recap",
          say: "The perfect passive: <i>laudātus sum, laudātus es, laudātus est; laudātī sumus, laudātī estis, laudātī sunt</i>. The participle comes from <i>laudātum</i>." },
        { mood: "point", point: "notebook", chart: "c19-perfect-passive",
          say: "The perfect passive of <i>laudō</i> is the first column of the chart in your <b>Notebook</b>." },
        { mood: "search",
          say: "Let’s find each form, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "laudātus sum “I was praised, I have been praised”" },
          { k: "verb", text: "laudātus, -a, -um est “he / she / it was praised …”" },
          { k: "verb", text: "laudātī sunt “they were praised …”" },
          { k: "verb", text: "laudātur “he / she / it is praised”: present" },
          { k: "verb", text: "laudāvit “he / she / it praised”: active" }
        ]
      },
      questions: [
        { id: "c19-pass-1", type: "choice", shuffle: true,
          prompt: "Which is the fourth part of <i>iuvō</i>, “help”?",
          options: forms(["iūtum", "iūnctum", "iactum", "iūvī"]), answer: "iūtum",
          whyNot: {
            "iūnctum": "<i>Iūnctum</i> is the fourth part of <i>iungō</i>, “join”: its participle <i>iūnctus</i> means “joined”.",
            "iactum": "<i>Iactum</i> is the fourth part of <i>iaciō</i>, “throw”: its participle <i>iactus</i> means “thrown”.",
            "iūvī": "<i>Iūvī</i> is the third part of <i>iuvō</i>, the active perfect: “I helped”. The fourth part comes after it."
          },
          clues: [
            { say: "The third part of <i>iuvō</i> is <i>iūvī</i>. The fourth comes after it.", eliminates: "iūvī" },
            { say: "Every part of <i>iuvō</i> begins with <i>iu-</i> or <i>iū-</i>.", eliminates: "iactum" }
          ],
          why: "<i>Iuvō, iuvāre, iūvī,</i> <b>iūtum</b>: not <b>-ātum</b>, so it must be learned. From it comes the participle <i>iūtus</i>, “helped”." },
        { id: "c19-pass-2", type: "choice", shuffle: true, gap: true,
          prompt: "“I <u>was blamed</u> by the teacher.”" + GAP_PROMPT,
          words: [AB("Ā"), n("magistrō", "agent", "magister"), T(P(ppv("culpātus sum", "culpō", "I was blamed"), "."))],
          translation: "I <b>was blamed</b> by the teacher.",
          options: forms(["culpātus sum", "culpor", "culpātus eram", "culpāvī"]), answer: "culpātus sum",
          whyNot: {
            "culpor": "<i>Culpor</i> ends in <b>-or</b>: the present passive, “I am blamed”. The English says “was blamed”.",
            "culpātus eram": "<i>Eram</i> beside the participle makes the pluperfect: “I had been blamed”.",
            "culpāvī": "<i>Culpāvī</i> ends in <b>-ī</b>: the active perfect, “I blamed”. Here I do not blame; I was blamed."
          },
          clues: [
            { say: "“Was blamed”, not “had been blamed”: not <i>eram</i>.", eliminates: "culpātus eram" },
            { say: "I receive the blame here: not the active perfect.", eliminates: "culpāvī" }
          ],
          why: "“I was blamed”: the participle <i>culpātus</i>, from <i>culpātum</i>, with <i>sum</i>. Here <i>sum</i> beside it says “I was” or “I have been”." },
        { id: "c19-pass-3", type: "choice", shuffle: true, gap: true,
          prompt: "“You (sg.) <u>were helped</u> by friends.”" + GAP_PROMPT,
          words: [AB("Ab"), n("amīcīs", "agent", "amīcus"), T(P(ppv("iūtus es", "iuvō", "you (sg.) were helped"), "."))],
          translation: "You (sg.) <b>were helped</b> by friends.",
          options: forms(["iūtus es", "iuvāris", "iuvābāris", "iūtus erās"]), answer: "iūtus es",
          whyNot: {
            "iuvāris": "<i>Iuvāris</i> ends in <b>-ris</b>: the present passive, “you (sg.) are helped”. The English says “were helped”.",
            "iuvābāris": "<i>Iuvābāris</i> has the tense sign <i>-bā-</i>: the imperfect passive, “you (sg.) were being helped”.",
            "iūtus erās": "<i>Erās</i> beside the participle makes the pluperfect: “you (sg.) had been helped”."
          },
          clues: [
            { say: "“Were helped”, not “were being helped”: no tense sign <i>-bā-</i>.", eliminates: "iuvābāris" },
            { say: "“Were helped”, not “had been helped”: not <i>erās</i>.", eliminates: "iūtus erās" }
          ],
          why: "“You (sg.) were helped”: the participle <i>iūtus</i>, from the fourth part <i>iūtum</i>, with <i>es</i>. Here <i>es</i> beside it says “were” or “have been”." },
        { id: "c19-pass-4", type: "choice", shuffle: true,
          prompt: "Which sentence says “Your (sg.) sister was loved”?",
          options: forms(["Soror tua amāta est.", "Soror tua cāra est.", "Soror tua amātur.", "Soror tua amāvit."]), answer: "Soror tua amāta est.",
          whyNot: {
            "Soror tua cāra est.": "<i>Cāra</i> is an adjective, not a participle: with it <i>est</i> is “is”, “your (sg.) sister is dear”.",
            "Soror tua amātur.": "<i>Amātur</i> ends in <b>-tur</b>: the present passive, “your (sg.) sister is loved”.",
            "Soror tua amāvit.": "<i>Amāvit</i> is the active perfect: “your (sg.) sister loved”. There she does the loving."
          },
          clues: [
            { say: "“Was loved” comes from a verb, not from the adjective <i>cāra</i>, “dear”.", eliminates: "Soror tua cāra est." },
            { say: "Your (sg.) sister receives the love: not the active <i>amāvit</i>.", eliminates: "Soror tua amāvit." }
          ],
          why: "An adjective with <i>est</i> says “is”: <i>cāra est</i>, “is dear”. Here the participle <i>amāta</i>, from <i>amātum</i>, with <i>est</i> says “was loved”." },
        { id: "c19-pass-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The family <u>has</u> already <u>been helped</u>.”" + GAP_PROMPT,
          words: [S(n("Familia", "nom", "familia")), IAM(), T(P(ppv("iūta est", "iuvō", "has been helped"), "."))],
          translation: "The family <b>has</b> already <b>been helped</b>.",
          options: forms(["iūta est", "iuvātur", "iūtae sunt", "iūvit"]), answer: "iūta est",
          whyNot: {
            "iuvātur": "<i>Iuvātur</i> ends in <b>-tur</b>: the present passive, “is helped”. The English says “has been helped”.",
            "iūtae sunt": "<i>Iūtae sunt</i> is the feminine of several: “they have been helped”. <i>Familia</i> is one household.",
            "iūvit": "<i>Iūvit</i> is the active perfect: “has helped”. Then the family would do the helping."
          },
          clues: [
            { say: "One family: not <i>sunt</i>, which is for several.", eliminates: "iūtae sunt" },
            { say: "The family receives the help: not the active <i>iūvit</i>.", eliminates: "iūvit" }
          ],
          why: "“Has been helped”: the participle <i>iūta</i>, feminine like <i>familia</i>, with <i>est</i>. Here <i>est</i> beside it says “has been” or “was”." },
        { id: "c19-pass-6", type: "choice", shuffle: true,
          prompt: "Which form fills the empty row of this chart of <i>appellō, appellāre</i>, “name”?",
          chart: chart("The <b>perfect passive</b> of <i>appellō</i>", ["appellātus sum", "appellātus es", "appellātus est", "appellātī sumus", "appellātī estis", "appellātī sunt"], "1s",
            { caption: "The perfect passive of appellō", tense: "perfpass", verb: "ch14-appello" }),
          options: forms(["appellātus sum", "appellor", "appellāvī", "appellātus eram"]), answer: "appellātus sum",
          whyNot: {
            "appellor": "<i>Appellor</i> ends in <b>-or</b>: the present passive, “I am named”. Every row of this chart is the perfect passive.",
            "appellāvī": "<i>Appellāvī</i> ends in <b>-ī</b>: the active perfect, “I named”. Every row of this chart is passive.",
            "appellātus eram": "<i>Eram</i> beside the participle makes the pluperfect: “I had been named”."
          },
          clues: [
            { say: "Every other row is two words: the participle and a form of <i>sum</i>.", eliminates: "appellāvī" },
            { say: "The other rows have <i>es</i>, <i>est</i>, <i>sumus</i>: the present of <i>sum</i>.", eliminates: "appellātus eram" }
          ],
          why: "The perfect passive is the participle with the present of <i>sum</i>. “I” takes <i>sum</i>: <b>appellātus sum</b>, “I was named, I have been named”." },
        { id: "c19-pass-7", type: "choice", shuffle: true, gap: true,
          prompt: "“We <u>have been loved</u> by the poet.”" + GAP_PROMPT,
          words: [AB("Ā"), n("poētā", "agent", "poēta"), T(P(ppv("amātī sumus", "amō", "we have been loved"), "."))],
          translation: "We <b>have been loved</b> by the poet.",
          options: forms(["amātī sumus", "amāmur", "amābāmur", "amātī erāmus"]), answer: "amātī sumus",
          whyNot: {
            "amāmur": "<i>Amāmur</i> ends in <b>-mur</b>: the present passive, “we are loved”. The English says “have been loved”.",
            "amābāmur": "<i>Amābāmur</i> has the tense sign <i>-bā-</i>: the imperfect passive, “we were being loved”.",
            "amātī erāmus": "<i>Erāmus</i> beside the participle makes the pluperfect: “we had been loved”."
          },
          clues: [
            { say: "“Have been loved”, not “were being loved”: no tense sign <i>-bā-</i>.", eliminates: "amābāmur" },
            { say: "“Have been”, not “had been”: not <i>erāmus</i>.", eliminates: "amātī erāmus" }
          ],
          why: "“We have been loved”: the participle <i>amātī</i> with <i>sumus</i>. Here <i>sumus</i> beside it says “have been” or “were”: both are right." },
        { id: "c19-pass-8", type: "choice", shuffle: true,
          prompt: "Which form means “they were warned”?",
          options: forms(["monitī sunt", "monentur", "monēbantur", "monitī erant"]), answer: "monitī sunt",
          whyNot: {
            "monentur": "<i>Monentur</i> ends in <b>-ntur</b>: the present passive, “they are warned”.",
            "monēbantur": "<i>Monēbantur</i> has the tense sign <i>-ba-</i>: the imperfect passive, “they were being warned”.",
            "monitī erant": "<i>Erant</i> beside the participle makes the pluperfect: “they had been warned”."
          },
          clues: [
            { say: "“Were warned”, not “are warned”: not the present passive <b>-ntur</b>.", eliminates: "monentur" },
            { say: "“Were warned”, not “had been warned”: not <i>erant</i>.", eliminates: "monitī erant" }
          ],
          why: "The fourth part of <i>moneō</i> is <i>monitum</i>: the participle <i>monitī</i> with <i>sunt</i>, <b>monitī sunt</b>, “they were warned” or “have been warned”." },
        { id: "c19-pass-9", type: "choice", shuffle: true, gap: true,
          prompt: "“You (pl.) <u>have been taught</u> by a good teacher.”" + GAP_PROMPT,
          words: [AB("Ā"), n("magistrā", "agent", "magister"), A(n("bonā", "abl", "bonus"), "magistrā"), T(P(ppv("doctī estis", "doceō", "you (pl.) have been taught"), "."))],
          translation: "You (pl.) <b>have been taught</b> by a good teacher.",
          options: forms(["doctī estis", "docēminī", "docēbāminī", "doctī erātis"]), answer: "doctī estis",
          whyNot: {
            "docēminī": "<i>Docēminī</i> ends in <b>-minī</b>: the present passive, “you (pl.) are taught”.",
            "docēbāminī": "<i>Docēbāminī</i> has the tense sign <i>-bā-</i>: the imperfect passive, “you (pl.) were being taught”.",
            "doctī erātis": "<i>Erātis</i> beside the participle makes the pluperfect: “you (pl.) had been taught”."
          },
          clues: [
            { say: "“Have been taught”, not “are taught”: not the present passive <b>-minī</b>.", eliminates: "docēminī" },
            { say: "“Have been”, not “had been”: not <i>erātis</i>.", eliminates: "doctī erātis" }
          ],
          why: "The fourth part of <i>doceō</i> is <i>doctum</i>: <b>doctī estis</b>. <i>Doctus</i> is also the adjective “learned”; with <i>ā magistrā</i> it is the perfect passive." },
        { id: "c19-pass-10", type: "choice", shuffle: true,
          prompt: "Which form fills the empty row of this chart of <i>teneō, tenēre</i>, “hold”?",
          chart: chart("The <b>perfect passive</b> of <i>teneō</i>", ["tentus sum", "tentus es", "tentus est", "tentī sumus", "tentī estis", "tentī sunt"], "1p",
            { caption: "The perfect passive of teneō", tense: "perfpass", verb: "ch14-teneo" }),
          options: forms(["tentī sumus", "tenuimus", "tentī erāmus", "tentī erimus"]), answer: "tentī sumus",
          whyNot: {
            "tenuimus": "<i>Tenuimus</i> is the active perfect, “we held”. Every row of this chart is passive: the participle and <i>sum</i>.",
            "tentī erāmus": "<i>Erāmus</i> beside the participle makes the pluperfect: “we had been held”.",
            "tentī erimus": "<i>Erimus</i> beside the participle makes the future perfect: “we will have been held”."
          },
          clues: [
            { say: "Every row is two words: the participle and a form of <i>sum</i>.", eliminates: "tenuimus" },
            { say: "The other rows have <i>sum</i>, <i>es</i>, <i>est</i>: the present of <i>sum</i>.", eliminates: "tentī erimus" }
          ],
          why: "The fourth part of <i>teneō</i> is <i>tentum</i>: the participle <i>tentī</i> with <i>sumus</i>, <b>tentī sumus</b>, “we were held, we have been held”." },
        { id: "c19-pass-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The sons <u>were called</u> yesterday.”" + GAP_PROMPT,
          words: [S(n("Fīliī", "nom", "fīlius")), HERI(), T(P(ppv("vocātī sunt", "vocō", "were called"), "."))],
          translation: "The sons <b>were called</b> yesterday.",
          options: forms(["vocātī sunt", "vocantur", "vocātī erant", "vocāvērunt"]), answer: "vocātī sunt",
          whyNot: {
            "vocantur": "<i>Vocantur</i> ends in <b>-ntur</b>: the present passive, “they are called”. The English says “were called”.",
            "vocātī erant": "<i>Erant</i> beside the participle makes the pluperfect: “they had been called”.",
            "vocāvērunt": "<i>Vocāvērunt</i> is the active perfect: “they called”. Then the sons would do the calling."
          },
          clues: [
            { say: "“Were called”, not “had been called”: not <i>erant</i>.", eliminates: "vocātī erant" },
            { say: "The sons receive the call: not the active <i>vocāvērunt</i>.", eliminates: "vocāvērunt" }
          ],
          why: "<i>Fīliī</i> are sons, so the participle ends in <b>-ī</b>: <b>vocātī sunt</b>. Here <i>sunt</i> beside it says “were”." },
        { id: "c19-pass-12", type: "choice", shuffle: true,
          prompt: "Which form means “you (sg.) have been named”?",
          options: forms(["appellātus es", "appellāris", "appellātus erās", "appellāvistī"]), answer: "appellātus es",
          whyNot: {
            "appellāris": "<i>Appellāris</i> ends in <b>-ris</b>: the present passive, “you (sg.) are named”.",
            "appellātus erās": "<i>Erās</i> beside the participle makes the pluperfect: “you (sg.) had been named”.",
            "appellāvistī": "<i>Appellāvistī</i> is the active perfect: “you (sg.) named, have named”. There you do the naming."
          },
          clues: [
            { say: "You (sg.) receive the name: not the active <i>appellāvistī</i>.", eliminates: "appellāvistī" },
            { say: "“Have been”, not “had been”: not <i>erās</i>.", eliminates: "appellātus erās" }
          ],
          why: "The participle <i>appellātus</i> with <i>es</i>: <b>appellātus es</b>, “you (sg.) have been named” or “you (sg.) were named”: one form, two English versions." },
        { id: "c19-pass-13", type: "choice", shuffle: true,
          prompt: "Which sentence says “The queen was called”?",
          options: forms(["Rēgīna vocāta est.", "Rēgīna vocātur.", "Rēgīna vocāta erat.", "Rēgīna vocāvit."]), answer: "Rēgīna vocāta est.",
          whyNot: {
            "Rēgīna vocātur.": "<i>Vocātur</i> ends in <b>-tur</b>: the present passive, “the queen is called”.",
            "Rēgīna vocāta erat.": "<i>Erat</i> beside the participle makes the pluperfect: “the queen had been called”.",
            "Rēgīna vocāvit.": "<i>Vocāvit</i> is the active perfect: “the queen called”. There she does the calling."
          },
          clues: [
            { say: "“Was called”, not “is called”: not the present passive <b>-tur</b>.", eliminates: "Rēgīna vocātur." },
            { say: "“Was called”, not “had been called”: not <i>erat</i>.", eliminates: "Rēgīna vocāta erat." }
          ],
          why: "<i>Rēgīna</i> is a woman, so the participle is <i>vocāta</i>; with <i>est</i>: <b>Rēgīna vocāta est</b>, “The queen was called” or “has been called”." },
        { id: "c19-pass-14", type: "choice", shuffle: true,
          prompt: "<i>Fēmina puerum culpāvit.</i> Which sentence says the same in the <b>passive</b>?",
          options: forms(["Puer ā fēminā culpātus est.", "Fēmina ā puerō culpāta est.", "Puer fēminā culpātus est.", "Puer ā fēminā culpātur."]), answer: "Puer ā fēminā culpātus est.",
          whyNot: {
            "Fēmina ā puerō culpāta est.": "Turned round: the woman was blamed by the boy. The doer and the one blamed changed places.",
            "Puer fēminā culpātus est.": "<i>Fēminā</i> has no <i>ā</i>. Here the doer, a person, stands after <i>ā</i> or <i>ab</i>.",
            "Puer ā fēminā culpātur.": "<i>Culpātur</i> ends in <b>-tur</b>: the present passive, “the boy is blamed”. <i>Culpāvit</i> is the perfect."
          },
          clues: [
            { say: "The one blamed, <i>puerum</i>, becomes the subject: <i>Puer</i>.", eliminates: "Fēmina ā puerō culpāta est." },
            { say: "<i>Culpāvit</i> is the perfect: its passive is the participle with <i>est</i>.", eliminates: "Puer ā fēminā culpātur." }
          ],
          why: "The object <i>puerum</i> becomes the subject <i>Puer</i>; the doer becomes <i>ā fēminā</i>; the participle agrees with <i>Puer</i>: <b>culpātus est</b>." }
      ]
    },
    /* ============================ FILE 2 ============================ */
    {
      id: "c19-agree", n: 2, title: "Agreement: laudāta est", notebook: "c19-perfect-passive",
      blurb: "Laudātus, laudāta, laudātum: whose gender?",
      briefing: [
        { mood: "wave",
          say: "Here the <b>participle</b> goes like <i>magnus</i>: <b>-us, -a, -um</b> for one, <b>-ī, -ae, -a</b> for several. It agrees with the subject: <i>fēmina laudāta est</i>." },
        { mood: "point",
          say: "A thing takes its Latin gender, not the English “it”: <i>pars</i> is feminine, so <i>pars laudāta est</i>; <i>corpus</i> is neuter, so <i>corpus laudātum est</i>." },
        { mood: "think", show: "recap",
          say: "In this chapter a participle in <b>-a</b> has two jobs: with <i>est</i>, the feminine of one; with <i>sunt</i>, the neuter of several: <i>corpora laudāta sunt</i>." },
        { mood: "point", point: "notebook", chart: "c19-perfect-passive",
          say: "Each cell of the chart in your <b>Notebook</b> gives <i>laudātus</i>, then <i>laudāta</i> and <i>laudātum</i> (or <i>laudātae</i>, <i>laudāta</i>)." },
        { mood: "search",
          say: "Find each subject first, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "laudātus est (masculine), laudāta est (feminine)" },
          { k: "verb", text: "laudātum est (a neuter thing) “he / she / it was praised”" },
          { k: "verb", text: "laudātī sunt, laudātae sunt, laudāta sunt “they were praised”" },
          { k: "verb", text: "laudāta est (one, feminine) beside laudāta sunt (several, neuter)" },
          { k: "verb", text: "the form of sum tells: est for one, sunt for several" }
        ]
      },
      questions: [
        { id: "c19-agree-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The king was <u>delighted</u> by the poem.”" + GAP_PROMPT,
          words: [S(n("Rēx", "nom", "rēx")), n("carmine", "means", "carmen"), T(pt("dēlectātus", "dēlectō", "delighted")), P(v("est", "sum", "was"), ".")],
          translation: "The king was <b>delighted</b> by the poem.",
          options: forms(["dēlectātus", "dēlectāta", "dēlectātum", "dēlectātī"]), answer: "dēlectātus",
          whyNot: {
            "dēlectāta": "<i>Dēlectāta</i> ends in <b>-a</b>: the feminine of one, or the neuter of several. <i>Rēx, rēgis</i> is masculine and one.",
            "dēlectātum": "<i>Dēlectātum</i> ends in <b>-um</b>: the neuter of one, or the masculine object form. <i>Rēx</i> is masculine, the subject.",
            "dēlectātī": "<i>Dēlectātī</i> ends in <b>-ī</b>: the masculine of several, or “of” one. <i>Est</i> and <i>rēx</i> say one subject."
          },
          clues: [
            { say: "<i>Est</i>, not <i>sunt</i>: the subject is one.", eliminates: "dēlectātī" },
            { say: "<i>Rēx</i> is a man: the participle is masculine.", eliminates: "dēlectāta" }
          ],
          why: "<i>Rēx, rēgis</i> is masculine, one, and the subject: the participle ends in <b>-us</b>, as <i>magnus</i> does. <b>Dēlectātus</b> <i>est</i>, “was delighted”." },
        { id: "c19-agree-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The city was <u>preserved</u> for a long time.”" + GAP_PROMPT,
          words: [S(n("Urbs", "nom", "urbs")), x("diū", "diū", "for a long time"), T(pt("cōnservāta", "cōnservō", "preserved")), P(v("est", "sum", "was"), ".")],
          translation: "The city was <b>preserved</b> for a long time.",
          options: forms(["cōnservāta", "cōnservātus", "cōnservātum", "cōnservātae"]), answer: "cōnservāta",
          whyNot: {
            "cōnservātus": "<i>Cōnservātus</i> ends in <b>-us</b>: the masculine. <i>Urbs, urbis</i> is feminine, though English says “it”.",
            "cōnservātum": "<i>Cōnservātum</i> is the neuter of one, or the masculine object form. In Latin <i>urbs</i> is feminine.",
            "cōnservātae": "<i>Cōnservātae</i> is the feminine of several, or “of, to” one. <i>Est</i> and <i>urbs</i> say one subject."
          },
          clues: [
            { say: "<i>Est</i>, not <i>sunt</i>: one city.", eliminates: "cōnservātae" },
            { say: "<i>Urbs, urbis</i> is feminine: not the masculine.", eliminates: "cōnservātus" }
          ],
          why: "A thing takes its Latin gender: <i>urbs, urbis</i> is feminine, so the participle ends in <b>-a</b>. <b>Cōnservāta</b> <i>est</i>, “was preserved”." },
        { id: "c19-agree-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy’s name was <u>changed</u>.”" + GAP_PROMPT,
          words: [S(n("Nōmen", "nom", "nōmen")), n("puerī", "gen", "puer"), T(pt("mūtātum", "mūtō", "changed")), P(v("est", "sum", "was"), ".")],
          translation: "The boy’s name was <b>changed</b>.",
          options: forms(["mūtātum", "mūtātus", "mūtātī", "mūtāta"]), answer: "mūtātum",
          whyNot: {
            "mūtātus": "<i>Mūtātus</i> is the masculine, as if it went with <i>puerī</i>. The subject is <i>nōmen, nōminis</i>, neuter.",
            "mūtātī": "<i>Mūtātī</i> is the masculine of several, or “of” one. The name was changed, not the boy: one subject, <i>nōmen</i>.",
            "mūtāta": "<i>Mūtāta</i> ends in <b>-a</b>: the feminine of one, or the neuter of several. <i>Nōmen</i> is neuter and one."
          },
          clues: [
            { say: "<i>Est</i>, not <i>sunt</i>: one subject.", eliminates: "mūtātī" },
            { say: "<i>Nōmen, nōminis</i> is neuter: not the masculine.", eliminates: "mūtātus" }
          ],
          why: "The subject is <i>nōmen, nōminis</i>, neuter; <i>puerī</i> is only “of the boy”. The participle agrees with the subject: <b>mūtātum</b> <i>est</i>." },
        { id: "c19-agree-4", type: "choice", shuffle: true,
          prompt: "Which form of <i>sum</i> completes <i>Signa ā nautā dēmōnstrāta …</i>?",
          options: forms(["sunt", "est", "sumus", "estis"]), answer: "sunt",
          whyNot: {
            "est": "With <i>est</i>, <i>dēmōnstrāta</i> would be the feminine of one. <i>Signa</i>, from <i>signum</i>, are neuter and several.",
            "sumus": "<i>Sumus</i> is “we”. <i>Signa</i> is a noun: it takes the third person, “they”.",
            "estis": "<i>Estis</i> is “you (pl.)”. <i>Signa</i> is a noun: it takes the third person, “they”."
          },
          clues: [
            { say: "<i>Signa</i> is a noun, not “we” or “you”: the third person.", eliminates: "sumus" },
            { say: "<i>Signa</i>, from <i>signum</i>, are several things.", eliminates: "est" }
          ],
          why: "<i>Signa</i> are several and neuter: <i>dēmōnstrāta</i> is the neuter of several, and it takes <b>sunt</b>. Here the form of <i>sum</i> tells the number." },
        { id: "c19-agree-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The boys were <u>helped</u> by the queen.”" + GAP_PROMPT,
          words: [S(n("Puerī", "nom", "puer")), AB("ā"), n("rēgīnā", "agent", "rēgīna"), T(pt("iūtī", "iuvō", "helped")), P(v("sunt", "sum", "were"), ".")],
          translation: "The boys were <b>helped</b> by the queen.",
          options: forms(["iūtī", "iūta", "iūtae", "iūtus"]), answer: "iūtī",
          whyNot: {
            "iūta": "<i>Iūta</i> is the feminine of one, as if it went with <i>rēgīnā</i>, or the neuter of several. <i>Puerī</i> are boys.",
            "iūtae": "<i>Iūtae</i> ends in <b>-ae</b>: the feminine of several, or “of, to” one. <i>Puerī</i> are boys, masculine.",
            "iūtus": "<i>Iūtus</i> is the masculine of one. <i>Sunt</i> and <i>puerī</i> say several."
          },
          clues: [
            { say: "<i>Sunt</i>, not <i>est</i>: several boys.", eliminates: "iūtus" },
            { say: "<i>Rēgīnā</i> is the doer, after <i>ā</i>: the subject is <i>Puerī</i>.", eliminates: "iūta" }
          ],
          why: "The participle agrees with the subject <i>Puerī</i>, not with the doer <i>ā rēgīnā</i>: masculine and several, <b>iūtī</b> <i>sunt</i>." },
        { id: "c19-agree-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The plans were well <u>prepared</u>.”" + GAP_PROMPT,
          words: [S(n("Cōnsilia", "nom", "cōnsilium")), BENE(), T(pt("parāta", "parō", "prepared")), P(v("sunt", "sum", "were"), ".")],
          translation: "The plans were well <b>prepared</b>.",
          options: forms(["parāta", "parātae", "parātī", "parātum"]), answer: "parāta",
          whyNot: {
            "parātae": "<i>Parātae</i> ends in <b>-ae</b>: the feminine of several, or “of, to” one. <i>Cōnsilium, cōnsiliī</i> is neuter.",
            "parātī": "<i>Parātī</i> ends in <b>-ī</b>: the masculine of several, or “of” one. <i>Cōnsilia</i> are neuter.",
            "parātum": "<i>Parātum</i> is the neuter of one, or the masculine object form. <i>Sunt</i> says several."
          },
          clues: [
            { say: "<i>Sunt</i>, not <i>est</i>: several plans.", eliminates: "parātum" },
            { say: "<i>Cōnsilium, cōnsiliī</i> is neuter, like <i>dōnum</i>.", eliminates: "parātī" }
          ],
          why: "<i>Cōnsilia</i> are neuter and several: <b>parāta</b> <i>sunt</i>. Here <b>-a</b> with <i>sunt</i> is the neuter of several, not the feminine of one." },
        { id: "c19-agree-7", type: "choice", shuffle: true,
          prompt: "Which sentence is right Latin?",
          options: forms(["Liber ā puerō amātus est.", "Liber ā puerō amāta est.", "Liber ā puerō amātum est.", "Liber ā puerō amātī sunt."]), answer: "Liber ā puerō amātus est.",
          whyNot: {
            "Liber ā puerō amāta est.": "<i>Amāta</i> with <i>est</i> is the feminine of one. <i>Liber, librī</i> is masculine, though English says “it”.",
            "Liber ā puerō amātum est.": "<i>Amātum</i> is the neuter of one, or the masculine object form. <i>Liber</i> is masculine and the subject.",
            "Liber ā puerō amātī sunt.": "<i>Amātī sunt</i> is several. <i>Liber</i> is one book."
          },
          clues: [
            { say: "One book: the form of <i>sum</i> is <i>est</i>.", eliminates: "Liber ā puerō amātī sunt." },
            { say: "<i>Liber, librī</i> is masculine, like <i>puer</i>.", eliminates: "Liber ā puerō amāta est." }
          ],
          why: "<i>Liber, librī</i> is masculine and one: <b>amātus est</b>. A thing takes its Latin gender, not the English “it”." },
        { id: "c19-agree-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The states were <u>freed</u>.”" + GAP_PROMPT,
          words: [S(n("Cīvitātēs", "nom", "cīvitās")), T(pt("līberātae", "līberō", "freed")), P(v("sunt", "sum", "were"), ".")],
          translation: "The states were <b>freed</b>.",
          options: forms(["līberātae", "līberātī", "līberāta", "līberātum"]), answer: "līberātae",
          whyNot: {
            "līberātī": "<i>Līberātī</i> is the masculine of several, or “of” one. <i>Cīvitās, cīvitātis</i> is feminine; <b>-ēs</b> does not show it.",
            "līberāta": "<i>Līberāta</i> is the neuter of several, or the feminine of one. <i>Cīvitātēs</i> are feminine and several.",
            "līberātum": "<i>Līberātum</i> is the neuter of one, or the masculine object form. <i>Sunt</i> says several."
          },
          clues: [
            { say: "<i>Sunt</i>, not <i>est</i>: several states.", eliminates: "līberātum" },
            { say: "<i>Cīvitās, cīvitātis</i> is feminine: its entry says so.", eliminates: "līberātī" }
          ],
          why: "<i>Cīvitās, cīvitātis</i> is feminine, and <i>cīvitātēs</i> are several: <b>līberātae</b> <i>sunt</i>. The ending <b>-ēs</b> does not show the gender; the entry does." },
        { id: "c19-agree-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The crime was <u>avoided</u> by the daughter.”" + GAP_PROMPT,
          words: [S(n("Scelus", "nom", "scelus")), AB("ā"), n("fīliā", "agent", "fīlia"), T(pt("vītātum", "vītō", "avoided")), P(v("est", "sum", "was"), ".")],
          translation: "The crime was <b>avoided</b> by the daughter.",
          options: forms(["vītātum", "vītātus", "vītāta", "vītātī"]), answer: "vītātum",
          whyNot: {
            "vītātus": "<i>Vītātus</i> is the masculine, as if <i>scelus</i> went like <i>amīcus</i>. <i>Scelus, sceleris</i> is neuter, like <i>corpus</i>.",
            "vītāta": "<i>Vītāta</i> is the feminine of one, as if it went with <i>fīliā</i>, or the neuter of several. <i>Scelus</i> is neither.",
            "vītātī": "<i>Vītātī</i> is the masculine of several, or “of” one. <i>Est</i> says one subject."
          },
          clues: [
            { say: "<i>Est</i>, not <i>sunt</i>: one crime.", eliminates: "vītātī" },
            { say: "<i>Fīliā</i> is the doer, after <i>ā</i>: the subject is <i>Scelus</i>.", eliminates: "vītāta" }
          ],
          why: "<i>Scelus, sceleris</i> is a neuter of the third declension, like <i>corpus</i>, not a word like <i>amīcus</i>: <b>vītātum</b> <i>est</i>." },
        { id: "c19-agree-10", type: "choice", shuffle: true,
          prompt: "Which form of <i>sum</i> completes <i>Puella ā magistrā monita …</i>?",
          options: forms(["est", "sunt", "sumus", "estis"]), answer: "est",
          whyNot: {
            "sunt": "With <i>sunt</i>, <i>monita</i> would be the neuter of several. <i>Puella</i> is one girl.",
            "sumus": "<i>Sumus</i> is “we”. <i>Puella</i> is a noun: it takes the third person.",
            "estis": "<i>Estis</i> is “you (pl.)”. <i>Puella</i> is a noun: it takes the third person."
          },
          clues: [
            { say: "<i>Puella</i> is a noun, not “we” or “you”: the third person.", eliminates: "estis" },
            { say: "<i>Puella</i> is one girl.", eliminates: "sunt" }
          ],
          why: "<i>Puella</i> is one and feminine: <i>monita</i> is the feminine of one, and it takes <b>est</b>. Here the form of <i>sum</i> tells the number." },
        { id: "c19-agree-11", type: "choice", shuffle: true, gap: true,
          prompt: "“The gifts were <u>given</u> to the girl.”" + GAP_PROMPT,
          words: [S(n("Dōna", "nom", "dōnum")), n("puellae", "dat", "puella"), T(pt("data", "dō", "given")), P(v("sunt", "sum", "were"), ".")],
          translation: "The gifts were <b>given</b> to the girl.",
          options: forms(["data", "datae", "datī", "datum"]), answer: "data",
          whyNot: {
            "datae": "<i>Datae</i> is the feminine of several, or “of, to” one. <i>Puellae</i> is “to the girl”; the subject <i>dōna</i> is neuter.",
            "datī": "<i>Datī</i> is the masculine of several, or “of” one. <i>Dōna</i> are neuter.",
            "datum": "<i>Datum</i> is the neuter of one, or the masculine object form. <i>Sunt</i> and <i>dōna</i> say several."
          },
          clues: [
            { say: "<i>Sunt</i>, not <i>est</i>: several gifts.", eliminates: "datum" },
            { say: "<i>Puellae</i> is “to the girl”: the subject is <i>Dōna</i>.", eliminates: "datae" }
          ],
          why: "The subject <i>dōna</i> is neuter and several: <b>data</b> <i>sunt</i>. <i>Puellae</i> here is “to the girl”, not the subject." },
        { id: "c19-agree-12", type: "choice", shuffle: true,
          prompt: "Which sentence is right Latin?",
          options: forms(["Terra ā nautā exspectāta est.", "Terra ā nautā exspectātus est.", "Terra ā nautā exspectātum est.", "Terra ā nautā exspectātae sunt."]), answer: "Terra ā nautā exspectāta est.",
          whyNot: {
            "Terra ā nautā exspectātus est.": "<i>Exspectātus</i> is the masculine, as if it went with <i>nautā</i>, a man. The subject is <i>terra</i>, feminine.",
            "Terra ā nautā exspectātum est.": "<i>Exspectātum</i> is the neuter of one, or the masculine object form. <i>Terra</i> is feminine and the subject.",
            "Terra ā nautā exspectātae sunt.": "<i>Exspectātae sunt</i> is several. <i>Terra</i> is one."
          },
          clues: [
            { say: "One land: the form of <i>sum</i> is <i>est</i>.", eliminates: "Terra ā nautā exspectātae sunt." },
            { say: "<i>Nautā</i> is the doer, after <i>ā</i>: the subject is <i>Terra</i>.", eliminates: "Terra ā nautā exspectātus est." }
          ],
          why: "The participle agrees with the subject <i>terra</i>, feminine and one, not with the doer <i>nautā</i>: <b>exspectāta est</b>." }
      ]
    },
    /* ============================ FILE 3 ============================ */
    {
      id: "c19-plup", n: 3, title: "Had Been, Will Have Been", notebook: "c19-perfect-passive",
      blurb: "Laudātus erat, erit: had been, will have been praised.",
      briefing: [
        { mood: "wave",
          say: "The participle also stands with <i>eram</i> and <i>erō</i>: <i>vir laudātus erat</i>, “the man had been praised”; <i>vir laudātus erit</i>, “the man will have been praised”." },
        { mood: "point",
          say: "Here <i>erat</i> beside the participle says “had been”, not “was”; <i>erit</i> says “will have been”, not “will be”. One letter tells <i>erat</i> from <i>erit</i>." },
        { mood: "think", show: "recap",
          say: "Pluperfect: <i>laudātus eram, erās, erat; laudātī erāmus, erātis, erant</i>. Future perfect: <i>laudātus erō, eris, erit; laudātī erimus, eritis, erunt</i>." },
        { mood: "point", point: "notebook", chart: "c19-perfect-passive",
          say: "They are the second and third columns of the chart in your <b>Notebook</b>. Mind <i>erunt</i> beside the active <i>laudāverint</i>." },
        { mood: "search",
          say: "Mind the one letter, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "pluperfect: laudātus eram “I had been praised”" },
          { k: "verb", text: "future perfect: laudātus erō “I will have been praised”" },
          { k: "verb", text: "laudābātur “he / she / it was being praised”: imperfect passive" },
          { k: "verb", text: "laudāverat “he / she / it had praised”: pluperfect active" }
        ]
      },
      questions: [
        { id: "c19-plup-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The sailor <u>had been blamed</u> by the farmer.”" + GAP_PROMPT,
          words: [S(n("Nauta", "nom", "nauta")), AB("ab"), n("agricolā", "agent", "agricola"), T(P(ppv("culpātus erat", "culpō", "had been blamed"), "."))],
          translation: "The sailor <b>had been blamed</b> by the farmer.",
          options: forms(["culpātus erat", "culpāverat", "culpābātur", "culpātus est"]), answer: "culpātus erat",
          whyNot: {
            "culpāverat": "<i>Culpāverat</i> is the active pluperfect, “had blamed”: the sailor would do the blaming. Here he was blamed.",
            "culpābātur": "<i>Culpābātur</i> has the tense sign <i>-bā-</i>: the imperfect passive, “was being blamed”.",
            "culpātus est": "<i>Est</i> beside the participle makes the perfect passive: “was blamed, has been blamed”."
          },
          clues: [
            { say: "“Had been blamed”: the participle with a form of <i>sum</i>.", eliminates: "culpābātur" },
            { say: "“Had been”, not “has been”: not <i>est</i>.", eliminates: "culpātus est" }
          ],
          why: "<i>Erat</i> beside the participle says “had been”: <b>culpātus erat</b>, “had been blamed”. The participle stays; the form of <i>sum</i> gives the tense." },
        { id: "c19-plup-2", type: "choice", shuffle: true, gap: true,
          prompt: "“Tomorrow I <u>will have been warned</u> by the queen.”" + GAP_PROMPT,
          words: [CRAS(true), AB("ā"), n("rēgīnā", "agent", "rēgīna"), T(P(ppv("monitus erō", "moneō", "I will have been warned"), "."))],
          translation: "Tomorrow I <b>will have been warned</b> by the queen.",
          options: forms(["monitus erō", "monēbor", "monuerō", "monitus eram"]), answer: "monitus erō",
          whyNot: {
            "monēbor": "<i>Monēbor</i> has the tense sign <i>-bo-</i>: the future passive, “I will be warned”, not “will have been”.",
            "monuerō": "<i>Monuerō</i> is the active future perfect: “I will have warned”. Here I do not warn; I am the one warned.",
            "monitus eram": "<i>Eram</i> beside the participle makes the pluperfect: “I had been warned”."
          },
          clues: [
            { say: "“Will have been”: the future of <i>sum</i>, not <i>eram</i>.", eliminates: "monitus eram" },
            { say: "I am the one warned: not the active.", eliminates: "monuerō" }
          ],
          why: "<i>Erō</i> beside the participle says “I will have been”: <b>monitus erō</b>, “I will have been warned”. <i>Monēbor</i> is only “I will be warned”." },
        { id: "c19-plup-3", type: "choice", shuffle: true,
          prompt: "Which form means “he / she / it will have been blamed”?",
          options: forms(["culpātus erit", "culpātus erat", "culpābitur", "culpāverit"]), answer: "culpātus erit",
          whyNot: {
            "culpātus erat": "<i>Erat</i>, one letter away, makes the pluperfect: “had been blamed”.",
            "culpābitur": "<i>Culpābitur</i> has the tense sign <i>-bi-</i>: the future passive, “will be blamed”.",
            "culpāverit": "<i>Culpāverit</i> is the active future perfect: “will have blamed”."
          },
          clues: [
            { say: "Beside the participle <i>erit</i> says “will have been”; <i>erat</i>, “had been”.", eliminates: "culpātus erat" },
            { say: "“Will have been blamed”: two words, the participle and <i>sum</i>.", eliminates: "culpābitur" }
          ],
          why: "<i>Erit</i> beside the participle says “will have been”: <b>culpātus erit</b>. One letter tells <i>erit</i> from <i>erat</i>, “had been”." },
        { id: "c19-plup-4", type: "choice", shuffle: true,
          prompt: "Which form fills the empty row of this chart of <i>terreō, terrēre</i>, “frighten”?",
          chart: chart("The <b>pluperfect passive</b> of <i>terreō</i>", ["territus eram", "territus erās", "territus erat", "territī erāmus", "territī erātis", "territī erant"], "1s",
            { caption: "The pluperfect passive of terreō", tense: "pluppass", verb: "ch01-terreo" }),
          options: forms(["territus eram", "terrēbar", "terrueram", "territus sum"]), answer: "territus eram",
          whyNot: {
            "terrēbar": "<i>Terrēbar</i> has the tense sign <i>-ba-</i>: the imperfect passive, “I was being frightened”.",
            "terrueram": "<i>Terrueram</i> is the active pluperfect: “I had frightened”. Every row of this chart is passive.",
            "territus sum": "<i>Sum</i> beside the participle makes the perfect passive: “I was frightened”."
          },
          clues: [
            { say: "Every row is two words: the participle and a form of <i>sum</i>.", eliminates: "terrueram" },
            { say: "The other rows have <i>erās</i>, <i>erat</i>, <i>erant</i>: not <i>sum</i>.", eliminates: "territus sum" }
          ],
          why: "The pluperfect passive is the participle with <i>eram</i>, <i>erās</i>, <i>erat</i> … “I” takes <i>eram</i>: <b>territus eram</b>, “I had been frightened”." },
        { id: "c19-plup-5", type: "choice", shuffle: true, gap: true,
          prompt: "“We <u>had been helped</u> by the boys.”" + GAP_PROMPT,
          words: [AB("Ā"), n("puerīs", "agent", "puer"), T(P(ppv("iūtī erāmus", "iuvō", "we had been helped"), "."))],
          translation: "We <b>had been helped</b> by the boys.",
          options: forms(["iūtī erāmus", "iūverāmus", "iuvābāmur", "iūtī sumus"]), answer: "iūtī erāmus",
          whyNot: {
            "iūverāmus": "<i>Iūverāmus</i> is the active pluperfect: “we had helped”. Here we were the ones helped.",
            "iuvābāmur": "<i>Iuvābāmur</i> has the tense sign <i>-bā-</i>: the imperfect passive, “we were being helped”.",
            "iūtī sumus": "<i>Sumus</i> beside the participle makes the perfect passive: “we were helped”."
          },
          clues: [
            { say: "“Had been”, not “were”: not <i>sumus</i>.", eliminates: "iūtī sumus" },
            { say: "We were the ones helped: not the active.", eliminates: "iūverāmus" }
          ],
          why: "<i>Erāmus</i> beside the participle says “we had been”: <b>iūtī erāmus</b>, “we had been helped”. The participle stays; <i>sum</i> gives the tense." },
        { id: "c19-plup-6", type: "choice", shuffle: true, gap: true,
          prompt: "“You (sg.) <u>will have been taught</u> well by a poet.”" + GAP_PROMPT,
          words: [AB("Ā"), n("poētā", "agent", "poēta"), BENE(), T(P(ppv("doctus eris", "doceō", "you (sg.) will have been taught"), "."))],
          translation: "You (sg.) <b>will have been taught</b> well by a poet.",
          options: forms(["doctus eris", "docēberis", "docueris", "doctus erās"]), answer: "doctus eris",
          whyNot: {
            "docēberis": "<i>Docēberis</i> has the tense sign <i>-be-</i>: the future passive, “you (sg.) will be taught”.",
            "docueris": "<i>Docueris</i> is the active future perfect: “you (sg.) will have taught”. Here you are the one taught.",
            "doctus erās": "<i>Erās</i> beside the participle makes the pluperfect: “you (sg.) had been taught”."
          },
          clues: [
            { say: "“Will have been”, not “had been”: not <i>erās</i>.", eliminates: "doctus erās" },
            { say: "You (sg.) are the one taught: not the active.", eliminates: "docueris" }
          ],
          why: "<i>Eris</i> beside the participle says “you (sg.) will have been”: <b>doctus eris</b>. <i>Doctus</i> is also the adjective “learned”; here the English asks the passive." },
        { id: "c19-plup-7", type: "choice", shuffle: true,
          prompt: "Which form means “you (sg.) had been expected”?",
          options: forms(["exspectātus erās", "exspectātus eris", "exspectāverās", "exspectābāris"]), answer: "exspectātus erās",
          whyNot: {
            "exspectātus eris": "<i>Eris</i> beside the participle makes the future perfect: “you (sg.) will have been expected”.",
            "exspectāverās": "<i>Exspectāverās</i> is the active pluperfect: “you (sg.) had expected”.",
            "exspectābāris": "<i>Exspectābāris</i> has the tense sign <i>-bā-</i>: the imperfect passive, “you (sg.) were being expected”."
          },
          clues: [
            { say: "Beside the participle <i>erās</i> says “had been”; <i>eris</i>, “will have been”.", eliminates: "exspectātus eris" },
            { say: "“Had been expected”: two words, the participle and <i>sum</i>.", eliminates: "exspectābāris" }
          ],
          why: "<i>Erās</i> beside the participle says “you (sg.) had been”: <b>exspectātus erās</b>. One letter tells <i>erās</i> from <i>eris</i>, “will have been”." },
        { id: "c19-plup-8", type: "choice", shuffle: true,
          prompt: "Which sentence says “You (pl.) had been warned by the teacher”?",
          options: forms(["Vōs ā magistrō monitī erātis.", "Vōs ā magistrō monitī estis.", "Vōs ā magistrō monitī eritis.", "Vōs ā magistrō monēbāminī."]), answer: "Vōs ā magistrō monitī erātis.",
          whyNot: {
            "Vōs ā magistrō monitī estis.": "<i>Estis</i> beside the participle makes the perfect passive: “you (pl.) were warned”.",
            "Vōs ā magistrō monitī eritis.": "<i>Eritis</i> beside the participle makes the future perfect: “you (pl.) will have been warned”.",
            "Vōs ā magistrō monēbāminī.": "<i>Monēbāminī</i> has the tense sign <i>-bā-</i>: the imperfect passive, “you (pl.) were being warned”."
          },
          clues: [
            { say: "“Had been warned”: the participle and a form of <i>sum</i>.", eliminates: "Vōs ā magistrō monēbāminī." },
            { say: "“Had been”: <i>erātis</i>, not <i>estis</i>.", eliminates: "Vōs ā magistrō monitī estis." }
          ],
          why: "<i>Erātis</i> beside the participle says “you (pl.) had been”: <b>monitī erātis</b>. Beside it <i>estis</i> says “were”, <i>eritis</i> “will have been”." },
        { id: "c19-plup-9", type: "choice", shuffle: true, gap: true,
          prompt: "“The roses <u>had been loved</u> by the girl.”" + GAP_PROMPT,
          words: [S(n("Rosae", "nom", "rosa")), AB("ā"), n("puellā", "agent", "puella"), T(P(ppv("amātae erant", "amō", "had been loved"), "."))],
          translation: "The roses <b>had been loved</b> by the girl.",
          options: forms(["amātae erant", "amāverant", "amābantur", "amātae sunt"]), answer: "amātae erant",
          whyNot: {
            "amāverant": "<i>Amāverant</i> is the active pluperfect: “they had loved”. The roses would do the loving.",
            "amābantur": "<i>Amābantur</i> has the tense sign <i>-ba-</i>: the imperfect passive, “they were being loved”.",
            "amātae sunt": "<i>Sunt</i> beside the participle makes the perfect passive: “they were loved”."
          },
          clues: [
            { say: "The roses do not love: not the active.", eliminates: "amāverant" },
            { say: "“Had been”, not “were”: not <i>sunt</i>.", eliminates: "amātae sunt" }
          ],
          why: "<i>Erant</i> beside the participle says “they had been”: <b>amātae erant</b>. <i>Rosae</i> are feminine and several, so the participle ends in <b>-ae</b>." },
        { id: "c19-plup-10", type: "choice", shuffle: true,
          prompt: "Which form means “they will have been loved”?",
          options: forms(["amātī erunt", "amātī erant", "amāverint", "amābuntur"]), answer: "amātī erunt",
          whyNot: {
            "amātī erant": "<i>Erant</i> beside the participle makes the pluperfect: “they had been loved”.",
            "amāverint": "<i>Amāverint</i> is one word, the active future perfect: “they will have loved”.",
            "amābuntur": "<i>Amābuntur</i> has the tense sign <i>-bu-</i>: the future passive, “they will be loved”."
          },
          clues: [
            { say: "Beside the participle <i>erunt</i> says “will have been”; <i>erant</i>, “had been”.", eliminates: "amātī erant" },
            { say: "“Will have been loved”: two words, the participle and <i>sum</i>.", eliminates: "amāverint" }
          ],
          why: "<i>Erunt</i>, the future of <i>sum</i>, beside the participle says “they will have been”: <b>amātī erunt</b>. <i>Amāverint</i> is one word, the active." },
        { id: "c19-plup-11", type: "choice", shuffle: true,
          prompt: "Which form fills the empty row of this chart of <i>vocō, vocāre</i>, “call”?",
          chart: chart("The <b>future perfect passive</b> of <i>vocō</i>", ["vocātus erō", "vocātus eris", "vocātus erit", "vocātī erimus", "vocātī eritis", "vocātī erunt"], "2p",
            { caption: "The future perfect passive of vocō", tense: "futppass", verb: "ch01-voco" }),
          options: forms(["vocātī eritis", "vocātī erātis", "vocābiminī", "vocāveritis"]), answer: "vocātī eritis",
          whyNot: {
            "vocātī erātis": "<i>Erātis</i> beside the participle makes the pluperfect: “you (pl.) had been called”.",
            "vocābiminī": "<i>Vocābiminī</i> has the tense sign <i>-bi-</i>: the future passive, “you (pl.) will be called”.",
            "vocāveritis": "<i>Vocāveritis</i> is the active future perfect: “you (pl.) will have called”. Every row here is passive."
          },
          clues: [
            { say: "Every row is two words: the participle and a form of <i>sum</i>.", eliminates: "vocāveritis" },
            { say: "The other rows have <i>erō</i>, <i>eris</i>, <i>erunt</i>: the future of <i>sum</i>.", eliminates: "vocātī erātis" }
          ],
          why: "The future perfect passive is the participle with <i>erō</i>, <i>eris</i>, <i>erit</i> … “You (pl.)” takes <i>eritis</i>: <b>vocātī eritis</b>." },
        { id: "c19-plup-12", type: "choice", shuffle: true, gap: true,
          prompt: "“You (pl.) <u>had</u> already <u>been helped</u> by a doctor.”" + GAP_PROMPT,
          words: [IAM(true), AB("ā"), n("medicō", "agent", "medicus"), T(P(ppv("iūtī erātis", "iuvō", "you (pl.) had been helped"), "."))],
          translation: "You (pl.) <b>had</b> already <b>been helped</b> by a doctor.",
          options: forms(["iūtī erātis", "iūverātis", "iuvābāminī", "iūtī estis"]), answer: "iūtī erātis",
          whyNot: {
            "iūverātis": "<i>Iūverātis</i> is the active pluperfect: “you (pl.) had helped”. Here you were the ones helped.",
            "iuvābāminī": "<i>Iuvābāminī</i> has the tense sign <i>-bā-</i>: the imperfect passive, “you (pl.) were being helped”.",
            "iūtī estis": "<i>Estis</i> beside the participle makes the perfect passive: “you (pl.) were helped”."
          },
          clues: [
            { say: "“Had been”, not “were”: not <i>estis</i>.", eliminates: "iūtī estis" },
            { say: "You (pl.) were the ones helped: not the active.", eliminates: "iūverātis" }
          ],
          why: "<i>Erātis</i> beside the participle says “you (pl.) had been”: <b>iūtī erātis</b>, from the fourth part <i>iūtum</i>." },
        { id: "c19-plup-13", type: "choice", shuffle: true,
          prompt: "Which form means “we will have been named”?",
          options: forms(["appellātī erimus", "appellātī erāmus", "appellābimur", "appellāverimus"]), answer: "appellātī erimus",
          whyNot: {
            "appellātī erāmus": "<i>Erāmus</i> beside the participle makes the pluperfect: “we had been named”.",
            "appellābimur": "<i>Appellābimur</i> has the tense sign <i>-bi-</i>: the future passive, “we will be named”.",
            "appellāverimus": "<i>Appellāverimus</i> is the active future perfect: “we will have named”."
          },
          clues: [
            { say: "Beside the participle <i>erimus</i> says “will have been”; <i>erāmus</i>, “had been”.", eliminates: "appellātī erāmus" },
            { say: "We are the ones named, not the ones naming: not the active.", eliminates: "appellāverimus" }
          ],
          why: "<i>Erimus</i> beside the participle says “we will have been”: <b>appellātī erimus</b>. One letter tells <i>erimus</i> from <i>erāmus</i>." },
        { id: "c19-plup-14", type: "choice", shuffle: true,
          prompt: "Which sentence says “The daughter will have been warned”?",
          options: forms(["Fīlia monita erit.", "Fīlia monēbitur.", "Fīlia monita erat.", "Fīlia monita est."]), answer: "Fīlia monita erit.",
          whyNot: {
            "Fīlia monēbitur.": "<i>Monēbitur</i> has the tense sign <i>-bi-</i>: the future passive, “the daughter will be warned”.",
            "Fīlia monita erat.": "<i>Erat</i>, one letter away, makes the pluperfect: “the daughter had been warned”.",
            "Fīlia monita est.": "<i>Est</i> beside the participle makes the perfect passive: “the daughter was warned”."
          },
          clues: [
            { say: "“Will have been”: <i>erit</i>, not <i>erat</i>.", eliminates: "Fīlia monita erat." },
            { say: "“Will have been warned”: the participle and a form of <i>sum</i>.", eliminates: "Fīlia monēbitur." }
          ],
          why: "<i>Erit</i> beside the participle says “will have been”: <b>monita erit</b>. <i>Fīlia</i> is feminine and one, so the participle ends in <b>-a</b>." }
      ]
    },
    /* ============================ FILE 4 ============================ */
    {
      id: "c19-parts", n: 4, title: "Fourth Parts to Learn", notebook: "c19-perfect-passive",
      blurb: "Iaciō, iacere, iēcī, iactum: iactus est.",
      briefing: [
        { mood: "wave",
          say: "In this chapter a verb that takes an object makes its participle from its fourth part: <i>iaciō, iacere, iēcī, iactum</i> gives <i>iactus est</i>, “was thrown”." },
        { mood: "point",
          say: "The fourth part is learned with the verb, as the third part is, and it can look like another verb’s: <i>iactum</i> is <i>iaciō</i>’s, <i>iūnctum</i> <i>iungō</i>’s." },
        { mood: "think", show: "recap",
          say: "<i>Iactus est</i>, “was thrown”; <i>iactus erat</i>, “had been thrown”; <i>iēcit</i>, “threw” (active). The present passive of verbs like <i>regō</i>, <i>capiō</i>, <i>audiō</i> comes later." },
        { mood: "point", point: "notebook", chart: "c19-perfect-passive",
          say: "The chart in your <b>Notebook</b> shows <i>laudātus</i>; the participle of each verb asked here goes in its place." },
        { mood: "search",
          say: "Learn each fourth part, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "iaciō, iacere, iēcī, iactum" },
          { k: "verb", text: "iactus, -a, -um est “he / she / it was thrown, has been thrown”" },
          { k: "verb", text: "iactus, -a, -um erat “he / she / it had been thrown”" },
          { k: "verb", text: "iēcit “he / she / it threw” (the active perfect)" },
          { k: "verb", text: "each verb’s fourth part is learned with its entry" }
        ]
      },
      questions: [
        { id: "c19-parts-1", type: "choice", shuffle: true,
          prompt: "Which is the fourth part of <i>agō</i>, “drive”?",
          options: forms(["āctum", "ēgī", "tractum", "āmissum"]), answer: "āctum",
          whyNot: {
            "ēgī": "<i>Ēgī</i> is the third part of <i>agō</i>, the active perfect: “I drove, I did”. The fourth part comes after it.",
            "tractum": "<i>Tractum</i> is the fourth part of <i>trahō</i>, “drag”: its participle <i>tractus</i> means “dragged”.",
            "āmissum": "<i>Āmissum</i> begins with <i>ā-</i> as <i>āctum</i> does, but it is the fourth part of <i>āmittō</i>, “lose”."
          },
          clues: [
            { say: "The third part of <i>agō</i> is <i>ēgī</i>. The fourth comes after it.", eliminates: "ēgī" },
            { say: "<i>Tractum</i> and <i>trahō</i> share their first letters.", eliminates: "tractum" }
          ],
          why: "<i>Agō, agere, ēgī,</i> <b>āctum</b>: the fourth part must be learned with the verb. From it comes the participle <i>āctus</i>." },
        { id: "c19-parts-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The time <u>was spent</u> in the field.”" + GAP_PROMPT,
          words: [IN(true), n("agrō", "abl", "ager", { tag: "after in" }), S(n("tempus", "nom", "tempus")), T(P(ppv("āctum est", "agō", "was spent"), "."))],
          translation: "The time <b>was spent</b> in the field.",
          options: forms(["āctum est", "ēgit", "gestum est", "ācta sunt"]), answer: "āctum est",
          whyNot: {
            "ēgit": "<i>Ēgit</i> is the active perfect: “he / she / it spent”. Then <i>tempus</i> would be its object: “spent the time”.",
            "gestum est": "<i>Gestum</i> is the fourth part of <i>gerō</i>: <i>gestum est</i>, “was carried on”. <i>Āctum</i> is <i>agō</i>’s.",
            "ācta sunt": "<i>Ācta</i> with <i>sunt</i> is the neuter of several: “they were spent”. <i>Tempus</i> is one."
          },
          clues: [
            { say: "<i>Tempus</i> is one: the form of <i>sum</i> is <i>est</i>.", eliminates: "ācta sunt" },
            { say: "The time gets the action: not the active.", eliminates: "ēgit" }
          ],
          why: "<i>Agō</i> also means “spend (time)”, and its fourth part is <i>āctum</i>. <i>Tempus</i> is neuter and one: <b>āctum est</b>, “was spent”." },
        { id: "c19-parts-3", type: "choice", shuffle: true,
          prompt: "Which is the fourth part of <i>capiō</i>, “take”?",
          options: forms(["captum", "cēpī", "cupītum", "factum"]), answer: "captum",
          whyNot: {
            "cēpī": "<i>Cēpī</i> is the third part of <i>capiō</i>, the active perfect: “I took”. The fourth part comes after it.",
            "cupītum": "<i>Cupītum</i> is the fourth part of <i>cupiō</i>, “desire”: its participle <i>cupītus</i> means “desired”.",
            "factum": "<i>Factum</i> is the fourth part of <i>faciō</i>, “make”, and a noun of its own, “deed”: under neither job <i>capiō</i>’s."
          },
          clues: [
            { say: "The third part of <i>capiō</i> is <i>cēpī</i>. The fourth comes after it.", eliminates: "cēpī" },
            { say: "<i>Factum</i> belongs to <i>faciō</i>, “make”, not to <i>capiō</i>.", eliminates: "factum" }
          ],
          why: "<i>Capiō, capere, cēpī,</i> <b>captum</b>: the fourth part is learned with the verb. From it comes the participle <i>captus</i>, “taken”." },
        { id: "c19-parts-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The book <u>had</u> already <u>been taken</u>.”" + GAP_PROMPT,
          words: [S(n("Liber", "nom", "liber")), IAM(), T(P(ppv("captus erat", "capiō", "had been taken"), "."))],
          translation: "The book <b>had</b> already <b>been taken</b>.",
          options: forms(["captus erat", "cēperat", "captus est", "āctus erat"]), answer: "captus erat",
          whyNot: {
            "cēperat": "<i>Cēperat</i> is the active pluperfect: “had taken”. The book would do the taking.",
            "captus est": "<i>Est</i> beside the participle makes the perfect passive: “was taken”. The English says “had been”.",
            "āctus erat": "<i>Āctus</i> is the participle of <i>agō</i>: <i>āctus erat</i>, “had been driven”."
          },
          clues: [
            { say: "“Had been”, not “was”: not <i>est</i>.", eliminates: "captus est" },
            { say: "“Taken” is <i>capiō</i>: its fourth part is <i>captum</i>.", eliminates: "āctus erat" }
          ],
          why: "From <i>captum</i>, the fourth part of <i>capiō</i>, comes <i>captus</i>; with <i>erat</i> it says “had been taken”: <b>captus erat</b>." },
        { id: "c19-parts-5", type: "choice", shuffle: true,
          prompt: "Which is the fourth part of <i>dūcō</i>, “lead”?",
          options: forms(["ductum", "dūxī", "doctum", "āctum"]), answer: "ductum",
          whyNot: {
            "dūxī": "<i>Dūxī</i> is the third part of <i>dūcō</i>, the active perfect: “I led”. The fourth part comes after it.",
            "doctum": "<i>Doctum</i> is the fourth part of <i>doceō</i>, “teach” (and a form of <i>doctus</i>, “learned”): not <i>dūcō</i>’s.",
            "āctum": "<i>Āctum</i> is the fourth part of <i>agō</i>, which can mean “lead” too: it is <i>agō</i>’s, not <i>dūcō</i>’s."
          },
          clues: [
            { say: "The third part of <i>dūcō</i> is <i>dūxī</i>. The fourth comes after it.", eliminates: "dūxī" },
            { say: "Every part of <i>dūcō</i> begins with <i>du-</i> or <i>dū-</i>.", eliminates: "āctum" }
          ],
          why: "<i>Dūcō, dūcere, dūxī,</i> <b>ductum</b>: one vowel from <i>doctum</i>, <i>doceō</i>’s. From <i>ductum</i> comes the participle <i>ductus</i>, “led”." },
        { id: "c19-parts-6", type: "choice", shuffle: true,
          prompt: "Which form means “you (pl.) were led”?",
          options: forms(["ductī estis", "doctī estis", "dictī estis", "dūxistis"]), answer: "ductī estis",
          whyNot: {
            "doctī estis": "<i>Doctī estis</i> is <i>doceō</i>’s, “you (pl.) were taught”; as the adjective, “you (pl.) are learned”. Not “led”.",
            "dictī estis": "<i>Dictī</i> is the participle of <i>dīcō</i>, “say”: <i>dīcō</i>, not <i>dūcō</i>.",
            "dūxistis": "<i>Dūxistis</i> is the active perfect: “you (pl.) led”. Here you were the ones led."
          },
          clues: [
            { say: "You (pl.) were the ones led: not the active.", eliminates: "dūxistis" },
            { say: "“Led” is <i>dūcō</i>: its fourth part is <i>ductum</i>.", eliminates: "dictī estis" }
          ],
          why: "From <i>ductum</i>, the fourth part of <i>dūcō</i>, comes <i>ductī</i>; with <i>estis</i>: <b>ductī estis</b>, “you (pl.) were led”." },
        { id: "c19-parts-7", type: "choice", shuffle: true,
          prompt: "Which is the fourth part of <i>mittō</i>, “send”?",
          options: forms(["missum", "mīsī", "mixtum", "admissum"]), answer: "missum",
          whyNot: {
            "mīsī": "<i>Mīsī</i> is the third part of <i>mittō</i>, the active perfect: “I sent”. The fourth part comes after it.",
            "mixtum": "<i>Mixtum</i> is the fourth part of <i>misceō</i>, “mix”: its participle <i>mixtus</i> means “mixed”.",
            "admissum": "<i>Admissum</i> is the fourth part of <i>admittō</i>, “admit”: <i>mittō</i> with <i>ad-</i> in front is another verb."
          },
          clues: [
            { say: "The third part of <i>mittō</i> is <i>mīsī</i>. The fourth comes after it.", eliminates: "mīsī" },
            { say: "<i>Mittō</i> has nothing in front: not <i>ad-</i>.", eliminates: "admissum" }
          ],
          why: "<i>Mittō, mittere, mīsī,</i> <b>missum</b>: the fourth part is learned with the verb. From it comes the participle <i>missus</i>, “sent”." },
        { id: "c19-parts-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The girls’ names <u>were heard</u>.”" + GAP_PROMPT,
          words: [S(n("Nōmina", "nom", "nōmen")), n("puellārum", "gen", "puella"), T(P(ppv("audīta sunt", "audiō", "were heard"), "."))],
          translation: "The girls’ names <b>were heard</b>.",
          options: forms(["audīta sunt", "audīvērunt", "audīta erant", "audītae sunt"]), answer: "audīta sunt",
          whyNot: {
            "audīvērunt": "<i>Audīvērunt</i> is the active perfect: “they heard”. Then <i>nōmina</i> would be its object: “heard the names”.",
            "audīta erant": "<i>Erant</i> beside the participle makes the pluperfect: “had been heard”.",
            "audītae sunt": "<i>Audītae</i> is the feminine of several, or “of, to” one. The subject <i>nōmina</i> is neuter."
          },
          clues: [
            { say: "“Were heard”, not “had been heard”: not <i>erant</i>.", eliminates: "audīta erant" },
            { say: "<i>Puellārum</i> is “of the girls”: the subject is <i>Nōmina</i>.", eliminates: "audītae sunt" }
          ],
          why: "From <i>audītum</i>, the fourth part of <i>audiō</i>: <b>audīta sunt</b>, “were heard”. The subject <i>nōmina</i> is neuter and several." },
        { id: "c19-parts-9", type: "choice", shuffle: true,
          prompt: "Which form means “you (sg.) were sent”?",
          options: forms(["missus es", "admissus es", "commissus es", "mīsistī"]), answer: "missus es",
          whyNot: {
            "admissus es": "<i>Admissus</i> is the participle of <i>admittō</i>: “you (sg.) were admitted”. <i>Admittō</i>, not <i>mittō</i>.",
            "commissus es": "<i>Commissus</i> is the participle of <i>committō</i>: “you (sg.) were entrusted”.",
            "mīsistī": "<i>Mīsistī</i> is the active perfect: “you (sg.) sent”. Here you were the one sent."
          },
          clues: [
            { say: "You (sg.) were the one sent: not the active.", eliminates: "mīsistī" },
            { say: "<i>Mittō</i> has nothing in front: no <i>com-</i>.", eliminates: "commissus es" }
          ],
          why: "From <i>missum</i>, the fourth part of <i>mittō</i>, comes <i>missus</i>; with <i>es</i>: <b>missus es</b>, “you (sg.) were sent”." },
        { id: "c19-parts-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The true word <u>was said</u> by the boy.”" + GAP_PROMPT,
          words: [S(n("Verbum", "nom", "verbum")), A(n("vērum", "nom", "vērus"), "Verbum"), AB("ā"), n("puerō", "agent", "puer"), T(P(ppv("dictum est", "dīcō", "was said"), "."))],
          translation: "The true word <b>was said</b> by the boy.",
          options: forms(["dictum est", "dīxit", "ductum est", "dictum erit"]), answer: "dictum est",
          whyNot: {
            "dīxit": "<i>Dīxit</i> is the active perfect: “he / she / it said”. Then <i>verbum</i> would be its object.",
            "ductum est": "<i>Ductum</i> is the fourth part of <i>dūcō</i>: <i>ductum est</i>, “was led”.",
            "dictum erit": "<i>Erit</i> beside the participle makes the future perfect: “will have been said”."
          },
          clues: [
            { say: "“Was said”, not “will have been said”: not <i>erit</i>.", eliminates: "dictum erit" },
            { say: "“Said” is <i>dīcō</i>: <i>dīcō, dīcere, dīxī, dictum</i>.", eliminates: "ductum est" }
          ],
          why: "From <i>dictum</i>, the fourth part of <i>dīcō</i>: <b>dictum est</b>, “was said”. <i>Verbum</i> is neuter and one, so the participle ends in <b>-um</b>." },
        { id: "c19-parts-11", type: "choice", shuffle: true,
          prompt: "Which is the fourth part of <i>scrībō</i>, “write”?",
          options: forms(["scrīptum", "scrīpsī", "captum", "inceptum"]), answer: "scrīptum",
          whyNot: {
            "scrīpsī": "<i>Scrīpsī</i> is the third part of <i>scrībō</i>, the active perfect: “I wrote”. The fourth part comes after it.",
            "captum": "<i>Captum</i> is the fourth part of <i>capiō</i>, “take”: <b>-ptum</b> as in <i>scrīptum</i>, but another verb.",
            "inceptum": "<i>Inceptum</i> is the fourth part of <i>incipiō</i>, “begin”: <b>-ptum</b> as in <i>scrīptum</i>, but another verb."
          },
          clues: [
            { say: "The third part of <i>scrībō</i> is <i>scrīpsī</i>. The fourth comes after it.", eliminates: "scrīpsī" },
            { say: "Every part of <i>scrībō</i> begins with <i>scrī-</i>.", eliminates: "captum" }
          ],
          why: "<i>Scrībō, scrībere, scrīpsī,</i> <b>scrīptum</b>: the fourth part is learned with the verb. From it comes the participle <i>scrīptus</i>, “written”." },
        { id: "c19-parts-12", type: "choice", shuffle: true, gap: true,
          prompt: "“The poems <u>had been made</u> by the Greeks.”" + GAP_PROMPT,
          words: [S(n("Carmina", "nom", "carmen")), AB("ā"), n("Graecīs", "agent", "Graecus"), T(P(ppv("facta erant", "faciō", "had been made"), "."))],
          translation: "The poems <b>had been made</b> by the Greeks.",
          options: forms(["facta erant", "fēcerant", "facta sunt", "capta erant"]), answer: "facta erant",
          whyNot: {
            "fēcerant": "<i>Fēcerant</i> is the active pluperfect: “they had made”. Then <i>carmina</i> would be its object.",
            "facta sunt": "<i>Facta sunt</i> is “were made” (or, with the noun <i>facta</i>, “they are deeds”): under neither job “had been”.",
            "capta erant": "<i>Capta</i> is the participle of <i>capiō</i>: <i>capta erant</i>, “had been taken”."
          },
          clues: [
            { say: "“Had been”: <i>erant</i>, not <i>sunt</i>.", eliminates: "facta sunt" },
            { say: "“Made” is <i>faciō</i>: its fourth part is <i>factum</i>.", eliminates: "capta erant" }
          ],
          why: "From <i>factum</i>, the fourth part of <i>faciō</i>: <b>facta erant</b>, “had been made”. <i>Carmina</i> are neuter and several, so the participle ends in <b>-a</b>." },
        { id: "c19-parts-13", type: "choice", shuffle: true, gap: true,
          prompt: "“I <u>was found</u> by the students.”" + GAP_PROMPT,
          words: [AB("Ā"), n("discipulīs", "agent", "discipulus"), T(P(ppv("inventus sum", "inveniō", "I was found"), "."))],
          translation: "I <b>was found</b> by the students.",
          options: forms(["inventus sum", "invēnī", "inventus eram", "inventī sumus"]), answer: "inventus sum",
          whyNot: {
            "invēnī": "<i>Invēnī</i> is the active perfect: “I found”. Here I do not find; I was found.",
            "inventus eram": "<i>Eram</i> beside the participle makes the pluperfect: “I had been found”.",
            "inventī sumus": "<i>Inventī sumus</i> is the first plural: “we were found”. The English says “I”."
          },
          clues: [
            { say: "The English says “I”: not “we”.", eliminates: "inventī sumus" },
            { say: "“Was found”, not “had been found”: not <i>eram</i>.", eliminates: "inventus eram" }
          ],
          why: "From <i>inventum</i>, the fourth part of <i>inveniō</i>: <b>inventus sum</b>, “I was found”. Here <i>sum</i> beside the participle says “I was”." },
        { id: "c19-parts-14", type: "choice", shuffle: true,
          prompt: "Which is the third part of <i>videor</i>, “seem”?",
          options: forms(["vīsus sum", "vīsum", "vīdī", "vīsus est"]), answer: "vīsus sum",
          whyNot: {
            "vīsum": "<i>Vīsum</i> is the fourth part of <i>videō</i>, “see”: one word. The third part of <i>videor</i> is two words.",
            "vīdī": "<i>Vīdī</i> is the third part of <i>videō</i>, the active perfect: “I saw”.",
            "vīsus est": "<i>Vīsus est</i> is the third person, “he / she / it seemed”. A third part is given in the first person."
          },
          clues: [
            { say: "<i>Videor</i> is the first person: so is its third part.", eliminates: "vīsus est" },
            { say: "<i>Vīdī</i> belongs to <i>videō</i>, “see”, not to <i>videor</i>.", eliminates: "vīdī" }
          ],
          why: "<i>Videor, vidērī,</i> <b>vīsus sum</b>, “seem”: its third part is two words. In this unit <i>vīsus sum</i> stands only as a principal part." }
      ]
    },
    /* ============================ FILE 5 ============================ */
    {
      id: "c19-quis", n: 5, title: "Who? What? quis, quid", notebook: "c19-quis-quid",
      blurb: "Quis? Who? Quid? What?",
      briefing: [
        { mood: "wave",
          say: "In this file a question word asks about a person or a thing: <i>quis</i>, “who?”, for a person; <i>quid</i>, “what?”, for a thing." },
        { mood: "point",
          say: "Here the question word stands alone, and its case shows its job: <i>quis</i> is the subject; <i>quem</i>, “whom?”, the object." },
        { mood: "think", show: "recap",
          say: "<i>Quis, cuius, cui, quem, quō</i>: “who? whose? to whom? whom? by whom?” (<i>quō</i> after <i>ā</i>). <i>Quid</i> is “what?”, subject and object." },
        { mood: "point", point: "notebook", chart: "c19-quis-quid",
          say: "The chart of <i>quis, quid</i> is in your <b>Notebook</b>. Its plural is the relative’s: <i>quī</i>, “who?”, of several." },
        { mood: "search",
          say: "Ask, Detective: who? what?" }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "quis “who?” (the subject)" },
          { k: "gen", text: "cuius “whose?”" },
          { k: "dat", text: "cui “to whom?”" },
          { k: "acc", text: "quem “whom?” (the object)" },
          { k: "abl", text: "ā quō “by whom?”" },
          { k: "nom", text: "quid “what?” (subject and object)" },
          { k: "nom", text: "the plural: quī “who?”, quōs “whom?”, quibus “to whom?” (several)" }
        ]
      },
      questions: [
        { id: "c19-quis-1", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Who</u> wrote this letter?”" + GAP_PROMPT,
          words: [T(qs("Quis", "nom", "who?")), A(n("hās", "acc", "hic"), "litterās"), n("litterās", "acc", "litterae"), P(v("scrīpsit", "scrībō", "wrote"), "?")],
          translation: "<b>Who</b> wrote this letter?",
          options: forms(["Quis", "Quem", "Cuius", "Quid"]), answer: "Quis",
          whyNot: {
            "Quem": "<i>Quem</i>, “whom?”, is the object form (the adjective’s and relative’s too). <i>Hās litterās</i> is the object.",
            "Cuius": "<i>Cuius</i>, the genitive of every gender, asks “whose?” (with a noun “of which?”): “Whose letter …?”",
            "Quid": "<i>Quid</i> asks “what?”, of a thing. The English asks who: a person."
          },
          clues: [
            { say: "<i>Hās litterās</i> is the object already: the gap is the subject.", eliminates: "Quem" },
            { say: "A person wrote it: “who?”, not “what?”.", eliminates: "Quid" }
          ],
          why: "Alone, the question word’s case is its job: <i>scrīpsit</i> needs a subject, a person, so <b>Quis</b>, “who?”." },
        { id: "c19-quis-2", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>What</u> did the judge say?”" + GAP_PROMPT,
          words: [T(qs("Quid", "acc", "what?")), n("iūdex", "nom", "iūdex"), P(v("dīxit", "dīcō", "said"), "?")],
          translation: "<b>What</b> did the judge say?",
          options: forms(["Quid", "Quod", "Quem", "Cui"]), answer: "Quid",
          whyNot: {
            "Quod": "<i>Quod</i> is the adjective’s neuter, which needs a noun (none here), the relative’s neuter, or “because”.",
            "Quem": "<i>Quem</i> asks “whom?”, of a person (also the adjective’s and relative’s masculine). The English asks what.",
            "Cui": "<i>Cui</i> is the dative, “to whom?” (the adjective’s and relative’s too): “To whom did the judge speak?”"
          },
          clues: [
            { say: "Alone, with no noun beside it, the question word is the pronoun: not <i>quod</i>.", eliminates: "Quod" },
            { say: "The judge said a thing: “what?”, not “whom?”.", eliminates: "Quem" }
          ],
          why: "<i>Dīxit</i> needs an object, a thing: <b>Quid</b>, “what?”. Its object form is the same as its subject form." },
        { id: "c19-quis-3", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Whose</u> is this proof?”" + GAP_PROMPT,
          words: [T(qs("Cuius", "gen", "whose?")), v("est", "sum", "is"), A(n("hoc", "nom", "hic"), "argūmentum"), P(n("argūmentum", "nom", "argūmentum"), "?")],
          translation: "<b>Whose</b> is this proof?",
          options: forms(["Cuius", "Quem", "Quis", "Quid"]), answer: "Cuius",
          whyNot: {
            "Quem": "<i>Quem</i> is the object form, “whom?” (the adjective’s and relative’s too): <i>est</i> takes no object.",
            "Quis": "<i>Quis</i> is the subject form, “who?”: “Who is this proof?”",
            "Quid": "<i>Quid</i> asks “what?”, of a thing: “What is this proof?” The English asks whose."
          },
          clues: [
            { say: "“Whose?” is the genitive: not the subject form.", eliminates: "Quis" },
            { say: "The proof belongs to a person: not “what?”.", eliminates: "Quid" }
          ],
          why: "The genitive asks whose: <b>Cuius</b>, “whose?”, the same in every gender. <i>Cui</i>, two letters shorter, is “to whom?”." },
        { id: "c19-quis-4", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>To whom</u> did the author give the book?”" + GAP_PROMPT,
          words: [T(qs("Cui", "dat", "to whom?")), n("auctor", "nom", "auctor"), n("librum", "acc", "liber"), P(v("dedit", "dō", "gave"), "?")],
          translation: "<b>To whom</b> did the author give the book?",
          options: forms(["Cui", "Cuius", "Quem", "Quid"]), answer: "Cui",
          whyNot: {
            "Cuius": "<i>Cuius</i> is the genitive of every gender, “whose?” (the adjective’s and relative’s too): “Whose book …?”",
            "Quem": "<i>Quem</i> is the object form, “whom?”, and <i>librum</i> is the object; <i>quem librum</i> asks “which book?”.",
            "Quid": "<i>Quid</i> asks “what?”, of a thing: <i>librum</i> is the thing given."
          },
          clues: [
            { say: "<i>Librum</i> is the object already: not another object form.", eliminates: "Quem" },
            { say: "The book is the thing given: not “what?”.", eliminates: "Quid" }
          ],
          why: "One gives a thing to a person: the dative <b>Cui</b>, “to whom?”. <i>Cuius</i>, two letters longer, asks “whose?”." },
        { id: "c19-quis-5", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Whom</u> did you (sg.) see on the road?”" + GAP_PROMPT,
          words: [T(qs("Quem", "acc", "whom?")), IN(), n("viā", "abl", "via", { tag: "after in" }), P(v("vīdistī", "videō", "you (sg.) saw"), "?")],
          translation: "<b>Whom</b> did you (sg.) see on the road?",
          options: forms(["Quem", "Quis", "Cui", "Quid"]), answer: "Quem",
          whyNot: {
            "Quis": "<i>Quis</i> is the subject form, “who?”: <i>vīdistī</i> has its subject, “you (sg.)”, in its ending.",
            "Cui": "<i>Cui</i> is the dative of every gender, “to whom?” (the adjective’s and relative’s too): not the one seen.",
            "Quid": "<i>Quid</i> asks “what?”, of a thing. The English asks whom: a person."
          },
          clues: [
            { say: "<i>Vīdistī</i> has its subject in its ending: “you (sg.)”.", eliminates: "Quis" },
            { say: "A person was seen: not “what?”.", eliminates: "Quid" }
          ],
          why: "The one seen is the object, a person: <b>Quem</b>, “whom?”. Alone, the question word’s case is its job." },
        { id: "c19-quis-6", type: "choice", shuffle: true, gap: true,
          prompt: "“By <u>whom</u> were you (sg.) warned?”" + GAP_PROMPT,
          words: [AB("Ā"), T(qs("quō", "agent", "by whom?")), P(ppv("monitus es", "moneō", "you (sg.) were warned"), "?")],
          translation: "By <b>whom</b> were you (sg.) warned?",
          options: forms(["quō", "quem", "cui", "quis"]), answer: "quō",
          whyNot: {
            "quem": "<i>Quem</i> is the object form, “whom?” (the adjective’s and relative’s too). After <i>ā</i> the ablative stands.",
            "cui": "<i>Cui</i> is the dative of every gender, “to whom?” (the adjective’s and relative’s too): not after <i>ā</i>.",
            "quis": "<i>Quis</i> is the subject form, “who?”. <i>Monitus es</i> has its subject, “you (sg.)”."
          },
          clues: [
            { say: "After <i>ā</i> the ablative stands: not the dative.", eliminates: "cui" },
            { say: "“You (sg.)” are the subject: not <i>quis</i>.", eliminates: "quis" }
          ],
          why: "<i>Ā</i> with a person beside a passive verb names the agent (chapter 18): the ablative <b>quō</b>, “by whom?”." },
        { id: "c19-quis-7", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Who</u> are coming to the city?”" + GAP_PROMPT,
          words: [T(qs("Quī", "nom", "who?")), AD(), n("urbem", "acc", "urbs", { tag: "after ad" }), P(v("veniunt", "veniō", "are coming"), "?")],
          translation: "<b>Who</b> are coming to the city?",
          options: forms(["Quī", "Quis", "Quōs", "Quibus"]), answer: "Quī",
          whyNot: {
            "Quis": "<i>Quis</i> is the subject form of one. <i>Veniunt</i> says “they”: several.",
            "Quōs": "<i>Quōs</i> is the masculine object form of several (the adjective’s and relative’s too): no object here.",
            "Quibus": "<i>Quibus</i> is the dative and ablative of several (the adjective’s and relative’s too): not the subject."
          },
          clues: [
            { say: "<i>Veniunt</i> says “they”, several: not the form of one.", eliminates: "Quis" },
            { say: "<i>Veniunt</i> takes no object.", eliminates: "Quōs" }
          ],
          why: "<i>Veniunt</i> shows the number: several are coming. The masculine subject form of several is <b>Quī</b>, the relative’s form, “who?”." },
        { id: "c19-quis-8", type: "choice", shuffle: true,
          prompt: "Standing alone as a question word, what does <i>cuius</i> ask?",
          options: english([["gen", "whose?"], ["dat", "to whom?"], ["nom", "who?"], ["acc", "whom?"]]), answer: "gen",
          whyNot: {
            dat: "“To whom?” is <i>cui</i>, the dative: two letters shorter than <i>cuius</i>.",
            nom: "“Who?” is <i>quis</i>, the subject form.",
            acc: "“Whom?” is <i>quem</i>, the object form."
          },
          clues: [
            { say: "<i>Cuius</i> is longer than <i>cui</i>, the dative.", eliminates: "dat" },
            { say: "<i>Cuius</i> is not the subject form <i>quis</i>.", eliminates: "nom" }
          ],
          why: "<b>Cuius</b> is the genitive: alone it asks “whose?”, of one person, in every gender." },
        { id: "c19-quis-9", type: "choice", shuffle: true,
          prompt: "Standing alone as a question word, what does <i>cui</i> ask?",
          options: english([["dat", "to whom?"], ["gen", "whose?"], ["nom", "who?"], ["acc", "whom?"]]), answer: "dat",
          whyNot: {
            gen: "“Whose?” is <i>cuius</i>, the genitive: two letters longer than <i>cui</i>.",
            nom: "“Who?” is <i>quis</i>, the subject form.",
            acc: "“Whom?” is <i>quem</i>, the object form."
          },
          clues: [
            { say: "<i>Cui</i> is shorter than <i>cuius</i>, the genitive.", eliminates: "gen" },
            { say: "<i>Cui</i> is not the object form <i>quem</i>.", eliminates: "acc" }
          ],
          why: "<b>Cui</b> is the dative: alone it asks “to whom?” or “for whom?”, in every gender." },
        { id: "c19-quis-10", type: "choice", shuffle: true,
          prompt: "Which sentence says “Whom do you (sg.) see in the city?”",
          options: forms(["Quem in urbe vidēs?", "Auctor quem in urbe vidēs venit.", "Quis in urbe vidēs?", "Cuius librum in urbe vidēs?"]), answer: "Quem in urbe vidēs?",
          whyNot: {
            "Auctor quem in urbe vidēs venit.": "A statement: here <i>quem</i> is the relative, pointing back to <i>auctor</i>. It asks nothing.",
            "Quis in urbe vidēs?": "<i>Quis</i> is the subject form, “who?”; <i>vidēs</i> has its subject, “you (sg.)”. The one seen is the object.",
            "Cuius librum in urbe vidēs?": "<i>Cuius</i>, the genitive: “Whose book do you (sg.) see in the city?” It asks whose."
          },
          clues: [
            { say: "The sentence asks: it ends in “?”.", eliminates: "Auctor quem in urbe vidēs venit." },
            { say: "The one seen is the object: not the subject form.", eliminates: "Quis in urbe vidēs?" }
          ],
          why: "<b>Quem in urbe vidēs?</b> asks: a question word has no antecedent. The relative <i>quem</i> points back to one, <i>auctor</i>." },
        { id: "c19-quis-11", type: "choice", shuffle: true,
          prompt: "Which sentence says “Who is coming to the judge?”",
          options: forms(["Quis ad iūdicem venit?", "Quid ad iūdicem venit?", "Ad quem iūdex venit?", "Cuius frāter ad iūdicem venit?"]), answer: "Quis ad iūdicem venit?",
          whyNot: {
            "Quid ad iūdicem venit?": "<i>Quid</i> asks “what?”: “What is coming to the judge?”, a thing.",
            "Ad quem iūdex venit?": "Turned round: <i>quem</i> after <i>ad</i> is the object form: “To whom is the judge coming?”",
            "Cuius frāter ad iūdicem venit?": "<i>Cuius</i>, the genitive: “Whose brother is coming to the judge?”"
          },
          clues: [
            { say: "A person is coming: “who?”, not “what?”.", eliminates: "Quid ad iūdicem venit?" },
            { say: "The judge is the one come to: <i>ad iūdicem</i>.", eliminates: "Ad quem iūdex venit?" }
          ],
          why: "The one coming is the subject, a person: <b>Quis ad iūdicem venit?</b> Alone, the question word’s case is its job." },
        { id: "c19-quis-12", type: "choice", shuffle: true,
          prompt: "Which sentence says “What are you (pl.) preparing today?”",
          options: forms(["Quid hodiē parātis?", "Quod hodiē parātis?", "Quem hodiē parātis?", "Quis hodiē parātis?"]), answer: "Quid hodiē parātis?",
          whyNot: {
            "Quod hodiē parātis?": "<i>Quod</i> is the adjective’s neuter, which needs a noun (none here), the relative’s neuter, or “because”.",
            "Quem hodiē parātis?": "<i>Quem</i> asks “whom?”, of a person. The English asks what: a thing.",
            "Quis hodiē parātis?": "<i>Quis</i> is the subject form of one, “who?”: <i>parātis</i> has its subject, “you (pl.)”."
          },
          clues: [
            { say: "Alone, with no noun, the question word is the pronoun: not <i>quod</i>.", eliminates: "Quod hodiē parātis?" },
            { say: "<i>Parātis</i> has its subject, “you (pl.)”, in its ending.", eliminates: "Quis hodiē parātis?" }
          ],
          why: "A thing prepared is the object: <b>Quid hodiē parātis?</b> <i>Quid</i>, “what?”, is the pronoun; it stands alone." },
        { id: "c19-quis-13", type: "choice", shuffle: true,
          prompt: "Standing alone, which form asks “who?”, of one person, as the subject?",
          options: forms(["quis", "quid", "quem", "cuius"]), answer: "quis",
          whyNot: {
            "quid": "<i>Quid</i> asks “what?”, of a thing.",
            "quem": "<i>Quem</i> is the object form, “whom?” (the adjective’s and relative’s masculine object form too).",
            "cuius": "<i>Cuius</i> is the genitive of every gender, “whose?” (the adjective’s and relative’s too)."
          },
          clues: [
            { say: "A person, not a thing: not “what?”.", eliminates: "quid" },
            { say: "The subject: not the object form.", eliminates: "quem" }
          ],
          why: "<b>Quis</b> asks “who?”: the subject form, of a man or a woman. Its object form is <i>quem</i>." },
        { id: "c19-quis-14", type: "choice", shuffle: true,
          prompt: "Standing alone, which form asks “what?”, of a thing, as the object?",
          options: forms(["quid", "quod", "quem", "quis"]), answer: "quid",
          whyNot: {
            "quod": "<i>Quod</i> is the adjective’s neuter, which goes with a noun, the relative’s neuter, or “because”.",
            "quem": "<i>Quem</i> asks “whom?”, of a person (also the adjective’s and relative’s masculine).",
            "quis": "<i>Quis</i> asks “who?”, of a person, and it is the subject form."
          },
          clues: [
            { say: "Standing alone: not the adjective’s <i>quod</i>.", eliminates: "quod" },
            { say: "A thing, not a person: not “whom?”.", eliminates: "quem" }
          ],
          why: "<b>Quid</b> asks “what?”: the same form for the subject and the object. <i>Quod</i>, the adjective, goes with a neuter noun." }
      ]
    },
    /* ============================ FILE 6 ============================ */
    {
      id: "c19-which", n: 6, title: "Which Book? quī, quae, quod", notebook: "c19-qui-adj",
      blurb: "Quis? Who? Quī rēx? Which king?",
      briefing: [
        { mood: "wave",
          say: "In this file a question word goes with a noun: <i>quī? quae? quod?</i>, “which?” or “what?”. It agrees with its noun in gender, number and case." },
        { mood: "point",
          say: "Here its forms are the relative’s: <i>quem</i> with a masculine object, <i>quam</i> with a feminine one, <i>quod</i> with a neuter one." },
        { mood: "think", show: "recap",
          say: "Here the pronoun, a question word that stands alone, is <i>quis?</i>, <i>quid?</i>; the adjective, one that goes with a noun, has <i>quod?</i> before a neuter noun." },
        { mood: "point", point: "notebook", chart: "c19-qui-adj",
          say: "The chart of <i>quī? quae? quod?</i> is in your <b>Notebook</b>. A question has no antecedent; the relative points back to one." },
        { mood: "search",
          say: "Ask, Detective: which one?" }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "with a noun: quī, quae, quod “which?” (the subject)" },
          { k: "acc", text: "quem, quam, quod (the object)" },
          { k: "gen", text: "cuius “of which?”" },
          { k: "dat", text: "cui “to which?”" },
          { k: "abl", text: "quō, quā, quō “by which?, with which?”" },
          { k: "nom", text: "alone: quis “who?”, quid “what?”" }
        ]
      },
      questions: [
        { id: "c19-which-1", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Which</u> book did your (sg.) brother read?”" + GAP_PROMPT,
          words: [T(qa("Quem", "acc", "which?", "librum")), n("librum", "acc", "liber"), n("frāter", "nom", "frāter"), A(n("tuus", "nom", "tuus"), "frāter"), P(v("lēgit", "legō", "did read"), "?")],
          translation: "<b>Which</b> book did your (sg.) brother read?",
          options: forms(["Quem", "Quod", "Quam", "Cuius"]), answer: "Quem",
          whyNot: {
            "Quod": "<i>Quod</i> is the neuter (also the relative’s, and “because”): <i>liber</i> is masculine in Latin, though a thing.",
            "Quam": "<i>Quam</i> is the feminine object form: <i>liber</i> is masculine.",
            "Cuius": "<i>Cuius</i>, the genitive of every gender, is “whose?” alone, “of which?” with a noun: “Whose book …?”"
          },
          clues: [
            { say: "<i>Liber</i> is masculine: not the feminine.", eliminates: "Quam" },
            { say: "<i>Librum</i> is the object form: so is the question word beside it.", eliminates: "Cuius" }
          ],
          why: "The question word takes its noun’s gender, number and case: <i>librum</i>, masculine, one, the object: <b>Quem</b>." },
        { id: "c19-which-2", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Which</u> city does the king rule?”" + GAP_PROMPT,
          words: [T(qa("Quam", "acc", "which?", "urbem")), n("urbem", "acc", "urbs"), n("rēx", "nom", "rēx"), P(v("regit", "regō", "rules"), "?")],
          translation: "<b>Which</b> city does the king rule?",
          options: forms(["Quam", "Quem", "Quod", "Quae"]), answer: "Quam",
          whyNot: {
            "Quem": "<i>Quem</i> is the masculine object form (and the pronoun’s “whom?”, alone): <i>urbs</i> is feminine in Latin.",
            "Quod": "<i>Quod</i> is the neuter (also the relative’s, and “because”): <i>urbs</i> is feminine.",
            "Quae": "<i>Quae</i> is the feminine subject form (one or several) or the neuter plural: <i>urbem</i> is none of them."
          },
          clues: [
            { say: "<i>Urbs</i> is feminine in Latin: not the neuter.", eliminates: "Quod" },
            { say: "<i>Urbem</i> is the object form of one.", eliminates: "Quae" }
          ],
          why: "<i>Urbs</i> is feminine, and <i>urbem</i> is the object: <b>Quam</b>, the feminine object form. A thing’s Latin gender decides." },
        { id: "c19-which-3", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>What</u> kindness delighted you (sg.)?”" + GAP_PROMPT,
          words: [T(qa("Quod", "nom", "what?", "beneficium")), n("beneficium", "nom", "beneficium"), pr("tē", "acc", "tū", "you (sg.)"), P(v("dēlectāvit", "dēlectō", "delighted"), "?")],
          translation: "<b>What</b> kindness delighted you (sg.)?",
          options: forms(["Quod", "Quid", "Quem", "Quae"]), answer: "Quod",
          whyNot: {
            "Quid": "<i>Quid</i> is the pronoun, which stands alone. Before <i>beneficium</i>, a neuter noun, the adjective stands.",
            "Quem": "<i>Quem</i> is the masculine object form (and the pronoun’s “whom?”): <i>beneficium</i> is neuter, the subject.",
            "Quae": "<i>Quae</i> is the feminine subject form (or a plural form): <i>beneficium</i> is neuter, and one."
          },
          clues: [
            { say: "<i>Beneficium</i> is neuter: not the masculine.", eliminates: "Quem" },
            { say: "<i>Beneficium</i> is neuter and one: not <i>quae</i>.", eliminates: "Quae" }
          ],
          why: "Before its noun the adjective stands: <b>Quod</b> <i>beneficium</i>, “what (what kind of) kindness?”. <i>Quid</i> stands alone." },
        { id: "c19-which-4", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Which</u> poems did the judge hear?”" + GAP_PROMPT,
          words: [T(qa("Quae", "acc", "which?", "carmina")), n("carmina", "acc", "carmen"), n("iūdex", "nom", "iūdex"), P(v("audīvit", "audiō", "heard"), "?")],
          translation: "<b>Which</b> poems did the judge hear?",
          options: forms(["Quae", "Quod", "Quōs", "Quās"]), answer: "Quae",
          whyNot: {
            "Quod": "<i>Quod</i> is the neuter of one (also the relative’s, and “because”): <i>carmina</i> is several.",
            "Quōs": "<i>Quōs</i> is the masculine plural object form: <i>carmen</i> is neuter.",
            "Quās": "<i>Quās</i> is the feminine plural object form: <i>carmen</i> is neuter."
          },
          clues: [
            { say: "<i>Carmina</i> is several: not the form of one.", eliminates: "Quod" },
            { say: "<i>Carmen</i> is neuter: not the masculine.", eliminates: "Quōs" }
          ],
          why: "<i>Carmina</i> is neuter, several, the object: <b>Quae</b>, the neuter plural object form, the same as its subject form." },
        { id: "c19-which-5", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>With which</u> words did the consul warn citizens?”" + GAP_PROMPT,
          words: [T(qa("Quibus", "abl", "which?", "verbīs")), n("verbīs", "means", "verbum"), n("cōnsul", "nom", "cōnsul"), n("cīvēs", "acc", "cīvis"), P(v("monuit", "moneō", "warned"), "?")],
          translation: "<b>With which</b> words did the consul warn citizens?",
          options: forms(["Quibus", "Quō", "Quae", "Quōrum"]), answer: "Quibus",
          whyNot: {
            "Quō": "<i>Quō</i> is an ablative of one (the adjective’s, the pronoun’s, the relative’s): <i>verbīs</i> is several.",
            "Quae": "<i>Quae</i> is the feminine subject form, or the neuter plural subject and object: <i>verbīs</i> is the ablative.",
            "Quōrum": "<i>Quōrum</i> is the genitive plural, “of which?” (alone “whose?”): “With whose words …?”"
          },
          clues: [
            { say: "<i>Verbīs</i> is several: not the form of one.", eliminates: "Quō" },
            { say: "<i>Verbīs</i> is the ablative: not a subject or object form.", eliminates: "Quae" }
          ],
          why: "<i>Verbīs</i> is neuter, several, the ablative (“with”): <b>Quibus</b>, the same in every gender. The question word takes its noun’s case." },
        { id: "c19-which-6", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Which</u> judge’s decision do you (sg.) await?”" + GAP_PROMPT,
          words: [T(qa("Cuius", "gen", "which?", "iūdicis")), n("iūdicis", "gen", "iūdex"), n("iūdicium", "acc", "iūdicium"), P(v("exspectās", "exspectō", "you (sg.) await"), "?")],
          translation: "<b>Which</b> judge’s decision do you (sg.) await?",
          options: forms(["Cuius", "Cui", "Quem", "Quō"]), answer: "Cuius",
          whyNot: {
            "Cui": "<i>Cui</i> is the dative of every gender (the pronoun’s and relative’s too): <i>iūdicis</i> is the genitive.",
            "Quem": "<i>Quem</i> is the masculine object form (the pronoun’s and relative’s too): <i>iūdicis</i> is the genitive.",
            "Quō": "<i>Quō</i> is an ablative of one (the adjective’s, the pronoun’s, the relative’s): <i>iūdicis</i> is the genitive."
          },
          clues: [
            { say: "<i>Iūdicis</i> is the genitive: not the object form.", eliminates: "Quem" },
            { say: "<i>Iūdicis</i> ends in <b>-is</b>, the genitive: not the dative.", eliminates: "Cui" }
          ],
          why: "The question word takes its noun’s case: <i>iūdicis</i> is the genitive, so <b>Cuius</b> <i>iūdicis</i>, “of which judge?”." },
        { id: "c19-which-7", type: "choice", shuffle: true,
          prompt: "Which sentence says “Which judge is coming?”",
          options: forms(["Quī iūdex venit?", "Quis venit?", "Iūdex quī venit bonus est.", "Cuius iūdex venit?"]), answer: "Quī iūdex venit?",
          whyNot: {
            "Quis venit?": "The pronoun alone: “Who is coming?” It names no judge.",
            "Iūdex quī venit bonus est.": "A statement: here <i>quī</i> is the relative, pointing back to <i>iūdex</i>: “The judge who is coming is good.”",
            "Cuius iūdex venit?": "<i>Cuius</i>, the genitive: “Whose judge is coming?” It asks whose, not which."
          },
          clues: [
            { say: "The sentence asks: it ends in “?”.", eliminates: "Iūdex quī venit bonus est." },
            { say: "The English names a judge: the question word goes with <i>iūdex</i>.", eliminates: "Quis venit?" }
          ],
          why: "<b>Quī iūdex venit?</b> The adjective <i>quī</i> goes with its noun; the pronoun <i>quis</i> stands alone; the relative points back to an antecedent." },
        { id: "c19-which-8", type: "choice", shuffle: true,
          prompt: "Which sentence says “What did the author write?”",
          options: forms(["Quid auctor scrīpsit?", "Quod auctor scrīpsit?", "Quod carmen auctor scrīpsit?", "Carmen quod auctor scrīpsit legō."]), answer: "Quid auctor scrīpsit?",
          whyNot: {
            "Quod auctor scrīpsit?": "<i>Quod</i> is the adjective’s neuter, which needs a noun (none here), the relative’s neuter, or “because”.",
            "Quod carmen auctor scrīpsit?": "The adjective with its noun: “What poem did the author write?” It names a poem.",
            "Carmen quod auctor scrīpsit legō.": "A statement: <i>quod</i> is the relative, pointing back to <i>carmen</i>: “I read the poem the author wrote.”"
          },
          clues: [
            { say: "The sentence asks: it ends in “?”.", eliminates: "Carmen quod auctor scrīpsit legō." },
            { say: "The English names no poem.", eliminates: "Quod carmen auctor scrīpsit?" }
          ],
          why: "The pronoun <b>Quid</b> stands alone, “what?”; the adjective <i>quod</i> needs its noun; the relative <i>quod</i> points back to an antecedent." },
        { id: "c19-which-9", type: "choice", shuffle: true,
          prompt: "Which sentence says “About which crime are you (sg.) thinking?”",
          options: forms(["Dē quō scelere cōgitās?", "Dē quō cōgitās?", "Dē quā scelere cōgitās?", "Dē quō scelus cōgitās?"]), answer: "Dē quō scelere cōgitās?",
          whyNot: {
            "Dē quō cōgitās?": "The pronoun alone: “About whom?” or “About what?” It names no crime.",
            "Dē quā scelere cōgitās?": "<i>Quā</i> is the feminine ablative (the adjective’s and relative’s): <i>scelus</i> is neuter.",
            "Dē quō scelus cōgitās?": "<i>Scelus</i> is the subject or object form, a neuter of the third: after <i>dē</i> the ablative <i>scelere</i> stands."
          },
          clues: [
            { say: "The English names a crime: the question word has its noun.", eliminates: "Dē quō cōgitās?" },
            { say: "After <i>dē</i> the ablative stands: <i>scelere</i>.", eliminates: "Dē quō scelus cōgitās?" }
          ],
          why: "<i>Scelus</i> is neuter; after <i>dē</i> its ablative is <i>scelere</i>, and the question word takes the same case: <b>Dē quō scelere cōgitās?</b>" },
        { id: "c19-which-10", type: "choice", shuffle: true,
          prompt: "Which form asks “which?” with <i>puellās</i>?",
          options: forms(["quās", "quōs", "quae", "quam"]), answer: "quās",
          whyNot: {
            "quōs": "<i>Quōs</i> is the masculine plural object form (the pronoun’s and relative’s too): <i>puella</i> is feminine.",
            "quae": "<i>Quae</i> is the feminine subject form (one or several) or the neuter plural: <i>puellās</i> is none of them.",
            "quam": "<i>Quam</i> is the feminine object form of one: <i>puellās</i> is several."
          },
          clues: [
            { say: "<i>Puella</i> is feminine: not the masculine.", eliminates: "quōs" },
            { say: "<i>Puellās</i> is several: not the form of one.", eliminates: "quam" }
          ],
          why: "<i>Puellās</i> is feminine, several, the object: <b>quās</b>, the feminine plural object form." },
        { id: "c19-which-11", type: "choice", shuffle: true,
          prompt: "Which form asks “which?” with <i>amīcōs</i>?",
          options: forms(["quōs", "quās", "quem", "quibus"]), answer: "quōs",
          whyNot: {
            "quās": "<i>Quās</i> is the feminine plural object form (the pronoun’s and relative’s too): <i>amīcus</i> is masculine.",
            "quem": "<i>Quem</i> is the masculine object form of one (also the pronoun’s “whom?”): <i>amīcōs</i> is several.",
            "quibus": "<i>Quibus</i> is the dative and ablative of several, every gender: <i>amīcōs</i> is the object form."
          },
          clues: [
            { say: "<i>Amīcus</i> is masculine: not the feminine.", eliminates: "quās" },
            { say: "<i>Amīcōs</i> is several: not the form of one.", eliminates: "quem" }
          ],
          why: "<i>Amīcōs</i> is masculine, several, the object: <b>quōs</b>, the masculine plural object form." },
        { id: "c19-which-12", type: "choice", shuffle: true,
          prompt: "Which form asks “which?” with <i>soror</i>?",
          options: forms(["quae", "quam", "quod", "quās"]), answer: "quae",
          whyNot: {
            "quam": "<i>Quam</i> is the feminine object form: <i>soror</i> is the subject form.",
            "quod": "<i>Quod</i> is the neuter (also the relative’s, and “because”): <i>soror</i> is feminine.",
            "quās": "<i>Quās</i> is the feminine plural object form: <i>soror</i> is one, and the subject form."
          },
          clues: [
            { say: "<i>Soror</i> is feminine: not the neuter.", eliminates: "quod" },
            { say: "<i>Soror</i> is one: not the plural.", eliminates: "quās" }
          ],
          why: "<i>Soror</i> is feminine, one, the subject: <b>quae</b>, though <i>soror</i> does not end in <b>-a</b>. <i>Quae</i> is also the neuter plural." }
      ]
    },
    /* ============================ FILE 7 ============================ */
    {
      id: "c19-words", n: 7, title: "Judges, Proofs and New Words",
      blurb: "A judge, a proof, a family, and Greece.",
      briefing: [
        { mood: "wave",
          say: "New nouns: <i>argūmentum</i>, “proof”; <i>auctor</i>, “author”; <i>beneficium</i>, “kindness, favor”; <i>familia</i>, “family”; <i>Graecia</i>, “Greece”." },
        { mood: "point",
          say: "More: <i>iūdex</i>, “judge” (<i>iūdicis</i>); <i>iūdicium</i>, “judgment, decision”; <i>scelus</i>, “crime” (<i>sceleris</i>); <i>certus</i>, “sure”; <i>gravis</i>, “heavy, serious”." },
        { mood: "think", show: "recap",
          say: "<i>Immortālis</i>, “immortal”; <i>nisi</i>, “except, unless”; <i>contrā</i> + accusative, “against”; <i>at</i>, “but”; <i>iam</i>, “already”; <i>dēlectō</i>, <i>līberō</i>, <i>parō</i>." },
        { mood: "point",
          say: "<i>Familia</i> is not <i>fīlia</i>, “daughter”. <i>Scelus</i> goes like <i>genus</i>: a neuter of the third declension, <i>scelus, sceleris</i>." },
        { mood: "search",
          say: "Learn the new words, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "argūmentum (proof); auctor (author); scelus, sceleris (crime)" },
          { k: "nom", text: "familia (family), not fīlia; iūdex (judge); iūdicium (judgment)" },
          { k: "nom", text: "certus (sure); gravis (heavy); immortālis (immortal)" },
          { k: "verb", text: "dēlectō (delight); līberō (free); parō (prepare)" }
        ]
      },
      questions: [
        { id: "c19-words-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The judge already has the <u>proof</u>.”" + GAP_PROMPT,
          words: [n("Iūdex", "nom", "iūdex"), IAM(false), T(n("argūmentum", "acc", "argūmentum")), P(v("habet", "habeō", "has"), ".")],
          translation: "The judge already has the <b>proof</b>.",
          options: forms(["argūmentum", "iūdicium", "beneficium", "officium"]), answer: "argūmentum",
          whyNot: {
            "iūdicium": "<i>Iūdicium</i> is “judgment, decision”: the judge’s own decision, not the proof.",
            "beneficium": "<i>Beneficium</i> is “kindness, favor”.",
            "officium": "<i>Officium</i> is “duty”."
          },
          clues: [
            { say: "Not the judge’s own decision.", eliminates: "iūdicium" },
            { say: "Not a kindness done to someone.", eliminates: "beneficium" }
          ],
          why: "<b>Argūmentum</b>, “proof”: what shows that a thing is so. The judge has it; the decision, <i>iūdicium</i>, comes after." },
        { id: "c19-words-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>author</u> of the book is coming.”" + GAP_PROMPT,
          words: [T(n("Auctor", "nom", "auctor")), n("librī", "gen", "liber"), P(v("venit", "veniō", "is coming"), ".")],
          translation: "The <b>author</b> of the book is coming.",
          options: forms(["Auctor", "Audītor", "Iūdex", "Senex"]), answer: "Auctor",
          whyNot: {
            "Audītor": "<i>Audītor</i> looks like <i>auctor</i>, but it means “listener”.",
            "Iūdex": "<i>Iūdex</i> is “judge”.",
            "Senex": "<i>Senex</i> is “old man”."
          },
          clues: [
            { say: "The one who wrote the book: not the one who hears it.", eliminates: "Audītor" },
            { say: "Not an old man.", eliminates: "Senex" }
          ],
          why: "<b>Auctor</b>, <i>auctōris</i>, m., “author”: the one who makes a book or a plan. <i>Auctor librī</i>, “the author of the book”." },
        { id: "c19-words-3", type: "choice", shuffle: true,
          prompt: "Which word means “kindness, favor”?",
          options: forms(["beneficium", "vitium", "remedium", "prīncipium"]), answer: "beneficium",
          whyNot: {
            "vitium": "<i>Vitium</i> is “fault, crime, vice”.",
            "remedium": "<i>Remedium</i> is “cure, remedy”.",
            "prīncipium": "<i>Prīncipium</i> is “beginning”."
          },
          clues: [
            { say: "Not a fault: that is the opposite of a kindness.", eliminates: "vitium" },
            { say: "Not a cure for an illness.", eliminates: "remedium" }
          ],
          why: "<b>Beneficium</b>, “kindness, favor”: a good deed done for someone (<i>bene</i>, “well”)." },
        { id: "c19-words-4", type: "choice", shuffle: true,
          prompt: "Which word means “household, family”?",
          options: forms(["familia", "fīlia", "patria", "fāma"]), answer: "familia",
          whyNot: {
            "fīlia": "<i>Fīlia</i> looks like <i>familia</i>, but it means “daughter”.",
            "patria": "<i>Patria</i> is “fatherland, native land”.",
            "fāma": "<i>Fāma</i> is “rumor, report; fame”."
          },
          clues: [
            { say: "Not one daughter: the whole household.", eliminates: "fīlia" },
            { say: "Not what people say: not a rumor.", eliminates: "fāma" }
          ],
          why: "<b>Familia</b>, “household, family”: everyone in one house. <i>Fīlia</i>, “daughter”, is shorter." },
        { id: "c19-words-5", type: "choice", shuffle: true,
          prompt: "Which word means “Greece”?",
          options: forms(["Graecia", "Graecus", "Italia", "Asia"]), answer: "Graecia",
          whyNot: {
            "Graecus": "<i>Graecus</i> looks alike: “a Greek” (the noun) or “Greek” (the adjective). Not the land.",
            "Italia": "<i>Italia</i> is “Italy”.",
            "Asia": "<i>Asia</i> is “Asia (Minor)”."
          },
          clues: [
            { say: "The land, not a person of it.", eliminates: "Graecus" },
            { say: "Not Italy.", eliminates: "Italia" }
          ],
          why: "<b>Graecia</b>, “Greece”: the land of the Greeks, the <i>Graecī</i>." },
        { id: "c19-words-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The decision <u>of the judge</u> is certain.”" + GAP_PROMPT,
          words: [n("Iūdicium", "nom", "iūdicium"), T(n("iūdicis", "gen", "iūdex")), A(n("certum", "nom", "certus"), "Iūdicium"), P(v("est", "sum", "is"), ".")],
          translation: "The decision <b>of the judge</b> is certain.",
          options: forms(["iūdicis", "iūdiciī", "iūdicī", "iūdicum"]), answer: "iūdicis",
          whyNot: {
            "iūdiciī": "<i>Iūdiciī</i> is the genitive of <i>iūdicium</i>: “of the decision”, not “of the judge”.",
            "iūdicī": "<i>Iūdicī</i> is the dative of <i>iūdex</i>: “to / for the judge”.",
            "iūdicum": "<i>Iūdicum</i> is the genitive of several: “of the judges”."
          },
          clues: [
            { say: "Of the judge, a person: not of the decision.", eliminates: "iūdiciī" },
            { say: "One judge: not several.", eliminates: "iūdicum" }
          ],
          why: "<i>Iūdex</i>, <b>iūdicis</b>, m.: the stem is <i>iūdic-</i>, as <i>rēx</i>, <i>rēgis</i>. <i>Iūdicis</i>, “of the judge”." },
        { id: "c19-words-7", type: "choice", shuffle: true, gap: true,
          prompt: "“Today the judge gave a <u>decision</u>.”" + GAP_PROMPT,
          words: [HODIE(true), n("iūdex", "nom", "iūdex"), T(n("iūdicium", "acc", "iūdicium")), P(v("dedit", "dō", "gave"), ".")],
          translation: "Today the judge gave a <b>decision</b>.",
          options: forms(["iūdicium", "iūdicem", "beneficium", "argūmentum"]), answer: "iūdicium",
          whyNot: {
            "iūdicem": "<i>Iūdicem</i> is the object form of <i>iūdex</i>: “the judge”, a person, not a decision.",
            "beneficium": "<i>Beneficium</i> is “kindness, favor”.",
            "argūmentum": "<i>Argūmentum</i> is “proof”."
          },
          clues: [
            { say: "A thing the judge gives, not a person.", eliminates: "iūdicem" },
            { say: "Not a proof: the judge gives it after the proofs.", eliminates: "argūmentum" }
          ],
          why: "<b>Iūdicium</b>, “judgment, decision”: what a judge, <i>iūdex</i>, gives. A neuter: its object form is <i>iūdicium</i>." },
        { id: "c19-words-8", type: "choice", shuffle: true, gap: true,
          prompt: "“My brother saw the <u>crime</u>.”" + GAP_PROMPT,
          words: [n("Frāter", "nom", "frāter"), A(n("meus", "nom", "meus"), "Frāter"), T(n("scelus", "acc", "scelus")), P(v("vīdit", "videō", "saw"), ".")],
          translation: "My brother saw the <b>crime</b>.",
          options: forms(["scelus", "scelera", "sceleris", "scelere"]), answer: "scelus",
          whyNot: {
            "scelera": "<i>Scelera</i> is the subject or object form of several: “the crimes”. The English says one.",
            "sceleris": "<i>Sceleris</i> is the genitive: “of the crime”.",
            "scelere": "<i>Scelere</i> is the ablative: “by / with the crime”."
          },
          clues: [
            { say: "One crime: not several.", eliminates: "scelera" },
            { say: "The object: not “of the crime”.", eliminates: "sceleris" }
          ],
          why: "<i>Scelus</i>, <i>sceleris</i>, n., a neuter of the third like <i>genus</i>: its object form is its subject form, <b>scelus</b>." },
        { id: "c19-words-9", type: "choice", shuffle: true,
          prompt: "Which word means “sure, certain”?",
          options: forms(["certus", "cārus", "caecus", "salvus"]), answer: "certus",
          whyNot: {
            "cārus": "<i>Cārus</i> is “dear”.",
            "caecus": "<i>Caecus</i> is “blind”.",
            "salvus": "<i>Salvus</i> is “safe, sound”."
          },
          clues: [
            { say: "Not loved: not “dear”.", eliminates: "cārus" },
            { say: "Not “safe”.", eliminates: "salvus" }
          ],
          why: "<b>Certus</b>, “sure, certain”, goes like <i>magnus</i>: <i>certa</i>, <i>certum</i>." },
        { id: "c19-words-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The citizens carry a <u>heavy</u> book.”" + GAP_PROMPT,
          words: [n("Cīvēs", "nom", "cīvis"), n("librum", "acc", "liber"), T(A(n("gravem", "acc", "gravis"), "librum")), P(v("gerunt", "gerō", "carry"), ".")],
          translation: "The citizens carry a <b>heavy</b> book.",
          options: forms(["gravem", "levem", "brevem", "dulcem"]), answer: "gravem",
          whyNot: {
            "levem": "<i>Levem</i> is “light”, the opposite of heavy.",
            "brevem": "<i>Brevem</i> is “short”.",
            "dulcem": "<i>Dulcem</i> is “sweet”."
          },
          clues: [
            { say: "Not light: the opposite.", eliminates: "levem" },
            { say: "Not sweet.", eliminates: "dulcem" }
          ],
          why: "<b>Gravem</b>, of <i>gravis</i>, like <i>fortem</i>: “heavy” of a thing; of a person or a matter, “serious, important”." },
        { id: "c19-words-11", type: "choice", shuffle: true, gap: true,
          prompt: "“Your (sg.) fame is <u>immortal</u>.”" + GAP_PROMPT,
          words: [n("Glōria", "nom", "glōria"), A(n("tua", "nom", "tuus"), "Glōria"), T(A(n("immortālis", "nom", "immortālis"), "Glōria")), P(v("est", "sum", "is"), ".")],
          translation: "Your (sg.) fame is <b>immortal</b>.",
          options: forms(["immortālis", "mortālis", "brevis", "dulcis"]), answer: "immortālis",
          whyNot: {
            "mortālis": "<i>Mortālis</i> is “mortal”, the opposite.",
            "brevis": "<i>Brevis</i> is “short”.",
            "dulcis": "<i>Dulcis</i> is “sweet”."
          },
          clues: [
            { say: "Fame that lasts: not “mortal”.", eliminates: "mortālis" },
            { say: "Not short.", eliminates: "brevis" }
          ],
          why: "<b>Immortālis</b>, like <i>fortis</i>: “immortal”, lasting. Here <i>im-</i> says “not”: <i>mortālis</i> is “mortal”." },
        { id: "c19-words-12", type: "choice", shuffle: true, gap: true,
          prompt: "“No one came <u>except</u> the judge.”" + GAP_PROMPT,
          words: [n("Nēmō", "nom", "nēmō"), T(x("nisi", "nisi", "except")), n("iūdex", "nom", "iūdex"), P(v("vēnit", "veniō", "came"), ".")],
          translation: "No one came <b>except</b> the judge.",
          options: forms(["nisi", "tamen", "quoque", "hodiē"]), answer: "nisi",
          whyNot: {
            "tamen": "<i>Tamen</i> is “nevertheless, still”: “Yet no judge came.” It fits, but it does not say except.",
            "quoque": "<i>Quoque</i> is “also, too”: “No judge came either.”",
            "hodiē": "<i>Hodiē</i> is “today”: “No judge came today.”"
          },
          clues: [
            { say: "Not “today”: the English names no day.", eliminates: "hodiē" },
            { say: "Not “also”: the judge is the one who came.", eliminates: "quoque" }
          ],
          why: "<b>Nisi</b>, “except”: no one but the judge came. In a longer sentence <i>nisi</i> is also “unless, if … not”." },
        { id: "c19-words-13", type: "choice", shuffle: true, gap: true,
          prompt: "“My sister spoke <u>against</u> the plan.”" + GAP_PROMPT,
          words: [n("Soror", "nom", "soror"), A(n("mea", "nom", "meus"), "Soror"), T(x("contrā", "contrā", "against")), n("cōnsilium", "acc", "cōnsilium", { tag: "after contrā" }), P(v("dīxit", "dīcō", "spoke"), ".")],
          translation: "My sister spoke <b>against</b> the plan.",
          options: forms(["contrā", "ad", "post", "ante"]), answer: "contrā",
          whyNot: {
            "ad": "<i>Ad</i> is “to, toward”.",
            "post": "<i>Post</i> is “after, behind”.",
            "ante": "<i>Ante</i> is “before, in front of”."
          },
          clues: [
            { say: "Not “to”: she spoke against it.", eliminates: "ad" },
            { say: "Not “after” the plan.", eliminates: "post" }
          ],
          why: "<b>Contrā</b> with the accusative, “against”: <i>contrā cōnsilium</i>, “against the plan”." },
        { id: "c19-words-14", type: "choice", shuffle: true, gap: true,
          prompt: "“The poems <u>delight</u> the family.”" + GAP_PROMPT,
          words: [n("Carmina", "nom", "carmen"), n("familiam", "acc", "familia"), T(P(v("dēlectant", "dēlectō", "delight"), "."))],
          translation: "The poems <b>delight</b> the family.",
          options: forms(["dēlectant", "līberant", "parant", "culpant"]), answer: "dēlectant",
          whyNot: {
            "līberant": "<i>Līberant</i> is “they free”.",
            "parant": "<i>Parant</i> is “they prepare”.",
            "culpant": "<i>Culpant</i> is “they blame”."
          },
          clues: [
            { say: "Poems give joy: they do not blame.", eliminates: "culpant" },
            { say: "Poems do not set anyone free.", eliminates: "līberant" }
          ],
          why: "<b>Dēlectant</b>, of <i>dēlectō</i>, “delight”, like <i>amant</i>: the poems give the family joy." },
        { id: "c19-words-15", type: "choice", shuffle: true, gap: true,
          prompt: "“The consul <u>freed</u> the state.”" + GAP_PROMPT,
          words: [n("Cōnsul", "nom", "cōnsul"), n("cīvitātem", "acc", "cīvitās"), T(P(v("līberāvit", "līberō", "freed"), "."))],
          translation: "The consul <b>freed</b> the state.",
          options: forms(["līberāvit", "dēlectāvit", "parāvit", "vocāvit"]), answer: "līberāvit",
          whyNot: {
            "dēlectāvit": "<i>Dēlectāvit</i> is “delighted”.",
            "parāvit": "<i>Parāvit</i> is “prepared”.",
            "vocāvit": "<i>Vocāvit</i> is “called”."
          },
          clues: [
            { say: "Not “called”.", eliminates: "vocāvit" },
            { say: "Not “prepared”.", eliminates: "parāvit" }
          ],
          why: "<b>Līberāvit</b>, the perfect of <i>līberō</i>, “free”: the consul made the state free." },
        { id: "c19-words-16", type: "choice", shuffle: true,
          prompt: "Which entry means “prepare, provide”?",
          options: forms(["parō, parāre, parāvī, parātum", "satiō, satiāre, satiāvī, satiātum", "creō, creāre, creāvī, creātum", "mūtō, mūtāre, mūtāvī, mūtātum"]), answer: "parō, parāre, parāvī, parātum",
          whyNot: {
            "satiō, satiāre, satiāvī, satiātum": "<i>Satiō</i> is “satisfy”.",
            "creō, creāre, creāvī, creātum": "<i>Creō</i> is “create”.",
            "mūtō, mūtāre, mūtāvī, mūtātum": "<i>Mūtō</i> is “change”."
          },
          clues: [
            { say: "Not “create”: nothing new is made.", eliminates: "creō, creāre, creāvī, creātum" },
            { say: "Not “change”.", eliminates: "mūtō, mūtāre, mūtāvī, mūtātum" }
          ],
          why: "<b>Parō</b>, <i>parāre, parāvī, parātum</i>, “prepare, provide”: a verb of the first conjugation, like <i>amō</i>." }
      ]
    },
    /* ============================ FILE 8 ============================ */
    {
      id: "c19-final", n: 8, title: "Final Files: Chapter 19", notebook: "c19-perfect-passive",
      blurb: "Was, had been, will have been: and who did it?",
      briefing: [
        { mood: "wave",
          say: "The last file of chapter 19: the perfect passive system, the fourth parts, and the question words <i>quis</i> and <i>quī?</i>." },
        { mood: "point",
          say: "Here the participle with <i>est</i> says “was” or “has been”; with <i>erat</i>, “had been”; with <i>erit</i>, “will have been”." },
        { mood: "think", show: "recap",
          say: "The participle agrees with the subject: <i>laudātus</i> (a man), <i>laudāta</i> (a woman), <i>laudātum</i> (a neuter, as <i>dōnum</i>); <i>laudāta sunt</i>, several neuters." },
        { mood: "point", point: "notebook", chart: "c19-perfect-passive",
          say: "The chart of <i>laudō</i> is in your <b>Notebook</b>. Here <i>quis</i> stands alone; <i>quī?</i> goes with a noun." },
        { mood: "search",
          say: "Close the case, Detective." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "perfect: laudātus sum “I was praised, I have been praised”" },
          { k: "verb", text: "pluperfect: laudātus eram “I had been praised”" },
          { k: "verb", text: "future perfect: laudātus erō “I will have been praised”" },
          { k: "verb", text: "laudāta (feminine), laudātum (neuter)" },
          { k: "nom", text: "alone: quis, quid “who? what?”; with a noun: quī, quae, quod" }
        ]
      },
      questions: [
        { id: "c19-fin-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The poet <u>was named</u> judge.”" + GAP_PROMPT,
          words: [S(n("Poēta", "nom", "poēta")), n("iūdex", "nom", "iūdex"), T(P(ppv("appellātus est", "appellō", "was named"), "."))],
          translation: "The poet <b>was named</b> judge.",
          options: forms(["appellātus est", "appellātur", "appellāvit", "appellātus erat"]), answer: "appellātus est",
          whyNot: {
            "appellātur": "<i>Appellātur</i> is the present passive, “is named”. Here <i>est</i> beside the participle says “was”.",
            "appellāvit": "<i>Appellāvit</i> is the active perfect, “named”: then the poet would do the naming.",
            "appellātus erat": "<i>Erat</i> beside the participle makes the pluperfect: “had been named”."
          },
          clues: [
            { say: "The poet did not do the naming: not the active.", eliminates: "appellāvit" },
            { say: "“Was”, not “had been”: <i>est</i>, not <i>erat</i>.", eliminates: "appellātus erat" }
          ],
          why: "<b>Appellātus est</b>: the participle with <i>est</i> says “was named” or “has been named”, not “is named”." },
        { id: "c19-fin-2", type: "choice", shuffle: true, gap: true,
          prompt: "“We <u>were admitted</u> into the city.”" + GAP_PROMPT,
          words: [x("In", "in", "into"), n("urbem", "acc", "urbs", { tag: "after in" }), T(P(ppv("admissī sumus", "admittō", "we were admitted"), "."))],
          translation: "We <b>were admitted</b> into the city.",
          options: forms(["admissī sumus", "admissī erāmus", "admīsimus", "missī sumus"]), answer: "admissī sumus",
          whyNot: {
            "admissī erāmus": "<i>Erāmus</i> beside the participle makes the pluperfect: “we had been admitted”.",
            "admīsimus": "<i>Admīsimus</i> is the active perfect: “we admitted, we let in”. Here we were the ones let in.",
            "missī sumus": "<i>Missī</i> is the participle of <i>mittō</i>: “we were sent”. <i>Admissum</i> is <i>admittō</i>’s."
          },
          clues: [
            { say: "We were the ones let in: not the active.", eliminates: "admīsimus" },
            { say: "<i>Admittō</i>’s participle keeps its <i>ad-</i>.", eliminates: "missī sumus" }
          ],
          why: "<b>Admissī sumus</b>: the participle with <i>sumus</i> says “we were admitted”, “we were let in”, not “we are let in”." },
        { id: "c19-fin-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The queen <u>had been taught</u> by the poet.”" + GAP_PROMPT,
          words: [S(n("Rēgīna", "nom", "rēgīna")), AB("ā"), n("poētā", "agent", "poēta"), T(P(ppv("docta erat", "doceō", "had been taught"), "."))],
          translation: "The queen <b>had been taught</b> by the poet.",
          options: forms(["docta erat", "docuerat", "docēbātur", "docta est"]), answer: "docta erat",
          whyNot: {
            "docuerat": "<i>Docuerat</i> is the active pluperfect, “had taught”: then the queen would do the teaching.",
            "docēbātur": "<i>Docēbātur</i> has the tense sign <i>-bā-</i>: the imperfect passive, “was being taught”.",
            "docta est": "<i>Est</i> makes the perfect, “was taught”; as an adjective, <i>docta est</i> is “is learned”. Not “had been”."
          },
          clues: [
            { say: "The queen was the one taught: not the active.", eliminates: "docuerat" },
            { say: "“Had been”: <i>erat</i>, not <i>est</i>.", eliminates: "docta est" }
          ],
          why: "<b>Docta erat</b>: the participle with <i>erat</i> says “had been taught”. <i>Docta</i> agrees with <i>rēgīna</i>." },
        { id: "c19-fin-4", type: "choice", shuffle: true, gap: true,
          prompt: "“By tomorrow the proof <u>will have been found</u>.”" + GAP_PROMPT,
          words: [CRAS(true), S(n("argūmentum", "nom", "argūmentum")), T(P(ppv("inventum erit", "inveniō", "will have been found"), "."))],
          translation: "By tomorrow the proof <b>will have been found</b>.",
          options: forms(["inventum erit", "inventum erat", "inveniet", "invēnerit"]), answer: "inventum erit",
          whyNot: {
            "inventum erat": "<i>Erat</i>, one letter from <i>erit</i>, makes the pluperfect: “had been found”.",
            "inveniet": "<i>Inveniet</i> is the active future: “he / she / it will find”.",
            "invēnerit": "<i>Invēnerit</i> is the active, “he / she / it will have found”. The English asks the passive."
          },
          clues: [
            { say: "Beside the participle <i>erit</i> says “will have been”; <i>erat</i>, “had been”.", eliminates: "inventum erat" },
            { say: "The proof will have been found: not the active.", eliminates: "invēnerit" }
          ],
          why: "<b>Inventum erit</b>: the participle with <i>erit</i> says “will have been found”. <i>Inventum</i> agrees with <i>argūmentum</i>, a neuter." },
        { id: "c19-fin-5", type: "choice", shuffle: true,
          prompt: "Which form fills the empty row of this chart of <i>mittō, mittere</i>, “send”?",
          chart: chart("The <b>future perfect passive</b> of <i>mittō</i>", ["missus erō", "missus eris", "missus erit", "missī erimus", "missī eritis", "missī erunt"], "3p",
            { caption: "The future perfect passive of mittō", tense: "futppass", verb: "ch11-mitto" }),
          options: forms(["missī erunt", "missī erant", "mīserint", "missī sunt"]), answer: "missī erunt",
          whyNot: {
            "missī erant": "<i>Erant</i> makes the pluperfect: “they had been sent”.",
            "mīserint": "<i>Mīserint</i> is the active future perfect, “they will have sent”: <b>-erint</b>, not <i>erunt</i>.",
            "missī sunt": "<i>Sunt</i> makes the perfect: “they were sent, have been sent”."
          },
          clues: [
            { say: "The other rows have <i>erō</i>, <i>eris</i>, <i>erit</i>: not <i>sunt</i>.", eliminates: "missī sunt" },
            { say: "Every row is two words: the participle and a form of <i>sum</i>.", eliminates: "mīserint" }
          ],
          why: "The future perfect passive: the participle with <i>erō, eris, erit</i> …; for “they”, <b>missī erunt</b>, “they will have been sent”." },
        { id: "c19-fin-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The words <u>were understood</u> by the students.”" + GAP_PROMPT,
          words: [S(n("Verba", "nom", "verbum")), AB("ā"), n("discipulīs", "agent", "discipulus"), T(P(ppv("intellēcta sunt", "intellegō", "were understood"), "."))],
          translation: "The words <b>were understood</b> by the students.",
          options: forms(["intellēcta sunt", "intellēcta est", "intellēctī sunt", "intellēxērunt"]), answer: "intellēcta sunt",
          whyNot: {
            "intellēcta est": "<i>Intellēcta est</i> is the feminine of one, “she / it was understood”: <i>verba</i> is several, and neuter.",
            "intellēctī sunt": "<i>Intellēctī</i> is the masculine plural: <i>verbum</i> is neuter.",
            "intellēxērunt": "<i>Intellēxērunt</i> is the active perfect, “they understood”. The English says the words were understood."
          },
          clues: [
            { say: "<i>Verba</i> is several: <i>sunt</i>, not <i>est</i>.", eliminates: "intellēcta est" },
            { say: "<i>Verbum</i> is neuter: not the masculine.", eliminates: "intellēctī sunt" }
          ],
          why: "<i>Verba</i> is neuter and several: <b>intellēcta sunt</b>. Here <i>sunt</i>, not the participle’s <b>-a</b>, shows there are several." },
        { id: "c19-fin-7", type: "choice", shuffle: true,
          prompt: "Which is the fourth part of <i>legō</i>, “read”?",
          options: forms(["lēctum", "dīlēctum", "neglēctum", "līberātum"]), answer: "lēctum",
          whyNot: {
            "dīlēctum": "<i>Dīlēctum</i> is the fourth part of <i>dīligō</i>, “esteem, love”.",
            "neglēctum": "<i>Neglēctum</i> is the fourth part of <i>neglegō</i>, “neglect”.",
            "līberātum": "<i>Līberātum</i> is the fourth part of <i>līberō</i>, “free”: an <b>-ātum</b> of the first conjugation."
          },
          clues: [
            { say: "<i>Legō</i> is of the third conjugation: not an <b>-ātum</b>.", eliminates: "līberātum" },
            { say: "Nothing in front of <i>legō</i>: no <i>neg-</i>.", eliminates: "neglēctum" }
          ],
          why: "<i>Legō, legere, lēgī,</i> <b>lēctum</b>: its participle is <i>lēctus</i>. The fourth part is learned with the verb." },
        { id: "c19-fin-8", type: "choice", shuffle: true,
          prompt: "Which is the fourth part of <i>moveō</i>, “move”?",
          options: forms(["mōtum", "mōvī", "mixtum", "dēlētum"]), answer: "mōtum",
          whyNot: {
            "mōvī": "<i>Mōvī</i> is <i>moveō</i>’s own third part: “I moved”.",
            "mixtum": "<i>Mixtum</i> is the fourth part of <i>misceō</i>, “mix”: its participle <i>mixtus</i>, “mixed”.",
            "dēlētum": "<i>Dēlētum</i> is the fourth part of <i>dēleō</i>, “destroy”: its participle <i>dēlētus</i>."
          },
          clues: [
            { say: "The third part, “I moved”, is not the fourth.", eliminates: "mōvī" },
            { say: "Not <i>misceō</i>’s: there is no x in <i>moveō</i>.", eliminates: "mixtum" }
          ],
          why: "<i>Moveō, movēre, mōvī,</i> <b>mōtum</b>: one to learn, not <b>-itum</b>. Its participle is <i>mōtus</i>, “moved”." },
        { id: "c19-fin-9", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>What</u> crime did the author commit?”" + GAP_PROMPT,
          words: [T(qa("Quod", "acc", "what?", "scelus")), n("scelus", "acc", "scelus"), n("auctor", "nom", "auctor"), P(v("commīsit", "committō", "committed"), "?")],
          translation: "<b>What</b> crime did the author commit?",
          options: forms(["Quod", "Quid", "Quem", "Quam"]), answer: "Quod",
          whyNot: {
            "Quid": "<i>Quid</i> is the pronoun, which stands alone. Before <i>scelus</i>, a neuter noun, the adjective stands.",
            "Quem": "<i>Quem</i> is the masculine object form (and the pronoun’s “whom?”): <i>scelus</i> is a neuter of the third.",
            "Quam": "<i>Quam</i> is the feminine object form: <i>scelus</i> is neuter."
          },
          clues: [
            { say: "<i>Scelus</i> is neuter: not the feminine.", eliminates: "Quam" },
            { say: "<i>Scelus</i> goes like <i>genus</i>, a neuter: not the masculine.", eliminates: "Quem" }
          ],
          why: "Before its noun the adjective stands: <b>Quod</b> <i>scelus</i>, “what crime?”. <i>Scelus, sceleris</i> is a neuter of the third." },
        { id: "c19-fin-10", type: "choice", shuffle: true,
          prompt: "Which sentence says “Whom did the family help?”",
          options: forms(["Quem familia iūvit?", "Cīvis quem familia iūvit venit.", "Quis familiam iūvit?", "Quid familia iūvit?"]), answer: "Quem familia iūvit?",
          whyNot: {
            "Cīvis quem familia iūvit venit.": "A statement: here <i>quem</i> is the relative, pointing back to <i>cīvis</i>. It asks nothing.",
            "Quis familiam iūvit?": "<i>Quis</i> is the subject: “Who helped the family?” Turned round.",
            "Quid familia iūvit?": "<i>Quid</i> asks “what?”, a thing: “What did the family help?”"
          },
          clues: [
            { say: "The sentence asks: it ends in “?”.", eliminates: "Cīvis quem familia iūvit venit." },
            { say: "The family does the helping: <i>familia</i> is the subject.", eliminates: "Quis familiam iūvit?" }
          ],
          why: "<b>Quem familia iūvit?</b> asks: the one helped is the object, a person, <i>quem</i>. A relative points back to an antecedent." },
        { id: "c19-fin-11", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Who</u> freed Greece?”" + GAP_PROMPT,
          words: [T(qs("Quis", "nom", "who?")), n("Graeciam", "acc", "Graecia"), P(v("līberāvit", "līberō", "freed"), "?")],
          translation: "<b>Who</b> freed Greece?",
          options: forms(["Quis", "Quem", "Cui", "Quid"]), answer: "Quis",
          whyNot: {
            "Quem": "<i>Quem</i> is the object form, “whom?” (the adjective’s and relative’s too). <i>Graeciam</i> is the object.",
            "Cui": "<i>Cui</i> is the dative of every gender, “to whom?” (the adjective’s and relative’s too): not the subject.",
            "Quid": "<i>Quid</i> asks “what?”, of a thing. The English asks who: a person."
          },
          clues: [
            { say: "<i>Graeciam</i> is the object already: the gap is the subject.", eliminates: "Quem" },
            { say: "A person freed it: “who?”, not “what?”.", eliminates: "Quid" }
          ],
          why: "<i>Līberāvit</i> needs a subject, a person: <b>Quis</b>, “who?”. <i>Graeciam</i> is the object." },
        { id: "c19-fin-12", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>But</u> the judge did not come.”" + GAP_PROMPT,
          words: [T(x("At", "at", "but")), n("iūdex", "nom", "iūdex"), NON(), P(v("vēnit", "veniō", "came"), ".")],
          translation: "<b>But</b> the judge did not come.",
          options: forms(["At", "Et", "Nam", "Itaque"]), answer: "At",
          whyNot: {
            "Et": "<i>Et</i> is “and”.",
            "Nam": "<i>Nam</i> is “for”: it gives a reason.",
            "Itaque": "<i>Itaque</i> is “and so, therefore”."
          },
          clues: [
            { say: "Not “and”: the sentence turns against what came before.", eliminates: "Et" },
            { say: "Not “therefore”.", eliminates: "Itaque" }
          ],
          why: "<b>At</b>, “but”: it sets this sentence against what came before." },
        { id: "c19-fin-13", type: "choice", shuffle: true, gap: true,
          prompt: "“The mother has <u>already</u> been called.”" + GAP_PROMPT,
          words: [S(n("Māter", "nom", "māter")), T(IAM(false)), P(ppv("vocāta est", "vocō", "has been called"), ".")],
          translation: "The mother has <b>already</b> been called.",
          options: forms(["iam", "ōlim", "numquam", "diū"]), answer: "iam",
          whyNot: {
            "ōlim": "<i>Ōlim</i> is “once, long ago”.",
            "numquam": "<i>Numquam</i> is “not ever”: then the mother would not be called.",
            "diū": "<i>Diū</i> is “for a long time”."
          },
          clues: [
            { say: "Not “long ago”.", eliminates: "ōlim" },
            { say: "She has been called: not “not ever”.", eliminates: "numquam" }
          ],
          why: "<b>Iam</b>, “already”: the calling is done. <i>Vocāta est</i>, “has been called”, agrees with <i>māter</i>." },
        { id: "c19-fin-14", type: "choice", shuffle: true,
          prompt: "<i>Rēx ā frātre iūtus erat.</i> Which sentence says the same in the <b>active</b>?",
          options: forms(["Frāter rēgem iūverat.", "Frāter rēgem iūvit.", "Rēx frātrem iūverat.", "Frātrēs rēgem iūverant."]), answer: "Frāter rēgem iūverat.",
          whyNot: {
            "Frāter rēgem iūvit.": "<i>Iūvit</i> is the perfect, “helped”: <i>erat</i> beside the participle says “had been”, so <i>iūverat</i>.",
            "Rēx frātrem iūverat.": "Turned round: “The king had helped the brother.” <i>Ā frātre</i> names the doer, the brother.",
            "Frātrēs rēgem iūverant.": "<i>Frātrēs</i> is several: “The brothers had helped the king.” <i>Ā frātre</i> is one."
          },
          clues: [
            { say: "<i>Erat</i> beside the participle: the active is the pluperfect.", eliminates: "Frāter rēgem iūvit." },
            { say: "<i>Ā frātre</i> is one brother.", eliminates: "Frātrēs rēgem iūverant." }
          ],
          why: "The agent <i>ā frātre</i> becomes the subject <i>frāter</i>; <i>rēx</i> the object <i>rēgem</i>; <i>iūtus erat</i> becomes <b>iūverat</b>." },
        { id: "c19-fin-15", type: "choice", shuffle: true, gap: true,
          prompt: "“Praise was <u>given</u> to the author.”" + GAP_PROMPT,
          words: [S(n("Laus", "nom", "laus")), n("auctōrī", "dat", "auctor"), T(pt("data", "dō", "given")), P(v("est", "sum", "was"), ".")],
          translation: "Praise was <b>given</b> to the author.",
          options: forms(["data", "datus", "datum", "datae"]), answer: "data",
          whyNot: {
            "datus": "<i>Datus</i> is the masculine of one: <i>laus</i> is feminine, though its ending does not show it.",
            "datum": "<i>Datum</i> is the neuter of one (also the masculine object form, and <i>dō</i>’s fourth part): <i>laus</i> is feminine.",
            "datae": "<i>Datae</i> is the feminine plural (also the feminine “of, to” one): <i>laus</i> is one, and <i>est</i> says one."
          },
          clues: [
            { say: "<i>Est</i> says one: not the plural.", eliminates: "datae" },
            { say: "<i>Laus</i> is feminine: not the masculine.", eliminates: "datus" }
          ],
          why: "<i>Laus</i> is feminine, though its ending does not show it: <b>data</b> <i>est</i>, “was given”." },
        { id: "c19-fin-16", type: "choice", shuffle: true,
          prompt: "Which form means “you (pl.) had been ruled”?",
          options: forms(["rēctī erātis", "rēctī eritis", "rēxerātis", "rēctī estis"]), answer: "rēctī erātis",
          whyNot: {
            "rēctī eritis": "<i>Eritis</i> beside the participle makes the future perfect: “you (pl.) will have been ruled”.",
            "rēxerātis": "<i>Rēxerātis</i> is the active pluperfect: “you (pl.) had ruled”.",
            "rēctī estis": "<i>Estis</i> makes the perfect: “you (pl.) were ruled, have been ruled”."
          },
          clues: [
            { say: "“Had been”: <i>erātis</i>, not <i>eritis</i>.", eliminates: "rēctī eritis" },
            { say: "You (pl.) were the ones ruled: not the active.", eliminates: "rēxerātis" }
          ],
          why: "<i>Regō</i>’s fourth part is <i>rēctum</i>: <b>rēctī erātis</b>, “you (pl.) had been ruled”. <i>Erātis</i> gives the pluperfect." }
      ]
    },
  ];

  /* ------------------------------------------------------------------ export */
  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["19"] = {
    chapter: 19,
    grade: 8,
    title: "The perfect passive: <i>laudātus sum</i>; <i>quis?</i> and <i>quī?</i>",
    bookTitle: "Perfect Passive System; Interrogative Pronouns and Adjectives",
    method: [
      { title: "Two words?", text: "A participle and sum: laudātus est. Here est says “was” or “has been”, erat “had been”, erit “will have been”." },
      { title: "Whose gender?", text: "The participle agrees with the subject: laudāta (a woman), laudātum (dōnum, a neuter), laudātī (several men)." },
      { title: "A question?", text: "quis, quid alone: who? what? quī, quae, quod with a noun: which? A question mark, no antecedent." }
    ],
    wordList: {
      intro: "Every Latin word of chapter 19, and every older word that the sentences and questions of these case files use, with its full dictionary entry.",
      groups: [
        { title: "Chapter 19: nouns", items: [
          { la: "argūmentum, argūmentī", note: "n.", en: "proof, evidence, argument" },
          { la: "auctor, auctōris", note: "m.", en: "increaser, author, originator" },
          { la: "beneficium, beneficiī", note: "n.", en: "benefit, kindness; favor" },
          { la: "familia, familiae", note: "f.", en: "household, family" },
          { la: "Graecia, Graeciae", note: "f.", en: "Greece" },
          { la: "iūdex, iūdicis", note: "m.", en: "judge, juror" },
          { la: "iūdicium, iūdiciī", note: "n.", en: "judgment, decision, opinion; trial" },
          { la: "scelus, sceleris", note: "n.", en: "evil deed, crime, sin, wickedness" }
        ] },
        { title: "Chapter 19: pronouns", items: [
          { la: "quis? quid?", en: "who? whose? whom? what? which?" }
        ] },
        { title: "Chapter 19: describing words (adjectives)", items: [
          { la: "quī? quae? quod?", en: "what? which? what kind of?; what (a)! what sort of!" },
          { la: "certus, certa, certum", en: "definite, sure, certain, reliable" },
          { la: "gravis, grave", en: "heavy, weighty; serious, important; severe, grievous" },
          { la: "immortālis, immortāle", en: "immortal, not subject to death" }
        ] },
        { title: "Chapter 19: other words", items: [
          { la: "at", en: "but; but, mind you; but, you say" },
          { la: "nisi", en: "if … not, unless; except" },
          { la: "contrā (prep + acc.)", en: "against" },
          { la: "iam", en: "now, already, soon" }
        ] },
        { title: "Chapter 19: verbs (principal parts)", items: [
          { la: "dēlectō, dēlectāre, dēlectāvī, dēlectātum", en: "to delight, to charm, to please" },
          { la: "līberō, līberāre, līberāvī, līberātum", en: "to free, to liberate" },
          { la: "parō, parāre, parāvī, parātum", en: "to prepare, to provide; to get, to obtain" }
        ] },
        { title: "Older nouns (first declension)", items: [
          { la: "agricola, agricolae", note: "m.", en: "farmer" },
          { la: "Asia, Asiae", note: "f.", en: "Asia (Minor)" },
          { la: "fāma, fāmae", note: "f.", en: "rumor, report; fame, reputation" },
          { la: "fēmina, fēminae", note: "f.", en: "woman" },
          { la: "fīlia, fīliae", note: "f.", en: "daughter" },
          { la: "glōria, glōriae", note: "f.", en: "fame, glory" },
          { la: "Italia, Italiae", note: "f.", en: "Italy" },
          { la: "littera, litterae", note: "f.", en: "a letter of the alphabet" },
          { la: "litterae, litterārum", note: "f. (pl.)", en: "a letter (one that is written and sent); literature" },
          { la: "nauta, nautae", note: "m.", en: "sailor" },
          { la: "patria, patriae", note: "f.", en: "fatherland, native land, (one’s) country" },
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
          { la: "factum, factī", note: "n.", en: "deed, act, achievement" },
          { la: "fīlius, fīliī", note: "m.", en: "son" },
          { la: "Graecus, Graecī", note: "m.", en: "A Greek" },
          { la: "liber, librī", note: "m.", en: "book (not <i>līber</i>, “free”)" },
          { la: "magister, magistrī (m.); magistra, magistrae (f.)", en: "teacher" },
          { la: "medicus, medicī (m.); or medica, medicae (f.)", en: "doctor, physician" },
          { la: "officium, officiī", note: "n.", en: "duty, service" },
          { la: "prīncipium, prīncipiī", note: "n.", en: "beginning" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" },
          { la: "remedium, remediī", note: "n.", en: "cure, remedy" },
          { la: "signum, signī", note: "n.", en: "sign, signal, indication; seal" },
          { la: "verbum, verbī", note: "n.", en: "word" },
          { la: "vir, virī", note: "m.", en: "man, hero" },
          { la: "vitium, vitiī", note: "n.", en: "fault, crime, vice" }
        ] },
        { title: "Older nouns (third declension)", items: [
          { la: "audītor, audītōris", note: "m.", en: "hearer, listener, member of an audience" },
          { la: "carmen, carminis", note: "n.", en: "song, poem" },
          { la: "cīvis, cīvis", note: "m./f.", en: "citizen" },
          { la: "cīvitās, cīvitātis", note: "f.", en: "state, citizenship" },
          { la: "cōnsul, cōnsulis", note: "m.", en: "consul" },
          { la: "corpus, corporis", note: "n.", en: "body" },
          { la: "frāter, frātris", note: "m.", en: "brother" },
          { la: "genus, generis", note: "n.", en: "origin; kind, type, sort, class" },
          { la: "laus, laudis", note: "f.", en: "praise, glory, fame" },
          { la: "māter, mātris", note: "f.", en: "mother" },
          { la: "nēmō, nūllīus, nēminī, nēminem, nūllō, (or) nūllā", note: "m./f.", en: "no one, nobody (“of no one” and “from no one” are borrowed from <i>nūllus</i>)" },
          { la: "nōmen, nōminis", note: "n.", en: "name" },
          { la: "pars, partis", note: "f.", en: "part, share; direction" },
          { la: "rēx, rēgis", note: "m.", en: "king" },
          { la: "soror, sorōris", note: "f.", en: "sister" },
          { la: "tempus, temporis", note: "n.", en: "time; occasion, opportunity" },
          { la: "urbs, urbis", note: "f.", en: "city" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "bonus, bona, bonum", en: "good, kind" },
          { la: "brevis, breve", en: "short, small, brief" },
          { la: "caecus, caeca, caecum", en: "blind" },
          { la: "cārus, cāra, cārum", en: "dear (with a dative: <i>cārus mihi</i>, dear to me)" },
          { la: "doctus, docta, doctum", en: "taught, learned, skilled" },
          { la: "dulcis, dulce", en: "sweet; pleasant, agreeable" },
          { la: "fortis, forte", en: "strong, brave" },
          { la: "levis, leve", en: "light, easy, slight; trivial" },
          { la: "līber, lībera, līberum", en: "free" },
          { la: "magnus, magna, magnum", en: "large, great; important" },
          { la: "meus, mea, meum", en: "my" },
          { la: "mortālis, mortāle", en: "mortal" },
          { la: "salvus, salva, salvum", en: "safe, sound" },
          { la: "senex, senis", note: "m.", en: "old, aged; old man" },
          { la: "tuus, tua, tuum", en: "your (one person’s)" },
          { la: "vērus, vēra, vērum", en: "true, real, proper" }
        ] },
        { title: "Older pronouns", items: [
          { la: "hic, haec, hoc", en: "this; the latter; he, she, it, they" },
          { la: "quid", en: "what" },
          { la: "tū, tuī", en: "you (more than one: <i>vōs</i>)" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "admittō, admittere, admīsī, admissum", en: "to receive, to admit, to let in" },
          { la: "agō, agere, ēgī, āctum", en: "to drive, to lead, to do, to act; to pass, to spend (life or time)" },
          { la: "āmittō, āmittere, āmīsī, āmissum", en: "to send away; to lose, to let go" },
          { la: "amō, amāre, amāvī, amātum", en: "to love, to like" },
          { la: "appellō, appellāre, appellāvī, appellātum", en: "to call (by a name), to name, to address (as)" },
          { la: "audiō, audīre, audīvī, audītum", en: "to hear, to listen to" },
          { la: "capiō, capere, cēpī, captum", en: "to take, to capture, to seize, to get" },
          { la: "cōgitō, cōgitāre, cōgitāvī, cōgitātum", en: "to think, to ponder, to consider, to plan" },
          { la: "committō, committere, commīsī, commissum", en: "to entrust, to commit" },
          { la: "cōnservō, cōnservāre, cōnservāvī, cōnservātum", en: "preserve, conserve, maintain" },
          { la: "creō, creāre, creāvī, creātum", en: "to create" },
          { la: "culpō, culpāre, culpāvī, culpātum", en: "to blame, to censure" },
          { la: "cupiō, cupere, cupīvī, cupītum", en: "to desire, to wish, to long for" },
          { la: "dēleō, dēlēre, dēlēvī, dēlētum", en: "to destroy, to wipe out, to erase" },
          { la: "dēmōnstrō, dēmōnstrāre, dēmōnstrāvī, dēmōnstrātum", en: "to point out, to show, to demonstrate" },
          { la: "dīcō, dīcere, dīxī, dictum", en: "to say, to tell, to speak; to name, to call" },
          { la: "dīligō, dīligere, dīlēxī, dīlēctum", en: "to esteem, to love (third conjugation)" },
          { la: "dō, dare, dedī, datum", en: "to give, to offer" },
          { la: "doceō, docēre, docuī, doctum", en: "to teach" },
          { la: "dūcō, dūcere, dūxī, ductum", en: "to lead; to consider, to regard; to prolong" },
          { la: "exspectō, exspectāre, exspectāvī, exspectātum", en: "to look for, to expect, to await" },
          { la: "faciō, facere, fēcī, factum", en: "to make, to do, to accomplish" },
          { la: "gerō, gerere, gessī, gestum", en: "to carry; to carry on, to manage, to conduct, to wage, to accomplish, to perform" },
          { la: "habeō, habēre, habuī, habitum", en: "to have, to hold, to possess; to consider, to regard" },
          { la: "iaciō, iacere, iēcī, iactum", en: "to throw, to hurl" },
          { la: "incipiō, incipere, incēpī, inceptum", en: "to begin" },
          { la: "intellegō, intellegere, intellēxī, intellēctum", en: "to understand" },
          { la: "inveniō, invenīre, invēnī, inventum", en: "to come upon, to find, to discover" },
          { la: "iungō, iungere, iūnxī, iūnctum", en: "to join (third conjugation)" },
          { la: "iuvō, iuvāre, iūvī, iūtum", en: "to help, to aid; to please" },
          { la: "laudō, laudāre, laudāvī, laudātum", en: "to praise" },
          { la: "legō, legere, lēgī, lēctum", en: "to pick out, to choose, to read" },
          { la: "misceō, miscēre, miscuī, mixtum", en: "to mix, to stir up, to disturb" },
          { la: "mittō, mittere, mīsī, missum", en: "to send, to let go" },
          { la: "moneō, monēre, monuī, monitum", en: "to remind, to advise, to warn" },
          { la: "moveō, movēre, mōvī, mōtum", en: "to move, to arouse, to affect" },
          { la: "mūtō, mūtāre, mūtāvī, mūtātum", en: "to change, to alter, to exchange" },
          { la: "neglegō, neglegere, neglēxī, neglēctum", en: "to neglect, to disregard" },
          { la: "regō, regere, rēxī, rēctum", en: "to rule, to guide, to direct" },
          { la: "satiō, satiāre, satiāvī, satiātum", en: "satisfy, sate" },
          { la: "scrībō, scrībere, scrīpsī, scrīptum", en: "to write, to compose" },
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist" },
          { la: "teneō, tenēre, tenuī, tentum", en: "to hold, to keep, to possess, to restrain" },
          { la: "terreō, terrēre, terruī, territum", en: "to frighten, to terrify" },
          { la: "trahō, trahere, trāxī, tractum", en: "to draw (pull), to drag; to derive, to acquire" },
          { la: "veniō, venīre, vēnī, ventum", en: "to come, to arrive" },
          { la: "videō, vidēre, vīdī, vīsum", en: "to see; to observe, to understand" },
          { la: "videor, vidērī, vīsus sum", en: "to be seen, to seem, to appear" },
          { la: "vītō, vītāre, vītāvī, vītātum", en: "to avoid, to shun" },
          { la: "vocō, vocāre, vocāvī, vocātum", en: "to call, to summon" }
        ] },
        { title: "Older little words", items: [
          { la: "ā / ab (+abl.)", en: "from, away from; by (<i>ab</i> before a vowel or h)" },
          { la: "ad", note: "preposition (takes the accusative)", en: "to, up to, near to" },
          { la: "ante (+acc.)", en: "before, in front of (a preposition: it takes the accusative)" },
          { la: "bene", en: "well, satisfactorily, quite" },
          { la: "crās", en: "tomorrow" },
          { la: "dē", note: "preposition (takes the ablative)", en: "down from, from; about, concerning" },
          { la: "diū", en: "long, for a long time" },
          { la: "et", en: "and; even" },
          { la: "heri", en: "yesterday" },
          { la: "hodiē", en: "today" },
          { la: "in", note: "preposition (+ abl.)", en: "in, on" },
          { la: "in", note: "preposition (+ acc.)", en: "into, toward; against" },
          { la: "itaque", en: "and so, therefore" },
          { la: "nam", en: "for (it stands first in its clause)" },
          { la: "nōn", en: "not" },
          { la: "numquam", en: "never" },
          { la: "ōlim", en: "once (upon a time), long ago, formerly; some day, in the future" },
          { la: "post (+acc.)", en: "after, behind" },
          { la: "quoque", en: "also, too" },
          { la: "tamen", en: "nevertheless, still" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
