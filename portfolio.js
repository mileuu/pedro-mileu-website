/* Portfolio: a row with more than four cards scrolls sideways.
   The ← → buttons move it one card at a time and hide at either end. */
(function () {
  document.querySelectorAll(".slider").forEach(function (box) {
    var row = box.querySelector(".grid.scroll");
    var prev = box.querySelector(".prev"), next = box.querySelector(".next");
    function step() {
      var card = row.querySelector(".card");
      return card ? card.getBoundingClientRect().width + 24 : row.clientWidth;
    }
    function update() {
      var max = row.scrollWidth - row.clientWidth - 2;
      prev.hidden = row.scrollLeft <= 2;
      next.hidden = row.scrollLeft >= max;
      // keep the arrows level with the middle of the photos
      var th = row.querySelector(".thumb");
      if (th) prev.style.top = next.style.top = (th.offsetHeight / 2 - 18) + "px";
    }
    prev.addEventListener("click", function () { row.scrollBy({ left: -step(), behavior: "smooth" }); });
    next.addEventListener("click", function () { row.scrollBy({ left: step(), behavior: "smooth" }); });
    row.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  });
})();
