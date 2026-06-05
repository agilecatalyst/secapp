/**
 * SecApp - Algemene Helper Functies
 */

function escapeHtml(unsafe) {
    if (!unsafe) return '';
    return unsafe
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function shuffleArray(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

const FEEDBACK_CHEERS = {
    meerkeuze: 'Uitstekend! ',
    bronnenonderzoek: 'Scherp opgemerkt! ',
    detective: 'Goed gezien! ',
    tijdlijn: 'Netjes gedacht! '
};

/**
 * Bouwt feedbacktekst: bij correct antwoord een korte cheer + optionele uitleg;
 * bij fout antwoord vooral uitleg (de drawer-titel draagt al "Helaas, onjuist!").
 */
function feedbackExplanation(q, fallback, isCorrect = false) {
    const uitleg = q.uitleg && q.uitleg.trim();
    if (uitleg) {
        return isCorrect ? (FEEDBACK_CHEERS[q.type] || 'Goed gedaan! ') + uitleg : uitleg;
    }
    return fallback;
}
