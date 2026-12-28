/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 39 (9th grade, Latin III), add-on "39l" (2.42).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["39l"] and has no other effect. The game loads it with the
 * files of chapter 39 (chapter 39's entry in js/courses.js names it in more) and adds its file after them.
 *
 * Strings named say / why / usual and the clue texts may contain the inline tags <b>, <i> and <u> only.
 * Everything else is plain text: the file title and blurb, recap items, the method, the translation, a word's
 * g, en and f, a decoy's t and f.
 *
 * Shape: the file has the shape of the files of CD_DATA (see the header of js/data.js). Its questions are of
 * type "sentence" with kind "translate" and to "la": the child reads the English (translation) and builds the
 * Latin from word tiles.
 *   words        the right Latin, word by word, in the usual order (each word is one tile)
 *   decoys       wrong tiles { t, w, f, k, say, lemma? }: a real form of the word w stands for (or of
 *                lemma), the form f, the slip k (mood, tense, person, number, describes, meaning, asked,
 *                gender, who-whom, whose, noun-number, command, voice, lookalike), say what the Inspector says
 *                when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in an order the order rule
 *                does not accept (left out where every order is right)
 *   usual        how Romans would usually say it, where more orders are right
 * Each word has its dictionary meaning g (shown on a tap before the answer), its meaning in this sentence en
 * and its form f. A describing word and a genitive have of, the index of their noun in words: the order rule
 * keeps them beside it.
 *
 * The gerund is a noun made from a verb, neuter and singular (f "gen. gerund", "acc. gerund", "abl. gerund"); the gerundive
 * beside a noun is an adjective and agrees with it (f "gen. sg. gerundive", of: the index of its noun). English says both with
 * "-ing" or with "to". The slip k "infinitive" is the infinitive in their place, k "asked" the gerund in another case, k
 * "describes" a gerundive that does not agree with its noun.
 *   ad with either            an aim: "to hear the story" is "ad fābulam audiendam"
 *   causā after a genitive    "for the sake of": "portae ōrnandae causā"
 *   cupidus with a genitive   "eager to return" is "redeundī cupidus"
 *   necesse est, oportet      with an infinitive; for whom: a dative beside necesse, an accusative beside oportet
 *
 * CD_MORE["39l"] = {
 *   chapter: 39, grade: 9,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c39-lat  Say It in Latin: read the English as in the homework and build the Latin from word tiles; three
 *              phrases (iter longum; domūs nostrae; cum amīcīs absentibus), then twelve sentences.
 *   ]
 * }
 *
 * Words: chapters 1 to 39 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter. Forms: the tenses met so far and the four subjunctive tenses of chapters 28 to 30.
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
    var o = { id: "c39-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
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
    q(1, "the old buildings", "nom", [
      w("vetera", "nom", "vetus", "old", "old", "nom. pl.", { of: 1 }),
      w("aedificia", "nom", "aedificium", "building, structure", "buildings", "nom. pl.")],
      [["veterēs", 0, "nom. pl.", "gender", "<i>Veterēs</i> is masculine or feminine. <i>Aedificium</i> is neuter: <i>vetera</i>."],
       ["aedificium", 1, "nom. sg.", "noun-number", "<i>Aedificium</i> is one building. Several: <i>aedificia</i>."],
       ["aedificiīs", 1, "abl. pl.", "asked", "<i>Aedificiīs</i> is a dative or an ablative. The nominative is <i>aedificia</i>."]],
      null,
      "Romans put <i>vetus</i> before its noun or after it: <i>vetera aedificia</i>.",
      [{ say: "The nominative plural of a neuter noun: how does it end?", eliminates: "asked" },
       { say: "<i>Aedificium</i> is neuter. Which form of <i>vetus</i> goes with it?" }],
      "<i>Vetus, veteris</i> has a plain <b>-a</b> in the neuter plural: <i>vetera</i>. Other adjectives of its kind have <b>-ia</b>."),

    q(2, "of a difficult transition", "gen", [
      w("trānsitūs", "gen", "trānsitus", "passing over, transition", "of a transition", "gen. sg."),
      w("difficilis", "gen", "difficilis", "hard, difficult, troublesome", "difficult", "gen. sg.", { of: 0 })],
      [["trānsituī", 0, "dat. sg.", "asked", "<i>Trānsituī</i> is “to a transition”. “Of” is a genitive: <i>trānsitūs</i>."],
       ["difficilī", 1, "abl. sg.", "describes", "<i>Difficilī</i> does not agree here. Beside a genitive it is <i>difficilis</i>."],
       ["trānsituum", 0, "gen. pl.", "noun-number", "<i>Trānsituum</i> is of several. One transition: <i>trānsitūs</i>."]],
      null,
      "Romans often put <i>difficilis</i> after its noun: <i>trānsitūs difficilis</i>.",
      [{ say: "“Of” is a genitive. How does it end in the fourth declension?", eliminates: "asked" },
       { say: "The two words agree, but their endings differ. How does a genitive end in the third declension?" }],
      "<i>Trānsitus, trānsitūs</i> is of the fourth declension. It comes from <i>trānseō</i>: a going across."),

    q(3, "in an old building", "abl", [
      w("in", null, "in", "in, on", "in", "preposition"),
      w("aedificiō", "abl", "aedificium", "building, structure", "building", "abl. sg."),
      w("vetere", "abl", "vetus", "old", "old", "abl. sg.", { of: 1 })],
      [["aedificium", 1, "acc. sg.", "asked", "<i>In aedificium</i> would tell to where. “Where” wants an ablative: <i>aedificiō</i>."],
       ["aedificiīs", 1, "abl. pl.", "noun-number", "<i>Aedificiīs</i> is several buildings. One: <i>aedificiō</i>."],
       ["veterī", 2, "dat. sg.", "describes", "<i>Veterī</i> is a dative. <i>Vetus</i> has a plain <b>-e</b> in the ablative: <i>vetere</i>."]],
      ["order", "<i>In</i> stands first, <i>vetere</i> beside its noun: <i>in aedificiō vetere</i>."],
      "Romans often put <i>vetus</i> after its noun: <i>in aedificiō vetere</i>.",
      [{ say: "Someone is “in” a building already. Which case stands beside <i>in</i>?", eliminates: "asked" },
       { say: "Most adjectives of this kind have <b>-ī</b> in the ablative. <i>Vetus</i> does not. What does it have?" }],
      "<i>Vetus</i> goes like a noun such as <i>corpus</i>: ablative <i>vetere</i>, neuter plural <i>vetera</i>, genitive plural <i>veterum</i>."),

    q(4, "You (sg.) learn by asking.", null, [
      w("Rogandō", "abl", "rogō", "ask", "by asking", "abl. gerund"),
      w("discis", "verb", "discō", "learn", "you (sg.) learn", "2nd sg. pres.", { after: "." })],
      [["rogandī", 0, "gen. gerund", "asked", "<i>Rogandī</i> is “of asking”. “By” is an ablative: <i>rogandō</i>."],
       ["rogāre", 0, "infinitive", "infinitive", "<i>Rogāre</i> is “to ask”. “By asking” is the gerund’s ablative: <i>rogandō</i>."],
       ["didicistī", 1, "2nd sg. perf.", "tense", "<i>Didicistī</i> is “you (sg.) learned”. “You (sg.) learn” is <i>discis</i>."]],
      null,
      "Romans usually put the verb last: <i>Rogandō discis</i>.",
      [{ say: "Look at the verb. “You (sg.) learn”: now, or over?", eliminates: "tense" },
       { say: "“By asking” tells by what means. Which case of the gerund is it?" }],
      "“By asking” is a gerund in the ablative of means, with no preposition: <i>rogandō</i>."),

    q(5, "My brother is eager to return.", null, [
      w("Frāter", "nom", "frāter", "brother", "brother", "nom. sg."),
      w("meus", "nom", "meus", "my", "my", "nom. sg.", { of: 0 }),
      w("redeundī", "gen", "redeō", "go back, return", "to return", "gen. gerund", { of: 3 }),
      w("cupidus", "nom", "cupidus", "desirous, eager, fond", "eager", "nom. sg."),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres.", { after: "." })],
      [["redīre", 2, "infinitive", "infinitive", "<i>Redīre</i> is “to return”. But <i>cupidus</i> has a genitive beside it: <i>redeundī</i>."],
       ["cupida", 3, "nom. sg.", "gender", "<i>Cupida</i> is feminine. <i>Frāter</i> is masculine: <i>cupidus</i>."],
       ["erat", 4, "3rd sg. impf.", "tense", "<i>Erat</i> is “was”. “Is” is <i>est</i>."]],
      ["describes", "<i>Meus</i> stands beside its noun: <i>frāter meus</i>."],
      "Romans usually put the verb last: <i>Frāter meus redeundī cupidus est</i>.",
      [{ say: "Look at the verb. “Is”: now, or before?", eliminates: "tense" },
       { say: "Eager for what? After <i>cupidus</i> Latin says “eager of returning”." }],
      "<i>Cupidus</i> has a genitive, so “to return” is a gerund: <i>redeundī</i>. <i>Eō</i> and its family have <b>-eund-</b>."),

    q(6, "It is time to cross the river.", null, [
      w("Tempus", "nom", "tempus", "time", "time", "nom. sg."),
      w("flūminis", "gen", "flūmen", "river", "the river", "gen. sg.", { of: 0 }),
      w("trānseundī", "gen", "trānseō", "go across, cross; pass over", "to cross", "gen. sg. gerundive", { of: 1 }),
      w("est", "verb", "sum", "be", "it is", "3rd sg. pres.", { after: "." })],
      [["trānseundō", 2, "abl. sg. gerundive", "describes", "<i>Trānseundō</i> does not agree here. Beside the genitive <i>flūminis</i>: <i>trānseundī</i>."],
       ["flūminum", 1, "gen. pl.", "noun-number", "<i>Flūminum</i> is of several rivers. One: <i>flūminis</i>."],
       ["erat", 3, "3rd sg. impf.", "tense", "<i>Erat</i> is “it was”. “It is” is <i>est</i>."]],
      ["describes", "<i>Trānseundī</i> stands beside its noun: <i>flūminis trānseundī</i>."],
      "Romans usually put the verb last: <i>Tempus flūminis trānseundī est</i>.",
      [{ say: "Look at the verb. “It is”: now, or before?", eliminates: "tense" },
       { say: "Time of what? The noun and the word in <b>-nd-</b> are both genitives." }],
      "Latin says “the time of the river to be crossed”: <i>flūminis trānseundī</i>. English says “time to cross the river”."),

    q(7, "The sailors came to hear the story.", null, [
      w("Nautae", "nom", "nauta", "sailor", "the sailors", "nom. pl."),
      w("ad", null, "ad", "to, up to, near to", "to", "preposition"),
      w("fābulam", "acc", "fābula", "story, tale; play", "the story", "acc. sg."),
      w("audiendam", "acc", "audiō", "hear, listen to", "hear", "acc. sg. gerundive", { of: 2 }),
      w("vēnērunt", "verb", "veniō", "come", "(they) came", "3rd pl. perf.", { after: "." })],
      [["audīre", 3, "infinitive", "infinitive", "<i>Audīre</i> is “to hear”. But after <i>ad</i> stands a form in <b>-nd-</b>: <i>audiendam</i>."],
       ["audiendās", 3, "acc. pl. gerundive", "describes", "<i>Audiendās</i> is for several. Beside <i>fābulam</i>, one story: <i>audiendam</i>."],
       ["veniunt", 4, "3rd pl. pres.", "tense", "<i>Veniunt</i> is “they come”. “Came” is <i>vēnērunt</i>."]],
      ["describes", "<i>Ad</i> stands first, then <i>fābulam</i> and <i>audiendam</i> side by side."],
      "Romans usually put the verb last: <i>Nautae ad fābulam audiendam vēnērunt</i>.",
      [{ say: "Look at the verb. “Came”: now, or over?", eliminates: "tense" },
       { say: "“To hear” tells why they came. With <i>ad</i>, which form agrees with <i>fābulam</i>?" }],
      "<i>Ad</i> with the gerundive tells the aim, and the gerundive agrees with its noun: <i>ad fābulam audiendam</i>."),

    q(8, "The teacher used to learn by teaching boys.", null, [
      w("Magister", "nom", "magister", "schoolmaster, teacher", "the teacher", "nom. sg."),
      w("puerīs", "abl", "puer", "boy", "boys", "abl. pl."),
      w("docendīs", "abl", "doceō", "teach", "by teaching", "abl. pl. gerundive", { of: 1 }),
      w("discēbat", "verb", "discō", "learn", "used to learn", "3rd sg. impf.", { after: "." })],
      [["docendō", 2, "abl. sg. gerundive", "describes", "<i>Docendō</i> is for one. Beside <i>puerīs</i>, several boys: <i>docendīs</i>."],
       ["docēre", 2, "infinitive", "infinitive", "<i>Docēre</i> is “to teach”. “By teaching” is an ablative: <i>docendīs</i>."],
       ["discit", 3, "3rd sg. pres.", "tense", "<i>Discit</i> is “learns”. “Used to learn” is <i>discēbat</i>."]],
      ["describes", "<i>Docendīs</i> stands beside its noun: <i>puerīs docendīs</i>."],
      "Romans usually put the verb last: <i>Magister puerīs docendīs discēbat</i>.",
      [{ say: "Look at the verb. “Used to learn”: which sign has the Latin verb?", eliminates: "tense" },
       { say: "“By teaching boys” tells by what means. Both words are ablatives. One boy, or several?" }],
      "Latin says “by boys to be taught”: <i>puerīs docendīs</i>. The gerundive agrees with its noun, as an adjective does."),

    q(9, "It is necessary for me to walk.", null, [
      w("Mihi", "dat", "ego", "I", "for me", "dat. sg."),
      w("ambulāre", "verb", "ambulō", "walk", "to walk", "infinitive"),
      w("necesse", "nom", "necesse", "necessary, inevitable", "necessary", "nom. sg."),
      w("est", "verb", "sum", "be", "it is", "3rd sg. pres.", { after: "." })],
      [["ego", 0, "nom. sg.", "asked", "<i>Ego</i> is “I”. “For me” is a dative: <i>mihi</i>."],
       ["ambulō", 1, "1st sg. pres.", "infinitive", "<i>Ambulō</i> is “I walk”. “To walk” is an infinitive: <i>ambulāre</i>."],
       ["erat", 3, "3rd sg. impf.", "tense", "<i>Erat</i> is “it was”. “It is” is <i>est</i>."]],
      null,
      "Romans might say <i>Mihi ambulāre necesse est</i>, or <i>Necesse est mihi ambulāre</i>.",
      [{ say: "Look at the verb. “It is”: now, or before?", eliminates: "tense" },
       { say: "“To walk” has no person and no time. Which form is that?" }],
      "<i>Necesse est</i> has a dative for the one who must act, <i>mihi</i>, and an infinitive for what must be done."),

    q(10, "It is right for you (sg.) to know the truth.", null, [
      w("Tē", "acc", "tū", "you", "for you (sg.)", "acc. sg."),
      w("vēritātem", "acc", "vēritās", "truth", "the truth", "acc. sg."),
      w("scīre", "verb", "sciō", "know", "to know", "infinitive"),
      w("oportet", "verb", "oportet", "it is proper, right, necessary", "it is right", "3rd sg. pres.", { after: "." })],
      [["tibi", 0, "dat. sg.", "asked", "<i>Tibi</i> is a dative. Beside <i>oportet</i> the one who should act is an accusative: <i>tē</i>."],
       ["scīs", 2, "2nd sg. pres.", "infinitive", "<i>Scīs</i> is “you (sg.) know”. “To know” is an infinitive: <i>scīre</i>."],
       ["oportuit", 3, "3rd sg. perf.", "tense", "<i>Oportuit</i> is “it was right”. “It is right” is <i>oportet</i>."]],
      null,
      "Romans might say <i>Tē vēritātem scīre oportet</i>, or <i>Oportet tē vēritātem scīre</i>.",
      [{ say: "Look at the verb. “It is right”: now, or over?", eliminates: "tense" },
       { say: "Who should know something? With <i>oportet</i> that person is the infinitive’s subject." }],
      "<i>Oportet</i> has an accusative and an infinitive: <i>tē scīre oportet</i>, “it is right that you (sg.) know”."),

    q(11, "The winds were attacking the old ship.", null, [
      w("Ventī", "nom", "ventus", "wind", "the winds", "nom. pl."),
      w("nāvem", "acc", "nāvis", "ship, boat", "ship", "acc. sg."),
      w("veterem", "acc", "vetus", "old", "old", "acc. sg.", { of: 1 }),
      w("oppugnābant", "verb", "oppugnō", "fight against, attack, assault", "(they) were attacking", "3rd pl. impf.", { after: "." })],
      [["veterēs", 2, "acc. pl.", "describes", "<i>Veterēs</i> is for several. Beside <i>nāvem</i>, one ship: <i>veterem</i>."],
       ["ventōs", 0, "acc. pl.", "who-whom", "<i>Ventōs</i> would be the ones attacked. The winds do it: <i>ventī</i>."],
       ["oppugnant", 3, "3rd pl. pres.", "tense", "<i>Oppugnant</i> is “are attacking”. “Were attacking” is <i>oppugnābant</i>."]],
      ["describes", "<i>Veterem</i> stands beside its noun: <i>nāvem veterem</i>."],
      "Romans usually put the verb last: <i>Ventī nāvem veterem oppugnābant</i>.",
      [{ say: "Look at the verb. “Were attacking”: which sign tells of the past?", eliminates: "tense" },
       { say: "Who attacks, and what is attacked? The one who does it is a nominative." }],
      "<i>Oppugnābant</i> has <i>pugnō</i>, “fight”, in it, with <i>ob</i> in front: to fight against something, so “attack”."),

    q(12, "They came for the sake of decorating the gate.", null, [
      w("Portae", "gen", "porta", "gate, entrance", "the gate", "gen. sg.", { of: 2 }),
      w("ōrnandae", "gen", "ōrnō", "equip, furnish, adorn", "decorating", "gen. sg. gerundive", { of: 0 }),
      w("causā", "abl", "causa", "cause, reason; case, situation", "for the sake of", "abl. sg."),
      w("vēnērunt", "verb", "veniō", "come", "they came", "3rd pl. perf.", { after: "." })],
      [["portam", 0, "acc. sg.", "asked", "<i>Portam</i> is an accusative. Before <i>causā</i> stands a genitive: <i>portae</i>."],
       ["ōrnandārum", 1, "gen. pl. gerundive", "describes", "<i>Ōrnandārum</i> is for several. Beside <i>portae</i>, one gate: <i>ōrnandae</i>."],
       ["veniunt", 3, "3rd pl. pres.", "tense", "<i>Veniunt</i> is “they come”. “They came” is <i>vēnērunt</i>."]],
      ["order", "<i>Causā</i> stands right after its genitive: <i>portae ōrnandae causā</i>."],
      "Romans usually put the verb last: <i>Portae ōrnandae causā vēnērunt</i>.",
      [{ say: "Look at the verb. “They came”: now, or over?", eliminates: "tense" },
       { say: "<i>Causā</i> has a genitive before it. Which word is “the gate” then?" }],
      "<i>Causā</i>, “for the sake of”, stands after its genitive. Here that is a noun with its gerundive: <i>portae ōrnandae</i>."),

    q(13, "The generous king is as it were a father to me.", null, [
      w("Rēx", "nom", "rēx", "king", "king", "nom. sg."),
      w("līberālis", "nom", "līberālis", "generous; decent, liberal", "generous", "nom. sg.", { of: 0 }),
      w("mihi", "dat", "ego", "I", "to me", "dat. sg."),
      w("quasi", null, "quasi", "as if, as it were", "as it were", "adverb"),
      w("pater", "nom", "pater", "father", "a father", "nom. sg."),
      w("est", "verb", "sum", "be", "is", "3rd sg. pres.", { after: "." })],
      [["mē", 2, "acc. sg.", "asked", "<i>Mē</i> is an object. “To me” is a dative: <i>mihi</i>."],
       ["patrem", 4, "acc. sg.", "who-whom", "<i>Patrem</i> is an accusative. With <i>est</i> it is a nominative: <i>pater</i>."],
       ["erat", 5, "3rd sg. impf.", "tense", "<i>Erat</i> is “was”. “Is” is <i>est</i>."]],
      ["describes", "<i>Līberālis</i> stands beside <i>rēx</i>, and <i>quasi</i> right before <i>pater</i>."],
      "Romans usually put the verb last: <i>Rēx līberālis mihi quasi pater est</i>.",
      [{ say: "Look at the verb. “Is”: now, or before?", eliminates: "tense" },
       { say: "To whom is the king like a father? “To me” is a dative." }],
      "<i>Quasi</i> stands right before the word it softens: not really a father, but <i>quasi pater</i>, “as it were a father”."),

    q(14, "They used to speak about freeing the animals.", null, [
      w("Dē", null, "dē", "concerning, about", "about", "preposition"),
      w("animālibus", "abl", "animal", "a living creature, animal", "the animals", "abl. pl."),
      w("līberandīs", "abl", "līberō", "free, liberate", "freeing", "abl. pl. gerundive", { of: 1 }),
      w("dīcēbant", "verb", "dīcō", "say, tell, speak", "they used to speak", "3rd pl. impf.", { after: "." })],
      [["animālia", 1, "acc. pl.", "asked", "<i>Animālia</i> is an accusative here. After <i>dē</i> stands an ablative: <i>animālibus</i>."],
       ["līberandō", 2, "abl. sg. gerundive", "describes", "<i>Līberandō</i> is for one. Beside <i>animālibus</i>, several: <i>līberandīs</i>."],
       ["dīcunt", 3, "3rd pl. pres.", "tense", "<i>Dīcunt</i> is “they speak”. “They used to speak” is <i>dīcēbant</i>."]],
      ["describes", "<i>Dē</i> stands first, then <i>animālibus</i> and <i>līberandīs</i> side by side."],
      "Romans usually put the verb last: <i>Dē animālibus līberandīs dīcēbant</i>.",
      [{ say: "Look at the verb. “Used to speak”: which sign has the Latin verb?", eliminates: "tense" },
       { say: "<i>Dē</i> takes an ablative. Which form of “freeing” agrees with the animals?" }],
      "After a preposition Latin takes the gerundive and lets it agree: <i>dē animālibus līberandīs</i>, never a gerund with an object."),

    q(15, "The hope of seeing the city helps me.", null, [
      w("Spēs", "nom", "spēs", "hope", "the hope", "nom. sg."),
      w("urbis", "gen", "urbs", "city", "the city", "gen. sg.", { of: 0 }),
      w("videndae", "gen", "videō", "see", "of seeing", "gen. sg. gerundive", { of: 1 }),
      w("mē", "acc", "ego", "I", "me", "acc. sg."),
      w("iuvat", "verb", "iuvō", "to help, aid, assist; please", "helps", "3rd sg. pres.", { after: "." })],
      [["videndārum", 2, "gen. pl. gerundive", "describes", "<i>Videndārum</i> is for several. Beside <i>urbis</i>, one city: <i>videndae</i>."],
       ["mihi", 3, "dat. sg.", "asked", "<i>Mihi</i> is a dative. <i>Iuvō</i> takes an accusative: <i>mē</i>."],
       ["iūvit", 4, "3rd sg. perf.", "tense", "<i>Iūvit</i> is “helped”. “Helps” is <i>iuvat</i>."]],
      ["describes", "<i>Videndae</i> stands beside its noun: <i>urbis videndae</i>."],
      "Romans usually put the verb last: <i>Spēs urbis videndae mē iuvat</i>.",
      [{ say: "Look at the verb. “Helps”: now, or over?", eliminates: "tense" },
       { say: "Hope of what? The city and the word for “seeing” are both genitives." }],
      "Latin says “the hope of the city to be seen”: <i>urbis videndae</i>. English says “the hope of seeing the city”.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["39l"] = {
    chapter: 39, grade: 9,
    method: [
      { title: "Choose the case", text: "“Of reading” is a genitive, “by reading” an ablative, and “to read”, an aim, is ad with an accusative." },
      { title: "Look for a noun", text: "“By reading books”: the noun takes the case, librīs, and the -nd- word agrees with it, legendīs." },
      { title: "Place causā", text: "“For the sake of” is causā. It stands after its genitive: portae ōrnandae causā." }
    ],
    files: [{
      id: "c39-lat", n: 15, title: "Say It in Latin",
      blurb: "Read the English, build the Latin: “You (sg.) learn by asking”.",
      briefing: [
        { mood: "wave", say: "Now the other way: a sentence in English, and Latin words to build it with. Some are traps." },
        { mood: "point", show: "recap", say: "My method: where English has “-ing” or “to”, I ask which case Latin wants. That decides the ending." },
        { mood: "think", say: "“By asking” is <i>rogandō</i>, “eager to return” is <i>redeundī cupidus</i>. The infinitive would be a trap in both." },
        { mood: "think", say: "“By teaching boys” has a noun, so both words take the ablative: <i>puerīs docendīs</i>. The second agrees with the first." },
        { mood: "search", say: "Let’s build some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "abl", text: "by asking: rogandō." },
        { k: "gen", text: "eager to return: redeundī cupidus." },
        { k: "acc", text: "to hear the story: ad fābulam audiendam." },
        { k: "gen", text: "for the sake of: a genitive and causā." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
