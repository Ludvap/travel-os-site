// Brings the running app to a newer version without it having to be closed.
//
// sw.js downloads the new version in the background and then waits, because a
// reload would throw away whatever is being typed. Who has not touched the app
// yet has nothing to lose, so it changes over by itself, still on the splash
// screen or a moment after it. Everybody else gets a bar and decides.
//
// Plain HTML rather than a Flutter widget: it has to work whatever the two
// versions of the app are.
(function () {
  if (!('serviceWorker' in navigator)) return;
  var container = navigator.serviceWorker;
  // The first download ever takes control of the page too; that is no update.
  var updating = !!container.controller;
  var DONE = 'globefolio.updatedItself';
  var CHECK_EVERY = 5 * 60 * 1000;
  var GRACE = 15000;

  var touched = false;
  ['pointerdown', 'touchstart', 'keydown'].forEach(function (type) {
    addEventListener(type, function () { touched = true; }, { capture: true, passive: true });
  });

  var registration;
  var switching = false;
  var reloading = false;
  function reload() {
    if (reloading) return;
    reloading = true;
    location.reload();
  }

  function change() {
    // Already switched by another tab: only this page is still the old one.
    if (!registration.waiting) return reload();
    switching = true;
    registration.waiting.postMessage('activate');
  }

  // Once per launch: two servers disagreeing about the current version must
  // not turn into an app that reloads forever.
  function mayChangeByItself() {
    if (touched || performance.now() > GRACE) return false;
    try {
      if (sessionStorage.getItem(DONE)) return false;
      sessionStorage.setItem(DONE, '1');
      return true;
    } catch (e) { return false; }
  }

  // The token of an invitation is only in the memory of the running app, so a
  // reload would lose it. The address does not say for how long: before the
  // first run is over it reads #/onboarding while the invitation waits behind.
  // Whoever came with one gets the new version at the next launch.
  function onInvitation() { return location.hash.indexOf('#/share') === 0; }
  var invited = onInvitation();
  addEventListener('hashchange', function () { invited = invited || onInvitation(); });

  function offer() {
    if (invited) return;
    // Pasted inside the app; there the address is enough.
    if (onInvitation()) return void setTimeout(offer, 3000);
    if (mayChangeByItself()) return change();
    showBar();
  }

  // text, button, the cross that closes it
  var TEXTS = {
    cs: ['Je připravená nová verze.', 'Aktualizovat', 'Později'],
    en: ['A new version is ready.', 'Update', 'Later'],
    de: ['Eine neue Version ist bereit.', 'Aktualisieren', 'Später'],
    es: ['Hay una nueva versión lista.', 'Actualizar', 'Más tarde'],
    fr: ['Une nouvelle version est prête.', 'Mettre à jour', 'Plus tard'],
    it: ['È pronta una nuova versione.', 'Aggiorna', 'Più tardi'],
    pt: ['Há uma nova versão pronta.', 'Atualizar', 'Mais tarde'],
    pl: ['Nowa wersja jest gotowa.', 'Aktualizuj', 'Później'],
    sk: ['Je pripravená nová verzia.', 'Aktualizovať', 'Neskôr'],
    nl: ['Er staat een nieuwe versie klaar.', 'Bijwerken', 'Later'],
    ru: ['Готова новая версия.', 'Обновить', 'Позже'],
    tr: ['Yeni sürüm hazır.', 'Güncelle', 'Daha sonra']
  };

  function language() {
    var wanted = (navigator.languages || [navigator.language || 'en']).slice();
    // What was chosen in Settings comes before what the phone says.
    try { wanted.unshift(JSON.parse(localStorage.getItem('flutter.settings.languageCode')) || ''); } catch (e) { /* not chosen */ }
    return wanted.map(function (l) { return String(l).slice(0, 2).toLowerCase(); })
      .filter(function (l) { return TEXTS[l]; })[0] || 'en';
  }

  function showBar() {
    if (document.getElementById('update')) return;
    var lang = language();
    var bar = document.createElement('div');
    bar.id = 'update';
    bar.lang = lang;
    bar.setAttribute('role', 'status');
    var text = document.createElement('span');
    text.textContent = TEXTS[lang][0];
    var button = document.createElement('button');
    button.type = 'button';
    button.textContent = TEXTS[lang][1];
    button.addEventListener('click', function () { button.disabled = true; change(); });
    bar.appendChild(text);
    bar.appendChild(button);
    // Closed, it stays closed; the next launch changes over by itself.
    var later = document.createElement('button');
    later.type = 'button';
    later.className = 'later';
    later.textContent = '×';
    later.setAttribute('aria-label', TEXTS[lang][2]);
    later.addEventListener('click', function () { bar.remove(); });
    bar.appendChild(later);
    document.body.appendChild(bar);
  }

  function watch(worker) {
    if (!worker) return;
    worker.addEventListener('statechange', function () {
      if (worker.state === 'installed' && updating) offer();
    });
  }

  container.addEventListener('controllerchange', function () {
    if (switching) reload();
    else if (updating) offer();
    else updating = true;
  });

  function start() {
    container.register('sw.js').then(function (r) {
      registration = r;
      if (r.waiting && updating) offer();
      watch(r.installing);
      r.addEventListener('updatefound', function () { watch(r.installing); });
      // A phone keeps the app asleep for days instead of closing it, and
      // coming back to it is not a launch.
      var checked = Date.now();
      document.addEventListener('visibilitychange', function () {
        if (document.hidden || Date.now() - checked < CHECK_EVERY) return;
        checked = Date.now();
        r.update().catch(function () { /* offline */ });
      });
    }).catch(function () { /* the app works without it, only not offline */ });
  }
  // The very first visit downloads the app itself first.
  if (updating) start(); else addEventListener('load', start);
})();
