import { motion } from "framer-motion";

const animationVariants = {
    fadeIn: {
        container: {
            hidden: { opacity: 0 },
            show: {
                opacity: 1,
                transition: {
                    staggerChildren: 0.05,
                },
            },
            exit: {
                transition: { staggerChildren: 0.05, staggerDirection: -1 },
            },
        },
        item: {
            hidden: { opacity: 0 },
            show: { opacity: 1 },
            exit: { opacity: 0 },
        },
    },
    blurIn: {
        container: {
            hidden: { opacity: 0 },
            show: {
                opacity: 1,
                transition: {
                    staggerChildren: 0.05,
                },
            },
            exit: {
                transition: { staggerChildren: 0.05, staggerDirection: -1 },
            },
        },
        item: {
            hidden: { opacity: 0, filter: "blur(10px)" },
            show: { opacity: 1, filter: "blur(0px)" },
            exit: { opacity: 0, filter: "blur(10px)" },
        },
    },
    blurInUp: {
        container: {
            hidden: { opacity: 0 },
            show: {
                opacity: 1,
                transition: {
                    staggerChildren: 0.05,
                },
            },
            exit: {
                transition: { staggerChildren: 0.05, staggerDirection: -1 },
            },
        },
        item: {
            hidden: { opacity: 0, filter: "blur(10px)", y: 20 },
            show: { opacity: 1, filter: "blur(0px)", y: 0 },
            exit: { opacity: 0, filter: "blur(10px)", y: 20 },
        },
    },
    blurInDown: {
        container: {
            hidden: { opacity: 0 },
            show: {
                opacity: 1,
                transition: {
                    staggerChildren: 0.05,
                },
            },
            exit: {
                transition: { staggerChildren: 0.05, staggerDirection: -1 },
            },
        },
        item: {
            hidden: { opacity: 0, filter: "blur(10px)", y: -20 },
            show: { opacity: 1, filter: "blur(0px)", y: 0 },
            exit: { opacity: 0, filter: "blur(10px)", y: -20 },
        },
    },
    slideUp: {
        container: {
            hidden: { opacity: 0 },
            show: {
                opacity: 1,
                transition: {
                    staggerChildren: 0.05,
                },
            },
            exit: {
                transition: { staggerChildren: 0.05, staggerDirection: -1 },
            },
        },
        item: {
            hidden: { opacity: 0, y: 20 },
            show: { opacity: 1, y: 0 },
            exit: { opacity: 0, y: 20 },
        },
    },
    slideDown: {
        container: {
            hidden: { opacity: 0 },
            show: {
                opacity: 1,
                transition: {
                    staggerChildren: 0.05,
                },
            },
            exit: {
                transition: { staggerChildren: 0.05, staggerDirection: -1 },
            },
        },
        item: {
            hidden: { opacity: 0, y: -20 },
            show: { opacity: 1, y: 0 },
            exit: { opacity: 0, y: -20 },
        },
    },
    slideLeft: {
        container: {
            hidden: { opacity: 0 },
            show: {
                opacity: 1,
                transition: {
                    staggerChildren: 0.05,
                },
            },
            exit: {
                transition: { staggerChildren: 0.05, staggerDirection: -1 },
            },
        },
        item: {
            hidden: { opacity: 0, x: 20 },
            show: { opacity: 1, x: 0 },
            exit: { opacity: 0, x: 20 },
        },
    },
    slideRight: {
        container: {
            hidden: { opacity: 0 },
            show: {
                opacity: 1,
                transition: {
                    staggerChildren: 0.05,
                },
            },
            exit: {
                transition: { staggerChildren: 0.05, staggerDirection: -1 },
            },
        },
        item: {
            hidden: { opacity: 0, x: -20 },
            show: { opacity: 1, x: 0 },
            exit: { opacity: 0, x: -20 },
        },
    },
    scaleUp: {
        container: {
            hidden: { opacity: 0 },
            show: {
                opacity: 1,
                transition: {
                    staggerChildren: 0.05,
                },
            },
            exit: {
                transition: { staggerChildren: 0.05, staggerDirection: -1 },
            },
        },
        item: {
            hidden: { opacity: 0, scale: 0.5 },
            show: { opacity: 1, scale: 1 },
            exit: { opacity: 0, scale: 0.5 },
        },
    },
    scaleDown: {
        container: {
            hidden: { opacity: 0 },
            show: {
                opacity: 1,
                transition: {
                    staggerChildren: 0.05,
                },
            },
            exit: {
                transition: { staggerChildren: 0.05, staggerDirection: -1 },
            },
        },
        item: {
            hidden: { opacity: 0, scale: 1.5 },
            show: { opacity: 1, scale: 1 },
            exit: { opacity: 0, scale: 1.5 },
        },
    },
};

export function TextAnimate({
    children,
    delay = 0,
    duration = 0.3,
    className,
    segmentClassName,
    as: Component = "p",
    startOnView = true,
    type = "word", // "text", "word", "character", "line" (simplified to character/word for now)
    animation = "fadeIn",
    ...props
}) {
    const MotionComponent = motion.create(Component);

    // Simplified logic: strict character or word splitting
    // For "character", we split by char. For "word", split by space.

    // Note: Detailed "line" splitting logic omitted for simplicity in this swift implementation
    const segments = type === "character"
        ? children.split("")
        : children.split(" ");

    const variants = animationVariants[animation];

    return (
        <MotionComponent
            initial="hidden"
            whileInView={startOnView ? "show" : undefined}
            animate={!startOnView ? "show" : undefined}
            viewport={{ once: true }}
            variants={variants.container}
            className={className}
            {...props}
        >
            {segments.map((segment, i) => (
                <motion.span
                    key={`${i}-${segment}`}
                    variants={variants.item}
                    transition={{ duration, delay: i * 0.03 + delay }} // Staggering
                    className={`inline-block ${type === "word" ? "mr-[0.25em]" : ""} ${segmentClassName}`}
                >
                    {segment === " " ? "\u00A0" : segment}
                </motion.span>
            ))}
        </MotionComponent>
    );
}
