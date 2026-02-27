// AI Question Loader - Fetches questions from Groq API via server
// Falls back to hardcoded questions if API fails

async function loadAIQuestions(category, count = 5, difficulty = 'medium') {
    const loader = document.getElementById('aiLoader');
    if (loader) loader.classList.remove('hidden');

    try {
        const res = await fetch('/api/generate-questions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ category, count, difficulty })
        });
        const data = await res.json();

        if (data.questions && data.questions.length > 0) {
            if (loader) loader.classList.add('hidden');
            return data.questions;
        }
        throw new Error('No questions returned');
    } catch (err) {
        console.warn('AI questions failed, using fallback:', err.message);
        if (loader) loader.classList.add('hidden');
        return null; // Signals caller to use fallback
    }
}
