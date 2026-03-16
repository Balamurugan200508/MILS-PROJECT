import React from 'react';
import { Html } from '@react-three/drei';
import { motion } from 'framer-motion';

export default function SpeechBubble({ message, theme }) {
    // Offset bubble position based on theme to avoid covering characters
    const bubblePos = theme === 'house' ? [3.5, 2.5, 0] : [2.5, 4.5, 0];
    
    return (
        <Html 
            position={bubblePos} 
            center 
            zIndexRange={[100, 0]}
        >
            <motion.div 
                initial={{ opacity: 0, scale: 0.8, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="bg-slate-900/90 backdrop-blur-md border border-cyan-500/50 p-5 rounded-2xl rounded-bl-sm shadow-2xl w-[320px] max-w-[400px] whitespace-normal"
                style={{
                    color: '#f1f5f9',
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '14px',
                    lineHeight: '1.5',
                    pointerEvents: 'none'
                }}
            >
                {message}
                {/* Reposition pointer based on theme if needed, for now center-pointing roughly */}
                <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-slate-900/90 border-b border-l border-cyan-500/50 rotate-45" />
            </motion.div>
        </Html>
    );
}
