import React from 'react';
import GlassCard from './GlassCard';
import { ArrowUp, ArrowDown } from 'lucide-react';

export default function MetricCard({ title, value, icon: Icon, trend, trendUp, iconColorClass = "text-blue-500" }) {
    return (
        <GlassCard className="p-5">
            <div className="flex justify-between items-start mb-4">
                <div className={`p-2.5 rounded-xl bg-slate-50 dark:bg-slate-700 border border-slate-100 dark:border-slate-600 ${iconColorClass}`}>
                    <Icon className="w-5 h-5" />
                </div>
                {trend && (
                    <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-lg ${trendUp ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400'}`}>
                        {trendUp ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                        {trend}
                    </div>
                )}
            </div>
            <div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
                <p className="text-2xl font-bold text-slate-800 dark:text-white mt-1">{value}</p>
            </div>
        </GlassCard>
    );
}
