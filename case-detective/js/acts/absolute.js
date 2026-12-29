/* The ablative absolute on the pages of the open book (2.46). "Signō datō" is cut loose from the rest of the sentence: it has a picture of
   its own in a dashed frame, and the whole phrase stands on one plate over it. What the sentence says is on the other page. The sign
   between the pages tells how the two hang together: first this, then that; at the same time; because; and yet. */
(function (root) {
"use strict";
var A = root.Acts, Y = A && A.Play, N = A && A.Nest; if (!Y || !N || !A.read || !A.Cards) { return; }
var G = A.Stg, VERB = A.Lex.VERB, TEAL = "#0f7280", DARK = "#0a4a54", CREAM = "#fffaf0", stage0 = A.stage;
function low(w) { return String(w).toLowerCase().replace(/[.,!?;:“”"‘’]/g, ""); }
function copy(w) { var o = {}, k; for (k in w) { o[k] = w[k]; } return o; }
function no(why) { A.why = "absolute: " + why; return null; }
function num(a, b) { return a - b; }

/* the frame and the plate of the phrase that is cut loose */
function loosen(h, p, text, gone) {
  var b0 = h.build, f0 = h.frame;
  h.build = function (c) {
    var b, e, t;
    b0(c);
    b = c.ps[0];
    e = b.p0.firstChild;
    e.setAttribute("stroke", TEAL);
    e.setAttribute("stroke-width", 4);
    e.setAttribute("stroke-dasharray", "10 6");
    b.vb.root.remove();
    b.vb = new G.Verb(c.top, G.esc(text));
    e = b.vb.root.children;
    e[0].setAttribute("fill", DARK);
    e[1].setAttribute("fill", TEAL);
    e[1].setAttribute("stroke", CREAM);
    e[2].setAttribute("opacity", 0.3);
    e[3].setAttribute("fill", "#fff");
    /* (its words stand on that one plate, not a second time under the figures) */
    c.row = c.row.filter(function (r) {
      if (r.b !== b || gone.indexOf(low(r.text)) < 0) { return true; }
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

/* "signō datō", "rēge dīcente", "Caesare duce": undefined if the sentence has none, null if it has no picture */
function absolute(W, J, en) {
  var a = J.l.filter(function (l) { return l[2] === "abs"; }), box = (J.box || [])[0], M = W.length, inn = {}, out = {}, h, p, i, V, L1, L2, m1, m2, q1, q2, f, z, v = [], same, link, text, gone, ps, r, deny = false,
    e = String(en || "").replace(/<[^>]*>/g, "").toLowerCase(), noun2 = false;
  if (a.length !== 1 || !box || (J.box || []).length !== 1) { return undefined; }
  h = a[0][0];
  p = a[0][1];
  box.forEach(function (j) { inn[j] = 1; });
  if (!inn[h] || !inn[p]) { return undefined; }
  for (i = 0; i < M; i++) { if (!inn[i]) { out[i] = 1; } }
  V = W.map(copy);
  /* the main clause: one verb, or none that this stage reads */
  for (i = 0; i < M; i++) { if (!inn[i] && W[i].r === "verb") { v.push(i); } }
  if (v.length !== 1) { return no("main: " + v.length + " verbs"); }
  L2 = J.l.filter(function (l) { return !inn[l[0]] && !inn[l[1]]; }).map(function (l) { return l.slice(); });
  if (L2.some(function (l) { return l[2] === "cl"; })) { return no("main: more clauses"); }
  f = A.form(W[v[0]].lemma, W[v[0]].w, null, W[v[0]].tag);
  if (!f) { return no("main: form " + W[v[0]].w); }
  m2 = A.read(V, { l: L2, box: [] }, en, { skip: inn, w: [v[0]], lem: W[v[0]].lemma, text: W[v[0]].w, f: copy(f) });
  if (!m2) { return no("main: " + A.why); }
  if (m2.no != null) { deny = m2.no; m2.no = null; }
  /* the phrase: a noun as the one who does it, and the participle as its verb */
  V[h].r = "nom";
  L1 = J.l.filter(function (l) { return inn[l[0]] && inn[l[1]] && l !== a[0]; }).map(function (l) { return l.slice(); });
  L1.forEach(function (l) { if (l[0] === h && l[2] === "adj") { V[l[1]].r = "nom"; } });
  text = [h, p].concat(L1.filter(function (l) { return l[0] === h && l[2] === "adj"; }).map(function (l) { return l[1]; })).sort(num);
  gone = [Y.clean(text.filter(function (j) { return j !== p; }).map(function (j) { return W[j].w; }).join(" ")).toLowerCase(), low(W[p].w)];
  r = /^(mē|nōbīs)$/.test(low(W[h].w)) ? 1 : /^(tē|vōbīs)$/.test(low(W[h].w)) ? 2 : 3;
  z = /(īs|ibus|ābus|ēbus|vōbīs|nōbīs)$/.test(low(W[h].w)) && !/^(litterīs)$/.test(low(W[h].w));
  if (VERB[W[p].lemma] && W[p].lemma !== "sum" && !A.Lex.WHO[W[p].lemma]) {
    same = /n(te|tī|tibus)$/.test(low(W[p].w));
    f = same ? { t: "pr", p: 3 } : { t: "pf", p: 3, pass: !VERB[W[p].lemma].dep && !VERB[W[p].lemma].semi };
    f.p = r + (z ? 3 : 0);
    V[p].r = "verb";
    L1.push([p, h, ""]);
    m1 = A.read(V, { l: L1, box: [] }, en, { skip: out, w: [p], lem: W[p].lemma, text: W[p].w, f: f });
  } else {
    noun2 = same = true;
    V.push({ w: "est", lemma: "sum", r: "verb" });
    V[p].r = "pred";
    L1.push([M, h, ""], [M, p, "pred"]);
    m1 = A.read(V, { l: L1, box: [] }, en, { skip: out, w: [M], lem: "sum", text: "est", f: { t: "pr", p: r + (z ? 3 : 0) } });
  }
  if (!m1) { return no("phrase: " + A.why); }
  if (!m1.S) { return no("phrase: nobody"); }
  /* "hīs audītīs": these things */
  if (/^(hic|ille|is)$/.test(m1.S.lem) && /\b(this|that|things?)\b/.test(e) && m1.S.kind === "folk") { m1.S.kind = "thing"; m1.S.art = "res"; m1.S.flag = "a"; delete m1.S.who; }
  q1 = Y.model(m1, V, e);
  if (!q1) { return no("phrase: " + A.why); }
  q2 = Y.model(m2, V, e);
  if (!q2) { return no("main: " + A.why); }
  q1.V.t = same ? /^(since|although|because) [a-z ]*\b(is|are|am)\b[^,]*,/.test(e) ? "pr" : q2.V.t : /^(fu|fp)$/.test(q2.V.t) ? "fu" : "pf";
  link = /\b(although|though)\b/.test(e) || W.some(function (w) { return low(w.w) === "tamen"; }) ? "but" : /\b(since|because)\b/.test(e) ? "because" : same && !/^if\b/.test(e) ? "when" : "so";
  ps = [{ q: q1 }, { q: q2, pre: [] }];
  W.forEach(function (w, j) { if (low(w.w) === "tamen" && !inn[j]) { ps[1].pre.push([[j], "", 0.1]); } });
  if (deny !== false) { ps[1].deny = true; ps[1].pre.push([[deny], "no", 0.25]); }
  z = A.Cards(ps, link, V, en);
  if (!z) { return no("pages: " + A.why); }
  z.v[0].cue.length = M;
  return loosen(z, ps[0], Y.clean(text.map(function (j) { return W[j].w; }).join(" ")), gone);
}
A.stage = function (W, J, en) {
  var h;
  if (J && J.l) {
    A.why = "";
    h = absolute(W, J, en);
    if (h !== undefined) { return h; }
  }
  return stage0(W, J, en);
};
})(typeof window === "undefined" ? global : window);
