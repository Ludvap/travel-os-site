// Website wording. One line per string, in the order of `keys`; the build
// refuses a language with a missing line. Words that also exist in the app
// (statuses, buttons, numbers' labels) come from the app's ARB files instead.
export const keys = `title desc navFeatures navPrivacy navContact h1 lead soon legend clear find add start removed missing empty mapAlt
planH planP d1t d1 d2t d2 d3t d3 phone1 phone2 cardH cardP1 cardP2 moreH s1h s1p s2h s2p s3h s3p memo trip
privH f1t f1 f2t f2 f3t f3 endH endP askH askP report policy deletion source shT shL shO shN shX shW shP shQ shI about language`.split(/\s+/);

const raw = {
cs: `plánování cest a cestovatelské vzpomínky
Mobilní aplikace pro Android a iOS: mapa navštívených zemí, plánování cest, lety, vzpomínky s fotkami a sdílitelná Travel Card. Zatím nevydáno v obchodech.
Funkce
Soukromí
Kontakt
Kolik světa už znáš?
Globefolio je cestovatelské portfolio do telefonu. Vidíš v něm svůj svět, připravíš další cestu a necháš si vzpomínky na ty minulé.
Připravujeme pro Android a iOS, v obchodech zatím není.
Čím chceš mapu vybarvit
Vymazat
Najdi zemi
Přidat
Tohle je ukázka. Klepni na zemi a začni kreslit svoji mapu.
{n}: odebráno
„{n}“ na téhle zjednodušené mapě není.
Mapa je prázdná.
Mapa světa s vyznačenými navštívenými, plánovanými a vysněnými zeměmi
Zadej odkud, kam a kdy. Trasu dostaneš navrženou.
Zastávky, noci i přesuny se spočítají přímo v telefonu, pro cestu letadlem i autem.
Návrh si upravíš
Zastávku přidáš, vyměníš nebo odebereš, změníš počet nocí a doplníš výlety.
Nebo si trasu složíš po svém
Vybereš místa, přetažením je seřadíš a rozdělíš mezi ně noci.
Checklist vznikne z cesty
Seznam věcí k vyřízení a sbalení vychází z toho, kam jedeš.
Obrazovka aplikace s mapou trasy mezi zastávkami
Obrazovka aplikace se zastávkami a počtem nocí
Tvoje cestování na jedné kartě
Travel Card je obrázek s mapou a čtyřmi čísly o tvém cestování. Uložíš ho jako příspěvek nebo story, světlý i tmavý.
Do statistik se počítá jen to, co už proběhlo. Letenka na příští jaro kilometry nepřidá.
Před cestou, na cestě i po ní
Pozvi ostatní odkazem
Připojí se bez registrace, jen pod přezdívkou. Ty určíš, kdo může cestu upravovat a kdo si ji jen prohlíží.
Zapiš lety
Vybereš letiště a vzdálenost se dopočítá sama. Hotel i letenku z Booking.com načteš ze screenshotu nebo PDF.
Nech si vzpomínky
Poznámka, hodnocení a fotky zůstanou u cesty, ke které patří.
Rio a Copacabana. Tohle stálo za to!
Evropa na podzim
Tvoje cesty zůstávají v tvém telefonu
Bez registrace
Aplikace po tobě nechce e-mail, heslo ani jméno.
I bez připojení
Mapa, plánování i vzpomínky fungují offline. Internet potřebuje sdílení, hledání letenek a kurzy měn.
Sdílíš jen to, co chceš
Na server jde jen cesta, kterou se rozhodneš sdílet. Podrobnosti jsou v [zásadách ochrany soukromí].
Globefolio teprve přijde
Pracujeme na vydání v Google Play a App Store. Odkazy ke stažení přibudou tady. Funkce se do té doby ještě mohou změnit.
Máš dotaz nebo nápad?
Napiš nám přes [GitHub Issues]. Dotazy k osobním údajům patří na {mail}.
Nahlásit obsah
Zásady ochrany soukromí
Smazání dat
Zdroj webu
Někdo tě zve na cestu
Otevři pozvánku v aplikaci Globefolio. Tam potvrdíš, že se chceš připojit, a zvolíš si přezdívku.
Otevřít v Globefolio
Nic se neděje? V tomhle zařízení není aplikace nainstalovaná. Nainstaluj ji a klepni na odkaz znovu.
Odkaz není celý. Nech si ho poslat znovu.
Otevřít v prohlížeči
Máš Globefolio na ploše telefonu jako webovou aplikaci? Zkopíruj odkaz a vlož ho v ní: {trips}, ikona odkazu nahoře.
Připoj se jen jednou, tam, kde budeš Globefolio používat. Prohlížeč, okno otevřené uvnitř chatu a aplikace na ploše mají na iPhonu každý svoje data, takže bys v cestě byl(a) dvakrát.
Dát Globefolio na plochu
O aplikaci
Jazyk`,
en: `trip planning and travel memories
A mobile app for Android and iOS: a map of the countries you have visited, trip planning, flights, memories with photos and a shareable Travel Card. Not yet released in the stores.
Features
Privacy
Contact
How much of the world do you know?
Globefolio is a travel portfolio for your phone. See your world, plan the next trip and keep the memories of past ones.
Coming to Android and iOS. Not in the stores yet.
Choose how to colour the map
Clear
Find a country
Add
This is a sample. Tap a country to start your own map.
{n}: removed
“{n}” is not on this simplified map.
The map is empty.
World map with visited, planned and wish-list countries marked
Say where from, where to and when. You get a suggested route.
Stops, nights and transfers are worked out on your phone, for trips by plane or by car.
Adjust the suggestion
Add, swap or remove stops, change the number of nights and add day trips.
Or build the route your way
Pick the places, drag them into order and divide the nights between them.
A checklist made from your trip
What to arrange and what to pack depends on where you are going.
App screen with a map of the route between stops
App screen with stops and the number of nights
Your travels on a single card
Travel Card is an image with a map and four numbers about your travels. Save it as a post or a story, light or dark.
Statistics only count what has already happened. A ticket for next spring adds no kilometres.
Before the trip, on it and after it
Invite others with a link
They join without registering, just under a nickname. You decide who can edit the trip and who can only view it.
Log your flights
Pick the airports and the distance is worked out for you. Import a Booking.com hotel or flight from a screenshot or PDF.
Keep the memories
Your note, rating and photos stay with the trip they belong to.
Rio and Copacabana. So worth it!
Autumn in Europe
Your trips stay on your phone
No registration
The app doesn’t ask for your e-mail, a password or your name.
Works offline
The map, planning and memories work offline. Sharing, flight search and exchange rates need the internet.
You share only what you choose
Only a trip you decide to share goes to the server. Details are in the [privacy policy].
Globefolio is on its way
We are working on the release on Google Play and the App Store. Download links will appear here. Features may still change before then.
Have a question or an idea?
Write to us via [GitHub Issues]. Questions about personal data go to {mail}.
Report content
Privacy policy
Data deletion
Website source
Someone invited you to a trip
Open the invitation in the Globefolio app. There you confirm that you want to join and pick a nickname.
Open in Globefolio
Nothing happens? The app is not installed on this device. Install it and tap this link again.
This link is incomplete. Ask for it to be sent again.
Open in the browser
Is Globefolio on your home screen as a web app? Copy the link and paste it there: {trips}, the link icon at the top.
Join only once, in the place where you will use Globefolio. On iPhone, the browser, a window opened inside a chat and the app on the home screen each keep their own data, so you would be on the trip twice.
Put Globefolio on the home screen
About the app
Language`,
de: `Reiseplanung und Reiseerinnerungen
Eine App für Android und iOS: Karte der besuchten Länder, Reiseplanung, Flüge, Erinnerungen mit Fotos und eine Travel Card zum Teilen. Noch nicht in den Stores erhältlich.
Funktionen
Datenschutz
Kontakt
Wie viel von der Welt kennst du schon?
Globefolio ist dein Reiseportfolio fürs Handy. Du siehst deine Welt, planst die nächste Reise und behältst die Erinnerungen an frühere.
Kommt für Android und iOS. Noch nicht in den Stores.
Womit möchtest du die Karte einfärben?
Leeren
Land suchen
Hinzufügen
Das ist ein Beispiel. Tippe auf ein Land und beginne deine eigene Karte.
{n}: entfernt
„{n}“ ist auf dieser vereinfachten Karte nicht enthalten.
Die Karte ist leer.
Weltkarte mit besuchten, geplanten und gewünschten Ländern
Gib an, von wo, wohin und wann. Du bekommst einen Routenvorschlag.
Stopps, Nächte und Transfers werden direkt auf dem Handy berechnet, für Reisen mit dem Flugzeug oder dem Auto.
Passe den Vorschlag an
Füge Stopps hinzu, tausche oder entferne sie, ändere die Zahl der Nächte und ergänze Ausflüge.
Oder stelle die Route selbst zusammen
Wähle die Orte, ziehe sie in die richtige Reihenfolge und verteile die Nächte.
Die Checkliste entsteht aus der Reise
Was zu erledigen und einzupacken ist, richtet sich nach deinem Reiseziel.
App-Bildschirm mit einer Karte der Route zwischen den Stopps
App-Bildschirm mit Stopps und Anzahl der Nächte
Deine Reisen auf einer Karte
Die Travel Card ist ein Bild mit einer Weltkarte und vier Zahlen zu deinen Reisen. Speichere sie als Beitrag oder Story, hell oder dunkel.
In die Statistik zählt nur, was schon stattgefunden hat. Ein Ticket fürs nächste Frühjahr bringt noch keine Kilometer.
Vor der Reise, unterwegs und danach
Lade andere per Link ein
Sie machen ohne Registrierung mit, nur mit einem Spitznamen. Du entscheidst, wer die Reise bearbeiten und wer sie nur ansehen darf.
Trage deine Flüge ein
Wähle die Flughäfen, die Entfernung wird automatisch berechnet. Hotel oder Flug von Booking.com importierst du aus einem Screenshot oder PDF.
Behalte die Erinnerungen
Notiz, Bewertung und Fotos bleiben bei der Reise, zu der sie gehören.
Rio und die Copacabana. Das hat sich gelohnt!
Herbst in Europa
Deine Reisen bleiben auf deinem Handy
Ohne Registrierung
Die App fragt weder nach E-Mail-Adresse noch nach Passwort oder Namen.
Auch ohne Internet
Karte, Planung und Erinnerungen funktionieren offline. Internet brauchen nur das Teilen, die Flugsuche und die Wechselkurse.
Du teilst nur, was du willst
Auf den Server gelangt nur eine Reise, die du teilen möchtest. Mehr dazu in der [Datenschutzerklärung].
Globefolio kommt bald
Wir arbeiten an der Veröffentlichung bei Google Play und im App Store. Die Download-Links findest du dann hier. Bis dahin können sich Funktionen noch ändern.
Hast du eine Frage oder Idee?
Schreib uns über [GitHub Issues]. Fragen zu personenbezogenen Daten bitte an {mail}.
Inhalt melden
Datenschutzerklärung
Daten löschen
Quellcode der Website
Du wurdest zu einer Reise eingeladen
Öffne die Einladung in der Globefolio-App. Dort bestätigst du, dass du mitmachen möchtest, und wählst einen Spitznamen.
In Globefolio öffnen
Es passiert nichts? Die App ist auf diesem Gerät nicht installiert. Installiere sie und tippe erneut auf den Link.
Dieser Link ist unvollständig. Lass ihn dir noch einmal schicken.
Im Browser öffnen
Hast du Globefolio als Web-App auf dem Startbildschirm? Kopiere den Link und füge ihn dort ein: {trips}, Link-Symbol oben.
Tritt nur einmal bei, und zwar dort, wo du Globefolio nutzen wirst. Auf dem iPhone haben der Browser, ein im Chat geöffnetes Fenster und die App auf dem Startbildschirm jeweils eigene Daten, du wärst also doppelt dabei.
Globefolio auf den Startbildschirm legen
Über die App
Sprache`,
es: `planificación de viajes y recuerdos
Una aplicación para Android e iOS: mapa de los países visitados, planificación de viajes, vuelos, recuerdos con fotos y una Travel Card para compartir. Aún no está disponible en las tiendas.
Funciones
Privacidad
Contacto
¿Cuánto mundo conoces ya?
Globefolio es tu portafolio de viajes en el teléfono. Mira tu mundo, prepara el próximo viaje y guarda los recuerdos de los anteriores.
Próximamente para Android e iOS. Aún no está en las tiendas.
Elige con qué colorear el mapa
Borrar
Busca un país
Añadir
Esto es un ejemplo. Toca un país y empieza tu propio mapa.
{n}: quitado
«{n}» no aparece en este mapa simplificado.
El mapa está vacío.
Mapa del mundo con los países visitados, planeados y deseados
Indica desde dónde, adónde y cuándo. Recibirás una ruta sugerida.
Las paradas, las noches y los traslados se calculan en el propio teléfono, para viajes en avión o en coche.
Ajusta la propuesta
Añade, cambia o quita paradas, modifica el número de noches y agrega excursiones.
O crea la ruta a tu manera
Elige los lugares, arrástralos para ordenarlos y reparte las noches.
Una lista creada a partir del viaje
Lo que hay que preparar y meter en la maleta depende de adónde vayas.
Pantalla de la aplicación con el mapa de la ruta entre paradas
Pantalla de la aplicación con las paradas y el número de noches
Tus viajes en una sola tarjeta
Travel Card es una imagen con un mapa y cuatro cifras sobre tus viajes. Guárdala como publicación o historia, en claro o en oscuro.
Las estadísticas solo cuentan lo que ya ha ocurrido. Un billete para la próxima primavera no suma kilómetros.
Antes, durante y después del viaje
Invita a otros con un enlace
Se unen sin registrarse, solo con un apodo. Tú decides quién puede editar el viaje y quién solo verlo.
Apunta tus vuelos
Elige los aeropuertos y la distancia se calcula sola. Importa un hotel o un vuelo de Booking.com desde una captura o un PDF.
Guarda los recuerdos
La nota, la valoración y las fotos se quedan con el viaje al que pertenecen.
Río y Copacabana. ¡Valió la pena!
Otoño en Europa
Tus viajes se quedan en tu teléfono
Sin registro
La aplicación no te pide correo, contraseña ni nombre.
También sin conexión
El mapa, la planificación y los recuerdos funcionan sin conexión. Compartir, buscar vuelos y consultar tipos de cambio requiere internet.
Compartes solo lo que quieres
Al servidor solo llega el viaje que decidas compartir. Más detalles en la [política de privacidad].
Globefolio llegará pronto
Estamos preparando el lanzamiento en Google Play y App Store. Los enlaces de descarga aparecerán aquí. Hasta entonces, las funciones aún pueden cambiar.
¿Tienes una pregunta o una idea?
Escríbenos en [GitHub Issues]. Para consultas sobre datos personales, escribe a {mail}.
Denunciar contenido
Política de privacidad
Eliminación de datos
Código del sitio
Te han invitado a un viaje
Abre la invitación en la aplicación Globefolio. Allí confirmarás que quieres unirte y elegirás un apodo.
Abrir en Globefolio
¿No pasa nada? La aplicación no está instalada en este dispositivo. Instálala y vuelve a tocar el enlace.
Este enlace está incompleto. Pide que te lo envíen de nuevo.
Abrir en el navegador
¿Tienes Globefolio en la pantalla de inicio como aplicación web? Copia el enlace y pégalo allí: {trips}, icono de enlace arriba.
Únete solo una vez, donde vayas a usar Globefolio. En el iPhone, el navegador, una ventana abierta dentro de un chat y la aplicación de la pantalla de inicio guardan datos distintos, así que aparecerías dos veces en el viaje.
Poner Globefolio en la pantalla de inicio
Sobre la aplicación
Idioma`,
fr: `planification de voyages et souvenirs
Une application pour Android et iOS : carte des pays visités, planification de voyages, vols, souvenirs avec photos et Travel Card à partager. Pas encore disponible dans les stores.
Fonctions
Confidentialité
Contact
Que connaissez-vous déjà du monde ?
Globefolio est votre portfolio de voyage sur téléphone. Voyez votre monde, préparez le prochain voyage et gardez les souvenirs des précédents.
Bientôt sur Android et iOS. Pas encore disponible dans les stores.
Choisissez comment colorier la carte
Effacer
Chercher un pays
Ajouter
Ceci est un exemple. Touchez un pays pour commencer votre propre carte.
{n} : retiré
« {n} » ne figure pas sur cette carte simplifiée.
La carte est vide.
Carte du monde avec les pays visités, prévus et souhaités
Indiquez d’où, où et quand. Vous obtenez une proposition d’itinéraire.
Les étapes, les nuits et les trajets sont calculés sur votre téléphone, pour un voyage en avion ou en voiture.
Ajustez la proposition
Ajoutez, remplacez ou retirez des étapes, changez le nombre de nuits et ajoutez des excursions.
Ou composez votre propre itinéraire
Choisissez les lieux, faites-les glisser dans l’ordre et répartissez les nuits.
Une check-list issue du voyage
Ce qu’il faut prévoir et emporter dépend de votre destination.
Écran de l’application avec la carte de l’itinéraire entre les étapes
Écran de l’application avec les étapes et le nombre de nuits
Vos voyages sur une seule carte
La Travel Card est une image avec une carte du monde et quatre chiffres sur vos voyages. Enregistrez-la en publication ou en story, claire ou sombre.
Les statistiques ne comptent que ce qui a déjà eu lieu. Un billet pour le printemps prochain n’ajoute aucun kilomètre.
Avant, pendant et après le voyage
Invitez les autres avec un lien
Ils participent sans inscription, sous un simple pseudo. Vous décidez qui peut modifier le voyage et qui peut seulement le consulter.
Notez vos vols
Choisissez les aéroports, la distance se calcule toute seule. Importez un hôtel ou un vol Booking.com depuis une capture d’écran ou un PDF.
Gardez vos souvenirs
La note, l’évaluation et les photos restent avec le voyage auquel elles appartiennent.
Rio et Copacabana. Ça valait le coup !
L’Europe en automne
Vos voyages restent sur votre téléphone
Sans inscription
L’application ne demande ni e-mail, ni mot de passe, ni nom.
Même hors connexion
La carte, la planification et les souvenirs fonctionnent hors ligne. Le partage, la recherche de vols et les taux de change nécessitent internet.
Vous ne partagez que ce que vous voulez
Seul un voyage que vous décidez de partager est envoyé au serveur. Les détails figurent dans la [politique de confidentialité].
Globefolio arrive bientôt
Nous préparons la sortie sur Google Play et l’App Store. Les liens de téléchargement apparaîtront ici. D’ici là, les fonctions peuvent encore changer.
Une question ou une idée ?
Écrivez-nous via [GitHub Issues]. Pour toute question sur vos données personnelles, écrivez à {mail}.
Signaler un contenu
Politique de confidentialité
Suppression des données
Code source du site
On vous invite à un voyage
Ouvrez l’invitation dans l’application Globefolio. Vous y confirmerez votre participation et choisirez un pseudo.
Ouvrir dans Globefolio
Rien ne se passe ? L’application n’est pas installée sur cet appareil. Installez-la, puis touchez de nouveau le lien.
Ce lien est incomplet. Demandez qu’on vous le renvoie.
Ouvrir dans le navigateur
Globefolio est sur votre écran d’accueil en tant qu’application web ? Copiez le lien et collez-le dedans : {trips}, icône de lien en haut.
Rejoignez le voyage une seule fois, là où vous utiliserez Globefolio. Sur iPhone, le navigateur, une fenêtre ouverte dans une messagerie et l’application de l’écran d’accueil ont chacun leurs données : vous y seriez deux fois.
Mettre Globefolio sur l’écran d’accueil
À propos de l’application
Langue`,
it: `pianificazione di viaggi e ricordi
Un’app per Android e iOS: mappa dei Paesi visitati, pianificazione dei viaggi, voli, ricordi con foto e una Travel Card da condividere. Non ancora disponibile negli store.
Funzioni
Privacy
Contatti
Quanto mondo conosci già?
Globefolio è il tuo portfolio di viaggio sul telefono. Guardi il tuo mondo, prepari il prossimo viaggio e conservi i ricordi di quelli passati.
In arrivo per Android e iOS. Non è ancora negli store.
Scegli come colorare la mappa
Cancella
Cerca un Paese
Aggiungi
Questo è un esempio. Tocca un Paese e inizia la tua mappa.
{n}: rimosso
«{n}» non è presente su questa mappa semplificata.
La mappa è vuota.
Mappa del mondo con i Paesi visitati, in programma e desiderati
Indica da dove, verso dove e quando. Ricevi un itinerario suggerito.
Tappe, notti e spostamenti vengono calcolati sul telefono, per viaggi in aereo o in auto.
Modifica la proposta
Aggiungi, sostituisci o togli tappe, cambia il numero di notti e inserisci gite.
Oppure crea il percorso a modo tuo
Scegli i luoghi, trascinali nell’ordine giusto e distribuisci le notti.
Una checklist creata dal viaggio
Le cose da sistemare e da mettere in valigia dipendono da dove vai.
Schermata dell’app con la mappa del percorso tra le tappe
Schermata dell’app con le tappe e il numero di notti
I tuoi viaggi su una sola card
Travel Card è un’immagine con una mappa e quattro numeri sui tuoi viaggi. Salvala come post o storia, chiara o scura.
Le statistiche contano solo ciò che è già avvenuto. Un biglietto per la prossima primavera non aggiunge chilometri.
Prima, durante e dopo il viaggio
Invita gli altri con un link
Partecipano senza registrarsi, solo con un soprannome. Decidi tu chi può modificare il viaggio e chi può solo vederlo.
Registra i tuoi voli
Scegli gli aeroporti e la distanza si calcola da sola. Importa un hotel o un volo di Booking.com da uno screenshot o da un PDF.
Conserva i ricordi
Nota, valutazione e foto restano insieme al viaggio a cui appartengono.
Rio e Copacabana. Ne è valsa la pena!
Autunno in Europa
I tuoi viaggi restano sul tuo telefono
Senza registrazione
L’app non ti chiede e-mail, password o nome.
Anche senza connessione
Mappa, pianificazione e ricordi funzionano offline. Condivisione, ricerca voli e tassi di cambio richiedono internet.
Condividi solo ciò che vuoi
Al server arriva solo il viaggio che decidi di condividere. I dettagli sono nell’[informativa sulla privacy].
Globefolio sta arrivando
Stiamo lavorando all’uscita su Google Play e App Store. I link per il download compariranno qui. Fino ad allora le funzioni possono ancora cambiare.
Hai una domanda o un’idea?
Scrivici tramite [GitHub Issues]. Per domande sui dati personali scrivi a {mail}.
Segnala un contenuto
Informativa sulla privacy
Eliminazione dei dati
Sorgente del sito
Hai ricevuto un invito a un viaggio
Apri l’invito nell’app Globefolio. Lì confermi di voler partecipare e scegli un soprannome.
Apri in Globefolio
Non succede nulla? L’app non è installata su questo dispositivo. Installala e tocca di nuovo il link.
Questo link è incompleto. Chiedi di inviartelo di nuovo.
Apri nel browser
Hai Globefolio nella schermata Home come app web? Copia il link e incollalo lì: {trips}, icona del link in alto.
Unisciti una volta sola, dove userai Globefolio. Su iPhone il browser, una finestra aperta dentro una chat e l’app nella schermata Home hanno ciascuno i propri dati, quindi saresti nel viaggio due volte.
Metti Globefolio nella schermata Home
Informazioni sull’app
Lingua`,
pt: `planeamento de viagens e memórias
Uma aplicação para Android e iOS: mapa dos países visitados, planeamento de viagens, voos, memórias com fotografias e uma Travel Card para partilhar. Ainda não disponível nas lojas.
Funções
Privacidade
Contacto
Quanto do mundo já conheces?
O Globefolio é o teu portefólio de viagens no telemóvel. Vês o teu mundo, preparas a próxima viagem e guardas as memórias das anteriores.
Em breve para Android e iOS. Ainda não está nas lojas.
Escolhe como colorir o mapa
Limpar
Procura um país
Adicionar
Isto é um exemplo. Toca num país e começa o teu próprio mapa.
{n}: removido
«{n}» não aparece neste mapa simplificado.
O mapa está vazio.
Mapa do mundo com os países visitados, planeados e desejados
Indica de onde, para onde e quando. Recebes uma sugestão de rota.
As paragens, as noites e as deslocações são calculadas no telemóvel, para viagens de avião ou de carro.
Ajusta a sugestão
Adiciona, troca ou remove paragens, altera o número de noites e acrescenta excursões.
Ou cria a rota à tua maneira
Escolhe os locais, arrasta-os para os ordenar e distribui as noites.
Uma checklist criada a partir da viagem
O que há para tratar e pôr na mala depende do sítio para onde vais.
Ecrã da aplicação com o mapa da rota entre paragens
Ecrã da aplicação com as paragens e o número de noites
As tuas viagens num só cartão
A Travel Card é uma imagem com um mapa e quatro números sobre as tuas viagens. Guarda-a como publicação ou história, clara ou escura.
As estatísticas só contam o que já aconteceu. Um bilhete para a próxima primavera não acrescenta quilómetros.
Antes, durante e depois da viagem
Convida outras pessoas com uma ligação
Juntam-se sem registo, apenas com um nome à escolha. Tu decides quem pode editar a viagem e quem só a pode ver.
Regista os teus voos
Escolhe os aeroportos e a distância é calculada automaticamente. Importa um hotel ou voo da Booking.com a partir de uma captura de ecrã ou de um PDF.
Guarda as memórias
A nota, a avaliação e as fotografias ficam com a viagem a que pertencem.
Rio e Copacabana. Valeu mesmo a pena!
Outono na Europa
As tuas viagens ficam no teu telemóvel
Sem registo
A aplicação não te pede e-mail, palavra-passe nem nome.
Mesmo sem ligação
O mapa, o planeamento e as memórias funcionam offline. A partilha, a pesquisa de voos e as taxas de câmbio precisam de internet.
Partilhas só o que quiseres
Só chega ao servidor uma viagem que decidas partilhar. Os detalhes estão na [política de privacidade].
O Globefolio está a chegar
Estamos a preparar o lançamento no Google Play e na App Store. As ligações para descarregar vão aparecer aqui. Até lá, as funções ainda podem mudar.
Tens uma pergunta ou uma ideia?
Escreve-nos através do [GitHub Issues]. Perguntas sobre dados pessoais devem ser enviadas para {mail}.
Denunciar conteúdo
Política de privacidade
Eliminação de dados
Código do site
Convidaram-te para uma viagem
Abre o convite na aplicação Globefolio. Aí confirmas que queres participar e escolhes o nome que os outros vão ver.
Abrir no Globefolio
Não acontece nada? A aplicação não está instalada neste dispositivo. Instala-a e toca novamente na ligação.
Esta ligação está incompleta. Pede que a enviem novamente.
Abrir no navegador
Tens o Globefolio no ecrã principal como aplicação web? Copia a ligação e cola-a lá: {trips}, ícone de ligação no topo.
Junta-te só uma vez, onde vais usar o Globefolio. No iPhone, o navegador, uma janela aberta dentro de um chat e a aplicação no ecrã principal têm cada um os seus dados, por isso ficarias duas vezes na viagem.
Pôr o Globefolio no ecrã principal
Sobre a aplicação
Idioma`,
pl: `planowanie podróży i wspomnienia
Aplikacja na Androida i iOS: mapa odwiedzonych krajów, planowanie podróży, loty, wspomnienia ze zdjęciami i Travel Card do udostępniania. Jeszcze niedostępna w sklepach.
Funkcje
Prywatność
Kontakt
Ile świata już znasz?
Globefolio to podróżnicze portfolio w telefonie. Zobaczysz w nim swój świat, przygotujesz kolejną podróż i zachowasz wspomnienia z poprzednich.
Wkrótce na Androida i iOS. W sklepach jeszcze niedostępne.
Wybierz, jak pokolorować mapę
Wyczyść
Znajdź kraj
Dodaj
To jest przykład. Dotknij kraju i zacznij tworzyć własną mapę.
{n}: usunięto
Na tej uproszczonej mapie nie ma „{n}”.
Mapa jest pusta.
Mapa świata z zaznaczonymi krajami odwiedzonymi, planowanymi i wymarzonymi
Podaj skąd, dokąd i kiedy. Otrzymasz propozycję trasy.
Przystanki, noclegi i przejazdy są obliczane w telefonie, dla podróży samolotem lub samochodem.
Dopasuj propozycję
Dodaj, zamień lub usuń przystanki, zmień liczbę nocy i dołącz wycieczki.
Albo ułóż trasę po swojemu
Wybierz miejsca, przeciągnij je we właściwej kolejności i rozdziel noce.
Lista rzeczy powstaje z podróży
To, co trzeba załatwić i spakować, zależy od celu podróży.
Ekran aplikacji z mapą trasy między przystankami
Ekran aplikacji z przystankami i liczbą nocy
Twoje podróże na jednej karcie
Travel Card to obraz z mapą i czterema liczbami o twoich podróżach. Zapiszesz go jako post lub relację, w wersji jasnej albo ciemnej.
Statystyki obejmują tylko to, co już się odbyło. Bilet na przyszłą wiosnę nie doda kilometrów.
Przed podróżą, w trakcie i po niej
Zaproś innych linkiem
Dołączą bez rejestracji, tylko pod pseudonimem. Ty decydujesz, kto może edytować podróż, a kto tylko ją przeglądać.
Zapisuj loty
Wybierz lotniska, a odległość obliczy się sama. Hotel lub lot z Booking.com zaimportujesz ze zrzutu ekranu albo pliku PDF.
Zachowaj wspomnienia
Notatka, ocena i zdjęcia zostają przy podróży, której dotyczą.
Rio i Copacabana. Było warto!
Jesień w Europie
Twoje podróże zostają w twoim telefonie
Bez rejestracji
Aplikacja nie prosi o e-mail, hasło ani imię.
Także bez internetu
Mapa, planowanie i wspomnienia działają offline. Internetu wymagają udostępnianie, wyszukiwanie lotów i kursy walut.
Udostępniasz tylko to, co chcesz
Na serwer trafia tylko podróż, którą zdecydujesz się udostępnić. Szczegóły znajdziesz w [polityce prywatności].
Globefolio już wkrótce
Pracujemy nad wydaniem w Google Play i App Store. Linki do pobrania pojawią się tutaj. Do tego czasu funkcje mogą się jeszcze zmienić.
Masz pytanie lub pomysł?
Napisz do nas przez [GitHub Issues]. Pytania o dane osobowe kieruj na {mail}.
Zgłoś treść
Polityka prywatności
Usuwanie danych
Kod źródłowy strony
Ktoś zaprasza cię w podróż
Otwórz zaproszenie w aplikacji Globefolio. Tam potwierdzisz, że chcesz dołączyć, i wybierzesz pseudonim.
Otwórz w Globefolio
Nic się nie dzieje? Na tym urządzeniu nie ma aplikacji. Zainstaluj ją i ponownie dotknij linku.
Ten link jest niekompletny. Poproś o ponowne przesłanie.
Otwórz w przeglądarce
Masz Globefolio na ekranie głównym jako aplikację internetową? Skopiuj link i wklej go w niej: {trips}, ikona linku u góry.
Dołącz tylko raz, tam, gdzie będziesz używać Globefolio. Na iPhonie przeglądarka, okno otwarte w czacie i aplikacja na ekranie głównym mają osobne dane, więc byłbyś (byłabyś) w podróży dwa razy.
Dodaj Globefolio do ekranu głównego
O aplikacji
Język`,
sk: `plánovanie ciest a cestovateľské spomienky
Mobilná aplikácia pre Android a iOS: mapa navštívených krajín, plánovanie ciest, lety, spomienky s fotkami a Travel Card na zdieľanie. V obchodoch zatiaľ nie je dostupná.
Funkcie
Súkromie
Kontakt
Koľko sveta už poznáš?
Globefolio je cestovateľské portfólio do telefónu. Vidíš v ňom svoj svet, pripravíš ďalšiu cestu a necháš si spomienky na tie minulé.
Pripravujeme pre Android a iOS, v obchodoch zatiaľ nie je.
Čím chceš mapu vyfarbiť
Vymazať
Nájdi krajinu
Pridať
Toto je ukážka. Ťukni na krajinu a začni kresliť svoju mapu.
{n}: odobraté
„{n}“ na tejto zjednodušenej mape nie je.
Mapa je prázdna.
Mapa sveta s vyznačenými navštívenými, plánovanými a vysnívanými krajinami
Zadaj odkiaľ, kam a kedy. Dostaneš návrh trasy.
Zastávky, noci aj presuny sa vypočítajú priamo v telefóne, pre cestu lietadlom aj autom.
Návrh si upravíš
Zastávku pridáš, vymeníš alebo odoberieš, zmeníš počet nocí a doplníš výlety.
Alebo si trasu zložíš po svojom
Vyberieš miesta, potiahnutím ich zoradíš a rozdelíš medzi ne noci.
Zoznam vznikne z cesty
Čo treba vybaviť a zbaliť, vychádza z toho, kam ideš.
Obrazovka aplikácie s mapou trasy medzi zastávkami
Obrazovka aplikácie so zastávkami a počtom nocí
Tvoje cestovanie na jednej karte
Travel Card je obrázok s mapou a štyrmi číslami o tvojom cestovaní. Uložíš ho ako príspevok alebo story, svetlý aj tmavý.
Do štatistík sa počíta len to, čo sa už uskutočnilo. Letenka na budúcu jar kilometre nepridá.
Pred cestou, na ceste aj po nej
Pozvi ostatných odkazom
Pripoja sa bez registrácie, len pod prezývkou. Ty určíš, kto môže cestu upravovať a kto si ju len prezerá.
Zapíš lety
Vyberieš letiská a vzdialenosť sa dopočíta sama. Hotel aj letenku z Booking.com načítaš zo screenshotu alebo PDF.
Nechaj si spomienky
Poznámka, hodnotenie a fotky zostanú pri ceste, ku ktorej patria.
Rio a Copacabana. Stálo to za to!
Európa na jeseň
Tvoje cesty zostávajú v tvojom telefóne
Bez registrácie
Aplikácia od teba nechce e-mail, heslo ani meno.
Aj bez pripojenia
Mapa, plánovanie aj spomienky fungujú offline. Internet potrebuje zdieľanie, hľadanie leteniek a kurzy mien.
Zdieľaš len to, čo chceš
Na server ide len cesta, ktorú sa rozhodneš zdieľať. Podrobnosti sú v [zásadách ochrany súkromia].
Globefolio ešte len príde
Pracujeme na vydaní v Google Play a App Store. Odkazy na stiahnutie pribudnú tu. Funkcie sa dovtedy ešte môžu zmeniť.
Máš otázku alebo nápad?
Napíš nám cez [GitHub Issues]. Otázky k osobným údajom posielaj na {mail}.
Nahlásiť obsah
Zásady ochrany súkromia
Vymazanie údajov
Zdroj webu
Niekto ťa pozýva na cestu
Otvor pozvánku v aplikácii Globefolio. Tam potvrdíš, že sa chceš pripojiť, a zvolíš si prezývku.
Otvoriť v Globefolio
Nič sa nedeje? V tomto zariadení nie je aplikácia nainštalovaná. Nainštaluj ju a ťukni na odkaz znova.
Odkaz nie je celý. Nechaj si ho poslať znova.
Otvoriť v prehliadači
Máš Globefolio na ploche telefónu ako webovú aplikáciu? Skopíruj odkaz a vlož ho v nej: {trips}, ikona odkazu hore.
Pripoj sa iba raz, tam, kde budeš Globefolio používať. Prehliadač, okno otvorené v chate a aplikácia na ploche majú na iPhone každý svoje údaje, takže by si bol(a) v ceste dvakrát.
Dať Globefolio na plochu
O aplikácii
Jazyk`,
nl: `reizen plannen en herinneringen bewaren
Een app voor Android en iOS: kaart van bezochte landen, reisplanning, vluchten, herinneringen met foto’s en een Travel Card om te delen. Nog niet verkrijgbaar in de stores.
Functies
Privacy
Contact
Hoeveel van de wereld ken je al?
Globefolio is je reisportfolio op je telefoon. Je ziet je wereld, bereidt de volgende reis voor en bewaart de herinneringen aan eerdere reizen.
Binnenkort voor Android en iOS. Nog niet in de stores.
Kies waarmee je de kaart inkleurt
Wissen
Zoek een land
Toevoegen
Dit is een voorbeeld. Tik op een land en begin je eigen kaart.
{n}: verwijderd
‘{n}’ staat niet op deze vereenvoudigde kaart.
De kaart is leeg.
Wereldkaart met bezochte, geplande en gewenste landen
Vul in waarvandaan, waarheen en wanneer. Je krijgt een routevoorstel.
Stops, nachten en verplaatsingen worden op je telefoon berekend, voor reizen met het vliegtuig of de auto.
Pas het voorstel aan
Voeg stops toe, vervang of verwijder ze, wijzig het aantal nachten en plan dagtrips.
Of stel de route zelf samen
Kies de plaatsen, sleep ze in de juiste volgorde en verdeel de nachten.
Een checklist op basis van je reis
Wat je moet regelen en inpakken, hangt af van waar je heen gaat.
Appscherm met een kaart van de route tussen de stops
Appscherm met stops en het aantal nachten
Al je reizen op één kaart
Travel Card is een afbeelding met een wereldkaart en vier cijfers over je reizen. Bewaar hem als bericht of story, licht of donker.
De statistieken tellen alleen wat al is gebeurd. Een ticket voor volgend voorjaar levert nog geen kilometers op.
Voor, tijdens en na de reis
Nodig anderen uit met een link
Ze doen mee zonder registratie, alleen met een bijnaam. Jij bepaalt wie de reis mag bewerken en wie alleen mag kijken.
Leg je vluchten vast
Kies de luchthavens en de afstand wordt vanzelf berekend. Een hotel of vlucht van Booking.com importeer je uit een screenshot of pdf.
Bewaar de herinneringen
Je notitie, beoordeling en foto’s blijven bij de reis waar ze bij horen.
Rio en Copacabana. Zo de moeite waard!
Herfst in Europa
Je reizen blijven op je telefoon
Zonder registratie
De app vraagt niet om je e-mailadres, een wachtwoord of je naam.
Ook zonder internet
De kaart, planning en herinneringen werken offline. Voor delen, vluchten zoeken en wisselkoersen is internet nodig.
Je deelt alleen wat je wilt
Alleen een reis die je besluit te delen, gaat naar de server. Meer informatie staat in het [privacybeleid].
Globefolio komt eraan
We werken aan de release op Google Play en in de App Store. De downloadlinks verschijnen hier. Tot die tijd kunnen functies nog veranderen.
Heb je een vraag of idee?
Schrijf ons via [GitHub Issues]. Vragen over persoonsgegevens stuur je naar {mail}.
Inhoud melden
Privacybeleid
Gegevens verwijderen
Broncode van de site
Iemand nodigt je uit voor een reis
Open de uitnodiging in de Globefolio-app. Daar bevestig je dat je wilt meedoen en kies je een bijnaam.
Openen in Globefolio
Gebeurt er niets? De app is niet op dit apparaat geïnstalleerd. Installeer hem en tik opnieuw op de link.
Deze link is onvolledig. Vraag of iemand hem opnieuw stuurt.
Openen in de browser
Staat Globefolio als webapp op je beginscherm? Kopieer de link en plak hem daar: {trips}, het linkpictogram bovenaan.
Doe maar één keer mee, op de plek waar je Globefolio gaat gebruiken. Op de iPhone hebben de browser, een venster in een chat-app en de app op het beginscherm elk eigen gegevens, dus je zou dubbel op de reis staan.
Globefolio op het beginscherm zetten
Over de app
Taal`,
ru: `планирование поездок и воспоминания
Приложение для Android и iOS: карта посещённых стран, планирование поездок, перелёты, воспоминания с фотографиями и Travel Card, которой можно поделиться. В магазинах приложений пока недоступно.
Возможности
Конфиденциальность
Контакты
Сколько мира вы уже знаете?
Globefolio — портфолио путешествий в вашем телефоне. Смотрите на свой мир, готовьте следующую поездку и храните воспоминания о прошлых.
Скоро для Android и iOS. В магазинах приложений пока нет.
Выберите, чем закрасить карту
Очистить
Найти страну
Добавить
Это пример. Нажмите на страну и начните свою карту.
{n}: убрано
«{n}» нет на этой упрощённой карте.
Карта пуста.
Карта мира с посещёнными, запланированными и желанными странами
Укажите откуда, куда и когда. Вы получите готовый вариант маршрута.
Остановки, ночёвки и переезды рассчитываются прямо в телефоне, для поездки самолётом или на машине.
Измените предложенный вариант
Добавляйте, меняйте и убирайте остановки, выбирайте число ночей и дополняйте маршрут экскурсиями.
Или составьте маршрут по-своему
Выберите места, перетащите их в нужном порядке и распределите ночи.
Чек-лист на основе поездки
Что оформить и что взять с собой, зависит от того, куда вы едете.
Экран приложения с картой маршрута между остановками
Экран приложения с остановками и числом ночей
Ваши путешествия на одной карточке
Travel Card — это изображение с картой и четырьмя числами о ваших путешествиях. Сохраните его как публикацию или историю, в светлом или тёмном варианте.
В статистику входит только то, что уже состоялось. Билет на следующую весну километров не добавит.
До поездки, в пути и после неё
Пригласите других по ссылке
Они присоединятся без регистрации, просто под псевдонимом. Вы решаете, кто может изменять поездку, а кто только просматривать.
Записывайте перелёты
Выберите аэропорты, и расстояние рассчитается само. Отель или перелёт с Booking.com можно импортировать из скриншота или PDF.
Сохраняйте воспоминания
Заметка, оценка и фотографии остаются в той поездке, к которой относятся.
Рио и Копакабана. Оно того стоило!
Осень в Европе
Ваши поездки остаются в вашем телефоне
Без регистрации
Приложение не просит ни почту, ни пароль, ни имя.
Даже без интернета
Карта, планирование и воспоминания работают офлайн. Интернет нужен для совместного доступа, поиска авиабилетов и курсов валют.
Вы делитесь только тем, чем хотите
На сервер попадает только та поездка, которой вы решите поделиться. Подробности — в [политике конфиденциальности].
Globefolio скоро выйдет
Мы готовим выпуск в Google Play и App Store. Ссылки для скачивания появятся здесь. До этого времени функции ещё могут измениться.
Есть вопрос или идея?
Напишите нам через [GitHub Issues]. Вопросы о персональных данных присылайте на {mail}.
Пожаловаться на контент
Политика конфиденциальности
Удаление данных
Исходный код сайта
Вас приглашают в поездку
Откройте приглашение в приложении Globefolio. Там вы подтвердите участие и выберете псевдоним.
Открыть в Globefolio
Ничего не происходит? Приложение не установлено на этом устройстве. Установите его и нажмите на ссылку ещё раз.
Ссылка неполная. Попросите отправить её ещё раз.
Открыть в браузере
Globefolio добавлено на экран «Домой» как веб-приложение? Скопируйте ссылку и вставьте её там: {trips}, значок ссылки вверху.
Присоединяйтесь один раз — там, где будете пользоваться Globefolio. На iPhone у браузера, у окна внутри чата и у приложения на экране «Домой» свои отдельные данные, поэтому вы окажетесь в поездке дважды.
Добавить Globefolio на экран «Домой»
О приложении
Язык`,
tr: `seyahat planlama ve anılar
Android ve iOS için bir uygulama: gezilen ülkelerin haritası, seyahat planlama, uçuşlar, fotoğraflı anılar ve paylaşılabilir Travel Card. Henüz mağazalarda değil.
Özellikler
Gizlilik
İletişim
Dünyanın ne kadarını tanıyorsun?
Globefolio, telefonundaki seyahat portfolyon. Dünyanı gör, bir sonraki seyahatini hazırla ve geçmiş seyahatlerinin anılarını sakla.
Yakında Android ve iOS’ta. Henüz mağazalarda değil.
Haritayı neyle boyayacağını seç
Temizle
Ülke bul
Ekle
Bu bir örnek. Bir ülkeye dokun ve kendi haritanı oluşturmaya başla.
{n}: kaldırıldı
“{n}” bu basitleştirilmiş haritada yok.
Harita boş.
Gezilen, planlanan ve istek listesindeki ülkeleri gösteren dünya haritası
Nereden, nereye ve ne zaman olduğunu yaz. Önerilen rotayı al.
Duraklar, geceler ve ulaşım, uçakla veya arabayla yapılan seyahatler için doğrudan telefonunda hesaplanır.
Öneriyi düzenle
Durak ekle, değiştir veya çıkar, gece sayısını ayarla ve günübirlik geziler ekle.
Ya da rotayı kendin oluştur
Yerleri seç, sürükleyerek sırala ve geceleri aralarında paylaştır.
Seyahatinden oluşan kontrol listesi
Neleri halledip yanına alacağın, nereye gittiğine göre belirlenir.
Duraklar arasındaki rotanın haritasını gösteren uygulama ekranı
Durakları ve gece sayısını gösteren uygulama ekranı
Seyahatlerin tek bir kartta
Travel Card, bir harita ve seyahatlerine dair dört sayı içeren bir görseldir. Gönderi veya hikâye olarak, açık ya da koyu kaydedebilirsin.
İstatistiklere yalnızca gerçekleşenler girer. Gelecek bahar için alınan bilet kilometre eklemez.
Seyahatten önce, seyahatte ve sonrasında
Başkalarını bağlantıyla davet et
Kayıt olmadan, yalnızca bir takma adla katılırlar. Seyahati kimin düzenleyebileceğine, kimin yalnızca görüntüleyebileceğine sen karar verirsin.
Uçuşlarını kaydet
Havalimanlarını seç, mesafe kendiliğinden hesaplansın. Booking.com otelini veya uçuşunu ekran görüntüsünden ya da PDF’den içe aktar.
Anılarını sakla
Notun, puanın ve fotoğrafların ait olduğu seyahatte kalır.
Rio ve Copacabana. Kesinlikle değdi!
Avrupa’da sonbahar
Seyahatlerin telefonunda kalır
Kayıt yok
Uygulama senden e-posta, şifre veya ad istemez.
İnternetsiz de çalışır
Harita, planlama ve anılar çevrimdışı çalışır. Paylaşım, uçuş arama ve döviz kurları için internet gerekir.
Yalnızca istediğini paylaşırsın
Sunucuya yalnızca paylaşmaya karar verdiğin seyahat gider. Ayrıntılar için: [gizlilik politikası].
Globefolio yolda
Google Play ve App Store’da yayınlanmak üzere çalışıyoruz. İndirme bağlantıları burada yer alacak. O zamana kadar özellikler değişebilir.
Sorun veya fikrin mi var?
Bize [GitHub Issues] üzerinden yaz. Kişisel verilerle ilgili sorular için: {mail}.
İçerik bildir
Gizlilik politikası
Veri silme
Sitenin kaynak kodu
Bir seyahate davet edildin
Daveti Globefolio uygulamasında aç. Orada katılmak istediğini onaylayıp bir takma ad seçersin.
Globefolio’da aç
Hiçbir şey olmuyor mu? Uygulama bu cihazda yüklü değil. Yükle ve bağlantıya tekrar dokun.
Bu bağlantı eksik. Yeniden gönderilmesini iste.
Tarayıcıda aç
Globefolio ana ekranında web uygulaması olarak mı duruyor? Bağlantıyı kopyala ve oraya yapıştır: {trips}, üstteki bağlantı simgesi.
Yalnızca bir kez, Globefolio’yu kullanacağın yerde katıl. iPhone’da tarayıcının, sohbet içinde açılan pencerenin ve ana ekrandaki uygulamanın verileri ayrıdır; bu yüzden seyahatte iki kez görünürsün.
Globefolio’yu ana ekrana ekle
Uygulama hakkında
Dil`,
ja: `旅行計画と旅の思い出
Android・iOS向けアプリ。訪れた国の地図、旅行計画、フライト、写真付きの思い出、共有できるTravel Card。ストアではまだ公開されていません。
機能
プライバシー
お問い合わせ
世界をどれだけ知っていますか？
Globefolioは、スマートフォンで持ち歩く旅のポートフォリオ。自分の世界を眺め、次の旅を準備し、これまでの旅の思い出を残せます。
Android・iOS向けに準備中です。ストアではまだ公開されていません。
地図を塗る項目を選択
消去
国を検索
追加
これはサンプルです。国をタップして、自分の地図を作りましょう。
{n}：削除しました
「{n}」はこの簡略地図にはありません。
地図は空です。
訪問済み、予定、行きたい国を示した世界地図
出発地、行き先、日程を入力すると、ルートを提案します。
立ち寄り先、宿泊数、移動はスマートフォン上で計算されます。飛行機の旅にも車の旅にも対応します。
提案を調整する
立ち寄り先の追加、変更、削除や、宿泊数の変更、日帰り旅行の追加ができます。
自分でルートを組み立てる
場所を選び、ドラッグで並べ替えて、宿泊数を割り振ります。
旅行から作られるリスト
手配することや持ち物は、行き先に合わせて用意されます。
立ち寄り先を結ぶルートの地図を表示したアプリ画面
立ち寄り先と宿泊数を表示したアプリ画面
あなたの旅を1枚のカードに
Travel Cardは、地図と旅の4つの数字をまとめた画像です。投稿用またはストーリー用に、ライトとダークのどちらでも保存できます。
統計に含まれるのは、すでに終えた旅やフライトだけです。来春の航空券で距離が増えることはありません。
旅の前も、旅の間も、旅のあとも
リンクで仲間を招待
登録は不要で、ニックネームだけで参加できます。編集できる人と閲覧だけの人は、あなたが決めます。
フライトを記録
空港を選ぶと、距離は自動で計算されます。Booking.comのホテルや航空券は、スクリーンショットやPDFから取り込めます。
思い出を残す
メモ、評価、写真は、その旅と一緒に残ります。
リオとコパカバーナ。行ってよかった！
秋のヨーロッパ
旅の記録は、あなたのスマートフォンに
登録不要
メールアドレス、パスワード、名前の入力は求めません。
オフラインでも
地図、計画、思い出はオフラインで使えます。共有、航空券の検索、為替レートにはインターネット接続が必要です。
共有するのは、選んだものだけ
サーバーに送られるのは、あなたが共有すると決めた旅行だけです。詳しくは[プライバシーポリシー]をご覧ください。
Globefolioはまもなく登場
Google PlayとApp Storeでの公開に向けて準備しています。ダウンロードリンクはここに掲載します。公開までに機能が変わる場合があります。
ご質問やアイデアはありますか？
[GitHub Issues]からお知らせください。個人データに関するお問い合わせは{mail}までお願いします。
コンテンツを報告
プライバシーポリシー
データの削除
サイトのソース
旅行に招待されました
Globefolioアプリで招待を開いてください。参加を確認し、ニックネームを選べます。
Globefolioで開く
何も起こりませんか？この端末にはアプリがインストールされていません。インストールしてから、もう一度リンクをタップしてください。
このリンクは不完全です。もう一度送ってもらってください。
ブラウザで開く
Globefolioをウェブアプリとしてホーム画面に追加していますか？リンクをコピーして、アプリの「{trips}」上部にあるリンクアイコンから貼り付けてください。
参加は一度だけ、Globefolioを使う場所で行ってください。iPhoneではブラウザ、チャット内で開いた画面、ホーム画面のアプリのデータが別々なので、旅行に二重に表示されてしまいます。
Globefolioをホーム画面に追加
アプリについて
言語`,
zh: `行程规划与旅行回忆
适用于 Android 和 iOS 的应用：去过的国家地图、行程规划、航班、带照片的回忆，以及可分享的 Travel Card。尚未在应用商店上架。
功能
隐私
联系我们
你已经认识了多少世界？
Globefolio 是手机里的旅行档案。看看你的世界，准备下一次旅行，留住过往旅途的回忆。
即将登陆 Android 和 iOS，目前尚未在应用商店上架。
选择地图的填色方式
清空
查找国家
添加
这是示例。点按一个国家，开始绘制你自己的地图。
{n}：已移除
这张简化地图上没有“{n}”。
地图是空的。
标出已去过、已计划和心愿国家的世界地图
输入从哪里出发、去哪里、什么时候，即可获得建议路线。
停留地点、住宿晚数和交通都直接在手机上计算，飞机和自驾行程均适用。
调整建议路线
添加、更换或移除停留地点，修改住宿晚数，还可以加入一日游。
或者按自己的方式安排
选择地点，拖动排序，再分配住宿晚数。
根据行程生成清单
需要办理和携带的物品，取决于你要去哪里。
显示各停留地点之间路线地图的应用界面
显示停留地点和住宿晚数的应用界面
一张卡片，展现你的旅行
Travel Card 是一张图片，包含一幅地图和四个旅行数字。可保存为帖子或快拍尺寸，浅色深色均可。
统计只计算已经发生的行程。明年春天的机票不会提前增加里程。
旅行前、旅途中和旅行后
用链接邀请同伴
无需注册，只用昵称即可加入。谁可以编辑行程、谁只能查看，由你决定。
记录航班
选择机场，距离会自动计算。Booking.com 的酒店和机票可从截图或 PDF 导入。
留住回忆
笔记、评分和照片都会保存在对应的行程中。
里约和科帕卡巴纳，太值得了！
秋日欧洲
你的行程留在你的手机里
无需注册
应用不会索取你的邮箱、密码或姓名。
离线也能用
地图、规划和回忆均可离线使用。分享、机票搜索和汇率需要联网。
只分享你想分享的
只有你决定分享的行程才会上传到服务器。详情请参阅[隐私政策]。
Globefolio 即将推出
我们正在准备在 Google Play 和 App Store 上架。下载链接会显示在这里。在此之前，功能仍可能调整。
有问题或想法？
请通过 [GitHub Issues] 告诉我们。有关个人数据的问题，请发送至 {mail}。
举报内容
隐私政策
删除数据
网站源代码
有人邀请你加入行程
请在 Globefolio 应用中打开邀请。你可以在那里确认加入并选择昵称。
在 Globefolio 中打开
没有反应？此设备尚未安装该应用。请安装后再次点按链接。
此链接不完整。请让对方重新发送。
在浏览器中打开
已将 Globefolio 作为网页应用添加到主屏幕？请复制链接，然后在应用的“{trips}”页面点按顶部的链接图标并粘贴。
请只在您将使用 Globefolio 的地方加入一次。在 iPhone 上，浏览器、聊天应用内打开的窗口和主屏幕上的应用各自保存数据，否则您会在行程中出现两次。
将 Globefolio 添加到主屏幕
关于应用
语言`,
ko: `여행 계획과 여행의 추억
Android와 iOS용 앱입니다. 방문한 나라 지도, 여행 계획, 항공편, 사진이 담긴 추억, 공유할 수 있는 Travel Card를 제공합니다. 아직 스토어에 출시되지 않았습니다.
기능
개인정보
문의
세계를 얼마나 알고 있나요?
Globefolio는 휴대전화에 담는 여행 포트폴리오입니다. 나의 세계를 살펴보고, 다음 여행을 준비하고, 지난 여행의 추억을 간직하세요.
Android와 iOS용으로 준비 중이며, 아직 스토어에 출시되지 않았습니다.
지도에 칠할 항목 선택
지우기
나라 찾기
추가
예시 지도입니다. 나라를 눌러 나만의 지도를 만들어 보세요.
{n}: 삭제됨
이 간략한 지도에는 ‘{n}’ 항목이 없습니다.
지도가 비어 있습니다.
방문한 나라, 예정된 나라, 가고 싶은 나라가 표시된 세계 지도
출발지와 목적지, 날짜를 입력하면 경로를 제안해 드려요.
경유지, 숙박 일수, 이동은 휴대전화에서 바로 계산됩니다. 비행기 여행과 자동차 여행 모두 가능합니다.
제안을 원하는 대로 수정
경유지를 추가하거나 바꾸거나 빼고, 숙박 일수를 조정하고, 당일 여행을 더하세요.
직접 경로 만들기
장소를 고르고, 끌어서 순서를 정한 다음, 숙박 일수를 나누세요.
여행에 맞춰 만들어지는 체크리스트
준비할 일과 챙길 물건은 목적지에 따라 정해집니다.
경유지를 잇는 경로 지도가 있는 앱 화면
경유지와 숙박 일수가 표시된 앱 화면
나의 여행을 카드 한 장에
Travel Card는 지도와 여행에 관한 네 가지 숫자를 담은 이미지입니다. 게시물이나 스토리용으로, 밝거나 어둡게 저장할 수 있습니다.
통계에는 이미 다녀온 여행만 포함됩니다. 내년 봄 항공권은 이동 거리에 더해지지 않습니다.
여행 전에도, 여행 중에도, 여행 후에도
링크로 함께할 사람 초대
가입 없이 닉네임만으로 참여합니다. 누가 여행을 편집하고 누가 보기만 할지 직접 정하세요.
항공편 기록
공항을 고르면 거리가 자동으로 계산됩니다. Booking.com 호텔과 항공권은 스크린샷이나 PDF에서 가져올 수 있습니다.
추억 간직하기
메모, 평점, 사진이 해당 여행에 함께 남습니다.
리우와 코파카바나. 정말 가길 잘했어요!
유럽의 가을
내 여행은 내 휴대전화에 남습니다
가입 불필요
앱은 이메일, 비밀번호, 이름을 요구하지 않습니다.
오프라인에서도
지도, 계획, 추억은 오프라인에서 작동합니다. 공유, 항공권 검색, 환율에는 인터넷이 필요합니다.
원하는 것만 공유
공유하기로 선택한 여행만 서버로 전송됩니다. 자세한 내용은 [개인정보 처리방침]에서 확인하세요.
Globefolio가 곧 찾아옵니다
Google Play와 App Store 출시를 준비하고 있습니다. 다운로드 링크는 이곳에 추가됩니다. 그 전까지 기능이 변경될 수 있습니다.
질문이나 아이디어가 있나요?
[GitHub Issues]로 알려 주세요. 개인정보 관련 문의는 {mail}로 보내 주세요.
콘텐츠 신고
개인정보 처리방침
데이터 삭제
사이트 소스 코드
여행에 초대받았습니다
Globefolio 앱에서 초대를 여세요. 앱에서 참여를 확인하고 닉네임을 정할 수 있습니다.
Globefolio에서 열기
아무 일도 일어나지 않나요? 이 기기에 앱이 설치되어 있지 않습니다. 설치한 다음 링크를 다시 누르세요.
링크가 완전하지 않습니다. 다시 보내 달라고 요청하세요.
브라우저에서 열기
Globefolio를 웹 앱으로 홈 화면에 추가했나요? 링크를 복사한 다음 앱의 ‘{trips}’ 상단에 있는 링크 아이콘을 눌러 붙여넣으세요.
Globefolio를 사용할 곳에서 한 번만 참여하세요. iPhone에서는 브라우저, 채팅 앱 안에서 열린 창, 홈 화면의 앱이 데이터를 따로 저장하므로 여행에 두 번 표시됩니다.
Globefolio를 홈 화면에 추가
앱 소개
언어`,
};

export const names = {
  en: "English", cs: "Čeština", de: "Deutsch", es: "Español", fr: "Français", it: "Italiano", pt: "Português",
  pl: "Polski", sk: "Slovenčina", nl: "Nederlands", ru: "Русский", tr: "Türkçe", ja: "日本語", zh: "简体中文", ko: "한국어",
};

export const texts = Object.fromEntries(Object.entries(raw).map(([lang, block]) => {
  const lines = block.split("\n");
  if (lines.length !== keys.length || lines.some((l) => !l.trim())) {
    throw new Error(`${lang}: ${lines.length} lines, expected ${keys.length}`);
  }
  return [lang, Object.fromEntries(keys.map((k, i) => [k, lines[i]]))];
}));
