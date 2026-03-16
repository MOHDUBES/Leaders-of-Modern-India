import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    ArrowLeft, Calendar, Flag, Award, BookOpen, Clock, Quote,
    Briefcase, Star, AlertTriangle, Globe, TrendingUp, Heart,
    Mic, User, Map, Book, Medal, MapPin, ArrowLeftRight
} from 'lucide-react';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { Helmet } from 'react-helmet-async';
import { SkeletonHeader } from './Skeleton';
import { leaders } from '../data/leaders';

// ─── Reusable Components ───────────────────────────────────────────────

const SectionContainer = ({ id, icon, title, children }) => (
    <motion.section
        id={id}
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-md mb-12 w-full border border-slate-100 dark:border-slate-800"
    >
        <div className="flex items-center gap-4 mb-8 pb-4 border-b border-slate-100 dark:border-slate-800">
            <div className={`p-3 rounded-xl bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400`}>
                {icon}
            </div>
            <h2 className="text-3xl font-bold font-serif text-slate-900 dark:text-white">
                {title}
            </h2>
        </div>
        <div className="mt-4">
            {children}
        </div>
    </motion.section>
);

const SectionImage = ({ src, caption, alt }) => {
    const [err, setErr] = useState(false);
    if (!src || err) return null;
    return (
        <figure className="w-full flex justify-center mt-4">
            <div className="w-full max-w-sm mx-auto">
                <img
                    src={src}
                    alt={alt || caption || 'Historical photograph'}
                    className="w-full h-auto max-h-[400px] object-cover object-top rounded-xl shadow-md transition-transform duration-500 hover:scale-[1.02]"
                    onError={() => setErr(true)}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                />
                {caption && (
                    <figcaption className="mt-4 px-2 text-sm italic text-slate-500 dark:text-slate-400 text-center border-l-2 border-orange-400 pl-3">
                        {caption}
                    </figcaption>
                )}
            </div>
        </figure>
    );
};

const RichText = ({ text }) => {
    if (!text) return null;
    return (
        <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-lg mb-6 text-justify last:mb-0">
            {text.split('\n\n').map((para, i) => (
                <span key={i} className="block mb-4 last:mb-0">
                    {para.split(/\*\*(.*?)\*\*/g).map((part, j) =>
                        j % 2 === 1 ? <strong key={j} className="font-semibold text-slate-900 dark:text-slate-100">{part}</strong> : part
                    )}
                </span>
            ))}
        </p>
    );
};

// ─── Main Page ──────────────────────────────────────────────────────────

const LeaderPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const leader = leaders.find(l => l.id === id);
    const [mainImgErr, setMainImgErr] = useState(false);
    const [isFavorite, setIsFavorite] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setIsLoading(true);
        const timer = setTimeout(() => setIsLoading(false), 600);
        return () => clearTimeout(timer);
    }, [id]);

    useEffect(() => {
        const favorites = JSON.parse(localStorage.getItem('leader_favorites') || '[]');
        setIsFavorite(favorites.includes(id));
    }, [id]);

    const toggleFavorite = () => {
        const favorites = JSON.parse(localStorage.getItem('leader_favorites') || '[]');
        let updated;
        if (favorites.includes(id)) {
            updated = favorites.filter(favId => favId !== id);
            setIsFavorite(false);
        } else {
            updated = [...favorites, id];
            setIsFavorite(true);
        }
        localStorage.setItem('leader_favorites', JSON.stringify(updated));
    };

    if (!leader) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Leader not found</h2>
                    <button onClick={() => navigate(-1)} className="mt-4 text-orange-600 hover:underline">Go Back</button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-transparent pt-20 pb-12 font-sans selection:bg-orange-200 selection:text-orange-900">
            <Helmet>
                <title>{`${leader.name} | Leaders of Modern India`}</title>
                <meta name="description" content={`Explore the life, achievements, and legacy of ${leader.name}, a prominent leader of modern India.`} />
                <meta property="og:title" content={`${leader.name} - Official Archive`} />
                <meta property="og:description" content={`Biography and historical contributions of ${leader.name}.`} />
                <meta property="og:image" content={leader.image} />
            </Helmet>
            {/* Top Navigation Bar */}
            <div className="container mx-auto px-4 mb-6 flex justify-between items-center">
                <button
                    onClick={() => navigate(-1)}
                    className="group flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-orange-50 dark:bg-slate-900 dark:hover:bg-slate-800 shadow-sm rounded-full text-slate-700 dark:text-slate-300 transition-all border border-slate-200 dark:border-slate-800"
                >
                    <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                    <span className="font-semibold text-sm tracking-wide">BACK TO LEADERS</span>
                </button>
                <div className="flex items-center gap-3">
                </div>
            </div>

            <div className="container mx-auto px-4 max-w-[1400px]">
                {isLoading ? (
                    <SkeletonHeader />
                ) : (
                    <>
                        {/* Hero Header */}
                        <header className="bg-white dark:bg-slate-900 rounded-[2rem] p-10 md:p-14 shadow-xl mb-12 border border-slate-100 dark:border-slate-800 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
                            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3"></div>

                            <div className="relative z-10 grid lg:grid-cols-12 gap-12 items-center">
                                <div className="lg:col-span-8 space-y-6">
                                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-400 font-bold text-sm tracking-wider">
                                        <Star size={16} />
                                        {leader.role.toUpperCase()}
                                    </div>
                                    <h1 className="text-5xl lg:text-7xl font-bold font-serif text-slate-900 dark:text-white leading-tight">
                                        {leader.name}
                                    </h1>
                                    <div className="flex flex-wrap items-center gap-6 text-slate-600 dark:text-slate-400 font-medium text-lg">
                                        <span className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-lg">
                                            <Clock size={20} className="text-blue-500" /> Term: {leader.term}
                                        </span>
                                        {leader.party && (
                                            <span className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-lg">
                                                <Flag size={20} className="text-green-500" /> {leader.party}
                                            </span>
                                        )}
                                    </div>

                                    {leader.quote && (
                                        <blockquote className="mt-8 border-l-4 border-orange-500 pl-6 py-2">
                                            <p className="text-2xl italic text-slate-800 dark:text-slate-200 font-serif leading-relaxed">
                                                "{leader.quote}"
                                            </p>
                                        </blockquote>
                                    )}
                                </div>
                                <div className="lg:col-span-4 flex justify-center">
                                    <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full shadow-2xl p-2 bg-white dark:bg-slate-800 border-4 border-orange-100 dark:border-slate-700 rotate-2 hover:rotate-0 transition-transform duration-500">
                                        {!mainImgErr ? (
                                            <img
                                                src={leader.image}
                                                alt={leader.name}
                                                onError={() => setMainImgErr(true)}
                                                className="w-full h-full object-cover rounded-full object-top"
                                                referrerPolicy="no-referrer"
                                            />
                                        ) : (
                                            <div className="w-full h-full bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center">
                                                <User size={80} className="text-slate-400" />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </header>

                        <div className="w-full relative">

                            {/* Quick Info + Page Index — below hero */}
                            <div className="grid md:grid-cols-2 gap-6 mb-10">

                                {/* Quick Info Card */}
                                <div className="bg-white dark:bg-[#0b1120] p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-800/50 font-sans">
                                    <h3 className="text-slate-800 dark:text-white font-bold tracking-widest uppercase text-xs mb-6 flex items-center gap-2">
                                        QUICK INFO
                                    </h3>
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-4 group">
                                            <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center border border-blue-200 dark:border-blue-800/30 group-hover:border-blue-400 dark:group-hover:border-blue-700/50 transition-colors">
                                                <BookOpen className="text-blue-600 dark:text-blue-400 w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold mb-0.5">POSITION</p>
                                                <p className="text-sm text-slate-800 dark:text-slate-100 font-medium">{leader.id.startsWith('pm') ? 'Prime Minister of India' : 'President of India'}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4 group">
                                            <div className="w-10 h-10 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center border border-orange-200 dark:border-orange-800/30 group-hover:border-orange-400 dark:group-hover:border-orange-700/50 transition-colors">
                                                <Calendar className="text-orange-500 dark:text-orange-400 w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold mb-0.5">BORN</p>
                                                <p className="text-sm text-slate-800 dark:text-slate-100 font-medium">{new Date(leader.dob).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                                            </div>
                                        </div>
                                        {leader.dod && (
                                            <div className="flex items-center gap-4 group">
                                                <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800/50 flex items-center justify-center border border-slate-200 dark:border-slate-700/50 group-hover:border-slate-400 dark:group-hover:border-slate-600/50 transition-colors">
                                                    <Calendar className="text-slate-500 dark:text-slate-400 w-5 h-5" />
                                                </div>
                                                <div>
                                                    <p className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold mb-0.5">DIED</p>
                                                    <p className="text-sm text-slate-800 dark:text-slate-100 font-medium">{new Date(leader.dod).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                                                </div>
                                            </div>
                                        )}
                                        <div className="flex items-center gap-4 group">
                                            <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center border border-green-200 dark:border-green-800/30 group-hover:border-green-400 dark:group-hover:border-green-700/50 transition-colors">
                                                <Calendar className="text-emerald-600 dark:text-emerald-400 w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold mb-0.5">TERM</p>
                                                <p className="text-sm text-slate-800 dark:text-slate-100 font-medium">{leader.term}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4 group">
                                            <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center border border-purple-200 dark:border-purple-800/30 group-hover:border-purple-400 dark:group-hover:border-purple-700/50 transition-colors">
                                                <Flag className="text-purple-600 dark:text-purple-400 w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold mb-0.5">POLITICAL PARTY</p>
                                                <p className="text-sm text-slate-800 dark:text-slate-100 font-medium">{leader.party}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Page Index Card */}
                                <nav className="bg-white dark:bg-[#0b1120] p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-800/50">
                                    <h3 className="text-slate-800 dark:text-white font-bold tracking-widest uppercase text-xs mb-6 flex items-center gap-2">
                                        <BookOpen size={14} className="text-orange-500" /> PAGE INDEX
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {[
                                            { id: 'early-life', label: 'Early Life & Ed.' },
                                            { id: 'political-journey', label: 'Political Journey', check: leader.journey },
                                            { id: 'achievements', label: 'Achievements' },
                                            { id: 'personal-life', label: 'Personal Life', check: leader.personalLife },
                                            { id: 'foreign-policy', label: 'Foreign Policy', check: leader.foreignPolicy },
                                            { id: 'economic-policy', label: 'Economics', check: leader.economicPolicies },
                                            { id: 'speeches', label: 'Speeches', check: leader.famousSpeeches },
                                            { id: 'challenges', label: 'Challenges', check: leader.controversies },
                                            { id: 'awards', label: 'Awards', check: leader.awardsList || leader.awards },
                                            { id: 'books', label: 'Books', check: leader.booksList || leader.books },
                                            { id: 'quotes', label: 'Quotes', check: leader.additionalQuotes },
                                            { id: 'legacy', label: 'Legacy', check: leader.legacy }
                                        ].map((item, idx) => (item.check !== undefined ? item.check : true) && (
                                            <a
                                                key={item.id}
                                                href={`#${item.id}`}
                                                className="px-3 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800/60 shadow-sm border border-slate-300 dark:border-slate-700 hover:border-orange-500 hover:text-orange-600 dark:hover:text-orange-400 rounded-lg transition-colors"
                                            >
                                                {item.label}
                                            </a>
                                        ))}
                                    </div>
                                </nav>

                            </div>

                            {/* Main Content Area */}
                            <main className="w-full space-y-0">

                                {/* 1. Early Life */}
                                <SectionContainer id="early-life" icon={<BookOpen size={28} />} title="Early Life & Education">
                                    <div className="grid lg:grid-cols-12 gap-10 items-center">
                                        <div className="lg:col-span-7 space-y-6">
                                            <RichText text={leader.earlyLife || leader.background} />
                                        </div>
                                        <div className="lg:col-span-5 flex justify-center">
                                            <SectionImage src={leader.earlyLifeImage || leader.image} caption="Early Life Photograph" />
                                        </div>
                                    </div>
                                </SectionContainer>

                                {/* Did You Know Section */}
                                {leader.facts && leader.facts.length > 0 && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        className="bg-orange-50 dark:bg-orange-900/10 p-8 rounded-3xl border border-orange-100 dark:border-orange-800/30 mb-12"
                                    >
                                        <h3 className="text-xl font-bold font-serif text-orange-900 dark:text-orange-400 flex items-center gap-3 mb-6 uppercase tracking-wider">
                                            <Star className="text-orange-500" /> Did You Know?
                                        </h3>
                                        <div className="grid md:grid-cols-3 gap-6">
                                            {leader.facts.map((fact, idx) => (
                                                <div key={idx} className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-orange-100 dark:border-orange-800/20 relative group hover:shadow-md transition-all">
                                                    <div className="absolute top-0 right-0 p-3 text-orange-100 dark:text-orange-900 scale-150 rotate-12 opacity-50 group-hover:scale-125 transition-transform">
                                                        <Quote size={40} />
                                                    </div>
                                                    <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed relative z-10 italic">
                                                        {fact}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}

                                {leader.journey && (
                                    <SectionContainer id="political-journey" icon={<Flag size={28} />} title="Political Journey">
                                        {leader.timeline ? (
                                            <div className="grid md:grid-cols-2 gap-10 items-start">
                                                <div>
                                                    <RichText text={leader.journey} />
                                                </div>
                                                <div className="space-y-6">
                                                    <div className="relative border-l-2 border-orange-200 dark:border-orange-800 ml-4 space-y-8 pb-4">
                                                        {leader.timeline.map((item, idx) => (
                                                            <div key={idx} className="relative pl-8">
                                                                <div className="absolute w-4 h-4 bg-orange-500 rounded-full -left-[9px] top-1 ring-4 ring-white dark:ring-slate-900"></div>
                                                                <h4 className="font-bold text-orange-600 dark:text-orange-400">{item.year}</h4>
                                                                <p className="text-slate-700 dark:text-slate-300 font-medium my-2">{item.event}</p>
                                                                {item.image && idx === 0 && (
                                                                    <img
                                                                        src={leader.speechImage}
                                                                        alt={item.event}
                                                                        className="mt-4 w-full h-auto object-contain rounded-xl shadow-sm border border-slate-200 dark:border-slate-700"
                                                                        onError={e => { e.target.style.display = 'none'; }}
                                                                    />
                                                                )}
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        ) : (
                                            <RichText text={leader.journey} />
                                        )}
                                    </SectionContainer>
                                )}

                                {/* 3. Achievements — full width text only */}
                                <SectionContainer id="achievements" icon={<Award size={28} />} title="Major Achievements & Reforms">
                                    <RichText text={leader.achievements} />
                                </SectionContainer>

                                {/* 4. Personal Life — full width text only */}
                                {leader.personalLife && (
                                    <SectionContainer id="personal-life" icon={<Heart size={28} />} title="Personal Life">
                                        <RichText text={leader.personalLife} />
                                    </SectionContainer>
                                )}

                                {/* 5. Foreign Policy — text + countries chips, no photo */}
                                {leader.foreignPolicy && (
                                    <SectionContainer id="foreign-policy" icon={<Globe size={28} />} title="Foreign Policy">
                                        <RichText text={leader.foreignPolicy} />
                                        <div className="mt-6 p-5 bg-blue-50 dark:bg-slate-800/50 rounded-2xl border border-blue-100 dark:border-slate-700">
                                            <h4 className="font-bold text-blue-800 dark:text-blue-300 mb-3 flex items-center gap-2">
                                                <MapPin size={18} /> Global Engagements
                                            </h4>
                                            <div className="flex flex-wrap gap-2">
                                                {(leader.foreignPolicyCountries || ["United States", "Soviet Union", "United Kingdom", "China", "United Nations"]).map((country, idx) => (
                                                    <span key={idx} className="bg-white dark:bg-slate-700 px-3 py-1.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 shadow-sm border border-slate-200 dark:border-slate-600">
                                                        {country}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </SectionContainer>
                                )}

                                {/* 6. Economic Policies with Graph */}
                                {leader.economicPolicies && (
                                    <SectionContainer id="economic-policy" icon={<TrendingUp size={28} />} title="Economic Policies">
                                        <div className="grid md:grid-cols-2 gap-10 items-center">
                                            <div>
                                                <RichText text={leader.economicPolicies} />
                                            </div>

                                            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-lg">
                                                <h4 className="text-center font-bold font-serif text-slate-800 dark:text-slate-200 mb-6 text-xl">
                                                    Key Economic Indicators
                                                </h4>
                                                <div className="h-[300px] w-full">
                                                    {leader.economicData ? (
                                                        <ResponsiveContainer width="100%" height="100%">
                                                            <LineChart data={leader.economicData} margin={{ top: 5, right: 20, bottom: 5, left: -20 }}>
                                                                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                                                                <XAxis dataKey="year" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                                                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `${val}%`} />
                                                                <Tooltip
                                                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                                                                    itemStyle={{ fontWeight: 600 }}
                                                                />
                                                                <Legend verticalAlign="bottom" height={36} iconType="circle" />
                                                                <Line type="monotone" dataKey="gdpGrowth" name="GDP Growth" stroke="#10b981" strokeWidth={3} dot={{ strokeWidth: 2, r: 4 }} activeDot={{ r: 6 }} />
                                                                <Line type="monotone" dataKey="inflation" name="Inflation" stroke="#f43f5e" strokeWidth={3} dot={{ strokeWidth: 2, r: 4 }} activeDot={{ r: 6 }} />
                                                                <Line type="monotone" dataKey="industry" name="Ind. Output" stroke="#3b82f6" strokeWidth={3} dot={{ strokeWidth: 2, r: 4 }} activeDot={{ r: 6 }} />
                                                            </LineChart>
                                                        </ResponsiveContainer>
                                                    ) : (
                                                        <div className="w-full h-full flex flex-col items-center justify-center text-slate-400">
                                                            <TrendingUp size={48} className="mb-2 opacity-50" />
                                                            <p>Data visualization pending</p>
                                                        </div>
                                                    )}
                                                </div>
                                                <p className="text-center text-xs text-slate-400 mt-4">* Simulated historical trajectory</p>
                                            </div>
                                        </div>
                                    </SectionContainer>
                                )}

                                {/* 7. Speeches */}
                                {leader.famousSpeeches && (
                                    <SectionContainer id="speeches" icon={<Mic size={28} />} title="Famous Speeches & Statements">
                                        <div className="grid md:grid-cols-2 gap-10 items-center">
                                            <div className="">
                                                <RichText text={leader.famousSpeeches} />
                                            </div>
                                            <div className="flex flex-col gap-6">
                                                <SectionImage
                                                    src={`/leaders speeches images/${leader.name}.png`}
                                                    caption="Addressing the Nation"
                                                />
                                                <div className="bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20 p-10 rounded-3xl border border-orange-100 dark:border-orange-800/40 shadow-xl backdrop-blur-sm relative overflow-hidden">
                                                    <Quote className="text-orange-500/30 dark:text-orange-400/30 absolute top-4 right-4" size={80} />
                                                    <p className="text-2xl font-serif italic text-slate-800 dark:text-slate-100 leading-relaxed mb-8 relative z-10">
                                                        "{leader.majorSpeechQuote || leader.quote || "Speech excerpt highlights leadership vision and rhetoric."}"
                                                    </p>
                                                    <div className="flex items-center gap-4">
                                                        <div className="h-px w-10 bg-orange-500"></div>
                                                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-orange-600 dark:text-orange-400">Historic Address</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </SectionContainer>
                                )}

                                {/* 8. Challenges */}
                                {leader.controversies && (
                                    <SectionContainer id="challenges" icon={<AlertTriangle size={28} />} title="Challenges & Criticism">
                                        <RichText text={leader.controversies} />
                                    </SectionContainer>
                                )}

                                {/* 9. Awards Grid */}
                                {(leader.awards || leader.awardsList) && (
                                    <SectionContainer id="awards" icon={<Medal size={28} />} title="Awards & Recognition">
                                        <RichText text={leader.awards} />
                                        {leader.awardsList && (
                                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                                                {leader.awardsList.map((awrd, i) => (
                                                    <div key={i} className="flex flex-col items-center p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-yellow-200 dark:border-yellow-900/50 text-center hover:bg-yellow-50 dark:hover:bg-yellow-900/20 transition-colors">
                                                        <Medal size={40} className="text-yellow-500 mb-3" />
                                                        <h5 className="font-bold text-sm text-slate-800 dark:text-slate-200">{awrd.title}</h5>
                                                        <span className="text-xs font-semibold text-yellow-600 dark:text-yellow-500 mt-1">{awrd.year}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </SectionContainer>
                                )}

                                {/* 10. Books */}
                                {(leader.books || leader.booksList) && (
                                    <SectionContainer id="books" icon={<Book size={28} />} title="Books & Writings">
                                        <RichText text={leader.books} />
                                        {leader.booksList && (
                                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-8">
                                                {leader.booksList.map((book, i) => (
                                                    <div key={i} className="flex gap-3 items-start p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-orange-300 dark:hover:border-orange-700 transition-colors">
                                                        <Book size={20} className="text-orange-500 mt-0.5 shrink-0" />
                                                        <div>
                                                            <h5 className="font-bold text-sm text-slate-800 dark:text-slate-100 leading-snug">{book.title}</h5>
                                                            {book.year && <span className="text-xs text-orange-500 font-semibold mt-1 block">{book.year}</span>}
                                                            {book.category && <span className="text-xs text-slate-500 dark:text-slate-400">{book.category}</span>}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </SectionContainer>
                                )}

                                {/* 11. Quotes */}
                                {leader.additionalQuotes && (
                                    <SectionContainer id="quotes" icon={<Quote size={28} />} title="Additional Quotes">
                                        <div className="grid md:grid-cols-2 gap-6">
                                            {leader.additionalQuotes.map((q, i) => (
                                                <div key={i} className="bg-orange-50/50 dark:bg-orange-900/10 p-6 rounded-2xl border-t-4 border-orange-400 shadow-sm relative overflow-hidden">
                                                    <Quote size={80} className="absolute -top-4 -right-4 text-orange-200/50 dark:text-orange-900/30 rotate-12" />
                                                    <p className="relative z-10 italic text-slate-700 dark:text-slate-300 font-medium text-[1.05rem]">"{q}"</p>
                                                </div>
                                            ))}
                                        </div>
                                    </SectionContainer>
                                )}

                                {/* 12. Legacy */}
                                {leader.legacy && (
                                    <SectionContainer id="legacy" icon={<User size={28} />} title="Legacy">
                                        <div className="grid lg:grid-cols-12 gap-10 items-center">
                                            <div className="lg:col-span-7 space-y-6">
                                                <RichText text={leader.legacy} />

                                                {/* Highlight Box */}
                                                <div className="bg-slate-900 dark:bg-slate-800 p-6 rounded-2xl text-white shadow-xl relative overflow-hidden">
                                                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-transparent"></div>
                                                    <h4 className="relative z-10 font-bold text-xl mb-2 flex items-center gap-2 text-purple-300">
                                                        <Star /> Impact on India
                                                    </h4>
                                                    <p className="relative z-10 text-slate-300 text-sm leading-relaxed mb-4">
                                                        {leader.legacyBox?.data || "Cemented democratic foundations, established key institutions, and shaped foreign policy trajectory."}
                                                    </p>
                                                    <div className="relative z-10 inline-block bg-white/10 px-3 py-1.5 rounded text-xs font-bold tracking-widest text-purple-200 border border-white/20">
                                                        {leader.legacyBox?.comparison || "HISTORICAL FACT"}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="lg:col-span-5 flex justify-center w-full">
                                                <div className="p-3 bg-white dark:bg-slate-800 rounded-3xl shadow-xl border border-slate-200 dark:border-slate-700 w-full max-w-sm mx-auto">
                                                    <img
                                                        src={"/images/legacy/" + leader.name + ".png" || leader.legacyImage}
                                                        className="w-full h-auto max-h-[400px] object-cover object-top rounded-2xl grayscale hover:grayscale-0 transition-all duration-700"
                                                        alt="Legacy Portrait"
                                                        referrerPolicy="no-referrer"
                                                        onError={e => { e.target.style.display = 'none'; }}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </SectionContainer>
                                )}

                        </main>
                    </div>
                </>
            )}
            </div>
        </div>
    );
};

export default LeaderPage;
