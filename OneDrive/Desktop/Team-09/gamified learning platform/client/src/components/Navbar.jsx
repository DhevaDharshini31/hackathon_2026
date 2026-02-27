import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bolt, User, Menu, X } from 'lucide-react';

const Navbar = () => {
    const location = useLocation();
    const [mobileOpen, setMobileOpen] = useState(false);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'School', path: '/school' },
        { name: 'Coding', path: '/coding' },
        { name: 'Exams', path: '/exams' },
        { name: 'Leaderboard', path: '/leaderboard' },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass h-16 flex items-center px-6 lg:px-12 justify-between">
            <Link to="/" className="text-2xl font-black bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                🎮 LearnQuest
            </Link>

            {/* Desktop Nav */}
            <ul className="hidden md:flex gap-8">
                {navLinks.map((link) => (
                    <li key={link.path}>
                        <Link
                            to={link.path}
                            className={`text-sm font-semibold transition-colors duration-200 hover:text-indigo-400 ${location.pathname === link.path ? 'text-indigo-400' : 'text-slate-400'
                                }`}
                        >
                            {link.name}
                        </Link>
                    </li>
                ))}
            </ul>

            <div className="flex items-center gap-4">
                {/* XP Pill */}
                <div className="hidden sm:flex items-center gap-3 px-3 py-1.5 rounded-full glass">
                    <Bolt className="w-4 h-4 text-amber-400" />
                    <div className="flex flex-col">
                        <span className="text-[10px] font-bold text-slate-400 leading-none">LVL 12</span>
                        <div className="w-16 h-1 bg-slate-700 rounded-full mt-1 overflow-hidden">
                            <div className="w-3/4 h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" />
                        </div>
                    </div>
                    <img
                        src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
                        alt="Avatar"
                        className="w-7 h-7 rounded-full border-2 border-indigo-500/50"
                    />
                </div>

                <Link to="/profile" className="p-2 rounded-full hover:bg-slate-800 transition-colors text-slate-400 hover:text-indigo-400">
                    <User className="w-5 h-5" />
                </Link>

                {/* Mobile Menu Button */}
                <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 text-slate-400">
                    {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
            </div>

            {/* Mobile Menu */}
            {mobileOpen && (
                <div className="absolute top-16 left-0 right-0 glass p-6 md:hidden border-t border-slate-800">
                    <ul className="flex flex-col gap-4">
                        {navLinks.map((link) => (
                            <li key={link.path}>
                                <Link
                                    to={link.path}
                                    onClick={() => setMobileOpen(false)}
                                    className={`block text-sm font-semibold py-2 ${location.pathname === link.path ? 'text-indigo-400' : 'text-slate-400'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
