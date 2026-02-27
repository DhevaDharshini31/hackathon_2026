import React from 'react';
import { Flame, Clock, ScrollText, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';

const Exams = () => {
    const exams = [
        { title: 'National Math Olympiad', date: 'Mar 15', status: 'Upcoming' },
        { title: 'State Civil Services', date: 'Apr 02', status: 'Registering' },
        { title: 'Banking Prelims Mock', date: 'Daily', status: 'Live' },
    ];

    return (
        <div className="pt-32 pb-20 px-6">
            <div className="container">
                <header className="mb-12">
                    <div className="flex items-center gap-3 text-amber-500 font-bold mb-2">
                        <Flame className="w-5 h-5" />
                        <span className="uppercase tracking-widest text-sm">Dimension</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black mb-4 text-white">Aspirant Arena ⚔️</h1>
                    <p className="text-slate-400 max-w-2xl">
                        Conquer competitive exams through deliberate practice. Mock tests, daily GK scrolls, and syllabus tracking.
                    </p>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-8">
                        {/* Daily GK Scroll */}
                        <div className="glass p-8 rounded-3xl border border-amber-500/10 relative overflow-hidden">
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-3 bg-amber-500/10 rounded-2xl">
                                    <Clock className="w-8 h-8 text-amber-500" />
                                </div>
                                <div className="px-4 py-1.5 bg-red-500/20 rounded-full text-red-400 text-[10px] font-black uppercase tracking-widest animate-pulse">
                                    Live Challenge
                                </div>
                            </div>
                            <h2 className="text-3xl font-black mb-2 text-white">📜 Daily GK Scroll</h2>
                            <p className="text-slate-400 mb-8">10 Minutes. 10 Questions. Double XP if you strike 100%.</p>

                            <div className="space-y-4 mb-8">
                                {['Current Affairs - Feb 26', 'Economic Survey Highlights', 'World Geography Quiz'].map((item) => (
                                    <div key={item} className="flex items-center gap-3 p-4 glass rounded-2xl hover:border-amber-500/30 transition-all cursor-pointer">
                                        <ScrollText className="w-4 h-4 text-slate-500" />
                                        <span className="font-bold text-slate-300">{item}</span>
                                    </div>
                                ))}
                            </div>

                            <button className="btn w-full justify-center text-white" style={{ background: 'linear-gradient(135deg, #d97706, #f59e0b)' }}>
                                Start Daily Scroll
                            </button>
                        </div>
                    </div>

                    <div className="space-y-6">
                        {/* Arena Events */}
                        <div className="glass p-8 rounded-3xl">
                            <h4 className="font-black text-xl mb-6 text-white">🏟️ Arena Events</h4>
                            <div className="space-y-6">
                                {exams.map((e) => (
                                    <div key={e.title} className="flex gap-4 group cursor-pointer">
                                        <div className="w-12 h-12 shrink-0 glass rounded-xl flex items-center justify-center font-bold text-slate-500 group-hover:text-amber-500 transition-colors text-xs">
                                            {e.date}
                                        </div>
                                        <div>
                                            <div className="font-bold text-slate-200 text-sm leading-tight mb-1">{e.title}</div>
                                            <span className={`text-[10px] font-black uppercase ${e.status === 'Live' ? 'text-green-400' : 'text-amber-500'}`}>{e.status}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Syllabus Tracker */}
                        <div className="glass p-6 rounded-3xl">
                            <div className="flex items-center gap-3 mb-4">
                                <AlertTriangle className="w-5 h-5 text-red-400" />
                                <span className="font-black text-sm text-slate-300">SYLLABUS TRACKER</span>
                            </div>
                            <div className="space-y-4">
                                <div>
                                    <div className="flex justify-between text-[10px] font-black text-slate-500 mb-2">
                                        <span>GENERAL STUDIES</span><span>72%</span>
                                    </div>
                                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                                        <div className="w-[72%] h-full bg-indigo-500 rounded-full" />
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between text-[10px] font-black text-slate-500 mb-2">
                                        <span>QUANTITATIVE</span><span>45%</span>
                                    </div>
                                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                                        <div className="w-[45%] h-full bg-amber-500 rounded-full" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Exams;
