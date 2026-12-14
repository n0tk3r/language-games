/*!
 * Case Detective: "Say It in Latin" for Wheelock's chapter 6 (6th grade, Latin IA), add-on "6l".
 *
 * This file is DATA ONLY. It sets window.CD_MORE["6l"] and has no other effect. The game loads it with the
 * files of chapter 6 (chapter 6's entry in js/courses.js names it in more) and adds its file after them: the
 * file comes after the chapter's own files and "Say It in English" ("6t").
 *
 * Strings named say / why / usual and the clue texts may contain the inline tags <b>, <i> and <u> only.
 * Everything else is plain text: the file title and blurb, recap items, the method, the English to translate,
 * the decoy tiles, a word's g, en and f.
 *
 * Shape: the file has the shape of the files of CD_DATA (see the header of js/data.js). Its questions are of
 * type "sentence" with kind "translate" and to "la": an English phrase or sentence (translation) and a tray of
 * Latin word tiles.
 *   words        the right Latin in its usual order, one tile a word; each word has its dictionary meaning g,
 *                its meaning here en and its form f; a describing word has of, the index of its noun in words
 *                (for a word after sum, its subject); the job "pred" is chapter 6's own; a word written with
 *                -que has que: true (its lemma is the word's own)
 *   case         a phrase only: the case its English asks (a phrase is nominative unless the English says
 *                otherwise)
 *   decoys       wrong tiles { t, w, f, k, say, lemma? }: a real Latin form that a child writes for the word w
 *                when one point goes wrong; f is its form, lemma its headword where it is another word (liber
 *                and līber; ibi, an adverb, for ubi); k is the slip (number, tense, person, infinitive, lookalike,
 *                predicate, gender, rhyme, preposition, asked, who-whom, noun-number), say is what the
 *                Inspector says when it is on the line
 *   order        { k, say }: what the Inspector says when the right words break the order rule (left out where
 *                every order is right); usual: why Romans would put the words as in words
 *
 * CD_MORE["6l"] = {
 *   chapter: 6, grade: 6,
 *   method: [{ title, text }],          // the method of the file below
 *   wordList: { groups: [{ title, items: [{ la, note?, en }] }] },   // only the entries chapter 6's list lacks
 *   files: [
 *     c6-lat  Say It in Latin: read the English as on the class's quizzes and build the Latin from word
 *             tiles; sum and possum in three tenses; an infinitive after possum and dēbeō; after sum, the
 *             word that says what the subject is stays nominative; liber "book" and līber "free"; -que "and".
 *   ]
 * }
 *
 * Words: chapters 1 to 6 of the vocabulary file only. Every lemma is a headword of that file letter for letter.
 * Forms: the present, imperfect and future of the first and second conjugations, of sum and of possum; the
 * present infinitive; the first and second declensions.
 * (2.13.2) Sentence c6-lat-13 uses a word of the chapter that no question used before: perpetuus.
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
    var o = { id: "c6-lat-" + n, type: "sentence", kind: "translate", to: "la", shuffle: true, prompt: LA_PROMPT,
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
    q(1, "your (pl.) daughters", "nom", [
      w("fīliae", "nom", "fīlia", "daughter", "daughters", "nom. pl."),
      w("vestrae", "nom", "vester", "your, yours", "your (pl.)", "nom. pl.", { of: 0 })],
      [["fīliās", 0, "acc. pl.", "asked", "With nothing to say otherwise, a phrase is nominative: <i>fīliae</i>, not <i>fīliās</i>."],
       ["vestrī", 1, "nom. pl.", "gender", "Daughters are feminine, so “your” is too: <i>vestrae</i>, not <i>vestrī</i>."]],
      null,
      "Romans usually put <i>vestrae</i> after its noun: <i>fīliae vestrae</i>.",
      [{ say: "No “of” and no “to”: the phrase is nominative. Which case ending for more than one?", eliminates: "asked" },
       { say: "Daughters: masculine or feminine? “Your” follows that." }],
      "“Daughters” is nominative plural: <i>fīliae</i>. “Your (pl.)” is <i>vester</i>, and here feminine: <i>vestrae</i>."),

    q(2, "We used to call the poet and the sailor.", null, [
      w("Poētam", "acc", "poēta", "poet", "the poet", "acc. sg."),
      w("nautamque", "acc", "nauta", "sailor", "and the sailor", "acc. sg.", { que: true }),
      w("vocābāmus", "verb", "vocō", "call, summon", "we used to call", "1st pl. impf.", { after: "." })],
      [["vocābimus", 2, "1st pl. fut.", "tense", "“Used to” is the imperfect, <b>-bā-</b>: <i>vocābāmus</i>. <i>Vocābimus</i>, with <b>-bi-</b>, is “we will call”."],
       ["vocābant", 2, "3rd pl. impf.", "person", "<i>Vocābant</i> is “they used to call”. “We” takes <b>-mus</b>: <i>vocābāmus</i>."],
       ["nautaque", 1, "nom. sg.", "who-whom", "<i>Nauta</i> has a subject’s ending. The sailor gets called too: he needs the object’s ending, <i>nautam</i>, and then <b>-que</b>."]],
      ["order", "<b>-que</b> joins <i>nautam</i> to the word right before it: <i>poētam nautamque</i>, the poet and the sailor."],
      "Romans usually put the verb last: <i>poētam nautamque vocābāmus</i>.",
      [{ say: "“We used to”: which ending says “we”, and which sign says “used to”?", eliminates: "person" },
       { say: "The poet and the sailor both get called. Which ending, and where does <b>-que</b> go?" }],
      "“We used to call” is <i>vocābāmus</i>: <b>-bā-</b> and <b>-mus</b>. Both get called: <i>poētam nautamque</i>, <b>-que</b> “and”."),

    q(3, "of the second book", "gen", [
      w("librī", "gen", "liber", "book", "of the book", "gen. sg."),
      w("secundī", "gen", "secundus", "second; favorable", "second", "gen. sg.", { of: 0 })],
      [["līberī", 0, "gen. sg.", "lookalike", "<i>Līberī</i>, with a long <b>ī</b> and its <b>e</b>, means “free”. A book is <i>liber</i>: <i>librī</i>.", "līber"],
       ["secundae", 1, "gen. sg.", "gender", "<i>Liber</i> is masculine, so “second” is too: <i>secundī</i>, not <i>secundae</i>."],
       ["librōrum", 0, "gen. pl.", "noun-number", "<i>Librōrum</i> is “of the books”, more than one. One book: <i>librī</i>."]],
      null,
      "Romans usually put <i>secundī</i> after its noun: <i>librī secundī</i>.",
      [{ say: "“Of the book” is one book: which case says “of”, and which ending for one?", eliminates: "noun-number" },
       { say: "“Book” or “free”? And is <i>liber</i> masculine or feminine?" }],
      "“Of” is the genitive: <i>librī</i>, short <b>i</b>, a book. <i>Liber</i> is masculine, so “second” is <i>secundī</i>."),

    q(4, "The tyrant used to be bad.", null, [
      w("Tyrannus", "nom", "tyrannus", "tyrant, absolute ruler", "the tyrant", "nom. sg."),
      w("malus", "pred", "malus", "bad, wicked", "bad", "nom. sg.", { of: 0 }),
      w("erat", "verb", "sum", "be, exist", "used to be", "3rd sg. impf.", { after: "." })],
      [["malum", 1, "acc. sg.", "predicate", "<i>Malum</i> has the object’s ending, and <i>erat</i> takes no object. What the tyrant was stays nominative: <i>malus</i>."],
       ["erit", 2, "3rd sg. fut.", "tense", "“Used to be” is the past: <i>erat</i>, with <b>-a-</b>. <i>Erit</i> is “will be”."],
       ["erant", 2, "3rd pl. impf.", "number", "<i>Erant</i> is “they used to be”. One tyrant: <i>erat</i>, with <b>-t</b>."]],
      null,
      "Romans often put <i>erat</i> last, and often before the word that says what the tyrant was.",
      [{ say: "“The tyrant used to be”: one, and in the past. Which form of the verb <i>sum</i>?", eliminates: "tense" },
       { say: "After a form of <i>sum</i>, the word that says what he was: which case?" }],
      "“The tyrant” is the subject: <i>Tyrannus</i>, with <i>erat</i>, “used to be”. “Bad” says what he was: nominative, <i>malus</i>."),

    q(5, "without your (sg.) book", "abl", [
      w("sine", null, "sine", "without", "without", "preposition"),
      w("librō", "abl", "liber", "book", "book", "abl. sg."),
      w("tuō", "abl", "tuus", "your", "your (sg.)", "abl. sg.", { of: 1 })],
      [["librum", 1, "acc. sg.", "preposition", "<i>Sine</i> takes the ablative: <i>librō</i>, not <i>librum</i>."],
       ["līberō", 1, "abl. sg.", "lookalike", "<i>Līberō</i>, with a long <b>ī</b>, means “free”. A book is <i>liber</i>: <i>librō</i>.", "līber"],
       ["tuā", 2, "abl. sg.", "gender", "<i>Liber</i> is masculine, so “your” is too: <i>tuō</i>, not <i>tuā</i>."]],
      ["preposition", "<i>Sine</i> stands right before its noun and the noun’s describing word: <i>sine librō tuō</i>."],
      "Romans usually put <i>tuō</i> after its noun: <i>librō tuō</i>.",
      [{ say: "“Without” is <i>sine</i>. Which case comes after it?", eliminates: "preposition" },
       { say: "“Book” or “free”? And is <i>liber</i> masculine or feminine?" }],
      "<i>Sine</i> takes the ablative: <i>librō</i>, short <b>i</b>, a book. “Your (sg.)” is <i>tuus</i>: <i>tuō</i>."),

    q(6, "O boys, you (pl.) will be free.", null, [
      w("Ō", null, "Ō", "O!, Oh!", "O", "interjection"),
      w("puerī", "voc", "puer", "boy", "boys", "voc. pl.", { after: "," }),
      w("līberī", "pred", "līber", "free", "free", "nom. pl."),
      w("eritis", "verb", "sum", "be, exist", "you (pl.) will be", "2nd pl. fut.", { after: "." })],
      [["librī", 2, "nom. pl.", "lookalike", "<i>Librī</i> are books. “Free” is <i>līber</i>, with a long <b>ī</b> and its <b>e</b>: <i>līberī</i>.", "liber"],
       ["līberōs", 2, "acc. pl.", "predicate", "<i>Līberōs</i> has the object’s ending, and <i>eritis</i> takes no object. What you (pl.) will be stays nominative: <i>līberī</i>."],
       ["erātis", 3, "2nd pl. impf.", "tense", "“Will be” is the future: <i>eritis</i>, with <b>-i-</b>. <i>Erātis</i> is “you (pl.) were”."],
       ["eris", 3, "2nd sg. fut.", "number", "<i>Eris</i> is “you (sg.) will be”. The boys are more than one: <i>eritis</i>."]],
      ["address", "<i>Ō</i> goes right before <i>puerī</i>, and <i>Ō puerī</i> stays whole, before or after <i>līberī eritis</i>."],
      "Romans usually put the person called first, and the verb last: <i>līberī eritis</i>.",
      [{ say: "“You (pl.) will be”: which ending says “you (pl.)”, and which form of <i>sum</i> says “will be”?", eliminates: "tense" },
       { say: "After “will be”, the word that says what you (pl.) will be: which case?" }],
      "“You (pl.) will be” is <i>eritis</i>. What the boys will be stays nominative: <i>līberī</i>, long <b>ī</b>, free."),

    q(7, "The girl can see the gate.", null, [
      w("Puella", "nom", "puella", "girl", "the girl", "nom. sg."),
      w("portam", "acc", "porta", "gate, entrance", "the gate", "acc. sg."),
      w("vidēre", "verb", "videō", "see", "see", "infinitive"),
      w("potest", "verb", "possum", "be able, can", "can", "3rd sg. pres.", { after: "." })],
      [["videt", 2, "3rd sg. pres.", "infinitive", "<i>Videt</i> is “she sees”. <i>Potest</i> needs the infinitive, “see”: <i>vidēre</i>, with <b>-re</b>."],
       ["possunt", 3, "3rd pl. pres.", "number", "<i>Possunt</i> is “they can”. One girl can: <i>potest</i>."],
       ["poterat", 3, "3rd sg. impf.", "tense", "<i>Poterat</i> is “could”, the past. “Can” is now: <i>potest</i>."]],
      null,
      "Romans usually put the verb last: <i>vidēre potest</i>.",
      [{ say: "“The girl can”: one, and now. Which form of the verb <i>possum</i>?", eliminates: "tense" },
       { say: "After “can”, the second verb: which form, with <b>-re</b>?" }],
      "“The girl” is one: <i>Puella</i>, with <i>potest</i>, “can”. What she can do: <i>vidēre</i>, the infinitive."),

    q(8, "The boys will be good poets.", null, [
      w("Puerī", "nom", "puer", "boy", "the boys", "nom. pl."),
      w("poētae", "pred", "poēta", "poet", "poets", "nom. pl."),
      w("bonī", "pred", "bonus", "good, kind", "good", "nom. pl.", { of: 1 }),
      w("erunt", "verb", "sum", "be, exist", "(they) will be", "3rd pl. fut.", { after: "." })],
      [["poētās", 1, "acc. pl.", "predicate", "<i>Poētās</i> has the object’s ending, and <i>erunt</i> takes no object. What the boys will be stays nominative: <i>poētae</i>."],
       ["bonae", 2, "nom. pl.", "rhyme", "<i>Poētae</i> ends in <b>-ae</b>, but it is masculine. Its describing word takes <b>-ī</b>: <i>bonī</i>."],
       ["erant", 3, "3rd pl. impf.", "tense", "“Will be” is the future: <i>erunt</i>, with <b>-u-</b>. <i>Erant</i>, with <b>-a-</b>, is “were”."]],
      ["predicate", "Say who first: <i>Puerī</i>. Then what they will be: <i>poētae bonī</i>."],
      "Romans often put <i>erunt</i> last, and often before the words that say what the boys will be.",
      [{ say: "“Will be” for more than one: <i>erunt</i> or <i>erant</i>? Look at the verb’s middle.", eliminates: "tense" },
       { say: "<i>Poēta</i> ends in -a. Is it masculine or feminine?" }],
      "“The boys” are the subject: <i>Puerī</i>, with <i>erunt</i>. What they will be stays nominative: <i>poētae bonī</i>."),

    q(9, "Now we can stay there.", null, [
      w("Nunc", null, "nunc", "now", "now", "adverb"),
      w("ibi", null, "ibi", "there", "there", "adverb"),
      w("manēre", "verb", "maneō", "remain, stay", "stay", "infinitive"),
      w("possumus", "verb", "possum", "be able, can", "we can", "1st pl. pres.", { after: "." })],
      [["manēmus", 2, "1st pl. pres.", "infinitive", "<i>Manēmus</i> is “we stay”. <i>Possumus</i> needs the infinitive, “stay”: <i>manēre</i>, with <b>-re</b>."],
       ["poterāmus", 3, "1st pl. impf.", "tense", "<i>Poterāmus</i> is “we could”, the past. “Can” is now: <i>possumus</i>."],
       ["possunt", 3, "3rd pl. pres.", "person", "<i>Possunt</i> is “they can”. “We” takes <b>-mus</b>: <i>possumus</i>."]],
      null,
      "Romans usually put the verb last: <i>manēre possumus</i>.",
      [{ say: "“We can”: which ending says “we”? And is it now or in the past?", eliminates: "tense" },
       { say: "After “can”, the second verb: which form, with <b>-re</b>?" }],
      "“We can” is <i>possumus</i>, now. What we can do: <i>manēre</i>, the infinitive. “There” is <i>ibi</i>."),

    q(10, "You (sg.) ought to save your (sg.) books.", null, [
      w("Librōs", "acc", "liber", "book", "books", "acc. pl."),
      w("tuōs", "acc", "tuus", "your", "your (sg.)", "acc. pl.", { of: 0 }),
      w("servāre", "verb", "servō", "save, guard", "to save", "infinitive"),
      w("dēbēs", "verb", "dēbeō", "ought, must", "you (sg.) ought", "2nd sg. pres.", { after: "." })],
      [["servās", 2, "2nd sg. pres.", "infinitive", "<i>Servās</i> is “you (sg.) save”. <i>Dēbēs</i> needs the infinitive, “to save”: <i>servāre</i>, with <b>-re</b>."],
       ["dēbētis", 3, "2nd pl. pres.", "number", "<i>Dēbētis</i> is “you (pl.) ought”. One person, “you (sg.)”, takes <b>-s</b>: <i>dēbēs</i>."],
       ["līberōs", 0, "acc. pl.", "lookalike", "<i>Līberōs</i>, with a long <b>ī</b>, means “free”. Books are <i>librōs</i>.", "līber"]],
      ["describes", "<i>Tuōs</i> belongs to <i>Librōs</i>: keep the two side by side."],
      "Romans usually put <i>tuōs</i> after its noun, and the verb last.",
      [{ say: "“You (sg.) ought”: which ending says “you (sg.)”?", eliminates: "number" },
       { say: "After “ought”, “to save”: which form, with <b>-re</b>?" }],
      "“You (sg.) ought” is <i>dēbēs</i>, and “to save” the infinitive, <i>servāre</i>. “Your (sg.) books”: <i>Librōs tuōs</i>."),

    q(11, "Where were your (pl.) books yesterday?", null, [
      w("Ubi", null, "ubi", "where, when", "where", "adverb"),
      w("librī", "nom", "liber", "book", "books", "nom. pl."),
      w("vestrī", "nom", "vester", "your, yours", "your (pl.)", "nom. pl.", { of: 1 }),
      w("herī", null, "herī", "yesterday", "yesterday", "adverb"),
      w("erant", "verb", "sum", "be, exist", "(they) were", "3rd pl. impf.", { after: "?" })],
      [["līberī", 1, "nom. pl.", "lookalike", "<i>Līberī</i>, with a long <b>ī</b>, means “free”. Books are <i>librī</i>.", "līber"],
       ["erunt", 4, "3rd pl. fut.", "tense", "“Were” is the past: <i>erant</i>, with <b>-a-</b>. <i>Erunt</i>, with <b>-u-</b>, is “will be”."],
       ["erat", 4, "3rd sg. impf.", "number", "<i>Erat</i> is “was”, for one. The books are more than one: <i>erant</i>."],
       ["ibi", 0, "adverb", "lookalike", "<i>Ibi</i>, with <b>i</b>, means “there”. “Where” asks a question: <i>ubi</i>, with <b>u</b>.", "ibi"]],
      ["order", "<i>Ubi</i> asks the question, so it comes first, and <i>vestrī</i> stays beside <i>librī</i>. The rest may move."],
      "Romans usually start with <i>Ubi</i> and put the verb last.",
      [{ say: "“Were” for more than one: <i>erant</i> or <i>erunt</i>? Look at the verb’s middle.", eliminates: "tense" },
       { say: "“Books” or “free”? And <i>ubi</i> or <i>ibi</i>? Look at the vowels." }],
      "<i>Ubi</i> asks where. The books are the subject: <i>librī vestrī</i>, with <i>erant</i>, “were”."),

    q(12, "The farmer ought to praise the good girls.", null, [
      w("Agricola", "nom", "agricola", "farmer", "the farmer", "nom. sg."),
      w("puellās", "acc", "puella", "girl", "the girls", "acc. pl."),
      w("bonās", "acc", "bonus", "good, kind", "good", "acc. pl.", { of: 1 }),
      w("laudāre", "verb", "laudō", "praise", "to praise", "infinitive"),
      w("dēbet", "verb", "dēbeō", "ought, must", "ought", "3rd sg. pres.", { after: "." })],
      [["laudat", 3, "3rd sg. pres.", "infinitive", "<i>Laudat</i> is “he praises”. <i>Dēbet</i> needs the infinitive, “to praise”: <i>laudāre</i>, with <b>-re</b>."],
       ["dēbent", 4, "3rd pl. pres.", "number", "<i>Dēbent</i> is “they ought”. One farmer: <i>dēbet</i>, with <b>-t</b>."],
       ["puellae", 1, "nom. pl.", "who-whom", "The girls get the praise: they need the object’s ending, <i>puellās</i>. <i>Puellae</i> has a subject’s ending."],
       ["bonae", 2, "nom. pl.", "who-whom", "The good girls get the praise, so “good” takes the object’s ending too: <i>bonās</i>, like <i>puellās</i>."]],
      ["describes", "<i>Bonās</i> belongs to <i>puellās</i>: keep the two side by side."],
      "Romans usually put <i>bonās</i> after its noun, and the verb last.",
      [{ say: "“The farmer ought”: one. Which ending does the verb <i>dēbeō</i> take?", eliminates: "number" },
       { say: "After “ought”, “to praise”: which form, with <b>-re</b>?" }],
      "“The farmer” is one: <i>Agricola</i>, with <i>dēbet</i>. “To praise” is <i>laudāre</i>. The girls: <i>puellās bonās</i>."),

    q(13, "The good poet’s glory will be lasting.", null, [
      w("Glōria", "nom", "glōria", "glory, fame", "the glory", "nom. sg."),
      w("poētae", "gen", "poēta", "poet", "the poet’s", "gen. sg.", { of: 0 }),
      w("bonī", "gen", "bonus", "good, kind", "good", "gen. sg.", { of: 1 }),
      w("perpetua", "pred", "perpetuus", "perpetual, lasting", "lasting", "nom. sg.", { of: 0 }),
      w("erit", "verb", "sum", "be, exist", "will be", "3rd sg. fut.", { after: "." })],
      [["bonae", 2, "gen. sg.", "rhyme", "<i>Poētae</i> ends in <b>-ae</b>, but <i>poēta</i> is masculine. Its describing word takes <b>-ī</b>: <i>bonī</i>."],
       ["perpetuus", 3, "nom. sg.", "gender", "<i>Perpetuus</i> is masculine. It says what the glory will be, and <i>glōria</i> is feminine: <i>perpetua</i>."],
       ["perpetuam", 3, "acc. sg.", "predicate", "<i>Perpetuam</i> has the object’s ending, and <i>erit</i> takes no object. What the glory will be stays nominative: <i>perpetua</i>."],
       ["erat", 4, "3rd sg. impf.", "tense", "“Will be” is the future: <i>erit</i>, with <b>-i-</b>. <i>Erat</i>, with <b>-a-</b>, is “was”."]],
      ["describes", "<i>Poētae bonī</i> stays right by <i>Glōria</i>, and <i>bonī</i> by <i>poētae</i>: keep the three side by side."],
      "Romans often put <i>erit</i> last, and the owner after the thing owned: <i>Glōria poētae bonī</i>.",
      [{ say: "“Will be” for one: <i>erit</i> or <i>erat</i>? Look at the verb’s middle.", eliminates: "tense" },
       { say: "<i>Perpetuus</i> means “lasting”. Is <i>poēta</i> masculine or feminine? And <i>glōria</i>?" }],
      "Whose glory? The poet’s: <i>poētae</i>, masculine, so <i>bonī</i>. With <i>erit</i>, “lasting” says what the glory will be: nominative, feminine, <i>perpetua</i>.")
  ];

  root.CD_MORE = root.CD_MORE || {};
  root.CD_MORE["6l"] = {
    chapter: 6, grade: 6,
    method: [
      { title: "Find the doer", text: "Who, how many, and when? sum: erat “was”, erit “will be”. possum: potest “can”, poterat “could”." },
      { title: "Give each its job", text: "After possum and dēbeō, the second verb is the infinitive: servāre, esse. After sum, what the subject is stays nominative." },
      { title: "Match the endings", text: "A describing word takes its noun’s gender, number and case. liber is a book, līber is free." }
    ],
    wordList: {
      groups: [
        { title: "More nouns", items: [
          { la: "porta, portae", note: "f.", en: "gate, entrance" },
          { la: "glōria, glōriae", note: "f.", en: "glory, fame" }
        ] },
        { title: "More verbs", items: [
          { la: "maneō, manēre, mānsī, mānsum", en: "to remain, stay, abide, continue" }
        ] },
        { title: "More describing words", items: [
          { la: "malus, mala, malum", en: "bad, wicked, evil" },
          { la: "secundus, secunda, secundum", en: "second; favorable" },
          { la: "vester, vestra, vestrum", en: "your, yours (more than one person’s)" }
        ] },
        { title: "More words", items: [
          { la: "herī", en: "yesterday" }
        ] }
      ]
    },
    files: [{
      id: "c6-lat", n: 6, title: "Say It in Latin",
      blurb: "Read the English, like your quiz, and build the Latin: sum and possum.",
      briefing: [
        { mood: "wave", say: "Now the other way round: English, as on your quizzes, and Latin words to build it with. Some of the Latin words are traps. Your class’s “you all” is my “you (pl.)”." },
        { mood: "point", show: "recap", say: "My method: find who does it and when, give each word the ending of its job, then check that the words match." },
        { mood: "think", say: "A phrase is nominative unless the English says otherwise: “of” is the genitive, “to” or “for” someone the dative." },
        { mood: "think", say: "“They were” is <i>erant</i>, “they will be” is <i>erunt</i>: one letter. And a book is <i>liber</i>, but “free” is <i>līber</i>, with a long <b>ī</b>." },
        { mood: "search", say: "Let’s write some Latin. If you get stuck, tap <b>Ask the Inspector</b>." }
      ],
      recap: { kind: "questions", items: [
        { k: "verb", text: "sum: erat was, erit will be. possum: potest can, poterat could." },
        { k: "verb", text: "After possum or dēbeō, the second verb is the infinitive: vidēre." },
        { k: "nom", text: "After sum, what the subject is stays nominative: līberī erunt." }
      ] },
      questions: QUESTIONS
    }]
  };
})(typeof window !== "undefined" ? window : this);
