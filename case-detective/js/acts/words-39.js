/* The words of chapters 39 and 40 that nothing before them needs (2.45), added to the lists of words.js. */
(function (root) {
"use strict";
var X = root.Acts && root.Acts.Lex, k; if (!X) { return; }
function add(to, more) { for (k in more) { if (to[k] === undefined) { to[k] = more[k]; } } }
add(X.WHO, { mulier: "mulier mulier2 mulier", domina: "domina domina2 domina", dominus: "dominus dominus2 dominus", "vīcīnus": "vicinus vir2 vicinus|mulier2 mulier mulier2",
  philosophus: "philosophus scriptor philosophus" });
add(X.THING, { "trānsitus": "transitus g", patientia: "patientia a", pars: "pars a", locus: "locus g", nova: "nova a n", "fīnis": "finis a", modus: "modus a", animus: "animus a", "opēs": "divitiae g", aes: "aes g", "this one": "hoc a" });
add(X.PLACE, { "mēta": ["via", "meta"], aedificium: ["vicus", "aedificium"] });
add(X.ADJ, { tot: "many", quot: "+howmany", totidem: "+asmany" });
add(X.ADV, { "totiēns": "often", "omnīnō": "whole", "postrēmum": "last", "cūr": "ask-open", quasi: "almost" });
/* the plates of these two have their own signs */
["omnīnō", "postrēmum"].forEach(function (k) { if (!X.ADV[k]) { X.ADV[k] = k === "omnīnō" ? "whole" : "last"; } });
X.ADJ["all alone"] = "+alone";
X.PLACE["the city itself"] = ["vicus", "urbs apart"];
X.THING["what thing"] = "quid a";
X.THING["a game"] = "lusus a";
X.THING["desire of it"] = "amor_rei a";
X.ADJ["full of fear"] = "+metus sad";
X.THING["public games"] = "ludi_publici g";
if (X.ADJ["suāvis"] === undefined) { X.ADJ["suāvis"] = "+dulcis"; }
if (X.ADJ.decem === undefined) { X.ADJ.decem = "+n10"; }
X.THING["end of doing"] = "end_of_doing a";
[["mūtō", 1, "mūt", "mūtāv", "mūtāt", "change"], ["explicō", 1, "explic", "explicāv", "explicāt", "explain"], ["reperiō", 4, "reper", "repper", "repert", "find"]].forEach(function (v) {
  if (!X.VERB[v[0]]) { X.VERB[v[0]] = { c: v[1], s: v[2], f: v[3], q: v[4], deed: v[5] }; }
});
})(typeof window === "undefined" ? global : window);
