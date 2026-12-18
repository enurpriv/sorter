# Sorter 🧪🔩

**Adresse:** https://enurpriv.github.io/sorter/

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
- Valg i menyen: lyd av/på, og tegn på fargene (hjelper hvis to farger er vanskelige å skille).

## Filer
| Fil | Hva den er |
| --- | --- |
| `index.html` | Hele spillet: brettmaker, løser, tegning, animasjon, lyd og temaer |
| `manifest.json` | Navn, farge og ikon når spillet installeres som app |
| `sw.js` | Gjør at spillet kan installeres og spilles uten internett |
| `icon-192.png`, `icon-512.png` | App-ikonet |

## Status
Første versjon, ferdig og spillbar. Kan installeres som app på mobilen.

Del av Runes programsamling – se startsiden https://enurpriv.github.io
