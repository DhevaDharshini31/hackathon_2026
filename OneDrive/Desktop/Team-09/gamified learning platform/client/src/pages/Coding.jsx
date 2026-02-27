import React from 'react';
import { Terminal, Cpu, Zap, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const Coding = () => {
    const challenges = [
        { title: 'Variable Vortex', difficulty: 'Easy', lang: 'Python', xp: 300 },
        { title: 'Array Abyss', difficulty: 'Medium', lang: 'JavaScript', xp: 600 },
        { title: 'Recursion Realm', difficulty: 'Hard', lang: 'C++', xp: 1200 },
    ];

    const codeLines = [
        { text: '// Fix the errors below', cls: 'text-slate-500 mb-2' },
        { text: 'function calculateThrust(p, m) {', cls: 'text-pink-400' },
        { text: '  let force = p * m', cls: 'text-slate-300 ml-4', hasError: true },
        { text: '  return force', cls: 'text-slate-300 ml-4' },
        { text: '}', cls: 'text-pink-400' },
    ];

    return (
        <div className="pt-32 pb-20 px-6">
            <div className="container">
                <header className="mb-12">
                    <div className="flex items-center gap-3 text-purple-400 font-bold mb-2">
                        <Terminal className="w-5 h-5" />
                        <span className="uppercase tracking-widest text-sm">Dimension</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black mb-4 text-white">Coding Galaxy 🚀</h1>
                    <p className="text-slate-400 max-w-2xl">
                        Real-time IDE challenges. Battle boss bugs, join inter-galactic hackathons, and learn the languages of the future.
                    </p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 space-y-6">
                        {/* Active Mission */}
                        <div className="glass p-8 rounded-3xl relative overflow-hidden group">
                            <div className="flex items-start justify-between mb-8">
                                <div>
                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-widest mb-4">
                                        🔴 Active Mission
                                    </div>
                                    <h2 className="text-3xl font-black mb-2 text-white">The Bug Swarm</h2>
                                    <p className="text-slate-400">Identify and fix 5 syntax errors in the reactor control script.</p>
                                </div>
                                <Cpu className="w-12 h-12 text-indigo-500/30 group-hover:text-indigo-400 transition-colors" />
                            </div>

                            <div className="bg-[#0a0f1a] rounded-2xl p-6 font-mono text-sm border border-slate-800 mb-8 overflow-x-auto">
                                {codeLines.map((line, i) => (
                                    <div key={i} className={line.cls}>
                                        {line.text}
                                        {line.hasError && (
                                            <span className="bg-red-500/20 text-red-400 border-b border-red-500 ml-1">{'?'}</span>
                                        )}
                                    </div>
                                ))}
                            </div>

                            <button className="btn btn-primary w-full justify-center">
                                Deploy Fix <Zap className="w-4 h-4 fill-current" />
                            </button>
                        </div>

                        {/* Challenge Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {challenges.map((c, i) => (
                                <motion.div
                                    key={c.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="glass p-6 rounded-3xl hover:border-purple-500/30 transition-all group cursor-pointer"
                                >
                                    <div className="flex justify-between items-start mb-4">
                                        <span className="text-[10px] font-black text-purple-400 bg-purple-500/10 px-2 py-1 rounded uppercase">{c.lang}</span>
                                        <Star className="w-4 h-4 text-slate-700 group-hover:text-amber-500 transition-colors" />
                                    </div>
                                    <h4 className="font-bold text-lg mb-1 text-white">{c.title}</h4>
                                    <div className="text-xs text-slate-500 mb-4">{c.difficulty} Complexity</div>
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="font-black text-indigo-400">+{c.xp} XP</span>
                                        <span className="text-purple-400 font-bold">{'Start →'}</span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        <div className="glass p-6 rounded-3xl">
                            <h4 className="font-black text-xl mb-6 text-white">⚙️ Compiler Status</h4>
                            <div className="space-y-5">
                                <div>
                                    <div className="flex justify-between text-xs font-bold uppercase text-slate-500 mb-2">
                                        <span>Logic</span>
                                        <span className="text-green-400">Optimal</span>
                                    </div>
                                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                                        <div className="w-[85%] h-full bg-green-500 rounded-full" />
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between text-xs font-bold uppercase text-slate-500 mb-2">
                                        <span>Syntax</span>
                                        <span className="text-amber-400">Warning</span>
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

export default Coding;
