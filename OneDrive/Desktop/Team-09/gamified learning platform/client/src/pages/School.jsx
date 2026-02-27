import React, { useState, useEffect } from 'react';
import LessonCard from '../components/LessonCard';
import { BookOpen, Target, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { db } from '../firebase';
import { collection, getDocs } from 'firebase/firestore';

const School = () => {
    const [lessons, setLessons] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLessons = async () => {
            try {
                const querySnapshot = await getDocs(collection(db, "lessons"));
                const lessonsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
                if (lessonsData.length > 0) {
                    setLessons(lessonsData);
                } else {
                    setLessons([
                        { id: '1', title: 'Algebra Fundamentals', description: 'Master the basics of variables and equations in the Dragon Cave.', category: 'Math', order: 1 },
                        { id: '2', title: 'Geometry Mazes', description: 'Find your way through logical paths using shapes and angles.', category: 'Math', order: 2 },
                        { id: '3', title: 'Probability Peaks', description: 'Climb the highest peaks by predicting common outcomes.', category: 'Math', order: 3 }
                    ]);
                }
            } catch (err) {
                console.error("Error fetching lessons:", err);
                setLessons([
                    { id: '1', title: 'Algebra Fundamentals', description: 'Master the basics of variables and equations in the Dragon Cave.', category: 'Math', order: 1 },
                    { id: '2', title: 'Geometry Mazes', description: 'Find your way through logical paths using shapes and angles.', category: 'Math', order: 2 },
                    { id: '3', title: 'Probability Peaks', description: 'Climb the highest peaks by predicting common outcomes.', category: 'Math', order: 3 }
                ]);
            }
            setLoading(false);
        };
        fetchLessons();
    }, []);

    const [userProgress] = useState([
        { lessonId: '1', status: 'completed', currentLevel: 3 },
        { lessonId: '2', status: 'in-progress', currentLevel: 1 },
        { lessonId: '3', status: 'locked', currentLevel: 1 }
    ]);

    return (
        <div className="pt-32 pb-20 px-6">
            <div className="container">
                <header className="mb-12">
                    <div className="flex items-center gap-3 text-indigo-400 font-bold mb-2">
                        <BookOpen className="w-5 h-5" />
                        <span className="uppercase tracking-widest text-sm">Dimension</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black mb-4">Math Kingdom 🏰</h1>
                    <p className="text-slate-400 max-w-2xl">
                        Conquer subject-based quests to earn XP and unlock secret badges. Complete all lessons to face the Dimension Boss.
                    </p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
                    <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {loading ? (
                            <div className="col-span-2 text-center py-20 text-slate-500">Loading lessons...</div>
                        ) : (
                            lessons.map((lesson, index) => (
                                <motion.div
                                    key={lesson.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <LessonCard
                                        lesson={lesson}
                                        progress={userProgress.find(p => p.lessonId === lesson.id)}
                                    />
                                </motion.div>
                            ))
                        )}
                    </div>

                    <aside className="space-y-6">
                        <div className="glass rounded-3xl p-6">
                            <h4 className="font-bold mb-4 flex items-center gap-2">
                                <Target className="w-4 h-4 text-purple-400" /> Current Quest
                            </h4>
                            <div className="p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl mb-4">
                                <div className="text-xs font-bold text-indigo-400 mb-1">TASK</div>
                                <p className="text-sm font-medium text-slate-200">Complete 2 Geometry Levels</p>
                                <div className="mt-3 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                                    <div className="w-1/2 h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" />
                                </div>
                            </div>
                            <button className="w-full text-xs font-bold text-slate-500 hover:text-indigo-400 flex items-center justify-center gap-1 transition-colors">
                                View All Quests <Sparkles className="w-3 h-3" />
                            </button>
                        </div>

                        <div className="glass rounded-3xl p-6 bg-gradient-to-br from-indigo-500/10 to-purple-500/10">
                            <h4 className="font-bold mb-2 text-white">🔥 Daily Bonus</h4>
                            <p className="text-xs text-slate-400 mb-4">Play today to maintain your 12-day streak!</p>
                            <div className="grid grid-cols-7 gap-1">
                                {[...Array(7)].map((_, i) => (
                                    <div key={i} className={`h-2 rounded-full ${i < 4 ? 'bg-gradient-to-r from-indigo-500 to-purple-500' : 'bg-slate-800'}`} />
                                ))}
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
};

export default School;
