'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { useRef } from 'react';

export default function Hero() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);

    return (
        <section
            id="home"
            ref={ref}
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
            {/* Animated Background Elements */}
            <div className="absolute inset-0 pointer-events-none">
                {/* Floating Bananas */}
                {[...Array(15)].map((_, i) => (
                    <motion.div
                        key={`banana-${i}`}
                        className="absolute text-4xl md:text-6xl"
                        initial={{ opacity: 0 }}
                        animate={{
                            opacity: [0.2, 0.5, 0.2],
                            y: [0, -50, 0],
                            rotate: [0, 360],
                            x: [0, Math.sin(i) * 30, 0],
                        }}
                        transition={{
                            duration: 5 + i,
                            repeat: Infinity,
                            delay: i * 0.3,
                        }}
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                    >
                        🍌
                    </motion.div>
                ))}

                {/* Floating Leaves */}
                {[...Array(10)].map((_, i) => (
                    <motion.div
                        key={`leaf-${i}`}
                        className="floating-leaf"
                        animate={{
                            y: [0, -100, 0],
                            x: [0, Math.cos(i) * 50, 0],
                            rotate: [0, 180, 360],
                        }}
                        transition={{
                            duration: 8 + i * 2,
                            repeat: Infinity,
                            delay: i * 0.5,
                        }}
                        style={{
                            left: `${5 + i * 10}%`,
                            top: `${Math.random() * 80}%`,
                        }}
                    />
                ))}
            </div>

            {/* Main Content */}
            <motion.div
                style={{ y, opacity, scale }}
                className="relative z-10 text-center px-4"
            >
                {/* Muke Image */}
                <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{
                        type: "spring",
                        stiffness: 200,
                        damping: 15,
                        delay: 0.5
                    }}
                    className="relative inline-block mb-8"
                >
                    <motion.div
                        animate={{
                            y: [0, -20, 0],
                            rotate: [-3, 3, -3],
                        }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    >
                        <Image
                            src="/images/muke-logo.png"
                            alt="Muke"
                            width={300}
                            height={300}
                            className="drop-shadow-2xl"
                            priority
                        />
                    </motion.div>

                    {/* Glow Ring */}
                    <motion.div
                        className="absolute inset-0 rounded-full -z-10"
                        animate={{
                            boxShadow: [
                                '0 0 30px rgba(212, 168, 83, 0.3)',
                                '0 0 80px rgba(212, 168, 83, 0.6)',
                                '0 0 30px rgba(212, 168, 83, 0.3)',
                            ],
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />
                </motion.div>

                {/* Title */}
                <motion.h1
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                    className="muke-title text-6xl md:text-9xl mb-4"
                >
                    MUKE
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 0.8 }}
                    className="muke-subtitle text-xl md:text-3xl mb-8 max-w-2xl mx-auto"
                >
                    The most chaotic monkey in the jungle!
                    <br />
                    <span className="text-muke-gold">OOH OOH AH AH!</span>
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2, duration: 0.8 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center"
                >
                    <motion.a
                        href="#story"
                        className="banana-btn"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        🍌 Meet Muke
                    </motion.a>
                    <motion.a
                        href="#customize"
                        className="banana-btn bg-gradient-to-r from-muke-brown to-muke-jungle"
                        style={{ background: 'linear-gradient(135deg, #6B5344 0%, #2d4a3e 100%)' }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        🎨 Customize
                    </motion.a>
                </motion.div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="text-muke-gold text-4xl"
                >
                    ⬇️
                </motion.div>
            </motion.div>
        </section>
    );
}
