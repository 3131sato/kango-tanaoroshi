import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // 白基調 + 淡いグリーン・ベージュ・くすみオレンジ
        base: "#FBF9F5", // 温かみのあるオフホワイト（背景）
        card: "#FFFFFF",
        ink: "#43413B", // 本文（温かいダークブラウン）
        subink: "#7C766C", // 補足テキスト
        line: "#E9E2D6", // 罫線・枠
        green: {
          DEFAULT: "#7DA88B", // 淡いグリーン（メインアクセント）
          soft: "#E6EFE7",
          deep: "#5E8B6E",
        },
        beige: {
          DEFAULT: "#EBE1CF",
          soft: "#F4EDDF",
        },
        orange: {
          DEFAULT: "#D68C6F", // くすみオレンジ
          soft: "#F6E5DC",
          deep: "#BF7458",
        },
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Hiragino Kaku Gothic ProN",
          "Hiragino Sans",
          "Meiryo",
          "Noto Sans JP",
          "sans-serif",
        ],
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      boxShadow: {
        soft: "0 2px 14px rgba(120, 110, 90, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
