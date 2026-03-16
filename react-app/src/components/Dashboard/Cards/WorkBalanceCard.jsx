import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

export default function WorkBalanceCard() {
    return (
        <motion.div 
            whileHover={{ y: -5 }}
            className="flex flex-col relative overflow-hidden rounded-2xl glass p-6 border border-slate-700/50 hover:border-indigo-500/30 transition-all duration-500 group h-full shadow-lg"
        >
            <div className="absolute top-0 right-0 w-32 h-32 blur-[40px] rounded-full opacity-20 bg-indigo-500 pointer-events-none" />

            <h2 className="text-sm font-bold flex items-center justify-between mb-6 relative z-10 text-slate-200">
                <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-indigo-500/20 text-indigo-400">
                        <Briefcase className="w-4 h-4" />
                    </div>
                    Work Balance
                </div>
            </h2>

            <div className="flex-1 flex flex-col justify-center space-y-6 relative z-10">
                <div className="space-y-2">
                    <div className="flex justify-between text-sm items-end">
                        <span className="text-slate-400 font-semibold tracking-wide">Deep Work</span>
                        <span className="font-bold text-cyan-400">70%</span>
                    </div>
                    <div className="h-2.5 w-full bg-slate-800 rounded-full overflow-hidden border border-slate-700/50">
                        <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: "70%" }}
                            transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
                            className="h-full bg-gradient-to-r from-cyan-600 to-cyan-400 rounded-full shadow-[0_0_10px_currentColor]" 
                        />
                    </div>
                </div>
                
                <div className="space-y-2">
                    <div className="flex justify-between text-sm items-end">
                        <span className="text-slate-400 font-semibold tracking-wide">Personal Time</span>
                        <span className="font-semibold text-purple-400">30%</span>
                    </div>
                    <div className="h-2.5 w-full bg-slate-800 rounded-full overflow-hidden border border-slate-700/50">
                        <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: "30%" }}
                            transition={{ duration: 1.2, ease: "easeOut", delay: 0.4 }}
                            className="h-full bg-gradient-to-r from-purple-600 to-purple-400 rounded-full shadow-[0_0_10px_currentColor]" 
                        />
                    </div>
                </div>
            </div>
            
            {/* Interactive hover border effect */}
            <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-white/10 transition-colors pointer-events-none" />
        </motion.div>
    );
}
