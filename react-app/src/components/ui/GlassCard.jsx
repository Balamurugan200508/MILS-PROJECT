import React from 'react';

export default function GlassCard({ children, className = "" }) {
    return (
        <div className={`bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-6 ${className}`}>
            {children}
        </div>
    );
}
