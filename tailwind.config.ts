import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
                sand: {
                    50: '#fdfcfb',
                    100: '#fcfbf9',  // Lightest (Background)
                    200: '#f5f3f0',  // Lighter (Cards)
                    300: '#e6e2de',  // Borders
                    800: '#5c5550',  // Text Secondary
                    900: '#2e2a25',  // Text Primary
                    950: '#1a140c',  // Dark Background
                },
            },
        },
    },
    plugins: [],
};
export default config;
