/* What the sentences of chapters 2 to 32 still needed (2.47). A sentence that has no picture as it stands is looked at once more here: a thing
   that is counted ("duo mīlia nautārum"), a phrase that only needs a plate ("prō patriā"), a road that leads through or beyond a place ("per
   agrum", "ultrā flūmen"), and a phrase that gets a page of its own in the open book ("propter perīculum", "post labōrem", "sine rēge"). */
(function (root) {
"use strict";
var A = root.Acts, Y = A && A.Play, N = A && A.Nest; if (!Y || !N || !A.read || !A.Cards) { return; }
var G = A.Stg, Lex = A.Lex, VERB = Lex.VERB, WHO = Lex.WHO, PLACE = Lex.PLACE, THING = Lex.THING, ADJ = Lex.ADJ, K = A.Cast, Q = A.Pic, stage0 = A.stage, CREAM = "#fffaf0";
function low(w) { return String(w).toLowerCase().replace(/[.,!?;:“”"‘’]/g, ""); }
function copy(w) { var o = {}, k; for (k in w) { o[k] = w[k]; } return o; }
function num(a, b) { return a - b; }
ADJ["@app"] = "";
ADJ["@many"] = "many";
ADJ["@satis"] = "+enough";
[2000, 3000, 10000].forEach(function (z) { ADJ["@" + z] = "+n" + z; });
if (!Q.SIGN.then && Q.SIGN.so) { Q.SIGN.then = '<g transform="scale(.78)">' + Q.SIGN.so + "</g>"; }
if (!Q.SIGN.enough) { Q.SIGN.enough = Q.B(K.S("M-6.500,-7L-4.500,7H4.500L6.500,-7M-5.500,-3.500H5.500", "#2f6d80", 2) + K.S("M-3,1.500L-.500,4L3.500,-1", "#2f7a4a", 2.2)); }

/* three more round pictures of an action (coins.js): to warn, to lead, to receive */
if (A.Coin) {
  [["moneō", K.P("#fffaf0", "M-17,-13H17V8H3L-7,17V8H-17Z", 1.8) + K.S("M0,-9V-.5M0,4V4.100", "#c1272d", 4)],
   ["dūcō", Q.Ci(8, -7, 6, "#f5cda8", 1.7) + K.P("#c1272d", "M2,14C2,1 14,1 15,14Z", 1.7) + Q.Ci(-11, -3, 4.5, "#f5cda8", 1.6) + K.P("#2f6d80", "M-16,14C-16,3 -7,3 -6,14Z", 1.6) + K.S("M-6,6L2,6", K.C.LINE, 2.2)],
   ["accipiō", K.P("#e2584f", "M-9,-13H9V2H-9Z", 1.8) + K.S("M0,-13V2M-9,-6H9", "#ffd75e", 2.4) + K.P("#f5cda8", "M-16,9C-8,4 8,4 16,7C13,14 -4,16 -16,14Z", 1.8)]
  ].forEach(function (c) { if (!A.Coin.of(c[0])) { A.Coin.D[c[0]] = c[1]; } });
}

/* ---- the words of a sentence, with a few of them read in another way */
function Turn(W, J, en) {
  this.W = W.map(copy);
  this.L = J.l.map(function (l) { return l.slice(); });
  this.box = J.box || [];
  this.en = en;
  this.e = String(en || "").replace(/<[^>]*>/g, "").toLowerCase();
  this.n = 0;
}
Turn.prototype.set = function (i, k, x) { this.W[i][k] = x; this.n++; };
Turn.prototype.kids = function (i) { return this.L.filter(function (l) { return l[0] === i; }); };
Turn.prototype.of = function (i) { var l = this.L.filter(function (l) { return l[1] === i; })[0]; return l ? l[0] : -1; };
Turn.prototype.prep = function (i) { var W = this.W, l = this.kids(i).filter(function (l) { return !W[l[1]].r && /^(ā|ab|abs|in|cum|ad|dē|ē|ex|sine|sub|ultrā|per|post|prō|trāns|prae|ante|inter|propter|contrā|apud)$/.test(low(W[l[1]].w)); })[0]; return l ? l[1] : -1; };
Turn.prototype.verb = function (i) { return i >= 0 && this.W[i].r === "verb"; };

/* "duo mīlia nautārum", "magnum numerum virōrum", "cōpiam frūctūs", "satis aquae": what is counted is what one sees */
Turn.prototype.counted = function () {
  var t = this, W = t.W;
  W.forEach(function (x, i) {
    var o = -1, k, z;
    if (!x.r || !/^(mīlia|numerus|cōpia|satis)$/.test(x.lemma)) { return; }
    t.L.forEach(function (l) { if (l[0] === i && l[2] === "of") { o = l[1]; } });
    if (o < 0) { return; }
    k = x.lemma;
    if (W[o].r === "gen") { W[o].was = "gen"; t.kids(o).forEach(function (l) { if (W[l[1]].r === "gen") { W[l[1]].was = "gen"; } }); }
    t.set(o, "r", x.r === "whole" ? "acc" : x.r);
    if (k !== "satis") { W[o].pl = true; }
    z = "";
    t.L = t.L.map(function (l) {
      if (l[1] === i) { return [l[0], o, l[2]]; }
      if (l[0] !== i) { return l; }
      if (l[1] === o) { return [o, i, "adj"]; }
      if (k === "mīlia" && Lex.ADJ[W[l[1]].lemma] !== undefined) { z = { duo: 2000, "trēs": 3000, decem: 10000 }[W[l[1]].lemma] || z; W[l[1]].lemma = "@app"; }
      if (W[l[1]].lemma === "magnus" && x.r !== "nom") { W[l[1]].lemma = "@app"; }
      return [o, l[1], l[2]];
    });
    if (k === "cōpia" && W[o].lemma === "pecūnia") { W.forEach(function (y, v) { if (y.r === "verb" && y.lemma === "habeō") { t.set(v, "deed", "hoard"); } }); }
    x.lemma = k === "mīlia" ? "@" + (z || 2000) : k === "satis" ? "@satis" : "@many";
    x.r = W[o].r;
  });
};
/* phrases that stand on a plate beside the verb, with a small picture; and the places one goes through, across, beyond */
Turn.prototype.phrases = function () {
  var t = this, W = t.W;
  W.forEach(function (x, i) {
    var p = t.prep(i), v = t.of(i), w = p < 0 ? "" : low(W[p].w), more = t.kids(i).length - (p < 0 ? 0 : 1), V = t.verb(v) ? W[v] : null, folk = WHO[x.lemma] || Lex.CROWD[x.lemma], art = String(THING[x.lemma] || "").split(" ")[0];
    if (!x.r || x.r === "verb") { return; }
    if (x.lemma === "grātiās agere") { return; }
    if (V && w === "prō") { t.set(i, "aside", folk || x.lemma === "suī" ? "carus" : art ? "@" + art : "carus"); }
    if (V && w === "per" && low(x.w) === "sē") { t.set(i, "aside", "alone"); }
    if (V && w === "in" && x.lemma === "pāx") { t.set(i, "aside", "@pax"); if (V.lemma === "vīvō" && W.some(function (y) { return y.r === "nom" && y.lemma === "populus"; })) { t.set(v, "deed", "liveall"); } }
    if (V && w === "sub" && x.lemma === "caelum") { t.set(i, "aside", "@stella"); }
    if (V && /^(per|trāns|ultrā|prae|ante)$/.test(w) && PLACE[x.lemma] && !x.job) { t.set(i, "job", "at"); }
    if (V && w === "ultrā" && x.lemma === "mare" && V.lemma === "sum") { t.set(i, "lemma", "@mare"); }
    if (V && w === "sub" && x.lemma === "casa" && x.r === "acc") { t.set(i, "lemma", "@casasub"); }
    if (V && w === "sub" && PLACE[x.lemma]) { t.set(i, "job", x.r === "acc" ? "to" : "at"); }
    if (V && w === "ante" && WHO[x.lemma]) { t.set(i, "job", "to"); }
    if (V && w === "inter" && WHO[x.lemma]) { t.set(i, "job", "C"); }
    if (V && w === "apud" && WHO[x.lemma]) { t.set(i, "job", "C"); if (V.lemma === "dormiō") { t.guest = true; } }
    if (V && w === "sine" && /^(sum|est)$/.test(V.lemma) && !W.some(function (y) { return ADJ[y.lemma] !== undefined && /^(nom|pred)$/.test(y.r); })) { t.set(v, "lemma", "sum"); t.set(v, "deed", "lack"); }
    if (V && w === "contrā" && art) { t.set(i, "aside", "@" + art); }
    /* one of the boys: the boys are many */
    if ((w === "ex" || w === "ē" || w === "dē") && /(īs|ibus|ābus)$/.test(low(x.w)) && t.L.some(function (l) { return l[1] === i && l[2] === "of"; })) { t.set(i, "pl", true); }
    /* freed from fear */
    if (V && V.lemma === "līberō" && /^(sep|abl)$/.test(x.r) && p < 0 && /^(metus|timor|cūra|morbus|dolor|īra)$/.test(x.lemma)) { t.set(i, "job", "T"); t.set(i, "r", "sep"); t.set(v, "deed", "unchain"); }
    if (V && V.lemma === "līberō" && x.r === "means") { t.set(i, "aside", art ? "@" + art : ""); }
    /* worthy of praise */
    if (V && x.lemma === "laus" && p < 0 && /^(abl|sep|means)$/.test(x.r) && W.some(function (y) { return y.lemma === "dignus"; })) { t.set(i, "aside", "@gloria"); }
    void more;
  });
};
/* two objects: "Cicerōnem patrem appellant", "virum beātum faciunt"; "pācem mālumus quam bellum" */
Turn.prototype.twice = function () {
  var t = this, W = t.W;
  W.forEach(function (x, v) {
    var o;
    if (x.r !== "verb") { return; }
    o = t.L.filter(function (l) { return l[0] === v && W[l[1]].r === "acc" && t.prep(l[1]) < 0 && W[l[1]].aside == null; }).map(function (l) { return l[1]; });
    if (/^(appellō|vocō|nōminō)$/.test(x.lemma) && o.length === 2) {
      t.set(v, "deed", "name");
      t.set(o[1], "aside", "eq");
      W[o[1]].called = 1;
    }
    if (x.lemma === "appellō" && /(tus|ta|tī|tae)$/.test(low(x.w))) {
      o = t.L.filter(function (l) { return l[0] === v && W[l[1]].r === "nom"; }).map(function (l) { return l[1]; });
      if (o.length === 2) { t.set(v, "deed", "name"); t.set(o[1], "aside", "eq"); W[o[1]].called = 1; W[o[1]].r = "acc"; }
    }
    if (x.lemma === "mālō" && o.length === 1) {
      t.L.forEach(function (l) {
        var q = l[1];
        if (l[0] === v || W[q].r !== "acc" || !t.kids(q).some(function (k) { return low(W[k[1]].w) === "quam"; })) { return; }
        t.set(v, "deed", "prefer");
        t.set(q, "job", "D");
        l[0] = v;
      });
    }
  });
};
Turn.prototype.thanks = function () {
  var t = this, W = t.W;
  W.forEach(function (x, i) { if (x.lemma === "grātiās agere" && x.r !== "verb") { t.set(i, "r", "acc"); t.set(i, "aside", "carus"); } });
};
Turn.prototype.seen = function () {
  var t = this, W = t.W;
  W.forEach(function (x, v) {
    if (x.lemma !== "videor" || x.r !== "verb") { return; }
    /* "ā sorōre vidēris": she sees you */
    if (t.kids(v).some(function (l) { return W[l[1]].r === "agent" || /^(ā|ab)$/.test(low((W[t.prep(l[1])] || { w: "" }).w)); }) || /\b(is|are|am) seen\b/.test(t.e)) { t.set(v, "lemma", "videō"); }
  });
};

/* "Carmen puerō legendum est", "Liber mihi legendus est": it has to be done, and by whom */
Turn.prototype.must = function () {
  var t = this, W = t.W;
  W.forEach(function (x, i) {
    var s, h;
    if (x.r === "dagent") { t.set(i, "r", "dat"); }
    if (x.r !== "verb" || !/nd(us|a|um|ī|ae)$/.test(low(x.w))) { return; }
    s = t.kids(i).filter(function (l) { return W[l[1]].lemma === "sum"; })[0];
    if (!s) { return; }
    s = s[1];
    h = t.kids(i).filter(function (l) { return W[l[1]].r === "nom"; })[0];
    t.set(i, "r", "nom");
    W[s].r = "verb";
    t.L = t.L.filter(function (l) { return !(l[0] === i && l[1] === s); }).map(function (l) { return l[0] === i ? [s, l[1], l[2]] : l; });
    if (h) { W[i].tag = "describes " + W[h[1]].w; t.L.push([h[1], i, "adj"]); } else { t.L.push([s, i, ""]); }
  });
};
/* what is said of somebody: "beātus vidētur", "virum beātum faciunt", "mihi cāra est", "melior est dīvitiīs" */
Turn.prototype.said = function () {
  var t = this, W = t.W;
  W.forEach(function (x, v) {
    var o, s;
    if (x.r !== "verb") { return; }
    o = t.kids(v).map(function (l) { return l[1]; });
    if (x.lemma === "videor" && o.filter(function (i) { return /^(nom|pred)$/.test(W[i].r) && ADJ[W[i].lemma] !== undefined; }).length === 1) { t.set(v, "deed", "be"); t.seems = v; }
    if (x.lemma === "faciō") {
      s = o.filter(function (i) { return W[i].r === "acc"; });
      if (s.length === 2 && ADJ[W[s[1]].lemma] !== undefined) { t.set(v, "deed", "render"); if (W.some(function (y) { return y.lemma === "nōn"; })) { t.set(s[1], "aside", String(ADJ[W[s[1]].lemma]).split(" ")[0].replace("+", "")); } else t.L.forEach(function (l) { if (l[1] === s[1]) { l[0] = s[0]; l[2] = "adj"; } }); }
    }
    if (/^(creō)$/.test(x.lemma) && o.some(function (i) { return W[i].r === (/tus|ta|tī/.test(x.w) ? "nom" : "acc") && WHO[W[i].lemma]; })) { t.set(v, "deed", "elect"); }
    if (x.lemma === "sum") {
      t.L.forEach(function (l) {
        var a = l[0], z = l[1];
        if (o.indexOf(a) < 0 || !/^(nom|pred)$/.test(W[a].r) || ADJ[W[a].lemma] === undefined || !W[z].r) { return; }
        if (W[z].r === "dat") { t.n++; l[0] = v; return; }
        s = o.filter(function (i) { return i !== a && W[i].r === "nom"; })[0];
        if (/^(abl|compar|nom)$/.test(W[z].r) && s != null && /(ior|ius|iōrēs|iōra|maior|minor)$/.test(low(W[a].w))) { t.n++; t.L.forEach(function (k) { if (k[0] === v && k[1] === a) { k[0] = s; k[2] = "adj"; } }); if (W[a].r === "pred") { W[a].r = "nom"; } }
      });
    }
  });
};
/* "Rosam videō et eam laudō": "eam" is the rose; "omnis cīvis": every one of them; "neuter frāter": neither of the two */
Turn.prototype.stands = function () {
  var t = this, W = t.W, th = [], v = [];
  W.forEach(function (x, i) {
    if (x.r === "acc" && THING[x.lemma] && !/^(is)$/.test(x.lemma)) { th.push(i); }
    if (x.r === "verb") { v.push(i); }
    if (x.lemma === "is" && x.r === "acc" && /^(eum|eam|id)$/.test(low(x.w)) && /\bit\b/.test(t.e) && th.length === 1 && v.length === 1) { t.set(i, "lemma", W[th[0]].lemma); W[i].pl = false; }
  });
  t.L.forEach(function (l) {
    var a = W[l[1]], h = W[l[0]];
    if (l[2] !== "adj") { return; }
    if (a.lemma === "omnis" && h.r !== "verb" && /^omn(is|em|ī)$/.test(low(a.w)) && (WHO[h.lemma] || THING[h.lemma])) { t.set(l[0], "pl", true); }
    if (a.lemma === "uter" && /\?/.test(t.e) && h.r !== "verb") { t.set(l[1], "lemma", "cūr"); a.r = ""; h.pl = true; l[3] = 1; }
    if (a.lemma === "neuter" && !W.some(function (x) { return x.lemma === "nōn"; })) { t.set(l[1], "lemma", "nōn"); a.r = ""; h.pl = true; l[3] = 1; }
  });
  t.L = t.L.filter(function (l) { return !l[3]; });
  /* "satis pecūniae": no case of its own */
  W.forEach(function (x, i) {
    var o = -1;
    if (x.lemma !== "satis" || x.r || v.length !== 1) { return; }
    t.L.forEach(function (l) { if (l[0] === i && l[2] === "of") { o = l[1]; } });
    if (o >= 0) { t.set(i, "r", "acc"); t.L.push([v[0], i, ""]); }
  });
  /* "Ō amīce, tē vocābimus": whom one speaks to, on a plate */
  W.forEach(function (x, i) {
    if (x.r === "voc" && v.length === 1 && t.of(i) < 0 && !/^(ō|ā|ē|ī|āte|ēte|ite|īte|e)$/.test("") && !/(\bimper)/.test(W[v[0]].tag || "") && !(A.form(W[v[0]].lemma, W[v[0]].w, null, W[v[0]].tag) || {}).imp) { t.set(i, "aside", x.lemma === "amīcus" ? (/ī$/.test(low(x.w)) ? "@amici" : "@amicus") : ""); t.L.push([v[0], i, ""]); if (i && low(W[i - 1].w) === "ō" && t.of(i - 1) < 0) { t.L.push([i, i - 1, "adj"]); } }
  });
};
/* ---- ways that the usual pictures would tell wrongly */
var FX = A.FX, ROW = A.Bits.GY;
THING["@aetas"] = "tempus h";
PLACE["@road"] = ["hortus", ""];
/* they flee in a ship: the ship as always, but the fear is seen */
FX.sailoff = { set: "mare", f: function (s) {
  var a = s.A, v = G.u(s.q, -0.1, 0.15);
  FX.sail.f(s);
  if (!a.folk) { return; }
  a.p.y += 9;
  a.p.F = [15.5, -23];
  a.p.eyes = "wide";
  a.p.mouth = v > 0.5 ? "shout" : "o";
  a.p.look = [-0.9, 0];
  a.p.brow = -14;
} };
/* "trāns viam": the road comes down from the hills, and she runs from one side of it to the other */
FX.runover = { set: "hortus", walk: true, f: function (s) {
  var a = s.A, v = G.u(s.t, s.go, s.go + 0.2), x = G.mix(-150, 134, G.u(s.t, s.go, s.V + 1.6, G.E.sine));
  s.air.pic("road", K.P("#e6d3a3", "M-9,165C-14,176 -44,178 -50,192C-56,210 -76,232 -88,256H92C82,232 60,210 54,192C48,178 14,176 9,165Z", 2) +
    K.S("M-7,174C-16,184 -34,184 -39,196C-46,214 -60,236 -68,254M7,174C16,184 38,184 43,196C49,214 64,236 72,254", "#c9ab6c", 2.4) +
    K.S("M-14,190H-4M8,197H20M-24,206H-10M4,216H20M-34,232H-16M18,238H38", "#c2a160", 3), 0, 0, 1, 1, 0, s.c.marks);
  if (!a.folk) { a.stand(s, x, 1); return; }
  a.p.x = x;
  a.p.each = function (q, i) { delete q.n; delete q.F; G.run(q, s.tt * 12 + i * 1.6, v); };
  a.p.mouth = "open";
  s.air.dust(v, x - 20, ROW + 2, -1);
  s.air.pic("speed", K.S("M0,0H-30M-6,-18H-40M-2,-36H-28", CREAM, 3), x - 40, ROW - 28, 1, 0.8 * v);
} };
/* "per agrōs": the rivers run through the fields from one end to the other */
FX.flowover = { f: function (s) {
  var a = s.A, v = G.u(s.q, 0, 0.3), i, j, r;
  a.stand(s, a.x, 0.001);
  [["M-262,168C-180,163 -110,175 -30,171S130,164 262,171V182C140,174 60,181 -30,182S-180,172 -262,179Z", 174.5], ["M-262,189C-170,194 -90,184 0,189S150,196 262,190V203C150,209 80,201 0,202S-170,208 -262,202Z", 196]].forEach(function (b, k) {
    s.air.pic("river" + k, K.P("#4f97b3", b[0], 2), 0, 0, 1, 1, 0, s.c.marks);
    for (i = 0; i < 5; i++) {
      r = (s.L * 0.13 + i / 5 + k * 0.1) % 1;
      j = G.mix(-215, 215, r);
      s.air.pic("wave" + k + i, K.S("M-15,2Q-8,-5 0,1T15,0", "#e4f3f6", 2.6), j, b[1] + 1.5 * Math.sin(j / 45 + k * 2), 1, (0.45 + 0.55 * v) * Math.min(1, 3 * Math.sin(Math.PI * r)));
    }
  });
  s.air.pic("run", K.P("#2f8fb0", "M-26,-7H8V-17L28,0L8,17V7H-26Z", 2), 8 * Math.sin(s.L * 3), ROW - 52, G.u(s.q, 0.2, 0.5, G.E.back), 1);
} };
/* "in mare": the river runs down through the land and into the sea */
PLACE["@sea"] = ["ager", "mare"];
FX.flowinto = { f: function (s) {
  var a = s.A, b = s.to, e = b && b.x ? b.x - b.w / 2 + 12 : 60, v = G.u(s.q, 0, 0.3), i, r, x;
  a.stand(s, a.x, 0.001);
  s.air.pic("river", K.P("#4f97b3", "M-262,172C-190,168 -130,180 -60,176S" + (e - 40) + ",172 " + e + ",174V190C" + (e - 40) + ",190 0,192 -60,190S-190,182 -262,186Z", 2), 0, 0, 1, 1, 0, s.c.marks);
  for (i = 0; i < 6; i++) {
    r = (s.L * 0.15 + i / 6) % 1;
    x = G.mix(-225, e + 50, r);
    s.air.pic("wave" + i, K.S("M-15,2Q-8,-5 0,1T15,0", "#e4f3f6", 2.6), x, 181 + 1.5 * Math.sin(x / 45), 1, (0.45 + 0.55 * v) * Math.min(1, 3 * Math.sin(Math.PI * r)));
  }
  s.air.pic("run", K.P("#2f8fb0", "M-26,-7H8V-17L28,0L8,17V7H-26Z", 2), Math.min(0, e - 60) + 8 * Math.sin(s.L * 3), ROW - 52, G.u(s.q, 0.2, 0.5, G.E.back), 1);
} };
/* "omnis aetās": the ages stand on a stone of their own, their gifts on another */
FX.ownit = { pos: [-78, 62], f: FX.have.f };

/* words that mean something else here */
Turn.prototype.meant = function () {
  var t = this, W = t.W;
  W.forEach(function (x, i) {
    var v = t.of(i), V = t.verb(v) ? W[v] : null, p = t.prep(i), w = p < 0 ? "" : low(W[p].w);
    if (V && V.lemma === "agō" && x.r === "nom" && /^(tempus|vīta)$/.test(x.lemma) && /tum est$|ta est$|tur$/.test(low(V.w))) { t.set(v, "deed", "use"); return; }
    if (V && V.lemma === "agō" && x.r === (/tum est$|tur$/.test(V.w) ? "nom" : "acc") && /^(tempus|vīta)$/.test(x.lemma)) { t.set(i, "aside", x.lemma === "vīta" ? "@vita" : "@tempus"); t.set(v, "deed", "live"); }
    if (V && x.r === "abl" && p < 0 && x.lemma === "auris") { t.set(i, "job", "T"); }
    if (V && V.lemma === "vītō" && x.r === "acc" && (WHO[x.lemma] || Lex.CROWD[x.lemma])) { t.set(v, "deed", "shun"); }
    if (V && V.lemma === "fugiō" && w === "trāns" && x.lemma === "mare") { t.set(v, "deed", "sailoff"); }
    if (V && V.lemma === "currō" && w === "trāns" && x.lemma === "via") { t.set(v, "deed", "runover"); t.set(i, "lemma", "@road"); }
    if (V && V.lemma === "fluō" && w === "per" && x.lemma === "ager") { t.set(v, "deed", "flowover"); }
    if (V && V.lemma === "habeō" && x.lemma === "aetās" && x.r === "nom") { t.set(v, "deed", "ownit"); t.set(i, "lemma", "@aetas"); }
    if (V && w === "dē" && /^(moneō)$/.test(V.lemma)) { t.set(i, "aside", "@" + (String(THING[x.lemma] || "").split(" ")[0] || "consilium")); }
    if (V && w === "dē" && t.kids(v).some(function (l) { return low(W[l[1]].w) === "nihil"; })) { t.set(i, "aside", ""); }
    if (V && /^(ex|ē)$/.test(w) && x.lemma === "liber" && /^(discō|legō|recitō)$/.test(V.lemma)) { t.set(i, "job", "T"); }
    if (V && /^(ex|ē)$/.test(w) && x.lemma === "perīculum") { t.set(i, "aside", "@periculum"); }
    /* love of country, of praise, of freedom: a heart for it */
    if (x.lemma === "amor") { t.L.forEach(function (l) { var z = { patria: "amor_patriae", laus: "amor_laudis", "lībertās": "amor_libertatis" }[W[l[1]].lemma]; if (l[0] === i && l[2] === "of" && z) { t.set(i, "lemma", "@" + z); W[l[1]].lemma = "@app"; W[l[1]].was = "gen"; W[l[1]].r = x.r; l[2] = "adj"; } }); }
  });
};
["amor_patriae", "amor_laudis", "amor_libertatis"].forEach(function (z) { THING["@" + z] = z + " a"; });

/* ---- what would be read another way at first sight, and wrongly */
THING["@ferrum"] = "ferrumsub g n";
/* "ultrā mare Graecia est": the sea lies between; "sub casam fugit": a house on posts, so that there is an "under" */
PLACE["@mare"] = ["hortus", "mare"];
PLACE["@casasub"] = ["vicus", "casasub"];
Q.X.casasub = [K.P("#8a5f3c", "M-41,2V-42H-34V2ZM34,2V-42H41V2Z", 1.8) + '<g transform="translate(0 -38)">' + Q.X.casa[0] + "</g>" + K.P("#a8713c", "M-45,-34H45V-41H-45Z", 1.8), 92, 104, 2];
/* names that stand in a book: the little book lies open behind them; a place with room for those who stand in it; a deed that is not its own glory */
Q.X.nomenbook = [K.P("#a8713c", "M-30,-13H30V13H-30Z", 2) + K.P("#f6e9c6", "M-25,-8.500H25V8.500H-25Z", 1.4) + K.S("M-17,4L-12,-4L-7,4M-15,1.500H-9M-2,4V-4L5,4V-4M11,-4V4H17", "#7b181d", 2.2), 62, 14, 14];
Q.X.libellusopen = [K.P("#f6e9c6", "M-62,-66C-40,-61 -20,-70 0,-66C20,-62 40,-71 62,-66V-4C40,-9 20,0 0,-4C-20,-8 -40,1 -62,-4Z", 2) + K.S("M-50,-55H50M-50,-47H34M-50,-19H50M-50,-11H28", "#8a6a44", 1.8) + K.P("#e2a93c", "M-70,-72H-60V2H-70ZM60,-72H70V2H60Z", 2), 142, 74, 2];
Q.X.locushere = [K.P("#a9bf83", "M-72,0C-64,-17 64,-17 72,0Z", 2) + '<ellipse cx="6" cy="-6.500" rx="47" ry="6" fill="none" stroke="#c1272d" stroke-width="3"/>' + K.S("M-55,-6V-58", "#6f4524", 4.6) + K.S("M-55,-6V-58", "#a8713c", 2.4) + K.P("#c1272d", "M-54,-58L-29,-49.500L-54,-41Z", 1.8), 146, 60, 3];
THING["@nomenbook"] = "nomenbook a n";
THING["@locushere"] = "locushere g";
PLACE["@libellusopen"] = ["cella", "libellusopen"];
PLACE["@locushere"] = ["ager", "locushere"];
if (A.Coin) { THING["@factum"] = A.Coin.name("iuvō") + " a n"; }
function same2(t) {
  var W = t.W;
  function at(lem, r) { var k = -1; W.forEach(function (x, i) { if (x.lemma === lem && (!r || r.test(x.r))) { k = i; } }); return k; }
  if (at("quī") < 0) { return; }
  if (at("nōmen", /acc|nom/) >= 0 && at("libellus", /abl/) >= 0) { t.set(at("nōmen"), "lemma", "@nomenbook"); t.set(at("libellus"), "lemma", "@libellusopen"); }
  if (at("locus", /nom/) >= 0 && at("stō") >= 0 && at("quī", /abl/) >= 0) { t.set(at("locus"), "lemma", "@locushere"); }
  if (at("factum", /nom/) >= 0 && at("glōria") >= 0 && THING["@factum"]) { t.set(at("factum"), "lemma", "@factum"); }
}
function signOf(lem) { var q = String(ADJ[lem]).split(" ")[0]; return q.charAt(0) === "+" ? q.slice(1) : { big: "big", small: "small", long: "longer", short: "shorter" }[q] || q; }
/* twins look alike */
function twins(t) {
  var W = t.W;
  t.L = t.L.filter(function (l) {
    var h = W[l[0]], o, z;
    if (l[2] !== "adj" || W[l[1]].lemma !== "geminus" || h.r === "verb" || !WHO[h.lemma]) { return true; }
    z = "@twin-" + h.lemma;
    o = String(WHO[h.lemma]).split(" ")[0];
    WHO[z] = o + " " + o + " " + o;
    h.lemma = z;
    t.n++;
    return true;
  });
}
function sums(t) {
  var W = t.W, v = -1, n = 0, s, k, own, ad, a, b, x, y;
  W.forEach(function (x, i) { if (x.r === "verb") { n++; if (x.lemma === "sum") { v = i; } } });
  if (n !== 1 || v < 0) { return; }
  /* "Ferrum sub terrā est" */
  t.kids(v).forEach(function (l) { var i = l[1], p = t.prep(i); if (W[i].lemma === "terra" && p >= 0 && low(W[p].w) === "sub" && W.some(function (x) { return x.lemma === "ferrum"; })) { t.set(i, "aside", "@terra"); W[v].deed = "exist"; W.forEach(function (x) { if (x.lemma === "ferrum") { x.lemma = "@ferrum"; } }); } });
  s = t.kids(v).filter(function (l) { return /^(nom|pred)$/.test(W[l[1]].r); }).map(function (l) { return l[1]; });
  if (s.length !== 1) { return; }
  k = s[0];
  own = t.kids(k).filter(function (l) { return l[2] === "of"; });
  ad = t.kids(k).filter(function (l) { return l[2] === "adj" && W[l[1]].r === "nom" && ADJ[W[l[1]].lemma] !== undefined; }).map(function (l) { return l[1]; });
  /* "Vīs manūs sinistrae magna est", "Numerus rērum magnus est": this is what it is like */
  if (own.length === 1 && ad.length === 1 && W[ad[0]].lemma !== "multus") {
    t.L.forEach(function (l) { if (l[0] === k && l[1] === ad[0]) { l[0] = v; l[2] = ""; } });
    t.n++;
    if (/^(cōpia|numerus)$/.test(W[k].lemma)) {
      a = own[0][1];
      if (W[ad[0]].lemma === "magnus") { W[ad[0]].lemma = "@many"; }
      W[k].lemma = "@app";
      W[a].r = "nom";
      W[a].was = "gen";
      W[a].pl = true;
      t.L = t.L.map(function (l) { return l[1] === k ? [l[0], a, l[2]] : l[0] === k ? (l[1] === a ? [a, k, "adj"] : [a, l[1], l[2]]) : l; });
    }
  }
  /* "Urbs est magna atque pulchra": both */
  if (!own.length && ad.length === 2) {
    a = ad[0]; b = ad[1];
    x = signOf(W[a].lemma);
    y = signOf(W[b].lemma);
    if (b !== a + 2 || !/^(atque|ac|et)$/.test(low(W[a + 1].w)) || !Q.SIGN[x] || !Q.SIGN[y]) { return; }
    Q.SIGN["both-" + x + "-" + y] = '<g transform="translate(-9 0) scale(.86)">' + Q.SIGN[x] + '</g><g transform="translate(9 0) scale(.86)">' + Q.SIGN[y] + "</g>";
    ADJ["@both-" + x + "-" + y] = "+both-" + x + "-" + y;
    W[a].lemma = "@both-" + x + "-" + y;
    W[a + 1].lemma = W[b].lemma = "@app";
    W[a + 1].r = "nom";
    t.L = t.L.filter(function (l) { return l[0] !== k || l[1] !== a && l[1] !== b; }).concat([[v, a, ""], [a, a + 1, "adj"], [a, b, "adj"]]);
    t.n++;
  }
}
/* "Equī agricolīs dūcendī sunt": the whole of it in the one sketch of what has to be */
function duty(t) {
  var W = t.W, n = t.n;
  if (!W.some(function (x) { return x.r && /nd(us|a|um|ī|ae)$/.test(low(x.w)) && VERB[x.lemma]; }) || !W.some(function (x) { return x.lemma === "sum"; })) { return false; }
  t.must();
  W.forEach(function (x) { if (/nd(us|a|um|ī|ae)$/.test(low(x.w)) && VERB[x.lemma] && x.r === "nom") { if (VERB[x.lemma].go) { x.tag = ""; } t.n++; } });
  return t.n > n;
}
THING["@misdeed"] = "scelus a n";
Lex.ADV["@only"] = "only";
Q.SIGN.only = K.S("M-9.500,.5L-6.500,4L-1.500,-4.500", "#ffd75e", 2.6) + K.S("M3,-4L9.500,4M9.500,-4L3,4", "#e2584f", 2.4);
Turn.prototype.close = function () {
  var t = this, W = t.W;
  W.forEach(function (x, i) {
    var v = t.of(i), p = t.prep(i);
    /* "prae līmine", "prae mēnsā": right in front of it, not beside it */
    if (p >= 0 && low(W[p].w) === "prae" && t.verb(v) && W[v].lemma === "stō" && /^(līmen|mēnsa)$/.test(x.lemma)) { t.set(i, "job", "at"); t.set(v, "deed", "before"); }
    /* a shameful deed wears no wreath */
    if (x.lemma === "factum" && x.r === "nom" && W.some(function (y) { return y.lemma === "turpis"; })) { t.set(i, "lemma", "@misdeed"); }
    /* "amīcōs tantum": these, and no others ("1x" is for "ūnum tantum") */
    if (x.lemma === "tantum" && !x.r && !W.some(function (y) { return y.lemma === "ūnus"; })) { t.set(i, "lemma", "@only"); }
  });
};
function first(W, J, en) {
  var t = new Turn(W, J, en), h;
  sums(t);
  twins(t);
  same2(t);
  /* a river that flows into the sea */
  t.W.forEach(function (x, i) { var v = t.of(i), p = t.prep(i); if (x.lemma === "mare" && x.r === "acc" && p >= 0 && low(t.W[p].w) === "in" && v >= 0 && t.W[v].lemma === "fluō" && t.W.length === 4) { t.set(v, "deed", "flowinto"); t.set(i, "lemma", "@sea"); } });
  /* out of the water: whoever is rescued stands in it first */
  t.W.forEach(function (x, i) { var v = t.of(i), p = t.prep(i); if (x.lemma === "aqua" && p >= 0 && /^(ex|ē)$/.test(low(t.W[p].w)) && v >= 0 && t.W[v].lemma === "ēripiō") { t.set(v, "deed", "takeout"); } });
  /* to grasp is to understand, and to arrest */
  t.close();
  if (/arrest|seiz|caught/.test(t.e)) { t.W.forEach(function (x, i) { if (x.r === "verb" && x.lemma === "comprehendō") { t.set(i, "deed", "seize"); } }); }
  if (t.n) { return stage0(t.W, { l: t.L, box: J.box }, en); }
  if (duty(t)) { h = stage0(t.W, { l: t.L, box: J.box }, en); return h && h.model && h.model.m && h.model.m.must ? h : null; }
  return null;
}

/* ---- "Salvē, amīce": one waves to the other, and says the word */
function hail(W, J, en) {
  var V = W.map(copy), v = -1, o = -1, h, b0;
  if (W.length !== 2) { return null; }
  W.forEach(function (x, i) { if (x.r === "verb" && /^(salveō|valeō)$/.test(x.lemma)) { v = i; } if (x.r === "voc" && WHO[x.lemma]) { o = i; } });
  if (v < 0 || o < 0) { return null; }
  V[v].form = { t: "pr", p: 1 };
  V[v].deed = "hail";
  V[o].job = "O";
  V[o].pl = /te$/.test(low(W[v].w));
  h = stage0(V, { l: [[v, o, ""]], box: [] }, en);
  if (!h) { return null; }
  b0 = h.build;
  h.build = function (c) {
    b0(c);
    c.row = (c.row || []).filter(function (r) { var t; if (!/^[-(]/.test(r.text || "")) { return true; } t = r.g && (r.g.root || r.g.g); if (t) { t.remove(); } return false; });
  };
  return h;
}

/* ---- a phrase with a page of its own */
var CASE = { acc: ["#5b2f86", "#7b3fb0"], abl: ["#0a4a54", "#0f7280"] }, SAYS = { propter: "because", post: "so", sine: "when", sub: "when" };
/* the plate of the phrase in the color of its case, where a verb would stand */
function plate(h, p, text, cs) {
  var b0 = h.build, f0 = h.frame, col = CASE[cs];
  h.build = function (c) {
    var b, e;
    b0(c);
    b = c.ps[0];
    b.vb.root.remove();
    b.vb = new G.Verb(c.top, G.esc(text));
    e = b.vb.root.children;
    e[0].setAttribute("fill", col[0]);
    e[1].setAttribute("fill", col[1]);
    e[1].setAttribute("stroke", CREAM);
    e[2].setAttribute("opacity", 0.3);
    e[3].setAttribute("fill", "#fff");
    c.row = c.row.filter(function (r) {
      var t;
      if (r.b !== b) { return true; }
      t = r.g.root || r.g.g;
      if (t) { t.remove(); }
      return false;
    });
  };
  h.frame = function (c, t, L, tt) {
    var b = c.ps[0], z;
    f0(c, t, L, tt);
    z = Math.min(c.big, 208 / b.vb.w);
    b.vb.at(p.x, 29, z * G.pop(t, p.t0 + 0.1));
  };
  return h;
}
function paged(W, J, en) {
  var M = W.length, i, j = -1, p = -1, v = [], w, inn = {}, out = {}, V, L1, L2, m1, m2, q1, q2, f, text, cs, ps, z, deny = false, t = new Turn(W, J, en), kind, link, ruler;
  if (J.box && J.box.length || J.l.some(function (l) { return l[2] === "cl" || l[2] === "abs"; })) { return null; }
  for (i = 0; i < M; i++) {
    if (W[i].r === "verb") { v.push(i); }
    if (!W[i].r || W[i].r === "verb" || !t.verb(t.of(i))) { continue; }
    z = t.prep(i);
    w = z < 0 ? "" : low(W[z].w);
    if (SAYS[w] && !(w === "sub" && !WHO[W[i].lemma])) { if (j >= 0) { return null; } j = i; p = z; kind = w; }
  }
  if (j < 0 || v.length !== 1) { return null; }
  /* "sine librō nōn erit": he has one, or he has none */
  if (kind === "sine" && /^(sum|est)$/.test(W[v[0]].lemma) && !J.l.some(function (l) { return ADJ[W[l[1]].lemma] !== undefined && /^(nom|pred)$/.test(W[l[1]].r); })) { return null; }
  /* "post portam", "post virginēs": where, not when */
  if (kind === "post" && (PLACE[W[j].lemma] || WHO[W[j].lemma])) { return null; }
  (function tree(i) { inn[i] = 1; J.l.forEach(function (l) { if (l[0] === i && !inn[l[1]]) { tree(l[1]); } }); })(j);
  for (i = 0; i < M; i++) { if (!inn[i]) { out[i] = 1; } }
  V = W.map(copy);
  L2 = J.l.filter(function (l) { return !inn[l[0]] && !inn[l[1]]; }).map(function (l) { return l.slice(); });
  f = A.form(W[v[0]].lemma, W[v[0]].w, null, W[v[0]].tag);
  if (!f) { A.why = "page: form"; return null; }
  m2 = A.read(V, { l: L2, box: [] }, en, { skip: inn, w: [v[0]], lem: W[v[0]].lemma, text: W[v[0]].w, f: copy(f) });
  if (!m2) { A.why = "page: main: " + A.why; return null; }
  if (m2.no != null) { deny = m2.no; m2.no = null; }
  /* the phrase: "there is …" */
  cs = /^(propter|post)$/.test(kind) ? "acc" : "abl";
  L1 = J.l.filter(function (l) { return inn[l[0]] && inn[l[1]] && l[1] !== p; }).map(function (l) { return l.slice(); });
  L1.forEach(function (l) { if (l[0] === j && l[2] === "adj" && V[l[1]].r) { V[l[1]].r = "nom"; } });
  V[j].r = "nom";
  z = /(īs|ibus|ōs|ās|ēs)$/.test(low(W[j].w)) && !/^(rēs|spēs|fidēs)$/.test(low(W[j].w));
  V[j].pl = z;
  L1.push([M, j, ""]);
  V.push({ w: "est", lemma: "sum", r: "verb", deed: "exist" });
  out[p] = 1;
  /* ("there is": the good king keeps his sign, he is not said to be good) */
  m1 = A.read(V, { l: L1, box: [] }, "there is " + en, { skip: out, w: [M], lem: "sum", text: "est", f: { t: "pr", p: z ? 6 : 3 } });
  if (!m1) { A.why = "page: phrase: " + A.why; return null; }
  q1 = Y.model(m1, V, t.e);
  if (!q1) { A.why = "page: phrase: " + A.why; return null; }
  q2 = Y.model(m2, V, t.e);
  if (!q2) { A.why = "page: main: " + A.why; return null; }
  q1.V.t = kind === "post" ? (/^(fu|fp)$/.test(q2.V.t) ? "fu" : "pf") : q2.V.t;
  text = Object.keys(inn).map(Number).sort(num);
  link = SAYS[kind];
  ps = [{ q: q1 }, { q: q2, pre: [] }];
  if (kind === "sine") { ps[0].deny = true; }
  if (deny !== false) { ps[1].deny = true; ps[1].pre.push([[deny], "no", 0.25]); }
  z = A.Cards(ps, link, V, en);
  if (!z) { A.why = "page: " + A.why; return null; }
  z.v[0].cue.length = M;
  void ruler;
  return plate(z, ps[0], Y.clean(text.map(function (i) { return W[i].w; }).join(" ")), cs);
}

/* "apud amīcōs dormīmus": in the house of the friends, they in their beds and we in ours */
function guest(h) {
  var q = h.model, m = q && q.m, d = {}, GY = A.Bits.GY, k, b, f;
  if (!m || h.pair || q.key !== "lie" || !m.C || m.C.kind !== "folk" || q.act.kind !== "folk") { return h; }
  for (k in q.d) { d[k] = q.d[k]; }
  function lay(s, e, x, id) {
    var i, v, hx, hy;
    e.x = e.p.x = x;
    e.p.F = [15.5, -23];
    e.p.n = [-16, -23];
    e.p.each = function (o, i) { o.sky = 40 * i; o.ddx = 42 + (e.m > 1 ? 18 - 36 * i : 0) - e.off(i); };
    for (i = 0; i < e.m; i++) {
      hx = x + (e.m > 1 ? 18 - 36 * i : 0);
      hy = GY - 6 - 40 * i;
      s.air.pic("bed" + id + i, '<path d="M-84,4V' + (i ? 32 : 17) + 'M68,4V' + (i ? 32 : 17) + '" stroke="#3b2413" stroke-width="7"/><path d="M-84,4V' + (i ? 30 : 15) + 'M68,4V' + (i ? 30 : 15) + '" stroke="#a8713c" stroke-width="3.500"/><path d="M-92,-4H76V8H-92Z" fill="' + (id ? "#b9503a" : "#6f8fa8") + '" stroke="#3b2413" stroke-width="2" stroke-linejoin="round"/><path d="M-86,1H70" stroke="#fffaf0" stroke-width="2" opacity=".550"/>', hx, hy + 3, 1, 1, 0, s.c.back);
      v = (s.L * 0.35 + i / 2 + id / 4) % 1;
      s.air.pic("z" + id + i, '<path d="M-5,-6H5L-5,6H5" fill="none" stroke="#5b3a1e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>', hx - 24 + 14 * v, hy - 50 - 24 * v, 0.6 + 0.6 * v, Math.sin(Math.PI * v), 0, s.c.fx);
    }
  }
  d.set = "cella";
  d.f = function (s) {
    var a = s.A;
    a.p.rot = -82;
    a.p.y = GY - 6;
    a.p.eyes = "shut";
    a.p.mouth = "smile";
    a.p.sh = 0;
    lay(s, a, 112, 0);
  };
  q.d = d;
  b = h.build;
  /* (nobody lies beside the other: a whole bed is between them) */
  h.build = function (c) { b(c); c.s.C.wide = 448 - c.s.A.wide; };
  f = h.frame;
  h.frame = function (c, tm, L, tt) {
    var s;
    f(c, tm, L, tt);
    s = c.s;
    lay(s, s.C, -106, 1);
    s.C.commit(L);
  };
  return h;
}

/* "cōpiam frūctūs damus": the sign for many lies on what is given, not on a face */
function onIt(h) {
  var f = h.frame;
  h.frame = function (c, tm, L, tt) {
    var s = c.s, b = s.B;
    f(c, tm, L, tt);
    s.signs.forEach(function (z) { if (b && z.e === b && !z.hand) { z.g.setAttribute("transform", "translate(" + (b.now[0] + 4) + " " + (b.now[1] + 7) + ") scale(" + Math.max(0.001, 0.95 * G.pop(tm, z.t0 + 0.12)) + ")"); } });
  };
  return h;
}

A.stage = function (W, J, en) {
  var h, why, t, is;
  /* each one: there are several of them (but one daughter: the word is singular) */
  if (W && W.some(function (x) { return x.lemma === "quisque" && x.r === "nom"; })) { W = W.map(function (x) { if (x.lemma !== "quisque") { return x; } x = copy(x); x.pl = true; return x; }); }
  h = W && J && J.l ? first(W, J, en) : null;
  if (h) { return h; }
  A.why = "";
  h = stage0(W, J, en);
  if (h || !J || !J.l || !W) { return h; }
  why = A.why;
  A.why = "";
  h = hail(W, J, en) || paged(W, J, en);
  if (h) { return h; }
  t = new Turn(W, J, en);
  t.stands();
  t.must();
  t.said();
  t.meant();
  t.counted();
  t.phrases();
  t.twice();
  t.thanks();
  t.seen();
  if (t.n) {
    J = { l: t.L, box: J.box };
    A.why = "";
    h = stage0(t.W, J, en);
    if (h && t.seems != null && h.model && h.model.d) {
      /* "beātus vidētur": he looks so; the sign has waves, for it need not be so */
      is = h.model.d.f;
      h.model.d = { f: function (s) {
        is(s);
        s.air.pic("eqseem", '<circle r="17" fill="#f3c659" stroke="' + K.C.LINE + '" stroke-width="2.200"/>' + K.S("M-8.500,-3.500Q-4.500,-8 0,-4.500T8.500,-5.500M-8.500,5.500Q-4.500,1 0,4.500T8.500,3.500", K.C.LINE, 3.6), s.eqx, A.Bits.GY - 66, G.u(s.q, 0, 0.35, G.E.back) * (1 + 0.05 * Math.sin(s.L * 3)), 1);
      } };
    }
    if (h) { return t.guest ? guest(h) : h.model && h.model.key === "give" && t.W.some(function (x) { return x.was; }) ? onIt(h) : h; }
    why = "again: " + A.why;
    A.why = "";
    h = paged(t.W, J, en);
    if (h) { return h; }
  }
  A.why = why;
  return null;
};
})(typeof window === "undefined" ? global : window);
