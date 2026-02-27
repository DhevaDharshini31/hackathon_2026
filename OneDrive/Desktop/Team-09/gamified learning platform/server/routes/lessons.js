import express from 'express';
import Lesson from '../models/Lesson.js';

const router = express.Router();

// Get all lessons
router.get('/', async (req, res) => {
    try {
        const lessons = await Lesson.find({ isActive: true });
        res.json(lessons);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get a single lesson by ID
router.get('/:id', async (req, res) => {
    try {
        const lesson = await Lesson.findById(req.params.id);
        if (!lesson) return res.status(404).json({ message: 'Lesson not found' });
        res.json(lesson);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Create a new lesson (Admin/Placeholder)
router.post('/', async (req, res) => {
    const lesson = new Lesson(req.body);
    try {
        const newLesson = await lesson.save();
        res.status(201).json(newLesson);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

export default router;
