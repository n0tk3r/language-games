/* More sentences that act themselves out (2.47), part 21. */
(function (root) {
"use strict";
var A = root.Acts, Y = A && A.Play, N = A && A.Nest; if (!Y || !N || !A.read || !A.Cards) { return; }
var G = A.Stg, Lex = A.Lex, K = A.Cast, Q = A.Pic, T = A.Bits, X = Q.X, SIGN = Q.SIGN, stage0 = A.stage, FX = A.FX, E = G.E, u = G.u, n = K.n, S = K.S, GY = T.GY;
function low(w) { return String(w).toLowerCase().replace(/[.,!?;:“”"‘’]/g, ""); }
function copy(w) { var o = {}, k; for (k in w) { o[k] = w[k]; } return o; }
function plain(e) { return String(e || "").replace(/<[^>]*>/g, ""); }

/* one kind of sentence after the other: each function gives a scene, or null */
var KINDS = [];
/* the sentence read once more with a few words turned; its own words stay on the tags */
function again(V, L, box, W, en) {
  var h = stage0(V, { l: L, box: box || [] }, en);
  if (h && h.v && h.v[0]) { h.v[0].la = W.map(function (x) { return x.w; }).join(" ").replace(/[.!?]\s*$/, ""); }
  return h;
}
function links(J) { return J.l.map(function (l) { return l.slice(); }); }
function find(W, f) { var i; for (i = 0; i < W.length; i++) { if (f(W[i], i)) { return i; } } return -1; }
function verbs(W) { return W.map(function (x, i) { return x.r === "verb" ? i : -1; }).filter(function (i) { return i >= 0; }); }

/* ---- "Urbs quam vīdī clārior est": "quam" is the city once more, not "than" */
KINDS.push(function (W, J, en, e) {
  var q = find(W, function (x) { return low(x.w) === "quam" && (!x.r || x.lemma === "quī"); }), v = verbs(W), h = -1, s = -1, V, L, a, m;
  if (q < 0 || v.length !== 2 || !/\bwhich i\b/.test(e)) { return null; }
  J.l.forEach(function (l) { if (l[1] === q && l[2] === "adj") { h = l[0]; } if (l[1] === q && l[2] === "") { s = l[0]; } });
  if (h < 0 || s < 0 || W[h].r !== "nom" || W[s].r !== "verb") { return null; }
  m = v[0] === s ? v[1] : v[0];
  a = find(W, function (x, i) { return i !== h && x.r === "nom"; });
  if (a < 0 || W[m].lemma !== "sum") { return null; }
  V = W.map(copy);
  V[q].lemma = "quī";
  V[q].r = "acc";
  V[a].r = "pred";
  L = links(J).filter(function (l) { return l[1] !== a; }).concat([[m, a, ""]]);
  return again(V, L, [], W, en);
});

/* ---- "ad cēnam venit": to the laid table */
/* a dining room: a red wall with a garland, and a window to the evening */
function cut(x, y, w, h, f, more) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + (more || "") + "/>"; }
A.Sets.SET.triclinium = function () {
  var q = "", g = "", i, x;
  for (i = -7; i <= 7; i++) { q += "M" + (i * 56) + ",170L" + (i * 92) + ",252"; }
  for (i = -4; i < 4; i++) {
    x = i * 96;
    g += S("M" + x + ",30Q" + (x + 48) + ",62 " + (x + 96) + ",30", "#6d8f4a", 6) + S("M" + (x + 8) + ",36Q" + (x + 48) + ",62 " + (x + 88) + ",36", "#8fb068", 2.6, 0.9) +
      '<circle cx="' + (x + 48) + '" cy="46" r="4.500" fill="#e2a93c"/><circle cx="' + x + '" cy="30" r="5.500" fill="#e2a93c"/>';
  }
  return cut(-400, -10, 800, 190, "#d98a6a") + cut(-400, 118, 800, 54, "#b5563c") + cut(-400, 115, 800, 4, "#e2b45c") + cut(-400, 0, 800, 12, "#f0dcb4") + cut(-400, 12, 800, 3, "#b98a54") +
    [-330, -204, 204, 330].map(function (x) { return cut(x - 9, 14, 18, 158, "#f3e4c4") + cut(x - 13, 14, 26, 7, "#e2cda0") + cut(x - 13, 164, 26, 8, "#e2cda0"); }).join("") + g +
    cut(-36, 66, 72, 44, "#8a5a30", ' rx="3"') + cut(-31, 71, 62, 34, "#f6b76f") + K.P("#8e6a63", "M-31,96Q-10,86 8,94Q20,88 31,93V105H-31Z", 0.1) + cut(-1.5, 71, 3, 34, "#8a5a30") +
    A.Sets.ground(170, "#dcb983", "#bb8c54", 0) + S(q + "M-400,190H400M-400,214H400M-400,240H400", "#94683a", 1.3, 0.4);
};
Lex.PLACE["@cēna"] = ["triclinium", "cena"];
KINDS.push(function (W, J, en, e) {
  var c = find(W, function (x) { return x.lemma === "cēna" && x.r === "acc"; }), v = verbs(W), V;
  if (c < 1 || low(W[c - 1].w) !== "ad" || v.length !== 1 || W[v[0]].lemma !== "veniō" || !/\bto dinner\b/.test(e)) { return null; }
  V = W.map(copy);
  V[c].lemma = "@cēna";
  V[c].job = "to";
  return again(V, links(J), J.box, W, en);
});

/* ---- "Quiddam videō": something is there under a cloth, and only the one who speaks knows what */
X.quiddam = X.quiddam || [K.P("#7d6138", "M-27,0V-9H27V0Z", 1.8) + K.S("M-21,-4.500H21", "#5b4327", 1.4) +
  K.P("#e9dcc0", "M-31,-6C-25,-12 -25,-26 -20,-38C-16,-49 -9,-46 -4,-52C1,-58 9,-55 12,-48C20,-46 23,-36 24,-26C25,-16 27,-11 31,-6C26,-2 22,-8 17,-5C12,-2 8,-7 3,-4.500C-2,-2 -6,-7 -12,-4.500C-18,-2 -24,-2 -31,-6Z", 2) +
  K.S("M-15,-36C-17,-26 -18,-17 -22,-10M-3,-49C-4,-40 -9,-36 -8,-22M11,-46C10,-38 16,-30 17,-12M3,-22C3,-16 1,-12 2,-8", "#b9a987", 1.8) +
  '<text x="3" y="-22" text-anchor="middle" font-size="25" font-weight="800" fill="#8e2a25" font-family="Georgia,serif">?</text>', 66, 58, 0];
Lex.THING["@quiddam"] = "quiddam g n";
KINDS.push(function (W, J, en) {
  var c = find(W, function (x) { return x.lemma === "quīdam" && x.r === "acc" && low(x.w) === "quiddam"; }), V;
  if (c < 0 || verbs(W).length !== 1 || J.l.some(function (l) { return l[1] === c && l[2] === "adj"; })) { return null; }
  V = W.map(copy);
  V[c].lemma = "@quiddam";
  V[c].pl = false;
  return again(V, links(J), J.box, W, en);
});

/* ---- "Quis est sapientior Cicerōne?" */
KINDS.push(function (W, J, en) {
  var k = find(W, function (x) { return x.r === "abl"; }), c = -1, V;
  if (k < 0 || W.length !== 4 || !W.some(function (x) { return x.lemma === "quis" && x.r === "nom"; }) || !W.some(function (x) { return x.r === "verb" && x.lemma === "sum"; })) { return null; }
  J.l.forEach(function (l) { if (l[1] === k) { c = l[0]; } });
  if (c < 0 || !/ior$/.test(low(W[c].w))) { return null; }
  V = W.map(copy);
  V[k].r = "compar";
  return again(V, links(J), J.box, W, en);
});

/* once more after the older stage has drawn: what they do when the thing in the cloud is crossed out */
function after(h, f) {
  var f0 = h.frame;
  h.frame = function (c, t, L, tt) {
    f0(c, t, L, tt);
    if (c.s && c.s.A && c.s.A.folk) { f(c.s, L); c.s.A.commit(L); }
  };
  return h;
}
/* they walk off, and wave: small enough for the cloud */
FX["@go off"] = { set: "via", pos: [-76, -150], walk: true, f: function (s) {
  var a = s.A, x0 = s.denied ? -76 : a.x, g = u(s.q, 0.1, 1.7), x = x0 + (s.denied ? 164 : 128) * g;
  if (!a.folk) { return; }
  a.p.x = x;
  if (g > 0 && g < 1) { a.walk(x - x0, 1); }
  a.p.n = [-22, -74 + 5 * Math.sin(s.L * 9)];
  a.p.nb = -1;
  a.p.look = [-0.6 * (1 - g), 0];
  s.air.dust(g > 0.02 && g < 0.98 ? 0.7 : 0, x - 14, GY + 2, -1);
} };
/* somebody has asked, and they give the answer */
var KNOWN = [-1, 0].map(function (i) { return '<g transform="translate(' + (i * 20) + ' 19) scale(.62)">' + S("M-10,0L-3,7L11,-8", "#fffaf0", 9) + S("M-10,0L-3,7L11,-8", "#3f7a3c", 5) + "</g>"; }).join("") +
  '<g transform="translate(20 0)">' + S("M-10,-10L10,10M10,-10L-10,10", K.C.LINE, 6.5) + S("M-10,-10L10,10M10,-10L-10,10", "#c1272d", 4) + "</g>";
var TICK = [S("M-11,0L-3,8L12,-9", "#3f7a3c", 5.5), 58, 26, 26];
FX["@answer"] = { pos: [-74, 90], f: function (s) {
  var a = s.A, v = u(s.q, 0, 0.3), h;
  if (!a.folk) { return; }
  /* (a gray figure whom no word names) */
  if (!s.asker) { h = K.grp(s.c.fig); s.c.fig.insertBefore(h, s.c.fig.firstChild); s.asker = T.make(h, { kind: "folk", who: ["umbra"], num: 1, adj: [] }); }
  h = s.asker;
  h.x = 158;
  h.f = -1;
  h.p = { mouth: s.q < 0 ? "o" : "smile", look: [0.8, 0], F: [22, -50] };
  h.commit(s.L);
  s.air.say("asked", u(s.t, 0.55, 0.9, E.back), 138, GY - 74, -1, "?");
  a.p.look = [0.8, -0.2 * (1 - v)];
  a.p.browY = 3 * (1 - v);
  a.p.F = T.mix2([15.5, -23], [22, -76 + 3 * Math.sin(s.L * 5)], v);
  a.p.mouth = v > 0.3 ? s.q < 1.6 ? (Math.sin(s.L * 9) > -0.2 ? "open" : "o") : "open" : "flat";
  if (s.q > 1.6) { a.p.eyes = "happy"; }
  a.commit(s.L);
  a.done = true;
  h = a.pt(16, -72);
  s.air.say("told", u(s.q, 0.2, 0.6, E.back), h[0] + 6, h[1] + 2, 1, "", TICK);
} };
/* the stars stand high, and they look up to them */
FX["@look up"] = { f: function (s) {
  if (s.B && !s.B.folk) { s.B.lift = 42; }
  FX.see.f(s);
  s.A.p.look = [0.8, -0.7];
} };
/* silent, at the left of the small cloud: the cross leaves the faces free */
FX["@silent"] = { f: function (s) {
  if (s.denied && s.A.folk) { s.A.x = s.A.p.x = -84; }
  FX.hush.f(s);
} };
/* the road is there at once, no bush stood before it */
FX["@find way"] = { f: function (s) {
  FX.find.f(s);
  s.air.pic("bush", "", 0, 0, 1, 0, 0, s.c.front);
} };
/* the evening comes up where it stays */
FX["@evening"] = { pos: [0, 100], f: function (s) {
  var a = s.A, g = u(s.t, s.go, s.V + 0.6, E.sine);
  if (a.folk) { return; }
  a.stand(s, a.x, 1);
  a.at(a.x, a.now[1] + 46 * (1 - g), 0.3 + 0.7 * g, 0, g);
} };
/* two of the three he knows, the third he does not */
FX["@not all"] = { cloud: true, f: function (s) {
  var a = s.A, b = s.B, v = u(s.q, 0, 0.3), h;
  if (!a.folk || !b) { return; }
  a.p.F = T.mix2([15.5, -23], [9, -54], v);
  a.p.browY = 3 * v;
  a.p.look = [0.6, -0.8 * v];
  a.p.head = -5 * v;
  a.p.mouth = "flat";
  a.commit(s.L);
  a.done = true;
  h = a.top();
  s.air.think("know", u(s.q, 0, 0.35, E.back), h[0] + 8, h[1], a.f, T.pic(b), KNOWN);
} };
/* they stand together in one ring, while the sun goes over */
FX["@together"] = { f: function (s) {
  var a = s.A, c = s.C, v = u(s.q, 0, 0.35), g = Math.max(0, Math.min(1, (s.tt - s.V) / 3.2)), h = Math.PI * (1 - g), x0, x1, x;
  if (!a.folk || !c) { return; }
  a.p.mouth = "open";
  a.p.F = T.mix2([15.5, -23], [22, -74 + 4 * Math.sin(s.L * 7)], v);
  a.p.n = T.mix2([-16, -23], [-20, -38], v);
  a.p.nb = -1;
  if (s.q > 1) { a.p.eyes = "happy"; }
  x1 = a.x + a.wide / 2;
  x0 = a.x - (a.wide + c.wide) / 2 + 6 - c.wide / 2;
  x = (x0 + x1) / 2;
  s.air.pic("ring", '<ellipse rx="' + n((x1 - x0) / 2 + 12) + '" ry="13" fill="#fff3b0" fill-opacity=".45" stroke="#c1272d" stroke-width="3" stroke-dasharray="9 7" stroke-linecap="round"/>', x, GY + 1, v, 1, 0, s.c.marks);
  s.air.pic("sunway", X.dies[0], x + 172 * Math.cos(h), GY - 74 - 58 * Math.sin(h), 0.72 * v, 1, s.L * 14, s.c.back);
  s.air.pic("dear", G.HEART ? '<path d="' + G.HEART + '" fill="#e2584f" stroke="#7b181d" stroke-width="1.200"/>' : "", (x0 + c.wide + x1 - a.wide) / 2, GY - 128 + 2 * Math.sin(s.L * 2), 2 * u(s.q, 0.5, 0.9, E.back), 1);
} };

/* ---- let us, let them: "Nunc stēllās videāmus", "Amīcī, nē discēdāmus", "Nē discipulī taceant" */
KINDS.push(function (W, J, en, e) {
  var v = verbs(W), f, V, ne, L = links(J), a, h;
  if (v.length !== 1 || (J.box || []).length || !/\blet\b/.test(e)) { return null; }
  v = v[0];
  if (!/^(discēdō|taceō|videō|respondeō|sum)$/.test(W[v].lemma) || W[v].lemma === "sum" && !W.some(function (x, i) { return x.r === "abl" && i && low(W[i - 1].w) === "cum"; })) { return null; }
  f = (A.forms(W[v].lemma, low(W[v].w)) || []).filter(function (x) { return x.sub === "pr"; })[0];
  if (!f) { return null; }
  V = W.map(copy);
  V[v].form = { t: "fu", p: f.p, pass: f.pass };
  V[v].let = true;
  V[v].tag = "";
  ne = find(W, function (x) { return low(x.w) === "nē" && !x.r; });
  if (ne >= 0) { V[ne].lemma = "nōn"; }
  a = find(W, function (x) { return x.r === "voc"; });
  if (a >= 0) { V[a].aside = W[a].lemma === "amīcus" ? "@amici" : ""; if (!L.some(function (l) { return l[1] === a; })) { L.push([v, a, ""]); } }
  /* "cum amīcīs sīmus": they and we */
  if (W[v].lemma === "sum") { V[v].deed = "@together"; }
  /* (the stars are out: no sun beside "nunc") */
  if (W[v].lemma === "videō" && W.some(function (x) { return x.lemma === "stēlla" && x.r === "acc"; })) {
    V[v].deed = "@look up";
    V.forEach(function (x) { if (x.lemma === "nunc" && !x.r) { x.sign = ""; } });
  }
  if (W[v].lemma === "taceō" && ne >= 0) { V[v].deed = "@silent"; }
  if (W[v].lemma === "respondeō" && !L.length) { V[v].deed = "@answer"; }
  if (W[v].lemma === "discēdō" && ne >= 0) { V[v].deed = "@go off"; }
  h = again(V, L, [], W, en);
  if (h && ne >= 0 && h.model && !h.model.pat) {
    after(h, function (s, L) {
      var z = u(s.q, 1.9, 2.2), p = s.A.p, m;
      if (z <= 0) { return; }
      p.eyes = "open";
      p.look = [0.5, 0];
      if (W[v].lemma === "taceō") {
        /* not silent: they talk */
        p.mouth = Math.sin(L * 9) > -0.2 ? "open" : "o";
        p.F = T.mix2([15.5, -23], [26, -50 + 4 * Math.sin(L * 5)], z);
        s.A.commit(L);
        m = s.A.pt(16, -66);
        s.air.waves("snd", z, m[0] + 8, m[1] + 10, 1);
      } else {
        /* they stay, and are glad of it */
        p.mouth = "smile";
        p.F = T.mix2([15.5, -23], [20, -40], z);
      }
    });
  }
  return h;
});

/* ---- "Stēllās quaerunt ut viam inveniant": they look for them, they ask nobody */
/* the way, and the two stars that stand over it */
X.viastellae = [K.P("#efe0bd", "M-50,-4C-14,-10 22,-15 13,-25C4,-33 -22,-34 -13,-46C-9,-51 0,-53 6,-55L15,-53C9,-49 5,-46 10,-42C19,-36 56,-36 56,-20C56,-10 32,-5 16,-4Z", 2.2) +
  S("M-14,-7C10,-10 35,-13 35,-21C34,-30 2,-32 -1,-43", "#b9975c", 2, 0.9) + K.P("#e9e0cb", "M-42,-12V-31C-42,-38 -28,-38 -28,-31V-12Z", 1.8) + S("M-38.500,-27H-31.500M-38.500,-21H-31.500", "#8f8468", 1.6) +
  [[-18, -74, 14], [24, -78, 16]].map(function (z) { return '<path d="' + K.star(z[0], z[1], z[2], z[2] * 0.42, 5) + '" fill="#ffd75e" stroke="' + K.C.LINE + '" stroke-width="1.800" stroke-linejoin="round"/>'; }).join(""), 108, 94, 0];
Lex.THING["@via stēllārum"] = "viastellae g";
Lex.VERB["@quaerō"] = { c: 3, s: "quaer", f: "quaesīv", q: "quaesīt", deed: "seek" };
KINDS.push(function (W, J, en, e) {
  var i = find(W, function (x) { return x.lemma === "quaerō" && x.r === "verb"; }), V;
  if (i < 0 || !/\blooks? for\b/.test(e) || !W.some(function (x) { return low(x.w) === "ut"; })) { return null; }
  V = W.map(copy);
  V[i].lemma = "@quaerō";
  V.forEach(function (x) { if (x.lemma === "via" && x.r === "acc") { x.lemma = "@via stēllārum"; } if (x.lemma === "inveniō") { x.deed = "@find way"; } });
  return again(V, links(J), J.box, W, en);
});

/* ---- "Ut putās, vesper venit" */
Lex.VERB["@putō"] = { c: 1, s: "put", f: "putāv", q: "putāt", deed: "@think so" };
/* what he thinks is what comes: the same evening in his cloud */
FX["@think so"] = { f: function (s) {
  var a = s.A, v = u(s.q, 0, 0.3), h;
  if (!a.folk) { return; }
  a.p.F = T.mix2([15.5, -23], [9, -54], v);
  a.p.n = T.mix2([-16, -23], [6, -36], v);
  a.p.look = [0.5, -0.9 * v];
  a.p.head = -5 * v;
  a.p.mouth = "smile";
  a.commit(s.L);
  a.done = true;
  h = a.top();
  s.air.think("think", u(s.q, 0, 0.35, E.back), h[0] + 6, h[1], a.f, X.vesper);
} };
KINDS.push(function (W, J, en, e) {
  var i = find(W, function (x) { return x.lemma === "putō" && x.r === "verb"; }), V;
  if (i < 1 || low(W[i - 1].w) !== "ut" || !/^as\b/.test(e)) { return null; }
  V = W.map(copy);
  V[i].lemma = "@putō";
  V.forEach(function (x, k) { if (x.lemma === "veniō" && J.l.some(function (l) { return l[0] === k && W[l[1]].lemma === "vesper"; })) { x.deed = "@evening"; } });
  return again(V, links(J), J.box, W, en);
});

/* ---- "Nē magister quidem omnia scit": the two small words stand around him, and one thing he does not know */
Lex.VERB["@sciō"] = { c: 4, s: "sc", f: "scīv", q: "scīt", deed: "@not all" };
KINDS.push(function (W, J, en) {
  var a = find(W, function (x) { return x.lemma === "nē... quidem" && low(x.w) === "nē"; }), v = find(W, function (x) { return x.r === "verb"; }), V;
  if (a < 0 || !W[a + 2] || low(W[a + 2].w) !== "quidem" || W[a + 1].r !== "nom" || v < 0 || W[v].lemma !== "sciō" || W.length !== 5 || !W.some(function (x) { return low(x.w) === "omnia" && x.r === "acc"; })) { return null; }
  V = W.map(copy);
  V[a].mute = V[a + 2].mute = true;
  V[a + 1].w = [a, a + 1, a + 2].map(function (i) { return W[i].w; }).join(" ");
  V[v].lemma = "@sciō";
  return again(V, links(J), J.box, W, en);
});

A.stage = function (W, J, en) {
  var h = stage0(W, J, en), why = A.why, i;
  if (h || !W || !J || !J.l) { return h; }
  for (i = 0; i < KINDS.length; i++) {
    h = KINDS[i](W, J, en, plain(en).toLowerCase());
    if (h) { return h; }
  }
  A.why = why;
  return null;
};
void G; void Lex; void K; void T; void X; void SIGN; void low; void copy;
})(typeof window === "undefined" ? global : window);
