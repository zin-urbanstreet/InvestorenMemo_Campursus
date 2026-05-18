# Campus Elgg · Investoren-Cockpit

> **Vertraulich** — Investoren-Memorandum für CHF 45 Mio. Mischnutzungsareal in Elgg ZH

Ein statisches HTML-Cockpit für die Investorenansprache der Mezzanine-Brücke CHF 15 Mio. Folgt dem Schweizer Best-Practice-Strukturleitfaden für Investoren-Memos.

## Projekt-Eckdaten

| Kennzahl | Wert |
|---|---|
| Gesamtinvestition Etappe 1 | CHF 45 Mio. |
| Eigenkapital (Mezzanine) | CHF 15 Mio. |
| Senior Debt | CHF 30 Mio. |
| LTC | 66.7 % |
| Mezzanine-Struktur | 5 % PIK · 12 Mt. · Pflichtwandlung |
| Status | Baubewilligt |

## Träger

- **Bauherr:** Tetris AG
- **Projektentwicklung & Architektur:** Urbanstreet Development AG, Küsnacht ZH

## Lokal ansehen

```bash
# Einfach index.html im Browser öffnen
open index.html
# Oder mit einem lokalen Webserver:
python3 -m http.server 8000
# → http://localhost:8000
```

## GitHub Pages Deployment

```bash
# Repository erstellen
git init
git add .
git commit -m "Campus Elgg Cockpit initial"
git branch -M main
git remote add origin https://github.com/USERNAME/campus-elgg-cockpit.git
git push -u origin main
```

Danach in den GitHub-Repository-Einstellungen unter **Settings → Pages**:
- Source: **Deploy from a branch**
- Branch: **main** / **/(root)**

Das Cockpit ist anschliessend unter `https://USERNAME.github.io/campus-elgg-cockpit/` erreichbar.

## Struktur

```
campus-elgg-cockpit/
├── index.html              # Hauptseite mit allen Sektionen
├── assets/
│   ├── style.css           # Swiss-Editorial-Design (Navy/Gold)
│   └── cockpit.js          # Interaktiver Szenario-Switcher
├── docs/
│   ├── Campus_Elgg_Investoren_Memo.docx     # Word-Memo (12 Kapitel)
│   ├── Campus_Elgg_Investoren_Memo.xlsx     # Excel-Modell (13 Reiter)
│   └── Campus_Elgg_Pitch_Deck.pptx          # PowerPoint (folgt)
└── README.md
```

## Features

- **Interaktiver Szenario-Switcher** — Konservativ / Basis / Optimistisch (Mietzins-Variationen)
- **Live-KPI-Berechnung** — Werte aktualisieren sich automatisch bei Szenarienwechsel
- **Sensitivitäts-Matrix** — Project IRR × Baukosten × Exit-Cap
- **Mezzanine-Wasserfall** — Visualisierung Investor-Cashflow
- **Risiko-Karten** — Strukturiert nach Risikoart mit Mitigation
- **Download-Bereich** — Direkter Zugriff auf alle Memo-Dokumente
- **Print-optimiert** — Druckbare CSS-Layouts für PDF-Export
- **Responsive** — Funktioniert auf Desktop, Tablet und Mobile

## Investorenkontakt

**Patrick Hüppi**  
dipl. Arch. ETH/SIA · Exec. MBA HSG  
Urbanstreet Development AG  
Gustav-Siber-Weg 4 · 8700 Küsnacht  
M. +41 79 422 29 22 · T. +41 44 268 18 10  
[zin@urbanstreet.ch](mailto:zin@urbanstreet.ch)

## Vertraulichkeitshinweis

Dieses Cockpit enthält vertrauliche Informationen und ist ausschliesslich für den berechtigten Empfängerkreis bestimmt. Eine Weitergabe an Dritte oder Veröffentlichung bedarf der schriftlichen Zustimmung der Bauherrschaft. Werte beruhen auf Annahmen und sind nicht garantiert.

---

© 2026 Tetris AG · Urbanstreet Development AG
