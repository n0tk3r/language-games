/*! Case Detective: the sounds of the arrest (window.CaseSfx). Loaded with js/finale.js. */
/*
 * Synthesized with the Web Audio API in the pattern of js/sfx.js: no files, no dependencies, never sudden or loud.
 * The recipes use the same tone() and noise() as js/sfx.js, with the two small additions marked below. They are
 * only heard in the arrest, so they come with js/finale.js and not with every page.
 *
 *   CaseSfx.play(name)   "knock" (three soft wooden knocks), "whistle" (two short soft trills), "steps" (two
 *                        constables walking), "hooves" (hooves and wheels, about two seconds), "door" (the van's
 *                        door), "open" (the rogue's own door), "stamp" (a soft stamp), "tick" (a piece of evidence)
 *   CaseSfx.on()         true while the game's sound switch is on (and the page can make sound at all)
 *   CaseSfx.music(mode, onnote)   Music.setMode("show" | "calm") behind a typeof guard, and Music.onnote for the
 *                        Inspector's bow while he plays (null again in "calm"); false where there is no Music
 *
 * The switch is the player's: Sfx.isMuted() where js/sfx.js is loaded (the game keeps it in step with the
 * player's sound switch), else the switch of js/players.js (LatinPlayers.settings(), or as it is stored under
 * latinGames.v1, read only). The audio context is only ever created inside a user gesture, and every failure
 * is swallowed: this module never throws and never logs.
 */
(function (root) {
  "use strict";

  var ctx = null, master = null, noiseBuf = null, broken = false, unlocked = false, asked = [];

  /* (since 2.2 the sound switch is the device's, kept by js/players.js; the game's save no longer has one) */
  function muted() {
    try { if (root.Sfx && typeof root.Sfx.isMuted === "function") { return !!root.Sfx.isMuted(); } } catch (e) { /* the players' switch, then */ }
    try { var P = root.LatinPlayers; if (P && typeof P.settings === "function") { return P.settings().sound === false; } } catch (e1) { /* as stored, then */ }
    try {
      var o = JSON.parse(root.localStorage.getItem("latinGames.v1"));
      return !!(o && typeof o === "object" && o.sound === false);
    } catch (e2) { return false; }
  }

  /* create or resume the context. Only ever reached from inside a user gesture. */
  function ensure() {
    if (muted() || broken) { return; }
    try {
      if (!ctx) {
        var AC = root.AudioContext || root.webkitAudioContext;
        if (!AC) { broken = true; return; }
        ctx = new AC();
        master = ctx.createGain();
        master.gain.value = 0.55;
        master.connect(ctx.destination);
      }
      if (ctx.state !== "running" && typeof ctx.resume === "function") {
        var p = ctx.resume();
        if (p && typeof p.catch === "function") { p.catch(function () { /* stays silent */ }); }
      }
    } catch (e) { broken = true; ctx = null; }
  }
  /* A page that is hidden makes no sound, nor does one whose sound effects are switched off: the context sleeps
     then (one that runs with nothing to play still costs processor time and keeps the device's audio open). A
     tap with the sound on wakes it, as it made it. */
  function rest() {
    try { if (ctx && ctx.state === "running" && typeof ctx.suspend === "function") { var p = ctx.suspend(); if (p && typeof p.catch === "function") { p.catch(function () { /* stays as it is */ }); } } } catch (e) { /* ignore */ }
  }
  function unlock() { unlocked = true; if (muted()) { rest(); } else { ensure(); } }
  try {
    ["pointerup", "touchend", "mouseup", "keydown", "click"].forEach(function (type) { root.addEventListener(type, unlock, true); });
    root.document.addEventListener("visibilitychange", function () {
      try { if (root.document.hidden) { rest(); } else if (unlocked && ctx) { ensure(); } } catch (e) { /* ignore */ }
    });
  } catch (e) { /* no events, no sound */ }
  function ready() { return !muted() && !broken && unlocked && ctx && master && ctx.state === "running"; }

  /* the tools of js/sfx.js, for any context: tone() as there; noise() as there with two additions, an attack (so
     that a burst never starts at full strength) and the filter's type; rumble(), a long soft noise that fades in
     and out; trill(), a whistle's warble */
  function kit(c, out) {
    var k = { c: c, out: out, t0: c.currentTime };
    function buf() {
      if (!noiseBuf || noiseBuf.sampleRate !== c.sampleRate) {
        var len = Math.floor(c.sampleRate * 0.5), d, i;
        noiseBuf = c.createBuffer(1, len, c.sampleRate);
        d = noiseBuf.getChannelData(0);
        for (i = 0; i < len; i++) { d[i] = Math.random() * 2 - 1; }
      }
      return noiseBuf;
    }
    k.tone = function (type, f0, f1, at, dur, vol, attack) {
      var t = k.t0 + at, o = c.createOscillator(), g = c.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f0, t);
      if (f1 && f1 !== f0) { o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur); }
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + (attack || 0.008));
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(out);
      o.start(t); o.stop(t + dur + 0.03);
    };
    k.noise = function (at, dur, vol, freq, q, attack, type) {
      var t = k.t0 + at, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
      s.buffer = buf();
      f.type = type || "lowpass"; f.frequency.setValueAtTime(freq, t); f.Q.value = q || 0.7;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + (attack || 0.004));
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      s.connect(f); f.connect(g); g.connect(out);
      s.start(t); s.stop(t + dur + 0.03);
    };
    k.rumble = function (at, dur, vol, freq) {
      var t = k.t0 + at, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
      s.buffer = buf(); s.loop = true;
      f.type = "lowpass"; f.frequency.setValueAtTime(freq, t); f.Q.value = 0.5;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.45);
      g.gain.setValueAtTime(vol, t + dur - 0.6);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      s.connect(f); f.connect(g); g.connect(out);
      s.start(t); s.stop(t + dur + 0.03);
    };
    k.trill = function (at, dur, freq, vol) {
      var t = k.t0 + at, o = c.createOscillator(), w = c.createOscillator(), dep = c.createGain(), am = c.createGain(), amd = c.createGain(), g = c.createGain();
      o.type = "sine"; o.frequency.setValueAtTime(freq, t);
      w.type = "sine"; w.frequency.setValueAtTime(24, t);
      dep.gain.setValueAtTime(freq * 0.04, t);
      amd.gain.setValueAtTime(0.25, t);
      am.gain.setValueAtTime(0.75, t);
      w.connect(dep); dep.connect(o.frequency);
      w.connect(amd); amd.connect(am.gain);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.04);
      g.gain.setValueAtTime(vol, t + dur - 0.08);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(am); am.connect(g); g.connect(out);
      o.start(t); w.start(t); o.stop(t + dur + 0.03); w.stop(t + dur + 0.03);
    };
    return k;
  }

  /* how long each lasts, in seconds (for the checks, which render it offline) */
  var LONG = { knock: 0.8, whistle: 0.95, steps: 2.7, hooves: 2.6, door: 0.5, open: 0.55, stamp: 0.35, tick: 0.12 };
  var SOUNDS = {
    /* three soft knocks on a wooden door: a dull thump with a little knock of wood in it */
    knock: function (k) {
      [0, 0.27, 0.54].forEach(function (at) {
        k.noise(at, 0.08, 0.16, 900, 1.1, 0.009, "bandpass");
        k.tone("sine", 190, 118, at, 0.12, 0.22, 0.009);
        k.tone("triangle", 410, 300, at, 0.06, 0.04, 0.009);
      });
    },
    /* the police whistle, kept soft and low: two short trills */
    whistle: function (k) { k.trill(0, 0.32, 1680, 0.07); k.trill(0.44, 0.42, 1680, 0.07); },
    /* two constables walking on stone, each at his own pace */
    steps: function (k) {
      var at;
      for (at = 0; at < 2.5; at += 0.34) { k.noise(at, 0.06, 0.06, 520, 0.8, 0.016); k.tone("sine", 112, 80, at, 0.07, 0.05, 0.016); }
      for (at = 0.17; at < 1.7; at += 0.37) { k.noise(at, 0.06, 0.05, 460, 0.8, 0.016); k.tone("sine", 104, 76, at, 0.07, 0.045, 0.016); }
    },
    /* the van: a pair of horses at a walk on cobbles, and the wheels' low rumble under them */
    hooves: function (k) {
      var at, n = 0;
      k.rumble(0, 2.5, 0.05, 170);
      for (at = 0.05; at < 2.3; at += 0.19, n++) {
        k.noise(at, 0.055, 0.11, n % 2 ? 1500 : 1900, 2.2, 0.015, "bandpass");
        k.tone("triangle", n % 2 ? 520 : 610, n % 2 ? 330 : 380, at, 0.06, 0.05, 0.015);
      }
    },
    /* the van's back door: a short creak of the hinge, then a soft wooden close */
    door: function (k) {
      k.tone("triangle", 240, 195, 0, 0.2, 0.035, 0.03);
      k.noise(0.2, 0.1, 0.18, 320, 0.8, 0.009);
      k.tone("sine", 96, 55, 0.2, 0.16, 0.22, 0.009);
    },
    /* the rogue's door swings open: the latch, a slow soft creak */
    open: function (k) {
      k.noise(0, 0.045, 0.05, 2600, 1, 0.02, "bandpass");
      k.tone("triangle", 330, 255, 0.04, 0.42, 0.03, 0.06);
      k.tone("sine", 165, 128, 0.04, 0.42, 0.02, 0.06);
    },
    /* CASE CLOSED: the game's stamp, softer */
    stamp: function (k) {
      k.noise(0, 0.13, 0.22, 260, 0.7, 0.009);
      k.tone("sine", 112, 50, 0, 0.22, 0.24, 0.009);
      k.noise(0.006, 0.035, 0.04, 3200, 0.7, 0.009);
    },
    /* a piece of evidence pops into its place */
    tick: function (k) { k.tone("triangle", 1480, 1280, 0, 0.055, 0.05, 0.015); k.noise(0, 0.035, 0.025, 4200, 0.7, 0.015); }
  };

  var CaseSfx = {
    names: Object.keys(SOUNDS),
    play: function (name) {
      try {
        if (!Object.prototype.hasOwnProperty.call(SOUNDS, name) || muted()) { return; }
        asked.push(name);
        /* (a context that sleeps is asked to wake: this sound may be lost, the next one is heard) */
        if (!ready()) { if (unlocked && ctx && !broken) { ensure(); } return; }
        SOUNDS[name](kit(ctx, master));
      } catch (e) { /* never throw */ }
    },
    on: function () { try { return !muted() && !broken && !!(root.AudioContext || root.webkitAudioContext); } catch (e) { return false; } },
    music: function (mode, onnote) {
      var M = root.Music;
      if (!M || typeof M.setMode !== "function") { return false; }
      try { M.setMode(mode === "show" ? "show" : "calm"); } catch (e) { /* ignore */ }
      try { M.onnote = mode === "show" && typeof onnote === "function" ? function (n) { try { onnote(n); } catch (e3) { /* its own business */ } } : null; } catch (e2) { /* ignore */ }
      return true;
    },
    /* for the checks: what was asked for while the switch was on; and a sound rendered offline, measured */
    _asked: function () { return asked.slice(); },
    _context: function () { return ctx ? ctx.state : "none"; },
    _render: function (name, rate) {
      try {
        var OC = root.OfflineAudioContext || root.webkitOfflineAudioContext, sr = rate || 44100;
        if (!OC || !SOUNDS[name]) { return Promise.resolve(null); }
        var len = LONG[name] + 0.15, c = new OC(1, Math.ceil(sr * len), sr), out = c.createGain();
        out.gain.value = 0.55;
        out.connect(c.destination);
        SOUNDS[name](kit(c, out));
        return c.startRendering().then(function (b) {
          var d = b.getChannelData(0), peak = 0, jump = 0, on = -1, half = -1, i, a, tail = 0, end = d.length - Math.floor(sr * 0.02);
          for (i = 0; i < d.length; i++) { a = Math.abs(d[i]); if (a > peak) { peak = a; } if (i && Math.abs(d[i] - d[i - 1]) > jump) { jump = Math.abs(d[i] - d[i - 1]); } }
          for (i = 0; i < d.length; i++) { a = Math.abs(d[i]); if (on < 0 && a > 0.002) { on = i; } if (on >= 0 && a >= peak * 0.5) { half = i; break; } }
          for (i = end; i < d.length; i++) { tail = Math.max(tail, Math.abs(d[i])); }
          var early = 0;
          for (i = on; on >= 0 && i < on + Math.floor(sr * 0.002) && i < d.length; i++) { early = Math.max(early, Math.abs(d[i])); }
          return { name: name, seconds: d.length / sr, peak: peak, jump: jump, rise: on >= 0 && half >= 0 ? (half - on) / sr * 1000 : -1, early: early, tail: tail };
        }, function () { return null; });
      } catch (e) { return Promise.resolve(null); }
    }
  };

  root.CaseSfx = CaseSfx;
})(typeof window !== "undefined" ? window : this);
