/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 26 (8th grade, Latin II), add-on "26l" (2.29).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["26l"] and has no other effect. The game loads it with the
 * files of chapter 26 (chapter 26's entry in js/courses.js names it in more) and adds its file after them: the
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
 *                lemma), the form f, the slip k (degree, asked, gender, noun-number, whose, tense,
 *                preposition, meaning, lookalike), say what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in an order the order rule
 *                does not accept (left out where every order is right)
 *   usual        how Romans would usually say it, where more orders are right
 * Each word has its dictionary meaning g (shown on a tap before the answer), its meaning in this sentence en
 * and its form f. A describing word and a genitive have of, the index of their noun in words: the order rule
 * keeps them beside it. A describing word said of the subject through a form of sum (Nihil est dulcius) has
 * no of: est may stand between the two.
 *
 * The comparison of adjectives: a comparative has the form "nom. sg. comparative" and a superlative "nom.
 * sg. superlative". A wrong tile in another degree of the right word, in its case, number and gender, has the
 * slip degree (fortis or fortissimus for fortior).
 *
 * quam "than" (the conjunction) stands right before the second thing, which has the case of the first: the
 * order rule holds it there, since both things are tiles of one case. No tile is the second thing's ablative
 * (without quam that would be right Latin). With no quam the second thing stands in the ablative (the
 * ablative of comparison): its en begins "than", its own nominative is the slip asked, and no tile quam is
 * offered. quam right before a superlative (the adverb) has of, the index of that superlative: the two stand
 * side by side, quam first.
 *
 * CD_MORE["26l"] = {
 *   chapter: 26, grade: 8,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c26-lat  Say It in Latin: read the English as on the class's quizzes and build the Latin from word
 *              tiles; four phrases (mīles fortior; mīlitum fortissimōrum; prae līmine; rēgis cuiusdam), then
 *              nine sentences: the superlative as "very" (brevissimae), the comparative with nothing compared
 *              (brevior "too short"), quam "than" with the case of the first thing (quam urbs, quam hoc), the
 *              neuter comparative in -ius (dulcius, clārius), the ablative of comparison (somnō, rēge), quam
 *              with a superlative (quam fidēlissimōs), quīdam agreeing with its noun (quaedam), and a plain
 *              positive beside its degrees (trīstis); līmen, lēx, nox, somnus, forum, mēnsa, prae, invītō.
 *   ]
 * }
 *
 * Words: chapters 1 to 26 of the vocabulary file only. Every lemma is a headword of that file letter for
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
    var o = { id: "c26-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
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
    q(1, "a braver soldier", "nom", [
      w("mīles", "nom", "mīles", "soldier", "a soldier", "nom. sg."),
      w("fortior", "nom", "fortis", "strong, brave", "braver", "nom. sg. comparative", { of: 0 })],
      [["fortius", 1, "nom. sg. comparative", "gender", "<i>Fortius</i> is the neuter. <i>Mīles</i> is masculine: <i>fortior</i>."],
       ["fortis", 1, "nom. sg.", "degree", "<i>Fortis</i> is plain “brave”. “Braver” has <b>-ior</b>: <i>fortior</i>."],
       ["fortissimus", 1, "nom. sg. superlative", "degree", "<i>Fortissimus</i> is “bravest”, the top. “Braver” weighs two: <i>fortior</i>."]],
      null,
      "Romans usually put the describing word after its noun: <i>mīles fortior</i>.",
      [{ say: "“A braver soldier” is in the subject case. <i>Mīles</i> is masculine: which ending fits?", eliminates: "gender" },
       { say: "“Braver” weighs two soldiers. Which sign says so: none, <b>-ior</b> or <b>-issimus</b>?" }],
      "The comparative puts <b>-ior</b> on the base <i>fort-</i>: <i>fortior</i>, masculine and feminine alike. The neuter is <i>fortius</i>."),

    q(2, "of the bravest soldiers", "gen", [
      w("mīlitum", "gen", "mīles", "soldier", "of the soldiers", "gen. pl."),
      w("fortissimōrum", "gen", "fortis", "strong, brave", "bravest", "gen. pl. superlative", { of: 0 })],
      [["mīlitēs", 0, "nom. pl.", "asked", "<i>Mīlitēs</i> is the subject form. “Of the soldiers” is the genitive: <i>mīlitum</i>."],
       ["fortiōrum", 1, "gen. pl. comparative", "degree", "<i>Fortiōrum</i> is “of the braver”. “Bravest” has <b>-issim-</b>: <i>fortissimōrum</i>."],
       ["mīlitis", 0, "gen. sg.", "noun-number", "<i>Mīlitis</i> is “of the soldier”, one. Several: <i>mīlitum</i>."]],
      null,
      "Romans usually put the describing word after its noun: <i>mīlitum fortissimōrum</i>.",
      [{ say: "“Of the bravest soldiers”: which case says “of”?", eliminates: "asked" },
       { say: "“Bravest” is the top degree. Which sign says so: <b>-iōr-</b> or <b>-issim-</b>?" }],
      "Both are genitive plural: <i>mīlitum</i> of the third declension, <i>fortissimōrum</i> like <i>magnōrum</i>. A superlative goes like <i>magnus</i>."),

    q(3, "in front of the threshold", "abl", [
      w("prae", null, "prae", "in front of, before", "in front of", "preposition"),
      w("līmine", "abl", "līmen", "threshold", "the threshold", "abl. sg.")],
      [["līmen", 1, "acc. sg.", "asked", "<i>Līmen</i> is the subject or object form. <i>Prae</i> takes the ablative: <i>līmine</i>."],
       ["līminibus", 1, "abl. pl.", "noun-number", "<i>Līminibus</i> is several thresholds. One: <i>līmine</i>."],
       ["post", 0, "preposition", "preposition", "<i>Post</i> is “behind” or “after”. “In front of” is <i>prae</i>.", "post"]],
      ["preposition", "<i>Prae</i> stands right before <i>līmine</i>."],
      null,
      [{ say: "<i>Prae</i>, “in front of”, takes one case. Which case stands after it?", eliminates: "asked" },
       { say: "One threshold, or several?" }],
      "<i>Prae</i> takes the ablative: <i>līmine</i>, from <i>līmen, līminis</i>, a neuter of the third declension."),

    q(4, "of a certain king", "gen", [
      w("rēgis", "gen", "rēx", "king", "of a king", "gen. sg."),
      w("cuiusdam", "gen", "quīdam", "a certain, some", "certain", "gen. sg.", { of: 0 })],
      [["eiusdem", 1, "gen. sg.", "lookalike", "<i>Eiusdem</i> is “of the same”, from <i>īdem</i>. “Of a certain”: <i>cuiusdam</i>.", "īdem"],
       ["rēgum", 0, "gen. pl.", "noun-number", "<i>Rēgum</i> is “of kings”, several. One king: <i>rēgis</i>."],
       ["cuidam", 1, "dat. sg.", "whose", "<i>Cuidam</i> is the dative, “to a certain”. “Of” is the genitive: <i>cuiusdam</i>."]],
      null,
      "Romans often put <i>quīdam</i> after its noun: <i>rēgis cuiusdam</i>.",
      [{ say: "“Of a certain king”: which case says “of”?", eliminates: "whose" },
       { say: "<i>Quīdam</i> is <i>quī</i> with <b>-dam</b>. Its genitive: <i>cuius</i> with <b>-dam</b>." }],
      "<i>Quīdam</i> goes like <i>quī</i>, with <b>-dam</b> on the end: <i>cuiusdam</i>, “of a certain”. It agrees with <i>rēgis</i>."),

    q(5, "The nights are very short.", null, [
      w("Noctēs", "nom", "nox", "night", "the nights", "nom. pl."),
      w("brevissimae", "nom", "brevis", "short, small, brief", "very short", "nom. pl. superlative"),
      w("sunt", "verb", "sum", "be", "(they) are", "3rd pl. pres.", { after: "." })],
      [["breviōrēs", 1, "nom. pl. comparative", "degree", "<i>Breviōrēs</i> is “shorter” or “too short”. “Very short” is the top: <i>brevissimae</i>."],
       ["brevissimī", 1, "nom. pl. superlative", "gender", "<i>Brevissimī</i> is masculine. <i>Noctēs</i> is feminine: <i>brevissimae</i>."],
       ["nox", 0, "nom. sg.", "noun-number", "<i>Nox</i> is one night. “The nights” are several: <i>noctēs</i>."]],
      null,
      "Romans usually put the verb last: <i>Noctēs brevissimae sunt</i>.",
      [{ say: "Look at the verb “are”: one night, or several?", eliminates: "noun-number" },
       { say: "“Very short” is the top degree, and <i>noctēs</i> is feminine. Which ending?" }],
      "“Very” is one way to say the superlative: <b>-issim-</b> on <i>brev-</i>, feminine plural like <i>noctēs</i>: <i>brevissimae</i>."),

    q(6, "This book is too short.", null, [
      w("Hic", "nom", "hic", "this", "this", "nom. sg.", { of: 1 }),
      w("liber", "nom", "liber", "book", "book", "nom. sg."),
      w("brevior", "nom", "brevis", "short, small, brief", "too short", "nom. sg. comparative"),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres.", { after: "." })],
      [["brevis", 2, "nom. sg.", "degree", "<i>Brevis</i> is plain “short”. “Too short” is more than that: <i>brevior</i>."],
       ["brevissimus", 2, "nom. sg. superlative", "degree", "<i>Brevissimus</i> is “very short”, the top. “Too short” is the comparative: <i>brevior</i>."],
       ["brevius", 2, "nom. sg. comparative", "gender", "<i>Brevius</i> is the neuter. <i>Liber</i> is masculine: <i>brevior</i>."]],
      ["describes", "<i>Hic</i> points at <i>liber</i>: keep the two side by side."],
      "Romans usually put the verb last: <i>Hic liber brevior est</i>.",
      [{ say: "Look at the verb “is” and its subject: <i>liber</i> is masculine. Which ending fits it?", eliminates: "gender" },
       { say: "Nothing is compared here. Which degree says “too” on its own?" }],
      "With nothing compared, the comparative says “too” or “rather”: <i>brevior</i>, “too short”."),

    q(7, "This law is more ancient than the city.", null, [
      w("Haec", "nom", "hic", "this", "this", "nom. sg.", { of: 1 }),
      w("lēx", "nom", "lēx", "law, statute", "law", "nom. sg."),
      w("antīquior", "nom", "antīquus", "ancient, old-time", "more ancient", "nom. sg. comparative"),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres."),
      w("quam", null, "quam", QUAM_G, "than", "conjunction"),
      w("urbs", "nom", "urbs", "city", "the city", "nom. sg.", { after: "." })],
      [["urbem", 5, "acc. sg.", "asked", "<i>Urbem</i> is the object form. After <i>quam</i>, the case of the first thing: <i>lēx</i>, so <i>urbs</i>."],
       ["antīqua", 2, "nom. sg.", "degree", "<i>Antīqua</i> is plain “ancient”. “More ancient” has <b>-ior</b>: <i>antīquior</i>."],
       ["antīquius", 2, "nom. sg. comparative", "gender", "<i>Antīquius</i> is the neuter. <i>Lēx</i> is feminine: <i>antīquior</i>."]],
      ["order", "<i>Haec</i> stays beside <i>lēx</i>. <i>Quam</i> comes after <i>antīquior</i>, right before <i>urbs</i>."],
      "Romans usually say it so: <i>Haec lēx antīquior est quam urbs</i>.",
      [{ say: "Look at the verb “is”: its subject is “this law”. After <i>quam</i>, which case stands?", eliminates: "asked" },
       { say: "“More ancient” weighs two things. <i>Lēx</i> is feminine: which ending?" }],
      "<i>Quam</i> is “than”, and the second thing has the case of the first: <i>lēx</i> is nominative, so <i>urbs</i>."),

    q(8, "Nothing is sweeter than sleep.", null, [
      w("Nihil", "nom", "nihil", "nothing", "nothing", "nom. sg."),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres."),
      w("dulcius", "nom", "dulcis", "sweet; pleasant, agreeable", "sweeter", "nom. sg. comparative"),
      w("somnō", "abl", "somnus", "sleep", "than sleep", "abl. sg.", { after: "." })],
      [["somnus", 3, "nom. sg.", "asked", "<i>Somnus</i> is the subject form. With no <i>quam</i>, “than sleep” is the ablative: <i>somnō</i>."],
       ["dulcior", 2, "nom. sg. comparative", "gender", "<i>Dulcior</i> is masculine or feminine. <i>Nihil</i> is neuter: <i>dulcius</i>."],
       ["dulce", 2, "nom. sg.", "degree", "<i>Dulce</i> is plain “sweet”. “Sweeter” is the comparative: <i>dulcius</i>."]],
      null,
      "Romans often say it so: <i>Nihil est dulcius somnō</i>.",
      [{ say: "Look at the verb “is”, then at “than sleep”: no <i>quam</i> here. Which case says “than”?", eliminates: "asked" },
       { say: "<i>Nihil</i> is neuter. Which comparative ending is neuter: <b>-ior</b> or <b>-ius</b>?" }],
      "With no <i>quam</i>, the second thing stands in the ablative: <i>somnō</i>, “than sleep”. <i>Nihil</i> is neuter: <i>dulcius</i>."),

    q(9, "I have seen a more famous forum than this one.", null, [
      w("Forum", "acc", "forum", "marketplace, forum", "a forum", "acc. sg."),
      w("clārius", "acc", "clārus", "clear, bright; famous", "more famous", "acc. sg. comparative", { of: 0 }),
      w("quam", null, "quam", QUAM_G, "than", "conjunction"),
      w("hoc", "acc", "hic", "this", "this one", "acc. sg."),
      w("vīdī", "verb", "videō", "see; observe, understand", "I have seen", "1st sg. perf.", { after: "." })],
      [["clāriōrem", 1, "acc. sg. comparative", "gender", "<i>Clāriōrem</i> is masculine or feminine. <i>Forum</i> is neuter: <i>clārius</i>."],
       ["clārum", 1, "acc. sg.", "degree", "<i>Clārum</i> is plain “famous”. “More famous” is the comparative: <i>clārius</i>."],
       ["videō", 4, "1st sg. pres.", "tense", "<i>Videō</i> is “I see”, now. “I have seen” is done: <i>vīdī</i>."]],
      ["order", "<i>Clārius</i> stays beside <i>forum</i>. <i>Quam</i> comes after it, right before <i>hoc</i>."],
      "Romans usually put the verb last: <i>Forum clārius quam hoc vīdī</i>.",
      [{ say: "Look at the verb “I have seen”: now, or done?", eliminates: "tense" },
       { say: "<i>Forum</i> is neuter, and here it is the object. Which “more famous” fits it?" }],
      "The neuter comparative ends in <b>-ius</b>: <i>forum clārius</i>. After <i>quam</i>, “this one” has the case of <i>forum</i>: <i>hoc</i>."),

    q(10, "The king invited friends as faithful as possible.", null, [
      w("Rēx", "nom", "rēx", "king", "the king", "nom. sg."),
      w("amīcōs", "acc", "amīcus", "friend", "friends", "acc. pl."),
      w("quam", null, "quam", QUAM_G, "as … as possible", "adverb", { of: 3 }),
      w("fidēlissimōs", "acc", "fidēlis", "faithful, loyal", "as faithful as possible", "acc. pl. superlative", { of: 1 }),
      w("invītāvit", "verb", "invītō", "entertain, invite, summon", "invited", "3rd sg. perf.", { after: "." })],
      [["fidēliōrēs", 3, "acc. pl. comparative", "degree", "<i>Fidēliōrēs</i> is “more faithful”. “As … as possible” is <i>quam</i> with the superlative."],
       ["fidēlēs", 3, "acc. pl.", "degree", "<i>Fidēlēs</i> is plain “faithful”. “As … as possible” is <i>quam</i> with the superlative."],
       ["invītat", 4, "3rd sg. pres.", "tense", "<i>Invītat</i> is “invites”, now. “Invited” is done: <i>invītāvit</i>."]],
      ["order", "<i>Quam</i> stands right before its superlative, beside <i>amīcōs</i>: <i>amīcōs quam fidēlissimōs</i>."],
      "Romans usually put the verb last: <i>Rēx amīcōs quam fidēlissimōs invītāvit</i>.",
      [{ say: "Look at the verb “invited”: now, or done?", eliminates: "tense" },
       { say: "“As … as possible” is <i>quam</i> with one degree. Which one?" }],
      "<i>Quam</i> with a superlative says “as … as possible”: <i>quam fidēlissimōs</i>, agreeing with <i>amīcōs</i>."),

    q(11, "A certain woman is coming to the forum.", null, [
      w("Fēmina", "nom", "fēmina", "woman", "woman", "nom. sg."),
      w("quaedam", "nom", "quīdam", "a certain, some", "a certain", "nom. sg.", { of: 0 }),
      w("ad", null, "ad", "to, up to, near to", "to", "preposition"),
      w("forum", "acc", "forum", "marketplace, forum", "the forum", "acc. sg."),
      w("venit", "verb", "veniō", "come", "is coming", "3rd sg. pres.", { after: "." })],
      [["quīdam", 1, "nom. sg.", "gender", "<i>Quīdam</i> is masculine. <i>Fēmina</i> is feminine: <i>quaedam</i>."],
       ["eadem", 1, "nom. sg.", "lookalike", "<i>Eadem</i> is “the same”, from <i>īdem</i>. “A certain” is <i>quaedam</i>.", "īdem"],
       ["forō", 3, "abl. sg.", "preposition", "<i>Forō</i> is the ablative. <i>Ad</i>, “to”, takes the accusative: <i>forum</i>."],
       ["veniet", 4, "3rd sg. fut.", "tense", "<i>Veniet</i> is “will come”, later. “Is coming” is now: <i>venit</i>."]],
      ["order", "<i>Quaedam</i> stays beside <i>fēmina</i>, and <i>ad</i> stands right before <i>forum</i>."],
      "Romans often put <i>quīdam</i> after its noun, and the verb last: <i>Fēmina quaedam ad forum venit</i>.",
      [{ say: "Look at the verb “is coming”: now, or later?", eliminates: "tense" },
       { say: "<i>Fēmina</i> is feminine. Which form of <i>quīdam</i> fits her?" }],
      "<i>Quīdam</i> agrees with its noun as <i>quī</i> does: <i>fēmina quaedam</i>, feminine. <i>Ad</i> takes the accusative: <i>ad forum</i>."),

    q(12, "No one is happier than the king.", null, [
      w("Nēmō", "nom", "nēmō", "no one, nobody", "no one", "nom. sg."),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres."),
      w("fēlīcior", "nom", "fēlīx", "lucky, fortunate, happy", "happier", "nom. sg. comparative"),
      w("rēge", "abl", "rēx", "king", "than the king", "abl. sg.", { after: "." })],
      [["rēx", 3, "nom. sg.", "asked", "<i>Rēx</i> is the subject form. With no <i>quam</i>, “than the king” is the ablative: <i>rēge</i>."],
       ["fēlīx", 2, "nom. sg.", "degree", "<i>Fēlīx</i> is plain “happy”. “Happier” has <b>-ior</b>: <i>fēlīcior</i>."],
       ["fēlīcissimus", 2, "nom. sg. superlative", "degree", "<i>Fēlīcissimus</i> is “happiest”, the top. “Happier than” weighs two: <i>fēlīcior</i>."]],
      null,
      "Romans often say it so: <i>Nēmō est fēlīcior rēge</i>.",
      [{ say: "Look at the verb “is”, then at “than the king”: no <i>quam</i> here. Which case says “than”?", eliminates: "asked" },
       { say: "“Happier” weighs two. Which sign says so: none, <b>-ior</b> or <b>-issimus</b>?" }],
      "The ablative of comparison: with no <i>quam</i>, the second thing stands in the ablative. <i>Rēge</i>: “than the king”."),

    q(13, "A sad woman was standing in front of the table.", null, [
      w("Fēmina", "nom", "fēmina", "woman", "a woman", "nom. sg."),
      w("trīstis", "nom", "trīstis", "sad, sorrowful", "sad", "nom. sg.", { of: 0 }),
      w("prae", null, "prae", "in front of, before", "in front of", "preposition"),
      w("mēnsā", "abl", "mēnsa", "table; dining", "the table", "abl. sg."),
      w("stābat", "verb", "stō", "stand, stand still", "was standing", "3rd sg. impf.", { after: "." })],
      [["trīstior", 1, "nom. sg. comparative", "degree", "<i>Trīstior</i> is “sadder”. Plain “sad” has no <b>-ior</b>: <i>trīstis</i>."],
       ["trīste", 1, "nom. sg.", "gender", "<i>Trīste</i> is the neuter. <i>Fēmina</i> is feminine: <i>trīstis</i>."],
       ["mēnsam", 3, "acc. sg.", "preposition", "<i>Mēnsam</i> is the object form. <i>Prae</i> takes the ablative: <i>mēnsā</i>."],
       ["stat", 4, "3rd sg. pres.", "tense", "<i>Stat</i> is “stands”, now. “Was standing” has <b>-bā-</b>: <i>stābat</i>."]],
      ["order", "<i>Trīstis</i> stays beside <i>fēmina</i>, and <i>prae</i> stands right before <i>mēnsā</i>."],
      "Romans usually put the verb last: <i>Fēmina trīstis prae mēnsā stābat</i>.",
      [{ say: "Look at the verb “was standing”: now, or in the past?", eliminates: "tense" },
       { say: "Plain “sad” has no degree sign. And <i>prae</i> takes which case?" }],
      "Plain “sad” is the positive: <i>trīstis</i>, feminine like <i>fēmina</i>. <i>Prae</i> takes the ablative: <i>prae mēnsā</i>.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["26l"] = {
    chapter: 26, grade: 8,
    method: [
      { title: "Find the verb", text: "The verb with a person first: who does it, and when." },
      { title: "Set the degree", text: "Plain, “more” or “most”: no sign, -ior (neuter -ius), or -issimus." },
      { title: "Say “than”", text: "With quam, the case of the first thing. With no quam, the ablative." }
    ],
    files: [{
      id: "c26-lat", n: 13, title: "Say It in Latin",
      blurb: "Read the English, build the Latin: braver, bravest, and “than”.",
      briefing: [
        { mood: "wave", say: "Now the other way: a sentence in English, and Latin words to build it with. Some are traps." },
        { mood: "point", show: "recap", say: "My method: the verb first. Then the degree: plain, “more” or “most”?" },
        { mood: "think", say: "“Braver” is <i>fortior</i>, neuter <i>fortius</i>. “Bravest” or “very brave” is <i>fortissimus</i>, like <i>magnus</i>." },
        { mood: "think", say: "“Than the king”: <i>quam rēx</i>, the case of the first thing. Or no <i>quam</i>, and the ablative: <i>rēge</i>." },
        { mood: "search", say: "Let’s build some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "nom", text: "braver: fortior, neuter fortius. Bravest: fortissimus." },
        { k: "abl", text: "than the king: quam rēx, or the ablative rēge." },
        { k: "acc", text: "as faithful as possible: quam fidēlissimōs." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
