import React from 'react';

const Footer = () => {
    return (
        <footer className="py-16 border-t border-slate-800/50 mt-20 px-6">
            <div className="container">
                <div className="flex flex-col md:flex-row justify-between items-start gap-12">
                    <div className="max-w-xs">
                        <div className="text-2xl font-black bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent mb-3">
                            🎮 LearnQuest
                        </div>
                        <p className="text-slate-500 text-sm leading-relaxed">
                            Gamifying education for the next generation. Learn, play, conquer.
                        </p>
                    </div>
                    <div className="flex gap-16">
                        <div className="flex flex-col gap-3">
                            <span className="font-bold text-slate-300 text-sm mb-1">Dimensions</span>
                            <a href="/school" className="text-sm text-slate-500 hover:text-indigo-400 transition-colors">School</a>
                            <a href="/coding" className="text-sm text-slate-500 hover:text-indigo-400 transition-colors">Coding</a>
                            <a href="/exams" className="text-sm text-slate-500 hover:text-indigo-400 transition-colors">Exams</a>
                        </div>
                        <div className="flex flex-col gap-3">
                            <span className="font-bold text-slate-300 text-sm mb-1">Community</span>
                            <a href="#" className="text-sm text-slate-500 hover:text-indigo-400 transition-colors">Discord</a>
                            <a href="#" className="text-sm text-slate-500 hover:text-indigo-400 transition-colors">GitHub</a>
                            <a href="#" className="text-sm text-slate-500 hover:text-indigo-400 transition-colors">Twitter</a>
                        </div>
                    </div>
                </div>
                <div className="mt-12 pt-8 border-t border-slate-900 text-center text-xs text-slate-600 font-medium">
                    © 2026 LearnQuest. All rights reserved. Built for the future of learning.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
