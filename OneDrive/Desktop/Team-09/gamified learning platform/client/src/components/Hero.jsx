import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section className="pt-32 pb-16 md:pt-44 md:pb-28 px-6 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute top-40 right-0 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="container relative z-10">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-bold text-indigo-400 mb-8 tracking-widest uppercase">
                            🚀 Season 4 is Live
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black mb-8 leading-[1.1] tracking-tight">
                            Master Any Subject
                            <br />
                            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                                with Quests
                            </span>
                        </h1>
                        <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                            Join 100,000+ students in the ultimate learning adventure. Conquer coding challenges,
                            ace school subjects, and crush competitive exams.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <button className="btn btn-primary text-base py-3 px-8 w-full sm:w-auto justify-center">
                                Start Your Quest <ArrowRight className="w-5 h-5" />
                            </button>
                            <button className="btn btn-outline text-base py-3 px-8 w-full sm:w-auto justify-center">
                                Watch Trailer <Play className="w-5 h-5 fill-current" />
                            </button>
                        </div>
                    </motion.div>
                </div>

                {/* Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20"
                >
                    {[
                        { label: 'Daily XP', value: '5.2k', emoji: '⚡' },
                        { label: 'Days Streak', value: '12', emoji: '🔥' },
                        { label: 'Badges', value: '45', emoji: '🏅' },
                        { label: 'Global Rank', value: 'Top 10%', emoji: '🌍' },
                    ].map((stat) => (
                        <div key={stat.label} className="glass rounded-2xl p-6 text-center hover:border-indigo-500/30 transition-all duration-300 group cursor-default">
                            <div className="text-2xl mb-2">{stat.emoji}</div>
                            <div className="text-2xl md:text-3xl font-black text-white mb-1">{stat.value}</div>
                            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">{stat.label}</div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
