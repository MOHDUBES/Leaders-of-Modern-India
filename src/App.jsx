import React, { useState, useEffect } from 'react';
import { Link, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Globe, MapPin } from 'lucide-react';
import Header from './components/Header';
import Home from './components/Home';
import LeaderList from './components/LeaderList';
import LeaderPage from './components/LeaderPage';
import Timeline from './components/Timeline';

import { SkeletonGrid } from './components/Skeleton';
import { leaders } from './data/leaders';
import './App.css';

// Professional Page Wrapper
const PageTransition = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -15 }}
    transition={{ duration: 0.5, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

const CategoryPage = ({ role, searchTerm, setSearchTerm }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, [role]);

  // Filter leaders by role and search term
  const filteredLeaders = leaders.filter(leader => {
    const matchesRole = role ? leader.role === role : true;
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch = !searchTerm ||
      leader.name.toLowerCase().includes(searchLower) ||
      (leader.party && leader.party.toLowerCase().includes(searchLower)) ||
      leader.achievements.toLowerCase().includes(searchLower);

    return matchesRole && matchesSearch;
  });

  return (
    <PageTransition>
      <div className="container mx-auto px-4 pt-10 pb-20 max-w-7xl relative z-10">
        <div className="mb-12 text-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-block px-4 py-1.5 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 rounded-full text-xs font-bold tracking-widest uppercase mb-4"
          >
            {role === 'Prime Minister' ? 'Head of Government' : 'Head of State'}
          </motion.div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white mb-6 font-serif tracking-tight">
            {role === 'Prime Minister' ? 'Prime Ministers of India' : 'Presidents of India'}
          </h1>
          <div className="h-1.5 w-32 bg-gradient-to-r from-orange-500 via-white to-green-600 mx-auto rounded-full shadow-lg"></div>
        </div>

        {isLoading ? (
          <SkeletonGrid count={8} />
        ) : filteredLeaders.length > 0 ? (
          <LeaderList leaders={filteredLeaders} />
        ) : (
          <div className="text-center py-20 bg-white/50 dark:bg-slate-900/50 rounded-3xl backdrop-blur-sm border border-slate-100 dark:border-slate-800">
            <p className="text-xl text-slate-500 dark:text-slate-400">No leaders found.</p>
          </div>
        )}
      </div>
    </PageTransition>
  );
};

function App() {
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="min-h-screen bg-[#fafaf9] dark:bg-[#020617] transition-colors duration-500 font-sans selection:bg-orange-200 dark:selection:bg-orange-900/30 overflow-x-hidden relative">
      
      {/* ─── Heritage Tricolor Background ─────────────────────────── */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-orange-50/50 via-white to-green-50/30 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 transition-colors duration-1000" />
        
        {/* Global Ashoka Chakra Watermark - Centered and Rotating */}
        <div className="absolute inset-0 flex items-start justify-center pt-[12vh] opacity-[0.08] dark:opacity-[0.05] overflow-hidden">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
            animate={{ opacity: 1, scale: 1, rotate: 360 }}
            transition={{ 
                opacity: { duration: 2.5, ease: "easeOut" },
                scale: { duration: 2.5, ease: "easeOut" },
                rotate: { duration: 100, repeat: Infinity, ease: "linear" }
            }}
            className="w-[350px] h-[350px] sm:w-[70vh] sm:h-[70vh] md:w-[80vh] md:h-[80vh] bg-no-repeat bg-center bg-contain"
            style={{ backgroundImage: 'url("https://upload.wikimedia.org/wikipedia/commons/1/17/Ashoka_Chakra.svg")' }}
          />
        </div>

        {/* Subtle noise pattern */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/notebook.png')] opacity-[0.03] dark:opacity-[0.05] pointer-events-none"></div>
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <main className="flex-grow">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={
                <PageTransition>
                  <Home />
                </PageTransition>
              } />
              <Route path="/prime-ministers" element={
                <PageTransition>
                  <CategoryPage role="Prime Minister" searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
                </PageTransition>
              } />
              <Route path="/presidents" element={
                <PageTransition>
                  <CategoryPage role="President" searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
                </PageTransition>
              } />
                <Route path="/timeline" element={
                  <PageTransition>
                    <Timeline leaders={leaders} />
                  </PageTransition>
                } />
              <Route path="/leader/:id" element={
                <PageTransition>
                  <LeaderPage />
                </PageTransition>
              } />
            </Routes>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

export default App;
