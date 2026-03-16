import React from 'react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Activity, Clock, Briefcase, Flame, BrainCircuit, AlertTriangle, TrendingUp, Heart } from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';
import TiltCard from '../components/ui/TiltCard';
import MetricCard from '../components/ui/MetricCard';
import AIRecommendation from '../components/ui/AIRecommendation';
import AnimatedGradientText from '../components/ui/AnimatedGradientText';

// Mock Data
const weeklyTrendData = [
    { name: 'Mon', score: 65 }, { name: 'Tue', score: 78 }, { name: 'Wed', score: 85 },
    { name: 'Thu', score: 92 }, { name: 'Fri', score: 80 }, { name: 'Sat', score: 45 }, { name: 'Sun', score: 55 }
];

const balanceData = [
    { name: 'Mon', work: 8, personal: 4 }, { name: 'Tue', work: 7.5, personal: 5 },
    { name: 'Wed', work: 9, personal: 3 }, { name: 'Thu', work: 8.5, personal: 4 },
    { name: 'Fri', work: 6, personal: 6 }, { name: 'Sat', work: 2, personal: 10 }, { name: 'Sun', work: 3, personal: 9 }
];

const emotionData = [
    { name: '9AM', calm: 80, stress: 20 }, { name: '11AM', calm: 65, stress: 35 },
    { name: '1PM', calm: 45, stress: 65 }, { name: '3PM', calm: 70, stress: 30 },
    { name: '5PM', calm: 50, stress: 70 }, { name: '7PM', calm: 90, stress: 10 }
];

// Custom Tooltip for charts
const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-3 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700">
                <p className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-1">{label}</p>
                {payload.map((entry, index) => (
                    <div key={index} className="flex items-center gap-2 text-xs font-semibold">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
                        <span className="text-slate-600 dark:text-slate-400 capitalize">{entry.name}:</span>
                        <span className="text-slate-800 dark:text-slate-200">{entry.value}</span>
                    </div>
                ))}
            </div>
        );
    }
    return null;
};

export default function Analytics() {
    return (
        <div className="space-y-6 lg:space-y-8">

            {/* Header */}
            <div>
                <h1 className="text-3xl font-black tracking-tight text-slate-800 dark:text-slate-100">Behavior Analytics</h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1 font-medium">Understand your productivity and life balance trends</p>
            </div>

            {/* Top Metrics Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                <MetricCard title="Avg Score" value="82" icon={Activity} trend="↑ 12%" trendUp={true} iconColorClass="text-blue-500 bg-blue-50 dark:bg-blue-500/10 border-blue-100 dark:border-blue-900/50" delay={0.1} />
                <MetricCard title="Work Hours" value="34.5h" icon={Clock} trend="↓ 2h" trendUp={false} iconColorClass="text-indigo-500 bg-indigo-50 dark:bg-indigo-500/10 border-indigo-100 dark:border-indigo-900/50" delay={0.2} />
                <MetricCard title="Personal Time" value="45%" icon={Briefcase} trend="↑ 5%" trendUp={true} iconColorClass="text-purple-500 bg-purple-50 dark:bg-purple-500/10 border-purple-100 dark:border-purple-900/50" delay={0.3} />
                <MetricCard title="Burnout Risk" value="Low" icon={Flame} trend="Stable" trendUp={true} iconColorClass="text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 border-emerald-100 dark:border-emerald-900/50" delay={0.4} />
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">

                {/* Chart 1 - Productivity Trend */}
                <TiltCard className="col-span-1 lg:col-span-2 min-h-[350px]" delay={0.5}>
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-bold flex items-center gap-2 text-slate-800 dark:text-slate-100">
                            <TrendingUp className="w-5 h-5 text-blue-500" />
                            Weekly Productivity Trend
                        </h2>
                    </div>
                    <div className="h-[250px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={weeklyTrendData} margin={{ top: 5, right: 20, bottom: 5, left: -20 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#CBD5E1" strokeOpacity={0.2} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12 }} />
                                <Tooltip content={<CustomTooltip />} />
                                <Line type="monotone" dataKey="score" stroke="#3B82F6" strokeWidth={4} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6, strokeWidth: 0 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </TiltCard>

                {/* Chart 2 - Work vs Personal */}
                <TiltCard className="min-h-[350px]" delay={0.6}>
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-bold flex items-center gap-2 text-slate-800 dark:text-slate-100">
                            <Briefcase className="w-5 h-5 text-indigo-500" />
                            Work vs Personal Time
                        </h2>
                    </div>
                    <div className="h-[250px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={balanceData} margin={{ top: 5, right: 10, bottom: 5, left: -20 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#CBD5E1" strokeOpacity={0.2} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12 }} />
                                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#e2e8f0', opacity: 0.1 }} />
                                <Bar dataKey="work" stackId="a" fill="#6366F1" radius={[0, 0, 0, 0]} />
                                <Bar dataKey="personal" stackId="a" fill="#A855F7" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </TiltCard>

                {/* Chart 3 - Emotion Trend */}
                <TiltCard className="min-h-[350px]" delay={0.7}>
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-bold flex items-center gap-2 text-slate-800 dark:text-slate-100">
                            <Heart className="w-5 h-5 text-rose-500" />
                            Daily Emotion Rhythm
                        </h2>
                    </div>
                    <div className="h-[250px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={emotionData} margin={{ top: 5, right: 10, bottom: 5, left: -20 }}>
                                <defs>
                                    <linearGradient id="colorCalm" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorStress" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#F43F5E" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#F43F5E" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#CBD5E1" strokeOpacity={0.2} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12 }} />
                                <Tooltip content={<CustomTooltip />} />
                                <Area type="monotone" dataKey="calm" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#colorCalm)" />
                                <Area type="monotone" dataKey="stress" stroke="#F43F5E" strokeWidth={3} fillOpacity={1} fill="url(#colorStress)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </TiltCard>

            </div>

            {/* Burnout Prediction Panel */}
            <TiltCard className="border-rose-200 dark:border-rose-900/50" delay={0.8}>
                <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                    <div className="w-16 h-16 rounded-xl bg-orange-100 dark:bg-orange-900/40 flex flex-shrink-0 items-center justify-center text-orange-500">
                        <AlertTriangle className="w-8 h-8" />
                    </div>

                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Burnout Probability: 68%</h2>
                            <span className="px-2 py-1 rounded bg-orange-100 dark:bg-orange-900/40 text-orange-600 dark:text-orange-400 text-xs font-bold uppercase tracking-wide">Elevated Risk</span>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                            Detected 3 consecutive late-night work sessions and high stress markers.
                        </p>
                    </div>

                    <div className="w-full md:w-auto mt-2 md:mt-0">
                        <button className="w-full md:w-auto px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold transition-colors flex items-center justify-center gap-2">
                            <BrainCircuit className="w-5 h-5" />
                            Schedule Recovery
                        </button>
                    </div>
                </div>
            </TiltCard>

        </div>
    );
}
