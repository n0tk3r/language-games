/* Case Detective: the stage that puts a sentence together (see deeds.js): who stands where, the name plates, the ribbon of
   the genitive, the signs of the adjectives, the old photograph and the sketch. */
(function (root) {
"use strict";
var A = root.Acts; if (!A || !A.Bits || !A.FX) { return; }
var K = A.Cast, G = A.Stg, B = A.Sets, Pic = A.Pic, X = Pic.X, SIGN = Pic.SIGN, T = A.Bits, FX = A.FX, WHO = K.WHO, el = K.el, grp = K.grp, n = K.n, P = K.P,
  Sv = K.S, C = K.C, E = G.E, u = G.u, mix = G.mix, LINE = C.LINE, GY = T.GY, PY = T.PY, clamp = T.clamp, LEXA = A.Lex.ADJ, PLACE = A.Lex.PLACE;
var ROMANS = /^(rex|regina|consul|civis|cicero|caesar|iudex|tyrannus|dux|sacerdos)/;
function clean(t) { return String(t).replace(/[.,!?;:“”]/g, ""); }
function hash(t) { var h = 7, i; for (i = 0; i < t.length; i++) { h = (h * 31 + t.charCodeAt(i)) % 9973; } return h; }
/* the sign and the look of an adjective */
var SIZE = { big: "big", huge: "big", small: "small", long: "longer", short: "shorter", tall: "tall", many: "many", few: "few", other: "other", some: "some",
    same: "same", self: "self", all: "all", o1: "o1", o2: "o2", o3: "o3" };
/* a comparative has an arrow, a superlative rays */
function badge(sign, deg) {
  return SIGN[sign] + (deg === 2 ? Sv("M-13,-10L-18,-13M13,-10L18,-13M0,-16V-22", "#e2a93c", 2.6) : deg === 1 ?
    '<path d="M8,-15L13,-21L18,-15M13,-21V-11" fill="none" stroke="' + C.REDD + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' : "");
}
function trait(lem, deg) {
  var q = LEXA[lem] || "", m = /^\+(\S+)(?: (\S+))?/.exec(q);
  if (m) { return { sign: SIGN[m[1]] ? m[1] : "", face: m[2] || "", deg: deg }; }
  /* ("prior" is the former one, not number one) */
  return { sign: q === "o1" && deg ? "" : SIZE[q] || "", size: q, face: "", deg: deg };
}
function faceOf(p, f, x) {
  if (x < 0.4) { return; }
  if (f === "happy") { p.eyes = p.eyes || "open"; p.mouth = p.mouth || "open"; p.blush = 0.85; }
  if (f === "sad") { p.mouth = p.mouth && p.mouth !== "smile" ? p.mouth : "frown"; p.brow = p.brow || -14; }
  if (f === "bad") { p.brow = p.brow || 14; p.mouth = p.mouth && p.mouth !== "smile" ? p.mouth : "flat"; }
  if (f === "firm") { p.brow = p.brow || 6; }
}

A.stage = function (words, joins, en) {
  var m = A.read(words, joins, en), sc;
  if (!m) {
    /* two clauses: the second one is a play inside the first (nest.js) */
    sc = A.nest && joins && (joins.l || []).some(function (l) { return l[2] === "cl"; }) ? A.nest(words, joins, en) : null;
    /* and what neither of them can show has two panels side by side (pair.js) */
    return sc || (A.pair && joins && joins.l ? A.pair(words, joins, en) : null);
  }
  sc = model(m, words, en);
  return sc ? scene(sc, en) : null;
};
/* "To whom did she promise it?": the English says that it is a woman */
function she(V, en) {
  en = String(en || "").replace(/<[^>]*>/g, "");
  return V.p === 3 && (/^\W*she\b/i.test(en) || /\bshe\b/i.test(en) && !/\bhe\b/i.test(en));
}
/* who acts, who is acted on, and which deed it is */
function model(m, words, en) {
  var V = m.verb, d, key, sc;
  /* "ducī pārent", "mihi placet": he whom it is done to stands in the dative */
  if ((A.Lex.VERB[V.lem] || {}).dat && m.D && !m.O && !m.about && !V.pass) { m.O = m.D; m.D = null; }
  key = V.deed;
  if (key === "become") { key = m.P ? "be" : "happen"; }
  if (!/^(be|lack|nest)$/.test(key) && !FX[key]) { A.why = "deed " + key; return null; }
  if (key === "wage" && !(m.O && m.O.art === "bellum") && !(V.pass && m.S && m.S.art === "bellum")) {
    if (V.pass || !m.O || m.O.kind !== "thing" || m.O.flag !== "h") { A.why = "wage"; return null; }
    key = "carry";
  }
  if (key === "carry" && m.D && m.D.kind === "folk") { key = "give"; }
  if (key === "carry" && (V.pass ? m.S : m.O || {}).kind === "folk") { A.why = "carry a person"; return null; }
  if (key === "open" && !(m.S && m.S.art === "porta")) { A.why = "open what"; return null; }
  if (m.ask && key === "be") { A.why = "question"; return null; }
  if (V.imp && /^(be|well|greet)$/.test(key)) { A.why = "a wish"; return null; }
  if (key === "be" && !m.P && !m.at) { A.why = "be without"; return null; }
  if (key === "make" && m.O && m.O.kind === "folk") { A.why = "make a person"; return null; }
  if (key === "dodge" && (V.pass ? m.S : m.O || {}).kind === "folk") { A.why = "nobody is seen avoiding"; return null; }
  if (key === "fall" && m.from && m.to) { A.why = "from and to"; return null; }
  if (key === "lie" && m.S && /^(equus|animal)$/.test(m.S.art)) { A.why = "it would stand"; return null; }
  if (key === "recite" && (V.pass ? !m.S || m.S.kind !== "thing" : m.O && m.O.kind === "folk")) { A.why = "recite a person"; return null; }
  if (m.at && m.at.lem === "flūmen" && m.S && m.S.art === "navis") { A.why = "ships on a river"; return null; }
  if (key === "leave2" && m.no != null) { A.why = "not leaving"; return null; }
  if (key === "come" && m.T && m.T.art === "navis") { key = "sail"; m.ship = m.T; m.T = null; }
  /* who acts: in the passive the subject is acted on */
  var act = m.S, pat = m.O || m.about, rec = m.D, tool = m.T, hid = false;
  if (V.pass) {
    pat = m.S;
    act = m.A || (tool ? tool : null);
    if (act === tool) { tool = null; }
    if (!act) { act = { kind: "folk", who: ["umbra"], num: 1, adj: [], all: [], hid: true }; hid = true; }
    if (m.A && m.A.kind === "folk") { m.A.agent = true; }
  }
  if (!act) {
    /* the ending alone says who */
    act = { kind: "folk", num: V.p > 3 ? 2 : 1, adj: [], all: [], end: true, who: V.p === 1 || V.p === 4 ? ["ego", "ego2"] : V.p === 2 || V.p === 5 ?
      ["tu", "tu2"] : she(V, en) ? ["illa", "illa2"] : ["ille", "ille2"] };
  }
  if (V.pass && !pat) {
    pat = { kind: "folk", num: V.p > 3 ? 2 : 1, adj: [], all: [], end: true, who: V.p === 1 || V.p === 4 ? ["ego", "ego2"] : V.p === 2 || V.p === 5 ?
      ["tu", "tu2"] : she(V, en) ? ["illa", "illa2"] : ["ille", "ille2"] };
  }
  if (tool && (tool.kind !== "thing")) { A.why = "tool"; return null; }
  if (act.kind === "self" || (pat && pat.kind === "self" && act.kind !== "folk")) { A.why = "self"; return null; }
  d = key === "be" ? { f: m.K ? than : be } : key === "lack" ? { f: be } : FX[key];
  return { m: m, V: V, d: d, act: act, pat: pat, rec: rec, tool: tool, hid: hid, key: key, words: words };
}

/* ---------- sum: an equals sign. A quality comes over as a sign; a new role is put on like clothes */
function be(s) {
  var a = s.A, r = s.R, v = w0(s, 0, 0.35, E.back), g = w0(s, 0.7, 1.35), x, y, q, t;
  if (!a.folk) { a.stand(s, a.x, s.in(a)); }
  if (!r) { if (a.folk) { a.p.F = T.mix2([15.5, -23], [22, -76 + 4 * Math.sin(s.L * 8)], w0(s, 0, 0.3)); a.p.mouth = "open"; } where(s); return; }
  s.air.pic("eq", '<circle r="17" fill="#f3c659" stroke="' + LINE + '" stroke-width="2.200"/>' +
    /* "rēx fit": he turns into one */
    (s.turn ? Sv("M-9,0H7M0,-7.500L8.500,0L0,7.500", LINE, 3.8) : s.neg ? Sv("M-7.500,-4.500H7.500M-7.500,4.500H7.500M5,-11L-5,11", s.neg ? "#b3202a" : LINE, 3.6) :
    Sv("M-7.500,-4.500H7.500M-7.500,4.500H7.500", LINE, 3.8)), s.eqx, GY - 66, v * (1 + 0.05 * Math.sin(s.L * 3)), 1);
  if (r.sign) {
    /* a quality */
    x = s.rx;
    y = GY - 66;
    s.air.pic("qual", '<g transform="scale(2.300)">' + badge(r.sign, r.deg === 1 ? 1 : 0) + "</g>", x, y + 2 * Math.sin(s.L * 1.8), s.pop(s.cP), 1);
    if (r.deg === 2) { s.air.pic("most", Sv("M-36,-20L-43,-25M36,-20L43,-25M0,-36V-44M-22,-30L-27,-38M22,-30L27,-38", "#e2a93c", 3.6), x, y, s.pop(s.cP), 1); }
    if (s.neg) { if (a.folk) { a.p.head = 9 * Math.sin((s.q - 0.4) * 9) * w0(s, 0.4, 0.5) * (1 - w0(s, 1.5, 1.8)); } return; }
    t = a.folk ? [a.x + a.wide / 2 + 6, GY - 92] : [a.now[0] + Math.min(46, a.w / 2 + 6), a.top()[1] + 8 + 28 * signs(s, a)];
    s.air.pic("came", badge(r.sign, r.deg), mix(x, t[0], g), mix(y, t[1], g) - 34 * 4 * g * (1 - g), mix(2.3, 1.15, g), g > 0.01 ? 1 : 0);
    s.air.burst("glad", s.V + 1.35, t[0], t[1]);
    if (a.folk) {
      faceOf(a.p, r.face, w0(s, 1.1, 1.4));
      if (r.face === "happy") { a.p.eyes = s.q > 1.3 ? "happy" : "open"; a.p.sky = T.hop(s.t, s.V + 1.35, 9); }
      if (r.size === "big" || r.size === "huge" || r.size === "tall") { a.p.s = 1 + 0.2 * w0(s, 1, 1.5, E.back); }
      if (r.size === "small") { a.p.s = 1 - 0.25 * w0(s, 1, 1.5, E.back); }
    } else {
      q = w0(s, 1, 1.5, E.back);
      var z = r.size === "big" || r.size === "huge" ? 1 + (r.deg === 2 ? 0.45 : 0.28) * q : r.size === "small" ? 1 - 0.3 * q : 1;
      if (r.size === "long") { a.sx = 1 + 0.4 * q; }
      if (r.size === "short") { a.sx = 1 - 0.35 * q; }
      a.at(a.now[0], a.now[1], a.now[2] * z);
    }
    return;
  }
  if (r.suit) {
    /* somebody is somebody: the same face a second time, in the clothes of the role */
    r.suit.x = r.both.x = s.rx;
    r.suit.p.mouth = "smile";
    r.suit.show(s.neg ? s.pop(s.cP) * 0.85 : s.q > 1.3 ? 0 : s.pop(s.cP));
    r.suit.commit(s.L);
    if (s.neg) { r.both.show(0); a.p.head = 9 * Math.sin((s.q - 0.4) * 9) * w0(s, 0.4, 0.5) * (1 - w0(s, 1.5, 1.8)); return; }
    /* a shadow of him runs through the sign and puts them on */
    g = w0(s, 0.45, 1.25, E.io);
    r.go.show(g > 0.01 && g < 0.995 ? 0.8 : 0);
    r.go.p.x = mix(a.x, s.rx, g);
    r.go.f = 1;
    r.go.p.mouth = "open";
    r.go.p.sky = 0;
    if (g > 0 && g < 1) { r.go.walk(s.rx - a.x > 0 ? (s.rx - a.x) * g : 0, 1); }
    r.go.commit(s.L);
    r.both.show(s.q > 1.3 ? 1 : 0);
    if (s.q > 1.3) { T.happy(r.both.p, 1); }
    r.both.p.F = [22, -76 + 4 * Math.sin(s.L * 7)];
    r.both.p.sky = T.hop(s.t, s.V + 1.3, 10);
    r.both.commit(s.L);
    a.p.F = T.mix2([15.5, -23], [24, -50], w0(s, 1.3, 1.6));
    if (s.q > 1.3) { a.p.eyes = "happy"; a.p.mouth = "open"; }
    s.air.burst("glad", s.V + 1.25, s.rx, GY - 120);
    return;
  }
  if (r.ent) {
    if (!r.ent.folk) { r.ent.stand(s, s.rx, s.in(r.ent)); } else { r.ent.p.mouth = "smile"; }
    s.air.burst("glad", s.V + 0.5, s.rx, r.ent.folk ? GY - 122 : r.ent.top()[1]);
    s.air.burst("glad2", s.V + 0.5, a.x, a.folk ? GY - 122 : a.top()[1]);
  }
}
/* "ubi sint": where? A pin with a question mark stands beside them; "ibi": there, a pin with a dot */
function where(s) {
  var m = s.play && s.play.m, a = s.A, x;
  if (!m || !m.at || !/^[ui]bi$/.test(m.at.lem)) { return; }
  x = a.x + (a.wide || a.w) / 2 + 30;
  s.span = [a.x - (a.wide || a.w) / 2 - 6, x + 26, 0];
  s.air.pic("ring", '<ellipse rx="22" ry="6" fill="none" stroke="' + C.REDD + '" stroke-width="2.600" stroke-dasharray="5 5"/>', x, GY + 2, 1, w0(s, 0, 0.3), 0,
    s.c.marks);
  s.air.pic("pin", P("#c1272d", "M0,0C-4,-15 -21,-27 -21,-46A21,21 0 0 1 21,-46C21,-27 4,-15 0,0Z", 2.2) + '<circle cy="-46" r="14.500" fill="#fffaf0" stroke="' +
    LINE + '" stroke-width="1.800"/>' + (m.at.lem === "ibi" ? '<circle cy="-46" r="6.500" fill="' + C.REDD + '"/>' :
      Sv("M-5.500,-50C-6,-57.500 6.500,-57.500 6,-50C5.500,-46 0,-46 0,-41.500M0,-36.500V-36.400", C.REDD, 3.6)), x,
    GY + 1 - 24 * (1 - w0(s, 0, 0.35, E.back)) - 3 * Math.abs(Math.sin(s.L * 2.4)), 1.12, w0(s, 0, 0.15), 0, s.c.front);
}
/* how many signs somebody or something has already */
function signs(s, e) { return s.signs.filter(function (g) { return g.e === e && !g.hand; }).length; }
function w0(s, a, b, e) { return u(s.q, a, b, e); }

/* "fortior quam mīles", "patre maior", "patrī similis": the two side by side. What grows is really larger; everything else
   stands one step higher; what is like has the same sign on both sides */
function than(s) {
  var a = s.A, k = s.K, r = s.R, v = w0(s, 0, 0.35, E.back), g = w0(s, 0.45, 1.05, E.back), z, x = 0, y = GY - 74, same = /^(similis|dissimilis)$/.test(s.like),
    dear = s.like === "cārus", tow = !same && !dear && k.o.r === "dat", up = same || dear || r.size ? 0 : 1;
  function put(e, lift, sz) {
    if (e.folk) {
      if (lift) { e.p.y = GY - lift; }
      e.p.s = (e.p.s || 1) * sz;
      return;
    }
    e.stand(s, e.x, s.in(e));
    e.at(e.now[0], e.now[1] - lift, e.now[2] * sz);
  }
  if (tow) {
    /* "useful to all", "angry at her sons": it goes from the one to the other */
    put(a, 0, 1);
    put(k, 0, 1);
    x = r.face === "bad";
    s.air.pic("qual", '<g transform="scale(1.900)">' + badge(r.sign, r.deg) + "</g>", mix(a.x, 0, w0(s, 0, 0.5)), y - 30 * Math.sin(Math.PI * w0(s, 0, 0.5)), s.pop(s.V - 0.1), 1);
    z = w0(s, 0.5, 1.1);
    s.air.pic("la", Sv("M-28,0H" + n(-Math.max(29, a.x < -60 ? -a.x - (a.wide || a.w) / 2 - 8 : 29)) + "M28,0H" + n(28 + Math.max(1, (k.x - (k.wide || k.w) / 2 - 38) * z)), x ? C.REDD : LINE, 3.4) +
      P(x ? C.REDD : LINE, "M" + n(28 + Math.max(1, (k.x - (k.wide || k.w) / 2 - 38) * z)) + ",-6l9,6l-9,6Z", 1), 0, y, 1, z > 0.02 ? 1 : 0);
    if (a.folk) { faceOf(a.p, r.face, w0(s, 0, 0.3)); if (!x) { a.p.mouth = "open"; a.p.F = T.mix2([15.5, -23], [24, -56], w0(s, 0, 0.3)); } }
    if (k.folk && z > 0.9) { k.p.mouth = x ? "o" : "open"; if (x) { k.p.brow = -14; k.p.eyes = "wide"; } else { k.p.eyes = "happy"; k.p.F = [22, -76 + 4 * Math.sin(s.L * 8)]; } }
    if (!x) { s.air.burst("glad", s.V + 1.1, k.x, k.folk ? GY - 122 : k.top()[1]); }
    return;
  }
  z = r.size === "big" || r.size === "huge" ? 1 : r.size === "small" || r.size === "short" ? -1 : r.size === "long" || r.size === "tall" ? 1 : 0;
  s.air.pic("qual", '<g transform="scale(1.900)">' + badge(r.sign, r.deg === 2 ? 2 : 0) + "</g>", x, y + 2 * Math.sin(s.L * 1.8),
    s.pop(s.cP) * (1 + 0.16 * v * (1 - w0(s, 0.35, 0.7))), 1);
  if (same || dear) {
    put(a, 0, 1);
    put(k, 0, 1);
    if (dear) {
      s.air.pic("came", SIGN.carus, mix(k.x, a.x, g), GY - 104 - 26 * 4 * g * (1 - g), 1.25, g > 0.01 ? 1 : 0);
      if (a.folk) { a.p.blush = 0.8 * g; a.p.mouth = g > 0.8 ? "open" : "smile"; }
      if (k.folk) { k.p.F = T.mix2([15.5, -23], [26, -58], v); k.p.blush = 0.8; k.p.mouth = "open"; }
      return;
    }
    s.air.pic("la", Sv("M-30,0H-52M30,0H52", LINE, 3.4), x, y, 1, w0(s, 0.45, 0.8));
    if (s.like === "similis") { [a, k].forEach(function (e) { if (e.folk) { e.p.F = T.mix2([15.5, -23], [22, -76], g); e.p.mouth = "open"; } }); }
    return;
  }
  if (up) {
    [[a, 36], [k, 12]].forEach(function (q, i) {
      var h = q[1], w = Math.max(60, Math.min(120, (q[0].wide || q[0].w) + 14));
      s.air.pic("step" + i, P("#e9dcc0", "M" + n(-w / 2) + ",8V" + n(-h) + "H" + n(w / 2) + "V8Z", 2) + P("#f6ecd2", "M" + n(-w / 2 - 4) + "," + n(-h) + "H" +
        n(w / 2 + 4) + "V" + n(-h - 6) + "H" + n(-w / 2 - 4) + "Z", 2) + (i ? "" : '<text y="' + n(-h / 2 + 10) +
        '" text-anchor="middle" font-size="22" font-weight="800" fill="#b3202a" font-family="Georgia,serif">+</text>'), q[0].x, GY, Math.max(0, i ? v : g), 1,
          0,
        s.c.back);
      put(q[0], (h + 6) * (i ? v : g), 1);
      if (q[0].block) { q[0].block.style.display = "none"; q[0].at(q[0].now[0], GY - q[0].dn - (h + 6) * (i ? v : g), q[0].now[2]); }
    });
  } else {
    put(a, 0, 1 + z * (z > 0 ? 0.3 : 0.28) * g);
    put(k, 0, 1 - z * 0.12 * g);
    if (!a.folk && /^(long|short)$/.test(r.size)) { a.sx = 1 + z * 0.3 * g; k.sx = 1 - z * 0.25 * g; }
  }
  s.air.pic("came", badge(r.sign, 1), mix(x, a.x + (a.folk ? a.wide / 2 + 6 : Math.min(46, a.w / 2 + 6)), g),
    mix(y, (a.folk ? GY - 92 : a.top()[1] + 4 + 28 * signs(s, a)) - (up && a.folk ? 40 * g : 0), g), 1.15, g > 0.01 ? 1 : 0);
  if (a.folk) { faceOf(a.p, r.face, g); if (r.face === "happy" && g > 0.9) { a.p.eyes = "happy"; } }
  s.air.burst("glad", s.V + 1.1, a.x, (a.folk ? GY - 128 : a.top()[1] - 6) - (up && a.folk ? 40 : 0));
}

/* ---------- the scene: first when each word has its moment */
function times(q) {
  var W = q.words, V = q.V, m = q.m, neg = m.no != null;
  var t = 0.45, cue = W.map(function () { return 0.15; }), step = 0.62, order = [], AT = {}, k;
  /* the order of the story: who, with whom, where and from where, what, where to, for whom, with what, and then the deed */
  function call(o, name) {
    if (!o || !o.all || !o.all.length || AT[name] != null) { return; }
    AT[name] = t;
    o.all.forEach(function (i) { cue[i] = t; });
    if (o.also) { o.also.all.forEach(function (i) { cue[i] = Math.max(0.15, t - 0.2); }); }
    t += step;
    if (o.of) { o.of.all.forEach(function (i) { cue[i] = t - 0.2; }); }
    if (o.own) { AT[name + "+"] = t - 0.2; o.own.all.forEach(function (i) { cue[i] = t - 0.2; }); t += step - 0.2; }
  }
  if (V.pass) { call(q.pat, "B"); call(m.A || (q.act.hid ? null : q.act), "A"); } else { call(m.S, "A"); }
  call(m.C, "C");
  call(m.N, "N");
  call(m.at, "at");
  call(m.from, "from");
  if (!V.pass) { call(q.pat, "B"); }
  call(m.to, "to");
  call(q.rec, "D");
  call(q.tool || m.ship, "T");
  if (q.key === "be" && m.P && m.P.kind !== "adj") { call(m.P, "P"); }
  if (m.P && m.P.kind === "adj") { AT.P = t; m.P.all.forEach(function (i) { cue[i] = t; }); t += step; }
  call(m.K, "K");
  if (AT.A == null) { AT.A = 0.3; }
  if (q.pat && AT.B == null) { AT.B = 0.3; }
  var go = Math.max(0.5, t - 0.3);
  t = Math.max(1.5, t + 0.15);
  var vt = t;
  V.w.forEach(function (i) { cue[i] = vt; });
  if (neg) { cue[m.no] = vt - 0.35; }
  m.more.forEach(function (x) { x[0].forEach(function (i) { cue[i] = vt + 0.25; }); });
  if (/^(come|run|sail)$/.test(q.key)) { go = 0.45; }
  if (q.key === "sail" && m.from && m.to) { A.why = "from and to"; return null; }
  return { AT: AT, V: vt, go: go, neg: neg, cue: cue, T: vt + (q.key === "stay" ? 4 : 3) };
}
function scene(q, en, set) {
  var h = set || times(q), LA = q.words.map(function (w) { return w.w; }).join(" ").replace(/[.!?]\s*$/, ""), S;
  if (!h) { return null; }
  S = { id: "s" + hash(LA), rule: true, T: h.T, neg: h.neg, model: q, v: [{ la: LA, en: en, cue: h.cue, act: h.V }] };
  S.build = function (c) {
    var tm = { AT: h.AT, V: h.V, go: h.go, neg: h.neg, cue: h.cue, fix: S.fix }, z;
    if (!S.fix) {
      /* built once out of sight, to see how the picture will stand at the end */
      z = { v: 0, stg: { W: c.stg.W, h: c.stg.h } };
      ["bg", "back", "marks", "fig", "front", "fx", "tags", "top"].forEach(function (k) {
        z[k] = document.createElementNS("http://www.w3.org/2000/svg", "g");
      });
      build(z, q, tm);
      tm.fix = S.fix = tidy(z, tm);
    }
    build(c, q, tm);
  };
  S.frame = function (c, tm, L, tt) { frame(c, tm, L, tt); };
  return S;
}
function phraseText(q, o) {
  var a = o.all.slice();
  if (o.own) { a = a.filter(function (i) { return o.own.all.indexOf(i) < 0; }); }
  return a.map(function (i) { return clean(q.words[i].w); }).join(" ");
}
/* the words of a phrase in one piece, or in several where some of them stand in a case of their own: [text, case] */
function parts(q, o) {
  var r = [], a = o.own ? o.own.all : [];
  o.all.forEach(function (i) {
    var c = o.whole && o.whole.indexOf(i) >= 0 ? "gen" : q.words[i].was || "", w = clean(q.words[i].w), z = r[r.length - 1];
    if (a.indexOf(i) >= 0) { return; }
    if (z && z[1] === c) { z[0] += " " + w; } else { r.push([w, c]); }
  });
  return r;
}

function setOf(q) {
  var m = q.m, a = q.act, l, w = a.kind === "folk" ? a.who[0] : "", d = q.d.set, o;
  if (q.key === "sail") { return "mare"; }
  if (q.words.some(function (z) { return z.lemma === "forīs"; })) { return "hortus"; }
  o = m.at || m.to || m.from;
  if (o && PLACE[o.lem]) {
    l = PLACE[o.lem][0];
    if (l === "ludus" && !m.at) { l = "vicus"; }
    if (o.lem === "aqua" && !m.at) { l = "hortus"; }
    if (l === "portus") { l = "quay"; }
    if (m.at && m.at.lem === "nāvis") { l = "mare"; }
    if (l === "mare" && !m.at) { l = "quay"; }
    return l;
  }
  if (a.art === "navis" && (/^(come|run|flee)$/.test(q.key) || a.own && a.own.art === "navis" && q.key === "be")) { return "mare"; }
  if (d === "ludus" && !/^(poeta|scriptor|cicero|caesar|agricola|nauta|rex|regina|consul)/.test(w)) { return "ludus"; }
  if (d && d !== "ludus") { return d; }
  if (/^agricola/.test(w) || q.key === "work") { return "ager"; }
  if (/^nauta/.test(w)) { return "quay"; }
  if (ROMANS.test(w)) { return "forum"; }
  if (/^(magist|discip)/.test(w)) { return "ludus"; }
  if (/^(mil|host)/.test(w)) { return "via"; }
  return hash(w + (q.pat ? q.pat.lem : "")) % 2 ? "vicus" : "hortus";
}

function build(c, q, tm) {
  var m = q.m, V = q.V, d = q.d, s, a = q.act, b = q.pat, r = q.rec, look = V.t === "fu" || V.t === "fp" || V.imp ? 2 : V.t === "pr" ? 1 : 0, W = c.stg.W / 2,
    x, i;
  c.q = q;
  c.look = look;
  c.w = grp(c.bg);
  c.w.setAttribute("class", look === 0 ? "ph-past" : look === 2 ? "ph-next ph-sk" : "");
  if (look === 2 && !q.inner) {
    var gl = "M-400,0";
    for (i = -20; i <= 20; i++) { gl += "M" + i * 20 + ",0V250"; }
    for (i = 0; i <= 12; i++) { gl += "M-400," + i * 20 + "H400"; }
    c.w.innerHTML = '<g class="grid"><rect x="-400" y="-10" width="800" height="280" fill="#fbf5e2"/></g>';
  }
  if (!q.inner) { grp(c.w, B.SET[setOf(q)]()); }
  if (look === 2 && !q.inner) { el("path", { d: gl, "class": "grid", stroke: "#9db3cf", "stroke-width": 0.8, opacity: 0.6, fill: "none" }, c.w); }
  var g = {};
  ["marks", "back", "fig", "front", "fx"].forEach(function (z) { g[z] = grp(c.w); g[z].setAttribute("class", "fig"); });
  g.sg = grp(c.w);
  g.sg.setAttribute("class", "grid");
  if (look === 0 && !q.inner) { c.fr = grp(c.marks); }
  s = c.s = { c: g, L: 0, t: 0, tt: 0, V: tm.V, go: tm.go, AT: tm.AT, q: 0, neg: tm.neg, inner: q.inner, pass: V.pass, air: null, cP: tm.AT.P, play: q };
  s.air = new T.Air(s);
  s.pop = function (t0) { return G.pop(s.t, t0); };
  /* a thing jumps in when its word comes */
  s.in = function (e) { return e.t0 == null ? 1 : e.t0 < 0.35 ? 1 : G.pop(s.t, e.t0); };
  s.more = V.lem === "mālō";
  s.low = m.at && /^(humus|terra)$/.test(m.at.lem);
  s.turn = V.lem === "fīō";
  s.fear = m.more.some(function (x) { return x[1] === "@metus"; });
  s.to = null;
  s.from = null;
  s.at = null;
  /* the places: what stands behind them */
  function site(o, x, sc) { var e = o.kind === "folk" ? new T.Folk(g.fig, o) : new T.Item(g.back, o, sc || 1.2); e.x = x; e.y = GY; e.f = -1; return e; }
  if (m.at) {
    var pl = PLACE[m.at.lem];
    if (pl && pl[1] && !(q.key === "sail") && m.at.lem !== "nāvis") {
      s.at = new T.Item(g.back, { art: pl[1], flag: "g", num: Math.min(3, m.at.num || 1), adj: m.at.adj }, 1.5);
      /* (2.47) a place that lies under those who are in it */
      if (/^(locushere|libellusopen)$/.test(pl[1])) { s.at.ground = true; }
      if (pl[1] === "urbs" && a.kind === "folk" && !b && !r && m.no == null && !d.pos && !d.walk && !m.P) {
        /* in the city: the houses behind them, the wall with its gate in front */
        s.at.root.parentNode.removeChild(s.at.root);
        s.at = new T.Item(g.back, { art: "urbsin", flag: "g", num: 1, adj: m.at.adj }, 1.75);
        s.wall = new T.Item(g.front, { art: "urbsfront", flag: "g", num: 1, adj: m.at.adj }, 1.75);
      }
    } else if (q.inner && !(q.key === "sail") && /^(ager|via)$/.test(m.at.lem)) {
      /* on a page and in a panel there is no ground: the field or the road lies under their feet */
      s.at = new T.Item(g.back, { art: m.at.lem, flag: "g", num: 1, adj: m.at.adj }, 1.7);
      s.at.ground = true;
    } else {
      s.at = {};
    }
    if (m.at.lem === "nāvis") { s.deck = true; }
    s.sea = /^(mare|aqua|flūmen)$/.test(m.at.lem);
    if (m.at.lem === "mare" && a.kind === "folk") { s.deck = true; }
  }
  if (m.to) {
    if (m.to.kind === "folk") {
      s.to = site(m.to, 118);
    } else {
      var pt = PLACE[m.to.lem] || ["", ""];
      /* "in urbēs": two cities */
      var towns = m.to.lem === "urbs" && m.to.i >= 0 && /^urbēs/i.test(q.words[m.to.i].w) && spot(m.to, pt) === "urbs" ? 2 : 1;
      s.to = new T.Item(g.back, { art: spot(m.to, pt), flag: "g", num: towns, adj: m.to.adj }, towns > 1 ? 0.86 : 1.35);
      s.to.x = towns > 1 ? 116 : 128;
    }
  }
  if (m.from) {
    if (m.from.kind === "folk") {
      s.from = site(m.from, -150);
      s.from.f = 1;
    } else {
      var pf = PLACE[m.from.lem] || ["", ""];
      s.from = new T.Item(g.back, { art: spot(m.from, pf), flag: "g", num: 1, adj: m.from.adj }, 1.35);
      s.from.x = -136;
    }
  }
  /* the figures. Whoever is called later stands behind */
  var A0, B0, D0;
  if (r && !own(a, r)) { D0 = T.make(g.fig, r); }
  if (b && !own(a, b)) { B0 = b.kind === "folk" ? T.make(g.fig, b) : new T.Item(g.front, b, 1.12); }
  A0 = a.kind === "folk" ? T.make(g.fig, a) : new T.Item(g.front, a, 1.12);
  /* whoever does something to himself does it to his own picture in the mirror */
  if (b && own(a, b)) { B0 = T.make(g.fig, { kind: "folk", who: a.who, num: a.num, adj: [], all: b.all }); B0.glass = true; }
  if (r && own(a, r)) { D0 = T.make(g.fig, { kind: "folk", who: a.who, num: a.num, adj: [], all: r.all }); D0.glass = true; }
  s.A = A0;
  s.B = B0 || null;
  s.D = D0 || null;
  A0.t0 = tm.AT.A;
  if (B0) { B0.t0 = tm.AT.B; }
  if (D0) { D0.t0 = tm.AT.D; }
  /* where they stand */
  var pos = d.pos || (b || r ? (q.tight ? [-88, 86] : [-112, 110]) : [0, 0]);
  A0.x = pos[0];
  if (B0) { B0.x = pos[1]; }
  if (r) { A0.x = Math.min(A0.x, -100); D0.x = B0 && B0.folk ? 128 : 108; if (B0 && !/^(give|send|write|have)$/.test(q.key)) { B0.x = 10; } }
  if (!B0 && !r && !d.pos && !d.walk) { A0.x = m.at && s.at && s.at.a ? 40 : 0; }
  if (q.key === "have" || q.key === "hold") {
    if (B0 && B0.folk) {
      A0.x = -(A0.wide || A0.w) / 2 - 14;
      B0.x = B0.wide / 2 + 14;
    } else if (B0 && B0.fl === "g") {
      A0.x = -78;
      B0.x = 58;
    } else {
      A0.x = -26;
    }
    if (r) { A0.x = -80; }
  }
  if (q.key === "give" && !r) { A0.x = -34; }
  /* (what they lift up is not hidden by the plates of the verb and its small word) */
  if (q.key === "lift" && !r && A0.folk && A0.m > 1 && B0 && !B0.folk && m.more.length) { A0.x -= 36; }
  if (r && B0 && !B0.folk && B0.fl !== "g") { B0.z = Math.min(B0.z, 1.12); }
  if (q.key === "read") { if (r) { A0.x = -84; D0.x = 104; } }
  if (q.key === "write" && r) { D0.x = 146; A0.x = -112; B0 && (B0.x = -8); }
  if (/^(long|await|know|think)$/.test(q.key)) { A0.x = -40; }
  if (/^(say|tell|recite)$/.test(q.key) && !r && (!B0 || !B0.folk || m.about)) { A0.x = !B0 && s.at && s.at.a && !s.wall ? 40 : -44; }
  if (q.key === "be") { A0.x = m.K ? (q.near ? -86 : -112) : m.P ? -92 : (s.at && s.at.a ? (m.at.prep === "ultrā" ? 92 : 44) : 0); }
  if (s.at && s.at.a) {
    s.at.x = (B0 || D0) ? 0 : -72;
    /* "pars nautārum in Italiā manet": the others stand at the left, so the map stands at the right */
    if (q.key === "stay" && a.own && !B0 && !D0) { s.at.x = 142; }
    if (m.at.prep === "ultrā" && B0 && B0.a === X.ignis) { B0.lift = -34; }
    if (m.at.prep === "ultrā" && q.key === "find" && B0) { s.at.x = 8; s.at.z *= 0.74; B0.x = 140; } else if (/^(see|find)$/.test(q.key) && m.at.lem === "mōns" && B0 && !B0.folk) { s.at.x = B0.x = 104; B0.lift = B0.fl === "a" ? 34 : 44; }
    if (/^(teach|hear|read|write|say)$/.test(q.key) && (B0 || D0)) { s.at.far = 26; s.at.z *= 0.72; }
  }
  if (s.wall) { A0.x = s.at.x = 0; }
  if (s.at && s.at.ground) {
    if (!B0 && !D0 && q.key !== "be") { A0.x = 0; }
    s.at.x = B0 || D0 ? 0 : A0.x;
    s.at.far = -7;
  }
  if (/^(lead|drag)$/.test(q.key) && s.to && s.to.folk) { A0.x -= 34; if (B0) { B0.x -= 34; } s.to.x = 168; }
  if (A0.folk) { A0.f = B0 ? (B0.x >= A0.x ? 1 : -1) : 1; }
  if (B0 && B0.folk) { B0.f = B0.x >= A0.x ? -1 : 1; }
  if (D0) { D0.f = D0.x >= A0.x ? -1 : 1; }
  [[A0, a], [B0, b], [D0, r]].forEach(function (z) {
    if (z[0] && z[0].folk && z[1] && z[1].adj) {
      z[1].adj.forEach(function (d) {
        var y = LEXA[d[1]];
        z[0].grow = (z[0].grow || 1) * (y === "big" ? 1.13 : y === "huge" ? 1.22 : y === "small" ? 0.76 : 1);
      });
    }
  });
  if (tm.neg && q.key !== "be" && !d.cloud && !d.nest) {
    A0.x = Math.min(A0.x, B0 || r ? -104 - (A0.folk ? A0.wide / 2 : 0) : A0.x);
    A0.x = Math.max(A0.x, -198 + (A0.wide || A0.w) / 2);
    [B0, D0].forEach(function (e) { if (e && (e.x > 40 || e === B0 && (q.key === "have" || q.key === "weigh" || q.hid && q.key === "throw"))) { e.x = Math.min(206 - (e.wide || e.w) / 2, 104 + (e.folk ? e.wide / 2 : 20)); } });
  }
  s.cloud = !!(d.cloud && B0 && !V.pass);
  if (s.cloud) {
    A0.x = r || s.at && s.at.a ? -84 : -58;
    A0.f = 1;
    if (A0.m > 1) { A0.x -= 10; }
    if (B0.folk) { B0.show(0); } else { B0.at(0, 0, 0.001, 0, 0); }
    s.Bv = { x: A0.x + 96, w: 116, wide: 116, fl: "a", now: [0, 0, 0], t0: B0.t0, m: 1, f: -1, p: {}, dn: 40, up: 40, top:
      function () { return [this.now[0], this.now[1] - 40]; }, mid: function () { return [this.now[0], this.now[1]]; } };
  }
  if (tm.neg && q.key !== "be" && !d.cloud && !d.nest && !B0 && !r) { c.zx = 62; A0.x = -96 + (m.C ? 30 : 0); A0.f = 1; if (s.at && s.at.a) { s.at.x = -166; } }
  /* companion: hand in hand with whoever acts */
  if (m.C) {
    s.C = m.C.kind === "folk" ? T.make(g.fig, m.C) : new T.Item(g.front, m.C, 1);
    s.C.t0 = tm.AT.C;
    s.C.f = A0.f;
    if (!d.walk && A0.x > -90 && !B0) { A0.x += 26; }
  }
  if (m.ship) {
    s.ship = { x: 0, now: [0, 0, 0], w: 60, wide: 60, fl: "a", up: 0, dn: 0, t0: tm.AT.T, top: function () { return this.now; }, mid:
      function () { return this.now; } };
  }
  if (q.tool) { s.T = new T.Item(g.front, q.tool.flag === "a" ? { art: q.tool.art, flag: "a", num: 1, adj: [] } : q.tool, 0.95); s.T.t0 = tm.AT.T; }
  /* what one is without: crossed out in a small cloud behind the back */
  if (m.N) {
    s.Ng = grp(g.sg);
    s.Ng.innerHTML = '<path d="' + G.puff(46, 36, 11) + '" fill="#fffaf0" stroke="' + LINE + '" stroke-width="2.200"/>';
    var ng = grp(s.Ng);
    ng.setAttribute("opacity", 0.9);
    s.N = T.make(ng, m.N, m.N.kind === "folk" ? 0.56 : 0.8);
    /* (a round picture shows behind the cross) */
    var nz = m.N.kind !== "folk" && m.N.flag === "a" ? "M-36,-27L-15,-11M15,11L36,27M36,-27L15,-11M-15,11L-36,27" : "M-28,-22L28,22M28,-22L-28,22";
    grp(s.Ng, Sv("M-28,-22L28,22M28,-22L-28,22", "#c1272d", 2.6, 0.85) + Sv(nz, LINE, 7, 0.85) + Sv(nz, "#c1272d", 4, 0.9));
    if (B0 && B0.folk || D0) {
      s.nx = 0;
      s.ny = /^(warn|say|tell|praise|recite|call|blame|greet|teach)$/.test(q.key) ? 152 : 82;
      A0.x = Math.min(A0.x, -118);
      (D0 || B0).x = Math.max((D0 || B0).x, 118);
    } else if (B0) {
      s.nx = -150;
      s.ny = 104;
      A0.x = Math.max(A0.x, /^(give|have|hold|take|carry|read)$/.test(q.key) ? 14 : -40);
    } else { s.nx = -118; s.ny = 104; if (A0.x < 10 && !d.walk) { A0.x = 26; } }
    if (q.key === "be" && m.P) { s.nx = -152; A0.x = -60; }
    if (q.key === "lack") { s.nx = 96; A0.x = -60; }
    if (d.walk) { s.nx = -150; s.ny = 76; }
  }
  /* the second of a comparison */
  if (m.K) {
    s.K = T.make(m.K.kind === "folk" ? g.fig : g.front, m.K, m.K.kind === "folk" ? 1 : 1.12);
    s.K.x = q.near ? 86 : 112;
    s.K.f = -1;
    s.K.t0 = tm.AT.K;
    s.like = m.like;
  }
  /* the predicate */
  if (q.key === "be" && m.P) {
    s.rx = 92;
    s.eqx = m.N ? 22 : 2;
    if (m.P.kind === "adj") {
      s.R = trait(m.P.lem, m.P.deg);
      if (!s.R.sign) { s.R.sign = "same"; }
    } else if (m.P.kind === "folk" && A0.folk) {
      s.R = suit(g, a, m.P, A0);
      s.R.suit.x = s.R.both.x = s.rx;
      s.R.suit.f = s.R.both.f = -1;
    } else {
      s.R = { ent: T.make(m.P.kind === "folk" ? g.fig : g.front, m.P, m.P.kind === "folk" ? 1 : 1.12) };
      s.R.ent.x = s.rx;
      s.R.ent.f = -1;
      s.R.ent.t0 = tm.AT.P;
    }
  }
  /* the equals sign stands free of a wide group */
  if (q.key === "be" && m.P) { A0.x = Math.min(A0.x, s.eqx - 24 - (A0.wide || A0.w) / 2); }
  [A0, B0, D0, s.K].forEach(function (e) {
    var h = e ? (e.wide || e.w) / 2 : 0;
    if (e && h < 200 && !d.walk) { e.x = clamp(e.x, Math.min(0, h - 202), Math.max(0, 202 - h)); }
  });
  /* the owners */
  s.own = [];
  [[A0, m.S && !V.pass ? m.S : a, "A"], [s.Bv || B0, b, "B"], [D0, r, "D"], [s.R && (s.R.ent || s.R.both), m.P, "P"], [s.C, m.C, "C"], [s.T, q.tool, "T"],
    [s.to, m.to, "to"], [s.at && s.at.a ? s.at : null, m.at, "at"], [s.K, m.K, "K"]].forEach(function (z) {
    var e = z[0], o = z[1], w, who;
    if (!e || !o) { return; }
    if (o.own) {
      w = o.own.kind === "folk" ? new T.Folk(g.fig, o.own, 0.84) : new T.Item(g.back, o.own, 0.9);
      w.t0 = tm.AT[z[2] + "+"];
      s.own.push({ e: e, w: w, o: o.own, k: z[2] });
    } else if (o.owner) {
      who = /^[mn]/.test(o.owner) ? "ego" : "tu";
      w = o.owner === "suus" ? V.pass && B0 && B0 !== e ? B0 : A0 : [A0, s.Bv ? null : B0, D0, s.C, s.K].filter(function (f) {
        return f && f.folk && f !== e && !f.glass && f.o.who[0] === who;
      })[0];
      if (w) {
        s.own.push({ e: e, w: w, back: true, k: z[2] });
      } else {
        who = { meus: ["ego"], noster: ["ego", "ego2"], tuus: ["tu"], vester: ["tu", "tu2"] }[o.owner];
        w = new T.Folk(g.fig, { who: who, num: who.length, adj: [] }, 0.8);
        w.t0 = tm.AT[z[2]] + 0.2;
        w.extra = true;
        s.own.push({ e: e, w: w, o: null, k: z[2] });
      }
    }
  });
  s.own.forEach(function (o) {
    if (!o.back && o.w.folk) { o.w.root0 = o.w.figs.map(function (f) { g.fig.insertBefore(f.root, g.fig.firstChild); }); }
    var h = o.gc = grp(g.sg);
    o.r0 = el("path", { fill: "none", stroke: "#7a3f00", "stroke-width": 5.4, "stroke-linecap": "round" }, h);
    o.r1 = el("path", { fill: "none", stroke: "#f59a2e", "stroke-width": 2.8, "stroke-linecap": "round" }, h);
    o.bow = grp(h, '<path d="M0,0C-6,-11 -19,-12 -18,-1C-17,8 -6,7 0,0C6,-11 19,-12 18,-1C17,8 6,7 0,0ZM-2,2L-9,17L-4,15L-1,19ZM2,2L9,17L4,15L1,19Z" fill="#f59a2e" stroke="#7a3f00" stroke-width="1.800" stroke-linejoin="round"/><circle r="4" fill="#ffc06a" stroke="#7a3f00" stroke-width="1.600"/>');
  });
  placeOwners(s, q.key);
  /* (the wreath of glory hangs beside the poet, not over his face) */
  s.own.forEach(function (o) { if (q.key === "be" && o.o && o.w.folk && o.e === A0 && a.art === "gloria" && o.w.x < A0.x) { o.w.x = o.x = o.w.x - 13; } });
  /* what is wide pushes the equals sign and the quality to the right */
  if (q.key === "be" && s.R && s.R.sign) {
    x = A0.x + (A0.wide || A0.w) / 2 * (/^(big|huge|long)$/.test(s.R.size) && !A0.folk ? 1.28 : 1) + 24;
    if (x > s.eqx) { s.eqx = x; s.rx = Math.min(174, Math.max(s.rx, x + 60)); }
  }
  if (V.pass) { s.beam = grp(g.marks); }
  /* who is away: only the shadow of him is there, and he hears nothing of it */
  [[A0, a], [B0, b], [D0, r], [s.C, m.C]].forEach(function (z) {
    if (z[0] && z[0].folk && z[1] && z[1].adj && z[1].adj.some(function (d) { return d[1] === "absēns"; })) { z[0].away = 1; }
  });
  if (s.R && s.R.sign === "absens" && A0.folk && !s.neg) { A0.away = 2; }
  /* signs of the adjectives */
  s.signs = [];
  [[A0, a, "A"], [s.Bv || B0, b, "B"], [D0, r, "D"], [s.C, m.C, "C"], [s.R && (s.R.ent || s.R.both), m.P, "P"], [s.T, q.tool, "T"], [s.ship, m.ship, "T"],
    [s.to, m.to, "to"], [s.at && s.at.a ? s.at : m.at ? "ground" : null, m.at, "at"], [s.K, m.K, "K"], [s.from, m.from,
    "from"]].concat(s.own.filter(function (o) { return o.o; }).map(function (o) { return [o.w, o.o, o.k + "+"]; })).forEach(function (z) {
    if (!z[0] || !z[1] || !z[1].adj) { return; }
    var j = 0;
    /* "in hōc agrō": the hand points to the ground they stand on */
    z[1].adj.forEach(function (d) {
      var t = trait(d[1], d[2]);
      if (/^(near|far)$/.test(t.size)) { s.signs.push({ e: z[0], j: j, hand: t.size, t0: tm.AT[z[2]], g: grp(g.sg, HAND) }); return; }
      if (z[0] === "ground") { return; }
      if (t.face && z[0].folk) { z[0].mood = t.face; }
      if (!t.sign || /^(all)$/.test(t.sign)) { return; }
      s.signs.push({ e: z[0], j: j++, t0: tm.AT[z[2]], deg: t.deg, g: grp(g.sg, badge(t.sign, t.deg)) });
    });
  });
  /* what is denied stands in a cloud, crossed out */
  if (tm.neg && d.cloud) {
    c.cross = grp(g.sg, Sv("M-46,-30L46,30M46,-30L-46,30", LINE, 12) + Sv("M-46,-30L46,30M46,-30L-46,30", "#c1272d", 7.5));
  } else if (tm.neg && q.key !== "be" && !d.nest) {
    var cl = c.cl = grp(g.sg);
    cl.innerHTML = '<circle data-d="1" r="4.500" fill="#fffaf0" stroke="' + LINE +
      '" stroke-width="1.800"/><circle data-d="2" r="7.500" fill="#fffaf0" stroke="' + LINE + '" stroke-width="2"/><path d="' + G.puff(86, 46, 15) +
      '" fill="#fffaf0" stroke="' + LINE + '" stroke-width="2.400" data-p="1"/>';
    var inn = c.inn = grp(cl), h = {};
    ["marks", "back", "fig", "front", "fx"].forEach(function (z) { h[z] = grp(inn); });
    inn.setAttribute("opacity", 0.92);
    var z = c.z = { c: h, L: 0, t: 0, tt: 0, V: 0.2, go: 0, AT: {}, q: 0, denied: 1 };
    z.air = new T.Air(z);
    z.pop = function () { return 1; };
    z.in = function () { return q.key === "stay" && !A0.folk ? 1.4 : 1; };
    if (D0) { z.D = T.make(h.fig, r); z.D.x = D0.x; z.D.f = D0.f; }
    if (B0) {
      z.B = B0.folk ? T.make(h.fig, b.kind === "self" ? a : b) : new T.Item(h.front, b, 1.12);
      z.B.x = pos[1];
      z.B.f = B0.f;
      if (r && !B0.folk) { z.B.x = 10; }
    }
    z.A = A0.folk ? T.make(h.fig, a) : new T.Item(h.front, a, 1.12);
    z.A.x = r ? -100 : pos[0];
    z.A.f = A0.f;
    if (/^(have|hold)$/.test(q.key)) { z.A.x = A0.x; if (z.B) { z.B.x = B0.x; } }
    /* (enough of it in the hands: in the middle of the cloud) */
    if (q.key === "have" && b && b.flag === "h") { z.A.x = -12; }
    z.at = s.at ? {} : null;
    /* (a single reader shows between the arms of the cross) */
    cl = q.key === "read" || q.key === "stay" && !A0.folk ? "M-54,-34L-22,-15M22,15L54,34M54,-34L22,-15M-22,15L-54,34" : "M-46,-30L46,30M46,-30L-46,30";
    c.cross = grp(c.cl, Sv(cl, LINE, 12) + Sv(cl, "#c1272d", 7.5));
  }
  if (tm.fix) {
    s.own.forEach(function (o, k) { var x = tm.fix.own[k]; if (x != null) { o.w.x = o.x = x; o.w.f = o.e.x >= x ? 1 : -1; } });
    s.signs.forEach(function (g, k) { var x = tm.fix.sign[k]; if (x) { g[x] = true; } });
  }
  if (d.nest) { d.nest(c, q, tm); }
  plates(c, q, tm);
}
/* the heads of all the others who can be seen */
function heads(s, not) {
  var r = [];
  [s.A, s.B, s.D, s.C, s.K, s.to, s.from].concat(s.R ? [s.R.both, s.R.ent] : [], s.own.map(function (o) { return o.back ? null : o.w; })).forEach(function (e) {
    if (!e || !e.folk || e === not) { return; }
    e.figs.forEach(function (f, i) { if (f.root.style.display !== "none") { r.push(e.pt(0, -72, i)[0]); } });
  });
  return r;
}
function near(r, x) { return r.reduce(function (a, b) { return Math.min(a, Math.abs(b - x)); }, 999); }
/* a look at the picture as it will stand at the end: an owner must not be hidden behind the others, and a sign must not
   lie on somebody else's face */
function tidy(c, tm) {
  var s = c.s, T0 = tm.V + 3, fix = { own: {}, sign: {} };
  frame(c, T0, 0, T0);
  s.own.forEach(function (o, k) {
    var w = o.w, r, best, x, h, half, c1, things;
    if (o.back || !w.folk) { return; }
    r = heads(s, w);
    things = [s.A, s.B, s.D].filter(function (e) { return e && !e.folk && e.now && e.now[2] > 0.1; });
    function cost(x) {
      var h = 0;
      w.figs.forEach(function (f, i) {
        var X0 = x + w.off(i);
        h += Math.max(0, 42 - near(r, X0)) * 2;
        things.forEach(function (e) { h += Math.max(0, Math.max(e.w * e.now[2], e.block ? 58 : 0) / 2 + 10 - Math.abs(e.now[0] - X0)); });
      });
      return h / w.m;
    }
    half = w.wide / 2;
    if (cost(o.x) < 24) { return; }
    best = o.x;
    c1 = cost(o.x);
    for (x = half - 214; x <= 214 - half; x += 6) { h = cost(x) + Math.abs(x - o.x) * 0.12; if (h < c1) { c1 = h; best = x; } }
    o.w.x = o.x = fix.own[k] = best;
  });
  if (Object.keys(fix.own).length) { frame(c, T0, 0, T0); }
  s.signs.forEach(function (g, k) {
    var e = g.e, r, x, h;
    /* ("small" said of a thing stands at its right: another sign goes to the left) */
    if (!g.hand && !e.folk && e === s.A && e.fl && s.R && s.R.size === "small") { fix.sign[k] = "side"; return; }
    if (g.hand || !e.folk && (e.fl === "h" || !e.now)) { return; }
    r = heads(s, e);
    if (!e.folk) {
      if (e === s.at && s.wall) { return; }
      x = Math.min(44, e.w / 2 * e.now[2] + 8);
      if (near(r, e.now[0] + x) < 27 && near(r, e.now[0] - x) > 27) { fix.sign[k] = "side"; }
      return;
    }
    h = (e.p.x == null ? e.x : e.p.x) + (e.p.ddx || 0);
    x = (e.f < 0 || e === s.B ? 1 : -1) * (e.wide / 2 + (e.m > 3 ? 20 : 8));
    if (near(r, h + x) > 27) { return; }
    if (near(r, h - x) > 27 && Math.abs(h - x) < 204) { fix.sign[k] = "side"; } else { fix.sign[k] = "up"; }
  });
  return fix;
}
/* what one comes to or from */
function spot(o, p) { return p[1] || (o.lem === "lūdus" ? "ludus" : o.lem === "aqua" ? "lacus" : o.art) || "urbs"; }
var HAND = '<g><path d="M-12,-5H1C3,-10 7,-9 6,-5L18,-5C22,-5 22,1 18,1H9C10,4 9,6 7,7C6,9 3,10 0,9H-12Z" fill="#fffaf0" stroke="' + LINE +
    '" stroke-width="1.900" stroke-linejoin="round"/><path d="M-18,-7H-12V11H-18Z" fill="#c1272d" stroke="' + LINE + '" stroke-width="1.600"/></g>';
function glass(s, e, a) {
  var i, w = e.wide / 2 + 13, g = e.mir || (e.mir = grp(s.c.back)), v = s.in(e);
  if (!g.firstChild) {
    g.innerHTML = Sv("M0,4V-10M-20,6Q0,-4 20,6", "#8a5a16", 6) + '<ellipse cy="-62" rx="' + n(w + 5) + '" ry="75" fill="#f3c659" stroke="' + LINE +
      '" stroke-width="2.200"/><ellipse cy="-62" rx="' + n(w) + '" ry="69.500" fill="#d3e9f0" stroke="' + LINE + '" stroke-width="1.600"/>' +
      Sv("M" + n(-w * 0.62) + ",-84L" + n(-w * 0.2) + ",-116M" + n(-w * 0.55) + ",-66L" + n(w * 0.02) + ",-110", "#fff", 4, 0.8);
  }
  g.setAttribute("transform", "translate(" + n(e.x) + " " + (GY + 1) + ") scale(" + n(Math.max(0.001, v)) + ")");
  if (!a.folk) { return; }
  e.p = {};
  for (i in a.p) { if (i !== "x" && i !== "f") { e.p[i] = a.p[i]; } }
  e.p.sh = 0;
  e.done = false;
  e.show(v > 0.5 ? 1 : 0);
}
function own(a, b) { return a.kind === "folk" && (b.kind === "self" || (b.kind === "folk" && /^(ego|tu)2?$/.test(b.who[0]) && b.who[0] === a.who[0])); }
/* the clothes of a role on somebody's own head */
function suit(g, a, p, e) {
  var i, one, id, both = [], bare = [], num = e.m, grown = 1;
  for (i = 0; i < num; i++) {
    one = WHO[a.who[i % a.who.length]] || WHO.ille;
    var role = WHO[p.who[i % p.who.length]] || WHO.civis, hat = role.h.hat || "", front = one.h.front,
      h = { back: one.h.back, front: front, hat: hat, beard: one.h.beard, big: one.h.big };
    /* "puer vir erit": he has grown up */
    if (/^(puer|puella|fili|discipul)/.test(a.who[0]) && /^(vir|femina|senex|pater|mater)/.test(p.who[0])) { h = role.h; grown = 1.12; }
    if (/^poeta/.test(p.who[0])) { h.hat = K.WREATH; }
    id = "mix_" + a.who[i % a.who.length] + "_" + p.who[i % p.who.length];
    WHO[id] = { h: h, sk: one.sk, sl: role.sl, dress: role.dress, c: role.c, c2: role.c2, shoe: role.shoe, ears: one.ears && role.ears, adult: 1, over:
      role.over, cape: role.cape, bulla: role.bulla, patch: role.patch, rope: role.rope };
    both.push(id);
    id = "suit_" + p.who[i % p.who.length];
    WHO[id] = { h: { back: "", front: "", hat: h.hat }, sk: "#fffaf0", sl: role.sl, dress: role.dress, c: role.c, c2: role.c2, shoe: role.shoe, over: role.over,
      cape: role.cape, blank: 1, bulla: role.bulla, patch: role.patch, rope: role.rope };
    bare.push(id);
  }
  one = { suit: new T.Folk(g.fig, { who: bare, num: num, adj: [] }), both: new T.Folk(g.fig, { who: both, num: num, adj: [] }), go: new T.Folk(g.fig, a) };
  one.suit.figs.concat(one.both.figs, one.go.figs).forEach(function (f, j) { f.sz = e.figs[j % num].sz * (j < 2 * num ? grown : 1); });
  one.suit.figs.forEach(function (f) { f.face0.setAttribute("opacity", 0.55); f.face0.setAttribute("stroke-dasharray", "5 4"); });
  return one;
}
/* an owner stands farther back, on the outer side of what he owns */
function placeOwners(s, q) {
  var a = s.A, right = 0, left = 0;
  s.own.forEach(function (o) {
    if (o.back) { return; }
    var e = o.e, x, half = (e.wide || e.w || 40) / 2, me = (o.w.wide || o.w.w) / 2;
    if (o.k === "A") {
      x = a.x - half - me + 12;
      if (s.B || s.D || s.R) {
        x = Math.max(-206 + me, x);
        if (x + me > a.x - half + 20) { a.x += Math.min(26, x + me - (a.x - half + 20)); if (s.A.folk) { s.A.x = a.x; } }
      } else {
        x = a.x - half - me - 10;
        /* (several of them beside a bubble: not cut off at the edge) */
        if (x - me < -214 && s.neg && a.folk && o.w.folk && !s.at) { x = -214 + me; a.x = x + me + half - 8; }
        /* (between the place and several people he needs more room) */
        if (s.at && s.at.a && a.m > 1) { a.x += 20; x -= 2; }
      }
      o.w.f = 1;
    } else if (o.k === "D") {
      x = e.x + half + me - 12;
      if (!e.folk && x + me > 206) { e.x -= Math.min(44, x + me - 206); x = e.x + half + me - 12; }
      x = Math.min(206 - me, x);
      o.w.f = -1;
    } else if (o.k === "P" || o.k === "B" || o.k === "to") {
      x = e.x + half + me - 8;
      if (e.x < a.x + 30 || !s.D && /[ha]/.test(e.fl || "") && e.x < 80) { x = Math.max(e.x + 70, 96); }
      if (s.D) { x = 4; }
      if (o.k === "B" && s.D && q === "give") { x = 208 - me; if (s.D.x > 70) { s.D.x = 92; } }
      if (e === s.Bv) { x = 208 - me; }
      if (o.k === "B" && /^(flee|leave2)$/.test(q)) {
        x = Math.max(-206 + me, e.x - half - me + 8);
        if (x + me > e.x - half + 14) { e.x += Math.min(34, x + me - e.x + half - 14); }
        o.w.x = o.x = x;
        o.w.y = GY - 13;
        o.w.f = 1;
        return;
      }
      if (x + me > 208) {
        var over = x + me - 208;
        if (o.k === "B" && !s.D && e.x > 60) { e.x -= Math.min(over, 40); x = e.x + half + me - 8; }
        x = Math.min(208 - me, x);
      }
      o.w.f = -1;
      if (o.k === "P") { s.rx = e.x = Math.min(e.x, 70); x = Math.min(208 - me, e.x + half + me - 4); }
    } else {
      x = o.k === "T" ? 0 : e.x + half + me;
      o.w.f = -1;
    }
    o.w.x = x;
    o.w.y = GY - 13;
    o.x = x;
  });
}
/* ---------- the name plates: one row under the feet; the verb on brass at the top */
function plates(c, q, tm) {
  var m = q.m, V = q.V, s = c.s, row = [], z = Math.max(1, 0.62 / (c.stg.h / 250 || 1)), px = Math.min(25, 17.5 * z), big = Math.min(1.32, z);
  function put(o, name, e, cs, t0) {
    if (!o || !o.all || !o.all.length) { return; }
    /* "magnum numerum virōrum": a genitive in it keeps its own color (w.was) */
    parts(q, o).forEach(function (z, i) { row.push({ text: z[0], cs: z[1] || cs || o.cs, e: e, t0: (t0 == null ? tm.AT[name] : t0) + 0.3 * i, name: name + (i ? "+" : "") }); });
    if (o.of) { row.push({ text: phraseText(q, o.of), cs: o.of.pc || "gen", e: e, t0: row[row.length - 1].t0 + 0.4, name: name + "+" }); }
    /* "Nēmō est quem timeam": two words for one and the same */
    /* (in the order of the sentence: "Nēmō" before "quī") */
    if (o.also) { row.splice(o.also.all[0] < o.all[0] ? row.length - 1 : row.length, 0, { text: phraseText(q, o.also), cs: o.also.cs, e: e, t0: Math.max(0, row[row.length - 1].t0 - 0.2), name: name + "+" }); }
  }
  if (V.pass) {
    put(q.pat, "B", s.B);
    if (m.A) { put(m.A, "A", s.A); } else if (m.T && q.act === m.T) { put(m.T, "A", s.A); }
  } else {
    put(m.S, "A", s.A);
    put(q.pat, "B", s.Bv || s.B, m.about ? "abl" : null);
  }
  put(q.rec, "D", s.D);
  put(m.C, "C", s.C);
  if (q.tool) { put(q.tool, "T", s.T); }
  if (m.ship) { put(m.ship, "T", s.ship); }
  if (m.N) {
    put(m.N, "N", { x: s.nx });
    /* "metū maris caret": whose fear it is stands beside it */
    if (m.N.own && m.N.own.all) { row.push({ text: phraseText(q, m.N.own), cs: m.N.own.pc || "gen", e: { x: s.nx + 58 }, t0: tm.AT.N + 0.4, name: "N+" }); }
  }
  if (q.key === "be" && m.P) { put(m.P, "P", { x: m.K ? 0 : s.rx }, m.P.pc || (m.P.cs === "acc" ? "acc" : "nom")); }
  put(m.K, "K", s.K);
  put(m.at, "at", s.at && s.at.a ? s.at : { x: 0, at: 1 });
  put(m.to, "to", s.to);
  put(m.from, "from", s.from);
  s.own.forEach(function (o) { if (o.o) { put(o.o, o.k + "+", o.w); } });
  /* (gerund.js: what somebody aims at) */
  if (q.put) { q.put(put, s); }
  /* somebody whom only the ending names */
  var en = q.act.end ? q.act : V.pass && q.pat && q.pat.end ? q.pat : null, end;
  if (en) {
    end = V.imp ? V.p === 5 ? "-te" : "(tū)" : "-" + ending(V);
    row.push({ text: end, cs: "nom", e: en === q.act ? s.A : s.B, t0: 0.3, dash: true });
  }
  c.row = row;
  if (q.inner) { return; }
  /* the words of what is said or thought stand in the same row */
  if (c.sub) { c.sub.row.forEach(function (r) { row.push({ text: r.text, cs: r.cs, dash: r.dash, t0: r.t0 + c.sub.t0, inn: r }); }); }
  function lay(p) {
    row.forEach(function (r) {
      r.g = new G.Tag(c.tags, r.text, r.cs, { px: p });
      if (r.dash) {
        r.g.box.setAttribute("fill", "#fffaf0");
        r.g.box.setAttribute("stroke", "#2563c9");
        r.g.box.setAttribute("stroke-dasharray", "5 3");
        r.g.box.setAttribute("stroke-width", 2.2);
        r.g.t.setAttribute("fill", "#2563c9");
      }
    });
  }
  var tot = 0, W = Math.max(424, Math.min(560, c.stg.W - 18));
  lay(px);
  row.forEach(function (r) { tot += r.g.w + 6; });
  if (tot > W) { c.tags.textContent = ""; px = Math.max(12.5, px * W / tot); lay(px); }
  var vt = V.text.split(" ").length > 1 ? V.text : clean(V.text);
  c.vb = new G.Verb(c.top, G.esc(clean(vt)) + (V.imp || V.let ? "!" : ""));
  c.big = big;
  c.extra = [];
  if (vt === "") { c.vb.none = true; }
  if (tm.neg) { c.extra.push(noPlate(c.top, clean(q.words[m.no].w), tm.V - 0.35)); }
  m.more.forEach(function (x) { c.extra.push(wordPlate(c.top, q.words, x, 1, tm.V + 0.25)); });
  if (c.sub) {
    c.sub.q.m.more.forEach(function (x) { c.extra.push(wordPlate(c.top, q.words, x, 2, c.sub.t0 + c.sub.V + 0.25)); });
    /* "ut", "nē", "cūr": before the verb of the second play */
    (c.sub.pre || []).forEach(function (x) { c.extra.push(x[1] === "no" ? noPlate(c.top, clean(q.words[x[0][0]].w), c.sub.t0 + x[2], -2) : wordPlate(c.top, q.words, x, -2, c.sub.t0 + x[2])); });
  }
}
/* "nōn" on red */
function noPlate(par, w, t0, side) {
  var g = grp(par), nw = G.tw(w, 21, "italic 800 PXpx \"Alegreya Variable\",Alegreya,Georgia,serif") + 22;
  g.innerHTML = '<rect x="' + n(-nw / 2) + '" y="-15" width="' + n(nw) + '" height="30" rx="8" fill="#c1272d" stroke="' + LINE +
    '" stroke-width="2"/><text y="6.500" text-anchor="middle" font-size="21" font-weight="800" font-style="italic" fill="#fff" font-family="\'Alegreya Variable\',Alegreya,Georgia,serif">' +
    G.esc(w) + "</text>";
  return { g: g, w: nw, side: side || -1, t0: t0 };
}
/* a time, a manner, a small word on brown: x = [the words, their sign] */
function wordPlate(par, words, x, side, t0) {
  var g = grp(par), tx = x[0].map(function (i) { return clean(words[i].w); }).join(" "),
    sg = x[1].charAt(0) === "@" ?
      '<g transform="scale(' + n(Math.min(0.36, 27 / X[x[1].slice(1)][1])) + ')">' + X[x[1].slice(1)][0] + "</g>" : x[1].charAt(0) === "=" ? how(x[1].slice(1).split(":")) :
      (SIGN[x[1].replace("^", "")] || (A.Nest ? A.Nest.MARK[x[1]] : "") || "") +
        (/\^/.test(x[1]) ? '<path d="M8,-2L12,-7L16,-2M12,-7V5" fill="none" stroke="#ff9d8f" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>' :
        ""),
    w = G.tw(tx, 16, "700 PXpx \"Alegreya Variable\",Alegreya,Georgia,serif") + 18 + (sg ? 22 : 0) + (/\^/.test(x[1]) ? 9 : 0);
  if (!tx) { g.innerHTML = '<g transform="scale(1.250)">' + sg + "</g>"; return { g: g, w: 30, side: side, t0: t0 }; }
  g.innerHTML = '<rect x="' + n(-w / 2) + '" y="-12.500" width="' + n(w) + '" height="25" rx="8" fill="#6b4a2c" stroke="#fffaf0" stroke-width="1.800"/>' +
    (sg ? '<g transform="translate(' + n(-w / 2 + 17) + ' 0)">' + sg + "</g>" : "") + '<text x="' + (sg ? /\^/.test(x[1]) ? 15.5 : 11 : 0) +
    '" y="5" text-anchor="middle" font-size="16" font-weight="700" fill="#fff" font-family="\'Alegreya Variable\',Alegreya,Georgia,serif">' + G.esc(tx) +
    "</text>";
  return { g: g, w: w, side: side, t0: t0 };
}
/* the sign of "fortiter", "celerius", "maximē" */
function how(q) { var t = trait(q[0], +q[1]); return t.sign ? '<g transform="scale(.780)">' + badge(t.sign, t.deg) + "</g>" : ""; }
function ending(V) {
  var f = clean(V.stem || V.text).toLowerCase(), m;
  /* "sequeris", "ūtēre" */
  if (V.p === 2 && !/ /.test(f) && (V.pass || (A.Lex.VERB[V.lem] || {}).dep) && (m = /(ris|re)$/.exec(f))) { return m[1]; }
  if (/ /.test(f)) {
    m = f.split(" ");
    /* "dormīre poterimus", "vocātus essem": the person stands at the end of the finite one */
    m = [m[1], m[0]].filter(function (x) { return !/(re|rī|us|a|um|ī|ae)$/.test(x) || /^sum/.test(x); })[0] || m[1];
    if (/^(sum|es|est|sumus|estis|sunt|er.*)$/.test(m)) { return m; }
    f = m;
  }
  m = /(istis|imus|istī|ērunt|minī|mus|tis|nt|ntur|tur|mur|s|t|m|ō|ī|or|r)$/.exec(f);
  if (V.t === "pf") { m = /(istis|imus|istī|ērunt|it|ī)$/.exec(f) || m; } else if (m && m[1] === "imus") { m = [0, "mus"]; }
  if (V.pass) { m = /(ntur|tur|mur|minī|ris|or|r)$/.exec(f) || m; }
  /* ("mittis" is said to one: mitt-is) */
  if (V.p === 2 && m && m[1] === "tis") { return "s"; }
  return m ? m[1] : f;
}

function away(s, e) {
  var o = e.away === 2 ? 1 - 0.62 * u(s.q, 0.9, 1.5) : 0.38;
  if (e.away === 1) { e.p = { mouth: "smile", look: [0.8, 0], x: e.p.x }; e.done = false; }
  e.figs.forEach(function (f) { f.root.style.opacity = n(o); });
}
function idle(s, e, first) {
  if (!e || !e.folk) { return; }
  e.p = { mouth: "smile", look: [0.8, 0] };
  if (e.grow) { e.p.s = e.grow; }
  if (e.t0 != null && e.t0 >= 0.35) { e.p.sky = T.hop(s.t, e.t0, 8, 0.4); }
}
function finish(s, e) {
  if (e && e.away) { away(s, e); }
  if (!e || !e.folk || e.done) { if (e) { e.done = false; } return; }
  if (e.mood) { faceOf(e.p, e.mood, 1); }
  if (e.grow && e.p.s && e.p.s !== e.grow) { e.p.s *= e.grow; }
  e.commit(s.L);
}

function frame(c, t, L, tt) {
  var s = c.s, q = c.q, m = q.m, V = q.V, i, x, W = c.stg.W / 2, a = s.A, b = s.B;
  if (c.fr && c.w0 !== W) {
    c.w0 = W;
    c.fr.innerHTML = '<path fill-rule="evenodd" fill="#fdf6e3" d="M-420,-10H420V260H-420ZM' + n(-W + 10) + ",8V242H" + n(W - 10) + 'V8Z"/><rect x="' +
      n(-W + 10) + '" y="8" width="' + n(2 * W - 20) + '" height="234" fill="none" stroke="#7a5a34" stroke-opacity=".5" stroke-width="1.500"/>' +
      [[-1, 0], [1, 0], [-1, 1], [1, 1]].map(function (z) {
      var X0 = z[0] * (W - 3), Y0 = z[1] ? 249 : 1, d = z[0] * -1, e = z[1] ? -1 : 1;
      return '<path d="M' + n(X0) + "," + Y0 + "L" + n(X0 + d * 26) + "," + Y0 + "L" + n(X0) + "," + (Y0 + e * 26) +
        'Z" fill="#8a6a44" stroke="#5f4526" stroke-width="1.200"/>';
    }).join("");
  }
  s.t = t;
  s.L = L;
  s.tt = tt;
  s.q = t - s.V;
  [a, b, s.D, s.C, s.to, s.from].forEach(function (e) { idle(s, e); });
  s.own.forEach(function (o) { if (!o.back) { idle(s, o.w); } });
  if (s.K) { idle(s, s.K); }
  if (s.N) {
    x = s.in({ t0: s.AT.N });
    if (s.N.folk) { s.N.x = 0; s.N.p = { y: 34, sh: 0, mouth: "smile" }; s.N.show(1); s.N.commit(L); } else {
      s.N.at(0, (s.N.up - s.N.dn) / 2, Math.min(1, 52 / (s.N.up + s.N.dn), 70 / s.N.w));
    }
    s.Ng.setAttribute("transform", "translate(" + n(s.nx) + " " + n(s.ny + 2 * Math.sin(L * 1.6)) + ") scale(" + n(Math.max(0.001, x)) + ")");
  }
  if (s.R) { idle(s, s.R.suit); idle(s, s.R.both); idle(s, s.R.go); idle(s, s.R.ent); }
  if (s.at && s.at.a) { s.at.at(s.at.x, GY - 8 - (s.at.far || 0), s.in(s.at)); }
  if (s.wall) { s.wall.at(s.at.x, GY + 10, s.in(s.at)); }
  [s.to, s.from].forEach(function (e) { if (e && !e.folk) { e.at(e.x, GY - 4, 1); } });
  if (s.deck) { deck(s); }
  [a, b, s.D].forEach(function (e) { if (e && !e.folk) { e.set1 = false; } });
  if (c.z) {
    /* nothing of it happens: they stand there, and the deed is in the cloud */
    var z = c.z;
    if (!a.folk) { a.stand(s, a.x, s.in(a)); }
    if (b && !b.folk) {
      if (s.D && a.folk && b.fl !== "g" && /^(give|send)$/.test(q.key)) {
        /* he keeps it */
        T.inHands(s, a, b);
        a.done = false;
      } else {
        b.stand(s, b.x, s.in(b));
      }
    }
    if (s.D && !s.D.folk) { s.D.stand(s, s.D.x, s.in(s.D)); }
    if (a.folk) { a.p.head = 10 * Math.sin(s.q * 8) * u(s.q, 0.3, 0.5) * (1 - u(s.q, 1.6, 1.9)); if (s.q > 0.3) { a.p.mouth = "flat"; a.p.look = [0, 0]; } }
    z.t = Math.max(0, t - s.V + 0.4);
    z.L = L;
    z.tt = Math.max(0, tt - s.V + 0.4);
    z.q = z.t - z.V;
    [z.A, z.B, z.D].forEach(function (e) { idle(z, e); });
    q.d.f(z);
    [z.B, z.D, z.A].forEach(function (e) { finish(z, e); });
    x = G.pop(t, s.V - 0.5);
    var cx = c.zx || 0, cy = 99, h = a.folk ? a.top() : [a.x, 90], ds = c.cl.querySelectorAll("[data-d]");
    c.cl.style.display = x > 0.01 ? "" : "none";
    c.cl.querySelector("[data-p]").setAttribute("transform", "translate(" + cx + " " + cy + ") scale(" + n(Math.max(0.001, x)) + ")");
    c.inn.setAttribute("transform", "translate(" + cx + " " + n(cy - 43 * x) + ") scale(" + n(Math.max(0.001, 0.42 * x)) + ")");
    ds[0].setAttribute("cx", n(h[0] + 14));
    ds[0].setAttribute("cy", n(h[1] + 2));
    ds[1].setAttribute("cx", n(h[0] + 27));
    ds[1].setAttribute("cy", n(h[1] - 6));
    if (!a.folk || Math.abs(a.x - cx) < 80) { ds[0].style.display = ds[1].style.display = "none"; }
    c.cross.setAttribute("transform", "translate(" + cx + " " + cy + ") scale(" + n(Math.max(0.001, u(s.q, 0.25, 0.5, E.back))) + ")");
    c.cross.setAttribute("opacity", 0.9);
  } else {
    q.d.f(s);
    if (c.cross) {
      x = s.cloudAt;
      c.cross.setAttribute("transform", x && x[2] > 0.01 ? "translate(" + n(x[0]) + " " + n(x[1]) + ") scale(" + n(Math.max(0.001, u(s.q, 0.7, 0.95, E.back))) +
        ")" : "scale(0.001)");
      c.cross.setAttribute("opacity", 0.9);
    }
  }
  if (s.Bv) { x = s.cloudAt || [0, 0, 0]; s.Bv.now = [x[0], x[1], x[2]]; s.Bv.x = x[2] ? x[0] : s.Bv.x; }
  /* a thing that the deed does not move stands where it is */
  [a, b, s.D].forEach(function (e) { if (e && !e.folk && !e.set1 && !(s.cloud && e === b)) { e.stand(s, e.x, s.in(e)); } });
  [b, s.D].forEach(function (e) { if (e && e.glass && !(s.cloud && e === b)) { glass(s, e, a); } });
  /* whoever comes along walks beside the subject: beside the one who acts, or in the passive beside the one it is done to */
  if (s.C) {
    if (s.C.folk) {
      var h = q.V.pass && b && b.folk ? b : a, ax = h.p.x == null ? h.x : h.p.x, gap = (h.wide + s.C.wide) / 2 - 6, sd = h.f > 0 ? -1 : 1;
      s.C.x = ax + sd * gap;
      for (i in h.p) { if (/^(each|x|sky|s|F|n|nb)$/.test(i)) { continue; } s.C.p[i] = h.p[i]; }
      s.C.p.x = s.C.x;
      s.C.p.f = h.p.f;
      if (h.p.each) { s.C.p.each = h.p.each; }
      s.C.p.F = [29, -37];
      if (s.C.o.prep === "inter" && s.C.m === 2 && h.m === 1) {
        /* "inter amīcōs": one friend on each side */
        s.C.p.x = s.C.x = ax - 47;
        s.C.off = function (i) { return i * 94; };
        delete s.C.p.F;
      }
      if (!h.p.n || q.d.walk) { h.p.n = [-27, -38]; h.p.nb = -1; }
      if (q.key === "run" || q.key === "flee") { delete s.C.p.F; }
      s.C.show(s.t > s.C.t0 - 0.02 || s.C.t0 < 0.5 ? 1 : 0.0);
    } else {
      x = a.p && a.p.x != null ? a.p.x : a.x;
      if (s.C.fl === "g") {
        s.C.at(x - (a.wide || a.w) / 2 - s.C.w / 2 + 8, GY + (a.p && a.p.each ? -Math.abs(4 * Math.sin(L * 9)) : 0), s.in(s.C));
      } else {
        s.C.at(x - 30, GY - 44, s.in(s.C));
      }
    }
  }
  if (s.T && a.folk) {
    if (!a.p.F || q.key !== "help") { if (!a.done) { a.p.F = a.p.F || [28, -52]; a.commit(L); a.done = true; } }
    var hp = q.key === "help" && b && b.folk ? [(a.p.x == null ? a.x : a.p.x) / 2 + b.x / 2, GY - 92] : a.handF();
    /* (a deed may say itself where it is: then it is not in his hand, and its name and its sign go with it) */
    if (s.loose) { s.T.at.apply(s.T, s.loose); } else { s.T.at(hp[0], hp[1] - (s.T.fl === "a" ? 16 : s.T.fl === "g" ? 0 : 4), 0.9 * s.in(s.T), 0); }
  } else if (s.T) {
    if (s.loose) { s.T.at.apply(s.T, s.loose); } else { s.T.stand(s, 0, s.in(s.T)); }
  }
  [s.to, s.from, s.C, b, s.D, s.K, a].forEach(function (e) { finish(s, e); });
  if (s.R && s.R.ent) { finish(s, s.R.ent); }
  /* the owners and their ribbons */
  s.own.forEach(function (o) {
    var e = o.e, w = o.w, p, r, v, wv = 4 * Math.sin(L * 2.2), t0;
    if (!o.back) {
      if (w.folk) {
        w.y = GY - 13;
        w.x = o.x;
        if (w.t0 < 0.35 || t >= w.t0 - 0.02) { w.show(1); } else { w.show(0); }
        w.p.look = [0.8, 0];
        if (/^(dolor|lacrima|vulnus)$/.test((e.o || {}).art)) { w.p.mouth = "frown"; w.p.brow = -14; w.p.look = [0.5, 0.7]; }
        finish(s, w);
        p = w.pt(8, -47);
      } else {
        w.at(o.x, w.fl === "g" ? GY - 6 : w.fl === "h" ? GY - 26 : GY - 70, s.in(w));
        p = w.mid();
      }
      t0 = w.t0 + 0.25;
    } else {
      p = w.folk ? w.pt(8, -46) : w.mid();
      t0 = (e.t0 || 0) + 0.25;
    }
    r = e.folk ? e.pt(-10, -44) : e.now[2] > 0.02 ? e.fl === "h" && !(e.block && e.block.style.display !== "none") ? [e.now[0], e.now[1] + e.dn * 0.45] :
      [e.now[0] + (p[0] > e.now[0] ? 1 : -1) * Math.min(e.w / 2 - 4, 24) * e.now[2], e.fl === "g" ?
      e.now[1] - e.up * 0.5 * e.now[2] : e.now[1] + e.dn * 0.3] : null;
    v = u(t, t0, t0 + 0.45);
    if (!r || v <= 0) { o.gc.style.display = "none"; return; }
    o.gc.style.display = "";
    x = "M" + n(p[0]) + "," + n(p[1]) + "Q" + n(mix(p[0], r[0], 0.5) + wv) + "," + n(Math.max(p[1], r[1]) + 20 - wv) + " " + n(mix(p[0], r[0], v)) + "," +
      n(mix(p[1], r[1], v));
    o.r0.setAttribute("d", x);
    o.r1.setAttribute("d", x);
    o.bow.setAttribute("transform", "translate(" + n(r[0]) + " " + n(r[1]) + ") scale(" + n(Math.max(0.001, 0.78 * G.pop(t, t0 + 0.4))) + ")");
  });
  /* signs beside the heads */
  s.signs.forEach(function (g) {
    var e = g.e, h, pp, dx, r = e, vis = e.folk || e === "ground" || e.now[2] > 0.05;
    if (e === "ground") {
      /* where nobody stands */
      if (g.x == null) { g.x = near(heads(s), 168) >= near(heads(s), -168) ? 168 : -168; }
      g.g.setAttribute("transform", "translate(" + n(g.x) + " " + n(GY - 24 + 4 * Math.abs(Math.sin(L * 3))) + ") rotate(90) scale(" +
        n(Math.max(0.001, G.pop(t, g.t0 + 0.12))) + ")");
      return;
    }
    h = e.folk ? r.pt(0, -96) : e.top();
    pp = (g.t0 < 0.35 ? 1 : G.pop(t, g.t0 + 0.12)) * (1 - (e.sunk || 0));
    if (g.hand && e === b && !e.folk && s.D && s.D.folk) {
      /* somebody stands close beside it: the hand comes from above */
      g.g.setAttribute("transform", "translate(" + n(h[0]) + " " + n(Math.max(66, h[1] - 14 - 4 * Math.abs(Math.sin(L * 3)))) + ") rotate(90) scale(" + n(Math.max(0.001, vis ? pp * 0.8 : 0)) + ")");
      return;
    }
    if (g.hand) {
      var hd = (e.folk ? e.f > 0 || e.m > 1 && e === a : e.now[0] < -20) ? 1 : -1,
        hw = (e.wide || e.w * e.now[2]) / 2 + (g.hand === "near" ? 15 : 34) + 4 * Math.abs(Math.sin(L * 3));
      g.g.setAttribute("transform", "translate(" + n(clamp((e.folk ? (e.p.x == null ? e.x : e.p.x) + (e.p.ddx || 0) : h[0]) - hd * hw, -c.stg.W / 2 + 22,
        c.stg.W / 2 - 22)) + " " + n(e.folk ? GY - 40 : (h[1] + e.mid()[1] * 2) / 3) + ") scale(" + n(Math.max(0.001, vis ? pp : 0.001) * hd * 0.95) + " " +
        n(Math.max(0.001, vis ? pp * 0.95 : 0)) + ")");
      return;
    }
    if (!e.folk && e.fl === "h" && !(e.block && e.block.style.display !== "none")) {
      /* (whoever holds it has his face behind it) */
      dx = e === b && a.folk && /^(have|hold|read|take|carry)$/.test(q.key) ? a.f * (q.key === "carry" ? 27 : 17) : 0;
      g.g.setAttribute("transform", "translate(" + n(h[0] + dx + (g.j - 0.5 * (g.j > 0 ? 1 : 0)) * 26) + " " + n(Math.max(58, h[1] - 13)) + ") scale(" +
        n(Math.max(0.001, vis ? pp * 0.95 : 0)) + ")");
      return;
    }
    dx = e.folk ? (e.f < 0 ? 1 : -1) * (e.wide / 2 + (e.m > 3 ? 20 : 8)) : e === s.at && s.wall ? 88 : Math.min(44, e.w / 2 * e.now[2] + 8);
    if (e.folk && e === b && !g.flip) { dx = Math.abs(dx); }
    if (g.side) { dx = -dx; }
    if (g.up) { dx = g.j * 27; h[1] -= 31 + g.j * 27; }
    hd = h[0] + (e.folk ? dx - (e.m > 1 ? h[0] - (e.p.x == null ? e.x : e.p.x) : 0) : dx);
    i = c.stg.W / 2 - (c.look === 0 ? 27 : 16);
    hw = clamp(hd, -i, i);
    /* no room beside the head: above it */
    if (s.nest && e === a && e.m > 1) { hw = h[0] + 8; h[1] = Math.max(16, h[1] - 30); } else if (Math.abs(hw - hd) > 6) { h[1] = Math.max(44, h[1] - 26); }
    g.g.setAttribute("transform", "translate(" + n(hw) + " " +
      n(h[1] + 16 + g.j * 27) + ") scale(" + n(Math.max(0.001, vis ? pp * 1.05 : 0)) + ")");
  });
  /* the light of the passive falls on the subject */
  if (V.pass && b) {
    x = b.folk ? (b.p.x == null ? b.x : b.p.x) + (b.p.ddx || 0) : b.now[0];
    i = Math.max(46, (b.wide || b.w) / 2 + 18);
    s.beam.innerHTML = '<path d="M' + n(x - 12) + ",-12L" + n(x + 12) + ",-12L" + n(x + i) + "," + (GY + 6) + "H" + n(x - i) + 'Z" fill="#fff3b0" opacity="' +
      n(0.5 * u(t, s.AT.B, s.AT.B + 0.4)) + '"/><ellipse cx="' + n(x) + '" cy="' + (GY + 6) + '" rx="' + n(i) + '" ry="12" fill="#fff3b0" opacity="' +
      n(0.8 * u(t, s.AT.B, s.AT.B + 0.4)) + '"/>';
  }
  /* the plates keep out of each other's way */
  var row = c.row;
  row.forEach(function (r) {
    var e = r.e;
    r.x = !e ? 0 : e === s.B && e.glass ? e.x : e.now && !e.folk ? (e.now[2] > 0.02 ? e.now[0] : e.x || 0) : e.folk ? (e.p.x == null ? e.x : e.p.x) +
      (e.p.ddx || 0) : e.x || 0;
  });
  if (s.R && s.R.suit && !s.neg) { row.forEach(function (r) { if (r.name === "P") { r.x = s.rx; } }); }
  if (q.inner) { return; }
  if (c.sub) { row.forEach(function (r) { if (r.inn) { r.x = c.sub.x + r.inn.x * c.sub.z; } }); }
  settle(row, W - 14);
  row.forEach(function (r) { r.g.at(r.x, PY + 2, r.t0 < 0.35 && r.dash ? 1 : G.pop(t, r.t0)); });
  /* the verb, "nōn" before it, a time or a manner after it. The verb of what is said or thought has a row of its own */
  top(c, c.vb, c.extra.filter(function (o) { return o.side < 2 && o.side > -2; }), t, s.V, c.sub ? a.x : null, 29, c.big, c.sub ? W : 0);
  if (c.sub) {
    top(c, c.sub.vb, c.extra.filter(function (o) { return o.side > 1 || o.side < -1; }), t, c.sub.t0 + c.sub.V, c.sub.x, c.sub.top, 0.86 * c.big, W);
  }
}
function top(c, vb, ex, t, V, cx, y, big, W) {
  var L0 = 0, R0 = 0, bg = 0, x, tw, l, r;
  if (vb.none) { vb.at(0, y, 0); if (c.sub && vb === c.vb) { c.sub.free = -999; } return; }
  ex.forEach(function (o) { bg += o.w + 7; });
  bg = Math.min(big, (c.stg.W - 20) / (vb.w + bg));
  if (bg < 1 && !W) { bg = 1; }
  tw = vb.w * bg;
  ex.forEach(function (o) { if (o.side < 0) { L0 += o.w * bg + 7; } else { R0 += o.w * bg + 7; } });
  x = (L0 - R0) / 2 + (cx || 0);
  if (W) {
    x = clamp(x, L0 + tw / 2 + 7 - W, W - 7 - R0 - tw / 2);
    /* two rows keep clear of each other */
    if (c.sub && vb === c.sub.vb) {
      x = Math.min(W - 7 - R0 - tw / 2, Math.max(x, c.sub.free + 6 + tw / 2 + L0));
    } else if (c.sub) {
      /* (nor on the sign at the corner of the bubble) */
      c.sub.free = Math.max(x + tw / 2 + R0, c.s.nest && c.s.nest.mark ? -52 : -999);
    }
  }
  vb.at(x, y, bg * G.pop(t, V));
  l = x - tw / 2 - 7;
  r = x + tw / 2 + 7;
  ex.forEach(function (o) {
    var z, ow = o.w * bg;
    if (o.side < 0) { z = l - ow / 2; l -= ow + 7; } else { z = r + ow / 2; r += ow + 7; }
    o.g.setAttribute("transform", "translate(" + n(z) + " " + y + ") scale(" + n(Math.max(0.001, bg * G.pop(t, o.t0))) + ")");
  });
}
function settle(row, W) {
  var i, k, a, b, o, r = row.slice().sort(function (p, q) { return p.x - q.x; });
  for (k = 0; k < 40; k++) {
    o = 0;
    r.forEach(function (z) { z.x = clamp(z.x, -W + z.g.w / 2, W - z.g.w / 2); });
    for (i = 1; i < r.length; i++) { a = r[i - 1]; b = r[i]; o = (a.g.w + b.g.w) / 2 + 5 - (b.x - a.x); if (o > 0.1) { a.x -= o / 2; b.x += o / 2; } }
  }
}
/* on board: they stand in the ship */
function deck(s) {
  var y = GY + 8 + 3 * Math.sin(s.L * 1.7), r = 2 * Math.sin(s.L * 1.7 + 1), x = s.A.x;
  s.air.pic("mast", X.navis[0], x - 8, y, 1.9, 1, r, s.c.back);
  [s.A].forEach(function (e) { if (e.folk) { e.p.y = y - 24; e.p.sh = 0; } });
  s.air.pic("hull", P("#a8713c",
    "M-44,-20C-46,-30 -41,-36 -35,-37C-37,-29 -34,-24 -30,-20H34C40,-22 42,-26 46,-31C48,-14 38,2 26,4H-26C-36,3 -42,-8 -44,-20Z") +
    Sv("M-39,-12H41", "#6f4524", 1.8, 0.8) + Sv("M-22,-4L-28,8M-8,-4L-13,9M8,-4L4,9M22,-4L19,9", "#6f4524", 2.6), x - 8, y, 1.9, 1, r, s.c.front);
}
A.Play = { model: model, times: times, scene: scene, build: build, frame: frame, tidy: tidy, badge: badge, clean: clean, top: top, settle: settle, noPlate: noPlate, wordPlate: wordPlate,
  setOf: setOf, hash: hash };
})(window);
