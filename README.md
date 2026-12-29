# travel-os-site

Veřejný statický web aplikace **Globefolio** (dříve Travel OS): landing page, `/privacy`, `/delete-account` a `/email-confirmed`. Název repozitáře a URL zůstávají `travel-os-site`. Čisté HTML/CSS bez frameworku, bez buildu, bez cookies a analytiky.

Samostatný projekt – neobsahuje kód aplikace ani submodul.

## Struktura
- `index.html` – landing page
- `privacy/index.html` – zásady ochrany soukromí (správce Ludvík Peikert)
- `share/`, `report/` – jediné stránky se skriptem; skript je v `assets/<stránka>.js`, protože CSP v `<meta>` inline skripty nepovoluje
- `assets/` – CSS, ikona aplikace, písmo Nunito Sans (SIL OFL, viz `assets/OFL.txt`)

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
