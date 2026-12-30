// Temporary helper page: a tap anywhere is a real use of the site; the page keeps count in its storage.
(function () {
  "use strict";
  var key = "tap";
  window.__tap = { n: 0 };
  document.getElementById("b").addEventListener("click", function (e) {
    var o = {};
    try { o = JSON.parse(localStorage.getItem(key) || "{}"); } catch (x) { o = {}; }
    o.n = (o.n || 0) + 1; o.at = new Date().toISOString();
    localStorage.setItem(key, JSON.stringify(o));
    window.__tap = { n: window.__tap.n + 1, trusted: e.isTrusted, active: navigator.userActivation ? navigator.userActivation.hasBeenActive : "?" };
  });
})();
