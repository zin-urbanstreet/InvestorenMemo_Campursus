# Campus Elgg · Cockpit-Hub

> **Vertraulich** — Drei zielgruppenspezifische Cockpits für CHF 45 Mio. Mischnutzungsareal in Elgg ZH

Statische HTML-Cockpits für die zielgruppenspezifische Investorenansprache. Folgt dem Schweizer Best-Practice-Strukturleitfaden mit Core-Plus-Positionierung.

## Drei Cockpits

| Cockpit | Zielgruppe | URL-Pfad |
|---|---|---|
| **Hub** (Startseite) | Übersicht für autorisierten Empfängerkreis | `/` (index.html) |
| **Investoren-Cockpit** | Mezzanine-Investoren, Family Offices, PKs | `/investor.html` |
| **Bank-Cockpit** | Finanzierende Bank (Senior Debt CHF 30 Mio.) | `/bank.html` |
| **Bridge-Capital-Cockpit** | Bridge-Capital-Investoren (Mezz CHF 15 Mio.) | `/bridge.html` |

**Wichtig:** Bank- und Bridge-Cockpits sind **standalone** und haben **keine Rückverlinkung** zum Hub — können also auch alleine an Banken/Investoren weitergegeben werden.

## Projekt-Eckdaten

| Kennzahl | Wert |
|---|---|
| Gesamtinvestition Etappe 1 | CHF 45 Mio. |
| Eigenkapital (Mezzanine) | CHF 15 Mio. |
| Senior Debt | CHF 30 Mio. |
| LTC | 66.7 % |
| **Strategische Positionierung** | **Core-Plus Schweiz** |
| Mezzanine-Struktur | 5 % PIK · 12 Mt. · Pflichtwandlung |
| Status | Baubewilligt |

## Strategische Positionierung: Core-Plus

| Strategie | Equity IRR | YoC | MOIC |
|---|---:|---:|---:|
| Core | 4–7 % | 4.0–4.5 % | 1.5–1.8x |
| **Core-Plus** ✓ | **6–10 %** | **4.5–5.5 %** | **1.7–2.1x** |
| Value-Add | 12–18 % | 6.0–7.0 % | 1.8–2.2x |
| Opportunistic | 18–25 % | 7.5–9.0 % | 2.0–3.0x |

Campus Elgg (Basis-Szenario): Equity IRR 6.5 %, YoC 3.86 %, MOIC 2.03x → passt sauber in Core-Plus.

## Träger

- **Bauherr:** Tetris AG
- **Projektentwicklung & Architektur:** Urbanstreet Development AG, Küsnacht ZH

## GitHub Pages Deployment

```bash
git init && git add . && git commit -m "Campus Elgg Cockpit Hub initial"
git remote add origin https://github.com/USERNAME/campus-elgg-cockpit.git
git push -u origin main
```

Settings → Pages → Deploy from branch (main). URLs:
- Hub: `https://USERNAME.github.io/campus-elgg-cockpit/`
- Investoren: `.../investor.html`
- Bank: `.../bank.html`
- Bridge-Capital: `.../bridge.html`

## Struktur

```
campus-elgg-cockpit/
├── index.html              # Hub mit Verlinkung zu allen 3 Cockpits
├── investor.html           # Investoren-Cockpit (vollumfänglich, mit Szenario-Switcher)
├── bank.html               # Bank-Cockpit (standalone, kein Back-Link, grüner Akzent)
├── bridge.html             # Bridge-Capital-Cockpit (standalone, kein Back-Link, terracotta)
├── assets/
│   ├── style.css           # Swiss-Editorial-Design
│   └── cockpit.js          # Interaktiver Szenario-Switcher
├── docs/
│   ├── Campus_Elgg_Investoren_Memo.docx     # 12 Kapitel
│   ├── Campus_Elgg_Investoren_Memo.xlsx     # 16 Reiter · 346 Formeln
│   └── Campus_Elgg_Pitch_Deck.pptx          # 13 Folien
└── README.md
```

## Investorenkontakt

**Patrick Hüppi**  
dipl. Arch. ETH/SIA · Exec. MBA HSG  
Urbanstreet Development AG  
Gustav-Siber-Weg 4 · 8700 Küsnacht  
M. +41 79 422 29 22 · T. +41 44 268 18 10  
[zin@urbanstreet.ch](mailto:zin@urbanstreet.ch)

---

© 2026 Tetris AG · Urbanstreet Development AG · Vertraulich
