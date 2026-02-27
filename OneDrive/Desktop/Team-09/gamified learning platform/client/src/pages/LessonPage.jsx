import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Shield, Zap, Trophy, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const LessonPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [currentLevel, setCurrentLevel] = useState(1);
    const [gameState, setGameState] = useState('learning');
    const [selectedAnswer, setSelectedAnswer] = useState(null);

    const lesson = {
        title: 'Algebra Fundamentals',
        content: `Welcome to the Dragon Cave! To defeat the Algebra Dragon, you must master the magic of Variables. A variable is like a chest that holds a secret value. We usually call it x.`,
        codeExample: 'x + 5 = 10  →  x = 5',
        levels: [
            { number: 1, title: 'The Scout Quest', type: 'Easy Quiz', questions: [{ q: 'What is x if x - 2 = 8?', a: '10', options: ['6', '8', '10', '12'] }] },
            { number: 2, title: 'The Guardian Challenge', type: 'Timed Challenge', questions: [{ q: 'Solve for x: 2x = 14', a: '7', options: ['5', '6', '7', '8'] }] },
            { number: 3, title: 'BOSS BATTLE', type: 'Final Quest', questions: [{ q: 'If 3x + 1 = 10, then x is?', a: '3', options: ['2', '3', '4', '5'] }] }
        ]
    };

    const currentLevelData = lesson.levels[currentLevel - 1];

    const handleAnswer = (opt) => {
        setSelectedAnswer(opt);
        setTimeout(() => {
            if (currentLevel < 3) {
                setGameState('results');
            } else {
                setGameState('final-results');
            }
        }, 800);
    };

    const handleNextLevel = () => {
        setCurrentLevel(prev => prev + 1);
        setGameState('learning');
        setSelectedAnswer(null);
    };

    return (
        <div className="pt-24 pb-20 px-6">
            <div className="container max-w-4xl">
                <button
                    onClick={() => navigate('/school')}
                    className="flex items-center gap-2 text-slate-500 hover:text-indigo-400 transition-colors mb-8 font-bold text-sm"
                >
                    <ChevronLeft className="w-4 h-4" /> Back to Dimension
                </button>

                {/* Progress Header */}
                <div className="flex items-center justify-between mb-12 glass p-4 rounded-2xl">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-black text-xl shadow-lg shadow-indigo-500/30">
                            {currentLevel}
                        </div>
                        <div>
                            <div className="text-xs font-black text-indigo-400 uppercase tracking-widest">Level {currentLevel}</div>
                            <div className="font-bold text-white">{currentLevelData.title}</div>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        {[1, 2, 3].map(l => (
                            <div key={l} className={`w-10 h-1.5 rounded-full ${l <= currentLevel ? 'bg-gradient-to-r from-indigo-500 to-purple-500' : 'bg-slate-800'}`} />
                        ))}
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    {gameState === 'learning' && (
                        <motion.div key="learning" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                            className="glass p-8 md:p-12 rounded-3xl"
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <Shield className="w-6 h-6 text-indigo-400" />
                                <h2 className="text-3xl font-black text-white">📖 Learning Stage</h2>
                            </div>
                            <p className="text-slate-300 mb-6 leading-relaxed text-lg">{lesson.content}</p>
                            <div className="bg-indigo-500/10 border border-indigo-500/20 p-6 rounded-2xl mb-8">
                                <code className="text-indigo-300 font-mono text-lg">{lesson.codeExample}</code>
                                <p className="text-sm text-slate-400 mt-2">If we subtract 5 from both sides, x = 5!</p>
                            </div>
                            <button onClick={() => setGameState('assessment')} className="btn btn-primary w-full justify-center py-4 text-lg">
                                Start Level {currentLevel} Assessment <Zap className="w-5 h-5 fill-current" />
                            </button>
                        </motion.div>
                    )}

                    {gameState === 'assessment' && (
                        <motion.div key="assessment" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                            className="glass p-8 md:p-12 rounded-3xl text-center"
                        >
                            <div className="text-sm font-black text-purple-400 uppercase mb-4 tracking-widest">{currentLevelData.type}</div>
                            <h3 className="text-2xl md:text-3xl font-bold mb-10 text-white">{currentLevelData.questions[0].q}</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {currentLevelData.questions[0].options.map((opt) => (
                                    <button
                                        key={opt}
                                        onClick={() => handleAnswer(opt)}
                                        className={`glass p-5 rounded-2xl font-bold text-lg transition-all duration-300 
                      ${selectedAnswer === opt
                                                ? opt === currentLevelData.questions[0].a
                                                    ? 'bg-green-500/20 border-green-500/50 text-green-400'
                                                    : 'bg-red-500/20 border-red-500/50 text-red-400'
                                                : 'hover:bg-slate-800 hover:border-indigo-500/30 text-slate-200'}`}
                                    >
                                        {opt}
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {gameState === 'results' && (
                        <motion.div key="results" initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }}
                            className="glass p-12 rounded-3xl text-center"
                        >
                            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-500/30">
                                <CheckCircle2 className="w-12 h-12 text-green-500" />
                            </div>
                            <h2 className="text-4xl font-black mb-2 text-white">🎉 VICTORY!</h2>
                            <p className="text-slate-400 mb-8">Level {currentLevel} conquered. Guardian defeated.</p>
                            <div className="flex justify-center gap-4 mb-10">
                                <div className="glass p-4 rounded-2xl min-w-[100px]">
                                    <div className="text-2xl font-black text-indigo-400">+250</div>
                                    <div className="text-[10px] font-bold text-slate-500 uppercase">XP</div>
                                </div>
                                <div className="glass p-4 rounded-2xl min-w-[100px]">
                                    <div className="text-2xl font-black text-amber-400">+50</div>
                                    <div className="text-[10px] font-bold text-slate-500 uppercase">COINS</div>
                                </div>
                            </div>
                            <button onClick={handleNextLevel} className="btn btn-primary w-full justify-center py-4 text-lg">
                                Continue to Level {currentLevel + 1} <ArrowRight className="w-5 h-5" />
                            </button>
                        </motion.div>
                    )}

                    {gameState === 'final-results' && (
                        <motion.div key="final" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }}
                            className="glass p-12 rounded-3xl text-center border border-amber-500/20"
                        >
                            <div className="text-6xl mb-6">🏆</div>
                            <h2 className="text-5xl font-black mb-4 text-white">QUEST COMPLETE!</h2>
                            <p className="text-slate-400 max-w-sm mx-auto mb-10">
                                You mastered {lesson.title} and earned the <strong className="text-amber-400">Algebra Disc</strong> badge.
                            </p>
                            <button onClick={() => navigate('/school')}
                                className="btn w-full justify-center py-4 text-lg text-white"
                                style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
                            >
                                Return to Dimension Map
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default LessonPage;
