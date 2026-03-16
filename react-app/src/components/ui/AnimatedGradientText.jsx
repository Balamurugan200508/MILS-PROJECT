import React from 'react';
import { twMerge } from 'tailwind-merge';

export default function AnimatedGradientText({ children, className = "" }) {
    return (
        <span className={twMerge(
            "bg-clip-text text-transparent bg-gradient-to-r from-blue-500 via-violet-500 to-fuchsia-500 animate-gradient-x font-bold",
            className
        )}>
            {children}
        </span>
    );
}
