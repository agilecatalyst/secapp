import os
import json
import sys

print('--- Start Verificatie SecApp Databases ---')

doelen_files = ['leerdoelen_l1.json', 'leerdoelen_l2.json', 'leerdoelen_l3.json', 'leerdoelen_llm.json']
data_dir = os.path.join(os.path.dirname(__file__), 'data')

error_count = 0

# ------------------------------------------------------------
# 1. Leerdoelen Database Validation
# ------------------------------------------------------------
doelen_data = []
for filename in doelen_files:
    file_path = os.path.join(data_dir, filename)
    if not os.path.exists(file_path):
        print(f"ERROR: Leerdoelenbestand niet gevonden op {file_path}")
        sys.exit(1)
    
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            chunk = json.load(f)
    except Exception as e:
        print(f"ERROR: Ongeldige JSON-syntaxis in {filename}: {str(e)}")
        sys.exit(1)
    
    if not isinstance(chunk, list):
        print(f"ERROR: Database in {filename} moet een JSON Array zijn.")
        sys.exit(1)
    
    doelen_data.extend(chunk)

print(f"Geladen leerdoelen: {len(doelen_data)}")

VALID_NIVEAUS = ['L1', 'L2', 'L3']
VALID_VAKKEN = ['security', 'llm']
VALID_BRONNEN = ['owasp_top_10', 'owasp_asvs', 'owasp_proactive_controls', 'owasp_cheat_sheets', 'owasp_llm_top_10']
VALID_TYPES = ['declaratief', 'procedureel']

doel_ids = set()

for index, doel in enumerate(doelen_data):
    doel_id = doel.get('id')
    prefix = f"[Doel #{index + 1} ID: {doel_id or 'ONBEKEND'}]"

    # Check ID
    if not doel_id or not isinstance(doel_id, str):
        print(f"{prefix} ERROR: ID ontbreekt of is geen string.")
        error_count += 1
    else:
        if doel_id in doel_ids:
            print(f"{prefix} ERROR: Dubbel ID gedetecteerd: '{doel_id}'.")
            error_count += 1
        doel_ids.add(doel_id)

    # Check Niveau
    niveau = doel.get('niveau')
    if niveau not in VALID_NIVEAUS:
        print(f"{prefix} ERROR: Ongeldig niveau '{niveau}'. Verwacht: {VALID_NIVEAUS}")
        error_count += 1

    # Check Vak
    vak = doel.get('vak')
    if vak not in VALID_VAKKEN:
        print(f"{prefix} ERROR: Ongeldig vak '{vak}'. Verwacht: {VALID_VAKKEN}")
        error_count += 1

    # Check Bron
    bron = doel.get('bron')
    if bron not in VALID_BRONNEN:
        print(f"{prefix} ERROR: Ongeldige bron '{bron}'. Verwacht: {VALID_BRONNEN}")
        error_count += 1

    # Check Titel
    titel = doel.get('titel')
    if not titel or not isinstance(titel, str) or titel.strip() == '':
        print(f"{prefix} ERROR: Titel ontbreekt of is leeg.")
        error_count += 1

    # Check Omschrijving
    omschrijving = doel.get('omschrijving')
    if not omschrijving or not isinstance(omschrijving, str) or omschrijving.strip() == '':
        print(f"{prefix} ERROR: Omschrijving ontbreekt of is leeg.")
        error_count += 1

    # Check Type
    dtype = doel.get('type')
    if dtype not in VALID_TYPES:
        print(f"{prefix} ERROR: Ongeldig type '{dtype}'. Verwacht: {VALID_TYPES}")
        error_count += 1

    # Check Tags
    tags = doel.get('tags')
    if tags is not None:
        if not isinstance(tags, list):
            print(f"{prefix} ERROR: Tags moet een array/lijst zijn.")
            error_count += 1
        else:
            for tag in tags:
                if not isinstance(tag, str) or tag.strip() == '':
                    print(f"{prefix} ERROR: Tags bevat een ongeldig element.")
                    error_count += 1

# ------------------------------------------------------------
# 2. Vragen Database Validation
# ------------------------------------------------------------
vragen_files = ['vragen_l1.json', 'vragen_l2.json', 'vragen_l3.json', 'vragen_llm.json']
vragen_data = []
for filename in vragen_files:
    file_path = os.path.join(data_dir, filename)
    if not os.path.exists(file_path):
        print(f"ERROR: Vragenbestand niet gevonden op {file_path}")
        sys.exit(1)
    
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            chunk = json.load(f)
    except Exception as e:
        print(f"ERROR: Ongeldige JSON-syntaxis in {filename}: {str(e)}")
        sys.exit(1)
    
    if not isinstance(chunk, list):
        print(f"ERROR: Database in {filename} moet een JSON Array zijn.")
        sys.exit(1)
    
    vragen_data.extend(chunk)

print(f"Geladen vragen: {len(vragen_data)}")

VALID_QUESTION_TYPES = ['tijdlijn', 'meerkeuze', 'bronnenonderzoek', 'detective']
vraag_ids = set()

for index, vraag in enumerate(vragen_data):
    v_id = vraag.get('id')
    prefix = f"[Vraag #{index + 1} ID: {v_id or 'ONBEKEND'}]"

    # Check ID
    if not v_id or not isinstance(v_id, str):
        print(f"{prefix} ERROR: ID ontbreekt of is geen string.")
        error_count += 1
    else:
        if v_id in vraag_ids:
            print(f"{prefix} ERROR: Dubbel ID gedetecteerd: '{v_id}'.")
            error_count += 1
        vraag_ids.add(v_id)

    # Check doelId
    doel_id = vraag.get('doelId')
    if not doel_id or doel_id not in doel_ids:
        print(f"{prefix} ERROR: Gekoppeld doelId '{doel_id}' bestaat niet in leerdoelen_security.json.")
        error_count += 1

    # Check type
    v_type = vraag.get('type')
    if v_type not in VALID_QUESTION_TYPES:
        print(f"{prefix} ERROR: Ongeldig type '{v_type}'. Verwacht: {VALID_QUESTION_TYPES}")
        error_count += 1

    # Check question text
    vraag_text = vraag.get('vraag')
    if not vraag_text or not isinstance(vraag_text, str) or vraag_text.strip() == '':
        print(f"{prefix} ERROR: Vraagstelling ontbreekt of is leeg.")
        error_count += 1

    # Type specific validation
    if v_type == 'tijdlijn':
        items = vraag.get('items')
        if not isinstance(items, list) or len(items) < 2:
            print(f"{prefix} ERROR: 'items' moet een lijst zijn van tenminste 2 elementen.")
            error_count += 1
        else:
            for item in items:
                if not isinstance(item, str) or item.strip() == '':
                    print(f"{prefix} ERROR: 'items' bevat een ongeldig element.")
                    error_count += 1

    elif v_type == 'meerkeuze':
        opties = vraag.get('opties')
        correct = vraag.get('correct')
        if not isinstance(opties, list) or len(opties) < 2:
            print(f"{prefix} ERROR: 'opties' moet een lijst zijn van tenminste 2 elementen.")
            error_count += 1
        else:
            for optie in opties:
                if not isinstance(optie, str) or optie.strip() == '':
                    print(f"{prefix} ERROR: 'opties' bevat een ongeldig element.")
                    error_count += 1
        if not isinstance(correct, int) or not (0 <= correct < len(opties or [])):
            print(f"{prefix} ERROR: 'correct' index '{correct}' is ongeldig.")
            error_count += 1

    elif v_type == 'bronnenonderzoek':
        opties = vraag.get('opties')
        correct = vraag.get('correct')
        bron_type = vraag.get('bron_type')
        bron_content = vraag.get('bron_content')
        if not isinstance(opties, list) or len(opties) < 2:
            print(f"{prefix} ERROR: 'opties' moet een lijst zijn van tenminste 2 elementen.")
            error_count += 1
        if not isinstance(correct, int) or not (0 <= correct < len(opties or [])):
            print(f"{prefix} ERROR: 'correct' index '{correct}' is ongeldig.")
            error_count += 1
        if not bron_type or not isinstance(bron_type, str):
            print(f"{prefix} ERROR: 'bron_type' ontbreekt.")
            error_count += 1
        if not bron_content or not isinstance(bron_content, str):
            print(f"{prefix} ERROR: 'bron_content' ontbreekt.")
            error_count += 1

    elif v_type == 'detective':
        text = vraag.get('text')
        correct = vraag.get('correct')
        uitleg = vraag.get('uitleg')
        if not text or not isinstance(text, str) or '[' not in text or ']' not in text:
            print(f"{prefix} ERROR: 'text' moet brackets bevatten voor klikbare woorden.")
            error_count += 1
        if not isinstance(correct, list) or len(correct) < 1:
            print(f"{prefix} ERROR: 'correct' moet een lijst van strings zijn (minimaal 1).")
            error_count += 1
        else:
            for word in correct:
                if not isinstance(word, str) or word.strip() == '':
                    print(f"{prefix} ERROR: 'correct' bevat een ongeldige string.")
                    error_count += 1
        if not uitleg or not isinstance(uitleg, str) or uitleg.strip() == '':
            print(f"{prefix} ERROR: 'uitleg' ontbreekt of is leeg.")
            error_count += 1

print('--------------------------------------------')
if error_count == 0:
    print("SUCCES: Beide databases voldoen aan alle schema-eisen! 🎉")
    sys.exit(0)
else:
    print(f"FAAL: {error_count} fout(en) gevonden in de databases. ❌")
    sys.exit(1)
