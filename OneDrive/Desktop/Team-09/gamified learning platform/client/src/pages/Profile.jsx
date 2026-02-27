import React from 'react';
import { Settings, Shield, Zap, Award, History, TrendingUp } from 'lucide-react';

const Profile = () => {
    const stats = [
        { label: 'Courses Done', value: '14' },
        { label: 'Total XP', value: '18,400' },
        { label: 'Rank', value: '#1,241' },
        { label: 'Coins', value: '2,450' },
    ];

    const badges = [
        { name: 'Algebra Scout', icon: '🛡️' },
        { name: 'Fast Fingers', icon: '⚡' },
        { name: 'Early Bird', icon: '🌅' },
        { name: 'Problem Solver', icon: '🧩' },
        { name: 'Bug Hunter', icon: '🐛' },
    ];

    return (
        <div className="pt-32 pb-20 px-6">
            <div className="container">
                {/* Header Card */}
                <div className="glass rounded-3xl p-8 md:p-12 mb-12 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8">
                        <button className="p-3 glass rounded-2xl hover:bg-slate-800 transition-colors">
                            <Settings className="w-5 h-5 text-slate-400" />
                        </button>
                    </div>

                    <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
                        <div className="relative">
                            <div className="w-36 h-36 rounded-full border-4 border-indigo-500/30 p-1.5">
                                <img
                                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
                                    alt="Avatar"
                                    className="w-full h-full rounded-full bg-slate-900"
                                />
                            </div>
                            <div className="absolute bottom-1 right-1 w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center border-4 border-[#0f172a]">
                                <Shield className="w-5 h-5 text-white fill-current" />
                            </div>
                        </div>

                        <div className="text-center md:text-left">
                            <h1 className="text-4xl md:text-5xl font-black mb-2 text-white">
                                Felix <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Questor</span>
                            </h1>
                            <p className="text-slate-400 font-medium mb-6 flex items-center justify-center md:justify-start gap-2">
                                <Zap className="w-4 h-4 text-amber-500 fill-current" /> Level 12 Dimension Traveler
                            </p>

                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                {stats.map((s) => (
                                    <div key={s.label} className="glass p-4 rounded-2xl text-center md:text-left">
                                        <div className="text-xs font-black text-slate-500 uppercase tracking-widest mb-1">{s.label}</div>
                                        <div className="text-xl font-black text-white">{s.value}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-8">
                        {/* Badges */}
                        <div className="glass rounded-3xl p-8">
                            <h3 className="text-2xl font-black mb-8 flex items-center gap-2 text-white">
                                <Award className="w-6 h-6 text-indigo-400" /> Badges Earned
                            </h3>
                            <div className="grid grid-cols-3 sm:grid-cols-5 gap-6">
                                {badges.map((b) => (
                                    <div key={b.name} className="text-center group cursor-pointer">
                                        <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center text-3xl mb-3 group-hover:scale-110 transition-transform">
                                            {b.icon}
                                        </div>
                                        <span className="font-bold text-slate-400 group-hover:text-indigo-300 transition-colors text-xs leading-tight block">{b.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Recent Activity */}
                        <div className="glass rounded-3xl p-8">
                            <h3 className="text-2xl font-black mb-8 flex items-center gap-2 text-white">
                                <History className="w-6 h-6 text-purple-400" /> Recent Activity
                            </h3>
                            <div className="space-y-4">
                                {[
                                    { act: 'Completed Algebra Lvl 3', time: '2h ago', xp: '+450' },
                                    { act: 'Joined JavaScript Hackathon', time: '1d ago', xp: '+1200' },
                                    { act: 'Achieved 10-day Streak', time: '2d ago', xp: '+500' },
                                ].map((a, i) => (
                                    <div key={i} className="flex items-center justify-between p-4 glass rounded-2xl">
                                        <div className="flex items-center gap-3">
                                            <div className="w-2 h-2 rounded-full bg-indigo-500" />
                                            <span className="font-bold text-slate-300">{a.act}</span>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-sm font-black text-indigo-400">{a.xp}</div>
                                            <div className="text-[10px] font-bold text-slate-500 uppercase">{a.time}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        <div className="glass p-8 rounded-3xl">
                            <h4 className="font-black text-xl mb-6 flex items-center gap-2 text-white">
                                <TrendingUp className="w-5 h-5 text-indigo-400" /> Level Progress
                            </h4>
                            <div className="text-center mb-6">
                                <div className="text-4xl font-black text-white">
                                    1,240 <span className="text-slate-500 text-sm">/ 2,000 XP</span>
                                </div>
                                <div className="text-xs font-bold text-indigo-400 mt-1 uppercase tracking-widest">Next Level: 13</div>
                            </div>
                            <div className="h-4 bg-slate-800 rounded-full overflow-hidden p-0.5">
                                <div className="w-[62%] h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" />
                            </div>
                            <p className="text-xs text-center text-slate-500 mt-4 leading-relaxed">
                                Complete <strong className="text-indigo-400">3 more quests</strong> today to reach Level 13!
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
