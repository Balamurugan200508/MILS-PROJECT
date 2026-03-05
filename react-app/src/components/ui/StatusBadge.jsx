import React from 'react';

const colorStyles = {
    emerald: 'bg-emerald-100/80 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400 border-emerald-200/50 dark:border-emerald-500/20',
    indigo: 'bg-indigo-100/80 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400 border-indigo-200/50 dark:border-indigo-500/20',
    amber: 'bg-amber-100/80 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400 border-amber-200/50 dark:border-amber-500/20',
    rose: 'bg-rose-100/80 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400 border-rose-200/50 dark:border-rose-500/20',
    blue: 'bg-blue-100/80 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400 border-blue-200/50 dark:border-blue-500/20',
    slate: 'bg-slate-100/80 text-slate-700 dark:bg-slate-500/10 dark:text-slate-400 border-slate-200/50 dark:border-slate-500/20'
};

export default function StatusBadge({ children, color = 'emerald', animate = false }) {
    return (
        <span className={`px-4 py-1.5 flex items-center gap-2 text-xs font-bold rounded-full border shadow-sm ${colorStyles[color]}`}>
            {animate && (
                <span className="relative flex h-2.5 w-2.5">
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-${color}-400`}></span>
                    <span className={`relative inline-flex rounded-full h-2.5 w-2.5 bg-${color}-500`}></span>
                </span>
            )}
            {children}
        </span>
    );
}
