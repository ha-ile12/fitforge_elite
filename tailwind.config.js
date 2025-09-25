module.exports = {
  content: [
    "./pages/*.{html,js}",
    "./index.html",
    "./js/*.js",
    "./components/*.html"
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Motivational energy, warm achievement celebration
        primary: {
          50: "#FEF7F0", // orange-50
          100: "#FEEBD2", // orange-100
          200: "#FDD5A5", // orange-200
          300: "#FCBF78", // orange-300
          400: "#FAA34B", // orange-400
          500: "#F8871E", // orange-500
          600: "#D6794D", // orange-600
          700: "#B35A2A", // orange-700
          800: "#904507", // orange-800
          900: "#6D3000", // orange-900
          DEFAULT: "#D6794D", // orange-600
        },
        // Secondary Colors - Stable foundation, trustworthy expertise depth
        secondary: {
          50: "#F8FAFC", // slate-50
          100: "#F1F5F9", // slate-100
          200: "#E2E8F0", // slate-200
          300: "#CBD5E1", // slate-300
          400: "#94A3B8", // slate-400
          500: "#64748B", // slate-500
          600: "#475569", // slate-600
          700: "#30525C", // slate-700
          800: "#1E293B", // slate-800
          900: "#0F172A", // slate-900
          DEFAULT: "#30525C", // slate-700
        },
        // Accent Colors - Action moments, progress highlights
        accent: {
          50: "#FFF7ED", // orange-50
          100: "#FFEDD5", // orange-100
          200: "#FED7AA", // orange-200
          300: "#FDBA74", // orange-300
          400: "#FF945C", // orange-400
          500: "#F97316", // orange-500
          600: "#EA580C", // orange-600
          700: "#C2410C", // orange-700
          800: "#9A3412", // orange-800
          900: "#7C2D12", // orange-900
          DEFAULT: "#FF945C", // orange-400
        },
        // Background Colors
        background: "#FAFAFA", // gray-50
        surface: "#FFFFFF", // white
        
        // Text Colors
        text: {
          primary: "#1A1A1A", // gray-900
          secondary: "#666666", // gray-600
        },
        
        // Status Colors
        success: {
          50: "#F0F9FF", // green-50
          100: "#DCFCE7", // green-100
          500: "#4CAF50", // green-500
          600: "#16A34A", // green-600
          700: "#15803D", // green-700
          DEFAULT: "#4CAF50", // green-500
        },
        warning: {
          50: "#FFFBEB", // amber-50
          100: "#FEF3C7", // amber-100
          500: "#FF9800", // amber-500
          600: "#D97706", // amber-600
          700: "#B45309", // amber-700
          DEFAULT: "#FF9800", // amber-500
        },
        error: {
          50: "#FEF2F2", // red-50
          100: "#FEE2E2", // red-100
          500: "#F44336", // red-500
          600: "#DC2626", // red-600
          700: "#B91C1C", // red-700
          DEFAULT: "#F44336", // red-500
        },
        
        // Border Colors
        border: {
          DEFAULT: "#E5E5E5", // gray-200
          light: "#F3F4F6", // gray-100
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        jetbrains: ['JetBrains Mono', 'monospace'],
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
        extrabold: '800',
      },
      boxShadow: {
        'card': '0 4px 20px rgba(0, 0, 0, 0.08)',
        'interactive': '0 2px 8px rgba(0, 0, 0, 0.12)',
        'achievement': '0 8px 32px rgba(214, 121, 77, 0.24)',
        'glow-primary': '0 0 20px rgba(214, 121, 77, 0.3), 0 0 40px rgba(214, 121, 77, 0.2)',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'pulse-achievement': 'pulse-achievement 2s ease-in-out infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': {
            opacity: '0',
            transform: 'translateY(30px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        scaleIn: {
          '0%': {
            opacity: '0',
            transform: 'scale(0.9)',
          },
          '100%': {
            opacity: '1',
            transform: 'scale(1)',
          },
        },
        'pulse-achievement': {
          '0%, 100%': {
            transform: 'scale(1)',
            opacity: '1',
          },
          '50%': {
            transform: 'scale(1.05)',
            opacity: '0.8',
          },
        },
      },
      transitionDuration: {
        '300': '300ms',
        '600': '600ms',
      },
      transitionTimingFunction: {
        'out': 'ease-out',
      },
      backdropBlur: {
        'subtle': '8px',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
      },
      lineHeight: {
        'tight': '1.2',
        'relaxed': '1.6',
      },
    },
  },
  plugins: [],
}