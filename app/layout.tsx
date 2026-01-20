import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
    title: 'MUKE | The Legendary Monkey',
    description: 'Meet Muke - the most chaotic, hilarious, and lovable monkey on the internet. Join the jungle adventure!',
    keywords: ['muke', 'monkey', 'meme', 'character', 'fun', 'jungle'],
    openGraph: {
        title: 'MUKE | The Legendary Monkey',
        description: 'Meet Muke - the most chaotic, hilarious, and lovable monkey on the internet.',
        type: 'website',
        images: ['/images/muke-logo.png'],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'MUKE | The Legendary Monkey',
        description: 'Meet Muke - the most chaotic, hilarious, and lovable monkey on the internet.',
        images: ['/images/muke-logo.png'],
    },
    icons: {
        icon: '/images/muke-logo.png',
        apple: '/images/muke-logo.png',
    },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <head>
                <link rel="icon" href="/images/muke-logo.png" />
            </head>
            <body className="min-h-screen">
                {children}
            </body>
        </html>
    );
}
