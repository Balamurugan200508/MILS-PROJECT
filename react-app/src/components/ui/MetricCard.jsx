import React from 'react';
import GlassCard from './GlassCard';
import { ArrowUp, ArrowDown } from 'lucide-react';
import { motion } from 'framer-motion';

export default function MetricCard({ title, value, icon, trend, trendUp, iconColorClass = "text-blue-500 bg-blue-50 dark:bg-blue-500/10 border-blue-100 dark:border-blue-900/50", delay = 0 }) {
    const Icon = icon;
    return (
        <GlassCard className="p-5" delay={delay}>
            <div className="flex justify-between items-start mb-4">
                <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className={`p-3 rounded-2xl border ${iconColorClass}`}
                >
                    <Icon className="w-5 h-5" />
                </motion.div>
                {trend && (
                    <div className={`flex items-center gap-1 text-xs font-bold px-2.5 py-1.5 rounded-full ${trendUp ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-rose-500/10 text-rose-600 dark:text-rose-400'}`}>
                        {trendUp ? <ArrowUp className="w-3.5 h-3.5" /> : <ArrowDown className="w-3.5 h-3.5" />}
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
