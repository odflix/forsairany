import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Background() {
    return (
        <div className="fixed inset-0 z-0 overflow-hidden bg-[#1a0b14]">
            {/* Minimal loving particles */}
            <HeartParticles />

            {/* Soft Vignette */}
            <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#1a0b14]/90 pointer-events-none" />
        </div>
    );
}

function HeartParticles() {
    // Generate static hearts with random floating animations
    const hearts = Array.from({ length: 30 }).map((_, i) => ({
        id: i,
        size: Math.random() * 20 + 10,
        left: Math.random() * 100,
        delay: Math.random() * 5,
        duration: Math.random() * 10 + 10,
    }));

    return (
        <div className="absolute inset-0 pointer-events-none">
            {hearts.map((heart) => (
                <motion.div
                    key={heart.id}
                    className="absolute text-rose-500/20"
                    style={{
                        left: `${heart.left}%`,
                        fontSize: `${heart.size}px`,
                        bottom: "-20px"
                    }}
                    animate={{
                        y: [-20, -1000],
                        opacity: [0, 0.6, 0],
                        x: [0, Math.sin(heart.id) * 30, 0] // Swaying motion
                    }}
                    transition={{
                        duration: heart.duration,
                        repeat: Infinity,
                        delay: heart.delay,
                        ease: "linear",
                    }}
                >
                    ♥
                </motion.div>
            ))}
        </div>
    );
}
