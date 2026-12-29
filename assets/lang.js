// Only on the address without a language: send the visitor to the page in the
// language of their browser, English when we do not have it. Czech stays here.
// Nothing is remembered; a language picked in the menu has its own address.
(function () {
  var have = ["cs", "en", "de", "es", "fr", "it", "pt", "pl", "sk", "nl", "ru", "tr", "ja", "zh", "ko"];
  var want = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "cs"])
    .map(function (l) { return l.slice(0, 2).toLowerCase(); });
  var hit = want.filter(function (l) { return have.indexOf(l) >= 0; })[0] || "en";
  if (hit !== "cs") location.replace(hit + "/" + location.hash);
})();
