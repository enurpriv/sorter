# Sorter 🧪🔩

**Adresse:** https://enurpriv.github.io/sorter/

**Delekopi (til andre):** https://sorter.enurr.workers.dev

## Hva programmet gjør
Et rolig sorteringsspill med to varianter i samme app:

- **🧪 Flasker:** hell farget væske mellom flasker til hver flaske har bare én farge. Flasken vippes, væsken renner over, og fulle flasker får kork.
- **🔩 Muttere:** skru fargede muttere mellom bolter. Mutterne snurrer når de skrus av og på.

Reglene er de samme: en farge kan bare legges oppå den samme fargen, eller i en tom flaske. Det er plass til fire i hver.

- **Alle brett kan løses:** maskinen blander fargene og løser brettet selv før du får det.
- **Blir litt vanskeligere etter hvert:** fra 3 farger og 5 flasker på nivå 1 til 12 farger og lite ledig plass fra nivå 28. Hvert 5. nivå etter 10 er et rolig pustebrett.
- **12 stemninger:** solskinn, sirkus, skog, skattegrotte, kjærlighet, stormnatt, spøkelsesslott, julenatt, verdensrommet, havbunnen, høstkveld og nordlys.
- **Ingen stress:** ingen klokke. «Angre» så mange ganger du vil, «På nytt» starter brettet fra begynnelsen, «Hint» viser et lurt trekk, og «➕» gir én ekstra tom flaske per brett.
- I menyen kan du gå tilbake ett eller tre nivåer, velge nivå, lage et nytt brett på samme nivå, eller starte på nytt med helt nye brett. Spillet husker hvor du var i hver variant.
- **Norsk og svensk:** flaggene bytter språk, også midt i et brett, og valget huskes. Adressen med `#sv` eller `#no` bakerst åpner rett på språket.
- **💬 Gi tilbakemelding** nederst i «?»-vinduet: feil, forslag, ros eller annet, med valgfri e-post. Sendes til en egen mottaker og blir en sak i et privat repo. Ingenting fra spillet følger med.
- Valg i menyen: lyd av/på, og tegn på fargene (hjelper hvis to farger er vanskelige å skille).

## Filer
| Fil | Hva den er |
| --- | --- |
| `index.html` | Hele spillet: brettmaker, løser, tegning, animasjon, lyd og temaer |
| `sprak.js` | Den svenske teksten og språkvalget. Ny norsk tekst må også inn her |
| `verktoy/sprak-test.js` | Prøver begge språk i en nettleser |
| `verktoy/enfil.py` | Samler spillet i én fil til den private prøvesiden |
| `manifest.json` | Navn, farge og ikon når spillet installeres som app |
| `sw.js` | Gjør at spillet kan installeres og spilles uten internett |
| `icon-192.png`, `icon-512.png` | App-ikonet |
| `.github/workflows/del-cloudflare.yml` | Lager delekopien og legger den ut på Cloudflare av seg selv ved hver fletting |

## Status
Versjon 2.0 (2.1.2027): hele spillet på norsk og svensk.

Versjon 1.7 (2.1.2027): hjelpevinduet er bredere på PC, og fanene går over flere linjer, så alle er synlige på både PC og mobil.

Versjon 1.6 (1.1.2027): ny hjelpefane «Vis på TV», som forklarer hvordan skjermen vises på TV fra telefon og nettbrett.

Versjon 1.5 (30.12.2026): ny hjelpefane «Hvem står bak?», med lenke til Enurs verksted.

Versjon 1.4 (30.12.2026): «Hvem har laget dette?» nederst i hjelpefanen «Personvern».

Versjon 1.3 (29.12.2026): 👍 tommel opp ved siden av tilbakemeldingsknappen under «?». Bare programnavnet sendes, og nettleseren husker at den er gitt.

**Versjon 2.0** (står nederst i hjelpevinduet under den gule «?»-knappen). Tallet økes ved hver endring som legges ut.

Ferdig og spillbar. Kan installeres som app på mobilen.

25.12.2026: Versjon 1.0 – gul «?»-knapp oppe til høyre med hjelp i fire faner (slik spiller du, knapper og meny, hva går det ut på, tips), signaturen «Et Enur-spill» med versjon, og automatisk delekopi på Cloudflare uten spor av GitHub.

27.12.2026: Versjon 1.2 – knapp for tilbakemelding nederst i «?»-vinduet, og ny hjelpefane «Personvern». «Skjønner!» er fjernet, for ✕ gjør det samme.

Del av Runes programsamling – se startsiden https://enurpriv.github.io

## Besøkstelling (fra versjon 1.1)
Bare delekopien teller besøk, med Cloudflare Web Analytics (sidevisninger, land og type enhet, ikke hvem).
Jobben `.github/workflows/del-cloudflare.yml` setter inn kodelinjen og et avsnitt under «Personvern» i hjelpen der `index.html` har merkene `telling-hjelp` og `telling-kode`.
Adressen på GitHub teller ingenting. Tom `TELLEKODE` i jobben slår tellingen av.
