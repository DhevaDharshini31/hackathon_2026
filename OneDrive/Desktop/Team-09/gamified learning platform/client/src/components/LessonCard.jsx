import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Lock, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const LessonCard = ({ lesson, progress }) => {
    const isLocked = progress?.status === 'locked' && lesson.order > 1;
    const isCompleted = progress?.status === 'completed';

    return (
        <motion.div
            whileHover={!isLocked ? { scale: 1.02 } : {}}
            className={`glass rounded-3xl p-6 relative overflow-hidden transition-all duration-300 ${isLocked ? 'opacity-50 grayscale' : 'hover:border-indigo-500/30'}`}
        >
            <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-black uppercase tracking-widest text-indigo-400 bg-indigo-500/10 px-2 py-1 rounded">
                    {lesson.category}
                </span>
                {isCompleted ? (
                    <CheckCircle className="w-5 h-5 text-green-400" />
                ) : isLocked ? (
                    <Lock className="w-5 h-5 text-slate-500" />
                ) : null}
            </div>

            <h3 className="text-xl font-bold mb-2 text-white">{lesson.title}</h3>
            <p className="text-sm text-slate-400 mb-6 line-clamp-2">{lesson.description}</p>

            <div className="flex items-center justify-between">
                <div className="flex -space-x-2">
                    {[1, 2, 3].map((lvl) => (
                        <div
                            key={lvl}
                            className={`w-8 h-8 rounded-full border-2 border-slate-800 flex items-center justify-center text-[10px] font-bold
                ${progress?.currentLevel >= lvl ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-500'}`}
                        >
                            {lvl}
                        </div>
                    ))}
                </div>

                <Link
                    to={isLocked ? '#' : `/lesson/${lesson.id}`}
                    onClick={(e) => isLocked && e.preventDefault()}
                    className={`btn py-2 px-4 text-sm ${isLocked ? 'bg-slate-800 text-slate-500 cursor-not-allowed' : 'btn-primary'}`}
                >
                    {isCompleted ? 'Review' : 'Play'} <Play className="w-3 h-3 fill-current" />
                </Link>
            </div>

            {isLocked && (
                <div className="absolute inset-0 flex items-center justify-center bg-slate-900/50 backdrop-blur-[2px] rounded-3xl">
                    <div className="bg-slate-800 p-3 rounded-full border border-slate-700">
                        <Lock className="w-6 h-6 text-slate-400" />
                    </div>
                </div>
            )}
        </motion.div>
    );
};

export default LessonCard;
