import { useState, useEffect, useCallback, useRef } from 'react';
import { useAI } from '../contexts/AIContext';

export function useAvatarVoice(message) {
    const { isVoiceEnabled } = useAI();
    const [isSpeaking, setIsSpeaking] = useState(false);
    const synthRef = useRef(window.speechSynthesis);
    const prevMessageRef = useRef("");

    const speak = useCallback((text) => {
        if (!text || text === prevMessageRef.current) return;
        
        // Cancel any ongoing speech so it doesn't overlap weirdly
        synthRef.current.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        
        // Pick a futuristic/robotic voice if available, otherwise default
        const voices = synthRef.current.getVoices();
        const preferredVoice = voices.find(v => v.name.includes("Google") || v.name.includes("Siri") || v.lang === "en-US");
        if (preferredVoice) utterance.voice = preferredVoice;

        utterance.pitch = 1.2; // slightly higher pitch for a drone-like feel
        utterance.rate = 1.1;  // slightly faster

        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);

        prevMessageRef.current = text;
        synthRef.current.speak(utterance);
    }, []);

    // Effect to trigger speech when the message string changes
    useEffect(() => {
        // Need to ensure voices are loaded (browsers load them async)
        if (synthRef.current.getVoices().length === 0) {
            synthRef.current.onvoiceschanged = () => {
                if (message && isVoiceEnabled) speak(message);
            };
        } else if (message && isVoiceEnabled) {
            speak(message);
        }

        return () => {
            synthRef.current.cancel();
        }
    }, [message, speak, isVoiceEnabled]);

    return { isSpeaking };
}
