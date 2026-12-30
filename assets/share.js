// The token stays behind "#": the browser never sends that part to the server.
(function () {
  var texts = window.shareTexts;
  var get = function (id) { return document.getElementById(id); };
  var token = location.hash.slice(1);
  var valid = /^[0-9a-f]{64}$/.test(token);
  var want = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "cs"])
    .map(function (l) { return l.slice(0, 2).toLowerCase(); });
  var ua = navigator.userAgent;
  var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var dev = /[?&]app=dev(&|$)/.test(location.search);
  var menu = get("lang"), list = menu.querySelector("ul");

  function show(lang) {
    var t = texts[lang];
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : lang;
    document.title = t.title + " – Globefolio";
    get("title").textContent = t.title;
    get("lead").textContent = valid ? t.lead : t.broken;
    get("open").textContent = t.open;
    get("note").textContent = t.note;
    get("web").textContent = get("tab").textContent = t.web;
    get("once").textContent = t.once;
    get("install").textContent = t.install;
    get("paste").textContent = t.paste;
    get("copy").textContent = t.copy;
    get("copy").dataset.copied = t.copied;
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
  // The app from a shop exists only on Android so far, so only Android is
  // offered it. On an iPhone the tab and the app on the home screen are two
  // separate people to the trip: the copied link comes first there, and the
  // tab last.
  if (dev || /Android/.test(ua)) {
    get("open").href = (dev ? "travelos-dev" : "travelos") + "://share/" + token;
    get("open").hidden = get("note").hidden = false;
  }
  get("web").href = get("tab").href = "../app/#/share/" + token;
  get(ios ? "iphone" : "web").hidden = false;
  if (!navigator.clipboard) { get("copy").hidden = true; return; }
  get("copy").addEventListener("click", function () {
    navigator.clipboard.writeText(location.href).then(function () { get("copy").textContent = get("copy").dataset.copied; });
  });
})();
