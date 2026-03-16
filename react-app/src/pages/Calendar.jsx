import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, RefreshCcw, CheckCircle2, AlertTriangle, Sparkles, BrainCircuit, TrendingUp } from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';
import TiltCard from '../components/ui/TiltCard';
import AIRecommendation from '../components/ui/AIRecommendation';

// Mock current month days
const daysInMonth = Array.from({ length: 31 }, (_, i) => i + 1);
const emptyStartDays = Array.from({ length: 3 }, (_, i) => i); // Starts on Thursday

// Initial sample events
const initialEvents = {
    8: [{ type: 'work', title: 'Sprint Planning' }, { type: 'ai', title: 'Deep Work Block' }],
    12: [{ type: 'personal', title: 'Gym Session' }],
    14: [{ type: 'work', title: 'Client Meeting' }, { type: 'alert', title: 'Conflict' }],
    18: [{ type: 'ai', title: 'Recovery Day' }],
    22: [{ type: 'personal', title: 'Dinner with friends' }],
    25: [{ type: 'work', title: 'Project Deadline' }]
};

export default function Calendar() {
    const [syncEnabled, setSyncEnabled] = useState(true);
    const [calendarEvents, setCalendarEvents] = useState(initialEvents);

    // Make events available to the AI chat bot
    React.useEffect(() => {
        window.calendarEvents = calendarEvents;
    }, [calendarEvents]);

    // Modal state
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedDay, setSelectedDay] = useState(null);
    const [newEventTitle, setNewEventTitle] = useState('');
    const [newEventType, setNewEventType] = useState('work');

    const openModal = (day) => {
        setSelectedDay(day);
        setNewEventTitle('');
        setNewEventType('work');
        setIsModalOpen(true);
    };

    const handleAddEvent = (e) => {
        e.preventDefault();
        if (!newEventTitle.trim() || !selectedDay) return;

        setCalendarEvents(prev => {
            const currentEvents = prev[selectedDay] || [];
            return {
                ...prev,
                [selectedDay]: [...currentEvents, { type: newEventType, title: newEventTitle }]
            };
        });
        setIsModalOpen(false);
    };

    return (
        <div className="space-y-6 lg:space-y-8">

            {/* Header & Sync Status */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-slate-800 dark:text-slate-100">Intelligent Calendar</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1 font-medium">AI-optimized schedule balancing work and personal life</p>
                </div>

                {/* Sync Status Bar */}
                <div className="flex items-center gap-4 bg-white/60 dark:bg-slate-800/60 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/60 dark:border-white/5 shadow-sm">
                    <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                        <div className="flex flex-col">
                            <span className="text-sm font-bold text-slate-800 dark:text-slate-200">Google Calendar</span>
                            <span className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider">Synced 2m ago</span>
                        </div>
                    </div>
                    <div className="w-px h-8 bg-slate-200 dark:bg-slate-700 mx-2"></div>
                    <button
                        onClick={() => setSyncEnabled(!syncEnabled)}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${syncEnabled ? 'bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-400' : 'bg-slate-100 dark:bg-slate-700/50 text-slate-500 dark:text-slate-400'}`}
                    >
                        <RefreshCcw className={`w-3.5 h-3.5 ${syncEnabled ? 'animate-[spin_4s_linear_infinite]' : ''}`} />
                        {syncEnabled ? 'Auto-Sync ON' : 'Sync OFF'}
                    </button>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">

                {/* Left Side - Calendar View */}
                <TiltCard className="flex-1 min-h-[500px]" delay={0.1}>
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-xl font-bold flex items-center gap-3 text-slate-800 dark:text-slate-100">
                            <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400">
                                <CalendarIcon className="w-5 h-5" />
                            </div>
                            March 2026
                        </h2>
                        <div className="flex gap-2">
                            <button className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                                <ChevronLeft className="w-5 h-5" />
                            </button>
                            <button className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-7 gap-2 sm:gap-4 mb-4 text-center">
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                            <div key={day} className="text-xs font-bold text-slate-400 uppercase tracking-widest">{day}</div>
                        ))}
                    </div>

                    <div className="grid grid-cols-7 gap-2 sm:gap-2 lg:gap-4 auto-rows-fr">
                        {emptyStartDays.map(i => (
                            <div key={`empty-${i}`} className="min-h-[80px] rounded-xl border border-dashed border-slate-200/50 dark:border-slate-800/50 p-1 sm:p-2 opacity-30"></div>
                        ))}

                        {daysInMonth.map(day => (
                            <div
                                key={day}
                                onClick={() => openModal(day)}
                                className={`group cursor-pointer min-h-[80px] rounded-xl border p-1 sm:p-2 flex flex-col gap-1 transition-all ${day === 12 ? 'bg-indigo-50/50 dark:bg-indigo-900/10 border-indigo-200 dark:border-indigo-500/30 ring-2 ring-indigo-500/20' : 'bg-slate-50/50 dark:bg-slate-800/30 border-slate-200 dark:border-slate-700/50 hover:border-slate-300 dark:hover:border-slate-600 hover:shadow-sm'}`}
                            >
                                <div className="flex justify-between items-start">
                                    <span className={`text-sm font-bold ${day === 12 ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-500 dark:text-slate-400'}`}>{day}</span>
                                    <span className="opacity-0 group-hover:opacity-100 text-[10px] text-indigo-500 dark:text-indigo-400 font-bold transition-opacity">+ Add</span>
                                </div>

                                {calendarEvents[day]?.map((event, idx) => (
                                    <div key={idx} className={`text-[10px] xl:text-xs font-semibold px-1 sm:px-1.5 py-0.5 rounded truncate flex items-center gap-1
                    ${event.type === 'work' ? 'bg-blue-100/80 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400' : ''}
                    ${event.type === 'personal' ? 'bg-emerald-100/80 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400' : ''}
                    ${event.type === 'ai' ? 'bg-purple-100/80 text-purple-700 dark:bg-purple-500/20 dark:text-purple-400 ring-1 ring-purple-400/30' : ''}
                    ${event.type === 'alert' ? 'bg-rose-100/80 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400 animate-pulse' : ''}
                  `}>
                                        <div className="w-1.5 h-1.5 rounded-full bg-current shrink-0"></div>
                                        <span className="truncate hidden sm:inline-block md:hidden xl:inline-block">{event.title}</span>
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 flex flex-wrap gap-4 items-center text-xs font-semibold text-slate-500 dark:text-slate-400 bg-white/40 dark:bg-slate-900/40 p-3 rounded-xl border border-white/60 dark:border-white/5">
                        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-md bg-blue-500/20 border border-blue-500/50"></div> Work Events</div>
                        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-md bg-emerald-500/20 border border-emerald-500/50"></div> Personal Time</div>
                        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-md bg-purple-500/20 border border-purple-500/50"></div> AI Optimal Blocks</div>
                    </div>
                </TiltCard>

                {/* Right Side - Smart Suggestions */}
                <div className="w-full lg:w-[400px] xl:w-[450px] relative h-fit">
                    <TiltCard className="h-full" delay={0.2}>
                        <h2 className="text-xl font-bold flex items-center gap-2 mb-6 text-slate-800 dark:text-white">
                            <Sparkles className="w-5 h-5" />
                            Smart Suggestions
                        </h2>

                        <div className="space-y-6">

                            <div className="space-y-3">
                                <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-500 flex items-center gap-2">
                                    <BrainCircuit className="w-4 h-4" />
                                    Next Recommended Action
                                </h3>
                                <AIRecommendation
                                    text="Add 30-min break at 4:00 PM based on past energy dips."
                                    highlight="30-min break"
                                    icon={BrainCircuit}
                                    actionText="Add to Calendar"
                                />
                            </div>

                            <div className="w-full h-px bg-slate-200 dark:bg-slate-700"></div>

                            <div className="space-y-3">
                                <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-500 flex items-center gap-2">
                                    <AlertTriangle className="w-4 h-4" />
                                    Conflict Alert
                                </h3>
                                <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 flex flex-col xl:flex-row items-start gap-4">
                                    <div className="flex flex-shrink-0 items-center justify-center text-slate-500">
                                        <AlertTriangle className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-1">High Fatigue Risk</p>
                                        <p className="text-xs font-medium text-slate-600 dark:text-slate-400 mb-3">Client Meeting on the 14th overlaps with a high fatigue prediction window.</p>
                                        <button className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors w-full sm:w-auto">
                                            Find Alternatives
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="w-full h-px bg-slate-200 dark:bg-slate-700"></div>

                            <div className="space-y-3">
                                <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-500 flex items-center gap-2">
                                    <TrendingUp className="w-4 h-4" />
                                    Optimization
                                </h3>
                                <AIRecommendation
                                    text="Reschedule gym to morning for a 15% better overall energy score today."
                                    highlight="gym to morning"
                                    icon={TrendingUp}
                                    actionText="Optimize"
                                />
                            </div>

                        </div>
                    </TiltCard>
                </div>

            </div>

            {/* Add Event Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200" onClick={e => e.stopPropagation()}>
                        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-900/50">
                            <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
                                <CalendarIcon className="w-5 h-5 text-indigo-500" />
                                Add Event for March {selectedDay}
                            </h3>
                            <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
                                <span className="sr-only">Close</span>
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <form onSubmit={handleAddEvent} className="p-6 space-y-5">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Event Title</label>
                                <input
                                    type="text"
                                    required
                                    value={newEventTitle}
                                    onChange={(e) => setNewEventTitle(e.target.value)}
                                    placeholder="e.g. Design Sync"
                                    className="w-full px-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 text-slate-800 dark:text-slate-200 font-medium placeholder:text-slate-400 transition-all"
                                    autoFocus
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Event Type</label>
                                <div className="grid grid-cols-2 gap-3">
                                    {[
                                        { value: 'work', label: 'Work', bg: 'bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-500/30' },
                                        { value: 'personal', label: 'Personal', bg: 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/30' },
                                        { value: 'ai', label: 'AI Optimal', bg: 'bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-400 border-purple-200 dark:border-purple-500/30' },
                                        { value: 'alert', label: 'Important', bg: 'bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-500/30' }
                                    ].map(type => (
                                        <button
                                            key={type.value}
                                            type="button"
                                            onClick={() => setNewEventType(type.value)}
                                            className={`py-2 px-3 rounded-xl border text-sm font-bold transition-all flex items-center justify-center gap-2
                                                ${newEventType === type.value
                                                    ? `${type.bg} shadow-sm ring-2 ring-current/20`
                                                    : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-600'
                                                }`}
                                        >
                                            <div className={`w-2 h-2 rounded-full ${newEventType === type.value ? 'bg-current' : 'bg-slate-400'}`}></div>
                                            {type.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="pt-4 flex justify-end gap-3 border-t border-slate-100 dark:border-slate-800 mt-2">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-4 py-2 rounded-xl text-sm font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-5 py-2 rounded-xl text-sm font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-500/20 transition-all active:scale-95"
                                >
                                    Add Event
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
