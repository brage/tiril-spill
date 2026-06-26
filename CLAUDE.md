# Tiril-Verden

Et nettleserbasert kle-på-spill for barn, inspirert av Avatar World (Pazu Games). Kjører offline som Progressive Web App.

## Filstruktur

```
tiril-spill/
├── index.html        # App-skall (HTML-struktur)
├── style.css         # All CSS
├── game.js           # All spillogikk (tegning, lyd, navigasjon)
├── manifest.json     # PWA-manifest
├── sw.js             # Service Worker (offline-støtte)
├── icons/
│   ├── icon-192.png  # PWA-ikon 192×192
│   └── icon-512.png  # PWA-ikon 512×512
└── svg/
    ├── neighborhood.svg  # Nabolagsscene
    ├── room1.svg         # Stuen
    ├── room2.svg         # Kjøkkenet
    ├── room3.svg         # Prinsessesoverom
    ├── room4.svg         # Lekerommet
    └── room5.svg         # Magisk rom
```

## Utvikling

Åpne `index.html` direkte i nettleser — ingen byggsteg eller server nødvendig.

For PWA-funksjoner (service worker, installasjon) trengs HTTPS eller `localhost`. Enkleste løsning:

```bash
npx serve .
# eller
python3 -m http.server 8080
```

## Arkitektur

**Tre skjermtilstander** styrt av `state`-objektet i `game.js`:
- `select` — velg dukke (Tiril / Maja / Nora)
- `neighborhood` — nabolag med 5 klikkbare hus + kle-på-panel
- `room` — romvisning (én SVG per hus)

**Karaktertegning** skjer i SVG via `drawChar(el, dollIndex, outfit)`. Dukken er sammensatt av lag i riktig rekkefølge:
1. `hairBack` (bakre hår)
2. `bodyParts` (ører, kropp, armer, hode-sirkel)
3. `topCloth` / `botCloth` (klær)
4. `shoes` (sko)
5. `face` (øyne, bryn, munn, kinn)
6. `hat` (hatter)
7. `hairFront` (pannelugg)

**Avatar World-proporsjon**: Hodet er r=53 i en 150×215 viewBox (71% av bredden) — ekte chibi-stil.

**Lyd**: Web Audio API, alle lyder syntetisert (ingen lydfiler).

## PWA

- Service Worker cacher alle statiske filer ved install
- Støtter offline-spilling etter første lasting
- Vises som standalone-app (uten nettleser-UI) ved installasjon
- Tema: #E91E63 (rosa)
