import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

export default function EmotionCard({ emotionResult = {
    emoji: "😌",
    label: "Calm & Focused",
    stress: "12%",
    raw: "neutral"
} }) {
    // Dynamic styles based on emotion raw value
    const getColors = (raw) => {
        switch(raw) {
            case "angry":
            case "fear":
                return { bg: "bg-rose-500/10", border: "border-rose-500/30", text: "text-rose-400", glow: "shadow-[0_0_20px_rgba(244,63,94,0.15)]", pulse: "bg-rose-500" };
            case "happy":
                return { bg: "bg-emerald-500/10", border: "border-emerald-500/30", text: "text-emerald-400", glow: "shadow-[0_0_20px_rgba(16,185,129,0.15)]", pulse: "bg-emerald-500" };
            case "sad":
                return { bg: "bg-indigo-500/10", border: "border-indigo-500/30", text: "text-indigo-400", glow: "shadow-[0_0_20px_rgba(99,102,241,0.15)]", pulse: "bg-indigo-500" };
            default:
                return { bg: "bg-blue-500/10", border: "border-blue-500/30", text: "text-blue-400", glow: "shadow-[0_0_20px_rgba(59,130,246,0.15)]", pulse: "bg-blue-500" };
        }
    };

    const colors = getColors(emotionResult.raw);

    return (
        <motion.div 
            whileHover={{ y: -5 }}
            className={`relative overflow-hidden rounded-2xl glass p-6 border ${colors.border} ${colors.glow} transition-all duration-500 group`}
        >
            {/* Ambient background glow */}
            <div className={`absolute top-0 right-0 w-32 h-32 blur-3xl rounded-full opacity-30 mix-blend-screen transition-colors duration-1000 ${colors.pulse} -translate-y-1/2 translate-x-1/2 pointer-events-none`} />

            <div className="flex items-center justify-between mb-6 relative z-10">
                <h2 className="text-sm font-bold flex items-center gap-2 text-slate-200">
                    <div className={`p-1.5 rounded-lg ${colors.bg} ${colors.text}`}>
                        <Heart className="w-4 h-4" />
                    </div>
                    Emotion Monitor
                </h2>
                <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${colors.pulse}`}></span>
                        <span className={`relative inline-flex rounded-full h-2 w-2 ${colors.pulse}`}></span>
                    </span>
                    <span className="text-xs text-slate-400 uppercase tracking-widest font-bold font-mono">Live</span>
                </div>
            </div>

            <div className="flex flex-col items-center justify-center mt-2 relative z-10">
                <motion.div 
                    animate={{ 
                        scale: [1, 1.05, 1],
                    }}
                    transition={{ 
                        duration: parseInt(emotionResult.stress) > 50 ? 2 : 4, 
                        repeat: Infinity, 
                        ease: "easeInOut" 
                    }}
                    className="text-6xl mb-4 drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]"
                >
                    {emotionResult.emoji}
                </motion.div>
                
                <h3 className={`text-lg font-black uppercase tracking-wider ${colors.text} text-center`}>
                    {emotionResult.label}
                </h3>
                
                <div className="w-full mt-6 bg-slate-900/50 rounded-xl p-4 border border-slate-800/50 relative overflow-hidden">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Stress Level</span>
                        <span className={`text-sm font-black ${colors.text}`}>{emotionResult.stress}</span>
                    </div>
                    
                    {/* Progress Bar Container */}
                    <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                        <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: emotionResult.stress }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className={`h-full rounded-full ${colors.pulse} shadow-[0_0_10px_currentColor]`}
                        />
                    </div>
                </div>
            </div>
            
            {/* Interactive hover border effect */}
            <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-white/10 transition-colors pointer-events-none" />
        </motion.div>
    );
}
