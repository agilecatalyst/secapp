# SecApp: Architectuur & Vragenmatrix

*Laatste aanpassing: 5 juni 2026 door Prima Maat (Toegevoegd: Secure by Design, OAuth 2.1, Crypto, Custom Crypto & Agentic Development Security)*

Dit document beschrijft de technische architectuur van **SecApp** en biedt een overzicht van de huidige leertrajecten, leerdoelen (inclusief Secure by Design, OAuth 2.1, Crypto Best Practices, het verbod op Custom Cryptografie, en Agentic Development Security) en bijbehorende vragen in de database. Dit dient als blauwdruk voor toekomstige uitbreidingen.

---

## 1. Technische Architectuur

SecApp is ontworpen als een lichtgewicht, serverloze (statische) webapplicatie. Dit garandeert maximale compatibiliteit, snelle laadtijden en eenvoudige lokale hosting.

```mermaid
graph TD
    A[index.html] <--> B[index.css]
    A --> C[app.js]
    A --> H[sound.js]
    A --> I[renderers.js]
    A --> J[utils.js]
    C -->|Fetch| D[data/leerdoelen_*.json]
    C -->|Fetch| E[data/vragen_*.json]
    C <--> F[localStorage]
    G[validate_schema.py] -->|Valideert| D
    G -->|Valideert| E
```

### A. Frontend (Presentation Layer)
De client-side code is modulair verdeeld over vier scripts om het onderhoud te vereenvoudigen (KISS):
*   **`index.html`**: Bevat de statische paginastructuur van de drie hoofdschermen (Welcome, Game en Game Over).
*   **`index.css`**: Bevat het visuele design. Dit is een modern dark-theme gebaseerd op glassmorphism (`backdrop-filter`) met vloeiende CSS-glow-orbs en geanimeerde transitie-states.
*   **`app.js`**: Bevat de game-state controller, timer-logica, score-animatie en database-inlaadlogica.
*   **`renderers.js`**: Bouwt dynamisch de UI (workspace) op basis van het actieve vraagtype (`meerkeuze`, `bronnenonderzoek`, `detective`, `tijdlijn`).
*   **`sound.js`**: Genereert dynamische geluidseffecten (bliepjes, succes- en faal-akkoorden) via de *Web Audio API*.
*   **`utils.js`**: Bevat algemene utility-functies zoals HTML-escaping (`escapeHtml`) en array-shuffling (`shuffleArray`).

### B. Data Layer (JSON NoSQL in data/)
De database is opgesplitst per niveau (L1, L2, L3) en per traject (LLM) om het onderhoud te vereenvoudigen:
*   **`data/leerdoelen_*.json`**: De catalogus van AppSec- en LLM-doelen, opgedeeld per niveau of traject (`leerdoelen_l1.json`, `_l2.json`, `_l3.json`, `_llm.json`).
*   **`data/vragen_*.json`**: De database met vragen, opgedeeld per niveau of traject. Elke vraag is via `doelId` gekoppeld aan een leerdoel.

### C. Tooling & Kwaliteitsbewaking
*   **`validate_schema.py`**: Een Python-testscript dat de JSON-databases controleert op syntaxfouten, missende velden, ongeldige vraagtypes en referentiële integriteit (bestaat het gekoppelde `doelId` wel?).

### Optioneel feedback-veld: `uitleg`
Vragen van alle types **kunnen** een `uitleg`-string bevatten. `renderers.js` en `handleTimeout()` in `app.js` tonen dit via `feedbackExplanation()` in `utils.js`. Detective-vragen vereisen `uitleg` (schema); overige types vallen terug op generieke tekst als `uitleg` ontbreekt.

---

## 2. Game Engine Logica & Vraagtypes

De game-engine selecteert bij de start van een sessie 10 willekeurige vragen die voldoen aan de gekozen filters (Traject en Niveau). De app ondersteunt vier interactieve vraagtypes:

1.  **Meerkeuze (`meerkeuze`)**: Standaard theorietests met 4 opties.
2.  **Bronnenonderzoek (`bronnenonderzoek`)**: Toont een document of codefragment (bijv. een HTTP-header) en vraagt om een kritische evaluatie daarvan.
3.  **Detective/Code Auditor (`detective`)**: De speler krijgt een code-editor te zien en moet op de specifieke regel klikken die de kwetsbaarheid bevat.
4.  **Tijdlijn (`tijdlijn`)**: De speler moet stappen in een mitigatie- of herstelprocedure in de juiste volgorde slepen (of verplaatsen met pijltjes).

### Scoreberekening
De score beloont correctheid en snelheid:

$$\text{Score} = (100 \times \text{Niveau Multiplier}) + \text{Tijdsbonus}$$

*   **Multiplier**: L1 = $1.0\times$ | L2 = $1.5\times$ | L3 = $2.0\times$ (of LLM = $1.2\times$).
*   **Tijdsbonus**: Maximaal 300 punten per vraag, lineair dalend naar 0 naarmate de timer van 30 seconden verstrijkt: $\max(0, (30 - t) \times 10)$.

---
## 3. Vragenmatrix (Huidige Database)

De actuele status en details van alle 118 vragen in de database zijn ondergebracht in een apart bestand ter vereenvoudiging van het onderhoud:

👉 Zie de complete **[QUESTIONS_MATRIX.md](file:///Users/dirkverstraete/Documents/secapp/QUESTIONS_MATRIX.md)** voor het volledige overzicht.

-----

## 4. Richtlijnen voor Database-Uitbreiding

Wanneer we nieuwe vragen willen toevoegen om de variatie en replayability te vergroten, moeten we de volgende regels in acht nemen:

### A. Koppeling aan Leerdoelen
Elke nieuwe vraag moet een uniek `id` krijgen (bijv. `Q-SEC-L2-01b` of `Q-SEC-L2-11`) en via `doelId` worden gekoppeld aan een bestaand doel. Voeg de vraag toe aan het bijbehorende bestand in de map `data/` (bijvoorbeeld `vragen_l2.json` voor een L2 AppSec vraag of `vragen_llm.json` voor een LLM-vraag).

### B. Formaat per Vraagtype

#### 1. Detective (Code Auditor)
De string in `text` bevat het codefragment. De kwetsbare regel **moet** omsloten zijn met vierkante haken `[...]`.
```json
{
  "id": "Q-SEC-L2-01b",
  "doelId": "SEC-L2-01",
  "type": "detective",
  "vraag": "Klik op de kwetsbare query in deze Java code:",
  "text": "public void run(String val) {\n    [String q = \"SELECT * FROM logs WHERE msg = '\" + val + \"'\"];\n    stmt.execute(q);\n}",
  "correct": ["String q = \"SELECT * FROM logs WHERE msg = '\" + val + \"'\""],
  "uitleg": "Uitleg waarom dit kwetsbaar is..."
}
```

#### 2. Tijdlijn
De array `items` moet in de **exact correcte chronologische volgorde** worden gespecificeerd in de JSON. De game-engine shuffelt deze automatisch bij het inladen.
```json
{
  "id": "Q-SEC-L3-03b",
  "doelId": "SEC-L3-03",
  "type": "tijdlijn",
  "vraag": "Zet de stappen in de juiste volgorde:",
  "items": [
    "Stap 1 (Eerst)",
    "Stap 2 (Midden)",
    "Stap 3 (Laatst)"
  ],
  "uitleg": "Optioneel: wordt getoond na beantwoorden en bij time-out."
}
```

#### 3. Meerkeuze & Bronnenonderzoek
Voeg waar mogelijk een `uitleg` toe voor rijkere feedback. Detective vereist `uitleg`; overige types niet.

### C. Validatie Uitvoeren
Voer na elke wijziging in de JSON-bestanden de Python-validator uit in de terminal:
```bash
python validate_schema.py
```
Dit voorkomt CORS-fouten of runtime crashes in de browser bij ontbrekende of foutief getagde velden.
