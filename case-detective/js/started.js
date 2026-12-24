/* Case Detective: the last script of the page.

   When one of the page's own scripts does not come (a connection that broke, a file that was blocked) the game
   cannot start. The office then stood there with an empty desk and buttons that did nothing, without a word.
   game.js sets CD_STARTED at its end; where it is not set, this says so on the desk. It needs nothing but the
   page. */
(function () {
  "use strict";
  if (window.CD_STARTED) { return; }
  try {
    var app = document.getElementById("app"), desk = document.getElementById("desk"), bubble = document.getElementById("bubble"), p;
    if (app) { app.style.visibility = ""; }
    if (bubble) { bubble.style.visibility = "hidden"; }      /* (nobody is there to speak) */
    if (desk) {
      p = document.createElement("p");
      p.className = "cb-fail";
      p.setAttribute("role", "alert");
      p.textContent = "Case Detective could not open all of its files. Reload the page to try again.";
      desk.textContent = "";
      desk.appendChild(p);
    }
  } catch (e) { /* nothing more can be said */ }
})();
