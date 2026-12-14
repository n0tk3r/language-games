/*!
 * Case Detective: more case files of Wheelock's chapter 3 (6th grade, Latin IA), add-on "3b".
 *
 * This file is DATA ONLY. It sets window.CD_MORE["3b"] and has no other effect. The game loads it with the
 * unit of chapter 3 (js/units/ch03.js; see the list of units in js/courses.js) and adds its files to that unit:
 * the files come after the unit's own, and the word list below is joined to the unit's list.
 *
 * Strings named say / why / prompt / translation, and the texts in whyNot, may contain the inline tags <b>,
 * <i> and <u> only. Everything else is plain text: file titles and blurbs, recap items, option labels and
 * subs, a word's g and tag.
 *
 * Shape: the files have the shape of the files of CD_DATA and CD_UNITS["3"] (see the headers of js/data.js
 * and js/units/ch03.js). The add-on adds no job and no chart: its files use the unit's job "app" (not at all
 * here), its chart "d2" and its method.
 *
 * CD_MORE["3b"] = {
 *   chapter: 3, grade: 6,
 *   wordList: { groups: [{ title, items: [{ la, note?, en }] }] },   // only the entries ch03.js lacks
 *   files: [
 *     c3-agree  Matching Partners: a describing word takes the gender, case and number of its noun, even
 *               when the noun is of the first declension and masculine (agricola magnus). A gap to fill.
 *     c3-order  Out of Order: the direct or indirect object first, the subject last. The ending decides.
 *     c3-test   Mock Test: Chapters 2 and 3. The three parts of the class's chapter 2 test with both
 *               declensions: six cases to their jobs, four plural forms of amīcus, and five questions on two
 *               sentences that share the word virī. "marks" holds the points of each question in order, as
 *               the paper scores them: 1 in parts 1 and 2, 2 in part 3, 20 in all.
 *   ]
 * }
 *
 * Words: chapters 1 to 3 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter, and every word-list entry is its full dictionary entry. The ablative is asked only as "by, with,
 * from", after in and dē; a dative goes with dō. Verbs: the present tense and the imperative of the verbs of
 * chapters 1 to 3.
 * A word's tag: "describes X" (a describing word and its noun X), "after in" / "after dē" (an ablative after
 * its preposition).
 * (2.13.1) The alibis (whyNot) and case notes (why) teach the step and the rule, not the answer alone.
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* the meaning of each noun and describing word: shown when a word is tapped, so it never tells the case */
  var LEX = {
    "ager": "field, farm", "agricola": "farmer", "amīcus": "friend", "fēmina": "woman", "fīlia": "daughter",
    "fīlius": "son", "puer": "boy", "vir": "man", "nauta": "sailor", "pecūnia": "money", "poēta": "poet",
    "puella": "girl", "rosa": "rose",
    "avārus": "greedy", "magnus": "great, big", "meus": "my", "multus": "much, many", "paucī": "few, a few",
    "Rōmānus": "Roman"
  };

  function ext(o, extra) { if (extra) { for (var k in extra) { o[k] = extra[k]; } } return o; }
  /** noun or describing word */
  function n(form, role, lemma, extra) { return ext({ w: form, r: role, lemma: lemma, g: LEX[lemma] }, extra); }
  /** verb, with the meaning of this exact form */
  function v(form, lemma, gloss, extra) { return ext({ w: form, r: "verb", lemma: lemma, g: gloss }, extra); }
  /** a word without a case of its own to find ("not") */
  function x(form, lemma, gloss) { return { w: form, r: null, lemma: lemma, g: gloss }; }
  /** mark the highlighted target word */
  function T(word) { word.t = true; return word; }
  /** punctuation printed right after the word */
  function P(word, punct) { word.after = punct; return word; }
  /* the prepositions: the noun after them is in the ablative */
  function IN(capital) { return { w: capital ? "In" : "in", r: null, lemma: "in", g: "in, on" }; }
  function DE(capital) { return { w: capital ? "Dē" : "dē", r: null, lemma: "dē", g: "about; down from" }; }

  /* ---------------------------------------------------------------- options */
  var CASE_NAME = { nom: "Nominative", gen: "Genitive", dat: "Dative", acc: "Accusative", abl: "Ablative", voc: "Vocative" };
  var JOB_NAME = { nom: "Subject", gen: "Possession", dat: "Indirect object", acc: "Direct object", abl: "By, with, from", voc: "Direct address" };
  var ASK = { nom: "Who does it?", gen: "Whose is it?", dat: "Who receives it?", acc: "What gets the action?", abl: "By, with or from what?", voc: "Who is being talked to?" };
  /* the jobs under the names the class uses, the case as the second line */
  function jobs(keys) { return keys.map(function (k) { return { k: k, label: JOB_NAME[k], sub: CASE_NAME[k] }; }); }
  /* the words some class tests use for the ablative's and the vocative's job */
  var PAPER_SUB = { abl: "Some tests: modifies adverbially", voc: "Some tests: direct speech" };
  /* the jobs with the detective question as the second line (the prompt names the case already); the
     ablative and the vocative have the class test's words instead (the test's part 1 copies its matching) */
  function jobsAsked(keys) { return keys.map(function (k) { return { k: k, label: JOB_NAME[k], sub: PAPER_SUB[k] || ASK[k] }; }); }
  function forms(list) { return list.map(function (f) { return { k: f, label: f, latin: true }; }); }
  /* the readings of the look-alike ending -ī */
  function lookI() {
    return [
      { k: "gen", label: "Genitive singular", sub: "Whose is it?" },
      { k: "nom", label: "Nominative plural", sub: "Who does it? (more than one)" },
      { k: "voc", label: "Vocative plural", sub: "Who is being talked to?" },
      { k: "acc", label: "Accusative plural", sub: "What gets the action?" }
    ];
  }
  var JOB_PROMPT = "What job does the highlighted word do?";
  function jobOfCase(word, caseName) { return "<i>" + word + "</i> is <b>" + caseName + "</b> here. What is the " + caseName + "’s job?"; }

  /* the two sentences of the test's part 3; they share the word virī */
  function sentenceA(target) {
    var words = [n("Fēmina", "nom", "fēmina"), n("fīliō", "dat", "fīlius"), n("virī", "gen", "vir"), n("rosās", "acc", "rosa"), P(v("dat", "dō", "gives"), ".")];
    if (target !== undefined) { T(words[target]); }
    return words;
  }
  function sentenceB(target) {
    var words = [n("Virī", "nom", "vir"), n("fēminīs", "dat", "fēmina"), n("rosās", "acc", "rosa"), n("agricolārum", "gen", "agricola"), P(v("dant", "dō", "(they) give"), ".")];
    if (target !== undefined) { T(words[target]); }
    return words;
  }

  /* ------------------------------------------------------------------ files */
  var FILES = [
    /* ============================ FILE 1 ============================ */
    {
      id: "c3-agree", n: 5, title: "Matching Partners",
      blurb: "Every describing word needs its true partner: agricola magnus.",
      briefing: [
        { mood: "wave",
          say: "The Dance-Card Trickster has swapped the names on the dance cards. The wrong partners keep meeting." },
        { mood: "point", show: "chart", chart: "d2",
          say: "Latin has partners too: a <b>describing word</b> and its noun. They always match in <b>gender</b>, <b>case</b> and <b>number</b>. Look for <i>magnus</i> in this chart." },
        { mood: "think",
          say: "Watch out for <i>agricola</i>, <i>nauta</i> and <i>poēta</i>. They end in -a, like <i>puella</i>, but in Rome, farmers, sailors and poets were men. Their partners are <b>masculine</b>: <i>agricola magnus</i>." },
        { mood: "point", show: "recap",
          say: "So partners do not always share an ending. In <i>agricolam magnum</i> both words are accusative, singular and masculine. Different letters, perfect match!" },
        { mood: "search", say: "Let’s give every word its true partner. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "agricola magnus: in Rome, farmers were men, so masculine." },
          { k: "acc", text: "agricolam magnum: the same case and number, not the same ending." },
          { k: "gen", text: "nautārum Rōmānōrum: a masculine partner never ends in -ārum." }
        ]
      },
      questions: [
        { id: "c3-agr-1", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>Roman</u> sailor loves roses.” Which form is “Roman”?",
          words: [n("Nauta", "nom", "nauta"), T(n("Rōmānus", "nom", "Rōmānus", { tag: "describes nauta" })), n("rosās", "acc", "rosa"), P(v("amat", "amō", "loves"), ".")],
          translation: "The <b>Roman</b> sailor loves roses.",
          options: forms(["Rōmānus", "Rōmāna", "Rōmānum", "Rōmānī"]), answer: "Rōmānus",
          whyNot: {
            "Rōmāna": "<i>Rōmāna</i> is feminine. <i>Nauta</i> ends in -a, but in Rome, sailors were men: masculine.",
            "Rōmānum": "<i>Rōmānum</i> is accusative, for a sailor who <b>gets</b> the action. This sailor does the loving: he is nominative.",
            "Rōmānī": "<i>Rōmānī</i> would go with <b>more than one</b> sailor, <i>nautae</i>. <i>Amat</i> ends in -t: one sailor loves."
          },
          clues: [
            { say: "<i>Nauta</i> ends in -a, like <i>puella</i>. But in Rome, sailors were men, so its partner is <b>masculine</b>. Not <b>-a</b>.", eliminates: "Rōmāna" },
            { say: "The verb is <b>amat</b>: just one sailor loves. So his partner is singular, not <b>-ī</b>.", eliminates: "Rōmānī" }
          ],
          why: "Ask what the sailor does: he loves, so he is nominative and singular. Sailors in Rome were men: masculine. A partner copies all three: <b>Rōmānus</b>, <i>nauta Rōmānus</i>." },
        { id: "c3-agr-2", type: "choice", shuffle: true, gap: true,
          prompt: "“The woman praises the <u>great</u> farmer.” Which form is “great”?",
          words: [n("Fēmina", "nom", "fēmina"), n("agricolam", "acc", "agricola"), T(n("magnum", "acc", "magnus", { tag: "describes agricolam" })), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The woman praises the <b>great</b> farmer.",
          options: forms(["magnum", "magnam", "magnus", "magnōs"]), answer: "magnum",
          whyNot: {
            "magnam": "<i>Magnam</i> copies the -am of <i>agricolam</i>, but it is feminine. A partner copies the gender, not the letters: farmers were men.",
            "magnus": "<i>Magnus</i> is nominative, the subject form. But <i>Fēmina</i> does the praising, and the farmer gets the praise.",
            "magnōs": "<i>Magnōs</i> would go with <b>more than one</b> farmer, <i>agricolās</i>. The woman praises one farmer."
          },
          clues: [
            { say: "In Rome, farmers were men: <b>masculine</b>. A masculine partner does not end in <b>-am</b>, even next to <i>agricolam</i>.", eliminates: "magnam" },
            { say: "Who does the praising? <i>Fēmina</i>. The farmer gets the praise, so his partner is not the subject form in <b>-us</b>.", eliminates: "magnus" }
          ],
          why: "Ask who gets the praise: the farmer, so accusative, singular, masculine. A partner copies all three: <b>magnum</b>, <i>agricolam magnum</i>. Same match, other ending!" },
        { id: "c3-agr-3", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>greedy</u> boy loves money.” Which form is “greedy”?",
          words: [n("Puer", "nom", "puer"), T(n("avārus", "nom", "avārus", { tag: "describes puer" })), n("pecūniam", "acc", "pecūnia"), P(v("amat", "amō", "loves"), ".")],
          translation: "The <b>greedy</b> boy loves money.",
          options: forms(["avārus", "avārum", "avārī", "avāra"]), answer: "avārus",
          whyNot: {
            "avārum": "<i>Avārum</i> is accusative: it would go with <i>puerum</i>, a boy who <b>gets</b> the action. This boy does the loving.",
            "avārī": "<i>Avārī</i> would go with <b>more than one</b> boy, <i>puerī</i>, or mean “of the greedy boy”. One boy loves money here.",
            "avāra": "<i>Avāra</i> is feminine. A boy is masculine, so his partner takes a masculine ending."
          },
          clues: [
            { say: "The boy does the loving. For a boy’s partner, <b>-um</b> means he gets the action.", eliminates: "avārum" },
            { say: "A boy is <b>masculine</b>. A masculine partner does not end in <b>-a</b>.", eliminates: "avāra" }
          ],
          why: "Ask what the boy does: he loves, so nominative, singular, masculine. <i>Puer</i> has no -us, but a partner copies gender, case and number, not letters: <b>avārus</b>." },
        { id: "c3-agr-4", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Few</u> men wander in the field.” Which form is “few”?",
          words: [n("Virī", "nom", "vir"), T(n("paucī", "nom", "paucī", { tag: "describes virī" })), IN(), n("agrō", "abl", "ager", { tag: "after in" }), P(v("errant", "errō", "(they) wander"), ".")],
          translation: "<b>Few</b> men wander in the field.",
          options: forms(["paucī", "paucōs", "paucae", "paucōrum"]), answer: "paucī",
          whyNot: {
            "paucōs": "<i>Paucōs</i> is accusative: it would go with <i>virōs</i>, men who <b>get</b> the action. These men do the wandering.",
            "paucae": "<i>Paucae</i> is feminine, for women or girls. Men are masculine, so their partner is masculine too.",
            "paucōrum": "<i>Paucōrum</i> is genitive: “of few …s”. Nobody owns anything here. The men do the wandering, so they are nominative."
          },
          clues: [
            { say: "Men are <b>masculine</b>, so their partner does not end in the feminine <b>-ae</b>.", eliminates: "paucae" },
            { say: "The verb is erra<b>nt</b>: the men do the wandering. <b>-ōs</b> is for the partner of a word that gets the action.", eliminates: "paucōs" }
          ],
          why: "Ask what the men do: they wander, so nominative, plural, masculine. A partner copies all three: <b>paucī</b>, “few”, <i>virī paucī</i>. <i>Paucī</i> is usually plural." },
        { id: "c3-agr-5", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>great</u> poet’s daughter loves roses.” Which form is “great”?",
          words: [n("Fīlia", "nom", "fīlia"), n("poētae", "gen", "poēta"), T(n("magnī", "gen", "magnus", { tag: "describes poētae" })), n("rosās", "acc", "rosa"), P(v("amat", "amō", "loves"), ".")],
          translation: "The <b>great</b> poet’s daughter loves roses.",
          options: forms(["magnī", "magnae", "magnō", "magnum"]), answer: "magnī",
          whyNot: {
            "magnae": "<i>Magnae</i> matches the -ae of <i>poētae</i>, but it is feminine. <i>Poēta</i> is masculine, so its partner is too.",
            "magnō": "<i>Magnō</i> is dative or ablative: for a word that receives, or one after <i>in</i> or <i>dē</i>. <i>Poētae</i> tells whose daughter.",
            "magnum": "<i>Magnum</i> is accusative, for a word that <b>gets</b> the action. What the daughter loves is the roses, <i>rosās</i>."
          },
          clues: [
            { say: "<i>Poēta</i> ends in -a, but it is <b>masculine</b>. So its partner does not end in <b>-ae</b>, even next to <i>poētae</i>.", eliminates: "magnae" },
            { say: "Loving is not giving, and no <i>in</i> or <i>dē</i> comes first. So not <b>-ō</b>.", eliminates: "magnō" }
          ],
          why: "Ask what <i>poētae</i> does: it tells whose daughter, so genitive, singular, masculine. A partner copies all three: <b>magnī</b>, <i>poētae magnī</i>, “of the great poet”." },
        { id: "c3-agr-6", type: "choice", shuffle: true, gap: true,
          prompt: "“The woman praises the <u>Roman</u> sailors’ roses.” Which form is “Roman”?",
          words: [n("Fēmina", "nom", "fēmina"), n("rosās", "acc", "rosa"), n("nautārum", "gen", "nauta"), T(n("Rōmānōrum", "gen", "Rōmānus", { tag: "describes nautārum" })), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The woman praises the <b>Roman</b> sailors’ roses.",
          options: forms(["Rōmānōrum", "Rōmānārum", "Rōmānīs", "Rōmānōs"]), answer: "Rōmānōrum",
          whyNot: {
            "Rōmānārum": "<i>Rōmānārum</i> matches the -ārum of <i>nautārum</i>, but it is feminine. In Rome, sailors were men.",
            "Rōmānīs": "<i>Rōmānīs</i> means “to” or “by, with, from” the Roman …s. Praising is not giving, and no <i>in</i> or <i>dē</i> comes first.",
            "Rōmānōs": "<i>Rōmānōs</i> is accusative, for sailors who <b>get</b> the action. The woman praises the roses. The sailors own them."
          },
          clues: [
            { say: "In Rome, sailors were men: <b>masculine</b>. A masculine partner never ends in <b>-ārum</b>.", eliminates: "Rōmānārum" },
            { say: "The roses, <i>rosās</i>, get the praise. So the sailors’ partner does not end in <b>-ōs</b>.", eliminates: "Rōmānōs" }
          ],
          why: "Ask what <i>nautārum</i> does: it tells whose roses, so genitive, plural, masculine. A partner copies all three: <b>Rōmānōrum</b>. Other endings, same match." },
        { id: "c3-agr-7", type: "choice", shuffle: true, gap: true,
          prompt: "“We do not give the <u>greedy</u> farmer money.” Which form is “greedy”?",
          words: [n("Agricolae", "dat", "agricola"), T(n("avārō", "dat", "avārus", { tag: "describes agricolae" })), n("pecūniam", "acc", "pecūnia"), x("nōn", "nōn", "not"), P(v("damus", "dō", "we give"), ".")],
          translation: "We do not give the <b>greedy</b> farmer money.",
          options: forms(["avārō", "avārae", "avārī", "avārum"]), answer: "avārō",
          whyNot: {
            "avārae": "<i>Avārae</i> matches the -ae of <i>Agricolae</i>, but it is feminine. In Rome, farmers were men.",
            "avārī": "<i>Avārī</i> would mean “of the greedy …” or “the greedy …s” as subject. Here the farmer is one receiver: dative.",
            "avārum": "<i>Avārum</i> is accusative, for a word that <b>gets</b> the action. The thing given (or not!) is the money, <i>pecūniam</i>."
          },
          clues: [
            { say: "A farmer is <b>masculine</b>, so his partner does not end in <b>-ae</b>, even next to <i>Agricolae</i>.", eliminates: "avārae" },
            { say: "The money, <i>pecūniam</i>, is the thing given. So the farmer’s partner does not end in <b>-um</b>.", eliminates: "avārum" }
          ],
          why: "Ask who receives: <i>damus</i> is a giving verb, so <i>Agricolae</i> is the receiver: dative, singular, masculine. A partner copies all three: <b>avārō</b>, <i>agricolae avārō</i>." },
        { id: "c3-agr-8", type: "choice", shuffle: true, gap: true,
          prompt: "“We think about the <u>Roman</u> poet.” Which form is “Roman”?",
          words: [DE(true), n("poētā", "abl", "poēta", { tag: "after dē" }), T(n("Rōmānō", "abl", "Rōmānus", { tag: "describes poētā" })), P(v("cōgitāmus", "cōgitō", "we think"), ".")],
          translation: "We think about the <b>Roman</b> poet.",
          options: forms(["Rōmānō", "Rōmānā", "Rōmānum", "Rōmānīs"]), answer: "Rōmānō",
          whyNot: {
            "Rōmānā": "<i>Rōmānā</i> matches the long -ā of <i>poētā</i>, but it is feminine. <i>Poēta</i> is masculine.",
            "Rōmānum": "<i>Rōmānum</i> is accusative, for a word that <b>gets</b> the action. <i>Poētā</i> follows <i>Dē</i>, “about”: ablative.",
            "Rōmānīs": "<i>Rōmānīs</i> would go with <b>more than one</b> poet, <i>poētīs</i>. We think about one poet."
          },
          clues: [
            { say: "<i>Poēta</i> ends in -a, but it is <b>masculine</b>. So its partner does not end in <b>-ā</b>.", eliminates: "Rōmānā" },
            { say: "<i>Poētā</i> is one poet: singular. So its partner does not end in <b>-īs</b>.", eliminates: "Rōmānīs" }
          ],
          why: "Look at the little word first: <i>dē</i>, “about”, takes the ablative. So <i>poētā</i> is ablative, singular, masculine, and its partner copies all three: <b>Rōmānō</b>." },
        { id: "c3-agr-9", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Many</u> sailors praise the poet.” Which form is “many”?",
          words: [n("Nautae", "nom", "nauta"), T(n("multī", "nom", "multus", { tag: "describes nautae" })), n("poētam", "acc", "poēta"), P(v("laudant", "laudō", "(they) praise"), ".")],
          translation: "<b>Many</b> sailors praise the poet.",
          options: forms(["multī", "multae", "multōs", "multīs"]), answer: "multī",
          whyNot: {
            "multae": "<i>Multae</i> matches the -ae of <i>Nautae</i>, but it is feminine. In Rome, sailors were men.",
            "multōs": "<i>Multōs</i> is accusative, for sailors who <b>get</b> the action. These sailors do the praising.",
            "multīs": "<i>Multīs</i> means “to many” or “by, with, from many”. Nothing is given here. The sailors do the praising."
          },
          clues: [
            { say: "In Rome, sailors were men: <b>masculine</b>. So their partner does not end in <b>-ae</b>, even next to <i>Nautae</i>.", eliminates: "multae" },
            { say: "The verb is lauda<b>nt</b>: the sailors do the praising. <b>-ōs</b> is for the partner of a word that gets the action.", eliminates: "multōs" }
          ],
          why: "Ask what the sailors do: they praise, so nominative, plural, masculine. A partner copies all three: <b>multī</b>, <i>nautae multī</i>. Two endings, one perfect match." },
        { id: "c3-agr-10", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Few</u> girls have roses.” Which form is “few”?",
          words: [n("Puellae", "nom", "puella"), T(n("paucae", "nom", "paucī", { tag: "describes puellae" })), n("rosās", "acc", "rosa"), P(v("habent", "habeō", "(they) have"), ".")],
          translation: "<b>Few</b> girls have roses.",
          options: forms(["paucae", "paucī", "paucās", "paucārum"]), answer: "paucae",
          whyNot: {
            "paucī": "<i>Paucī</i> is masculine, for men or boys. Girls are feminine, so their partner is feminine too.",
            "paucās": "<i>Paucās</i> would go with <i>rosās</i>: “few roses”. But the English says <b>few girls</b>, and the girls do the having.",
            "paucārum": "<i>Paucārum</i> is genitive: “of few …s”. The girls do not tell whose. They are the ones who have roses."
          },
          clues: [
            { say: "Girls are <b>feminine</b>. Here a feminine partner does not end in <b>-ī</b>.", eliminates: "paucī" },
            { say: "The English says <b>few girls</b>, not few roses. The girls do the having, so their partner does not end in <b>-ās</b>.", eliminates: "paucās" }
          ],
          why: "Ask what the girls do: they have roses, so nominative, plural, feminine. A partner copies all three: <b>paucae</b>, <i>puellae paucae</i>. This time even the endings match!" }
      ]
    },

    /* ============================ FILE 2 ============================ */
    {
      id: "c3-order", n: 6, title: "Out of Order",
      blurb: "The dances are out of order, and so are the words. Let the ending decide.",
      briefing: [
        { mood: "oops", say: "More mischief at the ball, detective. The dances on the program are all out of order!" },
        { mood: "think",
          say: "Latin words can come in a surprising order too. The word that gets the action may stand <b>first</b>, and the doer may stand <b>last</b>.",
          lesson: { k: "acc", words: [T(n("Amīcōs", "acc", "amīcus")), v("vocat", "vocō", "calls"), P(n("fēmina", "nom", "fēmina"), ".")], translation: "The woman calls <b>the friends</b>." } },
        { mood: "point", show: "recap",
          say: "So never trust the place. Trust the <b>ending</b>. <i>Amīcōs</i> gets the action wherever it stands, and <i>fēmina</i>, with its plain -a, does the calling." },
        { mood: "search", say: "Find the verb first. Then read every ending before you decide. Let’s put this program back in order!" }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "acc", text: "Direct object: what gets the action? -am, -ās, -um or -ōs, even at the front." },
          { k: "dat", text: "Indirect object: who receives it? -ae, -ō or -īs with a giving verb, even at the front." },
          { k: "nom", text: "Subject: who does it? The verb tells how many, even when the doer stands last." }
        ]
      },
      questions: [
        { id: "c3-ord-1", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [T(n("Agricolam", "acc", "agricola")), n("puer", "nom", "puer"), P(v("videt", "videō", "sees"), ".")],
          translation: "The boy sees <b>the farmer</b>.",
          options: jobs(["acc", "nom", "dat", "gen"]), answer: "acc",
          whyNot: {
            nom: "<i>Agricolam</i> stands first, but the doer is <i>puer</i>: <i>videt</i> has one doer. A farmer who does something would be <i>agricola</i>.",
            dat: "“To the farmer” would be <i>agricolae</i>, and seeing is not giving, so nobody receives.",
            gen: "“Of the farmer” would be <i>agricolae</i>. <i>Agricolam</i> ends in <b>-am</b>: it gets the action."
          },
          clues: [
            { say: "Do not trust the place. Trust the ending: <b>-am</b> is never the subject’s ending, even at the front.", eliminates: "nom" },
            { say: "The verb is <b>videt</b>, “sees”. Seeing is not giving, so nobody receives.", eliminates: "dat" }
          ],
          why: "Read the ending: <b>Agricolam</b> has <b>-am</b>, accusative, the direct object. The doer is <i>puer</i>. The ending decides the job, not the place." },
        { id: "c3-ord-2", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [T(n("Puerīs", "dat", "puer")), n("rosās", "acc", "rosa"), n("agricola", "nom", "agricola"), P(v("dat", "dō", "gives"), ".")],
          translation: "The farmer gives roses <b>to the boys</b>.",
          options: jobs(["dat", "abl", "nom", "acc"]), answer: "dat",
          whyNot: {
            abl: "<b>-īs</b> can be ablative too: same ending. But no <i>in</i>, <i>dē</i> or <i>sine</i> comes before it, and <i>dat</i> needs a receiver.",
            nom: "Boys who do something would be <i>puerī</i>, with <i>dant</i>. The giver is <i>agricola</i>: <i>dat</i> has one doer.",
            acc: "What gets given is the roses, <i>rosās</i>. Boys who get the action would be <i>puerōs</i>."
          },
          clues: [
            { say: "<b>Dat</b> is a giving verb, and no <i>in</i>, <i>dē</i> or <i>sine</i> comes before <i>Puerīs</i>.", eliminates: "abl" },
            { say: "<i>Dat</i> has one giver, <i>agricola</i>, even though he comes late. So the boys do not do the giving.", eliminates: "nom" }
          ],
          why: "Find the verb: <i>dat</i> needs a receiver. <b>Puerīs</b> has <b>-īs</b>: dative plural, the indirect object, though it stands first. The ending decides." },
        { id: "c3-ord-3", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Fīliam", "acc", "fīlia"), n("poētae", "gen", "poēta"), T(n("vir", "nom", "vir")), P(v("laudat", "laudō", "praises"), ".")],
          translation: "<b>The man</b> praises the poet’s daughter.",
          options: jobs(["nom", "acc", "gen", "voc"]), answer: "nom",
          whyNot: {
            acc: "What the man praises is the daughter, <i>Fīliam</i>, with <b>-am</b>. A man who gets the action would be <i>virum</i>.",
            gen: "“Of the man” would be <i>virī</i>. The word that tells whose is <i>poētae</i>: the poet’s daughter.",
            voc: "Nobody is calling the man: there is no <i>Ō</i> and no comma. He is the one who praises."
          },
          clues: [
            { say: "A man who gets the action would be <i>virum</i>, with <b>-um</b>. And <i>Fīliam</i> already has <b>-am</b>.", eliminates: "acc" },
            { say: "“Of the man” would be <i>virī</i>. The word that tells whose is <i>poētae</i>.", eliminates: "gen" }
          ],
          why: "Find the verb: <i>laudat</i> needs one doer. <b>Vir</b> is the subject form: nominative, the subject. It stands last, but the ending decides." },
        { id: "c3-ord-4", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [T(n("Amīcōs", "acc", "amīcus")), n("meōs", "acc", "meus", { tag: "describes amīcōs" }), n("fīlia", "nom", "fīlia"), P(v("vocat", "vocō", "calls"), ".")],
          translation: "The daughter calls <b>my friends</b>.",
          options: jobs(["acc", "nom", "gen", "dat"]), answer: "acc",
          whyNot: {
            nom: "Friends who do something would be <i>amīcī</i>. The doer is <i>fīlia</i>: <i>vocat</i> has one doer.",
            gen: "“Of my friends” would be <i>amīcōrum meōrum</i>, with the long ending. Nothing belongs to anyone here.",
            dat: "“To my friends” would be <i>amīcīs meīs</i>, and calling is not giving, so nobody receives."
          },
          clues: [
            { say: "<b>-ōs</b> is for words that get the action. Friends who do something would be <i>amīcī</i>.", eliminates: "nom" },
            { say: "Calling is not giving, so nobody receives here.", eliminates: "dat" }
          ],
          why: "Read the ending: <b>Amīcōs</b> has <b>-ōs</b>: accusative plural, the direct object. <i>Fīlia</i> does the calling. The ending decides, not the place." },
        { id: "c3-ord-5", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Nautīs", "dat", "nauta"), n("pecūniam", "acc", "pecūnia"), v("dant", "dō", "(they) give"), P(T(n("fēminae", "nom", "fēmina")), ".")],
          translation: "<b>The women</b> give money to the sailors.",
          options: jobs(["nom", "gen", "dat", "voc"]), answer: "nom",
          whyNot: {
            gen: "If <i>fēminae</i> meant “of the woman”, nobody would do the giving. <i>Dant</i> ends in -nt: it needs <b>more than one</b> doer.",
            dat: "The receivers are <i>Nautīs</i>, “to the sailors”, at the front. And <i>dant</i> still needs its doers: the women.",
            voc: "Nobody is calling the women: there is no <i>Ō</i> and no comma. They are the ones who give."
          },
          clues: [
            { say: "The verb is da<b>nt</b>: more than one gives. If <i>fēminae</i> meant “of the woman”, who would give?", eliminates: "gen" },
            { say: "The receivers stand at the front: <i>Nautīs</i>, “to the sailors”. That job is taken.", eliminates: "dat" }
          ],
          why: "Find the verb: <i>dant</i> needs more than one doer. <b>-ae</b> can be “of the woman”, “to the woman” or “the women”: only the last fits, the subject." },
        { id: "c3-ord-6", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Rosās", "acc", "rosa"), n("multās", "acc", "multus", { tag: "describes rosās" }), v("amat", "amō", "loves"), P(T(n("puella", "nom", "puella")), ".")],
          translation: "<b>The girl</b> loves many roses.",
          options: jobs(["nom", "acc", "abl", "voc"]), answer: "nom",
          whyNot: {
            acc: "What the girl loves is the roses, <i>Rosās</i>, with <b>-ās</b>. A girl who gets the action would be <i>puellam</i>.",
            abl: "An ablative would end in a long -ā: <i>puellā</i>. This -a is plain, and no <i>in</i>, <i>dē</i> or <i>sine</i> comes first.",
            voc: "Nobody is calling the girl: there is no <i>Ō</i> and no comma. She is the one who loves."
          },
          clues: [
            { say: "No <i>Ō</i> and no comma, so nobody is being called.", eliminates: "voc" },
            { say: "Look at the last letter: a plain -a with no line on top, and no <i>in</i>, <i>dē</i> or <i>sine</i> in front.", eliminates: "abl" }
          ],
          why: "Find the verb: <i>amat</i> needs one doer. <b>Puella</b>, with its plain -a, is nominative, the subject. It stands after the verb, but the ending decides." },
        { id: "c3-ord-7", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [T(n("Fīliō", "dat", "fīlius")), n("agricolae", "gen", "agricola"), n("pecūniam", "acc", "pecūnia"), n("vir", "nom", "vir"), P(v("dat", "dō", "gives"), ".")],
          translation: "The man gives money <b>to the son</b> of the farmer.",
          options: jobs(["dat", "abl", "acc", "gen"]), answer: "dat",
          whyNot: {
            abl: "<b>-ō</b> can be ablative too: same ending. But no <i>in</i>, <i>dē</i> or <i>sine</i> comes before it, and <i>dat</i> needs a receiver.",
            acc: "What gets given is the money, <i>pecūniam</i>, with <b>-am</b>. A son who gets the action would be <i>fīlium</i>.",
            gen: "“Of the son” would be <i>fīliī</i>. The word that tells whose is <i>agricolae</i>: the farmer’s son."
          },
          clues: [
            { say: "<b>Dat</b> is a giving verb, and no <i>in</i>, <i>dē</i> or <i>sine</i> comes before <i>Fīliō</i>.", eliminates: "abl" },
            { say: "The money, <i>pecūniam</i>, gets given: <b>-am</b>. So the son does not get the action.", eliminates: "acc" }
          ],
          why: "Find the verb: <i>dat</i>, a giving verb, needs a receiver. <b>Fīliō</b> has <b>-ō</b>: dative, the indirect object, though it stands first. <i>Vir</i> gives the money." },
        { id: "c3-ord-8", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [T(n("Puerum", "acc", "puer")), n("avārum", "acc", "avārus", { tag: "describes puerum" }), x("nōn", "nōn", "not"), v("laudant", "laudō", "(they) praise"), P(n("puellae", "nom", "puella"), ".")],
          translation: "The girls do not praise <b>the greedy boy</b>.",
          options: jobs(["acc", "nom", "voc", "gen"]), answer: "acc",
          whyNot: {
            nom: "The doers are <i>puellae</i>: <i>laudant</i> needs more than one. A boy who does something would be <i>puer</i>.",
            voc: "Nobody is calling the boy: there is no comma and no <i>Ō</i>. And a call would say <i>puer</i>, not <i>puerum</i>.",
            gen: "“Of the boy” would be <i>puerī</i>. <i>Puerum</i> ends in <b>-um</b>: it gets the action."
          },
          clues: [
            { say: "For a word like <i>puer</i>, <b>-um</b> is never the subject’s ending, even at the front.", eliminates: "nom" },
            { say: "No comma and no <i>Ō</i>, so nobody is being called.", eliminates: "voc" }
          ],
          why: "Read the ending: <b>Puerum</b> has <b>-um</b>, accusative, the direct object. The doers, <i>puellae</i>, stand last. The ending decides, not the place." },
        { id: "c3-ord-9", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [n("Virōs", "acc", "vir"), n("Rōmānōs", "acc", "Rōmānus", { tag: "describes virōs" }), v("laudat", "laudō", "praises"), P(T(n("poēta", "nom", "poēta")), ".")],
          translation: "<b>The poet</b> praises the Roman men.",
          options: jobs(["nom", "acc", "abl", "voc"]), answer: "nom",
          whyNot: {
            acc: "What the poet praises is the men, <i>Virōs</i>, with <b>-ōs</b>. A poet who gets the action would be <i>poētam</i>.",
            abl: "An ablative would be <i>poētā</i>, with a long -ā. This -a is plain, and no <i>in</i>, <i>dē</i> or <i>sine</i> comes first.",
            voc: "Nobody is calling the poet: there is no <i>Ō</i> and no comma. He is the one who praises."
          },
          clues: [
            { say: "The men, <i>Virōs</i>, end in <b>-ōs</b>: they get the praise. So the poet does not get it.", eliminates: "acc" },
            { say: "Look at the end of <i>poēta</i>: a plain -a, with no line on top. And no <i>in</i>, <i>dē</i> or <i>sine</i> comes first.", eliminates: "abl" }
          ],
          why: "Find the verb: <i>laudat</i> needs one doer. <b>Poēta</b>, with its plain -a, is nominative, the subject. It stands last, but the ending decides." },
        { id: "c3-ord-10", type: "sentence", shuffle: true, prompt: JOB_PROMPT,
          words: [T(n("Fēminīs", "dat", "fēmina")), n("rosās", "acc", "rosa"), n("fīlius", "nom", "fīlius"), n("meus", "nom", "meus", { tag: "describes fīlius" }), P(v("dat", "dō", "gives"), ".")],
          translation: "My son gives roses <b>to the women</b>.",
          options: jobs(["dat", "abl", "gen", "nom"]), answer: "dat",
          whyNot: {
            abl: "<b>-īs</b> can be ablative too. But no <i>in</i>, <i>dē</i> or <i>sine</i> comes before it, and <i>dat</i> needs a receiver.",
            gen: "“Of the women” would be <i>fēminārum</i>, with the long ending. <b>-īs</b> is never genitive.",
            nom: "The giver is <i>fīlius</i>, with <b>-us</b>: <i>dat</i> has one doer. Women who do something would be <i>fēminae</i>."
          },
          clues: [
            { say: "<b>Dat</b> is a giving verb, and no <i>in</i>, <i>dē</i> or <i>sine</i> comes before <i>Fēminīs</i>.", eliminates: "abl" },
            { say: "“Of the women” has the long ending, <b>-ārum</b>. This one is short.", eliminates: "gen" }
          ],
          why: "Find the verb: <i>dat</i>, a giving verb, needs a receiver. <b>Fēminīs</b> has <b>-īs</b>: dative plural, the indirect object. My son, <i>fīlius meus</i>, gives." }
      ]
    },

    /* ============================ FILE 3 ============================ */
    {
      id: "c3-test", n: 7, title: "Mock Test: Chapters 2 and 3",
      /* (2.13) a test paper: the casebook lists it under Tests */
      group: "test",
      blurb: "Three parts, just like a class test, with nouns of both declensions.",
      /* the points of each question in order, as the class's paper scores its three parts */
      marks: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2],
      briefing: [
        { mood: "wave",
          say: "The Dance-Card Trickster writes her cards in Latin. To read them all, we need every ending of chapters 2 and 3." },
        { mood: "point",
          say: "So here is a mock test, just like a class paper. <b>Part 1</b>: match each case to its job. <b>Part 2</b>: the plural forms of <i>amīcus</i>." },
        { mood: "think",
          say: "<b>Part 3</b>: two sentences that share the word <i>virī</i>. Is it “of the man” or “the men”? Each sentence decides." },
        { mood: "point", show: "recap",
          say: "Parts 1 and 2 earn 1 point a question, and Part 3 earns 2. A question earns its points when your first answer is right. The paper has 20 points in all." },
        { mood: "proud", say: "Read each sentence whole before you answer. Good luck, detective!" }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "Subject: who does it?" },
          { k: "gen", text: "Possession: whose is it?" },
          { k: "dat", text: "Indirect object: who receives it?" },
          { k: "acc", text: "Direct object: what gets the action?" },
          { k: "abl", text: "By, with or from what? Some tests say it modifies adverbially." },
          { k: "voc", text: "Direct address: who is being talked to? Some tests say direct speech." }
        ]
      },
      questions: [
        /* part 1: each case to its job (six questions, 1 point each) */
        { id: "c3-test-1", type: "choice", shuffle: true,
          prompt: jobOfCase("Puerī", "nominative"),
          words: [T(n("Puerī", "nom", "puer")), n("agricolam", "acc", "agricola"), P(v("vocant", "vocō", "(they) call"), ".")],
          translation: "<b>The boys</b> call the farmer.",
          options: jobsAsked(["nom", "gen", "acc", "voc"]), answer: "nom",
          whyNot: {
            gen: "Possession tells <b>whose</b>: that is the genitive’s job. The boys own nothing here. They do the calling.",
            acc: "The direct object <b>gets the action</b>: that is the accusative’s job. Here it is the farmer, <i>agricolam</i>.",
            voc: "Direct address is for someone you <b>talk to</b>: the vocative’s job. Nobody talks to the boys here."
          },
          clues: [
            { say: "The farmer, <i>agricolam</i>, gets the action. That is not the nominative’s job.", eliminates: "acc" },
            { say: "Nobody is being talked to: there is no comma and no <i>Ō</i>.", eliminates: "voc" }
          ],
          why: "The nominative’s job is the <b>subject</b>: who does it? Here <b>Puerī</b>, the boys, do the calling." },
        { id: "c3-test-2", type: "choice", shuffle: true,
          prompt: jobOfCase("Nautae", "genitive"),
          words: [n("Fīlia", "nom", "fīlia"), T(n("nautae", "gen", "nauta")), n("rosās", "acc", "rosa"), P(v("amat", "amō", "loves"), ".")],
          translation: "The <b>sailor’s</b> daughter loves roses.",
          options: jobsAsked(["gen", "dat", "nom", "acc"]), answer: "gen",
          whyNot: {
            dat: "The indirect object <b>receives</b>: that is the dative’s job. Loving is not giving, so nobody receives here.",
            nom: "The subject <b>does</b> the action: the nominative’s job. Here the daughter, <i>Fīlia</i>, does the loving.",
            acc: "The direct object <b>gets the action</b>: the accusative’s job. Here the roses, <i>rosās</i>, get the love."
          },
          clues: [
            { say: "The daughter, <i>Fīlia</i>, does the loving. So the subject’s job belongs to another word.", eliminates: "nom" },
            { say: "Loving is not giving, so nobody receives. Ask instead: <b>whose</b> daughter?", eliminates: "dat" }
          ],
          why: "The genitive’s job is <b>possession</b>: whose is it? <b>Nautae</b> tells whose daughter: the sailor’s." },
        { id: "c3-test-3", type: "choice", shuffle: true,
          prompt: jobOfCase("Amīcō", "dative"),
          words: [n("Fēmina", "nom", "fēmina"), T(n("amīcō", "dat", "amīcus")), n("pecūniam", "acc", "pecūnia"), P(v("dat", "dō", "gives"), ".")],
          translation: "The woman gives money <b>to a friend</b>.",
          options: jobsAsked(["dat", "abl", "gen", "acc"]), answer: "dat",
          whyNot: {
            abl: "“By, with, from” is the ablative’s job. A dative <b>receives</b>: here the friend gets the money.",
            gen: "Possession tells <b>whose</b>: the genitive’s job. The friend owns nothing here. He gets the money.",
            acc: "The direct object <b>gets the action</b>: the accusative’s job. Here the money, <i>pecūniam</i>, gets given."
          },
          clues: [
            { say: "The money, <i>pecūniam</i>, is what gets given. That job belongs to the accusative.", eliminates: "acc" },
            { say: "Nothing is done by, with or from the friend. <i>Dat</i> is a giving verb: who gets the money?", eliminates: "abl" }
          ],
          why: "The dative’s job is the <b>indirect object</b>: who receives it? <b>Amīcō</b>, the friend, receives the money." },
        { id: "c3-test-4", type: "choice", shuffle: true,
          prompt: jobOfCase("Rosās", "accusative"),
          words: [n("Virī", "nom", "vir"), n("multī", "nom", "multus", { tag: "describes virī" }), T(n("rosās", "acc", "rosa")), P(v("amant", "amō", "(they) love"), ".")],
          translation: "Many men love <b>roses</b>.",
          options: jobsAsked(["acc", "nom", "dat", "voc"]), answer: "acc",
          whyNot: {
            nom: "The subject <b>does</b> the action: the nominative’s job. Here the men, <i>Virī</i>, do the loving.",
            dat: "The indirect object <b>receives</b>: the dative’s job. Loving is not giving, so nobody receives.",
            voc: "Direct address is for someone you <b>talk to</b>: the vocative’s job. Nobody talks to the roses!"
          },
          clues: [
            { say: "The men, <i>Virī</i>, do the loving. The roses do nothing. They get loved.", eliminates: "nom" },
            { say: "Loving is not giving, so nobody receives here.", eliminates: "dat" }
          ],
          why: "The accusative’s job is the <b>direct object</b>: what gets the action? The love lands on <b>rosās</b>, the roses." },
        { id: "c3-test-5", type: "choice", shuffle: true,
          prompt: jobOfCase("Agrīs", "ablative"),
          words: [n("Puella", "nom", "puella"), IN(), T(n("agrīs", "abl", "ager", { tag: "after in" })), P(v("errat", "errō", "wanders"), ".")],
          translation: "The girl wanders in <b>the fields</b>.",
          options: jobsAsked(["abl", "dat", "gen", "acc"]), answer: "abl",
          whyNot: {
            dat: "The indirect object <b>receives</b>: the dative’s job. Wandering is not giving, so nobody receives.",
            gen: "Possession tells <b>whose</b>: the genitive’s job. Nobody owns anything here.",
            acc: "The direct object <b>gets the action</b>: the accusative’s job. Wandering does not land on anything."
          },
          clues: [
            { say: "Wandering is not giving, so nobody receives.", eliminates: "dat" },
            { say: "Wandering does not land on anything, so there is no direct object. Look at the little word in front: <b>in</b>.", eliminates: "acc" }
          ],
          why: "The ablative’s job is “<b>by, with, from</b>”. Some tests say it “modifies adverbially”: it tells more about the action. After <i>in</i>, <b>agrīs</b> tells where the girl wanders." },
        { id: "c3-test-6", type: "choice", shuffle: true,
          prompt: jobOfCase("Puellae", "vocative"),
          words: [P(v("Valēte", "valeō", "goodbye! (to more than one)"), ","), P(T(n("puellae", "voc", "puella")), "!")],
          translation: "Goodbye, <b>girls</b>!",
          options: jobsAsked(["voc", "nom", "gen", "dat"]), answer: "voc",
          whyNot: {
            nom: "The subject <b>does</b> the action of a verb: the nominative’s job. The girls do nothing here. They are spoken to.",
            gen: "Possession tells <b>whose</b>: the genitive’s job. There is nothing here to own: just a goodbye and the girls.",
            dat: "The indirect object <b>receives</b>: the dative’s job. Nothing is given here. The girls are only spoken to."
          },
          clues: [
            { say: "The girls are not doing anything. They are being spoken to.", eliminates: "nom" },
            { say: "Nothing is given here, so nobody receives. It is just a goodbye.", eliminates: "dat" }
          ],
          why: "The vocative’s job is <b>direct address</b>: who is being talked to? Some tests call it “direct speech”. Here someone says goodbye to <b>puellae</b>, the girls." },

        /* part 2: the plural forms of amīcus (four questions, 1 point each) */
        { id: "c3-test-7", type: "choice", shuffle: true,
          prompt: "Which one is <b>nominative plural</b>?",
          options: forms(["amīcī", "amīcōrum", "amīcīs", "amīcōs"]), answer: "amīcī",
          whyNot: {
            "amīcōrum": "<i>Amīcōrum</i> is genitive plural: “<b>of</b> the friends”. The long ending is never the subject.",
            "amīcīs": "<i>Amīcīs</i> is dative or ablative plural: “to” or “by, with, from the friends”. Friends who do something end in <b>-ī</b>.",
            "amīcōs": "<i>Amīcōs</i> is accusative plural: friends who <b>get</b> the action. Friends who do it end in <b>-ī</b>."
          },
          clues: [
            { say: "The long ending, <b>-ōrum</b>, means “of the …s”. That is the genitive plural.", eliminates: "amīcōrum" },
            { say: "<b>-ōs</b> is for friends who get the action: the accusative plural.", eliminates: "amīcōs" }
          ],
          why: "For words like <i>amīcus</i>, the subject takes <b>-ī</b> in the plural: <b>amīcī</b>, “the friends”. Watch out: <i>amīcī</i> is also genitive singular, “of the friend”." },
        { id: "c3-test-8", type: "choice", shuffle: true,
          prompt: "Which one is <b>genitive plural</b>?",
          options: forms(["amīcōrum", "amīcī", "amīcīs", "amīcōs"]), answer: "amīcōrum",
          whyNot: {
            "amīcī": "<i>Amīcī</i> can be genitive, but singular: “of the friend”. As a plural it is the subject, “the friends”.",
            "amīcīs": "<i>Amīcīs</i> means “to the friends”, or “by, with, from the friends”. It is never genitive.",
            "amīcōs": "<i>Amīcōs</i> is accusative plural: friends who <b>get</b> the action. The genitive plural has the long ending, <b>-ōrum</b>."
          },
          clues: [
            { say: "<b>-ōs</b> is the accusative plural, not the genitive.", eliminates: "amīcōs" },
            { say: "<b>-īs</b> means “to the friends” or “by, with, from the friends”. Look for the longest ending.", eliminates: "amīcīs" }
          ],
          why: "Look for the long ending: here <b>-ōrum</b> means “of the …s”, the genitive plural. So <b>amīcōrum</b>, “of the friends”. Long ending, lots of owners, like <i>puellārum</i>." },
        { id: "c3-test-9", type: "choice", shuffle: true,
          prompt: "Which one is <b>dative plural</b>?",
          options: forms(["amīcīs", "amīcī", "amīcōrum", "amīcōs"]), answer: "amīcīs",
          whyNot: {
            "amīcī": "<i>Amīcī</i> is “the friends” as subject, or “of the friend”. It is never dative.",
            "amīcōrum": "<i>Amīcōrum</i> is genitive plural: “<b>of</b> the friends”, not “to” them.",
            "amīcōs": "<i>Amīcōs</i> is accusative plural: friends who <b>get</b> the action, not friends who receive."
          },
          clues: [
            { say: "The long <b>-ōrum</b> means “of the friends”: genitive.", eliminates: "amīcōrum" },
            { say: "<b>-ī</b> is the plural ending of the subject: “the friends”.", eliminates: "amīcī" }
          ],
          why: "Find the ending for “to the …s”: <b>-īs</b>, the dative plural. So <b>amīcīs</b>, “to the friends”. The ablative plural has the same <b>-īs</b>, as in <i>puellīs</i>." },
        { id: "c3-test-10", type: "choice", shuffle: true,
          prompt: "Which one is <b>accusative plural</b>?",
          options: forms(["amīcōs", "amīcī", "amīcōrum", "amīcīs"]), answer: "amīcōs",
          whyNot: {
            "amīcī": "<i>Amīcī</i> is “the friends” as subject, or “of the friend”. <b>-ī</b> is never accusative.",
            "amīcōrum": "<i>Amīcōrum</i> is genitive plural: “<b>of</b> the friends”. Friends who get the action end in <b>-ōs</b>.",
            "amīcīs": "<i>Amīcīs</i> is dative or ablative plural: “to the friends” or “by, with, from the friends”. It never gets the action."
          },
          clues: [
            { say: "<b>-ōrum</b> is the genitive plural, not the accusative.", eliminates: "amīcōrum" },
            { say: "<b>-ī</b> is never accusative. One friend who gets the action is <i>amīcum</i>.", eliminates: "amīcī" }
          ],
          why: "Take the one who gets the action, <i>amīcum</i>, and make it plural: <b>-um</b> becomes <b>-ōs</b>. So <b>amīcōs</b>, like <i>puellam</i>, <i>puellās</i>." },

        /* part 3: two sentences that share virī (five questions, 2 points each)
           A. Fēmina fīliō virī rosās dat.          B. Virī fēminīs rosās agricolārum dant. */
        { id: "c3-test-11", type: "choice", shuffle: true,
          prompt: "Sentence A: which Latin word is the <b>subject</b>?",
          words: sentenceA(),
          translation: "<b>The woman</b> gives roses to the man’s son.",
          options: forms(["Fēmina", "fīliō", "virī", "rosās"]), answer: "Fēmina",
          whyNot: {
            "fīliō": "<i>Fīliō</i> ends in <b>-ō</b>: dative or ablative. With a giving verb it is the receiver: “to the son”.",
            "virī": "<i>Virī</i> as a subject would be “the men”, and they would need <i>dant</i>. <i>Dat</i> has one giver.",
            "rosās": "<i>Rosās</i> ends in <b>-ās</b>: accusative plural. The roses are what gets given, not the giver."
          },
          clues: [
            { say: "The verb is <b>dat</b>: one giver. “The men” would need <i>dant</i>.", eliminates: "virī" },
            { say: "In these declensions, <b>-ō</b> is never the subject’s ending. With a giving verb it marks the receiver.", eliminates: "fīliō" }
          ],
          why: "Find the verb: <i>dat</i> has one giver. Then read the endings: only <b>Fēmina</b>, with its plain -a, is nominative singular. The woman gives the roses." },
        { id: "c3-test-12", type: "sentence", shuffle: true,
          prompt: "Sentence A: which case is <i>virī</i>?",
          words: sentenceA(2),
          translation: "The woman gives roses to <b>the man’s</b> son.",
          options: lookI(), answer: "gen",
          whyNot: {
            nom: "“The men” as subject would need <i>dant</i>. <i>Dat</i> has one giver, and that is <i>Fēmina</i>.",
            voc: "Nobody is calling the men: there is no <i>Ō</i> and no comma. <i>Virī</i> tells whose son.",
            acc: "<b>-ī</b> is never accusative: men who get the action would be <i>virōs</i>. What gets given is the roses, <i>rosās</i>."
          },
          clues: [
            { say: "The verb is <b>dat</b>: one giver, <i>Fēmina</i>. So <i>virī</i> is not “the men” doing it.", eliminates: "nom" },
            { say: "No <i>Ō</i> and no comma, so nobody is being called.", eliminates: "voc" }
          ],
          why: "Give each word its job: <i>Fēmina</i> gives, <i>rosās</i> are given, <i>fīliō</i> receives. So <b>virī</b> tells whose son: genitive singular, “of the man”." },
        { id: "c3-test-13", type: "sentence", shuffle: true,
          prompt: "Sentence B: which case is <i>virī</i>?",
          words: sentenceB(0),
          translation: "<b>The men</b> give the farmers’ roses to the women.",
          options: lookI(), answer: "nom",
          whyNot: {
            gen: "If <i>Virī</i> meant “of the man”, nobody would do the giving. <i>Dant</i> ends in -nt: it needs <b>more than one</b> doer.",
            voc: "Nobody is calling the men: there is no <i>Ō</i> and no comma. They are the ones who give.",
            acc: "<b>-ī</b> is never accusative: men who get the action would be <i>virōs</i>. What gets given is the roses, <i>rosās</i>."
          },
          clues: [
            { say: "The verb is da<b>nt</b>: more than one gives. If <i>Virī</i> meant “of the man”, who would give?", eliminates: "gen" },
            { say: "No <i>Ō</i> and no comma, so nobody is being called.", eliminates: "voc" }
          ],
          why: "Find the verb: <i>dant</i> needs more than one giver: <b>Virī</b>, nominative plural, “the men”. <b>-ī</b> can be genitive singular too: the verb decides." },
        { id: "c3-test-14", type: "choice", shuffle: true,
          prompt: "Sentence B: to whom do the men give the roses?",
          words: sentenceB(),
          translation: "The men give the farmers’ roses <b>to the women</b>.",
          options: forms(["fēminīs", "agricolārum", "Virī", "rosās"]), answer: "fēminīs",
          whyNot: {
            "agricolārum": "<i>Agricolārum</i> ends in <b>-ārum</b>: “of the farmers”. It tells whose roses, not who gets them.",
            "Virī": "<i>Virī</i> ends in <b>-ī</b>: nominative plural, the men. They do the giving: <i>dant</i> needs them as its subject.",
            "rosās": "<i>Rosās</i> ends in <b>-ās</b>: accusative plural. The roses are what gets given, not who gets them."
          },
          clues: [
            { say: "The roses, <i>rosās</i>, are what gets given, not who gets them.", eliminates: "rosās" },
            { say: "The men, <i>Virī</i>, do the giving: <i>dant</i> needs them.", eliminates: "Virī" }
          ],
          why: "Ask who receives: a giving verb needs a receiver, and the receiver is dative. <b>Fēminīs</b>, with <b>-īs</b>, is dative plural: “to the women”." },
        { id: "c3-test-15", type: "sentence", shuffle: true,
          prompt: "Sentence B: which case is <i>agricolārum</i>?",
          words: sentenceB(3),
          translation: "The men give <b>the farmers’</b> roses to the women.",
          options: [
            { k: "gen", label: "Genitive plural", sub: "Whose is it?" },
            { k: "acc", label: "Accusative plural", sub: "What gets the action?" },
            { k: "dat", label: "Dative plural", sub: "Who receives it? (more than one)" },
            { k: "nom", label: "Nominative plural", sub: "Who does it? (more than one)" }
          ], answer: "gen",
          whyNot: {
            acc: "Farmers who get the action would be <i>agricolās</i>, with <b>-ās</b>. What gets given is the roses, <i>rosās</i>.",
            dat: "“To the farmers” would be <i>agricolīs</i>, with <b>-īs</b>. The ones who receive are the women, <i>fēminīs</i>.",
            nom: "“The farmers” as subject would be <i>agricolae</i>. The givers are the men, <i>Virī</i>."
          },
          clues: [
            { say: "“To the farmers” would be <i>agricolīs</i>, with <b>-īs</b>. This word ends in <b>-ārum</b>.", eliminates: "dat" },
            { say: "<b>-ārum</b> is never the subject’s ending. The givers are the men, <i>Virī</i>.", eliminates: "nom" }
          ],
          why: "Read the ending: <b>-ārum</b> is the long ending, the genitive plural, “of the …s”. So <b>agricolārum</b> tells whose roses: “of the farmers”." }
      ]
    }
  ];

  /* ------------------------------------------------------------------ export */
  (root.CD_MORE = root.CD_MORE || {})["3b"] = {
    chapter: 3,
    grade: 6,
    /* the entries the word list of chapter 3 lacks; the game joins them to that list, group by group */
    wordList: {
      groups: [
        { title: "Nouns (first declension)", items: [
          { la: "puella, puellae", note: "f.", en: "girl" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
