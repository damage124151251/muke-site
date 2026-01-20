/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './app/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                'muke-brown': '#6B5344',
                'muke-tan': '#E8C9A4',
                'muke-dark': '#1a1512',
                'muke-jungle': '#2d4a3e',
                'muke-gold': '#d4a853',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['Bangers', 'cursive'],
                fun: ['Comic Neue', 'cursive'],
            },
            animation: {
                'bounce-slow': 'bounce 2s infinite',
                'wiggle': 'wiggle 1s ease-in-out infinite',
                'float': 'float 3s ease-in-out infinite',
                'spin-slow': 'spin 8s linear infinite',
                'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
            },
            keyframes: {
                wiggle: {
                    '0%, 100%': { transform: 'rotate(-3deg)' },
                    '50%': { transform: 'rotate(3deg)' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                'pulse-glow': {
                    '0%, 100%': { boxShadow: '0 0 20px rgba(212, 168, 83, 0.3)' },
                    '50%': { boxShadow: '0 0 40px rgba(212, 168, 83, 0.6)' },
                },
            },
        },
    },
    plugins: [],
};
