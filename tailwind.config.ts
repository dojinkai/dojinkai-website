import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}','./components/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { ink:'#111111', vermilion:'#bd2633', paper:'#f5f3ef' }, fontFamily: { sans:['var(--font-sans)','sans-serif'] } } }, plugins: [] };
export default config;
