# Requirements & Functional Specs: SecApp (OWASP Training)

Welkom bij **SecApp**! Dit document beschrijft de functionele specificaties en requirements van de interactieve, gamified webapplicatie om software-engineers te trainen tot Application Security (AppSec) experts. 

De leerdoelen en vragen in deze applicatie zijn uitsluitend gebaseerd op officiële **OWASP**-standaarden (OWASP Top 10, ASVS en de Proactive Controls) en omvatten de mainstay development stack (Java, Python, SQL, TypeScript, JavaScript en Node.js).

---

## 1. Doelgroep & Leerniveaus (Scaffolding)

De training is opgedeeld in drie moeilijkheidsgraden om developers stapsgewijs te begeleiden naar het expert-niveau:

*   **L1: Junior (AppSec Bewustzijn)**
    *   *Focus:* Herkennen en benoemen van fundamentele kwetsbaarheden uit de OWASP Top 10.
    *   *Talen:* Hoofdzakelijk eenvoudige concepten in SQL, JavaScript en Python.
    *   *Doel:* Basisconcepten begrijpen (bijv. wat is het verschil tussen authenticatie en autorisatie).
*   **L2: Medior (Secure Coding Practitioner)**
    *   *Focus:* Implementeren van specifieke mitigatiestrategieën en het herkennen van misconfiguraties in APIs of frameworks.
    *   *Talen:* Node.js/TypeScript, Python, Java en SQL.
    *   *Doel:* Kwetsbare code-patronen actief kunnen corrigeren (bijv. SQL Parameterization of CORS-configuraties).
*   **L3: Senior / Expert (Security Architect & Threat Modeler)**
    *   *Focus:* Evalueren van software-architecturen op basis van de OWASP ASVS (Application Security Verification Standard) en het toepassen van cryptografische standaarden.
    *   *Talen:* Complexere Node.js/TypeScript, Java en Python configuraties.
    *   *Doel:* Ontwerpen van veilige systemen en het spotten van design-flaws (*Insecure Design*).

---

## 2. Interactieve Vraagtypes (De Spelelementen)

Om het leerproces dynamisch te maken, kent de applicatie **vier** interactieve vraagtypes. De JSON-waarde in `type` staat tussen haakjes.

### Type 1: Meerkeuze (`meerkeuze`)
*   **Gameplay:** Standaard theorietest met vier antwoordopties.
*   **Interactie:** De speler kiest één antwoord.
*   **Doel:** Fundamentele concepten en definities toetsen (OWASP Top 10, ASVS, Proactive Controls).
*   **JSON-velden:** `opties` (array), `correct` (index), optioneel `uitleg`.

### Type 2: Bronnenonderzoek (`bronnenonderzoek`)
*   **Gameplay:** De speler analyseert een bronartefact (HTTP-header, logfragment, configuratie, token-payload).
*   **Interactie:** Meerkeuze naast het bronmateriaal — identificeer de misconfiguratie of het risico.
*   **Doel:** Realistische auditvaardigheden (headers, JWT, SAML, OAuth-flows, CSP).
*   **JSON-velden:** `bron_type`, `bron_content`, `opties`, `correct`, optioneel `uitleg`.

### Type 3: Code Auditor / Detective (`detective`)
*   **Gameplay:** De speler krijgt een code-fragment in een editor-achtige weergave.
*   **Interactie:** Klik op de regel met de kwetsbaarheid (gemarkeerd met `[...]` in de JSON `text`).
*   **Doel:** Ontwikkelen van een "security-oog" tijdens code reviews.
*   **JSON-velden:** `text`, `correct` (array van strings), `uitleg` (verplicht).

### Type 4: Tijdlijn (`tijdlijn`)
*   **Gameplay:** De speler ordent stappen in de juiste chronologische volgorde.
*   **Interactie:** Slepen of pijltjes (▲/▼), gevolgd door bevestigen.
*   **Doel:** Procesmatig inzicht (incident response, sleutelrotatie, OAuth PKCE, mitigatieketens).
*   **JSON-velden:** `items` (array in correcte volgorde; de engine shuffelt bij weergave), optioneel `uitleg`.

### Feedback via `uitleg`
Elke vraag **kan** een optioneel `uitleg`-veld bevatten. De renderers tonen dit bij correct én incorrect antwoord (en bij time-out). Ontbreekt `uitleg`, dan wordt een generieke fallback getoond. Detective-vragen vereisen `uitleg` (schema-validatie).

> **Historische nota:** Eerdere versies van dit document verwezen naar drie conceptuele types (Mitigatie-Puzzel, Design Detective). Die zijn in de huidige implementatie verwerkt in de vier types hierboven — mitigatie-keuzes vallen onder `meerkeuze`/`bronnenonderzoek`, threat-modeling onder `bronnenonderzoek` en `tijdlijn`.

---

## 2b. Leertrajecten

Naast de drie AppSec-niveaus (L1/L2/L3) bestaat een apart **LLM Security**-traject (`path: llm`) met vragen gekoppeld aan `leerdoelen_llm.json`. Dit traject heeft geen aparte niveau-selector in de UI; alle LLM-vragen worden gebruikt.

---

## 3. Scoreberekening & Gamificatie

Elke speelsessie bestaat uit een serie van 10 dynamische vragen passend bij het gekozen niveau (L1, L2, of L3).

$$\text{Score} = (\text{Basis-punten} \times \text{Niveau-Multiplier}) + \text{Tijdsbonus}$$

*   **Basis-punten:** 100 punten bij een correct antwoord. 0 punten bij een fout antwoord.
*   **Niveau-Multiplier:**
    *   `L1` (Junior) = $1.0\times$
    *   `L2` (Medior) = $1.5\times$
    *   `L3` (Senior) = $2.0\times$
*   **Tijdsbonus:**
    *   Elke vraag heeft een limiet van 30 seconden.
    *   Bij een correct antwoord binnen $t$ seconden krijgt de speler:
        $$\text{Tijdsbonus} = \max\left(0, (30 - t) \times 10\right)$$
*   **Niveau-Multiplier (LLM-traject):** `LLM` = $1.2\times$ (vast, ongeacht subniveau in de data).
*   **Leaderboard:** De top 10 scores worden lokaal in de browser opgeslagen, samen met behaalde titels (bijv. *"Injection Slayer"* voor foutloze SQL-invoertests of *"Threat Modeler"* voor L3-succes).

---

## 4. Technische Architectuur

*   **Data Layer:** Centraal opgesplitste JSON-databases per niveau en traject:
    *   `leerdoelen_*.json`: Bevat de trainingsobjectieven, gecategoriseerd per OWASP Top 10 / ASVS en moeilijkheidsgraad.
    *   `vragen_*.json`: Bevat de quizvragen, codefragmenten en metadata.
*   **Schema Validatie:** Een Python test-script (`validate_schema.py`) valideert de structuur en relaties van de JSON-bestanden.
*   **Frontend Engine:** Een statische single-page webapp (`index.html`, `app.js`, `index.css`, `renderers.js`, `sound.js`, `utils.js`) met een premium, glassmorphic dark-theme geoptimaliseerd voor code-visualisatie en interactieve selecties.
