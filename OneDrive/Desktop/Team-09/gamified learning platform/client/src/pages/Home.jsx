import React from 'react';
import Hero from '../components/Hero';
import FeatureCard from '../components/FeatureCard';
import { GraduationCap, Code, Flame } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
    const worlds = [
        {
            title: 'Math Kingdom',
            description: 'Venture into school subjects through immersive stories. Solve algebra dragons and geometry mazes.',
            icon: GraduationCap,
            color: 'bg-indigo-500',
            path: '/school',
            emoji: '🏰'
        },
        {
            title: 'Coding Galaxy',
            description: 'Real-time IDE challenges. Battle boss bugs, join inter-galactic hackathons, and learn Python/JS.',
            icon: Code,
            color: 'bg-purple-500',
            path: '/coding',
            emoji: '🚀'
        },
        {
            title: 'Aspirant Arena',
            description: 'Conquer Government Exams. UPSC, SSC, and Banking quests with mock tests and daily GK scrolls.',
            icon: Flame,
            color: 'bg-amber-500',
            path: '/exams',
            emoji: '⚔️'
        }
    ];

    return (
        <main>
            <Hero />

            {/* Dimensions Section */}
            <section className="py-24 px-6">
                <div className="container">
                    <div className="text-center mb-16">
                        <motion.h2
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-5xl font-black mb-4"
                        >
                            Choose Your{' '}
                            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                                Dimension
                            </span>
                        </motion.h2>
                        <p className="text-slate-500 font-medium">Click to enter portals to different learning universes</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {worlds.map((world, index) => (
                            <motion.div
                                key={world.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.15 }}
                            >
                                <FeatureCard {...world} />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Quote Section */}
            <section className="py-20 px-6">
                <div className="glass container rounded-[2rem] p-12 md:p-20 text-center relative overflow-hidden">
                    <div className="relative z-10 max-w-2xl mx-auto">
                        <h3 className="text-3xl md:text-5xl font-black mb-6 leading-tight">
                            {'"'}Learning should feel like a{' '}
                            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent italic">
                                victory
                            </span>
                            , not a chore.{'"'}
                        </h3>
                        <p className="text-slate-400 text-lg">Join the revolution where education meets entertainment.</p>
                    </div>
                    <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[100px] rounded-full" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 blur-[100px] rounded-full" />
                </div>
            </section>
        </main>
    );
};

export default Home;
