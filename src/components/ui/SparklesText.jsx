import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

const Sparkle = ({ id, x, y, color, delay, scale, lifespan }) => {
    return (
        <motion.span
            key={id}
            className="absolute inline-block rounded-full bg-current pointer-events-none z-10 block"
            initial={{ opacity: 0, scale: 0 }}
            animate={{
                opacity: [0, 1, 0],
                scale: [0, scale, 0],
                rotate: [0, 180],
            }}
            transition={{ duration: 0.8, delay, ease: "easeInOut" }}
            style={{
                left: x,
                top: y,
                color,
                width: `${lifespan}px`,
                height: `${lifespan}px`,
            }}
        >
            <svg
                className="w-full h-full"
                viewBox="0 0 16 16"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path d="M8 0L9.79152 6.20848L16 8L9.79152 9.79152L8 16L6.20848 9.79152L0 8L6.20848 6.20848L8 0Z" />
            </svg>
        </motion.span>
    );
};

export default function SparklesText({
    children,
    colors = { first: "#fb7185", second: "#f43f5e" },
    className,
    sparklesCount = 10,
    ...props
}) {
    const [sparkles, setSparkles] = useState([]);

    useEffect(() => {
        const generateStar = () => {
            const starX = `${Math.random() * 100}%`;
            const starY = `${Math.random() * 100}%`;
            const color = Math.random() > 0.5 ? colors.first : colors.second;
            const delay = Math.random() * 0.5;
            const scale = Math.random() * 0.6 + 0.4;
            const lifespan = Math.random() * 10 + 10;
            const id = `${starX}-${starY}-${Date.now()}`;
            return { id, x: starX, y: starY, color, delay, scale, lifespan };
        };

        const initializeStars = () => {
            const newSparkles = Array.from({ length: sparklesCount }, generateStar);
            setSparkles(newSparkles);
        };

        const interval = setInterval(() => {
            setSparkles((current) => {
                const newStar = generateStar();
                return [...current.slice(1), newStar];
            });
        }, 600);

        initializeStars();
        return () => clearInterval(interval);
    }, [colors.first, colors.second, sparklesCount]);

    return (
        <div className={cn("relative inline-block", className)} {...props}>
            {sparkles.map((sparkle) => (
                <Sparkle key={sparkle.id} {...sparkle} />
            ))}
            <span className="relative z-10">{children}</span>
        </div>
    );
}
