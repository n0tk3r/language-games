/*!
 * Case Detective: "Say It in English" for Wheelock's chapter 24 (8th grade, Latin II), add-on "24t" (2.27).
 *
 * This file is DATA ONLY. It sets window.CD_MORE["24t"] and has no other effect. The game loads it with the
 * files of chapter 24 (chapter 24's entry in js/courses.js names it in more) and adds its file after them.
 *
 * Strings named say / why and the clue texts may contain the inline tags <b>, <i> and <u> only. Everything
 * else is plain text: the file title and blurb, recap items, the method, the translation, the tiles, a word's
 * g, en and f.
 *
 * Shape: the file has the shape of the files of CD_DATA (see the header of js/data.js). Its questions are of
 * type "sentence" with kind "translate": the child reads the Latin and builds the English from word tiles.
 *   tiles        the right English, tile by tile, in order: { t: text, w: the index (or indexes) in words
 *                of the Latin word it reads }
 *   translation  the tiles as one sentence (a capital, the commas, the final mark); also: the same tiles in
 *                another right order
 *   decoys       wrong tiles { t, w, k, say }: each the reading a child gives one word when one point goes
 *                wrong; k is the slip (number, noun-number, person, tense, voice, preposition, meaning,
 *                participle, whose), say is what the Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right tiles stand in a wrong order
 * Each word has its dictionary meaning g (shown on a tap before the answer, so it never tells a form), its
 * meaning in this sentence en and its form f (both shown after the answer). A describing word has of, the
 * index of its noun in words.
 *
 * The ablative absolute is two words alone before their comma, first in the sentence: a noun and a participle
 * (signō audītō), two nouns (Caesare duce) or a noun and a describing word (caelō clārō). Each carries abs, the
 * index of the other; the participle or describing word also has of. The tiles read it word for word, "with
 * the signal" and "heard", and the smoother clause ("When the signal had been heard") stands in the why.
 *
 * The -ndus form with a form of sum is one verb in two words, as the perfect passive is: each carries pv, the
 * index of the other, and both carry the form ("3rd sg. pres. periphrastic") and the English of the pair ("has
 * to be read"); one tile reads both. The one who has to do it stands in the dative with no preposition, and
 * its tile says "by" (mihi: "by me").
 *
 * CD_MORE["24t"] = {
 *   chapter: 24, grade: 8,
 *   method: [{ title, text }],                                         // the method of the file below
 *   files: [
 *     c24-say  Say It in English: read the Latin as in the homework and build the English from word tiles;
 *              the ablative absolute with a perfect participle (signō audītō, fābulā nārrātā, vulnere vīsō,
 *              Carthāgine relictā), with a present participle (magistrā legente), of two nouns (Caesare duce)
 *              and with a describing word (caelō clārō); -ndus with est, erant and erit ("has to be", "had to
 *              be", "will have to be"); the dative of the doer (mihi, mīlitibus); the imperfect beside an
 *              absolute; ut with a plain verb; Carthāgō, fābula, imperātor, perfugium, serva, vulnus, posteā,
 *              ut, accipiō, nārrō, quaerō, rīdeō.
 *   ]
 * }
 *
 * Words: chapters 1 to 24 of the vocabulary file only. Every lemma is a headword of that file letter for
 * letter. Forms: the tenses met so far, active and passive, the participles, and -ndus with sum.
 */
(function (root) {
  "use strict";

  var TR_PROMPT = "What does it say? Tap the words in order.";

  /** a word: form, job (case key, "pred", "verb" or null), headword, dictionary meaning, meaning here, form */
  function w(form, job, lemma, g, en, f, extra) {
    var o = { w: form, r: job, lemma: lemma, g: g, en: en, f: f };
    if (extra) { for (var k in extra) { o[k] = extra[k]; } }
    return o;
  }
  /** a question: number, words, right tiles [[t, w]], the translation, its other orders, decoys [[t, w, k, say]],
      order [k, say], clues, why */
  function q(n, words, tiles, translation, also, decoys, order, clues, why) {
    var o = { id: "c24-say-" + n, type: "sentence", kind: "translate", shuffle: true, prompt: TR_PROMPT,
      words: words };
    o.tiles = tiles.map(function (x) { return { t: x[0], w: x[1] }; });
    o.translation = translation;
    if (also) { o.also = also; }
    o.decoys = decoys.map(function (x) { return { t: x[0], w: x[1], k: x[2], say: x[3] }; });
    o.order = { k: order[0], say: order[1] };
    o.clues = clues;
    o.why = why;
    return o;
  }
  /** the -ndus form and its form of sum: two words, one verb (i: the index of the -ndus form in words) */
  function nd(i, form, lemma, g, sum, en, f, after) {
    return [w(form, "verb", lemma, g, en, f, { pv: i + 1 }),
      w(sum, "verb", "sum", "be", en, f, { pv: i, of: i, after: after || "." })];
  }

  var QUESTIONS = [
    q(1, [
      w("Signō", "abl", "signum", "sign, signal", "with the signal", "abl. sg.", { abs: 1 }),
      w("audītō", "abl", "audiō", "hear, listen to", "heard", "abl. sg. perf. participle", { of: 0, abs: 0, after: "," }),
      w("mīlitēs", "nom", "mīles", "soldier", "the soldiers", "nom. pl."),
      w("cucurrērunt", "verb", "currō", "run, move quickly", "(they) ran", "3rd pl. perf.", { after: "." })],
      [["with the signal", 0], ["heard", 1], ["the soldiers", 2], ["ran", 3]],
      "With the signal heard, the soldiers ran.",
      null,
      [["having heard", 1, "participle", "<i>Audītō</i> is passive and goes with <i>signō</i>: the signal was heard. It never says “having heard”."],
       ["with the signals", 0, "noun-number", "<i>Signō</i>, with <b>-ō</b>, is one signal. More: <i>signīs</i>."],
       ["run", 3, "tense", "<i>Cucurrērunt</i>, with <b>-ērunt</b>, is done: ran. “Run”, now, would be <i>currunt</i>."]],
      ["order", "Start with the pair before the comma, <i>signō audītō</i>. Then who ran."],
      [{ say: "Look at the verb <i>cucurrērunt</i>: what does <b>-ērunt</b> say about the time?", eliminates: "tense" },
       { say: "<i>Audītō</i> agrees with <i>signō</i>: did the signal hear, or was it heard?" }],
      "<i>Signō audītō</i>, two ablatives before a comma, is an ablative absolute. Smoother: “When the signal had been heard”."),

    q(2, [
      w("Magistrā", "abl", "magister", "teacher", "with the teacher", "abl. sg.", { abs: 1 }),
      w("legente", "abl", "legō", "pick out, choose; read", "reading", "abl. sg. pres. participle", { of: 0, abs: 0, after: "," }),
      w("discipulī", "nom", "discipulus", "student, pupil", "the students", "nom. pl."),
      w("audiēbant", "verb", "audiō", "hear, listen to", "(they) were listening", "3rd pl. impf.", { after: "." })],
      [["with the teacher", 0], ["reading", 1], ["the students", 2], ["were listening", 3]],
      "With the teacher reading, the students were listening.",
      null,
      [["about to read", 1, "participle", "<i>Legente</i>, with <b>-nt-</b>, is “reading”, right then. “About to read” would be <i>lēctūrā</i>."],
       ["the student", 2, "noun-number", "<i>Discipulī</i> with <i>audiēbant</i> is several students. One: <i>discipulus</i>."],
       ["listen", 3, "tense", "<i>Audiēbant</i> has <b>-bā-</b>: “were listening”, in the past. “Listen” is <i>audiunt</i>."]],
      ["order", "Start with the pair before the comma, <i>magistrā legente</i>. Then the students."],
      [{ say: "Look at the verb <i>audiēbant</i>: what does <b>-bā-</b> say about the time?", eliminates: "tense" },
       { say: "<i>Legente</i> has <b>-nt-</b>: is the reading going on, or still to come?" }],
      "<i>Magistrā legente</i> is an ablative absolute, its participle in <b>-e</b>. Smoother: “While the teacher was reading”."),

    q(3, [
      w("Caesare", "abl", "Caesar", "Caesar", "with Caesar", "abl. sg.", { abs: 1 }),
      w("duce", "abl", "dux", "leader, guide", "as leader", "abl. sg.", { abs: 0, after: "," }),
      w("Rōma", "nom", "Rōma", "Rome", "Rome", "nom. sg."),
      w("valēbat", "verb", "valeō", "be strong, be well", "used to be strong", "3rd sg. impf.", { after: "." })],
      [["with Caesar", 0], ["as leader", 1], ["Rome", 2], ["used to be strong", 3]],
      "With Caesar as leader, Rome used to be strong.",
      null,
      [["by the leader", 1, "preposition", "<i>Duce</i> has no <i>ā</i>, so it is not “by the leader”. Beside <i>Caesare</i> it says what he was: “as leader”."],
       ["the Romans", 2, "lookalike", "<i>Rōma</i> is the city, Rome, and <i>valēbat</i> is for one. “The Romans” would be <i>Rōmānī</i>."],
       ["is strong", 3, "tense", "<i>Valēbat</i>, with <b>-bā-</b>, went on in the past: used to be strong. “Is strong” would be <i>valet</i>."]],
      ["order", "Start with the pair before the comma, <i>Caesare duce</i>. Then Rome and its verb."],
      [{ say: "Look at the verb <i>valēbat</i>: what does <b>-bā-</b> say about the time?", eliminates: "tense" },
       { say: "<i>Caesare duce</i>: two nouns in the ablative and no participle. What was Caesar?" }],
      "<i>Caesare duce</i> is an ablative absolute of two nouns: Latin has no participle for “being”. Smoother: “When Caesar was leader”."),

    q(4, [
      w("Liber", "nom", "liber", "book", "the book", "nom. sg."),
      w("mihi", "dat", "ego", "I", "by me", "dat. sg.")].concat(
      nd(2, "legendus", "legō", "pick out, choose; read", "est", "has to be read", "3rd sg. pres. periphrastic")),
      [["the book", 0], ["has to be read", [2, 3]], ["by me", 1]],
      "The book has to be read by me.",
      null,
      [["has been read", [2, 3], "tense", "“Has been read” would be <i>lēctus est</i>. <i>Legendus</i>, with <b>-nd-</b>, says what has to be done."],
       ["to me", 1, "preposition", "Beside <b>-ndus</b> and <i>est</i> the dative names the doer: <i>mihi</i> is “by me”, not “to me”."],
       ["the books", 0, "noun-number", "<i>Liber</i> is one book. More: <i>librī</i>, and then <i>legendī sunt</i>."]],
      ["order", "Start with the book, then what has to be done to it, then by whom: <i>mihi</i>."],
      [{ say: "Look at the verb: <i>legendus est</i>. <b>-nd-</b> with <i>est</i>: done already, or still to do?", eliminates: "tense" },
       { say: "<i>Mihi</i> is dative. Beside <b>-ndus</b> the dative is the one who has to do it." }],
      "<b>-ndus</b> with <i>est</i>: “has to be read”. The doer is a dative, <i>mihi</i>: “by me”. Smoother: “I have to read the book.”"),

    q(5, [
      w("Tum", null, "tum", "then, at that time", "then", "adverb"),
      w("fābulae", "nom", "fābula", "story, tale; play", "the stories", "nom. pl.")].concat(
      nd(2, "nārrandae", "nārrō", "tell, report, narrate", "erant", "(they) had to be told", "3rd pl. impf. periphrastic")),
      [["then", 0], ["the stories", 1], ["had to be told", [2, 3]]],
      "Then the stories had to be told.",
      ["The stories had to be told then."],
      [["had been told", [2, 3], "tense", "“Had been told” would be <i>nārrātae erant</i>. <i>Nārrandae</i>, with <b>-nd-</b>, says what had to be done."],
       ["the story", 1, "noun-number", "<i>Fābulae</i> with <i>erant</i> is several stories. One: <i>fābula nārranda erat</i>."],
       ["of the story", 1, "whose", "<i>Fābulae</i> could be “of the story”, but <i>nārrandae erant</i> needs a subject: the stories."]],
      ["order", "<i>Tum</i>, “then”, may come first or last. Put the stories before the verb."],
      [{ say: "Look at the verb: <i>nārrandae erant</i>. <b>-nd-</b>, not <b>-t-</b>: done already, or still to be done?", eliminates: "tense" },
       { say: "<i>Fābulae</i> with <i>erant</i>: one story, or several?" }],
      "<b>-ndae</b> with <i>erant</i>: “had to be told”. With <b>-t-</b>, <i>nārrātae erant</i>, it would be “had been told”."),

    q(6, [
      w("Fābulā", "abl", "fābula", "story, tale; play", "with the story", "abl. sg.", { abs: 1 }),
      w("nārrātā", "abl", "nārrō", "tell, report, narrate", "told", "abl. sg. perf. participle", { of: 0, abs: 0, after: "," }),
      w("puerī", "nom", "puer", "boy", "the boys", "nom. pl."),
      w("rīsērunt", "verb", "rīdeō", "laugh, laugh at", "(they) laughed", "3rd pl. perf.", { after: "." })],
      [["with the story", 0], ["told", 1], ["the boys", 2], ["laughed", 3]],
      "With the story told, the boys laughed.",
      null,
      [["telling", 1, "participle", "<i>Nārrātā</i>, with <b>-t-</b>, is “told”: done to the story. “Telling” would be <i>nārrante</i>."],
       ["of the boy", 2, "whose", "<i>Puerī</i> could be “of the boy”, but <i>rīsērunt</i> needs a subject: the boys."],
       ["laugh", 3, "tense", "<i>Rīsērunt</i>, with <b>-ērunt</b>, is done: laughed. “Laugh”, now, would be <i>rīdent</i>."]],
      ["order", "Start with the pair before the comma, <i>fābulā nārrātā</i>. Then who laughed."],
      [{ say: "Look at the verb <i>rīsērunt</i>: what does <b>-ērunt</b> say about the time?", eliminates: "tense" },
       { say: "<i>Fābulā</i> has a long <b>-ā</b>, as <i>nārrātā</i> does: which case is that?" }],
      "<i>Fābulā nārrātā</i>, both with long <b>-ā</b>, is an ablative absolute. Smoother: “When the story had been told”."),

    q(7, [
      w("Posteā", null, "posteā", "afterwards", "afterwards", "adverb"),
      w("perfugium", "nom", "perfugium", "refuge, shelter", "a refuge", "nom. sg.")].concat(
      nd(2, "quaerendum", "quaerō", "seek, look for; ask", "erit", "will have to be sought", "3rd sg. fut. periphrastic")),
      [["afterwards", 0], ["a refuge", 1], ["will have to be sought", [2, 3]]],
      "Afterwards a refuge will have to be sought.",
      ["A refuge will have to be sought afterwards."],
      [["has to be sought", [2, 3], "tense", "<i>Erit</i> is “will be”: later. “Has to be sought”, now, would be <i>quaerendum est</i>."],
       ["before", 0, "meaning", "<i>Posteā</i> holds <i>post</i>, “after”: afterwards. “Before” would be <i>ante</i>."],
       ["refuges", 1, "noun-number", "<i>Perfugium</i>, with <b>-um</b>, is one refuge. More: <i>perfugia</i>, and then <i>quaerenda erunt</i>."]],
      ["order", "<i>Posteā</i>, “afterwards”, may come first or last. Put the refuge before the verb."],
      [{ say: "Look at the verb: <i>quaerendum erit</i>. <i>Erit</i> is “will be”: now, or later?", eliminates: "tense" },
       { say: "<i>Posteā</i> holds <i>post</i>, “after”. Before, or afterwards?" }],
      "<b>-ndum</b> with <i>erit</i>: “will have to be sought”, later. It is neuter because <i>perfugium</i> is."),

    q(8, [
      w("Caelō", "abl", "caelum", "sky, heaven", "with the sky", "abl. sg.", { abs: 1 }),
      w("clārō", "abl", "clārus", "clear, bright; famous", "clear", "abl. sg.", { of: 0, abs: 0, after: "," }),
      w("agricolae", "nom", "agricola", "farmer", "the farmers", "nom. pl."),
      w("labōrābant", "verb", "labōrō", "work, labor", "(they) used to work", "3rd pl. impf.", { after: "." })],
      [["with the sky", 0], ["clear", 1], ["the farmers", 2], ["used to work", 3]],
      "With the sky clear, the farmers used to work.",
      null,
      [["famous", 1, "meaning", "<i>Clārus</i> can mean “famous”, but of a sky it is “clear”, “bright”."],
       ["of the farmer", 2, "whose", "<i>Agricolae</i> could be “of the farmer”, but <i>labōrābant</i> needs a subject: the farmers."],
       ["work", 3, "tense", "<i>Labōrābant</i> has <b>-bā-</b>: “used to work”, in the past. “Work” is <i>labōrant</i>."]],
      ["order", "Start with the pair before the comma, <i>caelō clārō</i>. Then the farmers."],
      [{ say: "Look at the verb <i>labōrābant</i>: what does <b>-bā-</b> say about the time?", eliminates: "tense" },
       { say: "<i>Caelō clārō</i> stands alone before the comma, a pair: what was the sky like?" }],
      "<i>Caelō clārō</i> is an ablative absolute of a noun and a describing word. Smoother: “When the sky was clear”."),

    q(9, [
      w("Imperātor", "nom", "imperātor", "general, emperor", "the general", "nom. sg."),
      w("mīlitibus", "dat", "mīles", "soldier", "by the soldiers", "dat. pl.")].concat(
      nd(2, "audiendus", "audiō", "hear, listen to", "est", "has to be heard", "3rd sg. pres. periphrastic")),
      [["the general", 0], ["has to be heard", [2, 3]], ["by the soldiers", 1]],
      "The general has to be heard by the soldiers.",
      null,
      [["has to hear", [2, 3], "voice", "<i>Audiendus</i> is passive: the general has to be heard. The soldiers do the hearing."],
       ["to the soldiers", 1, "preposition", "Beside <b>-ndus</b> and <i>est</i> the dative names the doers: <i>mīlitibus</i> is “by the soldiers”."],
       ["by the soldier", 1, "noun-number", "<i>Mīlitibus</i>, with <b>-ibus</b>, is several soldiers. One: <i>mīlitī</i>."]],
      ["order", "Start with the general, then what has to be done, then by whom: <i>mīlitibus</i>."],
      [{ say: "Look at the verb: <i>audiendus est</i>. Does the general hear, or does he have to be heard?", eliminates: "voice" },
       { say: "<i>Mīlitibus</i> ends in <b>-ibus</b>: one soldier, or several?" }],
      "<b>-ndus</b> with <i>est</i>: “has to be heard”. The dative <i>mīlitibus</i> names the doers. Smoother: “The soldiers have to hear the general.”"),

    q(10, [
      w("Vulnere", "abl", "vulnus", "wound", "with the wound", "abl. sg.", { abs: 1 }),
      w("vīsō", "abl", "videō", "see; observe, understand", "seen", "abl. sg. perf. participle", { of: 0, abs: 0, after: "," }),
      w("medica", "nom", "medicus", "doctor, physician", "the doctor", "nom. sg."),
      w("vēnit", "verb", "veniō", "come", "came", "3rd sg. perf.", { after: "." })],
      [["with the wound", 0], ["seen", 1], ["the doctor", 2], ["came", 3]],
      "With the wound seen, the doctor came.",
      null,
      [["having seen", 1, "participle", "<i>Vīsō</i> is passive, with <i>vulnere</i>: the wound was seen. It never says “having seen”."],
       ["the doctors", 2, "noun-number", "<i>Medica</i>, with <b>-a</b>, is one doctor. More: <i>medicae</i>."],
       ["comes", 3, "tense", "<i>Vēnit</i>, with long <b>ē</b>, is done: came. “Comes”, now, would be <i>venit</i>, with short <b>e</b>."]],
      ["order", "Start with the pair before the comma, <i>vulnere vīsō</i>. Then who came."],
      [{ say: "Look at the verb <i>vēnit</i>: the long <b>ē</b> marks the perfect. Now, or done?", eliminates: "tense" },
       { say: "<i>Vīsō</i> agrees with <i>vulnere</i>, not with <i>medica</i>: what was seen?" }],
      "<i>Vulnere vīsō</i> is an ablative absolute: two endings, one case. Smoother: “When the wound had been seen”."),

    q(11, [
      w("Carthāgine", "abl", "Carthāgō", "Carthage", "with Carthage", "abl. sg.", { abs: 1 }),
      w("relictā", "abl", "relinquō", "leave behind, leave, abandon", "left behind", "abl. sg. perf. participle", { of: 0, abs: 0, after: "," }),
      w("nautae", "nom", "nauta", "sailor", "the sailors", "nom. pl."),
      w("nāvigābant", "verb", "nāvigō", "sail, navigate", "(they) were sailing", "3rd pl. impf.", { after: "." })],
      [["with Carthage", 0], ["left behind", 1], ["the sailors", 2], ["were sailing", 3]],
      "With Carthage left behind, the sailors were sailing.",
      null,
      [["leaving behind", 1, "participle", "<i>Relictā</i> is passive: Carthage was left behind. “Leaving behind” would be <i>relinquente</i>."],
       ["the sailor", 2, "noun-number", "<i>Nautae</i> with <i>nāvigābant</i> is several sailors. One: <i>nauta</i>."],
       ["sail", 3, "tense", "<i>Nāvigābant</i>, with <b>-bā-</b>, was going on: were sailing. “Sail”, now, would be <i>nāvigant</i>."]],
      ["order", "Start with the pair before the comma, <i>Carthāgine relictā</i>. Then the sailors."],
      [{ say: "Look at the verb <i>nāvigābant</i>: what does <b>-bā-</b> say about the time?", eliminates: "tense" },
       { say: "<i>Relictā</i> agrees with <i>Carthāgine</i>: two endings, one case. What was left behind?" }],
      "<i>Carthāgine relictā</i> is an ablative absolute: <b>-e</b> and <b>-ā</b>, both ablative. Smoother: “After Carthage was left behind”."),

    q(12, [
      w("Ut", null, "ut", "as, just as, when", "as", "conjunction"),
      w("dīxī", "verb", "dīcō", "say, tell, speak", "I said", "1st sg. perf.", { after: "," }),
      w("serva", "nom", "serva", "slave (f.)", "the slave", "nom. sg."),
      w("dōnum", "acc", "dōnum", "gift, present", "the gift", "acc. sg."),
      w("accēpit", "verb", "accipiō", "take, receive, accept", "received", "3rd sg. perf.", { after: "." })],
      [["as", 0], ["I said", 1], ["the slave", 2], ["received", 4], ["the gift", 3]],
      "As I said, the slave received the gift.",
      ["The slave received the gift, as I said."],
      [["you (sg.) said", 1, "person", "<i>Dīxī</i> ends in <b>-ī</b>: I said. “You (sg.) said” would be <i>dīxistī</i>."],
       ["the gifts", 3, "noun-number", "<i>Dōnum</i>, with <b>-um</b>, is one gift. More: <i>dōna</i>."],
       ["receives", 4, "tense", "<i>Accēpit</i>, with long <b>ē</b>, is done: received. “Receives”, now, would be <i>accipit</i>."]],
      ["order", "<i>Ut dīxī</i>, “as I said”, stays together, first or last. Then who received what."],
      [{ say: "Look at the verb <i>accēpit</i>: the long <b>ē</b> marks the perfect. Now, or done?", eliminates: "tense" },
       { say: "<i>Dīxī</i> ends in <b>-ī</b>: who said it?" }],
      "<i>Ut</i> with a plain verb is “as”: <i>ut dīxī</i>, as I said. <i>Accēpit</i>, with long <b>ē</b>, is the perfect of <i>accipiō</i>.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["24t"] = {
    chapter: 24, grade: 8,
    method: [
      { title: "Read the verb", text: "Find the verb with a person first: who acts, one or more, and when." },
      { title: "A pair in front?", text: "Two ablatives alone before a comma: say “with” and read the pair word for word." },
      { title: "-ndus with sum?", text: "-ndus with est, erat or erit: has to be, had to be, will have to be. A dative beside it: by." }
    ],
    files: [{
      id: "c24-say", n: 12, title: "Say It in English",
      blurb: "Read the Latin, build the English: “with the story told”, “has to be read”.",
      briefing: [
        { mood: "wave", say: "A sentence in Latin, and English words to build it with. Some of the words are traps." },
        { mood: "point", show: "recap", say: "My method: the verb with a person first. Then look in front of the comma: two ablatives alone are a pair." },
        { mood: "think", say: "Read the pair word for word: <i>signō audītō</i>, with the signal heard. The smoother English comes after your answer." },
        { mood: "think", say: "<b>-ndus</b> with a form of <i>sum</i> is one verb: <i>legendus est</i>, has to be read. A dative beside it is the doer: <i>mihi</i>, by me." },
        { mood: "search", say: "Let’s read some sentences. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "abl", text: "signō audītō: with the signal heard." },
        { k: "verb", text: "legendus est: has to be read." },
        { k: "dat", text: "mihi beside -ndus: by me." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
