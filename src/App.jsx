import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Hero from "./components/Hero";
import Letter from "./components/Letter";
import Footer from "./components/Footer";
import Background from "./components/Background";
import { Question } from "./components/Question";
import { GiftBox } from "./components/GiftBox";

function App() {
  /* Stage 0: Loading -> Stage 1: Hero -> Stage 2: Question -> Stage 3: Letter -> Stage 4: GiftBox */
  const [stage, setStage] = useState(0);

  useEffect(() => {
    // Simulate initial load
    const timer = setTimeout(() => setStage(1), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden text-rose-50 font-sans selection:bg-rose-500/30 flex flex-col items-center">
      <Background />

      <main className="relative z-10 w-full min-h-screen flex flex-col items-center justify-center">
        {/* Stage 1: Hero */}
        {stage === 1 && (
          <motion.div exit={{ opacity: 0 }} className="flex flex-col items-center justify-center h-full space-y-8">
            <Hero />

            {/* Cute GIF */}
            <div className="w-full flex justify-center">
              <img
                src="https://media.tenor.com/bK1q48mG6uEAAAAi/mocha-bear.gif"
                alt="Cute Bear"
                className="w-48 h-48 opacity-90 drop-shadow-2xl mb-4"
              />
            </div>

            <div className="pb-40">
              <button
                onClick={() => setStage(2)}
                className="bg-white/5 hover:bg-white/10 border border-rose-200/20 px-10 py-4 rounded-full text-rose-100 font-handwriting text-3xl animate-pulse cursor-pointer transition-all hover:scale-105"
              >
                Tap to Start ❤️
              </button>
            </div>
          </motion.div>
        )}

        {/* Stage 2: Question (Interactive) */}
        {stage === 2 && (
          <div className="flex flex-col items-center gap-8">
            <img
              src="https://media.tenor.com/2a9E6y-wAFAAAAAi/happy-cat-cat.gif"
              alt="Happy Cat"
              className="w-40 h-40 rounded-full border-4 border-rose-200/20"
            />
            <Question onComplete={() => setStage(3)} />
          </div>
        )}

        {/* Stage 3: Letter (One by one) */}
        {stage === 3 && (
          <div className="min-h-screen flex flex-col items-center justify-center w-full">
            <Letter />
            <div className="pb-40 pt-20">
              <button
                onClick={() => setStage(4)}
                className="bg-rose-600 hover:bg-rose-700 px-12 py-5 rounded-full text-white font-bold text-xl shadow-2xl transition-all hover:shadow-rose-500/50 hover:-translate-y-1 block mx-auto"
              >
                One Final Surprise... 👇
              </button>
            </div>
          </div>
        )}

        {/* Stage 4: GiftBox */}
        {stage === 4 && (
          <GiftBox onOpen={() => alert("Happy New Year Saira! I love you! ❤️")} />
        )}

      </main>
    </div>
  );
}

export default App;
