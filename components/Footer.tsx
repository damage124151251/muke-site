'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Footer() {
    return (
        <footer className="relative py-16 px-4 border-t border-muke-brown/30">
            {/* Background Decoration */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(5)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute text-4xl opacity-10"
                        animate={{
                            y: [0, -20, 0],
                            rotate: [0, 360],
                        }}
                        transition={{
                            duration: 5 + i,
                            repeat: Infinity,
                            delay: i * 0.5,
                        }}
                        style={{
                            left: `${20 + i * 15}%`,
                            top: `${30 + (i % 2) * 30}%`,
                        }}
                    >
                        🍌
                    </motion.div>
                ))}
            </div>

            <div className="max-w-6xl mx-auto relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                    {/* Brand */}
                    <div className="text-center md:text-left">
                        <motion.div
                            className="flex items-center gap-3 justify-center md:justify-start mb-4"
                            whileHover={{ scale: 1.05 }}
                        >
                            <Image
                                src="/images/muke-logo.png"
                                alt="Muke"
                                width={60}
                                height={60}
                                className="rounded-full"
                            />
                            <span className="muke-title text-3xl">MUKE</span>
                        </motion.div>
                        <p className="text-muke-tan">
                            The most legendary monkey on the internet.
                            <br />
                            OOH OOH AH AH! 🍌
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="text-center">
                        <h3 className="muke-title text-xl mb-4 text-muke-gold">Quick Links</h3>
                        <div className="flex flex-col gap-2">
                            {['Home', 'Story', 'Gallery', 'Customize'].map((link) => (
                                <motion.a
                                    key={link}
                                    href={`#${link.toLowerCase()}`}
                                    className="text-muke-tan hover:text-muke-gold transition-colors"
                                    whileHover={{ x: 5 }}
                                >
                                    {link}
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Fun Facts */}
                    <div className="text-center md:text-right">
                        <h3 className="muke-title text-xl mb-4 text-muke-gold">Muke Facts</h3>
                        <div className="space-y-2 text-muke-tan">
                            <p>🍌 Favorite food: Bananas (duh)</p>
                            <p>🎵 Favorite song: Monkey Business</p>
                            <p>💪 Superpower: Chaos creation</p>
                            <p>🏠 Home: The Digital Jungle</p>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-muke-brown/30 pt-8">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-muke-tan/60 text-sm">
                            © {new Date().getFullYear()} MUKE. All rights reserved. Made with 🍌 and chaos.
                        </p>

                        {/* Fun Message */}
                        <motion.p
                            className="text-muke-gold text-sm"
                            animate={{ scale: [1, 1.05, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            Be a Muke. Embrace the chaos. 🐵
                        </motion.p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
