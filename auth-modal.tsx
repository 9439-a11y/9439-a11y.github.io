@import 'tailwindcss';
@import 'tw-animate-css';

@custom-variant dark (&:is(.dark *));

:root {
  --background: oklch(0.12 0.01 60);
  --foreground: oklch(0.95 0.02 80);
  --card: oklch(0.15 0.01 60);
  --card-foreground: oklch(0.95 0.02 80);
  --popover: oklch(0.15 0.01 60);
  --popover-foreground: oklch(0.95 0.02 80);
  --primary: oklch(0.75 0.12 75);
  --primary-foreground: oklch(0.12 0.01 60);
  --secondary: oklch(0.25 0.02 60);
  --secondary-foreground: oklch(0.95 0.02 80);
  --muted: oklch(0.20 0.01 60);
  --muted-foreground: oklch(0.65 0.03 80);
  --accent: oklch(0.65 0.10 75);
  --accent-foreground: oklch(0.12 0.01 60);
  --destructive: oklch(0.577 0.245 27.325);
  --destructive-foreground: oklch(0.577 0.245 27.325);
  --border: oklch(0.35 0.04 75);
  --input: oklch(0.25 0.02 60);
  --ring: oklch(0.75 0.12 75);
  --chart-1: oklch(0.75 0.12 75);
  --chart-2: oklch(0.6 0.118 184.704);
  --chart-3: oklch(0.398 0.07 227.392);
  --chart-4: oklch(0.828 0.189 84.429);
  --chart-5: oklch(0.769 0.188 70.08);
  --radius: 0.5rem;
  --sidebar: oklch(0.15 0.01 60);
  --sidebar-foreground: oklch(0.95 0.02 80);
  --sidebar-primary: oklch(0.75 0.12 75);
  --sidebar-primary-foreground: oklch(0.12 0.01 60);
  --sidebar-accent: oklch(0.25 0.02 60);
  --sidebar-accent-foreground: oklch(0.95 0.02 80);
  --sidebar-border: oklch(0.35 0.04 75);
  --sidebar-ring: oklch(0.75 0.12 75);
  
  /* Custom gold colors */
  --gold: oklch(0.75 0.12 75);
  --gold-light: oklch(0.85 0.10 80);
  --gold-dark: oklch(0.55 0.12 70);
  --cream: oklch(0.95 0.02 85);
  --navy: oklch(0.20 0.03 260);
}

.dark {
  --background: oklch(0.12 0.01 60);
  --foreground: oklch(0.95 0.02 80);
  --card: oklch(0.15 0.01 60);
  --card-foreground: oklch(0.95 0.02 80);
  --popover: oklch(0.15 0.01 60);
  --popover-foreground: oklch(0.95 0.02 80);
  --primary: oklch(0.75 0.12 75);
  --primary-foreground: oklch(0.12 0.01 60);
  --secondary: oklch(0.25 0.02 60);
  --secondary-foreground: oklch(0.95 0.02 80);
  --muted: oklch(0.20 0.01 60);
  --muted-foreground: oklch(0.65 0.03 80);
  --accent: oklch(0.65 0.10 75);
  --accent-foreground: oklch(0.12 0.01 60);
  --destructive: oklch(0.396 0.141 25.723);
  --destructive-foreground: oklch(0.637 0.237 25.331);
  --border: oklch(0.35 0.04 75);
  --input: oklch(0.25 0.02 60);
  --ring: oklch(0.75 0.12 75);
  --chart-1: oklch(0.75 0.12 75);
  --chart-2: oklch(0.696 0.17 162.48);
  --chart-3: oklch(0.769 0.188 70.08);
  --chart-4: oklch(0.627 0.265 303.9);
  --chart-5: oklch(0.645 0.246 16.439);
  --sidebar: oklch(0.15 0.01 60);
  --sidebar-foreground: oklch(0.95 0.02 80);
  --sidebar-primary: oklch(0.75 0.12 75);
  --sidebar-primary-foreground: oklch(0.12 0.01 60);
  --sidebar-accent: oklch(0.25 0.02 60);
  --sidebar-accent-foreground: oklch(0.95 0.02 80);
  --sidebar-border: oklch(0.35 0.04 75);
  --sidebar-ring: oklch(0.75 0.12 75);
}

@theme inline {
  --font-sans: 'Cormorant Garamond', 'Georgia', serif;
  --font-serif: 'Cormorant Garamond', 'Georgia', serif;
  --font-display: 'Playfair Display', 'Georgia', serif;
  --font-cursive: 'Great Vibes', cursive;
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-chart-1: var(--chart-1);
  --color-chart-2: var(--chart-2);
  --color-chart-3: var(--chart-3);
  --color-chart-4: var(--chart-4);
  --color-chart-5: var(--chart-5);
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
  --color-sidebar: var(--sidebar);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-ring: var(--sidebar-ring);
  --color-gold: var(--gold);
  --color-gold-light: var(--gold-light);
  --color-gold-dark: var(--gold-dark);
  --color-cream: var(--cream);
  --color-navy: var(--navy);
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  body {
    @apply bg-background text-foreground;
  }
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: var(--background);
}

::-webkit-scrollbar-thumb {
  background: var(--gold-dark);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--gold);
}

/* Smooth scrolling */
html {
  scroll-behavior: smooth;
}

/* Gold text gradient */
.gold-gradient {
  background: linear-gradient(135deg, #d4af37 0%, #f4e5b5 50%, #d4af37 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Decorative line */
.decorative-line {
  height: 1px;
  background: linear-gradient(90deg, transparent, #d4af37, transparent);
}

/* Animated underline */
.animated-underline {
  position: relative;
}

.animated-underline::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 1px;
  background: linear-gradient(90deg, #d4af37, #f4e5b5);
  transition: width 0.3s ease;
}

.animated-underline:hover::after {
  width: 100%;
}
