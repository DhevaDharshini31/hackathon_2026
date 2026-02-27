import express from 'express';
import User from '../models/User.js';
import Lesson from '../models/Lesson.js';

const router = express.Router();

// Submit assessment result
router.post('/submit', async (req, res) => {
    const { userId, lessonId, levelNumber, score, xpEarned, coinsEarned, badgeId } = req.body;

    try {
        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: 'User not found' });

        // Update user XP, coins, and badges
        user.xp += xpEarned || 0;
        user.coins += coinsEarned || 0;
        if (badgeId && !user.badges.includes(badgeId)) {
            user.badges.push(badgeId);
        }

        // Update level based on XP (simple formula: level = floor(xp/1000) + 1)
        user.level = Math.floor(user.xp / 1000) + 1;

        // Update lesson progress
        let progress = user.lessonProgress.find(p => p.lessonId.toString() === lessonId);
        if (!progress) {
            progress = { lessonId, status: 'in-progress', currentLevel: levelNumber };
            user.lessonProgress.push(progress);
        }

        if (levelNumber === 3 && score >= 70) { // Assuming 3 levels, level 3 is boss
            progress.status = 'completed';
        } else if (score >= 70) {
            progress.currentLevel = Math.max(progress.currentLevel, levelNumber + 1);
        }

        await user.save();
        res.json({ message: 'Assessment submitted successfully', user });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

export default router;
