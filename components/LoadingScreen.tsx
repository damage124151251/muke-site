'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useEffect, useState } from 'react';

interface LoadingScreenProps {
    onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
    const [progress, setProgress] = useState(0);
    const [loadingText, setLoadingText] = useState('Waking up Muke...');

    const loadingMessages = [
        'Waking up Muke...',
        'Gathering bananas...',
        'Swinging through vines...',
        'Preparing chaos...',
        'Almost ready...',
        'OOH OOH AH AH!'
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress(prev => {
                const newProgress = prev + Math.random() * 15 + 5;

                const messageIndex = Math.min(
                    Math.floor((newProgress / 100) * loadingMessages.length),
                    loadingMessages.length - 1
                );
                setLoadingText(loadingMessages[messageIndex]);

                if (newProgress >= 100) {
                    clearInterval(interval);
                    setTimeout(onComplete, 500);
                    return 100;
                }
                return newProgress;
            });
        }, 300);

        return () => clearInterval(interval);
    }, [onComplete]);

    return (
        <motion.div
            className="loading-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.5 }}
        >
            {/* Floating Bananas */}
            {[...Array(8)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute text-4xl"
                    initial={{ opacity: 0 }}
                    animate={{
                        opacity: [0.3, 0.6, 0.3],
                        y: [0, -30, 0],
                        x: [0, Math.sin(i) * 20, 0],
                        rotate: [0, 360],
                    }}
                    transition={{
                        duration: 3 + i * 0.5,
                        repeat: Infinity,
                        delay: i * 0.2,
                    }}
                    style={{
                        left: `${10 + i * 12}%`,
                        top: `${20 + (i % 3) * 25}%`,
                    }}
                >
                    🍌
                </motion.div>
            ))}

            {/* Main Muke */}
            <motion.div
                animate={{
                    y: [0, -30, 0],
                    rotate: [-5, 5, -5],
                }}
                transition={{
                    duration: 1,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="relative"
            >
                <Image
                    src="/images/muke-logo.png"
                    alt="Muke Loading"
                    width={200}
                    height={200}
                    className="drop-shadow-2xl"
                    priority
                />

                {/* Glow effect */}
                <motion.div
                    className="absolute inset-0 rounded-full"
                    animate={{
                        boxShadow: [
                            '0 0 20px rgba(212, 168, 83, 0.3)',
                            '0 0 60px rgba(212, 168, 83, 0.6)',
                            '0 0 20px rgba(212, 168, 83, 0.3)',
                        ],
                    }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                />
            </motion.div>

            {/* Loading Text */}
            <motion.h1
                className="loading-text mt-8"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
            >
                MUKE
            </motion.h1>

            {/* Status Text */}
            <motion.p
                key={loadingText}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-muke-tan text-xl mt-4 font-bold"
            >
                {loadingText}
            </motion.p>

            {/* Progress Bar */}
            <div className="loading-bar mt-6">
                <motion.div
                    className="loading-bar-fill"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.3 }}
                />
            </div>

            {/* Progress Percentage */}
            <motion.p
                className="text-muke-gold text-lg mt-2 font-bold"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1, repeat: Infinity }}
            >
                {Math.round(progress)}%
            </motion.p>
        </motion.div>
    );
}
