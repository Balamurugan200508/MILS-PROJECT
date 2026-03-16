import React, { useState, useEffect, useRef } from 'react';
import { Settings, Coins, Mail, User, Shield, Menu, ShoppingBag, Palette, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import PhaserGame from '../game/PhaserGame';
import gameEvents from '../game/GameEvents';

export default function GameView() {
    const [activeTool, setActiveTool] = useState('pointer');

    // --- AI Polling Logic (Copied logic from Dashboard for demo purposes, normally should be a shared context/hook) ---
    const videoRef = useRef(null);
    const [isStreamReady, setIsStreamReady] = useState(false);
    const lastEmotionRef = useRef('none');

    // Start Webcam
    useEffect(() => {
        let currentStream = null;
        navigator.mediaDevices.getUserMedia({ video: true }).then(stream => {
            currentStream = stream;
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
                videoRef.current.play();
                setIsStreamReady(true);
            }
        }).catch(err => console.error("Camera error in Game", err));

        return () => {
            if (currentStream) currentStream.getTracks().forEach(track => track.stop());
        };
    }, []);

    // Poll Backend
    useEffect(() => {
        if (!isStreamReady) return;

        const captureEmotion = async () => {
            if (!videoRef.current) return;
            const canvas = document.createElement("canvas");
            canvas.width = videoRef.current.videoWidth;
            canvas.height = videoRef.current.videoHeight;
            const ctx = canvas.getContext("2d");
            ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);

            canvas.toBlob(async (blob) => {
                const formData = new FormData();
                formData.append("image", blob, "webcam.jpg");
                try {
                    const res = await fetch("http://127.0.0.1:5000/detect-emotion", { method: "POST", body: formData });
                    const data = await res.json();

                    if (data && data.length > 0 && data[0].emotion) {
                        const rawEmotion = data[0].emotion;
                        // Map to Emoji for Phaser
                        let emoji = "😌";
                        if (rawEmotion === "happy") emoji = "😃";
                        if (rawEmotion === "angry" || rawEmotion === "fear") emoji = "😠";
                        if (rawEmotion === "sad") emoji = "😔";
                        if (rawEmotion === "surprise") emoji = "😲";
                        if (rawEmotion === "disgust") emoji = "🤢";

                        // Only emit if it changed to prevent spam
                        if (emoji !== lastEmotionRef.current && rawEmotion !== "neutral") {
                            lastEmotionRef.current = emoji;
                            gameEvents.emit('emotionChange', emoji);
                        } else if (rawEmotion === "neutral") {
                            lastEmotionRef.current = "😌"; // reset baseline
                        }
                    }
                } catch (e) {
                    // Ignore fetch errors to keep game smooth
                }
            }, "image/jpeg");
        };

        const interval = setInterval(captureEmotion, 3000);
        return () => clearInterval(interval);
    }, [isStreamReady]);
    // --- End AI Logic ---

    useEffect(() => {
        // Reset tool UI if Phaser tells us to
        const handleToolReset = () => setActiveTool('pointer');
        gameEvents.on('toolReset', handleToolReset);
        return () => gameEvents.off('toolReset', handleToolReset);
    }, []);

    const selectTool = (tool) => {
        setActiveTool(tool);
        gameEvents.emit('setTool', tool);
    };

    return (
        <div className="w-screen h-screen bg-slate-100 overflow-hidden flex flex-col font-sans select-none relative">

            {/* Top Bar */}
            <header className="absolute top-0 left-0 right-0 h-16 bg-blue-500/90 backdrop-blur-sm z-20 flex items-center justify-between px-4 shadow-md border-b-4 border-blue-600">
                <div className="flex items-center gap-4">
                    <Link to="/" title="Back to Dashboard" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-blue-600 hover:bg-blue-50 transition-colors shadow-sm cursor-pointer">
                        <Menu size={20} />
                    </Link>
                    <div className="bg-black/20 px-4 py-1.5 rounded-full border border-white/20 text-white font-bold flex items-center gap-3 shadow-inner">
                        <span className="text-sm">Lv. 1</span>
                        <div className="w-24 h-2.5 bg-black/40 rounded-full overflow-hidden shadow-inner">
                            <div className="w-1/3 h-full bg-gradient-to-r from-yellow-300 to-yellow-500 rounded-full"></div>
                        </div>
                    </div>
                </div>

                <div className="absolute left-1/2 -translate-x-1/2 bg-gradient-to-b from-purple-500 to-purple-700 text-white px-10 py-2 rounded-b-2xl border-x-4 border-b-4 border-purple-800 font-black text-xl shadow-lg flex items-center justify-center tracking-wide">
                    Decorate
                </div>

                <div className="flex items-center gap-4">
                    <button className="bg-gradient-to-b from-blue-400 to-blue-600 px-4 py-1.5 rounded-full border-2 border-white/50 text-white font-bold flex items-center gap-2 shadow-md hover:scale-105 transition-transform">
                        <Coins size={18} className="text-yellow-300 drop-shadow-sm" />
                        Free Coins!
                    </button>
                    <button className="w-12 h-12 bg-gradient-to-b from-slate-100 to-slate-200 rounded-full flex items-center justify-center text-yellow-500 shadow-md relative hover:scale-105 transition-transform border-2 border-white">
                        <Mail size={22} className="text-amber-500" />
                        <span className="absolute 0-top-1 -right-1 w-4 h-4 bg-orange-500 rounded-full border-2 border-white shadow-sm"></span>
                    </button>
                </div>
            </header>

            {/* Left Sidebar */}
            <aside className="absolute left-0 top-20 bottom-24 w-20 bg-blue-400/80 backdrop-blur-md z-20 rounded-r-2xl border-y-4 border-r-4 border-blue-600 shadow-xl flex flex-col items-center gap-3 p-2 pt-4 overflow-y-auto">
                <button
                    onClick={() => selectTool('chair')}
                    className={`w-14 h-14 rounded-xl border-[3px] shadow-md flex items-center justify-center transition-all shrink-0 ${activeTool === 'chair' ? 'bg-yellow-400 border-yellow-200 scale-110' : 'bg-gradient-to-b from-amber-600 to-amber-800 border-white hover:scale-105'}`}>
                    <span className="text-2xl drop-shadow-md">🪑</span>
                </button>
                <button
                    onClick={() => selectTool('plant')}
                    className={`w-14 h-14 rounded-xl border-[3px] shadow-md flex items-center justify-center transition-all shrink-0 ${activeTool === 'plant' ? 'bg-yellow-400 border-yellow-200 scale-110' : 'bg-gradient-to-b from-green-500 to-green-700 border-white hover:scale-105'}`}>
                    <span className="text-2xl drop-shadow-md">🪴</span>
                </button>
                <button
                    onClick={() => selectTool('table')}
                    className={`w-14 h-14 rounded-xl border-[3px] shadow-md flex items-center justify-center transition-all shrink-0 ${activeTool === 'table' ? 'bg-yellow-400 border-yellow-200 scale-110' : 'bg-gradient-to-b from-amber-700 to-amber-900 border-white hover:scale-105'}`}>
                    <span className="text-2xl drop-shadow-md">🪚</span>
                </button>
                {/* Empty Slots */}
                {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-14 h-14 bg-blue-500/40 rounded-xl border-[3px] border-blue-300 shadow-inner shrink-0"></div>
                ))}
            </aside>

            {/* Main Game Area (Center Placeholder for Phaser) */}
            <main className="absolute inset-0 z-10 bg-[#cfb590]" style={{
                backgroundImage: `
                    linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px), 
                    linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px)
                `,
                backgroundSize: '40px 40px'
            }}>
                <div className="w-full h-full flex flex-col items-center justify-center pt-16 pb-24 px-24 z-10 relative">
                    <PhaserGame />
                </div>
            </main>

            {/* Hidden webcam stream for AI inference */}
            <video ref={videoRef} playsInline muted className="hidden" />

            {/* Bottom Action Bar */}
            <footer className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-blue-700 via-blue-500 to-blue-400 z-20 flex flex-col pb-4 shadow-[0_-10px_30px_rgba(0,0,0,0.3)] border-t-[3px] border-blue-300">
                {/* Info Text Area */}
                <div className="h-10 bg-gradient-to-r from-blue-900/50 via-blue-800/60 to-blue-900/50 rounded-t-2xl mx-auto w-full max-w-4xl flex items-center px-6 justify-between border-t-2 border-x-2 border-blue-300/50 backdrop-blur-md -mt-[2px]">
                    <span className="text-white font-bold text-sm tracking-wide bg-emerald-500/80 px-4 py-1 rounded-full shadow-inner border border-emerald-400">Touch to select...</span>

                    <div className="flex-1 flex justify-center gap-32 text-white/90 font-black text-sm uppercase tracking-widest">
                        <span>Action</span>
                        <span>Status</span>
                    </div>
                </div>

                {/* Buttons Area */}
                <div className="flex-1 w-full flex flex-col justify-end">
                    <div className="w-full max-w-5xl mx-auto flex items-center justify-between gap-4 px-4 h-[54px]">

                        {/* Menu Button */}
                        <div className="flex-1 max-w-[200px] h-full">
                            <button className="w-full h-full bg-gradient-to-b from-orange-400 to-orange-600 text-white font-black text-xl rounded-full shadow-[0_6px_0_#9a3412,0_10px_10px_rgba(0,0,0,0.3)] active:shadow-[0_0px_0_#9a3412,0_0px_0px_rgba(0,0,0,0)] active:translate-y-[6px] transition-all border-[3px] border-white/90 flex items-center justify-center tracking-wide">
                                Menu
                            </button>
                        </div>

                        {/* Center Actions */}
                        <div className="flex flex-1 justify-center gap-6 h-full">
                            <button className="w-40 h-full flex justify-center items-center bg-gradient-to-b from-emerald-400 to-emerald-600 text-white font-black text-xl rounded-full shadow-[0_6px_0_#065f46,0_10px_10px_rgba(0,0,0,0.3)] active:shadow-[0_0px_0_#065f46,0_0px_0px_rgba(0,0,0,0)] active:translate-y-[6px] transition-all border-[3px] border-white/90 tracking-wide">
                                Store
                            </button>
                            <button className="w-40 h-full flex justify-center items-center bg-gradient-to-b from-purple-400 to-purple-600 text-white font-black text-xl rounded-full shadow-[0_6px_0_#5b21b6,0_10px_10px_rgba(0,0,0,0.3)] active:shadow-[0_0px_0_#5b21b6,0_0px_0px_rgba(0,0,0,0)] active:translate-y-[6px] transition-all border-[3px] border-white/90 tracking-wide">
                                Decor
                            </button>
                        </div>

                        {/* Bank Display */}
                        <div className="flex-1 max-w-[240px] h-full flex justify-end">
                            <div className="bg-gradient-to-b from-teal-400 to-teal-600 rounded-full h-full flex items-center pl-6 pr-2 shadow-[0_6px_0_#0f766e,0_10px_10px_rgba(0,0,0,0.3)] border-[3px] border-white/90 w-full justify-between">
                                <div className="flex items-center gap-2 text-white font-black text-lg tracking-wide">
                                    <Coins size={22} className="text-yellow-300 drop-shadow-md" />
                                    <span>Bank</span>
                                </div>
                                <div className="bg-white text-slate-800 font-black text-lg px-6 py-1.5 rounded-full shadow-inner border-2 border-slate-200">
                                    1546
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
