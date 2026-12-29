/* Case Detective: more words for the stage (see words.js): the verbs, nouns and adjectives of chapters 33 to 40.
   A verb: conjugation (d: deponent, s: half deponent, 6: like "eo"), present stem, perfect stem, participle stem, deed. */
(function (root) {
"use strict";
var A = root.Acts; if (!A || !A.Lex) { return; }
var Q = A.Lex, V = Q.VERB, k;
[
  "hortor 1d hort - hortāt cheer", "sequor 3d sequ - secūt follow", "loquor 3d loqu - locūt say", "for 1d f - fāt say", "patior 5d pat - pass bear",
  "mōlior 4d mōl - mōlīt build", "ēgredior 5d ēgred - ēgress goout", "proficīscor 3d proficīsc - profect leave", "nāscor 3d nāsc - nāt born",
  "morior 5d mor - mortu wilt", "arbitror 1d arbitr - arbitrāt think", "opīnor 1d opīn - opīnāt think", "mīror 1d mīr - mīrāt marvel",
  "vereor 2d ver - verit fear", "queror 3d quer - quest complain", "fateor 2d fat - fass say", "experior 4d exper - expert try", "cōnor 1d cōn - cōnāt try",
  "ūtor 3d ūt - ūs use", "fruor 3d fru - frūct enjoy", "fungor 3d fung - fūnct carry", "potior 4d pot - potīt take", "vēscor 3d vēsc - - eat",
  "rūsticor 1d rūstic - rūsticāt live", "peregrīnor 1d peregrīn - peregrīnāt come", "eō 6 - - - come", "exeō 6 - - - goout", "redeō 6 - - - return",
  "abeō 6 - - - leave", "ineō 6 - - - goin", "adeō 6 - - - come", "pereō 6 - - - sink", "obeō 6 - - - face", "trānseō 6 - - - cross",
  "fīō 3s - - fact become", "possum 0 - potu - nest", "volō 3 vol volu - long", "nōlō 3 - nōlu - nest", "mālō 3 - mālu - long", "audeō 2s aud - aus nest",
  "gaudeō 2s gaud - gāvīs rejoice", "soleō 2s sol - solit nest", "imperō 1 imper imperāv imperāt order", "crēdō 3 crēd crēdid crēdit trust",
  "ignōscō 3 ignōsc ignōv ignōt forgive", "parcō 3 parc peperc pars spare", "pāreō 2 pār pāru - obey", "serviō 4 serv servīv servīt serve",
  "studeō 2 stud studu - long", "persuādeō 2 persuād persuās persuās persuade", "placeō 2 plac placu placit delight", "noceō 2 noc nocu nocit harm",
  "nūbō 3 nūb nūps nūpt marry", "praestō 1 praest praestit praestit excel", "antepōnō 3 antepōn anteposu anteposit prefer",
  "subrīdeō 2 subrīd subrīs subrīs smileat", "prōmittō 3 prōmitt prōmīs prōmiss promise", "foveō 2 fov fōv fōt hug", "sapiō 5 sap sapīv - wise",
  "iubeō 2 iub iuss iuss order", "metuō 3 metu metu - fear", "sedeō 2 sed sēd sess sit", "vēndō 3 vēnd vēndid vēndit sell", "ōrō 1 ōr ōrāv ōrāt say",
  "cūrō 1 cūr cūrāv cūrāt heal", "respondeō 2 respond respond respōns say", "accēdō 3 accēd access access come", "cōgō 3 cōg coēg coāct order",
  "dēcernō 3 dēcern dēcrēv dēcrēt decide", "requiēscō 3 requiēsc requiēv requiēt rest", "impediō 4 imped impedīv impedīt hinder",
  "recognōscō 3 recognōsc recognōv recognit recognize", "reperiō 4 reper repper repert find", "bibō 3 bib bib - drink", "trādō 3 trād trādid trādit give",
  "crēscō 3 crēsc crēv crēt grow", "spectō 1 spect spectāv spectāt see", "dēbeō 2 dēb dēbu dēbit nest", "contundō 3 contund contud contūs crush",
  "exigō 3 exig exēg exāct expel", "negō 1 neg negāv negāt spurn", "tangō 3 tang tetig tāct touch", "ambulō 1 ambul ambulāv ambulāt stroll",
  "explicō 1 explic explicāv explicāt teach", "recūsō 1 recūs recūsāv recūsāt spurn", "contemnō 3 contemn contemps contempt spurn",
  "carpō 3 carp carps carpt pick", "recreō 1 recre recreāv recreāt delight", "serēnō 1 serēn serēnāv serēnāt shine",
  "oblectō 1 oblect oblectāv oblectāt delight", "requīrō 3 requīr requīsīv requīsīt long", "incipiō 5 incip incēp incept nest",
  "ērudiō 4 ērud ērudīv ērudīt teach", "suspendō 3 suspend suspend suspēns hang", "egeō 2 eg egu - lack", "sentiō 4 sent sēns sēns feel",
  "pernoctō 1 pernoct pernoctāv - stopover", "ōrnō 1 ōrn ōrnāv ōrnāt deck", "oppugnō 1 oppugn oppugnāv oppugnāt attack", "lībō 1 līb lībāv lībāt pour",
  "fatīgō 1 fatīg fatīgāv fatīgāt tire", "nesciō 4 nesc nescīv nescīt know", "scrībō 3 scrīb scrīps scrīpt write", "mūtō 1 mūt mūtāv mūtāt make",
  "revertor 3d revert - revers return"
].forEach(function (s) {
  var p = s.split(" "), o = V[p[0]] || (V[p[0]] = {});
  o.c = parseInt(p[1], 10);
  o.dep = /d$/.test(p[1]);
  o.semi = /s$/.test(p[1]);
  o.s = p[2] === "-" ? "" : p[2];
  o.f = p[3];
  o.q = p[4];
  o.deed = p[5];
  if (o.c === 6) { o.q = p[0].slice(0, -2) + "it"; }
});
/* verbs of going: a town stands beside them without a preposition */
("eō exeō redeō abeō ineō adeō accēdō veniō currō nāvigō discēdō ēgredior proficīscor mittō dūcō revertor fugiō perveniō").split(" ").forEach(function (v) { if (V[v]) { V[v].go = 1; } });
/* verbs with a dative for the one it is done to: he takes the place of the object */
("imperō crēdō ignōscō parcō pāreō serviō persuādeō placeō noceō nūbō praestō subrīdeō studeō").split(" ").forEach(function (v) { V[v].dat = 1; });
function add(T, o) { for (k in o) { T[k] = o[k]; } }
add(Q.WHO, { domina: "femina2 femina", dominus: "civis3 civis2", mulier: "femina2 femina", sator: "agricola agricola2", "lēctor": "discipulus discipulus2", "lēctrīx": "discipula puella2",
  philosophus: "magister2 magister", "nēmo": "nemo" });
add(Q.CROWD, { "plēbs": "civis femina agricola civis2" });
/* 1: one picture, also where the Latin word is a plural */
add(Q.THING, { "opēs": "divitiae g 1", ops: "remedium h", "sāl": "sal h", speculum: "speculum h n", praemium: "praemium h n", "iānua": "porta g", pectus: "amor a n 1", moenia: "moenia g n 1",
  arbor: "arbor g", dolor: "dolor a", "dignitās": "gloria a", opus: "opus h n", "pēs": "pes a", vinculum: "vinculum h n", iter: "iter g n", monumentum: "monumentum g n",
  vultus: "vultus a", "nāsus": "nasus a", digitus: "digitus a", caput: "caput a n", "mēta": "meta g", aedificium: "aedificium g n", ingenium: "ingenium a n",
  animus: "ingenium a", anima: "anima a", somnus: "somnus a", "iniūria": "iniuria a", lacrima: "lacrima a", "occāsiō": "occasio a", locus: "locus a", ars: "ars a",
  "clēmentia": "clementia a", "aestās": "aestas a", "remissiō": "requies a", scientia: "litterae a", littera: "epistula h 1", "fīnis": "finis g", "mōs": "mos a", modus: "modus a",
  pars: "pars h", "tālis": "res2 a n", "cupīdō": "amor a", deus: "statua g", initium: "initium a", "rūs": "rus g", "Athēnae": "Athenae g 1", "Syrācūsae": "Syracusae g 1", "Carthāgō": "Carthago g",
  "sōl": "dies a", ventus: "ventus a", "nūbēs": "nubes a e" });
add(Q.PLACE, { "Athēnae": ["forum", "Athenae"], "Syrācūsae": ["portus", "Syracusae"], "Carthāgō": ["portus", "Carthago"], "rūs": ["ager", "rus"], humus: ["hortus", ""], locus: ["ager", "spot"],
  aedificium: ["vicus", "aedificium"], arbor: ["hortus", "arbor"], "iānua": ["vicus", "porta"], ubi: ["via", ""], ibi: ["via", ""] });
add(Q.ADJ, { candidus: "+candidus", merus: "+merus", adversus: "+adversus", "pār": "+par", "iūstus": "+iustus firm", vetus: "+vetus", "īrātus": "+iratus bad", "fīrmus": "+firmus",
  levis: "+levis", cupidus: "+cupidus happy", "grātus": "+dulcis", "immōtus": "+immotus", "mīrābilis": "+mirabilis", "sublīmis": "+sublimis", "prīstinus": "+antiquus",
  "absēns": "+absens", "idōneus": "+idoneus", "līberālis": "+liberalis happy", "plēnus": "+plenus", superus: "big", pauper: "+pauper", "sōlus": "+solus", "tālis": "that", "nūllus": "" });
/* verb forms that stand as an adjective beside its noun: the deed itself is on the plate only */
add(Q.SUB, { alius: "civis2 vir2" });
add(Q.ADV, { "cūr": "ask2", ubi: "ask2", unde: "ask2", "quō": "ask2", "quōmodo": "ask2", vae: "", "cōtīdiē": "often", tam: "", ita: "", "sīc": "", "subitō": "fast", fortasse: "", "forīs": "", heu: "", "totiēns": "often", "omnīnō": "", "postrēmum": "", "quīn": "", libenter: "good",
  "quandō": "clock" });
})(typeof window === "undefined" ? {} : window);
