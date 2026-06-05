# SecApp: Vragenmatrix

*Laatste aanpassing: 5 juni 2026 door Prima Maat (Toegevoegd: 4 new Agentic Security L3 questions)*

Dit document bevat de volledige matrix van alle actieve vragen in de SecApp database (`vragen_*.json`). Elk leerdoel in `leerdoelen_*.json` is gedekt door minstens twee unieke vragen (een 'a'-versie en een 'b'-versie) met verschillende vraagtypes voor optimale variatie en replayability.

---

## 1. Algemene AppSec (Traject: `appsec`)

| ID | Niveau | Doel ID | Vraagtype | Korte Omschrijving / Kwetsbaarheid | Status / Beoordeling |
| :--- | :---: | :--- | :---: | :--- | :--- |
| `Q-SEC-L1-01` | L1 | `SEC-L1-01` | Meerkeuze | Oorzaak van SQL-injection (A03:2021) | **Goed** - Heldere basisvraag. |
| `Q-SEC-L1-01b` | L1 | `SEC-L1-01` | Detective | `eval()` execution van user input in Node.js | **Nieuw** - Code audit op dynamische executie. |
| `Q-SEC-L1-02` | L1 | `SEC-L1-02` | Meerkeuze | Identificeren Broken Access Control scenario | **Goed** - Duidelijk onderscheid met auth. |
| `Q-SEC-L1-02b` | L1 | `SEC-L1-02` | Detective | Hardcoded client-side API token opsporen | **Nieuw** - Code audit op credential leaks. |
| `Q-SEC-L1-03` | L1 | `SEC-L1-03` | Meerkeuze | Doel van Cross-Site Scripting (XSS) | **Goed** - Duidelijke definitie. |
| `Q-SEC-L1-03b` | L1 | `SEC-L1-03` | Detective | `document.write` DOM XSS lek opsporen | **Nieuw** - Code audit op DOM manipulatie. |
| `Q-SEC-L1-04` | L1 | `SEC-L1-04` | Meerkeuze | Betekenis van Principle of Least Privilege | **Goed** - Fundamenteel security concept. |
| `Q-SEC-L1-05` | L1 | `SEC-L1-05` | Meerkeuze | Waarom Multi-Factor Authenticatie nodig is | **Goed** - Goede verdedigingsvraag. |
| `Q-SEC-L1-05b` | L1 | `SEC-L1-05` | Tijdlijn | Stappen om MFA/2FA veilig te activeren | **Nieuw** - Procesmatige verdedigingsstappen. |
| `Q-SEC-L1-06` | L1 | `SEC-L1-06` | Meerkeuze | Onderscheid tussen data in transit en rest | **Goed** - Basis cryptografie. |
| `Q-SEC-L1-06b` | L1 | `SEC-L1-06` | Bronnenonderzoek | HSTS header transportbeveiliging controleren | **Nieuw** - Analyse van HTTP-responskoppen. |
| `Q-SEC-L1-07` | L1 | `SEC-L1-07` | Meerkeuze | Voorbeeld van Security Misconfiguration | **Goed** - Praktisch voorbeeld (debug/default). |
| `Q-SEC-L1-07b` | L1 | `SEC-L1-07` | Detective | Flask `debug=True` in productie opsporen | **Nieuw** - Code audit op misconfiguraties. |
| `Q-SEC-L1-08` | L1 | `SEC-L1-08` | Meerkeuze | Gevaren van niet-gescande third-party libraries | **Goed** - Supply chain bewustzijn. |
| `Q-SEC-L1-08b` | L1 | `SEC-L1-08` | Tijdlijn | Dependency scan en fail build stappenvolgorde | **Nieuw** - CI/CD pipeline volgorde. |
| `Q-SEC-L1-09` | L1 | `SEC-L1-09` | Meerkeuze | Concept van Insecure Deserialisatie | **Goed** - Conceptueel helder op L1. |
| `Q-SEC-L1-09b` | L1 | `SEC-L1-09` | Detective | Kwetsbare DocumentBuilderFactory initialisatie | **Nieuw** - Code audit op Java XML parsers. |
| `Q-SEC-L1-10` | L1 | `SEC-L1-10` | Meerkeuze | Belang van logging en monitoring | **Goed** - Audit trail/detectie focus. |
| `Q-SEC-L1-10b` | L1 | `SEC-L1-10` | Bronnenonderzoek | Server logs controleren op brute-force aanval | **Nieuw** - Loganalyse en detectie. |
| `Q-SEC-L1-11` | L1 | `SEC-L1-11` | Meerkeuze | Fail Securely principe | **Nieuw** - Secure by Design. |
| `Q-SEC-L1-11b` | L1 | `SEC-L1-11` | Meerkeuze | Minimize Attack Surface principe | **Nieuw** - Secure by Design. |
| `Q-SEC-L1-11c` | L1 | `SEC-L1-11` | Meerkeuze | Defense in Depth principe | **Nieuw** - Secure by Design. |
| `Q-SEC-L1-11d` | L1 | `SEC-L1-11` | Meerkeuze | Secure Defaults principe | **Nieuw** - Secure Defaults. |
| `Q-SEC-L2-01` | L2 | `SEC-L2-01` | Detective | SQL Injection vinden in Python/SQLite code | **Uitstekend** - Sterke audit-interactie. |
| `Q-SEC-L2-01b` | L2 | `SEC-L2-01` | Meerkeuze | SQL placeholder syntax in Python sqlite3 | **Nieuw** - Veilige syntax definities. |
| `Q-SEC-L2-02` | L2 | `SEC-L2-02` | Meerkeuze | OWASP aanbevolen hashing algoritme (Argon2id) | **Goed** - Actuele OWASP standaard. |
| `Q-SEC-L2-02b` | L2 | `SEC-L2-02` | Tijdlijn | Bcrypt wachtwoord hashing stappenvolgorde | **Nieuw** - Cryptografisch hashing proces. |
| `Q-SEC-L2-03` | L2 | `SEC-L2-03` | Detective | DOM XSS (`innerHTML`) opsporen in JS | **Uitstekend** - Klassieke frontend fout. |
| `Q-SEC-L2-03b` | L2 | `SEC-L2-03` | Bronnenonderzoek | JWT HMAC handtekening en brute-force risico | **Nieuw** - Analyse van sleutelsterkte. |
| `Q-SEC-L2-04` | L2 | `SEC-L2-04` | Detective | Path Traversal (`os.path.join`) in Python code | **Uitstekend** - Subtiel en leerzaam lek. |
| `Q-SEC-L2-04b` | L2 | `SEC-L2-04` | Meerkeuze | Path resolve en absolute paden in Node.js | **Nieuw** - Veilige path resolutie. |
| `Q-SEC-L2-05` | L2 | `SEC-L2-05` | Meerkeuze | JWT opslag in HttpOnly cookies tegen XSS | **Goed** - Belangrijk verdedigingsconcept. |
| `Q-SEC-L2-05b` | L2 | `SEC-L2-05` | Detective | Express cookie instelling zonder HttpOnly vlag | **Nieuw** - Code audit op sessie cookies. |
| `Q-SEC-L2-06` | L2 | `SEC-L2-06` | Detective | Reverse-tabnapping (`target=\"_blank\"`) in HTML | **Uitstekend** - Vaak vergeten kwetsbaarheid. |
| `Q-SEC-L2-06b` | L2 | `SEC-L2-06` | Meerkeuze | `window.opener` exploit bij target="_blank" | **Nieuw** - Theorie over tabnapping. |
| `Q-SEC-L2-07` | L2 | `SEC-L2-07` | Meerkeuze | XML External Entity (XXE) mitigatie in Java | **Goed** - Specifiek op XML parser config. |
| `Q-SEC-L2-07b` | L2 | `SEC-L2-07` | Tijdlijn | SAXParser uitschakelen externe entiteiten volgorde | **Nieuw** - XXE Java configuratievolgorde. |
| `Q-SEC-L2-08` | L2 | `SEC-L2-08` | Detective | Unsafe `pickle.loads` in Python socket code | **Uitstekend** - Gevaarlijke deserialisatie. |
| `Q-SEC-L2-08b` | L2 | `SEC-L2-08` | Meerkeuze | Veilige deserialisatie-alternatieven (JSON/Protobuf) | **Nieuw** - Remediatie-strategieën. |
| `Q-SEC-L2-09` | L2 | `SEC-L2-09` | Meerkeuze | SameSite Lax/Strict cookie instellingen vs CSRF | **Goed** - Actuele browser-verdediging. |
| `Q-SEC-L2-09b` | L2 | `SEC-L2-09` | Detective | Cookie sessie toevoegen zonder `SameSite` vlag | **Nieuw** - Code audit op cookie-attributen. |
| `Q-SEC-L2-10` | L2 | `SEC-L2-10` | Detective | OS Command Injection (`exec`) in Node.js route | **Uitstekend** - Duidelijk OS call lek. |
| `Q-SEC-L2-10b` | L2 | `SEC-L2-10` | Meerkeuze | Node.js `spawn` vs `exec` process execution | **Nieuw** - Theorie over proces API's. |
| `Q-SEC-L2-11` | L2 | `SEC-L2-11` | Meerkeuze | Waarom Implicit flow onveilig is | **Nieuw** - OAuth security. |
| `Q-SEC-L2-11b` | L2 | `SEC-L2-11` | Bronnenonderzoek | Onveilige query parameter response_type=token | **Nieuw** - OAuth flow inspectie. |
| `Q-SEC-L2-11c` | L2 | `SEC-L2-11` | Meerkeuze | Doel van de state parameter | **Nieuw** - CSRF preventie in OAuth. |
| `Q-SEC-L2-11d` | L2 | `SEC-L2-11` | Bronnenonderzoek | OIDC ID Token payload analyse | **Nieuw** - Token claims inspectie. |
| `Q-SEC-L2-12` | L2 | `SEC-L2-12` | Meerkeuze | AES-ECB modus gevaren | **Nieuw** - Cryptografische best practices. |
| `Q-SEC-L2-12b` | L2 | `SEC-L2-12` | Bronnenonderzoek | Zwak MD5 hashing algoritme opsporen | **Nieuw** - Cryptografische best practices. |
| `Q-SEC-L2-12c` | L2 | `SEC-L2-12` | Meerkeuze | Initialization Vector (IV) hergebruik risico | **Nieuw** - Cryptografische best practices. |
| `Q-SEC-L2-12d` | L2 | `SEC-L2-12` | Bronnenonderzoek | Statische zero-filled IV in AES-CBC config opsporen | **Nieuw** - Cryptografische best practices. |
| `Q-SEC-L3-01` | L3 | `SEC-L3-01` | Detective | Hardcoded DB wachtwoord vinden in Java config | **Goed** - Eenvoudig maar belangrijk op L3. |
| `Q-SEC-L3-01b` | L3 | `SEC-L3-01` | Meerkeuze | Geheimbeheer met dedicated Secrets Vaults | **Nieuw** - Theorie over geheimbeheer. |
| `Q-SEC-L3-02` | L3 | `SEC-L3-02` | Bronnenonderzoek | CORS wildcard `*` gecombineerd met credentials | **Uitstekend** - Zeer leerzaam misconfiguratie-lek. |
| `Q-SEC-L3-02b` | L3 | `SEC-L3-02` | Detective | CORS dynamic origin reflection kwetsbaarheid | **Nieuw** - Code audit op Express middleware. |
| `Q-SEC-L3-03` | L3 | `SEC-L3-03` | Tijdlijn | Stappen om SSRF te voorkomen (invoer tot call) | **Goed** - Dwingt logisch nadenken af. |
| `Q-SEC-L3-03b` | L3 | `SEC-L3-03` | Meerkeuze | DNS Rebinding en omzeilen van SSRF IP-checks | **Nieuw** - Gevorderde SSRF theorie. |
| `Q-SEC-L3-04` | L3 | `SEC-L3-04` | Bronnenonderzoek | JWT met `"alg": "none"` en lege handtekening | **Uitstekend** - Analyseert JWT authenticatiebypass. |
| `Q-SEC-L3-04b` | L3 | `SEC-L3-04` | Tijdlijn | RS256 handtekeningverificatie stappenvolgorde | **Nieuw** - JWT cryptografische checks. |
| `Q-SEC-L3-05` | L3 | `SEC-L3-05` | Tijdlijn | Cryptografische sleutelrotatie (ASVS conform) | **Goed** - Strategische-architectuur stap. |
| `Q-SEC-L3-06` | L3 | `SEC-L3-06` | Bronnenonderzoek | CSP bypass via `'unsafe-inline'` | **Uitstekend** - Analyseert header restricties. |
| `Q-SEC-L3-06b` | L3 | `SEC-L3-06` | Bronnenonderzoek | CSP bypass via `'unsafe-eval'` | **Nieuw** - Analyse van script-evaluatie. |
| `Q-SEC-L3-07` | L3 | `SEC-L3-07` | Detective | Zwakke PRNG (`java.util.Random`) in Java | **Uitstekend** - Subtiele cryptografische fout. |
| `Q-SEC-L3-07b` | L3 | `SEC-L3-07` | Meerkeuze | Waarom LCG (util.Random) voorspelbaar is | **Nieuw** - Wiskundige PRNG basis. |
| `Q-SEC-L3-08` | L3 | `SEC-L3-08` | Tijdlijn | Incident Response fasen (Preparation tot Recovery) | **Goed** - Procesmatig inzicht. |
| `Q-SEC-L3-08b` | L3 | `SEC-L3-08` | Tijdlijn | NIST Incident Response inperking/uitbanning volgorde | **Nieuw** - Uitgebreide IR workflow. |
| `Q-SEC-L3-09` | L3 | `SEC-L3-09` | Bronnenonderzoek | XML Signature Wrapping (XSW) in SAML Response | **Uitstekend** - Complex en diepgaand lek. |
| `Q-SEC-L3-09b` | L3 | `SEC-L3-09` | Bronnenonderzoek | SAML Response ontbrekende Assertion handtekening | **Nieuw** - SSO-authenticatie kwetsbaarheid. |
| `Q-SEC-L3-10` | L3 | `SEC-L3-10` | Tijdlijn | Threat modeling (STRIDE) processtappen | **Goed** - SDLC/Design integratie. |
| `Q-SEC-L3-10b` | L3 | `SEC-L3-10` | Tijdlijn | STRIDE analyse van DFD elementen volgorde | **Nieuw** - Threat modeling processtappen. |
| `Q-SEC-L3-11` | L3 | `SEC-L3-11` | Tijdlijn | OAuth 2.1 met PKCE flow volgorde | **Nieuw** - OAuth 2.1 en PKCE. |
| `Q-SEC-L3-11b` | L3 | `SEC-L3-11` | Detective | Implicit grant opsporen in client-configuratie | **Nieuw** - OAuth 2.1 code audit. |
| `Q-SEC-L3-11c` | L3 | `SEC-L3-11` | Tijdlijn | Refresh Token Rotation flow volgorde | **Nieuw** - OAuth 2.1 token rotatie. |
| `Q-SEC-L3-11d` | L3 | `SEC-L3-11` | Detective | Plain PKCE challenge method opsporen | **Nieuw** - OAuth 2.1 code audit. |
| `Q-SEC-L3-12` | L3 | `SEC-L3-12` | Meerkeuze | Gevaren van custom cryptografie (Obscurity) | **Nieuw** - Don't roll your own crypto. |
| `Q-SEC-L3-12b` | L3 | `SEC-L3-12` | Bronnenonderzoek | Custom XOR/timestamp token-ontwerp analyseren | **Nieuw** - Don't roll your own crypto. |
| `Q-SEC-L3-12c` | L3 | `SEC-L3-12` | Detective | Custom XOR loop opsporen in Python code | **Nieuw** - Don't roll your own crypto. |
| `Q-SEC-L3-12d` | L3 | `SEC-L3-12` | Tijdlijn | Cryptografisch ontwerpstappen in de SDLC | **Nieuw** - Gecertificeerd crypto-ontwerp. |

---

## 2. OWASP LLM Security (Traject: `llm`)

| ID | Niveau | Doel ID | Vraagtype | Korte Omschrijving / Kwetsbaarheid | Status / Beoordeling |
| :--- | :---: | :--- | :---: | :--- | :--- |
| `Q-LLM-L1-01` | L1 | `LLM-L1-01` | Meerkeuze | Definitie/voorbeeld van Direct Prompt Injection | **Goed** - Fundamenteel LLM-risico. |
| `Q-LLM-L1-01b` | L1 | `LLM-L1-01` | Bronnenonderzoek | Indirect Prompt Injection via binnengekomen e-mail | **Nieuw** - Risico-analyse van data-flows. |
| `Q-LLM-L1-02` | L1 | `LLM-L1-02` | Meerkeuze | Gevaren van Insecure Output Handling bij LLMs | **Goed** - Legt link met XSS/injection. |
| `Q-LLM-L1-02b` | L1 | `LLM-L1-02` | Detective | Direct injecteren van ruwe LLM output in UI element | **Nieuw** - Code audit op output handling. |
| `Q-LLM-L1-03` | L1 | `LLM-L1-03` | Meerkeuze | Oorzaak van Sensitive Information Disclosure | **Goed** - Data leakage bewustzijn. |
| `Q-LLM-L1-03b` | L1 | `LLM-L1-03` | Bronnenonderzoek | Chatbot die API keys lekt uit system prompt | **Nieuw** - Analyse van model transcripten. |
| `Q-LLM-L2-01` | L2 | `LLM-L2-01` | Detective | Insecure Output (`innerHTML`) van LLM in DOM | **Uitstekend** - Directe code-applicatie. |
| `Q-LLM-L2-01b` | L2 | `LLM-L2-01` | Meerkeuze | Gebruik van DOMPurify voor output sanitization | **Nieuw** - Remediatie-strategieën. |
| `Q-LLM-L2-02` | L2 | `LLM-L2-02` | Detective | Onveilige string-concatenatie in LLM prompt | **Uitstekend** - Toont foute API integratie. |
| `Q-LLM-L2-02b` | L2 | `LLM-L2-02` | Meerkeuze | Rol-scheiding (system vs user) in Chat API | **Nieuw** - API best practices. |
| `Q-LLM-L2-02c` | L2 | `LLM-L2-02` | Detective | Prompt bouwen met Python f-strings | **Nieuw** - Code audit op prompt generation. |
| `Q-LLM-L2-03` | L2 | `LLM-L2-03` | Meerkeuze | Voorkomen van Model Denial of Service | **Goed** - Resource/token rate limiting. |
| `Q-LLM-L2-03b` | L2 | `LLM-L2-03` | Tijdlijn | Rate-limiting en cache-lookups in API gateway | **Nieuw** - DoS-preventie stappen. |
| `Q-LLM-L3-01` | L3 | `LLM-L3-01` | Bronnenonderzoek | API keys opnemen in LLM system prompt | **Uitstekend** - System prompt audit. |
| `Q-LLM-L3-01b` | L3 | `LLM-L3-01` | Bronnenonderzoek | System prompt met db passwords en credentials | **Nieuw** - Analyse van configuratiebestanden. |
| `Q-LLM-L3-02` | L3 | `LLM-L3-02` | Bronnenonderzoek | Excessive Agency in e-mail agent met auto-approve | **Uitstekend** - Kritisch agent-design lek. |
| `Q-LLM-L3-02b` | L3 | `LLM-L3-02` | Bronnenonderzoek | AI-agent tool met bash commando privileges | **Nieuw** - Analyse van tool definities. |
| `Q-LLM-L3-03` | L3 | `LLM-L3-03` | Tijdlijn | Verminderen van Excessive Agency bij agent tools | **Goed** - Handhaaft Human-in-the-Loop. |
| `Q-LLM-L3-03b` | L3 | `LLM-L3-03` | Tijdlijn | AI Agent tool execution pipeline met HITL | **Nieuw** - HITL stappenvolgorde. |
| `Q-LLM-L3-04` | L3 | `LLM-L3-04` | Tijdlijn | Opzetten van LLM Output Validation pipeline | **Goed** - Modern guardrails patroon. |
| `Q-LLM-L3-04b` | L3 | `LLM-L3-04` | Tijdlijn | Stappenvolgorde in LLM Guardrails filter pipeline | **Nieuw** - Input/output scanner volgorde. |
| `Q-LLM-L3-04c` | L3 | `LLM-L3-04` | Bronnenonderzoek | Guardrails log die SQL injection output doorlaat | **Nieuw** - Audit of filters. |
| `Q-LLM-L3-05` | L3 | `LLM-L3-05` | Meerkeuze | Multi-agent privilege escalatie risico | **Nieuw** - Inter-agent communicatie. |
| `Q-LLM-L3-05b` | L3 | `LLM-L3-05` | Bronnenonderzoek | Analyseren van een onveilige multi-agent orchestratie | **Nieuw** - Trust boundary validation. |
| `Q-LLM-L3-06` | L3 | `LLM-L3-06` | Detective | Onveilige lokale code-execution tool opsporen | **Nieuw** - Sandbox ontwijking / RCE. |
| `Q-LLM-L3-06b` | L3 | `LLM-L3-06` | Tijdlijn | Veilige geïsoleerde code-execution pipeline | **Nieuw** - Sandbox-isolatie stappen. |
