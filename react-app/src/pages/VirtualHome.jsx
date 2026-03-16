import React, { useState } from 'react';
import RoomCanvas from '../components/VirtualSpace/RoomCanvas';
import FocusCard from '../components/Dashboard/Cards/FocusCard';
import EmotionCard from '../components/Dashboard/Cards/EmotionCard';
import MetricCard from '../components/ui/MetricCard';
import { Activity, Zap, Mic, MicOff, Volume2, VolumeX, Send } from 'lucide-react';
import { useAI } from '../contexts/AIContext';

export default function VirtualHome() {
    const { speechResult, avatarMessage, setAvatarMessage, isVoiceEnabled, setIsVoiceEnabled } = useAI();
    
    // AI Chat State
    const [chatInput, setChatInput] = useState('');
    const [isSending, setIsSending] = useState(false);

    // Send text message directly to AI
    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!chatInput.trim()) return;

        setIsSending(true);
        const userMsg = chatInput;
        setChatInput('');

        try {
            // Re-using the same backend /chat endpoint from AIContext
            const response = await fetch("http://127.0.0.1:5000/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: userMsg })
            });
            const data = await response.json();
            
            if (data && data.reply) {
                // Directly trigger the global Avatar speech and display
                setAvatarMessage(data.reply);
            }
        } catch (error) {
            console.error("Chat error:", error);
        } finally {
            setIsSending(false);
        }
    };

    return (
        <div className="h-full w-full flex flex-col gap-6">
            <div className="flex justify-between items-center mb-0">
                <div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-indigo-400">
                        Virtual Home
                    </h1>
                </div>
            </div>

            <div className="flex flex-col xl:flex-row gap-6 w-full h-[calc(100vh-160px)] min-h-[600px] -mx-4 lg:-mx-8 lg:px-8">
                {/* 3D Room Container (Takes up main area) */}
                <div className="flex-1 h-full min-h-[600px] relative z-10 mt-4 xl:mt-0">
                    <RoomCanvas message={avatarMessage} />
                    
                    {/* Floating Overlay Stats over the 3D room */}
                    <div className="absolute top-6 left-6 flex gap-5 pointer-events-none z-20">
                        <div className="bg-slate-900/80 backdrop-blur-md px-5 py-3 rounded-xl border border-slate-700/50 flex flex-col min-w-[120px]">
                            <span className="text-xs text-slate-400 uppercase tracking-widest font-bold mb-0.5">Zone</span>
                            <span className="text-cyan-400 font-bold text-base">Work Area</span>
                        </div>
                        <div className="bg-slate-900/80 backdrop-blur-md px-5 py-3 rounded-xl border border-slate-700/50 flex flex-col min-w-[120px]">
                            <span className="text-xs text-slate-400 uppercase tracking-widest font-bold mb-0.5">Avatar</span>
                            <span className="text-emerald-400 font-bold text-base flex items-center gap-2">
                                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                                Active
                            </span>
                        </div>
                    </div>
                </div>

                {/* Side Panel */}
                <div className="w-full xl:w-96 flex flex-col gap-6 shrink-0 xl:overflow-y-auto pr-2 custom-scrollbar">
                    
                    {/* Voice Assistant Controls */}
                    <div className="bg-slate-900/40 border border-slate-800/60 rounded-2xl p-5 flex items-center justify-between shadow-[0_4px_20px_rgba(0,0,0,0.2)]">
                        <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isVoiceEnabled ? 'bg-indigo-500/20 text-indigo-400' : 'bg-slate-800 text-slate-500'}`}>
                                {isVoiceEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
                            </div>
                            <div>
                                <h3 className="font-semibold text-slate-200">Voice Assistant</h3>
                                <p className="text-xs text-slate-400">{isVoiceEnabled ? 'Reading incoming messages' : 'Muted'}</p>
                            </div>
                        </div>
                        <button 
                            onClick={() => setIsVoiceEnabled(!isVoiceEnabled)}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${isVoiceEnabled ? 'bg-indigo-500' : 'bg-slate-700'}`}
                        >
                            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isVoiceEnabled ? 'translate-x-6' : 'translate-x-1'}`} />
                        </button>
                    </div>

                    {/* Direct Chat to Avatar Interface */}
                    <div className="bg-slate-900/40 border border-slate-800/60 rounded-2xl flex flex-col flex-1 shadow-[0_4px_20px_rgba(0,0,0,0.2)] overflow-hidden">
                        
                        <div className="p-4 border-b border-slate-800/60 bg-slate-800/20 flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                                <Send size={16} />
                            </div>
                            <h3 className="font-semibold text-slate-200">Direct Comms</h3>
                        </div>
                        
                        {/* Chat History / AI Log Area */}
                        <div className="flex-1 p-4 overflow-y-auto min-h-[200px] flex flex-col justify-end">
                            {avatarMessage && avatarMessage !== "Systems Online. Hello Bala." ? (
                                <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-3 mb-2 max-w-[90%] self-end">
                                    <p className="text-sm text-indigo-200">{avatarMessage}</p>
                                    <span className="text-[10px] text-indigo-400/60 mt-1 block">AI Response</span>
                                </div>
                            ) : (
                                <div className="text-center text-slate-500 text-sm py-8 opacity-60">
                                    Send a message to speak to your Avatar
                                </div>
                            )}
                        </div>

                        {/* Input Box */}
                        <form onSubmit={handleSendMessage} className="p-3 border-t border-slate-800/60 bg-slate-950/50">
                            <div className="relative flex items-center">
                                <input
                                    type="text"
                                    value={chatInput}
                                    onChange={(e) => setChatInput(e.target.value)}
                                    placeholder="Type a message to the Avatar..."
                                    className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 pl-4 pr-12 text-sm text-slate-200 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 transition-all placeholder:text-slate-600"
                                    disabled={isSending}
                                />
                                <button
                                    type="submit"
                                    disabled={!chatInput.trim() || isSending}
                                    className="absolute right-2 p-2 rounded-lg bg-cyan-500 text-slate-900 hover:bg-cyan-400 disabled:opacity-50 disabled:bg-slate-800 disabled:text-slate-500 transition-colors"
                                >
                                    <Send size={16} />
                                </button>
                            </div>
                        </form>
                    </div>

                </div>
            </div>
        </div>
    );
}
