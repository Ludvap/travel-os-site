document.getElementById("f").addEventListener("submit", function (e) {
  e.preventDefault();
  var v = function (id) { return document.getElementById(id).value; };
  var body = "Typ / Type: " + v("kind") + "\nKde / Where: " + v("where") +
    "\n\nDůvod / Reason:\n" + v("why") + "\n\nJméno / Name: " + v("name") +
    "\nE-mail: " + v("mail") +
    "\n\nProhlašuji v dobré víře, že údaje jsou přesné a úplné. / Submitted in good faith.";
  location.href = "mailto:travelos.privacy@gmail.com?subject=" +
    encodeURIComponent("Oznámení obsahu / Content notice") + "&body=" + encodeURIComponent(body);
});
