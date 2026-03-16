import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, BrainCircuit, Coffee } from 'lucide-react';

export default function InsightCard({ emotionResult }) {
    const defaultInsights = [
        { text: "Take a 10-minute break, you've been focusing well.", icon: Coffee, highlight: "10-minute break" },
        { text: "Schedule a study session for API Setup based on your recent intent.", icon: BrainCircuit, highlight: "API Setup" },
        { text: "Your deep work metric is high. Maintain this environment.", icon: Sparkles, highlight: "Maintain this" }
    ];

    const [insights, setInsights] = useState(defaultInsights);
    const [currentIndex, setCurrentIndex] = useState(0);

    // Dynamic insights based on emotion
    useEffect(() => {
        if (!emotionResult) return;
        const raw = emotionResult.raw;
        let newInsights = [...defaultInsights];

        if (raw === "angry" || raw === "fear") {
            newInsights[0] = { text: "High stress detected. Consider taking a 5-minute breathing exercise.", icon: Coffee, highlight: "5-minute breathing exercise" };
        } else if (raw === "sad") {
            newInsights[0] = { text: "You seem tired. Consider taking a short walk or a break.", icon: Coffee, highlight: "short walk or a break" };
        } else if (raw === "happy") {
            newInsights[0] = { text: "You're in a great mood! This is a perfect time for creative tasks.", icon: BrainCircuit, highlight: "creative tasks" };
        }

        setInsights(newInsights);
    }, [emotionResult]);

    // Rotate insights
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % insights.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [insights.length]);

    const currentInsight = insights[currentIndex];
    const Icon = currentInsight.icon;
    const parts = currentInsight.text.split(currentInsight.highlight);

    return (
        <motion.div 
            whileHover={{ y: -5 }}
            className="relative overflow-hidden rounded-2xl glass p-6 border border-slate-700/50 hover:border-purple-500/30 transition-all duration-500 group shadow-lg flex flex-col justify-between"
        >
            <div className="absolute top-0 left-0 w-32 h-32 blur-[40px] rounded-full opacity-20 bg-purple-500 pointer-events-none" />

            <div className="flex items-center justify-between mb-4 relative z-10">
                <h2 className="text-sm font-bold flex items-center gap-2 text-slate-200">
                    <div className="text-purple-400 animate-pulse">
                        <Sparkles className="w-5 h-5 drop-shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
                    </div>
                    MILS AI Insights
                </h2>
                <div className="flex space-x-1">
                    {insights.map((_, idx) => (
                        <div key={idx} className={`w-1.5 h-1.5 rounded-full ${idx === currentIndex ? 'bg-purple-400 shadow-[0_0_5px_currentColor]' : 'bg-slate-700'}`} />
                    ))}
                </div>
            </div>

            <div className="relative z-10 min-h-[80px] flex items-center bg-slate-900/40 rounded-xl p-4 border border-slate-800/50 hover:border-purple-500/20 transition-all">
                <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-1 h-8 bg-purple-500 rounded-r-full shadow-[0_0_10px_rgba(168,85,247,0.6)]" />
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.5 }}
                        className="flex items-start gap-4"
                    >
                        <div className="mt-1 flex-shrink-0 text-slate-400">
                            <Icon className="w-5 h-5" />
                        </div>
                        <p className="text-sm text-slate-300 leading-relaxed font-medium">
                            {parts[0]}
                            {currentInsight.highlight && <span className="font-bold text-purple-400 drop-shadow-sm">{currentInsight.highlight}</span>}
                            {parts[1]}
                        </p>
                    </motion.div>
                </AnimatePresence>
            </div>
            
            {/* Interactive hover border effect */}
            <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-white/10 transition-colors pointer-events-none" />
        </motion.div>
    );
}
