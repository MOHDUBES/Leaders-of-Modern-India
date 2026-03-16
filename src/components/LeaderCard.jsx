import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
const LeaderCard = ({ leader }) => {
    const navigate = useNavigate();
    const [imgError, setImgError] = React.useState(false);

    // Get initials for fallback
    const initials = leader.name.split(' ').map(n => n[0]).join('').substring(0, 2);

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            whileHover={{ scale: 1.03, y: -5 }}
            transition={{ duration: 0.3 }}
            onClick={() => navigate(`/leader/${leader.id}`)}
            className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-md hover:shadow-xl cursor-pointer border border-slate-100 dark:border-slate-700 group flex flex-col h-full"
        >
            <div className="relative overflow-hidden aspect-[3/4] bg-slate-200 dark:bg-slate-700 flex-shrink-0">
                {!imgError ? (
                    <>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 opacity-80 transition-opacity group-hover:opacity-70" />
                        <img
                            src={leader.image}
                            alt={leader.name}
                            onError={() => setImgError(true)}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 object-center"
                            loading="lazy"
                        />
                    </>
                ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800">
                        <span className="text-4xl font-bold text-slate-400 dark:text-slate-500">{initials}</span>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10" />
                    </div>
                )}
                <div className="absolute bottom-0 left-0 right-0 p-4 z-20">
                    <p className="text-orange-300 font-medium text-xs tracking-wider uppercase mb-1 drop-shadow-md">{leader.term}</p>
                    <h3 className="text-white text-xl font-bold leading-tight drop-shadow-lg">{leader.name}</h3>
                </div>
            </div>
            <div className="p-4 flex-grow flex flex-col justify-between">
                <div>
                    <div className="flex items-center flex-wrap gap-2 mb-3">
                        <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium border ${leader.role === 'Prime Minister'
                            ? 'bg-blue-50 border-blue-100 text-blue-700 dark:bg-blue-900/20 dark:border-blue-800 dark:text-blue-300'
                            : 'bg-green-50 border-green-100 text-green-700 dark:bg-green-900/20 dark:border-green-800 dark:text-green-300'
                            }`}>
                            {leader.role}
                        </span>
                        {leader.party && (
                            <span className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-[140px] italic">
                                {leader.party}
                            </span>
                        )}
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-4 leading-relaxed">
                        {leader.achievements}
                    </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700 flex justify-between items-center">
                    <span className="text-xs text-slate-400 dark:text-slate-500">{leader.dob.split('-')[0]} - {leader.dod ? leader.dod.split('-')[0] : 'Present'}</span>
                    <span className="text-xs font-semibold text-orange-600 dark:text-orange-400 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                        Read Profile
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                    </span>
                </div>
            </div>
        </motion.div>
    );
};

export default LeaderCard;
