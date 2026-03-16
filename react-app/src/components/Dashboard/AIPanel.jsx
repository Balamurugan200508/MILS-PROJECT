import React from 'react';
import { motion } from 'framer-motion';
import { Mic, Radio, VideoOff } from 'lucide-react';
import EmotionCard from './Cards/EmotionCard';
import InsightCard from './Cards/InsightCard';
import WorkBalanceCard from './Cards/WorkBalanceCard';
import FocusCard from './Cards/FocusCard';

export default function AIPanel({ 
    videoRef, 
    streamError, 
    isStreamReady, 
    speechResult, 
    emotionResult, 
    motionResult 
}) {
    return (
        <motion.div 
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ type: 'spring', damping: 20, stiffness: 100 }}
            className="h-full w-full lg:w-[400px] flex-shrink-0 flex flex-col gap-6 overflow-y-auto scrollbar-none pr-2 pb-6 z-20 relative"
        >
            {/* Live Assistant Header */}
            <div className="flex items-center justify-between px-2 pt-2">
                <div className="flex items-center gap-3">
                    <div className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-indigo-400"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
                    </div>
                    <h2 className="text-lg font-bold text-slate-100 tracking-wide">AI Assistant</h2>
                </div>
                <div className="text-xs font-mono text-slate-400 bg-slate-800/50 px-3 py-1 rounded-full border border-slate-700 shadow-inner">
                    V 3.0.0 Gamified
                </div>
            </div>

            {/* PiP Camera Feed for Analysis */}
            <div className="flex-shrink-0 rounded-2xl overflow-hidden glass border border-slate-700/50 shadow-lg relative h-[140px] bg-slate-900 group">
                <div className="absolute top-2 left-2 px-2 py-1 rounded bg-black/50 backdrop-blur-sm border border-white/10 text-[10px] font-mono text-cyan-400 font-bold uppercase z-10 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" /> Sensor Feed
                </div>

                {streamError ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-rose-500">
                        <VideoOff className="w-8 h-8 mb-2" />
                        <span className="text-xs font-bold uppercase tracking-widest">Offline</span>
                    </div>
                ) : (
                    <>
                        <video 
                            ref={videoRef} 
                            autoPlay 
                            playsInline 
                            muted 
                            className={`w-full h-full object-cover transform -scale-x-100 transition-opacity duration-1000 ${isStreamReady ? 'opacity-50 group-hover:opacity-100' : 'opacity-0'}`} 
                        />
                        <div className="absolute inset-0 bg-blue-500/10 mix-blend-overlay pointer-events-none" />
                    </>
                )}
            </div>

            {/* Speech Transcription Panel */}
            <div className="relative overflow-hidden rounded-2xl glass p-6 border border-slate-700/50 group flex-shrink-0 shadow-lg">
                <div className="absolute top-0 right-0 w-32 h-32 blur-[40px] rounded-full opacity-10 bg-violet-500 pointer-events-none" />
                
                <h3 className="text-sm font-bold flex items-center justify-between mb-4 text-slate-200">
                    <div className="flex items-center gap-2">
                        <div className="p-1.5 rounded-lg bg-violet-500/20 text-violet-400">
                            <Mic className="w-4 h-4" />
                        </div>
                        Live Transcription
                    </div>
                    <Radio className="w-4 h-4 text-violet-400 animate-pulse" />
                </h3>
                
                <div className="bg-slate-900/40 rounded-xl p-4 min-h-[100px] border border-slate-800/50 relative shadow-inner">
                    <p className="text-sm font-medium text-slate-300 leading-relaxed italic">
                        "{speechResult.transcript || "Awaiting voice input..."}"
                    </p>
                    
                    {/* Animated height indicator */}
                    <div className="absolute left-0 bottom-4 w-1 flex gap-0.5 flex-col items-center justify-center translate-y-1/2">
                        {[...Array(5)].map((_, i) => (
                            <motion.div 
                                key={i}
                                animate={{ height: [2, Math.random() * 8 + 4, 2] }}
                                transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                                className="w-[3px] bg-violet-500 rounded-full"
                            />
                        ))}
                    </div>
                </div>

                {/* Extracted Actions */}
                {speechResult.actionItems && speechResult.actionItems.length > 0 && (
                    <div className="mt-4 space-y-2">
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Detected Intents</p>
                        {speechResult.actionItems.map((item, i) => (
                            <div key={i} className="flex items-center gap-2 text-xs text-slate-300 bg-slate-800/50 p-2 rounded-lg border border-slate-700/50 shadow-sm">
                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                                {item}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Emotion Card */}
            <div className="flex-shrink-0">
                <EmotionCard emotionResult={emotionResult} />
            </div>

            {/* Insight Card */}
            <div className="flex-shrink-0">
                <InsightCard emotionResult={emotionResult} />
            </div>

            {/* 2-Column Grid for Metrics */}
            <div className="grid grid-cols-2 gap-4 flex-shrink-0 pb-4">
                <FocusCard motionResult={motionResult} />
                <WorkBalanceCard />
            </div>
            
        </motion.div>
    );
}
