/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bgPrimary: '#07111F',
        bgSecondary: '#0D1B2A',
        card: '#122438',
        accentTeal: '#14B8A6',
        accentCyan: '#22D3EE',
        textPrimary: '#F8FAFC',
        textSecondary: '#94A3B8',
        borderColor: '#26384A',
      },
      boxShadow: {
        glass: '0 12px 35px rgba(0, 0, 0, 0.28)',
      },
      backgroundImage: {
        'mesh-dark':
          'radial-gradient(circle at 20% 20%, rgba(34, 211, 238, 0.12), transparent 35%), radial-gradient(circle at 80% 10%, rgba(20, 184, 166, 0.18), transparent 30%), radial-gradient(circle at 50% 80%, rgba(34, 211, 238, 0.08), transparent 30%)',
      },
    },
  },
  plugins: [],
}

