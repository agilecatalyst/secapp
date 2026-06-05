# SecApp: Application & LLM Security Training Webapp

*Laatste aanpassing: 5 juni 2026 door Prima Maat (Initiële opzet README.md & Uitbreiding)*

Welkom bij **SecApp**! Dit project is een interactieve, gamified trainingswebapp ontworpen voor ontwikkelaars om hun vaardigheden op het gebied van applicatiebeveiliging (AppSec) en LLM Security (Large Language Model beveiliging) te testen en te trainen.

De applicatie is gebaseerd op erkende security-standaarden en control-frameworks zoals de OWASP Top 10, OWASP ASVS en de OWASP Top 10 voor LLM Applications.

---

## 📂 Projectstructuur

Het project bestaat uit de volgende kerncomponenten:

*   **`index.html`** – De statische structuur en interface van de trainingswebapp.
*   **`index.css`** – Het premium design system met een glassmorphism-thema, CSS-glow-orbs en soepele schermtransities.
*   **`app.js`** – De core game-engine die de spel-state, timers, database-inlaadlogica en navigatie beheert.
*   **`renderers.js`** – Bevat de code voor het tonen van de verschillende vraagtypes in de UI (MCQ, Detective, Bronnenonderzoek, Tijdlijn).
*   **`sound.js`** – De audio-synthesizer die dynamische geluiden genereert via de Web Audio API.
*   **`utils.js`** – Algemene helperfuncties (zoals HTML-escaping en array-shuffling).
*   **`data/`** – De directory met de gesplitste JSON-databases (opgesplitst op niveau/traject voor makkelijk onderhoud):
    *   `leerdoelen_l1.json`, `_l2.json`, `_l3.json` en `_llm.json` (leerdoelen per niveau).
    *   `vragen_l1.json`, `_l2.json`, `_l3.json` en `_llm.json` (quizvragen per niveau).
*   **`validate_schema.py`** – Het Python-validatiescript dat de referentiële integriteit en schema-eisen van de 8 JSON-bestanden controleert.
*   **`ARCHITECTURE.md`** – Technische documentatie van de architectuur en de specifieke richtlijnen voor database-uitbreidingen.
*   **`QUESTIONS_MATRIX.md`** – Een handig, up-to-date tabeloverzicht van alle 118 actieve vragen in de database gekoppeld aan hun specifieke leerdoelen.
*   **`REQUIREMENTS.md`** – De functionele en niet-functionele vereisten van de SecApp applicatie.

---

## 🚀 Aan de Slag

### 1. De Lokale Ontwikkelserver Starten
Omdat de browser de JSON-bestanden via `fetch` inlaadt, blokkeren moderne browsers dit wegens CORS-restricties als je `index.html` direct via het bestandssysteem (`file://`) opent. 

Start daarom een lokale HTTP-server in de projectmap:
```bash
python3 -m http.server 8080
```
Open vervolgens [http://localhost:8080](http://localhost:8080) in je browser.

### 2. Databases Valideren
Als je nieuwe leerdoelen of vragen toevoegt aan de bestanden in `data/`, kun je de integriteit en syntactische correctheid controleren met het Python-script:
```bash
python3 validate_schema.py
```

---

## ⚙️ Spelregels & Scoreberekening

Elke speelsessie bestaat uit 10 vragen. De score beloont zowel de moeilijkheidsgraad als de snelheid van de speler:

$$\text{Score} = (100 \times \text{Niveau Multiplier}) + \text{Tijdsbonus}$$

*   **Niveau Multiplier:** L1 = $1.0\times$ | L2 = $1.5\times$ | L3 = $2.0\times$ | LLM = $1.2\times$.
*   **Tijdsbonus:** Maximaal 300 punten per vraag, lineair dalend naar 0 naarmate de timer van 30 seconden verstrijkt: $\max(0, (30 - t) \times 10)$.

De top 10 scores worden opgeslagen in het lokale Leaderboard via `localStorage`.
