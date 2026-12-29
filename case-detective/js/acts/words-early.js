/* The words that the sentences of chapters 2 to 32 still lacked (2.47), added to the lists of words.js. A verb is written as in words-33.js. */
(function (root) {
"use strict";
var X = root.Acts && root.Acts.Lex, k; if (!X) { return; }
function add(to, more) { for (k in more) { if (to[k] === undefined) { to[k] = more[k]; } } }
add(X.WHO, { auctor: "scriptor scriptor2 scriptor", serva: "ancilla ancilla2 ancilla", "vīcīna": "mulier2 mulier mulier2", "nepōs": "puer3 puer puer4 puer2", "audītor": "adulescens discipulus2 adulescens2" });
add(X.CROWD, { vulgus: "agricola femina2 vir2 mulier" });
add(X.SUB, { quisque: "vir femina agricola", stultus: "vir vir2", "cēterus": "civis femina2 vir2", "cēterī": "civis femina2 vir2", "mortālis": "civis femina agricola", mortuus: "senex senex2", turpis: "fur fur2" });
add(X.THING, {
  "bāsium": "basium a n", "ōsculum": "basium a n", exitium: "exitium a n", "adulēscentia": "adulescentia a", "senectūs": "senectus a", "ratiō": "ratio a", "mēns": "mens a", corpus: "corpus a n",
  "voluptās": "voluptas a", "dēlectātiō": "voluptas a", "nātūra": "natura a", "iūdicium": "iudicium a n", imperium: "imperium a n", perfugium: "perfugium g n", "sōlācium": "solacium a n", "fīnēs": "fines g 1",
  vesper: "vesper a", lingua: "lingua a", fenestra: "fenestra g", "genū": "genu a n", "ōs": "os a n", auris: "auris a", mundus: "orbis g", "aetās": "tempus a", "prīncipium": "initium a n", loca: "locus a n",
  arma: "bellum a n 1", superus: "statua g", "superī": "statua g", cursus: "via g", "Trōia": "Troia g", "paupertās": "paupertas a"
});
add(X.PLACE, { libellus: ["cella", "liber"], mundus: ["ager", "orbis"], "mēnsa": ["cella", "mensa"], "līmen": ["vicus", "porta"], "perfugium": ["ager", "perfugium"], loca: ["ager", "spot"], moenia: ["vicus", "moenia"] });
add(X.ADJ, {
  stultus: "+stultus", bellus: "+pulcher", perpetuus: "+immortalis", acerbus: "+acerbus", "ūllus": "", dexter: "+dexter", sinister: "+sinister", ultimus: "+ultimus", caecus: "+caecus",
  "dūrus": "+durus", "dīligēns": "+diligens", magnanimus: "+magnanimus", "commūnis": "+communis", "rīdiculus": "+ridiculus", "urbānus": "+urbanus", turpis: "+malus bad", "ūniversus": "all", "cēterus": "other", "cēterī": "other",
  geminus: "n2", "rēs pūblica": "", quantus: "big", "quīnque": "+n5", sex: "+n6", septem: "+n7", "octō": "+n8", "septendecim": "+n17", centum: "+n100", "quīntus": "+o5", sextus: "+o6", septimus: "+o7", "octāvus": "+o8",
  "nōnus": "+o9", decimus: "+o10", "quārtus": "+o4", "mortālis": ""
});
add(X.ADV, { nimis: "nimis", satis: "satis", dehinc: "", repente: "repente", "fūrtim": "furtim", tantum: "once", atque: null, ac: null, at: null, "herī": "back", tot: null });
[
  "satiō 1 sati satiāv satiāt fill", "tolerō 1 toler tolerāv tolerāt bear", "alō 3 al alu alt feed", "iungō 3 iung iūnx iūnct join", "iaciō 5 iac iēc iact throw", "ēiciō 5 ēic ēiēc ēiect driveout",
  "admittō 3 admitt admīs admiss letin", "dēleō 2 dēl dēlēv dēlēt wipe", "fluō 3 flu flūx flūx flow", "misceō 2 misc miscu mixt mix", "videor 2d vid - vīs seem", "prohibeō 2 prohib prohibu prohibit keepoff",
  "ēducō 1 ēduc ēducāv ēducāt teach", "contineō 2 contin continu content contain", "ēripiō 5 ērip ēripu ērept rescue", "premō 3 prem press press squeeze", "opprimō 3 opprim oppress oppress weigh", "vertō 3 vert vert vers turn",
  "āvertō 3 āvert āvert āvers turnaway", "revertō 3 revert revert revers return", "pellō 3 pell pepul puls driveoff", "expellō 3 expell expul expuls driveoff", "excipiō 5 excip excēp except takeout",
  "recipiō 5 recip recēp recept take", "patefaciō 5 patefac patefēc patefact openup", "suscipiō 5 suscip suscēp suscept lift", "cognōscō 3 cognōsc cognōv cognit learn", "pōnō 3 pōn posu posit put", "cēdō 3 cēd cess cess yield",
  "expleō 2 expl explēv explēt complete", "dēdicō 1 dēdic dēdicāv dēdicāt give", "condō 3 cond condid condit build", "molliō 4 moll mollīv mollīt soften", "contendō 3 contend contend content run",
  "comprehendō 3 comprehend comprehend comprehēns know", "cōnsūmō 3 cōnsūm cōnsūmps cōnsūmpt spend", "expōnō 3 expōn exposu exposit explain", "dubitō 1 dubit dubitāv dubitāt doubt", "doleō 2 dol dolu - grieve",
  "cōnferō 3 cōnfer contul collāt compare", "occidō 3 occid occid occās sink", "grātiās agere 3 ag ēg āct thank", "bāsiō 1 bāsi bāsiāv bāsiāt hug", "ferō 3 fer tul lāt carry"
].forEach(function (s) {
  var p = s.replace("grātiās agere", "grātiās_agere").split(" "), n = p[0].replace("_", " ");
  if (X.VERB[n]) { return; }
  X.VERB[n] = { c: parseInt(p[1], 10), dep: /d$/.test(p[1]), semi: /s$/.test(p[1]), s: p[2] === "-" ? "" : p[2], f: p[3], q: p[4], deed: p[5] };
});
})(typeof window === "undefined" ? global : window);
