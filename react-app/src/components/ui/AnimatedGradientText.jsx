import React from 'react';

export default function AnimatedGradientText({ children, className = "" }) {
    return (
        <span className={`bg-clip-text text-transparent bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 animate-[gradient_3s_ease_infinite] bg-[length:200%_auto] ${className}`}>
            {children}
        </span>
    );
}
