
import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: '#2E7D32',
					foreground: '#ffffff',
					50: '#e8f5e9',
					100: '#c8e6c9',
					200: '#a5d6a7',
					300: '#81c784',
					400: '#66bb6a',
					500: '#2E7D32',
					600: '#388e3c',
					700: '#1b5e20',
					800: '#2e7d32',
					900: '#1b5e20',
				},
				accent: {
					yellow: {
						DEFAULT: '#FBC02D',
						50: '#fffde7',
						100: '#fff9c4',
						200: '#fff59d',
						300: '#fff176',
						400: '#ffee58',
						500: '#FBC02D',
						600: '#fdd835',
						700: '#fbc02d',
						800: '#f9a825',
						900: '#f57f17',
					},
					blue: {
						DEFAULT: '#0288D1',
						50: '#e1f5fe',
						100: '#b3e5fc',
						200: '#81d4fa',
						300: '#4fc3f7',
						400: '#29b6f6',
						500: '#0288D1',
						600: '#039be5',
						700: '#0288d1',
						800: '#0277bd',
						900: '#01579b',
					}
				},
				neutral: {
					light: '#F5F5F5',
					dark: '#424242',
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
			},
			fontFamily: {
				inter: ['Inter', 'sans-serif'],
			},
			fontSize: {
				'base': '1rem',
				'heading-xs': '1.25rem',
				'heading-sm': '1.5rem', 
				'heading-md': '1.75rem',
				'heading-lg': '1.875rem',
				'heading-xl': '2rem',
				'heading-2xl': '2.25rem',
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: { height: '0' },
					to: { height: 'var(--radix-accordion-content-height)' },
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: '0' },
				},
				'pulse-light': {
					'0%, 100%': { opacity: '1' },
					'50%': { opacity: '0.5' },
				},
				'fade-in': {
					'0%': { opacity: '0' },
					'100%': { opacity: '1' },
				},
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'pulse-light': 'pulse-light 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
				'fade-in': 'fade-in 0.5s ease-out',
			},
			backgroundImage: {
				'adire-pattern': "url('/src/assets/adire-pattern.svg')",
				'leaf-pattern': "url('/src/assets/leaf-pattern.svg')",
			},
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
