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
                'primary-bg': '#F8E8ED',
                'secondary-bg': '#F9F3F6',
                'third-bg': '#B84466',
                'text-primary': '#07080B',
                'button-primary': {
                    DEFAULT: '#C95374',
                    hover: '#B84466',
                    active: '#A33858',
                },
                'lavender': '#B8A4D6',
                'purple': '#7C5CB8',
                'mist': '#F3F0F6',
                'plum': '#372C43',
                'plum-bg': '#2E2440',
                'blush': '#FDF2F8',
            },
            keyframes: {
                'proof-marquee': {
                    '0%': { transform: 'translateX(0)' },
                    '100%': { transform: 'translateX(-50%)' },
                },
            },
            animation: {
                'proof-marquee': 'proof-marquee 55s linear infinite',
            },
        },
    },
    plugins: [],
};
