import { motion, useScroll, useTransform } from "framer-motion";
import confetti from "canvas-confetti";

const paragraphs = [
    "My Love, Saira,",
    "This year has been a lot... but you have fixed me, you have healed me.",
    "You stood by me through everything that was supposed to only be my burden.",
    "I know the distance is hard. I've missed you every single moment, and I pray to God that soon, very soon, we will be together forever.",
    "Even though we've only been dating from this year, it feels like a lifetime. You've never failed to be by my side.",
    "I am so proud of you. For taking care of your family, for taking care of yourself, and for loving me enough whenever I'm low.",
    "Before 2025 begins, I just want to tell you...",
    "Thank you for coming into my life!",
    "Thank you for making me smile and laugh again.",
    "Thank you for being so understanding and caring.",
    "Thank you for being my biggest supporter.",
    "I really appreciate you so much.",
];

export default function Letter() {
    return (
        <section className="min-h-screen py-32 px-6 max-w-3xl mx-auto space-y-40">
            {/* Intro */}
            <div className="text-center space-y-12">
                <TypewriterText text={paragraphs[0]} className="font-handwriting text-6xl md:text-8xl text-rose-300 drop-shadow-[0_0_15px_rgba(253,164,175,0.4)]" delay={0.5} />
                <TypewriterText text={paragraphs[1]} className="font-handwriting text-4xl md:text-5xl text-rose-100 leading-normal" delay={2} />
            </div>

            {/* Main Content - No Cards, just floating text */}
            <div className="space-y-32">
                {paragraphs.slice(2, 7).map((text, i) => (
                    <FadeInText key={i} text={text} />
                ))}
            </div>

            {/* Gratitude - Simple list */}
            <div className="space-y-12 py-20 border-l-2 border-rose-500/20 pl-8 md:pl-16">
                {paragraphs.slice(7).map((text, i) => (
                    <motion.div
                        key={`gratitude-${i}`}
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, delay: i * 0.2 }}
                        viewport={{ once: true, margin: "-10%" }}
                        className="font-serif text-2xl md:text-4xl text-rose-100 italic"
                    >
                        {text}
                    </motion.div>
                ))}
            </div>

            <LastNote />
        </section>
    );
}

function TypewriterText({ text, className, delay = 0 }) {
    // Split into words for "one by one" feeling but smoother than characters
    const words = text.split(" ");

    return (
        <motion.div
            className={`flex flex-wrap justify-center gap-x-3 gap-y-2 ${className}`}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-20%" }}
            variants={{
                visible: { transition: { staggerChildren: 0.15, delayChildren: delay } },
                hidden: {}
            }}
        >
            {words.map((word, i) => (
                <motion.span
                    key={i}
                    variants={{
                        hidden: { opacity: 0, y: 10, filter: "blur(8px)" },
                        visible: { opacity: 1, y: 0, filter: "blur(0px)" }
                    }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    {word}
                </motion.span>
            ))}
        </motion.div>
    );
}

function FadeInText({ text }) {
    return (
        <motion.p
            initial={{ opacity: 0, filter: "blur(10px)", scale: 0.95 }}
            whileInView={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="font-serif text-2xl md:text-4xl text-rose-50 text-center leading-loose tracking-wide"
        >
            {text}
        </motion.p>
    );
}

function LastNote() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={() => {
                confetti({
                    particleCount: 200,
                    spread: 120,
                    origin: { y: 0.5 },
                    colors: ['#f43f5e', '#fda4af', '#ffffff']
                });
                return { opacity: 1 };
            }}
            viewport={{ once: true }}
            transition={{ duration: 2 }}
            className="text-center pt-40 pb-60 cursor-pointer"
            onClick={() => {
                confetti({
                    particleCount: 150,
                    spread: 100,
                    origin: { y: 0.6 },
                    colors: ['#f43f5e', '#fda4af', '#ffffff']
                });
            }}
        >
            <h2 className="text-7xl md:text-[9rem] font-handwriting text-rose-500 mb-8 drop-shadow-[0_0_30px_rgba(244,63,94,0.4)] animate-pulse-slow">
                I Love You So Much
            </h2>
            <div className="text-rose-300 text-xl font-sans tracking-[0.3em] uppercase opacity-80">Yours, always</div>
        </motion.div>
    );
}
