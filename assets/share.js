// The token stays behind "#": the browser never sends that part to the server.
(function () {
  var texts = window.shareTexts;
  var get = function (id) { return document.getElementById(id); };
  var token = location.hash.slice(1);
  var valid = /^[0-9a-f]{64}$/.test(token);
  var want = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "cs"])
    .map(function (l) { return l.slice(0, 2).toLowerCase(); });
  var menu = get("lang"), list = menu.querySelector("ul");

  function show(lang) {
    var t = texts[lang];
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : lang;
    document.title = t.title + " – Globefolio";
    get("title").textContent = t.title;
    get("lead").textContent = valid ? t.lead : t.broken;
    get("open").textContent = t.open;
    get("note").textContent = t.note;
    get("about").textContent = t.about;
    get("about").href = "../" + lang + "/";
    get("policy").textContent = t.policy;
    get("policy").href = "../privacy/" + t.policyPath;
    menu.querySelector("summary").textContent = t.name;
    menu.querySelector("summary").setAttribute("aria-label", t.language + ": " + t.name);
    list.querySelectorAll("button").forEach(function (b) {
      if (b.lang === lang) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
    });
  }
  Object.keys(texts).forEach(function (l) {
    var li = document.createElement("li"), b = document.createElement("button");
    b.type = "button"; b.lang = l; b.textContent = texts[l].name;
    b.addEventListener("click", function () { show(l); menu.open = false; menu.querySelector("summary").focus(); });
    li.appendChild(b); list.appendChild(li);
  });
  menu.hidden = false;
  document.addEventListener("click", function (e) { if (!menu.contains(e.target)) menu.open = false; });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") menu.open = false; });
  show(want.filter(function (l) { return texts[l]; })[0] || "en");

  if (!valid) return;
  var scheme = /[?&]app=dev(&|$)/.test(location.search) ? "travelos-dev" : "travelos";
  get("open").href = scheme + "://share/" + token;
  get("open").hidden = false;
})();
