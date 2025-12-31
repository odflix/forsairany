import { useState } from "react";
import { motion } from "framer-motion";

export function Question({ onComplete }) {
    const [noCount, setNoCount] = useState(0);
    const [yesScale, setYesScale] = useState(1);

    // Playful phrases for the "No" button
    const phrases = [
        "No?",
        "Are you sure?",
        "Really sure?",
        "Think again!",
        "Last chance!",
        "Surely not?",
        "You might regret this!",
        "Give it another thought!",
        "Are you absolutely certain?",
        "Have a heart!",
        "Don't be so cold!",
        "Change of heart?",
        "Wouldn't you reconsider?",
        "Is that your final answer?",
        "You're breaking my heart ;(",
    ];

    const handleNo = () => {
        setNoCount(noCount + 1);
        setYesScale(yesScale + 0.2); // Make the "Yes" button huger
    };

    const getNoText = () => {
        return phrases[Math.min(noCount, phrases.length - 1)];
    };

    return (
        <section className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-white/10 backdrop-blur-lg border border-white/20 p-8 md:p-12 rounded-3xl max-w-lg w-full shadow-2xl space-y-8"
            >
                <h2 className="text-3xl md:text-5xl font-handwriting text-rose-100 drop-shadow-md">
                    Will you be my Valentine?
                </h2>
                <div className="text-rose-200/80 font-sans text-lg">
                    (I know it's New Year's, but pretend it's also Valentine's!)
                </div>

                <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-8">
                    <motion.button
                        style={{ scale: yesScale }}
                        whileHover={{ scale: yesScale * 1.05 }}
                        whileTap={{ scale: yesScale * 0.95 }}
                        onClick={onComplete}
                        className="bg-rose-500 hover:bg-rose-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-colors text-xl"
                    >
                        YES! ❤️
                    </motion.button>

                    <motion.button
                        whileHover={{ x: Math.random() * 50 - 25, y: Math.random() * 50 - 25 }}
                        onClick={handleNo}
                        className="bg-gray-500/50 hover:bg-gray-600/50 text-white/80 font-semibold py-3 px-6 rounded-full transition-colors text-lg"
                    >
                        {getNoText()}
                    </motion.button>
                </div>
            </motion.div>
        </section>
    );
}
