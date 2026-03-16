import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { leaders } from '../data/leaders';


const PageTransition = ({ children }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full"
    >
        {children}
    </motion.div>
);

const ImageCollage = ({ role }) => {
    const roleLeaders = leaders.filter(l => l.role === role);
    return (
        <div className="w-full h-full grid grid-cols-5 grid-rows-3 bg-slate-950 gap-[1px] opacity-60 group-hover:opacity-80 transition-opacity duration-700">
            {roleLeaders.slice(0, 15).map((leader) => (
                <div key={leader.id} className="relative overflow-hidden w-full h-full">
                    <img
                        src={leader.image}
                        alt={leader.name}
                        className="w-full h-full object-cover object-top brightness-110 contrast-110"
                        loading="lazy"
                    />
                </div>
            ))}
        </div>
    );
};

const StatItem = ({ count, label }) => (
    <div className="text-center group">
        <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-6xl md:text-7xl font-bold text-slate-800 dark:text-slate-100 leading-none mb-3"
        >
            {count}
        </motion.p>
        <p className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-400 group-hover:text-orange-500 transition-colors duration-300">
            {label}
        </p>
    </div>
);

const Home = () => {
    return (
        <PageTransition>
            <div className="relative min-h-screen flex flex-col items-center pt-40 pb-32 overflow-hidden px-4">
                


                {/* ─── Hero Section ─────────────────────────────────────────── */}
                <div className="container mx-auto max-w-7xl relative z-10 flex flex-col items-center">
                    <div className="text-center mb-20 md:mb-28 max-w-5xl">
                        <motion.h1 
                            initial={{ opacity: 0, scale: 0.95, y: 40 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                            className="text-4xl sm:text-6xl md:text-[5rem] lg:text-[6.5rem] font-black tracking-tighter mb-10 leading-[1.0] flex flex-col items-center"
                        >
                            <span className="flex flex-wrap justify-center items-center gap-x-4 md:gap-x-6">
                                <span className="bg-gradient-to-r from-[#FF7A18] to-[#E65100] bg-clip-text text-transparent drop-shadow-md">Leaders</span>
                                <span className="text-[#2F3A40] dark:text-slate-200 font-bold opacity-95">of</span>
                            </span>
                            <span className="flex flex-wrap justify-center items-center gap-x-4 md:gap-x-6">
                                <span className="text-[#2F3A40] dark:text-slate-200 font-bold opacity-95">Modern</span>
                                <span className="bg-gradient-to-r from-[#1B8F4B] to-[#2E7D32] bg-clip-text text-transparent drop-shadow-md">India</span>
                            </span>
                        </motion.h1>
                        
                        <motion.p 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6, duration: 1 }}
                            className="text-lg md:text-[1.1rem] text-slate-500 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto font-medium"
                        >
                            Explore the legacy of the visionaries who shaped the world's largest democracy. 
                            Discover the lives and contributions of the Prime Ministers and Presidents of India.
                        </motion.p>
                    </div>

                    {/* ─── Interactive Cards Section ────────────────────────────── */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 w-full max-w-6xl mb-24">
                        {/* Prime Ministers Card */}
                        <Link to="/prime-ministers" className="group">
                            <motion.div 
                                whileHover={{ scale: 1.02, y: -8 }}
                                transition={{ duration: 0.4 }}
                                className="relative h-[420px] rounded-[2.5rem] overflow-hidden shadow-2xl bg-slate-950 border border-slate-800"
                            >
                                <div className="absolute inset-0 scale-105 group-hover:scale-110 transition-transform duration-1000">
                                    <ImageCollage role="Prime Minister" />
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-slate-900/40 to-transparent group-hover:from-blue-900/90 transition-colors duration-500" />
                                
                                <div className="absolute bottom-0 left-0 right-0 p-10 z-20">
                                    <div className="inline-block px-4 py-1.5 bg-blue-600 text-white text-[10px] font-black tracking-widest uppercase rounded-lg mb-4 shadow-lg shadow-blue-600/20">
                                        Head of Government
                                    </div>
                                    <h2 className="text-4xl lg:text-5xl font-black text-white mb-4 font-serif tracking-tight drop-shadow-lg">
                                        Prime Ministers
                                    </h2>
                                    <div className="h-1.5 w-10 bg-blue-600 rounded-full group-hover:w-24 transition-all duration-500 shadow-[0_0_15px_rgba(37,99,235,0.5)]" />
                                </div>
                            </motion.div>
                        </Link>

                        {/* Presidents Card */}
                        <Link to="/presidents" className="group">
                            <motion.div 
                                whileHover={{ scale: 1.02, y: -8 }}
                                transition={{ duration: 0.4 }}
                                className="relative h-[420px] rounded-[2.5rem] overflow-hidden shadow-2xl bg-slate-950 border border-slate-800"
                            >
                                <div className="absolute inset-0 scale-105 group-hover:scale-110 transition-transform duration-1000">
                                    <ImageCollage role="President" />
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-orange-950/90 via-slate-900/40 to-transparent group-hover:from-orange-900/90 transition-colors duration-500" />
                                
                                <div className="absolute bottom-0 left-0 right-0 p-10 z-20">
                                    <div className="inline-block px-4 py-1.5 bg-[#E65100] text-white text-[10px] font-black tracking-widest uppercase rounded-lg mb-4 shadow-lg shadow-orange-600/20">
                                        Head of State
                                    </div>
                                    <h2 className="text-4xl lg:text-5xl font-black text-white mb-4 font-serif tracking-tight drop-shadow-lg">
                                        Presidents
                                    </h2>
                                    <div className="h-1.5 w-10 bg-[#E65100] rounded-full group-hover:w-24 transition-all duration-500 shadow-[0_0_15px_rgba(230,81,0,0.5)]" />
                                </div>
                            </motion.div>
                        </Link>
                    </div>

                    {/* ─── Statistics Section ───────────────────────────── */}
                    <div className="flex flex-row items-center justify-center gap-16 md:gap-32 w-full max-w-4xl py-12 border-t border-slate-200/60 dark:border-slate-800/60">
                        <div className="text-center">
                            <p className="text-4xl md:text-5xl font-black text-slate-800 dark:text-white leading-none mb-2">15</p>
                            <p className="text-[9px] font-black uppercase tracking-widest text-slate-400">Prime Ministers</p>
                        </div>
                        <div className="h-12 w-px bg-slate-200 dark:bg-slate-800" />
                        <div className="text-center">
                            <p className="text-4xl md:text-5xl font-black text-slate-800 dark:text-white leading-none mb-2">15</p>
                            <p className="text-[9px] font-black uppercase tracking-widest text-slate-400">Presidents</p>
                        </div>
                    </div>
                </div>
            </div>
        </PageTransition>
    );
};

export default Home;
