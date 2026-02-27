import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const GROQ_API_KEY = process.env.GROQ_API_KEY;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-memory user storage
const users = [];

// POST /login
app.post('/login', (req, res) => {
    const { username } = req.body;
    if (!username) return res.status(400).json({ error: 'Username required' });
    let user = users.find(u => u.username === username);
    if (!user) {
        user = { username, xp: 0, level: 1, badges: [] };
        users.push(user);
    }
    res.json({ success: true, user });
});

// POST /update-xp
app.post('/update-xp', (req, res) => {
    const { username, xp, badge } = req.body;
    let user = users.find(u => u.username === username);
    if (!user) {
        user = { username, xp: 0, level: 1, badges: [] };
        users.push(user);
    }
    user.xp += xp || 0;
    user.level = Math.floor(user.xp / 50) + 1;
    if (badge && !user.badges.includes(badge)) {
        user.badges.push(badge);
    }
    res.json({ success: true, user });
});

// GET /leaderboard
app.get('/leaderboard', (req, res) => {
    const sorted = [...users].sort((a, b) => b.xp - a.xp).slice(0, 10);
    res.json(sorted);
});

// ============================================
// POST /api/generate-questions  (Groq AI)
// ============================================
app.post('/api/generate-questions', async (req, res) => {
    const { category, count = 5, difficulty = 'medium' } = req.body;

    const prompts = {
        school: `Generate ${count} ${difficulty} difficulty math MCQ questions for school students (ages 13-16). Topics: algebra, geometry, arithmetic, percentages, fractions.`,
        coding: `Generate ${count} ${difficulty} difficulty JavaScript/programming MCQ questions for college students learning coding. Topics: variables, arrays, loops, functions, DOM, types.`,
        exam: `Generate ${count} ${difficulty} difficulty general knowledge MCQ questions for competitive exam preparation (like UPSC/SSC). Topics: Indian history, world geography, science, current affairs, polity, economics.`,
    };

    const prompt = prompts[category] || prompts.school;

    const systemPrompt = `You are a quiz generator. Return ONLY a valid JSON array of question objects. No markdown, no explanation, no code blocks. Each object must have exactly these fields:
- "q": the question text (string)
- "options": array of exactly 4 answer choices (strings)
- "answer": the correct answer (must exactly match one of the options)

Example format:
[{"q":"What is 2+2?","options":["3","4","5","6"],"answer":"4"}]`;

    try {
        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${GROQ_API_KEY}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: 'llama-3.3-70b-versatile',
                messages: [
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: prompt }
                ],
                temperature: 0.8,
                max_tokens: 2000,
            }),
        });

        const data = await response.json();

        if (!data.choices || !data.choices[0]) {
            console.error('Groq API error:', JSON.stringify(data));
            return res.status(500).json({ error: 'AI response empty', fallback: true });
        }

        let content = data.choices[0].message.content.trim();

        // Strip markdown code blocks if present
        if (content.startsWith('```')) {
            content = content.replace(/```json?\n?/g, '').replace(/```/g, '').trim();
        }

        const questions = JSON.parse(content);

        // Validate structure
        const valid = questions.every(q =>
            q.q && Array.isArray(q.options) && q.options.length === 4 && q.answer && q.options.includes(q.answer)
        );

        if (!valid) {
            console.error('Invalid question format from AI');
            return res.status(500).json({ error: 'Invalid format', fallback: true });
        }

        res.json({ questions });
    } catch (err) {
        console.error('Groq API error:', err.message);
        res.status(500).json({ error: err.message, fallback: true });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 LearnQuest Server running at http://localhost:${PORT}`);
    console.log(`🤖 Groq AI: ${GROQ_API_KEY ? 'Connected' : 'No API key found'}`);
});
