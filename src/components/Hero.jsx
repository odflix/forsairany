import { motion } from "framer-motion";
import SparklesText from "./ui/SparklesText";
import { TextAnimate } from "./ui/TextAnimate";

export default function Hero() {
    return (
        <section className="min-h-screen flex flex-col items-center justify-center p-6 text-center overflow-hidden relative">

            {/* Spotlight Effects */}
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-rose-500/10 rounded-full blur-[120px] mix-blend-screen animate-pulse-slow" />
            <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px] mix-blend-screen animate-float" />

            <div className="relative z-10 space-y-8">
                <TextAnimate
                    animation="blurInUp"
                    by="character"
                    className="text-6xl md:text-9xl font-handwriting text-rose-200 drop-shadow-[0_0_15px_rgba(253,164,175,0.5)]"
                >
                    Happy New Year
                </TextAnimate>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                >
                    <p className="mt-4 text-3xl md:text-6xl font-sans font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-100 via-rose-300 to-rose-100 tracking-[0.2em] uppercase animate-gradient-x">
                        Saira
                    </p>
                </motion.div>
            </div>


        </section>
    );
}
