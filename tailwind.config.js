import defaultTheme from 'tailwindcss/defaultTheme';
import relumeTailwind from "@relume_io/relume-tailwind";

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.jsx',
        './resources/js/**/*.tsx',
        './node_modules/@relume_io/relume-ui/dist/**/*.{js,ts,jsx,tsx}',
    ],
    presets: [relumeTailwind],
    theme: {
        extend: {
            fontFamily: {
                regular: ['Castoro', 'serif'],
                heading: ['Castoro Titling', 'serif'],
                script: ['Great Vibes', 'cursive'],
            },
            colors: {
                'primary-bg': '#FFF6D9',
                'secondary-bg': '#FFFBF0',
                'third-bg': '#D4A017',
                'text-primary': '#07080B',
                'button-primary': {
                    DEFAULT: '#F5D03A',
                    hover: '#EBC22A',
                    active: '#D9B01A',
                },
                'lavender': '#B8A4D6',
                'purple': '#7C5CB8',
                'mist': '#F3F0F6',
                'cream': '#FFF9EB',
                'plum': '#372C43',
                'plum-bg': '#2E2440',
                'blush': '#FFF9EB',
            },
            keyframes: {
                'proof-marquee': {
                    '0%': { transform: 'translateX(0)' },
                    '100%': { transform: 'translateX(-50%)' },
                },
                'btn-soft-float': {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-2px)' },
                },
                'btn-arrow-nudge': {
                    '0%, 100%': { transform: 'translateX(0) rotate(0deg)' },
                    '40%': { transform: 'translateX(3px) rotate(8deg)' },
                    '70%': { transform: 'translateX(1px) rotate(-2deg)' },
                },
            },
            animation: {
                'proof-marquee': 'proof-marquee 55s linear infinite',
                'btn-soft-float':
                    'btn-soft-float 3.6s ease-in-out infinite',
                'btn-arrow-nudge':
                    'btn-arrow-nudge 1.1s ease-in-out infinite',
            },
        },
    },
    plugins: [],
};
