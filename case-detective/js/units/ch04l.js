/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 4 (6th grade, Latin IA), add-on "4l".
 *
 * This file is DATA ONLY. It sets window.CD_MORE["4l"] and has no other effect. The game loads it with the
 * files of chapter 4 (chapter 4's entry in js/courses.js names it in more) and adds its file after them: the
 * file comes after the chapter's own files and "Say It in English" ("4t").
 *
 * Strings named say / why / usual and the clue texts may contain the inline tags <b>, <i> and <u> only.
 * Everything else is plain text: the file title and blurb, recap items, the method, the English to translate,
 * the decoy tiles, a word's g, en and f.
 *
 * Shape: the file has the shape of the files of CD_DATA (see the header of js/data.js). Its questions are of
 * type "sentence" with kind "translate" and to "la": an English phrase or sentence (translation) and a tray of
 * Latin word tiles.
 *   words        the right Latin in its usual order, one tile a word; each word has its dictionary meaning g,
 *                its meaning here en and its form f; a describing word or a genitive has of, the index of
 *                its noun in words (for a word after sum, its subject); the job "pred" is chapter 4's own
 *   case         a phrase only: the case its English asks (a phrase is nominative unless the English says
 *                otherwise)
 *   decoys       wrong tiles { t, w, f, k, say }: a real Latin form that a child writes for the word w when
 *                one point goes wrong; f is its form; k is the slip (number, neuter, predicate, gender, whose,
 *                substantive, who-whom, to-whom, rhyme, noun-number, describes), say is what the Inspector says
 *                when it is on the line
 *   order        { k, say }: what the Inspector says when the right words break the order rule (left out where
 *                every order is right); usual: why Romans would put the words as in words
 *
 * CD_MORE["4l"] = {
 *   chapter: 4, grade: 6,
 *   method: [{ title, text }],          // the method of the file below
 *   wordList: { groups: [{ title, items: [{ la, note?, en }] }] },   // only the entries chapter 4's list lacks
 *   files: [
 *     c4-lat  Say It in Latin: read the English as on the class's quizzes and build the Latin from word
 *             tiles; who does it and how many (with the present of sum); a neuter plural in -a; after sum,
 *             the word that says what the subject is stays nominative; "the good" are people, bonī.
 *   ]
 * }
 *
 * Words: chapters 1 to 4 of the vocabulary file only. Every lemma is a headword of that file letter for letter.
 * Forms: the present tense, with the present of sum; the first and second declensions with the neuters.
 * (2.13.2) Sentences c4-lat-12 and c4-lat-13 use words of the chapter that no question used before: officium, bāsium.
 */
(function (root) {
  "use strict";

  var LA_PROMPT = "Say it in Latin. Tap the words in order.";

  /** a word: form, job (case key, "pred", "verb" or null), headword, dictionary meaning, meaning here, form */
  function w(form, job, lemma, g, en, f, extra) {
    var o = { w: form, r: job, lemma: lemma, g: g, en: en, f: f };
    if (extra) { for (var k in extra) { o[k] = extra[k]; } }
    return o;
  }
  /** a question: number, the English, its case (a phrase) or null, words, decoys [[t, w, f, k, say]],
      order [k, say] or null, usual, clues, why */
  function q(n, english, cs, words, decoys, order, usual, clues, why) {
    var o = { id: "c4-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
      translation: english };
    if (cs) { o["case"] = cs; }
    o.words = words;
    o.decoys = decoys.map(function (x) { return { t: x[0], w: x[1], f: x[2], k: x[3], say: x[4] }; });
    if (order) { o.order = { k: order[0], say: order[1] }; }
    if (usual) { o.usual = usual; }
    o.clues = clues;
    o.why = why;
    return o;
  }

  var QUESTIONS = [
    q(1, "the true remedies", "nom", [
      w("remedia", "nom", "remedium", "cure, remedy", "the remedies", "nom. pl."),
      w("vēra", "nom", "vērus", "true, real", "true", "nom. pl.", { of: 0 })],
      [["remediī", 0, "gen. sg.", "neuter", "<i>Remediī</i> is “of the remedy”. <i>Remedium</i> is neuter: more than one is <i>remedia</i>, with <b>-a</b>."],
       ["vērī", 1, "nom. pl.", "gender", "<i>Remedium</i> is neuter, so its describing word is too: <i>vēra</i>, not <i>vērī</i>."],
       ["remedium", 0, "nom. sg.", "noun-number", "<i>Remedium</i> is one remedy. “The remedies” are more than one: <i>remedia</i>."]],
      null,
      "Romans usually put <i>vēra</i> after its noun: <i>remedia vēra</i>.",
      [{ say: "No “of” and no “to”: the phrase is nominative. How does a neuter plural end?", eliminates: "neuter" },
       { say: "<i>Remedium</i> is neuter. Which gender is its describing word?" }],
      "“The remedies” is nominative plural, and <i>remedium</i> is neuter: <i>remedia</i>. Its describing word too: <i>vēra</i>."),

    q(2, "The sailors are greedy.", null, [
      w("Nautae", "nom", "nauta", "sailor", "the sailors", "nom. pl."),
      w("avārī", "pred", "avārus", "greedy", "greedy", "nom. pl.", { of: 0 }),
      w("sunt", "verb", "sum", "be", "(they) are", "3rd pl. pres.", { after: "." })],
      [["avārae", 1, "nom. pl.", "rhyme", "<i>Nautae</i> ends in <b>-ae</b>, but it is masculine. Its describing word takes <b>-ī</b>: <i>avārī</i>."],
       ["avārōs", 1, "acc. pl.", "predicate", "<i>Avārōs</i> has the object’s ending, and <i>sunt</i> takes no object. What the sailors are stays nominative: <i>avārī</i>."],
       ["est", 2, "3rd sg. pres.", "number", "<i>Est</i> is “is”. The sailors are more than one: <i>sunt</i>."]],
      null,
      "Romans often put <i>sunt</i> last, and often before the word that says what the sailors are.",
      [{ say: "“The sailors are”: which form of the verb <i>sum</i> is “they are”?", eliminates: "number" },
       { say: "Is <i>nauta</i> masculine or feminine? The word after “are” follows that." }],
      "“The sailors” are the subject: <i>Nautae</i>, with <i>sunt</i>. Greedy says what they are: nominative, <i>avārī</i>."),

    q(3, "of the bad plan", "gen", [
      w("cōnsiliī", "gen", "cōnsilium", "plan, advice", "of the plan", "gen. sg."),
      w("malī", "gen", "malus", "bad, wicked", "bad", "gen. sg.", { of: 0 })],
      [["cōnsilium", 0, "nom. sg.", "whose", "“Of the plan” is the genitive: <i>cōnsiliī</i>. <i>Cōnsilium</i> is the nominative or the accusative."],
       ["malae", 1, "gen. sg.", "gender", "<i>Cōnsilium</i> is neuter, so its describing word is too: <i>malī</i>, not <i>malae</i>."],
       ["cōnsiliōrum", 0, "gen. pl.", "noun-number", "<i>Cōnsiliōrum</i> is “of the plans”, more than one. One plan: <i>cōnsiliī</i>."]],
      null,
      "Romans usually put <i>malī</i> after its noun: <i>cōnsiliī malī</i>.",
      [{ say: "“Of the plan”: which case says “of”?", eliminates: "whose" },
       { say: "Is <i>cōnsilium</i> masculine, feminine or neuter?" }],
      "“Of” is the genitive: <i>cōnsiliī</i>. <i>Cōnsilium</i> is neuter, and its genitive describing word is <i>malī</i>."),

    q(4, "to the bad farmer", "dat", [
      w("agricolae", "dat", "agricola", "farmer", "to the farmer", "dat. sg."),
      w("malō", "dat", "malus", "bad, wicked", "bad", "dat. sg.", { of: 0 })],
      [["malae", 1, "dat. sg.", "rhyme", "<i>Agricola</i> ends in -a, but it is masculine. Its describing word takes <b>-ō</b>: <i>malō</i>."],
       ["agricolam", 0, "acc. sg.", "to-whom", "“To the farmer” is the dative: <i>agricolae</i>. <i>Agricolam</i> would get the action itself."],
       ["malum", 1, "acc. sg.", "to-whom", "“To” asks the dative for the describing word too: <i>malō</i>. <i>Malum</i> has the object’s ending."]],
      null,
      "Romans usually put <i>malō</i> after its noun: <i>agricolae malō</i>.",
      [{ say: "“To the farmer”: which case says “to”?", eliminates: "to-whom" },
       { say: "<i>Agricola</i> ends in -a. Is it masculine or feminine?" }],
      "“To” is the dative: <i>agricolae</i>. <i>Agricola</i> is masculine, so its describing word is <i>malō</i>."),

    q(5, "The good love the poets.", null, [
      w("Bonī", "nom", "bonus", "good", "the good", "nom. pl."),
      w("poētās", "acc", "poēta", "poet", "the poets", "acc. pl."),
      w("amant", "verb", "amō", "love", "(they) love", "3rd pl. pres.", { after: "." })],
      [["bonae", 0, "nom. pl.", "substantive", "<i>Bonae</i> would be good women only. “The good” are people, men and women together: <i>bonī</i>, masculine plural."],
       ["bona", 0, "nom. pl.", "substantive", "<i>Bona</i> would be “good things”. “The good” are people: <i>bonī</i>."],
       ["amat", 2, "3rd sg. pres.", "number", "<i>Amat</i> is “he / she / it loves”. The good are more than one: <i>amant</i>."]],
      null,
      "Romans usually put the verb last: <i>poētās amant</i>.",
      [{ say: "“The good” are more than one person. Which ending does the verb take?", eliminates: "number" },
       { say: "“The good” means good people. Which gender stands for people?" }],
      "“The good” are people: <i>Bonī</i>, masculine plural, with <i>amant</i>. The poets are loved: <i>poētās</i>."),

    q(6, "The war frightens the farmers.", null, [
      w("Bellum", "nom", "bellum", "war", "the war", "nom. sg."),
      w("agricolās", "acc", "agricola", "farmer", "the farmers", "acc. pl."),
      w("terret", "verb", "terreō", "frighten, terrify", "frightens", "3rd sg. pres.", { after: "." })],
      [["bella", 0, "nom. pl.", "number", "<i>Bella</i> is more than one war. “The war” is one: <i>bellum</i>."],
       ["terrent", 2, "3rd pl. pres.", "number", "<i>Terrent</i> is “they frighten”. One war frightens: <i>terret</i>."],
       ["agricolae", 1, "nom. pl.", "who-whom", "<i>Agricolae</i> has a subject’s ending. The farmers get frightened: they need the object’s ending, <i>agricolās</i>."]],
      null,
      "Romans usually put the verb last: <i>agricolās terret</i>.",
      [{ say: "“The war” is one. Which ending does the verb take?", eliminates: "number" },
       { say: "The farmers get frightened. Which ending says that?" }],
      "“The war” is the subject: <i>Bellum</i>, with <i>terret</i>. The farmers are frightened: <i>agricolās</i>."),

    q(7, "Your gifts are small.", null, [
      w("Dōna", "nom", "dōnum", "gift, present", "gifts", "nom. pl."),
      w("tua", "nom", "tuus", "your", "your", "nom. pl.", { of: 0 }),
      w("parva", "pred", "parvus", "small, little", "small", "nom. pl.", { of: 0 }),
      w("sunt", "verb", "sum", "be", "(they) are", "3rd pl. pres.", { after: "." })],
      [["parvī", 2, "nom. pl.", "gender", "<i>Dōnum</i> is neuter, so the word that describes it is too: <i>parva</i>, not <i>parvī</i>."],
       ["tuī", 1, "nom. pl.", "gender", "<i>Tuī</i>, as a plural, is masculine. <i>Dōna</i> is neuter: “your gifts” is <i>dōna tua</i>."],
       ["est", 3, "3rd sg. pres.", "number", "<i>Est</i> is “is”. The gifts are more than one: <i>sunt</i>."]],
      ["describes", "<i>Tua</i> belongs to <i>Dōna</i>: keep the two side by side."],
      "Romans usually put <i>tua</i> after its noun, and <i>sunt</i> last.",
      [{ say: "“Gifts are”: one thing or more? Which form of the verb <i>sum</i>?", eliminates: "number" },
       { say: "Is <i>dōnum</i> masculine, feminine or neuter?" }],
      "“Your gifts” are the subject: <i>Dōna tua</i>, neuter plural, with <i>sunt</i>. Small says what they are: <i>parva</i>."),

    q(8, "Few people praise the bad poet.", null, [
      w("Paucī", "nom", "paucī", "few", "few people", "nom. pl."),
      w("poētam", "acc", "poēta", "poet", "the poet", "acc. sg."),
      w("malum", "acc", "malus", "bad, wicked", "bad", "acc. sg.", { of: 1 }),
      w("laudant", "verb", "laudō", "praise", "(they) praise", "3rd pl. pres.", { after: "." })],
      [["pauca", 0, "nom. pl.", "substantive", "<i>Pauca</i> would be “few things”. Few people: <i>paucī</i>, masculine plural."],
       ["malam", 2, "acc. sg.", "rhyme", "<i>Poēta</i> ends in -a, but it is masculine. Its describing word takes <b>-um</b>: <i>malum</i>."],
       ["laudat", 3, "3rd sg. pres.", "number", "<i>Laudat</i> is “he / she / it praises”. Few people praise: <i>laudant</i>."]],
      ["describes", "<i>Malum</i> belongs to <i>poētam</i>: keep the two side by side."],
      "Romans usually put <i>malum</i> after its noun, and the verb last.",
      [{ say: "“Few people” are more than one. Which ending does the verb take?", eliminates: "number" },
       { say: "<i>Poēta</i> ends in -a. Is it masculine or feminine?" }],
      "“Few people” are the subject: <i>Paucī</i>, with <i>laudant</i>. <i>Poēta</i> is masculine: <i>poētam malum</i>."),

    q(9, "The farmers are good men.", null, [
      w("Agricolae", "nom", "agricola", "farmer", "the farmers", "nom. pl."),
      w("sunt", "verb", "sum", "be", "(they) are", "3rd pl. pres."),
      w("virī", "pred", "vir", "man", "men", "nom. pl."),
      w("bonī", "pred", "bonus", "good", "good", "nom. pl.", { of: 2, after: "." })],
      [["virōs", 2, "acc. pl.", "predicate", "<i>Virōs</i> has the object’s ending, and <i>sunt</i> takes no object. What the farmers are stays nominative: <i>virī</i>."],
       ["bonae", 3, "nom. pl.", "gender", "<i>Bonae</i> is feminine. <i>Bonī</i> goes with <i>virī</i>, and men are masculine: <i>virī bonī</i>."],
       ["est", 1, "3rd sg. pres.", "number", "<i>Est</i> is “is”. The farmers are more than one: <i>sunt</i>."]],
      ["predicate", "Say who first: <i>Agricolae</i>. Then what they are: <i>virī bonī</i>, side by side."],
      "Romans often put <i>sunt</i> before what the subject is, and often last.",
      [{ say: "“The farmers are”: which form of the verb <i>sum</i> is “they are”?", eliminates: "number" },
       { say: "After “are”, the farmers are men. Which case is that?" }],
      "“The farmers” are the subject: <i>Agricolae</i>, with <i>sunt</i>. What they are stays nominative: <i>virī bonī</i>."),

    q(10, "My son loves the gifts of the sailors.", null, [
      w("Fīlius", "nom", "fīlius", "son", "son", "nom. sg."),
      w("meus", "nom", "meus", "my", "my", "nom. sg.", { of: 0 }),
      w("dōna", "acc", "dōnum", "gift, present", "the gifts", "acc. pl."),
      w("nautārum", "gen", "nauta", "sailor", "of the sailors", "gen. pl.", { of: 2 }),
      w("amat", "verb", "amō", "love", "loves", "3rd sg. pres.", { after: "." })],
      [["nautās", 3, "acc. pl.", "whose", "“Of the sailors” is the genitive: <i>nautārum</i>. <i>Nautās</i> would get the action."],
       ["dōnī", 2, "gen. sg.", "neuter", "<i>Dōnī</i> is “of the gift”. <i>Dōnum</i> is neuter: more than one gift is <i>dōna</i>, with <b>-a</b>."],
       ["amant", 4, "3rd pl. pres.", "number", "<i>Amant</i> is “they love”. One son loves: <i>amat</i>."]],
      ["describes", "<i>Meus</i> stays by <i>Fīlius</i>, and <i>nautārum</i> by <i>dōna</i>."],
      "Romans usually put the owner after the thing owned: <i>dōna nautārum</i>.",
      [{ say: "“My son” is one. Which ending does the verb take?", eliminates: "number" },
       { say: "“Of the sailors”: which case says “of”?" }],
      "“My son” is the subject: <i>Fīlius meus</i>, with <i>amat</i>. Neuter gifts: <i>dōna</i>. Whose? <i>nautārum</i>."),

    q(11, "The plans of my son are not bad.", null, [
      w("Cōnsilia", "nom", "cōnsilium", "plan, advice", "the plans", "nom. pl."),
      w("fīliī", "gen", "fīlius", "son", "of son", "gen. sg.", { of: 0 }),
      w("meī", "gen", "meus", "my", "my", "gen. sg.", { of: 1 }),
      w("nōn", null, "nōn", "not", "not", "adverb"),
      w("sunt", "verb", "sum", "be", "(they) are", "3rd pl. pres."),
      w("mala", "pred", "malus", "bad, wicked", "bad", "nom. pl.", { of: 0, after: "." })],
      [["malī", 5, "gen. sg.", "describes", "<i>Malī</i> would go with <i>fīliī</i>: of my bad son. Bad says what the plans are: <i>mala</i>, neuter plural like <i>Cōnsilia</i>."],
       ["fīlium", 1, "acc. sg.", "whose", "“Of my son” is the genitive: <i>fīliī</i>. <i>Fīlium</i> would get the action."],
       ["est", 4, "3rd sg. pres.", "number", "<i>Est</i> is “is”. The plans are more than one: <i>sunt</i>."],
       ["cōnsiliī", 0, "gen. sg.", "neuter", "<i>Cōnsiliī</i> is “of the plan”. <i>Cōnsilium</i> is neuter: more than one plan is <i>cōnsilia</i>, with <b>-a</b>."]],
      ["not", "<i>Nōn</i> goes right before the word it says “not” to: <i>nōn sunt</i>. And <i>fīliī meī</i> stays by <i>Cōnsilia</i>."],
      "Romans usually put <i>nōn</i> right before <i>sunt</i>; <i>mala</i> can stand before or after them.",
      [{ say: "“The plans are”: one thing or more? Which form of the verb <i>sum</i>?", eliminates: "number" },
       { say: "Bad says what the plans are. Is <i>cōnsilium</i> masculine or neuter?" }],
      "“The plans” are the subject: <i>Cōnsilia</i>, neuter plural, with <i>nōn sunt</i>. Whose? <i>fīliī meī</i>. Bad: <i>mala</i>."),

    q(12, "Duty always calls good teachers.", null, [
      w("Officium", "nom", "officium", "duty, service", "duty", "nom. sg."),
      w("magistrōs", "acc", "magister", "teacher", "teachers", "acc. pl."),
      w("bonōs", "acc", "bonus", "good", "good", "acc. pl.", { of: 1 }),
      w("semper", null, "semper", "always", "always", "adverb"),
      w("vocat", "verb", "vocō", "call", "calls", "3rd sg. pres.", { after: "." })],
      [["vocant", 4, "3rd pl. pres.", "number", "<i>Vocant</i> is “they call”. Duty is one: <i>vocat</i>."],
       ["magistrī", 1, "nom. pl.", "who-whom", "The teachers are called: they need the object’s ending, <i>magistrōs</i>. <i>Magistrī</i> has a subject’s ending."],
       ["bonī", 2, "nom. pl.", "describes", "<i>Bonī</i> has a subject’s ending. The teachers are called: <i>magistrōs bonōs</i>, both <b>-ōs</b>."]],
      ["describes", "<i>Bonōs</i> belongs to <i>magistrōs</i>: keep the two side by side."],
      "Romans usually put <i>bonōs</i> after its noun, <i>semper</i> before the verb, and the verb last.",
      [{ say: "“Duty” is one. Which ending does the verb take?", eliminates: "number" },
       { say: "Duty calls, and the teachers are called. Which two endings say that?" }],
      "Ask who calls: duty. <i>Officium</i> is neuter, so its <b>-um</b> can be the subject. The teachers are called, the object: <b>magistrōs bonōs</b>."),

    q(13, "The woman gives the son many kisses.", null, [
      w("Fēmina", "nom", "fēmina", "woman", "the woman", "nom. sg."),
      w("fīliō", "dat", "fīlius", "son", "the son", "dat. sg."),
      w("multa", "acc", "multus", "much, many", "many", "acc. pl.", { of: 3 }),
      w("bāsia", "acc", "bāsium", "kiss", "kisses", "acc. pl."),
      w("dat", "verb", "dō", "give", "gives", "3rd sg. pres.", { after: "." })],
      [["multam", 2, "acc. sg.", "neuter", "<i>Multam</i> would fit one feminine thing. <i>Bāsia</i> ends in <b>-a</b>, but it is neuter plural, not one thing like <i>fēmina</i>: <i>multa</i>."],
       ["fīlium", 1, "acc. sg.", "to-whom", "The son is the one given to: the dative, <i>fīliō</i>. <i>Fīlium</i> would be given himself."],
       ["dant", 4, "3rd pl. pres.", "number", "<i>Dant</i> is “they give”. The woman is one: <i>dat</i>."]],
      ["describes", "<i>Multa</i> belongs to <i>bāsia</i>: keep the two side by side."],
      "Romans often put <i>multa</i> before its noun, and the verb last.",
      [{ say: "“The woman” is one. Which ending does the verb take?", eliminates: "number" },
       { say: "<i>Bāsium</i> is neuter. How do a neuter plural and its describing word end?" }],
      "Find who gives: <i>Fēmina</i>, with <i>dat</i>. The son is given to: <i>fīliō</i>. A neuter plural object and its describing word end in <b>-a</b>: <b>multa bāsia</b>.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["4l"] = {
    chapter: 4, grade: 6,
    method: [
      { title: "Find the doer", text: "Who does it, and how many? The verb’s ending tells it, and sum has its own forms: est “is”, sunt “are”." },
      { title: "Give each its job", text: "Object, “of”, “to”: each job has its ending. After sum, the word that says what the subject is stays nominative." },
      { title: "Match the endings", text: "A describing word takes its noun’s gender, number and case. A neuter plural subject or object ends in -a: dōna parva." }
    ],
    wordList: {
      groups: [
        { title: "Other nouns", items: [
          { la: "bāsium, bāsiī", note: "n.", en: "kiss" },
          { la: "bellum, bellī", note: "n.", en: "war" },
          { la: "officium, officiī", note: "n.", en: "duty, service" },
          { la: "vir, virī", note: "m.", en: "man, hero" }
        ] },
        { title: "More verbs", items: [
          { la: "vocō, vocāre, vocāvī, vocātum", en: "to call, to summon" }
        ] },
        { title: "More describing words", items: [
          { la: "avārus, avāra, avārum", en: "greedy, avaricious" },
          { la: "paucī, paucae, pauca", en: "few, a few (usually plural; paucī alone: few people)" },
          { la: "vērus, vēra, vērum", en: "true, real, proper" }
        ] }
      ]
    },
    files: [{
      id: "c4-lat", n: 6, title: "Say It in Latin",
      blurb: "Read the English, like your quiz, and build the Latin: neuters and sum.",
      briefing: [
        { mood: "wave", say: "Now the other way round: English, as on your quizzes, and Latin words to build it with. Some of the Latin words are traps." },
        { mood: "point", show: "recap", say: "My method: find who does it, give each word the ending of its job, then check that the words match." },
        { mood: "think", say: "A phrase is nominative unless the English says otherwise: “of” is the genitive, “to” or “for” the dative." },
        { mood: "think", say: "<i>Dōnum</i> is neuter: more than one is <i>dōna</i>, not <i>dōnī</i>. And after <i>est</i> or <i>sunt</i>, what the subject is stays nominative." },
        { mood: "search", say: "Let’s write some Latin. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "Who does it, and how many? With sum: est “is”, sunt “are”." },
        { k: "nom", text: "After sum, what the subject is stays nominative." },
        { k: "acc", text: "A neuter plural ends in -a, as subject or object: dōna." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
