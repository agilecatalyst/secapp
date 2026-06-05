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

Om het leerproces dynamisch te maken, kent de applicatie drie typen interactieve uitdagingen:

### Type A: De Code Auditor (Bug Hunt)
*   **Gameplay:** De speler krijgt een kwetsbaar code-fragment te zien.
*   **Interactie:** De speler moet met de muis **klikken op de specifieke regel(s) of woorden** in de code die de kwetsbaarheid veroorzaken (bijv. de regel waar een query-string direct aan elkaar wordt geplakt met gebruikersinvoer).
*   **Doel:** Ontwikkelen van een "security-oog" tijdens code reviews.

### Type B: De Mitigatie-Puzzel (Code Fix)
*   **Gameplay:** Een kwetsbaar code-patroon wordt getoond. De speler krijgt een aantal mogelijke patches (code-fragmenten) voorgelegd.
*   **Interactie:** De speler selecteert de meest veilige en correcte OWASP-remediatie (bijv. het kiezen van `bcrypt.hash()` met de juiste salt-rounds of het correct ontsnappen van HTML-output).

### Type C: De Design Detective (Threat Modeling)
*   **Gameplay:** De speler leest een scenario over een applicatie-architectuur of data-flow (bijv. *"Een mobiele app praat met een REST-API en stuurt het JWT-token mee in de URL query parameter..."*).
*   **Interactie:** De speler identificeert de specifieke ontwerpfout, koppelt deze aan een ASVS-eis, en selecteert de juiste architecturale oplossing.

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
*   **Leaderboard:** De top 10 scores worden lokaal in de browser opgeslagen, samen met behaalde titels (bijv. *"Injection Slayer"* voor foutloze SQL-invoertests of *"Threat Modeler"* voor L3-succes).

---

## 4. Technische Architectuur

*   **Data Layer:** Centraal opgesplitste JSON-databases per niveau en traject:
    *   `leerdoelen_*.json`: Bevat de trainingsobjectieven, gecategoriseerd per OWASP Top 10 / ASVS en moeilijkheidsgraad.
    *   `vragen_*.json`: Bevat de quizvragen, codefragmenten en metadata.
*   **Schema Validatie:** Een Python test-script (`validate_schema.py`) valideert de structuur en relaties van de JSON-bestanden.
*   **Frontend Engine:** Een statische single-page webapp (`index.html`, `app.js`, `index.css`, `renderers.js`, `sound.js`, `utils.js`) met een premium, glassmorphic dark-theme geoptimaliseerd voor code-visualisatie en interactieve selecties.
