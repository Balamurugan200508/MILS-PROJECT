import React, { useState } from 'react';
import { Camera, Mic, Heart, ActivitySquare, ShieldCheck, Database, CloudOff, Cpu, SlidersHorizontal, Info, BrainCircuit } from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';
import TiltCard from '../components/ui/TiltCard';
import ToggleCard from '../components/ui/ToggleCard';

export default function Settings() {
    // Privacy Toggles
    const [cameraAccess, setCameraAccess] = useState(true);
    const [micAccess, setMicAccess] = useState(true);
    const [emotionAccess, setEmotionAccess] = useState(true);
    const [behaviorAccess, setBehaviorAccess] = useState(true);

    // Data Toggles
    const [processLocally, setProcessLocally] = useState(true);
    const [storeFootage, setStoreFootage] = useState(false);
    const [cloudBackup, setCloudBackup] = useState(false);

    // Model Settings
    const [model, setModel] = useState('random-forest');
    const [sensitivity, setSensitivity] = useState(50);

    return (
        <div className="space-y-6 lg:space-y-8 max-w-5xl mx-auto">

            {/* Header */}
            <div className="flex items-center gap-3">
                <div className="p-3 bg-gradient-to-br from-slate-200 to-slate-100 dark:from-slate-800 dark:to-slate-900 rounded-2xl shadow-sm border border-slate-300 dark:border-slate-700">
                    <ShieldCheck className="w-8 h-8 text-indigo-500" />
                </div>
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-slate-800 dark:text-slate-100">Privacy & Settings</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1 font-medium">Control your transparent, secure MILS environment</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">

                {/* Left Column */}
                <div className="space-y-6 lg:space-y-8">

                    {/* Privacy Section */}
                    <TiltCard delay={0.1}>
                        <h2 className="text-lg font-bold flex items-center gap-2 mb-6 text-slate-800 dark:text-slate-100">
                            <ShieldCheck className="w-5 h-5 text-indigo-500" />
                            Hardware & Tracking Access
                        </h2>
                        <div className="space-y-3">
                            <ToggleCard
                                title="Camera Access"
                                description="Required for posture and visual activity detection."
                                icon={Camera}
                                enabled={cameraAccess}
                                onChange={setCameraAccess}
                            />
                            <ToggleCard
                                title="Microphone Access"
                                description="Required for speech intent parsing and voice commands."
                                icon={Mic}
                                enabled={micAccess}
                                onChange={setMicAccess}
                            />
                            <ToggleCard
                                title="Emotion Detection"
                                description="Analyze micro-expressions to gauge stress and calmness."
                                icon={Heart}
                                enabled={emotionAccess}
                                onChange={setEmotionAccess}
                            />
                            <ToggleCard
                                title="Behavior Tracking"
                                description="Build comprehensive long-term productivity profiles."
                                icon={ActivitySquare}
                                enabled={behaviorAccess}
                                onChange={setBehaviorAccess}
                            />
                        </div>
                    </TiltCard>
                </div>

                {/* Right Column */}
                <div className="space-y-6 lg:space-y-8">

                    {/* Data Control Section */}
                    <TiltCard delay={0.2}>
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-bold flex items-center gap-2 text-slate-800 dark:text-slate-100">
                                <Database className="w-5 h-5 text-emerald-500" />
                                Data Controls
                            </h2>
                            <span className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold uppercase tracking-widest rounded-full border border-emerald-100 dark:border-emerald-800">
                                <CloudOff className="w-3 h-3" /> Encrypted
                            </span>
                        </div>

                        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 p-4 rounded-xl flex items-start flex-col sm:flex-row gap-4 mb-6">
                            <Info className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                            <p className="text-sm text-blue-800 dark:text-blue-300">
                                Your privacy is paramount. By default, <strong>all processing happens locally</strong> on your machine.
                            </p>
                        </div>

                        <div className="space-y-3">
                            <ToggleCard
                                title="Process Data Locally"
                                description="Run AI models directly on your device CPU/GPU."
                                icon={Cpu}
                                enabled={processLocally}
                                onChange={setProcessLocally}
                            />
                            <ToggleCard
                                title="Store Camera Footage"
                                description="Keep raw visual data. (We recommend keeping this OFF)"
                                icon={Database}
                                enabled={storeFootage}
                                onChange={setStoreFootage}
                            />
                            <ToggleCard
                                title="Enable Cloud Backup"
                                description="Sync anonymized behavior profiles to the MILS cloud."
                                icon={CloudOff}
                                enabled={cloudBackup}
                                onChange={setCloudBackup}
                            />
                        </div>
                    </TiltCard>

                    {/* Model Settings Section */}
                    <TiltCard delay={0.3}>
                        <h2 className="text-lg font-bold flex items-center gap-2 mb-6 text-slate-800 dark:text-slate-100">
                            <BrainCircuit className="w-5 h-5 text-purple-500" />
                            Optimization Model
                        </h2>

                        <div className="space-y-6 pl-1 pr-1">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Prediction Engine</label>
                                <div className="relative">
                                    <select
                                        value={model}
                                        onChange={(e) => setModel(e.target.value)}
                                        className="w-full appearance-none bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-sm font-semibold rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 cursor-pointer shadow-sm"
                                    >
                                        <option value="random-forest">Random Forest (Fast, Lightweight)</option>
                                        <option value="lstm">LSTM Advanced (Higher Accuracy, Heavier)</option>
                                    </select>
                                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between items-center mb-2">
                                    <label className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                                        <SlidersHorizontal className="w-4 h-4" />
                                        AI Sensitivity Level
                                    </label>
                                    <span className="text-xs font-black text-purple-500 bg-purple-100 dark:bg-purple-500/20 px-2 py-0.5 rounded-lg">
                                        {sensitivity === 50 ? 'Balanced' : sensitivity > 50 ? 'Productivity Bias' : 'Well-being Bias'}
                                    </span>
                                </div>

                                <input
                                    type="range"
                                    min="0"
                                    max="100"
                                    value={sensitivity}
                                    onChange={(e) => setSensitivity(parseInt(e.target.value))}
                                    className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-500 outline-none"
                                />

                                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mt-2">
                                    <span>Well-being</span>
                                    <span>Productivity</span>
                                </div>
                            </div>

                        </div>
                    </TiltCard>

                </div>
            </div>
        </div>
    );
}
