/**
 * SecApp - Gamified OWASP Security Training
 * Main Game Engine & Interface Logic
 */

// ==========================================================================
// 2. Game State & Configuration
// ==========================================================================
const state = {
    username: '',
    level: '', // L1, L2, L3
    path: 'appsec', // appsec, llm
    score: 0,
    currentQuestionIndex: 0,
    questions: [], // Loaded and filtered questions
    learningObjectives: {}, // Map of ID -> objective info
    
    // Timer details
    timeLeft: 30.0,
    timerInterval: null,
    timeTaken: 0.0,
    
    // Active question objects
    activeQuestion: null,
    
    // Timeline variables
    timelineItems: [], // Stores current order of timeline cards
    results: [], // Stores true/false results for each answered question
};

// Level multipliers
const MULTIPLIERS = {
    'L1': 1.0,
    'L2': 1.5,
    'L3': 2.0
};

// Default highscores fallback
const DEFAULT_LEADERBOARD = [
    { name: "SecGuru", score: 2850, level: "L3", title: "AppSec Architect 👑", date: "2026-06-01" },
    { name: "CodeShield", score: 2100, level: "L2", title: "Mitigation Master 💎", date: "2026-06-02" },
    { name: "PythonSlayer", score: 1850, level: "L2", title: "AppSec Practitioner 🛡️", date: "2026-06-03" },
    { name: "JavaSafe", score: 1200, level: "L1", title: "Injection Slayer ⚔️", date: "2026-06-04" },
    { name: "Beginner1", score: 750, level: "L1", title: "AppSec Guardian 🔒", date: "2026-06-04" }
];

// ==========================================================================
// 3. UI Helpers
// ==========================================================================
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

// Note: escapeHtml and shuffleArray have been moved to utils.js

// ==========================================================================
// 4. Initialization & Setup
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    initLobby();
    loadDatabases();
    setupEventListeners();
});

// Load the highscores
function getLeaderboard() {
    const data = localStorage.getItem('secapp_leaderboard');
    if (!data) {
        localStorage.setItem('secapp_leaderboard', JSON.stringify(DEFAULT_LEADERBOARD));
        return DEFAULT_LEADERBOARD;
    }
    return JSON.parse(data);
}

// Update Leaderboard UI
function updateLeaderboardUI() {
    const leaderboard = getLeaderboard();
    const lobbyBody = document.getElementById('lobby-leaderboard-body');
    const gameOverBody = document.getElementById('game-over-leaderboard-body');
    
    const buildRow = (entry, index) => {
        return `
            <tr>
                <td>${index + 1}</td>
                <td>${escapeHtml(entry.name)}</td>
                <td><span class="badge badge-${entry.level.toLowerCase()}">${entry.level}</span></td>
                <td>${escapeHtml(entry.title)}</td>
                <td class="font-mono text-accent">${entry.score}</td>
            </tr>
        `;
    };

    const html = leaderboard.map(buildRow).join('');
    if (lobbyBody) lobbyBody.innerHTML = html;
    if (gameOverBody) gameOverBody.innerHTML = html;
}

function initLobby() {
    updateLeaderboardUI();
}

async function loadDatabases() {
    try {
        const files = [
            'data/leerdoelen_l1.json',
            'data/leerdoelen_l2.json',
            'data/leerdoelen_l3.json',
            'data/leerdoelen_llm.json',
            'data/vragen_l1.json',
            'data/vragen_l2.json',
            'data/vragen_l3.json',
            'data/vragen_llm.json'
        ];
        
        const responses = await Promise.all(files.map(file => fetch(file)));
        
        // Verify all fetches succeeded
        for (let i = 0; i < responses.length; i++) {
            if (!responses[i].ok) throw new Error(`Kon databasebestand niet laden: ${files[i]}`);
        }
        
        const [dl1, dl2, dl3, dllm, v1, v2, v3, vllm] = await Promise.all(responses.map(res => res.json()));
        
        // Map objectives by ID
        const allObjectives = [...dl1, ...dl2, ...dl3, ...dllm];
        allObjectives.forEach(doel => {
            state.learningObjectives[doel.id] = doel;
        });

        // Merge questions database
        state.rawQuestions = [...v1, ...v2, ...v3, ...vllm];
        
        console.log("Databases met succes ingeladen. Vragen:", state.rawQuestions.length);
    } catch (err) {
        console.error("Fout tijdens inladen database:", err);
        // Render a dramatic glass alert warning the user to run http.server
        const workspace = document.getElementById('question-workspace');
        if (workspace) {
            workspace.innerHTML = `
                <div class="glass-card" style="border-color: var(--accent-red); text-align: center; padding: 2rem;">
                    <h3 style="color: var(--accent-red); margin-bottom: 1rem;">Database laadfout! ❌</h3>
                    <p>SecApp kon de JSON-databases niet via HTTP inladen. Dit gebeurt meestal als je de HTML rechtstreeks via <code>file://</code> opent.</p>
                    <p style="margin-top: 1rem;"><strong>Oplossing:</strong> Start een lokale server in deze folder:</p>
                    <pre style="background: rgba(0,0,0,0.4); padding: 0.5rem; border-radius: 4px; margin-top: 0.5rem; font-family: monospace;">python3 -m http.server 8080</pre>
                    <p style="margin-top: 1rem;">Bezoek daarna <a href="http://localhost:8080" style="color: var(--accent-cyan);">http://localhost:8080</a> in je browser.</p>
                </div>
            `;
        }
    }
}

// Setup static triggers
function setupEventListeners() {
    const inputName = document.getElementById('username');
    const btnStart = document.getElementById('btn-start');
    const levelContainer = document.getElementById('level-selector-container');
    
    // Name input change validation
    const validateStart = () => {
        const nameOk = inputName.value.trim().length >= 2;
        const pathOk = !!state.path;
        const levelOk = (state.path === 'llm') || !!state.level;
        btnStart.disabled = !(nameOk && pathOk && levelOk);
    };

    inputName.addEventListener('input', validateStart);

    // Path selection click handlers
    document.querySelectorAll('.path-card').forEach(card => {
        card.addEventListener('click', () => {
            sounds.playClick();
            document.querySelectorAll('.path-card').forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            state.path = card.getAttribute('data-path');
            
            if (state.path === 'llm') {
                levelContainer.classList.add('hidden');
            } else {
                levelContainer.classList.remove('hidden');
            }
            validateStart();
        });
    });

    // Level selection click handlers
    document.querySelectorAll('.level-card').forEach(card => {
        card.addEventListener('click', () => {
            sounds.playClick();
            document.querySelectorAll('.level-card').forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            state.level = card.getAttribute('data-level');
            validateStart();
        });
    });

    // Start Game trigger
    btnStart.addEventListener('click', () => {
        sounds.playClick();
        state.username = inputName.value.trim();
        startGame();
    });

    // Sound toggle button
    document.getElementById('btn-sound-toggle').addEventListener('click', () => {
        sounds.toggle();
    });

    // Pause/Abort trigger
    document.getElementById('btn-abort').addEventListener('click', () => {
        sounds.playClick();
        if (confirm("Weet je zeker dat je jouw huidige missie wilt stoppen? Je voortgang gaat verloren.")) {
            clearInterval(state.timerInterval);
            showScreen('welcome-screen');
        }
    });

    // Objective details toggle
    document.getElementById('btn-toggle-objective-details').addEventListener('click', () => {
        sounds.playClick();
        const details = document.getElementById('objective-details');
        details.classList.toggle('active');
    });

    // Next question trigger
    document.getElementById('btn-next-question').addEventListener('click', () => {
        sounds.playClick();
        document.getElementById('feedback-drawer').classList.remove('active');
        state.currentQuestionIndex++;
        
        if (state.currentQuestionIndex < state.questions.length) {
            loadQuestion(state.currentQuestionIndex);
        } else {
            finishGame();
        }
    });

    // Replay / Change Level triggers
    document.getElementById('btn-replay').addEventListener('click', () => {
        sounds.playClick();
        startGame();
    });

    document.getElementById('btn-change-level').addEventListener('click', () => {
        sounds.playClick();
        showScreen('welcome-screen');
    });
}

// ==========================================================================
// 5. Game Loop Controls
// ==========================================================================
function startGame() {
    state.score = 0;
    state.currentQuestionIndex = 0;
    state.results = []; // Ensure results is reset
    
    // Join questions with objective metadata
    const mapped = state.rawQuestions.map(q => {
        const obj = state.learningObjectives[q.doelId];
        return {
            ...q,
            niveau: obj ? obj.niveau : 'L1',
            vak: obj ? obj.vak : 'security'
        };
    });

    let filtered = [];
    const lvlBadge = document.getElementById('player-level-badge');
    
    if (state.path === 'llm') {
        // LLM Track: Only LLM questions
        filtered = mapped.filter(q => q.vak === 'llm');
        
        // Setup Badge
        lvlBadge.innerText = "LLM Basics";
        lvlBadge.className = "badge badge-l2";
    } else {
        // AppSec Path: Filter standard + LLM questions by level
        if (state.level === 'L1') {
            filtered = mapped.filter(q => q.niveau === 'L1');
        } else if (state.level === 'L2') {
            filtered = mapped.filter(q => q.niveau === 'L1' || q.niveau === 'L2');
        } else {
            filtered = mapped; // L3 plays everything (AppSec + LLM)
        }
        
        // Setup Badge
        lvlBadge.innerText = state.level;
        lvlBadge.className = `badge badge-${state.level.toLowerCase()}`;
    }

    // Shuffle and cap at 10
    state.questions = shuffleArray(filtered).slice(0, 10);
    
    // Set Header UI
    document.getElementById('player-name-display').innerText = state.username;
    document.getElementById('game-score-display').innerText = "0000";

    showScreen('game-screen');
    loadQuestion(0);
}

function loadQuestion(index) {
    state.activeQuestion = state.questions[index];
    const q = state.activeQuestion;
    
    // Reset timer state
    state.timeLeft = 30.0;
    state.timeTaken = 0.0;
    
    // Update progress elements
    document.getElementById('game-progress-display').innerText = `${index + 1} / ${state.questions.length}`;
    
    const progressPercent = ((index) / state.questions.length) * 100;
    document.getElementById('question-progress-bar').style.width = `${progressPercent}%`;

    // Render learning objective
    const obj = state.learningObjectives[q.doelId];
    if (obj) {
        document.getElementById('objective-ref').innerText = `${obj.bron.replace(/_/g, ' ')} (${obj.id})`;
        document.getElementById('objective-title').innerText = obj.titel;
        document.getElementById('objective-desc').innerText = obj.omschrijving;
        
        const tagsContainer = document.getElementById('objective-tags');
        tagsContainer.innerHTML = '';
        if (obj.tags) {
            obj.tags.forEach(t => {
                const tagEl = document.createElement('span');
                tagEl.className = 'objective-tag';
                tagEl.innerText = t;
                tagsContainer.appendChild(tagEl);
            });
        }
    } else {
        document.getElementById('objective-ref').innerText = "SecApp Core";
        document.getElementById('objective-title').innerText = "OWASP Algemeen";
        document.getElementById('objective-desc').innerText = "Begrip van algemene AppSec kwetsbaarheden.";
        document.getElementById('objective-tags').innerHTML = '';
    }
    
    // Collapse objective details panel by default
    document.getElementById('objective-details').classList.remove('active');

    // Display question text
    document.getElementById('question-text').innerText = q.vraag;

    // Render workspace based on question type
    const workspace = document.getElementById('question-workspace');
    workspace.innerHTML = '';
    
    switch (q.type) {
        case 'meerkeuze':
            renderMultipleChoice(q, workspace);
            break;
        case 'bronnenonderzoek':
            renderSourceInvestigation(q, workspace);
            break;
        case 'detective':
            renderCodeAuditor(q, workspace);
            break;
        case 'tijdlijn':
            renderTimeline(q, workspace);
            break;
    }

    // Reset and start timer
    const timerBar = document.getElementById('timer-bar');
    timerBar.style.width = '100%';
    timerBar.style.backgroundColor = 'var(--accent-cyan)';
    timerBar.style.boxShadow = '0 0 8px var(--accent-cyan)';

    clearInterval(state.timerInterval);
    
    const updateTick = 100; // ms
    state.timerInterval = setInterval(() => {
        state.timeLeft -= (updateTick / 1000);
        state.timeTaken += (updateTick / 1000);
        
        const pct = (state.timeLeft / 30) * 100;
        timerBar.style.width = `${pct}%`;
        
        // Colors & sounds when running out of time
        if (state.timeLeft <= 10) {
            timerBar.style.backgroundColor = 'var(--accent-gold)';
            timerBar.style.boxShadow = '0 0 8px var(--accent-gold)';
        }
        if (state.timeLeft <= 5) {
            timerBar.style.backgroundColor = 'var(--accent-red)';
            timerBar.style.boxShadow = '0 0 8px var(--accent-red)';
            // Beep sound
            if (Math.floor(state.timeLeft * 10) % 10 === 0) {
                sounds.playTick();
            }
        }

        if (state.timeLeft <= 0) {
            clearInterval(state.timerInterval);
            handleTimeout();
        }
    }, updateTick);
}

// Handle time ran out
function handleTimeout() {
    sounds.playFailure();
    disableQuestionInputs();
    
    const q = state.activeQuestion;
    let correctDesc = "";
    
    // Reveal correct responses based on type
    if (q.type === 'meerkeuze' || q.type === 'bronnenonderzoek') {
        const correctBtn = document.querySelectorAll('.btn-option')[q.correct];
        if (correctBtn) correctBtn.classList.add('correct-answer');
        correctDesc = feedbackExplanation(q, `Het juiste antwoord was: <strong>${escapeHtml(q.opties[q.correct])}</strong>.`);
    } else if (q.type === 'detective') {
        const lines = document.querySelectorAll('.code-line');
        lines.forEach(line => {
            if (line.getAttribute('data-correct') === 'true') {
                line.classList.add('reveal-correct');
            }
        });
        correctDesc = feedbackExplanation(q, 'De kwetsbare regel is gemarkeerd.');
    } else if (q.type === 'tijdlijn') {
        const orderedList = q.items.map(it => `<li>${escapeHtml(it)}</li>`).join('');
        correctDesc = feedbackExplanation(q, `De juiste chronologische stappen zijn:<br><ol style="margin-left: 1.5rem; margin-top: 0.5rem;">${orderedList}</ol>`);
    }

    showFeedback(false, 0, `De tijd is verstreken! ${correctDesc}`);
}

// Lock question interactions after choice
function disableQuestionInputs() {
    // Disable multiple choice buttons
    document.querySelectorAll('.btn-option').forEach(btn => btn.disabled = true);
    
    // Disable auditor editor lines
    document.querySelectorAll('.code-line').forEach(line => line.classList.remove('interactive'));
    
    // Disable timeline arrows & buttons
    document.querySelectorAll('.btn-arrow').forEach(btn => btn.disabled = true);
    const confirmBtn = document.getElementById('btn-confirm-timeline');
    if (confirmBtn) confirmBtn.disabled = true;
    
    // Block drag and drop
    document.querySelectorAll('.timeline-item').forEach(item => {
        item.setAttribute('draggable', 'false');
    });
}

// Present feedback details
function showFeedback(isCorrect, pointsGained, explanationText) {
    const drawer = document.getElementById('feedback-drawer');
    drawer.className = 'feedback-drawer'; // Reset classes
    
    if (isCorrect) {
        drawer.classList.add('correct');
        document.getElementById('feedback-icon').innerText = '✔';
        document.getElementById('feedback-title').innerText = 'Correct!';
        document.getElementById('feedback-points-gained').innerText = `+${pointsGained} punten`;
    } else {
        drawer.classList.add('incorrect');
        document.getElementById('feedback-icon').innerText = '✖';
        document.getElementById('feedback-title').innerText = 'Helaas, onjuist!';
        document.getElementById('feedback-points-gained').innerText = `+0 punten`;
    }
    
    document.getElementById('feedback-explanation').innerHTML = explanationText;
    drawer.classList.add('active');
}

// Calculate scores
function submitAnswer(isCorrect) {
    clearInterval(state.timerInterval);
    disableQuestionInputs();
    
    // Save result for final statistics
    state.results.push(isCorrect);
    
    let points = 0;
    let timeBonus = 0;
    
    if (isCorrect) {
        sounds.playSuccess();
        
        // Base points x multiplier
        const mult = state.path === 'llm' ? 1.2 : MULTIPLIERS[state.level];
        const base = 100 * mult;
        
        // Time bonus: (30 - t) * 10
        timeBonus = Math.max(0, Math.ceil((30 - state.timeTaken) * 10));
        
        points = Math.round(base + timeBonus);
        state.score += points;
        
        // Rolling count in UI
        animateScoreRoll(state.score);
    } else {
        sounds.playFailure();
    }
    
    return { points, timeBonus };
}

function animateScoreRoll(targetScore) {
    const el = document.getElementById('game-score-display');
    const startScore = parseInt(el.innerText, 10);
    const diff = targetScore - startScore;
    const duration = 800; // ms
    const steps = 20;
    const stepDuration = duration / steps;
    let stepCount = 0;
    
    const interval = setInterval(() => {
        stepCount++;
        const currentVal = Math.round(startScore + (diff * (stepCount / steps)));
        el.innerText = String(currentVal).padStart(4, '0');
        
        if (stepCount >= steps) {
            clearInterval(interval);
            el.innerText = String(targetScore).padStart(4, '0');
        }
    }, stepDuration);
}

// Note: Workspace Renderers (renderMultipleChoice, renderSourceInvestigation, renderCodeAuditor, renderTimeline) have been moved to renderers.js

// ==========================================================================
// 7. Finish Game & High Score Updates
// ==========================================================================
function finishGame() {
    clearInterval(state.timerInterval);
    sounds.playLevelUp();
    
    const correctCount = state.results.filter(x => x).length;
    const totalCount = state.questions.length;
    
    // Calculate Title
    let title = "AppSec Cadet 🎓";
    if (state.path === 'llm') {
        if (correctCount === totalCount) title = "LLM Security Expert 🤖";
        else if (correctCount >= Math.floor(totalCount * 0.8)) title = "Prompt Engineer 🛡️";
        else if (correctCount >= Math.floor(totalCount * 0.5)) title = "AI Security Apprentice 🎓";
        else title = "LLM Explorer 🎓";
    } else {
        if (correctCount === totalCount) {
            if (state.level === 'L3') title = "AppSec Architect 👑";
            else if (state.level === 'L2') title = "Mitigation Master 💎";
            else title = "Injection Slayer ⚔️";
        } else if (correctCount >= Math.floor(totalCount * 0.8)) {
            if (state.level === 'L3') title = "Threat Modeler 🕵️‍♂️";
            else if (state.level === 'L2') title = "AppSec Practitioner 🛡️";
            else title = "AppSec Guardian 🔒";
        } else if (correctCount >= Math.floor(totalCount * 0.5)) {
            title = "AppSec Defender 🔒";
        }
    }
    
    // Save to Leaderboard
    const leaderboard = getLeaderboard();
    const newEntry = {
        name: state.username,
        score: state.score,
        level: state.path === 'llm' ? 'LLM' : state.level,
        title: title,
        date: new Date().toISOString().split('T')[0]
    };
    
    leaderboard.push(newEntry);
    // Sort descending
    leaderboard.sort((a, b) => b.score - a.score);
    // Keep top 10
    const top10 = leaderboard.slice(0, 10);
    localStorage.setItem('secapp_leaderboard', JSON.stringify(top10));
    
    // Update Score Board UI
    document.getElementById('over-score').innerText = state.score;
    document.getElementById('over-correct').innerText = `${correctCount} / ${totalCount}`;
    
    // Calculate average time bonus
    const mult = state.path === 'llm' ? 1.2 : MULTIPLIERS[state.level];
    const totalBonus = state.score - (correctCount * 100 * mult);
    document.getElementById('over-timebonus').innerText = `+${Math.max(0, Math.round(totalBonus))}`;
    
    const multText = state.path === 'llm' ? 'LLM (1.2x)' : `${state.level} (${MULTIPLIERS[state.level]}x)`;
    document.getElementById('over-multiplier').innerText = multText;
    document.getElementById('over-title-badge').innerText = title;
    
    // Reload leaderboard views
    updateLeaderboardUI();
    
    // Highlight this entry in the table
    highlightScoreInLeaderboard(newEntry);
    
    showScreen('game-over-screen');
    state.results = []; // Reset
}

function highlightScoreInLeaderboard(entry) {
    setTimeout(() => {
        const rows = document.querySelectorAll('#game-over-leaderboard-body tr');
        rows.forEach(row => {
            const nameCell = row.cells[1]?.innerText;
            const scoreCell = parseInt(row.cells[4]?.innerText || '0', 10);
            if (nameCell === entry.name && scoreCell === entry.score) {
                row.classList.add('highlighted');
            }
        });
    }, 100);
}
