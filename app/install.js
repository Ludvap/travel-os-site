// How to put the app on the home screen, shown before anything else.
//
// Only on a phone or tablet, only in a browser tab and only until it is closed
// once. It comes first because the app on the home screen has storage of its
// own on iOS: whatever is entered in the tab before that stays behind.
//
// Plain HTML rather than a Flutter screen: it is there at once, while the app
// is still loading, and it uses the phone's own fonts. The menu items are
// quoted the way the phone names them.
(function () {
  var KEY = 'globefolio.installGuide';
  var ua = navigator.userAgent;
  var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var android = /Android/.test(ua);
  var installed = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
  // Somebody opening an invitation came for the trip; the page before this one
  // already told them about the home screen.
  var invited = location.hash.indexOf('#/share') === 0;
  // The invitation page sends people here for exactly this guide.
  var asked = /[?&]install(&|=|$)/.test(location.search);
  var closed = false;
  try { closed = localStorage.getItem(KEY) === 'closed'; } catch (e) { /* storage is off */ }
  if (!(ios || android) || installed || invited || (closed && !asked)) return;

  // title, why, why first (iOS only: elsewhere the tab and the app share their data), iOS 1, iOS 2, Android 1, Android 2, last step, install, stay, open in Safari first
  var TEXTS = {
    cs: ['Dej si Globefolio na plochu', 'Pak se otevírá jako aplikace a funguje i bez internetu.', 'Udělej to dřív, než začneš zadávat cesty: aplikace na ploše má vlastní data.', 'Klepni na Sdílet {share}. Když ho nevidíš, je pod tlačítkem ⋯.', 'Vyber „Přidat na plochu“ a potvrď.', 'Otevři nabídku prohlížeče ⋮.', 'Vyber „Přidat na plochu“ nebo „Nainstalovat aplikaci“.', 'Otevři Globefolio z ikony na ploše.', 'Nainstalovat', 'Pokračovat v prohlížeči', 'Nejdřív si tuhle stránku otevři v Safari, odsud to nejde.'],
    en: ['Put Globefolio on your home screen', 'It then opens like an app and works without the internet.', 'Do it before you start adding trips: the app on the home screen keeps its own data.', 'Tap Share {share}. If you cannot see it, it is under the ⋯ button.', 'Choose “Add to Home Screen” and confirm.', 'Open the browser menu ⋮.', 'Choose “Add to Home screen” or “Install app”.', 'Open Globefolio from its icon on the home screen.', 'Install', 'Continue in the browser', 'Open this page in Safari first, it cannot be done from here.'],
    de: ['Leg Globefolio auf den Startbildschirm', 'Dann öffnet es sich wie eine App und funktioniert auch ohne Internet.', 'Mach das, bevor du Reisen einträgst: Die App auf dem Startbildschirm hat eigene Daten.', 'Tippe auf Teilen {share}. Wenn du es nicht siehst, ist es unter der Taste ⋯.', 'Wähle „Zum Home-Bildschirm“ und bestätige.', 'Öffne das Browsermenü ⋮.', 'Wähle „Zum Startbildschirm hinzufügen“ oder „App installieren“.', 'Öffne Globefolio über das Symbol auf dem Startbildschirm.', 'Installieren', 'Im Browser fortfahren', 'Öffne diese Seite zuerst in Safari, von hier aus geht es nicht.'],
    es: ['Pon Globefolio en la pantalla de inicio', 'Así se abre como una aplicación y funciona sin internet.', 'Hazlo antes de añadir viajes: la aplicación de la pantalla de inicio guarda sus propios datos.', 'Toca Compartir {share}. Si no lo ves, está en el botón ⋯.', 'Elige «Añadir a pantalla de inicio» y confirma.', 'Abre el menú del navegador ⋮.', 'Elige «Añadir a pantalla de inicio» o «Instalar aplicación».', 'Abre Globefolio desde su icono en la pantalla de inicio.', 'Instalar', 'Continuar en el navegador', 'Abre primero esta página en Safari; desde aquí no se puede.'],
    fr: ['Ajoutez Globefolio à l’écran d’accueil', 'Il s’ouvre alors comme une application et fonctionne sans internet.', 'Faites-le avant de saisir vos voyages : l’application de l’écran d’accueil a ses propres données.', 'Touchez Partager {share}. S’il n’apparaît pas, il se trouve sous le bouton ⋯.', 'Choisissez « Sur l’écran d’accueil » et confirmez.', 'Ouvrez le menu du navigateur ⋮.', 'Choisissez « Ajouter à l’écran d’accueil » ou « Installer l’application ».', 'Ouvrez Globefolio depuis son icône sur l’écran d’accueil.', 'Installer', 'Continuer dans le navigateur', 'Ouvrez d’abord cette page dans Safari, ce n’est pas possible d’ici.'],
    it: ['Metti Globefolio nella schermata Home', 'Così si apre come un’app e funziona anche senza internet.', 'Fallo prima di inserire i viaggi: l’app nella schermata Home ha dati propri.', 'Tocca Condividi {share}. Se non lo vedi, è sotto il pulsante ⋯.', 'Scegli “Aggiungi alla schermata Home” e conferma.', 'Apri il menu del browser ⋮.', 'Scegli “Aggiungi a schermata Home” o “Installa app”.', 'Apri Globefolio dalla sua icona nella schermata Home.', 'Installa', 'Continua nel browser', 'Apri prima questa pagina in Safari, da qui non si può.'],
    pt: ['Põe o Globefolio no ecrã principal', 'Assim abre como uma aplicação e funciona sem internet.', 'Fá-lo antes de adicionares viagens: a aplicação no ecrã principal tem dados próprios.', 'Toca em Partilhar {share}. Se não o vês, está no botão ⋯.', 'Escolhe “Adicionar ao ecrã principal” e confirma.', 'Abre o menu do navegador ⋮.', 'Escolhe “Adicionar ao ecrã principal” ou “Instalar aplicação”.', 'Abre o Globefolio a partir do ícone no ecrã principal.', 'Instalar', 'Continuar no navegador', 'Abre primeiro esta página no Safari, a partir daqui não é possível.'],
    pl: ['Dodaj Globefolio do ekranu głównego', 'Otwiera się wtedy jak aplikacja i działa bez internetu.', 'Zrób to, zanim dodasz podróże: aplikacja na ekranie głównym ma własne dane.', 'Dotknij Udostępnij {share}. Jeśli go nie widzisz, jest pod przyciskiem ⋯.', 'Wybierz „Do ekranu początkowego” i potwierdź.', 'Otwórz menu przeglądarki ⋮.', 'Wybierz „Dodaj do ekranu głównego” lub „Zainstaluj aplikację”.', 'Otwórz Globefolio z ikony na ekranie głównym.', 'Zainstaluj', 'Kontynuuj w przeglądarce', 'Najpierw otwórz tę stronę w Safari, stąd się nie da.'],
    sk: ['Daj si Globefolio na plochu', 'Potom sa otvára ako aplikácia a funguje aj bez internetu.', 'Urob to skôr, než začneš zadávať cesty: aplikácia na ploche má vlastné údaje.', 'Ťukni na Zdieľať {share}. Ak ho nevidíš, je pod tlačidlom ⋯.', 'Vyber „Pridať na plochu“ a potvrď.', 'Otvor ponuku prehliadača ⋮.', 'Vyber „Pridať na plochu“ alebo „Inštalovať aplikáciu“.', 'Otvor Globefolio z ikony na ploche.', 'Inštalovať', 'Pokračovať v prehliadači', 'Najprv si túto stránku otvor v Safari, odtiaľto to nejde.'],
    nl: ['Zet Globefolio op je beginscherm', 'Dan opent het als een app en werkt het ook zonder internet.', 'Doe dit voordat je reizen toevoegt: de app op het beginscherm heeft eigen gegevens.', 'Tik op Deel {share}. Zie je dat niet, dan staat het onder de knop ⋯.', 'Kies ‘Zet op beginscherm’ en bevestig.', 'Open het browsermenu ⋮.', 'Kies ‘Toevoegen aan startscherm’ of ‘App installeren’.', 'Open Globefolio via het pictogram op je beginscherm.', 'Installeren', 'Doorgaan in de browser', 'Open deze pagina eerst in Safari, vanaf hier kan het niet.'],
    ru: ['Добавьте Globefolio на экран «Домой»', 'Тогда оно открывается как приложение и работает без интернета.', 'Сделайте это до того, как начнёте добавлять поездки: у приложения на экране свои данные.', 'Нажмите «Поделиться» {share}. Если кнопки нет, она под ⋯.', 'Выберите «На экран „Домой“» и подтвердите.', 'Откройте меню браузера ⋮.', 'Выберите «Добавить на главный экран» или «Установить приложение».', 'Откройте Globefolio с помощью значка на экране.', 'Установить', 'Продолжить в браузере', 'Сначала откройте эту страницу в Safari, отсюда это сделать нельзя.'],
    tr: ['Globefolio’yu ana ekranına ekle', 'Böylece uygulama gibi açılır ve internetsiz de çalışır.', 'Seyahat eklemeye başlamadan önce yap: ana ekrandaki uygulamanın kendi verileri vardır.', 'Paylaş {share} düğmesine dokun. Göremiyorsan ⋯ düğmesinin altındadır.', '“Ana Ekrana Ekle”yi seç ve onayla.', 'Tarayıcı menüsünü ⋮ aç.', '“Ana ekrana ekle” veya “Uygulamayı yükle”yi seç.', 'Globefolio’yu ana ekrandaki simgesinden aç.', 'Yükle', 'Tarayıcıda devam et', 'Önce bu sayfayı Safari’de aç, buradan yapılamıyor.']
  };
  var wanted = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'])
    .map(function (l) { return l.slice(0, 2).toLowerCase(); });
  var lang = wanted.filter(function (l) { return TEXTS[l]; })[0] || 'en';
  var t = TEXTS[lang];

  // A browser inside another app (a chat, a mail) has no such menu item.
  var insideApp = ios && !/Safari\//.test(ua);

  function make(tag, text, parent) {
    var e = document.createElement(tag);
    if (text) e.textContent = text;
    parent.appendChild(e);
    return e;
  }

  var guide = document.createElement('div');
  guide.id = 'install';
  guide.lang = lang;
  guide.setAttribute('role', 'dialog');
  guide.setAttribute('aria-modal', 'true');
  guide.setAttribute('aria-labelledby', 'install-title');
  var box = make('div', '', guide);
  var icon = make('img', '', box);
  icon.src = 'icons/Icon-192.png';
  icon.alt = '';
  make('h1', t[0], box).id = 'install-title';
  make('p', ios ? t[1] + ' ' + t[2] : t[1], box);
  if (insideApp) {
    make('p', t[10], box).className = 'first';
  }
  var steps = make('ol', '', box);
  (ios ? [t[3], t[4], t[7]] : [t[5], t[6], t[7]]).forEach(function (text) {
    var item = make('li', '', steps);
    var line = make('span', '', item);
    var parts = text.split('{share}');
    line.appendChild(document.createTextNode(parts[0]));
    if (parts.length === 2) {
      line.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"/></svg>');
      line.appendChild(document.createTextNode(parts[1]));
    }
  });
  var install = make('button', t[8], box);
  install.type = 'button';
  install.className = 'main';
  install.hidden = true;
  var stay = make('button', t[9], box);
  stay.type = 'button';

  function close() {
    try { localStorage.setItem(KEY, 'closed'); } catch (e) { /* storage is off */ }
    if (asked) history.replaceState(history.state, "", location.pathname + location.hash);
    guide.remove();
  }
  stay.addEventListener('click', close);

  // Android can ask by itself; then one tap does what the steps describe.
  addEventListener('beforeinstallprompt', function (event) {
    event.preventDefault();
    install.hidden = false;
    install.onclick = function () {
      install.hidden = true;
      event.prompt();
    };
  });
  addEventListener('appinstalled', close);

  document.body.appendChild(guide);
})();
