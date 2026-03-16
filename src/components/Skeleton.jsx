import React from 'react';

export const Shimmer = () => (
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-[shimmer_2s_infinite]"></div>
);

export const SkeletonHeader = () => (
    <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-10 md:p-14 shadow-xl mb-12 border border-slate-100 dark:border-slate-800 relative overflow-hidden animate-pulse">
        <div className="grid lg:grid-cols-12 gap-12 items-center relative z-10">
            <div className="lg:col-span-8 space-y-6">
                <div className="w-32 h-8 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
                <div className="w-full md:w-3/4 h-16 bg-slate-200 dark:bg-slate-800 rounded-2xl"></div>
                <div className="flex gap-4">
                    <div className="w-40 h-10 bg-slate-200 dark:bg-slate-800 rounded-xl"></div>
                    <div className="w-40 h-10 bg-slate-200 dark:bg-slate-800 rounded-xl"></div>
                </div>
                <div className="w-full h-24 bg-slate-200 dark:bg-slate-800 rounded-2xl"></div>
            </div>
            <div className="lg:col-span-4 flex justify-center">
                <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-slate-200 dark:bg-slate-800"></div>
            </div>
        </div>
    </div>
);

export const SkeletonCard = () => (
    <div className="bg-white dark:bg-slate-900 rounded-[2rem] overflow-hidden shadow-xl border border-slate-100 dark:border-slate-800 animate-pulse">
        <div className="h-64 bg-slate-200 dark:bg-slate-800 relative overflow-hidden">
            <Shimmer />
        </div>
        <div className="p-8 space-y-4">
            <div className="w-24 h-4 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
            <div className="w-3/4 h-8 bg-slate-200 dark:bg-slate-800 rounded-lg"></div>
            <div className="w-full h-20 bg-slate-200 dark:bg-slate-800 rounded-xl"></div>
        </div>
    </div>
);

export const SkeletonGrid = ({ count = 6 }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[...Array(count)].map((_, i) => (
            <SkeletonCard key={i} />
        ))}
    </div>
);
