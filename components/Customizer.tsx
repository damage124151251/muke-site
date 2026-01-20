'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState, useRef } from 'react';

const accessories = {
    hats: [
        { id: 'none', name: 'None', emoji: '❌' },
        { id: 'crown', name: 'Crown', emoji: '👑', style: { top: '-15%', left: '50%', transform: 'translateX(-50%)', fontSize: '80px' } },
        { id: 'cap', name: 'Cap', emoji: '🧢', style: { top: '-10%', left: '50%', transform: 'translateX(-50%) rotate(-15deg)', fontSize: '70px' } },
        { id: 'tophat', name: 'Top Hat', emoji: '🎩', style: { top: '-18%', left: '50%', transform: 'translateX(-50%)', fontSize: '75px' } },
        { id: 'party', name: 'Party Hat', emoji: '🎉', style: { top: '-12%', left: '55%', transform: 'translateX(-50%) rotate(15deg)', fontSize: '65px' } },
    ],
    glasses: [
        { id: 'none', name: 'None', emoji: '❌' },
        { id: 'cool', name: 'Cool', emoji: '😎', style: { top: '22%', left: '50%', transform: 'translateX(-50%)', fontSize: '60px' } },
        { id: 'nerd', name: 'Nerd', emoji: '🤓', style: { top: '22%', left: '50%', transform: 'translateX(-50%)', fontSize: '60px' } },
        { id: 'star', name: 'Star', emoji: '🤩', style: { top: '22%', left: '50%', transform: 'translateX(-50%)', fontSize: '60px' } },
    ],
    items: [
        { id: 'none', name: 'None', emoji: '❌' },
        { id: 'banana', name: 'Banana', emoji: '🍌', style: { top: '60%', left: '80%', fontSize: '60px', transform: 'rotate(30deg)' } },
        { id: 'sword', name: 'Sword', emoji: '⚔️', style: { top: '50%', left: '85%', fontSize: '55px', transform: 'rotate(-30deg)' } },
        { id: 'mic', name: 'Microphone', emoji: '🎤', style: { top: '55%', left: '82%', fontSize: '50px' } },
        { id: 'money', name: 'Money', emoji: '💰', style: { top: '65%', left: '78%', fontSize: '55px' } },
    ],
    backgrounds: [
        { id: 'jungle', name: 'Jungle', gradient: 'linear-gradient(135deg, #2d4a3e 0%, #1a3a2a 100%)' },
        { id: 'sunset', name: 'Sunset', gradient: 'linear-gradient(135deg, #ff6b6b 0%, #feca57 100%)' },
        { id: 'night', name: 'Night', gradient: 'linear-gradient(135deg, #2c3e50 0%, #1a1a2e 100%)' },
        { id: 'party', name: 'Party', gradient: 'linear-gradient(135deg, #a855f7 0%, #ec4899 50%, #f97316 100%)' },
        { id: 'gold', name: 'Gold', gradient: 'linear-gradient(135deg, #d4a853 0%, #6B5344 100%)' },
        { id: 'sky', name: 'Sky', gradient: 'linear-gradient(135deg, #87CEEB 0%, #98FB98 50%, #DEB887 100%)' },
    ]
};

export default function Customizer() {
    const [selectedHat, setSelectedHat] = useState('none');
    const [selectedGlasses, setSelectedGlasses] = useState('none');
    const [selectedItem, setSelectedItem] = useState('none');
    const [selectedBg, setSelectedBg] = useState('jungle');
    const [isAnimating, setIsAnimating] = useState(true);
    const canvasRef = useRef<HTMLDivElement>(null);

    const currentHat = accessories.hats.find(h => h.id === selectedHat);
    const currentGlasses = accessories.glasses.find(g => g.id === selectedGlasses);
    const currentItem = accessories.items.find(i => i.id === selectedItem);
    const currentBg = accessories.backgrounds.find(b => b.id === selectedBg);

    const randomize = () => {
        const randomHat = accessories.hats[Math.floor(Math.random() * accessories.hats.length)];
        const randomGlasses = accessories.glasses[Math.floor(Math.random() * accessories.glasses.length)];
        const randomItem = accessories.items[Math.floor(Math.random() * accessories.items.length)];
        const randomBg = accessories.backgrounds[Math.floor(Math.random() * accessories.backgrounds.length)];

        setSelectedHat(randomHat.id);
        setSelectedGlasses(randomGlasses.id);
        setSelectedItem(randomItem.id);
        setSelectedBg(randomBg.id);
    };

    const reset = () => {
        setSelectedHat('none');
        setSelectedGlasses('none');
        setSelectedItem('none');
        setSelectedBg('jungle');
    };

    return (
        <section id="customize" className="py-20 px-4 relative">
            {/* Section Title */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16"
            >
                <h2 className="muke-title text-5xl md:text-7xl mb-4">
                    🎨 Customize Muke
                </h2>
                <p className="muke-subtitle text-xl md:text-2xl max-w-2xl mx-auto">
                    Make your own unique Muke! Add accessories and pick a vibe.
                </p>
            </motion.div>

            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Preview Canvas */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative"
                >
                    <div
                        ref={canvasRef}
                        className="customizer-canvas aspect-square relative overflow-hidden"
                        style={{ background: currentBg?.gradient }}
                    >
                        {/* Floating particles */}
                        {[...Array(10)].map((_, i) => (
                            <motion.div
                                key={i}
                                className="absolute w-3 h-3 rounded-full bg-white/20"
                                animate={{
                                    y: [0, -100, 0],
                                    x: [0, Math.sin(i) * 20, 0],
                                    opacity: [0.2, 0.5, 0.2],
                                }}
                                transition={{
                                    duration: 3 + i,
                                    repeat: Infinity,
                                    delay: i * 0.3,
                                }}
                                style={{
                                    left: `${10 + i * 10}%`,
                                    bottom: '10%',
                                }}
                            />
                        ))}

                        {/* Muke */}
                        <motion.div
                            className="absolute inset-0 flex items-center justify-center"
                            animate={isAnimating ? {
                                y: [0, -10, 0],
                                rotate: [-2, 2, -2],
                            } : {}}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        >
                            <div className="relative w-[80%] h-[80%]">
                                <Image
                                    src="/images/muke-dancing.png"
                                    alt="Customize Muke"
                                    fill
                                    className="object-contain drop-shadow-2xl"
                                />

                                {/* Hat */}
                                {currentHat && currentHat.id !== 'none' && currentHat.style && (
                                    <motion.span
                                        initial={{ scale: 0, rotate: -180 }}
                                        animate={{ scale: 1, rotate: 0 }}
                                        className="absolute"
                                        style={currentHat.style as React.CSSProperties}
                                    >
                                        {currentHat.emoji}
                                    </motion.span>
                                )}

                                {/* Glasses */}
                                {currentGlasses && currentGlasses.id !== 'none' && currentGlasses.style && (
                                    <motion.span
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="absolute"
                                        style={currentGlasses.style as React.CSSProperties}
                                    >
                                        {currentGlasses.emoji}
                                    </motion.span>
                                )}

                                {/* Item */}
                                {currentItem && currentItem.id !== 'none' && currentItem.style && (
                                    <motion.span
                                        initial={{ scale: 0, rotate: -90 }}
                                        animate={{ scale: 1, rotate: 0 }}
                                        className="absolute"
                                        style={currentItem.style as React.CSSProperties}
                                    >
                                        {currentItem.emoji}
                                    </motion.span>
                                )}
                            </div>
                        </motion.div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4 mt-4 justify-center">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={randomize}
                            className="banana-btn"
                        >
                            🎲 Random
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={reset}
                            className="banana-btn"
                            style={{ background: 'linear-gradient(135deg, #6B5344 0%, #4a3a2e 100%)' }}
                        >
                            🔄 Reset
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setIsAnimating(!isAnimating)}
                            className="banana-btn"
                            style={{ background: isAnimating ? 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)' : 'linear-gradient(135deg, #2ecc71 0%, #27ae60 100%)' }}
                        >
                            {isAnimating ? '⏸️ Pause' : '▶️ Play'}
                        </motion.button>
                    </div>
                </motion.div>

                {/* Controls */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="space-y-6"
                >
                    {/* Hats */}
                    <div className="glass p-6">
                        <h3 className="muke-title text-2xl mb-4">🎩 Hats</h3>
                        <div className="flex flex-wrap gap-2">
                            {accessories.hats.map((hat) => (
                                <motion.button
                                    key={hat.id}
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => setSelectedHat(hat.id)}
                                    className={`accessory-btn ${selectedHat === hat.id ? 'active' : ''}`}
                                >
                                    <span className="text-2xl mr-2">{hat.emoji}</span>
                                    {hat.name}
                                </motion.button>
                            ))}
                        </div>
                    </div>

                    {/* Glasses */}
                    <div className="glass p-6">
                        <h3 className="muke-title text-2xl mb-4">👓 Glasses</h3>
                        <div className="flex flex-wrap gap-2">
                            {accessories.glasses.map((glasses) => (
                                <motion.button
                                    key={glasses.id}
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => setSelectedGlasses(glasses.id)}
                                    className={`accessory-btn ${selectedGlasses === glasses.id ? 'active' : ''}`}
                                >
                                    <span className="text-2xl mr-2">{glasses.emoji}</span>
                                    {glasses.name}
                                </motion.button>
                            ))}
                        </div>
                    </div>

                    {/* Items */}
                    <div className="glass p-6">
                        <h3 className="muke-title text-2xl mb-4">🎁 Items</h3>
                        <div className="flex flex-wrap gap-2">
                            {accessories.items.map((item) => (
                                <motion.button
                                    key={item.id}
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => setSelectedItem(item.id)}
                                    className={`accessory-btn ${selectedItem === item.id ? 'active' : ''}`}
                                >
                                    <span className="text-2xl mr-2">{item.emoji}</span>
                                    {item.name}
                                </motion.button>
                            ))}
                        </div>
                    </div>

                    {/* Backgrounds */}
                    <div className="glass p-6">
                        <h3 className="muke-title text-2xl mb-4">🌈 Background</h3>
                        <div className="flex flex-wrap gap-2">
                            {accessories.backgrounds.map((bg) => (
                                <motion.button
                                    key={bg.id}
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => setSelectedBg(bg.id)}
                                    className={`accessory-btn ${selectedBg === bg.id ? 'active' : ''}`}
                                    style={{
                                        background: bg.gradient,
                                        border: selectedBg === bg.id ? '3px solid #d4a853' : '2px solid rgba(255,255,255,0.3)',
                                    }}
                                >
                                    {bg.name}
                                </motion.button>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
