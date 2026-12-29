// The token stays behind "#": the browser never sends that part to the server.
(function () {
  var english = !/^(cs|sk)/i.test(navigator.language || "");
  if (english) {
    document.documentElement.lang = "en";
    document.querySelectorAll("[data-en]").forEach(function (el) {
      el.textContent = el.getAttribute("data-en");
    });
  }
  var token = location.hash.slice(1);
  if (!/^[0-9a-f]{64}$/.test(token)) {
    document.getElementById("lead").textContent = english
      ? "This link is incomplete. Ask for it to be sent again."
      : "Odkaz není celý. Nech si ho poslat znovu.";
    return;
  }
  var scheme = /[?&]app=dev(&|$)/.test(location.search) ? "travelos-dev" : "travelos";
  var open = document.getElementById("open");
  open.href = scheme + "://share/" + token;
  open.hidden = false;
})();
