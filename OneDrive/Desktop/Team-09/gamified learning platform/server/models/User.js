import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    xp: { type: Number, default: 0 },
    level: { type: Number, default: 1 },
    streak: { type: Number, default: 0 },
    badges: [{ type: String }],
    coins: { type: Number, default: 0 },
    avatar: { type: String, default: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix' },
    lessonProgress: [{
        lessonId: { type: mongoose.Schema.Types.ObjectId, ref: 'Lesson' },
        status: { type: String, enum: ['locked', 'in-progress', 'completed'], default: 'locked' },
        currentLevel: { type: Number, default: 1 }
    }],
    createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);
export default User;
