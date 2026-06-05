# Walkthrough: SecApp Database Splitsing, Refactoring & Uitbreiding

*Laatste aanpassing: 5 juni 2026 door Prima Maat (Gekopieerd & Git Initialisatie voltooid)*

We hebben de trainingswebapp **SecApp** succesvol klaargemaakt voor de toekomst door de databases te splitsen en te modulariseren, de code KISS en robuust op te splitsen in 4 JavaScript-bestanden, en de training uit te breiden met **24 nieuwe vragen** over **Secure by Design**, **OAuth 2.1**, **Crypto (met de focus op 'Don't roll your own crypto')** en **Agentic Development Security (OWASP Top 10 voor Agents)**.

Het project is nu volledig gepersisteerd in een eigen Git-repository: [secapp](file:///Users/dirkverstraete/Documents/secapp).

---

## Gerealiseerde Wijzigingen

### 1. Database Modularisatie & Opsplitsing
De databases zijn verdeeld in 8 afzonderlijke JSON-bestanden in de nieuwe map [data/](file:///Users/dirkverstraete/Documents/secapp/data):
*   **Leerdoelen (47 in totaal, waarvan 7 nieuw):**
    *   [leerdoelen_l1.json](file:///Users/dirkverstraete/Documents/secapp/data/leerdoelen_l1.json) – 11 leerdoelen voor Niveau L1 (inclusief Secure by Design).
    *   [leerdoelen_l2.json](file:///Users/dirkverstraete/Documents/secapp/data/leerdoelen_l2.json) – 12 leerdoelen voor Niveau L2 (inclusief OAuth flows en Crypto).
    *   [leerdoelen_l3.json](file:///Users/dirkverstraete/Documents/secapp/data/leerdoelen_l3.json) – 12 leerdoelen voor Niveau L3 (inclusief OAuth 2.1 en Custom Crypto).
    *   [leerdoelen_llm.json](file:///Users/dirkverstraete/Documents/secapp/data/leerdoelen_llm.json) – 12 leerdoelen voor het LLM Security traject (inclusief Agentic Development Security).
*   **Vragen (106 in totaal na coverage-follow-up; oorspronkelijk 104 + 24 nieuw in eerste ronde):**
    *   [vragen_l1.json](file:///Users/dirkverstraete/Documents/secapp/data/vragen_l1.json) – 26 vragen behorende bij L1 (incl. `Q-SEC-L1-04b`).
    *   [vragen_l2.json](file:///Users/dirkverstraete/Documents/secapp/data/vragen_l2.json) – 28 vragen behorende bij L2.
    *   [vragen_l3.json](file:///Users/dirkverstraete/Documents/secapp/data/vragen_l3.json) – 29 vragen behorende bij L3 (incl. `Q-SEC-L3-05b`).
    *   [vragen_llm.json](file:///Users/dirkverstraete/Documents/secapp/data/vragen_llm.json) – 24 vragen behorende bij het LLM-traject (inclusief 4 nieuwe Agentic Security vragen).

### 2. Client-side Code Modularisatie (KISS)
De voorheen monolithische `app.js` is opgesplitst in 4 heldere en functioneel gescheiden scripts:
*   [utils.js](file:///Users/dirkverstraete/Documents/secapp/utils.js) – Algemene utility-functies (`escapeHtml` en `shuffleArray`).
*   [sound.js](file:///Users/dirkverstraete/Documents/secapp/sound.js) – Bevat het `SoundSystem` (Web Audio API synthesizer) en de globale `sounds` instantie.
*   [renderers.js](file:///Users/dirkverstraete/Documents/secapp/renderers.js) – Bevat de 4 UI-workspace renderers voor de quizvragen (`renderMultipleChoice`, `renderSourceInvestigation`, `renderCodeAuditor`, `renderTimeline`).
*   [app.js](file:///Users/dirkverstraete/Documents/secapp/app.js) – Bevat uitsluitend de core logic of the game-engine (state, db-laden, timers en navigatie).

Alle code-schoonheidsfoutjes rondom redundante `finishGame()` definities en ingewikkelde `submitAnswer()` code zijn definitief opgeschoond. De scripts worden in de juiste volgorde ingeladen onderaan [index.html](file:///Users/dirkverstraete/Documents/secapp/index.html).

### 3. Inhoudelijke Uitbreiding: Secure by Design, OAuth 2.1, Crypto & Agentic Security
Er zijn 24 nieuwe vragen toegevoegd over actuele en fundamentele security-onderwerpen:
*   **L1 (Secure by Design):** Concepten van *Fail Securely*, *Minimize Attack Surface*, *Defense in Depth* en *Secure Defaults*.
*   **L2 (OAuth Flows & Crypto):** 
    *   OAuth: Het gevaar van de *Implicit flow* (browser hash lekkage), nut van de `state` parameter (CSRF-beveiliging) en claims van OIDC *ID Tokens*.
    *   Crypto: Veilig gebruik van *Initialization Vectors (IV's)*, vermijden van zwakke hashfuncties (MD5) en gevaren van de *AES-ECB* modus.
*   **L3 (OAuth 2.1 & Custom Crypto):** 
    *   OAuth 2.1: Compliant ontwerpen met *PKCE* (Authorization Code Flow met SHA-256 hash), opsporen van verbannen `implicit` grants en onveilige *Plain* PKCE challenge configuraties, en de werking van *Refresh Token Rotation*.
    *   Custom Crypto: Gevaren van *Security through Obscurity* en het zelf ontwerpen van cryptografie (het verbod op 'roll your own crypto'), geïllustreerd met een realistisch en verleidelijk voorstel voor een custom XOR-algoritme op basis van timestamps.
*   **Agentic Security (L3):**
    *   Multi-Agent Privilege Escalation (`Q-LLM-L3-05`): Insecure inter-agent communication, waarbij een indirect prompt injection risico in een laag-geprivilegieerde agent (zoals een e-mail parser) escaleert naar een supervisor met beheerdersrechten.
    *   Multi-Agent Trust Boundary Analysis (`Q-LLM-L3-05b`): Evaluatie van een multi-agent configuratiebestand waarin acties automatisch goedgekeurd worden (`auto_approve`) en lagere agents blind worden vertrouwd.
    *   Tool Injection & Sandbox Evasion (`Q-LLM-L3-06`): Code-audit vraag waarin een onveilige python code-executie tool met `subprocess` op de host wordt opgespoord.
    *   Secure Code-Execution Pipeline (`Q-LLM-L3-06b`): Tijdlijn-vraag die de volgorde van isolatiemaatregelen (ephemeral container, netwerkuitsluiting, beperkte resource-limieten en vernietiging) dwingend ordent.

### 4. Git Repository & Samenwerkingsmanifest
*   Het project is nu een onafhankelijke Git-repository (`git init`) onder [secapp](file:///Users/dirkverstraete/Documents/secapp).
*   We hebben een eerste commit aangemaakt met alle bronbestanden en de JSON-databases.
*   Het samenwerkingsmanifest [AGENTS.md](file:///Users/dirkverstraete/Documents/secapp/AGENTS.md) is toegevoegd aan het project om onze werkafspraken te borgen.

---

## Test- & Validatieresultaten

### 1. Automatische Schema Validatie
Het Python validatiescript is succesvol uitgevoerd:

```bash
python3 validate_schema.py
```

**Resultaat:**
```
--- Start Verificatie SecApp Databases ---
Geladen leerdoelen: 47
Geladen vragen: 106
--------------------------------------------
SUCCES: Beide databases voldoen aan alle schema-eisen! 🎉
```

### 2. Lokale test instructies (Voor de Gebruiker)
We nodigen je uit om de uitbreidingen en de modulaire werking in de browser te testen:

1.  Open een terminal in de map [secapp/](file:///Users/dirkverstraete/Documents/secapp).
2.  Start de lokale server op een vrije poort (bijvoorbeeld poort 8081):
    ```bash
    python3 -m http.server 8081
    ```
3.  Bezoek [http://localhost:8081](http://localhost:8081) in de browser.
4.  Controleer of de nieuwe vragen over Secure by Design (L1), OAuth (L2/L3), Cryptografie (L2/L3) en Agentic Security (L3) correct worden getoond, de audio correct functioneert en de statistieken op het einde van de missie kloppen.

---

## Follow-up: Feedback, Documentatie & Dekking (5 juni 2026)

Na de projectreview zijn drie gerichte verbeteringen doorgevoerd (KISS, chirurgisch):

### 1. Unified Feedback (`uitleg`-veld)
*   Nieuwe helper `feedbackExplanation()` in [utils.js](utils.js).
*   [renderers.js](renderers.js) en [app.js](app.js) (`handleTimeout`) tonen per-vraag `uitleg` uit JSON wanneer aanwezig.
*   Hardcoded topic-specifieke strings (SSRF, CORS) verwijderd — generieke fallbacks als `uitleg` ontbreekt.

### 2. Documentatie-consistentie
*   [REQUIREMENTS.md](REQUIREMENTS.md): vier werkelijke vraagtypes + `uitleg`-contract + LLM-traject.
*   [QUESTIONS_MATRIX.md](QUESTIONS_MATRIX.md): dekkingsregels gecorrigeerd (streefdoel, niet harde claim).
*   [ARCHITECTURE.md](ARCHITECTURE.md), [README.md](README.md): vraagtelling 106.
*   [validate_schema.py](validate_schema.py): verouderde foutmelding `leerdoelen_security.json` gecorrigeerd.

### 3. Dekkingsgaten & type-diversiteit
*   **`SEC-L1-04`:** nieuwe detective-vraag `Q-SEC-L1-04b` + `uitleg` op bestaande MCQ.
*   **`SEC-L3-05`:** nieuwe meerkeuze `Q-SEC-L3-05b` + `uitleg` op tijdlijn-vraag.
*   **`SEC-L1-11`:** `Q-SEC-L1-11b` herzien van MCQ → detective; `Q-SEC-L1-11c` van MCQ → tijdlijn; `uitleg` toegevoegd aan overige Secure-by-Design vragen.

**Nieuwe totalen:** 47 leerdoelen, **106** vragen. Valideer met:
```bash
python3 validate_schema.py
```
