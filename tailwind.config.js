/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Dark theme colors
                primary: '#ffffff',        // White for primary text
                secondary: '#60a5fa',      // Light blue for buttons/accents
                accent: '#10b981',         // Emerald green for highlights
                dark: '#111827',           // Dark background
                'dark-card': '#1f2937',    // Card background
                'dark-border': '#374151',  // Border color
                'dark-text': '#d1d5db',    // Secondary text
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
        },
    },
    plugins: [],
}