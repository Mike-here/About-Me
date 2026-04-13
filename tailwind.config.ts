import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        // Display: editorial, cinematic feel
        display: ['var(--font-display)', 'serif'],
        // Body: clean, legible
        sans: ['var(--font-sans)', 'sans-serif'],
        // Mono: code/terminal aesthetic
        mono: ['var(--font-mono)', 'monospace'],
      },
      colors: {
        // Base palette — deep cosmic dark
        bg: {
          base:    '#080B11',
          surface: '#0D1117',
          elevated:'#131923',
          overlay: '#1A2234',
        },
        // Neon accent system
        neon: {
          cyan:    '#00E5FF',
          blue:    '#4D9FFF',
          violet:  '#8B5CF6',
          green:   '#00FF87',
          amber:   '#FFB020',
        },
        // Text
        text: {
          primary:   '#F0F4FF',
          secondary: '#8892A4',
          muted:     '#4A5568',
          accent:    '#00E5FF',
        },
        // Glass surfaces
        glass: {
          border:   'rgba(255,255,255,0.08)',
          bg:       'rgba(255,255,255,0.04)',
          hover:    'rgba(255,255,255,0.07)',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':  'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        'glow-cyan':   '0 0 20px rgba(0, 229, 255, 0.3)',
        'glow-blue':   '0 0 20px rgba(77, 159, 255, 0.3)',
        'glow-violet': '0 0 20px rgba(139, 92, 246, 0.3)',
        'glow-sm':     '0 0 10px rgba(0, 229, 255, 0.15)',
        'panel':       '0 8px 32px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06)',
        'card':        '0 4px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)',
      },
      animation: {
        'cursor-blink': 'blink 1.2s step-end infinite',
        'float':        'float 6s ease-in-out infinite',
        'pulse-glow':   'pulseGlow 3s ease-in-out infinite',
        'scan-line':    'scanLine 8s linear infinite',
        'grid-flow':    'gridFlow 20s linear infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0, 229, 255, 0.2)' },
          '50%':      { boxShadow: '0 0 40px rgba(0, 229, 255, 0.5)' },
        },
        scanLine: {
          '0%':   { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        gridFlow: {
          '0%':   { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '40px 40px' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
}

export default config
