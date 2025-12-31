import { motion } from "framer-motion";

export function GlassCard({ children, className = "" }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8 }}
            className={`
                relative overflow-hidden
                bg-white/5 backdrop-blur-xl border border-white/10
                shadow-[0_8px_32px_0_rgba(255,100,100,0.1)]
                rounded-2xl p-8 md:p-12
                ${className}
            `}
        >
            {/* Shimmer effect */}
            <div className="absolute inset-0 z-0 bg-gradient-to-tr from-rose-500/10 via-transparent to-purple-500/10 pointer-events-none" />

            {/* Content */}
            <div className="relative z-10">
                {children}
            </div>
        </motion.div>
    );
}
