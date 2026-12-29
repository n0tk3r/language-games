/* More sentences that act themselves out (2.47), part 20. */
(function (root) {
"use strict";
var A = root.Acts, Y = A && A.Play, N = A && A.Nest; if (!Y || !N || !A.read || !A.Cards) { return; }
var G = A.Stg, Lex = A.Lex, K = A.Cast, Q = A.Pic, T = A.Bits, X = Q.X, SIGN = Q.SIGN, stage0 = A.stage;
function low(w) { return String(w).toLowerCase().replace(/[.,!?;:“”"‘’]/g, ""); }
function copy(w) { var o = {}, k; for (k in w) { o[k] = w[k]; } return o; }
function plain(e) { return String(e || "").replace(/<[^>]*>/g, ""); }

/* one kind of sentence after the other: each function gives a scene, or null */
var KINDS = [], MARK = N.MARK, FX = A.FX, C = K.C, LINE = C.LINE, P = K.P, Sv = K.S, grp = K.grp, GY = T.GY, u = G.u, E = G.E;
function tree(L, i, out) { out[i] = 1; L.forEach(function (l) { if (l[0] === i && !out[l[1]]) { tree(L, l[1], out); } }); return out; }

/* ---- "docet vītam brevem esse", "nescit eum hīc esse": somebody with a cloud, a bubble or a board in which the infinitive plays (nest.js), for the
   main verbs that have only a few sentences.
   z: { main, sub, inf: the places of the main verb, of the accusative with the infinitive and of the infinitive (its helper after it), o: [what he
   does, the sign on the panel, 1], lem, f, deed: how the infinitive is read, ex: see build in nest.js, set: where it is, mend: a last touch to the second half } */
function tell(W, J, en, z) {
  var M = W.length, V = W.map(copy), b = z.inf[0], L, in2 = {}, s1 = {}, s2 = {}, i, f1, f2, m1, m2, q1, q2, w = low(W[z.sub].w), text, ex = z.ex || {}, h, n0, f0;
  L = J.l.filter(function (l) { return l[2] !== "cl"; }).map(function (l) { return [z.inf.indexOf(l[0]) >= 0 ? b : l[0], l[1], l[2]]; });
  if (!L.some(function (l) { return l[1] === z.sub; })) { L.push([b, z.sub, ""]); }
  tree(L, b, in2);
  z.inf.forEach(function (i) { in2[i] = 1; });
  (z.also || []).forEach(function (i) { in2[i] = 1; });
  for (i = 0; i < M; i++) { if (in2[i]) { s1[i] = 1; } else { s2[i] = 1; } }
  f1 = A.form(W[z.main].lemma, W[z.main].w, null, W[z.main].tag);
  if (!f1 || f1.pass || f1.sub) { A.why = "tell: main form"; return null; }
  m1 = A.read(V, { l: L, box: [] }, en, { skip: s1, w: [z.main], lem: W[z.main].lemma, text: W[z.main].w, f: f1, main: true });
  if (!m1) { A.why = "tell: main: " + A.why; return null; }
  if (["O", "D", "P", "A", "C", "T", "at", "to", "from", "about", "N", "K"].some(function (k) { return m1[k]; }) || m1.no != null || m1.S && m1.S.kind !== "folk") { A.why = "tell: main with more"; return null; }
  q1 = Y.model(m1, V, plain(en));
  if (!q1) { A.why = "tell: " + A.why; return null; }
  q1.act.num = Math.min(2, q1.act.num);
  /* the accusative does what the infinitive tells */
  V[z.sub].r = "nom";
  if (V[z.sub].pl == null) { V[z.sub].pl = /^(nōs|vōs)$/.test(w); }
  f2 = copy(z.f);
  f2.p = w === "mē" ? 1 : w === "tē" ? 2 : w === "nōs" ? 4 : w === "vōs" ? 5 : V[z.sub].pl ? 6 : 3;
  z.inf.forEach(function (i) { V[i].r = "verb"; });
  if (z.deed) { V[b].deed = z.deed; }
  text = z.inf.slice().sort(function (x, y) { return x - y; }).map(function (i) { return W[i].w; }).join(" ");
  m2 = A.read(V, { l: L, box: [] }, en, { skip: s2, w: z.inf, lem: z.lem || W[b].lemma, text: text, f: f2 });
  if (!m2 || !m2.S) { A.why = "tell: infinitive: " + A.why; return null; }
  if (m2.no != null) { A.why = "tell: not"; return null; }
  if (m2.S.kind === "self") { m2.S = N.same(q1.act, m2.S.all); }
  m2.S.cs = "acc";
  if (m2.P) { m2.P.cs = "acc"; }
  m2.ask = false;
  if (z.mend) { z.mend(m2, q1); }
  q2 = Y.model(m2, V, plain(en));
  if (!q2) { A.why = "tell: " + A.why; return null; }
  q2.inner = true;
  h = N.build(q1, q2, z.o, false, en, V, ex);
  if (h && z.set) { q1.d.set = z.set; }
  if (h && z.dress) {
    /* the panel is a school board, or the letter itself */
    n0 = q1.d.nest;
    f0 = q1.d.f;
    q1.d.nest = function (c, q, tm) { n0(c, q, tm); z.dress(c.s, c.s.nest); };
    q1.d.f = function (s) { f0(s); z.each(s, s.nest, s.sub ? u(s.t, s.sub.t0 - 0.2, s.sub.t0 + 0.2) : 0); };
  }
  return h;
}
/* the one main verb, the one infinitive that hangs on it, and its accusative */
function parts(W, J, main, inf, help) {
  var v = -1, b = -1, h = -1, s = -1, n = 0;
  if ((J.box || []).length) { return null; }
  W.forEach(function (x, i) {
    if (x.r !== "verb") { return; }
    n++;
    if (x.lemma === main && v < 0) { v = i; } else if (x.lemma === inf) { b = i; } else if (x.lemma === help) { h = i; }
  });
  if (n !== (help ? 3 : 2) || v < 0 || b < 0 || help && h < 0) { return null; }
  J.l.forEach(function (l) { if ((l[0] === b || l[0] === h) && /^(asubj|acc)$/.test(W[l[1]].r) && (s < 0 || W[l[1]].r === "asubj")) { s = l[1]; } });
  return s < 0 ? null : { main: v, sub: s, inf: h < 0 ? [b] : [b, h], f: { t: /isse$/.test(low(W[b].w)) ? "pf" : "pr" } };
}

/* what stands on the panels: a letter, a strong arm (large enough to be seen at the corner), the owl of those who have learned something */
MARK.letter20 = '<g transform="scale(.800)">' + X.epistula[0] + "</g>";
MARK.arm20 = '<g transform="scale(1.350)">' + MARK.arm + "</g>";
MARK.owl20 = '<g transform="scale(1.050)">' + SIGN.sapiens + "</g>";

KINDS.push(function (W, J, en) {
  var z = parts(W, J, "dīcō", "currō", "possum");
  if (!z) { return null; }
  z.o = ["say", "", 1];
  z.ex = { help: "arm20" };
  return tell(W, J, en, z);
});
KINDS.push(function (W, J, en) {
  var z = parts(W, J, "teneō", "dīcō");
  if (!z || W[0].lemma !== "memoria") { return null; }
  W = W.map(copy);
  W[0].aside = "@memoria";
  z.o = ["know", "", 1];
  return tell(W, J, en, z);
});
KINDS.push(function (W, J, en) {
  var z = parts(W, J, "doceō", "sum");
  if (!z) { return null; }
  z.o = ["say", "", 1];
  z.ex = { kind: "view" };
  /* the board stands on its legs, and he points to it with a stick */
  z.dress = function (s, b) {
    b.legs = K.el("path", { fill: "none", stroke: "#6f4524", "stroke-width": 6, "stroke-linecap": "round", d: "M" + (b.X - 96) + ",178L" + (b.X - 104) + ",206M" + (b.X + 96) + ",178L" + (b.X + 104) + ",206" }, b.g);
    b.g.insertBefore(b.legs, b.g.firstChild);
    b.stick = grp(s.c.front);
  };
  z.each = function (s, b, on) {
    var h, v = u(on, 0.6, 1), x, y;
    b.legs.setAttribute("opacity", K.n(v));
    if (!s.A.folk) { return; }
    s.A.p.F = T.mix2([15.5, -23], [31, -47], u(s.q, -0.05, 0.3));
    s.A.commit(s.L);
    h = s.A.handF();
    x = b.X - b.w + 9;
    y = 92 + 5 * Math.sin(s.L * 2.6);
    x = h[0] + (x - h[0]) * v;
    y = h[1] + (y - h[1]) * v;
    b.stick.innerHTML = v > 0.02 ? Sv("M" + K.n(h[0] - 5) + "," + K.n(h[1] + 5) + "L" + K.n(x) + "," + K.n(y), LINE, 5.4) + Sv("M" + K.n(h[0] - 5) + "," + K.n(h[1] + 5) + "L" + K.n(x) + "," + K.n(y), "#c98a3c", 2.6) : "";
  };
  return tell(W, J, en, z);
});
KINDS.push(function (W, J, en) {
  var z = parts(W, J, "nesciō", "sum");
  if (!z) { return null; }
  z.o = ["doubt", "ask2", 1];
  z.also = W.map(function (x, i) { return x.lemma === "hīc" ? i : -1; }).filter(function (i) { return i >= 0; });
  return tell(W, J, en, z);
});
KINDS.push(function (W, J, en) {
  var z = parts(W, J, "scrībō", "valeō");
  if (!z) { return null; }
  z.o = ["say", "letter20", 1];
  z.ex = { kind: "view", deed: FX.write };
  /* the panel is what stands in the letter: a scroll, unrolled, and a light that leads to it from the sheet in his hand */
  z.dress = function (s, b) {
    var W = b.w, a = b.p.firstChild, rod = "";
    a.setAttribute("fill", "#f9eecd");
    a.setAttribute("stroke", LINE);
    a.setAttribute("stroke-width", 2.4);
    [4 - W, W - 4].forEach(function (x) { rod += '<rect x="' + (x - 7) + '" y="-75" width="14" height="150" rx="6" fill="#d9a441" stroke="' + LINE + '" stroke-width="2.200"/><path d="M' + (x - 2) + ',-66V66" stroke="#f3c659" stroke-width="2.400" stroke-linecap="round"/>'; });
    b.rods = grp(b.p, rod);
    if (b.mark) { b.p.appendChild(b.mark); }
    b.glow = K.el("path", { fill: "#fff3b0" }, b.g);
    b.g.insertBefore(b.glow, b.g.firstChild);
  };
  z.each = function (s, b, on) {
    var x = s.A.x + 66;
    b.glow.setAttribute("d", "M" + K.n(x) + ",128L" + (b.X - b.w) + ",48V178L" + K.n(x) + ",162Z");
    b.glow.setAttribute("opacity", K.n(0.6 * u(on, 0.5, 1)));
  };
  return tell(W, J, en, z);
});
KINDS.push(function (W, J, en) {
  var z = parts(W, J, "discō", "valeō");
  if (!z) { return null; }
  z.o = ["know", "owl20", 1];
  z.set = "ludus";
  z.deed = "well";
  /* a city that is strong */
  z.mend = function (m) { m.verb.deed = "be"; m.P = { i: -1, lem: "fortis", r: "pred", cs: "acc", kind: "adj", isAdj: true, num: 1, deg: 0, adj: [], all: [], prep: "" }; };
  return tell(W, J, en, z);
});
KINDS.push(function (W, J, en) {
  var z = parts(W, J, "habeō", "sum");
  if (!z) { return null; }
  z.o = ["know", "", 1];
  return tell(W, J, en, z);
});
KINDS.push(function (W, J, en) {
  var z = parts(W, J, "dīcō", "nōlō");
  if (!z) { return null; }
  z.o = ["say", "", 1];
  z.deed = "spurn";
  z.ex = { help: "unloved" };
  return tell(W, J, en, z);
});
KINDS.push(function (W, J, en) {
  var z = parts(W, J, "volō", "faciō");
  if (!z || low(W[0].w) !== "quid") { return null; }
  W.forEach(function (x, i) { if (/^(mē|tē)$/.test(low(x.w))) { z.sub = i; } });
  if (W[z.sub].lemma !== "ego") { return null; }
  z.o = ["want", "heart", 2];
  return tell(W, J, en, z);
});

/* ---- "Geminī magnum labōrem suscēpērunt": two boys who look alike, one at each side of the great load, and they lift it together */
Lex.WHO["@twins20"] = "puer puer puer";
KINDS.push(function (W, J, en) {
  if (W[0].lemma !== "geminus" || W[0].r !== "nom" || J.l.some(function (l) { return l[2] === "adj" && l[1] === 0; }) || !W.some(function (x) { return x.lemma === "suscipiō"; })) { return null; }
  W = W.map(copy);
  W[0].lemma = "@twins20";
  W[0].pl = true;
  W.forEach(function (x) { if (x.lemma === "suscipiō") { x.deed = "shoulder20"; } });
  return stage0(W, J, en);
});
/* each of a group turns his own way: p.fs[i] */
function facing(a) {
  if (a.turned20) { return; }
  a.turned20 = true;
  a.commit = function (L) {
    var p = this.p, i, q, j;
    for (i = this.m - 1; i >= 0; i--) {
      q = {};
      for (j in p) { q[j] = p[j]; }
      q.x = p.xs[i];
      q.y = GY - (p.sky || 0);
      q.f = p.fs[i];
      q.s = this.figs[i].sz;
      q.turn = 1.5;
      G.alive(q, L, this.seed + i * 1.7);
      this.figs[i].pose(q);
    }
  };
}
/* a place for a sign that does not stand beside a head */
function near20(x, y, z) { return { near20: true, fl: "a", w: 0, now: [x, y, z], top: function () { return [x, y]; } }; }
FX.shoulder20 = { pos: [-6, 6], f: function (s) {
  var a = s.A, b = s.B, v = u(s.q, 0.15, 1, E.io), g = u(s.q, -0.35, 0), r, y, w = 1.2 * Math.sin(s.L * 9) * v * (1 - u(s.q, 1.1, 1.5)), x;
  if (!b || !a.folk || a.m !== 2) { FX.lift.f(s); return; }
  facing(a);
  b.unblock();
  /* (a load as wide as the two words under it; the boys' own word stands to the left of it) */
  r = b.w / 2 * 1.5;
  x = r + 29;
  y = G.mix(GY - r + 4, GY - 68, v) + w;
  b.at(0, y, s.in(b) * 1.5);
  a.p.x = -x - 26;
  /* (the sign of "magnus" on its rim, not on a face and not under the verb) */
  (s.signs || []).forEach(function (g) { if (g.e === b || g.e.near20) { g.e = near20(-0.62 * r - 8, y - 0.62 * r - 16, b.now[2]); } });
  a.p.xs = [-x, x];
  a.p.fs = [1, -1];
  /* they bend down to it, take it from below and stand up again */
  a.p.F = T.mix2([15.5, -23], [29, G.mix(-24, -44, v)], g);
  a.p.n = T.mix2([-16, -23], [22, G.mix(-17, -36, v)], g);
  a.p.nb = 1;
  a.p.lean = 9 * g * (1 - v) - 3 * v;
  a.p.brow = 9 * g;
  a.p.mouth = s.q > 1.4 ? "open" : g > 0.5 ? "grit" : "smile";
  a.commit(s.L);
  a.done = true;
  s.air.burst("glad", s.V + 1.3, 0, y - r);
} };

/* ---- "Equus ferōx in agrō iacēbat": a horse that lies in the field, and is fierce all the same */
KINDS.push(function (W, J, en) {
  if (!W.some(function (x) { return x.lemma === "iaceō"; }) || W[0].lemma !== "equus") { return null; }
  W = W.map(copy);
  W[0].lemma = "@horse20";
  W.forEach(function (x) { if (x.lemma === "iaceō") { x.deed = "lying20"; } });
  return stage0(W, J, en);
});
(function () {
  var H = "#9a5f35", D = "#5e3620";
  function legs(d) { return Sv(d, LINE, 9) + Sv(d, H, 5); }
  X.horse20 = [
    /* the tail on the ground, the legs that lie under him */
    Sv("M-30,-16C-42,-15 -46,-6 -56,-3", LINE, 8.6) + Sv("M-30,-16C-42,-15 -46,-6 -56,-3", D, 5.4) + legs("M14,-9L37,-7.500L24,-1") +
    P(H, "M-31,-12C-34,-27 -15,-31 2,-28C9,-31 15,-42 20,-49L22,-57L27,-50C36,-47 40,-39 43,-34C43,-29 37,-27.500 33,-31L28,-34C27,-26 28,-17 25,-9C16,1 -26,3 -31,-12Z") +
    legs("M-20,-5Q-10,-15 -3,-6L12,-1.500") + Sv("M-26,-16Q-12,-22 -5,-11", D, 1.8) +
    /* a mane that stands on end, the ear laid back, a brow over the eye */
    P(D, "M20,-51L12,-54L14,-47L6,-48L9,-41L1,-40L6,-34L1,-29C10,-31 18,-39 23,-48Z", 1.6) + K.S("M26.500,-44L33,-40.500", LINE, 2.6) + '<circle cx="31" cy="-38" r="1.900" fill="' + LINE + '"/><circle cx="40" cy="-33.500" r="1.200" fill="' + LINE + '"/>',
    100, 60, 2];
})();
Lex.THING["@horse20"] = "horse20 g";
FX.lying20 = { f: function (s) {
  var a = s.A, z = 1.5, t, x, y, h;
  if (a.x1 == null) { a.x1 = a.x - 8; }
  a.stand(s, a.x1, s.in(a));
  a.at(a.now[0], a.now[1] + 4, a.now[2] * z * (1 + 0.008 * Math.sin(s.L * 2.4)));
  /* the sign of the fierce one in front of his brow */
  x = a.now[0] + 50 * a.z * z;
  y = a.now[1] - 62 * a.z * z;
  (s.signs || []).forEach(function (g) { if (g.e === a || g.e.near20) { g.e = near20(x, y, a.now[2]); } });
  /* he snorts */
  t = (s.L * 0.8) % 1;
  x = a.now[0] + 46 * a.z * z;
  y = a.now[1] - 31 * a.z * z;
  h = Sv("M0,0L12,4M-4,6L4,15M-1,3L9,11", LINE, 2.4);
  s.air.pic("snort", h, x + 9 * t, y + 4 * t, 0.7 + 0.4 * t, u(s.q, 0, 0.3) * Math.min(1, t * 6) * (1 - u(t, 0.6, 1)));
} };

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
