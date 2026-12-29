/* Case Detective: the words that figures can act out, and how a sentence of the chapters is read for the stage.
     Acts.read(words, joins)   joins: Lines.links(words)
   returns null (a word has no picture, or the sentence has more than one clause), or
     { verb: { lem, w: [indexes], text, tense, p, pass, imp }, no: index of nōn, S, O, D, P, C (cum), A (agent), T (tool), at (in + place), to, from, more: [adverbs] }
   S, O, D … are noun phrases: { i, lem, text, cs, pl, adj: [[index, lemma, degree] …], own: phrase, poss: [index, lemma], prep, all: [indexes] } */
(function (root) {
"use strict";
var A = root.Acts = root.Acts || {};
function split(s) { return s.trim().split(/\s+/); }
function low(s) { return String(s || "").toLowerCase(); }

/* people: the figure of one, then the figures that join it in the plural; after | the feminine */
var WHO = {
      puer: "puer puer2 puer3 puer4", puella: "puella puella2 puella3 puella", nauta: "nauta nauta2 nauta nauta2", "poēta": "poeta poeta2 poeta poeta2", "rēx":
        "rex rex2 rex rex2",
      "amīcus": "amicus amicus2 amicus|amica amica2 amica", magister: "magister magister2 magister magister2|magistra magistra", agricola:
        "agricola agricola2 agricola agricola2", "cīvis": "civis civis2 civis3 civis",
      "rēgīna": "regina regina2", "fīlius": "filius filius2 filius|filia filia2 filia", "fīlia": "filia filia2 filia", "nāta": "filia filia2 filia", "māter":
        "mater femina mater", vir: "vir vir2 civis vir",
      discipulus: "discipulus discipulus2 discipulus3 discipulus|discipula puella2", pater: "pater vir2 pater", "cōnsul": "consul consul2", "fēmina":
        "femina femina2 mater femina", "mīles": "miles miles2 miles miles2",
      "frāter": "filius2 puer3 filius2", soror: "puella2 puella3 puella2", dux: "dux dux2", medicus: "medicus medicus2|medica", senex: "senex senex2 senex",
        "Cicerō":
        "cicero", Caesar: "caesar", "iūdex": "iudex iudex2",
      tyrannus: "tyrannus tyrannus2", "homō": "vir vir2 civis2 femina", "Rōmānus": "civis civis2 civis3", "adulēscēns": "adulescens adulescens2 adulescens",
        uxor:
        "femina2 mater", "virgō": "puella3 filia2 puella3", hostis: "hostis hostis2 hostis",
      "imperātor": "dux dux2", "scrīptor": "scriptor scriptor2", "ōrātor": "cicero civis2", "fūr": "fur fur2 fur", "sacerdōs": "sacerdos sacerdos2", "Aenēās":
        "dux2", "Graecus": "scriptor magister2 scriptor", servus: "servus servus2", "prīnceps": "caesar consul"
    };
/* a word that is a crowd already in the singular */
var CROWD = { populus: "civis femina agricola civis2", turba: "vir2 femina2 nauta2 agricola2", "familia": "pater mater puer puella2", "senātus":
    "consul civis2 consul2", "coniūrātī": "fur hostis fur2", "cōpiae": "miles miles2 miles", "hostēs": "hostis hostis2 hostis", "maiōrēs": "senex senex2",
    "custōdia": "miles miles2 miles", "custōdiae": "miles miles2 miles", "parēns": "pater mater", "exercitus": "miles miles2 miles" };
/* pronouns: who stands on the stage for them */
var PRO = { ego: ["ego", "ego ego2 ego3"], "mē": ["ego", "ego ego2 ego3"], "tū": ["tu", "tu tu2 tu3"], "tē": ["tu", "tu tu2 tu3"] };
/* things, places and ideas: the picture in js/acts/things.js. Flags: h carried in the hands, g stands on the ground, a an idea that floats; n neuter, e 5th declension */
var THING = {
      liber: "liber h", libellus: "liber h", carmen: "carmen h n", "dōnum": "donum h n", rosa: "rosa h", "pecūnia": "pecunia h", "corōna": "corona h", litterae:
        "epistula h", epistula: "epistula h", verbum: "verbum a n", "fābula": "fabula h", "nōmen": "nomen a n",
      "cōnsilium": "consilium a n", "perīculum": "periculum a n", bellum: "bellum a n", "pāx": "pax a", aqua: "aqua h", "remedium": "remedium h n", "vēritās":
        "veritas a", "virtūs": "virtus a", "fāma": "fama a", "glōria": "gloria a", "laus": "gloria a", labor: "labor a", "īra": "ira a", amor: "amor a",
      "metus": "metus a", timor: "metus a", "sapientia": "sapientia a", "lībertās": "libertas a", "vīta": "vita a", tempus: "tempus a n", "hōra": "tempus a",
        "diēs": "dies a e", nox: "nox a", "lūna": "nox a", "sōl": "dies a", "stēlla": "stella a", "sīdus": "stella a n", "caelum": "caelum a n", "spēs":
        "spes a e", "cūra": "cura a", "salūs": "salus a",
      "frūctus": "fructus h", "cēna": "cena g", "mēnsa": "cena g", "cibus": "fructus h", animal: "animal g n", equus: "equus g", canis: "animal g", "nāvis":
        "navis g", porta: "porta g", urbs: "urbs g", "cīvitās": "civitas g", "rēs pūblica": "civitas g e", "patria": "patria g", "Rōma": "roma g", Italia:
        "italia g", "arx": "arx g", "casa": "casa g", domus: "casa g",
      elephantus: "elephantus g", auxilium: "remedium h n", ager: "ager g", via: "via g", mare: "mare g n", "flūmen": "flumen g n", "mōns": "mons g", terra:
        "terra g", "īnsula": "insula g", "lītus": "litus g n",
        "forum": "forum g n", "silva": "silva g", "templum": "forum g n", "ferrum": "gladius h n", hasta: "hasta h", gladius: "gladius h", "cornū": "cornu h n",
        "signum": "signum h n", manus: "manus a", oculus: "oculus a", "vulnus": "vulnus a n",
      "tempestās": "tempestas a", "morbus": "morbus a", "scūtum": "virtus h n", "vīnum": "vinum h n", "versus": "carmen h", "philosophia": "sapientia a",
        "amīcitia": "amicitia a", "fortūna": "fortuna a", "mora": "mora a", "ōtium": "otium a n", "lēx": "lex g", "iūs": "lex g n", "nūbēs": "nubes a e",
          ventus:
        "nubes a", ignis: "ignis a", "saxum": "saxum h n", "dīvitiae": "divitiae g", "argūmentum": "consilium a n", "officium": "labor a n", "vīs": "vis a",
        "vīrēs": "vis a", "factum": "gloria a n", "Graecia": "graecia g", "Asia": "asia g", "scelus": "scelus a n", "līberī": "", "populus": "", annus:
          "annus a",
        "fidēs": "fides a e", "culpa": "culpa a", "cor": "amor a n", "caput": "", "fōns": "aqua h", "ēnsis": "gladius h", "pōculum": "vinum h n", "exemplum":
        "consilium a n", "beneficium": "donum h n", "memoria": "memoria a", "lūx": "dies a", "causa": "consilium a", "rēs": "res a e", "genus": "", "fōrma":
        "forma a", "vōx": "vox a", "rūmor": "vox a", "ōrātiō": "vox a", "sententia": "vox a", "vitium": "scelus a n", "odium": "ira a n", "honor": "gloria a",
          "victōria":
        "gloria a", "mors": "", "studium": "liber a n"
    };
/* the places one can stand in, come to or come from: [background, thing that stands there] */
var PLACE = { ager: ["ager", ""], urbs: ["vicus", "urbs"], via: ["via", ""], mare: ["mare", ""], casa: ["vicus", "casa"], "Rōma": ["forum", "roma"], forum:
    ["forum", ""], hortus: ["hortus", ""], "lūdus": ["ludus", ""], patria: ["ager", "patria"], "īnsula": ["portus", "insula"], "lītus": ["portus", ""], porta:
    ["vicus", "porta"], "nāvis": ["mare", "navis"],
    terra: ["ager", ""], "Italia": ["ager", "italia"], "Graecia": ["portus", "graecia"], "Asia": ["portus", "asia"], silva: ["ager", "silva"], "mōns":
      ["ager", "mons"], "flūmen": ["ager", "flumen"], arx: ["vicus", "arx"], templum: ["forum", ""], "cīvitās": ["forum", "civitas"], "senātus": ["forum", ""],
      aqua: ["mare", ""], domus: ["vicus", "casa"], "rēs pūblica": ["forum", "civitas"] };

/* adjectives: a size (big, small, huge, long, short, tall), or + and a sign (js/acts/things.js), then a face if there is one (happy, sad, bad, firm) */
var ADJ = {
        magnus: "big", parvus: "small", "ingēns": "huge", longus: "long", brevis: "short", altus: "tall", bonus: "+bonus happy", malus: "+malus bad", pulcher:
          "+pulcher", fortis: "+fortis firm", novus: "+novus", "clārus": "+clarus", "antīquus": "+antiquus", "avārus": "+avarus bad", "fēlīx": "+felix happy",
          "beātus": "+beatus happy", "sapiēns": "+sapiens", doctus: "+sapiens",
        "ācer": "+acer", dulcis: "+dulcis", "potēns": "+potens", "līber": "+liber happy", "trīstis": "+tristis sad", salvus: "+salvus happy", miser:
          "+tristis sad",
          "cārus": "+carus", "fidēlis": "+fidelis", "celer": "+celer", "laetus": "+beatus happy", "gravis": "+gravis", "certus": "+certus", "vērus": "+certus",
          "sānus": "+salvus happy", "immortālis": "+immortalis", "iūcundus": "+dulcis", "hūmānus": "+carus", "facilis": "+facilis", "difficilis": "+gravis",
        multus: "many", "paucī": "few", duo: "n2", "trēs": "n3", "ūnus": "n1", omnis: "all", "tōtus": "all", quattuor: "n4", "sōlus": "n1", hic: "near", ille:
          "far", iste: "far", is: "that", "īdem": "same", ipse: "self", "Rōmānus": "+romanus", "Latīnus": "+romanus", "Graecus": "+graecus", "quīdam": "some",
          alius: "other", alter: "other", "tantus": "big", "quantus": "big", "prīmus": "o1", secundus: "o2", tertius: "o3", "quisque": "all", medius: "+mid",
            aequus: "+aequus firm", asper: "+asper",
          incertus: "+incertus", superbus: "+superbus bad", "ūtilis": "+utilis", "ferōx": "+acer bad", "quī?": "+ask", "mīlle": "+mille", "dīves":
            "+avarus happy", pauper: "", similis: "+similis",
          dissimilis: "+dissimilis"
      };
/* an adjective that stands alone for people: "omnēs", "multī", "bonī" */
var SUB = { omnis: "civis femina agricola civis2", multus: "civis2 femina2 nauta agricola", "paucī": "civis femina2", bonus: "civis femina", malus:
    "fur fur2", "dīves": "consul consul2", pauper: "servus servus2", fortis: "miles vir2", "sapiēns": "senex scriptor", aliquis: "quis" };
/* the time and the manner of a deed: a small plate beside the verb */
var TIME = /^(tempus|hōra|annus|diēs|nox|prīmā lūce|lūx)$/, MANNER = /^(metus|timor|spīritus|studium|cūra|modus|animus)$/;
var OWNADJ = { meus: 1, tuus: 1, noster: 1, vester: 1, suus: 1 };

/* verbs: conjugation, present stem, perfect stem, participle stem, deed */
var VERB = {}; [
  "sum 0 - fu - be", "laudō 1 laud laudāv laudāt praise", "dō 1 d ded dat give", "committō 3 committ commīs commiss give", "probō 1 prob probāv probāt praise", "careō 2 car caru - lack", "veniō 4 ven vēn vent come", "videō 2 vid vīd vīs see", "amō 1 am amāv amāt love", "habeō 2 hab habu habit have", "audiō 4 aud audīv audīt hear", "scrībō 3 scrīb scrīps scrīpt write", "servō 1 serv servāv servāt save", "cōnservō 1 cōnserv cōnservāv cōnservāt save", "vocō 1 voc vocāv vocāt call", "iuvō 1 iuv iūv iūt help", "legō 3 leg lēg lēct read", "currō 3 curr cucurr curs run",
  "moneō 2 mon monu monit warn", "doceō 2 doc docu doct teach", "maneō 2 man māns māns stay", "(re)maneō 2 man māns māns stay", "remaneō 2 reman remāns remāns stay", "dīcō 3 dīc dīx dict say", "cōgitō 1 cōgit cōgitāv cōgitāt think", "discō 3 disc didic - learn", "capiō 5 cap cēp capt take", "stō 1 st stet stat stand", "teneō 2 ten tenu tent hold", "terreō 2 terr terru territ scare", "cēnō 1 cēn cēnāv cēnāt dine", "dūcō 3 dūc dūx duct lead", "mittō 3 mitt mīs miss send", "errō 1 err errāv errāt stray",
  "inveniō 4 inven invēn invent find", "fugiō 5 fug fūg fugit flee", "vīvō 3 vīv vīx vīct live", "timeō 2 tim timu - fear", "exspectō 1 exspect exspectāv exspectāt await", "nāvigō 1 nāvig nāvigāv nāvigāt sail", "valeō 2 val valu valit well", "labōrō 1 labōr labōrāv labōrāt work", "culpō 1 culp culpāv culpāt blame", "gaudeō 2 gaud - gāvīs rejoice", "dēlectō 1 dēlect dēlectāv dēlectāt delight", "recitō 1 recit recitāv recitāt recite", "prōnūntiō 1 prōnūnti prōnūntiāv prōnūntiāt recite", "sciō 4 sc scīv scīt know", "intellegō 3 intelleg intellēx intellēct know",
  "līberō 1 līber līberāv līberāt free", "discēdō 3 discēd discess discess leave", "nārrō 1 nārr nārrāv nārrāt tell", "quaerō 3 quaer quaesīv quaesīt seek", "regō 3 reg rēx rēct rule", "rīdeō 2 rīd rīs rīs laugh", "dēmōnstrō 1 dēmōnstr dēmōnstrāv dēmōnstrāt show", "ostendō 3 ostend ostend ostent show", "taceō 2 tac tacu tacit hush", "dēsīderō 1 dēsīder dēsīderāv dēsīderāt long", "cupiō 5 cup cupīv cupīt long", "dīligō 3 dīlig dīlēx dīlēct love", "dēfendō 3 dēfend dēfend dēfēns guard", "relinquō 3 relinqu relīqu relict leave2", "petō 3 pet petīv petīt seek", "cernō 3 cern crēv crēt see", "nūntiō 1 nūnti nūntiāv nūntiāt tell", "rogō 1 rog rogāv rogāt ask", "salveō 2 salv - - greet", "vincō 3 vinc vīc vict beat", "superō 1 super superāv superāt beat", "cadō 3 cad cecid cās fall", "accipiō 5 accip accēp accept take", "invītō 1 invīt invītāv invītāt call", "gerō 3 ger gess gest wage", "parō 1 par parāv parāt make", "faciō 5 fac fēc fact make", "creō 1 cre creāv creāt make", "appellō 1 appell appellāv appellāt name", "trahō 3 trah trāx tract drag", "surgō 3 surg surrēx surrēct rise", "iaceō 2 iac iacu - lie", "āmittō 3 āmitt āmīs āmiss lose", "ōdī 9 ōd ōd - hate", "neglegō 3 negleg neglēx neglēct spurn", "vītō 1 vīt vītāv vītāt dodge", "tollō 3 toll sustul sublāt lift", "dormiō 4 dorm dormīv dormīt lie", "spērō 1 spēr spērāv spērāt long", "agō 3 ag ēg āct wage", "moveō 2 mov mōv mōt move", "rapiō 5 rap rapu rapt take", "caneō 0 - - - recite",
  "ferō 3 fer tul lāt carry", "adferō 3 adfer attul allāt carry", "offerō 3 offer obtul oblāt give", "referō 3 refer rettul relāt carry", "praebeō 2 praeb praebu praebit give",
  "volō 3 vol volu - long", "mālō 3 māl mālu - long", "pugnō 1 pugn pugnāv pugnāt fight", "invideō 2 invid invīd invīs envy", "pateō 2 pat patu - open"
].forEach(function (s){
  var p = split(s);
  VERB[p[0]] = { c: +p[1], s: p[2], f: p[3], q: p[4], deed: p[5] };
});

/* small words: null a word that needs no picture; otherwise the sign on its plate */
var ADV = { saepe: "often", semper: "always", crās: "sun", heri: "back", "hodiē": "now", nunc: "now", tum: "", ibi: "there", iam: "", bene: "good", "ita": null,
      "tamen": null, "quoque": null, "etiam": null, "diū": "long", "mox": "sun", "ōlim": "back", "iterum": "often", "nūper": "back", "hīc": "here", nam: null,
        enim:
      null, autem: null, "sīc": null, "posteā": "", "deinde": "", "cito": "fast", "interim": "", "prōtinus": "fast", "male": "poor", "sed": null, "igitur":
        "then",
      "itaque": null, "statim": "fast", "dēnique": "", "quondam": "back", "umquam": null, "celeriter": "fast", "libenter": "good", "vērō":
      null, "certē": null, semel: "once", "usque": "until", "et": null };

/* ---- the form of a verb */
var P = [["ō ās at āmus ātis ant", "eō ēs et ēmus ētis ent", "ō is it imus itis unt", "iō īs it īmus ītis iunt", "iō is it imus itis iunt"],
    ["or āris ātur āmur āminī antur", "eor ēris ētur ēmur ēminī entur", "or eris itur imur iminī untur", "ior īris ītur īmur īminī iuntur",
      "ior eris itur imur iminī iuntur"]].map(function (x) { return x.map(split); });
var TH = ["ā", "ē", "ē", "iē", "iē"], B1 = split("bam bās bat bāmus bātis bant"), B2 = split("bar bāris bātur bāmur bāminī bantur"),
  F1 = split("bō bis bit bimus bitis bunt"), F2 = split("bor beris bitur bimur biminī buntur"), G1 = split("am ēs et ēmus ētis ent"),
  G2 = split("ar ēris ētur ēmur ēminī entur");
var PF = split("ī istī it imus istis ērunt"), PP = split("eram erās erat erāmus erātis erant"), FP = split("erō eris erit erimus eritis erint"),
  IM = [split("ā āte"), split("ē ēte"), split("e ite"), split("ī īte"), split("e ite")];
var SUM = { pr: split("sum es est sumus estis sunt"), im: split("eram erās erat erāmus erātis erant"), fu: split("erō eris erit erimus eritis erunt") };
/* the present of the irregular ones */
var ODD = { "ferō": split("fers fert ferimus fertis ferunt fer ferte"), "volō": split("vīs vult volumus vultis volunt"), "mālō":
    split("māvīs māvult mālumus māvultis mālunt"),
    "nōlō": split("- - nōlumus - nōlunt") };
["adferō", "offerō", "referō"].forEach(function (k) { ODD[k] = ODD["ferō"].map(function (x) { return k.slice(0, -4) + x; }); });
function form(lem, f, more) {
  var v = VERB[lem] || more, c, i, r, m, k;
  f = low(f).replace(/[.,!?;:]/g, "");
  if (!v) { return null; }
  if ((m = /^(\S+) (\S+)$/.exec(f))) {
    if (!v.q || m[1].indexOf(v.q) !== 0) { return null; }
    for (k in SUM) { i = SUM[k].indexOf(m[2]); if (i >= 0) { return { t: k === "pr" ? "pf" : k === "im" ? "pp" : "fp", p: i + 1, pass: true }; } }
    return null;
  }
  if (lem === "sum") { for (k in SUM) { i = SUM[k].indexOf(f); if (i >= 0) { return { t: k, p: i + 1 }; } } }
  if (ODD[lem] && (i = ODD[lem].indexOf(f)) >= 0) { return i > 4 ? { t: "pr", p: i > 5 ? 5 : 2, imp: true } : { t: "pr", p: i + 2 }; }
  if (/ferō$/.test(lem) && /^(\S*)fer(ris|tur)$/.test(f)) { return { t: "pr", p: /ris$/.test(f) ? 2 : 3, pass: true }; }
  if (f === "dūc" || f === "dīc" || f === "fac") { return { t: "pr", p: 2, imp: true }; }
  if (v.f && v.f !== "-" && f.indexOf(v.f) === 0) {
    r = f.slice(v.f.length);
    if ((i = PF.indexOf(r)) >= 0 && lem !== "dēfendō" && lem !== "ostendō") { return { t: lem === "ōdī" ? "pr" : "pf", p: i + 1 }; }
    if ((i = PP.indexOf(r)) >= 0) { return { t: "pp", p: i + 1 }; }
    if ((i = FP.indexOf(r)) >= 0) { return { t: "fp", p: i + 1 }; }
  }
  if (!v.c || v.c > 5 || f.indexOf(v.s) !== 0) { return null; }
  c = v.c - 1;
  r = f.slice(v.s.length);
  for (k = 0; k < 2; k++) { if ((i = P[k][c].indexOf(r)) >= 0) { return { t: "pr", p: i + 1, pass: k === 1 }; } }
  if (lem === "dō") { m = "a"; } else { m = TH[c]; }
  if (r.indexOf(m) === 0) {
    k = r.slice(m.length);
    if ((i = B1.indexOf(k)) >= 0) { return { t: "im", p: i + 1 }; }
    if ((i = B2.indexOf(k)) >= 0) { return { t: "im", p: i + 1, pass: true }; }
    if (c < 2 || lem === "dō") {
      if ((i = F1.indexOf(k)) >= 0) { return { t: "fu", p: i + 1 }; }
      if ((i = F2.indexOf(k)) >= 0) { return { t: "fu", p: i + 1, pass: true }; }
    }
  }
  if (lem === "dō" && r === "amus") { return { t: "pr", p: 4 }; }
  if (lem === "dō" && r === "atis") { return { t: "pr", p: 5 }; }
  if (c >= 2) {
    k = c > 2 ? (r.charAt(0) === "i" ? r.slice(1) : "?") : r;
    if ((i = G1.indexOf(k)) >= 0) { return { t: "fu", p: i + 1 }; }
    if ((i = G2.indexOf(k)) >= 0) { return { t: "fu", p: i + 1, pass: true }; }
  }
  if ((i = IM[c].indexOf(r)) >= 0) { return { t: "pr", p: i ? 5 : 2, imp: true }; }
  return null;
}
A.form = form;

/* verbs whose object stands in the ablative; towns and the like, which need no preposition */
var ABL = /^(ūtor|fruor|fungor|potior|vēscor)$/, TOWN = /^(Rōma|Athēnae|Syrācūsae|Carthāgō|domus|rūs)$/;
/* ---- reading the sentence */
var PREP = "ā ab abs in cum ad dē ē ex sine sub ultrā per post prō trāns prae ante inter propter contrā apud".split(" "),
  CASE = { nom: "nom", acc: "acc", gen: "gen", dat: "dat", abl: "abl", voc: "voc", pred: "nom", agent: "abl", means: "abl", where: "abl", time: "abl", whole:
    "gen", from: "abl", accomp: "abl", manner: "abl", sep: "abl", compar: "abl", number: "abl", app: "nom" };
A.why = "";
function no(why) { A.why = why; return null; }
function plural(q, w, c, vp) {
  var th = THING[q.lemma] || "", e = low(w).replace(/[.,!?;:]/g, ""), n = / n\b/.test(th), v = / e\b/.test(th);
  if (q.pl != null) { return q.pl; }
  if (/ 1\b/.test(th) || q.r === "loc" || TOWN.test(q.lemma)) { return false; }
  if (/^(litterae|dīvitiae|cōpiae|maiōrēs|hostēs|vīrēs|coniūrātī|līberī)$/.test(q.lemma)) { return q.lemma !== "litterae"; }
  if (e === "vīs" || e === "dea") { return false; }
  if (c === "gen") { return /um$/.test(e); }
  if (c === "dat" || c === "abl") { return /(īs|bus|vōbīs|nōbīs)$/.test(e); }
  if (n) { return /a$/.test(e); }
  if (v) { return c === "nom" ? vp > 3 : /(ēs|ās)$/.test(e); }
  if (c === "acc") { return /(ās|ōs|ēs|īs|ūs|a)$/.test(e) && !/^(mē|tē|sē)$/.test(e); }
  if ((low(q.lemma) === e && !/^(nautae)$/.test(e))) { return false; }
  return /(ae|ī|ēs|ūs|ia|a)$/.test(e) && !(/a$/.test(e) && e === low(q.lemma));
}
/* half: one clause of two (nest.js): { skip: the words of the other one, w: the words of the verb, lem, text, f: its form } */
A.read = function (words, joins, en, half) {
  var W = words, n = W.length, L = joins && joins.l, kids = {}, used = {}, i, vi = -1, V, m = { more: [] }, f, bad = "";
  A.why = "";
  if (!L || n > (half ? 14 : 9)) { return no("no joins or too long"); }
  if (half) {
    for (i in half.skip) { used[i] = 1; }
    L = L.filter(function (l) { return !used[l[0]] && !used[l[1]] && l[2] !== "cl"; });
  }
  if ((joins.box || []).length || L.some(function (l) { return l[2] === "cl" || l[2] === "abs"; })) { return no("clauses"); }
  function lem(j) { return W[j].lemma; }
  function prep(j) { return !W[j].r && PREP.indexOf(low(W[j].w)) >= 0; }
  var verbs = [];
  for (i = 0; i < n; i++) { if (W[i].r === "verb" && !used[i]) { verbs.push(i); } }
  if (half) {
    vi = half.w[0];
    V = { w: half.w, text: half.text, lem: half.lem };
    f = half.f;
    half.w.forEach(function (j) { used[j] = 1; });
  } else if (!verbs.length) { return no("no verb"); }
  else if (verbs.length === 1) { vi = verbs[0]; V = { w: [vi], text: W[vi].w, lem: lem(vi) }; f = W[vi].form || A.form(V.lem, V.text, null, W[vi].tag); }
  else if (verbs.length === 2) { /* a verb of two words */
    var a = verbs[0], b = verbs[1]; if (lem(a) === "sum") { a = verbs[1]; b = verbs[0]; }
    if (lem(b) !== "sum" || lem(a) === "sum") { return no("two verbs"); }
    f = A.form(lem(a), W[a].w + " " + W[b].w); vi = a; V = { w: verbs, text: W[verbs[0]].w + " " + W[verbs[1]].w, lem: lem(a) }; used[b] = 1;
  } else { return no("verbs"); }
  if (!VERB[V.lem] && !(half && half.main)) { return no("verb " + V.lem); }
  if (!f) { return no("form " + V.lem + " " + V.text); }
  if (!half && /subjunctive/.test(W[vi].tag || "")) {
    /* "eāmus": let us go */
    if (!/^\W*(<b>)?(let|may)\b/i.test(en || "")) { return no("subjunctive"); }
    f = { t: "fu", p: f.p, pass: f.pass };
    V.let = true;
  }
  V.t = f.t;
  V.p = f.p;
  V.pass = !!f.pass;
  V.imp = !!f.imp;
  if (W[vi].let) { V.let = true; }
  V.deed = W[vi].deed ? W[vi].deed : half && half.main ? "nest" : V.lem === "tollō" && /\b(away|remov)/i.test(en || "") ? "take" :
    V.lem === "referō" && /report/i.test(en || "") ? "tell" : VERB[V.lem].deed;
  if (V.deed === "nest" && !(half && half.main)) { return no("only a helper"); }
  m.verb = V;
  used[vi] = 1;
  L.forEach(function (l) { (kids[l[0]] = kids[l[0]] || []).push([l[1], l[2]]); });
  /* what only says when, or how: the sign for its plate */
  function apart(j) {
    var p = (kids[j] || []).map(function (k) { return low(W[k[0]].w); }), l = lem(j);
    if (l === "vōx" && W[j].r === "abl" && p.indexOf("ūnā") >= 0) { return "@vox"; }
    if (l === "speculum" && p.indexOf("in") >= 0) { return "@speculum"; }
    if (l === "aestās" && W[j].r === "abl") { return "@aestas"; }
    if (/^(ante|post)$/.test(p[0] || "") && W[j].r === "acc") {
      return /^(nox|vesper)$/.test(l) ? "moon" : TIME.test(l) || l === "cēna" ? "clock" : l === "iter" ? "clock" : /^(tū|ego|is|ille|hic)$/.test(l) ? "clock" : null;
    }
    return null;
  }
  /* words that only stand on a plate: a time, a manner */
  function aside(j) {
    var a = [j];
    used[j] = 1;
    (kids[j] || []).forEach(function (k) {
      if (used[k[0]]) { return; }
      if ((kids[k[0]] || []).length || k[1] === "of") { bad = "time with more"; }
      used[k[0]] = 1;
      a.push(k[0]);
    });
    return a.sort(function (x, y) { return x - y; });
  }
  function phrase(j, r) {
    var y, q = W[j], o = { i: j, lem: q.lemma, r: r, cs: CASE[r] || r, adj: [], all: [j], prep: "" };
    if (used[j]) { bad = "twice"; }
    used[j] = 1;
    /* "plūs aquae": more of it */
    y = kids[j] || [];
    if (q.lemma === "multus" && /^plūs$/.test(low(q.w)) && y.length === 1 && y[0][1] === "of") {
      y = phrase(y[0][0], "gen");
      y.r = r;
      y.cs = o.cs;
      /* (what there is more of keeps the color of its genitive) */
      y.whole = y.all;
      y.all = y.all.concat(j).sort(function (a, b) { return a - b; });
      y.adj.unshift([j, "multus", 1]);
      return y;
    }
    y.forEach(function (k) {
      var x = k[0], y;
      if (used[x]) { return; }
      /* "mātrī cāra est": for whom he is so */
      if (W[x].r === "dat" && !/^for whom/.test(W[x].tag || "") && V.lem === "sum" && !o.than && r === "nom") { o.than = phrase(x, "dat"); o.like = ADJ[q.lemma] !== undefined ? q.lemma : ""; if (q.lemma === "amīcus") { o.lem = o.like = "fidēlis"; o.isAdj = true; } return; }
      if (prep(x)) { o.prep = low(W[x].w); used[x] = 1; o.all.push(x); return; }
      if (k[1] === "of") { y = phrase(x, "gen"); if (o.own) { bad = "two owners"; } o.own = y; return; }
      if (OWNADJ[lem(x)]) { o.poss = [x, lem(x)]; used[x] = 1; o.all.push(x); return; }
      if (lem(x) === "quam") { used[x] = 1; o.all.push(x); return; }
      if (ADJ[lem(x)] === undefined) { bad = "adj " + lem(x); return; }
      (kids[x] || []).forEach(function (z) {
        z = z[0];
        if (lem(z) === "quam") {
          if (degree(W[x]) !== 2) { bad = "adj with more"; }
          used[z] = 1;
          o.all.push(z);
          return;
        }
        if (o.than || r !== "nom" || V.lem !== "sum" || !W[z].r) { bad = "adj with more"; return; }
        /* "clārior quam ille", "patre maior", "patrī similis", "mihi cārus" */
        if (!(degree(W[x]) === 1 ? /^(nom|compar|abl)$/ : /^(similis|dissimilis)$/.test(lem(x)) ? /^(dat|gen)$/ : lem(x) === "cārus" || W[z].r === "dat" && !/^for whom/.test(W[z].tag || "") ? /^dat$/ :
              /^$/).test(W[z].r)) {
          bad = "adj with more";
          return;
        }
        o.than = phrase(z, W[z].r);
        o.like = lem(x);
      });
      o.adj.push([x, lem(x), degree(W[x])]);
      used[x] = 1;
      o.all.push(x);
    });
    /* "cum multīs amīcīs" in one piece */
    if (/ (multīs|multōs|multās) /.test(low(q.w))) { o.adj.push([j, "multus", 0]); }
    if (q.lemma === "Rōmānus" && o.adj.length === 0 && r === "pred") { o.isAdj = true; }
    o.all.sort(function (x, y) { return x - y; });
    return o;
  }
  (kids[vi] || []).forEach(function (k) {
    var j = k[0], r = W[j].r, o, key;
    if (used[j] || W[j].mute || W[j].sign != null) { return; }
    if (!r) { if (ADV[lem(j)] !== undefined || lem(j) === "nōn") { return; } r = /^(mē|tē|nihil|quid|sē)$/.test(low(W[j].w)) ? "acc" : ""; }
    if (!r) { bad = "word " + lem(j); return; }
    if (W[j].aside == null) { W[j].aside = apart(j); }
    /* "ante noctem", "post iter": a time on a plate; "ūnā vōce"; "in speculō" belongs to the mirror that is there already */
    if (W[j].aside != null) { m.more.push([aside(j), W[j].aside]); return; }
    if (r === "time" || (/^(studium|cūra)$/.test(lem(j)) && (kids[j] || []).some(function (k) { return low(W[k[0]].w) === "cum"; })) ||
              (/^(manner|abl|means)$/.test(r) && !(kids[j] || []).some(function (k) { return prep(k[0]); }) &&
                  (TIME.test(lem(j)) || (MANNER.test(lem(j)) && !/^(free|lack|weigh)$/.test(V.deed)))) && !(ABL.test(V.lem) && /^(abl|means)$/.test(r))) {
      o = aside(j);
      m.more.push([o, TIME.test(lem(j)) ? /^(diēs|prīmā lūce|lūx)$/.test(lem(j)) ? "sun" : lem(j) === "nox" ? "moon" : "clock" : lem(j) === "modus" ||
        lem(j) === "animus" ||
        lem(j) === "studium" ? "" : lem(j) === "cūra" ? "care" : "@" +
        split(THING[lem(j)] || "vis a")[0]]);
      return;
    }
    /* "mēcum" */
    if (!(kids[j] || []).length && /^(mē|tē|sē|nōbīs|vōbīs)cum$/.test(low(W[j].w).replace(/[.,!?;:]/g, ""))) {
      key = low(W[j].w).charAt(0);
      if (key === "s" || (key === "m" && V.p === 1) || (key === "n" && V.p === 4) || (key === "t" && V.p === 2) || (key === "v" && V.p === 5)) {
        used[j] = 1;
        m.more.push([[j], ""]);
        return;
      }
      o = phrase(j, r);
      o.prep = "cum";
    } else { o = phrase(j, r); }
    key = W[j].job ? W[j].job : r === "nom" ? "S" : r === "loc" ? "at" : !o.prep && VERB[V.lem] && VERB[V.lem].go && TOWN.test(o.lem) ?
      (r === "acc" ? "to" : r === "abl" ? "from" : "at") : /^(abl|means)$/.test(r) && !o.prep && ABL.test(V.lem) ? "O" : r === "acc" && !o.prep ? "O" : r === "dat" ? "D" : r === "pred" ? "P" : r === "agent" || (/^(ā|ab)$/.test(o.prep) && V.pass) ?
      "A" : o.prep === "cum" || r === "accomp" ? "C" : r === "means" ? "T" : o.prep === "in" ? (o.cs === "acc" ? "to" : "at") : o.prep === "ad" ? "to" :
      o.prep === "dē" && /\babout\b/i.test(en || "") ? "about" : /^(ā|ab|ē|ex|dē)$/.test(o.prep) || r === "from" ? "from" : r === "voc" ? "voc" :
      r === "where" || o.prep === "ante" && PLACE[o.lem] ? "at" : o.prep === "sine" || (/^(sep|abl)$/.test(r) && V.deed === "lack") ? "N" :
      r === "abl" && !o.prep && /^(vīs|verbum|carmen|litterae|manus|gladius|hasta|dōnum)$/.test(o.lem) ? "T" : "";
    if (!key) { bad = bad || "job " + r + " " + o.prep; return; }
    if (key === "S" && m.S && (/^(sum|fīō)$/.test(V.lem) || V.lem === "videor" && V.deed === "be")) {
      key = "P";
      /* "tam fīrma est arbor": the noun is the one spoken of */
      if (ADJ[m.S.lem] !== undefined && !WHO[m.S.lem] && ADJ[o.lem] === undefined) { m.P = m.S; m.P.isAdj = true; m.S = o; return; }
    }
    if (m[key]) {
      /* "poēta et nauta": two and two make one group */
      if (m.two || !/^[SO]$/.test(key) || !W.some(function (w, i) { return /^(et|et\/|et\.\.\. et|-que)$/.test(w.lemma) && !used[i]; }) && !/que$/.test(W[j].w)) {
        bad = "two " + key;
        return;
      }
      m.two = [key, o];
      return;
    }
    m[key] = o;
  });
  for (i = 0; i < n; i++) {
    if (used[i]) { continue; }
    if (W[i].mute) { used[i] = 1; continue; }
    if (W[i].sign != null && !W[i].r) { m.more.push([[i], W[i].sign]); used[i] = 1; continue; }
    if (lem(i) === "nōn" || lem(i) === "numquam") {
      m.no = i;
      used[i] = 1;
    } else if (lem(i) === "quam" && i + 1 < n && !used[i + 1] && !W[i + 1].r && (ADV[lem(i + 1)] || ADJ[lem(i + 1)]) !== undefined && degree(W[i + 1]) === 2) {
      /* "quam optimē" */
      m.more.push([[i, i + 1], ADV[lem(i + 1)] === undefined ? "=" + lem(i + 1) + ":2" : ADV[lem(i + 1)]]);
      used[i] = used[i + 1] = 1;
    } else if (!W[i].r && ADV[lem(i)] !== undefined) {
      if (ADV[lem(i)] !== null) {
        m.more.push([[i], ADV[lem(i)] + (ADV[lem(i)] && /ius$/.test(low(W[i].w)) ? "^" : "")]);
      } else {
        (m.mute = m.mute || []).push(i);
      }
      used[i] = 1;
    } else if (!W[i].r && ADJ[lem(i)] !== undefined && /(ter|ē|e|ius|us|um)$/.test(low(W[i].w))) {
      /* "fortiter", "celerrimē": the sign of the quality on a plate beside the verb */
      m.more.push([[i], "=" + lem(i) + ":" + degree(W[i])]);
      used[i] = 1;
    } else if (/^(et|et\.\.\. et|ō)$/i.test(lem(i)) && !W[i].r) {
      (m.mute = m.mute || []).push(i);
      used[i] = 1;
    } else if (lem(i) === "quam" && /^\W*(<b>)?how\b/i.test(en || "")) {
      m.more.push([[i], "wow"]);
      used[i] = 1;
    } else if (lem(i) === "quam" && W[i + 1] && degree(W[i + 1]) === 2) {
      ["S", "O", "D", "P"].forEach(function (k) {
        if (m[k] && m[k].all.indexOf(i + 1) >= 0) { m[k].all.push(i); m[k].all.sort(function (x, y) { return x - y; }); used[i] = 1; }
      });
      if (!used[i]) { bad = "quam"; }
    } else if (W[i].r === "voc" && ADJ[lem(i)] === undefined && !OWNADJ[lem(i)] && !L.some(function (l) { return l[1] === i; }) && (V.p === 2 || V.p === 5) && !m.S && !V.pass) {
      /* whoever is called is the one who does it */
      m.S = phrase(i, "voc");
      for (f = 0; f < n; f++) { if (W[f].r === "voc" && !used[f] && OWNADJ[lem(f)]) { used[f] = 1; m.S.all.push(f); m.S.all.sort(function (x, y) { return x - y; }); } }
      for (f = 0; f < n; f++) { if (/^ō$/i.test(lem(f))) { m.S.all.unshift(f); } }
    } else if (W[i].r === "voc" && (L.some(function (l) { return l[1] === i; }) || OWNADJ[lem(i)])) {
      continue;
    } else if (lem(i) === "grātiās agere") {
      return no("gratias");
    } else {
      bad = bad || "left " + lem(i);
    }
  }
  W.forEach(function (w, i) { if (!bad && w.r === "voc" && !used[i]) { bad = "left " + w.lemma; } });
  if (bad) { return no(bad); }
  /* the quality that somebody or something is said to have: "Via longa est" */
  if (/^(sum|fīō)$/.test(V.lem) && !m.P && m.S && !m.at) {
    var qs = m.S.adj.filter(function (d) { return !/^(hic|ille|iste|ipse|is|īdem|multus|omnis)$/.test(d[1]); }), qd = qs[qs.length - 1];
    if (qd && !/\bthere (is|are|was|were|will)/i.test(en || "")) {
      m.S.adj = m.S.adj.filter(function (d) { return d !== qd; });
      m.S.all = m.S.all.filter(function (x) { return x !== qd[0]; });
      m.P = { i: qd[0], lem: qd[1], r: "pred", cs: "nom", adj: [], all: [qd[0]], prep: "", isAdj: true };
      m.S.all = m.S.all.filter(function (x) { if (lem(x) === "quam") { m.P.all.unshift(x); return false; } return true; });
    }
  }
  if (m.at && m.at.prep === "sub" && !(m.at.lem === "mōns" && V.lem === "sum") && !(m.at.i >= 0 && W[m.at.i].job)) { return no("under"); }
  if (m.about) { if (m.O || !/^(think|say|tell|write|read|warn|complain)$/.test(V.deed)) { return no("about"); } }
  /* "ubi liber sit", "cum amīcī hīc sint", "cum nox est": it is there; nobody "is a book" */
  function there() {
    return V.lem === "sum" && V.p % 3 === 0 && (W[vi].deed === "exist" || ADJ[m.S.lem] === undefined && W.some(function (w, i) { return lem(i) === "ubi" || /^(hīc|ibi)$/.test(lem(i)) && !(half && half.skip && half.skip[i]); }));
  }
  /* "Sī fortēs erant": only the ending says who it was */
  if (/^(sum|fīō)$/.test(V.lem) && m.S && !m.P && !m.at && !m.two && !(half && half.main) && !there() && (half || V.p === 1 || V.p === 2 || V.p === 4 || V.p === 5) && !/\bthere (is|are|was|were|will|has|had)/i.test(en || "") &&
      !(V.lem === "fīō" && V.p % 3 === 0 && ADJ[m.S.lem] === undefined) && !PRO[m.S.lem] && !/^(is|hic|ille|iste|ipse|īdem|quī|quis|nēmō|nihil)$/.test(m.S.lem)) {
    m.P = m.S;
    m.S = null;
    m.P.r = "pred";
    if (ADJ[m.P.lem] !== undefined && !(WHO[m.P.lem] && !/^\+/.test(ADJ[m.P.lem]))) { m.P.isAdj = true; }
  }
  if (V.lem === "sum" && !m.P && !m.at && W.some(function (w, i) { return /^i?ubi$|^ibi$/.test(lem(i)) || half && lem(i) === "hīc" && !(half.skip && half.skip[i]); })) { m.at = { i: -1, lem: W.some(function (w, i) { return lem(i) === "ibi" || half && lem(i) === "hīc"; }) ? "ibi" : "ubi", r: "where", cs: "abl", adj: [], all: [], prep: "" }; }
  if (V.lem === "sum" && m.D && (m.P || {}).isAdj !== false && W[m.D.i].r === "dat") {
    /* "liber mihi ūtilis est": for whom he is so; "mihi sapiēns est", in my eyes, is another picture (pair.js) */
    if (/^for whom/.test(W[m.D.i].tag || "")) { return no("for whom"); }
    if (m.P && ADJ[m.P.lem] !== undefined && !m.K) { m.K = m.D; m.like = m.P.lem; m.D = null; m.P.isAdj = true; }
  }
  if (m.S && m.S.than) { if (!m.P || !m.P.isAdj) { return no("than"); } m.K = m.S.than; m.like = m.S.like || m.P.lem; }
  if (m.P && m.P.than) { m.K = m.P.than; m.like = m.P.like || m.P.lem; }
  /* what each phrase is on the stage */
  ["S", "O", "D", "P", "A", "C", "T", "at", "to", "from", "about", "N", "K"].forEach(function (k) { if (m[k] && m[k].i >= 0) { cast(m[k], k); } });
  if (m.two && !bad) {
    cast(m.two[1], m.two[0] + "2");
    f = m[m.two[0]];
    a = m.two[1];
    if (bad || f.kind !== "folk" || a.kind !== "folk" || f.own || a.own || f.poss || a.poss || f.adj.length || a.adj.length || f.crowd || a.crowd) {
      return no(bad || "two of them");
    }
    if (m.two[0] === "S") { f.num = plural(W[f.i], W[f.i].w, "nom", 0) ? 2 : 1; a.num = plural(W[a.i], W[a.i].w, "nom", 0) ? 2 : 1; }
    f.who = [0, 1].slice(0, f.num).map(function (i) { return f.who[i % f.who.length]; }).concat([0, 1].slice(0, a.num).map(function (i) {
      return a.who[i % a.who.length];
    }));
    f.num = f.who.length;
    f.pl = true;
    f.all = f.all.concat(a.all, m.mute || []).sort(function (x, y) { return x - y; });
  }
  function cast(o, k) {
    var q = W[o.i], l = o.lem, c = o.cs, num = null, w = low(q.w).replace(/[.,!?;:]/g, ""), fem = /(a|ae|am|ā|ās|ārum)$/.test(w) && !/(ia)$/.test(w);
    if (q.fig) {
      /* whoever stands for it is known already (the "he" of the other clause) */
      for (f in q.fig) { o[f] = q.fig[f]; }
      if (o.pl == null) { o.pl = o.num > 1; }
      num = o.num;
      o.num = 0;
    } else if (k === "P" && (o.isAdj || (ADJ[l] !== undefined && !(WHO[l] && !/^\+/.test(ADJ[l]))))) {
      o.kind = "adj";
      o.deg = degree(q);
      if (OWNADJ[l]) { bad = "pred own"; }
      return;
    }
    if (k === "P" && OWNADJ[l]) { bad = "pred own"; return; }
    if (q.fig) { c = o.cs; } else if (k === "K" && /^(ille|hic|iste|is)$/.test(l) && m.S.kind) {
      /* "quam illī": others of the same kind */
      ["kind", "art", "flag", "pl", "fem"].forEach(function (z) { o[z] = m.S[z]; });
      o.who = (m.S.who || []).slice(1).concat((m.S.who || []).slice(0, 1));
      o.adj.unshift([o.i, l, 0]);
    } else if (PRO[l]) {
      o.kind = "folk";
      o.pl = /^(nōs|vōs|nōbīs|vōbīs|nostr|vestr)/.test(w);
      o.who = split(PRO[l][o.pl ? 1 : 0]);
    } else if (l === "suī") {
      o.kind = "self";
    } else if (/^(is|ille|hic|iste|ipse|īdem)$/.test(l)) {
      if (/^(id|hoc|illud|istud|idem)$/.test(w) || (/^(ea|haec|illa|ista)$/.test(w) && c !== "nom" ) || (/^eadem$/.test(w) && (c === "acc" || V.p === 6)) ||
            (/^(ea|haec|illa)$/.test(w) && c === "nom" && V.p === 6)) {
        o.kind = "thing";
        o.art = "res";
        o.flag = "a";
        o.pl = /^(ea|haec|illa|ista|eadem)$/.test(w);
      } else {
        o.pl = /(ōs|ās|ī|ae|īs|rum)$/.test(w) && !/^(huic|eī|illī|istī)$/.test(w) || (/^(eī|illī)$/.test(w) && c === "nom");
        fem = /^(ea|eam|eae|eās|eā|eārum|haec|hanc|hae|hās|hāc|hārum|illa|illam|illae|illās|illā|illārum)$/.test(w);
        if (/^(eius|eī|huius|huic|illīus|illī|istīus|istī)$/.test(w) && /\bher\b/.test(low(en)) && !/\b(his|him)\b/.test(low(en))) { fem = true; }
        o.kind = "folk";
        o.who = fem ? ["illa", "illa2"] : ["ille", "ille2"];
        if (o.pl) { o.who = o.who.concat(o.who[0]); }
        if (/\bit\b/.test(low(en)) && !/\b(him|her|he|she)\b/.test(low(en))) { bad = "it"; }
      }
      if (l !== "is") { o.adj.unshift([o.i, l, 0]); }
    } else if (/^(quis|quid)$/.test(l)) {
      o.kind = /^(quid)$/.test(w) ? "thing" : "folk";
      o.art = "quid";
      o.flag = "a";
      o.who = ["quis"];
      m.ask = true;
    } else if (l === "aliquis" && /^aliquid$/.test(w)) {
      o.kind = "thing";
      o.art = "quid";
      o.flag = "a";
    } else if (l === "pars" && o.own && !PRO[o.own.lem] && (cast(o.own, "own"), o.own.kind === "folk") && (o.own.num > 1 || /^(populus|turba|multitūdō)$/.test(o.own.lem))) {
      /* "pars cīvium", "pars populī": two of them stand in front of the others */
      o.own.cs = CASE[W[o.own.i].r] || o.own.cs;
      f = o.own;
      o.kind = "folk";
      o.fem = f.fem;
      o.part = true;
      o.pl = false;
      num = 2;
      o.who = f.who.slice();
      while (f.who.length < 5) { f.who = f.who.concat(f.who); }
      f.who = f.who.slice(num).concat(f.who.slice(0, num));
      f.num = 3;
    } else if (/^(ūnus|duo|trēs)$/.test(l) && o.own && !PRO[o.own.lem]) {
      /* "trēs ex puerīs": the others stand behind them */
      cast(o.own, "own");
      o.own.cs = CASE[W[o.own.i].r] || o.own.cs;
      if (o.own.num < 2 || o.own.own || o.own.poss) { bad = "part of what"; return; }
      f = o.own;
      ["kind", "art", "flag", "fem"].forEach(function (z) { o[z] = f[z]; });
      o.part = true;
      o.pl = l !== "ūnus";
      o.adj.unshift([o.i, l, 0]);
      num = +ADJ[l].charAt(1);
      if (/^(is|ille|hic)$/.test(f.lem) && /^(duae|ūna)$/.test(w)) { f.who = ["illa", "illa2"]; }
      if (f.who) { o.who = f.who.slice(); while (f.who.length < 4) { f.who = f.who.concat(f.who); } f.who = f.who.slice(num).concat(f.who.slice(0, num)); }
      f.num = 3;
    } else if (SUB[l] && !(k === "P")) {
      if (/^(omnia|multa|pauca|plūrima)$/.test(w)) {
        o.kind = "thing";
        o.art = "res";
        o.flag = "a";
      } else if (/^(multum|omne|bonum|malum|bona|mala)$/.test(w)) {
        bad = "noun " + l;
        return;
      } else {
        o.kind = "folk";
        o.who = split(SUB[l]);
      }
      o.pl = l !== "aliquis" && !/^(sapiēns|bonus|malus|fortis|dīves|dīvitem|dīvitī|pauper|pauperem|pauperī)$/.test(w);
      if (l !== "aliquis") { o.adj.unshift([o.i, l, degree(q)]); }
    } else if (l === "nēmō") {
      o.kind = "folk";
      o.who = ["nemo"];
      o.none = true;
    } else if (l === "nihil") {
      o.kind = "thing";
      o.art = "nihil";
      o.flag = "a";
      o.none = true;
    } else if (CROWD[l]) {
      o.kind = "folk";
      o.pl = true;
      o.who = split(CROWD[l]);
      o.crowd = true;
      if (l === "turba" && o.own && WHO[o.own.lem]) {
        /* "turba cīvium": the crowd is made of them */
        o.of = o.own;
        o.own = null;
        cast(o.of, "of");
        o.who = o.of.who;
      }
    } else if (WHO[l]) {
      var z = WHO[l].split("|");
      o.kind = "folk";
      o.fem = !!z[1] && fem;
      o.who = split(o.fem ? z[1] : z[0]);
      o.pl = plural(q, q.w, c, V.p);
    } else if (THING[l] || PLACE[l]) {
      var t = split(THING[l] || "x g");
      o.kind = "thing";
      o.art = t[0];
      o.flag = t[1];
      o.pl = plural(q, q.w, c, V.p);
      if (THING[l] === "" || t[0] === "x") { if (!(k === "at" || k === "to" || k === "from")) { bad = "no picture for " + l; } }
    } else if (l === "multus" && !o.adj.length) {
      bad = "many alone";
    } else {
      bad = "noun " + l;
      return;
    }
    /* the verb says how many its subject is */
    if ((c === "nom" || c === "voc") && k === "S" && !o.crowd && o.kind === "folk" && !o.none && q.pl == null) { o.pl = V.p > 3; }
    if (o.own && !o.part) { if (PRO[o.own.lem] || o.own.lem === "suī") { bad = "love of me"; return; } cast(o.own, "own"); }
    if (o.own && o.own.poss && o.own.poss[1] === "suus") { bad = "whose friend's friend"; return; }
    if (o.poss) { o.owner = o.poss[1]; }
    /* how many */
    num = num || (o.pl ? 2 : 1);
    if (q.fig) { o.num = num; return; }
    o.adj.forEach(function (d) {
      var s = ADJ[d[1]];
      if (/^n\d$/.test(s)) {
        num = +s.charAt(1);
      } else if (s === "+n5") {
        num = 5;
      } else if (s === "+mille" || /^\+n(6|7|8|17|\d\d\d+)$/.test(s) || (s === "many" && o.pl)) {
        num = 4;
      } else if (s === "few") {
        num = 2;
      } else if (s === "all" && o.pl) {
        num = 3;
      } else if (d[1] === "omnis" && !o.crowd) {
        bad = "every";
      }
    });
    if (o.crowd) { num = Math.max(3, num); }
    o.num = num;
    if (o.art === "equus" && o.adj.some(function (d) { return d[1] === "candidus"; })) {
      o.art = "equus2";
      o.adj = o.adj.filter(function (d) { return d[1] !== "candidus"; });
    }
  }
  if (bad) { return no(bad); }
  if ((m.at && !PLACE[m.at.lem]) || (m.to && !PLACE[m.to.lem] && m.to.kind !== "folk") || (m.from && !PLACE[m.from.lem] && m.from.kind !== "folk")) {
    return no("place " + ((m.at && m.at.lem) || "") + " " + ((m.to && m.to.lem) || "") + " " + ((m.from && m.from.lem) || ""));
  }
  if (m.voc) { return no("call"); }
  if (m.N && (V.pass || m.C || m.K || (m.no != null && V.lem !== "sum"))) { return no("without and more"); }
  /* what lives in the water are fishes */
  ["S", "O", "P", "D"].forEach(function (z) {
    var o = m[z], f = o && ((o.own && o.own.lem) || (z !== "D" && m.at && !/^(ultrā|trāns)$/.test(m.at.prep || "") && m.at.lem));
    if (o && o.art === "animal" && /^(mare|aqua|flūmen)$/.test(f || "")) { o.art = "piscis"; o.flag = "a"; }
  });
  /* the sky without its clouds, the earth beside the sun */
  if (m.N && m.N.art === "nubes" && m.S && m.S.art === "caelum") { m.S.art = "dies"; }
  if (m.K && m.K.lem === "terra" && m.S.flag === "a") { m.K.art = "orbis"; m.K.flag = "a"; }
  /* a word whose picture would say something else: a band of people is no hand, the love of praise is not the praise's own */
  if (/\bband\b/.test(low(en)) || (m.about || m.O || m.S || {}).art === "amor" && (m.about || m.O || m.S).own) { return no("another meaning"); }
  return m;
};
function degree(q) {
  var w = low(q.w);
  return /(issim(?!il)|errim|illim|maxim|minim|optim|pessim|plūrim|summ|prīm)/.test(w) && !/^prīmus$/.test(q.lemma) ? 2 :
    /(ior|ius|iōr|maior|minor|minōr|minus|peior|plūs|plūr)/.test(w) && !/^(ior|medius|alius|cuius)/.test(w) && low(q.lemma) !== w && !/ius$/.test(q.lemma) &&
    !/^(quīdam|īdem|is|hic|ille|iste|ipse)$/.test(q.lemma) ? 1 : 0;
}
A.Lex = { SUB: SUB, WHO: WHO, CROWD: CROWD, THING: THING, PLACE: PLACE, ADJ: ADJ, VERB: VERB, ADV: ADV };
if (typeof module !== "undefined" && module.exports) { module.exports = A; }
})(typeof window === "undefined" ? {} : window);
