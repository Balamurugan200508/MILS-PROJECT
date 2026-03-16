import React, { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { twMerge } from "tailwind-merge";

const ROTATION_RANGE = 7;
const HALF_ROTATION_RANGE = ROTATION_RANGE / 2;

export default function TiltCard({ children, className = "", delay = 0 }) {
    const ref = useRef(null);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const xSpring = useSpring(x);
    const ySpring = useSpring(y);

    const transform = useMotionTemplate`rotateX(${xSpring}deg) rotateY(${ySpring}deg)`;

    const handleMouseMove = (e) => {
        if (!ref.current) return;

        const rect = ref.current.getBoundingClientRect();

        const width = rect.width;
        const height = rect.height;

        const mouseX = (e.clientX - rect.left) * 100;
        const mouseY = (e.clientY - rect.top) * 100;

        const rX = (mouseY / height - 50) * -1; // -50 to 50
        const rY = mouseX / width - 50; // -50 to 50

        x.set((rX / 50) * HALF_ROTATION_RANGE);
        y.set((rY / 50) * HALF_ROTATION_RANGE);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                transformStyle: "preserve-3d",
                transform,
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                duration: 0.6,
                delay: delay,
                ease: [0.25, 0.1, 0.25, 1.0],
            }}
            className={twMerge(
                "glass glass-neon-hover rounded-2xl p-6 shadow-md hover:shadow-2xl transition-all duration-300 relative group overflow-visible",
                className
            )}
        >
            {/* Dynamic Glare Effect */}
            <div
                style={{
                    transform: "translateZ(1px)",
                }}
                className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-white/40 to-white/0 dark:from-white/10 dark:to-transparent opacity-0 mix-blend-overlay group-hover:opacity-100 transition-opacity duration-500"
            />
            {/* Content Container (Lifted off the backplate slightly) */}
            <div
                style={{
                    transform: "translateZ(30px)",
                }}
                className="relative z-10 h-full w-full"
            >
                {children}
            </div>
        </motion.div>
    );
}
