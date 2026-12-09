/* Home page events: every visit, each event is put in _upcoming or _previous
   by its date (data-end = last day of the event), so an event moves to
   _previous by itself the day after it happens. _upcoming is sorted with the
   next date on top; _previous with the most recent on top. */
(function () {
  var up = document.getElementById("upcoming");
  var past = document.getElementById("previous");
  if (!up || !past) return;

  var now = new Date();
  var today = now.getFullYear() + "-" +
    String(now.getMonth() + 1).padStart(2, "0") + "-" +
    String(now.getDate()).padStart(2, "0");

  var items = Array.prototype.slice.call(document.querySelectorAll("#upcoming li[data-end], #previous li[data-end]"));
  var coming = items.filter(function (li) { return li.dataset.end >= today; });
  var gone = items.filter(function (li) { return li.dataset.end < today; });
  // stable sorts, so events with the same end date keep their written order
  coming.sort(function (a, b) { return a.dataset.end < b.dataset.end ? -1 : a.dataset.end > b.dataset.end ? 1 : 0; });
  gone.sort(function (a, b) { return a.dataset.end > b.dataset.end ? -1 : a.dataset.end < b.dataset.end ? 1 : 0; });
  coming.forEach(function (li) { up.appendChild(li); });
  gone.forEach(function (li) { past.appendChild(li); });

  // nothing coming up: say so instead of showing an empty list
  if (!up.querySelector("li[data-end]")) {
    var li = document.createElement("li");
    li.className = "none";
    li.textContent = "new dates soon";
    up.appendChild(li);
  }
})();
