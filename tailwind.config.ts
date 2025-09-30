import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    // Đảm bảo đường dẫn này chính xác để quét các file trong thư mục app
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#F97316', // Orange-500
          hover: '#FB923C',   // Orange-400
          dark: '#EA580C',    // Orange-600
        },
        secondary: '#F1F5F9', // Slate-100
        text: {
          primary: '#1E293B', // Slate-800
          secondary: '#64748B', // Slate-500
        }
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
      borderRadius: {
        'xl': '1rem',
      }
    },
  },
  plugins: [],
}
export default config

