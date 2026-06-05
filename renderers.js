/**
 * SecApp - Workspace Renderers
 * Verantwoordelijk voor het opbouwen van de specifieke vraagtypes in de UI.
 */

// --- A. Multiple Choice Renderer ---
function renderMultipleChoice(q, container) {
    const grid = document.createElement('div');
    grid.className = 'options-grid';
    
    q.opties.forEach((optie, idx) => {
        const btn = document.createElement('button');
        btn.className = 'btn-option';
        
        const letter = String.fromCharCode(65 + idx); // A, B, C, D...
        btn.innerHTML = `
            <div>
                <span class="option-prefix">${letter}</span>
                <span>${escapeHtml(optie)}</span>
            </div>
        `;
        
        btn.addEventListener('click', () => {
            const isCorrect = (idx === q.correct);
            const { points } = submitAnswer(isCorrect);
            
            if (isCorrect) {
                btn.classList.add('correct-answer');
                showFeedback(true, points, feedbackExplanation(q, 'Uitstekend! Je hebt de juiste keuze gemaakt.', true));
            } else {
                btn.classList.add('selected-wrong');
                // Highlight the correct one
                const correctBtn = grid.querySelectorAll('.btn-option')[q.correct];
                if (correctBtn) correctBtn.classList.add('correct-answer');
                
                showFeedback(false, 0, feedbackExplanation(q, `Bijna! Het correcte antwoord is: <strong>${escapeHtml(q.opties[q.correct])}</strong>.`));
            }
        });
        
        grid.appendChild(btn);
    });
    
    container.appendChild(grid);
}

// --- B. Source Investigation Renderer ---
function renderSourceInvestigation(q, container) {
    const split = document.createElement('div');
    split.className = 'split-workspace';
    
    // Left side: Source Document Console
    const consolePanel = document.createElement('div');
    consolePanel.className = 'source-document-panel';
    
    const fileLabel = q.bron_type === 'code' ? 'source_snippet.code' : 'http_response.header';
    consolePanel.innerHTML = `
        <div class="source-header">
            <div class="source-terminal-dot"></div>
            <span>${fileLabel}</span>
        </div>
        <div class="source-content-box">${escapeHtml(q.bron_content)}</div>
    `;
    
    // Right side: Multiple Choice Options
    const rightSide = document.createElement('div');
    rightSide.className = 'options-grid';
    
    q.opties.forEach((optie, idx) => {
        const btn = document.createElement('button');
        btn.className = 'btn-option';
        const letter = String.fromCharCode(65 + idx);
        
        btn.innerHTML = `
            <div>
                <span class="option-prefix">${letter}</span>
                <span>${escapeHtml(optie)}</span>
            </div>
        `;
        
        btn.addEventListener('click', () => {
            const isCorrect = (idx === q.correct);
            const { points } = submitAnswer(isCorrect);
            
            if (isCorrect) {
                btn.classList.add('correct-answer');
                showFeedback(true, points, feedbackExplanation(q, 'Scherp opgemerkt! Goede analyse van de bron.', true));
            } else {
                btn.classList.add('selected-wrong');
                const correctBtn = rightSide.querySelectorAll('.btn-option')[q.correct];
                if (correctBtn) correctBtn.classList.add('correct-answer');
                
                showFeedback(false, 0, feedbackExplanation(q, `Niet helemaal juist. Het correcte antwoord is:<br><strong>${escapeHtml(q.opties[q.correct])}</strong>.`));
            }
        });
        
        rightSide.appendChild(btn);
    });
    
    split.appendChild(consolePanel);
    split.appendChild(rightSide);
    container.appendChild(split);
}

// --- C. Code Auditor (Bug Hunt) Renderer ---
function renderCodeAuditor(q, container) {
    const editor = document.createElement('div');
    editor.className = 'code-editor-mock';
    
    // Detect code language to set file extensions & icons
    let filename = 'vulnerable_code.txt';
    let langClass = 'dot-default';
    
    const tags = state.learningObjectives[q.doelId]?.tags || [];
    if (tags.includes('python')) {
        filename = 'user_service.py';
        langClass = 'dot-python';
    } else if (tags.includes('javascript') || tags.includes('nodejs')) {
        filename = 'auth_handler.js';
        langClass = 'dot-javascript';
    } else if (tags.includes('typescript') || tags.includes('frontend')) {
        filename = 'xss_sanitizer.ts';
        langClass = 'dot-typescript';
    } else if (tags.includes('java')) {
        filename = 'DatabaseConfig.java';
        langClass = 'dot-java';
    } else if (tags.includes('sql')) {
        filename = 'vulnerable_queries.sql';
        langClass = 'dot-sql';
    }
    
    editor.innerHTML = `
        <div class="editor-titlebar">
            <div class="editor-tab">
                <span class="editor-lang-dot ${langClass}"></span>
                <span>${filename}</span>
            </div>
            <span style="font-size: 0.7rem; color: var(--text-muted);">CODE AUDITOR VIEW</span>
        </div>
    `;
    
    const windowEl = document.createElement('div');
    windowEl.className = 'editor-window';
    
    // Parse lines to locate the brackets
    const lines = q.text.split('\n');
    let correctLineIndex = -1;
    
    lines.forEach((lineText, idx) => {
        const lineEl = document.createElement('div');
        lineEl.className = 'code-line interactive';
        lineEl.setAttribute('data-line-index', idx);
        
        // Find if line has bracket block [...] — greedy match handles nested brackets (array literals, index notation)
        const bracketMatch = lineText.match(/\[(.*)\]/);
        let cleanText = lineText;
        let isVulnerableLine = false;
        
        if (bracketMatch) {
            // Replace bracket block with its interior content for rendering
            cleanText = lineText.replace(/\[(.*)?\]/, '$1');
            isVulnerableLine = true;
            correctLineIndex = idx;
            lineEl.setAttribute('data-correct', 'true');
        }
        
        lineEl.innerHTML = `
            <span class="line-number">${idx + 1}</span>
            <code class="line-code">${escapeHtml(cleanText)}</code>
        `;
        
        lineEl.addEventListener('click', () => {
            if (!lineEl.classList.contains('interactive')) return;
            
            const isCorrect = isVulnerableLine;
            const { points } = submitAnswer(isCorrect);
            
            if (isCorrect) {
                lineEl.classList.add('correct-answer');
                showFeedback(true, points, feedbackExplanation(q, 'Goed gezien! Je security-oog werkt — de kwetsbare regel is gevonden.', true));
            } else {
                lineEl.classList.add('selected-wrong');
                // Reveal correct line
                const correctEl = windowEl.querySelector(`[data-line-index="${correctLineIndex}"]`);
                if (correctEl) correctEl.classList.add('reveal-correct');
                
                showFeedback(false, 0, feedbackExplanation(q, 'Niet de juiste regel. De kwetsbare code is gemarkeerd — bekijk de uitleg hieronder.'));
            }
        });
        
        windowEl.appendChild(lineEl);
    });
    
    editor.appendChild(windowEl);
    container.appendChild(editor);
}

// --- D. Timeline Puzzle Renderer ---
function renderTimeline(q, container) {
    const timeline = document.createElement('div');
    timeline.className = 'timeline-workspace';
    
    const instruction = document.createElement('div');
    instruction.className = 'timeline-instructions';
    instruction.innerText = 'Pas de volgorde aan door de items te slepen of de pijltjes (▲ / ▼) te gebruiken.';
    timeline.appendChild(instruction);
    
    // Store original correct sequence
    const correctSequence = [...q.items];
    
    // Shuffle the items for gameplay
    state.timelineItems = shuffleArray(q.items);
    
    const list = document.createElement('div');
    list.className = 'timeline-list';
    
    const renderListItems = () => {
        list.innerHTML = '';
        state.timelineItems.forEach((itemText, idx) => {
            const row = document.createElement('div');
            row.className = 'timeline-item';
            row.setAttribute('draggable', 'true');
            row.setAttribute('data-index', idx);
            
            row.innerHTML = `
                <span class="item-index-badge">${idx + 1}</span>
                <span class="item-content">${escapeHtml(itemText)}</span>
                <div class="item-actions">
                    <button class="btn-arrow btn-up" title="Omhoog" ${idx === 0 ? 'disabled' : ''}>▲</button>
                    <button class="btn-arrow btn-down" title="Omlaag" ${idx === state.timelineItems.length - 1 ? 'disabled' : ''}>▼</button>
                </div>
            `;
            
            // Reorder button events
            row.querySelector('.btn-up').addEventListener('click', () => {
                sounds.playClick();
                swapItems(idx, idx - 1);
            });
            row.querySelector('.btn-down').addEventListener('click', () => {
                sounds.playClick();
                swapItems(idx, idx + 1);
            });
            
            // Drag and Drop implementation
            row.addEventListener('dragstart', (e) => {
                row.classList.add('dragging');
                e.dataTransfer.setData('text/plain', idx);
            });
            row.addEventListener('dragend', () => {
                row.classList.remove('dragging');
            });
            
            list.appendChild(row);
        });
    };
    
    const swapItems = (i, j) => {
        [state.timelineItems[i], state.timelineItems[j]] = [state.timelineItems[j], state.timelineItems[i]];
        renderListItems();
    };
    
    // Drag container logic
    list.addEventListener('dragover', (e) => {
        e.preventDefault();
        const dragging = list.querySelector('.dragging');
        const siblings = [...list.querySelectorAll('.timeline-item:not(.dragging)')];
        
        let nextSibling = siblings.find(sibling => {
            return e.clientY <= sibling.getBoundingClientRect().top + sibling.getBoundingClientRect().height / 2;
        });
        
        if (nextSibling) {
            list.insertBefore(dragging, nextSibling);
        } else {
            list.appendChild(dragging);
        }
    });
    
    list.addEventListener('drop', (e) => {
        e.preventDefault();
        const reordered = [];
        list.querySelectorAll('.timeline-item').forEach(item => {
            reordered.push(item.querySelector('.item-content').innerText);
        });
        state.timelineItems = reordered;
        renderListItems();
    });
    
    renderListItems();
    timeline.appendChild(list);
    
    // Add validation action
    const footer = document.createElement('div');
    footer.className = 'timeline-footer';
    
    const confirmBtn = document.createElement('button');
    confirmBtn.className = 'btn btn-primary';
    confirmBtn.id = 'btn-confirm-timeline';
    confirmBtn.innerText = 'Volgorde Bevestigen';
    
    confirmBtn.addEventListener('click', () => {
        let isCorrect = true;
        state.timelineItems.forEach((val, idx) => {
            if (val !== correctSequence[idx]) {
                isCorrect = false;
            }
        });
        
        const { points } = submitAnswer(isCorrect);
        
        const rows = list.querySelectorAll('.timeline-item');
        rows.forEach((row, idx) => {
            const val = state.timelineItems[idx];
            if (val === correctSequence[idx]) {
                row.classList.add('correct-match');
            } else {
                row.classList.add('wrong-match');
            }
        });
        
        if (isCorrect) {
            showFeedback(true, points, feedbackExplanation(q, 'Netjes gedacht! De volgorde klopt precies.', true));
        } else {
            const orderedList = correctSequence.map(s => `<li>${escapeHtml(s)}</li>`).join('');
            showFeedback(false, 0, feedbackExplanation(q, `Bijna! De juiste chronologische volgorde is:<br><ol style="margin-left: 1.5rem; margin-top: 0.5rem;">${orderedList}</ol>`));
        }
    });
    
    footer.appendChild(confirmBtn);
    timeline.appendChild(footer);
    container.appendChild(timeline);
}
