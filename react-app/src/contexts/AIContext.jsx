import React, { createContext, useState, useContext, useRef, useEffect } from 'react';

const AIContext = createContext();

export function AIProvider({ children }) {
    const videoRef = useRef(null);
    const [streamError, setStreamError] = useState(false);
    const [isStreamReady, setIsStreamReady] = useState(false);

    // Emotion detection state
    const [emotionResult, setEmotionResult] = useState({
        emoji: "😌",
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
        transcript: "",
        actionItems: []
    });

    // AI Avatar spoken message state
    const [avatarMessage, setAvatarMessage] = useState("Systems Online. Hello Bala.");

    // Recording controls (Replaced by Web Speech API)

    // Capture frame and send to backend
    const captureEmotion = async () => {
        if (!videoRef.current || videoRef.current.videoWidth === 0) return;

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

                // Map raw emotion data to UI presentation
                if (emotionData && Array.isArray(emotionData) && emotionData.length > 0) {
                    const firstFace = emotionData[0];
                    if (firstFace && firstFace.emotion) {
                        const rawEmotion = firstFace.emotion;
                        let emoji = "😌";
                        let label = "Calm & Focused";
                        let stress = "12%";

                        // Common mappings from ML raw keys
                        if (rawEmotion === "angry") { emoji = "😡"; label = "High Stress"; stress = "85%"; }
                        else if (rawEmotion === "happy") { emoji = "😊"; label = "Happy & Engaged"; stress = "5%"; }
                        else if (rawEmotion === "sad") { emoji = "😢"; label = "Tired / Down"; stress = "60%"; }
                        else if (rawEmotion === "fear") { emoji = "😨"; label = "Anxious"; stress = "75%"; }
                        else if (rawEmotion === "surprise") { emoji = "😲"; label = "Surprised"; stress = "20%"; }
                        else if (rawEmotion === "neutral") { emoji = "😌"; label = "Neutral Mode"; stress = "15%"; }
                        else if (rawEmotion === "disgust") { emoji = "🤢"; label = "Disgusted"; stress = "40%"; }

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

    // Start webcam, microphone, & native speech recognition
    useEffect(() => {
        let currentStream = null;
        let recognition = null;

        async function enableMedia() {
            try {
                currentStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
                if (videoRef.current) {
                    videoRef.current.srcObject = currentStream;
                }
                setIsStreamReady(true);
            } catch (err) {
                console.warn("Camera+Mic access denied, trying Audio only:", err);
                try {
                    currentStream = await navigator.mediaDevices.getUserMedia({ audio: true });
                    setIsStreamReady(true);
                    setStreamError(true); // Video failed, show the UI warning
                } catch (audioErr) {
                    console.error("Audio also denied:", audioErr);
                    setStreamError(true);
                }
            }
        }
        
        enableMedia();

        const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRec) {
            recognition = new SpeechRec();
            recognition.continuous = true;
            recognition.interimResults = true;
            recognition.lang = 'en-US';

            recognition.onresult = (event) => {
                let interimTranscript = '';
                let finalTranscript = '';
                
                for (let i = event.resultIndex; i < event.results.length; ++i) {
                    if (event.results[i].isFinal) {
                        finalTranscript += event.results[i][0].transcript;
                        
                        // Basic local intent extraction (matching the old python backend)
                        let actionItems = [];
                        let t = finalTranscript.toLowerCase();
                        if (t.includes("meeting") || t.includes("meet")) actionItems.push("Schedule Meeting");
                        if (t.includes("call")) actionItems.push("Schedule Call");
                        if (t.includes("sprint") || t.includes("planning")) actionItems.push("Sprint Planning");
                        if (t.includes("code") || t.includes("develop")) actionItems.push("Development Task");
                        if (t.includes("review")) actionItems.push("Code/Doc Review");
                        if (actionItems.length === 0 && finalTranscript.split(" ").length > 3) actionItems.push("General Task");
                        
                        setSpeechResult({
                            transcript: finalTranscript,
                            actionItems: actionItems
                        });
                        
                        // Query the backend /chat logic to get a response
                        fetch("http://127.0.0.1:5000/chat", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ 
                                message: finalTranscript,
                                context: {
                                    events: window.calendarEvents || {} // Fallback if not injected yet
                                }
                            })
                        })
                        .then(res => res.json())
                        .then(data => {
                            if (data && data.reply) {
                                setAvatarMessage(data.reply);
                            }
                        })
                        .catch(err => console.error("Chat error:", err));
                        
                        // Clear bubble after 5s
                        setTimeout(() => {
                            setSpeechResult(p => ({ ...p, transcript: "" }));
                        }, 5000);
                        
                    } else {
                        interimTranscript += event.results[i][0].transcript;
                        setSpeechResult(prev => ({
                            ...prev,
                            transcript: interimTranscript
                        }));
                    }
                }
            };

            recognition.onerror = (event) => {
                if (event.error !== 'no-speech') {
                    console.warn("Speech recognition error:", event.error);
                }
            };

            recognition.onend = () => {
                // Auto-restart if we are still active
                try { recognition.start(); } catch(e){}
            };

            try {
                recognition.start();
            } catch(e) {}
        } else {
            console.error("Web Speech API not supported in this browser.");
            setSpeechResult(prev => ({
                ...prev,
                transcript: "Speech Recognition not supported by browser."
            }));
        }

        return () => {
            if (recognition) {
                recognition.onend = null;
                recognition.stop();
            }
            if (currentStream) {
                currentStream.getTracks().forEach(track => track.stop());
            }
        };
    }, []);

    // Emotion & motion interval
    useEffect(() => {
        if (!isStreamReady) return;

        const interval = setInterval(() => {
            captureEmotion();
        }, 3000);

        return () => clearInterval(interval);
    }, [isStreamReady]);

    // Voice Assistant Settings
    const [isVoiceEnabled, setIsVoiceEnabled] = useState(true);

    // Expose context value
    const value = {
        videoRef,
        streamError,
        setStreamError,
        isStreamReady,
        setIsStreamReady,
        emotionResult,
        motionResult,
        speechResult,
        avatarMessage,
        setAvatarMessage, // <-- Added setter for direct text input
        isVoiceEnabled,
        setIsVoiceEnabled
    };

    return <AIContext.Provider value={value}>{children}</AIContext.Provider>;
}

export function useAI() {
    return useContext(AIContext);
}
