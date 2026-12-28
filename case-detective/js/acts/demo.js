/* acts-demo.html: every sentence that is acted out, a chapter at a time (tap a picture to play it).
   acts-demo.html?new lists instead the sentences that could put themselves together (js/acts/stage.js) but are not in the
   list of js/acts/plays.js yet: look at each picture, and if it says what the sentence says, add its mark to the list. */
(function () {
"use strict";
var A = window.Acts, L = window.Lines, C = window.CD_COURSES, main = document.getElementById("main"), bar = document.getElementById("bar"), say = document.getElementById("say");
var fresh = /[?&]new\b/.test(location.search), got = {}, stages = [], now = 0;

function el(tag, cls, text) { var e = document.createElement(tag); e.className = cls || ""; if (text != null) { e.textContent = text; } return e; }
function unit(n) { return C.units.filter(function (u) { return u.chapter === n; })[0]; }
/* the chapter's files, one after the other, then go on */
function load(n, done) {
  var list = [unit(n).src].concat(unit(n).more || []).filter(function (s) { return s && !got[s]; });
  (function next() {
    var src = list.shift(), s;
    if (!src) { done(); return; }
    s = document.createElement("script");
    s.src = src;
    s.onload = s.onerror = function () { got[src] = 1; next(); };
    document.body.appendChild(s);
  }());
}
function files(n) {
  var k = String(n), out = n === 2 ? window.CD_DATA.files.slice() : [], U = window.CD_UNITS || {}, M = window.CD_MORE || {};
  if (U[k]) { out = out.concat(U[k].files || []); }
  Object.keys(M).sort().forEach(function (m) { if (parseInt(m, 10) === n) { out = out.concat(M[m].files || []); } });
  return out;
}
function card(q, act) {
  var c = el("div", "cell"), box = el("div", "act"), scene = el("div", "act-scene"), tap = el("button", "act-tap"), en = el("p", "en"), st;
  en.innerHTML = q.translation || "";
  tap.type = "button";
  tap.setAttribute("aria-label", "Play the scene: " + en.textContent);
  box.appendChild(scene);
  box.appendChild(tap);
  c.appendChild(box);
  c.appendChild(el("p", "la", q.words.map(function (w) { return w.w; }).join(" ")));
  c.appendChild(en);
  c.appendChild(el("p", "id", q.id + (fresh ? " · " + A.mark(q.words, q.translation) : "")));
  main.appendChild(c);
  st = new A.Stg.Stage(scene);
  st.still = true;
  st.load(act.s, act.i);
  st.svg.setAttribute("aria-label", en.textContent);
  st.play(0, 0);
  tap.addEventListener("click", function () { st.still = false; st.play(0, 0.1); });
  stages.push(st);
}
function show(n) {
  now = n;
  Array.prototype.forEach.call(bar.children, function (b) { b.setAttribute("aria-pressed", b.textContent === String(n) ? "true" : "false"); });
  load(n, function () {
    if (now !== n) { return; }     /* another chapter has been chosen since */
    var seen = {}, all = 0, marks = [], area;
    stages.forEach(function (s) { s.stop(); });
    stages = [];
    main.textContent = "";
    files(n).forEach(function (f) {
      (f.questions || []).forEach(function (q) {
        var k, a, s;
        if (!q.words || !q.words.length) { return; }
        k = A.mark(q.words, q.translation);
        if (seen[k]) { return; }
        seen[k] = 1;
        all++;
        a = A.find(q.words, q.translation);
        if (!fresh) { if (a) { card(q, a); } return; }
        if (!a) { s = A.stage(q.words, L.links(q.words), q.translation); if (s) { marks.push(k); card(q, { s: s, i: 0 }); } }
      });
    });
    say.textContent = "Chapter " + n + ": " + stages.length + " of " + all + " sentences" + (fresh ? " could be acted out and are not in the list yet." : ". Tap a picture to play it.");
    if (fresh && marks.length) { area = el("textarea"); area.readOnly = true; area.value = marks.join(""); area.setAttribute("aria-label", "The marks of these sentences"); say.appendChild(area); }
  });
}
C.units.forEach(function (u) {
  var b = el("button", "ch", String(u.chapter));
  b.type = "button";
  b.addEventListener("click", function () { show(u.chapter); });
  bar.appendChild(b);
});
show(+(/[?&]chapter=(\d+)/.exec(location.search) || [0, 2])[1]);
}());
