// The map on the home page: pick a status, tap a country. Nothing is stored
// and nothing is sent; reloading the page brings the sample back.
(function () {
  var root = document.documentElement;
  root.classList.add("js");
  var map = document.querySelector(".map");
  var paths = Array.prototype.slice.call(map.querySelectorAll("path[data-n]"));
  var say = document.getElementById("say");
  var form = document.getElementById("find");
  var input = document.getElementById("country");
  var clear = document.getElementById("clear");
  var labels = {};
  document.querySelectorAll(".paint fieldset label").forEach(function (l) {
    labels[l.querySelector("input").value] = l.querySelector("span").textContent;
  });
  var lang = root.lang;
  var text = function (key, n) { return say.getAttribute("data-" + key).replace("{n}", function () { return n; }); };
  var sample = true;
  var fold = function (s) {
    return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\u0131/g, "i").trim().toLowerCase();
  };
  var status = function (p) { return p.getAttribute("class") || ""; };

  function count() {
    Object.keys(labels).forEach(function (k) {
      document.getElementById("n-" + k).textContent =
        paths.filter(function (p) { return status(p) === k; }).length;
    });
  }
  function empty() {
    paths.forEach(function (p) { p.removeAttribute("class"); });
  }
  function mark(p, toggle) {
    if (sample) { empty(); sample = false; clear.hidden = false; }
    var brush = document.querySelector("[name=status]:checked").value;
    var name = p.getAttribute("data-n");
    if (toggle && status(p) === brush) {
      p.removeAttribute("class");
      say.textContent = text("removed", name);
    } else {
      p.setAttribute("class", brush);
      say.textContent = name + ": " + labels[brush];
    }
    count();
  }

  map.addEventListener("click", function (e) {
    if (e.target.hasAttribute("data-n")) mark(e.target, true);
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var q = fold(input.value);
    if (!q) return;
    var hit = paths.find(function (p) { return fold(p.getAttribute("data-n")) === q; }) ||
      paths.find(function (p) { return fold(p.getAttribute("data-n")).indexOf(q) === 0; });
    if (!hit) {
      say.textContent = text("missing", input.value.trim());
      return;
    }
    mark(hit, false);
    input.value = "";
    var sea = map.parentNode, box = hit.getBoundingClientRect(), view = sea.getBoundingClientRect();
    sea.scrollLeft += box.left + box.width / 2 - view.left - view.width / 2;
  });
  clear.addEventListener("click", function () {
    empty();
    count();
    say.textContent = text("empty");
  });

  var list = document.getElementById("countries");
  paths.map(function (p) { return p.getAttribute("data-n"); })
    .sort(function (a, b) { return a.localeCompare(b, lang); })
    .forEach(function (n) {
      var o = document.createElement("option");
      o.value = n;
      list.appendChild(o);
    });
  // On a phone the map is wider than the screen; open it on Europe.
  var sea = map.parentNode;
  sea.scrollLeft = map.getBoundingClientRect().width * 0.53 - sea.clientWidth / 2;
  say.textContent = text("start");
  count();

  var menu = document.querySelector(".lang");
  document.addEventListener("click", function (e) { if (!menu.contains(e.target)) menu.open = false; });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") menu.open = false; });
})();
