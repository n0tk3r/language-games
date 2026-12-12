#!/usr/bin/env node
/* Climb to Consul: checks before publishing.  Run: node tools/check.js  (from the climb-to-consul folder or anywhere)
 * Loads ../latin-common/js/words.js in a vm context and js/logic.js, then for every word of grades 6 and 8 in the
 * ready chapters, for every chapter a player can be in and for many random seeds, builds every kind of question
 * and asserts what SPEC.md asks; then the scheduling rules, Erase Away and the trick-verb ring.
 * Prints a summary and exits non-zero on any failure. */
"use strict";
const path = require("path");
const fs = require("fs");
const vm = require("vm");

const HERE = path.join(__dirname, "..");
const S = require(path.join(HERE, "..", "latin-common", "js", "shell.js"));
const L = require(path.join(HERE, "js", "logic.js"));
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(HERE, "..", "latin-common", "js", "words.js"), "utf8"), ctx, { filename: "words.js" });
const W = ctx.window.LATIN_WORDS;

const SEEDS = +(process.env.SEEDS || 24);
let checks = 0, fails = 0;
const failures = [];
const counts = { quaestor: 0, aedile: 0, praetor: 0, rows: 0, consul: 0, praetorT: 0, rounds: 0, erase: 0, slips: 0, decoys: 0, decoyMore: 0, latinDecoys: 0, lookAlike: 0, ring: 0, three: 0 };
function ok(cond, msg) { checks++; if (!cond) { fails++; if (failures.length < 60) { failures.push(msg); } } return cond; }
const key = L.key;
const byId = {};
W.words.forEach((w) => { byId[w.id] = w; });
const notes = [];   /* things for the data owner: printed, not failures */

/* ---------------------------------------------------- independent content checks
   These do not use the game's own sense rules (L.senses, L.related): they tokenise the meanings their own way. */
const STOP = new Set(("the a an to be of from with for in on at by and or as into up out off away down back over upon about " +
  "one's oneself someone something it its he she they his her their this that is are not no m f pl usually").split(" "));
function contentWords(w) {
  return [...new Set(String(w.mean).toLowerCase().replace(/\([^)]*\)/g, " ").split(/[^a-z'-]+/).filter((x) => x && !STOP.has(x)))];
}
function overlap(a, b) { const cb = contentWords(b); return contentWords(a).filter((t) => cb.includes(t)); }
/* Pairs that share a content word but were reviewed and may be offered against each other (one is not a
   meaning of the other). Any other pair that shares a content word must never be offered: the test fails. */
const REVIEWED = {
  "01-valeo|03-habeo": "be strong, have power / have, hold: 'have power' is not 'have'",
  "01-valeo|05-supero": "have power / have the upper hand, surpass: different",
  "03-habeo|05-supero": "have, hold / have the upper hand: different",
  "03-habeo|06-possum": "have, hold / be able, have power: different",
  "05-supero|06-possum": "have the upper hand / have power: different",
  "21-iterum|23-umquam": "a second time / at any time: different",
  "21-scio|25-nescio": "know / not know: opposites, a fair contrast",
  "25-ait|25-nego": "he says / deny, say that ... not: different",
  "05-propter|06-quare": "because of (preposition) / because of which thing, therefore (adverb): different",
  "05-tum|08-dum": "then, at that time / while, at the same time that: different",
  "09-neuter|09-uter": "not either, neither / either, which (of two): a fair contrast",
  "09-nullus|09-ullus": "not any, no, none / any: opposites, a fair contrast",
  "09-unus|15-centum-2": "one, single / one hundred: different",
  "09-unus|15-mille-2": "one, single / one thousand: different",
  "09-alii-alii|13-olim": "some… others / once, some day: different",
  "10-fugio|11-mitto": "go into exile / send, let go: different",
  "11-mitto|17-admitto": "send, let go / admit, let in: different",
  "12-amitto|17-admitto": "lose, let go / admit, let in: different",
  "12-diu|13-olim": "for a long time / long ago: different",
  "11-nemo|13-quisque": "no one, nobody / each one: different",
  "10-fugio|12-amitto": "go into exile / lose, let go: different",
  "28-ne|28-ut": "in order that... not / in order that: opposites, a fair contrast",
  "28-ut|29-ita": "so that / so, thus: different",
  "28-ut|29-sic": "so that / so, thus: different",
  "28-ut|29-tam": "so that / so, to such a degree: different",
  "28-ut|32-dummodo": "so that / provided that, so long as: different",
  "28-cedo|35-ignosco": "yield to, grant / grant pardon to, forgive: different",
  "28-cedo|37-obeo": "go, withdraw / go up against, meet; die: different",
  "28-cedo|39-transeo": "go, withdraw / go across, cross: different",
  "28-egeo|32-malo": "need, want, lack / want more, prefer: different",
  "28-praesto|40-vereor": "exhibit, show / show reverence for, fear: different",
  "28-taceo|37-abeo": "be silent, leave unmentioned / go away, leave: different",
  "28-universus|30-ceteri": "all together, entire / the remaining, the rest: different",
  "28-ut|29-tamquam": "so that / as it were, so to speak: different",
  "29-dignus|39-liberalis": "worthy (of) / worthy of a free man, generous: different",
  "29-tantus|30-quantus": "so great / how great: a fair contrast",
  "29-tantus|34-talis": "of such a size / of such a sort: different",
  "29-tantus|40-tot": "so great / so many: different",
  "29-ita|29-tamquam": "so, thus / as it were, as if: different",
  "29-ita|29-tam-quam": "so, thus / so... as: different",
  "29-ita|32-dummodo": "so, thus / provided that, so long as: different",
  "29-sic|29-tamquam": "so, thus / as it were, as if: different",
  "29-sic|29-tam-quam": "so, thus / so... as: different",
  "29-sic|32-dummodo": "so, thus / provided that, so long as: different",
  "29-tam|29-tamquam": "so, to such a degree / as it were, as if: different",
  "29-tam|32-dummodo": "so, to such a degree / provided that, so long as: different",
  "29-tam-quam|32-dummodo": "so... as / provided that, so long as: different",
  "29-tamquam|32-dummodo": "as it were, as if / provided that, so long as: different",
  "29-tamquam|38-etsi": "as if / even if: different",
  "29-ne-quidem|29-quidem": "not... even / indeed, certainly: a fair contrast",
  "29-quidem|38-etsi": "indeed, at least / even if, although: different",
  "29-ne-quidem|31-usque": "not... even / all the way, up to: different",
  "29-ne-quidem|38-etsi": "not... even / even if: different",
  "29-condo|35-antepono": "put together, store, found / put before, prefer: different",
  "30-tantus-quantus|40-iustus": "just as much... as / just, right: different",
  "30-utrum-an|40-num": "whether... or / (expects no), whether: a fair contrast",
  "30-cog-nosco|36-fio": "become acquainted with, learn / happen, become: different",
  "30-expono|31-occido": "set forth, explain / fall down, die, set (of the sun): different",
  "30-expono|32-promitto": "set forth, explain / send forth, promise: different",
  "30-expono|34-nascor": "set forth, explain / be born, spring forth: different",
  "30-expono|34-proficiscor": "set forth, explain / set out, start: different",
  "31-semel|31-usque": "once, a single time / all the way, continuously: different",
  "31-semel|40-omnino": "once, a single time / wholly, altogether: different",
  "31-semel|40-postremum": "once, a single time / after all, for the last time: different",
  "31-usque|40-omnino": "all the way, up to / wholly, altogether: different",
  "31-usque|40-postremum": "all the way, continuously / after all, finally: different",
  "31-usque|38-etsi": "even (to), all the way / even if: different",
  "31-confero|31-fero": "bring together, compare / bear, carry: a fair contrast",
  "31-confero|39-transeo": "(with sē) go / go across, cross: different",
  "31-confero|37-obeo": "(with sē) go / go to meet, die: different",
  "31-adfero|31-confero": "bring to / bring together: a fair contrast",
  "31-confero|31-refero": "bring together / bring back: a fair contrast",
  "31-fero|36-cogo": "bear, carry / drive together, force: different",
  "31-adfero|36-cogo": "bring to / drive together, force: different",
  "31-refero|36-cogo": "bring back, report / drive together, force: different",
  "31-invideo|34-specto": "envy, be jealous of / look at, watch: different",
  "31-doleo|35-impero": "grieve, give pain / give orders to: different",
  "31-doleo|33-trado": "grieve, give pain / give over, hand down: different",
  "32-nolo|32-volo": "be unwilling, not wish / wish, be willing: a fair contrast (nōlō is nōn + volō)",
  "32-malo|32-volo": "prefer, want (something) more / wish, want: a fair contrast (mālō is magis + volō)",
  "32-promitto|34-nascor": "send forth, promise / be born, spring forth: different",
  "33-trado|35-impero": "give over, surrender / give orders to, command: different",
  "34-egredior|37-obeo": "go out / go up against, meet; die: different",
  "34-egredior|39-transeo": "go out / go across, cross: different",
  "29-surgo|34-potior": "get up, arise / get possession of: different",
  "34-fruor|35-sapio": "have the benefit of, enjoy / have good taste, be wise: different",
  "34-fungor|35-noceo": "perform, do / do harm to: different",
  "34-potior|40-reperio": "get possession of, possess / find, discover: different",
  "36-oblecto|37-pereo": "pass time pleasantly / pass away, perish: different",
  "36-oblecto|39-transeo": "pass time pleasantly / go across, pass over: different",
  "37-eo|37-obeo": "go / go up against, meet; die: different",
  "37-abeo|37-obeo": "go away, depart / go up against, meet: different",
  "37-adeo|37-obeo": "go to, approach / go up against, meet: different (adeō is never 'die')",
  "37-exeo|37-obeo": "go out, exit / go up against, meet: different",
  "37-ineo|37-obeo": "go in, enter / go up against, meet: different",
  "37-obeo|37-redeo": "go up against, meet / go back, return: different",
  "37-obeo|39-oppugno": "go up against, meet; die / attack, assault: different",
  "37-eo|39-transeo": "go / go across, cross: different",
  "37-abeo|39-transeo": "go away, depart / go across, cross: different",
  "37-adeo|39-transeo": "go to, approach / go across, cross: different",
  "37-exeo|39-transeo": "go out, exit / go across, cross: different",
  "37-ineo|39-transeo": "go in, enter / go across, cross: different",
  "37-obeo|39-transeo": "go up against, meet / go across, cross: different",
  "37-redeo|39-transeo": "go back, return / go across, cross: different",
  "38-firmus|38-infirmus": "firm, strong / not strong, weak, feeble: opposites, so different (in- is the point of the pair)",
  "38-etsi|39-quasi": "even if, although / as if, as it were: different",
  "40-nonne|40-num": "a question expecting yes / a question expecting no: opposites, so different (telling them apart is chapter 40's point)",
  "40-omnino|40-postremum": "wholly, altogether / after all, finally: different"
};
function pairKey(a, b) { return [a, b].sort().join("|"); }
/* attested Latin that must never be a wrong tile: the long forms of dexter, contracted genitives, -iī perfects */
const VARIANT_LIST = ["dextera", "dexterum"];
function variantsOf(w) {
  const v = VARIANT_LIST.slice();
  if (w.gen && /iī$/.test(w.gen)) { v.push(w.gen.slice(0, -2) + "ī"); }         /* fīliī -> fīlī */
  (w.pp || []).forEach((p) => { if (/īvī$/.test(p)) { v.push(p.slice(0, -3) + "iī"); } });   /* audīvī -> audiī */
  return v;
}
/* every headword printed in the entry: each "?" piece, each ";" or ", and" entry's first word, "(or X)" */
function printedHeads(w) {
  let lat = String(w.lat).replace(/\(\s*or\s*\)/g, ";").replace(/\(\s*or\s+([^)]*)\)/g, "; $1").replace(/\([^)]*\)/g, " ");
  const out = [];
  lat.split(/;|,\s*and\s+/).forEach((entry) => {
    const head = entry.replace(/^\s*or\s+/, "").split(",")[0];
    const pieces = head.split(/[?!]/).map((x) => x.trim()).filter((x) => /[a-zāēīōū]/i.test(x));
    pieces.forEach((x) => out.push(x));
    if (pieces.length > 1) { out.push(pieces.join(" ")); }
  });
  return out.filter((x) => !(w.genAlt || []).includes(x) && !Object.values(w.ppAlt || {}).flat().includes(x));   /* vesper, vesperis (or vesperī): another genitive, not a headword; eō, īre, iī (or īvī): another 3rd part */
}
/* the English a child reads: no empty or repeated sense, not too long */
function lintEnglish(text, w, label, max) {
  const parts = String(text).split(/[;,]/).map((x) => x.trim().toLowerCase());
  ok(parts.every(Boolean), `${w.id} ${label}: an empty sense in "${text}"`);
  ok(new Set(parts).size === parts.length, `${w.id} ${label}: a sense repeated in "${text}"`);
  ok(String(text).length <= max, `${w.id} ${label}: "${text}" is longer than ${max}`);
}

/* the players to test: every ready chapter of grades 6 to 9, and one chapter past the last ready one */
const players = [];
[6, 7, 8, 9].forEach((g) => {
  const ready = L.readyChapters(W, g), chs = L.gradeChapters(W, g);
  ready.forEach((ch) => players.push({ id: "t" + g + "-" + ch, grade: g, chapter: ch }));
  const past = chs.filter((c) => c > ready[ready.length - 1])[0];
  if (past) { players.push({ id: "t" + g + "-" + past, grade: g, chapter: past }); }
});
/* players on a chapter outside their grade (any grade may pick any chapter): they climb the chapter's course */
[[6, 20], [6, 25], [8, 2], [7, 3], [9, 21]].forEach(([g, ch]) => players.push({ id: "t" + g + "-" + ch, grade: g, chapter: ch }));
/* the grade whose words a player climbs: the course of the chapter */
const cg = (p) => L.courseGrade(W, p);

/* ------------------------------------------------------------------ data */
players.forEach((p) => {
  const words = L.inPlay(W, p);
  ok(words.length > 0, `grade ${p.grade} ch ${p.chapter}: words in play`);
  words.forEach((w) => {
    ok(w.drill !== false, `${w.id}: not drilled but in play`);
    ok(w.ch <= L.playChapter(W, p), `${w.id}: past the player's chapter`);
    ok(L.isReady(W, w.ch), `${w.id}: chapter not ready`);
    ok(!!w.ask && !!w.mean && !!w.hw, `${w.id}: has ask, mean, hw`);
  });
});
/* what the child reads, for every word in play */
players.forEach((p) => {
  L.inPlay(W, p).forEach((w) => {
    lintEnglish(L.english(w), w, "Quaestor English", 40);
    lintEnglish(L.ask(w), w, "ask", 40);
    const mean = String(w.mean).split(/[;,]/).map((x) => x.trim());
    L.english(w).split(/[;,]\s*/).forEach((g) => ok(mean.includes(g.trim()), `${w.id}: "${g}" is not a meaning of "${w.mean}"`));
  });
});
ok(L.english(byId["19-at"]) === "but, mind you", `at: the English is "${L.english(byId["19-at"])}"`);
/* a verb's English as the class writes it: "I ___" for the first principal part, "to ___" for the infinitive */
const personSeen = {};
players.forEach((p) => {
  L.inPlay(W, p).filter((w) => w.pos === "verb").forEach((w) => {
    if (personSeen[w.id]) { return; }
    personSeen[w.id] = 1;
    if (!L.hasPerson(w)) { ok(L.NO_PERSON.includes(w.id) || !(w.pp && w.pp.length >= 2), `${w.id}: a verb without "I" and "to"`); return; }
    ok(/(re|sse|lle)$/.test(w.pp[1]) || (/ī$/.test(w.pp[1]) && /or$/.test(w.pp[0])) || w.pp[1] === "fierī", `${w.id}: the second part "${w.pp[1]}" is not an infinitive`);
    ["I", "to"].forEach((m) => ["q", "ask"].forEach((which) => {
      const t = L.verbEnglish(w, m, which), label = `${m} ${which === "q" ? "Quaestor English" : "ask"}`;
      lintEnglish(t.replace(/^(I|to) /, ""), w, label, which === "q" ? 40 : 60);
      ok(which !== "q" || t.length <= 40, `${w.id} ${label}: "${t}" is longer than 40`);
      ok(t.indexOf(m + " ") === 0, `${w.id} ${label}: "${t}" does not start with "${m}"`);
      ok(!/^(I|to) (to|be|I)\b/.test(t) || (m === "to" && /^to be\b/.test(t)), `${w.id} ${label}: "${t}"`);
      ok(!/^(not\b|\()/.test(t.replace(/^(I|to) /, "")) || m === "to", `${w.id} ${label}: "${t}" (starts with "not" or a bracket)`);
      if (m === "I") {
        ok(!/(^|[;,] )be\b/.test(t.slice(2)) && !/\bone's\b|\boneself\b/.test(t), `${w.id} ${label}: "${t}" (be or one's after I)`);
      } else {
        ok(!/(^|[;,] )(can|could|ought|must|began|am)\b/.test(t.slice(3)), `${w.id} ${label}: "${t}" (no infinitive)`);
      }
    }));
    const modes = new Set();
    for (let s = 1; s <= 60; s++) { modes.add(L.verbMode(w, s * 7919 + 1)); }
    ok(modes.has("I") && modes.has("to"), `${w.id}: asked as "I" and as "to" over 60 seeds`);
  });
});
ok(L.partShow(byId["05-re-maneo"], "I") === "(re)maneō" && L.partShow(byId["05-re-maneo"], "to") === "(re)manēre", "remain: (re)maneō and (re)manēre");
ok(["maneō", "remaneō"].every((x) => L.partAnswers(byId["05-re-maneo"], "I").includes(x)), "remain: maneō and remaneō are both typed for I remain");
ok(["manēre", "remanēre"].every((x) => L.partAnswers(byId["05-re-maneo"], "to").includes(x)) && !L.partAnswers(byId["05-re-maneo"], "to").includes("maneō"), "remain: manēre and remanēre for to remain, not maneō");
ok(L.partShow(byId["30-cog-nosco"], "to") === "(cog)nōscere" && ["cognōscere", "nōscere"].every((x) => L.partAnswers(byId["30-cog-nosco"], "to").includes(x)), "learn: (cog)nōscere");
ok(/overcome/.test(L.verbEnglish(byId["05-supero"], "to", "q")) && /overcome/.test(L.verbEnglish(byId["05-supero"], "to", "ask")), "superāre: to overcome (the class's quiz)");
ok(L.verbEnglish(byId["06-possum"], "to", "q") === "to be able" && L.verbEnglish(byId["01-debeo"], "to", "ask") === "to owe, have to", "posse, dēbēre: no \"to can\", \"to ought\"");
ok(L.verbEnglish(byId["04-sum"], "I", "q") === "I am, exist" && L.verbEnglish(byId["04-sum"], "to", "q") === "to be, exist", "sum: I am; esse: to be");
ok(L.verbEnglish(byId["25-nescio"], "I", "ask") === "I do not know, am ignorant", "nesciō: I do not know");
ok(L.verbEnglish(byId["06-possum"], "I", "q") === "I am able, can", "possum: I am able, can (not I could)");
ok(/mē/.test(L.verbEnglish(byId["31-confero"], "I", "ask")) && /sē/.test(L.verbEnglish(byId["31-confero"], "to", "ask")), "cōnferō: (with mē) after I, (with sē) after to");
ok(/well/.test(L.verbEnglish(byId["01-valeo"], "I", "q")) && /well/.test(L.verbEnglish(byId["01-valeo"], "I", "ask")), "valeō: I am well (the class)");
/* from the class's sheets: (ad)iuvō, the asks the class uses, the indeclinables */
ok(L.partShow(byId["04-iuvo"], "to") === "(ad)iuvāre" && ["iuvō", "adiuvō"].every((x) => L.partAnswers(byId["04-iuvo"], "I").includes(x)) && ["iuvāre", "adiuvāre"].every((x) => L.partAnswers(byId["04-iuvo"], "to").includes(x)), "help: (ad)iuvō, iuvō or adiuvō; (ad)iuvāre");
ok(/country/.test(L.ask(byId["02-patria"])) && /fame/.test(L.ask(byId["02-fama"])) && !/fame/.test(L.ask(byId["05-gloria"])) && /why/.test(L.ask(byId["06-quare"])), "the class's English: country (patria), fame (fāma), why (quārē)");
ok(["05-satis", "01-nihil", "04-nihil"].every((id) => /indecl/.test(byId[id].lat) && /indeclinable/.test(L.asText(byId[id]))), "satis and nihil: indeclinable");
/* a bracketed prefix is not part of the look: (re)maneō still looks like moneō */
ok(L.lookalike(byId["05-re-maneo"], byId["01-moneo"]), "(re)maneō looks like moneō");
/* in a "to ___" Consul, another verb's infinitive typed is named, a close one gets the second try */
ok((L.typedWord(W, byId["01-valeo"], "salvēre", null, "to") || {}).w === byId["01-salveo"] && L.typedWord(W, byId["01-valeo"], "salvēre", null, "to").near, "to be strong: salvēre is salveō's infinitive, close in meaning");
ok(!L.typedWord(W, byId["01-valeo"], "salvēre", null, "I"), "I am strong: salvēre is not looked for as a first part");
ok((L.typedWord(W, byId["05-supero"], "remanēre", null, "to") || {}).w === byId["05-re-maneo"], "remanēre is found as (re)maneō's infinitive");
/* a close noun typed in a "to ___" question (culpa for "to blame"): named by its headword, nothing breaks */
ok((L.typedWord(W, byId["05-culpo"], "culpa", null, "to") || {}).w === byId["05-culpa"] && L.partShow(byId["05-culpa"], "to") === "culpa", "to blame: culpa is named as culpa");
ok(["(re)manēre", "(ad)iuvāre", "(cog)nōscere"].every((x, i) => L.judge(x, L.partAnswers(byId[["05-re-maneo", "04-iuvo", "30-cog-nosco"][i]], "to"), "strict").ok), "the bracketed infinitive as shown is right typed too");
L.NO_PERSON.forEach((id) => { if (byId[id]) { ok(!L.question(W, byId[id], "quaestor", null, 5).mode && !L.question(W, byId[id], "consul", null, 5).mode, `${id}: no "I" or "to"`); } });
ok(!/but, but/.test(L.ask(byId["19-at"])), "at: the ask does not read \"but, but\"");
/* the same lint on the chapters that are not ready: notes for the data owner */
[6, 7, 8, 9].forEach((g) => L.gradeWords(W, g).filter((w) => w.drill !== false && !L.isReady(W, w.ch)).forEach((w) => {
  const t = L.ask(w), parts = t.split(/[;,]/).map((x) => x.trim().toLowerCase());
  if (t.length > 40 || new Set(parts).size !== parts.length) { notes.push(`${w.id} (chapter ${w.ch}, not ready): ask "${t}"`); }
}));
/* every pair a choice question could offer against each other: a shared content word must be reviewed or never offered */
const FUNCS = ["adverb", "conjunction", "preposition", "pronoun", "interjection", "prefix"];
[6, 7, 8, 9].forEach((g) => {
  const ws = L.gradeWords(W, g).filter((w) => w.drill !== false && w.pos !== "form" && w.pos !== "phrase");
  for (let i = 0; i < ws.length; i++) {
    for (let j = i + 1; j < ws.length; j++) {
      const a = ws[i], b = ws[j];
      if (!L.isReady(W, a.ch) && !L.isReady(W, b.ch)) { continue; }   /* checked when one of their chapters goes up */
      if (a.pos !== b.pos && !(FUNCS.includes(a.pos) && FUNCS.includes(b.pos))) { continue; }
      const sh = overlap(a, b);
      if (!sh.length) { continue; }
      ok(L.related(a, b) || REVIEWED[pairKey(a.id, b.id)], `grade ${g}: ${a.id} and ${b.id} share "${sh.join(", ")}" but may be offered against each other (add them to "same" in words.js, or review them)`);
    }
  }
});
/* the near pairs found in review are never offered, and typing one for the other is a near miss */
[["21-rapio", "22-eripio"], ["21-gens", "21-vulgus"], ["19-libero", "20-careo"]].forEach(([a, b]) => {
  ok(L.related(byId[a], byId[b]), `${a} and ${b} are never offered against each other`);
  const t = L.typedWord(W, byId[a], byId[b].hw, { grade: 8, chapter: 22 });
  ok(t && t.near && t.w.id === b, `typing ${byId[b].hw} for ${byId[a].hw} is a near miss (one more try)`);
});
/* chapter 13's review: words a child may fairly give for each other are never offered against each other */
[["13-ante-2", "13-olim"], ["13-nam", "11-quod"], ["13-nam", "10-quoniam"], ["13-per", "13-per-2"]].forEach(([a, b]) => ok(L.related(byId[a], byId[b]), `${a} and ${b} are never offered against each other`));
/* the prefix per- is drilled (Wheelock 13 prints it), with four choices each way, and "per" typed for it is right */
ok(byId["13-per-2"].drill !== false && L.inPlay(W, { grade: 7, chapter: 13 }).some((w) => w.id === "13-per-2"), "per- is drilled in chapter 13");
["quaestor", "aedile"].forEach((k) => { for (let s = 0; s < 20; s++) { const q = L.question(W, byId["13-per-2"], k, { grade: 7, chapter: 13 }, "per" + s); ok(q.choices.length === 4 && q.choices.filter((c) => c.ok).length === 1, `per- ${k} (seed ${s}): four choices, one right`); } });
ok(L.consulQuestion(byId["13-per-2"]).answers.includes("per") && L.consulQuestion(byId["13-per-2"]).answers.includes("per-"), "per- typed with or without its hyphen is right");
ok(/cuiusque; dat\. cuique/.test(L.helper(byId["13-quisque"]).entry), "quisque's entry prints its genitive and dative");
/* ante is a preposition and an adverb (one entry in Wheelock 13): the adverb's part of speech row never offers "preposition" */
for (let s = 0; s < 60; s++) { const rows = L.praetorRows(byId["13-ante-2"], "ante" + s); ok(rows.every((r) => r.key !== "pos" || r.tiles.every((t) => t.ok || t.text !== "preposition")), `ante (adv.) seed ${s}: "preposition" is never a wrong tile`); }
ok(L.playChapter(W, { grade: 6, chapter: 5 }) === 5, "grade 6 chapter 5 plays chapter 5");
ok(L.behind(W, { grade: 6, chapter: 5 }) === false, "grade 6 chapter 5 has its words");
ok(L.playChapter(W, { grade: 9, chapter: 28 }) === 28 && L.behind(W, { grade: 9, chapter: 28 }) === false && L.inPlay(W, { grade: 9, chapter: 28 }).filter((w) => w.ch === 28).length === 19 && L.inPlay(W, { grade: 9, chapter: 28 }).every((w) => w.ch === 28) && L.inPlay(W, { grade: 9, chapter: 28 }).some((w) => w.id === "28-universus"), "grade 9 on chapter 28 climbs all 19 entries of chapter 28 (both ut, and ūniversus), and no Latin II word");
ok((() => { const v = byId["28-vesper"], rows = L.typedRows(v); return rows[0].answers.join() === "vesperis,vesperī"; })(), "vesper: vesperis and vesperī are both right when typed");
for (let s = 0; s < 40; s++) { const rows = L.praetorRows(byId["28-vesper"], "vesper" + s); ok(rows.every((r) => r.key !== "gen" || r.tiles.every((t) => t.ok || key(t.text) !== key("vesperī"))), `vesper seed ${s}: vesperī is never a wrong tile`); }
ok(L.countable(byId["28-ut"]) && !L.countable(byId["28-ut-2"]) && L.related(byId["28-ut"], byId["28-ut-2"]), "ut + subj. (new in Latin III, met in chapter 24) counts on the hill; ut + indic. is counted with it, and the two are never offered against each other");
ok(L.countable(byId["26-quam"]) && L.countable(byId["27-primus"]) && !L.countable(byId["15-unus"]), "a new meaning of a word from an earlier course counts in its own course; one from the same course is counted once");
ok(L.playChapter(W, { grade: 8, chapter: 27 }) === 27 && L.behind(W, { grade: 8, chapter: 27 }) === false && L.inPlay(W, { grade: 8, chapter: 27 }).filter((w) => w.ch === 27).length === 17, "grade 8 on chapter 27 climbs all 17 entries of chapter 27, maiōrēs and superī among them");
ok((() => { const s = W.words.find((w) => w.id === "27-similis"); return s.forms.join() === "simile"; })(), "similis is asked its neuter simile, without the case note");
ok(L.playChapter(W, { grade: 8, chapter: 26 }) === 26 && L.behind(W, { grade: 8, chapter: 26 }) === false && L.inPlay(W, { grade: 8, chapter: 26 }).filter((w) => w.ch === 26).length === 22, "grade 8 on chapter 26 climbs all 22 drilled entries of chapter 26: prīmā lūce, praeclārus and praepōnō among them (quoddam is a form of quīdam, in the list only)");
ok((() => { const q = W.words.find((w) => w.id === "26-quidam"), rows = L.typedRows(q); return rows && rows.length === 2 && rows[1].answers.join() === "quiddam,quoddam" && rows[0].answers.join() === "quaedam"; })(), "quīdam is asked quaedam and quiddam, and quoddam (the adjective) is right too when typed");
ok(L.playChapter(W, { grade: 8, chapter: 25 }) === 25 && L.behind(W, { grade: 8, chapter: 25 }) === false && L.inPlay(W, { grade: 8, chapter: 25 }).filter((w) => w.ch === 25).length === 18, "grade 8 on chapter 25 climbs all 18 entries of chapter 25");
ok(L.inPlay(W, { grade: 8, chapter: 24 }).filter((w) => w.ch === 24).length === 20, "grade 8 on chapter 24 climbs all 20 entries of chapter 24, the prefix re- among them");
ok((() => { const s = W.words.find((w) => w.id === "25-sapiens"); return s.gen === "sapientis" && !(s.forms || []).length; })(), "sapiēns is asked its genitive, not a neuter");
ok(L.playChapter(W, { grade: 8, chapter: 23 }) === 23 && L.behind(W, { grade: 8, chapter: 23 }) === false && L.inPlay(W, { grade: 8, chapter: 23 }).filter((w) => w.ch === 23).length === 22, "grade 8 on chapter 23 climbs all 22 entries of chapter 23, āvertō and revertō among them");
ok(L.playChapter(W, { grade: 7, chapter: 9 }) === 9 && L.inPlay(W, { grade: 7, chapter: 9 }).every((w) => w.ch === 9) && L.inPlay(W, { grade: 7, chapter: 9 }).length > 0, "grade 7 on chapter 9 climbs chapter 9's words, and no Latin IA word");
ok(L.playChapter(W, { grade: 7, chapter: 17 }) === 17 && L.behind(W, { grade: 7, chapter: 17 }) === false, "grade 7 on chapter 17 climbs chapter 17 and is not told it is on its way");
ok(L.inPlay(W, { grade: 7, chapter: 17 }).filter((w) => w.ch === 17).length === 17, "grade 7 on chapter 17 climbs all 17 words of chapter 17");
ok(L.inPlay(W, { grade: 7, chapter: 16 }).filter((w) => w.ch === 16).length === 20, "grade 7 on chapter 16 climbs all 20 words of chapter 16");
ok(L.inPlay(W, { grade: 7, chapter: 15 }).filter((w) => w.ch === 15).length === 36 && !L.inPlay(W, { grade: 7, chapter: 15 }).some((w) => w.id === "15-centum-2" || w.id === "15-mille-2"), "grade 7 on chapter 15 climbs its 36 entries, each number once");
ok(L.inPlay(W, { grade: 6, chapter: 8 }).some((w) => w.id === "07-sub-acc-with-verbs-of-motion") && L.inPlay(W, { grade: 8, chapter: 22 }).some((w) => w.id === "21-causa-2"), "a new meaning in its own chapter is still drilled: sub + acc. of motion (ch. 7), causā + gen. (ch. 21)");
ok(L.playChapter(W, { grade: 7, chapter: 14 }) === 14 && L.behind(W, { grade: 7, chapter: 14 }) === false && L.inPlay(W, { grade: 7, chapter: 14 }).filter((w) => w.ch === 14).length === 23, "grade 7 on chapter 14 climbs all 23 entries of chapter 14");
ok(L.consulQuestion(byId["14-a-ab"]).answers.includes("ab") && L.consulQuestion(byId["14-a-ab"]).answers.includes("ā"), "ā / ab: either word typed is right");
ok(L.playChapter(W, { grade: 7, chapter: 12 }) === 12 && L.behind(W, { grade: 7, chapter: 12 }) === false && L.inPlay(W, { grade: 7, chapter: 12 }).some((w) => w.ch === 12), "grade 7 on chapter 12 climbs chapter 12");
ok(L.inPlay(W, { grade: 7, chapter: 11 }).every((w) => w.ch >= 9 && w.ch <= 11) && [9, 10, 11].every((c) => L.inPlay(W, { grade: 7, chapter: 11 }).some((w) => w.ch === c)), "grade 7 on chapter 11 climbs chapters 9, 10 and 11");
ok(L.inPlay(W, { grade: 7, chapter: 10 }).every((w) => w.ch === 9 || w.ch === 10) && L.inPlay(W, { grade: 7, chapter: 10 }).some((w) => w.ch === 9), "grade 7 on chapter 10 climbs chapters 9 and 10");
/* a class still on an earlier chapter: the words follow the chapter's course */
ok(L.courseGrade(W, { grade: 8, chapter: 20 }) === 8, "grade 8 on its own chapter keeps its course");
ok(L.courseGrade(W, { grade: 8, chapter: 2 }) === 6, "grade 8 on chapter 2 climbs Latin IA");
ok(L.courseGrade(W, { grade: 8, chapter: 12 }) === 7, "grade 8 on chapter 12 follows Latin IB");
ok(L.courseGrade(W, { grade: 6, chapter: 5 }) === 6, "grade 6 on its own chapter keeps its course");
/* any chapter of the book, for any grade: a class further on, or a harder chapter, climbs that chapter's course */
ok(L.courseGrade(W, { grade: 6, chapter: 20 }) === 8, "grade 6 on chapter 20 climbs Latin II");
ok(L.courseGrade(W, { grade: 6, chapter: 33 }) === 9, "grade 6 on chapter 33 follows Latin III");
ok(L.courseGrade(W, { grade: 7, chapter: 2 }) === 6 && L.courseGrade(W, { grade: 9, chapter: 19 }) === 8, "grades 7 and 9 climb the course of their chapter");
ok(L.courseGrade(W, { grade: 6, chapter: 41 }) === 0 && L.courseGrade(W, { grade: 8, chapter: 0 }) === 8, "a chapter no course holds has no course; no chapter yet keeps the grade");
ok(JSON.stringify(L.inPlay(W, { grade: 6, chapter: 20 }).map((w) => w.id)) === JSON.stringify(L.inPlay(W, { grade: 8, chapter: 20 }).map((w) => w.id)), "grade 6 on chapter 20 climbs what grade 8 on chapter 20 climbs");
ok(L.inPlay(W, { grade: 6, chapter: 20 }).every((w) => w.ch >= 18 && w.ch <= 20), "grade 6 on chapter 20 never meets a Latin IA word");
ok(L.playChapter(W, { grade: 6, chapter: 27 }) === 27 && L.behind(W, { grade: 6, chapter: 27 }) === false, "grade 6 on chapter 27 climbs Latin II up to chapter 27, the end of its course");
ok([[8, 40], [6, 40], [9, 40]].every(([g, ch]) => L.canPlay(W, { grade: g, chapter: ch }) && L.playChapter(W, { grade: g, chapter: ch }) === 40 && L.behind(W, { grade: g, chapter: ch }) === false) && L.playChapter(W, { grade: 9, chapter: 28 }) === 28 && L.playChapter(W, { grade: 9, chapter: 39 }) === 39 && L.behind(W, { grade: 9, chapter: 39 }) === false, "Latin III climbs up to chapter 40, the end of the book, from any of its chapters, for any grade, and no chapter is behind");
{
  /* a chapter past the last ready one (as chapter 40 was until it went up): the words as if chapter 40 were not ready */
  const W39 = Object.assign({}, W, { chapters: Object.assign({}, W.chapters, { "40": Object.assign({}, W.chapters["40"], { ready: false }) }) });
  ok([[9, 40], [6, 40], [8, 40]].every(([g, ch]) => L.canPlay(W39, { grade: g, chapter: ch }) && L.playChapter(W39, { grade: g, chapter: ch }) === 39 && L.behind(W39, { grade: g, chapter: ch }) === true) &&
     L.behind(W39, { grade: 9, chapter: 39 }) === false && L.inPlay(W39, { grade: 9, chapter: 40 }).every((w) => w.ch >= 28 && w.ch <= 39),
     "a chapter past the last ready one (chapter 40 with its words held back) climbs up to chapter 39 and is told its words are on their way");
}
ok(L.inPlay(W, { grade: 9, chapter: 29 }).filter((w) => w.ch === 29).length === 24 && L.inPlay(W, { grade: 9, chapter: 29 }).some((w) => w.id === "29-tamquam"), "grade 9 on chapter 29 climbs all 24 entries of chapter 29, tamquam among them");
ok(byId["29-dignus"].forms.join() === "digna,dignum" && byId["29-moenia"].plural === true, "dignus is asked digna and dignum without its case note; moenia is a plural");
ok(L.inPlay(W, { grade: 9, chapter: 30 }).filter((w) => w.ch === 30).length === 20 && !L.inPlay(W, { grade: 9, chapter: 30 }).some((w) => w.id === "30-fur" || w.id === "30-furtivus"), "grade 9 on chapter 30 climbs its 20 words; fūr and fūrtīvus (printed under fūrtim) are not drilled");
ok(byId["30-cog-nosco"].pp.join() === "cognōscō,cognōscere,cognōvī,cognitum" && byId["30-cog-nosco"].trick === true && byId["30-ceteri"].type === "1st/2nd declension, plural", "(cog)nōscō is asked with cognōscō's parts (cognitum); cēterī is a plural 2-1-2 adjective");
ok(L.inPlay(W, { grade: 9, chapter: 31 }).filter((w) => w.ch === 31).length === 22 && !byId["31-cum"].der && byId["10-cum"].der && byId["31-fero"].pp.join() === "ferō,ferre,tulī,lātum", "grade 9 on chapter 31 climbs its 22 words (sē cōnferre is shown, not drilled); the conjunction cum has none of the preposition's derivatives; ferō, ferre, tulī, lātum");
ok(L.inPlay(W, { grade: 9, chapter: 32 }).filter((w) => w.ch === 32).length === 14 && byId["32-custodiae"].plural === true && byId["32-custodiae"].mean === "guards" && byId["32-dives"].gen === "dīvitis" && byId["32-dives"].genAlt.join() === "dītis" && ["32-volo", "32-nolo", "32-malo"].every((id) => byId[id].trick === true && byId[id].pp.length === 3) && byId["32-dummodo"].mean === "(+ subj.) provided that, so long as" && !byId["32-volo"].wrong[1].includes("volāre") && !byId["32-volo"].wrong[2].includes("volāvī") && byId["32-nolo"].same.includes("33-recuso"), "grade 9 on chapter 32 climbs its 14 words (custōdiae, guards, beside custōdia); dīves takes dīvitis or dītis; volō, nōlō, mālō are trick verbs of three parts; dummodo takes the subjunctive; volō never offers volāre, volāvī (volō, fly); nōlō and recūsō are never each other's wrong choice");
ok(L.inPlay(W, { grade: 9, chapter: 33 }).filter((w) => w.ch === 33).length === 17 && byId["33-aut"].drill === false && byId["33-ve"].pos === "conjunction" && byId["33-ve"].ask === "or (an enclitic)" && byId["33-quis"].mean.indexOf("sī, nisi, nē, num") > 0 && byId["33-plebs"].wrong.gen.indexOf("plēbī") < 0 && byId["33-ops"].same.indexOf("33-opes") >= 0 && byId["33-opes"].same.indexOf("31-auxilium") >= 0 && byId["33-trado"].same.indexOf("28-cedo") >= 0 && byId["33-ve"].alt.indexOf("ve") >= 0 && byId["06-que"].alt.indexOf("que") >= 0, "grade 9 on chapter 33 climbs its 17 words (aut, met in chapter 17, is shown, not drilled); -ve is asked among the conjunctions as the enclitic or; quis after sī, nisi, nē, num; plēbs never offers plēbī (tribūnus plēbī) as a wrong genitive; ops and opēs, one entry in Wheelock, are never each other's wrong choice, nor opēs and auxilium, nor trādō and cēdō (yield, grant); -ve and -que are right typed without the hyphen");
ok(L.inPlay(W, { grade: 9, chapter: 34 }).filter((w) => w.ch === 34).length === 27 && ["34-fruor", "34-fungor", "34-potior", "34-vescor"].every((id) => byId[id].as.indexOf("in the chapter's grammar") > 0 && / \(\+ abl\.( or gen\.)?\)$/.test(byId[id].lat)) && byId["34-fruor"].trick && byId["34-fungor"].trick && !byId["34-potior"].trick && byId["34-vescor"].pp.length === 2 && byId["34-utor"].same.indexOf("34-fruor") >= 0 && ["34-hortor", "34-arbitror", "34-conor", "34-rusticor", "34-molior"].every((id) => !byId[id].trick && byId[id].as.indexOf("deponent)") > 0) && ["34-sequor", "34-fateor", "34-patior", "34-loquor", "34-morior", "34-nascor", "34-proficiscor", "34-utor", "34-egredior"].every((id) => byId[id].trick === true && byId[id].pp.length === 3 && / sum$/.test(byId[id].pp[2])) && W.words.every((w) => !/judged from the form/.test(w.as)) && byId["34-loquor"].ask === "say, speak, tell" && byId["34-patior"].ask === "suffer, endure; permit" && L.partShow(byId["34-hortor"], "to") === "hortārī" && L.partAnswers(byId["34-sequor"], "to").indexOf("sequī") >= 0 && L.verbEnglish(byId["34-nascor"], "I", "q").indexOf("I am born") === 0, "grade 9 on chapter 34 climbs its 23 words and fruor, fungor, potior, vēscor (taught with ūtor and the ablative; ūtor and fruor never each other's wrong choice); deponents are verbs \"(1st conj., deponent)\"; those whose perfect is not hortātus or mōlītus (secūtus, fassus, passus ...) are trick verbs of three parts; loquor and patior are asked with all their senses; the infinitive of a deponent is hortārī, sequī; nāscor is \"I am born\"");
ok(L.inPlay(W, { grade: 9, chapter: 35 }).filter((w) => w.ch === 35).length === 20 && ["35-ignosco", "35-impero", "35-noceo", "35-nubo", "35-parco", "35-pareo", "35-persuadeo", "35-placeo", "35-servio", "35-studeo"].every((id) => / \(\+ dat\.\)$/.test(byId[id].lat) && L.eraseEntry(byId[id]).parts.some((x) => x.k === "case" && x.text === "+ dat.")) && L.eraseEntry(byId["35-antepono"]).parts.some((x) => x.k === "case" && x.text === "+ acc. and dat.") && byId["35-impero"].ask === "give orders to, command" && byId["35-studeo"].ask === "be eager for, study" && byId["35-ignosco"].mean.indexOf("overlook") > 0 && byId["35-foveo"].mean === "comfort, nurture, support" && byId["35-sapio"].ask === "have good taste; be wise" && byId["35-persuadeo"].ask.indexOf("convince") > 0 && byId["35-nubo"].ask === "(of a bride) marry; cover, veil" && byId["35-nubo"].mean.indexOf("(of a bride) marry") === 0 && L.verbEnglish(byId["35-nubo"], "I", "q") === "I marry, am married to (of a bride)" && byId["35-sapio"].trick === true && byId["35-parco"].trick === true && !byId["35-impero"].trick && !byId["35-miror"].trick && byId["35-miror"].as.indexOf("deponent)") > 0 && L.partShow(byId["35-miror"], "to") === "mīrārī" && byId["35-antepono"].same.indexOf("32-malo") >= 0 && byId["35-antepono"].ask === "put before" && byId["35-noceo"].der.indexOf("innocent") === 0, "grade 9 on chapter 35 climbs its 20 words; the special verbs print (+ dat.) and Erase Away asks it, antepōnō (+ acc. and dat.); Wheelock's own senses (give orders to, overlook, support, be wise, convince, study); nūbō is asked \"I marry, am married to (of a bride)\", the sense the chapter teaches, and \"cover, veil\" too; sapiō (sapīvī) and parcō (pepercī) are trick verbs, imperō and the deponent mīror are not; antepōnō is never mālō's wrong choice");
ok(L.inPlay(W, { grade: 9, chapter: 36 }).filter((w) => w.ch === 36).length === 20 && byId["36-erudio"].pp.join() === "ērudiō,ērudīre,ērudīvī,ērudītum" && !byId["36-erudio"].trick && byId["36-erudio"].ask === "educate, instruct" && L.english(byId["36-cupido"]) === "desire, passion" && byId["36-cupido"].mean.indexOf("Cupid, son of Venus") > 0 && byId["36-carpo"].der.indexOf("carpet") >= 0 && byId["36-carpo"].der.indexOf("carp,") < 0 && L.pairEntry(byId["36-lector"]).hw === "lēctrīx" && L.pairEntry(byId["36-lector"]).g === "f" && L.consulAnswers(byId["36-lector"]).indexOf("lēctrīx") >= 0 && byId["36-fio"].trick === true && byId["36-fio"].pp.join() === "fīō,fierī,factus sum" && L.partShow(byId["36-fio"], "to") === "fierī" && L.praetorRows(byId["36-fio"], 1)[0].sub === "infinitive" && L.praetorRows(byId["25-ait"], 1)[0].sub === "3rd plural" && L.praetorRows(byId["25-ait"], 1)[0].tiles.every((t) => t.ok || ["aitunt", "aiēnt", "aint"].indexOf(t.text) >= 0) && L.typedRows(byId["36-fio"])[0].sub === "infinitive" && L.praetorRows(byId["36-fio"], 1)[1].sub === "perfect" && L.praetorRows(byId["36-fio"], 3).every((r) => r.tiles.filter((t) => t.ok).length === 1 && r.tiles.every((t) => t.ok || ["fīre", "fīere", "fiāre", "fīvī", "fītus sum", "fīātus sum"].indexOf(t.text) >= 0)) && byId["36-fio"].ask.indexOf("become") >= 0 && byId["36-accedo"].pp[2] === "accessī" && byId["36-requiro"].pp[2] === "requīsīvī", "grade 9 on chapter 36 climbs its 20 words, ērudiō among them as Wheelock lists it (lēctor and lēctrīx one paired entry, like amīcus and amīca: lēctrīx is right typed); fīō, fierī, factus sum is a trick verb with its own look-alike parts and is asked with become; its 2nd part fierī is named the infinitive (and ait's aiunt the 3rd plural, with finite look-alikes); accessī and requīsīvī as Wheelock prints them; cupīdō keeps Wheelock's Cupid sense while the Quaestor answer stays desire, passion; carpō is thought of with carpet, not the fish");
{
  const p37 = { grade: 9, chapter: 37 }, eo = byId["37-eo"], lic = byId["37-licet"], dom = byId["37-domus"], ath = byId["37-athenae"];
  const tilesOf = (w) => { const t = new Set(); for (let sd = 1; sd < 60; sd++) { L.praetorRows(w, sd).forEach((r) => r.tiles.forEach((x) => { if (!x.ok) { t.add(x.text); } })); } return t; };
  ok(L.inPlay(W, p37).filter((w) => w.ch === 37).length === 25 && byId["37-humi"].ask === "on the ground" && byId["37-humi"].drill !== false && ["37-domi", "37-domum", "37-domo", "37-licet-tibi-abire"].every((id) => byId[id].drill === false) &&
     ath.plural === true && byId["37-syracusae"].plural === true && L.praetorRows(ath, 1)[0].label === "Genitive plural" &&
     L.typedRows(dom)[0].answers.join() === "domūs,domī" && !tilesOf(dom).has("domī") &&
     eo.lat === "eō, īre, iī (or īvī), itum" && L.typedRows(eo)[1].answers.join() === "iī,īvī" && !tilesOf(eo).has("īvī") && !tilesOf(eo).has("eī") && eo.ask === "go" &&
     L.praetorRows(lic, 1)[1].sub === "perfect" && [...tilesOf(lic)].filter((x) => /it$/.test(x)).length === 3 && L.eraseEntry(lic).parts.some((x) => x.k === "case" && x.text === "+ dat. + infin.") &&
     byId["34-egredior"].ask === "go out" && byId["34-morior"].ask === "die" && byId["37-exeo"].ask === "exit",
     "grade 9 on chapter 37 climbs its 25 words, humī (on the ground) among them as Wheelock prints it (domī, domum, domō are taught in Row the Endings' place chart); Athens and Syracuse are plural names; domus takes domī as a genitive too, never a wrong tile; eō's iī (or īvī), never eī; licet's licuit is the perfect, with perfect look-alikes, and Erase Away asks its + dat. + infin.; ēgredior is asked go out, morior die, exeō exit");
}
{
  const p38 = { grade: 9, chapter: 38 }, erga = byId["38-erga"], met = byId["38-metuo"], rec = byId["38-recognosco"];
  ok(L.inPlay(W, p38).filter((w) => w.ch === 38).length === 22 && erga.takes === "acc" && erga.lat === "ergā (prep. + acc.)" && L.eraseEntry(erga).parts.some((x) => x.k === "case") &&
     met.pp.join() === "metuō,metuere,metuī" && L.praetorRows(met, 1).length === 2 && rec.ask === "recognize, recollect" && rec.same.indexOf("30-cog-nosco") >= 0 &&
     byId["38-queror"].trick === true && L.partShow(byId["38-queror"], "to") === "querī" && byId["38-vendo"].pp[2] === "vēndidī" && byId["38-etsi"].same.indexOf("31-cum") >= 0 && byId["38-sator"].same.indexOf("28-parens") >= 0 && byId["38-dignitas"].same.indexOf("30-honor") >= 0,
     "grade 9 on chapter 38 climbs its 22 words; ergā takes the accusative, as Wheelock prints it; metuō has three parts; recognōscō is asked recognize, recollect and never meets cognōscō as a wrong choice; queror is a trick verb (questus sum); etsī never meets cum, sator never parēns, dignitās never honor");
}
{
  const p39 = { grade: 9, chapter: 39 }, opo = byId["39-oportet"], cup = byId["39-cupidus"], tra = byId["39-transeo"];
  const tilesOf = (w) => { const t = new Set(); for (let sd = 1; sd < 60; sd++) { L.praetorRows(w, sd).forEach((r) => r.tiles.forEach((x) => { if (!x.ok) { t.add(x.text); } })); } return t; };
  ok(L.inPlay(W, p39).filter((w) => w.ch === 39).length === 18 && byId["39-necesse-est"].drill === false &&
     L.praetorRows(opo, 1)[1].sub === "perfect" && [...tilesOf(opo)].filter((x) => /it$/.test(x)).length === 3 && !L.eraseEntry(opo).parts.some((x) => x.k === "case") &&
     cup.lat === "cupidus, cupida, cupidum (+ gen.)" && L.eraseEntry(cup).parts.some((x) => x.k === "case" && x.text === "+ gen.") &&
     tra.trick === true && tra.pp.join() === "trānseō,trānsīre,trānsiī,trānsitum" && byId["39-experior"].trick === true && L.partShow(byId["39-experior"], "to") === "experīrī" &&
     byId["39-quasi"].same.indexOf("29-tamquam") >= 0 && byId["39-liberalis"].ask === "worthy of a free person; generous" && byId["39-pernocto"].mean === "spend or occupy the night" && byId["39-vetus"].gen === "veteris" && byId["39-vetus"].same.indexOf("38-pristinus") >= 0,
     "grade 9 on chapter 39 climbs its 18 words (necesse est is not drilled); oportet's oportuit is the perfect, with perfect look-alikes, and no case to ask; cupidus prints (+ gen.) and Erase Away asks it; trānseō (trānsiī) and experior (expertus sum) are trick verbs; quasi never meets tamquam, vetus never prīstinus; līberālis is asked worthy of a free person; generous");
}
{
  const p40 = { grade: 9, chapter: 40 }, ver = byId["40-vereor"], exp = byId["40-explico"], rep = byId["40-reperio"], pra = byId["40-praeter"];
  const tilesOf = (w) => { const t = new Set(); for (let sd = 1; sd < 60; sd++) { L.praetorRows(w, sd).forEach((r) => r.tiles.forEach((x) => { if (!x.ok) { t.add(x.text); } })); } return t; };
  ok(L.inPlay(W, p40).filter((w) => w.ch === 40).length === 24 && byId["40-totidem"].drill === false && byId["40-totiens"].drill === false &&
     !ver.trick && ver.pp.join() === "vereor,verērī,veritus sum" && L.partShow(ver, "to") === "verērī" && ver.same.indexOf("38-metuo") >= 0 && byId["34-fateor"].trick === true && byId["18-videor"].trick === true &&
     rep.trick === true && rep.pp.join() === "reperiō,reperīre,repperī,repertum" && tilesOf(rep).has("reperī") &&
     ![...tilesOf(exp)].some((t) => [L.key("explicuī"), L.key("explicitum")].indexOf(L.key(t)) >= 0) && pra.takes === "acc" && L.eraseEntry(pra).parts.some((x) => x.k === "case" && x.text === "+ acc.") &&
     byId["40-nonne"].mean === "sign of a question expecting yes" && byId["40-num"].ask === "sign of a question expecting no; whether" && byId["40-tot"].same.indexOf("40-tot-quot") >= 0 && byId["30-tantus-quantus"].same.indexOf("40-tot-quot") >= 0 && byId["30-tantus-quantus"].same.indexOf("40-tot") >= 0 &&
     byId["40-for"].pp.join() === "for,fārī,fātus sum" && byId["40-vultus"].gen === "vultūs" && byId["40-aes"].gen === "aeris" && byId["40-aes"].g === "n",
     "grade 9 on chapter 40 climbs its 24 words (totidem and totiēns, Wheelock's cf. words, are not drilled); vereor (veritus sum) is regular, fateor and videor still trick verbs; reperiō's repperī is a trick with reperī for a wrong tile; explicō's real explicuī and explicitum are never wrong tiles, nor one of them with a macron added; praeter takes the accusative; nōnne and num are question signs; tot never meets tot... quot, nor either of them tantus... quantus (just as much (many)... as)");
}
ok(L.praetorRows(byId["32-volo"], 1)[0].sub === "infinitive" && L.praetorRows(byId["04-sum"], 1)[0].sub === "infinitive" && L.praetorRows(byId["06-possum"], 1)[0].sub === "infinitive", "velle, esse and posse are asked as infinitives");
ok(L.canPlay(W, { grade: 6, chapter: 12 }) && L.canPlay(W, { grade: 7, chapter: 9 }) && L.playChapter(W, { grade: 6, chapter: 13 }) === 13, "Latin IB can be climbed from chapter 9, for any grade");
ok(L.canPlay(W, { grade: 7, chapter: 3 }) && L.canPlay(W, { grade: 9, chapter: 21 }), "a 7th grader on chapter 3 and a 9th grader on chapter 21 can climb");
ok(L.roll(W, { grade: 6, chapter: 20 }, L.fresh(), "grade").map((x) => x.ch).join() === "18,19,20,21,22,23,24,25,26,27", "the Senate roll of grade 6 on chapter 20 is Latin II's whole course");
ok(JSON.stringify(L.inPlay(W, { grade: 8, chapter: 2 }).map((w) => w.id)) === JSON.stringify(L.inPlay(W, { grade: 6, chapter: 2 }).map((w) => w.id)), "grade 8 on chapter 2 climbs what grade 6 on chapter 2 climbs");
ok(L.playChapter(W, { grade: 8, chapter: 5 }) === 5 && L.behind(W, { grade: 8, chapter: 5 }) === false, "grade 8 on chapter 5 climbs Latin IA's words up to chapter 5");
ok(L.playChapter(W, { grade: 8, chapter: 12 }) === 12 && L.inPlay(W, { grade: 8, chapter: 12 }).every((w) => w.ch >= 9 && w.ch <= 12), "grade 8 on chapter 12 climbs Latin IB's chapters 9 to 12");
ok(L.inPlay(W, { grade: 8, chapter: 3 }).every((w) => w.ch <= 3), "grade 8 on chapter 3 never meets a Latin II word");
[6, 7, 8, 9].forEach((g) => ok(JSON.stringify(L.readyUpTo(W, g)) === JSON.stringify([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40]), `the files marks for grade ${g} hold every ready chapter, 1 to 40 (earlier and later chapters too)`));
/* every ask is unique within its part of speech in the grade, so the typed Consul answer is one word */
[6, 7, 8, 9].forEach((g) => {
  const seen = {};
  L.gradeWords(W, g).filter((w) => w.drill !== false).forEach((w) => {
    const k = w.pos + "|" + S.norm(w.ask);
    ok(!seen[k] || (w.same || []).includes(seen[k]), `grade ${g}: "${w.ask}" asks for two ${w.pos}s (${seen[k]}, ${w.id})`);
    seen[k] = seen[k] || w.id;
  });
});

/* ------------------------------------------------------- choice questions */
function checkChoice(q, w, kind, p) {
  counts[kind]++;
  const pc = L.playChapter(W, p);
  ok(q.choices.length === 4, `${w.id} ${kind}: ${q.choices.length} choices`);
  const rights = q.choices.filter((c) => c.ok);
  ok(rights.length === 1, `${w.id} ${kind}: ${rights.length} right choices`);
  const m = q.mode || null;
  ok(!!m === L.hasPerson(w), `${w.id} ${kind}: asked ${m ? "as " + m : "bare"}`);
  const text = (x) => (m ? (kind === "quaestor" ? L.verbEnglish(x, m, "q") : L.partShow(x, m)) : (kind === "quaestor" ? L.english(x) : x.hw));
  const want = text(w);
  ok(rights[0] && rights[0].text === want && rights[0].id === w.id, `${w.id} ${kind}: the right choice is "${want}"`);
  if (m) {
    ok(q.show === L.partShow(w, m), `${w.id} ${kind}: shows ${L.partShow(w, m)}`);
    if (kind === "aedile") { ok(q.prompt === L.verbEnglish(w, m, "ask"), `${w.id} aedile: the prompt is "${L.verbEnglish(w, m, "ask")}"`); }
    q.choices.forEach((c) => {
      const x = byId[c.id];
      ok(!!x && L.hasPerson(x), `${w.id} ${kind}: ${c.id} has no "I" or "to"`);
      if (kind === "quaestor") { ok(c.text.indexOf(m + " ") === 0, `${w.id} quaestor ${m}: "${c.text}"`); }
      else if (x) { ok(c.text === L.partShow(x, m), `${w.id} aedile ${m}: "${c.text}" is not ${x.id}'s ${m === "to" ? "infinitive" : "first part"}`); }
    });
  }
  const keys = q.choices.map((c) => (kind === "quaestor" ? S.norm(c.text) : key(c.text)));
  ok(new Set(keys).size === keys.length, `${w.id} ${kind}: duplicate choices ${keys.join(" / ")}`);
  const tier1 = [];
  q.choices.filter((c) => !c.ok).forEach((c) => {
    const x = byId[c.id];
    ok(!!x, `${w.id} ${kind}: unknown choice ${c.id}`);
    if (!x) { return; }
    ok(x.id !== w.id, `${w.id} ${kind}: the word against itself`);
    ok(W.chapters[x.ch].grade === cg(p), `${w.id} ${kind}: ${x.id} from another course`);
    ok(x.drill !== false, `${w.id} ${kind}: ${x.id} is not drilled`);
    ok(!(w.same || []).includes(x.id) && !(x.same || []).includes(w.id), `${w.id} ${kind}: ${x.id} is in "same"`);
    const sw = L.senses(w), sx = L.senses(x);
    ok(!sw.some((s) => sx.includes(s)), `${w.id} ${kind}: ${x.id} shares a sense (${sw.filter((s) => sx.includes(s))})`);
    ok(key(x.hw) !== key(w.hw), `${w.id} ${kind}: ${x.id} differs only by macrons`);
    ok(S.norm(text(x)) !== S.norm(text(w)), `${w.id} ${kind}: ${x.id} same English`);
    const sh = overlap(w, x);
    ok(!sh.length || REVIEWED[pairKey(w.id, x.id)], `${w.id} ${kind}: ${x.id} shares "${sh.join(", ")}" (not a reviewed pair)`);
    const samePos = x.pos === w.pos;
    ok(samePos || FUNCS.includes(w.pos), `${w.id} ${kind}: ${x.id} is a ${x.pos}`);
    if (samePos && x.ch <= pc) { tier1.push(x); }
  });
  /* later chapters (or another part of speech) only when the words in play have fewer than 3 valid ones */
  const valid = L.choicePool(W, w, p)[0].filter((x) => !L.related(w, x) && (!m || L.hasPerson(x)));
  const distinct = new Set(valid.map((x) => (kind === "quaestor" ? S.norm(text(x)) : key(text(x)))));
  distinct.delete(kind === "quaestor" ? S.norm(text(w)) : key(text(w)));
  ok(tier1.length === Math.min(3, distinct.size), `${w.id} ${kind}: ${tier1.length} wrong choices from the words in play, ${distinct.size} available`);
}

/* ------------------------------------------------------------- the Praetor */
const GN = { m: "m.", f: "f.", n: "n." };
function expectRows(w) {
  if (w.pos === "noun") {
    const r = [];
    if (w.gen) { r.push(["gen", [w.gen]]); }
    if (w.takes && !w.gen) { r.push(["case", [L.CASES[w.takes]]]); return r; }
    if (w.g) { r.push(["gender", String(w.g).split(/\s+and\s+/).map((x) => GN[x])]); }
    return r.length ? r : [["pos", [w.pos]]];
  }
  if (w.pos === "adjective" || (w.pos === "pronoun" && w.forms && w.forms.length)) {
    if (w.forms && w.forms.length && w.type !== "interrogative") { return w.forms.map((f, i) => ["form" + i, [f]]); }
    if (w.gen) { return [["gen", [w.gen]]]; }
    return [["pos", [w.pos]]];
  }
  if (w.pos === "verb") { return w.pp && w.pp.length > 1 ? w.pp.slice(1).map((p, i) => ["pp" + (i + 1), [p]]) : [["pos", [w.pos]]]; }
  if (w.takes) { return [["case", [L.CASES[w.takes]]]]; }
  return [["pos", [w.pos]]];
}
function checkRows(rows, w, label, exp) {
  ok(rows.length === exp.length, `${w.id} ${label}: ${rows.length} rows, expected ${exp.length}`);
  const tokens = L.entryTokens(w).map(key);
  rows.forEach((row, i) => {
    counts.rows++;
    const e = exp[i] || ["?", []];
    ok(row.key === e[0], `${w.id} ${label}: row ${i} is ${row.key}, expected ${e[0]}`);
    ok(row.tiles.length >= 3 && row.tiles.length <= 4, `${w.id} ${label} ${row.key}: ${row.tiles.length} tiles`);
    if (row.tiles.length === 3) { counts.three++; }
    const rights = row.tiles.filter((t) => t.ok).map((t) => t.text).sort();
    ok(JSON.stringify(rights) === JSON.stringify(e[1].slice().sort()), `${w.id} ${label} ${row.key}: right tiles ${rights} vs ${e[1]}`);
    const keys = row.tiles.map((t) => key(t.text));
    ok(new Set(keys).size === keys.length, `${w.id} ${label} ${row.key}: duplicate tiles ${row.tiles.map((t) => t.text).join(" / ")}`);
    row.tiles.filter((t) => !t.ok).forEach((t) => {
      e[1].forEach((r) => ok(key(t.text) !== key(r), `${w.id} ${label} ${row.key}: "${t.text}" differs from "${r}" only by macrons`));
      if (/^(gen$|form|pp)/.test(row.key)) {
        ok(!tokens.includes(key(t.text)), `${w.id} ${label} ${row.key}: "${t.text}" is a form printed in the entry`);
        ok(/^[a-zāēīōūȳ ]+$/i.test(t.text), `${w.id} ${label} ${row.key}: odd tile "${t.text}"`);
      }
      if (w.pp) { w.pp.forEach((p) => ok(key(p) !== key(t.text), `${w.id} ${label}: wrong tile "${t.text}" is a principal part`)); }
      variantsOf(w).forEach((v) => ok(key(v) !== key(t.text), `${w.id} ${label} ${row.key}: wrong tile "${t.text}" is real Latin (a variant)`));
      if (row.key === "pos") {
        ok(String(w.as || "").toLowerCase().indexOf(t.text) < 0, `${w.id} ${label}: wrong tile "${t.text}" is named in its entry (${w.as})`);
        ok(!(w.pos === "adjective" && t.text === "pronoun"), `${w.id} ${label}: "pronoun" offered as wrong for an adjective`);
      }
    });
  });
}
function checkPraetor(q, w) {
  counts.praetor++;
  checkRows(q.rows, w, "praetor", expectRows(w));
  const blanks = q.show.filter((s) => s.b != null).map((s) => s.b);
  ok(JSON.stringify(blanks) === JSON.stringify(q.rows.map((r, i) => i)), `${w.id} praetor: one blank per row`);
}

/* -------------------------------------------------------- typed answers */
const MODES = ["ignored", "light", "strict"];
function checkTyped(answers, w, label) {
  answers.forEach((a) => {
    MODES.forEach((m) => {
      const r = L.judge(a, answers, m);
      ok(r.ok && !r.slip, `${w.id} ${label}: "${a}" typed right is wrong in ${m}`);
      ok(L.judge(" " + a.toUpperCase() + " ", answers, m).ok, `${w.id} ${label}: "${a}" in capitals with spaces is wrong in ${m}`);
    });
    const bare = S.strip(a);
    if (bare !== a) {
      const ig = L.judge(bare, answers, "ignored"), li = L.judge(bare, answers, "light"), st = L.judge(bare, answers, "strict");
      ok(ig.ok && !ig.slip, `${w.id} ${label}: "${bare}" (no macrons) in ignored`);
      ok(li.ok && li.slip && li.answer === a, `${w.id} ${label}: "${bare}" (no macrons) in light is right with a slip`);
      ok(!st.ok && st.slip, `${w.id} ${label}: "${bare}" (no macrons) in strict is wrong ("only the macrons")`);
      /* typing a- for ā */
      const dashed = a.replace(/[āēīōū]/g, (c) => S.strip(c) + "-");
      ok(L.judge(dashed, answers, "strict").ok, `${w.id} ${label}: "${dashed}" (a- for ā) in strict`);
    }
    /* an extra macron where there is none */
    const extra = a.replace(/a(?!.*a)/, "ā");
    if (extra !== a && !answers.some((x) => x === extra)) {
      ok(!L.judge(extra, answers, "strict").ok && L.judge(extra, answers, "light").slip, `${w.id} ${label}: "${extra}" (an extra macron)`);
    }
  });
  ok(!L.judge("", answers, "light").ok, `${w.id} ${label}: empty is wrong`);
  ok(!L.judge(answers[0] + "x", answers, "ignored").ok, `${w.id} ${label}: a wrong spelling is wrong`);
}
function checkConsul(q, w, p) {
  counts.consul++;
  const typable = (h) => String(h).replace(/([aeiouy])-$/i, "$1");   // "re-" is typed "re": the keys make "e-" into "ē"
  ok(!!q.mode === L.hasPerson(w), `${w.id} consul: asked ${q.mode ? "as " + q.mode : "bare"}`);
  if (q.mode === "to") {
    ok(q.answers.includes(w.pp[1]), `${w.id} consul: the infinitive ${w.pp[1]} is the answer to "${q.prompt}"`);
    ok(!L.judge(w.pp[0], q.answers, "ignored").ok, `${w.id} consul: the first part is not "${q.prompt}"`);
    ok(q.prompt === L.verbEnglish(w, "to", "ask"), `${w.id} consul: the prompt is "to ..."`);
  } else {
    ok(q.answers.includes(typable(w.hw)), `${w.id} consul: the headword is an answer`);
    (w.alt || []).forEach((a) => ok(q.answers.includes(typable(a)), `${w.id} consul: alt "${a}" is an answer`));
    printedHeads(w).forEach((h) => ok(L.judge(typable(h), q.answers, "strict").ok, `${w.id} consul: "${h}", printed in the entry, is not accepted`));
    ok(q.prompt === (q.mode ? L.verbEnglish(w, "I", "ask") : L.ask(w)), `${w.id} consul: the prompt is the ask`);
    if (q.mode) { ok(!L.judge(w.pp[1], q.answers, "ignored").ok, `${w.id} consul: the infinitive is not "${q.prompt}"`); }
  }
  if (q.mode) {
    ok(q.other && q.other.mode !== q.mode && q.other.answers.every((a) => !L.judge(a, q.answers, "ignored").ok), `${w.id} consul: the other part is not right too`);
    ok(q.other && L.judge(q.mode === "to" ? w.pp[0] : w.pp[1], q.other.answers, "strict").ok, `${w.id} consul: the other part is named when typed`);
  }
  checkTyped(q.answers, w, "consul");
  /* no other word of the grade with the same part of speech is accepted */
  L.gradeWords(W, cg(p)).filter((x) => x.pos === w.pos && x.id !== w.id && x.drill !== false && !(w.same || []).includes(x.id)).forEach((x) => {
    if (key(x.hw) !== key(w.hw) && !(w.alt || []).some((a) => key(a) === key(x.hw))) {
      ok(!L.judge(x.hw, q.answers, "ignored").ok, `${w.id} consul: "${x.hw}" (${x.id}) accepted`);
      if (q.mode === "to" && L.hasPerson(x)) { ok(!L.judge(x.pp[1], q.answers, "ignored").ok, `${w.id} consul: "${x.pp[1]}" (${x.id}) accepted`); }
    }
  });
}
function checkTypedPraetor(q, w) {
  counts.praetorT++;
  const rows = L.typedRows(w);
  if (!rows) { ok(q.kind === "consul", `${w.id} praetorT: no typed rows falls back to the Consul question`); return; }
  ok(q.kind === "praetorT", `${w.id} praetorT: kind`);
  q.rows.forEach((row) => {
    if (row.type) { checkTyped(row.answers, w, "praetorT " + row.key); }
    else { ok(row.tiles.filter((t) => t.ok).length >= 1 && row.tiles.length === 3, `${w.id} praetorT ${row.key}: tiles`); }
  });
}

players.forEach((p) => {
  L.inPlay(W, p).forEach((w) => {
    for (let s = 1; s <= SEEDS; s++) {
      checkChoice(L.question(W, w, "quaestor", p, s * 7919 + 1), w, "quaestor", p);
      checkChoice(L.question(W, w, "aedile", p, s * 7919 + 2), w, "aedile", p);
      checkPraetor(L.question(W, w, "praetor", p, s * 7919 + 3), w);
      if (s <= 2) {
        checkConsul(L.question(W, w, "consul", p, s), w, p);
        checkConsul(L.question(W, w, "consul", p, s * 7919 + 5), w, p);
        checkTypedPraetor(L.question(W, w, "praetorT", p, s), w);
      }
    }
  });
});

/* the printed headwords the review found rejected; and dexter's tiles */
(function () {
  const acc = (id, typed) => L.judge(typed, L.consulAnswers(byId[id]), "strict").ok;
  ok(acc("03-amicus", "amīca"), "friend: amīca is accepted");
  ok(acc("19-quis-quid", "quid") && acc("19-quis-quid", "quis") && acc("19-quis-quid", "quis quid"), "who? what?: quis, quid, quis quid are accepted");
  ok(["quī", "quae", "quod"].every((x) => acc("19-qui-quae-quod", x)), "which?: quī, quae, quod are accepted");
  ok(!acc("03-amicus", "amīcae") && !acc("03-amicus", "amīcī"), "friend: a genitive is not a headword");
  const dx = byId["20-dexter"];
  for (let s = 1; s <= 200; s++) {
    L.praetorRows(dx, s).forEach((row) => row.tiles.filter((t) => !t.ok).forEach((t) => ok(!["dextera", "dexterum"].includes(t.text), `dexter: "${t.text}" offered as wrong (seed ${s})`)));
  }
  const qq = L.praetorRows(byId["19-qui-quae-quod"], 3)[0];
  ok(qq.key === "pos" && !qq.tiles.some((t) => t.text === "pronoun"), "quī? quae? quod?: pronoun is not a wrong part of speech");
})();

/* ------------------------------------------------------------- scheduling */
const D = (n) => { const d = new Date(Date.UTC(2026, 10, 1 + n)); return d.toISOString().slice(0, 10); };
(function () {
  const w = byId["02-fama"], prog = L.fresh();
  let r = L.apply(prog, w, true, D(0));
  ok(r.from === 0 && r.to === 1 && r.climbed, "right: a Citizen climbs to Quaestor");
  r = L.apply(prog, w, true, D(0));
  ok(r.to === 1 && !r.climbed, "right again the same night: no second climb");
  ok(!L.isDue(prog.words[w.id], D(0)) && L.isDue(prog.words[w.id], D(1)), "climbed today: due tomorrow, not tonight");
  r = L.apply(prog, w, true, D(1));
  ok(r.to === 2, "right the next night: Aedile");
  r = L.apply(prog, w, false, D(2));
  ok(r.from === 2 && r.to === 1 && r.slipped, "wrong: down one office");
  r = L.apply(prog, w, true, D(2), { again: true });
  ok(r.to === 1 && !r.climbed, "the second try tonight never climbs");
  r = L.apply(prog, w, false, D(2), { again: true });
  ok(r.to === 1 && !r.slipped, "the second try tonight never slips again");
  const c = L.fresh();
  r = L.apply(c, w, false, D(0));
  ok(r.to === 0 && !r.slipped, "a Citizen stays a Citizen");
  /* to Consul and the week */
  const q = L.fresh();
  for (let n = 0; n < 4; n++) { L.apply(q, w, true, D(n)); }
  ok(q.words[w.id].o === 4, "four right nights: Consul");
  ok(L.kindFor(w, q.words[w.id]) === "consul", "a Consul's first review: the Consul question");
  for (let n = 4; n < 10; n++) { ok(!L.isDue(q.words[w.id], D(n)), `a Consul is not due after ${n - 3} days`); }
  ok(L.isDue(q.words[w.id], D(10)), "a Consul is due after 7 days");
  r = L.apply(q, w, true, D(10));
  ok(r.to === 4 && !L.isDue(q.words[w.id], D(11)) && L.isDue(q.words[w.id], D(17)), "a Consul answered right waits another week");
  ok(L.kindFor(w, q.words[w.id]) === "praetorT", "the next review alternates to the typed full entry");
  r = L.apply(q, w, true, D(17));
  ok(L.kindFor(w, q.words[w.id]) === "consul", "and back to the Consul question");
  r = L.apply(q, w, false, D(24));
  ok(r.from === 4 && r.to === 3 && L.kindFor(w, q.words[w.id]) === "consul", "a Consul answered wrong: down to Praetor, the Consul question again");
  ok(["quaestor", "aedile", "praetor", "consul"].every((k, o) => L.kindFor(w, { o: o }) === k), "the question of the office a word climbs to");
  const adv = byId["01-saepe"], cq = L.fresh();
  for (let n = 0; n < 5; n++) { L.apply(cq, adv, true, D(n * 8)); }
  ok(cq.words[adv.id].o === 4 && L.kindFor(adv, cq.words[adv.id]) === "consul", "a word with nothing to type keeps the Consul question");
})();

/* a miss cannot be undone the same night: porta at Praetor, missed -> Aedile; a second round tonight leaves it out */
(function () {
  const p = { grade: 6, chapter: 2 }, w = byId["02-porta"] || byId["02-fama"], prog = L.fresh();
  prog.words[w.id] = { o: 3, d: D(0), s: D(0), n: 3, m: 0, r: 0 };
  ok(L.isDue(prog.words[w.id], D(5)), "a Praetor is due on a later night");
  let r = L.apply(prog, w, false, D(5));
  ok(r.from === 3 && r.to === 2, "missed: Praetor -> Aedile");
  r = L.apply(prog, w, true, D(5), { again: true });
  ok(r.to === 2, "the again-try does not move it");
  const second = L.buildRound(W, p, prog, D(5), 7);
  ok(!second.items.some((it) => it.id === w.id), "a second round the same night leaves out a word that slipped tonight");
  ok(L.buildRound(W, p, prog, D(6), 7).items.some((it) => it.id === w.id), "it is back the next night");
  /* a word that slipped to Citizen tonight: no new-word card, no early review, tonight */
  const c = L.fresh();
  c.words[w.id] = { o: 1, d: D(0), s: D(0), n: 1, m: 0, r: 0 };
  L.apply(c, w, false, D(5));
  ok(c.words[w.id].o === 0, "missed: Quaestor -> Citizen");
  const pl = L.plan(W, p, c, D(5));
  ok(!pl.meet.concat(pl.early, pl.due).some((x) => x.id === w.id), "a word that slipped to Citizen tonight is not asked again tonight");
  const pl2 = L.plan(W, p, c, D(6));
  ok(pl2.due.some((x) => x.id === w.id) && !pl2.meet.some((x) => x.id === w.id), "the next night it is review (no new-word card)");
  /* a new word missed on its first night is not met as new again */
  const f = L.fresh(), nw = byId["02-fama"];
  L.apply(f, nw, false, D(5), { fresh: true });
  const pl3 = L.plan(W, p, f, D(6));
  ok(!pl3.meet.some((x) => x.id === nw.id) && pl3.due.some((x) => x.id === nw.id), "a new word missed on night 1 is asked as review on night 2, without a card");
})();

/* rounds: random progress, every player, many nights */
function randomProgress(words, r, today) {
  const prog = L.fresh();
  words.forEach((w) => {
    const o = r.int(5);
    if (o === 0 && r() < 0.5) { return; }
    prog.words[w.id] = { o: o, d: r() < 0.2 ? today : D(r.int(20)), s: r() < 0.1 ? today : D(r.int(25)), n: 1 + r.int(5), m: r.int(3), r: r.int(3) };
  });
  return prog;
}
players.forEach((p) => {
  const words = L.inPlay(W, p), pc = L.playChapter(W, p);
  for (let s = 1; s <= SEEDS; s++) {
    const r = S.rng("round" + p.id + s), today = D(26);
    const prog = randomProgress(words, r, today);
    prog.set.perNight = 5 + (s % 4);
    const round = L.buildRound(W, p, prog, today, s);
    counts.rounds++;
    const asks = round.items.filter((it) => it.t === "ask"), meets = round.items.filter((it) => it.t === "meet");
    ok(new Set(asks.map((a) => a.id)).size === asks.length, `${p.id} s${s}: a word asked twice in one plan`);
    ok(meets.length <= prog.set.perNight, `${p.id} s${s}: ${meets.length} new words, setting ${prog.set.perNight}`);
    const fresh = asks.filter((a) => a.fresh), early = asks.filter((a) => a.early);
    ok(fresh.length === meets.length, `${p.id} s${s}: every new word met is asked`);
    ok(meets.length + early.length <= prog.set.perNight, `${p.id} s${s}: new words within the setting`);
    meets.forEach((m) => {
      const w = byId[m.id];
      ok(w.ch === pc && L.officeOf(prog, w.id) === 0, `${p.id}: ${w.id} met but not a Citizen of the current chapter`);
      const im = round.items.indexOf(m), ia = round.items.findIndex((it) => it.t === "ask" && it.id === m.id);
      ok(ia > im + 1 || round.items.length === 2, `${p.id}: ${w.id} asked right after its card`);
    });
    early.forEach((a) => { const w = byId[a.id]; ok(w.ch < pc && L.officeOf(prog, w.id) === 0, `${p.id}: ${w.id} early but not an earlier Citizen`); });
    const due = asks.filter((a) => !a.fresh && !a.early);
    ok(due.length <= L.MAX_DUE, `${p.id} s${s}: ${due.length} due words`);
    due.forEach((a) => ok(L.isDue(prog.words[a.id], today), `${p.id}: ${a.id} asked but not due`));
    const allDue = words.filter((w) => L.isDue(prog.words[w.id], today));
    ok(due.length === Math.min(L.MAX_DUE, allDue.length), `${p.id} s${s}: ${due.length} of ${allDue.length} due words asked`);
    const maxS = due.reduce((m, a) => (prog.words[a.id].s > m ? prog.words[a.id].s : m), "");
    allDue.filter((w) => !due.some((a) => a.id === w.id)).forEach((w) => ok(prog.words[w.id].s >= maxS, `${p.id}: ${w.id} left out but older`));
    ok(round.items.every((it) => words.some((w) => w.id === it.id)), `${p.id}: a word not in play`);
    const total = 2 * prog.set.perNight + L.MAX_DUE;
    ok(round.items.length <= total, `${p.id}: ${round.items.length} steps`);
    const unmet = (w) => L.officeOf(prog, w.id) === 0 && !(prog.words[w.id] && prog.words[w.id].n > 0);
    if (pc && words.some((w) => w.ch === pc && unmet(w))) { ok(meets.length > 0 || prog.set.perNight === 0, `${p.id} s${s}: the chapter's Citizens are met`); }
    meets.concat(early).forEach((m) => ok(unmet(byId[m.id]), `${p.id} s${s}: ${m.id} was met before but gets a new-word card or counts as new`));
    /* due, by the rule written out here: not asked today; offices 1-3 not climbed today, met Citizens, Consuls after 7 days */
    words.forEach((w) => {
      const e = prog.words[w.id], want = !!e && e.s !== today && ((e.o >= 1 && e.o <= 3 && e.d !== today) || (e.o === 0 && e.n > 0) || (e.o === 4 && S.days(e.s, today) >= 7));
      ok(L.isDue(e, today) === want, `${p.id} s${s}: ${w.id} due is ${L.isDue(e, today)}`);
    });
  }
});

/* thirty nights of play: one climb a word a night at most, offices stay 0..4, misses come back once */
players.forEach((p) => {
  const prog = L.fresh(), r = S.rng("nights" + p.id), words = L.inPlay(W, p);
  for (let n = 0; n < 30; n++) {
    const today = D(n), before = {};
    words.forEach((w) => { before[w.id] = L.officeOf(prog, w.id); });
    const round = L.buildRound(W, p, prog, today, n);
    const missed = {};
    for (round.i = 0; round.i < round.items.length; round.i++) {
      const it = round.items[round.i];
      if (it.t !== "ask") { continue; }
      const w = byId[it.id], right = r() < 0.8;
      const res = L.apply(prog, w, right, today, it);
      if (!right && !it.again) { ok(L.requeue(round, w.id), `${p.id} night ${n}: ${w.id} requeued`); missed[w.id] = (missed[w.id] || 0) + 1; }
      if (it.again) { ok(res.from === res.to, `${p.id} night ${n}: ${w.id} moved on its second try`); }
    }
    words.forEach((w) => {
      const o = L.officeOf(prog, w.id);
      ok(o >= 0 && o <= 4, `${p.id}: office ${o}`);
      ok(o <= before[w.id] + 1, `${p.id} night ${n}: ${w.id} climbed ${o - before[w.id]} offices`);
    });
    const agains = round.items.filter((it) => it.again).map((it) => it.id);
    ok(new Set(agains).size === agains.length, `${p.id} night ${n}: a miss came back twice`);
    const nt = prog.nights[today] || { met: 0, early: 0 };
    ok(nt.met + nt.early <= prog.set.perNight, `${p.id} night ${n}: ${nt.met} new words`);
    /* a second round the same night meets no more new words than the setting allows */
    const again = L.buildRound(W, p, prog, today, n + 100);
    ok(again.items.filter((it) => it.t === "meet").length + nt.met + nt.early <= prog.set.perNight, `${p.id} night ${n}: a second round adds too many new words`);
    ok(again.items.filter((it) => it.t === "ask" && !it.fresh && !it.early).every((it) => prog.words[it.id].d !== today), `${p.id} night ${n}: a word climbed today is asked again`);
    again.items.forEach((it) => ok(!(prog.words[it.id] && prog.words[it.id].s === today), `${p.id} night ${n}: ${it.id}, asked tonight, comes back in a second round`));
  }
  const h = L.hill(W, p, prog);
  ok(h.reduce((a, b) => a + b, 0) === words.filter(L.countable).length, `${p.id}: the hill counts every word once`);
});

/* -------------------------------------------------------------- Erase Away */
(function () {
  ok(L.quizEve({ mode: "weekly", day: 5 }, "2026-11-26") === true, "weekly quiz on Friday: Thursday is quiz eve");
  ok(L.quizEve({ mode: "weekly", day: 5 }, "2026-11-27") === false, "weekly quiz on Friday: Friday is not the eve");
  ok(L.quizToday({ mode: "weekly", day: 5 }, "2026-11-27") === true, "weekly quiz on Friday: Friday is quiz day");
  ok(L.quizEve({ mode: "weekly", day: 1 }, "2026-11-29") === true, "weekly quiz on Monday: Sunday is quiz eve");
  ok(L.quizEve({ mode: "date", date: "2026-12-01" }, "2026-11-30") === true, "a quiz on a date: the day before");
  ok(L.quizEve({ mode: "date", date: "2026-12-01" }, "2026-12-02") === false, "a quiz on a date: after it");
  ok(L.quizEve({ mode: "none" }, "2026-11-26") === false, "no quiz day: never");
  ok(L.quizEve(null, "2026-11-26") === false, "no quiz settings: never");
})();
/* the genders a gender piece names: "m. and f." -> m., f.; the cases a case piece names: "+ abl. of separation" -> abl */
const sexesOf = (t) => String(t).match(/\b[mfn]\./g) || [];
const casesOf = (t) => (String(t).match(/\b(abl|acc|gen|dat)\./g) || []).map((c) => c.slice(0, -1));
/* how alike two Latin texts start (macrons and case ignored), up to 3 letters: written out apart from the game */
const lookAlike = (a, b) => { const x = S.strip(a).toLowerCase(), y = S.strip(b).toLowerCase(); let n = 0; while (n < 3 && n < x.length && x[n] === y[n]) { n++; } return n; };
/* every entry's pieces: a plural-only noun's gender piece is a bare gender with "(pl.)" after it, so an "m." chip
   is right for hostēs; no adjective's forms piece repeats what its headword prints (quī? quae? quod?) */
L.gradeWords(W, 6).concat(L.gradeWords(W, 7), L.gradeWords(W, 8)).filter((w) => L.isReady(W, w.ch) && L.countable(w)).forEach((w) => {
  const e = L.eraseEntry(w);
  e.parts.filter((pt) => pt.k === "gender").forEach((pt) => {
    ok(/^[mfn]\.( and [mfn]\.)?$/.test(pt.text), `${w.id} erase: the gender piece is "${pt.text}"`);
    if (/\(pl\.\)/.test(w.lat) && pt.tail) { ok(pt.tail === " (pl.)", `${w.id} erase: the gender's tail is "${pt.tail}"`); }
  });
  if (w.pos === "noun" && /\(pl\.\)/.test(w.lat)) { ok(e.parts.some((pt) => pt.k === "gender" && pt.tail === " (pl.)"), `${w.id} erase: "(pl.)" is lost`); }
  const hw = String(w.hw).split(/[\s,?!]+/).map(key).filter(Boolean);
  e.parts.filter((pt) => pt.k === "forms" && (byId[w.id].pos === "adjective" || byId[w.id].pos === "pronoun")).forEach((pt) => {
    ok(!pt.text.split(/,\s*/).every((f) => hw.includes(key(f))), `${w.id} erase: the forms piece "${pt.text}" is in the headword already`);
  });
  ok(!e.parts.some((pt) => /\(pl\.\)/.test(pt.text)), `${w.id} erase: "(pl.)" inside a piece`);
});
ok(!L.eraseEntry(byId["19-qui-quae-quod"]).parts.some((pt) => pt.k === "forms"), "Erase Away: quī? quae? quod? has no forms piece");
["09-hic", "09-ille", "09-iste", "09-alius", "11-is", "11-idem"].forEach((id) => ok(L.eraseEntry(byId[id]).parts.some((pt) => pt.k === "forms" && pt.text === byId[id].forms.join(", ")), `Erase Away: ${byId[id].hw} has its feminine and neuter as a piece`));
ok(L.eraseEntry(byId["18-hostes"]).parts.some((pt) => pt.k === "gender" && pt.text === "m." && pt.tail === " (pl.)"), "Erase Away: hostēs's gender piece is m. with (pl.) after it");
/* the stars, written out separately from the game: Case Detective's 100% / 75% / 50% first try */
const starsFor = (right, total) => (!total ? 0 : right === total ? 3 : right * 4 >= total * 3 ? 2 : right * 2 >= total ? 1 : 0);
players.forEach((p) => {
  const pc = L.playChapter(W, p), words = L.inPlay(W, p), chWords = words.filter((w) => w.ch === pc && L.countable(w));
  const inPlayIds = new Set(words.map((w) => w.id));
  for (let s = 1; s <= SEEDS; s++) {
    const r = S.rng("erase" + p.id + s), prog = randomProgress(words, r, D(26));
    /* every third seed: some words were missed in the last game (they come first) */
    const missed = s % 3 === 0 ? S.shuffle(chWords, r).slice(0, 1 + r.int(4)).map((w) => w.id) : [];
    prog.erase.miss = missed.slice();
    const max = s % 2 ? 5 : undefined;   /* odd seeds: the phone's set of 5 */
    const set = L.eraseSet(W, p, prog, s, max), rounds = L.eraseRounds(set, s, W, p);
    counts.erase++;
    ok(set.length >= 5 && set.length <= (max || 7), `${p.id} erase: ${set.length} entries (max ${max || 7})`);
    ok(new Set(set.map((e) => e.id)).size === set.length, `${p.id} erase: an entry twice`);
    if (chWords.length >= 5) { ok(set.every((e) => byId[e.id].ch === pc), `${p.id} erase: an entry from another chapter`); }
    const kinds = set.map((e) => byId[e.id].pos);
    if (chWords.some((w) => w.pos === "noun")) { ok(kinds.includes("noun"), `${p.id} erase: no noun`); }
    if (chWords.some((w) => w.pos === "verb")) { ok(kinds.includes("verb"), `${p.id} erase: no verb`); }
    if (chWords.some((w) => w.pos !== "noun" && w.pos !== "verb")) { ok(kinds.some((k) => k !== "noun" && k !== "verb"), `${p.id} erase: no other kind`); }
    if (!missed.length) {
      /* weakest first: a word left out is never weaker than every chosen word of its kind's group */
      const maxO = Math.max.apply(null, set.map((e) => L.officeOf(prog, e.id)));
      const weaker = chWords.filter((w) => !set.some((e) => e.id === w.id) && L.officeOf(prog, w.id) < maxO);
      const fill = set.filter((e) => L.officeOf(prog, e.id) === maxO);
      ok(!weaker.length || fill.length <= 3, `${p.id} erase: weaker words left out (${weaker.map((w) => w.id)})`);
    } else if (missed.length <= set.length - 3) {
      /* the words missed last time come first: all of them are on the slate (the kinds rule takes up to 3 places) */
      ok(missed.every((id) => set.some((e) => e.id === id)), `${p.id} erase s${s}: a word missed last time is left out (${missed})`);
    }
    /* rounds: 0 shows all, then genitives, genders, principal parts, meanings, cumulative */
    ok(rounds[0].erase.length === 0, `${p.id} erase: round 0 erases nothing`);
    const slateIds = new Set(set.map((e) => e.id));
    const slateTexts = new Set(), slateSexes = new Set(), slateCases = new Set();
    set.forEach((e) => e.parts.forEach((pt) => {
      slateTexts.add(key(pt.text));
      if (pt.k === "gender") { sexesOf(pt.text).forEach((g) => slateSexes.add(g)); }
      if (pt.k === "case") { casesOf(pt.text).forEach((c) => slateCases.add(c)); }
    }));
    /* the genders the printed entries name as well: vulgus, vulgī, n. (sometimes m.) */
    set.forEach((e) => { if (byId[e.id].pos === "noun") { sexesOf(byId[e.id].lat).forEach((g) => slateSexes.add(g)); } });
    const unfair = (pt) => (pt.k === "gender" && sexesOf(pt.text).some((g) => slateSexes.has(g))) || (pt.k === "case" && casesOf(pt.text).some((c) => slateCases.has(c)));
    const pool = L.decoyPieces(W, p, set), headOf = {};
    set.forEach((e) => { headOf[e.id] = e.head; });
    let prevStep = 0, prev = [];
    rounds.slice(1).forEach((rd) => {
      ok(rd.step > prevStep, `${p.id} erase: rounds out of order`);
      ok(prev.every((k) => rd.erase.includes(k)), `${p.id} erase: round ${rd.n} brings back a piece`);
      ok(JSON.stringify(rd.erase.slice(prev.length)) === JSON.stringify(L.ERASE_ORDER[rd.step - 1]), `${p.id} erase: round ${rd.n} erases ${rd.erase.slice(prev.length)}`);
      const want = [];
      set.forEach((e) => e.parts.forEach((pt) => { if (rd.erase.includes(pt.k)) { want.push(pt.text); } }));
      const real = rd.chips.filter((c) => !c.decoy), decoys = rd.chips.filter((c) => c.decoy);
      ok(JSON.stringify(real.map((c) => c.text).sort()) === JSON.stringify(want.sort()), `${p.id} erase: round ${rd.n} chips are its blanks`);
      ok(rd.blanks.every((b) => real.some((c) => L.chipFits(b, c))), `${p.id} erase: a blank with no chip`);
      /* decoys: 1, or 2 when the round has 6 blanks or more, so the last piece is never free */
      counts.decoys += decoys.length;
      ok(decoys.length === (rd.blanks.length >= 6 ? 2 : 1), `${p.id} erase s${s}: round ${rd.n} has ${decoys.length} decoys for ${rd.blanks.length} blanks`);
      const blankKinds = new Set(rd.blanks.map((b) => b.k));
      ok(new Set(decoys.map((d) => key(d.text))).size === decoys.length, `${p.id} erase: round ${rd.n} has two decoys alike`);
      /* a gender chip is never another text for the same gender as a gender blank ("m. (pl.)" beside "m.") */
      rd.blanks.filter((b) => b.k === "gender").forEach((b) => {
        ok(!rd.chips.some((c) => c.k === "gender" && c.text !== b.text && sexesOf(c.text).join() === sexesOf(b.text).join()), `${p.id} erase s${s}: round ${rd.n} has another chip for ${b.text}`);
      });
      /* a Latin-form decoy looks as much like a first word with a blank of its kind as the best one in play does */
      const fresh = L.ERASE_ORDER[rd.step - 1].filter((k) => blankKinds.has(k)), look = (pt) => (["gen", "forms", "parts"].includes(pt.k)
        ? Math.max(0, ...rd.blanks.filter((b) => b.k === pt.k).map((b) => lookAlike(pt.text, headOf[b.id]))) : 0);
      const bestLook = Math.max(0, ...pool.play.filter((pt) => fresh.includes(pt.k)).map(look));
      if (decoys.length) { ok(Math.max(...decoys.map(look)) >= bestLook, `${p.id} erase s${s}: round ${rd.n} decoys ${decoys.map((d) => d.text)} look less alike than ${bestLook}`); }
      counts.lookAlike += decoys.filter((d) => look(d) >= 2).length;
      counts.latinDecoys += decoys.filter((d) => ["gen", "forms", "parts"].includes(d.k)).length;
      decoys.forEach((d) => {
        const tag = `${p.id} erase s${s} round ${rd.n} decoy "${d.text}" (${d.k}, ${d.from})`;
        ok(blankKinds.has(d.k), `${tag}: not of the round's kinds (${[...blankKinds]})`);
        ok(!rd.blanks.some((b) => b.text === d.text || key(b.text) === key(d.text)), `${tag}: equal to a blank`);
        ok(!slateTexts.has(key(d.text)), `${tag}: a piece that is on the slate`);
        ok(rd.blanks.every((b) => !L.chipFits(b, d)), `${tag}: fits a blank`);
        const w = byId[d.from];
        ok(!!w && !slateIds.has(d.from), `${tag}: from a word on the slate`);
        if (!w) { return; }
        ok(w.ch <= Math.max.apply(null, L.readyChapters(W, cg(p))) && L.gradeChapters(W, cg(p)).includes(w.ch), `${tag}: not a word of the course of chapter ${p.chapter}`);
        ok(L.eraseEntry(w).parts.some((pt) => pt.k === d.k && pt.text === d.text), `${tag}: not a real piece of ${w.id}`);
        if (d.k === "gender") { ok(sexesOf(d.text).every((g) => !slateSexes.has(g)), `${tag}: a gender the slate uses`); }
        if (d.k === "case") { ok(casesOf(d.text).every((c) => !slateCases.has(c)), `${tag}: a case the slate uses`); }
        /* never a word whose meaning is close to a word on the slate (independent of the game's sense rules) */
        set.forEach((e) => {
          const o = overlap(byId[e.id], w);
          ok(!o.length || REVIEWED[pairKey(e.id, w.id)], `${tag}: shares "${o.join(", ")}" with ${e.id} on the slate`);
        });
        /* from the words in play, unless the words in play have no fair piece of the round's kinds */
        if (!inPlayIds.has(d.from)) {
          const fair = words.filter((x) => !slateIds.has(x.id) && L.countable(x) && x.pos !== "phrase" && !set.some((e) => L.related(byId[e.id], x)))
            .some((x) => L.eraseEntry(x).parts.some((pt) => blankKinds.has(pt.k) && !slateTexts.has(key(pt.text)) && !unfair(pt)));
          ok(!fair, `${tag}: from outside play while the words in play have one`);
          counts.decoyMore++;
        }
      });
      prevStep = rd.step; prev = rd.erase;
    });
    const last = rounds[rounds.length - 1];
    ok(last.erase.includes("mean"), `${p.id} erase: the meanings are erased last`);
    ok(set.every((e) => e.parts.every((pt) => last.erase.includes(pt.k))), `${p.id} erase: only the first words are left at the end`);
    /* the score: only the first try counts; a game played with random first tries */
    const tries = {}, missEntries = new Set();
    let right = 0, total = 0;
    rounds.forEach((rd, n) => {
      if (!n) { return; }
      tries[n] = rd.blanks.map(() => r() < 0.8);
      tries[n].forEach((t, j) => { total++; if (t) { right++; } else { missEntries.add(rd.blanks[j].id); } });
    });
    const sc = L.eraseScore(rounds, tries);
    ok(sc.right === right && sc.total === total, `${p.id} erase: score ${sc.right} of ${sc.total}, want ${right} of ${total}`);
    ok(sc.stars === starsFor(right, total), `${p.id} erase: ${right} of ${total} gives ${sc.stars} stars`);
    ok(sc.rounds.length === rounds.length - 1 && sc.rounds.every((x, i) => x.total === rounds[i + 1].blanks.length && x.right === tries[i + 1].filter(Boolean).length), `${p.id} erase: the rounds' counts`);
    ok(JSON.stringify(sc.miss) === JSON.stringify(set.map((e) => e.id).filter((id) => missEntries.has(id))), `${p.id} erase: the entries with a miss (${sc.miss})`);
    /* a miss sends the word down one office, once a night at most; a Citizen stays, a word never met is left alone;
       nothing else about the word changes, and the next night it can slip again */
    {
      const total0 = L.hill(W, p, prog).reduce((a, b) => a + b, 0), slid0 = L.night(prog, D(26)).slipped;
      let slips = 0;
      [...missEntries].forEach((id) => {
        const had = prog.words[id], was = had ? JSON.parse(JSON.stringify(had)) : null;
        const res = L.eraseMiss(prog, byId[id], D(26)), e = prog.words[id];
        if (!was) { ok(res === null && e === undefined, `${p.id} erase: a miss made an entry for ${id}, a word never met`); return; }
        if (was.o === 0) { ok(res === null && JSON.stringify(e) === JSON.stringify(was), `${p.id} erase: a miss changed the Citizen ${id}`); return; }
        slips++;
        ok(res && res.id === id && res.from === was.o && res.to === was.o - 1 && e.o === was.o - 1 && e.x === D(26), `${p.id} erase: a miss on ${id} (office ${was.o}) gave ${JSON.stringify(res)}, ${JSON.stringify(e)}`);
        ok(e.d === was.d && e.s === was.s && e.n === was.n && e.m === was.m && e.r === was.r, `${p.id} erase: a miss on ${id} changed more than its office`);
        /* its turn tonight: a word not asked today is due again tonight (as a met Citizen too); one asked today waits */
        ok(L.isDue(e, D(26)) === (was.s !== D(26) && (e.o === 0 || was.d !== D(26))), `${p.id} erase: ${id} after its slip is ${L.isDue(e, D(26)) ? "" : "not "}due (${JSON.stringify(e)})`);
        const snap = JSON.stringify(e);
        ok(L.eraseMiss(prog, byId[id], D(26)) === null && JSON.stringify(prog.words[id]) === snap, `${p.id} erase: ${id} slipped twice in one night`);
        const kept = L.load(JSON.parse(JSON.stringify(prog))).words[id];
        ok(kept.x === D(26) && L.eraseMiss({ words: { [id]: kept }, nights: {} }, byId[id], D(26)) === null, `${p.id} erase: a reloaded save lets ${id} slip again tonight`);
        if (s % 5 === 0) {
          const later = { words: { [id]: JSON.parse(snap) }, nights: {} }, res2 = L.eraseMiss(later, byId[id], D(27));
          ok(e.o === 0 ? res2 === null : res2 && res2.to === e.o - 1 && later.words[id].x === D(27), `${p.id} erase: the night after, a miss on ${id} gave ${JSON.stringify(res2)}`);
        }
      });
      ok(L.hill(W, p, prog).reduce((a, b) => a + b, 0) === total0, `${p.id} erase: the slips changed how many words stand on the hill`);
      ok(L.night(prog, D(26)).slipped === slid0 + slips, `${p.id} erase: the night counts ${L.night(prog, D(26)).slipped - slid0} slips, want ${slips}`);
      counts.slips += slips;
    }
    /* the end of the game: one more game, the best stars kept, the missed words for next time; the save itself moves no office */
    const before = JSON.stringify(prog.words), oldBest = 1 + r.int(3);
    prog.erase.best = { [pc]: oldBest };
    L.eraseDone(prog, pc, sc, D(26));
    ok(JSON.stringify(prog.words) === before, `${p.id} erase: saving the game changed a word`);
    ok(prog.erase.best[pc] === Math.max(oldBest, sc.stars) && prog.erase.n === 1 && prog.erase.last === D(26), `${p.id} erase: the save after a game ${JSON.stringify(prog.erase)}`);
    ok(JSON.stringify(prog.erase.miss) === JSON.stringify(sc.miss), `${p.id} erase: the missed words are saved`);
    const next = L.eraseSet(W, p, L.load(JSON.parse(JSON.stringify(prog))), s + 1000, max);
    if (sc.miss.length && sc.miss.length <= next.length - 3 && sc.miss.every((id) => byId[id].ch === pc)) {
      ok(sc.miss.every((id) => next.some((e) => e.id === id)), `${p.id} erase s${s}: the next game leaves out a missed word`);
    }
  }
});
/* the stars, plainly (Case Detective: 3 at 100%, 2 at 75%, 1 at 50%) */
[[22, 22, 3], [21, 22, 2], [19, 22, 2], [17, 22, 2], [16, 22, 1], [11, 22, 1], [10, 22, 0], [0, 22, 0], [3, 4, 2], [2, 4, 1], [1, 4, 0], [1, 2, 1], [0, 0, 0]].forEach(([a, b, want]) => {
  ok(L.eraseStars(a, b) === want, `Erase Away: ${a} of ${b} gives ${L.eraseStars(a, b)} stars, want ${want}`);
  ok(starsFor(a, b) === want, `check.js: ${a} of ${b}`);
});
/* the score of a small game, by hand: 2 rounds, 3 + 4 blanks, 2 misses on one entry */
(function () {
  const rounds = [{ blanks: [] }, { blanks: [{ id: "a" }, { id: "b" }, { id: "c" }] }, { blanks: [{ id: "a" }, { id: "b" }, { id: "c" }, { id: "b" }] }];
  const sc = L.eraseScore(rounds, { 1: [true, false, true], 2: [true, false, true] });
  ok(sc.right === 4 && sc.total === 7 && sc.stars === 1 && JSON.stringify(sc.miss) === '["b"]', `Erase Away: a small game scores ${JSON.stringify(sc)}`);
  const none = L.eraseScore(rounds, { 1: [true, true, true] });
  ok(none.right === 3 && none.total === 7 && JSON.stringify(none.miss) === '["a","b","c"]', "Erase Away: a blank never tried counts as missed");
})();
/* a miss, by hand: a Consul comes down to Praetor and is due tonight; the same night nothing more; the assembly's own
   rules stay (a wrong answer there still slips); an old save has no x and a broken x is dropped */
(function () {
  const w = byId["02-fama"], day = "2026-12-12";
  const prog = L.load({ v: 1, words: { "02-fama": { o: 4, d: "2026-12-01", s: "2026-12-09", n: 6, m: 0, r: 1 }, "02-forma": { o: 0, d: "", s: "2026-12-09", n: 2, m: 2, r: 0 } } });
  ok(prog.words["02-fama"].x === undefined && !L.isDue(prog.words["02-fama"], day), "Erase Away: an old save has no slip night, and a Consul of three days ago is not due");
  const res = L.eraseMiss(prog, w, day);
  ok(res && res.from === 4 && res.to === 3 && L.officeOf(prog, w.id) === 3 && prog.words[w.id].x === day && L.isDue(prog.words[w.id], day) && L.kindFor(w, prog.words[w.id]) === "consul", `Erase Away: a missed Consul is a Praetor, due tonight for the Consul question (${JSON.stringify(res)})`);
  ok(L.eraseMiss(prog, w, day) === null && L.officeOf(prog, w.id) === 3, "Erase Away: a second miss the same night leaves the office");
  ok(L.eraseMiss(prog, byId["02-forma"], day) === null && L.officeOf(prog, "02-forma") === 0 && prog.words["02-forma"].x === undefined, "Erase Away: a Citizen stays a Citizen");
  ok(L.eraseMiss(prog, byId["02-ira"], day) === null && prog.words["02-ira"] === undefined, "Erase Away: a word never met gets no entry");
  ok(L.eraseMiss(prog, w, "") === null && L.eraseMiss(null, w, day) === null && L.eraseMiss(prog, null, day) === null, "Erase Away: a miss with no day, no save or no word does nothing");
  const up = L.apply(prog, w, true, day);
  ok(up.climbed && up.to === 4 && !L.isDue(prog.words[w.id], day), "Erase Away: the word wins its office back in tonight's assembly");
  const prog2 = L.load({ v: 1, words: { "02-fama": { o: 3, d: "2026-12-01", s: "2026-12-09", n: 6, m: 0, r: 0 } } });
  L.eraseMiss(prog2, w, day);
  const down = L.apply(prog2, w, false, day);
  ok(down.slipped && down.from === 2 && down.to === 1, "Erase Away: a wrong answer in the assembly still slips after an Erase Away slip");
  ok(L.eraseMiss(prog2, w, "2026-12-13").to === 0 && L.eraseMiss(prog2, w, "2026-12-14") === null, "Erase Away: the next night it slips again, down to Citizen and no further");
  const bad = L.load({ words: { a: { o: 2, x: 7 }, b: { o: 2, x: "today" }, c: { o: 2, x: "2026-12-12" } } });
  ok(bad.words.a.x === undefined && bad.words.b.x === undefined && bad.words.c.x === "2026-12-12", "a save's slip night is kept only when it is a date");
})();
/* old saves load: prog.erase without best and miss, or broken */
(function () {
  const old = L.load({ v: 1, words: { "02-fama": { o: 2, d: "2026-11-01", s: "2026-11-01", n: 3, m: 1, r: 0 } }, erase: { n: 3, last: "2026-11-20" } });
  ok(old.erase.n === 3 && old.erase.last === "2026-11-20" && JSON.stringify(old.erase.best) === "{}" && Array.isArray(old.erase.miss) && old.erase.miss.length === 0, `an old save's Erase Away loads: ${JSON.stringify(old.erase)}`);
  ok(old.words["02-fama"].o === 2, "an old save keeps its words");
  ok(L.eraseSet(W, { grade: 6, chapter: 2 }, old, 4).length >= 5, "an old save plays Erase Away");
  const none = L.load({ v: 1, words: {} });
  ok(none.erase.n === 0 && none.erase.last === "" && JSON.stringify(none.erase.best) === "{}" && none.erase.miss.length === 0, "a save with no Erase Away loads");
  const bad = L.load({ erase: { n: "x", last: 5, best: { 2: 7, x: 2, 3: "a", 21: -1 }, miss: [1, "02-fama", "02-fama", null, ""] } });
  ok(bad.erase.n === 0 && bad.erase.last === "" && JSON.stringify(bad.erase.best) === '{"2":3,"21":0}' && JSON.stringify(bad.erase.miss) === '["02-fama"]', `a broken Erase Away save is made safe: ${JSON.stringify(bad.erase)}`);
  ok(JSON.stringify(L.load({ erase: "junk" }).erase) === JSON.stringify(L.fresh().erase), "Erase Away: a junk save gives the defaults");
  const round = L.load(JSON.parse(JSON.stringify(L.load({ erase: { n: 2, last: "2026-11-21", best: { 21: 2 }, miss: ["21-navis"] } }))));
  ok(round.erase.n === 2 && round.erase.best["21"] === 2 && round.erase.miss[0] === "21-navis", "Erase Away: a save survives a JSON round trip");
})();
/* missed words come first, plainly: three Consuls missed last time are on the slate while Citizens are left */
(function () {
  const p = { grade: 8, chapter: 21 }, words = L.inPlay(W, p).filter((w) => w.ch === 21 && L.countable(w) && w.pos !== "phrase"), prog = L.fresh();
  words.forEach((w) => { prog.words[w.id] = { o: 0, d: "", s: "", n: 1, m: 0, r: 0 }; });
  const miss = words.filter((w) => w.pos === "noun").slice(0, 2).map((w) => w.id).concat(words.filter((w) => w.pos === "verb").slice(-1).map((w) => w.id));
  miss.forEach((id) => { prog.words[id].o = 4; });
  prog.erase.miss = miss;
  [5, undefined].forEach((max) => [1, 2, 3].forEach((seed) => {
    const set = L.eraseSet(W, p, prog, seed, max);
    ok(miss.every((id) => set.some((e) => e.id === id)), `Erase Away: missed Consuls come first (max ${max}, seed ${seed})`);
    ok(set.some((e) => e.pos === "noun") && set.some((e) => e.pos === "verb") && set.some((e) => e.pos !== "noun" && e.pos !== "verb"), "Erase Away: with misses the kinds are still covered");
    ok(set.length === (max || 7), `Erase Away: with misses ${set.length} entries`);
  }));
})();
/* vulgus, vulgī, n. (sometimes m.): beside it no "m." decoy, even on a slate with no masculine noun (with casa
   and vīcīna, f., too, no gender is left, so the decoys are of the round's other kinds) */
(function () {
  const p = { grade: 8, chapter: 21 };
  [[["21-casa", "21-vicina", "21-vulgus", "21-asper", "21-iterum", "21-rapio", "21-tango"], ""], [["21-vulgus", "21-asper", "21-iterum", "21-rapio", "21-tango"], "f."]].forEach(([ids, want]) => {
    const set = ids.map((id) => L.eraseEntry(byId[id]));
    const genders = new Set();
    for (let seed = 1; seed <= 300; seed++) {
      L.eraseRounds(set, seed, W, p).slice(1).forEach((rd) => {
        const decoys = rd.chips.filter((c) => c.decoy);
        ok(decoys.length === (rd.blanks.length >= 6 ? 2 : 1), `Erase Away: the vulgus slate has ${decoys.length} decoys (seed ${seed})`);
        decoys.filter((c) => c.k === "gender").forEach((c) => genders.add(c.text));
      });
    }
    ok([...genders].join() === want, `Erase Away: beside vulgus the gender decoys are "${[...genders]}", want "${want}"`);
    const pl = L.decoyPieces(W, p, set);
    ok(!pl.play.concat(pl.more).some((pt) => pt.k === "gender" && /m\./.test(pt.text)), "Erase Away: an m. decoy in the pool beside vulgus");
  });
})();
/* a case decoy never names a case that a case piece on the slate names: with a made-up "prae + abl." word in
   chapter 20, careō's "+ abl. of separation" never gets "+ abl." beside it, while another slate does */
(function () {
  const W2 = JSON.parse(JSON.stringify(W));
  W2.words.push({ id: "20-zz-prae", ch: 20, lat: "prae + abl.", hw: "prae", pos: "preposition", as: "preposition", mean: "in front of, before", takes: "abl", ask: "in front of" });
  const p = { grade: 8, chapter: 20 };
  const withCareo = ["20-careo", "21-casa", "21-asper", "21-tango", "21-iterum"].map((id) => L.eraseEntry(byId[id]));
  const without = ["19-contra", "21-casa", "21-asper", "21-tango", "21-iterum"].filter((id) => byId[id]).map((id) => L.eraseEntry(byId[id]));
  const pieces = (set) => { const pl = L.decoyPieces(W2, p, set); return pl.play.concat(pl.more).filter((pt) => pt.k === "case").map((pt) => pt.text); };
  ok(!pieces(withCareo).includes("+ abl."), `Erase Away: a "+ abl." decoy beside careō (${pieces(withCareo)})`);
  ok(pieces(without).includes("+ abl."), `Erase Away: the made-up "+ abl." is no decoy elsewhere either (${pieces(without)})`);
})();
/* weakest first, plainly: Consuls stay out while Citizens are left */
(function () {
  const p = { grade: 6, chapter: 2 }, words = L.inPlay(W, p).filter((w) => w.ch === 2), prog = L.fresh();
  words.forEach((w, i) => { prog.words[w.id] = { o: i % 3 === 0 ? 4 : 0, d: "", s: "", n: 1, m: 0, r: 0 }; });
  const set = L.eraseSet(W, p, prog, 3);
  ok(set.every((e) => prog.words[e.id].o === 0), "Erase Away: the weakest words first");
})();

/* --------------------------------------------------------- the trick-verb ring */
players.forEach((p) => {
  const tv = L.trickVerbs(W, p);
  tv.forEach((w) => ok(w.trick && w.pos === "verb", `${p.id} ring: ${w.id} is not a trick verb`));
  for (let s = 1; s <= 4; s++) {
    const set = L.ringSet(W, p, s);
    counts.ring++;
    ok(set.length === Math.min(6, tv.length), `${p.id} ring: ${set.length} verbs`);
    set.forEach((it) => { const w = byId[it.id]; checkRows(it.rows, w, "ring", expectRows(w)); });
  }
});

/* ------------------------------------------------------------------ summary */
console.log("Climb to Consul checks");
console.log(`  players: ${players.map((p) => p.grade + "/" + p.chapter).join(", ")}; seeds: ${SEEDS}`);
console.log(`  questions: ${counts.quaestor} Quaestor, ${counts.aedile} Aedile, ${counts.praetor} Praetor (${counts.rows} tile rows, ${counts.three} with 3 tiles), ${counts.consul} Consul, ${counts.praetorT} typed Praetor`);
console.log(`  rounds: ${counts.rounds}; Erase Away sets: ${counts.erase} (${counts.slips} slips, ${counts.decoys} decoys, ${counts.decoyMore} from outside play, ${counts.lookAlike} of ${counts.latinDecoys} Latin-form decoys start like a first word); trick-verb rings: ${counts.ring}`);
if (notes.length) { console.log("  notes for the data owner (chapters not ready yet):"); notes.forEach((n) => console.log("    " + n)); }
console.log(`  ${checks} checks, ${fails} failed`);
if (fails) {
  failures.forEach((f) => console.log("  FAIL " + f));
  if (fails > failures.length) { console.log(`  ... and ${fails - failures.length} more`); }
  process.exit(1);
}
console.log("  all passed");
