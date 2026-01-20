'use client';

import { motion } from 'framer-motion';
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
            style={{
                backgroundImage: 'url(/images/forest-bg.png)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
            }}
        >
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/50" />

            {/* Main Muke with Frame */}
            <motion.div
                animate={{
                    y: [0, -30, 0],
                }}
                transition={{
                    duration: 1,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="relative z-10 logo-frame"
            >
                <Image
                    src="/images/muke-logo.png"
                    alt="Muke Loading"
                    width={180}
                    height={180}
                    className="drop-shadow-2xl rounded-full"
                    priority
                />
            </motion.div>

            {/* Loading Text */}
            <motion.h1
                className="loading-text mt-8 relative z-10"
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
                className="text-muke-tan text-xl mt-4 font-bold relative z-10"
            >
                {loadingText}
            </motion.p>

            {/* Progress Bar */}
            <div className="loading-bar mt-6 relative z-10">
                <motion.div
                    className="loading-bar-fill"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.3 }}
                />
            </div>

            {/* Progress Percentage */}
            <motion.p
                className="text-muke-gold text-lg mt-2 font-bold relative z-10"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1, repeat: Infinity }}
            >
                {Math.round(progress)}%
            </motion.p>
        </motion.div>
    );
}
