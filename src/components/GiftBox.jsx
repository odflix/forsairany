import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

export function GiftBox({ onOpen }) {
    const [isOpen, setIsOpen] = useState(false);

    const handleOpen = () => {
        if (!isOpen) {
            setIsOpen(true);
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 }
            });
            setTimeout(onOpen, 1500); // Wait for animation before proceeding
        }
    };

    return (
        <section className="min-h-screen flex flex-col items-center justify-center p-4">
            <h2 className="text-3xl md:text-5xl font-handwriting text-rose-100 mb-12 animate-pulse-slow">
                I have a surprise for you...
            </h2>

            <motion.div
                className="relative cursor-pointer group"
                onClick={handleOpen}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
                {/* Lid */}
                <motion.div
                    className="absolute -top-12 left-0 w-64 h-16 bg-rose-400 rounded-sm z-20 shadow-lg flex items-center justify-center"
                    animate={isOpen ? { y: -100, rotate: -20, opacity: 0 } : { y: 0, rotate: 0, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    {/* Ribbon Knot */}
                    <div className="w-16 h-8 bg-rose-600 rounded-full" />
                </motion.div>

                {/* Box Body */}
                <div className="w-64 h-64 bg-rose-500 rounded-lg shadow-2xl flex items-center justify-center overflow-hidden relative z-10">
                    {/* Ribbon Vertical */}
                    <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-12 bg-rose-600" />

                    <AnimatePresence>
                        {isOpen && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.5, y: 50 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                className="absolute inset-0 flex items-center justify-center z-30"
                            >
                                <span className="text-6xl">💖</span>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Glow behind */}
                <div className="absolute -inset-4 bg-rose-500/20 blur-xl rounded-full -z-10 group-hover:bg-rose-500/30 transition-colors" />

                {!isOpen && (
                    <motion.div
                        className="absolute -bottom-16 w-full text-center text-rose-200 text-sm font-sans tracking-widest mt-4"
                        animate={{ y: [0, 5, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        (Tap to open)
                    </motion.div>
                )}
            </motion.div>
        </section>
    );
}
