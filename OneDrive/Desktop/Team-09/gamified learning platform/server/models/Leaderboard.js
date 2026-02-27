import mongoose from 'mongoose';

const leaderboardSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    username: String,
    xp: Number,
    rank: Number,
    category: { type: String, enum: ['global', 'college', 'school', 'coding'], default: 'global' },
    lastUpdated: { type: Date, default: Date.now }
});

const Leaderboard = mongoose.model('Leaderboard', leaderboardSchema);
export default Leaderboard;
