import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const Timeline = ({ leaders }) => {
    const navigate = useNavigate();

    const sortedLeaders = [...leaders].sort((a, b) => {
        const yearA = parseInt(a.term.split(/[-–,]/)[0]);
        const yearB = parseInt(b.term.split(/[-–,]/)[0]);
        return yearA - yearB;
    });

    return (
        <div className="relative min-h-screen bg-transparent text-slate-900 dark:text-white pt-20 pb-40 overflow-hidden font-sans transition-colors duration-500">
            {/* Background Texture & Overlays */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/notebook.png')] opacity-[0.05] pointer-events-none"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-blue-900/5 dark:from-blue-900/10 via-transparent to-black/5 dark:to-black/20 pointer-events-none"></div>



            {/* Subtle Dark Gradient Overlay (Only in Dark Mode) */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#050811] to-transparent pointer-events-none opacity-0 dark:opacity-100 transition-opacity duration-500"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                {/* Header Section */}
                <div className="text-center mb-32">
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-6xl font-black mb-8 tracking-tight font-serif text-slate-900 dark:text-white drop-shadow-sm dark:drop-shadow-2xl transition-colors duration-500"
                    >
                        Chronological Journey
                    </motion.h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-orange-500 via-orange-400 to-transparent mx-auto mb-8 rounded-full"></div>
                    <motion.p 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="max-w-2xl mx-auto text-slate-500 dark:text-slate-400 text-lg leading-relaxed font-medium transition-colors duration-500"
                    >
                        Trace the history of India's leadership through the decades, from the dawn of independence to the present day.
                    </motion.p>
                </div>

                {/* Vertical Timeline Container */}
                <div className="relative">
                    {/* Central Vertical Line */}
                    <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-slate-200 dark:bg-slate-800 -translate-x-1/2 transition-colors duration-500">
                        <div className="absolute top-0 bottom-0 w-full bg-gradient-to-b from-orange-500 via-transparent to-green-500/50"></div>
                    </div>

                    <div className="space-y-32">
                        {sortedLeaders.map((leader, index) => {
                            const isEven = index % 2 === 0;
                            const startYear = leader.term.split(/[-–,]/)[0].trim();
                            const endYear = leader.term.split(/[-–,]/)[1]?.trim() || "Present";

                            return (
                                <div key={leader.id} className="relative flex items-center justify-center">
                                    {/* Timeline Node Dot */}
                                    <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#fffaf5] dark:bg-[#0a0f1e] border-2 border-orange-500 z-20 shadow-[0_0_15px_rgba(249,115,22,0.4)] dark:shadow-[0_0_15px_rgba(249,115,22,0.6)] group-hover:scale-125 transition-all duration-300"></div>

                                    {/* Content Wrapper */}
                                    <div className={`flex w-full ${isEven ? 'justify-end md:pr-[50%]' : 'justify-start md:pl-[50%]'}`}>
                                        <motion.div
                                            initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true, margin: "-100px" }}
                                            transition={{ duration: 0.8, ease: "easeOut" }}
                                            onClick={() => navigate(`/leader/${leader.id}`)}
                                            className={`relative w-full md:max-w-md p-6 bg-white/60 dark:bg-[#1e293b]/60 backdrop-blur-md border border-white dark:border-slate-700/50 rounded-2xl cursor-pointer hover:border-orange-500/50 transition-all duration-500 group shadow-xl dark:shadow-2xl ${isEven ? 'mr-12' : 'ml-12'}`}
                                        >
                                            {/* Decorative Gradient Background on Hover */}
                                            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>

                                            {/* Top Metadata: Year and Role */}
                                            <div className="flex justify-between items-center mb-6">
                                                <div className="px-3 py-1 bg-slate-50 dark:bg-[#1e293b] rounded-lg border border-slate-200 dark:border-slate-700/50 shadow-sm transition-colors duration-500">
                                                    <span className="text-[10px] font-black text-orange-600 dark:text-orange-400 tracking-wider">
                                                        {startYear} — {endYear}
                                                    </span>
                                                </div>
                                                <span className={`text-[9px] font-black uppercase tracking-[0.2em] ${leader.role === 'Prime Minister' ? 'text-blue-600 dark:text-blue-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
                                                    {leader.role}
                                                </span>
                                            </div>

                                            {/* Core Info: Image and Name */}
                                            <div className="flex gap-5">
                                                <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-slate-200 dark:border-slate-700/50 shadow-md group-hover:scale-105 transition-all duration-500">
                                                    <img src={leader.image} alt={leader.name} className="w-full h-full object-cover grayscale-[10%] dark:grayscale-[20%] group-hover:grayscale-0 transition-all" />
                                                </div>
                                                <div className="flex flex-col justify-center">
                                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors mb-1 tracking-tight">{leader.name}</h3>
                                                    <p className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">{leader.party}</p>
                                                </div>
                                            </div>

                                            {/* Description Snippet */}
                                            <div className="mt-5 border-t border-slate-100 dark:border-slate-800/50 pt-4">
                                                <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed line-clamp-2 opacity-80 group-hover:opacity-100 transition-opacity italic">
                                                    {leader.description || `Leading India through a pivotal era of modernization and growth...`}
                                                </p>
                                            </div>

                                            {/* Side Accent Line */}
                                            <div className={`absolute top-1/2 -translate-y-1/2 w-1 h-2/3 rounded-full ${isEven ? 'right-0 bg-orange-500' : 'left-0 bg-orange-500'} opacity-0 group-hover:opacity-100 transition-opacity shadow-[0_0_10px_rgba(249,115,22,0.5)]`}></div>
                                        </motion.div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Timeline;
