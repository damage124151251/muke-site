'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';

const galleryImages = [
    { src: '/images/muke-logo.png', title: 'The Teeth', description: 'Muke showing his legendary teeth' },
    { src: '/images/muke-dancing.png', title: 'The Dance', description: 'The iconic Muke dance move' },
    { src: '/images/muke-thinking.png', title: 'Deep Thoughts', description: 'Muke contemplating bananas' },
    { src: '/images/muke-waving.png', title: 'Hello World', description: 'Muke says hi!' },
    { src: '/images/muke-relaxing.png', title: 'Chill Mode', description: 'Even legends need rest' },
    { src: '/images/muke-peeking.png', title: 'Peek-a-boo', description: 'You can\'t hide from Muke' },
    { src: '/images/muke-hand.png', title: 'The Hand', description: 'Muke on a mysterious giant hand' },
    { src: '/images/muke-eating.png', title: 'Snack Time', description: 'Muke enjoying a treat' },
    { src: '/images/muke-trio.png', title: 'The Squad', description: 'Muke and the boys' },
];

export default function Gallery() {
    const [selectedImage, setSelectedImage] = useState<number | null>(null);

    return (
        <section id="gallery" className="py-20 px-4 relative">
            {/* Section Title */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16"
            >
                <h2 className="muke-title text-5xl md:text-7xl mb-4">
                    Muke Gallery
                </h2>
                <p className="muke-subtitle text-xl md:text-2xl max-w-2xl mx-auto">
                    Every pose. Every emotion. Pure Muke energy.
                </p>
            </motion.div>

            {/* Gallery Grid */}
            <div className="max-w-7xl mx-auto">
                <div className="gallery-grid">
                    {galleryImages.map((image, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="gallery-item glass aspect-square"
                            onClick={() => setSelectedImage(index)}
                            whileHover={{ scale: 1.05, rotate: Math.random() > 0.5 ? 2 : -2 }}
                        >
                            <Image
                                src={image.src}
                                alt={image.title}
                                fill
                                className="object-contain p-4"
                            />

                            {/* Overlay */}
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-4 rounded-2xl"
                            >
                                <div>
                                    <h3 className="text-muke-gold font-bold text-xl">{image.title}</h3>
                                    <p className="text-muke-tan text-sm">{image.description}</p>
                                </div>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {selectedImage !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90"
                        onClick={() => setSelectedImage(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.5, rotate: -10 }}
                            animate={{ scale: 1, rotate: 0 }}
                            exit={{ scale: 0.5, rotate: 10 }}
                            transition={{ type: "spring", damping: 15 }}
                            className="relative max-w-4xl w-full"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Close Button */}
                            <button
                                onClick={() => setSelectedImage(null)}
                                className="absolute -top-12 right-0 text-white text-4xl hover:text-muke-gold transition-colors"
                            >
                                X
                            </button>

                            {/* Image */}
                            <div className="glass p-8">
                                <div className="logo-frame mx-auto" style={{ width: 'fit-content' }}>
                                    <Image
                                        src={galleryImages[selectedImage].src}
                                        alt={galleryImages[selectedImage].title}
                                        width={600}
                                        height={600}
                                        className="w-full h-auto rounded-2xl"
                                    />
                                </div>
                                <div className="mt-4 text-center">
                                    <h3 className="muke-title text-3xl">
                                        {galleryImages[selectedImage].title}
                                    </h3>
                                    <p className="text-muke-tan text-lg mt-2">
                                        {galleryImages[selectedImage].description}
                                    </p>
                                </div>
                            </div>

                            {/* Navigation */}
                            <div className="flex justify-between mt-4">
                                <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setSelectedImage(selectedImage > 0 ? selectedImage - 1 : galleryImages.length - 1);
                                    }}
                                    className="banana-btn"
                                >
                                    Prev
                                </motion.button>
                                <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setSelectedImage(selectedImage < galleryImages.length - 1 ? selectedImage + 1 : 0);
                                    }}
                                    className="banana-btn"
                                >
                                    Next
                                </motion.button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Fun Stats */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
            >
                {[
                    { label: 'Total Poses', value: '9+' },
                    { label: 'Bananas Eaten', value: 'Infinite' },
                    { label: 'Chaos Level', value: '100%' },
                    { label: 'Vibes', value: 'Immaculate' },
                ].map((stat, index) => (
                    <motion.div
                        key={index}
                        className="glass p-6 text-center"
                        whileHover={{ scale: 1.05, rotate: 2 }}
                    >
                        <p className="muke-title text-2xl text-muke-gold">{stat.value}</p>
                        <p className="text-muke-tan text-sm">{stat.label}</p>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}
