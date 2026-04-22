/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        'chat-user': '#e0f7ff',
        'chat-ai': '#f3f0ff',
        'chat-tool': '#fef3c7',
        'neural-purple': '#667eea',
        'neural-blue': '#764ba2',
      },
      backgroundImage: {
        'neural-gradient': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'chat-gradient': 'linear-gradient(to right, #f0f9ff, #f5f3ff)',
      },
      boxShadow: {
        'neural': '0 8px 32px rgba(102, 126, 234, 0.2)',
      }
    }
  },
  plugins: []
}