import React from 'react';
import { Trophy, TrendingUp, Crown } from 'lucide-react';
import { motion } from 'framer-motion';

const Leaderboard = () => {
    const players = [
        { rank: 1, name: 'AlexTheWizard', xp: '45,200', level: 42, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex' },
        { rank: 2, name: 'Luna_Star', xp: '42,150', level: 39, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Luna' },
        { rank: 3, name: 'CyberKnight', xp: '39,800', level: 37, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Cyber' },
        { rank: 4, name: 'GeoMaster', xp: '35,400', level: 34, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Geo' },
        { rank: 5, name: 'FastCoder', xp: '32,100', level: 31, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Code' },
    ];

    const rankColors = ['text-amber-400 bg-amber-400/10 border-amber-400/30', 'text-slate-300 bg-slate-300/10 border-slate-300/20', 'text-orange-400 bg-orange-400/10 border-orange-400/20'];

    return (
        <div className="pt-32 pb-20 px-6">
            <div className="container max-w-4xl">
                <header className="text-center mb-16">
                    <h1 className="text-5xl font-black mb-4 flex items-center justify-center gap-4 text-white">
                        <Trophy className="w-10 h-10 text-amber-400" />
                        Hall of Fame
                    </h1>
                    <p className="text-slate-500 font-medium">Only the elite questors make it here. Will you be next?</p>
                </header>

                {/* Top 3 Podium */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    {players.slice(0, 3).map((p, i) => (
                        <motion.div
                            key={p.name}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className={`glass p-8 rounded-3xl text-center relative border ${rankColors[i]}`}
                        >
                            {i === 0 && <Crown className="w-10 h-10 text-amber-400 absolute -top-5 left-1/2 -translate-x-1/2" />}
                            <img src={p.avatar} alt="" className="w-20 h-20 rounded-full mx-auto mb-4 border-4 border-slate-800" />
                            <h3 className="font-black text-xl mb-1 text-white">{p.name}</h3>
                            <div className="text-indigo-400 font-bold mb-4">LVL {p.level}</div>
                            <div className="bg-slate-900/50 py-3 rounded-xl">
                                <div className="text-xs font-bold text-slate-500 tracking-widest uppercase mb-1">Total XP</div>
                                <div className="text-2xl font-black text-white">{p.xp}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Full List */}
                <div className="glass rounded-3xl overflow-hidden">
                    <div className="p-6 border-b border-slate-800 flex justify-between items-center">
                        <div className="flex items-center gap-2 font-black text-slate-300">
                            <TrendingUp className="w-4 h-4 text-indigo-400" /> TOP QUESTORS
                        </div>
                        <div className="text-xs font-bold text-slate-500 uppercase">Season 4</div>
                    </div>
                    <div className="divide-y divide-slate-800/50">
                        {players.map((p) => (
                            <div key={p.name} className="p-6 flex items-center justify-between hover:bg-slate-800/20 transition-colors group">
                                <div className="flex items-center gap-6">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-sm ${p.rank === 1 ? 'bg-amber-400 text-slate-900' : 'bg-slate-800 text-slate-400'}`}>
                                        {p.rank}
                                    </div>
                                    <img src={p.avatar} alt="" className="w-10 h-10 rounded-full group-hover:scale-110 transition-transform" />
                                    <div>
                                        <div className="font-bold text-white">{p.name}</div>
                                        <div className="text-[10px] font-bold text-slate-500 uppercase">Diamond Tier</div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="font-black text-white">{p.xp} <span className="text-indigo-500 text-xs">XP</span></div>
                                    <div className="text-[10px] font-bold text-slate-500 uppercase">Rank #{p.rank}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Leaderboard;
