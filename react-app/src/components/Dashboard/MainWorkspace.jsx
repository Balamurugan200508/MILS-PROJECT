import React from 'react';
import { motion } from 'framer-motion';
import { Maximize2, Activity, ScanFace } from 'lucide-react';

export default function MainWorkspace({ zone, emotionResult, latestMessage, motionResult }) {
    return (
        <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 h-full relative overflow-hidden rounded-3xl border border-slate-700/50 bg-slate-900 shadow-[0_0_40px_rgba(0,0,0,0.5)] group group-hover:border-cyan-500/30 transition-colors duration-700 z-10"
        >
            {/* The Live Video Feed or Placeholder for 2D Dashboard */}
            <div className="absolute inset-0 z-0 flex flex-col items-center justify-center pt-16">
                <div className="w-[85%] h-[75%] rounded-3xl border border-slate-700/50 bg-slate-950/80 shadow-2xl overflow-hidden relative group">
                    {/* Placeholder status when camera might be denied (simulated here) */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-rose-500">
                        <ScanFace className="w-10 h-10 mb-3" />
                        <span className="text-sm font-bold uppercase tracking-widest">Camera access denied</span>
                    </div>
                </div>
            </div>

            {/* Futuristic Grid Overlay on top of 3D Canvas (Soft) */}
            <div className="absolute inset-0 pointer-events-none z-10" style={{
                backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)`,
                backgroundSize: '40px 40px',
                backgroundPosition: 'center center'
            }} />

            {/* Top Toolbar overlay */}
            <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-start z-20 pointer-events-none">
                <div className="flex items-center gap-4 pointer-events-auto">
                    <div className="p-2 bg-slate-900/80 backdrop-blur-md rounded-xl border border-slate-700/50 shadow-lg">
                        <Activity className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div className="bg-slate-900/40 backdrop-blur-md px-4 py-1.5 rounded-lg border border-slate-700/30 text-shadow-sm">
                        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-200 to-slate-400">
                            Live Activity
                        </h1>
                        <p className="text-xs text-slate-300 uppercase tracking-widest font-mono font-bold">Zone: {zone.toUpperCase()}</p>
                    </div>
                </div>
                
                <div className="pointer-events-auto px-4 py-1.5 bg-rose-500/10 border border-rose-500/20 rounded-full flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                    <span className="text-xs font-bold text-rose-500 uppercase tracking-widest">Recording</span>
                </div>
            </div>

            {/* Bottom Status Overlay */}
            <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end z-20 pointer-events-none">
                <div>
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">Activity Level</h3>
                    <p className="text-xl font-bold text-slate-200">{motionResult?.status || 'Focused & Still'}</p>
                </div>
                <div className="text-right">
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">Motion Score</h3>
                    <p className="text-xl font-black text-indigo-400">{motionResult?.score?.toFixed(1) || '0.0'}%</p>
                </div>
            </div>

            {/* Internal HUD corners */}
            <div className="absolute top-6 left-6 w-16 h-16 border-t-2 border-l-2 border-cyan-400/30 rounded-tl-3xl z-10 pointer-events-none" />
            <div className="absolute top-6 right-6 w-16 h-16 border-t-2 border-r-2 border-cyan-400/30 rounded-tr-3xl z-10 pointer-events-none" />
            <div className="absolute bottom-6 left-6 w-16 h-16 border-b-2 border-l-2 border-cyan-400/30 rounded-bl-3xl z-10 pointer-events-none" />
            <div className="absolute bottom-6 right-6 w-16 h-16 border-b-2 border-r-2 border-cyan-400/30 rounded-br-3xl z-10 pointer-events-none" />
        </motion.div>
    );
}
