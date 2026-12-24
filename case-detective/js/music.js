/*!
 * Music: background music for the games. Real recordings of real musicians, each one free to use (who played it
 * and under which license: music/credits.html and NOTICE.md), played one after another. No dependencies, nothing
 * loaded from another site.
 *
 *   Music.setEnabled(bool)   music on or off. It starts at the first tap or key press after it is switched on.
 *   Music.isEnabled()
 *   Music.setVolume(0..1)    Music.getVolume()
 *   Music.next()  Music.prev()   the next recording, or the one before, in the list of the mode in force
 *   Music.start(n)           begin with recording number n (before the music starts) or jump to it
 *   Music.now()              { n, title, marking, note, playing, failed, mode } of the recording in hand, or null
 *                            (note: a few sentences about the piece, from music/list.js, "" if it has none; failed:
 *                            not one recording could be fetched; it tries again when asked)
 *   Music.count()            how many recordings the list names
 *   Music.credit()           one line that says who played the music (from music/list.js)
 *   Music.onchange = fn      called with Music.now() whenever the recording or the state changes
 *   Music.setMode(m)         "calm" (the background: gentle pieces, one after another) or "show" (a lively violin
 *                            piece, while the Inspector plays his violin). A switch fades the music in hand out within
 *                            a third of a second and the other list begins. Back in "calm", the calm piece that was
 *                            cut off goes on from where it stopped. With the music switched off the mode is only
 *                            recorded, and nothing sounds.
 *   Music.mode()             "calm" or "show"
 *   Music.onnote = fn        while a show piece plays: called at the notes of the recording (music/list.js gives
 *                            their times), never more than five times a second, with { n, pitch, dur } (pitch is 0:
 *                            the recordings carry no pitches). For the Inspector's bow. What it throws is its own
 *                            business: the music goes on.
 *
 * music/list.js names the recordings (a page can load it with a script tag of its own, after this file; if it has
 * not, the module fetches it). Each recording is one MP3 file in music/rec/, fetched only when it is about to be
 * played, by one <audio> element (so a phone that allows sound after a tap allows it for every later piece too).
 * On a web page its sound goes through the Web Audio API, for smooth fades on every device; opened from a folder on
 * disk, the element's own volume is used instead.
 *
 * An entry of the list is { n, title, marking, file, mode, level, note, onsets }: file is the name in music/rec/;
 * mode "calm" (the background) or "show" (the Inspector's violin); level 0..1 (all recordings are already set to
 * the same loudness, so mostly 1); onsets: for a show piece, the times of its notes, as tenths of a second from
 * one note to the next, written as one letter each ("a" = 0.1 s ... "z" = 2.6 s).
 *
 * The audio context is only ever created inside a user gesture, the music pauses while the page is hidden,
 * and every failure is swallowed: this module never throws and never logs. A recording that cannot be fetched is
 * skipped, and asked for again a minute later, or as soon as the player asks for music again or the connection is
 * back.
 */
(function (root) {
  "use strict";

  var doc = root.document;
  /* the folder of this file (js/), and the music folder next to it */
  var JS = (function () {
    try { return doc.currentScript && doc.currentScript.src ? doc.currentScript.src.replace(/[^\/]*$/, "") : "js/"; }
    catch (e) { return "js/"; }
  })();
  var BASE = JS + "../music/";
  var REC = BASE + "rec/";

  var LEVEL = 0.5;         /* the music sits well under the sound effects */
  var CALM = 0.8;          /* the calm list a little lower than the Inspector's violin */
  var SWITCH = 0.35;       /* a switch of mode, next or prev: the recording in hand fades out within this time */
  var FADE_IN = 0.6;       /* a recording that starts or goes on fades in over this time */
  var GAP = 2.5;           /* seconds of quiet between two calm pieces */
  var TELL = 0.21;         /* onnote: at least this long between two calls (seconds) */
  var AHEAD = 25;          /* this many seconds before a calm piece ends, the next one is fetched */

  var LIST = [], CREDIT = "", listed = false, listTries = 0, listLoading = false;
  var ctx = null, out = null, srcNode = null, graph = false, el = null, noAudio = false;
  var unlocked = false, enabled = false, volume = 0.5, hidden = false;
  var mode = "calm";
  var cur = -1;            /* index in LIST of the recording in hand */
  var place = { calm: -1, show: -1 };   /* the entry each list has in hand, or played last */
  var resume = { i: -1, at: 0 };        /* a calm piece cut off by a show piece: where it goes on */
  var seekTo = 0;          /* where the recording that is loading should begin */
  var sounding = false;    /* the element plays and is heard (or is about to be) */
  var playing = false;     /* the element reports that it plays */
  var gaveUp = false;
  var busy = 0;            /* a timer that will change the recording (a fade out, the gap between two pieces) */
  var fadeTimer = 0, vol = 0;           /* the element's own volume, where it is used (no Web Audio) */
  var noteTimer = 0, onsets = null, oi = 0, toldAt = -1;
  var nextEl = null;       /* the next calm recording, fetched ahead */
  var wantN = 0;

  function laneOf(m) { return m && m.mode === "show" ? "show" : "calm"; }
  function laneHas(ln) { for (var i = 0; i < LIST.length; i++) { if (laneOf(LIST[i]) === ln) { return true; } } return false; }
  /* the list in force: a list without show pieces plays on calmly while the Inspector plays */
  function lane() { return mode === "show" && laneHas("show") ? "show" : "calm"; }
  function urlOf(m) { return REC + m.file + (m.tries ? "?again=" + m.tries : ""); }
  function playable(m) { return !(m.miss && Date.now() - m.miss < 60000); }
  /* the next entry of a list from index i (dir 1 or -1), round the end; a recording that could not be fetched a
     moment ago is passed over; -1 when the list has nothing that can be played */
  function stepIn(ln, i, dir) {
    var n = LIST.length, k, j;
    if (!n) { return -1; }
    for (k = 1; k <= n; k++) {
      j = ((i + dir * k) % n + n) % n;
      if (laneOf(LIST[j]) === ln && playable(LIST[j])) { return j; }
    }
    return -1;
  }
  function indexOfN(ln, num) { for (var i = 0; i < LIST.length; i++) { if (LIST[i].n === num && laneOf(LIST[i]) === ln) { return i; } } return -1; }
  function first(ln) {
    if (ln === "calm" && wantN) { var w = indexOfN("calm", wantN); if (w >= 0 && playable(LIST[w])) { return w; } }
    return stepIn(ln, place[ln] >= 0 ? place[ln] : -1, 1);
  }

  function info() {
    var m = cur >= 0 ? LIST[cur] : null;
    return m ? { n: m.n, title: m.title || "", marking: m.marking || "", note: typeof m.note === "string" ? m.note : "", playing: playing && sounding, failed: gaveUp, mode: laneOf(m) } : null;
  }
  function changed() { try { if (typeof Music.onchange === "function") { Music.onchange(info()); } } catch (e) { /* the page's business */ } }
  function count() { var seen = {}, c = 0; for (var i = 0; i < LIST.length; i++) { if (!seen[LIST[i].n]) { seen[LIST[i].n] = 1; c++; } } return c; }
  function haveList() { return listed && LIST.length > 0; }

  /* music/list.js with a script tag, when the page has not loaded it (at most three tries) */
  function getList(done) {
    if (listed) { done(haveList()); return; }
    if (listLoading || listTries >= 3) { return; }
    listTries++; listLoading = true;
    try {
      var s = doc.createElement("script"), t;
      s.src = BASE + "list.js" + (listTries > 1 ? "?again=" + listTries : "");
      s.async = true;
      var end = function () { if (!listLoading) { return; } listLoading = false; clearTimeout(t); done(haveList()); };
      s.onload = end; s.onerror = end;
      t = root.setTimeout(end, 15000);
      (doc.head || doc.documentElement).appendChild(s);
    } catch (e) { listLoading = false; }
  }

  /* ------------------------------------------------------------------ the sound
     One <audio> element for every recording. On a web page it feeds a gain of the Web Audio API (fades that sound
     the same everywhere, and a volume that a phone obeys); from a folder on disk, a browser would hand Web Audio
     silence for a file it counts as another site's, so there the element's own volume does the fades. */
  function ensure() {
    if (noAudio) { return false; }
    if (el) { return true; }
    try {
      el = new root.Audio();
      el.preload = "auto";
      var AC = root.AudioContext || root.webkitAudioContext;
      var web = /^https?:$/.test(root.location.protocol);
      if (AC && web) {
        try {
          ctx = new AC();
          out = ctx.createGain();
          out.gain.value = 0;
          srcNode = ctx.createMediaElementSource(el);
          srcNode.connect(out);
          out.connect(ctx.destination);
          graph = true;
        } catch (e2) { graph = false; ctx = null; out = null; srcNode = null; }
      }
      if (!graph) { el.volume = 0; }
      el.addEventListener("playing", function () { if (!playing) { playing = true; changed(); } });
      el.addEventListener("pause", function () { if (playing) { playing = false; changed(); } });
      el.addEventListener("waiting", function () { if (playing) { playing = false; changed(); } });
      el.addEventListener("ended", ended);
      el.addEventListener("error", failed);
      el.addEventListener("timeupdate", fetchAhead);
      el.addEventListener("loadedmetadata", function () {
        if (seekTo > 0) { try { el.currentTime = Math.min(seekTo, Math.max(0, (el.duration || seekTo) - 1)); } catch (e) { /* ignore */ } seekTo = 0; }
      });
      return true;
    } catch (e) { noAudio = true; el = null; return false; }
  }
  /* the level the music should have now */
  function target() {
    var m = cur >= 0 ? LIST[cur] : null;
    var lv = m && typeof m.level === "number" ? m.level : 1;
    return Math.max(0, Math.min(1, LEVEL * volume * lv * (laneOf(m) === "calm" ? CALM : 1)));
  }
  function fadeTo(v, secs) {
    if (!el) { return; }
    if (graph && out && ctx) {
      try {
        var t = ctx.currentTime, g = out.gain;
        if (typeof g.cancelAndHoldAtTime === "function") { g.cancelAndHoldAtTime(t); } else { g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); }
        if (secs > 0) { g.linearRampToValueAtTime(v, t + secs); } else { g.setValueAtTime(v, t); }
      } catch (e) { /* ignore */ }
      return;
    }
    clearInterval(fadeTimer);
    var from = vol, steps = Math.max(1, Math.round(secs * 30)), k = 0;
    if (secs <= 0) { vol = v; try { el.volume = v; } catch (e) { /* ignore */ } return; }
    fadeTimer = root.setInterval(function () {
      k++;
      vol = from + (v - from) * Math.min(1, k / steps);
      try { el.volume = Math.max(0, Math.min(1, vol)); } catch (e) { /* ignore */ }
      if (k >= steps) { clearInterval(fadeTimer); fadeTimer = 0; }
    }, 1000 / 30);
  }

  function wanted() { return enabled && unlocked && !hidden && !noAudio && haveList() && !gaveUp; }

  /* the element plays; a refusal (no tap yet that a browser counts) waits for the next tap */
  function play() {
    try {
      if (ctx && ctx.state !== "running") { var r = ctx.resume(); if (r && typeof r.catch === "function") { r.catch(function () { /* ignore */ }); } }
      var p = el.play();
      if (p && typeof p.catch === "function") {
        p.catch(function (err) {
          if (err && err.name === "NotAllowedError") { unlocked = false; sounding = false; changed(); }
        });
      }
    } catch (e) { /* ignore */ }
  }
  function stopNotes() { clearInterval(noteTimer); noteTimer = 0; }
  /* load entry i and play it from `at` seconds, fading in */
  function take(i, at) {
    clearTimeout(busy); busy = 0;
    stopNotes();
    if (i < 0 || !LIST[i]) { return; }
    var m = LIST[i];
    cur = i; place[laneOf(m)] = i;
    if (!ensure()) { return; }
    sounding = true;
    fadeTo(0, 0);
    seekTo = at > 0 ? at : 0;
    try {
      var url = urlOf(m);
      if (el.getAttribute("src") !== url) { el.src = url; } else if (seekTo > 0) { el.currentTime = seekTo; seekTo = 0; } else { el.currentTime = 0; }
    } catch (e) { /* ignore */ }
    play();
    fadeTo(target(), FADE_IN);
    if (laneOf(m) === "show") { notesFor(m); }
    changed();
  }
  /* fade out what plays, then do `then` (or just pause) */
  function hush(secs, then) {
    clearTimeout(busy);
    stopNotes();
    if (!el || !sounding) { busy = 0; if (then) { then(); } return; }
    fadeTo(0, secs);
    busy = root.setTimeout(function () {
      busy = 0;
      try { el.pause(); } catch (e) { /* ignore */ }
      sounding = false;
      if (then) { then(); } else { changed(); }
    }, secs * 1000 + 40);
  }

  /* a calm piece has ended: a short quiet, then the next one. A show piece: the next show piece at once */
  function ended() {
    sounding = false;
    stopNotes();
    var m = cur >= 0 ? LIST[cur] : null;
    if (!m) { return; }
    var ln = laneOf(m);
    if (resume.i === cur) { resume.i = -1; }
    var j = stepIn(ln, cur, 1);
    if (j < 0) { changed(); return; }
    if (ln === "calm") {
      cur = j; place.calm = j; changed();
      clearTimeout(busy);
      /* (the lane changed while the last second of the piece faded: what is wanted now is started) */
      busy = root.setTimeout(function () { busy = 0; if (wanted() && lane() === "calm" && cur === j) { take(j, 0); } else { sync(); } }, GAP * 1000);
    } else if (wanted() && lane() === "show") { take(j, 0); }
  }
  /* a recording that cannot be fetched: set aside for a minute, the next one is tried; when not one of the list
     can be fetched, the music gives up until the player asks again */
  function failed() {
    var m = cur >= 0 ? LIST[cur] : null;
    if (!m || !el || !el.getAttribute("src")) { return; }
    m.miss = Date.now(); m.tries = (m.tries || 0) + 1;
    sounding = false;
    stopNotes();
    var j = stepIn(laneOf(m), cur, 1);
    if (j < 0) { gaveUp = true; changed(); return; }
    changed();
    clearTimeout(busy);
    busy = root.setTimeout(function () { busy = 0; if (wanted() && laneOf(LIST[j]) === lane()) { take(j, 0); } }, 1000);
  }
  function again() {
    for (var i = 0; i < LIST.length; i++) { LIST[i].miss = 0; }
    gaveUp = false; listTries = Math.min(listTries, 2);
  }
  /* the next calm recording is fetched before the one in hand ends, so the next one starts at once */
  function fetchAhead() {
    try {
      var m = cur >= 0 ? LIST[cur] : null;
      if (!m || laneOf(m) !== "calm" || !el.duration || el.duration - el.currentTime > AHEAD) { return; }
      var j = stepIn("calm", cur, 1);
      if (j < 0 || j === cur) { return; }
      var url = REC + LIST[j].file;
      if (nextEl && nextEl.getAttribute("src") === url) { return; }
      nextEl = nextEl || new root.Audio();
      nextEl.preload = "auto";
      nextEl.muted = true;
      nextEl.src = url;
      nextEl.load();
    } catch (e) { /* ignore */ }
  }

  /* onnote: the times of the notes of a show piece, told as the recording reaches them */
  function decodeOnsets(s) {
    var a = [], t = 0;
    if (typeof s !== "string") { return a; }
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i) - 96;
      if (c >= 1 && c <= 26) { t += c / 10; a.push(t); }
    }
    return a;
  }
  function notesFor(m) {
    stopNotes();
    onsets = m.onsetsAt || (m.onsetsAt = decodeOnsets(m.onsets));
    if (!onsets.length) { return; }
    oi = 0; toldAt = -1;
    noteTimer = root.setInterval(function () {
      try {
        if (!el || el.paused || !sounding) { return; }
        var t = el.currentTime;
        while (oi < onsets.length && onsets[oi] < t - 0.5) { oi++; }   /* (after a seek, or a page that was slow) */
        if (oi < onsets.length && onsets[oi] <= t) {
          var gap = oi + 1 < onsets.length ? onsets[oi + 1] - onsets[oi] : 0.4;
          oi++;
          if (toldAt >= 0 && t - toldAt < TELL) { return; }
          toldAt = t;
          if (typeof Music.onnote === "function") {
            try { Music.onnote({ n: m.n, pitch: 0, dur: Math.max(0.15, Math.min(1.2, gap)) }); } catch (e) { /* its own business */ }
          }
        }
        if (t < toldAt) { toldAt = -1; oi = 0; }
      } catch (e) { /* ignore */ }
    }, 50);
  }

  /* The music is switched off: the audio graph sleeps, so that a silent page does not go on working and does not
     keep the device's audio open. play() wakes it, and so does a tap once the music is on again (unlock). */
  function rest() {
    try { if (!enabled && ctx && ctx.state === "running") { var p = ctx.suspend(); if (p && typeof p.catch === "function") { p.catch(function () { /* ignore */ }); } } } catch (e) { /* ignore */ }
  }
  /* what should sound now, and make it so */
  function sync() {
    try {
      if (!listed) { if (enabled) { getList(function (ok) { if (ok) { sync(); changed(); } }); } return; }
      if (!wanted()) {
        /* (music that is wanted again before this fade is over starts when the fade is: sync is asked again) */
        if (sounding || busy) { hush(0.25, function () { changed(); sync(); }); } else { rest(); }
        return;
      }
      if (busy) { return; }                                         /* a fade or a gap is on its way */
      var ln = lane();
      if (cur < 0 || laneOf(LIST[cur]) !== ln) {
        if (ln === "calm" && resume.i >= 0) { var r = resume.i, at = resume.at; resume.i = -1; take(r, at); return; }
        take(first(ln), 0); return;
      }
      if (!ensure()) { return; }
      if (!sounding || el.paused) {
        sounding = true;
        /* (the recording in hand is not the one in the element: it was chosen while all was quiet) */
        if (el.getAttribute("src") !== urlOf(LIST[cur]) || el.ended) { take(cur, 0); return; }
        play();
        fadeTo(target(), FADE_IN);
        if (laneOf(LIST[cur]) === "show") { notesFor(LIST[cur]); }
        changed();
      }
    } catch (e) { /* never throw */ }
  }

  function setMode(md) {
    if (md !== "calm" && md !== "show") { return; }
    if (md === mode) { return; }
    var was = lane();
    mode = md;
    if (lane() === was) { changed(); return; }                     /* (no show pieces: the calm music plays on) */
    if (!wanted()) { changed(); return; }
    if (!sounding) {
      /* (All is quiet: the pause between two calm pieces, or the second after a recording failed. The timer of
         that quiet starts nothing in the other lane, so it is dropped and the piece is chosen now; the calm
         piece that was to come is kept for when the show is over.) */
      if (md === "show" && cur >= 0 && laneOf(LIST[cur]) === "calm") { resume.i = cur; resume.at = 0; }
      clearTimeout(busy); busy = 0;
      changed(); sync(); return;
    }
    var m = cur >= 0 ? LIST[cur] : null;
    if (m && laneOf(m) === "calm" && md === "show" && el) {
      try { resume.i = cur; resume.at = Math.max(0, el.currentTime - 1); } catch (e) { resume.i = -1; }
    }
    hush(SWITCH, function () {
      if (!wanted()) { changed(); return; }
      if (lane() === "show") { take(stepIn("show", place.show, 1), 0); }
      else if (resume.i >= 0) { var r = resume.i, at = resume.at; resume.i = -1; take(r, at); }
      else { take(first("calm"), 0); }
    });
  }
  function advance(dir) {
    var ln = lane();
    if (!haveList()) { return; }
    var from = cur >= 0 && laneOf(LIST[cur]) === ln ? cur : place[ln];
    var j = stepIn(ln, from, dir);
    if (j < 0) { return; }
    if (ln === "calm") { resume.i = -1; }
    if (!wanted()) { cur = j; place[ln] = j; changed(); return; }
    hush(sounding ? SWITCH : 0, function () { take(j, 0); });
  }

  function unlock() {
    if (!enabled || noAudio) { return; }
    var was = unlocked;
    unlocked = true;
    /* (made, or woken, inside the tap: a phone keeps Web Audio asleep after a hidden page or a call until a tap) */
    if (ensure() && ctx && ctx.state !== "running") {
      try { var r = ctx.resume(); if (r && typeof r.catch === "function") { r.catch(function () { /* ignore */ }); } } catch (e) { /* ignore */ }
    }
    if (!listed) { getList(function (ok) { if (ok) { sync(); changed(); } }); return; }
    if (gaveUp && !was) { again(); }
    if (!sounding || (el && el.paused && !busy)) { sync(); }
  }
  try {
    ["pointerup", "touchend", "mouseup", "keydown", "click"].forEach(function (type) { root.addEventListener(type, unlock, true); });
    doc.addEventListener("visibilitychange", function () {
      hidden = doc.visibilityState === "hidden";
      if (hidden) {
        if (sounding || busy) {
          hush(0.25, function () {
            changed();
            try { if (hidden && ctx && ctx.state === "running") { var p = ctx.suspend(); if (p && typeof p.catch === "function") { p.catch(function () { /* ignore */ }); } } } catch (e) { /* ignore */ }
            /* (the page was shown again before the fade was over) */
            if (!hidden) { sync(); }
          });
        }
      } else { sync(); }
    });
    root.addEventListener("online", function () { var was = gaveUp; again(); if (was) { changed(); } sync(); });
  } catch (e) { /* no events, no music */ }

  var Music = {
    /* called by music/list.js: the recordings, and one line that says who played them */
    list: function (a, credit) {
      try {
        LIST = (a || []).filter(function (m) { return m && m.n && typeof m.file === "string" && /\.(mp3|m4a|ogg|opus|wav)$/i.test(m.file); });
        CREDIT = typeof credit === "string" ? credit : "";
        listed = true;
      } catch (e) { /* ignore */ }
    },
    define: function () { /* (the note files of the old music: nothing to do) */ },

    setEnabled: function (on) {
      enabled = !!on;
      if (enabled) { again(); }
      sync();
      changed();
    },
    isEnabled: function () { return enabled; },
    setVolume: function (v) { volume = Math.max(0, Math.min(1, +v || 0)); if (sounding) { fadeTo(target(), 0.15); } },
    getVolume: function () { return volume; },
    start: function (n) {
      try {
        wantN = +n || 0;
        var i = indexOfN("calm", wantN);
        if (i < 0 || i === cur) { return; }
        if (lane() !== "calm") { place.calm = i; resume.i = -1; return; }
        if (!wanted() || !sounding) { if (!sounding) { cur = i; place.calm = i; } changed(); return; }
        resume.i = -1;
        hush(SWITCH, function () { take(i, 0); });
      } catch (e) { /* ignore */ }
    },
    next: function () { try { again(); advance(1); } catch (e) { /* ignore */ } },
    prev: function () { try { again(); advance(-1); } catch (e) { /* ignore */ } },
    now: info,
    count: count,
    credit: function () { return CREDIT; },
    onchange: null,
    setMode: function (m) { try { setMode(m); } catch (e) { /* ignore */ } },
    mode: function () { return mode; },
    onnote: null,
    /* for the checks */
    _base: BASE,
    _peek: function () {
      return { cur: cur, n: cur >= 0 && LIST[cur] ? LIST[cur].n : 0, mode: mode, enabled: enabled, unlocked: unlocked, hidden: hidden,
        sounding: sounding, playing: playing, busy: !!busy, gaveUp: gaveUp, noAudio: noAudio, graph: graph,
        ctx: ctx ? ctx.state : "none", gain: graph && out ? out.gain.value : vol, src: el ? el.getAttribute("src") : "",
        time: el ? el.currentTime : 0, paused: el ? el.paused : true, list: LIST.length, place: { calm: place.calm, show: place.show },
        resume: { i: resume.i, at: resume.at }, onsets: onsets ? onsets.length : 0, told: oi };
    }
  };
  root.Music = Music;
})(window);
