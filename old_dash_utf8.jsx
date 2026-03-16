import React, { useEffect, useRef, useState } from 'react';
import {
    Activity, Heart, Mic, Briefcase,
    Flame, Zap, Camera,
    TrendingUp, CheckCircle, AlertCircle, Sparkles, Calendar, Coffee, BrainCircuit, ScanFace, Settings
} from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';
import AnimatedGradientText from '../components/ui/AnimatedGradientText';

const AIRecommendation = ({ text, icon: Icon, highlight }) => (
    <div className="flex items-start gap-3 p-3 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
        <Icon className="w-5 h-5 text-slate-500 mt-0.5" />
        <p className="text-sm text-slate-800 dark:text-slate-200">
            {text.split(highlight)[0]}
            <span className="font-semibold">{highlight}</span>
            {text.split(highlight)[1]}
        </p>
    </div>
);

export default function Dashboard() {
    const videoRef = useRef(null);
    const [streamError, setStreamError] = useState(false);
    const [isStreamReady, setIsStreamReady] = useState(false);

    // Emotion detection state
    const [emotionResult, setEmotionResult] = useState({
        emoji: "≡ƒÿî",
        label: "Calm & Focused",
        stress: "12%"
    });

    // Motion detection state
    const [motionResult, setMotionResult] = useState({
        score: 0.0,
        status: "Focused & Still"
    });

    // Speech Insight state
    const [speechResult, setSpeechResult] = useState({
        transcript: "Listening for voice input...",
        actionItems: []
    });

    // Recording controls
    const mediaRecorderRef = useRef(null);
    const audioChunksRef = useRef([]);

    // Start webcam & microphone
    useEffect(() => {
        let currentStream = null;
        async function enableMedia() {
            try {
                currentStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
                if (videoRef.current) {
                    videoRef.current.srcObject = currentStream;
                    setIsStreamReady(true);
                }

                // Initialize MediaRecorder for audio only
                const audioStream = new MediaStream(currentStream.getAudioTracks());
                const mediaRecorder = new MediaRecorder(audioStream);
                mediaRecorderRef.current = mediaRecorder;

                mediaRecorder.ondataavailable = (event) => {
                    if (event.data.size > 0) {
                        audioChunksRef.current.push(event.data);
                    }
                };

                mediaRecorder.onstop = () => {
                    sendAudioToBackend();
                };

            } catch (err) {
                console.error("Error accessing media devices:", err);
                setStreamError(true);
            }
        }
        enableMedia();
        return () => {
            if (currentStream) {
                currentStream.getTracks().forEach(track => track.stop());
            }
        };
    }, []);

    // Capture frame and send to backend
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
                // Fetch emotion
                const emotionPromise = fetch("http://127.0.0.1:5000/detect-emotion", {
                    method: "POST",
                    body: formData,
                }).then(res => res.json());

                // Fetch motion
                const motionPromise = fetch("http://127.0.0.1:5000/analyze-motion", {
                    method: "POST",
                    body: formData,
                }).then(res => res.json());

                const [emotionData, motionData] = await Promise.all([emotionPromise, motionPromise]);

                console.log("Raw Emotion Data:", emotionData);

                // Map raw emotion data to UI presentation
                if (emotionData && Array.isArray(emotionData) && emotionData.length > 0) {
                    const firstFace = emotionData[0];
                    if (firstFace && firstFace.emotion) {
                        const rawEmotion = firstFace.emotion;
                        let emoji = "≡ƒÿî";
                        let label = "Calm & Focused";
                        let stress = "12%";

                        // Common mappings from ML raw keys
                        if (rawEmotion === "angry") { emoji = "≡ƒÿí"; label = "High Stress"; stress = "85%"; }
                        else if (rawEmotion === "happy") { emoji = "≡ƒÿè"; label = "Happy & Engaged"; stress = "5%"; }
                        else if (rawEmotion === "sad") { emoji = "≡ƒÿó"; label = "Tired / Down"; stress = "60%"; }
                        else if (rawEmotion === "fear") { emoji = "≡ƒÿ¿"; label = "Anxious"; stress = "75%"; }
                        else if (rawEmotion === "surprise") { emoji = "≡ƒÿ▓"; label = "Surprised"; stress = "20%"; }
                        else if (rawEmotion === "neutral") { emoji = "≡ƒÿî"; label = "Neutral Mode"; stress = "15%"; }
                        else if (rawEmotion === "disgust") { emoji = "≡ƒñó"; label = "Disgusted"; stress = "40%"; }

                        // Only update if changed or detected
                        setEmotionResult({ emoji, label, stress });
                    }
                }

                if (motionData) {
                    setMotionResult({
                        score: motionData.motion_score,
                        status: motionData.status
                    });
                }
            } catch (err) {
                console.error("Error analyzing frame:", err);
            }
        }, "image/jpeg");
    };

    // Send Audio function
    const sendAudioToBackend = async () => {
        if (audioChunksRef.current.length === 0) return;

        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        audioChunksRef.current = []; // reset

        const audioData = new FormData();
        audioData.append("audio", audioBlob, "recording.wav");

        try {
            const response = await fetch("http://127.0.0.1:5000/analyze-speech", {
                method: "POST",
                body: audioData
            });
            const data = await response.json();

            if (data && data.transcript && !data.error) {
                setSpeechResult({
                    transcript: data.transcript,
                    actionItems: data.action_items || []
                });
            }
        } catch (error) {
            console.error("Error sending speech: ", error);
        }
    };

    // Run capture loops
    useEffect(() => {
        if (!isStreamReady) return;

        // Emotion & motion interval
        const interval = setInterval(() => {
            captureEmotion();
        }, 3000);

        // Speech cycle
        const speechInterval = setInterval(() => {
            if (mediaRecorderRef.current && mediaRecorderRef.current.state === "inactive") {
                mediaRecorderRef.current.start();
                setTimeout(() => {
                    if (mediaRecorderRef.current.state === "recording") {
                        mediaRecorderRef.current.stop();
                    }
                }, 4000); // listen for 4 seconds then stop to post
            }
        }, 5000);

        return () => {
            clearInterval(interval);
            clearInterval(speechInterval);
        };
    }, [isStreamReady]);

    return (
        <div className="space-y-6 lg:space-y-8 animate-in fade-in duration-500">
            <main className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-[auto_auto_auto] gap-6 lg:gap-8">

                {/* Card 1 - Live Activity */}
                <GlassCard className="md:col-span-2 md:row-span-2">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-bold flex items-center gap-2.5 text-slate-800 dark:text-slate-100">
                            <div className="text-blue-600 dark:text-blue-400">
                                <Activity className="w-5 h-5" />
                            </div>
                            Live Activity
                        </h2>
                        <span className="px-2 py-1 text-xs font-medium rounded border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400">
                            Recording
                        </span>
                    </div>

                    <div className="flex-1 w-full rounded-lg border border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center mb-6 min-h-[250px] lg:min-h-[320px] overflow-hidden relative bg-slate-50 dark:bg-slate-900/50">
                        {streamError ? (
                            <div className="text-center p-6 relative z-10 text-rose-500">
                                <ScanFace className="w-8 h-8 mb-2 mx-auto" />
                                <p className="text-sm font-medium">Camera access denied</p>
                            </div>
                        ) : (
                            <>
                                {!isStreamReady && (
                                    <div className="text-center p-6 relative z-10 flex flex-col items-center">
                                        <ScanFace className="w-8 h-8 text-slate-400 mb-2" />
                                        <p className="text-sm text-slate-500 animate-pulse">Starting webcam...</p>
                                    </div>
                                )}
                                <video
                                    ref={videoRef}
                                    autoPlay
                                    playsInline
                                    muted
                                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${isStreamReady ? 'opacity-100' : 'opacity-0'}`}
                                />
                            </>
                        )}
                    </div>

                    <div className="flex items-end justify-between mt-auto border-t border-slate-100 dark:border-slate-800 pt-4">
                        <div>
                            <p className="text-xs text-slate-500 mb-1">Activity Level</p>
                            <p className="font-semibold text-slate-800 dark:text-slate-200">{motionResult.status}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-xs text-slate-500 mb-1">Motion Score</p>
                            <span className="font-semibold text-slate-800 dark:text-slate-200">{motionResult.score.toFixed(1)}%</span>
                        </div>
                    </div>
                </GlassCard>

                {/* Card 2 - Emotion Monitor */}
                <GlassCard>
                    <h2 className="text-lg font-bold flex items-center gap-2.5 mb-2 text-slate-800 dark:text-slate-100">
                        <div className="text-rose-600 dark:text-rose-400">
                            <Heart className="w-5 h-5" />
                        </div>
                        Emotion
                    </h2>
                    <div className="flex-1 flex flex-col items-center justify-center relative min-h-[150px]">
                        <div className="text-4xl mb-2">{emotionResult.emoji}</div>
                        <p className="font-semibold text-slate-800 dark:text-slate-200">{emotionResult.label}</p>
                        <div className="mt-4 w-full p-3 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-between text-sm">
                            <span className="text-slate-500">Stress Level</span>
                            <span className="font-semibold text-slate-800 dark:text-slate-200">{emotionResult.stress}</span>
                        </div>
                    </div>
                </GlassCard>

                {/* Card 3 - Speech Insights */}
                <GlassCard className="md:row-span-2">
                    <h2 className="text-lg font-bold flex items-center gap-2.5 mb-5 text-slate-800 dark:text-slate-100">
                        <div className="text-violet-600 dark:text-violet-400">
                            <Mic className="w-5 h-5" />
                        </div>
                        Speech Insights
                    </h2>
                    <div className="flex items-center gap-2 mb-4">
                        <span className="text-xs font-semibold text-slate-500">Live Transcript</span>
                    </div>
                    <div className="flex-1 rounded-xl p-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed overflow-hidden relative min-h-[120px] border border-slate-200 dark:border-slate-700">
                        <p>
                            {speechResult.transcript}
                        </p>
                    </div>
                    <div className="mt-5">
                        <p className="text-xs font-semibold text-slate-500 mb-3">Extracted Action Items</p>
                        <div className="flex flex-col gap-2">
                            {speechResult.actionItems.length === 0 ? (
                                <div className="text-sm text-slate-500 italic">No action items detected yet.</div>
                            ) : (
                                speechResult.actionItems.map((item, i) => (
                                    <div key={i} className="flex items-center gap-2 p-2 rounded-lg border border-slate-200 dark:border-slate-700">
                                        <div className="text-slate-500"><Briefcase className="w-4 h-4" /></div>
                                        <span className="text-sm text-slate-700 dark:text-slate-200">{item}</span>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </GlassCard>

                {/* Card 4 - Balance Profile */}
                <GlassCard>
                    <h2 className="text-lg font-bold flex items-center gap-2.5 mb-5 text-slate-800 dark:text-slate-100">
                        <div className="text-amber-600 dark:text-amber-400">
                            <Briefcase className="w-5 h-5" />
                        </div>
                        Balance Profile
                    </h2>
                    <div className="flex-1 flex flex-col justify-center space-y-6 relative z-10 min-h-[140px]">
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm items-end">
                                <span className="text-slate-600 dark:text-slate-300">Deep Work</span>
                                <span className="font-bold text-blue-600 dark:text-blue-400">70%</span>
                            </div>
                            <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                                <div className="h-full bg-slate-800 dark:bg-slate-200 w-[70%]"></div>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm items-end">
                                <span className="text-slate-600 dark:text-slate-300">Personal</span>
                                <span className="font-semibold text-slate-800 dark:text-slate-200">30%</span>
                            </div>
                            <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                                <div className="h-full bg-slate-400 dark:bg-slate-500 w-[30%]"></div>
                            </div>
                        </div>
                    </div>
                </GlassCard>

                {/* Card 5 - Productivity Score */}
                <GlassCard className="md:col-span-2">
                    <div className="flex flex-col sm:flex-row items-center gap-8 h-full min-h-[140px]">
                        <div className="flex-shrink-0 text-center">
                            <div className="text-4xl font-semibold text-slate-800 dark:text-slate-200">85</div>
                            <div className="text-xs text-slate-500 mt-1 uppercase tracking-wider">Score</div>
                        </div>
                        <div className="flex-1 w-full grid grid-cols-2 gap-4 h-full">
                            <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 flex flex-col justify-center">
                                <p className="text-xs text-slate-500 mb-1">Focus Flow</p>
                                <p className="font-semibold text-slate-800 dark:text-slate-200">2h 15m</p>
                            </div>
                            <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 flex flex-col justify-center">
                                <p className="text-xs text-slate-500 mb-1">Burnout Risk</p>
                                <p className="font-semibold text-slate-800 dark:text-slate-200">Medium</p>
                            </div>
                        </div>
                    </div>
                </GlassCard>

                {/* Card 6 - Smart Recommendations */}
                <div className="md:col-span-2">
                    <GlassCard>
                        <h2 className="text-lg font-bold flex items-center justify-between mb-5">
                            <div className="flex items-center gap-2.5 text-slate-800 dark:text-white">
                                <div className="text-indigo-600 dark:text-indigo-400">
                                    <Sparkles className="w-5 h-5" />
                                </div>
                                MILS Insights
                            </div>
                        </h2>
                        <div className="space-y-4">
                            <AIRecommendation
                                text="Take a 10-minute break, you've been focusing for over 2 hours."
                                icon={Coffee}
                                highlight="10-minute break"
                            />
                            <AIRecommendation
                                text="Schedule a study session for API Setup based on your recent intent."
                                icon={BrainCircuit}
                                highlight="API Setup"
                            />
                        </div>
                    </GlassCard>
                </div>

            </main>
        </div>
    );
}
