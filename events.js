/* Home page events: every visit, each event is put in _upcoming or _previous
   by its date (data-end = last day of the event), so an event moves to
   _previous by itself the day after it happens. The order written in the
   page (newest first) is kept. */
(function () {
  var up = document.getElementById("upcoming");
  var past = document.getElementById("previous");
  if (!up || !past) return;

  var now = new Date();
  var today = now.getFullYear() + "-" +
    String(now.getMonth() + 1).padStart(2, "0") + "-" +
    String(now.getDate()).padStart(2, "0");

  var items = Array.prototype.slice.call(document.querySelectorAll("#upcoming li[data-end], #previous li[data-end]"));
  items.forEach(function (li) {
    (li.dataset.end >= today ? up : past).appendChild(li);
  });

  // nothing coming up: say so instead of showing an empty list
  if (!up.querySelector("li[data-end]")) {
    var li = document.createElement("li");
    li.className = "none";
    li.textContent = "new dates soon";
    up.appendChild(li);
  }

  // fade at the bottom of the scrolling _previous list until you reach its end
  var hint = document.querySelector(".scroll-hint");
  function edge() {
    var end = past.scrollTop + past.clientHeight >= past.scrollHeight - 2;
    past.classList.toggle("at-end", end);
    if (hint) hint.classList.toggle("gone", end);
  }
  past.addEventListener("scroll", edge);
  edge();
})();
