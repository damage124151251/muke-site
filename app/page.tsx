'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import LoadingScreen from '@/components/LoadingScreen';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Story from '@/components/Story';
import Gallery from '@/components/Gallery';
import Customizer from '@/components/Customizer';
import Footer from '@/components/Footer';

export default function Home() {
    const [loading, setLoading] = useState(true);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return null;
    }

    return (
        <>
            <AnimatePresence mode="wait">
                {loading && (
                    <LoadingScreen onComplete={() => setLoading(false)} />
                )}
            </AnimatePresence>

            {!loading && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    <Navbar />

                    <main className="relative">
                        {/* Hero Section */}
                        <Hero />

                        {/* Divider */}
                        <div className="relative h-32 overflow-hidden">
                            <svg
                                viewBox="0 0 1200 120"
                                preserveAspectRatio="none"
                                className="absolute bottom-0 w-full h-full"
                            >
                                <path
                                    d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
                                    opacity=".25"
                                    className="fill-muke-brown/20"
                                />
                                <path
                                    d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
                                    opacity=".5"
                                    className="fill-muke-jungle/30"
                                />
                                <path
                                    d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
                                    className="fill-muke-dark/50"
                                />
                            </svg>
                        </div>

                        {/* Story Section */}
                        <Story />

                        {/* Wave Divider */}
                        <div className="relative h-24">
                            <motion.div
                                className="absolute inset-0 flex justify-center items-center"
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                <span className="text-6xl">🍌</span>
                            </motion.div>
                        </div>

                        {/* Gallery Section */}
                        <Gallery />

                        {/* Monkey Divider */}
                        <div className="relative h-32 flex items-center justify-center gap-4">
                            {['🐵', '🙈', '🙉', '🙊', '🐵'].map((emoji, i) => (
                                <motion.span
                                    key={i}
                                    className="text-4xl md:text-6xl"
                                    animate={{
                                        y: [0, -20, 0],
                                        rotate: [-10, 10, -10],
                                    }}
                                    transition={{
                                        duration: 1.5,
                                        repeat: Infinity,
                                        delay: i * 0.2,
                                    }}
                                >
                                    {emoji}
                                </motion.span>
                            ))}
                        </div>

                        {/* Customizer Section */}
                        <Customizer />

                        {/* Call to Action */}
                        <motion.section
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            className="py-20 px-4 text-center"
                        >
                            <div className="max-w-4xl mx-auto glass p-12 rounded-3xl">
                                <motion.h2
                                    className="muke-title text-4xl md:text-6xl mb-6"
                                    animate={{ scale: [1, 1.02, 1] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                >
                                    🍌 Join the Muke Movement 🍌
                                </motion.h2>
                                <p className="text-muke-tan text-xl mb-8">
                                    Embrace the chaos. Be a Muke. Spread the joy.
                                    <br />
                                    The jungle is waiting for you!
                                </p>
                                <motion.a
                                    href="#home"
                                    className="banana-btn inline-block"
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    🐵 Back to Top
                                </motion.a>
                            </div>
                        </motion.section>
                    </main>

                    <Footer />
                </motion.div>
            )}
        </>
    );
}
