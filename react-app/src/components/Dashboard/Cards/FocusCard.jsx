import React from 'react';
import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';

export default function FocusCard({ motionResult }) {
    const focusScore = 100 - (motionResult?.score || 0);
    const circumference = 2 * Math.PI * 40; // r=40
    const strokeDashoffset = circumference - (focusScore / 100) * circumference;

    const isFocused = focusScore > 70;
    const colorClass = isFocused ? "text-cyan-400" : "text-amber-400";
    const bgGlow = isFocused ? "bg-cyan-500" : "bg-amber-500";

    return (
        <motion.div 
            whileHover={{ y: -5 }}
            className={`relative overflow-hidden rounded-2xl glass p-6 border border-slate-700/50 hover:border-${isFocused ? 'cyan' : 'amber'}-500/30 transition-all duration-500 group shadow-lg`}
        >
            {/* Ambient background glow */}
            <div className={`absolute -bottom-10 -left-10 w-32 h-32 blur-[40px] rounded-full opacity-20 transition-colors duration-1000 ${bgGlow} pointer-events-none`} />

            <div className="flex items-center justify-between mb-2 relative z-10">
                <h2 className="text-sm font-bold flex items-center gap-2 text-slate-200">
                    <div className="p-1.5 rounded-lg bg-slate-800 text-slate-300">
                        <Activity className="w-4 h-4" />
                    </div>
                    Focus Activity
                </h2>
            </div>

            <div className="flex flex-col items-center justify-center mt-4 relative z-10">
                <div className="relative w-32 h-32 flex items-center justify-center">
                    {/* Background Circle */}
                    <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                        <circle
                            className="text-slate-800"
                            strokeWidth="8"
                            stroke="currentColor"
                            fill="transparent"
                            r="40"
                            cx="64"
                            cy="64"
                        />
                        {/* Animated Progress Circle */}
                        <motion.circle
                            className={`${colorClass} drop-shadow-[0_0_8px_currentColor]`}
                            strokeWidth="8"
                            strokeLinecap="round"
                            strokeDasharray={circumference}
                            initial={{ strokeDashoffset: circumference }}
                            animate={{ strokeDashoffset }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                            stroke="currentColor"
                            fill="transparent"
                            r="40"
                            cx="64"
                            cy="64"
                        />
                    </svg>
                    
                    {/* Center Content */}
                    <div className="flex flex-col items-center justify-center space-y-1">
                        <span className={`text-3xl font-black ${colorClass} drop-shadow-md`}>
                            {Math.round(focusScore)}
                        </span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest hidden sm:block">Score</span>
                    </div>
                </div>

                <div className="mt-4 text-center">
                    <h3 className="text-white font-bold uppercase tracking-wide text-sm">{motionResult?.status || "Analyzing..."}</h3>
                    <p className="text-xs text-slate-500 mt-1">Based on motion tracking</p>
                </div>
            </div>
        </motion.div>
    );
}
