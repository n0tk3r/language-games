/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 27 (8th grade, Latin II), add-on "27l" (2.30).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["27l"] and has no other effect. The game loads it with the
 * files of chapter 27 (chapter 27's entry in js/courses.js names it in more) and adds its file after them: the
 * file comes after the chapter's own files and after "Say It in English".
 *
 * Strings named say / why / usual and the clue texts may contain the inline tags <b>, <i> and <u> only.
 * Everything else is plain text: the file title and blurb, recap items, the method, the English (translation),
 * the tiles, a word's g, en and f.
 *
 * Shape: the file has the shape of the files of CD_DATA (see the header of js/data.js). Its questions are of
 * type "sentence" with kind "translate" and to "la": the child reads the English (translation) and builds the
 * Latin from word tiles.
 *   words        the right Latin, word by word, in the usual order (each word is one tile)
 *   decoys       wrong tiles { t, w, f, k, say, lemma? }: a real form of the word w stands for (or of
 *                lemma), the form f, the slip k (degree, gender, asked, noun-number, whose, who-whom, tense),
 *                say what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in an order the order rule
 *                does not accept (left out where every order is right)
 *   usual        how Romans would usually say it, where more orders are right
 * Each word has its dictionary meaning g (shown on a tap before the answer), its meaning in this sentence en
 * and its form f. A describing word and a genitive have of, the index of their noun in words: the order rule
 * keeps them beside it. A describing word said of the subject through a form of sum (Sapientia melior est)
 * has no of: est may stand between the two.
 *
 * The irregular comparison: melior and optimus have the lemma bonus, maior and maximus magnus, minor and
 * minimus parvus, plūs and plūrimus multus. A wrong tile in another degree of the right word, in its case,
 * number and gender, has the slip degree (bonus or melior for optimus). celerrimus (the adjectives in -er)
 * and simillimus (the six in -lis) are superlatives like the others.
 *
 * plūs, "more", is a neuter noun in the singular with a genitive of the whole (plūs temporis): the thing's
 * own accusative is the slip whose. similis takes the dative of the one who is alike (patrī simillimus); no
 * tile is that one's genitive, which would be right Latin too. quot never changes its form: it has the case
 * and number of its noun and of, the index of that noun.
 *
 * quam "than" (the conjunction) stands right before the second thing, which has the case of the first. With
 * no quam the second thing stands in the ablative (the ablative of comparison): its en begins "than", its
 * own nominative is the slip asked, and no tile quam is offered. quam right before a superlative (the adverb)
 * has of, the index of that superlative: the two stand side by side, quam first.
 *
 * CD_MORE["27l"] = {
 *   chapter: 27, grade: 8,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c27-lat  Say It in Latin: read the English as on the class's quizzes and build the Latin from word
 *              tiles; four phrases (amīcus optimus; fīliō maiōrī; in nāve minimā; equī celerrimī), then nine
 *              sentences: similis with the dative and its superlative (patrī simillimus), quam "than" with
 *              the neuter melius, the ablative of comparison (dīvitiīs), plūs with the genitive (plūs
 *              temporis), the regular dīligentissimum, quot, optimās as "very good", quam with a superlative
 *              (quam plūrimōs); sōl, dēlectātiō, nepōs, maiōrēs, probō.
 *   ]
 * }
 *
 * Words: chapters 1 to 27 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter. Every tile, right or decoy, is a real form of its word.
 */
(function (root) {
  "use strict";

  var LA_PROMPT = "Say it in Latin. Tap the words in order.";
  var QUAM_G = "than; as… as possible";

  /** a word: form, job (case key, "pred", "verb" or null), headword, dictionary meaning, meaning here, form */
  function w(form, job, lemma, g, en, f, extra) {
    var o = { w: form, r: job, lemma: lemma, g: g, en: en, f: f };
    if (extra) { for (var k in extra) { o[k] = extra[k]; } }
    return o;
  }
  /** a question: number, the English, its case (a phrase) or null, words, decoys [[t, w, f, k, say, lemma?]],
      order [k, say] or null, usual, clues, why */
  function q(n, english, cs, words, decoys, order, usual, clues, why) {
    var o = { id: "c27-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
      translation: english };
    if (cs) { o["case"] = cs; }
    o.words = words;
    o.decoys = decoys.map(function (x) {
      var d = { t: x[0], w: x[1], f: x[2], k: x[3], say: x[4] };
      if (x[5]) { d.lemma = x[5]; }
      return d;
    });
    if (order) { o.order = { k: order[0], say: order[1] }; }
    if (usual) { o.usual = usual; }
    o.clues = clues;
    o.why = why;
    return o;
  }

  var QUESTIONS = [
    q(1, "the best friend", "nom", [
      w("amīcus", "nom", "amīcus", "friend", "the friend", "nom. sg."),
      w("optimus", "nom", "bonus", "good, kind", "best", "nom. sg. superlative", { of: 0 })],
      [["optima", 1, "nom. sg. superlative", "gender", "<i>Optima</i> is feminine. <i>Amīcus</i> is masculine: <i>optimus</i>."],
       ["melior", 1, "nom. sg. comparative", "degree", "<i>Melior</i> is “better”. “Best” is the top: <i>optimus</i>."],
       ["bonus", 1, "nom. sg.", "degree", "<i>Bonus</i> is plain “good”. “Best” is its superlative: <i>optimus</i>."]],
      null,
      "Romans usually put the describing word after its noun: <i>amīcus optimus</i>.",
      [{ say: "“The best friend” is in the subject case. <i>Amīcus</i> is masculine: which ending fits?", eliminates: "gender" },
       { say: "“Best” is the top degree of “good”. Which word says it: <i>melior</i> or <i>optimus</i>?" }],
      "<i>Bonus</i>, <i>melior</i>, <i>optimus</i>: good, better, best. <i>Optimus</i> goes like <i>magnus</i> and agrees with <i>amīcus</i>."),

    q(2, "to the older son", "dat", [
      w("fīliō", "dat", "fīlius", "son", "to the son", "dat. sg."),
      w("maiōrī", "dat", "magnus", "large, great", "older", "dat. sg. comparative", { of: 0 })],
      [["maiōre", 1, "abl. sg. comparative", "asked", "<i>Maiōre</i> is the ablative. The dative of a comparative ends in <b>-ī</b>: <i>maiōrī</i>."],
       ["maximō", 1, "dat. sg. superlative", "degree", "<i>Maximō</i> is “oldest” or “greatest”. “Older” weighs two sons: <i>maiōrī</i>."],
       ["fīliīs", 0, "dat. pl.", "noun-number", "<i>Fīliīs</i> is “to the sons”, several. One son: <i>fīliō</i>."]],
      null,
      "Romans usually put the describing word after its noun: <i>fīliō maiōrī</i>.",
      [{ say: "“To the older son”: which case says “to”? A comparative has <b>-ī</b> there.", eliminates: "asked" },
       { say: "“Older” weighs two sons. Which word says it: <i>maiōrī</i> or <i>maximō</i>?" }],
      "<i>Maior</i>, “greater”, says “older” of people. A comparative is no i-stem: dative <i>maiōrī</i>, ablative <i>maiōre</i>."),

    q(3, "in the smallest ship", "abl", [
      w("in", null, "in", "in, on", "in", "preposition"),
      w("nāve", "abl", "nāvis", "ship, boat", "the ship", "abl. sg."),
      w("minimā", "abl", "parvus", "small, little", "smallest", "abl. sg. superlative", { of: 1 })],
      [["nāvem", 1, "acc. sg.", "asked", "<i>In nāvem</i> is “into the ship”. “In the ship” takes the ablative: <i>nāve</i>."],
       ["minōre", 2, "abl. sg. comparative", "degree", "<i>Minōre</i> is “smaller”. “Smallest” is the top: <i>minimā</i>."],
       ["minimō", 2, "abl. sg. superlative", "gender", "<i>Minimō</i> is masculine or neuter. <i>Nāvis</i> is feminine: <i>minimā</i>."]],
      ["preposition", "<i>In</i> stands before its phrase: <i>in nāve minimā</i>."],
      "Romans usually put the describing word after its noun: <i>in nāve minimā</i>.",
      [{ say: "“In the ship” says where. Which case stands after <i>in</i> then?", eliminates: "asked" },
       { say: "“Smallest” is the top degree of <i>parvus</i>, and <i>nāvis</i> is feminine. Which ending?" }],
      "<i>Parvus</i>, <i>minor</i>, <i>minimus</i>: small, smaller, smallest. <i>Minimā</i> is ablative feminine, like <i>nāve</i>."),

    q(4, "the swiftest horses", "nom", [
      w("equī", "nom", "equus", "horse", "the horses", "nom. pl."),
      w("celerrimī", "nom", "celer", "swift, quick, rapid", "swiftest", "nom. pl. superlative", { of: 0 })],
      [["celerēs", 1, "nom. pl.", "degree", "<i>Celerēs</i> is plain “swift”. “Swiftest” puts <b>-rimī</b> on <i>celer</i>: <i>celerrimī</i>."],
       ["celeriōrēs", 1, "nom. pl. comparative", "degree", "<i>Celeriōrēs</i> is “swifter”. “Swiftest” is the top: <i>celerrimī</i>."],
       ["equus", 0, "nom. sg.", "noun-number", "<i>Equus</i> is one horse. “Horses” are several: <i>equī</i>."]],
      null,
      "Romans usually put the describing word after its noun: <i>equī celerrimī</i>.",
      [{ say: "The horses are the subject, and several. Which nominative of <i>equus</i> is plural?", eliminates: "noun-number" },
       { say: "<i>Celer</i> ends in <b>-er</b>. How does such a word make its superlative?" }],
      "An adjective in <b>-er</b> puts <b>-rimus</b> on the whole word: <i>celer</i>, <i>celerrimī</i> here. Its comparative is regular: <i>celerior</i>."),

    q(5, "The son is very similar to his father.", null, [
      w("Fīlius", "nom", "fīlius", "son", "the son", "nom. sg."),
      w("patrī", "dat", "pater", "father", "to his father", "dat. sg."),
      w("simillimus", "nom", "similis", "similar (to), like, resembling", "very similar", "nom. sg. superlative"),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres.", { after: "." })],
      [["patrem", 1, "acc. sg.", "asked", "<i>Patrem</i> is the object form. <i>Similis</i> takes the dative: <i>patrī</i>."],
       ["similior", 2, "nom. sg. comparative", "degree", "<i>Similior</i> is “more similar”. “Very similar” is the top: <i>simillimus</i>."],
       ["simillima", 2, "nom. sg. superlative", "gender", "<i>Simillima</i> is feminine. <i>Fīlius</i> is masculine: <i>simillimus</i>."]],
      null,
      "Romans often say it so: <i>Fīlius patrī simillimus est</i>.",
      [{ say: "Look at the verb “is”: its subject is the son. “Similar to” whom? Which case says “to”?", eliminates: "asked" },
       { say: "<i>Similis</i> is one of the six in <b>-lis</b>. Which ending makes “very similar”?" }],
      "<i>Similis</i> is one of the six in <b>-lis</b>: <i>simillimus</i>, with <b>-limus</b>. The one he is like stands in the dative: <i>patrī</i>."),

    q(6, "This plan is better than that one.", null, [
      w("Hoc", "nom", "hic", "this", "this", "nom. sg.", { of: 1 }),
      w("cōnsilium", "nom", "cōnsilium", "plan", "plan", "nom. sg."),
      w("melius", "nom", "bonus", "good, kind", "better", "nom. sg. comparative"),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres."),
      w("quam", null, "quam", QUAM_G, "than", "conjunction"),
      w("illud", "nom", "ille", "that", "that one", "nom. sg.", { after: "." })],
      [["melior", 2, "nom. sg. comparative", "gender", "<i>Melior</i> is masculine or feminine. <i>Cōnsilium</i> is neuter: <i>melius</i>."],
       ["optimum", 2, "nom. sg. superlative", "degree", "<i>Optimum</i> is “best”. “Better” weighs two plans: <i>melius</i>."],
       ["ille", 5, "nom. sg.", "gender", "<i>Ille</i> is masculine. “That one” is a plan, <i>cōnsilium</i>, neuter: <i>illud</i>."]],
      ["order", "<i>Hoc</i> stays beside <i>cōnsilium</i>. <i>Quam</i> comes after <i>melius</i>, right before <i>illud</i>."],
      "Romans usually say it so: <i>Hoc cōnsilium melius est quam illud</i>.",
      [{ say: "Look at the verb “is”: its subject is “this plan”. <i>Cōnsilium</i> is neuter: which ending fits?", eliminates: "gender" },
       { say: "“Better” weighs two plans. Which degree of <i>bonus</i> is that?" }],
      "<i>Melior</i>, neuter <i>melius</i>: “better”. After <i>quam</i> the second thing has the case of the first: <i>illud</i>, nominative."),

    q(7, "Wisdom is better than riches.", null, [
      w("Sapientia", "nom", "sapientia", "wisdom", "wisdom", "nom. sg."),
      w("melior", "nom", "bonus", "good, kind", "better", "nom. sg. comparative"),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres."),
      w("dīvitiīs", "abl", "dīvitiae", "riches, wealth", "than riches", "abl. pl.", { after: "." })],
      [["dīvitiae", 3, "nom. pl.", "asked", "<i>Dīvitiae</i> is the subject form. With no <i>quam</i>, “than riches” is the ablative: <i>dīvitiīs</i>."],
       ["melius", 1, "nom. sg. comparative", "gender", "<i>Melius</i> is the neuter. <i>Sapientia</i> is feminine: <i>melior</i>."],
       ["optima", 1, "nom. sg. superlative", "degree", "<i>Optima</i> is “best”. “Better than” weighs two: <i>melior</i>."]],
      null,
      "Romans often say it so: <i>Sapientia melior est dīvitiīs</i>.",
      [{ say: "Look at the verb “is”, then at “than riches”: no <i>quam</i> here. Which case says “than”?", eliminates: "asked" },
       { say: "<i>Sapientia</i> is feminine. Which comparative ending is not neuter: <b>-ior</b> or <b>-ius</b>?" }],
      "With no <i>quam</i>, the second thing stands in the ablative: <i>dīvitiīs</i>, “than riches”. <i>Melior</i> agrees with <i>sapientia</i>."),

    q(8, "We have more time.", null, [
      w("Plūs", "acc", "multus", "much, many", "more", "acc. sg. comparative"),
      w("temporis", "gen", "tempus", "time", "time", "gen. sg.", { of: 0 }),
      w("habēmus", "verb", "habeō", "have, hold", "we have", "1st pl. pres.", { after: "." })],
      [["tempus", 1, "acc. sg.", "whose", "After <i>plūs</i> Latin says “more of time”: the genitive <i>temporis</i>, not <i>tempus</i>."],
       ["plūrimum", 0, "acc. sg. superlative", "degree", "<i>Plūrimum</i> is “most” or “very much”. “More” is the comparative: <i>plūs</i>."],
       ["habēbāmus", 2, "1st pl. impf.", "tense", "<i>Habēbāmus</i> is “we had”. “We have” is now: <i>habēmus</i>."]],
      ["describes", "<i>Temporis</i> belongs to <i>plūs</i>: keep the two side by side."],
      "Romans usually put the verb last: <i>Plūs temporis habēmus</i>.",
      [{ say: "Look at the verb “we have”: now, or in the past?", eliminates: "tense" },
       { say: "<i>Plūs</i> is a noun, “more”. In which case stands the thing there is more of?" }],
      "<i>Plūs</i> takes a genitive of the whole: <i>plūs temporis</i>, “more time”, as <i>satis temporis</i> is “enough time”."),

    q(9, "The king approves the most diligent student.", null, [
      w("Rēx", "nom", "rēx", "king", "the king", "nom. sg."),
      w("discipulum", "acc", "discipulus", "learner, pupil, student", "the student", "acc. sg."),
      w("dīligentissimum", "acc", "dīligēns", "diligent, careful", "most diligent", "acc. sg. superlative", { of: 1 }),
      w("probat", "verb", "probō", "approve, recommend; test", "approves", "3rd sg. pres.", { after: "." })],
      [["dīligentiōrem", 2, "acc. sg. comparative", "degree", "<i>Dīligentiōrem</i> is “more diligent”. “Most diligent” has <b>-issim-</b>: <i>dīligentissimum</i>."],
       ["discipulus", 1, "nom. sg.", "who-whom", "<i>Discipulus</i> is the subject form. The student is the one approved: accusative <i>discipulum</i>."],
       ["probāvit", 3, "3rd sg. perf.", "tense", "<i>Probāvit</i> is “approved”, done. “Approves” is now: <i>probat</i>."]],
      ["describes", "<i>Dīligentissimum</i> stays beside <i>discipulum</i>."],
      "Romans usually put the verb last: <i>Rēx discipulum dīligentissimum probat</i>.",
      [{ say: "Look at the verb “approves”: now, or done?", eliminates: "tense" },
       { say: "“Most diligent” is the top degree. The base is <i>dīligent-</i>: which sign follows it?" }],
      "<i>Dīligēns</i>, base <i>dīligent-</i>, is regular: <i>dīligentior</i>, <i>dīligentissimus</i>. It agrees with <i>discipulum</i>."),

    q(10, "How many grandsons does the king have?", null, [
      w("Quot", "acc", "quot", "how many, as many as", "how many", "acc. pl.", { of: 1 }),
      w("nepōtēs", "acc", "nepōs", "grandson, descendant", "grandsons", "acc. pl."),
      w("rēx", "nom", "rēx", "king", "the king", "nom. sg."),
      w("habet", "verb", "habeō", "have, hold", "does have", "3rd sg. pres.", { after: "?" })],
      [["nepōtem", 1, "acc. sg.", "noun-number", "<i>Nepōtem</i> is one grandson. “How many” asks about several: <i>nepōtēs</i>."],
       ["rēgem", 2, "acc. sg.", "who-whom", "<i>Rēgem</i> is the object form. The king has them: he is the subject, <i>rēx</i>."],
       ["habēbat", 3, "3rd sg. impf.", "tense", "<i>Habēbat</i> is “had”. “Does have” is now: <i>habet</i>."]],
      ["describes", "<i>Quot</i> stays beside <i>nepōtēs</i>."],
      "Romans put the question word first and usually the verb last: <i>Quot nepōtēs rēx habet?</i>",
      [{ say: "Look at the verb “does have”: now, or in the past?", eliminates: "tense" },
       { say: "Who has the grandsons? That one is the subject." }],
      "<i>Quot</i>, “how many”, never changes its form: here it goes with the object <i>nepōtēs</i>. <i>Nepōs</i>, <i>nepōtis</i>: grandson."),

    q(11, "The sun gives delight to the farmers.", null, [
      w("Sōl", "nom", "sōl", "sun", "the sun", "nom. sg."),
      w("agricolīs", "dat", "agricola", "farmer", "to the farmers", "dat. pl."),
      w("dēlectātiōnem", "acc", "dēlectātiō", "delight, pleasure, enjoyment", "delight", "acc. sg."),
      w("dat", "verb", "dō", "give, offer", "gives", "3rd sg. pres.", { after: "." })],
      [["dēlectātiō", 2, "nom. sg.", "who-whom", "<i>Dēlectātiō</i> is the subject form. The delight is given, the object: <i>dēlectātiōnem</i>."],
       ["agricolae", 1, "dat. sg.", "noun-number", "<i>Agricolae</i> is “to the farmer”, one. Several farmers: <i>agricolīs</i>."],
       ["dedit", 3, "3rd sg. perf.", "tense", "<i>Dedit</i> is “gave”, done. “Gives” is now: <i>dat</i>."]],
      null,
      "Romans usually put the verb last: <i>Sōl agricolīs dēlectātiōnem dat</i>.",
      [{ say: "Look at the verb “gives”: now, or done?", eliminates: "tense" },
       { say: "What is given? That word is the object: which ending does it take?" }],
      "<i>Dēlectātiō</i>, <i>dēlectātiōnis</i>: “delight”, feminine like the other nouns in <b>-tiō</b>. The object is <i>dēlectātiōnem</i>."),

    q(12, "Our ancestors used to have very good fields.", null, [
      w("Maiōrēs", "nom", "maiōrēs", "ancestors", "ancestors", "nom. pl."),
      w("nostrī", "nom", "noster", "our, ours", "our", "nom. pl.", { of: 0 }),
      w("agrōs", "acc", "ager", "field, farm", "fields", "acc. pl."),
      w("optimōs", "acc", "bonus", "good, kind", "very good", "acc. pl. superlative", { of: 2 }),
      w("habēbant", "verb", "habeō", "have, hold", "(they) used to have", "3rd pl. impf.", { after: "." })],
      [["meliōrēs", 3, "acc. pl. comparative", "degree", "<i>Meliōrēs</i> is “better”. “Very good” is the top: <i>optimōs</i>."],
       ["optimās", 3, "acc. pl. superlative", "gender", "<i>Optimās</i> is feminine. <i>Agrōs</i> is masculine: <i>optimōs</i>."],
       ["habent", 4, "3rd pl. pres.", "tense", "<i>Habent</i> is “have”, now. “Used to have” went on in the past: <i>habēbant</i>."]],
      ["describes", "<i>Nostrī</i> stays beside <i>maiōrēs</i>, and <i>optimōs</i> beside <i>agrōs</i>."],
      "Romans usually put the verb last: <i>Maiōrēs nostrī agrōs optimōs habēbant</i>.",
      [{ say: "Look at the verb “used to have”: now, or in the past?", eliminates: "tense" },
       { say: "“Very good” is the top degree of <i>bonus</i>, and <i>agrōs</i> is masculine. Which ending?" }],
      "“Very” is one way to say the superlative: <i>optimus</i>, from <i>bonus</i>. Masculine plural like <i>agrōs</i>: <i>optimōs</i>."),

    q(13, "The girl desires as many books as possible.", null, [
      w("Puella", "nom", "puella", "girl", "the girl", "nom. sg."),
      w("quam", null, "quam", QUAM_G, "as … as possible", "adverb", { of: 2 }),
      w("plūrimōs", "acc", "multus", "much, many", "as many as possible", "acc. pl. superlative", { of: 3 }),
      w("librōs", "acc", "liber", "book", "books", "acc. pl."),
      w("cupit", "verb", "cupiō", "desire, wish, long for", "desires", "3rd sg. pres.", { after: "." })],
      [["plūrēs", 2, "acc. pl. comparative", "degree", "<i>Plūrēs</i> is “more”. “As many as possible” is <i>quam</i> with the superlative: <i>plūrimōs</i>."],
       ["multōs", 2, "acc. pl.", "degree", "<i>Multōs</i> is plain “many”. “As many as possible” is <i>quam</i> with the superlative."],
       ["cupīvit", 4, "3rd sg. perf.", "tense", "<i>Cupīvit</i> is “desired”, done. “Desires” is now: <i>cupit</i>."]],
      ["order", "<i>Quam</i> stands right before its superlative, beside <i>librōs</i>: <i>quam plūrimōs librōs</i>."],
      "Romans usually put the verb last: <i>Puella quam plūrimōs librōs cupit</i>.",
      [{ say: "Look at the verb “desires”: now, or done?", eliminates: "tense" },
       { say: "“As … as possible” is <i>quam</i> with one degree of <i>multus</i>. Which one?" }],
      "<i>Multus</i>, <i>plūs</i>, <i>plūrimus</i>: much, more, most. <i>Quam plūrimōs</i>: “as many as possible”, agreeing with <i>librōs</i>.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["27l"] = {
    chapter: 27, grade: 8,
    method: [
      { title: "Find the verb", text: "The verb with a person first: who does it, and when." },
      { title: "Set the degree", text: "Plain, “more” or “most”: bonus, melior, optimus. -limus for six in -lis, -rimus for those in -er." },
      { title: "Mind the case", text: "plūs takes a genitive, similis a dative. “Than”: quam and the same case, or the ablative alone." }
    ],
    files: [{
      id: "c27-lat", n: 13, title: "Say It in Latin",
      blurb: "Read the English, build the Latin: better, best, and “more time”.",
      briefing: [
        { mood: "wave", say: "Now the other way: a sentence in English, and Latin words to build it with. Some are traps." },
        { mood: "point", show: "recap", say: "My method: the verb first. Then the degree: plain, “more” or “most”? Some words change their stem: <i>bonus</i>, <i>melior</i>, <i>optimus</i>." },
        { mood: "think", say: "“Easiest” is <i>facillimus</i>, “swiftest” <i>celerrimus</i>: <b>-limus</b> for six in <b>-lis</b>, <b>-rimus</b> for those in <b>-er</b>." },
        { mood: "think", say: "“More time”: <i>plūs temporis</i>, with the genitive. “Similar to his father”: <i>patrī similis</i>, with the dative." },
        { mood: "search", say: "Let’s build some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "nom", text: "better: melior, neuter melius. Best: optimus." },
        { k: "gen", text: "more time: plūs temporis." },
        { k: "dat", text: "similar to his father: patrī similis." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
