'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState, useEffect } from 'react';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { href: '#home', label: 'Home' },
        { href: '#story', label: 'Story' },
        { href: '#gallery', label: 'Gallery' },
        { href: '#customize', label: 'Customize' },
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                scrolled ? 'glass-dark py-2' : 'py-4'
            }`}
        >
            <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
                {/* Logo with Frame */}
                <motion.a
                    href="#home"
                    className="flex items-center gap-3"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <div className="logo-frame" style={{ padding: '3px', border: '3px solid #d4a853' }}>
                        <Image
                            src="/images/muke-logo.png"
                            alt="Muke"
                            width={40}
                            height={40}
                            className="rounded-full"
                        />
                    </div>
                    <span className="muke-title text-2xl">MUKE</span>
                </motion.a>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link, i) => (
                        <motion.a
                            key={link.href}
                            href={link.href}
                            className="text-muke-tan hover:text-muke-gold transition-colors font-bold text-lg"
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 + i * 0.1 }}
                            whileHover={{ scale: 1.1, y: -2 }}
                        >
                            {link.label}
                        </motion.a>
                    ))}
                </div>

                {/* Mobile Menu Button */}
                <motion.button
                    className="md:hidden text-muke-gold text-3xl"
                    onClick={() => setMenuOpen(!menuOpen)}
                    whileTap={{ scale: 0.9 }}
                >
                    {menuOpen ? 'X' : '='}
                </motion.button>
            </div>

            {/* Mobile Menu */}
            <motion.div
                initial={false}
                animate={{
                    height: menuOpen ? 'auto' : 0,
                    opacity: menuOpen ? 1 : 0,
                }}
                className="md:hidden overflow-hidden glass-dark mt-2 mx-4 rounded-xl"
            >
                <div className="p-4 flex flex-col gap-4">
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-muke-tan hover:text-muke-gold transition-colors font-bold text-lg text-center py-2"
                            onClick={() => setMenuOpen(false)}
                        >
                            {link.label}
                        </a>
                    ))}
                </div>
            </motion.div>
        </motion.nav>
    );
}
