/*!
 * Case Detective: the case files of Wheelock's chapter 1 (6th grade, Latin IA), unit "1".
 *
 * This file is DATA ONLY. It sets window.CD_UNITS["1"] and has no other effect. The game loads it when a
 * player's casebook opens chapter 1 (js/courses.js lists it: { chapter: 1, grade: 6, src: "js/units/ch01.js" }).
 *
 * Strings named say / right / wrong / why / prompt / translation / hook / en (of the word list) / title (of
 * the unit and of a word-list group), and the texts in whyNot, may contain the inline tags <b>, <i> and <u>
 * only. Everything else is plain text: file titles and blurbs, the method, recap items, option labels and
 * subs, choices, a word's g and tag, a word-list note.
 *
 * Shape: the unit shape of js/units/ch03.js. Everything not listed there is as in CD_DATA (js/data.js):
 *
 * CD_UNITS["1"] = {
 *   chapter: 1, grade: 6, title, bookTitle,
 *   method:   [{ title, text }] x3,
 *   wordList: { intro, groups: [{ title, items: [{ la, note?, en }] }] },
 *   files: [
 *     c1-who       1  who is doing it: the personal endings -ō, -s, -t, -mus, -tis, -nt; “you (sg.)” against
 *                     “you (pl.)”; with a training case on -s against -tis
 *     c1-families  2  the two families (conjugations): the infinitive in -āre or -ēre, the stem laudā-, monē-,
 *                     moneō keeps its e; the four principal parts of the dictionary entry; the short a of dare
 *     c1-orders    3  orders (the imperative, singular and plural) against the infinitive and the 3rd person;
 *                     nōn and saepe before the verb; valē, valēte
 *     c1-three     4  one present, three English versions; short sentences with mē, quid, nihil, sī
 *   ]
 * }
 * No charts here: the Notebook's chart of chapter 1 (the present of laudō and moneō, with the imperative and
 * the infinitive) is drawn by the game; (2.8) the two briefing lines that point at it name it (chart: "c01-present"),
 * so that the Notebook opens there. The "Every verb" file (c1-verbs) is made by the game, after these.
 *
 * Words: chapter 1 of the vocabulary file only. Every lemma is a headword of that file letter for letter, and
 * every word-list entry is its full dictionary entry. Verbs: the present active indicative, the present
 * infinitive and the present imperative of the verbs of chapter 1; salveō only as salvē, salvēte, salvēre.
 * mē, quid and nihil take no case label (the cases come in chapter 2): their role is null.
 *
 * Option keys. A Latin card's key is its form (latin: true); a card that shows a dictionary entry is a Latin
 * card too, its key the entry. A card that names a person and number, or gives the English of one form or of a
 * whole sentence, has the key of that cell of the present: "pres.3p" is the 3rd person plural (the cell keys of
 * js/verbdrill.js). These keys are neither cases nor jobs: the cards take no case color.
 *
 * A verb that is itself the question (VT below) has as its meaning g the dictionary meaning only (“praise”),
 * so a tap on it never tells the person; its tag, shown after the answer, names the person (or the order).
 * Word: { w, r, lemma, g, t?, after?, tag? } as in data.js.
 * (2.13.1) The alibis (whyNot) and case notes (why) teach the step and the rule, not the answer alone.
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* the dictionary meaning of each verb: shown when a verb that is the question is tapped */
  var MEANING = {
    "amō": "love", "cōgitō": "think", "cōnservō": "preserve", "dēbeō": "owe", "dō": "give", "errō": "wander",
    "laudō": "praise", "moneō": "warn", "salveō": "be well", "servō": "save", "terreō": "frighten",
    "valeō": "be strong", "videō": "see", "vocō": "call"
  };

  function ext(o, extra) { if (extra) { for (var k in extra) { o[k] = extra[k]; } } return o; }
  /** a verb that is not the question, with the meaning of this exact form */
  function v(form, lemma, gloss, extra) { return ext({ w: form, r: "verb", lemma: lemma, g: gloss }, extra); }
  /** the verb that is the question: its dictionary meaning only, and its person as the tag after the answer */
  function VT(form, lemma, tag) { return { w: form, r: "verb", lemma: lemma, g: MEANING[lemma], t: true, tag: tag }; }
  /** a word with no case to find in chapter 1 (mē, quid, nihil, nōn, saepe, sī) */
  function x(form, lemma, gloss) { return { w: form, r: null, lemma: lemma, g: gloss }; }
  /** punctuation printed right after the word */
  function P(word, punct) { word.after = punct; return word; }
  function ME(capital) { return x(capital ? "Mē" : "mē", "mē", "me"); }
  function QUID() { return x("Quid", "quid", "what"); }
  function NIHIL(capital) { return x(capital ? "Nihil" : "nihil", "nihil", "nothing"); }
  function NON(capital) { return x(capital ? "Nōn" : "nōn", "nōn", "not"); }
  function SAEPE(capital) { return x(capital ? "Saepe" : "saepe", "saepe", "often"); }
  function SI() { return x("Sī", "sī", "if"); }

  /* ---------------------------------------------------------------- options */
  function forms(list) { return list.map(function (f) { return { k: f, label: f, latin: true }; }); }
  /* a cell of the present: "pres.2p" -> "2nd person plural" */
  var PERSON = { "1": "1st person", "2": "2nd person", "3": "3rd person" }, NUMBER = { s: "singular", p: "plural" };
  function cellName(key) { var t = key.split(".")[1]; return PERSON[t.charAt(0)] + " " + NUMBER[t.charAt(1)]; }
  /** cards that name the person and number of a form; list: [[cell, its English], ...] */
  function cells(list) { return list.map(function (p) { return { k: p[0], label: cellName(p[0]), sub: p[1] }; }); }
  /** cards that give the English of a form, or of a whole sentence; list: [[cell, English], ...] */
  function meanings(list) { return list.map(function (p) { return { k: p[0], label: p[1] }; }); }
  var WHO_PROMPT = "Who is doing it? Read the ending of the highlighted verb.";
  var SAY_PROMPT = "What does the sentence mean?";

  /* ------------------------------------------------------------------ files */
  var FILES = [
    /* ============================ FILE 1 ============================ */
    {
      id: "c1-who", n: 1, title: "Who Is Doing It?",
      blurb: "-ō, -s, -t, -mus, -tis, -nt: a verb’s ending tells who does it.",
      briefing: [
        { mood: "wave",
          say: "Welcome, detective! Nouns are my usual suspects. But almost every Latin sentence has a <b>verb</b>, and a verb is a very helpful witness." },
        { mood: "point", show: "recap",
          say: "Why? Its <b>ending</b> tells <b>who</b> does it. Take <i>laudō</i>, “I praise”. Then <i>laudās</i>, “you (sg.) praise”, and <i>laudat</i>, “he / she / it praises”." },
        { mood: "point",
          say: "In the plural: <i>laudāmus</i>, “we praise”, <i>laudātis</i>, “you (pl.) praise”, and <i>laudant</i>, “they praise”. Six endings, six suspects!" },
        { mood: "think",
          say: "Two look alike. A lone <b>-s</b> is “you (sg.)”, one person. <b>-tis</b> is “you (pl.)”, more than one." },
        { mood: "search", point: "notebook", chart: "c01-present",
          say: "The whole chart of <i>laudō</i> and <i>moneō</i> is in your <b>Notebook</b>. First, watch my method on a training case." }
      ],
      recap: {
        kind: "suspects",
        items: [
          { k: "pres.1s", label: "1st singular", meaning: "I praise", text: "-ō: laudō" },
          { k: "pres.2s", label: "2nd singular", meaning: "you (sg.) praise", text: "-s: laudās" },
          { k: "pres.3s", label: "3rd singular", meaning: "he / she / it praises", text: "-t: laudat" },
          { k: "pres.1p", label: "1st plural", meaning: "we praise", text: "-mus: laudāmus" },
          { k: "pres.2p", label: "2nd plural", meaning: "you (pl.) praise", text: "-tis: laudātis" },
          { k: "pres.3p", label: "3rd plural", meaning: "they praise", text: "-nt: laudant" }
        ]
      },
      training: {
        id: "c1-who-training",
        title: "Training case: -s or -tis?",
        words: [SAEPE(true), ME(), P(VT("laudātis", "laudō", "you (pl.)"), ".")],
        translation: "<b>You (pl.)</b> often <b>praise</b> me.",
        suspects: cells([["pres.2s", "you (sg.) praise"], ["pres.2p", "you (pl.) praise"], ["pres.3p", "they praise"]]),
        steps: [
          { id: "meet", kind: "say", mood: "point",
            say: "Our mystery word is the verb <b>laudātis</b>. Who is doing the praising? Three suspects: “you (sg.)”, “you (pl.)” or “they”." },
          { id: "end", kind: "pick", mood: "think", eliminates: "pres.3p",
            say: "Cover the stem <i>laudā-</i> at the front. What is left at the end?",
            choices: [{ label: "-tis", correct: true }, { label: "-nt" }],
            right: "Right: <i>laudā</i>, then <b>-tis</b>. “They” would be <i>laudant</i>, with <b>-nt</b>. One suspect ruled out!",
            wrong: "Look again: after <i>laudā</i> come the letters <b>t</b>, <b>i</b>, <b>s</b>. <b>-nt</b> would be <i>laudant</i>, “they”." },
          { id: "many", kind: "pick", mood: "think", eliminates: "pres.2s",
            say: "Now the two “you” suspects. A lone <b>-s</b> is one person: <i>laudās</i>. <b>-tis</b> is more than one. Which is it here?",
            choices: [{ label: "-tis: more than one", correct: true }, { label: "-s: one person" }],
            right: "Yes! <i>Laudās</i> would be “you (sg.)”. This one has <b>-tis</b>. Another suspect ruled out!",
            wrong: "Look at the letters before the s: <b>t</b> and <b>i</b>. That makes <b>-tis</b>, more than one." },
          { id: "often", kind: "tap", mood: "search", target: 0, reveal: [0],
            say: "A good detective reads the rest too. Tap the word that tells <b>how often</b>.",
            right: "<b>Saepe</b>, “often”. Little words like it usually stand before the verb.",
            wrong: "That word does not tell how often. Try the first word." },
          { id: "verdict", kind: "answer", mood: "proud", answer: "pres.2p", reveal: [2],
            say: "Only one suspect is left. Who is doing it in <b>laudātis</b>?",
            right: "Case closed! <b>laudātis</b> is “you (pl.) praise”: you (pl.) often praise me.",
            wrong: "That suspect has been ruled out. Pick the one still standing." }
        ],
        outro: { mood: "proud", say: "That is my method for verbs: cover the stem and read the ending. <b>-ō</b> I, <b>-s</b> you (sg.), <b>-t</b> he / she / it, <b>-mus</b> we, <b>-tis</b> you (pl.), <b>-nt</b> they. Now you try!" }
      },
      questions: [
        { id: "c1-who-1", type: "choice", shuffle: true,
          prompt: "What does <i>vocant</i> mean?",
          options: meanings([["pres.3p", "they call"], ["pres.3s", "he / she / it calls"], ["pres.1p", "we call"], ["pres.2p", "you (pl.) call"]]), answer: "pres.3p",
          whyNot: {
            "pres.3s": "“He / she / it calls” would be <i>vocat</i>, with <b>-t</b> alone. <i>Vocant</i> has <b>-nt</b>: more than one.",
            "pres.1p": "“We call” would be <i>vocāmus</i>, with <b>-mus</b>. Read the last letters of <i>vocant</i>: <b>-nt</b>, “they”.",
            "pres.2p": "“You (pl.) call” would be <i>vocātis</i>, with <b>-tis</b>. <i>Vocant</i> ends in <b>-nt</b>, with an n: “they”."
          },
          clues: [
            { say: "Look at the last two letters: <b>-nt</b>. One person would be just <b>-t</b>.", eliminates: "pres.3s" },
            { say: "“We” ends in <b>-mus</b>. Is that what you see?", eliminates: "pres.1p" }
          ],
          why: "Read the last letters: <b>-nt</b>. That ending always means “they”, so <b>vocant</b> is “they call”, “they are calling” or “they do call”." },
        { id: "c1-who-2", type: "choice", shuffle: true,
          prompt: "Which form means “we warn”?",
          options: forms(["monēmus", "monētis", "moneō", "monent"]), answer: "monēmus",
          whyNot: {
            "monētis": "<i>Monētis</i> ends in <b>-tis</b>: “you (pl.) warn”. The English says “we”, and “we” ends in <b>-mus</b>.",
            "moneō": "<i>Moneō</i> ends in <b>-ō</b>: “I warn”, just one person. “We” is more than one: <b>-mus</b>.",
            "monent": "<i>Monent</i> ends in <b>-nt</b>: “they warn”. The English says “we”, the speaker and others: <b>-mus</b>."
          },
          clues: [
            { say: "“We” ends in <b>-mus</b>. <b>-tis</b> is “you (pl.)”.", eliminates: "monētis" },
            { say: "“We” is more than one person. <b>-ō</b> is “I”.", eliminates: "moneō" }
          ],
          why: "Find the doer in the English: “we”. “We” ends in <b>-mus</b>, so put it on the stem <i>monē-</i>: <b>monēmus</b>, “we warn”, “we are warning” or “we do warn”." },
        { id: "c1-who-3", type: "choice", shuffle: true,
          prompt: "Who is doing it in <i>terrēs</i>?",
          options: cells([["pres.2s", "you (sg.) frighten"], ["pres.2p", "you (pl.) frighten"], ["pres.3s", "he / she / it frightens"]]), answer: "pres.2s",
          whyNot: {
            "pres.2p": "“You (pl.) frighten” would be <i>terrētis</i>, with <b>-tis</b>. A lone <b>-s</b> is one person.",
            "pres.3s": "“He / she / it frightens” would be <i>terret</i>, with <b>-t</b>. <i>Terrēs</i> ends in <b>-s</b>."
          },
          clues: [
            { say: "The ending is a lone <b>-s</b>, with no <b>t</b> or <b>i</b> before it.", eliminates: "pres.2p" },
            { say: "Cover the stem <i>terrē-</i>. What is left at the end?" }
          ],
          why: "Cover the stem <i>terrē-</i>: a lone <b>-s</b> is left. A lone -s is “you (sg.)”, one person, and -tis is “you (pl.)”. So <b>terrēs</b> is “you (sg.) frighten”." },
        { id: "c1-who-4", type: "choice", shuffle: true,
          prompt: "What does <i>cōnservātis</i> mean?",
          options: meanings([["pres.2p", "you (pl.) preserve"], ["pres.2s", "you (sg.) preserve"], ["pres.3p", "they preserve"], ["pres.1p", "we preserve"]]), answer: "pres.2p",
          whyNot: {
            "pres.2s": "“You (sg.) preserve” is <i>cōnservās</i>, with a lone <b>-s</b>. Here it is <b>-tis</b>.",
            "pres.3p": "“They preserve” would be <i>cōnservant</i>, with <b>-nt</b>. <i>Cōnservātis</i> has no n: it ends in <b>-tis</b>.",
            "pres.1p": "“We preserve” would be <i>cōnservāmus</i>, with <b>-mus</b>. Read the last letters here: <b>-tis</b>."
          },
          clues: [
            { say: "<b>-tis</b> is more than one person. A lone <b>-s</b> would be one.", eliminates: "pres.2s" },
            { say: "“They” ends in <b>-nt</b>. Do you see an n?", eliminates: "pres.3p" }
          ],
          why: "Read the last letters: <b>-tis</b>. That ending means “you (pl.)”, more than one, and a lone -s is one: <b>cōnservātis</b>, “you (pl.) preserve”." },
        { id: "c1-who-5", type: "sentence", shuffle: true, prompt: WHO_PROMPT,
          words: [NIHIL(true), P(VT("vidētis", "videō", "you (pl.)"), ".")],
          translation: "<b>You (pl.) see</b> nothing.",
          options: cells([["pres.2p", "you (pl.) see"], ["pres.2s", "you (sg.) see"], ["pres.3p", "they see"], ["pres.1p", "we see"]]), answer: "pres.2p",
          whyNot: {
            "pres.2s": "“You (sg.) see” would be <i>vidēs</i>, with a lone <b>-s</b>. <i>Vidētis</i> has <b>-tis</b>: more than one.",
            "pres.3p": "“They see” would be <i>vident</i>, with <b>-nt</b>. <i>Vidētis</i> ends in <b>-tis</b>, with no n.",
            "pres.1p": "“We see” would be <i>vidēmus</i>, with <b>-mus</b>. <i>Vidētis</i> ends in <b>-tis</b>."
          },
          clues: [
            { say: "Read the ending: <b>-tis</b>. Is there an n in it?", eliminates: "pres.3p" },
            { say: "<b>-tis</b> is more than one person.", eliminates: "pres.2s" }
          ],
          why: "Read the verb’s ending: <b>-tis</b>. That is “you (pl.)”, more than one, and a lone -s is one: <b>vidētis</b>. <i>Nihil</i>, “nothing”, is what is seen." },
        { id: "c1-who-6", type: "choice", shuffle: true, gap: true,
          prompt: "“I often <u>think</u>.” Which form fills the gap?",
          words: [SAEPE(true), P(VT("cōgitō", "cōgitō", "I"), ".")],
          translation: "<b>I</b> often <b>think</b>.",
          options: forms(["cōgitō", "cōgitās", "cōgitat", "cōgitant"]), answer: "cōgitō",
          whyNot: {
            "cōgitās": "<i>Cōgitās</i> ends in <b>-s</b>: “you (sg.) think”. The English says “I”, and “I” ends in <b>-ō</b>.",
            "cōgitat": "<i>Cōgitat</i> ends in <b>-t</b>: “he / she / it thinks”. The English says “I”, and “I” ends in <b>-ō</b>.",
            "cōgitant": "<i>Cōgitant</i> ends in <b>-nt</b>: “they think”. The English says “I”, one person: <b>-ō</b>."
          },
          clues: [
            { say: "“I” ends in <b>-ō</b>.", eliminates: "cōgitant" },
            { say: "<b>-s</b> means “you (sg.)”, not “I”.", eliminates: "cōgitās" }
          ],
          why: "Find the doer in the English: “I”. “I” ends in <b>-ō</b>: <b>cōgitō</b>. In the first family the ā of the stem melts into the <b>-ō</b>: <i>cōgitō</i>, <i>laudō</i>." },
        { id: "c1-who-7", type: "choice", shuffle: true,
          prompt: "What does <i>servāmus</i> mean?",
          options: meanings([["pres.1p", "we save"], ["pres.2p", "you (pl.) save"], ["pres.3p", "they save"], ["pres.1s", "I save"]]), answer: "pres.1p",
          whyNot: {
            "pres.2p": "“You (pl.) save” would be <i>servātis</i>, with <b>-tis</b>. <i>Servāmus</i> ends in <b>-mus</b>.",
            "pres.3p": "“They save” would be <i>servant</i>, with <b>-nt</b>. <i>Servāmus</i> ends in <b>-mus</b>.",
            "pres.1s": "“I save” is <i>servō</i>, with <b>-ō</b>. <b>-mus</b> is more than one."
          },
          clues: [
            { say: "The ending is <b>-mus</b>, not <b>-tis</b>.", eliminates: "pres.2p" },
            { say: "“I” alone would end in <b>-ō</b>.", eliminates: "pres.1s" }
          ],
          why: "Read the last letters: <b>-mus</b>. That ending means “we”, the speaker and others: <b>servāmus</b>, “we save”, “we are saving” or “we do save”." },
        { id: "c1-who-8", type: "sentence", shuffle: true, prompt: WHO_PROMPT,
          words: [SI(), P(v("errō", "errō", "I wander"), ","), ME(), P(VT("monent", "moneō", "they"), ".")],
          translation: "If I wander, <b>they warn</b> me.",
          options: cells([["pres.3p", "they warn"], ["pres.1s", "I warn"], ["pres.3s", "he / she / it warns"], ["pres.1p", "we warn"]]), answer: "pres.3p",
          whyNot: {
            "pres.1s": "<i>Errō</i> is “I”, but the highlighted verb is <i>monent</i>. “I warn” would be <i>moneō</i>.",
            "pres.3s": "“He / she / it warns” would be <i>monet</i>, with <b>-t</b> alone. <i>Monent</i> has an n: more than one.",
            "pres.1p": "“We warn” would be <i>monēmus</i>, with <b>-mus</b>. <i>Monent</i> ends in <b>-nt</b>."
          },
          clues: [
            { say: "Read the highlighted verb’s own ending, not the ending of <i>errō</i>.", eliminates: "pres.1s" },
            { say: "<b>-nt</b>, with an n: more than one person.", eliminates: "pres.3s" }
          ],
          why: "Read the ending of <b>monent</b>: -nt, “they”. Each verb has its own ending and its own doer: I wander, and they warn me." },
        { id: "c1-who-9", type: "sentence", shuffle: true, prompt: WHO_PROMPT,
          words: [ME(true), SAEPE(), P(VT("vocat", "vocō", "he / she / it"), ".")],
          translation: "<b>He / she / it</b> often <b>calls</b> me.",
          options: cells([["pres.3s", "he / she / it calls"], ["pres.1s", "I call"], ["pres.3p", "they call"], ["pres.2s", "you (sg.) call"]]), answer: "pres.3s",
          whyNot: {
            "pres.1s": "<i>Mē</i> means “me”, not “I”. “I call” would be <i>vocō</i>.",
            "pres.3p": "“They call” would be <i>vocant</i>, with <b>-nt</b>. <i>Vocat</i> has no n before its <b>-t</b>.",
            "pres.2s": "“You (sg.) call” would be <i>vocās</i>, with <b>-s</b>. <i>Vocat</i> ends in <b>-t</b>."
          },
          clues: [
            { say: "<i>Mē</i> is “me”: someone calls me. The verb’s ending tells who.", eliminates: "pres.1s" },
            { say: "Is there an n before the t?", eliminates: "pres.3p" }
          ],
          why: "Read the verb’s own ending, not the words around it: <i>vocat</i> ends in a lone <b>-t</b>, “he / she / it”. <i>Mē</i> is the one who is called." },
        { id: "c1-who-10", type: "choice", shuffle: true, gap: true,
          prompt: "“What <u>are you (sg.) giving</u>?” Which form fills the gap?",
          words: [QUID(), P(VT("dās", "dō", "you (sg.)"), "?")],
          translation: "What <b>are you (sg.) giving</b>?",
          options: forms(["dās", "datis", "dat", "dant"]), answer: "dās",
          whyNot: {
            "datis": "<i>Datis</i> ends in <b>-tis</b>: “you (pl.) are giving”, more than one. The English asks one person.",
            "dat": "<i>Dat</i> ends in <b>-t</b>: “he / she / it is giving”. The English asks the one spoken to: “you (sg.)”.",
            "dant": "<i>Dant</i> ends in <b>-nt</b>: “they are giving”. The English asks the one spoken to: “you (sg.)”."
          },
          clues: [
            { say: "“You (sg.)” is one person: a lone <b>-s</b>.", eliminates: "datis" },
            { say: "<b>-t</b> and <b>-nt</b> are not “you”.", eliminates: "dant" }
          ],
          why: "Find the doer: “you (sg.)”, one person. A lone <b>-s</b> means “you (sg.)”: <b>dās</b>. <i>Dās</i> has a long ā, but <i>datis</i> and <i>damus</i> have a short a." }
      ]
    },
    /* ============================ FILE 2 ============================ */
    {
      id: "c1-families", n: 2, title: "Two Families: -āre and -ēre",
      blurb: "laudāre or monēre? The infinitive tells a verb’s family.",
      briefing: [
        { mood: "wave",
          say: "Verbs come in <b>families</b>, detective. Your book calls them <b>conjugations</b>. Chapter 1 has two of them." },
        { mood: "point", show: "recap",
          say: "To find a verb’s family, look at its <b>infinitive</b>, the “to” form. <i>Laudāre</i>, “to praise”, ends in <b>-āre</b>: the first family. <i>Monēre</i>, “to warn”, ends in <b>-ēre</b>: the second." },
        { mood: "think",
          say: "Take off the <b>-re</b> and you have the <b>stem</b>: <i>laudā-</i>, <i>monē-</i>. The endings go on the stem: <i>laudat</i>, <i>monet</i>." },
        { mood: "point",
          say: "One trap. For “I”, the first family swallows its a: <i>laudō</i>. The second keeps its e: <i>moneō</i>. So in chapter 1, every verb in <b>-eō</b> is in the second family." },
        { mood: "think",
          say: "In the word list most verbs have <b>four principal parts</b>: <i>laudō, laudāre, laudāvī, laudātum</i>. The second one is the infinitive. Learn all four!" },
        { mood: "search", point: "notebook", chart: "c01-present",
          say: "Both families stand side by side in your <b>Notebook</b>. Let’s sort some suspects!" }
      ],
      recap: {
        kind: "endings",
        items: [
          { ending: "-āre", k: "verb", number: "infinitive", example: "laudāre", meaning: "to praise: 1st conjugation, stem laudā-", hook: "Take off the -re: the stem is left." },
          { ending: "-ēre", k: "verb", number: "infinitive", example: "monēre", meaning: "to warn: 2nd conjugation, stem monē-", hook: "Take off the -re: the stem is left." }
        ]
      },
      questions: [
        { id: "c1-families-1", type: "choice", shuffle: true,
          prompt: "Which verb is in the <b>first</b> family, like <i>laudāre</i>?",
          options: forms(["servāre", "vidēre", "monēre", "terrēre"]), answer: "servāre",
          whyNot: {
            "vidēre": "<i>Vidēre</i> ends in <b>-ēre</b>, with an e: second family, like <i>monēre</i>. The first family has <b>-āre</b>.",
            "monēre": "<i>Monēre</i> is the model verb of the second family: <b>-ēre</b>, with an e. <i>Laudāre</i> has <b>-āre</b>.",
            "terrēre": "<i>Terrēre</i> ends in <b>-ēre</b>, with an e: second family. The first family’s “to” form ends in <b>-āre</b>."
          },
          clues: [
            { say: "The first family’s infinitive ends in <b>-āre</b>, with an a.", eliminates: "vidēre" },
            { say: "<i>Monēre</i> is the second family’s own model verb.", eliminates: "monēre" }
          ],
          why: "Look at the end of the “to” form: <b>-āre</b> is the first family, <b>-ēre</b> the second. <b>Servāre</b> ends in -āre, like <i>laudāre</i>: first family." },
        { id: "c1-families-2", type: "choice", shuffle: false,
          prompt: "<i>videō, vidēre, vīdī, vīsum</i>: which part is the infinitive?",
          options: forms(["videō", "vidēre", "vīdī", "vīsum"]), answer: "vidēre",
          whyNot: {
            "videō": "<i>Videō</i> is the first part: “I see”, with <b>-ō</b>. The infinitive is the “to” form, with <b>-re</b>.",
            "vīdī": "<i>Vīdī</i> is the third part. It does not end in <b>-re</b>, so it is not the “to” form. You will use it in a later chapter.",
            "vīsum": "<i>Vīsum</i> is the fourth part. It does not end in <b>-re</b>, so it is not the “to” form. You will use it in a later chapter."
          },
          clues: [
            { say: "The infinitive means “to see”. “I see” is the first part.", eliminates: "videō" },
            { say: "The infinitive ends in <b>-re</b>.", eliminates: "vīsum" }
          ],
          why: "The infinitive is the “to” form, and it ends in <b>-re</b>. Only the second part does: <b>vidēre</b>, “to see”. Its -ēre shows the second family." },
        { id: "c1-families-3", type: "sentence", shuffle: true, prompt: WHO_PROMPT,
          words: [SI(), P(v("errās", "errō", "you (sg.) wander"), ","), P(VT("monet", "moneō", "he / she / it"), ".")],
          translation: "If you (sg.) wander, <b>he / she / it warns</b>.",
          options: cells([["pres.3s", "he / she / it warns"], ["pres.2s", "you (sg.) warn"], ["pres.1s", "I warn"], ["pres.3p", "they warn"]]), answer: "pres.3s",
          whyNot: {
            "pres.2s": "<i>Errās</i> is “you (sg.)”, but the highlighted verb is <i>monet</i>, and it ends in <b>-t</b>.",
            "pres.1s": "The e belongs to the stem <i>monē-</i>. “I warn” would end in <b>-ō</b>: <i>moneō</i>.",
            "pres.3p": "“They warn” would be <i>monent</i>, with <b>-nt</b>. <i>Monet</i> has a lone <b>-t</b>: one."
          },
          clues: [
            { say: "The e of <i>monet</i> belongs to the stem <i>monē-</i>. Look at the very last letter.", eliminates: "pres.1s" },
            { say: "Read the highlighted verb’s own ending, not the ending of <i>errās</i>.", eliminates: "pres.2s" }
          ],
          why: "Read the last letter of the highlighted verb: a lone <b>-t</b>, “he / she / it”. <b>Monet</b> is the stem <i>monē-</i> and -t. Before -t the ē turns short." },
        { id: "c1-families-4", type: "sentence", shuffle: true, prompt: WHO_PROMPT,
          words: [NON(true), P(VT("valeō", "valeō", "I"), ".")],
          translation: "<b>I am</b> not <b>strong</b>.",
          options: cells([["pres.1s", "I am strong"], ["pres.3s", "he / she / it is strong"], ["pres.2s", "you (sg.) are strong"], ["pres.1p", "we are strong"]]), answer: "pres.1s",
          whyNot: {
            "pres.3s": "“He / she / it is strong” would be <i>valet</i>, with <b>-t</b>. <i>Valeō</i> ends in <b>-ō</b>.",
            "pres.2s": "“You (sg.) are strong” would be <i>valēs</i>, with <b>-s</b>. <i>Valeō</i> ends in <b>-ō</b>.",
            "pres.1p": "“We are strong” would be <i>valēmus</i>, with <b>-mus</b>. <i>Valeō</i> ends in <b>-ō</b>: one person."
          },
          clues: [
            { say: "The last letter is <b>-ō</b>. Which person ends in <b>-ō</b>?", eliminates: "pres.3s" },
            { say: "<b>-ō</b> is one person, not “we”.", eliminates: "pres.1p" }
          ],
          why: "Read the last letter: <b>-ō</b> is “I”. <b>Valeō</b> is the stem <i>valē-</i> and -ō. The second family keeps its e before -ō: <i>valeō</i>, <i>moneō</i>." },
        { id: "c1-families-5", type: "choice", shuffle: true,
          prompt: "Which is the full dictionary entry of <i>moneō</i>?",
          options: forms(["moneō, monēre, monuī, monitum", "moneō, monēre", "moneō, monuī, monitum"]), answer: "moneō, monēre, monuī, monitum",
          whyNot: {
            "moneō, monēre": "Only two parts: the “I” form and the “to” form. A full entry in the word list has <b>four</b> parts.",
            "moneō, monuī, monitum": "Only three parts: the “to” form <i>monēre</i>, which comes second, is missing. A full entry has <b>four</b>."
          },
          clues: [
            { say: "A full entry has four parts.", eliminates: "moneō, monēre" },
            { say: "The second part is the infinitive, with <b>-re</b>." }
          ],
          why: "Count the parts: a full entry has <b>four</b>. The second is the “to” form, <i>monēre</i>, and it tells the family: <b>moneō, monēre, monuī, monitum</b>." },
        { id: "c1-families-6", type: "choice", shuffle: true,
          prompt: "Which is the infinitive of <i>dō</i>, “to give”?",
          options: forms(["dare", "date", "dā", "dās"]), answer: "dare",
          whyNot: {
            "date": "<i>Date</i> ends in <b>-te</b>: an order to more than one person, “give!”. The “to” form ends in <b>-re</b>.",
            "dā": "<i>Dā</i> is an order to one person, “give!”. It has no <b>-re</b>, so it is not the “to” form.",
            "dās": "<i>Dās</i> ends in <b>-s</b>: “you (sg.) give”. It tells who gives. The “to” form ends in <b>-re</b>."
          },
          clues: [
            { say: "The infinitive ends in <b>-re</b>.", eliminates: "date" },
            { say: "An infinitive means “to ___”. <b>-s</b> is “you (sg.)”.", eliminates: "dās" }
          ],
          why: "Look for <b>-re</b>, the ending of the “to” form: <b>dare</b>, “to give”. Its a is <b>short</b>: <i>dō, dare, dedī, datum</i>." },
        { id: "c1-families-7", type: "choice", shuffle: true,
          prompt: "What does <i>vident</i> mean?",
          options: meanings([["pres.3p", "they see"], ["pres.3s", "he / she / it sees"], ["pres.2p", "you (pl.) see"], ["pres.1s", "I see"]]), answer: "pres.3p",
          whyNot: {
            "pres.3s": "“He / she / it sees” is <i>videt</i>. <i>Vident</i> has an n before the t.",
            "pres.2p": "“You (pl.) see” would be <i>vidētis</i>, with <b>-tis</b>. <i>Vident</i> ends in <b>-nt</b>.",
            "pres.1s": "“I see” would be <i>videō</i>, with <b>-ō</b>. <i>Vident</i> ends in <b>-nt</b>: more than one."
          },
          clues: [
            { say: "There is an n before the t: more than one.", eliminates: "pres.3s" },
            { say: "“You (pl.)” would end in <b>-tis</b>.", eliminates: "pres.2p" }
          ],
          why: "Read the last letters: <b>-nt</b>, always “they”. <b>Vident</b> is the stem <i>vidē-</i> and -nt, “they see”. Before -nt the long ē turns short." },
        { id: "c1-families-8", type: "choice", shuffle: true,
          prompt: "Which verb is in the <b>second</b> family, like <i>monēre</i>?",
          options: forms(["dēbēre", "cōgitāre", "errāre", "amāre"]), answer: "dēbēre",
          whyNot: {
            "cōgitāre": "<i>Cōgitāre</i> ends in <b>-āre</b>, with an a: first family, like <i>laudāre</i>. The second has <b>-ēre</b>.",
            "errāre": "<i>Errāre</i> ends in <b>-āre</b>, with an a: first family. The second family’s “to” form ends in <b>-ēre</b>.",
            "amāre": "<i>Amāre</i> ends in <b>-āre</b>, with an a: first family. Look for <b>-ēre</b>, with an e."
          },
          clues: [
            { say: "The second family’s infinitive ends in <b>-ēre</b>, with an e.", eliminates: "amāre" },
            { say: "<b>-āre</b>, with an a, is the first family.", eliminates: "errāre" }
          ],
          why: "Look at the vowel before -re: ā is the first family, ē the second. <b>Dēbēre</b> has <b>-ēre</b>, like <i>monēre</i>. Its first part, <i>dēbeō</i>, keeps the e." },
        { id: "c1-families-9", type: "choice", shuffle: true,
          prompt: "Who is doing it in <i>damus</i>?",
          options: cells([["pres.1p", "we give"], ["pres.2p", "you (pl.) give"], ["pres.3p", "they give"]]), answer: "pres.1p",
          whyNot: {
            "pres.2p": "“You (pl.) give” would be <i>datis</i>, with <b>-tis</b>. <i>Damus</i> ends in <b>-mus</b>.",
            "pres.3p": "“They give” would be <i>dant</i>, with <b>-nt</b>. <i>Damus</i> ends in <b>-mus</b>."
          },
          clues: [
            { say: "The ending is <b>-mus</b>.", eliminates: "pres.3p" },
            { say: "Who says “we”? The speaker and others." }
          ],
          why: "Read the ending: <b>-mus</b> is “we”, the speaker and others: <b>damus</b>, “we give”. Like <i>dare</i>, it has a short a: <i>damus</i>, <i>datis</i>." },
        { id: "c1-families-10", type: "choice", shuffle: true, gap: true,
          prompt: "“Nothing <u>frightens</u> me.” Which form fills the gap?",
          words: [NIHIL(true), ME(), P(VT("terret", "terreō", "he / she / it"), ".")],
          translation: "Nothing <b>frightens</b> me.",
          options: forms(["terret", "terrent", "terreō", "terrēs"]), answer: "terret",
          whyNot: {
            "terrent": "<i>Terrent</i> ends in <b>-nt</b>: “they frighten”, more than one. The doer is <i>nihil</i>, “nothing”: one thing, so <b>-t</b>.",
            "terreō": "<i>Terreō</i> ends in <b>-ō</b>: “I frighten”. But I do not do the frightening here. <i>Mē</i>, “me”, is the one who is frightened.",
            "terrēs": "<i>Terrēs</i> ends in <b>-s</b>: “you (sg.) frighten”. No one is spoken to here. The doer is <i>nihil</i>, “nothing”."
          },
          clues: [
            { say: "Nothing is one thing, so the verb ends like “he / she / it”.", eliminates: "terrent" },
            { say: "<i>Mē</i> is “me”, not “I”.", eliminates: "terreō" }
          ],
          why: "Ask who does the frightening: <i>nihil</i>, “nothing”. Nothing is one thing, like “it”, and “he / she / it” ends in <b>-t</b>: <b>terret</b>. A brave detective!" }
      ]
    },
    /* ============================ FILE 3 ============================ */
    {
      id: "c1-orders", n: 3, title: "Orders and Infinitives",
      blurb: "laudā! laudāte! laudāre? An order, or “to praise”?",
      briefing: [
        { mood: "wave",
          say: "Sometimes a verb gives an <b>order</b>, detective: “Praise!” “Save me!” Your book calls it the <b>imperative</b>." },
        { mood: "point", show: "recap",
          say: "An order to one person is just the stem: <i>laudā</i>, “praise!”. For more than one, add <b>-te</b>: <i>laudāte</i>." },
        { mood: "think",
          say: "The <b>infinitive</b> ends in <b>-re</b>: <i>laudāre</i>, “to praise”. And <i>laudat</i> is “he / she / it praises”." },
        { mood: "point",
          say: "Romans greet with orders: <i>salvē!</i>, “hello!”, and <i>valē!</i>, “be strong!”, for goodbye." },
        { mood: "think",
          say: "<i>Nōn</i>, “not”, and <i>saepe</i>, “often”, stand before the verb: <i>nōn laudat</i>, “he / she / it does not praise”." },
        { mood: "search",
          say: "An order, an infinitive or a plain verb? Let’s find out!" }
      ],
      recap: {
        kind: "endings",
        items: [
          { ending: "-ā, -ē", k: "verb", number: "imperative sg.", example: "laudā, monē", meaning: "praise! warn! (to one person)", hook: "-te: more than one. -re: “to”." },
          { ending: "-te", k: "verb", number: "imperative pl.", example: "laudāte, monēte", meaning: "praise! warn! (to more than one)", hook: "-te: more than one. -re: “to”." },
          { ending: "-re", k: "verb", number: "infinitive", example: "laudāre, monēre", meaning: "to praise, to warn", hook: "-te: more than one. -re: “to”." }
        ]
      },
      questions: [
        { id: "c1-orders-1", type: "choice", shuffle: true,
          prompt: "Which form is an order to <b>one</b> person: “praise!”?",
          options: forms(["laudā", "laudāte", "laudāre", "laudat"]), answer: "laudā",
          whyNot: {
            "laudāte": "<i>Laudāte</i> adds <b>-te</b> to the stem: an order to more than one person. Here only one person gets it.",
            "laudāre": "<i>Laudāre</i> ends in <b>-re</b>: the infinitive, “to praise”. It names the action and gives no order.",
            "laudat": "<i>Laudat</i> ends in <b>-t</b>: “he / she / it praises”. It tells, it does not order."
          },
          clues: [
            { say: "An order to one person is the bare stem, with nothing added.", eliminates: "laudāte" },
            { say: "<b>-re</b> means “to”: that is the infinitive.", eliminates: "laudāre" }
          ],
          why: "An order to one person is the bare stem, with nothing added: <b>laudā</b>, “praise!”. For more than one, add <b>-te</b>: <i>laudāte</i>." },
        { id: "c1-orders-2", type: "choice", shuffle: true,
          prompt: "Which form means “warn!”, said to <b>more than one</b> person?",
          options: forms(["monēte", "monē", "monētis", "monēre"]), answer: "monēte",
          whyNot: {
            "monē": "<i>Monē</i> is the bare stem: the order to one person. More than one person needs <b>-te</b> added.",
            "monētis": "<i>Monētis</i>, with <b>-tis</b>, tells: “you (pl.) warn”. The order has <b>-te</b>, with no s.",
            "monēre": "<i>Monēre</i> ends in <b>-re</b>: the infinitive, “to warn”. It gives no order."
          },
          clues: [
            { say: "An order to more than one adds <b>-te</b> to the stem.", eliminates: "monē" },
            { say: "<b>-tis</b> tells what you (pl.) do. <b>-te</b> gives the order.", eliminates: "monētis" }
          ],
          why: "To order more than one person, add <b>-te</b> to the stem: <i>monē-</i> and -te make <b>monēte</b>, “warn!”. One person gets the bare stem, <i>monē</i>." },
        { id: "c1-orders-3", type: "sentence", shuffle: true, prompt: WHO_PROMPT,
          words: [ME(true), NON(), P(VT("vocātis", "vocō", "you (pl.)"), ".")],
          translation: "<b>You (pl.) do</b> not <b>call</b> me.",
          options: cells([["pres.2p", "you (pl.) call"], ["pres.2s", "you (sg.) call"], ["pres.3p", "they call"], ["pres.1s", "I call"]]), answer: "pres.2p",
          whyNot: {
            "pres.2s": "“You (sg.) call” would be <i>vocās</i>, with a lone <b>-s</b>. <i>Vocātis</i> has <b>-tis</b>: more than one.",
            "pres.3p": "“They call” would be <i>vocant</i>, with <b>-nt</b>. <i>Vocātis</i> ends in <b>-tis</b>.",
            "pres.1s": "<i>Mē</i> means “me”, not “I”. “I call” would be <i>vocō</i>."
          },
          clues: [
            { say: "<b>-tis</b> is more than one person.", eliminates: "pres.2s" },
            { say: "<i>Mē</i> is “me”, not “I”.", eliminates: "pres.1s" }
          ],
          why: "Read the ending: <b>-tis</b>, “you (pl.)”: <b>vocātis</b>. The order “call!” would be <i>vocāte</i>, with -te. <i>Nōn</i> stands before the verb." },
        { id: "c1-orders-4", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Save</u> me!”, said to one person. Which form fills the gap?",
          words: [VT("Servā", "servō", "order to one"), P(ME(), "!")],
          translation: "<b>Save</b> me!",
          options: forms(["servā", "servāte", "servāre", "servat"]), answer: "servā",
          whyNot: {
            "servāte": "<i>Servāte</i> adds <b>-te</b>: the order to more than one person. Here only one person is asked.",
            "servāre": "<i>Servāre</i> ends in <b>-re</b>: the infinitive, “to save”. It gives no order.",
            "servat": "<i>Servat</i> ends in <b>-t</b>: “he / she / it saves”. It tells, it does not order."
          },
          clues: [
            { say: "One person is asked, so nothing is added to the stem.", eliminates: "servāte" },
            { say: "An infinitive, with <b>-re</b>, does not give an order.", eliminates: "servāre" }
          ],
          why: "One person is asked, so take the bare stem and add nothing: <b>Servā</b> mē! “Save me!” More than one person would get <i>servāte</i>." },
        { id: "c1-orders-5", type: "choice", shuffle: true,
          prompt: "What does <i>nōn cōgitant</i> mean?",
          options: meanings([["pres.3p", "they do not think"], ["pres.3s", "he / she / it does not think"], ["pres.2p", "you (pl.) do not think"], ["pres.1p", "we do not think"]]), answer: "pres.3p",
          whyNot: {
            "pres.3s": "“He / she / it does not think” would be <i>nōn cōgitat</i>, with a lone <b>-t</b>. Here the verb ends in <b>-nt</b>.",
            "pres.2p": "“You (pl.) do not think” would be <i>nōn cōgitātis</i>, with <b>-tis</b>. Here it is <b>-nt</b>.",
            "pres.1p": "“We do not think” would be <i>nōn cōgitāmus</i>, with <b>-mus</b>. Here it is <b>-nt</b>."
          },
          clues: [
            { say: "<i>Nōn</i> means “not”. Now read the verb’s ending: <b>-nt</b>.", eliminates: "pres.3s" },
            { say: "<b>-nt</b> is not <b>-mus</b>.", eliminates: "pres.1p" }
          ],
          why: "<i>Nōn</i> is “not”. Then read the verb’s ending: <b>-nt</b> always means “they”. So <b>nōn cōgitant</b> is “they do not think”." },
        { id: "c1-orders-6", type: "choice", shuffle: true,
          prompt: "Romans said goodbye with “be strong!” Which form says it to <b>more than one</b> person?",
          options: forms(["valēte", "valē", "valētis", "valēre"]), answer: "valēte",
          whyNot: {
            "valē": "<i>Valē</i> is the bare stem: it says “be strong!” to one person. More than one needs <b>-te</b>.",
            "valētis": "<i>Valētis</i> ends in <b>-tis</b>: “you (pl.) are strong”. It tells, it does not order. The order has <b>-te</b>.",
            "valēre": "<i>Valēre</i> ends in <b>-re</b>: the infinitive, “to be strong”. It gives no order."
          },
          clues: [
            { say: "More than one person: add <b>-te</b> to the stem <i>valē-</i>.", eliminates: "valē" },
            { say: "<b>-re</b> means “to”: the infinitive.", eliminates: "valēre" }
          ],
          why: "To order more than one person, add <b>-te</b> to the stem: <i>valē-</i> and -te make <b>valēte</b>, “be strong!”, a goodbye to more than one." },
        { id: "c1-orders-7", type: "sentence", shuffle: true, prompt: WHO_PROMPT,
          words: [NIHIL(true), P(VT("dat", "dō", "he / she / it"), ".")],
          translation: "<b>He / she / it gives</b> nothing.",
          options: cells([["pres.3s", "he / she / it gives"], ["pres.3p", "they give"], ["pres.2s", "you (sg.) give"]]), answer: "pres.3s",
          whyNot: {
            "pres.3p": "“They give” would be <i>dant</i>, with <b>-nt</b>. <i>Dat</i> has no n before its <b>-t</b>.",
            "pres.2s": "“You (sg.) give” would be <i>dās</i>, with <b>-s</b>. <i>Dat</i> ends in <b>-t</b>."
          },
          clues: [
            { say: "Is there an n before the t?", eliminates: "pres.3p" },
            { say: "<i>Dat</i> ends in <b>-t</b>. The order “give!” would be <i>dā</i>." }
          ],
          why: "Read the ending: a lone <b>-t</b> is “he / she / it”: <b>dat</b>, “he / she / it gives”. It is not an order: that would be <i>dā</i>, “give!”." },
        { id: "c1-orders-8", type: "choice", shuffle: true,
          prompt: "Which form means “give!”, said to <b>one</b> person?",
          options: forms(["dā", "date", "dare", "dās"]), answer: "dā",
          whyNot: {
            "date": "<i>Date</i> ends in <b>-te</b>: “give!” to more than one person. Here only one person is told.",
            "dare": "<i>Dare</i> ends in <b>-re</b>: the infinitive, “to give”. It gives no order.",
            "dās": "<i>Dās</i> ends in <b>-s</b>: “you (sg.) give”. It tells, it does not order."
          },
          clues: [
            { say: "An order to one is the bare stem. <b>-te</b> is for more than one.", eliminates: "date" },
            { say: "An order has no <b>-s</b> at the end.", eliminates: "dās" }
          ],
          why: "An order to one person is the stem alone: <b>dā</b>, “give!”. <i>Dō</i> is odd: here its a is long, but <i>date</i> and <i>dare</i> have a short a." },
        { id: "c1-orders-9", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Think</u> often!”, said to more than one person. Which form fills the gap?",
          words: [SAEPE(true), P(VT("cōgitāte", "cōgitō", "order to more than one"), "!")],
          translation: "<b>Think</b> often!",
          options: forms(["cōgitāte", "cōgitātis", "cōgitā", "cōgitāre"]), answer: "cōgitāte",
          whyNot: {
            "cōgitātis": "<i>Cōgitātis</i> ends in <b>-tis</b>: it tells, “you (pl.) think”. The order ends in <b>-te</b>, with no s.",
            "cōgitā": "<i>Cōgitā</i> is the bare stem: the order to one person. Here more than one is told, so add <b>-te</b>.",
            "cōgitāre": "<i>Cōgitāre</i> ends in <b>-re</b>: the infinitive, “to think”. It gives no order."
          },
          clues: [
            { say: "More than one person, so add <b>-te</b> to the stem.", eliminates: "cōgitā" },
            { say: "Here the order ends in <b>-te</b>, with no s.", eliminates: "cōgitātis" }
          ],
          why: "More than one person gets the order, so add <b>-te</b> to the stem: <b>cōgitāte</b>, “think!”. <i>Saepe</i> stands before the verb." },
        { id: "c1-orders-10", type: "choice", shuffle: true,
          prompt: "What does <i>saepe errat</i> mean?",
          options: meanings([["pres.3s", "he / she / it often wanders"], ["pres.3p", "they often wander"], ["pres.1s", "I often wander"]]), answer: "pres.3s",
          whyNot: {
            "pres.3p": "“They often wander” would be <i>saepe errant</i>, with <b>-nt</b>. <i>Errat</i> has a lone <b>-t</b>: one.",
            "pres.1s": "“I often wander” would be <i>saepe errō</i>, with <b>-ō</b>. <i>Errat</i> ends in <b>-t</b>."
          },
          clues: [
            { say: "A lone <b>-t</b> is one person, not “they”.", eliminates: "pres.3p" },
            { say: "<b>-t</b> is not “I”: that is <b>-ō</b>." }
          ],
          why: "<i>Saepe</i> is “often”. Read the verb’s ending: a lone <b>-t</b> is “he / she / it”. So <b>saepe errat</b> is “he / she / it often wanders”." }
      ]
    },
    /* ============================ FILE 4 ============================ */
    {
      id: "c1-three", n: 4, title: "Three Ways to Say It",
      blurb: "vocat: “calls”, “is calling” or “does call”? All three are right.",
      briefing: [
        { mood: "wave",
          say: "Good news, detective. A Latin verb in the present can be said <b>three ways</b> in English." },
        { mood: "point", show: "recap",
          say: "<i>Vocat</i> is “he / she / it calls”, “is calling” or “does call”. Latin needs no word for “is” or “does”." },
        { mood: "think",
          say: "Pick what sounds best. A question likes “does”: <i>Quid vocat?</i> “What does he / she / it call?”" },
        { mood: "point",
          say: "Little words: <i>mē</i>, “me”, <i>quid</i>, “what”, <i>nihil</i>, “nothing”, <i>sī</i>, “if”. But <i>mē</i> never does it." },
        { mood: "proud",
          say: "Find the verb, read its ending, say it in English. Let’s crack this case!" }
      ],
      recap: {
        kind: "endings",
        items: [
          { ending: "-t", k: "verb", number: "singular", example: "vocat", meaning: "he / she / it calls, is calling, does call", hook: "The ending does it all." },
          { ending: "-mus", k: "verb", number: "plural", example: "vocāmus", meaning: "we call, are calling, do call", hook: "The ending does it all." },
          { ending: "-nt", k: "verb", number: "plural", example: "vocant", meaning: "they call, are calling, do call", hook: "The ending does it all." }
        ]
      },
      questions: [
        { id: "c1-three-1", type: "choice", shuffle: true,
          prompt: "<i>Laudant</i> can be said three ways. Which English is right?",
          options: meanings([["pres.3p", "they are praising"], ["pres.3s", "he / she / it is praising"], ["pres.1p", "we are praising"], ["pres.2p", "you (pl.) are praising"]]), answer: "pres.3p",
          whyNot: {
            "pres.3s": "“He / she / it is praising” would be <i>laudat</i>, with <b>-t</b> alone. <i>Laudant</i> has <b>-nt</b>.",
            "pres.1p": "“We are praising” would be <i>laudāmus</i>, with <b>-mus</b>. <i>Laudant</i> ends in <b>-nt</b>.",
            "pres.2p": "“You (pl.) are praising” would be <i>laudātis</i>, with <b>-tis</b>. <i>Laudant</i> ends in <b>-nt</b>."
          },
          clues: [
            { say: "<b>-nt</b> has an n: more than one person.", eliminates: "pres.3s" },
            { say: "“We” would end in <b>-mus</b>.", eliminates: "pres.1p" }
          ],
          why: "Read the ending first: <b>-nt</b> is “they”. Then pick an English: <b>laudant</b> is “they praise”, “they are praising” or “they do praise”." },
        { id: "c1-three-2", type: "sentence", shuffle: true, prompt: SAY_PROMPT,
          words: [QUID(), P(VT("vidēs", "videō", "you (sg.)"), "?")],
          translation: "What <b>do you (sg.) see</b>?",
          options: meanings([["pres.2s", "What do you (sg.) see?"], ["pres.2p", "What do you (pl.) see?"], ["pres.3s", "What does he / she / it see?"], ["pres.1s", "What do I see?"]]), answer: "pres.2s",
          whyNot: {
            "pres.2p": "“You (pl.)” would be <i>vidētis</i>, with <b>-tis</b>. Here a lone <b>-s</b> asks one person.",
            "pres.3s": "“What does he / she / it see?” would be <i>Quid videt?</i>, with <b>-t</b>. <i>Vidēs</i> ends in <b>-s</b>.",
            "pres.1s": "“What do I see?” would be <i>Quid videō?</i>, with <b>-ō</b>. <i>Vidēs</i> ends in <b>-s</b>."
          },
          clues: [
            { say: "A lone <b>-s</b> is one person.", eliminates: "pres.2p" },
            { say: "<b>-s</b> is “you (sg.)”, not “he / she / it”.", eliminates: "pres.3s" }
          ],
          why: "Read the ending: a lone <b>-s</b> is “you (sg.)”: <b>vidēs</b>. A question likes “do” in English: “What do you (sg.) see?”" },
        { id: "c1-three-3", type: "sentence", shuffle: true, prompt: SAY_PROMPT,
          words: [ME(true), NON(), P(VT("vident", "videō", "they"), ".")],
          translation: "<b>They do</b> not <b>see</b> me.",
          options: meanings([["pres.3p", "They do not see me."], ["pres.1s", "I do not see them."], ["pres.3s", "He / she / it does not see me."], ["pres.2p", "You (pl.) do not see me."]]), answer: "pres.3p",
          whyNot: {
            "pres.1s": "<i>Mē</i> is “me”, not “I”. “I do not see” would be <i>nōn videō</i>.",
            "pres.3s": "“He / she / it does not see” would be <i>nōn videt</i>, with <b>-t</b> alone. <i>Vident</i> has <b>-nt</b>.",
            "pres.2p": "“You (pl.)” would be <i>nōn vidētis</i>, with <b>-tis</b>. <i>Vident</i> ends in <b>-nt</b>."
          },
          clues: [
            { say: "<i>Mē</i> means “me”: someone does not see me.", eliminates: "pres.1s" },
            { say: "<b>-nt</b>, with an n: more than one.", eliminates: "pres.3s" }
          ],
          why: "Read the verb’s ending: <b>-nt</b>, “they”. <i>Nōn</i> before it makes “they do not see”, and <i>mē</i> is the one not seen: <b>“They do not see me.”</b>" },
        { id: "c1-three-4", type: "choice", shuffle: true,
          prompt: "<i>Servātis</i> means “you (pl.) save”. Which is another way to say it?",
          options: meanings([["pres.2p", "you (pl.) are saving"], ["pres.2s", "you (sg.) are saving"], ["pres.1p", "we are saving"], ["pres.3p", "they are saving"]]), answer: "pres.2p",
          whyNot: {
            "pres.2s": "“You (sg.)” would be <i>servās</i>, with a lone <b>-s</b>. <i>Servātis</i> has <b>-tis</b>: more than one.",
            "pres.1p": "“We are saving” would be <i>servāmus</i>, with <b>-mus</b>. <i>Servātis</i> is still “you (pl.)”.",
            "pres.3p": "“They are saving” would be <i>servant</i>, with <b>-nt</b>. <i>Servātis</i> is still “you (pl.)”."
          },
          clues: [
            { say: "Same verb, same person: still “you (pl.)”.", eliminates: "pres.1p" },
            { say: "<b>-tis</b> is more than one person.", eliminates: "pres.2s" }
          ],
          why: "Keep the same doer and change only the English: <b>-tis</b> is “you (pl.)”. <i>Servātis</i> is “you (pl.) save”, “<b>are saving</b>” or “do save”." },
        { id: "c1-three-5", type: "sentence", shuffle: true, prompt: SAY_PROMPT,
          words: [ME(true), SAEPE(), P(VT("monētis", "moneō", "you (pl.)"), ".")],
          translation: "<b>You (pl.)</b> often <b>warn</b> me.",
          options: meanings([["pres.2p", "You (pl.) often warn me."], ["pres.2s", "You (sg.) often warn me."], ["pres.3p", "They often warn me."], ["pres.3s", "He / she / it often warns me."]]), answer: "pres.2p",
          whyNot: {
            "pres.2s": "“You (sg.)” would be <i>monēs</i>, with a lone <b>-s</b>. <i>Monētis</i> has <b>-tis</b>: more than one.",
            "pres.3p": "“They” would be <i>monent</i>, with <b>-nt</b>. <i>Monētis</i> ends in <b>-tis</b>, with no n.",
            "pres.3s": "“He / she / it” would be <i>monet</i>, with <b>-t</b>. <i>Monētis</i> ends in <b>-tis</b>."
          },
          clues: [
            { say: "The ending is <b>-tis</b>: no n in it.", eliminates: "pres.3p" },
            { say: "<b>-tis</b> is more than one person.", eliminates: "pres.2s" }
          ],
          why: "Read the verb’s ending: <b>-tis</b> is “you (pl.)”, more than one. <i>Saepe</i> stands before it: <b>“You (pl.) often warn me.”</b>" },
        { id: "c1-three-6", type: "choice", shuffle: true, gap: true,
          prompt: "“What <u>are we thinking</u>?” Which form fills the gap?",
          words: [QUID(), P(VT("cōgitāmus", "cōgitō", "we"), "?")],
          translation: "What <b>are we thinking</b>?",
          options: forms(["cōgitāmus", "cōgitātis", "cōgitant", "cōgitō"]), answer: "cōgitāmus",
          whyNot: {
            "cōgitātis": "<i>Cōgitātis</i> ends in <b>-tis</b>: “you (pl.) are thinking”. The English says “we”: <b>-mus</b>.",
            "cōgitant": "<i>Cōgitant</i> ends in <b>-nt</b>: “they are thinking”. The English says “we”: <b>-mus</b>.",
            "cōgitō": "<i>Cōgitō</i> ends in <b>-ō</b>: “I am thinking”, just one person. “We” is more than one: <b>-mus</b>."
          },
          clues: [
            { say: "“We” ends in <b>-mus</b>.", eliminates: "cōgitant" },
            { say: "“We” is more than one: not <b>-ō</b>.", eliminates: "cōgitō" }
          ],
          why: "Find the doer in the English: “we”, and “we” ends in <b>-mus</b>: <b>cōgitāmus</b>. Latin needs no word for “are”: it is “we think” or “we are thinking”." },
        { id: "c1-three-7", type: "sentence", shuffle: true, prompt: SAY_PROMPT,
          words: [SAEPE(true), NIHIL(), P(VT("dant", "dō", "they"), ".")],
          translation: "<b>They</b> often <b>give</b> nothing.",
          options: meanings([["pres.3p", "They often give nothing."], ["pres.3s", "He / she / it often gives nothing."], ["pres.2p", "You (pl.) often give nothing."], ["pres.1p", "We often give nothing."]]), answer: "pres.3p",
          whyNot: {
            "pres.3s": "“He / she / it gives” would be <i>dat</i>, with <b>-t</b> alone. <i>Dant</i> has an n: more than one.",
            "pres.2p": "“You (pl.) give” would be <i>datis</i>, with <b>-tis</b>. <i>Dant</i> ends in <b>-nt</b>.",
            "pres.1p": "“We give” would be <i>damus</i>, with <b>-mus</b>. <i>Dant</i> ends in <b>-nt</b>."
          },
          clues: [
            { say: "<b>-nt</b>, with an n: more than one.", eliminates: "pres.3s" },
            { say: "<b>-nt</b> is not <b>-mus</b>.", eliminates: "pres.1p" }
          ],
          why: "Read the verb’s ending: <b>-nt</b> is “they”: <i>dant</i>, “they give”. <i>Nihil</i>, “nothing”, is what they give: <b>“They often give nothing.”</b>" },
        { id: "c1-three-8", type: "choice", shuffle: true,
          prompt: "<i>Errās</i>: which English is right?",
          options: meanings([["pres.2s", "you (sg.) are wandering"], ["pres.2p", "you (pl.) are wandering"], ["pres.3s", "he / she / it is wandering"]]), answer: "pres.2s",
          whyNot: {
            "pres.2p": "“You (pl.) are wandering” would be <i>errātis</i>, with <b>-tis</b>. <i>Errās</i> has a lone <b>-s</b>: one.",
            "pres.3s": "“He / she / it is wandering” would be <i>errat</i>, with <b>-t</b>. <i>Errās</i> ends in <b>-s</b>."
          },
          clues: [
            { say: "A lone <b>-s</b> is one person.", eliminates: "pres.2p" },
            { say: "Which person ends in <b>-s</b>?" }
          ],
          why: "Read the ending: a lone <b>-s</b> is “you (sg.)”, one person, and <b>-tis</b> is more than one. <b>Errās</b> is “you (sg.) wander”, “are wandering” or “do wander”." },
        { id: "c1-three-9", type: "sentence", shuffle: true, prompt: SAY_PROMPT,
          words: [QUID(), P(VT("cōnservant", "cōnservō", "they"), "?")],
          translation: "What <b>do they preserve</b>?",
          options: meanings([["pres.3p", "What do they preserve?"], ["pres.3s", "What does he / she / it preserve?"], ["pres.2p", "What do you (pl.) preserve?"], ["pres.1s", "What do I preserve?"]]), answer: "pres.3p",
          whyNot: {
            "pres.3s": "“What does he / she / it preserve?” would be <i>Quid cōnservat?</i> <i>Cōnservant</i> has an n before the t.",
            "pres.2p": "“You (pl.)” would be <i>cōnservātis</i>, with <b>-tis</b>. <i>Cōnservant</i> ends in <b>-nt</b>.",
            "pres.1s": "“I” would be <i>cōnservō</i>, with <b>-ō</b>. <i>Cōnservant</i> ends in <b>-nt</b>: more than one."
          },
          clues: [
            { say: "There is an n before the t.", eliminates: "pres.3s" },
            { say: "<b>-nt</b> is “they”, not “I”.", eliminates: "pres.1s" }
          ],
          why: "Read the ending: <b>-nt</b> is “they”: <i>cōnservant</i>. A question likes “do” in English: <b>“What do they preserve?”</b>" },
        { id: "c1-three-10", type: "sentence", shuffle: true, prompt: SAY_PROMPT,
          words: [SI(), P(v("errō", "errō", "I wander"), ","), ME(), P(VT("vocās", "vocō", "you (sg.)"), ".")],
          translation: "If I wander, <b>you (sg.) call</b> me.",
          options: meanings([["pres.2s", "If I wander, you (sg.) call me."], ["pres.2p", "If I wander, you (pl.) call me."], ["pres.3s", "If I wander, he / she / it calls me."], ["pres.3p", "If I wander, they call me."]]), answer: "pres.2s",
          whyNot: {
            "pres.2p": "“You (pl.)” would be <i>vocātis</i>, with <b>-tis</b>. <i>Vocās</i> has a lone <b>-s</b>: one person.",
            "pres.3s": "“He / she / it calls” would be <i>vocat</i>, with <b>-t</b>. <i>Vocās</i> ends in <b>-s</b>.",
            "pres.3p": "“They call” would be <i>vocant</i>, with <b>-nt</b>. <i>Vocās</i> ends in <b>-s</b>."
          },
          clues: [
            { say: "Read the ending of the highlighted verb: a lone <b>-s</b>.", eliminates: "pres.2p" },
            { say: "<b>-s</b> is “you (sg.)”, the one I talk to.", eliminates: "pres.3p" }
          ],
          why: "Each verb has its own doer. <i>Errō</i> ends in -ō, “I wander”, and <i>vocās</i> in a lone <b>-s</b>, “you (sg.) call”: <b>“If I wander, you (sg.) call me.”</b>" }
      ]
    }
  ];

  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["1"] = {
    chapter: 1,
    grade: 6,
    title: "Verbs: first and second conjugations",
    bookTitle: "Verbs; First and Second Conjugations; Adverbs; Reading and Translating",
    method: [
      { title: "Find the verb", text: "Read its ending: -ō I, -s you (sg.), -t he / she / it, -mus we, -tis you (pl.), -nt they." },
      { title: "An order, or “to”?", text: "The bare stem orders one person (laudā!), -te more than one (laudāte!). -re means “to”: laudāre." },
      { title: "Say it in English", text: "The present has three ways: praises, is praising, does praise. Pick the one that sounds best." }
    ],
    /* the Notebook's word list: every word of the case files with its full dictionary entry */
    wordList: {
      intro: "Every Latin word from the case files of chapter 1, with its full dictionary entry. For a verb: its principal parts, four for most verbs. The second part, the infinitive, tells the family: -āre is the first conjugation, -ēre the second.",
      groups: [
        { title: "Verbs, first conjugation (-āre)", items: [
          { la: "amō, amāre, amāvī, amātum", en: "to love, to like" },
          { la: "cōgitō, cōgitāre, cōgitāvī, cōgitātum", en: "to think, to ponder, to consider, to plan" },
          { la: "cōnservō, cōnservāre, cōnservāvī, cōnservātum", en: "to preserve, to conserve, to maintain" },
          { la: "dō, dare, dedī, datum", en: "to give, to offer (its a is short: <i>dare</i>, <i>damus</i>, <i>datis</i>; long only in <i>dās</i> and <i>dā</i>)" },
          { la: "errō, errāre, errāvī, errātum", en: "to wander; to err, to go astray, to make a mistake, to be mistaken" },
          { la: "laudō, laudāre, laudāvī, laudātum", en: "to praise" },
          { la: "servō, servāre, servāvī, servātum", en: "to preserve, to save, to keep, to guard" },
          { la: "vocō, vocāre, vocāvī, vocātum", en: "to call, to summon" }
        ] },
        { title: "Verbs, second conjugation (-ēre)", items: [
          { la: "dēbeō, dēbēre, dēbuī, dēbitum", en: "to owe; ought, must, should" },
          { la: "moneō, monēre, monuī, monitum", en: "to remind, to advise, to warn" },
          { la: "salveō, salvēre", en: "to be well, to be in good health (<i>salvē</i>, <i>salvēte</i>: hello)" },
          { la: "terreō, terrēre, terruī, territum", en: "to frighten, to terrify" },
          { la: "valeō, valēre, valuī, valitūrum", en: "to be strong, to have power; to be well (<i>valē</i>, <i>valēte</i>: goodbye)" },
          { la: "videō, vidēre, vīdī, vīsum", en: "to see; to observe, to understand" }
        ] },
        { title: "Other words", items: [
          { la: "mē", en: "me, myself" },
          { la: "nihil", note: "n.", en: "nothing" },
          { la: "nōn", en: "not" },
          { la: "quid", en: "what" },
          { la: "saepe", en: "often" },
          { la: "sī", en: "if" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
