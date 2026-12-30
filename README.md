# travel-os-site

Veřejný statický web aplikace **Globefolio** (dříve Travel OS): landing page, `/privacy`, `/delete-account` a `/email-confirmed`. Název repozitáře a URL zůstávají `travel-os-site`. Čisté HTML/CSS bez frameworku, bez buildu, bez cookies a analytiky.

Samostatný projekt – neobsahuje kód aplikace ani submodul.

## Struktura
- `index.html` – landing page
- `privacy/index.html` – zásady ochrany soukromí (správce Ludvík Peikert), česky; `privacy/en/` a `delete-account/en/` jsou anglické překlady. **Změna českého textu patří ve stejném commitu i do angličtiny**, včetně data úpravy. Ostatní jazyky odkazují na angličtinu
- `index.html`, `share/`, `report/` – jediné stránky se skriptem; skript je v `assets/` (`home.js`, `lang.js`, `share.js`, `report.js`), protože CSP v `<meta>` inline skripty nepovoluje
- `index.html` a `cs/`, `en/`, … `ko/` – úvodní stránka v 15 jazycích aplikace. **Generují se**, needituj je ručně: texty jsou v `tools/texts.mjs`, šablona v `tools/build.mjs`, příkaz `node tools/build.mjs ../TravelOS/app` (mapa a názvy zemí z dat aplikace, popisky z jejích ARB souborů). Adresa bez jazyka přesměruje podle prohlížeče (`assets/lang.js`), nic si nepamatuje
- `assets/share-texts.js` – texty pozvánky, taky generované
- `assets/img/` – výřezy ze snímků aplikace (`store_assets_draft/android` v repu aplikace)
- `assets/` – CSS, ikona aplikace, písmo Nunito Sans (SIL OFL, viz `assets/OFL.txt`)

- `app/` – webová verze aplikace (zkušební). **Hotové sestavení, needituj ručně**; vzniká v repu aplikace podle `docs/WEB_BUILD.md`, celá složka se nahrazuje najednou

## Lokálně
```bash
python -m http.server 8000   # nebo: npx serve .
```

## GitHub Pages
Settings → Pages → Source: *Deploy from a branch* → `main` / `/ (root)`.
URL: https://ludvap.github.io/travel-os-site/

Workflow nepoužíváme: deploy z větve je nejjednodušší a nic navíc nevyžaduje.

## Před vydáním aplikace
- doplnit odkazy na Google Play / App Store,
- případně nechat právně ověřit základ pro e-mail pozvaného a mezinárodní předávání (viz docs/DECISIONS.md v repu aplikace),
- případně vlastní doména (soubor `CNAME`).

## Po změně CSS nebo skriptu
Zvyš číslo `V` v `tools/build.mjs` a `?v=` u odkazů v ručně psaných stránkách (`share/`, `report/`, `privacy/`, `delete-account/`, `email-confirmed/`) i v odkazu na `share-texts.js`. GitHub Pages soubory nechává v mezipaměti deset minut a nová stránka se starým stylem vypadá rozbitě.
