'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { useRef } from 'react';

const storyChapters = [
    {
        title: "The Beginning",
        text: "Deep in the heart of the digital jungle, a legendary monkey was born. His name? MUKE. From day one, he was different - louder, funnier, and way more chaotic than any other monkey.",
        image: "/images/muke-thinking.png",
        emoji: "🌴"
    },
    {
        title: "The Discovery",
        text: "One day, Muke discovered the ancient art of showing teeth. Not just any teeth - the most magnificent, intimidating, hilarious teeth the jungle had ever seen. It became his signature move.",
        image: "/images/muke-logo.png",
        emoji: "😬"
    },
    {
        title: "The Dance",
        text: "Muke's energy was uncontainable. He developed the legendary 'Muke Dance' - a chaotic mix of arm waving, jumping, and pure monkey madness that spread across the entire jungle.",
        image: "/images/muke-dancing.png",
        emoji: "💃"
    },
    {
        title: "The Squad",
        text: "Word of Muke spread far and wide. Soon, other monkeys joined his crew. Together, they formed the most elite, banana-loving squad in all the land.",
        image: "/images/muke-trio.png",
        emoji: "🐒"
    },
    {
        title: "The Legend",
        text: "Now, Muke's legend lives on. Every time someone eats a banana, waves their arms wildly, or makes monkey noises at 3 AM - that's the spirit of Muke living on.",
        image: "/images/muke-waving.png",
        emoji: "👑"
    }
];

export default function Story() {
    const containerRef = useRef(null);

    return (
        <section id="story" className="py-20 px-4 relative" ref={containerRef}>
            {/* Section Title */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16"
            >
                <h2 className="muke-title text-5xl md:text-7xl mb-4">
                    📜 The Legend of Muke
                </h2>
                <p className="muke-subtitle text-xl md:text-2xl max-w-2xl mx-auto">
                    Every legend has a beginning. This is Muke's story...
                </p>
            </motion.div>

            {/* Story Chapters */}
            <div className="max-w-6xl mx-auto space-y-20">
                {storyChapters.map((chapter, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className={`flex flex-col ${
                            index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                        } items-center gap-8 md:gap-16`}
                    >
                        {/* Image */}
                        <motion.div
                            className="flex-1 relative"
                            whileHover={{ scale: 1.05, rotate: index % 2 === 0 ? 3 : -3 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <div className="relative">
                                <Image
                                    src={chapter.image}
                                    alt={chapter.title}
                                    width={400}
                                    height={400}
                                    className="rounded-3xl shadow-2xl mx-auto"
                                />
                                {/* Glow */}
                                <motion.div
                                    className="absolute inset-0 rounded-3xl -z-10"
                                    animate={{
                                        boxShadow: [
                                            '0 0 20px rgba(212, 168, 83, 0.2)',
                                            '0 0 40px rgba(212, 168, 83, 0.4)',
                                            '0 0 20px rgba(212, 168, 83, 0.2)',
                                        ],
                                    }}
                                    transition={{ duration: 3, repeat: Infinity }}
                                />
                            </div>

                            {/* Chapter Number */}
                            <motion.div
                                className="absolute -top-4 -left-4 w-16 h-16 bg-muke-gold rounded-full flex items-center justify-center text-muke-dark font-bold text-2xl shadow-lg"
                                animate={{ rotate: [0, 10, -10, 0] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                {index + 1}
                            </motion.div>
                        </motion.div>

                        {/* Text Content */}
                        <motion.div
                            className="flex-1 story-card"
                            whileHover={{ scale: 1.02 }}
                        >
                            <div className="relative z-10">
                                <span className="text-5xl mb-4 block">{chapter.emoji}</span>
                                <h3 className="muke-title text-3xl md:text-4xl mb-4">
                                    {chapter.title}
                                </h3>
                                <p className="text-muke-tan text-lg md:text-xl leading-relaxed">
                                    {chapter.text}
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>
                ))}
            </div>

            {/* End Quote */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-center mt-20"
            >
                <div className="story-card max-w-3xl mx-auto">
                    <p className="muke-title text-3xl md:text-4xl relative z-10">
                        "In a world full of ordinary animals,
                        <br />
                        <span className="text-muke-gold">be a MUKE.</span>"
                    </p>
                    <p className="text-muke-tan mt-4 text-xl relative z-10">- Ancient Jungle Wisdom</p>
                </div>
            </motion.div>
        </section>
    );
}
