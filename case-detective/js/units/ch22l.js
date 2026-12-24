/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 22 (8th grade, Latin II), add-on "22l" (2.25).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["22l"] and has no other effect. The game loads it with the
 * files of chapter 22 (chapter 22's entry in js/courses.js names it in more) and adds its file after them: the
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
 *                lemma), the form f, the slip k (number, noun-number, whose, preposition, gender, person,
 *                tense, voice), say what the Inspector says when it is on the line; w may list the two words
 *                of a perfect passive when one word stands in for both (mittuntur)
 *   order        { k, say }: what the Inspector says when the right tiles stand in an order the order rule
 *                does not accept (left out where every order is right)
 *   usual        how Romans would usually say it, where more orders are right
 * Each word has its dictionary meaning g (shown on a tap before the answer), its meaning in this sentence en
 * and its form f. A describing word and a genitive have of, the index of their noun in words. The perfect
 * passive is ONE verb of TWO words, the participle and its form of sum: each carries pv, the index of the
 * other, and both carry the pair's f and en; the form of sum also carries of, the index of its participle, so
 * the two stand side by side, in either order. The English fixes each choice: one or several, the person, the
 * tense ("is", "was being", "will be", "was"), "by" with a person for the agent, and the gender through the
 * noun.
 *
 * CD_MORE["22l"] = {
 *   chapter: 22, grade: 8,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c22-lat  Say It in Latin: read the English as on the class's quizzes and build the Latin from word
 *              tiles; the fifth declension (diēs, spēs, rēs pūblica); in with the accusative, where to, and
 *              with the ablative, where; ultrā with the accusative; medius beside its noun; ē and the ablative
 *              after a number; the ablatives of time and means; ferrum, ignis, aequus, fēlīx, Latīnus,
 *              quondam, cernō, ēripiō, tollō.
 *   ]
 * }
 *
 * Words: chapters 1 to 22 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter. Every tile, right or decoy, is a real form of its word.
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
  /** a question: number, the English, its case (a phrase) or null, words, decoys [[t, w, f, k, say, lemma?]],
      order [k, say] or null, usual, clues, why */
  function q(n, english, cs, words, decoys, order, usual, clues, why) {
    var o = { id: "c22-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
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
  /** a preposition: form, headword, dictionary meaning, meaning here */
  function p(form, lemma, g, en) { return w(form, null, lemma, g, en, "preposition"); }

  var QUESTIONS = [
    q(1, "into the middle of the field", "acc", [
      p("in", "in", "into, toward; against", "into"),
      w("medium", "acc", "medius", "middle (of)", "the middle of", "acc. sg.", { of: 2 }),
      w("agrum", "acc", "ager", "field, farm", "the field", "acc. sg.")],
      [["mediō", 1, "abl. sg.", "preposition", "<i>Mediō</i> is the ablative: in the middle, where. “Into the middle”, where to: <i>medium</i>."],
       ["agrō", 2, "abl. sg.", "preposition", "<i>Agrō</i> is the ablative: in the field, where. “Into the field”, where to: <i>agrum</i>."],
       ["mediam", 1, "acc. sg.", "gender", "<i>Mediam</i> is feminine. <i>Ager</i> is masculine: <i>medium</i>."]],
      ["preposition", "Here <i>in</i> stands first, with <i>medium</i> and <i>agrum</i> after it."],
      "Romans usually put <i>medius</i> before its noun: <i>in medium agrum</i>.",
      [{ say: "“Into” says where to. After <i>in</i>, which case is that?", eliminates: "preposition" },
       { say: "<i>Ager</i> is masculine. Which form of <i>medius</i>?" }],
      "<i>In</i> with the accusative says where to: <i>in medium agrum</i>. <i>Medius</i> agrees with its noun; English adds “of”."),

    q(2, "of the whole day", "gen", [
      w("tōtīus", "gen", "tōtus", "whole, entire", "the whole", "gen. sg.", { of: 1 }),
      w("diēī", "gen", "diēs", "day", "of the day", "gen. sg.")],
      [["diē", 1, "abl. sg.", "whose", "<i>Diē</i> is the ablative: on the day. “Of the day” is the genitive: <i>diēī</i>."],
       ["diērum", 1, "gen. pl.", "noun-number", "<i>Diērum</i> is of the days, several. One day: <i>diēī</i>."],
       ["tōtō", 0, "abl. sg.", "whose", "<i>Tōtō</i> is the ablative. “Of the whole” is the genitive: <i>tōtīus</i>."]],
      null,
      "Romans usually put <i>tōtus</i> before its noun: <i>tōtīus diēī</i>.",
      [{ say: "“Of the day”: which case says of what?", eliminates: "whose" },
       { say: "One day, or more?" }],
      "The genitive of <i>diēs</i> is <i>diēī</i>, with <b>-ī</b> after the long <i>-ē-</i>. <i>Tōtus</i> has <b>-īus</b> in the genitive: <i>tōtīus</i>."),

    q(3, "The senate will preserve the republic.", null, [
      w("Senātus", "nom", "senātus", "senate", "the senate", "nom. sg."),
      w("rem", "acc", "rēs pūblica", "state, commonwealth, republic", "the republic", "acc. sg."),
      w("pūblicam", "acc", "rēs pūblica", "state, commonwealth, republic", "the republic", "acc. sg.", { of: 1 }),
      w("cōnservābit", "verb", "cōnservō", "preserve, maintain", "will preserve", "3rd sg. fut.", { after: "." })],
      [["cōnservāvit", 3, "3rd sg. perf.", "tense", "<i>Cōnservāvit</i> is done: preserved. “Will preserve” has <i>-bi-</i>: <i>cōnservābit</i>."],
       ["cōnservābunt", 3, "3rd pl. fut.", "number", "<i>Cōnservābunt</i> is for several. One senate: <i>cōnservābit</i>."],
       ["rēs", 1, "acc. pl.", "noun-number", "<i>Rēs</i> is the subject form of one, or several things. One, as the object: <i>rem pūblicam</i>."]],
      ["order", "<i>Rem</i> and <i>pūblicam</i> stand side by side."],
      "Romans usually say <i>rem</i> before <i>pūblicam</i> and put the verb last: <i>senātus rem pūblicam cōnservābit</i>.",
      [{ say: "Look at the verb: “will preserve” is later. <i>-bi-</i> or <i>-vi-</i>?", eliminates: "tense" },
       { say: "The republic is the object, and one. Which form of <i>rēs</i>?" }],
      "In <i>rēs pūblica</i> both words change: <i>rem</i>, fifth declension, and <i>pūblicam</i>, first. Together: the republic, as the object."),

    q(4, "The sailor perceives the fire beyond the river.", null, [
      w("Nauta", "nom", "nauta", "sailor", "the sailor", "nom. sg."),
      w("ignem", "acc", "ignis", "fire", "the fire", "acc. sg."),
      p("ultrā", "ultrā", "on the other side of, beyond", "beyond"),
      w("flūmen", "acc", "flūmen", "river", "the river", "acc. sg."),
      w("cernit", "verb", "cernō", "distinguish, discern, perceive", "perceives", "3rd sg. pres.", { after: "." })],
      [["flūmine", 3, "abl. sg.", "preposition", "<i>Flūmine</i> is the ablative. <i>Ultrā</i> takes the accusative: <i>flūmen</i>."],
       ["cernunt", 4, "3rd pl. pres.", "number", "<i>Cernunt</i> is for several. One sailor: <i>cernit</i>."],
       ["cernet", 4, "3rd sg. fut.", "tense", "<i>Cernet</i>, with <b>-et</b>, is later: will perceive. Now: <i>cernit</i>."]],
      ["preposition", "<i>Ultrā</i> stands right before <i>flūmen</i>."],
      "Romans usually put the verb last: <i>nauta ignem ultrā flūmen cernit</i>.",
      [{ say: "Look at the verb <i>cernō, cernere</i>: “perceives”, now. <b>-it</b> or <b>-et</b>?", eliminates: "tense" },
       { say: "<i>Ultrā</i>, beyond: which case does it take?" }],
      "<i>Ultrā</i> takes the accusative. <i>Flūmen</i> is neuter, so its object form is the entry’s first form: <i>ultrā flūmen</i>."),

    q(5, "The girls are standing in the water.", null, [
      w("Puellae", "nom", "puella", "girl", "the girls", "nom. pl."),
      p("in", "in", "in, on", "in"),
      w("aquā", "abl", "aqua", "water", "the water", "abl. sg."),
      w("stant", "verb", "stō", "stand, stand still", "(they) are standing", "3rd pl. pres.", { after: "." })],
      [["aquam", 2, "acc. sg.", "preposition", "<i>In aquam</i> is into the water, where to. They stand somewhere: <i>in aquā</i>."],
       ["stat", 3, "3rd sg. pres.", "number", "<i>Stat</i> is for one. The girls are several: <i>stant</i>."],
       ["stābant", 3, "3rd pl. impf.", "tense", "<i>Stābant</i>, with <i>-ba-</i>, is the past: were standing. Now: <i>stant</i>."]],
      ["preposition", "<i>In</i> stands right before <i>aquā</i>."],
      "Romans usually put the verb last: <i>puellae in aquā stant</i>.",
      [{ say: "Look at the verb: one girl, or more? Now, or in the past?", eliminates: "number" },
       { say: "They stand and go nowhere: where, or where to? Which case after <i>in</i>?" }],
      "Standing is no motion: <i>in</i> takes the ablative, <i>aquā</i>, with a long <b>-ā</b>. <i>In aquam</i> would be into it."),

    q(6, "Two of the brothers are sailing.", null, [
      w("Duo", "nom", "duo", "two", "two", "nom. pl."),
      p("ē", "ex", "out of, from", "of"),
      w("frātribus", "abl", "frāter", "brother", "the brothers", "abl. pl."),
      w("nāvigant", "verb", "nāvigō", "sail, navigate", "(they) are sailing", "3rd pl. pres.", { after: "." })],
      [["frātrum", 2, "gen. pl.", "whose", "<i>Frātrum</i> is “of the brothers”: whose. After a number and <i>ē</i>, the ablative: <i>frātribus</i>."],
       ["nāvigat", 3, "3rd sg. pres.", "number", "<i>Nāvigat</i> is for one. Two are sailing: <i>nāvigant</i>."],
       ["nāvigābunt", 3, "3rd pl. fut.", "tense", "<i>Nāvigābunt</i>, with <i>-bu-</i>, is later: will sail. Now: <i>nāvigant</i>."]],
      ["preposition", "<i>Ē</i> stands right before <i>frātribus</i>."],
      "Romans usually put the verb last: <i>duo ē frātribus nāvigant</i>.",
      [{ say: "Look at the verb: two are sailing now. Which ending?", eliminates: "number" },
       { say: "“Two of the brothers”: after a number, <i>ē</i>. Which case does <i>ē</i> take?" }],
      "After a number like <i>duo</i>, “of” is <i>ē</i> or <i>ex</i> with the ablative: <i>duo ē frātribus</i>. With <i>pars</i> it is the genitive: <i>pars urbis</i>."),

    q(7, "Once the city used to have a just king.", null, [
      w("Quondam", null, "quondam", "formerly, once", "once", "adverb"),
      w("urbs", "nom", "urbs", "city", "the city", "nom. sg."),
      w("rēgem", "acc", "rēx", "king", "a king", "acc. sg."),
      w("aequum", "acc", "aequus", "level, even; equal, just", "just", "acc. sg.", { of: 2 }),
      w("habēbat", "verb", "habeō", "have, hold, possess", "used to have", "3rd sg. impf.", { after: "." })],
      [["habet", 4, "3rd sg. pres.", "tense", "<i>Habet</i> is now: has. “Used to have” has <i>-ba-</i>: <i>habēbat</i>."],
       ["rēgēs", 2, "acc. pl.", "noun-number", "<i>Rēgēs</i> is more than one king. One, as the object: <i>rēgem</i>."],
       ["aequam", 3, "acc. sg.", "gender", "<i>Aequam</i> is feminine. <i>Rēx</i> is masculine: <i>aequum</i>."]],
      ["describes", "Here <i>aequum</i> stands beside <i>rēgem</i>."],
      "Romans often put <i>quondam</i> first, and the verb last: <i>quondam urbs rēgem aequum habēbat</i>.",
      [{ say: "Look at the verb: “used to have” goes on in the past. Which sign?", eliminates: "tense" },
       { say: "<i>Rēx</i> is masculine. Which form of <i>aequus</i>?" }],
      "<i>Quondam</i>, “once, formerly”, points to the past, and so does <i>-ba-</i> in <i>habēbat</i>. <i>Aequum</i> agrees with <i>rēgem</i>."),

    q(8, "They will rescue the girls from the ship.", null, [
      w("Puellās", "acc", "puella", "girl", "the girls", "acc. pl."),
      p("ē", "ex", "out of, from", "from"),
      w("nāve", "abl", "nāvis", "ship, boat", "the ship", "abl. sg."),
      w("ēripient", "verb", "ēripiō", "snatch away, take away; rescue", "they will rescue", "3rd pl. fut.", { after: "." })],
      [["ēripiunt", 3, "3rd pl. pres.", "tense", "<i>Ēripiunt</i>, with <i>-iu-</i>, is now: they rescue. “Will rescue” has <i>-ie-</i>: <i>ēripient</i>."],
       ["ēripientur", 3, "3rd pl. fut. passive", "voice", "<i>Ēripientur</i> is passive: they will be rescued. Here they rescue others: <i>ēripient</i>."],
       ["nāvem", 2, "acc. sg.", "preposition", "<i>Nāvem</i> is the object form. After <i>ē</i>, from where: the ablative, <i>nāve</i>."]],
      ["preposition", "<i>Ē</i> stands right before <i>nāve</i>."],
      "Romans usually put the verb last: <i>puellās ē nāve ēripient</i>.",
      [{ say: "Look at the verb: “will rescue” is later. <i>-iu-</i> or <i>-ie-</i>?", eliminates: "tense" },
       { say: "Do they rescue, or are they rescued? After <i>ē</i>, which case?" }],
      "<i>Ēripient</i> goes like <i>capient</i>: <i>-ie-</i> says later. The girls are the object, <i>puellās</i>; <i>ē nāve</i> says from where."),

    q(9, "The great hope of the citizens remains.", null, [
      w("Magna", "nom", "magnus", "large, great", "great", "nom. sg.", { of: 1 }),
      w("spēs", "nom", "spēs", "hope", "the hope", "nom. sg."),
      w("cīvium", "gen", "cīvis", "citizen", "of the citizens", "gen. pl.", { of: 1 }),
      w("manet", "verb", "maneō", "remain, stay", "remains", "3rd sg. pres.", { after: "." })],
      [["cīvibus", 2, "dat. pl.", "whose", "<i>Cīvibus</i> is to or for, by or with the citizens. “Of the citizens” is the genitive: <i>cīvium</i>."],
       ["magnus", 0, "nom. sg.", "gender", "<i>Magnus</i> is masculine. <i>Spēs</i> is feminine: <i>magna</i>."],
       ["manent", 3, "3rd pl. pres.", "number", "<i>Manent</i> is for several. One hope: <i>manet</i>."]],
      ["order", "<i>Magna</i> and <i>cīvium</i> stand beside <i>spēs</i>: which hope, and whose."],
      "Romans usually put the verb last: <i>magna spēs cīvium manet</i>.",
      [{ say: "Look at the verb: one hope, or more? <i>Manet</i> or <i>manent</i>?", eliminates: "number" },
       { say: "“Of the citizens”: which case says whose? And is <i>spēs</i> feminine?" }],
      "<i>Spēs</i> ends in <b>-ēs</b>, but it is one hope: <i>manet</i>. Like <i>rēs</i> and <i>fidēs</i>, it is feminine: <i>magna spēs</i>."),

    q(10, "The boys lift the iron with their hands.", null, [
      w("Puerī", "nom", "puer", "boy", "the boys", "nom. pl."),
      w("ferrum", "acc", "ferrum", "iron; sword", "the iron", "acc. sg."),
      w("manibus", "abl", "manus", "hand; handwriting; band", "with their hands", "abl. pl."),
      w("tollunt", "verb", "tollō", "raise, lift up; take away", "(they) lift", "3rd pl. pres.", { after: "." })],
      [["manū", 2, "abl. sg.", "noun-number", "<i>Manū</i> is with one hand. With their hands, several: <i>manibus</i>."],
       ["tollit", 3, "3rd sg. pres.", "number", "<i>Tollit</i> is for one. The boys are several: <i>tollunt</i>."],
       ["tollent", 3, "3rd pl. fut.", "tense", "<i>Tollent</i>, with <i>-e-</i>, is later: will lift. Now: <i>tollunt</i>."]],
      null,
      "Romans usually put the verb last: <i>puerī ferrum manibus tollunt</i>.",
      [{ say: "Look at the verb <i>tollō, tollere</i>: “lift”, now. <b>-unt</b> or <b>-ent</b>?", eliminates: "tense" },
       { say: "“With their hands”: one hand, or more?" }],
      "The hands are the tool: the ablative of means, with no preposition: <i>manibus</i>. <i>Cum</i> is for persons and for how."),

    q(11, "of Latin words", "gen", [
      w("verbōrum", "gen", "verbum", "word", "of words", "gen. pl."),
      w("Latīnōrum", "gen", "Latīnus", "Latin", "Latin", "gen. pl.", { of: 0 })],
      [["verbī", 0, "gen. sg.", "noun-number", "<i>Verbī</i> is of one word. Of words, several: <i>verbōrum</i>."],
       ["Latīnārum", 1, "gen. pl.", "gender", "<i>Latīnārum</i> is feminine. <i>Verbum</i> is neuter: <i>Latīnōrum</i>."],
       ["verbīs", 0, "dat. pl.", "whose", "<i>Verbīs</i> is to or for, by or with words. “Of words” is the genitive: <i>verbōrum</i>."]],
      null,
      "Romans usually put <i>Latīnus</i> after its noun: <i>verbōrum Latīnōrum</i>.",
      [{ say: "“Of words”: which case says of what?", eliminates: "whose" },
       { say: "<i>Verbum</i> is neuter. Which form of <i>Latīnus</i>?" }],
      "<b>-ōrum</b> beside <b>-ōrum</b>: <i>Latīnōrum</i> agrees with <i>verbōrum</i>, genitive plural. It keeps its capital letter, as in English."),

    q(12, "On the third day the gifts were sent.", null, [
      w("Tertiō", "abl", "tertius", "third", "third", "abl. sg.", { of: 1 }),
      w("diē", "abl", "diēs", "day", "on the day", "abl. sg."),
      w("dōna", "nom", "dōnum", "gift, present", "the gifts", "nom. pl."),
      w("missa", "verb", "mittō", "send", "(they) were sent", "3rd pl. perf. passive", { pv: 4 }),
      w("sunt", "verb", "sum", "be", "(they) were sent", "3rd pl. perf. passive", { pv: 3, of: 3, after: "." })],
      [["tertiā", 0, "abl. sg.", "gender", "<i>Tertiā</i> is feminine. <i>Diēs</i> is masculine here: <i>tertiō</i>."],
       ["diēbus", 1, "abl. pl.", "noun-number", "<i>Diēbus</i> is several days. One day: <i>diē</i>."],
       ["mittuntur", [3, 4], "3rd pl. pres. passive", "tense", "<i>Mittuntur</i> is the present: are sent. “Were sent” is done: <i>missa sunt</i>."]],
      ["order", "Here <i>tertiō</i> stays beside <i>diē</i>, and <i>missa</i> and <i>sunt</i> stand side by side."],
      "Romans usually put the time first and the verb last: <i>tertiō diē dōna missa sunt</i>.",
      [{ say: "Look at the verb: “were sent” is done. One word, or two?", eliminates: "tense" },
       { say: "<i>Diēs</i> is masculine here, and one. Which form of <i>tertius</i>?" }],
      "The ablative alone says when: <i>tertiō diē</i>, on the third day, with <b>-ō</b> and <b>-ē</b>. <i>Missa sunt</i> is the perfect passive.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["22l"] = {
    chapter: 22, grade: 8,
    method: [
      { title: "The verb", text: "Who acts, one or more? Then when: now, going on in the past, later, or done?" },
      { title: "The nouns", text: "Rēs, diēs, spēs: -em for the object, -ēī or -eī for “of”, -ē after ē, cum, dē, sine or in." },
      { title: "In or into", text: "“In”: in with the ablative. “Into”: in with the accusative. Beyond: ultrā with the accusative." }
    ],
    files: [{
      id: "c22-lat", n: 10, title: "Say It in Latin",
      blurb: "Read the English and build the Latin: in or into, on the day, of the day.",
      briefing: [
        { mood: "wave", say: "Now the other way round: English, as on your quizzes, and Latin words to build it with. Some of the Latin words are traps." },
        { mood: "point", show: "recap", say: "My method: the verb first. Then each noun: its job decides its ending." },
        { mood: "think", say: "“With hope” is <i>cum spē</i>; “of hope” is <i>speī</i>; “hope” as the object is <i>spem</i>." },
        { mood: "think", say: "“In the road” is <i>in viā</i>, “into the road” is <i>in viam</i>." },
        { mood: "search", say: "Let’s write some Latin. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "abl", text: "in viā, in the road: where." },
        { k: "acc", text: "in viam, into the road: where to." },
        { k: "gen", text: "speī, of hope; cum spē, with hope." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
