/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1rem",
    },
    extend: {
      colors: {
        // 小猪币主题色
        piggy: {
          50: "#FFF5F7",   // 奶油白底
          100: "#FFE4E8",
          200: "#FFCDD5",
          300: "#FFB3C0",
          400: "#FF9AA2", // 主色 暖粉珊瑚
          500: "#F47B85",
          600: "#E15A66",
          700: "#B83F4B",
        },
        mint: {
          100: "#E8FBF1",
          200: "#C7F3DD",
          300: "#A7EBC9",
          400: "#86E3B5",
          500: "#5FD99A", // 收入/奖励绿
          600: "#3FB87B",
        },
        cream: {
          50: "#FFFBF5",
          100: "#FFF5F7",
          200: "#FFDAC1", // 暖黄任务卡
          300: "#FFD9A0",
        },
        sky: {
          200: "#C8ECFF",
          300: "#A8E0FF", // 统计蓝
          400: "#7FCFFF",
        },
        cocoa: {
          600: "#5C4033", // 主文字 深可可棕
          500: "#7A5C4D",
          400: "#9B8C8C", // 副文字 暖灰
          300: "#C4B5B0",
        },
        danger: {
          400: "#FF8B94", // 支出柔红
          500: "#F46570",
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Nunito', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', '"PingFang SC"', '"Microsoft YaHei"', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'soft': '0 4px 16px -4px rgba(92, 64, 51, 0.08)',
        'soft-lg': '0 10px 30px -8px rgba(92, 64, 51, 0.12)',
        'press': '0 2px 6px -2px rgba(92, 64, 51, 0.10)',
        'glow': '0 0 0 4px rgba(255, 154, 162, 0.15)',
      },
      keyframes: {
        'float-up': {
          '0%': { opacity: '1', transform: 'translateY(0) scale(1)' },
          '100%': { opacity: '0', transform: 'translateY(-40px) scale(1.4)' },
        },
        'pop': {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(0.94)' },
          '100%': { transform: 'scale(1)' },
        },
        'wiggle': {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
      },
      animation: {
        'float-up': 'float-up 0.9s ease-out forwards',
        'pop': 'pop 0.3s ease-out',
        'wiggle': 'wiggle 0.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
