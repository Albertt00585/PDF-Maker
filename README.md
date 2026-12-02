# Ordonare Poze DigiRX

Ordonare automata a pozelor radiologice DigiRX (aplicatie Electron pentru Windows).

## Instalare
Descarca `OrdonarePozeDigiRX-Setup-x.y.z.exe` din [Releases](../../releases/latest) si ruleaza-l.
Aplicatia instalata verifica singura la pornire daca exista o versiune noua si se actualizeaza.

## Dezvoltare
```
npm install
npm start        # porneste aplicatia local
npm run dist     # construieste installerul in dist/ (fara publicare)
```

## Cum publici o versiune noua
1. Faci modificarile (de obicei in `index.html`).
2. Cresti versiunea si creezi tag-ul: `npm version patch` (1.0.0 -> 1.0.1)
3. Trimiti pe GitHub: `git push --follow-tags`

GitHub Actions construieste installerul si il publica in Releases.
Calculatoarele care au aplicatia instalata primesc actualizarea la urmatoarea pornire.
