/*!
 * Case Detective: the case files of Wheelock's chapter 10 (7th grade, Latin IB), unit "10" (2.13).
 *
 * This file is DATA ONLY. It sets window.CD_UNITS["10"] and has no other effect. The game loads it when a
 * player's casebook opens chapter 10 (js/courses.js lists it, with its add-ons js/units/ch10t.js and ch10l.js).
 *
 * Strings named say / right / wrong / why / prompt / translation / hook / en (of the word list) / title (of
 * the unit, of a word-list group and of a question's chart), and the texts in whyNot, may contain the inline
 * tags <b>, <i> and <u> only. Everything else is plain text: file titles and blurbs, the method, recap items,
 * option labels and subs, a word's g and tag, a word-list note, a chart row.
 *
 * Shape: the unit shape of js/units/ch08.js. Everything not listed there is as in CD_DATA (see the header of
 * js/data.js):
 *
 * CD_UNITS["10"] = {
 *   chapter: 10, grade: 7, title, bookTitle,     // bookTitle: Wheelock's own chapter title
 *   jobs:     { pred }   the predicate nominative, exactly as js/units/ch04.js and ch08.js define it
 *   method:   [{ title, text }] x3,
 *   (no charts of its own: the Notebook's charts of agō, audiō and capiō are the game's, in js/charts-cd.js;
 *   a beat of each file points there)
 *   wordList: { intro, groups: [{ title, items: [{ la, note?, en }] }] },
 *   files: [
 *     c10-present    1  the fourth family, audiō, audīre: the family from the infinitive (-īre), the stem audī-,
 *                       the present, the orders audī and audīte, the infinitive
 *     c10-io         2  the -iō verbs of the third family, capiō, capere: the present, the orders cape and
 *                       capite, the short orders fac and dīc, the infinitive
 *     c10-future     3  the future of both new kinds (audiam, audiēs, audiet; capiam, capiēs, capiet) against
 *                       the present: audit / audiet, capiunt / capient, audīs / audiēs
 *     c10-imperfect  4  the imperfect of both new kinds, -iēbā-, against the future and the present; one
 *                       question with a chart (the imperfect of capiō)
 *     c10-words      5  cum with the ablative, quoniam, the genders of the new nouns, via and vīta, veniō and
 *                       inveniō, the principal parts of faciō
 *     c10-final      6  the chapter mixed: every person of both new kinds in three tenses, dīcō and vīvō as
 *                       plain third-family verbs, cum, the predicate nominative; two questions with a chart
 *   ]
 * }
 * "Say It in English" (c10-say, file 7, add-on "10t") and "Say It in Latin" (c10-lat, file 8, add-on "10l")
 * come after these; then the "Every noun" (c10-nouns) and "Every verb" (c10-verbs) files, which the game makes.
 *
 * Words: chapters 1 to 10 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter, and every word-list entry is its full dictionary entry. Every Latin card and every Latin word of a
 * text is a real form of a word of chapters 1 to 10, macrons as the book prints them; only a card that shows a
 * stem (audī-, with its hyphen) may be a piece and not a word. Verbs: the present, imperfect and future, the
 * imperative and the infinitive of the four conjugations and of the -iō verbs, sum and possum; a perfect only
 * inside a dictionary entry or as one of its parts (fēcī, vēnī). The short orders dīc and fac of chapter 10
 * are asked (c10-io-6, c10-io-7); their plurals are regular (dīcite, facite).
 * Option keys. A Latin card's key is its form, or the words it shows (latin: true). A card that names a case
 * has the key of the case. A card that names a tense has the key of the tense: pres, impf, fut. A card that
 * names a person, number and tense, or gives the English of one form, has the key of that cell ("fut.3s": the
 * cell keys of js/verbdrill.js).
 * A verb that is itself the question (VT below) shows its dictionary meaning only on a tap ("come"), so the
 * tap never tells the tense or the person; its tag, shown after the answer, names the tense.
 * Word: { w, r, lemma, g, t?, after?, tag? } as in data.js. Tags: "describes X" (a describing word and its
 * noun), "says what X is / was / can be" (a predicate nominative and its subject), "infinitive", "after X" (a
 * noun after one of the little words ad, in, cum), and the tense of a verb that is the question.
 * A question's chart (c10-impf-10, c10-fin-8, c10-fin-9): the shape of the Every verb file's chart questions
 * (js/verbdrill.js), as in js/units/ch08.js: one row empty (gap: true), and its form is the right card. The
 * wrong cards are forms outside the chart, as the drill's are.
 * (2.13.4) The alibis (whyNot) and case notes (why) teach the step and the rule, not the answer alone.
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* the meaning of each noun and describing word: shown when a word is tapped, so it never tells the case */
  var LEX = {
    "ager": "field, farm", "agricola": "farmer", "amīcitia": "friendship", "amīcus": "friend",
    "carmen": "song, poem", "fīlius": "son", "hōra": "hour", "liber": "book",
    "magister": "teacher", "nātūra": "nature", "officium": "duty, service", "patria": "country, fatherland",
    "pecūnia": "money", "perīculum": "danger", "poēta": "poet", "populus": "people, nation", "porta": "gate",
    "puella": "girl", "puer": "boy", "rēgīna": "queen", "rēx": "king", "rosa": "rose", "senectūs": "old age",
    "soror": "sister", "timor": "fear", "vēritās": "truth", "via": "road, way", "vīta": "life",
    "voluptās": "pleasure",
    "alius": "other, another", "beātus": "happy", "bonus": "good, kind", "magnus": "great, big", "meus": "my", "multus": "much, many", "noster": "our",
    "novus": "new, strange", "pulcher": "beautiful", "tuus": "your"
  };

  function ext(o, extra) { if (extra) { for (var k in extra) { o[k] = extra[k]; } } return o; }
  /** noun or describing word */
  function n(form, role, lemma, extra) { return ext({ w: form, r: role, lemma: lemma, g: LEX[lemma] }, extra); }
  /** verb, with the meaning of this exact form */
  function v(form, lemma, gloss, extra) { return ext({ w: form, r: "verb", lemma: lemma, g: gloss }, extra); }
  /** an infinitive, with its meaning (“to hear”) and its tag */
  function INF(form, lemma, gloss) { return { w: form, r: "verb", lemma: lemma, g: gloss, tag: "infinitive" }; }
  /** the verb that is the question: its dictionary meaning only, and its tense as the tag after the answer */
  function VT(form, lemma, meaning, tense) { return { w: form, r: "verb", lemma: lemma, g: meaning, t: true, tag: tense }; }
  /** a word without a case of its own to find (an adverb, a little word) */
  function x(form, lemma, gloss) { return { w: form, r: null, lemma: lemma, g: gloss }; }
  /** mark the highlighted target word */
  function T(word) { word.t = true; return word; }
  /** punctuation printed right after the word */
  function P(word, punct) { word.after = punct; return word; }
  /** a describing word: its label names the noun it goes with */
  function A(word, noun) { word.tag = "describes " + noun; return word; }
  /** a predicate nominative: its label names the subject and the verb (“says what timor was”) */
  function PR(word, subject, be) { word.tag = "says what " + subject + " " + be; return word; }
  function AD() { return x("ad", "ad", "to, up to, near to"); }
  function IN(capital) { return x(capital ? "In" : "in", "in", "in, on"); }
  /** cum with the ablative, “with” (chapter 10) */
  function CUM(capital) { return x(capital ? "Cum" : "cum", "cum", "with"); }
  function CRAS(capital) { return x(capital ? "Crās" : "crās", "crās", "tomorrow"); }
  function TUM(capital) { return x(capital ? "Tum" : "tum", "tum", "then, at that time"); }
  function HODIE(capital) { return x(capital ? "Hodiē" : "hodiē", "hodiē", "today"); }
  function SAEPE(capital) { return x(capital ? "Saepe" : "saepe", "saepe", "often"); }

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
  /* the case alone: which case does cum take? */
  function cases(keys) { return keys.map(function (k) { return { k: k, label: CASE_NAME[k] }; }); }
  function forms(list) { return list.map(function (f) { return { k: f, label: f, latin: true }; }); }
  /* the three tenses, each with the English of the verb asked (en: { pres, impf, fut }) */
  var TENSE = { pres: "Present", impf: "Imperfect", fut: "Future" };
  function tenses(en) { return ["pres", "impf", "fut"].map(function (k) { return { k: k, label: TENSE[k], sub: en[k] }; }); }
  /* a cell: "fut.3s" -> "3rd singular, future" (the person, the number and the tense, short enough for a card) */
  var PERSON = { "1": "1st", "2": "2nd", "3": "3rd" }, NUMBER = { s: "singular", p: "plural" };
  var TENSE_LOW = { pres: "present", impf: "imperfect", fut: "future" };
  function cellName(key) { var t = key.split("."); return PERSON[t[1].charAt(0)] + " " + NUMBER[t[1].charAt(1)] + ", " + TENSE_LOW[t[0]]; }
  /** cards that name the person, number and tense of a form; list: [[cell, its English], ...] */
  function cells(list) { return list.map(function (p) { return { k: p[0], label: cellName(p[0]), sub: p[1] }; }); }
  /** cards that give the English of a form; list: [[cell, English], ...] */
  function meanings(list) { return list.map(function (p) { return { k: p[0], label: p[1] }; }); }
  /* a chart of one verb in one tense, one row empty (the Every verb file's chart questions); extra: its caption (the
     title as plain text), its tense and the verb's id in js/verbs.js */
  var WHO = { "1s": "I", "2s": "you (sg.)", "3s": "he / she / it", "1p": "we", "2p": "you (pl.)", "3p": "they" };
  var ROW = { "1s": "1st person singular", "2s": "2nd person singular", "3s": "3rd person singular", "1p": "1st person plural", "2p": "2nd person plural", "3p": "3rd person plural" };
  function chart(title, list, gap, extra) {
    return ext({ title: title, rows: ["1s", "2s", "3s", "1p", "2p", "3p"].map(function (p, i) {
      var r = { p: p, who: WHO[p], label: ROW[p], form: list[i] };
      if (p === gap) { r.gap = true; }
      return r;
    }) }, extra);
  }
  var FORM_PROMPT = "What is the highlighted verb?";
  var CASE_PROMPT = "What case is the highlighted word?";
  var GAP_PROMPT = " Which form fills the gap?";

  /* ------------------------------------------------------------------ files */
  var FILES = [
    /* ============================ FILE 1 ============================ */
    {
      id: "c10-present", n: 1, title: "Fourth Family: audiō, audīre",
      blurb: "audīre has a long ī: the fourth family, in the present.",
      briefing: [
        { mood: "wave",
          say: "Chapter 10 brings the <b>fourth</b> and last family of verbs. Its model is <i>audiō, audīre</i>, “hear”." },
        { mood: "point", show: "recap",
          say: "Look at the infinitive: <i>audīre</i>, with a long <b>ī</b>. Take off <b>-re</b>: <i>audī-</i> is the stem. <i>Amāre</i>, <i>monēre</i>, <i>agere</i>, <i>audīre</i>: now you know four families." },
        { mood: "think",
          say: "The present: <i>audiō, audīs, audit, audīmus, audītis, audiunt</i>. The long ī stays in <i>audīs, audīmus, audītis</i>, and before <b>-nt</b> comes a <b>u</b>: <i>audiunt</i>." },
        { mood: "point", point: "notebook", chart: "c10-present",
          say: "Orders: <i>audī</i> to one person, <i>audīte</i> to more. The present of <i>audiō</i> stands beside <i>agō</i> in your <b>Notebook</b>." },
        { mood: "search", say: "Let’s meet the fourth family. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: {
        kind: "endings",
        items: [
          /* (four fingerprints are four rows: each keeps to two lines, so that the card and his words fit a 360 by 640
             phone: the ending, its model and the book's name for the family; then the vowel that tells it) */
          { ending: "-āre", k: "verb", number: "infinitive", example: "amāre", meaning: "1st conjugation", hook: "A long ā: the first family." },
          { ending: "-ēre", k: "verb", number: "infinitive", example: "monēre", meaning: "2nd conjugation", hook: "A long ē: the second family." },
          { ending: "-ere", k: "verb", number: "infinitive", example: "agere", meaning: "3rd conjugation", hook: "A short e: the third family." },
          { ending: "-īre", k: "verb", number: "infinitive", example: "audīre", meaning: "4th conjugation", hook: "A long ī: the fourth family." }
        ]
      },
      questions: [
        { id: "c10-pres-1", type: "choice", shuffle: true,
          prompt: "Which verb is in the <b>fourth</b> family, like <i>audiō, audīre</i>?",
          options: forms(["veniō, venīre", "capiō, capere", "moneō, monēre", "vīvō, vīvere"]), answer: "veniō, venīre",
          whyNot: {
            "capiō, capere": "<i>Capiō</i> ends in <b>-iō</b> like <i>audiō</i>, but the infinitive decides: <i>capere</i> has a short e, the third family.",
            "moneō, monēre": "<i>Monēre</i> has a long <b>ē</b>: the second family. The fourth family’s infinitive has a long ī: <b>-īre</b>.",
            "vīvō, vīvere": "<i>Vīvere</i> has a short e: the third family, like <i>agere</i>. The fourth family has <b>-īre</b>, like <i>audīre</i>."
          },
          clues: [
            { say: "Look at the infinitive: <i>capiō</i> ends in <b>-iō</b> too, but <i>capere</i> has <b>-ere</b>.", eliminates: "capiō, capere" },
            { say: "<b>-ēre</b>, with a long ē, is the second family.", eliminates: "moneō, monēre" }
          ],
          why: "Look at the infinitive, not the first part. <b>-īre</b>, with a long ī, is the fourth family: <i>venīre</i>, like <i>audīre</i>. So <b>veniō, venīre</b>." },
        { id: "c10-pres-2", type: "choice", shuffle: false,
          prompt: "<i>audiō, audīre</i>: take <b>-re</b> off the infinitive. What is the stem?",
          options: forms(["aud-", "audī-", "audīr-", "audiō-"]), answer: "audī-",
          whyNot: {
            "aud-": "That takes off the <b>ī</b> too. Take off only <b>-re</b>: the long ī stays.",
            "audīr-": "Only the <b>-e</b> is gone. Take off both letters, <b>-re</b>.",
            "audiō-": "The stem comes from the infinitive, <i>audīre</i>, not from the first part, <i>audiō</i>."
          },
          clues: [
            { say: "The stem comes from the second part, the infinitive.", eliminates: "audiō-" },
            { say: "Take off <b>-re</b>, both letters, not just the <b>-e</b>.", eliminates: "audīr-" }
          ],
          why: "<i>audīre</i> without <b>-re</b> is <b>audī-</b>, with a long ī: <i>audīs</i>, <i>audīmus</i>, <i>audītis</i>. Before another vowel, and before a final <b>-t</b>, the i is short: <i>audiō</i>, <i>audit</i>." },
        { id: "c10-pres-3", type: "choice", shuffle: true,
          prompt: "Which form means “they hear”?",
          options: forms(["audiunt", "audient", "audit", "audītis"]), answer: "audiunt",
          whyNot: {
            "audient": "<i>Audient</i> has an <b>e</b> before <b>-nt</b>: the future, “they will hear”. “They hear” is now.",
            "audit": "<i>Audit</i> ends in <b>-t</b>: “he / she / it hears”, one person. “They” takes <b>-nt</b>.",
            "audītis": "<i>Audītis</i> ends in <b>-tis</b>: “you (pl.) hear”. “They” takes <b>-nt</b>."
          },
          clues: [
            { say: "In <i>audiō</i>’s present, “they” has <b>-iunt</b>: a u before <b>-nt</b>.", eliminates: "audient" },
            { say: "<b>-nt</b> means “they”.", eliminates: "audit" }
          ],
          why: "“They” takes <b>-nt</b>. In the present of the fourth family a <b>u</b> comes before it: <b>audiunt</b>, “they hear”. With an e, <i>audient</i>, it is the future." },
        { id: "c10-pres-4", type: "sentence", shuffle: true, prompt: FORM_PROMPT,
          words: [HODIE(true), AD(), n("agrum", "acc", "ager", { tag: "after ad" }), P(VT("venīmus", "veniō", "come", "present"), ".")],
          translation: "Today <b>we are coming</b> to the field.",
          options: cells([["pres.1p", "we come, are coming"], ["fut.1p", "we will come"], ["impf.1p", "we were coming"], ["pres.3p", "they come, are coming"]]), answer: "pres.1p",
          whyNot: {
            "fut.1p": "The future would be <i>veniēmus</i>, with <b>-iē-</b>. <i>Venīmus</i> has a long ī and no e.",
            "impf.1p": "The imperfect would be <i>veniēbāmus</i>, with <b>-iēbā-</b>. <i>Venīmus</i> has no <b>-bā-</b>.",
            "pres.3p": "“They” would be <i>veniunt</i>, with <b>-nt</b>. <i>Venīmus</i> ends in <b>-mus</b>: “we”."
          },
          clues: [
            { say: "A long <b>ī</b> right before <b>-mus</b>: the present.", eliminates: "fut.1p" },
            { say: "<b>-mus</b> means “we”.", eliminates: "pres.3p" }
          ],
          why: "Read the end: <b>-mus</b> is “we”. Before it the long ī of <i>venīre</i>, with no e and no <b>-bā-</b>: the present, <b>venīmus</b>, “we come”." },
        { id: "c10-pres-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy <u>hears</u> the teacher.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), n("magistrum", "acc", "magister"), T(P(v("audit", "audiō", "hears"), "."))],
          translation: "The boy <b>hears</b> the teacher.",
          options: forms(["audit", "audiet", "audiunt", "audīs"]), answer: "audit",
          whyNot: {
            "audiet": "<i>Audiet</i> has an <b>e</b> before <b>-t</b>: the future, “he / she / it will hear”. “Hears” is now.",
            "audiunt": "<i>Audiunt</i> ends in <b>-nt</b>: “they hear”. <i>Puer</i> is one boy, so <b>-t</b>.",
            "audīs": "<i>Audīs</i> ends in <b>-s</b>: “you (sg.) hear”. No one is spoken to: the boy is “he”, so <b>-t</b>."
          },
          clues: [
            { say: "“Hears” is the present: here no <b>e</b> before <b>-t</b>.", eliminates: "audiet" },
            { say: "One boy: <b>-t</b>.", eliminates: "audiunt" }
          ],
          why: "Ask who hears: <i>Puer</i>, one boy, and “he / she / it” ends in <b>-t</b>. “Hears” is now, and <i>audiō</i>’s present has no e before it: <b>audit</b>." },
        { id: "c10-pres-6", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Listen (sg.)</u>, my son!”" + GAP_PROMPT,
          words: [T(P(v("Audī", "audiō", "listen!"), ",")), A(n("mī", "voc", "meus"), "fīlī"), P(n("fīlī", "voc", "fīlius"), "!")],
          translation: "<b>Listen</b>, my son!",
          options: forms(["audī", "audīte", "audīs", "audīre"]), answer: "audī",
          whyNot: {
            "audīte": "<i>Audīte</i> is an order to more than one person. “Listen (sg.)” speaks to one.",
            "audīs": "<i>Audīs</i> is a statement, “you (sg.) hear”. An order has no <b>-s</b>.",
            "audīre": "<i>Audīre</i> is the infinitive, “to hear”. Here the son is told what to do: that is an order."
          },
          clues: [
            { say: "One person: the singular order.", eliminates: "audīte" },
            { say: "An order has no <b>-s</b> at the end.", eliminates: "audīs" }
          ],
          why: "Count who is told: one son, <i>mī fīlī</i>. In the fourth family the order to one person is the stem alone: <b>audī</b>, with its long ī. To more: <i>audīte</i>." },
        { id: "c10-pres-7", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Come (pl.)</u> to the gate, friends!”" + GAP_PROMPT,
          words: [T(v("Venīte", "veniō", "come!")), AD(), P(n("portam", "acc", "porta", { tag: "after ad" }), ","), P(n("amīcī", "voc", "amīcus"), "!")],
          translation: "<b>Come</b> to the gate, friends!",
          options: forms(["venīte", "venītis", "venī", "venīre"]), answer: "venīte",
          whyNot: {
            "venītis": "<i>Venītis</i> is a statement, “you (pl.) come”. The order to more than one ends in <b>-te</b>.",
            "venī": "<i>Venī</i> is an order to one person. The friends are many.",
            "venīre": "<i>Venīre</i> is the infinitive, “to come”. Here the friends are told what to do: that is an order."
          },
          clues: [
            { say: "<b>-te</b>: an order to more than one. <b>-tis</b> is a statement.", eliminates: "venītis" },
            { say: "<i>Amīcī</i>: many friends.", eliminates: "venī" }
          ],
          why: "Count who is told: <i>amīcī</i>, many friends. In the fourth family an order to more than one is the stem + <b>-te</b>: <b>venīte</b>. <i>Venītis</i> only says what they do." },
        { id: "c10-pres-8", type: "choice", shuffle: true, gap: true,
          prompt: "“We ought <u>to hear</u> the truth.”" + GAP_PROMPT,
          words: [n("Vēritātem", "acc", "vēritās"), T(INF("audīre", "audiō", "to hear")), P(v("dēbēmus", "dēbeō", "we ought"), ".")],
          translation: "We ought <b>to hear</b> the truth.",
          options: forms(["audīre", "audīmus", "audī", "audīte"]), answer: "audīre",
          whyNot: {
            "audīmus": "<i>Audīmus</i> is “we hear”. <i>Dēbēmus</i> already says “we”: it needs an infinitive.",
            "audī": "<i>Audī</i> is an order to one person, “listen!”. After <i>dēbēmus</i> comes the infinitive, “to hear”.",
            "audīte": "<i>Audīte</i> is an order to more than one, “listen!”. After <i>dēbēmus</i> comes the infinitive, “to hear”."
          },
          clues: [
            { say: "After <i>dēbēmus</i> comes the infinitive, “to …”.", eliminates: "audīmus" },
            { say: "The infinitive ends in <b>-re</b>.", eliminates: "audī" }
          ],
          why: "<i>Dēbēmus</i>, “we ought”, needs an infinitive: <b>audīre</b>, “to hear”. The fourth family’s infinitive ends in <b>-īre</b>, with a long ī." },
        { id: "c10-pres-9", type: "choice", shuffle: true, gap: true,
          prompt: "“You (sg.) <u>find</u> the money in the field.”" + GAP_PROMPT,
          words: [n("Pecūniam", "acc", "pecūnia"), IN(), n("agrō", "abl", "ager", { tag: "after in" }), T(P(v("invenīs", "inveniō", "you (sg.) find"), "."))],
          translation: "You <b>find</b> the money in the field.",
          options: forms(["invenīs", "invenītis", "invenit", "inveniēs"]), answer: "invenīs",
          whyNot: {
            "invenītis": "<i>Invenītis</i> ends in <b>-tis</b>: “you (pl.) find”. The prompt says “you (sg.)”: one person, a lone <b>-s</b>.",
            "invenit": "<i>Invenit</i> ends in <b>-t</b>: “he / she / it finds”. Here one person is spoken to, “you (sg.)”: <b>-s</b>.",
            "inveniēs": "<i>Inveniēs</i> has <b>-iē-</b> and no <b>-bā-</b>: the future, “you (sg.) will find”. “Find” is now."
          },
          clues: [
            { say: "“You (sg.)”: a lone <b>-s</b>.", eliminates: "invenītis" },
            { say: "“Find” is now: a long <b>ī</b> before <b>-s</b>, not <b>-iē-</b>.", eliminates: "inveniēs" }
          ],
          why: "Ask who finds: “you (sg.)”, a lone <b>-s</b>. “Find” is now, so <b>-s</b> goes on the stem with its long ī: <i>invenī-</i> + <b>-s</b>, <b>invenīs</b>." },
        { id: "c10-pres-10", type: "choice", shuffle: true, gap: true,
          prompt: "“You (pl.) <u>hear</u> the good poet.”" + GAP_PROMPT,
          words: [n("Poētam", "acc", "poēta"), A(n("bonum", "acc", "bonus"), "poētam"), T(P(v("audītis", "audiō", "you (pl.) hear"), "."))],
          translation: "You <b>hear</b> the good poet.",
          options: forms(["audītis", "audīs", "audīte", "audiētis"]), answer: "audītis",
          whyNot: {
            "audīs": "<i>Audīs</i> ends in a lone <b>-s</b>: “you (sg.) hear”. The prompt says “you (pl.)”: <b>-tis</b>.",
            "audīte": "<i>Audīte</i> is an order, “listen (pl.)!”. The sentence only says what you (pl.) do, so <b>-tis</b>.",
            "audiētis": "<i>Audiētis</i> has <b>-iē-</b> and no <b>-bā-</b>: the future, “you (pl.) will hear”. “Hear” is now."
          },
          clues: [
            { say: "A statement to more than one ends in <b>-tis</b>; <b>-te</b> is an order.", eliminates: "audīte" },
            { say: "“Hear” is now: no <b>-iē-</b>.", eliminates: "audiētis" }
          ],
          why: "Find who: “you (pl.)”, and its ending is <b>-tis</b>. “Hear” is now: <i>audī-</i> + <b>-tis</b>, <b>audītis</b>, with the long ī. The order is <i>audīte</i>." }
      ]
    },

    /* ============================ FILE 2 ============================ */
    {
      id: "c10-io", n: 2, title: "A Borrowed i: capiō, capere",
      blurb: "capere is third family, but capiō and capiunt borrow an i.",
      briefing: [
        { mood: "wave",
          say: "Some verbs of the third family have an <b>i</b> of their own: <i>capiō, capere</i>, “take”. <i>Capere</i> has a short e: third family. The <b>-iō</b> of <i>capiō</i> is the sign." },
        { mood: "point", show: "recap",
          say: "The present: <i>capiō, capis, capit, capimus, capitis, capiunt</i>. Short i’s, like <i>agis</i>; but <i>capiō</i> and <i>capiunt</i> look like <i>audiō</i> and <i>audiunt</i>." },
        { mood: "think",
          say: "Orders: <i>cape, capite</i>, like <i>age, agite</i>. Three short orders have no e: <i>fac</i>, “do, make!”, <i>dīc</i>, “say, tell!”, and <i>dūc</i>, “lead!”." },
        { mood: "point", point: "notebook", chart: "c10-present",
          say: "<i>Agō</i>, <i>audiō</i> and <i>capiō</i> stand side by side in your <b>Notebook</b>." },
        { mood: "search", say: "Let’s take a look. Ask the Inspector when you need a hint." }
      ],
      recap: {
        kind: "endings",
        items: [
          { ending: "-ere", k: "verb", number: "infinitive", example: "agere", meaning: "agō, agere: they drive, agunt", hook: "Third family: -unt." },
          { ending: "-ere", k: "verb", number: "infinitive", example: "capere", meaning: "capiō, capere: they take, capiunt", hook: "Third with an i: -iunt." },
          { ending: "-īre", k: "verb", number: "infinitive", example: "audīre", meaning: "audiō, audīre: they hear, audiunt", hook: "Fourth family: -iunt." }
        ]
      },
      questions: [
        { id: "c10-io-1", type: "choice", shuffle: true,
          prompt: "Which verb is an <b>-iō</b> verb of the third family, like <i>capiō, capere</i>?",
          options: forms(["faciō, facere", "audiō, audīre", "dīcō, dīcere", "veniō, venīre"]), answer: "faciō, facere",
          whyNot: {
            "audiō, audīre": "<i>Audīre</i> has a long <b>ī</b>: the fourth family. The -iō verbs of the third have <b>-ere</b>.",
            "dīcō, dīcere": "<i>Dīcere</i> is third family, but <i>dīcō</i> has no i before the <b>-ō</b>: it goes like <i>agō</i>.",
            "veniō, venīre": "<i>Veniō</i> ends in <b>-iō</b> too, but <i>venīre</i> has a long <b>ī</b>: the fourth family, like <i>audīre</i>."
          },
          clues: [
            { say: "The infinitive must have a short <b>-ere</b>.", eliminates: "audiō, audīre" },
            { say: "The first part must end in <b>-iō</b>.", eliminates: "dīcō, dīcere" }
          ],
          why: "Look at both parts: <b>-iō</b> in the first and a short <b>-ere</b> in the second make an -iō verb of the third family. <b>Faciō, facere</b> has both, like <i>capiō, capere</i>." },
        { id: "c10-io-2", type: "choice", shuffle: true,
          prompt: "Which form means “they take”?",
          options: forms(["capiunt", "capient", "capit", "capitis"]), answer: "capiunt",
          whyNot: {
            "capient": "<i>Capient</i> has an <b>e</b> before <b>-nt</b>: the future, “they will take”. “They take” is now.",
            "capit": "<i>Capit</i> ends in <b>-t</b>: “he / she / it takes”, one person. “They” has <b>-nt</b>.",
            "capitis": "<i>Capitis</i> ends in <b>-tis</b>: “you (pl.) take”. “They” has <b>-nt</b>."
          },
          clues: [
            { say: "In <i>capiō</i>’s present, “they” has <b>-iunt</b>.", eliminates: "capient" },
            { say: "<b>-nt</b> means “they”.", eliminates: "capit" }
          ],
          why: "“They” has <b>-nt</b>. In the present an -iō verb of the third family keeps its i and puts a <b>u</b> before it, like <i>audiunt</i>: <b>capiunt</b>." },
        { id: "c10-io-3", type: "sentence", shuffle: true, prompt: FORM_PROMPT,
          words: [n("Perīculum", "acc", "perīculum"), A(n("magnum", "acc", "magnus"), "perīculum"), P(VT("fugitis", "fugiō", "flee", "present"), ".")],
          translation: "<b>You are fleeing</b> a great danger.",
          options: cells([["pres.2p", "you (pl.) flee"], ["fut.2p", "you (pl.) will flee"], ["pres.2s", "you (sg.) flee"], ["impf.2p", "you (pl.) were fleeing"]]), answer: "pres.2p",
          whyNot: {
            "fut.2p": "The future would be <i>fugiētis</i>, with <b>-iē-</b>. <i>Fugitis</i> has a short i and no e.",
            "pres.2s": "One person would be <i>fugis</i>, with a lone <b>-s</b>. <i>Fugitis</i> ends in <b>-tis</b>: more than one.",
            "impf.2p": "The imperfect would be <i>fugiēbātis</i>, with <b>-iēbā-</b>. <i>Fugitis</i> has no <b>-bā-</b>."
          },
          clues: [
            { say: "No <b>-iē-</b> after <i>fug-</i>: the present.", eliminates: "fut.2p" },
            { say: "<b>-tis</b>: more than one, “you (pl.)”.", eliminates: "pres.2s" }
          ],
          why: "Read the end: <b>-tis</b>, “you (pl.)”. Before it a short i, no e, no <b>-bā-</b>: the present, <b>fugitis</b>, “you (pl.) flee”, like <i>agitis</i>." },
        { id: "c10-io-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The farmer <u>takes</u> the money.”" + GAP_PROMPT,
          words: [n("Agricola", "nom", "agricola"), n("pecūniam", "acc", "pecūnia"), T(P(v("capit", "capiō", "takes"), "."))],
          translation: "The farmer <b>takes</b> the money.",
          options: forms(["capit", "capiet", "capiunt", "capis"]), answer: "capit",
          whyNot: {
            "capiet": "<i>Capiet</i> has an <b>e</b> before <b>-t</b>: the future, “he / she / it will take”. “Takes” is now.",
            "capiunt": "<i>Capiunt</i> ends in <b>-nt</b>: “they take”. <i>Agricola</i> is one farmer, so <b>-t</b>.",
            "capis": "<i>Capis</i> ends in <b>-s</b>: “you (sg.) take”. No one is spoken to: the farmer is “he”, so <b>-t</b>."
          },
          clues: [
            { say: "“Takes” is the present: here no <b>e</b> before <b>-t</b>.", eliminates: "capiet" },
            { say: "One farmer: <b>-t</b>.", eliminates: "capiunt" }
          ],
          why: "Ask who takes: <i>Agricola</i>, one farmer, and “he / she / it” ends in <b>-t</b>. “Takes” is now: <b>capit</b>, with a short i like <i>agit</i>." },
        { id: "c10-io-5", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Take (sg.)</u> the book, boy!”" + GAP_PROMPT,
          words: [T(v("Cape", "capiō", "take!")), P(n("librum", "acc", "liber"), ","), P(n("puer", "voc", "puer"), "!")],
          translation: "<b>Take</b> the book, boy!",
          options: forms(["cape", "capite", "capis", "capere"]), answer: "cape",
          whyNot: {
            "capite": "<i>Capite</i> is an order to more than one person. One boy is told.",
            "capis": "<i>Capis</i> is a statement, “you (sg.) take”. An order has no <b>-s</b>.",
            "capere": "<i>Capere</i> is the infinitive, “to take”. Here the boy is told what to do: that is an order."
          },
          clues: [
            { say: "<i>Puer</i>: one boy, the singular order.", eliminates: "capite" },
            { say: "An order has no <b>-s</b> at the end.", eliminates: "capis" }
          ],
          why: "Look at the infinitive: <i>capere</i>, with a short e, the third family. Its order to one person goes like <i>age</i>: <b>cape</b>, not like <i>audī</i>." },
        { id: "c10-io-6", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Do (sg.)</u> your duty, friend!”" + GAP_PROMPT,
          words: [T(v("Fac", "faciō", "do!")), P(n("officium", "acc", "officium"), ","), P(n("amīce", "voc", "amīcus"), "!")],
          translation: "<b>Do</b> your duty, friend!",
          options: forms(["fac", "facite", "facis", "facere"]), answer: "fac",
          whyNot: {
            "facite": "<i>Facite</i> is an order to more than one person. One friend is told.",
            "facis": "<i>Facis</i> is a statement, “you (sg.) do”. An order has no <b>-s</b>.",
            "facere": "<i>Facere</i> is the infinitive, “to do”. Here the friend is told what to do: that is an order."
          },
          clues: [
            { say: "<i>Amīce</i>: one friend, the singular order.", eliminates: "facite" },
            { say: "An order is not a statement: no <b>-s</b>.", eliminates: "facis" }
          ],
          why: "Count who is told: <i>amīce</i>, one friend. <i>Faciō</i> has a short order to one person, with no e: <b>fac</b>, like <i>dīc</i> and <i>dūc</i>. To more: <i>facite</i>." },
        { id: "c10-io-7", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Tell (sg.)</u> the truth!”" + GAP_PROMPT,
          words: [T(v("Dīc", "dīcō", "tell!")), P(n("vēritātem", "acc", "vēritās"), "!")],
          translation: "<b>Tell</b> the truth!",
          options: forms(["dīc", "dīcite", "dīcis", "dīcere"]), answer: "dīc",
          whyNot: {
            "dīcite": "<i>Dīcite</i> is an order to more than one person. “Tell (sg.)” speaks to one.",
            "dīcis": "<i>Dīcis</i> is a statement, “you (sg.) tell”. An order has no <b>-s</b>.",
            "dīcere": "<i>Dīcere</i> is the infinitive, “to tell”. Here someone is told what to do: that is an order."
          },
          clues: [
            { say: "One person: the singular order.", eliminates: "dīcite" },
            { say: "An order has no <b>-s</b> at the end.", eliminates: "dīcis" }
          ],
          why: "“Tell (sg.)” is an order to one person. <i>Dīcō</i> has a short one, with no e: <b>dīc</b>, like <i>dūc</i> and <i>fac</i>. To more than one: <i>dīcite</i>." },
        { id: "c10-io-8", type: "choice", shuffle: true, gap: true,
          prompt: "“We <u>make</u> a good road.”" + GAP_PROMPT,
          words: [n("Viam", "acc", "via"), A(n("bonam", "acc", "bonus"), "viam"), T(P(v("facimus", "faciō", "(we) make"), "."))],
          translation: "We <b>make</b> a good road.",
          options: forms(["facimus", "faciēmus", "facitis", "faciunt"]), answer: "facimus",
          whyNot: {
            "faciēmus": "<i>Faciēmus</i> has <b>-iē-</b> and no <b>-bā-</b>: the future, “we will make”. “Make” is now.",
            "facitis": "<i>Facitis</i> ends in <b>-tis</b>: “you (pl.) make”. The English says “we”: <b>-mus</b>.",
            "faciunt": "<i>Faciunt</i> ends in <b>-nt</b>: “they make”. The English says “we”: <b>-mus</b>."
          },
          clues: [
            { say: "“Make” is now: no <b>-iē-</b>.", eliminates: "faciēmus" },
            { say: "“We”: <b>-mus</b>.", eliminates: "facitis" }
          ],
          why: "Find who: “we”, so <b>-mus</b>. “Make” is now: <i>fac-</i> + <b>-imus</b>, <b>facimus</b>, with a short i like <i>agimus</i>. The fourth family has a long ī: <i>audīmus</i>." },
        { id: "c10-io-9", type: "choice", shuffle: true, gap: true,
          prompt: "“Girls, <u>flee (pl.)</u> the danger!”" + GAP_PROMPT,
          words: [P(n("Puellae", "voc", "puella"), ","), T(v("fugite", "fugiō", "flee!")), P(n("perīculum", "acc", "perīculum"), "!")],
          translation: "Girls, <b>flee</b> the danger!",
          options: forms(["fugite", "fugitis", "fuge", "fugere"]), answer: "fugite",
          whyNot: {
            "fugitis": "<i>Fugitis</i> is a statement, “you (pl.) flee”. The girls are told what to do: an order, and it ends in <b>-te</b>.",
            "fuge": "<i>Fuge</i> is an order to one person. The girls are many.",
            "fugere": "<i>Fugere</i> is the infinitive, “to flee”. Here the girls are told what to do: that is an order."
          },
          clues: [
            { say: "<b>-ite</b>: an order. <b>-itis</b> is a statement.", eliminates: "fugitis" },
            { say: "<i>Puellae</i>: many girls.", eliminates: "fuge" }
          ],
          why: "Count who is told: <i>Puellae</i>, many girls. In the third family the order to more than one ends in <b>-ite</b>: <b>fugite</b>, like <i>agite</i>." },
        { id: "c10-io-10", type: "choice", shuffle: true, gap: true,
          prompt: "“We ought <u>to flee</u> danger.”" + GAP_PROMPT,
          words: [n("Perīculum", "acc", "perīculum"), T(INF("fugere", "fugiō", "to flee")), P(v("dēbēmus", "dēbeō", "we ought"), ".")],
          translation: "We ought <b>to flee</b> danger.",
          options: forms(["fugere", "fugimus", "fuge", "fugite"]), answer: "fugere",
          whyNot: {
            "fugimus": "<i>Fugimus</i> is “we flee”. <i>Dēbēmus</i> already says “we”: it needs an infinitive.",
            "fuge": "<i>Fuge</i> is an order to one person, “flee!”. After <i>dēbēmus</i> comes the infinitive, “to flee”.",
            "fugite": "<i>Fugite</i> is an order to more than one, “flee!”. After <i>dēbēmus</i> comes the infinitive, “to flee”."
          },
          clues: [
            { say: "After <i>dēbēmus</i> comes the infinitive, “to …”.", eliminates: "fugimus" },
            { say: "The infinitive ends in <b>-re</b>.", eliminates: "fuge" }
          ],
          why: "<i>Dēbēmus</i> needs an infinitive: <b>fugere</b>, “to flee”, with a short e, like <i>agere</i>. Not <b>-īre</b>: <i>fugiō</i> is third family." },
        { id: "c10-io-11", type: "choice", shuffle: false,
          prompt: "<i>capiō, capere</i>: take all of <b>-ere</b> off <i>capere</i>. What is left for the endings?",
          options: forms(["capere-", "caper-", "cap-", "capiō-"]), answer: "cap-",
          whyNot: {
            "capere-": "That is the whole infinitive, with nothing taken off. Take off all of <b>-ere</b>.",
            "caper-": "Only the last <b>e</b> is gone. Take off all three letters, <b>-ere</b>.",
            "capiō-": "The endings go on the infinitive without <b>-ere</b>, not on the first part, <i>capiō</i>."
          },
          clues: [
            { say: "The endings go on the second part, the infinitive, without its ending.", eliminates: "capiō-" },
            { say: "Take off all of <b>-ere</b>, not just the <b>-e</b>.", eliminates: "caper-" }
          ],
          why: "Take all of <b>-ere</b> off <i>capere</i>: <b>cap-</b>. Then <i>capis</i>, <i>capit</i>, like <i>agis</i>, <i>agit</i>; <i>capiō</i> and <i>capiunt</i> borrow an i. Your book writes the stem <i>cape-</i>: same forms." }
      ]
    },

    /* ============================ FILE 3 ============================ */
    {
      id: "c10-future", n: 3, title: "Now or Later? audit, audiet",
      blurb: "audit or audiet? capiunt or capient? One letter tells now from later.",
      briefing: [
        { mood: "wave",
          say: "Both new kinds make their future like <i>agam, agēs, aget</i>, with an <b>i</b> before it: <i>audiam, audiēs, audiet</i>; <i>capiam, capiēs, capiet</i>. No <b>-bi-</b>!" },
        { mood: "point", point: "notebook", chart: "c10-future",
          say: "All three futures stand side by side in your <b>Notebook</b>: <i>aget</i>, <i>audiet</i>, <i>capiet</i>." },
        { mood: "think", show: "recap",
          say: "So read the letters before the ending. In these verbs <b>-it</b> is now, <b>-iet</b> is later; <b>-iunt</b> is now, <b>-ient</b> is later. And <b>-iam</b> is “I will”: the present is <i>audiō</i>." },
        { mood: "point",
          say: "Mind the long ī: <i>audīs</i>, “you (sg.) hear”, but <i>audiēs</i>, “you (sg.) will hear”." },
        { mood: "search", say: "Now or later? Let’s find out." }
      ],
      recap: {
        kind: "suspects",
        items: [
          { k: "pres.3s", label: "3rd singular, present", meaning: "he / she / it hears", text: "audit: an i before -t" },
          { k: "fut.3s", label: "3rd singular, future", meaning: "he / she / it will hear", text: "audiet: -iet" },
          { k: "pres.3p", label: "3rd plural, present", meaning: "they take", text: "capiunt: -iunt" },
          { k: "fut.3p", label: "3rd plural, future", meaning: "they will take", text: "capient: -ient" },
          { k: "fut.1s", label: "1st singular, future", meaning: "I will hear", text: "audiam: -iam (the present is audiō)" }
        ]
      },
      questions: [
        { id: "c10-fut-1", type: "choice", shuffle: true,
          prompt: "Which form means “he / she / it will hear”?",
          options: forms(["audiet", "audit", "audiēbat", "audient"]), answer: "audiet",
          whyNot: {
            "audit": "<i>Audit</i> has no e before <b>-t</b>: the present, “he / she / it hears”. “Will hear” needs <b>-iet</b>.",
            "audiēbat": "<i>Audiēbat</i> has <b>-iēbā-</b>: the imperfect, “he / she / it was hearing”. The future has no <b>-bā-</b>.",
            "audient": "<i>Audient</i> is the future too, but <b>-nt</b> means “they”."
          },
          clues: [
            { say: "“Will” here: <b>-iet</b>, an e before <b>-t</b>.", eliminates: "audit" },
            { say: "One person: <b>-t</b>, not <b>-nt</b>.", eliminates: "audient" }
          ],
          why: "Find who: “he / she / it”, <b>-t</b>. In the fourth family the future goes like <i>aget</i>, with an i before it: <b>audiet</b>, “he / she / it will hear”." },
        { id: "c10-fut-2", type: "choice", shuffle: true,
          prompt: "What does <i>capiēs</i> mean?",
          options: meanings([["fut.2s", "you (sg.) will take"], ["pres.2s", "you (sg.) take"], ["impf.2s", "you (sg.) were taking"], ["fut.2p", "you (pl.) will take"]]), answer: "fut.2s",
          whyNot: {
            "pres.2s": "“You (sg.) take” would be <i>capis</i>, with a short i. <i>Capiēs</i> has <b>-iē-</b>: the future.",
            "impf.2s": "“You (sg.) were taking” would be <i>capiēbās</i>, with <b>-iēbā-</b>. <i>Capiēs</i> has no <b>-bā-</b>.",
            "fut.2p": "“You (pl.) will take” would be <i>capiētis</i>, with <b>-tis</b>. <i>Capiēs</i> ends in a lone <b>-s</b>: one person."
          },
          clues: [
            { say: "<b>-iēs</b>: the future. The present is <i>capis</i>.", eliminates: "pres.2s" },
            { say: "A lone <b>-s</b> is one person.", eliminates: "fut.2p" }
          ],
          why: "Read the end: a lone <b>-s</b> is “you (sg.)”. Before it, <b>-iē-</b> with no <b>-bā-</b>: the future. So <i>capiēs</i> is <b>“you (sg.) will take”</b>." },
        { id: "c10-fut-3", type: "choice", shuffle: false,
          prompt: "Which tense is <i>veniam</i>?",
          options: tenses({ pres: "I come, am coming", impf: "I was coming, used to come", fut: "I will come" }), answer: "fut",
          whyNot: {
            pres: "The present would be <i>veniō</i>, with <b>-ō</b>. <i>Veniam</i> ends in <b>-am</b>.",
            impf: "The imperfect would be <i>veniēbam</i>, with <b>-iēbā-</b>. <i>Veniam</i> has no <b>-bā-</b>."
          },
          clues: [
            { say: "Here the present’s “I” is <b>-ō</b>: <i>veniō</i>.", eliminates: "pres" },
            { say: "Is there <b>-ēbā-</b> in <i>veniam</i>?" }
          ],
          why: "Look before the <b>-m</b>: no <b>-bā-</b>. In the third and fourth families <b>-am</b> is the future’s “I”, like <i>agam</i>: <b>future</b>, “I will come”." },
        { id: "c10-fut-4", type: "choice", shuffle: true,
          prompt: "Three of these say “now”. Which one says “later”?",
          options: forms(["faciet", "facit", "venit", "audit"]), answer: "faciet",
          whyNot: {
            "facit": "<i>Facit</i> has only an i before <b>-t</b>: the present, “he / she / it makes”. Later would be <b>-iet</b>.",
            "venit": "<i>Venit</i> has only an i before <b>-t</b>: the present, “he / she / it comes”. Later would be <i>veniet</i>.",
            "audit": "<i>Audit</i> has only an i before <b>-t</b>: the present, “he / she / it hears”. Later would be <i>audiet</i>."
          },
          clues: [
            { say: "<i>Facit</i> has only an i before <b>-t</b>: now.", eliminates: "facit" },
            { say: "<i>Audit</i> has no e either.", eliminates: "audit" }
          ],
          why: "Read the letters before <b>-t</b>. In these new kinds of verbs <b>-iet</b> is the future and <b>-it</b> the present: <b>faciet</b>, “he / she / it will make”." },
        { id: "c10-fut-5", type: "choice", shuffle: true,
          prompt: "Put <i>audiunt</i> into the <b>future</b>. Keep the person.",
          options: forms(["audient", "audiēbant", "audiet", "audiēmus"]), answer: "audient",
          whyNot: {
            "audiēbant": "<i>Audiēbant</i> has <b>-iēbā-</b>: the imperfect, “they were hearing”. The future has no <b>-bā-</b>.",
            "audiet": "<i>Audiet</i> is the future, but <b>-t</b> is one person. Keep the <b>-nt</b>.",
            "audiēmus": "<i>Audiēmus</i> ends in <b>-mus</b>: “we will hear”. Keep “they”, <b>-nt</b>."
          },
          clues: [
            { say: "The future: <b>-ient</b>. <b>-iēbā-</b> is the imperfect.", eliminates: "audiēbant" },
            { say: "Keep the <b>-nt</b> of <i>audiunt</i>.", eliminates: "audiet" }
          ],
          why: "Keep the <b>-nt</b> and change the u before it to <b>e</b>: <i>audiunt</i>, “they hear”, becomes <b>audient</b>, “they will hear”. The fourth family’s future has no <b>-bi-</b>." },
        { id: "c10-fut-6", type: "choice", shuffle: true,
          prompt: "<i>capiō</i>, 3rd plural: present <i>capiunt</i>, imperfect <i>capiēbant</i>, future ___?",
          options: forms(["capient", "capiunt", "capiet", "capiam"]), answer: "capient",
          whyNot: {
            "capiunt": "<i>Capiunt</i> is the present again: a <b>u</b> before <b>-nt</b>. The future has an <b>e</b> there.",
            "capiet": "<i>Capiet</i> is the future, but <b>-t</b> is one person. The row is “they”.",
            "capiam": "<i>Capiam</i> is the future’s “I”, with <b>-am</b>. The row is “they”: <b>-nt</b>."
          },
          clues: [
            { say: "The future has an <b>e</b> before <b>-nt</b>, not a u.", eliminates: "capiunt" },
            { say: "3rd plural: “they”, <b>-nt</b>.", eliminates: "capiet" }
          ],
          why: "Keep “they”, <b>-nt</b>. The future of an -iō verb goes like <i>agent</i>, with an i before it: <b>capient</b>. The present, <i>capiunt</i>, has a u." },
        { id: "c10-fut-7", type: "choice", shuffle: true, gap: true,
          prompt: "“Tomorrow we <u>will find</u> the road.”" + GAP_PROMPT,
          words: [CRAS(true), n("viam", "acc", "via"), T(P(v("inveniēmus", "inveniō", "we will find"), "."))],
          translation: "Tomorrow we <b>will find</b> the road.",
          options: forms(["inveniēmus", "invenīmus", "inveniēbāmus", "inveniam"]), answer: "inveniēmus",
          whyNot: {
            "invenīmus": "<i>Invenīmus</i> has a long <b>ī</b> and no e: the present, “we find”. <i>Crās</i> needs the future.",
            "inveniēbāmus": "<i>Inveniēbāmus</i> has <b>-iēbā-</b>: the imperfect, “we were finding”. <i>Crās</i>, “tomorrow”, needs the future.",
            "inveniam": "<i>Inveniam</i> is a future, but it means “I will find”. Here “we” find: <b>-mus</b>."
          },
          clues: [
            { say: "<i>Crās</i>, “tomorrow”: the future, <b>-iēmus</b>.", eliminates: "invenīmus" },
            { say: "“We”: <b>-mus</b>.", eliminates: "inveniam" }
          ],
          why: "Tomorrow, so the future: <b>inveniēmus</b>, “we will find”, with <b>-iē-</b> and <b>-mus</b>. The present is <i>invenīmus</i>." },
        { id: "c10-fut-8", type: "choice", shuffle: true, gap: true,
          prompt: "“Tomorrow you (pl.) <u>will flee</u> the danger.”" + GAP_PROMPT,
          words: [CRAS(true), n("perīculum", "acc", "perīculum"), T(P(v("fugiētis", "fugiō", "you (pl.) will flee"), "."))],
          translation: "Tomorrow you <b>will flee</b> the danger.",
          options: forms(["fugiētis", "fugitis", "fugiēbātis", "fugiēs"]), answer: "fugiētis",
          whyNot: {
            "fugitis": "<i>Fugitis</i> is the present, “you (pl.) flee”. <i>Crās</i> needs the future.",
            "fugiēbātis": "<i>Fugiēbātis</i> has <b>-iēbā-</b>: the imperfect, “you (pl.) were fleeing”. <i>Crās</i> needs the future.",
            "fugiēs": "<i>Fugiēs</i> is the future, but a lone <b>-s</b> is one person. The prompt says “you (pl.)”: <b>-tis</b>."
          },
          clues: [
            { say: "<i>Crās</i>: the future, <b>-iē-</b>.", eliminates: "fugitis" },
            { say: "“You (pl.)”: <b>-tis</b>.", eliminates: "fugiēs" }
          ],
          why: "<i>Crās</i>, “tomorrow”, asks for the future, and “you (pl.)” for <b>-tis</b>: <i>fug-</i> + <b>-iētis</b>, <b>fugiētis</b>. <i>Fugitis</i>, with no e, is now." },
        { id: "c10-fut-9", type: "sentence", shuffle: true, prompt: FORM_PROMPT,
          words: [CUM(true), n("sorōre", "abl", "soror", { tag: "after cum" }), A(n("tuā", "abl", "tuus"), "sorōre"), P(VT("veniēs", "veniō", "come", "future"), ".")],
          translation: "<b>You will come</b> with your sister.",
          options: cells([["fut.2s", "you (sg.) will come"], ["pres.2s", "you (sg.) come"], ["impf.2s", "you (sg.) were coming"], ["fut.2p", "you (pl.) will come"]]), answer: "fut.2s",
          whyNot: {
            "pres.2s": "The present would be <i>venīs</i>, with a long ī and no e. <i>Veniēs</i> has <b>-iē-</b>.",
            "impf.2s": "The imperfect would be <i>veniēbās</i>, with <b>-iēbā-</b>. <i>Veniēs</i> has no <b>-bā-</b>.",
            "fut.2p": "More than one would be <i>veniētis</i>, with <b>-tis</b>. <i>Veniēs</i> ends in a lone <b>-s</b>."
          },
          clues: [
            { say: "<b>-iēs</b>: the future. The present is <i>venīs</i>.", eliminates: "pres.2s" },
            { say: "A lone <b>-s</b>: one person.", eliminates: "fut.2p" }
          ],
          why: "Read the end: a lone <b>-s</b>, “you (sg.)”. Before it, <b>-iē-</b> with no <b>-bā-</b>: the <b>future</b>, “you (sg.) will come”. <i>Venīs</i> is now." },
        { id: "c10-fut-10", type: "choice", shuffle: true,
          prompt: "Which form means “I will make”?",
          options: forms(["faciam", "faciō", "faciēbam", "faciēmus"]), answer: "faciam",
          whyNot: {
            "faciō": "<i>Faciō</i> ends in <b>-ō</b>: the present, “I make”. The future’s “I” of an -iō verb is <b>-iam</b>.",
            "faciēbam": "<i>Faciēbam</i> has <b>-iēbā-</b>: the imperfect, “I was making”. The future has no <b>-bā-</b>.",
            "faciēmus": "<i>Faciēmus</i> is the future, but <b>-mus</b> means “we”."
          },
          clues: [
            { say: "Here “I will” ends in <b>-am</b>, not <b>-ō</b>.", eliminates: "faciō" },
            { say: "<b>-iēbā-</b> is “I was …”, not “I will”.", eliminates: "faciēbam" }
          ],
          why: "In the third and fourth families the future’s “I” ends in <b>-am</b>: <i>fac-</i> + <b>-iam</b>, <b>faciam</b>, “I will make”. With <b>-bam</b>, <i>faciēbam</i> is the imperfect." }
      ]
    },

    /* ============================ FILE 4 ============================ */
    {
      id: "c10-imperfect", n: 4, title: "Back Then: audiēbat, capiēbat",
      blurb: "-iēbā- in both new kinds: was hearing, was taking.",
      briefing: [
        { mood: "wave",
          say: "The imperfect of both new kinds has <b>-iēbā-</b>: <i>audiēbam</i>, “I was hearing”; <i>capiēbam</i>, “I was taking”." },
        { mood: "point", point: "notebook", chart: "c10-imperfect",
          say: "Compare <i>agēbam</i>: the new kinds keep their <b>i</b> before <b>-ēbā-</b>. The chart is in your <b>Notebook</b>." },
        { mood: "think", show: "recap",
          say: "Three tenses side by side: <i>audit</i>, <i>audiēbat</i>, <i>audiet</i>; <i>capit</i>, <i>capiēbat</i>, <i>capiet</i>." },
        { mood: "point",
          say: "Present, imperfect and future are the <b>present system</b>: all three come from the present stem." },
        { mood: "search", say: "Let’s look back in time, Detective." }
      ],
      recap: {
        kind: "suspects",
        items: [
          { k: "pres.3s", label: "3rd singular, present", meaning: "he / she / it takes", text: "capit: an i before -t" },
          { k: "impf.3s", label: "3rd singular, imperfect", meaning: "he / she / it was taking", text: "capiēbat: -iēbā-" },
          { k: "fut.3s", label: "3rd singular, future", meaning: "he / she / it will take", text: "capiet: -iet" }
        ]
      },
      questions: [
        { id: "c10-impf-1", type: "choice", shuffle: true,
          prompt: "Which form means “they were coming”?",
          options: forms(["veniēbant", "venient", "veniunt", "veniēbat"]), answer: "veniēbant",
          whyNot: {
            "venient": "<i>Venient</i> has no <b>-bā-</b>: the future, “they will come”. “Were coming” needs <b>-iēbā-</b>.",
            "veniunt": "<i>Veniunt</i> has a u before <b>-nt</b>: the present, “they come”. “Were coming” needs <b>-iēbā-</b>.",
            "veniēbat": "<i>Veniēbat</i> ends in <b>-t</b>: “he / she / it was coming”, one person. “They” has <b>-nt</b>."
          },
          clues: [
            { say: "“Were coming” needs <b>-iēbā-</b>.", eliminates: "venient" },
            { say: "<b>-nt</b> means “they”.", eliminates: "veniēbat" }
          ],
          why: "“Were coming” is the imperfect: in the fourth family, <b>-iēbā-</b>. Then “they”, <b>-nt</b>: <b>veniēbant</b>. Without <b>-bā-</b>, <i>venient</i> is the future." },
        { id: "c10-impf-2", type: "choice", shuffle: true,
          prompt: "What does <i>capiēbās</i> mean?",
          options: meanings([["impf.2s", "you (sg.) were taking"], ["fut.2s", "you (sg.) will take"], ["pres.2s", "you (sg.) take"], ["impf.2p", "you (pl.) were taking"]]), answer: "impf.2s",
          whyNot: {
            "fut.2s": "“You (sg.) will take” would be <i>capiēs</i>, with no <b>-bā-</b>. <i>Capiēbās</i> has <b>-iēbā-</b>: the imperfect.",
            "pres.2s": "“You (sg.) take” would be <i>capis</i>, with no e. <i>Capiēbās</i> has <b>-iēbā-</b>: the imperfect.",
            "impf.2p": "“You (pl.) were taking” would be <i>capiēbātis</i>, with <b>-tis</b>. <i>Capiēbās</i> ends in a lone <b>-s</b>."
          },
          clues: [
            { say: "<b>-iēbā-</b>: the imperfect.", eliminates: "fut.2s" },
            { say: "A lone <b>-s</b> is one person.", eliminates: "impf.2p" }
          ],
          why: "Take it apart: <i>cap-</i> + <b>-iēbā-</b> + <b>-s</b>. In these new kinds <b>-iēbā-</b> is the imperfect, and a lone <b>-s</b> is “you (sg.)”: <b>you (sg.) were taking</b>." },
        { id: "c10-impf-3", type: "choice", shuffle: false,
          prompt: "Which tense is <i>fugiēbam</i>?",
          options: tenses({ pres: "I flee, am fleeing", impf: "I was fleeing, used to flee", fut: "I will flee" }), answer: "impf",
          whyNot: {
            pres: "The present would be <i>fugiō</i>, with <b>-ō</b>. <i>Fugiēbam</i> ends in <b>-bam</b>.",
            fut: "The future would be <i>fugiam</i>, with no <b>-bā-</b>. <i>Fugiēbam</i> has <b>-iēbā-</b>."
          },
          clues: [
            { say: "Here the present’s “I” is <i>fugiō</i>.", eliminates: "pres" },
            { say: "Is there <b>-ēbā-</b> in <i>fugiēbam</i>?" }
          ],
          why: "Look before the <b>-m</b>: <b>-iēbā-</b>, the sign of the imperfect. So <i>fugiēbam</i> is the <b>imperfect</b>, “I was fleeing”. The future is <i>fugiam</i>." },
        { id: "c10-impf-4", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl <u>was hearing</u> the poet.”" + GAP_PROMPT,
          words: [n("Puella", "nom", "puella"), n("poētam", "acc", "poēta"), T(P(v("audiēbat", "audiō", "was hearing"), "."))],
          translation: "The girl <b>was hearing</b> the poet.",
          options: forms(["audiēbat", "audiet", "audit", "audiēbant"]), answer: "audiēbat",
          whyNot: {
            "audiet": "<i>Audiet</i> has no <b>-bā-</b>: the future, “he / she / it will hear”. “Was hearing” needs <b>-iēbā-</b>.",
            "audit": "<i>Audit</i> is the present, “he / she / it hears”. “Was hearing” needs <b>-iēbā-</b>.",
            "audiēbant": "<i>Audiēbant</i> ends in <b>-nt</b>: “they were hearing”. <i>Puella</i> is one girl: <b>-t</b>."
          },
          clues: [
            { say: "“Was hearing”: <b>-iēbā-</b>.", eliminates: "audiet" },
            { say: "One girl: <b>-t</b>.", eliminates: "audiēbant" }
          ],
          why: "Ask who hears: <i>Puella</i>, one girl, so <b>-t</b>. “Was hearing” is the imperfect, <b>-iēbā-</b> in the fourth family: <b>audiēbat</b>." },
        { id: "c10-impf-5", type: "choice", shuffle: true, gap: true,
          prompt: "“We <u>were making</u> a big gate.”" + GAP_PROMPT,
          words: [n("Portam", "acc", "porta"), A(n("magnam", "acc", "magnus"), "portam"), T(P(v("faciēbāmus", "faciō", "we were making"), "."))],
          translation: "We <b>were making</b> a big gate.",
          options: forms(["faciēbāmus", "faciēmus", "facimus", "faciēbam"]), answer: "faciēbāmus",
          whyNot: {
            "faciēmus": "<i>Faciēmus</i> has no <b>-bā-</b>: the future, “we will make”. “Were making” needs <b>-iēbā-</b>.",
            "facimus": "<i>Facimus</i> is the present, “we make”. “Were making” needs <b>-iēbā-</b>.",
            "faciēbam": "<i>Faciēbam</i> ends in <b>-m</b>: “I was making”. The English says “we”: <b>-mus</b>."
          },
          clues: [
            { say: "“Were making”: <b>-iēbā-</b>.", eliminates: "faciēmus" },
            { say: "“We”: <b>-mus</b>.", eliminates: "faciēbam" }
          ],
          why: "Build it: “were making” is the imperfect, and “we” is <b>-mus</b>. <i>fac-</i> + <b>-iēbā-</b> + <b>-mus</b>: <b>faciēbāmus</b>, with the long ā before <b>-mus</b>." },
        { id: "c10-impf-6", type: "choice", shuffle: true,
          prompt: "Put <i>venīs</i> into the <b>imperfect</b>. Keep the person.",
          options: forms(["veniēbās", "veniēs", "veniēbat", "veniēbātis"]), answer: "veniēbās",
          whyNot: {
            "veniēs": "<i>Veniēs</i> has no <b>-bā-</b>: the future, “you (sg.) will come”. The imperfect needs <b>-iēbā-</b>.",
            "veniēbat": "<i>Veniēbat</i> is “he / she / it was coming”. Keep the <b>-s</b> of <i>venīs</i>.",
            "veniēbātis": "<i>Veniēbātis</i> is “you (pl.) were coming”. <i>Venīs</i> is one person."
          },
          clues: [
            { say: "The imperfect: <b>-iēbā-</b>.", eliminates: "veniēs" },
            { say: "Keep the <b>-s</b>: “you (sg.)”.", eliminates: "veniēbat" }
          ],
          why: "<i>venīs</i>, “you (sg.) come”, becomes <b>veniēbās</b>, “you (sg.) were coming”: <b>-iēbā-</b>, then the same <b>-s</b>." },
        { id: "c10-impf-7", type: "sentence", shuffle: true, prompt: FORM_PROMPT,
          words: [n("Agricolae", "nom", "agricola"), n("perīculum", "acc", "perīculum"), P(VT("fugiēbant", "fugiō", "flee", "imperfect"), ".")],
          translation: "The farmers <b>were fleeing</b> the danger.",
          options: cells([["impf.3p", "they were fleeing"], ["fut.3p", "they will flee"], ["pres.3p", "they flee"], ["impf.3s", "he / she / it was fleeing"]]), answer: "impf.3p",
          whyNot: {
            "fut.3p": "The future would be <i>fugient</i>, with no <b>-bā-</b>. <i>Fugiēbant</i> has <b>-iēbā-</b>.",
            "pres.3p": "The present would be <i>fugiunt</i>, with a u before <b>-nt</b>. <i>Fugiēbant</i> has <b>-iēbā-</b>.",
            "impf.3s": "One person would be <i>fugiēbat</i>, with <b>-t</b>. <i>Agricolae</i> are many farmers: <b>-nt</b>."
          },
          clues: [
            { say: "<b>-iēbā-</b>: the imperfect.", eliminates: "fut.3p" },
            { say: "<b>-nt</b>: more than one farmer.", eliminates: "impf.3s" }
          ],
          why: "Take it apart: <i>fug-</i> + <b>-iēbā-</b>, the imperfect, + <b>-nt</b>, “they”: <b>3rd plural, imperfect</b>, “they were fleeing”." },
        { id: "c10-impf-8", type: "choice", shuffle: true, gap: true,
          prompt: "“You (pl.) often <u>used to come</u> to the gate.”" + GAP_PROMPT,
          words: [SAEPE(true), AD(), n("portam", "acc", "porta", { tag: "after ad" }), T(P(v("veniēbātis", "veniō", "you (pl.) used to come"), "."))],
          translation: "You often <b>used to come</b> to the gate.",
          options: forms(["veniēbātis", "veniētis", "venītis", "veniēbās"]), answer: "veniēbātis",
          whyNot: {
            "veniētis": "<i>Veniētis</i> has no <b>-bā-</b>: the future, “you (pl.) will come”. “Used to come” needs <b>-iēbā-</b>.",
            "venītis": "<i>Venītis</i> is the present, “you (pl.) come”. “Used to come” needs <b>-iēbā-</b>.",
            "veniēbās": "<i>Veniēbās</i> ends in a lone <b>-s</b>: “you (sg.) were coming”. The prompt says “you (pl.)”: <b>-tis</b>."
          },
          clues: [
            { say: "“Used to come”: the imperfect, <b>-iēbā-</b>.", eliminates: "veniētis" },
            { say: "“You (pl.)”: <b>-tis</b>.", eliminates: "veniēbās" }
          ],
          why: "“Used to” is the imperfect too, like “was”: <b>-iēbā-</b>. “You (pl.)” is <b>-tis</b>: <b>veniēbātis</b>, “you (pl.) used to come”." },
        { id: "c10-impf-9", type: "choice", shuffle: true,
          prompt: "Which form means “I was hearing”?",
          options: forms(["audiēbam", "audiam", "audiō", "audiēbāmus"]), answer: "audiēbam",
          whyNot: {
            "audiam": "<i>Audiam</i> has no <b>-bā-</b>: the future, “I will hear”. “Was hearing” needs <b>-iēbā-</b>.",
            "audiō": "<i>Audiō</i> is the present, “I hear”. “Was hearing” needs <b>-iēbā-</b>.",
            "audiēbāmus": "<i>Audiēbāmus</i> ends in <b>-mus</b>: “we were hearing”. The imperfect’s “I” ends in <b>-m</b>."
          },
          clues: [
            { say: "“Was hearing”: <b>-iēbā-</b>.", eliminates: "audiam" },
            { say: "“I”: <b>-m</b>, not <b>-mus</b>.", eliminates: "audiēbāmus" }
          ],
          why: "<b>audiēbam</b>, “I was hearing”: <b>-iēbā-</b>, then <b>-m</b> for “I”. <i>Audiam</i>, with no <b>-bā-</b>, is “I will hear”." },
        { id: "c10-impf-10", type: "choice", shuffle: true,
          prompt: "Which form fills the empty row of this chart of <i>capiō, capere</i>, “take”?",
          chart: chart("The <b>imperfect</b> of <i>capiō</i>", ["capiēbam", "capiēbās", "capiēbat", "capiēbāmus", "capiēbātis", "capiēbant"], "3s",
            { caption: "The imperfect of capiō", tense: "impf", verb: "ch10-capio" }),
          options: forms(["capiēbat", "capiet", "capit", "capiunt"]), answer: "capiēbat",
          whyNot: {
            "capiet": "<i>Capiet</i> has no <b>-bā-</b>: the future. Every row of this chart has <b>-iēbā-</b>.",
            "capit": "<i>Capit</i> is the present, “he / she / it takes”. Each row here has <b>-iēbā-</b>.",
            "capiunt": "<i>Capiunt</i> is the present, “they take”. The empty row is “he / she / it”."
          },
          clues: [
            { say: "Every row of this chart has <b>-iēbā-</b>.", eliminates: "capiet" },
            { say: "The empty row is one person: <b>-t</b>.", eliminates: "capiunt" }
          ],
          why: "Every full row has <b>-iēbā-</b>, the imperfect. “He / she / it” ends in <b>-t</b>: <b>capiēbat</b>." }
      ]
    },

    /* ============================ FILE 5 ============================ */
    {
      id: "c10-words", n: 5, title: "cum and the New Words",
      blurb: "cum picks the ablative, and the new nouns have their genders.",
      briefing: [
        { mood: "wave",
          say: "A new little word: <i>cum</i>, “with”. It takes the <b>ablative</b>: <i>cum amīcō</i>, “with a friend”." },
        { mood: "point",
          say: "<i>Quoniam</i>, “since”, gives a reason: “Since the road is long, we will come tomorrow.”" },
        { mood: "think", show: "recap",
          say: "New nouns: those in <b>-tās</b> and <b>-tūs</b> are feminine: <i>vēritās</i>, <i>voluptās</i>, <i>cupiditās</i>, <i>senectūs</i>. <i>Timor</i> is masculine." },
        { mood: "point",
          say: "A verb’s entry tells its family: <b>-iō, -īre</b> fourth; <b>-iō, -ere</b> third with an i; <b>-ō, -ere</b> third." },
        { mood: "search", say: "Let’s meet the new words." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "abl", text: "cum + ablative: cum amīcō, cum rēgīnā, cum amīcīs" },
          { k: "nom", text: "feminine: vēritās, voluptās, cupiditās, senectūs; masculine: timor" }
        ]
      },
      questions: [
        { id: "c10-words-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The girl comes <u>with</u> her friend.”" + GAP_PROMPT,
          words: [n("Puella", "nom", "puella"), T(CUM()), n("amīcā", "abl", "amīcus", { tag: "after cum" }), P(v("venit", "veniō", "comes"), ".")],
          translation: "The girl comes <b>with</b> her friend.",
          options: forms(["cum", "sine", "ad", "ex"]), answer: "cum",
          whyNot: {
            "sine": "<i>Sine</i> means “without”: the opposite. The girl comes with her friend.",
            "ad": "<i>Ad</i> means “to”, and it takes the accusative, <i>amīcam</i>. Here <i>amīcā</i> is ablative.",
            "ex": "<i>Ex</i> means “out of, from”. The English says “with”."
          },
          clues: [
            { say: "<i>Sine</i> is the opposite of “with”.", eliminates: "sine" },
            { say: "<i>Amīcā</i> is ablative, and <i>ad</i> takes the accusative.", eliminates: "ad" }
          ],
          why: "Read the English: “with”, and that is <b>cum</b>. It takes the ablative: <i>amīcā</i>, with its long ā." },
        { id: "c10-words-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The king lives with <u>the queen</u>.”" + GAP_PROMPT,
          words: [n("Rēx", "nom", "rēx"), CUM(), T(n("rēgīnā", "abl", "rēgīna", { tag: "after cum" })), P(v("vīvit", "vīvō", "lives"), ".")],
          translation: "The king lives with <b>the queen</b>.",
          options: forms(["rēgīnā", "rēgīnam", "rēgīnae", "rēgīna"]), answer: "rēgīnā",
          whyNot: {
            "rēgīnam": "<i>Rēgīnam</i> is the object form, the accusative. <i>Cum</i> takes the ablative.",
            "rēgīnae": "<i>Rēgīnae</i> means “of the queen”, “to the queen” or “queens”. <i>Cum</i>, “with”, takes the ablative.",
            "rēgīna": "<i>Rēgīna</i>, with a short a, is the subject form. The ablative has a long <b>ā</b>."
          },
          clues: [
            { say: "<i>Cum</i> takes the ablative, not the accusative.", eliminates: "rēgīnam" },
            { say: "The king is the subject; the queen is not.", eliminates: "rēgīna" }
          ],
          why: "Look at the word before the gap: <i>cum</i>, “with”. It takes the ablative, and the ablative of words like <i>rēgīna</i> ends in a long <b>-ā</b>: <b>rēgīnā</b>." },
        { id: "c10-words-3", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [CUM(true), T(n("amīcīs", "abl", "amīcus", { tag: "after cum" })), P(v("venīmus", "veniō", "we are coming"), ".")],
          translation: "We are coming with <b>friends</b>.",
          options: cases(["abl", "dat", "acc", "gen"]), answer: "abl",
          whyNot: {
            dat: "<i>Amīcīs</i> can be the dative, “to friends”. But <i>cum</i> takes the ablative.",
            acc: "The accusative would be <i>amīcōs</i>. <i>Amīcīs</i> ends in <b>-īs</b>, and <i>Cum</i> takes the ablative.",
            gen: "“Of friends” would be <i>amīcōrum</i>. The English says “with friends”."
          },
          clues: [
            { say: "<b>-īs</b> is dative or ablative: the little word <i>cum</i> decides.", eliminates: "dat" },
            { say: "The accusative would be <i>amīcōs</i>.", eliminates: "acc" }
          ],
          why: "<i>Cum</i>, “with”, takes the ablative: <b>amīcīs</b>, “with friends”. In the plural the dative and the ablative look the same; the little word tells." },
        { id: "c10-words-4", type: "choice", shuffle: true,
          prompt: "Which entry is written right?",
          options: forms(["vēritās, vēritātis, f.", "cupiditās, cupiditātis, m.", "timor, timōris, f.", "senectūs, senectūtis, m."]), answer: "vēritās, vēritātis, f.",
          whyNot: {
            "cupiditās, cupiditātis, m.": "<i>Cupiditās</i> is feminine, like <i>lībertās</i>: <i>cupiditās, cupiditātis</i>, f.",
            "timor, timōris, f.": "The word <i>timor</i> is masculine, like <i>amor</i>: <i>timor, timōris</i>, m.",
            "senectūs, senectūtis, m.": "<i>Senectūs</i> is feminine, like <i>virtūs</i>: <i>senectūs, senectūtis</i>, f."
          },
          clues: [
            { say: "<i>Cupiditās</i> goes like <i>lībertās</i>. Which gender is <i>lībertās</i>?", eliminates: "cupiditās, cupiditātis, m." },
            { say: "<i>Timor</i> goes like <i>amor</i>.", eliminates: "timor, timōris, f." }
          ],
          why: "Look at the first part: nouns in <b>-tās</b> and <b>-tūs</b> are feminine, so <b>vēritās, vēritātis, f.</b> is right. <i>Timor</i>, like <i>amor</i>, is masculine." },
        { id: "c10-words-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The people’s fear was <u>great</u>.”" + GAP_PROMPT,
          words: [n("Timor", "nom", "timor"), n("populī", "gen", "populus"), T(PR(n("magnus", "pred", "magnus"), "timor", "was")), P(v("erat", "sum", "was"), ".")],
          translation: "The people’s fear was <b>great</b>.",
          options: forms(["magnus", "magna", "magnum", "magnī"]), answer: "magnus",
          whyNot: {
            "magna": "Here <i>magna</i> would go with a feminine noun. <i>Timor</i> is masculine: its entry says <i>timor, timōris</i>, m.",
            "magnum": "<i>Magnum</i> is neuter, or the object form. <i>Timor</i> is a masculine subject.",
            "magnī": "<i>Magnī</i> would go with <i>populī</i>, “of the great people”. Here the fear is great."
          },
          clues: [
            { say: "<i>Timor, timōris</i> is <b>m.</b>", eliminates: "magna" },
            { say: "The fear is great, not the people.", eliminates: "magnī" }
          ],
          why: "Find the noun it describes: <i>Timor</i>. Its entry, <i>timor, timōris</i>, m., says masculine. With <i>erat</i>, <b>magnus</b> says what the subject was: nominative." },
        { id: "c10-words-6", type: "choice", shuffle: true, gap: true,
          prompt: "“Old age can be <u>happy</u>.”" + GAP_PROMPT,
          words: [n("Senectūs", "nom", "senectūs"), T(PR(n("beāta", "pred", "beātus"), "senectūs", "can be")), INF("esse", "sum", "to be"), P(v("potest", "possum", "can"), ".")],
          translation: "Old age can be <b>happy</b>.",
          options: forms(["beāta", "beātus", "beātum", "beātae"]), answer: "beāta",
          whyNot: {
            "beātus": "<b>-ūs</b> looks masculine, but <i>senectūs</i> is feminine: <i>senectūs, senectūtis</i>, f.",
            "beātum": "<i>Beātum</i> is neuter, or the object form. <i>Senectūs</i> is a feminine subject.",
            "beātae": "<i>Beātae</i> is “of” or “to”, or more than one. Here one old age is the subject: nominative singular."
          },
          clues: [
            { say: "<i>Senectūs</i> is <b>f.</b>, like <i>virtūs</i>.", eliminates: "beātus" },
            { say: "One old age, the subject: nominative singular.", eliminates: "beātae" }
          ],
          why: "Find the noun it describes: <i>Senectūs</i>, f. in its entry. Here, with <i>esse potest</i>, the describing word copies the subject: nominative, so <b>beāta</b>." },
        { id: "c10-words-7", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Since</u> you are coming, I am happy.”" + GAP_PROMPT,
          words: [T(x("Quoniam", "quoniam", "since")), P(v("venīs", "veniō", "you (sg.) are coming"), ","), PR(n("beātus", "pred", "beātus"), "I", "am"), P(v("sum", "sum", "(I) am"), ".")],
          translation: "<b>Since</b> you are coming, I am happy.",
          options: forms(["quoniam", "cum", "sed", "sī"]), answer: "quoniam",
          whyNot: {
            "cum": "Here <i>cum</i> would mean “with”, and it needs a noun in the ablative. A verb follows the gap: <i>venīs</i>.",
            "sed": "<i>Sed</i> means “but”. The English begins with “Since”: a reason.",
            "sī": "<i>Sī</i> means “if”: “if you are coming”. Here it is a reason."
          },
          clues: [
            { say: "<i>Cum</i> is “with”, and a noun would follow it.", eliminates: "cum" },
            { say: "“If” is not “since”.", eliminates: "sī" }
          ],
          why: "Read the English: “Since” gives a reason. <b>Quoniam</b>, “since”, starts a reason: you are coming, so I am happy." },
        { id: "c10-words-8", type: "choice", shuffle: true,
          prompt: "Which word means “road”?",
          options: forms(["via", "vīta", "hōra", "nātūra"]), answer: "via",
          whyNot: {
            "vīta": "<i>Vīta</i>, with a long ī and a t, means “life”.",
            "hōra": "<i>Hōra</i> means “hour”: a time, not a place to walk.",
            "nātūra": "<i>Nātūra</i> means “nature”, not a road."
          },
          clues: [
            { say: "<i>Vīta</i> looks like it, but it means “life”.", eliminates: "vīta" },
            { say: "<i>Hōra</i> is a time, not a place.", eliminates: "hōra" }
          ],
          why: "<b>via</b>, “road, way”: <i>via, viae</i>, f. Do not mix it up with <i>vīta</i>, “life”." },
        { id: "c10-words-9", type: "choice", shuffle: true,
          prompt: "Which are the principal parts of <i>faciō</i>, “make”?",
          options: forms(["faciō, facere, fēcī, factum", "faciō, facere, faciēbam, factum", "faciō, facis, facit", "facere, faciō, fēcī, factum"]), answer: "faciō, facere, fēcī, factum",
          whyNot: {
            "faciō, facere, faciēbam, factum": "<i>Faciēbam</i>, “I was making”, is the imperfect, not a principal part.",
            "faciō, facis, facit": "Those are three forms of the present. <i>Faciō</i> has four principal parts.",
            "facere, faciō, fēcī, factum": "First comes the “I” form, <i>faciō</i>, then the infinitive, <i>facere</i>."
          },
          clues: [
            { say: "The principal parts start with the “I” form, then the infinitive.", eliminates: "facere, faciō, fēcī, factum" },
            { say: "<i>Faciō</i> has four principal parts, not three.", eliminates: "faciō, facis, facit" }
          ],
          why: "Learn all four parts by heart: <b>faciō, facere, fēcī, factum</b>. The short e of <i>facere</i> says third family; the <b>-iō</b> says it keeps an i." },
        { id: "c10-words-10", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy <u>finds</u> money on the road.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), n("pecūniam", "acc", "pecūnia"), IN(), n("viā", "abl", "via", { tag: "after in" }), T(P(v("invenit", "inveniō", "finds"), "."))],
          translation: "The boy <b>finds</b> money on the road.",
          options: forms(["invenit", "venit", "vīvit", "vincit"]), answer: "invenit",
          whyNot: {
            "venit": "<i>Venit</i> means “comes”. With <b>in-</b> in front, <i>invenit</i> means “finds”.",
            "vīvit": "<i>Vīvit</i> means “lives”. The boy does something to the money: he finds it.",
            "vincit": "<i>Vincit</i> means “conquers”. It looks like <i>invenit</i>, but no one conquers money."
          },
          clues: [
            { say: "<i>Venit</i> is “comes”: the money is found, not come.", eliminates: "venit" },
            { say: "<i>Vincit</i>, “conquers”, looks alike but means something else.", eliminates: "vincit" }
          ],
          why: "Take it apart: <b>in-</b> + <i>venit</i>, “comes upon”: <b>invenit</b>, “finds”. <i>Venit</i> alone is only “comes”." },
        { id: "c10-words-11", type: "choice", shuffle: true,
          prompt: "Which verb says “they …” with a plain <b>-unt</b>, like <i>agunt</i>, and no i?",
          options: forms(["vīvō, vīvere", "fugiō, fugere", "faciō, facere", "veniō, venīre"]), answer: "vīvō, vīvere",
          whyNot: {
            "fugiō, fugere": "<i>Fugiō</i> ends in <b>-iō</b>, so it keeps its i: <i>fugiunt</i>.",
            "faciō, facere": "<i>Faciō</i> ends in <b>-iō</b>, so it keeps its i: <i>faciunt</i>.",
            "veniō, venīre": "<i>Venīre</i> is fourth family, like <i>audīre</i>: <i>veniunt</i>."
          },
          clues: [
            { say: "<i>Fugiō</i> ends in <b>-iō</b>: it keeps its i, <i>fugiunt</i>.", eliminates: "fugiō, fugere" },
            { say: "<i>Venīre</i> is fourth family: <i>veniunt</i>, like <i>audiunt</i>.", eliminates: "veniō, venīre" }
          ],
          why: "<i>Vīvō, vīvere</i> has no i in its first part: plain third family, <b>vīvunt</b>, like <i>agunt</i>. <i>Fugiō</i>, <i>faciō</i> and <i>veniō</i> end in <b>-iō</b>: <i>fugiunt</i>, <i>faciunt</i>, <i>veniunt</i>." }
      ]
    },

    /* ============================ FILE 6 ============================ */
    {
      id: "c10-final", n: 6, title: "Final Files: Chapter 10",
      blurb: "Two new kinds of verbs, three tenses, and the chapter’s words, mixed.",
      briefing: [
        { mood: "wave",
          say: "Detective, here is the whole of chapter 10 in one case." },
        { mood: "point",
          say: "Two new kinds of verbs: <i>audīre</i>, with a long ī, the fourth family; <i>capere</i>, with a short e, the third with an i." },
        { mood: "think",
          say: "The signs: <b>-iēbā-</b> was; <b>-iet</b>, <b>-ient</b>, <b>-iam</b> will; <b>-it</b>, <b>-iunt</b> now. Orders: <i>audī</i>, <i>cape</i>, <i>fac</i>, <i>dīc</i>." },
        { mood: "point", point: "notebook", chart: "c10-present",
          say: "Every chart of the chapter is in your <b>Notebook</b>. And remember: <i>cum</i>, “with”, takes the ablative." },
        { mood: "search", show: "recap",
          say: "Fifteen questions. Take your time, and ask the Inspector when you need a hint." }
      ],
      recap: {
        kind: "suspects",
        items: [
          { k: "pres.3s", label: "3rd singular, present", meaning: "he / she / it hears", text: "audit: -it" },
          { k: "impf.3s", label: "3rd singular, imperfect", meaning: "he / she / it was hearing", text: "audiēbat: -iēbā-" },
          { k: "fut.3s", label: "3rd singular, future", meaning: "he / she / it will hear", text: "audiet: -iet" },
          { k: "pres.3p", label: "3rd plural, present", meaning: "they hear", text: "audiunt: -iunt" },
          { k: "impf.3p", label: "3rd plural, imperfect", meaning: "they were hearing", text: "audiēbant: -iēbā-" },
          { k: "fut.3p", label: "3rd plural, future", meaning: "they will hear", text: "audient: -ient" }
        ]
      },
      questions: [
        { id: "c10-fin-1", type: "choice", shuffle: true,
          prompt: "Which form means “I come”?",
          options: forms(["veniō", "veniam", "veniēbam", "venīmus"]), answer: "veniō",
          whyNot: {
            "veniam": "<i>Veniam</i>, with <b>-iam</b>, is the future, “I will come”. The present would be <i>veniō</i>.",
            "veniēbam": "<i>Veniēbam</i> has <b>-iēbā-</b>: the imperfect, “I was coming”. “I come” is now.",
            "venīmus": "<i>Venīmus</i> ends in <b>-mus</b>: “we come”. The English says “I”."
          },
          clues: [
            { say: "Here the present’s “I” ends in <b>-ō</b>, not <b>-am</b>.", eliminates: "veniam" },
            { say: "“I”, not “we”.", eliminates: "venīmus" }
          ],
          why: "Find who: “I”. In the four families the present’s “I” ends in <b>-ō</b>, like <i>audiō</i>: <b>veniō</b>, “I come”. With <b>-am</b>, <i>veniam</i> is the future." },
        { id: "c10-fin-2", type: "choice", shuffle: true, gap: true,
          prompt: "“I <u>take</u> the new book.”" + GAP_PROMPT,
          words: [n("Librum", "acc", "liber"), A(n("novum", "acc", "novus"), "librum"), T(P(v("capiō", "capiō", "(I) take"), "."))],
          translation: "I <b>take</b> the new book.",
          options: forms(["capiō", "capiam", "capiēbam", "capimus"]), answer: "capiō",
          whyNot: {
            "capiam": "<i>Capiam</i>, with <b>-iam</b>, is the future, “I will take”. “Take” is now.",
            "capiēbam": "<i>Capiēbam</i> has <b>-iēbā-</b>: the imperfect, “I was taking”. “Take” is now.",
            "capimus": "<i>Capimus</i> ends in <b>-mus</b>: “we take”. The English says “I”."
          },
          clues: [
            { say: "“Take” is now: here the “I” ends in <b>-ō</b>.", eliminates: "capiam" },
            { say: "“I”: not <b>-mus</b>.", eliminates: "capimus" }
          ],
          why: "Find who: “I”, and “take” is now. In the four families the present’s “I” ends in <b>-ō</b>; the i stays, as in <i>audiō</i>: <b>capiō</b>." },
        { id: "c10-fin-3", type: "choice", shuffle: true, gap: true,
          prompt: "“You (sg.) <u>take</u> the beautiful roses.”" + GAP_PROMPT,
          words: [n("Rosās", "acc", "rosa"), A(n("pulchrās", "acc", "pulcher"), "rosās"), T(P(v("capis", "capiō", "you (sg.) take"), "."))],
          translation: "You <b>take</b> the beautiful roses.",
          options: forms(["capis", "capiēs", "capitis", "capit"]), answer: "capis",
          whyNot: {
            "capiēs": "<i>Capiēs</i> has <b>-iē-</b> and no <b>-bā-</b>: the future, “you (sg.) will take”. “Take” is now.",
            "capitis": "<i>Capitis</i> ends in <b>-tis</b>: “you (pl.) take”. The prompt says “you (sg.)”: a lone <b>-s</b>.",
            "capit": "<i>Capit</i> ends in <b>-t</b>: “he / she / it takes”. The prompt says “you (sg.)”: a lone <b>-s</b>."
          },
          clues: [
            { say: "“Take” is now: no <b>-iē-</b>.", eliminates: "capiēs" },
            { say: "“You (sg.)”: a lone <b>-s</b>.", eliminates: "capitis" }
          ],
          why: "Find who: “you (sg.)”, a lone <b>-s</b>. In the present of the third family the i is short: <b>capis</b>, like <i>agis</i>. The fourth family has a long ī: <i>audīs</i>." },
        { id: "c10-fin-4", type: "choice", shuffle: true,
          prompt: "What does <i>audiētis</i> mean?",
          options: meanings([["fut.2p", "you (pl.) will hear"], ["pres.2p", "you (pl.) hear"], ["impf.2p", "you (pl.) were hearing"], ["fut.2s", "you (sg.) will hear"]]), answer: "fut.2p",
          whyNot: {
            "pres.2p": "“You (pl.) hear” would be <i>audītis</i>, with a long ī and no e. <i>Audiētis</i> has <b>-iē-</b>.",
            "impf.2p": "“You (pl.) were hearing” would be <i>audiēbātis</i>, with <b>-iēbā-</b>. <i>Audiētis</i> has no <b>-bā-</b>.",
            "fut.2s": "“You (sg.) will hear” would be <i>audiēs</i>, with a lone <b>-s</b>. <i>Audiētis</i> ends in <b>-tis</b>."
          },
          clues: [
            { say: "<i>Audītis</i> has a long ī; <i>audiētis</i> has <b>-iē-</b>: the future.", eliminates: "pres.2p" },
            { say: "<b>-tis</b>: more than one.", eliminates: "fut.2s" }
          ],
          why: "Read the end: <b>-tis</b>, “you (pl.)”. Before it, <b>-iē-</b> with no <b>-bā-</b>: the future. So <b>you (pl.) will hear</b>. Mind <i>audītis</i>, which is now." },
        { id: "c10-fin-5", type: "choice", shuffle: true, gap: true,
          prompt: "“Tomorrow we <u>will take</u> the books.”" + GAP_PROMPT,
          words: [CRAS(true), n("librōs", "acc", "liber"), T(P(v("capiēmus", "capiō", "we will take"), "."))],
          translation: "Tomorrow we <b>will take</b> the books.",
          options: forms(["capiēmus", "capimus", "capiēbāmus", "capiam"]), answer: "capiēmus",
          whyNot: {
            "capimus": "<i>Capimus</i> is the present, “we take”. <i>Crās</i> needs the future.",
            "capiēbāmus": "<i>Capiēbāmus</i> has <b>-iēbā-</b>: the imperfect, “we were taking”. <i>Crās</i> needs the future.",
            "capiam": "<i>Capiam</i> is “I will take”. Here “we” take: <b>-mus</b>."
          },
          clues: [
            { say: "<i>Crās</i>: the future, <b>-iēmus</b>.", eliminates: "capimus" },
            { say: "“We”: <b>-mus</b>.", eliminates: "capiam" }
          ],
          why: "<i>Crās</i>, “tomorrow”, asks for the future, and “we” for <b>-mus</b>. The future of an -iō verb goes like <i>agēmus</i>, with an i: <b>capiēmus</b>." },
        { id: "c10-fin-6", type: "choice", shuffle: true, gap: true,
          prompt: "“We <u>were hearing</u> the songs of nature.”" + GAP_PROMPT,
          words: [n("Carmina", "acc", "carmen"), n("nātūrae", "gen", "nātūra"), T(P(v("audiēbāmus", "audiō", "we were hearing"), "."))],
          translation: "We <b>were hearing</b> the songs of nature.",
          options: forms(["audiēbāmus", "audiēmus", "audīmus", "audiēbam"]), answer: "audiēbāmus",
          whyNot: {
            "audiēmus": "<i>Audiēmus</i> has no <b>-bā-</b>: the future, “we will hear”. “Were hearing” needs <b>-iēbā-</b>.",
            "audīmus": "<i>Audīmus</i> is the present, “we hear”. “Were hearing” needs <b>-iēbā-</b>.",
            "audiēbam": "<i>Audiēbam</i> ends in <b>-m</b>: “I was hearing”. The English says “we”: <b>-mus</b>."
          },
          clues: [
            { say: "“Were hearing”: <b>-iēbā-</b>.", eliminates: "audiēmus" },
            { say: "“We”: <b>-mus</b>.", eliminates: "audiēbam" }
          ],
          why: "Build it: “were hearing” is the imperfect, <b>-iēbā-</b> in the fourth family, and “we” is <b>-mus</b>: <b>audiēbāmus</b>." },
        { id: "c10-fin-7", type: "sentence", shuffle: true, prompt: FORM_PROMPT,
          words: [TUM(true), A(n("aliōs", "acc", "alius"), "librōs"), n("librōs", "acc", "liber"), P(VT("capiēbātis", "capiō", "take", "imperfect"), ".")],
          translation: "Then <b>you were taking</b> other books.",
          options: cells([["impf.2p", "you (pl.) were taking"], ["fut.2p", "you (pl.) will take"], ["pres.2p", "you (pl.) take"], ["impf.2s", "you (sg.) were taking"]]), answer: "impf.2p",
          whyNot: {
            "fut.2p": "The future would be <i>capiētis</i>, with no <b>-bā-</b>. <i>Capiēbātis</i> has <b>-iēbā-</b>.",
            "pres.2p": "The present would be <i>capitis</i>, with a short i. <i>Capiēbātis</i> has <b>-iēbā-</b>.",
            "impf.2s": "One person would be <i>capiēbās</i>, with a lone <b>-s</b>. <i>Capiēbātis</i> ends in <b>-tis</b>."
          },
          clues: [
            { say: "<b>-iēbā-</b>: the imperfect.", eliminates: "fut.2p" },
            { say: "<b>-tis</b>: more than one.", eliminates: "impf.2s" }
          ],
          why: "Take it apart: <i>cap-</i> + <b>-iēbā-</b>, the imperfect, + <b>-tis</b>, “you (pl.)”: <b>2nd plural, imperfect</b>. <i>Tum</i>, “then”, fits the past." },
        { id: "c10-fin-8", type: "choice", shuffle: true,
          prompt: "Which form fills the empty row of this chart of <i>audiō, audīre</i>, “hear”?",
          chart: chart("The <b>future</b> of <i>audiō</i>", ["audiam", "audiēs", "audiet", "audiēmus", "audiētis", "audient"], "3s",
            { caption: "The future of audiō", tense: "fut", verb: "ch10-audio" }),
          options: forms(["audiet", "audit", "audiēbat", "audiunt"]), answer: "audiet",
          whyNot: {
            "audit": "<i>Audit</i> is the present: no e before <b>-t</b>. The chart’s title says <b>future</b>.",
            "audiēbat": "<i>Audiēbat</i> has <b>-iēbā-</b>: the imperfect. The chart’s title says <b>future</b>.",
            "audiunt": "<i>Audiunt</i> is the present, “they hear”. The empty row is “he / she / it”."
          },
          clues: [
            { say: "This future has an <b>e</b> before <b>-t</b>.", eliminates: "audit" },
            { say: "The empty row is one person: <b>-t</b>.", eliminates: "audiunt" }
          ],
          why: "The title says future: <b>-iam</b>, <b>-iēs</b>, then <b>-iet</b> for “he / she / it”: <b>audiet</b>." },
        { id: "c10-fin-9", type: "choice", shuffle: true,
          prompt: "Which form fills the empty row of this chart of <i>capiō, capere</i>, “take”?",
          chart: chart("The <b>present</b> of <i>capiō</i>", ["capiō", "capis", "capit", "capimus", "capitis", "capiunt"], "3p",
            { caption: "The present of capiō", tense: "pres", verb: "ch10-capio" }),
          options: forms(["capiunt", "capient", "capiet", "capiēbant"]), answer: "capiunt",
          whyNot: {
            "capient": "<i>Capient</i> has an <b>e</b> before <b>-nt</b>: the future. The title says <b>present</b>.",
            "capiet": "<i>Capiet</i> is the future, and <b>-t</b> is not “they”. The title says <b>present</b>.",
            "capiēbant": "<i>Capiēbant</i> has <b>-iēbā-</b>: the imperfect. The title says <b>present</b>."
          },
          clues: [
            { say: "Here the present has a <b>u</b> before <b>-nt</b>, not an e.", eliminates: "capient" },
            { say: "The empty row is “they”: <b>-nt</b>.", eliminates: "capiet" }
          ],
          why: "Read the title: the present. Its “they” has <b>-iunt</b>, like <i>audiunt</i>: <b>capiunt</b>." },
        { id: "c10-fin-10", type: "choice", shuffle: true,
          prompt: "Which are the principal parts of <i>veniō</i>, “come”?",
          options: forms(["veniō, venīre, vēnī, ventum", "veniō, venīre, veniēbam, ventum", "veniō, venīs, venit", "venīre, veniō, vēnī, ventum"]), answer: "veniō, venīre, vēnī, ventum",
          whyNot: {
            "veniō, venīre, veniēbam, ventum": "<i>Veniēbam</i>, “I was coming”, is the imperfect, not a principal part.",
            "veniō, venīs, venit": "Those are three forms of the present. <i>Veniō</i> has four principal parts.",
            "venīre, veniō, vēnī, ventum": "First comes the “I” form, <i>veniō</i>, then the infinitive, <i>venīre</i>."
          },
          clues: [
            { say: "The principal parts start with the “I” form, then the infinitive.", eliminates: "venīre, veniō, vēnī, ventum" },
            { say: "<i>Veniō</i> has four principal parts, not three.", eliminates: "veniō, venīs, venit" }
          ],
          why: "Learn all four parts by heart: <b>veniō, venīre, vēnī, ventum</b>. The long ī of <i>venīre</i> says fourth family." },
        { id: "c10-fin-11", type: "choice", shuffle: true, gap: true,
          prompt: "“They <u>live</u> in our country.”" + GAP_PROMPT,
          words: [IN(true), n("patriā", "abl", "patria", { tag: "after in" }), A(n("nostrā", "abl", "noster"), "patriā"), T(P(v("vīvunt", "vīvō", "(they) live"), "."))],
          translation: "They <b>live</b> in our country.",
          options: forms(["vīvunt", "vīvent", "vīvit", "vīvēbant"]), answer: "vīvunt",
          whyNot: {
            "vīvent": "<i>Vīvent</i> has an <b>e</b> before <b>-nt</b>: the future, “they will live”. “Live” is now.",
            "vīvit": "<i>Vīvit</i> ends in <b>-t</b>: “he / she / it lives”. The English says “they”: <b>-nt</b>.",
            "vīvēbant": "<i>Vīvēbant</i> has <b>-ēbā-</b>: the imperfect, “they were living”. “Live” is now."
          },
          clues: [
            { say: "“Live” is now: a <b>u</b> before <b>-nt</b>.", eliminates: "vīvent" },
            { say: "“They”: <b>-nt</b>.", eliminates: "vīvit" }
          ],
          why: "<i>Vīvō, vīvere</i> is plain third family, like <i>agō</i>: <b>vīvunt</b>, with no i before <b>-unt</b>. The -iō verbs and the fourth family have <b>-iunt</b>." },
        { id: "c10-fin-12", type: "choice", shuffle: true, gap: true,
          prompt: "“The teacher <u>will tell</u> the truth.”" + GAP_PROMPT,
          words: [n("Magister", "nom", "magister"), n("vēritātem", "acc", "vēritās"), T(P(v("dīcet", "dīcō", "will tell"), "."))],
          translation: "The teacher <b>will tell</b> the truth.",
          options: forms(["dīcet", "dīcit", "dīcēbat", "dīcent"]), answer: "dīcet",
          whyNot: {
            "dīcit": "<i>Dīcit</i> has an <b>i</b> before <b>-t</b>: the present, “he / she / it tells”. “Will tell” is later.",
            "dīcēbat": "<i>Dīcēbat</i> has <b>-ēbā-</b>: the imperfect, “he / she / it was telling”. “Will tell” is later.",
            "dīcent": "<i>Dīcent</i> is the future too, but <b>-nt</b> means “they”. <i>Magister</i> is one teacher: <b>-t</b>."
          },
          clues: [
            { say: "“Will tell”: an <b>e</b> before <b>-t</b>.", eliminates: "dīcit" },
            { say: "One teacher: <b>-t</b>.", eliminates: "dīcent" }
          ],
          why: "<i>Dīcō, dīcere</i> goes like <i>agō</i>: <b>dīcet</b>, “he / she / it will tell”, like <i>aget</i>. No i before it: <i>dīcō</i> is not an -iō verb." },
        { id: "c10-fin-13", type: "choice", shuffle: true, gap: true,
          prompt: "“The poet comes with <u>the king</u>.”" + GAP_PROMPT,
          words: [n("Poēta", "nom", "poēta"), CUM(), T(n("rēge", "abl", "rēx", { tag: "after cum" })), P(v("venit", "veniō", "comes"), ".")],
          translation: "The poet comes with <b>the king</b>.",
          options: forms(["rēge", "rēgem", "rēgī", "rēgis"]), answer: "rēge",
          whyNot: {
            "rēgem": "<i>Rēgem</i> is the object form, the accusative. <i>Cum</i> takes the ablative.",
            "rēgī": "<i>Rēgī</i> is the dative, “to the king”. <i>Cum</i>, “with”, takes the ablative.",
            "rēgis": "<i>Rēgis</i> means “of the king”. <i>Cum</i>, “with”, takes the ablative."
          },
          clues: [
            { say: "<i>Cum</i> takes the ablative, not the accusative.", eliminates: "rēgem" },
            { say: "“With the king”, not “of the king”.", eliminates: "rēgis" }
          ],
          why: "Look before the gap: <i>cum</i>, “with”, takes the ablative. Words like <i>rēx, rēgis</i> make it with <b>-e</b>: <i>rēg-</i> + <b>-e</b>, <b>rēge</b>." },
        { id: "c10-fin-14", type: "choice", shuffle: true, gap: true,
          prompt: "“Friendship is a great <u>pleasure</u>.”" + GAP_PROMPT,
          words: [n("Amīcitia", "nom", "amīcitia"), A(n("magna", "pred", "magnus"), "voluptās"), T(PR(n("voluptās", "pred", "voluptās"), "amīcitia", "is")), P(v("est", "sum", "is"), ".")],
          translation: "Friendship is a great <b>pleasure</b>.",
          options: forms(["voluptās", "voluptātem", "voluptātis", "voluptāte"]), answer: "voluptās",
          whyNot: {
            "voluptātem": "<i>Voluptātem</i> is the object form, the accusative. With <i>est</i>, what the subject is stands in the nominative.",
            "voluptātis": "<i>Voluptātis</i> means “of pleasure”. Friendship is a pleasure itself.",
            "voluptāte": "<i>Voluptāte</i> is the ablative, “by” or “with pleasure”. Friendship is the pleasure: with <i>est</i>, the nominative."
          },
          clues: [
            { say: "With <i>est</i>, the nominative, as for the subject.", eliminates: "voluptātem" },
            { say: "“A pleasure”, not “of pleasure”.", eliminates: "voluptātis" }
          ],
          why: "<i>Sum</i> works like an equals sign: friendship = a great pleasure. So <b>voluptās</b> is nominative, like <i>amīcitia</i>." },
        { id: "c10-fin-15", type: "sentence", shuffle: true, prompt: FORM_PROMPT,
          words: [n("Hōrae", "nom", "hōra"), n("vītae", "gen", "vīta"), A(n("nostrae", "gen", "noster"), "vītae"), P(VT("fugiunt", "fugiō", "flee", "present"), ".")],
          translation: "The hours of our life <b>flee</b>.",
          options: cells([["pres.3p", "they flee"], ["fut.3p", "they will flee"], ["impf.3p", "they were fleeing"], ["pres.3s", "he / she / it flees"]]), answer: "pres.3p",
          whyNot: {
            "fut.3p": "The future would be <i>fugient</i>, with an <b>e</b> before <b>-nt</b>. <i>Fugiunt</i> has a <b>u</b>.",
            "impf.3p": "The imperfect would be <i>fugiēbant</i>, with <b>-iēbā-</b>. <i>Fugiunt</i> has no <b>-bā-</b>.",
            "pres.3s": "One would be <i>fugit</i>, with <b>-t</b>. <i>Hōrae</i>, the hours, are many: <b>-nt</b>."
          },
          clues: [
            { say: "<b>-iunt</b>: the present. The future has <b>-ient</b>.", eliminates: "fut.3p" },
            { say: "<b>-nt</b>: more than one hour.", eliminates: "pres.3s" }
          ],
          why: "<b>fugiunt</b>, “they flee”, the present: <b>-iunt</b>, as in <i>capiunt</i>. Plain third-family verbs have <b>-unt</b>: <i>vīvunt</i>." }
      ]
    }
  ];

  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["10"] = {
    chapter: 10,
    grade: 7,
    title: "Fourth conjugation and -iō verbs: <i>audiō</i>, <i>capiō</i>",
    bookTitle: "Fourth Conjugation and -iō Verbs of the Third",
    jobs: JOBS,
    method: [
      { title: "Find the family", text: "The infinitive tells: -īre is the fourth family, -ere the third. An entry in -iō, -ere is the third family with a borrowed i." },
      { title: "Read the tense", text: "In these verbs -iēbā- is “was”; -iet, -ient and -iam are “will”; -it and -iunt are now." },
      { title: "Who does it?", text: "The last letters say who: -ō or -m I, -s you (sg.), -t he / she / it, -mus we, -tis you (pl.), -nt they. Cum, “with”, takes the ablative." }
    ],
    /* the Notebook's word list: every word of chapter 10, and every older word of the sentences and questions */
    wordList: {
      intro: "Every Latin word of chapter 10, and every older word that the sentences and questions of these case files use, with its full dictionary entry. For a noun: the word, its genitive, its gender (m. = masculine, f. = feminine, n. = neuter) and its meaning. For a describing word: its three forms. For a verb: its principal parts. For a little word like cum: the case it takes.",
      groups: [
        { title: "Chapter 10: verbs (principal parts)", items: [
          { la: "audiō, audīre, audīvī, audītum", en: "to hear, to listen to (fourth conjugation)" },
          { la: "capiō, capere, cēpī, captum", en: "to take, to capture, to seize, to get (third conjugation, with an i: <i>capiō</i>, <i>capiunt</i>)" },
          { la: "dīcō, dīcere, dīxī, dictum", en: "to say, to tell, to speak; to name, to call (the order to one person is <i>dīc</i>)" },
          { la: "faciō, facere, fēcī, factum", en: "to make, to do, to accomplish (the order to one person is <i>fac</i>)" },
          { la: "fugiō, fugere, fūgī, fugitūrum", en: "to flee, to hurry away; to escape, to go into exile; to avoid, to shun" },
          { la: "inveniō, invenīre, invēnī, inventum", en: "to come upon, to find, to discover" },
          { la: "veniō, venīre, vēnī, ventum", en: "to come, to arrive" },
          { la: "vīvō, vīvere, vīxī, vīctum", en: "to live" }
        ] },
        { title: "Chapter 10: nouns", items: [
          { la: "amīcitia, amīcitiae", note: "f.", en: "friendship" },
          { la: "cupiditās, cupiditātis", note: "f.", en: "desire, longing, passion; cupidity, avarice" },
          { la: "hōra, hōrae", note: "f.", en: "hour, time" },
          { la: "nātūra, nātūrae", note: "f.", en: "nature" },
          { la: "senectūs, senectūtis", note: "f.", en: "old age" },
          { la: "timor, timōris", note: "m.", en: "fear" },
          { la: "vēritās, vēritātis", note: "f.", en: "truth" },
          { la: "via, viae", note: "f.", en: "way, road, street" },
          { la: "voluptās, voluptātis", note: "f.", en: "pleasure" }
        ] },
        { title: "Chapter 10: other words", items: [
          { la: "beātus, beāta, beātum", en: "happy, fortunate, blessed" },
          { la: "cum", note: "preposition (takes the ablative)", en: "with" },
          { la: "quoniam", en: "since, inasmuch as" }
        ] },
        { title: "Older nouns (first declension)", items: [
          { la: "agricola, agricolae", note: "m.", en: "farmer" },
          { la: "patria, patriae", note: "f.", en: "fatherland, native land, (one’s) country" },
          { la: "pecūnia, pecūniae", note: "f.", en: "money" },
          { la: "poēta, poētae", note: "m.", en: "poet" },
          { la: "porta, portae", note: "f.", en: "gate, entrance, door" },
          { la: "puella, puellae", note: "f.", en: "girl" },
          { la: "rēgīna, rēgīnae", note: "f.", en: "queen" },
          { la: "rosa, rosae", note: "f.", en: "rose" },
          { la: "vīta, vītae", note: "f.", en: "life; mode of life" }
        ] },
        { title: "Older nouns (second declension)", items: [
          { la: "ager, agrī", note: "m.", en: "field, farm" },
          { la: "amīcus, amīcī (m.), and amīca, amīcae (f.)", en: "friend" },
          { la: "fīlius, fīliī", note: "m.", en: "son" },
          { la: "liber, librī", note: "m.", en: "book (not <i>līber</i>, “free”)" },
          { la: "magister, magistrī (m.); magistra, magistrae (f.)", en: "teacher" },
          { la: "officium, officiī", note: "n.", en: "duty, service" },
          { la: "perīculum, perīculī", note: "n.", en: "danger, risk" },
          { la: "populus, populī", note: "m.", en: "the people, a people, a nation" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" }
        ] },
        { title: "Older nouns (third declension)", items: [
          { la: "amor, amōris", note: "m.", en: "love" },
          { la: "carmen, carminis", note: "n.", en: "song, poem" },
          { la: "lībertās, lībertātis", note: "f.", en: "liberty" },
          { la: "rēx, rēgis", note: "m.", en: "king" },
          { la: "soror, sorōris", note: "f.", en: "sister" },
          { la: "virtūs, virtūtis", note: "f.", en: "manliness, courage; excellence, character, worth, virtue" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "alius, alia, aliud", en: "other, another" },
          { la: "bonus, bona, bonum", en: "good, kind" },
          { la: "magnus, magna, magnum", en: "large, great; important" },
          { la: "meus, mea, meum", en: "my (the vocative of <i>meus</i> is <i>mī</i>: <i>mī fīlī</i>, “my son”)" },
          { la: "multus, multa, multum", en: "much, many" },
          { la: "noster, nostra, nostrum", en: "our, ours" },
          { la: "novus, nova, novum", en: "new; strange" },
          { la: "pulcher, pulchra, pulchrum", en: "beautiful, handsome; fine" },
          { la: "tuus, tua, tuum", en: "your (one person’s)" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "agō, agere, ēgī, āctum", en: "to drive, to lead, to do, to act; to pass, to spend (life or time)" },
          { la: "amō, amāre, amāvī, amātum", en: "to love, to like" },
          { la: "dēbeō, dēbēre, dēbuī, dēbitum", en: "to owe; ought, must, should" },
          { la: "dūcō, dūcere, dūxī, ductum", en: "to lead; to consider, to regard; to prolong (the order to one person is <i>dūc</i>)" },
          { la: "moneō, monēre, monuī, monitum", en: "to remind, to advise, to warn" },
          { la: "possum, posse, potuī", en: "to be able, can, could, to have power" },
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist" },
          { la: "vincō, vincere, vīcī, victum", en: "to conquer, to overcome" }
        ] },
        { title: "Older little words", items: [
          { la: "ad", note: "preposition (takes the accusative)", en: "to, up to, near to" },
          { la: "crās", en: "tomorrow" },
          { la: "ex (or) ē", note: "preposition (takes the ablative)", en: "out of, from, from within; by reason of, on account of" },
          { la: "hodiē", en: "today" },
          { la: "in", note: "preposition (takes the ablative here)", en: "in, on" },
          { la: "saepe", en: "often" },
          { la: "sed", en: "but" },
          { la: "sī", en: "if" },
          { la: "sine", note: "preposition (takes the ablative)", en: "without" },
          { la: "tum", en: "then, at that time" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
