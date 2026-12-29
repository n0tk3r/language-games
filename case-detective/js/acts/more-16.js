/* More sentences that act themselves out (2.47), part 16: to begin a thing ("labōrem incipit": the first of a long row of furrows; "carmen
   incēpit": the first note of a song), "nāvigāre coepērunt", and two wishes side by side ("aut manēre aut nāvigāre cupimus", "legere mālumus
   quam scrībere", "currere volō sed vōs nōn vultis"), each in a cloud on its own page of the open book. */
(function (root) {
"use strict";
var A = root.Acts, Y = A && A.Play, N = A && A.Nest; if (!Y || !N || !A.read || !A.Cards || !A.FX || !A.Bits) { return; }
var G = A.Stg, Lex = A.Lex, VERB = Lex.VERB, K = A.Cast, Q = A.Pic, T = A.Bits, X = Q.X, SIGN = Q.SIGN, FX = A.FX, P = K.P, S = K.S, C = K.C, LINE = C.LINE, E = G.E, u = G.u, GY = T.GY, mix = G.mix, stage0 = A.stage, CREAM = "#fffaf0";
function low(w) { return String(w).toLowerCase().replace(/[.,!?;:“”"‘’]/g, ""); }
function copy(w) { var o = {}, k; for (k in w) { o[k] = w[k]; } return o; }
function plain(e) { return String(e || "").replace(/<[^>]*>/g, ""); }

/* ---- to begin: the flag at the line over the head, and only the first piece is there; what is still to come is an outline */
if (!VERB["coepī"]) { VERB["coepī"] = { c: 3, s: "", f: "coep", q: "coept", deed: "nest" }; }
function flag(s, a, y, dx) { s.air.pic("start", SIGN.start, a.x + (dx || 0), y + 2 * Math.sin(s.L * 1.8), 1.7 * s.pop(s.V + 0.1), 1); }
var MOUND = "M-19,4C-17,-5 -9,-9 0,-8C9,-9 17,-5 19,4Z", NOTE = "M-2.600,3.500A3.300,2.500 0 1 0 1,2V-9L7,-11V-6L2.500,-4.500V3.500Z";
FX.startwork = { set: "ager", pos: [-104, 40], f: function (s) {
  var a = s.A, b = s.B, v = u(s.t, 0.2, 0.6), ph = s.q < 0 ? 0 : (s.q / 1.7) % 1, up = E.io(u(ph, 0, 0.3)) * (1 - E.in(u(ph, 0.36, 0.46))), hit = u(s.q, 0.75, 1, E.back), i, x, y = s.inner ? GY - 4 : GY + 4;
  if (!a.folk) { return; }
  a.p.lean = mix(12, -4, up) * v;
  a.p.F = T.mix2([19, -36], [mix(31, 19, up), mix(-34, -66, up)], v);
  a.p.n = T.mix2([-15, -24], [mix(19, 5, up), mix(-27, -52, up)], v);
  a.p.fr = mix(84, -6, up);
  a.p.mouth = up > 0.5 ? "o" : "smile";
  a.p.brow = 5;
  a.p.look = [0.8, 0.4];
  if (!a.hoes) { a.hoes = a.figs.map(function (f) { return new K.Thing("hoe", f.armF.hold1); }); }
  a.hoes.forEach(function (h) { h.at(0, 0, 0, 1, 1); });
  x = a.x + 62;
  for (i = 0; i < 4; i++) {
    s.air.pic("todo" + i, '<path d="' + MOUND + '" fill="' + CREAM + '" fill-opacity=".35" stroke="' + LINE + '" stroke-width="1.700" stroke-dasharray="4 3.500"/>', x + i * 43, y, i || hit < 0.05 ? s.pop(0.3 + i * 0.12) : 0, 1, 0, s.c.back);
  }
  s.air.pic("done", P("#8a5a34", MOUND) + S("M-9,-3H-4M5,-2H10", "#5f3b20", 2), x, y, Math.max(0.001, 1.12 * hit), hit > 0.02 ? 1 : 0, 0, s.c.back);
  if (b) {
    /* the whole row is the work */
    b.at(0, 0, 0.001, 0, 0);
    b.x = x + 66;
    if (b.block) { b.block.style.display = "none"; }
  }
  s.span = [a.x - a.wide / 2 - (a.m > 1 ? 34 : 14), x + 152, 146];
  /* (beside the way of the hoe) */
  flag(s, a, GY - (a.m > 1 ? 126 : 132), a.m > 1 ? -a.wide / 2 - 14 : -32);
} };
FX.startsong = { f: function (s) {
  var a = s.A, b = s.B, v = u(s.q, 0, 0.4), h, i, x, y, top = 134 + 100 * Math.max(0, a.folk ? a.figs[0].sz - 1.05 : 0);
  if (!a.folk) { return; }
  a.p.mouth = v > 0.3 ? (Math.sin(s.L * 7) > -0.3 ? "open" : "o") : "smile";
  a.p.head = 4 * Math.sin(s.L * 1.8) * v;
  a.p.look = [0.7, -0.2];
  a.p.F = T.mix2([15.5, -23], [30, -64 + 5 * Math.sin(s.L * 2.2)], v);
  /* (he has the song in his hand before he opens his mouth) */
  a.p.n = T.mix2([-16, -23], [10, -41], b ? 1 : v);
  a.commit(s.L);
  a.done = true;
  h = a.handN();
  if (b) { b.unblock(); b.at(h[0] - 1, h[1] + 7, 0.72 * s.in(b)); }
  h = a.pt(26, -70);
  for (i = 0; i < 4; i++) {
    x = h[0] + 22 + i * 25;
    y = h[1] - 6 - 7 * i;
    s.air.pic("n" + i, '<path d="' + NOTE + '" ' + (i ? 'fill="' + CREAM + '" fill-opacity=".6" stroke="' + LINE + '" stroke-width="1" stroke-dasharray="2.200 1.800"' : 'fill="' + C.REDD + '" stroke="' + LINE + '" stroke-width=".6"') + "/>", x, y + (i ? 0 : 2.5 * Math.sin(s.L * 4)), (i ? 1.5 : 2.2) * s.pop(s.V + (i ? 0.7 + 0.15 * i : 0.35)), 1);
  }
  s.span = [a.x - a.wide / 2 - 14, h[0] + 22 + 75 + 16, top + 18];
  flag(s, a, GY - top);
} };
/* "nihil agō": the arms hang down, there is nothing to do */
FX.idle = { pos: [-10, 84], f: function (s) {
  var a = s.A, b = s.B, v = u(s.q, 0, 0.4);
  if (!a.folk) { return; }
  if (b) { b.x = a.x + 76; b.stand(s, b.x, s.in(b)); }
  if (s.Ng) { s.nx = a.x - 88; }
  a.p.F = T.mix2([15.5, -23], [27, -44 + 2 * Math.sin(s.L * 2)], v);
  a.p.n = T.mix2([-16, -23], [-24, -42 + 2 * Math.sin(s.L * 2)], v);
  a.p.nb = -1;
  a.p.head = 7 * v;
  a.p.brow = -12 * v;
  a.p.mouth = v > 0.4 ? "frown" : "flat";
  a.p.look = [0.2, 0.7];
} };

/* one kind of sentence after the other: each function gives a scene, or null */
var KINDS = [];

/* "Soror labōrem incipit", "Audiō puellās quae carmen incipiunt", "Venīte ut labōrem incipiātis" */
KINDS.push(function (W, J, en) {
  var V = W.map(copy), k = 0;
  J.l.forEach(function (l) {
    var d = l[2] ? null : { "labor": "startwork", carmen: "startsong" }[W[l[1]].lemma];
    if (d && W[l[0]].lemma === "incipiō" && W[l[0]].r === "verb" && W[l[1]].r === "acc") { V[l[0]].deed = d; k++; }
  });
  return k ? stage0(V, J, en) : null;
});
/* "Frātrēs quōs laudō nāvigāre coepērunt": one deed, and the flag of the start */
KINDS.push(function (W, J, en) {
  var V = W.map(copy), k = 0;
  if (!W.some(function (x) { return x.lemma === "quī"; })) { return null; }
  J.l.forEach(function (l) { if (l[2] === "cl" && W[l[0]].lemma === "coepī" && /re$/.test(low(W[l[1]].w))) { V[l[1]].tag = "infinitive"; k++; } });
  return k ? stage0(V, J, en) : null;
});
/* "Amō cīvēs sine quibus nihil agō" */
KINDS.push(function (W, J, en) {
  var V = W.map(copy), k = 0;
  J.l.forEach(function (l) { if (W[l[0]].lemma === "agō" && W[l[0]].r === "verb" && W[l[1]].lemma === "nihil") { V[l[0]].deed = "idle"; k++; } });
  return k && W.some(function (x) { return low(x.w) === "sine"; }) ? stage0(V, J, en) : null;
});

/* ---- two wishes: a cloud on each page (the hearts at its corner a little smaller than in the cloud of one who thinks) */
SIGN.wished = '<g transform="scale(.72)">' + N.MARK.heart + "</g>";
SIGN.unwished = '<g transform="scale(.72)">' + N.MARK.unloved + "</g>";
/* (o: the verb's places, its text and person, what belongs to it, whose it is, what is mended) */
function wish(W, en, o) {
  var skip = {}, m, q;
  W.forEach(function (x, i) { if (o.w.indexOf(i) < 0 && (o.has || []).indexOf(i) < 0) { skip[i] = 1; } });
  m = A.read(W, { l: o.l || [], box: [] }, en, { skip: skip, w: o.w, lem: o.lem, text: o.text, f: { t: "pr", p: o.p } });
  if (!m) { A.why = "wish: " + A.why; return null; }
  if (o.who) { m.S = N.same(o.who, []); }
  /* (the ending of the finite verb says who it is) */
  if (o.end != null) { m.verb.stem = W[o.end].w; }
  if (o.mend) { o.mend(m); }
  q = Y.model(m, W, plain(en));
  if (!q) { A.why = "wish: " + A.why; }
  return q;
}
/* the plate of a page whose verb was said before: "quam" */
function plate(h, i, text) {
  var b0 = h.build;
  h.build = function (c) {
    var b, e;
    b0(c);
    b = c.ps[i];
    b.vb.root.remove();
    b.vb = new G.Verb(c.top, G.esc(text));
    e = b.vb.root.children;
    e[0].setAttribute("fill", "#4d3a22");
    e[1].setAttribute("fill", "#7d6138");
    e[1].setAttribute("stroke", CREAM);
    e[2].setAttribute("opacity", 0.3);
    e[3].setAttribute("fill", "#fff");
  };
  return h;
}
function at(W, f) { var r = []; W.forEach(function (x, i) { if (f(x, i)) { r.push(i); } }); return r; }
function infs(W) { return at(W, function (x) { return x.r === "verb" && VERB[x.lemma] && (A.form(x.lemma, x.w, null, "infinitive") || {}).inf; }); }
function text(W, l) { return l.slice().sort(function (a, b) { return a - b; }).map(function (i) { return W[i].w; }).join(" "); }

/* "Aut manēre aut nāvigāre cupimus" */
KINDS.push(function (W, J, en) {
  var c = at(W, function (x) { return low(x.w) === "aut"; }), v = at(W, function (x) { return x.r === "verb" && /^(cupiō|volō)$/.test(x.lemma); }), n = infs(W), f, q1, q2;
  if (W.length !== 5 || c.length !== 2 || v.length !== 1 || n.length !== 2) { return null; }
  f = A.form(W[v[0]].lemma, W[v[0]].w);
  if (!f) { return null; }
  q1 = wish(W, en, { w: [n[0]], lem: W[n[0]].lemma, text: W[n[0]].w, p: f.p, end: v[0] });
  q2 = q1 && wish(W, en, { w: [n[1], v[0]], lem: W[n[1]].lemma, text: text(W, [n[1], v[0]]), p: f.p, end: v[0] });
  if (!q2) { return null; }
  return A.Cards([{ q: q1, style: "cloud", help: "wished", pre: [[[c[0]], "", 0.1]] }, { q: q2, style: "cloud", help: "wished", pre: [[[c[1]], "", 0.1]] }], "either", W, en);
});
/* what one would rather not be: nobody laughs in those clothes */
function uneasy(d) {
  var o = copy(d);
  o.f = function (s) {
    var b = s.R && s.R.both, a = s.A, stars = s.air.burst;
    s.air.burst = function () {};
    d.f(s);
    s.air.burst = stars;
    if (!b || s.q < 0.4) { return; }
    [b, a].forEach(function (e) {
      if (!e.folk || e === b && s.q <= 1.3) { return; }
      e.p.eyes = "open"; e.p.mouth = "wobble"; e.p.brow = -12; e.p.sky = 0; e.p.look = [e === a ? 0.7 : -0.5, 0.3];
      e.p.F = [15.5, -23]; e.p.n = [-16, -23];
    });
    if (s.q > 1.3) { b.commit(s.L); }
  };
  return o;
}
/* "Legere mālumus quam scrībere", "Soror legere māvult quam currere", "Pauperēs esse mālumus quam fūrēs" */
KINDS.push(function (W, J, en) {
  var k = at(W, function (x) { return low(x.w) === "quam"; }), v = at(W, function (x) { return x.r === "verb" && x.lemma === "mālō"; }), n = infs(W), s, f, q1, q2, p, h;
  if (k.length !== 1 || v.length !== 1 || !n.length || n[0] > k[0]) { return null; }
  f = A.form("mālō", W[v[0]].w);
  if (!f) { return null; }
  if (n.length === 2 && n[1] === k[0] + 1 && n[1] === W.length - 1) {
    s = at(W, function (x) { return x.r === "nom"; });
    if (W.length !== 4 + s.length || s.length > 1) { return null; }
    q1 = wish(W, en, { w: [n[0], v[0]], has: s, l: s.map(function (i) { return [n[0], i, ""]; }), lem: W[n[0]].lemma, text: text(W, [n[0], v[0]]), p: f.p, end: v[0] });
    q2 = q1 && wish(W, en, { w: [n[1]], lem: W[n[1]].lemma, text: W[n[1]].w, p: f.p, who: q1.act });
    return q2 ? A.Cards([{ q: q1, style: "cloud", help: "wished" }, { q: q2, style: "cloud", pre: [[[k[0]], "", 0.1]] }], "gt", W, en) : null;
  }
  if (n.length === 1 && W[n[0]].lemma === "sum" && W.length === 5) {
    p = at(W, function (x) { return x.r === "nom"; });
    if (p.length !== 2 || p[0] > k[0] || p[1] !== k[0] + 1) { return null; }
    W = W.map(copy);
    W[p[0]].r = W[p[1]].r = "pred";
    q1 = wish(W, en, { w: [n[0], v[0]], has: [p[0]], l: [[n[0], p[0], ""]], lem: "sum", text: text(W, [n[0], v[0]]), p: f.p, end: v[0] });
    q2 = q1 && wish(W.concat([{ w: "esse", lemma: "sum", r: "verb" }]), en, { w: [W.length], has: [p[1]], l: [[W.length, p[1], ""]], lem: "sum", text: "esse", p: f.p, who: q1.act });
    if (q2) { q2.d = uneasy(q2.d); }
    h = q2 && A.Cards([{ q: q1, style: "cloud", help: "wished" }, { q: q2, style: "cloud" }], "gt", W, en);
    if (!h) { return null; }
    h.v[0].cue[k[0]] = h.v[0].cue[p[1]];
    h.v[0].cue.length = W.length;
    return plate(h, 1, W[k[0]].w);
  }
  return null;
});
/* "Currere volō sed vōs nōn vultis": the same deed in both clouds, and the second one is crossed out */
KINDS.push(function (W, J, en) {
  var n = infs(W), v = at(W, function (x) { return x.r === "verb" && x.lemma === "volō"; }), z = at(W, function (x) { return x.r === "verb" && x.lemma === "nōlō"; }), c = at(W, function (x) { return low(x.w) === "sed"; }), s = at(W, function (x) { return x.r === "nom"; }), f, g, q1, q2;
  if (W.length !== 5 || n.length !== 1 || v.length !== 1 || z.length !== 1 || c.length !== 1 || s.length !== 1 || s[0] < c[0]) { return null; }
  f = A.form("volō", W[v[0]].w);
  g = A.form("nōlō", W[z[0]].w.replace(" ", "_"));
  if (!f || !g) { A.why = "nor: form"; return null; }
  q1 = wish(W, en, { w: [n[0], v[0]], lem: W[n[0]].lemma, text: text(W, [n[0], v[0]]), p: f.p, end: v[0] });
  q2 = q1 && wish(W, en, { w: [z[0]], has: s, l: [[z[0], s[0], ""]], lem: W[n[0]].lemma, text: W[z[0]].w, p: g.p });
  return q2 ? A.Cards([{ q: q1, style: "cloud", help: "wished" }, { q: q2, style: "cloud", help: "unwished", deny: true, pre: [[[c[0]], "", 0.1]] }], "but", W, en) : null;
});
/* "Librōs mālumus quam lūdōs": games with dice and a ball */
KINDS.push(function (W, J, en, e) {
  var V;
  if (!/\bgames\b/.test(e) || !W.some(function (x) { return x.lemma === "mālō"; }) || !W.some(function (x) { return x.lemma === "lūdus" && x.r === "acc"; })) { return null; }
  V = W.map(function (x) { x = copy(x); if (x.lemma === "lūdus") { x.lemma = "a game"; } return x; });
  return stage0(V, J, en);
});

A.stage = function (W, J, en) {
  var h = stage0(W, J, en), why = A.why, i;
  if (h || !W || !J || !J.l) { return h; }
  for (i = 0; i < KINDS.length; i++) {
    A.why = "";
    h = KINDS[i](W, J, en, plain(en).toLowerCase());
    if (h) { return h; }
    if (A.why) { why = "16: " + A.why; }
  }
  A.why = why;
  return null;
};
void X;
})(typeof window === "undefined" ? global : window);
