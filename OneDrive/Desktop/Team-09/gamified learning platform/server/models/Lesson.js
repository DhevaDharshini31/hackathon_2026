import mongoose from 'mongoose';

const lessonSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, enum: ['School', 'Coding', 'Exams'], required: true },
    content: { type: String }, // Markdown or HTML content
    levels: [{
        levelNumber: { type: Number, required: true },
        type: { type: String, enum: ['quiz', 'challenge', 'boss'], required: true },
        difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], required: true },
        questions: [{
            question: String,
            options: [String],
            answer: String,
            hint: String
        }],
        rewards: {
            xp: Number,
            coins: Number,
            badgeId: String
        }
    }],
    isActive: { type: Boolean, default: true },
    createdAt: { type: Date, default: Date.now }
});

const Lesson = mongoose.model('Lesson', lessonSchema);
export default Lesson;
