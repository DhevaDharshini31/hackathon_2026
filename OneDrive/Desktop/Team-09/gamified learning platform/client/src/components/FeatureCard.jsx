import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const FeatureCard = ({ title, description, icon: Icon, color, path, emoji }) => {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="glass rounded-3xl p-8 group relative overflow-hidden hover:border-indigo-500/30 transition-all duration-300"
        >
            <div className="text-4xl mb-6">{emoji}</div>
            <h3 className="text-2xl font-black mb-3 text-white">{title}</h3>
            <p className="text-slate-400 mb-8 leading-relaxed text-sm">{description}</p>
            <Link
                to={path}
                className="btn btn-outline w-full justify-center group-hover:bg-indigo-600 group-hover:text-white group-hover:border-transparent transition-all duration-300"
            >
                Enter Dimension <ArrowUpRight className="w-4 h-4" />
            </Link>

            {/* Decorative gradient */}
            <div className={`absolute -right-8 -top-8 w-32 h-32 rounded-full blur-3xl opacity-10 ${color}`} />
        </motion.div>
    );
};

export default FeatureCard;
