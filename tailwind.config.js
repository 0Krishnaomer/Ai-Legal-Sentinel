/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: "#064e3b", // Deep Jungle Green
                    light: "#059669",
                    dark: "#022c22",
                },
                accent: {
                    DEFAULT: "#22c55e", // Neon Green
                },
            },
        },
    },
    plugins: [],
};
