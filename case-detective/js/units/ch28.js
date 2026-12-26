/*!
 * Case Detective: the case files of Wheelock's chapter 28 (9th grade, Latin III), unit "28" (2.31).
 *
 * This file is DATA ONLY. It sets window.CD_UNITS["28"] and has no other effect. The game loads it when a
 * 9th grade casebook opens (js/courses.js lists it).
 *
 * Strings named say / right / wrong / why / prompt / translation / hook / en (of the word list) / title (of
 * the unit and of a word-list group), and the texts in whyNot, may contain the inline tags <b>, <i> and <u>
 * only. Everything else is plain text: file titles and blurbs, the method, recap items, option labels and subs,
 * a word's g and tag, a word-list note.
 *
 * Shape: the unit shape of js/units/ch11.js. Everything not listed there is as in CD_DATA (see the header of
 * js/data.js):
 *
 * CD_UNITS["28"] = {
 *   chapter: 28, grade: 9, title, bookTitle,     // bookTitle: Wheelock's own chapter title
 *   method:   [{ title, text }] x3,
 *   wordList: { intro, groups: [{ title, items: [{ la, note?, en }] }] },
 *   files: [
 *     c28-mood       1  three moods: the indicative, the imperative, the subjunctive
 *     c28-liar       2  the vowel of the present subjunctive: e, ea, a, ia ("We fear a liar")
 *     c28-first      3  the first and second conjugations: laudem, moneam, beside laudat and monet
 *     c28-third      4  the third, the fourth and the third -iō: agam, audiam, capiam, beside the future
 *     c28-passive    5  the passive of the first and second conjugations: lauder, monear
 *     c28-driven     6  the passive of the third, the fourth and the third -iō: agar, audiar, capiar
 *     c28-jussive    7  the jussive: a subjunctive as the main verb, "let him", "let us"; its nē
 *     c28-purpose    8  purpose clauses with ut: "to", "in order to", "so that"
 *     c28-ne         9  nē in a purpose clause; ut with an indicative, "as", "when"
 *     c28-why       10  jussive or purpose: the main verb, or the verb after ut or nē
 *     c28-words     11  the chapter's nouns, adjectives and verbs
 *     c28-final     12  the chapter mixed
 *   ]
 * }
 * The unit has no jobs of its own: this is the first chapter of the 9th grade's casebook, and every word of a
 * sentence is labeled by its case alone (an ablative after a preposition says "after cum"), so no job of an
 * earlier grade's casebook is needed.
 * The present subjunctive is the Notebook's four charts c28-subj-active-1 (laudō, moneō), c28-subj-active-2 (agō,
 * audiō, capiō), c28-subj-passive-1 and c28-subj-passive-2.
 *
 * Words: chapters 1 to 28 of the vocabulary file only. Every lemma is a headword of that file letter for letter.
 * Every Latin card and every Latin word of a text is a real form of a word of chapters 1 to 28, macrons as the
 * book prints them.
 * The present subjunctive, by the book's rule ("We fear a liar"): the vowel -e- in the first conjugation (laudem,
 * laudēs, laudet, laudēmus, laudētis, laudent), -ea- in the second (moneam), -a- in the third (agam), -ia- in the
 * fourth and the third in -iō (audiam, capiam); the passive with the endings -r, -ris, -tur, -mur, -minī, -ntur on
 * the same vowels (lauder, laudēris, laudētur). The vowel is short before -m, -t, -nt, -r and -ntur.
 * Never here: the subjunctive of sum and possum (chapter 29), a deponent verb (chapter 34), the passive of faciō
 * (chapter 36's fīō) or of videō (videor, "seem"), any other tense of the subjunctive.
 * A form in -am or -ar of the third and fourth conjugations is the future too (agam, audiar): a question that
 * asks for "the subjunctive" of such a form says so in its explanation.
 * The jussive: mostly a first or a third person; "let" in English; its "not" is nē. For "you" Latin keeps the
 * imperative. A purpose clause: ut or nē with the subjunctive, beside a main verb; English "to", "in order to",
 * "so that … may"; never an infinitive in Latin prose. Ut with an indicative is "as" or "when".
 * Option keys. A Latin card's key is its form, or the words it shows (latin: true). A mood card is keyed ind,
 * imp, subj or inf; a vowel card e, ea, a or ia; a card that names a form ps (present subjunctive), pi (present
 * indicative), fi (future), ii (imperfect), pf (perfect), im (imperative) or in (infinitive); a person card 1s to
 * 3p; a card for the use of a verb juss, purp, fact or cmd.
 * Word: { w, r, lemma, g, t?, after?, tag? } as in data.js; r is its case, "verb" for a verb, null for a little
 * word (a preposition, an adverb, ut, nē).
 * Tags: "subjunctive", "passive subjunctive", "imperative", "passive", "infinitive", "subject" (the subject of a
 * passive verb), "after X" (a noun after its preposition), "describes X" (an adjective beside its noun).
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- vocabulary */
  /* lemma (the headword of the vocabulary file) -> a short meaning; it never gives the job away. The older words
     say what the units of chapters 9 to 27 say. */
  var LEX = {
    "arma": "arms", "cursus": "running, race; course", "lūna": "moon", "occāsiō": "occasion, opportunity",
    "parēns": "parent", "stēlla": "star, planet", "vesper": "evening; evening star", "mortuus": "dead",
    "prīnceps": "leader, emperor; chief", "ūniversus": "entire, whole, all together",
    "dēlectātiō": "delight, pleasure", "nepōs": "grandson", "sōl": "sun", "maiōrēs": "ancestors", "superī": "the gods",
    "dīligēns": "diligent, careful", "dissimilis": "unlike, different", "gracilis": "slender, thin",
    "humilis": "lowly, humble", "similis": "like, similar", "ūtilis": "useful",
    "facilis": "easy", "difficilis": "difficult", "līber": "free", "pulcher": "beautiful", "miser": "miserable",
    "ācer": "keen, fierce", "celer": "swift", "asper": "rough, harsh", "malus": "bad",
    "tempestās": "storm", "homō": "human being, man", "locus": "place", "deus": "god",
    "sententia": "opinion, thought",
    "cēna": "dinner", "forum": "marketplace, forum", "lēx": "law", "līmen": "threshold", "lūx": "light", "prīmā lūce": "at dawn, at daybreak",
    "mēnsa": "table", "nox": "night", "somnus": "sleep",
    "pudīcus": "modest", "superbus": "proud, arrogant", "trīstis": "sad; grim", "turpis": "ugly; shameful",
    "urbānus": "of the city; elegant", "praeclārus": "especially famous",
    "acerbus": "harsh, bitter", "aequus": "level, calm, just", "antīquus": "ancient", "avārus": "greedy",
    "beātus": "happy", "brevis": "short, brief", "cārus": "dear", "certus": "sure, certain",
    "clārus": "clear, bright; famous", "doctus": "learned, skilled", "dulcis": "sweet", "fēlīx": "lucky, happy",
    "ferōx": "fierce, savage", "fidēlis": "faithful, loyal", "fortis": "brave", "fortūnātus": "lucky, fortunate",
    "gravis": "heavy; serious", "hūmānus": "human; kind", "incertus": "uncertain", "iūcundus": "pleasant",
    "levis": "light", "longus": "long", "plēnus": "full", "potēns": "powerful", "sānus": "healthy, sound",
    "sapiēns": "wise", "stultus": "foolish", "vērus": "true",
    "bonus": "good", "magnus": "large, great", "meus": "my", "tuus": "your (sg.)", "noster": "our",
    "multus": "much, many", "novus": "new, strange", "omnis": "every, all", "parvus": "small",
    "ager": "field", "agricola": "farmer", "amīcitia": "friendship", "amīcus": "friend", "animal": "animal",
    "annus": "year", "aqua": "water", "ars": "art, skill", "auctor": "author", "bellum": "war",
    "Caesar": "Caesar", "caelum": "sky, heaven", "carmen": "song, poem", "casa": "cottage, house",
    "Cicerō": "Cicero", "cīvis": "citizen", "cōnsilium": "plan", "cōnsul": "consul", "cūra": "care",
    "diēs": "day", "discipula": "student, pupil", "discipulus": "student", "dīvitiae": "riches, wealth",
    "dōnum": "gift", "dux": "leader", "equus": "horse", "fābula": "story", "fāma": "fame, reputation",
    "familia": "household, family", "fēmina": "woman", "fenestra": "window", "fidēs": "trust, loyalty, promise",
    "fīlia": "daughter", "fīlius": "son", "flūmen": "river", "frāter": "brother", "glōria": "fame, glory",
    "hōra": "hour", "ignis": "fire", "imperātor": "general, commander", "īnsula": "island", "iūdex": "judge",
    "labor": "labor, work, toil", "liber": "book", "lībertās": "liberty, freedom", "lingua": "tongue, language",
    "littera": "letter", "lūdus": "game", "magister": "teacher", "magistra": "teacher", "manus": "hand",
    "mare": "sea", "māter": "mother", "medicus": "doctor", "memoria": "memory", "mīles": "soldier",
    "mōns": "mountain", "nauta": "sailor", "nāvis": "ship", "nēmō": "no one", "nihil": "nothing",
    "nōmen": "name", "oculus": "eye", "officium": "duty, service", "ōrātor": "speaker", "pater": "father",
    "patria": "country, fatherland", "pāx": "peace", "pecūnia": "money", "perīculum": "danger, risk",
    "poēta": "poet", "populus": "the people, a people", "porta": "gate, entrance", "puella": "girl",
    "puer": "boy", "rēgīna": "queen", "rēs": "thing, matter, affair", "rēx": "king", "Rōma": "Rome",
    "rosa": "rose", "sapientia": "wisdom", "senātus": "senate", "senex": "old man", "servus": "slave",
    "signum": "sign, signal", "soror": "sister", "spēs": "hope", "studium": "eagerness, zeal",
    "tempus": "time", "terra": "earth, land", "turba": "crowd", "urbs": "city", "verbum": "word",
    "vēritās": "truth", "via": "road, way", "vir": "man", "virtūs": "courage, virtue", "vīta": "life",
    "ego": "I", "tū": "you (sg.)", "nōs": "we", "vōs": "you (pl.)", "hic": "this", "ille": "that",
    "is": "this, that; he, she, it", "ipse": "himself, herself, itself; the very",
    "suī": "himself, herself, itself, themselves", "suus": "his own, her own, its own, their own",
    "quīdam": "a certain one; a certain", "aliquis": "someone, something", "quisque": "each one",
    "īdem": "the same", "prīmus": "first", "ūnus": "one", "factum": "deed, act"
  };

  /* ------------------------------------------------------------------ words */
  function ext(o, extra) { if (extra) { for (var k in extra) { o[k] = extra[k]; } } return o; }
  /** a noun or an adjective in its case */
  function n(form, role, lemma, extra) { return ext({ w: form, r: role, lemma: lemma, g: LEX[lemma] }, extra); }
  /** a pronoun in its case, with the English of this form */
  function pr(form, role, lemma, gloss, extra) { return ext({ w: form, r: role, lemma: lemma, g: gloss }, extra); }
  /** a verb form with the English of this form in this sentence */
  function v(form, lemma, gloss, extra) { return ext({ w: form, r: "verb", lemma: lemma, g: gloss }, extra); }
  /** a passive verb form of the indicative: its label says so */
  function pv(form, lemma, gloss) { return v(form, lemma, gloss, { tag: "passive" }); }
  /** an infinitive of one word: its English is “to …” */
  function inf(form, lemma, gloss) { return v(form, lemma, gloss, { tag: "infinitive" }); }
  /** (2.31) a present subjunctive: its English is the jussive's “let … learn” or the purpose clause's “may learn” */
  function sv(form, lemma, gloss) { return v(form, lemma, gloss, { tag: "subjunctive" }); }
  /** (2.31) a passive present subjunctive */
  function spv(form, lemma, gloss) { return v(form, lemma, gloss, { tag: "passive subjunctive" }); }
  /** (2.31) an imperative */
  function iv(form, lemma, gloss) { return v(form, lemma, gloss, { tag: "imperative" }); }
  /** (2.31) the highlighted verb of a question on its mood, its use or its English: a tap on a word shows its
      meaning, so its gloss is the plain verb's and its label waits for the answer */
  function vq(form, lemma, plain, tag) { return tag ? v(form, lemma, plain, { tag: tag }) : v(form, lemma, plain); }
  /** a little word with no job of its own: a preposition, an adverb, nōn */
  function x(form, lemma, gloss) { return { w: form, r: null, lemma: lemma, g: gloss }; }
  /** (2.31) ut with a subjunctive: the purpose */
  function UT(form) { return x(form || "ut", "ut", "so that, to"); }
  /** (2.31) ut with an indicative */
  function UTAS(form) { return x(form || "Ut", "ut", "as, when"); }
  /** (2.31) the highlighted ut of a question on what ut means: its gloss names both, so that a tap on it does not
      hand over the answer */
  function UTQ(form) { return x(form || "ut", "ut", "so that, to; as, when"); }
  /** (2.31) nē beside a jussive (“not”) and in a purpose clause (“so that … not”) */
  function NE(form) { return x(form || "Nē", "nē", "not"); }
  function NEP(form) { return x(form || "nē", "nē", "so that … not"); }
  /** (2.31) the highlighted nē of a question on what nē means */
  function NEQ(form) { return x(form || "nē", "nē", "not; so that … not"); }
  function AB(form) { return x(form, "ā / ab", "from, away from; by"); }
  function EX(form) { return x(form, "ex", "out of, from"); }   /* the vocabulary file's "ex (or) ē": lemma "ex" */
  function CUM(form) { return x(form || "cum", "cum", "with"); }
  function IN(form, gloss) { return x(form || "in", "in", gloss || "in, on; into"); }
  function AD(form) { return x(form || "ad", "ad", "to, toward"); }
  function NON(form) { return x(form || "nōn", "nōn", "not"); }
  function ET(form) { return x(form || "et", "et", "and"); }
  function NUNC(form) { return x(form || "nunc", "nunc", "now"); }
  function BENE(form) { return x(form || "bene", "bene", "well"); }
  /** the subject of a passive verb: it gets the action, so its label does not say “who does it” */
  function S(word) { word.tag = "subject"; return word; }
  /** an adjective: its label names the noun it goes with */
  function A(word, noun) { word.tag = "describes " + noun; return word; }
  /** a noun after its preposition */
  function AFTER(word, prep) { word.tag = "after " + prep; return word; }
  /** mark the highlighted target word */
  function T(word) { word.t = true; return word; }
  /** punctuation printed right after the word */
  function P(word, punct) { word.after = punct; return word; }

  /* ---------------------------------------------------------------- options */
  function pick(set, keys) { return keys.map(function (k) { return set[k].sub ? { k: k, label: set[k].label, sub: set[k].sub } : { k: k, label: set[k].label }; }); }
  /* the three moods, and the infinitive, which names the action and has no person */
  var MOOD = {
    ind: { label: "Indicative", sub: "a fact or a question" },
    imp: { label: "Imperative", sub: "an order: do it!" },
    subj: { label: "Subjunctive", sub: "wished or aimed at" },
    inf: { label: "Infinitive", sub: "to …: no person" }
  };
  function moods() { return pick(MOOD, ["ind", "imp", "subj", "inf"]); }
  /* the vowel that marks the present subjunctive: We fear a liar */
  var VOW = {
    e: { label: "-e-", sub: "we" },
    ea: { label: "-ea-", sub: "fear" },
    a: { label: "-a-", sub: "a" },
    ia: { label: "-ia-", sub: "liar" }
  };
  function vowels() { return pick(VOW, ["e", "ea", "a", "ia"]); }
  /* a form by its name; the voice is not asked */
  var TM = {
    ps: { label: "Present subjunctive" },
    pi: { label: "Present indicative" },
    fi: { label: "Future indicative" },
    ii: { label: "Imperfect indicative" },
    pf: { label: "Perfect indicative" },
    im: { label: "Imperative" },
    "in": { label: "Infinitive" }
  };
  function tms(keys) { return pick(TM, keys); }
  /* who does it, or to whom it is done */
  var WHO = {
    "1s": { label: "I" }, "2s": { label: "you (sg.)" }, "3s": { label: "he / she / it" },
    "1p": { label: "we" }, "2p": { label: "you (pl.)" }, "3p": { label: "they" }
  };
  function persons(keys) { return pick(WHO, keys); }
  /* how a verb is used in its sentence */
  var USE = {
    juss: { label: "Jussive", sub: "let …: the main verb" },
    purp: { label: "Purpose", sub: "so that …: after ut or nē" },
    fact: { label: "A fact", sub: "no subjunctive" },
    cmd: { label: "An order to “you”", sub: "the imperative" }
  };
  function uses() { return pick(USE, ["juss", "purp", "fact", "cmd"]); }
  /* what ut means, and what nē means */
  var UTS = {
    purp: { label: "so that, to", sub: "with a subjunctive" },
    as: { label: "as, when", sub: "with an indicative" },
    neg: { label: "so that … not", sub: "that is nē" },
    than: { label: "than", sub: "that is quam" }
  };
  function uts() { return pick(UTS, ["purp", "as", "neg", "than"]); }
  var NES = {
    purpn: { label: "so that … not", sub: "after another verb" },
    jussn: { label: "let … not", sub: "beside the main verb" },
    fact: { label: "not: of a fact", sub: "that is nōn" },
    as: { label: "as, when", sub: "that is ut" }
  };
  function nes() { return pick(NES, ["purpn", "jussn", "fact", "as"]); }
  function forms(list) { return list.map(function (f) { return { k: f, label: f, latin: true }; }); }
  /* cards in plain words, each with its key: [key, label] (js/units/ch14.js's meanings()) */
  function meanings(list) { return list.map(function (p) { return { k: p[0], label: p[1] }; }); }
  var CASE_PROMPT = "What case is the highlighted word?";
  var GAP_PROMPT = " Which form fills the gap?";
  var WORD_PROMPT = " Which word fills the gap?";
  var MOOD_PROMPT = "What mood is the highlighted verb?";
  var USE_PROMPT = "How is the highlighted verb used?";
  var VERB_PROMPT = "Which English fits the highlighted verb?";
  var UT_PROMPT = "What does <i>ut</i> mean in this sentence?";
  var NE_PROMPT = "What does <i>nē</i> mean in this sentence?";
  var ISSUBJ = "Which of these is a present subjunctive?";
  /** a form's mood */
  function MOODOF(form) { return "Which mood is <i>" + form + "</i>?"; }
  /** the vowel of a verb's present subjunctive, asked from the first two parts of its entry */
  function VOWEL(entry) { return "<i>" + entry + "</i>: which vowel marks its present subjunctive?"; }
  /** an indicative turned into the subjunctive of the same person */
  function SUBJOF(form) { return "<i>" + form + "</i> is indicative. Which is its subjunctive?"; }
  /** a form named by mood and tense */
  function WHATIS(form) { return "Which mood and tense is <i>" + form + "</i>?"; }
  /** the person of a form */
  function WHOIS(form) { return "Who is the subject of <i>" + form + "</i>?"; }
  /** a Latin sentence or phrase put into English */
  function SAYS(phrase) { return "What does <i>" + phrase + "</i> say?"; }
  /** a word's meaning, asked of the word as the word list gives it (the form the shared checker counts as a word question) */
  function MEANS(word) { return "What does <i>" + word + "</i> mean?"; }
  /** an English sentence put into Latin */
  function LATIN(en) { return "Which is Latin for “" + en + "”?"; }

  /* ------------------------------------------------------------------ files */
  var FILES = [
    /* ============================ FILE 1 ============================ */
    {
      id: "c28-mood", n: 1, title: "Three Moods of a Verb", notebook: "c28-subj-active-1",
      blurb: "Indicative, imperative, and the new one: the subjunctive.",
      briefing: [
        { mood: "wave",
          say: "A verb has a <b>mood</b>: the way its action is meant. You know two moods already, and this chapter brings the third." },
        { mood: "point",
          say: "The <b>indicative</b> states a fact or asks about one: <i>laudat</i>, “he praises”. The <b>imperative</b> gives an order: <i>laudā!</i>, “praise!”" },
        { mood: "think", show: "recap",
          say: "The <b>subjunctive</b> is for what is wished or aimed at, not for a plain fact: <i>laudet</i>, “let him praise”." },
        { mood: "search", point: "notebook",
          say: "Its mark is one changed vowel: <i>laudat</i> becomes <i>laudet</i>. Your <b>Notebook</b> has the whole present subjunctive." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "laudat: indicative, a fact" },
          { k: "verb", text: "laudā!: imperative, an order" },
          { k: "verb", text: "laudet: subjunctive, let him praise" },
          { k: "verb", text: "one vowel apart: laudat, laudet" }
        ]
      },
      questions: [
        { id: "c28-mood-1", type: "choice", shuffle: true,
          prompt: MOODOF("laudat"),
          options: moods(), answer: "ind",
          whyNot: {
            imp: "An order to one person is <i>laudā!</i>, with no ending for a person.",
            subj: "The subjunctive changes the vowel: <i>laudet</i>. Here the <b>a</b> of <i>laudāre</i> stays.",
            inf: "The infinitive is <i>laudāre</i>, “to praise”. <i>Laudat</i> has a person: <b>-t</b>."
          },
          clues: [
            { say: "The ending <b>-t</b> names a person: he, she or it.", eliminates: "inf" },
            { say: "The <b>a</b> of <i>laudāre</i> is unchanged.", eliminates: "subj" }
          ],
          why: "<i>Laudat</i>, “he / she / it praises”, states a fact. A plain statement or a question stands in the <b>indicative</b>." },
        { id: "c28-mood-2", type: "choice", shuffle: true,
          prompt: MOODOF("laudā!"),
          options: moods(), answer: "imp",
          whyNot: {
            ind: "The indicative names its person: <i>laudās</i>, “you (sg.) praise”. Here no ending follows the <b>ā</b>.",
            subj: "The subjunctive of <i>laudāre</i> has <b>e</b>: <i>laudēs</i>. Here the <b>ā</b> stays.",
            inf: "The infinitive ends in <b>-re</b>: <i>laudāre</i>, “to praise”."
          },
          clues: [
            { say: "No <b>-re</b> ends this word.", eliminates: "inf" },
            { say: "The vowel of <i>laudāre</i> has not changed.", eliminates: "subj" }
          ],
          why: "<i>Laudā!</i>, “praise!”, gives an order to one person: the bare stem, with no ending. That is the <b>imperative</b>." },
        { id: "c28-mood-3", type: "choice", shuffle: true,
          prompt: MOODOF("laudet"),
          options: moods(), answer: "subj",
          whyNot: {
            ind: "The indicative keeps the <b>a</b> of <i>laudāre</i>: <i>laudat</i>, “he praises”.",
            imp: "The imperative is <i>laudā!</i> It has no <b>-t</b>.",
            inf: "The infinitive is <i>laudāre</i>. <i>Laudet</i> has a person: <b>-t</b>."
          },
          clues: [
            { say: "The ending <b>-t</b> names a person.", eliminates: "inf" },
            { say: "An order to one person has no <b>-t</b>.", eliminates: "imp" }
          ],
          why: "<i>Laudāre</i> is a first-conjugation verb, and its <b>a</b> has turned into <b>e</b>: <i>laudet</i>, “let him praise”. That is the <b>subjunctive</b>." },
        { id: "c28-mood-4", type: "choice", shuffle: true,
          prompt: "What does the indicative do?",
          options: meanings([["fact", "It states or asks about a fact"], ["order", "It gives an order"], ["aim", "It tells a wish or an aim"], ["name", "It only names the action"]]), answer: "fact",
          whyNot: {
            order: "Orders are the imperative’s work: <i>laudā!</i>",
            aim: "What is wished or aimed at is the subjunctive’s work: <i>laudet</i>.",
            name: "The infinitive only names the action: <i>laudāre</i>, “to praise”."
          },
          clues: [
            { say: "<i>Laudā!</i> is not indicative.", eliminates: "order" },
            { say: "The indicative has a person: <i>laudat</i>.", eliminates: "name" }
          ],
          why: "The <b>indicative</b> is the mood of facts and of questions about them: <i>laudat</i>, “he praises”. Most verbs you have met so far are indicative." },
        { id: "c28-mood-5", type: "choice", shuffle: true,
          prompt: "What is the subjunctive for?",
          options: meanings([["aim", "what is wished or aimed at"], ["fact", "a plain fact"], ["past", "what is over and done"], ["name", "the bare name of the action"]]), answer: "aim",
          whyNot: {
            fact: "A plain fact stands in the indicative: <i>laudat</i>, “he praises”.",
            past: "What is over and done is a past tense of the indicative: <i>laudāvit</i>.",
            name: "The bare name of the action is the infinitive: <i>laudāre</i>."
          },
          clues: [
            { say: "<i>Laudet</i> is “let him praise”: not yet a fact.", eliminates: "fact" },
            { say: "<i>Laudet</i> has a person: <b>-t</b>.", eliminates: "name" }
          ],
          why: "The <b>subjunctive</b> does not report. It says what someone should do, “let him praise”, or what an action aims at, “so that he may praise”." },
        { id: "c28-mood-6", type: "sentence", shuffle: true, prompt: MOOD_PROMPT,
          words: [n("Puella", "nom", "puella"), n("fābulam", "acc", "fābula"), T(P(vq("legit", "legō", "read"), "."))],
          translation: "The girl <b>reads</b> the story.",
          options: moods(), answer: "ind",
          whyNot: {
            imp: "An order would be <i>lege!</i>, with no ending for a person.",
            subj: "The subjunctive of <i>legere</i> has <b>a</b>: <i>legat</i>. Here the vowel is the usual <b>i</b>.",
            inf: "The infinitive is <i>legere</i>. <i>Legit</i> has a person and a subject."
          },
          clues: [
            { say: "<i>Puella</i> is the subject, and <b>-t</b> agrees with it.", eliminates: "inf" },
            { say: "The third conjugation’s <b>i</b> has not changed.", eliminates: "subj" }
          ],
          why: "<i>Legit</i>, “she reads”, is the plain present of <i>legō, legere</i>: a fact, so the <b>indicative</b>." },
        { id: "c28-mood-7", type: "sentence", shuffle: true, prompt: MOOD_PROMPT,
          words: [n("Puella", "nom", "puella"), n("fābulam", "acc", "fābula"), T(P(vq("legat", "legō", "read", "subjunctive"), "."))],
          translation: "<b>Let</b> the girl <b>read</b> the story.",
          options: moods(), answer: "subj",
          whyNot: {
            ind: "The indicative is <i>legit</i>, “she reads”. Here the vowel has changed to <b>a</b>.",
            imp: "An order to the girl would be <i>lege!</i>, with no <b>-t</b>.",
            inf: "The infinitive is <i>legere</i>. <i>Legat</i> has a person and a subject."
          },
          clues: [
            { say: "<i>Puella</i> is the subject, and <b>-t</b> agrees with it.", eliminates: "inf" },
            { say: "The fact would be <i>legit</i>.", eliminates: "ind" }
          ],
          why: "<i>Legere</i> is third conjugation, and its vowel has turned into <b>a</b>: <i>legat</i>. The sentence says what should happen: the <b>subjunctive</b>." },
        { id: "c28-mood-8", type: "sentence", shuffle: true, prompt: MOOD_PROMPT,
          words: [T(vq("Lege", "legō", "read", "imperative")), P(n("fābulam", "acc", "fābula"), ","), P(n("puella", "voc", "puella"), "!")],
          translation: "<b>Read</b> the story, girl!",
          options: moods(), answer: "imp",
          whyNot: {
            ind: "The indicative would name its person: <i>legis</i>, “you (sg.) read”.",
            subj: "The subjunctive of <i>legere</i> has <b>a</b>: <i>legās</i>, <i>legat</i>.",
            inf: "The infinitive is <i>legere</i>, with <b>-re</b>."
          },
          clues: [
            { say: "<i>Puella</i> is spoken to, and an infinitive speaks to no one.", eliminates: "inf" },
            { say: "No <b>a</b> stands in this verb.", eliminates: "subj" }
          ],
          why: "<i>Lege!</i> is an order to one person, the girl who is spoken to. An order to “you” is the <b>imperative</b>." },
        { id: "c28-mood-9", type: "choice", shuffle: true,
          prompt: "Latin has three moods. Which of these is not a mood?",
          options: meanings([["pass", "Passive"], ["ind", "Indicative"], ["imp", "Imperative"], ["subj", "Subjunctive"]]), answer: "pass",
          whyNot: {
            ind: "The indicative is a mood: the mood of facts.",
            imp: "The imperative is a mood: the mood of orders.",
            subj: "The subjunctive is a mood, and this chapter’s new one."
          },
          clues: [
            { say: "The mood of facts is on a card.", eliminates: "ind" },
            { say: "The mood of orders is on a card.", eliminates: "imp" }
          ],
          why: "<b>Passive</b> is a voice: the subject gets the action. A verb has a voice and a mood at once: <i>laudātur</i> is passive and indicative." },
        { id: "c28-mood-10", type: "choice", shuffle: true,
          prompt: "The subjunctive has four tenses. Which tense does it not have?",
          options: meanings([["future", "Future"], ["present", "Present"], ["imperfect", "Imperfect"], ["perfect", "Perfect"]]), answer: "future",
          whyNot: {
            present: "The present subjunctive is this chapter’s: <i>laudet</i>.",
            imperfect: "The subjunctive has an imperfect. A later chapter brings it.",
            perfect: "The subjunctive has a perfect. A later chapter brings it."
          },
          clues: [
            { say: "This chapter’s forms are one of the four.", eliminates: "present" },
            { say: "The imperfect is one of the four.", eliminates: "imperfect" }
          ],
          why: "The subjunctive has a present, an imperfect, a perfect and a pluperfect. It has no <b>future</b> and no future perfect." },
        { id: "c28-mood-11", type: "choice", shuffle: true,
          prompt: SAYS("Discipulus discat"),
          options: meanings([["let", "Let the student learn"], ["fact", "The student learns"], ["will", "The student will learn"], ["order", "Student, learn!"]]), answer: "let",
          whyNot: {
            fact: "“Learns” is <i>discit</i>, the indicative. <i>Discat</i> has changed its vowel.",
            will: "“Will learn” is <i>discet</i>, with <b>e</b>. Here the vowel is <b>a</b>.",
            order: "An order to the student is <i>disce!</i>, and <i>discipule</i> would call him."
          },
          clues: [
            { say: "<i>Discit</i> is the fact.", eliminates: "fact" },
            { say: "<i>Discipulus</i> is a nominative, not a call.", eliminates: "order" }
          ],
          why: "<i>Discat</i> is subjunctive: third conjugation, vowel <b>a</b>. As the main verb it says what should happen: “Let the student learn.”" },
        { id: "c28-mood-12", type: "choice", shuffle: true,
          prompt: "Which of these states a fact?",
          options: forms(["Puer venit", "Puer veniat", "Venī, puer", "Ut puer veniat"]), answer: "Puer venit",
          whyNot: {
            "Puer veniat": "<i>Veniat</i> is subjunctive: “Let the boy come.” It says what should happen.",
            "Venī, puer": "<i>Venī</i> is an order: “Come, boy!”",
            "Ut puer veniat": "“So that the boy may come” names an aim, not a fact."
          },
          clues: [
            { say: "An order states no fact.", eliminates: "Venī, puer" },
            { say: "<i>Ut</i> brings an aim.", eliminates: "Ut puer veniat" }
          ],
          why: "<i>Venit</i> is indicative: “The boy comes.” Only the indicative states a fact." },
        { id: "c28-mood-13", type: "choice", shuffle: true,
          prompt: "Which of these is subjunctive?",
          options: forms(["moneat", "monet", "monēbit", "monē"]), answer: "moneat",
          whyNot: {
            "monet": "<i>Monet</i> is the indicative: “he warns”. The subjunctive adds an <b>a</b>.",
            "monēbit": "<i>Monēbit</i> is the future indicative: “he will warn”.",
            "monē": "<i>Monē</i> is the imperative: “warn!”"
          },
          clues: [
            { say: "<b>-bi-</b> marks a future.", eliminates: "monēbit" },
            { say: "The imperative has no ending for a person.", eliminates: "monē" }
          ],
          why: "The second conjugation puts <b>a</b> after its <b>e</b>: <i>monet</i>, “he warns”; <i>moneat</i>, “let him warn”." },
        { id: "c28-mood-14", type: "choice", shuffle: true,
          prompt: "Which of these is indicative?",
          options: forms(["laudat", "laudet", "laudā", "laudāre"]), answer: "laudat",
          whyNot: {
            "laudet": "<i>Laudet</i> has <b>e</b> for <b>a</b>: the subjunctive.",
            "laudā": "<i>Laudā</i> is the imperative: “praise!”",
            "laudāre": "<i>Laudāre</i> is the infinitive: “to praise”."
          },
          clues: [
            { say: "The infinitive ends in <b>-re</b>.", eliminates: "laudāre" },
            { say: "An order to one person has no <b>-t</b>.", eliminates: "laudā" }
          ],
          why: "The first conjugation’s <b>a</b> is still there, and the ending names a person: “he praises”, a fact." }
      ]
    },
    /* ============================ FILE 2 ============================ */
    {
      id: "c28-liar", n: 2, title: "We Fear a Liar", notebook: "c28-subj-active-1",
      blurb: "One vowel marks the present subjunctive: e, ea, a, ia.",
      briefing: [
        { mood: "wave",
          say: "The present subjunctive is quick to build: change one vowel, then add the endings you know: <b>-m</b>, -s, -t, -mus, -tis, -nt." },
        { mood: "point",
          say: "One sentence holds the vowels: <b>We fear a liar</b>. First conjugation <b>e</b>, second <b>ea</b>, third <b>a</b>, fourth and <i>-iō</i> verbs <b>ia</b>." },
        { mood: "think", show: "recap",
          say: "So: <i>laudet</i>, <i>moneat</i>, <i>agat</i>, <i>audiat</i>, <i>capiat</i>. The first person always ends in <b>-m</b>: <i>laudem</i>, <i>moneam</i>, <i>agam</i>." },
        { mood: "search", point: "notebook",
          say: "First find the verb’s conjugation in its entry, then pick the vowel. Your <b>Notebook</b> has all five model verbs." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "we: first conjugation, e: laudet" },
          { k: "verb", text: "fear: second, ea: moneat" },
          { k: "verb", text: "a: third, a: agat" },
          { k: "verb", text: "liar: fourth and -iō, ia: audiat, capiat" },
          { k: "verb", text: "endings: -m, -s, -t, -mus, -tis, -nt" }
        ]
      },
      questions: [
        { id: "c28-liar-1", type: "choice", shuffle: true,
          prompt: VOWEL("laudō, laudāre"),
          options: vowels(), answer: "e",
          whyNot: {
            ea: "<b>ea</b> belongs to the second conjugation: <i>monēre</i>, <i>moneat</i>.",
            a: "<b>a</b> is the first conjugation’s own vowel: <i>laudat</i> is the plain fact.",
            ia: "<b>ia</b> belongs to the fourth conjugation and the <i>-iō</i> verbs: <i>audiat</i>."
          },
          clues: [
            { say: "<i>Laudāre</i> has no <b>i</b> in its stem.", eliminates: "ia" },
            { say: "The subjunctive must not look like <i>laudat</i>.", eliminates: "a" }
          ],
          why: "<i>Laudāre</i> is first conjugation, the “we” of <b>We fear a liar</b>: <i>laudem, laudēs, laudet</i>." },
        { id: "c28-liar-2", type: "choice", shuffle: true,
          prompt: VOWEL("taceō, tacēre"),
          options: vowels(), answer: "ea",
          whyNot: {
            e: "<b>e</b> alone is the first conjugation’s: <i>laudet</i>. <i>Tacet</i> is the plain fact here.",
            a: "<b>a</b> alone belongs to the third conjugation: <i>agat</i>.",
            ia: "<b>ia</b> belongs to the fourth conjugation and the <i>-iō</i> verbs."
          },
          clues: [
            { say: "The subjunctive must not look like <i>tacet</i>.", eliminates: "e" },
            { say: "<i>Tacēre</i> has no <b>i</b> in its stem.", eliminates: "ia" }
          ],
          why: "<i>Tacēre</i>, “to be silent”, is second conjugation, the “fear” of <b>We fear a liar</b>: <i>taceam, taceās, taceat</i>." },
        { id: "c28-liar-3", type: "choice", shuffle: true,
          prompt: VOWEL("cēdō, cēdere"),
          options: vowels(), answer: "a",
          whyNot: {
            e: "<b>e</b> is the first conjugation’s. In the third, <i>cēdet</i> is the future.",
            ea: "<b>ea</b> needs a second-conjugation verb in <b>-ēre</b>. This one has a short <b>-ere</b>.",
            ia: "<b>ia</b> needs an <b>i</b> in the stem: <i>audiō</i>, <i>capiō</i>."
          },
          clues: [
            { say: "The first part is <i>cēdō</i>, with no <b>i</b>.", eliminates: "ia" },
            { say: "The <b>e</b> of <i>cēdere</i> is short: not the second conjugation.", eliminates: "ea" }
          ],
          why: "<i>Cēdere</i>, “to yield”, is third conjugation, the “a” of <b>We fear a liar</b>: <i>cēdam, cēdās, cēdat</i>." },
        { id: "c28-liar-4", type: "choice", shuffle: true,
          prompt: VOWEL("veniō, venīre"),
          options: vowels(), answer: "ia",
          whyNot: {
            e: "<b>e</b> is the first conjugation’s. With <b>ie</b>, <i>veniet</i> is the future.",
            ea: "<b>ea</b> needs a second-conjugation verb in <b>-ēre</b>.",
            a: "The fourth conjugation keeps its <b>i</b> before the <b>a</b>."
          },
          clues: [
            { say: "<i>Venīre</i> is no verb in <b>-ēre</b>.", eliminates: "ea" },
            { say: "The stem’s <b>i</b> does not drop out.", eliminates: "a" }
          ],
          why: "<i>Venīre</i> is fourth conjugation, the “liar” of <b>We fear a liar</b>: <i>veniam, veniās, veniat</i>." },
        { id: "c28-liar-5", type: "choice", shuffle: true,
          prompt: VOWEL("capiō, capere"),
          options: vowels(), answer: "ia",
          whyNot: {
            e: "<b>e</b> is the first conjugation’s. With <b>ie</b>, <i>capiet</i> is the future.",
            ea: "<b>ea</b> needs a second-conjugation verb in <b>-ēre</b>. <i>Capere</i> has a short <b>e</b>.",
            a: "A plain third-conjugation verb takes <b>a</b>, but this one has <b>-iō</b> in its first part."
          },
          clues: [
            { say: "The first part is <i>capiō</i>, with an <b>i</b>.", eliminates: "a" },
            { say: "<i>Capere</i> has a short <b>e</b>.", eliminates: "ea" }
          ],
          why: "<i>Capiō</i> is a third-conjugation verb in <b>-iō</b>, and those go with the fourth: <i>capiam, capiās, capiat</i>." },
        { id: "c28-liar-6", type: "choice", shuffle: true,
          prompt: SUBJOF("dēdicat"),
          options: forms(["dēdicet", "dēdicābit", "dēdicāvit", "dēdicāre"]), answer: "dēdicet",
          whyNot: {
            "dēdicābit": "<i>Dēdicābit</i> is the future: “he will dedicate”. <b>-bi-</b> marks it.",
            "dēdicāvit": "<i>Dēdicāvit</i> is the perfect: “he dedicated”.",
            "dēdicāre": "<i>Dēdicāre</i> is the infinitive: “to dedicate”."
          },
          clues: [
            { say: "<b>-bi-</b> marks a future.", eliminates: "dēdicābit" },
            { say: "<b>-v-</b> marks the perfect.", eliminates: "dēdicāvit" }
          ],
          why: "<i>Dēdicāre</i> is first conjugation: its <b>a</b> turns into <b>e</b>. “Let him dedicate.”" },
        { id: "c28-liar-7", type: "choice", shuffle: true,
          prompt: SUBJOF("explet"),
          options: forms(["expleat", "explēbit", "explēvit", "explē"]), answer: "expleat",
          whyNot: {
            "explēbit": "<i>Explēbit</i> is the future: “he will fill”.",
            "explēvit": "<i>Explēvit</i> is the perfect: “he filled”.",
            "explē": "<i>Explē</i> is the imperative: “fill!”"
          },
          clues: [
            { say: "<b>-bi-</b> marks a future.", eliminates: "explēbit" },
            { say: "The subjunctive names its person.", eliminates: "explē" }
          ],
          why: "<i>Explēre</i>, “to fill”, is second conjugation: an <b>a</b> follows its <b>e</b>. “Let him fill.”" },
        { id: "c28-liar-8", type: "choice", shuffle: true,
          prompt: SUBJOF("cēdit"),
          options: forms(["cēdat", "cēdet", "cessit", "cēde"]), answer: "cēdat",
          whyNot: {
            "cēdet": "<i>Cēdet</i> is the future: “he will yield”. In the third conjugation <b>e</b> marks the future.",
            "cessit": "<i>Cessit</i> is the perfect: “he yielded”.",
            "cēde": "<i>Cēde</i> is the imperative: “yield!”"
          },
          clues: [
            { say: "The perfect stem is <i>cess-</i>.", eliminates: "cessit" },
            { say: "The subjunctive names its person.", eliminates: "cēde" }
          ],
          why: "<i>Cēdere</i> is third conjugation: <b>i</b> for the fact, <b>e</b> for the future, <b>a</b> for the subjunctive." },
        { id: "c28-liar-9", type: "choice", shuffle: true,
          prompt: SUBJOF("invenit"),
          options: forms(["inveniat", "inveniet", "invēnit", "invenī"]), answer: "inveniat",
          whyNot: {
            "inveniet": "<i>Inveniet</i> is the future: “he will find”.",
            "invēnit": "<i>Invēnit</i>, with a long <b>ē</b>, is the perfect: “he found”.",
            "invenī": "<i>Invenī</i> is the imperative: “find!”"
          },
          clues: [
            { say: "The long <b>ē</b> marks the perfect.", eliminates: "invēnit" },
            { say: "<b>-ie-</b> marks the future here.", eliminates: "inveniet" }
          ],
          why: "<i>Invenīre</i> is fourth conjugation: <b>ia</b>. “Let him find.”" },
        { id: "c28-liar-10", type: "choice", shuffle: true,
          prompt: SUBJOF("accipit"),
          options: forms(["accipiat", "accipiet", "accēpit", "accipe"]), answer: "accipiat",
          whyNot: {
            "accipiet": "<i>Accipiet</i> is the future: “he will receive”.",
            "accēpit": "<i>Accēpit</i>, with a long <b>ē</b>, is the perfect: “he received”.",
            "accipe": "<i>Accipe</i> is the imperative: “receive!”"
          },
          clues: [
            { say: "The long <b>ē</b> marks the perfect.", eliminates: "accēpit" },
            { say: "The subjunctive names its person.", eliminates: "accipe" }
          ],
          why: "<i>Accipiō</i> is an <b>-iō</b> verb like <i>capiō</i>: <b>ia</b>. “Let him receive.”" },
        { id: "c28-liar-11", type: "choice", shuffle: true,
          prompt: "In “We fear a liar”, which word stands for the third conjugation?",
          options: meanings([["a", "a"], ["we", "We"], ["fear", "fear"], ["liar", "liar"]]), answer: "a",
          whyNot: {
            we: "“We” comes first and gives the first conjugation its <b>e</b>.",
            fear: "“Fear” comes second and gives the second conjugation its <b>ea</b>.",
            liar: "“Liar” comes last and gives <b>ia</b> to the fourth conjugation and the <i>-iō</i> verbs."
          },
          clues: [
            { say: "The four words stand in the order of the conjugations.", eliminates: "we" },
            { say: "The third conjugation’s vowel is one letter.", eliminates: "liar" }
          ],
          why: "The words stand in order: We, first; fear, second; <b>a</b>, third; liar, fourth and <i>-iō</i>. So <i>agat</i>, <i>cēdat</i>, <i>legat</i>." },
        { id: "c28-liar-12", type: "choice", shuffle: true,
          prompt: "Which ending says “I” in the present subjunctive?",
          options: meanings([["m", "-m"], ["o", "-ō"], ["i", "-ī"], ["t", "-t"]]), answer: "m",
          whyNot: {
            o: "<b>-ō</b> says “I” in the present indicative: <i>laudō</i>. The subjunctive has <i>laudem</i>.",
            i: "<b>-ī</b> says “I” in the perfect: <i>laudāvī</i>.",
            t: "<b>-t</b> says “he / she / it”: <i>laudet</i>."
          },
          clues: [
            { say: "<i>Laudāvī</i> is a perfect.", eliminates: "i" },
            { say: "<i>Laudō</i> is a plain fact.", eliminates: "o" }
          ],
          why: "The subjunctive’s first person ends in <b>-m</b> in every conjugation: <i>laudem, moneam, agam, audiam, capiam</i>." },
        { id: "c28-liar-13", type: "choice", shuffle: true,
          prompt: ISSUBJ,
          options: forms(["sciant", "sciunt", "scient", "scīvērunt"]), answer: "sciant",
          whyNot: {
            "sciunt": "<i>Sciunt</i> is the present indicative: “they know”.",
            "scient": "<i>Scient</i> is the future: “they will know”.",
            "scīvērunt": "<i>Scīvērunt</i> is the perfect: “they knew”."
          },
          clues: [
            { say: "<b>-ērunt</b> ends a perfect.", eliminates: "scīvērunt" },
            { say: "<b>-ie-</b> marks the future here.", eliminates: "scient" }
          ],
          why: "<i>Scīre</i> is fourth conjugation: <b>ia</b> before the ending <b>-nt</b>. “Let them know.”" },
        { id: "c28-liar-14", type: "choice", shuffle: true,
          prompt: ISSUBJ,
          options: forms(["faciāmus", "facimus", "faciēmus", "fēcimus"]), answer: "faciāmus",
          whyNot: {
            "facimus": "<i>Facimus</i> is the present indicative: “we do, we make”.",
            "faciēmus": "<i>Faciēmus</i> is the future: “we will do”.",
            "fēcimus": "<i>Fēcimus</i> is the perfect: “we did”."
          },
          clues: [
            { say: "The stem <i>fēc-</i> is the perfect’s.", eliminates: "fēcimus" },
            { say: "<b>-iē-</b> marks the future here.", eliminates: "faciēmus" }
          ],
          why: "<i>Faciō</i> is an <b>-iō</b> verb: <b>ia</b> before the ending <b>-mus</b>. “Let us do it.”" }
      ]
    },
    /* ============================ FILE 3 ============================ */
    {
      id: "c28-first", n: 3, title: "Laudet and Moneat", notebook: "c28-subj-active-1",
      blurb: "Laudet beside laudat, moneat beside monet: one vowel apart.",
      briefing: [
        { mood: "wave",
          say: "Here are the first two conjugations in full. <i>Laudō</i> trades its <b>a</b> for <b>e</b>: <i>laudem, laudēs, laudet, laudēmus, laudētis, laudent</i>." },
        { mood: "point",
          say: "<i>Moneō</i> keeps its <b>e</b> and adds <b>a</b>: <i>moneam, moneās, moneat, moneāmus, moneātis, moneant</i>." },
        { mood: "think", show: "recap",
          say: "Careful: <i>laudet</i> looks like <i>monet</i>, and <i>moneat</i> looks like <i>laudat</i>. Only the verb’s entry tells you which is which." },
        { mood: "search", point: "notebook",
          say: "<i>Laudāre</i> is first conjugation, so <i>laudet</i> is subjunctive. <i>Monēre</i> is second, so <i>monet</i> is a plain fact. See the <b>Notebook</b>." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "laudem, laudēs, laudet" },
          { k: "verb", text: "laudēmus, laudētis, laudent" },
          { k: "verb", text: "moneam, moneās, moneat" },
          { k: "verb", text: "moneāmus, moneātis, moneant" },
          { k: "verb", text: "laudet: subjunctive; monet: a fact" }
        ]
      },
      questions: [
        { id: "c28-first-1", type: "choice", shuffle: true,
          prompt: SUBJOF("laudō"),
          options: forms(["laudem", "laudābō", "laudāvī", "laudor"]), answer: "laudem",
          whyNot: {
            "laudābō": "<i>Laudābō</i> is the future: “I will praise”.",
            "laudāvī": "<i>Laudāvī</i> is the perfect: “I praised”.",
            "laudor": "<i>Laudor</i> is the passive indicative: “I am praised”."
          },
          clues: [
            { say: "<b>-bō</b> marks a future.", eliminates: "laudābō" },
            { say: "<b>-r</b> is a passive ending.", eliminates: "laudor" }
          ],
          why: "First conjugation: <b>e</b> for <b>a</b>, and “I” ends in <b>-m</b>, not in <b>-ō</b>." },
        { id: "c28-first-2", type: "choice", shuffle: true,
          prompt: WHOIS("amēs"),
          options: persons(["2s", "3s", "2p", "3p"]), answer: "2s",
          whyNot: {
            "3s": "“He / she / it” ends in <b>-t</b>: <i>amet</i>.",
            "2p": "“You (pl.)” ends in <b>-tis</b>: <i>amētis</i>.",
            "3p": "“They” ends in <b>-nt</b>: <i>ament</i>."
          },
          clues: [
            { say: "<b>-s</b> names one person, not several.", eliminates: "2p" },
            { say: "The word does not end in <b>-nt</b>.", eliminates: "3p" }
          ],
          why: "<i>Amēs</i>: first conjugation with <b>ē</b>, and <b>-s</b> for “you (sg.)”. The plain fact is <i>amās</i>, “you (sg.) love”." },
        { id: "c28-first-3", type: "choice", shuffle: true,
          prompt: WHATIS("servet"),
          options: tms(["ps", "pi", "fi", "pf"]), answer: "ps",
          whyNot: {
            pi: "The present indicative of <i>servāre</i> keeps its <b>a</b>: <i>servat</i>.",
            fi: "The future of the first conjugation has <b>-bi-</b>: <i>servābit</i>.",
            pf: "The perfect is <i>servāvit</i>, with <b>-v-</b>."
          },
          clues: [
            { say: "No <b>-bi-</b> stands in this word.", eliminates: "fi" },
            { say: "A perfect would end in <b>-āvit</b>.", eliminates: "pf" }
          ],
          why: "<i>Servāre</i> is first conjugation, so this <b>e</b> is the subjunctive’s: “let him save”. The word only looks like <i>monet</i>." },
        { id: "c28-first-4", type: "choice", shuffle: true,
          prompt: WHATIS("tenet"),
          options: tms(["pi", "ps", "fi", "pf"]), answer: "pi",
          whyNot: {
            ps: "The subjunctive of <i>tenēre</i> adds an <b>a</b>: <i>teneat</i>.",
            fi: "The future of the second conjugation has <b>-bi-</b>: <i>tenēbit</i>.",
            pf: "The perfect is <i>tenuit</i>, with <b>-u-</b>."
          },
          clues: [
            { say: "No <b>-bi-</b> stands in this word.", eliminates: "fi" },
            { say: "No <b>-u-</b> stands in this word.", eliminates: "pf" }
          ],
          why: "<i>Tenēre</i> is second conjugation: <b>e</b> is its own vowel, so <i>tenet</i>, “he holds”, is a plain fact. It only looks like <i>laudet</i>." },
        { id: "c28-first-5", type: "choice", shuffle: true,
          prompt: LATIN("let us call"),
          options: forms(["vocēmus", "vocāmus", "vocābimus", "vocāte"]), answer: "vocēmus",
          whyNot: {
            "vocāmus": "<i>Vocāmus</i> is a fact: “we call”.",
            "vocābimus": "<i>Vocābimus</i> is the future: “we will call”.",
            "vocāte": "<i>Vocāte</i> is an order to several: “call!”"
          },
          clues: [
            { say: "<b>-bi-</b> marks a future.", eliminates: "vocābimus" },
            { say: "“Let us” speaks of “we”, not of “you”.", eliminates: "vocāte" }
          ],
          why: "<i>Vocāre</i> is first conjugation: <b>ē</b> for <b>ā</b> before <b>-mus</b>. “Let us call.”" },
        { id: "c28-first-6", type: "choice", shuffle: true,
          prompt: SUBJOF("dēdicātis"),
          options: forms(["dēdicētis", "dēdicābitis", "dēdicāvistis", "dēdicāte"]), answer: "dēdicētis",
          whyNot: {
            "dēdicābitis": "<i>Dēdicābitis</i> is the future: “you (pl.) will dedicate”.",
            "dēdicāvistis": "<i>Dēdicāvistis</i> is the perfect: “you (pl.) dedicated”.",
            "dēdicāte": "<i>Dēdicāte</i> is the imperative: “dedicate!”"
          },
          clues: [
            { say: "<b>-bi-</b> marks a future.", eliminates: "dēdicābitis" },
            { say: "<b>-v-</b> marks the perfect.", eliminates: "dēdicāvistis" }
          ],
          why: "First conjugation: <b>ē</b> for <b>ā</b>, and the same ending <b>-tis</b> for “you (pl.)”." },
        { id: "c28-first-7", type: "choice", shuffle: true,
          prompt: ISSUBJ,
          options: forms(["praestent", "praestant", "praestābunt", "praestitērunt"]), answer: "praestent",
          whyNot: {
            "praestant": "<i>Praestant</i> is the present indicative: “they offer”.",
            "praestābunt": "<i>Praestābunt</i> is the future: “they will offer”.",
            "praestitērunt": "<i>Praestitērunt</i> is the perfect: “they offered”."
          },
          clues: [
            { say: "<b>-ērunt</b> ends a perfect.", eliminates: "praestitērunt" },
            { say: "<b>-bu-</b> marks a future.", eliminates: "praestābunt" }
          ],
          why: "<i>Praestāre</i>, “to offer”, is first conjugation: <b>e</b> for <b>a</b> before <b>-nt</b>." },
        { id: "c28-first-8", type: "choice", shuffle: true,
          prompt: SUBJOF("moneō"),
          options: forms(["moneam", "monēbō", "monuī", "moneor"]), answer: "moneam",
          whyNot: {
            "monēbō": "<i>Monēbō</i> is the future: “I will warn”.",
            "monuī": "<i>Monuī</i> is the perfect: “I warned”.",
            "moneor": "<i>Moneor</i> is the passive indicative: “I am warned”."
          },
          clues: [
            { say: "<b>-bō</b> marks a future.", eliminates: "monēbō" },
            { say: "<b>-r</b> is a passive ending.", eliminates: "moneor" }
          ],
          why: "Second conjugation: <b>ea</b>, and “I” ends in <b>-m</b>. The <b>e</b> of <i>moneō</i> stays." },
        { id: "c28-first-9", type: "choice", shuffle: true,
          prompt: SUBJOF("habēs"),
          options: forms(["habeās", "habēbis", "habuistī", "habē"]), answer: "habeās",
          whyNot: {
            "habēbis": "<i>Habēbis</i> is the future: “you (sg.) will have”.",
            "habuistī": "<i>Habuistī</i> is the perfect: “you (sg.) had”.",
            "habē": "<i>Habē</i> is the imperative: “have!”"
          },
          clues: [
            { say: "<b>-bi-</b> marks a future.", eliminates: "habēbis" },
            { say: "The subjunctive names its person.", eliminates: "habē" }
          ],
          why: "Second conjugation: an <b>ā</b> follows the <b>e</b>, then <b>-s</b> for “you (sg.)”." },
        { id: "c28-first-10", type: "choice", shuffle: true,
          prompt: WHATIS("videat"),
          options: tms(["ps", "pi", "fi", "ii"]), answer: "ps",
          whyNot: {
            pi: "The present indicative is <i>videt</i>. The <b>a</b> after the <b>e</b> is the subjunctive’s.",
            fi: "The future of <i>vidēre</i> has <b>-bi-</b>: <i>vidēbit</i>.",
            ii: "The imperfect has <b>-bā-</b>: <i>vidēbat</i>."
          },
          clues: [
            { say: "No <b>-bi-</b> stands in this word.", eliminates: "fi" },
            { say: "No <b>-bā-</b> stands in this word.", eliminates: "ii" }
          ],
          why: "<i>Vidēre</i> is second conjugation: <b>ea</b>. “Let him see.” The word only looks like <i>laudat</i>." },
        { id: "c28-first-11", type: "choice", shuffle: true,
          prompt: WHATIS("amat"),
          options: tms(["pi", "ps", "fi", "pf"]), answer: "pi",
          whyNot: {
            ps: "The subjunctive of <i>amāre</i> has <b>e</b>: <i>amet</i>.",
            fi: "The future has <b>-bi-</b>: <i>amābit</i>.",
            pf: "The perfect is <i>amāvit</i>, with <b>-v-</b>."
          },
          clues: [
            { say: "No <b>-bi-</b> stands in this word.", eliminates: "fi" },
            { say: "No <b>-v-</b> stands in this word.", eliminates: "pf" }
          ],
          why: "<i>Amāre</i> is first conjugation: <b>a</b> is its own vowel, so <i>amat</i>, “he loves”, is a plain fact. <i>Videat</i> has <b>ea</b>." },
        { id: "c28-first-12", type: "choice", shuffle: true,
          prompt: LATIN("let us be silent"),
          options: forms(["taceāmus", "tacēmus", "tacēbimus", "tacēte"]), answer: "taceāmus",
          whyNot: {
            "tacēmus": "<i>Tacēmus</i> is a fact: “we are silent”.",
            "tacēbimus": "<i>Tacēbimus</i> is the future: “we will be silent”.",
            "tacēte": "<i>Tacēte</i> is an order to several: “be silent!”"
          },
          clues: [
            { say: "<b>-bi-</b> marks a future.", eliminates: "tacēbimus" },
            { say: "“Let us” speaks of “we”, not of “you”.", eliminates: "tacēte" }
          ],
          why: "<i>Tacēre</i> is second conjugation: <b>-eā-</b> before <b>-mus</b>. “Let us be silent.”" },
        { id: "c28-first-13", type: "choice", shuffle: true,
          prompt: SUBJOF("timētis"),
          options: forms(["timeātis", "timēbitis", "timuistis", "timēte"]), answer: "timeātis",
          whyNot: {
            "timēbitis": "<i>Timēbitis</i> is the future: “you (pl.) will fear”.",
            "timuistis": "<i>Timuistis</i> is the perfect: “you (pl.) feared”.",
            "timēte": "<i>Timēte</i> is the imperative: “fear!”"
          },
          clues: [
            { say: "<b>-bi-</b> marks a future.", eliminates: "timēbitis" },
            { say: "<b>-istis</b> ends a perfect.", eliminates: "timuistis" }
          ],
          why: "Second conjugation: an <b>ā</b> follows the <b>e</b>, then <b>-tis</b> for “you (pl.)”." },
        { id: "c28-first-14", type: "choice", shuffle: true,
          prompt: ISSUBJ,
          options: forms(["egeant", "egent", "egēbunt", "eguērunt"]), answer: "egeant",
          whyNot: {
            "egent": "<i>Egent</i> is the present indicative: “they need”.",
            "egēbunt": "<i>Egēbunt</i> is the future: “they will need”.",
            "eguērunt": "<i>Eguērunt</i> is the perfect: “they needed”."
          },
          clues: [
            { say: "<b>-ērunt</b> ends a perfect.", eliminates: "eguērunt" },
            { say: "<b>-bu-</b> marks a future.", eliminates: "egēbunt" }
          ],
          why: "<i>Egēre</i>, “to need”, is second conjugation: an <b>a</b> follows its <b>e</b> before <b>-nt</b>." }
      ]
    },
    /* ============================ FILE 4 ============================ */
    {
      id: "c28-third", n: 4, title: "Agat, Audiat, Capiat", notebook: "c28-subj-active-2",
      blurb: "Third and fourth conjugation: agat beside agit and aget.",
      briefing: [
        { mood: "wave",
          say: "The third conjugation takes <b>a</b>: <i>agam, agās, agat, agāmus, agātis, agant</i>. The fourth and the <i>-iō</i> verbs take <b>ia</b>: <i>audiam, capiam</i>." },
        { mood: "point",
          say: "Three forms now stand close together: <i>agit</i>, “he does”; <i>aget</i>, “he will do”; <i>agat</i>, “let him do”. Watch the vowel: <b>i</b>, <b>e</b>, <b>a</b>." },
        { mood: "think", show: "recap",
          say: "And one form is two things: <i>agam</i> is “I will do” and also the subjunctive. So are <i>audiam</i> and <i>capiam</i>. The sentence decides." },
        { mood: "search", point: "notebook",
          say: "<i>Audit, audiet, audiat</i>; <i>capit, capiet, capiat</i>: the same three steps. The <b>Notebook</b> has all three verbs." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "agit: does; aget: will do; agat: let him do" },
          { k: "verb", text: "agam, agās, agat, agāmus, agātis, agant" },
          { k: "verb", text: "audiam, audiās, audiat …" },
          { k: "verb", text: "capiam, capiās, capiat …" },
          { k: "verb", text: "agam, audiam, capiam: the future too" }
        ]
      },
      questions: [
        { id: "c28-third-1", type: "choice", shuffle: true,
          prompt: WHATIS("agat"),
          options: tms(["ps", "pi", "fi", "ii"]), answer: "ps",
          whyNot: {
            pi: "The present indicative is <i>agit</i>, with <b>i</b>.",
            fi: "The future is <i>aget</i>, with <b>e</b>.",
            ii: "The imperfect is <i>agēbat</i>, with <b>-bā-</b>."
          },
          clues: [
            { say: "No <b>-bā-</b> stands in this word.", eliminates: "ii" },
            { say: "The vowel before <b>-t</b> is not <b>i</b>.", eliminates: "pi" }
          ],
          why: "Third conjugation: <i>agit</i>, “he does”; <i>aget</i>, “he will do”; <i>agat</i>, “let him do”. The <b>a</b> is the subjunctive’s." },
        { id: "c28-third-2", type: "choice", shuffle: true,
          prompt: WHATIS("aget"),
          options: tms(["fi", "ps", "pi", "pf"]), answer: "fi",
          whyNot: {
            ps: "The subjunctive of the third conjugation has <b>a</b>: <i>agat</i>.",
            pi: "The present is <i>agit</i>, with <b>i</b>.",
            pf: "The perfect is <i>ēgit</i>, with a long <b>ē</b> in the stem."
          },
          clues: [
            { say: "The stem is <i>ag-</i>, not <i>ēg-</i>.", eliminates: "pf" },
            { say: "The vowel before <b>-t</b> is not <b>i</b>.", eliminates: "pi" }
          ],
          why: "In the third conjugation <b>e</b> marks the future: “he will do”. Do not take it for a subjunctive like <i>laudet</i>: <i>agere</i> is no first-conjugation verb." },
        { id: "c28-third-3", type: "choice", shuffle: true,
          prompt: "<i>agam</i> can be two things. Which two?",
          options: meanings([["futsub", "Future, or present subjunctive"], ["pressub", "Present, or present subjunctive"], ["futimp", "Future, or imperfect"], ["onlyfut", "Only a future"]]), answer: "futsub",
          whyNot: {
            pressub: "The present indicative is <i>agō</i>, with <b>-ō</b>.",
            futimp: "The imperfect is <i>agēbam</i>, with <b>-bā-</b>.",
            onlyfut: "It is the future, “I will do”, but the subjunctive has the very same form."
          },
          clues: [
            { say: "No <b>-bā-</b> stands in this word.", eliminates: "futimp" },
            { say: "The present indicative says “I” with <b>-ō</b>.", eliminates: "pressub" }
          ],
          why: "In the third conjugation the future’s first person has <b>a</b> too. So <i>agam</i> is “I will do” and also the subjunctive: the sentence decides." },
        { id: "c28-third-4", type: "choice", shuffle: true,
          prompt: SUBJOF("dīcis"),
          options: forms(["dīcās", "dīcēs", "dīxistī", "dīc"]), answer: "dīcās",
          whyNot: {
            "dīcēs": "<i>Dīcēs</i> is the future: “you (sg.) will say”.",
            "dīxistī": "<i>Dīxistī</i> is the perfect: “you (sg.) said”.",
            "dīc": "<i>Dīc</i> is the imperative: “say!”"
          },
          clues: [
            { say: "The perfect stem is <i>dīx-</i>.", eliminates: "dīxistī" },
            { say: "The subjunctive names its person.", eliminates: "dīc" }
          ],
          why: "Third conjugation: <b>ā</b> before <b>-s</b>. With <b>ē</b> the form would be the future." },
        { id: "c28-third-5", type: "choice", shuffle: true,
          prompt: LATIN("let us read"),
          options: forms(["legāmus", "legimus", "legēmus", "legite"]), answer: "legāmus",
          whyNot: {
            "legimus": "<i>Legimus</i> is a fact: “we read”.",
            "legēmus": "<i>Legēmus</i> is the future: “we will read”.",
            "legite": "<i>Legite</i> is an order to several: “read!”"
          },
          clues: [
            { say: "<b>ē</b> marks the future in the third conjugation.", eliminates: "legēmus" },
            { say: "“Let us” speaks of “we”, not of “you”.", eliminates: "legite" }
          ],
          why: "<i>Legere</i> is third conjugation: <b>ā</b> before <b>-mus</b>. “Let us read.”" },
        { id: "c28-third-6", type: "choice", shuffle: true,
          prompt: SUBJOF("mittitis"),
          options: forms(["mittātis", "mittētis", "mīsistis", "mittite"]), answer: "mittātis",
          whyNot: {
            "mittētis": "<i>Mittētis</i> is the future: “you (pl.) will send”.",
            "mīsistis": "<i>Mīsistis</i> is the perfect: “you (pl.) sent”.",
            "mittite": "<i>Mittite</i> is the imperative: “send!”"
          },
          clues: [
            { say: "The perfect stem is <i>mīs-</i>.", eliminates: "mīsistis" },
            { say: "<b>ē</b> marks the future in the third conjugation.", eliminates: "mittētis" }
          ],
          why: "Third conjugation: <b>ā</b> before <b>-tis</b>." },
        { id: "c28-third-7", type: "choice", shuffle: true,
          prompt: ISSUBJ,
          options: forms(["discant", "discunt", "discent", "didicērunt"]), answer: "discant",
          whyNot: {
            "discunt": "<i>Discunt</i> is the present indicative: “they learn”.",
            "discent": "<i>Discent</i> is the future: “they will learn”.",
            "didicērunt": "<i>Didicērunt</i> is the perfect: “they learned”."
          },
          clues: [
            { say: "<b>-ērunt</b> ends a perfect.", eliminates: "didicērunt" },
            { say: "<b>-unt</b> ends the plain present.", eliminates: "discunt" }
          ],
          why: "<i>Discere</i> is third conjugation: <b>a</b> before <b>-nt</b>. “Let them learn.”" },
        { id: "c28-third-8", type: "choice", shuffle: true,
          prompt: WHATIS("audiet"),
          options: tms(["fi", "ps", "pi", "pf"]), answer: "fi",
          whyNot: {
            ps: "The subjunctive of the fourth conjugation has <b>ia</b>: <i>audiat</i>.",
            pi: "The present indicative is <i>audit</i>.",
            pf: "The perfect is <i>audīvit</i>, with <b>-v-</b>."
          },
          clues: [
            { say: "No <b>-v-</b> stands in this word.", eliminates: "pf" },
            { say: "The plain present has no <b>e</b>: <i>audit</i>.", eliminates: "pi" }
          ],
          why: "Fourth conjugation: <i>audit</i>, “he hears”; <i>audiet</i>, “he will hear”; <i>audiat</i>, “let him hear”. Here <b>-ie-</b>: the future." },
        { id: "c28-third-9", type: "choice", shuffle: true,
          prompt: SUBJOF("sentiō"),
          options: forms(["sentiam", "sentiēbam", "sēnsī", "sentīre"]), answer: "sentiam",
          whyNot: {
            "sentiēbam": "<i>Sentiēbam</i> is the imperfect: “I was feeling”.",
            "sēnsī": "<i>Sēnsī</i> is the perfect: “I felt”.",
            "sentīre": "<i>Sentīre</i> is the infinitive: “to feel”."
          },
          clues: [
            { say: "<b>-bā-</b> marks the imperfect.", eliminates: "sentiēbam" },
            { say: "The stem <i>sēns-</i> is the perfect’s.", eliminates: "sēnsī" }
          ],
          why: "Fourth conjugation: <b>ia</b>, and <b>-m</b> for “I”. The same form is also the future, “I will feel”: the sentence decides." },
        { id: "c28-third-10", type: "choice", shuffle: true,
          prompt: SUBJOF("venīs"),
          options: forms(["veniās", "veniēs", "vēnistī", "venī"]), answer: "veniās",
          whyNot: {
            "veniēs": "<i>Veniēs</i> is the future: “you (sg.) will come”.",
            "vēnistī": "<i>Vēnistī</i> is the perfect: “you (sg.) came”.",
            "venī": "<i>Venī</i> is the imperative: “come!”"
          },
          clues: [
            { say: "The long <b>ē</b> of the stem marks the perfect.", eliminates: "vēnistī" },
            { say: "The subjunctive names its person.", eliminates: "venī" }
          ],
          why: "Fourth conjugation: <b>-iā-</b> before <b>-s</b>. With <b>-iē-</b> the form would be the future." },
        { id: "c28-third-11", type: "choice", shuffle: true,
          prompt: LATIN("let us hear"),
          options: forms(["audiāmus", "audīmus", "audiēmus", "audīte"]), answer: "audiāmus",
          whyNot: {
            "audīmus": "<i>Audīmus</i> is a fact: “we hear”.",
            "audiēmus": "<i>Audiēmus</i> is the future: “we will hear”.",
            "audīte": "<i>Audīte</i> is an order to several: “hear!”"
          },
          clues: [
            { say: "<b>-iē-</b> marks the future here.", eliminates: "audiēmus" },
            { say: "“Let us” speaks of “we”, not of “you”.", eliminates: "audīte" }
          ],
          why: "<i>Audīre</i> is fourth conjugation: <b>-iā-</b> before <b>-mus</b>. “Let us hear.”" },
        { id: "c28-third-12", type: "choice", shuffle: true,
          prompt: ISSUBJ,
          options: forms(["inveniātis", "invenītis", "inveniētis", "invēnistis"]), answer: "inveniātis",
          whyNot: {
            "invenītis": "<i>Invenītis</i> is the present indicative: “you (pl.) find”.",
            "inveniētis": "<i>Inveniētis</i> is the future: “you (pl.) will find”.",
            "invēnistis": "<i>Invēnistis</i> is the perfect: “you (pl.) found”."
          },
          clues: [
            { say: "<b>-istis</b> ends a perfect.", eliminates: "invēnistis" },
            { say: "<b>-iē-</b> marks the future here.", eliminates: "inveniētis" }
          ],
          why: "<i>Invenīre</i> is fourth conjugation: <b>-iā-</b> before <b>-tis</b>." },
        { id: "c28-third-13", type: "choice", shuffle: true,
          prompt: WHATIS("capit"),
          options: tms(["pi", "ps", "fi", "ii"]), answer: "pi",
          whyNot: {
            ps: "The subjunctive of an <b>-iō</b> verb has <b>ia</b>: <i>capiat</i>.",
            fi: "The future is <i>capiet</i>, with <b>-ie-</b>.",
            ii: "The imperfect is <i>capiēbat</i>, with <b>-bā-</b>."
          },
          clues: [
            { say: "No <b>-bā-</b> stands in this word.", eliminates: "ii" },
            { say: "No <b>a</b> stands before the ending.", eliminates: "ps" }
          ],
          why: "<i>Capiō</i> is an <b>-iō</b> verb: <i>capit</i>, “he takes”, is the plain fact; <i>capiet</i>, “he will take”; <i>capiat</i>, “let him take”." },
        { id: "c28-third-14", type: "choice", shuffle: true,
          prompt: SUBJOF("faciunt"),
          options: forms(["faciant", "facient", "fēcērunt", "facite"]), answer: "faciant",
          whyNot: {
            "facient": "<i>Facient</i> is the future: “they will do”.",
            "fēcērunt": "<i>Fēcērunt</i> is the perfect: “they did”.",
            "facite": "<i>Facite</i> is the imperative: “do!”"
          },
          clues: [
            { say: "<b>-ērunt</b> ends a perfect.", eliminates: "fēcērunt" },
            { say: "<b>-ie-</b> marks the future here.", eliminates: "facient" }
          ],
          why: "<i>Faciō</i> is an <b>-iō</b> verb: <b>ia</b> before <b>-nt</b>. “Let them do it.”" }
      ]
    },
    /* ============================ FILE 5 ============================ */
    {
      id: "c28-passive", n: 5, title: "Laudētur and Moneātur", notebook: "c28-subj-passive-1",
      blurb: "The passive endings on the same vowels: lauder, monear.",
      briefing: [
        { mood: "wave",
          say: "The passive needs nothing new. Keep the subjunctive’s vowel and add the passive endings: <b>-r</b>, -ris, -tur, -mur, -minī, -ntur." },
        { mood: "point",
          say: "<i>Lauder, laudēris, laudētur, laudēmur, laudēminī, laudentur</i>. And with <b>ea</b>: <i>monear, moneāris, moneātur</i> and so on." },
        { mood: "think", show: "recap",
          say: "One vowel apart again: <i>laudātur</i>, “he is praised”; <i>laudētur</i>, “let him be praised”. <i>Monētur</i>, “he is warned”; <i>moneātur</i>." },
        { mood: "search", point: "notebook",
          say: "The subject still gets the action. Read the vowel for the mood and the ending for the person. The <b>Notebook</b> has both verbs." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "lauder, laudēris, laudētur" },
          { k: "verb", text: "laudēmur, laudēminī, laudentur" },
          { k: "verb", text: "monear, moneāris, moneātur" },
          { k: "verb", text: "moneāmur, moneāminī, moneantur" },
          { k: "verb", text: "laudātur: a fact; laudētur: subjunctive" }
        ]
      },
      questions: [
        { id: "c28-passive-1", type: "choice", shuffle: true,
          prompt: SUBJOF("laudātur"),
          options: forms(["laudētur", "laudābitur", "laudātus est", "laudārī"]), answer: "laudētur",
          whyNot: {
            "laudābitur": "<i>Laudābitur</i> is the future: “he will be praised”.",
            "laudātus est": "<i>Laudātus est</i> is the perfect: “he was praised”.",
            "laudārī": "<i>Laudārī</i> is the infinitive: “to be praised”."
          },
          clues: [
            { say: "<b>-bi-</b> marks a future.", eliminates: "laudābitur" },
            { say: "The present subjunctive is one word.", eliminates: "laudātus est" }
          ],
          why: "The vowel changes as in the active, <b>ē</b> for <b>ā</b>, and the passive ending <b>-tur</b> stays: “let him be praised”." },
        { id: "c28-passive-2", type: "choice", shuffle: true,
          prompt: SUBJOF("laudor"),
          options: forms(["lauder", "laudābor", "laudem", "laudārī"]), answer: "lauder",
          whyNot: {
            "laudābor": "<i>Laudābor</i> is the future: “I will be praised”.",
            "laudem": "<i>Laudem</i> is the active subjunctive: “let me praise”.",
            "laudārī": "<i>Laudārī</i> is the infinitive: “to be praised”."
          },
          clues: [
            { say: "<b>-bor</b> ends a future.", eliminates: "laudābor" },
            { say: "A passive “I” ends in <b>-r</b>.", eliminates: "laudem" }
          ],
          why: "<b>e</b> for <b>a</b>, and <b>-r</b> for the passive “I”. Compare <i>laudor</i>, “I am praised”." },
        { id: "c28-passive-3", type: "choice", shuffle: true,
          prompt: WHATIS("amēris"),
          options: tms(["ps", "pi", "fi", "ii"]), answer: "ps",
          whyNot: {
            pi: "The present indicative is <i>amāris</i>, with <b>ā</b>.",
            fi: "The future is <i>amāberis</i>, with <b>-be-</b>.",
            ii: "The imperfect is <i>amābāris</i>, with <b>-bā-</b>."
          },
          clues: [
            { say: "No <b>-bā-</b> stands in this word.", eliminates: "ii" },
            { say: "No <b>-be-</b> stands in this word.", eliminates: "fi" }
          ],
          why: "<i>Amāre</i> is first conjugation, so this <b>ē</b> is the subjunctive’s. The ending <b>-ris</b> is the passive “you (sg.)”." },
        { id: "c28-passive-4", type: "choice", shuffle: true,
          prompt: WHOIS("vocēminī"),
          options: persons(["2p", "1p", "3p", "2s"]), answer: "2p",
          whyNot: {
            "1p": "“We” ends in <b>-mur</b>: <i>vocēmur</i>.",
            "3p": "“They” ends in <b>-ntur</b>: <i>vocentur</i>.",
            "2s": "“You (sg.)” ends in <b>-ris</b>: <i>vocēris</i>."
          },
          clues: [
            { say: "<b>-minī</b> names several people.", eliminates: "2s" },
            { say: "The word does not end in <b>-ntur</b>.", eliminates: "3p" }
          ],
          why: "<b>-minī</b> is the passive ending for “you (pl.)”. The <b>ē</b> of a first-conjugation verb marks the subjunctive." },
        { id: "c28-passive-5", type: "choice", shuffle: true,
          prompt: ISSUBJ,
          options: forms(["servēmur", "servāmur", "servābimur", "servābāmur"]), answer: "servēmur",
          whyNot: {
            "servāmur": "<i>Servāmur</i> is the present indicative: “we are saved”.",
            "servābimur": "<i>Servābimur</i> is the future: “we will be saved”.",
            "servābāmur": "<i>Servābāmur</i> is the imperfect: “we were being saved”."
          },
          clues: [
            { say: "<b>-bi-</b> marks a future.", eliminates: "servābimur" },
            { say: "<b>-bā-</b> marks the imperfect.", eliminates: "servābāmur" }
          ],
          why: "<i>Servāre</i> is first conjugation: <b>ē</b> for <b>ā</b>, then the passive <b>-mur</b>. “Let us be saved.”" },
        { id: "c28-passive-6", type: "choice", shuffle: true,
          prompt: LATIN("let them be praised"),
          options: forms(["laudentur", "laudantur", "laudābuntur", "laudent"]), answer: "laudentur",
          whyNot: {
            "laudantur": "<i>Laudantur</i> is a fact: “they are praised”.",
            "laudābuntur": "<i>Laudābuntur</i> is the future: “they will be praised”.",
            "laudent": "<i>Laudent</i> is active: “let them praise”."
          },
          clues: [
            { say: "<b>-bu-</b> marks a future.", eliminates: "laudābuntur" },
            { say: "“Be praised” is passive: it needs <b>-ntur</b>.", eliminates: "laudent" }
          ],
          why: "<b>e</b> for <b>a</b>, and the passive ending <b>-ntur</b>: “let them be praised”." },
        { id: "c28-passive-7", type: "choice", shuffle: true,
          prompt: SUBJOF("moneor"),
          options: forms(["monear", "monēbor", "moneam", "monērī"]), answer: "monear",
          whyNot: {
            "monēbor": "<i>Monēbor</i> is the future: “I will be warned”.",
            "moneam": "<i>Moneam</i> is the active subjunctive: “let me warn”.",
            "monērī": "<i>Monērī</i> is the infinitive: “to be warned”."
          },
          clues: [
            { say: "<b>-bor</b> ends a future.", eliminates: "monēbor" },
            { say: "A passive “I” ends in <b>-r</b>.", eliminates: "moneam" }
          ],
          why: "Second conjugation: <b>ea</b>, and <b>-r</b> for the passive “I”. Compare <i>moneor</i>, “I am warned”." },
        { id: "c28-passive-8", type: "choice", shuffle: true,
          prompt: WHATIS("moneāris"),
          options: tms(["ps", "pi", "fi", "ii"]), answer: "ps",
          whyNot: {
            pi: "The present indicative is <i>monēris</i>, “you (sg.) are warned”.",
            fi: "The future is <i>monēberis</i>, with <b>-be-</b>.",
            ii: "The imperfect is <i>monēbāris</i>, with <b>-bā-</b>."
          },
          clues: [
            { say: "No <b>-bā-</b> stands in this word.", eliminates: "ii" },
            { say: "No <b>-be-</b> stands in this word.", eliminates: "fi" }
          ],
          why: "Second conjugation: <b>-eā-</b> is the subjunctive’s, and <b>-ris</b> is the passive “you (sg.)”." },
        { id: "c28-passive-9", type: "choice", shuffle: true,
          prompt: SUBJOF("tenētur"),
          options: forms(["teneātur", "tenēbitur", "tentus est", "teneat"]), answer: "teneātur",
          whyNot: {
            "tenēbitur": "<i>Tenēbitur</i> is the future: “he will be held”.",
            "tentus est": "<i>Tentus est</i> is the perfect: “he was held”.",
            "teneat": "<i>Teneat</i> is active: “let him hold”."
          },
          clues: [
            { say: "<b>-bi-</b> marks a future.", eliminates: "tenēbitur" },
            { say: "A passive “he” ends in <b>-tur</b>.", eliminates: "teneat" }
          ],
          why: "Second conjugation: an <b>ā</b> follows the <b>e</b>, and the passive ending <b>-tur</b> stays." },
        { id: "c28-passive-10", type: "choice", shuffle: true,
          prompt: WHOIS("moveāmur"),
          options: persons(["1p", "2p", "3p", "1s"]), answer: "1p",
          whyNot: {
            "2p": "“You (pl.)” ends in <b>-minī</b>: <i>moveāminī</i>.",
            "3p": "“They” ends in <b>-ntur</b>: <i>moveantur</i>.",
            "1s": "“I” ends in <b>-r</b> alone: <i>movear</i>."
          },
          clues: [
            { say: "The word does not end in <b>-minī</b>.", eliminates: "2p" },
            { say: "The word does not end in <b>-ntur</b>.", eliminates: "3p" }
          ],
          why: "<b>-mur</b> is the passive ending for “we”. The <b>-eā-</b> of a second-conjugation verb marks the subjunctive." },
        { id: "c28-passive-11", type: "choice", shuffle: true,
          prompt: ISSUBJ,
          options: forms(["doceāminī", "docēminī", "docēbiminī", "docēbāminī"]), answer: "doceāminī",
          whyNot: {
            "docēminī": "<i>Docēminī</i> is the present indicative: “you (pl.) are taught”.",
            "docēbiminī": "<i>Docēbiminī</i> is the future: “you (pl.) will be taught”.",
            "docēbāminī": "<i>Docēbāminī</i> is the imperfect: “you (pl.) were being taught”."
          },
          clues: [
            { say: "<b>-bi-</b> marks a future.", eliminates: "docēbiminī" },
            { say: "<b>-bā-</b> marks the imperfect.", eliminates: "docēbāminī" }
          ],
          why: "<i>Docēre</i> is second conjugation: <b>-eā-</b>, then the passive <b>-minī</b>." },
        { id: "c28-passive-12", type: "choice", shuffle: true,
          prompt: LATIN("let them be warned"),
          options: forms(["moneantur", "monentur", "monēbuntur", "moneant"]), answer: "moneantur",
          whyNot: {
            "monentur": "<i>Monentur</i> is a fact: “they are warned”.",
            "monēbuntur": "<i>Monēbuntur</i> is the future: “they will be warned”.",
            "moneant": "<i>Moneant</i> is active: “let them warn”."
          },
          clues: [
            { say: "<b>-bu-</b> marks a future.", eliminates: "monēbuntur" },
            { say: "“Be warned” is passive: it needs <b>-ntur</b>.", eliminates: "moneant" }
          ],
          why: "Second conjugation: <b>ea</b>, and the passive ending <b>-ntur</b>: “let them be warned”." },
        { id: "c28-passive-13", type: "choice", shuffle: true,
          prompt: WHATIS("laudātur"),
          options: tms(["pi", "ps", "fi", "ii"]), answer: "pi",
          whyNot: {
            ps: "The subjunctive of <i>laudāre</i> has <b>ē</b>: <i>laudētur</i>.",
            fi: "The future is <i>laudābitur</i>, with <b>-bi-</b>.",
            ii: "The imperfect is <i>laudābātur</i>, with <b>-bā-</b>."
          },
          clues: [
            { say: "No <b>-bi-</b> stands in this word.", eliminates: "fi" },
            { say: "No <b>-bā-</b> stands in this word.", eliminates: "ii" }
          ],
          why: "<i>Laudāre</i> is first conjugation: <b>ā</b> is its own vowel, so <i>laudātur</i>, “he is praised”, is a plain fact." },
        { id: "c28-passive-14", type: "choice", shuffle: true,
          prompt: WHATIS("movētur"),
          options: tms(["pi", "ps", "fi", "ii"]), answer: "pi",
          whyNot: {
            ps: "The subjunctive of <i>movēre</i> adds an <b>a</b>: <i>moveātur</i>.",
            fi: "The future is <i>movēbitur</i>, with <b>-bi-</b>.",
            ii: "The imperfect is <i>movēbātur</i>, with <b>-bā-</b>."
          },
          clues: [
            { say: "No <b>-bi-</b> stands in this word.", eliminates: "fi" },
            { say: "No <b>-bā-</b> stands in this word.", eliminates: "ii" }
          ],
          why: "<i>Movēre</i> is second conjugation: <b>ē</b> is its own vowel, so <i>movētur</i>, “it is moved”, is a plain fact. It only looks like <i>laudētur</i>." }
      ]
    },
    /* ============================ FILE 6 ============================ */
    {
      id: "c28-driven", n: 6, title: "Agātur, Audiātur, Capiātur", notebook: "c28-subj-passive-2",
      blurb: "The passive with a and ia: agātur beside agitur and agētur.",
      briefing: [
        { mood: "wave",
          say: "The same step for the last three: <i>agar, agāris, agātur, agāmur, agāminī, agantur</i>. With <b>ia</b>: <i>audiar</i> and <i>capiar</i>." },
        { mood: "point",
          say: "Mind the three neighbors: <i>agitur</i>, “it is done”; <i>agētur</i>, “it will be done”; <i>agātur</i>, “let it be done”." },
        { mood: "think", show: "recap",
          say: "<i>Agar</i> is two things, like <i>agam</i>: “I will be led” and also the subjunctive. So are <i>audiar</i> and <i>capiar</i>." },
        { mood: "search", point: "notebook",
          say: "<i>Audītur, audiētur, audiātur</i>; <i>capitur, capiētur, capiātur</i>. Vowel first, then the ending. The <b>Notebook</b> has all three." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "agitur: is done; agētur: will be done" },
          { k: "verb", text: "agātur: let it be done" },
          { k: "verb", text: "agar, agāris, agātur, agāmur …" },
          { k: "verb", text: "audiar, audiāris …; capiar, capiāris …" },
          { k: "verb", text: "agar, audiar, capiar: the future too" }
        ]
      },
      questions: [
        { id: "c28-driven-1", type: "choice", shuffle: true,
          prompt: WHATIS("agātur"),
          options: tms(["ps", "pi", "fi", "ii"]), answer: "ps",
          whyNot: {
            pi: "The present indicative is <i>agitur</i>, with <b>i</b>.",
            fi: "The future is <i>agētur</i>, with <b>ē</b>.",
            ii: "The imperfect is <i>agēbātur</i>, with <b>-bā-</b>."
          },
          clues: [
            { say: "No <b>-bā-</b> stands in this word.", eliminates: "ii" },
            { say: "The vowel before <b>-tur</b> is not <b>i</b>.", eliminates: "pi" }
          ],
          why: "Third conjugation: <i>agitur</i>, “it is done”; <i>agētur</i>, “it will be done”; <i>agātur</i>, “let it be done”. The <b>ā</b> is the subjunctive’s." },
        { id: "c28-driven-2", type: "choice", shuffle: true,
          prompt: WHATIS("agētur"),
          options: tms(["fi", "ps", "pi", "ii"]), answer: "fi",
          whyNot: {
            ps: "The subjunctive of the third conjugation has <b>ā</b>: <i>agātur</i>.",
            pi: "The present is <i>agitur</i>, with <b>i</b>.",
            ii: "The imperfect is <i>agēbātur</i>, with <b>-bā-</b>."
          },
          clues: [
            { say: "No <b>-bā-</b> stands in this word.", eliminates: "ii" },
            { say: "The vowel before <b>-tur</b> is not <b>i</b>.", eliminates: "pi" }
          ],
          why: "In the third conjugation <b>ē</b> marks the future: “it will be done”. <i>Agere</i> is no first-conjugation verb, so this is no subjunctive like <i>laudētur</i>." },
        { id: "c28-driven-3", type: "choice", shuffle: true,
          prompt: "<i>mittar</i> can be two things. Which two?",
          options: meanings([["futsub", "Future, or present subjunctive"], ["pressub", "Present, or present subjunctive"], ["futimp", "Future, or imperfect"], ["onlyfut", "Only a future"]]), answer: "futsub",
          whyNot: {
            pressub: "The present indicative is <i>mittor</i>, “I am sent”.",
            futimp: "The imperfect is <i>mittēbar</i>, with <b>-bā-</b>.",
            onlyfut: "It is the future, “I will be sent”, but the subjunctive has the very same form."
          },
          clues: [
            { say: "No <b>-bā-</b> stands in this word.", eliminates: "futimp" },
            { say: "The present indicative says “I” with <b>-or</b>.", eliminates: "pressub" }
          ],
          why: "As <i>mittam</i> is both “I will send” and the subjunctive, <i>mittar</i> is both “I will be sent” and the subjunctive. The sentence decides." },
        { id: "c28-driven-4", type: "choice", shuffle: true,
          prompt: SUBJOF("dūceris"),
          options: forms(["dūcāris", "dūcēris", "ductus es", "dūcī"]), answer: "dūcāris",
          whyNot: {
            "dūcēris": "With a long <b>ē</b>, <i>dūcēris</i> is the future: “you (sg.) will be led”.",
            "ductus es": "<i>Ductus es</i> is the perfect: “you (sg.) were led”.",
            "dūcī": "<i>Dūcī</i> is the infinitive: “to be led”."
          },
          clues: [
            { say: "The present subjunctive is one word.", eliminates: "ductus es" },
            { say: "The subjunctive names its person.", eliminates: "dūcī" }
          ],
          why: "Third conjugation: <b>ā</b> before the passive <b>-ris</b>. One vowel tells three forms apart: short <b>e</b> the fact, long <b>ē</b> the future, <b>ā</b> the subjunctive." },
        { id: "c28-driven-5", type: "choice", shuffle: true,
          prompt: WHOIS("regāmur"),
          options: persons(["1p", "2p", "3p", "1s"]), answer: "1p",
          whyNot: {
            "2p": "“You (pl.)” ends in <b>-minī</b>: <i>regāminī</i>.",
            "3p": "“They” ends in <b>-ntur</b>: <i>regantur</i>.",
            "1s": "“I” ends in <b>-r</b> alone: <i>regar</i>."
          },
          clues: [
            { say: "The word does not end in <b>-minī</b>.", eliminates: "2p" },
            { say: "The word does not end in <b>-ntur</b>.", eliminates: "3p" }
          ],
          why: "<b>-mur</b> is the passive ending for “we”, and the third conjugation’s <b>ā</b> marks the subjunctive. The fact is <i>regimur</i>, “we are ruled”." },
        { id: "c28-driven-6", type: "choice", shuffle: true,
          prompt: ISSUBJ,
          options: forms(["mittāminī", "mittiminī", "mittēminī", "mittēbāminī"]), answer: "mittāminī",
          whyNot: {
            "mittiminī": "<i>Mittiminī</i> is the present indicative: “you (pl.) are sent”.",
            "mittēminī": "<i>Mittēminī</i> is the future: “you (pl.) will be sent”.",
            "mittēbāminī": "<i>Mittēbāminī</i> is the imperfect: “you (pl.) were being sent”."
          },
          clues: [
            { say: "<b>-bā-</b> marks the imperfect.", eliminates: "mittēbāminī" },
            { say: "<b>ē</b> marks the future in the third conjugation.", eliminates: "mittēminī" }
          ],
          why: "<i>Mittere</i> is third conjugation: <b>ā</b>, then the passive <b>-minī</b>." },
        { id: "c28-driven-7", type: "choice", shuffle: true,
          prompt: LATIN("let them be read"),
          options: forms(["legantur", "leguntur", "legentur", "legant"]), answer: "legantur",
          whyNot: {
            "leguntur": "<i>Leguntur</i> is a fact: “they are read”.",
            "legentur": "<i>Legentur</i> is the future: “they will be read”.",
            "legant": "<i>Legant</i> is active: “let them read”."
          },
          clues: [
            { say: "<b>e</b> marks the future in the third conjugation.", eliminates: "legentur" },
            { say: "“Be read” is passive: it needs <b>-ntur</b>.", eliminates: "legant" }
          ],
          why: "<i>Legere</i> is third conjugation: <b>a</b> before the passive <b>-ntur</b>. “Let them be read.”" },
        { id: "c28-driven-8", type: "choice", shuffle: true,
          prompt: WHATIS("audiēbātur"),
          options: tms(["ii", "ps", "pi", "fi"]), answer: "ii",
          whyNot: {
            ps: "The subjunctive is <i>audiātur</i>, with <b>-iā-</b> before the ending.",
            pi: "The present indicative is <i>audītur</i>.",
            fi: "The future is <i>audiētur</i>, with <b>-iē-</b> and no <b>-bā-</b>."
          },
          clues: [
            { say: "The present has no sign before its ending: <i>audītur</i>.", eliminates: "pi" },
            { say: "The subjunctive would have <b>-iā-</b>.", eliminates: "ps" }
          ],
          why: "<b>-bā-</b> marks the imperfect: <i>audiēbātur</i>, “it was being heard”. Beside it stand <i>audītur</i>, <i>audiētur</i> and the subjunctive <i>audiātur</i>." },
        { id: "c28-driven-9", type: "choice", shuffle: true,
          prompt: SUBJOF("audior"),
          options: forms(["audiar", "audiēbar", "audiam", "audīrī"]), answer: "audiar",
          whyNot: {
            "audiēbar": "<i>Audiēbar</i> is the imperfect: “I was being heard”.",
            "audiam": "<i>Audiam</i> is active: “let me hear”, or “I will hear”.",
            "audīrī": "<i>Audīrī</i> is the infinitive: “to be heard”."
          },
          clues: [
            { say: "<b>-bā-</b> marks the imperfect.", eliminates: "audiēbar" },
            { say: "A passive “I” ends in <b>-r</b>.", eliminates: "audiam" }
          ],
          why: "Fourth conjugation: <b>ia</b>, and <b>-r</b> for the passive “I”. The same form is also the future, “I will be heard”." },
        { id: "c28-driven-10", type: "choice", shuffle: true,
          prompt: SUBJOF("invenīris"),
          options: forms(["inveniāris", "inveniēris", "inventus es", "invenīrī"]), answer: "inveniāris",
          whyNot: {
            "inveniēris": "<i>Inveniēris</i> is the future: “you (sg.) will be found”.",
            "inventus es": "<i>Inventus es</i> is the perfect: “you (sg.) were found”.",
            "invenīrī": "<i>Invenīrī</i> is the infinitive: “to be found”."
          },
          clues: [
            { say: "The present subjunctive is one word.", eliminates: "inventus es" },
            { say: "<b>-iē-</b> marks the future here.", eliminates: "inveniēris" }
          ],
          why: "Fourth conjugation: <b>-iā-</b> before the passive <b>-ris</b>." },
        { id: "c28-driven-11", type: "choice", shuffle: true,
          prompt: WHOIS("audiāminī"),
          options: persons(["2p", "1p", "3p", "2s"]), answer: "2p",
          whyNot: {
            "1p": "“We” ends in <b>-mur</b>: <i>audiāmur</i>.",
            "3p": "“They” ends in <b>-ntur</b>: <i>audiantur</i>.",
            "2s": "“You (sg.)” ends in <b>-ris</b>: <i>audiāris</i>."
          },
          clues: [
            { say: "<b>-minī</b> names several people.", eliminates: "2s" },
            { say: "The word does not end in <b>-mur</b>.", eliminates: "1p" }
          ],
          why: "<b>-minī</b> is the passive ending for “you (pl.)”. The fourth conjugation’s <b>-iā-</b> marks the subjunctive." },
        { id: "c28-driven-12", type: "choice", shuffle: true,
          prompt: WHATIS("capiātur"),
          options: tms(["ps", "pi", "fi", "ii"]), answer: "ps",
          whyNot: {
            pi: "The present indicative is <i>capitur</i>.",
            fi: "The future is <i>capiētur</i>, with <b>-iē-</b>.",
            ii: "The imperfect is <i>capiēbātur</i>, with <b>-bā-</b>."
          },
          clues: [
            { say: "No <b>-bā-</b> stands in this word.", eliminates: "ii" },
            { say: "<b>-iē-</b> would be the future.", eliminates: "fi" }
          ],
          why: "<i>Capiō</i> is an <b>-iō</b> verb: <i>capitur</i>, “it is taken”; <i>capiētur</i>, “it will be taken”; <i>capiātur</i>, “let it be taken”." },
        { id: "c28-driven-13", type: "choice", shuffle: true,
          prompt: ISSUBJ,
          options: forms(["accipiantur", "accipiuntur", "accipientur", "accipiēbantur"]), answer: "accipiantur",
          whyNot: {
            "accipiuntur": "<i>Accipiuntur</i> is the present indicative: “they are received”.",
            "accipientur": "<i>Accipientur</i> is the future: “they will be received”.",
            "accipiēbantur": "<i>Accipiēbantur</i> is the imperfect: “they were being received”."
          },
          clues: [
            { say: "<b>-bā-</b> marks the imperfect.", eliminates: "accipiēbantur" },
            { say: "<b>-ie-</b> marks the future here.", eliminates: "accipientur" }
          ],
          why: "<i>Accipiō</i> is an <b>-iō</b> verb: <b>ia</b> before the passive <b>-ntur</b>." },
        { id: "c28-driven-14", type: "choice", shuffle: true,
          prompt: SUBJOF("caperis"),
          options: forms(["capiāris", "capiēris", "captus es", "capī"]), answer: "capiāris",
          whyNot: {
            "capiēris": "<i>Capiēris</i> is the future: “you (sg.) will be taken”.",
            "captus es": "<i>Captus es</i> is the perfect: “you (sg.) were taken”.",
            "capī": "<i>Capī</i> is the infinitive: “to be taken”."
          },
          clues: [
            { say: "The present subjunctive is one word.", eliminates: "captus es" },
            { say: "The subjunctive names its person.", eliminates: "capī" }
          ],
          why: "<i>Capiō</i> is an <b>-iō</b> verb: <b>-iā-</b> before the passive <b>-ris</b>. The fact, <i>caperis</i>, has no <b>i</b>; the subjunctive brings it back." }
      ]
    },
    /* ============================ FILE 7 ============================ */
    {
      id: "c28-jussive", n: 7, title: "Let Us: The Jussive", notebook: "c28-subj-active-1",
      blurb: "A subjunctive as the main verb: let him, let us. “Not” is nē.",
      briefing: [
        { mood: "wave",
          say: "A subjunctive can be the main verb of its sentence. Then it urges or orders: the <b>jussive</b>, from <i>iubeō</i>, “I order”." },
        { mood: "point",
          say: "English says “let”: <i>Discat</i>, “Let him learn.” <i>Discāmus</i>, “Let us learn.” <i>Discipulī discant</i>, “Let the students learn.”" },
        { mood: "think", show: "recap",
          say: "It speaks mostly of “us”, “him” and “them”. For “you” Latin has the imperative: <i>disce!</i> “Let me” is rare: <i>cōgitem</i>." },
        { mood: "search",
          say: "Its “not” is <b>nē</b>, never <i>nōn</i>: <i>Nē discēdāmus</i>, “Let us not go away.” The passive works too: <i>Cēna parētur</i>, “Let dinner be prepared.”" }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "discat: let him learn" },
          { k: "verb", text: "discāmus: let us learn" },
          { k: "verb", text: "nē discēdāmus: let us not go away" },
          { k: "verb", text: "cēna parētur: let dinner be prepared" },
          { k: "verb", text: "for “you”: the imperative, disce!" }
        ]
      },
      questions: [
        { id: "c28-jussive-1", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Magistrum", "acc", "magister"), T(P(vq("audiāmus", "audiō", "hear", "subjunctive"), "."))],
          translation: "<b>Let us hear</b> the teacher.",
          options: meanings([["let", "let us hear"], ["fact", "we hear"], ["will", "we will hear"], ["inf", "to hear"]]), answer: "let",
          whyNot: {
            fact: "“We hear” is <i>audīmus</i>, the indicative.",
            will: "“We will hear” is <i>audiēmus</i>, with <b>-iē-</b>.",
            inf: "“To hear” is <i>audīre</i>. <i>Audiāmus</i> has a person: “we”."
          },
          clues: [
            { say: "<b>-mus</b> names a person: “we”.", eliminates: "inf" },
            { say: "The fact would be <i>audīmus</i>.", eliminates: "fact" }
          ],
          why: "<i>Audiāmus</i> has the fourth conjugation’s <b>-iā-</b>: a subjunctive. As the main verb it urges: “<b>Let us hear</b> the teacher.”" },
        { id: "c28-jussive-2", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Let</u> the boy <u>come</u>.”" + GAP_PROMPT,
          words: [n("Puer", "nom", "puer"), T(P(sv("veniat", "veniō", "let … come"), "."))],
          translation: "<b>Let</b> the boy <b>come</b>.",
          options: forms(["veniat", "venit", "veniet", "venīre"]), answer: "veniat",
          whyNot: {
            "venit": "<i>Venit</i> is a fact: “the boy comes”.",
            "veniet": "<i>Veniet</i> is the future: “the boy will come”.",
            "venīre": "<i>Venīre</i> is the infinitive, “to come”. It cannot be the main verb here."
          },
          clues: [
            { say: "The main verb needs a person.", eliminates: "venīre" },
            { say: "<b>-ie-</b> marks the future here.", eliminates: "veniet" }
          ],
          why: "“Let … come” is the jussive: a subjunctive as the main verb. Fourth conjugation: <b>ia</b>, so <i>veniat</i>." },
        { id: "c28-jussive-3", type: "choice", shuffle: true,
          prompt: "What does a jussive do?",
          options: meanings([["urge", "Urges: let us, let him"], ["fact", "States a fact"], ["ask", "Asks a question"], ["name", "Names an action: to …"]]), answer: "urge",
          whyNot: {
            fact: "A fact stands in the indicative: <i>discit</i>, “he learns”.",
            ask: "A plain question keeps the indicative: “Does he learn?”",
            name: "Naming the action is the infinitive’s work: <i>discere</i>, “to learn”."
          },
          clues: [
            { say: "Facts belong to the indicative.", eliminates: "fact" },
            { say: "“To …” is the infinitive.", eliminates: "name" }
          ],
          why: "A <b>jussive</b> is a subjunctive used as the main verb. It urges or orders: <i>discāmus</i>, “let us learn”; <i>discat</i>, “let him learn”." },
        { id: "c28-jussive-4", type: "choice", shuffle: true, gap: true,
          prompt: "“Friends, let us <u>not</u> go away.”" + WORD_PROMPT,
          words: [P(n("Amīcī", "voc", "amīcus"), ","), T(NE("nē")), P(sv("discēdāmus", "discēdō", "let us go away"), ".")],
          translation: "Friends, let us <b>not</b> go away.",
          options: forms(["nē", "nōn", "numquam", "nihil"]), answer: "nē",
          whyNot: {
            "nōn": "<i>Nōn</i> says “not” of a fact: <i>nōn discēdimus</i>, “we are not going away”.",
            "numquam": "<i>Numquam</i> means “never”, and the English says only “not”.",
            "nihil": "<i>Nihil</i> means “nothing”."
          },
          clues: [
            { say: "<i>Nihil</i> is a noun: “nothing”.", eliminates: "nihil" },
            { say: "The English does not say “never”.", eliminates: "numquam" }
          ],
          why: "A jussive says “not” with its own little word: <i>Nē discēdāmus</i>, “Let us not go away.” <i>Nōn</i> stays with facts." },
        { id: "c28-jussive-5", type: "choice", shuffle: true,
          prompt: "Which persons does the jussive mostly speak of?",
          options: meanings([["13", "“We”, “he / she / it” and “they”"], ["2", "“You”, one or several"], ["1s", "Only “I”"], ["all", "Every person alike"]]), answer: "13",
          whyNot: {
            "2": "For “you” Latin mostly uses the imperative: <i>disce!</i>, <i>discite!</i>",
            "1s": "“Let me” is possible, as in <i>cōgitem</i>, but it is rare.",
            all: "The second person mostly leaves the work to the imperative."
          },
          clues: [
            { say: "“You” has a mood of its own for orders.", eliminates: "2" },
            { say: "<i>Cōgitem</i>, “let me think”, is the rare one.", eliminates: "1s" }
          ],
          why: "The jussive urges “us” and speaks of “him” or “them”: <i>discāmus</i>, <i>discat</i>, <i>discant</i>. For “you” the imperative does the work." },
        { id: "c28-jussive-6", type: "choice", shuffle: true, gap: true,
          prompt: "“<u>Let</u> the students <u>be silent</u>.”" + GAP_PROMPT,
          words: [n("Discipulī", "nom", "discipulus"), T(P(sv("taceant", "taceō", "let … be silent"), "."))],
          translation: "<b>Let</b> the students <b>be silent</b>.",
          options: forms(["taceant", "tacent", "tacēbunt", "tacēre"]), answer: "taceant",
          whyNot: {
            "tacent": "<i>Tacent</i> is a fact: “the students are silent”.",
            "tacēbunt": "<i>Tacēbunt</i> is the future: “they will be silent”.",
            "tacēre": "<i>Tacēre</i> is the infinitive, “to be silent”: it has no person."
          },
          clues: [
            { say: "<b>-bu-</b> marks a future.", eliminates: "tacēbunt" },
            { say: "The main verb needs a person.", eliminates: "tacēre" }
          ],
          why: "“Let … be silent” is a jussive. <i>Taceō</i> is second conjugation: <b>ea</b>, so <i>taceant</i>." },
        { id: "c28-jussive-7", type: "choice", shuffle: true,
          prompt: LATIN("Let dinner be prepared"),
          options: forms(["Cēna parētur", "Cēna parātur", "Cēna parābitur", "Cēnam paret"]), answer: "Cēna parētur",
          whyNot: {
            "Cēna parātur": "<i>Cēna parātur</i> is a fact: “Dinner is being prepared.”",
            "Cēna parābitur": "<i>Cēna parābitur</i> is the future: “Dinner will be prepared.”",
            "Cēnam paret": "<i>Cēnam paret</i> is active: “Let him prepare dinner.”"
          },
          clues: [
            { say: "<b>-bi-</b> marks a future.", eliminates: "Cēna parābitur" },
            { say: "Dinner does nothing here: it is the subject of a passive.", eliminates: "Cēnam paret" }
          ],
          why: "<i>Parāre</i> is first conjugation: <b>ē</b> for <b>ā</b>, with the passive <b>-tur</b>. <i>Cēna</i> is the subject: “Let dinner be prepared.”" },
        { id: "c28-jussive-8", type: "choice", shuffle: true,
          prompt: "<i>Scrībe!</i> tells “you”: write! Which says “let him write”?",
          options: forms(["scrībat", "scrībit", "scrībet", "scrībere"]), answer: "scrībat",
          whyNot: {
            "scrībit": "<i>Scrībit</i> is a fact: “he writes”.",
            "scrībet": "<i>Scrībet</i> is the future: “he will write”.",
            "scrībere": "<i>Scrībere</i> is the infinitive: “to write”."
          },
          clues: [
            { say: "<b>e</b> marks the future in the third conjugation.", eliminates: "scrībet" },
            { say: "“Let him” needs a person: <b>-t</b>.", eliminates: "scrībere" }
          ],
          why: "The imperative speaks to “you”. For “him” Latin uses the jussive: third conjugation, with <b>a</b>." },
        { id: "c28-jussive-9", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [n("Bellum", "nom", "bellum"), T(n("pācī", "dat", "pāx")), P(sv("cēdat", "cēdō", "let … yield"), ".")],
          translation: "Let war yield <b>to peace</b>.",
          options: meanings([["dat", "Dative singular"], ["gen", "Genitive singular"], ["abl", "Ablative singular"], ["nom", "Nominative plural"]]), answer: "dat",
          whyNot: {
            gen: "The genitive is <i>pācis</i>, “of peace”.",
            abl: "The ablative is <i>pāce</i>.",
            nom: "The nominative plural would be <i>pācēs</i>. The subject here is <i>bellum</i>."
          },
          clues: [
            { say: "<i>Bellum</i> is the subject.", eliminates: "nom" },
            { say: "A third-declension genitive ends in <b>-is</b>.", eliminates: "gen" }
          ],
          why: "<i>Cēdō</i> here means “yield to”, and the one yielded to stands in the dative: <i>pācī</i>. The jussive <i>cēdat</i>: “let it yield”." },
        { id: "c28-jussive-10", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [n("Carmina", "nom", "carmen"), T(P(vq("audiantur", "audiō", "hear", "passive subjunctive"), "."))],
          translation: "<b>Let</b> the songs <b>be heard</b>.",
          options: meanings([["letp", "let them be heard"], ["fact", "they are heard"], ["will", "they will be heard"], ["leta", "let them hear"]]), answer: "letp",
          whyNot: {
            fact: "“They are heard” is <i>audiuntur</i>, the indicative.",
            will: "“They will be heard” is <i>audientur</i>, with <b>-ie-</b>.",
            leta: "“Let them hear” is active: <i>audiant</i>. Here the ending is the passive <b>-ntur</b>."
          },
          clues: [
            { say: "<b>-ntur</b> is a passive ending.", eliminates: "leta" },
            { say: "The fact would be <i>audiuntur</i>.", eliminates: "fact" }
          ],
          why: "<i>Audiantur</i> has the fourth conjugation’s <b>ia</b> and the passive <b>-ntur</b>. As the main verb it is a jussive: “Let the songs be heard.”" },
        { id: "c28-jussive-11", type: "choice", shuffle: true,
          prompt: SAYS("Nunc cōgitem"),
          options: meanings([["let", "Let me think now"], ["fact", "I am thinking now"], ["will", "I will think now"], ["order", "Think now!"]]), answer: "let",
          whyNot: {
            fact: "“I am thinking” is <i>cōgitō</i>, the indicative.",
            will: "“I will think” is <i>cōgitābō</i>, with <b>-bō</b>.",
            order: "An order to “you” is the imperative: <i>cōgitā!</i>"
          },
          clues: [
            { say: "The fact would be <i>cōgitō</i>.", eliminates: "fact" },
            { say: "<b>-m</b> says “I”, not “you”.", eliminates: "order" }
          ],
          why: "<i>Cōgitāre</i> is first conjugation: <b>e</b> for <b>a</b>, and <b>-m</b> for “I”. This is the rare “let me” of the jussive." },
        { id: "c28-jussive-12", type: "choice", shuffle: true,
          prompt: LATIN("Let us not be silent"),
          options: forms(["Nē taceāmus", "Nōn tacēmus", "Nōn taceāmus", "Nē tacēmus"]), answer: "Nē taceāmus",
          whyNot: {
            "Nōn tacēmus": "<i>Nōn tacēmus</i> is a fact: “We are not silent.”",
            "Nōn taceāmus": "The verb is right, but a jussive says “not” with <i>nē</i>.",
            "Nē tacēmus": "<i>Nē</i> is right, but <i>tacēmus</i> is the indicative: “we are silent”."
          },
          clues: [
            { say: "“Let us” needs the subjunctive: second conjugation, <b>ea</b>.", eliminates: "Nē tacēmus" },
            { say: "<i>Nōn</i> belongs to facts.", eliminates: "Nōn taceāmus" }
          ],
          why: "Two signs make a negative jussive: <b>nē</b> for “not”, and the subjunctive <i>taceāmus</i>, with <b>ea</b>." },
        { id: "c28-jussive-13", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [T(n("Prīnceps", "nom", "prīnceps")), n("lēgēs", "acc", "lēx"), P(sv("servet", "servō", "let … keep"), ".")],
          translation: "Let <b>the leader</b> keep the laws.",
          options: meanings([["nom", "Nominative singular"], ["acc", "Accusative singular"], ["dat", "Dative singular"], ["abl", "Ablative singular"]]), answer: "nom",
          whyNot: {
            acc: "English says “let him”, but Latin keeps the subject in the nominative. The accusative is <i>prīncipem</i>.",
            dat: "The dative is <i>prīncipī</i>.",
            abl: "The ablative is <i>prīncipe</i>."
          },
          clues: [
            { say: "The leader is the one who is to keep the laws.", eliminates: "acc" },
            { say: "A dative ends in <b>-ī</b> here: <i>prīncipī</i>.", eliminates: "dat" }
          ],
          why: "The subject of a jussive is a nominative like any subject: <i>prīnceps servet</i>. Only English turns it into “let him”." },
        { id: "c28-jussive-14", type: "choice", shuffle: true,
          prompt: SAYS("Discat aut discēdat"),
          options: meanings([["let", "Let him learn or go away"], ["fact", "He learns or goes away"], ["will", "He will learn or go away"], ["order", "Learn or go away!"]]), answer: "let",
          whyNot: {
            fact: "The facts would be <i>discit</i> and <i>discēdit</i>.",
            will: "The futures would be <i>discet</i> and <i>discēdet</i>, with <b>e</b>.",
            order: "Orders to “you” would be <i>disce</i> and <i>discēde</i>."
          },
          clues: [
            { say: "<b>-t</b> speaks of “him”, not to “you”.", eliminates: "order" },
            { say: "<b>e</b> would mark the future here.", eliminates: "will" }
          ],
          why: "Both verbs are third conjugation with <b>a</b>: two jussives side by side. “Let him learn or go away.”" }
      ]
    },
    /* ============================ FILE 8 ============================ */
    {
      id: "c28-purpose", n: 8, title: "Ut: In Order To", notebook: "c28-subj-active-2",
      blurb: "Ut with a subjunctive tells the purpose: to, so that.",
      briefing: [
        { mood: "wave",
          say: "Why does someone act? Latin answers with <b>ut</b> and a subjunctive: a <b>purpose clause</b>. <i>Venit ut discat</i>: “He comes to learn.”" },
        { mood: "point",
          say: "English has many ways: “to learn”, “in order to learn”, “so that he may learn”. Latin has one: <i>ut</i> with the subjunctive." },
        { mood: "think", show: "recap",
          say: "Latin prose does not use the infinitive for a purpose. “He comes to learn” is <i>venit ut discat</i>, never <i>venit discere</i>." },
        { mood: "search",
          say: "The clause may have its own subject: <i>Docet ut discipulī discant</i>, “He teaches so that the students may learn.”" }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "ut + subjunctive: the purpose" },
          { k: "verb", text: "venit ut discat: he comes to learn" },
          { k: "verb", text: "to, in order to, so that … may" },
          { k: "verb", text: "not the infinitive: never venit discere" },
          { k: "verb", text: "docet ut discant: so that they may learn" }
        ]
      },
      questions: [
        { id: "c28-purpose-1", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [v("Venit", "veniō", "he comes"), UT(), n("amīcum", "acc", "amīcus"), T(P(vq("iuvet", "iuvō", "help", "subjunctive"), "."))],
          translation: "He comes <b>to help</b> a friend.",
          options: meanings([["to", "to help"], ["fact", "he helps"], ["will", "he will help"], ["let", "let him help"]]), answer: "to",
          whyNot: {
            fact: "“He helps” is <i>iuvat</i>, the indicative.",
            will: "“He will help” is <i>iuvābit</i>, with <b>-bi-</b>.",
            let: "As a main verb <i>iuvet</i> would say “let him help”. Here it follows <i>ut</i>."
          },
          clues: [
            { say: "The fact would be <i>iuvat</i>.", eliminates: "fact" },
            { say: "The main verb is <i>venit</i>.", eliminates: "let" }
          ],
          why: "<i>Ut</i> with the subjunctive <i>iuvet</i> gives the purpose of his coming: “<b>to help</b>”, “so that he may help”." },
        { id: "c28-purpose-2", type: "choice", shuffle: true, gap: true,
          prompt: "“We read books <u>to learn</u>.”" + GAP_PROMPT,
          words: [n("Librōs", "acc", "liber"), v("legimus", "legō", "we read"), UT(), T(P(sv("discāmus", "discō", "we may learn"), "."))],
          translation: "We read books <b>to learn</b>.",
          options: forms(["discāmus", "discimus", "discere", "discēmus"]), answer: "discāmus",
          whyNot: {
            "discimus": "<i>Discimus</i> is a fact: “we learn”. After <i>ut</i> of purpose comes the subjunctive.",
            "discere": "English says “to learn”, but Latin prose does not use the infinitive for a purpose.",
            "discēmus": "<i>Discēmus</i> is the future: “we will learn”."
          },
          clues: [
            { say: "<b>ē</b> marks the future in the third conjugation.", eliminates: "discēmus" },
            { say: "After <i>ut</i> the verb needs a person.", eliminates: "discere" }
          ],
          why: "A purpose clause has <i>ut</i> and the subjunctive: third conjugation, <b>ā</b>. “We read books so that we may learn.”" },
        { id: "c28-purpose-3", type: "choice", shuffle: true,
          prompt: "<i>Venit ut discat.</i> What does the clause with <i>ut</i> tell?",
          options: meanings([["why", "Why he comes: his purpose"], ["when", "When he comes"], ["fromwhere", "Where he comes from"], ["how", "How he comes"]]), answer: "why",
          whyNot: {
            when: "A time would be a word like <i>nunc</i> or <i>hodiē</i>.",
            fromwhere: "A place from which would be an ablative, as in <i>ex urbe</i>.",
            how: "Manner would be an adverb or <i>cum</i> with an ablative."
          },
          clues: [
            { say: "No word of place stands in the clause.", eliminates: "fromwhere" },
            { say: "No word of time stands in the clause.", eliminates: "when" }
          ],
          why: "<i>Ut</i> with a subjunctive gives the purpose of the main verb: “He comes <b>to learn</b>”, “so that he may learn”." },
        { id: "c28-purpose-4", type: "choice", shuffle: true,
          prompt: LATIN("He comes to see the moon"),
          options: forms(["Venit ut lūnam videat", "Venit lūnam vidēre", "Venit ut lūnam videt", "Venit et lūnam videt"]), answer: "Venit ut lūnam videat",
          whyNot: {
            "Venit lūnam vidēre": "English says “to see”, but Latin prose does not use the infinitive for a purpose.",
            "Venit ut lūnam videt": "After <i>ut</i> of purpose the verb is subjunctive: <i>videat</i>, not <i>videt</i>.",
            "Venit et lūnam videt": "That says two facts: “He comes and sees the moon.”"
          },
          clues: [
            { say: "<i>Et</i> only adds a second fact.", eliminates: "Venit et lūnam videt" },
            { say: "The infinitive cannot tell a purpose.", eliminates: "Venit lūnam vidēre" }
          ],
          why: "Purpose is <i>ut</i> with the subjunctive: <i>videat</i>, second conjugation with <b>ea</b>. “He comes so that he may see the moon.”" },
        { id: "c28-purpose-5", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [v("Tacēmus", "taceō", "we are silent"), UT(), T(n("magistrum", "acc", "magister")), P(sv("audiāmus", "audiō", "we may hear"), ".")],
          translation: "We are silent to hear <b>the teacher</b>.",
          options: meanings([["acc", "Accusative singular"], ["nom", "Nominative singular"], ["gen", "Genitive plural"], ["dat", "Dative singular"]]), answer: "acc",
          whyNot: {
            nom: "The nominative is <i>magister</i>. The ones who hear are “we”, in <b>-mus</b>.",
            gen: "The genitive plural is <i>magistrōrum</i>.",
            dat: "The dative is <i>magistrō</i>."
          },
          clues: [
            { say: "The subject of <i>audiāmus</i> is “we”.", eliminates: "nom" },
            { say: "A second-declension genitive plural ends in <b>-ōrum</b>.", eliminates: "gen" }
          ],
          why: "A purpose clause is a small sentence of its own. <i>Magistrum</i> is the direct object of <i>audiāmus</i>: “so that we may hear the teacher”." },
        { id: "c28-purpose-6", type: "choice", shuffle: true, gap: true,
          prompt: "“They look for the stars <u>to find</u> the way.”" + GAP_PROMPT,
          words: [n("Stēllās", "acc", "stēlla"), v("quaerunt", "quaerō", "they look for"), UT(), n("viam", "acc", "via"), T(P(sv("inveniant", "inveniō", "they may find"), "."))],
          translation: "They look for the stars <b>to find</b> the way.",
          options: forms(["inveniant", "inveniunt", "invenient", "invenīre"]), answer: "inveniant",
          whyNot: {
            "inveniunt": "<i>Inveniunt</i> is a fact: “they find”.",
            "invenient": "<i>Invenient</i> is the future: “they will find”.",
            "invenīre": "Latin prose does not use the infinitive for a purpose."
          },
          clues: [
            { say: "<b>-ie-</b> marks the future here.", eliminates: "invenient" },
            { say: "After <i>ut</i> the verb needs a person.", eliminates: "invenīre" }
          ],
          why: "Purpose: <i>ut</i> and the subjunctive. Fourth conjugation: <b>ia</b>, so <i>inveniant</i>, “so that they may find”." },
        { id: "c28-purpose-7", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [v("Docet", "doceō", "he teaches"), UT(), T(n("discipulī", "nom", "discipulus")), P(sv("discant", "discō", "may learn"), ".")],
          translation: "He teaches so that <b>the students</b> may learn.",
          options: meanings([["nom", "Nominative plural"], ["gen", "Genitive singular"], ["dat", "Dative plural"], ["acc", "Accusative plural"]]), answer: "nom",
          whyNot: {
            gen: "<i>Discipulī</i> could be a genitive singular, but nothing here belongs to a student.",
            dat: "The dative plural is <i>discipulīs</i>.",
            acc: "The accusative plural is <i>discipulōs</i>."
          },
          clues: [
            { say: "<i>Discant</i> needs a plural subject.", eliminates: "gen" },
            { say: "An accusative plural ends in <b>-ōs</b> here.", eliminates: "acc" }
          ],
          why: "The clause has its own subject: <i>discipulī</i>, nominative plural, with the plural <i>discant</i>. Then English says “so that … may”." },
        { id: "c28-purpose-8", type: "choice", shuffle: true, gap: true,
          prompt: "“You (sg.) come <u>to receive</u> a gift.”" + GAP_PROMPT,
          words: [v("Venīs", "veniō", "you (sg.) come"), UT(), n("dōnum", "acc", "dōnum"), T(P(sv("accipiās", "accipiō", "you (sg.) may receive"), "."))],
          translation: "You (sg.) come <b>to receive</b> a gift.",
          options: forms(["accipiās", "accipis", "accipiēs", "accipere"]), answer: "accipiās",
          whyNot: {
            "accipis": "<i>Accipis</i> is a fact: “you (sg.) receive”.",
            "accipiēs": "<i>Accipiēs</i> is the future: “you (sg.) will receive”.",
            "accipere": "Latin prose does not use the infinitive for a purpose."
          },
          clues: [
            { say: "<b>-iē-</b> marks the future here.", eliminates: "accipiēs" },
            { say: "After <i>ut</i> the verb needs a person.", eliminates: "accipere" }
          ],
          why: "<i>Accipiō</i> is an <b>-iō</b> verb: <b>-iā-</b>, and <b>-s</b> for “you (sg.)”. “So that you (sg.) may receive a gift.”" },
        { id: "c28-purpose-9", type: "sentence", shuffle: true,
          prompt: "Which mood and tense is the highlighted verb here?",
          words: [v("Veniō", "veniō", "I come"), UT(), pr("hoc", "acc", "hic", "this"), T(P(vq("faciam", "faciō", "do", "subjunctive"), "."))],
          translation: "I come <b>to do</b> this.",
          options: tms(["ps", "fi", "pi", "ii"]), answer: "ps",
          whyNot: {
            fi: "Alone, <i>faciam</i> could be the future, “I will do”. After <i>ut</i> of purpose it is the subjunctive.",
            pi: "The present indicative is <i>faciō</i>.",
            ii: "The imperfect is <i>faciēbam</i>, with <b>-bā-</b>."
          },
          clues: [
            { say: "No <b>-bā-</b> stands in this word.", eliminates: "ii" },
            { say: "The plain present is <i>faciō</i>.", eliminates: "pi" }
          ],
          why: "<i>Faciam</i> is two things, like <i>agam</i>. Here <i>ut</i> decides: a purpose clause takes the subjunctive. “I come to do this.”" },
        { id: "c28-purpose-10", type: "choice", shuffle: true,
          prompt: SAYS("Veniunt ut poētam audiant"),
          options: meanings([["to", "They come to hear the poet"], ["and", "They come and hear the poet"], ["will", "They will come to hear the poet"], ["let", "Let them come and hear the poet"]]), answer: "to",
          whyNot: {
            and: "“And” would be <i>et</i>, with two indicatives: <i>veniunt et audiunt</i>.",
            will: "“They will come” would be <i>venient</i>.",
            let: "The main verb, <i>veniunt</i>, is a plain fact: “they come”."
          },
          clues: [
            { say: "<i>Veniunt</i> is a present fact.", eliminates: "let" },
            { say: "No <i>et</i> stands in the sentence.", eliminates: "and" }
          ],
          why: "<i>Ut</i> with the subjunctive <i>audiant</i> gives the purpose: “They come to hear the poet”, “so that they may hear”." },
        { id: "c28-purpose-11", type: "choice", shuffle: true,
          prompt: "<i>Cūr venit?</i> Which answer gives his purpose?",
          options: forms(["Ut discat", "Hodiē venit", "Ex urbe venit", "Saepe venit"]), answer: "Ut discat",
          whyNot: {
            "Hodiē venit": "That tells when: “He comes today.”",
            "Ex urbe venit": "That tells from where: “He comes from the city.”",
            "Saepe venit": "That tells how often: “He comes often.”"
          },
          clues: [
            { say: "<i>Cūr</i> asks “why?”, not “when?”", eliminates: "Hodiē venit" },
            { say: "<i>Cūr</i> asks “why?”, not “from where?”", eliminates: "Ex urbe venit" }
          ],
          why: "A purpose clause answers “why?”: <i>Ut discat</i>, “To learn”, “So that he may learn”." },
        { id: "c28-purpose-12", type: "choice", shuffle: true, gap: true,
          prompt: "“He gives money so that a ship <u>may be prepared</u>.”" + GAP_PROMPT,
          words: [n("Pecūniam", "acc", "pecūnia"), v("dat", "dō", "he gives"), UT(), n("nāvis", "nom", "nāvis"), T(P(spv("parētur", "parō", "may be prepared"), "."))],
          translation: "He gives money so that a ship <b>may be prepared</b>.",
          options: forms(["parētur", "parātur", "paret", "parābitur"]), answer: "parētur",
          whyNot: {
            "parātur": "<i>Parātur</i> is a fact: “is being prepared”. After <i>ut</i> of purpose comes the subjunctive.",
            "paret": "<i>Paret</i> is active: “so that it may prepare”. The ship is the thing prepared.",
            "parābitur": "<i>Parābitur</i> is the future: “will be prepared”."
          },
          clues: [
            { say: "The ship does nothing: the verb is passive.", eliminates: "paret" },
            { say: "<b>-bi-</b> marks a future.", eliminates: "parābitur" }
          ],
          why: "The clause has its own subject, <i>nāvis</i>, and a passive subjunctive: <b>ē</b> for <b>ā</b>, then <b>-tur</b>. “So that a ship may be prepared.”" },
        { id: "c28-purpose-13", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [v("Venīs", "veniō", "you (sg.) come"), UT(), T(P(vq("doceāris", "doceō", "teach", "passive subjunctive"), "."))],
          translation: "You (sg.) come <b>to be taught</b>.",
          options: meanings([["tobe", "to be taught"], ["to", "to teach"], ["fact", "you (sg.) are taught"], ["will", "you (sg.) will be taught"]]), answer: "tobe",
          whyNot: {
            to: "“To teach” would be active: <i>ut doceās</i>. The ending <b>-ris</b> is passive.",
            fact: "“You (sg.) are taught” is <i>docēris</i>, the indicative.",
            will: "“You (sg.) will be taught” is <i>docēberis</i>, with <b>-be-</b>."
          },
          clues: [
            { say: "<b>-ris</b> is a passive ending.", eliminates: "to" },
            { say: "No <b>-be-</b> stands in this word.", eliminates: "will" }
          ],
          why: "<i>Doceāris</i>: second conjugation with <b>-eā-</b>, and the passive <b>-ris</b>. After <i>ut</i> it gives the purpose: “so that you (sg.) may be taught”." },
        { id: "c28-purpose-14", type: "choice", shuffle: true, gap: true,
          prompt: "“You (pl.) work <u>to be praised</u>.”" + GAP_PROMPT,
          words: [v("Labōrātis", "labōrō", "you (pl.) work"), UT(), T(P(spv("laudēminī", "laudō", "you (pl.) may be praised"), "."))],
          translation: "You (pl.) work <b>to be praised</b>.",
          options: forms(["laudēminī", "laudāminī", "laudētis", "laudārī"]), answer: "laudēminī",
          whyNot: {
            "laudāminī": "<i>Laudāminī</i> is a fact: “you (pl.) are praised”.",
            "laudētis": "<i>Laudētis</i> is active: “so that you (pl.) may praise”.",
            "laudārī": "English says “to be praised”, but Latin prose does not use the infinitive for a purpose."
          },
          clues: [
            { say: "“Be praised” is passive.", eliminates: "laudētis" },
            { say: "After <i>ut</i> the verb needs a person.", eliminates: "laudārī" }
          ],
          why: "First conjugation: <b>ē</b> for <b>ā</b>, then the passive <b>-minī</b>. “So that you (pl.) may be praised.”" }
      ]
    },
    /* ============================ FILE 9 ============================ */
    {
      id: "c28-ne", n: 9, title: "Nē: In Order Not To", notebook: "c28-subj-passive-2",
      blurb: "Nē makes the purpose negative; ut with a fact means as or when.",
      briefing: [
        { mood: "wave",
          say: "A negative purpose has <b>nē</b> in place of <i>ut</i>: <i>Tacet nē audiātur</i>, “He is silent in order not to be heard.”" },
        { mood: "point",
          say: "English says “in order not to” or “so that … not”. For a purpose Latin does not say <i>ut nōn</i>: <i>nē</i> does the work alone." },
        { mood: "think", show: "recap",
          say: "So <i>nē</i> has two places. Beside a main verb: “let … not”. After another verb: “so that … not”." },
        { mood: "search",
          say: "And <i>ut</i> has a second life. With an <b>indicative</b> it means “as” or “when”: <i>ut dīcis</i>, “as you (sg.) say”. Look at the mood." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "nē + subjunctive: so that … not" },
          { k: "verb", text: "tacet nē audiātur: not to be heard" },
          { k: "verb", text: "nē veniat: let him not come" },
          { k: "verb", text: "ut + indicative: as, when" },
          { k: "verb", text: "ut dīcis: as you (sg.) say" }
        ]
      },
      questions: [
        { id: "c28-ne-1", type: "sentence", shuffle: true, prompt: NE_PROMPT,
          words: [v("Discēdit", "discēdō", "he goes away"), T(NEQ()), pr("id", "acc", "is", "this"), P(sv("audiat", "audiō", "he may hear"), ".")],
          translation: "He goes away <b>in order not</b> to hear this.",
          options: nes(), answer: "purpn",
          whyNot: {
            jussn: "“Let … not” needs <i>nē</i> beside the main verb. Here the main verb is <i>discēdit</i>, a fact.",
            fact: "“Not” of a fact is <i>nōn</i>: <i>nōn audit</i>, “he does not hear”.",
            as: "“As” and “when” belong to <i>ut</i> with an indicative."
          },
          clues: [
            { say: "The main verb is <i>discēdit</i>, a plain fact.", eliminates: "jussn" },
            { say: "“As” and “when” belong to another word.", eliminates: "as" }
          ],
          why: "After another verb, <i>nē</i> with a subjunctive tells a negative purpose: “so that he may <b>not</b> hear this”." },
        { id: "c28-ne-2", type: "choice", shuffle: true, gap: true,
          prompt: "“He runs <u>in order not to be left behind</u>.”" + GAP_PROMPT,
          words: [v("Currit", "currō", "he runs"), NEP(), T(P(spv("relinquātur", "relinquō", "he may be left behind"), "."))],
          translation: "He runs <b>in order not to be left behind</b>.",
          options: forms(["relinquātur", "relinquitur", "relinquētur", "relinquī"]), answer: "relinquātur",
          whyNot: {
            "relinquitur": "<i>Relinquitur</i> is a fact: “he is left behind”.",
            "relinquētur": "<i>Relinquētur</i> is the future: “he will be left behind”.",
            "relinquī": "Latin prose does not use the infinitive for a purpose."
          },
          clues: [
            { say: "<b>ē</b> marks the future in the third conjugation.", eliminates: "relinquētur" },
            { say: "After <i>nē</i> the verb needs a person.", eliminates: "relinquī" }
          ],
          why: "Negative purpose: <i>nē</i> and the subjunctive. Third conjugation: <b>ā</b>, then the passive <b>-tur</b>." },
        { id: "c28-ne-3", type: "choice", shuffle: true,
          prompt: "“So that … not”: which word opens a negative purpose clause?",
          options: forms(["nē", "ut nōn", "nōn", "sed"]), answer: "nē",
          whyNot: {
            "ut nōn": "Latin does not say <i>ut nōn</i> for a purpose. One small word does the work alone.",
            "nōn": "<i>Nōn</i> says “not” of a fact, and it opens no clause.",
            "sed": "<i>Sed</i> means “but”."
          },
          clues: [
            { say: "<i>Sed</i> means “but”.", eliminates: "sed" },
            { say: "<i>Nōn</i> belongs to facts.", eliminates: "nōn" }
          ],
          why: "<b>Nē</b> stands where <i>ut</i> would stand and brings the “not” with it: <i>Tacet nē audiātur</i>, “… so that he may not be heard”." },
        { id: "c28-ne-4", type: "choice", shuffle: true,
          prompt: LATIN("He is silent in order not to be heard"),
          options: forms(["Tacet nē audiātur", "Tacet ut nōn audītur", "Tacet nē audītur", "Tacet nōn audīrī"]), answer: "Tacet nē audiātur",
          whyNot: {
            "Tacet ut nōn audītur": "A negative purpose has <i>nē</i>, not <i>ut nōn</i>, and its verb is subjunctive.",
            "Tacet nē audītur": "<i>Nē</i> is right, but <i>audītur</i> is the indicative: “he is heard”.",
            "Tacet nōn audīrī": "Latin prose does not use the infinitive for a purpose."
          },
          clues: [
            { say: "The infinitive cannot tell a purpose.", eliminates: "Tacet nōn audīrī" },
            { say: "After <i>nē</i> comes a subjunctive: fourth conjugation, <b>ia</b>.", eliminates: "Tacet nē audītur" }
          ],
          why: "<i>Nē</i> and the passive subjunctive <i>audiātur</i>: “so that he may not be heard”." },
        { id: "c28-ne-5", type: "sentence", shuffle: true, prompt: NE_PROMPT,
          words: [T(NEQ("Nē")), n("tempus", "acc", "tempus"), P(sv("āmittāmus", "āmittō", "let us lose"), ".")],
          translation: "Let us <b>not</b> lose time.",
          options: nes(), answer: "jussn",
          whyNot: {
            purpn: "A purpose clause needs another verb before it. Here <i>āmittāmus</i> is the only verb.",
            fact: "“Not” of a fact is <i>nōn</i>: <i>nōn āmittimus</i>, “we do not lose”.",
            as: "“As” and “when” belong to <i>ut</i> with an indicative."
          },
          clues: [
            { say: "<i>Āmittāmus</i> is the only verb of the sentence.", eliminates: "purpn" },
            { say: "“As” and “when” belong to another word.", eliminates: "as" }
          ],
          why: "Beside a main verb in the subjunctive, <i>nē</i> makes a negative jussive: “Let us <b>not</b> lose time.”" },
        { id: "c28-ne-6", type: "choice", shuffle: true,
          prompt: SAYS("Nē veniat"),
          options: meanings([["letnot", "Let him not come"], ["fact", "He does not come"], ["lest", "So that he may not come"], ["order", "Do not come!"]]), answer: "letnot",
          whyNot: {
            fact: "“He does not come” is <i>nōn venit</i>, a fact.",
            lest: "A purpose clause hangs on another verb. Alone, <i>nē veniat</i> is a jussive.",
            order: "<b>-t</b> speaks of “him”, not to “you”."
          },
          clues: [
            { say: "The fact would be <i>nōn venit</i>.", eliminates: "fact" },
            { say: "<b>-t</b> speaks of “him”.", eliminates: "order" }
          ],
          why: "<i>Veniat</i> is the only verb, so it is the main verb: a jussive, with <i>nē</i> for “not”. “Let him not come.”" },
        { id: "c28-ne-7", type: "sentence", shuffle: true, prompt: CASE_PROMPT,
          words: [v("Labōrat", "labōrō", "he works"), NEP(), n("parentēs", "nom", "parēns"), T(n("pecūniā", "abl", "pecūnia", { tag: "with egeō" })), P(sv("egeant", "egeō", "may lack"), ".")],
          translation: "He works so that parents may not lack <b>money</b>.",
          options: meanings([["abl", "Ablative singular"], ["nom", "Nominative singular"], ["dat", "Dative singular"], ["acc", "Accusative singular"]]), answer: "abl",
          whyNot: {
            nom: "The nominative has a short <b>-a</b>: <i>pecūnia</i>. The subject here is <i>parentēs</i>.",
            dat: "The dative is <i>pecūniae</i>.",
            acc: "<i>Egeō</i> takes no accusative. That would be <i>pecūniam</i>."
          },
          clues: [
            { say: "The subject of <i>egeant</i> is <i>parentēs</i>.", eliminates: "nom" },
            { say: "<i>Egeō</i> takes no direct object.", eliminates: "acc" }
          ],
          why: "<i>Egeō</i>, “lack, need”, takes an ablative: <i>pecūniā</i>, with long <b>-ā</b>. “So that parents may not lack money.”" },
        { id: "c28-ne-8", type: "choice", shuffle: true,
          prompt: SAYS("ut dīcis"),
          options: meanings([["as", "as you (sg.) say"], ["to", "so that you (sg.) may say"], ["let", "let him say"], ["than", "than you (sg.) say"]]), answer: "as",
          whyNot: {
            to: "A purpose would need the subjunctive: <i>ut dīcās</i>.",
            let: "“Let him say” is the jussive <i>dīcat</i>.",
            than: "“Than” is <i>quam</i>."
          },
          clues: [
            { say: "<i>Dīcis</i> is an indicative: a fact.", eliminates: "to" },
            { say: "“Than” is <i>quam</i>.", eliminates: "than" }
          ],
          why: "With an indicative, <i>ut</i> means “as” or “when”: <i>ut dīcis</i>, “as you (sg.) say”. Only the subjunctive makes it “so that”." },
        { id: "c28-ne-9", type: "choice", shuffle: true,
          prompt: "<i>Ut</i> means “as” or “when” beside which mood?",
          options: moods(), answer: "ind",
          whyNot: {
            imp: "<i>Ut</i> does not stand beside an order.",
            subj: "With a subjunctive, <i>ut</i> tells a purpose: “so that”, “to”.",
            inf: "<i>Ut</i> opens a clause, and a clause needs a verb with a person."
          },
          clues: [
            { say: "With a subjunctive, <i>ut</i> means “so that”.", eliminates: "subj" },
            { say: "A clause needs a verb with a person.", eliminates: "inf" }
          ],
          why: "<i>Ut</i> with an <b>indicative</b> states a fact: <i>ut dīcis</i>, “as you (sg.) say”; <i>ut vēnit</i>, “when he came”." },
        { id: "c28-ne-10", type: "sentence", shuffle: true, prompt: UT_PROMPT,
          words: [T(UTQ("Ut")), P(v("vidēs", "videō", "you (sg.) see"), ","), n("stēllae", "nom", "stēlla"), A(n("clārae", "nom", "clārus"), "stēllae"), P(v("sunt", "sum", "are"), ".")],
          translation: "<b>As</b> you (sg.) see, the stars are bright.",
          options: uts(), answer: "as",
          whyNot: {
            purp: "A purpose would need the subjunctive: <i>ut videās</i>. <i>Vidēs</i> is a plain fact.",
            neg: "“So that … not” is <i>nē</i>.",
            than: "“Than” is <i>quam</i>, after a comparative."
          },
          clues: [
            { say: "<i>Vidēs</i> is an indicative.", eliminates: "purp" },
            { say: "No comparative stands in the sentence.", eliminates: "than" }
          ],
          why: "<i>Vidēs</i> is indicative, so <i>ut</i> means “as”: “As you (sg.) see, the stars are bright.”" },
        { id: "c28-ne-11", type: "sentence", shuffle: true, prompt: UT_PROMPT,
          words: [n("Puer", "nom", "puer"), v("currit", "currō", "runs"), T(UTQ()), A(n("prīmus", "nom", "prīmus"), "Puer"), P(sv("veniat", "veniō", "he may come"), ".")],
          translation: "The boy runs <b>to</b> come first.",
          options: uts(), answer: "purp",
          whyNot: {
            as: "“As” or “when” would need an indicative. <i>Veniat</i> is subjunctive.",
            neg: "“So that … not” is <i>nē</i>.",
            than: "“Than” is <i>quam</i>, after a comparative."
          },
          clues: [
            { say: "<i>Veniat</i> is a subjunctive: fourth conjugation, <b>ia</b>.", eliminates: "as" },
            { say: "No comparative stands in the sentence.", eliminates: "than" }
          ],
          why: "<i>Veniat</i> is subjunctive, so <i>ut</i> tells the purpose: “so that he may come first”, “to come first”." },
        { id: "c28-ne-12", type: "sentence", shuffle: true, prompt: MOOD_PROMPT,
          words: [UTAS("Ut"), T(P(vq("scīs", "sciō", "know"), ",")), n("magister", "nom", "magister"), P(v("venit", "veniō", "is coming"), ".")],
          translation: "As you (sg.) <b>know</b>, the teacher is coming.",
          options: moods(), answer: "ind",
          whyNot: {
            subj: "The subjunctive would be <i>sciās</i>, with <b>-iā-</b>. Then <i>ut</i> would mean “so that”.",
            imp: "An order would speak to “you” without <i>ut</i>.",
            inf: "The infinitive is <i>scīre</i>. <i>Scīs</i> has a person: “you (sg.)”."
          },
          clues: [
            { say: "<b>-s</b> names a person: “you (sg.)”.", eliminates: "inf" },
            { say: "The subjunctive would have <b>-iā-</b>.", eliminates: "subj" }
          ],
          why: "<i>Scīs</i> is a plain present: indicative. That is why <i>ut</i> here means “as”: “As you (sg.) know …”" },
        { id: "c28-ne-13", type: "choice", shuffle: true, gap: true,
          prompt: "“As you (sg.) <u>think</u>, evening is coming.”" + GAP_PROMPT,
          words: [UTAS("Ut"), T(P(v("putās", "putō", "you (sg.) think"), ",")), n("vesper", "nom", "vesper"), P(v("venit", "veniō", "is coming"), ".")],
          translation: "As you (sg.) <b>think</b>, evening is coming.",
          options: forms(["putās", "putēs", "putāre", "putābis"]), answer: "putās",
          whyNot: {
            "putēs": "<i>Putēs</i> is subjunctive. With it <i>ut</i> would mean “so that”, not “as”.",
            "putāre": "After <i>ut</i> the verb needs a person.",
            "putābis": "<i>Putābis</i> is the future: “you (sg.) will think”."
          },
          clues: [
            { say: "“As you (sg.) think” states a fact.", eliminates: "putēs" },
            { say: "<b>-bi-</b> marks a future.", eliminates: "putābis" }
          ],
          why: "<i>Ut</i> meaning “as” takes the indicative: <i>ut putās</i>. Not every <i>ut</i> brings a subjunctive." },
        { id: "c28-ne-14", type: "choice", shuffle: true, gap: true,
          prompt: "“You (pl.) flee <u>in order not to be caught</u>.”" + GAP_PROMPT,
          words: [v("Fugitis", "fugiō", "you (pl.) flee"), NEP(), T(P(spv("capiāminī", "capiō", "you (pl.) may be caught"), "."))],
          translation: "You (pl.) flee <b>in order not to be caught</b>.",
          options: forms(["capiāminī", "capiminī", "capiēminī", "capiātis"]), answer: "capiāminī",
          whyNot: {
            "capiminī": "<i>Capiminī</i> is a fact: “you (pl.) are caught”.",
            "capiēminī": "<i>Capiēminī</i> is the future: “you (pl.) will be caught”.",
            "capiātis": "<i>Capiātis</i> is active: “so that you (pl.) may not catch”."
          },
          clues: [
            { say: "“Be caught” is passive.", eliminates: "capiātis" },
            { say: "<b>-iē-</b> marks the future here.", eliminates: "capiēminī" }
          ],
          why: "<i>Capiō</i> is an <b>-iō</b> verb: <b>-iā-</b>, then the passive <b>-minī</b>. With <i>nē</i>: “so that you (pl.) may not be caught”." }
      ]
    },
    /* ============================ FILE 10 ============================ */
    {
      id: "c28-why", n: 10, title: "Jussive or Purpose?", notebook: "c28-subj-active-1",
      blurb: "Main verb, or the verb after ut or nē? Tell the two uses apart.",
      briefing: [
        { mood: "wave",
          say: "One form, two uses. <i>Veniat</i> as the main verb: “Let him come.” <i>Veniat</i> after <i>ut</i>: “… so that he may come”." },
        { mood: "point",
          say: "Ask two things. Is it the main verb of its sentence? Then it is a <b>jussive</b>. Does it follow <i>ut</i> or <i>nē</i> and another verb? Then <b>purpose</b>." },
        { mood: "think", show: "recap",
          say: "A jussive can stand alone: <i>Veniat.</i> A purpose clause cannot: it hangs on a main verb, as in <i>Vocō ut veniat</i>." },
        { mood: "search",
          say: "Both can meet in one sentence: <i>Veniant ut discant</i>, “Let them come to learn.” The first is the jussive, the second the purpose." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "main verb: jussive, let …" },
          { k: "verb", text: "after ut or nē: purpose, so that …" },
          { k: "verb", text: "veniat: let him come" },
          { k: "verb", text: "vocō ut veniat: I call so that he may come" },
          { k: "verb", text: "veniant ut discant: let them come to learn" }
        ]
      },
      questions: [
        { id: "c28-why-1", type: "sentence", shuffle: true, prompt: USE_PROMPT,
          words: [n("Vesper", "nom", "vesper"), T(P(vq("veniat", "veniō", "come", "subjunctive"), "."))],
          translation: "<b>Let</b> evening <b>come</b>.",
          options: uses(), answer: "juss",
          whyNot: {
            purp: "No <i>ut</i> or <i>nē</i> stands before it, and it is the only verb.",
            fact: "A fact would be <i>venit</i>. <i>Veniat</i> is subjunctive: fourth conjugation, <b>ia</b>.",
            cmd: "An order to “you” would be <i>venī!</i>"
          },
          clues: [
            { say: "<i>Veniat</i> is the only verb of the sentence.", eliminates: "purp" },
            { say: "The fact would be <i>venit</i>.", eliminates: "fact" }
          ],
          why: "A subjunctive as the main verb is a <b>jussive</b>: “Let evening come.”" },
        { id: "c28-why-2", type: "sentence", shuffle: true, prompt: USE_PROMPT,
          words: [v("Vocō", "vocō", "I call"), UT(), n("puer", "nom", "puer"), T(P(vq("veniat", "veniō", "come", "subjunctive"), "."))],
          translation: "I call so that the boy <b>may come</b>.",
          options: uses(), answer: "purp",
          whyNot: {
            juss: "A jussive is the main verb. Here the main verb is <i>vocō</i>, and <i>veniat</i> follows <i>ut</i>.",
            fact: "A fact would be <i>venit</i>.",
            cmd: "An order to “you” would be <i>venī!</i>"
          },
          clues: [
            { say: "The main verb is <i>vocō</i>.", eliminates: "juss" },
            { say: "The fact would be <i>venit</i>.", eliminates: "fact" }
          ],
          why: "After <i>ut</i> and another verb, the subjunctive tells the <b>purpose</b>: why I call." },
        { id: "c28-why-3", type: "sentence", shuffle: true, prompt: USE_PROMPT,
          words: [n("Puer", "nom", "puer"), x("hodiē", "hodiē", "today"), T(P(vq("venit", "veniō", "come"), "."))],
          translation: "The boy <b>comes</b> today.",
          options: uses(), answer: "fact",
          whyNot: {
            juss: "A jussive would be <i>veniat</i>, with <b>ia</b>.",
            purp: "No <i>ut</i> or <i>nē</i> stands here, and <i>venit</i> is no subjunctive.",
            cmd: "An order to “you” would be <i>venī!</i>"
          },
          clues: [
            { say: "The vowel has not changed: <i>venit</i>.", eliminates: "juss" },
            { say: "<b>-t</b> speaks of “him”.", eliminates: "cmd" }
          ],
          why: "<i>Venit</i> is the plain present indicative: it states a <b>fact</b>. No subjunctive, so no jussive and no purpose." },
        { id: "c28-why-4", type: "sentence", shuffle: true, prompt: USE_PROMPT,
          words: [NE("Nē"), n("discipulī", "nom", "discipulus"), T(P(vq("taceant", "taceō", "be silent", "subjunctive"), "."))],
          translation: "<b>Let</b> the students not <b>be silent</b>.",
          options: uses(), answer: "juss",
          whyNot: {
            purp: "<i>Nē</i> stands here, but no other verb comes before it. <i>Taceant</i> is the main verb.",
            fact: "A fact would be <i>nōn tacent</i>.",
            cmd: "An order would speak to “you”. <b>-nt</b> speaks of “them”."
          },
          clues: [
            { say: "<i>Taceant</i> is the only verb of the sentence.", eliminates: "purp" },
            { say: "A fact would say “not” with <i>nōn</i>.", eliminates: "fact" }
          ],
          why: "With <i>nē</i> beside the main verb the <b>jussive</b> is negative: “Let the students not be silent.”" },
        { id: "c28-why-5", type: "sentence", shuffle: true, prompt: USE_PROMPT,
          words: [v("Legit", "legō", "he reads"), NEP(), T(P(vq("erret", "errō", "make a mistake", "subjunctive"), "."))],
          translation: "He reads in order not <b>to make a mistake</b>.",
          options: uses(), answer: "purp",
          whyNot: {
            juss: "A jussive is the main verb. Here the main verb is <i>legit</i>, and <i>erret</i> follows <i>nē</i>.",
            fact: "A fact would be <i>errat</i>.",
            cmd: "An order would speak to “you”. <b>-t</b> speaks of “him”."
          },
          clues: [
            { say: "The main verb is <i>legit</i>.", eliminates: "juss" },
            { say: "The fact would be <i>errat</i>.", eliminates: "fact" }
          ],
          why: "After <i>nē</i> and another verb, the subjunctive tells a negative <b>purpose</b>: “so that he may not make a mistake”." },
        { id: "c28-why-6", type: "sentence", shuffle: true, prompt: USE_PROMPT,
          words: [UTAS("Ut"), T(P(vq("audīs", "audiō", "hear"), ",")), n("discipulī", "nom", "discipulus"), P(v("labōrant", "labōrō", "are working"), ".")],
          translation: "As you (sg.) <b>hear</b>, the students are working.",
          options: uses(), answer: "fact",
          whyNot: {
            purp: "<i>Ut</i> stands here, but <i>audīs</i> is an indicative. A purpose needs the subjunctive: <i>audiās</i>.",
            juss: "A jussive is a subjunctive. <i>Audīs</i> is the plain present.",
            cmd: "An order would be <i>audī!</i>, with no <i>ut</i>."
          },
          clues: [
            { say: "<i>Audīs</i> has not changed its vowel.", eliminates: "purp" },
            { say: "An order has no <b>-s</b> for the person.", eliminates: "cmd" }
          ],
          why: "<i>Ut</i> with an indicative means “as”: <i>audīs</i> states a <b>fact</b>. Look at the mood, not only at <i>ut</i>." },
        { id: "c28-why-7", type: "sentence", shuffle: true, prompt: USE_PROMPT,
          words: [T(vq("Venī", "veniō", "come", "imperative")), UT(), P(sv("discās", "discō", "you (sg.) may learn"), "!")],
          translation: "<b>Come</b> to learn!",
          options: uses(), answer: "cmd",
          whyNot: {
            juss: "A jussive is a subjunctive, mostly of “us”, “him” or “them”. <i>Venī</i> speaks to “you”.",
            purp: "The purpose is the other verb: <i>ut discās</i>.",
            fact: "A fact would be <i>venīs</i>, “you (sg.) come”."
          },
          clues: [
            { say: "<i>Venī</i> has no ending for a person.", eliminates: "fact" },
            { say: "The verb after <i>ut</i> is <i>discās</i>.", eliminates: "purp" }
          ],
          why: "<i>Venī!</i> is the imperative: an <b>order to “you”</b>. Its purpose follows: <i>ut discās</i>, “to learn”." },
        { id: "c28-why-8", type: "choice", shuffle: true,
          prompt: "Which sentence has a purpose clause?",
          options: forms(["Legit ut discat", "Legat et discat", "Legit et discit", "Nē legat"]), answer: "Legit ut discat",
          whyNot: {
            "Legat et discat": "Two jussives side by side: “Let him read and learn.” No clause hangs on a main verb.",
            "Legit et discit": "Two facts: “He reads and learns.”",
            "Nē legat": "One verb alone: a negative jussive, “Let him not read.”"
          },
          clues: [
            { say: "A purpose clause hangs on another verb.", eliminates: "Nē legat" },
            { say: "A purpose clause has a subjunctive.", eliminates: "Legit et discit" }
          ],
          why: "<i>Legit</i> is the main verb, and <i>ut discat</i> tells why: “He reads to learn.”" },
        { id: "c28-why-9", type: "choice", shuffle: true,
          prompt: "Which of these is a jussive sentence?",
          options: forms(["Stēllās videāmus", "Stēllās vidēmus", "Stēllās vidēbimus", "Stēllās vidēre"]), answer: "Stēllās videāmus",
          whyNot: {
            "Stēllās vidēmus": "A fact: “We see the stars.”",
            "Stēllās vidēbimus": "A future fact: “We will see the stars.”",
            "Stēllās vidēre": "An infinitive: “to see the stars”. It is no sentence."
          },
          clues: [
            { say: "<b>-bi-</b> marks a future.", eliminates: "Stēllās vidēbimus" },
            { say: "A sentence needs a verb with a person.", eliminates: "Stēllās vidēre" }
          ],
          why: "<i>Videāmus</i> is second conjugation with <b>ea</b>: a subjunctive as the main verb. “Let us see the stars.”" },
        { id: "c28-why-10", type: "choice", shuffle: true,
          prompt: SAYS("Veniant ut discant"),
          options: meanings([["letto", "Let them come to learn"], ["facts", "They come and learn"], ["to", "They come to learn"], ["lets", "Let them come and learn"]]), answer: "letto",
          whyNot: {
            facts: "Two facts would be <i>veniunt et discunt</i>.",
            to: "“They come” is <i>veniunt</i>. <i>Veniant</i> is a jussive: “let them come”.",
            lets: "“And” would be <i>et</i>. <i>Ut discant</i> gives the purpose."
          },
          clues: [
            { say: "<i>Veniant</i> is subjunctive: fourth conjugation, <b>ia</b>.", eliminates: "to" },
            { say: "No <i>et</i> stands in the sentence.", eliminates: "lets" }
          ],
          why: "The main verb <i>veniant</i> is the jussive, “let them come”. <i>Ut discant</i> is the purpose, “to learn”." },
        { id: "c28-why-11", type: "choice", shuffle: true, gap: true,
          prompt: "“Let us be silent <u>to hear</u> the song.”" + GAP_PROMPT,
          words: [sv("Taceāmus", "taceō", "let us be silent"), UT(), n("carmen", "acc", "carmen"), T(P(sv("audiāmus", "audiō", "we may hear"), "."))],
          translation: "Let us be silent <b>to hear</b> the song.",
          options: forms(["audiāmus", "audīmus", "audīre", "audiēmus"]), answer: "audiāmus",
          whyNot: {
            "audīmus": "<i>Audīmus</i> is a fact: “we hear”.",
            "audīre": "Latin prose does not use the infinitive for a purpose.",
            "audiēmus": "<i>Audiēmus</i> is the future: “we will hear”."
          },
          clues: [
            { say: "<b>-iē-</b> marks the future here.", eliminates: "audiēmus" },
            { say: "After <i>ut</i> the verb needs a person.", eliminates: "audīre" }
          ],
          why: "Two subjunctives, two uses: <i>taceāmus</i> is the jussive, and <i>audiāmus</i>, after <i>ut</i>, tells the purpose." },
        { id: "c28-why-12", type: "sentence", shuffle: true, prompt: USE_PROMPT,
          words: [n("Magister", "nom", "magister"), T(vq("veniat", "veniō", "come", "subjunctive")), UT(), P(sv("discāmus", "discō", "we may learn"), ".")],
          translation: "<b>Let</b> the teacher <b>come</b> so that we may learn.",
          options: uses(), answer: "juss",
          whyNot: {
            purp: "The purpose is the other verb, <i>discāmus</i>, after <i>ut</i>.",
            fact: "A fact would be <i>venit</i>.",
            cmd: "An order to “you” would be <i>venī!</i>"
          },
          clues: [
            { say: "<i>Ut</i> comes after this verb, not before it.", eliminates: "purp" },
            { say: "The fact would be <i>venit</i>.", eliminates: "fact" }
          ],
          why: "<i>Veniat</i> is the main verb, so it is the <b>jussive</b>: “Let the teacher come.” The purpose follows in <i>ut discāmus</i>." },
        { id: "c28-why-13", type: "choice", shuffle: true,
          prompt: "Jussive or purpose clause: which can be a sentence alone?",
          options: meanings([["juss", "Only the jussive"], ["purp", "Only the purpose clause"], ["both", "Both of them"], ["none", "Neither of them"]]), answer: "juss",
          whyNot: {
            purp: "A purpose clause hangs on a main verb, as in <i>Vocō ut veniat</i>.",
            both: "<i>Ut veniat</i> alone tells no one what happens. It needs a main verb.",
            none: "<i>Veniat.</i> is a whole sentence: “Let him come.”"
          },
          clues: [
            { say: "<i>Veniat.</i> is a whole sentence.", eliminates: "none" },
            { say: "<i>Ut veniat</i> needs a main verb.", eliminates: "both" }
          ],
          why: "The jussive is a main verb, so it stands alone: <i>Veniat.</i> A purpose clause only tells the aim of another verb." },
        { id: "c28-why-14", type: "choice", shuffle: true, gap: true,
          prompt: "“Come (pl.) <u>to begin</u> the work!”" + GAP_PROMPT,
          words: [iv("Venīte", "veniō", "come (pl.)!"), UT(), n("labōrem", "acc", "labor"), T(P(sv("incipiātis", "incipiō", "you (pl.) may begin"), "!"))],
          translation: "Come (pl.) <b>to begin</b> the work!",
          options: forms(["incipiātis", "incipitis", "incipere", "incipiētis"]), answer: "incipiātis",
          whyNot: {
            "incipitis": "<i>Incipitis</i> is a fact: “you (pl.) begin”.",
            "incipere": "Latin prose does not use the infinitive for a purpose.",
            "incipiētis": "<i>Incipiētis</i> is the future: “you (pl.) will begin”."
          },
          clues: [
            { say: "<b>-iē-</b> marks the future here.", eliminates: "incipiētis" },
            { say: "After <i>ut</i> the verb needs a person.", eliminates: "incipere" }
          ],
          why: "<i>Venīte!</i> is the order, and the clause with <i>ut</i> its purpose. <i>Incipiō</i> is an <b>-iō</b> verb: <b>-iā-</b>, so <i>incipiātis</i>." }
      ]
    },
    /* ============================ FILE 11 ============================ */
    {
      id: "c28-words", n: 11, title: "Moon and Star: New Words",
      blurb: "Lūna, stēlla, vesper; arma, cursus, occāsiō; cēdō, egeō, taceō.",
      briefing: [
        { mood: "wave",
          say: "It is <i>vesper</i>, “evening”, Detective. Look up: the <i>lūna</i> is the “moon”, and each <i>stēlla</i> a “star” or “planet”. English: lunar, stellar." },
        { mood: "point",
          say: "<i>Cursus, cursūs</i>, a “running, race, course”, is fourth declension. <i>Occāsiō, occāsiōnis</i> is an “occasion, opportunity”." },
        { mood: "think", show: "recap",
          say: "<i>Arma, armōrum</i>, “arms”, lives only in the plural. A <i>parēns, parentis</i> is a “parent”, a father or a mother." },
        { mood: "point",
          say: "<i>Prīnceps, prīncipis</i> is “chief, foremost”, and as a noun the “leader” or “emperor”. <i>Ūniversus</i> is “entire, whole”; <i>mortuus</i>, “no longer living”." },
        { mood: "search",
          say: "Six verbs: <i>cēdō</i>, “yield, withdraw”; <i>dēdicō</i>, “dedicate”; <i>egeō</i>, “need, lack”; <i>expleō</i>, “fill up”; <i>praestō</i>, “excel; offer”; <i>taceō</i>, “be silent”." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "nom", text: "lūna (moon); stēlla (star); vesper (evening)" },
          { k: "nom", text: "cursus, -ūs (race, course); arma (arms)" },
          { k: "nom", text: "occāsiō (opportunity); parēns (parent)" },
          { k: "nom", text: "prīnceps (chief; leader); ūniversus (whole)" },
          { k: "verb", text: "cēdō (yield); egeō (lack); taceō (be silent)" },
          { k: "verb", text: "expleō (fill up); praestō (excel; offer)" }
        ]
      },
      questions: [
        { id: "c28-words-1", type: "choice", shuffle: true,
          prompt: "Which word means “moon”?",
          options: forms(["lūna", "stēlla", "vesper", "sōl"]), answer: "lūna",
          whyNot: {
            "stēlla": "<i>Stēlla</i> is a “star” or “planet”.",
            "vesper": "<i>Vesper</i> is “evening”, or the evening star.",
            "sōl": "<i>Sōl</i> is the “sun”."
          },
          clues: [
            { say: "<i>Sōl</i> shines by day: the “sun”.", eliminates: "sōl" },
            { say: "English “stellar” comes from <i>stēlla</i>.", eliminates: "stēlla" }
          ],
          why: "<i>Lūna, lūnae</i> is the “moon”. English “lunar” comes from it." },
        { id: "c28-words-2", type: "choice", shuffle: true,
          prompt: MEANS("vesper"),
          options: meanings([["evening", "evening"], ["night", "night"], ["day", "day"], ["hour", "hour, time"]]), answer: "evening",
          whyNot: {
            night: "“Night” is <i>nox</i>.",
            day: "“Day” is <i>diēs</i>.",
            hour: "“Hour” is <i>hōra</i>."
          },
          clues: [
            { say: "<i>Nox</i> is “night”.", eliminates: "night" },
            { say: "<i>Diēs</i> is “day”.", eliminates: "day" }
          ],
          why: "<i>Vesper, vesperis</i> is “evening”, and also the evening star. English “vespers” are evening prayers." },
        { id: "c28-words-3", type: "choice", shuffle: true, gap: true,
          prompt: "“We see the moon and <u>the stars</u>.”" + WORD_PROMPT,
          words: [n("Lūnam", "acc", "lūna"), ET(), T(n("stēllās", "acc", "stēlla")), P(v("vidēmus", "videō", "we see"), ".")],
          translation: "We see the moon and <b>the stars</b>.",
          options: forms(["stēllās", "arma", "cursūs", "parentēs"]), answer: "stēllās",
          whyNot: {
            "arma": "<i>Arma</i> are “arms”.",
            "cursūs": "<i>Cursūs</i> are “races” or “courses”.",
            "parentēs": "<i>Parentēs</i> are “parents”."
          },
          clues: [
            { say: "English “parent” comes from <i>parēns</i>.", eliminates: "parentēs" },
            { say: "English “course” comes from <i>cursus</i>.", eliminates: "cursūs" }
          ],
          why: "<i>Stēlla, stēllae</i> is a “star” or “planet”: here <i>stēllās</i>, accusative plural, beside <i>lūnam</i>." },
        { id: "c28-words-4", type: "choice", shuffle: true,
          prompt: MEANS("cursus"),
          options: meanings([["race", "running, race; course"], ["curse", "curse"], ["horn", "horn"], ["care", "care, attention, caution"]]), answer: "race",
          whyNot: {
            curse: "It looks like English “curse”, but <i>cursus</i> comes from <i>currō</i>, “run”.",
            horn: "“Horn” is <i>cornū</i>.",
            care: "“Care” is <i>cūra</i>."
          },
          clues: [
            { say: "Think of <i>currō</i>, “I run”.", eliminates: "curse" },
            { say: "“Care” is <i>cūra</i>.", eliminates: "care" }
          ],
          why: "<i>Cursus, cursūs</i>, fourth declension, is a “running”, a “race”, a “course”. English “course” and “cursor” come from it." },
        { id: "c28-words-5", type: "choice", shuffle: true,
          prompt: "Which word means “arms, weapons”?",
          options: forms(["arma, armōrum", "amor, amōris", "ars, artis", "annus, annī"]), answer: "arma, armōrum",
          whyNot: {
            "amor, amōris": "<i>Amor, amōris</i> is “love”. It starts like <i>arma</i>, but it is another word.",
            "ars, artis": "<i>Ars, artis</i> is “art, skill”.",
            "annus, annī": "<i>Annus, annī</i> is “year”."
          },
          clues: [
            { say: "<i>Amor</i> is “love”.", eliminates: "amor, amōris" },
            { say: "<i>Annus</i> is “year”.", eliminates: "annus, annī" }
          ],
          why: "<i>Arma, armōrum</i> is “arms, weapons”: a neuter noun with plural forms only, like English “arms”." },
        { id: "c28-words-6", type: "choice", shuffle: true,
          prompt: "Which word means “occasion, opportunity”?",
          options: forms(["occāsiō", "officium", "cōnsilium", "studium"]), answer: "occāsiō",
          whyNot: {
            "officium": "<i>Officium</i> is “duty, service”.",
            "cōnsilium": "<i>Cōnsilium</i> is “plan, advice”.",
            "studium": "<i>Studium</i> is “eagerness, study”."
          },
          clues: [
            { say: "<i>Cōnsilium</i> gives English “counsel”.", eliminates: "cōnsilium" },
            { say: "<i>Studium</i> gives English “study”.", eliminates: "studium" }
          ],
          why: "<i>Occāsiō, occāsiōnis</i>, feminine, is an “occasion” or “opportunity”: the English word shows it." },
        { id: "c28-words-7", type: "choice", shuffle: true,
          prompt: MEANS("parēns"),
          options: meanings([["parent", "parent"], ["brother", "brother"], ["grandson", "grandson"], ["friend", "friend"]]), answer: "parent",
          whyNot: {
            brother: "“Brother” is <i>frāter</i>.",
            grandson: "“Grandson” is <i>nepōs</i>.",
            friend: "“Friend” is <i>amīcus</i>."
          },
          clues: [
            { say: "“Brother” is <i>frāter</i>.", eliminates: "brother" },
            { say: "“Grandson” is <i>nepōs</i>.", eliminates: "grandson" }
          ],
          why: "<i>Parēns, parentis</i> is a “parent”: a father or a mother, so the noun can be masculine or feminine." },
        { id: "c28-words-8", type: "choice", shuffle: true, gap: true,
          prompt: "“The people praise <u>the leader</u>.”" + WORD_PROMPT,
          words: [n("Populus", "nom", "populus"), T(n("prīncipem", "acc", "prīnceps")), P(v("laudat", "laudō", "praises"), ".")],
          translation: "The people praise <b>the leader</b>.",
          options: forms(["prīncipem", "parentem", "occāsiōnem", "cursum"]), answer: "prīncipem",
          whyNot: {
            "parentem": "<i>Parentem</i> is “parent”.",
            "occāsiōnem": "<i>Occāsiōnem</i> is “occasion, opportunity”.",
            "cursum": "<i>Cursum</i> is “race, course”."
          },
          clues: [
            { say: "<i>Occāsiō</i> gives English “occasion”.", eliminates: "occāsiōnem" },
            { say: "<i>Cursus</i> comes from <i>currō</i>, “run”.", eliminates: "cursum" }
          ],
          why: "<i>Prīnceps, prīncipis</i> is “chief, foremost”, and as a noun the “leader” or “emperor”. English “prince” and “principal” come from it." },
        { id: "c28-words-9", type: "choice", shuffle: true,
          prompt: MEANS("ūniversus"),
          options: meanings([["entire", "entire, whole, all together"], ["one", "one, alone"], ["turned", "turned, changed"], ["each", "each one, each person, each thing"]]), answer: "entire",
          whyNot: {
            one: "“One” is <i>ūnus</i>. <i>Ūniversus</i> is all of it, taken as one.",
            turned: "That would be a form of <i>vertō</i>, “turn”.",
            each: "“Each one” is <i>quisque</i>."
          },
          clues: [
            { say: "“One” is <i>ūnus</i>.", eliminates: "one" },
            { say: "“Each one” is <i>quisque</i>.", eliminates: "each" }
          ],
          why: "<i>Ūniversus, -a, -um</i> is “entire, whole, all together”: English “universe” and “universal”." },
        { id: "c28-words-10", type: "choice", shuffle: true,
          prompt: "Which word means “dead”?",
          options: forms(["mortuus", "senex", "miser", "trīstis"]), answer: "mortuus",
          whyNot: {
            "senex": "<i>Senex</i> is “old”.",
            "miser": "<i>Miser</i> is “wretched”.",
            "trīstis": "<i>Trīstis</i> is “sad”."
          },
          clues: [
            { say: "<i>Senex</i> is “old”.", eliminates: "senex" },
            { say: "<i>Trīstis</i> is “sad”.", eliminates: "trīstis" }
          ],
          why: "<i>Mortuus, -a, -um</i> is “dead”. English “mortal” belongs to the same family." },
        { id: "c28-words-11", type: "choice", shuffle: true,
          prompt: "Which word means “to yield, to withdraw”?",
          options: forms(["cēdere", "cadere", "crēdere", "capere"]), answer: "cēdere",
          whyNot: {
            "cadere": "<i>Cadere</i> is “to fall”.",
            "crēdere": "<i>Crēdere</i> is “to believe, to trust”.",
            "capere": "<i>Capere</i> is “to take, to seize”."
          },
          clues: [
            { say: "<i>Cadere</i> has an <b>a</b>: “to fall”.", eliminates: "cadere" },
            { say: "<i>Crēdere</i> gives English “credit”.", eliminates: "crēdere" }
          ],
          why: "<i>Cēdō, cēdere, cessī, cessum</i>: “go, withdraw; yield to”. English “concede” and “recede” are its family." },
        { id: "c28-words-12", type: "choice", shuffle: true, gap: true,
          prompt: "“The boy <u>lacks</u> money.”" + WORD_PROMPT,
          words: [n("Puer", "nom", "puer"), n("pecūniā", "abl", "pecūnia", { tag: "with egeō" }), T(P(v("eget", "egeō", "lacks"), "."))],
          translation: "The boy <b>lacks</b> money.",
          options: forms(["eget", "explet", "tacet", "cēdit"]), answer: "eget",
          whyNot: {
            "explet": "<i>Explet</i> is “fills up”.",
            "tacet": "<i>Tacet</i> is “is silent”.",
            "cēdit": "<i>Cēdit</i> is “yields, withdraws”."
          },
          clues: [
            { say: "<i>Tacet</i> gives English “tacit”: unspoken.", eliminates: "tacet" },
            { say: "<i>Cēdit</i> gives English “concede”.", eliminates: "cēdit" }
          ],
          why: "<i>Egeō, egēre, eguī</i>, “need, lack”, takes an ablative or a genitive: <i>pecūniā eget</i>, “he lacks money”." },
        { id: "c28-words-13", type: "choice", shuffle: true,
          prompt: MEANS("praestō"),
          options: meanings([["offer", "excel; show, offer, supply"], ["stand", "stand, stand firm"], ["prepare", "prepare, provide; get, obtain"], ["seek", "seek, ask"]]), answer: "offer",
          whyNot: {
            stand: "That is plain <i>stō, stāre</i>. <i>Prae</i> puts it “in front”.",
            prepare: "“Prepare” is <i>parō</i>.",
            seek: "“Seek” is <i>petō</i>."
          },
          clues: [
            { say: "“Prepare” is <i>parō</i>.", eliminates: "prepare" },
            { say: "“Seek” is <i>petō</i>.", eliminates: "seek" }
          ],
          why: "<i>Praestō, praestāre, praestitī</i>: to stand in front, so “excel”; also “show, offer, supply”, as in <i>cēnam praestant</i>." },
        { id: "c28-words-14", type: "choice", shuffle: true,
          prompt: "Which word means “to fill up, to complete”?",
          options: forms(["explēre", "expellere", "dēdicāre", "egēre"]), answer: "explēre",
          whyNot: {
            "expellere": "<i>Expellere</i> is “to drive out”.",
            "dēdicāre": "<i>Dēdicāre</i> is “to dedicate”.",
            "egēre": "<i>Egēre</i> is “to need, to lack”."
          },
          clues: [
            { say: "<i>Expellere</i> gives English “expel”.", eliminates: "expellere" },
            { say: "<i>Dēdicāre</i> gives English “dedicate”.", eliminates: "dēdicāre" }
          ],
          why: "<i>Expleō, explēre, explēvī, explētum</i>: “fill, fill up, complete”. Think of <i>plēnus</i>, “full”." }
      ]
    },
    /* ============================ FILE 12 ============================ */
    {
      id: "c28-final", n: 12, title: "Final Files: Chapter 28", notebook: "c28-subj-active-1",
      blurb: "The chapter, mixed.",
      briefing: [
        { mood: "wave",
          say: "The last file of chapter 28, Detective: three moods, one vowel for the present subjunctive, and its first two uses." },
        { mood: "point",
          say: "<b>We fear a liar</b>: <i>laudet</i>, <i>moneat</i>, <i>agat</i>, <i>audiat</i>, <i>capiat</i>. The passive keeps the vowel and adds <b>-r</b>, <b>-ris</b>, <b>-tur</b>." },
        { mood: "think", show: "recap",
          say: "As the main verb it is the <b>jussive</b>: <i>Discāmus</i>, “Let us learn.” After <i>ut</i> or <i>nē</i> it tells a <b>purpose</b>: <i>ut discāmus</i>, “to learn”." },
        { mood: "point", point: "notebook",
          say: "Mind the look-alikes: <i>aget</i> is future, <i>agat</i> subjunctive; <i>laudet</i> is subjunctive, <i>monet</i> a fact. Your <b>Notebook</b> has the charts." },
        { mood: "search",
          say: "Let’s close the chapter." }
      ],
      recap: {
        kind: "questions",
        items: [
          { k: "verb", text: "We fear a liar: e, ea, a, ia" },
          { k: "verb", text: "laudet, moneat, agat, audiat, capiat" },
          { k: "verb", text: "main verb: jussive, let us, let him" },
          { k: "verb", text: "ut, nē + subjunctive: purpose" },
          { k: "verb", text: "ut + indicative: as, when" }
        ]
      },
      questions: [
        { id: "c28-final-1", type: "sentence", shuffle: true, prompt: MOOD_PROMPT,
          words: [n("Lūna", "nom", "lūna"), n("viam", "acc", "via"), T(P(vq("dēmōnstret", "dēmōnstrō", "show", "subjunctive"), "."))],
          translation: "<b>Let</b> the moon <b>show</b> the way.",
          options: moods(), answer: "subj",
          whyNot: {
            ind: "The indicative is <i>dēmōnstrat</i>. Here <b>e</b> has taken the place of <b>a</b>.",
            imp: "An order would be <i>dēmōnstrā!</i>, with no <b>-t</b>.",
            inf: "The infinitive is <i>dēmōnstrāre</i>. <i>Dēmōnstret</i> has a person and a subject."
          },
          clues: [
            { say: "<i>Lūna</i> is the subject, and <b>-t</b> agrees with it.", eliminates: "inf" },
            { say: "The fact would be <i>dēmōnstrat</i>.", eliminates: "ind" }
          ],
          why: "<i>Dēmōnstrāre</i> is first conjugation, and its <b>a</b> has turned into <b>e</b>: the <b>subjunctive</b>. As the main verb: “Let the moon show the way.”" },
        { id: "c28-final-2", type: "choice", shuffle: true,
          prompt: VOWEL("expleō, explēre"),
          options: vowels(), answer: "ea",
          whyNot: {
            e: "<b>e</b> alone is the first conjugation’s: <i>laudet</i>. <i>Explet</i> is the plain fact here.",
            a: "<b>a</b> alone belongs to the third conjugation: <i>agat</i>.",
            ia: "<b>ia</b> belongs to the fourth conjugation and the <i>-iō</i> verbs."
          },
          clues: [
            { say: "The subjunctive must not look like <i>explet</i>.", eliminates: "e" },
            { say: "<i>Explēre</i> has no <b>i</b> in its stem.", eliminates: "ia" }
          ],
          why: "<i>Explēre</i>, “to fill up”, is second conjugation, the “fear” of <b>We fear a liar</b>: <i>expleam, expleās, expleat</i>." },
        { id: "c28-final-3", type: "choice", shuffle: true,
          prompt: SUBJOF("cēdunt"),
          options: forms(["cēdant", "cēdent", "cēdēbant", "cessērunt"]), answer: "cēdant",
          whyNot: {
            "cēdent": "<i>Cēdent</i> is the future: “they will yield”.",
            "cēdēbant": "<i>Cēdēbant</i> is the imperfect: “they were yielding”.",
            "cessērunt": "<i>Cessērunt</i> is the perfect: “they yielded”."
          },
          clues: [
            { say: "<b>-bā-</b> marks the imperfect.", eliminates: "cēdēbant" },
            { say: "<b>e</b> marks the future in the third conjugation.", eliminates: "cēdent" }
          ],
          why: "Third conjugation: <b>a</b>. <i>Cēdunt</i>, “they yield”; <i>cēdant</i>, “let them yield”." },
        { id: "c28-final-4", type: "choice", shuffle: true,
          prompt: WHATIS("dēdicet"),
          options: tms(["ps", "fi", "pi", "ii"]), answer: "ps",
          whyNot: {
            fi: "The future of the first conjugation has <b>-bi-</b>: <i>dēdicābit</i>.",
            pi: "The present indicative is <i>dēdicat</i>.",
            ii: "The imperfect is <i>dēdicābat</i>, with <b>-bā-</b>."
          },
          clues: [
            { say: "No <b>-bā-</b> stands in this word.", eliminates: "ii" },
            { say: "The plain present has <b>a</b>: <i>dēdicat</i>.", eliminates: "pi" }
          ],
          why: "<i>Dēdicāre</i> is first conjugation, so <b>e</b> is the subjunctive’s sign. In the third conjugation the same <b>e</b> would mark the future." },
        { id: "c28-final-5", type: "choice", shuffle: true,
          prompt: LATIN("let it be dedicated"),
          options: forms(["dēdicētur", "dēdicātur", "dēdicābitur", "dēdicet"]), answer: "dēdicētur",
          whyNot: {
            "dēdicātur": "<i>Dēdicātur</i> is a fact: “it is dedicated”.",
            "dēdicābitur": "<i>Dēdicābitur</i> is the future: “it will be dedicated”.",
            "dēdicet": "<i>Dēdicet</i> is active: “let him dedicate”."
          },
          clues: [
            { say: "<b>-bi-</b> marks a future.", eliminates: "dēdicābitur" },
            { say: "“Be dedicated” is passive: it needs <b>-tur</b>.", eliminates: "dēdicet" }
          ],
          why: "First conjugation: <b>ē</b> for <b>ā</b>, with the passive <b>-tur</b>." },
        { id: "c28-final-6", type: "choice", shuffle: true,
          prompt: LATIN("Let us not be caught"),
          options: forms(["Nē capiāmur", "Nōn capimur", "Nē capiāmus", "Nōn capiēmur"]), answer: "Nē capiāmur",
          whyNot: {
            "Nōn capimur": "<i>Nōn capimur</i> is a fact: “We are not caught.”",
            "Nē capiāmus": "<i>Capiāmus</i> is active: “Let us not catch.”",
            "Nōn capiēmur": "<i>Nōn capiēmur</i> is the future: “We will not be caught.”"
          },
          clues: [
            { say: "“Be caught” is passive: it needs <b>-mur</b>.", eliminates: "Nē capiāmus" },
            { say: "<b>-iē-</b> marks the future here.", eliminates: "Nōn capiēmur" }
          ],
          why: "A negative jussive: <i>nē</i>, and the subjunctive of an <b>-iō</b> verb, <b>-iā-</b>, with the passive <b>-mur</b>." },
        { id: "c28-final-7", type: "choice", shuffle: true, gap: true,
          prompt: "“Let us <u>take</u> the books.”" + GAP_PROMPT,
          words: [n("Librōs", "acc", "liber"), T(P(sv("capiāmus", "capiō", "let us take"), "."))],
          translation: "<b>Let us take</b> the books.",
          options: forms(["capiāmus", "capimus", "capiēmus", "capere"]), answer: "capiāmus",
          whyNot: {
            "capimus": "<i>Capimus</i> is a fact: “we take”.",
            "capiēmus": "<i>Capiēmus</i> is the future: “we will take”.",
            "capere": "<i>Capere</i> is the infinitive, “to take”: it has no person."
          },
          clues: [
            { say: "<b>-iē-</b> marks the future here.", eliminates: "capiēmus" },
            { say: "The main verb needs a person.", eliminates: "capere" }
          ],
          why: "“Let us” is the jussive. <i>Capiō</i> is an <b>-iō</b> verb: <b>-iā-</b>, so <i>capiāmus</i>." },
        { id: "c28-final-8", type: "sentence", shuffle: true, prompt: VERB_PROMPT,
          words: [v("Veniō", "veniō", "I come"), UT(), T(P(vq("accipiar", "accipiō", "receive", "passive subjunctive"), "."))],
          translation: "I come <b>to be received</b>.",
          options: meanings([["tobe", "to be received"], ["to", "to receive"], ["will", "I will be received"], ["past", "I was received"]]), answer: "tobe",
          whyNot: {
            to: "“To receive” would be active: <i>ut accipiam</i>. The ending <b>-r</b> is passive.",
            will: "Alone, <i>accipiar</i> could be the future. After <i>ut</i> of purpose it is the subjunctive.",
            past: "“I was received” is a past, and it takes two words: <i>acceptus sum</i>."
          },
          clues: [
            { say: "<b>-r</b> is a passive ending.", eliminates: "to" },
            { say: "A past passive has two words: <i>acceptus sum</i>.", eliminates: "past" }
          ],
          why: "<i>Accipiar</i>: an <b>-iō</b> verb with <b>ia</b> and the passive <b>-r</b>. After <i>ut</i> it gives the purpose: “so that I may be received”." },
        { id: "c28-final-9", type: "choice", shuffle: true, gap: true,
          prompt: "“We call <u>in order to be heard</u>.”" + GAP_PROMPT,
          words: [v("Vocāmus", "vocō", "we call"), UT(), T(P(spv("audiāmur", "audiō", "we may be heard"), "."))],
          translation: "We call <b>in order to be heard</b>.",
          options: forms(["audiāmur", "audīmur", "audiēmur", "audīrī"]), answer: "audiāmur",
          whyNot: {
            "audīmur": "<i>Audīmur</i> is a fact: “we are heard”.",
            "audiēmur": "<i>Audiēmur</i> is the future: “we will be heard”.",
            "audīrī": "Latin prose does not use the infinitive for a purpose."
          },
          clues: [
            { say: "<b>-iē-</b> marks the future here.", eliminates: "audiēmur" },
            { say: "After <i>ut</i> the verb needs a person.", eliminates: "audīrī" }
          ],
          why: "Fourth conjugation: <b>-iā-</b>, then the passive <b>-mur</b>. “So that we may be heard.”" },
        { id: "c28-final-10", type: "sentence", shuffle: true, prompt: NE_PROMPT,
          words: [iv("Currite", "currō", "run (pl.)!"), T(NEQ()), n("occāsiō", "nom", "occāsiō"), P(sv("fugiat", "fugiō", "may escape"), "!")],
          translation: "Run <b>so that</b> the opportunity may <b>not</b> escape!",
          options: nes(), answer: "purpn",
          whyNot: {
            jussn: "“Let … not” needs <i>nē</i> beside the main verb. Here the main verb is the order <i>currite</i>.",
            fact: "“Not” of a fact is <i>nōn</i>, with an indicative. <i>Fugiat</i> is subjunctive.",
            as: "“As” and “when” belong to <i>ut</i> with an indicative."
          },
          clues: [
            { say: "The main verb is the order <i>currite</i>.", eliminates: "jussn" },
            { say: "“As” and “when” belong to another word.", eliminates: "as" }
          ],
          why: "After another verb, <i>nē</i> with the subjunctive <i>fugiat</i> tells a negative purpose: “so that it may <b>not</b> escape”." },
        { id: "c28-final-11", type: "sentence", shuffle: true, prompt: UT_PROMPT,
          words: [T(UTQ("Ut")), n("pater", "nom", "pater"), P(v("dīcit", "dīcō", "says"), ","), n("fīliī", "nom", "fīlius"), P(v("faciunt", "faciō", "do"), ".")],
          translation: "<b>As</b> the father says, the sons do.",
          options: uts(), answer: "as",
          whyNot: {
            purp: "A purpose would need the subjunctive: <i>ut dīcat</i>. <i>Dīcit</i> is a plain fact.",
            neg: "“So that … not” is <i>nē</i>.",
            than: "“Than” is <i>quam</i>, after a comparative."
          },
          clues: [
            { say: "<i>Dīcit</i> is an indicative.", eliminates: "purp" },
            { say: "No comparative stands in the sentence.", eliminates: "than" }
          ],
          why: "<i>Dīcit</i> is indicative, so <i>ut</i> means “as”: “As the father says, the sons do.”" },
        { id: "c28-final-12", type: "sentence", shuffle: true, prompt: USE_PROMPT,
          words: [n("Parentēs", "nom", "parēns"), sv("veniant", "veniō", "let … come"), UT(), n("carmen", "acc", "carmen"), T(P(vq("audiant", "audiō", "hear", "subjunctive"), "."))],
          translation: "Let the parents come <b>to hear</b> the song.",
          options: uses(), answer: "purp",
          whyNot: {
            juss: "The jussive is the main verb, <i>veniant</i>. <i>Audiant</i> follows <i>ut</i>.",
            fact: "A fact would be <i>audiunt</i>.",
            cmd: "An order would speak to “you”. <b>-nt</b> speaks of “them”."
          },
          clues: [
            { say: "The main verb is <i>veniant</i>.", eliminates: "juss" },
            { say: "The fact would be <i>audiunt</i>.", eliminates: "fact" }
          ],
          why: "Two subjunctives: <i>veniant</i> is the jussive, and <i>audiant</i>, after <i>ut</i>, tells the <b>purpose</b>." },
        { id: "c28-final-13", type: "choice", shuffle: true,
          prompt: SAYS("Labōrāmus ut parentēs iuvēmus"),
          options: meanings([["to", "We work to help our parents"], ["and", "We work and help our parents"], ["let", "Let us work and help our parents"], ["as", "We work as our parents help"]]), answer: "to",
          whyNot: {
            and: "“And” would be <i>et</i>, with two indicatives.",
            let: "The main verb, <i>labōrāmus</i>, is a plain fact: “we work”.",
            as: "“As” would need an indicative after <i>ut</i>, and “we” are the ones who help."
          },
          clues: [
            { say: "<i>Labōrāmus</i> has not changed its vowel: a fact.", eliminates: "let" },
            { say: "No <i>et</i> stands in the sentence.", eliminates: "and" }
          ],
          why: "<i>Iuvēmus</i> is subjunctive: first conjugation, <b>e</b>. After <i>ut</i> it tells the purpose: “to help”, “so that we may help”." },
        { id: "c28-final-14", type: "choice", shuffle: true, gap: true,
          prompt: "“The <u>whole</u> people is silent.”" + WORD_PROMPT,
          words: [n("Populus", "nom", "populus"), T(A(n("ūniversus", "nom", "ūniversus"), "Populus")), P(v("tacet", "taceō", "is silent"), ".")],
          translation: "The <b>whole</b> people is silent.",
          options: forms(["ūniversus", "ūtilis", "prīmus", "similis"]), answer: "ūniversus",
          whyNot: {
            "ūtilis": "<i>Ūtilis</i> is “useful”.",
            "prīmus": "<i>Prīmus</i> is “first”.",
            "similis": "<i>Similis</i> is “similar, like”."
          },
          clues: [
            { say: "<i>Prīmus</i> is “first”.", eliminates: "prīmus" },
            { say: "<i>Ūtilis</i> gives English “utility”.", eliminates: "ūtilis" }
          ],
          why: "<i>Ūniversus</i>, “entire, whole”, agrees with <i>populus</i>. And <i>tacet</i>, from <i>taceō</i>: “is silent”." }
      ]
    }
  ];

  /* ------------------------------------------------------------------ export */
  root.CD_UNITS = root.CD_UNITS || {};
  root.CD_UNITS["28"] = {
    chapter: 28,
    grade: 9,
    title: "Let us, so that: <i>laudēmus</i>, <i>ut laudet</i>",
    bookTitle: "Subjunctive Mood; Present Subjunctive; Jussive and Purpose Clauses",
    method: [
      { title: "Spot the vowel", text: "We fear a liar: -e- in the first conjugation, -ea- in the second, -a- in the third, -ia- in the fourth and -iō." },
      { title: "A main verb?", text: "A subjunctive as the main verb is jussive: laudet, let him praise; laudēmus, let us praise. Its “not” is nē." },
      { title: "After ut or nē?", text: "Ut with a subjunctive tells a purpose: ut laudet, to praise, so that he may praise. Nē: so that … not." }
    ],
    wordList: {
      intro: "Every Latin word of chapter 28, and every older word that the sentences and questions of these case files use, with its full dictionary entry.",
      groups: [
        { title: "Chapter 28: nouns", items: [
          { la: "arma, armōrum", note: "n.", en: "arms, weapons" },
          { la: "cursus, cursūs", note: "m.", en: "running, race, course" },
          { la: "lūna, lūnae", note: "f.", en: "moon" },
          { la: "occāsiō, occāsiōnis", note: "f.", en: "occasion, opportunity" },
          { la: "parēns, parentis", note: "m./f.", en: "parent" },
          { la: "stēlla, stēllae", note: "f.", en: "star, planet" },
          { la: "vesper, vesperis (or vesperī)", note: "m.", en: "evening, evening star" }
        ] },
        { title: "Chapter 28: describing words (adjectives)", items: [
          { la: "mortuus, mortua, mortuum", en: "dead" },
          { la: "prīnceps, (gen.) prīncipis", en: "(adj.) chief, foremost; (m/f noun) leader, emperor" },
          { la: "ūniversus, ūniversa, ūniversum", en: "all together, all, entire, whole, universal" }
        ] },
        { title: "Chapter 28: other words", items: [
          { la: "ut (+ subj.)", en: "in order that, so that, that, in order to, so as to, to" },
          { la: "ut (+ indic.)", en: "as, when" },
          { la: "nē", en: "not, in order that... not, that... not, in order not to" }
        ] },
        { title: "Chapter 28: verbs (principal parts)", items: [
          { la: "cēdō, cēdere, cessī, cessum", en: "to go, to withdraw, to yield to, to grant, to submit" },
          { la: "dēdicō, dēdicāre, dēdicāvī, dēdicātum", en: "to dedicate" },
          { la: "egeō, egēre, eguī (+ abl. or gen.)", en: "to need, to want, to lack" },
          { la: "expleō, explēre, explēvī, explētum", en: "to fill, to fill up, to complete" },
          { la: "praestō, praestāre, praestitī, praestitum", en: "to excel; to exhibit, to show, to offer, to supply, to furnish" },
          { la: "taceō, tacēre, tacuī, tacitum", en: "to be silent, to leave unmentioned" }
        ] },
        { title: "Older nouns (first declension)", items: [
          { la: "cēna, cēnae", note: "f.", en: "dinner" },
          { la: "cūra, cūrae", note: "f.", en: "care, attention, caution, anxiety" },
          { la: "fābula, fābulae", note: "f.", en: "story, tale; play" },
          { la: "hōra, hōrae", note: "f.", en: "hour, time" },
          { la: "pecūnia, pecūniae", note: "f.", en: "money" },
          { la: "poēta, poētae", note: "m.", en: "poet" },
          { la: "puella, puellae", note: "f.", en: "girl" },
          { la: "via, viae", note: "f.", en: "way, road, street" }
        ] },
        { title: "Older nouns (second declension)", items: [
          { la: "amīcus, amīcī (m.), and amīca, amīcae (f.)", en: "friend" },
          { la: "annus, annī", note: "m.", en: "year" },
          { la: "bellum, bellī", note: "n.", en: "war" },
          { la: "cōnsilium, cōnsiliī", note: "n.", en: "plan, purpose, counsel, advice, judgment, wisdom" },
          { la: "discipulus, discipulī (m.); discipula, discipulae (f.)", en: "learner, pupil, student" },
          { la: "dōnum, dōnī", note: "n.", en: "gift, present" },
          { la: "fīlius, fīliī", note: "m.", en: "son" },
          { la: "liber, librī", note: "m.", en: "book (not <i>līber</i>, “free”)" },
          { la: "magister, magistrī (m.); magistra, magistrae (f.)", en: "teacher" },
          { la: "officium, officiī", note: "n.", en: "duty, service" },
          { la: "populus, populī", note: "m.", en: "the people, a people, a nation" },
          { la: "puer, puerī", note: "m.", en: "boy; (pl.) boys, children" },
          { la: "studium, studiī", note: "n.", en: "eagerness, zeal, pursuit, study" }
        ] },
        { title: "Older nouns (third declension)", items: [
          { la: "amor, amōris", note: "m.", en: "love" },
          { la: "ars, artis", note: "f.", en: "art, skill, craft" },
          { la: "carmen, carminis", note: "n.", en: "song, poem" },
          { la: "frāter, frātris", note: "m.", en: "brother" },
          { la: "labor, labōris", note: "m.", en: "labor, work, toil; a work, production" },
          { la: "lēx, lēgis", note: "f.", en: "law, statute" },
          { la: "nāvis, nāvis", note: "f.", en: "ship, boat" },
          { la: "nepōs, nepōtis", note: "m.", en: "grandson, descendant" },
          { la: "nox, noctis", note: "f.", en: "night" },
          { la: "pater, patris", note: "m.", en: "father" },
          { la: "pāx, pācis", note: "f.", en: "peace" },
          { la: "sōl, sōlis", note: "m.", en: "sun" },
          { la: "tempus, temporis", note: "n.", en: "time; occasion, opportunity" },
          { la: "urbs, urbis", note: "f.", en: "city" }
        ] },
        { title: "Older nouns (fourth declension)", items: [
          { la: "cornū, cornūs", note: "n.", en: "horn" }
        ] },
        { title: "Older nouns (fifth declension)", items: [
          { la: "diēs, diēī", note: "m.", en: "day" }
        ] },
        { title: "Older nouns (not declined)", items: [
          { la: "nihil", note: "n.", en: "nothing" }
        ] },
        { title: "Older describing words (adjectives)", items: [
          { la: "clārus, clāra, clārum", en: "clear, bright; renowned, famous, illustrious, distinguished" },
          { la: "miser, misera, miserum", en: "wretched, miserable, unfortunate" },
          { la: "plēnus, plēna, plēnum", en: "full, abundant, generous" },
          { la: "prīmus, prīma, prīmum", en: "first, foremost, chief, principal" },
          { la: "senex, senis", note: "m.", en: "old, aged; old man" },
          { la: "similis, simile (+ gen. or dat.)", en: "similar (to), like, resembling" },
          { la: "trīstis, trīste", en: "sad, sorrowful; joyless, grim, severe" },
          { la: "ūnus, ūna, ūnum", en: "one (I)" },
          { la: "ūtilis, ūtile", en: "useful, advantageous" }
        ] },
        { title: "Older pronouns", items: [
          { la: "hic, haec, hoc", en: "this; the latter; he, she, it, they" },
          { la: "is, ea, id", en: "this, that; he, she, it (“his, her, its”: <i>eius</i>; “their”: <i>eōrum</i>, <i>eārum</i>)" },
          { la: "quisque, quidque", en: "each one, each person, each thing (<i>cuiusque</i>, <i>cuique</i>)" }
        ] },
        { title: "Older verbs (principal parts)", items: [
          { la: "accipiō, accipere, accēpī, acceptum", en: "to take (to oneself), to receive, to accept" },
          { la: "agō, agere, ēgī, āctum", en: "to drive, to lead, to do, to act; to pass, to spend (life or time)" },
          { la: "āmittō, āmittere, āmīsī, āmissum", en: "to send away; to lose, to let go" },
          { la: "amō, amāre, amāvī, amātum", en: "to love, to like" },
          { la: "audiō, audīre, audīvī, audītum", en: "to hear, to listen to" },
          { la: "cadō, cadere, cecidī, cāsūrum", en: "to fall" },
          { la: "capiō, capere, cēpī, captum", en: "to take, to capture, to seize, to get" },
          { la: "cōgitō, cōgitāre, cōgitāvī, cōgitātum", en: "to think, to ponder, to consider, to plan" },
          { la: "crēdō, crēdere, crēdidī, crēditum", en: "to believe, to trust (+acc. or dat.)" },
          { la: "currō, currere, cucurrī, cursum", en: "to run, to rush, to move quickly" },
          { la: "dēmōnstrō, dēmōnstrāre, dēmōnstrāvī, dēmōnstrātum", en: "to point out, to show, to demonstrate" },
          { la: "dīcō, dīcere, dīxī, dictum", en: "to say, to tell, to speak; to name, to call" },
          { la: "discēdō, discēdere, discessī, discessum", en: "to go away, to depart" },
          { la: "discō, discere, didicī", en: "to learn (only three principal parts)" },
          { la: "dō, dare, dedī, datum", en: "to give, to offer" },
          { la: "doceō, docēre, docuī, doctum", en: "to teach" },
          { la: "dūcō, dūcere, dūxī, ductum", en: "to lead; to consider, to regard; to prolong" },
          { la: "errō, errāre, errāvī, errātum", en: "to wander; to err, to go astray, to make a mistake" },
          { la: "expellō, expellere, expulī, expulsum", en: "to drive out, to expel, to banish" },
          { la: "faciō, facere, fēcī, factum", en: "to make, to do, to accomplish" },
          { la: "fugiō, fugere, fūgī, fugitūrum", en: "to flee, to hurry away; to escape, to go into exile; to avoid, to shun" },
          { la: "habeō, habēre, habuī, habitum", en: "to have, to hold, to possess; to consider, to regard" },
          { la: "incipiō, incipere, incēpī, inceptum", en: "to begin" },
          { la: "inveniō, invenīre, invēnī, inventum", en: "to come upon, to find, to discover" },
          { la: "iubeō, iubēre, iussī, iussum", en: "to bid, to order, to command" },
          { la: "iuvō, iuvāre, iūvī, iūtum", en: "to help, to aid; to please" },
          { la: "labōrō, labōrāre, labōrāvī, labōrātum", en: "to labor, to work; to be in distress" },
          { la: "laudō, laudāre, laudāvī, laudātum", en: "to praise" },
          { la: "legō, legere, lēgī, lēctum", en: "to pick out, to choose, to read" },
          { la: "mittō, mittere, mīsī, missum", en: "to send, to let go" },
          { la: "moneō, monēre, monuī, monitum", en: "to remind, to advise, to warn" },
          { la: "moveō, movēre, mōvī, mōtum", en: "to move, to arouse, to affect" },
          { la: "parō, parāre, parāvī, parātum", en: "to prepare, to provide; to get, to obtain" },
          { la: "petō, petere, petīvī, petītum", en: "to seek, to aim at, to beg, to beseech, to ask" },
          { la: "putō, putāre, putāvī, putātum", en: "to reckon, to suppose, to judge, to think, to imagine" },
          { la: "quaerō, quaerere, quaesīvī, quaesītum", en: "to seek, to strive for, to look for; to ask, to inquire, to inquire into" },
          { la: "regō, regere, rēxī, rēctum", en: "to rule, to guide, to direct" },
          { la: "relinquō, relinquere, relīquī, relictum", en: "to leave behind, to leave, to abandon, to desert" },
          { la: "sciō, scīre, scīvī, scītum", en: "to know" },
          { la: "scrībō, scrībere, scrīpsī, scrīptum", en: "to write, to compose" },
          { la: "sentiō, sentīre, sēnsī, sēnsum", en: "to feel, to perceive, to think, to experience, to sense" },
          { la: "servō, servāre, servāvī, servātum", en: "to preserve, to save, to keep, to guard" },
          { la: "stō, stāre, stetī, statum", en: "to stand, to stand still; to stand firm (first conjugation, but the third part is <i>stetī</i>)" },
          { la: "sum, esse, fuī, futūrum", en: "to be, to exist" },
          { la: "teneō, tenēre, tenuī, tentum", en: "to hold, to keep, to possess, to restrain" },
          { la: "timeō, timēre, timuī", en: "to fear, to be afraid (of)" },
          { la: "veniō, venīre, vēnī, ventum", en: "to come, to arrive" },
          { la: "vertō, vertere, vertī, versum", en: "to turn; to change" },
          { la: "videō, vidēre, vīdī, vīsum", en: "to see; to observe, to understand" },
          { la: "vocō, vocāre, vocāvī, vocātum", en: "to call, to summon" }
        ] },
        { title: "Older little words", items: [
          { la: "aut", en: "or" },
          { la: "cum", note: "preposition (takes the ablative)", en: "with (on the end of <i>mē</i>, <i>tē</i>, <i>sē</i>, <i>nōbīs</i>, <i>vōbīs</i>: <i>sēcum</i>)" },
          { la: "cūr", en: "why" },
          { la: "et", en: "and; even" },
          { la: "ex (or) ē", note: "preposition (takes the ablative)", en: "out of, from, from within; by reason of, on account of" },
          { la: "hodiē", en: "today" },
          { la: "in", note: "preposition (+ abl.)", en: "in, on" },
          { la: "in", note: "preposition (+ acc.)", en: "into, toward; against" },
          { la: "nōn", en: "not" },
          { la: "numquam", en: "never" },
          { la: "nunc", en: "now, at present" },
          { la: "prae (prep.+ abl.)", en: "in front of, before" },
          { la: "quam", en: "(conj. after comparatives) than; (adv. before superlatives) as… as possible" },
          { la: "saepe", en: "often" },
          { la: "sed", en: "but" }
        ] }
      ]
    },
    files: FILES
  };
})(typeof window !== "undefined" ? window : this);
